'use strict';

const isStd = run => run.id.includes('-stdbench-') ||
  Object.values(run.results).some(b => Object.values(b).some(e => e?.longctx || e?.code));
const stamp = r => (r.timestamp || r.date || '').slice(0, 16).replace('T', ' ');
const day = r => stamp(r).slice(0, 10).split('-').reverse().join('.');
const nameOf = x => modelOf(x) || x.run.title || x.run.id;
const href = params => '#' + new URLSearchParams(params);
const runLink = (run, text) => $('a', { href: href({ run: run.id }), text });
const pct = n => Number.isFinite(n) ? fmt(n * 100, 1) + ' %' : '–';
const heading = (title, sub) => $('div', { class: 'heading' }, [
  $('h1', { text: title }), $('p', { class: 'sub', text: sub })]);
const metrics = {
  speed: { label: 'Durchsatz', unit: 't/s', info: 'Median der generierten Token pro Sekunde', read: x => x.e.overall?.median },
  context: { label: 'Langkontext', unit: '%', info: 'Abruf über die getesteten Kontextlängen', read: x => x.e.longctx?.overall },
};
function initMetrics(rows) {
  for (const id of benchSort(new Set(rows.flatMap(x => Object.keys(x.e.code?.summary || {}))))) {
    metrics[id] = { label: id === 'mbpp' ? 'MBPP' : BENCH_LABELS[id] || id, unit: '%',
      info: 'Anteil der beim ersten Versuch gelösten Aufgaben', read: x => x.e.code?.summary[id]?.pass1 };
  }
}
function score(x, key) {
  const v = metrics[key].read(x);
  if (!Number.isFinite(v)) return '–';
  return key === 'speed' ? fmt(v, 1) + ' t/s' : pct(v);
}
function info(x, key) {
  const lc = x.e.longctx, s = x.e.code?.summary[key];
  if (s) return `${s.passed}/${s.n} bestanden` + (key === 'mbpp' ? ' · ' + mbppMethod(x.e.code) : '');
  if (key === 'context' && lc) return `${lc.n_scored} Aufgaben · bis ${kTok(Math.max(...lc.lengths))}`;
  if (key === 'speed' && x.e.overall) return `${x.e.overall.n} Einzelwerte`;
  return 'Keine Messung';
}
function compareLink(x, rows) {
  const previous = rows.slice(rows.indexOf(x) + 1).find(y =>
    modelOf(x) && modelOf(x) === modelOf(y) && x.run !== y.run && kind(x) === kind(y));
  if (!previous) return null;
  return $('a', { href: href({ cmp: previous.key + '~' + x.key }),
    text: 'Vergleich mit ' + day(previous.run) });
}
function detailHeader(run) {
  const rows = entries(), x = rows.find(y => y.run === run);
  const links = [$('a', { href: isStd(run) ? '#tab=std' : '#tab=runs',
    text: isStd(run) ? '← Überblick' : '← Messläufe' })];
  if (x && rows.length > 1) {
    const pair = defaultCmp();
    links.push(compareLink(x, rows) || $('a', { href: href({ cmp: pair.a + '~' + pair.b }), text: 'Vergleichen ↗' }));
  }
  return $('div', {}, [$('div', { class: 'actions' }, links),
    heading(run.title || run.id, day(run) + ' · ' + (isStd(run) ? 'Standardtest' : 'Experiment'))]);
}

