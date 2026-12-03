/* story.js — Basic Internet Security, chapter 25 "Installing PGP on Ubuntu": one scene per step, drawn from P alone. */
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
function envelope(x, y, w, col, a) {
  const h = w * .62;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x, y + h * .1); ctx.lineTo(x + w / 2, y - h / 2); ctx.stroke();
  ctx.globalAlpha = 1;
}
function keyIcon(x, y, s, col, a) {
  ring(x - s * .55, y, s * .42, col, Math.max(2, s * .16), a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .16); ctx.beginPath();
  ctx.moveTo(x - s * .15, y); ctx.lineTo(x + s * .85, y);
  ctx.moveTo(x + s * .5, y); ctx.lineTo(x + s * .5, y + s * .38);
  ctx.moveTo(x + s * .82, y); ctx.lineTo(x + s * .82, y + s * .38); ctx.stroke(); ctx.globalAlpha = 1;
}
function dialog(x, y, w, h, title, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#16222e'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - h / 2, w, fs(2.6)); ctx.globalAlpha = 1;
  text(title, x - w / 2 + fs(1.2), y - h / 2 + fs(1.95), { size: 2.2, align: 'left', fill: DEEP, a });
}
function button(x, y, w, label, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - fs(1.5), w, fs(3)); ctx.globalAlpha = 1;
  text(label, x, y + fs(.75), { size: 2.2, align: 'center', fill: DEEP, a });
}
function progBar(x, y, w, t, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 1.6;
  ctx.strokeRect(x - w / 2, y - fs(1), w, fs(2));
  ctx.fillStyle = col; ctx.fillRect(x - w / 2 + 2, y - fs(1) + 2, (w - 4) * clamp(t), fs(2) - 4); ctx.globalAlpha = 1;
}
function check(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .22); ctx.beginPath();
  ctx.moveTo(x - s * .6, y); ctx.lineTo(x - s * .15, y + s * .5); ctx.lineTo(x + s * .65, y - s * .55); ctx.stroke(); ctx.globalAlpha = 1;
}
function xmark(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .22); ctx.beginPath();
  ctx.moveTo(x - s * .5, y - s * .5); ctx.lineTo(x + s * .5, y + s * .5);
  ctx.moveTo(x + s * .5, y - s * .5); ctx.lineTo(x - s * .5, y + s * .5); ctx.stroke(); ctx.globalAlpha = 1;
}
function usb(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s * .5, y - s * .3, s, s * 1.1);
  ctx.fillStyle = GREY; ctx.fillRect(x - s * .32, y - s * .62, s * .64, s * .32); ctx.globalAlpha = 1;
}

