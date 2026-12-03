/* story.js — Blaming the Victims, chapter 4 "Truth Whereby Nations Live": one scene per step, drawn from P alone. */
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
function bvHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function bvLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function bvPage(x, y, w, h, col, a) {
  bvBox(x, y, w, h, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) bvLine(x + w * .12, y + h * (.18 + i * .15), x + w * .88, y + h * (.18 + i * .15), STONE, a * .8, 1.6);
}

function sGhost(P) {
  const a = win(P, at('ghost', 0), at('ghost', .25), at('nazareth', 0), at('nazareth', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvHouse(cw * .14, chh * .42, cw * .34, chh * .3, PALE, a);
  const lamp = ramp(P, at('ghost', .25), at('ghost', .8));
  dot(cw * .31, chh * .6, fs(2.4), '#e8b34b', a * lamp);
  bvFigure(cw * .62, chh * .82, fs(2.6), TERRA, a);
  bvPage(cw * .72, chh * .4, cw * .18, chh * .28, TERRA, a);
  text('TORONTO · 1974', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE GHOSTWRITER', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('BEN DUNKELMAN', fs(3), fs(4.5), { size: 3, a });
}
function sNazareth(P) {
  const a = win(P, at('nazareth', 0), at('nazareth', .25), at('order', 0), at('order', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  bvHill(cw * .5, chh * .66, cw * .9, chh * .18, STONE, a * .5);
  const take = ramp(P, at('nazareth', .2), at('nazareth', .85));
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('nazareth', .2 + i * .1), at('nazareth', .4 + i * .1)); if (t <= 0) continue;
    bvHouse(cw * (.1 + i * .17), chh * .58, cw * .13, chh * .14 * t, PALE, a * t);
  }
  bvPage(cw * .42, chh * .72, cw * .16, chh * .18, OLIVE, a * take);
  text('NAZARETH · 1948', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('A SIGNED SURRENDER', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: OLIVE, a });
  chip('NO HARM TO CIVILIANS', fs(3), fs(4.5), { size: 3, a });
}
function sOrder(P) {
  const a = win(P, at('order', 0), at('order', .25), at('refuse', 0), at('refuse', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  bvFigure(cw * .3, chh * .82, fs(2.6), PALE, a);
  bvFigure(cw * .7, chh * .82, fs(2.6), SKYBLUE, a);
  const shock = ramp(P, at('order', .25), at('order', .75));
  text('!', cw * .5, chh * .36, { size: 7, align: 'center', fill: RED, a: a * shock });
  bvLine(cw * .66, chh * .62, cw * .56, chh * .5, SKYBLUE, a, 3);
  text('"EVACUATE THE POPULATION"', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('HAIM LASKOV ARRIVES', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: SKYBLUE, a });
  chip('ASTOUNDING ORDERS', fs(3), fs(4.5), { size: 3, a });
}
function sRefuse(P) {
  const a = win(P, at('refuse', 0), at('refuse', .25), at('margin', 0), at('margin', .25)); if (a <= 0) return;
  bvBg('#e9dfc8', SAND);
  bvFigure(cw * .5, chh * .8, fs(3), TERRA, a);
  bvLine(cw * .5, chh * .6, cw * .64, chh * .52, TERRA, a, 4);
  bvPage(cw * .66, chh * .38, cw * .16, chh * .22, OLIVE, a);
  const relief = ramp(P, at('refuse', .3), at('refuse', .85));
  bvHouse(cw * .12, chh * .6, cw * .16, chh * .15, PALE, a * relief);
  bvHouse(cw * .2, chh * .52, cw * .13, chh * .12, PALE, a * relief);
  text('"I WOULD DO NOTHING OF THE SORT"', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('NAZARETH STAYS ARAB', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: OLIVE, a });
  chip('THE REFUSAL', fs(3), fs(4.5), { size: 3, a });
}
function sMargin(P) {
  const a = win(P, at('margin', 0), at('margin', .25), at('keep', 0), at('keep', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvPage(cw * .28, chh * .28, cw * .44, chh * .46, TERRA, a);
  const pencil = ramp(P, at('margin', .25), at('margin', .85));
  ctx.globalAlpha = a * pencil; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .34, chh * .62); ctx.quadraticCurveTo(cw * .5, chh * .58, cw * .66, chh * .62); ctx.stroke(); ctx.globalAlpha = 1;
  bvFigure(cw * .16, chh * .84, fs(2.2), TERRA, a);
  text('THE PENCILLED NOTE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"SHOULD I INCLUDE THIS OR NOT?"', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: RED, a });
  chip('SECOND THOUGHTS', fs(3), fs(4.5), { size: 3, a });
}
function sKeep(P) {
  const a = win(P, at('keep', 0), at('keep', .25), at('rabins', 0), at('rabins', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const pack = ramp(P, at('keep', .25), at('keep', .85));
  bvBox(cw * .3, chh * .56, cw * .4, chh * .26, '#8a6f4d', a);
  bvPage(cw * (.42 + .04 * pack), chh * (.3 + .18 * pack), cw * .16, chh * .22, RED, a);
  for (let i = 0; i < 4; i++) bvBox(cw * (.12 + i * .06), chh * (.8 + i * .02), cw * .1, chh * .06, '#ffffff', a * .5);
  text('ONE PAGE KEPT', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('AUTHENTICATED BY HIS OWN HAND', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('CLEARING THE DESK', fs(3), fs(4.5), { size: 3, a });
}
function sRabins(P) {
  const a = win(P, at('rabins', 0), at('rabins', .25), at('lydda', 0), at('lydda', .25)); if (a <= 0) return;
  bvBg('#d9d3c4', SAND);
  bvPage(cw * .2, chh * .3, cw * .24, chh * .34, TERRA, a);
  bvPage(cw * .56, chh * .3, cw * .24, chh * .34, STONE, a);
  const cut = ramp(P, at('rabins', .3), at('rabins', .8));
  for (let i = 0; i < 3; i++) bvLine(cw * .59, chh * (.4 + i * .07), cw * (.59 + .18 * cut), chh * (.4 + i * .07), RED, a * cut, 4);
  bvFigure(cw * .5, chh * .88, fs(2.2), TERRA, a);
  text('RABINS MEMOIRS · 1978', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE COMMITTEE DELETES', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: RED, a });
  chip('BEYOND THE CENSOR', fs(3), fs(4.5), { size: 3, a });
}
function sLydda(P) {
  const a = win(P, at('lydda', 0), at('lydda', .25), at('wave', 0), at('wave', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  bvHill(cw * .3, chh * .64, cw * .6, chh * .13, STONE, a * .5);
  bvHill(cw * .78, chh * .64, cw * .55, chh * .11, STONE, a * .4);
  for (let i = 0; i < 3; i++) bvHouse(cw * (.12 + i * .18), chh * .56, cw * .13, chh * .13, PALE, a);
  bvFigure(cw * .38, chh * .86, fs(2.2), TERRA, a); bvFigure(cw * .5, chh * .86, fs(2.2), OLIVE, a); bvFigure(cw * .62, chh * .86, fs(2.2), TERRA, a);
  text('LYDDA AND RAMLEH · 1948', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('50,000 CIVILIANS', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('WHAT IS TO BE DONE?', fs(3), fs(4.5), { size: 3, a });
}
function sWave(P) {
  const a = win(P, at('wave', 0), at('wave', .25), at('compare', 0), at('compare', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  bvFigure(cw * .5, chh * .66, fs(3.2), PALE, a);
  const wave = ramp(P, at('wave', .25), at('wave', .8));
  bvLine(cw * .5, chh * .48, cw * (.5 + .16 * wave), chh * (.48 - .08 * wave), PALE, a, 5);
  ring(cw * (.5 + .16 * wave), chh * (.48 - .08 * wave), fs(1.6), RED, 3, a * wave);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('wave', .35 + i * .07), at('wave', .55 + i * .07)); if (t <= 0) continue;
    bvFigure(cw * (.14 + i * .14), chh * .9, fs(1.6), SKYBLUE, a * t);
  }
  text('THE SILENT WAVE OF THE HAND', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('"DRIVE THEM OUT!"', cw / 2, chh * .96, { size: 2.8, align: 'center', fill: RED, a });
  chip('BEN-GURION', fs(3), fs(4.5), { size: 3, a });
}
function sCompare(P) {
  const a = win(P, at('compare', 0), at('compare', .25), at('leak', 0), at('leak', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvPage(cw * .14, chh * .32, cw * .26, chh * .36, TERRA, a);
  bvPage(cw * .6, chh * .32, cw * .26, chh * .36, OLIVE, a);
  const same = ramp(P, at('compare', .3), at('compare', .8));
  bvLine(cw * .4, chh * .5, cw * (.4 + .2 * same), chh * .5, RED, a * same, 3);
  text('NAZARETH', cw * .27, chh * .82, { size: 2.5, align: 'center', fill: TERRA, a });
  text('LYDDA', cw * .73, chh * .82, { size: 2.5, align: 'center', fill: OLIVE, a });
  text('TWO TEXTS, DAYS APART', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NOTHING IN WRITING', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE COMPARISON', fs(3), fs(4.5), { size: 3, a });
}
function sLeak(P) {
  const a = win(P, at('leak', 0), at('leak', .25), at('sensation', 0), at('sensation', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvFigure(cw * .3, chh * .82, fs(2.6), TERRA, a);
  bvFigure(cw * .72, chh * .82, fs(2.6), OLIVE, a);
  const give = ramp(P, at('leak', .25), at('leak', .8));
  bvPage(cw * (.38 + .2 * give), chh * .46, cw * .13, chh * .18, TERRA, a);
  text('AUTUMN 1979', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('PUBLISH AND BE DAMNED', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE NEW YORK TIMES', fs(3), fs(4.5), { size: 3, a });
}
function sSensation(P) {
  const a = win(P, at('sensation', 0), at('sensation', .25), at('thoreau', 0), at('thoreau', .25)); if (a <= 0) return;
  bvBg('#232a33', DEEP);
  bvPage(cw * .26, chh * .26, cw * .48, chh * .44, PALE, a);
  const banner = ramp(P, at('sensation', .25), at('sensation', .75));
  bvBox(cw * .3, chh * .32, cw * .4 * banner, chh * .07, RED, a * banner);
  for (let i = 0; i < 4; i++) bvLine(cw * .31, chh * (.48 + i * .05), cw * .69, chh * (.48 + i * .05), STONE, a * .8, 2);
  text('23 OCTOBER 1979', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('BANNER HEADLINES · THEN SILENCE', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: SKYBLUE, a });
  chip('THE STORY BREAKS', fs(3), fs(4.5), { size: 3, a });
}
function sThoreau(P) {
  const a = ramp(P, at('thoreau', 0), at('thoreau', .3)); if (a <= 0) return;
  bvBg('#f7ecd2', '#e9d9bd');
  const rise = ramp(P, at('thoreau', .2), at('thoreau', .9));
  dot(cw * .5, chh * (.8 - .4 * rise), fs(4.2), '#e8b34b', a);
  bvFigure(cw * .4, chh * .88, fs(2), TERRA, a); bvFigure(cw * .6, chh * .88, fs(2), OLIVE, a);
  bvLine(cw * .44, chh * .72, cw * .56, chh * .72, TERRA, a * rise, 2);
  text('ONE TO SPEAK · ONE TO HEAR', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('IT TAKES TWO TO SPEAK THE TRUTH', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sGhost(P); sNazareth(P); sOrder(P); sRefuse(P); sMargin(P); sKeep(P);
  sRabins(P); sLydda(P); sWave(P); sCompare(P); sLeak(P); sSensation(P); sThoreau(P);
  paperTop(.6);
});
