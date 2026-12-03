/* story.js — Defying Gravity, Chapter 72 "First We Build A Fire": one scene per step, drawn from P alone. */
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

function sFlight(P) {
  const a = win(P, at('flight', 0), at('flight', .25), at('cabin', 0), at('cabin', .25)); if (a <= 0) return;
  bg('#14231a', DEEP);
  plane(cw * .5, chh * .3, fs(3), PALE, a);
  house(cw * .5, chh * .66, fs(3), '#5a4632', a);
  tree(cw * .2, chh * .84, fs(3.6), a);
  tree(cw * .8, chh * .84, fs(3.6), a);
  text('EARLY SPRING 1958', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('FIFTEEN ACRES', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('SPOTTED FROM THE AIR', fs(3), fs(4.5), { size: 3, a });
}

function sCabin(P) {
  const a = win(P, at('cabin', 0), at('cabin', .25), at('snow', 0), at('snow', .25)); if (a <= 0) return;
  bg('#1a2436', DEEP);
  stars(a, 72);
  house(cw * .5, chh * .58, fs(4), '#5a4632', a);
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(0, chh * .82, cw, chh * .18); ctx.globalAlpha = 1;
  text('THREE FEET OF SNOW', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('DRIFTS INSIDE THE CABIN', cw / 2, chh * .76, { size: 3, align: 'center', fill: GREY, a });
  chip('OH, MY!', fs(3), fs(4.5), { size: 3, a });
}

function sSnow(P) {
  const a = win(P, at('snow', 0), at('snow', .25), at('fire', 0), at('fire', .25)); if (a <= 0) return;
  bg('#161e2c', DEEP);
  figure(cw * .34, chh * .78, fs(2.4), GREY, a);
  figure(cw * .5, chh * .8, fs(2.4), '#e8e2d0', a);
  figure(cw * .66, chh * .78, fs(2.4), GREY, a);
  clockFace(cw * .5, chh * .32, fs(3), ramp(P, at('snow', .2), at('snow', .9)), PALE, a);
  text('“SILLY FLORIDA TRANSPLANTS”', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('SNOWING AGAIN', cw / 2, chh * .76, { size: 3, align: 'center', fill: GREY, a });
  chip('DEJECTED SILENCE', fs(3), fs(4.5), { size: 3, a });
}

function sFire(P) {
  const a = win(P, at('fire', 0), at('fire', .25), at('bahnson', 0), at('bahnson', .25)); if (a <= 0) return;
  bg('#241a10', DEEP);
  dot(cw * .5, chh * .52, fs(3), AMBER, a);
  ring(cw * .5, chh * .52, fs(4.6), RED, 2, a * .7);
  figure(cw * .3, chh * .84, fs(2.2), '#e8e2d0', a);
  figure(cw * .7, chh * .84, fs(2.2), '#e8e2d0', a);
  text('“FIRST WE HAVE TO BUILD A FIRE”', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('JOYFUL FROM THAT MOMENT', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('FIRST WE BUILD A FIRE', fs(3), fs(4.5), { size: 3, a });
}

function sBahnson(P) {
  const a = win(P, at('bahnson', 0), at('bahnson', .25), at('masked', 0), at('masked', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  figure(cw * .5, chh * .78, fs(3), AMBER, a);
  doc(cw * .62, chh * .3, cw * .18, chh * .24, a);
  capacitor(cw * .3, chh * .36, fs(2.4), a);
  text('AGNEW BAHNSON JR.', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('PHI BETA KAPPA AT 19', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('THEY WENT LOOKING FOR HIM', fs(3), fs(4.5), { size: 3, a });
}

function sMasked(P) {
  const a = win(P, at('masked', 0), at('masked', .25), at('cancer', 0), at('cancer', .25)); if (a <= 0) return;
  bg('#141c2a', DEEP);
  capacitor(cw * .5, chh * .44, fs(3.2), a);
  ring(cw * .5, chh * .44, fs(5.4), GREY, 2, a * .6);
  doc(cw * .68, chh * .62, cw * .16, chh * .2, a);
  text('NOVEMBER 5–9, 1957', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('“IT WAS DISCOURAGING”', cw / 2, chh * .76, { size: 3, align: 'center', fill: RED, a });
  chip('COMPLETELY MASKED', fs(3), fs(4.5), { size: 3, a });
}

function sCancer(P) {
  const a = win(P, at('cancer', 0), at('cancer', .25), at('scamper', 0), at('scamper', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  figure(cw * .5, chh * .78, fs(2.8), PALE, a);
  clockFace(cw * .74, chh * .3, fs(2.8), ramp(P, at('cancer', .2), at('cancer', .9)), RED, a);
  doc(cw * .2, chh * .34, cw * .18, chh * .24, a);
  text('NOVEMBER 11, 1957', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('SURGERY ON THE 14TH', cw / 2, chh * .76, { size: 3, align: 'center', fill: RED, a });
  chip('THE CALL FROM FLORIDA', fs(3), fs(4.5), { size: 3, a });
}

function sScamper(P) {
  const a = win(P, at('scamper', 0), at('scamper', .25), at('dewitts', 0), at('dewitts', .25)); if (a <= 0) return;
  bg('#16141c', DEEP);
  stars(a, 74);
  figure(cw * .5, chh * .8, fs(2.4), '#e8e2d0', a);
  dot(cw * .5, chh * .6, fs(1.2), AMBER, a);
  tree(cw * .2, chh * .84, fs(3.4), a);
  text('DIED IN HER ARMS', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('THANKSGIVING FOR TWO', cw / 2, chh * .76, { size: 3, align: 'center', fill: GREY, a });
  chip('SCAMPER', fs(3), fs(4.5), { size: 3, a });
}

function sDewitts(P) {
  const a = win(P, at('dewitts', 0), at('dewitts', .25), at('canopy', 0), at('canopy', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  capacitor(cw * .5, chh * .42, fs(3), a);
  figure(cw * .26, chh * .82, fs(2.2), GLOW, a);
  figure(cw * .74, chh * .82, fs(2.2), PALE, a);
  clockFace(cw * .82, chh * .24, fs(2.4), ramp(P, at('dewitts', .2), at('dewitts', .9)) * 2, GLOW, a);
  text('EIGHT HOURS OF DEMOS', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('IT MOVED THE OTHER WAY', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('THE DEWITTS VISIT', fs(3), fs(4.5), { size: 3, a });
}

function sCanopy(P) {
  const a = win(P, at('canopy', 0), at('canopy', .25), at('counterbary', 0), at('counterbary', .25)); if (a <= 0) return;
  bg('#141c2a', DEEP);
  saucer(cw * .5, chh * .4, fs(3.4), GLOW, a);
  ring(cw * .5, chh * .4, fs(6), GLOW, 2, a * .5);
  figure(cw * .5, chh * .86, fs(2), '#e8e2d0', a);
  text('PARABOLIC CANOPIES', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('BI- AND TRI-ARCUATE', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('FIELD SHAPING', fs(3), fs(4.5), { size: 3, a });
}

function sCounterbary(P) {
  const a = win(P, at('counterbary', 0), at('counterbary', .25), at('adamski', 0), at('adamski', .25)); if (a <= 0) return;
  bg('#201a10', DEEP);
  saucer(cw * .5, chh * .38, fs(3.2), AMBER, a);
  clockFace(cw * .2, chh * .26, fs(2.6), ramp(P, at('counterbary', .2), at('counterbary', .9)), AMBER, a);
  figure(cw * .34, chh * .84, fs(2), '#e8e2d0', a);
  figure(cw * .66, chh * .84, fs(2), '#e8e2d0', a);
  text('JANUARY 11, 1958 · 7:33 PM', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('CHAMPAGNE IN BEAKERS', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('100% COUNTERBARY', fs(3), fs(4.5), { size: 3, a });
}

function sAdamski(P) {
  const a = win(P, at('adamski', 0), at('adamski', .25), at('flamejet', 0), at('flamejet', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  stars(a, 52);
  saucer(cw * .5, chh * .44, fs(3.6), PALE, a);
  ring(cw * .5, chh * .44, fs(6.4), GLOW, 2, a * .4);
  text('GEORGE ADAMSKI’S CRAFT', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('THE SHAPE FROM HER DREAM', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('THE SCOUT SHIP', fs(3), fs(4.5), { size: 3, a });
}

function sFlamejet(P) {
  const a = ramp(P, at('flamejet', 0), at('flamejet', .3)); if (a <= 0) return;
  bg('#241410', DEEP);
  plane(cw * .42, chh * .42, fs(3), PALE, a);
  dot(cw * .78, chh * .42, fs(2), AMBER, a);
  ring(cw * .78, chh * .42, fs(3.2), RED, 2, a * .7);
  capacitor(cw * .5, chh * .76, fs(2.4), a);
  text('15 MILLION VOLTS, ESTIMATED', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('FUEL BURNED → ELECTRICITY', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('THE FLAME JET GENERATOR', fs(3), fs(4.5), { size: 3, a });
}


scrollStory(P => {
  sFlight(P); sCabin(P); sSnow(P); sFire(P); sBahnson(P); sMasked(P); sCancer(P); sScamper(P); sDewitts(P); sCanopy(P); sCounterbary(P); sAdamski(P); sFlamejet(P);
  paperTop(.6);
});
