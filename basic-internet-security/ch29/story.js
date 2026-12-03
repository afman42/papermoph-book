/* story.js — Basic Internet Security, chapter 29 "Introduction to Securing Personal Data": one scene per step, drawn from P alone. */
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
function laptop(x, y, w, a, screenCol) {
  const h = w * .62;
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - w / 2, y - h, w, h);
  ctx.fillStyle = screenCol; ctx.fillRect(x - w / 2 + fs(.6), y - h + fs(.6), w - fs(1.2), h - fs(1.2));
  ctx.fillStyle = '#39434d'; ctx.fillRect(x - w * .58, y, w * 1.16, fs(.9)); ctx.globalAlpha = 1;
}
function disk(x, y, r, a, col) {
  ring(x, y, r, col, 2.5, a); dot(x, y, r * .22, col, a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + r * .78, y - r * .5); ctx.stroke(); ctx.globalAlpha = 1;
}
function usb(x, y, w, a, col) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - w * .16, w, w * .32);
  ctx.fillStyle = GREY; ctx.fillRect(x + w / 2, y - w * .1, w * .3, w * .2); ctx.globalAlpha = 1;
}
function fileBox(x, y, w, h, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - h / 2, w, h); ctx.globalAlpha = 1;
}

function sWeak(P) {
  const a = win(P, at('weak', 0), at('weak', .2), at('disk', 0), at('disk', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  laptop(cw * .32, chh * .66, fs(14), a, '#39434d');
  text('PASSWORD?', cw * .32, chh * .5, { size: 2.8, align: 'center', fill: AMBER, a });
  const lift = ramp(P, at('weak', .3), at('weak', .85));
  disk(cw * (.32 + .34 * lift), chh * (.62 - .1 * lift), fs(3.4), a * lift, RED);
  laptop(cw * .82, chh * .66, fs(11), a * lift, '#22303c');
  text('READ ELSEWHERE', cw * .82, chh * .42, { size: 2.6, align: 'center', fill: RED, a: a * lift });
  chip('THE DISK WALKS AWAY', fs(3), fs(4.5), { size: 3, a });
}
function sDisk(P) {
  const a = win(P, at('disk', 0), at('disk', .25), at('usb', 0), at('usb', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .5;
  disk(cx, cy, fs(7), a, GLOW);
  const seal = ramp(P, at('disk', .25), at('disk', .7));
  lock(cx, cy + fs(.6), fs(3), GREEN, a * seal);
  ring(cx, cy, fs(10), GREEN, 2, a * seal * .8);
  text('ENCRYPT THE WHOLE DISK', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('BETTER STILL: EVERYTHING', fs(3), fs(4.5), { size: 3, a });
}
function sUsb(P) {
  const a = win(P, at('usb', 0), at('usb', .25), at('hidden', 0), at('hidden', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  laptop(cw * .26, chh * .64, fs(12), a, '#22303c');
  const travel = ramp(P, at('usb', .25), at('usb', .8));
  const ux = cw * (.26 + .46 * travel), uy = chh * (.5 - .08 * travel);
  usb(ux, uy, fs(7), a, GLOW);
  lock(ux, uy - fs(3.6), fs(1.4), GREEN, a * travel);
  figure(cw * .82, chh * .8, fs(2.4), PALE, a * travel);
  text('PORTABLE · EASY TO HIDE', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREY, a });
  chip('DATA THAT TRAVELS LOCKED', fs(3), fs(4.5), { size: 3, a });
}
function sHidden(P) {
  const a = win(P, at('hidden', 0), at('hidden', .25), at('container', 0), at('container', .25)); if (a <= 0) return;
  bg('#101418', DEEP);
  const x = cw * .5, y = chh * .52;
  fileBox(x, y, cw * .5, chh * .34, a, GREY);
  text('ORDINARY FILES', x, y - chh * .1, { size: 2.6, align: 'center', fill: GREY, a });
  const find = ramp(P, at('hidden', .35), at('hidden', .85));
  fileBox(x, y + chh * .07, cw * .3, chh * .12, a * find, AMBER);
  text('HIDDEN VOLUME', x, y + chh * .095, { size: 2.4, align: 'center', fill: AMBER, a: a * find });
  text('ONLY THE KNOWING FIND IT', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('REALLY, REALLY SNEAKY', fs(3), fs(4.5), { size: 3, a });
}
function sContainer(P) {
  const a = win(P, at('container', 0), at('container', .25), at('truecrypt', 0), at('truecrypt', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .5, y = chh * .5;
  fileBox(x, y, cw * .44, chh * .36, a, GLOW);
  const open = ramp(P, at('container', .3), at('container', .8));
  const glyphs = ['x9#', 'q!7', 'Z$2', 'm&4', 'k@8', 'w%1'];
  glyphs.forEach((g, i) => {
    text(g, x - cw * .14 + (i % 3) * cw * .14, y - chh * .06 + Math.floor(i / 3) * chh * .12, { size: 3, align: 'center', fill: GREY, a: a * (1 - open) });
  });
  text('YOUR FILES', x, y + fs(1), { size: 3.4, align: 'center', fill: GREEN, a: a * open });
  lock(x, y - chh * .26, fs(2.2), open > .5 ? GREEN : AMBER, a);
  text(open > .5 ? 'WITH THE PASSWORD' : 'WITHOUT THE PASSWORD', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: open > .5 ? GREEN : AMBER, a });
  chip('A VERY SECURE CONTAINER', fs(3), fs(4.5), { size: 3, a });
}
function sTruecrypt(P) {
  const a = win(P, at('truecrypt', 0), at('truecrypt', .25), at('onthefly', 0), at('onthefly', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .46;
  lock(cx, cy, fs(5), GLOW, a);
  text('TRUECRYPT', cx, cy + fs(8.4), { size: 4, align: 'center', fill: PALE, a });
  const os = ['WINDOWS', 'MAC OS X', 'LINUX'];
  os.forEach((s, i) => {
    const t = ramp(P, at('truecrypt', .25 + i * .18), at('truecrypt', .45 + i * .18)); if (t <= 0) return;
    text(s, cw * (.24 + i * .26), chh * .8, { size: 2.6, align: 'center', fill: GLOW, a: a * t });
  });
  text('FREE · OPEN SOURCE', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE TOOL OF THIS MANUAL', fs(3), fs(4.5), { size: 3, a });
}
function sOnthefly(P) {
  const a = win(P, at('onthefly', 0), at('onthefly', .25), at('shutdown', 0), at('shutdown', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .54;
  fileBox(cw * .68, y, cw * .3, chh * .34, a, GLOW);
  lock(cw * .68, y - fs(1), fs(2), GREEN, a);
  text('VOLUME', cw * .68, y + chh * .12, { size: 2.6, align: 'center', fill: GLOW, a });
  const drop = ramp(P, at('onthefly', .2), at('onthefly', .8));
  const fx = cw * (.16 + .52 * drop);
  fileBox(fx, y - fs(2), fs(5), fs(6), a, PALE);
  text('FILE', fx, y - fs(1.2), { size: 2.2, align: 'center', fill: PALE, a });
  text('SAVE = ENCRYPTED · OPEN = DECRYPTED', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('NO EXTRA STEPS FOR YOU', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('ON THE FLY', fs(3), fs(4.5), { size: 3, a });
}
function sShutdown(P) {
  const a = win(P, at('shutdown', 0), at('shutdown', .25), at('sleep', 0), at('sleep', .25)); if (a <= 0) return;
  bg('#0d1420', DEEP);
  const off = ramp(P, at('shutdown', .25), at('shutdown', .65));
  laptop(cw * .5, chh * .68, fs(16), a, off > .5 ? DEEP : '#22303c');
  lock(cw * .5, chh * .42, fs(2.6), GREEN, a * off);
  text(off > .5 ? 'POWER OFF = SEALED' : 'WORKING NORMALLY', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: off > .5 ? GREEN : '#e8e2d0', a });
  text('ONLY THE PASSWORD OPENS IT AGAIN', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a: a * off });
  chip('OFF MEANS ENCRYPTED', fs(3), fs(4.5), { size: 3, a });
}
function sSleep(P) {
  const a = ramp(P, at('sleep', 0), at('sleep', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .32, cy = chh * .5;
  laptop(cx, cy + fs(4), fs(13), a, '#1a2733');
  text('Z z', cx + fs(5), cy - fs(6), { size: 4.4, align: 'center', fill: AMBER, a });
  text('SLEEP ≠ SEALED', cx, chh * .84, { size: 2.8, align: 'center', fill: RED, a });
  const rx = cw * .74;
  lock(rx, cy, fs(3.2), GREEN, a);
  text('REAL SHUTDOWN', rx, cy + fs(7.6), { size: 2.8, align: 'center', fill: GREEN, a });
  text('A FEW MOMENTS OF WAITING', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('A SMALL PRICE TO PAY', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sWeak(P); sDisk(P); sUsb(P); sHidden(P); sContainer(P); sTruecrypt(P); sOnthefly(P); sShutdown(P); sSleep(P); paperTop(.6); });
