/* story.js — Electroculture, unit 15 "Testimonials from Australia (II)": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#14200f', DEEP = '#0d1207', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#7fae4c', GREY = '#8a94a0', PALE = '#e6e2d0';
const WOOD = '#8a6a44', TOMATO = '#d94f3d', APPLE = '#c94f3d';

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
function treeDraw(x, y, s, a, fruitCol) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - s * .07, y - s * .7, s * .14, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.3, s * .6, GREEN, a * .9);
  dot(x - s * .45, y - s * 1, s * .4, '#93c45e', a * .8);
  dot(x + s * .45, y - s * 1, s * .4, GREEN, a * .8);
  if (fruitCol) {
    dot(x - s * .3, y - s * 1.2, s * .14, fruitCol, a);
    dot(x + s * .25, y - s * 1.45, s * .14, fruitCol, a);
    dot(x + s * .05, y - s * .95, s * .14, fruitCol, a);
  }
}
function seedSprout(x, y, s, a, t) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - s * .5, y - s * .15, s, s * .3);
  ctx.strokeStyle = GREEN; ctx.lineWidth = Math.max(1.5, s * .1); ctx.beginPath();
  ctx.moveTo(x, y - s * .15); ctx.lineTo(x, y - s * .15 - s * .7 * t); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x - s * .3 * t, y - s * .15 - s * .7 * t, s * .28 * t, GREEN, a);
  dot(x + s * .3 * t, y - s * .15 - s * .7 * t, s * .28 * t, '#93c45e', a);
}
function growBar(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x, y - h, w, h); ctx.globalAlpha = 1;
}
function eggShape(x, y, s, a, hatched) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath();
  ctx.ellipse(x, y, s * .7, s, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  if (hatched) {
    ctx.globalAlpha = a; ctx.strokeStyle = DEEP; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(x - s * .6, y - s * .1); ctx.lineTo(x - s * .2, y + s * .15); ctx.lineTo(x + s * .2, y - s * .1); ctx.lineTo(x + s * .6, y + s * .1); ctx.stroke(); ctx.globalAlpha = 1;
    dot(x, y - s * 1.1, s * .35, AMBER, a);
  }
}

function sOrchard(P) {
  const a = win(P, at('orchard', 0), at('orchard', .2), at('beans', 0), at('beans', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  treeDraw(cw * .2, chh * .8, fs(5), a, null);
  treeDraw(cw * .42, chh * .8, fs(5.5), a, null);
  treeDraw(cw * .64, chh * .8, fs(5), a, null);
  apparatus(cw * .85, chh * .8, fs(2.8), a);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath();
  ctx.moveTo(cw * .05, chh * .86); ctx.lineTo(cw * .95, chh * .86); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('MT. BARKER · 10 NOV 1926', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('WIRE AT 15 INCHES · 18 CHAINS', cw / 2, chh * .29, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('THE WIRE GOES IN', fs(3), fs(4.5), { size: 3, a });
}
function sBeans(P) {
  const a = win(P, at('beans', 0), at('beans', .25), at('peas', 0), at('peas', .25)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  const grow = ramp(P, at('beans', .2), at('beans', .85));
  growBar(cw * .22, chh * .86, cw * .12, chh * .5 * (.3 + .7 * grow), GREEN, a);
  growBar(cw * .62, chh * .86, cw * .12, chh * .09, GREY, a);
  text('ON THE WIRE', cw * .28, chh * .3, { size: 3, align: 'center', fill: '#d8f0b8', a });
  text('CHECK PLOT', cw * .68, chh * .3, { size: 3, align: 'center', fill: GREY, a });
  text('6× THE WEIGHT', cw / 2, chh * .94, { size: 3.4, align: 'center', fill: AMBER, a });
  chip('CANADIAN WONDER BEANS', fs(3), fs(4.5), { size: 3, a });
}
function sPeas(P) {
  const a = win(P, at('peas', 0), at('peas', .25), at('apples', 0), at('apples', .25)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  const grow = ramp(P, at('peas', .2), at('peas', .85));
  growBar(cw * .22, chh * .86, cw * .12, chh * .38 * (.3 + .7 * grow), GREEN, a);
  growBar(cw * .62, chh * .86, cw * .12, chh * .16, GREY, a);
  ring(cw * .84, chh * .28, fs(3.6), AMBER, 2, a);
  text('EARLY', cw * .84, chh * .28, { size: 2.4, align: 'center', fill: AMBER, a });
  text('YORKSHIRE HERO PEAS', cw * .4, chh * .24, { size: 3, align: 'center', fill: PALE, a });
  text('MORE THAN DOUBLE', cw / 2, chh * .94, { size: 3.2, align: 'center', fill: '#d8f0b8', a });
  chip('PEAS, MORE THAN DOUBLE', fs(3), fs(4.5), { size: 3, a });
}
function sApples(P) {
  const a = win(P, at('apples', 0), at('apples', .25), at('frost', 0), at('frost', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  treeDraw(cw * .3, chh * .84, fs(6.5), a, APPLE);
  treeDraw(cw * .68, chh * .84, fs(6), a * .7, null);
  text('JONATHAN · CLEOPATRA', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('TWO WEEKS IN ADVANCE', cw / 2, chh * .29, { size: 3.2, align: 'center', fill: AMBER, a });
  text('BITTER-PIT UNTESTED', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: GREY, a });
  chip('APPLES TWO WEEKS EARLY', fs(3), fs(4.5), { size: 3, a });
}
function sFrost(P) {
  const a = win(P, at('frost', 0), at('frost', .25), at('citrus', 0), at('citrus', .25)); if (a <= 0) return;
  bg('#101c24', DEEP);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('frost', .2 + i * .12), at('frost', .5 + i * .12));
    seedSprout(cw * (.2 + i * .3), chh * .8, fs(3.6), a, i === 1 ? t : t * .35);
  }
  for (let i = 0; i < 8; i++) {
    const x = cw * (.08 + i * .12), y = chh * (.3 + (i % 3) * .08);
    ctx.globalAlpha = a * .8; ctx.strokeStyle = PALE; ctx.lineWidth = 1.5; ctx.beginPath();
    ctx.moveTo(x - fs(.8), y); ctx.lineTo(x + fs(.8), y); ctx.moveTo(x, y - fs(.8)); ctx.lineTo(x, y + fs(.8)); ctx.stroke(); ctx.globalAlpha = 1;
  }
  text('BASSENDEAN', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('ONLY THESE STOOD THE FROST', cw / 2, chh * .92, { size: 2.9, align: 'center', fill: GLOW, a });
  chip('TWO NIGHTS OF FROST', fs(3), fs(4.5), { size: 3, a });
}
function sCitrus(P) {
  const a = win(P, at('citrus', 0), at('citrus', .25), at('mandarins', 0), at('mandarins', .25)); if (a <= 0) return;
  bg('#12202a', DEEP);
  const rain = ramp(P, at('citrus', .2), at('citrus', .8));
  for (let i = 0; i < 10; i++) {
    const x = cw * (.06 + i * .1);
    ctx.globalAlpha = a * rain; ctx.strokeStyle = GLOW; ctx.lineWidth = 1.6; ctx.beginPath();
    ctx.moveTo(x, chh * .22); ctx.lineTo(x - fs(.6), chh * .38); ctx.stroke(); ctx.globalAlpha = 1;
  }
  treeDraw(cw * .32, chh * .84, fs(6), a, AMBER);
  treeDraw(cw * .68, chh * .84, fs(5.5), a * .55, null);
  text('GOSNELLS: EXCEPTIONALLY WET', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('WITHSTOOD THE WET BETTER', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#d8f0b8', a });
  chip('CITRUS IN WATERLOGGED GROUND', fs(3), fs(4.5), { size: 3, a });
}
function sMandarins(P) {
  const a = win(P, at('mandarins', 0), at('mandarins', .25), at('collie', 0), at('collie', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(cw * .18, chh * .62, cw * .3, chh * .2); ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) dot(cw * (.24 + (i % 3) * .09), chh * (.58 + Math.floor(i / 3) * .07), fs(1.3), AMBER, a);
  text('14/- PER CASE', cw * .33, chh * .32, { size: 3.6, align: 'center', fill: AMBER, a });
  text('PUBLISHED: ABOUT 11/-', cw * .72, chh * .32, { size: 2.8, align: 'center', fill: GREY, a });
  text('NO ARTIFICIAL WATERING', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#d8f0b8', a });
  chip('ABOVE MARKET PRICE', fs(3), fs(4.5), { size: 3, a });
}
function sCollie(P) {
  const a = win(P, at('collie', 0), at('collie', .25), at('fowls', 0), at('fowls', .25)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  treeDraw(cw * .26, chh * .82, fs(6), a, '#e8a34b');
  treeDraw(cw * .52, chh * .82, fs(5.5), a, TOMATO);
  for (let i = 0; i < 4; i++) dot(cw * (.68 + i * .07), chh * .68, fs(1.2), TOMATO, a);
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(cw * .62, chh * .2, cw * .3, chh * .22); ctx.globalAlpha = 1;
  text('J.P.', cw * .77, chh * .34, { size: 3.4, align: 'center', fill: '#2b2520', a });
  text('COLLIE, WITNESSED', cw * .32, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('3+ WEEKS EARLY · CURL-LEAF GONE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THE COLLIE STATEMENT', fs(3), fs(4.5), { size: 3, a });
}
function sFowls(P) {
  const a = win(P, at('fowls', 0), at('fowls', .25), at('eggs', 0), at('eggs', .25)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  const t = ramp(P, at('fowls', .25), at('fowls', .8));
  for (let i = 0; i < 4; i++) seedSprout(cw * (.16 + i * .16), chh * .8, fs(3.2), a, t);
  // fowl silhouette
  const fx = cw * (.72 + .1 * t), fy = chh * .72;
  dot(fx, fy, fs(2), '#c9b98a', a);
  dot(fx + fs(1.8), fy - fs(1.6), fs(1), '#c9b98a', a);
  dot(fx + fs(1.8), fy - fs(2.4), fs(.4), RED, a);
  text('NEW NORCIA', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('SCRATCHED UP, STILL GERMINATED', cw / 2, chh * .32, { size: 2.9, align: 'center', fill: '#d8f0b8', a });
  chip('DESPITE THE FOWLS', fs(3), fs(4.5), { size: 3, a });
}
function sEggs(P) {
  const a = win(P, at('eggs', 0), at('eggs', .25), at('flowers', 0), at('flowers', .25)); if (a <= 0) return;
  bg('#2a2410', DEEP);
  const hatch = ramp(P, at('eggs', .3), at('eggs', .8));
  eggShape(cw * .3, chh * .62, fs(3.4), a, hatch > .5);
  eggShape(cw * .52, chh * .62, fs(3.4), a, hatch > .7);
  eggShape(cw * .74, chh * .62, fs(3.4), a, false);
  apparatus(cw * .12, chh * .86, fs(2.4), a);
  text('BASSENDEAN: A SETTING OF EGGS', cw / 2, chh * .22, { size: 2.9, align: 'center', fill: PALE, a });
  text('A DAY AND A HALF EARLY', cw / 2, chh * .32, { size: 3.2, align: 'center', fill: AMBER, a });
  chip('CHICKS OUT EARLY', fs(3), fs(4.5), { size: 3, a });
}
function sFlowers(P) {
  const a = win(P, at('flowers', 0), at('flowers', .25), at('bananas', 0), at('bananas', .25)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  for (let i = 0; i < 3; i++) {
    const x = cw * (.16 + i * .13);
    ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.moveTo(x, chh * .84); ctx.lineTo(x, chh * .6); ctx.stroke(); ctx.globalAlpha = 1;
    dot(x, chh * .56, fs(1.6), ['#e88ab8', '#e8b34b', '#c9a7eb'][i], a);
  }
  for (let i = 0; i < 4; i++) {
    const x = cw * (.6 + i * .1);
    ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.moveTo(x, chh * .84); ctx.lineTo(x, chh * .52); ctx.stroke(); ctx.globalAlpha = 1;
    dot(x, chh * .48, fs(.9), AMBER, a);
  }
  text('FLOWERS, BEST EVER', cw * .3, chh * .26, { size: 2.9, align: 'center', fill: '#f2c8e0', a });
  text('CEREALS +75%', cw * .75, chh * .26, { size: 3.2, align: 'center', fill: AMBER, a });
  chip('FLOWERS AND CEREALS', fs(3), fs(4.5), { size: 3, a });
}
function sBananas(P) {
  const a = win(P, at('bananas', 0), at('bananas', .25), at('order', 0), at('order', .25)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  const heal = ramp(P, at('bananas', .25), at('bananas', .85));
  for (let i = 0; i < 3; i++) {
    const x = cw * (.2 + i * .24), s = fs(4 + i * 1.2);
    ctx.globalAlpha = a; ctx.fillStyle = heal > .5 ? GREEN : '#8a8a5a'; ctx.fillRect(x - s * .08, chh * .86 - s * 1.1, s * .16, s * 1.1);
    ctx.beginPath(); ctx.ellipse(x, chh * .86 - s * 1.25, s * .7, s * .3, -.5, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, chh * .86 - s * 1.25, s * .7, s * .3, .5, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  }
  text('ASPLEY, QUEENSLAND', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('SICKLY → ROBUST IN 2 MONTHS', cw / 2, chh * .3, { size: 3, align: 'center', fill: '#d8f0b8', a });
  text('MELONS: 4–5 DAYS, NOT 14', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THE BANANA GROWER', fs(3), fs(4.5), { size: 3, a });
}
function sOrder(P) {
  const a = ramp(P, at('order', 0), at('order', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const n = 6;
  for (let i = 0; i < n; i++) {
    const t = ramp(P, at('order', .15 + i * .08), at('order', .35 + i * .08)); if (t <= 0) continue;
    apparatus(cw * (.1 + i * .16), chh * .84, fs(2.6), a * t);
  }
  figure(cw * .5, chh * .92, fs(2.4), PALE, a);
  text('SCEPTIC → CONVINCED', cw / 2, chh * .22, { size: 3.2, align: 'center', fill: AMBER, a });
  text('24 MORE PLANTS ON ORDER', cw / 2, chh * .32, { size: 3, align: 'center', fill: PALE, a });
  chip('THE WHOLE PROPERTY', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sOrchard(P); sBeans(P); sPeas(P); sApples(P); sFrost(P); sCitrus(P);
  sMandarins(P); sCollie(P); sFowls(P); sEggs(P); sFlowers(P); sBananas(P); sOrder(P);
  paperTop(.6);
});
