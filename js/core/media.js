/* Töne und Vorlesen der Sprachnachricht */
const SND = { on: true, ctx: null };
function snd(kind) {
  if (!SND.on) return;
  try {
    SND.ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    const c = SND.ctx,
      t = c.currentTime;
    const seq =
      {
        ok: [
          [523, 0.0],
          [659, 0.09],
          [784, 0.18],
        ],
        bad: [
          [196, 0],
          [165, 0.12],
        ],
        tap: [[880, 0]],
        win: [
          [523, 0],
          [659, 0.12],
          [784, 0.24],
          [1047, 0.36],
        ],
        alarm: [
          [880, 0],
          [660, 0.15],
          [880, 0.3],
          [660, 0.45],
        ],
        digit: [
          [784, 0],
          [1175, 0.1],
        ],
      }[kind] || [];
    seq.forEach(([f, d]) => {
      const o = c.createOscillator(),
        g = c.createGain();
      o.type = kind === 'bad' ? 'square' : 'triangle';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + d);
      g.gain.exponentialRampToValueAtTime(kind === 'tap' ? 0.04 : 0.12, t + d + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d + (kind === 'tap' ? 0.06 : 0.22));
      o.connect(g).connect(c.destination);
      o.start(t + d);
      o.stop(t + d + 0.25);
    });
  } catch {}
}
let TTS = null;
(window.claude?.use ? window.claude.use('tts') : Promise.resolve(null))
  .then((t) => {
    TTS = t;
  })
  .catch(() => {});
function stopVoice() {
  try {
    TTS && pz?.playing && TTS.stop();
  } catch {}
}
