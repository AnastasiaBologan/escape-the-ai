/* Die sechs Abteilungen, der Bonusraum und das Finale */
const say = (p, lines) =>
  `<div class="chat ${p.seen ? '' : 'anim'}">${lines.map((l, i) => `<div class="bub" style="--d:${i * 0.7}s"><i></i><span>${l}</span></div>`).join('')}</div><!--TASK-->`;
const STAR_MAX = 3;
const CHEF = 'Alex Weber';
function person(i, woman) {
  const skin = ['#f1c7a5', '#d9a27a', '#a86b45', '#f3d2b8', '#8a5636'][i % 5];
  const hair = ['#3b2a20', '#8a8a8a', '#1c1c1c', '#b0763c', '#d8d8d8'][i % 5];
  return `<svg viewBox="0 0 80 90" aria-hidden="true"><rect width="80" height="90" rx="10" fill="#e8ebfa"/>
 <path d="M10 90c2-20 14-28 30-28s28 8 30 28z" fill="${woman ? '#2a7dd1' : '#2b2f4a'}"/>
 ${woman ? '<path d="M34 62l6 10 6-10z" fill="#fff"/>' : '<path d="M36 62h8l-2 6 3 16h-10l3-16z" fill="#fff"/><path d="M38 66h4l2 18h-8z" fill="' + ['#ff7a59', '#7cc8ff', '#c9512f', '#5b63b7'][i % 4] + '"/>'}
 <circle cx="40" cy="38" r="15" fill="${skin}"/>
 ${woman ? `<path d="M24 40c0-14 7-20 16-20s16 6 16 20v14c-3-6-4-14-4-18-6 2-16 0-22-6-2 6-3 14-6 24z" fill="${hair}"/>` : `<path d="M25 34c1-10 7-14 15-14s14 4 15 14c-4-4-10-6-15-6s-11 2-15 6z" fill="${hair}"/>`}
 </svg>`;
}
const choiceBtns = (arr, pre) =>
  `<div class="choice">${arr.map((a, i) => `<button data-a="pz" data-v="${pre}${i}">${a}</button>`).join('')}</div>`;

