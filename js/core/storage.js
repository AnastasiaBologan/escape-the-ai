/* Speichern: Supabase (GitHub-Version), claude.ai-Datenbank oder lokal im Browser */
const CFG = Object.assign({ supabaseUrl: '', supabaseKey: '' }, window.ESCAPE_CONFIG || {});
const SB = !!(CFG.supabaseUrl && CFG.supabaseKey);
const sbH = () => ({
  apikey: CFG.supabaseKey,
  Authorization: 'Bearer ' + CFG.supabaseKey,
  'Content-Type': 'application/json',
});
const LS = 'escape-ai-sessions';
const loadLocal = () => {
  try {
    return JSON.parse(localStorage.getItem(LS) || '[]');
  } catch {
    return [];
  }
};
const saveLocal = (a) => {
  try {
    localStorage.setItem(LS, JSON.stringify(a));
    return true;
  } catch {
    return false;
  }
};
const dbP = (window.claude?.use ? window.claude.use('db') : Promise.resolve(null)).catch(() => null);

function clean(c) {
  const r = JSON.parse(JSON.stringify(c));
  delete r.t;
  delete r.saved;
  delete r.agree;
  for (const k of ['fmsg', 't0', 'introSeen', 'fseen', 'fcons', 'fshake', 'fin']) delete r.game[k];
  return r;
}

async function push(rec) {
  try {
    if (SB) {
      const r = await fetch(CFG.supabaseUrl.replace(/\/$/, '') + '/rest/v1/sessions', {
        method: 'POST',
        headers: { ...sbH(), Prefer: 'return=minimal' },
        body: JSON.stringify({ id: rec.id, data: rec }),
      });
      if (!r.ok && r.status !== 409) return false;
    } else {
      const db = await withTimeout(dbP, 8000);
      if (!db) return false;
      await db.doc('sessions/' + rec.id).set(rec);
    }
    const loc = loadLocal();
    const x = loc.find((s) => s.id === rec.id);
    if (x) {
      x.synced = true;
      saveLocal(loc);
    }
    return true;
  } catch {
    return false;
  }
}
