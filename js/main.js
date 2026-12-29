/* Ablauf der Sitzung, Eingaben und Start */
function render() {
  app.innerHTML = V[st.view]();
  steps();
  if (st.view === 'admin') admin();
  if (st.view === 'learn' && cur.cond === 'game' && cur.game.phase === 'code') {
    const k = $('#k0');
    k && k.focus();
  }
  window.scrollTo(0, 0);
}
function rerender() {
  const y = window.scrollY;
  app.innerHTML = V[st.view]();
  steps();
  window.scrollTo(0, y);
}

function newSession() {
  const loc = loadLocal().filter((s) => !s.trial && !s.aborted);
  let cond = st.mode;
  if (cond === 'auto') {
    const g = loc.filter((s) => s.cond === 'game').length,
      i = loc.filter((s) => s.cond === 'info').length;
    cond = g < i ? 'game' : i < g ? 'info' : Math.random() < 0.5 ? 'game' : 'info';
  }
  const id =
    'P' +
    Date.now().toString(36).toUpperCase().slice(-5) +
    Math.random().toString(36).slice(2, 5).toUpperCase();
  cur = {
    id,
    created: new Date().toLocaleString('de-DE'),
    ts: Date.now(),
    trial: st.trial,
    cond,
    order: Math.random() < 0.5 ? ['A', 'B'] : ['B', 'A'],
    code: '',
    agree: false,
    bg: {},
    selfpre: [],
    selfpost: [],
    preAns: [],
    postAns: [],
    fb: {},
    puz: [0, 1, 2, 3, 4, 5, 6].map(() => ({ t: 0, wrong: 0, hints: 0, stars: 0, level: 0 })),
    game: { i: 0, phase: 'intro', finalWrong: 0, secs: 0, stars: 0 },
    dur: {},
    t: {},
  };
  go('consent');
}

function go(v) {
  err = '';
  if (cur) {
    const t = now();
    if (cur.t.v) cur.dur[cur.t.v] = (cur.dur[cur.t.v] || 0) + secs(cur.t.s);
    cur.t = { v, s: t };
  }
  st.view = v;
  if (v === 'learn' && cur.cond === 'game') {
    cur.level = baseLevel(score('pre').reduce((a, b) => a + b, 0));
    cur.game.phase = 'intro';
  }
  render();
}

function startPz() {
  pz = { t0: now() };
}
function askAbort() {
  $('#modal').innerHTML =
    `<div class="cons" role="alertdialog" aria-labelledby="abh"><div class="consbox" style="border-top-color:#4b52a0"><h2 id="abh">Wirklich aufhören?</h2>
 <p>Kein Problem, du musst nichts begründen. Deine bisherigen Antworten werden gelöscht. Wir speichern nur, an welcher Stelle abgebrochen wurde.</p>
 <div class="row"><button data-a="abortno">Weitermachen</button><button class="ghost" style="color:var(--pink)" data-a="abortyes">Ja, abbrechen</button></div></div></div>`;
  $('[data-a=abortno]')?.focus();
}
function closeModal() {
  $('#modal').innerHTML = '';
}
async function doAbort() {
  closeModal();
  if (!cur) return;
  stopVoice();
  const rec = {
    id: cur.id,
    ts: cur.ts,
    created: cur.created,
    trial: cur.trial,
    cond: cur.cond,
    aborted: true,
    abortedAt: st.view,
    abortedRoom: st.view === 'learn' && cur.cond === 'game' ? cur.game.i : null,
    abortedMin: Math.round((Date.now() - cur.ts) / 6000) / 10,
  };
  cur = null;
  pz = null;
  st.view = 'aborted';
  render();
  const loc = loadLocal();
  loc.push(rec);
  saveLocal(loc);
  push(rec);
}

const req = {
  consent() {
    cur.code = ($('#pcode').value || '').trim().slice(0, 12);
    cur.agree = $('#agree').checked;
    return cur.agree ? '' : 'Bitte bestätige, dass du freiwillig mitmachst.';
  },
  bg() {
    const b = cur.bg;
    return [b.age, b.field, b.use, b.tech].some((x) => x == null) ? 'Bitte beantworte alle Fragen.' : '';
  },
  selfPre() {
    return SELF.some((_, i) => cur.selfpre[i] == null) ? 'Bitte beantworte alle Aussagen.' : '';
  },
  selfPost() {
    return SELF.some((_, i) => cur.selfpost[i] == null) ? 'Bitte beantworte alle Aussagen.' : '';
  },
  pre() {
    return [0, 1, 2, 3, 4, 5].some((i) => cur.preAns[i] == null)
      ? 'Bitte beantworte alle Fragen, notfalls mit „' + DK + '“.'
      : '';
  },
  post() {
    return [0, 1, 2, 3, 4, 5].some((i) => cur.postAns[i] == null)
      ? 'Bitte beantworte alle Fragen, notfalls mit „' + DK + '“.'
      : '';
  },
  fb() {
    return FB.some((_, i) => cur.fb['r' + i] == null) ? 'Bitte bewerte alle vier Aussagen.' : '';
  },
};

