/* story.js — Software Engineering - The Soft Parts, Technical Complexity: one scene per step, drawn from P alone. */
'use strict';
const SKY = '#141a12', DEEP = '#0a0f14', BLUE = '#5aa2ff', AMBER = '#e8b34b', GREY = '#8a94a0', GREEN = '#4e9a51', PALE = '#d8d8d2', RED = '#d95f4b';

function spBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function spFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function spBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function spArrow(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath(); ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - Math.cos(ang - .5) * fs(1.6), y2 - Math.sin(ang - .5) * fs(1.6));
  ctx.lineTo(x2 - Math.cos(ang + .5) * fs(1.6), y2 - Math.sin(ang + .5) * fs(1.6));
  ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1;
}
function spCheck(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .22); ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.lineTo(x - s * .3, y + s * .7); ctx.lineTo(x + s, y - s * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function spGauge(x, y, r, t, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.arc(x, y, r, Math.PI * .85, Math.PI * 2.15); ctx.stroke();
  const ang = Math.PI * .85 + t * Math.PI * 1.3;
  ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .85, y + Math.sin(ang) * r * .85); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y, fs(.7), col, a);
}
function spWindow(x, y, w, h, a) {
  spBox(x, y, w, h, '#16202b', a);
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  dot(x + fs(1.6), y + fs(1.6), fs(.55), RED, a); dot(x + fs(3.2), y + fs(1.6), fs(.55), AMBER, a); dot(x + fs(4.8), y + fs(1.6), fs(.55), GREEN, a);
}

