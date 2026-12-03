/* story.js — Developer Experience, chapter 9 "Conclusion": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101820', DEEP = '#0a0f14', BLUE = '#5aa2ff', AMBER = '#e8b34b', GREY = '#8a94a0', GREEN = '#4e9a51', PALE = '#d8d8d2', RED = '#d95f4b';

function dxBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function dxFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function dxRoad(a, col) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(cw * .34, chh); ctx.lineTo(cw * .485, chh * .52); ctx.lineTo(cw * .515, chh * .52); ctx.lineTo(cw * .66, chh); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.setLineDash([8, 10]); ctx.beginPath();
  ctx.moveTo(cw * .5, chh); ctx.lineTo(cw * .5, chh * .54); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
}
function dxClock(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2.5, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .78, y + Math.sin(ang) * r * .78); ctx.stroke(); ctx.globalAlpha = 1;
}
function dxCheck(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .16); ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.lineTo(x - s * .3, y + s * .7); ctx.lineTo(x + s, y - s * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function dxWindow(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#16222e'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = col; ctx.fillRect(x, y, w, Math.max(3, h * .14)); ctx.globalAlpha = 1;
}

function sJourney(P) {
  const a = win(P, at('journey', 0), at('journey', .25), at('usable', 0), at('usable', .25)); if (a <= 0) return;
  dxBg('#14202e', DEEP);
  dot(cw * .5, chh * .42, fs(4.5), AMBER, a * .9);
  ring(cw * .5, chh * .42, fs(6.5), AMBER, 2, a * .5);
  dxRoad(a, '#22303c');
  const walk = ramp(P, at('journey', .15), at('journey', .85));
  dxFigure(cw * .5, chh * (.96 - .3 * walk), fs(2.6 - 1.1 * walk), PALE, a);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('journey', .3 + i * .1), at('journey', .5 + i * .1)); if (t <= 0) continue;
    dot(cw * (.3 + i * .1), chh * (.3 - .04 * (i % 2)), fs(.7), BLUE, a * t);
  }
  text('STILL MUCH TO DISCOVER', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('AI IS RESHAPING THE ROAD', cw / 2, chh * .24, { size: 2.8, align: 'center', fill: GREY, a });
  chip('THE JOURNEY SO FAR', fs(3), fs(4.5), { size: 3, a });
}
function sUsable(P) {
  const a = win(P, at('usable', 0), at('usable', .25), at('credible', 0), at('credible', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxClock(cw * .3, chh * .42, fs(6), ramp(P, at('usable', .15), at('usable', .85)) * .8, GREEN, a);
  text('GETTING STARTED', cw * .3, chh * .66, { size: 2.8, align: 'center', fill: GREEN, a });
  dxWindow(cw * .55, chh * .24, cw * .32, chh * .2, BLUE, a);
  ctx.globalAlpha = a; ctx.fillStyle = GREY;
  for (let i = 0; i < 3; i++) ctx.fillRect(cw * .58, chh * (.3 + i * .045), cw * (.26 - i * .05), chh * .018);
  ctx.globalAlpha = 1;
  text('DOCS', cw * .71, chh * .52, { size: 2.8, align: 'center', fill: BLUE, a });
  const shrink = ramp(P, at('usable', .3), at('usable', .85));
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(cw * .56, chh * .62, cw * (.3 - .18 * shrink), chh * .07); ctx.globalAlpha = 1;
  text('SMALLER · FASTER', cw * .71, chh * .76, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('1 · USABLE', fs(3), fs(4.5), { size: 3, a });
}
function sCredible(P) {
  const a = win(P, at('credible', 0), at('credible', .25), at('findable', 0), at('findable', .25)); if (a <= 0) return;
  dxBg('#101a20', DEEP);
  const cx = cw * .32, cy = chh * .46, r = fs(7.5);
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r * .8, cy - r * .5); ctx.lineTo(cx + r * .8, cy + r * .3);
  ctx.quadraticCurveTo(cx + r * .8, cy + r * .9, cx, cy + r); ctx.quadraticCurveTo(cx - r * .8, cy + r * .9, cx - r * .8, cy + r * .3);
  ctx.lineTo(cx - r * .8, cy - r * .5); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
  dxCheck(cx, cy, fs(2.6), GREEN, a);
  text('PRIVACY · SECURITY', cx, chh * .78, { size: 2.7, align: 'center', fill: BLUE, a });
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('credible', .2 + i * .15), at('credible', .4 + i * .15)); if (t <= 0) continue;
    const x = cw * (.56 + i * .13), y = chh * (.3 + i * .16);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(x, y, cw * .11, chh * .11);
    ctx.strokeStyle = GREEN; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .11, chh * .11); ctx.globalAlpha = 1;
  }
  const issues = Math.round(9 - 8 * ramp(P, at('credible', .25), at('credible', .85)));
  text('ISSUES: ' + issues, cw * .72, chh * .84, { size: 3, align: 'center', fill: issues > 4 ? RED : GREEN, a });
  chip('2 · CREDIBLE', fs(3), fs(4.5), { size: 3, a });
}
function sFindable(P) {
  const a = win(P, at('findable', 0), at('findable', .25), at('useful', 0), at('useful', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  for (let i = 0; i < 3; i++) {
    const x = cw * (.12 + i * .28), y = chh * (.26 + (i % 2) * .12);
    dxWindow(x, y, cw * .22, chh * .16, AMBER, a);
    dot(x + cw * .11, y + chh * .1, fs(1), AMBER, a * .8);
  }
  const scan = ramp(P, at('findable', .2), at('findable', .85));
  const mx = cw * (.2 + .55 * scan), my = chh * .68;
  ring(mx, my, fs(4), BLUE, 3, a);
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3.5; ctx.beginPath();
  ctx.moveTo(mx + fs(2.8), my + fs(2.8)); ctx.lineTo(mx + fs(4.6), my + fs(4.6)); ctx.stroke(); ctx.globalAlpha = 1;
  text('COMMUNITY · LIVE EXAMPLES', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('TIME TO FIND IT', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: GREY, a });
  chip('3 · FINDABLE', fs(3), fs(4.5), { size: 3, a });
}
function sUseful(P) {
  const a = win(P, at('useful', 0), at('useful', .25), at('valuable', 0), at('valuable', .25)); if (a <= 0) return;
  dxBg('#121a20', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#1c2833'; ctx.fillRect(cw * .16, chh * .2, cw * .42, chh * .62); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) {
    const y = chh * (.3 + i * .13);
    const t = ramp(P, at('useful', .2 + i * .15), at('useful', .38 + i * .15));
    ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.strokeRect(cw * .2, y - fs(1), fs(2), fs(2)); ctx.globalAlpha = 1;
    if (t > 0) dxCheck(cw * .2 + fs(1), y, fs(1.1), GREEN, a * t);
    ctx.globalAlpha = a; ctx.fillStyle = GREY; ctx.fillRect(cw * .27, y - fs(.5), cw * (.26 - i * .03), chh * .02); ctx.globalAlpha = 1;
  }
  text('REQUIREMENTS MET?', cw * .37, chh * .13, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  for (let i = 0; i < 2; i++) {
    const x = cw * (.68 + i * .14), y = chh * (.34 + i * .22);
    ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - fs(.4), y, fs(.8), fs(4));
    ctx.fillStyle = AMBER; ctx.fillRect(x - fs(2.6), y - fs(1.6), fs(5.2), fs(1.8)); ctx.globalAlpha = 1;
    text(['FAQ', 'BEST PRACTICE'][i], x, y - fs(.35), { size: 2.2, align: 'center', fill: DEEP, a });
  }
  chip('4 · USEFUL', fs(3), fs(4.5), { size: 3, a });
}
function sValuable(P) {
  const a = win(P, at('valuable', 0), at('valuable', .25), at('desirable', 0), at('desirable', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  for (let i = 0; i < 3; i++) dxWindow(cw * (.1 + i * .29), chh * .22, cw * .25, chh * .34, BLUE, a);
  const hunt = ramp(P, at('valuable', .2), at('valuable', .85));
  const bx = cw * (.2 + .6 * hunt), by = chh * (.38 + .06 * Math.sin(hunt * 9));
  dot(bx, by, fs(1.4), RED, a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(bx - fs(1.4), by - fs(1)); ctx.lineTo(bx - fs(2.4), by - fs(2));
  ctx.moveTo(bx + fs(1.4), by - fs(1)); ctx.lineTo(bx + fs(2.4), by - fs(2));
  ctx.moveTo(bx - fs(1.5), by + fs(.6)); ctx.lineTo(bx - fs(2.6), by + fs(1.4));
  ctx.moveTo(bx + fs(1.5), by + fs(.6)); ctx.lineTo(bx + fs(2.6), by + fs(1.4)); ctx.stroke(); ctx.globalAlpha = 1;
  ring(bx, by, fs(3.4), AMBER, 2.5, a * hunt);
  dxCheck(cw * .5, chh * .76, fs(2.4), GREEN, a * ramp(P, at('valuable', .55), at('valuable', .85)));
  text('TEST · DEBUG · SHIP', cw / 2, chh * .9, { size: 3, align: 'center', fill: GREEN, a });
  chip('5 · VALUABLE', fs(3), fs(4.5), { size: 3, a });
}
function sDesirable(P) {
  const a = win(P, at('desirable', 0), at('desirable', .25), at('accessible', 0), at('accessible', .25)); if (a <= 0) return;
  dxBg('#141c26', DEEP);
  const cx = cw * .3, cy = chh * .44, r = fs(6);
  ring(cx, cy, r, AMBER, 3, a);
  const ang = -Math.PI / 2 + ramp(P, at('desirable', .15), at('desirable', .85)) * Math.PI * 2;
  dot(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, fs(1.3), AMBER, a);
  text('THEY COME BACK', cx, chh * .72, { size: 2.9, align: 'center', fill: AMBER, a });
  for (let i = 0; i < 2; i++) {
    const x = cw * (.58 + i * .18);
    ctx.globalAlpha = a; ctx.fillStyle = i ? '#22392b' : '#1d2f45'; ctx.fillRect(x, chh * .3, cw * .14, chh * .24);
    ctx.strokeStyle = i ? GREEN : BLUE; ctx.lineWidth = 2; ctx.strokeRect(x, chh * .3, cw * .14, chh * .24); ctx.globalAlpha = 1;
    text(['A', 'B'][i], x + cw * .07, chh * .45, { size: 3.4, align: 'center', fill: i ? GREEN : BLUE, a });
  }
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .72, chh * .42); ctx.lineTo(cw * .76, chh * .42); ctx.stroke(); ctx.globalAlpha = 1;
  text('BUILT TOGETHER', cw * .74, chh * .68, { size: 2.9, align: 'center', fill: PALE, a });
  chip('6 · DESIRABLE', fs(3), fs(4.5), { size: 3, a });
}
function sAccessible(P) {
  const a = win(P, at('accessible', 0), at('accessible', .25), at('mindset', 0), at('mindset', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const cols = [BLUE, AMBER, GREEN, PALE], roles = ['DEV', 'DESIGN', 'QA', 'OPS'];
  for (let i = 0; i < 4; i++) {
    const x = cw * (.14 + i * .24);
    const t = ramp(P, at('accessible', .15 + i * .15), at('accessible', .45 + i * .15));
    ctx.globalAlpha = a; ctx.strokeStyle = cols[i]; ctx.lineWidth = 2.5; ctx.setLineDash([5, 5]); ctx.beginPath();
    ctx.moveTo(x, chh * .86); ctx.lineTo(x, chh * (.86 - .44 * t)); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
    dxFigure(x, chh * (.9 - .44 * t), fs(1.9), cols[i], a);
    text(roles[i], x, chh * .95, { size: 2.4, align: 'center', fill: cols[i], a });
    if (t > .9) dxCheck(x, chh * .32, fs(1.6), GREEN, a);
  }
  text('EVERY ROLE, EVERY JOURNEY', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('7 · ACCESSIBLE', fs(3), fs(4.5), { size: 3, a });
}
function sMindset(P) {
  const a = win(P, at('mindset', 0), at('mindset', .25), at('farewell', 0), at('farewell', .25)); if (a <= 0) return;
  dxBg('#16222c', '#0d1512');
  const rise = ramp(P, at('mindset', .15), at('mindset', .65));
  dot(cw / 2, chh * (.66 - .3 * rise), fs(5), AMBER, a * .95);
  ring(cw / 2, chh * (.66 - .3 * rise), fs(7), AMBER, 2, a * .45);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(0, chh * .76, cw, chh * .24); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) {
    const x = cw * (.3 + i * .2);
    dxFigure(x, chh * .94, fs(2.2), PALE, a);
    dot(x, chh * .8, fs(.7), GREEN, a * ramp(P, at('mindset', .3 + i * .15), at('mindset', .55 + i * .15)));
  }
  text('NEEDS MET · HAPPINESS UP', cw / 2, chh * .14, { size: 3.2, align: 'center', fill: '#f2e8cf', a });
  text('BETTER EXPERIENCES FOR EVERYONE', cw / 2, chh * .22, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('A DX MINDSET', fs(3), fs(4.5), { size: 3, a });
}
function sFarewell(P) {
  const a = ramp(P, at('farewell', 0), at('farewell', .3)); if (a <= 0) return;
  dxBg('#14202e', DEEP);
  dot(cw * .5, chh * .4, fs(4), AMBER, a * .85);
  dxRoad(a, '#22303c');
  const wave = ramp(P, at('farewell', .2), at('farewell', .8));
  const fx = cw * .5, fy = chh * .94;
  dxFigure(fx, fy, fs(2.6), PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(fx + fs(.9), fy - fs(2.6)); ctx.lineTo(fx + fs(2.2), fy - fs(3.6 + .5 * Math.sin(wave * 12))); ctx.stroke(); ctx.globalAlpha = 1;
  text('THANKS FOR READING', cw / 2, chh * .14, { size: 3.4, align: 'center', fill: '#f2e8cf', a });
  text('GOOD LUCK ON YOUR DX JOURNEY', cw / 2, chh * .22, { size: 2.9, align: 'center', fill: GREEN, a });
}

scrollStory(P => {
  sJourney(P); sUsable(P); sCredible(P); sFindable(P); sUseful(P);
  sValuable(P); sDesirable(P); sAccessible(P); sMindset(P); sFarewell(P);
  paperTop(.6);
});
