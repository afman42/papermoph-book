/* story.js — Defying Gravity, Chapter 68 "A New Age Of Speed And Power": one scene per step, drawn from P alone. */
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
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function saucer(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.ellipse(x, y, s * 1.6, s * .5, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y - s * .35, s * .7, s * .4, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function car(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.9, y - s * .45, s * 3.8, s * .5);
  ctx.fillRect(x - s * .9, y - s * .85, s * 1.5, s * .45);
  ctx.beginPath(); ctx.arc(x - s * 1.3, y + s * .12, s * .4, 0, 7); ctx.arc(x + s * 1.3, y + s * .12, s * .4, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function hotel(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * 1.2, y - s * 2.6, s * 2.4, s * 5.2); ctx.globalAlpha = 1;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) dot(x + s * (-.7 + c * .7), y + s * (-2 + r * .8), s * .14, AMBER, a * .9);
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function fan(x, y, s, spin, a) {
  ring(x, y, s * 1.6, GREY, 2, a);
  ctx.globalAlpha = a; ctx.fillStyle = GLOW;
  for (let i = 0; i < 3; i++) {
    const ang = spin * 6.28 + i * 2.1;
    ctx.beginPath(); ctx.ellipse(x + Math.cos(ang) * s * .8, y + Math.sin(ang) * s * .8, s * .7, s * .3, ang, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  dot(x, y, s * .3, AMBER, a);
}
function book(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * 1.1, y - s * 1.4, s * 2.2, s * 2.8);
  ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x - s * .95, y - s * 1.25, s * 1.9, s * 2.5); ctx.globalAlpha = 1;
}
function phone(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * .8, y - s * 1.4, s * 1.6, s * 2.8);
  ctx.fillStyle = GLOW; ctx.fillRect(x - s * .55, y - s * 1, s * 1.1, s * 1.4); ctx.globalAlpha = 1;
}
function sub(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.beginPath(); ctx.ellipse(x, y, s * 2.4, s * .6, 0, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .4, y - s * 1.1, s * .8, s * .6); ctx.globalAlpha = 1;
}
function coat(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x - s * .9, y - s * 1.4, s * 1.8, s * 2.8);
  ctx.fillStyle = AMBER; ctx.fillRect(x + s * .2, y - s * .8, s * .5, s * .4); ctx.globalAlpha = 1;
}

