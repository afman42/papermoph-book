/* story.js — Ten Myths About Israel, Preface: one scene per step, drawn from P alone. */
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
function tmBook(cx, cy, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.beginPath();
  ctx.moveTo(cx, cy); ctx.lineTo(cx - w, cy - h * .4); ctx.lineTo(cx - w, cy + h * .6); ctx.lineTo(cx, cy + h); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx, cy); ctx.lineTo(cx + w, cy - h * .4); ctx.lineTo(cx + w, cy + h * .6); ctx.lineTo(cx, cy + h); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  tmLine(cx, cy, cx, cy + h, STONE, a, 2);
}

function sHistory(P) {
  const a = win(P, at('history', 0), at('history', .25), at('myths', 0), at('myths', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  tmBook(cw * .5, chh * .5, cw * .2, chh * .2, a);
  const t = ramp(P, at('history', .2), at('history', .8));
  for (let i = 0; i < 4; i++) {
    const r = ramp(P, at('history', .2 + i * .1), at('history', .4 + i * .1)); if (r <= 0) continue;
    tmLine(cw * .36, chh * (.52 + i * .045), cw * (.46 - i * .005), chh * (.52 + i * .045), STONE, a * r, 2);
    tmLine(cw * .54, chh * (.52 + i * .045), cw * (.64 - i * .005), chh * (.52 + i * .045), STONE, a * r, 2);
  }
  dot(cw * .5, chh * .3 - chh * .06 * t, fs(3.4), '#e8b34b', a);
  text('HISTORY AT THE CORE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('TRUTH → PEACE · DISTORTION → DISASTER', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE PREFACE', fs(3), fs(4.5), { size: 3, a });
}
function sMyths(P) {
  const a = win(P, at('myths', 0), at('myths', .25), at('record', 0), at('record', .25)); if (a <= 0) return;
  tmBg('#efe3c8', SAND);
  for (let i = 0; i < 10; i++) {
    const t = ramp(P, at('myths', .15 + i * .06), at('myths', .3 + i * .06)); if (t <= 0) continue;
    const x = cw * (.15 + (i % 5) * .17), y = chh * (.42 + Math.floor(i / 5) * .22);
    tmBox(x, y, cw * .13, chh * .16 * t, '#ffffff', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, cw * .13, chh * .16 * t); ctx.globalAlpha = 1;
    text('?', x + cw * .065, y + chh * .11 * t, { size: 4.2, align: 'center', fill: TERRA, a: a * t });
  }
  text('A CLUSTER OF MYTHS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ACCEPTED AS GIVEN TRUTH', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('TEN FOUNDATIONAL MYTHS', fs(3), fs(4.5), { size: 3, a });
}
function sRecord(P) {
  const a = win(P, at('record', 0), at('record', .25), at('emptyland', 0), at('emptyland', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const cx = cw * .5, cy = chh * .4;
  tmLine(cx, cy - chh * .2, cx, cy + chh * .34, STONE, a, 4);
  tmLine(cx - cw * .2, cy - chh * .14, cx + cw * .2, cy - chh * .14, STONE, a, 3);
  const tip = ramp(P, at('record', .3), at('record', .85));
  const drop = chh * .05 * tip;
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.arc(cx - cw * .2, cy - chh * .02 - drop, cw * .08, 0, Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx + cw * .2, cy - chh * .02 + drop, cw * .08, 0, Math.PI); ctx.stroke(); ctx.globalAlpha = 1;
  text('MYTH', cx - cw * .2, cy + chh * .1 - drop, { size: 2.6, align: 'center', fill: RED, a });
  text('RECORD', cx + cw * .2, cy + chh * .1 + drop, { size: 2.6, align: 'center', fill: OLIVE, a });
  tmFigure(cw * .5, chh * .92, fs(2.2), TERRA, a);
  text('SIDE BY SIDE WITH THE TRUTH', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  chip('THE METHOD', fs(3), fs(4.5), { size: 3, a });
}
function sEmptyland(P) {
  const a = win(P, at('emptyland', 0), at('emptyland', .25), at('peoplewithout', 0), at('peoplewithout', .25)); if (a <= 0) return;
  tmBg('#f2e3c2', SAND);
  tmHill(cw * .5, chh * .72, cw * .9, chh * .16, STONE, a * .5);
  const fill = ramp(P, at('emptyland', .35), at('emptyland', .9));
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('emptyland', .35 + i * .07), at('emptyland', .5 + i * .07)); if (t <= 0) continue;
    const x = cw * (.1 + i * .12), y = chh * .7 - (i % 2) * chh * .05;
    tmHouse(x, y - chh * .12 * t, cw * .08, chh * .12 * t, PALE, a * t);
  }
  tmTree(cw * .2, chh * .84, fs(3.6) * fill, OLIVE, a * fill);
  tmTree(cw * .8, chh * .84, fs(3.6) * fill, OLIVE, a * fill);
  text('MYTH 1 · AN EMPTY LAND?', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('A THRIVING SOCIETY, ALREADY MODERNIZING', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('PALESTINE WAS AN EMPTY LAND', fs(3), fs(4.5), { size: 3, a });
}
function sPeoplewithout(P) {
  const a = win(P, at('peoplewithout', 0), at('peoplewithout', .25), at('judaism', 0), at('judaism', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  const t = ramp(P, at('peoplewithout', .2), at('peoplewithout', .9));
  for (let i = 0; i < 5; i++) {
    const r = ramp(P, at('peoplewithout', .2 + i * .1), at('peoplewithout', .35 + i * .1)); if (r <= 0) continue;
    tmFigure(cw * (.14 + i * .07), chh * .8, fs(2.2), OLIVE, a * r);
  }
  tmLine(cw * .5, chh * .55, cw * (.5 + .3 * t), chh * .55, SKYBLUE, a, 3);
  dot(cw * (.5 + .3 * t), chh * .55, fs(1.2), SKYBLUE, a);
  tmHouse(cw * .78, chh * .5, cw * .12, chh * .16, PALE, a * t);
  text('MYTH 2 · A PEOPLE WITHOUT A LAND?', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('THE "RETURN" — FIRST A CHRISTIAN PROJECT', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE JEWS WERE A PEOPLE WITHOUT A LAND', fs(3), fs(4.5), { size: 3, a });
}
function sJudaism(P) {
  const a = win(P, at('judaism', 0), at('judaism', .25), at('colonialism', 0), at('colonialism', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  tmBox(cw * .14, chh * .4, cw * .3, chh * .2, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.strokeRect(cw * .14, chh * .4, cw * .3, chh * .2); ctx.globalAlpha = 1;
  text('ZIONISM', cw * .29, chh * .52, { size: 3.2, align: 'center', fill: '#3a3a32', a });
  tmBox(cw * .56, chh * .4, cw * .3, chh * .2, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.strokeRect(cw * .56, chh * .4, cw * .3, chh * .2); ctx.globalAlpha = 1;
  text('JUDAISM', cw * .71, chh * .52, { size: 3.2, align: 'center', fill: '#3a3a32', a });
  const t = ramp(P, at('judaism', .35), at('judaism', .8));
  tmLine(cw * .46, chh * .47, cw * .54, chh * .47, RED, a * t, 3);
  tmLine(cw * .46, chh * .54, cw * .54, chh * .54, RED, a * t, 3);
  tmLine(cw * .48, chh * .43, cw * .52, chh * .58, RED, a * t, 3);
  text('MYTH 3 · ZIONISM IS JUDAISM?', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ANTI-ZIONISM ≠ ANTI-SEMITISM', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('ZIONISM IS JUDAISM', fs(3), fs(4.5), { size: 3, a });
}
function sColonialism(P) {
  const a = win(P, at('colonialism', 0), at('colonialism', .25), at('flight', 0), at('flight', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  tmHill(cw * .5, chh * .78, cw * .95, chh * .18, OLIVE, a * .45);
  const t = ramp(P, at('colonialism', .25), at('colonialism', .9));
  tmBox(cw * .44, chh * (.62 - .2 * t), fs(1.2), chh * .3 * t, STONE, a);
  ctx.globalAlpha = a * t; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(cw * .44 + fs(1.2), chh * (.62 - .2 * t)); ctx.lineTo(cw * .44 + fs(6), chh * (.62 - .2 * t) + fs(1.4)); ctx.lineTo(cw * .44 + fs(1.2), chh * (.62 - .2 * t) + fs(2.8)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  tmHouse(cw * .16, chh * .62, cw * .12, chh * .14, PALE, a);
  tmHouse(cw * .74, chh * .62, cw * .12, chh * .14, PALE, a);
  text('MYTH 4 · ZIONISM IS NOT COLONIALISM?', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('A SETTLER-COLONIAL PROJECT?', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('ZIONISM IS NOT COLONIALISM', fs(3), fs(4.5), { size: 3, a });
}
function sFlight(P) {
  const a = win(P, at('flight', 0), at('flight', .25), at('nochoice', 0), at('nochoice', .25)); if (a <= 0) return;
  tmBg('#d9c9a8', SAND);
  tmHouse(cw * .12, chh * .58, cw * .14, chh * .18, PALE, a);
  tmTree(cw * .32, chh * .84, fs(3.6), OLIVE, a);
  const t = ramp(P, at('flight', .2), at('flight', .95));
  for (let i = 0; i < 6; i++) {
    const x = cw * (.3 + .55 * t - i * .06), y = chh * .82;
    tmFigure(x, y, fs(1.9), i % 2 ? OLIVE : TERRA, a);
  }
  tmBox(cw * (.3 + .55 * t) - fs(2), chh * .76, fs(2.2), fs(1.8), STONE, a);
  text('MYTH 5 · THEY LEFT VOLUNTARILY?', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('1948', cw / 2, chh * .93, { size: 3.4, align: 'center', fill: RED, a });
  chip('VOLUNTARILY LEFT IN 1948', fs(3), fs(4.5), { size: 3, a });
}
function sNochoice(P) {
  const a = win(P, at('nochoice', 0), at('nochoice', .25), at('democracy', 0), at('democracy', .25)); if (a <= 0) return;
  tmBg('#2a2620', DEEP);
  const cx = cw * .5, cy = chh * .55;
  ring(cx, cy, fs(9), PALE, 3, a);
  const t = ramp(P, at('nochoice', .2), at('nochoice', .95));
  const ang = -Math.PI / 2 + t * Math.PI * 2 * .83;
  tmLine(cx, cy, cx + Math.cos(ang) * fs(7.5), cy + Math.sin(ang) * fs(7.5), '#e8b34b', a, 4);
  tmLine(cx, cy, cx, cy - fs(4.5), PALE, a, 3);
  dot(cx, cy, fs(1), PALE, a);
  text('1948', cx - fs(11), cy - fs(6), { size: 2.6, align: 'center', fill: STONE, a });
  text('1967', cx + fs(9), cy + fs(8), { size: 2.6, align: 'center', fill: '#e8b34b', a });
  text('MYTH 6 · A WAR OF "NO CHOICE"?', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('PLANNED SINCE 1948?', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE JUNE 1967 WAR', fs(3), fs(4.5), { size: 3, a });
}
function sDemocracy(P) {
  const a = win(P, at('democracy', 0), at('democracy', .25), at('oslo', 0), at('oslo', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  tmBox(cw * .2, chh * .3, cw * .6, chh * .5, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.strokeRect(cw * .2, chh * .3, cw * .6, chh * .5); ctx.globalAlpha = 1;
  const t = ramp(P, at('democracy', .25), at('democracy', .9));
  tmBox(cw * .2, chh * .3, cw * .3 * t, chh * .5, OLIVE, a * .55);
  text('50%', cw * .35, chh * .58, { size: 3.4, align: 'center', fill: '#3a3a32', a });
  text('WITHOUT A VOTE?', cw * .65, chh * .58, { size: 2.4, align: 'center', fill: RED, a });
  text('MYTH 7 · THE ONLY DEMOCRACY?', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ALMOST HALF THE POPULATION RULED', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE ONLY DEMOCRACY IN THE MIDDLE EAST', fs(3), fs(4.5), { size: 3, a });
}
function sOslo(P) {
  const a = win(P, at('oslo', 0), at('oslo', .25), at('gaza', 0), at('gaza', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  tmBook(cw * .5, chh * .45, cw * .17, chh * .16, a);
  text('OSLO', cw * .5, chh * .52, { size: 3, align: 'center', fill: '#3a3a32', a });
  const t = ramp(P, at('oslo', .25), at('oslo', .9));
  tmFigure(cw * (.34 - .06 * t), chh * .84, fs(2.3), OLIVE, a);
  tmFigure(cw * (.66 + .06 * t), chh * .84, fs(2.3), TERRA, a);
  tmLine(cw * .4, chh * .72, cw * .47, chh * .68, OLIVE, a * (1 - t), 3);
  tmLine(cw * .6, chh * .72, cw * .53, chh * .68, TERRA, a * (1 - t), 3);
  text('MYTH 8 · THE OSLO MYTHOLOGIES', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('A FAILED PEACE — OR A SUCCESSFUL PLOY?', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE OSLO MYTHOLOGIES', fs(3), fs(4.5), { size: 3, a });
}
function sGaza(P) {
  const a = win(P, at('gaza', 0), at('gaza', .25), at('twostates', 0), at('twostates', .25)); if (a <= 0) return;
  tmBg('#d9c9a8', SAND);
  tmBox(cw * .3, chh * .3, cw * .4, chh * .48, STONE, a * .5);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .3, chh * .3, cw * .4, chh * .48); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) tmHouse(cw * (.34 + i * .09), chh * .66, cw * .07, chh * .1, PALE, a);
  const t = ramp(P, at('gaza', .3), at('gaza', .9));
  tmLine(cw * .3, chh * .3, cw * .7, chh * .78, RED, a * t, 3);
  text('MYTH 9 · THE GAZA MYTHOLOGIES', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('ANOTHER INTERPRETATION', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE GAZA MYTHOLOGIES', fs(3), fs(4.5), { size: 3, a });
}
function sTwostates(P) {
  const a = win(P, at('twostates', 0), at('twostates', .25), at('hope', 0), at('hope', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  tmBox(cw * .18, chh * .36, cw * .28, chh * .34, OLIVE, a * .5);
  ctx.globalAlpha = a; ctx.strokeStyle = OLIVE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .18, chh * .36, cw * .28, chh * .34); ctx.globalAlpha = 1;
  text('1', cw * .32, chh * .56, { size: 5, align: 'center', fill: '#3a3a32', a });
  tmBox(cw * .54, chh * .36, cw * .28, chh * .34, TERRA, a * .5);
  ctx.globalAlpha = a; ctx.strokeStyle = TERRA; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .54, chh * .36, cw * .28, chh * .34); ctx.globalAlpha = 1;
  text('2', cw * .68, chh * .56, { size: 5, align: 'center', fill: '#3a3a32', a });
  const t = ramp(P, at('twostates', .4), at('twostates', .9));
  text('?', cw * .5, chh * .84, { size: 5, align: 'center', fill: RED, a: a * t });
  text('MYTH 10 · THE ONLY WAY FORWARD?', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('ALTERNATIVES ALREADY ON THE TABLE', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE TWO-STATES SOLUTION', fs(3), fs(4.5), { size: 3, a });
}
function sHope(P) {
  const a = ramp(P, at('hope', 0), at('hope', .3)); if (a <= 0) return;
  const rise = ramp(P, at('hope', .2), at('hope', .9));
  tmBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.78 - .42 * rise), fs(4.5), '#e8b34b', a);
  tmHill(cw * .25, chh * .9, cw * .6, chh * .12, STONE, a * .6);
  tmHill(cw * .78, chh * .9, cw * .55, chh * .1, STONE, a * .45);
  tmHouse(cw * .44, chh * .74, cw * .12, chh * .13, PALE, a);
  tmFigure(cw * .38, chh * .88, fs(1.7), TERRA, a); tmFigure(cw * .62, chh * .88, fs(1.7), OLIVE, a);
  text('NOT A BALANCED BOOK', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('REDRESSING THE BALANCE', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sHistory(P); sMyths(P); sRecord(P); sEmptyland(P); sPeoplewithout(P); sJudaism(P);
  sColonialism(P); sFlight(P); sNochoice(P); sDemocracy(P); sOslo(P); sGaza(P);
  sTwostates(P); sHope(P);
  paperTop(.6);
});
