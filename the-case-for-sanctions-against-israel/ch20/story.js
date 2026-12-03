/* story.js — The Case for Sanctions Against Israel, ch20 "The Boycott Will Work: An Israeli Perspective" by Ilan Pappe: one scene per step, drawn from P alone. */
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
function csHouse(x, y, w, h, col, a) {
  csBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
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
function csBook(x, y, w, h, col, a) {
  csBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  csLine(x + w * .5, y, x + w * .5, y + h, STONE, a, 2);
}

function sWithin(P) {
  const a = win(P, at('within', 0), at('within', .25), at('defeat', 0), at('defeat', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  csBook(cw * .18, chh * .34, cw * .3, chh * .34, '#ffffff', a);
  csFigure(cw * .64, chh * .8, fs(2.6), TERRA, a);
  csFigure(cw * .76, chh * .8, fs(2.6), OLIVE, a);
  csLine(cw * .48, chh * .5, cw * .6, chh * .58, STONE, a, 2.5);
  text('CHANGE FROM WITHIN', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('PARTIES · INSTITUTES · DIALOGUE', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('MOST OF AN ADULT LIFE', fs(3), fs(4.5), { size: 3, a });
}
function sDefeat(P) {
  const a = win(P, at('defeat', 0), at('defeat', .25), at('ideology', 0), at('ideology', .25)); if (a <= 0) return;
  csBg('#d9d3c4', '#b8b0a0');
  const sink = ramp(P, at('defeat', .2), at('defeat', .85));
  dot(cw * .5, chh * (.3 + .35 * sink), fs(3.6), '#e8b34b', a * (1 - sink * .5));
  csHill(cw * .5, chh * .9, cw * .85, chh * .14, STONE, a * .6);
  csFigure(cw * .5, chh * .86, fs(2.4), DEEP, a);
  text('AN ADMISSION OF DEFEAT', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('FEAR DELAYED THE CONCLUSION', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('ALMOST THIRTY YEARS', fs(3), fs(4.5), { size: 3, a });
}
function sIdeology(P) {
  const a = win(P, at('ideology', 0), at('ideology', .25), at('prisons', 0), at('prisons', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csBox(cw * .14, chh * .3, cw * .3, chh * .4, STONE, a * .5);
  csBox(cw * .56, chh * .3, cw * .3, chh * .4, OLIVE, a * .5);
  const merge = ramp(P, at('ideology', .3), at('ideology', .85));
  csBox(cw * (.35 - .05 * merge), chh * .38, cw * (.3 + .1 * merge), chh * .28, TERRA, a * merge * .8);
  text('COLONIALISM', cw * .29, chh * .82, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('ROMANTIC NATIONALISM', cw * .71, chh * .82, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('NOT ONE POLICY — AN IDEOLOGY', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('SINCE 1948', fs(3), fs(4.5), { size: 3, a });
}
function sPrisons(P) {
  const a = win(P, at('prisons', 0), at('prisons', .25), at('peaceprocess', 0), at('peaceprocess', .25)); if (a <= 0) return;
  csBg('#232a22', DEEP);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('prisons', .2 + i * .12), at('prisons', .38 + i * .12)); if (t <= 0) continue;
    const x = cw * (.13 + i * .2), y = chh * (.38 + (i % 2) * .16);
    ctx.globalAlpha = a * t; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, cw * .15, chh * .18); ctx.globalAlpha = 1;
    csFigure(x + cw * .075, y + chh * .16, fs(1.4), PALE, a * t);
  }
  text('1948: 80% · 1967: THE REST', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('BANTUSTANS · BESIEGED CANTONS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('ENCLAVED', fs(3), fs(4.5), { size: 3, a });
}
function sPeaceprocess(P) {
  const a = win(P, at('peaceprocess', 0), at('peaceprocess', .25), at('condition', 0), at('condition', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  for (let i = 0; i < 9; i++) {
    const t = ramp(P, at('peaceprocess', .15 + i * .08), at('peaceprocess', .3 + i * .08)); if (t <= 0) continue;
    csHouse(cw * (.08 + i * .1), chh * .66, cw * .07, chh * .13 * t, PALE, a * t);
  }
  csBox(0, chh * .82, cw, chh * .18, OLIVE, a * .3);
  text('DIPLOMACY SINCE 1936', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('UNDER 10% → OVER 90%', cw / 2, chh * .92, { size: 3, align: 'center', fill: TERRA, a });
  chip('SETTLEMENTS GROW', fs(3), fs(4.5), { size: 3, a });
}
function sCondition(P) {
  const a = win(P, at('condition', 0), at('condition', .25), at('blame', 0), at('blame', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  csBox(cw * .16, chh * .3, cw * .68, chh * .16, STONE, a * .6);
  text('FIRST: SECURITY + RECOGNITION', cw / 2, chh * .42, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  const watch = ramp(P, at('condition', .3), at('condition', .85));
  ring(cw * .5, chh * .68, fs(2 + 3 * watch), SKYBLUE, 2, a * .8);
  dot(cw * .5, chh * .68, fs(1.4), DEEP, a);
  text('WITHDRAWAL, CONDITIONAL', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE ARMY STILL WATCHES', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('BLOCS · BORDERS · WALLS', fs(3), fs(4.5), { size: 3, a });
}
function sBlame(P) {
  const a = win(P, at('blame', 0), at('blame', .25), at('pressure', 0), at('pressure', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  csFigure(cw * .3, chh * .8, fs(2.6), TERRA, a);
  csFigure(cw * .7, chh * .8, fs(2.6), OLIVE, a);
  csLine(cw * .36, chh * .58, cw * .62, chh * .5, RED, a, 3.5);
  text('"STUBBORN"', cw * .5, chh * .36, { size: 3.6, align: 'center', fill: RED, a });
  text('REFUSAL BECOMES THE EXCUSE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('UNILATERAL POLICIES FOLLOW', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('WHO IS BLAMED?', fs(3), fs(4.5), { size: 3, a });
}
function sPressure(P) {
  const a = win(P, at('pressure', 0), at('pressure', .25), at('bds', 0), at('bds', .25)); if (a <= 0) return;
  csBg('#cfe0ea', SAND);
  csBox(cw * .36, chh * .3, cw * .28, chh * .2, STONE, a);
  const press = ramp(P, at('pressure', .2), at('pressure', .85));
  csLine(cw * .5, chh * .18, cw * .5, chh * (.18 + .1 * press), TERRA, a, 5);
  csFigure(cw * .3, chh * .84, fs(2.2), OLIVE, a);
  csFigure(cw * .7, chh * .84, fs(2.2), TERRA, a);
  csLine(cw * .36, chh * .72, cw * .64, chh * .72, OLIVE, a * press, 3);
  text('END OCCUPATION FIRST', cw / 2, chh * .58, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('PRESSURE TRIGGERS NEGOTIATION', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('BETWEEN EQUALS', fs(3), fs(4.5), { size: 3, a });
}
function sBds(P) {
  const a = win(P, at('bds', 0), at('bds', .25), at('redline', 0), at('redline', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const pts = [[.2, .4], [.38, .65], [.55, .35], [.72, .6], [.85, .42], [.48, .78]];
  for (let i = 0; i < pts.length; i++) {
    const t = ramp(P, at('bds', .15 + i * .1), at('bds', .3 + i * .1)); if (t <= 0) continue;
    dot(cw * pts[i][0], chh * pts[i][1], fs(1.7), OLIVE, a * t);
    ring(cw * pts[i][0], chh * pts[i][1], fs(2.8), TERRA, 1.5, a * t * .6);
  }
  text('A CALL FROM CIVIL SOCIETY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NO SINGLE CENTER', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE BDS CAMPAIGN', fs(3), fs(4.5), { size: 3, a });
}
function sRedline(P) {
  const a = win(P, at('redline', 0), at('redline', .25), at('campuses', 0), at('campuses', .25)); if (a <= 0) return;
  csBg('#232a22', DEEP);
  const cross = ramp(P, at('redline', .2), at('redline', .85));
  csLine(cw * .5, chh * .22, cw * .5, chh * .82, RED, a, 4);
  csFigure(cw * (.42 + .16 * cross), chh * .78, fs(2.6), PALE, a);
  for (let i = 0; i < 4; i++) csFigure(cw * (.14 + i * .09), chh * .78, fs(2), STONE, a * .7);
  text('THE FINAL RED LINE', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('FAREWELL TO THE TRIBE — OR COMPLICITY', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('DRASTIC FOR AN ISRAELI', fs(3), fs(4.5), { size: 3, a });
}
function sCampuses(P) {
  const a = win(P, at('campuses', 0), at('campuses', .25), at('pariah', 0), at('pariah', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csBox(0, chh * .78, cw, chh * .22, OLIVE, a * .45);
  csHouse(cw * .36, chh * .42, cw * .28, chh * .3, PALE, a);
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('campuses', .2 + i * .08), at('campuses', .35 + i * .08)); if (t <= 0) continue;
    csFigure(cw * (.16 + i * .11), chh * .9, fs(1.8), i % 3 ? OLIVE : TERRA, a * t);
  }
  text('GOVERNMENTS WILL NOT LEAD', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('CIVIL SOCIETY DOES', cw / 2, chh * .96, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('CAMPUSES · COALITIONS', fs(3), fs(4.5), { size: 3, a });
}
function sPariah(P) {
  const a = ramp(P, at('pariah', 0), at('pariah', .3)); if (a <= 0) return;
  const rise = ramp(P, at('pariah', .2), at('pariah', .9));
  csBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.72 - .38 * rise), fs(4.2), '#e8b34b', a);
  csLine(cw * .16, chh * .78, cw * .84, chh * .78, TERRA, a, 5);
  csFigure(cw * .42, chh * .74, fs(1.8), OLIVE, a);
  csFigure(cw * .58, chh * .74, fs(1.8), TERRA, a);
  text('A BRIDGE TO A WIDER PUBLIC', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('END THE OCCUPATION · PREVENT ANOTHER NAKBA', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sWithin(P); sDefeat(P); sIdeology(P); sPrisons(P); sPeaceprocess(P); sCondition(P);
  sBlame(P); sPressure(P); sBds(P); sRedline(P); sCampuses(P); sPariah(P);
  paperTop(.6);
});
