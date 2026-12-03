/* story.js — Palestine Speaks, Wafa Al-Udaini: one scene per step, drawn from P alone. */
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
function psLamp(x, y, s, a) {
  psBox(x - s * .5, y - s * .3, s, s * 1.2, '#3a4656', a);
  dot(x, y + s * .3, s * .32, SAND, a);
  ring(x, y + s * .3, s * .7, SAND, 1.2, a * .6);
}

function sOffice(P) {
  const a = win(P, at('office', 0), at('office', .25), at('childhood', 0), at('childhood', .25)); if (a <= 0) return;
  psBg('#2a3644', DEEP);
  psBox(cw * .2, chh * .3, cw * .6, chh * .42, '#22303f', a);
  psBox(cw * .26, chh * .36, cw * .48, chh * .3, SKYBLUE, a * .55);
  const send = ramp(P, at('office', .3), at('office', .9));
  psFigure(cw * .5, chh * .6, fs(2.4), PALE, a);
  psArrow(cw * .5, chh * .34, cw * (.5 + .3 * send), chh * (.34 - .08 * send), SAND, a * send, 2.5);
  dot(cw * .84, chh * .24, fs(1.4), OLIVE, a * send);
  text('GAZA CITY OFFICE', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('ORDINARY GAZANS, ON CAMERA', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: SAND, a });
  chip('WAFA AL-UDAINI · NGO WORKER, 26', fs(3), fs(4.5), { size: 3, a });
}
function sChildhood(P) {
  const a = win(P, at('childhood', 0), at('childhood', .25), at('intifada', 0), at('intifada', .25)); if (a <= 0) return;
  psBg('#232d38', DEEP);
  psBox(0, chh * .76, cw, chh * .24, STONE, a * .7);
  psHouse(cw * .36, chh * .44, cw * .28, chh * .32, SAND, a);
  const taken = ramp(P, at('childhood', .3), at('childhood', .9));
  psFigure(cw * .2, chh * .74, fs(2.3), '#3a4656', a);
  psFigure(cw * (.62 + .12 * taken), chh * .74, fs(2), PALE, a);
  psFigure(cw * (.7 + .12 * taken), chh * .74, fs(1.7), SAND, a);
  text('DEIR AL-BALAH', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('BROTHERS TAKEN · 17 AND 13', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: RED, a });
  chip('SOLDIERS IN THE STREETS', fs(3), fs(4.5), { size: 3, a });
}
function sIntifada(P) {
  const a = win(P, at('intifada', 0), at('intifada', .25), at('blockade', 0), at('blockade', .25)); if (a <= 0) return;
  psBg('#2a3644', DEEP);
  psBox(0, chh * .74, cw, chh * .26, STONE, a * .6);
  const march = ramp(P, at('intifada', .2), at('intifada', .9));
  for (let i = 0; i < 5; i++) psFigure(cw * (.14 + i * .1 + march * .2), chh * .72, fs(1.8), i % 2 ? SAND : PALE, a);
  psFigure(cw * .84, chh * .72, fs(2), TERRA, a);
  psBox(cw * .8, chh * .52, cw * .08, chh * .05, PALE, a);
  text('SECOND INTIFADA', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('SHE STAYED IN SCHOOL', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: OLIVE, a });
  chip('2005 · THE SOLDIERS LEFT', fs(3), fs(4.5), { size: 3, a });
}
function sBlockade(P) {
  const a = win(P, at('blockade', 0), at('blockade', .25), at('smoke', 0), at('smoke', .25)); if (a <= 0) return;
  psBg('#232d38', DEEP);
  psBox(cw * .24, chh * .34, cw * .52, chh * .34, '#22303f', a);
  const dark = ramp(P, at('blockade', .35), at('blockade', .85));
  for (let i = 0; i < 4; i++) psBox(cw * (.3 + i * .11), chh * .4, cw * .07, chh * .08, SAND, a * (1 - dark));
  psLamp(cw * .5, chh * .62, fs(2.2), a * dark);
  text('AL-AQSA UNIVERSITY · 2006', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('THEN THE BLACKOUTS', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: TERRA, a });
  chip('THE BLOCKADE BEGINS · 2007', fs(3), fs(4.5), { size: 3, a });
}
function sSmoke(P) {
  const a = win(P, at('smoke', 0), at('smoke', .25), at('student', 0), at('student', .25)); if (a <= 0) return;
  psBg(DEEP, '#0d1218');
  psBox(0, chh * .74, cw, chh * .26, '#22303f', a);
  psHouse(cw * .16, chh * .46, cw * .24, chh * .28, SAND, a);
  psBox(cw * .56, chh * .42, cw * .18, chh * .32, PALE, a);
  dot(cw * .65, chh * .4, fs(2.2), PALE, a);
  const smk = ramp(P, at('smoke', .25), at('smoke', .9));
  for (let i = 0; i < 7; i++) dot(cw * (.12 + i * .13), chh * (.3 - smk * .06), fs(1.6 + smk * 1.4), STONE, a * smk * .55);
  dot(cw * .82, chh * .22, fs(.9), RED, a * smk);
  text('27 DECEMBER 2008', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: PALE, a });
  text('EVERYWHERE I LOOKED, SMOKE', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: SAND, a });
  chip('THE MOSQUE BESIDE THE HOUSE', fs(3), fs(4.5), { size: 3, a });
}
function sStudent(P) {
  const a = win(P, at('student', 0), at('student', .25), at('power', 0), at('power', .25)); if (a <= 0) return;
  psBg('#2a3644', DEEP);
  psBox(0, chh * .76, cw, chh * .24, STONE, a * .6);
  psFigure(cw * .36, chh * .72, fs(2.4), TERRA, a);
  const fade = ramp(P, at('student', .3), at('student', .9));
  psFigure(cw * .62, chh * .74, fs(1.6), SAND, a * (1 - fade * .35));
  ring(cw * .62, chh * .6, fs(1.2 + fade * 1.2), STONE, 1.5, a * fade * .7);
  text('TEACHING BY 2012', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('SHE DID NOT REMEMBER ME', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: SAND, a });
  chip('A FIRST-GRADER, TRAUMATIZED', fs(3), fs(4.5), { size: 3, a });
}
function sPower(P) {
  const a = win(P, at('power', 0), at('power', .25), at('water', 0), at('water', .25)); if (a <= 0) return;
  psBg(DEEP, '#0d1218');
  const hours = 24, on = 7;
  for (let i = 0; i < hours; i++) {
    const t = ramp(P, at('power', .15 + i * .025), at('power', .3 + i * .025)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 12) * .068), y = chh * (.42 + Math.floor(i / 12) * .14);
    dot(x, y, fs(1.1), i < on ? SAND : '#3a4656', a * t);
  }
  psLamp(cw * .5, chh * .72, fs(2.4), a);
  text('SIX OR EIGHT HOURS A DAY', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('A NEW SCHEDULE EVERY WEEK', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: SAND, a });
  chip('NO GENERATOR · NO CANDLES', fs(3), fs(4.5), { size: 3, a });
}
function sWater(P) {
  const a = win(P, at('water', 0), at('water', .25), at('tunnels', 0), at('tunnels', .25)); if (a <= 0) return;
  psBg('#232d38', DEEP);
  psBox(cw * .22, chh * .42, cw * .24, chh * .3, SKYBLUE, a * .8);
  psBox(cw * .56, chh * .42, cw * .24, chh * .3, SAND, a);
  const salt = ramp(P, at('water', .3), at('water', .9));
  for (let i = 0; i < 5; i++) dot(cw * (.26 + i * .04), chh * .52, fs(.7), PALE, a * salt);
  text('SALT', cw * .34, chh * .38, { size: 2.8, align: 'center', fill: SKYBLUE, a });
  text('SWEET', cw * .68, chh * .38, { size: 2.8, align: 'center', fill: SAND, a });
  text('TWO WATERS', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('HAIR WASHED WELL ONLY FOR WEDDINGS', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: SAND, a });
  chip('NO GAS TO BAKE A CAKE', fs(3), fs(4.5), { size: 3, a });
}
function sTunnels(P) {
  const a = win(P, at('tunnels', 0), at('tunnels', .25), at('wedding', 0), at('wedding', .25)); if (a <= 0) return;
  psBg('#2a3644', DEEP);
  psBox(0, chh * .52, cw, chh * .48, '#5a4a38', a * .8);
  psBox(0, chh * .52, cw, fs(.6), OLIVE, a);
  const flow = ramp(P, at('tunnels', .2), at('tunnels', .9));
  for (let i = 0; i < 3; i++) {
    const y = chh * (.62 + i * .1);
    ctx.globalAlpha = a; ctx.strokeStyle = '#2b2118'; ctx.lineWidth = fs(2.2); ctx.beginPath();
    ctx.moveTo(cw * .08, y); ctx.lineTo(cw * .92, y); ctx.stroke(); ctx.globalAlpha = 1;
    dot(cw * (.12 + .76 * flow), y, fs(1), i === 0 ? TERRA : i === 1 ? SAND : SKYBLUE, a * flow);
  }
  text('EGYPT', cw * .14, chh * .44, { size: 2.6, align: 'center', fill: SAND, a });
  text('GAZA', cw * .86, chh * .44, { size: 2.6, align: 'center', fill: PALE, a });
  text('MORE THAN 1,200 TUNNELS', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  chip('FOOD · MEDICINE · CHOCOLATE', fs(3), fs(4.5), { size: 3, a });
}
function sWedding(P) {
  const a = win(P, at('wedding', 0), at('wedding', .25), at('poverty', 0), at('poverty', .25)); if (a <= 0) return;
  psBg('#2a3644', DEEP);
  psBox(0, chh * .78, cw, chh * .22, STONE, a * .6);
  const glow = ramp(P, at('wedding', .25), at('wedding', .9));
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .38); ctx.lineTo(cw * .62, chh * .72); ctx.lineTo(cw * .38, chh * .72); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .34, fs(1.5), SAND, a);
  ring(cw * .5, chh * .55, fs(4 + glow * 2), SAND, 1.5, a * glow * .7);
  text('24 MARCH 2014', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('A DRESS FROM UNDERGROUND', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: SAND, a });
  chip('FIFTY FEET UNDER THE GROUND', fs(3), fs(4.5), { size: 3, a });
}
function sPoverty(P) {
  const a = win(P, at('poverty', 0), at('poverty', .25), at('july', 0), at('july', .25)); if (a <= 0) return;
  psBg('#232d38', DEEP);
  const needs = ['ELECTRICITY', 'GAS', 'WATER', 'FOOD'];
  for (let i = 0; i < needs.length; i++) {
    const t = ramp(P, at('poverty', .15 + i * .14), at('poverty', .35 + i * .14)); if (t <= 0) continue;
    const y = chh * (.32 + i * .13);
    psBox(cw * .2, y, cw * .6, chh * .08, '#22303f', a * t);
    text(needs[i], cw * .5, y + chh * .055, { size: 2.6, align: 'center', fill: PALE, a: a * t });
  }
  const cost = ramp(P, at('poverty', .4), at('poverty', .9));
  text('PRICES RISE · WORK VANISHES', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: RED, a: a * cost });
  text('IF I COULD CHANGE ONE THING', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: SAND, a });
  chip('FIX THE POVERTY', fs(3), fs(4.5), { size: 3, a });
}
function sJuly(P) {
  const a = ramp(P, at('july', 0), at('july', .3)); if (a <= 0) return;
  psBg(DEEP, '#0d1218');
  psBox(0, chh * .74, cw, chh * .26, '#22303f', a);
  psHouse(cw * .2, chh * .46, cw * .26, chh * .28, SAND, a);
  psHouse(cw * .56, chh * .46, cw * .26, chh * .28, PALE, a);
  const hit = ramp(P, at('july', .3), at('july', .9));
  dot(cw * .33, chh * .5, fs(1 + hit * 1.8), TERRA, a * hit);
  dot(cw * .69, chh * .5, fs(1 + hit * 1.8), RED, a * hit);
  text('JULY 2014', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: PALE, a });
  text('WE’LL NEVER LEAVE OUR COUNTRY', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: SAND, a });
  chip('PRAY FOR US', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sOffice(P); sChildhood(P); sIntifada(P); sBlockade(P); sSmoke(P); sStudent(P);
  sPower(P); sWater(P); sTunnels(P); sWedding(P); sPoverty(P); sJuly(P);
  paperTop(.6);
});
