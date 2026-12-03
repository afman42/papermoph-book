/* story.js — Developer Experience, chapter 4 "How do we enable a DX Mindset?": one scene per step, drawn from P alone. */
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

function sLoop(P) {
  const a = win(P, at('loop', 0), at('loop', .2), at('goodhart', 0), at('goodhart', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const steps = ['ESTABLISH', 'MEASURE', 'IMPLEMENT', 'REFINE'];
  const cx = cw * .5, cy = chh * .52, r = fs(9);
  ring(cx, cy, r, BLUE, 2.5, a * .7);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('loop', .15 + i * .12), at('loop', .3 + i * .12)); if (t <= 0) continue;
    const ang = -Math.PI / 2 + i * Math.PI / 2;
    const x = cx + Math.cos(ang) * r, y = cy + Math.sin(ang) * r;
    dot(x, y, fs(2), BLUE, a * t);
    text(steps[i], x, y + (i === 0 ? -fs(3) : i === 2 ? fs(4.4) : fs(.6)), { size: 2.6, align: 'center', fill: PALE, a: a * t });
  }
  text('DX', cx, cy + fs(1), { size: 3.4, align: 'center', fill: BLUE, a });
  chip('FOUR STEPS, ONE LOOP', fs(3), fs(4.5), { size: 3, a });
}
function sGoodhart(P) {
  const a = win(P, at('goodhart', 0), at('goodhart', .25), at('firstday', 0), at('firstday', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxGauge(cw * .5, chh * .44, fs(7), ramp(P, at('goodhart', .2), at('goodhart', .7)), AMBER, a);
  text('TARGET', cw * .5, chh * .44 + fs(3.4), { size: 2.6, align: 'center', fill: AMBER, a });
  const warn = ramp(P, at('goodhart', .45), at('goodhart', .75));
  dxCross(cw * .5, chh * .44, fs(4.6), RED, a * warn);
  text('LINES OF CODE ≠ PRODUCTIVITY', cw / 2, chh * .74, { size: 2.9, align: 'center', fill: RED, a });
  text('MEASURE TEAMS, NOT INDIVIDUALS', cw / 2, chh * .84, { size: 2.9, align: 'center', fill: GREEN, a });
  chip('GOODHART’S LAW', fs(3), fs(4.5), { size: 3, a });
}
function sFirstday(P) {
  const a = win(P, at('firstday', 0), at('firstday', .25), at('ramp', 0), at('ramp', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxPanel(cw * .08, chh * .3, cw * .38, chh * .42, '#16202b', a);
  text('DAY 1', cw * .27, chh * .42, { size: 3.6, align: 'center', fill: AMBER, a });
  text('FIRST FIVE MINUTES', cw * .27, chh * .52, { size: 2.5, align: 'center', fill: PALE, a });
  text('DECIDES EVERYTHING', cw * .27, chh * .62, { size: 2.5, align: 'center', fill: PALE, a });
  dxPanel(cw * .54, chh * .3, cw * .38, chh * .42, '#16202b', a * .75);
  text('DAY 100', cw * .73, chh * .42, { size: 3.6, align: 'center', fill: GREY, a });
  text('RETAINS DEVELOPERS', cw * .73, chh * .52, { size: 2.5, align: 'center', fill: GREY, a });
  const leave = ramp(P, at('firstday', .5), at('firstday', .85));
  dxFigure(cw * (.27 + .2 * leave), chh * .86, fs(2), PALE, a);
  text('LEAVE NOW → GONE FOR YEARS', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: RED, a: a * leave });
  chip('THE FIRST IMPRESSION', fs(3), fs(4.5), { size: 3, a });
}
function sRamp(P) {
  const a = win(P, at('ramp', 0), at('ramp', .25), at('control', 0), at('control', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const grow = ramp(P, at('ramp', .15), at('ramp', .85));
  dxPath([[cw * .08, chh * .78], [cw * .38, chh * .62], [cw * .66, chh * .46], [cw * (.66 + .26 * grow), chh * (.46 - .14 * grow)]], GREEN, a, 4);
  const stages = [['LEARN', .14, .72], ['TOY PROJECT', .42, .54], ['REAL PROJECT', .72, .36]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('ramp', .2 + i * .18), at('ramp', .38 + i * .18)); if (t <= 0) continue;
    dot(cw * stages[i][1], chh * stages[i][2], fs(1.6), GREEN, a * t);
    text(stages[i][0], cw * stages[i][1], chh * (stages[i][2] - .1), { size: 2.5, align: 'center', fill: PALE, a: a * t });
  }
  text('VALUE EARLY, COSTS GRADUAL', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: GREY, a });
  chip('A SMOOTH RAMP', fs(3), fs(4.5), { size: 3, a });
}
function sControl(P) {
  const a = win(P, at('control', 0), at('control', .25), at('fast', 0), at('fast', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxFigure(cw * .5, chh * .8, fs(3.4), BLUE, a);
  const wheel = ramp(P, at('control', .2), at('control', .8));
  ring(cw * .5, chh * .44, fs(5), BLUE, 3.5, a);
  const ang = wheel * Math.PI * 1.5;
  dxPath([[cw * .5 - Math.cos(ang) * fs(5), chh * .44 - Math.sin(ang) * fs(5)], [cw * .5 + Math.cos(ang) * fs(5), chh * .44 + Math.sin(ang) * fs(5)]], BLUE, a, 3);
  text('PACE · TOOLS · LANGUAGES', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: PALE, a });
  chip('THE DEVELOPER IN CONTROL', fs(3), fs(4.5), { size: 3, a });
}
function sFast(P) {
  const a = win(P, at('fast', 0), at('fast', .25), at('zero', 0), at('zero', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxGauge(cw * .5, chh * .46, fs(8), ramp(P, at('fast', .15), at('fast', .85)), GREEN, a);
  text('FAST', cw * .5, chh * .46 + fs(4), { size: 3.4, align: 'center', fill: GREEN, a });
  text('PRODUCTIVITY IS KING', cw / 2, chh * .8, { size: 3, align: 'center', fill: PALE, a });
  text('CUT WAIT TIMES · FEWER CLICKS', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GREY, a });
  chip('FAST BEATS SLOW', fs(3), fs(4.5), { size: 3, a });
}
function sZero(P) {
  const a = win(P, at('zero', 0), at('zero', .25), at('smooth', 0), at('smooth', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxPanel(cw * .3, chh * .34, cw * .4, chh * .2, GREEN, a);
  text('START', cw * .5, chh * .47, { size: 3.6, align: 'center', fill: DEEP, a });
  const run = ramp(P, at('zero', .35), at('zero', .75));
  dxPanel(cw * .24, chh * .62, cw * .52, chh * .12, '#16202b', a * run);
  text('hello world — running', cw * .5, chh * .7, { size: 2.8, align: 'center', fill: GREEN, a: a * run });
  text('ONE CLICK. NO DOCS REQUIRED.', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: PALE, a });
  chip('ZERO FRICTION AT T0', fs(3), fs(4.5), { size: 3, a });
}
function sSmooth(P) {
  const a = win(P, at('smooth', 0), at('smooth', .25), at('doing', 0), at('doing', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const glide = ramp(P, at('smooth', .15), at('smooth', .85));
  dxPath([[cw * .06, chh * .3], [cw * .3, chh * .32], [cw * .55, chh * .3], [cw * .94, chh * .32]], GREY, a * .6, 2);
  dxPath([[cw * .06, chh * .62], [cw * .3, chh * .6], [cw * .55, chh * .63], [cw * .94, chh * .6]], GREEN, a, 3.5);
  const px = cw * (.08 + .8 * glide);
  dot(px, chh * .61, fs(1.8), GREEN, a);
  for (let i = 0; i < 5; i++) dot(cw * (.16 + i * .17), chh * .61, fs(.8), PALE, a * .8);
  text('SMALL STEPS, CALM FLIGHT', cw / 2, chh * .42, { size: 3, align: 'center', fill: GREEN, a });
  text('SUPPORT MAINTENANCE TOO', cw / 2, chh * .82, { size: 2.7, align: 'center', fill: GREY, a });
  chip('AVOID TURBULENCE', fs(3), fs(4.5), { size: 3, a });
}
function sDoing(P) {
  const a = win(P, at('doing', 0), at('doing', .25), at('simple', 0), at('simple', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxPanel(cw * .1, chh * .3, cw * .34, chh * .44, '#16202b', a * .7);
  text('READ', cw * .27, chh * .44, { size: 3, align: 'center', fill: GREY, a });
  text('REFERENCE DOCS', cw * .27, chh * .54, { size: 2.4, align: 'center', fill: GREY, a });
  dxPanel(cw * .56, chh * .3, cw * .34, chh * .44, '#16202b', a);
  text('DO', cw * .73, chh * .44, { size: 3.6, align: 'center', fill: GREEN, a });
  const run = ramp(P, at('doing', .3), at('doing', .7));
  text('▶ RUNNING', cw * .73, chh * .56, { size: 2.6, align: 'center', fill: GREEN, a: a * run });
  text('GUIDED FLOWS', cw * .73, chh * .66, { size: 2.4, align: 'center', fill: PALE, a });
  chip('LEARNING BY DOING', fs(3), fs(4.5), { size: 3, a });
}
function sSimple(P) {
  const a = win(P, at('simple', 0), at('simple', .25), at('eighty', 0), at('eighty', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  for (let i = 0; i < 5; i++) {
    const t = 1 - ramp(P, at('simple', .2 + i * .08), at('simple', .4 + i * .08));
    dxPath([[cw * .5, chh * .82], [cw * (.16 + i * .17), chh * .3]], GREY, a * t * .7, 2.5);
  }
  dxPath([[cw * .5, chh * .82], [cw * .5, chh * .3]], GREEN, a, 4.5);
  dot(cw * .5, chh * .82, fs(1.6), GREEN, a);
  text('ONE TRUE WAY, AT THE START', cw / 2, chh * .2, { size: 3, align: 'center', fill: GREEN, a });
  chip('FIGHT COMPLEXITY + UNCERTAINTY', fs(3), fs(4.5), { size: 3, a });
}
function sEighty(P) {
  const a = win(P, at('eighty', 0), at('eighty', .25), at('cloud', 0), at('cloud', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxPanel(cw * .08, chh * .3, cw * .38, chh * .42, '#16202b', a * .8);
  text('80%', cw * .27, chh * .48, { size: 4.4, align: 'center', fill: AMBER, a });
  text('SCAFFOLD ONLY', cw * .27, chh * .6, { size: 2.5, align: 'center', fill: GREY, a });
  const full = ramp(P, at('eighty', .35), at('eighty', .75));
  dxPanel(cw * .54, chh * .3, cw * .38, chh * .42, '#16202b', a);
  text('100%', cw * .73, chh * .48, { size: 4.4, align: 'center', fill: GREEN, a: a * full });
  text('API + REAL AUTH', cw * .73, chh * .6, { size: 2.5, align: 'center', fill: PALE, a: a * full });
  text('CODE IN CONTEXT, NOT ISOLATION', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: PALE, a });
  chip('NOT JUST 80%', fs(3), fs(4.5), { size: 3, a });
}
function sCloud(P) {
  const a = win(P, at('cloud', 0), at('cloud', .25), at('tools', 0), at('tools', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .42;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.beginPath();
  ctx.arc(cx - fs(4), cy, fs(4), 0, 7); ctx.arc(cx + fs(1), cy - fs(2), fs(5), 0, 7); ctx.arc(cx + fs(5), cy, fs(3.6), 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  const spark = ramp(P, at('cloud', .35), at('cloud', .8));
  dot(cx + fs(1), cy - fs(1), fs(1.6), AMBER, a * spark);
  ring(cx + fs(1), cy - fs(1), fs(3 + 2 * spark), AMBER, 2, a * spark * (1 - spark * .5));
  text('COMPUTE ON DEMAND · SHARE EASILY', cw / 2, chh * .68, { size: 2.8, align: 'center', fill: BLUE, a });
  text('THINK 5–10 YEARS AHEAD', cw / 2, chh * .8, { size: 2.8, align: 'center', fill: AMBER, a: a * spark });
  chip('CLOUD + MAGICAL MOMENTS', fs(3), fs(4.5), { size: 3, a });
}
function sTools(P) {
  const a = win(P, at('tools', 0), at('tools', .25), at('devrel', 0), at('devrel', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const words = ['CLEAR', 'CONSISTENT', 'RELIABLE', 'LEAN'];
  for (let i = 0; i < words.length; i++) {
    const t = ramp(P, at('tools', .15 + i * .12), at('tools', .3 + i * .12)); if (t <= 0) continue;
    const x = cw * (.07 + i * .235);
    dxPanel(x, chh * .38, cw * .2, chh * .2, '#16202b', a * t);
    text(words[i], x + cw * .1, chh * .5, { size: 2.6, align: 'center', fill: BLUE, a: a * t });
  }
  text('LIVE EXAMPLES · DISCOVERABLE DOCS', cw / 2, chh * .74, { size: 2.8, align: 'center', fill: PALE, a });
  text('NO SURPRISES ON UPDATE', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREY, a });
  chip('TOOLS + APIs', fs(3), fs(4.5), { size: 3, a });
}
function sDevrel(P) {
  const a = ramp(P, at('devrel', 0), at('devrel', .3)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxPanel(cw * .06, chh * .4, cw * .22, chh * .18, '#16202b', a);
  text('PRODUCT', cw * .17, chh * .51, { size: 2.7, align: 'center', fill: BLUE, a });
  dxFigure(cw * .5, chh * .66, fs(3), AMBER, a);
  text('DEVREL', cw * .5, chh * .36, { size: 3, align: 'center', fill: AMBER, a });
  dxFigure(cw * .74, chh * .66, fs(2.4), PALE, a);
  dxFigure(cw * .86, chh * .66, fs(2.4), PALE, a);
  text('COMMUNITY', cw * .8, chh * .36, { size: 2.7, align: 'center', fill: PALE, a });
  const flow = ramp(P, at('devrel', .2), at('devrel', .7));
  dxPath([[cw * .28, chh * .49], [cw * .28 + cw * .18 * flow, chh * .49]], GREEN, a, 3);
  dxPath([[cw * .56, chh * .49], [cw * .56 + cw * .14 * flow, chh * .49]], GREEN, a, 3);
  text('PRODUCT FIRST, THEN DOCS, THEN CONTENT', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: PALE, a });
  chip('THE HUMAN SIDE OF DX', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sLoop(P); sGoodhart(P); sFirstday(P); sRamp(P); sControl(P); sFast(P); sZero(P);
  sSmooth(P); sDoing(P); sSimple(P); sEighty(P); sCloud(P); sTools(P); sDevrel(P);
  paperTop(.6);
});
