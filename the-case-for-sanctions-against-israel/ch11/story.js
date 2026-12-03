/* story.js — The Case for Sanctions Against Israel, chapter 11 "Sour Oranges and the Sweet Taste of Freedom" by Ronnie Kasrils: one scene per step, drawn from P alone. */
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
function csLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function csTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function csHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csBanner(x, y, w, h, col, a) {
  csBox(x, y, w, h, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  csLine(x, y, x - fs(1), y + h + fs(3), STONE, a, 2); csLine(x + w, y, x + w + fs(1), y + h + fs(3), STONE, a, 2);
}

function sOrange(P) {
  const a = win(P, at('orange', 0), at('orange', .25), at('rugby', 0), at('rugby', .25)); if (a <= 0) return;
  csBg('#f7ecd2', SAND);
  const ORANGE = '#e8871e';
  for (let i = 0; i < 4; i++) csFigure(cw * (.2 + i * .2), chh * .84, fs(2.4), DEEP, a);
  const toss = ramp(P, at('orange', .15), at('orange', .9));
  const ox = cw * (.2 + .6 * toss), oy = chh * .5 - Math.sin(toss * Math.PI * 3) * chh * .08;
  dot(ox, oy, fs(2.2), ORANGE, a);
  dot(ox + fs(.6), oy - fs(1.6), fs(.7), OLIVE, a);
  text('OUTSPAN ORANGE', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('"SO SWALLOW THAT!"', cw / 2, chh * .94, { size: 2.9, align: 'center', fill: ORANGE, a });
  chip('AGITPROP THEATRE', fs(3), fs(4.5), { size: 3, a });
}
function sRugby(P) {
  const a = win(P, at('rugby', 0), at('rugby', .25), at('potato', 0), at('potato', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const ball = ramp(P, at('rugby', .15), at('rugby', .7));
  ctx.globalAlpha = a; ctx.fillStyle = '#8a6f4d'; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .5, fs(4), fs(2.4), -.5, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 8; i++) {
    const t = ramp(P, at('rugby', .3 + i * .06), at('rugby', .5 + i * .06)); if (t <= 0) continue;
    const ang = i * Math.PI / 4;
    dot(cw * .5 + Math.cos(ang) * cw * .28, chh * .5 + Math.sin(ang) * chh * .22, fs(1.1), '#e8871e', a * t);
  }
  text('1966: ADORED · 1982: TURNED BACK', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('THE TOUR WAS CALLED OFF', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: RED, a });
  chip('THE SPRINGBOKS', fs(3), fs(4.5), { size: 3, a });
}
function sPotato(P) {
  const a = win(P, at('potato', 0), at('potato', .25), at('tutu', 0), at('tutu', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const field = ramp(P, at('potato', .15), at('potato', .8));
  for (let i = 0; i < 5; i++) csLine(cw * (.12 + i * .19), chh * .86, cw * (.12 + i * .19), chh * (.86 - .3 * field), '#8a6f4d', a, 3);
  ctx.globalAlpha = a; ctx.fillStyle = '#c9a86a'; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .44, fs(3.4), fs(2.6), .3, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  csLine(cw * .42, chh * .36, cw * .58, chh * .52, RED, a, 4);
  text('THE HUMBLE POTATO', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('FIRST, THE DOMESTIC BOYCOTT', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('1950s DEFIANCE', fs(3), fs(4.5), { size: 3, a });
}
function sTutu(P) {
  const a = win(P, at('tutu', 0), at('tutu', .25), at('unity', 0), at('unity', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  dot(cw * .5, chh * .26, fs(3), '#e8b34b', a);
  csFigure(cw * .5, chh * .8, fs(3), TERRA, a);
  csLine(cw * .5, chh * .56, cw * .5, chh * .68, PALE, a, 3);
  csLine(cw * .46, chh * .6, cw * .54, chh * .6, PALE, a, 3);
  text('ARCHBISHOP DESMOND TUTU', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"IF APARTHEID ENDED, SO CAN THE OCCUPATION"', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE PARALLEL', fs(3), fs(4.5), { size: 3, a });
}
function sUnity(P) {
  const a = win(P, at('unity', 0), at('unity', .25), at('luthuli', 0), at('luthuli', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const join = ramp(P, at('unity', .2), at('unity', .85));
  for (let i = 0; i < 6; i++) {
    const x = cw * (.16 + i * .13) + (cw * .5 - cw * (.16 + i * .13)) * join * .35;
    csFigure(x, chh * .82, fs(2.2), i % 2 ? OLIVE : TERRA, a);
  }
  csLine(cw * .3, chh * .66, cw * .7, chh * .66, STONE, a * join, 3);
  text('UNITY AGAINST DIVIDE AND RULE', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ISOLATE THE CENTER OF REACTION', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('ONE FRONT', fs(3), fs(4.5), { size: 3, a });
}
function sLuthuli(P) {
  const a = win(P, at('luthuli', 0), at('luthuli', .25), at('origins', 0), at('origins', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const px = cw * .28, py = chh * .26, pw = cw * .44, ph = chh * .5;
  csBox(px, py, pw, ph, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(px, py, pw, ph); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('luthuli', .2 + i * .1), at('luthuli', .36 + i * .1)); if (t <= 0) continue;
    csLine(px + fs(2), py + fs(4) + i * fs(3), px + pw - fs(2), py + fs(4) + i * fs(3), STONE, a * t, 2);
  }
  text('CHIEF ALBERT LUTHULI · 1959', cw / 2, chh * .17, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"MEND THEIR WAYS OR SUFFER FOR THEM"', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE APPEAL', fs(3), fs(4.5), { size: 3, a });
}
function sOrigins(P) {
  const a = win(P, at('origins', 0), at('origins', .25), at('sport', 0), at('sport', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const grow = ramp(P, at('origins', .15), at('origins', .9));
  dot(cw * .5, chh * .52, fs(1.5 + 5 * grow), '#e8b34b', a * .85);
  ring(cw * .5, chh * .52, fs(3 + 8 * grow), '#e8b34b', 2, a * .5);
  text('JUNE 1959: A SMALL BEGINNING', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('SHARPEVILLE · 1960 · THIRTY YEARS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('MODEST ORIGINS', fs(3), fs(4.5), { size: 3, a });
}
function sSport(P) {
  const a = win(P, at('sport', 0), at('sport', .25), at('banks', 0), at('banks', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('sport', .15 + i * .1), at('sport', .35 + i * .1)); if (t <= 0) continue;
    ring(cw * (.24 + i * .13), chh * .5, fs(3), [SKYBLUE, '#e8b34b', DEEP, OLIVE, RED][i], 3, a * t);
  }
  csLine(cw * .18, chh * .68, cw * .82, chh * .34, RED, a, 4);
  text('EXCLUDED FROM EVERY FIXTURE', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('TREATED LIKE LEPERS', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: RED, a });
  chip('THE SPORTS BOYCOTT', fs(3), fs(4.5), { size: 3, a });
}
function sBanks(P) {
  const a = win(P, at('banks', 0), at('banks', .25), at('grassroots', 0), at('grassroots', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  const fall = ramp(P, at('banks', .3), at('banks', .9));
  csBox(cw * .3, chh * .34, cw * .4, chh * .44 * (1 - fall * .55), STONE, a);
  for (let i = 0; i < 4; i++) csBox(cw * (.34 + i * .09), chh * .3, cw * .05, chh * .06, STONE, a);
  csLine(cw * .5, chh * (.5 + .25 * fall), cw * .5, chh * .9, RED, a, 4);
  dot(cw * .5, chh * .9, fs(1.6), RED, a);
  text('BARCLAYS WITHDRAWS · 1985', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('SHAKEN TO THE CORE', cw / 2, chh * .96, { size: 2.8, align: 'center', fill: RED, a });
  chip('DIVESTMENT', fs(3), fs(4.5), { size: 3, a });
}
function sGrassroots(P) {
  const a = win(P, at('grassroots', 0), at('grassroots', .25), at('isolation', 0), at('isolation', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  for (let i = 0; i < 18; i++) {
    const t = ramp(P, at('grassroots', .12 + i * .03), at('grassroots', .28 + i * .03)); if (t <= 0) continue;
    csFigure(cw * (.12 + (i % 9) * .095), chh * (.56 + Math.floor(i / 9) * .24), fs(1.9), i % 3 ? OLIVE : TERRA, a * t);
  }
  text('A BROAD FRONT', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('ALL COLORS · CREEDS · PERSUASIONS', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('GRASSROOTS', fs(3), fs(4.5), { size: 3, a });
}
function sIsolation(P) {
  const a = win(P, at('isolation', 0), at('isolation', .25), at('sweet', 0), at('sweet', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  const ring2 = ramp(P, at('isolation', .2), at('isolation', .85));
  ring(cw * .5, chh * .52, fs(6 + 4 * ring2), SKYBLUE, 3, a);
  ring(cw * .5, chh * .52, fs(9 + 5 * ring2), SKYBLUE, 2, a * .6);
  csFigure(cw * .5, chh * .72, fs(2.2), PALE, a);
  text('NO EXCEPTIONS', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: PALE, a });
  text('WAKE FROM COMPLACENCY', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('TOTAL ISOLATION', fs(3), fs(4.5), { size: 3, a });
}
function sSweet(P) {
  const a = ramp(P, at('sweet', 0), at('sweet', .3)); if (a <= 0) return;
  const rise = ramp(P, at('sweet', .2), at('sweet', .9));
  csBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.8 - .44 * rise), fs(4.5), '#e8b34b', a);
  dot(cw * .5, chh * .52, fs(2.4), '#e8871e', a);
  dot(cw * .56, chh * .45, fs(.8), OLIVE, a);
  csHill(cw * .25, chh * .9, cw * .6, chh * .12, STONE, a * .6);
  csHill(cw * .78, chh * .9, cw * .55, chh * .1, STONE, a * .45);
  text('THE SWEET TASTE OF FREEDOM', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NECESSARY AND POSSIBLE', cw / 2, chh * .96, { size: 2.8, align: 'center', fill: '#e8871e', a });
}

scrollStory(P => {
  sOrange(P); sRugby(P); sPotato(P); sTutu(P); sUnity(P); sLuthuli(P); sOrigins(P); sSport(P); sBanks(P); sGrassroots(P); sIsolation(P); sSweet(P);
  paperTop(.6);
});
