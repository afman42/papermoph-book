/* story.js — Ten Myths About Israel, Conclusion "The Settler Colonial State of Israel in the Twenty-First Century": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#171410', OLIVE = '#6b7c4a', TERRA = '#8a6d2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function tmBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function tmFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function tmBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function tmHouse(x, y, w, h, col, a) {
  tmBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function tmTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function tmLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}

function sFiftyyears(P) {
  const a = win(P, at('fiftyyears', 0), at('fiftyyears', .25), at('logics', 0), at('logics', .25)); if (a <= 0) return;
  tmBg('#efe3c8', SAND);
  const bar = ramp(P, at('fiftyyears', .2), at('fiftyyears', .85));
  tmBox(cw * .12, chh * .52, cw * .76 * bar, fs(2.4), TERRA, a);
  text('1967', cw * .12, chh * .66, { size: 2.8, fill: '#3a3a32', a });
  text('2017', cw * .88, chh * .66, { size: 2.8, align: 'right', fill: '#3a3a32', a });
  text('50', cw * .5, chh * .44, { size: 6, align: 'center', fill: RED, a });
  tmFigure(cw * .3, chh * .9, fs(1.9), DEEP, a); tmFigure(cw * .42, chh * .9, fs(1.5), DEEP, a); tmFigure(cw * .52, chh * .9, fs(1.9), OLIVE, a); tmFigure(cw * .64, chh * .9, fs(1.5), OLIVE, a);
  text('TWO GENERATIONS UNDER IT', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"OCCUPATION" NO LONGER FITS', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('FIFTY YEARS', fs(3), fs(4.5), { size: 3, a });
}
function sLogics(P) {
  const a = win(P, at('logics', 0), at('logics', .25), at('strategy', 0), at('strategy', .25)); if (a <= 0) return;
  tmBg('#2b2519', DEEP);
  const t1 = ramp(P, at('logics', .18), at('logics', .4));
  const t2 = ramp(P, at('logics', .45), at('logics', .7));
  text('ELIMINATION', cw * .5, chh * .42, { size: 3.6, align: 'center', fill: RED, a: a * t1 });
  text('DEHUMANIZATION', cw * .5, chh * .62, { size: 3.6, align: 'center', fill: '#e8b34b', a: a * t2 });
  text('1948', cw * .5, chh * .8, { size: 4, align: 'center', fill: PALE, a });
  text('THE TWIN LOGICS', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('SOUTH AFRICA · PALESTINE', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('SETTLER COLONIALISM', fs(3), fs(4.5), { size: 3, a });
}
function sStrategy(P) {
  const a = win(P, at('strategy', 0), at('strategy', .25), at('barbarism', 0), at('barbarism', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const take = ramp(P, at('strategy', .2), at('strategy', .85));
  tmBox(cw * .14, chh * .34, cw * .72, chh * .4, OLIVE, a * .35);
  tmBox(cw * .14, chh * .34, cw * .72 * take, chh * .4, TERRA, a * .55);
  for (let i = 0; i < 6; i++) {
    const x = cw * (.2 + i * .11);
    tmFigure(x, chh * .88, fs(1.7), DEEP, a * (1 - take * (i < 4 ? .8 : .2)));
  }
  text('AS MUCH LAND AS POSSIBLE', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('AS FEW PALESTINIANS AS POSSIBLE', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: RED, a });
  chip('ONE STRATEGY', fs(3), fs(4.5), { size: 3, a });
}
function sBarbarism(P) {
  const a = win(P, at('barbarism', 0), at('barbarism', .25), at('settlers', 0), at('settlers', .25)); if (a <= 0) return;
  tmBg('#232a33', DEEP);
  const spots = [[.24, .44, 'KURDS'], [.5, .62, 'SYRIA'], [.76, .42, 'ISLAMIC STATE']];
  for (let i = 0; i < spots.length; i++) {
    const t = ramp(P, at('barbarism', .18 + i * .16), at('barbarism', .36 + i * .16)); if (t <= 0) continue;
    const x = cw * spots[i][0], y = chh * spots[i][1];
    dot(x, y, fs(2.2), RED, a * t * .85);
    ring(x, y, fs(3.6), RED, 2, a * t * .6);
    text(spots[i][2], x, y + fs(5), { size: 2.4, align: 'center', fill: PALE, a: a * t });
  }
  text('THE LOGICS SPREAD', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('BARBARIZATION OF A REGION', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE MIDDLE EAST', fs(3), fs(4.5), { size: 3, a });
}
function sSettlers(P) {
  const a = win(P, at('settlers', 0), at('settlers', .25), at('legitimacy', 0), at('legitimacy', .25)); if (a <= 0) return;
  tmBg('#f2e3c2', SAND);
  dot(cw * .82, chh * .22, fs(3.2), '#e8b34b', a);
  const grow = ramp(P, at('settlers', .2), at('settlers', .8));
  tmHouse(cw * .36, chh * .56, cw * .26, chh * .22 * grow, PALE, a);
  tmTree(cw * .2, chh * .88, fs(4) * grow, OLIVE, a); tmTree(cw * .8, chh * .88, fs(4) * grow, OLIVE, a);
  tmFigure(cw * .44, chh * .92, fs(2), TERRA, a); tmFigure(cw * .56, chh * .92, fs(2), OLIVE, a);
  text('PART OF THE LAND NOW', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('PART OF THE FUTURE — NOT BY OPPRESSION', cw / 2, chh * .96, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE SETTLERS', fs(3), fs(4.5), { size: 3, a });
}
function sLegitimacy(P) {
  const a = win(P, at('legitimacy', 0), at('legitimacy', .25), at('germany', 0), at('germany', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const bx = cw * .28, by = chh * .3, bw = cw * .44, bh = chh * .44;
  tmBox(bx, by, bw, bh, '#8a6f4d', a);
  for (let i = 0; i < 4; i++) tmBox(bx + fs(2) + i * fs(5), by + fs(3), fs(3.4), fs(4), SKYBLUE, a * .85);
  const q = ramp(P, at('legitimacy', .25), at('legitimacy', .7));
  text('?', cw * .5, chh * .86, { size: 6, align: 'center', fill: RED, a: a * q });
  text('A THRIVING STATE, A QUESTIONED FOUNDATION', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('MORAL LEGITIMACY', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE QUESTION', fs(3), fs(4.5), { size: 3, a });
}
function sGermany(P) {
  const a = win(P, at('germany', 0), at('germany', .25), at('myths', 0), at('myths', .25)); if (a <= 0) return;
  tmBg('#e9d9bd', SAND);
  const bx = cw * .3, by = chh * .32, bw = cw * .4, bh = chh * .4;
  tmBox(bx, by, bw, bh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh); ctx.globalAlpha = 1;
  const lines = ['1945', '"A NEW GERMANY"', 'RECOGNITION', 'A CARTE BLANCHE'];
  for (let i = 0; i < lines.length; i++) {
    const t = ramp(P, at('germany', .2 + i * .12), at('germany', .36 + i * .12)); if (t <= 0) continue;
    text(lines[i], bx + bw / 2, by + fs(5) + i * fs(3.6), { size: 2.5, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('EUROPE\'S EXIT FROM GUILT', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE DEAL AFTER THE WAR', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE RECKONING', fs(3), fs(4.5), { size: 3, a });
}
function sMyths(P) {
  const a = win(P, at('myths', 0), at('myths', .25), at('future', 0), at('future', .25)); if (a <= 0) return;
  tmBg('#efe3c8', SAND);
  const lines = ['NOT EMPTY', 'COLONIZED, NOT "REDEEMED"', 'DISPOSSESSED, NOT DEPARTED'];
  for (let i = 0; i < lines.length; i++) {
    const t = ramp(P, at('myths', .18 + i * .16), at('myths', .36 + i * .16)); if (t <= 0) continue;
    text(lines[i], cw / 2, chh * (.4 + i * .15), { size: 3.1, align: 'center', fill: i % 2 ? TERRA : RED, a: a * t });
  }
  text('THE TEN MYTHS, REVISITED', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('MYTHOLOGIES ARE NOT TRUTHS', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE RECAP', fs(3), fs(4.5), { size: 3, a });
}
function sFuture(P) {
  const a = ramp(P, at('future', 0), at('future', .3)); if (a <= 0) return;
  const rise = ramp(P, at('future', .2), at('future', .9));
  tmBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.8 - .44 * rise), fs(4.4), '#e8b34b', a);
  tmBox(0, chh * .82, cw, chh * .18, OLIVE, a * .4);
  tmFigure(cw * .42, chh * .84, fs(1.8), OLIVE, a); tmFigure(cw * .5, chh * .84, fs(1.8), TERRA, a); tmFigure(cw * .58, chh * .84, fs(1.8), DEEP, a);
  text('A BETTER ENDING', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('ONE DEMOCRATIC STATE FOR ALL', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sFiftyyears(P); sLogics(P); sStrategy(P); sBarbarism(P); sSettlers(P);
  sLegitimacy(P); sGermany(P); sMyths(P); sFuture(P);
  paperTop(.6);
});
