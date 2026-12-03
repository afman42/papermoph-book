/* story.js — Defying Gravity, Chapter 50 "Structure Of Space": one scene per step, drawn from P alone. */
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

function sBlackout(P) {
  const a = win(P, at('blackout', 0), at('blackout', .25), at('notebook', 0), at('notebook', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  stars(a, 3);
  saucer(cw * .5, chh * .42, fs(3), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('HOW BLACK BROWNS CALIFORNIA YEARS WERE: ALM', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HOW BLACK BROWNS CALIFORNIA YEARS WERE', fs(3), fs(4.5), { size: 3, a });
}

function sNotebook(P) {
  const a = win(P, at('notebook', 0), at('notebook', .25), at('antenna', 0), at('antenna', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('WELL, OK — THERE IS ONE THING', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('WELL', fs(3), fs(4.5), { size: 3, a });
}

function sAntenna(P) {
  const a = win(P, at('antenna', 0), at('antenna', .25), at('drawings', 0), at('drawings', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('antenna', .2), at('antenna', .85));
  orbit(cw * .5, chh * .46, fs(6), t, GREEN, a);
  sunDisc(cw * .82, chh * .2, fs(2.6), a, false);
  text('DECEMBER 1942: AN ULTRAHIGH-FREQUENCY ANTENNA ', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DECEMBER 1942', fs(3), fs(4.5), { size: 3, a });
}

function sDrawings(P) {
  const a = win(P, at('drawings', 0), at('drawings', .25), at('aether', 0), at('aether', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  plane(cw * .5, chh * .42, fs(3), GREY, a);
  dot(cw * .72, chh * .34, fs(1.4), AMBER, a);
  dot(cw * .8, chh * .38, fs(1.1), RED, a);
  stars(a, 14);
  text('DELICATE HAND-DRAWN CIRCUITS SHOW WHY COLLEAGU', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DELICATE HAND-DRAWN CIRCUITS SHOW WHY COLL', fs(3), fs(4.5), { size: 3, a });
}

function sAether(P) {
  const a = win(P, at('aether', 0), at('aether', .25), at('michelson', 0), at('michelson', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  horse(cw * .42, chh * .6, fs(3), PALE, a);
  figure(cw * .68, chh * .84, fs(2.2), AMBER, a);
  clockFace(cw * .2, chh * .3, fs(3), ramp(P, at('aether', .2), at('aether', .9)), GLOW, a);
  text('THE NOTEBOOKS SECOND HALF: STRUCTURE OF SPAC', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE NOTEBOOKS SECOND HALF', fs(3), fs(4.5), { size: 3, a });
}

function sMichelson(P) {
  const a = win(P, at('michelson', 0), at('michelson', .25), at('einstein', 0), at('einstein', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  ship(cw * .5, chh * .52, fs(3), PALE, a);
  waves(chh * .72, a);
  ring(cw * .5, chh * .3, fs(3.5), GLOW, 2, a * .6);
  text('FROM NEWTONS AETHEREAL MEDIUM TO MICHELSON-', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('FROM NEWTONS AETHEREAL MEDIUM TO MICHEL', fs(3), fs(4.5), { size: 3, a });
}

function sEinstein(P) {
  const a = win(P, at('einstein', 0), at('einstein', .25), at('lorentz', 0), at('lorentz', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  stars(a, 9);
  saucer(cw * .5, chh * .42, fs(3), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('EINSTEINS 1905 WORK GIVES THE AETHER ITS FINA', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('EINSTEINS 1905 WORK GIVES THE AETHER ITS ', fs(3), fs(4.5), { size: 3, a });
}

function sLorentz(P) {
  const a = win(P, at('lorentz', 0), at('lorentz', .25), at('kmu', 0), at('kmu', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('LORENTZ KEPT THE AETHER VIABLE; EVEN EINSTEIN ', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('LORENTZ KEPT THE AETHER VIABLE; EVEN EINST', fs(3), fs(4.5), { size: 3, a });
}

function sKmu(P) {
  const a = win(P, at('kmu', 0), at('kmu', .25), at('pressure', 0), at('pressure', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('kmu', .2), at('kmu', .85));
  orbit(cw * .5, chh * .46, fs(6), t, GREEN, a);
  sunDisc(cw * .82, chh * .2, fs(2.6), a, false);
  text('TWO SYMBOLS DOMINATE: K (DIELECTRIC VALUE) AND', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('TWO SYMBOLS DOMINATE', fs(3), fs(4.5), { size: 3, a });
}

function sPressure(P) {
  const a = win(P, at('pressure', 0), at('pressure', .25), at('solar', 0), at('solar', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  plane(cw * .5, chh * .42, fs(3), GREY, a);
  dot(cw * .72, chh * .34, fs(1.4), AMBER, a);
  dot(cw * .8, chh * .38, fs(1.1), RED, a);
  stars(a, 20);
  text('THE GLASS-GLOBE ANALOGY: ENERGY IN THE PRESSUR', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE GLASS-GLOBE ANALOGY', fs(3), fs(4.5), { size: 3, a });
}

function sSolar(P) {
  const a = win(P, at('solar', 0), at('solar', .25), at('alfven', 0), at('alfven', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  horse(cw * .42, chh * .6, fs(3), PALE, a);
  figure(cw * .68, chh * .84, fs(2.2), AMBER, a);
  clockFace(cw * .2, chh * .3, fs(3), ramp(P, at('solar', .2), at('solar', .9)), GLOW, a);
  text('AN ELECTRICAL SOLAR SYSTEM: SUN POSITIVE, PLAN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('AN ELECTRICAL SOLAR SYSTEM', fs(3), fs(4.5), { size: 3, a });
}

function sAlfven(P) {
  const a = win(P, at('alfven', 0), at('alfven', .25), at('machines', 0), at('machines', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  ship(cw * .5, chh * .52, fs(3), PALE, a);
  waves(chh * .72, a);
  ring(cw * .5, chh * .3, fs(3.5), GLOW, 2, a * .6);
  text('HANNES ALFVÉN, NOBEL LAUREATE AND PATRON OF TH', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HANNES ALFVÉN', fs(3), fs(4.5), { size: 3, a });
}

function sMachines(P) {
  const a = ramp(P, at('machines', 0), at('machines', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  stars(a, 15);
  saucer(cw * .5, chh * .42, fs(3), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('ALFVÉN COULD PUBLISH THEORIES; BROWN STAYED BE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ALFVÉN COULD PUBLISH THEORIES; BROWN STAYE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sBlackout(P); sNotebook(P); sAntenna(P); sDrawings(P); sAether(P); sMichelson(P); sEinstein(P); sLorentz(P); sKmu(P); sPressure(P); sSolar(P); sAlfven(P); sMachines(P);
  paperTop(.6);
});
