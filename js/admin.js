/* Auswertung fürs Team und CSV-Export */
let ALL = [];
let TKEY = '';
try {
  TKEY = sessionStorage.getItem('escape-team-key') || '';
} catch {}
async function admin() {
  const box = $('#adm');
  let local = loadLocal();
  let remote = [],
    dbNote = '';
  if (SB) {
    for (const s of local.filter((s) => !s.synced)) await push(s);
    local = loadLocal();
    if (!TKEY) {
      box.innerHTML = `<h1>Auswertung</h1><div class="card" style="max-width:560px"><h2>Team-Schlüssel</h2><p>Die Daten liegen in Supabase. Gib den Team-Schlüssel ein, den ihr in der Datei supabase.sql festgelegt habt.</p><div class="field"><input type="text" id="tkey" autocomplete="off" aria-label="Team-Schlüssel"></div><div class="row"><button data-a="teamkey">Daten laden</button><button class="ghost" style="color:var(--pink)" data-a="home">Zurück</button></div></div>`;
      return;
    }
    try {
      const r = await fetch(CFG.supabaseUrl.replace(/\/$/, '') + '/rest/v1/rpc/get_sessions', {
        method: 'POST',
        headers: sbH(),
        body: JSON.stringify({ team_key: TKEY }),
      });
      if (r.ok) remote = (await r.json()).filter((x) => x && typeof x === 'object');
      else
        dbNote =
          'Supabase hat den Team-Schlüssel abgelehnt. Angezeigt werden nur die Daten auf diesem Gerät.';
    } catch {
      dbNote = 'Supabase ist gerade nicht erreichbar. Angezeigt werden nur die Daten auf diesem Gerät.';
    }
  }
  const db = SB ? null : await withTimeout(dbP, 10000);
  if (SB) {
  } else if (db) {
    for (const s of local.filter((s) => !s.synced)) {
      try {
        await db.doc('sessions/' + s.id).set(s);
        s.synced = true;
      } catch {}
    }
    saveLocal(local);
    try {
      const q = await withTimeout(db.collection('sessions').get(), 10000);
      if (q) remote = q.docs.map((d) => d.data());
      else
        dbNote =
          'Die gemeinsame Datenbank hat nicht rechtzeitig geantwortet. Angezeigt werden nur die Daten auf diesem Gerät.';
    } catch (e) {
      dbNote =
        'Die gemeinsame Datenbank ist für dein Konto nicht lesbar (nur Besitzer und Bearbeiter). Angezeigt werden die Daten auf diesem Gerät.';
    }
  } else
    dbNote = 'Keine Verbindung zur gemeinsamen Datenbank. Angezeigt werden nur die Daten auf diesem Gerät.';
  if (SB && TKEY && !dbNote) dbNote = 'Daten aus Supabase geladen.';
  const map = new Map();
  [...remote, ...local].forEach((s) => {
    if (s && s.id) map.set(s.id, s);
  });
  ALL = [...map.values()].sort((a, b) => (b.ts || 0) - (a.ts || 0));
  if (st.view !== 'admin') return;
  box.innerHTML = adminHtml(dbNote, local.length);
}

function statsOf(a) {
  return {
    n: a.length,
    pre: avg(a.map((s) => s.preScore)),
    post: avg(a.map((s) => s.postScore)),
    gain: avg(a.map((s) => s.postScore - s.preScore)),
    spre: avg(a.map((s) => avg(s.selfpre))),
    spost: avg(a.map((s) => avg(s.selfpost))),
    fun: avg(a.map((s) => s.fb?.r0)),
    und: avg(a.map((s) => s.fb?.r1)),
    min: avg(a.map((s) => (s.dur?.learn || 0) / 60)),
  };
}

