// Masterbibliothek: 14 Bereiche mit Zielen und Maßnahmen.
// Texte können hier direkt geändert oder ergänzt werden.
const BEREICHE = [
  { id: 'lern__und_arbeitsverhalten', name: "Lern- und Arbeitsverhalten",
    gruppen: [
      { label: "Arbeitstempo, Antrieb, Motivation", items: [
        { ziel: "beginnt Aufgaben zeitnah nach Arbeitsauftrag", massnahmen: ["Timer mit sichtbarer Restzeit einsetzen", "Startsignal vereinbaren", "Ziel vor Arbeitsbeginn kurz besprechen"] },
        { ziel: "arbeitet über vereinbarte Zeitspannen konzentriert", massnahmen: ["Arbeitsphasen visualisieren", "Aufgaben in Teilabschnitte gliedern", "Zwischenfeedback geben"] },
        { ziel: "zeigt zunehmende aktive Mitarbeit", massnahmen: ["Beteiligungsanlässe gezielt schaffen", "Wahlmöglichkeiten anbieten", "positives Arbeitsverhalten verstärken"] },
      ]},
      { label: "Konzentration / Aufmerksamkeit", items: [
        { ziel: "richtet Aufmerksamkeit über kurze Arbeitsphasen auf die Aufgabe", massnahmen: ["reizreduzierten Arbeitsplatz bereitstellen", "klare Arbeitsphasen strukturieren", "Selbstkontrollkarte einsetzen"] },
        { ziel: "arbeitet zunehmend störungsarm", massnahmen: ["Sitzplatz gezielt wählen", "Ablenkungsquellen reduzieren", "visuelle Arbeitspläne nutzen"] },
        { ziel: "hält vereinbarte Arbeitszeiten ein", massnahmen: ["Timer einsetzen", "Zeitziele vereinbaren", "Fortschritt sichtbar machen"] },
      ]},
      { label: "Hausaufgaben", items: [
        { ziel: "notiert Hausaufgaben zuverlässig", massnahmen: ["Hausaufgabenheft strukturiert führen", "Einträge gemeinsam kontrollieren", "visuelle Erinnerungshilfe einsetzen"] },
        { ziel: "beginnt Hausaufgaben selbstständig", massnahmen: ["feste Hausaufgabenroutine einführen", "Startsignal vereinbaren", "Arbeitsplatz zu Hause strukturieren"] },
        { ziel: "erledigt Hausaufgaben zunehmend vollständig", massnahmen: ["Aufgabenmenge anpassen", "Rückmeldungssystem nutzen", "Kontrollpartner einbeziehen"] },
      ]},
      { label: "Belastbarkeit / Ausdauer", items: [
        { ziel: "arbeitet trotz Schwierigkeiten an Aufgaben weiter", massnahmen: ["Zwischenziele vereinbaren", "Teilaufgaben strukturieren", "ermutigendes Feedback geben"] },
        { ziel: "beendet begonnene Aufgaben zunehmend selbstständig", massnahmen: ["Abschlussroutine einführen", "Checkliste einsetzen", "Ergebnis markieren lassen"] },
        { ziel: "hält vereinbarte Arbeitsphasen verlässlich durch", massnahmen: ["Arbeitsdauer schrittweise steigern", "Bewegungspausen planen", "Verstärkersystem einsetzen"] },
      ]},
      { label: "Umgang mit Materialien", items: [
        { ziel: "findet benötigte Materialien selbstständig", massnahmen: ["Ablageorte markieren", "Materialplan einsetzen", "Materialroutine trainieren"] },
        { ziel: "nutzt Materialien sachgerecht", massnahmen: ["Umgang mit Materialien modellieren", "Materialregeln visualisieren", "Partnerkontrolle einsetzen"] },
        { ziel: "räumt Materialien zuverlässig auf", massnahmen: ["Aufräumritual einführen", "Checkliste nutzen", "Aufräumzeit ankündigen"] },
      ]},
      { label: "Selbstständigkeit", items: [
        { ziel: "beginnt Aufgaben ohne zusätzliche Aufforderung", massnahmen: ["feste Start-Routine etablieren", "Zielkarte einsetzen", "Arbeitsplan bereitstellen"] },
        { ziel: "arbeitet phasenweise eigenständig", massnahmen: ["Hilfekarten einsetzen", "Zwischenkontrollen reduzieren", "Arbeitsphasen verlängern"] },
        { ziel: "überprüft Arbeitsergebnisse selbstständig", massnahmen: ["Kontrollcheckliste einsetzen", "Vergleichsbeispiele anbieten", "Reflexionsfragen nutzen"] },
      ]},
      { label: "Selbstorganisation", items: [
        { ziel: "strukturiert Materialien eigenständig", massnahmen: ["farbcodierte Ablage einführen", "Materialbox nutzen", "Checkliste einsetzen"] },
        { ziel: "orientiert sich an Arbeitsplänen", massnahmen: ["Wochenplan einsetzen", "Tagesplan visualisieren", "Schrittfolgeplan nutzen"] },
        { ziel: "plant Arbeitsschritte mit Unterstützung", massnahmen: ["Arbeitsschritte visualisieren", "Zwischenziele definieren", "Reihenfolge gemeinsam festlegen"] },
      ]},
      { label: "Aufgabenbeginn", items: [
        { ziel: "beginnt Aufgaben nach kurzer Erinnerung", massnahmen: ["Erinnerungssignal vereinbaren", "Blickkontakt einsetzen", "Startzeit ankündigen"] },
        { ziel: "beginnt Aufgaben innerhalb vereinbarter Zeit", massnahmen: ["Timer einsetzen", "Zielvereinbarung treffen", "Fortschrittsanzeige nutzen"] },
        { ziel: "beginnt Aufgaben selbstständig", massnahmen: ["feste Start-Routine etablieren", "Arbeitsplan nutzen", "Selbstkontrollkarte einsetzen"] },
      ]},
      { label: "Aufgabenabschluss", items: [
        { ziel: "beendet Aufgaben vollständig", massnahmen: ["Abschlusscheckliste einsetzen", "Zeitpuffer ankündigen", "Ergebnis markieren lassen"] },
        { ziel: "überprüft Ergebnisse mithilfe von Checklisten", massnahmen: ["Kontrollstrategie einführen", "Vergleichsbeispiele nutzen", "Partnerkontrolle einsetzen"] },
        { ziel: "meldet Arbeitsergebnisse zurück", massnahmen: ["Rückmeldesignal vereinbaren", "Präsentationsritual einführen", "Ergebnis sichtbar dokumentieren"] },
      ]},
      { label: "Arbeitsplanung", items: [
        { ziel: "plant Arbeitsschritte mit Unterstützung", massnahmen: ["Schrittfolgen visualisieren", "Arbeitsplan am Platz bereitstellen", "Zwischenziele festlegen"] },
        { ziel: "nutzt strukturierte Arbeitspläne", massnahmen: ["Tagesplan einsetzen", "Arbeitsaufträge in Teilschritte gliedern", "Bearbeitungsreihenfolge markieren"] },
        { ziel: "plant Aufgaben zunehmend selbstständig", massnahmen: ["Planungsgespräche führen", "Prioritäten gemeinsam festlegen", "Ergebnisse rückblickend reflektieren"] },
      ]},
      { label: "Nutzung von Hilfen", items: [
        { ziel: "nimmt angebotene Hilfen an", massnahmen: ["Hilfen transparent ankündigen", "positive Erfahrungen mit Hilfen ermöglichen", "Unterstützung kleinschrittig anbieten"] },
        { ziel: "nutzt Hilfekarten selbstständig", massnahmen: ["Hilfekarten einführen", "Anwendung modellieren", "Einsatz im Unterricht regelmäßig üben"] },
        { ziel: "fordert Unterstützung gezielt ein", massnahmen: ["Hilfesignal vereinbaren", "feste Rückmeldezeiten einführen", "Satzstarter für Hilfebedarf bereitstellen"] },
      ]},
      { label: "Arbeitsstrategien", items: [
        { ziel: "nutzt bekannte Lösungsstrategien", massnahmen: ["Strategiekarten einsetzen", "Strategien sichtbar im Klassenraum aufhängen", "Modellierung durch Lehrkraft"] },
        { ziel: "wendet Strategien zunehmend selbstständig an", massnahmen: ["Strategiewahl gemeinsam reflektieren", "Übungsphasen strukturieren", "Selbstkontrollfragen einführen"] },
        { ziel: "reflektiert eigene Lösungswege", massnahmen: ["Lösungswege verbalisieren lassen", "Vergleich verschiedener Strategien ermöglichen", "Reflexionsgespräche führen"] },
      ]},
    ]
  },
  { id: 'kognition_denken', name: "Kognition / Denken",
    gruppen: [
      { label: "Aufgabenverständnis", items: [
        { ziel: "versteht Arbeitsaufträge mit Unterstützung", massnahmen: ["Beispielaufgaben zeigen", "Schlüsselbegriffe markieren", "Arbeitsauftrag visualisieren"] },
        { ziel: "erschließt Aufgaben mithilfe visueller Hinweise", massnahmen: ["Bildkarten einsetzen", "Schrittfolgeplan nutzen", "Farbcodierung einsetzen"] },
        { ziel: "setzt Arbeitsaufträge selbstständig um", massnahmen: ["Kontrollfragen stellen", "Arbeitsauftrag zusammenfassen lassen", "Selbstkontrollstrategien trainieren"] },
      ]},
      { label: "Gedächtnis", items: [
        { ziel: "merkt sich kurze Arbeitsaufträge", massnahmen: ["Arbeitsaufträge nachsprechen lassen", "Schlüsselwörter markieren", "Wiederholungsstrategien nutzen"] },
        { ziel: "nutzt Gedächtnisstrategien", massnahmen: ["Merkhilfen trainieren", "Visualisierungen einsetzen", "Strukturkarten verwenden"] },
        { ziel: "ruft Inhalte zunehmend selbstständig ab", massnahmen: ["Wiederholungsphasen einbauen", "Abrufübungen durchführen", "Lernstrategien reflektieren"] },
      ]},
      { label: "Transferfähigkeit", items: [
        { ziel: "überträgt bekannte Strategien auf neue Aufgaben", massnahmen: ["Vergleichsaufgaben einsetzen", "Strategien benennen lassen", "Lösungswege übertragen lassen"] },
        { ziel: "erkennt Gemeinsamkeiten zwischen Aufgaben", massnahmen: ["Aufgaben vergleichen lassen", "Gemeinsamkeiten markieren", "Strukturhilfen nutzen"] },
        { ziel: "nutzt Lösungswege flexibel", massnahmen: ["alternative Lösungswege zulassen", "Strategien reflektieren", "offene Aufgaben einsetzen"] },
      ]},
      { label: "Kreativität", items: [
        { ziel: "entwickelt eigene Lösungswege", massnahmen: ["offene Aufgabenformate anbieten", "Wahlmöglichkeiten einbauen", "eigene Ideen ausdrücklich würdigen"] },
        { ziel: "bringt eigene Ideen in Lernprozesse ein", massnahmen: ["Ideensammlungen zulassen", "Gesprächsanlässe schaffen", "kreative Lösungsansätze sichtbar machen"] },
        { ziel: "gestaltet Ergebnisse eigenständig", massnahmen: ["verschiedene Darstellungsformen erlauben", "Materialvielfalt anbieten", "Präsentationsmöglichkeiten schaffen"] },
      ]},
      { label: "logisches Denken", items: [
        { ziel: "erkennt Zusammenhänge", massnahmen: ["Sortieraufgaben einsetzen", "Beziehungen verbalisieren lassen", "Muster sichtbar machen"] },
        { ziel: "bildet sinnvolle Reihenfolgen", massnahmen: ["Reihenfolgekarten einsetzen", "Abläufe ordnen lassen", "Schrittfolgen visualisieren"] },
        { ziel: "nutzt logische Schlussfolgerungen", massnahmen: ["Denkwege besprechen", "Wenn-dann-Aufgaben einsetzen", "Begründungen einfordern"] },
      ]},
      { label: "Problemlösestrategien", items: [
        { ziel: "nutzt bekannte Strategien zur Problemlösung", massnahmen: ["Strategiekarten einsetzen", "Strategien wiederholt benennen", "Modellierung durch Lehrkraft"] },
        { ziel: "probiert alternative Lösungswege aus", massnahmen: ["offene Aufgaben anbieten", "verschiedene Wege vergleichen", "ermutigende Rückmeldung geben"] },
        { ziel: "reflektiert Lösungsprozesse", massnahmen: ["Reflexionsgespräche führen", "Lösungsweg dokumentieren lassen", "Leitfragen bereitstellen"] },
      ]},
      { label: "Strukturieren von Informationen", items: [
        { ziel: "ordnet Informationen nach vorgegebenen Kriterien", massnahmen: ["Sortierhilfen einsetzen", "Kategorien vorgeben", "visuelle Übersichten nutzen"] },
        { ziel: "erkennt wichtige Informationen", massnahmen: ["Schlüsselstellen markieren", "Leitfragen einsetzen", "Farbcodierung nutzen"] },
        { ziel: "fasst Informationen strukturiert zusammen", massnahmen: ["Satzstarter anbieten", "Strukturkarten verwenden", "Zusammenfassungen modellieren"] },
      ]},
      { label: "Kategorien bilden", items: [
        { ziel: "ordnet Inhalte passenden Kategorien zu", massnahmen: ["Sortieraufgaben durchführen", "Begriffe gemeinsam ordnen", "Kategorienspiele einsetzen"] },
        { ziel: "benennt Gemeinsamkeiten zwischen Begriffen", massnahmen: ["Vergleichsgespräche führen", "Bildkarten einsetzen", "Leitfragen verwenden"] },
        { ziel: "nutzt Kategorien zur Strukturierung von Lerninhalten", massnahmen: ["Lernplakate erstellen", "Cluster bilden", "Ordnungssysteme sichtbar machen"] },
      ]},
      { label: "Reihenfolgen erkennen", items: [
        { ziel: "ordnet Abläufe in die richtige Reihenfolge", massnahmen: ["Reihenfolgekarten einsetzen", "Abläufe legen lassen", "Schrittfolgen mit Symbolen markieren"] },
        { ziel: "erkennt zeitliche Abfolgen", massnahmen: ["Bildergeschichten nutzen", "Zeitbegriffe trainieren", "Tagesabläufe visualisieren"] },
        { ziel: "setzt Handlungsfolgen korrekt um", massnahmen: ["Handlungspläne bereitstellen", "Zwischenschritte markieren", "Abläufe gemeinsam reflektieren"] },
      ]},
      { label: "Ursache-Wirkung verstehen", items: [
        { ziel: "erkennt einfache Ursache-Wirkung-Zusammenhänge", massnahmen: ["Alltagsbeispiele besprechen", "Wenn-dann-Sätze einsetzen", "Bildkarten zuordnen lassen"] },
        { ziel: "beschreibt Folgen von Handlungen", massnahmen: ["Reflexionsgespräche führen", "Leitfragen bereitstellen", "Rollenspiele nutzen"] },
        { ziel: "überträgt Ursache-Wirkung auf eigene Situationen", massnahmen: ["Erfahrungen aufgreifen", "Handlungsalternativen besprechen", "Beispiele dokumentieren"] },
      ]},
    ]
  },
  { id: 'motorik', name: "Motorik",
    gruppen: [
      { label: "Grobmotorik", items: [
        { ziel: "führt Bewegungsabläufe sicherer aus", massnahmen: ["Bewegungsparcours durchführen", "Bewegungsabläufe vormachen", "regelmäßige Übungszeiten einplanen"] },
        { ziel: "verbessert Gleichgewicht und Körperspannung", massnahmen: ["Balancierübungen einsetzen", "Stabilisierungsübungen durchführen", "Bewegungsspiele nutzen"] },
        { ziel: "beteiligt sich aktiv an Bewegungsangeboten", massnahmen: ["niedrigschwellige Bewegungsangebote machen", "Erfolgserlebnisse schaffen", "positive Rückmeldung geben"] },
      ]},
      { label: "Feinmotorik", items: [
        { ziel: "nutzt Fingerbewegungen gezielter", massnahmen: ["Steck- und Fädelübungen einsetzen", "Knetübungen durchführen", "Greifübungen anbieten"] },
        { ziel: "verwendet Werkzeuge sicher", massnahmen: ["Schneiden und Kleben üben", "Werkzeugnutzung modellieren", "angepasste Materialien bereitstellen"] },
        { ziel: "arbeitet zunehmend präzise", massnahmen: ["feinmotorische Übungsformate integrieren", "kleinschrittige Aufgaben anbieten", "Arbeitsergebnisse gemeinsam würdigen"] },
      ]},
      { label: "Graphomotorik", items: [
        { ziel: "verbessert Stiftführung und Linienführung", massnahmen: ["Schwungübungen durchführen", "Linien nachspuren lassen", "angepasstes Schreibmaterial nutzen"] },
        { ziel: "schreibt lesbarer", massnahmen: ["Schreibraster einsetzen", "Modellschriften bereitstellen", "Schreibtempo reduzieren"] },
        { ziel: "schreibt ausdauernder", massnahmen: ["Schreibzeiten schrittweise verlängern", "Pausen einplanen", "Schreibanlässe motivierend gestalten"] },
      ]},
      { label: "Krafteinsatz", items: [
        { ziel: "dosiert Kraft beim Schreiben angemessener", massnahmen: ["Druckübungen durchführen", "geeignete Stifte nutzen", "Rückmeldung zum Krafteinsatz geben"] },
        { ziel: "passt Kraft bei Bewegungsaufgaben an", massnahmen: ["zielgerichtete Kraftspiele einsetzen", "Bewegungsintensität besprechen", "Handlungsmodelle vormachen"] },
        { ziel: "nutzt Werkzeuge mit angemessenem Druck", massnahmen: ["Werkzeuggebrauch anleiten", "Material mit unterschiedlichem Widerstand anbieten", "Handmotorik stärken"] },
      ]},
      { label: "Koordination", items: [
        { ziel: "koordiniert Bewegungsabläufe sicherer", massnahmen: ["Koordinationsspiele einsetzen", "Abläufe kleinschrittig üben", "rhythmische Bewegungsübungen nutzen"] },
        { ziel: "stimmt Bewegungen aufeinander ab", massnahmen: ["Bewegungsfolgen nachmachen lassen", "Partnerübungen einsetzen", "Hand-Fuß-Koordination trainieren"] },
        { ziel: "verbessert Gleichgewicht bei Bewegungsaufgaben", massnahmen: ["Balancierübungen durchführen", "Bewegungsstationen aufbauen", "Schwierigkeit schrittweise steigern"] },
      ]},
      { label: "motorische Unruhe", items: [
        { ziel: "hält Sitzphasen zunehmend ein", massnahmen: ["Bewegungspausen strukturieren", "Sitzkissen oder alternative Sitzmöglichkeiten nutzen", "Sitzzeiten schrittweise steigern"] },
        { ziel: "reduziert motorische Ablenkung im Unterricht", massnahmen: ["klare Bewegungsregeln vereinbaren", "Bewegungsaufträge integrieren", "unauffällige Bewegungsalternativen anbieten"] },
        { ziel: "nutzt Bewegungsangebote gezielt", massnahmen: ["geplante Bewegungszeiten visualisieren", "passende Bewegungsaufgaben anbieten", "Rückkehr in Arbeitsphasen ritualisieren"] },
      ]},
      { label: "Sitzhaltung / Körperspannung", items: [
        { ziel: "nimmt eine angemessene Sitzhaltung ein", massnahmen: ["ergonomischen Arbeitsplatz anpassen", "Sitzhaltung modellieren", "visuelle Erinnerung am Platz nutzen"] },
        { ziel: "hält Körperspannung bei Arbeitsphasen", massnahmen: ["kurze Haltungsübungen durchführen", "Bewegungspausen einsetzen", "Rückmeldung zur Körperhaltung geben"] },
        { ziel: "verbessert Haltung bei Schreibaufgaben", massnahmen: ["Schreibhaltung gezielt anleiten", "geeignete Sitzhöhe prüfen", "Arbeitsplatz regelmäßig kontrollieren"] },
      ]},
      { label: "Bewegungsplanung", items: [
        { ziel: "plant Bewegungsabläufe sicherer", massnahmen: ["Bewegungsabläufe vormachen", "Schrittfolgen besprechen", "Bewegung in Teilhandlungen zerlegen"] },
        { ziel: "setzt Bewegungsaufträge strukturiert um", massnahmen: ["klare Bewegungsanweisungen geben", "visuelle Hilfen einsetzen", "Abläufe wiederholen lassen"] },
        { ziel: "nutzt Bewegungsstrategien zunehmend selbstständig", massnahmen: ["Selbstbeobachtung anregen", "Rückmeldungen geben", "Übungsroutinen einführen"] },
      ]},
    ]
  },
  { id: 'wahrnehmung', name: "Wahrnehmung",
    gruppen: [
      { label: "visuelle Wahrnehmung", items: [
        { ziel: "erkennt visuelle Unterschiede sicherer", massnahmen: ["Suchaufgaben einsetzen", "Bildvergleiche durchführen", "Muster erkennen lassen"] },
        { ziel: "orientiert sich besser auf Arbeitsblättern", massnahmen: ["Markierungen einsetzen", "Farbcodierung nutzen", "Layout vereinfachen"] },
        { ziel: "verarbeitet visuelle Informationen strukturierter", massnahmen: ["Hervorhebungen nutzen", "Arbeitsbereiche markieren", "Schrittfolgen darstellen"] },
      ]},
      { label: "auditive Wahrnehmung", items: [
        { ziel: "folgt mündlichen Arbeitsaufträgen sicherer", massnahmen: ["Arbeitsaufträge gliedern", "Nachsprechen lassen", "Schlüsselbegriffe betonen"] },
        { ziel: "unterscheidet ähnlich klingende Laute", massnahmen: ["Lautübungen durchführen", "Minimalpaare trainieren", "Hörspiele einsetzen"] },
        { ziel: "merkt sich kurze Hörinformationen", massnahmen: ["Hörkettenübungen einsetzen", "Wiederholungsstrategien trainieren", "Merksignale einsetzen"] },
      ]},
      { label: "Raumwahrnehmung", items: [
        { ziel: "orientiert sich sicherer im Raum", massnahmen: ["Orientierungsspiele durchführen", "Bewegungsaufträge einsetzen", "Raumstruktur markieren"] },
        { ziel: "unterscheidet links und rechts zunehmend sicher", massnahmen: ["Körperübungen einsetzen", "Richtungsaufträge durchführen", "Symbolmarkierungen nutzen"] },
        { ziel: "nutzt räumliche Begriffe korrekt", massnahmen: ["Lagebegriffe trainieren", "Bildkarten einsetzen", "Handlungssprache begleiten"] },
      ]},
      { label: "Figur-Grund-Wahrnehmung", items: [
        { ziel: "erkennt relevante Informationen schneller", massnahmen: ["wichtige Informationen markieren", "reduzierte Arbeitsblätter einsetzen", "Suchaufgaben trainieren"] },
        { ziel: "filtert unwichtige Reize besser aus", massnahmen: ["Material übersichtlich strukturieren", "Ablenkungen minimieren", "visuelle Fokussierungshilfen einsetzen"] },
        { ziel: "arbeitet strukturierter auf Arbeitsblättern", massnahmen: ["Arbeitsbereiche abgrenzen", "Farbleitsystem nutzen", "Zeilenhilfen einsetzen"] },
      ]},
      { label: "Serialität", items: [
        { ziel: "erkennt Reihenfolgen sicher", massnahmen: ["Reihenfolgekarten einsetzen", "Musterfolgen ergänzen lassen", "Abläufe wiederholen"] },
        { ziel: "setzt Arbeitsschritte in richtiger Reihenfolge um", massnahmen: ["Schrittpläne visualisieren", "Arbeitsaufträge nummerieren", "Zwischenschritte abhaken lassen"] },
        { ziel: "verarbeitet Abläufe strukturierter", massnahmen: ["Ablaufgeschichten ordnen lassen", "Tagesabläufe besprechen", "Handlungsfolgen sichtbar machen"] },
      ]},
      { label: "visuelle Merkfähigkeit", items: [
        { ziel: "merkt sich visuelle Informationen länger", massnahmen: ["Merkspiele einsetzen", "Bildfolgen nachlegen lassen", "kurze Merkphasen trainieren"] },
        { ziel: "erkennt bekannte Muster wieder", massnahmen: ["Musteraufgaben wiederholen", "Vergleichsbilder einsetzen", "Wiedererkennungsübungen durchführen"] },
        { ziel: "nutzt visuelle Hilfen zunehmend selbstständig", massnahmen: ["Merkplakate bereitstellen", "Visualisierungen dauerhaft sichtbar machen", "Abruf über Bilder unterstützen"] },
      ]},
      { label: "auditive Merkfähigkeit", items: [
        { ziel: "merkt sich kurze mündliche Aufträge", massnahmen: ["Hörkettenübungen einsetzen", "Arbeitsaufträge wiederholen lassen", "Schlüsselwörter betonen"] },
        { ziel: "wiederholt Inhalte korrekt", massnahmen: ["Nachsprechübungen durchführen", "Hörabschnitte verkürzen", "Leitwörter vorgeben"] },
        { ziel: "verarbeitet Hörinformationen strukturierter", massnahmen: ["Hörinformationen gliedern", "visuelle Unterstützung ergänzen", "Wiederholungsstrategien einüben"] },
      ]},
    ]
  },
  { id: 'sozialverhalten', name: "Sozialverhalten",
    gruppen: [
      { label: "Regeleinhaltung", items: [
        { ziel: "hält vereinbarte Regeln zunehmend ein", massnahmen: ["Regeln visualisieren", "Regelgespräche führen", "positives Regelverhalten verstärken"] },
        { ziel: "orientiert sich an Klassenregeln", massnahmen: ["Regelplakat sichtbar machen", "Routinen einführen", "Regeln vor Situationen wiederholen"] },
        { ziel: "setzt Regeln selbstständig um", massnahmen: ["Selbstbeobachtung anregen", "Regelkarten nutzen", "Reflexionsgespräche führen"] },
      ]},
      { label: "Kooperation", items: [
        { ziel: "arbeitet mit Partnern zusammen", massnahmen: ["Partnerarbeit strukturieren", "Rollen vergeben", "kooperative Aufgaben einsetzen"] },
        { ziel: "beteiligt sich an Gruppenaufgaben", massnahmen: ["Gruppenregeln visualisieren", "Teilverantwortung übertragen", "Erfolg in der Gruppe sichtbar machen"] },
        { ziel: "übernimmt Aufgaben in Gruppenprozessen", massnahmen: ["klare Rollen vereinbaren", "Aufgaben verbal festhalten", "Gruppenarbeit nachbesprechen"] },
      ]},
      { label: "Konfliktfähigkeit", items: [
        { ziel: "reagiert angemessen in Konfliktsituationen", massnahmen: ["Konfliktsituationen nachbesprechen", "Handlungsalternativen aufzeigen", "deeskalierende Strategien trainieren"] },
        { ziel: "nutzt Gesprächsstrategien zur Konfliktlösung", massnahmen: ["Rollenspiele durchführen", "Gesprächsleitfäden einsetzen", "Ich-Botschaften üben"] },
        { ziel: "akzeptiert Lösungsvorschläge", massnahmen: ["Konfliktlösungen gemeinsam vereinbaren", "Schlichtungsgespräche begleiten", "positive Konfliktlösungen verstärken"] },
      ]},
      { label: "Kritikfähigkeit", items: [
        { ziel: "nimmt Rückmeldungen an", massnahmen: ["wertschätzende Feedbackrituale einführen", "Rückmeldungen konkret formulieren", "positive und konstruktive Hinweise verbinden"] },
        { ziel: "reflektiert eigenes Verhalten", massnahmen: ["Reflexionsgespräche führen", "Leitfragen bereitstellen", "Situationen gemeinsam auswerten"] },
        { ziel: "setzt Hinweise zunehmend um", massnahmen: ["konkrete Verhaltensziele vereinbaren", "Fortschritte sichtbar machen", "kurze Rückmeldeintervalle nutzen"] },
      ]},
      { label: "Kontaktaufnahme", items: [
        { ziel: "nimmt Kontakt zu Mitschülern auf", massnahmen: ["Partneraufgaben einsetzen", "strukturierte Kontaktanlässe schaffen", "soziale Rollen vergeben"] },
        { ziel: "beteiligt sich an Gesprächen", massnahmen: ["Gesprächsrituale einführen", "Satzstarter bereitstellen", "kleine Gesprächsgruppen nutzen"] },
        { ziel: "initiiert soziale Interaktionen", massnahmen: ["Rollenspiele durchführen", "Spielsituationen begleiten", "ermutigende Rückmeldung geben"] },
      ]},
      { label: "Gruppenfähigkeit", items: [
        { ziel: "arbeitet in Gruppen mit", massnahmen: ["Gruppenregeln visualisieren", "Gruppenrollen verteilen", "kurze Gruppenphasen trainieren"] },
        { ziel: "akzeptiert Gruppenregeln", massnahmen: ["Regeln vor Gruppenarbeit besprechen", "erwartetes Verhalten vormachen", "Regeltreue positiv verstärken"] },
        { ziel: "übernimmt Teilaufgaben in der Gruppe", massnahmen: ["klare Teilaufgaben zuteilen", "Aufgabenerfüllung rückmelden", "Gruppenerfolge sichtbar machen"] },
      ]},
      { label: "Perspektivübernahme", items: [
        { ziel: "erkennt Gefühle anderer", massnahmen: ["Gefühlskarten einsetzen", "Mimik und Gestik besprechen", "Situationen gemeinsam auswerten"] },
        { ziel: "berücksichtigt andere Sichtweisen", massnahmen: ["Perspektivwechselübungen einsetzen", "Rollenspiele durchführen", "Leitfragen nutzen"] },
        { ziel: "reagiert angemessen auf Mitmenschen", massnahmen: ["Verhaltensalternativen besprechen", "soziale Geschichten nutzen", "positive Beispiele hervorheben"] },
      ]},
      { label: "Gesprächsregeln einhalten", items: [
        { ziel: "hört anderen zu", massnahmen: ["Gesprächsregeln visualisieren", "Zuhörsignale vereinbaren", "Gesprächsrituale einführen"] },
        { ziel: "wartet auf eigene Gesprächsbeiträge", massnahmen: ["Redezeichen einsetzen", "Wartezeiten strukturieren", "Gesprächsabfolgen üben"] },
        { ziel: "beteiligt sich angemessen an Gesprächen", massnahmen: ["Satzstarter nutzen", "Gesprächsanlässe schaffen", "Beiträge wertschätzend rückmelden"] },
      ]},
      { label: "Hilfe anbieten / annehmen", items: [
        { ziel: "nimmt Hilfe von Mitschülern an", massnahmen: ["Partnerhilfen strukturieren", "Helfersystem einführen", "Hilfesituationen positiv rahmen"] },
        { ziel: "bietet Unterstützung an", massnahmen: ["kooperative Aufgaben einsetzen", "helfende Rollen vergeben", "prosoziales Verhalten verstärken"] },
        { ziel: "arbeitet unterstützend mit anderen zusammen", massnahmen: ["Partnerarbeit gezielt anleiten", "gemeinsame Ziele formulieren", "Zusammenarbeit reflektieren"] },
      ]},
    ]
  },
  { id: 'emotionalitaet', name: "Emotionalität",
    gruppen: [
      { label: "Selbstsicherheit / Selbstvertrauen", items: [
        { ziel: "beteiligt sich zunehmend aktiv am Unterricht", massnahmen: ["Erfolgserlebnisse ermöglichen", "positive Rückmeldungen geben", "überschaubare Beteiligungsanlässe schaffen"] },
        { ziel: "präsentiert Arbeitsergebnisse", massnahmen: ["kleine Präsentationsgelegenheiten schaffen", "Präsentationen vorbereiten", "ermutigende Rückmeldung geben"] },
        { ziel: "traut sich neue Aufgaben zu", massnahmen: ["Anforderungen kleinschrittig steigern", "Unterstützung transparent machen", "Mut und Anstrengung würdigen"] },
      ]},
      { label: "Belastbarkeit / Frustrationstoleranz", items: [
        { ziel: "arbeitet trotz Schwierigkeiten weiter", massnahmen: ["Zwischenziele setzen", "Verstärkersystem einsetzen", "ermutigende Rückmeldungen geben"] },
        { ziel: "akzeptiert Fehler als Lernchance", massnahmen: ["Fehlerkultur thematisieren", "Fehler gemeinsam besprechen", "Lösungsorientierung fördern"] },
        { ziel: "hält Anforderungen länger aus", massnahmen: ["Anforderungsdauer schrittweise steigern", "Pausen planen", "Bewältigungsstrategien trainieren"] },
      ]},
      { label: "Grundstimmung", items: [
        { ziel: "beteiligt sich regelmäßig am Unterricht", massnahmen: ["verlässliche Tagesstruktur bieten", "Rituale nutzen", "niedrigschwellige Beteiligung ermöglichen"] },
        { ziel: "zeigt stabile Mitarbeit im Schulalltag", massnahmen: ["klare Erwartungen formulieren", "positive Routinen aufbauen", "verlässliche Bezugspersonen einbeziehen"] },
        { ziel: "reagiert angemessen auf schulische Anforderungen", massnahmen: ["Anforderungen transparent machen", "Übergänge ankündigen", "Stressauslöser reduzieren"] },
      ]},
      { label: "Affektkontrolle / Selbststeuerung", items: [
        { ziel: "reagiert kontrollierter auf Belastungssituationen", massnahmen: ["Stopp-Strategie trainieren", "Rückzugsort vereinbaren", "Entlastungssignale einführen"] },
        { ziel: "nutzt vereinbarte Strategien zur Beruhigung", massnahmen: ["Emotionskarten einsetzen", "Atemstrategien üben", "Beruhigungsroutine einführen"] },
        { ziel: "reguliert Verhalten zunehmend selbstständig", massnahmen: ["Selbstbeobachtung anregen", "Reflexionsgespräche führen", "Strategien sichtbar machen"] },
      ]},
      { label: "Emotionale Ausdrucksmöglichkeiten", items: [
        { ziel: "benennt eigene Gefühle", massnahmen: ["Gefühlskarten einsetzen", "Gefühlssprache modellieren", "Gesprächsanlässe schaffen"] },
        { ziel: "beschreibt Belastungssituationen", massnahmen: ["Leitfragen bereitstellen", "Reflexionsgespräche führen", "Situationen gemeinsam auswerten"] },
        { ziel: "nutzt sprachliche Ausdrucksmöglichkeiten bei Gefühlen", massnahmen: ["Satzstarter anbieten", "Gefühlswortschatz erweitern", "Rollenspiele einsetzen"] },
      ]},
      { label: "Umgang mit Misserfolg", items: [
        { ziel: "bleibt bei Misserfolg handlungsfähig", massnahmen: ["Misserfolge nachbesprechen", "neue Lösungsversuche begleiten", "kleinschrittige Erfolgserlebnisse schaffen"] },
        { ziel: "nimmt Unterstützung nach Misserfolg an", massnahmen: ["Hilfen zeitnah anbieten", "ermutigende Rückmeldung geben", "neue Anläufe strukturieren"] },
        { ziel: "entwickelt Strategien im Umgang mit Rückschlägen", massnahmen: ["Bewältigungsstrategien sammeln", "Strategiekarten einsetzen", "Erfahrungen reflektieren"] },
      ]},
      { label: "Umgang mit Leistungsanforderungen", items: [
        { ziel: "nimmt Leistungsanforderungen ruhiger an", massnahmen: ["Anforderungen transparent machen", "Vorbereitung strukturieren", "Sicherheitsroutinen einführen"] },
        { ziel: "bearbeitet Leistungssituationen mit Unterstützung", massnahmen: ["Leistungsaufgaben in Schritte zerlegen", "Entlastungssignale vereinbaren", "Rückmeldung während der Bearbeitung geben"] },
        { ziel: "zeigt zunehmend Sicherheit in Leistungssituationen", massnahmen: ["Übungssituationen schaffen", "positive Erfahrungen dokumentieren", "Selbstvertrauen stärken"] },
      ]},
      { label: "Emotionsbenennung", items: [
        { ziel: "benennt grundlegende Gefühle", massnahmen: ["Gefühlskarten nutzen", "Gefühle im Alltag benennen", "Bildmaterial einsetzen"] },
        { ziel: "ordnet Gefühlen passende Situationen zu", massnahmen: ["Situationskarten besprechen", "Gespräche über Gefühle führen", "Rollenspiele nutzen"] },
        { ziel: "beschreibt eigene emotionale Zustände differenzierter", massnahmen: ["Gefühlswortschatz erweitern", "Satzstarter bereitstellen", "regelmäßige Reflexionsphasen nutzen"] },
      ]},
      { label: "Emotionsregulation", items: [
        { ziel: "erkennt frühe Anzeichen von Anspannung", massnahmen: ["Körpersignale thematisieren", "Selbstbeobachtungsbögen nutzen", "Warnsignale sichtbar machen"] },
        { ziel: "wendet Strategien zur Beruhigung an", massnahmen: ["Atemübungen durchführen", "Rückzugsstrategien vereinbaren", "Entspannungsroutinen einüben"] },
        { ziel: "kehrt nach Belastung in die Arbeit zurück", massnahmen: ["Rückkehrrituale einführen", "kurze Neustarts begleiten", "Fortschritt positiv verstärken"] },
      ]},
    ]
  },
  { id: 'sprache_kommunikation', name: "Sprache / Kommunikation",
    gruppen: [
      { label: "kommunikative Fähigkeiten", items: [
        { ziel: "beteiligt sich an Gesprächen", massnahmen: ["Partnergespräche strukturieren", "Gesprächsanlässe schaffen", "Satzstarter bereitstellen"] },
        { ziel: "reagiert auf Gesprächspartner", massnahmen: ["Gesprächsrituale einführen", "Blickkontakt anbahnen", "wechselseitige Gesprächsformen üben"] },
        { ziel: "formuliert eigene Beiträge", massnahmen: ["Redeanlässe schaffen", "Beiträge vorbereiten", "ermutigende Rückmeldungen geben"] },
      ]},
      { label: "sprachlicher Ausdruck", items: [
        { ziel: "formuliert vollständige Sätze", massnahmen: ["Satzstarter einsetzen", "Modellierung durch Lehrkraft", "Satzmuster regelmäßig üben"] },
        { ziel: "beschreibt Inhalte verständlich", massnahmen: ["Leitfragen nutzen", "Bildanlässe einsetzen", "mündliche Beiträge strukturieren"] },
        { ziel: "erweitert sprachliche Ausdrucksmöglichkeiten", massnahmen: ["Wortfelder erarbeiten", "Erzählhilfen einsetzen", "sprachliche Vorbilder nutzen"] },
      ]},
      { label: "Lautbildung", items: [
        { ziel: "bildet Laute korrekter", massnahmen: ["Lautübungen durchführen", "Spiegelarbeit einsetzen", "gezielte Artikulationsübungen nutzen"] },
        { ziel: "spricht verständlicher", massnahmen: ["langsames Nachsprechen üben", "deutliches Vormachen anbieten", "Hörkontrolle anregen"] },
        { ziel: "verbessert Artikulation in Alltagssituationen", massnahmen: ["Sprachübungen in Routinen integrieren", "Wiederholungsanlässe schaffen", "positive Rückmeldungen geben"] },
      ]},
      { label: "Wortschatz", items: [
        { ziel: "erweitert thematischen Wortschatz", massnahmen: ["Wortkarten einsetzen", "Themenwortschatz visualisieren", "Begriffe wiederholen lassen"] },
        { ziel: "nutzt neue Begriffe aktiv", massnahmen: ["Satzbildungsübungen durchführen", "Anwendungsanlässe schaffen", "Wortlisten bereitstellen"] },
        { ziel: "versteht neue Begriffe sicherer", massnahmen: ["Begriffe mit Bildern verknüpfen", "Bedeutungen besprechen", "Wiederholungsphasen einplanen"] },
      ]},
      { label: "Mimik / Gestik", items: [
        { ziel: "nutzt unterstützende Gestik", massnahmen: ["Gesten modellieren", "Rollenspiele durchführen", "nonverbale Signale bewusst einsetzen"] },
        { ziel: "erkennt mimische Signale anderer", massnahmen: ["Bildkarten zu Gefühlen nutzen", "Mimik besprechen", "Gesichtsausdrücke nachstellen"] },
        { ziel: "setzt nonverbale Ausdrucksmittel angemessen ein", massnahmen: ["Körpersprache thematisieren", "situative Übungen durchführen", "Rückmeldung zu nonverbaler Kommunikation geben"] },
      ]},
      { label: "Satzbau", items: [
        { ziel: "bildet einfache vollständige Sätze", massnahmen: ["Satzmuster anbieten", "Satzbaukarten einsetzen", "Modellsätze nachsprechen lassen"] },
        { ziel: "nutzt grammatische Strukturen sicherer", massnahmen: ["Satzteile ordnen lassen", "Lückensätze nutzen", "Fehler behutsam modellierend korrigieren"] },
        { ziel: "formuliert zunehmend zusammenhängende Aussagen", massnahmen: ["Erzählanlässe schaffen", "Bildfolgen beschreiben lassen", "Satzverknüpfungen üben"] },
      ]},
      { label: "Sprachverständnis", items: [
        { ziel: "versteht mündliche Arbeitsaufträge sicherer", massnahmen: ["Arbeitsaufträge gliedern", "wichtige Begriffe hervorheben", "Nachfragen ermöglichen"] },
        { ziel: "erfasst zentrale Inhalte von Gesprächen", massnahmen: ["Leitfragen einsetzen", "Gesprächsinhalte zusammenfassen", "visuelle Unterstützung geben"] },
        { ziel: "setzt sprachliche Informationen passend um", massnahmen: ["Arbeitsaufträge wiederholen lassen", "Handlung mit Sprache verknüpfen", "Verständnis gezielt überprüfen"] },
      ]},
      { label: "Erzählstruktur", items: [
        { ziel: "erzählt einfache Abläufe in sinnvoller Reihenfolge", massnahmen: ["Bildfolgen einsetzen", "Reihenfolge mit Symbolen markieren", "Satzstarter nutzen"] },
        { ziel: "berichtet Erlebnisse verständlich", massnahmen: ["Leitfragen stellen", "Erzählraster anbieten", "Erlebnisse gemeinsam strukturieren"] },
        { ziel: "gestaltet Erzählungen zusammenhängender", massnahmen: ["Erzählhilfen verwenden", "Übergangswörter einführen", "mündliche Beiträge nachbesprechen"] },
      ]},
      { label: "Gesprächsbeteiligung", items: [
        { ziel: "meldet sich in Gesprächssituationen", massnahmen: ["niedrigschwellige Gesprächsanlässe schaffen", "Meldesituationen vorbereiten", "ermutigendes Feedback geben"] },
        { ziel: "beteiligt sich mit eigenen Beiträgen", massnahmen: ["Satzstarter bereitstellen", "kleine Gesprächsgruppen nutzen", "Beiträge positiv verstärken"] },
        { ziel: "bleibt in Gesprächen beim Thema", massnahmen: ["Themenkarten einsetzen", "Leitfragen sichtbar machen", "Gespräche moderierend begleiten"] },
      ]},
    ]
  },
  { id: 'deutsch', name: "Deutsch",
    gruppen: [
      { label: "Lesen", items: [
        { ziel: "liest Wörter zunehmend sicher", massnahmen: ["Silben markieren", "regelmäßige Lesezeiten einplanen", "Lesetandems einsetzen"] },
        { ziel: "liest kurze Texte sinngestaltend", massnahmen: ["Vorlesen modellieren", "wiederholtes Lesen nutzen", "Lesestellen markieren"] },
        { ziel: "entnimmt gelesenen Texten Informationen", massnahmen: ["Leitfragen zum Text stellen", "Textstellen markieren lassen", "Inhalte gemeinsam zusammenfassen"] },
      ]},
      { label: "Schreiben", items: [
        { ziel: "schreibt Wörter und Sätze strukturierter", massnahmen: ["Schreibhilfen einsetzen", "Wortmaterial bereitstellen", "Satzgerüste nutzen"] },
        { ziel: "setzt Schreibaufträge zunehmend selbstständig um", massnahmen: ["Schreibaufträge visualisieren", "Beispieltexte anbieten", "Arbeitsschritte gliedern"] },
        { ziel: "überprüft eigene Schreibprodukte", massnahmen: ["Checklisten einsetzen", "Vergleichsbeispiele nutzen", "Partnerkontrolle anleiten"] },
      ]},
      { label: "Erzählen / Berichten", items: [
        { ziel: "erzählt Erlebnisse verständlich", massnahmen: ["Bildanlässe nutzen", "Leitfragen stellen", "Erzählraster anbieten"] },
        { ziel: "berichtet Inhalte in sinnvoller Reihenfolge", massnahmen: ["Reihenfolgekarten einsetzen", "Übergangswörter einführen", "Abläufe visualisieren"] },
        { ziel: "erweitert mündliche Beiträge", massnahmen: ["Satzstarter einsetzen", "Nachfragen stellen", "Beiträge wertschätzend aufgreifen"] },
      ]},
      { label: "Reflektieren", items: [
        { ziel: "äußert sich zu eigenen Arbeitsergebnissen", massnahmen: ["Reflexionsfragen bereitstellen", "Abschlussgespräche führen", "Beispiele vergleichen"] },
        { ziel: "benennt gelungene Arbeitsschritte", massnahmen: ["Erfolge sichtbar machen", "Leitfragen verwenden", "Rückmeldungen strukturieren"] },
        { ziel: "nimmt Rückmeldungen für weitere Arbeit auf", massnahmen: ["konkrete Hinweise geben", "nächste Schritte gemeinsam festlegen", "Fortschritte dokumentieren"] },
      ]},
      { label: "Phonologische Bewusstheit", items: [
        { ziel: "erkennt Reime und Silben sicherer", massnahmen: ["Reimspiele einsetzen", "Silben klatschen lassen", "Lautspiele durchführen"] },
        { ziel: "hört Anlaute und Endlaute heraus", massnahmen: ["Anlautbilder nutzen", "Lautanalyse trainieren", "Wörter laut segmentieren"] },
        { ziel: "zerlegt Wörter in lautliche Einheiten", massnahmen: ["Silbenbögen einsetzen", "Lautgebärden nutzen", "Hörübungen strukturieren"] },
      ]},
      { label: "Buchstabenkenntnis", items: [
        { ziel: "erkennt Buchstaben sicher", massnahmen: ["Buchstabenkarten einsetzen", "Buchstaben im Alltag suchen", "wiederholte Zuordnungsübungen durchführen"] },
        { ziel: "ordnet Buchstaben Lauten zu", massnahmen: ["Laut-Buchstaben-Zuordnungen üben", "Anlautbilder verwenden", "Lautgebärden einsetzen"] },
        { ziel: "nutzt Buchstaben beim Schreiben", massnahmen: ["Buchstabenvorlagen bereitstellen", "Schreibübungen strukturieren", "Modellwörter nutzen"] },
      ]},
      { label: "Leseflüssigkeit", items: [
        { ziel: "liest kurze Texte flüssiger", massnahmen: ["wiederholtes Lesen einsetzen", "Lesetandems nutzen", "Lesetempo kleinschrittig steigern"] },
        { ziel: "liest mit angemessener Wortgenauigkeit", massnahmen: ["Fehlerstellen markieren", "Wörter vorentlasten", "Leseabschnitte verkürzen"] },
        { ziel: "liest zusammenhängende Einheiten sicherer", massnahmen: ["Sinnabschnitte markieren", "Phrasenlesen trainieren", "Vorlesemodelle anbieten"] },
      ]},
      { label: "Leseverständnis", items: [
        { ziel: "entnimmt Texten wichtige Informationen", massnahmen: ["Leitfragen zum Text nutzen", "Schlüsselstellen markieren", "Textinhalte zusammenfassen"] },
        { ziel: "beantwortet Fragen zu gelesenen Inhalten", massnahmen: ["Fragekarten einsetzen", "Textabschnitte besprechen", "Antworten modellieren"] },
        { ziel: "verknüpft Textinhalte mit Vorwissen", massnahmen: ["Vorgespräche führen", "Bildimpulse einsetzen", "Bezüge zum Alltag herstellen"] },
      ]},
      { label: "Rechtschreibstrategien", items: [
        { ziel: "nutzt lautgetreues Schreiben zunehmend sicher", massnahmen: ["Wörter lautieren lassen", "Lautgebärden nutzen", "Anlauttabellen einsetzen"] },
        { ziel: "wendet bekannte Rechtschreibstrategien an", massnahmen: ["Strategiekarten einsetzen", "Strategien benennen lassen", "Beispielwörter sammeln"] },
        { ziel: "überprüft Schreibungen mithilfe von Strategien", massnahmen: ["Checklisten nutzen", "Wörter mit Strategien markieren", "Korrekturroutinen einführen"] },
      ]},
      { label: "Textproduktion", items: [
        { ziel: "verfasst kurze Texte mit Unterstützung", massnahmen: ["Textgerüste bereitstellen", "Bildanlässe nutzen", "Wortmaterial anbieten"] },
        { ziel: "ordnet Inhalte beim Schreiben sinnvoll", massnahmen: ["Schreibplan einsetzen", "Abschnittsstruktur vorgeben", "Leitfragen nutzen"] },
        { ziel: "überarbeitet Texte mithilfe von Rückmeldungen", massnahmen: ["Checklisten einsetzen", "Beispieltexte vergleichen", "Texte gemeinsam besprechen"] },
      ]},
    ]
  },
  { id: 'mathematik', name: "Mathematik",
    gruppen: [
      { label: "Mengenerfassung", items: [
        { ziel: "erfasst kleine Mengen sicher", massnahmen: ["strukturierte Mengenbilder einsetzen", "Mengen legen lassen", "Würfelbilder nutzen"] },
        { ziel: "ordnet Mengen passend Zahlen zu", massnahmen: ["Zuordnungsübungen durchführen", "Materialgestützte Aufgaben einsetzen", "Mengenbilder vergleichen"] },
        { ziel: "erkennt Mengenbeziehungen", massnahmen: ["mehr-weniger-Aufgaben nutzen", "Vergleichssprache einführen", "Handlungsorientiert arbeiten"] },
      ]},
      { label: "Zahlenverständnis", items: [
        { ziel: "versteht Zahlenbeziehungen", massnahmen: ["Zahlenstrahl einsetzen", "Zahlen mit Material darstellen", "Vergleichsaufgaben durchführen"] },
        { ziel: "ordnet Zahlen sicher im Zahlenraum ein", massnahmen: ["Zahlenreihen üben", "Nachbarzahlen bestimmen lassen", "Zahlenkarten einsetzen"] },
        { ziel: "nutzt Zahlvorstellungen beim Rechnen", massnahmen: ["Anschauungsmaterial bereitstellen", "Zahlzerlegungen trainieren", "Rechenwege besprechen"] },
      ]},
      { label: "Rechenoperationen", items: [
        { ziel: "wendet grundlegende Rechenverfahren an", massnahmen: ["Rechenstrategien modellieren", "Strategiekarten einsetzen", "Übungsformate variieren"] },
        { ziel: "wählt passende Rechenoperationen aus", massnahmen: ["Sachaufgaben besprechen", "Operationszeichen visualisieren", "Rechenwege vergleichen"] },
        { ziel: "erklärt eigene Rechenwege", massnahmen: ["Rechenwege verbalisieren lassen", "Partnergespräche nutzen", "Lösungswege sichtbar machen"] },
      ]},
      { label: "Stellenwertsystem", items: [
        { ziel: "versteht Stellenwerte im Zahlenraum", massnahmen: ["Stellenwertmaterial einsetzen", "Zahlen zerlegen lassen", "Stellenwerttabellen nutzen"] },
        { ziel: "ordnet Ziffern ihrem Stellenwert zu", massnahmen: ["Zahlenkarten verwenden", "Stellen sichtbar markieren", "Tauschaufgaben einsetzen"] },
        { ziel: "nutzt Stellenwertwissen beim Rechnen", massnahmen: ["Materialgestützte Übungen durchführen", "Rechenwege erklären lassen", "Übungen zur Bündelung anbieten"] },
      ]},
      { label: "Zahlenzerlegung", items: [
        { ziel: "zerlegt Zahlen in Teilmengen", massnahmen: ["Plättchenmaterial einsetzen", "Zerlegungshäuser nutzen", "Handlungsorientiert arbeiten"] },
        { ziel: "nutzt Zahlzerlegungen beim Rechnen", massnahmen: ["Zerlegungsstrategien sichtbar machen", "Rechenwege verbalisieren", "Übungen regelmäßig wiederholen"] },
        { ziel: "merkt sich grundlegende Zahlzerlegungen", massnahmen: ["kurze tägliche Übungsphasen einplanen", "Spiele zur Zahlzerlegung einsetzen", "Lernkarten verwenden"] },
      ]},
      { label: "Automatisierung von Rechenstrategien", items: [
        { ziel: "wendet bekannte Rechenstrategien sicherer an", massnahmen: ["Strategien regelmäßig wiederholen", "Strategiekarten nutzen", "kurze Übungssequenzen einplanen"] },
        { ziel: "greift schneller auf passende Strategien zurück", massnahmen: ["Vergleich verschiedener Wege ermöglichen", "Strategiewahl reflektieren", "Routinen aufbauen"] },
        { ziel: "rechnet grundlegende Aufgaben zunehmend automatisiert", massnahmen: ["Wiederholungsübungen einsetzen", "Lernspiele nutzen", "individuelle Übungspakete bereitstellen"] },
      ]},
      { label: "mathematisches Problemlösen", items: [
        { ziel: "versteht mathematische Problemstellungen sicherer", massnahmen: ["Aufgaben sprachlich entlasten", "Schlüsselinformationen markieren", "Leitfragen einsetzen"] },
        { ziel: "entwickelt Lösungswege für Sachaufgaben", massnahmen: ["Lösungspläne anbieten", "Skizzen nutzen", "Handlungsschritte strukturieren"] },
        { ziel: "reflektiert mathematische Lösungswege", massnahmen: ["Rechenwege vergleichen", "Reflexionsfragen stellen", "Lösungen gemeinsam besprechen"] },
      ]},
      { label: "Darstellen von Rechenwegen", items: [
        { ziel: "stellt Rechenwege nachvollziehbar dar", massnahmen: ["Beispiele vormachen", "Darstellungsraster nutzen", "Material zur Visualisierung einsetzen"] },
        { ziel: "erklärt Rechenschritte sprachlich", massnahmen: ["Satzstarter anbieten", "Rechenwege verbalisieren lassen", "Partnererklärungen nutzen"] },
        { ziel: "nutzt Darstellungen zur Kontrolle von Ergebnissen", massnahmen: ["Vergleich von Darstellung und Ergebnis anregen", "Kontrollstrategien einführen", "Rechenwege gemeinsam überprüfen"] },
      ]},
      { label: "Orientierung im Zahlenraum", items: [
        { ziel: "orientiert sich sicherer im bearbeiteten Zahlenraum", massnahmen: ["Zahlenstrahl einsetzen", "Zahlbeziehungen besprechen", "Vergleichsaufgaben nutzen"] },
        { ziel: "bestimmt Nachbarzahlen und Reihenfolgen sicher", massnahmen: ["Zahlenreihen vervollständigen lassen", "Nachbarzahlen trainieren", "Zahlenkarten verwenden"] },
        { ziel: "nutzt Zahlvorstellungen zur Orientierung", massnahmen: ["Anschauungsmaterial einsetzen", "Schätzaufgaben nutzen", "Zahlenräume visualisieren"] },
      ]},
    ]
  },
  { id: 'selbststeuerung_exekutive_funk', name: "Selbststeuerung / Exekutive Funktionen",
    gruppen: [
      { label: "Impulskontrolle", items: [
        { ziel: "wartet in Unterrichtssituationen zunehmend ab", massnahmen: ["Stopp-Signal vereinbaren", "Wartezeiten kleinschrittig üben", "positives Abwarten verstärken"] },
        { ziel: "reagiert kontrollierter in herausfordernden Situationen", massnahmen: ["Handlungsalternativen besprechen", "Rollenspiele einsetzen", "deeskalierende Strategien trainieren"] },
        { ziel: "unterbricht andere seltener", massnahmen: ["Redezeichen einführen", "Gesprächsregeln visualisieren", "Feedback zu Gesprächsverhalten geben"] },
      ]},
      { label: "Handlungsplanung", items: [
        { ziel: "plant Handlungen in einzelnen Schritten", massnahmen: ["Schrittfolgen visualisieren", "Planungsgespräche führen", "Teilschritte markieren"] },
        { ziel: "beginnt Aufgaben nach vorbereiteter Planung", massnahmen: ["Planungskarten einsetzen", "Arbeitspläne bereitstellen", "Start nach Plan rückmelden"] },
        { ziel: "passt Planung bei Bedarf an", massnahmen: ["Planung reflektieren", "Alternativen besprechen", "Zwischenauswertung ermöglichen"] },
      ]},
      { label: "Arbeitsgedächtnis nutzen", items: [
        { ziel: "behält kurze Handlungsfolgen im Blick", massnahmen: ["Schrittfolgekarten einsetzen", "Arbeitsaufträge sichtbar machen", "Wiederholungen einbauen"] },
        { ziel: "nutzt Merkhilfen bei komplexeren Aufgaben", massnahmen: ["Checklisten bereitstellen", "Merkkarten einsetzen", "Zwischenschritte notieren lassen"] },
        { ziel: "setzt Informationen über mehrere Schritte um", massnahmen: ["Aufträge gliedern", "Teilziele markieren", "Bearbeitung regelmäßig rückmelden"] },
      ]},
      { label: "Aufmerksamkeitssteuerung", items: [
        { ziel: "lenkt Aufmerksamkeit gezielt auf relevante Aufgaben", massnahmen: ["Fokussierungshilfen einsetzen", "Arbeitsbereiche markieren", "Ablenkungen reduzieren"] },
        { ziel: "kehrt nach Ablenkung zur Aufgabe zurück", massnahmen: ["Rückkehrsignal vereinbaren", "kurze Erinnerungsimpulse geben", "Arbeitsfortschritt sichtbar machen"] },
        { ziel: "nutzt Strategien zur Selbstfokussierung", massnahmen: ["Selbstinstruktionen einführen", "Selbstkontrollkarten nutzen", "Strategien modellieren"] },
      ]},
      { label: "Strategiewechsel", items: [
        { ziel: "probiert bei Schwierigkeiten alternative Vorgehensweisen aus", massnahmen: ["verschiedene Lösungswege anbieten", "Strategien vergleichen", "ermutigend begleiten"] },
        { ziel: "erkennt, wann ein Strategiewechsel sinnvoll ist", massnahmen: ["Reflexionsfragen stellen", "Fehlersituationen besprechen", "Beispiele für Strategiewechsel sammeln"] },
        { ziel: "nutzt alternative Strategien zunehmend selbstständig", massnahmen: ["Strategiekarten bereitstellen", "Entscheidungsraster einsetzen", "Erfolge mit neuen Strategien rückmelden"] },
      ]},
    ]
  },
  { id: 'motivation_lernhaltung', name: "Motivation / Lernhaltung",
    gruppen: [
      { label: "Lernbereitschaft", items: [
        { ziel: "nimmt Lernangebote zunehmend an", massnahmen: ["motivierende Einstiege nutzen", "Wahlmöglichkeiten anbieten", "Beteiligung positiv verstärken"] },
        { ziel: "beginnt Lernphasen mit geringerem Widerstand", massnahmen: ["Start-Rituale etablieren", "Anforderungen transparent machen", "kurze Einstiegserfolge ermöglichen"] },
        { ziel: "zeigt Offenheit für neue Inhalte", massnahmen: ["Vorwissen aktivieren", "Alltagsbezüge herstellen", "neue Inhalte anschaulich einführen"] },
      ]},
      { label: "Zielorientierung", items: [
        { ziel: "orientiert sich an vereinbarten Zielen", massnahmen: ["Ziele sichtbar machen", "Zielkarten einsetzen", "Zwischenstände besprechen"] },
        { ziel: "arbeitet auf kurzfristige Ziele hin", massnahmen: ["Teilziele formulieren", "Erfolge markieren", "Zielerreichung rückmelden"] },
        { ziel: "reflektiert eigene Zielerreichung", massnahmen: ["Reflexionsgespräche führen", "Selbsteinschätzung anregen", "Fortschritte dokumentieren"] },
      ]},
      { label: "Durchhaltebereitschaft", items: [
        { ziel: "bleibt bei anspruchsvolleren Aufgaben länger dran", massnahmen: ["Arbeitsphasen schrittweise verlängern", "Zwischenziele setzen", "ermutigende Rückmeldungen geben"] },
        { ziel: "setzt Aufgaben trotz kleiner Rückschläge fort", massnahmen: ["Fehler als Lernchance thematisieren", "Unterstützung dosiert anbieten", "neue Versuche begleiten"] },
        { ziel: "nutzt Strategien, um Arbeit fortzusetzen", massnahmen: ["Bewältigungsstrategien sammeln", "Strategiekarten nutzen", "Selbstinstruktionen einüben"] },
      ]},
      { label: "Umgang mit Fehlern", items: [
        { ziel: "akzeptiert Fehler im Lernprozess", massnahmen: ["Fehlerfreundliche Lernatmosphäre schaffen", "Beispiele für Lernfehler besprechen", "positive Rückmeldung geben"] },
        { ziel: "überarbeitet Fehler mithilfe von Hinweisen", massnahmen: ["konkrete Korrekturhilfen geben", "Checklisten einsetzen", "Fehlerstellen markieren"] },
        { ziel: "nutzt Fehler zur Verbesserung weiterer Arbeit", massnahmen: ["Fehlerreflexion anregen", "Lernstrategien ableiten", "Fortschritt sichtbar machen"] },
      ]},
      { label: "Eigeninitiative", items: [
        { ziel: "bringt eigene Ideen in Lernprozesse ein", massnahmen: ["offene Aufgabenformate anbieten", "Ideensammlungen zulassen", "Initiative positiv verstärken"] },
        { ziel: "stellt Rückfragen bei Unsicherheiten", massnahmen: ["Frageanlässe schaffen", "Satzstarter bereitstellen", "Nachfragen ausdrücklich erlauben"] },
        { ziel: "übernimmt Verantwortung für eigene Lernschritte", massnahmen: ["Arbeitsziele gemeinsam festlegen", "Selbstkontrolle fördern", "Ergebnisse reflektieren"] },
      ]},
    ]
  },
  { id: 'arbeitsorganisation', name: "Arbeitsorganisation",
    gruppen: [
      { label: "Materialien vorbereiten", items: [
        { ziel: "legt benötigte Materialien vor Arbeitsbeginn bereit", massnahmen: ["Materialcheckliste einsetzen", "Ablageorte markieren", "Vorbereitungsritual einführen"] },
        { ziel: "kontrolliert die Vollständigkeit eigener Materialien", massnahmen: ["Kontrollpunkte vereinbaren", "Partnerkontrolle nutzen", "Materialübersicht sichtbar machen"] },
        { ziel: "bereitet Arbeitsplatz passend vor", massnahmen: ["Arbeitsplatzmodell zeigen", "visuelle Platzstruktur nutzen", "Vorbereitungszeit ankündigen"] },
      ]},
      { label: "Arbeitszeit einteilen", items: [
        { ziel: "nutzt Arbeitszeit zunehmend passend", massnahmen: ["Timer einsetzen", "Arbeitsphasen markieren", "Zwischenstände besprechen"] },
        { ziel: "schätzt Bearbeitungszeiten realistischer ein", massnahmen: ["Zeitvorhersagen üben", "Bearbeitungszeiten rückmelden", "Vergleiche zwischen Planung und Umsetzung ziehen"] },
        { ziel: "arbeitet in vorgegebenen Zeitfenstern", massnahmen: ["Zeitziele setzen", "Aufgaben portionieren", "kurze Rückmeldeintervalle einführen"] },
      ]},
      { label: "Reihenfolge planen", items: [
        { ziel: "ordnet Aufgaben in sinnvoller Reihenfolge", massnahmen: ["Aufgaben nummerieren", "Reihenfolge gemeinsam festlegen", "Schrittfolgekarten einsetzen"] },
        { ziel: "beginnt mit vereinbarten ersten Schritten", massnahmen: ["Startschritte markieren", "erste Handlung gemeinsam modellieren", "Beginn rückmelden"] },
        { ziel: "passt Reihenfolgen bei Bedarf an", massnahmen: ["Planungsreflexion anregen", "Alternativen besprechen", "Abläufe nacharbeiten"] },
      ]},
      { label: "Aufgaben priorisieren", items: [
        { ziel: "unterscheidet wichtige von weniger wichtigen Aufgaben", massnahmen: ["Prioritäten farblich markieren", "wichtige Aufgaben zuerst festlegen", "Leitfragen zur Auswahl nutzen"] },
        { ziel: "arbeitet vorrangige Aufgaben zuerst ab", massnahmen: ["Arbeitspläne strukturieren", "erste Aufgaben sichtbar hervorheben", "Zwischenkontrollen nutzen"] },
        { ziel: "orientiert sich an vorgegebenen Prioritäten", massnahmen: ["Prioritäten gemeinsam besprechen", "Symbole für Wichtigkeit einsetzen", "Erledigungsreihenfolge dokumentieren"] },
      ]},
      { label: "Ergebnisse kontrollieren", items: [
        { ziel: "überprüft Arbeitsergebnisse vor der Abgabe", massnahmen: ["Kontrollcheckliste einsetzen", "Vergleichsbeispiele bereitstellen", "Abgaberitual einführen"] },
        { ziel: "erkennt offensichtliche Fehler zunehmend selbstständig", massnahmen: ["Fehlersuchstrategien trainieren", "Kontrollschritte visualisieren", "Beispielkontrollen vormachen"] },
        { ziel: "verbessert Ergebnisse nach Rückmeldung", massnahmen: ["konkrete Hinweise geben", "Überarbeitungszeiten einplanen", "Fortschritte sichtbar machen"] },
      ]},
    ]
  },
  { id: 'unterrichtsbeteiligung', name: "Unterrichtsbeteiligung",
    gruppen: [
      { label: "Meldestrategien", items: [
        { ziel: "meldet sich in geeigneten Unterrichtssituationen", massnahmen: ["Melderegeln visualisieren", "Beteiligung vorbereiten", "kleine Gesprächsanlässe schaffen"] },
        { ziel: "wartet auf Aufruf, bevor gesprochen wird", massnahmen: ["Redezeichen nutzen", "Gesprächsabläufe üben", "positives Abwarten verstärken"] },
        { ziel: "nutzt Meldungen gezielt", massnahmen: ["Beitrag vorab kurz formulieren lassen", "Leitfragen anbieten", "Rückmeldung zur Beteiligung geben"] },
      ]},
      { label: "Beiträge formulieren", items: [
        { ziel: "formuliert kurze sachbezogene Beiträge", massnahmen: ["Satzstarter einsetzen", "Leitfragen geben", "mündliche Beiträge vorbereiten"] },
        { ziel: "begründet eigene Aussagen zunehmend", massnahmen: ["Begründungswörter einführen", "Nachfragen stellen", "Modellbeiträge anbieten"] },
        { ziel: "äußert sich verständlich zum Unterrichtsgegenstand", massnahmen: ["Fachwortschatz sichern", "Beiträge gemeinsam strukturieren", "positives Feedback geben"] },
      ]},
      { label: "Zuhören", items: [
        { ziel: "hört in Unterrichtsgesprächen aufmerksam zu", massnahmen: ["Zuhörsignale einführen", "Gesprächsregeln visualisieren", "kurze Zuhörphasen trainieren"] },
        { ziel: "nimmt Beiträge anderer auf", massnahmen: ["Anschlussfragen stellen lassen", "Aussagen zusammenfassen lassen", "Partnergespräche nutzen"] },
        { ziel: "bleibt beim Thema des Unterrichtsgesprächs", massnahmen: ["Themenkarten einsetzen", "Leitfragen sichtbar machen", "Gespräche moderierend begleiten"] },
      ]},
      { label: "Nachfragen stellen", items: [
        { ziel: "stellt bei Unsicherheiten Rückfragen", massnahmen: ["Fragesatzstarter bereitstellen", "Rückfragen ausdrücklich erlauben", "Nachfragen positiv verstärken"] },
        { ziel: "nutzt Nachfragen zur Klärung von Arbeitsaufträgen", massnahmen: ["Arbeitsaufträge gemeinsam prüfen", "Fragekarten einsetzen", "Verständnisroutinen aufbauen"] },
        { ziel: "formuliert passende Verständnisfragen", massnahmen: ["Beispielfragen modellieren", "Fragewörter sichtbar machen", "Fragen in Partnerarbeit vorbereiten"] },
      ]},
      { label: "Ergebnisse präsentieren", items: [
        { ziel: "stellt Arbeitsergebnisse in einfachen Formen vor", massnahmen: ["kurze Präsentationsanlässe schaffen", "Präsentationshilfen bereitstellen", "Vortrag gemeinsam vorbereiten"] },
        { ziel: "spricht verständlich über eigene Ergebnisse", massnahmen: ["Satzstarter einsetzen", "Ergebnisse visualisieren", "mündliche Präsentation üben"] },
        { ziel: "zeigt zunehmende Sicherheit in Präsentationssituationen", massnahmen: ["kleine Vortragsgruppen nutzen", "positive Rückmeldung geben", "Präsentationsroutinen einführen"] },
      ]},
    ]
  },
  { id: 'uebergaenge_im_schulalltag', name: "Übergänge im Schulalltag",
    gruppen: [
      { label: "Start in Arbeitsphasen", items: [
        { ziel: "wechselt nach Aufforderung in Arbeitsphasen", massnahmen: ["Übergänge ankündigen", "Startsignal vereinbaren", "erste Arbeitsschritte sichtbar machen"] },
        { ziel: "beginnt Arbeitsphasen ruhiger", massnahmen: ["Rituale zum Einstieg nutzen", "Arbeitsplatz vorab vorbereiten", "kurze Orientierungshilfe geben"] },
        { ziel: "findet zunehmend selbstständig in Arbeitsphasen", massnahmen: ["Tagesstruktur visualisieren", "Startkarten einsetzen", "Übergänge regelmäßig üben"] },
      ]},
      { label: "Wechsel zwischen Sozialformen", items: [
        { ziel: "wechselt zwischen Einzel-, Partner- und Gruppenarbeit", massnahmen: ["Sozialformwechsel ankündigen", "visuelle Symbole einsetzen", "Abläufe kurz vormachen"] },
        { ziel: "orientiert sich an Anforderungen der jeweiligen Sozialform", massnahmen: ["Regeln pro Sozialform visualisieren", "Rollen erklären", "Erwartungen klar benennen"] },
        { ziel: "nutzt Übergänge zwischen Sozialformen zunehmend sicher", massnahmen: ["Übergänge ritualisieren", "Abläufe wiederholen", "positives Gelingen rückmelden"] },
      ]},
      { label: "Übergang Pause → Unterricht", items: [
        { ziel: "kehrt nach der Pause in den Unterricht zurück", massnahmen: ["Rückkehrsignal vereinbaren", "Übergang frühzeitig ankündigen", "Einstiegsritual nutzen"] },
        { ziel: "findet nach der Pause wieder in Arbeitsbereitschaft", massnahmen: ["kurze Ankommensphase einplanen", "erste Aufgabe niedrigschwellig gestalten", "Tagesplan sichtbar machen"] },
        { ziel: "reduziert Anlaufschwierigkeiten nach Pausen", massnahmen: ["klare Rückkehrroutine einführen", "individuelle Unterstützung anbieten", "Ankommen positiv begleiten"] },
      ]},
      { label: "Übergang Unterricht → Pause", items: [
        { ziel: "beendet Unterrichtsphasen geordnet", massnahmen: ["Pausenübergang ankündigen", "Abschlussritual einführen", "Aufräumzeit sichtbar machen"] },
        { ziel: "räumt Materialien vor der Pause auf", massnahmen: ["Checkliste nutzen", "Aufräumroutine trainieren", "Partnerkontrolle einsetzen"] },
        { ziel: "wechselt angemessen in die Pausensituation", massnahmen: ["Verhaltenserwartungen besprechen", "Übergänge ritualisieren", "positive Rückmeldung geben"] },
      ]},
      { label: "Tagesstruktur einhalten", items: [
        { ziel: "orientiert sich am Tagesablauf", massnahmen: ["Tagesplan sichtbar machen", "Symbole einsetzen", "Tagesverlauf regelmäßig besprechen"] },
        { ziel: "akzeptiert Veränderungen im Tagesablauf besser", massnahmen: ["Änderungen frühzeitig ankündigen", "Alternative Abläufe visualisieren", "Sicherheitsroutinen beibehalten"] },
        { ziel: "nutzt Tagesstruktur zunehmend selbstständig", massnahmen: ["Verweise auf den Tagesplan einüben", "Selbstkontrollfragen einsetzen", "Orientierung positiv verstärken"] },
      ]},
    ]
  },
];
