// Oberfläche: Übersicht aller Pläne und Editor (Bereiche | Blatt | Auswahl).

const SCHULE = 'KGS Goetheschule Wesseling';
const ORT = 'Wesseling';

const $ = s => document.querySelector(s);

// Element bauen. Text läuft immer über Textknoten, nie über innerHTML.
function h(tag, attr = {}, ...kinder) {
  const el = document.createElement(tag);
  Object.entries(attr || {}).forEach(([k, v]) => {
    if (v == null || v === false) return;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k in el && k !== 'list') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  });
  el.append(...kinder.flat().filter(x => x != null && x !== false));
  return el;
}
const knopf = (txt, onclick, attr = {}) => h('button', { type: 'button', className: 'tbtn', onclick, ...attr }, txt);

let plan = null;                 // geöffneter Plan
let bereich = null;              // gewählter Bereich
let offen = new Set();           // aufgeklappte Gruppen, "bereich|gruppe"
let suche = '';
let speicherTimer = null;

function toast(txt) {
  const t = $('#toast');
  t.textContent = txt; t.classList.add('da');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('da'), 3200);
}

function frage(titel, txt, ja) {
  const d = $('#frage');
  $('#frage-titel').textContent = titel;
  $('#frage-text').textContent = txt;
  $('#frage-ja').textContent = ja;
  d.returnValue = 'nein';
  d.showModal();
  return new Promise(ok => d.addEventListener('close', () => ok(d.returnValue === 'ja'), { once: true }));
}

// ── Speichern ────────────────────────────────────────────────────

function status(txt, fehler) {
  const s = $('#status');
  if (s) { s.textContent = txt; s.classList.toggle('fehler', !!fehler); }
}
function geaendert() {
  plan.geaendert = Date.now();
  document.title = dateiname(plan);   // wird beim Drucken zum PDF-Namen
  status('Speichert …');
  clearTimeout(speicherTimer);
  speicherTimer = setTimeout(jetztSpeichern, 300);
}
function jetztSpeichern() {
  if (!speicherTimer) return;
  clearTimeout(speicherTimer); speicherTimer = null;
  ablegen(plan);
}
function ablegen(p) {
  try {
    Speicher.sichere(p);
    status('Gespeichert ✓');
    return true;
  } catch {
    status('Nicht gespeichert!', true);
    toast('Der Browser konnte nicht speichern. Bitte den Plan als Datei sichern.');
    return false;
  }
}

function herunterladen(name, daten) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(daten, null, 2)], { type: 'application/json' }));
  h('a', { href: url, download: name + '.json' }).click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
function planAlsDatei() {
  jetztSpeichern();
  herunterladen(dateiname(plan), { format: 'foerderplan', version: 1, plan });
}
function alleSichern() {
  const plaene = Speicher.alle();
  if (!plaene.length) return toast('Es gibt noch keine Pläne zum Sichern.');
  const tag = new Date().toLocaleDateString('sv-SE');
  herunterladen(`Foerderplaene_Sicherung_${tag}`, { format: 'foerderplan-sicherung', version: 1, plaene });
  Speicher.gesichertAm = Date.now();
  zeigeUebersicht();
}

async function dateienLaden(dateien) {
  let neu = 0, schonDa = 0, letzter = null;
  const fehler = [];
  for (const datei of dateien) {
    try {
      for (const p of leseDatei(await datei.text())) {
        const da = Speicher.hole(p.id);
        if (da && inhaltGleich(da, p)) { schonDa++; letzter = p; continue; }
        if (da) p.id = neueId();      // abweichender Stand: als eigener Plan, nichts überschreiben
        if (!ablegen(p)) return;
        neu++; letzter = p;
      }
    } catch (e) {
      fehler.push(`${datei.name}: ${e instanceof SyntaxError ? 'Die Datei ist beschädigt.' : e.message}`);
    }
  }
  if (!fehler.length && neu === 1 && dateien.length === 1) oeffne(letzter.id);
  else route();
  toast([neu && `${neu} ${neu === 1 ? 'Plan' : 'Pläne'} geladen`, schonDa && `${schonDa} schon vorhanden`, ...fehler]
    .filter(Boolean).join(' · ') || 'Keine Pläne gefunden.');
}

