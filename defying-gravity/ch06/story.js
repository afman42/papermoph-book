/* story.js — Defying Gravity, chapter 4 "How Many Generals Does It Take?": one scene per step, drawn from P alone. */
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
function fanUnit(x, y, w, h, a, flow) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) {
    const px = x - w / 2 + w * (.12 + i * .19);
    ctx.globalAlpha = a; ctx.fillStyle = GREY; ctx.fillRect(px, y - h * .42, w * .06, h * .84); ctx.globalAlpha = 1;
  }
  if (flow > 0) {
    ctx.globalAlpha = a * flow; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
    for (let i = 0; i < 3; i++) { const yy = y - h * .28 + i * h * .28; ctx.moveTo(x - w * .9, yy); ctx.lineTo(x + w * .9, yy); }
    ctx.stroke(); ctx.globalAlpha = 1;
  }
}
function disc(x, y, r, a, lift) {
  ctx.globalAlpha = a; ctx.fillStyle = '#c8ccd2'; ctx.beginPath(); ctx.ellipse(x, y - lift, r, r * .28, 0, 0, 7); ctx.fill();
  ctx.fillStyle = GLOW; ctx.beginPath(); ctx.ellipse(x, y - lift - r * .18, r * .45, r * .2, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function stars(a, seed, n) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) dot(cw * r(), chh * r() * .6, fs(.35 + r() * .5), PALE, a * (.4 + .6 * r()));
}

