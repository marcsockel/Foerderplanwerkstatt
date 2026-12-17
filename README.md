# Förderplanwerkstatt

Web-App zum Schreiben, Verwalten und Drucken von Förderplänen. Läuft komplett im
Browser, ohne Server und ohne Installation: `index.html` öffnen genügt.

## Aufbau

| Datei | Inhalt |
|---|---|
| `js/bibliothek.js` | Alle Bereiche, Ziele und Maßnahmen |
| `js/modell.js` | Plan-Format, Speichern, Laden alter JSON-Dateien |
| `js/app.js` | Oberfläche; Überschrift und Ort ändert man unter „Optionen“ |
| `js/druck.js` | Aufteilung in A4-Seiten, Fußzeile, Seitenzahlen |
| `style.css` | Design und Druckansicht |
| `test/modell.test.js` | Tests, Aufruf: `node --test` |

## Daten

Die Pläne liegen im Speicher des Browsers (localStorage) und werden nirgendwohin
übertragen. Jeder Browser und jede Adresse hat einen eigenen Speicher. Werden die
Browserdaten gelöscht, sind die Pläne weg, deshalb regelmäßig „Alle sichern“
benutzen. Schülerdaten gehören nicht ins Repo; `.gitignore` schließt `*.json` aus.

JSON-Dateien der früheren Einzel-HTML lassen sich über „Datei laden“ übernehmen,
auch mehrere auf einmal. Das geht, solange Anzahl und Reihenfolge der Einträge in
`bibliothek.js` unverändert sind. Neue Dateien haben diese Einschränkung nicht.
