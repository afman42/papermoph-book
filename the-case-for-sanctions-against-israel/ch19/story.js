/* story.js — The Case for Sanctions Against Israel, ch19 "Israel: Boycott, Divest, Sanction" by Naomi Klein: one scene per step, drawn from P alone. */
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

function sTime(P) {
  const a = win(P, at('time', 0), at('time', .25), at('call', 0), at('call', .25)); if (a <= 0) return;
  csBg('#f7ecd2', SAND);
  dot(cw * .5, chh * .3, fs(4), '#e8b34b', a);
  const rise = ramp(P, at('time', .2), at('time', .85));
  csBox(cw * .22, chh * (.72 - .18 * rise), cw * .56, chh * .16, TERRA, a);
  text('IT IS TIME', cw / 2, chh * (.82 - .18 * rise), { size: 4, align: 'center', fill: PALE, a });
  for (let i = 0; i < 6; i++) csFigure(cw * (.18 + i * .13), chh * .94, fs(1.7), OLIVE, a);
  text('THE MOVEMENT THAT ENDED APARTHEID', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  chip('LONG PAST TIME', fs(3), fs(4.5), { size: 3, a });
}
function sCall(P) {
  const a = win(P, at('call', 0), at('call', .25), at('letter', 0), at('letter', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const bx = cw * .28, by = chh * .3, bw = cw * .44, bh = chh * .42;
  csBox(bx, by, bw, bh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = TERRA; ctx.lineWidth = 2.5; ctx.strokeRect(bx, by, bw, bh); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('call', .2 + i * .1), at('call', .35 + i * .1)); if (t <= 0) continue;
    csLine(bx + fs(2), by + fs(4 + i * 3.2), bx + bw - fs(2), by + fs(4 + i * 3.2), STONE, a * t, 2);
  }
  text('JULY 2005', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('PEOPLE OF CONSCIENCE, EVERYWHERE', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE BDS CALL', fs(3), fs(4.5), { size: 3, a });
}
function sLetter(P) {
  const a = win(P, at('letter', 0), at('letter', .25), at('carrots', 0), at('carrots', .25)); if (a <= 0) return;
  csBg('#232a22', DEEP);
  dot(cw * .84, chh * .18, fs(2.6), PALE, a * .9);
  for (let i = 0; i < 10; i++) {
    const t = ramp(P, at('letter', .15 + i * .06), at('letter', .3 + i * .06)); if (t <= 0) continue;
    csFigure(cw * (.12 + i * .085), chh * .8, fs(1.8), PALE, a * t);
  }
  csBox(cw * .34, chh * .34, cw * .32, chh * .22, PALE, a);
  text('500', cw * .5, chh * .5, { size: 5, align: 'center', fill: TERRA, a });
  text('ISRAELIS WRITE TO AMBASSADORS', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('THIS BACKING MUST STOP', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('UNDER BOMBARDMENT', fs(3), fs(4.5), { size: 3, a });
}
function sCarrots(P) {
  const a = win(P, at('carrots', 0), at('carrots', .25), at('sticks', 0), at('sticks', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('carrots', .2 + i * .12), at('carrots', .38 + i * .12)); if (t <= 0) continue;
    const x = cw * (.16 + i * .22);
    csBox(x, chh * .36, cw * .16, chh * .3 * t, i % 2 ? OLIVE : '#e07b2e', a * t * .85);
  }
  csHill(cw * .5, chh * .9, cw * .8, chh * .12, STONE, a * .5);
  text('"CONSTRUCTIVE ENGAGEMENT"', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('AID · WEAPONS · TRADE DEALS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('OBJECTION 1: IT WILL ALIENATE', fs(3), fs(4.5), { size: 3, a });
}
function sSticks(P) {
  const a = win(P, at('sticks', 0), at('sticks', .25), at('echoes', 0), at('echoes', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const up = ramp(P, at('sticks', .2), at('sticks', .85));
  csLine(cw * .15, chh * .78, cw * .85, chh * .78, STONE, a, 2.5);
  csLine(cw * .15, chh * .78, cw * .85, chh * (.78 - .4 * up), OLIVE, a, 4);
  dot(cw * .85, chh * (.78 - .4 * up), fs(1.6), OLIVE, a);
  text('+10.7%', cw * .72, chh * .3, { size: 4.5, align: 'center', fill: OLIVE, a });
  text('WAR, AT NO COST', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('WHEN CARROTS FAIL, STICKS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('TEL AVIV INDEX · 7 DAYS', fs(3), fs(4.5), { size: 3, a });
}
function sEchoes(P) {
  const a = win(P, at('echoes', 0), at('echoes', .25), at('tactic', 0), at('tactic', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const cols = [OLIVE, SKYBLUE, '#e07b2e', RED];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('echoes', .2 + i * .12), at('echoes', .38 + i * .12)); if (t <= 0) continue;
    csBox(cw * (.14 + i * .19), chh * .34, cw * .15, chh * .24, cols[i], a * t * .75);
  }
  csLine(cw * .1, chh * .72, cw * .9, chh * .72, STONE, a, 3);
  text('COLOR-CODED PERMITS · SETTLER ROADS', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('"INFINITELY WORSE THAN APARTHEID"', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('OBJECTION 2: NOT SOUTH AFRICA', fs(3), fs(4.5), { size: 3, a });
}
function sTactic(P) {
  const a = win(P, at('tactic', 0), at('tactic', .25), at('dialogue', 0), at('dialogue', .25)); if (a <= 0) return;
  csBg('#cfe0ea', SAND);
  csHill(cw * .3, chh * .8, cw * .55, chh * .18, STONE, a * .6);
  csHill(cw * .74, chh * .8, cw * .5, chh * .14, STONE, a * .45);
  const grow = ramp(P, at('tactic', .2), at('tactic', .85));
  ring(cw * .5, chh * .52, fs(3 + 4 * grow), TERRA, 3, a);
  dot(cw * .5, chh * .52, fs(1.2), TERRA, a);
  text('WHY SINGLE OUT ISRAEL?', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('SMALL · TRADE-DEPENDENT · COULD WORK', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('OBJECTION 3: A TACTIC, NOT DOGMA', fs(3), fs(4.5), { size: 3, a });
}
function sDialogue(P) {
  const a = win(P, at('dialogue', 0), at('dialogue', .25), at('phones', 0), at('phones', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csBook(cw * .14, chh * .34, cw * .26, chh * .36, '#8a6f4d', a);
  csBook(cw * .6, chh * .34, cw * .26, chh * .36, OLIVE, a);
  const move = ramp(P, at('dialogue', .3), at('dialogue', .8));
  csLine(cw * .4, chh * .52, cw * (.4 + .2 * move), chh * .52, TERRA, a, 4);
  dot(cw * (.4 + .2 * move), chh * .52, fs(1.3), TERRA, a);
  text('BABEL', cw * .27, chh * .82, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('ANDALUS', cw * .73, chh * .82, { size: 2.8, align: 'center', fill: TERRA, a });
  text('BOYCOTT AN ECONOMY, NOT A PEOPLE', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('OBJECTION 4: IT SEVERS DIALOGUE', fs(3), fs(4.5), { size: 3, a });
}
function sPhones(P) {
  const a = win(P, at('phones', 0), at('phones', .25), at('business', 0), at('business', .25)); if (a <= 0) return;
  csBg('#232a22', DEEP);
  const cities = [[.2, .35], [.42, .6], [.62, .3], [.8, .55], [.5, .78]];
  for (let i = 0; i < cities.length; i++) {
    const t = ramp(P, at('phones', .15 + i * .12), at('phones', .3 + i * .12)); if (t <= 0) continue;
    dot(cw * cities[i][0], chh * cities[i][1], fs(1.6), '#e8b34b', a * t);
    if (i > 0) csLine(cw * cities[i - 1][0], chh * cities[i - 1][1], cw * cities[i][0], chh * cities[i][1], SKYBLUE, a * t * .7, 2);
  }
  text('TEL AVIV · RAMALLAH · PARIS · TORONTO', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: PALE, a });
  text('DIALOGUE INCREASES', cw / 2, chh * .92, { size: 3, align: 'center', fill: '#e8b34b', a });
  chip('DOZENS OF CALLS', fs(3), fs(4.5), { size: 3, a });
}
function sBusiness(P) {
  const a = ramp(P, at('business', 0), at('business', .3)); if (a <= 0) return;
  csBg('#f7ecd2', '#e9d9bd');
  const bx = cw * .26, by = chh * .3, bw = cw * .48, bh = chh * .34;
  csBox(bx, by, bw, bh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5; ctx.strokeRect(bx, by, bw, bh); ctx.globalAlpha = 1;
  const cut = ramp(P, at('business', .3), at('business', .8));
  csLine(bx + fs(2), by + bh * .5, bx + bw * (.4 + .5 * cut), by + bh * .5, RED, a * cut, 4);
  text('NO LONGER DOING BUSINESS', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('"PURELY COMMERCIALLY DEFENSIVE"', cw / 2, chh * .82, { size: 2.6, align: 'center', fill: TERRA, a });
  text('COLD CALCULATION AS HOPE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: OLIVE, a });
}

scrollStory(P => {
  sTime(P); sCall(P); sLetter(P); sCarrots(P); sSticks(P);
  sEchoes(P); sTactic(P); sDialogue(P); sPhones(P); sBusiness(P);
  paperTop(.6);
});
