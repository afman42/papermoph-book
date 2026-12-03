/* story.js — Defying Gravity, Chapter 39 "Remember, Dear": one scene per step, drawn from P alone. */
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
function house(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(x - w / 2, y - h * .6, w, h * .6);
  ctx.beginPath(); ctx.moveTo(x - w * .6, y - h * .6); ctx.lineTo(x, y - h); ctx.lineTo(x + w * .6, y - h * .6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = AMBER; ctx.fillRect(x - w * .1, y - h * .42, w * .2, h * .42);
  ctx.globalAlpha = 1;
}
function paper(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.globalAlpha = 1;
}
function detector(x, y, s, a, glow) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(x - s, y - s * .6, s * 2, s * 1.2);
  ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.strokeRect(x - s, y - s * .6, s * 2, s * 1.2); ctx.globalAlpha = 1;
  dot(x, y, s * .28, GLOW, a * (.5 + .5 * glow));
  ring(x, y, s * (1.3 + .3 * glow), GLOW, 2, a * .6);
}
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 26; i++) dot(cw * r(), chh * r() * .8, fs(.35 + r() * .4), PALE, a * (.35 + .5 * r()));
}

function sStatement(P) {
  const a = win(P, at('statement', 0), at('statement', .2), at('depression', 0), at('depression', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .38, chh * .8, fs(3.4), GLOW, a);
  figure(cw * .62, chh * .8, fs(3), PALE, a);
  text('NOT ADVICE', cw / 2, chh * .24, { size: 3, align: 'center', fill: GREY, a });
  text('A STATEMENT OF FACT', cw / 2, chh * .33, { size: 3.2, align: 'center', fill: AMBER, a });
  chip('JOSEPHINE SPEAKS', fs(3), fs(4.5), { size: 3, a });
}
function sDepression(P) {
  const a = win(P, at('depression', 0), at('depression', .25), at('trust', 0), at('trust', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  house(cw * .5, chh * .72, cw * .4, chh * .34, a);
  const drift = ramp(P, at('depression', .3), at('depression', .85));
  figure(cw * (.5 + .28 * drift), chh * .84, fs(2.6), PALE, a);
  text('1933 · NRL ENDS', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('BACK UNDER MOTHER\'S ROOF', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE HARD YEARS', fs(3), fs(4.5), { size: 3, a });
}
function sTrust(P) {
  const a = win(P, at('trust', 0), at('trust', .25), at('remember', 0), at('remember', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .42, chh * .8, fs(3.4), PALE, a);
  figure(cw * .6, chh * .8, fs(3.2), GLOW, a);
  dot(cw * .51, chh * .4, fs(3.2), AMBER, a * .3);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .62); ctx.quadraticCurveTo(cw * .51, chh * .55, cw * .58, chh * .62); ctx.stroke(); ctx.globalAlpha = 1;
  text('A FORCE OF NATURE', cw / 2, chh * .2, { size: 3, align: 'center', fill: AMBER, a });
  text('INCORRUPTIBLY LOYAL', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('WHY THEY LOVED EACH OTHER', fs(3), fs(4.5), { size: 3, a });
}
function sRemember(P) {
  const a = win(P, at('remember', 0), at('remember', .25), at('storm', 0), at('storm', .25)); if (a <= 0) return;
  bg('#1a2038', DEEP);
  figure(cw * .44, chh * .82, fs(3.2), PALE, a);
  figure(cw * .6, chh * .82, fs(3), GLOW, a);
  const t = ramp(P, at('remember', .3), at('remember', .7));
  text('REMEMBER, DEAR', cw / 2, chh * .3, { size: 3.4, align: 'center', fill: AMBER, a: a * t });
  text('YOU WILL ALWAYS HAVE ME', cw / 2, chh * .4, { size: 3, align: 'center', fill: PALE, a: a * t });
  chip('THE PHRASE THAT DEFINED THEM', fs(3), fs(4.5), { size: 3, a });
}
function sStorm(P) {
  const a = win(P, at('storm', 0), at('storm', .25), at('expedition', 0), at('expedition', .25)); if (a <= 0) return;
  bg('#161a28', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3442';
  ctx.beginPath(); ctx.ellipse(cw * .5, chh * .3, cw * .34, chh * .12, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  const bolt = ramp(P, at('storm', .4), at('storm', .55));
  ctx.globalAlpha = a * bolt; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .52, chh * .38); ctx.lineTo(cw * .47, chh * .55); ctx.lineTo(cw * .53, chh * .55); ctx.lineTo(cw * .48, chh * .72); ctx.stroke(); ctx.globalAlpha = 1;
  text('RHINELAND · MARCH 1936', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: RED, a });
  chip('THE GATHERING STORM', fs(3), fs(4.5), { size: 3, a });
}
function sExpedition(P) {
  const a = win(P, at('expedition', 0), at('expedition', .25), at('questionnaire', 0), at('questionnaire', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  paper(cw * .5, chh * .48, cw * .46, chh * .4, a);
  text('SECRET EXPEDITION', cw / 2, chh * .36, { size: 3, align: 'center', fill: DEEP, a });
  text('TO SOUTHERN SEAS', cw / 2, chh * .45, { size: 3, align: 'center', fill: DEEP, a });
  text('1 MARCH 1936', cw / 2, chh * .56, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE COLUMBUS SUNDAY STAR', fs(3), fs(4.5), { size: 3, a });
}
function sQuestionnaire(P) {
  const a = win(P, at('questionnaire', 0), at('questionnaire', .25), at('cover', 0), at('cover', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  paper(cw * .5, chh * .5, cw * .4, chh * .46, a);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('questionnaire', .15 + i * .1), at('questionnaire', .3 + i * .1)); if (t <= 0) continue;
    ctx.globalAlpha = a * t; ctx.fillStyle = '#8a94a0'; ctx.fillRect(cw * .34, chh * (.34 + i * .055), cw * .32, chh * .02); ctx.globalAlpha = 1;
  }
  text('105 QUESTIONS', cw / 2, chh * .82, { size: 3, align: 'center', fill: AMBER, a });
  text('HAVE YOU EVER BEEN HOMESICK?', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: PALE, a });
  chip('SIX PAGES, VERY PERSONAL', fs(3), fs(4.5), { size: 3, a });
}
function sCover(P) {
  const a = win(P, at('cover', 0), at('cover', .25), at('equipment', 0), at('equipment', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(0, chh * .7, cw, chh * .3); ctx.globalAlpha = 1;
  const fade = 1 - ramp(P, at('cover', .3), at('cover', .8));
  ctx.globalAlpha = a * fade; ctx.fillStyle = GREY;
  ctx.beginPath(); ctx.moveTo(cw * .3, chh * .66); ctx.lineTo(cw * .7, chh * .66); ctx.lineTo(cw * .64, chh * .74); ctx.lineTo(cw * .36, chh * .74); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('NO EXPEDITION EVER SAILED', cw / 2, chh * .3, { size: 3, align: 'center', fill: PALE, a });
  text('COVER FOR RECRUITING?', cw / 2, chh * .4, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('THE SHIP THAT NEVER WAS', fs(3), fs(4.5), { size: 3, a });
}
function sEquipment(P) {
  const a = win(P, at('equipment', 0), at('equipment', .25), at('sidereal', 0), at('sidereal', .25)); if (a <= 0) return;
  bg('#121a2a', DEEP);
  const glow = ramp(P, at('equipment', .3), at('equipment', .85));
  detector(cw * .3, chh * .5, fs(2.6), a, glow);
  detector(cw * .7, chh * .5, fs(2.6), a, glow);
  text('NRL', cw * .3, chh * .72, { size: 2.7, align: 'center', fill: GLOW, a });
  text('ZANESVILLE BASEMENT', cw * .7, chh * .72, { size: 2.7, align: 'center', fill: AMBER, a });
  text('$20,000 OF APPARATUS, SPLIT', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  chip('THE EQUIPMENT ODYSSEY', fs(3), fs(4.5), { size: 3, a });
}
function sSidereal(P) {
  const a = win(P, at('sidereal', 0), at('sidereal', .25), at('intelligence', 0), at('intelligence', .25)); if (a <= 0) return;
  bg(DEEP, DEEP);
  stars(a, 41);
  const peak = ramp(P, at('sidereal', .25), at('sidereal', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .1, chh * .75);
  ctx.quadraticCurveTo(cw * .4, chh * .75, cw * .55, chh * (.75 - .4 * peak));
  ctx.quadraticCurveTo(cw * .68, chh * .75, cw * .9, chh * .75); ctx.stroke(); ctx.globalAlpha = 1;
  text('PEAK AT 16h SIDEREAL TIME', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: GLOW, a });
  chip('SIDEREAL RADIATION', fs(3), fs(4.5), { size: 3, a });
}
function sIntelligence(P) {
  const a = win(P, at('intelligence', 0), at('intelligence', .25), at('divorce', 0), at('divorce', .25)); if (a <= 0) return;
  bg('#0d1428', DEEP);
  stars(a, 42);
  const pulse = ramp(P, at('intelligence', .2), at('intelligence', .9));
  dot(cw * .5, chh * .46, fs(2.2), GLOW, a * (.6 + .4 * pulse));
  ring(cw * .5, chh * .46, fs(3.5 + 2 * pulse), GLOW, 2, a * .6);
  ring(cw * .5, chh * .46, fs(5.5 + 3 * pulse), GLOW, 1.5, a * .35);
  detector(cw * .5, chh * .82, fs(2), a, pulse);
  text('SOMETHING MORE THAN ENERGY?', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  chip('A LIFE\'S OBSESSION', fs(3), fs(4.5), { size: 3, a });
}
function sDivorce(P) {
  const a = ramp(P, at('divorce', 0), at('divorce', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  paper(cw * .5, chh * .44, cw * .4, chh * .36, a);
  text('PETITION #29364', cw / 2, chh * .34, { size: 2.8, align: 'center', fill: DEEP, a });
  text('GROSS NEGLECT OF DUTY', cw / 2, chh * .43, { size: 2.5, align: 'center', fill: RED, a });
  text('GRANTED · 3 DEC 1937', cw / 2, chh * .52, { size: 2.6, align: 'center', fill: DEEP, a });
  figure(cw * .28, chh * .84, fs(2.6), GLOW, a);
  figure(cw * .74, chh * .84, fs(2.6), PALE, a);
  text('FROM A DISTANCE', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE DIVORCE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sStatement(P); sDepression(P); sTrust(P); sRemember(P); sStorm(P); sExpedition(P);
  sQuestionnaire(P); sCover(P); sEquipment(P); sSidereal(P); sIntelligence(P); sDivorce(P);
  paperTop(.6);
});
