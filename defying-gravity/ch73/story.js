/* story.js — Defying Gravity, Chapter 71 "Missing Daddy": one scene per step, drawn from P alone. */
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
function sunDisc(x, y, r, a, dim) {
  dot(x, y, r, AMBER, a * (dim ? .35 : .95));
  ring(x, y, r * 1.25, AMBER, 2, a * (dim ? .25 : .6));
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
function saucer(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 2.2, s * .55, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y - s * .35, s * .9, Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
  dot(x - s * 1.2, y + s * .15, s * .22, AMBER, a); dot(x, y + s * .25, s * .22, GLOW, a); dot(x + s * 1.2, y + s * .15, s * .22, AMBER, a);
}
function horse(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 1.9, s * .75, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + s * 1.5, y - s * .3); ctx.lineTo(x + s * 2.3, y - s * 1.5); ctx.lineTo(x + s * 2.8, y - s * 1.3); ctx.lineTo(x + s * 1.9, y + s * .1); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * 1.5, y + s * .5, s * .28, s * 1.4); ctx.fillRect(x + s * 1.2, y + s * .5, s * .28, s * 1.4);
  ctx.beginPath(); ctx.moveTo(x - s * 1.8, y - s * .4); ctx.lineTo(x - s * 2.4, y + s * .9); ctx.lineTo(x - s * 1.6, y + s * .6); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function house(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s * 1.6, y - s * 1.2, s * 3.2, s * 2.2);
  ctx.beginPath(); ctx.moveTo(x - s * 1.9, y - s * 1.2); ctx.lineTo(x, y - s * 2.4); ctx.lineTo(x + s * 1.9, y - s * 1.2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = AMBER; ctx.fillRect(x - s * .35, y - s * .4, s * .7, s * 1.4); ctx.globalAlpha = 1;
}
function tree(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .6, s * .16, s * .6);
  ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(x, y - s * 1.1, s * .55, 0, 7); ctx.arc(x - s * .4, y - s * .8, s * .38, 0, 7); ctx.arc(x + s * .4, y - s * .8, s * .38, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function ship(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2.4, y); ctx.lineTo(x + s * 2.4, y); ctx.lineTo(x + s * 1.8, y + s * .8); ctx.lineTo(x - s * 1.8, y + s * .8); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .8, y - s * 1.1, s * 1.6, s * 1.1); ctx.fillRect(x + s * .2, y - s * 1.8, s * .35, s * .8); ctx.globalAlpha = 1;
}
function plane(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 2, s * .45, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .2, y); ctx.lineTo(x - s * 1.2, y + s * 1.1); ctx.lineTo(x + s * .6, y + s * .2); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * 1.8, y); ctx.lineTo(x - s * 2.4, y - s * .9); ctx.lineTo(x - s * 1.2, y - s * .1); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function car(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.9, y - s * .45, s * 3.8, s * .5);
  ctx.fillRect(x - s * .9, y - s * .85, s * 1.5, s * .45);
  ctx.beginPath(); ctx.arc(x - s * 1.3, y + s * .12, s * .4, 0, 7); ctx.arc(x + s * 1.3, y + s * .12, s * .4, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 26; i++) dot(r() * cw, r() * chh * .55, fs(.35), PALE, a * .7);
}
function capacitor(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GLOW; ctx.fillRect(x - s * 1.6, y - s * 1.2, s * 3.2, s * .35); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(x - s * 1.6, y + s * .85, s * 3.2, s * .35); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y - s * .85); ctx.lineTo(x, y + s * .85); ctx.stroke(); ctx.globalAlpha = 1;
}

