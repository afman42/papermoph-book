/* story.js — Developer Experience, chapter 1 "Introduction": one scene per step, drawn from P alone. */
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
function dxWindow(x, y, w, h, a) {
  dxBox(x, y, w, h, '#16202b', a);
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  dot(x + fs(1.6), y + fs(1.6), fs(.55), RED, a); dot(x + fs(3.2), y + fs(1.6), fs(.55), AMBER, a); dot(x + fs(4.8), y + fs(1.6), fs(.55), GREEN, a);
}

function sCustomers(P) {
  const a = win(P, at('customers', 0), at('customers', .25), at('path', 0), at('path', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxFigure(cw * .28, chh * .82, fs(3), BLUE, a);
  const build = ramp(P, at('customers', .2), at('customers', .85));
  dxArrow(cw * .36, chh * .55, cw * (.36 + .2 * build), chh * .55, GREEN, a, 3);
  // glowing customer experience window
  const wx = cw * .58, wy = chh * .3, ww = cw * .3, wh = chh * .42;
  dxWindow(wx, wy, ww, wh, a * build);
  dxBox(wx + fs(2), wy + fs(4), ww * .7 * build, fs(1.4), AMBER, a * build);
  dxBox(wx + fs(2), wy + fs(7), ww * .5 * build, fs(1.4), PALE, a * build);
  dxFigure(wx + ww * .5, wy + wh * .92, fs(1.8), '#e8e2d0', a * build);
  text('DEVELOPER', cw * .28, chh * .92, { size: 2.6, align: 'center', fill: BLUE, a });
  text('CUSTOMER', wx + ww * .5, chh * .84, { size: 2.6, align: 'center', fill: AMBER, a: a * build });
  chip('WE BUILD FOR CUSTOMERS', fs(3), fs(4.5), { size: 3, a });
}
function sPath(P) {
  const a = win(P, at('path', 0), at('path', .25), at('keep', 0), at('keep', .25)); if (a <= 0) return;
  dxBg('#141c26', DEEP);
  // maze of tools
  ctx.globalAlpha = a * .6; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .15, chh * .3); ctx.lineTo(cw * .5, chh * .3); ctx.lineTo(cw * .5, chh * .5); ctx.lineTo(cw * .3, chh * .5);
  ctx.moveTo(cw * .7, chh * .35); ctx.lineTo(cw * .7, chh * .65); ctx.lineTo(cw * .45, chh * .65);
  ctx.moveTo(cw * .85, chh * .3); ctx.lineTo(cw * .85, chh * .5); ctx.stroke(); ctx.globalAlpha = 1;
  const grow = ramp(P, at('path', .3), at('path', .9));
  dxArrow(cw * .1, chh * .82, cw * (.1 + .78 * grow), chh * .82, GREEN, a, 4);
  dxFigure(cw * (.1 + .78 * grow), chh * .82, fs(2), '#e8e2d0', a);
  text('DX → CX', cw * .5, chh * .2, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  text('THE RIGHT PATH TO SUCCESS', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('APIS · TOOLS · PLATFORMS', fs(3), fs(4.5), { size: 3, a });
}
function sKeep(P) {
  const a = win(P, at('keep', 0), at('keep', .25), at('evaluate', 0), at('evaluate', .25)); if (a <= 0) return;
  dxBg('#101a24', DEEP);
  const cx = cw * .5, cy = chh * .52, r = fs(11);
  const loop = ramp(P, at('keep', .2), at('keep', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + loop * Math.PI * 1.8); ctx.stroke(); ctx.globalAlpha = 1;
  const ang = -Math.PI / 2 + loop * Math.PI * 1.8;
  dot(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, fs(1.4), GREEN, a);
  dxFigure(cx, cy + fs(3.2), fs(2.6), '#e8e2d0', a);
  text('BUILD · SHIP · RETURN', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('GOOD ENOUGH TO KEEP USING', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: GREEN, a });
  chip('DEVELOPERS STAY', fs(3), fs(4.5), { size: 3, a });
}
function sEvaluate(P) {
  const a = win(P, at('evaluate', 0), at('evaluate', .25), at('google', 0), at('google', .25)); if (a <= 0) return;
  dxBg('#121a20', DEEP);
  const items = ['API USABILITY', 'DOCS QUALITY', 'DEV SPEED', 'PRODUCTION READY', 'ARCHITECTURE', 'ECOSYSTEM', 'DEBUGGING'];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('evaluate', .15 + i * .09), at('evaluate', .3 + i * .09)); if (t <= 0) continue;
    const y = chh * (.28 + i * .09);
    dxBox(cw * .2, y, cw * .6, chh * .065, '#1b2836', a * t);
    dxCheck(cw * .26, y + chh * .032, fs(1.1), GREEN, a * t);
    text(items[i], cw * .33, y + chh * .045, { size: 2.5, fill: '#e8e2d0', a: a * t });
  }
  text('HOW DEVELOPERS CHOOSE TOOLS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: BLUE, a });
  chip('SEVEN PARAMETERS', fs(3), fs(4.5), { size: 3, a });
}
function sGoogle(P) {
  const a = win(P, at('google', 0), at('google', .25), at('evolving', 0), at('evolving', .25)); if (a <= 0) return;
  dxBg('#101820', DEEP);
  const wx = cw * .2, wy = chh * .26, ww = cw * .6, wh = chh * .46;
  dxWindow(wx, wy, ww, wh, a);
  // browser circle
  ring(wx + ww * .5, wy + wh * .52, fs(6), BLUE, 3, a);
  dot(wx + ww * .5, wy + wh * .52, fs(2.4), BLUE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(wx + ww * .5 - fs(6), wy + wh * .52 - fs(2)); ctx.lineTo(wx + ww * .5 + fs(6), wy + wh * .52 - fs(2));
  ctx.moveTo(wx + ww * .5 - fs(6), wy + wh * .52 + fs(2.6)); ctx.lineTo(wx + ww * .5 + fs(6), wy + wh * .52 + fs(2.6)); ctx.stroke(); ctx.globalAlpha = 1;
  text('WEB · CHROME · DEVTOOLS', cw / 2, chh * .84, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('SOLVE DEVELOPMENT PROBLEMS TOO', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('LESSONS FROM GOOGLE', fs(3), fs(4.5), { size: 3, a });
}
function sEvolving(P) {
  const a = win(P, at('evolving', 0), at('evolving', .25), at('definition', 0), at('definition', .25)); if (a <= 0) return;
  dxBg('#141c26', DEEP);
  const grow = ramp(P, at('evolving', .2), at('evolving', .9));
  const bx = cw * .5, by = chh * .82;
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx, by - chh * .3 * grow);
  ctx.moveTo(bx, by - chh * .18 * grow); ctx.lineTo(bx - cw * .16 * grow, by - chh * .34 * grow);
  ctx.moveTo(bx, by - chh * .24 * grow); ctx.lineTo(bx + cw * .16 * grow, by - chh * .4 * grow);
  ctx.moveTo(bx, by - chh * .3 * grow); ctx.lineTo(bx - cw * .05 * grow, by - chh * .5 * grow); ctx.stroke(); ctx.globalAlpha = 1;
  dot(bx - cw * .16 * grow, by - chh * .34 * grow, fs(1.4), GREEN, a * grow);
  dot(bx + cw * .16 * grow, by - chh * .4 * grow, fs(1.4), AMBER, a * grow);
  dot(bx - cw * .05 * grow, by - chh * .5 * grow, fs(1.4), BLUE, a * grow);
  text('STILL EVOLVING', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('NO ONE-SIZE-FITS-ALL', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: GREY, a });
  chip('A FASCINATING FIELD', fs(3), fs(4.5), { size: 3, a });
}
function sDefinition(P) {
  const a = win(P, at('definition', 0), at('definition', .25), at('aggregate', 0), at('aggregate', .25)); if (a <= 0) return;
  dxBg('#0e1722', DEEP);
  const stages = ['ANALYZE', 'BUILD', 'TEST', 'INTEGRATE', 'DEPLOY', 'MAINTAIN'];
  const grow = ramp(P, at('definition', .2), at('definition', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .08, chh * .58); ctx.lineTo(cw * .08 + cw * .84 * grow, chh * .58); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < stages.length; i++) {
    const t = ramp(P, at('definition', .2 + i * .1), at('definition', .32 + i * .1)); if (t <= 0) continue;
    const x = cw * (.11 + i * .156);
    dot(x, chh * .58, fs(1.7), i === stages.length - 1 ? GREEN : BLUE, a * t);
    text(stages[i], x, chh * (i % 2 ? .74 : .44), { size: 2.2, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text('EASILY + EFFECTIVELY', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('WHAT EXACTLY IS DX?', fs(3), fs(4.5), { size: 3, a });
}
function sAggregate(P) {
  const a = win(P, at('aggregate', 0), at('aggregate', .25), at('outcomes', 0), at('outcomes', .25)); if (a <= 0) return;
  dxBg('#121a20', DEEP);
  const gather = ramp(P, at('aggregate', .2), at('aggregate', .9));
  const cols = [BLUE, GREEN, AMBER, PALE, BLUE, GREEN, AMBER, PALE, BLUE, GREEN];
  for (let i = 0; i < 10; i++) {
    const sx = cw * (.12 + (i % 5) * .19), sy = chh * (.3 + Math.floor(i / 5) * .3);
    const x = lerp(sx, cw * .5, gather * .85), y = lerp(sy, chh * .52, gather * .85);
    dot(x, y, fs(1.2), cols[i], a);
  }
  ring(cw * .5, chh * .52, fs(3 + 3 * gather), GREEN, 2.5, a * gather);
  text('TOOLS · PEOPLE · PROCESSES', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: GREY, a });
  text('ONE AGGREGATE PERCEPTION', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('EVERY IMPRESSION COUNTS', fs(3), fs(4.5), { size: 3, a });
}
function sOutcomes(P) {
  const a = win(P, at('outcomes', 0), at('outcomes', .25), at('principles', 0), at('principles', .25)); if (a <= 0) return;
  dxBg('#101a24', DEEP);
  const labels = ['CLEARER THINKING', 'PRODUCTIVITY', 'EFFICIENCY'];
  const cols = [BLUE, GREEN, AMBER];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('outcomes', .2 + i * .15), at('outcomes', .5 + i * .15));
    const x = cw * (.18 + i * .24);
    dxBox(x, chh * .8 - chh * .4 * t, cw * .16, chh * .4 * t, cols[i], a * .85);
    text(labels[i], x + cw * .08, chh * .88, { size: 2.2, align: 'center', fill: '#e8e2d0', a });
  }
  dxArrow(cw * .14, chh * .66, cw * .86, chh * .3, GREEN, a * ramp(P, at('outcomes', .5), at('outcomes', .9)), 3);
  text('ALIGNED WITH BUSINESS GOALS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: GREEN, a });
  chip('GOOD DX SHOWS', fs(3), fs(4.5), { size: 3, a });
}
function sPrinciples(P) {
  const a = win(P, at('principles', 0), at('principles', .25), at('glossary', 0), at('glossary', .25)); if (a <= 0) return;
  dxBg('#141c26', DEEP);
  const items = ["DON'T UNDERFIT / OVERFIT", 'ERRORS FIRST', 'FUNDAMENTALS', 'FOR EVERYONE', 'TIMELESS', 'FAST', 'MARKET IT'];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('principles', .15 + i * .09), at('principles', .3 + i * .09)); if (t <= 0) continue;
    const y = chh * (.26 + i * .09);
    dxBox(cw * .16, y, cw * .68, chh * .065, '#1b2836', a * t);
    text(items[i], cw * .5, y + chh * .045, { size: 2.5, align: 'center', fill: i === 1 ? RED : '#e8e2d0', a: a * t });
  }
  text('GUILLERMO RAUCH · VERCEL', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: GREY, a });
  chip('PRINCIPLES', fs(3), fs(4.5), { size: 3, a });
}
function sGlossary(P) {
  const a = ramp(P, at('glossary', 0), at('glossary', .3)); if (a <= 0) return;
  dxBg('#101a24', '#0d1512');
  const terms = ['UX', 'DX', 'SATISFACTION', 'PRODUCTIVITY', 'SUCCESS', 'JOURNEYS'];
  const cols = [GREY, BLUE, GREEN, AMBER, GREEN, BLUE];
  for (let i = 0; i < terms.length; i++) {
    const t = ramp(P, at('glossary', .15 + i * .1), at('glossary', .3 + i * .1)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 3) * .28), y = chh * (.32 + Math.floor(i / 3) * .24);
    dxBox(x, y, cw * .24, chh * .16, '#1b2836', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .24, chh * .16); ctx.globalAlpha = 1;
    text(terms[i], x + cw * .12, y + chh * .095, { size: 2.6, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text('DX = UX FOR DEVELOPERS', cw / 2, chh * .22, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
}

scrollStory(P => {
  sCustomers(P); sPath(P); sKeep(P); sEvaluate(P); sGoogle(P); sEvolving(P);
  sDefinition(P); sAggregate(P); sOutcomes(P); sPrinciples(P); sGlossary(P);
  paperTop(.6);
});
