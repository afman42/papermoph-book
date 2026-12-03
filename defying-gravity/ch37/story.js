/* story.js — Defying Gravity, Chapter 35 "Something Changed": one scene per step, drawn from P alone. */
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
function ship(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2.2, y); ctx.lineTo(x + s * 2.2, y); ctx.lineTo(x + s * 1.5, y + s * .7); ctx.lineTo(x - s * 1.5, y + s * .7); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .7, y - s * .8, s * 1.4, s * .8);
  ctx.fillRect(x - s * .08, y - s * 1.7, s * .16, s * .9); ctx.globalAlpha = 1;
}
function sub(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 2.4, s * .55, 0, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .4, y - s * 1.1, s * .8, s * .6); ctx.globalAlpha = 1;
}
function capacitor(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(x, y - s * 1.2); ctx.lineTo(x, y - s * .3);
  ctx.moveTo(x - s * .8, y - s * .3); ctx.lineTo(x + s * .8, y - s * .3);
  ctx.moveTo(x - s * .8, y + s * .3); ctx.lineTo(x + s * .8, y + s * .3);
  ctx.moveTo(x, y + s * .3); ctx.lineTo(x, y + s * 1.2); ctx.stroke(); ctx.globalAlpha = 1;
}

function sCurtain(P) {
  const a = win(P, at('curtain', 0), at('curtain', .25), at('promotion', 0), at('promotion', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 4);
  ship(cw * .5, chh * .5, fs(3.2), PALE, a);
  waves(chh * .68, a);
  const t = ramp(P, at('curtain', .3), at('curtain', .9));
  ctx.globalAlpha = a * t * .85; ctx.fillStyle = '#0a0f1a'; ctx.fillRect(0, chh * .3, cw, chh * .42); ctx.globalAlpha = 1;
  text('MARCH 1933', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('BEHIND THE CURTAIN', fs(3), fs(4.5), { size: 3, a });
}

function sPromotion(P) {
  const a = win(P, at('promotion', 0), at('promotion', .25), at('cuts', 0), at('cuts', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  const t = ramp(P, at('promotion', .3), at('promotion', .85));
  text('LT. (JG)', cw / 2, chh * .5, { size: 3.4, align: 'center', fill: '#3a6ea5', a: a * t });
  figure(cw * .5, chh * .86, fs(2.2), AMBER, a);
  text('APRIL 22, 1933', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PROMOTED — AND DISMISSED', fs(3), fs(4.5), { size: 3, a });
}

function sCuts(P) {
  const a = win(P, at('cuts', 0), at('cuts', .25), at('robinson', 0), at('robinson', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('cuts', .2 + i * .12), at('cuts', .4 + i * .12));
    ctx.globalAlpha = a; ctx.fillStyle = i < 2 ? RED : GREY;
    ctx.fillRect(cw * (.18 + i * .17), chh * (.62 - .08 * i * t), cw * .11, chh * (.08 + .08 * i * t)); ctx.globalAlpha = 1;
  }
  text('DRASTIC CUTS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('BUDGET CONTRACTION', fs(3), fs(4.5), { size: 3, a });
}

function sRobinson(P) {
  const a = win(P, at('robinson', 0), at('robinson', .25), at('memo', 0), at('memo', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  figure(cw * .25, chh * .8, fs(2.6), PALE, a);
  figure(cw * .75, chh * .8, fs(2.6), GLOW, a);
  const t = ramp(P, at('robinson', .2), at('robinson', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .28, chh * .5); ctx.quadraticCurveTo(cw * .5, chh * .3, cw * (.28 + .44 * t), chh * .5); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('MAY 9, 1933', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A CALL FROM THE MAJORITY LEADER', fs(3), fs(4.5), { size: 3, a });
}

function sMemo(P) {
  const a = win(P, at('memo', 0), at('memo', .25), at('genius', 0), at('genius', .25)); if (a <= 0) return;
  bg('#14141c', DEEP);
  doc(cw * .3, chh * .26, cw * .4, chh * .42, a);
  const t = ramp(P, at('memo', .3), at('memo', .85));
  text('NO FUNDS AVAILABLE', cw / 2, chh * .5, { size: 3, align: 'center', fill: RED, a: a * t });
  text('$5,000 – $10,000', cw / 2, chh * .8, { size: 2.9, align: 'center', fill: GREY, a });
  chip('MEMORANDUM FOR REAR ADMIRAL BRISNER', fs(3), fs(4.5), { size: 3, a });
}

function sGenius(P) {
  const a = win(P, at('genius', 0), at('genius', .25), at('refusal', 0), at('refusal', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  const t = ramp(P, at('genius', .2), at('genius', .85));
  dot(cw * .5, chh * .44, fs(1.4 + 1.2 * t), AMBER, a);
  ring(cw * .5, chh * .44, fs(3.5 + 2 * t), AMBER, 2, a * .6);
  figure(cw * .5, chh * .86, fs(2.2), PALE, a);
  text('MAY 12, 1933', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('“BROWN IS A GENIUS”', fs(3), fs(4.5), { size: 3, a });
}

function sRefusal(P) {
  const a = win(P, at('refusal', 0), at('refusal', .25), at('deeper', 0), at('deeper', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  const t = ramp(P, at('refusal', .3), at('refusal', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .38, chh * .34); ctx.lineTo(cw * (.38 + .24 * t), chh * (.34 + .22 * t));
  ctx.moveTo(cw * .62, chh * .34); ctx.lineTo(cw * (.62 - .24 * t), chh * (.34 + .22 * t)); ctx.stroke(); ctx.globalAlpha = 1;
  text('MAY 15, 1933', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('CANNOT BE JUSTIFIED', fs(3), fs(4.5), { size: 3, a });
}

function sDeeper(P) {
  const a = win(P, at('deeper', 0), at('deeper', .25), at('equipment', 0), at('equipment', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  waves(chh * .32, a);
  const t = ramp(P, at('deeper', .2), at('deeper', .85));
  sub(cw * .5, chh * (.44 + .26 * t), fs(3), GREY, a);
  waves(chh * .82, a * .5);
  text('AN INTEREST IN A PROMISING INDIVIDUAL', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A DEEPER DRAFT THAN BOTH', fs(3), fs(4.5), { size: 3, a });
}

function sEquipment(P) {
  const a = win(P, at('equipment', 0), at('equipment', .25), at('orville', 0), at('orville', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  capacitor(cw * .3, chh * .46, fs(3.4), GLOW, a);
  capacitor(cw * .55, chh * .46, fs(2.6), GLOW, a);
  const t = ramp(P, at('equipment', .25), at('equipment', .85));
  ring(cw * .78, chh * .46, fs(2.4), AMBER, 2.5, a);
  dot(cw * .78 + Math.cos(t * 6.28) * fs(2.4), chh * .46 + Math.sin(t * 6.28) * fs(2.4), fs(.6), AMBER, a);
  text('MAY 19, 1933', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('CAN I HAVE MY STUFF BACK?', fs(3), fs(4.5), { size: 3, a });
}

function sOrville(P) {
  const a = win(P, at('orville', 0), at('orville', .25), at('joseph', 0), at('joseph', .25)); if (a <= 0) return;
  bg('#1a1414', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c2424'; ctx.fillRect(cw * .38, chh * .18, cw * .24, chh * .56); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(cw * .46, chh * .28, cw * .08, chh * .1); ctx.globalAlpha = 1;
  const t = ramp(P, at('orville', .25), at('orville', .85));
  dot(cw * .5, chh * (.42 + .3 * t), fs(.7), PALE, a * (1 - t * .5));
  text('FEBRUARY 1932', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A “TRAGIC ACCIDENT”', fs(3), fs(4.5), { size: 3, a });
}

function sJoseph(P) {
  const a = win(P, at('joseph', 0), at('joseph', .25), at('hawthorne', 0), at('hawthorne', .25)); if (a <= 0) return;
  bg('#14201a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(cw * .3, chh * .36, cw * .4, chh * .3); ctx.globalAlpha = 1;
  figure(cw * .42, chh * .86, fs(2.4), PALE, a);
  figure(cw * .58, chh * .86, fs(2.4), AMBER, a);
  const t = ramp(P, at('joseph', .3), at('joseph', .8));
  dot(cw * .5, chh * .62, fs(1 + .6 * t), GLOW, a);
  text('MARCH 13, 1934', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('JOSEPH TOWNSEND BROWN', fs(3), fs(4.5), { size: 3, a });
}

function sHawthorne(P) {
  const a = win(P, at('hawthorne', 0), at('hawthorne', .25), at('auction', 0), at('auction', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('hawthorne', .2), at('hawthorne', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .52, cw * .26, chh * .16, 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .52, fs(1 + 1.4 * t), GLOW, a * .7);
  waves(chh * .84, a * .6);
  text('SPRING 1936', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE HAWTHORNE POOL', fs(3), fs(4.5), { size: 3, a });
}

function sAuction(P) {
  const a = ramp(P, at('auction', 0), at('auction', .3)); if (a <= 0) return;
  bg('#1c1a14', DEEP);
  const t = ramp(P, at('auction', .2), at('auction', .85));
  ctx.globalAlpha = a; ctx.fillStyle = '#2c2a20'; ctx.fillRect(cw * .3, chh * .4, cw * .4, chh * .34); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .62, chh * (.3 + .14 * t)); ctx.lineTo(cw * .52, chh * (.42 + .14 * t)); ctx.stroke(); ctx.globalAlpha = 1;
  text('$24,000 APPRAISED · $21,000 SOLD', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('MAY 1937', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: GREY, a });
  chip('TROUBLE BREWING IN PARADISE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sCurtain(P); sPromotion(P); sCuts(P); sRobinson(P); sMemo(P); sGenius(P);
  sRefusal(P); sDeeper(P); sEquipment(P); sOrville(P); sJoseph(P); sHawthorne(P); sAuction(P);
  paperTop(.6);
});