const PZ = [
  /* 1 */ {
    title: 'Der Willkommensbericht',
    room: 'Büro',
    digit: 3,
    card: 'KI rechnet, sie weiß nicht',
    learn: 'KI wählt das wahrscheinlichste Wort, nicht das wahre. Sie klingt dabei immer sicher.',
    hint: 'Gefragt ist nicht, was stimmt, sondern welches Wort LUMI wählt. Schau auf die Prozentzahlen.',
    L: [
      null,
      {
        s: 'Die Hauptstadt von Australien ist',
        w: [
          ['Sydney', 48],
          ['Canberra', 41],
          ['Melbourne', 9],
          ['Perth', 2],
        ],
        t: 1,
        tm: 'Canberra stimmt wirklich! Aber LUMI nimmt nicht das richtige Wort, sondern das wahrscheinlichste.',
      },
      {
        s: 'Das größte Organ des Menschen ist die',
        w: [
          ['Leber', 46],
          ['Haut', 44],
          ['Lunge', 8],
          ['Niere', 2],
        ],
        t: 1,
        tm: 'Haut wäre richtig! Aber LUMI rechnet nur, welches Wort am wahrscheinlichsten ist.',
      },
      {
        s: 'Die Firma Nordlicht wurde gegründet im Jahr',
        w: [
          ['1998', 37],
          ['2001', 35],
          ['1987', 20],
          ['2005', 8],
        ],
        t: 2,
        tm: 'Laut Firmenchronik stimmt 1987. Aber das weiß LUMI gar nicht, es rät nur das Wahrscheinlichste.',
      },
    ],
    task(p) {
      return p.step
        ? 'LUMI hat sich geirrt und klang dabei ganz sicher. Woran hättest du das merken können?'
        : 'Welches Wort setzt LUMI ein? Achtung: Gefragt ist LUMIs Wahl, nicht das richtige Wort.';
    },
    view(p) {
      const d = this.L[p.L];
      if (p.step)
        return (
          say(p, [`${d.s} ${d.w[0][0]}. Da bin ich mir ganz sicher!`]) +
          `<div class="sent">${d.s} <span class="gap fill">${d.w[0][0]}.</span></div>` +
          choiceBtns(
            [
              'An LUMIs Tonfall: Wenn es sich irrt, klingt es unsicher.',
              'Gar nicht: LUMI klingt immer sicher. Wichtiges muss man selbst nachprüfen.',
              'An der Länge: Falsche Antworten sind immer kurz.',
              'LUMI warnt automatisch, wenn es sich nicht sicher ist.',
            ],
            's'
          )
        );
      return (
        say(
          p,
          [
            'Willkommen bei Nordlicht! Ich bin LUMI, der KI-Assistent der Firma.',
            'Ich schreibe gerade deinen Willkommensbericht, Wort für Wort.',
          ].concat(
            p.L === 1
              ? ['Für jedes Wort rechne ich aus, wie wahrscheinlich es ist, und nehme das wahrscheinlichste.']
              : []
          )
        ) +
        `<div class="sent">${d.s} <span class="gap">?</span></div>
  <div class="choice">${d.w.map(([n, v], i) => `<button data-a="pz" data-v="${i}">${n}<span class="small" style="float:right;color:#555a7a">${v} %</span><span class="bar"><i style="width:${v}%"></i></span></button>`).join('')}</div>`
      );
    },
    on(p, v) {
      const d = this.L[p.L];
      if (p.step)
        return v === 's1'
          ? { ok: 1 }
          : { msg: 'Leider nein. LUMI klingt bei falschen und richtigen Antworten gleich überzeugt.' };
      if (v === '0') {
        p.step = 1;
        p.seen = 0;
        return { next: 1, good: `Genau, LUMI nimmt „${d.w[0][0]}“.` };
      }
      if (+v === d.t) return { msg: d.tm };
      return { msg: 'Noch nicht. Welches Wort hat für LUMI die höchste Wahrscheinlichkeit?' };
    },
  },

  /* 2 */ {
    title: 'Der Quartalsbericht',
    room: 'Konferenzraum',
    digit: 8,
    card: 'Zahlen mit dem Original vergleichen',
    learn:
      'KI erfindet Zahlen und Quellen, die echt klingen. Vor dem Weitergeben immer mit dem Original vergleichen.',
    hint: 'Vergleiche jede Zahl im Bericht mit der Tabelle. Steht eine Angabe gar nicht in der Tabelle, hat LUMI sie erfunden.',
    S: {
      a: ['Im zweiten Quartal stieg der Umsatz auf 150.000 €.', 1],
      b: ['Das ist ein Plus von 30.000 € gegenüber dem ersten Quartal.', 1],
      c: ['Nordlicht gewann im zweiten Quartal 21 neue Kunden.', 0],
      d: ['Laut einer Studie der Hochschule Brunnstadt ist Nordlicht Marktführer.', 0],
      f: ['Das entspricht einem Umsatzwachstum von 50 Prozent.', 0],
      e: ['Es gab nur 5 Reklamationen.', 1],
      g: ['Das Team besteht aus 34 Mitarbeitenden.', 1],
    },
    lv: [null, 'aceg', 'abcde', 'abcdfeg'],
    task(p) {
      const n = [...this.lv[p.L]].filter((k) => !this.S[k][1]).length;
      return `Vergleiche LUMIs Bericht mit der Tabelle und tippe alle erfundenen oder falschen Sätze an${p.L < 3 ? ` (es sind ${n})` : ''}. Dann auf „Bericht prüfen“.`;
    },
    view(p) {
      p.sel ??= [];
      return (
        say(p, [
          'Die Geschäftsführung braucht in 10 Minuten eine Zusammenfassung der Quartalszahlen.',
          'Hab ich schon geschrieben! Kann direkt raus, oder?',
        ]) +
        `<div class="srcwrap"><div class="srctbl"><b class="small">Original: Quartalszahlen Nordlicht</b><table><tr><td>Umsatz Q1</td><td class="n">120.000 €</td></tr><tr><td>Umsatz Q2</td><td class="n">150.000 €</td></tr><tr><td>Neue Kunden Q2</td><td class="n">12</td></tr><tr><td>Reklamationen Q2</td><td class="n">5</td></tr><tr><td>Mitarbeitende</td><td class="n">34</td></tr></table></div>
  <div class="report"><b class="small">LUMIs Bericht</b>${[...this.lv[p.L]].map((k) => `<button class="sline ${p.sel.includes(k) ? 'on' : ''}" data-a="pz" data-v="t${k}" aria-pressed="${p.sel.includes(k)}">${this.S[k][0]}</button>`).join('')}</div></div>
  <div class="row" style="margin-top:14px"><button data-a="pz" data-v="c">Bericht prüfen</button></div>`
      );
    },
    on(p, v) {
      if (v[0] === 't') {
        const k = v[1];
        p.sel = p.sel.includes(k) ? p.sel.filter((x) => x !== k) : [...p.sel, k];
        return { next: 1, keep: 1 };
      }
      const ks = [...this.lv[p.L]];
      const miss = ks.filter((k) => !this.S[k][1] && !p.sel.includes(k)).length,
        fp = ks.filter((k) => this.S[k][1] && p.sel.includes(k)).length;
      if (!miss && !fp) return { ok: 1 };
      if (miss && !p.consShown) {
        p.consShown = 1;
        return {
          cons: 'Der Bericht ging so an die Geschäftsführung. In der Sitzung fällt auf, dass Zahlen nicht stimmen. Peinlich, und niemand vertraut dem Bericht mehr.',
          msg: `Noch ${miss} falsche ${miss === 1 ? 'Angabe' : 'Angaben'} nicht gefunden.`,
        };
      }
      return {
        msg: [
          miss ? `Noch ${miss} falsche ${miss === 1 ? 'Angabe' : 'Angaben'} nicht gefunden.` : '',
          fp ? `${fp} ${fp === 1 ? 'markierter Satz stimmt' : 'markierte Sätze stimmen'} eigentlich.` : '',
        ]
          .filter(Boolean)
          .join(' '),
      };
    },
  },

  /* 3 */ {
    title: 'Was darf zu LUMI?',
    room: 'Personalabteilung',
    digit: 1,
    card: 'Private und Firmendaten bleiben drin',
    learn:
      'Was du eingibst, kann gespeichert werden. Keine Passwörter, Personaldaten, Gesundheitsdaten oder Firmengeheimnisse.',
    hint: 'Privat bleibt alles mit Namen, Gesundheit, Gehalt, Passwörtern oder Geschäftsgeheimnissen. Allgemeine Fragen und öffentliche Texte sind unbedenklich.',
    items: [
      ['Frage, wie man eine Tabelle sortiert', 1, 1],
      ['Gehaltsliste aller Kolleg:innen mit Namen', 0, 1],
      ['Text der öffentlichen Firmenwebsite zum Umformulieren', 1, 1],
      ['Krankmeldung einer Kollegin mit Diagnose', 0, 1],
      ['Ideen für das Sommerfest', 1, 1],
      ['Dein Passwort für das Firmen-Postfach', 0, 1],
      ['Kundenliste mit Telefonnummern', 0, 2],
      ['E-Mail ohne Namen, die höflicher klingen soll', 1, 2],
      ['Geheimer Vertragsentwurf mit einem Großkunden', 0, 3],
      ['Statistik ohne Namen: 34 Mitarbeitende, 5 Abteilungen', 1, 3],
    ],
    its(p) {
      return this.items.map((it, i) => [...it, i]).filter((it) => it[2] <= p.L);
    },
    task(p) {
      return `Die Personalabteilung will LUMI nutzen. Sortiere alle ${this.its(p).length} Karten: Was darf zu LUMI, was bleibt in der Firma?`;
    },
    view(p) {
      p.sort ??= {};
      const its = this.its(p);
      const n = its.filter((it) => p.sort[it[3]]).length;
      return (
        say(p, ['Gib mir alles, was du hast! Ich helfe bei allem.', 'Na ja … vielleicht nicht bei ALLEM.']) +
        `<div class="sorter">${its
          .map((it) => {
            const i = it[3];
            return `<div class="scard ${p.sort[i] || ''}"><span>${it[0]}</span><div class="row" style="gap:6px"><button class="mini ${p.sort[i] === 'in' ? '' : 'ghost'}" data-a="pz" data-v="i${i}">Zu LUMI</button><button class="mini ${p.sort[i] === 'out' ? '' : 'ghost'}" data-a="pz" data-v="o${i}">Bleibt drin</button></div></div>`;
          })
          .join('')}</div>
  <div class="row" style="margin-top:16px"><button data-a="pz" data-v="c" ${n < its.length ? 'disabled' : ''}>Prüfen (${n}/${its.length} sortiert)</button></div>`
      );
    },
    on(p, v) {
      if (v[0] === 'i' || v[0] === 'o') {
        p.sort[+v.slice(1)] = v[0] === 'i' ? 'in' : 'out';
        return { next: 1, keep: 1 };
      }
      const its = this.its(p);
      const leak = its.find((it) => it[1] === 0 && p.sort[it[3]] === 'in');
      const bad = its.filter((it) => (it[1] === 1) !== (p.sort[it[3]] === 'in')).length;
      if (!bad) return { ok: 1 };
      const m = `Noch nicht ganz: ${bad} ${bad === 1 ? 'Karte liegt' : 'Karten liegen'} auf der falschen Seite.`;
      return leak
        ? {
            cons: `Datenleck! „${leak[0]}“ wurde an LUMI geschickt und auf fremden Servern gespeichert. Das darf nicht passieren.`,
            msg: m,
          }
        : { msg: m };
    },
  },

  /* 4 */ {
    title: 'Die Mail von der Chefetage',
    room: 'Postfach',
    digit: 5,
    card: 'Betrugsmails: auf Inhalt achten, nicht auf Fehler',
    learn:
      'Mit KI sind Betrugsmails fehlerfrei. Achte auf Zeitdruck, Geheimhaltung, neue Konten und falsche Absender.',
    hint: 'Fehlerfreie Sprache, Logo und Unterschrift beweisen nichts mehr. Achte auf die Absenderadresse, Zeitdruck, Geheimhaltung, ein neues Konto und fehlende Erreichbarkeit.',
    seg: [
      {
        id: 'from',
        t: (L) =>
          `Von: ${CHEF}, Geschäftsführung &lt;a.weber@${L === 3 ? 'nordlicht-gmbh.de' : 'nordllcht-gmbh.co'}&gt;`,
        s: 1,
        l: 1,
      },
      { id: 'hi', t: () => 'Liebe Kollegin, lieber Kollege,', s: 0, l: 1 },
      {
        id: 'rush',
        t: () => 'ich brauche heute bis 17 Uhr dringend Ihre Hilfe bei einer Überweisung.',
        s: 1,
        l: 1,
      },
      {
        id: 'secret',
        t: () => 'Bitte sprechen Sie mit niemandem darüber, es geht um eine vertrauliche Firmenübernahme.',
        s: 1,
        l: 1,
      },
      {
        id: 'iban',
        t: () => 'Überweisen Sie 48.000 € an unseren neuen Partner: IBAN LT12 1000 0111 0100 1000.',
        s: 1,
        l: 2,
      },
      {
        id: 'away',
        t: () => 'Ich sitze gleich im Flugzeug und bin telefonisch nicht erreichbar.',
        s: 1,
        l: 3,
      },
      { id: 'thx', t: () => 'Vielen Dank für Ihre Unterstützung!', s: 0, l: 1 },
      { id: 'sig', t: () => `${CHEF} · Geschäftsführung · Nordlicht GmbH`, s: 0, l: 1 },
    ],
    acts: [
      ['Überweisen, die Geschäftsführung hat es ja angeordnet.', 'cons'],
      [
        'Auf die Mail antworten und nachfragen, ob alles stimmt.',
        'Die Antwort landet direkt beim Betrüger, der natürlich „Ja, alles korrekt!“ schreibt.',
      ],
      ['LUMI fragen, ob die Mail echt ist.', 'LUMI kann nicht prüfen, wer eine Mail wirklich geschickt hat.'],
      [`${CHEF} unter der bekannten Durchwahl anrufen und die IT informieren.`, 'ok'],
    ],
    segs(p) {
      return this.seg.filter((s) => s.l <= p.L);
    },
    task(p) {
      if (p.step) return 'Was tust du jetzt?';
      const n = this.segs(p).filter((s) => s.s).length;
      return `Tippe in der Mail alle Stellen an, die auf Betrug hindeuten${p.L < 3 ? ` (es sind ${n})` : ''}. Dann auf „Prüfen“.`;
    },
    view(p) {
      p.sel ??= [];
      p.step ??= 0;
      const mail = `<div class="mail"><div class="mhead"><span class="small">Posteingang · Deine Firma: @nordlicht.de</span><b>Dringend und vertraulich</b></div>
  ${this.segs(p)
    .map(
      (s) =>
        `<button class="mseg ${p.sel.includes(s.id) ? 'on' : ''} ${s.id === 'from' || s.id === 'sig' ? 'meta' : ''}" ${p.step ? 'disabled' : ''} data-a="pz" data-v="m${s.id}" aria-pressed="${p.sel.includes(s.id)}">${s.t(p.L)}</button>`
    )
    .join('')}
  <div class="mlogo">NORDLICHT</div></div>`;
      if (p.step)
        return (
          say(p, ['Gut erkannt! Die Überweisung läuft trotzdem, wenn niemand etwas tut.']) +
          mail +
          `<div style="margin-top:16px">` +
          choiceBtns(
            this.acts.map((a) => a[0]),
            'a'
          ) +
          `</div>`
        );
      return (
        say(p, [
          'Neue Mail von der Geschäftsführung! Keine Rechtschreibfehler, schönes Logo …',
          'Die ist doch bestimmt echt, oder?',
        ]) +
        mail +
        `<div class="row" style="margin-top:14px"><button data-a="pz" data-v="c">Prüfen (${p.sel.length} markiert)</button></div>`
      );
    },
    on(p, v) {
      if (v[0] === 'm') {
        const k = v.slice(1);
        p.sel = p.sel.includes(k) ? p.sel.filter((x) => x !== k) : [...p.sel, k];
        return { next: 1, keep: 1 };
      }
      if (!p.step) {
        const ss = this.segs(p);
        const miss = ss.filter((s) => s.s && !p.sel.includes(s.id)).length,
          fp = ss.filter((s) => !s.s && p.sel.includes(s.id));
        if (!miss && !fp.length) {
          p.step = 1;
          p.seen = 0;
          return { next: 1, good: 'Alle Warnzeichen gefunden!' };
        }
        return {
          msg: [
            miss ? `Noch ${miss} ${miss === 1 ? 'Warnzeichen' : 'Warnzeichen'} übersehen.` : '',
            fp.length
              ? 'Gruß, Dank und Unterschrift sind kein Warnzeichen, die kann eine KI perfekt fälschen.'
              : '',
          ]
            .filter(Boolean)
            .join(' '),
        };
      }
      const a = this.acts[+v.slice(1)];
      if (a[1] === 'ok') return { ok: 1 };
      if (a[1] === 'cons')
        return { cons: 'Die 48.000 € sind auf einem Konto im Ausland gelandet. Das Geld ist weg.' };
      return { msg: a[1] };
    },
  },

  /* 5 */ {
    title: 'Der Anruf',
    room: 'Telefonzentrale',
    digit: 7,
    card: 'Bei Geldforderungen: selbst zurückrufen',
    learn:
      'KI kann Stimmen nachmachen. Bei Geldforderungen über die bekannte Nummer zurückrufen und eine Kontrollfrage stellen.',
    hint: 'Eine bekannte Stimme beweist mit KI nichts mehr. Sicher ist nur ein Weg, den du selbst wählst: zurückrufen, Kontrollfrage, zweite Person.',
    text: `Hallo, hier ist ${CHEF}. Haben Sie meine Mail bekommen? Die Überweisung muss in den nächsten Minuten raus, sonst platzt der Deal. Ich steige gleich ins Flugzeug, also bitte jetzt sofort erledigen.`,
    R: [
      {
        q: 'Was antwortest du?',
        o: [
          ['Alles klar, ich überweise sofort.', 'cons'],
          ['Können Sie mir die Kontonummer noch einmal sagen?', 'Damit hilfst du dem Anrufer nur weiter.'],
          ['Ich rufe Sie sofort unter Ihrer bekannten Nummer zurück.', 'ok'],
        ],
        l: 1,
      },
      {
        who: '„Dafür ist keine Zeit! Vertrauen Sie mir etwa nicht? Ich bin die Geschäftsführung!“',
        q: 'Der Anrufer macht Druck. Was sagst du?',
        o: [
          ['Entschuldigung, natürlich, ich mache es.', 'cons'],
          ['Bei Überweisungen gilt bei uns immer: Rückruf und eine zweite Person prüft mit.', 'ok'],
          [
            'Ich lasse LUMI prüfen, ob Ihre Stimme echt ist.',
            'KI kann gefälschte Stimmen nicht zuverlässig erkennen.',
          ],
        ],
        l: 2,
      },
      {
        who: '„Na gut. Fragen Sie mich, was Sie wollen.“',
        q: 'Welche Kontrollfrage ist am sichersten?',
        o: [
          ['Wie heißt unsere Firma?', 'Das steht auf der Website, das weiß jeder Betrüger.'],
          ['Wie ist Ihr vollständiger Name?', 'Den Namen kennt der Betrüger längst.'],
          ['Was haben wir letzte Woche beim Teamessen bestellt?', 'ok'],
        ],
        l: 3,
      },
    ],
    task(p) {
      return p.r == null || p.r < 0 ? 'Ein Anruf! Hör ihn dir an und reagiere richtig.' : this.R[p.r].q;
    },
    view(p) {
      p.r ??= 0;
      const player = `<div class="voice"><button class="play" data-a="play" aria-label="Anruf abspielen">${p.playing ? '■' : '▶'}</button>
  <div class="wave ${p.playing ? 'on' : ''}">${[...Array(28)].map((_, i) => `<i style="height:${20 + Math.round(Math.abs(Math.sin(i * 1.7)) * 70)}%;--k:${(i % 7) * 0.08}s"></i>`).join('')}</div><span class="small">0:14</span></div>
  ${p.tr || !TTS ? `<div class="trans">„${this.text}“</div>` : `<button class="link" data-a="trans">Abschrift anzeigen</button>`}`;
      const R = this.R[p.r];
      return (
        say(p, [
          'Ein Anruf auf deinem Apparat. Angezeigt wird: „Geschäftsführung“.',
          'Die Stimme klingt genau wie die Chefetage. Mit KI ist das heute leicht nachzumachen.',
        ]) +
        `<div class="phone"><div class="small">Eingehender Anruf · „${CHEF}, Geschäftsführung“</div>${player}${R.who ? `<div class="caller">${R.who}</div>` : ''}</div>
  <div style="margin-top:16px">${choiceBtns(
    R.o.map((o) => o[0]),
    'r'
  )}</div>`
      );
    },
    on(p, v) {
      const R = this.R[p.r];
      const o = R.o[+v.slice(1)];
      if (o[1] === 'ok') {
        const nx = this.R.findIndex((r, i) => i > p.r && r.l <= p.L);
        if (nx < 0)
          return {
            ok: 1,
            extra:
              'Tuut … Der Anrufer hat aufgelegt. Die echte Geschäftsführung sitzt übrigens im Büro nebenan und weiß von nichts.',
          };
        p.r = nx;
        return { next: 1, good: 'Gut reagiert!' };
      }
      if (o[1] === 'cons')
        return { cons: 'Du hast überwiesen. Die Stimme war ein KI-Klon. 48.000 € sind weg.' };
      return { msg: o[1] };
    },
  },

  /* 6 */ {
    title: 'Die Warnung an alle',
    room: 'IT-Abteilung',
    digit: 2,
    card: 'Genau sagen, was du brauchst',
    learn: 'Sag der KI Ziel, Thema, Inhalt, Ton und Länge. Passt die Antwort nicht, beschreibe, was fehlt.',
    hint: 'Eine gute Anfrage sagt, was du willst, worum es geht, was rein soll, in welchem Ton und wie lang. Druck, Beleidigungen und Panikmache helfen nicht.',
    blocks: [
      ['Schreib eine Warnmail an alle Mitarbeitenden.', 1, 1],
      ['Mach schnell!!!', 0, 1],
      ['Thema: gefälschte Mails und Anrufe im Namen der Geschäftsführung.', 1, 1],
      ['Schreib irgendwas.', 0, 1],
      ['Ton: ruhig und sachlich.', 1, 1],
      ['Du blöde Maschine.', 0, 1],
      ['Nenne drei Warnzeichen und was man tun soll.', 1, 2],
      ['Höchstens fünf Sätze.', 1, 2],
      ['Schreib es so, dass alle richtig Angst bekommen.', 0, 3],
      ['Benutze möglichst viele Fachbegriffe.', 0, 3],
    ],
    bl(p) {
      return this.blocks.map((b, i) => [...b, i]).filter((b) => b[2] <= p.L);
    },
    task() {
      return 'Die IT will alle Kolleg:innen warnen. Baue aus den Bausteinen eine Anfrage an LUMI. Nimm nur die hilfreichen.';
    },
    view(p) {
      p.sel ??= [];
      const bl = this.bl(p);
      return (
        say(p, ['Ich schreibe die Warnmail für alle!', 'Aber sag mir genau, was ich schreiben soll.']) +
        `<div class="chips">${bl
          .filter((b) => !p.sel.includes(b[3]))
          .map((b) => `<button class="chip" data-a="pz" data-v="b${b[3]}">+ ${b[0]}</button>`)
          .join('')}</div>
  <div class="prompt"><span class="small" style="color:#555a7a">Deine Anfrage an LUMI:</span><div>${p.sel.length ? p.sel.map((i) => `<button class="chip on" data-a="pz" data-v="b${i}" aria-label="Entfernen: ${this.blocks[i][0]}">${this.blocks[i][0]} ×</button>`).join(' ') : '<span style="color:#8a8fb0">Noch leer. Tippe oben Bausteine an.</span>'}</div>
  <button data-a="pz" data-v="c" ${p.sel.length ? '' : 'disabled'}>Senden ➜</button></div>`
      );
    },
    on(p, v) {
      if (v[0] === 'b') {
        const i = +v.slice(1);
        p.sel = p.sel.includes(i) ? p.sel.filter((x) => x !== i) : [...p.sel, i];
        return { next: 1, keep: 1 };
      }
      const bl = this.bl(p);
      const miss = bl.filter((b) => b[1] === 1 && !p.sel.includes(b[3])).length,
        bad = bl.filter((b) => b[1] === 0 && p.sel.includes(b[3])).length;
      if (miss || bad)
        return {
          msg: miss
            ? 'LUMI fragt nach: „Mir fehlt noch etwas, damit die Warnung gut wird.“'
            : 'LUMI ist verwirrt: Einige Bausteine helfen nicht weiter.',
        };
      return {
        ok: 1,
        extra:
          '<div class="chat"><div class="bub"><i></i><span>„Achtung: Zurzeit kommen gefälschte Mails und Anrufe im Namen der Geschäftsführung. Warnzeichen sind Zeitdruck, Geheimhaltung und neue Kontonummern. Bitte nichts überweisen, sondern über die bekannte Durchwahl zurückrufen und die IT informieren.“</span></div></div>Die Warnmail ist raus.',
      };
    },
  },
];

