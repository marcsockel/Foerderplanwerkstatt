// Druckansicht: teilt das Blatt in A4-Seiten mit Fußzeile und Seitenzahl auf.
//
// Die App bricht selbst um, weil Safari weder Seitenzahlen per CSS (@page-Randboxen)
// noch das automatische Querformat unterstützt. So sieht der Druck überall gleich aus.

// Safari ignoriert `@page{size:landscape}`. Dort wird das Querformat wie in der
// Blattwerkstatt um 90° gedreht auf Hochformat-Seiten gedruckt.
const SAFARI = /AppleWebKit/i.test(navigator.userAgent) && !/Chrome|Chromium|CriOS|Edg\//i.test(navigator.userAgent);

function fusszeile(opt) {
  if (!opt.seiten && !opt.fuss.trim()) return null;
  return h('div', { className: 'fuss' },
    h('div', { className: 'fuss-text' }, opt.fuss.trim()),
    opt.seiten && h('div', { className: 'seite' }, 'Seite 99 von 99'));   // Platzhalter zum Messen
}

// Füllt `ziel` mit fertigen Seiten und gibt ihre Anzahl zurück.
function baueSeiten(quelle, ziel, opt) {
  quelle = quelle.cloneNode(true);
  quelle.querySelectorAll('input,textarea,.page-hint').forEach(e => e.remove());
  quelle.querySelectorAll('[id]').forEach(e => { if (e.id !== 'tabelle') e.removeAttribute('id'); });
  // Ausgangslage zeilenweise, damit längere Texte zwischen zwei Seiten umbrechen können.
  quelle.querySelectorAll('.ausgang-druck').forEach(e => e.replaceWith(...(e.textContent.trim()
    ? e.textContent.trimEnd().split('\n').map(t => h('div', { className: 'ausgang-zeile' }, t)) : [])));
  ziel.replaceChildren();

  let inhalt;
  const neueSeite = () => {
    inhalt = h('div', { className: 'inhalt' });
    ziel.append(h('div', { className: 'rand' }, h('div', { className: 'bogen' }, inhalt, fusszeile(opt) || '')));
  };
  const passt = () => !inhalt.lastElementChild
    || inhalt.lastElementChild.getBoundingClientRect().bottom <= inhalt.getBoundingClientRect().bottom;

  // Kürzt den Text in `el`, bis er passt, und gibt den Rest zurück.
  const teile = (el, voll = el.textContent) => {
    const stuecke = voll.match(/\s*\S{1,40}/g) || [];
    let von = 1, bis = stuecke.length;
    while (von < bis) {
      const mitte = Math.ceil((von + bis) / 2);
      el.textContent = stuecke.slice(0, mitte).join('');
      if (passt()) von = mitte; else bis = mitte - 1;
    }
    el.textContent = stuecke.slice(0, von).join('');
    return stuecke.slice(von).join('').replace(/^\s+/, '');
  };

  const setzeBlock = el => {
    inhalt.append(el);
    if (!passt() && inhalt.children.length > 1) { neueSeite(); inhalt.append(el); }
  };

  const setzeTabelle = tabelle => {
    let koerper;
    const neueTabelle = () => {
      koerper = h('tbody');
      inhalt.append(h('table', { className: tabelle.className }, tabelle.tHead.cloneNode(true), koerper));
    };
    const weiter = () => {
      if (!koerper.children.length) koerper.parentElement.remove();
      neueSeite(); neueTabelle();
    };
    neueTabelle();
    for (const zeile of [...tabelle.tBodies[0].rows]) {
      // Je Zelle Häppchen, die zusammenbleiben: Überschriften stehen nie allein am Seitenende.
      const rest = [...zeile.cells].map(zelle => {
        const gruppen = [];
        let offen = [];
        for (const el of [...zelle.children]) {
          offen.push(el);
          if (!el.matches('.grp-hdr,.p-zu')) { gruppen.push(offen); offen = []; }
        }
        if (offen.length) gruppen.push(offen);
        return gruppen;
      });
      while (rest.some(r => r.length)) {
        const tr = h('tr', {}, rest.map(() => h('td')));
        koerper.append(tr);
        const gesetzt = rest.map((gruppen, i) => {
          let n = 0;
          while (n < gruppen.length) {
            tr.cells[i].append(...gruppen[n]);
            if (!passt()) { gruppen[n].forEach(el => el.remove()); break; }
            n++;
          }
          return n;
        });
        const leer = rest.findIndex((r, i) => r.length && !gesetzt[i]);
        const frischeSeite = koerper.children.length === 1 && inhalt.children.length === 1;
        if (leer >= 0 && !frischeSeite) { tr.remove(); weiter(); continue; }
        if (leer >= 0) {
          // Ein einzelner Eintrag ist länger als eine ganze Seite: im Text trennen.
          const gruppe = rest[leer][0];
          while (gruppe.length) {
            const el = gruppe[0];
            tr.cells[leer].append(el);
            if (passt()) { gruppe.shift(); continue; }
            if (tr.cells[leer].children.length > 1) { el.remove(); break; }
            const uebrig = teile(el);
            gruppe.shift();
            if (uebrig) { const r = el.cloneNode(); r.textContent = uebrig; gruppe.unshift(r); }
            break;
          }
          if (!gruppe.length) rest[leer].shift();
        }
        rest.forEach((r, i) => r.splice(0, gesetzt[i]));
        if (rest.some(r => r.length)) weiter();
      }
    }
  };

  const setzeEvaluation = kasten => {
    let txt = kasten.querySelector('.eval-druck').textContent;
    do {
      const k = kasten.cloneNode(true), feld = k.querySelector('.eval-druck');
      feld.textContent = '';
      setzeBlock(k);
      feld.textContent = txt;
      txt = passt() ? '' : teile(feld, txt);
      if (txt) neueSeite();
    } while (txt);
  };

  neueSeite();
  for (const el of [...quelle.children]) {
    if (el.id === 'tabelle') { if (el.querySelector('table')) setzeTabelle(el.querySelector('table')); }
    else if (el.matches('.eval')) setzeEvaluation(el);
    else setzeBlock(el);
  }
  const nummern = ziel.querySelectorAll('.seite');
  nummern.forEach((s, i) => { s.textContent = `Seite ${i + 1} von ${nummern.length}`; });
  return ziel.children.length;
}