// ── Navigation ───────────────────────────────────────────────────

function oeffne(id) {
  if (location.hash === '#plan=' + id) route();
  else location.hash = 'plan=' + id;
}
function zurUebersicht() { location.hash = ''; }

function route() {
  jetztSpeichern();
  const id = location.hash.match(/^#plan=([a-z0-9]+)$/)?.[1];
  const neu = id ? Speicher.hole(id) : null;
  if (neu?.id !== plan?.id) { bereich = null; offen = new Set(); }
  plan = neu; suche = '';
  document.body.classList.toggle('editor', !!plan);
  if (plan) zeigeEditor();
  else zeigeUebersicht();
}

const logo = () => h('button', { type: 'button', className: 'logo', title: 'Zur Übersicht', onclick: zurUebersicht }, 'Förderplan', h('span', {}, 'werkstatt'));
const trenner = () => h('div', { className: 'trenner' });
const platz = () => h('div', { className: 'platz' });
const laden = () => $('#datei').click();

function anlegen(p, hinweis) {
  if (!ablegen(p)) return;
  oeffne(p.id);
  if (hinweis) toast(hinweis);
  $('#f_name')?.focus();
}

// ── Übersicht ────────────────────────────────────────────────────

const datum = t => new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'short', year: 'numeric' });

function zeigeUebersicht() {
  document.title = 'Förderplanwerkstatt';
  const plaene = Speicher.alle();
  $('#toolbar').replaceChildren(logo(), trenner(),
    knopf('＋ Neuer Plan', () => anlegen(neuerPlan())),
    knopf('📂 Datei laden', laden),
    platz(),
    knopf('💾 Alle sichern', alleSichern, { title: 'Alle Pläne in eine Datei sichern' }));

  if (!plaene.length) {
    $('#layout').replaceChildren(h('main', { className: 'uebersicht' }, h('div', { className: 'leer' },
      h('h1', {}, 'Noch keine Förderpläne'),
      h('p', {}, 'Lege einen neuen Plan an oder lade deine bisherigen JSON-Dateien. Du kannst mehrere auf einmal auswählen.'),
      h('div', {},
        h('button', { type: 'button', className: 'btn blau', onclick: () => anlegen(neuerPlan()) }, 'Neuer Plan'),
        h('button', { type: 'button', className: 'btn', onclick: laden }, 'Dateien laden')))));
    return;
  }

  const liste = h('div');
  const fuelle = q => {
    const treffer = plaene.filter(p => [p.f.name, p.f.klasse, p.f.fs, p.f.sj, p.f.gab, p.f.kl, p.f.fl].join(' ').toLowerCase().includes(q));
    const klassen = Map.groupBy ? Map.groupBy(treffer, p => p.f.klasse.trim())
      : treffer.reduce((m, p) => m.set(p.f.klasse.trim(), [...(m.get(p.f.klasse.trim()) || []), p]), new Map());
    const namen = [...klassen.keys()].sort((a, b) => !a - !b || a.localeCompare(b, 'de', { numeric: true }));
    liste.replaceChildren(...namen.map(k => h('section', {},
      h('h2', {}, k ? 'Klasse ' + k : 'Ohne Klasse'),
      h('div', { className: 'karten' }, klassen.get(k)
        .sort((a, b) => a.f.name.localeCompare(b.f.name, 'de') || b.geaendert - a.geaendert).map(karte)))));
    if (!treffer.length) liste.replaceChildren(h('p', { className: 'nichts' }, 'Kein Plan passt zur Suche.'));
  };
  const letzte = Speicher.gesichertAm;
  const offenSeit = plaene.some(p => p.geaendert > letzte);
  $('#layout').replaceChildren(h('main', { className: 'uebersicht' },
    h('div', { className: 'kopf' },
      h('h1', {}, 'Förderpläne'),
      h('input', { type: 'search', placeholder: 'Name, Klasse, Schuljahr …', 'aria-label': 'Pläne durchsuchen', oninput: e => fuelle(e.target.value.trim().toLowerCase()) })),
    h('p', { className: 'hinweis' + (offenSeit ? ' offen' : '') },
      'Die Pläne liegen nur in diesem Browser. ',
      letzte ? `Letzte Sicherung: ${datum(letzte)}${offenSeit ? ', seitdem gab es Änderungen.' : '.'}` : 'Es gibt noch keine Sicherung.'),
    liste));
  fuelle('');
}

