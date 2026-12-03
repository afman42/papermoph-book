/* story.js — Blaming the Victims, chapter 1 "Conspiracy of Praise" (Edward W. Said): one scene per step, drawn from P alone. */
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

function sJacket(P) {
  const a = win(P, at('jacket', 0), at('jacket', .25), at('praise', 0), at('praise', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvBook(cw * .32, chh * .28, cw * .36, chh * .48, TERRA, a);
  text('FROM TIME', cw / 2, chh * .44, { size: 3, align: 'center', fill: PALE, a });
  text('IMMEMORIAL', cw / 2, chh * .53, { size: 3, align: 'center', fill: PALE, a });
  const names = ['TUCHMAN', 'BELLOW', 'WIESEL', 'GOLDBERG'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('jacket', .2 + i * .12), at('jacket', .38 + i * .12)); if (t <= 0) continue;
    text(names[i], cw * (.2 + i * .2), chh * .86, { size: 2.2, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('HARPER AND ROW · SPRING 1984', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('A JACKET CROWDED WITH ENDORSEMENTS', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE BOOK', fs(3), fs(4.5), { size: 3, a });
}
function sPraise(P) {
  const a = win(P, at('praise', 0), at('praise', .25), at('thesis', 0), at('thesis', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  const quotes = ['THOROUGH', 'UNPRECEDENTED', 'SETTLED AT LAST'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('praise', .15 + i * .16), at('praise', .35 + i * .16)); if (t <= 0) continue;
    bvCard(cw * .2, chh * (.34 + i * .15), cw * .6, chh * .11, a * t);
    text(quotes[i], cw / 2, chh * (.41 + i * .15), { size: 2.7, align: 'center', fill: TERRA, a: a * t });
  }
  text('ONLY TWO AMERICAN EXCEPTIONS', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('THE CHORUS OF PRAISE', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE REVIEWS', fs(3), fs(4.5), { size: 3, a });
}
function sThesis(P) {
  const a = win(P, at('thesis', 0), at('thesis', .25), at('sympathy', 0), at('sympathy', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const fade = ramp(P, at('thesis', .25), at('thesis', .8));
  for (let i = 0; i < 6; i++) bvFigure(cw * (.2 + i * .11), chh * .72, fs(2), OLIVE, a * (1 - fade * .7));
  bvLine(cw * .15, chh * .6, cw * .85, chh * .6, RED, a * fade, 3);
  text('RECENT ARRIVALS?', cw / 2, chh * .4, { size: 3.2, align: 'center', fill: TERRA, a });
  text('A PEOPLE DISSOLVED ON PAPER', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  chip('THE THESIS', fs(3), fs(4.5), { size: 3, a });
}
function sSympathy(P) {
  const a = win(P, at('sympathy', 0), at('sympathy', .25), at('mentors', 0), at('mentors', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  for (let i = 0; i < 3; i++) {
    const x = cw * (.18 + i * .24);
    bvBox(x, chh * .58, cw * .18, chh * .18, STONE, a * .6);
    ctx.globalAlpha = a; ctx.fillStyle = '#8a6f4d'; ctx.beginPath();
    ctx.moveTo(x - cw * .02, chh * .58); ctx.lineTo(x + cw * .09, chh * .46); ctx.lineTo(x + cw * .2, chh * .58); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  bvFigure(cw * .5, chh * .88, fs(2.4), TERRA, a);
  text('VISITS TO THE CAMPS', cw / 2, chh * .22, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('COMPASSION AS CREDENTIAL', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE POSE', fs(3), fs(4.5), { size: 3, a });
}
function sMentors(P) {
  const a = win(P, at('mentors', 0), at('mentors', .25), at('exceptions', 0), at('exceptions', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  const names = ['KEDOURIE', 'LEWIS', 'VATIKIOTIS'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('mentors', .15 + i * .15), at('mentors', .35 + i * .15)); if (t <= 0) continue;
    bvFigure(cw * (.25 + i * .25), chh * .7, fs(2.6), '#3a3a32', a * t);
    text(names[i], cw * (.25 + i * .25), chh * .84, { size: 2.3, align: 'center', fill: TERRA, a: a * t });
  }
  text('THANKED AS COLLABORATORS', cw / 2, chh * .22, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NONE STEPPED AWAY', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE MENTORS', fs(3), fs(4.5), { size: 3, a });
}
function sExceptions(P) {
  const a = win(P, at('exceptions', 0), at('exceptions', .25), at('census', 0), at('census', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvFigure(cw * .35, chh * .74, fs(2.6), TERRA, a);
  bvFigure(cw * .65, chh * .74, fs(2.6), OLIVE, a);
  text('FINKELSTEIN', cw * .35, chh * .88, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('FARRELL', cw * .65, chh * .88, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('200,000 · 370,000 · 1,300,000 · 3,700,000', cw / 2, chh * .36, { size: 2.5, align: 'center', fill: RED, a });
  text('IMPOSSIBLE NUMBERS · ALTERED QUOTES', cw / 2, chh * .46, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('TWO YOUNG CRITICS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  chip('THE EXCEPTIONS', fs(3), fs(4.5), { size: 3, a });
}
function sCensus(P) {
  const a = win(P, at('census', 0), at('census', .25), at('britain', 0), at('britain', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvCard(cw * .24, chh * .32, cw * .52, chh * .4, a);
  text('1931', cw / 2, chh * .48, { size: 5, align: 'center', fill: TERRA, a });
  text('A VAST NATIVE MAJORITY', cw / 2, chh * .6, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  const cross = ramp(P, at('census', .3), at('census', .7));
  bvLine(cw * .28, chh * .36, cw * (.28 + .44 * cross), chh * (.36 + .32 * cross), RED, a * cross, 4);
  text('THE IGNORED CENSUS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ABU-LUGHOD · MCCARTHY — OPPOSITE CONCLUSIONS', cw / 2, chh * .88, { size: 2.3, align: 'center', fill: TERRA, a });
  chip('THE RECORD', fs(3), fs(4.5), { size: 3, a });
}
function sBritain(P) {
  const a = win(P, at('britain', 0), at('britain', .25), at('israel', 0), at('israel', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvCard(cw * .12, chh * .36, cw * .34, chh * .32, a);
  bvCard(cw * .54, chh * .36, cw * .34, chh * .32, a);
  text('HOURANI', cw * .29, chh * .46, { size: 2.6, align: 'center', fill: TERRA, a });
  text('THE OBSERVER', cw * .29, chh * .55, { size: 2.2, align: 'center', fill: '#3a3a32', a });
  text('THE GILMOURS', cw * .71, chh * .46, { size: 2.6, align: 'center', fill: TERRA, a });
  text('8,000 WORDS', cw * .71, chh * .55, { size: 2.2, align: 'center', fill: '#3a3a32', a });
  text('LUDICROUS AND WORTHLESS', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: RED, a });
  text('THE VERDICT REVERSED', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  chip('BRITAIN, 1985', fs(3), fs(4.5), { size: 3, a });
}
function sIsrael(P) {
  const a = win(P, at('israel', 0), at('israel', .25), at('folders', 0), at('folders', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvCard(cw * .2, chh * .34, cw * .6, chh * .36, a);
  text('DAVAR', cw / 2, chh * .46, { size: 3.4, align: 'center', fill: TERRA, a });
  text('RECYCLED HASBARA', cw / 2, chh * .57, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('1950s · 1960s', cw / 2, chh * .65, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('CONTEMPT AT HOME', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('KEPT OUT OF THE PUBLIC EYE', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('ISRAEL, 1985', fs(3), fs(4.5), { size: 3, a });
}
function sFolders(P) {
  const a = win(P, at('folders', 0), at('folders', .25), at('silence', 0), at('silence', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const labels = ['HATRED', 'MYTHS', 'REFUGEES'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('folders', .15 + i * .15), at('folders', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.14 + i * .26);
    bvBox(x, chh * .42, cw * .22, chh * .3 * t, '#d9c9a3', a * t);
    text(labels[i], x + cw * .11, chh * .56, { size: 2.2, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('FILE CARDS PASTED INTO CHAPTERS', cw / 2, chh * .22, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('NO ENGAGEMENT WITH ARAB SOURCES', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE METHOD', fs(3), fs(4.5), { size: 3, a });
}
function sSilence(P) {
  const a = win(P, at('silence', 0), at('silence', .25), at('unicorn', 0), at('unicorn', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  bvFigure(cw * .5, chh * .68, fs(3), PALE, a);
  text('?', cw * .56, chh * .4, { size: 6, align: 'center', fill: '#e8b34b', a });
  text('WHY DID NO ONE DEMAND A REPLY?', cw / 2, chh * .22, { size: 2.7, align: 'center', fill: PALE, a });
  text('BELOW ISRAEL IN NORMS OF TRUTH', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE SILENCE', fs(3), fs(4.5), { size: 3, a });
}
function sUnicorn(P) {
  const a = ramp(P, at('unicorn', 0), at('unicorn', .3)); if (a <= 0) return;
  bvBg('#f7ecd2', '#e9d9bd');
  for (let i = 0; i < 7; i++) bvFigure(cw * (.18 + i * .11), chh * .72, fs(1.9), OLIVE, a);
  text('FOUR MILLION PEOPLE', cw / 2, chh * .3, { size: 3.2, align: 'center', fill: '#3a3a32', a });
  text('AN INVENTED IDENTITY — FOR DECADES?', cw / 2, chh * .44, { size: 2.6, align: 'center', fill: TERRA, a });
  text('THREATENED WITH DEATH BEFORE BIRTH', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#3a3a32', a });
}

scrollStory(P => {
  sJacket(P); sPraise(P); sThesis(P); sSympathy(P); sMentors(P); sExceptions(P);
  sCensus(P); sBritain(P); sIsrael(P); sFolders(P); sSilence(P); sUnicorn(P);
  paperTop(.6);
});
