/* story.js — Defying Gravity, Chapter 9 "On The Shoulders Of Giants": one scene per step, drawn from P alone. */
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

function sNewton(P) {
  const a = win(P, at('newton', 0), at('newton', .25), at('tremble', 0), at('tremble', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 11, 40);
  sunDisc(cw * .5, chh * .42, fs(5), a, false);
  orbit(cw * .5, chh * .42, cw * .32, chh * .16, a, PALE);
  dot(cw * .82, chh * .36, fs(1.4), GLOW, a);
  clockFace(cw * .18, chh * .2, fs(3), ramp(P, at('newton', .15), at('newton', .85)) * 2, AMBER, a);
  text('SPACE FIXED · TIME ABSOLUTE', cw / 2, chh * .74, { size: 3, align: 'center', fill: PALE, a });
  chip('NEWTON 1687', fs(3), fs(4.5), { size: 3, a });
}
function sTremble(P) {
  const a = win(P, at('tremble', 0), at('tremble', .25), at('giants', 0), at('giants', .25)); if (a <= 0) return;
  bg('#14202e', DEEP);
  const shake = ramp(P, at('tremble', .2), at('tremble', .85));
  for (let i = 0; i < 5; i++) { const x = cw * (.14 + i * .18); ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(x, chh * (.4 + (i % 2) * .02 * shake), cw * .1, chh * .4); ctx.globalAlpha = 1; }
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .1, chh * .84); ctx.lineTo(cw * .45, chh * .8); ctx.lineTo(cw * .6, chh * .86); ctx.lineTo(cw * .9, chh * .81); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .22, fs(1.2), GLOW, a * shake);
  text('A NEW FORCE STIRS', cw / 2, chh * .3, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('THE FOUNDATIONS TREMBLE', fs(3), fs(4.5), { size: 3, a });
}
function sGiants(P) {
  const a = win(P, at('giants', 0), at('giants', .25), at('franklin', 0), at('franklin', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .3, chh * .86, fs(5), GREY, a); figure(cw * .5, chh * .66, fs(5), '#c8ccd2', a); figure(cw * .68, chh * .48, fs(5), AMBER, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .12, chh * .88, cw * .76, chh * .03); ctx.globalAlpha = 1;
  text('EVERY DISCOVERY RESTS ON EARLIER ONES', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ON THE SHOULDERS OF GIANTS', fs(3), fs(4.5), { size: 3, a });
}
function sFranklin(P) {
  const a = win(P, at('franklin', 0), at('franklin', .25), at('oersted', 0), at('oersted', .25)); if (a <= 0) return;
  bg('#101826', DEEP);
  const fly = ramp(P, at('franklin', .15), at('franklin', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 1.6; ctx.beginPath();
  ctx.moveTo(cw * .3, chh * .86); ctx.quadraticCurveTo(cw * .45, chh * .6, cw * (.55 + .15 * fly), chh * (.3 - .06 * fly)); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.beginPath();
  const kx = cw * (.55 + .15 * fly), ky = chh * (.3 - .06 * fly);
  ctx.moveTo(kx, ky - fs(2.4)); ctx.lineTo(kx + fs(1.8), ky); ctx.lineTo(kx, ky + fs(2.4)); ctx.lineTo(kx - fs(1.8), ky); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * (.3 + .7 * fly); ctx.strokeStyle = GLOW; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .85, chh * .08); ctx.lineTo(cw * .78, chh * .26); ctx.lineTo(cw * .84, chh * .26); ctx.lineTo(cw * .74, chh * .46); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .3, chh * .95, fs(2.2), '#e8e2d0', a);
  text('A KITE IN A STORM', cw * .42, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('FRANKLIN 1750s', fs(3), fs(4.5), { size: 3, a });
}
function sOersted(P) {
  const a = win(P, at('oersted', 0), at('oersted', .25), at('faraday', 0), at('faraday', .25)); if (a <= 0) return;
  bg('#121a24', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .18, chh * .52, cw * .64, chh * .03); ctx.globalAlpha = 1;
  const defl = ramp(P, at('oersted', .2), at('oersted', .8));
  ring(cw * .5, chh * .4, fs(4.6), PALE, 2.5, a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  const ang = -Math.PI / 2 + defl * .9;
  ctx.moveTo(cw * .5, chh * .4); ctx.lineTo(cw * .5 + Math.cos(ang) * fs(3.6), chh * .4 + Math.sin(ang) * fs(3.6)); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .4, fs(.8), PALE, a);
  text('THE NEEDLE MOVES', cw / 2, chh * .68, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('ELECTRICITY TOUCHES MAGNETISM', cw / 2, chh * .77, { size: 2.7, align: 'center', fill: GREY, a });
  chip('OERSTED 1820', fs(3), fs(4.5), { size: 3, a });
}
function sFaraday(P) {
  const a = win(P, at('faraday', 0), at('faraday', .25), at('maxwell', 0), at('maxwell', .25)); if (a <= 0) return;
  bg('#101a20', DEEP);
  const spin = ramp(P, at('faraday', .15), at('faraday', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = '#c8ccd2'; ctx.lineWidth = 2.5; ctx.beginPath();
  for (let i = 0; i < 6; i++) ctx.arc(cw * .5, chh * .44, fs(2 + i * .9), 0, 7);
  ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.fillRect(cw * .5 - fs(1.1) + Math.cos(spin * 6.28) * fs(3.4), chh * .44 - fs(1.8), fs(2.2), fs(3.6));
  ctx.fillStyle = GLOW; ctx.fillRect(cw * .5 - fs(1.1) - Math.cos(spin * 6.28) * fs(3.4), chh * .44 - fs(1.8), fs(2.2), fs(3.6)); ctx.globalAlpha = 1;
  text('A MAGNET MAKES CURRENT', cw / 2, chh * .76, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('THE GENERATOR IS BORN', cw / 2, chh * .85, { size: 2.7, align: 'center', fill: GREY, a });
  chip('FARADAY 1831', fs(3), fs(4.5), { size: 3, a });
}
function sMaxwell(P) {
  const a = win(P, at('maxwell', 0), at('maxwell', .25), at('planck', 0), at('planck', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 12, 30);
  const wave = ramp(P, at('maxwell', .15), at('maxwell', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const x = cw * .1 + cw * .8 * (i / 60) * wave, y = chh * .44 + Math.sin(i * .55) * fs(2.6); i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
  ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const x = cw * .1 + cw * .8 * (i / 60) * wave, y = chh * .58 + Math.sin(i * .55 + 1.2) * fs(2.6); i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
  ctx.stroke(); ctx.globalAlpha = 1;
  sunDisc(cw * .86, chh * .2, fs(2.8), a, false);
  text('ONE FORCE: ELECTROMAGNETISM', cw / 2, chh * .78, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('AND LIGHT IS ITS WAVE', cw / 2, chh * .87, { size: 2.7, align: 'center', fill: GREY, a });
  chip('MAXWELL 1860s', fs(3), fs(4.5), { size: 3, a });
}
function sPlanck(P) {
  const a = win(P, at('planck', 0), at('planck', .25), at('einstein', 0), at('einstein', .25)); if (a <= 0) return;
  bg('#141420', DEEP);
  for (let i = 0; i < 7; i++) { const t = ramp(P, at('planck', .15 + i * .09), at('planck', .3 + i * .09)); if (t <= 0) continue; dot(cw * (.16 + i * .11), chh * .5 + Math.sin(i * 1.7) * fs(2), fs(1.5), i % 2 ? GLOW : AMBER, a * t); }
  ctx.globalAlpha = a * .6; ctx.strokeStyle = GREY; ctx.lineWidth = 1.5; ctx.setLineDash([4, 6]); ctx.beginPath();
  ctx.moveTo(cw * .08, chh * .5); ctx.lineTo(cw * .92, chh * .5); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('ENERGY IN LUMPS — QUANTA', cw / 2, chh * .26, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('DECEMBER 14, 1900', cw / 2, chh * .72, { size: 2.8, align: 'center', fill: GREY, a });
  chip('PLANCK 1900', fs(3), fs(4.5), { size: 3, a });
}
function sEinstein(P) {
  const a = win(P, at('einstein', 0), at('einstein', .25), at('gravity', 0), at('gravity', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 13, 30);
  for (let i = 0; i < 4; i++) { const t = ramp(P, at('einstein', .15 + i * .16), at('einstein', .32 + i * .16)); if (t <= 0) continue; const x = cw * (.14 + i * .19); ctx.globalAlpha = a * t; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, chh * .3, cw * .13, chh * .3); ctx.globalAlpha = 1; ctx.globalAlpha = a * t; ctx.fillStyle = '#39424d'; for (let j = 0; j < 4; j++) ctx.fillRect(x + cw * .015, chh * (.35 + j * .055), cw * .1, chh * .018); ctx.globalAlpha = 1; }
  text('E = mc²', cw / 2, chh * .76, { size: 4.4, align: 'center', fill: AMBER, a });
  text('THE YEAR OF WONDERS', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  chip('EINSTEIN 1905', fs(3), fs(4.5), { size: 3, a });
}
function sGravity(P) {
  const a = win(P, at('gravity', 0), at('gravity', .25), at('curved', 0), at('curved', .25)); if (a <= 0) return;
  bg('#0e1420', DEEP); stars(a, 14, 35);
  sunDisc(cw * .5, chh * .5, fs(4.5), a, false);
  orbit(cw * .5, chh * .5, cw * .3, chh * .15, a, GREY);
  dot(cw * .8, chh * .43, fs(1.3), GLOW, a);
  text('HOW — YES. WHY — NO.', cw / 2, chh * .78, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('NEWTON QUANTIFIED IT. NO ONE EXPLAINED IT.', cw / 2, chh * .87, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE MISSING GRAVITY', fs(3), fs(4.5), { size: 3, a });
}
function sCurved(P) {
  const a = win(P, at('curved', 0), at('curved', .25), at('brown', 0), at('brown', .25)); if (a <= 0) return;
  bg('#0c1220', DEEP); stars(a, 15, 30);
  sunDisc(cw * .5, chh * .5, fs(4.2), a, false);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .06, chh * .3); ctx.quadraticCurveTo(cw * .5, chh * .52, cw * .94, chh * .3); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .5; ctx.strokeStyle = GREY; ctx.lineWidth = 1.5; ctx.setLineDash([5, 6]); ctx.beginPath();
  ctx.moveTo(cw * .06, chh * .3); ctx.lineTo(cw * .94, chh * .3); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('STARLIGHT BENDS — 1919', cw / 2, chh * .78, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('TIME IS ELASTIC NOW', cw / 2, chh * .87, { size: 2.7, align: 'center', fill: GREY, a });
  chip('SPACE, CURVED 1916', fs(3), fs(4.5), { size: 3, a });
}
function sBrown(P) {
  const a = ramp(P, at('brown', 0), at('brown', .3)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 16, 35);
  figure(cw * .5, chh * .88, fs(3), '#e8e2d0', a);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(0, chh * .9, cw, chh * .1); ctx.globalAlpha = 1;
  capacitor(cw * .5, chh * .38, cw * .3, chh * .24, a, ramp(P, at('brown', .25), at('brown', .7)));
  text('A FRESHMAN WITH AN IDEA', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('CALTECH, FALL 1923', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sNewton(P); sTremble(P); sGiants(P); sFranklin(P); sOersted(P); sFaraday(P); sMaxwell(P); sPlanck(P); sEinstein(P); sGravity(P); sCurved(P); sBrown(P);
  paperTop(.6);
});
