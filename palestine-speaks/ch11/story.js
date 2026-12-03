/* story.js — Palestine Speaks, Fadi Shihab: one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141a22', OLIVE = '#6b7c4a', TERRA = '#b5502e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function psBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function psFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function psBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function psArrow(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath(); ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - Math.cos(ang - .5) * fs(1.6), y2 - Math.sin(ang - .5) * fs(1.6));
  ctx.lineTo(x2 - Math.cos(ang + .5) * fs(1.6), y2 - Math.sin(ang + .5) * fs(1.6));
  ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1;
}
function psHouse(x, y, w, h, wall, a) {
  psBox(x, y, w, h, wall, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .4); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1;
}
function psTree(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = '#5a4a38'; ctx.lineWidth = Math.max(2, s * .18); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * 1.2); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x - s * .4, y - s * 1.5, s * .55, OLIVE, a);
  dot(x + s * .4, y - s * 1.5, s * .55, OLIVE, a);
  dot(x, y - s * 1.9, s * .6, OLIVE, a);
}
function psRoad(y, a) {
  psBox(0, y, cw, chh * .1, '#3a4656', a);
  ctx.globalAlpha = a; ctx.strokeStyle = SAND; ctx.lineWidth = 2; ctx.setLineDash([10, 8]); ctx.beginPath();
  ctx.moveTo(0, y + chh * .05); ctx.lineTo(cw, y + chh * .05); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
}

function sStateless(P) {
  const a = win(P, at('stateless', 0), at('stateless', .25), at('kuwait', 0), at('kuwait', .25)); if (a <= 0) return;
  psBg('#2a3644', DEEP);
  const places = ['SYRIA', 'SAUDI ARABIA', 'KUWAIT', 'EGYPT'];
  for (let i = 0; i < places.length; i++) {
    const t = ramp(P, at('stateless', .15 + i * .14), at('stateless', .35 + i * .14)); if (t <= 0) continue;
    const x = cw * (.16 + i * .22), y = chh * .55;
    psBox(x - cw * .08, y - chh * .07, cw * .16, chh * .14, '#22303f', a * t);
    text(places[i], x, y + fs(1.2), { size: 2.1, align: 'center', fill: PALE, a: a * t });
    if (i < 3) psArrow(x + cw * .09, y, x + cw * .13, y, SAND, a * t, 2);
  }
  psBox(cw * .4, chh * .3, cw * .2, chh * .12, SAND, a * .9);
  text('NO ID CARD', cw * .5, chh * .38, { size: 2.6, align: 'center', fill: RED, a });
  text('1967 CENSUS', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  chip('WE WERE STATELESS', fs(3), fs(4.5), { size: 3, a });
}
function sKuwait(P) {
  const a = win(P, at('kuwait', 0), at('kuwait', .25), at('hostility', 0), at('hostility', .25)); if (a <= 0) return;
  psBg(DEEP, '#0d1218');
  for (let i = 0; i < 4; i++) psBox(cw * (.14 + i * .19), chh * .45, cw * .14, chh * .35, '#22303f', a);
  const sky = ramp(P, at('kuwait', .25), at('kuwait', .9));
  for (let i = 0; i < 6; i++) dot(cw * (.15 + i * .14), chh * (.22 + (i % 2) * .06), fs(1), SAND, a * sky * .8);
  psArrow(cw * .8, chh * .18, cw * .55, chh * .32, TERRA, a * sky, 2.5);
  psFigure(cw * .3, chh * .44, fs(1.8), PALE, a);
  text('BORN IN KUWAIT CITY · 1979', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('WATCHING FROM THE ROOF', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: SAND, a });
  chip('A FATHER MISSING THREE WEEKS', fs(3), fs(4.5), { size: 3, a });
}
function sHostility(P) {
  const a = win(P, at('hostility', 0), at('hostility', .25), at('knoxville', 0), at('knoxville', .25)); if (a <= 0) return;
  psBg('#232d38', DEEP);
  psBox(cw * .3, chh * .32, cw * .4, chh * .36, SAND, a);
  const stamp = ramp(P, at('hostility', .35), at('hostility', .75));
  text('VISA', cw * .5, chh * .46, { size: 3.4, align: 'center', fill: '#5a4a38', a });
  text('NOT RENEWED', cw * .5, chh * .56, { size: 3, align: 'center', fill: RED, a: a * stamp });
  text('FIFTEEN YEARS, THEN NOTHING', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('TREATED AS TRAITORS', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('AFTER THE GULF WAR', fs(3), fs(4.5), { size: 3, a });
}
function sKnoxville(P) {
  const a = win(P, at('knoxville', 0), at('knoxville', .25), at('language', 0), at('language', .25)); if (a <= 0) return;
  psBg('#2a3644', DEEP);
  psBox(0, chh * .78, cw, chh * .22, OLIVE, a * .5);
  psHouse(cw * .3, chh * .5, cw * .34, chh * .28, SAND, a);
  psBox(cw * .44, chh * .62, cw * .07, chh * .16, TERRA, a);
  const cash = ramp(P, at('knoxville', .3), at('knoxville', .9));
  psFigure(cw * .74, chh * .76, fs(2.4), PALE, a);
  dot(cw * .74, chh * .6, fs(1.2), SAND, a * cash);
  text('11 JULY 1992 · KNOXVILLE', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('$50,000 CASH · NO MORTGAGE', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: SAND, a });
  chip('A MATH TEACHER AT WENDY’S', fs(3), fs(4.5), { size: 3, a });
}
function sLanguage(P) {
  const a = win(P, at('language', 0), at('language', .25), at('friends', 0), at('friends', .25)); if (a <= 0) return;
  psBg('#232d38', DEEP);
  psBox(cw * .18, chh * .3, cw * .64, chh * .38, '#22303f', a);
  const grow = ramp(P, at('language', .2), at('language', .9));
  text('2 + 2 = 4', cw * .5, chh * .48, { size: 4.2, align: 'center', fill: PALE, a });
  text('VERY GOOD IN MATH', cw * .5, chh * (.48 + .12 * grow), { size: 2.7, align: 'center', fill: SAND, a: a * grow });
  psFigure(cw * .3, chh * .8, fs(2.2), PALE, a);
  psFigure(cw * .7, chh * .8, fs(2.4), SKYBLUE, a);
  text('MATH IS A UNIVERSAL LANGUAGE', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('SIX MONTHS TO FIT IN', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: OLIVE, a });
  chip('HELD BACK A YEAR', fs(3), fs(4.5), { size: 3, a });
}
function sFriends(P) {
  const a = win(P, at('friends', 0), at('friends', .25), at('university', 0), at('university', .25)); if (a <= 0) return;
  psBg('#2a3644', DEEP);
  const cols = [PALE, SKYBLUE, TERRA, OLIVE, SAND];
  const names = ['PALESTINE', 'IRAN', 'RUSSIA', 'ROMANIA', 'AMERICA'];
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('friends', .15 + i * .12), at('friends', .35 + i * .12)); if (t <= 0) continue;
    const x = cw * (.14 + i * .18);
    psFigure(x, chh * .68, fs(2.3), cols[i], a * t);
    text(names[i], x, chh * .8, { size: 2, align: 'center', fill: cols[i], a: a * t });
  }
  psRoad(chh * .7, a * .5);
  text('JUST OFF THE BOAT', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('TWO CULTURES, ONE ADVANTAGE', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: SAND, a });
  chip('IMMIGRANT FRIENDS', fs(3), fs(4.5), { size: 3, a });
}
function sUniversity(P) {
  const a = win(P, at('university', 0), at('university', .25), at('citizenship', 0), at('citizenship', .25)); if (a <= 0) return;
  psBg('#232d38', DEEP);
  psBox(cw * .24, chh * .3, cw * .52, chh * .4, '#22303f', a);
  psBox(cw * .3, chh * .36, cw * .4, chh * .22, SKYBLUE, a * .7);
  const grad = ramp(P, at('university', .3), at('university', .9));
  psFigure(cw * .5, chh * .82, fs(2.4), PALE, a);
  ctx.globalAlpha = a * grad; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .62, chh * .62); ctx.lineTo(cw * .88, chh * .62); ctx.stroke(); ctx.globalAlpha = 1;
  text('UNIVERSITY OF TENNESSEE', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('A RED LINE I WOULD NOT CROSS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: RED, a });
  chip('GRADUATED 12 MAY 2001', fs(3), fs(4.5), { size: 3, a });
}
function sCitizenship(P) {
  const a = win(P, at('citizenship', 0), at('citizenship', .25), at('gaza', 0), at('gaza', .25)); if (a <= 0) return;
  psBg('#2a3644', DEEP);
  psBox(cw * .32, chh * .3, cw * .36, chh * .44, '#22303f', a);
  ring(cw * .5, chh * .48, fs(4.5), SAND, 2.5, a);
  dot(cw * .5, chh * .48, fs(1.6), SAND, a);
  const fly = ramp(P, at('citizenship', .3), at('citizenship', .9));
  psArrow(cw * .2, chh * .82, cw * (.2 + .6 * fly), chh * .82, SKYBLUE, a * fly, 3);
  text('U.S. PASSPORT', cw * .5, chh * .66, { size: 2.8, align: 'center', fill: SAND, a });
  text('A CITIZEN AT TWENTY-THREE', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('IBM · 2001', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: SAND, a });
  chip('THE FREEDOM TO TRAVEL', fs(3), fs(4.5), { size: 3, a });
}
function sGaza(P) {
  const a = win(P, at('gaza', 0), at('gaza', .25), at('married', 0), at('married', .25)); if (a <= 0) return;
  psBg('#2a3644', DEEP);
  psBox(0, chh * .7, cw, chh * .3, SAND, a * .55);
  ctx.globalAlpha = a; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) ctx.lineTo(x, chh * .68 + Math.sin(x * .05 + P * 6) * fs(.7));
  ctx.stroke(); ctx.globalAlpha = 1;
  psFigure(cw * .42, chh * .78, fs(2.4), PALE, a);
  psFigure(cw * .58, chh * .78, fs(2.4), TERRA, a);
  const meet = ramp(P, at('gaza', .3), at('gaza', .9));
  dot(cw * .5, chh * .62, fs(1.2), TERRA, a * meet);
  text('SIX WEEKS IN GAZA · 2004', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('A SWEETNESS INSIDE', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: SAND, a });
  chip('MEETING HOUDA', fs(3), fs(4.5), { size: 3, a });
}
function sMarried(P) {
  const a = win(P, at('married', 0), at('married', .25), at('mother', 0), at('mother', .25)); if (a <= 0) return;
  psBg('#232d38', DEEP);
  psBox(0, chh * .78, cw, chh * .22, OLIVE, a * .5);
  psHouse(cw * .32, chh * .48, cw * .36, chh * .3, SAND, a);
  psFigure(cw * .44, chh * .76, fs(2.3), PALE, a);
  psFigure(cw * .56, chh * .76, fs(2.3), TERRA, a);
  const kids = ramp(P, at('married', .3), at('married', .9));
  for (let i = 0; i < 3; i++) psFigure(cw * (.38 + i * .12), chh * .84, fs(1.4), SAND, a * kids);
  text('MARRIED IN KNOXVILLE · 2005', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('AZHAR · IYAD · NADA', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: SAND, a });
  chip('A FATHER GONE · EREZ CLOSED', fs(3), fs(4.5), { size: 3, a });
}
function sMother(P) {
  const a = win(P, at('mother', 0), at('mother', .25), at('return', 0), at('return', .25)); if (a <= 0) return;
  psBg('#2a3644', DEEP);
  psBox(0, chh * .74, cw, chh * .26, SAND, a * .4);
  psHouse(cw * .34, chh * .44, cw * .32, chh * .3, PALE, a);
  psTree(cw * .78, chh * .74, fs(3.2), a);
  const alone = ramp(P, at('mother', .3), at('mother', .9));
  psFigure(cw * .5, chh * .72, fs(2.4), TERRA, a);
  ring(cw * .5, chh * .56, fs(2 + alone * 1.5), SAND, 1.5, a * alone * .8);
  text('ALONE AT SEVENTY-TWO · 2010', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('UNDER YOUR MOTHER’S FEET', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: SAND, a });
  chip('THE DECISION TO RETURN', fs(3), fs(4.5), { size: 3, a });
}
function sReturn(P) {
  const a = win(P, at('return', 0), at('return', .25), at('garden', 0), at('garden', .25)); if (a <= 0) return;
  psBg(DEEP, '#0d1218');
  for (let i = 0; i < 3; i++) psBox(cw * (.16 + i * .24), chh * .4, cw * .18, chh * .4, '#22303f', a);
  const shake = ramp(P, at('return', .35), at('return', .85));
  for (let i = 0; i < 4; i++) dot(cw * (.2 + i * .2), chh * (.24 + (i % 2) * .05), fs(1.4), TERRA, a * shake);
  psFigure(cw * .5, chh * .78, fs(1.7), SAND, a);
  psArrow(cw * .44, chh * .78, cw * .56, chh * .78, SAND, a * shake, 2);
  text('APRIL 2012 · ZEITOUN', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('EIGHT DAYS OF BOMBING', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: RED, a });
  chip('BOMBINGS ARE NORMAL HERE', fs(3), fs(4.5), { size: 3, a });
}
function sGarden(P) {
  const a = win(P, at('garden', 0), at('garden', .25), at('evacuation', 0), at('evacuation', .25)); if (a <= 0) return;
  psBg('#2a3644', DEEP);
  psBox(0, chh * .72, cw, chh * .28, OLIVE, a * .45);
  psTree(cw * .3, chh * .74, fs(4.2), a);
  psTree(cw * .62, chh * .74, fs(4.8), a);
  psTree(cw * .82, chh * .74, fs(3.4), a);
  const breeze = ramp(P, at('garden', .3), at('garden', .9));
  psFigure(cw * .46, chh * .72, fs(2.5), PALE, a);
  dot(cw * .46, chh * .52, fs(1.1), SAND, a * breeze);
  text('GREY HAIR IN A YEAR', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('I FEEL MY DAD’S PRESENCE', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: SAND, a });
  chip('UNDER THE OLIVE TREES', fs(3), fs(4.5), { size: 3, a });
}
function sEvacuation(P) {
  const a = ramp(P, at('evacuation', 0), at('evacuation', .3)); if (a <= 0) return;
  psBg(DEEP, '#0d1218');
  psRoad(chh * .62, a);
  const drive = ramp(P, at('evacuation', .25), at('evacuation', .9));
  const carx = cw * (.15 + .55 * drive);
  psBox(carx, chh * .55, cw * .18, chh * .07, TERRA, a);
  psBox(carx + cw * .04, chh * .5, cw * .1, chh * .05, TERRA, a);
  dot(carx + cw * .03, chh * .63, fs(1.1), DEEP, a); dot(carx + cw * .15, chh * .63, fs(1.1), DEEP, a);
  psArrow(carx + cw * .18, chh * .58, carx + cw * .3, chh * .58, SAND, a * drive, 2);
  for (let i = 0; i < 3; i++) dot(cw * (.2 + i * .3), chh * .3, fs(1.3), RED, a * drive * .8);
  text('JULY 2014 · 2 A.M.', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('THANK GOD MY FAMILY LEFT', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: SAND, a });
  chip('HE STAYED BEHIND', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sStateless(P); sKuwait(P); sHostility(P); sKnoxville(P); sLanguage(P); sFriends(P);
  sUniversity(P); sCitizenship(P); sGaza(P); sMarried(P); sMother(P); sReturn(P);
  sGarden(P); sEvacuation(P);
  paperTop(.6);
});
