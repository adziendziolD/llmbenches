#!/usr/bin/env python3
"""Sammelt alle Messlaeufe aus runs/ ein und schreibt data.json und data.js.

Aufruf: python3 tools/collect.py
Danach zeigt index.html den neuen Stand, auch per Doppelklick ohne Webserver.
"""
import datetime
import json
import math
import os
import re
import statistics as st
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RUNS = os.path.join(ROOT, "runs")


def vram_from_log(path):
    """Liest je Konfiguration den VRAM-Stand aus der Zeile '### cfg: bereit, VRAM x GiB'."""
    out = {}
    if not os.path.exists(path):
        return out
    for line in read_log(path):
        m = re.search(r"###\s+(\S+):\s+bereit,\s+VRAM\s+([\d,.]+)\s*GiB", line)
        if m:
            out[m.group(1)] = float(m.group(2).replace(",", "."))
    return out


def error_from_log(path):
    """Letzte echte Fehlerzeile eines gescheiterten Serverstarts."""
    if not os.path.exists(path):
        return None
    errs = [l.strip() for l in read_log(path) if re.search(r"\sE\s|error|failed", l, re.I)]
    ignore = ("draft head without its own", "failed to measure the memory")
    errs = [e for e in errs if not any(i in e for i in ignore)]
    if not errs:
        return None
    # Die aussagekraeftigste Zeile schlaegt die erste: ein blosses "failed to load model"
    # steht oft vor der eigentlichen Ursache.
    telling = ("out of memory", "unable to allocate", "not supported", "no such file")
    e = next((x for x in errs if any(t in x.lower() for t in telling)), errs[0])
    return re.sub(r"^\d+\.\d+\.\d+\.\d+\s+\w+\s+\S+\s*", "", e)[:300]


def stats(values):
    median = st.median(values)
    return {
        "n": len(values),
        "min": round(min(values), 2),
        "median": round(median, 2),
        "max": round(max(values), 2),
        "mean": round(st.fmean(values), 2),
        "spread_pct": round((max(values) - min(values)) / median * 100, 1) if median else None,
        "values": [round(v, 2) for v in values],
    }


def longctx_summary(path):
    """<cfg>.longctx.json von tools/stdbench.py: Kontext-Skalierung und Abrufaufgaben, verdichtet."""
    doc = read_json(path)
    rows = doc.get("rows", [])
    scaling = sorted(({**{k: r.get(k) for k in ("target", "prompt_n", "prompt_tps", "ttft_ms", "tps",
                                                 "error", "skipped")},
                       "acceptance": round(r["draft_accepted"] / r["draft_n"], 3) if r.get("draft_n") else None}
                      for r in rows if r["kind"] == "scaling"), key=lambda r: r["target"])
    cells = {}
    for r in rows:
        if r["kind"] != "niah":
            continue
        c = cells.setdefault(r["task"], {}).setdefault(str(r["target"]), [])
        c.append({"score": r.get("score"), "prompt_n": r.get("prompt_n"), "error": r.get("error"),
                  "skipped": r.get("skipped"), "from_reasoning": r.get("from_reasoning"),
                  "answer": r.get("answer"), "expected": r.get("expected")})
    tasks = {}
    for t, by_len in cells.items():
        tasks[t] = {L: {"score": round(st.fmean(x["score"] for x in xs if x["score"] is not None), 3)
                        if any(x["score"] is not None for x in xs) else None,
                        "n": len(xs),
                        "status": "ok" if any(x["score"] is not None for x in xs)
                        else ("skipped" if any(x["skipped"] for x in xs) else "error"),
                        "note": next((x["skipped"] or x["error"] for x in xs if x["skipped"] or x["error"]), None),
                        "prompt_n": next((x["prompt_n"] for x in xs if x["prompt_n"]), None),
                        "from_reasoning": any(x["from_reasoning"] for x in xs),
                        "answer": next((x["answer"] for x in xs if x["answer"]), None),
                        "expected": next((x["expected"] for x in xs if x["expected"]), None)}
                    for L, xs in by_len.items()}
    by_len = {}
    for L in doc.get("lengths", []):
        sc = [r["score"] for r in rows if r["kind"] == "niah" and r["target"] == L and r.get("score") is not None]
        by_len[str(L)] = round(st.fmean(sc), 3) if sc else None
    allsc = [r["score"] for r in rows if r["kind"] == "niah" and r.get("score") is not None]
    return {"lengths": doc.get("lengths", []), "tasks_order": doc.get("tasks", list(tasks)),
            "scaling": scaling, "tasks": tasks, "by_length": by_len,
            "overall": round(st.fmean(allsc), 3) if allsc else None,
            "n_scored": len(allsc), "n_skipped": sum(1 for r in rows if r.get("skipped")),
            "n_error": sum(1 for r in rows if r.get("error")),
            "budget_s": doc.get("budget_s"), "elapsed_s": doc.get("elapsed_s"),
            "answer_tokens": doc.get("answer_tokens"), "no_think": doc.get("no_think")}