function adminHtml(note, nLocal) {
  const real = ALL.filter((s) => !s.trial && !s.aborted);
  const AB = ALL.filter((s) => !s.trial && s.aborted);
  if (!ALL.length)
    return `<h1>Auswertung</h1><p class="muted">${esc(note)}</p><div class="card" style="max-width:640px"><h2>Noch keine Durchgänge</h2><p>Sobald die erste Testperson fertig ist, erscheinen hier die Ergebnisse: Wissenszuwachs je Lernform, je Lernziel, je Hintergrund und je Rätsel.</p><div class="row"><button data-a="home">Zurück zum Start</button></div></div>`;
  const G = real.filter((s) => s.cond === 'game'),
    I = real.filter((s) => s.cond === 'info');
  const sg = statsOf(G),
    si = statsOf(I);
  const bars = (
    lab,
    a,
    b,
    max
  ) => `<div><div class="l"><span>${lab}</span><span>${f1(a)} · ${f1(b)}</span></div>
  <div class="t"><i style="width:${a == null ? 0 : (a / max) * 100}%;background:#9aa3d9"></i></div><div class="t" style="margin-top:4px"><i style="width:${b == null ? 0 : (b / max) * 100}%;background:#ff7a59"></i></div></div>`;
  const lzRow = (cond, a) =>
    LZ.map(
      (l, i) =>
        `<tr><td>${l}</td><td>${cond}</td><td class="n">${pct(avg(a.map((s) => s.preItems?.[i])))}</td><td class="n">${pct(avg(a.map((s) => s.postItems?.[i])))}</td></tr>`
    ).join('');
  const grp = (key, labels) =>
    labels
      .map((l, i) => {
        const g = real.filter((s) => s.bg?.[key] === i);
        if (!g.length) return '';
        const gg = g.filter((s) => s.cond === 'game'),
          gi = g.filter((s) => s.cond === 'info');
        return `<tr><td>${l}</td><td class="n">${g.length}</td><td class="n">${f1(avg(g.map((s) => s.preScore)))}</td><td class="n">${f1(avg(gg.map((s) => s.postScore - s.preScore)))} (${gg.length})</td><td class="n">${f1(avg(gi.map((s) => s.postScore - s.preScore)))} (${gi.length})</td></tr>`;
      })
      .join('');
  const open = real.filter((s) => s.fb?.take || s.fb?.hard);
  return `<h1>Auswertung</h1>
 ${SB && TKEY ? '<p class="small"><button class="link" data-a="teamkeyreset">Anderen Team-Schlüssel eingeben</button></p>' : ''}
 <p class="muted">${real.length} vollständige Durchgänge in der Auswertung, ${AB.length} abgebrochen${
   AB.length
     ? ` (${Object.entries(
         AB.reduce((m, s) => {
           const k = STEPN[s.abortedAt] + (s.abortedRoom != null ? ', Abteilung ' + (s.abortedRoom + 1) : '');
           m[k] = (m[k] || 0) + 1;
           return m;
         }, {})
       )
         .map(([k, v]) => esc(k) + ': ' + v)
         .join(' · ')})`
     : ''
 }${ALL.filter((s) => s.trial).length ? `, ${ALL.filter((s) => s.trial).length} Probeläufe ausgeblendet` : ''}. ${esc(note)}</p>
 <div class="kpis">
 <div class="kpi"><span>Escape Room, Zuwachs im Wissenstest</span><b>${sg.gain == null ? '–' : (sg.gain >= 0 ? '+' : '') + f1(sg.gain)}</b><span>Punkte von 6, n = ${sg.n}</span></div>
 <div class="kpi"><span>Infotext, Zuwachs im Wissenstest</span><b>${si.gain == null ? '–' : (si.gain >= 0 ? '+' : '') + f1(si.gain)}</b><span>Punkte von 6, n = ${si.n}</span></div>
 <div class="kpi"><span>Spaß (1–5), Escape Room · Infotext</span><b>${f1(sg.fun)} · ${f1(si.fun)}</b><span>Feedback-Frage 1</span></div>
 </div>
 <div class="card"><h2>Vorher und nachher</h2><div class="legend"><span style="--c:#9aa3d9">vorher</span><span style="--c:#ff7a59">nachher</span></div>
 <div class="cmp" style="margin-top:12px">
 ${bars('Wissenstest, Escape Room (0–6)', sg.pre, sg.post, 6)}${bars('Wissenstest, Infotext (0–6)', si.pre, si.post, 6)}
 ${bars('Selbsteinschätzung, Escape Room (1–5)', sg.spre, sg.spost, 5)}${bars('Selbsteinschätzung, Infotext (1–5)', si.spre, si.spost, 5)}</div>
 <div class="tbl sect"><table class="stack"><thead><tr><th>Lernform</th><th class="n">n</th><th class="n">Vortest</th><th class="n">Nachtest</th><th class="n">Zuwachs</th><th class="n">Selbst vorher</th><th class="n">Selbst nachher</th><th class="n">Verständlich</th><th class="n">Lernzeit (Min.)</th></tr></thead><tbody>
 ${[
   ['Escape Room', sg],
   ['Infotext', si],
 ]
   .map(
     ([n, s]) =>
       `<tr><td>${n}</td><td class="n">${s.n}</td><td class="n">${f1(s.pre)}</td><td class="n">${f1(s.post)}</td><td class="n">${f1(s.gain)}</td><td class="n">${f1(s.spre)}</td><td class="n">${f1(s.spost)}</td><td class="n">${f1(s.und)}</td><td class="n">${f1(s.min)}</td></tr>`
   )
   .join('')}
 </tbody></table></div>
 <div class="sect"><h3>Richtige Antworten je Lernziel</h3><div class="tbl"><table class="stack"><thead><tr><th>Lernziel</th><th>Lernform</th><th class="n">vorher</th><th class="n">nachher</th></tr></thead><tbody>${lzRow('Escape Room', G)}${lzRow('Infotext', I)}</tbody></table></div></div>
 <div class="sect"><h3>Nach KI-Erfahrung</h3><div class="tbl"><table class="stack"><thead><tr><th>KI-Nutzung</th><th class="n">n</th><th class="n">Vortest Ø</th><th class="n">Zuwachs Escape Room (n)</th><th class="n">Zuwachs Infotext (n)</th></tr></thead><tbody>${grp('use', BG.use)}</tbody></table></div></div>
 <div class="sect"><h3>Nach Alter</h3><div class="tbl"><table class="stack"><thead><tr><th>Alter</th><th class="n">n</th><th class="n">Vortest Ø</th><th class="n">Zuwachs Escape Room (n)</th><th class="n">Zuwachs Infotext (n)</th></tr></thead><tbody>${grp('age', BG.age)}</tbody></table></div></div>
 <div class="sect"><h3>Nach Bereich</h3><div class="tbl"><table class="stack"><thead><tr><th>Bereich</th><th class="n">n</th><th class="n">Vortest Ø</th><th class="n">Zuwachs Escape Room (n)</th><th class="n">Zuwachs Infotext (n)</th></tr></thead><tbody>${grp('field', BG.field)}</tbody></table></div></div>
 <div class="sect"><h3>Escape Room nach Stufe (aus dem Vortest)</h3><div class="tbl"><table class="stack"><thead><tr><th>Stufe</th><th class="n">n</th><th class="n">Vortest Ø</th><th class="n">Nachtest Ø</th><th class="n">Zuwachs Ø</th><th class="n">Bonusraum gespielt</th></tr></thead><tbody>${[
   3,
 ]
   .map((l) => {
     const g = G.filter((s) => s.level === l);
     return g.length
       ? `<tr><td>${['', 'Einsteiger', 'Fortgeschritten', 'Profi'][l]}</td><td class="n">${g.length}</td><td class="n">${f1(avg(g.map((s) => s.preScore)))}</td><td class="n">${f1(avg(g.map((s) => s.postScore)))}</td><td class="n">${f1(avg(g.map((s) => s.postScore - s.preScore)))}</td><td class="n">${pct(avg(g.map((s) => (s.bonus?.played ? 1 : 0))))}</td></tr>`
       : '';
   })
   .join('')}</tbody></table></div></div>
 <div class="sect"><h3>Abteilungen im Escape Room</h3><div class="tbl"><table class="stack"><thead><tr><th>Rätsel</th><th class="n">Zeit Ø (Sek.)</th><th class="n">Fehlversuche Ø</th><th class="n">mit Tipp</th><th class="n">Konsequenz gesehen</th><th class="n">Sterne Ø</th></tr></thead><tbody>
 ${PZ.map((p, i) => `<tr><td>${i + 1}. ${p.title}</td><td class="n">${f1(avg(G.map((s) => s.puz?.[i]?.t)))}</td><td class="n">${f1(avg(G.map((s) => s.puz?.[i]?.wrong)))}</td><td class="n">${pct(avg(G.map((s) => (s.puz?.[i]?.hints > 0 ? 1 : 0))))}</td><td class="n">${pct(avg(G.map((s) => (s.puz?.[i]?.cons > 0 ? 1 : 0))))}</td><td class="n">${f1(avg(G.map((s) => s.puz?.[i]?.stars)))}</td></tr>`).join('')}</tbody></table></div></div>
 ${open.length ? `<div class="sect"><h3>Offene Antworten</h3>${open.map((s) => `${s.fb.take ? `<div class="open"><b>Mitgenommen (${s.cond === 'game' ? 'Escape Room' : 'Infotext'}):</b> ${esc(s.fb.take)}</div>` : ''}${s.fb.hard ? `<div class="open"><b>Schwierig:</b> ${esc(s.fb.hard)}</div>` : ''}`).join('')}</div>` : ''}
 <div class="sect"><h3>Daten exportieren</h3><p class="muted">Alle ${ALL.length} Durchgänge als CSV mit Semikolon, zum Öffnen in Excel oder Google Sheets. Probeläufe sind in der Spalte „probelauf“ markiert.</p>
 <div class="row"><button data-a="csv">CSV herunterladen</button><button class="ghost" style="color:var(--pink)" data-a="copy">CSV kopieren</button></div><p id="csvmsg" class="small muted" role="status"></p>
 <textarea id="csvbox" hidden readonly style="min-height:160px;font-size:13px"></textarea></div>
 <div class="sect"><button class="link" data-a="delask" style="color:#b3361d">Lokale Daten auf diesem Gerät löschen (${nLocal})</button>
 <div id="delbox" hidden class="msg">Wirklich alle ${nLocal} Durchgänge auf diesem Gerät löschen? Bereits hochgeladene Daten bleiben in der gemeinsamen Datenbank.<div class="row" style="margin-top:10px"><button data-a="delyes" style="background:#b3361d;color:#fff">Ja, löschen</button><button class="ghost" style="color:var(--pink)" data-a="delno">Abbrechen</button></div></div></div>
 </div>
 <div class="row" style="margin-top:24px"><button data-a="home">Zurück zum Start</button></div>`;
}

