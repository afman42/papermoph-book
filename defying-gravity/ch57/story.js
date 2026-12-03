/* story.js — Defying Gravity, Chapter 55 "Situation Normal": one scene per step, drawn from P alone. */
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
function jeep(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.6, y - s * .5, s * 3.2, s * .55);
  ctx.fillRect(x - s * .4, y - s * 1.1, s * .65);
  ctx.beginPath(); ctx.arc(x - s * 1.1, y + s * .15, s * .42, 0, 7); ctx.arc(x + s * 1.1, y + s * .15, s * .42, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function farmhouse(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * 1.8, y - s * 1.2, s * 3.6, s * 2.4);
  ctx.fillStyle = '#39424d'; ctx.beginPath(); ctx.moveTo(x - s * 2.1, y - s * 1.2); ctx.lineTo(x, y - s * 2.2); ctx.lineTo(x + s * 2.1, y - s * 1.2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#101820'; ctx.fillRect(x - s * .35, y + s * .2, s * .7, s); ctx.globalAlpha = 1;
  dot(x - s * 1.1, y - s * .3, s * .22, AMBER, a); dot(x + s * 1.1, y - s * .3, s * .22, AMBER, a);
}
function tank(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.8, y - s * .2, s * 3.6, s * .8);
  ctx.fillRect(x - s * .7, y - s * .9, s * 1.4, s * .7);
  ctx.fillRect(x + s * .7, y - s * .75, s * 1.9, s * .18); ctx.globalAlpha = 1;
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function hand(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .9, y, s * 1.8, s * 1.6);
  const lens = [1, 1.25, .35, 1.1];
  for (let i = 0; i < 4; i++) ctx.fillRect(x + s * (-.85 + i * .47), y - s * lens[i], s * .34, s * lens[i]);
  ctx.globalAlpha = 1;
}