function next() {
  const v = st.view;
  const e = req[v]?.();
  if (e) {
    err = e;
    rerender();
    const el = document.querySelector('.err');
    el && el.scrollIntoView({ block: 'center' });
    return;
  }
  if (v === 'fb') {
    finish();
    return;
  }
  go(FLOW[FLOW.indexOf(v) + 1]);
}

function score(w) {
  const ver = w === 'pre' ? cur.order[0] : cur.order[1];
  return TEST[ver].map((it, i) => (cur[w + 'Ans'][i] === it.c ? 1 : 0));
}

async function finish() {
  cur.fb.take = ($('#take')?.value || '').trim();
  cur.fb.hard = ($('#hard')?.value || '').trim();
  cur.preItems = score('pre');
  cur.postItems = score('post');
  cur.preScore = cur.preItems.reduce((a, b) => a + b, 0);
  cur.postScore = cur.postItems.reduce((a, b) => a + b, 0);
  cur.saved = '';
  go('done');
  const rec = clean(cur);
  const loc = loadLocal();
  loc.push(rec);
  saveLocal(loc);
  cur.saved = 'local';
  const ok = await push(rec);
  if (ok) cur.saved = 'db';
  if (st.view === 'done') rerender();
}

function setK(k, val) {
  const [a, b] = k.split('.');
  if (a === 'bg' || a === 'fb') {
    cur[a][b] = b === 'take' || b === 'hard' ? val : +val;
  } else if (a === 'selfpre' || a === 'selfpost' || a === 'preAns' || a === 'postAns') {
    cur[a][+b] = +val;
  } else if (a.startsWith('fb')) {
    cur.fb[b] = +val;
  }
}

/* Antworten: Schlüssel fb.r0 usw. */
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.k) {
    setK(t.dataset.k, t.type === 'radio' ? t.value : t.value);
    if (err && req[st.view] && !req[st.view]()) {
      err = '';
      const el = $('.err');
      el && el.remove();
    }
  }
  if (t.id === 'mode') st.mode = t.value;
  if (t.id === 'trial') st.trial = t.checked;
  if (t.dataset.a === 'pzt') {
    const i = +t.dataset.v;
    pz.sel ??= [];
    pz.sel = t.checked ? [...pz.sel, i] : pz.sel.filter((x) => x !== i);
    pz.msg = '';
  }
});

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]');
  if (!b || b.dataset.a === 'pzt') return;
  const a = b.dataset.a;
  if (a === 'new') newSession();
  else if (a === 'abortask') askAbort();
  else if (a === 'abortno') closeModal();
  else if (a === 'abortyes') doAbort();
  else if (a === 'teamkey') {
    const v = $('#tkey').value.trim();
    if (v) {
      try {
        sessionStorage.setItem('escape-team-key', v);
      } catch {}
      TKEY = v;
      admin();
    }
  } else if (a === 'teamkeyreset') {
    try {
      sessionStorage.removeItem('escape-team-key');
    } catch {}
    TKEY = '';
    admin();
  } else if (a === 'admin') {
    st.view = 'admin';
    cur = null;
    render();
  } else if (a === 'home') {
    cur = null;
    st.view = 'start';
    render();
  } else if (a === 'abort' || a === 'abortok') {
    cur = null;
    st.view = 'start';
    render();
  } else if (a === 'next') next();
  else if (a === 'read') go('post');
  else if (GA[a]) GA[a](b);
  else if (a === 'csv') exportCsv(b);
  else if (a === 'copy') copyCsv(b);
  else if (a === 'delask') {
    $('#delbox').hidden = false;
  } else if (a === 'delno') {
    $('#delbox').hidden = true;
  } else if (a === 'delyes') {
    saveLocal([]);
    admin();
  }
});

document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id && /^k\d$/.test(t.id)) {
    t.value = t.value.replace(/\D/g, '').slice(0, 1);
    if (t.value) {
      const n = $('#k' + (+t.id[1] + 1));
      n && n.focus();
    }
  }
  if (t.dataset.k === 'fb.take' || t.dataset.k === 'fb.hard') setK(t.dataset.k, t.value);
});
document.addEventListener('keydown', (e) => {
  const t = e.target;
  if (e.key === 'Escape' && $('#modal').innerHTML) closeModal();
  if (t.id && /^k\d$/.test(t.id)) {
    if (e.key === 'Backspace' && !t.value) {
      const p = $('#k' + (+t.id[1] - 1));
      p && p.focus();
    }
    if (e.key === 'Enter') $('[data-a=unlock]')?.click();
  }
});

render();