function sClevite(P) {
  const a = win(P, at('clevite', 0), at('clevite', .25), at('letter', 0), at('letter', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  doc(cw * .32, chh * .28, cw * .36, chh * .4, a);
  figure(cw * .5, chh * .88, fs(2.2), AMBER, a);
  text('GRAVITY: A PUSH, NOT A PULL', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('CLEVITE · CLEVELAND', fs(3), fs(4.5), { size: 3, a });
}

function sLetter(P) {
  const a = win(P, at('letter', 0), at('letter', .25), at('fbi', 0), at('fbi', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  doc(cw * .3, chh * .28, cw * .4, chh * .42, a);
  figure(cw * .5, chh * .88, fs(2), PALE, a);
  text('DOWN TO $2 · A $53 HOTEL BILL', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HOTEL ALLERTON · AUGUST 12, 1953', fs(3), fs(4.5), { size: 3, a });
}

function sFbi(P) {
  const a = win(P, at('fbi', 0), at('fbi', .25), at('laundry', 0), at('laundry', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  doc(cw * .32, chh * .26, cw * .36, chh * .42, a);
  figure(cw * .5, chh * .88, fs(2), GREY, a);
  text('THE STOCK MARKET MACHINE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DUNN REPORT · MARCH 21, 1955', fs(3), fs(4.5), { size: 3, a });
}

function sLaundry(P) {
  const a = win(P, at('laundry', 0), at('laundry', .25), at('winterhaven', 0), at('winterhaven', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .3, chh * .34, cw * .4, chh * .3); ctx.globalAlpha = 1;
  ring(cw * .5, chh * .49, fs(2.4), GLOW, 3, a);
  figure(cw * .5, chh * .88, fs(2.2), AMBER, a);
  text('FINISHED — WASHING SOILED CLOTHING', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE EMBASSY LAUNDRY', fs(3), fs(4.5), { size: 3, a });
}

function sWinterhaven(P) {
  const a = win(P, at('winterhaven', 0), at('winterhaven', .25), at('chart', 0), at('chart', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .3, chh * .26, cw * .4, chh * .44, a);
  saucer(cw * .5, chh * .2, fs(1.5), GLOW, a);
  figure(cw * .5, chh * .88, fs(2), PALE, a);
  text('REGISTERED COPY NO. 36', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PROJECT WINTERHAVEN', fs(3), fs(4.5), { size: 3, a });
}

function sChart(P) {
  const a = win(P, at('chart', 0), at('chart', .25), at('biefeld', 0), at('biefeld', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  for (let i = 0; i < 4; i++) doc(cw * (.14 + i * .2), chh * .44, cw * .14, chh * .2, a);
  doc(cw * .38, chh * .24, cw * .24, chh * .16, a);
  figure(cw * .5, chh * .9, fs(2), PALE, a);
  text('DEFENSE + THE FOUNDATION, ON TOP', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PURE RESEARCH · APPLIED RESEARCH', fs(3), fs(4.5), { size: 3, a });
}

function sBiefeld(P) {
  const a = win(P, at('biefeld', 0), at('biefeld', .25), at('sidereal', 0), at('sidereal', .25)); if (a <= 0) return;
  bg('#1c2433', '#0d1218');
  fan(cw * .5, chh * .44, fs(3.2), ramp(P, at('biefeld', .1), at('biefeld', .95)), a);
  figure(cw * .5, chh * .88, fs(2), AMBER, a);
  text('K FROM 6,000 TO 30,000', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE BIEFELD-BROWN EFFECT, NAMED', fs(3), fs(4.5), { size: 3, a });
}

function sSidereal(P) {
  const a = win(P, at('sidereal', 0), at('sidereal', .25), at('speed', 0), at('speed', .25)); if (a <= 0) return;
  bg('#181420', DEEP);
  dot(cw * .38, chh * .36, fs(2.4), AMBER, a);
  dot(cw * .64, chh * .3, fs(1.8), PALE, a);
  figure(cw * .5, chh * .86, fs(2), PALE, a);
  text('TIDAL EFFECTS · SIDEREAL EFFECTS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('COSMIC DUST · SOLAR PARTICLES', fs(3), fs(4.5), { size: 3, a });
}

function sSpeed(P) {
  const a = win(P, at('speed', 0), at('speed', .25), at('comms', 0), at('comms', .25)); if (a <= 0) return;
  bg('#0f2436', '#08131f');
  saucer(cw * (.3 + .35 * ramp(P, at('speed', .15), at('speed', .9))), chh * .44, fs(2.2), GLOW, a);
  figure(cw * .5, chh * .88, fs(2), PALE, a);
  text('SOUNDLESS · VIBRATIONLESS · HEATLESS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A NEW AGE OF SPEED AND POWER', fs(3), fs(4.5), { size: 3, a });
}

function sComms(P) {
  const a = win(P, at('comms', 0), at('comms', .25), at('detection', 0), at('detection', .25)); if (a <= 0) return;
  bg('#0f2436', '#08131f');
  waves(chh * .4, a);
  sub(cw * .36, chh * .6, fs(2.4), a);
  sub(cw * .68, chh * .72, fs(2), a * .8);
  figure(cw * .5, chh * .92, fs(1.8), GREY, a);
  text('BETWEEN SUBMERGED SUBMARINES', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE GRAVITATIONAL WAVE', fs(3), fs(4.5), { size: 3, a });
}

function sDetection(P) {
  const a = win(P, at('detection', 0), at('detection', .25), at('cornellion', 0), at('cornellion', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  dot(cw * .5, chh * .4, fs(3), RED, a);
  ring(cw * .5, chh * .4, fs(5), AMBER, 2, a * .7);
  figure(cw * .5, chh * .88, fs(2), PALE, a);
  text('INSTANT DETECTION, AT A DISTANCE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('GRAVITATIONAL DISTURBANCE', fs(3), fs(4.5), { size: 3, a });
}

function sCornellion(P) {
  const a = win(P, at('cornellion', 0), at('cornellion', .25), at('cadillac', 0), at('cadillac', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  hotel(cw * .5, chh * .48, fs(3), a);
  figure(cw * .5, chh * .88, fs(2.2), GREY, a);
  text('SUCH MEN SOMETIMES HAVE ENEMIES', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('JACQUES CORNELLION · GEORGETOWN', fs(3), fs(4.5), { size: 3, a });
}

function sCadillac(P) {
  const a = ramp(P, at('cadillac', 0), at('cadillac', .3)); if (a <= 0) return;
  bg('#101826', DEEP);
  car(cw * .5, chh * .6, fs(3), '#222222', a);
  figure(cw * .5, chh * .9, fs(2), PINK, a);
  text('ARE YOU LOST?', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE BLACK CADILLAC · THE POLICE STEPS', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sClevite(P); sLetter(P); sFbi(P); sLaundry(P); sWinterhaven(P); sChart(P); sBiefeld(P); sSidereal(P); sSpeed(P); sComms(P); sDetection(P); sCornellion(P); sCadillac(P);
  paperTop(.6);
});
