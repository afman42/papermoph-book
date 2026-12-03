/* story.js — The Punishment of Gaza, column 34 "The Silence of the Jurists": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b', AMBER = '#e8b34b';

function pgBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function pgFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function pgBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function pgHouse(x, y, w, h, col, a) {
  pgBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function pgHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgScales(x, y, s, col, a) {
  pgLine(x, y, x, y + s * 2.2, col, a, 3);
  pgLine(x - s * 1.6, y + s * .5, x + s * 1.6, y + s * .5, col, a, 3);
  pgLine(x - s * 1.6, y + s * .5, x - s * 1.6, y + s * 1.2, col, a, 2);
  pgLine(x + s * 1.6, y + s * .5, x + s * 1.6, y + s * 1.2, col, a, 2);
  pgBox(x - s * 2.1, y + s * 1.2, s, fs(.9), col, a);
  pgBox(x + s * 1.1, y + s * 1.2, s, fs(.9), col, a);
  dot(x, y, s * .3, col, a);
}

function sArmy(P) {
  const a = win(P, at('army', 0), at('army', .25), at('barak', 0), at('barak', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('army', .1 + (r * 7 + i) * .02), at('army', .25 + (r * 7 + i) * .02)); if (t <= 0) continue;
    pgFigure(cw * (.14 + i * .12), chh * (.52 + r * .13), fs(2), PALE, a * t * .9);
  }
  const flat = ramp(P, at('army', .5), at('army', .9));
  pgLine(cw * .2, chh * .3, cw * .8, chh * .3, AMBER, a, 3);
  text('41,000 ATTORNEYS', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: PALE, a });
  text('THE SILENCE ROARS', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: AMBER, a: a * flat });
  chip('FEBRUARY 1, 2009', fs(3), fs(4.5), { size: 3, a });
}
function sBarak(P) {
  const a = win(P, at('barak', 0), at('barak', .25), at('cheshin', 0), at('cheshin', .25)); if (a <= 0) return;
  pgBg('#2a2019', DEEP);
  const cx = cw * .5, cy = chh * .56;
  pgBox(cx - cw * .12, cy - chh * .22, cw * .24, chh * .34, '#4a3a2a', a);
  pgBox(cx - cw * .1, cy - chh * .2, cw * .2, chh * .3, '#5a4632', a);
  pgBox(cx - cw * .14, cy + chh * .1, cw * .28, chh * .08, '#4a3a2a', a);
  pgScales(cx, cy - chh * .3, fs(2.2), AMBER, a);
  const ask = ramp(P, at('barak', .3), at('barak', .8));
  text('?', cx + cw * .24, cy - chh * .1, { size: 6, align: 'center', fill: AMBER, a: a * ask });
  text('WHERE IS AHARON BARAK?', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: PALE, a });
  text('THE CHAIR IS EMPTY', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('WHEN WE REALLY NEED HIM', fs(3), fs(4.5), { size: 3, a });
}
function sCheshin(P) {
  const a = win(P, at('cheshin', 0), at('cheshin', .25), at('crimes', 0), at('crimes', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  const drop = ramp(P, at('cheshin', .2), at('cheshin', .85));
  pgFigure(cw * .5, chh * .84, fs(3.2), '#3a3a32', a);
  const hx = cw * (.5 + .14 * (1 - drop)), hy = chh * (.52 + .18 * drop);
  pgLine(cw * .5, chh * .62, hx, hy, '#3a3a32', a, 4);
  dot(hx, hy, fs(1.1), '#3a3a32', a);
  pgScales(cw * .78, chh * .3, fs(2), OLIVE, a * (1 - drop * .6));
  text('HE ONCE THREATENED TO CUT OFF A HAND', cw / 2, chh * .15, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('NOW HE DOES NOT SAY A WORD', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('WHERE IS MISHAEL CHESHIN?', fs(3), fs(4.5), { size: 3, a });
}
function sCrimes(P) {
  const a = win(P, at('crimes', 0), at('crimes', .25), at('website', 0), at('website', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const px = cw * .18, py = chh * .24, pw = cw * .64, ph = chh * .52;
  pgBox(px, py, pw, ph, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(px, py, pw, ph); ctx.globalAlpha = 1;
  text('CHARGE SHEET', cw / 2, py + fs(6), { size: 3, align: 'center', fill: RED, a, weight: 'bold' });
  const items = ['WHITE PHOSPHORUS', 'BOMBED CONVOYS', 'MEDICAL CREWS', 'INDISCRIMINATE BOMBING'];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('crimes', .2 + i * .12), at('crimes', .38 + i * .12)); if (t <= 0) continue;
    text('— ' + items[i], px + fs(4), py + fs(12) + i * fs(4.2), { size: 2.4, fill: '#3a3a32', a: a * t });
  }
  text('DO THEY NOT KNOW?', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THESE ARE CONSIDERED WAR CRIMES', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE CHARGES', fs(3), fs(4.5), { size: 3, a });
}
function sWebsite(P) {
  const a = win(P, at('website', 0), at('website', .25), at('flowers', 0), at('flowers', .25)); if (a <= 0) return;
  pgBg('#e3dbc8', SAND);
  const sx = cw * .18, sy = chh * .22, sw = cw * .64, sh = chh * .52;
  pgBox(sx, sy, sw, sh, '#ffffff', a);
  pgBox(sx, sy, sw, chh * .08, SKYBLUE, a);
  text('ISRAEL BAR ASSOCIATION', cw / 2, sy + chh * .055, { size: 2.3, align: 'center', fill: PALE, a });
  const items = ['RESERVIST RIGHTS', 'DISCOUNTS FOR BUSINESS OWNERS', 'MEMBERSHIP FEES — BY WAY OF THE BAR'];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('website', .2 + i * .14), at('website', .38 + i * .14)); if (t <= 0) continue;
    pgBox(sx + fs(3), sy + chh * .14 + i * chh * .11, sw - fs(6), chh * .08, PALE, a * t);
    text(items[i], cw / 2, sy + chh * .2 + i * chh * .11, { size: 2.1, align: 'center', fill: '#3a3a32', a: a * t });
  }
  const missing = ramp(P, at('website', .6), at('website', .95));
  text('WAR CRIMES: —', cw / 2, sy + chh * .47, { size: 2.4, align: 'center', fill: RED, a: a * missing });
  text('THE BAR\'S PREOCCUPATIONS', cw / 2, chh * .13, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('NOT ONE WORD', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE WEBSITE', fs(3), fs(4.5), { size: 3, a });
}
function sFlowers(P) {
  const a = win(P, at('flowers', 0), at('flowers', .25), at('division', 0), at('division', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  const bloom = ramp(P, at('flowers', .15), at('flowers', .85));
  const cx = cw * .5, cy = chh * .44;
  for (let i = 0; i < 6; i++) {
    const ang = i * Math.PI / 3;
    dot(cx + Math.cos(ang) * fs(3.4) * bloom, cy + Math.sin(ang) * fs(3.4) * bloom, fs(2.2) * bloom, i % 2 ? AMBER : RED, a * .9);
  }
  dot(cx, cy, fs(2.4) * bloom, '#e07b2e', a);
  pgLine(cx, cy + fs(3), cx, chh * .78, OLIVE, a, 4);
  pgBox(cx - cw * .05, chh * .78, cw * .1, chh * .1, SKYBLUE, a);
  pgFigure(cw * .22, chh * .88, fs(2), OLIVE, a);
  pgFigure(cw * .78, chh * .88, fs(2), OLIVE, a);
  text('"FLOWER DESIGN — A FUN-FILLED WORKSHOP"', cw / 2, chh * .16, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('WHILE HUNDREDS OF CHILDREN LIE DEAD', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('BUSY WITH FLOWERS', fs(3), fs(4.5), { size: 3, a });
}
function sDivision(P) {
  const a = win(P, at('division', 0), at('division', .25), at('lecture', 0), at('lecture', .25)); if (a <= 0) return;
  pgBg('#2a2019', DEEP);
  const stamp = ramp(P, at('division', .2), at('division', .8));
  pgBox(cw * .2, chh * .3, cw * .6, chh * .4, '#ffffff', a);
  text('POLICE GRADUATION BOMBED', cw / 2, chh * .42, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('PHONE CALL = WARNING', cw / 2, chh * .5, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  ctx.globalAlpha = a * stamp; ctx.strokeStyle = OLIVE; ctx.lineWidth = 4; ctx.strokeRect(cw * .32, chh * .56, cw * .36, chh * .09); ctx.globalAlpha = 1;
  text('LEGITIMATE', cw / 2, chh * .625, { size: 2.8, align: 'center', fill: OLIVE, a: a * stamp, weight: 'bold' });
  pgFigure(cw * .5, chh * .9, fs(2.2), PALE, a);
  text('THE INTERNATIONAL LAW DIVISION', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('LEGITIMIZING EVERY ACT', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('PIERCING OBEDIENCE', fs(3), fs(4.5), { size: 3, a });
}
function sLecture(P) {
  const a = win(P, at('lecture', 0), at('lecture', .25), at('cases', 0), at('cases', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgBox(cw * .12, chh * .24, cw * .5, chh * .34, '#3a4a3a', a);
  const write = ramp(P, at('lecture', .2), at('lecture', .8));
  text('MASS KILLING', cw * .37, chh * .38, { size: 2.8, align: 'center', fill: PALE, a });
  text('= PERMITTED', cw * .37, chh * .48, { size: 2.8, align: 'center', fill: AMBER, a: a * write });
  pgFigure(cw * .72, chh * .62, fs(2.8), TERRA, a);
  pgLine(cw * .72, chh * .48, cw * .6, chh * .4, TERRA, a, 3);
  for (let i = 0; i < 4; i++) pgFigure(cw * (.2 + i * .18), chh * .9, fs(1.8), OLIVE, a);
  text('A DOCTRINE GOES TO UNIVERSITY', cw / 2, chh * .15, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('"DEVIOUS JURISPRUDENCE"', cw / 2, chh * .97, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('TEL AVIV UNIVERSITY', fs(3), fs(4.5), { size: 3, a });
}
function sCases(P) {
  const a = win(P, at('cases', 0), at('cases', .25), at('rest', 0), at('rest', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  dot(cw * .5, chh * .44, fs(7), SKYBLUE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = OLIVE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.arc(cw * .5, chh * .44, fs(7), 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
  pgLine(cw * .5 - fs(7), chh * .44, cw * .5 + fs(7), chh * .44, OLIVE, a, 1.5);
  const stack = ramp(P, at('cases', .15), at('cases', .9));
  for (let i = 0; i < 5; i++) {
    const t = clamp(stack * 5 - i, 0, 1); if (t <= 0) continue;
    pgBox(cw * .68, chh * (.78 - i * .07), cw * .2, chh * .055, i % 2 ? PALE : '#ffffff', a * t);
    pgBox(cw * .12, chh * (.78 - i * .07), cw * .2, chh * .055, i % 2 ? '#ffffff' : PALE, a * t);
  }
  text('CASES PREPARED AROUND THE WORLD', cw / 2, chh * .15, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('NOT WHETHER — WHO IS RESPONSIBLE', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('SILENCE AT HOME', fs(3), fs(4.5), { size: 3, a });
}
function sRest(P) {
  const a = ramp(P, at('rest', 0), at('rest', .3)); if (a <= 0) return;
  pgBg('#f7ecd2', '#e9d9bd');
  const cx = cw * .5, cy = chh * .5;
  pgFigure(cx, chh * .84, fs(2.8), '#3a3a32', a);
  const zzz = ramp(P, at('rest', .2), at('rest', .9));
  for (let i = 0; i < 3; i++) {
    const t = clamp(zzz * 3 - i, 0, 1); if (t <= 0) continue;
    text('Z', cx + fs(2.4 + i * 1.6), cy - fs(2 + i * 2.2), { size: 2.2 + i * .6, align: 'center', fill: STONE, a: a * t * .8 });
  }
  pgBox(cx - cw * .2, chh * .62, cw * .4, chh * .09, '#ffffff', a);
  text('MEMBERSHIP PAYMENTS', cx, chh * .685, { size: 2.2, align: 'center', fill: '#3a3a32', a });
  pgScales(cw * .16, chh * .3, fs(1.8), STONE, a * .7);
  pgScales(cw * .84, chh * .3, fs(1.8), STONE, a * .7);
  text('DON\'T DISTURB THEM', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THEY ARE AT REST', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sArmy(P); sBarak(P); sCheshin(P); sCrimes(P); sWebsite(P); sFlowers(P);
  sDivision(P); sLecture(P); sCases(P); sRest(P);
  paperTop(.6);
});
