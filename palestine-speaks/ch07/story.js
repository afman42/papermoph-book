/* story.js — Palestine Speaks, chapter 6 "Amiad Cohen": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141a22', OLIVE = '#6b7c4a', TERRA = '#b5502e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function psBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function psFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function psBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function psHouse(x, y, w, h, col, a) {
  psBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function psTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function psHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function psLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}

function sSprings(P) {
  const a = win(P, at('springs', 0), at('springs', .25), at('office', 0), at('office', .25)); if (a <= 0) return;
  psBg('#cfe0ea', SAND);
  psHill(cw * .2, chh * .62, cw * .55, chh * .2, STONE, a * .7);
  psHill(cw * .75, chh * .62, cw * .6, chh * .24, STONE, a * .5);
  const fill = ramp(P, at('springs', .2), at('springs', .8));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .66, cw * .2 * fill, chh * .07 * fill, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  psTree(cw * .16, chh * .8, fs(4), OLIVE, a); psTree(cw * .86, chh * .8, fs(4), OLIVE, a);
  psFigure(cw * .42, chh * .86, fs(2.4), TERRA, a); psFigure(cw * .58, chh * .86, fs(2.4), OLIVE, a);
  text('EIN AL-ARIK · 2012', cw / 2, chh * .22, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('WHOSE LAND IS IT?', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE SPRINGS', fs(3), fs(4.5), { size: 3, a });
}
function sOffice(P) {
  const a = win(P, at('office', 0), at('office', .25), at('roots', 0), at('roots', .25)); if (a <= 0) return;
  psBg(PALE, SAND);
  const dx = cw * .16, dy = chh * .5, dw = cw * .34, dh = chh * .26;
  psBox(dx, dy, dw, dh, '#8a6f4d', a);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('office', .2 + i * .1), at('office', .35 + i * .1)); if (t <= 0) continue;
    psBox(dx + fs(1.5) + i * fs(3.2), dy - fs(2) - (i % 2) * fs(1.2), fs(3), fs(2), '#ffffff', a * t);
  }
  ring(dx + dw * .8, dy - fs(3), fs(1.6), STONE, 2, a); dot(dx + dw * .8, dy - fs(3), fs(.5), TERRA, a);
  // truck
  const tx = cw * .6, ty = chh * .58;
  psBox(tx, ty, cw * .16, chh * .14, TERRA, a); psBox(tx + cw * .16, ty + chh * .04, cw * .07, chh * .1, TERRA, a);
  dot(tx + cw * .04, ty + chh * .15, fs(1.3), DEEP, a); dot(tx + cw * .18, ty + chh * .15, fs(1.3), DEEP, a);
  text('THE MESSY DESK', cw * .33, chh * .88, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('THE REAL OFFICE: A TRUCK', cw * .72, chh * .88, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('IN ELI', fs(3), fs(4.5), { size: 3, a });
}
function sRoots(P) {
  const a = win(P, at('roots', 0), at('roots', .25), at('johannesburg', 0), at('johannesburg', .25)); if (a <= 0) return;
  psBg('#f2e3c2', SAND);
  dot(cw * .82, chh * .22, fs(3.4), '#e8b34b', a);
  const grow = ramp(P, at('roots', .2), at('roots', .85));
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('roots', .2 + i * .12), at('roots', .4 + i * .12)); if (t <= 0) continue;
    psHouse(cw * (.12 + i * .2), chh * .68, cw * .13, chh * .14 * t, PALE, a * t);
  }
  psBox(0, chh * .82, cw, chh * .18, OLIVE, a * .35 * grow);
  text('KFAR ETZION · BORN 1982', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"WE\'RE ZIONISTS, WE\'RE GOING TO ISRAEL"', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('ROOTS', fs(3), fs(4.5), { size: 3, a });
}
function sJohannesburg(P) {
  const a = win(P, at('johannesburg', 0), at('johannesburg', .25), at('computers', 0), at('computers', .25)); if (a <= 0) return;
  psBg('#d9d3c4', '#b8b0a0');
  const bx = cw * .18, by = chh * .42, bw = cw * .5, bh = chh * .3;
  psBox(bx, by, bw, bh, '#7a7264', a);
  for (let i = 0; i < 5; i++) psBox(bx + fs(2) + i * fs(5.4), by + fs(3), fs(3.6), fs(4), SKYBLUE, a * .8);
  dot(bx + bw * .2, by + bh, fs(2), DEEP, a); dot(bx + bw * .8, by + bh, fs(2), DEEP, a);
  psFigure(bx + bw * .55, by + bh * .95, fs(2), TERRA, a);
  psFigure(cw * .82, chh * .78, fs(2.6), DEEP, a);
  psLine(cw * .82, chh * .62, cw * .88, chh * .7, DEEP, a, 3);
  text('JOHANNESBURG · APARTHEID YEARS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('AN ARMED GUARD TO SCHOOL', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('SOUTH AFRICA', fs(3), fs(4.5), { size: 3, a });
}
function sComputers(P) {
  const a = win(P, at('computers', 0), at('computers', .25), at('eli', 0), at('eli', .25)); if (a <= 0) return;
  psBg(PALE, SAND);
  const sx = cw * .2, sy = chh * .26, sw = cw * .42, sh = chh * .42;
  psBox(sx, sy, sw, sh, DEEP, a);
  ctx.globalAlpha = a; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2; ctx.strokeRect(sx, sy, sw, sh); ctx.globalAlpha = 1;
  const lines = ['<html>', '  <body>', '  hello, world', '</html>'];
  for (let i = 0; i < lines.length; i++) {
    const t = ramp(P, at('computers', .2 + i * .12), at('computers', .35 + i * .12)); if (t <= 0) continue;
    text(lines[i], sx + fs(2), sy + fs(5) + i * fs(3.4), { size: 2.4, fill: '#9fd49f', a: a * t });
  }
  psFigure(cw * .78, chh * .78, fs(2.4), TERRA, a);
  text('HTML AT THIRTEEN', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('TEACHING ADULTS COMPUTERS', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: OLIVE, a });
  chip('THE COMPUTER KID', fs(3), fs(4.5), { size: 3, a });
}
function sEli(P) {
  const a = win(P, at('eli', 0), at('eli', .25), at('yeshiva', 0), at('yeshiva', .25)); if (a <= 0) return;
  psBg('#e9dfc8', SAND);
  for (let i = 0; i < 8; i++) {
    const t = ramp(P, at('eli', .15 + i * .07), at('eli', .3 + i * .07)); if (t <= 0) continue;
    const x = cw * (.1 + i * .115), y = chh * (.72 - (i % 2) * .06);
    psHill(x, y + chh * .1, cw * .16, chh * .09, STONE, a * t * .6);
    psHouse(x - cw * .035, y - chh * .1 * t, cw * .07, chh * .09 * t, PALE, a * t);
  }
  text('ELI · FOUNDED 1986', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('EIGHT HILLTOPS · A MILLION JEWS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE SETTLEMENT', fs(3), fs(4.5), { size: 3, a });
}
function sYeshiva(P) {
  const a = win(P, at('yeshiva', 0), at('yeshiva', .25), at('unrecognized', 0), at('unrecognized', .25)); if (a <= 0) return;
  psBg('#efe6d0', SAND);
  // open book
  const bx = cw * .5, by = chh * .55;
  ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx - cw * .18, by - chh * .1); ctx.lineTo(bx - cw * .18, by + chh * .12); ctx.lineTo(bx, by + chh * .2); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx + cw * .18, by - chh * .1); ctx.lineTo(bx + cw * .18, by + chh * .12); ctx.lineTo(bx, by + chh * .2); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psLine(bx, by, bx, by + chh * .2, STONE, a, 2);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('yeshiva', .2 + i * .08), at('yeshiva', .35 + i * .08)); if (t <= 0) continue;
    psFigure(cw * (.2 + i * .12), chh * .86, fs(1.8), OLIVE, a * t);
  }
  text('BNEI DAVID · 1989', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('TORAH → BETTER SOLDIERS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE FIRST PRE-ARMY YESHIVA', fs(3), fs(4.5), { size: 3, a });
}
function sUnrecognized(P) {
  const a = win(P, at('unrecognized', 0), at('unrecognized', .25), at('golani', 0), at('golani', .25)); if (a <= 0) return;
  psBg('#e3dbc8', SAND);
  const areas = [['A', OLIVE], ['B', SKYBLUE], ['C', TERRA]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('unrecognized', .2 + i * .12), at('unrecognized', .38 + i * .12)); if (t <= 0) continue;
    const x = cw * (.14 + i * .26);
    psBox(x, chh * .34, cw * .22, chh * .36, areas[i][1], a * t * .45);
    ctx.globalAlpha = a * t; ctx.strokeStyle = areas[i][1]; ctx.lineWidth = 2.5; ctx.strokeRect(x, chh * .34, cw * .22, chh * .36); ctx.globalAlpha = 1;
    text(areas[i][0], x + cw * .11, chh * .56, { size: 5, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('?', cw * .5, chh * .84, { size: 5, align: 'center', fill: RED, a });
  text('AREAS A · B · C', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NOT LEGALLY RECOGNIZED', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('WHOSE LAW APPLIES?', fs(3), fs(4.5), { size: 3, a });
}
function sGolani(P) {
  const a = win(P, at('golani', 0), at('golani', .25), at('gaza', 0), at('gaza', .25)); if (a <= 0) return;
  psBg('#2a3138', DEEP);
  const bx = cw * .3, by = chh * .3, bw = cw * .4, bh = chh * .44;
  psBox(bx, by, bw, bh, '#4a5058', a);
  const blast = ramp(P, at('golani', .3), at('golani', .7));
  psBox(bx + bw * .55, by + bh * .3, bw * .3 * blast, bh * .3 * blast, '#e8b34b', a * blast);
  ctx.globalAlpha = a * blast; ctx.strokeStyle = '#e8b34b'; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    ctx.moveTo(bx + bw * .7, by + bh * .45);
    ctx.lineTo(bx + bw * .7 + Math.cos(ang) * fs(3) * blast, by + bh * .45 + Math.sin(ang) * fs(3) * blast);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  psFigure(cw * .16, chh * .82, fs(2.2), PALE, a);
  text('GOLANI DEMOLITION UNIT', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('RDX · C-4 · ONE ROOM AT A TIME', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE ARMY', fs(3), fs(4.5), { size: 3, a });
}
function sGaza(P) {
  const a = win(P, at('gaza', 0), at('gaza', .25), at('m16', 0), at('m16', .25)); if (a <= 0) return;
  psBg('#232a33', DEEP);
  dot(cw * .85, chh * .18, fs(2.6), PALE, a * .9);
  psHill(cw * .3, chh * .86, cw * .7, chh * .16, '#3a4149', a);
  psHill(cw * .78, chh * .86, cw * .6, chh * .12, '#333a43', a);
  psFigure(cw * .5, chh * .8, fs(2.6), PALE, a);
  text('?', cw * .56, chh * .42, { size: 6, align: 'center', fill: '#e8b34b', a });
  text('GAZA · 2004–2005', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('HOW DO YOU BE MORAL IN WAR?', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE HARDEST YEARS', fs(3), fs(4.5), { size: 3, a });
}
function sM16(P) {
  const a = win(P, at('m16', 0), at('m16', .25), at('surrounded', 0), at('surrounded', .25)); if (a <= 0) return;
  psBg('#efe6d0', SAND);
  psHouse(cw * .12, chh * .55, cw * .22, chh * .22, PALE, a);
  psFigure(cw * .55, chh * .82, fs(2.8), TERRA, a);
  psLine(cw * .55, chh * .66, cw * .68, chh * .58, DEEP, a, 4);
  psFigure(cw * .78, chh * .82, fs(2.4), OLIVE, a);
  psFigure(cw * .86, chh * .86, fs(1.6), OLIVE, a);
  text('MARRIED IN 2007', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"MARRIED TO MY WIFE AND MY M-16"', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('HEAD OF SECURITY', fs(3), fs(4.5), { size: 3, a });
}
function sSurrounded(P) {
  const a = win(P, at('surrounded', 0), at('surrounded', .25), at('fire', 0), at('fire', .25)); if (a <= 0) return;
  psBg('#232a33', DEEP);
  const cx = cw * .5, cy = chh * .55;
  const pulse = ramp(P, at('surrounded', .2), at('surrounded', .9));
  ring(cx, cy, fs(4 + 5 * pulse), SKYBLUE, 2, a * .7);
  ring(cx, cy, fs(7 + 7 * pulse), SKYBLUE, 2, a * .4);
  psHouse(cx - cw * .05, cy - chh * .06, cw * .1, chh * .11, PALE, a);
  for (let i = 0; i < 14; i++) {
    const ang = i * (Math.PI * 2 / 14);
    dot(cx + Math.cos(ang) * cw * .36, cy + Math.sin(ang) * chh * .3, fs(1.1), '#e8b34b', a * .9);
  }
  text('4,000 SETTLERS · 12,000–15,000 NEIGHBORS', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: PALE, a });
  text('STONES DAILY · MOLOTOVS WEEKLY', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('SURROUNDED', fs(3), fs(4.5), { size: 3, a });
}
function sFire(P) {
  const a = win(P, at('fire', 0), at('fire', .25), at('settler', 0), at('settler', .25)); if (a <= 0) return;
  psBg('#e9d9bd', SAND);
  for (let i = 0; i < 5; i++) psTree(cw * (.14 + i * .18), chh * .82, fs(4.4), OLIVE, a);
  const burn = ramp(P, at('fire', .2), at('fire', .6));
  const out = ramp(P, at('fire', .55), at('fire', .95));
  for (let i = 0; i < 5; i++) {
    const f = burn * (1 - out); if (f <= 0) continue;
    const x = cw * (.14 + i * .18);
    ctx.globalAlpha = a * f; ctx.fillStyle = '#e07b2e'; ctx.beginPath();
    ctx.moveTo(x - fs(1.4), chh * .72); ctx.lineTo(x, chh * .55 - fs(1) * f); ctx.lineTo(x + fs(1.4), chh * .72); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  psFigure(cw * .5, chh * .9, fs(2.2), TERRA, a);
  psLine(cw * .52, chh * .78, cw * .62, chh * .68, SKYBLUE, a * out, 3);
  text('THE OLIVE GROVE FIRE', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('HE PUT IT OUT HIMSELF', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('KARYUT · SUMMER 2010', fs(3), fs(4.5), { size: 3, a });
}
function sSettler(P) {
  const a = win(P, at('settler', 0), at('settler', .25), at('optimistic', 0), at('optimistic', .25)); if (a <= 0) return;
  psBg('#f2e3c2', SAND);
  dot(cw * .5, chh * .3, fs(4), '#e8b34b', a);
  const grow = ramp(P, at('settler', .2), at('settler', .85));
  psHouse(cw * .38, chh * .62, cw * .24, chh * .2 * grow, PALE, a);
  psTree(cw * .2, chh * .86, fs(4) * grow, OLIVE, a); psTree(cw * .8, chh * .86, fs(4) * grow, OLIVE, a);
  psFigure(cw * .46, chh * .9, fs(2), TERRA, a); psFigure(cw * .55, chh * .9, fs(2), OLIVE, a); psFigure(cw * .62, chh * .92, fs(1.4), OLIVE, a);
  text('"SETTLER" IS A GOOD WORD', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('LIVING WITH THE LAND', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('BUILD AND GROW', fs(3), fs(4.5), { size: 3, a });
}
function sOptimistic(P) {
  const a = ramp(P, at('optimistic', 0), at('optimistic', .3)); if (a <= 0) return;
  const rise = ramp(P, at('optimistic', .2), at('optimistic', .9));
  psBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.78 - .42 * rise), fs(4.5), '#e8b34b', a);
  psHill(cw * .25, chh * .9, cw * .6, chh * .12, STONE, a * .6);
  psHill(cw * .78, chh * .9, cw * .55, chh * .1, STONE, a * .45);
  psFigure(cw * .44, chh * .86, fs(1.6), TERRA, a); psFigure(cw * .56, chh * .86, fs(1.6), OLIVE, a);
  text('VERY OPTIMISTIC ABOUT LIFE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('CRITICISM COMES FROM BELIEF', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sSprings(P); sOffice(P); sRoots(P); sJohannesburg(P); sComputers(P); sEli(P);
  sYeshiva(P); sUnrecognized(P); sGolani(P); sGaza(P); sM16(P); sSurrounded(P);
  sFire(P); sSettler(P); sOptimistic(P);
  paperTop(.6);
});
