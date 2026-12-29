/* Escape Room: Stufen, Räume, Finale und Aktionen im Spiel */
setInterval(() => {
  const el = document.getElementById('clock');
  if (el && cur?.game?.t0 && cur.game.phase !== 'won') {
    const c = clock();
    el.textContent = c.txt;
    el.classList.toggle('late', c.left < 0);
  }
}, 1000);
const LIMIT = 20 * 60;
const ROOMS = [...PZ, BONUS];
const LVL = ['', 'Einsteiger', 'Fortgeschritten', 'Profi'];
const starsOf = (r) => Math.max(1, STAR_MAX - (r.hints > 0 ? 1 : 0) - (r.wrong >= 2 ? 1 : 0));
const starStr = (n, max = STAR_MAX) =>
  `<span class="stars" aria-label="${n} von ${max} Sternen">${'★'.repeat(n)}<span class="off">${'★'.repeat(max - n)}</span></span>`;
const totalStars = () => cur.puz.reduce((s, r) => s + (r.stars || 0), 0);
const maxStars = () => (PZ.length + (cur.bonus?.played ? 1 : 0)) * STAR_MAX;
const clock = () => {
  const s = Math.round((now() - cur.game.t0) / 1000);
  const left = LIMIT - s;
  const a = Math.abs(left);
  return { left, txt: (left < 0 ? '+' : '') + Math.floor(a / 60) + ':' + String(a % 60).padStart(2, '0') };
};
function rankOf(st, mx) {
  const q = st / mx;
  return q >= 0.9
    ? ['Meister-Detektiv:in', 'Kein Trick der Betrüger hatte bei dir eine Chance.']
    : q >= 0.66
      ? ['KI-Detektiv:in', 'Du hast fast alle Tricks sofort durchschaut.']
      : ['Junior-Detektiv:in', 'Du hast dich durchgebissen und den Fall gelöst.'];
}
const baseLevel = (pre) => (pre <= 2 ? 1 : pre <= 4 ? 2 : 3);
function startRoom(i) {
  const g = cur.game;
  g.i = i;
  let L;
  if (i === 6) L = 2;
  else if (i === 0) L = cur.level;
  else {
    const pr = cur.puz[i - 1];
    L = Math.min(3, Math.max(1, pr.level + (pr.wrong >= 3 ? -1 : !pr.wrong && !pr.hints ? 1 : 0)));
  }
  cur.puz[i].level = L;
  pz = { t0: now(), L };
  g.phase = 'room';
  render();
}

function note(found, fresh) {
  return `<div class="note"><span class="small">Notfall-Sperrcode</span><div>${[0, 1, 2, 3, 4, 5].map((i) => `<b class="${found[i] != null ? 'got' : ''} ${fresh && i === found.length - 1 ? 'new' : ''}">${found[i] ?? '?'}</b>`).join('')}</div></div>`;
}
const foundDigits = () => PZ.filter((p, i) => cur.puz[i]?.stars > 0).map((p) => p.digit);

function side() {
  const g = cur.game;
  const c = clock();
  const found = foundDigits();
  const ev = ROOMS.filter((r, i) => cur.puz[i]?.stars > 0);
  return `<aside class="side">${door(found, false)}<div>
 <div class="hud"><div><span class="small">Überweisung in</span><b id="clock" class="${c.left < 0 ? 'late' : ''}">${c.txt}</b></div><div><span class="small">Sterne</span><b>${totalStars()} <span style="color:#ffcf5a">★</span></b></div></div>
 ${note(found, g.phase === 'room' && pz?.done && g.i < 6)}
 <div class="row" style="justify-content:space-between;margin-top:6px"><span class="small muted">Stufe: ${LVL[g.phase === 'room' ? pz.L : cur.level]}</span><button class="link sound" data-a="snd">${SND.on ? 'Ton aus' : 'Ton an'}</button></div>
 <div class="pzlist"><span class="small muted">Etagenplan</span>${ROOMS.map((p, i) => (i === 6 && !cur.bonus?.played ? '' : `<div class="${cur.puz[i]?.stars ? 'done' : g.phase === 'room' && i === g.i ? 'now' : ''}"><b>${cur.puz[i]?.stars ? '✓' : i === 6 ? '★' : i + 1}</b><span>${p.room}${cur.puz[i]?.stars ? ' ' + starStr(cur.puz[i].stars) : ''}</span></div>`)).join('')}</div>
 ${ev.length ? `<div class="inv"><span class="small">Beweiswand ${ev.length}/${cur.bonus?.played ? 7 : 6}</span><div class="pins">${ev.map((p, i) => `<details class="pin" style="--r:${[-2, 1.5, -1, 2, -1.5, 1, -2][i]}deg"><summary>${p.card}</summary>${p.learn}</details>`).join('')}</div></div>` : ''}
 </div></aside>`;
}

