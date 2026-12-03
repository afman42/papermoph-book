/* story.js — Basic Internet Security, chapter 11 "Installing Firefox On Ubuntu": one scene per step, drawn from P alone. */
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
function browserWin(x, y, w, h, title, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - h / 2, w, fs(3.2)); ctx.globalAlpha = 1;
  text(title, x, y - h / 2 + fs(2.3), { size: 2.4, align: 'center', fill: DEEP, a });
  dot(x - w / 2 + fs(1.6), y - h / 2 + fs(1.6), fs(.5), DEEP, a);
  dot(x - w / 2 + fs(3.2), y - h / 2 + fs(1.6), fs(.5), DEEP, a);
}
function firefoxMark(x, y, r, a) {
  dot(x, y, r, AMBER, a);
  ring(x, y, r * 1.35, AMBER, 2, a * .7);
  dot(x, y, r * .45, GLOW, a);
}
function tag(x, y, label, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - fs(5.5), y - fs(2), fs(11), fs(4)); ctx.globalAlpha = 1;
  text(label, x, y + fs(1.2), { size: 2.5, align: 'center', fill: DEEP, a });
}

function sAlready(P) {
  const a = win(P, at('already', 0), at('already', .2), at('menu', 0), at('menu', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  browserWin(cw * .5, chh * .5, cw * .56, chh * .46, 'UBUNTU', '#39434d', a);
  firefoxMark(cw * .5, chh * .5, fs(4.5), a);
  text('FIREFOX', cw * .5, chh * .5 + fs(9), { size: 2.8, align: 'center', fill: AMBER, a });
  text('ALREADY INSTALLED', cw / 2, chh * .18, { size: 3.3, align: 'center', fill: GREEN, a });
  text('PART OF THE NORMAL INSTALLATION', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: GREY, a });
  chip('NOTHING TO DOWNLOAD', fs(3), fs(4.5), { size: 3, a });
}
function sMenu(P) {
  const a = win(P, at('menu', 0), at('menu', .25), at('welcome', 0), at('welcome', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const path = ['APPLICATIONS', 'INTERNET', 'FIREFOX WEB BROWSER'];
  path.forEach((s, i) => {
    const t = ramp(P, at('menu', .15 + i * .18), at('menu', .35 + i * .18)); if (t <= 0) return;
    const y = chh * (.34 + i * .16), w = cw * (.34 + i * .08);
    ctx.globalAlpha = a * t; ctx.fillStyle = i === 2 ? '#3a2f1c' : '#232d36'; ctx.fillRect(cw * .5 - w / 2, y - fs(2.6), w, fs(5.2)); ctx.globalAlpha = 1;
    text(s, cw * .5, y + fs(1.1), { size: 2.6, align: 'center', fill: i === 2 ? AMBER : PALE, a: a * t });
    if (i < 2) text('↓', cw * .5, y + fs(5.6), { size: 3, align: 'center', fill: GREY, a: a * t });
  });
  text('THREE CLICKS FROM THE MENU', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('ACCESSING IT IS EASY', fs(3), fs(4.5), { size: 3, a });
}
function sWelcome(P) {
  const a = win(P, at('welcome', 0), at('welcome', .25), at('newer', 0), at('newer', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const open = ramp(P, at('welcome', .15), at('welcome', .6));
  browserWin(cw * .5, chh * .5, cw * (.3 + .3 * open), chh * (.28 + .2 * open), 'FIREFOX WEB BROWSER', AMBER, a);
  firefoxMark(cw * .5, chh * .48, fs(3.6), a * open);
  text('WELCOME', cw * .5, chh * .48 + fs(7.5), { size: 3, align: 'center', fill: '#e8e2d0', a: a * open });
  text('THAT IS THE WHOLE INSTALLATION', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('FIREFOX STARTS', fs(3), fs(4.5), { size: 3, a });
}
function sNewer(P) {
  const a = win(P, at('newer', 0), at('newer', .25), at('wiki', 0), at('wiki', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  browserWin(cw * .32, chh * .5, cw * .34, chh * .36, 'INCLUDED VERSION', GREY, a);
  firefoxMark(cw * .32, chh * .52, fs(3), a * .7);
  const up = ramp(P, at('newer', .3), at('newer', .8));
  text('→', cw * .5, chh * .52, { size: 5, align: 'center', fill: AMBER, a: a * up });
  browserWin(cw * .7, chh * .5, cw * .34, chh * .36, 'NEWER VERSION', AMBER, a * up);
  firefoxMark(cw * .7, chh * .52, fs(3.4), a * up);
  text('WANT A DIFFERENT VERSION?', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('REPLACING THE ONE THAT CAME WITH UBUNTU', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE ONE CASE WITH MORE WORK', fs(3), fs(4.5), { size: 3, a });
}
function sWiki(P) {
  const a = win(P, at('wiki', 0), at('wiki', .25), at('beta', 0), at('beta', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  browserWin(cw * .5, chh * .5, cw * .6, chh * .48, 'UBUNTU WIKI', GLOW, a);
  const lines = ['FirefoxNewVersion', 'A DETAILED GUIDE', 'STEP BY STEP', 'REPLACING YOUR VERSION'];
  lines.forEach((s, i) => {
    const t = ramp(P, at('wiki', .2 + i * .13), at('wiki', .35 + i * .13)); if (t <= 0) return;
    text(s, cw * .5, chh * (.4 + i * .08), { size: i === 0 ? 3 : 2.5, align: 'center', fill: i === 0 ? GLOW : GREY, a: a * t });
  });
  text('help.ubuntu.com/community/FirefoxNewVersion', cw / 2, chh * .84, { size: 2.4, align: 'center', fill: PALE, a });
  chip('THE BOOK POINTS TO THE WIKI', fs(3), fs(4.5), { size: 3, a });
}
function sBeta(P) {
  const a = win(P, at('beta', 0), at('beta', .25), at('otherlinux', 0), at('otherlinux', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  browserWin(cw * .5, chh * .56, cw * .5, chh * .38, 'FIREFOX', AMBER, a);
  firefoxMark(cw * .5, chh * .58, fs(3.2), a);
  const t1 = ramp(P, at('beta', .2), at('beta', .5)), t2 = ramp(P, at('beta', .45), at('beta', .75));
  tag(cw * .32, chh * .28, 'BETA', GLOW, a * t1);
  tag(cw * .68, chh * .28, 'NEW STABLE', GREEN, a * t2);
  text('UPGRADE TO THE LATEST', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('IN PLACE OF YOUR EXISTING VERSION', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('BETA OR STABLE — YOUR PICK', fs(3), fs(4.5), { size: 3, a });
}
function sOtherlinux(P) {
  const a = win(P, at('otherlinux', 0), at('otherlinux', .25), at('ready', 0), at('ready', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const distros = ['UBUNTU', 'OTHER GNU/LINUX', 'MORE GNU/LINUX'];
  distros.forEach((s, i) => {
    const t = ramp(P, at('otherlinux', .15 + i * .18), at('otherlinux', .35 + i * .18)); if (t <= 0) return;
    const x = cw * (.22 + i * .28), y = chh * .52;
    browserWin(x, y, cw * .24, chh * .3, s, i === 0 ? AMBER : '#39434d', a * t);
    firefoxMark(x, y + fs(1), fs(2.4), a * t);
  });
  text('ONE BROWSER, MANY DISTRIBUTIONS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('THE SAME GUIDE APPLIES', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: GREY, a });
  chip('BEYOND UBUNTU TOO', fs(3), fs(4.5), { size: 3, a });
}
function sReady(P) {
  const a = ramp(P, at('ready', 0), at('ready', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  browserWin(cw * .5, chh * .48, cw * .52, chh * .42, 'FIREFOX WEB BROWSER', AMBER, a);
  firefoxMark(cw * .5, chh * .5, fs(4), a);
  const next = ['MAC OS X', 'WINDOWS', 'PROTECT PASSWORDS'];
  next.forEach((s, i) => {
    const t = ramp(P, at('ready', .3 + i * .15), at('ready', .5 + i * .15)); if (t <= 0) return;
    text(s, cw * (.24 + i * .26), chh * .8, { size: 2.4, align: 'center', fill: GLOW, a: a * t });
  });
  text('READY TO BE SECURED', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: GREEN, a });
  text('NEXT: MAC OS X AND WINDOWS', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GREY, a });
  chip('FROM A TRUSTED SOURCE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sAlready(P); sMenu(P); sWelcome(P); sNewer(P); sWiki(P); sBeta(P); sOtherlinux(P); sReady(P); paperTop(.6); });