function karte(p) {
  const bereiche = BEREICHE.filter(b => aktiveZiele(p, b.id).length);
  const name = p.f.name.trim() || 'Ohne Namen';
  return h('article', { className: 'karte' },
    h('button', { type: 'button', className: 'karte-auf', onclick: () => oeffne(p.id) },
      h('strong', {}, name),
      h('span', {}, [p.f.fs, p.f.gab && 'ab ' + p.f.gab, p.f.sj].filter(Boolean).join(' · ') || 'Noch keine Angaben'),
      h('span', { className: 'klein' }, bereiche.length ? bereiche.map(b => b.name).join(', ') : 'Noch keine Ziele'),
      h('span', { className: 'klein' }, 'Geändert am ' + datum(p.geaendert))),
    h('div', { className: 'karte-btns' },
      h('button', { type: 'button', title: 'Neuer Zeitraum für dasselbe Kind: Ziele bleiben, Daten und Evaluation werden geleert', onclick: () => anlegen(fortschreiben(p), 'Neuer Plan mit denselben Zielen. Der alte bleibt erhalten.') }, 'Fortschreiben'),
      h('button', { type: 'button', title: 'Dieselben Ziele für ein anderes Kind, ohne Namen', onclick: () => anlegen(alsVorlage(p), 'Neuer Plan mit denselben Zielen, ohne Namen.') }, 'Als Vorlage'),
      h('button', { type: 'button', className: 'weg', 'aria-label': `Plan von ${name} löschen`, onclick: async () => {
        if (await frage(`Plan „${name}“ löschen?`, 'Der Plan wird aus diesem Browser entfernt. Das lässt sich nicht rückgängig machen.', 'Löschen')) {
          Speicher.loesche(p.id); zeigeUebersicht();
        }
      } }, 'Löschen')));
}

// ── Editor ───────────────────────────────────────────────────────

function zeigeEditor() {
  document.title = dateiname(plan);
  $('#toolbar').replaceChildren(logo(), trenner(),
    knopf('← Übersicht', zurUebersicht),
    h('span', { id: 'status' }, 'Gespeichert ✓'),
    platz(),
    knopf('💾 Als Datei sichern', planAlsDatei),
    knopf('🖨 Drucken / PDF', () => window.print(), { className: 'tbtn p', title: 'Im Druckdialog „Kopf- und Fußzeilen“ ausschalten' }));
  $('#layout').replaceChildren(
    h('nav', { id: 'sidebar', 'aria-label': 'Bereiche' },
      h('div', { className: 'sb-search' }, h('input', { type: 'search', placeholder: '🔍 Ziel suchen …', 'aria-label': 'Ziel suchen', oninput: e => { suche = e.target.value.trim().toLowerCase(); zeigeBereiche(); } })),
      h('div', { id: 'bereiche' })),
    h('main', { id: 'canvas' }, blatt()),
    h('aside', { id: 'props' }));
  zeigeBereiche(); zeigeTabelle(); zeigeAuswahl();
  wachse($('#f_evaluation'));
}

function waehle(id, gruppe, ziel) {
  bereich = id;
  if (gruppe) offen.add(id + '|' + gruppe);
  zeigeBereiche(); zeigeTabelle(); zeigeAuswahl();
  $('#props').scrollTop = 0;
  if (ziel) {
    const el = [...document.querySelectorAll('#props .ziel')].find(e => e.dataset.gruppe === gruppe && e.dataset.ziel === ziel);
    el?.scrollIntoView({ block: 'center' });
    el?.classList.add('treffer');
  }
}

