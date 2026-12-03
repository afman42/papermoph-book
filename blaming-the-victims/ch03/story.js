/* story.js — Blaming the Victims, chapter 2 "Disinformation and the Palestine Question" (Norman G. Finkelstein): one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141118', OLIVE = '#6b7c4a', TERRA = '#5a4a6b', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function bvBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function bvBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function bvFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bvLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function bvBook(x, y, w, h, col, a) {
  bvBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.strokeStyle = DEEP; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  bvLine(x + w * .12, y + h * .2, x + w * .12, y + h * .8, PALE, a * .7, 2);
}
function bvCard(x, y, w, h, a) {
  bvBox(x, y, w, h, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
}
function bvBar(x, y, w, h, col, a) { bvBox(x, y, w, h, col, a); }

function sChorus(P) {
  const a = win(P, at('chorus', 0), at('chorus', .25), at('fraud', 0), at('fraud', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvBook(cw * .36, chh * .3, cw * .28, chh * .42, TERRA, a);
  text('FROM TIME', cw / 2, chh * .46, { size: 2.6, align: 'center', fill: PALE, a });
  text('IMMEMORIAL', cw / 2, chh * .54, { size: 2.6, align: 'center', fill: PALE, a });
  for (let i = 0; i < 3; i++) text('★', cw * (.42 + i * .08), chh * .82, { size: 3, align: 'center', fill: '#e8b34b', a });
  text('REVIEWED EVERYWHERE · 1984', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('STARTLING DETECTIVE WORK', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE CHORUS', fs(3), fs(4.5), { size: 3, a });
}
function sFraud(P) {
  const a = win(P, at('fraud', 0), at('fraud', .25), at('growth', 0), at('growth', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  bvCard(cw * .14, chh * .38, cw * .32, chh * .3, a);
  bvCard(cw * .54, chh * .38, cw * .32, chh * .3, a);
  text('FALSIFIED', cw * .3, chh * .5, { size: 2.6, align: 'center', fill: RED, a });
  text('EVIDENCE', cw * .3, chh * .58, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('UNSUPPORTED', cw * .7, chh * .5, { size: 2.4, align: 'center', fill: RED, a });
  text('CONCLUSIONS', cw * .7, chh * .58, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('A SPECTACULAR FRAUD', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('PLUS PLAGIARISM', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE CHARGE', fs(3), fs(4.5), { size: 3, a });
}
function sGrowth(P) {
  const a = win(P, at('growth', 0), at('growth', .25), at('numbers', 0), at('numbers', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvCard(cw * .18, chh * .32, cw * .64, chh * .4, a);
  text('CARR-SAUNDERS · 1936', cw / 2, chh * .42, { size: 2.6, align: 'center', fill: TERRA, a });
  text('QUARANTINE EXPLAINS THE FALL', cw / 2, chh * .52, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  const cut = ramp(P, at('growth', .3), at('growth', .7));
  bvLine(cw * .3, chh * .62, cw * (.3 + .4 * cut), chh * .62, RED, a * cut, 3);
  text('A QUALIFIER DELETED — A CONTRADICTION INVENTED', cw / 2, chh * .88, { size: 2.3, align: 'center', fill: TERRA, a });
  chip('NATURAL INCREASE', fs(3), fs(4.5), { size: 3, a });
}
function sNumbers(P) {
  const a = win(P, at('numbers', 0), at('numbers', .25), at('iceberg', 0), at('iceberg', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const vals = [['200K', .18], ['370K', .32], ['1.3M', .6], ['3.7M', .95]];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('numbers', .15 + i * .14), at('numbers', .35 + i * .14)); if (t <= 0) continue;
    const h = chh * .36 * vals[i][1] * t;
    bvBar(cw * (.16 + i * .18), chh * .74 - h, cw * .13, h, i === 3 ? RED : TERRA, a * t);
    text(vals[i][0], cw * (.225 + i * .18), chh * .8, { size: 2.3, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('ESTIMATES THAT SWING WILDLY', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NEARLY TRIPLE THE 1947 POPULATION', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE NUMBERS', fs(3), fs(4.5), { size: 3, a });
}
function sIceberg(P) {
  const a = win(P, at('iceberg', 0), at('iceberg', .25), at('surgery', 0), at('surgery', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  const grow = ramp(P, at('iceberg', .2), at('iceberg', .8));
  bvBar(cw * .2, chh * .7 - chh * .3 * grow, cw * .18, chh * .3 * grow, OLIVE, a);
  text('× 2.7', cw * .29, chh * .8, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  bvBar(cw * .58, chh * .7 - chh * .31 * grow, cw * .18, chh * .31 * grow, SKYBLUE, a);
  text('1947', cw * .67, chh * .8, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('HER OWN DATA REFUTE HER', cw / 2, chh * .22, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('UNTENABLE BY HER OWN RECKONING', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE ICEBERG TEST', fs(3), fs(4.5), { size: 3, a });
}
function sSurgery(P) {
  const a = win(P, at('surgery', 0), at('surgery', .25), at('hauranis', 0), at('hauranis', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvCard(cw * .14, chh * .34, cw * .72, chh * .16, a);
  text('IN CERTAIN INDIVIDUAL CASES', cw / 2, chh * .44, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  const trim = ramp(P, at('surgery', .3), at('surgery', .7));
  bvBox(cw * .14, chh * .34, cw * .72 * trim * .4, chh * .16, RED, a * trim * .35);
  bvCard(cw * .14, chh * .58, cw * .72, chh * .16, a);
  text('EVIDENCE ABOUNDED', cw / 2, chh * .68, { size: 2.7, align: 'center', fill: TERRA, a });
  text('MAJOR SURGERY ON QUOTATIONS', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('3,800 BECOMES TENS OF THOUSANDS', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE METHOD', fs(3), fs(4.5), { size: 3, a });
}
function sHauranis(P) {
  const a = win(P, at('hauranis', 0), at('hauranis', .25), at('areas', 0), at('areas', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvCard(cw * .16, chh * .32, cw * .68, chh * .4, a);
  text('30,000–36,000', cw / 2, chh * .46, { size: 3.4, align: 'center', fill: TERRA, a });
  text('GROSSLY EXAGGERATED', cw / 2, chh * .58, { size: 2.6, align: 'center', fill: RED, a });
  const repeat = ramp(P, at('hauranis', .25), at('hauranis', .8));
  for (let i = 0; i < 7; i++) dot(cw * (.24 + i * .085), chh * .84, fs(1), '#e8b34b', a * (i / 7 < repeat ? 1 : .2));
  text('REPEATED SEVEN TIMES AS HARD EVIDENCE', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('THE REFUTATION DISAPPEARS', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE HAURANIS', fs(3), fs(4.5), { size: 3, a });
}
function sAreas(P) {
  const a = win(P, at('areas', 0), at('areas', .25), at('grouping', 0), at('grouping', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const cols = [TERRA, SKYBLUE, OLIVE, RED, STONE];
  const labs = ['I', 'II', 'III', 'IV', 'V'];
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('areas', .12 + i * .1), at('areas', .3 + i * .1)); if (t <= 0) continue;
    const x = cw * (.1 + i * .17);
    bvBox(x, chh * .38, cw * .14, chh * .3, cols[i], a * t * .5);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i]; ctx.lineWidth = 2; ctx.strokeRect(x, chh * .38, cw * .14, chh * .3); ctx.globalAlpha = 1;
    text(labs[i], x + cw * .07, chh * .56, { size: 3.4, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('−111,000 IN AREA IV', cw / 2, chh * .82, { size: 2.9, align: 'center', fill: RED, a });
  text('FIVE AREAS, ONE HIDDEN SHORTFALL', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  chip('THE MAP', fs(3), fs(4.5), { size: 3, a });
}
function sGrouping(P) {
  const a = win(P, at('grouping', 0), at('grouping', .25), at('plagiarism', 0), at('plagiarism', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvBox(cw * .1, chh * .36, cw * .5, chh * .34, TERRA, a * .3);
  bvBox(cw * .62, chh * .36, cw * .28, chh * .34, OLIVE, a * .3);
  text('I · II · III', cw * .35, chh * .54, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('IV · V', cw * .76, chh * .54, { size: 3, align: 'center', fill: '#3a3a32', a });
  const shift = ramp(P, at('grouping', .3), at('grouping', .75));
  bvLine(cw * .62, chh * .36, cw * (.62 - .12 * shift), chh * .36, RED, a, 3);
  text('LABELS REARRANGED, SHIFT CONCEALED', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('GROUPED PLAINLY, MOVEMENTS CANCEL OUT', cw / 2, chh * .86, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE GROUPING', fs(3), fs(4.5), { size: 3, a });
}
function sPlagiarism(P) {
  const a = win(P, at('plagiarism', 0), at('plagiarism', .25), at('calculation', 0), at('calculation', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvBook(cw * .14, chh * .36, cw * .3, chh * .36, STONE, a);
  bvBook(cw * .56, chh * .36, cw * .3, chh * .36, TERRA, a);
  text('1944', cw * .29, chh * .52, { size: 2.8, align: 'center', fill: PALE, a });
  text('1984', cw * .71, chh * .52, { size: 2.8, align: 'center', fill: PALE, a });
  const copy = ramp(P, at('plagiarism', .25), at('plagiarism', .75));
  bvLine(cw * .44, chh * .54, cw * (.44 + .12 * copy), chh * .54, '#e8b34b', a, 4);
  text('FRANKENSTEIN → PETERS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ERRORS TRAVEL UNCHANGED', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE COPY', fs(3), fs(4.5), { size: 3, a });
}
function sCalculation(P) {
  const a = win(P, at('calculation', 0), at('calculation', .25), at('silence', 0), at('silence', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvCard(cw * .16, chh * .34, cw * .68, chh * .38, a);
  text('141,000 → 252,000', cw / 2, chh * .48, { size: 3.2, align: 'center', fill: TERRA, a });
  text('1882 · 1895', cw / 2, chh * .59, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('SAME SOURCES · SAME FIGURES · SAME CONCLUSION', cw / 2, chh * .88, { size: 2.3, align: 'center', fill: '#3a3a32', a });
  text('THE TOUR DE FORCE, LIFTED', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  chip('THE CALCULATION', fs(3), fs(4.5), { size: 3, a });
}
function sSilence(P) {
  const a = win(P, at('silence', 0), at('silence', .25), at('unravel', 0), at('unravel', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  bvFigure(cw * .5, chh * .66, fs(3), PALE, a);
  text('✕', cw * .56, chh * .42, { size: 5, align: 'center', fill: RED, a });
  text('NO DEBATE ALLOWED', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('AN AWARD FOLLOWS ANYWAY', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('AMERICA, 1984', fs(3), fs(4.5), { size: 3, a });
}
function sUnravel(P) {
  const a = win(P, at('unravel', 0), at('unravel', .25), at('haifa', 0), at('haifa', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvCard(cw * .12, chh * .36, cw * .34, chh * .32, a);
  bvCard(cw * .54, chh * .36, cw * .34, chh * .32, a);
  text('HOURANI', cw * .29, chh * .46, { size: 2.6, align: 'center', fill: TERRA, a });
  text('WORTHLESS', cw * .29, chh * .55, { size: 2.4, align: 'center', fill: RED, a });
  text('GILMOURS', cw * .71, chh * .46, { size: 2.6, align: 'center', fill: TERRA, a });
  text('PREPOSTEROUS', cw * .71, chh * .55, { size: 2.2, align: 'center', fill: RED, a });
  text('BRITAIN AND ISRAEL, 1985', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE EFFORT UNRAVELS', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE REVERSAL', fs(3), fs(4.5), { size: 3, a });
}
function sHaifa(P) {
  const a = ramp(P, at('haifa', 0), at('haifa', .3)); if (a <= 0) return;
  bvBg('#f7ecd2', '#e9d9bd');
  for (let i = 0; i < 6; i++) bvFigure(cw * (.2 + i * .12), chh * .74, fs(1.9), OLIVE, a);
  text('HAIFA · JUNE 1986', cw / 2, chh * .28, { size: 3.2, align: 'center', fill: '#3a3a32', a });
  text('DEMOGRAPHERS RIDICULE THE THESES', cw / 2, chh * .44, { size: 2.6, align: 'center', fill: TERRA, a });
  text('ONLY TWO ENDORSERS STEP BACK', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#3a3a32', a });
}

scrollStory(P => {
  sChorus(P); sFraud(P); sGrowth(P); sNumbers(P); sIceberg(P); sSurgery(P);
  sHauranis(P); sAreas(P); sGrouping(P); sPlagiarism(P); sCalculation(P); sSilence(P);
  sUnravel(P); sHaifa(P);
  paperTop(.6);
});
