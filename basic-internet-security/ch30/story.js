/* story.js — Basic Internet Security, chapter 30 "Installing TrueCrypt": one scene per step, drawn from P alone. */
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
function browser(x, y, w, a) {
  const h = w * .66;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = '#39434d'; ctx.fillRect(x - w / 2, y - h / 2, w, fs(2.4));
  ctx.fillStyle = '#101a22'; ctx.fillRect(x - w / 2 + fs(4), y - h / 2 + fs(.5), w - fs(5), fs(1.4)); ctx.globalAlpha = 1;
  dot(x - w / 2 + fs(1.2), y - h / 2 + fs(1.2), fs(.45), RED, a);
  dot(x - w / 2 + fs(2.6), y - h / 2 + fs(1.2), fs(.45), AMBER, a);
  return { top: y - h / 2 + fs(2.4), bottom: y + h / 2, left: x - w / 2, right: x + w / 2, h };
}
function button(x, y, w, label, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - fs(1.6), w, fs(3.2)); ctx.globalAlpha = 1;
  text(label, x, y + fs(.75), { size: 2.4, align: 'center', fill: DEEP, a });
}
function terminal(x, y, w, a) {
  const h = w * .58;
  ctx.globalAlpha = a; ctx.fillStyle = '#0a0f14'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.strokeStyle = '#39434d'; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - h / 2, w, h); ctx.globalAlpha = 1;
  return { top: y - h / 2, left: x - w / 2 };
}
function packageBox(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s / 2, y - s / 2, s, s);
  ctx.strokeStyle = DEEP; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y - s / 2); ctx.lineTo(x, y + s / 2); ctx.moveTo(x - s / 2, y); ctx.lineTo(x + s / 2, y); ctx.stroke(); ctx.globalAlpha = 1;
}
function check(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2.5, s * .16); ctx.beginPath();
  ctx.moveTo(x - s * .5, y); ctx.lineTo(x - s * .12, y + s * .42); ctx.lineTo(x + s * .55, y - s * .42); ctx.stroke(); ctx.globalAlpha = 1;
}

