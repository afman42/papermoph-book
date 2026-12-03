/* story.js — The Case for Sanctions Against Israel, ch04 "BDS Movement Call": one scene per step, drawn from P alone. */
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
function csWall(x, y, w, h, a) {
  csBox(x, y, w, h, '#8a8578', a);
  ctx.globalAlpha = a * .6; ctx.strokeStyle = '#6a6558'; ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x, y + h * i / 4); ctx.lineTo(x + w, y + h * i / 4); ctx.stroke(); }
  ctx.globalAlpha = 1;
}

function sVerdict(P) {
  const a = win(P, at('verdict', 0), at('verdict', .25), at('wall', 0), at('wall', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csBox(cw * .32, chh * .34, cw * .36, chh * .34, PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .32, chh * .34, cw * .36, chh * .34); ctx.globalAlpha = 1;
  const seal = ramp(P, at('verdict', .25), at('verdict', .7));
  ring(cw * .5, chh * .52, fs(3.4) * seal, TERRA, 3, a * seal);
  text('ILLEGAL', cw * .5, chh * .54, { size: 2.6, align: 'center', fill: RED, a: a * seal });
  text('INTERNATIONAL COURT OF JUSTICE · 2004', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('THE WALL IS ILLEGAL', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE VERDICT', fs(3), fs(4.5), { size: 3, a });
}
function sWall(P) {
  const a = win(P, at('wall', 0), at('wall', .25), at('colonies', 0), at('colonies', .25)); if (a <= 0) return;
  csBg('#d9d3c4', SAND);
  csHill(cw * .25, chh * .82, cw * .5, chh * .14, STONE, a * .5);
  csHill(cw * .8, chh * .82, cw * .5, chh * .12, STONE, a * .4);
  const grow = ramp(P, at('wall', .2), at('wall', .85));
  csWall(cw * .14, chh * (.72 - .34 * grow), cw * .72, chh * .34 * grow, a);
  csTree(cw * .12, chh * .86, fs(3.4), OLIVE, a); csTree(cw * .88, chh * .86, fs(3.4), OLIVE, a);
  text('CONSTRUCTION CONTINUES', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('WITH TOTAL DISREGARD', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: RED, a });
  chip('THE WALL', fs(3), fs(4.5), { size: 3, a });
}
function sColonies(P) {
  const a = win(P, at('colonies', 0), at('colonies', .25), at('refugees', 0), at('refugees', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  dot(cw * .84, chh * .2, fs(3), '#e8b34b', a);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('colonies', .15 + i * .1), at('colonies', .32 + i * .1)); if (t <= 0) continue;
    csHouse(cw * (.1 + i * .18), chh * .64, cw * .12, chh * .14 * t, PALE, a * t);
  }
  csBox(0, chh * .82, cw, chh * .18, OLIVE, a * .3);
  text('38 YEARS OF OCCUPATION', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('COLONIES STILL EXPANDING', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('EXPANSION', fs(3), fs(4.5), { size: 3, a });
}
function sRefugees(P) {
  const a = win(P, at('refugees', 0), at('refugees', .25), at('failure', 0), at('failure', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('refugees', .15 + i * .09), at('refugees', .3 + i * .09)); if (t <= 0) continue;
    csFigure(cw * (.16 + i * .14), chh * .8, fs(2.2), PALE, a * t);
    csBox(cw * (.16 + i * .14) + fs(1), chh * .66, fs(2.4), fs(2), '#e8b34b', a * t * .8);
  }
  text('57 YEARS ON', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('A MAJORITY ARE REFUGEES', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('DISPOSSESSION', fs(3), fs(4.5), { size: 3, a });
}
function sFailure(P) {
  const a = win(P, at('failure', 0), at('failure', .25), at('inspiration', 0), at('inspiration', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('failure', .15 + i * .1), at('failure', .3 + i * .1)); if (t <= 0) continue;
    csBox(cw * (.2 + i * .06), chh * (.34 + i * .08), cw * .34, fs(3), '#ffffff', a * t);
    csLine(cw * (.23 + i * .06), chh * (.37 + i * .08), cw * (.5 + i * .06), chh * (.37 + i * .08), STONE, a * t, 2);
  }
  text('×', cw * .78, chh * .52, { size: 7, align: 'center', fill: RED, a });
  text('HUNDREDS OF UN RESOLUTIONS', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('PEACEMAKING HAS FAILED', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('IMPUNITY', fs(3), fs(4.5), { size: 3, a });
}
function sInspiration(P) {
  const a = win(P, at('inspiration', 0), at('inspiration', .25), at('call', 0), at('call', .25)); if (a <= 0) return;
  csBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * .32, fs(4), '#e8b34b', a);
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('inspiration', .15 + i * .07), at('inspiration', .3 + i * .07)); if (t <= 0) continue;
    csFigure(cw * (.18 + i * .11), chh * .84, fs(2.4), TERRA, a * t);
  }
  text('SOUTH AFRICA AGAINST APARTHEID', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('BOYCOTT · DIVESTMENT · SANCTIONS', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE MODEL', fs(3), fs(4.5), { size: 3, a });
}
function sCall(P) {
  const a = win(P, at('call', 0), at('call', .25), at('demands', 0), at('demands', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csBox(cw * .3, chh * .28, cw * .4, chh * .44, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = TERRA; ctx.lineWidth = 3; ctx.strokeRect(cw * .3, chh * .28, cw * .4, chh * .44); ctx.globalAlpha = 1;
  text('BDS', cw * .5, chh * .5, { size: 6, align: 'center', fill: TERRA, a });
  text('JULY 9, 2005', cw * .5, chh * .62, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('PALESTINIAN CIVIL SOCIETY CALLS', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('BOYCOTT · DIVEST · SANCTION', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE CALL', fs(3), fs(4.5), { size: 3, a });
}
function sDemands(P) {
  const a = win(P, at('demands', 0), at('demands', .25), at('signatories', 0), at('signatories', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const labels = ['1 END OCCUPATION', '2 FULL EQUALITY', '3 RIGHT OF RETURN'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('demands', .15 + i * .14), at('demands', .32 + i * .14)); if (t <= 0) continue;
    csBox(cw * .22, chh * (.3 + i * .16), cw * .56, chh * .12, TERRA, a * t * .85);
    text(labels[i], cw * .5, chh * (.38 + i * .16), { size: 2.5, align: 'center', fill: PALE, a: a * t });
  }
  text('UNTIL INTERNATIONAL LAW IS MET', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('RESOLUTION 194', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THREE DEMANDS', fs(3), fs(4.5), { size: 3, a });
}
function sSignatories(P) {
  const a = ramp(P, at('signatories', 0), at('signatories', .3)); if (a <= 0) return;
  csBg('#f7ecd2', '#e9d9bd');
  const groups = [['REFUGEES', OLIVE], ['UNDER OCCUPATION', SKYBLUE], ['CITIZENS', TERRA]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('signatories', .15 + i * .14), at('signatories', .35 + i * .14)); if (t <= 0) continue;
    const x = cw * (.2 + i * .3);
    csFigure(x, chh * .74, fs(3), groups[i][1], a * t);
    text(groups[i][0], x, chh * .86, { size: 2.2, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('THREE PARTS OF ONE PEOPLE', cw / 2, chh * .22, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('PARTIES · UNIONS · ORGANIZATIONS', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sVerdict(P); sWall(P); sColonies(P); sRefugees(P); sFailure(P);
  sInspiration(P); sCall(P); sDemands(P); sSignatories(P);
  paperTop(.6);
});