def code_summary(path):
    """<cfg>.code.json von tools/stdbench.py: pass@1 je Coding-Benchmark."""
    doc = read_json(path)
    rows = doc.get("rows", [])
    return {"summary": doc.get("summary", {}), "benches": doc.get("benches", []),
            **({"mbpp_extractor": doc["mbpp_extractor"]} if "mbpp_extractor" in doc else {}),
            "elapsed_s": doc.get("elapsed_s"), "code_tokens": doc.get("code_tokens"),
            "no_think": doc.get("no_think"), "sandbox": doc.get("sandbox"),
            "truncated": sum(1 for r in rows if r.get("truncated")),
            "failed": [{"id": r["id"], "why": r.get("why") or r.get("error") or ""}
                       for r in rows if not r.get("passed")]}


def merge_hard(code, hard):
    """<cfg>.hard.json (schwere Aufgaben, gleiches Format wie code.json) an die Coding-Zusammenfassung
    haengen: index.html zeigt jede Sammlung als eigene Spalte/Zeile, ob HumanEval oder AIME."""
    if not hard:
        return code
    if not code:
        return {**hard, "hard": list(hard.get("summary", {}))}
    out = dict(code)
    out["summary"] = {**code.get("summary", {}), **hard.get("summary", {})}
    out["benches"] = list(code.get("benches", [])) + list(hard.get("benches", []))
    out["failed"] = list(code.get("failed", [])) + list(hard.get("failed", []))
    out["truncated"] = (code.get("truncated") or 0) + (hard.get("truncated") or 0)
    out["elapsed_s"] = (code.get("elapsed_s") or 0) + (hard.get("elapsed_s") or 0)
    out["hard"] = list(hard.get("summary", {}))
    out["hard_tokens"] = hard.get("code_tokens")
    return out


def read_json(path):
    with open(path, encoding="utf-8") as handle:
        return json.load(handle)


def read_log(path):
    with open(path, encoding="utf-8", errors="replace") as handle:
        yield from handle


def measurement(rows):
    """Reject partial series instead of silently publishing a biased median."""
    if not isinstance(rows, list) or not rows:
        raise ValueError("Keine Durchsatzmessungen")
    grouped = {}
    for i, row in enumerate(rows, start=1):
        if not isinstance(row, dict) or not isinstance(row.get("prompt"), str) or not row["prompt"]:
            raise ValueError(f"Ungültiger Prompt in Zeile {i}")
        for field in ("tps", "pred_n", "prompt_tps", "draft_n", "draft_accepted"):
            value = row.get(field)
            if value is None and field not in ("tps", "pred_n"):
                continue
            if type(value) not in (int, float) or not math.isfinite(value) or value < 0:
                raise ValueError(f"Ungültiges Feld {field} in Zeile {i}")
        grouped.setdefault(row["prompt"], []).append(row)
    prompts, values = {}, []
    for pid, group in sorted(grouped.items()):
        values.extend(r["tps"] for r in group)
        entry = series_stats(group, [r["tps"] for r in group])
        entry["pred_n"] = int(st.median(r["pred_n"] for r in group))
        # A fully cached prompt has no prefill rate (reported as zero).
        rates = [r["prompt_tps"] for r in group if r.get("prompt_tps")]
        entry["prompt_tps"] = round(st.median(rates), 1) if rates else None
        prompts[pid] = entry
    return {"status": "ok", "prompts": prompts, "overall": series_stats(rows, values)}


def series_stats(rows, values):
    drafted = sum(r.get("draft_n") or 0 for r in rows)
    accepted = sum(r.get("draft_accepted") or 0 for r in rows)
    predicted = sum(r["pred_n"] for r in rows)
    entry = stats(values)
    entry["acceptance"] = round(accepted / drafted * 100, 1) if drafted else None
    entry["mean_len"] = round(predicted / (predicted - accepted), 2) if drafted and predicted > accepted else None
    return entry


