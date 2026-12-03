/* story.js — Defying Gravity, Epilogue "The Sound of Time": one scene per step, drawn from P alone. */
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
function clockFace(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function pin(x, y, s, a) {
  dot(x, y, s, AMBER, a); ring(x, y, s * .62, DEEP, 1.6, a);
  ctx.globalAlpha = a; ctx.fillStyle = DEEP; ctx.beginPath();
  ctx.moveTo(x, y - s * .55); ctx.lineTo(x + s * .16, y - s * .15); ctx.lineTo(x + s * .5, y - s * .12); ctx.lineTo(x + s * .24, y + s * .1); ctx.lineTo(x + s * .3, y + s * .48); ctx.lineTo(x, y + s * .26); ctx.lineTo(x - s * .3, y + s * .48); ctx.lineTo(x - s * .24, y + s * .1); ctx.lineTo(x - s * .5, y - s * .12); ctx.lineTo(x - s * .16, y - s * .15); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function stealth(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.beginPath();
  ctx.moveTo(x - s * 3, y + s * .8); ctx.lineTo(x, y - s * .7); ctx.lineTo(x + s * 3, y + s * .8); ctx.lineTo(x + s * 1.4, y + s * .55); ctx.lineTo(x, y + s * .95); ctx.lineTo(x - s * 1.4, y + s * .55); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function waves(y, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col || GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function waves2(y, a, amp) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .04) * fs(amp); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function ship(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.beginPath();
  ctx.moveTo(x - s * 3, y); ctx.lineTo(x + s * 3, y); ctx.lineTo(x + s * 2.2, y + s * .9); ctx.lineTo(x - s * 2.2, y + s * .9); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * 1.4, y - s * .8, s * 2.8, s * .8); ctx.globalAlpha = 1;
}
function crate(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#3a2c1e'; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w, y + h); ctx.moveTo(x + w, y); ctx.lineTo(x, y + h); ctx.stroke(); ctx.globalAlpha = 1;
}
function chair(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = '#8a94a0'; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x - s * .6, y - s * 1.8); ctx.lineTo(x - s * .6, y); ctx.moveTo(x - s * .6, y - s * .8); ctx.lineTo(x + s * .6, y - s * .8);
  ctx.lineTo(x + s * .6, y); ctx.moveTo(x - s * .6, y); ctx.lineTo(x - s * .6, y + s * .8); ctx.moveTo(x + s * .6, y); ctx.lineTo(x + s * .6, y + s * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function fire(x, y, s, a, t) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * 1.6, y + s * .7, s * 3.2, s * .3); ctx.globalAlpha = 1;
  dot(x, y, s * .9 * (0.8 + .2 * t), AMBER, a * .9);
  dot(x - s * .3, y + s * .2, s * .6, RED, a * .8);
  dot(x + s * .35, y + s * .15, s * .55, '#f2d28a', a * .9);
}

function sLetter(P) {
  const a = win(P, at('letter', 0), at('letter', .25), at('operative', 0), at('operative', .25)); if (a <= 0) return;
  bg('#141c28', DEEP);
  doc(cw * .36, chh * .3, cw * .28, chh * .36, a);
  text('KINJA RULES', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: AMBER, a });
  text('“QUESTIONS FOR HIS ANSWERS”', cw / 2, chh * .8, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE FIRST LETTER · SPRING 2004', fs(3), fs(4.5), { size: 3, a });
}
function sOperative(P) {
  const a = win(P, at('operative', 0), at('operative', .25), at('sound', 0), at('sound', .25)); if (a <= 0) return;
  bg('#10141e', DEEP);
  figure(cw * .5, chh * .8, fs(3.6), '#e8e2d0', a);
  const ans = ramp(P, at('operative', .35), at('operative', .7));
  text('WAS HE CIA?', cw / 2, chh * .22, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  text('“YES.”', cw / 2, chh * .36, { size: 4.2, align: 'center', fill: AMBER, a: a * ans });
  text('MORE AWARDS THAN ANYONE WILL KNOW', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: GREY, a });
  chip('A DIRECT ANSWER, FOR ONCE', fs(3), fs(4.5), { size: 3, a });
}
function sSound(P) {
  const a = win(P, at('sound', 0), at('sound', .25), at('faked', 0), at('faked', .25)); if (a <= 0) return;
  bg('#0d1420', DEEP);
  const turn = ramp(P, at('sound', .1), at('sound', .95));
  clockFace(cw * .5, chh * .42, fs(6), turn * 3, GLOW, a);
  waves2(chh * .74, a, .4 + 1.4 * turn);
  text('ONLY TIME WILL TELL', cw / 2, chh * .16, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  chip('FEELING FOR THE SOUND OF TIME', fs(3), fs(4.5), { size: 3, a });
}
function sFaked(P) {
  const a = win(P, at('faked', 0), at('faked', .25), at('hospital', 0), at('hospital', .25)); if (a <= 0) return;
  bg('#161820', DEEP);
  const gone = ramp(P, at('faked', .3), at('faked', .8));
  figure(cw * .4, chh * .76, fs(3.2), GREY, a * (1 - gone * .75));
  text('“DIED” · DECEMBER 1987', cw * .4, chh * .3, { size: 2.9, align: 'center', fill: RED, a });
  pin(cw * .72, chh * .52, fs(2.2), a);
  text('THE PIN', cw * .72, chh * .74, { size: 2.6, align: 'center', fill: AMBER, a });
  text('“I HAVE ALREADY OUTLIVED MY LIFE EXPECTANCY”', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: '#e8e2d0', a });
  chip('A STAGED DEATH', fs(3), fs(4.5), { size: 3, a });
}
function sHospital(P) {
  const a = win(P, at('hospital', 0), at('hospital', .25), at('spirit', 0), at('spirit', .25)); if (a <= 0) return;
  bg('#1a1418', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .2, chh * .52, cw * .42, chh * .12); ctx.globalAlpha = 1;
  figure(cw * .34, chh * .52, fs(2), '#e8e2d0', a);
  figure(cw * .76, chh * .7, fs(3), AMBER, a);
  text('“I KNEW YOU’D COME, SON”', cw / 2, chh * .24, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('“BOMBERS… THEY MADE BOMBERS, DIDN’T THEY?”', cw / 2, chh * .36, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('THE DEATHBED VISIT', fs(3), fs(4.5), { size: 3, a });
}
function sSpirit(P) {
  const a = win(P, at('spirit', 0), at('spirit', .25), at('knee', 0), at('knee', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  const fly = ramp(P, at('spirit', .15), at('spirit', .9));
  stealth(cw * (.3 + .4 * fly), chh * .42, fs(3.4), a);
  ctx.globalAlpha = a * fly; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * (.3 + .4 * fly) - fs(8), chh * .46); ctx.quadraticCurveTo(cw * (.3 + .4 * fly), chh * .36, cw * (.3 + .4 * fly) + fs(8), chh * .46); ctx.stroke(); ctx.globalAlpha = 1;
  text('B-2 “SPIRIT”', cw / 2, chh * .68, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  text('MARCH 1992 · NEVER CONFIRMED', cw / 2, chh * .79, { size: 2.7, align: 'center', fill: GREY, a });
  chip('SURFING AN ELECTROSTATIC WAVE', fs(3), fs(4.5), { size: 3, a });
}
function sKnee(P) {
  const a = win(P, at('knee', 0), at('knee', .25), at('warehouse', 0), at('warehouse', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  ship(cw * .5, chh * .6, fs(4), a);
  waves(chh * .82, a);
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.fillRect(cw * .465, chh * .38, cw * .07, chh * .16); ctx.fillRect(cw * .42, chh * .435, cw * .16, chh * .05); ctx.globalAlpha = 1;
  text('A NAVY SICK BAY, SOMEWHERE', cw / 2, chh * .24, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('“BLEW MY KNEE OUT”', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('SPRING 2005', fs(3), fs(4.5), { size: 3, a });
}
function sWarehouse(P) {
  const a = win(P, at('warehouse', 0), at('warehouse', .25), at('time', 0), at('time', .25)); if (a <= 0) return;
  bg('#141a26', DEEP);
  crate(cw * .3, chh * .34, cw * .4, chh * .34, a);
  const glow = ramp(P, at('warehouse', .35), at('warehouse', .8));
  dot(cw * .5, chh * .51, fs(2.4), AMBER, a * glow * .8);
  text('“SOMEWHERE SAFE… REALLY SAFE”', cw / 2, chh * .22, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('THE VIRTUAL WAREHOUSE', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREY, a });
  chip('WHERE THE NOTEBOOKS WENT', fs(3), fs(4.5), { size: 3, a });
}
function sTime(P) {
  const a = win(P, at('time', 0), at('time', .25), at('ride', 0), at('ride', .25)); if (a <= 0) return;
  bg('#0d1420', DEEP);
  const bend = ramp(P, at('time', .25), at('time', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = chh * .5 + Math.sin(x * .03) * fs(.4) - Math.exp(-Math.pow((x - cw / 2) / (cw * .18), 2)) * fs(5) * bend; x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
  clockFace(cw * .22, chh * .3, fs(2.8), ramp(P, at('time', .1), at('time', .9)) * 2, AMBER, a);
  clockFace(cw * .78, chh * .3, fs(2.8), ramp(P, at('time', .1), at('time', .9)) * -1.5, GLOW, a);
  text('BEND GRAVITY → BEND TIME', cw / 2, chh * .82, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  chip('“IN YOUR LIFETIME” · 1965', fs(3), fs(4.5), { size: 3, a });
}
function sRide(P) {
  const a = win(P, at('ride', 0), at('ride', .25), at('finger', 0), at('finger', .25)); if (a <= 0) return;
  bg('#16202e', DEEP);
  const r = rng(11);
  for (let i = 0; i < 20; i++) dot(r() * cw, r() * chh * .45, fs(.35), PALE, a * .8);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c4a3a'; ctx.beginPath();
  ctx.moveTo(0, chh * .78); ctx.lineTo(cw * .4, chh * .6); ctx.lineTo(cw * .7, chh * .78); ctx.lineTo(cw, chh * .7); ctx.lineTo(cw, chh); ctx.lineTo(0, chh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  const go = ramp(P, at('ride', .3), at('ride', .85));
  dot(cw * (.2 + .55 * go), chh * (.5 - .18 * go), fs(1.8), AMBER, a);
  text('“I’M PACKING. WE ARE LEAVING.”', cw / 2, chh * .26, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  chip('JOSEPHINE’S “FLIGHT”', fs(3), fs(4.5), { size: 3, a });
}
function sFinger(P) {
  const a = win(P, at('finger', 0), at('finger', .25), at('fusion', 0), at('fusion', .25)); if (a <= 0) return;
  bg('#141216', DEEP);
  chair(cw * .42, chh * .62, fs(3.2), a);
  figure(cw * .42, chh * .66, fs(2.2), '#e8e2d0', a);
  const resc = ramp(P, at('finger', .4), at('finger', .8));
  figure(cw * (.85 - .25 * resc), chh * .72, fs(2.8), AMBER, a * resc);
  text('1936', cw / 2, chh * .22, { size: 4, align: 'center', fill: RED, a });
  text('“LETS GET HIM OUT OF HERE”', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('THE THIRD ACCOUNT', fs(3), fs(4.5), { size: 3, a });
}
function sFusion(P) {
  const a = win(P, at('fusion', 0), at('fusion', .25), at('pin', 0), at('pin', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  const pulse = ramp(P, at('fusion', .2), at('fusion', .9));
  dot(cw * .5, chh * .44, fs(3 + 1.2 * pulse), AMBER, a * .9);
  ring(cw * .5, chh * .44, fs(5.5), AMBER, 2, a * .6);
  ring(cw * .5, chh * .44, fs(7.5), GLOW, 1.6, a * .45);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .78, chh * .62, cw * .1, chh * .16); ctx.globalAlpha = 1;
  text('BADGE', cw * .83, chh * .72, { size: 1.9, align: 'center', fill: DEEP, a });
  text('“YES, THERE WAS FUSION WORK AT DECKER’S”', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('A PAGE FROM FARNSWORTH’S PATENT', fs(3), fs(4.5), { size: 3, a });
}
function sPin(P) {
  const a = win(P, at('pin', 0), at('pin', .25), at('beach', 0), at('beach', .25)); if (a <= 0) return;
  bg('#161a26', DEEP);
  doc(cw * .12, chh * .3, cw * .2, chh * .28, a);
  text('“TIMING”', cw * .22, chh * .24, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('JUNE 27, 2005', cw * .22, chh * .68, { size: 2.4, align: 'center', fill: GREY, a });
  const give = ramp(P, at('pin', .4), at('pin', .8));
  pin(cw * (.55 + .15 * give), chh * .5, fs(2.6), a * give);
  ctx.globalAlpha = a * give; ctx.fillStyle = '#8a94a0'; ctx.beginPath();
  ctx.ellipse(cw * (.55 + .15 * give), chh * .62, fs(4), fs(1.4), 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  text('THE PIN, RETURNED', cw * .7, chh * .84, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('THE LAST EMAIL', fs(3), fs(4.5), { size: 3, a });
}
function sBeach(P) {
  const a = ramp(P, at('beach', 0), at('beach', .3)); if (a <= 0) return;
  bg('#1c2a33', '#0d1512');
  const r = rng(23);
  for (let i = 0; i < 30; i++) dot(r() * cw, r() * chh * .4, fs(.35), PALE, a * .85);
  waves(chh * .72, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(0, chh * .8, cw, chh * .2); ctx.globalAlpha = 1;
  const t = ramp(P, at('beach', .3), at('beach', .95));
  fire(cw * .5, chh * .78, fs(2.6), a, t);
  figure(cw * .36, chh * .92, fs(2), '#e8e2d0', a);
  figure(cw * .64, chh * .92, fs(2), AMBER, a);
  text('SIXTEEN ABOARD — OR SEVENTEEN?', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('LISTEN FOR THE SOUND OF TIME', cw / 2, chh * .31, { size: 3.2, align: 'center', fill: '#f2e8cf', a });
}

scrollStory(P => {
  sLetter(P); sOperative(P); sSound(P); sFaked(P); sHospital(P); sSpirit(P); sKnee(P);
  sWarehouse(P); sTime(P); sRide(P); sFinger(P); sFusion(P); sPin(P); sBeach(P);
  paperTop(.6);
});
