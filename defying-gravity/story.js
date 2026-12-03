/* story.js — Defying Gravity, Preface "Down the Rabbit Hole": one scene per step, drawn from P alone. */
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
function saucer(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GREY;
  ctx.beginPath(); ctx.ellipse(x, y, s * 2.2, s * .55, 0, 0, 7); ctx.fill();
  ctx.fillStyle = GLOW; ctx.beginPath(); ctx.ellipse(x, y - s * .45, s * .9, s * .5, 0, Math.PI, 0); ctx.fill();
  ctx.globalAlpha = 1;
}
function star(x, y, r, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r;
    const px = x + Math.cos(ang) * rr, py = y + Math.sin(ang) * rr;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function envelope(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.strokeStyle = GREY; ctx.lineWidth = 1.5; ctx.beginPath();
  ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x, y + h * .1); ctx.lineTo(x + w / 2, y - h / 2); ctx.stroke();
  ctx.globalAlpha = 1;
}

function sRabbit(P) {
  const a = win(P, at('rabbit', 0), at('rabbit', .2), at('ghost', 0), at('ghost', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const fall = ramp(P, at('rabbit', .2), at('rabbit', .85));
  ring(cw * .5, chh * .3, fs(5), GLOW, 3, a);
  dot(cw * .5, chh * .3, fs(4.2), DEEP, a);
  figure(cw * .5, chh * (.3 + .45 * fall), fs(2.2), PALE, a * (1 - fall * .4));
  text('DOWN WENT ALICE', cw / 2, chh * .82, { size: 3, align: 'center', fill: PALE, a });
  chip('DOWN THE RABBIT HOLE', fs(3), fs(4.5), { size: 3, a });
}
function sGhost(P) {
  const a = win(P, at('ghost', 0), at('ghost', .25), at('veil', 0), at('veil', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const dissolve = ramp(P, at('ghost', .3), at('ghost', .9));
  figure(cw * .5, chh * .75, fs(4), PALE, a * (1 - dissolve * .75));
  for (let i = 0; i < 8; i++) {
    const t = ramp(P, at('ghost', .4 + i * .05), at('ghost', .6 + i * .05)); if (t <= 0) continue;
    dot(cw * (.35 + (i % 4) * .1), chh * (.3 + Math.floor(i / 4) * .15), fs(1), GREY, a * t * .5);
  }
  text('T. TOWNSEND BROWN', cw / 2, chh * .2, { size: 3.4, align: 'center', fill: PALE, a });
  text('A GHOST · A MYTH', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: GREY, a });
  chip('BEYOND THE FACTS, MIST', fs(3), fs(4.5), { size: 3, a });
}
function sVeil(P) {
  const a = win(P, at('veil', 0), at('veil', .25), at('email', 0), at('email', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  saucer(cw * .32, chh * .42, fs(2.4), a * .8);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.5;
  ctx.strokeRect(cw * .58, chh * .3, cw * .26, chh * .12); ctx.globalAlpha = 1;
  text('CLASSIFIED', cw * .71, chh * .375, { size: 3, align: 'center', fill: RED, a });
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .2, chh * .62, cw * .16, chh * .1); ctx.globalAlpha = 1;
  text('LOST NOTEBOOKS', cw * .28, chh * .79, { size: 2.4, align: 'center', fill: GREY, a });
  ctx.globalAlpha = a * .35; ctx.fillStyle = PALE; ctx.fillRect(0, chh * .55, cw, chh * .12); ctx.globalAlpha = 1;
  chip('BEHIND THE VEIL', fs(3), fs(4.5), { size: 3, a });
}
function sEmail(P) {
  const a = win(P, at('email', 0), at('email', .25), at('desert', 0), at('desert', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const arrive = ramp(P, at('email', .2), at('email', .7));
  envelope(cw * (.2 + .3 * arrive), chh * .42, fs(9), fs(6), a);
  text('JULY 9, 2002', cw / 2, chh * .68, { size: 3.2, align: 'center', fill: AMBER, a });
  text('UNSIGNED', cw / 2, chh * .77, { size: 2.8, align: 'center', fill: GREY, a });
  chip('A CURIOUS EMAIL', fs(3), fs(4.5), { size: 3, a });
}
function sDesert(P) {
  const a = win(P, at('desert', 0), at('desert', .25), at('website', 0), at('website', .25)); if (a <= 0) return;
  bg('#0d1426', DEEP);
  for (let i = 0; i < 10; i++) star(cw * (.08 + i * .09), chh * (.12 + (i % 3) * .07), fs(.5), a * .8);
  const drift = ramp(P, at('desert', .2), at('desert', .85));
  saucer(cw * (.25 + .45 * drift), chh * .38, fs(2), a);
  dot(cw * (.25 + .45 * drift), chh * .38, fs(5), GLOW, a * .15);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(0, chh * .8, cw, chh * .2); ctx.globalAlpha = 1;
  text('125 MILES SW OF LAS VEGAS', cw / 2, chh * .68, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('A BLUISH HAZE', fs(3), fs(4.5), { size: 3, a });
}
function sWebsite(P) {
  const a = win(P, at('website', 0), at('website', .25), at('bolland', 0), at('bolland', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .18, chh * .22, cw * .64, chh * .5); ctx.globalAlpha = 1;
  text('GRAVITY FIELDS?', cw / 2, chh * .36, { size: 3, align: 'center', fill: GLOW, a });
  text('DISC-SHAPED DEVICES', cw / 2, chh * .47, { size: 2.8, align: 'center', fill: PALE, a });
  text('PHILADELPHIA EXPERIMENT', cw / 2, chh * .58, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('THE WEBSITE', fs(3), fs(4.5), { size: 3, a });
}
function sBolland(P) {
  const a = win(P, at('bolland', 0), at('bolland', .25), at('linda', 0), at('linda', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .32, chh * .78, fs(3), PALE, a);
  figure(cw * .68, chh * .78, fs(3), GLOW, a);
  const hand = ramp(P, at('bolland', .3), at('bolland', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * (.38 + .2 * hand), chh * .58, cw * .14, chh * .09); ctx.globalAlpha = 1;
  text('ANDREW BOLLAND', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('THE FAMILY PAPERS', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: GREY, a });
  chip('EVERYTHING THAT WAS LEFT', fs(3), fs(4.5), { size: 3, a });
}
function sLinda(P) {
  const a = win(P, at('linda', 0), at('linda', .25), at('goose', 0), at('goose', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .5, chh * .78, fs(3.4), PALE, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .34, chh * .62, cw * .32, chh * .06); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .55, fs(1.2), GLOW, a);
  text('LINDA BROWN', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: PALE, a });
  text('PRIMARY RESEARCH ASSISTANT', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('PROVIDENCE HAD SPOKEN', fs(3), fs(4.5), { size: 3, a });
}
function sGoose(P) {
  const a = win(P, at('goose', 0), at('goose', .25), at('pills', 0), at('pills', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  dot(cw * .5, chh * .45, fs(3), AMBER, a);
  figure(cw * .3, chh * .8, fs(2.6), GREY, a);
  figure(cw * .7, chh * .8, fs(2.6), GREY, a);
  text('TESLA · FARNSWORTH', cw / 2, chh * .22, { size: 2.8, align: 'center', fill: GREY, a });
  text('ANOTHER GOLDEN GOOSE?', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('NOT THIS TIME', fs(3), fs(4.5), { size: 3, a });
}
function sPills(P) {
  const a = win(P, at('pills', 0), at('pills', .25), at('parallel', 0), at('parallel', .25)); if (a <= 0) return;
  bg(DEEP, DEEP);
  const pick = ramp(P, at('pills', .35), at('pills', .8));
  dot(cw * .36, chh * .45, fs(2.2 + pick), RED, a);
  dot(cw * .64, chh * .45, fs(2.2), BLUE, a * (1 - pick * .6));
  text('RED PILL', cw * .36, chh * .62, { size: 2.8, align: 'center', fill: RED, a });
  text('BLUE PILL', cw * .64, chh * .62, { size: 2.8, align: 'center', fill: GREY, a });
  text('HOW DEEP DOES IT GO?', cw / 2, chh * .8, { size: 3, align: 'center', fill: PALE, a });
  chip('THE CHOICE', fs(3), fs(4.5), { size: 3, a });
}
function sParallel(P) {
  const a = win(P, at('parallel', 0), at('parallel', .25), at('page', 0), at('page', .25)); if (a <= 0) return;
  bg('#0d1426', DEEP);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('parallel', .2 + i * .08), at('parallel', .45 + i * .08)); if (t <= 0) continue;
    ctx.globalAlpha = a * t * .7; ctx.strokeStyle = GLOW; ctx.lineWidth = 1.5; ctx.beginPath();
    ctx.moveTo(cw * .15, chh * (.25 + i * .1)); ctx.quadraticCurveTo(cw * .5, chh * (.15 + i * .12), cw * .85, chh * (.25 + i * .1)); ctx.stroke(); ctx.globalAlpha = 1;
  }
  ctx.globalAlpha = a * .3; ctx.fillStyle = PALE; ctx.fillRect(0, chh * .68, cw, chh * .1); ctx.globalAlpha = 1;
  text('THE PARALLEL UNIVERSE', cw / 2, chh * .88, { size: 3, align: 'center', fill: GLOW, a });
  chip('INVISIBLE THREADS', fs(3), fs(4.5), { size: 3, a });
}
function sPage(P) {
  const a = ramp(P, at('page', 0), at('page', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const open = ramp(P, at('page', .2), at('page', .7));
  ctx.globalAlpha = a; ctx.fillStyle = PALE;
  ctx.fillRect(cw * .3, chh * .3, cw * .4 * (.4 + .6 * open), chh * .42); ctx.globalAlpha = 1;
  text('TURN THE PAGE', cw / 2, chh * .84, { size: 3.4, align: 'center', fill: AMBER, a });
  chip('BEGIN', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sRabbit(P); sGhost(P); sVeil(P); sEmail(P); sDesert(P); sWebsite(P);
  sBolland(P); sLinda(P); sGoose(P); sPills(P); sParallel(P); sPage(P);
  paperTop(.6);
});
