'use strict';

const app = document.getElementById('app');
let DATA, params, runIdx = 0, scope = 'overall';
let messageTimer;
function notify(msg) {
  const box = document.getElementById('status');
  clearTimeout(messageTimer);
  box.textContent = msg;
  messageTimer = setTimeout(() => { box.textContent = ''; }, 3500);
}
function setParams(values) {
  for (const [k, v] of Object.entries(values)) {
    if (v) params.set(k, v);
    else params.delete(k);
  }
  try { history.replaceState(null, '', '#' + params); } catch { /* Eingebettete Dateivorschau */ }
}
function select(label, options, value) {
  const node = $('select', { 'aria-label': label });
  for (const [v, text] of options) node.append($('option', { value: v, text }));
  node.value = value || '';
  if (node.selectedIndex < 0) node.selectedIndex = 0;
  return node;
}
function renderRuns() {
  const query = $('input', { type: 'search', placeholder: 'Modell, Backend oder Titel suchen …',
    'aria-label': 'Messläufe durchsuchen', value: params.get('q') || '' });
  const type = select('Art des Laufs', [['', 'Alle Tests'], ['std', 'Standardtests'], ['exp', 'Experimente']], params.get('type'));
  const sort = select('Sortierung', [['', 'Neueste zuerst'], ['asc', 'Älteste zuerst'], ['az', 'Titel A–Z']], params.get('sort'));
  const list = $('div', { class: 'panel archive' });
  const count = $('span', { class: 'sub', role: 'status' });
  const clear = $('button', { text: 'Zurücksetzen' });
  clear.onclick = () => { query.value = type.value = sort.value = ''; filter(); query.focus(); };
  const rows = DATA.runs.map(run => ({
    run, std: isStd(run), title: run.title || run.id,
    search: [run.id, run.title, ...Object.values(run.model || {}),
      ...Object.keys(run.results).flatMap(b => [b, beLabel(run, b)])].join(' ').toLowerCase()
  }));
  function filter(update = true) {
    if (update) setParams({ q: query.value, type: type.value, sort: sort.value });
    const terms = query.value.toLowerCase().trim().split(/\s+/);
    const matches = rows.filter(r => (!type.value || r.std === (type.value === 'std')) && terms.every(t => r.search.includes(t)));
    if (sort.value === 'asc') matches.reverse();
    if (sort.value === 'az') matches.sort((a, b) => a.title.localeCompare(b.title, 'de'));
    count.textContent = `${matches.length} von ${rows.length} Läufen`;
    clear.disabled = !(query.value || type.value || sort.value);
    list.replaceChildren();
    for (const { run, title, std } of matches) {
      const n = Object.values(run.results).reduce((sum, b) => sum + Object.keys(b).length, 0);
      list.append($('a', { href: href({ run: run.id }) }, [
        $('span', { class: 'sub', text: day(run) }), $('span', { class: std ? 'badge' : 'badge exp', text: std ? 'Standard' : 'Experiment' }),
        $('strong', { text: title }), $('span', { class: 'sub', text: n ? n + (n === 1 ? ' Konfiguration' : ' Konfigurationen') : 'Notizen' }),
        $('span', { 'aria-hidden': 'true', text: '→' })]));
    }
    if (!matches.length) list.append($('p', { class: 'empty', text: 'Keine passenden Messläufe. Ändere die Suche oder setze die Filter zurück.' }));
  }
  query.oninput = type.onchange = sort.onchange = () => filter();
  app.append(heading('Messläufe', 'Standardtests und Experimente mit allen Konfigurationen'),
    $('div', { class: 'filters' }, [query, type, sort, clear]), count, list);
  filter(false);
}
function render() {
  app.replaceChildren();
  const tab = cmp ? 'compare' : params.has('run') ? 'detail' : params.get('tab') || 'std';
  for (const id of ['std', 'runs', 'compare']) {
    const active = tab === 'detail' ? (isStd(DATA.runs[runIdx]) ? 'std' : 'runs') : tab;
    const link = document.getElementById(id);
    if (id === active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (tab === 'compare') {
    if (cmp) {
      setParams({ tab: null, cmp: cmp.a + '~' + cmp.b });
      renderCompare();
    } else app.append($('p', { class: 'empty', text: 'Für einen Vergleich sind zwei Messungen nötig.' }));
  } else if (tab === 'detail') {
    setParams({ scope: scope === 'overall' ? null : scope });
    renderDetail(DATA.runs[runIdx]);
  } else if (tab === 'runs') renderRuns();
  else renderDashboard();
  document.title = (app.querySelector('h1')?.textContent || 'Messungen') + ' · LLM Benches';
}
function navigate() {
  params = new URLSearchParams(location.hash.slice(1));
  runIdx = DATA.runs.findIndex(r => r.id === params.get('run'));
  scope = 'overall';
  cmp = null;
  if (params.get('cmp')) {
    const [a, b] = params.get('cmp').split('~');
    const keys = new Set(entries().map(x => x.key));
    if (keys.has(a) && keys.has(b)) cmp = { a, b };
    else { setParams({ cmp: null, tab: 'runs' }); notify('Diese Messungen wurden nicht gefunden.'); }
  } else if (params.has('run')) {
    if (runIdx < 0) {
      setParams({ run: null, scope: null, tab: 'runs' });
      notify('Dieser Lauf wurde nicht gefunden.');
    } else if (promptNames(DATA.runs[runIdx]).includes(params.get('scope'))) scope = params.get('scope');
  } else if (params.get('tab') === 'compare' && entries().length > 1) {
    cmp = defaultCmp();
  }
  render();
  window.scrollTo(0, 0);
}
function promptNames(run) {
  const ids = new Set(Object.keys(run.prompts || {}));
  for (const backend of Object.values(run.results)) {
    for (const entry of Object.values(backend)) Object.keys(entry?.prompts || {}).forEach(id => ids.add(id));
  }
  return [...ids];
}

const toggle = document.getElementById('theme');
function themeLabel() {
  const dark = document.documentElement.dataset.theme === 'dark';
  toggle.textContent = dark ? '☀' : '☾';
  toggle.title = dark ? 'Helles Design' : 'Dunkles Design';
  toggle.setAttribute('aria-label', toggle.title);
}
toggle.onclick = () => {
  setTheme(document.documentElement.dataset.theme !== 'dark');
  try { localStorage.setItem('llmbenches.theme', document.documentElement.dataset.theme); } catch {}
  themeLabel();
};
themeLabel();
document.querySelector('.skip').onclick = e => { e.preventDefault(); app.focus(); };
document.getElementById('share').onclick = async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    notify('Link kopiert');
  } catch { window.prompt('Link zur Ansicht kopieren', location.href); }
};

async function loadData() {
  if (location.protocol !== 'file:') {
    try {
      const response = await fetch('data.json', { cache: 'no-cache' });
      if (response.ok) return await response.json();
    } catch { /* Lokale Spiegelung oder Netzwerkfehler */ }
  }
  return new Promise((resolve, reject) => {
    const script = $('script', { src: 'data.js' });
    script.onload = () => resolve(window.BENCH_DATA);
    script.onerror = reject;
    document.head.append(script);
  });
}
async function start() {
  try {
    DATA = await loadData();
    if (!Array.isArray(DATA?.runs)) throw new Error('Messläufe fehlen');
    initMetrics(entries().filter(x => isStd(x.run)));
    document.getElementById('updated').textContent = 'Datenstand ' + day({ timestamp: DATA.generated });
    navigate();
    window.addEventListener('hashchange', navigate);
  } catch (error) {
    console.error(error);
    const retry = $('button', { text: 'Erneut laden' });
    retry.onclick = () => location.reload();
    app.replaceChildren($('p', { class: 'note', text: 'Die Messdaten konnten nicht geladen werden.' }), retry);
  }
}
start();
