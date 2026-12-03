/* story.js — Basic Internet Security, chapter 42 "Vpn On Android Phones": one scene per step, drawn from P alone. */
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

function sBefore(P) {
  const a = win(P, at('before', 0), at('before', .2), at('settings', 0), at('settings', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  phone(cw * .3, chh * .5, fs(7), GLOW, a);
  text('YOUR IP: GERMANY', cw * .3, chh * .85, { size: 2.6, align: 'center', fill: GREY, a });
  globe(cw * .68, chh * .46, fs(6.5), GLOW, a);
  const pin = ramp(P, at('before', .3), at('before', .7));
  dot(cw * .66, chh * .4, fs(1.1), AMBER, a * pin);
  ring(cw * .66, chh * .4, fs(2), AMBER, 2, a * pin);
  text('WHATISMYIPADDRESS.COM', cw * .68, chh * .72, { size: 2.4, align: 'center', fill: '#cfe8f2', a });
  chip('WHERE THE NET THINKS YOU ARE', fs(3), fs(4.5), { size: 3, a });
}

function sSettings(P) {
  const a = win(P, at('settings', 0), at('settings', .25), at('networks', 0), at('networks', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  phone(cw * .5, chh * .52, fs(9), GLOW, a);
  const open = ramp(P, at('settings', .25), at('settings', .7));
  ring(cw * .5, chh * .42, fs(2.6), AMBER, 3, a);
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4 + open * .6;
    dot(cw * .5 + Math.cos(ang) * fs(2.6), chh * .42 + Math.sin(ang) * fs(2.6), fs(.55), AMBER, a);
  }
  text('SETTINGS', cw * .5, chh * .62, { size: 3, align: 'center', fill: '#e8e2d0', a });
  hbar(cw * .38, chh * .7, cw * .24, GREY, a * .6);
  hbar(cw * .38, chh * .76, cw * .18, GREY, a * .4);
  chip('OPEN THE ANDROID MENU', fs(3), fs(4.5), { size: 3, a });
}

function sNetworks(P) {
  const a = win(P, at('networks', 0), at('networks', .25), at('vpnoptions', 0), at('vpnoptions', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const rows = ['WI-FI', 'MOBILE DATA', 'WIRELESS & NETWORKS', 'DISPLAY'];
  rows.forEach((s, i) => {
    const t = ramp(P, at('networks', .15 + i * .12), at('networks', .3 + i * .12)); if (t <= 0) return;
    const y = chh * (.3 + i * .13), hot = i === 2;
    ctx.globalAlpha = a * t; ctx.fillStyle = hot ? '#1f7a6d' : '#22303c'; ctx.fillRect(cw * .18, y, cw * .64, chh * .09); ctx.globalAlpha = 1;
    text(s, cw * .22, y + chh * .058, { size: 2.6, fill: hot ? '#e8fff8' : GREY, a: a * t });
  });
  text('CHOOSE WIRELESS & NETWORKS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ALL CONNECTIONS LIVE HERE', fs(3), fs(4.5), { size: 3, a });
}

function sVpnoptions(P) {
  const a = win(P, at('vpnoptions', 0), at('vpnoptions', .25), at('type', 0), at('type', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const scroll = ramp(P, at('vpnoptions', .2), at('vpnoptions', .7));
  const rows = ['BLUETOOTH', 'VPN SETTINGS', 'TETHERING'];
  rows.forEach((s, i) => {
    const y = chh * (.34 + i * .13 - scroll * .06), hot = i === 1;
    ctx.globalAlpha = a; ctx.fillStyle = hot ? '#1f7a6d' : '#22303c'; ctx.fillRect(cw * .18, y, cw * .64, chh * .09); ctx.globalAlpha = 1;
    text(s, cw * .22, y + chh * .058, { size: 2.6, fill: hot ? '#e8fff8' : GREY, a });
  });
  const add = ramp(P, at('vpnoptions', .55), at('vpnoptions', .85));
  ctx.globalAlpha = a * add; ctx.fillStyle = AMBER; ctx.fillRect(cw * .62, chh * .18, cw * .2, chh * .08); ctx.globalAlpha = 1;
  text('+ ADD VPN', cw * .72, chh * .235, { size: 2.6, align: 'center', fill: DEEP, a: a * add });
  chip('SCROLL DOWN TO VPN SETTINGS', fs(3), fs(4.5), { size: 3, a });
}

function sType(P) {
  const a = win(P, at('type', 0), at('type', .25), at('name', 0), at('name', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const doors = [['PPTP', GREY], ['L2TP/IPSEC PSK', GREEN], ['L2TP/IPSEC CRT', GREY]];
  doors.forEach((d, i) => {
    const t = ramp(P, at('type', .15 + i * .15), at('type', .35 + i * .15)); if (t <= 0) return;
    const x = cw * (.2 + i * .3), y = chh * .52, hot = i === 1;
    ctx.globalAlpha = a * t; ctx.strokeStyle = d[1]; ctx.lineWidth = hot ? 3.5 : 2;
    ctx.strokeRect(x - fs(5.5), y - fs(7), fs(11), fs(14)); ctx.globalAlpha = 1;
    dot(x + fs(3.6), y, fs(.6), d[1], a * t);
    text(d[0], x, y + fs(11), { size: 2.2, align: 'center', fill: d[1], a: a * t });
    if (hot) check(x, y - fs(3), fs(2), GREEN, a * t);
  });
  text('TYPES ARE NOT INTERCHANGEABLE', cw / 2, chh * .16, { size: 3, align: 'center', fill: AMBER, a });
  chip('A VITAL STEP', fs(3), fs(4.5), { size: 3, a });
}

function sName(P) {
  const a = win(P, at('name', 0), at('name', .25), at('server', 0), at('server', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  phone(cw * .5, chh * .52, fs(10), GLOW, a);
  text('VPN NAME', cw * .5, chh * .36, { size: 2.8, align: 'center', fill: GREY, a });
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.strokeRect(cw * .36, chh * .42, cw * .28, chh * .09); ctx.globalAlpha = 1;
  const typed = ramp(P, at('name', .3), at('name', .8));
  const word = 'MY TUNNEL'.slice(0, Math.floor(typed * 9));
  text(word, cw * .38, chh * .48, { size: 2.8, fill: '#e8e2d0', a });
  text('ANY NAME YOU LIKE', cw * .5, chh * .62, { size: 2.6, align: 'center', fill: GLOW, a });
  text('CONFIRM WITH OK', cw * .5, chh * .7, { size: 2.4, align: 'center', fill: GREY, a });
  chip('NAME THE CONNECTION', fs(3), fs(4.5), { size: 3, a });
}

function sServer(P) {
  const a = win(P, at('server', 0), at('server', .25), at('psk', 0), at('psk', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  phone(cw * .3, chh * .52, fs(8), GLOW, a);
  serverBox(cw * .72, chh * .44, fs(9), GREEN, a);
  const typed = ramp(P, at('server', .25), at('server', .75));
  const word = 'tunnel.greenhost.nl'.slice(0, Math.floor(typed * 19));
  text(word, cw * .72, chh * .62, { size: 2.6, align: 'center', fill: '#cfe8d8', a });
  const go = ramp(P, at('server', .5), at('server', .85));
  link(cw * .38, chh * .48, cw * (.38 + .24 * go), chh * .46, GREEN, a, true);
  text('FROM YOUR PROVIDER', cw * .72, chh * .72, { size: 2.4, align: 'center', fill: GREY, a });
  chip('THE VPN SERVER', fs(3), fs(4.5), { size: 3, a });
}

function sPsk(P) {
  const a = win(P, at('psk', 0), at('psk', .25), at('save', 0), at('save', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  serverBox(cw * .22, chh * .44, fs(8), GREEN, a);
  phone(cw * .78, chh * .52, fs(8), GLOW, a);
  const pass = ramp(P, at('psk', .25), at('psk', .8));
  keyIcon(cw * (.3 + .4 * pass), chh * .44, fs(3.4), AMBER, a);
  text('PRE-SHARED KEY', cw / 2, chh * .66, { size: 3, align: 'center', fill: AMBER, a });
  text('A GENERAL SHARED PASSWORD', cw / 2, chh * .75, { size: 2.6, align: 'center', fill: GREY, a });
  text('CERTIFICATE CONNECTIONS SKIP THIS', cw / 2, chh * .83, { size: 2.4, align: 'center', fill: GREY, a });
  chip('THE SHARED SECRET', fs(3), fs(4.5), { size: 3, a });
}

function sSave(P) {
  const a = win(P, at('save', 0), at('save', .25), at('connect', 0), at('connect', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  phone(cw * .34, chh * .52, fs(9), GLOW, a);
  const press = ramp(P, at('save', .3), at('save', .6));
  ctx.globalAlpha = a; ctx.fillStyle = press > .5 ? GREEN : '#39434d'; ctx.fillRect(cw * .26, chh * .62, cw * .16, chh * .08); ctx.globalAlpha = 1;
  text('SAVE', cw * .34, chh * .675, { size: 2.6, align: 'center', fill: press > .5 ? DEEP : PALE, a });
  const back = ramp(P, at('save', .55), at('save', .9));
  ctx.globalAlpha = a * back; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .56, chh * .36, cw * .3, chh * .1); ctx.globalAlpha = 1;
  text('MY TUNNEL', cw * .59, chh * .425, { size: 2.6, fill: '#cfe8f2', a: a * back });
  text('VPN OVERVIEW', cw * .71, chh * .28, { size: 2.6, align: 'center', fill: GREY, a: a * back });
  chip('MENU + SAVE', fs(3), fs(4.5), { size: 3, a });
}

function sConnect(P) {
  const a = win(P, at('connect', 0), at('connect', .25), at('moved', 0), at('moved', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  phone(cw * .5, chh * .52, fs(10), GLOW, a);
  text('USERNAME: BILL', cw * .5, chh * .4, { size: 2.6, align: 'center', fill: '#e8e2d0', a });
  text('PASSWORD: ••••••••', cw * .5, chh * .48, { size: 2.6, align: 'center', fill: '#e8e2d0', a });
  const press = ramp(P, at('connect', .35), at('connect', .65));
  ctx.globalAlpha = a; ctx.fillStyle = press > .5 ? GREEN : '#39434d'; ctx.fillRect(cw * .4, chh * .56, cw * .2, chh * .08); ctx.globalAlpha = 1;
  text('CONNECT', cw * .5, chh * .615, { size: 2.6, align: 'center', fill: press > .5 ? DEEP : PALE, a });
  const on = ramp(P, at('connect', .6), at('connect', .9));
  keyIcon(cw * .5, chh * .24, fs(2.2), GREEN, a * on);
  text('CONNECTED', cw * .5, chh * .74, { size: 3, align: 'center', fill: GREEN, a: a * on });
  chip('THE KEY ICON IN THE TOP BAR', fs(3), fs(4.5), { size: 3, a });
}

function sMoved(P) {
  const a = win(P, at('moved', 0), at('moved', .25), at('warning', 0), at('warning', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  globe(cw * .5, chh * .46, fs(8), GLOW, a);
  const hop = ramp(P, at('moved', .25), at('moved', .75));
  const px = cw * (.46 + .1 * hop), py = chh * (.42 - .05 * hop);
  dot(px, py, fs(1.2), GREEN, a); ring(px, py, fs(2.2), GREEN, 2, a);
  text(hop > .5 ? 'NOW: NETHERLANDS' : 'BEFORE: GERMANY', cw / 2, chh * .72, { size: 3, align: 'center', fill: GREEN, a });
  text('FAST TRAVELLING', cw / 2, chh * .81, { size: 2.6, align: 'center', fill: GREY, a });
  chip('YEAH, WE MOVED', fs(3), fs(4.5), { size: 3, a });
}

function sWarning(P) {
  const a = ramp(P, at('warning', 0), at('warning', .3)); if (a <= 0) return;
  bg('#1a1214', DEEP);
  phone(cw * .4, chh * .5, fs(9), GLOW, a);
  const drop = ramp(P, at('warning', .25), at('warning', .65));
  keyIcon(cw * .4, chh * .28, fs(2.4), GREEN, a * (1 - drop));
  cross(cw * .4, chh * .28, fs(2.4), RED, a * drop);
  text('SIGNAL LOST', cw * .4, chh * .82, { size: 2.6, align: 'center', fill: RED, a: a * drop });
  const hand = ramp(P, at('warning', .55), at('warning', .9));
  figure(cw * .72, chh * .78, fs(2.8), PALE, a * hand);
  text('REACTIVATE BY HAND', cw * .72, chh * .9, { size: 2.6, align: 'center', fill: AMBER, a: a * hand });
  text('IT DOES NOT SWITCH ITSELF BACK ON', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('WARNING: LOSING CONNECTIVITY', fs(3), fs(4.5), { size: 3, a });
}
scrollStory(P => { sBefore(P), sSettings(P), sNetworks(P), sVpnoptions(P), sType(P), sName(P), sServer(P), sPsk(P), sSave(P), sConnect(P), sMoved(P), sWarning(P); paperTop(.6); });
