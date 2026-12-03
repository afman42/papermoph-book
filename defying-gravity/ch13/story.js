/* story.js — Defying Gravity, Chapter 11 "A Push, Not A Pull": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function clockFace(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function sunDisc(x, y, r, a, dim) {
  dot(x, y, r, AMBER, a * (dim ? .35 : .95));
  ring(x, y, r * 1.25, AMBER, 2, a * (dim ? .25 : .6));
}
function stars(a, seed, n) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) dot(r() * cw, r() * chh * .7, fs(.35), PALE, a * (.3 + .6 * r()));
}
function capacitor(x, y, w, h, a, glow) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d';
  ctx.fillRect(x - w / 2, y - h / 2, w * .18, h); ctx.fillRect(x + w * .32, y - h / 2, w * .18, h);
  ctx.globalAlpha = 1;
  dot(x - w * .41, y, fs(.9), RED, a); dot(x + w * .41, y, fs(.9), GLOW, a);
  if (glow > 0) {
    ctx.globalAlpha = a * glow; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(x - w * .3, y - h * .3); ctx.lineTo(x + w * .3, y - h * .1);
    ctx.moveTo(x - w * .3, y + h * .1); ctx.lineTo(x + w * .3, y + h * .3); ctx.stroke(); ctx.globalAlpha = 1;
  }
}
function tube(x, y, s, a, tilt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  ctx.globalAlpha = a; ctx.strokeStyle = '#cfe8f2'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(0, 0, s * 1.6, s, 0, 0, 7); ctx.stroke();
  ctx.fillStyle = RED; ctx.fillRect(-s * 1.3, -s * .3, s * .5, s * .6);
  ctx.fillStyle = GLOW; ctx.fillRect(s * .9, -s * .12, s * .35, s * .24);
  ctx.globalAlpha = 1; ctx.restore();
}
function ship(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.beginPath();
  ctx.moveTo(x - s * 2, y); ctx.lineTo(x + s * 2, y); ctx.lineTo(x + s * 1.4, y + s * .7); ctx.lineTo(x - s * 1.4, y + s * .7); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .5, y - s * .8, s, s * .8); ctx.globalAlpha = 1;
}
function orbit(x, y, rx, ry, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, -.3, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
}

function sHeadline(P) {
  const a = win(P, at('headline', 0), at('headline', .25), at('theory', 0), at('theory', .25)); if (a <= 0) return;
  bg('#141a20', DEEP);
  const unfold = ramp(P, at('headline', .15), at('headline', .6));
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .18, chh * .22, cw * .64 * unfold, chh * .52); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * unfold; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .22, chh * .27, cw * .56, chh * .07); ctx.globalAlpha = 1;
  text('GRAVITY IS A PUSH', cw / 2, chh * .43, { size: 3.4, align: 'center', fill: '#20262e', a: a * unfold });
  text('NOT A PULL', cw / 2, chh * .53, { size: 3.4, align: 'center', fill: '#20262e', a: a * unfold });
  text('LOS ANGELES EVENING EXPRESS', cw / 2, chh * .82, { size: 2.7, align: 'center', fill: GREY, a });
  chip('MAY 26, 1924', fs(3), fs(4.5), { size: 3, a });
}
function sTheory(P) {
  const a = win(P, at('theory', 0), at('theory', .25), at('xray', 0), at('xray', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 31, 30);
  dot(cw * .5, chh * .48, fs(4), GLOW, a * .9);
  const push = ramp(P, at('theory', .2), at('theory', .85));
  for (let i = 0; i < 8; i++) { const ang = i * .785; const r1 = fs(9), r2 = fs(9 - 3.5 * push); ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cw * .5 + Math.cos(ang) * r1, chh * .48 + Math.sin(ang) * r1 * .8); ctx.lineTo(cw * .5 + Math.cos(ang) * r2, chh * .48 + Math.sin(ang) * r2 * .8); ctx.stroke(); ctx.globalAlpha = 1; }
  text('PUSHED FROM ALL DIRECTIONS', cw / 2, chh * .8, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('NOT DRAWN, AS NEWTON HELD', cw / 2, chh * .89, { size: 2.6, align: 'center', fill: GREY, a });
  chip('ETHER WAVES PUSH', fs(3), fs(4.5), { size: 3, a });
}
function sXray(P) {
  const a = win(P, at('xray', 0), at('xray', .25), at('battleship', 0), at('battleship', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  tube(cw * .3, chh * .42, fs(3), a, 0);
  const bend = ramp(P, at('xray', .25), at('xray', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .42, chh * .42); ctx.quadraticCurveTo(cw * .62, chh * .42, cw * .88, chh * (.42 - .18 * bend)); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .5; ctx.strokeStyle = GREY; ctx.lineWidth = 1.5; ctx.setLineDash([4, 6]); ctx.beginPath();
  ctx.moveTo(cw * .42, chh * .42); ctx.lineTo(cw * .88, chh * .42); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('IF THE RAY BENDS…', cw / 2, chh * .72, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('DEFLECTING THE X-RAY', fs(3), fs(4.5), { size: 3, a });
}
function sBattleship(P) {
  const a = win(P, at('battleship', 0), at('battleship', .25), at('wires', 0), at('wires', .25)); if (a <= 0) return;
  bg('#0e1a24', DEEP);
  const lift = ramp(P, at('battleship', .25), at('battleship', .85));
  ctx.globalAlpha = a; ctx.fillStyle = '#223a4a'; ctx.fillRect(0, chh * .68, cw, chh * .32); ctx.globalAlpha = 1;
  ship(cw * .5, chh * (.62 - .3 * lift), fs(4.4), a);
  ctx.globalAlpha = a * lift; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .3, chh * .62); ctx.lineTo(cw * .36, chh * .44); ctx.moveTo(cw * .7, chh * .62); ctx.lineTo(cw * .64, chh * .44); ctx.stroke(); ctx.globalAlpha = 1;
  text('OUT OF THE SEA, ONTO DRY LAND', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('LIFT A BATTLESHIP', fs(3), fs(4.5), { size: 3, a });
}
function sWires(P) {
  const a = win(P, at('wires', 0), at('wires', .25), at('photo', 0), at('photo', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.beginPath(); ctx.ellipse(cw * .5, chh * .52, cw * .4, chh * .26, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  const spread = ramp(P, at('wires', .2), at('wires', .85));
  dot(cw * .18, chh * .48, fs(1.2), AMBER, a);
  dot(cw * .84, chh * .44, fs(1.2), AMBER, a * spread);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .18, chh * .48); ctx.quadraticCurveTo(cw * .5, chh * .3, cw * (.18 + .66 * spread), chh * .48 - chh * .04 * spread); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('LOS ANGELES → NEW YORK → ZANESVILLE', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('COAST TO COAST', fs(3), fs(4.5), { size: 3, a });
}
function sPhoto(P) {
  const a = win(P, at('photo', 0), at('photo', .25), at('tube', 0), at('tube', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .28, chh * .2, cw * .44, chh * .5); ctx.globalAlpha = 1;
  figure(cw * .42, chh * .62, fs(2.6), '#39424d', a);
  tube(cw * .6, chh * .44, fs(2), a, -.2);
  text('“DEFLECTS THE X-RAY”', cw / 2, chh * .79, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('BUT THE KEY WORD IS DEFLECT', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE ONLY PHOTOGRAPH', fs(3), fs(4.5), { size: 3, a });
}
function sTube(P) {
  const a = win(P, at('tube', 0), at('tube', .25), at('balance', 0), at('balance', .25)); if (a <= 0) return;
  bg('#101a20', DEEP);
  tube(cw * .5, chh * .44, fs(5), a, 0);
  text('BIG −', cw * .3, chh * .66, { size: 2.8, align: 'center', fill: RED, a });
  text('SMALL +', cw * .7, chh * .66, { size: 2.8, align: 'center', fill: GLOW, a });
  text('HIGHLY ASYMMETRICAL ELECTRODES', cw / 2, chh * .8, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE COOLIDGE TUBE', fs(3), fs(4.5), { size: 3, a });
}
function sBalance(P) {
  const a = win(P, at('balance', 0), at('balance', .25), at('thrust', 0), at('thrust', .25)); if (a <= 0) return;
  bg('#121a24', DEEP); stars(a, 32, 20);
  const aim = ramp(P, at('balance', .2), at('balance', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = '#39424d'; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .58); ctx.lineTo(cw * .38, chh * .86); ctx.moveTo(cw * .5, chh * .58); ctx.lineTo(cw * .62, chh * .86); ctx.stroke(); ctx.globalAlpha = 1;
  tube(cw * .5, chh * .44, fs(3.4), a, -.5 + aim);
  text('POINTED EVERYWHERE. NOTHING VARIED.', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('MOUNTED LIKE A TELESCOPE', fs(3), fs(4.5), { size: 3, a });
}
function sThrust(P) {
  const a = win(P, at('thrust', 0), at('thrust', .25), at('mass', 0), at('mass', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  const push2 = ramp(P, at('thrust', .25), at('thrust', .85));
  tube(cw * (.34 + .2 * push2), chh * .44, fs(3.6), a, -.08 * push2);
  ctx.globalAlpha = a * push2; ctx.strokeStyle = GLOW; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .44); ctx.lineTo(cw * (.2 + .1 * push2), chh * .44); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .14, chh * .58, cw * .72, chh * .03); ctx.globalAlpha = 1;
  text('THE TUBE GENERATED A THRUST', cw / 2, chh * .74, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('NOT FROM THE X-RAYS — FROM THE VOLTAGE', cw / 2, chh * .83, { size: 2.6, align: 'center', fill: GREY, a });
  chip('AS IF IT WANTED TO MOVE', fs(3), fs(4.5), { size: 3, a });
}
function sMass(P) {
  const a = win(P, at('mass', 0), at('mass', .25), at('mars', 0), at('mars', .25)); if (a <= 0) return;
  bg('#121420', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = '#c8ccd2'; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .2); ctx.lineTo(cw * .5, chh * .5); ctx.moveTo(cw * .26, chh * .3); ctx.lineTo(cw * .74, chh * .3); ctx.stroke(); ctx.globalAlpha = 1;
  const tip = ramp(P, at('mass', .3), at('mass', .8));
  ctx.globalAlpha = a; ctx.fillStyle = GLOW; ctx.fillRect(cw * .2, chh * (.3 + .05 * tip), cw * .12, chh * .08); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = GREY; ctx.fillRect(cw * .68, chh * (.3 - .02 * tip), cw * .12, chh * .08); ctx.globalAlpha = 1;
  text('ELECTRICITY TOUCHING WEIGHT', cw / 2, chh * .68, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('A RADICAL DEPARTURE', cw / 2, chh * .77, { size: 2.7, align: 'center', fill: GREY, a });
  chip('A MASS FORCE', fs(3), fs(4.5), { size: 3, a });
}
function sMars(P) {
  const a = win(P, at('mars', 0), at('mars', .25), at('denison', 0), at('denison', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 33, 40);
  dot(cw * .72, chh * .3, fs(3.4), RED, a * .9);
  ring(cw * .72, chh * .3, fs(4.4), RED, 1.8, a * .6);
  dot(cw * .22, chh * .66, fs(2.6), GLOW, a);
  const arc = ramp(P, at('mars', .25), at('mars', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .22, chh * .66); ctx.quadraticCurveTo(cw * .45, chh * .3, cw * (.22 + .5 * arc), chh * (.66 - .36 * arc)); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('CONTROL OF GRAVITATION…', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('MARS IN A FEW YEARS, HE SAID', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: GREY, a });
  chip('A VISIT TO MARS', fs(3), fs(4.5), { size: 3, a });
}
function sDenison(P) {
  const a = ramp(P, at('denison', 0), at('denison', .3)); if (a <= 0) return;
  bg('#14202a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.beginPath(); ctx.moveTo(0, chh); ctx.quadraticCurveTo(cw * .5, chh * .55, cw, chh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .42, chh * .52, cw * .16, chh * .14); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = '#c8ccd2'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .52); ctx.lineTo(cw * .58, chh * .4); ctx.stroke(); ctx.globalAlpha = 1;
  stars(a, 34, 25);
  text('DENISON UNIVERSITY, GRANVILLE', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('AND DR. PAUL ALFRED BIEFELD', cw / 2, chh * .29, { size: 2.7, align: 'center', fill: GREY, a });
  chip('HOME TO OHIO', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sHeadline(P); sTheory(P); sXray(P); sBattleship(P); sWires(P); sPhoto(P); sTube(P); sBalance(P); sThrust(P); sMass(P); sMars(P); sDenison(P);
  paperTop(.6);
});