def load_backend(bdir):
    """Read throughput and optional suites independently for each configuration."""
    vram = vram_from_log(os.path.join(bdir, "run.log"))
    files = {}
    readers = {".hard.json": code_summary, ".code.json": code_summary,
               ".longctx.json": longctx_summary, ".json": read_json, ".server.log": None}
    for name in sorted(os.listdir(bdir)):
        if name.endswith(".progress.json"):
            continue
        for suffix in readers:
            if name.endswith(suffix):
                files.setdefault(name[:-len(suffix)], {})[suffix] = os.path.join(bdir, name)
                break

    cfgs = {}
    for cfg, paths in sorted(files.items()):
        entry = {"vram_gib": vram.get(cfg)}
        extra = {}
        errors = []
        for suffix, path in paths.items():
            read = readers[suffix]
            if read is None:
                continue
            try:
                if suffix == ".json":
                    entry.update(measurement(read(path)))
                else:
                    extra[suffix] = read(path)
            except (ValueError, KeyError, TypeError) as exc:
                errors.append(f"{os.path.basename(path)} – {exc}")
                print(f"{bdir}/{cfg}: {errors[-1]}", file=sys.stderr)
        code = merge_hard(extra.get(".code.json"), extra.get(".hard.json"))
        if code:
            entry["code"] = code
        if ".longctx.json" in extra:
            entry["longctx"] = extra[".longctx.json"]
        if "status" not in entry:
            if "longctx" in entry or "code" in entry:
                entry["status"] = "ctxonly"
            else:
                entry["status"] = "failed"
                if ".server.log" in paths:
                    message = error_from_log(paths[".server.log"])
                    if message:
                        errors.append(message)
                if not errors:
                    errors.append("Kein Ergebnis")
        if errors:
            entry["error"] = " · ".join(errors)
        cfgs[cfg] = entry
    return cfgs


def run_time(run):
    stamp = run.get("timestamp") or run.get("date")
    if not stamp:
        return datetime.datetime.min.replace(tzinfo=datetime.timezone.utc)
    dt = datetime.datetime.fromisoformat(stamp.replace("Z", "+00:00"))
    return dt if dt.tzinfo else dt.replace(tzinfo=datetime.timezone.utc)


def write_data(data):
    """Serialize once and replace each file only after both writes succeed."""
    payload = json.dumps(data, indent=1, ensure_ascii=False, allow_nan=False)
    js = "// erzeugt von tools/collect.py, nicht von Hand aendern\nwindow.BENCH_DATA = " + payload + ";\n"
    with tempfile.TemporaryDirectory(dir=ROOT) as temp:
        for name, content in (("data.js", js), ("data.json", payload)):
            with open(os.path.join(temp, name), "w", encoding="utf-8") as handle:
                handle.write(content)
        for name in ("data.js", "data.json"):
            os.replace(os.path.join(temp, name), os.path.join(ROOT, name))


def main():
    runs = []
    if not os.path.isdir(RUNS):
        print("kein runs/-Ordner", file=sys.stderr); return 1
    for rid in sorted(os.listdir(RUNS), reverse=True):
        rdir = os.path.join(RUNS, rid)
        mpath = os.path.join(rdir, "meta.json")
        if not os.path.isdir(rdir) or not os.path.exists(mpath):
            continue
        meta = read_json(mpath)
        meta.setdefault("id", rid)
        results = {}
        for b in sorted(os.listdir(rdir)):
            bdir = os.path.join(rdir, b)
            # Ordner mit "_" am Anfang sind Beilagen (Skripte, Antworttexte), keine Backends
            if os.path.isdir(bdir) and not b.startswith(("_", ".")):
                cfgs = load_backend(bdir)
                if cfgs:
                    results[b] = cfgs
        # Speedup je Backend gegen dessen eigene baseline
        for b, cfgs in results.items():
            base = cfgs.get("baseline", {})
            bm = base.get("overall", {}).get("median") if base.get("status") == "ok" else None
            for cfg, e in cfgs.items():
                if e.get("status") != "ok":
                    continue
                e["speedup"] = round(e["overall"]["median"] / bm, 3) if bm else None
                for pid, pe in e["prompts"].items():
                    pb = base.get("prompts", {}).get(pid, {}).get("median") if bm else None
                    pe["speedup"] = round(pe["median"] / pb, 3) if pb else None
        meta["results"] = results
        # Zeitstempel: steht er in der meta.json, gilt der. Sonst der fruehste Zeitpunkt, an dem ein
        # Ergebnis dieses Laufs geschrieben wurde (nur ein Notbehelf: nach git checkout/rebase stimmt
        # die Dateizeit nicht mehr, darum steht der Wert fuer alle bestehenden Laeufe in der meta.json).
        if not meta.get("timestamp"):
            stamps = [os.path.getmtime(os.path.join(d, f))
                      for d, _, files in os.walk(rdir) if d != rdir
                      for f in files if f.endswith((".json", ".jsonl"))]
            if stamps:
                meta["timestamp"] = datetime.datetime.fromtimestamp(min(stamps)).astimezone() \
                    .isoformat(timespec="minutes")
        runs.append(meta)
    # Neueste Messreihe zuerst (der Ordnername kennt nur das Datum, nicht die Uhrzeit)
    runs.sort(key=run_time, reverse=True)

    data = {"generated": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
            "runs": runs}
    write_data(data)
    nb = sum(len(r["results"]) for r in runs)
    nc = sum(len(c) for r in runs for c in r["results"].values())
    print(f"{len(runs)} Lauf/Laeufe, {nb} Backends, {nc} Konfigurationen -> data.json, data.js")
    return 0


if __name__ == "__main__":
    sys.exit(main())
