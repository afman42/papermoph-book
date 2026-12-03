/* story.js — Basic Internet Security, chapter 27 "Daily PGP Usage": one scene per step, drawn from P alone. */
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
function envelope(x, y, w, col, a) {
  const h = w * .62;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x, y + h * .1); ctx.lineTo(x + w / 2, y - h / 2); ctx.stroke();
  ctx.globalAlpha = 1;
}
function windowBox(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = '#39434d'; ctx.fillRect(x - w / 2, y - h / 2, w, fs(2.2)); ctx.globalAlpha = 1;
  dot(x - w / 2 + fs(1.2), y - h / 2 + fs(1.1), fs(.45), RED, a);
  dot(x - w / 2 + fs(2.6), y - h / 2 + fs(1.1), fs(.45), AMBER, a);
}
function button(x, y, w, label, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - fs(1.6), w, fs(3.2)); ctx.globalAlpha = 1;
  text(label, x, y + fs(.75), { size: 2.4, align: 'center', fill: DEEP, a });
}
function check(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2.5, s * .16); ctx.beginPath();
  ctx.moveTo(x - s * .5, y); ctx.lineTo(x - s * .12, y + s * .42); ctx.lineTo(x + s * .55, y - s * .42); ctx.stroke(); ctx.globalAlpha = 1;
}
function statusBar(x, y, w, col, label, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - fs(1.5), w, fs(3)); ctx.globalAlpha = 1;
  text(label, x, y + fs(.8), { size: 2.3, align: 'center', fill: DEEP, a });
}
function usb(x, y, w, a, col) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - w * .16, w, w * .32);
  ctx.fillStyle = GREY; ctx.fillRect(x + w / 2, y - w * .1, w * .3, w * .2); ctx.globalAlpha = 1;
}