function gameV() {
  const g = cur.game;
  return { intro: introV, room: roomV, bonusask: bonusAskV, finale: finaleV, code: codeV, won: winV }[
    g.phase || 'intro'
  ]();
}

function introV() {
  const g = cur.game;
  return `<div class="wrap"><div class="stage ${g.introSeen ? 'skip' : ''}" aria-label="Animiertes Intro">
 <div class="scene">${skyline()}</div>
 <div class="cap" style="--d:.3s">Montag, 16:40 Uhr. Dein erster Arbeitstag bei der Firma Nordlicht.</div>
 <div class="cap alarmcap" style="--d:3.6s">Alarm der IT-Sicherheit!</div>
 <div class="cap" style="--d:6.6s">Betrüger greifen die Firma mit KI an. Um 17:00 Uhr wird eine gefälschte Überweisung über 48.000 € ausgeführt.</div>
 <div class="cap" style="--d:9.8s">Nur der Notfall-Sperrcode kann sie stoppen. Jede Abteilung kennt eine Ziffer.</div>
 <button class="link skipbtn" data-a="skipintro">Intro überspringen</button></div>
 <div class="card briefing" style="margin-top:20px">
 ${say({}, ['Hallo, ich bin LUMI, der KI-Assistent von Nordlicht. Ich begleite dich durch die Abteilungen.', 'Ich helfe gern, aber Achtung: Ich habe nicht immer recht.']).replace('<!--TASK-->', '')}
 <div class="howto"><div><b>1</b>In jeder Abteilung einen KI-Trick durchschauen</div><div><b>2</b>Ziffer für den Sperrcode und ein Beweisstück sammeln</div><div><b>3</b>Mit dem Sperrcode die Überweisung stoppen</div></div>
 <p class="small" style="color:#555a7a">Deine Stufe: <b>${LVL[cur.level]}</b>. Sie richtet sich nach deinen Antworten im Wissenscheck und passt sich unterwegs an. Pro Abteilung gibt es bis zu drei Sterne, ein Tipp oder mehrere Fehlversuche kosten je einen. Läuft die Zeit ab, geht es trotzdem weiter.</p>
 <div class="row"><button data-a="begin">Fall übernehmen</button></div></div></div>`;
}

function skyline() {
  return `<svg viewBox="0 0 600 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2f7a"/><stop offset="1" stop-color="#ff9a76"/></linearGradient></defs>
 <rect width="600" height="220" fill="url(#sk)"/><circle cx="470" cy="150" r="40" fill="#ffd9a0" opacity=".8"/>
 <g fill="#1d2565"><rect x="20" y="110" width="70" height="110"/><rect x="100" y="80" width="60" height="140"/><rect x="400" y="100" width="80" height="120"/><rect x="500" y="70" width="70" height="150"/></g>
 <rect x="190" y="40" width="190" height="180" fill="#141a4a"/><rect x="190" y="40" width="190" height="10" fill="#27318a"/>
 <text x="285" y="34" text-anchor="middle" font-family="Lexend,system-ui" font-weight="700" font-size="16" fill="#f5f3ee" letter-spacing="3">NORDLICHT</text>
 ${[...Array(24)].map((_, i) => `<rect class="win${i === 9 ? ' red' : ''}" x="${205 + (i % 6) * 28}" y="${62 + Math.floor(i / 6) * 36}" width="18" height="22" rx="2" fill="${i % 3 ? '#ffcf5a' : '#7cc8ff'}" opacity="${i % 4 ? '.9' : '.4'}"/>`).join('')}
 <rect x="0" y="210" width="600" height="10" fill="#0d1136"/></svg>`;
}

