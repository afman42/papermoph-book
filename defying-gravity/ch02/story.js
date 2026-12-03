/* story.js — Defying Gravity, Prologue "Every Cabbie in Catalina": one scene per step, drawn from P alone. */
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
function suitcase(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#7a5a3a'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.strokeStyle = '#4a3622'; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.beginPath(); ctx.moveTo(x - w * .2, y - h / 2); ctx.lineTo(x - w * .2, y - h * .75); ctx.lineTo(x + w * .2, y - h * .75); ctx.lineTo(x + w * .2, y - h / 2); ctx.stroke();
  ctx.globalAlpha = 1;
}
function quonset(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#3a4654';
  ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x - w / 2, y - h * .4);
  ctx.quadraticCurveTo(x, y - h, x + w / 2, y - h * .4); ctx.lineTo(x + w / 2, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = AMBER; ctx.fillRect(x - w * .08, y - h * .45, w * .16, h * .45);
  ctx.globalAlpha = 1;
}
function chopper(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GREY;
  ctx.beginPath(); ctx.ellipse(x, y, s * 1.6, s * .6, 0, 0, 7); ctx.fill();
  ctx.fillRect(x + s * 1.2, y - s * .15, s * 1.6, s * .3);
  ctx.strokeStyle = PALE; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(x - s * 2, y - s * .85); ctx.lineTo(x + s * 2, y - s * .85); ctx.stroke();
  ctx.globalAlpha = 1;
}
function cab(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = AMBER;
  ctx.fillRect(x - s * 1.8, y - s * .7, s * 3.6, s * .8);
  ctx.fillRect(x - s, y - s * 1.3, s * 2, s * .7);
  ctx.globalAlpha = 1;
  dot(x - s, y + s * .15, s * .35, DEEP, a); dot(x + s, y + s * .15, s * .35, DEEP, a);
}

