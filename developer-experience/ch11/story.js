/* story.js — Developer Experience, Appendix A "Additional Reading": one scene per step, drawn from P alone. */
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
function dxSpine(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(x, y + h * .12, w, h * .05); ctx.fillRect(x, y + h * .8, w, h * .05);
  ctx.globalAlpha = 1;
}
function dxWindow(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#16222e'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = col; ctx.fillRect(x, y, w, Math.max(3, h * .14)); ctx.globalAlpha = 1;
}

function sShelf(P) {
  const a = win(P, at('shelf', 0), at('shelf', .25), at('ubl', 0), at('ubl', .25)); if (a <= 0) return;
  dxBg('#141c26', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .1, chh * .68, cw * .8, chh * .03); ctx.globalAlpha = 1;
  const cols = [BLUE, AMBER, GREEN, RED, '#c9a7eb', PALE];
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('shelf', .15 + i * .1), at('shelf', .35 + i * .1)); if (t <= 0) continue;
    dxSpine(cw * (.16 + i * .115), chh * (.68 - .34 * t), cw * .09, chh * .34 * t, cols[i], a * t);
  }
  text('SIX DOORS FURTHER IN', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('THEORY · PRACTICE · FRICTION · CRAFT', cw / 2, chh * .8, { size: 2.7, align: 'center', fill: GREY, a });
  chip('APPENDIX A · ADDITIONAL READING', fs(3), fs(4.5), { size: 3, a });
}
function sUbl(P) {
  const a = win(P, at('ubl', 0), at('ubl', .25), at('netlify', 0), at('netlify', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const join = ramp(P, at('ubl', .2), at('ubl', .8));
  const lx = cw * (.38 - .05 * join), rx = cw * (.62 + .05 * join), cy = chh * .46, r = fs(7);
  ring(lx, cy, r, BLUE, 3, a);
  ring(rx, cy, r, AMBER, 3, a);
  text('DX', lx - fs(1.5), cy + fs(.8), { size: 3.6, align: 'center', fill: BLUE, a });
  text('UX', rx + fs(1.5), cy + fs(.8), { size: 3.6, align: 'center', fill: AMBER, a });
  text('DEVELOPERS ARE USERS TOO', cw / 2, chh * .74, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('MALTE UBL · DX VS UX', fs(3), fs(4.5), { size: 3, a });
}
function sNetlify(P) {
  const a = win(P, at('netlify', 0), at('netlify', .25), at('friction', 0), at('friction', .25)); if (a <= 0) return;
  dxBg('#101a20', DEEP);
  dxWindow(cw * .14, chh * .2, cw * .72, chh * .5, GREEN, a);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('netlify', .2 + i * .15), at('netlify', .4 + i * .15)); if (t <= 0) continue;
    const x = cw * (.22 + i * .16), y = chh * .44;
    dot(x, y, fs(1.5), GREEN, a * t);
    ctx.globalAlpha = a * t; ctx.fillStyle = GREY; ctx.fillRect(x - cw * .05, y + fs(2.2), cw * .1, chh * .016); ctx.globalAlpha = 1;
    if (i < 3) {
      ctx.globalAlpha = a * t; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
      ctx.moveTo(x + fs(1.8), y); ctx.lineTo(x + cw * .16 - fs(1.8), y); ctx.stroke(); ctx.globalAlpha = 1;
    }
  }
  text('DEPLOY · PREVIEW · SHIP', cw / 2, chh * .3, { size: 2.9, align: 'center', fill: GREEN, a });
  text('DX FROM THE INSIDE', cw / 2, chh * .82, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('SARAH DRASNER · NETLIFY', fs(3), fs(4.5), { size: 3, a });
}
function sFriction(P) {
  const a = win(P, at('friction', 0), at('friction', .25), at('tips', 0), at('tips', .25)); if (a <= 0) return;
  dxBg('#181420', DEEP);
  const smooth = ramp(P, at('friction', .2), at('friction', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3.5; ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const x = cw * (.08 + .84 * i / 24);
    const y = chh * .62 + Math.sin(i * 1.7) * fs(1.6) * (1 - smooth);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  const wx = cw * (.12 + .76 * smooth);
  ring(wx, chh * .62 - fs(2.2), fs(2.2), BLUE, 3, a);
  dot(wx, chh * .62 - fs(2.2), fs(.6), BLUE, a);
  text('SMALL RESISTANCES, REMOVED', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('IT COMPOUNDS', cw / 2, chh * .82, { size: 2.9, align: 'center', fill: GREEN, a });
  chip('C J SILVERIO · REDUCE FRICTION', fs(3), fs(4.5), { size: 3, a });
}
function sTips(P) {
  const a = win(P, at('tips', 0), at('tips', .25), at('curated', 0), at('curated', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .48, w = cw * .4, h = chh * .56;
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cx - w / 2, cy - h / 2, w, h);
  ctx.fillStyle = BLUE; ctx.fillRect(cx - w / 2, cy - h / 2, w, h * .2); ctx.globalAlpha = 1;
  text('DEVTOOLS', cx, cy - h * .32, { size: 3.2, align: 'center', fill: '#ffffff', a });
  text('DX TIPS', cx, cy - h * .08, { size: 3.6, align: 'center', fill: DEEP, a });
  const tools = ['⌘', '⚙', '✎'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('tips', .25 + i * .18), at('tips', .45 + i * .18)); if (t <= 0) continue;
    const x = cx + (i - 1) * w * .28;
    ring(x, cy + h * .18, fs(2), BLUE, 2.5, a * t);
    text(tools[i], x, cy + h * .18 + fs(.7), { size: 2.6, align: 'center', fill: BLUE, a: a * t });
  }
  text('LESSONS FROM TOOL BUILDERS', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('SHAWN “SWYX” WANG · DX TIPS', fs(3), fs(4.5), { size: 3, a });
}
function sCurated(P) {
  const a = win(P, at('curated', 0), at('curated', .25), at('end', 0), at('end', .25)); if (a <= 0) return;
  dxBg('#121a20', DEEP);
  const pts = [[.2, .7], [.38, .42], [.58, .6], [.78, .3]];
  const cols = [BLUE, AMBER, GREEN, '#c9a7eb'];
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.beginPath();
  pts.forEach((p, i) => { if (i === 0) ctx.moveTo(cw * p[0], chh * p[1]); else ctx.lineTo(cw * p[0], chh * p[1]); });
  ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  pts.forEach((p, i) => {
    const t = ramp(P, at('curated', .15 + i * .16), at('curated', .35 + i * .16)); if (t <= 0) return;
    dot(cw * p[0], chh * p[1], fs(1.6), cols[i], a * t);
    ring(cw * p[0], chh * p[1], fs(2.6), cols[i], 2, a * t * .6);
  });
  text('A MAP FOR GOING DEEPER', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('CURATED · PLAYBOOK · SCALE', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREY, a });
  chip('ZENO ROCHA · MS PLAYBOOK', fs(3), fs(4.5), { size: 3, a });
}
function sEnd(P) {
  const a = ramp(P, at('end', 0), at('end', .3)); if (a <= 0) return;
  dxBg('#14202e', DEEP);
  const close = ramp(P, at('end', .15), at('end', .65));
  const cx = cw * .5, cy = chh * .52, w = cw * .34, h = chh * .44;
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cx - w / 2, cy - h / 2, w, h);
  ctx.fillStyle = BLUE; ctx.fillRect(cx - w / 2, cy - h / 2, w * (0.15 + 0.85 * close), h);
  ctx.fillStyle = RED; ctx.fillRect(cx + w * .28, cy - h / 2, fs(1.2), h * .3); ctx.globalAlpha = 1;
  text('DX', cx, cy + fs(1), { size: 4, align: 'center', fill: close > .6 ? '#ffffff' : DEEP, a });
  dxFigure(cw * .82, chh * .9, fs(2.2), PALE, a);
  text('THE END', cw / 2, chh * .16, { size: 4, align: 'center', fill: '#f2e8cf', a });
  text('THANKS FOR READING', cw / 2, chh * .24, { size: 2.9, align: 'center', fill: GREEN, a });
}

scrollStory(P => {
  sShelf(P); sUbl(P); sNetlify(P); sFriction(P); sTips(P); sCurated(P); sEnd(P);
  paperTop(.6);
});
