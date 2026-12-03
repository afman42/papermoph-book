/* story.js — Basic Internet Security, chapter 45 "How The Net Works": one scene per step, drawn from P alone. */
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

function sShare(P) {
  const a = win(P, at('share', 0), at('share', .2), at('lan', 0), at('lan', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const pts = [[.2, .3], [.5, .22], [.8, .3], [.3, .62], [.7, .62], [.5, .48]];
  pts.forEach((p, i) => {
    const t = ramp(P, at('share', .1 + i * .1), at('share', .3 + i * .1)); if (t <= 0) return;
    node(cw * p[0], chh * p[1], fs(1.3), GLOW, a * t);
  });
  [[0,1],[1,2],[0,3],[2,4],[3,5],[4,5],[1,5]].forEach((e, i) => {
    const t = ramp(P, at('share', .3 + i * .07), at('share', .5 + i * .07)); if (t <= 0) return;
    link(cw * pts[e[0]][0], chh * pts[e[0]][1], cw * pts[e[1]][0], chh * pts[e[1]][1], GLOW, a * t * .6);
  });
  text('NETWORKS OF NETWORKS', cw / 2, chh * .84, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('CONNECT AND SHARE', fs(3), fs(4.5), { size: 3, a });
}

function sLan(P) {
  const a = win(P, at('lan', 0), at('lan', .25), at('routers', 0), at('routers', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
  ctx.strokeRect(cw * .14, chh * .24, cw * .72, chh * .5); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('ONE PLACE: THE LAN', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: GREY, a });
  const pts = [[.26, .4], [.5, .34], [.74, .4], [.5, .62]];
  pts.forEach((p, i) => {
    node(cw * p[0], chh * p[1], fs(1.4), i === 3 ? AMBER : GLOW, a);
    if (i < 3) link(cw * p[0], chh * p[1], cw * .5, chh * .62, GLOW, a * .5);
  });
  text('FILES · PRINTERS · GAMES', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: '#cfe8f2', a });
  chip('LOCAL AREA NETWORK', fs(3), fs(4.5), { size: 3, a });
}

function sRouters(P) {
  const a = win(P, at('routers', 0), at('routers', .25), at('isp', 0), at('isp', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  node(cw * .2, chh * .5, fs(1.6), GLOW, a); node(cw * .8, chh * .5, fs(1.6), GLOW, a);
  text('NETWORK A', cw * .2, chh * .64, { size: 2.4, align: 'center', fill: GREY, a });
  text('NETWORK B', cw * .8, chh * .64, { size: 2.4, align: 'center', fill: GREY, a });
  serverBox(cw * .5, chh * .46, fs(8), AMBER, a);
  text('ROUTER', cw * .5, chh * .64, { size: 2.6, align: 'center', fill: AMBER, a });
  const go = ramp(P, at('routers', .3), at('routers', .85));
  dot(cw * (.2 + .6 * go), chh * .5, fs(.8), AMBER, a);
  link(cw * .2, chh * .5, cw * .8, chh * .5, GREY, a * .4, true);
  text('ORIGIN → DESTINATION', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('MANAGING THE FLOW', fs(3), fs(4.5), { size: 3, a });
}

function sIsp(P) {
  const a = win(P, at('isp', 0), at('isp', .25), at('backbone', 0), at('backbone', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const hops = [[.14, 'YOU'], [.36, 'ISP 1'], [.58, 'ISP 2'], [.8, 'NATIONAL']];
  hops.forEach((h, i) => {
    const t = ramp(P, at('isp', .15 + i * .15), at('isp', .3 + i * .15)); if (t <= 0) return;
    node(cw * h[0], chh * .46, fs(1.5), i === 0 ? PALE : GLOW, a * t);
    text(h[1], cw * h[0], chh * .6, { size: 2.4, align: 'center', fill: GREY, a: a * t });
    if (i < 3) link(cw * h[0], chh * .46, cw * hops[i + 1][0], chh * .46, GLOW, a * t * .6);
  });
  const go = ramp(P, at('isp', .3), at('isp', .9));
  dot(cw * (.14 + .66 * go), chh * .46, fs(.8), AMBER, a);
  text('THE NEXT HOP', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('OFTEN ANOTHER PROVIDER', cw / 2, chh * .78, { size: 2.6, align: 'center', fill: GREY, a });
  chip('INTERNET SERVICE PROVIDERS', fs(3), fs(4.5), { size: 3, a });
}

function sBackbone(P) {
  const a = win(P, at('backbone', 0), at('backbone', .25), at('standards', 0), at('standards', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  globe(cw * .5, chh * .5, fs(9), GLOW, a);
  const sats = [[.18, .2], [.82, .2], [.5, .1]];
  sats.forEach((s, i) => {
    const t = ramp(P, at('backbone', .25 + i * .15), at('backbone', .45 + i * .15)); if (t <= 0) return;
    dot(cw * s[0], chh * s[1], fs(1), AMBER, a * t);
    link(cw * s[0], chh * s[1], cw * .5, chh * .5, AMBER, a * t * .5, true);
  });
  text('FIBRE CABLES + SATELLITES', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: '#cfe8f2', a });
  text('GATEWAYS CAN BE WATCHED', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE BACKBONE', fs(3), fs(4.5), { size: 3, a });
}

function sStandards(P) {
  const a = win(P, at('standards', 0), at('standards', .25), at('ipaddress', 0), at('ipaddress', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  node(cw * .18, chh * .5, fs(1.8), GLOW, a); node(cw * .82, chh * .5, fs(1.8), GLOW, a);
  const go = ramp(P, at('standards', .25), at('standards', .85));
  link(cw * .18, chh * .5, cw * (.18 + .64 * go), chh * .5, GREEN, a);
  text('ANY TWO COMPUTERS, ANYWHERE', cw / 2, chh * .24, { size: 3, align: 'center', fill: '#e8e2d0', a });
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .34, chh * .64, cw * .32, chh * .1); ctx.globalAlpha = 1;
  text('IP: THE COMMON STANDARD', cw * .5, chh * .7, { size: 2.6, align: 'center', fill: GREEN, a });
  text('CONNECTIVITY IS ITS OWN REWARD', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('ONE GLOBAL INTERNET', fs(3), fs(4.5), { size: 3, a });
}

function sIpaddress(P) {
  const a = win(P, at('ipaddress', 0), at('ipaddress', .25), at('dns', 0), at('dns', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(cw * .2, chh * .3, cw * .6, chh * .34);
  ctx.fillStyle = GLOW; ctx.fillRect(cw * .24, chh * .34, cw * .52, chh * .26); ctx.globalAlpha = 1;
  text('207.123.209.9', cw / 2, chh * .49, { size: 4, align: 'center', fill: DEEP, a });
  const again = ramp(P, at('ipaddress', .5), at('ipaddress', .85));
  text('RECONNECT → MAYBE A NEW ONE', cw / 2, chh * .74, { size: 2.8, align: 'center', fill: AMBER, a: a * again });
  text('LIKE A POSTAL ADDRESS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('YOUR NUMERIC ADDRESS', fs(3), fs(4.5), { size: 3, a });
}

function sDns(P) {
  const a = win(P, at('dns', 0), at('dns', .25), at('ipv6', 0), at('ipv6', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  text('www.freepressunlimited.org', cw * .3, chh * .36, { size: 2.6, align: 'center', fill: '#e8e2d0', a });
  serverBox(cw * .5, chh * .52, fs(8), AMBER, a);
  text('DNS', cw * .5, chh * .68, { size: 2.8, align: 'center', fill: AMBER, a });
  const go = ramp(P, at('dns', .3), at('dns', .8));
  link(cw * .3, chh * .42, cw * .46, chh * .5, GREY, a * go, true);
  link(cw * .54, chh * .5, cw * .72, chh * .6, GREEN, a * go, true);
  text('195.190.28.213', cw * .74, chh * .66, { size: 3, align: 'center', fill: GREEN, a: a * go });
  text('NAMES FOR HUMANS, NUMBERS FOR COMPUTERS', cw / 2, chh * .86, { size: 2.5, align: 'center', fill: GREY, a });
  chip('THE DOMAIN NAME SYSTEM', fs(3), fs(4.5), { size: 3, a });
}

function sIpv6(P) {
  const a = win(P, at('ipv6', 0), at('ipv6', .25), at('protocols', 0), at('protocols', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const drain = ramp(P, at('ipv6', .25), at('ipv6', .7));
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.strokeRect(cw * .14, chh * .3, cw * .3, chh * .3); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.fillRect(cw * .14, chh * (.6 - .3 * (1 - drain)), cw * .3, chh * .3 * (1 - drain)); ctx.globalAlpha = 1;
  text('IPV4: 4.2 BILLION', cw * .29, chh * .68, { size: 2.4, align: 'center', fill: RED, a });
  text('EXHAUSTED, EARLY 2011', cw * .29, chh * .75, { size: 2.2, align: 'center', fill: GREY, a });
  const big = ramp(P, at('ipv6', .5), at('ipv6', .9));
  ctx.globalAlpha = a * big; ctx.strokeStyle = GREEN; ctx.lineWidth = 2; ctx.strokeRect(cw * .56, chh * .26, cw * .34, chh * .38); ctx.globalAlpha = 1;
  text('IPV6', cw * .73, chh * .44, { size: 3.6, align: 'center', fill: GREEN, a: a * big });
  text('2001:0db8:85a3:…:7334', cw * .73, chh * .52, { size: 2, align: 'center', fill: GREY, a: a * big });
  text('FAR LARGER, FAR LONGER', cw * .73, chh * .7, { size: 2.4, align: 'center', fill: GREEN, a: a * big });
  chip('RUNNING OUT OF ADDRESSES', fs(3), fs(4.5), { size: 3, a });
}

function sProtocols(P) {
  const a = win(P, at('protocols', 0), at('protocols', .25), at('web', 0), at('web', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const kinds = [['E-MAIL', 'SMTP'], ['CHAT', 'XMPP'], ['FILES', 'FTP'], ['PEER-TO-PEER', 'BITTORRENT'], ['NEWS', 'NNTP'], ['VOICE', 'VOIP']];
  kinds.forEach((k, i) => {
    const t = ramp(P, at('protocols', .12 + i * .11), at('protocols', .27 + i * .11)); if (t <= 0) return;
    const x = cw * (.16 + (i % 3) * .28), y = chh * (.3 + Math.floor(i / 3) * .26);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(x, y, cw * .24, chh * .16); ctx.globalAlpha = 1;
    text(k[0], x + cw * .12, y + chh * .07, { size: 2.4, align: 'center', fill: '#cfe8f2', a: a * t });
    text(k[1], x + cw * .12, y + chh * .12, { size: 2.4, align: 'center', fill: GLOW, a: a * t });
  });
  text('EACH KIND OF DATA, ITS OWN PROTOCOL', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('MANY FORMS OF INFORMATION', fs(3), fs(4.5), { size: 3, a });
}

function sWeb(P) {
  const a = win(P, at('web', 0), at('web', .25), at('journey', 0), at('journey', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .2, chh * .26, cw * .6, chh * .42); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#39434d'; ctx.fillRect(cw * .2, chh * .26, cw * .6, chh * .07); ctx.globalAlpha = 1;
  const secure = ramp(P, at('web', .4), at('web', .8));
  text(secure > .5 ? 'https://' : 'http://', cw * .26, chh * .305, { size: 2.6, fill: secure > .5 ? GREEN : GREY, a });
  lock(cw * .5, chh * .46, fs(3), secure > .5 ? GREEN : GREY, a);
  text(secure > .5 ? 'HTTPS + TLS ENCRYPTION' : 'HTTP', cw * .5, chh * .6, { size: 2.8, align: 'center', fill: secure > .5 ? GREEN : GREY, a });
  text('THE WEB IS ONE USE OF THE INTERNET', cw / 2, chh * .8, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('BROWSER → WEB', fs(3), fs(4.5), { size: 3, a });
}

function sJourney(P) {
  const a = win(P, at('journey', 0), at('journey', .25), at('censorship', 0), at('censorship', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const pts = [[.1, .5], [.26, .32], [.42, .58], [.58, .36], [.74, .56], [.9, .42]];
  pts.forEach((p, i) => { node(cw * p[0], chh * p[1], fs(1.3), i === 0 ? PALE : i === 5 ? GREEN : GLOW, a); });
  const go = ramp(P, at('journey', .2), at('journey', .9));
  const seg = Math.floor(go * 5);
  for (let i = 0; i < seg && i < 5; i++) link(cw * pts[i][0], chh * pts[i][1], cw * pts[i + 1][0], chh * pts[i + 1][1], AMBER, a);
  text('YOU', cw * .1, chh * .62, { size: 2.4, align: 'center', fill: GREY, a });
  text('THE SITE', cw * .9, chh * .54, { size: 2.4, align: 'center', fill: GREEN, a });
  text('5–30 HOPS', cw / 2, chh * .2, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  text('DNS FIRST, THEN ROUTER TO ROUTER', cw / 2, chh * .82, { size: 2.6, align: 'center', fill: GREY, a });
  chip('FOLLOW YOUR INFORMATION', fs(3), fs(4.5), { size: 3, a });
}

function sCensorship(P) {
  const a = win(P, at('censorship', 0), at('censorship', .25), at('ports', 0), at('ports', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  node(cw * .16, chh * .5, fs(1.6), PALE, a); node(cw * .84, chh * .5, fs(1.6), GREEN, a);
  link(cw * .16, chh * .5, cw * .84, chh * .5, GREY, a * .5, true);
  const wall = ramp(P, at('censorship', .3), at('censorship', .7));
  ctx.globalAlpha = a * wall; ctx.fillStyle = RED; ctx.fillRect(cw * .48, chh * (.5 - .22 * wall), cw * .04, chh * .44 * wall); ctx.globalAlpha = 1;
  text('FIREWALL', cw * .5, chh * .24, { size: 2.8, align: 'center', fill: RED, a: a * wall });
  serverBox(cw * .32, chh * .72, fs(6), AMBER, a);
  text('DNS, ABUSED', cw * .32, chh * .84, { size: 2.4, align: 'center', fill: AMBER, a });
  text('NETWORKS · DOMAINS · PROTOCOLS · CONTENT', cw / 2, chh * .16, { size: 2.5, align: 'center', fill: GREY, a });
  chip('WHY THIS MATTERS', fs(3), fs(4.5), { size: 3, a });
}

function sPorts(P) {
  const a = ramp(P, at('ports', 0), at('ports', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const layers = [['HTTPS', GREEN], ['TLS', GLOW], ['TCP', AMBER], ['IP', GREY]];
  layers.forEach((L, i) => {
    const t = ramp(P, at('ports', .15 + i * .14), at('ports', .3 + i * .14)); if (t <= 0) return;
    const y = chh * (.26 + i * .11), w = cw * (.3 + i * .07);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .5 - w / 2, y, w, chh * .085); ctx.globalAlpha = 1;
    text(L[0], cw * .5, y + chh * .058, { size: 2.8, align: 'center', fill: L[1], a: a * t });
  });
  const ports = [['80', 'WEB'], ['443', 'SECURE WEB'], ['53', 'DNS'], ['25', 'SEND MAIL']];
  ports.forEach((p, i) => {
    const t = ramp(P, at('ports', .55 + i * .09), at('ports', .68 + i * .09)); if (t <= 0) return;
    const x = cw * (.14 + i * .24);
    ring(x + cw * .1, chh * .8, fs(2.2), GLOW, 2, a * t);
    text(p[0], x + cw * .1, chh * .8 + fs(.7), { size: 2.4, align: 'center', fill: PALE, a: a * t });
    text(p[1], x + cw * .1, chh * .9, { size: 2, align: 'center', fill: GREY, a: a * t });
  });
  chip('LAYERS AND NUMBERED PORTS', fs(3), fs(4.5), { size: 3, a });
}
scrollStory(P => { sShare(P), sLan(P), sRouters(P), sIsp(P), sBackbone(P), sStandards(P), sIpaddress(P), sDns(P), sIpv6(P), sProtocols(P), sWeb(P), sJourney(P), sCensorship(P), sPorts(P); paperTop(.6); });
