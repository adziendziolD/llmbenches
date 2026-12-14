#!/usr/bin/env python3
"""Sammelt alle Messlaeufe aus runs/ ein und schreibt data.json und data.js.

Aufruf: python3 tools/collect.py
Danach zeigt index.html den neuen Stand, auch per Doppelklick ohne Webserver.
"""
import json, os, re, statistics as st, sys, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RUNS = os.path.join(ROOT, "runs")


def vram_from_log(path):
    """Liest je Konfiguration den VRAM-Stand aus der Zeile '### cfg: bereit, VRAM x GiB'."""
    out = {}
    if not os.path.exists(path):
        return out
    for line in open(path, errors="replace"):
        m = re.search(r"###\s+(\S+):\s+bereit,\s+VRAM\s+([\d,.]+)\s*GiB", line)
        if m:
            out[m.group(1)] = float(m.group(2).replace(",", "."))
    return out


def error_from_log(path):
    """Letzte echte Fehlerzeile eines gescheiterten Serverstarts."""
    if not os.path.exists(path):
        return None
    errs = [l.strip() for l in open(path, errors="replace") if re.search(r"\sE\s|error|failed", l, re.I)]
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
    return {
        "n": len(values),
        "min": round(min(values), 2),
        "median": round(st.median(values), 2),
        "max": round(max(values), 2),
        "mean": round(st.fmean(values), 2),
        "spread_pct": round((max(values) - min(values)) / st.median(values) * 100, 1),
        "values": [round(v, 2) for v in values],
    }


def longctx_summary(path):
    """<cfg>.longctx.json von tools/stdbench.py: Kontext-Skalierung und Abrufaufgaben, verdichtet."""
    doc = json.load(open(path))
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
        sc = [r["score"] for r in rows if r["kind"] == "niah" and r["target"] == L and "score" in r]
        by_len[str(L)] = round(st.fmean(sc), 3) if sc else None
    allsc = [r["score"] for r in rows if "score" in r]
    return {"lengths": doc.get("lengths", []), "tasks_order": doc.get("tasks", list(tasks)),
            "scaling": scaling, "tasks": tasks, "by_length": by_len,
            "overall": round(st.fmean(allsc), 3) if allsc else None,
            "n_scored": len(allsc), "n_skipped": sum(1 for r in rows if r.get("skipped")),
            "n_error": sum(1 for r in rows if r.get("error")),
            "budget_s": doc.get("budget_s"), "elapsed_s": doc.get("elapsed_s"),
            "answer_tokens": doc.get("answer_tokens"), "no_think": doc.get("no_think")}


def code_summary(path):
    """<cfg>.code.json von tools/stdbench.py: pass@1 je Coding-Benchmark."""
    with open(path) as f:
        doc = json.load(f)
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


