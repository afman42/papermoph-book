/* story.js — Ten Myths About Israel, chapter 8 "The Oslo Mythologies": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#171410', OLIVE = '#6b7c4a', TERRA = '#8a6d2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function tmBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function tmFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function tmBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function tmHouse(x, y, w, h, col, a) {
  tmBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function tmTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function tmHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function tmLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function tmDome(x, y, r, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.arc(x, y, r, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sLawn(P) {
  const a = win(P, at('lawn', 0), at('lawn', .25), at('madrid', 0), at('madrid', .25)); if (a <= 0) return;
  tmBg('#cfe0ea', '#e9dfc8');
  tmBox(0, chh * .72, cw, chh * .28, OLIVE, a * .55);
  tmBox(cw * .36, chh * .3, cw * .28, chh * .42, PALE, a);
  tmBox(cw * .46, chh * .22, cw * .08, chh * .08, PALE, a);
  const meet = ramp(P, at('lawn', .25), at('lawn', .85));
  tmFigure(cw * (.38 + .08 * meet), chh * .86, fs(2.3), DEEP, a);
  tmFigure(cw * (.62 - .08 * meet), chh * .86, fs(2.3), OLIVE, a);
  tmLine(cw * .47, chh * .74, cw * .53, chh * .74, DEEP, a * meet, 4);
  text('SEPTEMBER 13, 1993', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('THE WHITE HOUSE LAWN', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE OSLO ACCORD', fs(3), fs(4.5), { size: 3, a });
}
function sMadrid(P) {
  const a = win(P, at('madrid', 0), at('madrid', .25), at('subcontractor', 0), at('subcontractor', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const tx = cw * .2, ty = chh * .52, tw = cw * .6, th = chh * .22;
  tmBox(tx, ty, tw, th, '#8a6f4d', a);
  for (let i = 0; i < 4; i++) tmFigure(tx + tw * (.14 + i * .24), ty - chh * .02, fs(2), i % 2 ? OLIVE : DEEP, a);
  const away = ramp(P, at('madrid', .3), at('madrid', .9));
  tmFigure(cw * (.5 + .3 * away), chh * .88, fs(2), RED, a);
  tmFigure(cw * (.5 - .3 * away), chh * .88, fs(2), SKYBLUE, a);
  text('MADRID · 1991: AMERICAN PRESSURE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('SO A BACK CHANNEL IN OSLO', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('WHY OSLO?', fs(3), fs(4.5), { size: 3, a });
}
function sSubcontractor(P) {
  const a = win(P, at('subcontractor', 0), at('subcontractor', .25), at('partition', 0), at('partition', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  tmFigure(cw * .32, chh * .78, fs(2.8), DEEP, a);
  tmFigure(cw * .68, chh * .82, fs(2.2), OLIVE, a);
  const hand = ramp(P, at('subcontractor', .25), at('subcontractor', .85));
  tmBox(cw * (.4 + .12 * hand), chh * .56, cw * .14, chh * .1, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * (.4 + .12 * hand), chh * .56, cw * .14, chh * .1); ctx.globalAlpha = 1;
  text('GUARANTEE: NO RESISTANCE', cw * .6, chh * .5, { size: 2.3, align: 'center', fill: RED, a: a * hand });
  text('IMPOSSIBLE TERMS FROM THE START', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ISRAEL\'S SECURITY SUBCONTRACTOR', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE FIRST MYTH', fs(3), fs(4.5), { size: 3, a });
}
function sPartition(P) {
  const a = win(P, at('partition', 0), at('partition', .25), at('swisscheese', 0), at('swisscheese', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  const split = ramp(P, at('partition', .25), at('partition', .9));
  tmBox(cw * .12, chh * .3, cw * .76, chh * .46, OLIVE, a * .35);
  tmBox(cw * .12, chh * .3, cw * .76 * .8, chh * .46, SKYBLUE, a * .4 * split);
  tmLine(cw * (.12 + .76 * .8), chh * .3, cw * (.12 + .76 * .8), chh * .76, DEEP, a * split, 3);
  text('80%', cw * .42, chh * .56, { size: 4, align: 'center', fill: '#3a3a32', a: a * split });
  text('20%', cw * .81, chh * .56, { size: 3, align: 'center', fill: RED, a: a * split });
  text('PEEL 1937 · UN 1947 · "TERRITORIES FOR PEACE"', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('PARTITION OF WHAT WAS LEFT', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE PARTITION IDEA', fs(3), fs(4.5), { size: 3, a });
}
function sSwisscheese(P) {
  const a = win(P, at('swisscheese', 0), at('swisscheese', .25), at('deferred', 0), at('deferred', .25)); if (a <= 0) return;
  tmBg('#f2e3c2', SAND);
  const holes = [[.3, .42, 3.2], [.55, .36, 2.4], [.72, .5, 3], [.42, .62, 2.6], [.63, .68, 2.2], [.25, .64, 1.8]];
  tmBox(cw * .14, chh * .28, cw * .72, chh * .5, '#e8c96a', a * .8);
  for (let i = 0; i < holes.length; i++) {
    const t = ramp(P, at('swisscheese', .2 + i * .09), at('swisscheese', .36 + i * .09)); if (t <= 0) continue;
    dot(cw * holes[i][0], chh * holes[i][1], fs(holes[i][2]) * t, SAND, a * t);
    ring(cw * holes[i][0], chh * holes[i][1], fs(holes[i][2]) * t, STONE, 2, a * t);
  }
  text('OSLO II · 1995', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('CANTONS AND BANTUSTANS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: RED, a });
  chip('A SWISS CHEESE MAP', fs(3), fs(4.5), { size: 3, a });
}
function sDeferred(P) {
  const a = win(P, at('deferred', 0), at('deferred', .25), at('refugees', 0), at('refugees', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const cx = cw * .5, cy = chh * .52, r = fs(8);
  ring(cx, cy, r, DEEP, 3, a);
  const tick = ramp(P, at('deferred', .2), at('deferred', .95));
  const ang = -Math.PI / 2 + tick * Math.PI * 2;
  tmLine(cx, cy, cx + Math.cos(ang) * r * .7, cy + Math.sin(ang) * r * .7, RED, a, 4);
  tmLine(cx, cy, cx + r * .4, cy + r * .3, DEEP, a, 3);
  const issues = ['JERUSALEM', 'REFUGEES', 'SETTLEMENTS'];
  for (let i = 0; i < 3; i++) text(issues[i], cw * (.22 + i * .28), chh * .88, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('FIVE YEARS OF WAITING', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE SECOND STAGE NEVER BEGAN', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: RED, a });
  chip('DEFERRED', fs(3), fs(4.5), { size: 3, a });
}
function sRefugees(P) {
  const a = win(P, at('refugees', 0), at('refugees', .25), at('campdavid', 0), at('campdavid', .25)); if (a <= 0) return;
  tmBg('#e3dbc8', SAND);
  const walk = ramp(P, at('refugees', .2), at('refugees', .9));
  tmHouse(cw * .66, chh * .5, cw * .18, chh * .2, PALE, a);
  tmTree(cw * .9, chh * .78, fs(3.4), OLIVE, a);
  for (let i = 0; i < 4; i++) tmFigure(cw * (.14 + i * .09 + walk * .12), chh * .84, fs(1.8), OLIVE, a);
  tmLine(cw * .6, chh * .4, cw * .6, chh * .82, RED, a, 4);
  text('×', cw * .6, chh * .36, { size: 4, align: 'center', fill: RED, a });
  text('LAUSANNE 1949 → OSLO 1993', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('BURIED IN A SUBCLAUSE', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE RIGHT OF RETURN', fs(3), fs(4.5), { size: 3, a });
}
function sCampdavid(P) {
  const a = win(P, at('campdavid', 0), at('campdavid', .25), at('reality', 0), at('reality', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const tx = cw * .2, ty = chh * .52, tw = cw * .6, th = chh * .24;
  tmBox(tx, ty, tw, th, '#8a6f4d', a);
  tmFigure(tx + tw * .2, ty - chh * .02, fs(2.2), DEEP, a);
  tmFigure(tx + tw * .5, ty - chh * .02, fs(2.2), SKYBLUE, a);
  tmFigure(tx + tw * .8, ty - chh * .02, fs(2.2), OLIVE, a);
  const offer = ramp(P, at('campdavid', .25), at('campdavid', .85));
  tmBox(tx + tw * .3, ty - chh * .2 * offer, tw * .4, chh * .13, '#ffffff', a * offer);
  text('ABU DIS', tx + tw * .5, ty - chh * .12 * offer, { size: 2.4, align: 'center', fill: RED, a: a * offer });
  text('CAMP DAVID · SUMMER 2000', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('A STATE WITHOUT RETURN', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE FINAL OFFER', fs(3), fs(4.5), { size: 3, a });
}
function sReality(P) {
  const a = win(P, at('reality', 0), at('reality', .25), at('sharon', 0), at('sharon', .25)); if (a <= 0) return;
  tmBg('#d9d3c4', '#b8b0a0');
  const grow = ramp(P, at('reality', .2), at('reality', .9));
  tmBox(cw * .1, chh * .62, cw * .8, chh * .05, STONE, a);
  tmBox(cw * .44, chh * .4, cw * .12, chh * .22, '#6b5a3e', a);
  tmLine(cw * .5, chh * .4, cw * .62, chh * .34, '#6b5a3e', a, 4);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('reality', .2 + i * .12), at('reality', .38 + i * .12)); if (t <= 0) continue;
    tmHouse(cw * (.62 + i * .08), chh * .5, cw * .06, chh * .1 * t, PALE, a * t);
  }
  for (let i = 0; i < 4; i++) tmFigure(cw * (.16 + i * .07), chh * .82, fs(1.7), OLIVE, a);
  text('LIFE ONLY GOT WORSE SINCE OSLO', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('ARAFAT ASKED FOR CHANGE — BARAK REFUSED', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: RED, a });
  chip('THE REALITY ON THE GROUND', fs(3), fs(4.5), { size: 3, a });
}
function sSharon(P) {
  const a = win(P, at('sharon', 0), at('sharon', .25), at('boomerang', 0), at('boomerang', .25)); if (a <= 0) return;
  tmBg('#f2e3c2', SAND);
  dot(cw * .84, chh * .18, fs(2.8), '#e8b34b', a);
  tmBox(cw * .3, chh * .56, cw * .4, chh * .2, PALE, a);
  tmDome(cw * .5, chh * .56, fs(5.5), '#c9a227', a);
  tmLine(cw * .5, chh * .56 - fs(5.5), cw * .5, chh * .56 - fs(7.5), '#c9a227', a, 3);
  const enter = ramp(P, at('sharon', .25), at('sharon', .85));
  tmFigure(cw * (.2 + .18 * enter), chh * .86, fs(2.2), DEEP, a);
  for (let i = 0; i < 4; i++) tmFigure(cw * (.24 + .18 * enter + i * .06), chh * .88, fs(1.7), DEEP, a * .8);
  for (let i = 0; i < 3; i++) tmFigure(cw * (.66 + i * .08), chh * .86, fs(1.9), OLIVE, a);
  text('HARAM AL-SHARIF · SEPTEMBER 2000', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('THE VISIT THAT IGNITED PROTEST', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: RED, a });
  chip('SHARON\'S TOUR', fs(3), fs(4.5), { size: 3, a });
}
function sBoomerang(P) {
  const a = win(P, at('boomerang', 0), at('boomerang', .25), at('mitchell', 0), at('mitchell', .25)); if (a <= 0) return;
  tmBg('#2a2419', DEEP);
  const fly = ramp(P, at('boomerang', .2), at('boomerang', .9));
  ctx.globalAlpha = a * .5; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.setLineDash([4, 6]); ctx.beginPath();
  ctx.arc(cw * .5, chh * .5, cw * .3, Math.PI * .9, Math.PI * .9 + fly * Math.PI * 1.4); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  const ang = Math.PI * .9 + fly * Math.PI * 1.4;
  const bx = cw * .5 + Math.cos(ang) * cw * .3, by = chh * .5 + Math.sin(ang) * cw * .3;
  tmLine(bx - fs(1.6), by - fs(1), bx + fs(1.6), by + fs(1), '#e8b34b', a, 5);
  tmLine(bx - fs(1.6), by + fs(1), bx + fs(1.6), by - fs(1), '#e8b34b', a, 5);
  tmFigure(cw * .5, chh * .62, fs(2.6), PALE, a);
  text('HUMILIATED IN LEBANON', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('AN ARMY NEEDING A SHOW OF FORCE', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('BOOMERANG', fs(3), fs(4.5), { size: 3, a });
}
function sMitchell(P) {
  const a = win(P, at('mitchell', 0), at('mitchell', .25), at('charade', 0), at('charade', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const bx = cw * .22, by = chh * .28, bw = cw * .56, bh = chh * .44;
  tmBox(bx, by, bw, bh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh); ctx.globalAlpha = 1;
  const lines = ['"NO BASIS TO CONCLUDE', 'A DELIBERATE PLAN', 'OF VIOLENCE BY THE PA"', 'SHARON PROVOKED UNREST'];
  for (let i = 0; i < lines.length; i++) {
    const t = ramp(P, at('mitchell', .2 + i * .13), at('mitchell', .36 + i * .13)); if (t <= 0) continue;
    text(lines[i], bx + bw / 2, by + fs(6.5) + i * fs(4.2), { size: 2.2, align: 'center', fill: i === 3 ? RED : '#3a3a32', a: a * t, italic: i < 3 });
  }
  text('THE MITCHELL REPORT · 2001', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE SECOND MYTH FALLS', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE VERDICT', fs(3), fs(4.5), { size: 3, a });
}
function sCharade(P) {
  const a = ramp(P, at('charade', 0), at('charade', .3)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  const grow = ramp(P, at('charade', .2), at('charade', .9));
  tmBox(0, chh * .82, cw, chh * .18, OLIVE, a * .3);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('charade', .15 + i * .1), at('charade', .3 + i * .1)); if (t <= 0) continue;
    const x = cw * (.1 + i * .15), y = chh * (.7 - (i % 2) * .07);
    tmHill(x, y + chh * .12, cw * .18, chh * .07, STONE, a * t * .6);
    tmHouse(x - cw * .04, y - chh * .08 * t, cw * .08, chh * .1 * t, PALE, a * t);
  }
  tmBox(cw * .42, chh * .3, cw * .16, chh * .1, '#ffffff', a * (1 - grow * .6));
  text('PEACE', cw * .5, chh * .375, { size: 2.6, align: 'center', fill: '#3a3a32', a: a * (1 - grow * .6) });
  text('SETTLEMENTS GREW DURING THE TALKS', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('A REARRANGEMENT OF CONTROL', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: RED, a });
}

scrollStory(P => {
  sLawn(P); sMadrid(P); sSubcontractor(P); sPartition(P); sSwisscheese(P); sDeferred(P);
  sRefugees(P); sCampdavid(P); sReality(P); sSharon(P); sBoomerang(P); sMitchell(P);
  sCharade(P);
  paperTop(.6);
});
