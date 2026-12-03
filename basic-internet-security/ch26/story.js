/* story.js — Basic Internet Security, chapter 26 "Creating Your PGP Keys": one scene per step, drawn from P alone. */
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

function sWizard(P) {
  const a = win(P, at('wizard', 0), at('wizard', .25), at('sign', 0), at('sign', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .7, chh * .52, 'OPENPGP > SETUP WIZARD', GLOW, a);
  text('READ EVERY WINDOW CAREFULLY', cw / 2, chh * .46, { size: 2.6, align: 'center', fill: PALE, a });
  text('IT SETS UP PGP TO YOUR PREFERENCES', cw / 2, chh * .54, { size: 2.3, align: 'center', fill: GREY, a });
  button(cw * .68, chh * .68, cw * .16, 'NEXT', AMBER, a);
  text('START THE WIZARD ANY TIME', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE SETUP WIZARD', fs(3), fs(4.5), { size: 3, a });
}
function sSign(P) {
  const a = win(P, at('sign', 0), at('sign', .25), at('encrypt', 0), at('encrypt', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .7, chh * .52, 'SETUP WIZARD', GLOW, a);
  text('SIGN ALL OUTGOING MAIL?', cw / 2, chh * .4, { size: 2.9, align: 'center', fill: PALE, a });
  envelope(cw * .38, chh * .56, fs(6), PALE, a);
  envelope(cw * .55, chh * .56, fs(6), PALE, a);
  const t = ramp(P, at('sign', .3), at('sign', .65));
  check(cw * .38, chh * .56, fs(1.3), GREEN, a * t);
  check(cw * .55, chh * .56, fs(1.3), GREEN, a * t);
  text('A GOOD CHOICE', cw * .72, chh * .56 + fs(.8), { size: 2.4, align: 'center', fill: GREEN, a: a * t });
  text('ELSE: DECIDE PER RECIPIENT', cw / 2, chh * .86, { size: 2.5, align: 'center', fill: GREY, a });
  chip('SIGN EVERYTHING? YES', fs(3), fs(4.5), { size: 3, a });
}
function sEncrypt(P) {
  const a = win(P, at('encrypt', 0), at('encrypt', .25), at('format', 0), at('format', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .7, chh * .52, 'SETUP WIZARD', GLOW, a);
  text('ENCRYPT ALL OUTGOING MAIL?', cw / 2, chh * .4, { size: 2.9, align: 'center', fill: PALE, a });
  envelope(cw * .36, chh * .56, fs(6), PALE, a);
  lock(cw * .36, chh * .56, fs(1.3), AMBER, a);
  figure(cw * .62, chh * .56 + fs(2.4), fs(2), GREY, a);
  const t = ramp(P, at('encrypt', .3), at('encrypt', .65));
  xmark(cw * .62, chh * .56 - fs(3), fs(1.3), RED, a * t);
  text('RECIPIENT NEEDS PGP TOO', cw / 2, chh * .72, { size: 2.5, align: 'center', fill: GREY, a });
  text('ANSWER: NO — KEEP NORMAL MAIL', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('ENCRYPT EVERYTHING? NO', fs(3), fs(4.5), { size: 3, a });
}
function sFormat(P) {
  const a = win(P, at('format', 0), at('format', .25), at('passphrase', 0), at('passphrase', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .7, chh * .52, 'SETUP WIZARD', GLOW, a);
  text('CHANGE FORMATTING SETTINGS?', cw / 2, chh * .4, { size: 2.8, align: 'center', fill: PALE, a });
  button(cw * .4, chh * .56, cw * .14, 'YES', GREEN, a);
  const t = ramp(P, at('format', .35), at('format', .7));
  text('HTML MAIL: OFF', cw * .64, chh * .56 + fs(.8), { size: 2.5, align: 'center', fill: AMBER, a: a * t });
  text('THE ONLY SERIOUS SIDE EFFECT', cw / 2, chh * .72, { size: 2.5, align: 'center', fill: GREY, a });
  chip('FORMATTING: YES', fs(3), fs(4.5), { size: 3, a });
}
function sPassphrase(P) {
  const a = win(P, at('passphrase', 0), at('passphrase', .25), at('summary', 0), at('summary', .25)); if (a <= 0) return;
  bg('#141018', DEEP);
  dialog(cw / 2, chh * .48, cw * .74, chh * .56, 'CREATE YOUR KEYS', AMBER, a);
  text('ACCOUNT: YOUR MAIL ADDRESS', cw * .2, chh * .38 + fs(.8), { size: 2.3, align: 'left', fill: PALE, a });
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 1.6; ctx.strokeRect(cw * .2, chh * .46, cw * .5, fs(3.2)); ctx.globalAlpha = 1;
  text('PASSPHRASE: ••••••••', cw * .23, chh * .46 + fs(2.3), { size: 2.4, align: 'left', fill: AMBER, a });
  const rules = ['AT LEAST 8 CHARACTERS', 'NO DICTIONARY WORDS', 'UNIQUE — NEVER REUSED'];
  rules.forEach((s, i) => {
    const t = ramp(P, at('passphrase', .2 + i * .16), at('passphrase', .35 + i * .16)); if (t <= 0) return;
    check(cw * .24, chh * (.6 + i * .08), fs(1), GREEN, a * t);
    text(s, cw * .3, chh * (.6 + i * .08) + fs(.8), { size: 2.3, align: 'left', fill: PALE, a: a * t });
  });
  text('LOSE IT = LOSE YOUR MAIL', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE PASSPHRASE PROTECTS THE KEY', fs(3), fs(4.5), { size: 3, a });
}
function sSummary(P) {
  const a = win(P, at('summary', 0), at('summary', .25), at('creating', 0), at('creating', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .7, chh * .52, 'SETUP WIZARD — SUMMARY', GLOW, a);
  const rows = [['SIGN ALL', 'YES'], ['ENCRYPT ALL', 'NO'], ['FORMATTING', 'YES'], ['KEY PAIR', 'CREATE']];
  rows.forEach((r, i) => {
    const t = ramp(P, at('summary', .15 + i * .14), at('summary', .3 + i * .14)); if (t <= 0) return;
    const y = chh * (.38 + i * .09);
    text(r[0], cw * .24, y + fs(.8), { size: 2.4, align: 'left', fill: GREY, a: a * t });
    text(r[1], cw * .72, y + fs(.8), { size: 2.4, align: 'center', fill: PALE, a: a * t });
  });
  button(cw * .68, chh * .72, cw * .16, 'NEXT', AMBER, a);
  text('SATISFIED? CLICK NEXT', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('WHAT THE WIZARD WILL DO', fs(3), fs(4.5), { size: 3, a });
}
function sCreating(P) {
  const a = win(P, at('creating', 0), at('creating', .25), at('revocation', 0), at('revocation', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .68, chh * .5, 'CREATING KEYS…', AMBER, a);
  const t = ramp(P, at('creating', .15), at('creating', .85));
  progBar(cw / 2, chh * .46, cw * .52, t, GREEN, a);
  keyIcon(cw * .4, chh * .62, fs(2), GLOW, a * t);
  keyIcon(cw * .6, chh * .62, fs(2), AMBER, a * t);
  text('HAVE SOME PATIENCE', cw / 2, chh * .76, { size: 2.6, align: 'center', fill: GREY, a });
  text('KEYS SUCCESSFULLY CREATED', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREEN, a: a * t });
  chip('KEYS BEING CREATED', fs(3), fs(4.5), { size: 3, a });
}
function sRevocation(P) {
  const a = win(P, at('revocation', 0), at('revocation', .25), at('save', 0), at('save', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  keyIcon(cw * .4, chh * .46, fs(4), AMBER, a);
  const t = ramp(P, at('revocation', .3), at('revocation', .65));
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .58, chh * .34, cw * .2, fs(6)); ctx.globalAlpha = 1;
  text('REVOCATION', cw * .68, chh * .34 + fs(2.6), { size: 2.2, align: 'center', fill: RED, a });
  text('CERTIFICATE', cw * .68, chh * .34 + fs(4.8), { size: 2.2, align: 'center', fill: RED, a });
  xmark(cw * .4, chh * .46, fs(2.2), RED, a * t);
  text('A KILL SWITCH FOR YOUR PGP IDENTITY', cw / 2, chh * .7, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  text('NEW KEYS · OR KEY COMPROMISED', cw / 2, chh * .8, { size: 2.5, align: 'center', fill: GREY, a });
  chip('THE REVOCATION CERTIFICATE', fs(3), fs(4.5), { size: 3, a });
}
function sSave(P) {
  const a = win(P, at('save', 0), at('save', .25), at('stored', 0), at('stored', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .72, chh * .5, 'SAVE CERTIFICATE', GLOW, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 1.6; ctx.strokeRect(cw * .2, chh * .42, cw * .6, fs(3.4)); ctx.globalAlpha = 1;
  text('MY_REVOCATION_CERTIFICATE', cw * .23, chh * .42 + fs(2.4), { size: 2.3, align: 'left', fill: PALE, a });
  button(cw * .66, chh * .62, cw * .16, 'SAVE', GREEN, a);
  text('KEEP IT SOMEWHERE SAFE', cw / 2, chh * .76, { size: 2.7, align: 'center', fill: AMBER, a });
  text('OR CLICK SKIP', cw / 2, chh * .86, { size: 2.4, align: 'center', fill: GREY, a });
  chip('GENERATE, THEN SAVE', fs(3), fs(4.5), { size: 3, a });
}
function sStored(P) {
  const a = win(P, at('stored', 0), at('stored', .25), at('done', 0), at('done', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .36, chh * .3, cw * .28, fs(9)); ctx.globalAlpha = 1;
  text('MY_REVOCATION_', cw / 2, chh * .3 + fs(3.4), { size: 2.3, align: 'center', fill: PALE, a });
  text('CERTIFICATE', cw / 2, chh * .3 + fs(5.8), { size: 2.3, align: 'center', fill: PALE, a });
  const t = ramp(P, at('stored', .3), at('stored', .65));
  check(cw / 2, chh * .3 + fs(11.4), fs(1.8), GREEN, a * t);
  text('SUCCESSFULLY STORED', cw / 2, chh * .74, { size: 3, align: 'center', fill: GREEN, a });
  chip('CERTIFICATE STORED', fs(3), fs(4.5), { size: 3, a });
}
function sDone(P) {
  const a = win(P, at('done', 0), at('done', .25), at('next', 0), at('next', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dialog(cw / 2, chh * .5, cw * .68, chh * .5, 'SETUP COMPLETE', GREEN, a);
  envelope(cw * .42, chh * .52, fs(8), PALE, a);
  lock(cw * .42, chh * .52, fs(1.7), GREEN, a);
  keyIcon(cw * .64, chh * .46, fs(2), GLOW, a);
  keyIcon(cw * .64, chh * .6, fs(2), AMBER, a);
  text('CONGRATULATIONS', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('A FULLY PGP-CONFIGURED MAIL CLIENT', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: GREEN, a });
  chip('SETUP COMPLETE', fs(3), fs(4.5), { size: 3, a });
}
function sNext(P) {
  const a = ramp(P, at('next', 0), at('next', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const items = [['MANAGE KEYS', GLOW], ['SIGN', AMBER], ['ENCRYPT', GREEN]];
  items.forEach((it, i) => {
    const t = ramp(P, at('next', .15 + i * .18), at('next', .35 + i * .18)); if (t <= 0) return;
    const x = cw * (.24 + i * .26), y = chh * .48;
    ring(x, y, fs(4.6), it[1], 2.5, a * t);
    if (i === 0) keyIcon(x, y, fs(1.8), it[1], a * t);
    if (i === 1) check(x, y, fs(1.8), it[1], a * t);
    if (i === 2) lock(x, y, fs(1.8), it[1], a * t);
    text(it[0], x, y + fs(8), { size: 2.3, align: 'center', fill: GREY, a: a * t });
  });
  text('NEXT CHAPTER: DAILY PGP USAGE', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('THUNDERBIRD AUTOMATES MUCH OF IT', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('READY TO ENCRYPT', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sWizard(P); sSign(P); sEncrypt(P); sFormat(P); sPassphrase(P); sSummary(P); sCreating(P); sRevocation(P); sSave(P); sStored(P); sDone(P); sNext(P);
  paperTop(.6);
});
