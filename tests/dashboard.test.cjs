'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { JSDOM, VirtualConsole, ResourceLoader } = require('jsdom');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const data = require('../data.json');
const file = path.resolve(__dirname, '../index.html');

class LocalFiles extends ResourceLoader {
  fetch(url, options) {
    const src = new URL(url);
    if (src.protocol === 'file:') return super.fetch(url, options);
    assert.equal(src.origin, 'https://bench.test');
    return super.fetch(new URL(src.pathname.slice(1), pathToFileURL(file)).href, options);
  }
}

async function page(t, url = 'https://bench.test/', fixture = data) {
  const errors = [], requests = [];
  const console = new VirtualConsole();
  console.on('jsdomError', e => errors.push(e.detail || e));
  console.on('error', e => errors.push(e));
  const dom = await JSDOM.fromFile(file, {
    url, runScripts: 'dangerously', resources: new LocalFiles(), virtualConsole: console,
    beforeParse(w) {
      w.scrollTo = () => {};
      w.fetch = async (target) => {
        requests.push(target);
        return {ok: true, json: async () => fixture};
      };
    }
  });
  const w = dom.window;
  t.after(() => { w.close(); assert.deepEqual(errors, []); });
  await new Promise(resolve => w.addEventListener('load', resolve, {once: true}));
  const q = sel => w.document.querySelector(sel);
  const all = sel => [...w.document.querySelectorAll(sel)];
  function go(hash) {
    w.history.replaceState(null, '', '#' + hash);
    w.dispatchEvent(new w.HashChangeEvent('hashchange'));
    if (errors.length) throw errors[0];
  }
  if (errors.length) throw errors[0];
  return { w, q, all, go, requests };
}

test('Übersicht, Wechsel der Kennzahl und Direktlinks', async t => {
  const { w, q, all, go, requests } = await page(t);
  assert.deepEqual(requests, ['data.json']);
  assert.ok(all('.bar').length > 1);
  assert.equal(q('.spot h2').textContent, q('.bar .name').textContent);
  all('.bar')[1].click();
  const link = w.location.hash.slice(1);
  const selected = q('.spot h2').textContent;
  assert.equal(selected, all('.bar .name')[1].textContent);
  all('.segments button').find(b => b.textContent === 'MBPP').click();
  assert.match(q('.value').textContent, /%/);
  go(link);
  assert.equal(q('.spot h2').textContent, selected);
  go('run=unbekannt');
  assert.ok(q('.archive'));
  go('cmp=unbekannt~fehlt');
  assert.ok(q('.archive'));
});

test('Alle Laufdetails, Promptfilter, Metadaten und A/B-Vergleich', async t => {
  const { w, q, go, all } = await page(t);
  for (const run of data.runs) {
    go('run=' + encodeURIComponent(run.id));
    assert.equal(q('h1').textContent, run.title || run.id);
    assert.doesNotMatch(q('main').textContent, /NaN|undefined|Infinity/);
    if (!Object.keys(run.results).length) assert.equal(q('table'), null);
  }
  go('run=' + data.runs[0].id);
  all('.chip')[1].click();
  assert.match(w.location.hash, /scope=/);
  go('tab=compare');
  const [a, b] = all('.cmp-pick select').map(s => s.value);
  assert.notEqual(a, b);
  q('.actions button').click();
  assert.deepEqual(all('.cmp-pick select').map(s => s.value), [b, a]);
  assert.ok(q('table'));
  assert.match(w.location.hash, /cmp=/);
});

test('Suche, Filter und leere Trefferliste', async t => {
  const { q, go, all, w } = await page(t);
  go('tab=runs&type=std&q=daisyrose');
  assert.ok(all('.archive a').length >= 1);
  assert.ok(all('.archive a').every(a => a.textContent.includes('daisyrose')));
  q('input').value = 'kein-solcher-lauf';
  q('input').dispatchEvent(new w.Event('input'));
  assert.ok(q('.archive .empty'));
  q('.filters button').click();
  assert.equal(all('.archive a').length, data.runs.length);
});

test('Lokale Datei nutzt data.js ohne HTTP', async t => {
  const {requests, q} = await page(t, pathToFileURL(file).href);
  assert.equal(requests.length, 0);
  assert.ok(q('.bar'));
});

test('Leere Daten ohne Sonderfälle im Vergleich', async t => {
  const {go, q} = await page(t, 'https://bench.test/', { runs: [] });
  go('tab=compare');
  assert.ok(q('.empty'));
  go('tab=std');
  assert.match(q('main').textContent, /Noch keine/);
});