function zeigeBereiche() {
  const box = $('#bereiche');
  if (suche) {
    const treffer = BEREICHE.flatMap(b => b.gruppen.flatMap(g => g.items
      .filter(i => (i.ziel + ' ' + g.label).toLowerCase().includes(suche))
      .map(i => ({ b, g, i }))));
    box.replaceChildren(
      h('div', { className: 'catlabel' }, treffer.length === 1 ? '1 Ziel' : treffer.length + ' Ziele'),
      ...treffer.slice(0, 60).map(({ b, g, i }) => h('button', { type: 'button', className: 'wbtn', onclick: () => waehle(b.id, g.label, i.ziel) },
        h('span', {}, i.ziel, h('span', { className: 'wd' }, `${b.name} · ${g.label}`)))),
      treffer.length > 60 && h('div', { className: 'catlabel' }, 'Weitere Treffer: Suche genauer eingeben') || '');
    return;
  }
  box.replaceChildren(h('div', { className: 'catlabel' }, 'Bereiche'), ...BEREICHE.map(b => {
    const n = aktiveZiele(plan, b.id).length;
    return h('button', { type: 'button', className: 'wbtn' + (b.id === bereich ? ' an' : ''), 'aria-current': b.id === bereich ? 'true' : null, onclick: () => waehle(b.id) },
      h('span', {}, b.name), n > 0 && h('span', { className: 'zahl', title: n + (n === 1 ? ' Ziel' : ' Ziele') }, String(n)));
  }));
}

// ── Blatt (Mitte, zugleich Druckansicht) ─────────────────────────

// Eingabefeld plus Textkopie. Gedruckt wird die Kopie, damit lange Einträge
// umbrechen statt abgeschnitten zu werden und leere Felder leer bleiben.
function feld(k, platzhalter, label) {
  const kopie = h('span', { className: 'druck' }, plan.f[k]);
  return [h('input', { type: 'text', id: 'f_' + k, value: plan.f[k], placeholder: platzhalter, 'aria-label': label, autocomplete: 'off',
    oninput: e => { plan.f[k] = kopie.textContent = e.target.value; geaendert(); } }), kopie];
}
const zelle = (label, k, ph, attr) => h('td', attr, h('label', { className: 'lbl', htmlFor: 'f_' + k }, label + ':'), ...feld(k, ph, label));

function wachse(el) { el.style.height = 'auto'; el.style.height = el.scrollHeight + 2 + 'px'; }

function blatt() {
  const evalKopie = h('div', { className: 'druck eval-druck' }, plan.f.evaluation);
  return h('div', { className: 'page' },
    h('h1', {}, 'Förderplan ' + SCHULE),
    h('div', { className: 'datum-row' }, h('label', { className: 'lbl', htmlFor: 'f_datumOben' }, 'Datum:'), ...feld('datumOben', 'z. B. April 2025', 'Datum')),
    h('table', { className: 'info-table' }, h('tbody', {},
      h('tr', {}, zelle('Name', 'name', 'Nachname, Vorname'), zelle('Klasse', 'klasse', 'z. B. 3a (4. SBJ)'), zelle('Förderschwerpunkt', 'fs', 'z. B. Lernen (LE)')),
      h('tr', {}, zelle('Gültig ab', 'gab', 'Monat Jahr'), zelle('Schuljahr', 'sj', '25/26'), zelle('Klassenlehrer/in', 'kl', 'Name')),
      h('tr', {}, zelle('Förderschullehrer/in', 'fl', 'Name', { colSpan: 3 })))),
    h('div', { id: 'tabelle' }),
    h('div', { className: 'eval' },
      h('label', { className: 'eval-hdr', htmlFor: 'f_evaluation' }, 'Evaluation'),
      h('div', { className: 'eval-body' },
        h('textarea', { id: 'f_evaluation', rows: 3, placeholder: 'Evaluationsnotizen …', value: plan.f.evaluation,
          oninput: e => { plan.f.evaluation = evalKopie.textContent = e.target.value; wachse(e.target); geaendert(); } }),
        evalKopie)),
    h('div', { className: 'unterschrift' },
      h('div', { className: 'sig-date' }, h('label', { htmlFor: 'f_datum' }, ORT + ', den '), ...feld('datum', '', 'Datum der Unterschrift')),
      h('div', { className: 'sig-lines' },
        h('div', {}, 'Förderschullehrer / Klassenlehrer'),
        h('div', {}, 'Erziehungsberechtigte'))));
}

