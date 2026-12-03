/* story.js — Basic Internet Security, chapter 16 "Proxy Settings And Foxyproxy": one scene per step, drawn from P alone. */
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
function winBox(x, y, w, h, title, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = '#39434d'; ctx.fillRect(x - w / 2, y - h / 2, w, fs(2.2)); ctx.globalAlpha = 1;
  dot(x - w / 2 + fs(1.6), y - h / 2 + fs(1.1), fs(.55), RED, a);
  dot(x - w / 2 + fs(3.4), y - h / 2 + fs(1.1), fs(.55), AMBER, a);
  dot(x - w / 2 + fs(5.2), y - h / 2 + fs(1.1), fs(.55), GREEN, a);
  if (title) text(title, x + fs(2), y - h / 2 + fs(1.55), { size: 2.4, align: 'center', fill: PALE, a });
}
function fox(x, y, s, a) {
  dot(x, y, s, '#e07b39', a);
  ring(x, y, s * 1.25, '#e07b39', 2, a * .7);
  text('F', x, y + s * .42, { size: 4, align: 'center', fill: PALE, a });
}
function node(x, y, r, col, a) { dot(x, y, r, col, a); ring(x, y, r * 1.7, col, 1.5, a * .5); }
function link(x1, y1, x2, y2, col, a, dash) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1.8;
  if (dash) ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
}
function wall(x, y, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39434d'; ctx.fillRect(x - fs(.8), y - h / 2, fs(1.6), h); ctx.globalAlpha = 1;
  text('✕', x, y + fs(.7), { size: 3.4, align: 'center', fill: RED, a });
}
function button(x, y, w, label, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - fs(1.4), w, fs(2.8)); ctx.globalAlpha = 1;
  text(label, x, y + fs(.6), { size: 2.6, align: 'center', fill: DEEP, a });
}
function check(x, y, on, label, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2;
  ctx.strokeRect(x - fs(1.1), y - fs(1.1), fs(2.2), fs(2.2));
  if (on) { ctx.strokeStyle = GREEN; ctx.beginPath(); ctx.moveTo(x - fs(.8), y); ctx.lineTo(x - fs(.2), y + fs(.7)); ctx.lineTo(x + fs(.9), y - fs(.8)); ctx.stroke(); }
  ctx.globalAlpha = 1;
  text(label, x + fs(2), y + fs(.6), { size: 2.5, align: 'left', fill: PALE, a });
}
function radio(x, y, on, label, a) {
  ring(x, y, fs(1.5), on ? GREEN : GREY, 2, a);
  if (on) dot(x, y, fs(.8), GREEN, a);
  text(label, x + fs(2.2), y + fs(.6), { size: 2.5, align: 'left', fill: PALE, a });
}
function field(x, y, w, label, value, a) {
  text(label, x, y - fs(1.2), { size: 2.3, align: 'left', fill: GREY, a });
  ctx.globalAlpha = a; ctx.fillStyle = '#39434d'; ctx.fillRect(x, y, w, fs(2.2)); ctx.globalAlpha = 1;
  text(value, x + fs(.6), y + fs(1.6), { size: 2.4, align: 'left', fill: PALE, a });
}

