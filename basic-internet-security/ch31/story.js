/* story.js — Basic Internet Security, chapter 31 "Using TrueCrypt": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#0e1620', DEEP = '#0a1016', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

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
function fileIcon(x, y, w, a, col) {
  const h = w * 1.25;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x + w * .15, y - h / 2); ctx.lineTo(x + w / 2, y - h * .22);
  ctx.lineTo(x + w / 2, y + h / 2); ctx.lineTo(x - w / 2, y + h / 2); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
}
function diskIcon(x, y, r, a, col) {
  ring(x, y, r, col, 2.5, a); dot(x, y, r * .2, col, a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + r * .75, y - r * .55); ctx.stroke(); ctx.globalAlpha = 1;
}
function check(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2.5, s * .16); ctx.beginPath();
  ctx.moveTo(x - s * .5, y); ctx.lineTo(x - s * .12, y + s * .42); ctx.lineTo(x + s * .55, y - s * .42); ctx.stroke(); ctx.globalAlpha = 1;
}
function radio(x, y, s, on, a) {
  ring(x, y, s, GREY, 2, a);
  if (on) dot(x, y, s * .5, GREEN, a);
}

function sLaunch(P) {
  const a = win(P, at('launch', 0), at('launch', .2), at('create', 0), at('create', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const ways = [['WINDOWS', 'TrueCrypt.exe'], ['UBUNTU', 'Accessories'], ['MAC OS X', 'Applications']];
  ways.forEach((w, i) => {
    const t = ramp(P, at('launch', .15 + i * .18), at('launch', .35 + i * .18)); if (t <= 0) return;
    const x = cw * (.24 + i * .26), y = chh * .5;
    lock(x, y - fs(2), fs(2.4), GLOW, a * t);
    text(w[0], x, y + fs(5.4), { size: 2.8, align: 'center', fill: PALE, a: a * t });
    text(w[1], x, y + fs(8), { size: 2.3, align: 'center', fill: GREY, a: a * t });
  });
  text('THREE WAYS TO OPEN IT', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('LAUNCH TRUECRYPT', fs(3), fs(4.5), { size: 3, a });
}
function sCreate(P) {
  const a = win(P, at('create', 0), at('create', .25), at('where', 0), at('where', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .5, chh * .5, cw * .56, chh * .44, a);
  text('TRUECRYPT', cw * .5, chh * .36, { size: 3, align: 'center', fill: PALE, a });
  const press = ramp(P, at('create', .3), at('create', .7));
  button(cw * .5, chh * .52, cw * .3, 'CREATE VOLUME', press > .5 ? GREEN : GLOW, a);
  text('THE WIZARD APPEARS', cw * .5, chh * .66, { size: 2.6, align: 'center', fill: GREY, a: a * press });
  chip('ONE BUTTON STARTS IT', fs(3), fs(4.5), { size: 3, a });
}
function sWhere(P) {
  const a = win(P, at('where', 0), at('where', .25), at('standard', 0), at('standard', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .5, y = chh * .5;
  windowBox(x, y, cw * .6, chh * .46, a);
  text('WHERE?', x, y - chh * .14, { size: 3, align: 'center', fill: PALE, a });
  radio(x - cw * .2, y - chh * .02, fs(1.1), true, a);
  text('IN A FILE (CONTAINER)', x - cw * .16, y - chh * .02 + fs(.9), { size: 2.6, fill: GREEN, a });
  radio(x - cw * .2, y + chh * .08, fs(1.1), false, a);
  text('PARTITION / DRIVE', x - cw * .16, y + chh * .08 + fs(.9), { size: 2.6, fill: GREY, a });
  button(x + cw * .18, y + chh * .17, cw * .16, 'NEXT', GLOW, a);
  chip('A CONTAINER, THIS TIME', fs(3), fs(4.5), { size: 3, a });
}
function sStandard(P) {
  const a = win(P, at('standard', 0), at('standard', .25), at('place', 0), at('place', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .5;
  const lx = cw * .3, rx = cw * .7;
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 2.5; ctx.strokeRect(lx - cw * .14, y - chh * .16, cw * .28, chh * .32); ctx.globalAlpha = 1;
  lock(lx, y - fs(1), fs(2), GREEN, a);
  text('STANDARD', lx, y + chh * .11, { size: 2.8, align: 'center', fill: GREEN, a });
  ctx.globalAlpha = a * .7; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
  ctx.strokeRect(rx - cw * .14, y - chh * .16, cw * .28, chh * .32); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('HIDDEN', rx, y + fs(1), { size: 2.8, align: 'center', fill: GREY, a });
  text('ANOTHER CHAPTER', rx, y + chh * .11, { size: 2.2, align: 'center', fill: GREY, a });
  chip('STANDARD FOR NOW', fs(3), fs(4.5), { size: 3, a });
}
function sPlace(P) {
  const a = win(P, at('place', 0), at('place', .25), at('warning', 0), at('warning', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .5, y = chh * .48;
  windowBox(x, y, cw * .62, chh * .46, a);
  text('SELECT FILE', x, y - chh * .13, { size: 2.8, align: 'center', fill: PALE, a });
  const typed = ramp(P, at('place', .3), at('place', .75));
  ctx.globalAlpha = a; ctx.fillStyle = '#101a22'; ctx.fillRect(x - cw * .22, y - fs(1.6), cw * .44, fs(3.2)); ctx.globalAlpha = 1;
  text('myencryptedfile'.slice(0, Math.floor(15 * typed)), x - cw * .2, y + fs(.8), { size: 2.6, fill: GLOW, a });
  fileIcon(x, y + chh * .13, fs(3.4), a * typed, GREEN);
  text('IT DOES NOT EXIST YET — TRUECRYPT MAKES IT', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('A NAME AND A FOLDER', fs(3), fs(4.5), { size: 3, a });
}
function sWarning(P) {
  const a = win(P, at('warning', 0), at('warning', .25), at('algorithm', 0), at('algorithm', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  const x = cw * .5, y = chh * .48;
  fileIcon(x, y, fs(9), a, PALE);
  text('EXISTING FILE', x, y + fs(9.4), { size: 2.8, align: 'center', fill: PALE, a });
  const kill = ramp(P, at('warning', .3), at('warning', .8));
  ctx.globalAlpha = a * kill; ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(x - fs(6), y - fs(7)); ctx.lineTo(x + fs(6), y + fs(7));
  ctx.moveTo(x + fs(6), y - fs(7)); ctx.lineTo(x - fs(6), y + fs(7)); ctx.stroke(); ctx.globalAlpha = 1;
  text('OVERWRITTEN = LOST', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: RED, a });
  text('MOVE FILES IN LATER INSTEAD', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('IMPORTANT!', fs(3), fs(4.5), { size: 3, a });
}
function sAlgorithm(P) {
  const a = win(P, at('algorithm', 0), at('algorithm', .25), at('size', 0), at('size', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .5, y = chh * .48;
  windowBox(x, y, cw * .6, chh * .46, a);
  const rows = [['ENCRYPTION ALGORITHM', 'DEFAULT'], ['HASH ALGORITHM', 'DEFAULT']];
  rows.forEach((r, i) => {
    const t = ramp(P, at('algorithm', .2 + i * .2), at('algorithm', .4 + i * .2)); if (t <= 0) return;
    const ry = y - chh * .08 + i * chh * .12;
    text(r[0], x - cw * .24, ry + fs(.8), { size: 2.5, fill: PALE, a: a * t });
    text(r[1], x + cw * .24, ry + fs(.8), { size: 2.5, align: 'right', fill: GREEN, a: a * t });
  });
  text('UNSURE? THE DEFAULTS WILL DO', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREY, a });
  chip('TWO ALGORITHMS', fs(3), fs(4.5), { size: 3, a });
}
function sSize(P) {
  const a = win(P, at('size', 0), at('size', .25), at('password', 0), at('password', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const grow = ramp(P, at('size', .2), at('size', .8));
  const s = fs(3 + 8 * grow);
  fileIcon(cw * .5, chh * .48, s, a, GLOW);
  lock(cw * .5, chh * .48 - fs(.4), fs(1.2 + 1.6 * grow), GREEN, a);
  text(Math.round(1 + 19 * grow) + ' MB', cw * .5, chh * .74, { size: 4, align: 'center', fill: PALE, a });
  text('1 MB WOULD DO — THE EXAMPLE USES 20', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('HOW BIG?', fs(3), fs(4.5), { size: 3, a });
}
function sPassword(P) {
  const a = win(P, at('password', 0), at('password', .25), at('random', 0), at('random', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .5, y = chh * .48;
  windowBox(x, y, cw * .6, chh * .48, a);
  text('PASSWORD', x - cw * .24, y - chh * .1 + fs(.8), { size: 2.5, fill: PALE, a });
  const n = Math.floor(12 * ramp(P, at('password', .25), at('password', .6)));
  text('●'.repeat(n), x - cw * .24, y - chh * .03, { size: 2.6, fill: GLOW, a });
  text('AGAIN', x - cw * .24, y + chh * .05 + fs(.8), { size: 2.5, fill: PALE, a });
  const n2 = Math.floor(12 * ramp(P, at('password', .55), at('password', .85)));
  text('●'.repeat(n2), x - cw * .24, y + chh * .12, { size: 2.6, fill: GLOW, a });
  if (n2 >= 12) check(x + cw * .2, y + chh * .1, fs(2.2), GREEN, a);
  text('REALLY IMPORTANT: MAKE IT STRONG', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('TYPED TWICE', fs(3), fs(4.5), { size: 3, a });
}
function sRandom(P) {
  const a = win(P, at('random', 0), at('random', .25), at('mount', 0), at('mount', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .5, y = chh * .5;
  windowBox(x, y, cw * .62, chh * .48, a);
  const wiggle = ramp(P, at('random', .15), at('random', .9));
  const r = rng(42);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  const steps = Math.floor(40 * wiggle);
  for (let i = 0; i <= steps; i++) {
    const px = x - cw * .26 + r() * cw * .52, py = y - chh * .16 + r() * chh * .3;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  button(x, y + chh * .18, cw * .18, 'FORMAT', wiggle > .85 ? GREEN : GREY, a);
  text('WIGGLE THE MOUSE — UNTIL BORED', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('RANDOMNESS = STRONGER KEYS', fs(3), fs(4.5), { size: 3, a });
}
function sMount(P) {
  const a = win(P, at('mount', 0), at('mount', .25), at('virtual', 0), at('virtual', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .5, y = chh * .48;
  windowBox(x, y, cw * .62, chh * .48, a);
  for (let i = 0; i < 4; i++) {
    const sy = y - chh * .12 + i * chh * .07;
    ctx.globalAlpha = a; ctx.fillStyle = i === 0 ? '#2c4a3a' : '#1a2733';
    ctx.fillRect(x - cw * .26, sy - fs(1.4), cw * .52, fs(2.8)); ctx.globalAlpha = 1;
    text('SLOT ' + (i + 1) + (i === 0 ? '  myencryptedfile' : ''), x - cw * .24, sy + fs(.7), { size: 2.2, fill: i === 0 ? GREEN : GREY, a });
  }
  const press = ramp(P, at('mount', .45), at('mount', .8));
  button(x, y + chh * .18, cw * .18, 'MOUNT', press > .5 ? GREEN : GLOW, a);
  text('SELECT FILE → MOUNT → PASSWORD', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREY, a });
  chip('OPEN IT AGAIN', fs(3), fs(4.5), { size: 3, a });
}
function sVirtual(P) {
  const a = win(P, at('virtual', 0), at('virtual', .25), at('dismount', 0), at('dismount', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .48;
  diskIcon(cx, cy, fs(7), a, GREEN);
  lock(cx, cy + fs(.6), fs(2.4), GREEN, a);
  text('VIRTUAL DISK', cx, cy + fs(11), { size: 3.2, align: 'center', fill: PALE, a });
  const ram = ramp(P, at('virtual', .35), at('virtual', .8));
  text('DECRYPTED TO RAM AS YOU READ', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GLOW, a: a * ram });
  text('PASSWORD ONLY AT MOUNT', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: GREY, a });
  chip('BEHAVES LIKE A REAL DISK', fs(3), fs(4.5), { size: 3, a });
}
function sDismount(P) {
  const a = ramp(P, at('dismount', 0), at('dismount', .3)); if (a <= 0) return;
  bg('#0d1420', DEEP);
  const cx = cw * .5, cy = chh * .44;
  const gone = ramp(P, at('dismount', .35), at('dismount', .8));
  diskIcon(cx, cy, fs(6), a * (1 - gone * .7), gone > .5 ? GREY : GREEN);
  lock(cx, cy + fs(.6), fs(2), gone > .5 ? AMBER : GREEN, a);
  text(gone > .5 ? 'DISMOUNTED — SEALED AGAIN' : 'RIGHT-CLICK → UNMOUNT', cw / 2, chh * .68, { size: 3, align: 'center', fill: gone > .5 ? GREEN : '#e8e2d0', a });
  text('SLEEP WILL NOT DO IT FOR YOU', cw / 2, chh * .8, { size: 2.6, align: 'center', fill: RED, a });
  chip('REMEMBER TO DISMOUNT!', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sLaunch(P); sCreate(P); sWhere(P); sStandard(P); sPlace(P); sWarning(P); sAlgorithm(P); sSize(P); sPassword(P); sRandom(P); sMount(P); sVirtual(P); sDismount(P); paperTop(.6); });
