/* story.js — The Case for Sanctions Against Israel, chapter 8 "North American Colleges and Universities and BDS" (Joel Beinin): one scene per step, drawn from P alone. */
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
function csLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function csHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csHouse(x, y, w, h, col, a) {
  csBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csBook(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x - w, y - h * .3); ctx.lineTo(x - w, y + h * .4); ctx.lineTo(x, y + h * .7); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w, y - h * .3); ctx.lineTo(x + w, y + h * .4); ctx.lineTo(x, y + h * .7); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  csLine(x, y, x, y + h * .7, col, a, 2);
}

function sPappe(P) {
  const a = win(P, at('pappe', 0), at('pappe', .25), at('ariel', 0), at('ariel', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csBox(cw * .44, chh * .48, cw * .12, chh * .26, '#8a6f4d', a);
  csFigure(cw * .5, chh * .48, fs(2.2), TERRA, a);
  for (let i = 0; i < 4; i++) csFigure(cw * (.28 + i * .15), chh * .86, fs(1.8), OLIVE, a);
  text('STANFORD · OCTOBER 2005', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"YOU SHOULD BOYCOTT ME"', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE PUZZLE', fs(3), fs(4.5), { size: 3, a });
}
function sAriel(P) {
  const a = win(P, at('ariel', 0), at('ariel', .25), at('berger', 0), at('berger', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  csHill(cw * .5, chh * .82, cw * .8, chh * .18, STONE, a * .6);
  csHouse(cw * .36, chh * .5, cw * .28, chh * .2, PALE, a);
  const ban = ramp(P, at('ariel', .35), at('ariel', .8));
  ring(cw * .5, chh * .52, fs(6), RED, 3, a * ban);
  csLine(cw * .5 - fs(4.2), chh * .52 + fs(4.2), cw * .5 + fs(4.2), chh * .52 - fs(4.2), RED, a * ban, 3);
  text('ARIEL · SOLAR DECATHLON 2010', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('BARRED: OCCUPIED TERRITORY', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: RED, a });
  chip('A CLEAR TARGET', fs(3), fs(4.5), { size: 3, a });
}
function sBerger(P) {
  const a = win(P, at('berger', 0), at('berger', .25), at('klein', 0), at('klein', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csBook(cw * .5, chh * .4, cw * .18, chh * .32, STONE, a);
  const lines = ['BOYCOTT IS', 'NOT A PRINCIPLE', '— A TACTIC'];
  for (let i = 0; i < lines.length; i++) {
    const t = ramp(P, at('berger', .2 + i * .14), at('berger', .36 + i * .14)); if (t <= 0) continue;
    text(lines[i], cw * .5, chh * (.5 + i * .08), { size: 2.5, align: 'center', fill: TERRA, a: a * t });
  }
  text('AGAINST POLICY, NOT A PEOPLE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  chip('JOHN BERGER', fs(3), fs(4.5), { size: 3, a });
}
function sKlein(P) {
  const a = win(P, at('klein', 0), at('klein', .25), at('question', 0), at('question', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  csBox(cw * .16, chh * .36, cw * .2, chh * .34, STONE, a * .5);
  text('BAVEL', cw * .26, chh * .56, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  const move = ramp(P, at('klein', .25), at('klein', .85));
  csBox(cw * (.36 + .28 * move), chh * .36, cw * .2, chh * .34, TERRA, a * .55);
  text('ANDALUS', cw * (.46 + .28 * move), chh * .56, { size: 2.4, align: 'center', fill: '#ffffff', a });
  csLine(cw * .36, chh * .8, cw * (.36 + .28 * move), chh * .8, OLIVE, a * move, 3);
  text('THE SHOCK DOCTRINE IN HEBREW', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('ROYALTIES DONATED', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('NAOMI KLEIN', fs(3), fs(4.5), { size: 3, a });
}
function sQuestion(P) {
  const a = win(P, at('question', 0), at('question', .25), at('intel', 0), at('intel', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  const grow = ramp(P, at('question', .2), at('question', .9));
  csBox(cw * .34, chh * .34, cw * .32 * grow, chh * .36 * grow, OLIVE, a * .45);
  ctx.globalAlpha = a; ctx.strokeStyle = TERRA; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .34, chh * .34, cw * .32, chh * .36); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .5; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.strokeRect(cw * .22, chh * .24, cw * .56, chh * .56); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('?', cw * .5, chh * .58, { size: 5, align: 'center', fill: RED, a });
  text('AGAINST WHAT, EXACTLY?', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE GREATER OCCUPATION', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE OPEN QUESTION', fs(3), fs(4.5), { size: 3, a });
}
function sIntel(P) {
  const a = win(P, at('intel', 0), at('intel', .25), at('caterpillar', 0), at('caterpillar', .25)); if (a <= 0) return;
  csBg('#232a1e', DEEP);
  for (let i = 0; i < 3; i++) csHouse(cw * (.14 + i * .14), chh * .66, cw * .1, chh * .12, PALE, a * .5);
  const rise = ramp(P, at('intel', .3), at('intel', .9));
  csBox(cw * .58, chh * (.74 - .36 * rise), cw * .28, chh * .36 * rise, SKYBLUE, a * .8);
  for (let i = 0; i < 3; i++) csBox(cw * .62, chh * (.74 - .36 * rise) + fs(3 + i * 3), cw * .2, fs(1.6), PALE, a * rise * .8);
  text('FALUJA · 1948', cw * .3, chh * .9, { size: 2.6, align: 'center', fill: PALE, a });
  text('INTEL FAB 28 · 2008', cw * .72, chh * .9, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('KIRYAT GAT', fs(3), fs(4.5), { size: 3, a });
}
function sCaterpillar(P) {
  const a = win(P, at('caterpillar', 0), at('caterpillar', .25), at('hampshire', 0), at('hampshire', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const bx = cw * .2, by = chh * .46;
  csBox(bx, by, cw * .34, chh * .2, '#e8b34b', a);
  csBox(bx + cw * .06, by - chh * .1, cw * .14, chh * .1, '#e8b34b', a);
  csBox(bx + cw * .34, by + chh * .06, cw * .1, chh * .14, STONE, a);
  dot(bx + cw * .08, by + chh * .22, fs(2), DEEP, a); dot(bx + cw * .26, by + chh * .22, fs(2), DEEP, a);
  csFigure(cw * .78, chh * .82, fs(2), RED, a);
  text('D9 BULLDOZER · RAFAH 2003', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('CHURCHES PRESS AS SHAREHOLDERS', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('CATERPILLAR', fs(3), fs(4.5), { size: 3, a });
}
function sHampshire(P) {
  const a = win(P, at('hampshire', 0), at('hampshire', .25), at('stanford', 0), at('stanford', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  csBox(cw * .2, chh * .52, cw * .6, chh * .08, '#8a6f4d', a);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('hampshire', .2 + i * .1), at('hampshire', .36 + i * .1)); if (t <= 0) continue;
    csFigure(cw * (.28 + i * .11), chh * .5, fs(1.9), TERRA, a * t);
    csLine(cw * (.28 + i * .11) + fs(1), chh * .38, cw * (.28 + i * .11) + fs(2), chh * .3, TERRA, a * t, 3);
  }
  text('HAMPSHIRE COLLEGE · FEB 7, 2009', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('FIRST US DIVESTMENT VOTE', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE VOTE', fs(3), fs(4.5), { size: 3, a });
}
function sStanford(P) {
  const a = win(P, at('stanford', 0), at('stanford', .25), at('early', 0), at('early', .25)); if (a <= 0) return;
  csBg('#232a1e', DEEP);
  csBox(cw * .34, chh * .36, cw * .32, chh * .34, '#5a6058', a);
  ring(cw * .5, chh * .36, fs(3), PALE, 3, a);
  csBox(cw * .46, chh * .44, cw * .08, chh * .1, '#e8b34b', a);
  dot(cw * .5, chh * .48, fs(.8), DEEP, a);
  csFigure(cw * .2, chh * .84, fs(2), PALE, a); csFigure(cw * .8, chh * .84, fs(2), PALE, a);
  text('WHERE IS THE ENDOWMENT INVESTED?', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: PALE, a });
  text('PRIVATE: NO NEED TO SAY', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('STANFORD STALLS', fs(3), fs(4.5), { size: 3, a });
}
function sEarly(P) {
  const a = win(P, at('early', 0), at('early', .25), at('targets', 0), at('targets', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('early', .15 + i * .12), at('early', .32 + i * .12)); if (t <= 0) continue;
    csHouse(cw * (.14 + i * .26), chh * .5, cw * .18, chh * .22, PALE, a * t);
  }
  text('2002 · HARVARD · COLUMBIA · MIT', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('"GROTESQUE AND OFFENSIVE"', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: RED, a });
  chip('EXCEPTIONAL HOSTILITY', fs(3), fs(4.5), { size: 3, a });
}
function sTargets(P) {
  const a = win(P, at('targets', 0), at('targets', .25), at('toronto', 0), at('toronto', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csBox(cw * .14, chh * .62, cw * .72, chh * .05, '#8a6f4d', a);
  csBox(cw * .2, chh * .42, cw * .12, chh * .2, SKYBLUE, a * .8);
  text('AHAVA', cw * .26, chh * .55, { size: 2.2, align: 'center', fill: '#3a3a32', a });
  dot(cw * .5, chh * .5, fs(2.4), '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .5 - fs(2.4), chh * .5); ctx.lineTo(cw * .5, chh * .5 + fs(3)); ctx.lineTo(cw * .5 + fs(2.4), chh * .5); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
  text('LEVIEV', cw * .5, chh * .62, { size: 2.2, align: 'center', fill: '#3a3a32', a });
  csLine(cw * .68, chh * .44, cw * .8, chh * .44, DEEP, a, 3);
  csBox(cw * .72, chh * .42, cw * .04, chh * .06, DEEP, a);
  text('ELBIT', cw * .74, chh * .62, { size: 2.2, align: 'center', fill: '#3a3a32', a });
  text('REACHABLE TARGETS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('STOLEN BEAUTY · DRONES · DIAMONDS', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('PICK YOUR TARGET', fs(3), fs(4.5), { size: 3, a });
}
function sToronto(P) {
  const a = win(P, at('toronto', 0), at('toronto', .25), at('berkeley', 0), at('berkeley', .25)); if (a <= 0) return;
  csBg('#1c2417', DEEP);
  csBox(cw * .18, chh * .3, cw * .64, chh * .3, '#e8b34b', a * .85);
  text('TIFF · SPOTLIGHT ON TEL AVIV', cw / 2, chh * .48, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  for (let i = 0; i < 8; i++) dot(cw * (.22 + i * .08), chh * .34, fs(.7), '#ffffff', a);
  const pin = ramp(P, at('toronto', .3), at('toronto', .8));
  csBox(cw * .62, chh * .62, cw * .2 * pin, chh * .2 * pin, '#ffffff', a * pin);
  text('TORONTO DECLARATION · 2009', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('LESS WAS MORE', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE FESTIVAL', fs(3), fs(4.5), { size: 3, a });
}
function sBerkeley(P) {
  const a = ramp(P, at('berkeley', 0), at('berkeley', .3)); if (a <= 0) return;
  csBg('#f7ecd2', '#e9d9bd');
  const cols = [TERRA, OLIVE, SKYBLUE, '#e07b2e', RED, STONE];
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('berkeley', .15 + i * .09), at('berkeley', .3 + i * .09)); if (t <= 0) continue;
    csFigure(cw * (.2 + i * .12), chh * .82, fs(2.2), cols[i], a * t);
  }
  csHouse(cw * .42, chh * .34, cw * .16, chh * .18, PALE, a);
  text('BERKELEY · 2009–10', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('PEOPLES, NOT STATES', cw / 2, chh * .95, { size: 2.9, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sPappe(P); sAriel(P); sBerger(P); sKlein(P); sQuestion(P); sIntel(P);
  sCaterpillar(P); sHampshire(P); sStanford(P); sEarly(P); sTargets(P); sToronto(P); sBerkeley(P);
  paperTop(.6);
});
