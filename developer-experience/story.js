/* story.js — Developer Experience, Preface: one scene per step, drawn from P alone. */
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
function dxBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function dxArrow(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath(); ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - Math.cos(ang - .5) * fs(1.6), y2 - Math.sin(ang - .5) * fs(1.6));
  ctx.lineTo(x2 - Math.cos(ang + .5) * fs(1.6), y2 - Math.sin(ang + .5) * fs(1.6));
  ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1;
}
function dxCheck(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .22); ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.lineTo(x - s * .3, y + s * .7); ctx.lineTo(x + s, y - s * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function dxGauge(x, y, r, t, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.arc(x, y, r, Math.PI * .85, Math.PI * 2.15); ctx.stroke();
  const ang = Math.PI * .85 + t * Math.PI * 1.3;
  ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .85, y + Math.sin(ang) * r * .85); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y, fs(.7), col, a);
}
function dxSparkle(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.lineTo(x + s, y); ctx.moveTo(x, y - s); ctx.lineTo(x, y + s);
  ctx.moveTo(x - s * .6, y - s * .6); ctx.lineTo(x + s * .6, y + s * .6);
  ctx.moveTo(x - s * .6, y + s * .6); ctx.lineTo(x + s * .6, y - s * .6); ctx.stroke(); ctx.globalAlpha = 1;
}
function dxWindow(x, y, w, h, a) {
  dxBox(x, y, w, h, '#16202b', a);
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  dot(x + fs(1.6), y + fs(1.6), fs(.55), RED, a); dot(x + fs(3.2), y + fs(1.6), fs(.55), AMBER, a); dot(x + fs(4.8), y + fs(1.6), fs(.55), GREEN, a);
}

