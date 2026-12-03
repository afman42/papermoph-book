/* story.js — Defying Gravity, Chapter 51 "Quantum Germans": one scene per step, drawn from P alone. */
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
function stars(a, seed) { const r = rng(seed); for (let i = 0; i < 40; i++) dot(r() * cw, r() * chh * .5, fs(.18), PALE, a * .6); }
function waves(y, a) { ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath(); for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); ctx.globalAlpha = 1; }
function doc(x, y, w, h, a) { ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1; ctx.globalAlpha = a * .7; ctx.fillStyle = GREY; for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04)); ctx.globalAlpha = 1; }
function saucer(x, y, s, col, a) { ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, s * 2.2, s * .55, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y - s * .4, s * .9, s * .45, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
function plane(x, y, s, col, a) { ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - s*2, y); ctx.lineTo(x + s*2, y); ctx.lineTo(x + s*2.6, y + s*.3); ctx.lineTo(x - s*1.4, y + s*.3); ctx.closePath(); ctx.fill(); ctx.fillRect(x - s*.2, y - s*.9, s*.4, s*.9); ctx.globalAlpha = 1; }
function orbit(x, y, r, t, col, a) { ring(x, y, r, col, 2, a*.7); dot(x + Math.cos(t*6.28)*r, y + Math.sin(t*6.28)*r, fs(.9), col, a); dot(x, y, fs(1.2), AMBER, a); }
function clockFace(x, y, r, turns, col, a) { ring(x, y, r, col, 2, a); const ang = -Math.PI/2 + turns*Math.PI*2; ctx.globalAlpha=a; ctx.strokeStyle=col; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+Math.cos(ang)*r*.8, y+Math.sin(ang)*r*.8); ctx.stroke(); ctx.globalAlpha=1; }
function sunDisc(x, y, r, a, dim) { dot(x, y, r, AMBER, a*(dim?.35:.95)); ring(x, y, r*1.25, AMBER, 2, a*(dim?.25:.6)); }
function horse(x, y, s, col, a) { ctx.globalAlpha=a; ctx.fillStyle=col; ctx.beginPath(); ctx.ellipse(x,y,s*1.6,s*.7,0,0,7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x+s*1.5,y-s*.6,s*.5,s*.35,-.4,0,7); ctx.fill(); ctx.fillRect(x-s*1.1,y+s*.4,s*.25,s*1.2); ctx.fillRect(x+s*.8,y+s*.4,s*.25,s*1.2); ctx.globalAlpha=1; }
function ship(x, y, s, col, a) { ctx.globalAlpha=a; ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(x-s*2.2,y); ctx.lineTo(x+s*2.2,y); ctx.lineTo(x+s*1.5,y+s*.7); ctx.lineTo(x-s*1.5,y+s*.7); ctx.closePath(); ctx.fill(); ctx.fillRect(x-s*.7,y-s*.8,s*1.4,s*.8); ctx.globalAlpha=1; }

