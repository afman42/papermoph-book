/* story.js — Basic Internet Security, chapter 23 "Installing PGP on Windows": one scene per step, drawn from P alone. */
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

function sPieces(P) {
  const a = win(P, at('pieces', 0), at('pieces', .25), at('gnupg', 0), at('gnupg', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const items = [['PGP', 'THE PROTOCOL'], ['GPG', 'THE SOFTWARE'], ['ENIGMAIL', 'THE ADD-ON']];
  items.forEach((it, i) => {
    const t = ramp(P, at('pieces', .15 + i * .18), at('pieces', .35 + i * .18)); if (t <= 0) return;
    const x = cw * (.22 + i * .28), y = chh * .5;
    dialog(x, y, cw * .24, fs(9), it[0], i === 1 ? AMBER : GLOW, a * t);
    text(it[1], x, y + fs(1.4), { size: 2.3, align: 'center', fill: PALE, a: a * t });
  });
  text('THREE NAMES, ONE JOB', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('YOU NEED GPG + ENIGMAIL', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('PGP · GPG · ENIGMAIL', fs(3), fs(4.5), { size: 3, a });
}
function sGnupg(P) {
  const a = win(P, at('gnupg', 0), at('gnupg', .25), at('binaries', 0), at('binaries', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .52, cw * .72, chh * .52, 'GNUPG.ORG', GLOW, a);
  text('DOWNLOAD', cw * .2, chh * .44, { size: 2.8, align: 'left', fill: AMBER, a });
  const t = ramp(P, at('gnupg', .3), at('gnupg', .6));
  ring(cw * .27, chh * .42, fs(2.6), AMBER, 2, a * t);
  text('THE OFFICIAL WEBSITE', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('DOWNLOAD LINK, ON THE LEFT', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('START AT GNUPG.ORG', fs(3), fs(4.5), { size: 3, a });
}
function sBinaries(P) {
  const a = win(P, at('binaries', 0), at('binaries', .25), at('exe', 0), at('exe', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .52, cw * .76, chh * .56, 'BINARIES', GLOW, a);
  const rows = ['GnuPG 1.4 — SOURCE', 'GnuPG 1.4 — MS-WINDOWS', 'GnuPG 1.4 — OTHER'];
  rows.forEach((s, i) => {
    const y = chh * (.42 + i * .1);
    if (i === 1) { ctx.globalAlpha = a * .25; ctx.fillStyle = AMBER; ctx.fillRect(cw * .17, y - fs(1.6), cw * .66, fs(3)); ctx.globalAlpha = 1; }
    text(s, cw * .2, y + fs(.8), { size: 2.4, align: 'left', fill: i === 1 ? AMBER : GREY, a });
  });
  const t = ramp(P, at('binaries', .35), at('binaries', .65));
  text('FTP', cw * .8, chh * .52 + fs(.8), { size: 2.4, align: 'center', fill: GREEN, a: a * t });
  text('SCROLL DOWN TO BINARIES', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('COMPILED FOR MS-WINDOWS', fs(3), fs(4.5), { size: 3, a });
}
function sExe(P) {
  const a = win(P, at('exe', 0), at('exe', .25), at('wizard', 0), at('wizard', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const t = ramp(P, at('exe', .2), at('exe', .5));
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .3, chh * .34, cw * .16, fs(7)); ctx.globalAlpha = 1;
  text('.EXE', cw * .38, chh * .34 + fs(4.4), { size: 2.6, align: 'center', fill: GLOW, a });
  text('GNUPG-W32CLI-1.4.11.EXE', cw * .38, chh * .34 + fs(9.4), { size: 2.1, align: 'center', fill: GREY, a });
  dialog(cw * .66, chh * .58, cw * .4, fs(9), 'WINDOWS ASKS', AMBER, a * t);
  text('ARE YOU SURE?', cw * .66, chh * .58 - fs(.6), { size: 2.4, align: 'center', fill: PALE, a: a * t });
  button(cw * .66, chh * .58 + fs(2.4), cw * .14, 'YES', GREEN, a * t);
  text('DOUBLE-CLICK THE DOWNLOAD', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('SAY YES TO WINDOWS', fs(3), fs(4.5), { size: 3, a });
}
function sWizard(P) {
  const a = win(P, at('wizard', 0), at('wizard', .25), at('defaults', 0), at('defaults', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .52, cw * .66, chh * .5, 'GNUPG SETUP', GLOW, a);
  const labels = ['LICENSE', 'COMPONENTS', 'LANGUAGE'];
  labels.forEach((s, i) => {
    const t = ramp(P, at('wizard', .15 + i * .2), at('wizard', .3 + i * .2)); if (t <= 0) return;
    text(s, cw * .24, chh * (.4 + i * .09) + fs(.8), { size: 2.4, align: 'left', fill: PALE, a: a * t });
    check(cw * .62, chh * (.4 + i * .09), fs(1.1), GREEN, a * t);
  });
  button(cw * .66, chh * .7, cw * .16, 'NEXT', AMBER, a);
  text('KEEP ALL COMPONENTS SELECTED', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('NEXT, NEXT, NEXT', fs(3), fs(4.5), { size: 3, a });
}
function sDefaults(P) {
  const a = win(P, at('defaults', 0), at('defaults', .25), at('install', 0), at('install', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .52, cw * .7, chh * .5, 'GNUPG SETUP', GLOW, a);
  text('INSTALL TO:', cw * .2, chh * .42 + fs(.8), { size: 2.4, align: 'left', fill: GREY, a });
  text('DEFAULT FOLDER', cw * .2, chh * .5 + fs(.8), { size: 2.6, align: 'left', fill: PALE, a });
  text('START MENU NAME:', cw * .2, chh * .6 + fs(.8), { size: 2.4, align: 'left', fill: GREY, a });
  text('DEFAULT NAME', cw * .2, chh * .68 + fs(.8), { size: 2.6, align: 'left', fill: PALE, a });
  button(cw * .7, chh * .72, cw * .16, 'NEXT', AMBER, a);
  text('THE DEFAULTS ARE FINE', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('DEFAULTS ARE FINE', fs(3), fs(4.5), { size: 3, a });
}
function sInstall(P) {
  const a = win(P, at('install', 0), at('install', .25), at('enigmail', 0), at('enigmail', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .52, cw * .66, chh * .5, 'GNUPG SETUP', GLOW, a);
  const t = ramp(P, at('install', .25), at('install', .8));
  progBar(cw / 2, chh * .5, cw * .5, t, GREEN, a);
  button(cw * .34, chh * .68, cw * .18, 'INSTALL', AMBER, a * (1 - t));
  check(cw * .66, chh * .68, fs(1.6), GREEN, a * t);
  text('GNUPG INSTALLED', cw / 2, chh * .86, { size: 3, align: 'center', fill: GREEN, a: a * t });
  chip('CLICK INSTALL', fs(3), fs(4.5), { size: 3, a });
}
function sEnigmail(P) {
  const a = win(P, at('enigmail', 0), at('enigmail', .25), at('keys', 0), at('keys', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .52, cw * .72, chh * .54, 'THUNDERBIRD', GLOW, a);
  envelope(cw * .38, chh * .52, fs(9), PALE, a);
  const t = ramp(P, at('enigmail', .3), at('enigmail', .65));
  lock(cw * .38, chh * .52, fs(2), GREEN, a * t);
  text('ENIGMAIL', cw * .66, chh * .46, { size: 3, align: 'center', fill: AMBER, a });
  text('PGP, FROM INSIDE', cw * .66, chh * .54, { size: 2.4, align: 'center', fill: GREY, a });
  text('YOUR MAIL PROGRAM', cw * .66, chh * .6, { size: 2.4, align: 'center', fill: GREY, a });
  chip('ENIGMAIL: THE INTERFACE', fs(3), fs(4.5), { size: 3, a });
}
function sKeys(P) {
  const a = win(P, at('keys', 0), at('keys', .25), at('sign', 0), at('sign', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .48;
  keyIcon(cw * .32, y, fs(3.6), AMBER, a);
  lock(cw * .32, y - fs(4.6), fs(1.5), AMBER, a);
  text('PRIVATE KEY', cw * .32, y + fs(5), { size: 2.6, align: 'center', fill: AMBER, a });
  text('PASSPHRASE · NEVER SHARED', cw * .32, y + fs(7.6), { size: 2.2, align: 'center', fill: GREY, a });
  keyIcon(cw * .68, y, fs(3.6), GLOW, a);
  text('PUBLIC KEY', cw * .68, y + fs(5), { size: 2.6, align: 'center', fill: GLOW, a });
  text('SHARE WITH CORRESPONDENTS', cw * .68, y + fs(7.6), { size: 2.2, align: 'center', fill: GREY, a });
  chip('YOUR OWN KEY PAIR', fs(3), fs(4.5), { size: 3, a });
}
function sSign(P) {
  const a = win(P, at('sign', 0), at('sign', .25), at('addons', 0), at('addons', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .5;
  envelope(cw * .42, y, fs(11), PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .32, y + fs(2.4)); ctx.quadraticCurveTo(cw * .4, y + fs(.6), cw * .44, y + fs(2.2)); ctx.quadraticCurveTo(cw * .48, y + fs(3.4), cw * .54, y + fs(1.8)); ctx.stroke(); ctx.globalAlpha = 1;
  const t = ramp(P, at('sign', .3), at('sign', .65));
  check(cw * .68, y - fs(1), fs(2.4), GREEN, a * t);
  text('FROM YOU', cw * .68, y + fs(3.4), { size: 2.4, align: 'center', fill: GREEN, a: a * t });
  text('NOT TAMPERED', cw * .68, y + fs(6), { size: 2.4, align: 'center', fill: GREEN, a: a * t });
  text('DIGITAL SIGNATURES', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('SIGNED = VERIFIABLE', fs(3), fs(4.5), { size: 3, a });
}
function sAddons(P) {
  const a = win(P, at('addons', 0), at('addons', .25), at('restart', 0), at('restart', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .52, cw * .72, chh * .54, 'TOOLS > ADD-ONS', GLOW, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 1.6; ctx.strokeRect(cw * .2, chh * .38, cw * .44, fs(3.4)); ctx.globalAlpha = 1;
  text('ENIGMAIL', cw * .23, chh * .38 + fs(2.4), { size: 2.6, align: 'left', fill: PALE, a });
  const t = ramp(P, at('addons', .3), at('addons', .6));
  button(cw * .68, chh * .56, cw * .26, 'ADD TO THUNDERBIRD', GREEN, a * t);
  text('SEARCH, THEN ADD', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: GREY, a });
  chip('GET ADD-ONS PANE', fs(3), fs(4.5), { size: 3, a });
}
function sRestart(P) {
  const a = ramp(P, at('restart', 0), at('restart', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .66, chh * .48, 'ENIGMAIL', AMBER, a);
  button(cw * .38, chh * .52, cw * .2, 'INSTALL NOW', GREEN, a);
  const t = ramp(P, at('restart', .3), at('restart', .7));
  button(cw * .64, chh * .52, cw * .24, 'RESTART THUNDERBIRD', AMBER, a * t);
  text('WE TRUST THIS APPLICATION', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('PGP ON WINDOWS: DONE', cw / 2, chh * .88, { size: 3, align: 'center', fill: GREEN, a: a * t });
  chip('RESTART TO FINISH', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPieces(P); sGnupg(P); sBinaries(P); sExe(P); sWizard(P); sDefaults(P); sInstall(P); sEnigmail(P); sKeys(P); sSign(P); sAddons(P); sRestart(P);
  paperTop(.6);
});
