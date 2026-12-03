/* story.js — Basic Internet Security, chapter 22 "Introducing Mail Encryption (PGP)": one scene per step, drawn from P alone. */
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

function sPgp(P) {
  const a = win(P, at('pgp', 0), at('pgp', .25), at('endtoend', 0), at('endtoend', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .52;
  figure(cw * .16, y + fs(3), fs(2.6), PALE, a);
  figure(cw * .84, y + fs(3), fs(2.6), PALE, a);
  const travel = ramp(P, at('pgp', .2), at('pgp', .8));
  const ex = cw * (.16 + .68 * travel);
  envelope(ex, y - fs(2), fs(7), GLOW, a);
  lock(ex, y - fs(2), fs(1.6), AMBER, a * travel);
  text('PGP = PRETTY GOOD PRIVACY', cw / 2, chh * .22, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('SIGN + ENCRYPT', cw / 2, chh * .3, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('MAIL ENCRYPTION, INTRODUCED', fs(3), fs(4.5), { size: 3, a });
}
function sEndtoend(P) {
  const a = win(P, at('endtoend', 0), at('endtoend', .25), at('middle', 0), at('middle', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .55;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c';
  ctx.fillRect(cw * .08, y - fs(4), cw * .2, fs(7)); ctx.fillRect(cw * .72, y - fs(4), cw * .2, fs(7)); ctx.globalAlpha = 1;
  lock(cw * .18, y - fs(.4), fs(1.8), GREEN, a);
  const travel = ramp(P, at('endtoend', .25), at('endtoend', .8));
  link(cw * .28, y - fs(2), cw * .72, y - fs(2), GREY, a * .5, true);
  envelope(cw * (.28 + .44 * travel), y - fs(2), fs(5.4), AMBER, a);
  text('ENCRYPTED ON YOUR COMPUTER', cw * .18, y + fs(6), { size: 2.2, align: 'center', fill: GREEN, a });
  text('DECRYPTED ONLY BY THE RECIPIENT', cw * .82, y + fs(6), { size: 2.2, align: 'center', fill: GREEN, a });
  chip('END TO END', fs(3), fs(4.5), { size: 3, a });
}
function sMiddle(P) {
  const a = win(P, at('middle', 0), at('middle', .25), at('headers', 0), at('headers', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  const y = chh * .5;
  figure(cw * .5, y + fs(4.4), fs(2.8), RED, a);
  envelope(cw * .5, y - fs(3), fs(8), GREY, a);
  const r = rng(7);
  for (let i = 0; i < 14; i++) dot(cw * (.42 + r() * .16), y - fs(3) + (r() - .5) * fs(2.6), fs(.28), PALE, a * .8);
  const no = ramp(P, at('middle', .35), at('middle', .7));
  xmark(cw * .5, y - fs(3), fs(2.4), RED, a * no);
  text('THE MAN IN THE MIDDLE', cw / 2, chh * .2, { size: 3, align: 'center', fill: RED, a });
  text('SEES ONLY SCRAMBLED TEXT', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('HE CANNOT DECIPHER IT', fs(3), fs(4.5), { size: 3, a });
}
function sHeaders(P) {
  const a = win(P, at('headers', 0), at('headers', .25), at('keypair', 0), at('keypair', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .52;
  envelope(cw / 2, y, fs(16), PALE, a);
  lock(cw / 2, y + fs(1), fs(2), GREEN, a);
  text('TO: …  FROM: …', cw / 2, y - fs(6.4), { size: 2.8, align: 'center', fill: AMBER, a });
  text('SUBJECT: …', cw / 2, y - fs(4.2), { size: 2.8, align: 'center', fill: AMBER, a });
  text('NOT ENCRYPTED', cw / 2, y - fs(9), { size: 3, align: 'center', fill: RED, a });
  text('THE BODY IS LOCKED — THE ENVELOPE IS NOT', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('A LIMIT TO KNOW', fs(3), fs(4.5), { size: 3, a });
}
function sKeypair(P) {
  const a = win(P, at('keypair', 0), at('keypair', .25), at('public', 0), at('public', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .48;
  keyIcon(cw * .34, y, fs(4), GLOW, a);
  keyIcon(cw * .66, y, fs(4), AMBER, a);
  text('PUBLIC KEY', cw * .34, y + fs(5), { size: 2.6, align: 'center', fill: GLOW, a });
  text('SECRET KEY', cw * .66, y + fs(5), { size: 2.6, align: 'center', fill: AMBER, a });
  const t = ramp(P, at('keypair', .3), at('keypair', .7));
  usb(cw * .5, chh * .78, fs(2.6), PALE, a * t);
  text('TWO FILES — ON DISK OR USB STICK', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE KEY-PAIR', fs(3), fs(4.5), { size: 3, a });
}
function sPublic(P) {
  const a = win(P, at('public', 0), at('public', .25), at('secret', 0), at('secret', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .58;
  figure(cw * .2, y + fs(3), fs(2.6), PALE, a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('public', .2 + i * .18), at('public', .4 + i * .18)); if (t <= 0) continue;
    const x = cw * (.48 + i * .17);
    figure(x, y + fs(3), fs(2.4), GREY, a * t);
    keyIcon(x, y - fs(3.4), fs(1.8), GLOW, a * t);
  }
  text('GIVE IT TO ANYONE', cw / 2, chh * .22, { size: 3, align: 'center', fill: GLOW, a });
  text('IT DOES NOT HAVE TO BE KEPT SECRET', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE PUBLIC KEY', fs(3), fs(4.5), { size: 3, a });
}
function sSecret(P) {
  const a = win(P, at('secret', 0), at('secret', .25), at('theirs', 0), at('theirs', .25)); if (a <= 0) return;
  bg('#141018', DEEP);
  const y = chh * .5;
  keyIcon(cw * .5, y, fs(4.6), AMBER, a);
  const g = ramp(P, at('secret', .25), at('secret', .65));
  ring(cw * .5, y, fs(7), AMBER, 2.5, a * g);
  lock(cw * .5, y - fs(7), fs(1.6), AMBER, a * g);
  figure(cw * .16, y + fs(3.4), fs(2.2), GREY, a);
  figure(cw * .84, y + fs(3.4), fs(2.2), GREY, a);
  xmark(cw * .16, y - fs(2), fs(1.4), RED, a * g);
  xmark(cw * .84, y - fs(2), fs(1.4), RED, a * g);
  text('NEVER GIVE IT TO ANYONE', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('THE SECRET KEY', fs(3), fs(4.5), { size: 3, a });
}
function sTheirs(P) {
  const a = win(P, at('theirs', 0), at('theirs', .25), at('mine', 0), at('mine', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .56;
  figure(cw * .14, y + fs(3), fs(2.6), PALE, a);
  ring(cw * .14, y - fs(4.4), fs(2), GLOW, 2, a);
  text('KEYRING', cw * .14, y - fs(8), { size: 2.2, align: 'center', fill: GLOW, a });
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('theirs', .15 + i * .13), at('theirs', .3 + i * .13)); if (t <= 0) continue;
    const x = cw * (.38 + i * .13), yy = y - fs(2) + (i % 2) * fs(4.6);
    figure(x, yy + fs(2.4), fs(1.9), GREY, a * t);
    keyIcon(x, yy - fs(2.6), fs(1.3), GLOW, a * t);
    link(x, yy - fs(2.6), cw * .14, y - fs(4.4), GLOW, a * t * .5, true);
  }
  text('YOU NEED THEIR PUBLIC KEYS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('SENDING: THEIR KEYS FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sMine(P) {
  const a = win(P, at('mine', 0), at('mine', .25), at('trust', 0), at('trust', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .56;
  figure(cw * .14, y + fs(3), fs(2.6), PALE, a);
  keyIcon(cw * .14, y - fs(4.4), fs(1.8), GLOW, a);
  text('MY PUBLIC KEY', cw * .14, y - fs(8), { size: 2.2, align: 'center', fill: GLOW, a });
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('mine', .2 + i * .18), at('mine', .4 + i * .18)); if (t <= 0) continue;
    const x = cw * (.48 + i * .18);
    figure(x, y + fs(3), fs(2.2), GREY, a * t);
    envelope(x, y - fs(3.4), fs(4.4), GREEN, a * t);
  }
  text('SO THEY CAN WRITE TO YOU', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('RECEIVING: YOUR KEY OUT', fs(3), fs(4.5), { size: 3, a });
}
function sTrust(P) {
  const a = win(P, at('trust', 0), at('trust', .25), at('network', 0), at('network', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .5;
  keyIcon(cw * .42, y, fs(4.4), GLOW, a);
  const t = ramp(P, at('trust', .3), at('trust', .65));
  text('?', cw * .62, y - fs(2), { size: 6, align: 'center', fill: AMBER, a: a * (1 - t) });
  check(cw * .62, y, fs(2.6), GREEN, a * t);
  text('DOES THIS KEY REALLY', cw / 2, chh * .22, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('BELONG TO THAT PERSON?', cw / 2, chh * .3, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('BY MAIL · IN PERSON · USB · WEBSITE', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('TRUST THE KEY, THEN USE IT', fs(3), fs(4.5), { size: 3, a });
}
function sNetwork(P) {
  const a = ramp(P, at('network', 0), at('network', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .5;
  const pts = [[.5, .2], [.78, .36], [.72, .68], [.5, .8], [.28, .68], [.22, .36]];
  pts.forEach((p, i) => {
    const t = ramp(P, at('network', .1 + i * .1), at('network', .3 + i * .1)); if (t <= 0) return;
    link(cx, cy, cw * p[0], chh * p[1], GLOW, a * t * .55, true);
    node(cw * p[0], chh * p[1], fs(1.2), GLOW, a * t);
  });
  lock(cx, cy, fs(2), AMBER, a);
  text('PUBLIC KEYS SHARED WIDELY', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('SECRET KEYS GUARDED CLOSELY', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('ENCRYPTION NEEDS KEY DISTRIBUTION', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPgp(P); sEndtoend(P); sMiddle(P); sHeaders(P); sKeypair(P); sPublic(P); sSecret(P); sTheirs(P); sMine(P); sTrust(P); sNetwork(P);
  paperTop(.6);
});
