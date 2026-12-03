/* story.js — Defying Gravity, chapter 22 "Closing Ashlawn": one scene per step, drawn from P alone. */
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
function caddy(x, y, w, a, topDown) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2e6b46';
  ctx.fillRect(x - w / 2, y - w * .12, w, w * .16);
  if (!topDown) ctx.fillRect(x - w * .2, y - w * .24, w * .4, w * .13);
  ctx.globalAlpha = 1;
  dot(x - w * .3, y + w * .06, w * .07, '#14181e', a); dot(x + w * .3, y + w * .06, w * .07, '#14181e', a);
  dot(x - w * .3, y + w * .06, w * .03, PALE, a); dot(x + w * .3, y + w * .06, w * .03, PALE, a);
}
function box(x, y, w, h, a, redx) {
  ctx.globalAlpha = a; ctx.fillStyle = '#6b543a'; ctx.fillRect(x - w / 2, y - h, w, h); ctx.globalAlpha = 1;
  if (redx) {
    ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
    ctx.moveTo(x - w * .25, y - h * .8); ctx.lineTo(x + w * .25, y - h * .2);
    ctx.moveTo(x + w * .25, y - h * .8); ctx.lineTo(x - w * .25, y - h * .2); ctx.stroke(); ctx.globalAlpha = 1;
  }
}
function house(x, y, w, h, a, lit) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a4c'; ctx.fillRect(x - w / 2, y - h, w, h);
  ctx.beginPath(); ctx.moveTo(x - w * .58, y - h); ctx.lineTo(x, y - h * 1.35); ctx.lineTo(x + w * .58, y - h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lit ? AMBER : '#1a2432'; ctx.fillRect(x - w * .3, y - h * .65, w * .2, h * .3); ctx.fillRect(x + w * .1, y - h * .65, w * .2, h * .3);
  ctx.globalAlpha = 1;
}

