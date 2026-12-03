/* story.js — Defying Gravity, Chapter 52 "Foo Fighters — Myths And Legends": one scene per step, drawn from P alone. */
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

function sRhineland(P) {
  const a = win(P, at('rhineland', 0), at('rhineland', .25), at('name', 0), at('name', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  stars(a, 3);
  saucer(cw * .5, chh * .42, fs(3), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('AUTUMN 1944: LUMINOUS ORANGE AND RED BALLS OF ', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('AUTUMN 1944', fs(3), fs(4.5), { size: 3, a });
}

function sName(P) {
  const a = win(P, at('name', 0), at('name', .25), at('ringwald', 0), at('ringwald', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('FOO FROM FRENCH FEU? FROM SMOKEY STOVERS ', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('FOO FROM FRENCH FEU? FROM SMOKEY STOVE', fs(3), fs(4.5), { size: 3, a });
}

function sRingwald(P) {
  const a = win(P, at('ringwald', 0), at('ringwald', .25), at('quiet', 0), at('quiet', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('ringwald', .2), at('ringwald', .85));
  orbit(cw * .5, chh * .46, fs(6), t, GREEN, a);
  sunDisc(cw * .82, chh * .2, fs(2.6), a, false);
  text('NOVEMBER 23, 1944: EIGHT OR TEN ORANGE BALLS I', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('NOVEMBER 23', fs(3), fs(4.5), { size: 3, a });
}

function sQuiet(P) {
  const a = win(P, at('quiet', 0), at('quiet', .25), at('tag', 0), at('tag', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  plane(cw * .5, chh * .42, fs(3), GREY, a);
  dot(cw * .72, chh * .34, fs(1.4), AMBER, a);
  dot(cw * .8, chh * .38, fs(1.1), RED, a);
  stars(a, 14);
  text('THE CREW DESTROYS SEVEN FREIGHT TRAINS, LANDS ', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE CREW DESTROYS SEVEN FREIGHT TRAINS', fs(3), fs(4.5), { size: 3, a });
}

function sTag(P) {
  const a = win(P, at('tag', 0), at('tag', .25), at('cornwell', 0), at('cornwell', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  horse(cw * .42, chh * .6, fs(3), PALE, a);
  figure(cw * .68, chh * .84, fs(2.2), AMBER, a);
  clockFace(cw * .2, chh * .3, fs(3), ramp(P, at('tag', .2), at('tag', .9)), GLOW, a);
  text('MAY 1945, THE LAST ENCOUNTER: THE LIGHT FOLLOW', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('MAY 1945', fs(3), fs(4.5), { size: 3, a });
}

function sCornwell(P) {
  const a = win(P, at('cornwell', 0), at('cornwell', .25), at('lusar', 0), at('lusar', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  ship(cw * .5, chh * .52, fs(3), PALE, a);
  waves(chh * .72, a);
  ring(cw * .5, chh * .3, fs(3.5), GLOW, 2, a * .6);
  text('HISTORIAN JOHN CORNWELL DISMISSES EXOTIC NAZI ', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HISTORIAN JOHN CORNWELL DISMISSES EXOTIC N', fs(3), fs(4.5), { size: 3, a });
}

function sLusar(P) {
  const a = win(P, at('lusar', 0), at('lusar', .25), at('schriever', 0), at('schriever', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  stars(a, 9);
  saucer(cw * .5, chh * .42, fs(3), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('MAJOR RUDOLF LUSARS 1960 BOOK: TWO PAGES ON ', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('MAJOR RUDOLF LUSARS 1960 BOOK', fs(3), fs(4.5), { size: 3, a });
}

function sSchriever(P) {
  const a = win(P, at('schriever', 0), at('schriever', .25), at('miethe', 0), at('miethe', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('FEBRUARY 14, 1945, SAYS LUSAR: 12,400 METERS A', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('FEBRUARY 14', fs(3), fs(4.5), { size: 3, a });
}

function sMiethe(P) {
  const a = win(P, at('miethe', 0), at('miethe', .25), at('mythos', 0), at('mythos', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('miethe', .2), at('miethe', .85));
  orbit(cw * .5, chh * .46, fs(6), t, GREEN, a);
  sunDisc(cw * .82, chh * .2, fs(2.6), a, false);
  text('BELUZZO AND MIETHE: TURBINE EXPERT AND THE V7 ', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('BELUZZO AND MIETHE', fs(3), fs(4.5), { size: 3, a });
}

function sMythos(P) {
  const a = win(P, at('mythos', 0), at('mythos', .25), at('roberts', 0), at('roberts', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  plane(cw * .5, chh * .42, fs(3), GREY, a);
  dot(cw * .72, chh * .34, fs(1.4), AMBER, a);
  dot(cw * .8, chh * .38, fs(1.1), RED, a);
  stars(a, 20);
  text('KEVIN MCCLURES VERDICT: NO MENTION IN THE CON', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('KEVIN MCCLURES VERDICT', fs(3), fs(4.5), { size: 3, a });
}

function sRoberts(P) {
  const a = win(P, at('roberts', 0), at('roberts', .25), at('roosevelt', 0), at('roosevelt', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  horse(cw * .42, chh * .6, fs(3), PALE, a);
  figure(cw * .68, chh * .84, fs(2.2), AMBER, a);
  clockFace(cw * .2, chh * .3, fs(3), ramp(P, at('roberts', .2), at('roberts', .9)), GLOW, a);
  text('AND YET THE FOO-FIGHTER REPORTS PERSIST: HUNDR', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('AND YET THE FOO-FIGHTER REPORTS PERSIST', fs(3), fs(4.5), { size: 3, a });
}

function sRoosevelt(P) {
  const a = ramp(P, at('roosevelt', 0), at('roosevelt', .3)); if (a <= 0) return;
  bg('#20141a', DEEP);
  ship(cw * .5, chh * .52, fs(3), PALE, a);
  waves(chh * .72, a);
  ring(cw * .5, chh * .3, fs(3.5), GLOW, 2, a * .6);
  text('APRIL 12, 1945: ROOSEVELT DIES; THAT NIGHT A C', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('APRIL 12', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sRhineland(P); sName(P); sRingwald(P); sQuiet(P); sTag(P); sCornwell(P); sLusar(P); sSchriever(P); sMiethe(P); sMythos(P); sRoberts(P); sRoosevelt(P);
  paperTop(.6);
});
