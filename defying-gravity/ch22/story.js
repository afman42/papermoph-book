/* story.js — Defying Gravity, chapter 20 "Tapping Cosmic Energy": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function paper(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.globalAlpha = 1;
}
function gravitator(x, y, w, h, a, glowA) {
  ctx.globalAlpha = a; ctx.fillStyle = GLOW; ctx.fillRect(x - w / 2, y - h / 2, w * .18, h);
  ctx.fillStyle = AMBER; ctx.fillRect(x - w * .32, y - h / 2, w * .64, h);
  ctx.fillStyle = RED; ctx.fillRect(x + w * .32, y - h / 2, w * .18, h); ctx.globalAlpha = 1;
  if (glowA > 0) ring(x, y, w * .75, GLOW, 2, glowA);
}
function pendulum(x, y, len, ang, a) {
  const bx = x + Math.sin(ang) * len, by = y + Math.cos(ang) * len;
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(bx, by); ctx.stroke(); ctx.globalAlpha = 1;
  gravitator(bx, by, fs(4.5), fs(3), a, a * .5);
}
function starfield(a) {
  const r = rng(7);
  for (let i = 0; i < 40; i++) dot(r() * cw, r() * chh * .7, 1.2, PALE, a * .6);
}

function sPatent(P) {
  const a = win(P, at('patent', 0), at('patent', .25), at('headline', 0), at('headline', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  paper(cw * .5, chh * .52, cw * .44, chh * .5, a);
  text('PATENT No. 300,311', cw * .5, chh * .4, { size: 3, align: 'center', fill: '#2a2a2a', a });
  text('GREAT BRITAIN', cw * .5, chh * .48, { size: 2.6, align: 'center', fill: '#5a5a5a', a });
  const stamp = ramp(P, at('patent', .3), at('patent', .55));
  ctx.globalAlpha = a * stamp; ctx.strokeStyle = RED; ctx.lineWidth = 3;
  ctx.strokeRect(cw * .38, chh * .56, cw * .24, chh * .09); ctx.globalAlpha = 1;
  text('GRANTED · 15 NOV 1928', cw * .5, chh * .615, { size: 2.4, align: 'center', fill: RED, a: a * stamp });
  chip('THE FIRST PATENT', fs(3), fs(4.5), { size: 3, a });
}
function sHeadline(P) {
  const a = win(P, at('headline', 0), at('headline', .25), at('enquirer', 0), at('enquirer', .25)); if (a <= 0) return;
  bg('#141a26', DEEP);
  paper(cw * .5, chh * .42, cw * .62, chh * .3, a);
  text('POWER FROM GRAVITY', cw * .5, chh * .38, { size: 3.2, align: 'center', fill: '#2a2a2a', a });
  text('A RELATIVITY ENGINE', cw * .5, chh * .46, { size: 3, align: 'center', fill: '#2a2a2a', a });
  text('OHIO, 1928', cw / 2, chh * .7, { size: 2.8, align: 'center', fill: GREY, a });
  text('EINSTEIN’S NAME LENT CREDIBILITY', cw / 2, chh * .78, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('OUT OF THE LIMELIGHT — NO LONGER', fs(3), fs(4.5), { size: 3, a });
}
function sEnquirer(P) {
  const a = win(P, at('enquirer', 0), at('enquirer', .25), at('inherent', 0), at('inherent', .25)); if (a <= 0) return;
  bg('#121822', DEEP);
  paper(cw * .5, chh * .5, cw * .5, chh * .52, a);
  text('CINCINNATI ENQUIRER', cw * .5, chh * .34, { size: 2.9, align: 'center', fill: '#2a2a2a', a });
  text('18 FEBRUARY 1929', cw * .5, chh * .42, { size: 2.6, align: 'center', fill: '#5a5a5a', a });
  for (let i = 0; i < 5; i++) {
    ctx.globalAlpha = a * .7; ctx.fillStyle = '#8a94a0'; ctx.fillRect(cw * .32, chh * (.5 + i * .045), cw * .36, chh * .018); ctx.globalAlpha = 1;
  }
  text('WILMER G. MASON, REPORTER', cw * .5, chh * .82, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('THE FULLEST ACCOUNT', fs(3), fs(4.5), { size: 3, a });
}
function sInherent(P) {
  const a = win(P, at('inherent', 0), at('inherent', .25), at('sandwich', 0), at('sandwich', .25)); if (a <= 0) return;
  bg('#0e1626', DEEP);
  const glow = ramp(P, at('inherent', .25), at('inherent', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#3a4556'; ctx.fillRect(cw * .34, chh * .4, cw * .32, chh * .26); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .53, fs(2.5 + 3 * glow), GLOW, a * glow);
  text('POWER INHERENT IN MATTER', cw / 2, chh * .22, { size: 3.2, align: 'center', fill: PALE, a });
  text('AN ECHO OF “ZERO POINT ENERGY”', cw / 2, chh * .8, { size: 2.7, align: 'center', fill: GREY, a });
  chip('INERT — BUT NOT EMPTY', fs(3), fs(4.5), { size: 3, a });
}
function sSandwich(P) {
  const a = win(P, at('sandwich', 0), at('sandwich', .25), at('walking', 0), at('walking', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  gravitator(cw * .5, chh * .52, cw * .44, chh * .3, a, a * .6);
  text('ELECTRODE −', cw * .3, chh * .3, { size: 2.6, align: 'center', fill: GLOW, a });
  text('DIELECTRIC', cw * .5, chh * .24, { size: 2.8, align: 'center', fill: AMBER, a });
  text('ELECTRODE +', cw * .7, chh * .3, { size: 2.6, align: 'center', fill: RED, a });
  text('HIGH VOLTAGE · LOW AMPERAGE', cw / 2, chh * .8, { size: 2.8, align: 'center', fill: PALE, a });
  chip('THE GRAVITATOR', fs(3), fs(4.5), { size: 3, a });
}
function sWalking(P) {
  const a = win(P, at('walking', 0), at('walking', .25), at('pendulum', 0), at('pendulum', .25)); if (a <= 0) return;
  bg('#101a24', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#223040'; ctx.fillRect(0, chh * .74, cw, chh * .02); ctx.globalAlpha = 1;
  const mx = cw * (.25 + .45 * ramp(P, at('walking', .2), at('walking', .85)));
  gravitator(mx, chh * .62, fs(7), fs(4.5), a, a);
  text('NO COMPLETED CIRCUIT', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('“WALKING OFF BY ITSELF”', cw / 2, chh * .3, { size: 3, align: 'center', fill: GLOW, a });
  chip('IT RELEASES ANOTHER FORCE', fs(3), fs(4.5), { size: 3, a });
}
function sPendulum(P) {
  const a = win(P, at('pendulum', 0), at('pendulum', .25), at('engine', 0), at('engine', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  const swing = ramp(P, at('pendulum', .2), at('pendulum', .6));
  pendulum(cw * .5, chh * .14, chh * .42, .55 * swing, a);
  text('+', cw * .78, chh * .5, { size: 4, align: 'center', fill: RED, a });
  text('TOWARD THE POSITIVE POLE', cw / 2, chh * .74, { size: 2.9, align: 'center', fill: PALE, a });
  text('HELD 38–80 SECONDS', cw / 2, chh * .82, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('THE BIEFELD-BROWN EFFECT', fs(3), fs(4.5), { size: 3, a });
}
function sEngine(P) {
  const a = win(P, at('engine', 0), at('engine', .25), at('sidereal', 0), at('sidereal', .25)); if (a <= 0) return;
  bg('#121a24', DEEP);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('engine', .15 + i * .1), at('engine', .3 + i * .1)); if (t <= 0) continue;
    pendulum(cw * (.14 + i * .18), chh * .16, chh * .3, .4 * Math.sin(i * 1.3 + ramp(P, at('engine', .2), at('engine', .9)) * 3), a * t);
  }
  text('8–10 UNITS, LIKE ENGINE CYLINDERS', cw / 2, chh * .66, { size: 2.9, align: 'center', fill: PALE, a });
  text('EXHAUSTED CELLS “RECHARGING FROM SPACE”', cw / 2, chh * .74, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('NOT PERPETUAL MOTION', fs(3), fs(4.5), { size: 3, a });
}
function sSidereal(P) {
  const a = win(P, at('sidereal', 0), at('sidereal', .25), at('hercules', 0), at('hercules', .25)); if (a <= 0) return;
  bg('#101626', DEEP); starfield(a);
  dot(cw * .16, chh * .66, fs(3), AMBER, a); dot(cw * .84, chh * .66, fs(2.4), PALE, a);
  ctx.globalAlpha = a * .8; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .66); ctx.quadraticCurveTo(cw * .5, chh * .5, cw * .8, chh * .66); ctx.stroke(); ctx.globalAlpha = 1;
  text('SUN + MOON TOGETHER: GREATEST DISTORTION', cw / 2, chh * .26, { size: 2.7, align: 'center', fill: PALE, a });
  text('OPPOSED: THEY NEUTRALIZE EACH OTHER', cw / 2, chh * .34, { size: 2.7, align: 'center', fill: GREY, a });
  chip('SIDEREAL RADIATION', fs(3), fs(4.5), { size: 3, a });
}
function sHercules(P) {
  const a = win(P, at('hercules', 0), at('hercules', .25), at('atom', 0), at('atom', .25)); if (a <= 0) return;
  bg('#0c1424', DEEP); starfield(a);
  ring(cw * .44, chh * .52, fs(7), GREY, 1.5, a);
  dot(cw * .44, chh * .52, fs(2.4), AMBER, a);
  const ang = ramp(P, at('hercules', .1), at('hercules', .9)) * 6.28;
  dot(cw * .44 + Math.cos(ang) * fs(7), chh * .52 + Math.sin(ang) * fs(7), fs(1.4), GLOW, a);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .62, chh * .52); ctx.lineTo(cw * .88, chh * .34); ctx.stroke(); ctx.globalAlpha = 1;
  text('TOWARD HERCULES', cw * .8, chh * .26, { size: 2.8, align: 'center', fill: PALE, a });
  text('NET SPEED = SUM, THEN DIFFERENCE', cw / 2, chh * .82, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THE FIELD, DISTORTED', fs(3), fs(4.5), { size: 3, a });
}
function sAtom(P) {
  const a = ramp(P, at('atom', 0), at('atom', .3)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  dot(cw * .5, chh * .5, fs(2.2), GLOW, a);
  for (let i = 0; i < 3; i++) {
    ctx.globalAlpha = a * .8; ctx.strokeStyle = i % 2 ? AMBER : GLOW; ctx.lineWidth = 1.8; ctx.beginPath();
    ctx.ellipse(cw * .5, chh * .5, fs(8), fs(3.2), i * 1.05, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  }
  text('THE “GRAVITATIONAL ATOM”', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: PALE, a });
  text('DECADES BEFORE STRINGS AND GRAVITONS', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: GREY, a });
}

scrollStory(P => {
  sPatent(P); sHeadline(P); sEnquirer(P); sInherent(P); sSandwich(P); sWalking(P);
  sPendulum(P); sEngine(P); sSidereal(P); sHercules(P); sAtom(P);
  paperTop(.6);
});
