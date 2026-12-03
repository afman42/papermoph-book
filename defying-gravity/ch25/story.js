/* story.js — Defying Gravity, chapter 23 "A Vague And Unscientific Report": one scene per step, drawn from P alone. */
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
function paper(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.globalAlpha = 1;
}
function house(x, y, w, h, a, lit) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a4c'; ctx.fillRect(x - w / 2, y - h, w, h);
  ctx.beginPath(); ctx.moveTo(x - w * .58, y - h); ctx.lineTo(x, y - h * 1.35); ctx.lineTo(x + w * .58, y - h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lit ? AMBER : '#1a2432'; ctx.fillRect(x - w * .3, y - h * .65, w * .2, h * .3); ctx.fillRect(x + w * .1, y - h * .65, w * .2, h * .3);
  ctx.globalAlpha = 1;
}
function gravitator(x, y, w, h, a, glowA) {
  ctx.globalAlpha = a; ctx.fillStyle = GLOW; ctx.fillRect(x - w / 2, y - h / 2, w * .18, h);
  ctx.fillStyle = AMBER; ctx.fillRect(x - w * .32, y - h / 2, w * .64, h);
  ctx.fillStyle = RED; ctx.fillRect(x + w * .32, y - h / 2, w * .18, h); ctx.globalAlpha = 1;
  if (glowA > 0) ring(x, y, w * .75, GLOW, 2, glowA);
}

