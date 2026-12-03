/* story.js — Defying Gravity, Chapter 12 "The “Biefeld-Brown” Effect": one scene per step, drawn from P alone. */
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

function sBiefeld(P) {
  const a = win(P, at('biefeld', 0), at('biefeld', .25), at('zurich', 0), at('zurich', .25)); if (a <= 0) return;
  bg('#14202a', DEEP); stars(a, 41, 30);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .36, chh * .5, cw * .28, chh * .3); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(cw * .5, chh * .5, fs(6), Math.PI, 0); ctx.fillStyle = '#4a5058'; ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = '#c8ccd2'; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .46); ctx.lineTo(cw * .66, chh * .3); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .92, fs(2.4), '#e8e2d0', a);
  text('SWAZEY OBSERVATORY, 1911', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE OBSERVATORY DIRECTOR', fs(3), fs(4.5), { size: 3, a });
}
function sZurich(P) {
  const a = win(P, at('zurich', 0), at('zurich', .25), at('violin', 0), at('violin', .25)); if (a <= 0) return;
  bg('#121a24', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .14, chh * .3, cw * .3, chh * .44); ctx.fillRect(cw * .56, chh * .3, cw * .3, chh * .44); ctx.globalAlpha = 1;
  figure(cw * .29, chh * .66, fs(2.4), '#e8e2d0', a);
  figure(cw * .71, chh * .66, fs(2.4), AMBER, a);
  text('UNDERGRADUATE', cw * .29, chh * .82, { size: 2.5, align: 'center', fill: GREY, a });
  text('DOCTORAL', cw * .71, chh * .82, { size: 2.5, align: 'center', fill: GREY, a });
  text('SAME CITY, DIFFERENT PROGRAMS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('CLASSMATE OF EINSTEIN?', fs(3), fs(4.5), { size: 3, a });
}
function sViolin(P) {
  const a = win(P, at('violin', 0), at('violin', .25), at('return', 0), at('return', .25)); if (a <= 0) return;
  bg('#141420', DEEP);
  const bow = ramp(P, at('violin', .2), at('violin', .85));
  ctx.globalAlpha = a; ctx.fillStyle = '#8a5a2e'; ctx.beginPath(); ctx.ellipse(cw * .44, chh * .5, fs(3.4), fs(4.4), .5, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = '#e8e2d0'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .52, chh * .36); ctx.lineTo(cw * .64, chh * .24); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * (.3 + .1 * bow), chh * .62); ctx.lineTo(cw * (.55 + .1 * bow), chh * .4); ctx.stroke(); ctx.globalAlpha = 1;
  text('BOTH MEN PLAYED THE VIOLIN', cw / 2, chh * .8, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('RECALLED IN 1941, AGE 74', cw / 2, chh * .89, { size: 2.6, align: 'center', fill: GREY, a });
  chip('HE BORROWED MY NOTES', fs(3), fs(4.5), { size: 3, a });
}
function sReturn(P) {
  const a = win(P, at('return', 0), at('return', .25), at('lookout', 0), at('lookout', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.beginPath(); ctx.moveTo(0, chh); ctx.quadraticCurveTo(cw * .5, chh * .5, cw, chh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .78, fs(2.8), '#e8e2d0', a);
  const climb = ramp(P, at('return', .2), at('return', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .16, chh * .92); ctx.quadraticCurveTo(cw * .34, chh * .8, cw * (.16 + .34 * climb), chh * (.92 - .14 * climb)); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('GRANVILLE, OHIO', cw / 2, chh * .22, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('SELF-PROTECTIVE, BUT DETERMINED', cw / 2, chh * .31, { size: 2.7, align: 'center', fill: GREY, a });
  chip('A WOUNDED SPIRIT RETURNS', fs(3), fs(4.5), { size: 3, a });
}
function sLookout(P) {
  const a = win(P, at('lookout', 0), at('lookout', .25), at('capacitor', 0), at('capacitor', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 42, 35);
  figure(cw * .38, chh * .86, fs(3), '#e8e2d0', a);
  figure(cw * .6, chh * .86, fs(3), AMBER, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .38, chh * .7); ctx.lineTo(cw * .6, chh * .7); ctx.stroke(); ctx.globalAlpha = 1;
  text('AN ELECTRODYNAMIC–GRAVITATIONAL COUPLING', cw / 2, chh * .24, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  text('BOTH MEN WERE LOOKING FOR IT', cw / 2, chh * .33, { size: 2.7, align: 'center', fill: GREY, a });
  chip('ON THE LOOKOUT', fs(3), fs(4.5), { size: 3, a });
}
function sCapacitor(P) {
  const a = win(P, at('capacitor', 0), at('capacitor', .25), at('ally', 0), at('ally', .25)); if (a <= 0) return;
  bg('#101a20', DEEP);
  capacitor(cw * .5, chh * .46, cw * .42, chh * .34, a, ramp(P, at('capacitor', .25), at('capacitor', .8)));
  text('TWO PLATES, ONE INSULATOR', cw / 2, chh * .76, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('STORES AND DISCHARGES ENERGY', cw / 2, chh * .85, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE ANSWER: THE CAPACITOR', fs(3), fs(4.5), { size: 3, a });
}
function sAlly(P) {
  const a = win(P, at('ally', 0), at('ally', .25), at('coulomb', 0), at('coulomb', .25)); if (a <= 0) return;
  bg('#121a24', DEEP);
  tube(cw * .3, chh * .44, fs(2.8), a, 0);
  capacitor(cw * .72, chh * .44, cw * .26, chh * .26, a, ramp(P, at('ally', .3), at('ally', .8)));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.setLineDash([4, 5]); ctx.beginPath();
  ctx.moveTo(cw * .4, chh * .44); ctx.lineTo(cw * .6, chh * .44); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('HE ALREADY KNEW THE ANSWER', cw / 2, chh * .74, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('THE TUBE HAD BEEN ONE ALL ALONG', cw / 2, chh * .83, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE ALLY HE NEEDED', fs(3), fs(4.5), { size: 3, a });
}
function sCoulomb(P) {
  const a = win(P, at('coulomb', 0), at('coulomb', .25), at('chase', 0), at('chase', .25)); if (a <= 0) return;
  bg('#141420', DEEP);
  const meet = ramp(P, at('coulomb', .2), at('coulomb', .8));
  dot(cw * (.3 + .12 * meet), chh * .46, fs(2.6), RED, a);
  dot(cw * (.7 - .12 * meet), chh * .46, fs(2.6), GLOW, a);
  text('−', cw * (.3 + .12 * meet), chh * .48, { size: 3.4, align: 'center', fill: DEEP, a });
  text('+', cw * (.7 - .12 * meet), chh * .48, { size: 3.4, align: 'center', fill: DEEP, a });
  text('OPPOSITES ATTRACT — EQUALLY', cw / 2, chh * .72, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('THAT WAS THE EXPECTATION', cw / 2, chh * .81, { size: 2.6, align: 'center', fill: GREY, a });
  chip('COULOMB’S LAW, 1785', fs(3), fs(4.5), { size: 3, a });
}
function sChase(P) {
  const a = win(P, at('chase', 0), at('chase', .25), at('naming', 0), at('naming', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  const chase = ramp(P, at('chase', .2), at('chase', .9));
  capacitor(cw * (.42 + .1 * chase), chh * .44, cw * .36, chh * .3, a, chase);
  ctx.globalAlpha = a * chase; ctx.strokeStyle = GLOW; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .44); ctx.lineTo(cw * (.2 + .14 * chase), chh * .44); ctx.stroke(); ctx.globalAlpha = 1;
  text('UNEQUAL FORCES → NET THRUST', cw / 2, chh * .74, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('NEGATIVE-TO-POSITIVE DIRECTION', cw / 2, chh * .83, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE NEGATIVE CHASES THE POSITIVE', fs(3), fs(4.5), { size: 3, a });
}
function sNaming(P) {
  const a = win(P, at('naming', 0), at('naming', .25), at('hiding', 0), at('hiding', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .16, chh * .3, cw * .68, chh * .3); ctx.globalAlpha = 1;
  text('BIEFELD–BROWN', cw / 2, chh * .44, { size: 3.8, align: 'center', fill: '#20262e', a });
  text('EFFECT', cw / 2, chh * .55, { size: 3, align: 'center', fill: '#20262e', a });
  text('FIRST USE OF THE NAME: LOST', cw / 2, chh * .74, { size: 2.7, align: 'center', fill: GREY, a });
  chip('HOW IT GOT ITS NAME', fs(3), fs(4.5), { size: 3, a });
}
function sHiding(P) {
  const a = win(P, at('hiding', 0), at('hiding', .25), at('plain', 0), at('plain', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  figure(cw * .62, chh * .84, fs(3.4), AMBER, a);
  figure(cw * .38, chh * .84, fs(3.4), '#39424d', a * .55);
  dot(cw * .62, chh * .3, fs(2.2), AMBER, a * .9);
  text('THE SPOTLIGHT, HANDED AWAY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DIVERTING THE CREDIT', fs(3), fs(4.5), { size: 3, a });
}
function sPlain(P) {
  const a = ramp(P, at('plain', 0), at('plain', .3)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 43, 30);
  figure(cw * .5, chh * .86, fs(3), '#8a94a0', a * .7);
  ctx.globalAlpha = a * .35; ctx.fillStyle = DEEP; ctx.fillRect(0, 0, cw, chh); ctx.globalAlpha = 1;
  capacitor(cw * .5, chh * .36, cw * .26, chh * .2, a * .8, ramp(P, at('plain', .3), at('plain', .8)));
  text('A VEIL OF ANONYMITY', cw / 2, chh * .62, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('IT WOULD FOLLOW HIM FOR LIFE', cw / 2, chh * .71, { size: 2.7, align: 'center', fill: GREY, a });
  chip('HIDING IN PLAIN SIGHT', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sBiefeld(P); sZurich(P); sViolin(P); sReturn(P); sLookout(P); sCapacitor(P); sAlly(P); sCoulomb(P); sChase(P); sNaming(P); sHiding(P); sPlain(P);
  paperTop(.6);
});
