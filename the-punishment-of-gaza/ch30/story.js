/* story.js — The Punishment of Gaza, column 29 "Thirsting for Blood and Vengeance": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function pgBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function pgFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function pgBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function pgHouse(x, y, w, h, col, a) {
  pgBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgSmoke(x, y, r, a) {
  dot(x, y, r, '#3a332c', a * .85); dot(x + r * .8, y - r * .5, r * .7, '#3a332c', a * .6); dot(x - r * .8, y - r * .4, r * .6, '#3a332c', a * .5);
}
function pgFlame(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e07b2e'; ctx.beginPath();
  ctx.moveTo(x - s * .5, y); ctx.lineTo(x, y - s * 1.6); ctx.lineTo(x + s * .5, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8b34b'; ctx.beginPath();
  ctx.moveTo(x - s * .25, y); ctx.lineTo(x, y - s * .9); ctx.lineTo(x + s * .25, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sMadness(P) {
  const a = win(P, at('madness', 0), at('madness', .25), at('streets', 0), at('streets', .25)); if (a <= 0) return;
  pgBg('#2b211c', DEEP);
  // a swirling storm over a dark city
  const spin = ramp(P, at('madness', .1), at('madness', .95));
  const cx = cw * .5, cy = chh * .38;
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4 + spin * 2;
    pgLine(cx + Math.cos(ang) * fs(2), cy + Math.sin(ang) * fs(1.4), cx + Math.cos(ang) * fs(5), cy + Math.sin(ang) * fs(3.5), '#5a5148', a * .7, 3);
  }
  dot(cx, cy, fs(1.6), RED, a);
  for (let i = 0; i < 5; i++) pgHouse(cw * (.08 + i * .19), chh * .74, cw * .13, chh * .15, '#3a4149', a);
  text('STOP THIS RAMPANT MADNESS', cw / 2, chh * .12, { size: 2.9, align: 'center', fill: PALE, a });
  text('RIGHT NOW', cw / 2, chh * .95, { size: 3.2, align: 'center', fill: '#e8b34b', a });
  chip('JANUARY 16, 2009', fs(3), fs(4.5), { size: 3, a });
}
function sStreets(P) {
  const a = win(P, at('streets', 0), at('streets', .25), at('flames', 0), at('flames', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  // a UN compound under shellfire
  const bx = cw * .26, by = chh * .5;
  pgBox(bx, by, cw * .48, chh * .32, '#4a5058', a);
  pgBox(bx + cw * .19, by - chh * .09, cw * .1, chh * .09, SKYBLUE, a);
  text('UN', bx + cw * .24, by - chh * .02, { size: 2.2, align: 'center', fill: PALE, a });
  const fall = ramp(P, at('streets', .2), at('streets', .85));
  for (let i = 0; i < 5; i++) {
    const x = cw * (.16 + i * .18), y = chh * (.18 + .3 * fall) + (i % 2) * chh * .05;
    dot(x, y, fs(.9), '#e8b34b', a * fall);
    pgLine(x + fs(1.5), y - fs(3), x, y, '#e8b34b', a * fall * .6, 2);
  }
  pgSmoke(bx + cw * .4, by - chh * .08, fs(2.8), a * fall);
  pgFlame(bx + cw * .42, by + chh * .1, fs(2.4), a * fall);
  text('THE STREETS LOOKED LIKE KILLING FIELDS', cw / 2, chh * .12, { size: 2.5, align: 'center', fill: PALE, a });
  text('THE UN COMPOUND, SHELLED', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('IGNORING THE SECURITY COUNCIL', fs(3), fs(4.5), { size: 3, a });
}
function sFlames(P) {
  const a = win(P, at('flames', 0), at('flames', .25), at('panic', 0), at('panic', .25)); if (a <= 0) return;
  pgBg('#2b211c', DEEP);
  // burning warehouses: flour sacks and fuel
  const burn = ramp(P, at('flames', .15), at('flames', .85));
  const wx = cw * .16, wy = chh * .48;
  pgBox(wx, wy, cw * .68, chh * .36, '#4a4038', a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(wx - cw * .02, wy); ctx.lineTo(wx + cw * .34, wy - chh * .12); ctx.lineTo(wx + cw * .7, wy); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) {
    pgFlame(wx + cw * (.1 + i * .13), wy + chh * .12, fs(2.6) * burn, a * burn);
  }
  pgSmoke(wx + cw * .3, wy - chh * .2, fs(3.2), a * burn);
  pgSmoke(wx + cw * .55, wy - chh * .26, fs(2.6), a * burn * .8);
  // sacks of flour below
  for (let i = 0; i < 4; i++) pgBox(cw * (.2 + i * .16), chh * .88, cw * .1, chh * .06, PALE, a * (1 - burn * .5));
  text('EMERGENCY SUPPLIES, UP IN FLAMES', cw / 2, chh * .12, { size: 2.7, align: 'center', fill: PALE, a });
  text('THICK BLACK SMOKE', cw / 2, chh * .96, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('FLOUR AND FUEL BURNING', fs(3), fs(4.5), { size: 3, a });
}
function sPanic(P) {
  const a = win(P, at('panic', 0), at('panic', .25), at('journalists', 0), at('journalists', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  // people running with children and suitcases
  const run = ramp(P, at('panic', .1), at('panic', .95));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.08 + i * .2 + .12 * run * (i % 2 ? 1 : -1)), y = chh * (.72 - (i % 2) * .08);
    pgFigure(x, y, fs(2.4), PALE, a);
    // a suitcase in hand
    pgBox(x + fs(1.4), y - fs(1.2), fs(2), fs(1.6), '#8a6f4d', a);
    // a child carried
    if (i % 2 === 0) { dot(x - fs(1.6), y - fs(3.6), fs(.8), PALE, a); pgBox(x - fs(2.1), y - fs(2.8), fs(1), fs(1.6), PALE, a); }
  }
  const fall = ramp(P, at('panic', .3), at('panic', .9));
  for (let i = 0; i < 3; i++) dot(cw * (.2 + i * .3), chh * (.3 + .3 * fall), fs(.9), '#e8b34b', a * fall);
  text('NOWHERE TO RUN', cw / 2, chh * .14, { size: 3.1, align: 'center', fill: PALE, a });
  text('CHILDREN AND SUITCASES IN HAND', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('PANIC IN THE STREETS', fs(3), fs(4.5), { size: 3, a });
}
function sJournalists(P) {
  const a = win(P, at('journalists', 0), at('journalists', .25), at('studios', 0), at('studios', .25)); if (a <= 0) return;
  pgBg('#2b211c', DEEP);
  // a media building; journalists crowded into one lit office
  const bx = cw * .28, by = chh * .3;
  pgBox(bx, by, cw * .44, chh * .52, '#4a5058', a);
  const hit = ramp(P, at('journalists', .25), at('journalists', .75));
  pgSmoke(bx + cw * .36, by - chh * .05, fs(2.6), a * hit);
  pgFlame(bx + cw * .38, by + chh * .16, fs(2), a * hit);
  // the one lit window with crowded figures
  pgBox(bx + cw * .06, by + chh * .28, cw * .2, chh * .18, '#e8b34b', a * .9);
  for (let i = 0; i < 4; i++) pgFigure(bx + cw * (.09 + i * .045), by + chh * .44, fs(1.1), DEEP, a);
  // a press vest figure outside
  pgFigure(cw * .16, chh * .86, fs(2.2), PALE, a);
  pgBox(cw * .16 - fs(.9), chh * .86 - fs(3.2), fs(1.8), fs(2.2), SKYBLUE, a);
  text('THE MEDIA BUILDING, SHELLED', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: PALE, a });
  text('CROWDED INTO ONE OFFICE', cw / 2, chh * .95, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('NOBODY FIRED FROM THE BUILDING', fs(3), fs(4.5), { size: 3, a });
}
function sStudios(P) {
  const a = win(P, at('studios', 0), at('studios', .25), at('hotel', 0), at('hotel', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  // a TV studio: bright desk, smiling figures, a screen of war behind
  const sx = cw * .18, sy = chh * .24;
  pgBox(sx, sy, cw * .64, chh * .34, DEEP, a);
  pgBox(sx + fs(1.2), sy + fs(1.2), cw * .64 - fs(2.4), chh * .34 - fs(2.4), '#333a43', a);
  pgSmoke(sx + cw * .3, sy + chh * .14, fs(2.4), a);
  pgFlame(sx + cw * .34, sy + chh * .24, fs(1.8), a);
  const dx = cw * .3, dy = chh * .66;
  pgBox(dx, dy, cw * .4, chh * .12, TERRA, a);
  pgFigure(dx + cw * .1, dy - fs(.5), fs(2.2), PALE, a);
  pgFigure(dx + cw * .3, dy - fs(.5), fs(2.2), PALE, a);
  text('IN OUR STUDIOS, REJOICING', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"GREAT ACHIEVEMENTS"', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: TERRA, a });
  chip('A CORRECTIVE EXPERIENCE?', fs(3), fs(4.5), { size: 3, a });
}
function sHotel(P) {
  const a = win(P, at('hotel', 0), at('hotel', .25), at('worldview', 0), at('worldview', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  // a luxury lobby: chandelier, two figures at a podium
  const cx = cw * .5, cy = chh * .18;
  pgLine(cx, 0, cx, cy, DEEP, a, 2);
  for (let i = 0; i < 5; i++) {
    const x = cx + (i - 2) * fs(2.2);
    dot(x, cy + fs(.6), fs(.7), '#e8b34b', a);
    pgLine(cx, cy, x, cy + fs(.4), DEEP, a, 1.5);
  }
  const px = cw * .38, py = chh * .56;
  pgBox(px, py, cw * .24, chh * .26, '#8a6f4d', a);
  pgFigure(px + cw * .08, py - fs(.5), fs(3), TERRA, a);
  pgFigure(px + cw * .2, py - fs(.5), fs(3), STONE, a);
  pgLine(px + cw * .2 + fs(1.5), py - fs(4), px + cw * .2 + fs(2.6), py - fs(5.4), DEEP, a, 2.5);
  dot(px + cw * .2 + fs(2.7), py - fs(5.6), fs(.8), DEEP, a);
  text('A LUXURY HOTEL LOBBY', cw / 2, chh * .12, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"WHENEVER ISRAEL DECIDES"', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('BAN KI-MOON BREAKS PROTOCOL', fs(3), fs(4.5), { size: 3, a });
}
function sWorldview(P) {
  const a = win(P, at('worldview', 0), at('worldview', .25), at('enough', 0), at('enough', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  // tanks in burning streets; a camera hunting the victory shot
  for (let i = 0; i < 2; i++) {
    const x = cw * (.18 + i * .34), y = chh * .72;
    pgBox(x, y, cw * .2, chh * .09, '#4a5058', a);
    pgBox(x + cw * .06, y - chh * .05, cw * .09, chh * .05, '#4a5058', a);
    pgLine(x + cw * .15, y - chh * .03, x + cw * .27, y - chh * .04, '#4a5058', a, 4);
    dot(x + cw * .05, y + chh * .1, fs(1.2), DEEP, a); dot(x + cw * .15, y + chh * .1, fs(1.2), DEEP, a);
  }
  pgFlame(cw * .6, chh * .6, fs(2.6), a);
  pgSmoke(cw * .62, chh * .48, fs(3), a);
  pgFlame(cw * .86, chh * .64, fs(2), a);
  // the camera frame that never captures it
  const fx = cw * .3, fy = chh * .24, fw = cw * .4, fh = chh * .3;
  ctx.globalAlpha = a * .8; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.strokeRect(fx, fy, fw, fh); ctx.globalAlpha = 1;
  text('X', fx + fw / 2, fy + fh * .62, { size: 4, align: 'center', fill: RED, a });
  text('THE VICTORY SHOT WILL NEVER BE ACHIEVED', cw / 2, chh * .12, { size: 2.4, align: 'center', fill: PALE, a });
  text('THIRST FOR BLOOD · LUST FOR REVENGE', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('HOW THE WORLD SEES US', fs(3), fs(4.5), { size: 3, a });
}
function sEnough(P) {
  const a = ramp(P, at('enough', 0), at('enough', .3)); if (a <= 0) return;
  pgBg('#f7ecd2', '#e9d9bd');
  // a crowd uniting under one word
  const rise = ramp(P, at('enough', .2), at('enough', .9));
  for (let i = 0; i < 10; i++) {
    const x = cw * (.1 + i * .088), y = chh * (.82 - (i % 3) * fs(.6));
    pgFigure(x, y, fs(2.2), i % 2 ? TERRA : OLIVE, a);
    pgLine(x, y - fs(3), x + fs(.8), y - fs(4.6) * rise, i % 2 ? TERRA : OLIVE, a * rise, 2.5);
  }
  text('ENOUGH!', cw / 2, chh * (.5 - .18 * rise), { size: 8, align: 'center', fill: TERRA, a });
  text('SUPPORTERS AND OBJECTORS, UNITE', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  chip('THE CRY', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sMadness(P); sStreets(P); sFlames(P); sPanic(P); sJournalists(P);
  sStudios(P); sHotel(P); sWorldview(P); sEnough(P);
  paperTop(.6);
});