function sCaddy(P) {
  const a = win(P, at('caddy', 0), at('caddy', .25), at('mink', 0), at('mink', .25)); if (a <= 0) return;
  bg('#14202c', DEEP);
  caddy(cw * .5, chh * .62, cw * .56, a, true);
  for (let i = 0; i < 6; i++) dot(cw * (.34 + i * .06), chh * .56, fs(.7), i % 2 ? AMBER : GLOW, a * ramp(P, at('caddy', .2 + i * .07), at('caddy', .35 + i * .07)));
  text('THE GREEN CADILLAC', cw / 2, chh * .22, { size: 3.2, align: 'center', fill: PALE, a });
  text('DASHBOARD LIKE A SPACESHIP · A CAR PHONE', cw / 2, chh * .3, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE PRE-FLIGHT CHECK', fs(3), fs(4.5), { size: 3, a });
}
function sMink(P) {
  const a = win(P, at('mink', 0), at('mink', .25), at('penn', 0), at('penn', .25)); if (a <= 0) return;
  bg('#16222e', DEEP);
  const drive = ramp(P, at('mink', .15), at('mink', .85));
  caddy(cw * (.25 + .5 * drive), chh * .6, cw * .42, a, true);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(0, chh * .74); ctx.lineTo(cw, chh * .74); ctx.stroke(); ctx.globalAlpha = 1;
  text('TOP DOWN AT 60+ MPH', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('TWO MINK COATS · $100 EACH', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('RECYCLED MINK', fs(3), fs(4.5), { size: 3, a });
}
function sPenn(P) {
  const a = win(P, at('penn', 0), at('penn', .25), at('choice', 0), at('choice', .25)); if (a <= 0) return;
  bg('#121a26', DEEP);
  figure(cw * .3, chh * .8, fs(3), AMBER, a); figure(cw * .5, chh * .8, fs(3), PALE, a); figure(cw * .7, chh * .8, fs(2.6), GLOW, a);
  text('“SO YOU’RE TOWNSEND BROWN’S DAUGHTER!”', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  text('“I JUST CAN’T LIVE UP TO THAT, DADDY”', cw / 2, chh * .28, { size: 2.7, align: 'center', fill: GREY, a });
  chip('UNIVERSITY OF PENNSYLVANIA', fs(3), fs(4.5), { size: 3, a });
}
function sChoice(P) {
  const a = win(P, at('choice', 0), at('choice', .25), at('drive', 0), at('drive', .25)); if (a <= 0) return;
  bg('#141c26', DEEP);
  caddy(cw * .5, chh * .66, cw * .5, a, true);
  figure(cw * .42, chh * .9, fs(2.4), PALE, a); figure(cw * .58, chh * .9, fs(2.4), GLOW, a);
  text('“WHAT DO YOU WANT, SWEETIE?”', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: AMBER, a });
  text('FREE TO BECOME HER OWN PERSON', cw / 2, chh * .28, { size: 2.8, align: 'center', fill: PALE, a });
  chip('SHE CHOSE SOUTHERN SEM', fs(3), fs(4.5), { size: 3, a });
}
function sDrive(P) {
  const a = win(P, at('drive', 0), at('drive', .25), at('room', 0), at('room', .25)); if (a <= 0) return;
  bg('#12201c', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2.5; ctx.setLineDash([6, 5]); ctx.beginPath();
  const grow = ramp(P, at('drive', .15), at('drive', .8));
  ctx.moveTo(cw * .08, chh * .82); ctx.quadraticCurveTo(cw * .45, chh * .55, cw * (.08 + .6 * grow), chh * (.82 - .34 * grow)); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  house(cw * .78, chh * .62, cw * .3, chh * .3, a, true);
  text('BLUE RIDGE PARKWAY', cw * .3, chh * .24, { size: 2.8, align: 'center', fill: GREY, a });
  text('BUENA VISTA · MAIN HALL', cw * .78, chh * .26, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('THE SHENANDOAH VALLEY', fs(3), fs(4.5), { size: 3, a });
}
function sRoom(P) {
  const a = win(P, at('room', 0), at('room', .25), at('robey', 0), at('robey', .25)); if (a <= 0) return;
  bg('#181420', DEEP);
  figure(cw * .3, chh * .84, fs(2.8), PALE, a); figure(cw * .5, chh * .84, fs(2.8), GLOW, a); figure(cw * .7, chh * .84, fs(3), AMBER, a);
  text('ELAINE', cw * .3, chh * .34, { size: 2.6, align: 'center', fill: PALE, a });
  text('LINDA', cw * .5, chh * .34, { size: 2.6, align: 'center', fill: GLOW, a });
  text('TULA', cw * .7, chh * .34, { size: 2.6, align: 'center', fill: AMBER, a });
  text('“I DON’T THINK I’M GOING TO NEED THIS ANY MORE”', cw / 2, chh * .18, { size: 2.5, align: 'center', fill: GREY, a });
  chip('THE FUR, TOSSED ASIDE', fs(3), fs(4.5), { size: 3, a });
}
function sRobey(P) {
  const a = win(P, at('robey', 0), at('robey', .25), at('letters', 0), at('letters', .25)); if (a <= 0) return;
  bg('#141a24', DEEP);
  figure(cw * .5, chh * .72, fs(3.4), PALE, a);
  text('“A GOOD EDUCATION — AND A GOOD HUSBAND”', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: AMBER, a });
  text('LINDA IGNORED THE SECOND PART', cw / 2, chh * .28, { size: 2.8, align: 'center', fill: GLOW, a });
  text('FOXHUNTS · POLISHED BOOTS · BREECHES IN CLASS', cw / 2, chh * .88, { size: 2.5, align: 'center', fill: GREY, a });
  chip('DR. ROBEY’S ORIENTATION', fs(3), fs(4.5), { size: 3, a });
}
function sLetters(P) {
  const a = win(P, at('letters', 0), at('letters', .25), at('packing', 0), at('packing', .25)); if (a <= 0) return;
  bg('#121822', DEEP);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('letters', .15 + i * .15), at('letters', .3 + i * .15)); if (t <= 0) continue;
    const x = cw * (.22 + i * .24), y = chh * (.42 + (i % 2) * .12);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x - cw * .08, y, cw * .16, chh * .11); ctx.globalAlpha = 1;
  }
  text('HATTIE & TAFT SETTLED · HEIDI WELL', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  text('MORGAN AT ANTIOCH COLLEGE', cw / 2, chh * .78, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('CHATTY LETTERS HOME', fs(3), fs(4.5), { size: 3, a });
}
function sPacking(P) {
  const a = win(P, at('packing', 0), at('packing', .25), at('truck', 0), at('truck', .25)); if (a <= 0) return;
  bg('#101620', DEEP);
  house(cw * .5, chh * .5, cw * .46, chh * .3, a, false);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('packing', .2 + i * .1), at('packing', .35 + i * .1)); if (t <= 0) continue;
    box(cw * (.16 + i * .17), chh * .88, cw * .13, chh * .14, a * t, false);
  }
  text('“EL NIDO” — THE NEST, PACKED FIRST', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('BOXES “AS IF BY MAGIC”', fs(3), fs(4.5), { size: 3, a });
}
function sTruck(P) {
  const a = win(P, at('truck', 0), at('truck', .25), at('florida', 0), at('florida', .25)); if (a <= 0) return;
  bg('#121a24', DEEP);
  box(cw * .3, chh * .78, cw * .24, chh * .3, a, true);
  box(cw * .58, chh * .78, cw * .24, chh * .3, a, true);
  text('RED X → SAN FRANCISCO', cw / 2, chh * .24, { size: 3, align: 'center', fill: RED, a });
  text('FURNITURE → STORAGE, BRYN MAWR', cw / 2, chh * .32, { size: 2.7, align: 'center', fill: GREY, a });
  chip('FILE CABINET · DESK · DRAFTING TABLE', fs(3), fs(4.5), { size: 3, a });
}
function sFlorida(P) {
  const a = win(P, at('florida', 0), at('florida', .25), at('call', 0), at('call', .25)); if (a <= 0) return;
  bg('#16202a', DEEP);
  const go = ramp(P, at('florida', .15), at('florida', .8));
  caddy(cw * (.3 + .45 * go), chh * .6, cw * .4, a, true);
  house(cw * .2, chh * .52, cw * .24, chh * .24, a, false);
  text('SOUTH TO HOMESTEAD, FLORIDA', cw / 2, chh * .2, { size: 3, align: 'center', fill: AMBER, a });
  text('CHARLES, ALONE WITH HEIDI: “IT’S JUST US NOW, KID”', cw / 2, chh * .84, { size: 2.5, align: 'center', fill: GREY, a });
  chip('THE CADILLAC ROARS OFF', fs(3), fs(4.5), { size: 3, a });
}
function sCall(P) {
  const a = ramp(P, at('call', 0), at('call', .3)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  house(cw * .5, chh * .6, cw * .44, chh * .34, a, false);
  figure(cw * .5, chh * .92, fs(2.4), GREY, a);
  text('“I’M CLOSING UP THE HOUSE NOW”', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('ASHLAWN — NOW PART OF HER PAST', cw / 2, chh * .24, { size: 2.9, align: 'center', fill: AMBER, a });
  text('WHERE — AND WHEN — MORGAN AGAIN?', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: GLOW, a });
}

scrollStory(P => {
  sCaddy(P); sMink(P); sPenn(P); sChoice(P); sDrive(P); sRoom(P);
  sRobey(P); sLetters(P); sPacking(P); sTruck(P); sFlorida(P); sCall(P);
  paperTop(.6);
});