function sProxy(P) {
  const a = win(P, at('proxy', 0), at('proxy', .2), at('kinds', 0), at('kinds', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .14, chh * .6, fs(2.6), PALE, a);
  text('YOU', cw * .14, chh * .6 + fs(6), { size: 2.5, align: 'center', fill: GREY, a });
  node(cw * .84, chh * .44, fs(1.6), GLOW, a);
  text('BLOCKED SITE', cw * .84, chh * .44 + fs(5), { size: 2.5, align: 'center', fill: GLOW, a });
  link(cw * .18, chh * .5, cw * .8, chh * .44, RED, a * .8, true);
  wall(cw * .5, chh * .47, chh * .3, a);
  const t = ramp(P, at('proxy', .3), at('proxy', .85));
  node(cw * .5, chh * .78, fs(1.6), GREEN, a * t);
  text('PROXY', cw * .5, chh * .78 + fs(5), { size: 2.5, align: 'center', fill: GREEN, a: a * t });
  link(cw * .18, chh * .56, cw * .47, chh * .76, GREEN, a * t);
  link(cw * .53, chh * .76, cw * .8, chh * .5, GREEN, a * t);
  text('DIRECT: BLOCKED · VIA PROXY: OPEN', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE DETOUR', fs(3), fs(4.5), { size: 3, a });
}
function sKinds(P) {
  const a = win(P, at('kinds', 0), at('kinds', .25), at('manual', 0), at('manual', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const items = [['WEB PROXY', 'JUST A URL', GLOW], ['HTTP PROXY', 'WEB ONLY', AMBER], ['SOCKS PROXY', 'MAIL · CHAT · MORE', GREEN]];
  items.forEach((it, i) => {
    const t = ramp(P, at('kinds', .15 + i * .16), at('kinds', .35 + i * .16)); if (t <= 0) return;
    const x = cw * (.24 + i * .26), y = chh * .46;
    node(x, y, fs(2), it[2], a * t);
    text(it[0], x, y + fs(6.4), { size: 2.6, align: 'center', fill: it[2], a: a * t });
    text(it[1], x, y + fs(9), { size: 2.3, align: 'center', fill: GREY, a: a * t });
  });
  text('PROXY.EXAMPLE.COM:3128', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: PALE, a });
  text('THREE KINDS OF PROXY', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('HOST : PORT', fs(3), fs(4.5), { size: 3, a });
}
function sManual(P) {
  const a = win(P, at('manual', 0), at('manual', .25), at('fields', 0), at('fields', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .5, cw * .58, chh * .48, 'OPTIONS — ADVANCED — NETWORK', a);
  const steps = ['OPTIONS', 'ADVANCED', 'NETWORK TAB', 'SETTINGS'];
  steps.forEach((s, i) => {
    const t = ramp(P, at('manual', .15 + i * .13), at('manual', .35 + i * .13)); if (t <= 0) return;
    const x = cw * (.28 + i * .15), y = chh * .4;
    dot(x, y, fs(1.4), GLOW, a * t);
    text(String(i + 1), x, y + fs(.6), { size: 2.6, align: 'center', fill: DEEP, a: a * t });
    text(s, x, y + fs(4.4), { size: 2.2, align: 'center', fill: GREY, a: a * t });
    if (i < 3) link(x + fs(1.6), y, x + cw * .15 - fs(1.6), y, GREY, a * t * .6);
  });
  radio(cw * .3, chh * .58, true, 'MANUAL PROXY CONFIGURATION', a);
  text('THE BUILT-IN ROUTE', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('FIREFOX 4 SETTINGS', fs(3), fs(4.5), { size: 3, a });
}
function sFields(P) {
  const a = win(P, at('fields', 0), at('fields', .25), at('errors', 0), at('errors', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .5, cw * .6, chh * .48, 'CONNECTION SETTINGS', a);
  field(cw * .26, chh * .38, cw * .3, 'HTTP PROXY', 'PROXY.EXAMPLE.COM', a);
  field(cw * .6, chh * .38, cw * .12, 'PORT', '3128', a);
  field(cw * .26, chh * .52, cw * .3, 'SOCKS PROXY', '192.168.0.1', a);
  field(cw * .6, chh * .52, cw * .12, 'PORT', '8080', a);
  text(':', cw * .585, chh * .38 + fs(1.8), { size: 3.4, align: 'center', fill: AMBER, a });
  text('THE COLON SPLITS HOST AND PORT', cw * .5, chh * .66, { size: 2.5, align: 'center', fill: AMBER, a });
  button(cw * .62, chh * .7, cw * .14, 'OK', GREEN, a);
  text('EACH KIND IN ITS OWN FIELD', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('SAVED FOR ALL FUTURE CONNECTIONS', fs(3), fs(4.5), { size: 3, a });
}
function sErrors(P) {
  const a = win(P, at('errors', 0), at('errors', .25), at('foxyproxy', 0), at('foxyproxy', .25)); if (a <= 0) return;
  bg('#180e10', DEEP);
  winBox(cw * .5, chh * .44, cw * .58, chh * .4, 'ERROR', a);
  text('THE PROXY SERVER IS', cw * .5, chh * .4, { size: 2.7, align: 'center', fill: RED, a });
  text('REFUSING CONNECTIONS', cw * .5, chh * .47, { size: 2.7, align: 'center', fill: RED, a });
  text('OR: UNABLE TO FIND THE PROXY SERVER', cw * .5, chh * .54, { size: 2.4, align: 'center', fill: GREY, a });
  const t = ramp(P, at('errors', .4), at('errors', .7));
  radio(cw * .34, chh * .72, t > .5, 'NO PROXY', a);
  text('FALL BACK TO DIRECT', cw * .58, chh * .72 + fs(.6), { size: 2.5, align: 'left', fill: t > .5 ? GREEN : GREY, a });
  text('A BROKEN PROXY MEANS NO WEB', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('WHEN THE CONFIGURATION FAILS', fs(3), fs(4.5), { size: 3, a });
}
function sFoxyproxy(P) {
  const a = win(P, at('foxyproxy', 0), at('foxyproxy', .25), at('editions', 0), at('editions', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  fox(cw * .5, chh * .4, fs(4), a);
  text('FOXYPROXY', cw * .5, chh * .4 + fs(7.6), { size: 3.4, align: 'center', fill: '#e07b39', a });
  const t = ramp(P, at('foxyproxy', .2), at('foxyproxy', .8));
  [[.2, .7], [.5, .78], [.8, .7]].forEach((p, i) => {
    const u = ramp(P, at('foxyproxy', .25 + i * .15), at('foxyproxy', .45 + i * .15)); if (u <= 0) return;
    node(cw * p[0], chh * p[1], fs(1.4), GREEN, a * u * t);
    link(cw * .5, chh * .48, cw * p[0], chh * p[1], GREEN, a * u * .5, true);
  });
  text('MANY PROXIES, ONE LIST', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('A FREE ADD-ON FOR SWITCHING', fs(3), fs(4.5), { size: 3, a });
}
function sEditions(P) {
  const a = win(P, at('editions', 0), at('editions', .25), at('addbar', 0), at('addbar', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .48, cw * .58, chh * .46, 'ADD-ONS — SEARCH: FOXYPROXY', a);
  const t = ramp(P, at('editions', .2), at('editions', .6));
  fox(cw * .34, chh * .42, fs(2), a);
  text('STANDARD', cw * .46, chh * .42 + fs(.6), { size: 2.7, align: 'left', fill: PALE, a });
  fox(cw * .34, chh * .56, fs(2), a);
  text('BASIC — ENOUGH FOR CIRCUMVENTION', cw * .46, chh * .56 + fs(.6), { size: 2.5, align: 'left', fill: GREEN, a: a * t });
  button(cw * .62, chh * .66, cw * .16, 'INSTALL', GREEN, a * t);
  text('TWO FREE EDITIONS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('BASIC IS SUFFICIENT', fs(3), fs(4.5), { size: 3, a });
}
function sAddbar(P) {
  const a = win(P, at('addbar', 0), at('addbar', .25), at('addproxy', 0), at('addproxy', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .46, cw * .62, chh * .48, 'FOXYPROXY HELP', a);
  text('RESTARTED — HELP SITE OPEN', cw * .5, chh * .42, { size: 2.6, align: 'center', fill: GLOW, a });
  const t = ramp(P, at('addbar', .3), at('addbar', .65));
  check(cw * .3, chh * .54, t > .5, 'ADD-ON BAR', a);
  // add-on bar at bottom
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .19, chh * .66, cw * .62, fs(3.4)); ctx.globalAlpha = 1;
  fox(cw * .76, chh * .66 + fs(1.7), fs(1.3), a * t);
  text('QUICK-START BUTTON, BOTTOM RIGHT', cw * .44, chh * .66 + fs(2.3), { size: 2.4, align: 'center', fill: GREY, a });
  text('OPTIONS > ADD-ON BAR', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ENABLE THE BUTTON', fs(3), fs(4.5), { size: 3, a });
}
function sAddproxy(P) {
  const a = win(P, at('addproxy', 0), at('addproxy', .25), at('switch', 0), at('switch', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .5, cw * .58, chh * .5, 'FOXYPROXY — ADD NEW PROXY', a);
  radio(cw * .28, chh * .36, true, 'MANUAL PROXY CONFIGURATION', a);
  field(cw * .26, chh * .44, cw * .28, 'HOST / IP', 'PROXY.EXAMPLE.COM', a);
  field(cw * .58, chh * .44, cw * .12, 'PORT', '3128', a);
  const t = ramp(P, at('addproxy', .4), at('addproxy', .7));
  check(cw * .28, chh * .6, t > .5, 'SOCKS PROXY?', a);
  button(cw * .62, chh * .66, cw * .14, 'OK', GREEN, a);
  text('REPEAT TO ADD MORE', cw * .42, chh * .66 + fs(.6), { size: 2.5, align: 'center', fill: GREY, a });
  text('TEACH IT YOUR PROXIES', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ADD NEW PROXY', fs(3), fs(4.5), { size: 3, a });
}
function sSwitch(P) {
  const a = win(P, at('switch', 0), at('switch', .25), at('done', 0), at('done', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .19, chh * .78, cw * .62, fs(3.6)); ctx.globalAlpha = 1;
  fox(cw * .76, chh * .78 + fs(1.8), fs(1.4), a);
  const t = ramp(P, at('switch', .2), at('switch', .55));
  winBox(cw * .62, chh * .5, cw * .4, chh * .36, 'PROXIES', a * t);
  const pick = ramp(P, at('switch', .5), at('switch', .8));
  ['NO PROXY', 'PROXY A', 'PROXY B'].forEach((s, i) => {
    const y = chh * (.42 + i * .08);
    if (i === 1 && pick > .5) { ctx.globalAlpha = a * t; ctx.fillStyle = '#22392b'; ctx.fillRect(cw * .45, y - fs(1.6), cw * .34, fs(3)); ctx.globalAlpha = 1; }
    text(s, cw * .48, y + fs(.6), { size: 2.5, align: 'left', fill: i === 1 && pick > .5 ? GREEN : PALE, a: a * t });
  });
  text('RIGHT-CLICK THE FOX, LEFT-CLICK A PROXY', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('SWITCHING IN ONE GESTURE', fs(3), fs(4.5), { size: 3, a });
}
function sDone(P) {
  const a = ramp(P, at('done', 0), at('done', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .14, chh * .6, fs(2.6), PALE, a);
  node(cw * .5, chh * .72, fs(1.6), GREEN, a);
  text('CHOSEN PROXY', cw * .5, chh * .72 + fs(5), { size: 2.5, align: 'center', fill: GREEN, a });
  node(cw * .84, chh * .44, fs(1.6), GLOW, a);
  text('THE SITE', cw * .84, chh * .44 + fs(5), { size: 2.5, align: 'center', fill: GLOW, a });
  const t = ramp(P, at('done', .2), at('done', .8));
  const px = cw * (.18 + .62 * t), py = chh * (.52 + .14 * Math.sin(t * Math.PI));
  link(cw * .18, chh * .52, cw * .47, chh * .7, GREEN, a);
  link(cw * .53, chh * .7, cw * .8, chh * .48, GREEN, a);
  dot(px, py, fs(.9), AMBER, a);
  wall(cw * .5, chh * .4, chh * .2, a * .7);
  text('BLOCKED ROAD, WORKING DETOUR', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('OR NO PROXY AT ALL — YOUR CHOICE', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GREY, a });
  chip('ONE CLICK TO CHANGE ROUTE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sProxy(P); sKinds(P); sManual(P); sFields(P); sErrors(P); sFoxyproxy(P); sEditions(P); sAddbar(P); sAddproxy(P); sSwitch(P); sDone(P); paperTop(.6); });
