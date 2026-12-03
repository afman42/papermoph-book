/* story.js — Basic Internet Security, chapter 41 "Secure Voice Communication": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#0e1620', DEEP = '#0a1016', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2', TEAL = '#2fbfa8';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function phone(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5;
  ctx.strokeRect(x - s * .55, y - s, s * 1.1, s * 2);
  ctx.fillStyle = col; ctx.fillRect(x - s * .55, y - s, s * 1.1, s * .28);
  ctx.beginPath(); ctx.arc(x, y + s * .78, s * .12, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function lock(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(x, y - s * .4, s * .45, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(x - s * .6, y - s * .4, s * 1.2, s * 1.1);
  ctx.fillStyle = DEEP; ctx.beginPath(); ctx.arc(x, y + s * .1, s * .16, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function tunnel(x1, y1, x2, y2, a, col, t) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.setLineDash([6, 5]);
  ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.setLineDash([]); ctx.globalAlpha = 1;
}
function bubble(x, y, w2, h2, a, col) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x, y, w2, h2);
  ctx.beginPath(); ctx.moveTo(x + w2 * .2, y + h2); ctx.lineTo(x + w2 * .35, y + h2); ctx.lineTo(x + w2 * .22, y + h2 * 1.35); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function wave(x, y, r, a, col) {
  ring(x, y, r * .4, col, 2, a * .9); ring(x, y, r * .7, col, 2, a * .6); ring(x, y, r, col, 2, a * .35);
}
function laptop(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5;
  ctx.strokeRect(x - s, y - s * .7, s * 2, s * 1.3);
  ctx.fillStyle = col; ctx.fillRect(x - s * 1.15, y + s * .6, s * 2.3, s * .18); ctx.globalAlpha = 1;
}

function sTapped(P) {
  const a = win(P, at('tapped', 0), at('tapped', .25), at('data', 0), at('data', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  phone(cw * .18, chh * .55, fs(3), a, PALE);
  phone(cw * .82, chh * .55, fs(3), a, PALE);
  tunnel(cw * .26, chh * .5, cw * .74, chh * .5, a, GREY, 0);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('tapped', .2 + i * .18), at('tapped', .45 + i * .18)); if (t <= 0) continue;
    const x = cw * (.38 + i * .13);
    dot(x, chh * .38, fs(1.4), RED, a * t);
    text('EAR', x, chh * .3, { size: 2.2, align: 'center', fill: RED, a: a * t });
  }
  text('TAPPABLE AT MANY POINTS', cw / 2, chh * .8, { size: 3, align: 'center', fill: RED, a });
  chip('ORDINARY CALLS ARE OPEN', fs(3), fs(4.5), { size: 3, a });
}
function sData(P) {
  const a = win(P, at('data', 0), at('data', .25), at('sip', 0), at('sip', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  phone(cw * .24, chh * .55, fs(3.2), a, PALE);
  const t = ramp(P, at('data', .2), at('data', .8));
  ctx.globalAlpha = a * .5; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .34, chh * .42); ctx.lineTo(cw * .7, chh * .42); ctx.stroke(); ctx.globalAlpha = 1;
  text('✗ VOICE CHANNEL', cw * .52, chh * .36, { size: 2.4, align: 'center', fill: RED, a });
  tunnel(cw * .34, chh * .62, cw * .7, chh * .62, a, GREEN, t);
  lock(cw * .52, chh * .62, fs(1.5), a, GREEN);
  ring(cw * .8, chh * .55, fs(3), GLOW, 2.5, a);
  text('ENCRYPTED OVER DATA', cw / 2, chh * .84, { size: 3, align: 'center', fill: GREEN, a });
  chip('REROUTE THE VOICE', fs(3), fs(4.5), { size: 3, a });
}
function sSip(P) {
  const a = win(P, at('sip', 0), at('sip', .25), at('need', 0), at('need', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('sip', .12 + i * .16), at('sip', .35 + i * .16)); if (t <= 0) continue;
    const x = cw * (.24 + i * .26);
    phone(x, chh * .5, fs(2.6), a * t, GLOW);
    text(['SYMBIAN', 'N900', 'ANDROID'][i], x, chh * .72, { size: 2.4, align: 'center', fill: GREY, a: a * t });
  }
  text('SIP', cw / 2, chh * .28, { size: 4, align: 'center', fill: GLOW, a });
  text('ENCRYPTION? ASK THE PROVIDER', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('THE STANDARD METHOD', fs(3), fs(4.5), { size: 3, a });
}
function sNeed(P) {
  const a = win(P, at('need', 0), at('need', .25), at('skype', 0), at('skype', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  wave(cw * .3, chh * .48, fs(4.5), a, GLOW);
  text('WIFI', cw * .3, chh * .68, { size: 2.8, align: 'center', fill: GLOW, a });
  for (let i = 0; i < 4; i++) {
    ctx.globalAlpha = a; ctx.fillStyle = i < 3 ? GREEN : '#39424d';
    ctx.fillRect(cw * (.62 + i * .05), chh * (.56 - i * .05), cw * .035, chh * (.08 + i * .05)); ctx.globalAlpha = 1;
  }
  text('3G', cw * .72, chh * .68, { size: 2.8, align: 'center', fill: GREEN, a });
  text('DATA CONNECTION REQUIRED', cw / 2, chh * .84, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('NO DATA, NO SECURE CALL', fs(3), fs(4.5), { size: 3, a });
}
function sSkype(P) {
  const a = win(P, at('skype', 0), at('skype', .25), at('closed', 0), at('closed', .25)); if (a <= 0) return;
  bg('#0d1a14', DEEP);
  phone(cw * .22, chh * .55, fs(3), a, GLOW);
  phone(cw * .78, chh * .55, fs(3), a, GLOW);
  const t = ramp(P, at('skype', .15), at('skype', .85));
  tunnel(cw * .3, chh * .5, cw * .7, chh * .5, a, GREEN, t);
  lock(cw * .5, chh * .5, fs(1.8), a, GREEN);
  text('SKYPE', cw / 2, chh * .3, { size: 3.6, align: 'center', fill: GLOW, a });
  text('ENCRYPTED END TO END', cw / 2, chh * .82, { size: 2.9, align: 'center', fill: GREEN, a });
  chip('SOLUTION ONE: SKYPE', fs(3), fs(4.5), { size: 3, a });
}
function sClosed(P) {
  const a = win(P, at('closed', 0), at('closed', .25), at('blocked', 0), at('blocked', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3;
  ctx.strokeRect(cw * .3, chh * .34, cw * .4, chh * .36); ctx.globalAlpha = 1;
  lock(cw * .5, chh * .52, fs(2.4), a, AMBER);
  text('?', cw * .5, chh * .28, { size: 4.5, align: 'center', fill: AMBER, a });
  text('CLOSED TECHNOLOGY', cw / 2, chh * .8, { size: 3, align: 'center', fill: AMBER, a });
  text('WHO ELSE CAN LISTEN? UNKNOWN', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('GOOD, BUT NOT OPEN', fs(3), fs(4.5), { size: 3, a });
}
function sBlocked(P) {
  const a = win(P, at('blocked', 0), at('blocked', .25), at('redphone', 0), at('redphone', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  tunnel(cw * .16, chh * .46, cw * .84, chh * .46, a, GLOW, 0);
  const t = ramp(P, at('blocked', .2), at('blocked', .6));
  ctx.globalAlpha = a * t; ctx.fillStyle = RED; ctx.fillRect(cw * .47, chh * .32, cw * .06, chh * .28); ctx.globalAlpha = 1;
  text('BLOCKED', cw * .5, chh * .28, { size: 2.8, align: 'center', fill: RED, a: a * t });
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.strokeRect(cw * .36, chh * .68, cw * .28, chh * .1); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(cw * .37, chh * .695, cw * .08, chh * .07); ctx.globalAlpha = 1;
  text('BATTERY HUNGRY', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('BLOCKS AND BATTERY', fs(3), fs(4.5), { size: 3, a });
}
function sRedphone(P) {
  const a = win(P, at('redphone', 0), at('redphone', .25), at('upgrade', 0), at('upgrade', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  phone(cw * .2, chh * .55, fs(3), a, RED);
  phone(cw * .8, chh * .55, fs(3), a, RED);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .42, chh * .38, cw * .16, chh * .22); ctx.globalAlpha = 1;
  text('SERVER', cw * .5, chh * .51, { size: 2.2, align: 'center', fill: PALE, a });
  tunnel(cw * .28, chh * .48, cw * .42, chh * .48, a, RED, 0);
  tunnel(cw * .58, chh * .48, cw * .72, chh * .48, a, RED, 0);
  text('EVERY CALL LOGGABLE', cw / 2, chh * .78, { size: 3, align: 'center', fill: AMBER, a });
  chip('SOLUTION TWO: REDPHONE', fs(3), fs(4.5), { size: 3, a });
}
function sUpgrade(P) {
  const a = win(P, at('upgrade', 0), at('upgrade', .25), at('tradeoff', 0), at('tradeoff', .25)); if (a <= 0) return;
  bg('#0d1a14', DEEP);
  phone(cw * .3, chh * .55, fs(3.4), a, GREEN);
  const t = ramp(P, at('upgrade', .25), at('upgrade', .75));
  text('CALL →', cw * .55, chh * .46, { size: 2.8, align: 'center', fill: GREY, a });
  lock(cw * .76, chh * .5, fs(2.2), a * t, GREEN);
  text('UPGRADED MID-CALL', cw * .76, chh * .68, { size: 2.4, align: 'center', fill: GREEN, a: a * t });
  text('YOUR NORMAL CONTACTS', cw / 2, chh * .84, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('INTEGRATED, NOT AN ISLAND', fs(3), fs(4.5), { size: 3, a });
}
function sTradeoff(P) {
  const a = win(P, at('tradeoff', 0), at('tradeoff', .25), at('others', 0), at('others', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  const t = ramp(P, at('tradeoff', .2), at('tradeoff', .7));
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .44 - fs(1.5) * t); ctx.lineTo(cw * .8, chh * .44 + fs(1.5) * t); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(cw * .48, chh * .44, cw * .04, chh * .3); ctx.globalAlpha = 1;
  text('LOW BATTERY', cw * .3, chh * .36, { size: 2.6, align: 'center', fill: GREEN, a });
  text('POOR SOUND', cw * .7, chh * .36, { size: 2.6, align: 'center', fill: RED, a });
  text('ANDROID ONLY', cw * .7, chh * .84, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('THE TRADE-OFFS', fs(3), fs(4.5), { size: 3, a });
}
function sOthers(P) {
  const a = ramp(P, at('others', 0), at('others', .3)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('others', .12 + i * .15), at('others', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.16 + i * .19);
    ctx.globalAlpha = a * t; ctx.strokeStyle = i === 3 ? GREEN : RED; ctx.lineWidth = 2.5;
    ctx.strokeRect(x, chh * .38, cw * .13, chh * .3); ctx.globalAlpha = 1;
    text(i === 3 ? '✓' : '✗', x + cw * .065, chh * .56, { size: 3.2, align: 'center', fill: i === 3 ? GREEN : RED, a: a * t });
  }
  text('INSECURE UNLESS STATED', cw / 2, chh * .82, { size: 3.1, align: 'center', fill: RED, a });
  chip('OTHER VOIP: ASSUME OPEN', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sTapped(P); sData(P); sSip(P); sNeed(P); sSkype(P); sClosed(P); sBlocked(P); sRedphone(P); sUpgrade(P); sTradeoff(P); sOthers(P);
  paperTop(.6);
});
