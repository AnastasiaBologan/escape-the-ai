# Escape the AI – Der Fall Nordlicht

Ein Lernspiel über KI im Arbeitsalltag mit eingebautem Vorher-Nachher-Wissenstest.
Testpersonen öffnen einfach den Link, brauchen kein Konto und können jederzeit abbrechen.
Die Antworten werden anonym in Supabase gespeichert.

## Aufbau des Projekts

```
index.html            Gerüst der Seite, lädt CSS und Skripte
config.js             Supabase-Zugangsdaten (hier eintragen)
css/style.css         Gestaltung
js/core/helpers.js    Kleine Helfer (DOM, Text, Zahlen)
js/core/storage.js    Speichern: Supabase, claude.ai oder lokal im Browser
js/core/media.js      Töne und Vorlesen der Sprachnachricht
js/data/questions.js  Lernziele, Wissenstest A/B, Fragebögen       ← Inhalte ändern
js/data/rooms.js      Die 6 Abteilungen, Bonusraum, Finale          ← Inhalte ändern
js/data/infotext.js   Infotext für die Vergleichsgruppe             ← Inhalte ändern
js/state.js           Ablauf und Zustand der laufenden Sitzung
js/ui/components.js   Bausteine: Zahlungsterminal, Schrittanzeige, Skalen
js/ui/screens.js      Bildschirme: Start, Einwilligung, Tests, Ende
js/game.js            Escape Room: Stufen, Räume, Finale
js/admin.js           Auswertung fürs Team und CSV-Export
js/main.js            Ablauf, Eingaben, Start
supabase/schema.sql   Datenbank-Tabelle und Zugriffsregeln
```

Die Skripte sind normale `<script>`-Dateien ohne Build-Schritt. Die Reihenfolge in `index.html`
ist wichtig: Daten zuerst, `main.js` zuletzt. Deshalb funktioniert das Spiel auch, wenn man
`index.html` einfach per Doppelklick öffnet. Zum Testen mit Supabase besser einen lokalen Server
nutzen: `npm start` (oder in VS Code die Erweiterung „Live Server“).

Code formatieren: `npm run format`.

Wer nur **Inhalte** ändern will (Fragen, Rätseltexte, Infotext), braucht nur die Dateien in `js/data/`.
Wichtig für die Studie: Escape Room und Infotext müssen dieselben Inhalte behalten, und jede
Testfrage gehört zu genau einem Lernziel.

## 1. Supabase einrichten (ca. 10 Minuten)

1. Auf [supabase.com](https://supabase.com) kostenlos registrieren und **New project** anlegen.
   Als Region **Central EU (Frankfurt)** wählen, damit die Daten in der EU liegen.
2. Links **SQL Editor** öffnen und den Inhalt von `supabase/schema.sql` einfügen.
3. In der Zeile `'HIER-EUREN-SCHLUESSEL'` ein eigenes Team-Passwort eintragen.
4. Auf **Run** klicken. Es sollte „Success“ erscheinen.
5. Unter **Project Settings → API** die **Project URL** und den **anon public**-Schlüssel kopieren
   und in `config.js` eintragen.

Der anon-Schlüssel darf öffentlich im Code stehen: Die Regeln erlauben damit nur das **Speichern**
neuer Durchgänge. Lesen kann man die Daten nur mit eurem Team-Passwort.
Das Team-Passwort selbst gehört **nicht** ins Repository: Setzt die Zeile in `schema.sql`
vor dem Hochladen wieder auf den Platzhalter zurück.

## 2. Auf GitHub Pages veröffentlichen (ca. 5 Minuten)

1. Auf GitHub ein neues Repository anlegen, z. B. `escape-the-ai` (Public).
2. Den kompletten Ordner hochladen (per VS Code und Git, oder **Add file → Upload files**,
   dabei die Ordnerstruktur behalten).
3. **Settings → Pages**: *Deploy from a branch*, Branch `main`, Ordner `/ (root)`, **Save**.
4. Nach 1–2 Minuten ist das Spiel erreichbar unter `https://EUER-NAME.github.io/escape-the-ai/`.

## 3. Während der Studie

- Testpersonen klicken nur auf **„Jetzt starten“**.
- Unten auf der Startseite gibt es den Bereich **„Für das Projektteam“**:
  - **Zufällig zuteilen** lassen, solange ihr Daten sammelt.
  - **Immer Escape Room / Infotext** nur zum Vorführen.
  - **Probelauf** anhaken, wenn ihr selbst testet.
  - **Auswertung öffnen** → Team-Passwort → Ergebnisse und CSV-Export für Excel.
- Abbrüche werden ohne Antworten gespeichert, nur mit der Stelle des Abbruchs.

## Datenschutz

Gespeichert werden keine Namen und keine E-Mail-Adressen. Speicherort ist Supabase (Region Frankfurt).
