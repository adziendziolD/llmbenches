'use strict';

const COLORS = ['var(--c0)', 'var(--c1)', 'var(--c2)', 'var(--c3)'];
const $ = (t, a = {}, kids = []) => {
  const e = document.createElement(t);
  for (const [k, v] of Object.entries(a)) {
    if (k === 'text') e.textContent = v;
    else e.setAttribute(k, v);
  }
  (Array.isArray(kids) ? kids : [kids]).forEach(c => c && e.append(c));
  return e;
};
const svgEl = (t, a = {}) => {
  const e = document.createElementNS('http://www.w3.org/2000/svg', t);
  for (const [k, v] of Object.entries(a)) e.setAttribute(k, v);
  return e;
};
const fmt = (v, d = 2) => !Number.isFinite(v) ? '–' : v.toFixed(d).replace('.', ',');

/* ---------- Diagramme ---------- */

// Gruppierte Balken mit Spannweite als Fehlerbalken.
// groups: [{label, bars:[{label, value, lo, hi, color, tag}]}]
function barChart(groups, { unit = '', ref = null, refLabel = '', dec = null } = {}) {
  const W = 1000, padL = 54, padR = 16, padT = 18, padB = 52;
  const gGap = 44, bGap = 7;
  const nBars = groups.reduce((s, g) => s + g.bars.length, 0);
  const barW = Math.min(66, (W - padL - padR - gGap * (groups.length - 1) - bGap * (nBars - groups.length)) / nBars);
  const H = 330;
  const vals = groups.flatMap(g => g.bars.flatMap(b => [b.hi ?? b.value, b.value])).filter(v => v != null);
  const max = Math.max(...vals, ref ?? 0) * 1.16 || 1;
  const y = v => padT + (H - padT - padB) * (1 - v / max);
  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Messwerte nach Konfiguration' });

  // Gitter
  // grosse Werte (Prefill in t/s) mit runder Schrittweite, sonst wie bisher
  const nice = m => { const e = 10 ** Math.floor(Math.log10(m)); return [1, 2, 5, 10].map(f => f * e).find(v => v >= m); };
  const step = max > 150 ? nice(max / 6) : max > 60 ? 20 : max > 30 ? 10 : max > 12 ? 5 : 1;
  for (let v = 0; v <= max; v += step) {
    svg.append(svgEl('line', { x1: padL, x2: W - padR, y1: y(v), y2: y(v),
      stroke: 'var(--line)', 'stroke-width': 1 }));
    const t = svgEl('text', { x: padL - 8, y: y(v) + 4, 'text-anchor': 'end',
      fill: 'var(--muted)', 'font-size': 12 });
    t.textContent = v; svg.append(t);
  }
  if (ref != null) {
    svg.append(svgEl('line', { x1: padL, x2: W - padR, y1: y(ref), y2: y(ref),
      stroke: 'var(--muted)', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }));
    const t = svgEl('text', { x: W - padR, y: y(ref) - 6, 'text-anchor': 'end',
      fill: 'var(--muted)', 'font-size': 11.5 });
    t.textContent = refLabel; svg.append(t);
  }

  // Wenige Balken mittig setzen, damit eine einzelne Gruppe nicht links klebt.
  const totalW = nBars * barW + (nBars - groups.length) * bGap + (groups.length - 1) * gGap;
  let x = padL + Math.max(0, (W - padL - padR - totalW) / 2);
  for (const g of groups) {
    const x0 = x;
    for (const b of g.bars) {
      if (b.value != null) {
        svg.append(svgEl('rect', { x, y: y(b.value), width: barW, height: Math.max(0, y(0) - y(b.value)),
          fill: b.color, rx: 3 }));
        if (b.lo != null && b.hi != null && b.hi > b.lo) {
          const cx = x + barW / 2;
          svg.append(svgEl('line', { x1: cx, x2: cx, y1: y(b.lo), y2: y(b.hi),
            stroke: 'var(--ink)', 'stroke-width': 1.3, opacity: .55 }));
          for (const v of [b.lo, b.hi])
            svg.append(svgEl('line', { x1: cx - 5, x2: cx + 5, y1: y(v), y2: y(v),
              stroke: 'var(--ink)', 'stroke-width': 1.3, opacity: .55 }));
        }
        const lbl = svgEl('text', { x: x + barW / 2, y: y(b.hi ?? b.value) - 7, 'text-anchor': 'middle',
          fill: 'var(--ink)', 'font-size': 12, 'font-weight': 600 });
        lbl.textContent = fmt(b.value, dec ?? (unit === '%' ? 1 : 2)) + unit;
        svg.append(lbl);
        if (b.tag) {
          const t2 = svgEl('text', { x: x + barW / 2, y: y(b.hi ?? b.value) - 22, 'text-anchor': 'middle',
            fill: 'var(--accent)', 'font-size': 11.5, 'font-weight': 600 });
          t2.textContent = b.tag; svg.append(t2);
        }
      } else {
        const t = svgEl('text', { x: x + barW / 2, y: y(0) - 10, 'text-anchor': 'middle',
          fill: 'var(--warn)', 'font-size': 11.5 });
        t.textContent = '✕'; svg.append(t);
      }
      x += barW + bGap;
    }
    x += gGap - bGap;
    const gl = svgEl('text', { x: (x0 + x - gGap) / 2, y: H - padB + 20, 'text-anchor': 'middle',
      fill: 'var(--ink)', 'font-size': 13, 'font-weight': 600 });
    gl.textContent = g.label; svg.append(gl);
  }
  svg.append(svgEl('line', { x1: padL, x2: W - padR, y1: y(0), y2: y(0), stroke: 'var(--line)', 'stroke-width': 2 }));
  return svg;
}

