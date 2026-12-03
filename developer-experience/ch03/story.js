/* story.js — Developer Experience, chapter 2 "Why do we need DX?": one scene per step, drawn from P alone. */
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
function dxWindow(x, y, w, h, a) {
  dxBox(x, y, w, h, '#16202b', a);
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  dot(x + fs(1.6), y + fs(1.6), fs(.55), RED, a); dot(x + fs(3.2), y + fs(1.6), fs(.55), AMBER, a); dot(x + fs(4.8), y + fs(1.6), fs(.55), GREEN, a);
}

function sCompetitive(P) {
  const a = win(P, at('competitive', 0), at('competitive', .25), at('errors', 0), at('errors', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxFigure(cw * .3, chh * .68, fs(3), '#e8e2d0', a);
  dxArrow(cw * .38, chh * .5, cw * .72, chh * .36, GREEN, a, 3.5);
  ctx.globalAlpha = a * .6; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .38, chh * .58); ctx.lineTo(cw * .72, chh * .74); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('GOOD DX: STAY', cw * .78, chh * .32, { size: 2.7, align: 'center', fill: GREEN, a });
  text('BAD DX: LEAVE', cw * .78, chh * .82, { size: 2.7, align: 'center', fill: RED, a });
  text('NO LONGER OPTIONAL', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: AMBER, a });
  chip('REMAIN COMPETITIVE', fs(3), fs(4.5), { size: 3, a });
}
function sErrors(P) {
  const a = win(P, at('errors', 0), at('errors', .25), at('centering', 0), at('centering', .25)); if (a <= 0) return;
  dxBg('#16121a', DEEP);
  const wx = cw * .18, wy = chh * .26, ww = cw * .64, wh = chh * .48;
  dxWindow(wx, wy, ww, wh, a);
  const rows = [['PROBLEM', RED], ['CAUSE', AMBER], ['SOLUTION', GREEN]];
  for (let i = 0; i < rows.length; i++) {
    const t = ramp(P, at('errors', .2 + i * .18), at('errors', .38 + i * .18)); if (t <= 0) continue;
    const y = wy + fs(5) + i * fs(4.2);
    dot(wx + fs(3), y + fs(.6), fs(1), rows[i][1], a * t);
    text(rows[i][0], wx + fs(5.5), y + fs(1.2), { size: 2.7, fill: rows[i][1], a: a * t });
    dxBox(wx + fs(16), y, ww * .42 * t, fs(1.1), PALE, a * t * .8);
  }
  const link = ramp(P, at('errors', .65), at('errors', .9));
  text('→ READ THE DOC', wx + ww * .5, wy + wh - fs(2), { size: 2.6, align: 'center', fill: BLUE, a: a * link });
  text('UNBLOCK, DON’T BLAME', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('GOOD ERROR MESSAGES', fs(3), fs(4.5), { size: 3, a });
}
function sCentering(P) {
  const a = win(P, at('centering', 0), at('centering', .25), at('adoption', 0), at('adoption', .25)); if (a <= 0) return;
  dxBg('#101a24', DEEP);
  const click = ramp(P, at('centering', .35), at('centering', .85));
  // off-center box sliding to center
  const bx = lerp(cw * .14, cw * .42, click), by = lerp(chh * .62, chh * .42, click);
  dxBox(cw * .3, chh * .3, cw * .4, chh * .34, '#1b2836', a);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.strokeRect(cw * .3, chh * .3, cw * .4, chh * .34); ctx.globalAlpha = 1;
  dxBox(bx, by, cw * .16, chh * .12, click > .9 ? GREEN : AMBER, a);
  // click ripple
  ring(cw * .5, chh * .48, fs(2 + 3 * click), GREEN, 2.5, a * click * .8);
  text('CENTERING: ONE CLICK', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('FLEXBOX · GRID · DEVTOOLS', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: BLUE, a });
  chip('THE MEME, SOLVED', fs(3), fs(4.5), { size: 3, a });
}
function sAdoption(P) {
  const a = win(P, at('adoption', 0), at('adoption', .25), at('frameworks', 0), at('frameworks', .25)); if (a <= 0) return;
  dxBg('#121a20', DEEP);
  dxFigure(cw * .22, chh * .6, fs(2.6), GREEN, a);
  const spread = ramp(P, at('adoption', .25), at('adoption', .9));
  for (let i = 0; i < 4; i++) {
    const t = clamp(spread * 4 - i); if (t <= 0) continue;
    const x = cw * (.45 + i * .14), y = chh * (.45 + (i % 2) * .18);
    dxArrow(cw * .27, chh * .48, x - fs(1.5), y, GREEN, a * t, 2);
    dxFigure(x, y + fs(2.4), fs(2), '#e8e2d0', a * t);
  }
  text('ADOPT · GROW · RECOMMEND', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('BETTER PRODUCTS · HAPPIER USERS', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: GREEN, a });
  chip('DX DRIVES ADOPTION', fs(3), fs(4.5), { size: 3, a });
}
function sFrameworks(P) {
  const a = win(P, at('frameworks', 0), at('frameworks', .25), at('happiness', 0), at('happiness', .25)); if (a <= 0) return;
  dxBg('#141c26', DEEP);
  // fast iteration loop
  const cx = cw * .3, cy = chh * .5, r = fs(9);
  const spin = ramp(P, at('frameworks', .2), at('frameworks', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + spin * Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cx, cy, fs(1.6), BLUE, a);
  text('FAST ITERATIONS', cx, chh * .78, { size: 2.5, align: 'center', fill: BLUE, a });
  const items = ['EASY UPGRADES', 'CODEMODS', 'STRONG DEFAULTS', 'ESCAPE HATCHES'];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('frameworks', .3 + i * .12), at('frameworks', .45 + i * .12)); if (t <= 0) continue;
    const y = chh * (.32 + i * .12);
    dxCheck(cw * .56, y, fs(1.1), GREEN, a * t);
    text(items[i], cw * .61, y + fs(.6), { size: 2.6, fill: '#e8e2d0', a: a * t });
  }
  text('STAY IN THE FLOW', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('FRAMEWORKS + LIBRARIES', fs(3), fs(4.5), { size: 3, a });
}
function sHappiness(P) {
  const a = win(P, at('happiness', 0), at('happiness', .25), at('latency', 0), at('latency', .25)); if (a <= 0) return;
  dxBg('#101820', DEEP);
  const t = ramp(P, at('happiness', .25), at('happiness', .85));
  dxGauge(cw * .3, chh * .5, fs(8), t * .85, GREEN, a);
  dxGauge(cw * .7, chh * .5, fs(8), t * .85, AMBER, a);
  // link between dials
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.beginPath();
  ctx.moveTo(cw * .38, chh * .5); ctx.lineTo(cw * .62, chh * .5); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('PRODUCTIVITY', cw * .3, chh * .74, { size: 2.7, align: 'center', fill: GREEN, a });
  text('SATISFACTION', cw * .7, chh * .74, { size: 2.7, align: 'center', fill: AMBER, a });
  text('THEY FEED EACH OTHER', cw / 2, chh * .22, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('HAPPINESS + RETENTION', fs(3), fs(4.5), { size: 3, a });
}
function sLatency(P) {
  const a = win(P, at('latency', 0), at('latency', .25), at('contrast', 0), at('contrast', .25)); if (a <= 0) return;
  dxBg('#16121a', DEEP);
  // slow spinner
  const spin = ramp(P, at('latency', .15), at('latency', .95));
  const cx = cw * .32, cy = chh * .48;
  ring(cx, cy, fs(7), GREY, 3, a * .6);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 4; ctx.beginPath();
  ctx.arc(cx, cy, fs(7), spin * 6.28, spin * 6.28 + 1.4); ctx.stroke(); ctx.globalAlpha = 1;
  text('BUILDING…', cx, chh * .72, { size: 2.7, align: 'center', fill: AMBER, a });
  // focus fragments scattering
  const scatter = ramp(P, at('latency', .35), at('latency', .95));
  for (let i = 0; i < 6; i++) {
    const x = cw * .68 + Math.cos(i * 2.1) * fs(3 + 5 * scatter), y = chh * .48 + Math.sin(i * 2.1) * fs(2.5 + 4 * scatter);
    dot(x, y, fs(1), i % 2 ? BLUE : PALE, a * (1 - scatter * .4));
  }
  text('FOCUS, SCATTERED', cw * .68, chh * .72, { size: 2.7, align: 'center', fill: RED, a });
  text('CONTEXT SWITCHING COSTS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ITERATION LATENCY', fs(3), fs(4.5), { size: 3, a });
}
function sContrast(P) {
  const a = win(P, at('contrast', 0), at('contrast', .25), at('velocity', 0), at('velocity', .25)); if (a <= 0) return;
  dxBg('#101a24', DEEP);
  const good = ['HELLO WORLD, FAST', 'FIX IT YOURSELF', 'NO CREDIT CARD', 'ALL THE PARAMS'];
  const bad = ['INSTALL FAILS', 'DOCS MISS IT', '“BOOK A DEMO”', 'NO SDK FOR YOU'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('contrast', .2 + i * .12), at('contrast', .35 + i * .12)); if (t <= 0) continue;
    const y = chh * (.32 + i * .13);
    dxBox(cw * .07, y, cw * .4, chh * .09, '#16301f', a * t);
    text(good[i], cw * .27, y + chh * .06, { size: 2.3, align: 'center', fill: GREEN, a: a * t });
    dxBox(cw * .53, y, cw * .4, chh * .09, '#331c16', a * t);
    text(bad[i], cw * .73, y + chh * .06, { size: 2.3, align: 'center', fill: RED, a: a * t });
  }
  text('GOOD DX', cw * .27, chh * .24, { size: 2.9, align: 'center', fill: GREEN, a });
  text('BAD DX', cw * .73, chh * .24, { size: 2.9, align: 'center', fill: RED, a });
  chip('TWO WORLDS', fs(3), fs(4.5), { size: 3, a });
}
function sVelocity(P) {
  const a = win(P, at('velocity', 0), at('velocity', .25), at('forrester', 0), at('forrester', .25)); if (a <= 0) return;
  dxBg('#0e1722', DEEP);
  const top = ramp(P, at('velocity', .2), at('velocity', .8));
  const bot = ramp(P, at('velocity', .3), at('velocity', .7));
  dxBox(cw * .24, chh * .82 - chh * .52 * top, cw * .18, chh * .52 * top, GREEN, a * .9);
  dxBox(cw * .58, chh * .82 - chh * .12 * bot, cw * .18, chh * .12 * bot, RED, a * .9);
  text('TOP QUARTILE', cw * .33, chh * .9, { size: 2.5, align: 'center', fill: GREEN, a });
  text('BOTTOM', cw * .67, chh * .9, { size: 2.5, align: 'center', fill: RED, a });
  text('4–5× REVENUE GROWTH', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('TOOLS · CULTURE · PRODUCT · TALENT', cw / 2, chh * .28, { size: 2.5, align: 'center', fill: GREY, a });
  chip('DEVELOPER VELOCITY INDEX', fs(3), fs(4.5), { size: 3, a });
}
function sForrester(P) {
  const a = win(P, at('forrester', 0), at('forrester', .25), at('korevec', 0), at('korevec', .25)); if (a <= 0) return;
  dxBg('#121a20', DEEP);
  const stats = [['PRODUCTIVITY', 74], ['TIME TO MARKET', 77], ['REVENUE', 85], ['SATISFACTION', 82]];
  for (let i = 0; i < stats.length; i++) {
    const t = ramp(P, at('forrester', .2 + i * .13), at('forrester', .45 + i * .13)); if (t <= 0) continue;
    const y = chh * (.3 + i * .14);
    text(stats[i][0], cw * .12, y + fs(.8), { size: 2.5, fill: '#e8e2d0', a: a * t });
    dxBox(cw * .44, y, cw * .4 * (stats[i][1] / 100) * t, fs(1.8), BLUE, a * t);
    text(Math.round(stats[i][1] * t) + '%', cw * .44 + cw * .4 * (stats[i][1] / 100) * t + fs(1.5), y + fs(1.4), { size: 2.5, fill: BLUE, a: a * t });
  }
  text('87% CALL IT A TOP PRIORITY', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('FORRESTER SNAPSHOT', fs(3), fs(4.5), { size: 3, a });
}
function sKorevec(P) {
  const a = win(P, at('korevec', 0), at('korevec', .25), at('cost', 0), at('cost', .25)); if (a <= 0) return;
  dxBg('#141c26', DEEP);
  const items = ['MINIMIZE CONTEXT SWITCHING', 'CHEF COOKING FOR CHEFS', 'AUTOMATE EVERYTHING', 'OPTIMIZE FOR TTC', 'BE DEPENDABLE', "DON'T BURY THE LEDE"];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('korevec', .15 + i * .1), at('korevec', .3 + i * .1)); if (t <= 0) continue;
    const y = chh * (.24 + i * .11);
    dxBox(cw * .14, y, cw * .72, chh * .08, '#1b2836', a * t);
    text(items[i], cw * .5, y + chh * .055, { size: 2.5, align: 'center', fill: i === 3 ? GREEN : '#e8e2d0', a: a * t });
  }
  text('KATHY KOREVEC · GOOGLE', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: GREY, a });
  chip('SIX PRINCIPLES', fs(3), fs(4.5), { size: 3, a });
}
function sCost(P) {
  const a = win(P, at('cost', 0), at('cost', .25), at('strategic', 0), at('strategic', .25)); if (a <= 0) return;
  dxBg('#16121a', DEEP);
  const leak = ramp(P, at('cost', .25), at('cost', .9));
  // time pie: 42% leaking
  const cx = cw * .32, cy = chh * .5, r = fs(10);
  ctx.globalAlpha = a; ctx.fillStyle = BLUE; ctx.beginPath();
  ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * .58); ctx.closePath(); ctx.fill();
  ctx.fillStyle = RED; ctx.beginPath();
  ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -Math.PI / 2 + Math.PI * 2 * .58, -Math.PI / 2 + Math.PI * 2 * (.58 + .42 * leak)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('42% TO MAINTENANCE', cx, chh * .78, { size: 2.6, align: 'center', fill: RED, a });
  text('≈ $300B / YEAR', cw * .7, chh * .42, { size: 3.4, align: 'center', fill: AMBER, a });
  text('BUGS → QA → DELAYS', cw * .7, chh * .56, { size: 2.6, align: 'center', fill: GREY, a });
  text('TIME LOST, NOT SHIPPED', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE COST OF POOR DX', fs(3), fs(4.5), { size: 3, a });
}
function sStrategic(P) {
  const a = win(P, at('strategic', 0), at('strategic', .25), at('cases', 0), at('cases', .25)); if (a <= 0) return;
  dxBg('#101a24', DEEP);
  const grow = ramp(P, at('strategic', .25), at('strategic', .9));
  // ripple rings from DX center
  for (let i = 0; i < 3; i++) {
    const t = clamp(grow * 3 - i); if (t <= 0) continue;
    ring(cw * .5, chh * .52, fs(4 + 7 * i) * t, GREEN, 2.5, a * (1 - i * .25));
  }
  dot(cw * .5, chh * .52, fs(3), GREEN, a);
  text('DX', cw * .5, chh * .52 + fs(1), { size: 2.8, align: 'center', fill: DEEP, a });
  const labels = [['TALENT', cw * .18, chh * .3], ['TIME-TO-MARKET', cw * .8, chh * .3], ['CUSTOMER EXP.', cw * .18, chh * .76], ['LESS RISK', cw * .8, chh * .76]];
  for (let i = 0; i < labels.length; i++) {
    const t = ramp(P, at('strategic', .4 + i * .1), at('strategic', .55 + i * .1)); if (t <= 0) continue;
    text(labels[i][0], labels[i][1], labels[i][2], { size: 2.5, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text('INVESTMENT, NOT COST CENTER', cw / 2, chh * .16, { size: 3, align: 'center', fill: AMBER, a });
  chip('DX SERVES UX', fs(3), fs(4.5), { size: 3, a });
}
function sCases(P) {
  const a = win(P, at('cases', 0), at('cases', .25), at('needs', 0), at('needs', .25)); if (a <= 0) return;
  dxBg('#0e1722', DEEP);
  const names = ['LYFT', 'BLOOMBERG', 'LINEUP NINJA', 'PAN MACMILLAN', 'WORKWAVE', 'GITLAB', 'DATADOG'];
  for (let i = 0; i < names.length; i++) {
    const t = ramp(P, at('cases', .15 + i * .09), at('cases', .3 + i * .09)); if (t <= 0) continue;
    const x = cw * (.12 + i * .115), y = chh * (.74 - i * .06);
    dxBox(x, y, cw * .1, chh * .05, i % 2 ? BLUE : GREEN, a * t);
    text(names[i], x + cw * .05, y - fs(1.2), { size: 2, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  const climb = ramp(P, at('cases', .2), at('cases', .95));
  dxFigure(cw * (.17 + .68 * climb), chh * (.72 - .36 * climb), fs(2.2), '#e8e2d0', a);
  text('MIGRATIONS THAT PAID OFF', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('350 MS FASTER · 650% AGILITY · 8× SPEED', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('CASE STUDIES', fs(3), fs(4.5), { size: 3, a });
}
function sNeeds(P) {
  const a = ramp(P, at('needs', 0), at('needs', .3)); if (a <= 0) return;
  dxBg('#101a24', '#0d1512');
  const cols = [['TOOLS', 'AUTOCOMPLETE', 'INSTANT ERRORS'], ['APIS', 'PLAYGROUNDS', 'CLEAR ERRORS'], ['ENVIRONMENTS', 'ONE-CLICK SETUP', '90% CODING']];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('needs', .15 + i * .15), at('needs', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.08 + i * .3);
    dxBox(x, chh * .34, cw * .26, chh * .36, '#1b2836', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = BLUE; ctx.lineWidth = 2; ctx.strokeRect(x, chh * .34, cw * .26, chh * .36); ctx.globalAlpha = 1;
    text(cols[i][0], x + cw * .13, chh * .44, { size: 2.6, align: 'center', fill: BLUE, a: a * t });
    text(cols[i][1], x + cw * .13, chh * .56, { size: 2.2, align: 'center', fill: '#e8e2d0', a: a * t });
    text(cols[i][2], x + cw * .13, chh * .64, { size: 2.2, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  // bridges between product boxes
  const bridge = ramp(P, at('needs', .5), at('needs', .95));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .34, chh * .52); ctx.lineTo(cw * (.34 + .04 * bridge), chh * .52);
  ctx.moveTo(cw * .64, chh * .52); ctx.lineTo(cw * (.64 + .04 * bridge), chh * .52); ctx.stroke(); ctx.globalAlpha = 1;
  text('BEYOND A SINGLE PRODUCT', cw / 2, chh * .22, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('BRIDGE THE GAPS · FEEL SEAMLESS', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: GREEN, a });
}

scrollStory(P => {
  sCompetitive(P); sErrors(P); sCentering(P); sAdoption(P); sFrameworks(P);
  sHappiness(P); sLatency(P); sContrast(P); sVelocity(P); sForrester(P);
  sKorevec(P); sCost(P); sStrategic(P); sCases(P); sNeeds(P);
  paperTop(.6);
});
