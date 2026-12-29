/* Wiederverwendbare Bausteine: Zahlungsterminal, Schrittanzeige, Skalen */
function door(digits, stopped) {
  const d = [...Array(6)].map((_, i) => digits[i] ?? '');
  return `<svg viewBox="0 0 240 300" role="img" aria-label="Zahlungsterminal: Überweisung über 48.000 Euro, ${stopped ? 'gestoppt' : 'ausstehend'}, ${digits.length} von 6 Ziffern des Sperrcodes" class="term ${stopped ? 'stopped' : ''}">
 <defs><linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232c75"/><stop offset="1" stop-color="#1a215c"/></linearGradient>
 <linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfbff"/><stop offset="1" stop-color="#e3e6f7"/></linearGradient></defs>
 <rect width="240" height="300" rx="18" fill="url(#wl)"/>
 <rect x="18" y="28" width="204" height="188" rx="12" fill="#0d1136"/>
 <rect x="26" y="36" width="188" height="172" rx="8" fill="url(#scr)"/>
 <rect x="26" y="36" width="188" height="26" rx="8" fill="#1b1f3b"/><rect x="26" y="52" width="188" height="10" fill="#1b1f3b"/>
 <text x="38" y="54" font-family="Lexend,system-ui" font-weight="700" font-size="11" fill="#f5f3ee" letter-spacing="1.5">NORDLICHT · ZAHLUNG</text>
 <text x="38" y="84" font-family="Lexend,system-ui" font-size="10" fill="#555a7a">Überweisung an LT12 1000 …</text>
 <text x="38" y="110" font-family="Lexend,system-ui" font-weight="700" font-size="24" fill="#1b1f3b">48.000 €</text>
 <g class="st-red"><rect x="38" y="120" width="96" height="20" rx="10" fill="#ffe3da"/><text x="86" y="134" text-anchor="middle" font-family="Lexend,system-ui" font-weight="700" font-size="10" fill="#b3361d">AUSSTEHEND</text></g>
 <g class="st-green"><rect x="38" y="120" width="96" height="20" rx="10" fill="#dff0ff"/><text x="86" y="134" text-anchor="middle" font-family="Lexend,system-ui" font-weight="700" font-size="10" fill="#174e8c">GESTOPPT</text></g>
 <text x="38" y="160" font-family="Lexend,system-ui" font-size="9" fill="#555a7a">Sperrcode</text>
 ${d.map((x, i) => `<rect x="${38 + i * 28}" y="166" width="22" height="28" rx="4" fill="${x !== '' ? '#7cc8ff' : '#d9dbee'}"/><text x="${49 + i * 28}" y="186" text-anchor="middle" font-family="Lexend,system-ui" font-weight="700" font-size="15" fill="#0d1a3a">${x}</text>`).join('')}
 <rect x="104" y="216" width="32" height="34" fill="#0d1136"/><rect x="70" y="248" width="100" height="12" rx="6" fill="#0d1136"/>
 <g class="stamp2"><rect x="60" y="88" width="140" height="44" rx="6" fill="none" stroke="#2a7dd1" stroke-width="4" transform="rotate(-12 130 110)"/><text x="130" y="118" text-anchor="middle" font-family="Lexend,system-ui" font-weight="700" font-size="20" fill="#2a7dd1" transform="rotate(-12 130 110)">GESTOPPT</text></g>
 </svg>`;
}
function steps() {
  const el = $('#steps'),
    ab = $('#abortbtn');
  const on = cur && FLOW.includes(st.view);
  ab.hidden = !on || st.view === 'done' || st.view === 'consent';
  if (!on) {
    el.innerHTML = '';
    return;
  }
  const k = FLOW.indexOf(st.view);
  el.innerHTML = `<em>${st.view === 'done' ? 'Fertig' : `Schritt ${k + 1} von ${FLOW.length - 1}: ${STEPN[st.view]}`}</em><span class="bars">${FLOW.slice(
    0,
    -1
  )
    .map((_, i) => `<span class="${i < k ? 'on' : i === k ? 'now' : ''}"></span>`)
    .join('')}</span>`;
}

function scale(key, val, labels = ['stimme gar nicht zu', 'stimme voll zu']) {
  return `<div class="scale" role="radiogroup">${[1, 2, 3, 4, 5].map((n) => `<label><input type="radio" name="${key}" value="${n}" data-k="${key}" ${val === n ? 'checked' : ''}>${n}</label>`).join('')}</div><div class="scale-l"><span>${labels[0]}</span><span>${labels[1]}</span></div>`;
}

function radios(key, opts, val) {
  return `<div class="opts">${opts.map((o, i) => `<label class="opt"><input type="radio" name="${key}" value="${i}" data-k="${key}" ${val === i ? 'checked' : ''}><span>${o}</span></label>`).join('')}</div>`;
}
