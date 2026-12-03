/* story.js — The Case for Sanctions Against Israel, ch24 "Looking for Eric, Melbourne Festival, and the Cultural Boycott" (Loach, O'Brien, Laverty): one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#121a12', OLIVE = '#6b7c4a', TERRA = '#4a6b3a', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function csBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function csFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function csBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function csHouse(x, y, w, h, col, a) {
  csBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function csHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}

function sPulled(P) {
  const a = win(P, at('pulled', 0), at('pulled', .25), at('moore', 0), at('moore', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const dark = ramp(P, at('pulled', .3), at('pulled', .8));
  csBox(cw * .2, chh * .3, cw * .6, chh * .4, PALE, a * (1 - dark * .85));
  text('LOOKING FOR ERIC', cw * .5, chh * .52, { size: 3, align: 'center', fill: '#3a3a32', a: a * (1 - dark) });
  csBox(cw * .12, chh * .76, cw * .76, chh * .06, STONE, a * .8);
  text('MELBOURNE FILM FESTIVAL', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('THE SCREEN GOES DARK', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE FILM IS PULLED', fs(3), fs(4.5), { size: 3, a });
}
function sMoore(P) {
  const a = win(P, at('moore', 0), at('moore', .25), at('three', 0), at('three', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csBox(cw * .18, chh * .34, cw * .64, chh * .24, '#ffffff', a);
  text('"PERSONAL POLITICS"', cw * .5, chh * .44, { size: 2.9, align: 'center', fill: RED, a });
  text('"BEYOND THE PALE"', cw * .5, chh * .54, { size: 2.9, align: 'center', fill: RED, a });
  csFigure(cw * .3, chh * .86, fs(2.2), TERRA, a); csFigure(cw * .5, chh * .86, fs(2.2), OLIVE, a); csFigure(cw * .7, chh * .86, fs(2.2), TERRA, a);
  text('THE DIRECTOR\'S VERSION', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ONCE AGAIN, MR. MOORE — NO', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('MISREPRESENTED', fs(3), fs(4.5), { size: 3, a });
}
function sThree(P) {
  const a = win(P, at('three', 0), at('three', .25), at('ramallah', 0), at('ramallah', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const labels = ['DIRECTOR', 'PRODUCER', 'WRITER'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('three', .15 + i * .15), at('three', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.26 + i * .24);
    csFigure(x, chh * .78, fs(2.6), i === 1 ? OLIVE : TERRA, a * t);
    text(labels[i], x, chh * .88, { size: 2.3, align: 'center', fill: '#3a3a32', a: a * t });
  }
  csLine(cw * .26, chh * .6, cw * .74, chh * .6, STONE, a * .6, 2);
  text('THREE FILMMAKERS, ONE DECISION', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('AFTER LONG DISCUSSION', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('NOT ONE PERSON\'S WHIM', fs(3), fs(4.5), { size: 3, a });
}
function sRamallah(P) {
  const a = win(P, at('ramallah', 0), at('ramallah', .25), at('law', 0), at('law', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csHill(cw * .3, chh * .84, cw * .6, chh * .14, STONE, a * .6);
  csHill(cw * .78, chh * .84, cw * .5, chh * .1, STONE, a * .45);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('ramallah', .15 + i * .1), at('ramallah', .32 + i * .1)); if (t <= 0) continue;
    csHouse(cw * (.14 + i * .16), chh * .66, cw * .11, chh * .13 * t, PALE, a * t);
  }
  csTree(cw * .88, chh * .82, fs(3.6), OLIVE, a);
  text('RAMALLAH · APRIL 2004', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('ACADEMIC + CULTURAL BOYCOTT LAUNCHED', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE CALL THEY ANSWERED', fs(3), fs(4.5), { size: 3, a });
}
function sLaw(P) {
  const a = win(P, at('law', 0), at('law', .25), at('subsidy', 0), at('subsidy', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  const wall = ramp(P, at('law', .2), at('law', .8));
  csBox(cw * .14, chh * (.72 - .3 * wall), cw * .72, chh * .3 * wall, '#4a5058', a);
  csBox(cw * .2, chh * .3, cw * .26, chh * .2, '#ffffff', a * .9);
  text('UN', cw * .33, chh * .43, { size: 3, align: 'center', fill: SKYBLUE, a });
  csLine(cw * .22, chh * .48, cw * .44, chh * .34, RED, a, 3);
  csBox(cw * .56, chh * .3, cw * .26, chh * .2, '#ffffff', a * .9);
  text('GENEVA', cw * .69, chh * .43, { size: 2.6, align: 'center', fill: SKYBLUE, a });
  csLine(cw * .58, chh * .48, cw * .8, chh * .34, RED, a, 3);
  text('SIXTY YEARS OF CONTEMPT', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('THE WALL RISES ANYWAY', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('LAW, FLOUTED', fs(3), fs(4.5), { size: 3, a });
}
function sSubsidy(P) {
  const a = win(P, at('subsidy', 0), at('subsidy', .25), at('tutu', 0), at('tutu', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('subsidy', .15 + i * .12), at('subsidy', .32 + i * .12)); if (t <= 0) continue;
    csHouse(cw * (.12 + i * .2), chh * .64, cw * .14, chh * .15 * t, PALE, a * t);
  }
  const flow = ramp(P, at('subsidy', .3), at('subsidy', .85));
  csLine(cw * .14, chh * .34, cw * (.14 + .6 * flow), chh * .34, '#e8b34b', a, 5);
  text('$3 BILLION A YEAR', cw * .5, chh * .28, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"GRAVE CONCERN" — AND COMPLAINTS', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('HOMES AND LAND, DAY BY DAY', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE WORLD COMPLAINS', fs(3), fs(4.5), { size: 3, a });
}
function sTutu(P) {
  const a = win(P, at('tutu', 0), at('tutu', .25), at('klein', 0), at('klein', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csFigure(cw * .5, chh * .8, fs(3), TERRA, a);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('tutu', .2 + i * .09), at('tutu', .36 + i * .09)); if (t <= 0) continue;
    csFigure(cw * (.18 + i * .13), chh * .88, fs(1.7), i % 2 ? OLIVE : TERRA, a * t);
  }
  dot(cw * .5, chh * .36, fs(2.6), '#e8b34b', a * .9);
  text('DIVESTMENT ENDED APARTHEID', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('CITIZENS FILL THE BREACH', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('DESMOND TUTU', fs(3), fs(4.5), { size: 3, a });
}
function sKlein(P) {
  const a = win(P, at('klein', 0), at('klein', .25), at('water', 0), at('water', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const items = ['TRANSFER', 'TIERED LAW', 'SEGREGATION'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('klein', .15 + i * .16), at('klein', .35 + i * .16)); if (t <= 0) continue;
    const y = chh * (.38 + i * .15);
    csBox(cw * .22, y, cw * .56, chh * .1, '#ffffff', a * t);
    text(items[i], cw * .5, y + chh * .07, { size: 2.6, align: 'center', fill: '#3a3a32', a: a * t });
    text('✓', cw * .82, y + chh * .07, { size: 3, align: 'center', fill: TERRA, a: a * t });
  }
  text('NOT THE SAME COUNTRY', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE SAME DEFINITION', cw / 2, chh * .92, { size: 2.9, align: 'center', fill: TERRA, a });
  chip('NAOMI KLEIN\'S TEST', fs(3), fs(4.5), { size: 3, a });
}
function sWater(P) {
  const a = win(P, at('water', 0), at('water', .25), at('check', 0), at('check', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const low = ramp(P, at('water', .2), at('water', .8));
  csBox(cw * .3, chh * .32, cw * .4, chh * .42, PALE, a * .25);
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * (.72 - .08 * low), cw * .16 * (1 - low * .5), chh * .05 * (1 - low * .5), 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  csFigure(cw * .5, chh * .9, fs(2), PALE, a);
  text('GAZA · WATER CHEMICALS REFUSED', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: PALE, a });
  text('COLLECTIVE PUNISHMENT', cw / 2, chh * .95, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('AT THE SHARP END', fs(3), fs(4.5), { size: 3, a });
}
function sCheck(P) {
  const a = ramp(P, at('check', 0), at('check', .3)); if (a <= 0) return;
  const rise = ramp(P, at('check', .2), at('check', .9));
  csBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.8 - .44 * rise), fs(4.5), '#e8b34b', a);
  csHill(cw * .25, chh * .9, cw * .6, chh * .12, STONE, a * .6);
  csHill(cw * .78, chh * .9, cw * .55, chh * .1, STONE, a * .45);
  csBox(cw * .34, chh * .52, cw * .32, chh * .2, '#ffffff', a * .95);
  text('WHO PAYS?', cw * .5, chh * .65, { size: 3, align: 'center', fill: TERRA, a });
  csFigure(cw * .3, chh * .9, fs(1.6), TERRA, a); csFigure(cw * .7, chh * .9, fs(1.6), OLIVE, a);
  text('CHECK BEFORE YOU ATTEND', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('A TINY CONTRIBUTION · TAKE HEART', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('TARGET THE STATE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPulled(P); sMoore(P); sThree(P); sRamallah(P); sLaw(P); sSubsidy(P);
  sTutu(P); sKlein(P); sWater(P); sCheck(P);
  paperTop(.6);
});
