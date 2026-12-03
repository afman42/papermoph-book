/* story.js — Defying Gravity, chapter 19 "Anniversaries": one scene per step, drawn from P alone. */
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
function house(x, y, w, h, a, lit) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a4c'; ctx.fillRect(x - w / 2, y - h, w, h);
  ctx.beginPath(); ctx.moveTo(x - w * .58, y - h); ctx.lineTo(x, y - h * 1.35); ctx.lineTo(x + w * .58, y - h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = lit ? AMBER : '#1a2432'; ctx.fillRect(x - w * .3, y - h * .65, w * .2, h * .3); ctx.fillRect(x + w * .1, y - h * .65, w * .2, h * .3);
  ctx.globalAlpha = 1;
}
function guitar(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#8a5a2e';
  ctx.beginPath(); ctx.ellipse(x, y, s, s * .8, -.5, 0, 7); ctx.fill();
  ctx.strokeStyle = '#5a3a1c'; ctx.lineWidth = Math.max(2, s * .18); ctx.beginPath();
  ctx.moveTo(x + s * .6, y - s * .5); ctx.lineTo(x + s * 1.7, y - s * 1.5); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y, s * .3, '#2a1a0c', a);
}

function sEmpty(P) {
  const a = win(P, at('empty', 0), at('empty', .25), at('sem', 0), at('sem', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  house(cw * .5, chh * .82, cw * .5, chh * .42, a, true);
  text('SEPTEMBER 8 · 1964', cw / 2, chh * .16, { size: 3.4, align: 'center', fill: PALE, a });
  text('ONE GIRL, ONE EMPTY HOUSE', cw / 2, chh * .24, { size: 2.8, align: 'center', fill: GREY, a });
  chip('ANNIVERSARY NIGHT', fs(3), fs(4.5), { size: 3, a });
}
function sSem(P) {
  const a = win(P, at('sem', 0), at('sem', .25), at('guitar', 0), at('guitar', .25)); if (a <= 0) return;
  bg('#14202c', DEEP);
  house(cw * .32, chh * .8, cw * .34, chh * .34, a, true);
  const hx = cw * .72, hy = chh * .74;
  ctx.globalAlpha = a; ctx.fillStyle = PALE;
  ctx.beginPath(); ctx.ellipse(hx, hy, fs(3.6), fs(1.8), 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(hx + fs(3.2), hy - fs(1.8), fs(1.1), 0, 7); ctx.fill();
  ctx.fillRect(hx - fs(2.6), hy + fs(1.2), fs(.5), fs(2)); ctx.fillRect(hx + fs(2), hy + fs(1.2), fs(.5), fs(2)); ctx.globalAlpha = 1;
  text('SOUTHERN SEM', cw * .32, chh * .3, { size: 3, align: 'center', fill: AMBER, a });
  text('HORSES, NOT A HUSBAND', hx, chh * .42, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('CHOSEN FOR THE RIDING', fs(3), fs(4.5), { size: 3, a });
}
function sGuitar(P) {
  const a = win(P, at('guitar', 0), at('guitar', .25), at('trunk', 0), at('trunk', .25)); if (a <= 0) return;
  bg('#181820', DEEP);
  const walk = ramp(P, at('guitar', .2), at('guitar', .85));
  guitar(cw * (.38 + .3 * walk), chh * .6, fs(3), a);
  figure(cw * (.3 + .3 * walk), chh * .88, fs(2.6), GREY, a);
  figure(cw * .2, chh * .88, fs(2.6), PALE, a);
  text('“CAN I HAVE MY GUITAR BACK?”', cw / 2, chh * .22, { size: 2.9, align: 'center', fill: PALE, a });
  text('AND A HASTY DEPARTURE', cw / 2, chh * .3, { size: 2.8, align: 'center', fill: GREY, a });
  chip('NOT THE ENDING SHE HOPED FOR', fs(3), fs(4.5), { size: 3, a });
}
function sTrunk(P) {
  const a = win(P, at('trunk', 0), at('trunk', .25), at('bargain', 0), at('bargain', .25)); if (a <= 0) return;
  bg('#141a26', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#4a3620'; ctx.fillRect(cw * .22, chh * .55, cw * .56, chh * .22);
  ctx.fillStyle = '#5a4430'; ctx.fillRect(cw * .22, chh * .38, cw * .56, chh * .06); ctx.globalAlpha = 1;
  const items = ['GOWNS', 'HUNT COAT', 'BREECHES', 'BOOTS'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('trunk', .2 + i * .13), at('trunk', .35 + i * .13)); if (t <= 0) continue;
    text(items[i], cw * (.3 + i * .14), chh * .5, { size: 2.4, align: 'center', fill: AMBER, a: a * t });
  }
  text('PACKED FOR TOMORROW', cw / 2, chh * .88, { size: 3, align: 'center', fill: PALE, a });
  chip('A WEEK OF PREPARING', fs(3), fs(4.5), { size: 3, a });
}
function sBargain(P) {
  const a = win(P, at('bargain', 0), at('bargain', .25), at('goodbye', 0), at('goodbye', .25)); if (a <= 0) return;
  bg('#101a24', DEEP);
  figure(cw * .38, chh * .78, fs(3), PALE, a); figure(cw * .62, chh * .78, fs(3), GLOW, a);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .62); ctx.lineTo(cw * .56, chh * .62); ctx.stroke(); ctx.globalAlpha = 1;
  text('STAY PUT — UNTIL SHE FINISHES SCHOOL', cw / 2, chh * .22, { size: 2.8, align: 'center', fill: PALE, a });
  text('HATTIE & TAFT: A NEW POST, AT DOUBLE PAY', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('THE BARGAIN, KEPT', fs(3), fs(4.5), { size: 3, a });
}
function sGoodbye(P) {
  const a = win(P, at('goodbye', 0), at('goodbye', .25), at('wander', 0), at('wander', .25)); if (a <= 0) return;
  bg('#121822', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a4c'; ctx.fillRect(cw * .12, chh * .6, cw * .5, chh * .12);
  ctx.fillRect(cw * .12, chh * .72, cw * .06, chh * .08); ctx.fillRect(cw * .56, chh * .72, cw * .06, chh * .08); ctx.globalAlpha = 1;
  const give = ramp(P, at('goodbye', .25), at('goodbye', .6));
  ctx.globalAlpha = a * give; ctx.fillStyle = GREEN; ctx.fillRect(cw * .62, chh * .44, cw * .18, chh * .08); ctx.globalAlpha = 1;
  text('$100', cw * .71, chh * .5, { size: 2.8, align: 'center', fill: DEEP, a: a * give });
  figure(cw * .3, chh * .88, fs(2.4), GREY, a); figure(cw * .7, chh * .88, fs(2.4), PALE, a);
  text('“FOR ANYTHING EXTRA”', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  chip('A TRAIN TO WASHINGTON', fs(3), fs(4.5), { size: 3, a });
}
function sWander(P) {
  const a = win(P, at('wander', 0), at('wander', .25), at('fire', 0), at('fire', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  for (let i = 0; i < 4; i++) {
    ctx.globalAlpha = a * .7; ctx.fillStyle = '#223040'; ctx.fillRect(cw * (.1 + i * .2), chh * .3, cw * .16, chh * .34); ctx.globalAlpha = 1;
  }
  const px = cw * (.18 + .6 * ramp(P, at('wander', .15), at('wander', .85)));
  figure(px, chh * .86, fs(2.6), AMBER, a);
  text('A LONG, LAST LOOK', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: PALE, a });
  text('SO AS NOT TO BE HOMESICK LATER', cw / 2, chh * .24, { size: 2.7, align: 'center', fill: GREY, a });
  chip('SAYING GOODBYE TO EVERYTHING', fs(3), fs(4.5), { size: 3, a });
}
function sFire(P) {
  const a = win(P, at('fire', 0), at('fire', .25), at('dance', 0), at('dance', .25)); if (a <= 0) return;
  bg('#1a1410', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a2a1e'; ctx.fillRect(cw * .3, chh * .35, cw * .4, chh * .4); ctx.globalAlpha = 1;
  const fl = .5 + .5 * Math.sin(ramp(P, at('fire', .1), at('fire', .9)) * 12);
  dot(cw * .5, chh * .62, fs(3.4), RED, a * .8); dot(cw * .5, chh * .6, fs(2 + fl), AMBER, a);
  figure(cw * .2, chh * .9, fs(2.4), PALE, a); figure(cw * .8, chh * .9, fs(2.4), GLOW, a);
  guitar(cw * .86, chh * .68, fs(1.8), a);
  text('FIRE, MUSIC — AND SILENCE', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  chip('THEN THE PHONE RANG', fs(3), fs(4.5), { size: 3, a });
}
function sDance(P) {
  const a = win(P, at('dance', 0), at('dance', .25), at('stuck', 0), at('stuck', .25)); if (a <= 0) return;
  bg('#161222', DEEP);
  const sway = Math.sin(ramp(P, at('dance', .15), at('dance', .9)) * 6.28) * fs(.8);
  figure(cw * .46 + sway, chh * .86, fs(3.2), PALE, a);
  figure(cw * .56 + sway, chh * .86, fs(3.2), GLOW, a);
  text('“LET’S DANCE”', cw / 2, chh * .2, { size: 3.4, align: 'center', fill: AMBER, a });
  text('“WHAT YOU FEEL… I FEEL IT TOO”', cw / 2, chh * .28, { size: 2.7, align: 'center', fill: PALE, a });
  chip('NOT REALLY DANCING', fs(3), fs(4.5), { size: 3, a });
}
function sStuck(P) {
  const a = ramp(P, at('stuck', 0), at('stuck', .3)); if (a <= 0) return;
  bg('#1c1826', DEEP);
  figure(cw * .44, chh * .86, fs(3), PALE, a); figure(cw * .56, chh * .86, fs(3), GLOW, a);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .47, chh * .66); ctx.lineTo(cw * .53, chh * .66); ctx.stroke(); ctx.globalAlpha = 1;
  text('“OVER TOMORROW?”', cw / 2, chh * .22, { size: 3, align: 'center', fill: GREY, a });
  text('“YOU’RE KINDA STUCK WITH ME NOW”', cw / 2, chh * .3, { size: 3.2, align: 'center', fill: AMBER, a });
}

scrollStory(P => {
  sEmpty(P); sSem(P); sGuitar(P); sTrunk(P); sBargain(P);
  sGoodbye(P); sWander(P); sFire(P); sDance(P); sStuck(P);
  paperTop(.6);
});
