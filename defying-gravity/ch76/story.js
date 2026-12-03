/* story.js — Defying Gravity, Chapter 74 "California Dreamin'": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2', TEAL = '#2ec4a6';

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
function sunDisc(x, y, r, a, dim) {
  dot(x, y, r, AMBER, a * (dim ? .35 : .95));
  ring(x, y, r * 1.25, AMBER, 2, a * (dim ? .25 : .6));
}
function phone(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GREY; ctx.fillRect(x - s, y - s * .4, s * 2, s * .8);
  ctx.fillStyle = DEEP; ctx.beginPath(); ctx.arc(x, y, s * .45, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  dot(x, y, s * .12, GLOW, a);
}
function feather(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = TEAL; ctx.lineWidth = Math.max(2, s * .12); ctx.beginPath();
  ctx.moveTo(x, y + s); ctx.quadraticCurveTo(x + s * .2, y, x, y - s); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y - s * .55, s * .32, TEAL, a); dot(x, y - s * .55, s * .16, AMBER, a);
}

function sHitlist(P) {
  const a = win(P, at('hitlist', 0), at('hitlist', .25), at('wig', 0), at('wig', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  doc(cw * .32, chh * .22, cw * .36, chh * .48, a);
  const rows = 6;
  for (let i = 0; i < rows; i++) {
    const t = ramp(P, at('hitlist', .2 + i * .09), at('hitlist', .35 + i * .09)); if (t <= 0) continue;
    ctx.globalAlpha = a * t; ctx.fillStyle = i < 2 ? RED : GREY;
    ctx.fillRect(cw * .38, chh * (.3 + i * .06), cw * .24, Math.max(2, chh * .02)); ctx.globalAlpha = 1;
  }
  text('TWENTY NAMES', cw / 2, chh * .82, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('SIGN — OR LOSE THE CONTRACT', fs(3), fs(4.5), { size: 3, a });
}
function sWig(P) {
  const a = win(P, at('wig', 0), at('wig', .25), at('den', 0), at('den', .25)); if (a <= 0) return;
  bg('#141c2e', DEEP);
  figure(cw * .42, chh * .82, fs(4), '#e8e2d0', a);
  const tilt = ramp(P, at('wig', .3), at('wig', .8));
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.beginPath();
  ctx.ellipse(cw * (.42 + .03 * tilt), chh * .82 - fs(6.8), fs(1.9), fs(1), .4 * tilt, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  figure(cw * .68, chh * .82, fs(3.2), GLOW, a);
  text('“HE CAN ROT.”', cw * .68, chh * .32, { size: 3.4, align: 'center', fill: GLOW, a });
  chip('FLIPPED HIS WIG', fs(3), fs(4.5), { size: 3, a });
}
function sDen(P) {
  const a = win(P, at('den', 0), at('den', .25), at('civilwar', 0), at('civilwar', .25)); if (a <= 0) return;
  bg('#101a26', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .12, chh * .3, cw * .34, chh * .44); ctx.globalAlpha = 1;
  figure(cw * .29, chh * .8, fs(3), AMBER, a);
  ctx.globalAlpha = a * .6; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.strokeRect(cw * .62, chh * .38, cw * .2, chh * .28); ctx.globalAlpha = 1;
  text('STORAGE', cw * .72, chh * .55, { size: 2.8, align: 'center', fill: GREY, a });
  text('ASHLAWN FURNITURE — HELD', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE DEN, NOT THE LAB', fs(3), fs(4.5), { size: 3, a });
}
function sCivilwar(P) {
  const a = win(P, at('civilwar', 0), at('civilwar', .25), at('dynamite', 0), at('dynamite', .25)); if (a <= 0) return;
  bg('#181422', DEEP);
  for (let i = 0; i < 8; i++) {
    const t = ramp(P, at('civilwar', .15 + i * .07), at('civilwar', .3 + i * .07)); if (t <= 0) continue;
    figure(cw * (.14 + i * .09), chh * .8, fs(2.2), i < 4 ? RED : GLOW, a * t);
  }
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .3); ctx.lineTo(cw * .5, chh * .62); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('TWENTY OUT — TWENTY MORE?', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('“CIVIL WAR”', fs(3), fs(4.5), { size: 3, a });
}
function sDynamite(P) {
  const a = win(P, at('dynamite', 0), at('dynamite', .25), at('payroll', 0), at('payroll', .25)); if (a <= 0) return;
  bg('#1a1418', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#7a3b2e'; ctx.fillRect(cw * .38, chh * .52, cw * .24, chh * .2); ctx.globalAlpha = 1;
  const spark = ramp(P, at('dynamite', .3), at('dynamite', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .52); ctx.quadraticCurveTo(cw * .56, chh * .42, cw * (.5 + .12 * spark), chh * .36); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * (.5 + .12 * spark), chh * .36, fs(.8), AMBER, a);
  figure(cw * .2, chh * .84, fs(2.6), '#e8e2d0', a);
  text('GLUED TO A KEG OF DYNAMITE', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('SUMMER, LIMPING ALONG', fs(3), fs(4.5), { size: 3, a });
}
function sPayroll(P) {
  const a = win(P, at('payroll', 0), at('payroll', .25), at('clammed', 0), at('clammed', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  for (let i = 0; i < 3; i++) {
    const x = cw * (.24 + i * .22);
    ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - fs(2.4), chh * .42, fs(4.8), fs(3.4)); ctx.globalAlpha = 1;
    text('$', x, chh * .42 + fs(2.2), { size: 3, align: 'center', fill: GREY, a });
  }
  text('$400 — THREE BANKS', cw / 2, chh * .72, { size: 3.4, align: 'center', fill: AMBER, a });
  text('CHECK: TWO MONTHS OVERDUE', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: RED, a });
  chip('SITTING ON OUR CHECK', fs(3), fs(4.5), { size: 3, a });
}
function sClammed(P) {
  const a = win(P, at('clammed', 0), at('clammed', .25), at('gate', 0), at('gate', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .18);
    figure(x, chh * .8, fs(2.8), GREY, a);
    ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.moveTo(x - fs(1.2), chh * .8 - fs(4.4)); ctx.lineTo(x + fs(1.2), chh * .8 - fs(4.4)); ctx.stroke(); ctx.globalAlpha = 1;
  }
  text('NOBODY SIGNED. EVERYBODY WORKED.', cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('THEN — SILENCE', cw / 2, chh * .34, { size: 3.2, align: 'center', fill: GLOW, a });
  chip('SEPTEMBER 1', fs(3), fs(4.5), { size: 3, a });
}
function sGate(P) {
  const a = win(P, at('gate', 0), at('gate', .25), at('phonecall', 0), at('phonecall', .25)); if (a <= 0) return;
  bg('#141c26', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .08, chh * .62, cw * .84, chh * .06); ctx.globalAlpha = 1;
  figure(cw * .3, chh * .62, fs(2.8), GLOW, a);
  figure(cw * .68, chh * .62, fs(3.2), AMBER, a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .58, chh * .4); ctx.lineTo(cw * .78, chh * .52); ctx.moveTo(cw * .78, chh * .4); ctx.lineTo(cw * .58, chh * .52); ctx.stroke(); ctx.globalAlpha = 1;
  text('“I’M THE PRESIDENT!”', cw / 2, chh * .24, { size: 3.4, align: 'center', fill: AMBER, a });
  text('NO ONE ADMITTED', cw / 2, chh * .84, { size: 3, align: 'center', fill: GREY, a });
  chip('LABOR DAY GATE', fs(3), fs(4.5), { size: 3, a });
}
function sPhonecall(P) {
  const a = win(P, at('phonecall', 0), at('phonecall', .25), at('bugs', 0), at('bugs', .25)); if (a <= 0) return;
  bg('#1c1216', DEEP);
  phone(cw * .5, chh * .42, fs(4), a);
  const shake = ramp(P, at('phonecall', .3), at('phonecall', .6));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.5;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(cw * .5, chh * .42, fs(5 + i * 2) * shake, -.6, .6); ctx.stroke(); }
  ctx.globalAlpha = 1;
  text('GLASSES DOWN. OUT THE DOOR.', cw / 2, chh * .7, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('“NASSAU” WILL NOT RENEW', cw / 2, chh * .8, { size: 2.8, align: 'center', fill: GREY, a });
  chip('THE PHONE CALL', fs(3), fs(4.5), { size: 3, a });
}
function sBugs(P) {
  const a = win(P, at('bugs', 0), at('bugs', .25), at('goodbye', 0), at('goodbye', .25)); if (a <= 0) return;
  bg('#101a20', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .2, chh * .3, cw * .6, chh * .42); ctx.globalAlpha = 1;
  const sweep = ramp(P, at('bugs', .2), at('bugs', .85));
  ctx.globalAlpha = a * .8; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * (.24 + .5 * sweep), chh * .3); ctx.lineTo(cw * (.24 + .5 * sweep), chh * .72); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .34, chh * .44, fs(.7), RED, a); dot(cw * .66, chh * .58, fs(.7), RED, a);
  text('AIR CONDITIONING — NOW?', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('IDENTIFY, DON’T REMOVE', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREY, a });
  chip('SWEEPING FOR BUGS', fs(3), fs(4.5), { size: 3, a });
}
function sGoodbye(P) {
  const a = win(P, at('goodbye', 0), at('goodbye', .25), at('strawbridge', 0), at('strawbridge', .25)); if (a <= 0) return;
  bg('#16202e', DEEP);
  const fly = ramp(P, at('goodbye', .2), at('goodbye', .85));
  const px = cw * (.16 + .62 * fly), py = chh * (.62 - .3 * fly);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.beginPath();
  ctx.moveTo(px, py); ctx.lineTo(px + fs(5), py + fs(.6)); ctx.lineTo(px + fs(1), py + fs(1.4)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  sunDisc(cw * .82, chh * .22, fs(3.4), a * fly, false);
  text('“GOODBYE!” — WITH A WAVE', cw / 2, chh * .8, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('6 P.M. TO SAN FRANCISCO', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('OCTOBER 5', fs(3), fs(4.5), { size: 3, a });
}
function sStrawbridge(P) {
  const a = win(P, at('strawbridge', 0), at('strawbridge', .25), at('limbo', 0), at('limbo', .25)); if (a <= 0) return;
  bg('#181420', DEEP);
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .17);
    ctx.globalAlpha = a; ctx.fillStyle = [AMBER, GLOW, '#e8a7c3', GREEN][i]; ctx.beginPath();
    ctx.moveTo(x, chh * .3); ctx.lineTo(x + fs(2), chh * .66); ctx.lineTo(x - fs(2), chh * .66); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  figure(cw * .5, chh * .88, fs(2.4), '#e8e2d0', a);
  text('BETTER DRESSES · UNDERCOVER SHOPPER', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('STRAWBRIDGE & CLOTHIER', fs(3), fs(4.5), { size: 3, a });
}
function sLimbo(P) {
  const a = win(P, at('limbo', 0), at('limbo', .25), at('kismet', 0), at('kismet', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  phone(cw * .3, chh * .4, fs(3), a);
  ctx.globalAlpha = a * .7; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.setLineDash([4, 6]); ctx.beginPath();
  ctx.moveTo(cw * .38, chh * .4); ctx.lineTo(cw * .68, chh * .4); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  phone(cw * .76, chh * .4, fs(3), a);
  text('“NOTHING IS NEW”', cw / 2, chh * .62, { size: 3.2, align: 'center', fill: GREY, a });
  text('$600,000 TO LET GO — REFUSED', cw / 2, chh * .72, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('NOVEMBER LIMBO', fs(3), fs(4.5), { size: 3, a });
}
function sKismet(P) {
  const a = ramp(P, at('kismet', 0), at('kismet', .3)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  phone(cw * .34, chh * .46, fs(3.4), a);
  feather(cw * .66, chh * .46, fs(4.5), a);
  text('“I’VE BEEN LISTENING TO KISMET”', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('PACK THE STUDY · FIND THE FEATHER', cw / 2, chh * .8, { size: 2.9, align: 'center', fill: TEAL, a });
  chip('OPERATION PEACOCK FREEDOM', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sHitlist(P); sWig(P); sDen(P); sCivilwar(P); sDynamite(P); sPayroll(P); sClammed(P);
  sGate(P); sPhonecall(P); sBugs(P); sGoodbye(P); sStrawbridge(P); sLimbo(P); sKismet(P);
  paperTop(.6);
});
