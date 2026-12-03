/* story.js — Defying Gravity, Chapter 44 "Introduction to Part II: Black": one scene per step, drawn from P alone. */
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
function candle(x, y, s, lit, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x - s * .4, y, s * .8, s * 2.4); ctx.globalAlpha = 1;
  if (lit > 0) {
    dot(x, y - s * .7, s * .45, AMBER, a * lit);
    ring(x, y - s * .7, s * .8, AMBER, 2, a * .5 * lit);
  } else {
    ctx.globalAlpha = a * .7; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(x, y - s * .2); ctx.quadraticCurveTo(x + s * .4, y - s * 1, x - s * .2, y - s * 1.8); ctx.stroke(); ctx.globalAlpha = 1;
  }
}
function curtain(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#16233c';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#0d1526';
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * (.08 + i * .19), y, w * .07, h);
  ctx.globalAlpha = 1;
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function lamp(x, y, s, a, on) {
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = Math.max(2, s * .18); ctx.beginPath();
  ctx.arc(x, y, s, Math.PI, 0); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y, s * .3, AMBER, a * (.3 + .7 * on));
  if (on > .3) {
    ctx.globalAlpha = a * .18 * on; ctx.fillStyle = AMBER; ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x - s * 3.4, y + s * 6); ctx.lineTo(x + s * 3.4, y + s * 6); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
}
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 40; i++) dot(r() * cw, r() * chh * .5, fs(.18), PALE, a * .6);
}

