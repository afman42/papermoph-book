/* story.js — Electroculture, unit 13 "Testimonials from France": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#14200f', DEEP = '#0d1207', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#7fae4c', GREY = '#8a94a0', PALE = '#e6e2d0';
const WOOD = '#8a6a44', GRAPE = '#7a5aa8';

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
function vineRow(y, a, lush) {
  ctx.globalAlpha = a; ctx.strokeStyle = WOOD; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(0, y); ctx.lineTo(cw, y); ctx.stroke(); ctx.globalAlpha = 1;
  const n = 7;
  for (let i = 0; i < n; i++) {
    const x = cw * (.08 + i * .14);
    ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - 1.5, y - fs(2.2), 3, fs(2.2)); ctx.globalAlpha = 1;
    dot(x, y - fs(2.6), fs(lush ? 1.7 : 1.1), lush ? GREEN : '#5a7a3a', a * .9);
    if (lush) dot(x + fs(.8), y - fs(2.1), fs(1), GREEN, a * .8);
  }
}
function grapeBunch(x, y, s, a) {
  const pts = [[0, 0], [-.5, .5], [.5, .5], [-.3, 1.05], [.3, 1.05], [0, 1.6]];
  for (const [dx, dy] of pts) dot(x + dx * s, y + dy * s, s * .42, GRAPE, a);
  dot(x, y - s * .5, s * .45, GREEN, a);
}
function tub(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.beginPath();
  ctx.moveTo(x - s, y - s * .7); ctx.lineTo(x + s, y - s * .7); ctx.lineTo(x + s * .7, y); ctx.lineTo(x - s * .7, y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - s, y - s * .4); ctx.lineTo(x + s, y - s * .4); ctx.stroke();
  ctx.globalAlpha = 1;
}
function letterSheet(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.18 + i * .13), w * .76, Math.max(1.5, h * .02));
  ctx.globalAlpha = 1;
}

function sRequest(P) {
  const a = win(P, at('request', 0), at('request', .2), at('install', 0), at('install', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  sunDisc(cw * .82, chh * .18, fs(3), a, false);
  vineRow(chh * .82, a, false);
  figure(cw * .3, chh * .82, fs(3), PALE, a);
  letterSheet(cw * .42, chh * .3, cw * .3, chh * .34, a);
  text('16 SEPT 1922', cw * .57, chh * .26, { size: 3, align: 'center', fill: AMBER, a });
  text('FLEURY D’AUBE', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: GREY, a });
  chip('THE USHER IS ASKED TO VISIT', fs(3), fs(4.5), { size: 3, a });
}
function sInstall(P) {
  const a = win(P, at('install', 0), at('install', .25), at('superb', 0), at('superb', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  vineRow(chh * .84, a, false);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('install', .15 + i * .12), at('install', .35 + i * .12)); if (t <= 0) continue;
    apparatus(cw * (.14 + i * .24), chh * .84, fs(3.2), a * t);
  }
  text('1 APRIL 1922 · “LES PRES”', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('28 APPARATUS', cw / 2, chh * .3, { size: 3.6, align: 'center', fill: GLOW, a });
  chip('28 APPARATUS IN THE VINES', fs(3), fs(4.5), { size: 3, a });
}
function sSuperb(P) {
  const a = win(P, at('superb', 0), at('superb', .25), at('bunches', 0), at('bunches', .25)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  const grow = ramp(P, at('superb', .2), at('superb', .85));
  vineRow(chh * .8, a, true);
  for (let i = 0; i < 5; i++) {
    const x = cw * (.15 + i * .18);
    dot(x, chh * (.52 - .12 * grow), fs(2.6) * (.6 + .4 * grow), GREEN, a * .85);
    dot(x + fs(1.4), chh * .6, fs(1.8), '#93c45e', a * .8);
  }
  text('“THE VEGETATION IS SUPERB”', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#d8f0b8', a });
  text('LONG SHOOTS · LARGE GREEN LEAVES', cw / 2, chh * .3, { size: 2.7, align: 'center', fill: GREY, a });
  chip('SUPERB VEGETATION', fs(3), fs(4.5), { size: 3, a });
}
function sBunches(P) {
  const a = win(P, at('bunches', 0), at('bunches', .25), at('harvest', 0), at('harvest', .25)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = WOOD; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .15, chh * .34); ctx.lineTo(cw * .85, chh * .34); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('bunches', .2 + i * .15), at('bunches', .4 + i * .15)); if (t <= 0) continue;
    grapeBunch(cw * (.28 + i * .22), chh * .42, fs(2.6), a * t);
  }
  text('35 BUNCHES COUNTED', cw / 2, chh * .78, { size: 3.4, align: 'center', fill: '#d9c8f5', a });
  text('BERRIES CLOSE AND LONG', cw / 2, chh * .87, { size: 2.8, align: 'center', fill: GREY, a });
  chip('35 BUNCHES ON A VINE', fs(3), fs(4.5), { size: 3, a });
}
function sHarvest(P) {
  const a = win(P, at('harvest', 0), at('harvest', .25), at('compare', 0), at('compare', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  vineRow(chh * .6, a, true);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('harvest', .2 + i * .14), at('harvest', .4 + i * .14)); if (t <= 0) continue;
    tub(cw * (.2 + i * .2), chh * .88, fs(3), a * t);
    grapeBunch(cw * (.2 + i * .2), chh * .72, fs(1.1), a * t);
  }
  text('924 VINES → 100 COMPORTES', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: PALE, a });
  text('2,274 PLANTS → MORE THAN 300', cw / 2, chh * .33, { size: 2.8, align: 'center', fill: GREY, a });
  chip('CROPPED IN HIS PRESENCE', fs(3), fs(4.5), { size: 3, a });
}
function sCompare(P) {
  const a = win(P, at('compare', 0), at('compare', .25), at('manure', 0), at('manure', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  // electrified side
  ctx.globalAlpha = a * .25; ctx.fillStyle = GREEN; ctx.fillRect(0, chh * .55, cw * .5, chh * .45); ctx.globalAlpha = 1;
  apparatus(cw * .25, chh * .78, fs(2.6), a);
  grapeBunch(cw * .14, chh * .5, fs(1.6), a); grapeBunch(cw * .36, chh * .5, fs(1.6), a);
  // untreated side
  ctx.globalAlpha = a * .3; ctx.fillStyle = '#4a5058'; ctx.fillRect(cw * .5, chh * .55, cw * .5, chh * .45); ctx.globalAlpha = 1;
  grapeBunch(cw * .75, chh * .52, fs(1.2), a * .7);
  text('ELECTRIFIED', cw * .25, chh * .24, { size: 3, align: 'center', fill: '#d8f0b8', a });
  text('2,000 VINES → 199', cw * .75, chh * .24, { size: 3, align: 'center', fill: GREY, a });
  text('SAME PERSON · SAME MANNER', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: GREY, a });
  chip('SUPERIOR TO THE COMPARATIVE LAND', fs(3), fs(4.5), { size: 3, a });
}
function sManure(P) {
  const a = win(P, at('manure', 0), at('manure', .25), at('signed', 0), at('signed', .25)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  vineRow(chh * .62, a, true);
  apparatus(cw * .3, chh * .62, fs(2.8), a);
  // manure heap crossed out
  ctx.globalAlpha = a; ctx.fillStyle = '#6b5636'; ctx.beginPath();
  ctx.moveTo(cw * .58, chh * .86); ctx.lineTo(cw * .72, chh * .7); ctx.lineTo(cw * .86, chh * .86); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .56, chh * .88); ctx.lineTo(cw * .88, chh * .68); ctx.moveTo(cw * .56, chh * .68); ctx.lineTo(cw * .88, chh * .88); ctx.stroke(); ctx.globalAlpha = 1;
  text('MANURED PLOTS BEATEN', cw * .72, chh * .3, { size: 3, align: 'center', fill: RED, a });
  text('NO MANURE AT ALL', cw * .3, chh * .3, { size: 3, align: 'center', fill: '#d8f0b8', a });
  chip('UNMANURED, AND SUPERIOR', fs(3), fs(4.5), { size: 3, a });
}
function sSigned(P) {
  const a = ramp(P, at('signed', 0), at('signed', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  letterSheet(cw * .28, chh * .22, cw * .44, chh * .52, a);
  const sign = ramp(P, at('signed', .25), at('signed', .7));
  ctx.globalAlpha = a; ctx.strokeStyle = '#2b2520'; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .36, chh * .66);
  ctx.bezierCurveTo(cw * (.36 + .1 * sign), chh * .6, cw * (.46 + .08 * sign), chh * .72, cw * (.36 + .28 * sign), chh * .66);
  ctx.stroke(); ctx.globalAlpha = 1;
  text('J. BOYER, USHER, NARBONNE', cw / 2, chh * .84, { size: 3, align: 'center', fill: AMBER, a });
  chip('SIGNED AT NARBONNE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sRequest(P); sInstall(P); sSuperb(P); sBunches(P);
  sHarvest(P); sCompare(P); sManure(P); sSigned(P);
  paperTop(.6);
});
