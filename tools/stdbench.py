#!/usr/bin/env python3
"""Standardtest fuer llmbenches: Durchsatz, Kontext-Skalierung und Langkontext-Abruf (RULER-artig).

Misst gegen jeden OpenAI-kompatiblen Endpunkt (llama-server, Radiance, llm-router) und schreibt ins
llmbenches-Format:

    runs/<lauf>/<backend>/<cfg>.json          Durchsatz: 3 Prompts x N Wiederholungen, wie bisher
    runs/<lauf>/<backend>/<cfg>.longctx.json  Kontext-Skalierung und Needle-in-a-Haystack-Aufgaben
    runs/<lauf>/<backend>/<cfg>.code.json     Coding: HumanEval und MBPP, pass@1
    runs/<lauf>/<backend>/<cfg>.hard.json     schwere Aufgaben: LiveCodeBench v6, AIME 2026/2025, pass@1

Die Teile (--parts speed,ctx,code)
----------------------------------
1. Durchsatz: die Standard-Prompts (tools/stdprompts.json), 256 Tokens, greedy, ein Warmlauf.
2. Kontext-Skalierung: je Laenge ein Heuhaufen ohne Nadel und "erzaehle weiter", gemessen werden
   Prefill-Rate, Zeit bis zum ersten Token und die Decode-Rate in dieser Tiefe.
3. Abruf im langen Kontext, nach NVIDIAs RULER (github.com/NVIDIA/RULER, Apache-2.0): dieselben
   Vorlagen, Nadelsaetze und dieselbe Bewertung (string_match_all: Anteil der erwarteten Werte, die
   in der Antwort vorkommen). Aufgaben:
     niah_single_1    eine Nadel (Wort -> 7-stellige Zahl) in Rauschen ("The grass is green ...")
     niah_single_2    eine Nadel in Buchtext, bei mehreren Tiefen (klassischer NIAH-Tiefenscan)
     niah_single_3    eine Nadel in Buchtext, Wert ist eine UUID
     niah_multikey_1  vier Nadeln mit verschiedenen Schluesseln, gefragt ist einer
     niah_multikey_2  der Heuhaufen besteht nur aus aehnlichen Nadeln, gefragt ist eine
     niah_multivalue  ein Schluessel, vier Werte, alle gefragt
     niah_multiquery  vier Schluessel, alle gefragt
     vt               Variablenverfolgung: eine Kette aus 4 Zuweisungen im Rauschen
   Abweichungen von RULER: Der Heuhaufen "essay" ist gemeinfreie Literatur von Project Gutenberg
   (Pride and Prejudice, Sherlock Holmes, Moby Dick, A Tale of Two Cities) statt der Paul-Graham-
   Essays; die Schluesselwoerter kommen aus einer festen Wortliste statt aus `wonderwords`; und weil
   ein Chat-Endpunkt keinen Antwortanfang vorgibt, steht RULERs answer_prefix als Anweisung im
   Prompt ("Begin your answer with: ...").

4. Coding: OpenAI HumanEval (164 Aufgaben, MIT) und Google MBPP sanitized (427, CC-BY-4.0), beim
   ersten Lauf nach tools/_cache geladen. Gefragt wird mit EvalPlus' Chat-Anweisung (HumanEval) bzw.
   der MBPP-Originalformulierung samt ihren Tests; der letzte Python-Codeblock der Antwort wird mit
   den Unit-Tests ausgefuehrt. Greedy, pass@1. Die Aufgaben laufen in fester, mit --seed gemischter
   Reihenfolge, beide Sammlungen abwechselnd, so viele wie ins Budget passen; die Anzeige nennt
   dazu ein 95 %-Wilson-Intervall, weil eine Stichprobe von 15 Aufgaben wenig trennt.
   Der Code laeuft in bwrap: kein Netz, System nur lesend, /home und /mnt ausgeblendet, 2 GiB
   Speicher, 20 s CPU. Ohne bwrap wird der Teil uebersprungen (--unsafe-exec erzwingt ihn).

5. Schwere Aufgaben (--parts ...,hard; nicht im Standard): lange Denkketten, hier trennen sich
   die Modelle, wo HumanEval/MBPP schon gesaettigt sind.
     livecodebench  LiveCodeBench v6 (livecodebench/code_generation_lite test6.jsonl, 175 Aufgaben
                    von AtCoder und LeetCode, Jan-Apr 2025), Originalprompt, versteckte Testfaelle,
                    je Test 6 s wie im Original, Abbruch beim ersten Fehler. Die versteckten Tests
                    sind gepickelt und werden mit einem Unpickler geladen, der keine Klasse zulaesst.
     aime2026       AIME 2026 I+II (MathArena/aime_2026, 30 Aufgaben), Antwort in \boxed{}
     aime2025       AIME 2025 I+II (MathArena/aime_2025, 30 Aufgaben)
   --hard-limit N begrenzt je Sammlung (mit --seed gemischt), --hard-tokens max_tokens (Standard 65536).
   Achtung Datenstand: LiveCodeBench endet April 2025, neuere Modelle koennen die Aufgaben kennen.

MTP / Drafter
-------------
Liefert der Server timings.draft_n / draft_n_accepted (llama-server, Radiance), steht die
Akzeptanz in jeder Zeile: Durchsatz, Kontext-Skalierung (je Tiefe) und Coding (je Sammlung).
Mit/ohne MTP vergleicht man ueber zwei Konfigurationen (--cfg baseline / --cfg mtp).

Reihenfolge und Zeitlimit
-------------------------
Ohne Zeitlimit laeuft alles (Standard). Mit --budget SEKUNDEN wird der Lauf begrenzt; die Anfragen laufen
nach Wichtigkeit: erst je Laenge Skalierung und eine Nadel in 50 % Tiefe, dann Multi-Key und
Multi-Value, dann der Rest. Vor jeder Anfrage schaetzt das Skript ihre Dauer aus der gemessenen
Prefill-Rate; dem Coding-Teil bleibt dabei sein Anteil (--code-share, Standard 40 %) vorbehalten.
Passt eine Anfrage nicht mehr ins Budget, wird sie als "Zeitlimit" ausgelassen und so auch
angezeigt. Jede Anfrage beginnt an einer anderen Stelle des Heuhaufens, damit ein Prefix-Cache die
Prefill-Messung nicht schoent.

Aufruf
------
    tools/stdbench.py --url http://127.0.0.1:8888 --model inkling2-mini --key "$KEY" \\
        --run runs/2026-11-24-inkling2-dspark --backend radiance --cfg dspark

    --lengths 4096,16384,32768,65536   Ziel-Kontextlaengen in Token (Standard)
    --budget 0                         Sekunden fuer den ganzen Lauf, 0 = ohne Zeitlimit (Standard)
    --code-limit 0                     hoechstens N Aufgaben je Coding-Sammlung, 0 = alle
    --reps 3                           Wiederholungen je Durchsatz-Prompt
    --answer-tokens 2048               max_tokens fuer eine Abruf-Antwort (Reasoning zaehlt mit)
    --timeout 7200                     Sekunden ohne Daten vom Server, bis eine Anfrage aufgibt
    --no-think                         schickt chat_template_kwargs {"enable_thinking": false}
    --tasks all                        auch niah_single_1/3 und multikey_2 (Standard: Kernsatz)
    --parts speed,ctx,code             welche Teile (Standard alle)
    --code-share 0.4                   Budgetanteil fuer den Coding-Teil
    --code-bench humaneval,mbpp        Coding-Sammlungen
    --code-tokens 32768                max_tokens je Coding-Antwort (Reasoning zaehlt mit)
    --hard-bench livecodebench,aime2026,aime2025   schwere Sammlungen (Teil hard)
    --hard-limit 0                     hoechstens N Aufgaben je schwerer Sammlung, 0 = alle
    --hard-tokens 65536                max_tokens je schwerer Aufgabe
    --effort xhigh                     reasoning_effort je Anfrage, leer = Server-Standard

Der Schluessel kann auch in der Umgebung stehen: LLMB_KEY.
"""
import argparse, json, os, random, re, statistics as st, sys, time, urllib.error, urllib.request, uuid

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.join(ROOT, "tools", "_cache")

