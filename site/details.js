'use strict';
/* ---------- Vergleich zweier Messungen ---------- */
let cmp = null;   /* { a, b }: Schlüssel "<lauf>/<backend>/<konfiguration>" */

/* Alle Messungen (Lauf x Backend x Konfiguration), die Ergebnisse haben, neueste zuerst. */
function entries() {
  const out = [];
  for (const run of DATA.runs) {
    const list = [];
    for (const b of Object.keys(run.results)) for (const c of cfgList(run)) {
      const e = run.results[b][c];
      if (e && (e.status === 'ok' || e.status === 'ctxonly')) list.push({ run, b, c, e });
    }
    for (const x of list) {
      x.key = `${run.id}/${x.b}/${x.c}`;
      x.label = `${stamp(run)} · ${run.title || run.id}` +
        (list.length > 1 ? ` · ${beLabel(run, x.b)} / ${cfgLabel(run, x.c)}` : '');
      out.push(x);
    }
  }
  return out;
}
const kind = x => [x.e.status === 'ok', !!x.e.longctx, !!x.e.code].join();
const modelOf = x => x.run.model?.Modell || x.run.model?.Model || '';

/* Vorbelegung: B ist die erste Messung des gewählten Laufs, A als Bezug die nächstältere desselben
 * Modells mit denselben Teilen, sonst eine mit denselben Teilen, sonst irgendeine andere. So zeigt Δ
 * "neu gegen alt". */
function defaultCmp() {
  const all = entries();
  const a = all.find(x => x.run === DATA.runs[runIdx]) || all[0];
  const rest = all.filter(x => x !== a);
  const after = rest.filter(x => all.indexOf(x) > all.indexOf(a));
  const b = [...after, ...rest].find(x => modelOf(x) === modelOf(a) && kind(x) === kind(a)) ||
            [...after, ...rest].find(x => kind(x) === kind(a)) || rest[0] || a;
  return { a: b.key, b: a.key };
}

/* Unterschied von B gegen A: ab Faktor 2 als Faktor, sonst in Prozent; bei pp in Prozentpunkten.
 * Gruen, wenn B in der genannten Richtung besser ist; "÷3" heisst ein Drittel von A. */
function dcell(a, b, { better = 'up', pp = false } = {}) {
  if (a == null || b == null || (!pp && !a)) return $('td', { class: 'num sub', text: '–' });
  let txt, sign;
  if (pp) {
    const d = (b - a) * 100;
    txt = (d > 0 ? '+' : '') + fmt(d, 1) + ' Pkt';
    sign = Math.abs(d) < 0.05 ? 0 : Math.sign(d);
  } else {
    const r = b / a;
    txt = r >= 2 ? '×' + fmt(r, r >= 10 ? 0 : 1)
      : r <= 0.5 ? '÷' + fmt(1 / r, 1 / r >= 10 ? 0 : 1)
      : (r >= 1 ? '+' : '') + fmt((r - 1) * 100, 1) + ' %';
    sign = Math.abs(r - 1) < 0.005 ? 0 : Math.sign(r - 1);
  }
  const good = better === 'up' ? sign > 0 : sign < 0;
  return $('td', { class: 'num ' + (sign === 0 ? 'sub' : good ? 'good' : 'bad'), text: txt });
}
const tdn = (v, d = 1, suf = '') => $('td', { class: 'num', text: v == null ? '–' : fmt(v, d) + suf });
const tagA = () => $('span', { class: 'tagA', text: 'A' }), tagB = () => $('span', { class: 'tagB', text: 'B' });
const thAB = (label, sep = true) => [
  $('th', { class: sep ? 'sep' : '' }, [label + ' ', tagA()]),
  $('th', {}, tagB()), $('th', { text: 'Δ' })];
const table = (head, rows) => $('div', { class: 'panel scroll' }, $('table', {}, [
  $('thead', {}, $('tr', {}, head)), $('tbody', {}, rows)]));

