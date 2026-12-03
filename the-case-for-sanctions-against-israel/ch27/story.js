/* story.js — The Case for Sanctions Against Israel, Chronology: one era per step along a timeline, drawn from P alone. */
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
function csTimeline(a, frac) {
  // a ground line that grows with the chronology
  csLine(cw * .08, chh * .88, cw * (.08 + .84 * frac), chh * .88, TERRA, a, 3);
  dot(cw * (.08 + .84 * frac), chh * .88, fs(1.2), TERRA, a);
}

function sIntifada(P) {
  const a = win(P, at('intifada', 0), at('intifada', .25), at('early', 0), at('early', .25)); if (a <= 0) return;
  csBg('#e9d9bd', SAND);
  csTimeline(a, .08);
  // shuttered shops and a crowd
  for (let i = 0; i < 3; i++) {
    const x = cw * (.16 + i * .24);
    csBox(x, chh * .42, cw * .18, chh * .3, '#8a6f4d', a);
    for (let j = 0; j < 4; j++) csLine(x + fs(1), chh * .46 + j * fs(2.6), x + cw * .18 - fs(1), chh * .46 + j * fs(2.6), '#5a4632', a, 2);
  }
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('intifada', .2 + i * .1), at('intifada', .4 + i * .1)); if (t <= 0) continue;
    csFigure(cw * (.24 + i * .13), chh * .82, fs(2.1), i % 2 ? OLIVE : TERRA, a * t);
  }
  text('1987–1993 · THE FIRST INTIFADA', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('STRIKES · TAX REVOLTS · BOYCOTTS', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('BEFORE THE NAME', fs(3), fs(4.5), { size: 3, a });
}
function sEarly(P) {
  const a = win(P, at('early', 0), at('early', .25), at('campuses', 0), at('campuses', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csTimeline(a, .18);
  // newspaper advertisements and a letter
  const t = ramp(P, at('early', .2), at('early', .7));
  const nx = cw * .16, ny = chh * .3, nw = cw * .3, nh = chh * .38;
  csBox(nx, ny, nw, nh, '#ffffff', a);
  text('HA\'ARETZ', nx + nw / 2, ny + fs(4.6), { size: 2.5, align: 'center', fill: '#3a3a32', a });
  csBox(nx + fs(2), ny + fs(6.4), nw - fs(4), fs(4.6), TERRA, a * t);
  text('BOYCOTT SETTLEMENT PRODUCTS', nx + nw / 2, ny + fs(9.8), { size: 2, align: 'center', fill: '#ffffff', a: a * t });
  for (let i = 0; i < 3; i++) csBox(nx + fs(2), ny + fs(13) + i * fs(2.8), nw - fs(4) - (i % 2) * fs(3), fs(1), STONE, a * .7);
  const lx = cw * .58, ly = chh * .34;
  csBox(lx, ly, cw * .26, chh * .3, '#ffffff', a);
  text('MATZPUN', lx + cw * .13, ly + fs(4.6), { size: 2.5, align: 'center', fill: TERRA, a });
  for (let i = 0; i < 4; i++) csBox(lx + fs(2), ly + fs(7) + i * fs(2.8), cw * .26 - fs(4) - (i % 2) * fs(3), fs(1), STONE, a * .7);
  text('1997–2001 · FIRST CALLS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('GUSH SHALOM · CONSCIENCE · THE CHURCHES', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('SETTLEMENT PRODUCTS', fs(3), fs(4.5), { size: 3, a });
}
function sCampuses(P) {
  const a = win(P, at('campuses', 0), at('campuses', .25), at('pacbi', 0), at('pacbi', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csTimeline(a, .28);
  // university hall and a petition
  csBox(cw * .16, chh * .42, cw * .34, chh * .3, PALE, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(cw * .14, chh * .42); ctx.lineTo(cw * .33, chh * .3); ctx.lineTo(cw * .52, chh * .42); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) csBox(cw * (.2 + i * .075), chh * .46, fs(1.8), chh * .22, STONE, a);
  const px = cw * .6, py = chh * .34;
  csBox(px, py, cw * .24, chh * .38, '#ffffff', a);
  text('DIVEST', px + cw * .12, py + fs(4.6), { size: 2.6, align: 'center', fill: TERRA, a });
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('campuses', .2 + i * .1), at('campuses', .38 + i * .1)); if (t <= 0) continue;
    csLine(px + fs(2), py + fs(7) + i * fs(3), px + cw * .24 - fs(2) - (i % 3) * fs(2), py + fs(7) + i * fs(3), '#3a3a32', a * t, 2);
  }
  text('2002 · THE UNIVERSITIES', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('125 ACADEMICS · HARVARD · MIT', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('OPEN LETTERS', fs(3), fs(4.5), { size: 3, a });
}
function sPacbi(P) {
  const a = win(P, at('pacbi', 0), at('pacbi', .25), at('call', 0), at('call', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  csTimeline(a, .38);
  // founding: a banner raised
  const t = ramp(P, at('pacbi', .25), at('pacbi', .8));
  csLine(cw * .3, chh * .74, cw * .3, chh * .34, '#3a3a32', a, 3);
  csLine(cw * .7, chh * .74, cw * .7, chh * .34, '#3a3a32', a, 3);
  csBox(cw * .3, chh * .34, cw * .4 * t, fs(5), TERRA, a * t);
  text('PACBI', cw * .5, chh * .34 + fs(3.6), { size: 3.2, align: 'center', fill: '#ffffff', a: a * t });
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('pacbi', .3 + i * .09), at('pacbi', .48 + i * .09)); if (u <= 0) continue;
    csFigure(cw * (.3 + i * .1), chh * .8, fs(2), i % 2 ? OLIVE : TERRA, a * u);
  }
  // a bulldozer, warned off
  csBox(cw * .8, chh * .62, cw * .12, chh * .1, '#e8b34b', a);
  dot(cw * .83, chh * .74, fs(1.6), DEEP, a); dot(cw * .9, chh * .74, fs(1.6), DEEP, a);
  csLine(cw * .79, chh * .6, cw * .93, chh * .76, RED, a * t, 3);
  text('2004 · PACBI IS FOUNDED', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('DIVESTMENT VOTES · A WARNING TO CATERPILLAR', cw / 2, chh * .95, { size: 2.4, align: 'center', fill: TERRA, a });
  chip('ORGANIZING', fs(3), fs(4.5), { size: 3, a });
}
function sCall(P) {
  const a = win(P, at('call', 0), at('call', .25), at('spread', 0), at('spread', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csTimeline(a, .48);
  // the wall, and the call issued before it
  csBox(cw * .08, chh * .36, cw * .84, chh * .2, '#8a8f96', a);
  for (let i = 0; i < 7; i++) csLine(cw * (.16 + i * .12), chh * .36, cw * (.16 + i * .12), chh * .56, '#6f747b', a, 2);
  const t = ramp(P, at('call', .25), at('call', .8));
  const px = cw * .36, py = chh * .6;
  csBox(px, py, cw * .28, chh * .22, '#ffffff', a);
  text('THE CALL', px + cw * .14, py + fs(4.4), { size: 2.8, align: 'center', fill: TERRA, a });
  text('170+ ORGANIZATIONS', px + cw * .14, py + fs(8), { size: 2.2, align: 'center', fill: '#3a3a32', a: a * t });
  for (let i = 0; i < 6; i++) {
    const u = ramp(P, at('call', .3 + i * .07), at('call', .48 + i * .07)); if (u <= 0) continue;
    csFigure(cw * (.16 + i * .14), chh * .84, fs(1.9), i % 2 ? OLIVE : TERRA, a * u);
  }
  text('JULY 9, 2005 · THE BDS CALL', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE MOVEMENT BEGINS OFFICIALLY', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('BOYCOTT · DIVESTMENT · SANCTIONS', fs(3), fs(4.5), { size: 3, a });
}
function sSpread(P) {
  const a = win(P, at('spread', 0), at('spread', .25), at('unions', 0), at('unions', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csTimeline(a, .58);
  // a map of spreading dots
  for (let i = 0; i < 12; i++) {
    const t = ramp(P, at('spread', .15 + i * .05), at('spread', .35 + i * .05)); if (t <= 0) continue;
    const r = rng(40 + i);
    dot(cw * (.14 + r() * .72), chh * (.3 + r() * .42), fs(1.1 + r()), i % 3 ? TERRA : OLIVE, a * t);
  }
  const cx = cw * .5, cy = chh * .52;
  ring(cx, cy, fs(3), TERRA, 2.5, a);
  dot(cx, cy, fs(1.2), TERRA, a);
  text('2006–2007 · THE CALL SPREADS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('UNIONS · WRITERS · THE LEVIEV CAMPAIGN', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('ENDORSMENTS', fs(3), fs(4.5), { size: 3, a });
}
function sUnions(P) {
  const a = win(P, at('unions', 0), at('unions', .25), at('culture', 0), at('culture', .25)); if (a <= 0) return;
  csBg('#cfe0ea', SAND);
  csTimeline(a, .66);
  // a ship refused at the dock
  const sx = cw * .2, sy = chh * .56;
  csBox(sx, sy, cw * .44, chh * .12, '#4a5058', a);
  csBox(sx + cw * .06, sy - chh * .14, cw * .1, chh * .14, '#4a5058', a);
  csBox(sx + cw * .2, sy - chh * .1, cw * .18, chh * .1, TERRA, a);
  ctx.globalAlpha = a * .6; ctx.fillStyle = SKYBLUE; ctx.fillRect(0, chh * .68, cw, chh * .1); ctx.globalAlpha = 1;
  const t = ramp(P, at('unions', .3), at('unions', .7));
  csLine(sx + cw * .5, sy - chh * .2, sx + cw * .62, sy + chh * .02, RED, a * t, 4);
  csLine(sx + cw * .62, sy - chh * .2, sx + cw * .5, sy + chh * .02, RED, a * t, 4);
  for (let i = 0; i < 4; i++) csFigure(cw * (.72 + i * .06), chh * .84, fs(1.9), OLIVE, a);
  text('2008–2009 · THE DOCKS REFUSE', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('COSATU · HAMPSHIRE COLLEGE DIVESTS', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('LABOR MOVES', fs(3), fs(4.5), { size: 3, a });
}
function sCulture(P) {
  const a = win(P, at('culture', 0), at('culture', .25), at('arrests', 0), at('arrests', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  csTimeline(a, .74);
  // a cinema marquee gone dark, a document
  const mx = cw * .14, my = chh * .32;
  csBox(mx, my, cw * .34, chh * .3, DEEP, a);
  for (let i = 0; i < 6; i++) dot(mx + fs(2) + i * fs(3.6), my + fs(1.8), fs(.6), '#e8b34b', a);
  for (let i = 0; i < 6; i++) dot(mx + fs(2) + i * fs(3.6), my + chh * .3 - fs(1.8), fs(.6), '#e8b34b', a);
  text('TORONTO', mx + cw * .17, my + fs(8), { size: 2.8, align: 'center', fill: PALE, a });
  const t = ramp(P, at('culture', .3), at('culture', .7));
  csLine(mx + fs(1), my + fs(1), mx + cw * .34 - fs(1), my + chh * .3 - fs(1), RED, a * t, 3);
  const dx = cw * .58, dy = chh * .34;
  csBox(dx, dy, cw * .26, chh * .36, '#ffffff', a);
  text('KAIROS', dx + cw * .13, dy + fs(4.6), { size: 2.6, align: 'center', fill: TERRA, a });
  for (let i = 0; i < 4; i++) csBox(dx + fs(2), dy + fs(7.4) + i * fs(3), cw * .26 - fs(4) - (i % 2) * fs(3), fs(1), STONE, a * .7);
  text('2009 · CULTURE AND CONSCIENCE', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('THE TORONTO DECLARATION · 6.5 MILLION WORKERS', cw / 2, chh * .95, { size: 2.4, align: 'center', fill: TERRA, a });
  chip('ARTISTS SPEAK', fs(3), fs(4.5), { size: 3, a });
}
function sArrests(P) {
  const a = win(P, at('arrests', 0), at('arrests', .25), at('flotilla', 0), at('flotilla', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  csTimeline(a, .8);
  // bars, then an opening door
  const t = ramp(P, at('arrests', .3), at('arrests', .75));
  for (let i = 0; i < 6; i++) {
    const open = i >= 2 && i <= 3 ? t * cw * .06 : 0;
    csLine(cw * (.3 + i * .08) + open * (i === 2 ? -1 : 1), chh * .3, cw * (.3 + i * .08) + open * (i === 2 ? -1 : 1), chh * .74, '#9aa3ad', a, 4);
  }
  csLine(cw * .26, chh * .3, cw * .78, chh * .3, '#9aa3ad', a, 4);
  csLine(cw * .26, chh * .74, cw * .78, chh * .74, '#9aa3ad', a, 4);
  csFigure(cw * .5, chh * .72, fs(2.2), PALE, a);
  text('2009–2010 · ARRESTED WITHOUT CHARGE', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: PALE, a });
  text('RELEASED AFTER INTERNATIONAL CAMPAIGNS', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('OTHMAN · JUMA\'', fs(3), fs(4.5), { size: 3, a });
}
function sFlotilla(P) {
  const a = win(P, at('flotilla', 0), at('flotilla', .25), at('ariel', 0), at('ariel', .25)); if (a <= 0) return;
  csBg('#cfe0ea', SAND);
  csTimeline(a, .87);
  // a flotilla at sea, a darkened stage behind
  ctx.globalAlpha = a * .6; ctx.fillStyle = SKYBLUE; ctx.fillRect(0, chh * .62, cw, chh * .16); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('flotilla', .2 + i * .12), at('flotilla', .45 + i * .12)); if (t <= 0) continue;
    const x = cw * (.2 + i * .22), y = chh * .56;
    csBox(x, y, cw * .15, chh * .07, '#4a5058', a * t);
    csLine(x + cw * .07, y, x + cw * .07, y - chh * .12, '#4a5058', a * t, 3);
    csBox(x + cw * .07, y - chh * .12, cw * .06, fs(2.2), TERRA, a * t);
  }
  dot(cw * .85, chh * .24, fs(2.6), '#e8b34b', a);
  for (let i = 0; i < 4; i++) csFigure(cw * (.3 + i * .12), chh * .84, fs(1.9), i % 2 ? OLIVE : TERRA, a);
  text('2010 · AFTER THE FLOTILLA RAID', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('CANCELLATIONS · BLOCKADES · A FIRST GROCERY', cw / 2, chh * .95, { size: 2.4, align: 'center', fill: TERRA, a });
  chip('THE WAVE', fs(3), fs(4.5), { size: 3, a });
}
function sAriel(P) {
  const a = win(P, at('ariel', 0), at('ariel', .25), at('law', 0), at('law', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csTimeline(a, .94);
  // a settlement stage refused; a university tie cut
  csHill(cw * .3, chh * .68, cw * .6, chh * .2, STONE, a * .55);
  for (let i = 0; i < 3; i++) csHouse(cw * (.18 + i * .13), chh * .52, cw * .1, chh * .12, PALE, a);
  const t = ramp(P, at('ariel', .3), at('ariel', .7));
  csBox(cw * .16, chh * .7, cw * .3, fs(3.4), DEEP, a);
  text('ARIEL', cw * .31, chh * .7 + fs(2.6), { size: 2.4, align: 'center', fill: PALE, a });
  csLine(cw * .15, chh * .69, cw * .47, chh * .7 + fs(4.4), RED, a * t, 3);
  // severed tie between two institutions
  csBox(cw * .58, chh * .44, cw * .13, chh * .2, PALE, a);
  csBox(cw * .82, chh * .44, cw * .13, chh * .2, PALE, a);
  csLine(cw * .71, chh * .54, cw * .755, chh * .54, TERRA, a, 3);
  csLine(cw * .775, chh * .54, cw * .82, chh * .54, TERRA, a, 3);
  csLine(cw * .755, chh * .48, cw * .775, chh * .6, RED, a * t, 3);
  csLine(cw * .775, chh * .48, cw * .755, chh * .6, RED, a * t, 3);
  text('2010–2011 · REFUSALS AT HOME', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ACTORS REFUSE ARIEL · JOHANNESBURG CUTS TIES', cw / 2, chh * .95, { size: 2.4, align: 'center', fill: TERRA, a });
  chip('FROM WITHIN', fs(3), fs(4.5), { size: 3, a });
}
function sLaw(P) {
  const a = ramp(P, at('law', 0), at('law', .3)); if (a <= 0) return;
  csBg('#1c2418', DEEP);
  csTimeline(a, 1);
  // the statute that closes the chronology
  const px = cw * .34, py = chh * .26, pw = cw * .32, ph = chh * .46;
  csBox(px, py, pw, ph, PALE, a);
  for (let i = 0; i < 5; i++) csBox(px + fs(2), py + fs(3) + i * fs(3.4), pw - fs(4) - (i % 2) * fs(3), fs(1.1), STONE, a * .7);
  const stamp = ramp(P, at('law', .35), at('law', .65));
  ctx.globalAlpha = a * stamp; ctx.strokeStyle = RED; ctx.lineWidth = 3;
  ctx.strokeRect(px + pw * .16, py + ph * .55, pw * .68, fs(4.4)); ctx.globalAlpha = 1;
  text('CIVIL OFFENSE', px + pw * .5, py + ph * .55 + fs(3.2), { size: 2.3, align: 'center', fill: RED, a: a * stamp });
  text('JULY 11, 2011 · THE LAST ENTRY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('THE END OF THE CHRONOLOGY', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE ANTI-BOYCOTT LAW', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sIntifada(P); sEarly(P); sCampuses(P); sPacbi(P); sCall(P); sSpread(P);
  sUnions(P); sCulture(P); sArrests(P); sFlotilla(P); sAriel(P); sLaw(P);
  paperTop(.6);
});