function sCandle(P) {
  const a = win(P, at('candle', 0), at('candle', .25), at('demarcation', 0), at('demarcation', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 5);
  const lit = 1 - ramp(P, at('candle', .4), at('candle', .8));
  candle(cw * .5, chh * .42, fs(3), lit, a);
  text('“LIKE A CANDLE”', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('DEAR READER…', cw / 2, chh * .8, { size: 3, align: 'center', fill: GREY, a });
  chip('A POINT OF DEMARCATION', fs(3), fs(4.5), { size: 3, a });
}
function sDemarcation(P) {
  const a = win(P, at('demarcation', 0), at('demarcation', .25), at('blackworld', 0), at('blackworld', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  curtain(cw * .55, chh * .15, cw * .4, chh * .7, a);
  const walk = ramp(P, at('demarcation', .2), at('demarcation', .85));
  figure(cw * (.25 + .32 * walk), chh * .82, fs(3), PALE, a * (1 - .75 * walk));
  text('1942', cw * .25, chh * .3, { size: 4, align: 'center', fill: AMBER, a });
  text('HE SLIPPED OUT OF THE NAVY', cw * .32, chh * .45, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('BEHIND THE CURTAIN', fs(3), fs(4.5), { size: 3, a });
}
function sBlackworld(P) {
  const a = win(P, at('blackworld', 0), at('blackworld', .25), at('shades', 0), at('shades', .25)); if (a <= 0) return;
  bg(DEEP, '#05070d');
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('blackworld', .15 + i * .15), at('blackworld', .3 + i * .15)); if (t <= 0) continue;
    const x = cw * (.14 + i * .2), y = chh * .34;
    doc(x, y, cw * .15, chh * .3, a * t);
    ring(x + cw * .075, y + chh * .15, fs(3.2), RED, 3, a * t);
    text(['CLASSIFIED', 'SECRET', 'BLACK', '?'][i], x + cw * .075, y + chh * .15 + fs(.6), { size: 2, align: 'center', fill: RED, a: a * t });
  }
  text('BEYOND THE CLASSIFIERS', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('THE CAROLINE GROUP', cw / 2, chh * .78, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('MORE SECRET THAN SECRET', fs(3), fs(4.5), { size: 3, a });
}
function sShades(P) {
  const a = win(P, at('shades', 0), at('shades', .25), at('white', 0), at('white', .25)); if (a <= 0) return;
  bg('#0a0f1a', '#05070d');
  const cols = ['#2c3a54', '#1c2a44', '#121e33', '#0a1220', '#05070d'];
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('shades', .1 + i * .12), at('shades', .25 + i * .12)); if (t <= 0) continue;
    ctx.globalAlpha = a * t; ctx.fillStyle = cols[i];
    ctx.fillRect(cw * (.1 + i * .16), chh * .25, cw * .14, chh * .5); ctx.globalAlpha = 1;
  }
  text('“THERE ARE SHADES OF BLACK…”', cw / 2, chh * .15, { size: 3.2, align: 'center', fill: AMBER, a });
  text('— MORGAN', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREY, a });
  chip('SHADES OF BLACK', fs(3), fs(4.5), { size: 3, a });
}
function sWhite(P) {
  const a = win(P, at('white', 0), at('white', .25), at('rabbithole', 0), at('rabbithole', .25)); if (a <= 0) return;
  bg('#d8d8d2', '#3a3f47');
  ctx.globalAlpha = a; ctx.fillStyle = '#0a0f1a'; ctx.fillRect(cw * .5, 0, cw * .5, chh); ctx.globalAlpha = 1;
  text('PART I: WHITE', cw * .25, chh * .5, { size: 3.4, align: 'center', fill: '#22303c', a });
  text('PART II: BLACK', cw * .75, chh * .5, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  text('THE VISIBLE PORTION ENDS, FALL 1942', cw * .25, chh * .62, { size: 2.4, align: 'center', fill: GREY, a });
  chip('NOW BEGINS PART II: BLACK', fs(3), fs(4.5), { size: 3, a });
}
function sRabbithole(P) {
  const a = win(P, at('rabbithole', 0), at('rabbithole', .25), at('helmet', 0), at('helmet', .25)); if (a <= 0) return;
  bg(DEEP, '#05070d');
  ring(cw * .5, chh * .42, fs(9), GREY, 3, a);
  ring(cw * .5, chh * .42, fs(6.5), GREY, 2, a * .6);
  ring(cw * .5, chh * .42, fs(4), GREY, 2, a * .35);
  dot(cw * .5, chh * .14, fs(.8), PALE, a * .8);
  const fall = ramp(P, at('rabbithole', .2), at('rabbithole', .85));
  figure(cw * .5, chh * (.25 + .45 * fall), fs(2.2), AMBER, a);
  text('NO LIGHT FROM THE SURFACE', cw / 2, chh * .82, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('IT IS ALL RABBIT HOLE', fs(3), fs(4.5), { size: 3, a });
}
function sHelmet(P) {
  const a = win(P, at('helmet', 0), at('helmet', .25), at('firstperson', 0), at('firstperson', .25)); if (a <= 0) return;
  bg('#0d1420', DEEP);
  const on = ramp(P, at('helmet', .25), at('helmet', .6));
  lamp(cw * .5, chh * .3, fs(3), a, on);
  figure(cw * .5, chh * .72, fs(3), PALE, a);
  text('WE HAVE TO MAKE OUR OWN LIGHT', cw / 2, chh * .88, { size: 3, align: 'center', fill: AMBER, a });
  chip('THE MINER’S HELMET', fs(3), fs(4.5), { size: 3, a });
}
function sFirstperson(P) {
  const a = win(P, at('firstperson', 0), at('firstperson', .25), at('morgan', 0), at('morgan', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  doc(cw * .2, chh * .28, cw * .24, chh * .4, a);
  doc(cw * .56, chh * .28, cw * .24, chh * .4, a);
  const join = ramp(P, at('firstperson', .3), at('firstperson', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .48); ctx.lineTo(cw * (.44 + .12 * join), chh * .48); ctx.stroke(); ctx.globalAlpha = 1;
  text('THE STORY', cw * .32, chh * .2, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('THE TELLING', cw * .68, chh * .2, { size: 2.8, align: 'center', fill: GLOW, a });
  text('INSEPARABLE', cw / 2, chh * .8, { size: 3.2, align: 'center', fill: AMBER, a });
  chip('NO LONGER OBJECTIVE', fs(3), fs(4.5), { size: 3, a });
}
function sMorgan(P) {
  const a = win(P, at('morgan', 0), at('morgan', .25), at('invited', 0), at('invited', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('morgan', .15 + i * .18), at('morgan', .3 + i * .18)); if (t <= 0) continue;
    doc(cw * (.16 + i * .24), chh * (.3 - i * .03), cw * .18, chh * .36, a * t);
  }
  text('“MORGAN”', cw / 2, chh * .16, { size: 3.6, align: 'center', fill: GLOW, a });
  text('THE SOURCE CODE, SHARED', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: GREY, a });
  chip('HIS CORRESPONDENCE, DIRECT', fs(3), fs(4.5), { size: 3, a });
}
function sInvited(P) {
  const a = win(P, at('invited', 0), at('invited', .25), at('linda', 0), at('linda', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 9);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.beginPath();
  ctx.moveTo(cw * .35, chh * .7); ctx.lineTo(cw * .5, chh * .3); ctx.lineTo(cw * .65, chh * .7); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  const glow = ramp(P, at('invited', .3), at('invited', .8));
  dot(cw * .5, chh * .32, fs(2), AMBER, a * (.3 + .7 * glow));
  for (let i = 0; i < 3; i++) figure(cw * (.3 + i * .2), chh * .9, fs(1.8), PALE, a);
  text('“THEY WERE INVITED”', cw / 2, chh * .14, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('THEY BELONG HERE MORE THAN WE', cw / 2, chh * .8, { size: 2.6, align: 'center', fill: GREY, a });
  chip('CLOSE ENCOUNTERS', fs(3), fs(4.5), { size: 3, a });
}
function sLinda(P) {
  const a = win(P, at('linda', 0), at('linda', .25), at('dead', 0), at('dead', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  doc(cw * .18, chh * .26, cw * .26, chh * .42, a);
  doc(cw * .56, chh * .26, cw * .26, chh * .42, a);
  text('THE JOURNALS', cw * .31, chh * .18, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('“THE BOY WITH THE CHESTNUT HAIR”', cw * .69, chh * .18, { size: 2.4, align: 'center', fill: AMBER, a });
  figure(cw * .31, chh * .9, fs(2), '#e8b7c8', a);
  figure(cw * .69, chh * .9, fs(2), GLOW, a);
  chip('LINDA’S PARALLEL STORY', fs(3), fs(4.5), { size: 3, a });
}
function sDead(P) {
  const a = ramp(P, at('dead', 0), at('dead', .3)); if (a <= 0) return;
  bg(DEEP, '#05070d');
  const fade = 1 - ramp(P, at('dead', .3), at('dead', .9));
  figure(cw * .5, chh * .68, fs(3.4), GLOW, a * (.25 + .75 * fade));
  text('“HE’D BEEN DEAD FOR', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('NEARLY TWENTY YEARS”', cw / 2, chh * .34, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
}

scrollStory(P => {
  sCandle(P); sDemarcation(P); sBlackworld(P); sShades(P); sWhite(P); sRabbithole(P);
  sHelmet(P); sFirstperson(P); sMorgan(P); sInvited(P); sLinda(P); sDead(P);
  paperTop(.6);
});