function sMud(P) {
  const a = win(P, at('mud', 0), at('mud', .25), at('pickup', 0), at('pickup', .25)); if (a <= 0) return;
  bg('#14161c', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a3230'; ctx.fillRect(0, chh * .74, cw, chh * .26); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .82, fs(1.4), PINK, a);
  figure(cw * .4, chh * .96, fs(2.6), GLOW, a);
  figure(cw * .62, chh * .96, fs(2.6), AMBER, a);
  text('THINGS EVEN NOW I CANNOT SHARE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A TRUE COMPATRIOT', fs(3), fs(4.5), { size: 3, a });
}

function sPickup(P) {
  const a = win(P, at('pickup', 0), at('pickup', .25), at('commander', 0), at('commander', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 5);
  const t = ramp(P, at('pickup', .15), at('pickup', .9));
  ctx.globalAlpha = a; ctx.fillStyle = '#3a3230'; ctx.fillRect(0, chh * .8, cw, chh * .2); ctx.globalAlpha = 1;
  jeep(cw * (.16 + .45 * t), chh * .76, fs(3), GREY, a);
  dot(cw * .82, chh * .68, fs(1.2), AMBER, a);
  text('A HIGH-VOLTAGE EXPERT, PRESSED INTO SS SERVICE', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('THE PICK UP', fs(3), fs(4.5), { size: 3, a });
}

function sCommander(P) {
  const a = win(P, at('commander', 0), at('commander', .25), at('disguise', 0), at('disguise', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  tank(cw * .5, chh * .56, fs(3.4), GREY, a);
  figure(cw * .5, chh * .4, fs(2), AMBER, a);
  const t = ramp(P, at('commander', .2), at('commander', .8));
  dot(cw * .5, chh * .4, fs(1 + 2.4 * t), GLOW, a * .4);
  text('INFLUENCE ON BOTH SIDES OF THE LINES', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('ALSO A CAROLINE OPERATIVE', fs(3), fs(4.5), { size: 3, a });
}

function sDisguise(P) {
  const a = win(P, at('disguise', 0), at('disguise', .25), at('pearshaped', 0), at('pearshaped', .25)); if (a <= 0) return;
  bg('#121e2a', DEEP);
  doc(cw * .18, chh * .3, cw * .26, chh * .34, a);
  figure(cw * .62, chh * .8, fs(3.4), GREY, a);
  const t = ramp(P, at('disguise', .25), at('disguise', .8));
  figure(cw * .62, chh * .8, fs(3.4), GLOW, a * t * .6);
  text('A SIMPLE SOLDIER-IN-DISGUISE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PLUCKED FROM THE HOLDING PEN', fs(3), fs(4.5), { size: 3, a });
}

function sPearshaped(P) {
  const a = win(P, at('pearshaped', 0), at('pearshaped', .25), at('campaigne', 0), at('campaigne', .25)); if (a <= 0) return;
  bg('#101c14', DEEP);
  const r = rng(17);
  for (let i = 0; i < 8; i++) {
    const t = ramp(P, at('pearshaped', .1 + i * .08), at('pearshaped', .25 + i * .08)); if (t <= 0) continue;
    jeep(cw * (.12 + r() * .76), chh * (.4 + r() * .42), fs(1.4 + r()), GREY, a * t);
  }
  text('TECHNOLOGY LIKE COTTON IN A FIELD', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ALL PEAR-SHAPED', fs(3), fs(4.5), { size: 3, a });
}

function sCampaigne(P) {
  const a = win(P, at('campaigne', 0), at('campaigne', .25), at('second', 0), at('second', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  machine(cw * .5, chh * .44, fs(3), a);
  figure(cw * .22, chh * .82, fs(2.4), PALE, a);
  figure(cw * .78, chh * .82, fs(2.4), GLOW, a);
  text('CHECK OUT OUR PAPERS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PART OF TICOM NOW', fs(3), fs(4.5), { size: 3, a });
}

function sSecond(P) {
  const a = win(P, at('second', 0), at('second', .25), at('relieved', 0), at('relieved', .25)); if (a <= 0) return;
  bg('#1a1418', DEEP);
  farmhouse(cw * .5, chh * .5, fs(3.4), a);
  const t = ramp(P, at('second', .2), at('second', .8));
  ring(cw * .5, chh * .5, fs(4 + 3 * t), RED, 2, a * (1 - t) * .7);
  text('A BACKUP UNIT, STILL IN OPERATION', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE SAME FARMHOUSE', fs(3), fs(4.5), { size: 3, a });
}

function sRelieved(P) {
  const a = win(P, at('relieved', 0), at('relieved', .25), at('knock', 0), at('knock', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a3230'; ctx.fillRect(0, chh * .8, cw, chh * .2); ctx.globalAlpha = 1;
  const t = ramp(P, at('relieved', .2), at('relieved', .85));
  jeep(cw * (.3 + .45 * t), chh * .76, fs(3), GREY, a);
  figure(cw * .16, chh * .92, fs(2.4), GLOW, a * (1 - t * .4));
  text('TOO MANY COOKS IN HIS STEW', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('JERKED OFF THE JEEP', fs(3), fs(4.5), { size: 3, a });
}

function sKnock(P) {
  const a = win(P, at('knock', 0), at('knock', .25), at('firefight', 0), at('firefight', .25)); if (a <= 0) return;
  bg('#1c2433', '#0d1218');
  const t = ramp(P, at('knock', .15), at('knock', .8));
  dot(cw * .82, chh * (.7 - .35 * t), fs(2.6), AMBER, a * .9);
  farmhouse(cw * .5, chh * .52, fs(3.6), a);
  figure(cw * .5, chh * .86, fs(2.4), PALE, a);
  text('ALL WAS QUIET AT DAYBREAK', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HE SIMPLY KNOCKED', fs(3), fs(4.5), { size: 3, a });
}

function sFirefight(P) {
  const a = win(P, at('firefight', 0), at('firefight', .25), at('finger', 0), at('finger', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  farmhouse(cw * .5, chh * .5, fs(3.2), a);
  const r = rng(23);
  for (let i = 0; i < 10; i++) {
    const t = ramp(P, at('firefight', .15 + i * .06), at('firefight', .25 + i * .06)); if (t <= 0) continue;
    dot(cw * (.2 + r() * .6), chh * (.3 + r() * .4), fs(.7), AMBER, a * t);
  }
  figure(cw * .5, chh * .86, fs(2.2), RED, a);
  text('HE DREW AND FIRED', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A FUSILLADE OF CHAOS', fs(3), fs(4.5), { size: 3, a });
}

function sFinger(P) {
  const a = win(P, at('finger', 0), at('finger', .25), at('rescue', 0), at('rescue', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  hand(cw * .5, chh * .52, fs(4), PALE, a);
  const t = ramp(P, at('finger', .3), at('finger', .8));
  dot(cw * .5, chh * .3, fs(.9), RED, a * t);
  ctx.globalAlpha = a * t; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .34); ctx.lineTo(cw * .5, chh * (.34 + .08 * t)); ctx.stroke(); ctx.globalAlpha = 1;
  text('RETURNED “PIECE BY PIECE”', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE RUSE THAT SAVED HIM', fs(3), fs(4.5), { size: 3, a });
}

function sRescue(P) {
  const a = win(P, at('rescue', 0), at('rescue', .25), at('normal', 0), at('normal', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .28, chh * .3, cw * .44, chh * .42); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = RED;
  ctx.fillRect(cw * .47, chh * .38, cw * .06, chh * .26); ctx.fillRect(cw * .4, chh * .46, cw * .2, chh * .09); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .88, fs(2.2), PALE, a);
  text('A CLASSIFIED HOSPITAL NEAR FARM HALL', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('TRIAGE IN THE FIELD', fs(3), fs(4.5), { size: 3, a });
}

function sNormal(P) {
  const a = ramp(P, at('normal', 0), at('normal', .3)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 29);
  figure(cw * .5, chh * .8, fs(3), GLOW, a);
  const t = ramp(P, at('normal', .2), at('normal', .85));
  ring(cw * .5, chh * .5, fs(3 + 3 * t), GLOW, 2, a * (1 - t) * .6);
  text('ONE OF THE BIG FAILURES IN MY CAREER', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('SITUATION NORMAL…', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sMud(P); sPickup(P); sCommander(P); sDisguise(P); sPearshaped(P); sCampaigne(P); sSecond(P);
  sRelieved(P); sKnock(P); sFirefight(P); sFinger(P); sRescue(P); sNormal(P);
  paperTop(.6);
});