function roomV() {
  const g = cur.game;
  const P = ROOMS[g.i];
  const r = cur.puz[g.i];
  const html = `<div class="wrap game">${side()}
 <section class="card ${pz.shake ? 'shake' : ''}"><div class="roomtag"><span>${g.i === 6 ? 'Bonus' : 'Abteilung ' + (g.i + 1) + ' von 6'}</span>${P.room}</div><h2>${P.title}</h2>
 ${pz.done ? '' : P.view(pz).replace('<!--TASK-->', `<div class="task"><b>Deine Aufgabe</b>${P.task(pz)}</div>`)}
 ${pz.good && !pz.done ? `<div class="good" role="status">${pz.good}</div>` : ''}
 ${pz.msg && !pz.done ? `<div class="msg" role="status">${esc(pz.msg)}</div>` : ''}
 ${pz.hint && !pz.done ? `<div class="hintbox"><b>Tipp:</b> ${P.hint}</div>` : ''}
 ${!pz.done && !pz.hint ? `<div class="row" style="margin-top:14px"><button class="link" style="color:#1f5fb8" data-a="hint">Tipp anzeigen (kostet einen Stern)</button></div>` : ''}
 ${
   pz.done
     ? `<div class="learn win" role="status"><div class="row" style="gap:18px;align-items:center">${P.digit != null ? `<span class="digit">${P.digit}</span>` : '<span class="digit">★</span>'}<div><b>${P.digit != null ? `Gelöst! Die ${P.digit} ist Teil des Sperrcodes.` : 'Bonusraum gelöst!'}</b><br>${starStr(r.stars)}</div></div>
 ${pz.extra ? `<div style="margin:14px 0 0">${pz.extra}</div>` : ''}
 <div class="pin big" style="--r:-1.5deg"><span class="small">Neues Beweisstück für die Beweiswand</span><b>${P.card}</b>${P.learn}</div>
 <div class="row" style="margin-top:18px"><button data-a="pznext">${g.i < 5 ? 'Weiter zur nächsten Abteilung' : g.i === 5 ? 'Zurück zur IT-Sicherheit' : 'Zum Finale'}</button></div></div>`
     : ''
 }
 </section></div>
 ${pz.cons ? `<div class="cons" role="alertdialog" aria-labelledby="consh"><div class="consbox"><div class="stamp">Was jetzt passiert wäre</div><h2 id="consh">Oh nein!</h2><p>${pz.cons}</p><p class="small">Zum Glück ist das nur eine Simulation. Spul zurück und versuch es noch einmal.</p><button data-a="consok">Zurückspulen</button></div></div>` : ''}`;
  pz.seen = 1;
  pz.shake = 0;
  return html;
}

function bonusAskV() {
  return `<div class="wrap game">${side()}<section class="card"><div class="roomtag"><span>Zwischenstand</span>IT-Sicherheit</div><h2>Alle sechs Ziffern!</h2>
 ${say({}, ['Stark, du hast den kompletten Sperrcode zusammen!', 'In der Personalabteilung ist mir noch etwas aufgefallen: Die Bewerbungs-KI verhält sich seltsam. Willst du einen Blick in den Bonusraum werfen?']).replace('<!--TASK-->', '')}
 <p class="small" style="color:#555a7a">Der Bonusraum ist freiwillig und bringt bis zu drei Extra-Sterne und ein Beweisstück.</p>
 <div class="row"><button data-a="bonus" data-v="1">Bonusraum betreten</button><button class="ghost" data-a="bonus" data-v="0">Direkt zum Finale</button></div></section></div>`;
}

function finaleV() {
  const g = cur.game;
  const k = g.fin || 0;
  const F = FIN[k];
  return `<div class="wrap game">${side()}<section class="card ${g.fshake ? 'shake' : ''}"><div class="roomtag"><span>Finale ${k + 1} von ${FIN.length}</span>Der Betrüger schlägt zurück</div><h2>Letzte Chance für die Betrüger</h2>
 ${k === 0 ? say({ seen: g.fseen }, ['Die Betrüger merken, dass du ihnen auf der Spur bist. Jetzt versuchen sie alles auf einmal!']).replace('<!--TASK-->', '') : ''}
 <div class="phone scam"><div class="small">${k === 1 ? 'LUMI' : 'Nachricht · +49 152 ••• 7731'}</div><div class="caller">${F.q}</div></div>
 <div style="margin-top:16px">${F.o.map((o, i) => `<button class="fbtn" data-a="fin" data-v="${i}">${o[0]}</button>`).join('')}</div>
 ${g.fmsg ? `<div class="msg" role="status">${esc(g.fmsg)}</div>` : ''}</section></div>
 ${g.fcons ? `<div class="cons" role="alertdialog" aria-labelledby="consh"><div class="consbox"><div class="stamp">Was jetzt passiert wäre</div><h2 id="consh">Oh nein!</h2><p>Die Betrüger haben es geschafft, die Überweisung ist raus. 48.000 € sind weg.</p><p class="small">Nur eine Simulation. Spul zurück!</p><button data-a="fconsok">Zurückspulen</button></div></div>` : ''}`;
}