function sCentre(P) {
  const a = win(P, at('centre', 0), at('centre', .25), at('search', 0), at('search', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw * .32, chh * .44, cw * .34, chh * .4, 'APPLICATIONS', GLOW, a);
  text('UBUNTU SOFTWARE', cw * .32, chh * .44, { size: 2.4, align: 'center', fill: PALE, a });
  text('CENTER', cw * .32, chh * .5, { size: 2.4, align: 'center', fill: PALE, a });
  const t = ramp(P, at('centre', .3), at('centre', .65));
  link(cw * .5, chh * .44, cw * .62, chh * .44, GLOW, a * t, true);
  dialog(cw * .76, chh * .44, cw * .34, chh * .4, 'SOFTWARE CENTER', AMBER, a * t);
  lock(cw * .76, chh * .5, fs(1.6), AMBER, a * t);
  text('OPEN THE SOFTWARE CENTRE', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('APPLICATIONS > SOFTWARE CENTER', fs(3), fs(4.5), { size: 3, a });
}
function sSearch(P) {
  const a = win(P, at('search', 0), at('search', .25), at('pick', 0), at('pick', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .74, chh * .54, 'UBUNTU SOFTWARE CENTER', GLOW, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 1.6; ctx.strokeRect(cw * .2, chh * .36, cw * .5, fs(3.4)); ctx.globalAlpha = 1;
  const typed = ramp(P, at('search', .2), at('search', .6));
  text('ENIGMAIL'.slice(0, Math.max(1, Math.round(8 * typed))), cw * .23, chh * .36 + fs(2.4), { size: 2.6, align: 'left', fill: PALE, a });
  const t = ramp(P, at('search', .5), at('search', .8));
  text('ENIGMAIL — RESULTS APPEAR AUTOMATICALLY', cw / 2, chh * .62, { size: 2.4, align: 'center', fill: GREEN, a: a * t });
  chip('TYPE: ENIGMAIL', fs(3), fs(4.5), { size: 3, a });
}
function sPick(P) {
  const a = win(P, at('pick', 0), at('pick', .25), at('install', 0), at('install', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .52, cw * .7, chh * .52, 'SEARCH RESULTS', GLOW, a);
  const rows = ['ENIGMAIL', 'OTHER PACKAGE', 'OTHER PACKAGE'];
  rows.forEach((s, i) => {
    const y = chh * (.42 + i * .1);
    if (i === 0) { ctx.globalAlpha = a * .25; ctx.fillStyle = AMBER; ctx.fillRect(cw * .2, y - fs(1.6), cw * .6, fs(3.2)); ctx.globalAlpha = 1; }
    text(s, cw * .24, y + fs(.8), { size: 2.5, align: 'left', fill: i === 0 ? AMBER : GREY, a });
  });
  text('HIGHLIGHTED BY DEFAULT', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('HIGHLIGHT ENIGMAIL', fs(3), fs(4.5), { size: 3, a });
}
function sInstall(P) {
  const a = win(P, at('install', 0), at('install', .25), at('password', 0), at('password', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .66, chh * .48, 'ENIGMAIL', GLOW, a);
  button(cw * .36, chh * .5, cw * .18, 'INSTALL', GREEN, a);
  const t = ramp(P, at('install', .35), at('install', .7));
  text('AUTHENTICATE?', cw * .66, chh * .5 + fs(.8), { size: 2.6, align: 'center', fill: AMBER, a: a * t });
  text('CLICK INSTALL', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('CLICK INSTALL', fs(3), fs(4.5), { size: 3, a });
}
function sPassword(P) {
  const a = win(P, at('password', 0), at('password', .25), at('progress', 0), at('progress', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .64, chh * .46, 'AUTHENTICATE', AMBER, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 1.6; ctx.strokeRect(cw * .26, chh * .42, cw * .48, fs(3.4)); ctx.globalAlpha = 1;
  text('••••••••', cw * .3, chh * .42 + fs(2.4), { size: 2.8, align: 'left', fill: PALE, a });
  button(cw / 2, chh * .62, cw * .26, 'AUTHENTICATE', GREEN, a);
  text('ENTER YOUR PASSWORD', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('PASSWORD + AUTHENTICATE', fs(3), fs(4.5), { size: 3, a });
}
function sProgress(P) {
  const a = win(P, at('progress', 0), at('progress', .25), at('quiet', 0), at('quiet', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .52, cw * .76, chh * .54, 'UBUNTU SOFTWARE CENTER', GLOW, a);
  const t = ramp(P, at('progress', .2), at('progress', .85));
  progBar(cw * .34, chh * .36, cw * .36, t, GREEN, a);
  text('IN PROGRESS', cw * .74, chh * .36 + fs(.8), { size: 2.4, align: 'center', fill: AMBER, a });
  text('INSTALLATION HAS BEGUN', cw / 2, chh * .62, { size: 2.8, align: 'center', fill: PALE, a });
  chip('IN PROGRESS', fs(3), fs(4.5), { size: 3, a });
}
function sQuiet(P) {
  const a = win(P, at('quiet', 0), at('quiet', .25), at('done', 0), at('done', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .52, cw * .76, chh * .54, 'UBUNTU SOFTWARE CENTER', GLOW, a);
  const t = ramp(P, at('quiet', .25), at('quiet', .75));
  progBar(cw * .34, chh * .36, cw * .36, 1, GREEN, a * (1 - t));
  text('IN PROGRESS', cw * .74, chh * .36 + fs(.8), { size: 2.4, align: 'center', fill: AMBER, a: a * (1 - t) });
  text('VERY LITTLE FEEDBACK', cw / 2, chh * .56, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('BAR GONE · TEXT GONE = DONE', cw / 2, chh * .66, { size: 2.6, align: 'center', fill: GREY, a });
  chip('SILENCE MEANS SUCCESS', fs(3), fs(4.5), { size: 3, a });
}
function sDone(P) {
  const a = ramp(P, at('done', 0), at('done', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  envelope(cw / 2, chh * .44, fs(12), PALE, a);
  lock(cw / 2, chh * .44, fs(2.2), GREEN, a);
  check(cw / 2, chh * .66, fs(2), GREEN, a);
  text('ENIGMAIL INSTALLED', cw / 2, chh * .78, { size: 3.2, align: 'center', fill: GREEN, a });
  text('NEXT: CREATE YOUR KEYS', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('PGP ON UBUNTU: DONE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sCentre(P); sSearch(P); sPick(P); sInstall(P); sPassword(P); sProgress(P); sQuiet(P); sDone(P);
  paperTop(.6);
});
