/* story.js — Electroculture, unit 4 "Installation Instructions": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#14200f', DEEP = '#0d1207', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#7fae4c', GREY = '#8a94a0', PALE = '#e6e2d0', SOIL = '#4a3826', WOOD = '#6b5136', TAR = '#1c1a16';

function figureGrower(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bgGrad(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function soilBand(y, a) {
  ctx.globalAlpha = a; ctx.fillStyle = SOIL; ctx.fillRect(0, y, cw, chh - y); ctx.globalAlpha = 1;
}
function cropRow(x, y, s, a, tall) {
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = Math.max(2, s * .09); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * tall); ctx.stroke();
  ctx.fillStyle = GREEN; ctx.beginPath();
  ctx.ellipse(x - s * .28, y - s * tall * .6, s * .3, s * .14, -.6, 0, 7);
  ctx.ellipse(x + s * .28, y - s * tall * .8, s * .3, s * .14, .6, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function postApparatus(x, yBase, h, a, spark) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - fs(.5), yBase - h, fs(1), h);
  ctx.fillStyle = '#9aa5ad'; ctx.fillRect(x - fs(1.4), yBase - h - fs(2.6), fs(2.8), fs(2.6));
  ctx.strokeStyle = '#c8d2d8'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, yBase - h - fs(2.6)); ctx.lineTo(x, yBase - h - fs(6));
  ctx.moveTo(x, yBase - h - fs(1.4)); ctx.lineTo(x - fs(3.4), yBase - h - fs(1.4)); ctx.stroke(); ctx.globalAlpha = 1;
  if (spark > 0) dot(x, yBase - h - fs(6), fs(.7), GLOW, a * spark);
}
function wireLine(x1, y1, x2, y2, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col || '#c8d2d8'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function compassMark(x, y, r, a) {
  ring(x, y, r, PALE, 2, a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.4; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - r * .85); ctx.stroke();
  ctx.strokeStyle = GLOW; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + r * .85); ctx.stroke(); ctx.globalAlpha = 1;
  text('N', x, y - r * 1.25, { size: 2.6, align: 'center', fill: RED, a });
  text('S', x, y + r * 1.55, { size: 2.6, align: 'center', fill: GLOW, a });
}
function insulatorKnob(x, y, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath(); ctx.ellipse(x, y, fs(.9), fs(.65), 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#b8b29e'; ctx.fillRect(x - fs(.9), y - fs(.15), fs(1.8), fs(.3)); ctx.globalAlpha = 1;
}
function vinePlant(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = WOOD; ctx.lineWidth = Math.max(2, s * .1); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * 1.4); ctx.stroke();
  ctx.strokeStyle = GREEN; ctx.beginPath();
  ctx.moveTo(x, y - s * 1.1); ctx.quadraticCurveTo(x + s * .5, y - s * 1.5, x + s * .35, y - s * 1.9);
  ctx.moveTo(x, y - s * .8); ctx.quadraticCurveTo(x - s * .5, y - s * 1.2, x - s * .35, y - s * 1.6); ctx.stroke();
  ctx.fillStyle = GREEN; ctx.beginPath();
  ctx.ellipse(x + s * .35, y - s * 1.9, s * .3, s * .16, .5, 0, 7);
  ctx.ellipse(x - s * .35, y - s * 1.6, s * .3, s * .16, -.5, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}

function sPost(P) {
  const a = win(P, at('post', 0), at('post', .25), at('bury', 0), at('bury', .25)); if (a <= 0) return;
  bgGrad('#16240f', DEEP);
  soilBand(chh * .82, a);
  const rise = ramp(P, at('post', .15), at('post', .7));
  postApparatus(cw * .46, chh * .84, chh * (.14 + .38 * rise), a, .5);
  // wooden peg
  ctx.globalAlpha = a; ctx.fillStyle = '#a8875e'; ctx.fillRect(cw * .46 - fs(2.2), chh * (.84 - .14 - .38 * rise) - fs(2.2), fs(1.6), fs(.7)); ctx.globalAlpha = 1;
  figureGrower(cw * .64, chh * .88, fs(2.6), GREY, a);
  text('25-FOOT POST', cw * .68, chh * .3, { size: 3.1, align: 'center', fill: AMBER, a });
  text('WOODEN PEG · SOUTHERN FACET', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  chip('RULE 1 — FIX IT FIRMLY', fs(3), fs(4.5), { size: 3, a });
}
function sBury(P) {
  const a = win(P, at('bury', 0), at('bury', .25), at('tar', 0), at('tar', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .62, a);
  const sink = ramp(P, at('bury', .2), at('bury', .75));
  postApparatus(cw * .36, chh * (.62 + .16 * sink), chh * .4, a, .5);
  compassMark(cw * .74, chh * .32, fs(4.2), a);
  text('5 FEET BURIED', cw * .36, chh * .88, { size: 2.9, align: 'center', fill: PALE, a });
  text('POINTER SOUTH · HEAD NORTH', cw * .74, chh * .56, { size: 2.6, align: 'center', fill: GLOW, a });
  text('ABSOLUTELY ESSENTIAL', cw * .74, chh * .64, { size: 2.7, align: 'center', fill: RED, a });
  chip('RULE 2 — DIRECTION', fs(3), fs(4.5), { size: 3, a });
}
function sTar(P) {
  const a = win(P, at('tar', 0), at('tar', .25), at('wire', 0), at('wire', .25)); if (a <= 0) return;
  bgGrad('#1a1c14', DEEP);
  soilBand(chh * .64, a);
  const coat = ramp(P, at('tar', .2), at('tar', .8));
  // post with tarred top and buried part
  const x = cw * .5;
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - fs(.6), chh * .24, fs(1.2), chh * .62);
  ctx.fillStyle = TAR; ctx.fillRect(x - fs(.6), chh * .24, fs(1.2), chh * .1 * coat + 1);
  ctx.fillRect(x - fs(.6), chh * .64, fs(1.2), chh * .22 * coat + 1); ctx.globalAlpha = 1;
  postApparatus(x, chh * .3, chh * .02, a, .3);
  text('TAR THE TOP', cw * .24, chh * .3, { size: 2.8, align: 'center', fill: PALE, a });
  text('TAR THE BURIED 5 FEET', cw * .76, chh * .78, { size: 2.8, align: 'center', fill: PALE, a });
  chip('RULE 3 — TAR', fs(3), fs(4.5), { size: 3, a });
}
function sWire(P) {
  const a = win(P, at('wire', 0), at('wire', .25), at('insulators', 0), at('insulators', .25)); if (a <= 0) return;
  bgGrad('#14202a', DEEP);
  soilBand(chh * .84, a);
  postApparatus(cw * .34, chh * .86, chh * .36, a, .6);
  const drop = ramp(P, at('wire', .2), at('wire', .8));
  wireLine(cw * .34 + fs(1.6), chh * .5, cw * .34 + fs(1.6), chh * (.5 + .32 * drop), a, GLOW);
  // eye loop + solder at bolt
  ring(cw * .34 + fs(1.6), chh * .48, fs(1), AMBER, 2.4, a);
  dot(cw * .34 + fs(1.6), chh * .48, fs(.5), AMBER, a);
  text('No. 12 GAUGE', cw * .66, chh * .3, { size: 3.1, align: 'center', fill: PALE, a });
  text('EYE LOOP · WOUND 6 IN · SOLDERED', cw * .66, chh * .4, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('RULE 4 — THE DOWN WIRE', fs(3), fs(4.5), { size: 3, a });
}
function sInsulators(P) {
  const a = win(P, at('insulators', 0), at('insulators', .25), at('guys', 0), at('guys', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .84, a);
  postApparatus(cw * .44, chh * .86, chh * .38, a, .5);
  wireLine(cw * .44 + fs(1.8), chh * .48, cw * .44 + fs(1.8), chh * .84, a, GLOW);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('insulators', .15 + i * .14), at('insulators', .3 + i * .14)); if (t <= 0) continue;
    insulatorKnob(cw * .44 + fs(1.2), chh * (.54 + i * .085), a * t);
  }
  text('4 PORCELAIN INSULATORS', cw * .7, chh * .3, { size: 2.9, align: 'center', fill: PALE, a });
  text('WIRE KEPT TAUT', cw * .7, chh * .39, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('RULE 5 — INSULATE', fs(3), fs(4.5), { size: 3, a });
}
function sGuys(P) {
  const a = win(P, at('guys', 0), at('guys', .25), at('furrow', 0), at('furrow', .25)); if (a <= 0) return;
  bgGrad('#14202a', DEEP);
  soilBand(chh * .8, a);
  const sway = ramp(P, at('guys', .2), at('guys', .6)) * (1 - ramp(P, at('guys', .65), at('guys', .9)));
  postApparatus(cw * (.5 + .02 * sway), chh * .82, chh * .38, a, .5);
  const topY = chh * .44;
  wireLine(cw * (.5 + .02 * sway), topY, cw * .14, chh * .82, a, '#c8d2d8');
  wireLine(cw * (.5 + .02 * sway), topY, cw * .86, chh * .82, a, '#c8d2d8');
  wireLine(cw * (.5 + .02 * sway), topY, cw * .5, chh * .82, a * .6, '#c8d2d8');
  // wind arcs
  ctx.globalAlpha = a; ctx.strokeStyle = '#cfe8f2'; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i < 3; i++) { ctx.moveTo(cw * .06, chh * (.16 + i * .06)); ctx.quadraticCurveTo(cw * .2, chh * (.12 + i * .06), cw * .32, chh * (.18 + i * .06)); }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('THREE GUY WIRES', cw / 2, chh * .66, { size: 3, align: 'center', fill: PALE, a });
  text('NO SWAYING IN HEAVY WIND', cw / 2, chh * .74, { size: 2.6, align: 'center', fill: GREY, a });
  chip('RULE 6 — STAYS', fs(3), fs(4.5), { size: 3, a });
}
function sFurrow(P) {
  const a = win(P, at('furrow', 0), at('furrow', .25), at('base', 0), at('base', .25)); if (a <= 0) return;
  bgGrad('#16240f', DEEP);
  soilBand(chh * .6, a);
  postApparatus(cw * .14, chh * .62, chh * .26, a, .5);
  const run = ramp(P, at('furrow', .2), at('furrow', .85));
  wireLine(cw * .14, chh * .36, cw * .14, chh * .6, a);
  // furrow line with depth marks
  ctx.globalAlpha = a; ctx.strokeStyle = '#2c2114'; ctx.lineWidth = 5; ctx.beginPath();
  ctx.moveTo(cw * .14, chh * .7); ctx.lineTo(cw * (.14 + .78 * run), chh * .7); ctx.stroke(); ctx.globalAlpha = 1;
  wireLine(cw * .14, chh * .72, cw * (.14 + .78 * run), chh * .72, a, GLOW);
  for (let i = 0; i < 6; i++) cropRow(cw * (.3 + i * .11), chh * .62, fs(3.2), a, .8);
  compassMark(cw * .86, chh * .26, fs(3.2), a);
  text('10 INCHES DEEP · DIRECT NORTH', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: PALE, a });
  text('DEEPER THAN THE PLOUGH', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('RULE 7 — THE FURROW', fs(3), fs(4.5), { size: 3, a });
}
function sBase(P) {
  const a = win(P, at('base', 0), at('base', .25), at('peg', 0), at('peg', .25)); if (a <= 0) return;
  bgGrad('#1a1c14', DEEP);
  soilBand(chh * .58, a);
  postApparatus(cw * .3, chh * .6, chh * .28, a, .5);
  wireLine(cw * .3 + fs(1.6), chh * .32, cw * .3 + fs(1.6), chh * .72, a, GLOW);
  // right-angle turn through double insulator
  insulatorKnob(cw * .3 + fs(1.6), chh * .72, a);
  const tight = ramp(P, at('base', .3), at('base', .85));
  wireLine(cw * .3 + fs(1.6), chh * .72, cw * (.3 + .55 * tight), chh * .72, a, GLOW);
  // three short strands twisted
  ctx.globalAlpha = a; ctx.strokeStyle = '#c8d2d8'; ctx.lineWidth = 1.8; ctx.beginPath();
  for (let i = 0; i < 3; i++) { ctx.moveTo(cw * .3, chh * (.66 + i * .03)); ctx.lineTo(cw * .3 + fs(1.6), chh * .72); }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('DOUBLE INSULATOR AT THE TURN', cw / 2, chh * .22, { size: 2.8, align: 'center', fill: PALE, a });
  text('TWISTED UP TAUT', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: GLOW, a });
  chip('RULE 8 — THE BASE TURN', fs(3), fs(4.5), { size: 3, a });
}
function sPeg(P) {
  const a = win(P, at('peg', 0), at('peg', .25), at('compass', 0), at('compass', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .66, a);
  postApparatus(cw * .12, chh * .68, chh * .24, a, .5);
  wireLine(cw * .12, chh * .78, cw * .8, chh * .78, a, GLOW);
  // peg at northern boundary
  ctx.globalAlpha = a; ctx.fillStyle = '#a8875e'; ctx.fillRect(cw * .8 - fs(.5), chh * .6, fs(1), chh * .2);
  ctx.strokeStyle = GLOW; ctx.lineWidth = 2.4; ctx.beginPath();
  ctx.arc(cw * .8, chh * .72, fs(1.1), 0, 7); ctx.arc(cw * .8, chh * .75, fs(1.1), 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) cropRow(cw * (.26 + i * .11), chh * .68, fs(3.2), a, .9);
  text('NORTHERN BOUNDARY', cw * .8, chh * .44, { size: 2.7, align: 'center', fill: AMBER, a });
  text('TWISTED ROUND A PEG', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: PALE, a });
  chip('RULE 9 — THE FAR END', fs(3), fs(4.5), { size: 3, a });
}
function sCompass(P) {
  const a = win(P, at('compass', 0), at('compass', .25), at('direction', 0), at('direction', .25)); if (a <= 0) return;
  bgGrad('#1c2410', DEEP);
  soilBand(chh * .78, a);
  // dry board with compass
  ctx.globalAlpha = a; ctx.fillStyle = '#a8875e'; ctx.fillRect(cw * .3, chh * .62, cw * .4, fs(1.2)); ctx.globalAlpha = 1;
  compassMark(cw * .5, chh * .44, fs(4.6), a);
  // iron kept away
  ctx.globalAlpha = a * .7; ctx.fillStyle = '#5a646c'; ctx.fillRect(cw * .84, chh * .66, fs(2.4), fs(1.4)); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .82, chh * .6); ctx.lineTo(cw * .9, chh * .74); ctx.moveTo(cw * .9, chh * .6); ctx.lineTo(cw * .82, chh * .74); ctx.stroke(); ctx.globalAlpha = 1;
  text('COMPASS ON A DRY BOARD', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('NEVER ON THE GROUND · NEVER NEAR IRON', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: RED, a });
  chip('RULE 10 — SETTING THE LINE', fs(3), fs(4.5), { size: 3, a });
}
function sDirection(P) {
  const a = win(P, at('direction', 0), at('direction', .25), at('clear', 0), at('clear', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .82, a);
  postApparatus(cw * .4, chh * .84, chh * .4, a, .6);
  // two test pegs in line under pointer
  const sight = ramp(P, at('direction', .25), at('direction', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#a8875e';
  ctx.fillRect(cw * .4 - fs(1.8), chh * .52, fs(1.4), fs(.8));
  ctx.fillRect(cw * .4 - fs(1.8), chh * .74, fs(1.4), fs(.8)); ctx.globalAlpha = 1;
  wireLine(cw * .4 - fs(1.1), chh * .78, cw * .4 - fs(1.1), chh * (.78 - .34 * sight), a, AMBER);
  compassMark(cw * .76, chh * .36, fs(3.8), a);
  text('DRY TIMBER · RE-TEST THE LINE', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('SOUTH POINTER · NORTH WIRE', cw * .76, chh * .62, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('RULES 11–13 — KEEP IT TRUE', fs(3), fs(4.5), { size: 3, a });
}
function sClear(P) {
  const a = win(P, at('clear', 0), at('clear', .25), at('vines', 0), at('vines', .25)); if (a <= 0) return;
  bgGrad('#16240f', DEEP);
  soilBand(chh * .62, a);
  const cleared = ramp(P, at('clear', .25), at('clear', .8));
  // stones and roots fading out of the furrow
  const r = rng(5);
  for (let i = 0; i < 6; i++) {
    const x = cw * (.14 + r() * .7), y = chh * (.7 + r() * .12);
    dot(x, y, fs(.8), GREY, a * (1 - cleared));
  }
  wireLine(cw * .1, chh * .76, cw * .9, chh * .76, a, GLOW);
  // tie wire detail
  insulatorKnob(cw * .5, chh * .4, a);
  wireLine(cw * .5 + fs(1.2), chh * .3, cw * .5 + fs(1.2), chh * .52, a, GLOW);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 1.8; ctx.beginPath();
  ctx.moveTo(cw * .5 + fs(.4), chh * .4); ctx.lineTo(cw * .5 + fs(1.2), chh * .4); ctx.stroke(); ctx.globalAlpha = 1;
  text('ROOTS AND STONES OUT', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('TIED, NEVER WOUND', cw * .68, chh * .42, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('RULES 14–15 — CLEAR AND TIE', fs(3), fs(4.5), { size: 3, a });
}
function sVines(P) {
  const a = ramp(P, at('vines', 0), at('vines', .3)); if (a <= 0) return;
  bgGrad('#1a2c12', DEEP);
  soilBand(chh * .78, a);
  postApparatus(cw * .5, chh * .8, chh * .24, a, .6);
  wireLine(cw * .5, chh * .86, cw * .92, chh * .86, a, GLOW);
  // vine rows either side
  for (let i = 0; i < 3; i++) { vinePlant(cw * (.14 + i * .12), chh * .8, fs(3.2), a); vinePlant(cw * (.66 + i * .12), chh * .8, fs(3.2), a); }
  // trellis top wire with droppers
  wireLine(cw * .1, chh * .4, cw * .9, chh * .4, a, '#c8d2d8');
  const drop = ramp(P, at('vines', .3), at('vines', .85));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.22 + i * .18);
    wireLine(x, chh * .4, x, chh * (.4 + .34 * drop), a, GLOW);
  }
  text('A 14-FOOT STRIP', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('ROWS SOUTH–NORTH, MAGNETIC', cw / 2, chh * .29, { size: 2.7, align: 'center', fill: GREEN, a });
}

scrollStory(P => {
  sPost(P); sBury(P); sTar(P); sWire(P); sInsulators(P); sGuys(P); sFurrow(P);
  sBase(P); sPeg(P); sCompass(P); sDirection(P); sClear(P); sVines(P);
  paperTop(.6);
});
