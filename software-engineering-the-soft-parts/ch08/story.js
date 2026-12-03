/* story.js — Software Engineering - The Soft Parts, Effective Teams: one scene per step, drawn from P alone. */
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

function sTrust(P) {
  const a = win(P, at('trust', 0), at('trust', .25), at('speed', 0), at('speed', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const rise = ramp(P, at('trust', .2), at('trust', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .2), y = chh * (.72 - rise * .08 * (i % 2));
    spFigure(x, y, fs(2.4), i % 2 ? '#e8e2d0' : BLUE, a);
  }
  spArrow(cw * .18, chh * .3, cw * .18 + cw * .64 * rise, chh * .3, GREEN, a * rise, 3);
  ring(cw * .5, chh * .52, fs(4 + 5 * rise), AMBER, 2, a * rise);
  text("TRUST UNITES, BUREAUCRACY DIVIDES", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("TRUST FIRST", fs(3), fs(4.5), { size: 3, a });
}
function sSpeed(P) {
  const a = win(P, at('speed', 0), at('speed', .25), at('safety', 0), at('safety', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const climb = ramp(P, at('speed', .2), at('speed', .9));
  for (let i = 0; i < 5; i++) {
    const t = clamp(climb * 5 - i); if (t <= 0) continue;
    const x = cw * (.12 + i * .16), y = chh * (.78 - i * .11);
    spBox(x, y, cw * .14, chh * .06, i === 4 ? GREEN : BLUE, a * t);
  }
  spFigure(cw * (.12 + climb * .64), chh * (.7 - climb * .44), fs(2.2), '#e8e2d0', a);
  text("SMALL GESTURES, FAST TEAMS", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("TRUST COMPOUNDS", fs(3), fs(4.5), { size: 3, a });
}
function sSafety(P) {
  const a = win(P, at('safety', 0), at('safety', .25), at('business', 0), at('business', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const rise = ramp(P, at('safety', .2), at('safety', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .2), y = chh * (.72 - rise * .08 * (i % 2));
    spFigure(x, y, fs(2.4), i % 2 ? '#e8e2d0' : BLUE, a);
  }
  spArrow(cw * .18, chh * .3, cw * .18 + cw * .64 * rise, chh * .3, GREEN, a * rise, 3);
  ring(cw * .5, chh * .52, fs(4 + 5 * rise), AMBER, 2, a * rise);
  text("RISK IDEAS WITHOUT FEAR", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("PSYCHOLOGICAL SAFETY", fs(3), fs(4.5), { size: 3, a });
}
function sBusiness(P) {
  const a = win(P, at('business', 0), at('business', .25), at('people', 0), at('people', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const wx = cw * .22, wy = chh * .28, ww = cw * .56, wh = chh * .44;
  spWindow(wx, wy, ww, wh, a);
  const lines = ramp(P, at('business', .2), at('business', .7));
  for (let i = 0; i < 4; i++) {
    const t = clamp(lines * 4 - i); if (t <= 0) continue;
    spBox(wx + fs(2.5), wy + fs(4.5) + i * fs(2.6), ww * (.68 - i * .1) * t, fs(1.1), i % 2 ? BLUE : PALE, a * .85);
  }
  const done = ramp(P, at('business', .55), at('business', .85));
  ring(wx + ww * .82, wy + wh * .62, fs(3.4), GREEN, 3, a * done);
  spCheck(wx + ww * .82, wy + wh * .62, fs(2), GREEN, a * done);
  text("WHY BEFORE WHAT", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("KNOW THE BUSINESS", fs(3), fs(4.5), { size: 3, a });
}
function sPeople(P) {
  const a = win(P, at('people', 0), at('people', .25), at('northstar', 0), at('northstar', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const rise = ramp(P, at('people', .2), at('people', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.2 + i * .2), y = chh * (.72 - rise * .08 * (i % 2));
    spFigure(x, y, fs(2.4), i % 2 ? '#e8e2d0' : BLUE, a);
  }
  spArrow(cw * .18, chh * .3, cw * .18 + cw * .64 * rise, chh * .3, GREEN, a * rise, 3);
  ring(cw * .5, chh * .52, fs(4 + 5 * rise), AMBER, 2, a * rise);
  text("DO NOT MAKE THEIR DAY HARDER", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("USERS ARE PEOPLE", fs(3), fs(4.5), { size: 3, a });
}
function sNorthstar(P) {
  const a = win(P, at('northstar', 0), at('northstar', .25), at('impact', 0), at('impact', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const stages = ["PURPOSE", "VALUE", "RISK", "IMPACT"];
  const grow = ramp(P, at('northstar', .2), at('northstar', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .07, chh * .55); ctx.lineTo(cw * .07 + cw * .86 * grow, chh * .55); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < stages.length; i++) {
    const t = ramp(P, at('northstar', .2 + i * .15), at('northstar', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.12 + i * .25);
    dot(x, chh * .55, fs(1.6), i === stages.length - 1 ? GREEN : BLUE, a * t);
    text(stages[i], x, chh * (i % 2 ? .72 : .4), { size: 2.4, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("VALUE AND RISK, ALWAYS VISIBLE", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("A NORTH STAR", fs(3), fs(4.5), { size: 3, a });
}
function sImpact(P) {
  const a = win(P, at('impact', 0), at('impact', .25), at('wins', 0), at('wins', .25)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const items = ["PRODUCT", "BUSINESS", "USERS", "TEAM"];
  const cols = [BLUE, GREEN, AMBER, PALE];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('impact', .15 + i * .12), at('impact', .35 + i * .12)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 2) * .42), y = chh * (.34 + Math.floor(i / 2) * .22);
    spBox(x, y, cw * .36, chh * .14, '#1b2836', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i % 4]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .36, chh * .14); ctx.globalAlpha = 1;
    text(items[i], x + cw * .18, y + chh * .085, { size: 2.5, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text("BEYOND YOUR TICKET", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("INCREASE IMPACT", fs(3), fs(4.5), { size: 3, a });
}
function sWins(P) {
  const a = ramp(P, at('wins', 0), at('wins', .3)); if (a <= 0) return;
  spBg(SKY, DEEP);
  const climb = ramp(P, at('wins', .2), at('wins', .9));
  for (let i = 0; i < 5; i++) {
    const t = clamp(climb * 5 - i); if (t <= 0) continue;
    const x = cw * (.12 + i * .16), y = chh * (.78 - i * .11);
    spBox(x, y, cw * .14, chh * .06, i === 4 ? GREEN : BLUE, a * t);
  }
  spFigure(cw * (.12 + climb * .64), chh * (.7 - climb * .44), fs(2.2), '#e8e2d0', a);
  text("EXCELLENCE PLUS INITIATIVE", cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip("SMALL WINS COMPOUND", fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sTrust(P); sSpeed(P); sSafety(P); sBusiness(P); sPeople(P); sNorthstar(P); sImpact(P); sWins(P);
  paperTop(.6);
});
