/* story.js — Defying Gravity, Chapter 30 "The Caroline": one scene per step, drawn from P alone. */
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
function ship(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2.2, y); ctx.lineTo(x + s * 2.2, y); ctx.lineTo(x + s * 1.5, y + s * .7); ctx.lineTo(x - s * 1.5, y + s * .7); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .7, y - s * .8, s * 1.4, s * .8);
  ctx.fillRect(x - s * .08, y - s * 1.7, s * .16, s * .9); ctx.globalAlpha = 1;
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function gramophone(x, y, s, a, crank) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * 1.4, y - s * .5, s * 2.8, s * .5);
  ctx.fillStyle = '#22262c'; ctx.beginPath(); ctx.ellipse(x, y - s * .55, s * 1.1, s * .22, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = AMBER; ctx.lineWidth = Math.max(2, s * .12); ctx.beginPath();
  ctx.moveTo(x + s * .8, y - s * .6); ctx.quadraticCurveTo(x + s * 1.6, y - s * 1.8, x + s * 2.1, y - s * 2.4); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x + s * 2.2, y - s * 2.6, s * .55, s * .3, -.5, 0, 7); ctx.stroke();
  if (crank) {
    const ang = crank * 6.28;
    ctx.strokeStyle = PALE; ctx.beginPath();
    ctx.moveTo(x + s * 1.5, y - s * .3); ctx.lineTo(x + s * 1.5 + Math.cos(ang) * s * .8, y - s * .3 + Math.sin(ang) * s * .8); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function sDocks(P) {
  const a = win(P, at('docks', 0), at('docks', .25), at('expedition', 0), at('expedition', .25)); if (a <= 0) return;
  bg('#16202e', DEEP);
  ship(cw * .2, chh * .56, fs(3), GREY, a * .7); ship(cw * .84, chh * .56, fs(3), GREY, a * .7);
  const glow = ramp(P, at('docks', .3), at('docks', .7));
  ship(cw * .5, chh * .6, fs(4.4), '#e8e8e2', a * (.5 + .5 * glow));
  ctx.globalAlpha = a * .7; ctx.fillStyle = '#1c2f42'; ctx.fillRect(0, chh * .7, cw, chh * .3); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .88, fs(2.4), AMBER, a);
  text('CAROLINE', cw * .5, chh * .3, { size: 3.6, align: 'center', fill: '#e8e2d0', a });
  chip('BROOKLYN NAVY YARD · JANUARY 1933', fs(3), fs(4.5), { size: 3, a });
}
function sExpedition(P) {
  const a = win(P, at('expedition', 0), at('expedition', .25), at('yacht', 0), at('yacht', .25)); if (a <= 0) return;
  bg('#122636', '#0a1622');
  ship(cw * .5, chh * .34, fs(3.4), '#e8e8e2', a);
  const drop = ramp(P, at('expedition', .2), at('expedition', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .38); ctx.lineTo(cw * .5, chh * (.38 + .42 * drop)); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(cw * .47, chh * (.38 + .42 * drop), cw * .06, chh * .05); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .8; ctx.fillStyle = '#16303f'; ctx.fillRect(0, chh * .86, cw, chh * .14); ctx.globalAlpha = 1;
  text('THE PUERTO RICAN DEEP', cw * .5, chh * .94, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('JOHNSON–SMITHSONIAN EXPEDITION', fs(3), fs(4.5), { size: 3, a });
}
function sYacht(P) {
  const a = win(P, at('yacht', 0), at('yacht', .25), at('johnson', 0), at('johnson', .25)); if (a <= 0) return;
  bg('#14202c', DEEP);
  ship(cw * .5, chh * .62, fs(5.4), '#e8e8e2', a);
  const winch = ramp(P, at('yacht', .3), at('yacht', .75));
  ring(cw * .66, chh * .55, fs(2), AMBER, 3, a * winch);
  ctx.globalAlpha = a * winch; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .66, chh * .55); ctx.lineTo(cw * .66, chh * .9); ctx.stroke(); ctx.globalAlpha = 1;
  text('279 FEET · 2,400 TONS', cw * .5, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('6,500 FEET OF WIRE', cw * .66, chh * .44, { size: 2.6, align: 'center', fill: AMBER, a: a * winch });
  chip('NO CRAMPED SUBMARINE', fs(3), fs(4.5), { size: 3, a });
}
function sJohnson(P) {
  const a = win(P, at('johnson', 0), at('johnson', .25), at('gramophone', 0), at('gramophone', .25)); if (a <= 0) return;
  bg('#181c26', DEEP);
  figure(cw * .5, chh * .82, fs(4.4), '#e8e2d0', a);
  gramophone(cw * .24, chh * .66, fs(2.4), a, 0);
  ship(cw * .78, chh * .6, fs(2.4), '#e8e8e2', a);
  text('ELDRIDGE REEVES JOHNSON', cw * .5, chh * .16, { size: 3.2, align: 'center', fill: AMBER, a });
  text('THE FIRST GREAT MEDIA MOGUL', cw * .5, chh * .26, { size: 2.7, align: 'center', fill: GREY, a });
  chip('A GIANT TIME FORGOT', fs(3), fs(4.5), { size: 3, a });
}
function sGramophone(P) {
  const a = win(P, at('gramophone', 0), at('gramophone', .25), at('motor', 0), at('motor', .25)); if (a <= 0) return;
  bg('#141a2c', DEEP);
  const crank = ramp(P, at('gramophone', .15), at('gramophone', .9));
  gramophone(cw * .42, chh * .72, fs(4), a, crank);
  text('150 TURNS A MINUTE', cw * .5, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('BY HAND, WITHOUT A JOLT', cw * .5, chh * .3, { size: 2.7, align: 'center', fill: GREY, a });
  chip('BERLINER’S GRAMOPHONE', fs(3), fs(4.5), { size: 3, a });
}
function sMotor(P) {
  const a = win(P, at('motor', 0), at('motor', .25), at('victor', 0), at('victor', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const spin = ramp(P, at('motor', .15), at('motor', .95)) * 6.28;
  ring(cw * .5, chh * .44, fs(6), GLOW, 3, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  for (let i = 0; i < 3; i++) {
    const ang = spin + i * 2.09;
    ctx.moveTo(cw * .5, chh * .44); ctx.lineTo(cw * .5 + Math.cos(ang) * fs(5.4), chh * .44 + Math.sin(ang) * fs(5.4));
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('A SPRING MOTOR', cw * .5, chh * .72, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('UNIFORM SPEED, A WHOLE RECORD', cw * .5, chh * .82, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('THE CRANK, REPLACED', fs(3), fs(4.5), { size: 3, a });
}
function sVictor(P) {
  const a = win(P, at('victor', 0), at('victor', .25), at('caruso', 0), at('caruso', .25)); if (a <= 0) return;
  bg('#181c26', DEEP);
  gramophone(cw * .62, chh * .66, fs(3), a, 0);
  // Nipper the dog
  const dx = cw * .34, dy = chh * .7;
  ctx.globalAlpha = a; ctx.fillStyle = PALE;
  ctx.beginPath(); ctx.ellipse(dx, dy, fs(2.6), fs(1.5), 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(dx + fs(2.2), dy - fs(1.4), fs(1.2), 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(dx + fs(1.5), dy - fs(2.3)); ctx.lineTo(dx + fs(1.9), dy - fs(3.2)); ctx.lineTo(dx + fs(2.4), dy - fs(2.4)); ctx.fill(); ctx.globalAlpha = 1;
  text('“HIS MASTER’S VOICE”', cw * .5, chh * .18, { size: 3, align: 'center', fill: AMBER, a });
  text('VICTROLA · 1906', cw * .5, chh * .28, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('VICTOR TALKING MACHINES · 1901', fs(3), fs(4.5), { size: 3, a });
}
function sCaruso(P) {
  const a = win(P, at('caruso', 0), at('caruso', .25), at('sale', 0), at('sale', .25)); if (a <= 0) return;
  bg('#141a2c', DEEP);
  figure(cw * .5, chh * .8, fs(4), '#e8e2d0', a);
  const notes = ramp(P, at('caruso', .2), at('caruso', .85));
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('caruso', .25 + i * .1), at('caruso', .4 + i * .1)); if (t <= 0) continue;
    dot(cw * (.3 + i * .1), chh * (.34 - .06 * notes * (i % 2)), fs(.6), AMBER, a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(cw * (.3 + i * .1) + fs(.5), chh * (.34 - .06 * notes * (i % 2))); ctx.lineTo(cw * (.3 + i * .1) + fs(.5), chh * (.26 - .06 * notes * (i % 2))); ctx.stroke(); ctx.globalAlpha = 1;
  }
  text('ENRICO CARUSO', cw * .5, chh * .16, { size: 3.2, align: 'center', fill: AMBER, a });
  text('AND THE ROYALTY WAS INVENTED', cw * .5, chh * .26, { size: 2.6, align: 'center', fill: GREY, a });
  chip('RECORDS BY THE MILLIONS', fs(3), fs(4.5), { size: 3, a });
}
function sSale(P) {
  const a = win(P, at('sale', 0), at('sale', .25), at('alice', 0), at('alice', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  doc(cw * .36, chh * .3, cw * .28, chh * .34, a);
  const sign = ramp(P, at('sale', .35), at('sale', .75));
  ctx.globalAlpha = a * sign; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .42, chh * .56); ctx.quadraticCurveTo(cw * .5, chh * .5, cw * .58, chh * .57); ctx.stroke(); ctx.globalAlpha = 1;
  text('VICTOR → RCA', cw * .5, chh * .18, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('JANUARY 1927 · ~$25 MILLION', cw * .5, chh * .74, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('SOLD, AS RADIO ROSE', fs(3), fs(4.5), { size: 3, a });
}
function sAlice(P) {
  const a = win(P, at('alice', 0), at('alice', .25), at('philanthropy', 0), at('philanthropy', .25)); if (a <= 0) return;
  bg('#181c26', DEEP);
  // cabinet
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .34, chh * .34, cw * .32, chh * .42); ctx.globalAlpha = 1;
  const open = ramp(P, at('alice', .3), at('alice', .7));
  doc(cw * .4, chh * .42, cw * .2, chh * .26, a * (.3 + .7 * open));
  text('ALICE’S ADVENTURES', cw * .5, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('UNDERGROUND — THE ORIGINAL', cw * .5, chh * .29, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('KEPT ABOARD, IN STEEL AND MAHOGANY', fs(3), fs(4.5), { size: 3, a });
}
function sPhilanthropy(P) {
  const a = win(P, at('philanthropy', 0), at('philanthropy', .25), at('departure', 0), at('departure', .25)); if (a <= 0) return;
  bg('#12202c', DEEP);
  ship(cw * .5, chh * .66, fs(3.6), '#e8e8e2', a);
  const give = ramp(P, at('philanthropy', .3), at('philanthropy', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 2.5; ctx.setLineDash([6, 5]); ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .3); ctx.quadraticCurveTo(cw * .35, chh * .45, cw * (.2 + .3 * give), chh * (.3 + .3 * give)); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('$800,000 TO PENN · 1929', cw * .5, chh * .16, { size: 2.9, align: 'center', fill: GREEN, a });
  text('THE YACHT TO THE SMITHSONIAN · 1932', cw * .5, chh * .26, { size: 2.6, align: 'center', fill: '#e8e2d0', a });
  chip('A GENEROUS RETIREMENT', fs(3), fs(4.5), { size: 3, a });
}
function sDeparture(P) {
  const a = ramp(P, at('departure', 0), at('departure', .3)); if (a <= 0) return;
  bg('#122636', '#0a1622');
  ctx.globalAlpha = a * .8; ctx.fillStyle = '#1c3a4a'; ctx.fillRect(0, chh * .62, cw, chh * .38); ctx.globalAlpha = 1;
  const away = ramp(P, at('departure', .15), at('departure', .85));
  ship(cw * (.24 + .4 * away), chh * .58, fs(3.2), '#e8e8e2', a);
  text('JANUARY 23, 1933 · 9:00 AM', cw * .5, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('THEN, AT NASSAU, A DISTINGUISHED GUEST', cw * .5, chh * .28, { size: 2.6, align: 'center', fill: AMBER, a });
}

scrollStory(P => {
  sDocks(P); sExpedition(P); sYacht(P); sJohnson(P); sGramophone(P); sMotor(P);
  sVictor(P); sCaruso(P); sSale(P); sAlice(P); sPhilanthropy(P); sDeparture(P);
  paperTop(.6);
});