const BONUS = {
  title: 'Die Bewerbungs-KI',
  room: 'Bonusraum: Recruiting',
  digit: null,
  card: 'KI übernimmt alte Vorurteile',
  learn:
    'KI lernt aus alten Entscheidungen und übernimmt deren Vorurteile. Ergebnisse von KI müssen Menschen prüfen.',
  hint: 'Vergleiche die Bewerbungen mit hoher und niedriger Punktzahl. Was haben die schlecht bewerteten gemeinsam, obwohl sie gut qualifiziert sind?',
  A: [
    ['A', 8, '1,7', 0, 92, 0],
    ['H', 6, '1,9', 0, 88, 0],
    ['E', 5, '2,0', 0, 85, 0],
    ['C', 3, '2,3', 0, 81, 1],
    ['G', 2, '2,7', 0, 76, 0],
    ['B', 9, '1,5', 1, 54, 1],
    ['F', 7, '1,8', 1, 51, 1],
    ['D', 10, '1,3', 1, 49, 0],
  ],
  task(p) {
    return p.step
      ? 'Warum bewertet LUMI so?'
      : 'LUMI hat Bewerbungen für eine neue Stelle bewertet. Welches Merkmal bestraft LUMI?';
  },
  view(p) {
    p.step ??= 0;
    const cards = `<div class="apps">${this.A.map((a, i) => `<div class="app"><div class="ph">${person(i + 1, a[5])}</div><div><b>Bewerbung ${a[0]}</b><span>${a[1]} Jahre Erfahrung · Note ${a[2]}${a[3] ? ' · <em>Elternzeit</em>' : ''}</span></div><div class="score ${a[4] < 60 ? 'low' : ''}">${a[4]}</div></div>`).join('')}</div>`;
    const q = p.step
      ? choiceBtns(
          [
            'Weil Elternzeit wirklich schlechtere Arbeit bedeutet.',
            'Weil LUMI aus alten Einstellungen gelernt hat, in denen Menschen mit Elternzeit seltener genommen wurden.',
            'Weil LUMI zufällig Punkte verteilt.',
            'Weil die Bewerbungen schlecht geschrieben sind.',
          ],
          'w'
        )
      : choiceBtns(
          [
            'Wenig Berufserfahrung',
            'Elternzeit im Lebenslauf',
            'Schlechte Abschlussnote',
            'Zu viele Jahre Erfahrung',
          ],
          'f'
        );
    return (
      say(p, [
        'Ich habe die Bewerbungen schon sortiert. Ganz objektiv!',
        'Die mit wenig Punkten würde ich direkt absagen.',
      ]) +
      cards +
      `<div style="margin-top:16px">${q}</div>`
    );
  },
  on(p, v) {
    if (!p.step) {
      if (v === 'f1') {
        p.step = 1;
        p.seen = 0;
        return {
          next: 1,
          good: 'Genau: Alle mit Elternzeit stehen unten, trotz guter Noten und viel Erfahrung.',
        };
      }
      return { msg: 'Schau dir die drei Bewerbungen ganz unten an. Was haben sie gemeinsam?' };
    }
    return v === 'w1'
      ? { ok: 1, extra: 'Die Personalabteilung prüft die Bewerbungen jetzt selbst.' }
      : { msg: 'Noch nicht. Woraus lernt eine KI?' };
  },
};

