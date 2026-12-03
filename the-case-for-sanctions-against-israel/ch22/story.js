/* story.js — The Case for Sanctions Against Israel, ch22 "Boycott Israel" (Neve Gordon): one scene per step, drawn from P alone. */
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

function sHeadlines(P) {
  const a = win(P, at('headlines', 0), at('headlines', .25), at('charge', 0), at('charge', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('headlines', .15 + i * .15), at('headlines', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.12 + i * .27), y = chh * (.32 + (i % 2) * .08);
    csBox(x, y, cw * .22, chh * .34, '#ffffff', a * t);
    csBox(x + fs(1.5), y + fs(2), cw * .17, fs(2.2), RED, a * t * .85);
    for (let j = 0; j < 4; j++) csBox(x + fs(1.5), y + fs(6) + j * fs(2.6), cw * (.17 - j * .015), fs(1.1), STONE, a * t * .7);
  }
  text('ANGRY HEADLINES · THAT SUMMER', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('FILMS PULLED · SINGER UNDER FIRE', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE BOYCOTT SPREADS', fs(3), fs(4.5), { size: 3, a });
}
function sCharge(P) {
  const a = win(P, at('charge', 0), at('charge', .25), at('crossroads', 0), at('crossroads', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const t1 = ramp(P, at('charge', .2), at('charge', .5)), t2 = ramp(P, at('charge', .45), at('charge', .75));
  csBox(cw * .14, chh * .34, cw * .3, chh * .3, '#ffffff', a * t1);
  text('ANTI-SEMITISM?', cw * .29, chh * .5, { size: 2.8, align: 'center', fill: RED, a: a * t1 });
  csBox(cw * .56, chh * .34, cw * .3, chh * .3, '#ffffff', a * t2);
  text('WHY NOT CHINA?', cw * .71, chh * .5, { size: 2.8, align: 'center', fill: RED, a: a * t2 });
  csFigure(cw * .5, chh * .86, fs(2.4), TERRA, a);
  text('TWO CHARGES PINNED ON', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('EVEN PEACE ACTIVISTS HESITATE', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE OBJECTIONS', fs(3), fs(4.5), { size: 3, a });
}
function sCrossroads(P) {
  const a = win(P, at('crossroads', 0), at('crossroads', .25), at('apartheid', 0), at('apartheid', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  dot(cw * .84, chh * .2, fs(3.2), '#e8b34b', a);
  csBox(0, chh * .78, cw, chh * .22, OLIVE, a * .4);
  csLine(cw * .5, chh * .55, cw * .3, chh * .95, STONE, a, 5);
  csLine(cw * .5, chh * .55, cw * .72, chh * .95, STONE, a, 5);
  csTree(cw * .14, chh * .8, fs(4), OLIVE, a); csTree(cw * .9, chh * .8, fs(4), OLIVE, a);
  csFigure(cw * .42, chh * .86, fs(2.6), TERRA, a);
  csFigure(cw * .56, chh * .88, fs(1.5), OLIVE, a); csFigure(cw * .63, chh * .88, fs(1.3), OLIVE, a);
  text('A HISTORIC CROSSROADS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('SAVED FROM ITSELF', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('TWO BOYS IN THE YARD', fs(3), fs(4.5), { size: 3, a });
}
function sApartheid(P) {
  const a = win(P, at('apartheid', 0), at('apartheid', .25), at('question', 0), at('question', .25)); if (a <= 0) return;
  csBg(DEEP, '#1d2a1d');
  const t = ramp(P, at('apartheid', .2), at('apartheid', .7));
  csBox(cw * .18, chh * .3, cw * .28, chh * .42, TERRA, a * t * .75);
  csBox(cw * .54, chh * .3, cw * .28, chh * .42, STONE, a * t * .75);
  csLine(cw * .5, chh * .28, cw * .5, chh * .74, PALE, a, 3);
  text('CITIZENS', cw * .32, chh * .52, { size: 2.8, align: 'center', fill: PALE, a: a * t });
  text('STATELESS', cw * .68, chh * .52, { size: 2.8, align: 'center', fill: PALE, a: a * t });
  text('JORDAN → MEDITERRANEAN · 42+ YEARS', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: PALE, a });
  text('TWO LEGAL SYSTEMS, ONE LAND', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('AN APARTHEID STATE', fs(3), fs(4.5), { size: 3, a });
}
function sQuestion(P) {
  const a = win(P, at('question', 0), at('question', .25), at('onestate', 0), at('onestate', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  dot(cw * .84, chh * .18, fs(2.4), PALE, a * .9);
  csHouse(cw * .2, chh * .58, cw * .2, chh * .2, PALE, a);
  csHouse(cw * .62, chh * .58, cw * .2, chh * .2, PALE, a * .85);
  text('?', cw * .5, chh * .44, { size: 7, align: 'center', fill: '#e8b34b', a });
  csFigure(cw * .3, chh * .88, fs(1.5), TERRA, a); csFigure(cw * .7, chh * .88, fs(1.5), OLIVE, a);
  text('THE SLEEPLESS QUESTION', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('NOT IN APARTHEID — EITHER CHILD', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('AS PARENT AND CITIZEN', fs(3), fs(4.5), { size: 3, a });
}
function sOnestate(P) {
  const a = win(P, at('onestate', 0), at('onestate', .25), at('twostate', 0), at('twostate', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const grow = ramp(P, at('onestate', .2), at('onestate', .8));
  ring(cw * .5, chh * .55, fs(6 + 4 * grow), TERRA, 3, a);
  for (let i = 0; i < 8; i++) {
    const t = ramp(P, at('onestate', .2 + i * .07), at('onestate', .35 + i * .07)); if (t <= 0) continue;
    const ang = i * Math.PI / 4;
    dot(cw * .5 + Math.cos(ang) * fs(7.5), chh * .55 + Math.sin(ang) * fs(7.5), fs(1.2), i % 2 ? OLIVE : TERRA, a * t);
  }
  text('1', cw * .5, chh * .6, { size: 7, align: 'center', fill: '#3a3a32', a });
  text('ONE STATE · CITIZENSHIP FOR ALL', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('END OF THE JEWISH STATE', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: RED, a });
  chip('FIRST MORAL WAY', fs(3), fs(4.5), { size: 3, a });
}
function sTwostate(P) {
  const a = win(P, at('twostate', 0), at('twostate', .25), at('ground', 0), at('ground', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const split = ramp(P, at('twostate', .2), at('twostate', .8));
  csBox(cw * .2 - cw * .06 * split, chh * .34, cw * .26, chh * .38, TERRA, a * .65);
  csBox(cw * .54 + cw * .06 * split, chh * .34, cw * .26, chh * .38, OLIVE, a * .65);
  text('ISRAEL', cw * .33 - cw * .06 * split, chh * .55, { size: 2.8, align: 'center', fill: PALE, a });
  text('PALESTINE', cw * .67 + cw * .06 * split, chh * .55, { size: 2.8, align: 'center', fill: PALE, a });
  csLine(cw * .5, chh * .3, cw * .5, chh * .76, RED, a * split, 3);
  text('TWO STATES · PRE-1967 BORDERS', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('JERUSALEM DIVIDED · LIMITED RETURN', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('SECOND MORAL WAY', fs(3), fs(4.5), { size: 3, a });
}
function sGround(P) {
  const a = win(P, at('ground', 0), at('ground', .25), at('drift', 0), at('drift', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const r = rng(22);
  for (let i = 0; i < 26; i++) {
    const t = ramp(P, at('ground', .15 + i * .02), at('ground', .3 + i * .02)); if (t <= 0) continue;
    dot(cw * (.12 + r() * .76), chh * (.36 + r() * .42), fs(1.1), i % 2 ? TERRA : OLIVE, a * t);
  }
  csLine(cw * .12, chh * .82, cw * .88, chh * .82, STONE, a, 2);
  text('GEOGRAPHY: ALREADY ENMESHED', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('IDEOLOGY: UNDER 1% FOR BINATIONALISM', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('ON THE GROUND', fs(3), fs(4.5), { size: 3, a });
}
function sDrift(P) {
  const a = win(P, at('drift', 0), at('drift', .25), at('bilbao', 0), at('bilbao', .25)); if (a <= 0) return;
  csBg('#d9d3c4', SAND);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('drift', .15 + i * .1), at('drift', .32 + i * .1)); if (t <= 0) continue;
    csHouse(cw * (.1 + i * .14), chh * .62 - chh * .06 * t, cw * .1, chh * .13 * t, PALE, a * t);
  }
  const shrink = ramp(P, at('drift', .3), at('drift', .85));
  csFigure(cw * .82, chh * .84, fs(2.6 - 1.4 * shrink), OLIVE, a * (1 - shrink * .5));
  csLine(cw * .14, chh * .88, cw * .86, chh * (.88 - .12 * shrink), RED, a, 3);
  text('SETTLERS MULTIPLY · PEACE CAMP FADES', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('WORDS ALONE CHANGE NOTHING', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE DRIFT RIGHTWARD', fs(3), fs(4.5), { size: 3, a });
}
function sBilbao(P) {
  const a = win(P, at('bilbao', 0), at('bilbao', .25), at('generation', 0), at('generation', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  for (let i = 0; i < 10; i++) {
    const t = ramp(P, at('bilbao', .15 + i * .06), at('bilbao', .3 + i * .06)); if (t <= 0) continue;
    dot(cw * (.14 + i * .08), chh * .58, fs(1.5), TERRA, a * t);
    text(String(i + 1), cw * (.14 + i * .08), chh * .7, { size: 2.2, align: 'center', fill: '#3a3a32', a: a * t });
  }
  csLine(cw * .14, chh * .58, cw * .86, chh * .58, STONE, a * .6, 2);
  csFigure(cw * .3, chh * .88, fs(2), TERRA, a); csFigure(cw * .7, chh * .88, fs(2), OLIVE, a);
  text('BDS 2005 · BILBAO 2008 · TEN POINTS', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('GRADUAL · SUSTAINABLE PRESSURE', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE CAMPAIGN HE BACKS', fs(3), fs(4.5), { size: 3, a });
}
function sGeneration(P) {
  const a = ramp(P, at('generation', 0), at('generation', .3)); if (a <= 0) return;
  const rise = ramp(P, at('generation', .2), at('generation', .9));
  csBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.8 - .44 * rise), fs(4.5), '#e8b34b', a);
  csHill(cw * .25, chh * .9, cw * .6, chh * .12, STONE, a * .6);
  csHill(cw * .78, chh * .9, cw * .55, chh * .1, STONE, a * .45);
  for (let i = 0; i < 6; i++) csFigure(cw * (.32 + i * .07), chh * .88, fs(1.4), i % 2 ? OLIVE : TERRA, a);
  text('NOTHING ELSE HAS WORKED', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE NEXT GENERATION, WITHOUT APARTHEID', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('MASSIVE PRESSURE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sHeadlines(P); sCharge(P); sCrossroads(P); sApartheid(P); sQuestion(P); sOnestate(P);
  sTwostate(P); sGround(P); sDrift(P); sBilbao(P); sGeneration(P);
  paperTop(.6);
});
