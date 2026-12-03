/* story.js — Defying Gravity, Chapter 34 "The Caroline Group": one scene per step, drawn from P alone. */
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
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 40; i++) dot(r() * cw, r() * chh * .5, fs(.18), PALE, a * .6);
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function dish(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.arc(x, y, s, .35, 2.8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s * .7, y + s * 1.1); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x + s * .2, y + s * .3, fs(.5), col, a);
}
function envelope(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w / 2, y + h * .55); ctx.lineTo(x + w, y); ctx.stroke(); ctx.globalAlpha = 1;
}

function sAlice(P) {
  const a = win(P, at('alice', 0), at('alice', .25), at('morphed', 0), at('morphed', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 5);
  const t = ramp(P, at('alice', .2), at('alice', .85));
  ring(cw * .5, chh * .46, fs(3 + 3 * t), GLOW, 2.5, a * .8);
  ring(cw * .5, chh * .46, fs(5 + 3 * t), GLOW, 2, a * .4);
  figure(cw * .5, chh * (.52 + .1 * t), fs(2.2), AMBER, a);
  text('DOWN THE RABBIT HOLE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('RATHER CURIOUS, THIS SORT OF LIFE', fs(3), fs(4.5), { size: 3, a });
}

function sMorphed(P) {
  const a = win(P, at('morphed', 0), at('morphed', .25), at('protect', 0), at('protect', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .2, chh * .3, cw * .24, chh * .3, a);
  doc(cw * .56, chh * .3, cw * .24, chh * .3, a);
  const t = ramp(P, at('morphed', .3), at('morphed', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .45); ctx.lineTo(cw * (.44 + .12 * t), chh * .45); ctx.stroke(); ctx.globalAlpha = 1;
  text('A SIMPLE STORY NO LONGER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('MYSTERIES OF THE CENTURY ITSELF', fs(3), fs(4.5), { size: 3, a });
}

function sProtect(P) {
  const a = win(P, at('protect', 0), at('protect', .25), at('sigint', 0), at('sigint', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  const t = ramp(P, at('protect', .2), at('protect', .85));
  dot(cw * .5, chh * .46, fs(1.6), AMBER, a);
  ctx.globalAlpha = a * (.4 + .6 * t); ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cw * .5, chh * .46, fs(5), 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .5; ctx.strokeStyle = GREEN; ctx.lineWidth = 2; ctx.beginPath();
  ctx.arc(cw * .5, chh * .46, fs(7), 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  text('PRESERVED, NOT BURIED', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PROTECT AND PRESERVE', fs(3), fs(4.5), { size: 3, a });
}

function sSigint(P) {
  const a = win(P, at('sigint', 0), at('sigint', .25), at('zimmerman', 0), at('zimmerman', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  dish(cw * .3, chh * .42, fs(5), GLOW, a);
  const t = ramp(P, at('sigint', .2), at('sigint', .85));
  for (let i = 0; i < 3; i++) ring(cw * (.55 + .12 * i), chh * .4, fs(1.2 + i * .8) * (0.5 + t), GLOW, 2, a * .7);
  figure(cw * .82, chh * .82, fs(2.2), PALE, a);
  text('INTERCEPTING THE AIRWAVES', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ROOM 40 · BLINKER HALL', fs(3), fs(4.5), { size: 3, a });
}

function sZimmerman(P) {
  const a = win(P, at('zimmerman', 0), at('zimmerman', .25), at('roosevelt', 0), at('roosevelt', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  const t = ramp(P, at('zimmerman', .25), at('zimmerman', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .38, chh * .62); ctx.lineTo(cw * (.38 + .24 * t), chh * .62); ctx.stroke(); ctx.globalAlpha = 1;
  text('FEBRUARY 1917', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE ZIMMERMAN TELEGRAM', fs(3), fs(4.5), { size: 3, a });
}

function sRoosevelt(P) {
  const a = win(P, at('roosevelt', 0), at('roosevelt', .25), at('blackchamber', 0), at('blackchamber', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 8);
  waves(chh * .68, a);
  const t = ramp(P, at('roosevelt', .2), at('roosevelt', .85));
  dot(cw * (.2 + .55 * t), chh * .5, fs(1.4), AMBER, a);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .5); ctx.lineTo(cw * (.2 + .55 * t), chh * .5); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  figure(cw * .82, chh * .82, fs(2.2), PALE, a);
  text('ENGLAND, 1918', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ROOSEVELT MEETS HALL', fs(3), fs(4.5), { size: 3, a });
}

function sBlackchamber(P) {
  const a = win(P, at('blackchamber', 0), at('blackchamber', .25), at('gentlemen', 0), at('gentlemen', .25)); if (a <= 0) return;
  bg('#14141c', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c2c38'; ctx.fillRect(cw * .36, chh * .24, cw * .28, chh * .52); ctx.globalAlpha = 1;
  const t = ramp(P, at('blackchamber', .2), at('blackchamber', .8));
  for (let i = 0; i < 4; i++) dot(cw * (.42 + (i % 2) * .12), chh * (.34 + Math.floor(i / 2) * .16), fs(.7), AMBER, a * (.3 + .7 * t));
  dish(cw * .5, chh * .16, fs(2.4), GLOW, a);
  text('MIDTOWN MANHATTAN', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE BLACK CHAMBER', fs(3), fs(4.5), { size: 3, a });
}

function sGentlemen(P) {
  const a = win(P, at('gentlemen', 0), at('gentlemen', .25), at('twilight', 0), at('twilight', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  envelope(cw * .34, chh * .36, cw * .32, chh * .2, a);
  const t = ramp(P, at('gentlemen', .3), at('gentlemen', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .36, chh * .38); ctx.lineTo(cw * (.36 + .28 * t), chh * (.38 + .16 * t));
  ctx.moveTo(cw * .64, chh * .38); ctx.lineTo(cw * (.64 - .28 * t), chh * (.38 + .16 * t)); ctx.stroke(); ctx.globalAlpha = 1;
  text('MARCH 1929', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('GENTLEMEN DO NOT READ EACH OTHER’S MAIL', fs(3), fs(4.5), { size: 3, a });
}

function sTwilight(P) {
  const a = win(P, at('twilight', 0), at('twilight', .25), at('prouty', 0), at('prouty', .25)); if (a <= 0) return;
  bg('#1c1a14', DEEP);
  const pts = [[.2, .35], [.42, .55], [.6, .3], [.78, .5], [.5, .72], [.3, .68]];
  const t = ramp(P, at('twilight', .2), at('twilight', .85));
  ctx.globalAlpha = a * .6; ctx.strokeStyle = GREY; ctx.lineWidth = 1.5; ctx.beginPath();
  for (let i = 0; i < pts.length - 1; i++) { ctx.moveTo(cw * pts[i][0], chh * pts[i][1]); ctx.lineTo(cw * pts[i + 1][0], chh * pts[i + 1][1]); }
  ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < pts.length; i++) { const tt = ramp(P, at('twilight', .15 + i * .08), at('twilight', .3 + i * .08)); dot(cw * pts[i][0], chh * pts[i][1], fs(.8), AMBER, a * tt); }
  text('PRIVATE NETWORKS FILL THE VOID', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE TWILIGHT ZONE', fs(3), fs(4.5), { size: 3, a });
}

function sProuty(P) {
  const a = win(P, at('prouty', 0), at('prouty', .25), at('trust', 0), at('trust', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('prouty', .2 + i * .15), at('prouty', .4 + i * .15));
    ctx.globalAlpha = a * (.25 + .25 * i) * t; ctx.fillStyle = '#2c3a44';
    ctx.fillRect(cw * (.2 + i * .06), chh * (.3 + i * .1), cw * (.6 - i * .12), chh * (.4 - i * .1)); ctx.globalAlpha = 1;
  }
  dot(cw * .5, chh * .5, fs(1.4), GLOW, a);
  text('STATELESS, INSIDE THE VEILS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE SECRET TEAM', fs(3), fs(4.5), { size: 3, a });
}

function sTrust(P) {
  const a = ramp(P, at('trust', 0), at('trust', .3)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 12);
  const t = ramp(P, at('trust', .2), at('trust', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = '#e8e2d0'; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .12, chh * .55); ctx.lineTo(cw * (.12 + .3 * t), chh * .55); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.setLineDash([6, 6]); ctx.beginPath();
  ctx.moveTo(cw * .58, chh * .55); ctx.lineTo(cw * (.58 + .3 * t), chh * .55); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('FACTS', cw * .27, chh * .46, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('INTUITION', cw * .73, chh * .46, { size: 2.8, align: 'center', fill: GLOW, a });
  text('NO GOING HOME AGAIN', cw / 2, chh * .74, { size: 3.2, align: 'center', fill: AMBER, a });
  chip('NEVER CONFUSE THE TWO', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sAlice(P); sMorphed(P); sProtect(P); sSigint(P); sZimmerman(P); sRoosevelt(P);
  sBlackchamber(P); sGentlemen(P); sTwilight(P); sProuty(P); sTrust(P);
  paperTop(.6);
});
