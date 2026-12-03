/* story.js — Blaming the Victims, chapter 10 "Palestinian Peasant Resistance to Zionism Before World War I": one scene per step, drawn from P alone. */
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
  bvLine(x + w * .12, y, x + w * .12, y + h, PALE, a * .8, 2);
}

function sVictors(P) {
  const a = win(P, at('victors', 0), at('victors', .25), at('sources', 0), at('sources', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('victors', .2 + i * .1), at('victors', .38 + i * .1)); if (t <= 0) continue;
    bvBook(cw * (.2 + i * .13), chh * .42, cw * .1, chh * .3, i % 2 ? TERRA : OLIVE, a * t);
  }
  const lost = ramp(P, at('victors', .55), at('victors', .9));
  bvBox(cw * .2, chh * .42, cw * .62 * lost, chh * .3, DEEP, a * lost * .75);
  text('ARCHIVES LOST AND SEIZED', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('HISTORY BY THE VICTORS', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE MISSING RECORD', fs(3), fs(4.5), { size: 3, a });
}
function sSources(P) {
  const a = win(P, at('sources', 0), at('sources', .25), at('awareness', 0), at('awareness', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvBox(cw * .14, chh * .3, cw * .3, chh * .4, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .14, chh * .3, cw * .3, chh * .4); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) bvLine(cw * .18, chh * (.38 + i * .06), cw * .4, chh * (.38 + i * .06), STONE, a * .7, 2);
  bvFigure(cw * .66, chh * .8, fs(2.6), OLIVE, a);
  text('?', cw * .66, chh * .38, { size: 6, align: 'center', fill: RED, a });
  text('NO ARABIC SOURCES', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NO PERMISSION TO NARRATE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('OBJECT, NOT SUBJECT', fs(3), fs(4.5), { size: 3, a });
}
function sAwareness(P) {
  const a = win(P, at('awareness', 0), at('awareness', .25), at('landcode', 0), at('landcode', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('awareness', .18 + i * .09), at('awareness', .34 + i * .09)); if (t <= 0) continue;
    const x = cw * (.12 + i * .13), y = chh * (.5 + (i % 2) * .1);
    bvBox(x, y, cw * .11, chh * .2, '#ffffff', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = TERRA; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .11, chh * .2); ctx.globalAlpha = 1;
  }
  dot(cw * .5, chh * .32, fs(2.4), '#e8b34b', a);
  text('1908 · THE PRESS IS FREE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('600 ARTICLES ON ZIONISM', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('AWARENESS', fs(3), fs(4.5), { size: 3, a });
}
function sLandcode(P) {
  const a = win(P, at('landcode', 0), at('landcode', .25), at('press', 0), at('press', .25)); if (a <= 0) return;
  bvBg('#e9dfc8', SAND);
  bvBox(cw * .12, chh * .34, cw * .76, chh * .34, OLIVE, a * .35);
  const split = ramp(P, at('landcode', .25), at('landcode', .8));
  for (let i = 1; i < 4; i++) bvLine(cw * (.12 + i * .19), chh * .34, cw * (.12 + i * .19), chh * .68, TERRA, a * split, 3);
  bvFigure(cw * .24, chh * .86, fs(2), OLIVE, a); bvFigure(cw * .76, chh * .86, fs(2), TERRA, a);
  text('MASHA\'A → REGISTRATION', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('LAND CODE · 1858', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE REGISTER', fs(3), fs(4.5), { size: 3, a });
}
function sPress(P) {
  const a = win(P, at('press', 0), at('press', .25), at('colonies', 0), at('colonies', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  bvHouse(cw * .14, chh * .55, cw * .18, chh * .22, PALE, a);
  bvHouse(cw * .68, chh * .55, cw * .18, chh * .22, PALE, a);
  for (let i = 0; i < 8; i++) {
    const t = ramp(P, at('press', .18 + i * .07), at('press', .32 + i * .07)); if (t <= 0) continue;
    dot(cw * (.2 + i * .085), chh * .4, fs(1.1), '#e8b34b', a * t);
  }
  bvFigure(cw * .5, chh * .88, fs(2.2), OLIVE, a);
  text('EIGHT NEWSPAPERS BY 1914', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE VILLAGE NOTICES EVERY SALE', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('A CHANGING SOCIETY', fs(3), fs(4.5), { size: 3, a });
}
function sColonies(P) {
  const a = win(P, at('colonies', 0), at('colonies', .25), at('petah', 0), at('petah', .25)); if (a <= 0) return;
  bvBg('#e9dfc8', SAND);
  bvHill(cw * .3, chh * .78, cw * .6, chh * .14, STONE, a * .5);
  bvHill(cw * .78, chh * .78, cw * .5, chh * .11, STONE, a * .4);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('colonies', .18 + i * .1), at('colonies', .34 + i * .1)); if (t <= 0) continue;
    bvHouse(cw * (.14 + i * .17), chh * (.6 - (i % 2) * .05), cw * .1, chh * .13 * t, PALE, a * t);
  }
  bvTree(cw * .12, chh * .86, fs(3.6), OLIVE, a); bvTree(cw * .9, chh * .86, fs(3.6), OLIVE, a);
  text('44 COLONIES · 12,000 ON THE LAND', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('AMONG 600,000 ARABS', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE LOWLANDS', fs(3), fs(4.5), { size: 3, a });
}
function sPetah(P) {
  const a = win(P, at('petah', 0), at('petah', .25), at('labor', 0), at('labor', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  bvHouse(cw * .36, chh * .42, cw * .28, chh * .24, PALE, a);
  const clash = ramp(P, at('petah', .35), at('petah', .75));
  bvFigure(cw * .24, chh * .86, fs(2.2), OLIVE, a); bvFigure(cw * .76, chh * .86, fs(2.2), '#e8b34b', a);
  bvLine(cw * .27, chh * .74, cw * .4, chh * .66, OLIVE, a * clash, 3);
  bvLine(cw * .73, chh * .74, cw * .6, chh * .66, '#e8b34b', a * clash, 3);
  text('PETAH TIQVA · 1886', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('SOLD OVER THEIR HEADS', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE FIRST CLASH', fs(3), fs(4.5), { size: 3, a });
}
function sLabor(P) {
  const a = win(P, at('labor', 0), at('labor', .25), at('tiberias', 0), at('tiberias', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvBox(cw * .12, chh * .36, cw * .76, chh * .3, OLIVE, a * .3);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('labor', .2 + i * .12), at('labor', .4 + i * .12)); if (t <= 0) continue;
    bvFigure(cw * (.22 + i * .18), chh * .58, fs(2), i < 2 ? OLIVE : TERRA, a * t);
  }
  bvLine(cw * .5, chh * .3, cw * .5, chh * .72, RED, a, 3);
  text('THE CONQUEST OF LABOR', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"REMOVE THE PEASANTS" · RUPPIN', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: RED, a });
  chip('DISPOSSESSION', fs(3), fs(4.5), { size: 3, a });
}
function sTiberias(P) {
  const a = win(P, at('tiberias', 0), at('tiberias', .25), at('hashomer', 0), at('hashomer', .25)); if (a <= 0) return;
  bvBg('#e9d9bd', SAND);
  const villages = ['AL-SHAJARA', 'MISHA', 'MELHAMIYYA'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('tiberias', .18 + i * .12), at('tiberias', .36 + i * .12)); if (t <= 0) continue;
    const x = cw * (.16 + i * .27);
    bvHouse(x, chh * .52, cw * .16, chh * .18 * t, PALE, a * t);
    text(villages[i], x + cw * .08, chh * .8, { size: 2.2, align: 'center', fill: '#3a3a32', a: a * t });
  }
  bvFigure(cw * .5, chh * .36, fs(2.2), TERRA, a);
  text('70,000 DUNAMS · 1901–02', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ARSLAN OPPOSES THE SALE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('TIBERIAS', fs(3), fs(4.5), { size: 3, a });
}
function sHashomer(P) {
  const a = win(P, at('hashomer', 0), at('hashomer', .25), at('afula', 0), at('afula', .25)); if (a <= 0) return;
  bvBg('#23202b', DEEP);
  dot(cw * .85, chh * .18, fs(2.6), PALE, a * .9);
  bvHouse(cw * .4, chh * .5, cw * .2, chh * .18, PALE, a);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('hashomer', .2 + i * .12), at('hashomer', .4 + i * .12)); if (t <= 0) continue;
    const x = cw * (.24 + i * .17);
    bvFigure(x, chh * .86, fs(2), '#e8b34b', a * t);
    bvLine(x, chh * .74, x + fs(2.2), chh * .66, PALE, a * t, 3);
  }
  text('HASHOMER FOUNDED · 1909', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('THE NUCLEUS OF AN ARMY', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE GUARD', fs(3), fs(4.5), { size: 3, a });
}
function sAfula(P) {
  const a = win(P, at('afula', 0), at('afula', .25), at('sellers', 0), at('sellers', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvBox(cw * .16, chh * .3, cw * .3, chh * .42, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = TERRA; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .16, chh * .3, cw * .3, chh * .42); ctx.globalAlpha = 1;
  text('"SALADIN"', cw * .31, chh * .5, { size: 2.8, align: 'center', fill: TERRA, a });
  text('AL-MUQTABAS', cw * .31, chh * .6, { size: 2.3, align: 'center', fill: '#3a3a32', a });
  bvFigure(cw * .68, chh * .82, fs(2.6), OLIVE, a);
  bvHouse(cw * .6, chh * .48, cw * .16, chh * .16, PALE, a);
  text('\'AFULA · 1910–11', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('AL-\'ASALI REFUSES THE SALE', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE CAUSE CÉLÈBRE', fs(3), fs(4.5), { size: 3, a });
}
function sSellers(P) {
  const a = win(P, at('sellers', 0), at('sellers', .25), at('pattern', 0), at('pattern', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  const bars = [['NON-PALESTINIAN ABSENTEE', .58, TERRA], ['PALESTINIAN ABSENTEE', .36, OLIVE], ['LOCAL & FELLAHIN', .06, SKYBLUE]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('sellers', .2 + i * .14), at('sellers', .5 + i * .14)); if (t <= 0) continue;
    const y = chh * (.36 + i * .16);
    bvBox(cw * .16, y, cw * .68 * bars[i][1] * t, chh * .09, bars[i][2], a * .8);
    text(bars[i][0], cw * .16, y - fs(1), { size: 2.2, fill: '#3a3a32', a: a * t });
  }
  text('WHO SOLD THE LAND?', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('OVER 90% ABSENTEE LANDLORDS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE FIGURES', fs(3), fs(4.5), { size: 3, a });
}
function sPattern(P) {
  const a = ramp(P, at('pattern', 0), at('pattern', .3)); if (a <= 0) return;
  const rise = ramp(P, at('pattern', .2), at('pattern', .9));
  bvBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.78 - .42 * rise), fs(4.5), '#e8b34b', a);
  bvHill(cw * .25, chh * .9, cw * .6, chh * .12, STONE, a * .6);
  bvHill(cw * .78, chh * .9, cw * .55, chh * .1, STONE, a * .45);
  bvHouse(cw * .2, chh * .66, cw * .12, chh * .14, PALE, a);
  bvHouse(cw * .68, chh * .66, cw * .12, chh * .14, PALE, a);
  bvLine(cw * .32, chh * .72, cw * .68, chh * .72, OLIVE, a, 3);
  text('VILLAGE AND CITY, ONE OPPOSITION', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('SET BY 1914 · ECHOED IN 1936', cw / 2, chh * .97, { size: 2.6, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sVictors(P); sSources(P); sAwareness(P); sLandcode(P); sPress(P); sColonies(P);
  sPetah(P); sLabor(P); sTiberias(P); sHashomer(P); sAfula(P); sSellers(P); sPattern(P);
  paperTop(.6);
});