function sFan(P) {
  const a = win(P, at('fan', 0), at('fan', .2), at('effect', 0), at('effect', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const flow = ramp(P, at('fan', .2), at('fan', .7));
  fanUnit(cw * .5, chh * .46, cw * .44, chh * .34, a, flow);
  text('SANTA MONICA · 1967', cw / 2, chh * .76, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('AIR MOVES — NOTHING ELSE DOES', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREY, a });
  chip('THE FAN', fs(3), fs(4.5), { size: 3, a });
}
function sEffect(P) {
  const a = win(P, at('effect', 0), at('effect', .25), at('gti', 0), at('gti', .25)); if (a <= 0) return;
  bg('#0d1426', DEEP);
  stars(a, 41, 40);
  const lift = ramp(P, at('effect', .3), at('effect', .85));
  fanUnit(cw * .28, chh * .62, cw * .26, chh * .24, a, .6);
  disc(cw * .72, chh * .62, fs(5), a, lift * chh * .3);
  text('ASHTRAY PRODUCTS', cw * .28, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  text('SPACE TRAVEL', cw * .72, chh * .84, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('ONE EFFECT, TWO FUTURES', fs(3), fs(4.5), { size: 3, a });
}
function sGti(P) {
  const a = win(P, at('gti', 0), at('gti', .25), at('lab', 0), at('lab', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .14, chh * .34, cw * .42, chh * .36); ctx.globalAlpha = 1;
  text('GUIDANCE', cw * .35, chh * .47, { size: 3.2, align: 'center', fill: '#cfe8f2', a });
  text('TECHNOLOGIES', cw * .35, chh * .56, { size: 3.2, align: 'center', fill: '#cfe8f2', a });
  const up = ramp(P, at('gti', .25), at('gti', .85));
  const rx = cw * .76, ry = chh * (.72 - .34 * up);
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath();
  ctx.moveTo(rx, ry - fs(7)); ctx.lineTo(rx + fs(1.6), ry); ctx.lineTo(rx - fs(1.6), ry); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  dot(rx, ry + fs(1.2), fs(1.1), AMBER, a * up);
  text('FLOYD ODLUM · ATLAS ROCKETS', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREY, a });
  chip('A FAILING COMPANY', fs(3), fs(4.5), { size: 3, a });
}
function sLab(P) {
  const a = win(P, at('lab', 0), at('lab', .25), at('teller', 0), at('teller', .25)); if (a <= 0) return;
  bg('#141a26', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .1, chh * .68, cw * .8, chh * .05); ctx.globalAlpha = 1;
  fanUnit(cw * .5, chh * .56, cw * .3, chh * .2, a, .5);
  figure(cw * .24, chh * .68, fs(3), '#e8e2d0', a);
  figure(cw * .78, chh * .68, fs(3), AMBER, a);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('lab', .3 + i * .13), at('lab', .45 + i * .13)); if (t <= 0) continue;
    ctx.globalAlpha = a * t; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * (.14 + i * .19), chh * .16, cw * .13, chh * .09); ctx.globalAlpha = 1;
  }
  text('DELAYS · DEMOS · DELAYS', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREY, a });
  chip('LINDA IN THE LAB', fs(3), fs(4.5), { size: 3, a });
}
function sTeller(P) {
  const a = win(P, at('teller', 0), at('teller', .25), at('lemay', 0), at('lemay', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  fanUnit(cw * .5, chh * .48, cw * .36, chh * .28, a, .8);
  const walk = ramp(P, at('teller', .2), at('teller', .8));
  figure(cw * (.2 + .55 * walk), chh * .8, fs(3.4), PALE, a);
  text('“I DON’T UNDERSTAND', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('WHAT MAKES IT WORK”', cw / 2, chh * .24, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('DR EDWARD TELLER', fs(3), fs(4.5), { size: 3, a });
}
function sLemay(P) {
  const a = win(P, at('lemay', 0), at('lemay', .25), at('bulb', 0), at('bulb', .25)); if (a <= 0) return;
  bg('#181820', DEEP);
  fanUnit(cw * .58, chh * .46, cw * .34, chh * .28, a, .4);
  figure(cw * .24, chh * .78, fs(3.6), '#e8e2d0', a);
  const puff = ramp(P, at('lemay', .3), at('lemay', .85));
  for (let i = 0; i < 5; i++) {
    const t = clamp(puff * 1.4 - i * .18); if (t <= 0) continue;
    dot(cw * (.3 + .06 * i + .02 * t), chh * (.52 - .02 * i), fs(1 + t * 1.6), GREY, a * t * .7);
  }
  text('GENERAL CURTIS LEMAY', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('SMOKE THROUGH THE PLATES', fs(3), fs(4.5), { size: 3, a });
}
function sBulb(P) {
  const a = win(P, at('bulb', 0), at('bulb', .25), at('coil', 0), at('coil', .25)); if (a <= 0) return;
  bg('#141a26', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .36, chh * .62, cw * .28, chh * .04);
  ctx.fillRect(cw * .42, chh * .66, cw * .03, chh * .2); ctx.fillRect(cw * .55, chh * .66, cw * .03, chh * .2); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .62, fs(3.4), '#e8e2d0', a);
  const on = ramp(P, at('bulb', .4), at('bulb', .75));
  dot(cw * .5, chh * .2, fs(2.2), AMBER, a * (.25 + .75 * on));
  ring(cw * .5, chh * .2, fs(3.4), AMBER, 2, a * on * .8);
  text('HOW MANY GENERALS…?', cw / 2, chh * .92, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE LIGHT BULB', fs(3), fs(4.5), { size: 3, a });
}
function sCoil(P) {
  const a = win(P, at('coil', 0), at('coil', .25), at('rand', 0), at('rand', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  fanUnit(cw * .42, chh * .5, cw * .34, chh * .28, a, .3);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const t = i / 40, x = cw * .68 + t * cw * .18, y = chh * .5 + Math.sin(t * 18.8) * fs(2); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .66, chh * .36); ctx.lineTo(cw * .88, chh * .64); ctx.moveTo(cw * .88, chh * .36); ctx.lineTo(cw * .66, chh * .64); ctx.stroke(); ctx.globalAlpha = 1;
  text('THE LEADING EDGE', cw * .42, chh * .78, { size: 2.8, align: 'center', fill: GREY, a });
  text('UNSUITED', cw * .77, chh * .78, { size: 2.8, align: 'center', fill: RED, a });
  chip('MONTHS OF WAITING', fs(3), fs(4.5), { size: 3, a });
}
function sRand(P) {
  const a = win(P, at('rand', 0), at('rand', .25), at('silence', 0), at('silence', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#23282e'; ctx.fillRect(cw * .08, chh * .2, cw * .84, chh * .5); ctx.globalAlpha = 1;
  text('RAND', cw / 2, chh * .3, { size: 3.4, align: 'center', fill: GREY, a });
  fanUnit(cw * .5, chh * .52, cw * .36, chh * .24, a, .7);
  const sig = ramp(P, at('rand', .35), at('rand', .85));
  for (let i = 0; i < 3; i++) ring(cw * .5, chh * .52, fs(4 + i * 3) * sig + fs(1), GLOW, 2, a * (1 - i * .25) * sig);
  text('A SIGNAL, UNDETECTABLE', cw / 2, chh * .84, { size: 2.9, align: 'center', fill: GLOW, a });
  chip('THE LOUDSPEAKER FORM', fs(3), fs(4.5), { size: 3, a });
}
function sSilence(P) {
  const a = win(P, at('silence', 0), at('silence', .25), at('over', 0), at('over', .25)); if (a <= 0) return;
  bg('#0d1218', DEEP);
  fanUnit(cw * .5, chh * .44, cw * .3, chh * .22, a, 0);
  const pack = ramp(P, at('silence', .3), at('silence', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(cw * (.14 - .04 * pack), chh * .72, cw * .16, chh * .1);
  ctx.fillRect(cw * (.7 + .04 * pack), chh * .72, cw * .16, chh * .1); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .84, fs(2.6), GREY, a);
  text('OMINOUSLY QUIET', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('ONE UNIT LEFT BEHIND', fs(3), fs(4.5), { size: 3, a });
}
function sOver(P) {
  const a = ramp(P, at('over', 0), at('over', .3)); if (a <= 0) return;
  bg('#0a0f1a', DEEP);
  stars(a, 7, 30);
  ctx.globalAlpha = a; ctx.fillStyle = '#1a2233'; ctx.fillRect(cw * .2, chh * .34, cw * .6, chh * .4); ctx.globalAlpha = 1;
  dot(cw * .38, chh * .5, fs(1.6), AMBER, a * .9); dot(cw * .62, chh * .5, fs(1.6), AMBER, a * .9);
  figure(cw * .42, chh * .74, fs(3), '#e8e2d0', a);
  figure(cw * .58, chh * .74, fs(2.6), AMBER, a);
  text('“IT’S OVER, SWEETIE”', cw / 2, chh * .88, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  chip('THE PROJECT SHUT DOWN', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sFan(P); sEffect(P); sGti(P); sLab(P); sTeller(P); sLemay(P);
  sBulb(P); sCoil(P); sRand(P); sSilence(P); sOver(P);
  paperTop(.6);
});
