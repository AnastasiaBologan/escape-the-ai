/* Bildschirme der Studie: Start, Einwilligung, Fragebögen, Tests, Ende */
const V = {
  start() {
    const loc = loadLocal();
    return `<div class="wrap hero start"><div>
 <h1>Escape the AI</h1>
 <p class="lead">Ein Lernspiel über KI im Arbeitsalltag. Wir sind ein studentisches Projektteam und finden heraus, wie man am besten lernt, worauf man bei KI achten muss. Vorwissen brauchst du keins.</p>
 <h3 style="margin-top:22px">So läuft es ab</h3>
 <ol class="plan">
 <li><b>Ein paar Fragen zu dir</b><span>Alter, Beruf, KI-Erfahrung · 2 Minuten</span></li>
 <li><b>Kurzer Wissenscheck</b><span>Was weißt du schon? Keine Prüfung, keine Note · 3 Minuten</span></li>
 <li><b>Lernteil</b><span>Ein interaktives Spiel oder ein kurzer Text, das entscheidet der Zufall · 10 bis 20 Minuten</span></li>
 <li><b>Wissenscheck und Feedback</b><span>Was ist hängen geblieben? · 5 Minuten</span></li></ol>
 <p class="muted small">Anonym, ohne Namen. Du kannst jederzeit oben rechts abbrechen.</p>
 <div class="row" style="margin-top:8px"><button class="big" data-a="new">Jetzt starten</button></div>
 <details class="team"><summary>Für das Projektteam</summary>
 <p class="small">Für die Studie bekommt die Hälfte der Testpersonen den Escape Room, die andere Hälfte einen Infotext mit denselben Inhalten. Lasst die Einstellung auf „Zufällig“, außer ihr wollt eine Variante gezielt vorführen.</p>
 <div class="field"><b>Lernteil für die nächste Person</b>
 <select id="mode"><option value="auto" ${st.mode === 'auto' ? 'selected' : ''}>Zufällig zuteilen (für die Studie)</option><option value="game" ${st.mode === 'game' ? 'selected' : ''}>Immer Escape Room (zum Vorführen)</option><option value="info" ${st.mode === 'info' ? 'selected' : ''}>Immer Infotext (zum Vorführen)</option></select></div>
 <label class="row" style="margin-bottom:16px;cursor:pointer"><input type="checkbox" id="trial" ${st.trial ? 'checked' : ''} style="width:22px;height:22px;accent-color:#ff7a59"> Probelauf: nicht in die Auswertung aufnehmen</label>
 <div class="row"><button class="ghost" data-a="admin">Auswertung öffnen</button></div>
 <p class="muted small" style="margin-top:12px">Auf diesem Gerät gespeichert: ${loc.length} Durchgänge. Speicherort: ${SB ? 'Supabase' : 'claude.ai-Datenbank'}.</p></details>
 </div><div>${door([], false)}</div></div>`;
  },

  aborted() {
    return `<div class="wrap"><div class="card" style="max-width:640px;margin:0 auto"><h2>Schade, aber kein Problem!</h2>
 <p>Du hast abgebrochen. Deine Antworten wurden gelöscht. Wir haben nur notiert, an welcher Stelle abgebrochen wurde, damit wir das Spiel verbessern können.</p>
 <div class="row"><button data-a="home">Zur Startseite</button></div></div></div>`;
  },

  consent() {
    return `<div class="wrap"><div class="card" style="max-width:760px;margin:0 auto">
 <h2>Willkommen!</h2>
 <p>Wir sind ein studentisches Projektteam und untersuchen, wie man Menschen am besten erklärt, was KI kann und wo ihre Risiken liegen.</p>
 <p>Zuerst stellen wir dir ein paar kurze Fragen. Dann folgt eine Lernphase und danach noch einmal ein paar Fragen. Es geht <b>nicht</b> darum, dich zu bewerten, sondern darum, wie gut unser Lernformat funktioniert.</p>
 <ul><li>Deine Antworten werden anonym gespeichert, ohne Namen.</li><li>Du kannst jederzeit über „Abbrechen“ oben rechts aufhören. Dann werden deine Antworten gelöscht.</li><li>Die Daten nutzen wir nur für unser Hochschulprojekt.</li></ul>
 <div class="field"><b>Optional: dein persönlicher Code</b><p class="small muted" style="margin-bottom:8px">Nur falls wir dich in ein paar Wochen noch einmal kurz befragen. Zum Beispiel die ersten zwei Buchstaben vom Vornamen deiner Mutter und dein Geburtstag: „MA12“.</p>
 <input type="text" id="pcode" maxlength="12" autocomplete="off" value="${esc(cur.code)}"></div>
 <label class="opt"><input type="checkbox" id="agree" ${cur.agree ? 'checked' : ''}><span>Ich habe das gelesen und mache freiwillig mit.</span></label>
 ${err ? `<p class="err" style="margin-top:12px">${err}</p>` : ''}
 <div class="row" style="margin-top:22px"><button data-a="next">Los geht's</button><button class="link" data-a="abort">Abbrechen</button></div></div></div>`;
  },

  bg() {
    const b = cur.bg;
    return `<div class="wrap"><div class="card" style="max-width:760px;margin:0 auto">
 <h2>Ein paar Fragen zu dir</h2>
 <div class="field"><b>Wie alt bist du?</b>${radios('bg.age', BG.age, b.age)}</div>
 <div class="field"><b>In welchem Bereich bist du hauptsächlich tätig?</b>${radios('bg.field', BG.field, b.field)}</div>
 <div class="field"><b>Wie oft hast du KI-Chatbots wie ChatGPT schon genutzt?</b>${radios('bg.use', BG.use, b.use)}</div>
 <div class="field"><b>Wie sicher fühlst du dich allgemein mit Technik wie Handy und Computer?</b>${scale('bg.tech', b.tech, ['sehr unsicher', 'sehr sicher'])}</div>
 ${err ? `<p class="err">${err}</p>` : ''}
 <div class="row"><button data-a="next">Weiter</button></div></div></div>`;
  },

  selfPre() {
    return selfV('pre');
  },
  selfPost() {
    return selfV('post');
  },

  pre() {
    return testV('pre');
  },
  post() {
    return testV('post');
  },

  learn() {
    return cur.cond === 'game' ? gameV() : infoV();
  },

  fb() {
    const f = cur.fb;
    return `<div class="wrap"><div class="card" style="max-width:760px;margin:0 auto">
 <h2>Fast geschafft: Wie fandest du es?</h2>
 ${FB.map((q, i) => `<div class="field"><b>${q}</b>${scale('fb.r' + i, f['r' + i])}</div>`).join('')}
 <div class="field"><b>Was nimmst du mit? (optional)</b><textarea id="take" data-k="fb.take">${esc(f.take)}</textarea></div>
 <div class="field"><b>Was war schwierig oder unklar? (optional)</b><textarea id="hard" data-k="fb.hard">${esc(f.hard)}</textarea></div>
 ${err ? `<p class="err">${err}</p>` : ''}
 <div class="row"><button data-a="next">Abschicken</button></div></div></div>`;
  },

  done() {
    return `<div class="wrap hero"><div class="card">
 <h2>Vielen Dank fürs Mitmachen!</h2>
 <p>So viele Fragen hast du richtig beantwortet:</p>
 <div class="score"><div><b>${cur.preScore} / 6</b>vorher</div><div><b>${cur.postScore} / 6</b>nachher</div></div>
 <p class="muted">${cur.saved === 'db' ? 'Die Antworten sind gespeichert.' : cur.saved === 'local' ? 'Die Antworten sind auf diesem Gerät gespeichert und werden beim nächsten Öffnen der Auswertung hochgeladen.' : 'Speichern …'}</p>
 <p><b>Zum Mitnehmen:</b> Prüfe KI-Angaben am Original, gib keine persönlichen oder Firmendaten ein, misstraue Zeitdruck und Geheimhaltung, ruf bei Geldforderungen über die bekannte Nummer zurück und sag der KI genau, was du brauchst.</p>
 <div class="row"><button data-a="home">Nächste Testperson</button></div></div>
 <div>${door(CODE.split(''), true)}</div></div>`;
  },

  admin() {
    return `<div class="wrap" id="adm"><h1>Auswertung</h1><p class="muted">Lädt die gespeicherten Durchgänge …</p></div>`;
  },
};

