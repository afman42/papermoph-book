/* story.js — Defying Gravity, Chapter 42 "Your First Lesson": one scene per step, drawn from P alone. */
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
function suitcase(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#7a5a3a'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.strokeStyle = '#4a3622'; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.beginPath(); ctx.moveTo(x - w * .2, y - h / 2); ctx.lineTo(x - w * .2, y - h * .75); ctx.lineTo(x + w * .2, y - h * .75); ctx.lineTo(x + w * .2, y - h / 2); ctx.stroke();
  ctx.globalAlpha = 1;
}
function paper(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.globalAlpha = 1;
}
function sub(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GREY;
  ctx.beginPath(); ctx.ellipse(x, y, s * 1.8, s * .55, 0, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .3, y - s * .85, s * .6, s * .4);
  ctx.globalAlpha = 1;
  dot(x - s * .8, y, s * .18, GLOW, a); dot(x, y, s * .18, GLOW, a); dot(x + s * .8, y, s * .18, GLOW, a);
}
function ship(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d';
  ctx.beginPath(); ctx.moveTo(x - s * 2.4, y); ctx.lineTo(x + s * 2.4, y); ctx.lineTo(x + s * 1.9, y + s * .6); ctx.lineTo(x - s * 1.9, y + s * .6); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .6, y - s * .8, s * 1.3, s * .8);
  ctx.fillRect(x + s * .9, y - s * .5, s * .6, s * .5);
  ctx.globalAlpha = 1;
}
function waves(a, t) {
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.beginPath();
  ctx.moveTo(0, chh * .74);
  for (let i = 0; i <= 10; i++) ctx.lineTo(cw * i / 10, chh * .74 + Math.sin(i * 1.7 + t * 3) * chh * .025);
  ctx.lineTo(cw, chh); ctx.lineTo(0, chh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sPacked(P) {
  const a = win(P, at('packed', 0), at('packed', .2), at('boston', 0), at('boston', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  suitcase(cw * .5, chh * .6, fs(7), fs(4.5), a);
  figure(cw * .32, chh * .8, fs(3), PALE, a);
  text('SUMMER 1965', cw / 2, chh * .24, { size: 3, align: 'center', fill: AMBER, a });
  text('NEVER, EVER WENT BACK', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: PALE, a });
  chip('THE OLD LIFE, PACKED UP', fs(3), fs(4.5), { size: 3, a });
}
function sBoston(P) {
  const a = win(P, at('boston', 0), at('boston', .25), at('oriley', 0), at('oriley', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(cw * .34, chh * .3, cw * .32, chh * .44); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .44, fs(1.1), AMBER, a);
  figure(cw * .5, chh * .88, fs(2.8), PALE, a);
  text('BOSTON', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: PALE, a });
  text('THE ONLY STUDENT', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: GREY, a });
  chip('NOT THE FARM', fs(3), fs(4.5), { size: 3, a });
}
function sOriley(P) {
  const a = win(P, at('oriley', 0), at('oriley', .25), at('bathtub', 0), at('bathtub', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .42, chh * .8, fs(3.6), PALE, a);
  figure(cw * .62, chh * .8, fs(2.4), RED, a);
  text('MR. O\'RILEY', cw / 2, chh * .24, { size: 3.4, align: 'center', fill: RED, a });
  text('FIRST NAME UNKNOWN', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: GREY, a });
  chip('FULL ATTENTION', fs(3), fs(4.5), { size: 3, a });
}
function sBathtub(P) {
  const a = win(P, at('bathtub', 0), at('bathtub', .25), at('tirpitz', 0), at('tirpitz', .25)); if (a <= 0) return;
  bg('#0d1626', DEEP);
  waves(a, ramp(P, at('bathtub', .2), at('bathtub', .9)));
  sub(cw * .5, chh * .58, fs(3), a);
  text('A SUBMERGED BATHTUB', cw / 2, chh * .26, { size: 3, align: 'center', fill: GLOW, a });
  text('DO YOU SWIM WELL?', cw / 2, chh * .36, { size: 2.8, align: 'center', fill: PALE, a });
  chip('MIDGET SUBMARINES', fs(3), fs(4.5), { size: 3, a });
}
function sTirpitz(P) {
  const a = win(P, at('tirpitz', 0), at('tirpitz', .25), at('passage', 0), at('passage', .25)); if (a <= 0) return;
  bg('#161a28', DEEP);
  waves(a, ramp(P, at('tirpitz', .2), at('tirpitz', .9)));
  ship(cw * .5, chh * .58, fs(5), a);
  text('TIRPITZ', cw / 2, chh * .24, { size: 3.6, align: 'center', fill: RED, a });
  text('"THE BEAST" · 50,000 TONS', cw / 2, chh * .34, { size: 2.7, align: 'center', fill: GREY, a });
  chip('CHURCHILL\'S TOP TARGET', fs(3), fs(4.5), { size: 3, a });
}
function sPassage(P) {
  const a = win(P, at('passage', 0), at('passage', .25), at('charges', 0), at('charges', .25)); if (a <= 0) return;
  bg('#0d1626', DEEP);
  waves(a, ramp(P, at('passage', .2), at('passage', .9)));
  const tow = ramp(P, at('passage', .25), at('passage', .85));
  sub(cw * (.2 + .5 * tow), chh * .52, fs(2.2), a);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.beginPath();
  ctx.moveTo(cw * .12, chh * .52); ctx.lineTo(cw * (.2 + .5 * tow) - fs(4), chh * .52); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('1,500 MILES TOWED', cw / 2, chh * .26, { size: 3, align: 'center', fill: PALE, a });
  text('AIR EVERY 6 HOURS', cw / 2, chh * .36, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('THE PASSAGE CREWS', fs(3), fs(4.5), { size: 3, a });
}
function sCharges(P) {
  const a = win(P, at('charges', 0), at('charges', .25), at('dossier', 0), at('dossier', .25)); if (a <= 0) return;
  bg('#1c1418', DEEP);
  waves(a, ramp(P, at('charges', .2), at('charges', .9)));
  const lift = ramp(P, at('charges', .4), at('charges', .6));
  ship(cw * .5, chh * (.58 - .05 * lift), fs(4.6), a);
  dot(cw * .5, chh * .7, fs(2 + 2 * lift), AMBER, a * lift);
  text('LIFTED SIX FEET', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: AMBER, a });
  text('OUT SIX MONTHS', cw / 2, chh * .34, { size: 2.8, align: 'center', fill: PALE, a });
  chip('THE CHARGES DETONATE', fs(3), fs(4.5), { size: 3, a });
}
function sDossier(P) {
  const a = win(P, at('dossier', 0), at('dossier', .25), at('questions', 0), at('questions', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  paper(cw * .5, chh * .48, cw * .42, chh * .4, a);
  text('THAT\'S YOU', cw / 2, chh * .38, { size: 3.2, align: 'center', fill: DEEP, a });
  text('GET TO KNOW YOURSELF', cw / 2, chh * .48, { size: 2.6, align: 'center', fill: RED, a });
  figure(cw * .5, chh * .86, fs(2.6), PALE, a);
  chip('THE THICK FILE', fs(3), fs(4.5), { size: 3, a });
}
function sQuestions(P) {
  const a = win(P, at('questions', 0), at('questions', .25), at('gun', 0), at('gun', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  figure(cw * .38, chh * .8, fs(3.2), PALE, a);
  figure(cw * .64, chh * .8, fs(2.4), RED, a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('questions', .25 + i * .15), at('questions', .4 + i * .15)); if (t <= 0) continue;
    text('?', cw * (.4 + i * .1), chh * .34, { size: 3.6, align: 'center', fill: AMBER, a: a * t });
  }
  text('THEY KNEW EVERYTHING', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: GREY, a });
  chip('WITHOUT FLINCHING', fs(3), fs(4.5), { size: 3, a });
}
function sGun(P) {
  const a = win(P, at('gun', 0), at('gun', .25), at('knife', 0), at('knife', .25)); if (a <= 0) return;
  bg('#1c1418', DEEP);
  figure(cw * .5, chh * .8, fs(3.6), PALE, a);
  dot(cw * .62, chh * .42, fs(1), RED, a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .66, chh * .42); ctx.lineTo(cw * .56, chh * .44); ctx.stroke(); ctx.globalAlpha = 1;
  text('WOULD YOU KILL HIM?', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: PALE, a });
  text('"I GUESS SO…"', cw / 2, chh * .9, { size: 3, align: 'center', fill: AMBER, a });
  chip('THE SMILE', fs(3), fs(4.5), { size: 3, a });
}
function sKnife(P) {
  const a = win(P, at('knife', 0), at('knife', .25), at('lesson', 0), at('lesson', .25)); if (a <= 0) return;
  bg('#161a28', DEEP);
  const fall = ramp(P, at('knife', .2), at('knife', .45));
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * (.3 + .3 * fall)); ctx.lineTo(cw * .56, chh * (.38 + .3 * fall)); ctx.stroke();
  ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 5; ctx.beginPath();
  ctx.moveTo(cw * .56, chh * (.38 + .3 * fall)); ctx.lineTo(cw * .6, chh * (.42 + .3 * fall)); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .36, chh * .82, fs(3), PALE, a);
  figure(cw * .68, chh * .82, fs(2.4), RED, a);
  text('PICK IT UP!', cw / 2, chh * .2, { size: 3.4, align: 'center', fill: RED, a });
  chip('THE KNIFE ON THE CARPET', fs(3), fs(4.5), { size: 3, a });
}
function sLesson(P) {
  const a = ramp(P, at('lesson', 0), at('lesson', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .42, chh * .82, fs(2.8), PALE, a);
  figure(cw * .6, chh * .82, fs(2.2), RED, a);
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(cw * .46, chh * .62, cw * .1, chh * .04); ctx.globalAlpha = 1;
  text('NEVER UNDERESTIMATE', cw / 2, chh * .28, { size: 3.2, align: 'center', fill: AMBER, a });
  text('YOUR OPPONENT', cw / 2, chh * .38, { size: 3.2, align: 'center', fill: PALE, a });
  chip('YOUR FIRST LESSON', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPacked(P); sBoston(P); sOriley(P); sBathtub(P); sTirpitz(P); sPassage(P);
  sCharges(P); sDossier(P); sQuestions(P); sGun(P); sKnife(P); sLesson(P);
  paperTop(.6);
});
