/* story.js — Defying Gravity, Chapter 65 "Good Morning, Sweetie Peach": one scene per step, drawn from P alone. */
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

function sPeach(P) {
  const a = win(P, at('peach', 0), at('peach', .25), at('coat', 0), at('coat', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  hotel(cw * .5, chh * .5, fs(3), a);
  figure(cw * .5, chh * .88, fs(2.2), PINK, a);
  text('GOOD MORNING, SWEETIE PEACH', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE BIGGEST MISTAKE OF MY LIFE?', fs(3), fs(4.5), { size: 3, a });
}

function sCoat(P) {
  const a = win(P, at('coat', 0), at('coat', .25), at('elevator', 0), at('elevator', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  coat(cw * .5, chh * .46, fs(3.2), a);
  figure(cw * .34, chh * .86, fs(2.2), AMBER, a);
  figure(cw * .66, chh * .86, fs(2.2), PINK, a);
  text('PLEASE COME TO WORK FOR ME', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE WHITE LAB COAT', fs(3), fs(4.5), { size: 3, a });
}

function sElevator(P) {
  const a = win(P, at('elevator', 0), at('elevator', .25), at('joan', 0), at('joan', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .38, chh * .28, cw * .24, chh * .44); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .86, fs(2.2), PALE, a);
  text('WALNUT, NOT THE PINE BOX', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('BANG....BANG!', fs(3), fs(4.5), { size: 3, a });
}

function sJoan(P) {
  const a = win(P, at('joan', 0), at('joan', .25), at('gate', 0), at('gate', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  dot(cw * .5, chh * .36, fs(2.6), AMBER, a);
  car(cw * .5, chh * .76, fs(2.6), RED, a);
  figure(cw * .5, chh * .9, fs(2), PINK, a);
  text('JOAN OF ARC, GLISTENING GOLD', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('AGAINST THE MORNING FLOW', fs(3), fs(4.5), { size: 3, a });
}

function sGate(P) {
  const a = win(P, at('gate', 0), at('gate', .25), at('peacock', 0), at('peacock', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  coat(cw * .5, chh * .44, fs(3), a);
  figure(cw * .5, chh * .86, fs(2.2), PALE, a);
  text('DITTO, DITTO, DITTO', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE BADGE WAS A DOSIMETER', fs(3), fs(4.5), { size: 3, a });
}

function sPeacock(P) {
  const a = win(P, at('peacock', 0), at('peacock', .25), at('speaker', 0), at('speaker', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.strokeRect(cw * .36, chh * .3, cw * .28, chh * .34); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .47, fs(1.6), GLOW, a);
  figure(cw * .5, chh * .88, fs(2.2), AMBER, a);
  text('WE ARE IN VERY BIG TROUBLE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('MR. DECKER’S PEACOCK, CAGED', fs(3), fs(4.5), { size: 3, a });
}

function sSpeaker(P) {
  const a = win(P, at('speaker', 0), at('speaker', .25), at('lunch', 0), at('lunch', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  fan(cw * .5, chh * .46, fs(3.4), ramp(P, at('speaker', .1), at('speaker', .95)), a);
  figure(cw * .5, chh * .88, fs(2), PINK, a);
  text('SOUND TEN FEET IN FRONT OF YOU', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE THEATER-SIZED LOUDSPEAKER', fs(3), fs(4.5), { size: 3, a });
}

function sLunch(P) {
  const a = win(P, at('lunch', 0), at('lunch', .25), at('hiss', 0), at('hiss', .25)); if (a <= 0) return;
  bg('#1c2433', '#0d1218');
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .28, chh * .56, cw * .44, chh * .05); ctx.globalAlpha = 1;
  figure(cw * .4, chh * .88, fs(2.2), AMBER, a);
  figure(cw * .6, chh * .88, fs(2.2), PINK, a);
  text('HE WOULD HALF STARVE WITHOUT HER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE CLUB SANDWICH BREAK', fs(3), fs(4.5), { size: 3, a });
}

function sHiss(P) {
  const a = win(P, at('hiss', 0), at('hiss', .25), at('moyer', 0), at('moyer', .25)); if (a <= 0) return;
  bg('#0f2436', '#08131f');
  fan(cw * .5, chh * .46, fs(3), ramp(P, at('hiss', .1), at('hiss', .95)), a);
  figure(cw * .5, chh * .88, fs(2), PALE, a);
  text('ONE BUG SQUASHED', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE HISS · THE SOUND OF MUSIC', fs(3), fs(4.5), { size: 3, a });
}

function sMoyer(P) {
  const a = win(P, at('moyer', 0), at('moyer', .25), at('honeycomb', 0), at('honeycomb', .25)); if (a <= 0) return;
  bg('#181420', DEEP);
  figure(cw * .38, chh * .82, fs(2.6), AMBER, a);
  figure(cw * .58, chh * .82, fs(2.6), GREY, a);
  figure(cw * .74, chh * .82, fs(2.2), PINK, a);
  text('ENTIRELY DISPENSABLE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('RON MOYER, BEAN-COUNTER', fs(3), fs(4.5), { size: 3, a });
}

function sHoneycomb(P) {
  const a = win(P, at('honeycomb', 0), at('honeycomb', .25), at('drained', 0), at('drained', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  for (let i = 0; i < 6; i++) dot(cw * (.3 + (i % 3) * .2), chh * (.36 + Math.floor(i / 3) * .16), fs(1.4), AMBER, a);
  figure(cw * .5, chh * .88, fs(2.2), PALE, a);
  text('WORTHLESS IN UNDER 48 HOURS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('YOU KNOW, I’VE BEEN THINKING…', fs(3), fs(4.5), { size: 3, a });
}

function sDrained(P) {
  const a = win(P, at('drained', 0), at('drained', .25), at('grown', 0), at('grown', .25)); if (a <= 0) return;
  bg('#101826', DEEP);
  dot(cw * .82, chh * .18, fs(2.6), AMBER, a * .9);
  figure(cw * .42, chh * .86, fs(2.4), AMBER, a);
  figure(cw * .6, chh * .86, fs(2.2), PINK, a);
  text('ALWAYS BEHIND SCHEDULE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('LAST TO LEAVE THE LAB', fs(3), fs(4.5), { size: 3, a });
}

function sGrown(P) {
  const a = ramp(P, at('grown', 0), at('grown', .3)); if (a <= 0) return;
  bg('#12202e', DEEP);
  figure(cw * .42, chh * .84, fs(2.4), PALE, a);
  figure(cw * .6, chh * .84, fs(2.4), PINK, a);
  dot(cw * .5, chh * .24, fs(1.6), AMBER, a);
  text('KNOWING TOO MUCH CAN BE PAINFUL', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('TREATED AS A GROWN WOMAN', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPeach(P); sCoat(P); sElevator(P); sJoan(P); sGate(P); sPeacock(P); sSpeaker(P); sLunch(P); sHiss(P); sMoyer(P); sHoneycomb(P); sDrained(P); sGrown(P);
  paperTop(.6);
});