function sOthers(P) {
  const a = win(P, at('others', 0), at('others', .25), at('fission', 0), at('fission', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  stars(a, 3);
  saucer(cw * .5, chh * .42, fs(3), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('IF BROWN KNEW HOW TO BUILD MACHINES AROUND HIS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('IF BROWN KNEW HOW TO BUILD MACHINES AROUND', fs(3), fs(4.5), { size: 3, a });
}

function sFission(P) {
  const a = win(P, at('fission', 0), at('fission', .25), at('einstein', 0), at('einstein', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('DECEMBER 1938: HAHN AND STRASSMAN FIND BARIUM;', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DECEMBER 1938', fs(3), fs(4.5), { size: 3, a });
}

function sEinstein(P) {
  const a = win(P, at('einstein', 0), at('einstein', .25), at('manhattan', 0), at('manhattan', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('einstein', .2), at('einstein', .85));
  orbit(cw * .5, chh * .46, fs(6), t, GREEN, a);
  sunDisc(cw * .82, chh * .2, fs(2.6), a, false);
  text('EINSTEINS 1939 LETTER TO ROOSEVELT: EXTREMELY', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('EINSTEINS 1939 LETTER TO ROOSEVELT', fs(3), fs(4.5), { size: 3, a });
}

function sManhattan(P) {
  const a = win(P, at('manhattan', 0), at('manhattan', .25), at('bohr', 0), at('bohr', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  plane(cw * .5, chh * .42, fs(3), GREY, a);
  dot(cw * .72, chh * .34, fs(1.4), AMBER, a);
  dot(cw * .8, chh * .38, fs(1.1), RED, a);
  stars(a, 14);
  text('FERMIS PILE UNDER A CHICAGO STADIUM, DECEMBER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('FERMIS PILE UNDER A CHICAGO STADIUM', fs(3), fs(4.5), { size: 3, a });
}

function sBohr(P) {
  const a = win(P, at('bohr', 0), at('bohr', .25), at('heisenberg', 0), at('heisenberg', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  horse(cw * .42, chh * .6, fs(3), PALE, a);
  figure(cw * .68, chh * .84, fs(2.2), AMBER, a);
  clockFace(cw * .2, chh * .3, fs(3), ramp(P, at('bohr', .2), at('bohr', .9)), GLOW, a);
  text('NIELS BOHR ESCAPES DENMARK AND CONFIRMS THE AL', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('NIELS BOHR ESCAPES DENMARK AND CONFIRMS TH', fs(3), fs(4.5), { size: 3, a });
}

function sHeisenberg(P) {
  const a = win(P, at('heisenberg', 0), at('heisenberg', .25), at('alsos', 0), at('alsos', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  ship(cw * .5, chh * .52, fs(3), PALE, a);
  waves(chh * .72, a);
  ring(cw * .5, chh * .3, fs(3.5), GLOW, 2, a * .6);
  text('ATTENTION TURNS TO WERNER HEISENBERG — OF UNCE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ATTENTION TURNS TO WERNER HEISENBERG', fs(3), fs(4.5), { size: 3, a });
}

function sAlsos(P) {
  const a = win(P, at('alsos', 0), at('alsos', .25), at('nobomb', 0), at('nobomb', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  stars(a, 9);
  saucer(cw * .5, chh * .42, fs(3), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('ALSOS: MATA HARI WITH A PHYSICS DEGREE — GOU', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ALSOS', fs(3), fs(4.5), { size: 3, a });
}

function sNobomb(P) {
  const a = win(P, at('nobomb', 0), at('nobomb', .25), at('boston', 0), at('boston', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('STRASBOURG, NOVEMBER 1944: THE GERMAN PILE WAS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('STRASBOURG', fs(3), fs(4.5), { size: 3, a });
}

function sBoston(P) {
  const a = win(P, at('boston', 0), at('boston', .25), at('fork', 0), at('fork', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('boston', .2), at('boston', .85));
  orbit(cw * .5, chh * .46, fs(6), t, GREEN, a);
  sunDisc(cw * .82, chh * .2, fs(2.6), a, false);
  text('BOSTON (ORILEY) ENTERS: RELATIVITY VS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('BOSTON (ORILEY) ENTERS', fs(3), fs(4.5), { size: 3, a });
}

function sFork(P) {
  const a = win(P, at('fork', 0), at('fork', .25), at('skies', 0), at('skies', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  plane(cw * .5, chh * .42, fs(3), GREY, a);
  dot(cw * .72, chh * .34, fs(1.4), AMBER, a);
  dot(cw * .8, chh * .38, fs(1.1), RED, a);
  stars(a, 20);
  text('A FORK IN THE ROAD, 1930S: RELATIVITY LEADS TO', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A FORK IN THE ROAD', fs(3), fs(4.5), { size: 3, a });
}

function sSkies(P) {
  const a = ramp(P, at('skies', 0), at('skies', .3)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  horse(cw * .42, chh * .6, fs(3), PALE, a);
  figure(cw * .68, chh * .84, fs(2.2), AMBER, a);
  clockFace(cw * .2, chh * .3, fs(3), ramp(P, at('skies', .2), at('skies', .9)), GLOW, a);
  text('ALSOS NEVER ASKED WHAT ELSE THE QUANTUM GERMAN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ALSOS NEVER ASKED WHAT ELSE THE QUANTUM GE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sOthers(P); sFission(P); sEinstein(P); sManhattan(P); sBohr(P); sHeisenberg(P); sAlsos(P); sNobomb(P); sBoston(P); sFork(P); sSkies(P);
  paperTop(.6);
});
