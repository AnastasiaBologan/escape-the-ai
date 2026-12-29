/* Infotext für die Vergleichsgruppe: gleiche Inhalte, gleiche Beispiele, ohne Spiel */
const INFO = [
  [
    'Wie KI Antworten erzeugt',
    'KI-Chatbots wie ChatGPT wissen nichts im eigentlichen Sinn. Sie berechnen Wort für Wort, welches Wort am wahrscheinlichsten als Nächstes kommt. Was oft vorkommt, ist aber nicht immer richtig. Darum klingt KI auch bei Fehlern sicher, und man kann einen Fehler nicht am Tonfall erkennen.',
    'Beispiel: Beim Satz „Die Hauptstadt von Australien ist …“ hält eine KI „Sydney“ für wahrscheinlicher als „Canberra“, weil Sydney häufiger erwähnt wird. Richtig ist Canberra. Fragt man nach Firmendaten, die die KI gar nicht kennt, etwa dem Gründungsjahr der eigenen Firma, rät sie ebenfalls.',
  ],
  [
    'Erfundene Fakten erkennen',
    'KI kann Zahlen, Quellen und Studien erfinden, die völlig echt klingen. Das nennt man Halluzination. Bevor du eine KI-Zusammenfassung weitergibst, vergleiche jede Zahl mit dem Original. Steht eine Angabe gar nicht im Original, hat die KI sie erfunden.',
    'Beispiel: Eine KI fasst Quartalszahlen für die Geschäftsführung zusammen. Sie schreibt „21 neue Kunden“, in der Tabelle stehen aber 12. Außerdem erfindet sie „eine Studie der Hochschule Brunnstadt“ und rechnet ein Wachstum von 50 statt 25 Prozent aus.',
  ],
  [
    'Datenschutz',
    'Was du in einen öffentlichen KI-Chatbot eingibst, kann gespeichert und weiterverwendet werden. Gib deshalb keine Passwörter, Personaldaten, Gesundheitsdaten, Kundendaten oder Firmengeheimnisse ein. Unbedenklich sind allgemeine Fragen, öffentliche Texte und Zahlen ohne Namen.',
    'Beispiel: Eine Frage zum Sortieren einer Tabelle, Ideen fürs Sommerfest oder der Text der Firmenwebsite sind in Ordnung. Eine Gehaltsliste mit Namen, eine Krankmeldung, das Postfach-Passwort, eine Kundenliste oder ein geheimer Vertragsentwurf gehören nicht hinein.',
  ],
  [
    'KI-Betrugsmails',
    'Mit KI schreiben Betrüger fehlerfreie, freundliche E-Mails, auch im Namen der eigenen Geschäftsführung. Rechtschreibfehler sind deshalb kein Warnzeichen mehr, Logo und Unterschrift beweisen nichts. Warnzeichen sind eine falsche Absenderadresse, Zeitdruck, Geheimhaltung, ein neues Konto und dass die Person angeblich nicht erreichbar ist.',
    'Beispiel: Eine Mail „von der Geschäftsführung“ kommt von a.weber@nordllcht-gmbh.co statt von @nordlicht.de. Man soll heute bis 17 Uhr vertraulich 48.000 € an einen neuen Partner überweisen. Richtig ist, die Person über die bekannte Durchwahl anzurufen und die IT zu informieren, nicht auf die Mail zu antworten.',
  ],
  [
    'Gefälschte Stimmen und Videos',
    'KI kann Stimmen aus wenigen Sekunden Audio nachmachen, auch Videos lassen sich fälschen. Eine bekannte Stimme am Telefon ist deshalb kein Beweis. Bei Geldforderungen gilt: selbst über die bekannte Nummer zurückrufen, eine zweite Person prüfen lassen und eine Kontrollfrage stellen, deren Antwort nur die echte Person kennt.',
    'Beispiel: Ein Anruf mit der Stimme der Geschäftsführung drängt zur sofortigen Überweisung. Eine gute Kontrollfrage ist „Was haben wir letzte Woche beim Teamessen bestellt?“, nicht „Wie heißt unsere Firma?“, denn das steht auf der Website.',
  ],
  [
    'Gute Anfragen stellen',
    'KI-Antworten werden besser, wenn du genau sagst, was du brauchst: Ziel, Thema, Inhalt, Ton und Länge. Druck, Beleidigungen oder Panikmache helfen nicht. Passt die Antwort nicht, beschreibe, was fehlt.',
    'Beispiel: Statt „Schreib irgendwas“ besser: „Schreib eine Warnmail an alle Mitarbeitenden. Thema: gefälschte Mails und Anrufe im Namen der Geschäftsführung. Nenne drei Warnzeichen und was man tun soll. Ton ruhig und sachlich, höchstens fünf Sätze.“',
  ],
  [
    'Zusatz: Vorurteile in KI',
    'KI lernt aus alten Daten und Entscheidungen. Stecken darin Vorurteile, übernimmt die KI sie. Ergebnisse einer KI müssen deshalb Menschen prüfen, besonders wenn es um Menschen geht.',
    'Beispiel: Eine Bewerbungs-KI gibt allen Bewerbungen mit Elternzeit im Lebenslauf wenige Punkte, obwohl sie gute Noten und viel Erfahrung haben. Sie hat aus alten Einstellungen gelernt, in denen solche Menschen seltener genommen wurden.',
  ],
];
