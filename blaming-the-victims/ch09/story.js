/* story.js — Blaming the Victims, chapter 8 "Palestine: Ancient History and Modern Politics": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141118', OLIVE = '#6b7c4a', TERRA = '#5a4a6b', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function bvBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function bvFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bvBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function bvHouse(x, y, w, h, col, a) {
  bvBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function bvTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function bvHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function bvLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function bvBook(x, y, w, h, col, a) {
  bvBox(x, y, w, h, col, a);
  bvBox(x + w * .08, y + h * .08, w * .84, h * .1, PALE, a * .8);
  bvBox(x + w * .08, y + h * .24, w * .6, h * .06, PALE, a * .5);
  bvBox(x + w * .08, y + h * .34, w * .7, h * .06, PALE, a * .5);
}
function bvMapOutline(a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .18, chh * .34); ctx.lineTo(cw * .42, chh * .28); ctx.lineTo(cw * .66, chh * .3);
  ctx.lineTo(cw * .78, chh * .44); ctx.lineTo(cw * .72, chh * .62); ctx.lineTo(cw * .56, chh * .76);
  ctx.lineTo(cw * .34, chh * .74); ctx.lineTo(cw * .2, chh * .58); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
}

function sArabia(P) {
  const a = win(P, at('arabia', 0), at('arabia', .25), at('map', 0), at('map', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  dot(cw * .86, chh * .18, fs(3), '#e8b34b', a);
  bvMapOutline(a, TERRA);
  const walk = ramp(P, at('arabia', .2), at('arabia', .85));
  for (let i = 0; i < 3; i++) {
    const x = cw * (.26 + walk * .4 + i * .05), y = chh * (.56 - walk * .08);
    bvFigure(x, y, fs(1.6), '#5a4632', a);
    bvBox(x + fs(1.4), y - fs(2.6), fs(1.8), fs(1.2), '#8a6f4d', a);
  }
  dot(cw * .7, chh * .4, fs(.9), RED, a);
  text('PETRA', cw * .7, chh * .34, { size: 2.2, align: 'center', fill: '#3a3a32', a });
  text('ROMAN ARABIA', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('FIVE HUNDRED YEARS, ONE LAND', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE PROVINCE', fs(3), fs(4.5), { size: 3, a });
}
function sMap(P) {
  const a = win(P, at('map', 0), at('map', .25), at('palestine', 0), at('palestine', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvMapOutline(a, STONE);
  const cuts = ramp(P, at('map', .25), at('map', .8));
  bvLine(cw * .42, chh * .28, cw * .4, chh * .74, RED, a * cuts, 3);
  bvLine(cw * .6, chh * .29, cw * .62, chh * .68, RED, a * cuts, 3);
  bvLine(cw * .2, chh * .52, cw * .76, chh * .5, RED, a * cuts, 3);
  const names = [['EGYPT', .28, .62], ['ISRAEL', .5, .42], ['JORDAN', .68, .42], ['SYRIA', .68, .6], ['SAUDI ARABIA', .5, .66]];
  for (let i = 0; i < names.length; i++) {
    const t = ramp(P, at('map', .35 + i * .08), at('map', .5 + i * .08)); if (t <= 0) continue;
    text(names[i][0], cw * names[i][1], chh * names[i][2], { size: 2, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('ONE LAND, FIVE NATIONS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE MODERN MAP', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: RED, a });
  chip('DIVIDED', fs(3), fs(4.5), { size: 3, a });
}
function sPalestine(P) {
  const a = win(P, at('palestine', 0), at('palestine', .25), at('neglect', 0), at('neglect', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  bvBox(cw * .2, chh * .24, cw * .6, chh * .52, PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = '#8a6f4d'; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .2, chh * .24, cw * .6, chh * .52); ctx.globalAlpha = 1;
  dot(cw * .2, chh * .5, fs(1.6), '#8a6f4d', a); dot(cw * .8, chh * .5, fs(1.6), '#8a6f4d', a);
  const parts = [['II', .5, .36, 'HAIFA'], ['I', .5, .52, 'JERUSALEM'], ['III', .5, .68, 'SINAI · NEGEV · JORDAN']];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('palestine', .2 + i * .14), at('palestine', .38 + i * .14)); if (t <= 0) continue;
    text(parts[i][0], cw * .32, chh * parts[i][2], { size: 3.6, align: 'center', fill: TERRA, a: a * t });
    text(parts[i][3], cw * .58, chh * parts[i][2], { size: 2.3, align: 'center', fill: '#3a3a32', a: a * t });
    if (i < 2) bvLine(cw * .24, chh * (parts[i][2] + .08), cw * .76, chh * (parts[i][2] + .08), STONE, a * t, 2);
  }
  text('THREE PALESTINES', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ONE COHERENCE, BOTH SIDES OF THE JORDAN', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE NAME', fs(3), fs(4.5), { size: 3, a });
}
function sNeglect(P) {
  const a = win(P, at('neglect', 0), at('neglect', .25), at('journey', 0), at('journey', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  for (let i = 0; i < 4; i++) bvBox(cw * .14, chh * (.66 - i * .09), cw * .3, chh * .08, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .14, chh * .3, cw * .3, chh * .44); ctx.globalAlpha = 1;
  const dust = ramp(P, at('neglect', .3), at('neglect', .85));
  for (let i = 0; i < 6; i++) dot(cw * (.16 + i * .045), chh * .28 - fs(1) * dust, fs(.8), STONE, a * dust * .7);
  bvBook(cw * .58, chh * .3, cw * .24, chh * .4, '#5a4632', a);
  bvLine(cw * .58, chh * .42, cw * .82, chh * .42, RED, a, 4);
  bvLine(cw * .58, chh * .58, cw * .82, chh * .58, RED, a, 4);
  text('EXPLORERS\' REPORTS', cw * .29, chh * .84, { size: 2.3, align: 'center', fill: '#3a3a32', a });
  text('BIBLICAL ARCHAEOLOGY', cw * .7, chh * .84, { size: 2.3, align: 'center', fill: RED, a });
  text('SEVENTY YEARS UNDIGESTED', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  chip('THE NEGLECT', fs(3), fs(4.5), { size: 3, a });
}
function sJourney(P) {
  const a = win(P, at('journey', 0), at('journey', .25), at('barkokhba', 0), at('barkokhba', .25)); if (a <= 0) return;
  bvBg('#cfe0ea', SAND);
  bvHill(cw * .2, chh * .8, cw * .5, chh * .16, STONE, a * .7);
  bvHill(cw * .82, chh * .8, cw * .45, chh * .13, STONE, a * .55);
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .8, cw * .16, chh * .05, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  bvLine(cw * .3, chh * .66, cw * .7, chh * .66, '#5a4632', a, 5);
  bvLine(cw * .36, chh * .66, cw * .36, chh * .76, '#5a4632', a, 3);
  bvLine(cw * .64, chh * .66, cw * .64, chh * .76, '#5a4632', a, 3);
  const stop = ramp(P, at('journey', .3), at('journey', .75));
  bvFigure(cw * (.34 + stop * .12), chh * .62, fs(2), TERRA, a);
  bvBox(cw * .5, chh * .5, cw * .05, chh * .16, RED, a * stop);
  bvFigure(cw * .58, chh * .62, fs(2), '#3a3a32', a * stop);
  text('AMMAN → JERUSALEM', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('PAPERS IN GOOD ORDER', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE ALLENBY BRIDGE', fs(3), fs(4.5), { size: 3, a });
}
function sBarkokhba(P) {
  const a = win(P, at('barkokhba', 0), at('barkokhba', .25), at('babatha', 0), at('babatha', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a3348'; ctx.beginPath();
  ctx.moveTo(cw * .1, chh * .8); ctx.lineTo(cw * .5, chh * .28); ctx.lineTo(cw * .9, chh * .8); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = DEEP; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .62, cw * .14, chh * .16, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  const spot = ramp(P, at('barkokhba', .25), at('barkokhba', .8));
  ctx.globalAlpha = a * spot * .3; ctx.fillStyle = '#e8b34b'; ctx.beginPath();
  ctx.moveTo(cw * .42, chh * .18); ctx.lineTo(cw * .58, chh * .18); ctx.lineTo(cw * .64, chh * .62); ctx.lineTo(cw * .36, chh * .62); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  bvBox(cw * .42, chh * .56, cw * .16, chh * .1, PALE, a);
  text('NASI', cw * .5, chh * .64, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  ctx.globalAlpha = a * spot; ctx.strokeStyle = '#e8b34b'; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .5); ctx.lineTo(cw * .47, chh * .44); ctx.lineTo(cw * .5, chh * .5); ctx.lineTo(cw * .53, chh * .44); ctx.lineTo(cw * .56, chh * .5); ctx.stroke(); ctx.globalAlpha = 1;
  text('"THE FIRST PRESIDENT OF ISRAEL"?', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('PRINCE, NOT PRESIDENT', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('BAR KOKHBA', fs(3), fs(4.5), { size: 3, a });
}
function sBabatha(P) {
  const a = win(P, at('babatha', 0), at('babatha', .25), at('temple', 0), at('temple', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvBox(cw * .2, chh * .3, cw * .6, chh * .44, '#8a6f4d', a);
  bvBox(cw * .26, chh * .38, cw * .48, chh * .28, '#6b543a', a);
  const open = ramp(P, at('babatha', .3), at('babatha', .7));
  bvBox(cw * .3, chh * (.44 - .1 * open), cw * .4, chh * .2, PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .3, chh * (.44 - .1 * open), cw * .4, chh * .2); ctx.globalAlpha = 1;
  bvLine(cw * .5, chh * (.44 - .1 * open), cw * .5, chh * (.64 - .1 * open), RED, a, 2.5);
  text('35 DOCUMENTS', cw * .5, chh * (.58 - .1 * open), { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('UNPUBLISHED FOR 25 YEARS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('JEWS AND ARABS, IN HARMONY', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('BABATHA\'S ARCHIVE', fs(3), fs(4.5), { size: 3, a });
}
function sTemple(P) {
  const a = win(P, at('temple', 0), at('temple', .25), at('fragmentation', 0), at('fragmentation', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  bvHill(cw * .38, chh * .78, cw * .5, chh * .18, STONE, a * .7);
  bvBox(cw * .34, chh * .44, cw * .08, chh * .14, STONE, a);
  bvFigure(cw * .38, chh * .46, fs(2), '#3a3a32', a);
  const myth = ramp(P, at('temple', .25), at('temple', .6));
  const truth = ramp(P, at('temple', .55), at('temple', .9));
  ctx.globalAlpha = a * myth * (1 - truth); ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.setLineDash([6, 5]);
  ctx.strokeRect(cw * .26, chh * .34, cw * .24, chh * .24); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('TEMPLE?', cw * .38, chh * .3, { size: 2.4, align: 'center', fill: RED, a: a * myth * (1 - truth) });
  bvHouse(cw * .76, chh * .6, cw * .14, chh * .16, PALE, a * truth);
  text('THE REAL TEMPLE: FAR AWAY', cw * .83, chh * .84, { size: 2.2, align: 'center', fill: '#3a3a32', a: a * truth });
  text('ONLY A STATUE STOOD THERE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('SUPPRESSED: NOT POLITICALLY HELPFUL', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE MYTH', fs(3), fs(4.5), { size: 3, a });
}
function sFragmentation(P) {
  const a = win(P, at('fragmentation', 0), at('fragmentation', .25), at('awakening', 0), at('awakening', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const crack = ramp(P, at('fragmentation', .3), at('fragmentation', .85));
  const pieces = [[.3, .36, -.06], [.52, .36, .05], [.3, .58, -.04], [.52, .58, .07]];
  for (let i = 0; i < pieces.length; i++) {
    const x = cw * (pieces[i][0] + pieces[i][2] * crack), y = chh * (pieces[i][1] + (i > 1 ? .05 : -.03) * crack);
    bvBox(x, y, cw * .18, chh * .18, '#c9a87a', a);
    ctx.globalAlpha = a; ctx.strokeStyle = '#8a6f4d'; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .18, chh * .18); ctx.globalAlpha = 1;
    bvLine(x + cw * .03, y + chh * .06, x + cw * .15, y + chh * .06, '#8a6f4d', a * .7, 2);
    bvLine(x + cw * .03, y + chh * .11, x + cw * .12, y + chh * .11, '#8a6f4d', a * .7, 2);
  }
  text('A UNIFIED REGION, FRAGMENTED', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('CARVING UP PIECES: ACKNOWLEDGED FOLLY', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE FRAGMENTATION', fs(3), fs(4.5), { size: 3, a });
}
function sAwakening(P) {
  const a = win(P, at('awakening', 0), at('awakening', .25), at('isolation', 0), at('isolation', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  dot(cw * .85, chh * .2, fs(3), '#e8b34b', a);
  const sites = [['QARYAT AL-FAW', .2], ['THE NABATAEANS', .5], ['HISTORY OF SYRIA', .8]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('awakening', .2 + i * .14), at('awakening', .4 + i * .14)); if (t <= 0) continue;
    const x = cw * sites[i][1];
    ctx.globalAlpha = a * t; ctx.fillStyle = TERRA; ctx.beginPath();
    ctx.moveTo(x - cw * .09, chh * .72); ctx.lineTo(x, chh * .72 - chh * .18 * t); ctx.lineTo(x + cw * .09, chh * .72); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    bvLine(x, chh * .72, x, chh * .72 - chh * .18 * t, '#5a4632', a * t, 2.5);
    bvFigure(x + cw * .07, chh * .82, fs(1.7), OLIVE, a * t);
    text(sites[i][0], x, chh * .9, { size: 2, align: 'center', fill: '#3a3a32', a: a * t });
  }
  bvLine(cw * .06, chh * .72, cw * .94, chh * .72, '#3a3a32', a, 3);
  text('A NEW AWAKENING', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('PRE-ISLAMIC RESEARCH IN THE ARAB WORLD', cw / 2, chh * .97, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE EXCAVATIONS', fs(3), fs(4.5), { size: 3, a });
}
function sIsolation(P) {
  const a = win(P, at('isolation', 0), at('isolation', .25), at('stone', 0), at('stone', .25)); if (a <= 0) return;
  bvBg('#e9d9bd', SAND);
  bvHill(cw * .3, chh * .84, cw * .6, chh * .1, STONE, a * .5);
  bvHill(cw * .78, chh * .84, cw * .5, chh * .08, STONE, a * .4);
  bvFigure(cw * .3, chh * .8, fs(2.2), TERRA, a);
  bvLine(cw * .34, chh * .68, cw * .42, chh * .78, '#5a4632', a, 3);
  const phantom = ramp(P, at('isolation', .3), at('isolation', .8));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.55 + i * .1);
    ctx.globalAlpha = a * phantom; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
    ctx.strokeRect(x, chh * .52, cw * .07, chh * .16); ctx.setLineDash([]); ctx.globalAlpha = 1;
  }
  text('A "DEFENSE SYSTEM"?', cw * .7, chh * .44, { size: 2.3, align: 'center', fill: RED, a: a * phantom });
  text('WORKING IN ISOLATION', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ARABS AND JEWS WERE NOT IN CONFLICT', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE NEGEV', fs(3), fs(4.5), { size: 3, a });
}
function sStone(P) {
  const a = ramp(P, at('stone', 0), at('stone', .3)); if (a <= 0) return;
  bvBg('#f7ecd2', '#e9d9bd');
  dot(cw * .82, chh * .2, fs(3.4), '#e8b34b', a);
  bvHill(cw * .3, chh * .9, cw * .6, chh * .08, STONE, a * .5);
  bvHill(cw * .75, chh * .9, cw * .5, chh * .07, STONE, a * .4);
  const fade = ramp(P, at('stone', .3), at('stone', .9));
  ctx.globalAlpha = a; ctx.fillStyle = '#b8ab90'; ctx.beginPath();
  ctx.moveTo(cw * .38, chh * .78); ctx.lineTo(cw * .42, chh * .44); ctx.lineTo(cw * .58, chh * .4); ctx.lineTo(cw * .63, chh * .78); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = '#8a7d63'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .38, chh * .78); ctx.lineTo(cw * .42, chh * .44); ctx.lineTo(cw * .58, chh * .4); ctx.lineTo(cw * .63, chh * .78); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++)
    bvLine(cw * .45, chh * (.52 + i * .06), cw * (.45 + .1 * (1 - fade * .6)), chh * (.52 + i * .06), '#5a4a32', a * (1 - fade * .5), 2.5);
  text('THE EARLIEST ARABIC?', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('STILL LYING UNDER THE DESERT SUN', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE STONE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sArabia(P); sMap(P); sPalestine(P); sNeglect(P); sJourney(P); sBarkokhba(P);
  sBabatha(P); sTemple(P); sFragmentation(P); sAwakening(P); sIsolation(P); sStone(P);
  paperTop(.6);
});