// Einzelmessungen als Punktwolke, zeigt ob sich Verteilungen überlappen.
function scatterChart(series) {
  const W = 1000, padL = 54, padR = 16, padT = 16, padB = 52, H = 300;
  const all = series.flatMap(s => s.values);
  if (!all.length) return $('div', { class: 'empty', text: 'keine Einzelwerte' });
  const max = Math.max(...all) * 1.1 || 1, min = Math.min(...all) * .88;
  const y = v => padT + (H - padT - padB) * (1 - (v - min) / (max - min));
  const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': 'Verteilung der einzelnen Messwerte' });
  const step = Math.max(1, Math.ceil((max - min) / 8));
  for (let v = Math.ceil(min / step) * step; v <= max; v += step) {
    svg.append(svgEl('line', { x1: padL, x2: W - padR, y1: y(v), y2: y(v), stroke: 'var(--line)' }));
    const t = svgEl('text', { x: padL - 8, y: y(v) + 4, 'text-anchor': 'end', fill: 'var(--muted)', 'font-size': 12 });
    t.textContent = v; svg.append(t);
  }
  const colW = (W - padL - padR) / series.length;
  series.forEach((s, i) => {
    const cx = padL + colW * (i + .5);
    if (s.values.length) {
      const lo = Math.min(...s.values), hi = Math.max(...s.values);
      svg.append(svgEl('line', { x1: cx, x2: cx, y1: y(lo), y2: y(hi), stroke: s.color, 'stroke-width': 2, opacity: .3 }));
      svg.append(svgEl('line', { x1: cx - 24, x2: cx + 24, y1: y(s.median), y2: y(s.median),
        stroke: s.color, 'stroke-width': 2.5 }));
      s.values.forEach((v, j) => {
        const jitter = ((j % 5) - 2) * 7;
        svg.append(svgEl('circle', { cx: cx + jitter, cy: y(v), r: 3.4, fill: s.color, opacity: .8 }));
      });
    }
    const t = svgEl('text', { x: cx, y: H - padB + 20, 'text-anchor': 'middle', fill: 'var(--ink)', 'font-size': 12 });
    t.textContent = s.label; svg.append(t);
    const t2 = svgEl('text', { x: cx, y: H - padB + 36, 'text-anchor': 'middle', fill: 'var(--muted)', 'font-size': 11.5 });
    t2.textContent = s.group; svg.append(t2);
  });
  return svg;
}

function legend(items) {
  return $('div', { class: 'legend' }, items.map(i =>
    $('span', {}, [$('i', { class: 'sw', style: `background:${i.color}` }), $('span', { text: i.label })])));
}

/* ---------- Aufbau ---------- */

function cfgList(run) {
  const cfgs = new Set();
  Object.values(run.results).forEach(b => Object.keys(b).forEach(c => cfgs.add(c)));
  return [...cfgs].sort((a, b) =>
    (run.configs?.[a]?.order ?? 99) - (run.configs?.[b]?.order ?? 99) || a.localeCompare(b));
}
const cfgLabel = (run, c) => run.configs?.[c]?.label || c;
const beLabel = (run, b) => run.backends?.[b]?.label || b;
const pick = (entry, scope) => !entry || entry.status !== 'ok' ? null
  : (scope === 'overall' ? entry.overall : entry.prompts?.[scope]);

/* ---------- Langer Kontext (tools/stdbench.py) ---------- */
const TASK_LABELS = {
  'niah_single_2@10': '1 Nadel im Buchtext, 10 % Tiefe',
  'niah_single_2@50': '1 Nadel im Buchtext, 50 % Tiefe',
  'niah_single_2@90': '1 Nadel im Buchtext, 90 % Tiefe',
  'niah_single_1': '1 Nadel im Rauschen',
  'niah_single_3': '1 Nadel, Wert ist eine UUID',
  'niah_multikey_1': '4 Nadeln, 1 gefragt (Ablenker)',
  'niah_multikey_2': 'Heuhaufen nur aus Nadeln, 1 gefragt',
  'niah_multivalue': '1 Schlüssel, 4 Werte',
  'niah_multiquery': '4 Schlüssel, alle gefragt',
  'vt': 'Variablenkette über 4 Schritte',
};
const kTok = n => n >= 1024 ? Math.round(n / 1024) + 'k' : String(n);
const scoreBg = v => `hsl(${Math.round(v * 130)} 60% 45% / .30)`;

