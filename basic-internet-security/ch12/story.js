/* story.js — Basic Internet Security, chapter 12 "Installing On Mac Os X": one scene per step, drawn from P alone. */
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
function winBox(x, y, w, h, title, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = '#39434d'; ctx.fillRect(x - w / 2, y - h / 2, w, fs(2.2)); ctx.globalAlpha = 1;
  dot(x - w / 2 + fs(1.6), y - h / 2 + fs(1.1), fs(.55), RED, a);
  dot(x - w / 2 + fs(3.4), y - h / 2 + fs(1.1), fs(.55), AMBER, a);
  dot(x - w / 2 + fs(5.2), y - h / 2 + fs(1.1), fs(.55), GREEN, a);
  if (title) text(title, x + fs(2), y - h / 2 + fs(1.55), { size: 2.4, align: 'center', fill: PALE, a });
}
function fox(x, y, s, a) {
  dot(x, y, s, '#e07b39', a);
  ring(x, y, s * 1.25, '#e07b39', 2, a * .7);
  text('F', x, y + s * .42, { size: 4, align: 'center', fill: PALE, a });
}
function folder(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s, y - s * .35, s * 2, s * 1.3);
  ctx.fillRect(x - s, y - s * .7, s * .9, s * .4); ctx.globalAlpha = 1;
}
function button(x, y, w, label, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - fs(1.4), w, fs(2.8)); ctx.globalAlpha = 1;
  text(label, x, y + fs(.6), { size: 2.6, align: 'center', fill: DEEP, a });
}
function arrow(x1, y1, x2, y2, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  dot(x2, y2, fs(.7), col, a);
}

