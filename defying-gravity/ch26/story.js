/* story.js — Defying Gravity, Chapter 24 "Opportunities For Technicians And Scientists": one scene per step, drawn from P alone. */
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
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function anchor(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .18); ctx.beginPath();
  ctx.arc(x, y - s * 1.1, s * .35, 0, 7); ctx.moveTo(x, y - s * .75); ctx.lineTo(x, y + s);
  ctx.moveTo(x - s * .6, y - s * .35); ctx.lineTo(x + s * .6, y - s * .35);
  ctx.moveTo(x - s * .8, y + s * .5); ctx.quadraticCurveTo(x, y + s * 1.15, x + s * .8, y + s * .5); ctx.stroke(); ctx.globalAlpha = 1;
}
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 40; i++) dot(r() * cw, r() * chh * .5, fs(.18), PALE, a * .6);
}

function sLoved(P) {
  const a = win(P, at('loved', 0), at('loved', .25), at('boats', 0), at('boats', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 3);
  ship(cw * .5, chh * .5, fs(3.2), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('LARGE BATTLESHIP, SMALL BOY', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ALWAYS LOVED THE NAVY', fs(3), fs(4.5), { size: 3, a });
}

function sBoats(P) {
  const a = win(P, at('boats', 0), at('boats', .25), at('gravitator', 0), at('gravitator', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('THE VIKING LIFE-RING', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('BUCKEYE LAKE SUMMERS', fs(3), fs(4.5), { size: 3, a });
}

function sGravitator(P) {
  const a = win(P, at('gravitator', 0), at('gravitator', .25), at('unhappy', 0), at('unhappy', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('gravitator', .2), at('gravitator', .8));
  sub(cw * .5, chh * (.34 + .3 * t), fs(3), GREY, a);
  waves(chh * .3, a); waves(chh * .82, a * .5);
  ring(cw * .5, chh * (.34 + .3 * t), fs(4.5), GLOW, 2, a * .6);
  text('TWO BOATS, ONE DEVICE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HOW I CONTROL GRAVITATION, 1929', fs(3), fs(4.5), { size: 3, a });
}

function sUnhappy(P) {
  const a = win(P, at('unhappy', 0), at('unhappy', .25), at('letter', 0), at('letter', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  anchor(cw * .5, chh * .44, fs(4), AMBER, a);
  const t = ramp(P, at('unhappy', .2), at('unhappy', .85));
  dot(cw * .5, chh * .44, fs(1 + 2 * t), GLOW, a * .5);
  figure(cw * .5, chh * .86, fs(2.2), PALE, a);
  text('GROVEL FOR FUNDS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('NOT PARTICULARLY HAPPY', fs(3), fs(4.5), { size: 3, a });
}

function sLetter(P) {
  const a = win(P, at('letter', 0), at('letter', .25), at('reply', 0), at('reply', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  const t = ramp(P, at('letter', .2), at('letter', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cw * .5, chh * .46, fs(6), 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5 + Math.cos(t * 6.28) * fs(6), chh * .46 + Math.sin(t * 6.28) * fs(6), fs(1), GREEN, a);
  dot(cw * .5, chh * .46, fs(1.4), AMBER, a);
  text('TO THE BUREAU OF NAVIGATION', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DECEMBER 4, 1929', fs(3), fs(4.5), { size: 3, a });
}

function sReply(P) {
  const a = win(P, at('reply', 0), at('reply', .25), at('affidavit', 0), at('affidavit', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  doc(cw * .2, chh * .3, cw * .24, chh * .3, a);
  doc(cw * .56, chh * .3, cw * .24, chh * .3, a);
  const t = ramp(P, at('reply', .3), at('reply', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .45); ctx.lineTo(cw * (.44 + .12 * t), chh * .45); ctx.stroke(); ctx.globalAlpha = 1;
  text('SPECIALISTS OF HIGH QUALIFICATIONS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE SPECIAL SERVICE BRANCH', fs(3), fs(4.5), { size: 3, a });
}

function sAffidavit(P) {
  const a = win(P, at('affidavit', 0), at('affidavit', .25), at('enlisted', 0), at('enlisted', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 9);
  ship(cw * .5, chh * .5, fs(3.2), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('VIABILITY AND ORIGINALITY', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DR. BIEFELD VISITS, AUGUST 1930', fs(3), fs(4.5), { size: 3, a });
}

function sEnlisted(P) {
  const a = win(P, at('enlisted', 0), at('enlisted', .25), at('honor', 0), at('honor', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('LOWEST RANK IN THE NAVY', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('APPRENTICE SEAMAN, CLEVELAND', fs(3), fs(4.5), { size: 3, a });
}

function sHonor(P) {
  const a = win(P, at('honor', 0), at('honor', .25), at('chaplain', 0), at('chaplain', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('honor', .2), at('honor', .8));
  sub(cw * .5, chh * (.34 + .3 * t), fs(3), GREY, a);
  waves(chh * .3, a); waves(chh * .82, a * .5);
  ring(cw * .5, chh * (.34 + .3 * t), fs(4.5), GLOW, 2, a * .6);
  text('ONE OF 103', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HONOR RECRUIT, COMPANY SEVEN', fs(3), fs(4.5), { size: 3, a });
}

function sChaplain(P) {
  const a = win(P, at('chaplain', 0), at('chaplain', .25), at('offer', 0), at('offer', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  anchor(cw * .5, chh * .44, fs(4), AMBER, a);
  const t = ramp(P, at('chaplain', .2), at('chaplain', .85));
  dot(cw * .5, chh * .44, fs(1 + 2 * t), GLOW, a * .5);
  figure(cw * .5, chh * .86, fs(2.2), PALE, a);
  text('A LIFELONG DREAM', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE CHAPLAIN LISTENS', fs(3), fs(4.5), { size: 3, a });
}

function sOffer(P) {
  const a = ramp(P, at('offer', 0), at('offer', .3)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  const t = ramp(P, at('offer', .2), at('offer', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cw * .5, chh * .46, fs(6), 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5 + Math.cos(t * 6.28) * fs(6), chh * .46 + Math.sin(t * 6.28) * fs(6), fs(1), GREEN, a);
  dot(cw * .5, chh * .46, fs(1.4), AMBER, a);
  text('$20,000 OF EQUIPMENT', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('REPORT TO ANACOSTIA', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sLoved(P); sBoats(P); sGravitator(P); sUnhappy(P); sLetter(P); sReply(P); sAffidavit(P); sEnlisted(P); sHonor(P); sChaplain(P); sOffer(P);
  paperTop(.6);
});
