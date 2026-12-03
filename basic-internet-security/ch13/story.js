/* story.js — Basic Internet Security, chapter 13 "Installing Firefox On Windows": one scene per step, drawn from P alone. */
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
function button(x, y, w, label, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - fs(1.4), w, fs(2.8)); ctx.globalAlpha = 1;
  text(label, x, y + fs(.6), { size: 2.6, align: 'center', fill: DEEP, a });
}
function check(x, y, on, label, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2;
  ctx.strokeRect(x - fs(1.1), y - fs(1.1), fs(2.2), fs(2.2));
  if (on) { ctx.strokeStyle = GREEN; ctx.beginPath(); ctx.moveTo(x - fs(.8), y); ctx.lineTo(x - fs(.2), y + fs(.7)); ctx.lineTo(x + fs(.9), y - fs(.8)); ctx.stroke(); }
  ctx.globalAlpha = 1;
  text(label, x + fs(2), y + fs(.6), { size: 2.5, align: 'left', fill: PALE, a });
}
function shield(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(x, y - s); ctx.lineTo(x + s * .8, y - s * .5); ctx.lineTo(x + s * .8, y + s * .3);
  ctx.quadraticCurveTo(x + s * .8, y + s * .9, x, y + s); ctx.quadraticCurveTo(x - s * .8, y + s * .9, x - s * .8, y + s * .3);
  ctx.lineTo(x - s * .8, y - s * .5); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
}