function sPacking(P) {
  const a = win(P, at('packing', 0), at('packing', .2), at('lung', 0), at('lung', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  suitcase(cw * .5, chh * .62, fs(7), fs(4.5), a);
  figure(cw * .3, chh * .8, fs(3), PALE, a);
  figure(cw * .7, chh * .8, fs(3), GLOW, a);
  text('DADDY, YOU CAN\'T DO THIS!', cw / 2, chh * .24, { size: 3, align: 'center', fill: RED, a });
  chip('THE PAPERS TO SAN ANTONIO', fs(3), fs(4.5), { size: 3, a });
}
function sLung(P) {
  const a = win(P, at('lung', 0), at('lung', .25), at('quonset', 0), at('quonset', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  figure(cw * .5, chh * .8, fs(3.6), PALE, a);
  const fade = ramp(P, at('lung', .3), at('lung', .85));
  dot(cw * .46, chh * .55, fs(1.4), RED, a * (1 - fade * .7));
  dot(cw * .54, chh * .55, fs(1.4), GREY, a * .4);
  text('NEARLY 80 · ONE LUNG LEFT', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('70 YEARS OF HIGH VOLTAGE', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GREY, a });
  chip('FAILING HEALTH', fs(3), fs(4.5), { size: 3, a });
}
function sQuonset(P) {
  const a = win(P, at('quonset', 0), at('quonset', .25), at('righthand', 0), at('righthand', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  quonset(cw * .5, chh * .72, cw * .55, chh * .32, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .66, chh * .55, cw * .12, chh * .14); ctx.globalAlpha = 1;
  dot(cw * .72, chh * .6, fs(.6), GLOW, a);
  text('SANTA CATALINA ISLAND', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('SIDEREAL RADIATION', cw * .72, chh * .78, { size: 2.2, align: 'center', fill: GLOW, a });
  chip('THE QUONSET HUT', fs(3), fs(4.5), { size: 3, a });
}
function sRighthand(P) {
  const a = win(P, at('righthand', 0), at('righthand', .25), at('helicopter', 0), at('helicopter', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .38, chh * .8, fs(3.2), PALE, a);
  figure(cw * .58, chh * .8, fs(2.2), GLOW, a);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .58, chh * .66); ctx.quadraticCurveTo(cw * .66, chh * .58, cw * .72, chh * .64); ctx.stroke(); ctx.globalAlpha = 1;
  text('HIS RIGHT HAND SINCE AGE 11', cw / 2, chh * .24, { size: 2.9, align: 'center', fill: PALE, a });
  text('YOU CAN\'T COME WITH ME', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: RED, a });
  chip('REJECTED', fs(3), fs(4.5), { size: 3, a });
}
function sHelicopter(P) {
  const a = win(P, at('helicopter', 0), at('helicopter', .25), at('cabbie', 0), at('cabbie', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const fly = ramp(P, at('helicopter', .2), at('helicopter', .85));
  chopper(cw * (.2 + .5 * fly), chh * (.45 - .12 * fly), fs(2.2), a);
  text('CATALINA → LONG BEACH', cw / 2, chh * .68, { size: 2.8, align: 'center', fill: PALE, a });
  text('→ SAN ANTONIO', cw / 2, chh * .77, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('THE FINAL MISSION', fs(3), fs(4.5), { size: 3, a });
}
function sCabbie(P) {
  const a = win(P, at('cabbie', 0), at('cabbie', .25), at('alright', 0), at('alright', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  const arrive = ramp(P, at('cabbie', .2), at('cabbie', .8));
  cab(cw * (.15 + .55 * arrive), chh * .6, fs(2.4), a);
  figure(cw * .82, chh * .78, fs(2.6), PALE, a);
  text('EVERY CABBIE ON THIS ISLAND', cw / 2, chh * .24, { size: 3, align: 'center', fill: AMBER, a });
  chip('THE THREAT', fs(3), fs(4.5), { size: 3, a });
}
function sAlright(P) {
  const a = win(P, at('alright', 0), at('alright', .25), at('papers', 0), at('papers', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .42, chh * .78, fs(3.4), PALE, a);
  figure(cw * .62, chh * .78, fs(3), GLOW, a);
  dot(cw * .52, chh * .38, fs(3.5), AMBER, a * .25);
  text('EVERYTHING IS GOING', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('TO BE ALRIGHT', cw / 2, chh * .29, { size: 3, align: 'center', fill: AMBER, a });
  chip('SHE LET HIM GO', fs(3), fs(4.5), { size: 3, a });
}
function sPapers(P) {
  const a = win(P, at('papers', 0), at('papers', .25), at('morgan', 0), at('morgan', .25)); if (a <= 0) return;
  bg(DEEP, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(cw * .38, chh * .3, cw * .24, chh * .32); ctx.globalAlpha = 1;
  text('?', cw / 2, chh * .5, { size: 6, align: 'center', fill: RED, a });
  text('WHAT WAS IN THOSE PAPERS?', cw / 2, chh * .74, { size: 2.8, align: 'center', fill: PALE, a });
  text('DELIVERED TO WHOM?', cw / 2, chh * .83, { size: 2.8, align: 'center', fill: GREY, a });
  chip('TWO DECADES OF WONDERING', fs(3), fs(4.5), { size: 3, a });
}
function sMorgan(P) {
  const a = ramp(P, at('morgan', 0), at('morgan', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  cab(cw * .5, chh * .58, fs(3), a);
  figure(cw * .5, chh * .5, fs(2), PALE, a);
  text('MORGAN', cw / 2, chh * .26, { size: 3.6, align: 'center', fill: AMBER, a });
  text('THE PROTÉGÉ OF 20 YEARS', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: PALE, a });
  chip('LONG BEACH', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPacking(P); sLung(P); sQuonset(P); sRighthand(P); sHelicopter(P);
  sCabbie(P); sAlright(P); sPapers(P); sMorgan(P);
  paperTop(.6);
});