function renderCompare() {
  const app = document.getElementById('app');
  const all = entries();
  const A = all.find(x => x.key === cmp.a), B = all.find(x => x.key === cmp.b);

  /* Auswahl */
  const pick2 = (tag, key, set) => {
    const sel = $('select', { 'aria-label': 'Messung ' + tag.textContent });
    for (const x of all) sel.append($('option', { value: x.key, text: x.label }));
    sel.value = key;
    sel.onchange = () => { set(sel.value); render(); };
    return [tag, sel];
  };
  const swap = $('button', { text: 'A ⇄ B tauschen' });
  swap.onclick = () => { cmp = { a: cmp.b, b: cmp.a }; render(); };
  app.append(heading('A/B-Vergleich', 'Zwei Messungen im Detail'));
  app.append($('div', { class: 'panel' }, [
    $('div', { class: 'cmp-pick' }, [...pick2(tagA(), cmp.a, v => { cmp.a = v; }),
                                    ...pick2(tagB(), cmp.b, v => { cmp.b = v; })]),
    $('div', { class: 'actions' }, [swap, runLink(A.run, 'Details A ↗'), runLink(B.run, 'Details B ↗')]),
    $('div', { class: 'sub', style: 'margin-top:8px', text: 'Δ zeigt die Veränderung von B gegenüber A. Grün markiert bessere Werte. Quoten vergleichen wir in Prozentpunkten, große Unterschiede als Faktor.' })]));

  /* Steckbrief: Unterschiede markiert */
  const rows = [];
  const line = (k, va, vb) => {
    const diff = (va ?? '') !== (vb ?? '');
    rows.push($('tr', { class: diff ? 'diffrow' : '' }, [$('td', { class: 'l', text: k }),
      $('td', { class: 'l' + (diff ? ' diffv' : ''), style: 'white-space:normal', text: va ?? '–' }),
      $('td', { class: 'l' + (diff ? ' diffv' : ''), style: 'white-space:normal', text: vb ?? '–' })]));
  };
  line('Lauf', A.run.title || A.run.id, B.run.title || B.run.id);
  line('Zeitpunkt', stamp(A.run), stamp(B.run));
  line('Backend / Konfiguration', `${beLabel(A.run, A.b)} / ${cfgLabel(A.run, A.c)}`, `${beLabel(B.run, B.b)} / ${cfgLabel(B.run, B.c)}`);
  for (const sec of ['model', 'method']) {
    const keys = [...new Set([...Object.keys(A.run[sec] || {}), ...Object.keys(B.run[sec] || {})])];
    for (const k of keys) line(k, A.run[sec]?.[k], B.run[sec]?.[k]);
  }
  line('Anlass', A.run.question, B.run.question);
  app.append($('h2', { text: 'Steckbrief' }));
  app.append(table([$('th', { class: 'l', text: 'Merkmal' }), $('th', { class: 'l' }, tagA()),
    $('th', { class: 'l' }, tagB())], rows));
  app.append($('div', { class: 'sub', text: 'Markierte Zeilen unterscheiden sich.' }));

  /* Durchsatz */
  if (A.e.status === 'ok' && B.e.status === 'ok') {
    const pids = [...new Set([...Object.keys(A.e.prompts), ...Object.keys(B.e.prompts)])];
    const r = [['alle Prompts', A.e.overall, B.e.overall], ...pids.map(p => [p, A.e.prompts[p], B.e.prompts[p]])]
      .map(([k, a, b]) => $('tr', {}, [$('td', { class: 'l', text: k }),
        tdn(a?.median, 1), tdn(b?.median, 1), dcell(a?.median, b?.median),
        $('td', { class: 'num sep', text: a?.acceptance != null ? fmt(a.acceptance, 1) + ' %' : '–' }),
        $('td', { class: 'num', text: b?.acceptance != null ? fmt(b.acceptance, 1) + ' %' : '–' }),
        dcell(a?.acceptance != null ? a.acceptance / 100 : null, b?.acceptance != null ? b.acceptance / 100 : null, { pp: true })]));
    app.append($('h2', { text: 'Durchsatz (Decode, Median)' }));
    app.append(table([$('th', { class: 'l', text: 'Prompt' }), ...thAB('t/s', false), ...thAB('Draft-Akzeptanz')], r));
  }

  /* Langer Kontext */
  const la = A.e.longctx, lb = B.e.longctx;
  if (la && lb) {
    const sa = Object.fromEntries((la.scaling || []).map(r => [r.target, r]));
    const sb = Object.fromEntries((lb.scaling || []).map(r => [r.target, r]));
    const lens = [...new Set([...Object.keys(sa), ...Object.keys(sb), ...la.lengths.map(String), ...lb.lengths.map(String)])]
      .map(Number).sort((x, y) => x - y);
    const ok = r => r && !r.error && !r.skipped ? r : null;
    const r = lens.map(L => {
      const a = ok(sa[L]), b = ok(sb[L]);
      const ra = la.by_length?.[L], rb = lb.by_length?.[L];
      return $('tr', {}, [$('td', { class: 'l', text: kTok(L) }),
        $('td', { class: 'num sep', text: a ? fmt(a.prompt_tps, 0) : '–' }), tdn(b?.prompt_tps, 0), dcell(a?.prompt_tps, b?.prompt_tps),
        $('td', { class: 'num sep', text: a?.ttft_ms != null ? fmt(a.ttft_ms / 1000, 1) + ' s' : '–' }),
        tdn(b?.ttft_ms != null ? b.ttft_ms / 1000 : null, 1, ' s'), dcell(a?.ttft_ms, b?.ttft_ms, { better: 'down' }),
        $('td', { class: 'num sep', text: a ? fmt(a.tps, 1) : '–' }), tdn(b?.tps, 1), dcell(a?.tps, b?.tps),
        $('td', { class: 'num sep', text: ra != null ? fmt(ra * 100, 0) : '–' }), tdn(rb != null ? rb * 100 : null, 0),
        dcell(ra, rb, { pp: true })]);
    });
    r.push($('tr', {}, [$('td', { class: 'l', text: 'Gesamt' }),
      $('td', { class: 'l sub sep', colspan: 9, text: `Laufzeit des Langkontext-Teils: A ${la.elapsed_s != null ? Math.round(la.elapsed_s) + ' s' : '–'}, ` +
        `B ${lb.elapsed_s != null ? Math.round(lb.elapsed_s) + ' s' : '–'}` }),
      $('td', { class: 'num sep', text: la.overall != null ? fmt(la.overall * 100, 1) : '–' }),
      tdn(lb.overall != null ? lb.overall * 100 : null, 1), dcell(la.overall, lb.overall, { pp: true })]));
    app.append($('h2', { text: 'Langer Kontext' }));
    if (JSON.stringify(la.lengths) !== JSON.stringify(lb.lengths) || la.n_scored !== lb.n_scored) {
      app.append($('p', { class: 'note', text: 'Die Testumfänge unterscheiden sich. Für einen direkten Vergleich eignen sich die gemeinsam getesteten Längen.' }));
    }
    app.append(table([$('th', { class: 'l', text: 'Länge' }), ...thAB('Prefill t/s'), ...thAB('Zeit bis 1. Token'),
      ...thAB('Decode t/s'), ...thAB('Abruf')], r));
    const chart = (title, f, unit, dec) => $('div', { class: 'panel' }, [$('h3', { text: title }),
      barChart(lens.map(L => ({ label: kTok(L), bars: [
        { value: ok(sa[L]) ? f(sa[L]) : null, color: 'var(--c1)' },
        { value: ok(sb[L]) ? f(sb[L]) : null, color: 'var(--c2)' }] })), { unit, dec }),
      legend([{ label: 'A', color: 'var(--c1)' }, { label: 'B', color: 'var(--c2)' }])]);
    app.append($('div', { class: 'grid paired' }, [
      chart('Prefill (t/s)', r => r.prompt_tps, '', 0), chart('Decode (t/s)', r => r.tps, '', 1)]));
  }

  /* Coding */
  const ca = A.e.code, cb = B.e.code;
  if (ca && cb) {
    const benches = benchSort(new Set([...Object.keys(ca.summary || {}), ...Object.keys(cb.summary || {})]));
    const r = benches.map(be => {
      const a = ca.summary[be], b = cb.summary[be];
      return $('tr', {}, [$('td', { class: 'l', text: BENCH_LABELS[be] || be }),
        $('td', { class: 'num sep', text: a ? fmt(a.pass1 * 100, 1) + ' %' : '–' }),
        tdn(b ? b.pass1 * 100 : null, 1, ' %'), dcell(a?.pass1, b?.pass1, { pp: true }),
        $('td', { class: 'num sep', text: a ? `${a.passed}/${a.n}` : '–' }),
        $('td', { class: 'num', text: b ? `${b.passed}/${b.n}` : '–' }), $('td', { class: 'num sub', text: '' }),
        $('td', { class: 'num sep', text: a?.tps_median != null ? fmt(a.tps_median, 1) : '–' }),
        tdn(b?.tps_median, 1), dcell(a?.tps_median, b?.tps_median)]);
    });
    r.push($('tr', {}, [$('td', { class: 'l', text: 'abgeschnitten (max_tokens)' }),
      $('td', { class: 'num sep', text: ca.truncated ?? '–' }), $('td', { class: 'num', text: cb.truncated ?? '–' }),
      dcell(ca.truncated, cb.truncated, { better: 'down' }),
      $('td', { class: 'l sub sep', colspan: 6, text: `Laufzeit des Coding-Teils: A ${ca.elapsed_s != null ? Math.round(ca.elapsed_s) + ' s' : '–'}, ` +
        `B ${cb.elapsed_s != null ? Math.round(cb.elapsed_s) + ' s' : '–'}` })]));
    app.append($('h2', { text: 'Coding und schwere Aufgaben' }));
    if (ca.summary.mbpp && cb.summary.mbpp && ca.mbpp_extractor !== cb.mbpp_extractor) {
      app.append($('p', { text: `MBPP wurde unterschiedlich ausgewertet. A verwendet „${mbppMethod(ca)}“, B „${mbppMethod(cb)}“. Das kann die Punktedifferenz beeinflussen.` }));
    }
    app.append(table([$('th', { class: 'l', text: 'Sammlung' }), ...thAB('pass@1'), ...thAB('bestanden'), ...thAB('Decode t/s')], r));

    /* Aufgaben, die nur eine Seite besteht: nur bei gleicher Stichprobe sinnvoll */
    const same = benches.every(be => ca.summary[be] && cb.summary[be] && ca.summary[be].n === cb.summary[be].n);
    if (same) {
      const fa = new Map((ca.failed || []).map(f => [f.id, f.why])), fb = new Map((cb.failed || []).map(f => [f.id, f.why]));
      const onlyA = [...fb.keys()].filter(k => !fa.has(k)), onlyB = [...fa.keys()].filter(k => !fb.has(k));
      const lst = (ids, why) => $('pre', { text: ids.length ? ids.map(k => `${k}  ${why.get(k)}`).join('\n') : '(keine)' });
      app.append($('details', {}, [$('summary', { text: `nur A bestanden: ${onlyA.length} Aufgaben (B scheitert, mit Grund)` }), lst(onlyA, fb)]));
      app.append($('details', {}, [$('summary', { text: `nur B bestanden: ${onlyB.length} Aufgaben (A scheitert, mit Grund)` }), lst(onlyB, fa)]));
    } else {
      app.append($('div', { class: 'sub', text: 'Unterschiedliche Stichproben: keine Gegenüberstellung einzelner Aufgaben.' }));
    }
  }
  if (!(A.e.status === 'ok' && B.e.status === 'ok') && !(la && lb) && !(ca && cb))
    app.append($('div', { class: 'empty', text: 'Die beiden Messungen haben keinen gemeinsamen Teil (Durchsatz, Langkontext, Coding).' }));
}

