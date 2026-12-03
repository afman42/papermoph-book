/* story.js — Defying Gravity, Chapter 3 "A Bitter Pill": one scene per step, drawn from P alone. */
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
function letter(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.strokeStyle = GREY; ctx.lineWidth = 1.5;
  for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2 + 4, y - h / 2 + i * h / 4); ctx.lineTo(x + w / 2 - 4, y - h / 2 + i * h / 4); ctx.stroke(); }
  ctx.globalAlpha = 1;
}
function fanBox(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 4; ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.strokeStyle = GREY; ctx.lineWidth = 2;
  for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2 + i * h / 6); ctx.lineTo(x + w / 2, y - h / 2 + i * h / 6); ctx.stroke(); }
  ctx.globalAlpha = 1;
}

function sLetters(P) {
  const a = win(P, at('letters', 0), at('letters', .2), at('recluse', 0), at('recluse', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const stack = ramp(P, at('letters', .2), at('letters', .85));
  for (let i = 0; i < 3; i++) letter(cw * .5, chh * (.55 - i * .06 * stack), fs(9 - i), fs(6), a);
  text('LATE FALL 2002', cw / 2, chh * .22, { size: 3, align: 'center', fill: AMBER, a });
  text('A BINDER FULL OF LETTERS', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: PALE, a });
  chip('CORRESPONDENCE BEGINS', fs(3), fs(4.5), { size: 3, a });
}
function sRecluse(P) {
  const a = win(P, at('recluse', 0), at('recluse', .25), at('schools', 0), at('schools', .25)); if (a <= 0) return;
  bg(DEEP, DEEP);
  figure(cw * .5, chh * .78, fs(3.4), GREY, a * .7);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.5;
  ctx.strokeRect(cw * .3, chh * .18, cw * .4, chh * .1); ctx.globalAlpha = 1;
  text('PRESUMED DEAD', cw / 2, chh * .25, { size: 3, align: 'center', fill: RED, a });
  text('SHE PREFERRED IT THAT WAY', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE RECLUSE', fs(3), fs(4.5), { size: 3, a });
}
function sSchools(P) {
  const a = win(P, at('schools', 0), at('schools', .25), at('warning', 0), at('warning', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  text('48', cw / 2, chh * .42, { size: 9, align: 'center', fill: AMBER, a });
  const count = ramp(P, at('schools', .25), at('schools', .85));
  for (let i = 0; i < 12; i++) {
    const t = ramp(P, at('schools', .25 + i * .04), at('schools', .4 + i * .04)); if (t <= 0) continue;
    dot(cw * (.14 + i * .065), chh * .72, fs(.7), GLOW, a * t);
  }
  text('DIFFERENT SCHOOLS', cw / 2, chh * .6, { size: 3, align: 'center', fill: PALE, a });
  text('FOUR EVERY YEAR', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREY, a });
  chip('BEFORE GRADUATING', fs(3), fs(4.5), { size: 3, a });
}
function sWarning(P) {
  const a = win(P, at('warning', 0), at('warning', .25), at('fan', 0), at('fan', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  letter(cw * .5, chh * .5, fs(10), fs(7), a);
  text('DIFFICULT · SOMETIMES PAINFUL', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('RESERVATIONS', cw / 2, chh * .84, { size: 3, align: 'center', fill: AMBER, a });
  chip('HER WARNING', fs(3), fs(4.5), { size: 3, a });
}
function sFan(P) {
  const a = win(P, at('fan', 0), at('fan', .25), at('breeze', 0), at('breeze', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  fanBox(cw * .5, chh * .48, fs(10), fs(10), a);
  figure(cw * .3, chh * .84, fs(2.2), PALE, a);
  figure(cw * .5, chh * .84, fs(2.2), GLOW, a);
  figure(cw * .7, chh * .84, fs(2.2), GREY, a);
  text('GLUED TO "THE FAN"', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  chip('ELECTROHYDRODYNAMIC', fs(3), fs(4.5), { size: 3, a });
}
function sBreeze(P) {
  const a = win(P, at('breeze', 0), at('breeze', .25), at('theme', 0), at('theme', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .24, chh * .26, cw * .52, chh * .38); ctx.globalAlpha = 1;
  fanBox(cw * .5, chh * .45, fs(6), fs(6), a);
  text('IONIC BREEZE', cw / 2, chh * .74, { size: 3.2, align: 'center', fill: GLOW, a });
  text('PROFITABLE — BUT NOT FOR THEM', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('LATE-NIGHT TV', fs(3), fs(4.5), { size: 3, a });
}
function sTheme(P) {
  const a = win(P, at('theme', 0), at('theme', .25), at('questions', 0), at('questions', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  dot(cw * .5, chh * .48, fs(3), PALE, a);
  ring(cw * .5, chh * .48, fs(4.5), RED, 3, a);
  text('NONE OF OUR EXPECTATIONS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('WERE REALIZED', cw / 2, chh * .29, { size: 2.9, align: 'center', fill: RED, a });
  text('A 20-YEAR-OLD\'S PERSPECTIVE', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('A BITTER PILL', fs(3), fs(4.5), { size: 3, a });
}
function sQuestions(P) {
  const a = ramp(P, at('questions', 0), at('questions', .3)); if (a <= 0) return;
  bg(DEEP, DEEP);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('questions', .2 + i * .1), at('questions', .45 + i * .1)); if (t <= 0) continue;
    text('?', cw * (.2 + i * .15), chh * (.35 + (i % 2) * .15), { size: 5, align: 'center', fill: AMBER, a: a * t });
  }
  text('MORE QUESTIONS THAN ANSWERS', cw / 2, chh * .78, { size: 3, align: 'center', fill: PALE, a });
  chip('THE DEAD END', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sLetters(P); sRecluse(P); sSchools(P); sWarning(P);
  sFan(P); sBreeze(P); sTheme(P); sQuestions(P);
  paperTop(.6);
});
