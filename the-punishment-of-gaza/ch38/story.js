/* story.js — The Punishment of Gaza, ch38 "Nothing But Lies": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function pgBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function pgFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function pgBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function pgHouse(x, y, w, h, col, a) {
  pgBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgTable(x, y, w, a) {
  pgBox(x, y, w, chh * .05, '#8a6f4d', a);
  pgBox(x + fs(1), y + chh * .05, fs(1.2), chh * .16, '#8a6f4d', a);
  pgBox(x + w - fs(2.2), y + chh * .05, fs(1.2), chh * .16, '#8a6f4d', a);
}

function sVow(P) {
  const a = win(P, at('vow', 0), at('vow', .25), at('everything', 0), at('everything', .25)); if (a <= 0) return;
  pgBg('#3a2a22', DEEP);
  pgTable(cw * .18, chh * .6, cw * .64, a);
  pgFigure(cw * .5, chh * .58, fs(2.6), PALE, a);
  for (let i = 0; i < 4; i++) pgFigure(cw * (.24 + i * .17), chh * .84, fs(1.7), STONE, a);
  text('2 JULY 2006 · THE CABINET', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('"WE SHALL NOT NEGOTIATE"', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('A PRIME MINISTER\'S WORD', fs(3), fs(4.5), { size: 3, a });
}
function sEverything(P) {
  const a = win(P, at('everything', 0), at('everything', .25), at('priority', 0), at('priority', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgFigure(cw * .5, chh * .82, fs(2.8), TERRA, a);
  const grow = ramp(P, at('everything', .2), at('everything', .85));
  text('EVERYTHING', cw / 2, chh * (.42 - .12 * grow), { size: 3 + 3 * grow, align: 'center', fill: TERRA, a });
  text('EVERYTHING', cw / 2, chh * (.42 + .1 * grow), { size: 2.6, align: 'center', fill: STONE, a: a * .8 });
  text('IN THE SAME BREATH', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NOBODY NOTICED', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE CONTRADICTION', fs(3), fs(4.5), { size: 3, a });
}
function sPriority(P) {
  const a = win(P, at('priority', 0), at('priority', .25), at('summerrains', 0), at('summerrains', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  const px = cw * .2, py = chh * .3, pw = cw * .6, ph = chh * .44;
  pgBox(px, py, pw, ph, '#ffffff', a);
  const lines = ['PRIORITY 1 — — —', 'PRIORITY 2 — — —', 'SHALIT ········'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('priority', .2 + i * .12), at('priority', .38 + i * .12)); if (t <= 0) continue;
    text(lines[i], px + fs(2.5), py + fs(5) + i * fs(4.2), { size: 2.5, fill: i === 2 ? RED : '#3a3a32', a: a * t });
  }
  text('SECRET DOCUMENTS', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('NOT A FIRST PRIORITY', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('VOLLEY AFTER VOLLEY', fs(3), fs(4.5), { size: 3, a });
}
function sSummerrains(P) {
  const a = win(P, at('summerrains', 0), at('summerrains', .25), at('price', 0), at('price', .25)); if (a <= 0) return;
  pgBg('#2a3138', DEEP);
  const fall = ramp(P, at('summerrains', .2), at('summerrains', .9));
  for (let i = 0; i < 10; i++) {
    const x = cw * (.1 + i * .085), y = chh * (.2 + ((i * 37) % 10) / 10 * .45 * fall);
    pgLine(x, y, x - fs(1), y + fs(2.4), SKYBLUE, a * .8, 2);
  }
  for (let i = 0; i < 5; i++) pgHouse(cw * (.12 + i * .17), chh * .66, cw * .11, chh * .14, '#4a5058', a);
  pgFigure(cw * .5, chh * .9, fs(1.8), PALE, a);
  text('OPERATION SUMMER RAINS', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: PALE, a });
  text('BARGAINING CHIPS · 394 KILLED', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('PAYBACK', fs(3), fs(4.5), { size: 3, a });
}
function sPrice(P) {
  const a = win(P, at('price', 0), at('price', .25), at('egypt', 0), at('egypt', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgTable(cw * .2, chh * .58, cw * .6, a);
  pgFigure(cw * .3, chh * .56, fs(2.2), OLIVE, a);
  pgFigure(cw * .7, chh * .56, fs(2.2), TERRA, a);
  const tag = ramp(P, at('price', .3), at('price', .7));
  pgBox(cw * .4, chh * .36, cw * .2 * tag, chh * .12 * tag, '#e8b34b', a * tag);
  text('1,000', cw * .5, chh * .45, { size: 3, align: 'center', fill: '#3a3a32', a: a * tag });
  text('1 JULY 2006 · THE PRICE IS SET', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('UNMOVED FOR 1,000 DAYS', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('NO HAGGLING', fs(3), fs(4.5), { size: 3, a });
}
function sEgypt(P) {
  const a = win(P, at('egypt', 0), at('egypt', .25), at('brutal', 0), at('brutal', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgHill(cw * .24, chh * .84, cw * .5, chh * .2, '#c9973a', a * .7);
  pgHill(cw * .5, chh * .84, cw * .5, chh * .28, '#c9973a', a * .55);
  pgHill(cw * .76, chh * .84, cw * .5, chh * .18, '#c9973a', a * .4);
  pgFigure(cw * .18, chh * .88, fs(2), TERRA, a);
  pgFigure(cw * .82, chh * .88, fs(2), OLIVE, a);
  const link = ramp(P, at('egypt', .3), at('egypt', .85));
  pgLine(cw * .2, chh * .66, cw * (.2 + .6 * link), chh * .66, RED, a * link, 3);
  text('NOT WITH EGYPT — WITH HAMAS', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('TALK DIRECTLY', cw / 2, chh * .95, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE NEXT BIG LIE', fs(3), fs(4.5), { size: 3, a });
}
function sBrutal(P) {
  const a = win(P, at('brutal', 0), at('brutal', .25), at('price2', 0), at('price2', .25)); if (a <= 0) return;
  pgBg('#2a1a14', DEEP);
  pgFigure(cw * .3, chh * .78, fs(2.6), PALE, a);
  pgBox(cw * .4, chh * .42, cw * .34, chh * .2, '#ffffff', a);
  text('"BRUTAL"', cw * .57, chh * .55, { size: 3, align: 'center', fill: RED, a });
  for (let i = 0; i < 4; i++) pgHouse(cw * (.12 + i * .2), chh * .72, cw * .13, chh * .1, '#4a4038', a * .8);
  text('DEFEAT, ANNOUNCED', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('1,300 KILLED · 100,000 HOMELESS', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('NO MORAL RIGHT', fs(3), fs(4.5), { size: 3, a });
}
function sPrice2(P) {
  const a = win(P, at('price2', 0), at('price2', .25), at('truth', 0), at('truth', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const cx = cw * .5;
  pgLine(cx, chh * .3, cx, chh * .66, '#3a3a32', a, 3);
  const tilt = ramp(P, at('price2', .3), at('price2', .8)) * .06;
  pgLine(cx - cw * .3, chh * (.38 + tilt), cx + cw * .3, chh * (.38 - tilt), '#3a3a32', a, 3);
  pgBox(cx - cw * .36, chh * (.42 + tilt), cw * .12, chh * .1, OLIVE, a);
  pgBox(cx + cw * .24, chh * (.42 - tilt), cw * .12, chh * .1, TERRA, a);
  text('325', cx - cw * .3, chh * .66, { size: 3.2, align: 'center', fill: OLIVE, a });
  text('450', cx + cw * .3, chh * .66, { size: 3.2, align: 'center', fill: TERRA, a });
  text('SAFE — BUT NOT SAFE?', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('WHO DECIDED SURRENDER AND VICTORY?', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE ARITHMETIC', fs(3), fs(4.5), { size: 3, a });
}
function sTruth(P) {
  const a = ramp(P, at('truth', 0), at('truth', .3)); if (a <= 0) return;
  pgBg('#f7ecd2', SAND);
  const rise = ramp(P, at('truth', .2), at('truth', .9));
  dot(cw * .5, chh * (.72 - .34 * rise), fs(4), '#e8b34b', a);
  pgHill(cw * .3, chh * .9, cw * .65, chh * .12, STONE, a * .55);
  pgHill(cw * .75, chh * .9, cw * .55, chh * .1, STONE, a * .4);
  text('TRY THE TRUTH', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('IMPORTANT — BUT NOT ENOUGH', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sVow(P); sEverything(P); sPriority(P); sSummerrains(P); sPrice(P);
  sEgypt(P); sBrutal(P); sPrice2(P); sTruth(P);
  paperTop(.6);
});
