/* story.js — Defying Gravity, Chapter 48 "A Universe Away": one scene per step, drawn from P alone. */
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
function ship(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2.2, y); ctx.lineTo(x + s * 2.2, y); ctx.lineTo(x + s * 1.5, y + s * .7); ctx.lineTo(x - s * 1.5, y + s * .7); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .7, y - s * .8, s * 1.4, s * .8);
  ctx.fillRect(x - s * .08, y - s * 1.7, s * .16, s * .9); ctx.globalAlpha = 1;
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function car(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 2, y - s * .5, s * 4, s * .6);
  ctx.fillRect(x - s * 1.1, y - s * 1.1, s * 2.2, s * .6); ctx.globalAlpha = 1;
  ring(x - s * 1.3, y + s * .25, s * .4, PALE, 2, a);
  ring(x + s * 1.3, y + s * .25, s * .4, PALE, 2, a);
}
function postcard(x, y, w, h, a, warp) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.beginPath();
  ctx.moveTo(x, y + warp * h * .1);
  ctx.quadraticCurveTo(x + w / 2, y - warp * h * .15, x + w, y + warp * h * .1);
  ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  ctx.fillRect(x + w * .08, y + h * .25, w * .5, Math.max(1.5, h * .07));
  ctx.fillRect(x + w * .08, y + h * .45, w * .42, Math.max(1.5, h * .07)); ctx.globalAlpha = 1;
}
function plane(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .3, y - s * .5, s * .6, s * 2.4);
  ctx.fillRect(x - s * 2, y + s * .2, s * 4, s * .5);
  ctx.fillRect(x - s * .7, y + s * 1.8, s * 1.4, s * .4); ctx.globalAlpha = 1;
}
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 40; i++) dot(r() * cw, r() * chh * .5, fs(.18), PALE, a * .6);
}

