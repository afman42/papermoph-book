/* story.js — Defying Gravity, Chapter 54 "Parachutes And Mud": one scene per step, drawn from P alone. */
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
function machine(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * 1.6, y - s * .9, s * 3.2, s * 1.8); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) ring(x + s * (-1 + i), y - s * .35, s * .38, GLOW, 2, a);
  for (let i = 0; i < 4; i++) dot(x + s * (-1.2 + i * .8), y + s * .45, s * .14, AMBER, a);
}
function plane(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2.6, y); ctx.lineTo(x + s * 2.2, y - s * .2); ctx.lineTo(x + s * 2.6, y + s * .1);
  ctx.lineTo(x + s * .6, y + s * .25); ctx.lineTo(x - s * .2, y + s * .9); ctx.lineTo(x - s * .7, y + s * .9);
  ctx.lineTo(x - s * 1.2, y + s * .2); ctx.lineTo(x - s * 2.2, y + s * .35); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .5, y - s * .55, s * 1.6, s * .35); ctx.globalAlpha = 1;
}
function chute(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath();
  ctx.arc(x, y, s * 1.5, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PALE; ctx.lineWidth = 1.5; ctx.beginPath();
  ctx.moveTo(x - s * 1.5, y); ctx.lineTo(x, y + s * 1.7);
  ctx.moveTo(x + s * 1.5, y); ctx.lineTo(x, y + s * 1.7);
  ctx.moveTo(x, y - s * .1); ctx.lineTo(x, y + s * 1.7); ctx.stroke(); ctx.globalAlpha = 1;
  figure(x, y + s * 2.6, s * .55, AMBER, a);
}
function jeep(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.6, y - s * .5, s * 3.2, s * .55);
  ctx.fillRect(x - s * .4, y - s * 1.1, s * 1.2, s * .65);
  ctx.beginPath(); ctx.arc(x - s * 1.1, y + s * .15, s * .42, 0, 7); ctx.arc(x + s * 1.1, y + s * .15, s * .42, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function tree(x, y, s, a, dead) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .6, s * .16, s * .6);
  if (dead) {
    ctx.strokeStyle = '#5a4632'; ctx.lineWidth = Math.max(1.5, s * .07); ctx.beginPath();
    ctx.moveTo(x, y - s * .55); ctx.lineTo(x - s * .45, y - s * 1.05); ctx.moveTo(x, y - s * .6); ctx.lineTo(x + s * .4, y - s * 1.1);
    ctx.moveTo(x, y - s * .62); ctx.lineTo(x + s * .08, y - s * 1.25); ctx.stroke();
  } else {
    ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(x, y - s * 1.1, s * .55, 0, 7); ctx.arc(x - s * .4, y - s * .8, s * .38, 0, 7); ctx.arc(x + s * .4, y - s * .8, s * .38, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function sub(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 2.4, s * .55, 0, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .4, y - s * 1.1, s * .8, s * .6); ctx.globalAlpha = 1;
}

function sTicom(P) {
  const a = win(P, at('ticom', 0), at('ticom', .25), at('threat', 0), at('threat', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 5);
  machine(cw * .5, chh * .46, fs(3.4), a);
  const t = ramp(P, at('ticom', .2), at('ticom', .8));
  ring(cw * .5, chh * .46, fs(4 + 3 * t), GLOW, 2, a * (1 - t) * .7);
  text('CAPTURE A WORKING MODEL, INTACT', cw / 2, chh * .72, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('TICOM — THE FISH', fs(3), fs(4.5), { size: 3, a });
}

function sThreat(P) {
  const a = win(P, at('threat', 0), at('threat', .25), at('caroline', 0), at('caroline', .25)); if (a <= 0) return;
  bg('#1a1418', DEEP);
  machine(cw * .5, chh * .5, fs(2.6), a);
  const t = ramp(P, at('threat', .2), at('threat', .85));
  dot(cw * (.12 + .3 * t), chh * .38, fs(1.4), GLOW, a);
  dot(cw * (.88 - .3 * t), chh * .38, fs(1.4), RED, a);
  text('WEST', cw * .14, chh * .3, { size: 2.8, align: 'center', fill: GLOW, a });
  text('MOSCOW', cw * .86, chh * .3, { size: 2.8, align: 'center', fill: RED, a });
  text('A MENACE MORE FORMIDABLE THAN ANY YET KNOWN', cw / 2, chh * .76, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('GET THERE FIRST', fs(3), fs(4.5), { size: 3, a });
}

function sCaroline(P) {
  const a = win(P, at('caroline', 0), at('caroline', .25), at('halifax', 0), at('halifax', .25)); if (a <= 0) return;
  bg('#121e2a', DEEP);
  ctx.globalAlpha = a * .7; ctx.fillStyle = '#2c3a44';
  ctx.beginPath(); ctx.ellipse(cw * .55, chh * .5, cw * .3, chh * .26, -.2, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  const t = ramp(P, at('caroline', .2), at('caroline', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .1, chh * .8); ctx.quadraticCurveTo(cw * .35, chh * .5, cw * (.1 + .45 * t), chh * (.8 - .3 * t)); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  dot(cw * .55, chh * .5, fs(1.2), AMBER, a);
  text('WITHOUT POLITICAL APPROVAL', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A LAUNDRY LIST OF THEIR OWN', fs(3), fs(4.5), { size: 3, a });
}

function sHalifax(P) {
  const a = win(P, at('halifax', 0), at('halifax', .25), at('jump', 0), at('jump', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 7);
  dot(cw * .82, chh * .16, fs(2.6), PALE, a * .8);
  const t = ramp(P, at('halifax', .15), at('halifax', .9));
  plane(cw * (.2 + .55 * t), chh * .4, fs(3.6), GREY, a);
  for (let i = 0; i < 5; i++) tree(cw * (.08 + i * .2), chh * .92, fs(4.5), a, false);
  text('THE MORNING AFTER FDR DIED', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HALIFAX NA337', fs(3), fs(4.5), { size: 3, a });
}

function sJump(P) {
  const a = win(P, at('jump', 0), at('jump', .25), at('foo', 0), at('foo', .25)); if (a <= 0) return;
  bg('#0d1626', DEEP); stars(a, 11);
  plane(cw * .5, chh * .16, fs(3), GREY, a);
  const t = ramp(P, at('jump', .2), at('jump', .85));
  chute(cw * .5, chh * (.24 + .4 * t), fs(3.2), a);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(0, chh * .86, cw, chh * .14); ctx.globalAlpha = 1;
  text('BARELY HIGH ENOUGH TO OPEN', cw / 2, chh * .8, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('600 FEET, UNDER THE RADAR', fs(3), fs(4.5), { size: 3, a });
}

function sFoo(P) {
  const a = win(P, at('foo', 0), at('foo', .25), at('landing', 0), at('landing', .25)); if (a <= 0) return;
  bg('#101826', DEEP); stars(a, 13);
  plane(cw * .5, chh * .58, fs(3), GREY, a);
  const t = ramp(P, at('foo', .15), at('foo', .9));
  for (let i = 0; i < 3; i++) {
    const x = cw * (.3 + i * .2) + Math.sin(t * 6.28 + i * 2) * fs(1.2);
    const y = chh * .3 + Math.cos(t * 6.28 + i * 2) * fs(.9);
    dot(x, y, fs(1.6), AMBER, a * .95);
    ring(x, y, fs(2.4), AMBER, 2, a * .5);
  }
  text('BALLS OF LIGHT, UNDER INTELLIGENT CONTROL', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('FOO-FIGHTERS', fs(3), fs(4.5), { size: 3, a });
}

function sLanding(P) {
  const a = win(P, at('landing', 0), at('landing', .25), at('escort', 0), at('escort', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  tree(cw * .1, chh * .9, fs(6), a, false); tree(cw * .9, chh * .9, fs(6), a, false);
  tree(cw * .24, chh * .94, fs(5), a, false); tree(cw * .76, chh * .94, fs(5), a, false);
  const t = ramp(P, at('landing', .15), at('landing', .8));
  chute(cw * .5, chh * (.22 + .42 * t), fs(3), a);
  figure(cw * .68, chh * .9, fs(2.2), GLOW, a);
  text('WITHIN A FEW FEET OF THE MARK', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('FIRST-TIME JUMPER', fs(3), fs(4.5), { size: 3, a });
}

function sEscort(P) {
  const a = win(P, at('escort', 0), at('escort', .25), at('orders', 0), at('orders', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  sub(cw * .5, chh * .62, fs(3), GREY, a);
  const t = ramp(P, at('escort', .2), at('escort', .8));
  ring(cw * .5, chh * .62, fs(4 + 4 * t), GLOW, 2, a * (1 - t) * .6);
  figure(cw * .5, chh * .34, fs(2.6), GLOW, a);
  text('JUST CALL ME O’RILEY', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HE HAD BLOWN UP A TRAIN', fs(3), fs(4.5), { size: 3, a });
}

function sOrders(P) {
  const a = win(P, at('orders', 0), at('orders', .25), at('inn', 0), at('inn', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a3230'; ctx.fillRect(0, chh * .78, cw, chh * .22); ctx.globalAlpha = 1;
  const t = ramp(P, at('orders', .15), at('orders', .9));
  jeep(cw * (.18 + .5 * t), chh * .74, fs(3), GREY, a);
  tree(cw * .85, chh * .8, fs(5), a, true);
  text('NOT TO LET HIM OUT OF MY SIGHT', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('STRAIGHT INTO THE RUINS', fs(3), fs(4.5), { size: 3, a });
}

function sInn(P) {
  const a = win(P, at('inn', 0), at('inn', .25), at('werewolf', 0), at('werewolf', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .3, chh * .34, cw * .4, chh * .4);
  ctx.fillStyle = '#39424d'; ctx.beginPath(); ctx.moveTo(cw * .26, chh * .34); ctx.lineTo(cw * .5, chh * .2); ctx.lineTo(cw * .74, chh * .34); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  dot(cw * .42, chh * .5, fs(.9), AMBER, a); dot(cw * .58, chh * .5, fs(.9), AMBER, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a3230'; ctx.beginPath(); ctx.ellipse(cw * .5, chh * .88, cw * .12, chh * .035, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  text('A FLYING DRUMHEAD COURT-MARTIAL', cw / 2, chh * .12, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('NO CROSS FOR DESERTERS', fs(3), fs(4.5), { size: 3, a });
}

function sWerewolf(P) {
  const a = win(P, at('werewolf', 0), at('werewolf', .25), at('fruit', 0), at('fruit', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a3230'; ctx.fillRect(0, chh * .8, cw, chh * .2); ctx.globalAlpha = 1;
  jeep(cw * .3, chh * .76, fs(2.8), GREY, a);
  const t = ramp(P, at('werewolf', .2), at('werewolf', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .55, chh * .5); ctx.lineTo(cw * (.55 + .35 * t), chh * .5); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .78, chh * .86, fs(2), RED, a);
  figure(cw * .88, chh * .86, fs(2), RED, a);
  text('DECAPITATION WIRES ACROSS THE ROADS', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('WEREWOLF PATROLS', fs(3), fs(4.5), { size: 3, a });
}

function sFruit(P) {
  const a = win(P, at('fruit', 0), at('fruit', .25), at('pink', 0), at('pink', .25)); if (a <= 0) return;
  bg('#1a1416', DEEP);
  for (let i = 0; i < 3; i++) {
    const x = cw * (.22 + i * .28);
    tree(x, chh * .82, fs(5.5), a, true);
    ctx.globalAlpha = a * .85; ctx.fillStyle = PALE; ctx.fillRect(x - fs(1.1), chh * .38, fs(2.2), fs(2.6)); ctx.globalAlpha = 1;
  }
  jeep(cw * .5, chh * .9, fs(2.4), GREY, a);
  text('“…AND THIS IS THE FRUIT…”', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('WHITE SHEETS EVERYWHERE', fs(3), fs(4.5), { size: 3, a });
}

function sPink(P) {
  const a = ramp(P, at('pink', 0), at('pink', .3)); if (a <= 0) return;
  bg('#14161c', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a3230'; ctx.fillRect(0, chh * .74, cw, chh * .26); ctx.globalAlpha = 1;
  const t = ramp(P, at('pink', .15), at('pink', .8));
  dot(cw * .5, chh * .82, fs(1.4), PINK, a);
  figure(cw * (.38 + .06 * t), chh * .96, fs(2.6), GLOW, a);
  figure(cw * .64, chh * .96, fs(2.6), AMBER, a);
  text('JOIN ME FOR THE REST OF YOUR LIFE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('“YES SIR…”', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sTicom(P); sThreat(P); sCaroline(P); sHalifax(P); sJump(P); sFoo(P); sLanding(P);
  sEscort(P); sOrders(P); sInn(P); sWerewolf(P); sFruit(P); sPink(P);
  paperTop(.6);
});