# ---------------------------------------------------------------- RULER-Vorlagen (Apache-2.0, NVIDIA)
NIAH_TEMPLATE = ("Some special magic {type_needle_v} are hidden within the following text. Make sure to "
                 "memorize it. I will quiz you about the {type_needle_v} afterwards.\n{context}\nWhat are all "
                 "the special magic {type_needle_v} for {query} mentioned in the provided text?")
NIAH_PREFIX = " The special magic {type_needle_v} for {query} mentioned in the provided text are"
NIAH_NEEDLE = "One of the special magic {type_needle_v} for {key} is: {value}."
VT_TEMPLATE = ("Memorize and track the chain(s) of variable assignment hidden in the following text.\n\n"
               "{context}\nQuestion: Find all variables that are assigned the value {query} in the text above.")
VT_PREFIX = (" Answer: According to the chain(s) of variable assignment in the text above, {num_v} variables "
             "are assigned the value {query}, they are: ")
NOISE = "The grass is green. The sky is blue. The sun is yellow. Here we go. There and back again."

# Gemeinfreie Buecher (Project Gutenberg), ueber Spiegel geladen: gutenberg.org selbst lehnt
# automatische Abrufe oft ab.
BOOKS = [("1342", "1/3/4/1342/1342-0.txt"), ("1661", "1/6/6/1661/1661-0.txt"),
         ("2701", "2/7/0/2701/2701-0.txt"), ("98", "9/98/98-0.txt")]
MIRRORS = ["https://gutenberg.pglaf.org", "https://mirrors.xmission.com/gutenberg"]

ADJ = ("abundant adorable agreeable alive ancient angry bewildered bright broad calm careful cheerful "
       "clever cloudy colossal crooked curious damp delightful dizzy eager elegant enormous faithful "
       "fancy fierce fluffy foolish fragile gentle gigantic glamorous gleaming graceful grumpy handsome "
       "helpful hollow hungry icy jolly kind lazy lively loud lucky magnificent mighty misty modern "
       "nervous noisy obedient odd orange panicky plain polite proud quaint quiet rapid rich round "
       "rustic scary shiny silent silly sparkling spicy steep stormy sturdy tame tender thankful "
       "tiny tricky vast victorious wandering wide witty wooden zany zealous").split()
NOUN = ("anchor apple arrow badge banjo barn beacon blanket bottle bridge bucket butter cabin camera "
        "candle canyon carpet castle cherry circle cloud comet copper cottage crayon crystal desk "
        "dolphin dragon drum eagle engine falcon feather ferry flute forest fountain garden giraffe "
        "glacier guitar hammer harbor helmet island jacket kettle ladder lantern lemon magnet maple "
        "meadow mirror monkey mountain needle oasis orchard otter paddle parrot pebble pepper piano "
        "pillow planet pocket puzzle quilt rabbit radar ribbon river rocket saddle shadow shovel "
        "spider spoon squirrel stadium tablet teapot thunder tiger tomato tower tractor trumpet "
        "tunnel umbrella valley violin wagon walrus whistle window wizard yogurt zebra").split()


# ---------------------------------------------------------------- Heuhaufen
def gutenberg_body(text):
    a = re.search(r"\*\*\* ?START OF (THE|THIS) PROJECT GUTENBERG[^\n]*\n", text)
    b = re.search(r"\*\*\* ?END OF (THE|THIS) PROJECT GUTENBERG", text)
    body = text[a.end() if a else 0: b.start() if b else len(text)]
    body = body.replace("\r\n", "\n")
    body = re.sub(r"[ \t]+", " ", body)
    body = re.sub(r"\n{3,}", "\n\n", body)
    return body.strip()


def load_corpus():
    os.makedirs(CACHE, exist_ok=True)
    parts = []
    for num, path in BOOKS:
        fn = os.path.join(CACHE, f"pg{num}.txt")
        if not os.path.exists(fn):
            data = None
            for m in MIRRORS:
                try:
                    with urllib.request.urlopen(urllib.request.Request(
                            f"{m}/{path}", headers={"User-Agent": "llmbenches-stdbench"}), timeout=60) as r:
                        data = r.read().decode("utf-8", errors="replace")
                    break
                except Exception as e:  # naechster Spiegel
                    print(f"  {m}/{path}: {e}", file=sys.stderr)
            if data is None:
                sys.exit(f"Heuhaufen-Buch {num} nicht ladbar; liegt es in {CACHE}, wird es benutzt")
            open(fn, "w").write(data)
        parts.append(gutenberg_body(open(fn, errors="replace").read()))
    return "\n\n".join(parts)


def sentences(text):
    """Grenzen, an denen eine Nadel eingesetzt werden darf: hinter einem Satzende."""
    return [m.end() for m in re.finditer(r"[.!?][\"')\]]?\s", text)]


# ---------------------------------------------------------------- Endpunkt
class Client:
    def __init__(self, url, model, key, extra, timeout=7200):
        self.url = url.rstrip("/") + "/v1/chat/completions"
        self.model, self.key, self.extra, self.timeout = model, key, extra, timeout

    def chat(self, text, max_tokens, timeout=None, system=None):
        timeout = timeout or self.timeout
        msgs = ([{"role": "system", "content": system}] if system else []) + [{"role": "user", "content": text}]
        body = {"model": self.model, "messages": msgs,
                "max_tokens": max_tokens, "temperature": 0, "top_k": 1, "seed": 42, "stream": True,
                "stream_options": {"include_usage": True}, **self.extra}
        hdr = {"Content-Type": "application/json"}
        if self.key:
            hdr["Authorization"] = f"Bearer {self.key}"
        req = urllib.request.Request(self.url, json.dumps(body).encode(), hdr)
        t0 = time.time(); first = None; last = t0; usage = {}; timings = {}
        content, reasoning = [], []
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                for line in r:
                    line = line.decode(errors="replace").strip()
                    if not line.startswith("data:") or line.endswith("[DONE]"):
                        continue
                    ev = json.loads(line[5:])
                    if ev.get("usage"):
                        usage = ev["usage"]
                    if ev.get("timings"):
                        timings = ev["timings"]
                    ch = ev.get("choices") or []
                    d = (ch[0].get("delta") or {}) if ch else {}
                    c, rc = d.get("content"), d.get("reasoning_content") or d.get("reasoning")
                    if c or rc:
                        now = time.time()
                        first = first or now
                        last = now
                        if c: content.append(c)
                        if rc: reasoning.append(rc)
        except urllib.error.HTTPError as e:
            msg = e.read().decode(errors="replace")[:300]
            return {"error": f"HTTP {e.code}: {msg}", "wall_s": time.time() - t0}
        except Exception as e:
            return {"error": f"{type(e).__name__}: {e}", "wall_s": time.time() - t0}
        n = usage.get("completion_tokens", 0)
        pn = usage.get("prompt_tokens", 0)
        dec = max(last - (first or last), 1e-6)
        out = {"pred_n": n, "pred_ms": dec * 1000, "tps": (n - 1) / dec if n > 1 else 0.0,
               "prompt_n": pn, "prompt_tps": pn / (first - t0) if first else 0.0,
               "ttft_ms": ((first or t0) - t0) * 1000, "wall_s": time.time() - t0,
               "content": "".join(content), "reasoning": "".join(reasoning)}
        if timings.get("draft_n"):
            out["draft_n"] = timings.get("draft_n")
            out["draft_accepted"] = timings.get("draft_n_accepted")
        return out


