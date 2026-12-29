/* Ablauf und Zustand der laufenden Sitzung */
const FLOW = ['consent', 'bg', 'selfPre', 'pre', 'learn', 'post', 'selfPost', 'fb', 'done'];
let st = { view: 'start', mode: 'auto', trial: false };
let cur = null,
  pz = null,
  err = '';
const STEPN = {
  consent: 'Willkommen',
  bg: 'Fragen zu dir',
  selfPre: 'Selbsteinschätzung',
  pre: 'Wissenscheck',
  learn: 'Lernteil',
  post: 'Wissenscheck',
  selfPost: 'Selbsteinschätzung',
  fb: 'Feedback',
  done: 'Fertig',
};
