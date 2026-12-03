/* story.js — Defying Gravity, Chapter 59 "The Whole Deal": one scene per step, drawn from P alone. */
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
function tree(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .6, s * .16, s * .6);
  ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(x, y - s * 1.1, s * .55, 0, 7); ctx.arc(x - s * .4, y - s * .8, s * .38, 0, 7); ctx.arc(x + s * .4, y - s * .8, s * .38, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function lion(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#8a7a5a'; ctx.fillRect(x - s * 1.6, y - s * .2, s * 3.2, s * .35);
  ctx.fillStyle = AMBER; ctx.beginPath(); ctx.ellipse(x, y - s * .7, s * 1.3, s * .55, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(x + s * 1.25, y - s * 1.05, s * .5, 0, 7); ctx.fill();
  ctx.strokeStyle = GREEN; ctx.lineWidth = Math.max(2, s * .16); ctx.beginPath();
  ctx.moveTo(x - s * 1.4, y - s * .25); ctx.quadraticCurveTo(x, y - s * .55, x + s * 1.3, y - s * .3); ctx.stroke(); ctx.globalAlpha = 1;
}
function hotel(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * 1.2, y - s * 2.6, s * 2.4, s * 5.2); ctx.globalAlpha = 1;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) dot(x + s * (-.7 + c * .7), y + s * (-2 + r * .8), s * .14, AMBER, a * .9);
}
function house(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s * 1.6, y - s * 1.2, s * 3.2, s * 2.2);
  ctx.beginPath(); ctx.moveTo(x - s * 1.9, y - s * 1.2); ctx.lineTo(x, y - s * 2.3); ctx.lineTo(x + s * 1.9, y - s * 1.2); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  dot(x - s * .6, y - s * .3, s * .22, AMBER, a); dot(x + s * .6, y - s * .3, s * .22, AMBER, a);
}
function saucer(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GLOW; ctx.beginPath(); ctx.ellipse(x, y, s * 2, s * .55, 0, 0, 7); ctx.fill();
  ctx.fillStyle = PALE; ctx.beginPath(); ctx.ellipse(x, y - s * .45, s * .9, s * .5, 0, Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = -1; i <= 1; i++) dot(x + i * s, y + s * .1, s * .16, AMBER, a);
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

function sSquare(P) {
  const a = win(P, at('square', 0), at('square', .25), at('wait', 0), at('wait', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(0, chh * .74, cw, chh * .26); ctx.globalAlpha = 1;
  tree(cw * .16, chh * .86, fs(5), a); tree(cw * .84, chh * .88, fs(5.5), a);
  lion(cw * .5, chh * .72, fs(3.4), a);
  text('A GREEN COUNTRY TOWNE, 1680s', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE RITTENHOUSE LION', fs(3), fs(4.5), { size: 3, a });
}
function sWait(P) {
  const a = win(P, at('wait', 0), at('wait', .25), at('alfie', 0), at('alfie', .25)); if (a <= 0) return;
  bg('#1a2433', '#0d1218');
  lion(cw * .5, chh * .5, fs(3), a * .8);
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .34, chh * .74, cw * .32, chh * .04); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .9, fs(2.2), PINK, a);
  const t = ramp(P, at('wait', .25), at('wait', .85));
  clockFace(cw * .8, chh * .24, fs(2.8), t * .5, GREY, a);
  text('HALF AN HOUR EARLY', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('WATCHING FOR MORGAN', fs(3), fs(4.5), { size: 3, a });
}
function sAlfie(P) {
  const a = win(P, at('alfie', 0), at('alfie', .25), at('walk', 0), at('walk', .25)); if (a <= 0) return;
  bg('#141c28', DEEP);
  figure(cw * .38, chh * .82, fs(2.8), GLOW, a);
  figure(cw * .56, chh * .82, fs(2.8), GREY, a);
  figure(cw * .78, chh * .9, fs(2.2), PINK, a);
  const t = ramp(P, at('alfie', .2), at('alfie', .9));
  clockFace(cw * .47, chh * .34, fs(3), t * 1.2, AMBER, a);
  text('“ALFIE! WHEN DID YOU GET IN FROM NEW YORK?”', cw / 2, chh * .14, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('IGNORED FOR TEN MINUTES', fs(3), fs(4.5), { size: 3, a });
}
function sWalk(P) {
  const a = win(P, at('walk', 0), at('walk', .25), at('drake', 0), at('drake', .25)); if (a <= 0) return;
  bg('#101826', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a3230'; ctx.fillRect(0, chh * .8, cw, chh * .2); ctx.globalAlpha = 1;
  const t = ramp(P, at('walk', .15), at('walk', .9));
  figure(cw * (.3 + .25 * t), chh * .94, fs(2.4), GLOW, a);
  figure(cw * (.38 + .25 * t), chh * .94, fs(2.4), PINK, a);
  text('“LET’S WALK, LINDA”', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('TURN THE HORSE, WALK IT ROUND', fs(3), fs(4.5), { size: 3, a });
}
function sDrake(P) {
  const a = win(P, at('drake', 0), at('drake', .25), at('overheard', 0), at('overheard', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  hotel(cw * .5, chh * .5, fs(3.2), a);
  figure(cw * .42, chh * .94, fs(2), GLOW, a);
  figure(cw * .56, chh * .94, fs(2), PINK, a);
  text('YOU CAN SEE THE DRAKE FROM ANYWHERE', cw / 2, chh * .12, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('EVERYTHING SO PROPER', fs(3), fs(4.5), { size: 3, a });
}
function sOverheard(P) {
  const a = win(P, at('overheard', 0), at('overheard', .25), at('bag', 0), at('bag', .25)); if (a <= 0) return;
  bg('#181420', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .48, chh * .2, cw * .04, chh * .6); ctx.globalAlpha = 1;
  figure(cw * .32, chh * .84, fs(2.4), AMBER, a);
  figure(cw * .68, chh * .84, fs(2.4), GLOW, a);
  figure(cw * .8, chh * .9, fs(2), PINK, a);
  const t = ramp(P, at('overheard', .3), at('overheard', .85));
  ctx.globalAlpha = a * t; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([4, 5]); ctx.beginPath();
  ctx.moveTo(cw * .66, chh * .62); ctx.quadraticCurveTo(cw * .74, chh * .5, cw * .79, chh * .68); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('“I’VE DECIDED TO GO IN THAT DIRECTION…”', cw / 2, chh * .14, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('OVERHEARD FROM THE KITCHEN', fs(3), fs(4.5), { size: 3, a });
}
function sBag(P) {
  const a = win(P, at('bag', 0), at('bag', .25), at('farm', 0), at('farm', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .6, chh * .3, cw * .06, chh * .52); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#8a5a3a'; ctx.fillRect(cw * .42, chh * .66, cw * .16, chh * .14); ctx.globalAlpha = 1;
  figure(cw * .3, chh * .9, fs(2.4), GLOW, a);
  figure(cw * .38, chh * .9, fs(2.4), PINK, a);
  text('“DON’T UNPACK. WE NEED SOME TIME TOGETHER.”', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('THE BAG BY THE DOOR', fs(3), fs(4.5), { size: 3, a });
}
function sFarm(P) {
  const a = win(P, at('farm', 0), at('farm', .25), at('orders', 0), at('orders', .25)); if (a <= 0) return;
  bg('#1a2a1e', '#0d1512');
  house(cw * .5, chh * .62, fs(3.6), PALE, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c4a7a'; ctx.fillRect(cw * .36, chh * .78, cw * .28, chh * .08); ctx.globalAlpha = 1;
  dot(cw * .82, chh * .2, fs(2.4), AMBER, a * .9);
  tree(cw * .14, chh * .9, fs(4.5), a);
  text('BLUE SHEETS, ROSES AND DAISIES', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE FARMHOUSE TO VALLEY FORGE', fs(3), fs(4.5), { size: 3, a });
}
function sOrders(P) {
  const a = win(P, at('orders', 0), at('orders', .25), at('marry', 0), at('marry', .25)); if (a <= 0) return;
  bg('#241a12', DEEP);
  house(cw * .72, chh * .6, fs(3), RED, a);
  doc(cw * .2, chh * .3, cw * .24, chh * .34, a);
  figure(cw * .42, chh * .9, fs(2.4), GLOW, a);
  figure(cw * .54, chh * .9, fs(2.4), PINK, a);
  text('“IT’S DIFFERENT WHEN YOUR LIFE DEPENDS ON IT”', cw / 2, chh * .14, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('TRAVEL ORDERS, A TRAINING CAMP', fs(3), fs(4.5), { size: 3, a });
}
function sMarry(P) {
  const a = win(P, at('marry', 0), at('marry', .25), at('idyll', 0), at('idyll', .25)); if (a <= 0) return;
  bg('#1c1620', DEEP);
  ring(cw * .5, chh * .42, fs(4), AMBER, 3, a);
  const t = ramp(P, at('marry', .35), at('marry', .85));
  ctx.globalAlpha = a * t; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .5 - fs(3), chh * .42 + fs(3)); ctx.lineTo(cw * .5 + fs(3), chh * .42 - fs(3)); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .42, chh * .9, fs(2.2), GLOW, a);
  figure(cw * .58, chh * .9, fs(2.2), PINK, a);
  text('“IF I SHOULD STAY, WE SHOULD GET MARRIED”', cw / 2, chh * .14, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('BUT…', fs(3), fs(4.5), { size: 3, a });
}
function sIdyll(P) {
  const a = win(P, at('idyll', 0), at('idyll', .25), at('house', 0), at('house', .25)); if (a <= 0) return;
  bg('#14201a', DEEP);
  house(cw * .3, chh * .58, fs(2.8), PALE, a);
  house(cw * .74, chh * .6, fs(3.2), RED, a);
  figure(cw * .5, chh * .9, fs(2.2), GLOW, a);
  figure(cw * .6, chh * .9, fs(2.2), PINK, a);
  const t = ramp(P, at('idyll', .3), at('idyll', .85));
  ctx.globalAlpha = a * t * .8; ctx.fillStyle = GREY; ctx.beginPath(); ctx.ellipse(cw * .52, chh * .36, fs(5), fs(3), 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  text('POSITIVELY DOMESTIC', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('AN ELEPHANT IN THE ROOM', fs(3), fs(4.5), { size: 3, a });
}
function sHouse(P) {
  const a = win(P, at('house', 0), at('house', .25), at('frame', 0), at('frame', .25)); if (a <= 0) return;
  bg('#1c2433', '#0d1218');
  house(cw * .62, chh * .56, fs(3.4), '#8a4a3a', a);
  for (let i = 0; i < 5; i++) dot(cw * (.5 + i * .06), chh * .8, fs(.7), RED, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .14, chh * .68, cw * .26, chh * .1); ctx.globalAlpha = 1;
  figure(cw * .24, chh * .66, fs(1.8), PINK, a);
  figure(cw * .32, chh * .66, fs(1.8), GLOW, a);
  text('“WE CAN HAVE THIS HOUSE, IF WE WANT IT”', cw / 2, chh * .14, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('SHE STAYED IN THE CAR', fs(3), fs(4.5), { size: 3, a });
}
function sFrame(P) {
  const a = win(P, at('frame', 0), at('frame', .25), at('deal', 0), at('deal', .25)); if (a <= 0) return;
  bg('#101826', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 3; ctx.strokeRect(cw * .18, chh * .3, cw * .26, chh * .42); ctx.strokeRect(cw * .56, chh * .3, cw * .26, chh * .42); ctx.globalAlpha = 1;
  figure(cw * .31, chh * .68, fs(2.2), PINK, a);
  figure(cw * .69, chh * .68, fs(2.2), GLOW, a);
  dot(cw * .5, chh * .2, fs(1.2), GREEN, a);
  text('“YOU WILL STAY IN YOUR FRAME, AND I IN MINE”', cw / 2, chh * .12, { size: 2.6, align: 'center', fill: '#e8e2d0', a });
  chip('YOU HAVE THE GREEN LIGHT, MORGAN', fs(3), fs(4.5), { size: 3, a });
}
function sDeal(P) {
  const a = ramp(P, at('deal', 0), at('deal', .3)); if (a <= 0) return;
  bg('#0f1c2e', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(0, chh * .78, cw, chh * .22); ctx.globalAlpha = 1;
  figure(cw * .42, chh * .94, fs(2.4), AMBER, a);
  figure(cw * .58, chh * .94, fs(2.4), GLOW, a);
  const t = ramp(P, at('deal', .2), at('deal', .85));
  saucer(cw * .5, chh * (.34 - .08 * t), fs(3), a * t);
  clockFace(cw * .78, chh * .3, fs(2.6), t * 2, GLOW, a * t);
  text('SAUCERS · TIME TRAVEL · THE ARGONAUT', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('THE WHOLE DEAL', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sSquare(P); sWait(P); sAlfie(P); sWalk(P); sDrake(P); sOverheard(P); sBag(P);
  sFarm(P); sOrders(P); sMarry(P); sIdyll(P); sHouse(P); sFrame(P); sDeal(P);
  paperTop(.6);
});