function longctxPanel(run, b, c, lc) {
  const box = $('div', { class: 'panel', style: 'margin-bottom:14px' });
  const head = $('div', { class: 'lc-head' }, [
    $('strong', { text: `${beLabel(run, b)} · ${cfgLabel(run, c)}` }),
    $('span', { class: 'lc-score', text: lc.overall != null ? fmt(lc.overall * 100, 1) + ' %' : '–' }),
    $('span', { class: 'sub', text: `Abruf-Score über ${lc.n_scored} Aufgaben` +
      (lc.n_skipped ? `, ${lc.n_skipped} wegen Zeitlimit ausgelassen` : '') +
      (lc.n_error ? `, ${lc.n_error} mit Fehler` : '') +
      (lc.elapsed_s != null ? ` · Laufzeit ${Math.round(lc.elapsed_s)} s` + (lc.budget_s ? ` von ${Math.round(lc.budget_s)} s` : '') : '') })]);
  box.append(head);

  /* Skalierung */
  if (lc.scaling?.length) {
    const tb = $('tbody');
    const withAcc = lc.scaling.some(r => r.acceptance != null);
    for (const r of lc.scaling) {
      const note = r.skipped ? 'Zeitlimit' : r.error ? r.error : null;
      tb.append($('tr', {}, note ? [
        $('td', { class: 'l', text: kTok(r.target) }),
        $('td', { class: 'l fail', colspan: withAcc ? 5 : 4, text: note })] : [
        $('td', { class: 'l', text: kTok(r.target) }),
        $('td', { class: 'num', text: r.prompt_n ?? '–' }),
        $('td', { class: 'num', text: fmt(r.prompt_tps, 0) }),
        $('td', { class: 'num', text: r.ttft_ms != null ? fmt(r.ttft_ms / 1000, 1) + ' s' : '–' }),
        $('td', { class: 'num', text: fmt(r.tps, 1) }),
        withAcc ? $('td', { class: 'num', text: r.acceptance != null ? fmt(r.acceptance * 100, 1) + ' %' : '–' }) : null]));
    }
    box.append($('h3', { text: 'Kontext-Skalierung' }));
    box.append($('div', { class: 'scroll' }, $('table', {}, [
      $('thead', {}, $('tr', {}, [$('th', { class: 'l', text: 'Ziel' }), $('th', { text: 'Prompt-Token' }),
        $('th', { text: 'Prefill t/s' }), $('th', { text: 'Zeit bis 1. Token' }), $('th', { text: 'Decode t/s' }),
        withAcc ? $('th', { text: 'Draft-Akzeptanz' }) : null])),
      tb])));
  }

  /* Abruf: Aufgabe x Länge */
  const lens = lc.lengths.map(String);
  const tasks = lc.tasks_order.filter(t => lc.tasks[t]);
  if (tasks.length) {
    const tb = $('tbody');
    for (const t of tasks) {
      const tr = $('tr', {}, [$('td', { class: 'l', text: TASK_LABELS[t] || t, title: t })]);
      for (const L of lens) {
        const e = lc.tasks[t][L];
        if (!e) { tr.append($('td', { class: 'cell skip', text: '' })); continue; }
        if (e.status !== 'ok') {
          tr.append($('td', { class: 'cell skip', text: e.status === 'skipped' ? 'Zeit' : 'Fehler',
            title: e.note || '' }));
          continue;
        }
        const tip = `${e.prompt_n ?? '?'} Token` + (e.expected ? `\nerwartet: ${e.expected.join(', ')}` : '') +
          (e.answer ? `\nAntwort: ${e.answer.slice(-200)}` : '') + (e.from_reasoning ? '\n(nur im Reasoning gefunden)' : '');
        tr.append($('td', { class: 'cell', style: `background:${scoreBg(e.score)}`,
          text: fmt(e.score * 100, 0) + (e.from_reasoning ? '*' : ''), title: tip }));
      }
      tb.append(tr);
    }
    const avg = $('tr', {}, [$('td', { class: 'l', text: 'Mittel' })]);
    for (const L of lens) {
      const v = lc.by_length[L];
      avg.append($('td', { class: 'cell' + (v == null ? ' skip' : ''), style: v != null ? `background:${scoreBg(v)}` : '',
        text: v != null ? fmt(v * 100, 0) : '–' }));
    }
    tb.append(avg);
    box.append($('h3', { text: 'Abruf im langen Kontext (Punkte von 100 je Aufgabe)' }));
    box.append($('div', { class: 'scroll' }, $('table', {}, [
      $('thead', {}, $('tr', {}, [$('th', { class: 'l', text: 'Aufgabe' }),
        ...lens.map(L => $('th', { style: 'text-align:center', text: kTok(+L) + ' Token' }))])), tb])));
    box.append($('div', { class: 'sub', text: 'RULER-Aufgaben, bewertet mit string_match_all (Anteil der erwarteten Werte in der Antwort). ' +
      '"Zeit" = wegen des Zeitlimits nicht gemessen. * = Antwort nur im Reasoning, die eigentliche Ausgabe war leer. ' +
      'Maus über eine Zelle zeigt erwartete Werte und Antwort.' }));
  }
  return box;
}