function sDaily(P) {
  const a = win(P, at('daily', 0), at('daily', .2), at('attach', 0), at('attach', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .5, chh * .5, cw * .58, chh * .46, a);
  envelope(cw * .5, chh * .48, fs(11), GLOW, a);
  lock(cw * .5, chh * .48, fs(1.8), GREEN, a);
  text('THUNDERBIRD + PGP + ENIGMAIL', cw * .5, chh * .7, { size: 2.6, align: 'center', fill: GREY, a });
  text('NOW: EVERY DAY', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('SECURED MAIL, DAILY LIFE', fs(3), fs(4.5), { size: 3, a });
}
function sAttach(P) {
  const a = win(P, at('attach', 0), at('attach', .25), at('phrase', 0), at('phrase', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  envelope(cw * .34, chh * .5, fs(12), GLOW, a);
  // paperclip
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.4; ctx.beginPath();
  ctx.arc(cw * .42, chh * .4, fs(1.8), Math.PI * .9, Math.PI * 2.2); ctx.stroke(); ctx.globalAlpha = 1;
  const x = cw * .72, y = chh * .5;
  windowBox(x, y, cw * .36, chh * .34, a);
  text('HOW TO ENCRYPT', x, y - chh * .07, { size: 2.4, align: 'center', fill: PALE, a });
  text('ATTACHMENTS?', x, y - chh * .015, { size: 2.4, align: 'center', fill: PALE, a });
  const pick = ramp(P, at('attach', .35), at('attach', .7));
  button(x, y + chh * .09, cw * .2, 'DEFAULT ✓', GREEN, a * pick);
  text('REMEMBER THIS CHOICE', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('SECURITY + COMPATIBILITY', fs(3), fs(4.5), { size: 3, a });
}
function sPhrase(P) {
  const a = win(P, at('phrase', 0), at('phrase', .25), at('receive', 0), at('receive', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .5, y = chh * .48;
  windowBox(x, y, cw * .56, chh * .42, a);
  text('PASS-PHRASE FOR YOUR SECRET KEY', x, y - chh * .1, { size: 2.6, align: 'center', fill: PALE, a });
  const n = Math.floor(14 * ramp(P, at('phrase', .25), at('phrase', .7)));
  ctx.globalAlpha = a; ctx.fillStyle = '#101a22'; ctx.fillRect(x - cw * .2, y - fs(1.6), cw * .4, fs(3.2)); ctx.globalAlpha = 1;
  text('●'.repeat(n), x - cw * .18, y + fs(.8), { size: 2.6, fill: GLOW, a });
  keyIcon(x, y + chh * .12, fs(2), AMBER, a);
  text('NOT YOUR MAIL PASSWORD', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('KEPT IN MEMORY, BRIEFLY', fs(3), fs(4.5), { size: 3, a });
}
function sReceive(P) {
  const a = win(P, at('receive', 0), at('receive', .25), at('sendkey', 0), at('sendkey', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const travel = ramp(P, at('receive', .15), at('receive', .6));
  const ex = cw * (.14 + .36 * travel);
  envelope(ex, chh * .44, fs(9), GLOW, a);
  lock(ex, chh * .44, fs(1.4), AMBER, a * (1 - travel));
  windowBox(cw * .74, chh * .5, cw * .36, chh * .4, a);
  const open = ramp(P, at('receive', .55), at('receive', .85));
  text('DEAR FRIEND…', cw * .74, chh * .5, { size: 2.6, align: 'center', fill: PALE, a: a * open });
  text('DECRYPTED AUTOMATICALLY', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('BUT FIRST: EXCHANGE PUBLIC KEYS', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('ENIGMAIL DOES THE WORK', fs(3), fs(4.5), { size: 3, a });
}
function sSendkey(P) {
  const a = win(P, at('sendkey', 0), at('sendkey', .25), at('import', 0), at('import', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .54;
  figure(cw * .18, y + fs(3), fs(2.6), PALE, a);
  figure(cw * .82, y + fs(3), fs(2.6), PALE, a);
  const travel = ramp(P, at('sendkey', .2), at('sendkey', .75));
  const ex = cw * (.18 + .64 * travel);
  envelope(ex, y - fs(2), fs(7), GLOW, a);
  keyIcon(ex - fs(1.6), y - fs(2.4), fs(1.3), AMBER, a);
  const verify = ramp(P, at('sendkey', .55), at('sendkey', .9));
  text('☎ VERIFY IN PERSON OR BY PHONE', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREEN, a: a * verify });
  chip('ATTACH MY PUBLIC KEY', fs(3), fs(4.5), { size: 3, a });
}
function sImport(P) {
  const a = win(P, at('import', 0), at('import', .25), at('trust', 0), at('trust', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .5, chh * .5, cw * .6, chh * .46, a);
  statusBar(cw * .5, chh * .36, cw * .5, AMBER, 'UNVERIFIED SIGNATURE', a);
  const x = cw * .36, y = chh * .58;
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.strokeRect(x - fs(3), y - fs(4), fs(6), fs(8)); ctx.globalAlpha = 1;
  text('.asc', x, y + fs(1), { size: 2.8, align: 'center', fill: PALE, a });
  ring(x, y, fs(5.6), RED, 2.5, a * ramp(P, at('import', .3), at('import', .6)));
  const imp = ramp(P, at('import', .55), at('import', .85));
  button(cw * .66, chh * .58, cw * .18, 'IMPORT', GREEN, a * imp);
  text('DOUBLE-CLICK THE .asc FILE', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('INTO YOUR KEYRING', fs(3), fs(4.5), { size: 3, a });
}
function sTrust(P) {
  const a = win(P, at('trust', 0), at('trust', .25), at('server', 0), at('server', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .5, chh * .5, cw * .6, chh * .46, a);
  statusBar(cw * .5, chh * .36, cw * .5, GREEN, 'GOOD SIGNATURE — UNTRUSTED', a);
  const sign = ramp(P, at('trust', .35), at('trust', .8));
  text('DETAILS → SIGN SENDER’S KEY', cw * .5, chh * .52, { size: 2.7, align: 'center', fill: PALE, a });
  text('LOCAL SIGNATURE (CANNOT BE EXPORTED)', cw * .5, chh * .62, { size: 2.4, align: 'center', fill: GREY, a: a * sign });
  if (sign > .7) check(cw * .5, chh * .72, fs(2.4), GREEN, a);
  chip('GOOD ≠ TRUSTED, YET', fs(3), fs(4.5), { size: 3, a });
}
function sServer(P) {
  const a = win(P, at('server', 0), at('server', .25), at('sign', 0), at('sign', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .48;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cx - fs(5), cy - fs(6), fs(10), fs(12)); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) dot(cx - fs(3.4), cy - fs(4) + i * fs(3.6), fs(.6), i ? GLOW : GREEN, a);
  text('KEYSERVER', cx, cy + fs(9.6), { size: 2.8, align: 'center', fill: PALE, a });
  const up = ramp(P, at('server', .25), at('server', .6));
  keyIcon(cw * (.2 + .2 * up), chh * .34, fs(1.8), AMBER, a);
  text('UPLOAD YOURS', cw * .2, chh * .52, { size: 2.4, align: 'center', fill: GREY, a });
  const down = ramp(P, at('server', .5), at('server', .85));
  keyIcon(cw * (.6 + .2 * down), chh * .34, fs(1.8), GLOW, a);
  text('SEARCH THEIRS', cw * .8, chh * .52, { size: 2.4, align: 'center', fill: GREY, a });
  text('E.G. PHILIP ZIMMERMANN, CREATOR OF PGP', cw / 2, chh * .86, { size: 2.5, align: 'center', fill: GREY, a });
  chip('PUBLIC KEYS, PUBLICLY', fs(3), fs(4.5), { size: 3, a });
}
function sSign(P) {
  const a = win(P, at('sign', 0), at('sign', .25), at('encrypt', 0), at('encrypt', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  envelope(cw * .5, chh * .48, fs(15), PALE, a);
  const seal = ramp(P, at('sign', .3), at('sign', .7));
  dot(cw * .5, chh * .56, fs(2.6), RED, a * seal);
  ring(cw * .5, chh * .56, fs(3.4), RED, 2, a * seal);
  text('✓', cw * .5, chh * .56 + fs(1), { size: 3, align: 'center', fill: PALE, a: a * seal });
  text('PROVES: REALLY FROM YOU', cw / 2, chh * .76, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('OPENPGP > SIGN MESSAGE', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('A SIGNATURE, NOT A SECRET', fs(3), fs(4.5), { size: 3, a });
}
function sEncrypt(P) {
  const a = win(P, at('encrypt', 0), at('encrypt', .25), at('rules', 0), at('rules', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .5, y = chh * .5;
  windowBox(x, y, cw * .58, chh * .46, a);
  text('SUBJECT: MEETING ON FRIDAY', x, y - chh * .12, { size: 2.6, align: 'center', fill: AMBER, a });
  lock(x, y + fs(1), fs(2.6), GREEN, a);
  text('BODY + ATTACHMENTS: LOCKED', x, y + chh * .13, { size: 2.5, align: 'center', fill: GREEN, a });
  text('THE SUBJECT LINE STAYS READABLE', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('ENCRYPTED FOR ONE READER', fs(3), fs(4.5), { size: 3, a });
}
function sRules(P) {
  const a = win(P, at('rules', 0), at('rules', .25), at('verify', 0), at('verify', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .5, y = chh * .48;
  windowBox(x, y, cw * .62, chh * .48, a);
  text('maildemo@greenhost.nl', x, y - chh * .13, { size: 2.7, align: 'center', fill: GLOW, a });
  const rows = [['SIGNING', 'ALWAYS'], ['ENCRYPTION', 'ALWAYS']];
  rows.forEach((r, i) => {
    const t = ramp(P, at('rules', .25 + i * .2), at('rules', .45 + i * .2)); if (t <= 0) return;
    const ry = y - chh * .03 + i * chh * .09;
    text(r[0], x - cw * .24, ry + fs(.8), { size: 2.5, fill: PALE, a: a * t });
    text(r[1], x + cw * .24, ry + fs(.8), { size: 2.5, align: 'right', fill: GREEN, a: a * t });
  });
  text('SO YOU CAN NEVER FORGET', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREY, a });
  chip('PER-RECIPIENT RULES', fs(3), fs(4.5), { size: 3, a });
}
function sVerify(P) {
  const a = win(P, at('verify', 0), at('verify', .25), at('revoke', 0), at('revoke', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const bars = [[GREEN, 'GREEN — VALID SIGNATURE'], [GREY, 'GREY — ENCRYPTED, UNSIGNED'], [AMBER, 'YELLOW — POSSIBLE FORGERY']];
  bars.forEach((b, i) => {
    const t = ramp(P, at('verify', .15 + i * .18), at('verify', .35 + i * .18)); if (t <= 0) return;
    statusBar(cw * .5, chh * (.34 + i * .16), cw * .56, b[0], b[1], a * t);
  });
  text('READ THE BAR, NOT JUST ITS COLOUR', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('WATCH THE STATUS BAR', fs(3), fs(4.5), { size: 3, a });
}
function sRevoke(P) {
  const a = win(P, at('revoke', 0), at('revoke', .25), at('backup', 0), at('backup', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  keyIcon(cw * .5, chh * .4, fs(4.4), RED, a);
  const cancel = ramp(P, at('revoke', .3), at('revoke', .75));
  ctx.globalAlpha = a * cancel; ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .5 - fs(7), chh * .4 - fs(7)); ctx.lineTo(cw * .5 + fs(7), chh * .4 + fs(7)); ctx.stroke(); ctx.globalAlpha = 1;
  text('LOST? STOLEN? REVOKE IT', cw / 2, chh * .64, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('SEND THE REVOCATION CERTIFICATE TO ALL FRIENDS', cw / 2, chh * .74, { size: 2.5, align: 'center', fill: GREY, a });
  text('ASSUME THE WORST: PAST MAIL MAY BE READABLE', cw / 2, chh * .84, { size: 2.5, align: 'center', fill: AMBER, a });
  chip('DECLARE THE KEY WORTHLESS', fs(3), fs(4.5), { size: 3, a });
}
function sBackup(P) {
  const a = ramp(P, at('backup', 0), at('backup', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .48;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cx - fs(7), cy - fs(6), fs(14), fs(12));
  ctx.strokeStyle = AMBER; ctx.lineWidth = 2.5; ctx.strokeRect(cx - fs(7), cy - fs(6), fs(14), fs(12)); ctx.globalAlpha = 1;
  ring(cx, cy, fs(3.4), AMBER, 2.5, a);
  keyIcon(cx - fs(1.4), cy - fs(.8), fs(1.6), GREEN, a);
  text('THE VAULT', cx, cy + fs(10), { size: 2.8, align: 'center', fill: PALE, a });
  usb(cw * .8, chh * .66, fs(6), a, GLOW);
  text('OR A HIDDEN USB STICK', cw * .8, chh * .76, { size: 2.4, align: 'center', fill: GREY, a });
  text('EXPORT KEYS TO FILE — SECRET KEY INCLUDED', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('PREPARE FOR THE WORST', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sDaily(P); sAttach(P); sPhrase(P); sReceive(P); sSendkey(P); sImport(P); sTrust(P); sServer(P); sSign(P); sEncrypt(P); sRules(P); sVerify(P); sRevoke(P); sBackup(P); paperTop(.6); });
