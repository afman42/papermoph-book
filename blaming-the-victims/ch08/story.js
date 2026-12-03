/* story.js — Blaming the Victims, chapter 7 "Michael Walzer's Exodus and Revolution: A Canaanite Reading": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141118', OLIVE = '#6b7c4a', TERRA = '#5a4a6b', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function bvBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function bvFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bvBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function bvHouse(x, y, w, h, col, a) {
  bvBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function bvTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function bvHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function bvLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function bvBook(x, y, w, h, col, a) {
  bvBox(x, y, w, h, col, a);
  bvBox(x + w * .08, y + h * .08, w * .84, h * .1, PALE, a * .8);
  bvBox(x + w * .08, y + h * .24, w * .6, h * .06, PALE, a * .5);
  bvBox(x + w * .08, y + h * .34, w * .7, h * .06, PALE, a * .5);
}

function sLinear(P) {
  const a = win(P, at('linear', 0), at('linear', .25), at('covenant', 0), at('covenant', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  dot(cw * .85, chh * .2, fs(3.2), '#e8b34b', a);
  ctx.globalAlpha = a; ctx.fillStyle = STONE; ctx.beginPath();
  ctx.moveTo(cw * .06, chh * .72); ctx.lineTo(cw * .2, chh * .44); ctx.lineTo(cw * .34, chh * .72); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  bvHill(cw * .55, chh * .74, cw * .4, chh * .1, STONE, a * .6);
  bvHill(cw * .86, chh * .74, cw * .34, chh * .14, OLIVE, a);
  bvLine(cw * .1, chh * .76, cw * .9, chh * .76, '#3a3a32', a, 3);
  const march = ramp(P, at('linear', .2), at('linear', .85));
  for (let i = 0; i < 4; i++) bvFigure(cw * (.18 + march * .5 + i * .05), chh * .86, fs(1.8), TERRA, a);
  text('EGYPT', cw * .2, chh * .88, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('WILDERNESS', cw * .55, chh * .88, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('PROMISED LAND', cw * .84, chh * .88, { size: 2.4, align: 'center', fill: OLIVE, a });
  text('A LINEAR STORY', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  chip('EXODUS', fs(3), fs(4.5), { size: 3, a });
}
function sCovenant(P) {
  const a = win(P, at('covenant', 0), at('covenant', .25), at('lessons', 0), at('lessons', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const cx = cw * .5, cy = chh * .52;
  bvBox(cx - cw * .16, cy - chh * .22, cw * .14, chh * .3, STONE, a);
  bvBox(cx + cw * .02, cy - chh * .22, cw * .14, chh * .3, STONE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = '#3a3a32'; ctx.lineWidth = 2;
  ctx.strokeRect(cx - cw * .16, cy - chh * .22, cw * .14, chh * .3);
  ctx.strokeRect(cx + cw * .02, cy - chh * .22, cw * .14, chh * .3); ctx.globalAlpha = 1;
  const join = ramp(P, at('covenant', .25), at('covenant', .85));
  ring(cx, cy, fs(6 + 3 * join), TERRA, 2.5, a * join);
  for (let i = 0; i < 10; i++) {
    const t = ramp(P, at('covenant', .25 + i * .05), at('covenant', .4 + i * .05)); if (t <= 0) continue;
    const ang = i * (Math.PI * 2 / 10);
    bvFigure(cx + Math.cos(ang) * fs(7.5), cy + Math.sin(ang) * fs(7.5) + fs(2), fs(1.6), OLIVE, a * t);
  }
  text('A FOUNDING ACT', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('A PEOPLE BECOMES A MORAL AGENT', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE COVENANT', fs(3), fs(4.5), { size: 3, a });
}
function sLessons(P) {
  const a = win(P, at('lessons', 0), at('lessons', .25), at('deferral', 0), at('deferral', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  bvLine(cw * .06, chh * .82, cw * .94, chh * .82, '#3a3a32', a, 3);
  const signs = [['1', 'IT IS PROBABLY EGYPT'], ['2', 'A BETTER PLACE'], ['3', 'THROUGH THE WILDERNESS']];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('lessons', .2 + i * .15), at('lessons', .38 + i * .15)); if (t <= 0) continue;
    const x = cw * (.2 + i * .3);
    bvLine(x, chh * .82, x, chh * .5, '#5a4632', a * t, 4);
    bvBox(x - cw * .13, chh * .34, cw * .26, chh * .16, PALE, a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = TERRA; ctx.lineWidth = 2.5; ctx.strokeRect(x - cw * .13, chh * .34, cw * .26, chh * .16); ctx.globalAlpha = 1;
    text(signs[i][0], x, chh * .42, { size: 3.4, align: 'center', fill: TERRA, a: a * t });
    text(signs[i][1], x, chh * .48, { size: 1.9, align: 'center', fill: '#3a3a32', a: a * t });
  }
  for (let i = 0; i < 3; i++) bvFigure(cw * (.3 + i * .07), chh * .92, fs(1.7), OLIVE, a);
  text('WHAT EXODUS FIRST TAUGHT', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('JOIN TOGETHER AND MARCH', cw / 2, chh * .97, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THREE LESSONS', fs(3), fs(4.5), { size: 3, a });
}
function sDeferral(P) {
  const a = win(P, at('deferral', 0), at('deferral', .25), at('egypt', 0), at('egypt', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  const cols = [TERRA, OLIVE, SKYBLUE, '#8a6f4d', STONE, TERRA, OLIVE];
  for (let i = 0; i < 7; i++) bvBook(cw * (.12 + i * .11), chh * .34, cw * .09, chh * .36, cols[i], a);
  bvBox(cw * .08, chh * .72, cw * .84, chh * .03, '#5a4632', a);
  const fog = ramp(P, at('deferral', .3), at('deferral', .85));
  for (let i = 0; i < 5; i++) dot(cw * (.2 + i * .15), chh * (.5 + (i % 2) * .08), fs(4.5), '#ffffff', a * fog * .55);
  bvBox(0, chh * .36, cw, chh * .36, '#ffffff', a * fog * .35);
  text('INCLUSION BY DEFERRAL', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE GREAT AVOIDANCE: HISTORY', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE FOG', fs(3), fs(4.5), { size: 3, a });
}
function sEgypt(P) {
  const a = win(P, at('egypt', 0), at('egypt', .25), at('exterminate', 0), at('exterminate', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  ctx.globalAlpha = a; ctx.fillStyle = STONE; ctx.beginPath();
  ctx.moveTo(cw * .05, chh * .74); ctx.lineTo(cw * .17, chh * .5); ctx.lineTo(cw * .29, chh * .74); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('egypt', .2 + i * .12), at('egypt', .38 + i * .12)); if (t <= 0) continue;
    const x = cw * (.42 + i * .15);
    bvBox(x, chh * (.74 - .2 * t), cw * .11, chh * .2 * t, '#e8b34b', a * t);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#c9973a'; ctx.beginPath();
    ctx.moveTo(x - cw * .01, chh * (.74 - .2 * t)); ctx.lineTo(x + cw * .055, chh * (.74 - .28 * t)); ctx.lineTo(x + cw * .12, chh * (.74 - .2 * t)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  bvBox(cw * .42, chh * .78, cw * .42, chh * .03, '#3a3a32', a);
  text('GENESIS 46–47', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"THEY HAD POSSESSIONS THEREIN"', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('BEFORE THE OPPRESSION', fs(3), fs(4.5), { size: 3, a });
}
function sExterminate(P) {
  const a = win(P, at('exterminate', 0), at('exterminate', .25), at('helots', 0), at('helots', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  const cx = cw * .42, cy = chh * .55;
  ring(cx, cy, fs(8), PALE, 3, a);
  bvHouse(cx - cw * .05, cy - chh * .06, cw * .1, chh * .11, PALE, a);
  bvFigure(cx - fs(2.5), cy + fs(3), fs(1.7), OLIVE, a); bvFigure(cx + fs(2.5), cy + fs(3), fs(1.7), OLIVE, a);
  const shut = ramp(P, at('exterminate', .3), at('exterminate', .8));
  for (let i = 0; i < 4; i++) bvFigure(cw * (.74 + i * .06), chh * .86, fs(1.9), RED, a * shut);
  bvLine(cw * .62, chh * .3, cw * .62, chh * .8, RED, a * shut, 3);
  text('EXCLUDED FROM MORAL CONCERN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('"THOU SHALT UTTERLY DESTROY THEM"', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: RED, a });
  chip('THE CANAANITES', fs(3), fs(4.5), { size: 3, a });
}
function sHelots(P) {
  const a = win(P, at('helots', 0), at('helots', .25), at('antimarx', 0), at('antimarx', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvLine(cw * .06, chh * .84, cw * .94, chh * .84, '#3a3a32', a, 3);
  const banners = [['EXODUS', TERRA], ['HELOTS', OLIVE], ['FANON', SKYBLUE], ['MARX', RED], ['GRAMSCI', STONE]];
  for (let i = 0; i < banners.length; i++) {
    const t = ramp(P, at('helots', .2 + i * .1), at('helots', .36 + i * .1)); if (t <= 0) continue;
    const x = cw * (.14 + i * .18), h = chh * (.34 * t) * (i === 0 ? 1.25 : 1);
    bvLine(x, chh * .84, x, chh * .84 - h, '#5a4632', a * t, 3);
    bvBox(x, chh * .84 - h, cw * .11, chh * .09, banners[i][1], a * t);
    text(banners[i][0], x + cw * .055, chh * .84 - h + chh * .06, { size: 1.9, align: 'center', fill: PALE, a: a * t });
  }
  text('OTHER BANNERS OF LIBERATION', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ALL OPPRESSED PEOPLES DREAM OF LIBERATION', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE EXCEPTIONS', fs(3), fs(4.5), { size: 3, a });
}
function sAntimarx(P) {
  const a = win(P, at('antimarx', 0), at('antimarx', .25), at('vietnam', 0), at('vietnam', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  const cx = cw * .5, top = chh * .26;
  const tilt = ramp(P, at('antimarx', .3), at('antimarx', .8));
  bvLine(cx, top, cx, chh * .78, '#3a3a32', a, 4);
  bvLine(cx - cw * .3, top + chh * .06 * tilt, cx + cw * .3, top - chh * .06 * tilt, '#3a3a32', a, 4);
  bvBox(cx - cw * .36, top + chh * .06 * tilt, cw * .12, chh * .03, '#3a3a32', a);
  bvBox(cx + cw * .24, top - chh * .06 * tilt, cw * .12, chh * .03, '#3a3a32', a);
  bvBook(cx - cw * .34, top + chh * .09 * tilt + chh * .03, cw * .08, chh * .14, RED, a);
  bvBook(cx + cw * .26, top - chh * .09 * tilt + chh * .03, cw * .08, chh * .14, TERRA, a);
  text('MARX', cx - cw * .3, chh * .62, { size: 2.4, align: 'center', fill: RED, a });
  text('EXODUS', cx + cw * .3, chh * .62, { size: 2.4, align: 'center', fill: TERRA, a });
  text('RADICAL, BUT ANTI-MARXIST', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE VOCABULARY IS NOT FROM EXODUS', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE BALANCE', fs(3), fs(4.5), { size: 3, a });
}
function sVietnam(P) {
  const a = win(P, at('vietnam', 0), at('vietnam', .25), at('camus', 0), at('camus', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvBox(cw * .24, chh * .24, cw * .52, chh * .52, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .24, chh * .24, cw * .52, chh * .52); ctx.globalAlpha = 1;
  bvBox(cw * .24, chh * .24, cw * .26, chh * .52, OLIVE, a * .45);
  bvBox(cw * .5, chh * .24, cw * .26, chh * .52, '#e8b34b', a * .35);
  bvTree(cw * .33, chh * .68, fs(3.4), OLIVE, a); bvTree(cw * .42, chh * .68, fs(3), OLIVE, a);
  bvHill(cw * .63, chh * .7, cw * .2, chh * .08, STONE, a);
  const split = ramp(P, at('vietnam', .3), at('vietnam', .75));
  bvLine(cw * .5, chh * .24, cw * .5, chh * .76, RED, a * split, 3);
  text('RAMPARTS · 1967', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"ISRAEL IS NOT VIETNAM"', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE METHOD', fs(3), fs(4.5), { size: 3, a });
}
function sCamus(P) {
  const a = win(P, at('camus', 0), at('camus', .25), at('spheres', 0), at('spheres', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const cx = cw * .5, cy = chh * .54;
  ring(cx, cy, fs(8.5), TERRA, 2.5, a);
  bvBox(cx - cw * .14, cy + chh * .02, cw * .28, chh * .05, '#8a6f4d', a);
  bvFigure(cx, cy + chh * .1, fs(2.4), TERRA, a);
  bvBox(cx - cw * .05, cy - chh * .02, cw * .1, chh * .06, '#ffffff', a);
  const stop = ramp(P, at('camus', .35), at('camus', .7));
  bvLine(cx - cw * .03, cy + chh * .005, cx - cw * .03 + cw * .04 * stop, cy + chh * .005, RED, a, 2.5);
  for (let i = 0; i < 6; i++) {
    const ang = i * (Math.PI * 2 / 6) + .4;
    bvFigure(cx + Math.cos(ang) * fs(8.5), cy + Math.sin(ang) * fs(8.5) + fs(2), fs(1.6), OLIVE, a);
  }
  text('THE CONNECTED CRITIC', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('LOYALTY, OR CRITICAL DISTANCE?', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('CAMUS', fs(3), fs(4.5), { size: 3, a });
}
function sSpheres(P) {
  const a = win(P, at('spheres', 0), at('spheres', .25), at('canaanite', 0), at('canaanite', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  const cx = cw * .44, cy = chh * .54;
  ring(cx, cy, fs(9), SKYBLUE, 2, a * .6);
  ring(cx, cy, fs(6), PALE, 2.5, a);
  bvHouse(cx - cw * .04, cy - chh * .05, cw * .08, chh * .09, PALE, a);
  text('MEMBERS', cx, cy + fs(4.2), { size: 2.2, align: 'center', fill: PALE, a });
  const shut = ramp(P, at('spheres', .3), at('spheres', .8));
  for (let i = 0; i < 5; i++) bvFigure(cw * (.76 + (i % 2) * .06), chh * (.5 + Math.floor(i / 2) * .14), fs(1.8), RED, a * shut);
  text('STRANGERS', cw * .8, chh * .32, { size: 2.4, align: 'center', fill: RED, a: a * shut });
  bvLine(cw * .66, chh * .3, cw * .66, chh * .78, RED, a * shut, 3);
  text('SPHERES OF JUSTICE', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('RIGHTS FOR MEMBERS ONLY', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: SKYBLUE, a });
  chip('THE DOUBLE STANDARD', fs(3), fs(4.5), { size: 3, a });
}
function sCanaanite(P) {
  const a = ramp(P, at('canaanite', 0), at('canaanite', .3)); if (a <= 0) return;
  bvBg('#f7ecd2', '#e9d9bd');
  bvBox(cw * .55, chh * .3, cw * .06, chh * .5, STONE, a);
  bvBox(cw * .55, chh * .26, cw * .06, chh * .05, STONE, a);
  bvHouse(cw * .72, chh * .56, cw * .14, chh * .16, PALE, a * .8);
  bvHouse(cw * .84, chh * .6, cw * .1, chh * .12, PALE, a * .6);
  const glow = ramp(P, at('canaanite', .25), at('canaanite', .85));
  bvFigure(cw * .3, chh * .84, fs(2.6), TERRA, a);
  dot(cw * .37, chh * .68, fs(1.4 + .8 * glow), '#e8b34b', a * (.5 + .5 * glow));
  ring(cw * .37, chh * .68, fs(3 + 2 * glow), '#e8b34b', 2, a * glow * .6);
  text('OUTSIDE THE WALL', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('CALL INJUSTICE INJUSTICE', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE CANAANITE READING', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sLinear(P); sCovenant(P); sLessons(P); sDeferral(P); sEgypt(P); sExterminate(P);
  sHelots(P); sAntimarx(P); sVietnam(P); sCamus(P); sSpheres(P); sCanaanite(P);
  paperTop(.6);
});