function sDone(P) {
  const a = win(P, at('done', 0), at('done', .25), at('why', 0), at('why', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const wx = cw * .22, wy = chh * .28, ww = cw * .56, wh = chh * .44;
  dxWindow(wx, wy, ww, wh, a);
  const lines = ramp(P, at('done', .2), at('done', .7));
  for (let i = 0; i < 4; i++) {
    const t = clamp(lines * 4 - i); if (t <= 0) continue;
    dxBox(wx + fs(2.5), wy + fs(4.5) + i * fs(2.6), ww * (.68 - i * .1) * t, fs(1.1), i % 2 ? BLUE : PALE, a * .85);
  }
  const done = ramp(P, at('done', .55), at('done', .85));
  ring(wx + ww * .82, wy + wh * .62, fs(3.4), GREEN, 3, a * done);
  dxCheck(wx + ww * .82, wy + wh * .62, fs(2), GREEN, a * done);
  text('EASILY · EFFECTIVELY · DONE', cw / 2, chh * .84, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('DX, DEFINED', fs(3), fs(4.5), { size: 3, a });
}
function sWhy(P) {
  const a = win(P, at('why', 0), at('why', .25), at('traits', 0), at('traits', .25)); if (a <= 0) return;
  dxBg('#141c26', DEEP);
  const straight = ramp(P, at('why', .25), at('why', .85));
  // tangled path morphing into a straight one
  ctx.globalAlpha = a * (1 - straight * .8); ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .1, chh * .55);
  ctx.bezierCurveTo(cw * .3, chh * .3, cw * .42, chh * .8, cw * .55, chh * .5);
  ctx.bezierCurveTo(cw * .66, chh * .3, cw * .8, chh * .72, cw * .9, chh * .5); ctx.stroke(); ctx.globalAlpha = 1;
  const grow = ramp(P, at('why', .4), at('why', .9));
  dxArrow(cw * .1, chh * .55, cw * .1 + cw * .8 * grow, chh * .55, GREEN, a * straight, 3.5);
  dxFigure(cw * .1, chh * .72, fs(2.2), '#e8e2d0', a);
  text('ANTICIPATE NEEDS · STREAMLINE WORK', cw / 2, chh * .26, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('PRODUCTIVITY · SATISFACTION · RETENTION', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: GREEN, a });
  chip('WHY DX?', fs(3), fs(4.5), { size: 3, a });
}
function sTraits(P) {
  const a = win(P, at('traits', 0), at('traits', .25), at('mindset', 0), at('mindset', .25)); if (a <= 0) return;
  dxBg('#101a24', DEEP);
  const traits = ['USABILITY', 'RELIABILITY', 'FINDABILITY', 'USEFULNESS', 'VALUE', 'ACCESSIBILITY', 'DESIRABILITY'];
  const cols = [BLUE, GREEN, BLUE, AMBER, GREEN, BLUE, AMBER];
  for (let i = 0; i < traits.length; i++) {
    const t = ramp(P, at('traits', .15 + i * .09), at('traits', .3 + i * .09)); if (t <= 0) continue;
    const x = cw * .12 + (i % 4) * cw * .21, y = chh * (.34 + Math.floor(i / 4) * .22);
    dxBox(x, y, cw * .18, chh * .12, '#1b2836', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .18, chh * .12); ctx.globalAlpha = 1;
    text(traits[i], x + cw * .09, y + chh * .075, { size: 2.2, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text('GOOD UX, BUT FOR DEVELOPERS', cw / 2, chh * .24, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  chip('THE SEVEN TRAITS', fs(3), fs(4.5), { size: 3, a });
}
function sMindset(P) {
  const a = win(P, at('mindset', 0), at('mindset', .25), at('measure', 0), at('measure', .25)); if (a <= 0) return;
  dxBg('#121a20', DEEP);
  const cx = cw * .34, cy = chh * .5, r = fs(9);
  ring(cx, cy, r, BLUE, 3, a);
  const settle = ramp(P, at('mindset', .2), at('mindset', .8));
  const ang = -Math.PI / 2 + (1 - settle) * 2.2 * Math.sin(settle * 9);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * r * .8, cy + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cx, cy, fs(.9), AMBER, a);
  const items = ['VISION', 'PRINCIPLES', 'TOOLS + APIS', 'DOCS + COMMUNITY'];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('mindset', .3 + i * .12), at('mindset', .45 + i * .12)); if (t <= 0) continue;
    text(items[i], cw * .62, chh * (.34 + i * .11), { size: 2.8, fill: i < 2 ? '#e8e2d0' : GREEN, a: a * t });
  }
  text('PRODUCTIVITY + LEARNING', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREY, a });
  chip('A DX MINDSET', fs(3), fs(4.5), { size: 3, a });
}
function sMeasure(P) {
  const a = win(P, at('measure', 0), at('measure', .25), at('journeys', 0), at('journeys', .25)); if (a <= 0) return;
  dxBg('#101820', DEEP);
  dxGauge(cw * .3, chh * .52, fs(8), ramp(P, at('measure', .2), at('measure', .8)) * .85, BLUE, a);
  dxGauge(cw * .7, chh * .52, fs(8), ramp(P, at('measure', .3), at('measure', .9)) * .7, GREEN, a);
  text('QUANTITATIVE', cw * .3, chh * .76, { size: 2.7, align: 'center', fill: BLUE, a });
  text('QUALITATIVE', cw * .7, chh * .76, { size: 2.7, align: 'center', fill: GREEN, a });
  text('TESTING · AUDITS · ADOPTION · SURVEYS', cw / 2, chh * .24, { size: 2.7, align: 'center', fill: GREY, a });
  chip('MEASURE BOTH WAYS', fs(3), fs(4.5), { size: 3, a });
}
function sJourneys(P) {
  const a = win(P, at('journeys', 0), at('journeys', .25), at('fast', 0), at('fast', .25)); if (a <= 0) return;
  dxBg('#0e1722', DEEP);
  const stages = ['AUTHOR', 'BUILD', 'TEST', 'INTEGRATE', 'DEPLOY', 'OPERATE', 'MONITOR', 'PLAN'];
  const grow = ramp(P, at('journeys', .2), at('journeys', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .07, chh * .55); ctx.lineTo(cw * .07 + cw * .86 * grow, chh * .55); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < stages.length; i++) {
    const t = ramp(P, at('journeys', .2 + i * .08), at('journeys', .32 + i * .08)); if (t <= 0) continue;
    const x = cw * (.09 + i * .117);
    dot(x, chh * .55, fs(1.6), i === stages.length - 1 ? GREEN : BLUE, a * t);
    text(stages[i], x, chh * (i % 2 ? .72 : .4), { size: 2.1, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text('COHERENT · LOW-FRICTION', cw / 2, chh * .86, { size: 3, align: 'center', fill: GREEN, a });
  chip('THE DEVELOPER JOURNEY', fs(3), fs(4.5), { size: 3, a });
}
function sFast(P) {
  const a = win(P, at('fast', 0), at('fast', .25), at('learn', 0), at('learn', .25)); if (a <= 0) return;
  dxBg('#16121a', DEEP);
  const speed = ramp(P, at('fast', .2), at('fast', .8));
  dxGauge(cw * .32, chh * .52, fs(8.5), speed, speed > .6 ? GREEN : AMBER, a);
  text('FAST > SLOW', cw * .32, chh * .78, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  const zero = ramp(P, at('fast', .35), at('fast', .9));
  dxGauge(cw * .7, chh * .52, fs(8.5), (1 - zero) * .8, RED, a);
  text('FRICTION: ' + Math.round((1 - zero) * 100), cw * .7, chh * .78, { size: 2.8, align: 'center', fill: zero > .95 ? GREEN : RED, a });
  text('ZERO FROM THE START', cw / 2, chh * .24, { size: 3, align: 'center', fill: AMBER, a });
  chip('FIRST PRINCIPLE: SPEED', fs(3), fs(4.5), { size: 3, a });
}
function sLearn(P) {
  const a = win(P, at('learn', 0), at('learn', .25), at('decide', 0), at('decide', .25)); if (a <= 0) return;
  dxBg('#121a20', DEEP);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('learn', .15 + i * .12), at('learn', .3 + i * .12)); if (t <= 0) continue;
    const x = cw * (.14 + i * .15), y = chh * (.78 - i * .11);
    dxBox(x, y, cw * .14, chh * .07, i === 4 ? GREEN : BLUE, a * t);
  }
  const climb = ramp(P, at('learn', .2), at('learn', .9));
  const fx = cw * (.2 + .58 * climb), fy = chh * (.74 - .42 * climb);
  dxFigure(fx, fy, fs(2.4), '#e8e2d0', a);
  text('INCREMENTAL STEPS', cw / 2, chh * .22, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('LEARN BY DOING', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('SMALL STEPS, REAL CODE', fs(3), fs(4.5), { size: 3, a });
}
function sDecide(P) {
  const a = win(P, at('decide', 0), at('decide', .25), at('magical', 0), at('magical', .25)); if (a <= 0) return;
  dxBg('#141c26', DEEP);
  // fork: one path chosen, control kept
  dxArrow(cw * .14, chh * .6, cw * .45, chh * .6, BLUE, a, 3);
  dxArrow(cw * .45, chh * .6, cw * .8, chh * .42, GREEN, a, 3.5);
  ctx.globalAlpha = a * .5; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .45, chh * .6); ctx.lineTo(cw * .8, chh * .78); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  dot(cw * .45, chh * .6, fs(1.8), AMBER, a);
  text('DECIDED FOR YOU', cw * .82, chh * .38, { size: 2.6, align: 'center', fill: GREEN, a });
  text('FINAL SAY: YOURS', cw * .82, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  // fog clearing
  const clear = ramp(P, at('decide', .3), at('decide', .9));
  ctx.globalAlpha = a * (1 - clear) * .5; ctx.fillStyle = PALE;
  ctx.fillRect(cw * .55, chh * .2, cw * .4, chh * .16); ctx.globalAlpha = 1;
  text('NO ONE LEFT HANGING', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DEFAULTS + FINAL SAY', fs(3), fs(4.5), { size: 3, a });
}
function sMagical(P) {
  const a = ramp(P, at('magical', 0), at('magical', .3)); if (a <= 0) return;
  dxBg('#101a24', '#0d1512');
  const wx = cw * .2, wy = chh * .26, ww = cw * .6, wh = chh * .42;
  dxWindow(wx, wy, ww, wh, a);
  for (let i = 0; i < 4; i++) {
    dxBox(wx + fs(2.5), wy + fs(4.5) + i * fs(2.6), ww * (.7 - i * .08), fs(1.1), i % 2 ? GREEN : PALE, a * .85);
  }
  const spark = ramp(P, at('magical', .25), at('magical', .8));
  dxSparkle(wx + ww * .85, wy + fs(5), fs(2) * spark, AMBER, a * spark);
  dxSparkle(wx + ww * .12, wy + wh * .8, fs(1.6) * spark, AMBER, a * spark);
  // speed bumps flattening
  const flat = ramp(P, at('magical', .4), at('magical', .95));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .08, chh * .86);
  ctx.quadraticCurveTo(cw * .3, chh * (.86 - .1 * (1 - flat)), cw * .5, chh * .86);
  ctx.quadraticCurveTo(cw * .7, chh * (.86 - .1 * (1 - flat)), cw * .92, chh * .86); ctx.stroke(); ctx.globalAlpha = 1;
  text('CODE IN CONTEXT · MAGIC MOMENTS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
}

scrollStory(P => {
  sDone(P); sWhy(P); sTraits(P); sMindset(P); sMeasure(P);
  sJourneys(P); sFast(P); sLearn(P); sDecide(P); sMagical(P);
  paperTop(.6);
});