function csv() {
  const H = [
    'id',
    'datum',
    'probelauf',
    'abgebrochen_bei',
    'lernform',
    'testreihenfolge',
    'code',
    'alter',
    'bereich',
    'ki_nutzung',
    'technik_sicherheit',
    'vortest',
    'nachtest',
    'zuwachs',
    ...LZ.map((_, i) => 'vor_lz' + (i + 1)),
    ...LZ.map((_, i) => 'nach_lz' + (i + 1)),
    ...SELF.map((_, i) => 'selbst_vor' + (i + 1)),
    ...SELF.map((_, i) => 'selbst_nach' + (i + 1)),
    ...FB.map((_, i) => 'feedback' + (i + 1)),
    'dauer_vortest_s',
    'dauer_lernen_s',
    'dauer_nachtest_s',
    'stufe_start',
    ...PZ.flatMap((_, i) => [
      'r' + (i + 1) + '_stufe',
      'r' + (i + 1) + '_zeit_s',
      'r' + (i + 1) + '_fehler',
      'r' + (i + 1) + '_tipps',
      'r' + (i + 1) + '_konsequenzen',
      'r' + (i + 1) + '_sterne',
    ]),
    'bonus_gespielt',
    'bonus_sterne',
    'finale_fehler',
    'code_fehler',
    'spiel_sterne',
    'spiel_dauer_s',
    'anruf_abgespielt',
    'mitgenommen',
    'schwierig',
  ];
  const q = (v) => {
    v = v == null ? '' : String(v);
    return /[;"\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  };
  const rows = ALL.map((s) =>
    [
      s.id,
      s.created,
      s.trial ? 1 : 0,
      s.aborted
        ? STEPN[s.abortedAt] + (s.abortedRoom != null ? ' (Abteilung ' + (s.abortedRoom + 1) + ')' : '')
        : '',
      s.cond === 'game' ? 'Escape Room' : 'Infotext',
      (s.order || []).join(''),
      s.code,
      BG.age[s.bg?.age],
      BG.field[s.bg?.field],
      BG.use[s.bg?.use],
      s.bg?.tech,
      s.preScore,
      s.postScore,
      s.aborted ? '' : s.postScore - s.preScore,
      ...LZ.map((_, i) => s.preItems?.[i]),
      ...LZ.map((_, i) => s.postItems?.[i]),
      ...SELF.map((_, i) => s.selfpre?.[i]),
      ...SELF.map((_, i) => s.selfpost?.[i]),
      ...FB.map((_, i) => s.fb?.['r' + i]),
      s.dur?.pre,
      s.dur?.learn,
      s.dur?.post,
      s.cond === 'game' ? s.level : '',
      ...PZ.flatMap((_, i) =>
        s.cond === 'game'
          ? [
              s.puz?.[i]?.level,
              s.puz?.[i]?.t,
              s.puz?.[i]?.wrong,
              s.puz?.[i]?.hints,
              s.puz?.[i]?.cons || 0,
              s.puz?.[i]?.stars,
            ]
          : ['', '', '', '', '', '']
      ),
      ...(s.cond === 'game'
        ? [
            s.bonus?.played ? 1 : 0,
            s.puz?.[6]?.stars || 0,
            s.game?.finWrong || 0,
            s.game?.finalWrong || 0,
            s.game?.stars,
            s.game?.secs,
            s.puz?.[4]?.plays || 0,
          ]
        : ['', '', '', '', '', '', '']),
      s.fb?.take,
      s.fb?.hard,
    ]
      .map(q)
      .join(';')
  );
  return '\ufeff' + [H.join(';'), ...rows].join('\r\n');
}

async function exportCsv(b) {
  const m = $('#csvmsg');
  const data = csv();
  if (!window.claude) {
    try {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([data], { type: 'text/csv;charset=utf-8' }));
      a.download = 'escape-the-ai-daten.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      m.textContent = 'Heruntergeladen.';
      return;
    } catch {}
  }
  try {
    const d = await window.claude?.use?.('downloads');
    if (!d) throw 0;
    await d.save({ filename: 'escape-the-ai-daten.csv', data });
    m.textContent = 'Gespeichert.';
  } catch (e) {
    if (e && e.code === 'declined') {
      m.textContent = 'Speichern abgebrochen.';
      return;
    }
    const t = $('#csvbox');
    t.hidden = false;
    t.value = data.slice(1);
    m.textContent =
      'Herunterladen ist hier nicht möglich. Markiere den Text unten und kopiere ihn in eine Tabelle.';
  }
}
async function copyCsv() {
  const m = $('#csvmsg');
  const data = csv().slice(1);
  try {
    await navigator.clipboard.writeText(data);
    m.textContent = 'In die Zwischenablage kopiert. In Excel oder Google Sheets einfügen.';
  } catch {
    const t = $('#csvbox');
    t.hidden = false;
    t.value = data;
    t.select();
    m.textContent = 'Kopieren ging nicht automatisch. Der Text unten ist markiert.';
  }
}