function sOcean(P) {
  const a = win(P, at('ocean', 0), at('ocean', .25), at('clash', 0), at('clash', .25)); if (a <= 0) return;
  bg('#16283a', DEEP);
  dot(cw * .78, chh * .22, fs(3.4), AMBER, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(0, chh * (.62 + i * .09));
    ctx.quadraticCurveTo(cw * .3, chh * (.58 + i * .09), cw * .55, chh * (.62 + i * .09));
    ctx.quadraticCurveTo(cw * .8, chh * (.66 + i * .09), cw, chh * (.62 + i * .09)); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  figure(cw * .3, chh * .58, fs(2.4), PALE, a); figure(cw * .42, chh * .58, fs(2.4), AMBER, a);
  text('OCEAN CITY · SUMMER 1929', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  chip('AN ENDLESS SUMMER', fs(3), fs(4.5), { size: 3, a });
}
function sClash(P) {
  const a = win(P, at('clash', 0), at('clash', .25), at('lab', 0), at('lab', .25)); if (a <= 0) return;
  bg('#141a24', DEEP);
  house(cw * .5, chh * .58, cw * .4, chh * .3, a, true);
  figure(cw * .38, chh * .86, fs(2.6), GLOW, a); figure(cw * .62, chh * .86, fs(2.6), GREY, a);
  text('ADAIR AVENUE, ZANESVILLE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('JOSEPHINE VS. MAME', cw / 2, chh * .24, { size: 2.9, align: 'center', fill: RED, a });
  chip('CLOUDS GATHERING', fs(3), fs(4.5), { size: 3, a });
}
function sLab(P) {
  const a = win(P, at('lab', 0), at('lab', .25), at('lost', 0), at('lost', .25)); if (a <= 0) return;
  bg('#101a26', DEEP);
  gravitator(cw * .42, chh * .52, fs(8), fs(5), a, a);
  const wob = Math.sin(ramp(P, at('lab', .1), at('lab', .9)) * 12) * fs(1.2);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .6, chh * .52); ctx.lineTo(cw * .72, chh * .52 + wob); ctx.lineTo(cw * .84, chh * .52 - wob); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .9, chh * .84, fs(2.4), GREY, a);
  text('“NONSENSICAL” WORK?', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('MISS GRACE REDMOND WATCHES', cw / 2, chh * .28, { size: 2.7, align: 'center', fill: GREY, a });
  chip('PRESSURE TO PRODUCE', fs(3), fs(4.5), { size: 3, a });
}
function sLost(P) {
  const a = win(P, at('lost', 0), at('lost', .25), at('crash', 0), at('crash', .25)); if (a <= 0) return;
  bg('#16121c', DEEP);
  const fade = 1 - ramp(P, at('lost', .3), at('lost', .8));
  dot(cw * .5, chh * .46, fs(2.6), AMBER, a * fade);
  ring(cw * .5, chh * .46, fs(4), GREY, 1.5, a * .6);
  figure(cw * .5, chh * .88, fs(2.6), PALE, a);
  text('“LOST BABIES”', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: PALE, a });
  text('SPOKEN OF ONLY ONCE, YEARS LATER', cw / 2, chh * .26, { size: 2.6, align: 'center', fill: GREY, a });
  chip('A SECRET KEPT FROM MAME', fs(3), fs(4.5), { size: 3, a });
}
function sCrash(P) {
  const a = win(P, at('crash', 0), at('crash', .25), at('hislop', 0), at('hislop', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  const drop = ramp(P, at('crash', .25), at('crash', .75));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .1, chh * .34); ctx.lineTo(cw * .4, chh * .3); ctx.lineTo(cw * .55, chh * .34);
  ctx.lineTo(cw * .55 + cw * .3 * drop, chh * (.34 + .36 * drop)); ctx.stroke(); ctx.globalAlpha = 1;
  text('OCTOBER 29, 1929', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: RED, a });
  text('THE GREAT DEPRESSION BEGINS', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: PALE, a });
  chip('FUNDING UNDER STRAIN', fs(3), fs(4.5), { size: 3, a });
}
function sHislop(P) {
  const a = win(P, at('hislop', 0), at('hislop', .25), at('deeds', 0), at('deeds', .25)); if (a <= 0) return;
  bg('#121822', DEEP);
  paper(cw * .5, chh * .5, cw * .48, chh * .48, a);
  text('13 MARCH 1930', cw * .5, chh * .36, { size: 2.9, align: 'center', fill: '#2a2a2a', a });
  text('JOHN H. HISLOP → COL. EDWARD DEEDS', cw * .5, chh * .46, { size: 2.4, align: 'center', fill: '#5a5a5a', a });
  for (let i = 0; i < 4; i++) {
    ctx.globalAlpha = a * .7; ctx.fillStyle = '#8a94a0'; ctx.fillRect(cw * .34, chh * (.54 + i * .04), cw * .32, chh * .016); ctx.globalAlpha = 1;
  }
  chip('A LETTER OF INTRODUCTION', fs(3), fs(4.5), { size: 3, a });
}
function sDeeds(P) {
  const a = win(P, at('deeds', 0), at('deeds', .25), at('vague', 0), at('vague', .25)); if (a <= 0) return;
  bg('#101a24', DEEP);
  const names = ['NCR', 'SELF-STARTER', 'DELCO', 'GENERAL MOTORS'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('deeds', .15 + i * .12), at('deeds', .3 + i * .12)); if (t <= 0) continue;
    const x = cw * (.16 + i * .22), y = chh * (.66 - i * .1);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#2c3a4c'; ctx.fillRect(x - cw * .09, y, cw * .18, chh * .1); ctx.globalAlpha = 1;
    text(names[i], x, y + chh * .055, { size: 2.1, align: 'center', fill: PALE, a: a * t });
  }
  text('DEEDS + KETTERING', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: AMBER, a });
  chip('AN INDUSTRIAL EMPIRE', fs(3), fs(4.5), { size: 3, a });
}
function sVague(P) {
  const a = win(P, at('vague', 0), at('vague', .25), at('kettering', 0), at('kettering', .25)); if (a <= 0) return;
  bg('#141a26', DEEP);
  paper(cw * .5, chh * .48, cw * .56, chh * .36, a);
  text('“MY VAGUE AND UNSCIENTIFIC REPORT”', cw * .5, chh * .44, { size: 2.5, align: 'center', fill: '#2a2a2a', a });
  text('SEND A COMPETENT MAN TO INVESTIGATE', cw * .5, chh * .52, { size: 2.3, align: 'center', fill: '#5a5a5a', a });
  text('EINSTEIN — YET “UNEXPLAINABLE BY PHYSICS”', cw / 2, chh * .76, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE ASK', fs(3), fs(4.5), { size: 3, a });
}
function sKettering(P) {
  const a = win(P, at('kettering', 0), at('kettering', .25), at('detroit', 0), at('detroit', .25)); if (a <= 0) return;
  bg('#121822', DEEP);
  const qs = ['DC OR AC?', 'WHAT OUTPUT?', 'WHAT EFFICIENCY?'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('kettering', .2 + i * .15), at('kettering', .35 + i * .15)); if (t <= 0) continue;
    text(qs[i], cw / 2, chh * (.34 + i * .12), { size: 3.1, align: 'center', fill: GLOW, a: a * t });
  }
  text('“WHAT NEW PRINCIPALS MAY BE INVOLVED”', cw / 2, chh * .78, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('ASIRE’S QUESTIONS', fs(3), fs(4.5), { size: 3, a });
}
function sDetroit(P) {
  const a = win(P, at('detroit', 0), at('detroit', .25), at('readings', 0), at('readings', .25)); if (a <= 0) return;
  bg('#101a26', DEEP);
  gravitator(cw * .5, chh * .5, fs(9), fs(5.5), a, a);
  figure(cw * .24, chh * .84, fs(2.4), PALE, a); figure(cw * .76, chh * .84, fs(2.4), GREY, a);
  text('DETROIT · JUNE 24–25, 1930', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: PALE, a });
  text('BRING A MODEL — SEE IT OPERATED', cw / 2, chh * .26, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('THE INVITATION', fs(3), fs(4.5), { size: 3, a });
}
function sReadings(P) {
  const a = win(P, at('readings', 0), at('readings', .25), at('thanks', 0), at('thanks', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a4c'; ctx.beginPath();
  ctx.moveTo(0, chh * .7); ctx.lineTo(cw * .2, chh * .52); ctx.lineTo(cw * .4, chh * .7); ctx.lineTo(cw, chh * .7); ctx.lineTo(cw, chh); ctx.lineTo(0, chh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .7); ctx.lineTo(cw * .95, chh * .7); ctx.stroke(); ctx.globalAlpha = 1;
  text('ZANESVILLE’S HILLS: DISTORTION', cw * .22, chh * .32, { size: 2.6, align: 'center', fill: GREY, a });
  text('LEVEL LAND: CLEAN READINGS', cw * .72, chh * .5, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('BROWN’S REAL MOTIVE', fs(3), fs(4.5), { size: 3, a });
}
function sThanks(P) {
  const a = ramp(P, at('thanks', 0), at('thanks', .3)); if (a <= 0) return;
  bg('#121a24', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.5; ctx.beginPath();
  const pts = [.5, .44, .56, .3, .62, .36, .5];
  ctx.moveTo(cw * .12, chh * pts[0]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(cw * (.12 + i * .12), chh * pts[i]);
  ctx.stroke(); ctx.globalAlpha = 1;
  text('SIX DAYS · VARIATIONS OVER 90%', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: AMBER, a });
  text('“THANKS, BUT NO THANKS”', cw / 2, chh * .74, { size: 3.2, align: 'center', fill: PALE, a });
  text('NEXT: THE UNITED STATES NAVY', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: GLOW, a });
}

scrollStory(P => {
  sOcean(P); sClash(P); sLab(P); sLost(P); sCrash(P); sHislop(P);
  sDeeds(P); sVague(P); sKettering(P); sDetroit(P); sReadings(P); sThanks(P);
  paperTop(.6);
});