function selfV(w) {
  const s = cur['self' + w];
  return `<div class="wrap"><div class="card" style="max-width:760px;margin:0 auto">
 <h2>${w === 'pre' ? 'Wie schätzt du dich ein?' : 'Und jetzt? Wie schätzt du dich jetzt ein?'}</h2>
 <p class="muted">Wie sehr stimmst du zu? Es gibt kein Richtig oder Falsch: 1 heißt „gar nicht“, 5 heißt „voll und ganz“.</p>
 ${SELF.map((q, i) => `<div class="field"><b>${q}</b>${scale('self' + w + '.' + i, s[i])}</div>`).join('')}
 ${err ? `<p class="err">${err}</p>` : ''}
 <div class="row"><button data-a="next">Weiter</button></div></div></div>`;
}

function testV(w) {
  const ver = w === 'pre' ? cur.order[0] : cur.order[1];
  const a = cur[w + 'Ans'];
  return `<div class="wrap"><div class="card" style="max-width:820px;margin:0 auto">
 <h2>${w === 'pre' ? 'Kurzer Wissenscheck' : 'Noch einmal: kurzer Wissenscheck'}</h2>
 <p class="muted">${w === 'pre' ? 'Das ist keine Prüfung. Wir wollen nur sehen, was du schon weißt, damit wir am Ende vergleichen können, was du dazugelernt hast.' : 'Zum Schluss noch einmal sechs Fragen, ähnlich wie am Anfang, aber nicht dieselben.'} Wenn du etwas nicht weißt, wähle ruhig „${DK}“, das hilft uns mehr als Raten.</p>
 ${TEST[ver].map((it, i) => `<div class="q"><div class="field"><b>${i + 1}. ${it.q}</b>${radios(w + 'Ans.' + i, [...it.o, DK], a[i])}</div></div>`).join('')}
 ${err ? `<p class="err">${err}</p>` : ''}
 <div class="row"><button data-a="next">Weiter</button></div></div></div>`;
}
