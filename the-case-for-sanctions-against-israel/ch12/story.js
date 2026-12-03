/* story.js — The Case for Sanctions Against Israel, chapter 12 "In the Long Shadow of the Settler" by David Lloyd and Laura Pulido: one scene per step, drawn from P alone. */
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
function csTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function csHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csBanner(x, y, w, h, col, a) {
  csBox(x, y, w, h, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  csLine(x, y, x - fs(1), y + h + fs(3), STONE, a, 2); csLine(x + w, y, x + w + fs(1), y + h + fs(3), STONE, a, 2);
}

function sAnalogy(P) {
  const a = win(P, at('analogy', 0), at('analogy', .25), at('settler', 0), at('settler', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const burst = ramp(P, at('analogy', .15), at('analogy', .6));
  ctx.globalAlpha = a * burst; ctx.strokeStyle = '#e8b34b'; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = i * Math.PI / 5;
    ctx.moveTo(cw * .5, chh * .48);
    ctx.lineTo(cw * .5 + Math.cos(ang) * fs(4) * burst, chh * .48 + Math.sin(ang) * fs(4) * burst);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('GAZA · JANUARY 2009', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('"WHAT WOULD AMERICA DO?"', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE ANALOGY', fs(3), fs(4.5), { size: 3, a });
}
function sSettler(P) {
  const a = win(P, at('settler', 0), at('settler', .25), at('palestine', 0), at('palestine', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  const plant = ramp(P, at('settler', .2), at('settler', .8));
  csHill(cw * .5, chh * .86, cw * .9, chh * .16, STONE, a * .7);
  csLine(cw * .5, chh * .7, cw * .5, chh * (.7 - .3 * plant), DEEP, a, 4);
  csBox(cw * .5, chh * (.7 - .3 * plant), cw * .16 * plant, chh * .09 * plant, RED, a);
  for (let i = 0; i < 3; i++) csFigure(cw * (.3 + i * .2), chh * .9, fs(1.9), TERRA, a);
  text('CONQUER · SETTLE · DISPOSSESS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A SIEGE MENTALITY THAT NEVER FADES', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: RED, a });
  chip('SETTLER COLONIALISM', fs(3), fs(4.5), { size: 3, a });
}
function sPalestine(P) {
  const a = win(P, at('palestine', 0), at('palestine', .25), at('mexico', 0), at('mexico', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const take = ramp(P, at('palestine', .15), at('palestine', .85));
  csBox(cw * .14, chh * .34, cw * .72, chh * .4, OLIVE, a * .45);
  csBox(cw * .14, chh * .34, cw * .72 * (.56 + .37 * take), chh * .4, TERRA, a * .65);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .14, chh * .34, cw * .72, chh * .4); ctx.globalAlpha = 1;
  text('56% IN 1948 → OVER 93%', cw / 2, chh * .86, { size: 3, align: 'center', fill: RED, a });
  text('500+ VILLAGES DESTROYED', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  chip('HISTORIC PALESTINE', fs(3), fs(4.5), { size: 3, a });
}
function sMexico(P) {
  const a = win(P, at('mexico', 0), at('mexico', .25), at('citizenship', 0), at('citizenship', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const take = ramp(P, at('mexico', .15), at('mexico', .85));
  csBox(cw * .14, chh * .34, cw * .72, chh * .4, SKYBLUE, a * .5);
  csBox(cw * .14, chh * .34, cw * .72 * .55 * take, chh * .4, '#8a6f4d', a * .7);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .14, chh * .34, cw * .72, chh * .4); ctx.globalAlpha = 1;
  text('MEXICO LOSES OVER HALF ITS TERRITORY', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: RED, a });
  text('MANIFEST DESTINY · 1848', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  chip('THE MEXICAN-AMERICAN WAR', fs(3), fs(4.5), { size: 3, a });
}
function sCitizenship(P) {
  const a = win(P, at('citizenship', 0), at('citizenship', .25), at('labor', 0), at('labor', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const px = cw * .3, py = chh * .26, pw = cw * .4, ph = chh * .5;
  csBox(px, py, pw, ph, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(px, py, pw, ph); ctx.globalAlpha = 1;
  text('CITIZENSHIP', cw * .5, chh * .42, { size: 2.9, align: 'center', fill: TERRA, a });
  text('≠ NATIONALITY', cw * .5, chh * .56, { size: 2.9, align: 'center', fill: RED, a });
  text('SECOND-CLASS BELONGING', cw / 2, chh * .17, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"THE US CAME TO US"', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: TERRA, a });
  chip('1848 → TODAY', fs(3), fs(4.5), { size: 3, a });
}
function sLabor(P) {
  const a = win(P, at('labor', 0), at('labor', .25), at('walls', 0), at('walls', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  const swap = ramp(P, at('labor', .25), at('labor', .8));
  for (let i = 0; i < 4; i++) csFigure(cw * (.18 + i * .14), chh * .82, fs(2.1), TERRA, a * (1 - swap * .7));
  for (let i = 0; i < 4; i++) csFigure(cw * (.52 + i * .12), chh * .82, fs(2.1), SKYBLUE, a * swap);
  csLine(cw * .14, chh * .9, cw * .86, chh * .9, STONE, a, 2);
  text('KEPT AS LABOR · THEN REPLACED', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('ARIZONA SB 1070 · GUEST WORKERS', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: RED, a });
  chip('SURPLUS LABOR', fs(3), fs(4.5), { size: 3, a });
}
function sWalls(P) {
  const a = win(P, at('walls', 0), at('walls', .25), at('laboratory', 0), at('laboratory', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const rise = ramp(P, at('walls', .15), at('walls', .8));
  csBox(cw * .2, chh * (.86 - .5 * rise), cw * .06, chh * .5 * rise, '#4a5058', a);
  csBox(cw * .74, chh * (.86 - .5 * rise), cw * .06, chh * .5 * rise, '#4a5058', a);
  for (let i = 0; i < 6; i++) csLine(cw * .26, chh * (.5 + i * .06), cw * .74, chh * (.5 + i * .06), STONE, a * rise, 1.5);
  text('TWO FENCES, ONE LOGIC', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('THE WALL · THE BORDER FENCE', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('CHECKPOINTS BETWEEN', fs(3), fs(4.5), { size: 3, a });
}
function sLaboratory(P) {
  const a = win(P, at('laboratory', 0), at('laboratory', .25), at('education', 0), at('education', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  const scan = ramp(P, at('laboratory', .15), at('laboratory', .9));
  csBox(cw * .34, chh * .3, cw * .32, chh * .44, '#4a5058', a);
  ctx.globalAlpha = a; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2; ctx.strokeRect(cw * .34, chh * .3, cw * .32, chh * .44); ctx.globalAlpha = 1;
  csLine(cw * .34, chh * (.3 + .44 * scan), cw * .66, chh * (.3 + .44 * scan), '#e8b34b', a, 3);
  dot(cw * .5, chh * .52, fs(1.8), PALE, a);
  text('A LABORATORY FOR REPRESSION', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('PROFILING · EXPORTED', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE SECURITY STATE', fs(3), fs(4.5), { size: 3, a });
}
function sEducation(P) {
  const a = win(P, at('education', 0), at('education', .25), at('hypocrisy', 0), at('hypocrisy', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const px = cw * .5, py = chh * .52;
  ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.beginPath();
  ctx.moveTo(px, py); ctx.lineTo(px - cw * .18, py - chh * .1); ctx.lineTo(px - cw * .18, py + chh * .12); ctx.lineTo(px, py + chh * .2); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(px, py); ctx.lineTo(px + cw * .18, py - chh * .1); ctx.lineTo(px + cw * .18, py + chh * .12); ctx.lineTo(px, py + chh * .2); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  csLine(px, py, px, py + chh * .2, STONE, a, 2);
  const crack = ramp(P, at('education', .3), at('education', .8));
  ctx.globalAlpha = a * crack; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(px - cw * .1, py - chh * .04); ctx.lineTo(px - cw * .02, py + chh * .06); ctx.lineTo(px + cw * .08, py + chh * .02); ctx.stroke(); ctx.globalAlpha = 1;
  text('23 EDUCATIONAL SITES DESTROYED', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('20% OF PEOPLE · 10% OF STUDENTS', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: RED, a });
  chip('SEGREGATED SCHOOLING', fs(3), fs(4.5), { size: 3, a });
}
function sHypocrisy(P) {
  const a = win(P, at('hypocrisy', 0), at('hypocrisy', .25), at('solidarity', 0), at('solidarity', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  csFigure(cw * .3, chh * .78, fs(2.6), TERRA, a); csFigure(cw * .7, chh * .78, fs(2.6), SKYBLUE, a);
  text('?', cw * .5, chh * .44, { size: 6, align: 'center', fill: RED, a });
  text('"IS AMERICA ANY DIFFERENT?"', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('EQUAL RIGHTS, NOT DEPARTURE', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE HYPOCRISY CHARGE', fs(3), fs(4.5), { size: 3, a });
}
function sSolidarity(P) {
  const a = ramp(P, at('solidarity', 0), at('solidarity', .3)); if (a <= 0) return;
  const rise = ramp(P, at('solidarity', .2), at('solidarity', .9));
  csBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.8 - .44 * rise), fs(4.5), '#e8b34b', a);
  csHill(cw * .25, chh * .9, cw * .6, chh * .12, STONE, a * .6);
  csHill(cw * .78, chh * .9, cw * .55, chh * .1, STONE, a * .45);
  for (let i = 0; i < 6; i++) csFigure(cw * (.28 + i * .09), chh * .88, fs(1.6), i % 2 ? TERRA : SKYBLUE, a);
  text('THE RIGHT TO EDUCATION', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('FROM GAZA TO THE SOUTHWEST', cw / 2, chh * .96, { size: 2.8, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sAnalogy(P); sSettler(P); sPalestine(P); sMexico(P); sCitizenship(P); sLabor(P); sWalls(P); sLaboratory(P); sEducation(P); sHypocrisy(P); sSolidarity(P);
  paperTop(.6);
});