# ---------------------------------------------------------------- Aufgaben
class Builder:
    """Baut Prompts auf eine Ziel-Tokenzahl. Zeichen je Token wird je Heuhaufenart einmal am
    Server gemessen; die tatsaechliche Laenge steht danach in usage.prompt_tokens."""

    def __init__(self, client, corpus, rng):
        self.c, self.corpus, self.rng = client, corpus, rng
        self.cuts = sentences(corpus)
        self.cpt = {}

    def chars_per_token(self, kind):
        if kind not in self.cpt:
            sample = self.haystack(kind, 24000, start=0)
            base = self.c.chat("x", 1)
            r = self.c.chat("x " + sample, 1)
            if "error" in r or "error" in base:
                sys.exit(f"Kalibrierung gescheitert: {r.get('error') or base.get('error')}")
            self.cpt[kind] = len(sample) / max(1, r["prompt_n"] - base["prompt_n"])
            print(f"  {kind}: {self.cpt[kind]:.2f} Zeichen/Token", flush=True)
        return self.cpt[kind]

    def haystack(self, kind, nchars, start=None):
        if kind == "noise":
            return (NOISE + " ") * (nchars // (len(NOISE) + 1) + 1)
        if kind == "needle":   # nur aehnliche Nadeln (RULER niah_multikey_2)
            out, n = [], 0
            while n < nchars:
                s = NIAH_NEEDLE.format(type_needle_v="number", key=self.word(),
                                       value=self.rng.randint(10**6, 10**7 - 1)) + " "
                out.append(s); n += len(s)
            return "".join(out)
        # essay: ein Ausschnitt aus dem Buchtext ab einem Satzanfang, rundum fortgesetzt
        if start is None:
            start = self.rng.choice(self.cuts) if self.cuts else 0
        text = self.corpus[start:] + "\n\n" + self.corpus
        while len(text) < nchars:
            text += "\n\n" + self.corpus
        return text[:nchars]

    def word(self):
        return f"{self.rng.choice(ADJ)}-{self.rng.choice(NOUN)}"

    def value(self, vtype):
        if vtype == "numbers":
            return str(self.rng.randint(10**6, 10**7 - 1))
        return str(uuid.UUID(int=self.rng.getrandbits(128), version=4))

    @staticmethod
    def insert(text, needles, depths, kind):
        """Setzt needles[i] bei Tiefe depths[i] (0..1) an der naechsten Satzgrenze ein."""
        pos = []
        for d in depths:
            p = int(len(text) * d)
            if kind == "noise":
                p = (p // (len(NOISE) + 1)) * (len(NOISE) + 1)
            elif 0 < p < len(text):
                m = re.search(r"[.!?][\"')\]]?\s", text[p:])
                p = p + m.end() if m else len(text)
            pos.append(p)
        out, last = [], 0
        for p, n in sorted(zip(pos, needles)):
            out.append(text[last:p]); out.append(n + " "); last = p
        out.append(text[last:])
        return "".join(out)

    def niah(self, target, depth, haystack, vtype, nk, nv, nq):
        tv = vtype
        keys = []
        while len(keys) < nk:
            k = self.word()
            if k not in keys:
                keys.append(k)
        vals = [[self.value(vtype) for _ in range(nv)] for _ in keys]
        query_keys = keys[:nq] if nq > 1 else [keys[0]]
        single = nq * nv == 1        # RULER: num_needle_q * num_needle_v == 1
        tmpl, pref = NIAH_TEMPLATE, NIAH_PREFIX
        tv_s = tv
        if single:   # RULERs Umschreibung fuer eine Nadel
            tmpl = tmpl.replace("Some", "A").replace("are all", "is").replace("are", "is") \
                       .replace("answers", "answer")
            pref = pref.replace("are all", "is").replace("are", "is")
            tv_s = tv[:-1]
        needles = [NIAH_NEEDLE.format(type_needle_v=tv_s, key=k, value=v)
                   for k, vs in zip(keys, vals) for v in vs]
        query = query_keys[0] if len(query_keys) == 1 else \
            ", ".join(query_keys[:-1]) + ", and " + query_keys[-1]
        # Tiefen: die gefragte Nadel bei `depth`, weitere gleichmaessig verteilt
        if len(needles) == 1:
            depths = [depth]
        else:
            depths = [(depth + i / len(needles)) % 1.0 for i in range(len(needles))]
        expected = [v for k, vs in zip(keys, vals) if k in query_keys for v in vs]
        shell = tmpl.format(type_needle_v=tv_s, context="", query=query) + \
            "\nBegin your answer with:" + pref.format(type_needle_v=tv_s, query=query)
        return self._fill(target, haystack, shell, lambda ctx: self.insert(ctx, needles, depths, haystack),
                          lambda ctx: tmpl.format(type_needle_v=tv_s, context=ctx, query=query) +
                          "\nBegin your answer with:" + pref.format(type_needle_v=tv_s, query=query),
                          expected)

    def vt(self, target, hops=4):
        names = set()
        while len(names) < hops + 1:
            names.add("".join(self.rng.choice("ABCDEFGHIJKLMNOPQRSTUVWXYZ") for _ in range(5)))
        names = list(names)
        value = str(self.rng.randint(10000, 99999))
        chain = [f"VAR {names[0]} = {value}."] + \
                [f"VAR {names[i]} = VAR {names[i - 1]}." for i in range(1, hops + 1)]
        depths = sorted(self.rng.uniform(0.05, 0.95) for _ in chain)
        make = lambda ctx: VT_TEMPLATE.format(context=ctx, query=value) + "\nBegin your answer with:" + \
            VT_PREFIX.format(num_v=len(names), query=value)
        return self._fill(target, "noise", make(""), lambda ctx: self.insert(ctx, chain, depths, "noise"),
                          make, names)

    def scaling(self, target):
        tail = "\n\nContinue the text above for a few more paragraphs, in the same style."
        cpt = self.chars_per_token("essay")
        n = max(200, int((target - 40) * cpt))
        return self.haystack("essay", n) + tail

    def _fill(self, target, kind, shell, place, make, expected):
        cpt = self.chars_per_token(kind)
        shell_tok = len(shell) / cpt
        n = max(200, int((target - shell_tok - 30) * cpt))
        ctx = place(self.haystack(kind, n))
        return make(ctx), expected


TASKS = {   # name: (Prioritaet, Erzeuger(builder, ziel) -> (prompt, erwartet))
    "niah_single_2@50": (1, lambda b, t: b.niah(t, 0.5, "essay", "numbers", 1, 1, 1)),
    "niah_multikey_1":  (2, lambda b, t: b.niah(t, b.rng.uniform(0.1, 0.9), "essay", "numbers", 4, 1, 1)),
    "niah_multivalue":  (2, lambda b, t: b.niah(t, b.rng.uniform(0.1, 0.9), "essay", "numbers", 1, 4, 1)),
    "niah_single_2@10": (3, lambda b, t: b.niah(t, 0.1, "essay", "numbers", 1, 1, 1)),
    "niah_single_2@90": (3, lambda b, t: b.niah(t, 0.9, "essay", "numbers", 1, 1, 1)),
    "niah_multiquery":  (3, lambda b, t: b.niah(t, b.rng.uniform(0.1, 0.9), "essay", "numbers", 4, 1, 4)),
    "vt":               (3, lambda b, t: b.vt(t)),
    "niah_single_1":    (4, lambda b, t: b.niah(t, 0.5, "noise", "numbers", 1, 1, 1)),
    "niah_single_3":    (4, lambda b, t: b.niah(t, 0.5, "essay", "uuids", 1, 1, 1)),
    "niah_multikey_2":  (4, lambda b, t: b.niah(t, b.rng.uniform(0.1, 0.9), "needle", "numbers", 1, 1, 1)),
}


# Reihenfolge in der Anzeige: der Tiefenscan zusammen, dann von leicht nach schwer
DISPLAY = ["niah_single_2@10", "niah_single_2@50", "niah_single_2@90", "niah_single_1", "niah_single_3",
           "niah_multikey_1", "niah_multikey_2", "niah_multivalue", "niah_multiquery", "vt"]


def score(answer, expected):
    a = answer.lower()
    return sum(1.0 for r in expected if r.lower() in a) / len(expected)


# ---------------------------------------------------------------- Ablauf
def main():
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--url", required=True)
    ap.add_argument("--model", required=True)
    ap.add_argument("--key", default=os.environ.get("LLMB_KEY", ""))
    ap.add_argument("--run", required=True, help="Laufordner, z.B. runs/2026-11-24-thema")
    ap.add_argument("--backend", required=True)
    ap.add_argument("--cfg", default="baseline")
    ap.add_argument("--lengths", default="4096,16384,32768,65536")
    ap.add_argument("--budget", type=float, default=0,
                    help="Sekunden fuer den ganzen Lauf; 0 = ohne Zeitlimit (Standard)")
    ap.add_argument("--code-limit", type=int, default=0,
                    help="hoechstens so viele Aufgaben je Coding-Sammlung; 0 = alle")
    ap.add_argument("--reps", type=int, default=3)
    ap.add_argument("--answer-tokens", type=int, default=2048)
    ap.add_argument("--timeout", type=int, default=7200,
                    help="Sekunden ohne Daten vom Server (langer Prefill), bis eine Anfrage aufgibt")
    ap.add_argument("--no-think", action="store_true")
    ap.add_argument("--tasks", default="core", help="core | all | kommagetrennte Namen")
    ap.add_argument("--parts", default="speed,ctx,code", help="Teile, kommagetrennt: speed, ctx, code, hard")
    ap.add_argument("--code-share", type=float, default=0.4,
                    help="Anteil des Budgets, der dem Coding-Teil vorbehalten ist")
    ap.add_argument("--code-bench", default="humaneval,mbpp", help="humaneval, mbpp (abwechselnd gezogen)")
    ap.add_argument("--code-tokens", type=int, default=32768, help="max_tokens je Coding-Antwort")
    ap.add_argument("--hard-bench", default="livecodebench,aime2026,aime2025",
                    help="schwere Sammlungen: livecodebench, aime2026, aime2025 (abwechselnd gezogen)")
    ap.add_argument("--hard-limit", type=int, default=0, help="hoechstens so viele Aufgaben je schwerer Sammlung; 0 = alle")
    ap.add_argument("--hard-tokens", type=int, default=65536, help="max_tokens je schwerer Aufgabe")
    ap.add_argument("--effort", default="", help="reasoning_effort je Anfrage (z.B. low, high, xhigh); leer = Server-Standard")
    ap.add_argument("--unsafe-exec", action="store_true",
                    help="erzeugten Code ohne bwrap-Sandbox ausfuehren (nur wenn bwrap fehlt)")
    ap.add_argument("--seed", type=int, default=42)
    ap.add_argument("--extra-body", default="{}", help="JSON, wird in jede Anfrage gemischt")
    a = ap.parse_args()

    extra = json.loads(a.extra_body)
    if a.no_think:
        extra.setdefault("chat_template_kwargs", {})["enable_thinking"] = False
    if a.effort:
        # Radiance liest das Feld oben, llama-server/Jinja die Template-Variable
        extra["reasoning_effort"] = a.effort
        extra.setdefault("chat_template_kwargs", {})["reasoning_effort"] = a.effort
    cl = Client(a.url, a.model, a.key, extra, a.timeout)
    out = os.path.join(a.run, a.backend)
    os.makedirs(out, exist_ok=True)
    t_start = time.time()
    parts = {x.strip() for x in a.parts.split(",") if x.strip()}
    bad = parts - {"speed", "ctx", "code", "hard"}
    if bad:
        sys.exit(f"unbekannte Teile: {bad}")
    left = (lambda: a.budget - (time.time() - t_start)) if a.budget > 0 else (lambda: float("inf"))
    # Mit Zeitlimit bekommt der Coding-Teil seinen Anteil fest: der Langkontext darf ihn nicht aufbrauchen.
    code_reserve = a.budget * a.code_share if "code" in parts and a.budget > 0 else 0.0
    ctx_left = lambda: left() - code_reserve
    log = open(os.path.join(out, f"{a.cfg}.stdbench.log"), "a")

    def say(*x):
        s = " ".join(str(v) for v in x)
        print(s, flush=True); log.write(s + "\n"); log.flush()

    say(f"### stdbench {time.strftime('%Y-%m-%d %H:%M')} model={a.model} cfg={a.cfg} budget={f"{a.budget:.0f}s" if a.budget > 0 else "ohne"}"
        + (f" effort={a.effort}" if a.effort else ""))

    # ---- 1. Durchsatz
    if "speed" in parts:
        prompts = json.load(open(os.path.join(ROOT, "tools", "stdprompts.json")))
        w = cl.chat(prompts[0]["text"], 32)
        if "error" in w:
            sys.exit(f"Warmlauf gescheitert: {w['error']}")
        rows = []
        n_speed = len(prompts) * a.reps
        for i, p in enumerate(prompts):
            for rep in range(1, a.reps + 1):
                progress(a, out, "speed", i * a.reps + rep - 1, n_speed)
                if left() < 30:
                    say(f"speed {p['id']} {rep}: Zeitlimit"); continue
                r = cl.chat(p["text"], 256)
                if "error" in r:
                    say(f"speed {p['id']} {rep}: {r['error']}"); continue
                rows.append({"cfg": a.cfg, "prompt": p["id"], "rep": rep,
                             "draft_n": r.get("draft_n"), "draft_accepted": r.get("draft_accepted"),
                             **{k: r[k] for k in ("pred_n", "pred_ms", "tps", "prompt_n", "prompt_tps",
                                                  "ttft_ms")}})
                say(f"speed {p['id']} {rep}: {r['tps']:.2f} t/s, prefill {r['prompt_tps']:.0f} t/s")
        if rows:
            json.dump(rows, open(os.path.join(out, f"{a.cfg}.json"), "w"), indent=1)
            say(f"speed Median {st.median(r['tps'] for r in rows):.2f} t/s")

    if "ctx" in parts:
        run_ctx(a, cl, say, ctx_left, t_start, out)
    if "code" in parts:
        run_code(a, cl, say, left, t_start, out)
    if "hard" in parts:
        run_hard(a, cl, say, left, t_start, out)
    say(f"### stdbench fertig nach {time.time() - t_start:.0f} s")
    return 0


def progress(a, out, part, done, planned):
    """<cfg>.progress.json: Stand fuer den Router-Tab (Teil, erledigt/geplant)."""
    path = os.path.join(out, f"{a.cfg}.progress.json")
    with open(path + ".tmp", "w") as f:
        json.dump({"part": part, "done": done, "planned": planned, "t": round(time.time())}, f)
    os.replace(path + ".tmp", path)


def run_ctx(a, cl, say, left, t_start, out):
    """Teil 2 und 3: Kontext-Skalierung und Abrufaufgaben; `left` ist das Restbudget dieses Teils."""
    rng = random.Random(a.seed)
    b = Builder(cl, load_corpus(), rng)
    lengths = [int(x) for x in a.lengths.split(",") if x.strip()]
    if a.tasks == "core":
        names = [n for n, (p, _) in TASKS.items() if p <= 3]
    elif a.tasks == "all":
        names = list(TASKS)
    else:
        names = [n.strip() for n in a.tasks.split(",")]
        bad = [n for n in names if n not in TASKS]
        if bad:
            sys.exit(f"unbekannte Aufgabe(n): {bad}; bekannt: {list(TASKS)}")
    # Plan: (Prioritaet, Laenge, Art, Aufgabe); Skalierung hat Prioritaet 1 wie die Kernnadel
    plan = [(1, L, "scaling", None) for L in lengths] + \
           [(TASKS[n][0], L, "niah", n) for L in lengths for n in names]
    plan.sort(key=lambda x: (x[0], x[1], x[3] or ""))

    say("Kalibrierung (Zeichen je Token):")
    rate = {}     # Laenge -> gemessene Prefill-Rate
    gen = {"scaling": [], "niah": []}   # gemessene Antwortzeiten (ohne Prefill) je Art
    res = []

    def estimate(L, kind, max_tokens):
        if not rate:
            return 0.0
        known = sorted(rate)
        below = [k for k in known if k <= L]
        ref = below[-1] if below else known[0]
        # Prefill wird mit der Laenge langsamer: oberhalb der laengsten Messung linear zuschlagen
        pre = L / rate[ref] * (1.0 if ref == L else 1.0 + 0.5 * (L / ref - 1))
        ans = max(gen[kind]) if gen[kind] else max_tokens / 15.0
        return pre + ans

    def save(final):
        shown = [n for n in DISPLAY if n in names] + [n for n in names if n not in DISPLAY]
        doc = {"version": 1, "model": a.model, "cfg": a.cfg, "lengths": lengths, "tasks": shown,
               "budget_s": a.budget or None, "elapsed_s": round(time.time() - t_start, 1),
               "answer_tokens": a.answer_tokens, "no_think": a.no_think, "seed": a.seed,
               "complete": final, "planned": len(plan),
               "chars_per_token": {k: round(v, 3) for k, v in b.cpt.items()}, "rows": res}
        path = os.path.join(out, f"{a.cfg}.longctx.json")
        with open(path + ".tmp", "w") as f:
            json.dump(doc, f, indent=1, ensure_ascii=False)
        os.replace(path + ".tmp", path)
        return doc

    for i, (prio, L, kind, task) in enumerate(plan):
        progress(a, out, "ctx", i, len(plan))
        if i:
            save(False)
        mt = 128 if kind == "scaling" else a.answer_tokens
        est = estimate(L, kind, mt)
        if est > left():
            res.append({"kind": kind, "task": task, "target": L, "skipped": "Zeitlimit",
                        "est_s": round(est, 1)})
            say(f"{kind} {task or ''} {L}: ausgelassen (geschaetzt {est:.0f} s, uebrig {left():.0f} s)")
            continue
        if kind == "scaling":
            prompt, expected = b.scaling(L), None
        else:
            prompt, expected = TASKS[task][1](b, L)
        r = cl.chat(prompt, mt)
        row = {"kind": kind, "task": task, "target": L}
        if "error" in r:
            row["error"] = r["error"]
            res.append(row)
            say(f"{kind} {task or ''} {L}: FEHLER {r['error']}")
            continue
        row.update({k: round(r[k], 2) if isinstance(r[k], float) else r[k]
                    for k in ("prompt_n", "prompt_tps", "ttft_ms", "tps", "pred_n", "wall_s")})
        if r.get("draft_n"):
            row.update(draft_n=r["draft_n"], draft_accepted=r["draft_accepted"])
        if r["prompt_tps"] > 0 and r["prompt_n"] > 0 and (kind == "scaling" or L not in rate):
            rate[L] = r["prompt_tps"]
        gen[kind].append(max(0.0, r["wall_s"] - r["ttft_ms"] / 1000))
        if kind == "scaling":
            acc = f", Akzeptanz {100 * r['draft_accepted'] / r['draft_n']:.0f} %" if r.get("draft_n") else ""
            say(f"scaling {L}: {r['prompt_n']} Tok, Prefill {r['prompt_tps']:.0f} t/s, "
                f"TTFT {r['ttft_ms'] / 1000:.1f} s, Decode {r['tps']:.1f} t/s{acc}")
        else:
            ans = r["content"].strip()
            from_reasoning = False
            if not ans:
                ans, from_reasoning = r["reasoning"], True
            sc = score(ans, expected)
            row.update({"score": round(sc, 3), "expected": expected, "answer": ans[-400:],
                        "from_reasoning": from_reasoning})
            if "@" in task:
                row["depth"] = int(task.split("@")[1]) / 100
            say(f"{task} {L}: {sc:.2f} ({r['prompt_n']} Tok, {r['wall_s']:.1f} s)"
                f"{' [nur im Reasoning]' if from_reasoning else ''}")
        res.append(row)

    progress(a, out, "ctx", len(plan), len(plan))
    doc = save(True)
    sc = [r["score"] for r in res if "score" in r]
    say(f"### Langkontext fertig nach {doc['elapsed_s']:.0f} s; Abruf-Score {100 * st.fmean(sc):.1f} % "
        f"ueber {len(sc)} Aufgaben, {sum(1 for r in res if r.get('skipped'))} ausgelassen"
        if sc else f"### Langkontext fertig nach {doc['elapsed_s']:.0f} s")


# ---------------------------------------------------------------- Teil 4: Coding (HumanEval, MBPP)
CODE_SETS = {
    # OpenAI HumanEval, MIT-Lizenz: 164 Funktionen mit Docstring, Tests per check(entry_point)
    "humaneval": "https://github.com/openai/human-eval/raw/master/data/HumanEval.jsonl.gz",
    # Google MBPP, handgeprueftes "sanitized"-Teilstueck (427 Aufgaben), CC-BY-4.0
    "mbpp": "https://raw.githubusercontent.com/google-research/google-research/master/mbpp/sanitized-mbpp.json",
}
# Die Anweisung, mit der EvalPlus Chat-Modelle fragt
EVALPLUS_INSTR = ("Please provide a self-contained Python script that solves the following problem in a "
                  "markdown code block:")


def mbpp_entry(tests):
    """Gesuchte Funktion aus den Beispielaufrufen im Prompt, vor der Generierung."""
    import ast, builtins
    try:
        tree = ast.parse(tests)
    except SyntaxError:
        return None
    names = {node.func.id for node in ast.walk(tree)
             if isinstance(node, ast.Call) and isinstance(node.func, ast.Name)}
    # Ein einzelnes sum(...) kann die gesuchte Funktion sein. Bei mehreren
    # Namen sind Aufrufe wie sorted(f(...)) oft nur Hilfen zum Vergleichen.
    if len(names) > 1:
        names.difference_update(vars(builtins))
    return next(iter(names)) if len(names) == 1 else None


def load_code_set(name):
    import gzip
    os.makedirs(CACHE, exist_ok=True)
    url = CODE_SETS[name]
    fn = os.path.join(CACHE, os.path.basename(url))
    if not os.path.exists(fn):
        with urllib.request.urlopen(urllib.request.Request(
                url, headers={"User-Agent": "llmbenches-stdbench"}), timeout=120) as r:
            open(fn, "wb").write(r.read())
    if name == "humaneval":
        probs = [json.loads(l) for l in gzip.open(fn, "rt") if l.strip()]
        return [{"bench": name, "id": p["task_id"], "entry": p["entry_point"], "stub": p["prompt"],
                 "prompt": f"{EVALPLUS_INSTR}\n```python\n{p['prompt'].strip()}\n```",
                 "test": p["test"] + f"\n\ncheck({p['entry_point']})\n"} for p in probs]
    with open(fn) as f:
        probs = json.load(f)
    out = []
    for p in probs:
        tests = "\n".join(p["test_list"])
        # MBPP-Originalformulierung (Austin et al. 2021) plus die Code-Block-Anweisung
        text = (f"You are an expert Python programmer, and here is your task: {p['prompt']} "
                f"Your code should pass these tests:\n\n{tests}\n\n"
                "Answer with the complete Python code in one markdown code block.")
        out.append({"bench": name, "id": f"Mbpp/{p['task_id']}", "entry": mbpp_entry(tests), "stub": "",
                    "prompt": text,
                    "test": "\n".join(p.get("test_imports") or []) + "\n\n" + tests + "\n"})
    return out


def extract_code(text, stub, entry):
    """Der letzte Python-Codeblock der Antwort (ein Modell schreibt oft erst ein Beispiel). Fehlt die
    gesuchte Funktion darin, gewinnt der Block, der sie definiert; fehlt sie ueberall, wird bei
    HumanEval der Aufgabenkopf vorangestellt, wie EvalPlus es tut."""
    blocks = re.findall(r"```(?:python|py|Python)?[ \t]*\n(.*?)```", text, re.S)
    if not blocks:
        m = re.search(r"```(?:python|py)?[ \t]*\n(.*)", text, re.S)   # abgeschnittener Block
        blocks = [m.group(1)] if m else [text]
    code = blocks[-1]
    if entry:
        defining = [b for b in blocks if re.search(rf"def\s+{re.escape(entry)}\s*\(", b)]
        if defining:
            code = defining[-1]
        elif stub:
            code = stub + code
    return code


def sandbox_cmd(path, unsafe):
    py = [sys.executable, "-I", path]
    if unsafe:
        return py
    # Kein Netz, System nur lesend, /home und /mnt ausgeblendet (keine Schluessel lesbar),
    # nur das Arbeitsverzeichnis beschreibbar.
    d = os.path.dirname(path)
    return ["bwrap", "--unshare-all", "--die-with-parent", "--new-session",
            "--ro-bind", "/", "/", "--tmpfs", "/home", "--tmpfs", "/mnt", "--tmpfs", "/root",
            "--tmpfs", "/tmp", "--dev", "/dev", "--proc", "/proc",
            "--bind", d, d, "--chdir", d] + py


def run_tests(program, unsafe, timeout=20):
    import resource, subprocess, tempfile
    def limits():
        resource.setrlimit(resource.RLIMIT_AS, (2 << 30, 2 << 30))
        resource.setrlimit(resource.RLIMIT_CPU, (timeout, timeout))
        resource.setrlimit(resource.RLIMIT_FSIZE, (64 << 20, 64 << 20))
    with tempfile.TemporaryDirectory(prefix="stdbench-", dir=CACHE) as d:
        path = os.path.join(d, "prog.py")
        open(path, "w").write(program)
        try:
            p = subprocess.run(sandbox_cmd(path, unsafe), capture_output=True, text=True,
                               timeout=timeout, preexec_fn=limits)
        except subprocess.TimeoutExpired:
            return False, "Zeitueberschreitung"
        err = (p.stderr or "").strip().splitlines()
        return p.returncode == 0, (err[-1][:200] if err else f"Exit {p.returncode}") if p.returncode else ""


def wilson(k, n, z=1.96):
    if n == 0:
        return None, None
    ph = k / n
    den = 1 + z * z / n
    c = (ph + z * z / (2 * n)) / den
    h = z * ((ph * (1 - ph) / n + z * z / (4 * n * n)) ** 0.5) / den
    return round(max(0.0, c - h), 3), round(min(1.0, c + h), 3)


def run_code(a, cl, say, left, t_start, out):
    """Teil 4: Coding. Aufgaben aus HumanEval und MBPP in fester, mit --seed gemischter Reihenfolge,
    abwechselnd gezogen; so viele, wie ins Restbudget passen. pass@1, greedy."""
    import hashlib, shutil
    if not a.unsafe_exec and not shutil.which("bwrap"):
        say("code: bwrap fehlt, erzeugter Code wird nicht ungeschuetzt ausgefuehrt (--unsafe-exec)")
        return
    sets, sizes = [], {}
    for name in [x.strip() for x in a.code_bench.split(",") if x.strip()]:
        if name not in CODE_SETS:
            sys.exit(f"unbekannter Coding-Benchmark {name}; bekannt: {list(CODE_SETS)}")
        probs = load_code_set(name)
        sizes[name] = len(probs)
        random.Random(a.seed).shuffle(probs)
        if a.code_limit > 0:
            probs = probs[:a.code_limit]
        sets.append(probs)
    import itertools
    order = [p for grp in itertools.zip_longest(*sets) for p in grp if p is not None]
    ok, msg = run_tests("assert 1 + 1 == 2\n", a.unsafe_exec)
    if not ok:
        say(f"code: die Sandbox laeuft nicht ({msg}); Teil uebersprungen")
        return
    t0 = time.time()
    rows, walls = [], []
    path = os.path.join(out, f"{a.cfg}.code.json")

    def save(final):
        """Zwischenstand nach jeder Aufgabe schreiben, damit ein Abbruch (Stop im Router) nichts verliert."""
        summary = {}
        for name in sorted({r["bench"] for r in rows}):
            rs = [r for r in rows if r["bench"] == name]
            k = sum(r["passed"] for r in rs)
            lo, hi = wilson(k, len(rs))
            dn = sum(r.get("draft_n") or 0 for r in rs)
            da = sum(r.get("draft_accepted") or 0 for r in rs)
            pn = sum(r.get("pred_n") or 0 for r in rs)
            tp = [r["tps"] for r in rs if r.get("tps")]
            summary[name] = {"passed": k, "n": len(rs), "pass1": round(k / len(rs), 3), "ci95": [lo, hi],
                             "of": sizes[name],
                             "tps_median": round(st.median(tp), 2) if tp else None,
                             "acceptance": round(da / dn, 3) if dn else None,
                             "mean_len": round(pn / (pn - da), 2) if dn and pn > da else None}
            if final:
                say(f"code {name}: {k}/{len(rs)} bestanden = {100 * k / len(rs):.1f} % "
                    f"(95 %-Intervall {100 * lo:.0f}-{100 * hi:.0f} %)")
        doc = {"version": 1, "model": a.model, "cfg": a.cfg, "benches": list(sizes),
               "seed": a.seed, "code_tokens": a.code_tokens, "no_think": a.no_think,
               "sandbox": "none" if a.unsafe_exec else "bwrap",
               "elapsed_s": round(time.time() - t0, 1), "complete": final, "planned": len(order),
               "summary": summary, "rows": rows}
        if "mbpp" in doc["benches"]:
            doc["mbpp_extractor"] = "prompt-entry-v1"
        tmp = path + ".tmp"
        with open(tmp, "w") as f:
            json.dump(doc, f, indent=1, ensure_ascii=False)
        os.replace(tmp, path)

    for p in order:
        progress(a, out, "code", len(rows), len(order))
        est = max(walls) if walls else 0.0
        if est > left():
            break
        r = cl.chat(p["prompt"], a.code_tokens)
        row = {"bench": p["bench"], "id": p["id"]}
        if "error" in r:
            row.update({"passed": False, "error": r["error"]})
            rows.append(row); say(f"{p['id']}: FEHLER {r['error']}")
            walls.append(r.get("wall_s", 0)); save(False); continue
        text = r["content"]
        from_reasoning = not text.strip()
        if from_reasoning:
            text = r["reasoning"]
        code = extract_code(text, p["stub"], p["entry"])
        passed, why = run_tests(code + "\n\n" + p["test"], a.unsafe_exec)
        walls.append(r["wall_s"])
        row.update({"passed": passed, "why": why, "pred_n": r["pred_n"], "wall_s": round(r["wall_s"], 2),
                    "tps": round(r["tps"], 2), "from_reasoning": from_reasoning,
                    "answer_sha256": hashlib.sha256(text.encode()).hexdigest(),
                    "code_sha256": hashlib.sha256(code.encode()).hexdigest(),
                    "truncated": r["pred_n"] >= a.code_tokens,
                    "draft_n": r.get("draft_n"), "draft_accepted": r.get("draft_accepted")})
        if row["truncated"]:
            # Ende der abgeschnittenen Antwort, um Schleifen erkennen zu koennen
            row["tail"] = text[-2000:]
        rows.append(row)
        say(f"{p['id']}: {'bestanden' if passed else 'nicht bestanden'}"
            f"{'' if passed else ' (' + why + ')'} [{r['pred_n']} Tok, {r['wall_s']:.1f} s]")
        save(False)
    progress(a, out, "code", len(rows), len(order))
    save(True)


# ---------------------------------------------------------------- Teil 5: schwere Aufgaben
HARD_SETS = ("livecodebench", "aime2026", "aime2025")
LCB_URL = "https://huggingface.co/datasets/livecodebench/code_generation_lite/resolve/main/test6.jsonl"
AIME_API = ("https://datasets-server.huggingface.co/rows?dataset=MathArena/{ds}"
            "&config=default&split=train&offset=0&length=100")
# LiveCodeBench-Originalprompt (lcb_runner/prompts/code_generation.py, generische Chat-Variante)
LCB_SYSTEM = ("You are an expert Python programmer. You will be given a question (problem specification) and "
              "will generate a correct Python program that matches the specification and passes all tests.")
LCB_FMT_CALL = ("### Format: You will use the following starter code to write the solution to the problem and "
                "enclose your code within delimiters.\n```python\n{starter}\n```\n\n")
LCB_FMT_STDIN = ("### Format: Read the inputs from stdin solve the problem and write the answer to stdout (do not "
                 "directly test on the sample inputs). Enclose your code within delimiters as follows. Ensure that "
                 "when the python program runs, it reads the inputs, runs the algorithm and writes output to "
                 "STDOUT.\n```python\n# YOUR CODE HERE\n```\n\n")
# lcb_runner/evaluation/testing_util.py: diese Importe stehen vor jeder Loesung
LCB_IMPORTS = ("from string import *\nfrom re import *\nfrom datetime import *\nfrom collections import *\n"
               "from heapq import *\nfrom bisect import *\nfrom copy import *\nfrom math import *\n"
               "from random import *\nfrom statistics import *\nfrom itertools import *\nfrom functools import *\n"
               "from operator import *\nfrom io import *\nfrom sys import *\nfrom json import *\n"
               "from builtins import *\nfrom typing import *\nimport string\nimport re\nimport datetime\n"
               "import collections\nimport heapq\nimport bisect\nimport copy\nimport math\nimport random\n"
               "import statistics\nimport itertools\nimport functools\nimport operator\nimport io\nimport sys\n"
               "import json\nsys.setrecursionlimit(50000)\n")
AIME_INSTR = "Please reason step by step, and put your final answer within \\boxed{}."
LCB_TEST_S = 6   # Sekunden je Testfall, wie LiveCodeBench

# Laeuft in der Sandbox: prog.py gegen tests.json, je Test ein eigener Prozess, Abbruch beim ersten Fehler.
LCB_RUNNER = r'''
import json, subprocess, sys
from decimal import Decimal, InvalidOperation
kind, fn, limit = sys.argv[1], sys.argv[2], float(sys.argv[3])
tests = json.load(open("tests.json"))
CALL = """
import json, sys
sys.setrecursionlimit(50000)
import prog
args = [json.loads(x) for x in sys.stdin.read().split("\\n") if x.strip()]
res = getattr(prog.Solution(), %r)(*args)
sys.stdout.write(json.dumps(res))
"""
def num(x):
    try: return Decimal(x)
    except (InvalidOperation, ValueError): return None
def same_stdout(got, exp):
    g = [l.strip() for l in got.strip().split("\n")]
    e = [l.strip() for l in exp.strip().split("\n")]
    if g == e: return True
    g, e = got.split(), exp.split()
    if len(g) != len(e): return False
    for x, y in zip(g, e):
        if x == y: continue
        a, b = num(x), num(y)
        if a is None or b is None or a != b: return False
    return True
if kind == "functional":
    open("call.py", "w").write(CALL % fn)
cmd = [sys.executable, "-I", "prog.py"] if kind == "stdin" else [sys.executable, "-I", "-c",
       "import sys; sys.path.insert(0, '.'); exec(open('call.py').read())"]
for i, t in enumerate(tests):
    try:
        p = subprocess.run(cmd, input=t["input"], capture_output=True, text=True, timeout=limit)
    except subprocess.TimeoutExpired:
        print(json.dumps({"passed": False, "why": f"Zeit (Test {i + 1}/{len(tests)})", "done": i})); sys.exit()
    if p.returncode != 0:
        err = (p.stderr or "").strip().splitlines()
        print(json.dumps({"passed": False, "why": f"Test {i + 1}/{len(tests)}: " + (err[-1][:160] if err else f"Exit {p.returncode}"), "done": i})); sys.exit()
    if kind == "stdin":
        ok = same_stdout(p.stdout, t["output"])
    else:
        try:
            ok = json.loads(p.stdout) == json.loads(t["output"])
        except ValueError:
            ok = False
    if not ok:
        print(json.dumps({"passed": False, "why": f"falsche Ausgabe (Test {i + 1}/{len(tests)})", "done": i})); sys.exit()
print(json.dumps({"passed": True, "why": "", "done": len(tests)}))
'''


def _fetch(url, fn, timeout=600):
    """Datei einmal nach tools/_cache laden (heruntergeladene Daten sind nur Daten, nie Code)."""
    if not os.path.exists(fn):
        os.makedirs(os.path.dirname(fn), exist_ok=True)
        with urllib.request.urlopen(urllib.request.Request(
                url, headers={"User-Agent": "llmbenches-stdbench"}), timeout=timeout) as r:
            data = r.read()
        open(fn + ".tmp", "wb").write(data)
        os.replace(fn + ".tmp", fn)
    return fn


def lcb_private_tests(blob):
    """Die versteckten Tests von LiveCodeBench sind base64(zlib(pickle(json-Text))). Gepickelte Daten aus
    dem Netz koennten beim Laden Code ausfuehren; dieser Unpickler laedt deshalb keine einzige Klasse und
    laesst nur Grundtypen durch."""
    import base64, io, pickle, zlib

    class Plain(pickle.Unpickler):
        def find_class(self, module, name):
            raise pickle.UnpicklingError(f"Klasse {module}.{name} im Testdatensatz abgelehnt")
    try:
        return json.loads(blob)
    except ValueError:
        pass
    obj = Plain(io.BytesIO(zlib.decompress(base64.b64decode(blob)))).load()
    return json.loads(obj) if isinstance(obj, str) else obj


def load_hard_set(name):
    if name == "livecodebench":
        fn = _fetch(LCB_URL, os.path.join(CACHE, "lcb", "test6.jsonl"))
        out = []
        for line in open(fn):
            if not line.strip():
                continue
            p = json.loads(line)
            starter = p.get("starter_code") or ""
            fmt = LCB_FMT_CALL.format(starter=starter) if starter.strip() else LCB_FMT_STDIN
            meta = json.loads(p.get("metadata") or "{}")
            out.append({"bench": name, "id": f"LCB/{p['question_id']}", "kind": "lcb",
                        "difficulty": p.get("difficulty"), "date": (p.get("contest_date") or "")[:10],
                        "system": LCB_SYSTEM,
                        "prompt": f"### Question:\n{p['question_content']}\n\n{fmt}"
                                  "### Answer: (use the provided format with backticks)\n\n",
                        "func": meta.get("func_name"), "_raw": p})
        return out
    ds = {"aime2026": "aime_2026", "aime2025": "aime_2025"}[name]
    fn = os.path.join(CACHE, f"{ds}.json")
    if not os.path.exists(fn):
        with urllib.request.urlopen(urllib.request.Request(
                AIME_API.format(ds=ds), headers={"User-Agent": "llmbenches-stdbench"}), timeout=120) as r:
            rows = [x["row"] for x in json.load(r)["rows"]]
        json.dump(rows, open(fn, "w"), ensure_ascii=False)
    return [{"bench": name, "id": f"{name.upper()}/{p['problem_idx']}", "kind": "aime",
             "answer": int(p["answer"]), "prompt": f"{p['problem']}\n\n{AIME_INSTR}", "system": None}
            for p in json.load(open(fn))]


def lcb_tests(p):
    raw = p["_raw"]
    tests = json.loads(raw["public_test_cases"]) + lcb_private_tests(raw["private_test_cases"])
    kind = tests[0].get("testtype", "stdin") if tests else "stdin"
    return kind, [{"input": t["input"], "output": t["output"]} for t in tests]


def run_lcb(code, p, unsafe):
    import resource, subprocess, tempfile
    kind, tests = lcb_tests(p)
    if kind == "functional" and not p.get("func"):
        return False, "Aufgabe ohne func_name"

    def limits():
        resource.setrlimit(resource.RLIMIT_AS, (4 << 30, 4 << 30))
        resource.setrlimit(resource.RLIMIT_FSIZE, (256 << 20, 256 << 20))
    with tempfile.TemporaryDirectory(prefix="stdbench-lcb-", dir=CACHE) as d:
        open(os.path.join(d, "prog.py"), "w").write(LCB_IMPORTS + "\n" + code)
        json.dump(tests, open(os.path.join(d, "tests.json"), "w"))
        runner = os.path.join(d, "runner.py")
        open(runner, "w").write(LCB_RUNNER)
        cmd = sandbox_cmd(runner, unsafe) + [kind, p.get("func") or "-", str(LCB_TEST_S)]
        try:
            r = subprocess.run(cmd, capture_output=True, text=True, preexec_fn=limits,
                               timeout=min(LCB_TEST_S * len(tests) + 60, 600))
        except subprocess.TimeoutExpired:
            return False, "Zeit (gesamt)"
        try:
            res = json.loads((r.stdout or "").strip().splitlines()[-1])
        except (ValueError, IndexError):
            err = (r.stderr or "").strip().splitlines()
            return False, "Runner: " + (err[-1][:160] if err else f"Exit {r.returncode}")
        return res["passed"], res["why"]


def boxed_answer(text):
    """Inhalt des letzten \\boxed{...} (Klammern gezaehlt), sonst die letzte Zahl im Text."""
    i = text.rfind("\\boxed")
    if i >= 0:
        j = text.find("{", i)
        if j >= 0:
            depth, k = 0, j
            while k < len(text):
                if text[k] == "{": depth += 1
                elif text[k] == "}":
                    depth -= 1
                    if depth == 0:
                        inner = text[j + 1:k]
                        m = re.findall(r"-?\d+", re.sub(r"\{,\}|\\[,!]|,", "", inner))
                        return int(m[-1]) if m else None
                k += 1
    m = re.findall(r"-?\d+", text.replace(",", ""))
    return int(m[-1]) if m else None


def run_hard(a, cl, say, left, t_start, out):
    """Teil 5: schwere, lang denkende Aufgaben. LiveCodeBench v6 (Wettbewerbsaufgaben Jan-Apr 2025,
    versteckte Tests, Code in bwrap) und AIME 2026/2025 (Antwort 0-999 in \\boxed{}). Greedy, pass@1,
    feste mit --seed gemischte Reihenfolge, Sammlungen abwechselnd, je Sammlung hoechstens --hard-limit."""
    import itertools, shutil
    names = [x.strip() for x in a.hard_bench.split(",") if x.strip()]
    bad = [n for n in names if n not in HARD_SETS]
    if bad:
        sys.exit(f"unbekannte schwere Sammlung(en) {bad}; bekannt: {list(HARD_SETS)}")
    if "livecodebench" in names and not a.unsafe_exec and not shutil.which("bwrap"):
        say("hard: bwrap fehlt, LiveCodeBench wird uebersprungen (--unsafe-exec)")
        names.remove("livecodebench")
    sets, total = [], {}
    for name in names:
        try:
            probs = load_hard_set(name)
        except Exception as e:
            say(f"hard {name}: nicht ladbar ({type(e).__name__}: {e}), uebersprungen")
            continue
        total[name] = len(probs)
        random.Random(a.seed).shuffle(probs)
        if a.hard_limit > 0:
            probs = probs[:a.hard_limit]
        sets.append(probs)
    order = [p for grp in itertools.zip_longest(*sets) for p in grp if p is not None]
    if not order:
        say("hard: keine Aufgaben"); return
    t0 = time.time()
    rows, walls = [], []
    path = os.path.join(out, f"{a.cfg}.hard.json")

    def save(final):
        summary = {}
        for name in [n for n in names if any(r["bench"] == n for r in rows)]:
            rs = [r for r in rows if r["bench"] == name]
            k = sum(r["passed"] for r in rs)
            lo, hi = wilson(k, len(rs))
            dn = sum(r.get("draft_n") or 0 for r in rs)
            da = sum(r.get("draft_accepted") or 0 for r in rs)
            pn = sum(r.get("pred_n") or 0 for r in rs)
            tp = [r["tps"] for r in rs if r.get("tps")]
            e = {"passed": k, "n": len(rs), "pass1": round(k / len(rs), 3), "ci95": [lo, hi],
                 "of": total.get(name), "tps_median": round(st.median(tp), 2) if tp else None,
                 "acceptance": round(da / dn, 3) if dn else None,
                 "mean_len": round(pn / (pn - da), 2) if dn and pn > da else None,
                 "tokens_mean": round(pn / len(rs)), "truncated": sum(1 for r in rs if r.get("truncated"))}
            diffs = sorted({r["difficulty"] for r in rs if r.get("difficulty")})
            if diffs:
                e["by_difficulty"] = {d: [sum(r["passed"] for r in rs if r.get("difficulty") == d),
                                          sum(1 for r in rs if r.get("difficulty") == d)] for d in diffs}
            summary[name] = e
            if final:
                extra = "".join(f", {d} {v[0]}/{v[1]}" for d, v in e.get("by_difficulty", {}).items())
                say(f"hard {name}: {k}/{len(rs)} bestanden = {100 * k / len(rs):.1f} % "
                    f"(95 %-Intervall {100 * lo:.0f}-{100 * hi:.0f} %{extra}; {e['tokens_mean']} Tok im Mittel)")
        doc = {"version": 1, "model": a.model, "cfg": a.cfg, "benches": names, "seed": a.seed,
               "code_tokens": a.hard_tokens, "no_think": a.no_think, "effort": a.effort or None,
               "sandbox": "none" if a.unsafe_exec else "bwrap", "elapsed_s": round(time.time() - t0, 1),
               "complete": final, "planned": len(order), "summary": summary, "rows": rows}
        with open(path + ".tmp", "w") as f:
            json.dump(doc, f, indent=1, ensure_ascii=False)
        os.replace(path + ".tmp", path)

    say(f"hard: {len(order)} Aufgaben ({', '.join(f'{n} {sum(1 for p in order if p['bench'] == n)}' for n in names)}), "
        f"max_tokens {a.hard_tokens}")
    for p in order:
        progress(a, out, "hard", len(rows), len(order))
        if (max(walls) if walls else 0.0) > left():
            break
        r = cl.chat(p["prompt"], a.hard_tokens, system=p.get("system"))
        row = {"bench": p["bench"], "id": p["id"]}
        if p.get("difficulty"):
            row["difficulty"] = p["difficulty"]
        if "error" in r:
            row.update({"passed": False, "error": r["error"]})
            rows.append(row); say(f"{p['id']}: FEHLER {r['error']}")
            walls.append(r.get("wall_s", 0)); save(False); continue
        text = r["content"]
        from_reasoning = not text.strip()
        if from_reasoning:
            text = r["reasoning"]
        if p["kind"] == "aime":
            got = boxed_answer(text)
            passed, why = got == p["answer"], "" if got == p["answer"] else f"Antwort {got}, richtig {p['answer']}"
        else:
            passed, why = run_lcb(extract_code(text, "", None), p, a.unsafe_exec)
        walls.append(r["wall_s"])
        row.update({"passed": passed, "why": why, "pred_n": r["pred_n"], "wall_s": round(r["wall_s"], 2),
                    "tps": round(r["tps"], 2), "from_reasoning": from_reasoning,
                    "truncated": r["pred_n"] >= a.hard_tokens,
                    "draft_n": r.get("draft_n"), "draft_accepted": r.get("draft_accepted")})
        if row["truncated"]:
            row["tail"] = text[-2000:]
        rows.append(row)
        say(f"{p['id']}: {'bestanden' if passed else 'nicht bestanden'}"
            f"{'' if passed else ' (' + why + ')'} [{r['pred_n']} Tok, {r['wall_s']:.1f} s]")
        save(False)
    progress(a, out, "hard", len(rows), len(order))
    save(True)


if __name__ == "__main__":
    sys.exit(main())
