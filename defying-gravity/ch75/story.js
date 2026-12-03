/* story.js — Defying Gravity, Chapter 73 "Something Happened": one scene per step, drawn from P alone. */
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

function sHappiest(P) {
  const a = win(P, at('happiest', 0), at('happiest', .25), at('tommy', 0), at('tommy', .25)); if (a <= 0) return;
  bg('#14231a', DEEP);
  house(cw * .5, chh * .56, fs(3.4), '#5a4632', a);
  tree(cw * .18, chh * .84, fs(4), a);
  tree(cw * .82, chh * .84, fs(4.4), a);
  sunDisc(cw * .8, chh * .2, fs(2.6), a, false);
  text('SPRING AND SUMMER 1958', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('FIFTEEN ACRES OF WOODLAND', cw / 2, chh * .76, { size: 3, align: 'center', fill: GREEN, a });
  chip('THE HAPPIEST TIME', fs(3), fs(4.5), { size: 3, a });
}

function sTommy(P) {
  const a = win(P, at('tommy', 0), at('tommy', .25), at('dream', 0), at('dream', .25)); if (a <= 0) return;
  bg('#1a2014', DEEP);
  figure(cw * .42, chh * .78, fs(2.6), AMBER, a);
  figure(cw * .6, chh * .8, fs(2.2), '#e8e2d0', a);
  dot(cw * .5, chh * .44, fs(1.2), PALE, a);
  house(cw * .5, chh * .3, fs(2.4), '#2c3a44', a);
  text('TOMMY CARMICHAEL', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('“WE’LL TEACH YA!”', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('WELCOME TO WALKERTOWN', fs(3), fs(4.5), { size: 3, a });
}

function sDream(P) {
  const a = win(P, at('dream', 0), at('dream', .25), at('beauty', 0), at('beauty', .25)); if (a <= 0) return;
  bg('#14101c', DEEP);
  stars(a, 73);
  horse(cw * .5, chh * .56, fs(3.4), PALE, a);
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.fillRect(cw * .42, chh * .5, cw * .16, chh * .05); ctx.globalAlpha = 1;
  text('BLACK MARE, NO RIDER', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('WHITE · RED · BLACK STRIPES', cw / 2, chh * .76, { size: 3, align: 'center', fill: RED, a });
  chip('THE DREAMED HORSE', fs(3), fs(4.5), { size: 3, a });
}

function sBeauty(P) {
  const a = win(P, at('beauty', 0), at('beauty', .25), at('ring', 0), at('ring', .25)); if (a <= 0) return;
  bg('#1a1410', DEEP);
  horse(cw * .46, chh * .54, fs(3.4), AMBER, a);
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.fillRect(cw * .38, chh * .48, cw * .16, chh * .05); ctx.globalAlpha = 1;
  figure(cw * .76, chh * .82, fs(2.4), '#e8e2d0', a);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cw * .1, chh * .76); ctx.lineTo(cw * .9, chh * .76); ctx.stroke(); ctx.globalAlpha = 1;
  text('“WE’LL TAKE THE HORSE”', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('SADDLE AND BLANKET TOO', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('BEAUTY', fs(3), fs(4.5), { size: 3, a });
}

function sRing(P) {
  const a = win(P, at('ring', 0), at('ring', .25), at('august', 0), at('august', .25)); if (a <= 0) return;
  bg('#101a24', DEEP);
  ring(cw * .5, chh * .44, fs(4), PALE, 3, a);
  dot(cw * .5, chh * .36, fs(1.6), GLOW, a);
  figure(cw * .5, chh * .86, fs(2.2), '#e8e2d0', a);
  text('“REMEMBER THIS MOMENT”', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('WORN EVERY DAY UNTIL 1966', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('THE LAPIS RING', fs(3), fs(4.5), { size: 3, a });
}

function sAugust(P) {
  const a = win(P, at('august', 0), at('august', .25), at('taiwan', 0), at('taiwan', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  doc(cw * .36, chh * .3, cw * .28, chh * .36, a);
  clockFace(cw * .78, chh * .34, fs(2.8), ramp(P, at('august', .2), at('august', .9)), RED, a);
  figure(cw * .5, chh * .88, fs(2), GREY, a);
  text('AUGUST 1958', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('“CHANGED HIS COURSE SUDDENLY”', cw / 2, chh * .76, { size: 3, align: 'center', fill: RED, a });
  chip('SOMETHING HAPPENED', fs(3), fs(4.5), { size: 3, a });
}

function sTaiwan(P) {
  const a = win(P, at('taiwan', 0), at('taiwan', .25), at('criticomm', 0), at('criticomm', .25)); if (a <= 0) return;
  bg('#12202c', DEEP);
  ship(cw * .4, chh * .44, fs(3), GREY, a);
  ship(cw * .68, chh * .56, fs(2.2), GREY, a);
  waves(chh * .68, a);
  waves(chh * .8, a);
  text('AUGUST 23, 1958', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('PROBLEMS WITH COMMUNICATIONS', cw / 2, chh * .76, { size: 3, align: 'center', fill: GREY, a });
  chip('THE TAIWAN STRAIT CRISIS', fs(3), fs(4.5), { size: 3, a });
}

function sCriticomm(P) {
  const a = win(P, at('criticomm', 0), at('criticomm', .25), at('frustration', 0), at('frustration', .25)); if (a <= 0) return;
  bg('#101a24', DEEP);
  clockFace(cw * .3, chh * .4, fs(3.4), ramp(P, at('criticomm', .2), at('criticomm', .9)) * 2, GLOW, a);
  clockFace(cw * .55, chh * .4, fs(3.4), ramp(P, at('criticomm', .2), at('criticomm', .9)) * .5, AMBER, a);
  clockFace(cw * .8, chh * .4, fs(3.4), ramp(P, at('criticomm', .2), at('criticomm', .9)) * .1, PALE, a);
  text('8 HOURS → 52 MINUTES', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('THEN 13 · THEN 3–5', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('CRITICOMM', fs(3), fs(4.5), { size: 3, a });
}

function sFrustration(P) {
  const a = win(P, at('frustration', 0), at('frustration', .25), at('martin', 0), at('martin', .25)); if (a <= 0) return;
  bg('#141c2a', DEEP);
  capacitor(cw * .5, chh * .42, fs(3), a);
  ring(cw * .5, chh * .42, fs(5.2), GREY, 2, a * .5);
  doc(cw * .66, chh * .6, cw * .18, chh * .22, a);
  text('OCTOBER 28, 1958', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('“THE SEARCH SHOULD NOT BE ABANDONED”', cw / 2, chh * .76, { size: 3, align: 'center', fill: GREY, a });
  chip('STRANGE THINGS HAPPEN', fs(3), fs(4.5), { size: 3, a });
}

function sMartin(P) {
  const a = win(P, at('martin', 0), at('martin', .25), at('leaving', 0), at('leaving', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  doc(cw * .38, chh * .3, cw * .24, chh * .34, a);
  figure(cw * .24, chh * .82, fs(2.2), GREY, a);
  figure(cw * .76, chh * .82, fs(2.2), GREY, a);
  capacitor(cw * .5, chh * .8, fs(1.8), a);
  text('OCTOBER 30, 1958', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('GLENN L. MARTIN VISITS', cw / 2, chh * .76, { size: 3, align: 'center', fill: GREY, a });
  chip('THE LAST MENTION', fs(3), fs(4.5), { size: 3, a });
}

function sLeaving(P) {
  const a = win(P, at('leaving', 0), at('leaving', .25), at('notebook', 0), at('notebook', .25)); if (a <= 0) return;
  bg('#14231a', DEEP);
  house(cw * .4, chh * .56, fs(3), '#5a4632', a);
  waves(chh * .8, a);
  figure(cw * .72, chh * .78, fs(2.2), '#e8e2d0', a);
  horse(cw * .78, chh * .5, fs(2), AMBER, a);
  text('LESS THAN SEVEN MONTHS', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('“SHE’S GOT ALL THE FISH NAMED”', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('LEAVING WALKERTOWN', fs(3), fs(4.5), { size: 3, a });
}

function sNotebook(P) {
  const a = win(P, at('notebook', 0), at('notebook', .25), at('silence', 0), at('silence', .25)); if (a <= 0) return;
  bg('#1c1810', DEEP);
  doc(cw * .38, chh * .3, cw * .24, chh * .34, a);
  capacitor(cw * .5, chh * .78, fs(2), a);
  figure(cw * .76, chh * .8, fs(2.2), '#e8e2d0', a);
  text('SEPTEMBER 29, 1958', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('THEORY OF PRESSURE CONFINEMENT', cw / 2, chh * .76, { size: 3, align: 'center', fill: GREY, a });
  chip('THE NOTEBOOK CLOSES', fs(3), fs(4.5), { size: 3, a });
}

function sSilence(P) {
  const a = ramp(P, at('silence', 0), at('silence', .3)); if (a <= 0) return;
  bg('#101014', DEEP);
  clockFace(cw * .5, chh * .42, fs(4.6), 0, GREY, a);
  doc(cw * .42, chh * .66, cw * .16, chh * .18, a);
  stars(a, 67);
  text('OCTOBER 1958 → OCTOBER 1967', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('“NO NOTES WERE MADE”', cw / 2, chh * .76, { size: 3, align: 'center', fill: RED, a });
  chip('NINE YEARS OF SILENCE', fs(3), fs(4.5), { size: 3, a });
}


scrollStory(P => {
  sHappiest(P); sTommy(P); sDream(P); sBeauty(P); sRing(P); sAugust(P); sTaiwan(P); sCriticomm(P); sFrustration(P); sMartin(P); sLeaving(P); sNotebook(P); sSilence(P);
  paperTop(.6);
});
