/* story.js — Defying Gravity, Chapter 64 "Flying Saucer Pipe Dreams": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2', PINK = '#e8a7c3';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function saucer(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.ellipse(x, y, s * 1.6, s * .5, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y - s * .35, s * .7, s * .4, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function car(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.9, y - s * .45, s * 3.8, s * .5);
  ctx.fillRect(x - s * .9, y - s * .85, s * 1.5, s * .45);
  ctx.beginPath(); ctx.arc(x - s * 1.3, y + s * .12, s * .4, 0, 7); ctx.arc(x + s * 1.3, y + s * .12, s * .4, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function hotel(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * 1.2, y - s * 2.6, s * 2.4, s * 5.2); ctx.globalAlpha = 1;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) dot(x + s * (-.7 + c * .7), y + s * (-2 + r * .8), s * .14, AMBER, a * .9);
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function fan(x, y, s, spin, a) {
  ring(x, y, s * 1.6, GREY, 2, a);
  ctx.globalAlpha = a; ctx.fillStyle = GLOW;
  for (let i = 0; i < 3; i++) {
    const ang = spin * 6.28 + i * 2.1;
    ctx.beginPath(); ctx.ellipse(x + Math.cos(ang) * s * .8, y + Math.sin(ang) * s * .8, s * .7, s * .3, ang, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  dot(x, y, s * .3, AMBER, a);
}
function book(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * 1.1, y - s * 1.4, s * 2.2, s * 2.8);
  ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x - s * .95, y - s * 1.25, s * 1.9, s * 2.5); ctx.globalAlpha = 1;
}
function phone(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * .8, y - s * 1.4, s * 1.6, s * 2.8);
  ctx.fillStyle = GLOW; ctx.fillRect(x - s * .55, y - s * 1, s * 1.1, s * 1.4); ctx.globalAlpha = 1;
}
function sub(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.beginPath(); ctx.ellipse(x, y, s * 2.4, s * .6, 0, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .4, y - s * 1.1, s * .8, s * .6); ctx.globalAlpha = 1;
}
function coat(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x - s * .9, y - s * 1.4, s * 1.8, s * 2.8);
  ctx.fillStyle = AMBER; ctx.fillRect(x + s * .2, y - s * .8, s * .5, s * .4); ctx.globalAlpha = 1;
}

function sArnold(P) {
  const a = win(P, at('arnold', 0), at('arnold', .25), at('saucerlike', 0), at('saucerlike', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  dot(cw * .82, chh * .18, fs(2.6), AMBER, a * .9);
  for (let i = 0; i < 5; i++) saucer(cw * (.18 + i * .13), chh * (.38 + i * .04), fs(1.4), PALE, a);
  figure(cw * .5, chh * .9, fs(2), PALE, a);
  text('NINE PECULIAR LOOKING AIRCRAFT', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('JUNE 24, 1947 · MT. RAINIER', fs(3), fs(4.5), { size: 3, a });
}

function sSaucerlike(P) {
  const a = win(P, at('saucerlike', 0), at('saucerlike', .25), at('sansouci', 0), at('sansouci', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  doc(cw * .3, chh * .28, cw * .4, chh * .42, a);
  saucer(cw * .5, chh * .2, fs(1.6), AMBER, a);
  figure(cw * .5, chh * .88, fs(2), GREY, a);
  text('SAUCER-LIKE, NOT YET FLYING SAUCER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE WORD ENTERS THE LEXICON', fs(3), fs(4.5), { size: 3, a });
}

function sSansouci(P) {
  const a = win(P, at('sansouci', 0), at('sansouci', .25), at('joseph', 0), at('joseph', .25)); if (a <= 0) return;
  bg('#10202e', DEEP);
  waves(chh * .78, a);
  hotel(cw * .5, chh * .5, fs(3), a);
  figure(cw * .36, chh * .92, fs(2), PINK, a);
  figure(cw * .62, chh * .92, fs(2), PALE, a);
  text('THE TEAPOT UNPACKS AT WAIKIKI', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('SAN SOUCI · SUMMER 1950', fs(3), fs(4.5), { size: 3, a });
}

function sJoseph(P) {
  const a = win(P, at('joseph', 0), at('joseph', .25), at('red', 0), at('red', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  const t = ramp(P, at('joseph', .15), at('joseph', .9));
  ring(cw * .5, chh * .44, fs(5), GLOW, 2, a * .7);
  saucer(cw * .5 + Math.cos(t * 6.28) * fs(5), chh * .44 + Math.sin(t * 6.28) * fs(2), fs(1.2), AMBER, a);
  figure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('MODEL PLANES THAT FLY IN CIRCLES', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('JOSEPH LEARNS TO READ', fs(3), fs(4.5), { size: 3, a });
}

function sRed(P) {
  const a = win(P, at('red', 0), at('red', .25), at('california', 0), at('california', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  waves(chh * .8, a);
  figure(cw * .38, chh * .86, fs(2.4), PALE, a);
  figure(cw * .56, chh * .86, fs(2.4), AMBER, a);
  figure(cw * .78, chh * .86, fs(2.2), GREY, a * .6);
  text('HE WILL TALK YOU RIGHT OUT OF MY LIFE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('RED HEADS FOR THE EXIT', fs(3), fs(4.5), { size: 3, a });
}

function sCalifornia(P) {
  const a = win(P, at('california', 0), at('california', .25), at('foundation', 0), at('foundation', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  doc(cw * .38, chh * .3, cw * .24, chh * .3, a);
  car(cw * (.3 + .3 * ramp(P, at('california', .15), at('california', .9))), chh * .78, fs(2.6), RED, a);
  figure(cw * .5, chh * .9, fs(2), PINK, a);
  text('FIRST TELEVISION · GORGEOUS GEORGE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('CALIFORNIA · FALL 1951', fs(3), fs(4.5), { size: 3, a });
}

function sFoundation(P) {
  const a = win(P, at('foundation', 0), at('foundation', .25), at('bertrandias', 0), at('bertrandias', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  waves(chh * .62, a);
  saucer(cw * .5, chh * .44, fs(2.4), GLOW, a);
  figure(cw * .34, chh * .88, fs(2.2), AMBER, a);
  figure(cw * .66, chh * .88, fs(2.2), PALE, a);
  text('LIKE A SURFBOARD ON ITS OWN WAVE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('306 N. VERMONT AVENUE', fs(3), fs(4.5), { size: 3, a });
}

function sBertrandias(P) {
  const a = win(P, at('bertrandias', 0), at('bertrandias', .25), at('life', 0), at('life', .25)); if (a <= 0) return;
  bg('#1c2433', '#0d1218');
  phone(cw * .5, chh * .46, fs(3), a);
  figure(cw * .5, chh * .86, fs(2.4), GLOW, a);
  saucer(cw * .78, chh * .24, fs(1.3), PALE, a);
  text('BELIEVE IT OR NOT, I SAW A FLYING SAUCER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('GENERAL BERTRANDIAS CALLS', fs(3), fs(4.5), { size: 3, a });
}

function sLife(P) {
  const a = win(P, at('life', 0), at('life', .25), at('times', 0), at('times', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  doc(cw * .3, chh * .26, cw * .4, chh * .46, a);
  saucer(cw * .5, chh * .2, fs(1.5), RED, a);
  figure(cw * .5, chh * .88, fs(2), PALE, a);
  text('A CASE FOR INTERPLANETARY SAUCERS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('LIFE · APRIL 7, 1952', fs(3), fs(4.5), { size: 3, a });
}

function sTimes(P) {
  const a = win(P, at('times', 0), at('times', .25), at('frankel', 0), at('frankel', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = GREY; ctx.fillRect(cw * .48, chh * .3, cw * .04, chh * .42); ctx.globalAlpha = 1;
  saucer(cw * .3, chh * .36, fs(1.8), GLOW, a);
  saucer(cw * .7, chh * .36, fs(1.8), GLOW, a);
  figure(cw * .5, chh * .88, fs(2), AMBER, a);
  text('FLYING SAUCERS EXPLAINED', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('LOS ANGELES TIMES · APRIL 8', fs(3), fs(4.5), { size: 3, a });
}

function sFrankel(P) {
  const a = win(P, at('frankel', 0), at('frankel', .25), at('bait', 0), at('bait', .25)); if (a <= 0) return;
  bg('#0f2436', '#08131f');
  fan(cw * .5, chh * .46, fs(3.2), ramp(P, at('frankel', .1), at('frankel', .95)), a);
  figure(cw * .5, chh * .88, fs(2.2), PALE, a);
  text('ELECTRIC WIND · HOT AIR', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DR. FRANKEL ASKS ABOUT A VACUUM', fs(3), fs(4.5), { size: 3, a });
}

function sBait(P) {
  const a = win(P, at('bait', 0), at('bait', .25), at('cady', 0), at('cady', .25)); if (a <= 0) return;
  bg('#181420', DEEP);
  saucer(cw * .34, chh * .44, fs(2), GLOW, a);
  saucer(cw * .66, chh * .44, fs(2), AMBER, a * .7);
  figure(cw * .5, chh * .86, fs(2.2), PALE, a);
  text('SOLID DIELECTRIC · FLUID DIELECTRIC', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('BAIT AND SWITCH?', fs(3), fs(4.5), { size: 3, a });
}

function sCady(P) {
  const a = win(P, at('cady', 0), at('cady', .25), at('fbi', 0), at('fbi', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  doc(cw * .3, chh * .28, cw * .4, chh * .42, a);
  figure(cw * .5, chh * .88, fs(2), GREY, a);
  text('47.3 KILOVOLTS · 2.8 MILES PER HOUR', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE CADY REPORT · 1952', fs(3), fs(4.5), { size: 3, a });
}

function sFbi(P) {
  const a = ramp(P, at('fbi', 0), at('fbi', .3)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  figure(cw * .42, chh * .82, fs(2.6), AMBER, a);
  figure(cw * .6, chh * .82, fs(2.6), GREY, a);
  doc(cw * .36, chh * .24, cw * .28, chh * .3, a);
  text('EITHER FRAUDS OR SECURITY RISKS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PUSCHECK AND SPIRITO', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sArnold(P); sSaucerlike(P); sSansouci(P); sJoseph(P); sRed(P); sCalifornia(P); sFoundation(P); sBertrandias(P); sLife(P); sTimes(P); sFrankel(P); sBait(P); sCady(P); sFbi(P);
  paperTop(.6);
});
