/* story.js — Defying Gravity, Chapter 47 "Hey Woodward": one scene per step, drawn from P alone. */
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
function laptop(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = GLOW; ctx.fillRect(x + w * .06, y + h * .08, w * .88, h * .8); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(x - w * .08, y + h, w * 1.16, h * .08); ctx.globalAlpha = 1;
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function ship(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2.2, y); ctx.lineTo(x + s * 2.2, y); ctx.lineTo(x + s * 1.5, y + s * .7); ctx.lineTo(x - s * 1.5, y + s * .7); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .7, y - s * .8, s * 1.4, s * .8);
  ctx.fillRect(x - s * .08, y - s * 1.7, s * .16, s * .9); ctx.globalAlpha = 1;
}
function medal(x, y, r, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x - r * .4, y - r * 1.6); ctx.lineTo(x, y); ctx.lineTo(x + r * .4, y - r * 1.6); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y + r * .4, r, AMBER, a);
  ring(x, y + r * .4, r * .55, '#c08a2e', 2, a);
}
function phone(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .5, y - s, s, s * 1.8);
  ctx.fillStyle = DEEP; ctx.fillRect(x - s * .35, y - s * .75, s * .7, s * .9); ctx.globalAlpha = 1;
  dot(x, y + s * .5, s * .12, PALE, a);
}
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 40; i++) dot(r() * cw, r() * chh * .5, fs(.18), PALE, a * .6);
}

