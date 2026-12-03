/* story.js — Palestine Speaks, "Laith Al-Hlou": one scene per step, drawn from P alone. */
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
function psHouse(x, y, w, h, wall, roof, a) {
  psBox(x, y, w, h, wall, a);
  ctx.globalAlpha = a; ctx.fillStyle = roof; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w / 2, y - h * .45); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psBox(x + w * .38, y + h * .4, w * .24, h * .6, DEEP, a * .8);
}
function psTree(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = '#5a4a3a'; ctx.lineWidth = Math.max(2, s * .18); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * 1.2); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y - s * 1.7, s * .85, OLIVE, a); dot(x - s * .6, y - s * 1.3, s * .55, OLIVE, a * .85); dot(x + s * .6, y - s * 1.3, s * .55, OLIVE, a * .85);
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
function psSheep(x, y, s, a) {
  dot(x, y, s, PALE, a); dot(x + s * .9, y - s * .2, s * .45, STONE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x - s * .5, y + s * .6); ctx.lineTo(x - s * .5, y + s * 1.3);
  ctx.moveTo(x + s * .5, y + s * .6); ctx.lineTo(x + s * .5, y + s * 1.3); ctx.stroke(); ctx.globalAlpha = 1;
}

function sLand(P) {
  const a = win(P, at('land', 0), at('land', .25), at('childhood', 0), at('childhood', .25)); if (a <= 0) return;
  psBg('#cfe0ea', SAND);
  psBox(0, chh * .72, cw, chh * .28, OLIVE, a * .55);
  psHouse(cw * .3, chh * .52, cw * .16, chh * .2, PALE, TERRA, a);
  psHouse(cw * .52, chh * .56, cw * .12, chh * .16, PALE, TERRA, a * .9);
  psHouse(cw * .68, chh * .58, cw * .1, chh * .14, PALE, TERRA, a * .8);
  psTree(cw * .16, chh * .74, fs(3.2), a); psTree(cw * .84, chh * .74, fs(2.8), a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .1, chh * .8); ctx.lineTo(cw * .9, chh * .8); ctx.stroke(); ctx.globalAlpha = 1;
  const grow = ramp(P, at('land', .3), at('land', .9));
  text('TWELVE ACRES · PAPERWORK SINCE 1943', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: DEEP, a });
  text('SEVEN PEOPLE, ONE ROOM', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: TERRA, a: a * grow });
  chip('SOUTHEAST OF BETHLEHEM', fs(3), fs(4.5), { size: 3, a });
}
function sChildhood(P) {
  const a = win(P, at('childhood', 0), at('childhood', .25), at('settlers', 0), at('settlers', .25)); if (a <= 0) return;
  psBg('#d8e6ee', SAND);
  dot(cw * .82, chh * .2, fs(3), '#e8b34b', a);
  psBox(0, chh * .74, cw, chh * .26, OLIVE, a * .6);
  psTree(cw * .22, chh * .76, fs(3.6), a); psTree(cw * .68, chh * .76, fs(3), a);
  psSheep(cw * .4, chh * .68, fs(1.6), a); psSheep(cw * .55, chh * .72, fs(1.3), a);
  psFigure(cw * .3, chh * .8, fs(1.8), TERRA, a);
  text('PICNICS · ANIMALS · OPEN LAND', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: DEEP, a });
  text('A SIMPLE, HAPPY LIFE', cw / 2, chh * .9, { size: 3, align: 'center', fill: OLIVE, a });
  chip('THE DAYS THAT HAVE PASSED', fs(3), fs(4.5), { size: 3, a });
}
function sSettlers(P) {
  const a = win(P, at('settlers', 0), at('settlers', .25), at('protest', 0), at('protest', .25)); if (a <= 0) return;
  psBg('#c9c2b0', '#8f8875');
  psBox(0, chh * .74, cw, chh * .26, OLIVE, a * .45);
  const grow = ramp(P, at('settlers', .25), at('settlers', .9));
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('settlers', .25 + i * .12), at('settlers', .45 + i * .12)); if (t <= 0) continue;
    const x = cw * (.18 + i * .18);
    psBox(x, chh * .58, cw * .13, chh * .1, '#ddd6c4', a * t);
    psBox(x + cw * .02, chh * .6, cw * .03, chh * .04, DEEP, a * t);
    psFigure(x + cw * .1, chh * .72, fs(1.4), DEEP, a * t);
  }
  ctx.globalAlpha = a * grow; ctx.strokeStyle = DEEP; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .08, chh * .78); ctx.lineTo(cw * .08 + cw * .84 * grow, chh * .78); ctx.stroke(); ctx.globalAlpha = 1;
  text('1996 — TRAILERS ARRIVE', cw / 2, chh * .2, { size: 3, align: 'center', fill: DEEP, a });
  text('GRAZING LAND AND SHEEP TAKEN', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: RED, a: a * grow });
  chip('NEVER WITHOUT GUNS', fs(3), fs(4.5), { size: 3, a });
}
function sProtest(P) {
  const a = win(P, at('protest', 0), at('protest', .25), at('bulldozer', 0), at('bulldozer', .25)); if (a <= 0) return;
  psBg('#c9c2b0', SAND);
  psBox(0, chh * .76, cw, chh * .24, OLIVE, a * .5);
  for (let i = 0; i < 3; i++) {
    const x = cw * (.2 + i * .24);
    ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath();
    ctx.moveTo(x, chh * .76); ctx.lineTo(x + cw * .07, chh * .56); ctx.lineTo(x + cw * .14, chh * .76); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  const crowd = ramp(P, at('protest', .25), at('protest', .8));
  for (let i = 0; i < 8; i++) psFigure(cw * (.14 + i * .1), chh * .84, fs(1.3), TERRA, a * crowd);
  const hit = ramp(P, at('protest', .7), at('protest', .95));
  psArrow(cw * .88, chh * .5, cw * (.88 - .2 * hit), chh * .62, RED, a * hit, 3);
  text('A HUNDRED PEOPLE, TENTS UP', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: DEEP, a });
  text('THEN THE VILLAGE GAVE UP', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: RED, a: a * hit });
  chip('THE 1996 PROTEST', fs(3), fs(4.5), { size: 3, a });
}
function sBulldozer(P) {
  const a = win(P, at('bulldozer', 0), at('bulldozer', .25), at('stones', 0), at('stones', .25)); if (a <= 0) return;
  psBg('#5a6572', DEEP);
  psBox(0, chh * .78, cw, chh * .22, '#3d4a3a', a);
  // house window the family watches from
  psHouse(cw * .1, chh * .5, cw * .18, chh * .28, '#8a94a0', DEEP, a);
  psBox(cw * .15, chh * .56, cw * .08, chh * .08, '#e8b34b', a);
  const fall = ramp(P, at('bulldozer', .35), at('bulldozer', .9));
  // sheep pen collapsing
  psBox(cw * .48, chh * (.62 + .08 * fall), cw * .26, chh * .16 * (1 - .55 * fall), STONE, a);
  ctx.globalAlpha = a * fall; ctx.strokeStyle = STONE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .66); ctx.lineTo(cw * .66, chh * .74);
  ctx.moveTo(cw * .58, chh * .62); ctx.lineTo(cw * .72, chh * .72); ctx.stroke(); ctx.globalAlpha = 1;
  // bulldozer silhouette
  const bx = lerp(cw * .82, cw * .76, fall);
  psBox(bx, chh * .6, cw * .13, chh * .1, '#c98a2e', a);
  psBox(bx + cw * .02, chh * .52, cw * .06, chh * .08, '#c98a2e', a);
  dot(bx + cw * .03, chh * .72, fs(1.5), DEEP, a); dot(bx + cw * .1, chh * .72, fs(1.5), DEEP, a);
  psSheep(cw * .55, chh * .84, fs(1.2), a);
  text('LOCKED IN ONE ROOM', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('SUMMER 1997 — NO PERMIT', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('A BULLDOZER WAS COMING', fs(3), fs(4.5), { size: 3, a });
}
function sStones(P) {
  const a = win(P, at('stones', 0), at('stones', .25), at('work', 0), at('work', .25)); if (a <= 0) return;
  psBg('#cfe0ea', SAND);
  psBox(0, chh * .78, cw, chh * .22, OLIVE, a * .5);
  // pile of unused stone
  const rows = [5, 4, 3, 2];
  for (let r = 0; r < rows.length; r++) for (let i = 0; i < rows[r]; i++) {
    psBox(cw * (.28 + i * .09 + r * .045), chh * (.78 - (r + 1) * .07), cw * .08, chh * .06, '#d8cfc0', a);
  }
  psHouse(cw * .74, chh * .56, cw * .14, chh * .22, PALE, TERRA, a * .7);
  // three denied stamps
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('stones', .3 + i * .15), at('stones', .5 + i * .15)); if (t <= 0) continue;
    const x = cw * (.16 + i * .12);
    ring(x, chh * .3, fs(3), RED, 3, a * t);
    text('NO', x, chh * .315, { size: 2.4, align: 'center', fill: RED, a: a * t });
  }
  text('THREE PERMIT ATTEMPTS FAILED', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: DEEP, a });
  text('60,000 SHEKELS OF STONE, FOURTEEN YEARS', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE PILE OF MARBLE', fs(3), fs(4.5), { size: 3, a });
}
function sWork(P) {
  const a = win(P, at('work', 0), at('work', .25), at('chickens', 0), at('chickens', .25)); if (a <= 0) return;
  psBg('#8a94a0', DEEP);
  psBox(0, chh * .8, cw, chh * .2, '#2c3540', a);
  const grow = ramp(P, at('work', .25), at('work', .85));
  // path to work, then bars
  psArrow(cw * .1, chh * .62, cw * (.1 + .5 * grow), chh * .62, OLIVE, a, 3);
  psFigure(cw * (.1 + .5 * grow), chh * .68, fs(1.8), PALE, a);
  const bars = ramp(P, at('work', .6), at('work', .95));
  for (let i = 0; i < 5; i++) psBox(cw * (.66 + i * .05), chh * .3, cw * .02, chh * .44, STONE, a * bars);
  psBox(cw * .64, chh * .3, cw * .3, chh * .03, STONE, a * bars);
  psBox(cw * .64, chh * .71, cw * .3, chh * .03, STONE, a * bars);
  text('SETTLEMENT WORK, THEN ILLEGAL ENTRY', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  text('TWO MONTHS IN JAIL', cw / 2, chh * .9, { size: 3, align: 'center', fill: RED, a: a * bars });
  chip('CAUGHT THE SECOND TIME', fs(3), fs(4.5), { size: 3, a });
}
function sChickens(P) {
  const a = win(P, at('chickens', 0), at('chickens', .25), at('tower', 0), at('tower', .25)); if (a <= 0) return;
  psBg('#d8e6ee', SAND);
  psBox(0, chh * .78, cw, chh * .22, OLIVE, a * .55);
  psTree(cw * .16, chh * .8, fs(3.4), a); psTree(cw * .32, chh * .8, fs(3), a); psTree(cw * .84, chh * .8, fs(3.2), a);
  // chickens
  for (let i = 0; i < 5; i++) {
    const x = cw * (.44 + i * .07), y = chh * (.74 + (i % 2) * .04);
    dot(x, y, fs(1.1), PALE, a); dot(x + fs(1), y - fs(.8), fs(.55), PALE, a); dot(x + fs(1.5), y - fs(.7), fs(.3), TERRA, a);
  }
  // eggs
  for (let i = 0; i < 4; i++) dot(cw * (.5 + i * .04), chh * .86, fs(.6), '#e8d9b0', a);
  // oil jar
  psBox(cw * .68, chh * .58, cw * .06, chh * .16, OLIVE, a);
  psBox(cw * .695, chh * .53, cw * .03, chh * .05, OLIVE, a);
  text('40 CHICKENS · 300 OLIVE TREES', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: DEEP, a });
  text('ABOUT 100 SHEKELS A DAY', cw / 2, chh * .92, { size: 2.9, align: 'center', fill: TERRA, a });
  chip('SEVEN TO THREE IN THE GROVES', fs(3), fs(4.5), { size: 3, a });
}
function sTower(P) {
  const a = win(P, at('tower', 0), at('tower', .25), at('water', 0), at('water', .25)); if (a <= 0) return;
  psBg('#2c3540', DEEP);
  psBox(0, chh * .8, cw, chh * .2, '#232c1f', a);
  // guard tower
  const tx = cw * .7;
  psBox(tx, chh * .28, cw * .12, chh * .5, '#3d4a5a', a);
  psBox(tx - cw * .02, chh * .22, cw * .16, chh * .09, '#3d4a5a', a);
  psBox(tx + cw * .03, chh * .245, cw * .06, chh * .04, '#e8b34b', a);
  // searchlight cone
  const sweep = ramp(P, at('tower', .3), at('tower', .9));
  ctx.globalAlpha = a * .25; ctx.fillStyle = '#e8b34b'; ctx.beginPath();
  ctx.moveTo(tx + cw * .06, chh * .26); ctx.lineTo(cw * lerp(.15, .45, sweep), chh * .8); ctx.lineTo(cw * lerp(.3, .6, sweep), chh * .8); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psHouse(cw * .16, chh * .58, cw * .18, chh * .22, '#6b7c8a', DEEP, a);
  psFigure(cw * .42, chh * .82, fs(1.5), PALE, a); psFigure(cw * .47, chh * .83, fs(1), PALE, a);
  text('WATCHED FROM THE TOWER', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('LIKE PRISONERS ON OUR OWN LAND', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE CHILDREN DREAM OF BEING SHOT', fs(3), fs(4.5), { size: 2.8, a });
}
function sWater(P) {
  const a = win(P, at('water', 0), at('water', .25), at('building', 0), at('building', .25)); if (a <= 0) return;
  psBg('#b8ccd8', SAND);
  psBox(0, chh * .8, cw, chh * .2, OLIVE, a * .45);
  // settlement with pool (left, full)
  psHouse(cw * .1, chh * .44, cw * .16, chh * .2, PALE, TERRA, a);
  psBox(cw * .1, chh * .68, cw * .16, chh * .08, SKYBLUE, a);
  // dry pipe to village (right)
  const flow = ramp(P, at('water', .3), at('water', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .28, chh * .5); ctx.lineTo(cw * .72, chh * .5); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) {
    const x = cw * (.3 + i * .13 + .1 * flow);
    dot(x, chh * .5, fs(.8), SKYBLUE, a * (1 - i * .3));
  }
  // tank + bucket
  psBox(cw * .74, chh * .56, cw * .12, chh * .16, '#8a94a0', a);
  psBox(cw * .74, chh * .56, cw * .12, chh * .05 * flow, SKYBLUE, a);
  psHouse(cw * .8, chh * .58, cw * .12, chh * .22, PALE, TERRA, a * .85);
  psTree(cw * .5, chh * .82, fs(2.6), a * .6);
  text('PIPES RUN THROUGH THE SETTLEMENT FIRST', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: DEEP, a });
  text('POOLS THERE — TANKS AND BUCKETS HERE', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE BIGGEST PROBLEM IS WATER', fs(3), fs(4.5), { size: 3, a });
}
function sBuilding(P) {
  const a = win(P, at('building', 0), at('building', .25), at('hope', 0), at('hope', .25)); if (a <= 0) return;
  psBg('#c9c2b0', SAND);
  psBox(0, chh * .8, cw, chh * .2, OLIVE, a * .5);
  // house with added floor + order paper
  psHouse(cw * .3, chh * .48, cw * .22, chh * .32, PALE, TERRA, a);
  const grow = ramp(P, at('building', .3), at('building', .8));
  psBox(cw * .32, chh * (.48 - .14 * grow), cw * .18, chh * .14 * grow, '#e8dcc3', a * grow);
  // coop from a foundation
  psBox(cw * .62, chh * .66, cw * .16, chh * .14, STONE, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(cw * .6, chh * .66); ctx.lineTo(cw * .7, chh * .56); ctx.lineTo(cw * .8, chh * .66); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  // demolition order paper
  const paper = ramp(P, at('building', .55), at('building', .9));
  psBox(cw * .14, chh * .3, cw * .1, chh * .14, PALE, a * paper);
  text('ORDER', cw * .19, chh * .39, { size: 2.2, align: 'center', fill: RED, a: a * paper });
  text('A FOUNDATION BECOMES A CHICKEN COOP', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: DEEP, a });
  text('THREE YEARS WAITING FOR BULLDOZERS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: RED, a: a * paper });
  chip('WE EXPECT IT ALL THE TIME', fs(3), fs(4.5), { size: 3, a });
}
function sHope(P) {
  const a = ramp(P, at('hope', 0), at('hope', .3)); if (a <= 0) return;
  psBg('#d8e6ee', '#e8dcc3');
  dot(cw * .5, chh * .3, fs(4), '#e8b34b', a);
  psBox(0, chh * .76, cw, chh * .24, OLIVE, a * .6);
  psTree(cw * .2, chh * .78, fs(3.4), a); psTree(cw * .8, chh * .78, fs(3.4), a);
  psHouse(cw * .42, chh * .56, cw * .16, chh * .2, PALE, TERRA, a);
  const grow = ramp(P, at('hope', .25), at('hope', .9));
  psFigure(cw * .36, chh * .84, fs(1.7), TERRA, a);
  psFigure(cw * .63, chh * .84, fs(1.7), OLIVE, a);
  psFigure(cw * (.5 - .04 * grow), chh * .86, fs(1), DEEP, a);
  psFigure(cw * (.5 + .04 * grow), chh * .86, fs(.9), DEEP, a);
  // open book for the children
  const bx = cw * .5, by = chh * .62;
  ctx.globalAlpha = a * grow; ctx.fillStyle = PALE; ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx - fs(3), by - fs(1)); ctx.lineTo(bx - fs(3), by + fs(1.4)); ctx.lineTo(bx, by + fs(2.4));
  ctx.lineTo(bx + fs(3), by + fs(1.4)); ctx.lineTo(bx + fs(3), by - fs(1)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('WE LOVE THIS LIFE', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: DEEP, a });
  text('SAFETY, SCHOOL, UNIVERSITY', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: OLIVE, a: a * grow });
  chip('KNOWLEDGE REMAINS', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sLand(P); sChildhood(P); sSettlers(P); sProtest(P); sBulldozer(P); sStones(P);
  sWork(P); sChickens(P); sTower(P); sWater(P); sBuilding(P); sHope(P);
  paperTop(.6);
});
