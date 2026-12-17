// Oberfläche: Übersicht aller Pläne und Editor (Bereiche | Blatt | Auswahl).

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
let optionen = Speicher.optionen;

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
  vorschau();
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
  wendeOptionenAn();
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

// ── Optionen und Druck ───────────────────────────────────────────

function wendeOptionenAn() {
  document.body.classList.toggle('quer', optionen.quer);
  document.body.classList.toggle('gedreht', optionen.quer && SAFARI);
  $('#seitenformat').textContent = plan ? `@page{size:A4 ${optionen.quer && !SAFARI ? 'landscape' : 'portrait'};margin:0;}` : '';
  if (plan) { document.querySelectorAll('.page textarea').forEach(wachse); seitenBauen(); }
}
function setzeOption(k, wert) {
  optionen[k] = wert;
  // Überschrift und Ort stehen im Menü und auf dem Blatt: beide Stellen gleich halten.
  document.querySelectorAll(`[data-option="${k}"]`).forEach(e => {
    if (!('value' in e)) e.textContent = wert;
    else if (e.value !== wert) e.value = wert;
    if (e.classList.contains('ort')) e.size = Math.max(wert.length, 3);
  });
  try { Speicher.optionen = optionen; } catch { toast('Der Browser konnte die Optionen nicht speichern.'); }
  if (k === 'ausgang' && plan) { zeigeTabelle(); zeigeAuswahl(); }
  wendeOptionenAn();
}

function optionsFeld(k, label, attr = {}) {
  const el = h('input', { type: 'text', value: optionen[k], 'aria-label': label, maxLength: 120, autocomplete: 'off',
    oninput: e => setzeOption(k, e.target.value), ...attr });
  el.dataset.option = k;
  return el;
}
function optionsText(k) {
  const el = h('span', { className: 'druck' }, optionen[k]);
  el.dataset.option = k;
  return el;
}

// Angekreuzte Angaben in einer Zeile, darunter der freie Text.
function fussText() {
  const angaben = { titel: optionen.titel, name: plan.f.name, klasse: plan.f.klasse && 'Klasse ' + plan.f.klasse.trim(), datum: plan.f.datumOben };
  return [FUSS_ANGABEN.filter(k => optionen.fussAngaben.includes(k)).map(k => angaben[k].trim()).filter(Boolean).join(' · '), optionen.fuss.trim()]
    .filter(Boolean).join('\n');
}

// Baut die Druckseiten neu und zeigt die Fußzeile der letzten Seite unten am Blatt.
function seitenBauen() {
  clearTimeout(vorschau.timer);
  if (!plan) return $('#druck').replaceChildren();
  baueSeiten($('.page .inhalt'), $('#druck'), { seiten: optionen.seiten, fuss: fussText() });
  $('.page > .fuss')?.remove();
  const fuss = $('#druck .rand:last-child .fuss');
  if (fuss) $('.page').append(fuss.cloneNode(true));
}
function vorschau() {
  clearTimeout(vorschau.timer);
  vorschau.timer = setTimeout(seitenBauen, 250);
}

