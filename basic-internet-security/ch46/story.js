/* story.js — Basic Internet Security, chapter 46 "Glossary": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#0e1620', DEEP = '#0a1016', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function node(x, y, r, col, a) { dot(x, y, r, col, a); ring(x, y, r * 1.7, col, 1.5, a * .5); }
function link(x1, y1, x2, y2, col, a, dash) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1.6;
  if (dash) ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
}
function lock(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .18);
  ctx.beginPath(); ctx.arc(x, y - s * .35, s * .5, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(x - s * .7, y - s * .35, s * 1.4, s * 1.1);
  ctx.fillStyle = DEEP; ctx.beginPath(); ctx.arc(x, y + s * .15, s * .16, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .06, y + s * .15, s * .12, s * .3); ctx.globalAlpha = 1;
}
function keyIcon(x, y, s, col, a) {
  ring(x - s * .5, y, s * .42, col, Math.max(2, s * .16), a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .16); ctx.beginPath();
  ctx.moveTo(x - s * .08, y); ctx.lineTo(x + s * .9, y);
  ctx.moveTo(x + s * .55, y); ctx.lineTo(x + s * .55, y + s * .32);
  ctx.moveTo(x + s * .9, y); ctx.lineTo(x + s * .9, y + s * .4); ctx.stroke(); ctx.globalAlpha = 1;
}
function envelope(x, y, w, col, a) {
  const h = w * .62;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x, y + h * .1); ctx.lineTo(x + w / 2, y - h / 2); ctx.stroke();
  ctx.globalAlpha = 1;
}
function phone(x, y, w, col, a) {
  const h = w * 1.9;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.2;
  ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = col; ctx.fillRect(x - w * .14, y + h * .38, w * .28, Math.max(2, w * .06));
  ctx.globalAlpha = 1;
}
function shield(x, y, r, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.lineTo(x + r * .8, y - r * .5); ctx.lineTo(x + r * .8, y + r * .3);
  ctx.quadraticCurveTo(x + r * .8, y + r * .9, x, y + r);
  ctx.quadraticCurveTo(x - r * .8, y + r * .9, x - r * .8, y + r * .3);
  ctx.lineTo(x - r * .8, y - r * .5); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
}
function serverBox(x, y, w, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.strokeRect(x - w / 2, y - w * .45, w, w * .9);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x - w * .3, y - w * .22, w * .06, col, a); dot(x - w * .3, y + w * .22, w * .06, col, a);
}
function globe(x, y, r, col, a) {
  ring(x, y, r, col, 2, a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath();
  ctx.ellipse(x, y, r * .45, r, 0, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r * .87, y - r * .5); ctx.lineTo(x + r * .87, y - r * .5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r * .87, y + r * .5); ctx.lineTo(x + r * .87, y + r * .5); ctx.stroke();
  ctx.globalAlpha = 1;
}
function check(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2.5, s * .22); ctx.beginPath();
  ctx.moveTo(x - s * .6, y); ctx.lineTo(x - s * .15, y + s * .45); ctx.lineTo(x + s * .65, y - s * .5); ctx.stroke(); ctx.globalAlpha = 1;
}
function cross(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2.5, s * .2); ctx.beginPath();
  ctx.moveTo(x - s * .5, y - s * .5); ctx.lineTo(x + s * .5, y + s * .5);
  ctx.moveTo(x + s * .5, y - s * .5); ctx.lineTo(x - s * .5, y + s * .5); ctx.stroke(); ctx.globalAlpha = 1;
}
function hbar(x, y, w, col, a) { ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x, y, w, fs(1)); ctx.globalAlpha = 1; }

function sAggregator(P) {
  const a = win(P, at('aggregator', 0), at('aggregator', .2), at('anonymity', 0), at('anonymity', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const srcs = [[.16, .3], [.16, .5], [.16, .7]];
  srcs.forEach((s, i) => {
    const t = ramp(P, at('aggregator', .15 + i * .15), at('aggregator', .35 + i * .15)); if (t <= 0) return;
    serverBox(cw * s[0], chh * s[1], fs(6), GREY, a * t);
    link(cw * s[0], chh * s[1], cw * .62, chh * .5, GLOW, a * t * .6, true);
  });
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .62, chh * .32, cw * .24, chh * .36); ctx.globalAlpha = 1;
  text('FEED', cw * .74, chh * .44, { size: 3, align: 'center', fill: GLOW, a });
  text('READER', cw * .74, chh * .52, { size: 3, align: 'center', fill: GLOW, a });
  text('MANY SITES, ONE ADDRESS', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('AGGREGATOR', fs(3), fs(4.5), { size: 3, a });
}

function sAnonymity(P) {
  const a = win(P, at('anonymity', 0), at('anonymity', .25), at('backbone', 0), at('backbone', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .12, chh * .6, fs(2.4), PALE, a);
  text('YOU', cw * .12, chh * .74, { size: 2.4, align: 'center', fill: GREY, a });
  const chain = [[.32, 'KNOWS IP'], [.52, 'KNOWS NEITHER'], [.72, 'KNOWS SITE']];
  chain.forEach((c, i) => {
    const t = ramp(P, at('anonymity', .2 + i * .15), at('anonymity', .4 + i * .15)); if (t <= 0) return;
    node(cw * c[0], chh * .46, fs(1.6), GLOW, a * t);
    text(c[1], cw * c[0], chh * .6, { size: 2.2, align: 'center', fill: GREY, a: a * t });
  });
  serverBox(cw * .9, chh * .46, fs(6), GREEN, a);
  const go = ramp(P, at('anonymity', .3), at('anonymity', .9));
  link(cw * .14, chh * .5, cw * .32, chh * .46, GLOW, a * go * .6, true);
  link(cw * .32, chh * .46, cw * .52, chh * .46, GLOW, a * go * .6, true);
  link(cw * .52, chh * .46, cw * .72, chh * .46, GLOW, a * go * .6, true);
  link(cw * .72, chh * .46, cw * .88, chh * .46, GLOW, a * go * .6, true);
  text('NO CLUES TO IDENTITY', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ANONYMITY', fs(3), fs(4.5), { size: 3, a });
}

function sBackbone(P) {
  const a = win(P, at('backbone', 0), at('backbone', .25), at('blacklist', 0), at('blacklist', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  globe(cw * .5, chh * .5, fs(8.5), GLOW, a);
  const thick = ramp(P, at('backbone', .3), at('backbone', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2 + thick * 5; ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .62); ctx.quadraticCurveTo(cw * .5, chh * .3, cw * .8, chh * .62); ctx.stroke(); ctx.globalAlpha = 1;
  text('HIGH-BANDWIDTH LINKS', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: AMBER, a });
  text('TYING COUNTRIES TOGETHER', cw / 2, chh * .91, { size: 2.6, align: 'center', fill: GREY, a });
  chip('BACKBONE', fs(3), fs(4.5), { size: 3, a });
}

function sBlacklist(P) {
  const a = win(P, at('blacklist', 0), at('blacklist', .25), at('bruteforce', 0), at('bruteforce', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c2c2c'; ctx.fillRect(cw * .16, chh * .3, cw * .26, chh * .34); ctx.globalAlpha = 1;
  text('BLACKLIST', cw * .29, chh * .42, { size: 2.8, align: 'center', fill: PALE, a });
  text('FORBIDDEN', cw * .29, chh * .5, { size: 2.4, align: 'center', fill: RED, a });
  cross(cw * .29, chh * .56, fs(1.8), RED, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .58, chh * .3, cw * .26, chh * .34); ctx.globalAlpha = 1;
  text('WHITELIST', cw * .71, chh * .42, { size: 2.8, align: 'center', fill: DEEP, a });
  text('PERMITTED', cw * .71, chh * .5, { size: 2.4, align: 'center', fill: GREEN, a });
  check(cw * .71, chh * .56, fs(1.8), GREEN, a);
  text('CENSORWARE USES BOTH', cw / 2, chh * .8, { size: 2.8, align: 'center', fill: GREY, a });
  chip('BLACKLIST / WHITELIST', fs(3), fs(4.5), { size: 3, a });
}

function sBruteforce(P) {
  const a = win(P, at('bruteforce', 0), at('bruteforce', .25), at('cookie', 0), at('cookie', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  lock(cw * .62, chh * .46, fs(4.4), AMBER, a);
  const tries = ramp(P, at('bruteforce', .2), at('bruteforce', .9));
  for (let i = 0; i < 8; i++) {
    const t = ramp(P, at('bruteforce', .2 + i * .08), at('bruteforce', .3 + i * .08)); if (t <= 0) continue;
    const y = chh * (.28 + i * .06);
    text('••••' + (i + 1), cw * .22, y, { size: 2.6, fill: GREY, a: a * t });
    if (i < 7) cross(cw * .36, y - fs(.6), fs(1), RED, a * t);
  }
  check(cw * .36, chh * .7 - fs(.6), fs(1.2), GREEN, a * ramp(P, at('bruteforce', .8), at('bruteforce', .95)));
  text('TRY EVERY PASSWORD', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('THE MOST TRIVIAL ATTACK', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: RED, a });
  chip('BRUTE-FORCE ATTACK', fs(3), fs(4.5), { size: 3, a });
}

function sCookie(P) {
  const a = win(P, at('cookie', 0), at('cookie', .25), at('dns', 0), at('dns', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  serverBox(cw * .2, chh * .44, fs(8), GLOW, a);
  text('WEB SERVER', cw * .2, chh * .62, { size: 2.4, align: 'center', fill: GREY, a });
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .66, chh * .3, cw * .22, chh * .3); ctx.globalAlpha = 1;
  text('YOUR PC', cw * .77, chh * .68, { size: 2.4, align: 'center', fill: GREY, a });
  const send = ramp(P, at('cookie', .3), at('cookie', .8));
  dot(cw * (.3 + .32 * send), chh * .44, fs(2), AMBER, a);
  dot(cw * (.3 + .32 * send) - fs(.6), chh * .44 - fs(.5), fs(.4), DEEP, a);
  dot(cw * (.3 + .32 * send) + fs(.5), chh * .44 + fs(.6), fs(.4), DEEP, a);
  text('A SMALL TEXT STRING, STORED', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('USEFUL — AND A PRIVACY RISK', cw / 2, chh * .89, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('COOKIE', fs(3), fs(4.5), { size: 3, a });
}

function sDns(P) {
  const a = win(P, at('dns', 0), at('dns', .25), at('encryption', 0), at('encryption', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  text('name.example', cw * .24, chh * .38, { size: 3, align: 'center', fill: '#e8e2d0', a });
  serverBox(cw * .5, chh * .52, fs(8), AMBER, a);
  text('DNS', cw * .5, chh * .68, { size: 2.8, align: 'center', fill: AMBER, a });
  const go = ramp(P, at('dns', .3), at('dns', .75));
  link(cw * .28, chh * .44, cw * .45, chh * .5, GREY, a * go, true);
  link(cw * .55, chh * .5, cw * .72, chh * .6, GREEN, a * go, true);
  text('203.0.113.7', cw * .76, chh * .66, { size: 3, align: 'center', fill: GREEN, a: a * go });
  const leak = ramp(P, at('dns', .6), at('dns', .9));
  dot(cw * .5, chh * .3, fs(.9), RED, a * leak);
  text('LEAK! TUNNEL: 3 KB/S VIA PORT 53', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: RED, a: a * leak });
  chip('DNS · LEAK · TUNNEL', fs(3), fs(4.5), { size: 3, a });
}

function sEncryption(P) {
  const a = win(P, at('encryption', 0), at('encryption', .25), at('honeypot', 0), at('honeypot', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const scramble = ramp(P, at('encryption', .25), at('encryption', .7));
  const plain = 'MEET AT DAWN', cipher = 'XQ7#K9!Z2M$P';
  const shown = scramble > .5 ? cipher : plain;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .2, chh * .36, cw * .6, chh * .14); ctx.globalAlpha = 1;
  text(shown, cw / 2, chh * .455, { size: 3.4, align: 'center', fill: scramble > .5 ? AMBER : '#e8e2d0', a });
  keyIcon(cw * .5, chh * .62, fs(3.2), GREEN, a);
  text('ONLY THE KEY HOLDER CAN READ IT', cw / 2, chh * .76, { size: 2.8, align: 'center', fill: GREEN, a });
  text('ENCRYPTION ⇄ DECRYPTION', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ENCRYPTION', fs(3), fs(4.5), { size: 3, a });
}

function sHoneypot(P) {
  const a = win(P, at('honeypot', 0), at('honeypot', .25), at('manmiddle', 0), at('manmiddle', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = AMBER;
  ctx.beginPath(); ctx.moveTo(cw * .5, chh * .3); ctx.lineTo(cw * .62, chh * .44); ctx.lineTo(cw * .58, chh * .66); ctx.lineTo(cw * .42, chh * .66); ctx.lineTo(cw * .38, chh * .44); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('FREE SERVICE!', cw * .5, chh * .52, { size: 2.4, align: 'center', fill: DEEP, a });
  const lure = ramp(P, at('honeypot', .3), at('honeypot', .8));
  figure(cw * (.2 + .14 * lure), chh * .66, fs(2.4), PALE, a);
  figure(cw * (.8 - .14 * lure), chh * .66, fs(2.4), PALE, a);
  const eye = ramp(P, at('honeypot', .55), at('honeypot', .9));
  dot(cw * .5, chh * .2, fs(1.4), RED, a * eye);
  dot(cw * .5, chh * .2, fs(.55), DEEP, a * eye);
  text('IT CAPTURES WHO VISITS', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: RED, a });
  chip('HONEYPOT', fs(3), fs(4.5), { size: 3, a });
}

function sManmiddle(P) {
  const a = win(P, at('manmiddle', 0), at('manmiddle', .25), at('packet', 0), at('packet', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  figure(cw * .16, chh * .62, fs(2.6), PALE, a);
  serverBox(cw * .84, chh * .46, fs(7), GREEN, a);
  link(cw * .2, chh * .5, cw * .8, chh * .46, GREY, a * .5, true);
  const mid = ramp(P, at('manmiddle', .3), at('manmiddle', .7));
  figure(cw * .5, chh * .6, fs(2.8), RED, a * mid);
  envelope(cw * .5, chh * .42, fs(6), RED, a * mid);
  text('IMPOSTOR IN THE MIDDLE', cw / 2, chh * .2, { size: 3, align: 'center', fill: RED, a });
  text('RECORDS · ALTERS · BLOCKS', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREY, a });
  chip('MAN IN THE MIDDLE', fs(3), fs(4.5), { size: 3, a });
}

function sPacket(P) {
  const a = win(P, at('packet', 0), at('packet', .25), at('peert', 0), at('peert', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const split = ramp(P, at('packet', .25), at('packet', .6));
  const join = ramp(P, at('packet', .65), at('packet', .95));
  for (let i = 0; i < 5; i++) {
    const spread = split * (1 - join);
    const x = cw * (.5 + (i - 2) * .09 * spread + .3 * join), y = chh * (.46 + ((i % 2) ? .06 : -.06) * spread);
    ctx.globalAlpha = a; ctx.fillStyle = GLOW; ctx.fillRect(x - fs(1.8), y - fs(1.3), fs(3.6), fs(2.6)); ctx.globalAlpha = 1;
  }
  text('BROKEN INTO PIECES', cw * .3, chh * .66, { size: 2.6, align: 'center', fill: GREY, a: a * split });
  text('REASSEMBLED', cw * .8, chh * .66, { size: 2.6, align: 'center', fill: GREEN, a: a * join });
  text('EACH HOP CAN TAMPER', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('PACKET', fs(3), fs(4.5), { size: 3, a });
}

function sPeert(P) {
  const a = win(P, at('peert', 0), at('peert', .25), at('proxy', 0), at('proxy', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const pts = [[.25, .32], [.5, .26], [.75, .32], [.32, .62], [.68, .62]];
  pts.forEach(p => node(cw * p[0], chh * p[1], fs(1.5), GREEN, a));
  [[0,1],[1,2],[0,3],[2,4],[3,4],[1,3],[1,4]].forEach(e => link(cw * pts[e[0]][0], chh * pts[e[0]][1], cw * pts[e[1]][0], chh * pts[e[1]][1], GREEN, a * .5));
  const go = ramp(P, at('peert', .3), at('peert', .9));
  dot(cw * (.25 + .5 * go), chh * (.32 + .3 * go), fs(.8), AMBER, a);
  text('EQUAL PEERS, NO CENTRAL SERVER', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: '#cfe8d8', a });
  chip('PEER-TO-PEER', fs(3), fs(4.5), { size: 3, a });
}

function sProxy(P) {
  const a = win(P, at('proxy', 0), at('proxy', .25), at('torbridge', 0), at('torbridge', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .14, chh * .6, fs(2.4), PALE, a);
  serverBox(cw * .5, chh * .46, fs(8), AMBER, a);
  text('PROXY', cw * .5, chh * .62, { size: 2.6, align: 'center', fill: AMBER, a });
  serverBox(cw * .86, chh * .46, fs(7), GREEN, a);
  text('WEBSITE', cw * .86, chh * .62, { size: 2.4, align: 'center', fill: GREEN, a });
  const go = ramp(P, at('proxy', .25), at('proxy', .85));
  dot(cw * (.18 + .64 * go), chh * .5, fs(.8), AMBER, a);
  link(cw * .18, chh * .54, cw * .46, chh * .5, GREY, a * .5, true);
  link(cw * .54, chh * .5, cw * .82, chh * .48, GREY, a * .5, true);
  text('THE SITE SEES THE PROXY, NOT YOU', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('PROXY SERVER', fs(3), fs(4.5), { size: 3, a });
}

function sTorbridge(P) {
  const a = win(P, at('torbridge', 0), at('torbridge', .25), at('vpn', 0), at('vpn', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const listed = [[.24, .34], [.44, .3], [.64, .34]];
  listed.forEach((p, i) => {
    node(cw * p[0], chh * p[1], fs(1.4), GREY, a);
    cross(cw * p[0], chh * p[1], fs(1.6), RED, a);
  });
  text('PUBLIC RELAYS: BLOCKED', cw * .44, chh * .18, { size: 2.6, align: 'center', fill: RED, a });
  const find = ramp(P, at('torbridge', .35), at('torbridge', .8));
  node(cw * .5, chh * .62, fs(1.7), GREEN, a * find);
  text('BRIDGE: UNLISTED', cw * .5, chh * .76, { size: 2.8, align: 'center', fill: GREEN, a: a * find });
  figure(cw * .14, chh * .72, fs(2.2), PALE, a);
  serverBox(cw * .86, chh * .62, fs(6), GLOW, a);
  link(cw * .18, chh * .64, cw * .48, chh * .62, GREEN, a * find * .7, true);
  link(cw * .52, chh * .62, cw * .83, chh * .62, GREEN, a * find * .7, true);
  chip('TOR BRIDGE', fs(3), fs(4.5), { size: 3, a });
}

function sVpn(P) {
  const a = ramp(P, at('vpn', 0), at('vpn', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .18, chh * .6, fs(2.6), PALE, a);
  serverBox(cw * .82, chh * .46, fs(8), GREEN, a);
  const tunnel = ramp(P, at('vpn', .25), at('vpn', .8));
  ctx.globalAlpha = a * tunnel; ctx.strokeStyle = GREEN; ctx.lineWidth = 6; ctx.beginPath();
  ctx.moveTo(cw * .22, chh * .5); ctx.quadraticCurveTo(cw * .5, chh * .3, cw * .78, chh * .46); ctx.stroke(); ctx.globalAlpha = 1;
  lock(cw * .5, chh * .36, fs(2.4), GREEN, a * tunnel);
  text('ONLY THE ENDPOINTS CAN SEE', cw / 2, chh * .68, { size: 2.8, align: 'center', fill: '#cfe8d8', a });
  text('THE TOOLS CHANGE; THE IDEAS STAY', cw / 2, chh * .78, { size: 2.8, align: 'center', fill: GREY, a });
  text('THE END', cw / 2, chh * .9, { size: 3.6, align: 'center', fill: '#e8e2d0', a });
  chip('VPN — VIRTUAL PRIVATE NETWORK', fs(3), fs(4.5), { size: 3, a });
}
scrollStory(P => { sAggregator(P), sAnonymity(P), sBackbone(P), sBlacklist(P), sBruteforce(P), sCookie(P), sDns(P), sEncryption(P), sHoneypot(P), sManmiddle(P), sPacket(P), sPeert(P), sProxy(P), sTorbridge(P), sVpn(P); paperTop(.6); });