function sReturned(P) {
  const a = win(P, at('returned', 0), at('returned', .25), at('missing', 0), at('missing', .25)); if (a <= 0) return;
  bg('#141c2a', DEEP);
  car(cw * .5, chh * .6, fs(3), GREY, a);
  house(cw * .24, chh * .4, fs(2.6), '#2c3a44', a);
  figure(cw * .78, chh * .8, fs(2.2), '#e8e2d0', a);
  text('APRIL 1956', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('NEARLY A YEAR APART', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('A FEW HOURS, THEN GONE', fs(3), fs(4.5), { size: 3, a });
}

function sMissing(P) {
  const a = win(P, at('missing', 0), at('missing', .25), at('christmas', 0), at('christmas', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  clockFace(cw * .5, chh * .42, fs(4.4), ramp(P, at('missing', .2), at('missing', .9)) * 3, GREY, a);
  figure(cw * .5, chh * .86, fs(2.2), '#e8e2d0', a);
  tree(cw * .16, chh * .84, fs(3.4), a);
  text('“I MISSED HIM DESPERATELY”', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('SUMMER · FALL · WINTER', cw / 2, chh * .76, { size: 3, align: 'center', fill: GREY, a });
  chip('MISSING DADDY', fs(3), fs(4.5), { size: 3, a });
}

function sChristmas(P) {
  const a = win(P, at('christmas', 0), at('christmas', .25), at('laundry', 0), at('laundry', .25)); if (a <= 0) return;
  bg('#16141c', DEEP);
  stars(a, 25);
  doc(cw * .34, chh * .34, cw * .2, chh * .28, a);
  horse(cw * .68, chh * .56, fs(2.6), PALE, a);
  figure(cw * .5, chh * .88, fs(2), '#e8e2d0', a);
  text('THE BLACK STALLION', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('A BOX OF CANDY CANES', cw / 2, chh * .76, { size: 3, align: 'center', fill: RED, a });
  chip('CHRISTMAS WITHOUT DADDY', fs(3), fs(4.5), { size: 3, a });
}

function sLaundry(P) {
  const a = win(P, at('laundry', 0), at('laundry', .25), at('clara', 0), at('clara', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  saucer(cw * .5, chh * .32, fs(3), GLOW, a);
  doc(cw * .3, chh * .56, cw * .18, chh * .22, a);
  doc(cw * .54, chh * .56, cw * .18, chh * .22, a);
  text('FIVE YEARS OF DIVERSION', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('STARTING NICAP', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('RUNNING A LAUNDRY', fs(3), fs(4.5), { size: 3, a });
}

function sClara(P) {
  const a = win(P, at('clara', 0), at('clara', .25), at('naming', 0), at('naming', .25)); if (a <= 0) return;
  bg('#1a1c16', DEEP);
  house(cw * .4, chh * .56, fs(3), '#2c3a44', a);
  horse(cw * .74, chh * .6, fs(2.2), PALE, a);
  saucer(cw * .72, chh * .26, fs(1.8), GLOW, a);
  text('CLARA JOHN, MARYLAND', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('FLYING SAUCER DISCUSSION GROUP', cw / 2, chh * .76, { size: 3, align: 'center', fill: GREY, a });
  chip('THE LITTLE LISTENING POST', fs(3), fs(4.5), { size: 3, a });
}

function sNaming(P) {
  const a = win(P, at('naming', 0), at('naming', .25), at('chartered', 0), at('chartered', .25)); if (a <= 0) return;
  bg('#1c1a10', DEEP);
  doc(cw * .22, chh * .36, cw * .16, chh * .2, a);
  doc(cw * .42, chh * .3, cw * .16, chh * .2, a);
  doc(cw * .62, chh * .36, cw * .16, chh * .2, a);
  figure(cw * .5, chh * .86, fs(2.2), '#e8e2d0', a);
  text('“MYSTERIES IN THE AIR”', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('AERIAL PHENOMENA', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('PUSHING LETTERS AROUND', fs(3), fs(4.5), { size: 3, a });
}

function sChartered(P) {
  const a = win(P, at('chartered', 0), at('chartered', .25), at('keyhoe', 0), at('keyhoe', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  doc(cw * .38, chh * .3, cw * .24, chh * .34, a);
  figure(cw * .24, chh * .82, fs(2.2), GLOW, a);
  figure(cw * .5, chh * .86, fs(2.2), '#e8e2d0', a);
  figure(cw * .76, chh * .82, fs(2.2), AMBER, a);
  text('OCTOBER 24, 1956', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('FIRST CHAIRMAN: BROWN', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('CHARTERED IN WASHINGTON', fs(3), fs(4.5), { size: 3, a });
}

function sKeyhoe(P) {
  const a = win(P, at('keyhoe', 0), at('keyhoe', .25), at('ousted', 0), at('ousted', .25)); if (a <= 0) return;
  bg('#141c2a', DEEP);
  doc(cw * .36, chh * .28, cw * .28, chh * .36, a);
  saucer(cw * .5, chh * .78, fs(2.4), GLOW, a);
  text('MAJOR DONALD KEYHOE', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('HALF A MILLION COPIES', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('THE FLYING SAUCERS ARE REAL', fs(3), fs(4.5), { size: 3, a });
}

function sOusted(P) {
  const a = win(P, at('ousted', 0), at('ousted', .25), at('umatilla', 0), at('umatilla', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  figure(cw * .34, chh * .78, fs(2.6), RED, a);
  figure(cw * .66, chh * .78, fs(2.6), GREY, a);
  doc(cw * .42, chh * .28, cw * .16, chh * .2, a);
  text('JANUARY 1957', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('FAHRNEY, THEN KEYHOE', cw / 2, chh * .76, { size: 3, align: 'center', fill: RED, a });
  chip('OUSTED IN MONTHS', fs(3), fs(4.5), { size: 3, a });
}

function sUmatilla(P) {
  const a = win(P, at('umatilla', 0), at('umatilla', .25), at('diode', 0), at('diode', .25)); if (a <= 0) return;
  bg('#14231a', DEEP);
  house(cw * .5, chh * .58, fs(3.6), '#2c3a44', a);
  sunDisc(cw * .8, chh * .22, fs(2.8), a, false);
  tree(cw * .18, chh * .84, fs(3.6), a);
  text('NOVEMBER 16, 1957', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('“WHERE MY HEART IS”', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('UMATILLA, FLORIDA', fs(3), fs(4.5), { size: 3, a });
}

function sDiode(P) {
  const a = win(P, at('diode', 0), at('diode', .25), at('shortwave', 0), at('shortwave', .25)); if (a <= 0) return;
  bg('#101a24', DEEP);
  stars(a, 71);
  ring(cw * .5, chh * .42, fs(5), GLOW, 2, a * .6);
  dot(cw * .5, chh * .42, fs(1.6), AMBER, a);
  ship(cw * .5, chh * .76, fs(2.6), GREY, a);
  text('AN ELECTROMAGNETIC EAR', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('TATTLETALE IN ORBIT', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('THE TUNNEL DIODE', fs(3), fs(4.5), { size: 3, a });
}

function sShortwave(P) {
  const a = win(P, at('shortwave', 0), at('shortwave', .25), at('lake', 0), at('lake', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  car(cw * .5, chh * .62, fs(3), PALE, a);
  ring(cw * .74, chh * .3, fs(3), GLOW, 2, a * .7);
  dot(cw * .74, chh * .3, fs(1), GLOW, a);
  waves(chh * .84, a);
  text('RCA STRATOWORLD', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('“MAINLY FOR THE MUSIC”', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('ALWAYS THE RADIO', fs(3), fs(4.5), { size: 3, a });
}

function sLake(P) {
  const a = ramp(P, at('lake', 0), at('lake', .3)); if (a <= 0) return;
  bg('#12202c', DEEP);
  waves(chh * .6, a);
  waves(chh * .72, a);
  house(cw * .5, chh * .4, fs(2.8), '#2c3a44', a);
  figure(cw * .62, chh * .78, fs(2), '#e8e2d0', a);
  text('A CANOE OF HER OWN', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('BY SUMMER’S END: NORTH CAROLINA', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('LAKE WEBSTER', fs(3), fs(4.5), { size: 3, a });
}


scrollStory(P => {
  sReturned(P); sMissing(P); sChristmas(P); sLaundry(P); sClara(P); sNaming(P); sChartered(P); sKeyhoe(P); sOusted(P); sUmatilla(P); sDiode(P); sShortwave(P); sLake(P);
  paperTop(.6);
});
