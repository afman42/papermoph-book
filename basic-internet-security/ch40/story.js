/* story.js — Basic Internet Security, chapter 40 "Secure Text Messaging": one scene per step, drawn from P alone. */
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

function sPlain(P) {
  const a = win(P, at('plain', 0), at('plain', .25), at('tool', 0), at('tool', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  phone(cw * .22, chh * .55, fs(3), a, PALE);
  phone(cw * .78, chh * .55, fs(3), a, PALE);
  const t = ramp(P, at('plain', .15), at('plain', .85));
  bubble(cw * (.3 + .3 * t), chh * .42, cw * .2, chh * .12, a, '#22303c');
  text('SECRET?', cw * (.4 + .3 * t), chh * .5, { size: 2.4, align: 'center', fill: PALE, a });
  dot(cw * .5, chh * .36, fs(1.4), RED, a);
  text('OPEN IN TRANSIT · READABLE AT REST', cw / 2, chh * .8, { size: 2.8, align: 'center', fill: RED, a });
  chip('SMS IS INSECURE', fs(3), fs(4.5), { size: 3, a });
}
function sTool(P) {
  const a = win(P, at('tool', 0), at('tool', .25), at('both', 0), at('both', .25)); if (a <= 0) return;
  bg('#0d1a14', DEEP);
  phone(cw * .5, chh * .55, fs(4.4), a, GLOW);
  lock(cw * .5, chh * .55, fs(2.2), a, GREEN);
  text('TEXTSECURE', cw / 2, chh * .86, { size: 3.4, align: 'center', fill: GREEN, a });
  text('STORAGE + TRANSIT, LOCKED', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: GREY, a });
  chip('ONE TOOL, BOTH FIXES', fs(3), fs(4.5), { size: 3, a });
}
function sBoth(P) {
  const a = win(P, at('both', 0), at('both', .25), at('otr', 0), at('otr', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  phone(cw * .26, chh * .5, fs(3), a, GREEN);
  phone(cw * .5, chh * .5, fs(3), a, GREEN);
  phone(cw * .76, chh * .5, fs(3), a, RED);
  lock(cw * .26, chh * .5, fs(1.4), a, GREEN);
  lock(cw * .5, chh * .5, fs(1.4), a, GREEN);
  text('✗', cw * .76, chh * .54, { size: 3.4, align: 'center', fill: RED, a });
  tunnel(cw * .32, chh * .44, cw * .44, chh * .44, a, GREEN, 0);
  text('BOTH ENDS, OR NO LOCK', cw / 2, chh * .78, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('IT TAKES TWO', fs(3), fs(4.5), { size: 3, a });
}
function sOtr(P) {
  const a = win(P, at('otr', 0), at('otr', .25), at('install', 0), at('install', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('otr', .15 + i * .18), at('otr', .4 + i * .18)); if (t <= 0) continue;
    const x = cw * (.24 + i * .24), y = chh * .48;
    ring(x, y, fs(3), GLOW, 2.5, a * t);
    text('OTR', x, y + fs(.8), { size: 2.4, align: 'center', fill: GLOW, a: a * t });
    text('SESSION ' + (i + 1), x, chh * .64, { size: 2.2, align: 'center', fill: GREY, a: a * t });
  }
  text('ENCRYPTION · AUTHENTICATION · DENIABILITY', cw / 2, chh * .8, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('OFF THE RECORD', fs(3), fs(4.5), { size: 3, a });
}
function sInstall(P) {
  const a = win(P, at('install', 0), at('install', .25), at('password', 0), at('password', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  const t = ramp(P, at('install', .2), at('install', .6));
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .18, chh * .32, cw * .28, chh * .28); ctx.globalAlpha = 1;
  text('MARKET', cw * .32, chh * .48, { size: 2.6, align: 'center', fill: GLOW, a });
  ctx.globalAlpha = a * t; ctx.fillStyle = PALE; ctx.fillRect(cw * .56, chh * .32, cw * .26, chh * .28); ctx.globalAlpha = 1;
  text('QR', cw * .69, chh * .48, { size: 3, align: 'center', fill: DEEP, a: a * t });
  text('PERMISSIONS → EULA → BETA NOTICE', cw / 2, chh * .74, { size: 2.7, align: 'center', fill: GREY, a });
  chip('INSTALL IT', fs(3), fs(4.5), { size: 3, a });
}
function sPassword(P) {
  const a = win(P, at('password', 0), at('password', .25), at('copy', 0), at('copy', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  for (let i = 0; i < 2; i++) {
    const t = ramp(P, at('password', .15 + i * .2), at('password', .4 + i * .2)); if (t <= 0) continue;
    const y = chh * (.38 + i * .15);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .24, y, cw * .52, chh * .1); ctx.globalAlpha = 1;
    text('••••••••', cw / 2, y + chh * .065, { size: 3, align: 'center', fill: AMBER, a: a * t });
  }
  lock(cw * .5, chh * .72, fs(2), a, AMBER);
  text('LOSE IT, LOSE THE MESSAGES', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: RED, a });
  chip('STRONG + MEMORABLE, TWICE', fs(3), fs(4.5), { size: 3, a });
}
function sCopy(P) {
  const a = win(P, at('copy', 0), at('copy', .25), at('exchange', 0), at('exchange', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  const t = ramp(P, at('copy', .2), at('copy', .8));
  bubble(cw * (.16 + .3 * t), chh * .44, cw * .2, chh * .12, a, '#22303c');
  phone(cw * .76, chh * .55, fs(3.4), a, GREEN);
  lock(cw * .76, chh * .55, fs(1.6), a, GREEN);
  text('COPY → DELETE ORIGINALS', cw / 2, chh * .8, { size: 3, align: 'center', fill: GREEN, a });
  chip('SECURE THE OLD ONES TOO', fs(3), fs(4.5), { size: 3, a });
}
function sExchange(P) {
  const a = win(P, at('exchange', 0), at('exchange', .25), at('trust', 0), at('trust', .25)); if (a <= 0) return;
  bg('#0d1a14', DEEP);
  phone(cw * .26, chh * .55, fs(3.2), a, GREEN);
  phone(cw * .74, chh * .55, fs(3.2), a, GREEN);
  const t = ramp(P, at('exchange', .2), at('exchange', .85));
  dot(cw * (.34 + .32 * t), chh * .48, fs(1.1), AMBER, a);
  dot(cw * (.66 - .32 * t), chh * .62, fs(1.1), AMBER, a);
  text('KEYS EXCHANGED', cw / 2, chh * .84, { size: 3, align: 'center', fill: GREEN, a });
  chip('SECURE SESSION', fs(3), fs(4.5), { size: 3, a });
}
function sTrust(P) {
  const a = win(P, at('trust', 0), at('trust', .25), at('verify', 0), at('verify', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  phone(cw * .26, chh * .55, fs(3), a, GREEN);
  phone(cw * .74, chh * .55, fs(3), a, AMBER);
  tunnel(cw * .34, chh * .5, cw * .66, chh * .5, a, GREEN, 0);
  text('?', cw * .74, chh * .32, { size: 5, align: 'center', fill: AMBER, a });
  text('SECURE CHANNEL — WHO IS IT?', cw / 2, chh * .84, { size: 3, align: 'center', fill: AMBER, a });
  chip('ENCRYPTED ≠ VERIFIED', fs(3), fs(4.5), { size: 3, a });
}
function sVerify(P) {
  const a = win(P, at('verify', 0), at('verify', .25), at('locks', 0), at('locks', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  const t = ramp(P, at('verify', .2), at('verify', .7));
  for (let i = 0; i < 2; i++) {
    const x = cw * (.3 + i * .4);
    ring(x, chh * .46, fs(3.6), GLOW, 2, a);
    ring(x, chh * .46, fs(2.4), GLOW, 2, a * .7);
    ring(x, chh * .46, fs(1.2), GLOW, 2, a * .5);
  }
  text('✓', cw * .5, chh * .5, { size: 5, align: 'center', fill: GREEN, a: a * t });
  text('COMPARE FINGERPRINTS', cw / 2, chh * .7, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('CALL · OR SCAN TOGETHER', cw / 2, chh * .79, { size: 2.6, align: 'center', fill: GREY, a });
  chip('VERIFY THE RECIPIENT', fs(3), fs(4.5), { size: 3, a });
}
function sLocks(P) {
  const a = win(P, at('locks', 0), at('locks', .25), at('timeout', 0), at('timeout', .25)); if (a <= 0) return;
  bg('#0d1a14', DEEP);
  const t = ramp(P, at('locks', .25), at('locks', .75));
  for (let i = 0; i < 3; i++) {
    const y = chh * (.36 + i * .16);
    bubble(cw * .28, y, cw * .44, chh * .1, a, '#22392b');
    lock(cw * .2, y + chh * .05, fs(1.3), a, t > .5 ? GREEN : RED);
  }
  text(t > .5 ? 'ENCRYPTED + AUTHENTICATED' : 'NOT YET VERIFIED', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: t > .5 ? GREEN : RED, a });
  chip('WATCH THE LOCK COLOUR', fs(3), fs(4.5), { size: 3, a });
}
function sTimeout(P) {
  const a = ramp(P, at('timeout', 0), at('timeout', .3)); if (a <= 0) return;
  bg('#121a20', DEEP);
  ring(cw * .32, chh * .5, fs(4.5), AMBER, 2.5, a);
  const t = ramp(P, at('timeout', .2), at('timeout', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .32, chh * .5); ctx.lineTo(cw * .32 + Math.cos(-1.57 + t * 6.28) * fs(3.4), chh * .5 + Math.sin(-1.57 + t * 6.28) * fs(3.4)); ctx.stroke(); ctx.globalAlpha = 1;
  text('TIMEOUT', cw * .32, chh * .7, { size: 2.6, align: 'center', fill: AMBER, a });
  phone(cw * .72, chh * .55, fs(3.4), a, GREEN);
  lock(cw * .72, chh * .55, fs(1.6), a, GREEN);
  text('HOMESCREEN: TEXTSECURE', cw * .72, chh * .82, { size: 2.4, align: 'center', fill: GREEN, a });
  chip('LOCK IT SOONER', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPlain(P); sTool(P); sBoth(P); sOtr(P); sInstall(P); sPassword(P); sCopy(P); sExchange(P); sTrust(P); sVerify(P); sLocks(P); sTimeout(P);
  paperTop(.6);
});
