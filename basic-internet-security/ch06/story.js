/* story.js — Basic Internet Security, chapter 6 "Software on USB or CD": one scene per step, drawn from P alone. */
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
function laptop(x, y, w, col, a, screen) {
  const h = w * .64;
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = screen || GLOW; ctx.fillRect(x - w * .44, y - h * .4, w * .88, h * .8);
  ctx.fillStyle = col; ctx.fillRect(x - w * .6, y + h / 2, w * 1.2, h * .14); ctx.globalAlpha = 1;
}
function usbStick(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(x - s * .5, y - s, s, s * 2);
  ctx.fillStyle = col; ctx.fillRect(x - s * .35, y - s * 1.6, s * .7, s * .6); ctx.globalAlpha = 1;
}
function cdDisc(x, y, r, col, a) {
  ring(x, y, r, col, 2.5, a);
  ring(x, y, r * .35, col, 2, a * .8);
  dot(x, y, r * .12, col, a);
}

function sCarry(P) {
  const a = win(P, at('carry', 0), at('carry', .2), at('untrusted', 0), at('untrusted', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  usbStick(cw * .34, chh * .46, fs(3.2), GREEN, a);
  text('USB', cw * .34, chh * .66, { size: 2.8, align: 'center', fill: GREEN, a });
  cdDisc(cw * .68, chh * .44, fs(5.4), GLOW, a);
  text('CD', cw * .68, chh * .66, { size: 2.8, align: 'center', fill: GLOW, a });
  ['SETTINGS', 'EXTENSIONS', 'BOOKMARKS'].forEach((s, i) => {
    const t = ramp(P, at('carry', .3 + i * .14), at('carry', .5 + i * .14)); if (t <= 0) return;
    dot(cw * (.24 + i * .26), chh * .82, fs(.9), AMBER, a * t);
    text(s, cw * (.24 + i * .26), chh * .9, { size: 2.2, align: 'center', fill: AMBER, a: a * t });
  });
  text('TAKE YOUR APPS WITH YOU', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  chip('APPS ON A USB OR CD', fs(3), fs(4.5), { size: 3, a });
}
function sUntrusted(P) {
  const a = win(P, at('untrusted', 0), at('untrusted', .25), at('prepare', 0), at('prepare', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  laptop(cw * .44, chh * .46, fs(13), '#2c3a44', a, '#39424d');
  text('UNTRUSTED', cw * .44, chh * .46, { size: 2.8, align: 'center', fill: RED, a });
  const plug = ramp(P, at('untrusted', .3), at('untrusted', .7));
  usbStick(cw * (.8 - .14 * plug), chh * .5, fs(2.4), GREEN, a);
  const traces = 1 - ramp(P, at('untrusted', .45), at('untrusted', .85));
  [.36, .44, .52].forEach((x, i) => dot(cw * x, chh * .74, fs(.8), RED, a * traces * (1 - i * .25)));
  text('TRACES STAY ON THE STICK', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: GREEN, a });
  text('CAFÉS ARE ALMOST ALWAYS WINDOWS', cw / 2, chh * .9, { size: 2.4, align: 'center', fill: GREY, a });
  chip('MADE FOR UNTRUSTED COMPUTERS', fs(3), fs(4.5), { size: 3, a });
}
function sPrepare(P) {
  const a = win(P, at('prepare', 0), at('prepare', .25), at('choices', 0), at('choices', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(cw * .16, chh * .22, cw * .4, chh * .5); ctx.globalAlpha = 1;
  text('HOME / OFFICE', cw * .36, chh * .32, { size: 2.6, align: 'center', fill: GREEN, a });
  laptop(cw * .36, chh * .52, fs(10), '#2c3a44', a, GREEN);
  // firewall bricks
  for (let i = 0; i < 4; i++) {
    ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .62, chh * (.3 + i * .1), cw * .12, chh * .07); ctx.globalAlpha = 1;
  }
  text('FIREWALL', cw * .68, chh * .24, { size: 2.4, align: 'center', fill: GLOW, a });
  dot(cw * .86, chh * .42, fs(1.2), RED, a * .6);
  text('NO VIRUSES', cw * .68, chh * .78, { size: 2.6, align: 'center', fill: GREEN, a });
  const dl = ramp(P, at('prepare', .35), at('prepare', .85));
  ctx.globalAlpha = a * dl; ctx.strokeStyle = GLOW; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .86, chh * .3); ctx.lineTo(cw * .86, chh * .58);
  ctx.moveTo(cw * .82, chh * .52); ctx.lineTo(cw * .86, chh * .6); ctx.lineTo(cw * .9, chh * .52); ctx.stroke(); ctx.globalAlpha = 1;
  chip('PREPARE IT SOMEWHERE SAFE', fs(3), fs(4.5), { size: 3, a });
}
function sChoices(P) {
  const a = win(P, at('choices', 0), at('choices', .25), at('needs', 0), at('needs', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const doors = [['FIREFOX ALONE', 'ANY PLATFORM', GLOW], ['FULL SUITE', 'MAIL · CHAT · FTP', GREEN], ['WHOLE OS', 'BOOT FROM IT', AMBER]];
  doors.forEach((d, i) => {
    const t = ramp(P, at('choices', .15 + i * .15), at('choices', .35 + i * .15)); if (t <= 0) return;
    const x = cw * (.2 + i * .3);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - cw * .11, chh * .28, cw * .22, chh * .44); ctx.globalAlpha = 1;
    dot(x + cw * .07, chh * .5, fs(.7), d[2], a * t);
    text(d[0], x, chh * .8, { size: 2.4, align: 'center', fill: d[2], a: a * t });
    text(d[1], x, chh * .87, { size: 2, align: 'center', fill: GREY, a: a * t });
  });
  text('THREE WAYS TO CARRY IT', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ONE APP, A SUITE, OR A SYSTEM', fs(3), fs(4.5), { size: 3, a });
}
function sNeeds(P) {
  const a = win(P, at('needs', 0), at('needs', .25), at('suite', 0), at('suite', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const items = [['CLEAN WINDOWS PC', GLOW], ['DRIVE ≥ 1 GB', GREEN], ['INTERNET CONNECTION', AMBER]];
  items.forEach((it, i) => {
    const t = ramp(P, at('needs', .15 + i * .16), at('needs', .35 + i * .16)); if (t <= 0) return;
    const y = chh * (.34 + i * .15);
    ctx.globalAlpha = a * t; ctx.fillStyle = it[1]; ctx.fillRect(cw * .18, y - fs(1.6), fs(2.2), fs(2.2)); ctx.globalAlpha = 1;
    text(it[0], cw * .26, y + fs(.9), { size: 3, fill: PALE, a: a * t });
  });
  usbStick(cw * .82, chh * .5, fs(3), GREEN, a);
  text('DOWNLOADS: 2–137 MB', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('WHAT YOU WILL NEED', fs(3), fs(4.5), { size: 3, a });
}
function sSuite(P) {
  const a = win(P, at('suite', 0), at('suite', .25), at('download', 0), at('download', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .14, chh * .2, cw * .72, chh * .56); ctx.globalAlpha = 1;
  text('portableapps.com/download', cw * .5, chh * .3, { size: 2.5, align: 'center', fill: GLOW, a });
  const cols = [['BASE', GREY], ['SUITE LIGHT', GREEN], ['FULL', GREY]];
  cols.forEach((c, i) => {
    const x = cw * (.28 + i * .22);
    const hot = i === 1 ? ramp(P, at('suite', .35), at('suite', .7)) : 0;
    ctx.globalAlpha = a; ctx.fillStyle = i === 1 ? '#22392b' : '#39424d'; ctx.fillRect(x - cw * .09, chh * .4, cw * .18, chh * .28); ctx.globalAlpha = 1;
    text(c[0], x, chh * .52, { size: 2.3, align: 'center', fill: c[1], a });
    if (i === 1) { text('52 MB', x, chh * .6, { size: 2.4, align: 'center', fill: GREEN, a: a * hot }); text('v1.6.1', x, chh * .66, { size: 2, align: 'center', fill: GREY, a: a * hot }); }
  });
  text('COMPARE THE COLUMNS', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('THE MANUAL USES SUITE LIGHT', fs(3), fs(4.5), { size: 3, a });
}
function sDownload(P) {
  const a = win(P, at('download', 0), at('download', .25), at('install', 0), at('install', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const steps = [['1 · SAVE', 'NOT RUN'], ['2 · INSERT USB', ''], ['3 · DOUBLE-CLICK', ''], ['4 · RUN', '']];
  steps.forEach((s, i) => {
    const t = ramp(P, at('download', .12 + i * .16), at('download', .32 + i * .16)); if (t <= 0) return;
    const x = cw * (.17 + i * .22);
    ring(x, chh * .44, fs(3.6), i === 0 ? GREEN : GLOW, 2.5, a * t);
    text(String(i + 1), x, chh * .5, { size: 4, align: 'center', fill: PALE, a: a * t });
    text(s[0].slice(4), x, chh * .62, { size: 2.2, align: 'center', fill: GREY, a: a * t });
    if (s[1]) text(s[1], x, chh * .69, { size: 2, align: 'center', fill: GREEN, a: a * t });
    if (i > 0) link(x - cw * .22 + fs(4), chh * .44, x - fs(4), chh * .44, GREY, a * t * .6);
  });
  usbStick(cw * .5, chh * .82, fs(2), GREEN, a);
  text('SAVE FIRST, RUN SECOND', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('DOWNLOAD, SAVE, THEN OPEN', fs(3), fs(4.5), { size: 3, a });
}
function sInstall(P) {
  const a = win(P, at('install', 0), at('install', .25), at('test', 0), at('test', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .2, chh * .3, cw * .6, chh * .4); ctx.globalAlpha = 1;
  text('E:', cw * .28, chh * .44, { size: 3.6, fill: PALE, a });
  const fill = ramp(P, at('install', .3), at('install', .85));
  ctx.globalAlpha = a; ctx.fillStyle = GREEN; ctx.fillRect(cw * .24, chh * .56, cw * .52 * fill, chh * .07); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.strokeRect(cw * .24, chh * .56, cw * .52, chh * .07); ctx.globalAlpha = 1;
  text('INSTALLING…', cw * .5, chh * .5, { size: 2.6, align: 'center', fill: GREY, a });
  text('CLEAN + FORMATTED', cw / 2, chh * .18, { size: 3, align: 'center', fill: GREEN, a });
  text('FIRST LEVEL — NOT IN A FOLDER', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('INSTALL AT THE FIRST LEVEL', fs(3), fs(4.5), { size: 3, a });
}
function sTest(P) {
  const a = win(P, at('test', 0), at('test', .25), at('customize', 0), at('customize', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  laptop(cw * .3, chh * .48, fs(11), '#2c3a44', a);
  text('PC 1', cw * .3, chh * .68, { size: 2.4, align: 'center', fill: GREY, a });
  laptop(cw * .72, chh * .48, fs(11), '#2c3a44', a);
  text('PC 2', cw * .72, chh * .68, { size: 2.4, align: 'center', fill: GREY, a });
  const travel = ramp(P, at('test', .3), at('test', .8));
  usbStick(cw * (.3 + .42 * travel), chh * .82, fs(2), GREEN, a);
  const ok = ramp(P, at('test', .65), at('test', .9));
  text('✓ IT WORKS', cw * .72, chh * .3, { size: 3, align: 'center', fill: GREEN, a: a * ok });
  text('TEST BEFORE YOU TRAVEL', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('PROVE IT ON ANOTHER COMPUTER', fs(3), fs(4.5), { size: 3, a });
}
function sCustomize(P) {
  const a = win(P, at('customize', 0), at('customize', .25), at('caveats', 0), at('caveats', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  usbStick(cw * .5, chh * .44, fs(3.4), GREEN, a);
  const apps = [['FIREFOX', .24, GLOW], ['THUNDERBIRD', .76, AMBER]];
  apps.forEach((ap, i) => {
    const t = ramp(P, at('customize', .25 + i * .2), at('customize', .45 + i * .2)); if (t <= 0) return;
    const x = cw * ap[1];
    ctx.globalAlpha = a * t; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - cw * .12, chh * .3, cw * .24, chh * .28); ctx.globalAlpha = 1;
    text(ap[0], x, chh * .46, { size: 2.4, align: 'center', fill: ap[2], a: a * t });
    link(x, chh * .58, cw * .5, chh * .5, ap[2], a * t * .6, true);
  });
  const ext = ramp(P, at('customize', .55), at('customize', .85));
  text('+ EXTENSIONS, UP FRONT', cw / 2, chh * .78, { size: 2.8, align: 'center', fill: GREEN, a: a * ext });
  text('PREFERENCES TRAVEL TOO', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('CUSTOMISE IT LIKE ANY PROGRAM', fs(3), fs(4.5), { size: 3, a });
}
function sCaveats(P) {
  const a = ramp(P, at('caveats', 0), at('caveats', .3)); if (a <= 0) return;
  bg('#160f14', DEEP);
  usbStick(cw * .3, chh * .46, fs(3), GREEN, a);
  lock(cw * .3, chh * .46, fs(1.4), GREEN, a);
  text('FEWER TRACES', cw * .3, chh * .66, { size: 2.5, align: 'center', fill: GREEN, a });
  const keys = 'ASDFGH';
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('caveats', .2 + i * .08), at('caveats', .35 + i * .08)); if (t <= 0) continue;
    const x = cw * (.56 + i * .06), y = chh * .44;
    ctx.globalAlpha = a; ctx.fillStyle = t > .6 ? RED : '#39424d'; ctx.fillRect(x, y, cw * .05, chh * .09); ctx.globalAlpha = 1;
    text(keys[i], x + cw * .025, y + chh * .06, { size: 2, align: 'center', fill: PALE, a });
  }
  text('KEYLOGGER STILL WATCHES', cw * .72, chh * .66, { size: 2.4, align: 'center', fill: RED, a });
  text('IT DOES NOT MAKE IT TRUSTWORTHY', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('PORTABLE ≠ PROTECTED FROM EVERYTHING', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sCarry(P); sUntrusted(P); sPrepare(P); sChoices(P); sNeeds(P); sSuite(P);
  sDownload(P); sInstall(P); sTest(P); sCustomize(P); sCaveats(P);
  paperTop(.6);
});
