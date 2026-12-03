/* story.js — Electroculture, unit 16 "Closing: Price, Agents and Electrified Seeds": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#14200f', DEEP = '#0d1207', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#7fae4c', GREY = '#8a94a0', PALE = '#e6e2d0';
const WOOD = '#8a6a44', GRAPE = '#7a5aa8', COIN = '#d9a93d';

function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function sunDisc(x, y, r, a, dim) {
  dot(x, y, r, AMBER, a * (dim ? .35 : .95));
  ring(x, y, r * 1.25, AMBER, 2, a * (dim ? .25 : .6));
}
function apparatus(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - s * .06, y - s * 2.2, s * .12, s * 2.2);
  ctx.strokeStyle = GLOW; ctx.lineWidth = Math.max(1.5, s * .08); ctx.beginPath();
  ctx.moveTo(x, y - s * 2.2); ctx.lineTo(x, y - s * 2.7); ctx.stroke();
  ctx.globalAlpha = 1;
  dot(x, y - s * 2.7, s * .16, GLOW, a);
}
function treeDraw(x, y, s, a, old) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - s * .07, y - s * .7, s * .14, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.3, s * .6, old ? '#8a8a5a' : GREEN, a * .9);
  dot(x - s * .45, y - s * 1, s * .4, old ? '#7a7a4e' : '#93c45e', a * .8);
  dot(x + s * .45, y - s * 1, s * .4, old ? '#8a8a5a' : GREEN, a * .8);
  if (!old) {
    dot(x - s * .3, y - s * 1.2, s * .13, '#c94f3d', a);
    dot(x + s * .25, y - s * 1.45, s * .13, '#c94f3d', a);
  }
}
function seedSprout(x, y, s, a, t) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - s * .5, y - s * .15, s, s * .3);
  ctx.strokeStyle = GREEN; ctx.lineWidth = Math.max(1.5, s * .1); ctx.beginPath();
  ctx.moveTo(x, y - s * .15); ctx.lineTo(x, y - s * .15 - s * .7 * t); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x - s * .3 * t, y - s * .15 - s * .7 * t, s * .28 * t, GREEN, a);
  dot(x + s * .3 * t, y - s * .15 - s * .7 * t, s * .28 * t, '#93c45e', a);
}
function boltMark(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GLOW; ctx.beginPath();
  ctx.moveTo(x + s * .2, y - s); ctx.lineTo(x - s * .35, y + s * .15); ctx.lineTo(x + s * .05, y + s * .15);
  ctx.lineTo(x - s * .2, y + s); ctx.lineTo(x + s * .35, y - s * .15); ctx.lineTo(x - s * .05, y - s * .15);
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function coinDisc(x, y, r, a) {
  dot(x, y, r, COIN, a);
  ring(x, y, r * .8, '#8a6a1d', 2, a);
}

function sPrice(P) {
  const a = win(P, at('price', 0), at('price', .2), at('agents', 0), at('agents', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  apparatus(cw * .3, chh * .84, fs(3.6), a);
  coinDisc(cw * .62, chh * .42, fs(4), a);
  text('£6', cw * .62, chh * .42, { size: 3.6, align: 'center', fill: '#3a2c08', a });
  text('PACKED FREE ON RAIL PERTH', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('CASH WITH ORDER', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: GREY, a });
  chip('THE APPARATUS COSTS £6', fs(3), fs(4.5), { size: 3, a });
}
function sAgents(P) {
  const a = win(P, at('agents', 0), at('agents', .25), at('wireless', 0), at('wireless', .25)); if (a <= 0) return;
  bg('#12202a', DEEP);
  // abstract map blobs with agent pins
  ctx.globalAlpha = a * .8; ctx.fillStyle = '#2c3a44';
  ctx.beginPath(); ctx.ellipse(cw * .3, chh * .48, cw * .2, chh * .16, -.3, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cw * .72, chh * .58, cw * .16, chh * .13, .4, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  const pins = [[.22, .42], [.38, .55], [.68, .52], [.78, .64]];
  for (let i = 0; i < pins.length; i++) {
    const t = ramp(P, at('agents', .2 + i * .12), at('agents', .4 + i * .12)); if (t <= 0) continue;
    dot(cw * pins[i][0], chh * pins[i][1], fs(1), AMBER, a * t);
    ring(cw * pins[i][0], chh * pins[i][1], fs(1.8), AMBER, 1.5, a * t);
  }
  text('ALEX. TROUCHET & SON', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: PALE, a });
  text('FORREST PLACE, PERTH', cw / 2, chh * .29, { size: 2.8, align: 'center', fill: GREY, a });
  text('SOLE AGENTS', cw / 2, chh * .9, { size: 3, align: 'center', fill: AMBER, a });
  chip('TWELVE TERRITORIES', fs(3), fs(4.5), { size: 3, a });
}
function sWireless(P) {
  const a = win(P, at('wireless', 0), at('wireless', .25), at('yields', 0), at('yields', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  apparatus(cw * .5, chh * .84, fs(3.4), a);
  const wave = ramp(P, at('wireless', .2), at('wireless', .85));
  for (let i = 0; i < 3; i++) ring(cw * .5, chh * .84 - fs(9.2), fs(2 + i * 2.4) * (.5 + .5 * wave), GLOW, 2, a * (.8 - i * .2));
  boltMark(cw * .5, chh * .3, fs(2.4), a);
  text('GROWS EVERYTHING BY WIRELESS', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('MONEY-MAKER · MONEY-SAVER', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('A NEW SCIENTIFIC PROGRESS', fs(3), fs(4.5), { size: 3, a });
}
function sYields(P) {
  const a = win(P, at('yields', 0), at('yields', .25), at('quality', 0), at('quality', .25)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  const grow = ramp(P, at('yields', .2), at('yields', .85));
  for (let i = 0; i < 5; i++) {
    const x = cw * (.12 + i * .19);
    ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
    ctx.moveTo(x, chh * .86); ctx.lineTo(x, chh * .86 - fs(2 + 4 * grow)); ctx.stroke(); ctx.globalAlpha = 1;
    dot(x, chh * .86 - fs(2 + 4 * grow), fs(1), AMBER, a);
  }
  text('+100 TO 200 PER CENT', cw / 2, chh * .22, { size: 3.4, align: 'center', fill: AMBER, a });
  text('FERTILIZERS ELIMINATED', cw / 2, chh * .32, { size: 2.9, align: 'center', fill: '#d8f0b8', a });
  chip('CLAIMS 1 AND 2', fs(3), fs(4.5), { size: 3, a });
}
function sQuality(P) {
  const a = win(P, at('quality', 0), at('quality', .25), at('protection', 0), at('protection', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = WOOD; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .15, chh * .36); ctx.lineTo(cw * .85, chh * .36); ctx.stroke(); ctx.globalAlpha = 1;
  const pts = [[0, 0], [-.5, .5], [.5, .5], [-.3, 1.05], [.3, 1.05], [0, 1.6]];
  for (const [dx, dy] of pts) dot(cw * .35 + dx * fs(2.4), chh * .44 + dy * fs(2.4), fs(1), GRAPE, a);
  dot(cw * .68, chh * .56, fs(2.2), '#c94f3d', a);
  dot(cw * .8, chh * .66, fs(1.6), AMBER, a);
  text('BETTER · LARGER · SWEETER', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('NO SULPHURING OF VINES', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: GREY, a });
  chip('CLAIMS 3 AND 4', fs(3), fs(4.5), { size: 3, a });
}
function sProtection(P) {
  const a = win(P, at('protection', 0), at('protection', .25), at('labour', 0), at('labour', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const heal = ramp(P, at('protection', .3), at('protection', .85));
  treeDraw(cw * .32, chh * .84, fs(6.5), a, heal < .5);
  apparatus(cw * .62, chh * .84, fs(2.6), a);
  // insect mark crossed out
  dot(cw * .8, chh * .4, fs(1.2), RED, a * (1 - heal * .6));
  ctx.globalAlpha = a * (1 - heal * .4); ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .74, chh * .46); ctx.lineTo(cw * .86, chh * .34); ctx.moveTo(cw * .74, chh * .34); ctx.lineTo(cw * .86, chh * .46); ctx.stroke(); ctx.globalAlpha = 1;
  text('PARASITES DESTROYED', cw * .5, chh * .2, { size: 3, align: 'center', fill: RED, a });
  text('OLD TREES REJUVENATED', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: '#d8f0b8', a });
  chip('CLAIMS 5 TO 7', fs(3), fs(4.5), { size: 3, a });
}
function sLabour(P) {
  const a = win(P, at('labour', 0), at('labour', .25), at('humidity', 0), at('humidity', .25)); if (a <= 0) return;
  bg('#2a2410', DEEP);
  sunDisc(cw * .82, chh * .2, fs(3), a, false);
  const dry = ramp(P, at('labour', .2), at('labour', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#c9b98a'; ctx.fillRect(0, chh * .8, cw, chh * .2); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) {
    const x = cw * (.14 + i * .2);
    dot(x, chh * .68, fs(1.5), GREEN, a * (.5 + .5 * dry));
    dot(x + fs(1), chh * .72, fs(1.1), '#93c45e', a * (.5 + .5 * dry));
  }
  text('LABOUR ECONOMISED', cw * .38, chh * .24, { size: 3, align: 'center', fill: PALE, a });
  text('EARLY MARKET', cw * .38, chh * .33, { size: 3.2, align: 'center', fill: AMBER, a });
  text('DROUGHT REGIONS', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: GREY, a });
  chip('CLAIMS 8 TO 10', fs(3), fs(4.5), { size: 3, a });
}
function sHumidity(P) {
  const a = win(P, at('humidity', 0), at('humidity', .25), at('seeds', 0), at('seeds', .25)); if (a <= 0) return;
  bg('#12202a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c2114'; ctx.fillRect(0, chh * .72, cw, chh * .28); ctx.globalAlpha = 1;
  const moist = ramp(P, at('humidity', .25), at('humidity', .85));
  ctx.globalAlpha = a * moist * .8; ctx.fillStyle = GLOW; ctx.fillRect(0, chh * .72, cw, chh * .1); ctx.globalAlpha = 1;
  apparatus(cw * .5, chh * .72, fs(3), a);
  boltMark(cw * .78, chh * .3, fs(2.2), a);
  text('HUMIDITY TO THE SOIL', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: GLOW, a });
  text('NO RAIN NEEDED · NO BATTERIES', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: GREY, a });
  chip('CLAIM 11: ITS OWN ELECTRICITY', fs(3), fs(4.5), { size: 3, a });
}
function sSeeds(P) {
  const a = ramp(P, at('seeds', 0), at('seeds', .3)); if (a <= 0) return;
  bg('#1a2c10', DEEP);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('seeds', .2 + i * .1), at('seeds', .5 + i * .1));
    seedSprout(cw * (.16 + i * .2), chh * .76, fs(3.4), a, t);
  }
  coinDisc(cw * .86, chh * .3, fs(2.6), a);
  text('10/-', cw * .86, chh * .3, { size: 2.4, align: 'center', fill: '#3a2c08', a });
  text('ELECTRIFY YOUR SEEDS', cw * .42, chh * .2, { size: 3.2, align: 'center', fill: PALE, a });
  text('DOUBLY: 20/- PER OUNCE', cw / 2, chh * .92, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('THE SPECIALITY', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPrice(P); sAgents(P); sWireless(P); sYields(P); sQuality(P);
  sProtection(P); sLabour(P); sHumidity(P); sSeeds(P);
  paperTop(.6);
});
