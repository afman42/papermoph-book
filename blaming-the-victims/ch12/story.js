/* story.js — Blaming the Victims, chapter 11 "A Profile of the Palestinian People": one scene per step, drawn from P alone. */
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

function sAncient(P) {
  const a = win(P, at('ancient', 0), at('ancient', .25), at('society', 0), at('society', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  dot(cw * .82, chh * .22, fs(3.4), '#e8b34b', a);
  const grow = ramp(P, at('ancient', .2), at('ancient', .85));
  bvBox(cw * .3, chh * (.7 - .3 * grow), cw * .14, chh * .3 * grow, STONE, a);
  bvHouse(cw * .5, chh * .62, cw * .14, chh * .16, PALE, a);
  bvTree(cw * .2, chh * .84, fs(4.4), OLIVE, a); bvTree(cw * .78, chh * .84, fs(4.4), OLIVE, a);
  text('JERICHO · 9,000 YEARS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('FILASTIN, WATERED BY RAIN AND DEW', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE ANCIENT LAND', fs(3), fs(4.5), { size: 3, a });
}
function sSociety(P) {
  const a = win(P, at('society', 0), at('society', .25), at('zionism', 0), at('zionism', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('society', .18 + i * .1), at('society', .36 + i * .1)); if (t <= 0) continue;
    bvHouse(cw * (.12 + i * .17), chh * .6, cw * .11, chh * .16 * t, PALE, a * t);
  }
  bvTree(cw * .14, chh * .86, fs(3.8), OLIVE, a); bvTree(cw * .88, chh * .86, fs(3.8), OLIVE, a);
  bvFigure(cw * .45, chh * .88, fs(1.8), OLIVE, a); bvFigure(cw * .56, chh * .88, fs(1.8), TERRA, a);
  text('500 VILLAGES · OLD CITIES', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('AN ARAB MAJORITY UNTIL 1948', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE SOCIETY', fs(3), fs(4.5), { size: 3, a });
}
function sZionism(P) {
  const a = win(P, at('zionism', 0), at('zionism', .25), at('myth', 0), at('myth', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  const pulse = ramp(P, at('zionism', .2), at('zionism', .9));
  ring(cw * .5, chh * .52, fs(4 + 3 * pulse), RED, 3, a * .8);
  dot(cw * .5, chh * .52, fs(2.4), RED, a);
  bvLine(cw * .2, chh * .52, cw * .42, chh * .52, SKYBLUE, a, 3.5);
  bvLine(cw * .58, chh * .52, cw * .8, chh * .52, '#e8b34b', a, 3.5);
  text('IN', cw * .22, chh * .4, { size: 2.8, align: 'center', fill: SKYBLUE, a });
  text('OUT', cw * .78, chh * .4, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  text('THE HEARTBEAT OF ZIONISM', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('KING-CRANE · 1919', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('PUMPING IN, PUMPING OUT', fs(3), fs(4.5), { size: 3, a });
}
function sMyth(P) {
  const a = win(P, at('myth', 0), at('myth', .25), at('mandate', 0), at('mandate', .25)); if (a <= 0) return;
  bvBg('#e9d9bd', SAND);
  bvHill(cw * .3, chh * .8, cw * .6, chh * .15, STONE, a * .55);
  bvHill(cw * .78, chh * .8, cw * .5, chh * .12, STONE, a * .4);
  const reveal = ramp(P, at('myth', .35), at('myth', .85));
  for (let i = 0; i < 6; i++) bvFigure(cw * (.18 + i * .13), chh * .86, fs(1.7), OLIVE, a * reveal);
  text('"AN EMPTY WASTELAND"', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a: a * (1 - reveal * .5) });
  text('BUT THE LAND WAS SOWN', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a: a * reveal });
  chip('THE MYTH', fs(3), fs(4.5), { size: 3, a });
}
function sMandate(P) {
  const a = win(P, at('mandate', 0), at('mandate', .25), at('economy', 0), at('economy', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvBox(cw * .16, chh * .4, cw * .68, chh * .12, OLIVE, a * .6);
  const shift = ramp(P, at('mandate', .25), at('mandate', .85));
  bvBox(cw * .16, chh * .4, cw * .68 * (.1 + .4 * shift), chh * .12, TERRA, a * .8);
  bvBox(cw * .16, chh * .6, cw * .68, chh * .12, PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .16, chh * .6, cw * .68, chh * .12); ctx.globalAlpha = 1;
  text('"NON-JEWISH COMMUNITIES"', cw * .5, chh * .68, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('ONE IN TEN → ONE IN TWO', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE MANDATE · 1922–48', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('BY LAW', fs(3), fs(4.5), { size: 3, a });
}
function sEconomy(P) {
  const a = win(P, at('economy', 0), at('economy', .25), at('nogovernment', 0), at('nogovernment', .25)); if (a <= 0) return;
  bvBg('#e9dfc8', SAND);
  bvBox(cw * .14, chh * .38, cw * .72, chh * .3, OLIVE, a * .35);
  const fence = ramp(P, at('economy', .25), at('economy', .8));
  for (let i = 0; i < 7; i++) bvLine(cw * (.18 + i * .11), chh * .38, cw * (.18 + i * .11), chh * (.38 + .3 * fence), TERRA, a * fence, 3);
  bvFigure(cw * .5, chh * .88, fs(2.2), OLIVE, a);
  text('"A SEA OF THORNS"', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('HOPE SIMPSON · 1930', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE FENCED LAND', fs(3), fs(4.5), { size: 3, a });
}
function sNogovernment(P) {
  const a = win(P, at('nogovernment', 0), at('nogovernment', .25), at('refugees', 0), at('refugees', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  bvBox(cw * .3, chh * .34, cw * .4, chh * .36, PALE, a * .15);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .3, chh * .34, cw * .4, chh * .36); ctx.globalAlpha = 1;
  text('?', cw * .5, chh * .56, { size: 7, align: 'center', fill: '#e8b34b', a });
  text('NO SELF-GOVERNMENT', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('"WHY NOT PALESTINE?" · MAGNES', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THIRTY YEARS', fs(3), fs(4.5), { size: 3, a });
}
function sRefugees(P) {
  const a = win(P, at('refugees', 0), at('refugees', .25), at('plo', 0), at('plo', .25)); if (a <= 0) return;
  bvBg('#23202b', DEEP);
  bvHouse(cw * .14, chh * .55, cw * .14, chh * .18, PALE, a * .8);
  const walk = ramp(P, at('refugees', .2), at('refugees', .9));
  for (let i = 0; i < 6; i++) bvFigure(cw * (.34 + i * .1 * walk), chh * .84, fs(1.7), '#e8b34b', a);
  bvLine(cw * .3, chh * .88, cw * .92, chh * .88, STONE, a * .6, 2);
  text('780,000 REFUGEES · 1948', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('A PEOPLE FRAGMENTED', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE DISPERSION', fs(3), fs(4.5), { size: 3, a });
}
function sPlo(P) {
  const a = win(P, at('plo', 0), at('plo', .25), at('war1967', 0), at('war1967', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const steps = [['HIGHER COMMITTEE', '1946'], ['ALL PALESTINE', '1948'], ['PLO', '1964']];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('plo', .2 + i * .14), at('plo', .4 + i * .14)); if (t <= 0) continue;
    const x = cw * (.2 + i * .3);
    dot(x, chh * .5, fs(2.4), TERRA, a * t);
    text(steps[i][0], x, chh * .36, { size: 2.3, align: 'center', fill: '#3a3a32', a: a * t });
    text(steps[i][1], x, chh * .66, { size: 2.4, align: 'center', fill: TERRA, a: a * t });
    if (i < 2) bvLine(x + fs(3.2), chh * .5, x + cw * .3 - fs(3.2), chh * .5, STONE, a * t, 2.5);
  }
  text('RECOGNIZED AT RABAT · 1974', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('MISSIONS IN 90 CAPITALS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE REPRESENTATIVE', fs(3), fs(4.5), { size: 3, a });
}
function sWar1967(P) {
  const a = win(P, at('war1967', 0), at('war1967', .25), at('aims', 0), at('aims', .25)); if (a <= 0) return;
  bvBg('#23202b', DEEP);
  bvBox(cw * .14, chh * .36, cw * .72, chh * .34, OLIVE, a * .3);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('war1967', .2 + i * .1), at('war1967', .38 + i * .1)); if (t <= 0) continue;
    bvHouse(cw * (.2 + i * .14), chh * .5, cw * .09, chh * .13 * t, '#e8b34b', a * t);
  }
  bvLine(cw * .14, chh * .36, cw * .86, chh * .36, RED, a, 3);
  text('OCCUPATION · 1967', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('110 SETTLEMENTS · HALF THE LAND', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('WEST BANK AND GAZA', fs(3), fs(4.5), { size: 3, a });
}
function sAims(P) {
  const a = win(P, at('aims', 0), at('aims', .25), at('lebanon', 0), at('lebanon', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  bvBox(cw * .16, chh * .34, cw * .3, chh * .34, SKYBLUE, a * .45);
  bvBox(cw * .54, chh * .34, cw * .3, chh * .34, OLIVE, a * .45);
  bvFigure(cw * .31, chh * .58, fs(2), TERRA, a); bvFigure(cw * .69, chh * .58, fs(2), TERRA, a);
  text('ONE STATE', cw * .31, chh * .8, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('INDEPENDENT STATE', cw * .69, chh * .8, { size: 2.3, align: 'center', fill: '#3a3a32', a });
  text('FROM SHARED TO SEPARATE', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('428 SEATS · AN EMBRYONIC STATE', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE VISION', fs(3), fs(4.5), { size: 3, a });
}
function sLebanon(P) {
  const a = win(P, at('lebanon', 0), at('lebanon', .25), at('demography', 0), at('demography', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('lebanon', .15 + i * .1), at('lebanon', .3 + i * .1)); if (t <= 0) continue;
    bvHouse(cw * (.16 + i * .19), chh * .55, cw * .13, chh * .2 * t, PALE, a * t);
  }
  const fall = ramp(P, at('lebanon', .55), at('lebanon', .9));
  bvBox(cw * .12, chh * .55, cw * .76 * fall, chh * .22, DEEP, a * fall * .8);
  text('LEBANON · 1982', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('INSTITUTIONS DESTROYED', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE INVASION', fs(3), fs(4.5), { size: 3, a });
}
function sDemography(P) {
  const a = win(P, at('demography', 0), at('demography', .25), at('control', 0), at('control', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  const bars = [['INSIDE PALESTINE', .425, OLIVE], ['JORDAN', .266, TERRA], ['SYRIA & LEBANON', .112, SKYBLUE], ['ELSEWHERE', .197, STONE]];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('demography', .2 + i * .12), at('demography', .48 + i * .12)); if (t <= 0) continue;
    const y = chh * (.34 + i * .14);
    bvBox(cw * .16, y, cw * .68 * bars[i][1] * t, chh * .08, bars[i][2], a * .85);
    text(bars[i][0], cw * .16, y - fs(.8), { size: 2.1, fill: '#3a3a32', a: a * t });
  }
  text('4.5 MILLION · 1984', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('FEWER THAN HALF AT HOME', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE SCATTERING', fs(3), fs(4.5), { size: 3, a });
}
function sControl(P) {
  const a = win(P, at('control', 0), at('control', .25), at('conclusion', 0), at('conclusion', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvBox(cw * .16, chh * .34, cw * .3, chh * .36, TERRA, a * .5);
  bvBox(cw * .54, chh * .34, cw * .3, chh * .36, OLIVE, a * .5);
  text('PRIMARY', cw * .31, chh * .48, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('MARKET', cw * .31, chh * .57, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('SECONDARY', cw * .69, chh * .48, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('MARKET', cw * .69, chh * .57, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  bvLine(cw * .5, chh * .3, cw * .5, chh * .74, RED, a, 3);
  text('INTERNAL COLONIALISM', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('HALF THE INCOME · TWICE THE CROWDING', cw / 2, chh * .9, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE DUAL MARKET', fs(3), fs(4.5), { size: 3, a });
}
function sConclusion(P) {
  const a = ramp(P, at('conclusion', 0), at('conclusion', .3)); if (a <= 0) return;
  const rise = ramp(P, at('conclusion', .2), at('conclusion', .9));
  bvBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.78 - .42 * rise), fs(4.5), '#e8b34b', a);
  bvHill(cw * .25, chh * .9, cw * .6, chh * .12, STONE, a * .6);
  bvHill(cw * .78, chh * .9, cw * .55, chh * .1, STONE, a * .45);
  bvTree(cw * .3, chh * .86, fs(3.6), OLIVE, a); bvTree(cw * .7, chh * .86, fs(3.6), OLIVE, a);
  bvFigure(cw * .46, chh * .9, fs(1.6), OLIVE, a); bvFigure(cw * .56, chh * .9, fs(1.6), TERRA, a);
  text('A NATION WITHOUT A STATE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('DEMOCRACY AND JUSTICE', cw / 2, chh * .97, { size: 2.7, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sAncient(P); sSociety(P); sZionism(P); sMyth(P); sMandate(P); sEconomy(P);
  sNogovernment(P); sRefugees(P); sPlo(P); sWar1967(P); sAims(P); sLebanon(P);
  sDemography(P); sControl(P); sConclusion(P);
  paperTop(.6);
});