function latestModels(rows, metric) {
  const latest = new Map();
  for (const x of rows) {
    const key = modelOf(x) || x.key;
    if (!latest.has(key) && Number.isFinite(metric.read(x))) latest.set(key, x);
  }
  return [...latest.values()].sort((a, b) => metric.read(b) - metric.read(a));
}
function spotlight(x, rows, key) {
  const card = $('aside', { class: 'spot', 'aria-live': 'polite' });
  card.append($('div', { class: 'eyebrow', text: 'Messung vom ' + day(x.run) }),
    $('h2', { text: nameOf(x) }),
    $('div', { class: 'value' }, [score(x, key).split(' ')[0], $('small', { text: ' ' + metrics[key].unit })]),
    $('div', { class: 'muteline', text: metrics[key].label + ' · ' + info(x, key) }));
  for (const k of Object.keys(metrics)) {
    if (k === key || !Number.isFinite(metrics[k].read(x))) continue;
    card.append($('div', { class: 'stat', title: info(x, k) }, [
      $('span', { text: metrics[k].label }), $('strong', { text: score(x, k) })]));
  }
  card.append($('div', { class: 'foot' }, [runLink(x.run, 'Details zum Lauf  →'), compareLink(x, rows)]));
  return card;
}
function renderDashboard() {
  const rows = entries().filter(x => isStd(x.run));
  const tests = DATA.runs.filter(isStd);
  const toolbar = $('div', { class: 'segments', role: 'group', 'aria-label': 'Messgröße' });
  const board = $('section', { class: 'board' });
  const count = new Set(rows.map(x => modelOf(x) || x.key)).size;
  app.append(heading('Modellvergleich', `${count} Modelle · ${tests.length} Standardtests` +
    (tests.length ? ' · Zuletzt gemessen am ' + day(tests[0]) : '')), toolbar, board);
  if (!rows.length) {
    board.append($('p', { text: 'Noch keine Standardtests mit Messwerten.' }));
    app.append($('a', { href: '#tab=runs', text: 'Alle Messläufe ansehen →' }));
    return;
  }
  const options = Object.keys(metrics).filter(k => rows.some(x => Number.isFinite(metrics[k].read(x))));
  if (!options.length) return;
  const key = options.includes(params.get('metric')) ? params.get('metric') : options[0];
  const metric = metrics[key];
  for (const k of options) {
    const btn = $('button', { 'aria-pressed': String(key === k), text: metrics[k].label });
    btn.onclick = () => { setParams({ metric: k }); render(); document.querySelector('.segments [aria-pressed=true]').focus(); };
    toolbar.append(btn);
  }
  const models = latestModels(rows, metric);
  const selected = models.find(x => x.key === params.get('model')) || models[0];
  const max = key === 'speed' ? Math.max(1, metric.read(models[0])) : 1;
  const chart = $('div', { class: 'panel ranking' }, [
    $('div', { class: 'chart-head' }, [$('h2', { text: metric.label }), $('span', { class: 'sub', text: 'Höher ist besser ↑' })]),
    $('p', { class: 'sub', text: metric.info + ' · letzte Messung je Modell' })]);
  let card = spotlight(selected, rows, key);
  for (const [i, x] of models.entries()) {
    const bar = $('button', { class: 'bar', 'aria-pressed': String(selected === x), title: info(x, key) }, [
      $('span', { class: 'rank', text: String(i + 1).padStart(2, '0') }),
      $('span', { class: 'name', text: nameOf(x) }),
      $('span', { class: 'track', 'aria-hidden': 'true' }, $('span', { style: `width:${100 * metric.read(x) / max}%` })),
      $('strong', { text: score(x, key) })]);
    bar.onclick = () => {
      chart.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', 'false');
      bar.setAttribute('aria-pressed', 'true');
      setParams({ model: x.key });
      const next = spotlight(x, rows, key);
      card.replaceWith(next);
      card = next;
    };
    chart.append(bar);
  }
  board.append(chart, card);
  const methods = new Set(rows.filter(x => x.e.code?.summary.mbpp).map(x => mbppMethod(x.e.code)));
  if (methods.size > 1) app.append($('p', { class: 'note', text: 'Die MBPP-Auswertung hat sich geändert. Vergleiche die Methoden in den Laufdetails.' }));
  if (key === 'context') app.append($('p', { class: 'note', text: 'Die getesteten Kontextlängen können abweichen. Die Tabelle zeigt das jeweilige Maximum.' }));
  renderTable(rows);
}

function renderTable(rows) {
  const keys = Object.keys(metrics);
  const head = $('tr', {}, [$('th', { text: 'Modell' }), $('th', { text: 'Datum' })]);
  for (const k of keys) {
    head.append($('th', { text: metrics[k].label }));
    if (k === 'context') head.append($('th', { text: 'Bis' }));
  }
  const tb = $('tbody');
  for (const x of rows) {
    const link = runLink(x.run, nameOf(x));
    const label = $('td', {}, link);
    if (rows.filter(y => y.run === x.run).length > 1) label.append($('div', { class: 'sub', text: beLabel(x.run, x.b) + ' · ' + cfgLabel(x.run, x.c) }));
    const r = $('tr', {}, [label, $('td', { class: 'sub', text: day(x.run), title: stamp(x.run) })]);
    for (const k of keys) {
      r.append($('td', { text: score(x, k), title: info(x, k) }));
      if (k === 'context') {
        const lengths = x.e.longctx?.lengths;
        r.append($('td', { class: 'sub', text: lengths?.length ? kTok(Math.max(...lengths)) : '–' }));
      }
    }
    tb.append(r);
  }
  app.append($('div', { class: 'section-head' }, [$('h2', { text: 'Alle Standardtests' }),
    $('a', { href: '#tab=runs', text: 'Alle Messläufe →' })]),
    $('div', { class: 'panel scroll results', tabindex: '0' }, $('table', {}, [$('thead', {}, head), tb])));
}
