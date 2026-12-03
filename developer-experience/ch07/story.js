/* story.js — Developer Experience, chapter 6 "Implementing a DX Roadmap": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101820', DEEP = '#0a0f14', BLUE = '#5aa2ff', AMBER = '#e8b34b', GREY = '#8a94a0', GREEN = '#4e9a51', PALE = '#d8d8d2', RED = '#d95f4b';

function dxBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function dxPerson(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function dxBox(x, y, w, h, col, a, fill) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
  ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
}
function dxCode(x, y, rows, col, a, frac) {
  const n = Math.max(1, Math.round(rows * frac));
  ctx.globalAlpha = a; ctx.fillStyle = col;
  for (let i = 0; i < n; i++) ctx.fillRect(x, y + i * fs(1.4), fs(3 + ((i * 7) % 5)), fs(.7));
  ctx.globalAlpha = 1;
}
function dxArrow(x1, y1, x2, y2, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath(); ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - Math.cos(ang - .5) * fs(1.6), y2 - Math.sin(ang - .5) * fs(1.6));
  ctx.lineTo(x2 - Math.cos(ang + .5) * fs(1.6), y2 - Math.sin(ang + .5) * fs(1.6));
  ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1;
}

function sMap(P) {
  const a = win(P, at('map', 0), at('map', .2), at('toothbrush', 0), at('toothbrush', .25)); if (a <= 0) return;
  dxBg('#101a26', DEEP);
  const pts = [[.2, .35], [.42, .25], [.64, .38], [.8, .3], [.55, .55], [.3, .6]];
  const lit = ramp(P, at('map', .2), at('map', .85));
  for (let i = 0; i < pts.length; i++) {
    const t = ramp(P, at('map', .2 + i * .08), at('map', .35 + i * .08)); if (t <= 0) continue;
    dot(cw * pts[i][0], chh * pts[i][1], fs(1.8), BLUE, a * t);
    ring(cw * pts[i][0], chh * pts[i][1], fs(3), BLUE, 1.5, a * t * .6);
  }
  ctx.globalAlpha = a * lit; ctx.strokeStyle = BLUE; ctx.lineWidth = 1.8; ctx.setLineDash([6, 5]); ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .35); ctx.lineTo(cw * .42, chh * .25); ctx.lineTo(cw * .64, chh * .38); ctx.lineTo(cw * .8, chh * .3);
  ctx.lineTo(cw * .55, chh * .55); ctx.lineTo(cw * .3, chh * .6); ctx.closePath(); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('ONE SHARED MAP', cw / 2, chh * .78, { size: 3.4, align: 'center', fill: PALE, a });
  chip('MAP THE PRODUCT FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sToothbrush(P) {
  const a = win(P, at('toothbrush', 0), at('toothbrush', .25), at('pivotal', 0), at('pivotal', .25)); if (a <= 0) return;
  dxBg('#101820', DEEP);
  const spin = ramp(P, at('toothbrush', .15), at('toothbrush', .9));
  ring(cw * .5, chh * .45, fs(8), GREEN, 3, a * .9);
  const ang = spin * Math.PI * 4 - Math.PI / 2;
  dot(cw * .5 + Math.cos(ang) * fs(8), chh * .45 + Math.sin(ang) * fs(8), fs(1.6), GREEN, a);
  text('BUILD · RUN · TEST · DEPLOY', cw / 2, chh * .45, { size: 2.7, align: 'center', fill: PALE, a });
  text('EVERY DAY', cw / 2, chh * .54, { size: 2.6, align: 'center', fill: GREY, a });
  for (let i = 0; i < 5; i++) dot(cw * (.3 + i * .1), chh * .78, fs(.9), AMBER, a * ramp(P, at('toothbrush', .4 + i * .08), at('toothbrush', .55 + i * .08)));
  text('SMALL FRICTION, REPEATED, ADDS UP', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('TOOTHBRUSH JOURNEYS', fs(3), fs(4.5), { size: 3, a });
}
function sPivotal(P) {
  const a = win(P, at('pivotal', 0), at('pivotal', .25), at('journey', 0), at('journey', .25)); if (a <= 0) return;
  dxBg('#16121e', DEEP);
  const open = ramp(P, at('pivotal', .2), at('pivotal', .7));
  ctx.globalAlpha = a; ctx.fillStyle = '#2c2438';
  ctx.fillRect(cw * .34, chh * .25, cw * .1, chh * .5); ctx.fillRect(cw * .56, chh * .25, cw * .1, chh * .5); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * open; ctx.fillStyle = AMBER;
  ctx.fillRect(cw * .44, chh * .25, cw * .12, chh * .5); ctx.globalAlpha = 1;
  dxPerson(cw * (.28 + .24 * open), chh * .82, fs(2.4), PALE, a);
  text('DISCOVER · REGISTER · INSTALL', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('ONCE — BUT DECISIVE', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('PIVOTAL JOURNEYS', fs(3), fs(4.5), { size: 3, a });
}
function sJourney(P) {
  const a = win(P, at('journey', 0), at('journey', .25), at('discover', 0), at('discover', .25)); if (a <= 0) return;
  dxBg('#101a26', DEEP);
  const heads = ['GOAL', 'ROLE', 'CONTEXT'], subs = ['BUILD · LEARN', 'FULL-STACK · A11Y', 'NEW · EXISTING'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('journey', .2 + i * .15), at('journey', .4 + i * .15)); if (t <= 0) continue;
    const x = cw * (.1 + i * .28);
    dxBox(x, chh * .32, cw * .24, chh * .3, BLUE, a * t, '#16242f');
    text(heads[i], x + cw * .12, chh * .45, { size: 3, align: 'center', fill: BLUE, a: a * t });
    text(subs[i], x + cw * .12, chh * .53, { size: 2.2, align: 'center', fill: GREY, a: a * t });
  }
  text('×', cw * .37, chh * .5, { size: 3.5, align: 'center', fill: GREY, a });
  text('×', cw * .65, chh * .5, { size: 3.5, align: 'center', fill: GREY, a });
  text('EVERY COMBINATION = A DIFFERENT JOURNEY', cw / 2, chh * .76, { size: 2.7, align: 'center', fill: PALE, a });
  chip('THE JOURNEY MAP', fs(3), fs(4.5), { size: 3, a });
}
function sDiscover(P) {
  const a = win(P, at('discover', 0), at('discover', .25), at('evaluate', 0), at('evaluate', .25)); if (a <= 0) return;
  dxBg('#101820', DEEP);
  const beam = ramp(P, at('discover', .2), at('discover', .8));
  for (let i = 0; i < 5; i++) {
    const x = cw * (.16 + i * .17), hit = i === 2;
    dxBox(x - fs(3), chh * .5, fs(6), fs(6), hit ? GREEN : GREY, a * (hit ? 1 : .5), hit ? '#1a2b1e' : '#1c242e');
    if (hit) ring(x, chh * .5 + fs(3), fs(5) * beam, GREEN, 2, a * beam);
  }
  ctx.globalAlpha = a * .7; ctx.strokeStyle = GREEN; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .18); ctx.lineTo(cw * .5, chh * .18 + (chh * .5 - chh * .18) * beam); ctx.stroke(); ctx.globalAlpha = 1;
  text('LOOKING FOR SOLUTIONS', cw / 2, chh * .78, { size: 2.9, align: 'center', fill: PALE, a });
  text('FIRST IMPRESSIONS DECIDE', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('1 · DISCOVER', fs(3), fs(4.5), { size: 3, a });
}
function sEvaluate(P) {
  const a = win(P, at('evaluate', 0), at('evaluate', .25), at('learn', 0), at('learn', .25)); if (a <= 0) return;
  dxBg('#101a26', DEEP);
  dxBox(cw * .28, chh * .24, cw * .44, chh * .52, BLUE, a, '#16242f');
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('evaluate', .3 + i * .12), at('evaluate', .45 + i * .12)); if (t <= 0) continue;
    const y = chh * (.34 + i * .1);
    ctx.globalAlpha = a * t; ctx.strokeStyle = i === 3 ? RED : GREEN; ctx.lineWidth = 2.5; ctx.beginPath();
    if (i === 3) { ctx.moveTo(cw * .34, y - fs(.8)); ctx.lineTo(cw * .38, y + fs(.8)); ctx.moveTo(cw * .38, y - fs(.8)); ctx.lineTo(cw * .34, y + fs(.8)); }
    else { ctx.moveTo(cw * .34, y); ctx.lineTo(cw * .36, y + fs(.8)); ctx.lineTo(cw * .4, y - fs(1)); }
    ctx.stroke(); ctx.globalAlpha = 1;
    ctx.globalAlpha = a * t; ctx.fillStyle = GREY; ctx.fillRect(cw * .44, y - fs(.35), cw * .2, fs(.7)); ctx.globalAlpha = 1;
  }
  text('DOES IT FIT MY USE CASE?', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: PALE, a });
  chip('2 · EVALUATE', fs(3), fs(4.5), { size: 3, a });
}
function sLearn(P) {
  const a = win(P, at('learn', 0), at('learn', .25), at('build', 0), at('build', .25)); if (a <= 0) return;
  dxBg('#101820', DEEP);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('learn', .2 + i * .14), at('learn', .4 + i * .14)); if (t <= 0) continue;
    const x = cw * (.14 + i * .19), y = chh * (.68 - i * .1);
    dxBox(x, y, cw * .15, chh * .06, BLUE, a * t, '#16242f');
    dot(x + cw * .075, y - fs(1.6), fs(1.1), BLUE, a * t);
    if (i < 3) dxArrow(x + cw * .15, y, cw * (.14 + (i + 1) * .19), chh * (.68 - (i + 1) * .1) + chh * .06, BLUE, a * t * .8);
  }
  text('SIGN UP → TUTORIAL → FIRST APP', cw / 2, chh * .24, { size: 2.8, align: 'center', fill: PALE, a });
  text('FIRST SUCCESS, QUICKLY', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('3 · LEARN', fs(3), fs(4.5), { size: 3, a });
}
function sBuild(P) {
  const a = win(P, at('build', 0), at('build', .25), at('scale', 0), at('scale', .25)); if (a <= 0) return;
  dxBg('#0e1a14', DEEP);
  const rise = ramp(P, at('build', .2), at('build', .85));
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(cw * .2, chh * .78, cw * .6, chh * .04); ctx.globalAlpha = 1;
  const h = chh * .42 * rise;
  dxBox(cw * .38, chh * .78 - h, cw * .24, h, GREEN, a, '#1a2b1e');
  dxCode(cw * .42, chh * .78 - h + fs(2), 5, GREEN, a, rise);
  dxPerson(cw * .26, chh * .9, fs(2.2), PALE, a);
  text('REAL WORK, REAL STAKES', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  chip('4 · BUILD', fs(3), fs(4.5), { size: 3, a });
}
function sScale(P) {
  const a = win(P, at('scale', 0), at('scale', .25), at('critical', 0), at('critical', .25)); if (a <= 0) return;
  dxBg('#101a26', DEEP);
  const grow = ramp(P, at('scale', .2), at('scale', .85));
  dot(cw * .5, chh * .48, fs(2.6), BLUE, a);
  ring(cw * .5, chh * .48, fs(5 + 3 * grow), BLUE, 2, a * .7);
  ring(cw * .5, chh * .48, fs(8 + 5 * grow), BLUE, 1.5, a * .45);
  const n = 3 + Math.round(grow * 6);
  for (let i = 0; i < n; i++) {
    const ang = i * 2.4, r = fs(6 + (i % 3) * 3.4);
    dxPerson(cw * .5 + Math.cos(ang) * r, chh * .48 + Math.sin(ang) * r * .8 + fs(2), fs(1.4), i % 2 ? BLUE : PALE, a);
  }
  text('GROW WITH THE PRODUCT', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('AND JOIN THE COMMUNITY', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: GREY, a });
  chip('5 · SCALE', fs(3), fs(4.5), { size: 3, a });
}
function sCritical(P) {
  const a = win(P, at('critical', 0), at('critical', .25), at('findability', 0), at('findability', .25)); if (a <= 0) return;
  dxBg('#101820', DEEP);
  const bars = [[.22, .62, GREEN, 'COMPLETED'], [.42, .3, RED, 'ABANDONED'], [.62, .48, AMBER, 'SUPPORT']];
  for (let i = 0; i < bars.length; i++) {
    const t = ramp(P, at('critical', .25 + i * .12), at('critical', .5 + i * .12)); if (t <= 0) continue;
    ctx.globalAlpha = a * t; ctx.fillStyle = bars[i][2];
    ctx.fillRect(cw * bars[i][0], chh * (.78 - bars[i][1] * t), cw * .12, chh * bars[i][1] * t); ctx.globalAlpha = 1;
    text(bars[i][3], cw * (bars[i][0] + .06), chh * .84, { size: 2.3, align: 'center', fill: GREY, a: a * t });
  }
  text('EVIDENCE PICKS THE JOURNEYS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  chip('CRITICAL JOURNEYS', fs(3), fs(4.5), { size: 3, a });
}
function sFindability(P) {
  const a = win(P, at('findability', 0), at('findability', .25), at('leaks', 0), at('leaks', .25)); if (a <= 0) return;
  dxBg('#101a26', DEEP);
  dxBox(cw * .2, chh * .3, cw * .6, chh * .12, BLUE, a, '#16242f');
  text('SEARCH DOCS…', cw * .24, chh * .385, { size: 2.8, align: 'left', fill: GREY, a });
  const found = ramp(P, at('findability', .3), at('findability', .75));
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('findability', .4 + i * .12), at('findability', .55 + i * .12)); if (t <= 0) continue;
    dxBox(cw * .2, chh * (.5 + i * .11), cw * .6, chh * .08, i === 0 ? GREEN : GREY, a * t, i === 0 ? '#1a2b1e' : '#16242f');
    dxCode(cw * .24, chh * (.525 + i * .11), 1, i === 0 ? GREEN : GREY, a * t, 1);
  }
  ring(cw * .72, chh * .36, fs(2.2) * (1 + .3 * found), BLUE, 2.5, a);
  text('DOCS ARE PART OF THE PRODUCT', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: PALE, a });
  chip('FINDABILITY IS CRITICAL', fs(3), fs(4.5), { size: 3, a });
}
function sLeaks(P) {
  const a = ramp(P, at('leaks', 0), at('leaks', .3)); if (a <= 0) return;
  dxBg('#101820', DEEP);
  const plug = ramp(P, at('leaks', .2), at('leaks', .8));
  dxBox(cw * .3, chh * .3, cw * .4, chh * .34, BLUE, a, '#16242f');
  dxCode(cw * .34, chh * .36, 4, BLUE, a, .4 + .6 * plug);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('leaks', .35 + i * .14), at('leaks', .5 + i * .14)); if (t <= 0) continue;
    const x = cw * (.36 + i * .12);
    dot(x, chh * .3, fs(1.2), GREEN, a * t);
    ctx.globalAlpha = a * (1 - t); ctx.fillStyle = AMBER; ctx.fillRect(x - fs(.5), chh * .24, fs(1), fs(2)); ctx.globalAlpha = 1;
  }
  text('DEFAULTS · AUTOMATION · FOCUS', cw / 2, chh * .76, { size: 2.9, align: 'center', fill: GREEN, a });
  text('PLUG THE COGNITIVE LEAKS', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: PALE, a });
  chip('FOCUS, RESTORED', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sMap(P); sToothbrush(P); sPivotal(P); sJourney(P); sDiscover(P); sEvaluate(P);
  sLearn(P); sBuild(P); sScale(P); sCritical(P); sFindability(P); sLeaks(P);
  paperTop(.6);
});
