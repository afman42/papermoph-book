/* story.js — Blaming the Victims, chapter 9 "Territorially-Based Nationalism and the Politics of Negation": one scene per step, drawn from P alone. */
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
function bvCross(x, y, s, col, a) {
  bvLine(x - s, y - s, x + s, y + s, col, a, 3.5); bvLine(x - s, y + s, x + s, y - s, col, a, 3.5);
}

function sQuestion(P) {
  const a = win(P, at('question', 0), at('question', .25), at('empire', 0), at('empire', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  const items = [['LAND', OLIVE], ['PEOPLE', SKYBLUE], ['SOVEREIGNTY', '#e8b34b']];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('question', .2 + i * .12), at('question', .4 + i * .12)); if (t <= 0) continue;
    const x = cw * (.18 + i * .32);
    bvBox(x - cw * .12, chh * .38, cw * .24, chh * .26, items[i][1], a * t * .4);
    ctx.globalAlpha = a * t; ctx.strokeStyle = items[i][1]; ctx.lineWidth = 2.5; ctx.strokeRect(x - cw * .12, chh * .38, cw * .24, chh * .26); ctx.globalAlpha = 1;
    text(items[i][0], x, chh * .53, { size: 2.8, align: 'center', fill: PALE, a: a * t });
  }
  const no = ramp(P, at('question', .55), at('question', .9));
  bvCross(cw * .5, chh * .51, fs(3.5), RED, a * no);
  text('A HUNDRED YEARS OLD', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('THE POLITICS OF NEGATION', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE QUESTION', fs(3), fs(4.5), { size: 3, a });
}
function sEmpire(P) {
  const a = win(P, at('empire', 0), at('empire', .25), at('mandate', 0), at('mandate', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const parts = [['BEIRUT', SKYBLUE], ['JERUSALEM', TERRA], ['DAMASCUS', OLIVE]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('empire', .2 + i * .12), at('empire', .4 + i * .12)); if (t <= 0) continue;
    const x = cw * (.14 + i * .26);
    bvBox(x, chh * .32, cw * .22, chh * .36, parts[i][1], a * t * .35);
    ctx.globalAlpha = a * t; ctx.strokeStyle = parts[i][1]; ctx.lineWidth = 2.5; ctx.strokeRect(x, chh * .32, cw * .22, chh * .36); ctx.globalAlpha = 1;
    text(parts[i][0], x + cw * .11, chh * .52, { size: 2.5, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('NO SINGLE UNIT', cw * .5, chh * .82, { size: 3, align: 'center', fill: RED, a });
  text('OTTOMAN PALESTINE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('WILAYATS AND SANJAKS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE EMPIRE', fs(3), fs(4.5), { size: 3, a });
}
function sMandate(P) {
  const a = win(P, at('mandate', 0), at('mandate', .25), at('zionistmap', 0), at('zionistmap', .25)); if (a <= 0) return;
  bvBg('#e9dfc8', SAND);
  const draw = ramp(P, at('mandate', .2), at('mandate', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = TERRA; ctx.lineWidth = 3;
  ctx.strokeRect(cw * .32, chh * .3, cw * .36 * draw, chh * .44); ctx.globalAlpha = 1;
  bvLine(cw * .32, chh * .3, cw * .68, chh * .3, TERRA, a * draw, 3);
  text('PALESTINE', cw * .5, chh * .55, { size: 3.2, align: 'center', fill: '#3a3a32', a: a * draw });
  bvHouse(cw * .12, chh * .6, cw * .1, chh * .14, PALE, a); bvHouse(cw * .78, chh * .6, cw * .1, chh * .14, PALE, a);
  text('A BRITISH ARTIFACT · 1922', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('SYKES-PICOT · BALFOUR · HUSAYN', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE MANDATE', fs(3), fs(4.5), { size: 3, a });
}
function sZionistmap(P) {
  const a = win(P, at('zionistmap', 0), at('zionistmap', .25), at('transjordan', 0), at('transjordan', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvBox(cw * .36, chh * .28, cw * .14, chh * .46, OLIVE, a * .55);
  const wide = ramp(P, at('zionistmap', .25), at('zionistmap', .8));
  bvBox(cw * .5, chh * .28, cw * .26 * wide, chh * .46, TERRA, a * .45);
  ctx.globalAlpha = a; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .24); ctx.lineTo(cw * .5, chh * .78); ctx.stroke(); ctx.globalAlpha = 1;
  text('JORDAN RIVER', cw * .5, chh * .2, { size: 2.5, align: 'center', fill: SKYBLUE, a });
  text('BOTH SIDES OF THE JORDAN', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('THE 1919 MAP', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE WIDER CLAIM', fs(3), fs(4.5), { size: 3, a });
}
function sTransjordan(P) {
  const a = win(P, at('transjordan', 0), at('transjordan', .25), at('people', 0), at('people', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvBox(cw * .16, chh * .34, cw * .26, chh * .36, OLIVE, a * .5);
  bvBox(cw * .58, chh * .34, cw * .26, chh * .36, TERRA, a * .5);
  ctx.globalAlpha = a; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .3); ctx.lineTo(cw * .5, chh * .74); ctx.stroke(); ctx.globalAlpha = 1;
  text('PALESTINE', cw * .29, chh * .54, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('TRANSJORDAN', cw * .71, chh * .54, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('GOVERNED SEPARATELY', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"JORDAN IS PALESTINE" · 1983', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: RED, a });
  chip('SAMUEL\'S REPORT', fs(3), fs(4.5), { size: 3, a });
}
function sPeople(P) {
  const a = win(P, at('people', 0), at('people', .25), at('emptyland', 0), at('emptyland', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  for (let i = 0; i < 12; i++) {
    const t = ramp(P, at('people', .15 + i * .05), at('people', .3 + i * .05)); if (t <= 0) continue;
    bvFigure(cw * (.14 + (i % 6) * .13), chh * (.62 + Math.floor(i / 6) * .18), fs(1.9), i % 3 ? OLIVE : TERRA, a * t);
  }
  const no = ramp(P, at('people', .6), at('people', .9));
  bvCross(cw * .5, chh * .45, fs(3), RED, a * no);
  text('700,000 INHABITANTS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"THEY DO NOT EXIST" · 1969', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE PEOPLE', fs(3), fs(4.5), { size: 3, a });
}
function sEmptyland(P) {
  const a = win(P, at('emptyland', 0), at('emptyland', .25), at('identity', 0), at('identity', .25)); if (a <= 0) return;
  bvBg('#e9d9bd', SAND);
  bvHill(cw * .3, chh * .8, cw * .6, chh * .16, STONE, a * .6);
  bvHill(cw * .75, chh * .8, cw * .55, chh * .13, STONE, a * .45);
  const gem = ramp(P, at('emptyland', .3), at('emptyland', .8));
  dot(cw * .5, chh * (.55 - .1 * gem), fs(2.6), '#e8b34b', a);
  ring(cw * .5, chh * .62, fs(5), TERRA, 3, a * gem);
  bvFigure(cw * .2, chh * .86, fs(1.8), OLIVE, a * .7); bvFigure(cw * .82, chh * .86, fs(1.8), OLIVE, a * .7);
  text('"A COUNTRY WITHOUT A PEOPLE"', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('WEIZMANN · 1914', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE EMPTY LAND', fs(3), fs(4.5), { size: 3, a });
}
function sIdentity(P) {
  const a = win(P, at('identity', 0), at('identity', .25), at('rooted', 0), at('rooted', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  bvBox(cw * .2, chh * .3, cw * .6, chh * .4, PALE, a * .12);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.strokeRect(cw * .2, chh * .3, cw * .6, chh * .4); ctx.globalAlpha = 1;
  text('"NON-JEWISH', cw * .5, chh * .46, { size: 3.2, align: 'center', fill: PALE, a });
  text('COMMUNITIES"', cw * .5, chh * .57, { size: 3.2, align: 'center', fill: PALE, a });
  const fade = ramp(P, at('identity', .4), at('identity', .85));
  text('PALESTINIANS', cw * .5, chh * .82, { size: 2.8, align: 'center', fill: '#e8b34b', a: a * (1 - fade * .6) });
  text('BALFOUR DECLARATION · 1917', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('NAMED BY WHAT THEY WERE NOT', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE NAME WITHHELD', fs(3), fs(4.5), { size: 3, a });
}
function sRooted(P) {
  const a = win(P, at('rooted', 0), at('rooted', .25), at('nationalism', 0), at('nationalism', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  dot(cw * .82, chh * .22, fs(3.4), '#e8b34b', a);
  bvTree(cw * .2, chh * .82, fs(5), OLIVE, a); bvTree(cw * .45, chh * .84, fs(4.2), OLIVE, a); bvTree(cw * .7, chh * .82, fs(5), OLIVE, a);
  bvHouse(cw * .3, chh * .62, cw * .12, chh * .14, PALE, a); bvHouse(cw * .56, chh * .62, cw * .12, chh * .14, PALE, a);
  const yrs = ramp(P, at('rooted', .25), at('rooted', .85));
  text('SINCE THE 7TH CENTURY', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a: a * yrs });
  text('ARAB IN CULTURE · A NATURAL MIX', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: OLIVE, a });
  chip('ROOTED', fs(3), fs(4.5), { size: 3, a });
}
function sNationalism(P) {
  const a = win(P, at('nationalism', 0), at('nationalism', .25), at('dispossession', 0), at('dispossession', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const steps = [['DHAHER AL-UMAR', '18TH C.'], ['ARAB REVOLT', '1915'], ['MANDATE', '1922']];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('nationalism', .2 + i * .14), at('nationalism', .4 + i * .14)); if (t <= 0) continue;
    const x = cw * (.2 + i * .3);
    dot(x, chh * .5, fs(2.2), TERRA, a * t);
    text(steps[i][0], x, chh * .36, { size: 2.4, align: 'center', fill: '#3a3a32', a: a * t });
    text(steps[i][1], x, chh * .66, { size: 2.4, align: 'center', fill: TERRA, a: a * t });
    if (i < 2) bvLine(x + fs(3), chh * .5, x + cw * .3 - fs(3), chh * .5, STONE, a * t, 2.5);
  }
  text('A TERRITORIAL IDENTITY FORMS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ANACHRONISM TO CLAIM IT EARLIER', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('NATIONALISM', fs(3), fs(4.5), { size: 3, a });
}
function sDispossession(P) {
  const a = win(P, at('dispossession', 0), at('dispossession', .25), at('affirmation', 0), at('affirmation', .25)); if (a <= 0) return;
  bvBg('#23202b', DEEP);
  const words = ['DISPOSSESSION', 'EXILE', 'OCCUPATION'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('dispossession', .2 + i * .14), at('dispossession', .4 + i * .14)); if (t <= 0) continue;
    text(words[i], cw * .5, chh * (.4 + i * .13), { size: 3, align: 'center', fill: PALE, a: a * t });
  }
  bvFigure(cw * .3, chh * .88, fs(1.8), '#e8b34b', a); bvFigure(cw * .5, chh * .88, fs(1.8), '#e8b34b', a); bvFigure(cw * .7, chh * .88, fs(1.8), '#e8b34b', a);
  text('AFTER 1948', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#e8b34b', a });
  text('A CONSCIOUSNESS FORGED', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: PALE, a });
  chip('THE CATASTROPHE', fs(3), fs(4.5), { size: 3, a });
}
function sAffirmation(P) {
  const a = ramp(P, at('affirmation', 0), at('affirmation', .3)); if (a <= 0) return;
  const rise = ramp(P, at('affirmation', .2), at('affirmation', .9));
  bvBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.78 - .42 * rise), fs(4.5), '#e8b34b', a);
  bvBox(cw * .18, chh * .62, cw * .28, chh * .2, OLIVE, a * .45);
  bvBox(cw * .54, chh * .62, cw * .28, chh * .2, TERRA, a * .45);
  text('TWO', cw * .32, chh * .74, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('SOVEREIGNTIES', cw * .68, chh * .74, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  bvFigure(cw * .32, chh * .92, fs(1.6), OLIVE, a); bvFigure(cw * .68, chh * .92, fs(1.6), TERRA, a);
  text('MUTUAL AFFIRMATION', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ONLY THEN CAN IT BE RESOLVED', cw / 2, chh * .97, { size: 2.6, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sQuestion(P); sEmpire(P); sMandate(P); sZionistmap(P); sTransjordan(P); sPeople(P);
  sEmptyland(P); sIdentity(P); sRooted(P); sNationalism(P); sDispossession(P); sAffirmation(P);
  paperTop(.6);
});
