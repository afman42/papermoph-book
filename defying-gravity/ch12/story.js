/* story.js — Defying Gravity, Chapter 10 "Impossible, And Not To Be Considered": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function clockFace(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function sunDisc(x, y, r, a, dim) {
  dot(x, y, r, AMBER, a * (dim ? .35 : .95));
  ring(x, y, r * 1.25, AMBER, 2, a * (dim ? .25 : .6));
}
function stars(a, seed, n) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) dot(r() * cw, r() * chh * .7, fs(.35), PALE, a * (.3 + .6 * r()));
}
function capacitor(x, y, w, h, a, glow) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d';
  ctx.fillRect(x - w / 2, y - h / 2, w * .18, h); ctx.fillRect(x + w * .32, y - h / 2, w * .18, h);
  ctx.globalAlpha = 1;
  dot(x - w * .41, y, fs(.9), RED, a); dot(x + w * .41, y, fs(.9), GLOW, a);
  if (glow > 0) {
    ctx.globalAlpha = a * glow; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(x - w * .3, y - h * .3); ctx.lineTo(x + w * .3, y - h * .1);
    ctx.moveTo(x - w * .3, y + h * .1); ctx.lineTo(x + w * .3, y + h * .3); ctx.stroke(); ctx.globalAlpha = 1;
  }
}
function tube(x, y, s, a, tilt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  ctx.globalAlpha = a; ctx.strokeStyle = '#cfe8f2'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(0, 0, s * 1.6, s, 0, 0, 7); ctx.stroke();
  ctx.fillStyle = RED; ctx.fillRect(-s * 1.3, -s * .3, s * .5, s * .6);
  ctx.fillStyle = GLOW; ctx.fillRect(s * .9, -s * .12, s * .35, s * .24);
  ctx.globalAlpha = 1; ctx.restore();
}
function ship(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.beginPath();
  ctx.moveTo(x - s * 2, y); ctx.lineTo(x + s * 2, y); ctx.lineTo(x + s * 1.4, y + s * .7); ctx.lineTo(x - s * 1.4, y + s * .7); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .5, y - s * .8, s, s * .8); ctx.globalAlpha = 1;
}
function orbit(x, y, rx, ry, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, -.3, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
}

function sMillikan(P) {
  const a = win(P, at('millikan', 0), at('millikan', .25), at('nobel', 0), at('nobel', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .5, chh * .84, fs(4.6), '#e8e2d0', a);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(0, chh * .88, cw, chh * .12); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) dot(cw * (.22 + i * .14), chh * .24, fs(.7), AMBER, a * ramp(P, at('millikan', .15 + i * .1), at('millikan', .3 + i * .1)));
  text('ROBERT ANDREWS MILLIKAN', cw / 2, chh * .34, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  chip('THE MOST FAMOUS MAN AT CALTECH', fs(3), fs(4.5), { size: 3, a });
}
function sNobel(P) {
  const a = win(P, at('nobel', 0), at('nobel', .25), at('greek', 0), at('greek', .25)); if (a <= 0) return;
  bg('#141a26', DEEP);
  const shine = ramp(P, at('nobel', .2), at('nobel', .8));
  dot(cw * .5, chh * .44, fs(5.4), AMBER, a * (.7 + .3 * shine));
  ring(cw * .5, chh * .44, fs(6.6), AMBER, 2.5, a);
  text('NOBEL', cw * .5, chh * .46, { size: 3.2, align: 'center', fill: DEEP, a });
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .6); ctx.lineTo(cw * .4, chh * .8); ctx.moveTo(cw * .56, chh * .6); ctx.lineTo(cw * .6, chh * .8); ctx.stroke(); ctx.globalAlpha = 1;
  text('FOR THE ELECTRON CHARGE — AND EINSTEIN’S EFFECT', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('NOBEL PRIZE, 1923', fs(3), fs(4.5), { size: 3, a });
}
function sGreek(P) {
  const a = win(P, at('greek', 0), at('greek', .25), at('ether', 0), at('ether', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .34, chh * .28, cw * .32, chh * .42); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; for (let j = 0; j < 6; j++) ctx.fillRect(cw * .375, chh * (.34 + j * .055), cw * .25, chh * .02); ctx.globalAlpha = 1;
  text('ELEMENTS OF PHYSICS', cw / 2, chh * .79, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('MASTERED IN ONE SUMMER, 1889', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('ANYONE WHO CAN DO GREEK…', fs(3), fs(4.5), { size: 3, a });
}
function sEther(P) {
  const a = win(P, at('ether', 0), at('ether', .25), at('textbooks', 0), at('textbooks', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP); stars(a, 21, 30);
  const sweep = ramp(P, at('ether', .15), at('ether', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .12, chh * .5); ctx.lineTo(cw * (.12 + .76 * sweep), chh * .5); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .5; ctx.strokeStyle = GREY; ctx.lineWidth = 1.5; ctx.setLineDash([4, 6]); ctx.beginPath();
  ctx.moveTo(cw * .12, chh * .62); ctx.lineTo(cw * .88, chh * .62); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('THE ETHER: NOT FOUND', cw / 2, chh * .3, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('MICHELSON AND MORLEY, 1887', cw / 2, chh * .76, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THE FAMOUS FAILED EXPERIMENT', fs(3), fs(4.5), { size: 3, a });
}
function sTextbooks(P) {
  const a = win(P, at('textbooks', 0), at('textbooks', .25), at('oildrop', 0), at('oildrop', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  for (let i = 0; i < 4; i++) { const t = ramp(P, at('textbooks', .15 + i * .15), at('textbooks', .32 + i * .15)); if (t <= 0) continue; ctx.globalAlpha = a * t; ctx.fillStyle = ['#39424d', '#2c3a44', '#4a5058', '#22303c'][i]; ctx.fillRect(cw * (.3 + i * .015), chh * (.78 - i * .11), cw * .4, chh * .1); ctx.globalAlpha = 1; }
  clockFace(cw * .78, chh * .3, fs(3.4), ramp(P, at('textbooks', .2), at('textbooks', .9)) * 4, GREY, a);
  text('NOTHING OF OUTSTANDING IMPORTANCE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('HIS OWN VERDICT, 1906', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: GREY, a });
  chip('TEN YEARS OF TEXTBOOKS', fs(3), fs(4.5), { size: 3, a });
}
function sOildrop(P) {
  const a = win(P, at('oildrop', 0), at('oildrop', .25), at('photon', 0), at('photon', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .24, chh * .3, cw * .52, chh * .035); ctx.fillRect(cw * .24, chh * .62, cw * .52, chh * .035); ctx.globalAlpha = 1;
  text('+', cw * .8, chh * .33, { size: 3.4, align: 'center', fill: RED, a });
  text('−', cw * .8, chh * .66, { size: 3.4, align: 'center', fill: GLOW, a });
  for (let i = 0; i < 6; i++) { const t = ramp(P, at('oildrop', .2 + i * .08), at('oildrop', .4 + i * .08)); if (t <= 0) continue; const y = chh * (.62 - .14 * t); dot(cw * (.32 + i * .07), y, fs(.9), AMBER, a * t); }
  text('DROPLETS HELD AGAINST GRAVITY', cw / 2, chh * .78, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE OIL-DROP EXPERIMENTS', fs(3), fs(4.5), { size: 3, a });
}
function sPhoton(P) {
  const a = win(P, at('photon', 0), at('photon', .25), at('doubt', 0), at('doubt', .25)); if (a <= 0) return;
  bg('#121420', DEEP);
  const beam = ramp(P, at('photon', .2), at('photon', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .1, chh * .3); ctx.lineTo(cw * (.1 + .42 * beam), chh * .48); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .52, chh * .4, cw * .16, chh * .2); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) dot(cw * (.74 + i * .045), chh * (.44 + (i % 2) * .08), fs(.8), GLOW, a * ramp(P, at('photon', .45 + i * .08), at('photon', .6 + i * .08)));
  text('HE SET OUT TO DISPROVE EINSTEIN', cw / 2, chh * .74, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('HIS APPARATUS CONFIRMED HIM', cw / 2, chh * .83, { size: 2.9, align: 'center', fill: GLOW, a });
  chip('THE MACHINE SHOP IN VACUO', fs(3), fs(4.5), { size: 3, a });
}
function sDoubt(P) {
  const a = win(P, at('doubt', 0), at('doubt', .25), at('caltech', 0), at('caltech', .25)); if (a <= 0) return;
  bg('#101826', DEEP);
  dot(cw * .38, chh * .44, fs(4.4), AMBER, a * .85);
  text('?', cw * .62, chh * .5, { size: 6, align: 'center', fill: GREY, a });
  figure(cw * .5, chh * .88, fs(2.6), '#e8e2d0', a);
  text('1916: NO SATISFACTORY FOUNDATION', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('1950: CONCEDED, AT LAST', cw / 2, chh * .74, { size: 2.8, align: 'center', fill: GREY, a });
  chip('A NOBEL HE HALF BELIEVED', fs(3), fs(4.5), { size: 3, a });
}
function sCaltech(P) {
  const a = win(P, at('caltech', 0), at('caltech', .25), at('invite', 0), at('invite', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .2, chh * .34, cw * .6, chh * .5); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.beginPath(); ctx.moveTo(cw * .16, chh * .34); ctx.lineTo(cw * .5, chh * .2); ctx.lineTo(cw * .84, chh * .34); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) dot(cw * (.3 + i * .13), chh * .55, fs(1.1), AMBER, a * ramp(P, at('caltech', .2 + i * .12), at('caltech', .35 + i * .12)));
  text('NORMAN BRIDGE LABORATORY, 1921', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: GREY, a });
  chip('DIRECTOR OF THE BRIDGE LAB', fs(3), fs(4.5), { size: 3, a });
}
function sInvite(P) {
  const a = win(P, at('invite', 0), at('invite', .25), at('office', 0), at('office', .25)); if (a <= 0) return;
  bg('#141a20', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .38, chh * .22, cw * .24, chh * .62); ctx.globalAlpha = 1;
  dot(cw * .57, chh * .55, fs(.7), AMBER, a);
  figure(cw * .5, chh * .72, fs(2.4), '#e8e2d0', a * .8);
  clockFace(cw * .2, chh * .3, fs(2.8), ramp(P, at('invite', .2), at('invite', .9)) * 3, GREY, a);
  text('THE APPOINTED HOUR PASSED', cw / 2, chh * .92, { size: 2.9, align: 'center', fill: GREY, a });
  chip('NOBODY CAME', fs(3), fs(4.5), { size: 3, a });
}
function sOffice(P) {
  const a = win(P, at('office', 0), at('office', .25), at('verdict', 0), at('verdict', .25)); if (a <= 0) return;
  bg('#121a24', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .24, chh * .62, cw * .52, chh * .05); ctx.globalAlpha = 1;
  figure(cw * .34, chh * .9, fs(2.6), '#e8e2d0', a);
  figure(cw * .66, chh * .62, fs(2.6), GREY, a);
  const talk = ramp(P, at('office', .2), at('office', .6));
  ctx.globalAlpha = a * talk; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .42, chh * .3, cw * .2, chh * .1); ctx.globalAlpha = 1;
  text('GRAVITY…', cw * .52, chh * .37, { size: 2.7, align: 'center', fill: '#cfe8f2', a: a * talk });
  chip('THE OFFICE VISIT', fs(3), fs(4.5), { size: 3, a });
}
function sVerdict(P) {
  const a = ramp(P, at('verdict', 0), at('verdict', .3)); if (a <= 0) return;
  bg('#160f14', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .34, chh * .3); ctx.lineTo(cw * .66, chh * .58); ctx.moveTo(cw * .66, chh * .3); ctx.lineTo(cw * .34, chh * .58); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .9, fs(2.4), '#e8e2d0', a);
  text('NOT TO BE CONSIDERED', cw / 2, chh * .72, { size: 3.2, align: 'center', fill: RED, a });
  text('FINISH YOUR EDUCATION FIRST', cw / 2, chh * .81, { size: 2.7, align: 'center', fill: GREY, a });
  chip('UTTERLY IMPOSSIBLE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sMillikan(P); sNobel(P); sGreek(P); sEther(P); sTextbooks(P); sOildrop(P); sPhoton(P); sDoubt(P); sCaltech(P); sInvite(P); sOffice(P); sVerdict(P);
  paperTop(.6);
});