function codeV() {
  const g = cur.game;
  return `<div class="wrap game">${side()}<section class="card"><div class="roomtag"><span>Zahlungsfreigabe</span>Notfall-Sperre</div><h2>Überweisung stoppen</h2>
 ${say({ seen: 1 }, ['Alle Angriffe abgewehrt! Jetzt nur noch den Notfall-Sperrcode eingeben.']).replace('<!--TASK-->', '')}
 <div class="bignote">${note(CODE.split(''), false)}</div>
 <div class="keypad">${[0, 1, 2, 3, 4, 5].map((i) => `<input inputmode="numeric" maxlength="1" id="k${i}" aria-label="Ziffer ${i + 1}">`).join('')}</div>
 ${g.fmsg ? `<div class="msg" role="status">${g.fmsg}</div>` : ''}
 <div class="row" style="margin-top:16px;justify-content:center"><button data-a="unlock">Überweisung stoppen</button></div></section></div>`;
}

function badges() {
  const g = cur.game,
    P = cur.puz.slice(0, 6);
  return [
    ['Fehlerfrei', 'Kein einziger Fehlversuch', P.every((r) => !r.wrong) && !g.finalWrong && !g.finWrong],
    ['Ohne Tipp', 'Alles ohne Tipps gelöst', P.every((r) => !r.hints)],
    ['Blitzschnell', 'Vor 17:00 Uhr fertig', g.secs < LIMIT],
    ['Bonus geknackt', 'Die Bewerbungs-KI durchschaut', !!cur.puz[6]?.stars],
    ['Gut zugehört', 'Den Anruf angehört', (cur.puz[4].plays || 0) > 0],
  ];
}

function winV() {
  const g = cur.game;
  const st = totalStars();
  const mx = maxStars();
  const [r, t] = rankOf(st, mx);
  const conf = [...Array(36)]
    .map(
      (_, i) =>
        `<i style="left:${(i * 137) % 100}%;--d:${(i % 9) * 0.18}s;--x:${(i % 2 ? 1 : -1) * (20 + ((i * 31) % 60))}px;background:${['#ff7a59', '#7cc8ff', '#ffcf5a', '#fff'][i % 4]}"></i>`
    )
    .join('');
  const ev = ROOMS.filter((p, i) => cur.puz[i]?.stars > 0);
  return `<div class="confetti" aria-hidden="true">${conf}</div><div class="wrap hero"><div class="card">
 <div class="alarm ok">Überweisung gestoppt</div>
 <h2>Fall gelöst!</h2>
 ${say({}, ['Die 48.000 € bleiben bei Nordlicht. Und ich habe heute auch etwas gelernt: mir nicht blind zu vertrauen.']).replace('<!--TASK-->', '')}
 <div class="score"><div><b>${st} / ${mx}</b>Sterne</div><div><b>${Math.floor(g.secs / 60)}:${String(g.secs % 60).padStart(2, '0')}</b>Minuten</div></div>
 <div class="rank"><span class="small">Dein Titel</span><b>${r}</b>${t}</div>
 <div class="badges">${badges()
   .map(
     ([n, d, on]) =>
       `<div class="badge ${on ? 'on' : ''}"><i>${on ? '★' : '·'}</i><b>${n}</b><span>${d}</span></div>`
   )
   .join('')}</div>
 <h3 style="margin-top:22px">Deine Beweiswand</h3>
 <div class="wall">${ev.map((p, i) => `<div class="pin" style="--r:${[-2, 1.5, -1, 2, -1.5, 1, -2][i]}deg"><b>${p.card}</b>${p.learn}</div>`).join('')}</div>
 <div class="row" style="margin-top:20px"><button data-a="topost">Weiter zum letzten Wissenscheck</button></div></div>
 <div>${door(CODE.split(''), true)}</div></div>`;
}

function infoV() {
  return `<div class="wrap"><div class="card info" style="max-width:820px;margin:0 auto">
 <h2>KI im Arbeitsalltag: das Wichtigste in sieben Punkten</h2>
 <p class="muted">Lies dir die Abschnitte in Ruhe durch. Danach folgen noch ein paar Fragen.</p>
 ${INFO.map((s, i) => `<section><h3>${i + 1}. ${s[0]}</h3><p>${s[1]}</p><div class="ex">${s[2]}</div></section>`).join('')}
 <div class="row" style="margin-top:20px"><button data-a="read">Ich habe alles gelesen</button></div></div></div>`;
}