function sDownload(P) {
  const a = win(P, at('download', 0), at('download', .2), at('okclick', 0), at('okclick', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .5, cw * .62, chh * .52, 'MOZILLA.COM', a);
  const pulse = 1 + .08 * Math.sin(ramp(P, at('download', .1), at('download', .9)) * 12.56);
  button(cw * .5, chh * .5, cw * .34 * pulse, 'FIREFOX FREE DOWNLOAD', GREEN, a);
  text('THE BIG GREEN BUTTON', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('NO START? CLICK THE LINK ON THE PAGE', cw / 2, chh * .86, { size: 2.5, align: 'center', fill: GREY, a });
  chip('STEP 1 — DOWNLOAD', fs(3), fs(4.5), { size: 3, a });
}
function sOkclick(P) {
  const a = win(P, at('okclick', 0), at('okclick', .25), at('drag', 0), at('drag', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .44, cw * .5, chh * .4, 'DOWNLOAD', a);
  const done = ramp(P, at('okclick', .2), at('okclick', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#39434d'; ctx.fillRect(cw * .32, chh * .46, cw * .36, fs(1.6));
  ctx.fillStyle = GREEN; ctx.fillRect(cw * .32, chh * .46, cw * .36 * done, fs(1.6)); ctx.globalAlpha = 1;
  button(cw * .5, chh * .58, cw * .16, 'OK', GLOW, a);
  fox(cw * .5, chh * .8, fs(2.6), a * done);
  text('WHEN PROMPTED, CLICK OK', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE DISK IMAGE ARRIVES', fs(3), fs(4.5), { size: 3, a });
}
function sDrag(P) {
  const a = win(P, at('drag', 0), at('drag', .25), at('copy', 0), at('copy', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .52, cw * .66, chh * .5, 'FIREFOX', a);
  const t = ramp(P, at('drag', .2), at('drag', .85));
  const fx = cw * (.3 + .4 * t), fy = chh * (.52 - .06 * Math.sin(t * Math.PI));
  folder(cw * .7, chh * .52, fs(4), GLOW, a);
  text('APPLICATIONS', cw * .7, chh * .52 + fs(6.4), { size: 2.5, align: 'center', fill: GLOW, a });
  arrow(cw * .3, chh * .52, cw * .66, chh * .52, GREY, a * .7);
  fox(fx, fy, fs(3), a);
  text('DRAG IT ONTO APPLICATIONS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE WHOLE INSTALL GESTURE', fs(3), fs(4.5), { size: 3, a });
}
function sCopy(P) {
  const a = win(P, at('copy', 0), at('copy', .25), at('eject', 0), at('eject', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  folder(cw * .3, chh * .44, fs(4.5), GREY, a);
  text('DISK IMAGE', cw * .3, chh * .44 + fs(7), { size: 2.5, align: 'center', fill: GREY, a });
  folder(cw * .7, chh * .44, fs(4.5), GLOW, a);
  text('APPLICATIONS', cw * .7, chh * .44 + fs(7), { size: 2.5, align: 'center', fill: GLOW, a });
  const t = ramp(P, at('copy', .15), at('copy', .85));
  for (let i = 0; i < 5; i++) {
    const u = (t + i * .18) % 1;
    dot(cw * (.36 + .28 * u), chh * .44 - Math.sin(u * Math.PI) * fs(2.4), fs(.7), AMBER, a);
  }
  ctx.globalAlpha = a; ctx.fillStyle = '#39434d'; ctx.fillRect(cw * .32, chh * .7, cw * .36, fs(1.6));
  ctx.fillStyle = GREEN; ctx.fillRect(cw * .32, chh * .7, cw * .36 * t, fs(1.6)); ctx.globalAlpha = 1;
  text('COPYING THE PROGRAM FILES', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THEN CLOSE THE TWO WINDOWS', fs(3), fs(4.5), { size: 3, a });
}
function sEject(P) {
  const a = win(P, at('eject', 0), at('eject', .25), at('dock', 0), at('dock', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const t = ramp(P, at('eject', .2), at('eject', .85));
  const x = cw * (.5 + .34 * t), y = chh * (.5 - .18 * t);
  ring(x, y, fs(4.4), GREY, 2.5, a * (1 - .5 * t));
  dot(x, y, fs(1), GREY, a * (1 - .5 * t));
  text('FIREFOX DISK IMAGE', x, y + fs(7.4), { size: 2.5, align: 'center', fill: GREY, a: a * (1 - .4 * t) });
  fox(cw * .3, chh * .55, fs(3), a);
  text('STAYS IN APPLICATIONS', cw * .3, chh * .55 + fs(6), { size: 2.5, align: 'center', fill: GREEN, a });
  text('EJECT THE DELIVERY VAN', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('OR FINDER > FILE > EJECT FIREFOX', cw / 2, chh * .86, { size: 2.5, align: 'center', fill: GREY, a });
  chip('EJECT THE DISK IMAGE', fs(3), fs(4.5), { size: 3, a });
}
function sDock(P) {
  const a = win(P, at('dock', 0), at('dock', .25), at('launch', 0), at('launch', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  folder(cw * .3, chh * .38, fs(4.2), GLOW, a);
  text('APPLICATIONS', cw * .3, chh * .38 + fs(6.8), { size: 2.5, align: 'center', fill: GLOW, a });
  const t = ramp(P, at('dock', .2), at('dock', .85));
  const fx = cw * (.3 + .32 * t), fy = chh * (.38 + .42 * t);
  arrow(cw * .34, chh * .44, cw * .6, chh * .76, GREY, a * .7);
  // dock bar
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .18, chh * .8, cw * .64, fs(5)); ctx.globalAlpha = 1;
  [.26, .4, .74].forEach((p, i) => dot(cw * p, chh * .8 + fs(2.5), fs(1.5), [GREY, GLOW, AMBER][i], a * .8));
  fox(fx, fy, fs(2.6), a);
  text('DRAG THE ICON TO THE DOCK', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('A SHORTCUT WITHIN REACH', fs(3), fs(4.5), { size: 3, a });
}
function sLaunch(P) {
  const a = win(P, at('launch', 0), at('launch', .25), at('import', 0), at('import', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .18, chh * .8, cw * .64, fs(5)); ctx.globalAlpha = 1;
  const click = ramp(P, at('launch', .2), at('launch', .5));
  fox(cw * .62, chh * .8 + fs(2.5) - click * fs(1.2), fs(2.4), a);
  ring(cw * .62, chh * .8 + fs(2.5), fs(3 + 2 * click), GLOW, 2, a * (1 - click));
  const wiz = ramp(P, at('launch', .45), at('launch', .8));
  winBox(cw * .5, chh * .42, cw * .52, chh * .4, 'IMPORT WIZARD', a * wiz);
  text('CLICK EITHER ICON TO START', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('FIRST LAUNCH', fs(3), fs(4.5), { size: 3, a });
}
function sImport(P) {
  const a = win(P, at('import', 0), at('import', .25), at('welcome', 0), at('welcome', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .48, cw * .58, chh * .46, 'IMPORT WIZARD', a);
  text('FROM SAFARI:', cw * .5, chh * .4, { size: 2.6, align: 'center', fill: GREY, a });
  ['BOOKMARKS', 'PASSWORDS', 'OTHER DATA'].forEach((s, i) => {
    const t = ramp(P, at('import', .2 + i * .15), at('import', .4 + i * .15)); if (t <= 0) return;
    text('✓ ' + s, cw * .5, chh * (.47 + i * .07), { size: 2.6, align: 'center', fill: GREEN, a: a * t });
  });
  button(cw * .4, chh * .68, cw * .2, 'CONTINUE', GREEN, a);
  button(cw * .62, chh * .68, cw * .16, 'CANCEL', GREY, a);
  text('IMPORT, OR START CLEAN', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('YOUR OLD BROWSER, CARRIED OVER', fs(3), fs(4.5), { size: 3, a });
}
function sWelcome(P) {
  const a = ramp(P, at('welcome', 0), at('welcome', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .5, cw * .64, chh * .54, 'WELCOME TO FIREFOX', a);
  fox(cw * .5, chh * .42, fs(3.4), a);
  ['GETTING STARTED', 'VISIT SUPPORT', 'CUSTOMIZE NOW'].forEach((s, i) => {
    const t = ramp(P, at('welcome', .2 + i * .14), at('welcome', .4 + i * .14)); if (t <= 0) return;
    button(cw * (.3 + i * .2), chh * .6, cw * .18, s, [GLOW, GLOW, AMBER][i], a * t);
  });
  text('KNOW YOUR RIGHTS — MOZILLA PUBLIC LICENSE', cw / 2, chh * .74, { size: 2.5, align: 'center', fill: GREY, a });
  text('READY TO USE FIREFOX', cw / 2, chh * .88, { size: 3.2, align: 'center', fill: GREEN, a });
  chip('CLOSE THE TAB: START PAGE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sDownload(P); sOkclick(P); sDrag(P); sCopy(P); sEject(P); sDock(P); sLaunch(P); sImport(P); sWelcome(P); paperTop(.6); });
