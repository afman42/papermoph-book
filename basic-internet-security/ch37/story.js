/* story.js — Basic Internet Security, chapter 37 "Vpn On Macosx": one scene per step, drawn from P alone. */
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
  text('FOUR THINGS FROM YOUR PROVIDER', cw / 2, chh * .26, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ACCOUNT DETAILS FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sTest(P) {
  const a = win(P, at('test', 0), at('test', .25), at('prefs', 0), at('prefs', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  const g1 = ramp(P, at('test', .15), at('test', .5)), g2 = ramp(P, at('test', .4), at('test', .75));
  ring(cw * .32, chh * .48, fs(5.5), AMBER, 3, a);
  text('BEFORE', cw * .32, chh * .66, { size: 2.8, align: 'center', fill: AMBER, a });
  ring(cw * .68, chh * .48, fs(5.5), GREEN, 3, a * g2);
  text('AFTER', cw * .68, chh * .66, { size: 2.8, align: 'center', fill: GREEN, a: a * g2 });
  text('✓', cw * .5, chh * .52, { size: 5, align: 'center', fill: GLOW, a: a * g1 });
  text('TEST, DON\'T GUESS', cw / 2, chh * .26, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('VALIDATE THE CONNECTION', fs(3), fs(4.5), { size: 3, a });
}
function sPrefs(P) {
  const a = win(P, at('prefs', 0), at('prefs', .25), at('unlock', 0), at('unlock', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  const open = ramp(P, at('prefs', .2), at('prefs', .6));
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .2, chh * .3, cw * .6, chh * .44); ctx.globalAlpha = 1;
  text('SYSTEM PREFERENCES', cw / 2, chh * .4, { size: 2.8, align: 'center', fill: GREY, a });
  ctx.globalAlpha = a * open; ctx.fillStyle = TEAL; ctx.fillRect(cw * .26, chh * .5, cw * .48, chh * .12); ctx.globalAlpha = 1;
  text('NETWORK', cw / 2, chh * .58, { size: 3, align: 'center', fill: DEEP, a: a * open });
  dot(cw * .12, chh * .18, fs(1.6), PALE, a);
  text('APPLE MENU → NETWORK', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('WHERE VPN LIVES', fs(3), fs(4.5), { size: 3, a });
}
function sUnlock(P) {
  const a = win(P, at('unlock', 0), at('unlock', .25), at('add', 0), at('add', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  const un = ramp(P, at('unlock', .25), at('unlock', .7));
  lock(cw * .5, chh * .5, fs(6), a, un > .5 ? GREEN : AMBER);
  text(un > .5 ? 'UNLOCKED' : 'LOCKED', cw / 2, chh * .72, { size: 3.2, align: 'center', fill: un > .5 ? GREEN : AMBER, a });
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .3, chh * .8, cw * .4, chh * .08); ctx.globalAlpha = 1;
  text('USER CREDENTIALS', cw / 2, chh * .855, { size: 2.4, align: 'center', fill: PALE, a });
  chip('CLICK THE LOCK', fs(3), fs(4.5), { size: 3, a });
}
function sAdd(P) {
  const a = win(P, at('add', 0), at('add', .25), at('server', 0), at('server', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  const t = ramp(P, at('add', .2), at('add', .6));
  text('+', cw * .3, chh * .56, { size: 9, align: 'center', fill: GREEN, a });
  ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .48, chh * .36, cw * .4, chh * .3); ctx.globalAlpha = 1;
  text('VPN · L2TP / IPSEC', cw * .68, chh * .48, { size: 2.6, align: 'center', fill: GLOW, a: a * t });
  text('NAME IT WELL', cw * .68, chh * .58, { size: 2.4, align: 'center', fill: GREY, a: a * t });
  chip('ADD A NEW NETWORK', fs(3), fs(4.5), { size: 3, a });
}
function sServer(P) {
  const a = win(P, at('server', 0), at('server', .25), at('auth', 0), at('auth', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  for (let i = 0; i < 2; i++) {
    const t = ramp(P, at('server', .15 + i * .2), at('server', .4 + i * .2)); if (t <= 0) continue;
    const y = chh * (.38 + i * .16);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .22, y, cw * .56, chh * .1); ctx.globalAlpha = 1;
    text(['SERVER NAME', 'ACCOUNT NAME'][i], cw / 2, y + chh * .065, { size: 2.6, align: 'center', fill: PALE, a: a * t });
  }
  ctx.globalAlpha = a; ctx.fillStyle = TEAL; ctx.fillRect(cw * .3, chh * .72, cw * .4, chh * .1); ctx.globalAlpha = 1;
  text('AUTHENTICATION SETTINGS…', cw / 2, chh * .785, { size: 2.4, align: 'center', fill: DEEP, a });
  chip('CONNECTION DATA', fs(3), fs(4.5), { size: 3, a });
}
function sAuth(P) {
  const a = win(P, at('auth', 0), at('auth', .25), at('route', 0), at('route', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  figure(cw * .3, chh * .72, fs(3), PALE, a);
  text('PASSWORD', cw * .3, chh * .84, { size: 2.6, align: 'center', fill: GLOW, a });
  laptop(cw * .7, chh * .62, fs(3), a, PALE);
  lock(cw * .7, chh * .62, fs(1.8), a, AMBER);
  text('SHARED SECRET', cw * .7, chh * .84, { size: 2.6, align: 'center', fill: AMBER, a });
  text('USER + MACHINE, BOTH PROVEN', cw / 2, chh * .28, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('TWO AUTHENTICATIONS', fs(3), fs(4.5), { size: 3, a });
}
function sRoute(P) {
  const a = win(P, at('route', 0), at('route', .25), at('connect', 0), at('connect', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  const t = ramp(P, at('route', .2), at('route', .7));
  laptop(cw * .22, chh * .55, fs(2.6), a, PALE);
  tunnel(cw * .3, chh * .5, cw * .78, chh * .5, a, GREEN, t);
  dot(cw * (.3 + .48 * t), chh * .5, fs(1.2), GREEN, a);
  ring(cw * .84, chh * .5, fs(3), GLOW, 2.5, a);
  text('ALL TRAFFIC', cw / 2, chh * .74, { size: 3.2, align: 'center', fill: GREEN, a });
  text('THROUGH THE VPN', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: GREY, a });
  chip('ADVANCED: ROUTE EVERYTHING', fs(3), fs(4.5), { size: 3, a });
}
function sConnect(P) {
  const a = ramp(P, at('connect', 0), at('connect', .3)); if (a <= 0) return;
  bg('#0d1a14', DEEP);
  const on = ramp(P, at('connect', .3), at('connect', .7));
  ctx.globalAlpha = a; ctx.fillStyle = TEAL; ctx.fillRect(cw * .2, chh * .4, cw * .26, chh * .12); ctx.globalAlpha = 1;
  text('CONNECT', cw * .33, chh * .48, { size: 2.6, align: 'center', fill: DEEP, a });
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .54, chh * .4, cw * .26, chh * .12); ctx.globalAlpha = 1;
  text('APPLY', cw * .67, chh * .48, { size: 2.6, align: 'center', fill: PALE, a });
  dot(cw * .5, chh * .66, fs(2.2), on > .5 ? GREEN : AMBER, a);
  text(on > .5 ? 'GREEN — CONNECTED' : 'CONNECTING…', cw / 2, chh * .78, { size: 3, align: 'center', fill: on > .5 ? GREEN : AMBER, a });
  text('NOW TEST IT', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GLOW, a: a * on });
  chip('GREEN MEANS GO', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sDetails(P); sTest(P); sPrefs(P); sUnlock(P); sAdd(P); sServer(P); sAuth(P); sRoute(P); sConnect(P);
  paperTop(.6);
});
