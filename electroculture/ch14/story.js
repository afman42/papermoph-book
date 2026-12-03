/* story.js — Electroculture, unit 14 "Testimonials from Australia (I)": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#14200f', DEEP = '#0d1207', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#7fae4c', GREY = '#8a94a0', PALE = '#e6e2d0';
const WOOD = '#8a6a44', FRUIT = '#c65a8a', TOMATO = '#d94f3d';

function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function sunDisc(x, y, r, a, dim) {
  dot(x, y, r, AMBER, a * (dim ? .35 : .95));
  ring(x, y, r * 1.25, AMBER, 2, a * (dim ? .25 : .6));
}
function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function apparatus(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - s * .06, y - s * 2.2, s * .12, s * 2.2);
  ctx.strokeStyle = GLOW; ctx.lineWidth = Math.max(1.5, s * .08); ctx.beginPath();
  ctx.moveTo(x, y - s * 2.2); ctx.lineTo(x, y - s * 2.7); ctx.stroke();
  ctx.globalAlpha = 1;
  dot(x, y - s * 2.7, s * .16, GLOW, a);
}
function wireLine(x, y, len, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
}
function fieldRows(y, a, lush) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c2114'; ctx.fillRect(0, y, cw, chh - y); ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) {
    const x = cw * (.1 + i * .16);
    dot(x, y - fs(1.2), fs(lush ? 1.6 : 1), lush ? GREEN : '#5a7a3a', a * .9);
    if (lush) dot(x + fs(.9), y - fs(.7), fs(1.1), '#93c45e', a * .8);
  }
}
function treeDraw(x, y, s, a, sick) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - s * .07, y - s * .7, s * .14, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.3, s * .6, sick ? '#8a8a5a' : GREEN, a * .9);
  dot(x - s * .45, y - s * 1, s * .4, sick ? '#7a7a4e' : '#93c45e', a * .8);
  dot(x + s * .45, y - s * 1, s * .4, sick ? '#8a8a5a' : GREEN, a * .8);
  if (sick) {
    ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(x - s * .4, y - s * 1.1); ctx.quadraticCurveTo(x - s * .2, y - s * .9, x - s * .4, y - s * .7);
    ctx.moveTo(x + s * .3, y - s * 1.2); ctx.quadraticCurveTo(x + s * .5, y - s, x + s * .3, y - s * .8);
    ctx.stroke(); ctx.globalAlpha = 1;
  }
}
function seedSprout(x, y, s, a, t) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - s * .5, y - s * .15, s, s * .3);
  ctx.strokeStyle = GREEN; ctx.lineWidth = Math.max(1.5, s * .1); ctx.beginPath();
  ctx.moveTo(x, y - s * .15); ctx.lineTo(x, y - s * .15 - s * .7 * t); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x - s * .3 * t, y - s * .15 - s * .7 * t, s * .28 * t, GREEN, a);
  dot(x + s * .3 * t, y - s * .15 - s * .7 * t, s * .28 * t, '#93c45e', a);
}
function letterSheet(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.18 + i * .13), w * .76, Math.max(1.5, h * .02));
  ctx.globalAlpha = 1;
}

function sLovell(P) {
  const a = win(P, at('lovell', 0), at('lovell', .2), at('leaves', 0), at('leaves', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  sunDisc(cw * .84, chh * .16, fs(2.8), a, false);
  fieldRows(chh * .8, a, false);
  apparatus(cw * .3, chh * .8, fs(3), a);
  apparatus(cw * .55, chh * .8, fs(3), a);
  letterSheet(cw * .66, chh * .3, cw * .26, chh * .3, a);
  text('OAKDALE, VIA CAMDEN', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('A SEVERE TEST', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('PASSION FRUIT, AGAIN', fs(3), fs(4.5), { size: 3, a });
}
function sLeaves(P) {
  const a = win(P, at('leaves', 0), at('leaves', .25), at('double', 0), at('double', .25)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  const grow = ramp(P, at('leaves', .2), at('leaves', .85));
  fieldRows(chh * .82, a, true);
  for (let i = 0; i < 4; i++) {
    const x = cw * (.18 + i * .2);
    dot(x, chh * (.6 - .1 * grow), fs(2.4) * (.7 + .3 * grow), GREEN, a * .9);
    dot(x + fs(1.2), chh * .66, fs(1.6), '#93c45e', a * .8);
  }
  text('HEALTHY GREEN LEAVES', cw / 2, chh * .22, { size: 3.2, align: 'center', fill: '#d8f0b8', a });
  text('HARDLY ANY RAIN', cw / 2, chh * .31, { size: 2.8, align: 'center', fill: GREY, a });
  chip('GROWTH WITHOUT RAIN', fs(3), fs(4.5), { size: 3, a });
}
function sDouble(P) {
  const a = win(P, at('double', 0), at('double', .25), at('visitors', 0), at('visitors', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a * .2; ctx.fillStyle = GREEN; ctx.fillRect(0, chh * .5, cw * .5, chh * .5); ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) dot(cw * (.1 + (i % 3) * .14), chh * (.55 + Math.floor(i / 3) * .16), fs(1.5), FRUIT, a);
  for (let i = 0; i < 3; i++) dot(cw * (.62 + i * .12), chh * .6, fs(1), FRUIT, a * .6);
  text('ELECTRIFIED', cw * .25, chh * .3, { size: 3, align: 'center', fill: '#d8f0b8', a });
  text('NON-ELECTRIFIED', cw * .75, chh * .3, { size: 3, align: 'center', fill: GREY, a });
  text('AT LEAST DOUBLE', cw / 2, chh * .9, { size: 3.4, align: 'center', fill: AMBER, a });
  chip('12 MONTHS ON: DOUBLE', fs(3), fs(4.5), { size: 3, a });
}
function sVisitors(P) {
  const a = win(P, at('visitors', 0), at('visitors', .25), at('tomatoes', 0), at('tomatoes', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  fieldRows(chh * .84, a, true);
  apparatus(cw * .5, chh * .84, fs(2.8), a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('visitors', .25 + i * .15), at('visitors', .45 + i * .15)); if (t <= 0) continue;
    figure(cw * (.18 + i * .3), chh * .9, fs(2.6), PALE, a * t);
  }
  text('LAUGHED AT, THEN VISITED', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('“NO JOKE”', cw / 2, chh * .32, { size: 3.4, align: 'center', fill: AMBER, a });
  chip('VISITORS FROM ALL PARTS', fs(3), fs(4.5), { size: 3, a });
}
function sTomatoes(P) {
  const a = win(P, at('tomatoes', 0), at('tomatoes', .25), at('curlleaf', 0), at('curlleaf', .25)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  fieldRows(chh * .8, a, true);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('tomatoes', .2 + i * .1), at('tomatoes', .4 + i * .1)); if (t <= 0) continue;
    dot(cw * (.16 + i * .17), chh * .62, fs(1.5), TOMATO, a * t);
  }
  ring(cw * .82, chh * .3, fs(4), AMBER, 2, a);
  text('3+ WEEKS', cw * .82, chh * .3, { size: 2.6, align: 'center', fill: AMBER, a });
  text('COLLIE, W.A.', cw * .3, chh * .24, { size: 3, align: 'center', fill: PALE, a });
  text('EVEN · LARGE · EXCELLENT FLAVOUR', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THREE WEEKS EARLY', fs(3), fs(4.5), { size: 3, a });
}
function sCurlleaf(P) {
  const a = win(P, at('curlleaf', 0), at('curlleaf', .25), at('bevan', 0), at('bevan', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const heal = ramp(P, at('curlleaf', .3), at('curlleaf', .85));
  treeDraw(cw * .3, chh * .84, fs(7), a, heal < .5);
  treeDraw(cw * .68, chh * .84, fs(6), a, heal < .5);
  apparatus(cw * .5, chh * .84, fs(2.4), a * (.4 + .6 * heal));
  text('CURL-LEAF, 3 YEARS', cw / 2, chh * .2, { size: 3, align: 'center', fill: RED, a: a * (1 - heal * .6) });
  text('GONE SINCE JULY 1926', cw / 2, chh * .3, { size: 3, align: 'center', fill: '#d8f0b8', a: a * (.4 + .6 * heal) });
  text('NEVER SPRAYED · NEVER MANURED', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: GREY, a });
  chip('PEACH AND NECTARINE CURED', fs(3), fs(4.5), { size: 3, a });
}
function sBevan(P) {
  const a = win(P, at('bevan', 0), at('bevan', .25), at('sykes', 0), at('sykes', .25)); if (a <= 0) return;
  bg('#2a2410', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#c9b98a'; ctx.fillRect(0, chh * .78, cw, chh * .22); ctx.globalAlpha = 1;
  wireLine(cw * .05, chh * .8, cw * .55, a);
  for (let i = 0; i < 4; i++) dot(cw * (.12 + i * .12), chh * .66, fs(1.6), GREEN, a);
  dot(cw * .82, chh * .72, fs(1), '#5a7a3a', a * .7);
  text('PEAS IN HUNGRY SAND', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: PALE, a });
  text('ASTONISHED', cw * .3, chh * .34, { size: 3, align: 'center', fill: AMBER, a });
  text('NOTHING LIKE IT', cw * .75, chh * .34, { size: 2.7, align: 'center', fill: GREY, a });
  chip('ALLANSON PEAS', fs(3), fs(4.5), { size: 3, a });
}
function sSykes(P) {
  const a = win(P, at('sykes', 0), at('sykes', .25), at('etoc', 0), at('etoc', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  wireLine(cw * .05, chh * .86, cw * .9, a);
  const heights = [3.2, 2.8, 1.2, 1];
  for (let i = 0; i < 4; i++) {
    const x = cw * (.14 + i * .22), h = heights[i];
    ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - 2, chh * .86 - fs(h), 4, fs(h)); ctx.globalAlpha = 1;
    dot(x, chh * .86 - fs(h) - fs(.6), fs(1.3), i < 2 ? GREEN : '#5a7a3a', a);
  }
  text('PLANTED THE SAME DAY', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('FEET OF DIFFERENCE', cw / 2, chh * .3, { size: 3.2, align: 'center', fill: GLOW, a });
  chip('NEAR THE WIRE, WONDERFUL', fs(3), fs(4.5), { size: 3, a });
}
function sEtoc(P) {
  const a = win(P, at('etoc', 0), at('etoc', .25), at('groussin', 0), at('groussin', .25)); if (a <= 0) return;
  bg('#2a2410', DEEP);
  const grow = ramp(P, at('etoc', .2), at('etoc', .85));
  for (let i = 0; i < 7; i++) {
    const x = cw * (.1 + i * .13);
    ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.moveTo(x, chh * .86); ctx.lineTo(x, chh * .86 - fs(2 + 3 * grow)); ctx.stroke(); ctx.globalAlpha = 1;
    dot(x, chh * .86 - fs(2 + 3 * grow), fs(.8), AMBER, a);
  }
  text('120–150 BUNDLES', cw * .3, chh * .26, { size: 3, align: 'center', fill: GREY, a: a * (1 - grow * .5) });
  text('→ 300 BUNDLES', cw * .68, chh * .26, { size: 3.4, align: 'center', fill: AMBER, a });
  text('LA QUEUE-LES-YVELINES', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE OATS DOUBLED', fs(3), fs(4.5), { size: 3, a });
}
function sGroussin(P) {
  const a = win(P, at('groussin', 0), at('groussin', .25), at('memory', 0), at('memory', .25)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  fieldRows(chh * .82, a, true);
  dot(cw * .22, chh * .6, fs(2.2), GREEN, a);
  dot(cw * .45, chh * .62, fs(1.5), TOMATO, a);
  dot(cw * .66, chh * .6, fs(2), PALE, a);
  dot(cw * .82, chh * .64, fs(1.6), '#93c45e', a);
  text('ARTICHOKES · TOMATOES', cw / 2, chh * .24, { size: 3, align: 'center', fill: PALE, a });
  text('CAULIFLOWERS · SALAD', cw / 2, chh * .33, { size: 3, align: 'center', fill: '#d8f0b8', a });
  text('SIX MONTHS ONLY', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('MONTFORT, SIX MONTHS', fs(3), fs(4.5), { size: 3, a });
}
function sMemory(P) {
  const a = win(P, at('memory', 0), at('memory', .25), at('seeds', 0), at('seeds', .25)); if (a <= 0) return;
  bg('#141a24', DEEP);
  treeDraw(cw * .74, chh * .84, fs(6.5), a, false);
  ctx.globalAlpha = a; ctx.fillStyle = '#6a6258'; ctx.fillRect(cw * .6, chh * .84, cw * .28, chh * .08); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) dot(cw * (.14 + i * .13), chh * .6, fs(1.8), TOMATO, a);
  figure(cw * .16, chh * .9, fs(2.6), '#c9b98a', a);
  figure(cw * .28, chh * .9, fs(2.6), '#c9b98a', a);
  text('FRANCE, 1914', cw * .3, chh * .22, { size: 3.4, align: 'center', fill: AMBER, a });
  text('FIG TREE IN GRAVEL', cw * .74, chh * .3, { size: 2.7, align: 'center', fill: GREY, a });
  chip('A SOLDIER REMEMBERS', fs(3), fs(4.5), { size: 3, a });
}
function sSeeds(P) {
  const a = win(P, at('seeds', 0), at('seeds', .25), at('garden', 0), at('garden', .25)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('seeds', .2 + i * .1), at('seeds', .5 + i * .1));
    seedSprout(cw * (.14 + i * .18), chh * .78, fs(3.4), a, t);
  }
  text('DOWERIN, W.A.', cw / 2, chh * .24, { size: 3, align: 'center', fill: PALE, a });
  text('EVERY ONE GERMINATED', cw / 2, chh * .34, { size: 3.2, align: 'center', fill: '#d8f0b8', a });
  chip('ELECTRIFIED SEEDS', fs(3), fs(4.5), { size: 3, a });
}
function sGarden(P) {
  const a = ramp(P, at('garden', 0), at('garden', .3)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  fieldRows(chh * .82, a, true);
  dot(cw * .18, chh * .58, fs(1.7), '#e88ab8', a);
  dot(cw * .34, chh * .62, fs(1.4), GREEN, a);
  dot(cw * .52, chh * .58, fs(1.9), AMBER, a);
  dot(cw * .7, chh * .62, fs(1.5), '#93c45e', a);
  dot(cw * .84, chh * .58, fs(1.7), '#e88ab8', a);
  text('BUNBURY: NO MANURE AT ALL', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('SIMPLY WONDERFUL', cw / 2, chh * .32, { size: 3.4, align: 'center', fill: '#d8f0b8', a });
  chip('VEGETABLES AND DAHLIAS', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sLovell(P); sLeaves(P); sDouble(P); sVisitors(P); sTomatoes(P); sCurlleaf(P);
  sBevan(P); sSykes(P); sEtoc(P); sGroussin(P); sMemory(P); sSeeds(P); sGarden(P);
  paperTop(.6);
});