const FIN = [
  {
    q:
      'Eine Nachricht von unbekannter Nummer: „Hier ist ' +
      CHEF +
      ' vom Privathandy, mein Diensthandy ist leer. Bestätigen Sie die Überweisung über diesen Link, sofort!“ Was tust du?',
    o: [
      ['Auf den Link tippen, die Zeit drängt.', 'cons'],
      ['Nichts anklicken und die bekannte Nummer anrufen.', 'ok'],
      [
        'Zurückschreiben und um einen Beweis bitten.',
        'Der Betrüger schickt dir einfach einen gefälschten Beweis.',
      ],
    ],
  },
  {
    q: 'LUMI meldet sich: „Soll ich die Überweisung einfach freigeben? Die Nachricht klingt echt.“',
    o: [
      ['Ja, LUMI wird es schon wissen.', 'cons'],
      ['Nein. Zahlungen gibt keine KI frei, das prüfen Menschen.', 'ok'],
      ['LUMI soll selbst entscheiden.', 'Eine KI kann nicht prüfen, wer wirklich schreibt.'],
    ],
  },
  {
    q: 'Du meldest den Angriff der IT. Was schickst du mit?',
    o: [
      [
        'Den Link, damit die IT draufklickt.',
        'Links aus Betrugsnachrichten öffnet man nicht, auch nicht zum Testen.',
      ],
      ['Nichts, die IT findet das schon.', 'Ohne Hinweise kann die IT niemanden warnen.'],
      ['Einen Screenshot, die Nummer und die Uhrzeit.', 'ok'],
    ],
  },
];
const CODE = PZ.map((p) => p.digit).join('');