function sRequire(P) {
  const a = win(P, at('require', 0), at('require', .2), at('download', 0), at('download', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .5, cw * .58, chh * .46, 'SYSTEM REQUIREMENTS', a);
  const t1 = ramp(P, at('require', .2), at('require', .45));
  const t2 = ramp(P, at('require', .4), at('require', .65));
  check(cw * .3, chh * .42, t1 > .5, '233 MHZ PROCESSOR OR MORE', a * t1);
  check(cw * .3, chh * .52, t2 > .5, 'WINDOWS 2000 OR LATER', a * t2);
  text('A MODEST MACHINE IS ENOUGH', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('BEFORE YOU BEGIN', fs(3), fs(4.5), { size: 3, a });
}
function sDownload(P) {
  const a = win(P, at('download', 0), at('download', .25), at('setup', 0), at('setup', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .48, cw * .62, chh * .5, 'MOZILLA.COM/FIREFOX', a);
  const scan = ramp(P, at('download', .15), at('download', .6));
  text('DETECTING: OS + LANGUAGE', cw * .5, chh * .4, { size: 2.6, align: 'center', fill: GLOW, a: a * scan });
  ctx.globalAlpha = a * scan; ctx.fillStyle = '#39434d'; ctx.fillRect(cw * .33, chh * .45, cw * .34, fs(1.4));
  ctx.fillStyle = GLOW; ctx.fillRect(cw * .33, chh * .45, cw * .34 * scan, fs(1.4)); ctx.globalAlpha = 1;
  button(cw * .5, chh * .56, cw * .3, 'DOWNLOAD', GREEN, a);
  text('OTHER SYSTEMS AND LANGUAGES', cw * .5, chh * .66, { size: 2.5, align: 'center', fill: GREY, a });
  text('THE PAGE RECOMMENDS YOUR EDITION', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ANY BROWSER WILL DO', fs(3), fs(4.5), { size: 3, a });
}
function sSetup(P) {
  const a = win(P, at('setup', 0), at('setup', .25), at('uac', 0), at('uac', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  // setup file icon
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .44, chh * .3, cw * .12, chh * .2); ctx.globalAlpha = 1;
  fox(cw * .5, chh * .4, fs(2.2), a);
  text('SETUP.EXE', cw * .5, chh * .56, { size: 2.6, align: 'center', fill: PALE, a });
  const clicks = ramp(P, at('setup', .3), at('setup', .8));
  ring(cw * .5, chh * .4, fs(3.4 + 1.6 * clicks), GLOW, 2, a * (1 - clicks * .6));
  text('CLOSE OTHER PROGRAMS FIRST', cw / 2, chh * .68, { size: 2.6, align: 'center', fill: AMBER, a });
  text('DOUBLE-CLICK TO START THE WIZARD', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE SETUP FILE', fs(3), fs(4.5), { size: 3, a });
}
function sUac(P) {
  const a = win(P, at('uac', 0), at('uac', .25), at('setuptype', 0), at('setuptype', .25)); if (a <= 0) return;
  bg('#181206', DEEP);
  winBox(cw * .5, chh * .48, cw * .56, chh * .44, 'USER ACCOUNT CONTROL', a);
  shield(cw * .36, chh * .46, fs(3.6), AMBER, a);
  text('ALLOW FIREFOX TO MAKE', cw * .58, chh * .42, { size: 2.5, align: 'center', fill: PALE, a });
  text('CHANGES TO THIS COMPUTER?', cw * .58, chh * .48, { size: 2.5, align: 'center', fill: PALE, a });
  button(cw * .42, chh * .6, cw * .18, 'CONTINUE', GREEN, a);
  button(cw * .63, chh * .6, cw * .14, 'YES', GLOW, a);
  text('VISTA SAYS CONTINUE · 7 SAYS YES', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE PERMISSION PROMPT', fs(3), fs(4.5), { size: 3, a });
}
function sSetuptype(P) {
  const a = win(P, at('setuptype', 0), at('setuptype', .25), at('default', 0), at('default', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .5, cw * .58, chh * .48, 'FIREFOX SETUP', a);
  fox(cw * .34, chh * .46, fs(2.6), a);
  text('WELCOME', cw * .58, chh * .38, { size: 3, align: 'center', fill: PALE, a });
  const std = ramp(P, at('setuptype', .25), at('setuptype', .6));
  dot(cw * .5, chh * .48, fs(1), GREEN, a * std);
  ring(cw * .5, chh * .48, fs(1.6), GREEN, 2, a);
  text('STANDARD (DEFAULT)', cw * .53, chh * .48 + fs(.6), { size: 2.6, align: 'left', fill: GREEN, a });
  ring(cw * .5, chh * .56, fs(1.6), GREY, 2, a);
  text('CUSTOM — EXPERIENCED USERS', cw * .53, chh * .56 + fs(.6), { size: 2.6, align: 'left', fill: GREY, a });
  button(cw * .62, chh * .66, cw * .16, 'NEXT >', GLOW, a);
  text('STANDARD IS THE SAFE DEFAULT', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE WIZARD BEGINS', fs(3), fs(4.5), { size: 3, a });
}
function sDefault(P) {
  const a = win(P, at('default', 0), at('default', .25), at('import', 0), at('import', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .48, cw * .6, chh * .42, 'DEFAULT BROWSER', a);
  const uncheck = ramp(P, at('default', .4), at('default', .7));
  check(cw * .28, chh * .46, uncheck < .5, 'USE FIREFOX AS MY DEFAULT WEB BROWSER', a);
  text(uncheck >= .5 ? 'CLEARED — YOUR OLD BROWSER STAYS DEFAULT' : 'CHECKED BY DEFAULT', cw * .5, chh * .56, { size: 2.5, align: 'center', fill: uncheck >= .5 ? AMBER : GREEN, a });
  button(cw * .62, chh * .64, cw * .16, 'NEXT >', GLOW, a);
  text('YOUR CHOICE, NOT THE WIZARD\'S', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('DEFAULT BROWSER?', fs(3), fs(4.5), { size: 3, a });
}
function sImport(P) {
  const a = win(P, at('import', 0), at('import', .25), at('finish', 0), at('finish', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .48, cw * .58, chh * .46, 'IMPORT SETTINGS', a);
  const t = ramp(P, at('import', .2), at('import', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .28, chh * .38, cw * .16, chh * .14); ctx.globalAlpha = 1;
  text('OLD BROWSER', cw * .36, chh * .6, { size: 2.4, align: 'center', fill: GREY, a });
  fox(cw * .64, chh * .45, fs(2.6), a);
  text('FIREFOX', cw * .64, chh * .6, { size: 2.4, align: 'center', fill: '#e07b39', a });
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(cw * .45, chh * .45); ctx.lineTo(cw * (.45 + .13 * t), chh * .45); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  ['BOOKMARKS', 'SETTINGS'].forEach((s, i) => {
    const u = ramp(P, at('import', .3 + i * .2), at('import', .5 + i * .2)); if (u <= 0) return;
    text('✓ ' + s, cw * .5, chh * (.66 + i * .06), { size: 2.5, align: 'center', fill: GREEN, a: a * u });
  });
  text('BRING YOUR OLD SETTINGS ALONG', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('IMPORT FROM YOUR CURRENT BROWSER', fs(3), fs(4.5), { size: 3, a });
}
function sFinish(P) {
  const a = win(P, at('finish', 0), at('finish', .25), at('trouble', 0), at('trouble', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .48, cw * .56, chh * .44, 'COMPLETING SETUP', a);
  const t = ramp(P, at('finish', .2), at('finish', .7));
  ctx.globalAlpha = a; ctx.fillStyle = '#39434d'; ctx.fillRect(cw * .33, chh * .42, cw * .34, fs(1.6));
  ctx.fillStyle = GREEN; ctx.fillRect(cw * .33, chh * .42, cw * .34 * t, fs(1.6)); ctx.globalAlpha = 1;
  check(cw * .34, chh * .52, true, 'LAUNCH FIREFOX NOW', a);
  button(cw * .5, chh * .62, cw * .18, 'FINISH', GREEN, a);
  fox(cw * .5, chh * .8, fs(2.4), a * t);
  text('INSTALLED — FINISH CLOSES THE WIZARD', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('DONE, AND LAUNCHED', fs(3), fs(4.5), { size: 3, a });
}
function sTrouble(P) {
  const a = ramp(P, at('trouble', 0), at('trouble', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  shield(cw * .3, chh * .44, fs(4), AMBER, a);
  text('UAC AGAIN?', cw * .3, chh * .44 + fs(6.4), { size: 2.6, align: 'center', fill: AMBER, a });
  text('CONTINUE · ALLOW · ACCEPT', cw * .3, chh * .44 + fs(9), { size: 2.4, align: 'center', fill: GREY, a });
  winBox(cw * .7, chh * .44, cw * .36, chh * .34, 'SUPPORT', a);
  text('FIREFOX WILL', cw * .7, chh * .42, { size: 2.6, align: 'center', fill: PALE, a });
  text('NOT START', cw * .7, chh * .48, { size: 2.6, align: 'center', fill: PALE, a });
  text('SUPPORT.MOZILLA.COM', cw * .7, chh * .44 + fs(6.4), { size: 2.4, align: 'center', fill: GLOW, a });
  text('WHEN IT WILL NOT START', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('THE MANUAL POINTS TO THE SUPPORT PAGE', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('TROUBLESHOOTING', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sRequire(P); sDownload(P); sSetup(P); sUac(P); sSetuptype(P); sDefault(P); sImport(P); sFinish(P); sTrouble(P); paperTop(.6); });
