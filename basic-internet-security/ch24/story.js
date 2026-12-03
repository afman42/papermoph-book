/* story.js — Basic Internet Security, chapter 24 "Installing PGP on OSX": one scene per step, drawn from P alone. */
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

function sNeed(P) {
  const a = win(P, at('need', 0), at('need', .25), at('mail', 0), at('mail', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  lock(cw / 2, chh * .44, fs(3), AMBER, a);
  text('GNUPG FIRST', cw / 2, chh * .62, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('NO ENCRYPTION WITHOUT IT', cw / 2, chh * .7, { size: 2.6, align: 'center', fill: GREY, a });
  text('OSX 10.6.7 · THUNDERBIRD 3.1.10', cw / 2, chh * .84, { size: 2.4, align: 'center', fill: GLOW, a });
  chip('REQUIRED BEFORE ENCRYPTION', fs(3), fs(4.5), { size: 3, a });
}
function sMail(P) {
  const a = win(P, at('mail', 0), at('mail', .25), at('bundle', 0), at('bundle', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  const y = chh * .5;
  envelope(cw * .3, y, fs(9), GREY, a);
  xmark(cw * .3, y - fs(4.6), fs(1.8), RED, a);
  text('APPLE MAIL + PGP', cw * .3, y + fs(5.4), { size: 2.4, align: 'center', fill: RED, a });
  text('A HACK · BREAKS EVERY UPDATE', cw * .3, y + fs(8), { size: 2.1, align: 'center', fill: GREY, a });
  envelope(cw * .7, y, fs(9), GLOW, a);
  check(cw * .7, y - fs(4.6), fs(1.8), GREEN, a);
  text('THUNDERBIRD', cw * .7, y + fs(5.4), { size: 2.4, align: 'center', fill: GREEN, a });
  text('USE THIS INSTEAD', cw * .7, y + fs(8), { size: 2.1, align: 'center', fill: GREY, a });
  chip('NOT RECOMMENDED: APPLE MAIL', fs(3), fs(4.5), { size: 3, a });
}
function sBundle(P) {
  const a = win(P, at('bundle', 0), at('bundle', .25), at('save', 0), at('save', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const t = ramp(P, at('bundle', .2), at('bundle', .55));
  dot(cw / 2, chh * .46, fs(7), '#3b82c4', a);
  dot(cw / 2, chh * .46, fs(2.2), DEEP, a);
  ring(cw / 2, chh * .46, fs(8.4), '#3b82c4', 2, a * t);
  text('GPGTOOLS.ORG', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('DOWNLOAD GPGTOOLS INSTALLER', cw / 2, chh * .74, { size: 2.8, align: 'center', fill: '#7db8e8', a });
  text('EVERYTHING IN ONE INSTALLATION', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('ONE BUNDLE FOR OSX', fs(3), fs(4.5), { size: 3, a });
}
function sSave(P) {
  const a = win(P, at('save', 0), at('save', .25), at('dmg', 0), at('dmg', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw * .4, chh * .48, cw * .44, fs(10), 'DOWNLOAD', GLOW, a);
  button(cw * .3, chh * .56, cw * .16, 'SAVE FILE', GREEN, a);
  button(cw * .52, chh * .56, cw * .12, 'OK', AMBER, a);
  const t = ramp(P, at('save', .35), at('save', .7));
  ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .72, chh * .4, cw * .14, fs(6.4)); ctx.globalAlpha = 1;
  text('.DMG', cw * .79, chh * .4 + fs(4), { size: 2.4, align: 'center', fill: GLOW, a: a * t });
  text('IN YOUR DOWNLOADS FOLDER', cw * .79, chh * .4 + fs(8.6), { size: 2.1, align: 'center', fill: GREY, a: a * t });
  chip('SAVE THE FILE', fs(3), fs(4.5), { size: 3, a });
}
function sDmg(P) {
  const a = win(P, at('dmg', 0), at('dmg', .25), at('check', 0), at('check', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dot(cw * .34, chh * .48, fs(6), '#3b82c4', a);
  dot(cw * .34, chh * .48, fs(1.9), DEEP, a);
  text('VIRTUAL DISK', cw * .34, chh * .48 + fs(8.6), { size: 2.3, align: 'center', fill: GREY, a });
  const t = ramp(P, at('dmg', .3), at('dmg', .65));
  link(cw * .44, chh * .48, cw * .6, chh * .48, GLOW, a * t, true);
  ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .62, chh * .38, cw * .16, fs(7)); ctx.globalAlpha = 1;
  lock(cw * .7, chh * .38 + fs(3.4), fs(1.4), AMBER, a * t);
  text('INSTALLER', cw * .7, chh * .38 + fs(9.4), { size: 2.3, align: 'center', fill: GREY, a: a * t });
  text('DOUBLE-CLICK, TWICE', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('OPEN THE DMG', fs(3), fs(4.5), { size: 3, a });
}
function sCheck(P) {
  const a = win(P, at('check', 0), at('check', .25), at('license', 0), at('license', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .66, chh * .46, 'GPGTOOLS INSTALLER', GLOW, a);
  const t = ramp(P, at('check', .25), at('check', .6));
  text('CAN THIS MAC RUN IT?', cw / 2, chh * .42, { size: 2.8, align: 'center', fill: PALE, a });
  check(cw * .34, chh * .56, fs(1.6), GREEN, a * t);
  text('INTEL MAC', cw * .42, chh * .56 + fs(.8), { size: 2.4, align: 'left', fill: GREEN, a: a * t });
  xmark(cw * .34, chh * .66, fs(1.4), RED, a * t);
  text('BEFORE 2006: WILL FAIL', cw * .42, chh * .66 + fs(.8), { size: 2.4, align: 'left', fill: RED, a: a * t });
  chip('THE INSTALLER CHECKS FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sLicense(P) {
  const a = win(P, at('license', 0), at('license', .25), at('customize', 0), at('customize', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .68, chh * .52, 'LICENSE AGREEMENT', GLOW, a);
  for (let i = 0; i < 4; i++) { ctx.globalAlpha = a * .6; ctx.fillStyle = GREY; ctx.fillRect(cw * .24, chh * (.36 + i * .07), cw * .52, fs(.9)); ctx.globalAlpha = 1; }
  const t = ramp(P, at('license', .35), at('license', .7));
  text('STOP AT:', cw / 2, chh * .7, { size: 2.6, align: 'center', fill: GREY, a });
  text('INSTALLATION TYPE', cw / 2, chh * .78, { size: 3.2, align: 'center', fill: AMBER, a: a * t });
  text('NOT EVERY OK — THIS ONE MATTERS', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('STOP PRESSING OK HERE', fs(3), fs(4.5), { size: 3, a });
}
function sCustomize(P) {
  const a = win(P, at('customize', 0), at('customize', .25), at('gpgmail', 0), at('gpgmail', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .52, cw * .7, chh * .54, 'INSTALLATION TYPE', GLOW, a);
  button(cw * .3, chh * .36, cw * .2, 'CUSTOMIZE', AMBER, a);
  const rows = ['GPGMAIL', 'ENIGMAIL', 'GPG CORE'];
  rows.forEach((s, i) => {
    const t = ramp(P, at('customize', .2 + i * .15), at('customize', .35 + i * .15)); if (t <= 0) return;
    ctx.globalAlpha = a * t; ctx.strokeStyle = GREY; ctx.lineWidth = 1.6; ctx.strokeRect(cw * .22, chh * (.46 + i * .1), fs(2), fs(2)); ctx.globalAlpha = 1;
    text(s, cw * .3, chh * (.46 + i * .1) + fs(1.6), { size: 2.5, align: 'left', fill: PALE, a: a * t });
  });
  text('CLICK EACH ONE FOR INFO', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('CLICK CUSTOMIZE', fs(3), fs(4.5), { size: 3, a });
}
function sGpgmail(P) {
  const a = win(P, at('gpgmail', 0), at('gpgmail', .25), at('password', 0), at('password', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .7, chh * .5, 'CUSTOMIZE', GLOW, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 1.6; ctx.strokeRect(cw * .22, chh * .4, fs(2), fs(2)); ctx.globalAlpha = 1;
  text('GPGMAIL', cw * .3, chh * .4 + fs(1.6), { size: 2.5, align: 'left', fill: GREY, a });
  xmark(cw * .22 + fs(1), chh * .4 + fs(1), fs(1), RED, a);
  text('UNCHECK — APPLE MAIL', cw * .52, chh * .4 + fs(1.6), { size: 2.2, align: 'left', fill: RED, a });
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 1.6; ctx.strokeRect(cw * .22, chh * .54, fs(2), fs(2)); ctx.globalAlpha = 1;
  check(cw * .22 + fs(1), chh * .54 + fs(1), fs(1.1), GREEN, a);
  text('ENIGMAIL', cw * .3, chh * .54 + fs(1.6), { size: 2.5, align: 'left', fill: PALE, a });
  text('TICK IT — FOR THUNDERBIRD', cw * .52, chh * .54 + fs(1.6), { size: 2.2, align: 'left', fill: GREEN, a });
  text('GREYED OUT? INSTALL IT FROM THUNDERBIRD', cw / 2, chh * .86, { size: 2.4, align: 'center', fill: AMBER, a });
  chip('UNCHECK ONE, TICK THE OTHER', fs(3), fs(4.5), { size: 3, a });
}
function sPassword(P) {
  const a = win(P, at('password', 0), at('password', .25), at('addons', 0), at('addons', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .64, chh * .48, 'GPGTOOLS INSTALLER', GLOW, a);
  button(cw * .34, chh * .42, cw * .16, 'INSTALL', AMBER, a);
  text('PASSWORD: ••••••••', cw * .6, chh * .42 + fs(.8), { size: 2.4, align: 'center', fill: PALE, a });
  const t = ramp(P, at('password', .3), at('password', .8));
  progBar(cw / 2, chh * .58, cw * .5, t, GREEN, a);
  text('HOORAY!', cw / 2, chh * .72, { size: 3.4, align: 'center', fill: GREEN, a: a * t });
  chip('PASSWORD, THEN INSTALL', fs(3), fs(4.5), { size: 3, a });
}
function sAddons(P) {
  const a = win(P, at('addons', 0), at('addons', .25), at('restart', 0), at('restart', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .52, cw * .72, chh * .54, 'TOOLS > ADD-ONS', GLOW, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 1.6; ctx.strokeRect(cw * .2, chh * .38, cw * .44, fs(3.4)); ctx.globalAlpha = 1;
  text('ENIGMAIL', cw * .23, chh * .38 + fs(2.4), { size: 2.6, align: 'left', fill: PALE, a });
  const t = ramp(P, at('addons', .3), at('addons', .6));
  button(cw * .42, chh * .56, cw * .3, 'ADD TO THUNDERBIRD', GREEN, a * t);
  button(cw * .68, chh * .56, cw * .18, 'INSTALL NOW', AMBER, a * t);
  text('SEARCH, ADD, INSTALL NOW', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: GREY, a });
  chip('ENIGMAIL FROM THUNDERBIRD', fs(3), fs(4.5), { size: 3, a });
}
function sRestart(P) {
  const a = ramp(P, at('restart', 0), at('restart', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .66, chh * .46, 'THUNDERBIRD', GLOW, a);
  envelope(cw * .4, chh * .52, fs(8), PALE, a);
  lock(cw * .4, chh * .52, fs(1.7), GREEN, a);
  const t = ramp(P, at('restart', .3), at('restart', .7));
  button(cw * .66, chh * .52, cw * .22, 'RESTART', AMBER, a * t);
  text('RESTART THUNDERBIRD TO USE IT', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('NEXT: SETTING UP THE SOFTWARE', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREEN, a: a * t });
  chip('RESTART TO FINISH', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sNeed(P); sMail(P); sBundle(P); sSave(P); sDmg(P); sCheck(P); sLicense(P); sCustomize(P); sGpgmail(P); sPassword(P); sAddons(P); sRestart(P);
  paperTop(.6);
});