function sSpecific(P) {
  const a = win(P, at('specific', 0), at('specific', .25), at('yagni', 0), at('yagni', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const items = ["SPECIFIC", "A LITTLE GENERIC", "JUDGMENT", "DELETABLE"];
  const cols = [BLUE, GREEN, AMBER, PALE];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('specific', .15 + i * .12), at('specific', .35 + i * .12)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 2) * .42), y = chh * (.34 + Math.floor(i / 2) * .22);
    spBox(x, y, cw * .36, chh * .14, '#1b2836', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i % 4]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .36, chh * .14); ctx.globalAlpha = 1;
    text(items[i], x + cw * .18, y + chh * .085, { size: 2.5, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("A LITTLE GENERIC, ON PURPOSE", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("SPECIFIC FIRST", fs(3), fs(4.5), { size: 3, a });
}
function sYagni(P) {
  const a = win(P, at('yagni', 0), at('yagni', .25), at('deep', 0), at('deep', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const t = ramp(P, at('yagni', .2), at('yagni', .85));
  spGauge(cw * .32, chh * .52, fs(8.5), t, t > .6 ? GREEN : AMBER, a);
  spGauge(cw * .7, chh * .52, fs(8.5), (1 - t) * .8, RED, a);
  text('MORE OF THIS', cw * .32, chh * .78, { size: 2.7, align: 'center', fill: GREEN, a });
  text('LESS OF THIS', cw * .7, chh * .78, { size: 2.7, align: 'center', fill: RED, a });
  text("SIMPLEST THING THAT WORKS", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("YAGNI AND AHA", fs(3), fs(4.5), { size: 3, a });
}
function sDeep(P) {
  const a = win(P, at('deep', 0), at('deep', .25), at('legacy', 0), at('legacy', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const wx = cw * .22, wy = chh * .28, ww = cw * .56, wh = chh * .44;
  spWindow(wx, wy, ww, wh, a);
  const lines = ramp(P, at('deep', .2), at('deep', .7));
  for (let i = 0; i < 4; i++) {
    const t = clamp(lines * 4 - i); if (t <= 0) continue;
    spBox(wx + fs(2.5), wy + fs(4.5) + i * fs(2.6), ww * (.68 - i * .1) * t, fs(1.1), i % 2 ? BLUE : PALE, a * .85);
  }
  const done = ramp(P, at('deep', .55), at('deep', .85));
  ring(wx + ww * .82, wy + wh * .62, fs(3.4), GREEN, 3, a * done);
  spCheck(wx + ww * .82, wy + wh * .62, fs(2), GREEN, a * done);
  text("SMALL INTERFACE, DEEP INSIDE", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("DEEP MODULES", fs(3), fs(4.5), { size: 3, a });
}
function sLegacy(P) {
  const a = win(P, at('legacy', 0), at('legacy', .25), at('greenfield', 0), at('greenfield', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const stages = ["RESPECT", "EXAMINE", "KEEP", "REMOVE"];
  const grow = ramp(P, at('legacy', .2), at('legacy', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .07, chh * .55); ctx.lineTo(cw * .07 + cw * .86 * grow, chh * .55); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < stages.length; i++) {
    const t = ramp(P, at('legacy', .2 + i * .15), at('legacy', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.12 + i * .25);
    dot(x, chh * .55, fs(1.6), i === stages.length - 1 ? GREEN : BLUE, a * t);
    text(stages[i], x, chh * (i % 2 ? .72 : .4), { size: 2.4, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("KEEP THE GOOD, REMOVE THE BAD", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("LEGACY CODE", fs(3), fs(4.5), { size: 3, a });
}
function sGreenfield(P) {
  const a = win(P, at('greenfield', 0), at('greenfield', .25), at('done', 0), at('done', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const climb = ramp(P, at('greenfield', .2), at('greenfield', .9));
  for (let i = 0; i < 5; i++) {
    const t = clamp(climb * 5 - i); if (t <= 0) continue;
    const x = cw * (.12 + i * .16), y = chh * (.78 - i * .11);
    spBox(x, y, cw * .14, chh * .06, i === 4 ? GREEN : BLUE, a * t);
  }
  spFigure(cw * (.12 + climb * .64), chh * (.7 - climb * .44), fs(2.2), '#e8e2d0', a);
  text("FAIL FAST, LEARN EARLY", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("GREEN FIELD", fs(3), fs(4.5), { size: 3, a });
}
function sDone(P) {
  const a = win(P, at('done', 0), at('done', .25), at('phased', 0), at('phased', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const items = ["REVIEWED", "TESTED", "DOCUMENTED", "MONITORED"];
  const cols = [BLUE, GREEN, AMBER, PALE];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('done', .15 + i * .12), at('done', .35 + i * .12)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 2) * .42), y = chh * (.34 + Math.floor(i / 2) * .22);
    spBox(x, y, cw * .36, chh * .14, '#1b2836', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i % 4]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .36, chh * .14); ctx.globalAlpha = 1;
    text(items[i], x + cw * .18, y + chh * .085, { size: 2.5, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("ALIGN BEFORE YOU BUILD", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("DEFINITION OF DONE", fs(3), fs(4.5), { size: 3, a });
}
function sPhased(P) {
  const a = win(P, at('phased', 0), at('phased', .25), at('debug', 0), at('debug', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const stages = ["SLICE 1", "FEEDBACK", "SLICE 2", "FULL LAUNCH"];
  const grow = ramp(P, at('phased', .2), at('phased', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .07, chh * .55); ctx.lineTo(cw * .07 + cw * .86 * grow, chh * .55); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < stages.length; i++) {
    const t = ramp(P, at('phased', .2 + i * .15), at('phased', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.12 + i * .25);
    dot(x, chh * .55, fs(1.6), i === stages.length - 1 ? GREEN : BLUE, a * t);
    text(stages[i], x, chh * (i % 2 ? .72 : .4), { size: 2.4, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("SMALL SLICES, SMALL BLAST RADIUS", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("PHASED ROLLOUTS", fs(3), fs(4.5), { size: 3, a });
}
function sDebug(P) {
  const a = win(P, at('debug', 0), at('debug', .25), at('hypothesis', 0), at('hypothesis', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const wx = cw * .22, wy = chh * .28, ww = cw * .56, wh = chh * .44;
  spWindow(wx, wy, ww, wh, a);
  const lines = ramp(P, at('debug', .2), at('debug', .7));
  for (let i = 0; i < 4; i++) {
    const t = clamp(lines * 4 - i); if (t <= 0) continue;
    spBox(wx + fs(2.5), wy + fs(4.5) + i * fs(2.6), ww * (.68 - i * .1) * t, fs(1.1), i % 2 ? BLUE : PALE, a * .85);
  }
  const done = ramp(P, at('debug', .55), at('debug', .85));
  ring(wx + ww * .82, wy + wh * .62, fs(3.4), GREEN, 3, a * done);
  spCheck(wx + ww * .82, wy + wh * .62, fs(2), GREEN, a * done);
  text("READ THE ERROR FIRST", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("SYSTEMATIC DEBUGGING", fs(3), fs(4.5), { size: 3, a });
}
function sHypothesis(P) {
  const a = ramp(P, at('hypothesis', 0), at('hypothesis', .3)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const t = ramp(P, at('hypothesis', .2), at('hypothesis', .85));
  spGauge(cw * .32, chh * .52, fs(8.5), t, t > .6 ? GREEN : AMBER, a);
  spGauge(cw * .7, chh * .52, fs(8.5), (1 - t) * .8, RED, a);
  text('MORE OF THIS', cw * .32, chh * .78, { size: 2.7, align: 'center', fill: GREEN, a });
  text('LESS OF THIS', cw * .7, chh * .78, { size: 2.7, align: 'center', fill: RED, a });
  text("ONE VARIABLE AT A TIME", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("HYPOTHESIS, THEN EVIDENCE", fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sSpecific(P); sYagni(P); sDeep(P); sLegacy(P); sGreenfield(P); sDone(P); sPhased(P); sDebug(P); sHypothesis(P);
  paperTop(.6);
});
