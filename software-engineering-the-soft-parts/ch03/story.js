/* story.js — Software Engineering - The Soft Parts, A 2025 Essay: Ten Lessons: one scene per step, drawn from P alone. */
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

function sAnniversary(P) {
  const a = win(P, at('anniversary', 0), at('anniversary', .25), at('learn', 0), at('learn', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const stages = ["YEAR 1", "GROWTH", "LEADERSHIP", "TEN LESSONS"];
  const grow = ramp(P, at('anniversary', .2), at('anniversary', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .07, chh * .55); ctx.lineTo(cw * .07 + cw * .86 * grow, chh * .55); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < stages.length; i++) {
    const t = ramp(P, at('anniversary', .2 + i * .15), at('anniversary', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.12 + i * .25);
    dot(x, chh * .55, fs(1.6), i === stages.length - 1 ? GREEN : BLUE, a * t);
    text(stages[i], x, chh * (i % 2 ? .72 : .4), { size: 2.4, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("WHAT SURVIVED", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("TWELVE YEARS, TEN LESSONS", fs(3), fs(4.5), { size: 3, a });
}
function sLearn(P) {
  const a = win(P, at('learn', 0), at('learn', .25), at('users', 0), at('users', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const items = ["CURIOUS", "WRITE", "ADMIT GAPS", "GROW"];
  const cols = [BLUE, GREEN, AMBER, PALE];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('learn', .15 + i * .12), at('learn', .35 + i * .12)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 2) * .42), y = chh * (.34 + Math.floor(i / 2) * .22);
    spBox(x, y, cw * .36, chh * .14, '#1b2836', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i % 4]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .36, chh * .14); ctx.globalAlpha = 1;
    text(items[i], x + cw * .18, y + chh * .085, { size: 2.5, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("WRITE TO UNDERSTAND", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("LESSON 1 \u00b7 LEARN FOREVER", fs(3), fs(4.5), { size: 3, a });
}
function sUsers(P) {
  const a = win(P, at('users', 0), at('users', .25), at('collab', 0), at('collab', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const rise = ramp(P, at('users', .2), at('users', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .2), y = chh * (.72 - rise * .08 * (i % 2));
    spFigure(x, y, fs(2.4), i % 2 ? '#e8e2d0' : BLUE, a);
  }
  spArrow(cw * .18, chh * .3, cw * .18 + cw * .64 * rise, chh * .3, GREEN, a * rise, 3);
  ring(cw * .5, chh * .52, fs(4 + 5 * rise), AMBER, 2, a * rise);
  text("EMPATHY BEFORE CODE", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("LESSON 2 \u00b7 USERS FIRST", fs(3), fs(4.5), { size: 3, a });
}
function sCollab(P) {
  const a = win(P, at('collab', 0), at('collab', .25), at('start', 0), at('start', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const rise = ramp(P, at('collab', .2), at('collab', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .2), y = chh * (.72 - rise * .08 * (i % 2));
    spFigure(x, y, fs(2.4), i % 2 ? '#e8e2d0' : BLUE, a);
  }
  spArrow(cw * .18, chh * .3, cw * .18 + cw * .64 * rise, chh * .3, GREEN, a * rise, 3);
  ring(cw * .5, chh * .52, fs(4 + 5 * rise), AMBER, 2, a * rise);
  text("LIFT OTHERS, SCALE YOURSELF", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("LESSON 3 \u00b7 COLLABORATE", fs(3), fs(4.5), { size: 3, a });
}
function sStart(P) {
  const a = win(P, at('start', 0), at('start', .25), at('influence', 0), at('influence', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const climb = ramp(P, at('start', .2), at('start', .9));
  for (let i = 0; i < 5; i++) {
    const t = clamp(climb * 5 - i); if (t <= 0) continue;
    const x = cw * (.12 + i * .16), y = chh * (.78 - i * .11);
    spBox(x, y, cw * .14, chh * .06, i === 4 ? GREEN : BLUE, a * t);
  }
  spFigure(cw * (.12 + climb * .64), chh * (.7 - climb * .44), fs(2.2), '#e8e2d0', a);
  text("EDIT A BAD PAGE, NOT A BLANK ONE", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("LESSON 4 \u00b7 JUST START", fs(3), fs(4.5), { size: 3, a });
}
function sInfluence(P) {
  const a = win(P, at('influence', 0), at('influence', .25), at('strategy', 0), at('strategy', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const stages = ["LISTEN", "TAILOR", "DELIVER", "CREDIT"];
  const grow = ramp(P, at('influence', .2), at('influence', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .07, chh * .55); ctx.lineTo(cw * .07 + cw * .86 * grow, chh * .55); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < stages.length; i++) {
    const t = ramp(P, at('influence', .2 + i * .15), at('influence', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.12 + i * .25);
    dot(x, chh * .55, fs(1.6), i === stages.length - 1 ? GREEN : BLUE, a * t);
    text(stages[i], x, chh * (i % 2 ? .72 : .4), { size: 2.4, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("TRUST, NOT MANIPULATION", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("LESSON 5 \u00b7 INFLUENCE", fs(3), fs(4.5), { size: 3, a });
}
function sStrategy(P) {
  const a = win(P, at('strategy', 0), at('strategy', .25), at('control', 0), at('control', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const wx = cw * .22, wy = chh * .28, ww = cw * .56, wh = chh * .44;
  spWindow(wx, wy, ww, wh, a);
  const lines = ramp(P, at('strategy', .2), at('strategy', .7));
  for (let i = 0; i < 4; i++) {
    const t = clamp(lines * 4 - i); if (t <= 0) continue;
    spBox(wx + fs(2.5), wy + fs(4.5) + i * fs(2.6), ww * (.68 - i * .1) * t, fs(1.1), i % 2 ? BLUE : PALE, a * .85);
  }
  const done = ramp(P, at('strategy', .55), at('strategy', .85));
  ring(wx + ww * .82, wy + wh * .62, fs(3.4), GREEN, 3, a * done);
  spCheck(wx + ww * .82, wy + wh * .62, fs(2), GREEN, a * done);
  text("OUTCOMES OVER OUTPUTS", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("LESSON 6 \u00b7 THINK STRATEGICALLY", fs(3), fs(4.5), { size: 3, a });
}
function sControl(P) {
  const a = win(P, at('control', 0), at('control', .25), at('clarity', 0), at('clarity', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const t = ramp(P, at('control', .2), at('control', .85));
  spGauge(cw * .32, chh * .52, fs(8.5), t, t > .6 ? GREEN : AMBER, a);
  spGauge(cw * .7, chh * .52, fs(8.5), (1 - t) * .8, RED, a);
  text('MORE OF THIS', cw * .32, chh * .78, { size: 2.7, align: 'center', fill: GREEN, a });
  text('LESS OF THIS', cw * .7, chh * .78, { size: 2.7, align: 'center', fill: RED, a });
  text("SMALL STEPS, REAL MOMENTUM", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("LESSON 7 \u00b7 YOUR SPHERE", fs(3), fs(4.5), { size: 3, a });
}
function sClarity(P) {
  const a = win(P, at('clarity', 0), at('clarity', .25), at('bridges', 0), at('bridges', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const items = ["AUDIENCE", "SIMPLE WORDS", "WHY, NOT WHAT", "LISTEN"];
  const cols = [BLUE, GREEN, AMBER, PALE];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('clarity', .15 + i * .12), at('clarity', .35 + i * .12)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 2) * .42), y = chh * (.34 + Math.floor(i / 2) * .22);
    spBox(x, y, cw * .36, chh * .14, '#1b2836', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i % 4]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .36, chh * .14); ctx.globalAlpha = 1;
    text(items[i], x + cw * .18, y + chh * .085, { size: 2.5, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("DISTILL COMPLEXITY", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("LESSON 8 \u00b7 CLARITY", fs(3), fs(4.5), { size: 3, a });
}
function sBridges(P) {
  const a = win(P, at('bridges', 0), at('bridges', .25), at('wellbeing', 0), at('wellbeing', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const rise = ramp(P, at('bridges', .2), at('bridges', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .2), y = chh * (.72 - rise * .08 * (i % 2));
    spFigure(x, y, fs(2.4), i % 2 ? '#e8e2d0' : BLUE, a);
  }
  spArrow(cw * .18, chh * .3, cw * .18 + cw * .64 * rise, chh * .3, GREEN, a * rise, 3);
  ring(cw * .5, chh * .52, fs(4 + 5 * rise), AMBER, 2, a * rise);
  text("WORK AT THE INTERSECTIONS", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("LESSON 9 \u00b7 BRIDGES", fs(3), fs(4.5), { size: 3, a });
}
function sWellbeing(P) {
  const a = ramp(P, at('wellbeing', 0), at('wellbeing', .3)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const t = ramp(P, at('wellbeing', .2), at('wellbeing', .85));
  spGauge(cw * .32, chh * .52, fs(8.5), t, t > .6 ? GREEN : AMBER, a);
  spGauge(cw * .7, chh * .52, fs(8.5), (1 - t) * .8, RED, a);
  text('MORE OF THIS', cw * .32, chh * .78, { size: 2.7, align: 'center', fill: GREEN, a });
  text('LESS OF THIS', cw * .7, chh * .78, { size: 2.7, align: 'center', fill: RED, a });
  text("RENEW ON PURPOSE", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("LESSON 10 \u00b7 WELL-BEING", fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sAnniversary(P); sLearn(P); sUsers(P); sCollab(P); sStart(P); sInfluence(P); sStrategy(P); sControl(P); sClarity(P); sBridges(P); sWellbeing(P);
  paperTop(.6);
});
