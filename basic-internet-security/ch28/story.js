/* story.js — Basic Internet Security, chapter 28 "Webmail and PGP": one scene per step, drawn from P alone. */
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
function lock(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .18);
  ctx.beginPath(); ctx.arc(x, y - s * .35, s * .5, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(x - s * .7, y - s * .35, s * 1.4, s * 1.1);
  ctx.fillStyle = DEEP; ctx.beginPath(); ctx.arc(x, y + s * .15, s * .16, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .06, y + s * .15, s * .12, s * .3); ctx.globalAlpha = 1;
}
function keyIcon(x, y, s, col, a) {
  ring(x, y, s * .5, col, Math.max(2, s * .16), a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .16); ctx.beginPath();
  ctx.moveTo(x + s * .45, y + s * .25); ctx.lineTo(x + s * 1.5, y + s * 1.05);
  ctx.moveTo(x + s * 1.05, y + s * .78); ctx.lineTo(x + s * 1.35, y + s * .5);
  ctx.moveTo(x + s * 1.3, y + s * .95); ctx.lineTo(x + s * 1.6, y + s * .68); ctx.stroke(); ctx.globalAlpha = 1;
}
function browser(x, y, w, a) {
  const h = w * .66;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = '#39434d'; ctx.fillRect(x - w / 2, y - h / 2, w, fs(2.4));
  ctx.fillStyle = '#101a22'; ctx.fillRect(x - w / 2 + fs(4), y - h / 2 + fs(.5), w - fs(5), fs(1.4)); ctx.globalAlpha = 1;
  dot(x - w / 2 + fs(1.2), y - h / 2 + fs(1.2), fs(.45), RED, a);
  dot(x - w / 2 + fs(2.6), y - h / 2 + fs(1.2), fs(.45), AMBER, a);
  return { top: y - h / 2 + fs(2.4), bottom: y + h / 2, left: x - w / 2, right: x + w / 2, h };
}
function gibberish(x, y, w, rows, a, seed) {
  const r = rng(seed);
  const chars = 'xQ9#kZ$2m&4w%1p@7';
  for (let i = 0; i < rows; i++) {
    let s = '';
    for (let j = 0; j < 18; j++) s += chars[Math.floor(r() * chars.length)];
    text(s, x, y + i * fs(2.2), { size: 2, fill: GREY, a });
  }
}
function usb(x, y, w, a, col) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - w * .16, w, w * .32);
  ctx.fillStyle = GREY; ctx.fillRect(x + w / 2, y - w * .1, w * .3, w * .2); ctx.globalAlpha = 1;
}
function button(x, y, w, label, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - fs(1.6), w, fs(3.2)); ctx.globalAlpha = 1;
  text(label, x, y + fs(.75), { size: 2.4, align: 'center', fill: DEEP, a });
}

