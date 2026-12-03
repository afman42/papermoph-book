/* story.js — The Palestine Laboratory, chapter 7 "Social Media Companies Don't Like Palestinians": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#10161f', STEEL = '#7d9bb3', SIGNAL = '#c0392b', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function plBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function plBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function plLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function plFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function plPhone(x, y, w, h, a) {
  plBox(x, y, w, h, DEEP, a);
  ctx.globalAlpha = a; ctx.strokeStyle = STEEL; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  plBox(x + w * .08, y + h * .1, w * .84, h * .72, '#1c2733', a);
  dot(x + w / 2, y + h * .9, fs(.7), STEEL, a);
}
function plPost(x, y, w, h, col, a) {
  plBox(x, y, w, h, PALE, a);
  dot(x + fs(1.6), y + fs(1.6), fs(.9), col, a);
  plBox(x + fs(3), y + fs(1.1), w * .5, fs(.8), STONE, a * .8);
  plBox(x + fs(1.2), y + fs(3.2), w * .8, fs(.7), STEEL, a * .7);
  plBox(x + fs(1.2), y + fs(4.4), w * .65, fs(.7), STEEL, a * .7);
}
function plCross(x, y, s, col, a) {
  plLine(x - s, y - s, x + s, y + s, col, a, 4);
  plLine(x + s, y - s, x - s, y + s, col, a, 4);
}

function sZoom(P) {
  const a = win(P, at('zoom', 0), at('zoom', .25), at('apology', 0), at('apology', .25)); if (a <= 0) return;
  plBg('#1c2733', DEEP);
  plBox(cw * .24, chh * .24, cw * .52, chh * .42, '#2a3947', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STEEL; ctx.lineWidth = 2; ctx.strokeRect(cw * .24, chh * .24, cw * .52, chh * .42); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('zoom', .2 + i * .1), at('zoom', .34 + i * .1)); if (t <= 0) continue;
    plFigure(cw * (.33 + i * .12), chh * .56, fs(1.8), i === 0 ? '#e8b34b' : STEEL, a * t);
  }
  plFigure(cw * .5, chh * .86, fs(2.6), PALE, a);
  text('MAY 2021 · THE ZOOM CALLS', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: PALE, a });
  text('"REMOVE IT. QUICKLY."', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('THE DEMAND', fs(3), fs(4.5), { size: 3, a });
}
function sApology(P) {
  const a = win(P, at('apology', 0), at('apology', .25), at('cyberunit', 0), at('cyberunit', .25)); if (a <= 0) return;
  plBg('#2a3947', DEEP);
  const words = ['RESISTANCE', 'MARTYR'];
  for (let i = 0; i < 2; i++) {
    const t = ramp(P, at('apology', .2 + i * .18), at('apology', .4 + i * .18)); if (t <= 0) continue;
    const y = chh * (.38 + i * .18);
    plBox(cw * .28, y - fs(2.2), cw * .44, fs(4.4), PALE, a * t);
    text(words[i], cw * .5, y + fs(.8), { size: 3.2, align: 'center', fill: DEEP, a: a * t });
    plLine(cw * .3, y + fs(1.4), cw * .7, y - fs(1.4), SIGNAL, a * t, 3.5);
  }
  text('SORRY — REMOVED IN ERROR', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('NO CONCRETE CHANGE PROMISED', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('THE APOLOGY', fs(3), fs(4.5), { size: 3, a });
}
function sCyberunit(P) {
  const a = win(P, at('cyberunit', 0), at('cyberunit', .25), at('sheikhjarrah', 0), at('sheikhjarrah', .25)); if (a <= 0) return;
  plBg('#10161f', '#05080d');
  plPost(cw * .34, chh * .3, cw * .32, chh * .3, STEEL, a);
  const fade = ramp(P, at('cyberunit', .3), at('cyberunit', .8));
  plBox(cw * .34, chh * .3, cw * .32, chh * .3, DEEP, a * fade * .85);
  text('?', cw * .5, chh * .48, { size: 6, align: 'center', fill: SIGNAL, a: a * fade });
  plFigure(cw * .18, chh * .8, fs(2), STEEL, a);
  plLine(cw * .2, chh * .62, cw * .34, chh * .45, SIGNAL, a * fade, 2);
  text('THE CYBER UNIT · 2021', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('REMOVED IN SECRET · USERS NEVER TOLD', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: STEEL, a });
  chip('THE CLOSED LOOP', fs(3), fs(4.5), { size: 3, a });
}
function sSheikhjarrah(P) {
  const a = win(P, at('sheikhjarrah', 0), at('sheikhjarrah', .25), at('elkud', 0), at('elkud', .25)); if (a <= 0) return;
  plBg('#2a3947', DEEP);
  plBox(0, chh * .78, cw, chh * .22, SAND, a * .5);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('sheikhjarrah', .2 + i * .12), at('sheikhjarrah', .36 + i * .12)); if (t <= 0) continue;
    const x = cw * (.14 + i * .27);
    plPost(x, chh * .34, cw * .22, chh * .24, STEEL, a * t);
    plCross(x + cw * .11, chh * .46, fs(1.8), SIGNAL, a * t);
  }
  text('#SAVESHEIKHJARRAH', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('BLAMED ON A "TECHNICAL GLITCH"', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('VANISHING POSTS', fs(3), fs(4.5), { size: 3, a });
}
function sElkud(P) {
  const a = win(P, at('elkud', 0), at('elkud', .25), at('doublestandard', 0), at('doublestandard', .25)); if (a <= 0) return;
  plBg('#1c2733', DEEP);
  plPhone(cw * .38, chh * .2, cw * .24, chh * .52, a);
  const reach = ramp(P, at('elkud', .25), at('elkud', .8));
  plBox(cw * .41, chh * .28, cw * .18, chh * .1, STEEL, a);
  plBox(cw * .41, chh * .41, cw * .18 * (1 - reach * .8), chh * .05, '#e8b34b', a);
  text('REACH', cw * .5, chh * .52, { size: 2.2, align: 'center', fill: PALE, a });
  plBox(cw * .41, chh * .56, cw * .18, chh * .09, SIGNAL, a * reach);
  text('QASSAM?', cw * .5, chh * .625, { size: 2.2, align: 'center', fill: PALE, a: a * reach });
  text('1,000,000 FOLLOWERS · THROTTLED', cw / 2, chh * .14, { size: 2.7, align: 'center', fill: PALE, a });
  text('EVEN STAFF DID NOT KNOW WHY', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('EL-KURD', fs(3), fs(4.5), { size: 3, a });
}
function sDoublestandard(P) {
  const a = win(P, at('doublestandard', 0), at('doublestandard', .25), at('alaqsa', 0), at('alaqsa', .25)); if (a <= 0) return;
  plBg('#232a33', DEEP);
  const grow = ramp(P, at('doublestandard', .2), at('doublestandard', .85));
  plBox(cw * .16, chh * .74 - chh * .34 * grow, cw * .24, chh * .34 * grow, SIGNAL, a * .85);
  plBox(cw * .6, chh * .74 - chh * .06 * grow, cw * .24, chh * .06 * grow, STEEL, a * .85);
  text('183,000', cw * .28, chh * .32, { size: 3.4, align: 'center', fill: PALE, a });
  text('LEFT UP', cw * .28, chh * .82, { size: 2.5, align: 'center', fill: SIGNAL, a });
  text('REMOVED', cw * .72, chh * .82, { size: 2.5, align: 'center', fill: STEEL, a });
  text('MAY 2021 · 7AMLEH COUNTS', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: PALE, a });
  text('INCITEMENT STAYS · PALESTINIANS VANISH', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('THE DOUBLE STANDARD', fs(3), fs(4.5), { size: 3, a });
}
function sAlaqsa(P) {
  const a = win(P, at('alaqsa', 0), at('alaqsa', .25), at('moderators', 0), at('moderators', .25)); if (a <= 0) return;
  plBg('#2a3947', DEEP);
  const mx = cw * .5, my = chh * .62;
  plBox(mx - cw * .18, my, cw * .36, chh * .16, SAND, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8b34b'; ctx.beginPath();
  ctx.arc(mx, my, cw * .09, Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
  plLine(mx, my - cw * .09, mx, my - cw * .14, '#e8b34b', a, 3);
  dot(mx, my - cw * .15, fs(.8), '#e8b34b', a);
  const t = ramp(P, at('alaqsa', .3), at('alaqsa', .7));
  plBox(cw * .62, chh * .3, cw * .26, chh * .12, SIGNAL, a * t);
  text('TERRORIST?', cw * .75, chh * .375, { size: 2.6, align: 'center', fill: PALE, a: a * t });
  plLine(cw * .62, chh * .38, mx + cw * .08, my - chh * .06, SIGNAL, a * t, 2);
  text('AL-AQSA MOSQUE', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('A MOSQUE CONFUSED WITH A MILITIA', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('THE WRONG AL-AQSA', fs(3), fs(4.5), { size: 3, a });
}
function sModerators(P) {
  const a = win(P, at('moderators', 0), at('moderators', .25), at('zionist', 0), at('zionist', .25)); if (a <= 0) return;
  plBg('#1c2733', DEEP);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('moderators', .18 + i * .1), at('moderators', .32 + i * .1)); if (t <= 0) continue;
    plBox(cw * (.14 + i * .16), chh * .4, cw * .12, chh * .16, i < 3 ? SIGNAL : STEEL, a * t * .85);
    text(i < 3 ? 'KEEP' : 'DEL', cw * (.2 + i * .16), chh * .49, { size: 2.2, align: 'center', fill: PALE, a: a * t });
  }
  plFigure(cw * .3, chh * .84, fs(2), '#e8b34b', a);
  plFigure(cw * .66, chh * .84, fs(2), STEEL, a);
  text('INSIDERS SPEAK', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('VIOLENT VIDEOS LEFT UP · NO ARABS SENIOR', cw / 2, chh * .95, { size: 2.4, align: 'center', fill: STEEL, a });
  chip('THE MODERATORS', fs(3), fs(4.5), { size: 3, a });
}
function sZionist(P) {
  const a = win(P, at('zionist', 0), at('zionist', .25), at('ihra', 0), at('ihra', .25)); if (a <= 0) return;
  plBg('#232a33', DEEP);
  plBox(cw * .2, chh * .26, cw * .6, chh * .44, PALE, a);
  text('ZIONIST', cw * .5, chh * .4, { size: 4.5, align: 'center', fill: DEEP, a });
  const t = ramp(P, at('zionist', .3), at('zionist', .7));
  plBox(cw * .26, chh * .46, cw * .48, chh * .09, SIGNAL, a * t);
  text('DELETE: HATE SPEECH', cw * .5, chh * .515, { size: 2.5, align: 'center', fill: PALE, a: a * t });
  text('LEAKED RULES · 2021', cw / 2, chh * .15, { size: 3, align: 'center', fill: PALE, a });
  text('LITTLE ROOM TO CRITICIZE COLONIZATION', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: STEEL, a });
  chip('ONE WORD', fs(3), fs(4.5), { size: 3, a });
}
function sIhra(P) {
  const a = win(P, at('ihra', 0), at('ihra', .25), at('oversight', 0), at('oversight', .25)); if (a <= 0) return;
  plBg('#2a3947', DEEP);
  plBox(cw * .26, chh * .28, cw * .48, chh * .4, PALE, a);
  text('IHRA', cw * .5, chh * .42, { size: 5, align: 'center', fill: DEEP, a });
  for (let i = 0; i < 3; i++) plBox(cw * .32, chh * (.48 + i * .055), cw * .36, chh * .03, STONE, a * .8);
  const t = ramp(P, at('ihra', .3), at('ihra', .75));
  plBox(cw * .08, chh * .34, cw * .14, chh * .26, '#e8b34b', a * t);
  text('120+', cw * .15, chh * .48, { size: 2.8, align: 'center', fill: DEEP, a: a * t });
  plLine(cw * .22, chh * .47, cw * .26, chh * .47, '#e8b34b', a * t, 3);
  text('2020 · THE LETTER', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('"THE SPIRIT — AND THE TEXT"', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('THE PRESSURE', fs(3), fs(4.5), { size: 3, a });
}
function sOversight(P) {
  const a = win(P, at('oversight', 0), at('oversight', .25), at('haugen', 0), at('haugen', .25)); if (a <= 0) return;
  plBg('#1c2733', DEEP);
  plBox(cw * .16, chh * .44, cw * .68, chh * .08, '#2a3947', a);
  for (let i = 0; i < 5; i++) plFigure(cw * (.24 + i * .13), chh * .44, fs(1.7), i === 2 ? '#e8b34b' : STEEL, a);
  const t = ramp(P, at('oversight', .3), at('oversight', .75));
  plBox(cw * .34, chh * .6, cw * .32, chh * .1, PALE, a * t);
  text('REMOVED IN ERROR', cw * .5, chh * .665, { size: 2.5, align: 'center', fill: DEEP, a: a * t });
  text('THE OVERSIGHT BOARD', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('NO PALESTINIAN ON THE BOARD', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('SEPTEMBER 2021', fs(3), fs(4.5), { size: 3, a });
}
function sHaugen(P) {
  const a = win(P, at('haugen', 0), at('haugen', .25), at('growth', 0), at('growth', .25)); if (a <= 0) return;
  plBg('#232a33', DEEP);
  const grow = ramp(P, at('haugen', .2), at('haugen', .85));
  ring(cw * .36, chh * .5, fs(6), STEEL, 3, a);
  ctx.globalAlpha = a; ctx.strokeStyle = '#e8b34b'; ctx.lineWidth = fs(2.2); ctx.beginPath();
  ctx.arc(cw * .36, chh * .5, fs(6), -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * .87 * grow); ctx.stroke(); ctx.globalAlpha = 1;
  text('87%', cw * .36, chh * .52, { size: 4, align: 'center', fill: PALE, a });
  text('ENGLISH CONTENT', cw * .36, chh * .82, { size: 2.4, align: 'center', fill: '#e8b34b', a });
  text('9%', cw * .72, chh * .44, { size: 4, align: 'center', fill: STEEL, a });
  text('SPEAK ENGLISH', cw * .72, chh * .56, { size: 2.4, align: 'center', fill: STEEL, a });
  text('160+ LANGUAGES', cw * .72, chh * .66, { size: 2.4, align: 'center', fill: PALE, a });
  text('HAUGEN\'S LEAKS · 2021', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: PALE, a });
  text('ENGAGEMENT WITHOUT SAFETY CHECKS', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: SIGNAL, a });
  chip('THE MONEY', fs(3), fs(4.5), { size: 3, a });
}
function sGrowth(P) {
  const a = ramp(P, at('growth', 0), at('growth', .3)); if (a <= 0) return;
  plBg('#10161f', '#05080d');
  const rise = ramp(P, at('growth', .2), at('growth', .9));
  plBox(cw * .14, chh * .3, cw * .34, chh * .36, PALE, a);
  text('LETTER', cw * .31, chh * .42, { size: 2.6, align: 'center', fill: DEEP, a });
  for (let i = 0; i < 3; i++) plBox(cw * .18, chh * (.46 + i * .055), cw * .26, chh * .028, STONE, a * .8);
  plCross(cw * .31, chh * .48, fs(2.6), SIGNAL, a * rise);
  ctx.globalAlpha = a; ctx.strokeStyle = '#e8b34b'; ctx.lineWidth = 3.5; ctx.beginPath();
  ctx.moveTo(cw * .58, chh * .68);
  ctx.lineTo(cw * .68, chh * (.68 - .14 * rise));
  ctx.lineTo(cw * .78, chh * (.68 - .26 * rise));
  ctx.lineTo(cw * .88, chh * (.68 - .38 * rise));
  ctx.stroke(); ctx.globalAlpha = 1;
  text('GROWTH', cw * .73, chh * .82, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  text('BLOCKED IN FIVE HOURS', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: PALE, a });
  text('APARTHEID: A SPEED BUMP TO GROWTH', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: SIGNAL, a });
}

scrollStory(P => {
  sZoom(P); sApology(P); sCyberunit(P); sSheikhjarrah(P); sElkud(P); sDoublestandard(P);
  sAlaqsa(P); sModerators(P); sZionist(P); sIhra(P); sOversight(P); sHaugen(P);
  sGrowth(P);
  paperTop(.6);
});