function zeigeTabelle() {
  const zeilen = BEREICHE.map(b => {
    const ziele = aktiveZiele(plan, b.id);
    if (!ziele.length) return null;
    const gruppen = b.gruppen.map(g => [g.label, ziele.filter(e => e.g === g.label)]).filter(([, z]) => z.length);
    const massn = e => [...e.m, ...e.me.filter(t => t.trim())];
    return h('tr', { className: b.id === bereich ? 'an' : '', onclick: () => waehle(b.id) },
      h('td', {}, h('button', { type: 'button', className: 'bereich-btn' }, b.name),
        h('div', { className: 'chips' }, gruppen.map(([g]) => h('span', { className: 'chip' }, g)))),
      h('td', {}, gruppen.map(([g, z]) => [h('div', { className: 'grp-hdr' }, g),
        z.filter(e => e.z.trim()).map(e => h('div', { className: 'p-ziel' }, e.z))]).flat(2)),
      h('td', {}, gruppen.map(([g, z]) => {
        const mit = z.filter(e => massn(e).length);
        return mit.length ? [h('div', { className: 'grp-hdr' }, g),
          ...mit.flatMap(e => [e.z.trim() && h('div', { className: 'p-zu' }, '→ ' + e.z), ...massn(e).map(t => h('div', { className: 'p-massn' }, t))])] : [];
      }).flat()));
  }).filter(Boolean);
  $('#tabelle').replaceChildren(zeilen.length
    ? h('table', { className: 'fp-table' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Lern-/', h('br'), 'Entwicklungs\u00adbereich'), h('th', {}, 'Ziel'), h('th', {}, 'Maßnahmen'))),
      h('tbody', {}, zeilen))
    : h('div', { className: 'page-hint' }, 'Links einen Bereich wählen und rechts Ziele ankreuzen.'));
}

// ── Auswahl (rechts) ─────────────────────────────────────────────

function nachAuswahl(neuZeichnen) {
  geaendert(); zeigeTabelle();
  if (!suche) zeigeBereiche();
  if (neuZeichnen) {
    const p = $('#props'), y = p.scrollTop, id = document.activeElement?.id;
    zeigeAuswahl();
    p.scrollTop = y;
    if (id) document.getElementById(id)?.focus({ preventScroll: true });
  }
}

function zeigeAuswahl() {
  const p = $('#props');
  const b = BEREICHE.find(x => x.id === bereich);
  if (!b) {
    p.replaceChildren(h('h2', {}, 'Ziele und Maßnahmen'), h('div', { className: 'pi' }, h('p', { className: 'nichts' }, 'Wähle links einen Bereich.')));
    return;
  }
  p.replaceChildren(h('h2', {}, b.name), h('div', { className: 'pi' }, b.gruppen.map((g, gi) => {
    const key = b.id + '|' + g.label;
    const n = aktiveZiele(plan, b.id).filter(e => e.g === g.label).length;
    return h('details', { className: 'fold', open: offen.has(key) || n > 0 && !offen.has('-' + key),
      ontoggle: e => {
        offen.delete(key); offen.delete('-' + key);
        offen.add(e.target.open ? key : '-' + key);
      } },
      h('summary', {}, g.label, n > 0 && h('span', { className: 'zahl' }, String(n))),
      h('div', { className: 'fold-b' },
        g.items.map((item, i) => bibZiel(b, g, item, `z${gi}_${i}`)),
        plan.b[b.id].filter(e => e.g === g.label && e.eigen).map(e => eigenesZiel(b, e)),
        h('button', { type: 'button', className: 'plus', onclick: () => {
          const e = { g: g.label, z: '', eigen: true, an: true, m: [], me: [] };
          plan.b[b.id].push(e); offen.add(key);
          zeigeAuswahl(); fokus(e);
        } }, '＋ Eigenes Ziel')));
  })));
}
function fokus(objekt, i) {
  [...document.querySelectorAll('#props textarea')].find(t => t._fuer === objekt && t._i === i)?.focus();
}

const haken = (id, txt, checked, onchange, cls) => h('label', { className: cls }, h('input', { type: 'checkbox', id, checked, onchange }), h('span', {}, txt));

function bibZiel(b, g, item, id) {
  const liste = plan.b[b.id];
  const e = liste.find(x => !x.eigen && x.g === g.label && x.z === item.ziel);
  const box = h('div', { className: 'ziel' + (e?.an ? ' an' : '') },
    haken(id, item.ziel, !!e?.an, ev => {
      // Beim Abwählen bleiben die Maßnahmen gemerkt, falls das Häkchen ein Versehen war.
      if (e) e.an = ev.target.checked;
      else liste.push({ g: g.label, z: item.ziel, eigen: false, an: true, m: [], me: [] });
      nachAuswahl(true);
    }, 'haken'));
  box.dataset.gruppe = g.label; box.dataset.ziel = item.ziel;
  if (e?.an) {
    box.append(h('div', { className: 'massn' },
      item.massnahmen.map((m, i) => haken(`${id}_${i}`, m, e.m.includes(m), ev => {
        e.m = item.massnahmen.filter(t => (t === m ? ev.target.checked : e.m.includes(t)));
        nachAuswahl(false);
      }, 'haken')), eigeneMassn(e)));
  }
  return box;
}

function eigenesZiel(b, e) {
  return h('div', { className: 'ziel an' },
    freitext(e.z, 'Eigenes Ziel', t => { e.z = t; }, () => {
      plan.b[b.id] = plan.b[b.id].filter(x => x !== e);
    }, e),
    h('div', { className: 'massn' }, eigeneMassn(e)));
}

function eigeneMassn(e) {
  return [...e.me.map((t, i) => freitext(t, 'Eigene Maßnahme', v => { e.me[i] = v; }, () => { e.me.splice(i, 1); }, e, i)),
    h('button', { type: 'button', className: 'plus', onclick: () => {
      e.me.push(''); zeigeAuswahlHier(); fokus(e, e.me.length - 1);
    } }, '＋ Eigene Maßnahme')];
}
function zeigeAuswahlHier() {
  const p = $('#props'), y = p.scrollTop;
  zeigeAuswahl(); p.scrollTop = y;
}

function freitext(wert, label, setze, entferne, fuer, i) {
  const ta = h('textarea', { rows: 1, value: wert, placeholder: label + ' …', 'aria-label': label,
    onkeydown: ev => { if (ev.key === 'Enter') { ev.preventDefault(); ta.blur(); } },
    oninput: () => { setze(ta.value); wachse(ta); nachAuswahl(false); } });
  ta._fuer = fuer; ta._i = i;
  requestAnimationFrame(() => ta.isConnected && wachse(ta));
  return h('div', { className: 'frei' }, ta,
    h('button', { type: 'button', className: 'x', title: 'Entfernen', 'aria-label': label + ' entfernen', onclick: () => { entferne(); nachAuswahl(true); } }, '✕'));
}

// ── Start ────────────────────────────────────────────────────────

$('#datei').addEventListener('change', async e => {
  const dateien = [...e.target.files];
  e.target.value = '';
  if (dateien.length) await dateienLaden(dateien);
});
window.addEventListener('hashchange', route);
window.addEventListener('pagehide', jetztSpeichern);
document.addEventListener('visibilitychange', () => { if (document.hidden) jetztSpeichern(); });
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key === 's' && plan) { e.preventDefault(); jetztSpeichern(); toast('Gespeichert ✓'); }
});
// Änderungen aus einem anderen Tab übernehmen, damit sich die Tabs nicht überschreiben.
window.addEventListener('storage', e => {
  if (!plan) { if (!e.key || e.key.startsWith('foerderplan:')) zeigeUebersicht(); return; }
  if (e.key !== Speicher.PRE + plan.id) return;
  clearTimeout(speicherTimer); speicherTimer = null;
  route();
});
// Bittet den Browser, die Daten nicht von sich aus zu löschen.
navigator.storage?.persist?.();
route();
