/* story.js — Defying Gravity, Chapter 45 "We've Lost Morgan": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function mountains(y, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.beginPath();
  ctx.moveTo(0, y); ctx.lineTo(cw * .18, y - chh * .22); ctx.lineTo(cw * .34, y);
  ctx.lineTo(cw * .52, y - chh * .16); ctx.lineTo(cw * .68, y); ctx.lineTo(cw * .84, y - chh * .2); ctx.lineTo(cw, y);
  ctx.lineTo(cw, chh); ctx.lineTo(0, chh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function scrap(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .8; ctx.fillStyle = '#22303c';
  ctx.fillRect(x + w * .15, y + h * .25, w * .7, Math.max(1.5, h * .08));
  ctx.fillRect(x + w * .15, y + h * .5, w * .55, Math.max(1.5, h * .08)); ctx.globalAlpha = 1;
}
function phone(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .5, y - s, s, s * 1.8);
  ctx.fillStyle = DEEP; ctx.fillRect(x - s * .35, y - s * .75, s * .7, s * .9); ctx.globalAlpha = 1;
  dot(x, y + s * .5, s * .12, PALE, a);
}
function heart(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x, y + s * .9);
  ctx.bezierCurveTo(x - s * 1.4, y - s * .1, x - s * .6, y - s * 1.1, x, y - s * .35);
  ctx.bezierCurveTo(x + s * .6, y - s * 1.1, x + s * 1.4, y - s * .1, x, y + s * .9);
  ctx.fill(); ctx.globalAlpha = 1;
}
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 40; i++) dot(r() * cw, r() * chh * .5, fs(.18), PALE, a * .6);
}

function sDesert(P) {
  const a = win(P, at('desert', 0), at('desert', .25), at('foreboding', 0), at('foreboding', .25)); if (a <= 0) return;
  bg('#2a2416', DEEP); stars(a, 4);
  mountains(chh * .8, a);
  dot(cw * .78, chh * .2, fs(3.4), AMBER, a * .8);
  for (let i = 0; i < 3; i++) figure(cw * (.36 + i * .14), chh * .92, fs(2.2), PALE, a);
  text('1987', cw * .2, chh * .2, { size: 4, align: 'center', fill: AMBER, a });
  text('CATALINA → THE DESERT', cw * .5, chh * .34, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('SOMETHING NEW', fs(3), fs(4.5), { size: 3, a });
}
function sForeboding(P) {
  const a = win(P, at('foreboding', 0), at('foreboding', .25), at('lock', 0), at('lock', .25)); if (a <= 0) return;
  bg('#141020', DEEP); stars(a, 7);
  const pulse = .5 + .5 * Math.sin(ramp(P, at('foreboding', .1), at('foreboding', .9)) * 6.28);
  ring(cw * .5, chh * .42, fs(4 + pulse), RED, 2.5, a * (.4 + .4 * pulse));
  ring(cw * .5, chh * .42, fs(7 + pulse * 1.5), RED, 2, a * .3 * pulse);
  figure(cw * .5, chh * .88, fs(3), '#e8b7c8', a);
  text('SOMETHING IS WRONG IN THE UNIVERSE', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('THE CHILLING EMOTION', fs(3), fs(4.5), { size: 3, a });
}
function sLock(P) {
  const a = win(P, at('lock', 0), at('lock', .25), at('number', 0), at('number', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  const drop = ramp(P, at('lock', .25), at('lock', .85));
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('lock', .2 + i * .12), at('lock', .3 + i * .12));
    const x = cw * (.3 + i * .13), y = chh * .42 + (1 - t) * chh * .08;
    ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(x, y, cw * .08, chh * .1); ctx.globalAlpha = 1;
    dot(x + cw * .04, y + chh * .05, fs(.7), DEEP, a);
  }
  text('“MORGAN…”', cw / 2, chh * .2, { size: 3.8, align: 'center', fill: GLOW, a });
  text('THE TUMBLERS SLIDE INTO PLACE', cw / 2, chh * .72, { size: 2.8, align: 'center', fill: '#e8e2d0', a: a * (.3 + .7 * drop) });
  chip('A TERRIBLE FINALITY', fs(3), fs(4.5), { size: 3, a });
}
function sNumber(P) {
  const a = win(P, at('number', 0), at('number', .25), at('maryanne', 0), at('maryanne', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  const rise = ramp(P, at('number', .2), at('number', .7));
  scrap(cw * .34, chh * (.55 - .2 * rise), cw * .32, chh * .2, a);
  text('“IF YOU EVER NEED ME,', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('CALL JUAN”', cw / 2, chh * .26, { size: 3, align: 'center', fill: AMBER, a });
  text('DEEP IN HER WALLET', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: GREY, a });
  chip('THE ONLY LIFELINE', fs(3), fs(4.5), { size: 3, a });
}
function sMaryanne(P) {
  const a = win(P, at('maryanne', 0), at('maryanne', .25), at('jim', 0), at('jim', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  phone(cw * .3, chh * .5, fs(4), GLOW, a);
  phone(cw * .7, chh * .5, fs(4), '#e8b7c8', a);
  const wave = ramp(P, at('maryanne', .2), at('maryanne', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .38, chh * .5); ctx.lineTo(cw * (.38 + .24 * wave), chh * .5); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('“HE’S FINE”', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('LUNCH IN VENICE LAST WEEK', cw / 2, chh * .8, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE NERVOUS CALL', fs(3), fs(4.5), { size: 3, a });
}
function sJim(P) {
  const a = win(P, at('jim', 0), at('jim', .25), at('message', 0), at('message', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .3, chh * .55, cw * .4, chh * .08); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .52, fs(1.8), GREY, a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .18); ctx.lineTo(cw * .5, chh * .34); ctx.moveTo(cw * .44, chh * .26); ctx.lineTo(cw * .56, chh * .26); ctx.stroke(); ctx.globalAlpha = 1;
  const fade = 1 - ramp(P, at('jim', .3), at('jim', .9));
  text('THE HOSPITAL VISIT', cw / 2, chh * .45, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('A QUIET RIDE HOME', cw / 2, chh * .78, { size: 2.8, align: 'center', fill: GREY, a: a * (.3 + .7 * fade) });
  chip('LOSING A FRIEND', fs(3), fs(4.5), { size: 3, a });
}
function sMessage(P) {
  const a = win(P, at('message', 0), at('message', .25), at('accident', 0), at('accident', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  figure(cw * .3, chh * .85, fs(2.6), '#e8b7c8', a);
  figure(cw * .7, chh * .85, fs(2.6), PALE, a);
  const beat = 1 - ramp(P, at('message', .4), at('message', .8));
  heart(cw * .5, chh * .45, fs(3.4) * (1 + .2 * beat), RED, a * (.35 + .65 * beat));
  text('“WE’VE LOST MORGAN”', cw / 2, chh * .16, { size: 3.4, align: 'center', fill: '#e8a7a7', a });
  text('MY HEART JUST STOPPED', cw / 2, chh * .72, { size: 2.8, align: 'center', fill: GREY, a });
  chip('THE MESSAGE', fs(3), fs(4.5), { size: 3, a });
}
function sAccident(P) {
  const a = win(P, at('accident', 0), at('accident', .25), at('light', 0), at('light', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(0, chh * .62, cw, chh * .1); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = PALE; ctx.fillRect(0, chh * .62, cw, chh * .02); ctx.globalAlpha = 1;
  const slide = ramp(P, at('accident', .2), at('accident', .8));
  // jack-knifed truck
  ctx.globalAlpha = a; ctx.fillStyle = GREY;
  ctx.fillRect(cw * .18, chh * .48, cw * .2, chh * .1);
  ctx.save(); ctx.translate(cw * .4, chh * .53); ctx.rotate(.5); ctx.fillRect(0, -chh * .05, cw * .16, chh * .1); ctx.restore(); ctx.globalAlpha = 1;
  // motorcycle off the road
  const mx = cw * (.55 + .2 * slide), my = chh * (.58 + .1 * slide);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(mx - fs(2.4), my); ctx.lineTo(mx + fs(2.4), my); ctx.stroke(); ctx.globalAlpha = 1;
  ring(mx - fs(2.4), my, fs(1), AMBER, 2, a); ring(mx + fs(2.4), my, fs(1), AMBER, 2, a);
  text('AN ICY ROAD IN TENNESSEE', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('INTERNAL INJURIES', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE ACCIDENT', fs(3), fs(4.5), { size: 3, a });
}
function sLight(P) {
  const a = win(P, at('light', 0), at('light', .25), at('paper', 0), at('paper', .25)); if (a <= 0) return;
  bg(DEEP, '#05070d');
  const glow = .4 + .6 * ramp(P, at('light', .2), at('light', .7));
  dot(cw * .82, chh * .18, fs(2.2), AMBER, a * glow);
  ring(cw * .82, chh * .18, fs(3.6), AMBER, 2, a * .5 * glow);
  text('“KEEP A LIGHT IN THE', cw * .42, chh * .42, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('CORNER OF YOUR SOUL”', cw * .42, chh * .52, { size: 3, align: 'center', fill: '#e8e2d0', a });
  figure(cw * .3, chh * .88, fs(2.4), '#e8b7c8', a);
  chip('MORGAN’S LAST MESSAGE', fs(3), fs(4.5), { size: 3, a });
}
function sPaper(P) {
  const a = win(P, at('paper', 0), at('paper', .25), at('gone', 0), at('gone', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  const crumple = ramp(P, at('paper', .3), at('paper', .8));
  scrap(cw * .36, chh * .36, cw * .28 * (1 - .35 * crumple), chh * .2 * (1 - .25 * crumple), a);
  text('“JUST HOLD THIS IN YOUR HAND”', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('“…YOU WILL HEAR ME SAYING I LOVE YOU”', cw / 2, chh * .72, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('THE CRUMPLED SCRAP', fs(3), fs(4.5), { size: 3, a });
}
function sGone(P) {
  const a = ramp(P, at('gone', 0), at('gone', .3)); if (a <= 0) return;
  bg(DEEP, '#05070d'); stars(a, 11);
  const fade = 1 - ramp(P, at('gone', .3), at('gone', .9));
  figure(cw * .5, chh * .7, fs(3), GLOW, a * (.2 + .8 * fade));
  text('“I CAN’T BELIEVE HE’S GONE”', cw / 2, chh * .28, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
}

scrollStory(P => {
  sDesert(P); sForeboding(P); sLock(P); sNumber(P); sMaryanne(P); sJim(P);
  sMessage(P); sAccident(P); sLight(P); sPaper(P); sGone(P);
  paperTop(.6);
});
