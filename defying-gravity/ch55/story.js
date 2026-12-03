/* story.js — Defying Gravity, Chapter 53 "Good For One Fare": one scene per step, drawn from P alone. */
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

function sDaughter(P) {
  const a = win(P, at('daughter', 0), at('daughter', .25), at('christmas', 0), at('christmas', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  stars(a, 3);
  saucer(cw * .5, chh * .42, fs(3), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('THE DAUGHTER CONCEIVED THE NIGHT ROOSEVELT DIE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE DAUGHTER CONCEIVED THE NIGHT ROOSEVELT', fs(3), fs(4.5), { size: 3, a });
}

function sChristmas(P) {
  const a = win(P, at('christmas', 0), at('christmas', .25), at('girls', 0), at('girls', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('RECOVERED IN TIME FOR THE CHRISTMAS PARTY — BU', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('RECOVERED IN TIME FOR THE CHRISTMAS PARTY', fs(3), fs(4.5), { size: 3, a });
}

function sGirls(P) {
  const a = win(P, at('girls', 0), at('girls', .25), at('train', 0), at('train', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('girls', .2), at('girls', .85));
  orbit(cw * .5, chh * .46, fs(6), t, GREEN, a);
  sunDisc(cw * .82, chh * .2, fs(2.6), a, false);
  text('THE GRAPEVINE: MORGAN SHARING A NEW YORK APART', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE GRAPEVINE', fs(3), fs(4.5), { size: 3, a });
}

function sTrain(P) {
  const a = win(P, at('train', 0), at('train', .25), at('lab', 0), at('lab', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  plane(cw * .5, chh * .42, fs(3), GREY, a);
  dot(cw * .72, chh * .34, fs(1.4), AMBER, a);
  dot(cw * .8, chh * .38, fs(1.1), RED, a);
  stars(a, 14);
  text('TRAVEL LIGHT AND ALONE, HER FATHER TAUGHT HE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('TRAVEL LIGHT AND ALONE', fs(3), fs(4.5), { size: 3, a });
}

function sLab(P) {
  const a = win(P, at('lab', 0), at('lab', .25), at('leave', 0), at('leave', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  horse(cw * .42, chh * .6, fs(3), PALE, a);
  figure(cw * .68, chh * .84, fs(2.2), AMBER, a);
  clockFace(cw * .2, chh * .3, fs(3), ramp(P, at('lab', .2), at('lab', .9)), GLOW, a);
  text('A TOUR OF THE LAB: THE INNER SANCTUM BRISTLI', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A TOUR OF THE LAB', fs(3), fs(4.5), { size: 3, a });
}

function sLeave(P) {
  const a = win(P, at('leave', 0), at('leave', .25), at('fan', 0), at('fan', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  ship(cw * .5, chh * .52, fs(3), PALE, a);
  waves(chh * .72, a);
  ring(cw * .5, chh * .3, fs(3.5), GLOW, 2, a * .6);
  text('A DECISION: LEAVE SEM AT SEMESTERS END', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A DECISION', fs(3), fs(4.5), { size: 3, a });
}

function sFan(P) {
  const a = win(P, at('fan', 0), at('fan', .25), at('permission', 0), at('permission', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  stars(a, 9);
  saucer(cw * .5, chh * .42, fs(3), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('ON THE SURFACE: A SILENT FAN AND A BRIGHT RIBB', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ON THE SURFACE', fs(3), fs(4.5), { size: 3, a });
}

function sPermission(P) {
  const a = win(P, at('permission', 0), at('permission', .25), at('ticket', 0), at('ticket', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('THE TERRIFYING PROCEDURE OF ASKING DADS PERMI', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE TERRIFYING PROCEDURE OF ASKING DADS P', fs(3), fs(4.5), { size: 3, a });
}

function sTicket(P) {
  const a = win(P, at('ticket', 0), at('ticket', .25), at('truth', 0), at('truth', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('ticket', .2), at('ticket', .85));
  orbit(cw * .5, chh * .46, fs(6), t, GREEN, a);
  sunDisc(cw * .82, chh * .2, fs(2.6), a, false);
  text('IF MORGAN CONTACTS YOU, ILL PAY FOR YOUR TRA', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('IF MORGAN CONTACTS YOU', fs(3), fs(4.5), { size: 3, a });
}

function sTruth(P) {
  const a = win(P, at('truth', 0), at('truth', .25), at('penn', 0), at('penn', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  plane(cw * .5, chh * .42, fs(3), GREY, a);
  dot(cw * .72, chh * .34, fs(1.4), AMBER, a);
  dot(cw * .8, chh * .38, fs(1.1), RED, a);
  stars(a, 20);
  text('YEARS LATER MORGAN REVEALS: HER FATHER HAD ALR', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('YEARS LATER MORGAN REVEALS', fs(3), fs(4.5), { size: 3, a });
}

function sPenn(P) {
  const a = win(P, at('penn', 0), at('penn', .25), at('apartment', 0), at('apartment', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  horse(cw * .42, chh * .6, fs(3), PALE, a);
  figure(cw * .68, chh * .84, fs(2.2), AMBER, a);
  clockFace(cw * .2, chh * .3, fs(3), ramp(P, at('penn', .2), at('penn', .9)), GLOW, a);
  text('DECEMBER 28, 1965: A SLOW, LATE TRAIN NORTH; M', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DECEMBER 28', fs(3), fs(4.5), { size: 3, a });
}

function sApartment(P) {
  const a = win(P, at('apartment', 0), at('apartment', .25), at('newyear', 0), at('newyear', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  ship(cw * .5, chh * .52, fs(3), PALE, a);
  waves(chh * .72, a);
  ring(cw * .5, chh * .3, fs(3.5), GLOW, 2, a * .6);
  text('THE KEEPER OF THE DOOR: A SLEEPING NOOK BY T', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE KEEPER OF THE DOOR', fs(3), fs(4.5), { size: 3, a });
}

function sNewyear(P) {
  const a = win(P, at('newyear', 0), at('newyear', .25), at('token', 0), at('token', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  stars(a, 15);
  saucer(cw * .5, chh * .42, fs(3), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('WALKING THE CITY, SPAULDING GRAY, A COUGH AND ', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('WALKING THE CITY', fs(3), fs(4.5), { size: 3, a });
}

function sToken(P) {
  const a = ramp(P, at('token', 0), at('token', .3)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('THE STATEN ISLAND FERRY: HER FATHERS LAPIS RI', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE STATEN ISLAND FERRY', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sDaughter(P); sChristmas(P); sGirls(P); sTrain(P); sLab(P); sLeave(P); sFan(P); sPermission(P); sTicket(P); sTruth(P); sPenn(P); sApartment(P); sNewyear(P); sToken(P);
  paperTop(.6);
});
