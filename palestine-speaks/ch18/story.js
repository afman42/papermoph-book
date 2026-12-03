/* story.js — Palestine Speaks, Appendix: Timeline of Modern Palestine: one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141a22', OLIVE = '#6b7c4a', TERRA = '#b5502e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function psBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function psBox(x, y, w, h, fill, a) { ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1; }
function psFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function psHouse(x, y, w, h, col, a) {
  psBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - fs(.6), y); ctx.lineTo(x + w / 2, y - h * .45); ctx.lineTo(x + w + fs(.6), y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psBox(x + w * .38, y + h * .45, w * .24, h * .55, DEEP, a * .85);
}
function psArrow(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath(); ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - Math.cos(ang - .5) * fs(1.6), y2 - Math.sin(ang - .5) * fs(1.6));
  ctx.lineTo(x2 - Math.cos(ang + .5) * fs(1.6), y2 - Math.sin(ang + .5) * fs(1.6));
  ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1;
}
function psTimeline(y, t, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .08, y); ctx.lineTo(cw * .08 + cw * .84 * t, y); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .08 + cw * .84 * t, y, fs(1.1), TERRA, a);
}
function psDome(x, y, s, a) {
  psBox(x - s * 1.6, y, s * 3.2, s * 1.8, SAND, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#c9a227'; ctx.beginPath();
  ctx.arc(x, y, s * 1.1, Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
  dot(x, y - s * 1.5, s * .25, '#c9a227', a);
}
function psWall(x, y, w, h, a) {
  psBox(x, y, w, h, '#3a4350', a);
  ctx.globalAlpha = a * .8; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5;
  for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x, y + (h / 4) * i); ctx.lineTo(x + w, y + (h / 4) * i); ctx.stroke(); }
  ctx.globalAlpha = 1;
}
function psOlive(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = OLIVE; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * 2); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y - s * 2.4, s * 1.1, OLIVE, a * .9); dot(x - s * .8, y - s * 2, s * .7, OLIVE, a * .8); dot(x + s * .8, y - s * 2, s * .7, OLIVE, a * .8);
}

function sAncient(P) {
  const a = win(P, at('ancient', 0), at('ancient', .25), at('empires', 0), at('empires', .25)); if (a <= 0) return;
  psBg('#6b5a3a', '#2e2818');
  const t = ramp(P, at('ancient', .15), at('ancient', .9));
  psHouse(cw * .14, chh * .56, cw * .18, chh * .2, SAND, a);
  psHouse(cw * .36, chh * .6, cw * .14, chh * .16, PALE, a * t);
  psHouse(cw * .56, chh * .58, cw * .16, chh * .18, SAND, a * t);
  psBox(0, chh * .82, cw * .3, chh * .18, SKYBLUE, a * .7);
  psTimeline(chh * .88, t * .2, a);
  text('8000 BCE · JERICHO', cw * .5, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('CANAAN · PHILISTINES · PELESET', cw * .5, chh * .32, { size: 2.5, align: 'center', fill: SAND, a });
  chip('FIRST PERMANENT SETTLEMENTS', fs(3), fs(4.5), { size: 3, a });
}
function sEmpires(P) {
  const a = win(P, at('empires', 0), at('empires', .25), at('islam', 0), at('islam', .25)); if (a <= 0) return;
  psBg('#4a4030', '#1e1c14');
  const names = ['ISRAEL', 'JUDEA', 'ASSYRIA', 'BABYLON', 'ROME', 'BYZANTIUM'];
  const cols = [OLIVE, TERRA, STONE, SKYBLUE, RED, '#c9a227'];
  for (let i = 0; i < names.length; i++) {
    const t = ramp(P, at('empires', .15 + i * .11), at('empires', .3 + i * .11)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 3) * .28), y = chh * (.34 + Math.floor(i / 3) * .22);
    psBox(x, y, cw * .24, chh * .15, '#2a2e24', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .24, chh * .15); ctx.globalAlpha = 1;
    text(names[i], x + cw * .12, y + chh * .09, { size: 2.4, align: 'center', fill: PALE, a: a * t });
  }
  psTimeline(chh * .88, .18 + ramp(P, at('empires', .15), at('empires', .9)) * .1, a);
  text('KINGDOMS AND EMPIRES', cw * .5, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  chip('1000 BCE — 634 CE', fs(3), fs(4.5), { size: 3, a });
}
function sIslam(P) {
  const a = win(P, at('islam', 0), at('islam', .25), at('ottoman', 0), at('ottoman', .25)); if (a <= 0) return;
  psBg('#2a3a30', '#121a14');
  const t = ramp(P, at('islam', .2), at('islam', .9));
  psDome(cw * .5, chh * .5, fs(4.5), a);
  psFigure(cw * .3, chh * .82, fs(2.6), OLIVE, a * t); psFigure(cw * .7, chh * .82, fs(2.6), SAND, a * t);
  psTimeline(chh * .88, .26 + t * .08, a);
  text('634 · ISLAMIC ARABS TAKE PALESTINE', cw * .5, chh * .2, { size: 2.6, align: 'center', fill: PALE, a });
  text('CRUSADERS · SALAH AD-DIN 1187 · MAMLUKS', cw * .5, chh * .3, { size: 2.3, align: 'center', fill: SAND, a });
  chip('DYNASTIES AND CRUSADES', fs(3), fs(4.5), { size: 3, a });
}
function sOttoman(P) {
  const a = win(P, at('ottoman', 0), at('ottoman', .25), at('zionism', 0), at('zionism', .25)); if (a <= 0) return;
  psBg('#4a3626', '#1e160e');
  const t = ramp(P, at('ottoman', .2), at('ottoman', .9));
  for (let i = 0; i < 4; i++) psHouse(cw * (.1 + i * .2), chh * .56, cw * .15, chh * .2, i % 2 ? PALE : SAND, a * ramp(P, at('ottoman', .2 + i * .1), at('ottoman', .4 + i * .1)));
  psOlive(cw * .88, chh * .8, fs(2.4), a * t);
  psTimeline(chh * .88, .34 + t * .08, a);
  text('1516–1918 · OTTOMAN RULE', cw * .5, chh * .22, { size: 2.9, align: 'center', fill: PALE, a });
  text('FOUR HUNDRED YEARS', cw * .5, chh * .32, { size: 2.6, align: 'center', fill: SAND, a });
  chip('250,000 PEOPLE BY 1800', fs(3), fs(4.5), { size: 3, a });
}
function sZionism(P) {
  const a = win(P, at('zionism', 0), at('zionism', .25), at('promises', 0), at('promises', .25)); if (a <= 0) return;
  psBg('#3a3a2e', '#1c1c14');
  const t = ramp(P, at('zionism', .2), at('zionism', .9));
  psArrow(cw * .16, chh * .34, lerp(cw * .2, cw * .7, t), chh * .58, SKYBLUE, a, 3);
  psHouse(cw * .58, chh * .58, cw * .16, chh * .18, PALE, a * t);
  psHouse(cw * .2, chh * .62, cw * .14, chh * .14, SAND, a);
  psTimeline(chh * .88, .42 + t * .06, a);
  text('1850s · ZIONIST MOVEMENT', cw * .5, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('LAND PURCHASES · COLONIES BY 1900', cw * .5, chh * .9, { size: 2.4, align: 'center', fill: SAND, a });
  chip('AMID ANTISEMITISM IN EUROPE', fs(3), fs(4.5), { size: 3, a });
}
function sPromises(P) {
  const a = win(P, at('promises', 0), at('promises', .25), at('mandate', 0), at('mandate', .25)); if (a <= 0) return;
  psBg('#2e3440', '#141a22');
  const t = ramp(P, at('promises', .2), at('promises', .9));
  psBox(cw * .12, chh * .36, cw * .32, chh * .36, PALE, a);
  psBox(cw * .56, chh * .36, cw * .32, chh * .36, SAND, a * t);
  text('1915', cw * .28, chh * .48, { size: 3.2, align: 'center', fill: DEEP, a });
  text('ARAB', cw * .28, chh * .58, { size: 2.4, align: 'center', fill: DEEP, a });
  text('INDEPENDENCE', cw * .28, chh * .66, { size: 2.2, align: 'center', fill: DEEP, a });
  text('1917', cw * .72, chh * .48, { size: 3.2, align: 'center', fill: DEEP, a: a * t });
  text('BALFOUR', cw * .72, chh * .58, { size: 2.4, align: 'center', fill: DEEP, a: a * t });
  text('JEWISH HOME', cw * .72, chh * .66, { size: 2.2, align: 'center', fill: DEEP, a: a * t });
  psTimeline(chh * .88, .48 + t * .05, a);
  text('TWO BRITISH PROMISES', cw * .5, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  chip('WORLD WAR I · OCCUPATION 1918', fs(3), fs(4.5), { size: 3, a });
}
function sMandate(P) {
  const a = win(P, at('mandate', 0), at('mandate', .25), at('partition', 0), at('partition', .25)); if (a <= 0) return;
  psBg('#3a2e26', '#181210');
  const t = ramp(P, at('mandate', .2), at('mandate', .9));
  for (let i = 0; i < 5; i++) psFigure(cw * (.2 + i * .14), chh * .8, fs(2.5), i % 2 ? TERRA : SAND, a * ramp(P, at('mandate', .2 + i * .08), at('mandate', .4 + i * .08)));
  psBox(cw * .1, chh * .34, cw * .8, fs(.6), RED, a * t);
  psTimeline(chh * .88, .53 + t * .05, a);
  text('1922 · BRITISH MANDATE', cw * .5, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('PROTESTS · REVOLT 1936–39 · PEEL PLAN', cw * .5, chh * .9, { size: 2.4, align: 'center', fill: SAND, a });
  chip('LAND LOSS AND RESISTANCE', fs(3), fs(4.5), { size: 3, a });
}
function sPartition(P) {
  const a = win(P, at('partition', 0), at('partition', .25), at('nakba', 0), at('nakba', .25)); if (a <= 0) return;
  psBg('#2a2e22', '#12140e');
  const t = ramp(P, at('partition', .2), at('partition', .9));
  psBox(cw * .2, chh * .3, cw * .3, chh * .44, SKYBLUE, a * .8);
  psBox(cw * .5, chh * .3, cw * .3, chh * .44, OLIVE, a * .8);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2.5; ctx.setLineDash([8, 6]); ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .3); ctx.lineTo(cw * .5, chh * .74); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .52, fs(1.6), '#c9a227', a * t);
  psTimeline(chh * .88, .58 + t * .05, a);
  text('1947 · UN PARTITION PLAN', cw * .5, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('JERUSALEM SHARED', cw * .5, chh * .82, { size: 2.4, align: 'center', fill: SAND, a });
  chip('EXPULSIONS BEGIN', fs(3), fs(4.5), { size: 3, a });
}
function sNakba(P) {
  const a = win(P, at('nakba', 0), at('nakba', .25), at('occupation', 0), at('occupation', .25)); if (a <= 0) return;
  psBg('#241a16', '#0e0a08');
  const t = ramp(P, at('nakba', .15), at('nakba', .9));
  psHouse(cw * .14, chh * .52, cw * .16, chh * .2, SAND, a * (1 - t * .5));
  for (let i = 0; i < 6; i++) psFigure(lerp(cw * (.3 + i * .05), cw * (.62 + i * .05), t), chh * .84, fs(2.1), STONE, a);
  psArrow(cw * .36, chh * .62, cw * .72, chh * .62, RED, a * t, 3);
  psTimeline(chh * .9, .63 + t * .05, a);
  text('1948 · THE NAKBA', cw * .5, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('750,000 DISPLACED · GREEN LINE 1949', cw * .5, chh * .3, { size: 2.4, align: 'center', fill: RED, a });
  chip('ISRAEL DECLARED · WAR', fs(3), fs(4.5), { size: 3, a });
}
function sOccupation(P) {
  const a = win(P, at('occupation', 0), at('occupation', .25), at('intifada', 0), at('intifada', .25)); if (a <= 0) return;
  psBg('#141a22', '#0a0e14');
  const t = ramp(P, at('occupation', .2), at('occupation', .9));
  psBox(cw * .16, chh * .32, cw * .3, chh * .42, OLIVE, a * .7);
  psBox(cw * .54, chh * .32, cw * .3, chh * .42, '#2a3644', a * t);
  psHouse(cw * .62, chh * .48, cw * .12, chh * .14, PALE, a * t);
  psTimeline(chh * .88, .68 + t * .05, a);
  text('1967 · SIX-DAY WAR', cw * .5, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('WEST BANK · GAZA · EAST JERUSALEM OCCUPIED', cw * .5, chh * .82, { size: 2.3, align: 'center', fill: SAND, a });
  chip('PLO 1964 · FIRST SETTLEMENT', fs(3), fs(4.5), { size: 3, a });
}
function sIntifada(P) {
  const a = win(P, at('intifada', 0), at('intifada', .25), at('oslo', 0), at('oslo', .25)); if (a <= 0) return;
  psBg('#3a241c', '#180e0a');
  const t = ramp(P, at('intifada', .15), at('intifada', .9));
  for (let i = 0; i < 7; i++) psFigure(cw * (.14 + i * .11), chh * .8, fs(2.4), i % 2 ? TERRA : PALE, a * ramp(P, at('intifada', .15 + i * .07), at('intifada', .35 + i * .07)));
  psBox(cw * .1, chh * .36, cw * .8, fs(.5), STONE, a * t);
  psTimeline(chh * .88, .73 + t * .04, a);
  text('1987 · FIRST INTIFADA', cw * .5, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('"SHAKING OFF" · HAMAS FORMED', cw * .5, chh * .3, { size: 2.4, align: 'center', fill: SAND, a });
  chip('DECLARATION OF INDEPENDENCE 1988', fs(3), fs(4.5), { size: 3, a });
}
function sOslo(P) {
  const a = win(P, at('oslo', 0), at('oslo', .25), at('second', 0), at('second', .25)); if (a <= 0) return;
  psBg('#2a3a2e', '#121a14');
  const t = ramp(P, at('oslo', .2), at('oslo', .9));
  psFigure(cw * .36, chh * .76, fs(3), SKYBLUE, a);
  psFigure(cw * .64, chh * .76, fs(3), OLIVE, a);
  ctx.globalAlpha = a * t; ctx.strokeStyle = PALE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .42, chh * .62); ctx.lineTo(cw * .58, chh * .62); ctx.stroke(); ctx.globalAlpha = 1;
  psBox(cw * .4, chh * .3, cw * .2, chh * .14, PALE, a * t);
  psTimeline(chh * .88, .77 + t * .04, a);
  text('1993 · OSLO ACCORDS', cw * .5, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('PALESTINIAN AUTHORITY CREATED', cw * .5, chh * .9, { size: 2.5, align: 'center', fill: SAND, a });
  chip('RABIN ASSASSINATED 1995', fs(3), fs(4.5), { size: 3, a });
}
function sSecond(P) {
  const a = win(P, at('second', 0), at('second', .25), at('blockade', 0), at('blockade', .25)); if (a <= 0) return;
  psBg('#1c1c22', '#0c0c10');
  const t = ramp(P, at('second', .15), at('second', .9));
  psWall(cw * .46, chh * .3, cw * .1, chh * .5 * t + fs(1), a);
  psFigure(cw * .28, chh * .82, fs(2.6), TERRA, a);
  psFigure(cw * .72, chh * .82, fs(2.6), SKYBLUE, a * t);
  psTimeline(chh * .88, .81 + t * .04, a);
  text('2000 · SECOND INTIFADA', cw * .5, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('BARRIER 2002 · GAZA DISENGAGEMENT 2005', cw * .5, chh * .9, { size: 2.3, align: 'center', fill: SAND, a });
  chip('ARAFAT DIES 2004', fs(3), fs(4.5), { size: 3, a });
}
function sBlockade(P) {
  const a = ramp(P, at('blockade', 0), at('blockade', .3)); if (a <= 0) return;
  psBg('#141a22', '#0a0e14');
  const t = ramp(P, at('blockade', .15), at('blockade', .9));
  psBox(cw * .2, chh * .36, cw * .6, chh * .4, '#1c2a1c', a);
  psWall(cw * .2, chh * .36, cw * .6, fs(1.2), a);
  psWall(cw * .2, chh * .74, cw * .6, fs(1.2), a);
  psWall(cw * .2, chh * .36, fs(1.2), chh * .4, a);
  psWall(cw * .78, chh * .36, fs(1.2), chh * .4, a);
  for (let i = 0; i < 4; i++) psHouse(cw * (.3 + i * .12), chh * .56, cw * .09, chh * .12, SAND, a * t);
  psBox(0, chh * .82, cw * .24, chh * .18, SKYBLUE, a * .6);
  psTimeline(chh * .9, .85 + t * .13, a);
  text('2007 · BLOCKADE OF GAZA', cw * .5, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('WARS 2008–09 · 2012 · 2014', cw * .5, chh * .3, { size: 2.5, align: 'center', fill: RED, a });
  chip('UN OBSERVER STATE 2012', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sAncient(P); sEmpires(P); sIslam(P); sOttoman(P); sZionism(P); sPromises(P); sMandate(P);
  sPartition(P); sNakba(P); sOccupation(P); sIntifada(P); sOslo(P); sSecond(P); sBlockade(P);
  paperTop(.6);
});
