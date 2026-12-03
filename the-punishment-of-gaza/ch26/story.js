/* story.js — The Punishment of Gaza, column 25 "The Time of the Righteous": one scene per step, drawn from P alone. */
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
  dot(x, y, r, '#5a5148', a * .8); dot(x + r * .8, y - r * .5, r * .7, '#5a5148', a * .55); dot(x - r * .8, y - r * .4, r * .6, '#5a5148', a * .45);
}

function sVeins(P) {
  const a = win(P, at('veins', 0), at('veins', .25), at('balance', 0), at('balance', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  // a cracked surface, deep veins rising
  pgBox(0, chh * .62, cw, chh * .38, '#d8cbb0', a);
  const rise = ramp(P, at('veins', .2), at('veins', .9));
  for (let i = 0; i < 6; i++) {
    const x = cw * (.14 + i * .15);
    pgLine(x, chh * .92, x + fs(1.5), chh * (.92 - .28 * rise), RED, a * rise, 3);
    pgLine(x + fs(1.5), chh * (.92 - .28 * rise), x - fs(1), chh * (.92 - .4 * rise), RED, a * rise * .8, 2);
  }
  text('THE DEEP VEINS OF SOCIETY', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('RACISM · HATRED · REVENGE', cw / 2, chh * .28, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('JANUARY 9, 2009', fs(3), fs(4.5), { size: 3, a });
}
function sBalance(P) {
  const a = win(P, at('balance', 0), at('balance', .25), at('bonton', 0), at('bonton', .25)); if (a <= 0) return;
  pgBg('#2b211c', DEEP);
  const cx = cw * .5, cy = chh * .34;
  const tilt = ramp(P, at('balance', .2), at('balance', .85));
  pgLine(cx, cy, cx, chh * .78, PALE, a, 3);
  pgLine(cx - cw * .3, cy + chh * .05 * tilt, cx + cw * .3, cy - chh * .05 * tilt, PALE, a, 3);
  // left pan (heavy, sinks) vs right pan (light, rises)
  const lx = cx - cw * .3, ly = cy + chh * .18 + chh * .05 * tilt;
  const rx = cx + cw * .3, ry = cy + chh * .18 - chh * .05 * tilt;
  pgLine(lx, cy + chh * .05 * tilt, lx - cw * .07, ly, PALE, a, 2); pgLine(lx, cy + chh * .05 * tilt, lx + cw * .07, ly, PALE, a, 2);
  pgLine(rx, cy - chh * .05 * tilt, rx - cw * .07, ry, PALE, a, 2); pgLine(rx, cy - chh * .05 * tilt, rx + cw * .07, ry, PALE, a, 2);
  pgBox(lx - cw * .08, ly, cw * .16, fs(1), PALE, a); pgBox(rx - cw * .08, ry, cw * .16, fs(1), PALE, a);
  for (let i = 0; i < 12; i++) {
    const t = ramp(P, at('balance', .25 + i * .04), at('balance', .4 + i * .04)); if (t <= 0) continue;
    dot(lx - cw * .06 + (i % 4) * fs(2.2), ly - fs(1.2) - Math.floor(i / 4) * fs(1.8), fs(.8), RED, a * t);
  }
  dot(rx, ry - fs(1.5), fs(.8), SKYBLUE, a);
  text('100 : 1', cw / 2, chh * .17, { size: 3.6, align: 'center', fill: PALE, a });
  text('A HUNDRED DEAD FOR EVERY ONE KILLED', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE BALANCE OF BLOOD', fs(3), fs(4.5), { size: 3, a });
}
function sBonton(P) {
  const a = win(P, at('bonton', 0), at('bonton', .25), at('spokesman', 0), at('spokesman', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  // a loud crowd filling the square
  for (let i = 0; i < 16; i++) {
    const t = ramp(P, at('bonton', .15 + i * .04), at('bonton', .3 + i * .04)); if (t <= 0) continue;
    pgFigure(cw * (.08 + i * .055), chh * .78 - (i % 3) * fs(1), fs(2), i % 2 ? TERRA : STONE, a * t);
  }
  // the small protest at the far edge
  pgFigure(cw * .88, chh * .86, fs(2), OLIVE, a); pgFigure(cw * .93, chh * .86, fs(2), OLIVE, a);
  pgBox(cw * .855, chh * .6, fs(4.5), fs(2.4), PALE, a);
  pgLine(cw * .88, chh * .68, cw * .88, chh * .78, OLIVE, a, 2);
  text('ONLY ONE VOICE IS LEGITIMATE', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('PROTEST AT THE EDGES', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: OLIVE, a });
  chip('THE ONLY BON TON IN TOWN', fs(3), fs(4.5), { size: 3, a });
}
function sSpokesman(P) {
  const a = win(P, at('spokesman', 0), at('spokesman', .25), at('aid', 0), at('aid', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  // a pulpit and a haloed figure
  const px = cw * .5, py = chh * .52;
  pgBox(px - cw * .1, py, cw * .2, chh * .3, '#8a6f4d', a);
  pgFigure(px, py - fs(.5), fs(3), TERRA, a);
  ring(px, py - fs(6.2), fs(2.6), '#e8b34b', 3, a * ramp(P, at('spokesman', .3), at('spokesman', .7)));
  text('THE VOICE OF THE RIGHTEOUS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ARI SHAVIT, THEIR SPOKESMAN', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE WORST VOICE OF ALL', fs(3), fs(4.5), { size: 3, a });
}
function sAid(P) {
  const a = win(P, at('aid', 0), at('aid', .25), at('hospitals', 0), at('hospitals', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  // medical-aid crates multiplying
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('aid', .2 + i * .1), at('aid', .38 + i * .1)); if (t <= 0) continue;
    const x = cw * (.18 + (i % 3) * .24), y = chh * (.6 - Math.floor(i / 3) * .22);
    pgBox(x, y, cw * .16, chh * .18, '#ffffff', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .16, chh * .18); ctx.globalAlpha = 1;
    pgBox(x + cw * .065, y + chh * .035, cw * .03, chh * .11, RED, a * t);
    pgBox(x + cw * .025, y + chh * .065, cw * .11, chh * .05, RED, a * t);
  }
  text('DOUBLE · TRIPLE · QUADRUPLE', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('MEDICAL AID TO GAZA', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('SHAVIT\'S PRESCRIPTION', fs(3), fs(4.5), { size: 3, a });
}
function sHospitals(P) {
  const a = win(P, at('hospitals', 0), at('hospitals', .25), at('manmade', 0), at('manmade', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  // bombed buildings on the left, a hospital on the right
  const fall = ramp(P, at('hospitals', .2), at('hospitals', .7));
  for (let i = 0; i < 3; i++) {
    const x = cw * (.1 + i * .16), y = chh * .7;
    pgBox(x, y - chh * .28 * (1 - fall * .5), cw * .11, chh * .28 * (1 - fall * .5), STONE, a);
    pgSmoke(x + cw * .05, y - chh * .3 * (1 - fall * .5), fs(2.2), a * fall);
  }
  const hx = cw * .66, hy = chh * .38;
  pgBox(hx, hy, cw * .24, chh * .34, PALE, a);
  pgBox(hx + cw * .09, hy + chh * .08, cw * .06, chh * .18, RED, a);
  pgBox(hx + cw * .03, hy + chh * .14, cw * .18, chh * .06, RED, a);
  pgLine(cw * .55, chh * .55, cw * .65, chh * .55, SKYBLUE, a, 3);
  text('BOMB, THEN TREAT', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('SHOOT, THEN CRY', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('KILL AND KILL, THEN FIELD HOSPITALS', fs(3), fs(4.5), { size: 3, a });
}
function sManmade(P) {
  const a = win(P, at('manmade', 0), at('manmade', .25), at('pure', 0), at('pure', .25)); if (a <= 0) return;
  pgBg('#2b211c', DEEP);
  // a rain of aid crates falling on a dark skyline
  const fall = ramp(P, at('manmade', .15), at('manmade', .9));
  for (let i = 0; i < 5; i++) {
    const x = cw * (.14 + i * .17), y = chh * (.2 + .5 * fall) + (i % 2) * chh * .08;
    pgBox(x, y, cw * .1, chh * .09, PALE, a * .9);
    pgBox(x + cw * .04, y + chh * .02, cw * .02, chh * .05, RED, a * .9);
  }
  for (let i = 0; i < 4; i++) pgHouse(cw * (.08 + i * .24), chh * .68, cw * .16, chh * .2, '#4a4038', a);
  pgSmoke(cw * .3, chh * .58, fs(2.6), a); pgSmoke(cw * .72, chh * .56, fs(2.2), a);
  text('NOT AN EARTHQUAKE, NOT A FLOOD', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: PALE, a });
  text('MANMADE — BY US', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('BLOODSTAINED HANDS', fs(3), fs(4.5), { size: 3, a });
}
function sPure(P) {
  const a = win(P, at('pure', 0), at('pure', .25), at('justify', 0), at('justify', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  // a clean white glove over a stained handprint
  const cx = cw * .5, cy = chh * .52;
  const stain = ramp(P, at('pure', .3), at('pure', .8));
  dot(cx - fs(1), cy, fs(3.4), RED, a * stain * .85);
  for (let i = 0; i < 5; i++) {
    const ang = -Math.PI / 2 + (i - 2) * .4;
    dot(cx - fs(1) + Math.cos(ang) * fs(4.2), cy + Math.sin(ang) * fs(4.2), fs(1.2), RED, a * stain * .85);
  }
  const lift = ramp(P, at('pure', .55), at('pure', .95));
  dot(cx + fs(1.2), cy - fs(2.5) * lift, fs(3.4), '#ffffff', a);
  for (let i = 0; i < 5; i++) {
    const ang = -Math.PI / 2 + (i - 2) * .4;
    dot(cx + fs(1.2) + Math.cos(ang) * fs(4.2), cy - fs(2.5) * lift + Math.sin(ang) * fs(4.2), fs(1.2), '#ffffff', a);
  }
  text('ANY WRONG, YET PURE', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('A CLEAN CONSCIENCE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('WANTING IT BOTH WAYS', fs(3), fs(4.5), { size: 3, a });
}
function sJustify(P) {
  const a = win(P, at('justify', 0), at('justify', .25), at('cain', 0), at('cain', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  // a scale with a sword and a bandage that cannot balance
  const cx = cw * .5, cy = chh * .4;
  pgLine(cx, cy, cx, chh * .8, DEEP, a, 3);
  const rock = Math.sin(P * 40) * .02;
  pgLine(cx - cw * .28, cy + chh * rock, cx + cw * .28, cy - chh * rock, DEEP, a, 3);
  const lx = cx - cw * .28, rx = cx + cw * .28;
  pgBox(lx - cw * .08, cy + chh * .2 + chh * rock, cw * .16, fs(1), DEEP, a);
  pgBox(rx - cw * .08, cy + chh * .2 - chh * rock, cw * .16, fs(1), DEEP, a);
  pgLine(lx, cy + chh * rock, lx - cw * .06, cy + chh * .2 + chh * rock, DEEP, a, 2);
  pgLine(lx, cy + chh * rock, lx + cw * .06, cy + chh * .2 + chh * rock, DEEP, a, 2);
  pgLine(rx, cy - chh * rock, rx - cw * .06, cy + chh * .2 - chh * rock, DEEP, a, 2);
  pgLine(rx, cy - chh * rock, rx + cw * .06, cy + chh * .2 - chh * rock, DEEP, a, 2);
  // sword on the left pan, bandage cross on the right
  pgLine(lx, cy + chh * .18, lx + fs(2), cy + chh * .02, STONE, a, 3);
  pgBox(rx - fs(.7), cy + chh * .1, fs(1.4), fs(3.4), RED, a);
  pgBox(rx - fs(1.7), cy + chh * .16, fs(3.4), fs(1.4), RED, a);
  text('JUSTIFY THE WAR, JUSTIFY ITS CRIMES', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('CANNOT KILL AND NURTURE', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('NO RIGHT TO PREACH', fs(3), fs(4.5), { size: 3, a });
}
function sCain(P) {
  const a = ramp(P, at('cain', 0), at('cain', .3)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  // a row of foreheads, one mark branded
  for (let i = 0; i < 5; i++) {
    const x = cw * (.16 + i * .17), y = chh * .6;
    pgFigure(x, y + chh * .2, fs(2.8), i === 2 ? TERRA : STONE, a);
  }
  const brand = ramp(P, at('cain', .3), at('cain', .8));
  dot(cw * .5, chh * .56, fs(1.1) * brand, RED, a * brand);
  ring(cw * .5, chh * .56, fs(1.8), RED, 2, a * brand * .7);
  text('THE MARK OF CAIN', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: PALE, a });
  text('SUPPORT THE WAR, SUPPORT THE HORROR', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('AFTER THE WAR', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sVeins(P); sBalance(P); sBonton(P); sSpokesman(P); sAid(P);
  sHospitals(P); sManmade(P); sPure(P); sJustify(P); sCain(P);
  paperTop(.6);
});
