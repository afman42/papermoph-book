/* story.js — Defying Gravity, Chapter 43 "For The Good Of The Service": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2', BLUE = '#3a6ea5';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function paper(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.globalAlpha = 1;
}
function ship(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d';
  ctx.beginPath(); ctx.moveTo(x - s * 2.2, y); ctx.lineTo(x + s * 2.2, y); ctx.lineTo(x + s * 1.7, y + s * .55); ctx.lineTo(x - s * 1.7, y + s * .55); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .5, y - s * .7, s * 1.1, s * .7);
  ctx.globalAlpha = 1;
}
function plane(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GREY;
  ctx.beginPath(); ctx.ellipse(x, y, s * 1.8, s * .45, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .2, y); ctx.lineTo(x + s * .6, y - s * 1.1); ctx.lineTo(x + s * 1, y - s * 1.1); ctx.lineTo(x + s * .5, y); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1;
}
function waves(a, t) {
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.beginPath();
  ctx.moveTo(0, chh * .74);
  for (let i = 0; i <= 10; i++) ctx.lineTo(cw * i / 10, chh * .74 + Math.sin(i * 1.7 + t * 3) * chh * .025);
  ctx.lineTo(cw, chh); ctx.lineTo(0, chh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function mine(x, y, s, a) {
  dot(x, y, s, RED, a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const ang = i * Math.PI / 3;
    ctx.moveTo(x + Math.cos(ang) * s, y + Math.sin(ang) * s);
    ctx.lineTo(x + Math.cos(ang) * s * 1.5, y + Math.sin(ang) * s * 1.5);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
}

function sSociety(P) {
  const a = win(P, at('society', 0), at('society', .2), at('phoney', 0), at('phoney', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .5, chh * .78, fs(3.4), GLOW, a);
  figure(cw * .32, chh * .8, fs(2.8), PALE, a);
  figure(cw * .68, chh * .8, fs(2.8), PALE, a);
  text('ZANESVILLE SOCIETY PAGES', cw / 2, chh * .24, { size: 2.9, align: 'center', fill: PALE, a });
  text('NO MENTION OF TOWNSEND', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: GREY, a });
  chip('AN ACTIVE SOCIAL LIFE', fs(3), fs(4.5), { size: 3, a });
}
function sPhoney(P) {
  const a = win(P, at('phoney', 0), at('phoney', .25), at('bsc', 0), at('bsc', .25)); if (a <= 0) return;
  bg('#1c1418', DEEP);
  const strike = ramp(P, at('phoney', .3), at('phoney', .65));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3.5; ctx.beginPath();
  ctx.moveTo(cw * .18, chh * .32); ctx.lineTo(cw * (.18 + .5 * strike), chh * (.32 + .3 * strike)); ctx.stroke(); ctx.globalAlpha = 1;
  paper(cw * .5, chh * .78, cw * .34, chh * .16, a);
  text('9 APRIL 1940', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('SECRET LETTERS: CHURCHILL ↔ ROOSEVELT', cw / 2, chh * .88, { size: 2.5, align: 'center', fill: AMBER, a });
  chip('THE PHONEY WAR ENDS', fs(3), fs(4.5), { size: 3, a });
}
function sBsc(P) {
  const a = win(P, at('bsc', 0), at('bsc', .25), at('martin', 0), at('martin', .25)); if (a <= 0) return;
  bg('#121a2a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(cw * .4, chh * .22, cw * .2, chh * .52);
  ctx.fillRect(cw * .26, chh * .4, cw * .1, chh * .34);
  ctx.fillRect(cw * .64, chh * .4, cw * .1, chh * .34); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) dot(cw * .5, chh * (.3 + i * .09), fs(.5), AMBER, a);
  text('ROCKEFELLER CENTER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('BRITISH SECURITY COORDINATION', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('MAY 1940', fs(3), fs(4.5), { size: 3, a });
}
function sMartin(P) {
  const a = win(P, at('martin', 0), at('martin', .25), at('remarried', 0), at('remarried', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  plane(cw * .5, chh * .48, fs(3.4), a);
  figure(cw * .5, chh * .84, fs(2.8), PALE, a);
  text('GLENN L. MARTIN AIRCRAFT', cw / 2, chh * .22, { size: 2.9, align: 'center', fill: PALE, a });
  text('MATERIALS · CORROSION STUDY', cw / 2, chh * .3, { size: 2.6, align: 'center', fill: GREY, a });
  chip('BALTIMORE, 1940', fs(3), fs(4.5), { size: 3, a });
}
function sRemarried(P) {
  const a = win(P, at('remarried', 0), at('remarried', .25), at('minesweeping', 0), at('minesweeping', .25)); if (a <= 0) return;
  bg('#1a2038', DEEP);
  figure(cw * .44, chh * .8, fs(3.2), PALE, a);
  figure(cw * .6, chh * .8, fs(3), GLOW, a);
  ring(cw * .52, chh * .42, fs(2.2), AMBER, 3, a);
  text('REMARRIED', cw / 2, chh * .22, { size: 3.4, align: 'center', fill: AMBER, a });
  text('19 SEPT 1940 · ALEXANDRIA, VA', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: PALE, a });
  chip('4447 GREENWICH PARKWAY', fs(3), fs(4.5), { size: 3, a });
}
function sMinesweeping(P) {
  const a = win(P, at('minesweeping', 0), at('minesweeping', .25), at('hipbones', 0), at('hipbones', .25)); if (a <= 0) return;
  bg('#0d1626', DEEP);
  waves(a, ramp(P, at('minesweeping', .2), at('minesweeping', .9)));
  ship(cw * .32, chh * .6, fs(2.8), a);
  const tow = ramp(P, at('minesweeping', .3), at('minesweeping', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .4, chh * .64); ctx.quadraticCurveTo(cw * .6, chh * .72, cw * (.45 + .4 * tow), chh * .68); ctx.stroke(); ctx.globalAlpha = 1;
  mine(cw * .78, chh * .82, fs(1.4), a);
  text('FLOATS INSIDE THE WIRE', cw / 2, chh * .24, { size: 3, align: 'center', fill: AMBER, a });
  chip('MAGNETIC MINESWEEPING', fs(3), fs(4.5), { size: 3, a });
}
function sHipbones(P) {
  const a = win(P, at('hipbones', 0), at('hipbones', .25), at('pearl', 0), at('pearl', .25)); if (a <= 0) return;
  bg('#1a1626', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .2, chh * .56, cw * .6, chh * .14); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .5, fs(2.6), GLOW, a);
  const jump = ramp(P, at('hipbones', .4), at('hipbones', .6));
  figure(cw * (.5 + .24 * jump), chh * (.5 + .3 * jump), fs(2.8), PALE, a);
  text('THAT\'S IT!', cw / 2, chh * .24, { size: 3.6, align: 'center', fill: AMBER, a: a * jump });
  text('THE MAYFLOWER HOTEL', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THE HIPBONE BREAKTHROUGH', fs(3), fs(4.5), { size: 3, a });
}
function sPearl(P) {
  const a = win(P, at('pearl', 0), at('pearl', .25), at('radar', 0), at('radar', .25)); if (a <= 0) return;
  bg('#1c1418', DEEP);
  waves(a, ramp(P, at('pearl', .2), at('pearl', .9)));
  ship(cw * .5, chh * .6, fs(3.6), a);
  dot(cw * .5, chh * .38, fs(2.2), RED, a);
  text('PEARL HARBOR', cw / 2, chh * .2, { size: 3.4, align: 'center', fill: RED, a });
  text('7 DECEMBER 1941', cw / 2, chh * .29, { size: 2.8, align: 'center', fill: PALE, a });
  chip('AMERICA AT WAR', fs(3), fs(4.5), { size: 3, a });
}
function sRadar(P) {
  const a = win(P, at('radar', 0), at('radar', .25), at('resignation', 0), at('resignation', .25)); if (a <= 0) return;
  bg('#0d1a26', DEEP);
  const sweep = ramp(P, at('radar', .2), at('radar', .9));
  ring(cw * .5, chh * .5, fs(6), GLOW, 2, a * .6);
  ring(cw * .5, chh * .5, fs(4), GLOW, 1.5, a * .5);
  ring(cw * .5, chh * .5, fs(2), GLOW, 1.5, a * .5);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .5);
  ctx.lineTo(cw * .5 + Math.cos(sweep * 6.28) * fs(6), chh * .5 + Math.sin(sweep * 6.28) * fs(6)); ctx.stroke(); ctx.globalAlpha = 1;
  text('ATLANTIC FLEET RADAR SCHOOL', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('RECOMMENDED FOR PROMOTION', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: GREEN, a });
  chip('NORFOLK, 1942', fs(3), fs(4.5), { size: 3, a });
}
function sResignation(P) {
  const a = win(P, at('resignation', 0), at('resignation', .25), at('breakdown', 0), at('breakdown', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  paper(cw * .5, chh * .46, cw * .44, chh * .42, a);
  text('RESIGNATION', cw / 2, chh * .34, { size: 3.2, align: 'center', fill: DEEP, a });
  text('FOR THE GOOD OF THE SERVICE', cw / 2, chh * .44, { size: 2.4, align: 'center', fill: RED, a });
  text('30 SEPT 1942', cw / 2, chh * .54, { size: 2.6, align: 'center', fill: DEEP, a });
  chip('TO ESCAPE COURT MARTIAL', fs(3), fs(4.5), { size: 3, a });
}
function sBreakdown(P) {
  const a = win(P, at('breakdown', 0), at('breakdown', .25), at('philadelphia', 0), at('philadelphia', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  paper(cw * .5, chh * .46, cw * .42, chh * .38, a);
  text('HELLO, STUPID', cw / 2, chh * .36, { size: 3, align: 'center', fill: DEEP, a });
  text('"COLLAPSED"', cw / 2, chh * .47, { size: 2.8, align: 'center', fill: RED, a });
  text('KITSELMAN · 1962', cw / 2, chh * .57, { size: 2.5, align: 'center', fill: DEEP, a });
  text('NOTHING IN THE RECORD SUPPORTS IT', cw / 2, chh * .82, { size: 2.5, align: 'center', fill: GREY, a });
  chip('THE BREAKDOWN FABLE', fs(3), fs(4.5), { size: 3, a });
}
function sPhiladelphia(P) {
  const a = win(P, at('philadelphia', 0), at('philadelphia', .25), at('vega', 0), at('vega', .25)); if (a <= 0) return;
  bg('#161228', DEEP);
  waves(a, ramp(P, at('philadelphia', .2), at('philadelphia', .9)));
  const vanish = ramp(P, at('philadelphia', .3), at('philadelphia', .8));
  ctx.globalAlpha = a * (1 - vanish * .8); ctx.fillStyle = '#39424d';
  ctx.beginPath(); ctx.moveTo(cw * .28, chh * .6); ctx.lineTo(cw * .72, chh * .6); ctx.lineTo(cw * .66, chh * .68); ctx.lineTo(cw * .34, chh * .68); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('THE PHILADELPHIA EXPERIMENT', cw / 2, chh * .24, { size: 2.9, align: 'center', fill: PALE, a });
  text('DATES WRONG · IMPOSSIBLE', cw / 2, chh * .34, { size: 2.7, align: 'center', fill: RED, a });
  chip('A CHRONOLOGICAL IMPOSSIBILITY', fs(3), fs(4.5), { size: 3, a });
}
function sVega(P) {
  const a = win(P, at('vega', 0), at('vega', .25), at('comment', 0), at('comment', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  plane(cw * .5, chh * .46, fs(3.6), a);
  paper(cw * .5, chh * .76, cw * .4, chh * .18, a);
  text('FBI · MARCH 1943', cw / 2, chh * .78, { size: 2.6, align: 'center', fill: DEEP, a });
  text('VEGA AIRCRAFT · BURBANK', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('WITHIN TWO WEEKS', cw / 2, chh * .31, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('THE SKUNKWORKS FORERUNNER', fs(3), fs(4.5), { size: 3, a });
}
function sComment(P) {
  const a = ramp(P, at('comment', 0), at('comment', .3)); if (a <= 0) return;
  bg(DEEP, DEEP);
  paper(cw * .5, chh * .44, cw * .44, chh * .4, a);
  const strike = ramp(P, at('comment', .35), at('comment', .7));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .3, chh * .3); ctx.lineTo(cw * (.3 + .4 * strike), chh * (.3 + .3 * strike)); ctx.stroke(); ctx.globalAlpha = 1;
  text('NO COMMENT', cw / 2, chh * .76, { size: 3.4, align: 'center', fill: PALE, a });
  text('THE CURTAIN CLOSES', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THE FINAL REPORT', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sSociety(P); sPhoney(P); sBsc(P); sMartin(P); sRemarried(P); sMinesweeping(P); sHipbones(P);
  sPearl(P); sRadar(P); sResignation(P); sBreakdown(P); sPhiladelphia(P); sVega(P); sComment(P);
  paperTop(.6);
});
