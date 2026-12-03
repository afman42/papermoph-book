/* story.js — Developer Experience, chapter 5 "How do we measure DX?": one scene per step, drawn from P alone. */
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
function dxPanel(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function dxGauge(x, y, r, t, col, a) {
  ring(x, y, r, GREY, 3, a * .6);
  const ang = Math.PI * .75 + t * Math.PI * 1.5;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y, fs(.6), col, a);
}
function dxPath(pts, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 3; ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke(); ctx.globalAlpha = 1;
}
function dxCross(x, y, s, col, a) {
  dxPath([[x - s, y - s], [x + s, y + s]], col, a, 3);
  dxPath([[x + s, y - s], [x - s, y + s]], col, a, 3);
}

function sWhy(P) {
  const a = win(P, at('why', 0), at('why', .2), at('usability', 0), at('usability', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxGauge(cw * .5, chh * .46, fs(8), ramp(P, at('why', .15), at('why', .8)), BLUE, a);
  text('DX', cw * .5, chh * .46 + fs(4.2), { size: 3.4, align: 'center', fill: BLUE, a });
  text('EVIDENCE, NOT GUESSES', cw / 2, chh * .82, { size: 3, align: 'center', fill: PALE, a });
  chip('KNOW WHERE YOU STAND', fs(3), fs(4.5), { size: 3, a });
}
function sUsability(P) {
  const a = win(P, at('usability', 0), at('usability', .25), at('recruit', 0), at('recruit', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const methods = ['GUERRILLA', 'LAB', 'REMOTE', 'INTERVIEWS'];
  for (let i = 0; i < methods.length; i++) {
    const t = ramp(P, at('usability', .15 + i * .12), at('usability', .3 + i * .12)); if (t <= 0) continue;
    const x = cw * (.07 + i * .235);
    dxPanel(x, chh * .36, cw * .2, chh * .24, '#16202b', a * t);
    dxFigure(x + cw * .1, chh * .52, fs(1.8), BLUE, a * t);
    text(methods[i], x + cw * .1, chh * .42, { size: 2.4, align: 'center', fill: PALE, a: a * t });
  }
  text('REAL DEVELOPERS, REAL TASKS', cw / 2, chh * .78, { size: 3, align: 'center', fill: GREY, a });
  text('TASK TIMES · COMPLETION RATES', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('MEASURING USABILITY', fs(3), fs(4.5), { size: 3, a });
}
function sRecruit(P) {
  const a = win(P, at('recruit', 0), at('recruit', .25), at('access', 0), at('access', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const cols = [BLUE, GREEN, AMBER, PALE, BLUE, GREEN];
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('recruit', .15 + i * .09), at('recruit', .3 + i * .09)); if (t <= 0) continue;
    dxFigure(cw * (.13 + i * .15), chh * .7, fs(2.4), cols[i], a * t);
  }
  const bias = 1 - ramp(P, at('recruit', .55), at('recruit', .85));
  dxPanel(cw * .3, chh * .3, cw * .4, chh * .12, RED, a * bias * .85);
  text('BIAS', cw * .5, chh * .38, { size: 3, align: 'center', fill: PALE, a: a * bias });
  text('REPRESENT YOUR REAL USERS', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: PALE, a });
  chip('RECRUIT WITHOUT BIAS', fs(3), fs(4.5), { size: 3, a });
}
function sAccess(P) {
  const a = win(P, at('access', 0), at('access', .25), at('find', 0), at('find', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const pts = [[cw * .08, chh * .66], [cw * .28, chh * .5], [cw * .5, chh * .58], [cw * .72, chh * .42], [cw * .92, chh * .5]];
  dxPath(pts, BLUE, a, 3.5);
  for (let i = 0; i < pts.length; i++) {
    const t = ramp(P, at('access', .2 + i * .1), at('access', .35 + i * .1)); if (t <= 0) continue;
    dot(pts[i][0], pts[i][1], fs(1.6), i === 2 ? RED : BLUE, a * t);
    if (i === 2) text('FRICTION', pts[i][0], pts[i][1] - fs(3.4), { size: 2.5, align: 'center', fill: RED, a: a * t });
  }
  text('JOURNEY MAPS + FRICTION AUDITS', cw / 2, chh * .84, { size: 2.9, align: 'center', fill: PALE, a });
  chip('MEASURING ACCESSIBILITY', fs(3), fs(4.5), { size: 3, a });
}
function sFind(P) {
  const a = win(P, at('find', 0), at('find', .25), at('credible', 0), at('credible', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .48;
  ring(cx, cy, fs(7), BLUE, 3.5, a);
  dxPanel(cx - fs(1), cy - fs(9.4), fs(2), fs(1.6), BLUE, a);
  const sweep = ramp(P, at('find', .15), at('find', .85));
  const ang = -Math.PI / 2 + sweep * Math.PI * 2;
  dxPath([[cx, cy], [cx + Math.cos(ang) * fs(5.6), cy + Math.sin(ang) * fs(5.6)]], AMBER, a, 3.5);
  dot(cx, cy, fs(.8), AMBER, a);
  text('TIME TO FIND', cx, chh * .82, { size: 3.2, align: 'center', fill: PALE, a });
  text('FEATURE · FIX · PRODUCT', cx, chh * .92, { size: 2.6, align: 'center', fill: GREY, a });
  chip('MEASURING FINDABILITY', fs(3), fs(4.5), { size: 3, a });
}
function sCredible(P) {
  const a = win(P, at('credible', 0), at('credible', .25), at('useful', 0), at('useful', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxPanel(cw * .1, chh * .3, cw * .36, chh * .42, '#16202b', a);
  text('SOFTWARE BUGS', cw * .28, chh * .44, { size: 2.7, align: 'center', fill: RED, a });
  for (let i = 0; i < 3; i++) dot(cw * (.18 + i * .1), chh * .56, fs(1.2), RED, a * ramp(P, at('credible', .2 + i * .12), at('credible', .35 + i * .12)));
  dxPanel(cw * .54, chh * .3, cw * .36, chh * .42, '#16202b', a);
  text('PROCESS BUGS', cw * .72, chh * .44, { size: 2.7, align: 'center', fill: AMBER, a });
  text('“HOW DOES THIS WORK?”', cw * .72, chh * .56, { size: 2.4, align: 'center', fill: PALE, a });
  text('MANUAL + AUTOMATED TESTING', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREY, a });
  chip('MEASURING CREDIBILITY', fs(3), fs(4.5), { size: 3, a });
}
function sUseful(P) {
  const a = win(P, at('useful', 0), at('useful', .25), at('value', 0), at('value', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const done = ramp(P, at('useful', .15), at('useful', .8));
  dxPath([[cw * .08, chh * .56], [cw * .35, chh * .56], [cw * .62, chh * .56], [cw * (.62 + .3 * done), chh * .56]], GREEN, a, 4);
  const marks = [[.2, 'INSTALL'], [.45, 'BUILD'], [.7, 'SHIP']];
  for (let i = 0; i < marks.length; i++) {
    const t = ramp(P, at('useful', .2 + i * .15), at('useful', .35 + i * .15)); if (t <= 0) continue;
    dot(cw * marks[i][0], chh * .56, fs(1.7), GREEN, a * t);
    text('✓ ' + marks[i][1], cw * marks[i][0], chh * .44, { size: 2.5, align: 'center', fill: GREEN, a: a * t });
  }
  text('CRITICAL JOURNEYS, COMPLETED', cw / 2, chh * .8, { size: 3, align: 'center', fill: PALE, a });
  chip('MEASURING USEFULNESS', fs(3), fs(4.5), { size: 3, a });
}
function sValue(P) {
  const a = win(P, at('value', 0), at('value', .25), at('heart', 0), at('heart', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const bars = [['SIGN-UPS', .5], ['REPEAT USE', .38], ['RECOMMEND', .26]];
  for (let i = 0; i < bars.length; i++) {
    const t = ramp(P, at('value', .15 + i * .15), at('value', .4 + i * .15)); if (t <= 0) continue;
    const y = chh * (.36 + i * .16);
    dxPanel(cw * .3, y, cw * bars[i][1] * t, chh * .07, GREEN, a * t);
    text(bars[i][0], cw * .26, y + chh * .045, { size: 2.5, align: 'right', fill: PALE, a: a * t });
  }
  text('DOES IT DELIVER ITS PROMISE?', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: GREY, a });
  chip('MEASURING VALUE', fs(3), fs(4.5), { size: 3, a });
}
function sHeart(P) {
  const a = win(P, at('heart', 0), at('heart', .25), at('velocity', 0), at('velocity', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .48, s = fs(5) * (.8 + .2 * ramp(P, at('heart', .2), at('heart', .6)));
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.beginPath();
  ctx.moveTo(cx, cy + s);
  ctx.bezierCurveTo(cx - s * 1.6, cy - s * .2, cx - s * .8, cy - s * 1.3, cx, cy - s * .5);
  ctx.bezierCurveTo(cx + s * .8, cy - s * 1.3, cx + s * 1.6, cy - s * .2, cx, cy + s);
  ctx.fill(); ctx.globalAlpha = 1;
  text('H E A R T', cx, cy + fs(1.2), { size: 3, align: 'center', fill: PALE, a });
  text('GOOGLE’S UX FRAMEWORK, ADAPTED TO DX', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: GREY, a });
  chip('THE HEART FRAMEWORK', fs(3), fs(4.5), { size: 3, a });
}
function sVelocity(P) {
  const a = win(P, at('velocity', 0), at('velocity', .25), at('improve', 0), at('improve', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const grow = ramp(P, at('velocity', .15), at('velocity', .8));
  dxPath([[cw * .08, chh * .72], [cw * .35, chh * (.72 - .18 * grow)], [cw * .62, chh * (.72 - .34 * grow)], [cw * .9, chh * (.72 - .44 * grow)]], GREEN, a, 4);
  text('TEAM VELOCITY', cw * .62, chh * .3, { size: 3.2, align: 'center', fill: GREEN, a });
  text('FEATURES SHIPPED BY THE TEAM', cw * .62, chh * .4, { size: 2.6, align: 'center', fill: PALE, a });
  const bad = ramp(P, at('velocity', .4), at('velocity', .65));
  text('LINES OF CODE', cw * .24, chh * .36, { size: 2.6, align: 'center', fill: GREY, a });
  dxCross(cw * .24, chh * .35, fs(2.6), RED, a * bad);
  text('HOURS WORKED', cw * .24, chh * .5, { size: 2.6, align: 'center', fill: GREY, a });
  dxCross(cw * .24, chh * .49, fs(2.6), RED, a * bad);
  chip('PRODUCTIVITY, AT TEAM LEVEL', fs(3), fs(4.5), { size: 3, a });
}
function sImprove(P) {
  const a = ramp(P, at('improve', 0), at('improve', .3)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const words = ['WATCH', 'COUNT', 'LISTEN', 'REPEAT'];
  for (let i = 0; i < words.length; i++) {
    const t = ramp(P, at('improve', .15 + i * .13), at('improve', .3 + i * .13)); if (t <= 0) continue;
    const x = cw * (.08 + i * .23);
    dxPanel(x, chh * .4, cw * .19, chh * .18, '#16202b', a * t);
    text(words[i], x + cw * .095, chh * .51, { size: 2.8, align: 'center', fill: GREEN, a: a * t });
    if (i < 3) text('→', x + cw * .205, chh * .51, { size: 3, align: 'center', fill: GREY, a: a * t });
  }
  text('TRENDS BEAT SNAPSHOTS', cw / 2, chh * .78, { size: 3.2, align: 'center', fill: PALE, a });
  chip('MEASURE, THEN IMPROVE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sWhy(P); sUsability(P); sRecruit(P); sAccess(P); sFind(P); sCredible(P);
  sUseful(P); sValue(P); sHeart(P); sVelocity(P); sImprove(P);
  paperTop(.6);
});