function sLaptop(P) {
  const a = win(P, at('laptop', 0), at('laptop', .25), at('questions', 0), at('questions', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 8);
  figure(cw * .32, chh * .82, fs(3), GLOW, a);
  laptop(cw * .52, chh * .42, cw * .3, chh * .22, a);
  const sig = ramp(P, at('laptop', .25), at('laptop', .8));
  ring(cw * .67, chh * .3, fs(2 + sig * 2), GLOW, 2, a * .6 * (1 - sig * .4));
  text('A GHOST WITH A LAPTOP', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('GOVERNMENT-ISSUED ROVING INTERNET', cw / 2, chh * .82, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE GHOST, ONLINE', fs(3), fs(4.5), { size: 3, a });
}
function sQuestions(P) {
  const a = win(P, at('questions', 0), at('questions', .25), at('kinja', 0), at('kinja', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  doc(cw * .3, chh * .26, cw * .4, chh * .44, a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('questions', .2 + i * .18), at('questions', .35 + i * .18)); if (t <= 0) continue;
    text('?', cw * (.38 + i * .12), chh * .2, { size: 5, align: 'center', fill: AMBER, a: a * t });
  }
  text('“DEAR MR. PAPERMAN…”', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('CIA? OSS? THE DISCHARGE?', fs(3), fs(4.5), { size: 3, a });
}
function sKinja(P) {
  const a = win(P, at('kinja', 0), at('kinja', .25), at('answers', 0), at('answers', .25)); if (a <= 0) return;
  bg('#0d2430', DEEP);
  const wave = ramp(P, at('kinja', .2), at('kinja', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = chh * .62 + Math.sin(x * .05 + wave * 3) * fs(.4); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .52, cw * .24, chh * .07, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .42, fs(2.4), AMBER, a * .9);
  text('“YOU GOTTA PLAY BY KINJA RULES”', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('A DIFFERENT BOX OF TOOLS', cw / 2, chh * .8, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('JIMMY BUFFETT, SPIRIT GUIDE', fs(3), fs(4.5), { size: 3, a });
}
function sAnswers(P) {
  const a = win(P, at('answers', 0), at('answers', .25), at('recruited', 0), at('recruited', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  doc(cw * .3, chh * .28, cw * .4, chh * .42, a);
  const draw = ramp(P, at('answers', .3), at('answers', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.setLineDash([6, 5]); ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .2); ctx.lineTo(cw * (.2 + .6 * draw), chh * .2); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('“NO NEED FOR FORMALITIES”', cw / 2, chh * .12, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('“ONLY TIME WILL TELL”', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: GREY, a });
  chip('ANSWERS, IN NO PARTICULAR ORDER', fs(3), fs(4.5), { size: 3, a });
}
function sRecruited(P) {
  const a = win(P, at('recruited', 0), at('recruited', .25), at('awards', 0), at('awards', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP); stars(a, 3);
  ship(cw * .5, chh * .52, fs(3.4), PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = chh * .68 + Math.sin(x * .05) * fs(.4); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('RECRUITED BY FLORENCE DOUGLAS', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('FOR ELDRIDGE JOHNSON', cw / 2, chh * .25, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('VETTED ONBOARD, EARLY 1930S', cw / 2, chh * .82, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE CAROLINE GROUP', fs(3), fs(4.5), { size: 3, a });
}
function sAwards(P) {
  const a = win(P, at('awards', 0), at('awards', .25), at('snailmail', 0), at('snailmail', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('awards', .15 + i * .18), at('awards', .3 + i * .18)); if (t <= 0) continue;
    medal(cw * (.3 + i * .2), chh * .45, fs(3.2), a * t);
  }
  text('“JOCKSTRAP AWARDS”', cw / 2, chh * .16, { size: 3.4, align: 'center', fill: AMBER, a });
  text('MORE AWARDS THAN ANYONE WILL KNOW', cw / 2, chh * .78, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('A NUDIST AT HEART', fs(3), fs(4.5), { size: 3, a });
}
function sSnailmail(P) {
  const a = win(P, at('snailmail', 0), at('snailmail', .25), at('codename', 0), at('codename', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('snailmail', .15 + i * .18), at('snailmail', .3 + i * .18)); if (t <= 0) continue;
    doc(cw * (.14 + i * .24), chh * (.32 - i * .03), cw * .18, chh * .36, a * t);
  }
  text('TWO MONTHS OF SNAIL MAIL', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('“I GUESS IT’S…. MORGAN”', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('READING BETWEEN THE LINES', fs(3), fs(4.5), { size: 3, a });
}
function sCodename(P) {
  const a = win(P, at('codename', 0), at('codename', .25), at('woodward', 0), at('woodward', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .3, chh * .8, fs(3), '#e8b7c8', a);
  figure(cw * .7, chh * .8, fs(3), GLOW, a);
  text('“DESDEMONA”', cw * .3, chh * .3, { size: 3.2, align: 'center', fill: '#e8b7c8', a });
  const ask = ramp(P, at('codename', .3), at('codename', .8));
  text('?', cw * .7, chh * .3, { size: 6, align: 'center', fill: AMBER, a: a * ask });
  text('AND MY CODE NAME?', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: GREY, a });
  chip('CLOAK AND DAGGER', fs(3), fs(4.5), { size: 3, a });
}
function sWoodward(P) {
  const a = win(P, at('woodward', 0), at('woodward', .25), at('floodgates', 0), at('floodgates', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  phone(cw * .5, chh * .5, fs(5.5), GLOW, a);
  const ping = ramp(P, at('woodward', .3), at('woodward', .8));
  ring(cw * .5, chh * .5, fs(7 + ping * 3), GLOW, 2, a * .6 * ping);
  text('“HEY WOODWARD”', cw / 2, chh * .14, { size: 3.8, align: 'center', fill: AMBER, a });
  text('CHEECKWOOD MUSEUM, MAY 2004', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('SUBJECT: HEY WOODWARD', fs(3), fs(4.5), { size: 3, a });
}
function sFloodgates(P) {
  const a = ramp(P, at('floodgates', 0), at('floodgates', .3)); if (a <= 0) return;
  bg(DEEP, '#05070d'); stars(a, 12);
  const open = ramp(P, at('floodgates', .2), at('floodgates', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c';
  ctx.fillRect(cw * (.1 - .08 * open), chh * .3, cw * .3, chh * .5);
  ctx.fillRect(cw * (.6 + .08 * open), chh * .3, cw * .3, chh * .5); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * open; ctx.strokeStyle = GLOW; ctx.lineWidth = 3; ctx.beginPath();
  for (let x = cw * .3; x <= cw * .7; x += 8) { const yy = chh * .55 + Math.sin(x * .08) * fs(.5); x === cw * .3 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('THE FLOODGATES OPENED', cw / 2, chh * .16, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  text('BACK TO 1942', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: AMBER, a });
}

scrollStory(P => {
  sLaptop(P); sQuestions(P); sKinja(P); sAnswers(P); sRecruited(P); sAwards(P);
  sSnailmail(P); sCodename(P); sWoodward(P); sFloodgates(P);
  paperTop(.6);
});