/* ---------- Coding (tools/stdbench.py) ---------- */
const BENCH_LABELS = { humaneval: 'HumanEval', mbpp: 'MBPP (sanitized)', livecodebench: 'LiveCodeBench v6',
  aime2026: 'AIME 2026', aime2025: 'AIME 2025' };
/* Feste Reihenfolge: erst die leichten Coding-Sammlungen, dann die schweren (stdbench --parts hard) */
const BENCH_ORDER = ['humaneval', 'mbpp', 'livecodebench', 'aime2026', 'aime2025'];
function mbppMethod(code) {
  if (!code.mbpp_extractor) return 'letzter Codeblock';
  return code.mbpp_extractor === 'prompt-entry-v1' ? 'Funktionsname aus dem Prompt' : code.mbpp_extractor;
}
const benchSort = list => [...list].sort((a, b) => ((BENCH_ORDER.indexOf(a) + 1) || 99) - ((BENCH_ORDER.indexOf(b) + 1) || 99) || a.localeCompare(b));
function codePanel(run, entries) {
  const benches = benchSort(new Set(entries.flatMap(([, , cd]) => Object.keys(cd.summary))));
  const tb = $('tbody');
  for (const [b, c, cd] of entries) {
    const tr = $('tr', {}, [$('td', { class: 'l', text: `${beLabel(run, b)} · ${cfgLabel(run, c)}` })]);
    for (const be of benches) {
      const e = cd.summary[be];
      tr.append(e ? $('td', { class: 'cell', style: `background:${scoreBg(e.pass1)}`,
          title: `${e.passed} von ${e.n} bestanden (Stichprobe aus ${e.of})` + (be === 'mbpp' ? ' · ' + mbppMethod(cd) : ''),
          text: `${fmt(e.pass1 * 100, 1)} %` }) : $('td', { class: 'cell skip', text: '–' }));
      tr.append($('td', { class: 'num sub', text: e ? `${e.passed}/${e.n} · ${fmt(e.ci95[0] * 100, 0)}–${fmt(e.ci95[1] * 100, 0)} %` +
        (e.tps_median != null ? ` · ${fmt(e.tps_median, 1)} t/s` : '') +
        (e.acceptance != null ? ` · Akzeptanz ${fmt(e.acceptance * 100, 0)} % (${fmt(e.mean_len, 2)} Tok/Schritt)` : '') : '' }));
    }
    tr.append($('td', { class: 'num sub', text: cd.truncated ? `${cd.truncated} abgeschnitten` : '' }));
    tb.append(tr);
  }
  const box = $('div', { class: 'panel scroll' }, [$('table', {}, [
    $('thead', {}, $('tr', {}, [$('th', { class: 'l', text: 'Konfiguration' }),
      ...benches.flatMap(be => [$('th', { style: 'text-align:center', text: (BENCH_LABELS[be] || be) + ' pass@1' }),
        $('th', { text: 'bestanden · 95 %-Intervall · Tempo · Draft' })]),
      $('th', { text: '' })])), tb])]);
  box.append($('div', { class: 'sub', text: 'Greedy, eine Antwort je Aufgabe, Tests in einer Sandbox ohne Netz ausgeführt (bwrap). ' +
    'Bei einer Stichprobe zeigt das 95 %-Intervall die Unsicherheit der Erfolgsquote. ' +
    '"abgeschnitten" = Antwort erreichte max_tokens. LiveCodeBench: versteckte Testfälle, 6 s je Test; AIME: Zahl im letzten \\boxed{} gegen die Lösung.' }));
  for (const [b, c, cd] of entries) if (cd.failed?.length)
    box.append($('details', {}, [$('summary', { text: `${beLabel(run, b)} · ${cfgLabel(run, c)}: ${cd.failed.length} nicht bestanden` }),
      $('pre', { text: cd.failed.map(f => `${f.id}  ${f.why}`).join('\n') })]));
  return box;
}
