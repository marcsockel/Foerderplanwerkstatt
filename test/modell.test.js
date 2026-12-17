const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const lies = f => fs.readFileSync(path.join(__dirname, '../js', f), 'utf8');
const M = vm.runInNewContext(lies('bibliothek.js') + lies('modell.js') +
  ';({BEREICHE,neuerPlan,pruefePlan,leseDatei,fortschreiben,alsVorlage,aktiveZiele,dateiname,inhaltGleich})', { structuredClone });
const gleich = (a, b) => assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), b);

// Datei, wie sie die bisherige Einzel-HTML schreibt
function altdatei() {
  const d = { f: { name: 'Muster, Mia', klasse: '3a', sj: '25/26', gab: 'April 2025', evaluation: 'gut' }, b: {} };
  M.BEREICHE.forEach(b => {
    const items = b.gruppen.flatMap(g => g.items);
    d.b[b.id] = { vis: false, zfree: '', mfree: '', chips: [], zcbs: items.map(() => false), cbs: items.flatMap(i => i.massnahmen.map(() => false)), grpCustom: {} };
  });
  return d;
}

test('Altformat: Häkchen und eigene Einträge landen beim richtigen Ziel', () => {
  const d = altdatei(), b = M.BEREICHE[1], x = d.b[b.id];
  x.zcbs[4] = true;                 // zweite Gruppe, zweites Ziel
  x.cbs[13] = true;                 // dessen zweite Maßnahme
  x.grpCustom = { 1: { customZiele: [{ text: 'Eigenes Ziel', massnahmen: ['A', 'B'] }], customMassnPerZiel: { 4: ['Eigene M'] } } };
  const [p] = M.leseDatei(JSON.stringify(d));
  const g = b.gruppen[1];
  gleich(p.b[b.id], [
    { g: g.label, z: g.items[1].ziel, eigen: false, an: true, m: [g.items[1].massnahmen[1]], me: ['Eigene M'] },
    { g: g.label, z: 'Eigenes Ziel', eigen: true, an: true, m: [], me: ['A', 'B'] },
  ]);
  assert.equal(p.f.name, 'Muster, Mia');
  assert.equal(p.f.evaluation, 'gut');
  assert.equal(M.dateiname(p), 'Foerderplan_Muster_Mia_25-26_April2025');
});

test('Altformat: Freitextfelder der ersten Vorlagen bleiben erhalten', () => {
  const d = altdatei(), b = M.BEREICHE[0];
  d.b[b.id].zfree = 'Frei'; d.b[b.id].mfree = 'M1\nM2';
  const [p] = M.leseDatei(JSON.stringify(d));
  gleich(p.b[b.id].map(e => [e.z, e.me]), [['Frei', ['M1', 'M2']]]);
});

test('Altformat mit anderer Bibliothek wird abgelehnt', () => {
  const d = altdatei(); d.b[M.BEREICHE[0].id].zcbs.pop();
  assert.throws(() => M.leseDatei(JSON.stringify(d)), /passt/);
});

test('Datei speichern und laden ergibt denselben Plan', () => {
  const d = altdatei(); d.b.motorik.zcbs[0] = d.b.motorik.cbs[2] = true;
  const [p] = M.leseDatei(JSON.stringify(d));
  const [q] = M.leseDatei(JSON.stringify({ format: 'foerderplan', version: 1, plan: p }));
  gleich(q, JSON.parse(JSON.stringify(p)));
  const s = M.leseDatei(JSON.stringify({ format: 'foerderplan-sicherung', plaene: [p, p] }));
  assert.equal(s.length, 2);
});

test('Nicht mehr vorhandenes Ziel wird zum eigenen Eintrag', () => {
  const b = M.BEREICHE[0];
  const p = M.pruefePlan({ b: { [b.id]: [{ g: b.gruppen[0].label, z: 'Entferntes Ziel', m: ['Alt'] }] } });
  gleich(p.b[b.id], [{ g: b.gruppen[0].label, z: 'Entferntes Ziel', eigen: true, an: true, m: [], me: ['Alt'] }]);
});

test('Fortschreiben und Vorlage', () => {
  const d = altdatei(); d.b.motorik.zcbs[0] = true;
  const [p] = M.leseDatei(JSON.stringify(d));
  const f = M.fortschreiben(p), v = M.alsVorlage(p);
  assert.notEqual(f.id, p.id);
  assert.equal(f.f.name, 'Muster, Mia');
  assert.equal(f.f.gab + f.f.evaluation, '');
  assert.equal(v.f.name, '');
  assert.equal(M.aktiveZiele(v, 'motorik').length, 1);
});

test('Fremde Dateien werden abgelehnt', () => {
  assert.throws(() => M.leseDatei('{"a":1}'), /keine Förderplan/);
});

test('Ausgangslage: bleibt beim Laden und Fortschreiben, nicht in der Vorlage', () => {
  const p = M.neuerPlan(); p.a.motorik = 'Hält den Stift\nverkrampft';
  const [q] = M.leseDatei(JSON.stringify({ format: 'foerderplan', version: 1, plan: p }));
  assert.equal(q.a.motorik, p.a.motorik);
  assert.ok(!M.inhaltGleich(q, M.neuerPlan()));
  assert.equal(M.fortschreiben(p).a.motorik, p.a.motorik);
  assert.equal(M.alsVorlage(p).a.motorik, '');
  assert.equal(M.pruefePlan({ f: {}, b: {} }).a.motorik, '');   // Pläne von vor der Spalte
});
