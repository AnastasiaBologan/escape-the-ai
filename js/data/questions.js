/* Lernziele, Wissenstest (Version A/B), Selbsteinschätzung, Feedback, Hintergrundfragen */
const LZ = [
  'Wie KI Antworten erzeugt',
  'Erfundene Fakten erkennen',
  'Datenschutz',
  'KI-Betrugsmails',
  'Gefälschte Stimmen und Videos',
  'Gute Anfragen stellen',
];

/* Wissenstest: je Lernziel ein Item in Version A und B. c = Index der richtigen Antwort. "Weiß ich nicht" wird immer angehängt. */
const TEST = {
  A: [
    {
      q: 'Wie erzeugt ein KI-Chatbot wie ChatGPT seine Antworten?',
      o: [
        'Er sucht die richtige Antwort im Internet und kopiert sie.',
        'Er berechnet Wort für Wort, welche Fortsetzung am wahrscheinlichsten ist.',
        'Er schaut in einer Datenbank mit geprüften Fakten nach.',
        'Ein Mensch schreibt die Antwort im Hintergrund.',
      ],
      c: 1,
    },
    {
      q: 'Eine KI nennt dir für einen Vortrag ein Buch mit Autor, Titel und Jahr. Was ist am sinnvollsten?',
      o: [
        'Direkt übernehmen, die Angaben sind ja sehr genau.',
        'Die KI fragen, ob das Buch wirklich existiert, das reicht.',
        'Nur übernehmen, wenn auch eine Seitenzahl dabeisteht.',
        'Selbst prüfen, ob es das Buch gibt, zum Beispiel im Bibliothekskatalog.',
      ],
      c: 3,
    },
    {
      q: 'Welche dieser Informationen solltest du NICHT in einen öffentlichen KI-Chatbot eingeben?',
      o: [
        'Die Frage, wie man Kartoffelsuppe kocht.',
        'Den Arztbrief eines Familienmitglieds mit Name und Diagnose.',
        'Einen selbst geschriebenen Einkaufszettel.',
        'Die Bitte, einen Text über das Wetter umzuformulieren.',
      ],
      c: 1,
    },
    {
      q: 'Du bekommst eine fehlerfreie, freundliche E-Mail deiner Chefin: Du sollst bis 12 Uhr vertraulich 9.000 € an einen neuen Lieferanten überweisen. Was ist richtig?',
      o: [
        'Die Mail ist fehlerfrei und hat ein Logo, also ist sie echt.',
        'Schnell überweisen, damit es keinen Ärger gibt.',
        'Die Chefin auf einem bekannten Weg fragen, bevor du etwas tust.',
        'Auf die Mail antworten und um eine Bestätigung bitten.',
      ],
      c: 2,
    },
    {
      q: 'Eine Sprachnachricht klingt genau wie dein Bruder: Er braucht dringend 2.000 € und kann gerade nicht telefonieren. Was ist am sichersten?',
      o: [
        'Ihn unter seiner bekannten Nummer zurückrufen oder eine Kontrollfrage stellen.',
        'Sofort überweisen, die Stimme ist eindeutig seine.',
        'Auf die Nachricht antworten und nach der Kontonummer fragen.',
        'Überweisen, wenn er dich mit deinem Spitznamen anspricht.',
      ],
      c: 0,
    },
    {
      q: 'Welche Anfrage an eine KI führt wahrscheinlich zur hilfreichsten Antwort?',
      o: [
        '„Absage schreiben.“',
        '„Schreib eine Absage, es ist wichtig, gib dir Mühe!“',
        '„Tennis Samstag absagen, schnell.“',
        '„Schreib eine kurze, freundliche Absage an meinen Tennisverein für Samstag, weil ich krank bin.“',
      ],
      c: 3,
    },
  ],
  B: [
    {
      q: 'Ein Chatbot antwortet sehr selbstsicher. Was sagt das über die Richtigkeit der Antwort?',
      o: [
        'Selbstsichere Antworten sind fast immer richtig.',
        'Nichts: Der Chatbot klingt auch bei falschen Antworten überzeugt.',
        'Bei Unsicherheit zeigt der Chatbot immer eine Warnung an.',
        'Nur kostenlose Chatbots können sich irren.',
      ],
      c: 1,
    },
    {
      q: 'Ein Chatbot nennt dir ein Gerichtsurteil mit Aktenzeichen, das deine Meinung bestätigt. Was ist am sinnvollsten?',
      o: [
        'Verwenden, ein Aktenzeichen kann man nicht erfinden.',
        'Den Chatbot bitten, das Urteil noch einmal zu wiederholen.',
        'Das Urteil in einer seriösen Quelle nachschlagen, bevor du es verwendest.',
        'Verwenden, wenn die Antwort lang und ausführlich ist.',
      ],
      c: 2,
    },
    {
      q: 'Deine Kollegin will eine Kundenliste mit Namen und Telefonnummern von einer KI sortieren lassen. Was rätst du ihr?',
      o: [
        'Kein Problem, die KI vergisst alles sofort wieder.',
        'Kein Problem, wenn sie „bitte vertraulich“ dazuschreibt.',
        'Nur ein Problem, wenn die Liste länger als eine Seite ist.',
        'Lieber nicht: Persönliche Daten anderer können gespeichert und weiterverwendet werden.',
      ],
      c: 3,
    },
    {
      q: 'KI kann Betrugs-E-Mails heute fehlerfrei schreiben. Woran erkennt man sie am ehesten?',
      o: [
        'An Rechtschreibfehlern.',
        'An Zeitdruck, Geheimhaltung, neuen Kontonummern und falschen Absenderadressen.',
        'Am fehlenden Firmenlogo.',
        'Gar nicht, deshalb sollte man keine E-Mails mehr öffnen.',
      ],
      c: 1,
    },
    {
      q: 'Ein Video zeigt eine bekannte Politikerin mit einer schockierenden Aussage. Was ist sinnvoll?',
      o: [
        'Prüfen, ob seriöse Nachrichtenquellen darüber berichten, bevor du es teilst.',
        'Sofort teilen, Videos kann man nicht fälschen.',
        'Teilen, wenn es schon viele andere geteilt haben.',
        'Glauben, wenn die Bildqualität gut ist.',
      ],
      c: 0,
    },
    {
      q: 'Die erste Antwort der KI passt nicht zu dem, was du brauchst. Was hilft am meisten?',
      o: [
        'Dieselbe Frage noch einmal stellen, nur in Großbuchstaben.',
        'Genauer beschreiben, was fehlt, zum Beispiel Zweck, Länge oder Ton.',
        'Aufgeben, die KI kann das nicht.',
        'Die KI beschimpfen, damit sie sich mehr anstrengt.',
      ],
      c: 1,
    },
  ],
};
const DK = 'Weiß ich nicht';

const SELF = [
  'Ich verstehe ungefähr, wie ein KI-Chatbot seine Antworten erzeugt.',
  'Ich kann einschätzen, wann ich einer KI-Antwort nicht trauen sollte.',
  'Ich weiß, welche Daten ich einer KI besser nicht gebe.',
  'Ich würde eine Betrugsmail oder eine gefälschte Stimme eher erkennen.',
  'Ich fühle mich sicher im Umgang mit KI.',
];
const FB = [
  'Das Lernformat hat mir Spaß gemacht.',
  'Die Inhalte waren gut verständlich.',
  'Ich habe etwas Neues gelernt.',
  'Ich würde das Format anderen empfehlen.',
];
const BG = {
  age: ['unter 25', '25–39', '40–54', '55–69', '70 und älter'],
  field: [
    'Studium oder Ausbildung',
    'Technik oder IT',
    'Gesundheit oder Pflege',
    'Handwerk oder Produktion',
    'Büro oder Verwaltung',
    'Bildung oder Soziales',
    'Handel oder Dienstleistung',
    'Ruhestand',
    'Sonstiges',
  ],
  use: ['Noch nie', 'Ein paar Mal ausprobiert', 'Etwa monatlich', 'Etwa wöchentlich', 'Täglich'],
};
