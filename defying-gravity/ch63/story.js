/* story.js — Defying Gravity, Chapter 61 "Will You Please Come With Us?": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2', PINK = '#e8a7c3';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function island(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GREEN; ctx.beginPath(); ctx.ellipse(x, y, s * 2.2, s * .7, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .1, y - s * 1.6, s * .2, s * 1.2); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = Math.max(2, s * .14); ctx.beginPath();
  ctx.moveTo(x, y - s * 1.6); ctx.quadraticCurveTo(x - s, y - s * 2.1, x - s * 1.5, y - s * 1.5);
  ctx.moveTo(x, y - s * 1.6); ctx.quadraticCurveTo(x + s, y - s * 2.1, x + s * 1.5, y - s * 1.5); ctx.stroke(); ctx.globalAlpha = 1;
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function truck(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 2.2, y - s * 1.1, s * 3.2, s * 1.4);
  ctx.fillRect(x + s * 1, y - s * .7, s * 1.2, s * 1);
  ctx.beginPath(); ctx.arc(x - s * 1.4, y + s * .45, s * .45, 0, 7); ctx.arc(x + s * 1.4, y + s * .45, s * .45, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function trainCar(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * 2, y - s * 1.2, s * 4, s * 1.8); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) dot(x + s * (-1.4 + i * .9), y - s * .3, s * .22, PALE, a * .7);
}
function mountain(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.beginPath();
  ctx.moveTo(x - s * 2.4, y); ctx.lineTo(x, y - s * 2.6); ctx.lineTo(x + s * 2.4, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALE; ctx.beginPath(); ctx.moveTo(x - s * .6, y - s * 1.95); ctx.lineTo(x, y - s * 2.6); ctx.lineTo(x + s * .6, y - s * 1.95); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function plumb(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + s * 2); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y + s * 2.2, s * .35, GREY, a);
}
function spark(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.lineTo(x - s * .3, y - s * .5); ctx.lineTo(x + s * .2, y + s * .4); ctx.lineTo(x + s, y - s * .3); ctx.stroke(); ctx.globalAlpha = 1;
}

function sBaby(P) {
  const a = win(P, at('baby', 0), at('baby', .25), at('hawaiiplan', 0), at('hawaiiplan', .25)); if (a <= 0) return;
  bg('#1c1620', DEEP);
  figure(cw * .42, chh * .88, fs(2.4), PALE, a);
  figure(cw * .54, chh * .88, fs(3), AMBER, a);
  dot(cw * .47, chh * .62, fs(1), PINK, a);
  text('DECEMBER 1945 · LINDA IS BORN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE BABY WAS NEVER SENT BACK', fs(3), fs(4.5), { size: 3, a });
}
function sHawaiiplan(P) {
  const a = win(P, at('hawaiiplan', 0), at('hawaiiplan', .25), at('terms', 0), at('terms', .25)); if (a <= 0) return;
  bg('#0f2436', '#08131f');
  waves(chh * .7, a);
  island(cw * .68, chh * .62, fs(3.4), a);
  figure(cw * .3, chh * .9, fs(2.4), AMBER, a);
  const t = ramp(P, at('hawaiiplan', .25), at('hawaiiplan', .85));
  ctx.globalAlpha = a * t; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .32, chh * .7); ctx.quadraticCurveTo(cw * .5, chh * .4, cw * .66, chh * .58); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('TWO THOUSAND MILES OF OCEAN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A LAB NEAR PEARL HARBOR?', fs(3), fs(4.5), { size: 3, a });
}
function sTerms(P) {
  const a = win(P, at('terms', 0), at('terms', .25), at('hunt', 0), at('hunt', .25)); if (a <= 0) return;
  bg('#181420', DEEP);
  figure(cw * .42, chh * .86, fs(2.8), PALE, a);
  dot(cw * .48, chh * .6, fs(1), PINK, a);
  figure(cw * .62, chh * .86, fs(2.8), AMBER, a);
  text('“STAY UNTIL THE BABY IS AT LEAST TWO”', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('JOSEPHINE’S TERMS', fs(3), fs(4.5), { size: 3, a });
}
function sHunt(P) {
  const a = win(P, at('hunt', 0), at('hunt', .25), at('chaos', 0), at('chaos', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  for (let i = 0; i < 5; i++) figure(cw * (.2 + i * .14), chh * .8, fs(2.2), GREY, a * .85);
  figure(cw * .5, chh * .62, fs(2.4), GLOW, a);
  text('GERMAN SCIENTISTS OF A CERTAIN STRIPE', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('SARBACHER AND O’RILEY', fs(3), fs(4.5), { size: 3, a });
}
function sChaos(P) {
  const a = win(P, at('chaos', 0), at('chaos', .25), at('vonluck', 0), at('vonluck', .25)); if (a <= 0) return;
  bg('#241a12', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#4a3826'; ctx.fillRect(0, chh * .78, cw, chh * .22); ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) figure(cw * (.14 + i * .14), chh * (.88 + (i % 2) * .03), fs(2), GREY, a);
  for (let i = 0; i < 3; i++) { ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(cw * (.2 + i * .26), chh * .34, cw * .1, chh * .12); ctx.globalAlpha = 1; }
  text('WHITE FLAGS AND SHEETS EVERYWHERE', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('“WE WERE LOOKING FOR JUST ONE MAN”', fs(3), fs(4.5), { size: 3, a });
}
function sVonluck(P) {
  const a = win(P, at('vonluck', 0), at('vonluck', .25), at('mine', 0), at('mine', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  trainCar(cw * .32, chh * .56, fs(3), a);
  trainCar(cw * .68, chh * .56, fs(3), a);
  dot(cw * .82, chh * .2, fs(2.4), AMBER, a * .9);
  text('SIXTY MEN TO A CATTLE TRUCK', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('COLONEL HANS VON LUCK, CAPTURED', fs(3), fs(4.5), { size: 3, a });
}
function sMine(P) {
  const a = win(P, at('mine', 0), at('mine', .25), at('winter', 0), at('winter', .25)); if (a <= 0) return;
  bg('#101418', DEEP);
  mountain(cw * .5, chh * .72, fs(4), a);
  figure(cw * .42, chh * .9, fs(2.2), GREY, a);
  figure(cw * .58, chh * .9, fs(2.2), GLOW, a);
  plumb(cw * .58, chh * .6, fs(1.6), a);
  text('A PANZER COMMANDER DOWN THE MINE', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('TKBULI, SOVIET GEORGIA', fs(3), fs(4.5), { size: 3, a });
}
function sWinter(P) {
  const a = win(P, at('winter', 0), at('winter', .25), at('convoy', 0), at('convoy', .25)); if (a <= 0) return;
  bg('#16202e', DEEP);
  mountain(cw * .26, chh * .74, fs(3.4), a);
  mountain(cw * .74, chh * .74, fs(3.8), a);
  figure(cw * .26, chh * .9, fs(2.2), GLOW, a);
  figure(cw * .74, chh * .9, fs(2.2), AMBER, a);
  text('A WINTER APART', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('SPRING 1946 · TOP OF THE LIST', fs(3), fs(4.5), { size: 3, a });
}
function sConvoy(P) {
  const a = win(P, at('convoy', 0), at('convoy', .25), at('found', 0), at('found', .25)); if (a <= 0) return;
  bg('#241a12', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#4a3826'; ctx.fillRect(0, chh * .8, cw, chh * .2); ctx.globalAlpha = 1;
  const t = ramp(P, at('convoy', .15), at('convoy', .9));
  truck(cw * (.2 + .35 * t), chh * .74, fs(2.8), '#4a5a44', a);
  truck(cw * (.12 + .3 * t), chh * .66, fs(2.2), '#39424d', a);
  text('WEEKS GROANING IN A 6x6 STUDER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('BOLTS OF FLANNEL', fs(3), fs(4.5), { size: 3, a });
}
function sFound(P) {
  const a = win(P, at('found', 0), at('found', .25), at('please', 0), at('please', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  ctx.globalAlpha = a; ctx.fillStyle = '#8a94a0'; ctx.fillRect(cw * .6, chh * .62, cw * .26, chh * .18); ctx.globalAlpha = 1;
  figure(cw * .44, chh * .88, fs(2.4), GLOW, a);
  plumb(cw * .44, chh * .56, fs(1.8), a);
  figure(cw * .68, chh * .9, fs(2.2), GREY, a);
  text('HOLDING A STRING LINE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THEY FOUND THEIR MAN', fs(3), fs(4.5), { size: 3, a });
}
function sPlease(P) {
  const a = win(P, at('please', 0), at('please', .25), at('thankyou', 0), at('thankyou', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  figure(cw * .38, chh * .86, fs(2.6), AMBER, a);
  figure(cw * .52, chh * .86, fs(2.6), GLOW, a);
  figure(cw * .7, chh * .86, fs(2.6), GREY, a);
  text('“SIR, WILL YOU PLEASE COME WITH US?”', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE SOVIETS NEVER KNEW HIS VALUE', fs(3), fs(4.5), { size: 3, a });
}
function sThankyou(P) {
  const a = win(P, at('thankyou', 0), at('thankyou', .25), at('miethe', 0), at('miethe', .25)); if (a <= 0) return;
  bg('#241a12', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#4a3826'; ctx.fillRect(0, chh * .82, cw, chh * .18); ctx.globalAlpha = 1;
  figure(cw * .4, chh * .9, fs(2.4), AMBER, a);
  figure(cw * .62, chh * .9, fs(2.4), GREY, a);
  text('“THANK YOU, SIR”', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('LEFT BEHIND IN THE MUCK', fs(3), fs(4.5), { size: 3, a });
}
function sMiethe(P) {
  const a = ramp(P, at('miethe', 0), at('miethe', .3)); if (a <= 0) return;
  bg('#0f2436', '#08131f');
  mountain(cw * .3, chh * .76, fs(3.6), a);
  mountain(cw * .72, chh * .76, fs(3.2), a);
  const t = ramp(P, at('miethe', .2), at('miethe', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .18, chh * .86); ctx.quadraticCurveTo(cw * .5, chh * .55, cw * (.18 + .64 * t), chh * .86 + (chh * .6 - chh * .86) * t); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  spark(cw * .5, chh * .3, fs(2.4), a * t);
  text('HIGH VOLTAGE DISCHARGES', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('RICHARD MIETHE → CANADA', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sBaby(P); sHawaiiplan(P); sTerms(P); sHunt(P); sChaos(P); sVonluck(P); sMine(P);
  sWinter(P); sConvoy(P); sFound(P); sPlease(P); sThankyou(P); sMiethe(P);
  paperTop(.6);
});