/* Aktionen im Spiel */
function afterAnswer(r) {
  const g = cur.game;
  const rec = cur.puz[g.i];
  if (r.ok) {
    stopVoice();
    pz.done = 1;
    pz.good = '';
    pz.msg = '';
    pz.extra = r.extra;
    rec.t = secs(pz.t0);
    rec.stars = starsOf(rec);
    snd('digit');
  } else if (r.keep) {
    pz.msg = '';
    snd('tap');
    rerender();
    return;
  } else if (r.next) {
    pz.msg = '';
    pz.good = r.good || '';
    snd('ok');
  } else {
    pz.msg = r.msg || '';
    pz.good = '';
    pz.shake = 1;
    rec.wrong++;
    if (r.cons) {
      pz.cons = r.cons;
      rec.cons = (rec.cons || 0) + 1;
      snd('alarm');
    } else snd('bad');
  }
  rerender();
  const m = $('.consbox button') || $('.msg') || $('.learn');
  m && (m.tagName === 'BUTTON' ? m.focus() : m.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
}
const GA = {
  skipintro() {
    cur.game.introSeen = 1;
    $('.stage')?.classList.add('skip');
  },
  begin() {
    const g = cur.game;
    g.introSeen = 1;
    g.t0 ??= now();
    startRoom(0);
  },
  pz(b) {
    afterAnswer(ROOMS[cur.game.i].on(pz, b.dataset.v));
  },
  hint() {
    pz.hint = 1;
    cur.puz[cur.game.i].hints++;
    rerender();
  },
  consok() {
    pz.cons = '';
    rerender();
  },
  pznext() {
    const g = cur.game;
    if (g.i < 5) startRoom(g.i + 1);
    else if (g.i === 5) {
      g.phase = 'bonusask';
      render();
    } else {
      g.phase = 'finale';
      g.fin = 0;
      render();
    }
  },
  bonus(b) {
    const g = cur.game;
    cur.bonus = { played: b.dataset.v === '1' };
    if (cur.bonus.played) startRoom(6);
    else {
      g.phase = 'finale';
      g.fin = 0;
      render();
    }
  },
  fin(b) {
    const g = cur.game;
    const o = FIN[g.fin || 0].o[+b.dataset.v];
    g.fseen = 1;
    if (o[1] === 'ok') {
      g.fmsg = '';
      snd('ok');
      g.fin = (g.fin || 0) + 1;
      if (g.fin >= FIN.length) g.phase = 'code';
      render();
      return;
    }
    g.finWrong = (g.finWrong || 0) + 1;
    g.fshake = 1;
    if (o[1] === 'cons') {
      g.fcons = 1;
      snd('alarm');
    } else {
      g.fmsg = o[1];
      snd('bad');
    }
    rerender();
    g.fshake = 0;
  },
  fconsok() {
    cur.game.fcons = 0;
    rerender();
  },
  unlock(b) {
    const g = cur.game;
    const v = [0, 1, 2, 3, 4, 5].map((i) => $('#k' + i).value.trim()).join('');
    if (v === CODE) {
      g.fmsg = '';
      g.secs = Math.round((now() - g.t0) / 1000);
      g.stars = totalStars();
      app.querySelector('aside svg')?.classList.add('stopped');
      b.disabled = true;
      snd('win');
      setTimeout(() => {
        g.phase = 'won';
        render();
      }, 1400);
    } else {
      g.finalWrong = (g.finalWrong || 0) + 1;
      g.fmsg = 'Falscher Code. Vergleiche mit deinem Sperrcode-Zettel.';
      snd('bad');
      render();
    }
  },
  topost() {
    go('post');
  },
  snd(b) {
    SND.on = !SND.on;
    b.textContent = SND.on ? 'Ton aus' : 'Ton an';
  },
  trans() {
    pz.tr = 1;
    rerender();
  },
  play() {
    const r = cur.puz[cur.game.i];
    if (!TTS) {
      pz.tr = 1;
      rerender();
      return;
    }
    if (pz.playing) {
      stopVoice();
      pz.playing = 0;
      rerender();
      return;
    }
    r.plays = (r.plays || 0) + 1;
    pz.playing = 1;
    rerender();
    const me = pz;
    TTS.speak(PZ[4].text, { language: 'de' })
      .catch(() => {
        me.tr = 1;
      })
      .finally(() => {
        me.playing = 0;
        if (pz === me && st.view === 'learn') rerender();
      });
  },
};
