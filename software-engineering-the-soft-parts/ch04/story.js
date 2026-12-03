/* story.js — Software Engineering - The Soft Parts, Learning New Things: one scene per step, drawn from P alone. */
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

function sPrinciples(P) {
  const a = win(P, at('principles', 0), at('principles', .25), at('mastery', 0), at('mastery', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const climb = ramp(P, at('principles', .2), at('principles', .9));
  for (let i = 0; i < 5; i++) {
    const t = clamp(climb * 5 - i); if (t <= 0) continue;
    const x = cw * (.12 + i * .16), y = chh * (.78 - i * .11);
    spBox(x, y, cw * .14, chh * .06, i === 4 ? GREEN : BLUE, a * t);
  }
  spFigure(cw * (.12 + climb * .64), chh * (.7 - climb * .44), fs(2.2), '#e8e2d0', a);
  text("BREAK IT DOWN", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("FIRST PRINCIPLES", fs(3), fs(4.5), { size: 3, a });
}
function sMastery(P) {
  const a = win(P, at('mastery', 0), at('mastery', .25), at('problemspace', 0), at('problemspace', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const t = ramp(P, at('mastery', .2), at('mastery', .85));
  spGauge(cw * .32, chh * .52, fs(8.5), t, t > .6 ? GREEN : AMBER, a);
  spGauge(cw * .7, chh * .52, fs(8.5), (1 - t) * .8, RED, a);
  text('MORE OF THIS', cw * .32, chh * .78, { size: 2.7, align: 'center', fill: GREEN, a });
  text('LESS OF THIS', cw * .7, chh * .78, { size: 2.7, align: 'center', fill: RED, a });
  text("VALUE SHIPPED, NOT HOURS FILLED", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("MASTERY", fs(3), fs(4.5), { size: 3, a });
}
function sProblemspace(P) {
  const a = win(P, at('problemspace', 0), at('problemspace', .25), at('critical', 0), at('critical', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const rise = ramp(P, at('problemspace', .2), at('problemspace', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .2), y = chh * (.72 - rise * .08 * (i % 2));
    spFigure(x, y, fs(2.4), i % 2 ? '#e8e2d0' : BLUE, a);
  }
  spArrow(cw * .18, chh * .3, cw * .18 + cw * .64 * rise, chh * .3, GREEN, a * rise, 3);
  ring(cw * .5, chh * .52, fs(4 + 5 * rise), AMBER, 2, a * rise);
  text("KNOW THE HUMANS", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("PROBLEM SPACE", fs(3), fs(4.5), { size: 3, a });
}
function sCritical(P) {
  const a = win(P, at('critical', 0), at('critical', .25), at('correlation', 0), at('correlation', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const items = ["RIGHT PROBLEM?", "ROOT CAUSE?", "EVIDENCE?", "GOOD ENOUGH?"];
  const cols = [BLUE, GREEN, AMBER, PALE];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('critical', .15 + i * .12), at('critical', .35 + i * .12)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 2) * .42), y = chh * (.34 + Math.floor(i / 2) * .22);
    spBox(x, y, cw * .36, chh * .14, '#1b2836', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i % 4]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .36, chh * .14); ctx.globalAlpha = 1;
    text(items[i], x + cw * .18, y + chh * .085, { size: 2.5, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("THINKING ON PURPOSE", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("CRITICAL THINKING", fs(3), fs(4.5), { size: 3, a });
}
function sCorrelation(P) {
  const a = win(P, at('correlation', 0), at('correlation', .25), at('base', 0), at('base', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const wx = cw * .22, wy = chh * .28, ww = cw * .56, wh = chh * .44;
  spWindow(wx, wy, ww, wh, a);
  const lines = ramp(P, at('correlation', .2), at('correlation', .7));
  for (let i = 0; i < 4; i++) {
    const t = clamp(lines * 4 - i); if (t <= 0) continue;
    spBox(wx + fs(2.5), wy + fs(4.5) + i * fs(2.6), ww * (.68 - i * .1) * t, fs(1.1), i % 2 ? BLUE : PALE, a * .85);
  }
  const done = ramp(P, at('correlation', .55), at('correlation', .85));
  ring(wx + ww * .82, wy + wh * .62, fs(3.4), GREEN, 3, a * done);
  spCheck(wx + ww * .82, wy + wh * .62, fs(2), GREEN, a * done);
  text("QUESTION YOUR OWN THINKING", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("CORRELATION IS NOT CAUSATION", fs(3), fs(4.5), { size: 3, a });
}
function sBase(P) {
  const a = win(P, at('base', 0), at('base', .25), at('layers', 0), at('layers', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const items = ["DATA STRUCTURES", "ALGORITHMS", "ARCHITECTURE", "PERFORMANCE"];
  const cols = [BLUE, GREEN, AMBER, PALE];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('base', .15 + i * .12), at('base', .35 + i * .12)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 2) * .42), y = chh * (.34 + Math.floor(i / 2) * .22);
    spBox(x, y, cw * .36, chh * .14, '#1b2836', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i % 4]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .36, chh * .14); ctx.globalAlpha = 1;
    text(items[i], x + cw * .18, y + chh * .085, { size: 2.5, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("FUNDAMENTALS TRANSFER", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("A STRONG BASE", fs(3), fs(4.5), { size: 3, a });
}
function sLayers(P) {
  const a = win(P, at('layers', 0), at('layers', .25), at('efficiency', 0), at('efficiency', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const stages = ["MACRO", "MICRO", "TRANSFER", "EFFECTIVE"];
  const grow = ramp(P, at('layers', .2), at('layers', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .07, chh * .55); ctx.lineTo(cw * .07 + cw * .86 * grow, chh * .55); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < stages.length; i++) {
    const t = ramp(P, at('layers', .2 + i * .15), at('layers', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.12 + i * .25);
    dot(x, chh * .55, fs(1.6), i === stages.length - 1 ? GREEN : BLUE, a * t);
    text(stages[i], x, chh * (i % 2 ? .72 : .4), { size: 2.4, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("CONCEPTS TRAVEL, SYNTAX DOES NOT", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("MACRO AND MICRO", fs(3), fs(4.5), { size: 3, a });
}
function sEfficiency(P) {
  const a = win(P, at('efficiency', 0), at('efficiency', .25), at('user', 0), at('user', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const t = ramp(P, at('efficiency', .2), at('efficiency', .85));
  spGauge(cw * .32, chh * .52, fs(8.5), t, t > .6 ? GREEN : AMBER, a);
  spGauge(cw * .7, chh * .52, fs(8.5), (1 - t) * .8, RED, a);
  text('MORE OF THIS', cw * .32, chh * .78, { size: 2.7, align: 'center', fill: GREEN, a });
  text('LESS OF THIS', cw * .7, chh * .78, { size: 2.7, align: 'center', fill: RED, a });
  text("KNOW WHEN NOT TO USE IT", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("EFFICIENCY AND CHOICE", fs(3), fs(4.5), { size: 3, a });
}
function sUser(P) {
  const a = win(P, at('user', 0), at('user', .25), at('boring', 0), at('boring', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const rise = ramp(P, at('user', .2), at('user', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .2), y = chh * (.72 - rise * .08 * (i % 2));
    spFigure(x, y, fs(2.4), i % 2 ? '#e8e2d0' : BLUE, a);
  }
  spArrow(cw * .18, chh * .3, cw * .18 + cw * .64 * rise, chh * .3, GREEN, a * rise, 3);
  ring(cw * .5, chh * .52, fs(4 + 5 * rise), AMBER, 2, a * rise);
  text("WORK BACKWARD FROM EXPERIENCE", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("USER FIRST", fs(3), fs(4.5), { size: 3, a });
}
function sBoring(P) {
  const a = win(P, at('boring', 0), at('boring', .25), at('curious', 0), at('curious', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const items = ["TRIED", "TESTED", "FITS", "SHIPS"];
  const cols = [BLUE, GREEN, AMBER, PALE];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('boring', .15 + i * .12), at('boring', .35 + i * .12)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 2) * .42), y = chh * (.34 + Math.floor(i / 2) * .22);
    spBox(x, y, cw * .36, chh * .14, '#1b2836', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i % 4]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .36, chh * .14); ctx.globalAlpha = 1;
    text(items[i], x + cw * .18, y + chh * .085, { size: 2.5, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("FIT OVER FASHION", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("BORING TECH WINS", fs(3), fs(4.5), { size: 3, a });
}
function sCurious(P) {
  const a = win(P, at('curious', 0), at('curious', .25), at('tshaped', 0), at('tshaped', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const climb = ramp(P, at('curious', .2), at('curious', .9));
  for (let i = 0; i < 5; i++) {
    const t = clamp(climb * 5 - i); if (t <= 0) continue;
    const x = cw * (.12 + i * .16), y = chh * (.78 - i * .11);
    spBox(x, y, cw * .14, chh * .06, i === 4 ? GREEN : BLUE, a * t);
  }
  spFigure(cw * (.12 + climb * .64), chh * (.7 - climb * .44), fs(2.2), '#e8e2d0', a);
  text("WRITE WHAT YOU LEARN", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("STAY CURIOUS", fs(3), fs(4.5), { size: 3, a });
}
function sTshaped(P) {
  const a = ramp(P, at('tshaped', 0), at('tshaped', .3)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const wx = cw * .22, wy = chh * .28, ww = cw * .56, wh = chh * .44;
  spWindow(wx, wy, ww, wh, a);
  const lines = ramp(P, at('tshaped', .2), at('tshaped', .7));
  for (let i = 0; i < 4; i++) {
    const t = clamp(lines * 4 - i); if (t <= 0) continue;
    spBox(wx + fs(2.5), wy + fs(4.5) + i * fs(2.6), ww * (.68 - i * .1) * t, fs(1.1), i % 2 ? BLUE : PALE, a * .85);
  }
  const done = ramp(P, at('tshaped', .55), at('tshaped', .85));
  ring(wx + ww * .82, wy + wh * .62, fs(3.4), GREEN, 3, a * done);
  spCheck(wx + ww * .82, wy + wh * .62, fs(2), GREEN, a * done);
  text("DEEP IN ONE, BROAD IN MANY", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("T-SHAPED", fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPrinciples(P); sMastery(P); sProblemspace(P); sCritical(P); sCorrelation(P); sBase(P); sLayers(P); sEfficiency(P); sUser(P); sBoring(P); sCurious(P); sTshaped(P);
  paperTop(.6);
});