function optionenMenue() {
  const format = [['▯ Hochformat', false], ['▭ Querformat', true]].map(([txt, quer]) =>
    h('button', { type: 'button', 'aria-pressed': String(optionen.quer === quer), onclick: () => {
      setzeOption('quer', quer);
      format.forEach((b, i) => b.setAttribute('aria-pressed', String(!!i === quer)));
    } }, txt));
  const panel = h('div', { id: 'optionen', hidden: true },
    h('label', { className: 'opt-titel', htmlFor: 'opt-titel' }, 'Überschrift'),
    optionsFeld('titel', 'Überschrift', { id: 'opt-titel' }),
    h('label', { className: 'opt-titel', htmlFor: 'opt-ort' }, 'Ort bei der Unterschrift'),
    optionsFeld('ort', 'Ort bei der Unterschrift', { id: 'opt-ort' }),
    h('div', { className: 'opt-titel' }, 'Ausrichtung'),
    h('div', { className: 'opt-format', role: 'group', 'aria-label': 'Ausrichtung' }, format),
    SAFARI && h('p', {}, 'Safari druckt das Querformat gedreht auf Hochformat-Seiten. Im Druckdialog nichts umstellen.'),
    h('label', { className: 'opt-haken' },
      h('input', { type: 'checkbox', checked: optionen.ausgang, onchange: e => setzeOption('ausgang', e.target.checked) }), 'Spalte „Ausgangslage“'),
    h('label', { className: 'opt-haken' },
      h('input', { type: 'checkbox', checked: optionen.seiten, onchange: e => setzeOption('seiten', e.target.checked) }), 'Seitenzahlen anzeigen'),
    h('div', { className: 'opt-titel' }, 'Fußzeile'),
    h('div', { className: 'opt-angaben', role: 'group', 'aria-label': 'Angaben in der Fußzeile' },
      [['titel', 'Überschrift'], ['name', 'Name'], ['klasse', 'Klasse'], ['datum', 'Datum']].map(([k, txt]) => h('label', {},
        h('input', { type: 'checkbox', checked: optionen.fussAngaben.includes(k), onchange: e =>
          setzeOption('fussAngaben', FUSS_ANGABEN.filter(x => (x === k ? e.target.checked : optionen.fussAngaben.includes(x)))) }), txt))),
    h('textarea', { id: 'opt-fuss', rows: 2, maxLength: 300, value: optionen.fuss, placeholder: 'Eigener Text', 'aria-label': 'Eigener Text in der Fußzeile',
      oninput: e => setzeOption('fuss', e.target.value) }),
    h('p', {}, 'Die Optionen gelten für alle Pläne.'));
  const auf = knopf('⚙ Optionen', () => {
    panel.hidden = !panel.hidden;
    auf.setAttribute('aria-expanded', String(!panel.hidden));
  }, { className: 'tbtn p', 'aria-expanded': 'false', 'aria-controls': 'optionen' });
  return h('div', { className: 'opt' }, auf, panel);
}
function schliesseOptionen() {
  const p = $('#optionen');
  if (!p || p.hidden) return;
  p.hidden = true;
  p.previousElementSibling.setAttribute('aria-expanded', 'false');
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
    knopf('💾 Alle sichern', alleSichern, { title: 'Alle Pläne in eine Datei sichern' }),
    optionenMenue());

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
    knopf('🖨 Drucken / PDF', () => window.print(), { className: 'tbtn p', title: 'Im Druckdialog „Kopf- und Fußzeilen“ ausschalten' }),
    optionenMenue());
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

// ── Blatt (Mitte), Vorlage für die Druckseiten ─────────────────────────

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
  const ortKopie = optionsText('ort');
  ortKopie.classList.add('ort');
  return h('div', { className: 'page' }, h('div', { className: 'inhalt' },
    h('h1', {}, optionsFeld('titel', 'Überschrift, gilt für alle Pläne', { title: 'Gilt für alle Pläne', placeholder: 'Überschrift' }), optionsText('titel')),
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
      h('div', { className: 'sig-date' }, 
        optionsFeld('ort', 'Ort, gilt für alle Pläne', { className: 'ort', title: 'Gilt für alle Pläne', placeholder: 'Ort', size: Math.max(optionen.ort.length, 3) }), ortKopie,
        h('label', { htmlFor: 'f_datum' }, ', den '), ...feld('datum', '', 'Datum der Unterschrift')),
      h('div', { className: 'sig-lines' },
        h('div', {}, 'Förderschullehrer / Klassenlehrer'),
        h('div', {}, 'Erziehungsberechtigte')))));
}

// Freitext je Bereich, auf dem Blatt und rechts im Panel. Beide Felder bleiben gleich.
function ausgangFeld(b, aufBlatt) {
  const kopie = aufBlatt && h('div', { className: 'druck ausgang-druck' }, plan.a[b.id]);
  const ta = h('textarea', { id: (aufBlatt ? 'ab_' : 'ap_') + b.id, rows: 2, value: plan.a[b.id], placeholder: 'Ausgangslage …', 'aria-label': 'Ausgangslage ' + b.name,
    onclick: e => e.stopPropagation(),      // sonst zeichnet die Zeile neu und der Cursor ist weg
    oninput: () => {
      plan.a[b.id] = ta.value;
      wachse(ta);
      if (aufBlatt) {
        kopie.textContent = ta.value;
        const p = document.getElementById('ap_' + b.id);
        if (p) { p.value = ta.value; wachse(p); }
        geaendert();
      } else nachAuswahl(false);
    } });
  return [ta, kopie].filter(Boolean);
}

