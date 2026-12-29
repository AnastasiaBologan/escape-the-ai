/* Kleine Helfer für DOM, Text und Zahlen */
const $ = (s) => document.querySelector(s);
const app = $('#app');
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );
const now = () => performance.now();
const secs = (t) => Math.round((now() - t) / 1000);
const withTimeout = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(() => r(null), ms))]);
const avg = (a) => {
  a = a.filter((x) => typeof x === 'number' && !isNaN(x));
  return a.length ? a.reduce((s, x) => s + x, 0) / a.length : null;
};
const f1 = (x) => (x == null ? '–' : x.toFixed(1).replace('.', ','));
const pct = (x) => (x == null ? '–' : Math.round(x * 100) + ' %');

/* Tabellen am Handy: Zellen mit der Spaltenüberschrift beschriften */
new MutationObserver(() => {
  for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
    let i = 0,
      p = c;
    while ((p = p.previousElementSibling)) i += p.colSpan;
    c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '';
  }
}).observe(document, { childList: true, subtree: true });
