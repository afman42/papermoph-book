/* story.js — Software Engineering - The Soft Parts, Time and Work/Life Balance: one scene per step, drawn from P alone. */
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

function sOverload(P) {
  const a = win(P, at('overload', 0), at('overload', .25), at('deep', 0), at('deep', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const t = ramp(P, at('overload', .2), at('overload', .85));
  spGauge(cw * .32, chh * .52, fs(8.5), t, t > .6 ? GREEN : AMBER, a);
  spGauge(cw * .7, chh * .52, fs(8.5), (1 - t) * .8, RED, a);
  text('MORE OF THIS', cw * .32, chh * .78, { size: 2.7, align: 'center', fill: GREEN, a });
  text('LESS OF THIS', cw * .7, chh * .78, { size: 2.7, align: 'center', fill: RED, a });
  text("PROTECT WHAT MATTERS", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("COLLABORATION OVERLOAD", fs(3), fs(4.5), { size: 3, a });
}
function sDeep(P) {
  const a = win(P, at('deep', 0), at('deep', .25), at('fracture', 0), at('fracture', .25)); if (a <= 0) return;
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
  text("ONE TASK, FULL ATTENTION", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("DEEP WORK", fs(3), fs(4.5), { size: 3, a });
}
function sFracture(P) {
  const a = win(P, at('fracture', 0), at('fracture', .25), at('eliminate', 0), at('eliminate', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const items = ["FOCUS", "NO SHARDS", "ENOUGH", "REST"];
  const cols = [BLUE, GREEN, AMBER, PALE];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('fracture', .15 + i * .12), at('fracture', .35 + i * .12)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 2) * .42), y = chh * (.34 + Math.floor(i / 2) * .22);
    spBox(x, y, cw * .36, chh * .14, '#1b2836', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i % 4]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .36, chh * .14); ctx.globalAlpha = 1;
    text(items[i], x + cw * .18, y + chh * .085, { size: 2.5, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("ENOUGH IS A SKILL", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("UNBROKEN HOURS", fs(3), fs(4.5), { size: 3, a });
}
function sEliminate(P) {
  const a = win(P, at('eliminate', 0), at('eliminate', .25), at('estimates', 0), at('estimates', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const stages = ["CUT", "SAY NO", "STOP", "REST"];
  const grow = ramp(P, at('eliminate', .2), at('eliminate', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .07, chh * .55); ctx.lineTo(cw * .07 + cw * .86 * grow, chh * .55); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < stages.length; i++) {
    const t = ramp(P, at('eliminate', .2 + i * .15), at('eliminate', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.12 + i * .25);
    dot(x, chh * .55, fs(1.6), i === stages.length - 1 ? GREEN : BLUE, a * t);
    text(stages[i], x, chh * (i % 2 ? .72 : .4), { size: 2.4, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("LESS, ON PURPOSE", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("ELIMINATE, DO NOT REARRANGE", fs(3), fs(4.5), { size: 3, a });
}
function sEstimates(P) {
  const a = win(P, at('estimates', 0), at('estimates', .25), at('cancel', 0), at('cancel', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const t = ramp(P, at('estimates', .2), at('estimates', .85));
  spGauge(cw * .32, chh * .52, fs(8.5), t, t > .6 ? GREEN : AMBER, a);
  spGauge(cw * .7, chh * .52, fs(8.5), (1 - t) * .8, RED, a);
  text('MORE OF THIS', cw * .32, chh * .78, { size: 2.7, align: 'center', fill: GREEN, a });
  text('LESS OF THIS', cw * .7, chh * .78, { size: 2.7, align: 'center', fill: RED, a });
  text("FIRST NUMBER IS A DRAFT", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("HONEST ESTIMATES", fs(3), fs(4.5), { size: 3, a });
}
function sCancel(P) {
  const a = win(P, at('cancel', 0), at('cancel', .25), at('debt', 0), at('debt', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const rise = ramp(P, at('cancel', .2), at('cancel', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .2), y = chh * (.72 - rise * .08 * (i % 2));
    spFigure(x, y, fs(2.4), i % 2 ? '#e8e2d0' : BLUE, a);
  }
  spArrow(cw * .18, chh * .3, cw * .18 + cw * .64 * rise, chh * .3, GREEN, a * rise, 3);
  ring(cw * .5, chh * .52, fs(4 + 5 * rise), AMBER, 2, a * rise);
  text("ASSUMPTIONS EXPIRE", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("CANCEL WITH CARE", fs(3), fs(4.5), { size: 3, a });
}
function sDebt(P) {
  const a = win(P, at('debt', 0), at('debt', .25), at('burnout', 0), at('burnout', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const items = ["PREVENT", "CLEAN UP", "REWARD", "MONITOR"];
  const cols = [BLUE, GREEN, AMBER, PALE];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('debt', .15 + i * .12), at('debt', .35 + i * .12)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 2) * .42), y = chh * (.34 + Math.floor(i / 2) * .22);
    spBox(x, y, cw * .36, chh * .14, '#1b2836', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i % 4]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .36, chh * .14); ctx.globalAlpha = 1;
    text(items[i], x + cw * .18, y + chh * .085, { size: 2.5, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("PREVENTION BEATS CURE", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("TECHNICAL DEBT", fs(3), fs(4.5), { size: 3, a });
}
function sBurnout(P) {
  const a = win(P, at('burnout', 0), at('burnout', .25), at('orgs', 0), at('orgs', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const t = ramp(P, at('burnout', .2), at('burnout', .85));
  spGauge(cw * .32, chh * .52, fs(8.5), t, t > .6 ? GREEN : AMBER, a);
  spGauge(cw * .7, chh * .52, fs(8.5), (1 - t) * .8, RED, a);
  text('MORE OF THIS', cw * .32, chh * .78, { size: 2.7, align: 'center', fill: GREEN, a });
  text('LESS OF THIS', cw * .7, chh * .78, { size: 2.7, align: 'center', fill: RED, a });
  text("SLOW ARRIVAL, REAL COST", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("BURNOUT", fs(3), fs(4.5), { size: 3, a });
}
function sOrgs(P) {
  const a = win(P, at('orgs', 0), at('orgs', .25), at('problems', 0), at('problems', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const stages = ["DECOUPLE", "ROOF-SHOT", "CONVERGE", "SHIP"];
  const grow = ramp(P, at('orgs', .2), at('orgs', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .07, chh * .55); ctx.lineTo(cw * .07 + cw * .86 * grow, chh * .55); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < stages.length; i++) {
    const t = ramp(P, at('orgs', .2 + i * .15), at('orgs', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.12 + i * .25);
    dot(x, chh * .55, fs(1.6), i === stages.length - 1 ? GREEN : BLUE, a * t);
    text(stages[i], x, chh * (i % 2 ? .72 : .4), { size: 2.4, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("ROOF-SHOTS OVER MOON-SHOTS", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("LARGE ORGANIZATIONS", fs(3), fs(4.5), { size: 3, a });
}
function sProblems(P) {
  const a = ramp(P, at('problems', 0), at('problems', .3)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const rise = ramp(P, at('problems', .2), at('problems', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .2), y = chh * (.72 - rise * .08 * (i % 2));
    spFigure(x, y, fs(2.4), i % 2 ? '#e8e2d0' : BLUE, a);
  }
  spArrow(cw * .18, chh * .3, cw * .18 + cw * .64 * rise, chh * .3, GREEN, a * rise, 3);
  ring(cw * .5, chh * .52, fs(4 + 5 * rise), AMBER, 2, a * rise);
  text("START FROM THE HUMAN", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("PROBLEMS OVER PROJECTS", fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sOverload(P); sDeep(P); sFracture(P); sEliminate(P); sEstimates(P); sCancel(P); sDebt(P); sBurnout(P); sOrgs(P); sProblems(P);
  paperTop(.6);
});
