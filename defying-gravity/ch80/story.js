/* story.js — Defying Gravity, Chapter 78 "Burning Daylight": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2', ROSE = '#e8a7c3';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function clockFace(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function sunDisc(x, y, r, a, dim) {
  dot(x, y, r, AMBER, a * (dim ? .35 : .95));
  ring(x, y, r * 1.25, AMBER, 2, a * (dim ? .25 : .6));
}
function car(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.9, y - s * .45, s * 3.8, s * .5);
  ctx.fillRect(x - s * .9, y - s * .85, s * 1.5, s * .45);
  ctx.beginPath(); ctx.arc(x - s * 1.3, y + s * .12, s * .4, 0, 7); ctx.arc(x + s * 1.3, y + s * .12, s * .4, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function bike(x, y, s, col, a) {
  ring(x - s * 1.6, y, s * .7, col, 2.5, a); ring(x + s * 1.6, y, s * .7, col, 2.5, a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .22); ctx.beginPath();
  ctx.moveTo(x - s * 1.6, y); ctx.lineTo(x, y - s * .9); ctx.lineTo(x + s * 1.6, y); ctx.moveTo(x, y - s * .9); ctx.lineTo(x + s * 1.1, y - s * 1.5); ctx.stroke(); ctx.globalAlpha = 1;
}
function helmet(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.arc(x, y, s, 3.14, 0); ctx.fill(); ctx.fillRect(x - s, y - s * .08, s * 2, s * .18); ctx.globalAlpha = 1;
}

function sDinner(P) {
  const a = win(P, at('dinner', 0), at('dinner', .25), at('clock', 0), at('clock', .25)); if (a <= 0) return;
  bg('#181420', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.beginPath(); ctx.ellipse(cw * .5, chh * .58, cw * .28, chh * .1, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  figure(cw * .34, chh * .56, fs(2.8), ROSE, a);
  const arrive = ramp(P, at('dinner', .25), at('dinner', .7));
  figure(cw * (.82 - .18 * arrive), chh * .56, fs(3), '#222a36', a * arrive);
  text('BLACK LEVI’S BESIDE HER CHAIR', cw / 2, chh * .26, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('THE CHECK: ALREADY PAID', cw / 2, chh * .82, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('HE TAKES HER FATHER’S SEAT', fs(3), fs(4.5), { size: 3, a });
}
function sClock(P) {
  const a = win(P, at('clock', 0), at('clock', .25), at('walk', 0), at('walk', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  clockFace(cw * .5, chh * .42, fs(6), ramp(P, at('clock', .15), at('clock', .9)) * .92, AMBER, a);
  text('10:00 P.M.', cw / 2, chh * .66, { size: 3.4, align: 'center', fill: AMBER, a });
  text('FOURTEEN HOURS — JUST FOURTEEN HOURS', cw / 2, chh * .78, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('NOON, SHARP', fs(3), fs(4.5), { size: 3, a });
}
function sWalk(P) {
  const a = win(P, at('walk', 0), at('walk', .25), at('apartment', 0), at('apartment', .25)); if (a <= 0) return;
  bg('#121c2a', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(0, chh * .3); ctx.lineTo(cw, chh * .3); ctx.stroke(); ctx.globalAlpha = 1;
  const move = ramp(P, at('walk', .2), at('walk', .85));
  ctx.globalAlpha = a; ctx.fillStyle = '#8a4a3a'; ctx.fillRect(cw * (.15 + .5 * move), chh * .38, cw * .22, chh * .18); ctx.globalAlpha = 1;
  figure(cw * .3, chh * .84, fs(2.6), ROSE, a);
  figure(cw * .42, chh * .84, fs(2.6), GLOW, a);
  text('“OR WE COULD GO BACK TO MY PLACE…”', cw / 2, chh * .7, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('CABLE CAR TO THE WHARF', fs(3), fs(4.5), { size: 3, a });
}
function sApartment(P) {
  const a = win(P, at('apartment', 0), at('apartment', .25), at('books', 0), at('books', .25)); if (a <= 0) return;
  bg('#0d1c26', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .16, chh * .22, cw * .68, chh * .44); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .55; ctx.fillStyle = PALE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .58, cw * .3, chh * .09, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  dot(cw * .72, chh * .34, fs(.8), AMBER, a);
  text('FOG LIKE FLEECE OVER THE BAY', cw / 2, chh * .8, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('A WINDOW OVER THE WHARF', fs(3), fs(4.5), { size: 3, a });
}
function sBooks(P) {
  const a = win(P, at('books', 0), at('books', .25), at('morning', 0), at('morning', .25)); if (a <= 0) return;
  bg('#141420', DEEP);
  const cols = [AMBER, GLOW, RED, GREEN, GREY, ROSE];
  for (let i = 0; i < 12; i++) {
    const t = ramp(P, at('books', .1 + i * .05), at('books', .25 + i * .05)); if (t <= 0) continue;
    ctx.globalAlpha = a * t; ctx.fillStyle = cols[i % cols.length];
    ctx.fillRect(cw * (.14 + i * .06), chh * (.3 + (i % 3) * .12), cw * .04, chh * .1); ctx.globalAlpha = 1;
  }
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .42, chh * .62, cw * .16, chh * .12); ctx.globalAlpha = 1;
  text('BOOKS TO THE CEILING — NO DESK', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('“I TRAIN. MOST OF IT IS MENTAL.”', cw / 2, chh * .86, { size: 3, align: 'center', fill: GLOW, a });
  chip('“MY OFFICE”', fs(3), fs(4.5), { size: 3, a });
}
function sMorning(P) {
  const a = win(P, at('morning', 0), at('morning', .25), at('helmets', 0), at('helmets', .25)); if (a <= 0) return;
  bg('#1c2a33', '#0d1512');
  const rise = ramp(P, at('morning', .15), at('morning', .7));
  sunDisc(cw * .5, chh * (.68 - .3 * rise), fs(5), a, false);
  ctx.globalAlpha = a * .5; ctx.fillStyle = PALE; ctx.fillRect(0, chh * .72, cw, chh * .06); ctx.globalAlpha = 1;
  text('“I HAD A HOME”', cw / 2, chh * .2, { size: 3.4, align: 'center', fill: '#f2e8cf', a });
  text('STEAM, SLEEP, FOG BURNING OFF', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: GREY, a });
  chip('BEFORE DAWN', fs(3), fs(4.5), { size: 3, a });
}
function sHelmets(P) {
  const a = win(P, at('helmets', 0), at('helmets', .25), at('harley', 0), at('harley', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  helmet(cw * .38, chh * .5, fs(4), GREY, a);
  helmet(cw * .62, chh * .5, fs(4), '#3a6ea5', a);
  text('TWO HELMETS IN THE DEN', cw / 2, chh * .26, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('A LITTLE “PERSONAL DANGER”', cw / 2, chh * .74, { size: 3, align: 'center', fill: AMBER, a });
  chip('A HARLEY DOWNSTAIRS', fs(3), fs(4.5), { size: 3, a });
}
function sHarley(P) {
  const a = win(P, at('harley', 0), at('harley', .25), at('wagon', 0), at('wagon', .25)); if (a <= 0) return;
  bg('#16202e', DEEP);
  const ride = ramp(P, at('harley', .15), at('harley', .85));
  bike(cw * (.2 + .55 * ride), chh * .62, fs(4), '#222a36', a);
  figure(cw * (.2 + .55 * ride), chh * .62 - fs(1.2), fs(2.2), GLOW, a);
  sunDisc(cw * .84, chh * .2, fs(3), a, false);
  text('DOWN HAIGHT AT A SNAIL’S PACE', cw / 2, chh * .82, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('BURNING DAYLIGHT', fs(3), fs(4.5), { size: 3, a });
}
function sWagon(P) {
  const a = win(P, at('wagon', 0), at('wagon', .25), at('goodbye', 0), at('goodbye', .25)); if (a <= 0) return;
  bg('#141c26', DEEP);
  car(cw * .42, chh * .6, fs(5), '#e8e8e2', a);
  figure(cw * .72, chh * .78, fs(2.8), ROSE, a);
  figure(cw * .82, chh * .78, fs(2.8), '#222a36', a);
  clockFace(cw * .5, chh * .26, fs(3.4), 0, AMBER, a);
  text('NOON — THE LONGEST MOMENT', cw / 2, chh * .88, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE WHITE STATION WAGON', fs(3), fs(4.5), { size: 3, a });
}
function sGoodbye(P) {
  const a = win(P, at('goodbye', 0), at('goodbye', .25), at('lostsoul', 0), at('lostsoul', .25)); if (a <= 0) return;
  bg('#181420', DEEP);
  const part = ramp(P, at('goodbye', .25), at('goodbye', .85));
  figure(cw * (.42 - .16 * part), chh * .8, fs(3.2), ROSE, a);
  figure(cw * (.58 + .16 * part), chh * .8, fs(3.2), GLOW, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .35); ctx.lineTo(cw * .5, chh * .62); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('“I AM GOING THIS WAY…”', cw / 2, chh * .22, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('“…AND YOU ARE GOING THAT WAY”', cw / 2, chh * .92, { size: 2.9, align: 'center', fill: GREY, a });
  chip('SHE KISSES HIM. THE DOOR CLOSES.', fs(3), fs(4.5), { size: 3, a });
}
function sLostsoul(P) {
  const a = ramp(P, at('lostsoul', 0), at('lostsoul', .3)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .8); ctx.lineTo(cw * .5, chh * .52);
  ctx.moveTo(cw * .5, chh * .52); ctx.lineTo(cw * .3, chh * .3);
  ctx.moveTo(cw * .5, chh * .52); ctx.lineTo(cw * .7, chh * .3); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .3, chh * .3, fs(1), GLOW, a); dot(cw * .7, chh * .3, fs(1), RED, a * .7);
  figure(cw * .5, chh * .92, fs(2.4), '#e8e2d0', a);
  text('TWO ROADS — ONE CHOSEN', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('“I WAS A LOST SOUL AFTER THAT”', cw / 2, chh * .68, { size: 2.9, align: 'center', fill: ROSE, a });
  chip('A TURNING POINT', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sDinner(P); sClock(P); sWalk(P); sApartment(P); sBooks(P); sMorning(P);
  sHelmets(P); sHarley(P); sWagon(P); sGoodbye(P); sLostsoul(P);
  paperTop(.6);
});
