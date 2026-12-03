/* story.js — Ten Myths About Israel, chapter 3 "Zionism Is Judaism": one scene per step, drawn from P alone. */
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
function tmHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function tmLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function tmBook(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x - w / 2, y - h * .25); ctx.lineTo(x - w / 2, y + h * .75); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w / 2, y - h * .25); ctx.lineTo(x + w / 2, y + h * .75); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  tmLine(x, y, x, y + h, STONE, a, 2);
}

function sEnlightenment(P) {
  const a = win(P, at('enlightenment', 0), at('enlightenment', .25), at('harbingers', 0), at('harbingers', .25)); if (a <= 0) return;
  tmBg('#f2e3c2', SAND);
  tmBook(cw * .5, chh * .42, cw * .4, chh * .3, '#ffffff', a);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('enlightenment', .2 + i * .1), at('enlightenment', .35 + i * .1)); if (t <= 0) continue;
    tmBox(cw * (.32 + i * .02), chh * .5 + i * fs(2.2), cw * .13, fs(1), STONE, a * t * .6);
    tmBox(cw * (.56 - i * .02), chh * .5 + i * fs(2.2), cw * .13, fs(1), STONE, a * t * .6);
  }
  dot(cw * .82, chh * .2, fs(3), '#e8b34b', a);
  text('THE JEWISH ENLIGHTENMENT · 1700s', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('HEBREW REVIVED · NEWSPAPERS AND JOURNALS', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('A LANGUAGE RETURNS', fs(3), fs(4.5), { size: 3, a });
}
function sHarbingers(P) {
  const a = win(P, at('harbingers', 0), at('harbingers', .25), at('pogroms', 0), at('pogroms', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const t1 = ramp(P, at('harbingers', .2), at('harbingers', .5));
  const t2 = ramp(P, at('harbingers', .45), at('harbingers', .8));
  tmBox(cw * .1, chh * .3, cw * .34, chh * .34, TERRA, a * t1 * .25);
  ctx.globalAlpha = a * t1; ctx.strokeStyle = TERRA; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .1, chh * .3, cw * .34, chh * .34); ctx.globalAlpha = 1;
  text('JUDAISM', cw * .27, chh * .44, { size: 3.2, align: 'center', fill: '#3a3428', a: a * t1 });
  text('= A NATION?', cw * .27, chh * .54, { size: 3.2, align: 'center', fill: TERRA, a: a * t1 });
  tmHill(cw * .74, chh * .72, cw * .44, chh * .12, OLIVE, a * t2 * .5);
  tmHouse(cw * .66, chh * .55, cw * .14, chh * .13 * t2, PALE, a * t2);
  tmTree(cw * .86, chh * .72, fs(3.4), OLIVE, a * t2);
  text('TWO NEW IDEAS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3428', a });
  text('AGRICULTURAL COLONIES IN PALESTINE', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE HARBINGERS', fs(3), fs(4.5), { size: 3, a });
}
function sPogroms(P) {
  const a = win(P, at('pogroms', 0), at('pogroms', .25), at('herzl', 0), at('herzl', .25)); if (a <= 0) return;
  tmBg('#d9d3c4', '#8f8672');
  for (let i = 0; i < 4; i++) tmHouse(cw * (.08 + i * .22), chh * .52, cw * .15, chh * .2, '#b8b0a0', a);
  const burn = ramp(P, at('pogroms', .25), at('pogroms', .6));
  for (let i = 0; i < 4; i++) {
    const f = burn * (1 - (i % 2) * .3); if (f <= 0) continue;
    const x = cw * (.155 + i * .22);
    ctx.globalAlpha = a * f; ctx.fillStyle = '#e07b2e'; ctx.beginPath();
    ctx.moveTo(x - fs(1.6), chh * .52); ctx.lineTo(x, chh * .36 - fs(1) * f); ctx.lineTo(x + fs(1.6), chh * .52); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  const sail = ramp(P, at('pogroms', .55), at('pogroms', .95));
  tmFigure(cw * (.2 + .5 * sail), chh * .88, fs(2.2), TERRA, a);
  tmFigure(cw * (.3 + .5 * sail), chh * .88, fs(2.2), OLIVE, a);
  text('RUSSIA · POGROMS OF 1881', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3428', a });
  text('THE LOVERS OF ZION SAIL · 1882', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: RED, a });
  chip('IDEAS BECOME A MOVEMENT', fs(3), fs(4.5), { size: 3, a });
}
function sHerzl(P) {
  const a = win(P, at('herzl', 0), at('herzl', .25), at('reform', 0), at('reform', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  tmFigure(cw * .5, chh * .8, fs(3.4), DEEP, a);
  tmBox(cw * .5 - fs(1.8), chh * .8 - fs(3.4) * 2.1, fs(3.6), fs(.7), DEEP, a);
  tmBox(cw * .5 - fs(1.2), chh * .8 - fs(3.4) * 2.6, fs(2.4), fs(.6), DEEP, a);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('herzl', .2 + i * .09), at('herzl', .35 + i * .09)); if (t <= 0) continue;
    tmFigure(cw * (.12 + i * .15), chh * .9, fs(1.7), i % 2 ? OLIVE : TERRA, a * t);
  }
  text('THEODOR HERZL · 1860–1904', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3428', a });
  text('BASEL · FIRST CONGRESS 1897', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('A STATE, NOT ASSIMILATION', fs(3), fs(4.5), { size: 3, a });
}
function sReform(P) {
  const a = win(P, at('reform', 0), at('reform', .25), at('bund', 0), at('bund', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  tmBook(cw * .5, chh * .38, cw * .44, chh * .32, '#ffffff', a);
  const strike = ramp(P, at('reform', .3), at('reform', .7));
  tmLine(cw * .3, chh * .5, cw * .7, chh * .5, RED, a * strike, 4);
  tmFigure(cw * .2, chh * .86, fs(2), OLIVE, a); tmFigure(cw * .8, chh * .86, fs(2), OLIVE, a);
  text('GERMANS OF THE MOSAIC FAITH', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('A RELIGIOUS COMMUNITY · 1885', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('REFORM SAYS NO', fs(3), fs(4.5), { size: 3, a });
}
function sBund(P) {
  const a = win(P, at('bund', 0), at('bund', .25), at('orthodox', 0), at('orthodox', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  const wave = ramp(P, at('bund', .2), at('bund', .9));
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.beginPath();
  ctx.moveTo(cw * .3, chh * .3);
  ctx.quadraticCurveTo(cw * (.42 + .04 * wave), chh * (.24 + .05 * wave), cw * .54, chh * .3);
  ctx.lineTo(cw * .54, chh * .46); ctx.quadraticCurveTo(cw * .42, chh * .4, cw * .3, chh * .46); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  tmLine(cw * .3, chh * .28, cw * .3, chh * .82, DEEP, a, 3.5);
  for (let i = 0; i < 5; i++) tmFigure(cw * (.6 + i * .08), chh * .86, fs(1.8), i % 2 ? DEEP : TERRA, a);
  text('THE BUND · 1897', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3428', a });
  text('REVOLUTION AT HOME, NOT ESCAPE', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE SOCIALIST ANSWER', fs(3), fs(4.5), { size: 3, a });
}
function sOrthodox(P) {
  const a = win(P, at('orthodox', 0), at('orthodox', .25), at('religious', 0), at('religious', .25)); if (a <= 0) return;
  tmBg('#23201a', DEEP);
  dot(cw * .5, chh * .3, fs(2.6), PALE, a * .85);
  tmBox(cw * .42, chh * .34, cw * .16, chh * .34, '#3a352b', a);
  tmLine(cw * .42, chh * .34, cw * .58, chh * .34, TERRA, a, 3);
  const wait = ramp(P, at('orthodox', .25), at('orthodox', .9));
  ring(cw * .5, chh * .5, fs(2 + 3 * wait), '#e8b34b', 2, a * .6);
  tmFigure(cw * .22, chh * .86, fs(2), PALE, a); tmFigure(cw * .78, chh * .86, fs(2), PALE, a);
  text('THE ORTHODOX REFUSAL', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('WAIT FOR THE MESSIAH', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('EXILE ENDS BY GOD\'S HAND', fs(3), fs(4.5), { size: 3, a });
}
function sReligious(P) {
  const a = win(P, at('religious', 0), at('religious', .25), at('bible', 0), at('bible', .25)); if (a <= 0) return;
  tmBg('#f2e3c2', SAND);
  dot(cw * .5, chh * .26, fs(3.4), '#e8b34b', a);
  const grow = ramp(P, at('religious', .2), at('religious', .85));
  tmHill(cw * .5, chh * .86, cw * .8, chh * .14, OLIVE, a * .4);
  tmHouse(cw * .4, chh * .62, cw * .2, chh * .16 * grow, PALE, a);
  tmTree(cw * .24, chh * .86, fs(3.6), OLIVE, a); tmTree(cw * .76, chh * .86, fs(3.6), OLIVE, a);
  tmFigure(cw * .5, chh * .9, fs(1.9), TERRA, a);
  text('A MINORITY OF RABBIS SAY YES', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('COLONIZATION AS RELIGIOUS DUTY', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('RELIGIOUS ZIONISM IS BORN', fs(3), fs(4.5), { size: 3, a });
}
function sBible(P) {
  const a = win(P, at('bible', 0), at('bible', .25), at('christian', 0), at('christian', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  tmBook(cw * .5, chh * .4, cw * .46, chh * .34, '#ffffff', a);
  const arrow = ramp(P, at('bible', .3), at('bible', .8));
  tmLine(cw * .28, chh * .5, cw * (.28 + .44 * arrow), chh * .5, TERRA, a * arrow, 4);
  tmLine(cw * (.72 - .06 * arrow), chh * .44, cw * (.28 + .44 * arrow), chh * .5, TERRA, a * arrow, 4);
  tmLine(cw * (.72 - .06 * arrow), chh * .56, cw * (.28 + .44 * arrow), chh * .5, TERRA, a * arrow, 4);
  text('FAITH', cw * .36, chh * .62, { size: 2.6, align: 'center', fill: OLIVE, a });
  text('TITLE DEED', cw * .66, chh * .62, { size: 2.6, align: 'center', fill: RED, a });
  text('THE BIBLE, RE-READ', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3428', a });
  text('"THE MYTH FOR OUR RIGHT OVER THE LAND"', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('SCRIPTURE AS MAP', fs(3), fs(4.5), { size: 3, a });
}
function sChristian(P) {
  const a = win(P, at('christian', 0), at('christian', .25), at('settlers', 0), at('settlers', .25)); if (a <= 0) return;
  tmBg('#dfe8ee', SAND);
  const rise = ramp(P, at('christian', .2), at('christian', .9));
  dot(cw * .5, chh * (.7 - .35 * rise), fs(4), '#e8b34b', a);
  tmBox(cw * .14, chh * .52, cw * .1, chh * .3, STONE, a);
  tmBox(cw * .12, chh * .52, cw * .14, chh * .05, STONE, a);
  tmLine(cw * .19, chh * .4, cw * .19, chh * .52, STONE, a, 3);
  tmLine(cw * .155, chh * .44, cw * .225, chh * .44, STONE, a, 3);
  tmHill(cw * .72, chh * .86, cw * .5, chh * .12, OLIVE, a * .5);
  tmFigure(cw * .72, chh * .88, fs(2), TERRA, a);
  text('CHRISTIAN ZIONISM · BRITAIN', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('PROPHECY — AND A EUROPE WITHOUT JEWS', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE DOUBLE GAIN', fs(3), fs(4.5), { size: 3, a });
}
function sSettlers(P) {
  const a = win(P, at('settlers', 0), at('settlers', .25), at('gandhi', 0), at('gandhi', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  tmHill(cw * .3, chh * .84, cw * .6, chh * .14, STONE, a * .5);
  tmHill(cw * .75, chh * .84, cw * .55, chh * .11, STONE, a * .4);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('settlers', .2 + i * .12), at('settlers', .4 + i * .12)); if (t <= 0) continue;
    tmHouse(cw * (.1 + i * .22), chh * .6, cw * .13, chh * .14 * t, PALE, a * t);
    tmTree(cw * (.17 + i * .22), chh * .84, fs(2.8), OLIVE, a * t);
  }
  tmFigure(cw * .86, chh * .88, fs(2.2), RED, a);
  text('AN ARAB COUNTRY, NOT AN EMPTY ONE', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3428', a });
  text('NATIVES RECORDED AS OBSTACLES', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE SETTLERS ARRIVE', fs(3), fs(4.5), { size: 3, a });
}
function sGandhi(P) {
  const a = win(P, at('gandhi', 0), at('gandhi', .25), at('textbooks', 0), at('textbooks', .25)); if (a <= 0) return;
  tmBg('#f7ecd2', SAND);
  tmFigure(cw * .5, chh * .82, fs(3.2), '#ffffff', a);
  ring(cw * .5, chh * .82 - fs(3.2) * 1.6, fs(1.1), DEEP, 1.6, a);
  tmHouse(cw * .14, chh * .58, cw * .16, chh * .16, PALE, a);
  tmHouse(cw * .7, chh * .58, cw * .16, chh * .16, PALE, a);
  tmLine(cw * .38, chh * .68, cw * .44, chh * .68, OLIVE, a, 3);
  tmLine(cw * .56, chh * .68, cw * .62, chh * .68, OLIVE, a, 3);
  text('GANDHI · HARIJAN, 1938', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3428', a });
  text('ALONGSIDE, NOT INSTEAD', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: OLIVE, a });
  chip('SYMPATHY IS NOT JUSTICE', fs(3), fs(4.5), { size: 3, a });
}
function sTextbooks(P) {
  const a = ramp(P, at('textbooks', 0), at('textbooks', .3)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const titles = ['BIBLE', 'HOLOCAUST', '1948'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('textbooks', .2 + i * .15), at('textbooks', .4 + i * .15)); if (t <= 0) continue;
    const x = cw * (.12 + i * .27);
    tmBox(x, chh * .34, cw * .2, chh * .32, [TERRA, DEEP, RED][i], a * t * .8);
    text(titles[i], x + cw * .1, chh * .54, { size: 2.6, align: 'center', fill: PALE, a: a * t });
  }
  const fuse = ramp(P, at('textbooks', .6), at('textbooks', .95));
  tmLine(cw * .22, chh * .76, cw * (.22 + .56 * fuse), chh * .76, TERRA, a * fuse, 4);
  text('ONE LESSON IN THE CLASSROOM', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('"THE BIBLE IS OUR MANDATE CHARTER" · 1937', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sEnlightenment(P); sHarbingers(P); sPogroms(P); sHerzl(P); sReform(P); sBund(P);
  sOrthodox(P); sReligious(P); sBible(P); sChristian(P); sSettlers(P); sGandhi(P);
  sTextbooks(P);
  paperTop(.6);
});
