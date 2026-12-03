/* story.js — Defying Gravity, Chapter 56 "All Flags Flying": one scene per step, drawn from P alone. */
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
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 40; i++) dot(r() * cw, r() * chh * .5, fs(.18), PALE, a * .6);
}
function jeep(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.6, y - s * .5, s * 3.2, s * .55);
  ctx.fillRect(x - s * .4, y - s * 1.1, s * 1.2, s * .65);
  ctx.beginPath(); ctx.arc(x - s * 1.1, y + s * .15, s * .42, 0, 7); ctx.arc(x + s * 1.1, y + s * .15, s * .42, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function farmhouse(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * 1.8, y - s * 1.2, s * 3.6, s * 2.4);
  ctx.fillStyle = '#39424d'; ctx.beginPath(); ctx.moveTo(x - s * 2.1, y - s * 1.2); ctx.lineTo(x, y - s * 2.2); ctx.lineTo(x + s * 2.1, y - s * 1.2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#101820'; ctx.fillRect(x - s * .35, y + s * .2, s * .7, s); ctx.globalAlpha = 1;
  dot(x - s * 1.1, y - s * .3, s * .22, AMBER, a); dot(x + s * 1.1, y - s * .3, s * .22, AMBER, a);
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
function saucer(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GREY; ctx.beginPath();
  ctx.ellipse(x, y, s * 2.2, s * .5, 0, 0, 7); ctx.fill();
  ctx.fillStyle = GLOW; ctx.beginPath(); ctx.ellipse(x, y - s * .35, s * .9, s * .5, 0, Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
  dot(x - s * 1.2, y + s * .1, s * .16, AMBER, a); dot(x, y + s * .25, s * .16, AMBER, a); dot(x + s * 1.2, y + s * .1, s * .16, AMBER, a);
}
function villa(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * 2, y - s, s * 4, s * 2);
  ctx.fillStyle = '#5a4632'; ctx.beginPath(); ctx.moveTo(x - s * 2.3, y - s); ctx.lineTo(x, y - s * 1.9); ctx.lineTo(x + s * 2.3, y - s); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) dot(x + s * (-1.2 + i * 1.2), y - s * .2, s * .18, AMBER, a);
}

function sSquad3(P) {
  const a = win(P, at('squad3', 0), at('squad3', .25), at('flags', 0), at('flags', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 5);
  farmhouse(cw * .72, chh * .48, fs(3), a);
  const t = ramp(P, at('squad3', .15), at('squad3', .9));
  jeep(cw * (.14 + .3 * t), chh * .72, fs(2.2), GREY, a);
  jeep(cw * (.14 + .3 * t), chh * .84, fs(2.2), GREY, a * .8);
  jeep(cw * (.06 + .3 * t), chh * .6, fs(2.2), AMBER, a);
  text('NOTHING IS EVER AS SIMPLE AS IT SOUNDS', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('A PURE CAROLINE OPERATION', fs(3), fs(4.5), { size: 3, a });
}

function sFlags(P) {
  const a = win(P, at('flags', 0), at('flags', .25), at('sarbacher', 0), at('sarbacher', .25)); if (a <= 0) return;
  bg('#121e2a', DEEP);
  const t = ramp(P, at('flags', .15), at('flags', .85));
  jeep(cw * (.18 + .5 * t), chh * .62, fs(3.2), GREY, a);
  const fx = cw * (.18 + .5 * t) + fs(2.6), fy = chh * .62 - fs(3.4);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(fx, fy + fs(3.4)); ctx.lineTo(fx, fy); ctx.stroke();
  ctx.fillStyle = RED; ctx.fillRect(fx, fy, fs(2.6), fs(1.5)); ctx.globalAlpha = 1;
  text('GET YOUR SORRY ASS IN THERE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('WITH ALL FLAGS FLYING', fs(3), fs(4.5), { size: 3, a });
}

function sSarbacher(P) {
  const a = win(P, at('sarbacher', 0), at('sarbacher', .25), at('saucers', 0), at('saucers', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP); stars(a, 7);
  figure(cw * .5, chh * .78, fs(3.6), AMBER, a);
  const t = ramp(P, at('sarbacher', .2), at('sarbacher', .85));
  ring(cw * .5, chh * .46, fs(4 + 3 * t), GLOW, 2, a * (1 - t) * .7);
  text('DON’T LET GO OF SARBACHER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A KEY TO THE WHOLE PUZZLE', fs(3), fs(4.5), { size: 3, a });
}

function sSaucers(P) {
  const a = win(P, at('saucers', 0), at('saucers', .25), at('whoswho', 0), at('whoswho', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 11);
  const t = ramp(P, at('saucers', .15), at('saucers', .9));
  saucer(cw * (.3 + .35 * t), chh * (.34 + Math.sin(t * 6.28) * .04), fs(3), a);
  figure(cw * .3, chh * .84, fs(2.2), PALE, a);
  figure(cw * .7, chh * .84, fs(2.2), AMBER, a);
  text('TWO LEVELS HIGHER THAN THE H-BOMB', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('“FLYING SAUCERS EXIST”', fs(3), fs(4.5), { size: 3, a });
}

function sWhoswho(P) {
  const a = win(P, at('whoswho', 0), at('whoswho', .25), at('genius', 0), at('genius', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .3, chh * .26, cw * .4, chh * .46, a);
  const t = ramp(P, at('whoswho', .3), at('whoswho', .8));
  ctx.globalAlpha = a * t; ctx.fillStyle = DEEP; ctx.fillRect(cw * .34, chh * .58, cw * .32, chh * .06); ctx.globalAlpha = 1;
  text('THREE INCHES OF FINE PRINT', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('GAPS IN THE CHRONOLOGY', fs(3), fs(4.5), { size: 3, a });
}

function sGenius(P) {
  const a = win(P, at('genius', 0), at('genius', .25), at('rashomon', 0), at('rashomon', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  doc(cw * .16, chh * .3, cw * .3, chh * .38, a);
  const t = ramp(P, at('genius', .2), at('genius', .8));
  for (let i = 0; i < 3; i++) {
    const x = cw * (.6 + i * .11), y = chh * .62;
    ring(x, y, fs(2), AMBER, 2, a * ramp(P, at('genius', .25 + i * .15), at('genius', .4 + i * .15)));
    text(['10', '12', '21'][i], x, y + fs(.8), { size: 2.4, align: 'center', fill: AMBER, a });
  }
  text('CHEMISTRY · HAM RADIO · $35,000 A YEAR', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('LOOK OUT — HERE COMES A GENIUS!', fs(3), fs(4.5), { size: 3, a });
}

function sRashomon(P) {
  const a = win(P, at('rashomon', 0), at('rashomon', .25), at('gypsy', 0), at('gypsy', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  villa(cw * .5, chh * .48, fs(3.2), a);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a3230'; ctx.fillRect(0, chh * .8, cw, chh * .2); ctx.globalAlpha = 1;
  const t = ramp(P, at('rashomon', .15), at('rashomon', .9));
  jeep(cw * (.14 + .4 * t), chh * .76, fs(2.4), GREY, a);
  text('A WONDERFUL DAY IN LOVELY SURROUNDINGS', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('PANZER COMMANDER, 1934', fs(3), fs(4.5), { size: 3, a });
}

function sGypsy(P) {
  const a = win(P, at('gypsy', 0), at('gypsy', .25), at('belluzzo', 0), at('belluzzo', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  villa(cw * .5, chh * .42, fs(2.8), a * .7);
  figure(cw * .36, chh * .86, fs(2.4), PALE, a);
  figure(cw * .5, chh * .86, fs(2.4), PINK, a);
  figure(cw * .64, chh * .86, fs(2.4), AMBER, a);
  const t = ramp(P, at('gypsy', .2), at('gypsy', .8));
  dot(cw * .5, chh * .68, fs(1 + 2 * t), GLOW, a * .5);
  text('THE ROLES THEY WOULD BOTH PLAY', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE “GYPSY LADY”', fs(3), fs(4.5), { size: 3, a });
}

function sBelluzzo(P) {
  const a = win(P, at('belluzzo', 0), at('belluzzo', .25), at('withme', 0), at('withme', .25)); if (a <= 0) return;
  bg('#121820', DEEP);
  villa(cw * .5, chh * .46, fs(3.4), a);
  figure(cw * .5, chh * .86, fs(2.4), GREY, a);
  text('AN OATH — TO THE WRONG MAN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE HOUSE OF BELLUZZO', fs(3), fs(4.5), { size: 3, a });
}

function sWithme(P) {
  const a = win(P, at('withme', 0), at('withme', .25), at('corner', 0), at('corner', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  figure(cw * .42, chh * .8, fs(3), AMBER, a);
  figure(cw * .62, chh * .8, fs(2.6), GLOW, a);
  const t = ramp(P, at('withme', .3), at('withme', .8));
  ctx.globalAlpha = a * t; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .46, chh * .62); ctx.lineTo(cw * .58, chh * .62); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('“WHO ARE YOU?”', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('“YOU ARE WITH ME”', fs(3), fs(4.5), { size: 3, a });
}

function sCorner(P) {
  const a = win(P, at('corner', 0), at('corner', .25), at('roses', 0), at('roses', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  farmhouse(cw * .5, chh * .46, fs(3.2), a);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a3230'; ctx.fillRect(cw * .38, chh * .8, cw * .24, chh * .06); ctx.globalAlpha = 1;
  const t = ramp(P, at('corner', .25), at('corner', .85));
  dot(cw * .5, chh * .83, fs(.8 + .5 * Math.sin(t * 12.56)), RED, a);
  figure(cw * .78, chh * .88, fs(2.2), GLOW, a);
  text('HE DIED PROTECTING HIM', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('EERILY QUIET', fs(3), fs(4.5), { size: 3, a });
}

function sRoses(P) {
  const a = win(P, at('roses', 0), at('roses', .25), at('laguna', 0), at('laguna', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .3, chh * .3, cw * .4, chh * .4); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = RED;
  ctx.fillRect(cw * .47, chh * .38, cw * .06, chh * .24); ctx.fillRect(cw * .4, chh * .46, cw * .2, chh * .08); ctx.globalAlpha = 1;
  const t = ramp(P, at('roses', .25), at('roses', .8));
  for (let i = 0; i < 3; i++) dot(cw * (.44 + i * .06), chh * .82 - fs(i % 2), fs(.9), PINK, a * t);
  ctx.globalAlpha = a; ctx.fillStyle = GREY; ctx.fillRect(cw * .47, chh * .84, cw * .06, chh * .08); ctx.globalAlpha = 1;
  text('FRESH ROSES IN A SILVER VASE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE BEST POSSIBLE CARE', fs(3), fs(4.5), { size: 3, a });
}

function sLaguna(P) {
  const a = win(P, at('laguna', 0), at('laguna', .25), at('linda', 0), at('linda', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  dot(cw * .82, chh * .18, fs(2.6), AMBER, a * .9);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.beginPath();
  ctx.moveTo(0, chh * .55); ctx.lineTo(cw * .45, chh * .4); ctx.lineTo(cw * .45, chh); ctx.lineTo(0, chh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .12, chh * .36, cw * .16, chh * .12); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i < 5; i++) { const x = cw * (.45 + i * .05), y = chh * (.45 + i * .09); ctx.moveTo(x, y); ctx.lineTo(x + cw * .05, y); ctx.lineTo(x + cw * .05, y + chh * .09); }
  ctx.stroke(); ctx.globalAlpha = 1;
  waves(chh * .9, a);
  text('ANYWHERE EXCEPT WASHINGTON OR OHIO', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('A LITTLE GREEN TEAPOT', fs(3), fs(4.5), { size: 3, a });
}

function sLinda(P) {
  const a = ramp(P, at('linda', 0), at('linda', .3)); if (a <= 0) return;
  bg('#1c2433', '#0d1218');
  const t = ramp(P, at('linda', .15), at('linda', .8));
  dot(cw / 2, chh * (.72 - .3 * t), fs(4.5), AMBER, a * .95);
  waves(chh * .84, a);
  figure(cw * .44, chh * .96, fs(2.2), PALE, a);
  figure(cw * .56, chh * .96, fs(2.2), PINK, a);
  text('DECEMBER 11, 1945', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('LINDA ANN BROWN', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sSquad3(P); sFlags(P); sSarbacher(P); sSaucers(P); sWhoswho(P); sGenius(P); sRashomon(P);
  sGypsy(P); sBelluzzo(P); sWithme(P); sCorner(P); sRoses(P); sLaguna(P); sLinda(P);
  paperTop(.6);
});