function sResignation(P) {
  const a = win(P, at('resignation', 0), at('resignation', .25), at('orders', 0), at('orders', .25)); if (a <= 0) return;
  bg('#141c2a', DEEP);
  ship(cw * .4, chh * .5, fs(3.2), PALE, a);
  const cloud = ramp(P, at('resignation', .25), at('resignation', .85));
  ctx.globalAlpha = a * (.3 + .6 * cloud); ctx.fillStyle = '#3a4450';
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(cw * (.3 + i * .16), chh * (.34 + (i % 2) * .05), cw * .11, chh * .06, 0, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
  text('A CONJURED CLOUD', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('AT THE CAROLINE GROUP’S BEHEST', cw / 2, chh * .78, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THE RESIGNATION, 1942', fs(3), fs(4.5), { size: 3, a });
}
function sOrders(P) {
  const a = win(P, at('orders', 0), at('orders', .25), at('packard', 0), at('packard', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  doc(cw * .3, chh * .26, cw * .4, chh * .42, a);
  const draw = ramp(P, at('orders', .3), at('orders', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .72, chh * .5); ctx.lineTo(cw * (.72 - .3 * draw), chh * .5); ctx.stroke(); ctx.globalAlpha = 1;
  text('NEW ORDERS, DESTINATION UNCLEAR', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('WEST, TO CALIFORNIA', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('DETACHED', fs(3), fs(4.5), { size: 3, a });
}
function sPackard(P) {
  const a = win(P, at('packard', 0), at('packard', .25), at('roots', 0), at('roots', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  const drive = ramp(P, at('packard', .2), at('packard', .85));
  car(cw * (.25 + .45 * drive), chh * .62, fs(3.4), RED, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(0, chh * .72, cw, chh * .05); ctx.globalAlpha = 1;
  text('1941 PACKARD ONE-EIGHTY', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('“EL NIDO” — THE NEST', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('CONVERTIBLE, OF COURSE', fs(3), fs(4.5), { size: 3, a });
}
function sRoots(P) {
  const a = win(P, at('roots', 0), at('roots', .25), at('recorder', 0), at('recorder', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP); stars(a, 5);
  ship(cw * .5, chh * .55, fs(3.6), PALE, a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('roots', .2 + i * .18), at('roots', .35 + i * .18)); if (t <= 0) continue;
    dot(cw * (.42 + i * .08), chh * .48, fs(1), AMBER, a * t);
  }
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = chh * .72 + Math.sin(x * .05) * fs(.4); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('SUMMER 1938', cw / 2, chh * .16, { size: 3.4, align: 'center', fill: AMBER, a });
  text('USS NASHVILLE — THE GOLD', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('THE ROOTS', fs(3), fs(4.5), { size: 3, a });
}
function sRecorder(P) {
  const a = win(P, at('recorder', 0), at('recorder', .25), at('stuff', 0), at('stuff', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 14);
  doc(cw * .18, chh * .26, cw * .26, chh * .42, a);
  doc(cw * .56, chh * .26, cw * .26, chh * .42, a);
  const spin = ramp(P, at('recorder', .2), at('recorder', .9));
  ring(cw * .5, chh * .2, fs(3), GLOW, 2, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  const ang = spin * 12.6; ctx.moveTo(cw * .5, chh * .2); ctx.lineTo(cw * .5 + Math.cos(ang) * fs(2.4), chh * .2 + Math.sin(ang) * fs(2.4)); ctx.stroke(); ctx.globalAlpha = 1;
  text('1939 FITNESS REPORT', cw * .31, chh * .18, { size: 2.6, align: 'center', fill: '#e8e2d0', a });
  text('ORDER, 28 JULY 1942', cw * .69, chh * .18, { size: 2.6, align: 'center', fill: '#e8e2d0', a });
  text('SIDEREAL RADIATION RECORDER', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('UNIVERSITY OF PENNSYLVANIA', fs(3), fs(4.5), { size: 3, a });
}
function sStuff(P) {
  const a = win(P, at('stuff', 0), at('stuff', .25), at('pearl', 0), at('pearl', .25)); if (a <= 0) return;
  bg('#141c2a', DEEP);
  const pack = ramp(P, at('stuff', .2), at('stuff', .85));
  for (let i = 0; i < 3; i++) {
    ctx.globalAlpha = a; ctx.fillStyle = '#5a4632';
    ctx.fillRect(cw * (.2 + i * .22), chh * (.5 - i * .04), cw * .18, chh * .2); ctx.globalAlpha = 1;
    text('?', cw * (.29 + i * .22), chh * (.6 - i * .04), { size: 4, align: 'center', fill: AMBER, a });
  }
  text('“STUFF”', cw / 2, chh * .16, { size: 4, align: 'center', fill: '#e8e2d0', a });
  text('SOME FIFTY MILLION', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: AMBER, a: a * (.3 + .7 * pack) });
  chip('DR. BROWN’S OWN DEVELOPMENT', fs(3), fs(4.5), { size: 3, a });
}
function sPearl(P) {
  const a = win(P, at('pearl', 0), at('pearl', .25), at('claremore', 0), at('claremore', .25)); if (a <= 0) return;
  bg(DEEP, '#05070d');
  ship(cw * .3, chh * .55, fs(3), PALE, a);
  ship(cw * .7, chh * .55, fs(3), GREY, a * .6);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .62, chh * .3); ctx.lineTo(cw * .78, chh * .46); ctx.moveTo(cw * .78, chh * .3); ctx.lineTo(cw * .62, chh * .46); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .3, chh * .32, fs(1.6), GREEN, a);
  text('SOME REACHED THE ADMIRALS', cw * .3, chh * .2, { size: 2.6, align: 'center', fill: GREEN, a });
  text('SOME DID NOT', cw * .7, chh * .2, { size: 2.6, align: 'center', fill: RED, a });
  text('CLASSIFIED ≠ SECRET', cw / 2, chh * .84, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('PEARL HARBOR', fs(3), fs(4.5), { size: 3, a });
}
function sClaremore(P) {
  const a = win(P, at('claremore', 0), at('claremore', .25), at('postcards', 0), at('postcards', .25)); if (a <= 0) return;
  bg('#2a2416', DEEP);
  const drive = ramp(P, at('claremore', .2), at('claremore', .85));
  car(cw * (.2 + .5 * drive), chh * .68, fs(3), RED, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(0, chh * .78, cw, chh * .04); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .68, chh * .32, cw * .16, chh * .3); ctx.globalAlpha = 1;
  text('CLAREMORE, OKLAHOMA', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('THE WILL ROGERS MEMORIAL', cw * .76, chh * .7, { size: 2.4, align: 'center', fill: GREY, a });
  chip('THE ONE RECORDED STOP', fs(3), fs(4.5), { size: 3, a });
}
function sPostcards(P) {
  const a = win(P, at('postcards', 0), at('postcards', .25), at('universes', 0), at('universes', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  const warp = ramp(P, at('postcards', .25), at('postcards', .8));
  for (let i = 0; i < 3; i++) postcard(cw * .3, chh * (.3 + i * .1), cw * .4, chh * .22, a, warp);
  text('“WE ARE NOW GETTING IN', cw / 2, chh * .14, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  text('THE WIDE OPEN SPACES”', cw / 2, chh * .22, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  text('“CALIFORNIA IS A UNIVERSE AWAY…”', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('DAMP POSTCARDS', fs(3), fs(4.5), { size: 3, a });
}
function sUniverses(P) {
  const a = win(P, at('universes', 0), at('universes', .25), at('fbi', 0), at('fbi', .25)); if (a <= 0) return;
  bg(DEEP, '#05070d'); stars(a, 17);
  const stack = ramp(P, at('universes', .2), at('universes', .9));
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('universes', .15 + i * .13), at('universes', .3 + i * .13)); if (t <= 0) continue;
    ctx.globalAlpha = a * t; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
    for (let x = cw * .2; x <= cw * .8; x += 8) { const yy = chh * (.34 + i * .09) + Math.sin(x * .06 + i) * fs(.45); x === cw * .2 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
    ctx.stroke(); ctx.globalAlpha = 1;
  }
  dot(cw * .5, chh * .5, fs(1.6), AMBER, a * stack);
  text('INFINITE UNIVERSES, STACKED', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('“PRECISELY” — MORGAN', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('THE EPIPHANY', fs(3), fs(4.5), { size: 3, a });
}
function sFbi(P) {
  const a = win(P, at('fbi', 0), at('fbi', .25), at('vega', 0), at('vega', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .3, chh * .45, cw * .4, chh * .3); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#16233c'; ctx.beginPath();
  ctx.moveTo(cw * .28, chh * .45); ctx.lineTo(cw * .5, chh * .3); ctx.lineTo(cw * .72, chh * .45); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  const watch = ramp(P, at('fbi', .3), at('fbi', .8));
  ctx.globalAlpha = a * watch; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .6, fs(4), fs(2), 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .6, fs(.9), RED, a * watch);
  text('WONDERLAND DRIVE, LAUREL CANYON', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('A “THIRTY DAY COVER” ON THE MAIL', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: RED, a });
  chip('SOMEBODY TOOK NOTICE', fs(3), fs(4.5), { size: 3, a });
}
function sVega(P) {
  const a = win(P, at('vega', 0), at('vega', .25), at('skunkworks', 0), at('skunkworks', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  plane(cw * .32, chh * .3, fs(3), PALE, a);
  plane(cw * .68, chh * .3, fs(3), GREY, a);
  const quiet = ramp(P, at('vega', .3), at('vega', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
  for (let x = cw * .2; x <= cw * .8; x += 6) { const yy = chh * .62 + Math.sin(x * .3) * fs(1.2) * (1 - quiet); x === cw * .2 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('VEGA AIRCRAFT, BURBANK', cw / 2, chh * .14, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('THE “SCREAMING” STOPPED', cw / 2, chh * .8, { size: 2.9, align: 'center', fill: GREEN, a: a * (.3 + .7 * quiet) });
  chip('B-17 · P-38 LIGHTNING', fs(3), fs(4.5), { size: 3, a });
}
function sSkunkworks(P) {
  const a = ramp(P, at('skunkworks', 0), at('skunkworks', .3)); if (a <= 0) return;
  bg('#14202a', DEEP);
  for (let i = 0; i < 3; i++) {
    const x = cw * (.18 + i * .26);
    ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(x, chh * .55, cw * .16, chh * .18);
    ctx.fillStyle = '#16233c'; ctx.beginPath(); ctx.moveTo(x - cw * .01, chh * .55); ctx.lineTo(x + cw * .08, chh * .44); ctx.lineTo(x + cw * .17, chh * .55); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    dot(x + cw * .2, chh * .5, fs(1.6), GREEN, a * .8);
  }
  text('FAKE HOUSES · FEATHER TREES', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('THE “SKUNKWORKS”', cw / 2, chh * .86, { size: 3.2, align: 'center', fill: AMBER, a });
}

scrollStory(P => {
  sResignation(P); sOrders(P); sPackard(P); sRoots(P); sRecorder(P); sStuff(P);
  sPearl(P); sClaremore(P); sPostcards(P); sUniverses(P); sFbi(P); sVega(P); sSkunkworks(P);
  paperTop(.6);
});
