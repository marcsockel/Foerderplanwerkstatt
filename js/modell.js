// Datenmodell: Pläne anlegen, prüfen, alte Dateien übernehmen, speichern.
//
// plan = { id, erstellt, geaendert, f: {Kopffelder}, b: { bereichId: [ziel, …] }, a: { bereichId: Ausgangslage } }
// ziel = { g: Gruppe, z: Text, eigen, an, m: [gewählte Maßnahmen], me: [eigene Maßnahmen] }
//
// Ziele werden über ihren Text gespeichert, nicht über ihre Position. Dadurch
// bleiben Pläne richtig, auch wenn die Bibliothek später ergänzt wird.

// Vorgaben, solange in den Optionen nichts anderes steht.
// Schule und Ort sind erfunden.
const TITEL = 'Förderplan Krähennest-Schule Neustadt';
const ORT = 'Neustadt';
const FUSS_ANGABEN = ['titel', 'name', 'klasse', 'datum'];

const FELDER = ['datumOben', 'name', 'klasse', 'fs', 'gab', 'sj', 'kl', 'fl', 'evaluation', 'datum'];

const neueId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const text = v => (typeof v === 'string' ? v : '');
const texte = v => (Array.isArray(v) ? v.map(text).filter(t => t.trim()) : []);

function neuerPlan() {
  const jetzt = Date.now();
  return {
    id: neueId(), erstellt: jetzt, geaendert: jetzt,
    f: Object.fromEntries(FELDER.map(k => [k, ''])),
    b: Object.fromEntries(BEREICHE.map(b => [b.id, []])),
    a: Object.fromEntries(BEREICHE.map(b => [b.id, ''])),
  };
}

function bibliotheksZiel(bereich, gruppe, ziel) {
  return bereich.gruppen.find(g => g.label === gruppe)?.items.find(i => i.ziel === ziel);
}

// Beliebige Eingabe in einen gültigen Plan bringen. Was nicht (mehr) in der
// Bibliothek steht, wird zum eigenen Eintrag und geht so nicht verloren.
function pruefePlan(roh) {
  const p = neuerPlan();
  if (typeof roh?.id === 'string' && /^[a-z0-9]+$/.test(roh.id)) p.id = roh.id;
  if (Number.isFinite(roh?.erstellt)) p.erstellt = roh.erstellt;
  if (Number.isFinite(roh?.geaendert)) p.geaendert = roh.geaendert;
  FELDER.forEach(k => { p.f[k] = text(roh?.f?.[k]); });
  BEREICHE.forEach(b => {
    p.a[b.id] = text(roh?.a?.[b.id]);
    const liste = Array.isArray(roh?.b?.[b.id]) ? roh.b[b.id] : [];
    liste.forEach(e => {
      const z = text(e?.z);
      const m = texte(e?.m), me = texte(e?.me);
      if (!z.trim() && !m.length && !me.length) return;
      const g = b.gruppen.some(x => x.label === e.g) ? e.g : b.gruppen[0].label;
      const vorlage = e.eigen ? null : bibliotheksZiel(b, g, z);
      const bekannt = vorlage ? vorlage.massnahmen : [];
      p.b[b.id].push({
        g, z, eigen: !vorlage, an: e.an !== false,
        m: m.filter(t => bekannt.includes(t)),
        me: [...m.filter(t => !bekannt.includes(t)), ...me],
      });
    });
  });
  return p;
}

// Dateien aus der bisherigen Einzel-HTML. Dort stehen Ziele und Maßnahmen als
// Ja/Nein-Listen in der Reihenfolge der Bibliothek, daher die Längenprüfung.
// Nach Änderungen an bibliothek.js werden alte Dateien deshalb abgelehnt statt falsch gelesen.
function ausAltformat(alt) {
  const p = neuerPlan();
  FELDER.forEach(k => { p.f[k] = text(alt.f?.[k]); });
  BEREICHE.forEach(b => {
    const d = alt.b?.[b.id];
    if (!d) return;
    const anzahlZ = b.gruppen.reduce((n, g) => n + g.items.length, 0);
    const anzahlM = b.gruppen.reduce((n, g) => n + g.items.reduce((k, i) => k + i.massnahmen.length, 0), 0);
    if ((d.zcbs && d.zcbs.length !== anzahlZ) || (d.cbs && d.cbs.length !== anzahlM)) {
      throw new Error(`Die Datei passt im Bereich „${b.name}“ nicht zur Zielbibliothek.`);
    }
    let zi = 0, mi = 0;
    b.gruppen.forEach((g, gi) => {
      const eigene = d.grpCustom?.[gi] || {};
      g.items.forEach(item => {
        const an = !!d.zcbs?.[zi];
        const m = item.massnahmen.filter(() => !!d.cbs?.[mi++]);
        const me = texte(eigene.customMassnPerZiel?.[zi]);
        if (an || m.length || me.length) p.b[b.id].push({ g: g.label, z: item.ziel, eigen: false, an, m, me });
        zi++;
      });
      (eigene.customZiele || []).forEach(c => {
        const z = text(c.text), me = texte(c.massnahmen);
        if (z.trim() || me.length) p.b[b.id].push({ g: g.label, z, eigen: true, an: true, m: [], me });
      });
    });
    // Noch ältere Vorlagen hatten je Bereich ein Freitextfeld für Ziele und Maßnahmen.
    const zf = text(d.zfree).trim(), mf = text(d.mfree).trim();
    if (zf || mf) {
      p.b[b.id].push({ g: b.gruppen[0].label, z: zf, eigen: true, an: true, m: [], me: mf ? mf.split(/\n+/) : [] });
    }
  });
  return p;
}

