/* story.js — Blaming the Victims, chapter 5 "Middle East Terrorism and the American Ideological System": one scene per step, drawn from P alone. */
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
function bvHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function bvLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function bvPlane(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2, y); ctx.lineTo(x + s * 2.4, y - s * .3); ctx.lineTo(x + s * 1.2, y + s * .5); ctx.lineTo(x - s * .6, y + s * .5); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .2, y); ctx.lineTo(x - s * 1.4, y - s * 1.4); ctx.lineTo(x - s * .6, y - s * 1.5); ctx.lineTo(x + s * .6, y - s * .3); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function bvPage(x, y, w, h, col, a) {
  bvBox(x, y, w, h, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) bvLine(x + w * .12, y + h * (.18 + i * .15), x + w * .88, y + h * (.18 + i * .15), STONE, a * .8, 1.6);
}

function sMeeting(P) {
  const a = win(P, at('meeting', 0), at('meeting', .25), at('peace', 0), at('peace', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  bvFigure(cw * .38, chh * .8, fs(3), PALE, a);
  bvFigure(cw * .62, chh * .8, fs(3), SKYBLUE, a);
  const shake = ramp(P, at('meeting', .25), at('meeting', .8));
  bvLine(cw * .44, chh * .62, cw * .56, chh * .62, PALE, a * shake, 4);
  dot(cw * .5, chh * .62, fs(1), '#e8b34b', a * shake);
  text('WASHINGTON · 17 OCTOBER 1985', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('"THE EVIL SCOURGE OF TERRORISM"', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: SKYBLUE, a });
  chip('UNUSUAL HARMONY', fs(3), fs(4.5), { size: 3, a });
}
function sPeace(P) {
  const a = win(P, at('peace', 0), at('peace', .25), at('tunis', 0), at('tunis', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvPage(cw * .3, chh * .28, cw * .4, chh * .44, TERRA, a);
  const cross = ramp(P, at('peace', .3), at('peace', .85));
  bvLine(cw * .36, chh * .62, cw * (.36 + .28 * cross), chh * (.62 - .2 * cross), RED, a * cross, 4);
  bvFigure(cw * .16, chh * .84, fs(2.2), TERRA, a);
  bvFigure(cw * .84, chh * .84, fs(2.2), OLIVE, a);
  text('WHOSE PEACE?', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NO PARTNERS, NO REPRESENTATIVES', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: RED, a });
  chip('THE EXCLUDED PEOPLE', fs(3), fs(4.5), { size: 3, a });
}
function sTunis(P) {
  const a = win(P, at('tunis', 0), at('tunis', .25), at('complicity', 0), at('complicity', .25)); if (a <= 0) return;
  bvBg('#232a33', DEEP);
  const fly = ramp(P, at('tunis', .2), at('tunis', .8));
  bvPlane(cw * (.2 + .5 * fly), chh * .26, fs(2), PALE, a);
  for (let i = 0; i < 4; i++) bvHouse(cw * (.12 + i * .2), chh * .62, cw * .15, chh * .14, PALE, a);
  const blast = ramp(P, at('tunis', .5), at('tunis', .9));
  ctx.globalAlpha = a * blast; ctx.fillStyle = '#e07b2e'; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .62); ctx.lineTo(cw * .5, chh * (.62 - .2 * blast)); ctx.lineTo(cw * .56, chh * .62); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('TUNIS · 1 OCTOBER 1985', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: PALE, a });
  text('55 PALESTINIANS · 20 TUNISIANS', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: '#e07b2e', a });
  chip('THE BOMBERS', fs(3), fs(4.5), { size: 3, a });
}
function sComplicity(P) {
  const a = win(P, at('complicity', 0), at('complicity', .25), at('definition', 0), at('definition', .25)); if (a <= 0) return;
  bvBg('#dfe8ee', SAND);
  bvBox(cw * .2, chh * .52, cw * .6, chh * .12, STONE, a);
  bvBox(cw * .3, chh * .42, cw * .18, chh * .1, STONE, a);
  dot(cw * .3, chh * .68, fs(1.4), DEEP, a); dot(cw * .7, chh * .68, fs(1.4), DEEP, a);
  const hush = ramp(P, at('complicity', .3), at('complicity', .8));
  bvLine(cw * .2, chh * .3, cw * .8, chh * .3, RED, a * hush, 3);
  text('"A LEGITIMATE RESPONSE"', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE FLEET SAID NOTHING', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('US ABSTENTION', fs(3), fs(4.5), { size: 3, a });
}
function sDefinition(P) {
  const a = win(P, at('definition', 0), at('definition', .25), at('ironfist', 0), at('ironfist', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvPage(cw * .24, chh * .28, cw * .52, chh * .44, TERRA, a);
  const fit = ramp(P, at('definition', .3), at('definition', .85));
  ring(cw * .5, chh * .5, fs(2 + 3 * fit), RED, 3, a * fit);
  text('TERRORISM', cw * .5, chh * .52, { size: 3.4, align: 'center', fill: RED, a });
  text('THEIR OWN DEFINITION', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('IT FITS TUNIS', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: RED, a });
  chip('NETANYAHU', fs(3), fs(4.5), { size: 3, a });
}
function sIronfist(P) {
  const a = win(P, at('ironfist', 0), at('ironfist', .25), at('kunin', 0), at('kunin', .25)); if (a <= 0) return;
  bvBg('#232a33', DEEP);
  bvHill(cw * .5, chh * .68, cw * .9, chh * .16, '#3a4149', a);
  for (let i = 0; i < 4; i++) bvHouse(cw * (.14 + i * .2), chh * .56, cw * .14, chh * .13, PALE, a);
  const shells = ramp(P, at('ironfist', .25), at('ironfist', .85));
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('ironfist', .25 + i * .12), at('ironfist', .45 + i * .12)); if (t <= 0) continue;
    bvLine(cw * (.2 + i * .2), chh * .3, cw * (.2 + i * .2), chh * (.3 + .24 * t), '#e8b34b', a * t, 3);
    dot(cw * (.2 + i * .2), chh * (.3 + .24 * t), fs(.8), '#e07b2e', a * t);
  }
  text('ZRARIYA · EARLY 1985', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('"REVENGE OF THE IDF"', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE IRON FIST', fs(3), fs(4.5), { size: 3, a });
}
function sKunin(P) {
  const a = win(P, at('kunin', 0), at('kunin', .25), at('khiam', 0), at('khiam', .25)); if (a <= 0) return;
  bvBg('#e9dfc8', SAND);
  bvPage(cw * .12, chh * .3, cw * .3, chh * .4, RED, a);
  bvPage(cw * .58, chh * .3, cw * .3, chh * .4, TERRA, a);
  text('BEIRUT', cw * .27, chh * .8, { size: 2.5, align: 'center', fill: RED, a });
  text('JERUSALEM', cw * .73, chh * .8, { size: 2.5, align: 'center', fill: TERRA, a });
  text('KUNIN · 31 DECEMBER 1985', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('ONE VILLAGE · TWO VERSIONS', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('FORCED OUT · OR FLED?', fs(3), fs(4.5), { size: 3, a });
}
function sKhiam(P) {
  const a = win(P, at('khiam', 0), at('khiam', .25), at('ceasefire', 0), at('ceasefire', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  bvHill(cw * .3, chh * .7, cw * .65, chh * .15, '#3a4149', a);
  bvHill(cw * .8, chh * .7, cw * .55, chh * .12, '#333a43', a);
  const empty = ramp(P, at('khiam', .25), at('khiam', .85));
  for (let i = 0; i < 5; i++) bvHouse(cw * (.1 + i * .17), chh * .56, cw * .12, chh * .12, PALE, a * (1 - empty * .7));
  dot(cw * .82, chh * .2, fs(2.4), PALE, a * .9);
  text('KHIAM · NABATIYA', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('EMPTIED BY SHELLING', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: SKYBLUE, a });
  chip('THE SECRET JAIL', fs(3), fs(4.5), { size: 3, a });
}
function sCeasefire(P) {
  const a = win(P, at('ceasefire', 0), at('ceasefire', .25), at('political', 0), at('political', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvLine(cw * .12, chh * .62, cw * .88, chh * .62, STONE, a, 3);
  const marks = [[.22, RED], [.42, RED], [.62, RED], [.8, OLIVE]];
  for (let i = 0; i < marks.length; i++) {
    const t = ramp(P, at('ceasefire', .2 + i * .13), at('ceasefire', .38 + i * .13)); if (t <= 0) continue;
    dot(cw * marks[i][0], chh * .62, fs(1.6), marks[i][1], a * t);
    bvLine(cw * marks[i][0], chh * .62, cw * marks[i][0], chh * (.62 - .2 * t), marks[i][1], a * t, 3);
  }
  text('JULY 1981 · THE CEASE-FIRE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('450 ARABS · 6 ISRAELIS', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: RED, a });
  chip('WHO BROKE IT?', fs(3), fs(4.5), { size: 3, a });
}
function sPolitical(P) {
  const a = win(P, at('political', 0), at('political', .25), at('offers', 0), at('offers', .25)); if (a <= 0) return;
  bvBg('#f2e3c2', SAND);
  bvHill(cw * .5, chh * .66, cw * .85, chh * .15, STONE, a * .5);
  bvFigure(cw * .5, chh * .82, fs(2.8), TERRA, a);
  const threat = ramp(P, at('political', .3), at('political', .85));
  ring(cw * .5, chh * .48, fs(2 + 3.5 * threat), RED, 3, a * threat * .8);
  text('POLITICAL, NOT MILITARY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE REAL REASON · 1982', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE INVASION', fs(3), fs(4.5), { size: 3, a });
}
function sOffers(P) {
  const a = win(P, at('offers', 0), at('offers', .25), at('hijack', 0), at('hijack', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvPage(cw * .2, chh * .3, cw * .26, chh * .36, OLIVE, a);
  bvPage(cw * .56, chh * .3, cw * .26, chh * .36, STONE, a);
  const buried = ramp(P, at('offers', .3), at('offers', .85));
  bvBox(cw * .56, chh * (.3 + .3 * buried), cw * .26, chh * .08, DEEP, a * buried * .85);
  text('OFFERS OF RECOGNITION · 1984', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('REJECTED · THEN SUPPRESSED', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: RED, a });
  chip('"EXTREMIST"', fs(3), fs(4.5), { size: 3, a });
}
function sHijack(P) {
  const a = win(P, at('hijack', 0), at('hijack', .25), at('hostages', 0), at('hostages', .25)); if (a <= 0) return;
  bvBg('#dfe8ee', SAND);
  const sail = ramp(P, at('hijack', .2), at('hijack', .85));
  bvBox(cw * (.25 + .25 * sail), chh * .52, cw * .3, chh * .1, STONE, a);
  bvBox(cw * (.32 + .25 * sail), chh * .42, cw * .14, chh * .1, STONE, a);
  bvLine(cw * .1, chh * .66, cw * .9, chh * .66, SKYBLUE, a, 3);
  bvPlane(cw * .3, chh * .28, fs(1.8), TERRA, a);
  text('1954 · THE FIRST HIJACKING', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('PIRACY THAT DOES NOT COUNT', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('BERNADOTTE · 1948', fs(3), fs(4.5), { size: 3, a });
}
function sHostages(P) {
  const a = win(P, at('hostages', 0), at('hostages', .25), at('pattern', 0), at('pattern', .25)); if (a <= 0) return;
  bvBg('#232a33', DEEP);
  for (let i = 0; i < 10; i++) {
    const t = ramp(P, at('hostages', .2 + i * .05), at('hostages', .35 + i * .05)); if (t <= 0) continue;
    bvFigure(cw * (.14 + i * .08), chh * .82, fs(1.8), PALE, a * t);
  }
  bvPlane(cw * .5, chh * .3, fs(2.2), SKYBLUE, a);
  text('1,200 PRISONERS HELD', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('TWA 847 · ONE CRISIS COUNTS', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: SKYBLUE, a });
  chip('HOSTAGES', fs(3), fs(4.5), { size: 3, a });
}
function sPattern(P) {
  const a = win(P, at('pattern', 0), at('pattern', .25), at('agenda', 0), at('agenda', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const cycle = ramp(P, at('pattern', .2), at('pattern', .9));
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI / 2 + cycle * .8;
    const x = cw * .5 + Math.cos(ang) * cw * .22, y = chh * .52 + Math.sin(ang) * chh * .2;
    dot(x, y, fs(2), i % 2 ? OLIVE : RED, a);
    text(i % 2 ? 'RETALIATION' : 'TERROR', x, y - fs(3), { size: 2.2, align: 'center', fill: i % 2 ? OLIVE : RED, a });
  }
  text('QIBYA 1953 → IRON FIST 1985', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('PROPAGANDA, NOT DESCRIPTION', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('"WE FIGHT A POPULATION"', fs(3), fs(4.5), { size: 3, a });
}
function sAgenda(P) {
  const a = ramp(P, at('agenda', 0), at('agenda', .3)); if (a <= 0) return;
  bvBg('#f7ecd2', '#e9d9bd');
  const rise = ramp(P, at('agenda', .2), at('agenda', .9));
  dot(cw * .5, chh * (.82 - .42 * rise), fs(4.4), '#e8b34b', a);
  bvHill(cw * .25, chh * .9, cw * .6, chh * .12, STONE, a * .55);
  bvHill(cw * .8, chh * .9, cw * .5, chh * .1, STONE, a * .45);
  bvFigure(cw * .44, chh * .88, fs(1.8), TERRA, a); bvFigure(cw * .56, chh * .88, fs(1.8), OLIVE, a);
  text('WHEN THE SWAMP DISAPPEARS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THERE WILL BE NO MORE MOSQUITOS', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sMeeting(P); sPeace(P); sTunis(P); sComplicity(P); sDefinition(P); sIronfist(P);
  sKunin(P); sKhiam(P); sCeasefire(P); sPolitical(P); sOffers(P); sHijack(P);
  sHostages(P); sPattern(P); sAgenda(P);
  paperTop(.6);
});