function sDownload(P) {
  const a = win(P, at('download', 0), at('download', .2), at('ubuntu', 0), at('ubuntu', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const b = browser(cw * .5, chh * .52, cw * .62, a);
  text('truecrypt.org/downloads', cw * .5, b.top - fs(1), { size: 2.4, align: 'center', fill: GLOW, a });
  lock(cw * .5, chh * .46, fs(2.6), GLOW, a);
  const os = ['WINDOWS', 'LINUX', 'MAC OS X'];
  os.forEach((s, i) => {
    const t = ramp(P, at('download', .25 + i * .18), at('download', .45 + i * .18)); if (t <= 0) return;
    button(cw * (.28 + i * .22), chh * .66, cw * .19, s, GLOW, a * t);
  });
  chip('ONE PAGE, THREE SYSTEMS', fs(3), fs(4.5), { size: 3, a });
}
function sUbuntu(P) {
  const a = win(P, at('ubuntu', 0), at('ubuntu', .25), at('package', 0), at('package', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .5, y = chh * .5;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(x - cw * .28, y - chh * .22, cw * .56, chh * .44); ctx.globalAlpha = 1;
  text('UBUNTU SOFTWARE CENTER', x, y - chh * .12, { size: 2.8, align: 'center', fill: PALE, a });
  text('apt-get install truecrypt', x, y, { size: 2.8, align: 'center', fill: GREY, a });
  const no = ramp(P, at('ubuntu', .3), at('ubuntu', .7));
  ctx.globalAlpha = a * no; ctx.strokeStyle = RED; ctx.lineWidth = 3.5; ctx.beginPath();
  ctx.moveTo(x - cw * .24, y + chh * .16); ctx.lineTo(x + cw * .24, y - chh * .18); ctx.stroke(); ctx.globalAlpha = 1;
  text('NOT IN THE REPOSITORIES', x, y + chh * .3, { size: 3, align: 'center', fill: RED, a: a * no });
  chip('GO TO THE WEBSITE YOURSELF', fs(3), fs(4.5), { size: 3, a });
}
function sPackage(P) {
  const a = win(P, at('package', 0), at('package', .25), at('uname', 0), at('uname', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const opts = [['CONSOLE', '32-BIT'], ['CONSOLE', '64-BIT'], ['STANDARD', '32-BIT'], ['STANDARD', '64-BIT']];
  opts.forEach((o, i) => {
    const t = ramp(P, at('package', .15 + i * .14), at('package', .32 + i * .14)); if (t <= 0) return;
    const x = cw * (.2 + i * .2), y = chh * .5;
    packageBox(x, y, fs(6), a * t, i >= 2 ? GLOW : GREY);
    text(o[0], x, y + fs(6.4), { size: 2.2, align: 'center', fill: PALE, a: a * t });
    text(o[1], x, y + fs(8.8), { size: 2.2, align: 'center', fill: GREY, a: a * t });
  });
  text('FOUR PACKAGES — PICK YOURS', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('LAPTOP? STANDARD, WITH AN INTERFACE', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('CONSOLE OR STANDARD?', fs(3), fs(4.5), { size: 3, a });
}
function sUname(P) {
  const a = win(P, at('uname', 0), at('uname', .25), at('extract', 0), at('extract', .25)); if (a <= 0) return;
  bg('#0d1420', DEEP);
  const t = terminal(cw * .5, chh * .48, cw * .66, a);
  text('$ uname -a', t.left + fs(3), t.top + fs(4.4), { size: 3, fill: GREEN, a });
  const out = ramp(P, at('uname', .3), at('uname', .6));
  text('Linux bigsy 2.6.32-30-generic …', t.left + fs(3), t.top + fs(8), { size: 2.4, fill: PALE, a: a * out });
  text('x86_64 GNU/Linux', t.left + fs(3), t.top + fs(11.4), { size: 2.8, fill: AMBER, a: a * out });
  const pick = ramp(P, at('uname', .6), at('uname', .9));
  text('→ STANDARD – 64-BIT (x64)', cw / 2, chh * .84, { size: 3, align: 'center', fill: GREEN, a: a * pick });
  text('i686 WOULD MEAN THE OTHER ONE', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: GREY, a });
  chip('ASK THE TERMINAL', fs(3), fs(4.5), { size: 3, a });
}
function sExtract(P) {
  const a = win(P, at('extract', 0), at('extract', .25), at('install', 0), at('install', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .52;
  packageBox(cw * .3, y, fs(9), a, GREY);
  text('DOWNLOADED (COMPRESSED)', cw * .3, y + fs(8.6), { size: 2.4, align: 'center', fill: GREY, a });
  const open = ramp(P, at('extract', .3), at('extract', .8));
  text('→', cw * .5, y + fs(1), { size: 5, align: 'center', fill: GLOW, a: a * open });
  text('EXTRACT HERE', cw * .5, y - fs(6), { size: 2.6, align: 'center', fill: GLOW, a: a * open });
  packageBox(cw * .7, y, fs(9), a * open, GLOW);
  lock(cw * .7, y - fs(.4), fs(1.6), DEEP, a * open);
  text('THE INSTALLER', cw * .7, y + fs(8.6), { size: 2.4, align: 'center', fill: PALE, a: a * open });
  chip('UNPACK IT FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sInstall(P) {
  const a = win(P, at('install', 0), at('install', .25), at('done', 0), at('done', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const steps = ['RUN', 'INSTALL TRUECRYPT', 'I ACCEPT…', 'PASSWORD'];
  steps.forEach((s, i) => {
    const t = ramp(P, at('install', .15 + i * .18), at('install', .35 + i * .18)); if (t <= 0) return;
    const x = cw * (.17 + i * .22), y = chh * .5;
    button(x, y, cw * .19, s, i === 3 ? AMBER : GLOW, a * t);
    if (i < 3) text('→', cw * (.28 + i * .22), y + fs(.8), { size: 3, align: 'center', fill: PALE, a: a * t });
  });
  text('“I ACCEPT AND AGREE TO BE BOUND”', cw / 2, chh * .3, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('(SOUNDS SERIOUS)', cw / 2, chh * .39, { size: 2.4, align: 'center', fill: GREY, a });
  chip('THEN OK, THEN YOUR PASSWORD', fs(3), fs(4.5), { size: 3, a });
}
function sDone(P) {
  const a = win(P, at('done', 0), at('done', .25), at('osx', 0), at('osx', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .46;
  ring(cx, cy, fs(6.5), GREEN, 3, a);
  check(cx, cy, fs(5), GREEN, a);
  text('INSTALLED', cx, cy + fs(10.6), { size: 3.6, align: 'center', fill: PALE, a });
  text('APPLICATIONS > ACCESSORIES', cx, chh * .78, { size: 2.8, align: 'center', fill: GREY, a });
  chip('BELIEVE IT OR NOT: DONE', fs(3), fs(4.5), { size: 3, a });
}
function sOsx(P) {
  const a = win(P, at('osx', 0), at('osx', .25), at('windows', 0), at('windows', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .34, y = chh * .5;
  diskIcon(x, y, fs(7), a, GLOW);
  text('.dmg', x, y + fs(10), { size: 3, align: 'center', fill: PALE, a });
  const keep = ramp(P, at('osx', .3), at('osx', .7));
  text('STANDARD INSTALLATION', cw * .7, chh * .38, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('KEEP FUSE — YOU NEED IT!', cw * .7, chh * .5, { size: 3, align: 'center', fill: AMBER, a: a * keep });
  text('THEN: APPLICATIONS FOLDER', cw * .7, chh * .62, { size: 2.6, align: 'center', fill: GREY, a: a * keep });
  chip('MAC OS X, THE SHORT ROUTE', fs(3), fs(4.5), { size: 3, a });
}
function diskIcon(x, y, r, a, col) {
  ring(x, y, r, col, 2.5, a); dot(x, y, r * .2, col, a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + r * .75, y - r * .55); ctx.stroke(); ctx.globalAlpha = 1;
}
function sWindows(P) {
  const a = win(P, at('windows', 0), at('windows', .25), at('options', 0), at('options', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .5, y = chh * .48;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(x - cw * .27, y - chh * .2, cw * .54, chh * .4); ctx.globalAlpha = 1;
  text('LICENCE AGREEMENT', x, y - chh * .1, { size: 3, align: 'center', fill: PALE, a });
  const acc = ramp(P, at('windows', .3), at('windows', .65));
  check(x - cw * .16, y + chh * .02, fs(2), GREEN, a * acc);
  text('I ACCEPT AND AGREE…', x + cw * .02, y + chh * .03, { size: 2.6, align: 'center', fill: GREY, a });
  button(x, y + chh * .13, cw * .2, 'ACCEPT → NEXT', GREEN, a * acc);
  chip('WINDOWS: DOUBLE-CLICK, AGREE', fs(3), fs(4.5), { size: 3, a });
}
function sOptions(P) {
  const a = win(P, at('options', 0), at('options', .25), at('finish', 0), at('finish', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const x = cw * .5, y = chh * .48;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(x - cw * .27, y - chh * .22, cw * .54, chh * .44); ctx.globalAlpha = 1;
  text('SETUP OPTIONS', x, y - chh * .13, { size: 3, align: 'center', fill: PALE, a });
  const rows = [['INSTALL FOR ALL USERS', false], ['FOLDER: DEFAULT (OR BROWSE)', true]];
  rows.forEach((r, i) => {
    const t = ramp(P, at('options', .25 + i * .2), at('options', .45 + i * .2)); if (t <= 0) return;
    const ry = y - chh * .02 + i * chh * .1;
    ctx.globalAlpha = a * t; ctx.strokeStyle = GREY; ctx.lineWidth = 2;
    ctx.strokeRect(x - cw * .22, ry - fs(1.2), fs(2.4), fs(2.4)); ctx.globalAlpha = 1;
    if (r[1]) check(x - cw * .22 + fs(1.2), ry, fs(1.4), GREEN, a * t);
    text(r[0], x - cw * .18, ry + fs(.9), { size: 2.4, fill: PALE, a: a * t });
  });
  const go = ramp(P, at('options', .6), at('options', .9));
  button(x, y + chh * .17, cw * .2, 'INSTALL', GREEN, a * go);
  chip('DEFAULTS ARE FINE', fs(3), fs(4.5), { size: 3, a });
}
function sFinish(P) {
  const a = ramp(P, at('finish', 0), at('finish', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .44;
  lock(cx, cy, fs(4.6), GREEN, a);
  ring(cx, cy, fs(8.4), GREEN, 2, a * .7);
  text('INSTALLATION SUCCESSFUL', cx, cy + fs(12), { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  button(cx, chh * .74, cw * .18, 'FINISH', GREEN, a);
  text('NEXT: USING TRUECRYPT →', cx, chh * .86, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('ALL DONE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sDownload(P); sUbuntu(P); sPackage(P); sUname(P); sExtract(P); sInstall(P); sDone(P); sOsx(P); sWindows(P); sOptions(P); sFinish(P); paperTop(.6); });
