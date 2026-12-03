/* story.js — The Case for Sanctions Against Israel, ch26 "Lighting a Torch Within": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#121a12', OLIVE = '#6b7c4a', TERRA = '#4a6b3a', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function csBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function csFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function csBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function csHouse(x, y, w, h, col, a) {
  csBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function csHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}

function sInvitation(P) {
  const a = win(P, at('invitation', 0), at('invitation', .25), at('freire', 0), at('freire', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  // an open letter reaching across a divide
  const lx = cw * .14, ly = chh * .3, lw = cw * .3, lh = chh * .36;
  csBox(lx, ly, lw, lh, '#ffffff', a);
  for (let i = 0; i < 5; i++) csBox(lx + fs(2), ly + fs(3) + i * fs(3.4), lw - fs(4) - (i % 2) * fs(3), fs(1.1), STONE, a * .7);
  const reach = ramp(P, at('invitation', .25), at('invitation', .8));
  csLine(lx + lw, ly + lh * .5, lx + lw + cw * .3 * reach, ly + lh * .5, TERRA, a, 3);
  csFigure(lx + lw + cw * .36 * reach, ly + lh * .85, fs(2.4), OLIVE, a * reach);
  csFigure(lx + lw * .5, ly + lh * .85 + chh * .08, fs(2.2), TERRA, a);
  text('"CONSCIENTIOUS ISRAELIS… SUPPORT THIS CALL"', cw / 2, chh * .2, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('PARTNERS IN THE STRUGGLE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE INVITATION', fs(3), fs(4.5), { size: 3, a });
}
function sFreire(P) {
  const a = win(P, at('freire', 0), at('freire', .25), at('within', 0), at('within', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const cx = cw * .5, cy = chh * .56;
  csFigure(cx - cw * .18, cy + chh * .26, fs(3), TERRA, a);
  csFigure(cx + cw * .18, cy + chh * .26, fs(3), OLIVE, a);
  const glow = ramp(P, at('freire', .25), at('freire', .85));
  dot(cx, cy - fs(3), fs(2 + 3 * glow), '#e8b34b', a * glow * .8);
  ring(cx, cy - fs(3), fs(4 + 4 * glow), '#e8b34b', 2, a * glow * .5);
  csLine(cx - cw * .14, cy + chh * .12, cx - fs(2), cy - fs(2), TERRA, a, 3);
  csLine(cx + cw * .14, cy + chh * .12, cx + fs(2), cy - fs(2), OLIVE, a, 3);
  text('PAULO FREIRE', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"RESTORERS OF THE HUMANITY OF BOTH"', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('RE-HUMANIZING', fs(3), fs(4.5), { size: 3, a });
}
function sWithin(P) {
  const a = win(P, at('within', 0), at('within', .25), at('gatekeepers', 0), at('gatekeepers', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  // a database of complicit corporations
  const dx = cw * .18, dy = chh * .3, dw = cw * .42, dh = chh * .42;
  csBox(dx, dy, dw, dh, DEEP, a);
  ctx.globalAlpha = a; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2; ctx.strokeRect(dx, dy, dw, dh); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('within', .2 + i * .1), at('within', .36 + i * .1)); if (t <= 0) continue;
    csBox(dx + fs(2), dy + fs(3) + i * fs(4), dw - fs(6) - (i % 3) * fs(2.5), fs(1.6), '#9fd49f', a * t);
    dot(dx + dw - fs(2.4), dy + fs(3.8) + i * fs(4), fs(.7), RED, a * t);
  }
  csFigure(cw * .78, chh * .8, fs(2.4), TERRA, a);
  text('WHO PROFITS FROM THE OCCUPATION?', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('BOYCOTT FROM WITHIN · 2009', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE DATABASE', fs(3), fs(4.5), { size: 3, a });
}
function sGatekeepers(P) {
  const a = win(P, at('gatekeepers', 0), at('gatekeepers', .25), at('selective', 0), at('selective', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  // a gate, held shut
  const gx = cw * .5, gy = chh * .34, gw = cw * .44, gh = chh * .4;
  csBox(gx - gw / 2 - fs(1.6), gy - fs(2), fs(3.2), gh + fs(2), '#5a4632', a);
  csBox(gx + gw / 2 - fs(1.6), gy - fs(2), fs(3.2), gh + fs(2), '#5a4632', a);
  for (let i = 0; i < 5; i++) csBox(gx - gw / 2 + i * gw / 4.6, gy, fs(1.6), gh, '#8a6f4d', a);
  csBox(gx - gw / 2, gy + gh * .45, gw, fs(1.8), '#8a6f4d', a);
  csFigure(gx, gy + gh + fs(5), fs(2.2), OLIVE, a);
  csFigure(gx - cw * .3, gy + gh + fs(5), fs(2.2), TERRA, a);
  csFigure(gx + cw * .3, gy + gh + fs(5), fs(2.2), TERRA, a);
  text('THE GATEKEEPERS OF SOLIDARITY', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('A NARROW, ISRAEL-CENTERED FRAME', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('SOFT ZIONISM', fs(3), fs(4.5), { size: 3, a });
}
function sSelective(P) {
  const a = win(P, at('selective', 0), at('selective', .25), at('equality', 0), at('equality', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csHill(cw * .5, chh * .84, cw * .9, chh * .14, OLIVE, a * .4);
  // watering can over seedlings
  const wx = cw * .3, wy = chh * .36;
  csBox(wx, wy, cw * .14, chh * .16, SKYBLUE, a);
  csLine(wx + cw * .14, wy + chh * .04, wx + cw * .22, wy + chh * .1, SKYBLUE, a, 4);
  const pour = ramp(P, at('selective', .3), at('selective', .8));
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('selective', .3 + i * .06), at('selective', .5 + i * .06)); if (t <= 0) continue;
    dot(wx + cw * .24 + (i % 3) * fs(1.4), wy + chh * .12 + t * chh * .3, fs(.6), SKYBLUE, a * t);
  }
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('selective', .35 + i * .1), at('selective', .6 + i * .1)); if (t <= 0) continue;
    csTree(cw * (.56 + i * .11), chh * .84, fs(2 + 2.4 * t), OLIVE, a * t);
  }
  text('PRESSURE, NOT APPEASEMENT', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('EVEN SELECTIVE BOYCOTTS WATER THE GROUND', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE LOGIC VINDICATED', fs(3), fs(4.5), { size: 3, a });
}
function sEquality(P) {
  const a = win(P, at('equality', 0), at('equality', .25), at('coresist', 0), at('coresist', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  // a balance leveling
  const cx = cw * .5, top = chh * .3;
  csLine(cx, top, cx, chh * .64, '#3a3a32', a, 3);
  csBox(cx - fs(4), chh * .64, fs(8), fs(1.6), '#3a3a32', a);
  const level = ramp(P, at('equality', .25), at('equality', .8));
  const dy = fs(2.6) * (1 - level);
  csLine(cx - cw * .26, top + dy, cx + cw * .26, top - dy, '#3a3a32', a, 3);
  csLine(cx - cw * .26, top + dy, cx - cw * .3, top + dy + fs(4), '#3a3a32', a, 2);
  csLine(cx - cw * .26, top + dy, cx - cw * .22, top + dy + fs(4), '#3a3a32', a, 2);
  csBox(cx - cw * .32, top + dy + fs(4), cw * .12, fs(1.4), TERRA, a);
  csLine(cx + cw * .26, top - dy, cx + cw * .22, top - dy + fs(4), '#3a3a32', a, 2);
  csLine(cx + cw * .26, top - dy, cx + cw * .3, top - dy + fs(4), '#3a3a32', a, 2);
  csBox(cx + cw * .2, top - dy + fs(4), cw * .12, fs(1.4), OLIVE, a);
  text('THE LITMUS TEST', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"EQUALITY OR NOTHING" — EDWARD SAID', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('FULL EQUALITY', fs(3), fs(4.5), { size: 3, a });
}
function sCoresist(P) {
  const a = win(P, at('coresist', 0), at('coresist', .25), at('wagons', 0), at('wagons', .25)); if (a <= 0) return;
  csBg('#cfe0ea', SAND);
  csHill(cw * .3, chh * .7, cw * .65, chh * .18, STONE, a * .5);
  csHill(cw * .8, chh * .7, cw * .5, chh * .14, STONE, a * .4);
  // two figures side by side, one banner
  const t = ramp(P, at('coresist', .25), at('coresist', .8));
  csFigure(cw * .42, chh * .86, fs(2.6), TERRA, a);
  csFigure(cw * .56, chh * .86, fs(2.6), OLIVE, a);
  csLine(cw * .36, chh * .52, cw * .36, chh * .34, '#3a3a32', a, 3);
  csLine(cw * .64, chh * .52, cw * .64, chh * .34, '#3a3a32', a, 3);
  csBox(cw * .36, chh * .34, cw * .28 * t, fs(3.4), TERRA, a * t);
  text('CO-RESISTANCE, NOT COEXISTENCE', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('TWO CONDITIONS, NO NORMALIZATION', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('SIDE BY SIDE', fs(3), fs(4.5), { size: 3, a });
}
function sWagons(P) {
  const a = win(P, at('wagons', 0), at('wagons', .25), at('tipping', 0), at('tipping', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  dot(cw * .85, chh * .18, fs(2.4), PALE, a * .9);
  const cx = cw * .5, cy = chh * .56;
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    const x = cx + Math.cos(ang) * cw * .26, y = cy + Math.sin(ang) * chh * .24;
    csBox(x - fs(3), y - fs(2), fs(6), fs(4), '#4a5058', a);
    dot(x - fs(1.6), y + fs(2.6), fs(.9), DEEP, a); dot(x + fs(1.6), y + fs(2.6), fs(.9), DEEP, a);
  }
  dot(cx, cy, fs(1.6), '#e8b34b', a);
  text('CIRCLING THE WAGONS', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('THE SIEGE MENTALITY', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('AT FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sTipping(P) {
  const a = win(P, at('tipping', 0), at('tipping', .25), at('antilaw', 0), at('antilaw', .25)); if (a <= 0) return;
  csBg('#e9d9bd', SAND);
  // the circle cracking
  const cx = cw * .5, cy = chh * .56;
  const crack = ramp(P, at('tipping', .25), at('tipping', .85));
  ring(cx, cy, fs(11), STONE, 4, a * (1 - .4 * crack));
  for (let i = 0; i < 5; i++) {
    const ang = .5 + i * 1.25;
    csLine(cx + Math.cos(ang) * fs(8), cy + Math.sin(ang) * fs(8), cx + Math.cos(ang) * fs(8 + 5 * crack), cy + Math.sin(ang) * fs(8 + 5 * crack), RED, a * crack, 3);
  }
  csFigure(cx - fs(3), cy + fs(5), fs(2), TERRA, a);
  csFigure(cx + fs(3), cy + fs(5), fs(2), OLIVE, a);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('tipping', .3 + i * .08), at('tipping', .5 + i * .08)); if (t <= 0) continue;
    const ang = i * Math.PI / 3;
    csFigure(cx + Math.cos(ang) * cw * .38, cy + Math.sin(ang) * chh * .3 + fs(3), fs(1.7), OLIVE, a * t);
  }
  text('THE TIPPING POINT', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('PRESSURE FROM WITHIN AND WITHOUT', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('AS IN SOUTH AFRICA', fs(3), fs(4.5), { size: 3, a });
}
function sAntilaw(P) {
  const a = win(P, at('antilaw', 0), at('antilaw', .25), at('backlash', 0), at('backlash', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  // a statute and a gavel
  const px = cw * .3, py = chh * .28, pw = cw * .34, ph = chh * .46;
  csBox(px, py, pw, ph, PALE, a);
  for (let i = 0; i < 5; i++) csBox(px + fs(2), py + fs(3) + i * fs(3.4), pw - fs(4) - (i % 2) * fs(3), fs(1.1), STONE, a * .7);
  const strike = ramp(P, at('antilaw', .35), at('antilaw', .6));
  csLine(cw * .72, chh * .4 - fs(2.4) * (1 - strike), cw * .8, chh * .5 - fs(2.4) * (1 - strike), '#a5855c', a, 5);
  csBox(cw * .76, chh * .44 - fs(2.4) * (1 - strike), fs(3.6), fs(2), '#a5855c', a);
  csBox(cw * .7, chh * .56, fs(5), fs(1.2), '#a5855c', a);
  text('JULY 2011 · THE KNESSET', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('SUPPORT FOR BOYCOTT, CRIMINALIZED', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE ANTI-BOYCOTT LAW', fs(3), fs(4.5), { size: 3, a });
}
function sBacklash(P) {
  const a = win(P, at('backlash', 0), at('backlash', .25), at('burg', 0), at('burg', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  // headlines flying in
  const papers = ['AMNESTY', 'EUROPE', 'NEW YORK'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('backlash', .2 + i * .14), at('backlash', .4 + i * .14)); if (t <= 0) continue;
    const x = cw * (.14 + i * .26), y = chh * (.34 + (i % 2) * .08);
    csBox(x, y, cw * .22, chh * .3, '#ffffff', a * t);
    text(papers[i], x + cw * .11, y + fs(4.4), { size: 2.4, align: 'center', fill: TERRA, a: a * t });
    for (let j = 0; j < 4; j++) csBox(x + fs(1.6), y + fs(6.4) + j * fs(2.6), cw * .22 - fs(3.2) - (j % 2) * fs(2), fs(1), STONE, a * t * .7);
  }
  text('"A CHILLING EFFECT ON FREE EXPRESSION"', cw / 2, chh * .2, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('CONDEMNED — AND UNBOWED', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE BACKLASH', fs(3), fs(4.5), { size: 3, a });
}
function sBurg(P) {
  const a = win(P, at('burg', 0), at('burg', .25), at('torch', 0), at('torch', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  // a speaker's podium, a rug lifted
  const px = cw * .42, py = chh * .44;
  csBox(px, py, cw * .16, chh * .3, '#8a6f4d', a);
  csBox(px - fs(1.4), py - fs(2), cw * .16 + fs(2.8), fs(2.4), '#a5855c', a);
  csFigure(cw * .5, py - fs(1), fs(2.2), TERRA, a);
  const lift = ramp(P, at('burg', .3), at('burg', .8));
  csBox(cw * .16, chh * .78 - fs(3) * lift, cw * .68, fs(2.2), RED, a * .85);
  text('AVRAHAM BURG, FORMER SPEAKER', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('"A HERRENVOLK DEMOCRACY" — ILAN PAPPE', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('FROM INSIDE THE HOUSE', fs(3), fs(4.5), { size: 3, a });
}
function sTorch(P) {
  const a = ramp(P, at('torch', 0), at('torch', .3)); if (a <= 0) return;
  const rise = ramp(P, at('torch', .2), at('torch', .9));
  csBg('#1c2418', DEEP);
  // dawn on the horizon
  dot(cw * .5, chh * (.86 - .3 * rise), fs(4.5), '#e8b34b', a * rise);
  csHill(cw * .25, chh * .92, cw * .6, chh * .12, '#2a3324', a);
  csHill(cw * .78, chh * .92, cw * .55, chh * .1, '#232c1f', a);
  // a raised torch
  const tx = cw * .5, ty = chh * .62;
  csFigure(tx, ty + chh * .24, fs(2.6), PALE, a);
  csLine(tx + fs(2), ty + chh * .08, tx + fs(3.4), ty - fs(2), PALE, a, 3);
  csLine(tx + fs(3.4), ty - fs(2), tx + fs(3.4), ty - fs(5.4), '#8a6f4d', a, 4);
  ctx.globalAlpha = a; ctx.fillStyle = '#e07b2e'; ctx.beginPath();
  ctx.moveTo(tx + fs(2), ty - fs(5.4)); ctx.lineTo(tx + fs(3.4), ty - fs(5.4) - fs(3 + 2 * rise)); ctx.lineTo(tx + fs(4.8), ty - fs(5.4)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  dot(tx + fs(3.4), ty - fs(6.6), fs(1.2 + 1.2 * rise), '#e8b34b', a * .9);
  text('THE DARKEST MOMENT PRECEDES DAWN', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: PALE, a });
  text('FREEDOM · JUSTICE · EQUALITY', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('LIGHTING A TORCH WITHIN', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sInvitation(P); sFreire(P); sWithin(P); sGatekeepers(P); sSelective(P); sEquality(P);
  sCoresist(P); sWagons(P); sTipping(P); sAntilaw(P); sBacklash(P); sBurg(P); sTorch(P);
  paperTop(.6);
});
