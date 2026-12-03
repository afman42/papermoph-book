/* story.js — Ten Myths About Israel, chapter 4 "Zionism Is Not Colonialism": one scene per step, drawn from P alone. */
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

function sBride(P) {
  const a = win(P, at('bride', 0), at('bride', .25), at('settler', 0), at('settler', .25)); if (a <= 0) return;
  tmBg('#f2e3c2', SAND);
  tmHill(cw * .3, chh * .8, cw * .6, chh * .16, STONE, a * .55);
  tmHill(cw * .76, chh * .8, cw * .55, chh * .12, STONE, a * .4);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('bride', .2 + i * .12), at('bride', .4 + i * .12)); if (t <= 0) continue;
    tmHouse(cw * (.14 + i * .26), chh * .58, cw * .14, chh * .15 * t, PALE, a * t);
    tmTree(cw * (.22 + i * .26), chh * .8, fs(3), OLIVE, a * t);
  }
  ring(cw * .5, chh * .34, fs(2.6), '#e8b34b', 3, a);
  tmLine(cw * .44, chh * .34, cw * .56, chh * .34, '#e8b34b', a, 2);
  text('PALESTINE · 1882', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3428', a });
  text('"THE BRIDE IS BEAUTIFUL BUT MARRIED"', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE LAND WAS INHABITED', fs(3), fs(4.5), { size: 3, a });
}
function sSettler(P) {
  const a = win(P, at('settler', 0), at('settler', .25), at('elimination', 0), at('elimination', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const items = [['EMPIRE?', STONE], ['LAND', OLIVE], ['HOMELAND', TERRA]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('settler', .2 + i * .14), at('settler', .38 + i * .14)); if (t <= 0) continue;
    const x = cw * (.12 + i * .27);
    tmBox(x, chh * .34, cw * .22, chh * .34, items[i][1], a * t * .3);
    ctx.globalAlpha = a * t; ctx.strokeStyle = items[i][1]; ctx.lineWidth = 2.5; ctx.strokeRect(x, chh * .34, cw * .22, chh * .34); ctx.globalAlpha = 1;
    text(items[i][0], x + cw * .11, chh * .55, { size: 2.9, align: 'center', fill: '#3a3428', a: a * t });
  }
  text('SETTLER COLONIALISM', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3428', a });
  text('NOT RESOURCES — THE LAND ITSELF', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('A KNOWN FAMILY', fs(3), fs(4.5), { size: 3, a });
}
function sElimination(P) {
  const a = win(P, at('elimination', 0), at('elimination', .25), at('parallels', 0), at('parallels', .25)); if (a <= 0) return;
  tmBg('#2a2620', DEEP);
  const erase = ramp(P, at('elimination', .25), at('elimination', .85));
  for (let i = 0; i < 6; i++) {
    const f = 1 - erase * (i / 5); if (f <= .05) continue;
    tmFigure(cw * (.16 + i * .14), chh * .82, fs(2.2), PALE, a * f);
  }
  tmLine(cw * .1, chh * .6, cw * (.1 + .8 * erase), chh * .6, RED, a * erase, 4);
  text('THE LOGIC OF ELIMINATION', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('AND THE LOGIC OF DEHUMANIZATION', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('PATRICK WOLFE', fs(3), fs(4.5), { size: 3, a });
}
function sParallels(P) {
  const a = win(P, at('parallels', 0), at('parallels', .25), at('welcome', 0), at('welcome', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  const lands = ['AMERICAS', 'AUSTRALIA', 'S. AFRICA', 'ALGERIA'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('parallels', .2 + i * .12), at('parallels', .38 + i * .12)); if (t <= 0) continue;
    const x = cw * (.08 + i * .23);
    tmBox(x, chh * .36, cw * .19, chh * .3, i % 2 ? OLIVE : TERRA, a * t * .35);
    ctx.globalAlpha = a * t; ctx.strokeStyle = i % 2 ? OLIVE : TERRA; ctx.lineWidth = 2.5; ctx.strokeRect(x, chh * .36, cw * .19, chh * .3); ctx.globalAlpha = 1;
    text(lands[i], x + cw * .095, chh * .54, { size: 2.3, align: 'center', fill: '#3a3428', a: a * t });
  }
  text('ONE PATTERN, MANY SHORES', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3428', a });
  text('RESERVATIONS · APARTHEID · DISPOSSESSION', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: RED, a });
  chip('NOT UNIQUE', fs(3), fs(4.5), { size: 3, a });
}
function sWelcome(P) {
  const a = win(P, at('welcome', 0), at('welcome', .25), at('labor', 0), at('labor', .25)); if (a <= 0) return;
  tmBg('#f2e3c2', SAND);
  tmHouse(cw * .36, chh * .5, cw * .28, chh * .24, PALE, a);
  tmTree(cw * .18, chh * .84, fs(4), OLIVE, a); tmTree(cw * .84, chh * .84, fs(4), OLIVE, a);
  tmFigure(cw * .42, chh * .86, fs(2.2), OLIVE, a);
  tmFigure(cw * .58, chh * .86, fs(2.2), TERRA, a);
  tmLine(cw * .46, chh * .74, cw * .54, chh * .74, TERRA, a, 3);
  const turn = ramp(P, at('welcome', .6), at('welcome', .95));
  tmLine(cw * .5, chh * .3, cw * .5, chh * (.3 + .18 * turn), RED, a * turn, 3.5);
  text('SHELTER AND TEACHING', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3428', a });
  text('UNTIL REPLACEMENT BECAME CLEAR', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE DIARIES SAY OTHERWISE', fs(3), fs(4.5), { size: 3, a });
}
function sLabor(P) {
  const a = win(P, at('labor', 0), at('labor', .25), at('coexistence', 0), at('coexistence', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const push = ramp(P, at('labor', .25), at('labor', .85));
  tmBox(cw * .14, chh * .36, cw * .3, chh * .36, OLIVE, a * (1 - push * .7));
  text('ARAB LABOR', cw * .29, chh * .56, { size: 2.8, align: 'center', fill: PALE, a: a * (1 - push * .7) });
  tmBox(cw * .56, chh * .36, cw * .3, chh * .36, TERRA, a);
  text('HEBREW LABOR', cw * .71, chh * .56, { size: 2.8, align: 'center', fill: PALE, a });
  tmLine(cw * .44, chh * .54, cw * (.44 + .1 * push), chh * .54, RED, a * push, 4);
  text('PUSHED OUT OF THE ECONOMY', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('"AN ILLNESS" — AND ITS "CURE"', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: RED, a });
  chip('AVODA IVRIT', fs(3), fs(4.5), { size: 3, a });
}
function sCoexistence(P) {
  const a = win(P, at('coexistence', 0), at('coexistence', .25), at('nationalism', 0), at('nationalism', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('coexistence', .2 + i * .12), at('coexistence', .38 + i * .12)); if (t <= 0) continue;
    const x = cw * (.1 + i * .21);
    tmBox(x, chh * .44, cw * .16, chh * .24, i % 2 ? SKYBLUE : OLIVE, a * t * .45);
    tmFigure(x + cw * .05, chh * .84, fs(1.7), OLIVE, a * t);
    tmFigure(x + cw * .11, chh * .84, fs(1.7), TERRA, a * t);
  }
  text('HUNDREDS OF JOINT BUSINESSES', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('MANDATE YEARS · 1918–48', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: OLIVE, a });
  chip('LIFE DEFIED IDEOLOGY', fs(3), fs(4.5), { size: 3, a });
}
function sNationalism(P) {
  const a = win(P, at('nationalism', 0), at('nationalism', .25), at('partition', 0), at('partition', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  const t1 = ramp(P, at('nationalism', .2), at('nationalism', .5));
  const t2 = ramp(P, at('nationalism', .45), at('nationalism', .8));
  ring(cw * .3, chh * .52, fs(5), OLIVE, 2.5, a * t1);
  text('QAWMIYYA', cw * .3, chh * .54, { size: 2.6, align: 'center', fill: '#3a3428', a: a * t1 });
  ring(cw * .7, chh * .52, fs(5), TERRA, 2.5, a * t2);
  text('WATANIYYA', cw * .7, chh * .54, { size: 2.6, align: 'center', fill: '#3a3428', a: a * t2 });
  text('TWO KEYS OF BELONGING', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3428', a });
  text('KING-CRANE · 1919: INDEPENDENCE', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('A PEOPLE ANSWERS', fs(3), fs(4.5), { size: 3, a });
}
function sPartition(P) {
  const a = win(P, at('partition', 0), at('partition', .25), at('mufti', 0), at('mufti', .25)); if (a <= 0) return;
  tmBg('#dfe8ee', SAND);
  const split = ramp(P, at('partition', .3), at('partition', .85));
  tmBox(cw * .16, chh * .3, cw * .3, chh * .42, OLIVE, a * .5);
  tmBox(cw * (.54 + .08 * split), chh * .3, cw * .3, chh * .42, TERRA, a * .5);
  tmLine(cw * .5, chh * .26, cw * .5, chh * (.26 + .5 * split), DEEP, a * split, 3.5);
  text('1928: EQUALITY OFFERED', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('1947: PARTITION CHOSEN', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: RED, a });
  chip('SHARE, OR SALVAGE HALF', fs(3), fs(4.5), { size: 3, a });
}
function sMufti(P) {
  const a = win(P, at('mufti', 0), at('mufti', .25), at('unfinished', 0), at('unfinished', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  tmFigure(cw * .5, chh * .82, fs(3), DEEP, a);
  dot(cw * .5, chh * .82 - fs(3) * 1.85, fs(.9), PALE, a);
  tmBox(cw * .16, chh * .44, cw * .2, chh * .26, STONE, a * .6);
  tmBox(cw * .64, chh * .44, cw * .2, chh * .26, STONE, a * .6);
  text('EXILE', cw * .26, chh * .58, { size: 2.6, align: 'center', fill: '#3a3428', a });
  text('RETURN', cw * .74, chh * .58, { size: 2.6, align: 'center', fill: '#3a3428', a });
  text('HAJJ AMIN AL-HUSAYNI', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3428', a });
  text('ANTICOLONIAL, NOT CARICATURE', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE MUFTI RE-READ', fs(3), fs(4.5), { size: 3, a });
}
function sUnfinished(P) {
  const a = ramp(P, at('unfinished', 0), at('unfinished', .3)); if (a <= 0) return;
  tmBg('#f2e3c2', SAND);
  const grow = ramp(P, at('unfinished', .2), at('unfinished', .9));
  tmBox(cw * .12, chh * .5, cw * .76, chh * .14, STONE, a * .4);
  tmBox(cw * .12, chh * .5, cw * .76 * .07 * grow + cw * .02, chh * .14, TERRA, a);
  text('7% OF THE LAND · 1945', cw / 2, chh * .42, { size: 2.8, align: 'center', fill: '#3a3428', a });
  tmBox(cw * .12, chh * .72, cw * .76, chh * .14, STONE, a * .4);
  tmBox(cw * .12, chh * .72, cw * .76 / 3 * grow, chh * .14, TERRA, a);
  text('ONE-THIRD OF THE PEOPLE', cw / 2, chh * .64, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('THE PROJECT IS NOT COMPLETE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: RED, a });
  text('GALILEE · NEGEV · WEST BANK', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sBride(P); sSettler(P); sElimination(P); sParallels(P); sWelcome(P); sLabor(P);
  sCoexistence(P); sNationalism(P); sPartition(P); sMufti(P); sUnfinished(P);
  paperTop(.6);
});
