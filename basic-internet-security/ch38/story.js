/* story.js — Basic Internet Security, chapter 38 "Vpn On Windows": one scene per step, drawn from P alone. */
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

function sDetails(P) {
  const a = win(P, at('details', 0), at('details', .25), at('test', 0), at('test', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('details', .1 + i * .15), at('details', .3 + i * .15)); if (t <= 0) continue;
    const x = cw * (.14 + i * .2), y = chh * .42;
    ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(x, y, cw * .16, chh * .2); ctx.globalAlpha = 1;
    text(['USER', 'PASSWORD', 'SERVER', 'KEY'][i], x + cw * .08, y + chh * .12, { size: 2.4, align: 'center', fill: GLOW, a: a * t });
  }
  laptop(cw * .5, chh * .78, fs(3.4), a, PALE);
  text('SAME FOUR DETAILS', cw / 2, chh * .26, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('ACCOUNT DETAILS FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sTest(P) {
  const a = win(P, at('test', 0), at('test', .25), at('center', 0), at('center', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  ring(cw * .32, chh * .48, fs(5.5), AMBER, 3, a);
  text('BEFORE', cw * .32, chh * .66, { size: 2.8, align: 'center', fill: AMBER, a });
  const g2 = ramp(P, at('test', .4), at('test', .75));
  ring(cw * .68, chh * .48, fs(5.5), GREEN, 3, a * g2);
  text('AFTER', cw * .68, chh * .66, { size: 2.8, align: 'center', fill: GREEN, a: a * g2 });
  text('✓', cw * .5, chh * .52, { size: 5, align: 'center', fill: GLOW, a });
  text('TEST, DON\'T GUESS', cw / 2, chh * .26, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('VALIDATE THE CONNECTION', fs(3), fs(4.5), { size: 3, a });
}
function sCenter(P) {
  const a = win(P, at('center', 0), at('center', .25), at('wizard', 0), at('wizard', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  const t = ramp(P, at('center', .2), at('center', .6));
  ring(cw * .82, chh * .2, fs(2.2), PALE, 2, a);
  wave(cw * .82, chh * .2, fs(1.6), a, GLOW);
  ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .18, chh * .34, cw * .64, chh * .38); ctx.globalAlpha = 1;
  text('NETWORK AND SHARING CENTER', cw / 2, chh * .46, { size: 2.6, align: 'center', fill: PALE, a: a * t });
  text('CONNECT TO A NETWORK', cw / 2, chh * .58, { size: 2.8, align: 'center', fill: GLOW, a: a * t });
  text('FROM THE ICON BY THE CLOCK', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREY, a });
  chip('OPEN THE CENTER', fs(3), fs(4.5), { size: 3, a });
}
function sWizard(P) {
  const a = win(P, at('wizard', 0), at('wizard', .25), at('address', 0), at('address', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  const t = ramp(P, at('wizard', .2), at('wizard', .6));
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .16, chh * .3, cw * .68, chh * .44); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * t; ctx.fillStyle = TEAL; ctx.fillRect(cw * .22, chh * .4, cw * .56, chh * .11); ctx.globalAlpha = 1;
  text('CONNECT TO A WORKPLACE', cw / 2, chh * .475, { size: 2.6, align: 'center', fill: DEEP, a: a * t });
  text('INTERNET, NOT A PHONE LINE', cw / 2, chh * .62, { size: 2.6, align: 'center', fill: PALE, a });
  chip('THE WIZARD', fs(3), fs(4.5), { size: 3, a });
}
function sAddress(P) {
  const a = win(P, at('address', 0), at('address', .25), at('login', 0), at('login', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  const t = ramp(P, at('address', .15), at('address', .5)), c = ramp(P, at('address', .45), at('address', .75));
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .2, chh * .36, cw * .6, chh * .12); ctx.globalAlpha = 1;
  text('INTERNET ADDRESS', cw / 2, chh * .44, { size: 2.8, align: 'center', fill: GLOW, a: a * t });
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.strokeRect(cw * .24, chh * .58, fs(2.4), fs(2.4)); ctx.globalAlpha = 1;
  text('✓', cw * .24 + fs(1.2), chh * .58 + fs(2), { size: 3.4, align: 'center', fill: GREEN, a: a * c });
  text('DON\'T CONNECT NOW', cw * .58, chh * .64, { size: 2.8, align: 'center', fill: PALE, a });
  text('JUST SET IT UP', cw * .58, chh * .72, { size: 2.8, align: 'center', fill: GREY, a });
  chip('SAVE FIRST, CONNECT LATER', fs(3), fs(4.5), { size: 3, a });
}
function sLogin(P) {
  const a = win(P, at('login', 0), at('login', .25), at('menu', 0), at('menu', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  for (let i = 0; i < 2; i++) {
    const t = ramp(P, at('login', .15 + i * .2), at('login', .4 + i * .2)); if (t <= 0) continue;
    const y = chh * (.36 + i * .16);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .2, y, cw * .52, chh * .1); ctx.globalAlpha = 1;
    text(['USERNAME', 'PASSWORD'][i], cw * .46, y + chh * .065, { size: 2.6, align: 'center', fill: PALE, a: a * t });
  }
  text('KEEP THEM WITH YOU', cw * .84, chh * .46, { size: 2.4, align: 'center', fill: AMBER, a });
  ctx.globalAlpha = a; ctx.fillStyle = TEAL; ctx.fillRect(cw * .34, chh * .72, cw * .32, chh * .1); ctx.globalAlpha = 1;
  text('CREATE', cw / 2, chh * .785, { size: 2.6, align: 'center', fill: DEEP, a });
  chip('WINDOWS FORGETS ON FAILURE', fs(3), fs(4.5), { size: 3, a });
}
function sMenu(P) {
  const a = win(P, at('menu', 0), at('menu', .25), at('auto', 0), at('auto', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  const t = ramp(P, at('menu', .2), at('menu', .6));
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .3, chh * .3, cw * .4, chh * .42); ctx.globalAlpha = 1;
  text('NETWORKS', cw / 2, chh * .4, { size: 2.6, align: 'center', fill: GREY, a });
  ctx.globalAlpha = a * t; ctx.fillStyle = TEAL; ctx.fillRect(cw * .34, chh * .48, cw * .32, chh * .11); ctx.globalAlpha = 1;
  text('MY VPN', cw / 2, chh * .555, { size: 2.8, align: 'center', fill: DEEP, a: a * t });
  text('CONNECT', cw / 2, chh * .68, { size: 2.6, align: 'center', fill: GLOW, a: a * t });
  chip('IT\'S IN THE MENU NOW', fs(3), fs(4.5), { size: 3, a });
}
function sAuto(P) {
  const a = win(P, at('auto', 0), at('auto', .25), at('security', 0), at('security', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  const fail = ramp(P, at('auto', .3), at('auto', .7));
  text('AUTO-DISCOVERY…', cw / 2, chh * .36, { size: 3, align: 'center', fill: GREY, a });
  text('✗', cw / 2, chh * .5, { size: 6, align: 'center', fill: RED, a: a * fail });
  ctx.globalAlpha = a * fail; ctx.fillStyle = AMBER; ctx.fillRect(cw * .32, chh * .64, cw * .36, chh * .12); ctx.globalAlpha = 1;
  text('PROPERTIES', cw / 2, chh * .72, { size: 2.8, align: 'center', fill: DEEP, a: a * fail });
  chip('WHEN AUTO FAILS', fs(3), fs(4.5), { size: 3, a });
}
function sSecurity(P) {
  const a = win(P, at('security', 0), at('security', .25), at('key', 0), at('key', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  const t = ramp(P, at('security', .2), at('security', .6));
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .18, chh * .3, cw * .64, chh * .42); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * t; ctx.fillStyle = TEAL; ctx.fillRect(cw * .22, chh * .34, cw * .28, chh * .09); ctx.globalAlpha = 1;
  text('SECURITY', cw * .36, chh * .4, { size: 2.6, align: 'center', fill: DEEP, a: a * t });
  text('VPN TYPE: L2TP / IPSEC', cw / 2, chh * .56, { size: 2.8, align: 'center', fill: GLOW, a });
  text('OR PPTP', cw / 2, chh * .64, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE SECURITY TAB', fs(3), fs(4.5), { size: 3, a });
}
function sKey(P) {
  const a = win(P, at('key', 0), at('key', .25), at('online', 0), at('online', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  const t = ramp(P, at('key', .2), at('key', .6));
  lock(cw * .32, chh * .5, fs(4.5), a, AMBER);
  text('PRE-SHARED KEY', cw * .32, chh * .7, { size: 2.6, align: 'center', fill: AMBER, a });
  ctx.globalAlpha = a * .6; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.strokeRect(cw * .6, chh * .36, cw * .18, chh * .24); ctx.globalAlpha = 1;
  text('CERT', cw * .69, chh * .7, { size: 2.6, align: 'center', fill: GREY, a });
  ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .2, chh * .8, cw * .6, chh * .08); ctx.globalAlpha = 1;
  text('FILL IN THE KEY → OK → OK', cw / 2, chh * .855, { size: 2.4, align: 'center', fill: PALE, a: a * t });
  chip('KEY OR CERTIFICATE', fs(3), fs(4.5), { size: 3, a });
}
function sOnline(P) {
  const a = ramp(P, at('online', 0), at('online', .3)); if (a <= 0) return;
  bg('#0d1a14', DEEP);
  const on = ramp(P, at('online', .3), at('online', .7));
  laptop(cw * .3, chh * .52, fs(2.8), a, PALE);
  tunnel(cw * .38, chh * .48, cw * .76, chh * .48, a, GREEN, on);
  ring(cw * .82, chh * .48, fs(3), GLOW, 2.5, a);
  dot(cw * .5, chh * .7, fs(2), on > .5 ? GREEN : AMBER, a);
  text(on > .5 ? 'ONLINE!' : 'CONNECTING…', cw / 2, chh * .82, { size: 3.4, align: 'center', fill: on > .5 ? GREEN : AMBER, a });
  text('CHECK IT WORKS', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GLOW, a: a * on });
  chip('ONLINE — VERIFY IT', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sDetails(P); sTest(P); sCenter(P); sWizard(P); sAddress(P); sLogin(P); sMenu(P); sAuto(P); sSecurity(P); sKey(P); sOnline(P);
  paperTop(.6);
});
