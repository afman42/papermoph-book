/* story.js — Basic Internet Security, chapter 43 "Email Security On Android": one scene per step, drawn from P alone. */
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

function sMail(P) {
  const a = win(P, at('mail', 0), at('mail', .2), at('apg', 0), at('apg', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  phone(cw * .5, chh * .52, fs(9), GLOW, a);
  const arrive = ramp(P, at('mail', .25), at('mail', .75));
  envelope(cw * (.5 - .3 * (1 - arrive)), chh * .44, fs(7), AMBER, a);
  lock(cw * .5, chh * .44, fs(1.6), AMBER, a * arrive);
  text('PGP MAIL, ON THE MOVE', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('READ IT ON THE PHONE, NOT ONLY THE PC', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('E-MAIL GOES MOBILE', fs(3), fs(4.5), { size: 3, a });
}

function sApg(P) {
  const a = win(P, at('apg', 0), at('apg', .25), at('keys', 0), at('keys', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  phone(cw * .5, chh * .52, fs(9), GLOW, a);
  const pop = ramp(P, at('apg', .3), at('apg', .7));
  ctx.globalAlpha = a * pop; ctx.fillStyle = '#1f7a6d'; ctx.fillRect(cw * .42, chh * .34, cw * .16, chh * .16); ctx.globalAlpha = 1;
  lock(cw * .5, chh * .42, fs(1.8), PALE, a * pop);
  text('APG', cw * .5, chh * .58, { size: 3.4, align: 'center', fill: '#e8fff8', a: a * pop });
  text('VERY NEW · FEW TOOLS', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('PGP ON ANDROID: APG', fs(3), fs(4.5), { size: 3, a });
}

function sKeys(P) {
  const a = win(P, at('keys', 0), at('keys', .25), at('sdcard', 0), at('sdcard', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const pub = ramp(P, at('keys', .2), at('keys', .55)), prv = ramp(P, at('keys', .45), at('keys', .8));
  keyIcon(cw * .3, chh * .42, fs(4), GREEN, a * pub);
  text('PUBLIC KEY', cw * .3, chh * .58, { size: 2.6, align: 'center', fill: GREEN, a: a * pub });
  keyIcon(cw * .7, chh * .42, fs(4), RED, a * prv);
  text('PRIVATE KEY', cw * .7, chh * .58, { size: 2.6, align: 'center', fill: RED, a: a * prv });
  text('MANAGED IN APG', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('STRAIGHTFORWARD IF YOU KNOW PGP', cw / 2, chh * .74, { size: 2.6, align: 'center', fill: GREY, a });
  chip('YOUR KEYS, ON THE PHONE', fs(3), fs(4.5), { size: 3, a });
}

function sSdcard(P) {
  const a = win(P, at('sdcard', 0), at('sdcard', .25), at('import', 0), at('import', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const move = ramp(P, at('sdcard', .3), at('sdcard', .8));
  const x = cw * (.25 + .4 * move), y = chh * .46;
  ctx.globalAlpha = a; ctx.fillStyle = '#39434d';
  ctx.beginPath(); ctx.moveTo(x - fs(3.4), y - fs(5)); ctx.lineTo(x + fs(1.4), y - fs(5)); ctx.lineTo(x + fs(3.4), y - fs(3)); ctx.lineTo(x + fs(3.4), y + fs(5)); ctx.lineTo(x - fs(3.4), y + fs(5)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('SD', x, y + fs(.8), { size: 2.8, align: 'center', fill: PALE, a });
  keyIcon(x, y - fs(7.5), fs(2.2), GREEN, a);
  phone(cw * .82, chh * .52, fs(8), GLOW, a);
  text('COPY KEYS TO THE SD CARD', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('INTO THE APG FOLDER, BY HAND', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('KEY MANAGEMENT IS MANUAL', fs(3), fs(4.5), { size: 3, a });
}

function sImport(P) {
  const a = win(P, at('import', 0), at('import', .25), at('k9', 0), at('k9', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  phone(cw * .5, chh * .52, fs(9), GLOW, a);
  const acts = ['ENCRYPT', 'SIGN', 'DECRYPT'];
  acts.forEach((s, i) => {
    const t = ramp(P, at('import', .25 + i * .18), at('import', .45 + i * .18)); if (t <= 0) return;
    const y = chh * (.36 + i * .12);
    check(cw * .4, y, fs(1.6), GREEN, a * t);
    text(s, cw * .46, y + fs(.6), { size: 2.8, fill: '#cfe8d8', a: a * t });
  });
  text('AVAILABLE TO OTHER APPS', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('KEYS IMPORTED', fs(3), fs(4.5), { size: 3, a });
}

function sK9(P) {
  const a = win(P, at('k9', 0), at('k9', .25), at('crypto', 0), at('crypto', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  phone(cw * .5, chh * .52, fs(9), GLOW, a);
  envelope(cw * .5, chh * .42, fs(8), GLOW, a);
  text('K-9', cw * .5, chh * .6, { size: 4, align: 'center', fill: '#e8e2d0', a });
  const pair = ramp(P, at('k9', .4), at('k9', .8));
  lock(cw * .5, chh * .42, fs(1.5), AMBER, a * pair);
  text('APG IS ITS PGP PROVIDER', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: AMBER, a });
  text('THE DEFAULT APP HAS NO PGP', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: GREY, a });
  chip('K-9 MAIL', fs(3), fs(4.5), { size: 3, a });
}

function sCrypto(P) {
  const a = win(P, at('crypto', 0), at('crypto', .25), at('plaintext', 0), at('plaintext', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  text('CRYPTOGRAPHY', cw * .3, chh * .42, { size: 3.2, fill: '#e8e2d0', a });
  const on = ramp(P, at('crypto', .3), at('crypto', .7));
  ctx.globalAlpha = a; ctx.fillStyle = on > .5 ? GREEN : '#39434d';
  ctx.beginPath(); ctx.roundRect(cw * .58, chh * .36, cw * .16, chh * .09, fs(2)); ctx.fill(); ctx.globalAlpha = 1;
  dot(cw * (.615 + .09 * on), chh * .405, fs(1.5), PALE, a);
  envelope(cw * .5, chh * .64, fs(9), GREEN, a * on);
  text('SIGNING ENABLED', cw / 2, chh * .8, { size: 2.8, align: 'center', fill: GREEN, a: a * on });
  chip('A MUST HAVE', fs(3), fs(4.5), { size: 3, a });
}

function sPlaintext(P) {
  const a = win(P, at('plaintext', 0), at('plaintext', .25), at('same', 0), at('same', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  envelope(cw * .3, chh * .44, fs(9), RED, a);
  text('HTML', cw * .3, chh * .6, { size: 3, align: 'center', fill: RED, a });
  const no = ramp(P, at('plaintext', .3), at('plaintext', .65));
  cross(cw * .3, chh * .44, fs(3), RED, a * no);
  envelope(cw * .7, chh * .44, fs(9), GREEN, a);
  text('PLAIN TEXT', cw * .7, chh * .6, { size: 3, align: 'center', fill: GREEN, a });
  const yes = ramp(P, at('plaintext', .5), at('plaintext', .85));
  check(cw * .7, chh * .44, fs(2.4), GREEN, a * yes);
  text('HTML MAIL IS NOT ENCRYPTED NICELY', cw / 2, chh * .78, { size: 2.6, align: 'center', fill: GREY, a });
  chip('PLAIN TEXT ONLY', fs(3), fs(4.5), { size: 3, a });
}

function sSame(P) {
  const a = ramp(P, at('same', 0), at('same', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  phone(cw * .3, chh * .52, fs(7.5), GLOW, a);
  lock(cw * .3, chh * .48, fs(1.8), GREEN, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(cw * .62, chh * .36, cw * .22, chh * .2); ctx.fillRect(cw * .6, chh * .57, cw * .26, fs(1)); ctx.globalAlpha = 1;
  lock(cw * .73, chh * .46, fs(1.8), GREEN, a);
  text('PHONE', cw * .3, chh * .82, { size: 2.6, align: 'center', fill: GREY, a });
  text('COMPUTER', cw * .73, chh * .82, { size: 2.6, align: 'center', fill: GREY, a });
  text('THE SAME PGP RULES APPLY', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('NO LONGER THE WEAK POINT', fs(3), fs(4.5), { size: 3, a });
}
scrollStory(P => { sMail(P), sApg(P), sKeys(P), sSdcard(P), sImport(P), sK9(P), sCrypto(P), sPlaintext(P), sSame(P); paperTop(.6); });
