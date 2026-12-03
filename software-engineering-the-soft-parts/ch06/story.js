/* story.js — Software Engineering - The Soft Parts, Communication: one scene per step, drawn from P alone. */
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

function sDocs(P) {
  const a = win(P, at('docs', 0), at('docs', .25), at('process', 0), at('process', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const wx = cw * .22, wy = chh * .28, ww = cw * .56, wh = chh * .44;
  spWindow(wx, wy, ww, wh, a);
  const lines = ramp(P, at('docs', .2), at('docs', .7));
  for (let i = 0; i < 4; i++) {
    const t = clamp(lines * 4 - i); if (t <= 0) continue;
    spBox(wx + fs(2.5), wy + fs(4.5) + i * fs(2.6), ww * (.68 - i * .1) * t, fs(1.1), i % 2 ? BLUE : PALE, a * .85);
  }
  const done = ramp(P, at('docs', .55), at('docs', .85));
  ring(wx + ww * .82, wy + wh * .62, fs(3.4), GREEN, 3, a * done);
  spCheck(wx + ww * .82, wy + wh * .62, fs(2), GREEN, a * done);
  text("WRITE TO THINK", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("DESIGN DOCS", fs(3), fs(4.5), { size: 3, a });
}
function sProcess(P) {
  const a = win(P, at('process', 0), at('process', .25), at('pillars', 0), at('pillars', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const stages = ["DISCUSS", "DRAFT", "REVIEW", "COMPARE"];
  const grow = ramp(P, at('process', .2), at('process', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .07, chh * .55); ctx.lineTo(cw * .07 + cw * .86 * grow, chh * .55); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < stages.length; i++) {
    const t = ramp(P, at('process', .2 + i * .15), at('process', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.12 + i * .25);
    dot(x, chh * .55, fs(1.6), i === stages.length - 1 ? GREEN : BLUE, a * t);
    text(stages[i], x, chh * (i % 2 ? .72 : .4), { size: 2.4, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("DRAFT, REVIEW, COMPARE", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("THE DOC PROCESS", fs(3), fs(4.5), { size: 3, a });
}
function sPillars(P) {
  const a = win(P, at('pillars', 0), at('pillars', .25), at('tailor', 0), at('tailor', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const rise = ramp(P, at('pillars', .2), at('pillars', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .2), y = chh * (.72 - rise * .08 * (i % 2));
    spFigure(x, y, fs(2.4), i % 2 ? '#e8e2d0' : BLUE, a);
  }
  spArrow(cw * .18, chh * .3, cw * .18 + cw * .64 * rise, chh * .3, GREEN, a * rise, 3);
  ring(cw * .5, chh * .52, fs(4 + 5 * rise), AMBER, 2, a * rise);
  text("MORE SENIOR, MORE COMMUNICATION", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("A CRITICAL PILLAR", fs(3), fs(4.5), { size: 3, a });
}
function sTailor(P) {
  const a = win(P, at('tailor', 0), at('tailor', .25), at('kind', 0), at('kind', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const items = ["BUSINESS", "MANAGEMENT", "DECIDERS", "TEAM"];
  const cols = [BLUE, GREEN, AMBER, PALE];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('tailor', .15 + i * .12), at('tailor', .35 + i * .12)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 2) * .42), y = chh * (.34 + Math.floor(i / 2) * .22);
    spBox(x, y, cw * .36, chh * .14, '#1b2836', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i % 4]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .36, chh * .14); ctx.globalAlpha = 1;
    text(items[i], x + cw * .18, y + chh * .085, { size: 2.5, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("SPEAK THEIR LANGUAGE", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("TAILOR THE MESSAGE", fs(3), fs(4.5), { size: 3, a });
}
function sKind(P) {
  const a = win(P, at('kind', 0), at('kind', .25), at('no', 0), at('no', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const rise = ramp(P, at('kind', .2), at('kind', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .2), y = chh * (.72 - rise * .08 * (i % 2));
    spFigure(x, y, fs(2.4), i % 2 ? '#e8e2d0' : BLUE, a);
  }
  spArrow(cw * .18, chh * .3, cw * .18 + cw * .64 * rise, chh * .3, GREEN, a * rise, 3);
  ring(cw * .5, chh * .52, fs(4 + 5 * rise), AMBER, 2, a * rise);
  text("SAY THE GOOD THINGS OUT LOUD", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("KINDNESS IS A SUPERPOWER", fs(3), fs(4.5), { size: 3, a });
}
function sNo(P) {
  const a = win(P, at('no', 0), at('no', .25), at('admit', 0), at('admit', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const t = ramp(P, at('no', .2), at('no', .85));
  spGauge(cw * .32, chh * .52, fs(8.5), t, t > .6 ? GREEN : AMBER, a);
  spGauge(cw * .7, chh * .52, fs(8.5), (1 - t) * .8, RED, a);
  text('MORE OF THIS', cw * .32, chh * .78, { size: 2.7, align: 'center', fill: GREEN, a });
  text('LESS OF THIS', cw * .7, chh * .78, { size: 2.7, align: 'center', fill: RED, a });
  text("NO BEATS OVERCOMMITTING", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("THE POWER OF NO", fs(3), fs(4.5), { size: 3, a });
}
function sAdmit(P) {
  const a = win(P, at('admit', 0), at('admit', .25), at('share', 0), at('share', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const climb = ramp(P, at('admit', .2), at('admit', .9));
  for (let i = 0; i < 5; i++) {
    const t = clamp(climb * 5 - i); if (t <= 0) continue;
    const x = cw * (.12 + i * .16), y = chh * (.78 - i * .11);
    spBox(x, y, cw * .14, chh * .06, i === 4 ? GREEN : BLUE, a * t);
  }
  spFigure(cw * (.12 + climb * .64), chh * (.7 - climb * .44), fs(2.2), '#e8e2d0', a);
  text("ASK, EVEN DOWNWARD", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("ADMIT THE GAP", fs(3), fs(4.5), { size: 3, a });
}
function sShare(P) {
  const a = win(P, at('share', 0), at('share', .25), at('flex', 0), at('flex', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const rise = ramp(P, at('share', .2), at('share', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .2), y = chh * (.72 - rise * .08 * (i % 2));
    spFigure(x, y, fs(2.4), i % 2 ? '#e8e2d0' : BLUE, a);
  }
  spArrow(cw * .18, chh * .3, cw * .18 + cw * .64 * rise, chh * .3, GREEN, a * rise, 3);
  ring(cw * .5, chh * .52, fs(4 + 5 * rise), AMBER, 2, a * rise);
  text("SAFETY BEFORE CANDOR", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("SHARE THE FLOOR", fs(3), fs(4.5), { size: 3, a });
}
function sFlex(P) {
  const a = win(P, at('flex', 0), at('flex', .25), at('record', 0), at('record', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const wx = cw * .22, wy = chh * .28, ww = cw * .56, wh = chh * .44;
  spWindow(wx, wy, ww, wh, a);
  const lines = ramp(P, at('flex', .2), at('flex', .7));
  for (let i = 0; i < 4; i++) {
    const t = clamp(lines * 4 - i); if (t <= 0) continue;
    spBox(wx + fs(2.5), wy + fs(4.5) + i * fs(2.6), ww * (.68 - i * .1) * t, fs(1.1), i % 2 ? BLUE : PALE, a * .85);
  }
  const done = ramp(P, at('flex', .55), at('flex', .85));
  ring(wx + ww * .82, wy + wh * .62, fs(3.4), GREEN, 3, a * done);
  spCheck(wx + ww * .82, wy + wh * .62, fs(2), GREEN, a * done);
  text("TRUTH OVER EGO", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("STRONG OPINIONS, WEAKLY HELD", fs(3), fs(4.5), { size: 3, a });
}
function sRecord(P) {
  const a = win(P, at('record', 0), at('record', .25), at('faith', 0), at('faith', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const items = ["AGREED", "OWNER", "DEADLINE", "CONTEXT"];
  const cols = [BLUE, GREEN, AMBER, PALE];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('record', .15 + i * .12), at('record', .35 + i * .12)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 2) * .42), y = chh * (.34 + Math.floor(i / 2) * .22);
    spBox(x, y, cw * .36, chh * .14, '#1b2836', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i % 4]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .36, chh * .14); ctx.globalAlpha = 1;
    text(items[i], x + cw * .18, y + chh * .085, { size: 2.5, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("IF IT MATTERED, WRITE IT DOWN", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("KEEP A RECORD", fs(3), fs(4.5), { size: 3, a });
}
function sFaith(P) {
  const a = ramp(P, at('faith', 0), at('faith', .3)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const stages = ["LISTEN", "ASK", "ASSUME WELL", "FIX SYSTEMS"];
  const grow = ramp(P, at('faith', .2), at('faith', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .07, chh * .55); ctx.lineTo(cw * .07 + cw * .86 * grow, chh * .55); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < stages.length; i++) {
    const t = ramp(P, at('faith', .2 + i * .15), at('faith', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.12 + i * .25);
    dot(x, chh * .55, fs(1.6), i === stages.length - 1 ? GREEN : BLUE, a * t);
    text(stages[i], x, chh * (i % 2 ? .72 : .4), { size: 2.4, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("ASSUME CONTEXT, NOT MALICE", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("GOOD FAITH", fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sDocs(P); sProcess(P); sPillars(P); sTailor(P); sKind(P); sNo(P); sAdmit(P); sShare(P); sFlex(P); sRecord(P); sFaith(P);
  paperTop(.6);
});