function zeigeTabelle() {
  const mitAusgang = optionen.ausgang;
  const zeilen = BEREICHE.map(b => {
    const ziele = aktiveZiele(plan, b.id);
    if (!ziele.length && !(mitAusgang && plan.a[b.id].trim())) return null;
    const gruppen = b.gruppen.map(g => [g.label, ziele.filter(e => e.g === g.label)]).filter(([, z]) => z.length);
    const massn = e => [...e.m, ...e.me.filter(t => t.trim())];
    return h('tr', { className: b.id === bereich ? 'an' : '', onclick: () => waehle(b.id) },
      h('td', {}, h('button', { type: 'button', className: 'bereich-btn' }, b.name),
        h('div', { className: 'chips' }, gruppen.map(([g]) => h('span', { className: 'chip' }, g)))),
      mitAusgang && h('td', {}, ausgangFeld(b, true)),
      h('td', {}, gruppen.map(([g, z]) => [h('div', { className: 'grp-hdr' }, g),
        z.filter(e => e.z.trim()).map(e => h('div', { className: 'p-ziel' }, e.z))]).flat(2)),
      h('td', {}, gruppen.map(([g, z]) => {
        const mit = z.filter(e => massn(e).length);
        return mit.length ? [h('div', { className: 'grp-hdr' }, g),
          ...mit.flatMap(e => [e.z.trim() && h('div', { className: 'p-zu' }, '→ ' + e.z), ...massn(e).map(t => h('div', { className: 'p-massn' }, t))])] : [];
      }).flat()));
  }).filter(Boolean);
  $('#tabelle').replaceChildren(zeilen.length
    ? h('table', { className: 'fp-table' + (mitAusgang ? ' mit-ausgang' : '') },
      h('thead', {}, h('tr', {}, h('th', {}, 'Lern-/', h('br'), 'Entwicklungs\u00adbereich'), mitAusgang && h('th', {}, 'Ausgangslage'), h('th', {}, 'Ziel'), h('th', {}, 'Maßnahmen'))),
      h('tbody', {}, zeilen))
    : h('div', { className: 'page-hint' }, 'Links einen Bereich wählen und rechts Ziele ankreuzen.'));
  document.querySelectorAll('#tabelle textarea').forEach(wachse);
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
  p.replaceChildren(h('h2', {}, b.name), h('div', { className: 'pi' },
    optionen.ausgang && h('div', { className: 'ausgang' }, h('label', { htmlFor: 'ap_' + b.id }, 'Ausgangslage'), ausgangFeld(b, false)) || '',
    ...b.gruppen.map((g, gi) => {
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
  document.querySelectorAll('.ausgang textarea').forEach(wachse);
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
window.addEventListener('beforeprint', seitenBauen);
document.addEventListener('pointerdown', e => { if (!e.target.closest('.opt')) schliesseOptionen(); });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || !$('#optionen') || $('#optionen').hidden) return;
  schliesseOptionen(); $('.opt > button').focus();
});
// Änderungen aus einem anderen Tab übernehmen, damit sich die Tabs nicht überschreiben.
window.addEventListener('storage', e => {
  if (e.key === 'foerderplan:optionen') { optionen = Speicher.optionen; route(); return; }
  if (!plan) { if (!e.key || e.key.startsWith('foerderplan:')) zeigeUebersicht(); return; }
  if (e.key !== Speicher.PRE + plan.id) return;
  clearTimeout(speicherTimer); speicherTimer = null;
  route();
});
// Bittet den Browser, die Daten nicht von sich aus zu löschen.
navigator.storage?.persist?.();
route();
