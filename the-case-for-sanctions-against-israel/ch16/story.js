/* story.js — The Case for Sanctions Against Israel, chapter 16 "Israel/Palestine and the Apartheid Analogy": one scene per step, drawn from P alone. */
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
function csStroke(x, y, w, h, col, a, lw) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw || 2.5; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
}
function csHouse(x, y, w, h, col, a) {
  csBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function csLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function csArrow(x1, y1, x2, y2, col, a, w) {
  csLine(x1, y1, x2, y2, col, a, w);
  const ang = Math.atan2(y2 - y1, x2 - x1), s = fs(1.6);
  csLine(x2, y2, x2 - Math.cos(ang - .5) * s, y2 - Math.sin(ang - .5) * s, col, a, w);
  csLine(x2, y2, x2 - Math.cos(ang + .5) * s, y2 - Math.sin(ang + .5) * s, col, a, w);
}

function sAnalogy(P) {
  const a = win(P, at('analogy', 0), at('analogy', .25), at('boundaries', 0), at('boundaries', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const t = ramp(P, at('analogy', .2), at('analogy', .8));
  // two facing panels
  csBox(cw * .08, chh * .3, cw * .32, chh * .34, TERRA, a * .85);
  csBox(cw * .6, chh * .3, cw * .32, chh * .34, STONE, a * .85);
  text('APARTHEID?', cw * .24, chh * .5, { size: 3.4, align: 'center', fill: PALE, a });
  text('DENIED', cw * .76, chh * .5, { size: 3.4, align: 'center', fill: PALE, a });
  // scale beam between them
  const tilt = (t - .5) * chh * .06;
  csLine(cw * .5, chh * .36, cw * .5, chh * .68, DEEP, a, 3);
  csLine(cw * .4, chh * .4 + tilt, cw * .6, chh * .4 - tilt, DEEP, a, 3);
  dot(cw * .5, chh * .36, fs(.8), DEEP, a);
  csFigure(cw * .24, chh * .86, fs(2.2), TERRA, a);
  csFigure(cw * .76, chh * .86, fs(2.2), '#3a3a32', a);
  text('INVOKED · DENOUNCED', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THREE DISTINCTIONS', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE ANALOGY', fs(3), fs(4.5), { size: 3, a });
}
function sBoundaries(P) {
  const a = win(P, at('boundaries', 0), at('boundaries', .25), at('definition', 0), at('definition', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const grow = ramp(P, at('boundaries', .2), at('boundaries', .85));
  // sea on the left, river on the right
  csBox(0, chh * .24, cw * .14, chh * .56, SKYBLUE, a * .7);
  csBox(cw * .86, chh * .24, cw * .05, chh * .56, SKYBLUE, a * .7);
  // Israel proper
  csBox(cw * .3, chh * .36, cw * .2, chh * .32, TERRA, a * .8);
  csStroke(cw * .3, chh * .36, cw * .2, chh * .32, DEEP, a, 2);
  // Greater Israel outline grows
  csStroke(cw * .3, chh * .3, cw * (.2 + .36 * grow), chh * (.32 + .12 * grow), RED, a, 3);
  // Greater Palestine: scattered dots outside
  const r = rng(16);
  for (let i = 0; i < 10; i++) {
    const t = ramp(P, at('boundaries', .3 + i * .05), at('boundaries', .5 + i * .05)); if (t <= 0) continue;
    dot(cw * (.08 + r() * .84), chh * (.28 + r() * .5), fs(.9), OLIVE, a * t);
  }
  text('WHICH ISRAEL?', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('PROPER · GREATER · GREATER PALESTINE', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THREE MAPS', fs(3), fs(4.5), { size: 3, a });
}
function sDefinition(P) {
  const a = win(P, at('definition', 0), at('definition', .25), at('citizens', 0), at('citizens', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const t = ramp(P, at('definition', .2), at('definition', .85));
  // two convention documents
  const d1x = lerp(cw * .14, cw * .24, t), d2x = lerp(cw * .62, cw * .52, t);
  csBox(d1x, chh * .3, cw * .24, chh * .36, '#ffffff', a);
  csStroke(d1x, chh * .3, cw * .24, chh * .36, STONE, a, 2);
  text('1973', d1x + cw * .12, chh * .44, { size: 4, align: 'center', fill: TERRA, a });
  text('APARTHEID', d1x + cw * .12, chh * .56, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  csBox(d2x, chh * .3, cw * .24, chh * .36, '#ffffff', a);
  csStroke(d2x, chh * .3, cw * .24, chh * .36, STONE, a, 2);
  text('1965', d2x + cw * .12, chh * .44, { size: 4, align: 'center', fill: TERRA, a });
  text('DISCRIMINATION', d2x + cw * .12, chh * .56, { size: 2.2, align: 'center', fill: '#3a3a32', a });
  // plus sign fading as they merge
  text('+', cw * .5, chh * .52, { size: 5, align: 'center', fill: RED, a: a * (1 - t) });
  text('CRIME AGAINST HUMANITY', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ONE GENERAL DEFINITION', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('WHAT IS APARTHEID?', fs(3), fs(4.5), { size: 3, a });
}
function sCitizens(P) {
  const a = win(P, at('citizens', 0), at('citizens', .25), at('histories', 0), at('histories', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const xs = [cw * .2, cw * .5, cw * .8];
  const labels = ['CITIZEN · VOTES', 'OCCUPIED · NO VOTE', 'REFUGEE · SHUT OUT'];
  const cols = [TERRA, STONE, RED];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('citizens', .2 + i * .12), at('citizens', .4 + i * .12)); if (t <= 0) continue;
    csBox(xs[i] - cw * .11, chh * .34, cw * .22, chh * .34, cols[i], a * t * .3);
    csStroke(xs[i] - cw * .11, chh * .34, cw * .22, chh * .34, cols[i], a * t, 2.5);
    csFigure(xs[i], chh * .62, fs(2.4), cols[i], a * t);
    text(labels[i], xs[i], chh * .8, { size: 2.2, align: 'center', fill: '#3a3a32', a: a * t });
  }
  // ballot box under first, wall before third
  csBox(xs[0] - fs(2.4), chh * .7, fs(4.8), fs(3), DEEP, a);
  csLine(xs[2] - cw * .14, chh * .3, xs[2] - cw * .14, chh * .72, DEEP, a, 5);
  text('THREE GROUPS · THREE STATUSES', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ONE SYSTEM OF CONTROL', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('WHO GETS WHAT RIGHTS?', fs(3), fs(4.5), { size: 3, a });
}
function sHistories(P) {
  const a = win(P, at('histories', 0), at('histories', .25), at('limbo', 0), at('limbo', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const t = ramp(P, at('histories', .2), at('histories', .85));
  // left: factory with workers (South Africa)
  csBox(cw * .08, chh * .44, cw * .3, chh * .28, STONE, a);
  csBox(cw * .13, chh * .32, cw * .05, chh * .12, STONE, a);
  for (let i = 0; i < 3; i++) csFigure(cw * (.15 + i * .07), chh * .82, fs(1.7), '#3a3a32', a);
  text('SOUTH AFRICA', cw * .23, chh * .28, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('LABOR IN · PEOPLE OUT', cw * .23, chh * .92, { size: 2.3, align: 'center', fill: '#3a3a32', a });
  // right: houses emptied, arrow out (Nakba)
  for (let i = 0; i < 3; i++) {
    const f = ramp(P, at('histories', .3 + i * .1), at('histories', .5 + i * .1));
    csHouse(cw * (.58 + i * .12), chh * .52, cw * .09, chh * .14, PALE, a * (1 - f * .7));
  }
  csArrow(cw * .62, chh * .8, cw * (.62 + .24 * t), chh * .8, RED, a, 3.5);
  csFigure(cw * (.6 + .22 * t), chh * .88, fs(1.7), RED, a);
  text('1948 · NAKBA', cw * .76, chh * .28, { size: 2.5, align: 'center', fill: RED, a });
  text('REMOVE THE OBSTACLE', cw * .76, chh * .92, { size: 2.3, align: 'center', fill: RED, a });
  csLine(cw * .5, chh * .26, cw * .5, chh * .86, STONE, a, 2);
  chip('TWO HISTORIES', fs(3), fs(4.5), { size: 3, a });
}
function sLimbo(P) {
  const a = win(P, at('limbo', 0), at('limbo', .25), at('special', 0), at('special', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  const t = ramp(P, at('limbo', .2), at('limbo', .85));
  // two closed doors
  csBox(cw * .14, chh * .34, cw * .18, chh * .42, '#4a5058', a);
  csBox(cw * .68, chh * .34, cw * .18, chh * .42, '#4a5058', a);
  dot(cw * .29, chh * .56, fs(.7), PALE, a); dot(cw * .71, chh * .56, fs(.7), PALE, a);
  text('ANNEX?', cw * .23, chh * .28, { size: 2.6, align: 'center', fill: PALE, a });
  text('EXPEL?', cw * .77, chh * .28, { size: 2.6, align: 'center', fill: PALE, a });
  // figure pacing between them
  const px = cw * (.5 + Math.sin(t * Math.PI * 2) * .1);
  csFigure(px, chh * .82, fs(2.6), PALE, a);
  text('?', px + fs(2), chh * .5, { size: 5, align: 'center', fill: SKYBLUE, a });
  text('1967 → LIMBO', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('NEITHER CITIZEN NOR FREE', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: SKYBLUE, a });
  chip('THE OCCUPATION', fs(3), fs(4.5), { size: 3, a });
}
function sSpecial(P) {
  const a = win(P, at('special', 0), at('special', .25), at('citizenship', 0), at('citizenship', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const cx = cw * .5, cy = chh * .54;
  const grow = ramp(P, at('special', .2), at('special', .85));
  // three interlocking rings
  ring(cx - fs(3.4), cy, fs(5.4 * grow), TERRA, 3, a);
  ring(cx + fs(3.4), cy, fs(5.4 * grow), RED, 3, a);
  ring(cx, cy - fs(4.6), fs(5.4 * grow), SKYBLUE, 3, a);
  text('DEMOCRACY', cx - fs(5), cy + fs(8), { size: 2.1, align: 'center', fill: TERRA, a });
  text('MILITARY RULE', cx + fs(5.4), cy + fs(8), { size: 2.1, align: 'center', fill: RED, a });
  text('EXCLUSION', cx, cy - fs(11.5), { size: 2.1, align: 'center', fill: '#3a3a32', a });
  text('"APARTHEID OF A SPECIAL TYPE"', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NOT IDENTICAL — A FAMILY RESEMBLANCE', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE VERDICT', fs(3), fs(4.5), { size: 3, a });
}
function sCitizenship(P) {
  const a = win(P, at('citizenship', 0), at('citizenship', .25), at('borders', 0), at('borders', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const t = ramp(P, at('citizenship', .2), at('citizenship', .85));
  // gate in the middle
  csBox(cw * .46, chh * .3, cw * .08, chh * .44, DEEP, a);
  csBox(cw * .44, chh * .26, cw * .12, chh * .06, DEEP, a);
  // green arrows flowing in from the left (world)
  for (let i = 0; i < 3; i++) {
    const f = ramp(P, at('citizenship', .25 + i * .12), at('citizenship', .5 + i * .12)); if (f <= 0) continue;
    const y = chh * (.42 + i * .1);
    csArrow(cw * .1, y, cw * (.1 + .34 * f), y, TERRA, a, 3);
  }
  text('OPEN TO JEWS WORLDWIDE', cw * .24, chh * .26, { size: 2.4, align: 'center', fill: TERRA, a });
  // red blocked arrow from the right
  csArrow(cw * .9, chh * .52, cw * (.9 - .3 * t), chh * .52, RED, a, 3);
  csLine(cw * .58, chh * .38, cw * .58, chh * .66, RED, a, 5);
  text('CLOSED TO OCCUPIED PALESTINIANS', cw * .76, chh * .26, { size: 2.4, align: 'center', fill: RED, a });
  csFigure(cw * .2, chh * .86, fs(2), TERRA, a);
  csFigure(cw * .8, chh * .86, fs(2), RED, a);
  text('INSIDERS · OUTSIDERS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ONE GATE, TWO RULES', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('CITIZENSHIP', fs(3), fs(4.5), { size: 3, a });
}
function sBorders(P) {
  const a = win(P, at('borders', 0), at('borders', .25), at('demography', 0), at('demography', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const t = ramp(P, at('borders', .2), at('borders', .85));
  // Green Line: dashed vertical
  ctx.globalAlpha = a; ctx.strokeStyle = OLIVE; ctx.lineWidth = 3; ctx.setLineDash([fs(1.6), fs(1.2)]);
  ctx.beginPath(); ctx.moveTo(cw * .42, chh * .26); ctx.lineTo(cw * .42, chh * .78); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('GREEN LINE', cw * .42, chh * .84, { size: 2.3, align: 'center', fill: OLIVE, a });
  // houses on both sides
  csHouse(cw * .16, chh * .5, cw * .12, chh * .16, PALE, a);
  csHouse(cw * .62 + cw * .08 * t, chh * .5, cw * .12, chh * .16, PALE, a);
  // soldiers/settler arrow crossing outward
  csArrow(cw * .44, chh * .38, cw * (.44 + .3 * t), chh * .38, TERRA, a, 3.5);
  text('SETTLERS · SOLDIERS OUT', cw * .62, chh * .32, { size: 2.3, align: 'center', fill: TERRA, a });
  // blocked arrow inward
  csArrow(cw * .8, chh * .64, cw * (.8 - .3 * t), chh * .64, RED, a, 3.5);
  csLine(cw * .46, chh * .56, cw * .46, chh * .72, RED, a, 5);
  text('PALESTINIANS BLOCKED', cw * .64, chh * .76, { size: 2.3, align: 'center', fill: RED, a });
  text('BLURRED, ONE-WAY BORDERS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  chip('TWO MODES OF RULE', fs(3), fs(4.5), { size: 3, a });
}
function sDemography(P) {
  const a = win(P, at('demography', 0), at('demography', .25), at('labor', 0), at('labor', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const grow = ramp(P, at('demography', .2), at('demography', .85));
  // population bars
  const bx = cw * .18, bw = cw * .28;
  csBox(bx, chh * .78 - chh * .42 * grow, bw, chh * .42 * grow, TERRA, a * .85);
  csBox(bx + cw * .36, chh * .78 - chh * .3 * grow, bw, chh * .3 * grow, STONE, a * .85);
  csLine(cw * .12, chh * .78, cw * .88, chh * .78, DEEP, a, 2.5);
  text('MAJORITY', bx + bw / 2, chh * .86, { size: 2.4, align: 'center', fill: TERRA, a });
  text('MINORITY', bx + cw * .36 + bw / 2, chh * .86, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  // watchful eye above
  const ex = cw * .5, ey = chh * .3;
  ctx.globalAlpha = a; ctx.strokeStyle = DEEP; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.ellipse(ex, ey, fs(5), fs(2.6), 0, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
  dot(ex, ey, fs(1.5), RED, a);
  text('A JEWISH DEMOGRAPHIC STATE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('FEAR OF MINORITY STATUS SHAPES POLICY', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('DEMOGRAPHY', fs(3), fs(4.5), { size: 3, a });
}
function sLabor(P) {
  const a = win(P, at('labor', 0), at('labor', .25), at('catalyst', 0), at('catalyst', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const t = ramp(P, at('labor', .2), at('labor', .85));
  // left: SA factory, many workers, crack grows
  csBox(cw * .08, chh * .42, cw * .32, chh * .3, STONE, a);
  for (let i = 0; i < 4; i++) csFigure(cw * (.13 + i * .07), chh * .84, fs(1.6), '#3a3a32', a);
  csLine(cw * .24, chh * .42, cw * (.24 + .03 * t), chh * (.42 + .3 * t), RED, a, 3);
  text('SOUTH AFRICA NEEDED', cw * .24, chh * .28, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('BLACK LABOR → LIABILITY', cw * .24, chh * .92, { size: 2.3, align: 'center', fill: RED, a });
  // right: Israel factory, workers swapped out
  csBox(cw * .6, chh * .42, cw * .32, chh * .3, TERRA, a * .8);
  for (let i = 0; i < 3; i++) {
    const f = ramp(P, at('labor', .35 + i * .12), at('labor', .6 + i * .12));
    csFigure(cw * (.66 + i * .08), chh * .84, fs(1.6), '#3a3a32', a * (1 - f));
    csFigure(cw * (.66 + i * .08), chh * .84, fs(1.6), SKYBLUE, a * f);
  }
  text('ISRAEL REPLACED', cw * .76, chh * .28, { size: 2.4, align: 'center', fill: TERRA, a });
  text('PALESTINIAN LABOR', cw * .76, chh * .92, { size: 2.3, align: 'center', fill: TERRA, a });
  csLine(cw * .5, chh * .26, cw * .5, chh * .86, STONE, a, 2);
  chip('THE ECONOMIC DIFFERENCE', fs(3), fs(4.5), { size: 3, a });
}
function sCatalyst(P) {
  const a = win(P, at('catalyst', 0), at('catalyst', .25), at('pressure', 0), at('pressure', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const t = ramp(P, at('catalyst', .2), at('catalyst', .85));
  // mixed street
  for (let i = 0; i < 4; i++) csHouse(cw * (.1 + i * .2), chh * .52, cw * .13, chh * .18, PALE, a);
  csTree(cw * .18, chh * .84, fs(3.6), OLIVE, a); csTree(cw * .84, chh * .84, fs(3.6), OLIVE, a);
  // two figures meeting in the middle
  const meet = cw * (.5 - .08 * t), meet2 = cw * (.5 + .08 * t);
  csFigure(meet, chh * .84, fs(2.2), TERRA, a);
  csFigure(meet2, chh * .84, fs(2.2), STONE, a);
  // small tents (2011)
  for (let i = 0; i < 3; i++) {
    const f = ramp(P, at('catalyst', .4 + i * .1), at('catalyst', .6 + i * .1)); if (f <= 0) continue;
    const x = cw * (.3 + i * .16);
    ctx.globalAlpha = a * f; ctx.fillStyle = SKYBLUE; ctx.beginPath();
    ctx.moveTo(x - fs(2.4), chh * .72); ctx.lineTo(x, chh * .62); ctx.lineTo(x + fs(2.4), chh * .72); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  text('HAIFA · JAFFA · ACRE', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('BILINGUAL CITIZENS AS CATALYSTS', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('A BRIDGE BETWEEN WORLDS', fs(3), fs(4.5), { size: 3, a });
}
function sPressure(P) {
  const a = ramp(P, at('pressure', 0), at('pressure', .3)); if (a <= 0) return;
  const t = ramp(P, at('pressure', .2), at('pressure', .9));
  csBg('#f7ecd2', '#e9d9bd');
  // sun rising
  dot(cw * .5, chh * (.8 - .44 * t), fs(4.5), '#e8b34b', a);
  // two arrows squeezing inward: internal + external
  csArrow(cw * .08, chh * .55, cw * (.08 + .24 * t), chh * .55, TERRA, a, 4);
  csArrow(cw * .92, chh * .55, cw * (.92 - .24 * t), chh * .55, RED, a, 4);
  text('INSIDE', cw * .2, chh * .46, { size: 2.4, align: 'center', fill: TERRA, a });
  text('OUTSIDE', cw * .8, chh * .46, { size: 2.4, align: 'center', fill: RED, a });
  // keystone block in the middle
  csBox(cw * .44, chh * .48, cw * .12, chh * .14, DEEP, a);
  text('PRESSURE INSIDE AND OUTSIDE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE STATUS QUO IS UNSTABLE', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('PROSPECTS', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sAnalogy(P); sBoundaries(P); sDefinition(P); sCitizens(P); sHistories(P); sLimbo(P);
  sSpecial(P); sCitizenship(P); sBorders(P); sDemography(P); sLabor(P); sCatalyst(P);
  sPressure(P);
  paperTop(.6);
});