def load_backend(bdir):
    """Ein Backend-Ordner: je Konfiguration eine <cfg>.json, dazu run.log und <cfg>.server.log."""
    vram = vram_from_log(os.path.join(bdir, "run.log"))
    cfgs = {}
    seen = set()
    longctx, code, hard = {}, {}, {}
    for fn in sorted(os.listdir(bdir)):
        if fn.endswith(".progress.json"):
            continue   # Fortschritt fuer den Router-Tab (stdbench), kein Ergebnis
        if fn.endswith(".hard.json"):
            hard[fn[:-len(".hard.json")]] = code_summary(os.path.join(bdir, fn))
            seen.add(fn[:-len(".hard.json")])
        elif fn.endswith(".code.json"):
            code[fn[:-len(".code.json")]] = code_summary(os.path.join(bdir, fn))
            seen.add(fn[:-len(".code.json")])
        elif fn.endswith(".longctx.json"):
            longctx[fn[:-len(".longctx.json")]] = longctx_summary(os.path.join(bdir, fn))
            seen.add(fn[:-len(".longctx.json")])
        elif fn.endswith(".json"):
            seen.add(fn[:-5])
        elif fn.endswith(".server.log"):
            seen.add(fn[:-len(".server.log")])
    for cfg in set(code) | set(hard):
        code[cfg] = merge_hard(code.get(cfg), hard.get(cfg))
    for cfg in sorted(seen):
        jpath = os.path.join(bdir, cfg + ".json")
        logpath = os.path.join(bdir, cfg + ".server.log")
        if not os.path.exists(jpath) and (cfg in longctx or cfg in code):
            # nur Zusatztests von stdbench (Langkontext, Coding), keine Durchsatzmessung
            cfgs[cfg] = {"status": "ctxonly", "vram_gib": vram.get(cfg)}
            if cfg in longctx: cfgs[cfg]["longctx"] = longctx[cfg]
            if cfg in code: cfgs[cfg]["code"] = code[cfg]
            continue
        if not os.path.exists(jpath):
            cfgs[cfg] = {"status": "failed", "error": error_from_log(logpath) or "kein Ergebnis",
                         "vram_gib": vram.get(cfg)}
            continue
        rows = json.load(open(jpath))
        prompts, all_v = {}, []
        tot_dn = tot_da = tot_pn = 0
        for pid in sorted({r["prompt"] for r in rows}):
            rs = [r for r in rows if r["prompt"] == pid]
            vals = [r["tps"] for r in rs]
            all_v += vals
            dn = sum(r.get("draft_n") or 0 for r in rs)
            da = sum(r.get("draft_accepted") or 0 for r in rs)
            pn = sum(r["pred_n"] for r in rs)
            tot_dn += dn; tot_da += da; tot_pn += pn
            e = stats(vals)
            e["acceptance"] = round(da / dn * 100, 1) if dn else None
            e["mean_len"] = round(pn / (pn - da), 2) if dn and pn > da else None
            e["pred_n"] = int(st.median([r["pred_n"] for r in rs]))
            e["prompt_tps"] = round(st.median([r["prompt_tps"] for r in rs if r.get("prompt_tps")]), 1) \
                if any(r.get("prompt_tps") for r in rs) else None
            prompts[pid] = e
        overall = stats(all_v)
        overall["acceptance"] = round(tot_da / tot_dn * 100, 1) if tot_dn else None
        overall["mean_len"] = round(tot_pn / (tot_pn - tot_da), 2) if tot_dn and tot_pn > tot_da else None
        cfgs[cfg] = {"status": "ok", "vram_gib": vram.get(cfg), "prompts": prompts, "overall": overall}
        if cfg in longctx:
            cfgs[cfg]["longctx"] = longctx[cfg]
        if cfg in code:
            cfgs[cfg]["code"] = code[cfg]
    return cfgs


def main():
    runs = []
    if not os.path.isdir(RUNS):
        print("kein runs/-Ordner", file=sys.stderr); return 1
    for rid in sorted(os.listdir(RUNS), reverse=True):
        rdir = os.path.join(RUNS, rid)
        mpath = os.path.join(rdir, "meta.json")
        if not os.path.isdir(rdir) or not os.path.exists(mpath):
            continue
        meta = json.load(open(mpath))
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
    runs.sort(key=lambda r: r.get("timestamp") or r.get("date") or "", reverse=True)

    data = {"generated": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
            "runs": runs}
    with open(os.path.join(ROOT, "data.json"), "w") as f:
        json.dump(data, f, indent=1, ensure_ascii=False)
    with open(os.path.join(ROOT, "data.js"), "w") as f:
        f.write("// erzeugt von tools/collect.py, nicht von Hand aendern\n")
        f.write("window.BENCH_DATA = ")
        json.dump(data, f, indent=1, ensure_ascii=False)
        f.write(";\n")
    nb = sum(len(r["results"]) for r in runs)
    nc = sum(len(c) for r in runs for c in r["results"].values())
    print(f"{len(runs)} Lauf/Laeufe, {nb} Backends, {nc} Konfigurationen -> data.json, data.js")
    return 0


if __name__ == "__main__":
    sys.exit(main())
