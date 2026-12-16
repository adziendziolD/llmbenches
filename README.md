# llmbenches


https://adziendziold.github.io/llmbenches/


Messergebnisse lokaler LLM-Laeufe und ein kleines Werkzeug, das sie anzeigt.

Der Anspruch ist, dass eine Zahl ohne ihren Kontext wertlos ist. Jeder Lauf traegt deshalb
Hardware, Build, Startzeile und Methodik mit sich, und die Anzeige zeigt neben dem Median
immer auch die Streuung der Einzelmessungen. Gescheiterte Konfigurationen werden nicht
weggelassen, sondern mit ihrer Fehlermeldung ausgewiesen.

## Ansehen

```
python3 tools/collect.py     # Ergebnisse einsammeln
xdg-open index.html          # oder die Datei doppelklicken
```

Die Übersicht zeigt je Modell die jüngste Messung der gewählten Kennzahl.
In der Tabelle stehen auch ältere Tests. Ein Klick auf einen Balken öffnet die Kennzahlen
des Modells, der Link darunter führt zu Rohwerten und Methodik. Die Ansicht „Messläufe“
enthält auch Experimente, gescheiterte Konfigurationen und reine Notizen.
A/B-Links lassen sich mit der Auswahl und den Filtern teilen.

Lokal lädt die Seite `data.js` neben `index.html`. Auf GitHub Pages wird nur `data.json`
angefordert. Bei einem Ladefehler dient `data.js` als Ersatz. Alle Skripte und Stile in
`site/` laufen ohne Build-Schritt. Für die automatisierten Oberflächentests wird jsdom benötigt.

```sh
python3 -m unittest discover -s tools -p 'test*.py'
deps=$(mktemp -d)
npm install --prefix "$deps" --no-save jsdom@26.1.0
NODE_PATH="$deps/node_modules" node --test tests/dashboard.test.cjs
```

## Einen Lauf hinzufuegen

Ein Lauf ist ein Ordner unter `runs/`, darin je Backend ein Unterordner:

```
runs/2026-09-13-qwen38-mtp/
  meta.json              Beschreibung des Laufs, siehe unten
  vulkan/                ein Unterordner je Backend
    baseline.json        Messwerte einer Konfiguration
    baseline.server.log  Serverlog als Beleg, optional
    run.log              enthaelt die VRAM-Zeilen, optional
  rocm/
    ...
  _beilagen/             Ordner mit "_" am Anfang wird nicht eingesammelt: Skripte, Antworttexte
```

Der Dateiname ohne Endung ist die Konfiguration, der Ordnername das Backend. Fehlt zu einer
Konfiguration die `.json`, existiert aber ein `.server.log`, gilt sie als gescheitert und die
Anzeige nennt die Ursache aus dem Log.

Eine Messdatei ist eine Liste von Einzelmessungen:

```json
[{ "cfg": "mtp2", "prompt": "code", "rep": 1, "pred_n": 256,
   "tps": 31.43, "prompt_tps": 139.0, "draft_n": 140, "draft_accepted": 115 }]
```

`draft_n` und `draft_accepted` duerfen fehlen, dann entfaellt die Akzeptanzrate.

Die Seite waehlt den Lauf per Adresszeile vor: `index.html#run=<id>` (die Lauf-ID ist der
Ordnername), optional `&scope=<prompt>` fuer die Ansicht eines einzelnen Prompts. Die Sortierung berücksichtigt die Zeitzone aus `timestamp` aus der `meta.json`. Fehlt er, nimmt `collect.py` den
fruehsten Zeitpunkt, an dem ein Ergebnis geschrieben wurde. Diese Dateizeit ist nach einem Checkout
nicht verlaesslich, deshalb den Wert fuer einen neuen Lauf in die `meta.json` eintragen. Neueste Laeufe stehen oben.

`meta.json` beschreibt den Lauf. `machine`, `model` und `method` sind freie
Schluessel-Wert-Paare und werden als Steckbrief angezeigt -- kurze Werte, eine Zeile,
keine Absaetze; alles Ausfuehrliche gehoert nach `notes`, `backends`, `configs` und `prompts`
liefern die Beschriftungen, `notes` die Befunde:

```json
{
  "title": "...", "date": "2026-09-13", "question": "...",
  "machine": { "GPU": "..." }, "model": { "Modell": "..." }, "method": { "Kontext": "..." },
  "cmdline": "...",
  "backends": { "vulkan": { "label": "Vulkan", "device": "Vulkan0" } },
  "configs":  { "baseline": { "label": "ohne MTP", "order": 0 } },
  "prompts":  { "code": "kurze Beschreibung" },
  "notes": ["..."]
}
```

Heisst eine Konfiguration `baseline`, dienen ihre Werte als Bezug fuer den Speedup des
jeweiligen Backends.

Danach `python3 tools/collect.py` ausfuehren. Das Skript schreibt `data.json` und `data.js`;
beide liegen im Repo, damit die Seite auch ohne Webserver etwas anzuzeigen hat.