function sGarbled(P) {
  const a = win(P, at('garbled', 0), at('garbled', .2), at('firegpg', 0), at('firegpg', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  const b = browser(cw * .5, chh * .52, cw * .62, a);
  gibberish(b.left + fs(3), b.top + fs(4), cw * .5, 6, a, 7);
  text('NO PGP IN THE BROWSER', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('GARBLED, NOT A MESSAGE', fs(3), fs(4.5), { size: 3, a });
}
function sFiregpg(P) {
  const a = win(P, at('firegpg', 0), at('firegpg', .25), at('caveat', 0), at('caveat', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const b = browser(cw * .5, chh * .52, cw * .62, a);
  const plug = ramp(P, at('firegpg', .25), at('firegpg', .6));
  keyIcon(cw * .5, chh * .48, fs(3), GLOW, a * plug);
  text('FIREGPG', cw * .5, chh * .66, { size: 3.4, align: 'center', fill: GLOW, a: a * plug });
  const extras = ['WEBMAIL', 'FORUMS', 'BLOGS'];
  extras.forEach((s, i) => {
    const t = ramp(P, at('firegpg', .45 + i * .14), at('firegpg', .6 + i * .14)); if (t <= 0) return;
    text(s, cw * (.26 + i * .24), chh * .86, { size: 2.6, align: 'center', fill: PALE, a: a * t });
  });
  chip('PGP, ADDED TO FIREFOX', fs(3), fs(4.5), { size: 3, a });
}
function sCaveat(P) {
  const a = win(P, at('caveat', 0), at('caveat', .25), at('version', 0), at('version', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  const b = browser(cw * .34, chh * .5, cw * .46, a);
  text('INTERNET CAFÉ', cw * .34, chh * .24, { size: 2.8, align: 'center', fill: AMBER, a });
  const steal = ramp(P, at('caveat', .3), at('caveat', .8));
  usb(cw * .68, chh * .56, fs(6), a, AMBER);
  keyIcon(cw * .68, chh * .4, fs(2.2), RED, a * steal);
  figure(cw * .86, chh * .82, fs(2.4), RED, a * steal);
  text('MALICIOUS PROGRAM', cw * .78, chh * .92, { size: 2.4, align: 'center', fill: RED, a: a * steal });
  text('ONLY IN PLACES YOU TRUST', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THUNDERBIRD IS SAFER', fs(3), fs(4.5), { size: 3, a });
}
function sVersion(P) {
  const a = win(P, at('version', 0), at('version', .25), at('install', 0), at('install', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .34, cy = chh * .5;
  ring(cx, cy, fs(7), GLOW, 3, a);
  text('3.6', cx, cy + fs(2), { size: 5.4, align: 'center', fill: PALE, a });
  text('FIREFOX', cx, cy + fs(10.4), { size: 2.8, align: 'center', fill: GREY, a });
  const gx = cw * .74;
  text('GMAIL SUPPORT', gx, chh * .42, { size: 3, align: 'center', fill: RED, a });
  text('BROKEN', gx, chh * .52, { size: 3.4, align: 'center', fill: RED, a });
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(gx - fs(6), chh * .48); ctx.lineTo(gx + fs(6), chh * .46); ctx.stroke(); ctx.globalAlpha = 1;
  chip('KNOW THE LIMITS', fs(3), fs(4.5), { size: 3, a });
}
function sInstall(P) {
  const a = win(P, at('install', 0), at('install', .25), at('wizard', 0), at('wizard', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const b = browser(cw * .5, chh * .5, cw * .6, a);
  text('getfiregpg.org', cw * .5, b.top - fs(1), { size: 2.4, align: 'center', fill: GLOW, a });
  const steps = ['INSTALL', 'ALLOW', 'INSTALL NOW'];
  steps.forEach((s, i) => {
    const t = ramp(P, at('install', .2 + i * .2), at('install', .4 + i * .2)); if (t <= 0) return;
    button(cw * (.3 + i * .2), chh * .56, cw * .17, s, i === 2 ? GREEN : GLOW, a * t);
    if (i < 2) text('→', cw * (.4 + i * .2), chh * .565, { size: 3.4, align: 'center', fill: PALE, a: a * t });
  });
  chip('THREE CLICKS TO INSTALL', fs(3), fs(4.5), { size: 3, a });
}
function sWizard(P) {
  const a = win(P, at('wizard', 0), at('wizard', .25), at('secretkey', 0), at('secretkey', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .5, y = chh * .5;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(x - cw * .26, y - chh * .2, cw * .52, chh * .4); ctx.globalAlpha = 1;
  const found = ramp(P, at('wizard', .2), at('wizard', .5));
  text('GnuPG FOUND ✓', x, y - chh * .08, { size: 3, align: 'center', fill: GREEN, a: a * found });
  const off = ramp(P, at('wizard', .45), at('wizard', .8));
  text('GMAIL SUPPORT', x - cw * .05, y + chh * .06, { size: 2.8, align: 'center', fill: GREY, a });
  const tx = x + cw * .14, ty = y + chh * .045;
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.strokeRect(tx - fs(2.6), ty - fs(1.4), fs(5.2), fs(2.8)); ctx.globalAlpha = 1;
  dot(tx + (off > .5 ? -fs(1.4) : fs(1.4)), ty, fs(1), off > .5 ? RED : GREEN, a);
  text(off > .5 ? 'OFF' : 'ON', tx, ty + fs(4.4), { size: 2.4, align: 'center', fill: off > .5 ? RED : GREEN, a });
  chip('THE INSTALLER ASKS', fs(3), fs(4.5), { size: 3, a });
}
function sSecretkey(P) {
  const a = win(P, at('secretkey', 0), at('secretkey', .25), at('keyring', 0), at('keyring', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  keyIcon(cw * .5, chh * .4, fs(4), AMBER, a);
  text('YOUR SECRET KEY', cw / 2, chh * .62, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  const opts = ['DEFAULT KEY', 'ASK EVERY TIME'];
  opts.forEach((s, i) => {
    const t = ramp(P, at('secretkey', .3 + i * .2), at('secretkey', .5 + i * .2)); if (t <= 0) return;
    text(s, cw * (.3 + i * .4), chh * .78, { size: 2.6, align: 'center', fill: i ? GREY : GREEN, a: a * t });
  });
  chip('PICK ONE, OR BE ASKED', fs(3), fs(4.5), { size: 3, a });
}
function sKeyring(P) {
  const a = win(P, at('keyring', 0), at('keyring', .25), at('decrypt', 0), at('decrypt', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .52;
  ring(cx, cy, fs(6), AMBER, 3, a);
  keyIcon(cx - fs(2.4), cy - fs(1), fs(1.8), GLOW, a);
  keyIcon(cx + fs(1.2), cy + fs(1.6), fs(1.8), GREEN, a);
  const sync = ramp(P, at('keyring', .3), at('keyring', .8));
  text('FIREFOX', cw * .2, chh * .3, { size: 2.8, align: 'center', fill: GLOW, a: a * sync });
  text('THUNDERBIRD', cw * .8, chh * .3, { size: 2.8, align: 'center', fill: GREEN, a: a * sync });
  text('ONE KEYRING, IN SYNC', cw / 2, chh * .84, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE SAME KEYS EVERYWHERE', fs(3), fs(4.5), { size: 3, a });
}
function sDecrypt(P) {
  const a = win(P, at('decrypt', 0), at('decrypt', .25), at('encrypt', 0), at('encrypt', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const b = browser(cw * .5, chh * .52, cw * .62, a);
  const open = ramp(P, at('decrypt', .3), at('decrypt', .75));
  if (open < .6) gibberish(b.left + fs(3), b.top + fs(4), cw * .5, 5, a * (1 - open), 11);
  lock(cw * .5, chh * .44, fs(2), open > .5 ? GREEN : AMBER, a);
  text('DEAR FRIEND, THE MEETING IS SET…', cw * .5, chh * .58, { size: 2.6, align: 'center', fill: PALE, a: a * open });
  button(cw * .5, chh * .7, cw * .2, 'DECRYPT', GREEN, a);
  chip('DETECTED AUTOMATICALLY', fs(3), fs(4.5), { size: 3, a });
}
function sEncrypt(P) {
  const a = win(P, at('encrypt', 0), at('encrypt', .25), at('block', 0), at('block', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const b = browser(cw * .42, chh * .52, cw * .52, a);
  const sel = ramp(P, at('encrypt', .2), at('encrypt', .55));
  ctx.globalAlpha = a * sel * .8; ctx.fillStyle = GLOW;
  ctx.fillRect(b.left + fs(3), b.top + fs(3.4), cw * .3 * sel, fs(6)); ctx.globalAlpha = 1;
  text('SELECT THE TEXT', cw * .42, b.top + fs(6.2), { size: 2.4, align: 'center', fill: DEEP, a: a * sel });
  const menu = ramp(P, at('encrypt', .5), at('encrypt', .85));
  const mx = cw * .78, my = chh * .44;
  ctx.globalAlpha = a * menu; ctx.fillStyle = '#2c3a44'; ctx.fillRect(mx - cw * .11, my - chh * .12, cw * .22, chh * .24); ctx.globalAlpha = 1;
  text('FireGPG', mx, my - chh * .05, { size: 2.6, align: 'center', fill: GREY, a: a * menu });
  text('ENCRYPT', mx, my + chh * .02, { size: 2.8, align: 'center', fill: GREEN, a: a * menu });
  text('RIGHT-CLICK', mx, my + chh * .2, { size: 2.4, align: 'center', fill: PALE, a: a * menu });
  chip('PICK THE RECIPIENT, PRESS OK', fs(3), fs(4.5), { size: 3, a });
}
function sBlock(P) {
  const a = ramp(P, at('block', 0), at('block', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .5, y = chh * .52;
  text('-----BEGIN PGP MESSAGE-----', x, y - chh * .2, { size: 2.6, align: 'center', fill: AMBER, a });
  gibberish(x - cw * .2, y - chh * .12, cw * .4, 5, a, 23);
  text('-----END PGP MESSAGE-----', x, y + chh * .22, { size: 2.6, align: 'center', fill: AMBER, a });
  const sel = ramp(P, at('block', .3), at('block', .7));
  ctx.globalAlpha = a * sel; ctx.strokeStyle = GLOW; ctx.lineWidth = 2;
  ctx.strokeRect(x - cw * .3, y - chh * .26, cw * .6, chh * .54); ctx.globalAlpha = 1;
  text('SELECT IT ALL — BEGIN TO END', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: PALE, a });
  chip('DECRYPT BY HAND, ANY TIME', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sGarbled(P); sFiregpg(P); sCaveat(P); sVersion(P); sInstall(P); sWizard(P); sSecretkey(P); sKeyring(P); sDecrypt(P); sEncrypt(P); sBlock(P); paperTop(.6); });
