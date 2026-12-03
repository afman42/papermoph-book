/* story.js — The Case for Sanctions Against Israel, chapter 2 "Ni'lin Like Soweto": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#121a12', OLIVE = '#6b7c4a', TERRA = '#4a6b3a', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function csBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function csFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function csBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function csTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function csHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}

function sTelevision(P) {
  const a = win(P, at('television', 0), at('television', .25), at('villages', 0), at('villages', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const sx = cw * .18, sy = chh * .24, sw = cw * .64, sh = chh * .48;
  csBox(sx, sy, sw, sh, '#3a4149', a);
  csBox(sx + fs(2), sy + fs(2), sw - fs(4), sh - fs(4), '#8fa8b8', a * .9);
  const flicker = .5 + .5 * Math.sin(P * 40);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('television', .2 + i * .08), at('television', .35 + i * .08)); if (t <= 0) continue;
    csFigure(sx + sw * (.16 + i * .13), sy + sh * .82, fs(1.8), '#3a3a32', a * t * (.7 + .3 * flicker));
  }
  csFigure(cw * .5, chh * .92, fs(1.6), PALE, a);
  text('1988 · AGE SIX', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('NAMELESS AND DEAD ON TV', cw / 2, chh * .97, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE FIRST INTIFADA', fs(3), fs(4.5), { size: 3, a });
}
function sVillages(P) {
  const a = win(P, at('villages', 0), at('villages', .25), at('bulldozers', 0), at('bulldozers', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const names = ["BIL'IN", 'NABI SALEH', "NI'LIN"];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('villages', .2 + i * .15), at('villages', .4 + i * .15)); if (t <= 0) continue;
    const x = cw * (.2 + i * .3);
    csHill(x, chh * .74, cw * .3, chh * .1, STONE, a * t * .6);
    csTree(x - cw * .05, chh * .72, fs(3.4), OLIVE, a * t);
    csFigure(x + cw * .04, chh * .78, fs(1.8), TERRA, a * t);
    text(names[i], x, chh * .86, { size: 2.4, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('SOUTH AFRICA FREE — PALESTINE NOT', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('TWENTY YEARS ON', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('VILLAGES IN REVOLT', fs(3), fs(4.5), { size: 3, a });
}
function sBulldozers(P) {
  const a = win(P, at('bulldozers', 0), at('bulldozers', .25), at('price', 0), at('price', .25)); if (a <= 0) return;
  csBg('#e9d9bd', SAND);
  for (let i = 0; i < 5; i++) csTree(cw * (.12 + i * .2), chh * .84, fs(4.2), OLIVE, a);
  const advance = ramp(P, at('bulldozers', .2), at('bulldozers', .9));
  const bx = lerp(cw * .05, cw * .55, advance), by = chh * .6;
  csBox(bx, by, cw * .2, chh * .13, '#e8b34b', a);
  csBox(bx + cw * .05, by - chh * .07, cw * .1, chh * .07, '#e8b34b', a);
  csBox(bx + cw * .2, by + chh * .02, fs(2), chh * .12, STONE, a);
  dot(bx + cw * .05, by + chh * .14, fs(1.8), DEEP, a); dot(bx + cw * .16, by + chh * .14, fs(1.8), DEEP, a);
  csBox(cw * .78, chh * .3, cw * .05, chh * .5, '#8a8474', a * advance);
  text('MAY 2008 · THE BULLDOZERS RETURN', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('RULED ILLEGAL — BUILT ANYWAY', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: RED, a });
  chip('THROUGH THE OLIVE GROVES', fs(3), fs(4.5), { size: 3, a });
}
function sPrice(P) {
  const a = win(P, at('price', 0), at('price', .25), at('aqel', 0), at('aqel', .25)); if (a <= 0) return;
  csBg('#2a332a', DEEP);
  const counts = [['5', 'KILLED'], ['100+', 'INJURED'], ['100+', 'IMPRISONED']];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('price', .2 + i * .16), at('price', .4 + i * .16)); if (t <= 0) continue;
    const x = cw * (.22 + i * .28);
    text(counts[i][0], x, chh * .5, { size: 7, align: 'center', fill: '#e8b34b', a: a * t });
    text(counts[i][1], x, chh * .6, { size: 2.5, align: 'center', fill: PALE, a: a * t });
  }
  for (let i = 0; i < 7; i++) csFigure(cw * (.18 + i * .11), chh * .86, fs(1.8), PALE, a * .8);
  text('THE PRICE OF THE CAMPAIGN', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('INCLUDING A TEN-YEAR-OLD', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('NI\'LIN RESISTS', fs(3), fs(4.5), { size: 3, a });
}
function sAqel(P) {
  const a = win(P, at('aqel', 0), at('aqel', .25), at('stretcher', 0), at('stretcher', .25)); if (a <= 0) return;
  csBg('#e9d9bd', SAND);
  for (let i = 0; i < 4; i++) csTree(cw * (.14 + i * .24), chh * .84, fs(4), OLIVE, a);
  const run = ramp(P, at('aqel', .15), at('aqel', .6));
  csFigure(lerp(cw * .25, cw * .48, run), chh * .82, fs(2.4), '#ffffff', a);
  csFigure(cw * .62, chh * .84, fs(1.9), OLIVE, a);
  const shot = ramp(P, at('aqel', .6), at('aqel', .75));
  csLine(cw * .92, chh * .4, cw * .5, chh * .68, RED, a * shot, 2.5);
  dot(cw * .49, chh * .68, fs(1.2), RED, a * shot);
  text('JUNE 5, 2009', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('AQEL SROUR · SHOT IN THE HEART', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: RED, a });
  chip('RUNNING TO HELP', fs(3), fs(4.5), { size: 3, a });
}
function sStretcher(P) {
  const a = win(P, at('stretcher', 0), at('stretcher', .25), at('hill', 0), at('hill', .25)); if (a <= 0) return;
  csBg('#d9d3c4', SAND);
  const run = ramp(P, at('stretcher', .15), at('stretcher', .85));
  const sx = lerp(cw * .12, cw * .42, run), sy = chh * .62;
  csBox(sx, sy, cw * .26, fs(2.2), '#e07b2e', a);
  csFigure(sx - fs(2), sy + fs(5), fs(2), TERRA, a);
  csFigure(sx + cw * .26 + fs(2), sy + fs(5), fs(2), OLIVE, a);
  dot(sx + cw * .13, sy - fs(1.5), fs(1.6), '#ffffff', a);
  const ax = cw * .76, ay = chh * .5;
  csBox(ax, ay, cw * .16, chh * .16, '#ffffff', a);
  csBox(ax + cw * .06, ay + fs(2), fs(2.4), fs(5), RED, a);
  csBox(ax + cw * .04, ay + fs(3.5), fs(5), fs(2.2), RED, a);
  dot(ax + cw * .04, ay + chh * .17, fs(1.5), DEEP, a); dot(ax + cw * .13, ay + chh * .17, fs(1.5), DEEP, a);
  text('THE ORANGE STRETCHER', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('EYES MEETING AS DEATH TAKES THEM', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('300 FEET TO THE AMBULANCE', fs(3), fs(4.5), { size: 3, a });
}
function sHill(P) {
  const a = win(P, at('hill', 0), at('hill', .25), at('funeral', 0), at('funeral', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  dot(cw * .84, chh * .18, fs(2.6), PALE, a * .9);
  csHill(cw * .5, chh * .9, cw * .9, chh * .18, '#3a4149', a);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('hill', .2 + i * .1), at('hill', .38 + i * .1)); if (t <= 0) continue;
    csFigure(cw * (.3 + i * .1), chh * .8, fs(1.8), PALE, a * t);
    dot(cw * (.3 + i * .1) + fs(1.4), chh * .72, fs(.4), SKYBLUE, a * t);
  }
  text('A PHONE ANNOUNCES THE DEATH', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('CRYING ALONE ON THE HILL', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('TEAR GAS · GRIEF', fs(3), fs(4.5), { size: 3, a });
}
function sFuneral(P) {
  const a = win(P, at('funeral', 0), at('funeral', .25), at('goliath', 0), at('goliath', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  const lower = ramp(P, at('funeral', .25), at('funeral', .8));
  csBox(cw * .38, chh * .68, cw * .24, chh * .1, '#1a1f24', a);
  csBox(cw * .41, chh * (.5 + .14 * lower), cw * .18, chh * .07, '#8a6f4d', a);
  csFigure(cw * .3, chh * .82, fs(2.2), PALE, a);
  csFigure(cw * .7, chh * .82, fs(2.2), STONE, a);
  csFigure(cw * .78, chh * .84, fs(1.9), PALE, a * .8);
  text('THE FRESHLY DUG GRAVE', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('"WE HAVE CHOSEN THIS PATH"', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE FUNERAL', fs(3), fs(4.5), { size: 3, a });
}
function sGoliath(P) {
  const a = win(P, at('goliath', 0), at('goliath', .25), at('tutu', 0), at('tutu', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  csFigure(cw * .72, chh * .78, fs(5.5), '#6a6258', a);
  csFigure(cw * .28, chh * .84, fs(2), TERRA, a);
  const throwT = ramp(P, at('goliath', .3), at('goliath', .7));
  dot(lerp(cw * .32, cw * .62, throwT), lerp(chh * .66, chh * .45, throwT), fs(.9), STONE, a);
  csLine(cw * .1, chh * .9, cw * .9, chh * .9, STONE, a, 3);
  text('DAVID NEEDS THE WORLD', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE ARMY STILL HOLDS THE LINE', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('OUTSIDE SUPPORT DECIDES', fs(3), fs(4.5), { size: 3, a });
}
function sTutu(P) {
  const a = ramp(P, at('tutu', 0), at('tutu', .3)); if (a <= 0) return;
  const rise = ramp(P, at('tutu', .2), at('tutu', .9));
  csBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.8 - .42 * rise), fs(4.5), '#e8b34b', a);
  csHill(cw * .25, chh * .9, cw * .6, chh * .12, OLIVE, a * .55);
  csHill(cw * .78, chh * .9, cw * .55, chh * .1, OLIVE, a * .4);
  for (let i = 0; i < 6; i++) csFigure(cw * (.32 + i * .07), chh * .86, fs(1.7), i % 2 ? TERRA : OLIVE, a);
  text('SOLIDARITY · PRESSURE · MORALE', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text("NI'LIN, LIKE SOWETO", cw / 2, chh * .96, { size: 3, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sTelevision(P); sVillages(P); sBulldozers(P); sPrice(P); sAqel(P);
  sStretcher(P); sHill(P); sFuneral(P); sGoliath(P); sTutu(P);
  paperTop(.6);
});