function renderDetail(run) {
  const app = document.getElementById('app');
  app.append(detailHeader(run));
  const backends = Object.keys(run.results);
  const cfgs = cfgList(run);
  // Konfigurationen mit Durchsatzmessung (nicht nur dem Langkontext-Teil von stdbench)
  const scfgs = cfgs.filter(c => backends.some(b => run.results[b][c] && run.results[b][c].status === 'ok'));
  const promptIds = promptNames(run);

  /* Steckbrief */
  app.append($('h2', { text: 'Steckbrief' }));
  if (run.question) app.append($('p', { class: 'sub', text: run.question }));
  const cards = $('div', { class: 'grid' });
  for (const [title, obj] of [['Maschine', run.machine], ['Modell', run.model], ['Methodik', run.method]]) {
    if (!obj) continue;
    const dl = $('dl');
    for (const [k, v] of Object.entries(obj)) { dl.append($('dt', { text: k })); dl.append($('dd', { text: v })); }
    cards.append($('div', { class: 'panel' }, [$('h3', { text: title }), dl]));
  }
  app.append(cards);
  if (run.cmdline) app.append($('details', {}, [$('summary', { text: 'Startzeile' }), $('pre', { text: run.cmdline })]));

  /* Gescheiterte Konfigurationen */
  for (const b of backends) for (const c of cfgs) {
    const e = run.results[b][c];
    if (e && (e.status === 'failed' || e.error))
      app.append($('div', { class: 'note' }, [
        $('strong', { text: `${beLabel(run, b)} · ${cfgLabel(run, c)} · ` }),
        $('code', { text: e.error || 'unbekannt' })]));
  }

  if (scfgs.length) {
    /* Auswahl der Kennzahl */
    app.append($('h2', { text: 'Durchsatz' }));
    const chips = $('div', { class: 'chips' });
    for (const [id, label] of [['overall', 'alle Prompts'], ...promptIds.map(p => [p, p])]) {
      const c = $('button', { class: 'chip', 'aria-pressed': String(scope === id), text: label,
        title: run.prompts?.[id] || '' });
      c.onclick = () => { scope = id; render(); };
      chips.append(c);
    }
    app.append(chips);

    /* Balken: Durchsatz */
    const groups = backends.map(b => ({
      label: beLabel(run, b),
      bars: scfgs.map((c, i) => {
        const e = pick(run.results[b][c], scope);
        return { label: cfgLabel(run, c), value: e?.median ?? null, lo: e?.min, hi: e?.max,
          color: COLORS[i % COLORS.length],
          tag: e && run.results[b][c].speedup && c !== 'baseline'
            ? fmt(scope === 'overall' ? run.results[b][c].speedup : e.speedup, 2) + '×' : null };
      })
    }));
    app.append($('div', { class: 'panel' }, [
      barChart(groups, { unit: ' t/s' }),
      $('div', { class: 'sub', text: 'Der Balken zeigt den Median, der Strich die Spannweite. ✕ kennzeichnet fehlende Messwerte.' }),
      legend(scfgs.map((c, i) => ({ label: cfgLabel(run, c), color: COLORS[i % COLORS.length] })))
    ]));

    /* Akzeptanz */
    const accGroups = backends.map(b => ({
      label: beLabel(run, b),
      bars: scfgs.filter(c => c !== 'baseline').map((c, i) => {
        const e = pick(run.results[b][c], scope);
        return { label: cfgLabel(run, c), value: e?.acceptance ?? null,
          color: COLORS[(i + 1) % COLORS.length],
          tag: e?.mean_len ? fmt(e.mean_len, 2) + ' Tok' : null };
      })
    })).filter(g => g.bars.some(b => b.value != null));
    if (accGroups.length) {
      app.append($('h2', { text: 'Akzeptanzrate des Drafts' }));
      app.append($('div', { class: 'panel' }, [
        barChart(accGroups, { unit: ' %' }),
        $('div', { class: 'sub', text: 'Anteil der vom Hauptmodell bestaetigten Draft-Tokens. Darüber die mittlere akzeptierte Länge je Schritt.' })
      ]));
    }

    /* Streuung */
    const series = [];
    for (const b of backends) for (const [i, c] of scfgs.entries()) {
      const e = pick(run.results[b][c], scope);
      if (e) series.push({ label: cfgLabel(run, c).replace('MTP ', ''), group: beLabel(run, b),
        values: e.values, median: e.median, color: COLORS[i % COLORS.length] });
    }
    if (series.length) {
      app.append($('h2', { text: 'Streuung der Einzelmessungen' }));
      app.append($('div', { class: 'panel' }, [
        scatterChart(series),
        $('div', { class: 'sub', text: 'Jeder Punkt eine Messung, waagerechter Strich der Median. Ueberlappen zwei Wolken nicht, ist der Unterschied belastbar.' })
      ]));
    }

  }
  /* Langer Kontext */
  const lcs = [];
  for (const b of backends) for (const c of cfgs) {
    const e = run.results[b][c];
    if (e?.longctx) lcs.push([b, c, e.longctx]);
  }
  if (lcs.length) {
    app.append($('h2', { text: 'Langer Kontext' }));
    for (const [b, c, lc] of lcs) app.append(longctxPanel(run, b, c, lc));
  }

  /* Coding */
  const cds = [];
  for (const b of backends) for (const c of cfgs) {
    const e = run.results[b][c];
    if (e?.code && Object.keys(e.code.summary || {}).length) cds.push([b, c, e.code]);
  }
  if (cds.length) {
    app.append($('h2', { text: 'Coding und schwere Aufgaben' }));
    app.append(codePanel(run, cds));
  }

  if (scfgs.length) {
    /* Tabelle */
    app.append($('h2', { text: 'Alle Zahlen' }));
    const thead = $('thead', {}, $('tr', {}, [
      $('th', { class: 'l', text: 'Konfiguration' }), $('th', { text: 'min' }), $('th', { text: 'Median' }),
      $('th', { text: 'max' }), $('th', { text: 'Spanne' }), $('th', { text: 'Speedup' }),
      $('th', { text: 'Akzeptanz' }), $('th', { text: 'mittl. Länge' }), $('th', { text: 'VRAM' })]));
    const tbody = $('tbody');
    for (const b of backends) {
      tbody.append($('tr', { class: 'group' }, $('td', { class: 'l', colspan: 9, text: beLabel(run, b) })));
      const best = Math.max(...cfgs.map(c => pick(run.results[b][c], scope)?.median ?? 0));
      for (const c of cfgs) {
        const raw = run.results[b][c];
        if (!raw) continue;
        if (raw.status !== 'ok') {
          tbody.append($('tr', {}, [$('td', { class: 'l', text: cfgLabel(run, c) }),
            raw.status === 'ctxonly' ? $('td', { class: 'l sub', colspan: 8, text: 'nur Zusatztests (Langkontext/Coding), siehe oben' })
              : $('td', { class: 'l fail', colspan: 8, text: 'nicht gelaufen' })]));
          continue;
        }
        const e = pick(raw, scope);
        const sp = scope === 'overall' ? raw.speedup : e.speedup;
        const td = (v, cls = 'num') => $('td', { class: cls, text: v });
        tbody.append($('tr', {}, [
          $('td', { class: 'l', text: cfgLabel(run, c) }),
          td(fmt(e.min)), $('td', { class: 'num' + (e.median === best ? ' best' : ''), text: fmt(e.median) }),
          td(fmt(e.max)), td(e.spread_pct == null ? '–' : fmt(e.spread_pct, 1) + ' %'),
          td(sp ? fmt(sp, 3) + '×' : '–'),
          td(e.acceptance != null ? fmt(e.acceptance, 1) + ' %' : '–'),
          td(e.mean_len != null ? fmt(e.mean_len) : '–'),
          td(raw.vram_gib != null ? fmt(raw.vram_gib) + ' GiB' : '–')]));
      }
    }
    app.append($('div', { class: 'panel scroll' }, $('table', {}, [thead, tbody])));

    /* Rohwerte */
    const rawTb = $('tbody');
    for (const b of backends) for (const c of cfgs) {
      const raw = run.results[b][c];
      if (!raw || raw.status !== 'ok') continue;
      for (const pid of Object.keys(raw.prompts)) {
        const e = raw.prompts[pid];
        rawTb.append($('tr', {}, [
          $('td', { class: 'l', text: beLabel(run, b) }), $('td', { class: 'l', text: cfgLabel(run, c) }),
          $('td', { class: 'l', text: pid }),
          $('td', { class: 'num', text: e.values.map(v => fmt(v)).join('   ') }),
          $('td', { class: 'num', text: fmt(e.median) }),
          $('td', { class: 'num', text: e.prompt_tps != null ? fmt(e.prompt_tps, 1) : '–' })]));
      }
    }
    app.append($('details', {}, [$('summary', { text: 'Rohwerte aller Einzelmessungen' }),
      $('div', { class: 'panel scroll', style: 'margin-top:10px' }, $('table', {}, [
        $('thead', {}, $('tr', {}, ['Backend', 'Konfiguration', 'Prompt', 'Einzelwerte t/s', 'Median', 'Prompt t/s']
          .map(h => $('th', { class: 'l', text: h })))), rawTb]))]));

  }
  /* Notizen */
  if (run.notes?.length) {
    app.append($('h2', { text: 'Befunde und Fallstricke' }));
    app.append($('div', { class: 'panel' }, $('ul', { class: 'notes' }, run.notes.map(n => $('li', { text: n })))));
  }
}