## Standardtest: Durchsatz, Kontext-Skalierung, Needle in a Haystack, Coding

`tools/stdbench.py` misst ein Modell an jedem OpenAI-kompatiblen Endpunkt (llama-server, Radiance,
llm-router) in drei Teilen und schreibt direkt in einen Laufordner:

1. **Durchsatz** wie bisher: die drei Prompts aus `tools/stdprompts.json`, 256 Tokens, greedy,
   ein Warmlauf -> `<cfg>.json`.
2. **Kontext-Skalierung**: je Laenge (Standard 4k, 16k, 32k, 64k Token) ein Buchtext ohne Nadel,
   gemessen werden Prefill-Rate, Zeit bis zum ersten Token und Decode-Rate in dieser Tiefe.
3. **Abruf im langen Kontext** nach NVIDIAs [RULER](https://github.com/NVIDIA/RULER): dieselben
   Vorlagen, Nadelsaetze und dieselbe Bewertung (`string_match_all`). Kernsatz: eine Nadel bei
   10/50/90 % Tiefe, vier Nadeln mit Ablenkern, ein Schluessel mit vier Werten, vier Schluessel
   zugleich, Variablenkette. `--tasks all` nimmt Rauschen-, UUID- und Nur-Nadeln-Heuhaufen dazu.

4. **Coding**: OpenAI [HumanEval](https://github.com/openai/human-eval) (164 Aufgaben) und Google
   [MBPP sanitized](https://github.com/google-research/google-research/tree/master/mbpp) (427),
   pass@1 greedy, die Unit-Tests werden wirklich ausgefuehrt. Gefragt wird wie bei EvalPlus bzw. im
   MBPP-Original. Aufgaben laufen in fester Reihenfolge abwechselnd aus beiden Sammlungen, so viele
   ins Budget passen (Standard 40 % davon, `--code-share`); bei kleiner Stichprobe nennt die Seite
   ein 95 %-Intervall. Der erzeugte Code laeuft in `bwrap` ohne Netz, mit schreibgeschuetztem
   System, ausgeblendetem `/home` und Speicher-/CPU-Grenzen. Alle Musterloesungen beider
   Sammlungen bestehen den Rahmen (geprueft 2026-11-24).

   Bei MBPP gibt der Funktionsname aus den sichtbaren Beispielaufrufen vor, welcher Codeblock
   getestet wird. Der letzte Block mit dieser Definition zaehlt, auch wenn danach noch Ausgaben
   oder einzelne Tests stehen. Ist der Name mehrdeutig oder fehlt die Definition, bleibt es beim
   letzten Codeblock. Pro Aufgabe wird genau eine Loesung getestet. Neue Ergebnisse tragen in
   `<cfg>.code.json` die Kennzeichnung `mbpp_extractor: prompt-entry-v1`. Der Vergleich weist
   auf unterschiedliche Verfahren hin. Fruehere Laeufe werden nicht neu bewertet.

   Fuer Wiederholungen enthaelt jede vollstaendig ausgewertete Coding-Antwort zwei SHA-256-Werte.
   `answer_sha256` gilt fuer den Text vor der Blockauswahl (bei `from_reasoning` fuer den
   verwendeten Denktext), `code_sha256` fuer den extrahierten Code vor dem Anhaengen der Tests.
   Beide verwenden UTF-8 ohne Normalisierung. Gleiche Tokenzahlen allein belegen keine Textgleichheit.

Teil 2 und 3 landen in `<cfg>.longctx.json`, Teil 4 in `<cfg>.code.json`; die Seite zeigt sie im Abschnitt "Langer Kontext" als
Tabelle und als farbiges Raster Aufgabe x Laenge.

```
tools/stdbench.py --url http://127.0.0.1:8888 --model inkling2-mini --key "$KEY" \
    --run runs/2026-11-24-thema --backend radiance --cfg baseline
python3 tools/collect.py
```

Ohne Zeitlimit laeuft alles (Standard): alle Laengen und Aufgaben, das ganze HumanEval (164) und
MBPP (427). Das dauert je nach Modell eine bis mehrere Stunden; `--code-limit N` nimmt je
Coding-Sammlung nur die ersten N einer festen, mit `--seed` gemischten Reihenfolge, damit Laeufe
vergleichbar bleiben. Mit `--budget SEKUNDEN` laufen die Anfragen nach Wichtigkeit (erst je Laenge
Skalierung und die Nadel in 50 % Tiefe, dann Ablenker und Mehrfachwerte, dann der Rest; dem
Coding-Teil bleiben `--code-share` = 40 %), Ausgelassenes zeigt die Seite als "Zeit". Weitere
Schalter: `--lengths`, `--reps`, `--answer-tokens` (Reasoning zaehlt mit), `--no-think`,
`--parts speed,ctx,code`, `--code-tokens`. Die `meta.json` des Laufs schreibt man wie immer selbst.

**MTP / Drafter**: Liefert der Server `timings.draft_n` und `draft_n_accepted` (llama-server und
Radiance tun das), erfasst stdbench die Akzeptanz in allen Teilen: im Durchsatz wie bisher, bei der
Kontext-Skalierung je Tiefe und beim Coding je Sammlung. Den Vergleich mit und ohne MTP macht man
wie immer ueber zwei Konfigurationen desselben Laufs (`--cfg baseline` ohne, `--cfg mtp` mit
Draft-Kopf, Server dazwischen neu gestartet); `baseline` ist der Bezug fuer den Speedup.

Der Heuhaufen ist gemeinfreie Literatur von Project Gutenberg (Pride and Prejudice, Sherlock Holmes,
Moby Dick, A Tale of Two Cities, zusammen rund 800k Token) statt RULERs Paul-Graham-Essays. Die
Buecher werden beim ersten Lauf ueber Gutenberg-Spiegel nach `tools/_cache/` geladen (nicht im Repo).
Jede Anfrage beginnt an einer anderen Stelle im Text, damit ein Prefix-Cache die Prefill-Messung
nicht schoent.

## MTP-Draft-Head selbst schneiden

**Meistens ist das unnoetig, nachgetragen am 2026-09-14.** Seit llama.cpp b10440
(PR 22673) laedt `--spec-type draft-mtp` den `blk.N.nextn`-Layer aus dem
Hauptmodell selbst, sofern er darin steckt. Ein `-md` braucht es dann gar nicht.
Auf dieser Maschine geprueft, indem der Server bewusst ohne `-md` gestartet und
nachgesehen wurde, ob ueberhaupt gedraftet wird: `Qwen3.8-27B-UD-Q6_K` erreicht
so 0,803 Akzeptanz, die abliterierte Schwester 0,838, beide ohne
`unused tensor`-Warnung. Das Werkzeug hier bleibt trotzdem richtig fuer Modelle,
die den Layer nicht mitbringen -- `Qwen3.8-Flash-Next` etwa hat in keinem seiner
drei Splits einen `nextn`-Tensor und braucht den veroeffentlichten Shared-Head.
Der Dateiname verraet das uebrigens nicht: `Qwen3.8-27B-UD-Q6_K` traegt den Layer,
ohne ihn im Namen zu nennen. Sicherheit gibt nur die Tensorliste oder derselbe
Testlauf, siehe `llama-launcher/scripts/pruefe-eingebettetes-mtp.sh`.

`tools/extract-mtp.py` baut aus einem GGUF mit nextn-Layer einen schlanken
Shared-Draft-Head, wie ihn `llama-server -md ... --spec-type draft-mtp`
erwartet.

Hintergrund: Modelle mit Multi-Token-Prediction tragen den MTP-Layer als
letzten Block im GGUF mit (bei Qwen3.8-27B ist das `blk.64`, 15 Tensoren,
0,33 GiB). **Ohne** `--spec-type draft-mtp` benutzt llama.cpp ihn nicht und
meldet `model has unused tensor blk.64.* -- ignoring`. Aeltere Builds als b10440
brauchen ihn zwingend als eigene Datei. Unsloth veroeffentlicht solche Heads nur
fuer einzelne Architekturen; fuer `qwen35` gibt es keinen.

```
python3 tools/extract-mtp.py modell.gguf MTP/mtp-modell-shared.gguf
```

Das Skript kopiert die Tensoren des letzten Blocks verbatim, uebernimmt alle
Metadaten und Tokenizer-Felder und setzt `<arch>.nextn_shared_target_tensors`.
Dieses Flag macht den Head zum *shared* Head: er bringt weder `token_embd` noch
Output-Projektion mit, sondern leiht beides vom Zielmodell. Deshalb ist die
Fehlermeldung beim Start

```
borrow_shared_tensor: this model is a draft head without its own
'token_embd.weight'; load it as a draft of its target model, not on its own
```

erwartet und harmlos: sie kommt aus dem Versuch von `--fit`, den Head zur
Speichermessung einzeln zu laden. Direkt danach laedt ihn llama.cpp als Draft.

Das Skript braucht `gguf-py`. Auf dieser Maschine liegt es in der
comfyui-venv:

```
~/llmstore/software/comfyui/.venv/bin/python tools/extract-mtp.py ...
```

Der Fork muss fuer die Architektur einen MTP-Graphen mitbringen. Nachsehen mit:

```
nm -D --defined-only libllama.so | c++filt | grep graph_mtp
```

## Messwerkzeug

`runs/2026-09-13-qwen38-mtp/mtp-bench.sh` ist das Skript, mit dem diese Reihe entstanden ist.
Es startet den Server je Konfiguration neu, wartet auf `/health`, macht einen Warmlauf und
misst dann jeden Prompt mehrfach ueber `/completion`, greedy und mit festem Seed. Backend,
Geraet, Port und `--fit-target` kommen aus Umgebungsvariablen:

```
BIN=.../llama-server DEVICE=ROCm0 PORT=8901 FIT_TARGET=3600 ./mtp-bench.sh ergebnisordner mtp2
```
