/* story.js — The Punishment of Gaza, ch22 "The Neighborhood Bully Strikes Again": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function pgBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function pgBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function pgFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function pgHouse(x, y, w, h, col, a) {
  pgBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgSmoke(x, y, s, a, t) {
  for (let i = 0; i < 4; i++) {
    const ti = Math.max(0, t - i * .15); if (ti <= 0) continue;
    dot(x + (i % 2 ? fs(1) : -fs(1)), y - i * fs(2.2) * ti, s * (0.5 + i * .3) * ti, '#4a4038', a * .8);
  }
}
function pgJet(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + s * 2.4, y + s * .5); ctx.lineTo(x + s * 1.2, y + s * .55);
  ctx.lineTo(x + s * 1.6, y + s * 1.2); ctx.lineTo(x + s * .8, y + s * .9); ctx.lineTo(x, y + s * 1.1);
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sBully(P) {
  const a = win(P, at('bully', 0), at('bully', .25), at('castlead', 0), at('castlead', .25)); if (a <= 0) return;
  pgBg('#3a2c26', DEEP);
  for (let i = 0; i < 4; i++) pgHouse(cw * (.08 + i * .12), chh * .6, cw * .09, chh * .14, '#5a4636', a);
  for (let i = 0; i < 3; i++) pgHouse(cw * (.62 + i * .12), chh * .6, cw * .09, chh * .14, '#5a4636', a);
  pgFigure(cw * .5, chh * .82, fs(4.2), TERRA, a);
  pgFigure(cw * .36, chh * .86, fs(1.8), STONE, a); pgFigure(cw * .64, chh * .86, fs(1.8), STONE, a);
  text('JULY 16, 2006', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('"EVERY NEIGHBORHOOD HAS ONE"', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE BULLY', fs(3), fs(4.5), { size: 3, a });
}
function sCastlead(P) {
  const a = win(P, at('castlead', 0), at('castlead', .25), at('disproportion', 0), at('disproportion', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const t = ramp(P, at('castlead', .2), at('castlead', .9));
  pgJet(lerp(cw * .08, cw * .6, t), chh * .3, fs(2.2), '#8a7a68', a);
  for (let i = 0; i < 6; i++) pgHouse(cw * (.06 + i * .15), chh * .64, cw * .11, chh * .15, '#5a4636', a);
  pgSmoke(cw * .3, chh * .62, fs(2.4), a, t);
  pgSmoke(cw * .62, chh * .62, fs(2.8), a, Math.max(0, t - .2));
  pgSmoke(cw * .85, chh * .62, fs(2.2), a, Math.max(0, t - .35));
  text('SATURDAY AFTERNOON · DECEMBER 27, 2008', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: PALE, a });
  text('OPERATION "CAST LEAD" BEGINS', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('CAST LEAD', fs(3), fs(4.5), { size: 3, a });
}
function sDisproportion(P) {
  const a = win(P, at('disproportion', 0), at('disproportion', .25), at('warcrime', 0), at('warcrime', .25)); if (a <= 0) return;
  pgBg('#2c201b', DEEP);
  const t = ramp(P, at('disproportion', .2), at('disproportion', .85));
  const cx = cw * .5, cy = chh * .5;
  pgLine(cx, cy - chh * .2, cx, cy + chh * .16, STONE, a, 3);
  pgLine(cx - cw * .3, cy - chh * .2 + chh * .08 * t, cx + cw * .3, cy - chh * .2 - chh * .08 * t, STONE, a, 3);
  pgBox(cx - cw * .36, cy - chh * .12 + chh * .08 * t, cw * .12, chh * .1, '#5a4636', a);
  pgBox(cx + cw * .24, cy - chh * .28 - chh * .08 * t, cw * .12, chh * .1, TERRA, a);
  text('QASSAMS', cx - cw * .3, cy + chh * .06 + chh * .08 * t, { size: 2.4, align: 'center', fill: PALE, a });
  text('RESPONSE', cx + cw * .3, cy - chh * .1 - chh * .08 * t, { size: 2.4, align: 'center', fill: '#e8b34b', a });
  text('BEYOND ALL PROPORTION', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('EVERY RED LINE CROSSED', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: RED, a });
  chip('DISPROPORTION', fs(3), fs(4.5), { size: 3, a });
}
function sWarcrime(P) {
  const a = win(P, at('warcrime', 0), at('warcrime', .25), at('diplomacy', 0), at('diplomacy', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  pgLine(cw * .1, chh * .55, cw * .9, chh * .55, STONE, a, 3);
  const t = ramp(P, at('warcrime', .2), at('warcrime', .8));
  dot(cw * .18, chh * .55, fs(1.6), RED, a * t);
  dot(cw * .82, chh * .55, fs(1.6), RED, a * t);
  text('2 MONTHS IN', cw * .18, chh * .68, { size: 2.4, align: 'center', fill: PALE, a: a * t });
  text('2 MONTHS LEFT', cw * .82, chh * .68, { size: 2.4, align: 'center', fill: PALE, a: a * t });
  text('FUTILE WAR', cw * .18, chh * .42, { size: 2.5, align: 'center', fill: '#e8b34b', a: a * t });
  text('DOOMED WAR', cw * .82, chh * .42, { size: 2.5, align: 'center', fill: '#e8b34b', a: a * t });
  text('A WAR CRIME · A FOOLISHNESS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('WORDS OF PEACE · TWO WARS', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE BITTER IRONY', fs(3), fs(4.5), { size: 3, a });
}
function sDiplomacy(P) {
  const a = win(P, at('diplomacy', 0), at('diplomacy', .25), at('blood', 0), at('blood', .25)); if (a <= 0) return;
  pgBg('#33241e', DEEP);
  const t = ramp(P, at('diplomacy', .2), at('diplomacy', .8));
  pgBox(cw * .18, chh * .36, cw * .24, chh * .3, '#453228', a);
  pgBox(cw * .58, chh * .36, cw * .24, chh * .3, '#453228', a);
  text('RESTORE THE', cw * .3, chh * .47, { size: 2.5, align: 'center', fill: PALE, a });
  text('CEASE-FIRE', cw * .3, chh * .57, { size: 2.5, align: 'center', fill: PALE, a });
  text('MEASURED', cw * .7, chh * .47, { size: 2.5, align: 'center', fill: STONE, a: a * t });
  text('RESPONSE', cw * .7, chh * .57, { size: 2.5, align: 'center', fill: STONE, a: a * t });
  pgLine(cw * .44, chh * .51, cw * .56, chh * .51, RED, a, 3);
  pgLine(cw * .46, chh * .45, cw * .54, chh * .57, RED, a * t, 3);
  pgLine(cw * .54, chh * .45, cw * .46, chh * .57, RED, a * t, 3);
  text('DIPLOMACY NEVER EXHAUSTED', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('ALL OR NOTHING', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: RED, a });
  chip('THE UNTRIED ROAD', fs(3), fs(4.5), { size: 3, a });
}
function sBlood(P) {
  const a = win(P, at('blood', 0), at('blood', .25), at('cycle', 0), at('cycle', .25)); if (a <= 0) return;
  pgBg('#2c201b', DEEP);
  const t = ramp(P, at('blood', .2), at('blood', .9));
  for (let i = 0; i < 5; i++) pgHouse(cw * (.08 + i * .17), chh * .55, cw * .12, chh * .16, '#5a4636', a);
  ctx.globalAlpha = a * .75; ctx.fillStyle = RED; ctx.fillRect(0, chh * .82 - chh * .1 * t, cw, chh * .18 + chh * .1 * t); ctx.globalAlpha = 1;
  pgFigure(cw * .3, chh * .8, fs(1.8), PALE, a); pgFigure(cw * .55, chh * .8, fs(1.8), PALE, a); pgFigure(cw * .78, chh * .8, fs(1.8), PALE, a);
  text('BLOOD WILL FLOW LIKE WATER', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('THE CITY OF REFUGEES PAYS', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: PALE, a });
  chip('GAZA', fs(3), fs(4.5), { size: 3, a });
}
function sCycle(P) {
  const a = win(P, at('cycle', 0), at('cycle', .25), at('studios', 0), at('studios', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const t = ramp(P, at('cycle', .2), at('cycle', .9));
  const cx = cw * .5, cy = chh * .52, r = fs(9);
  ring(cx, cy, r, STONE, 2.5, a * .6);
  const years = ['1973', '1982', '2006', '2008'];
  for (let i = 0; i < years.length; i++) {
    const ti = ramp(P, at('cycle', .2 + i * .16), at('cycle', .4 + i * .16)); if (ti <= 0) continue;
    const ang = -Math.PI / 2 + i * (Math.PI * 2 / years.length) + t * .6;
    const x = cx + Math.cos(ang) * r, y = cy + Math.sin(ang) * r;
    dot(x, y, fs(1.3), RED, a * ti);
    text(years[i], x, y - fs(2.2), { size: 2.3, align: 'center', fill: PALE, a: a * ti });
  }
  text('HISTORY REPEATS — FASTER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('WARS EVERY TWO YEARS NOW', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE CYCLE', fs(3), fs(4.5), { size: 3, a });
}
function sStudios(P) {
  const a = win(P, at('studios', 0), at('studios', .25), at('corpses', 0), at('corpses', .25)); if (a <= 0) return;
  pgBg('#33241e', DEEP);
  const sx = cw * .22, sy = chh * .28, sw = cw * .56, sh = chh * .42;
  pgBox(sx, sy, sw, sh, '#1c1410', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(sx, sy, sw, sh); ctx.globalAlpha = 1;
  const t = ramp(P, at('studios', .2), at('studios', .7));
  pgJet(sx + fs(3), sy + fs(4), fs(1.8), '#8a7a68', a * t);
  pgSmoke(sx + sw * .6, sy + sh * .8, fs(2), a * t, t);
  pgBox(sx + sw * .52, sy + sh * .72, sw * .2, sh * .16, '#5a4636', a * t);
  for (let i = 0; i < 3; i++) pgFigure(cw * (.34 + i * .16), chh * .86, fs(1.8), PALE, a);
  text('THE STUDIOS CHEER', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('"A DIFFICULT SCENE" — IN NETIVOT', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('ONE VOICE ONLY', fs(3), fs(4.5), { size: 3, a });
}
function sCorpses(P) {
  const a = win(P, at('corpses', 0), at('corpses', .25), at('lunacy', 0), at('lunacy', .25)); if (a <= 0) return;
  pgBg('#2c201b', DEEP);
  const t = ramp(P, at('corpses', .2), at('corpses', .9));
  pgBox(cw * .72, chh * .34, cw * .2, chh * .36, '#453228', a);
  text('+', cw * .82, chh * .56, { size: 6, align: 'center', fill: RED, a });
  for (let i = 0; i < 3; i++) {
    const x = lerp(cw * .06, cw * .55, Math.max(0, t - i * .18));
    pgBox(x, chh * (.58 + i * .09), cw * .13, chh * .07, '#6a5546', a);
    dot(x + cw * .03, chh * (.66 + i * .09), fs(.9), DEEP, a); dot(x + cw * .1, chh * (.66 + i * .09), fs(.9), DEEP, a);
  }
  text('PRIVATE CARS FOR AMBULANCES', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('ONE HOSPITAL WORTHY OF THE NAME', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE PARADE', fs(3), fs(4.5), { size: 3, a });
}
function sLunacy(P) {
  const a = win(P, at('lunacy', 0), at('lunacy', .25), at('rampage', 0), at('rampage', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const t = ramp(P, at('lunacy', .2), at('lunacy', .85));
  const grow = 0.4 + 0.6 * t;
  pgFigure(cw * .3, chh * .8, fs(2.6) * grow, OLIVE, a);
  pgFigure(cw * .7, chh * .8, fs(2.6) * grow, OLIVE, a);
  pgLine(cw * .3, chh * .8 - fs(4) * grow, cw * .3, chh * .8 - fs(6.5) * grow, OLIVE, a, 3);
  pgLine(cw * .7, chh * .8 - fs(4) * grow, cw * .7, chh * .8 - fs(6.5) * grow, OLIVE, a, 3);
  text('HEZBOLLAH', cw * .3, chh * .92, { size: 2.5, align: 'center', fill: PALE, a });
  text('HAMAS', cw * .7, chh * .92, { size: 2.5, align: 'center', fill: PALE, a });
  text('WAR STRENGTHENS THEM', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('THE SAME CEASE-FIRE, ANYWAY', cw / 2, chh * .3, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('LUNACY', fs(3), fs(4.5), { size: 3, a });
}
function sRampage(P) {
  const a = ramp(P, at('rampage', 0), at('rampage', .3)); if (a <= 0) return;
  pgBg('#1c1410', DEEP);
  const t = ramp(P, at('rampage', .2), at('rampage', .9));
  pgJet(lerp(cw * .1, cw * .62, t), chh * .28, fs(2.4), '#8a7a68', a);
  for (let i = 0; i < 5; i++) pgHouse(cw * (.08 + i * .18), chh * .62, cw * .12, chh * .15, '#5a4636', a);
  pgSmoke(cw * .4, chh * .6, fs(2.6), a, t);
  pgSmoke(cw * .68, chh * .6, fs(3), a, Math.max(0, t - .2));
  pgFigure(cw * .5, chh * .9, fs(4.6), TERRA, a);
  text('A HERO AGAINST THE WEAK', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: PALE, a });
  text('NOBODY CAN STOP HIM', cw / 2, chh * .97, { size: 2.8, align: 'center', fill: '#e8b34b', a });
}

scrollStory(P => {
  sBully(P); sCastlead(P); sDisproportion(P); sWarcrime(P); sDiplomacy(P); sBlood(P);
  sCycle(P); sStudios(P); sCorpses(P); sLunacy(P); sRampage(P);
  paperTop(.6);
});