// Liefert die Pläne aus einer Datei: einzelner Plan, Sicherung oder Altformat.
function leseDatei(inhalt) {
  const d = JSON.parse(inhalt);
  if (d?.format === 'foerderplan-sicherung' && Array.isArray(d.plaene)) return d.plaene.map(pruefePlan);
  if (d?.format === 'foerderplan' && d.plan) return [pruefePlan(d.plan)];
  if (d?.f && d?.b) return [ausAltformat(d)];
  throw new Error('Das ist keine Förderplan-Datei.');
}

const inhaltGleich = (a, b) => JSON.stringify([a.f, a.b, a.a]) === JSON.stringify([b.f, b.b, b.a]);

// Gleiches Kind, neuer Zeitraum: Ziele bleiben, Zeitangaben und Evaluation werden leer.
function fortschreiben(plan) {
  const p = pruefePlan({ ...structuredClone(plan), id: null, erstellt: null, geaendert: null });
  ['datumOben', 'gab', 'evaluation', 'datum'].forEach(k => { p.f[k] = ''; });
  return p;
}
// Anderes Kind: zusätzlich ohne Namen, Förderschwerpunkt und Ausgangslage.
function alsVorlage(plan) {
  const p = fortschreiben(plan);
  p.f.name = ''; p.f.fs = '';
  BEREICHE.forEach(b => { p.a[b.id] = ''; });
  return p;
}

const aktiveZiele = (plan, bereichId) => plan.b[bereichId].filter(e => e.an && (e.z.trim() || e.me.some(t => t.trim())));

function dateiname(plan) {
  const sauber = s => s.replace(/[^\p{L}\p{N}_-]/gu, '');
  const name = sauber(plan.f.name.trim().replace(/\s*,\s*/, '_')) || 'Schueler';
  const sj = sauber(plan.f.sj.replace('/', '-')) || 'SJ';
  return `Foerderplan_${name}_${sj}_${sauber(plan.f.gab) || 'Datum'}`;
}

const Speicher = {
  PRE: 'foerderplan:plan:',
  alle() {
    return Object.keys(localStorage).filter(k => k.startsWith(this.PRE))
      .map(k => this.hole(k.slice(this.PRE.length))).filter(Boolean);
  },
  hole(id) {
    const roh = localStorage.getItem(this.PRE + id);
    if (!roh) return null;
    try { return pruefePlan(JSON.parse(roh)); } catch { return null; }
  },
  sichere(plan) { localStorage.setItem(this.PRE + plan.id, JSON.stringify(plan)); },
  loesche(id) { localStorage.removeItem(this.PRE + id); },
  // Druckoptionen gelten für alle Pläne.
  get optionen() {
    let o;
    try { o = JSON.parse(localStorage.getItem('foerderplan:optionen')); } catch { /* Standard nehmen */ }
    return { titel: text(o?.titel ?? TITEL), ort: text(o?.ort ?? ORT), quer: o?.quer !== false, ausgang: o?.ausgang === true, seiten: o?.seiten !== false, fuss: text(o?.fuss),
      fussAngaben: FUSS_ANGABEN.filter(k => (Array.isArray(o?.fussAngaben) ? o.fussAngaben : ['titel', 'name']).includes(k)) };
  },
  set optionen(o) { localStorage.setItem('foerderplan:optionen', JSON.stringify(o)); },
  get gesichertAm() { return Number(localStorage.getItem('foerderplan:sicherung')) || 0; },
  set gesichertAm(t) { localStorage.setItem('foerderplan:sicherung', t); },
};
