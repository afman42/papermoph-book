/* story.js — The Case for Sanctions Against Israel, chapter 9 "Six Years of BDS: Success!" (Hind Awwad): one scene per step, drawn from P alone. */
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

function sSpring(P) {
  const a = win(P, at('spring', 0), at('spring', .25), at('call', 0), at('call', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  dot(cw * .5, chh * .26, fs(3.6), '#e8b34b', a);
  csHill(cw * .5, chh * .88, cw * .9, chh * .12, STONE, a * .5);
  for (let i = 0; i < 9; i++) {
    const t = ramp(P, at('spring', .15 + i * .06), at('spring', .3 + i * .06)); if (t <= 0) continue;
    const x = cw * (.16 + i * .085);
    csFigure(x, chh * .84, fs(1.9), i % 2 ? OLIVE : TERRA, a * t);
    csLine(x + fs(1), chh * .74, x + fs(1.8), chh * .66, i % 2 ? OLIVE : TERRA, a * t, 2.5);
  }
  text('TAHRIR · 2011', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ECHOES OF THE FIRST INTIFADA', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE ARAB SPRING', fs(3), fs(4.5), { size: 3, a });
}
function sCall(P) {
  const a = win(P, at('call', 0), at('call', .25), at('demands', 0), at('demands', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csBox(cw * .2, chh * .32, cw * .26, chh * .4, STONE, a * .6);
  csLine(cw * .22, chh * .42, cw * .44, chh * .42, PALE, a, 3);
  csLine(cw * .22, chh * .5, cw * .44, chh * .5, PALE, a, 3);
  const pin = ramp(P, at('call', .25), at('call', .75));
  csBox(cw * .56, chh * .36, cw * .24 * pin, chh * .3 * pin, '#ffffff', a * pin);
  ctx.globalAlpha = a * pin; ctx.strokeStyle = TERRA; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .56, chh * .36, cw * .24 * pin, chh * .3 * pin); ctx.globalAlpha = 1;
  text('2005', cw * .68, chh * .53, { size: 3, align: 'center', fill: TERRA, a: a * pin });
  text('THE WALL IS ILLEGAL · ICJ 2004', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('CIVIL SOCIETY CALLS FOR BDS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE CALL', fs(3), fs(4.5), { size: 3, a });
}
function sDemands(P) {
  const a = win(P, at('demands', 0), at('demands', .25), at('bnc', 0), at('bnc', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const items = [['END OCCUPATION', OLIVE], ['EQUAL RIGHTS', SKYBLUE], ['RIGHT OF RETURN', TERRA]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('demands', .15 + i * .14), at('demands', .32 + i * .14)); if (t <= 0) continue;
    const x = cw * (.14 + i * .26);
    csLine(x + cw * .11, chh * .3, x + cw * .11, chh * .72, STONE, a * t, 3);
    csBox(x, chh * .3, cw * .22, chh * .16, items[i][1], a * t * .55);
    ctx.globalAlpha = a * t; ctx.strokeStyle = items[i][1]; ctx.lineWidth = 2.5; ctx.strokeRect(x, chh * .3, cw * .22, chh * .16); ctx.globalAlpha = 1;
    text(items[i][0], x + cw * .11, chh * .4, { size: 2.1, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('THREE DEMANDS, ALL PALESTINIANS', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('RIGHTS-BASED, NOT OCCUPATION ALONE', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE DEMANDS', fs(3), fs(4.5), { size: 3, a });
}
function sBnc(P) {
  const a = win(P, at('bnc', 0), at('bnc', .25), at('veolia', 0), at('veolia', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csBox(cw * .24, chh * .52, cw * .52, chh * .07, '#8a6f4d', a);
  const cols = [TERRA, OLIVE, SKYBLUE, '#e07b2e', RED, STONE];
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('bnc', .15 + i * .09), at('bnc', .3 + i * .09)); if (t <= 0) continue;
    csFigure(cw * (.28 + i * .09), chh * .5, fs(1.8), cols[i], a * t);
  }
  csBook(cw * .5, chh * .66, cw * .08, chh * .16, STONE, a);
  text('BNC · APRIL 2008', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ONE VOICE, LOCALLY ADAPTED', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE ANCHOR', fs(3), fs(4.5), { size: 3, a });
}
function sVeolia(P) {
  const a = win(P, at('veolia', 0), at('veolia', .25), at('churches', 0), at('churches', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  csLine(cw * .08, chh * .74, cw * .92, chh * .74, STONE, a, 4);
  const tx = cw * .28, ty = chh * .44;
  csBox(tx, ty, cw * .44, chh * .22, SKYBLUE, a * .85);
  for (let i = 0; i < 5; i++) csBox(tx + fs(2) + i * fs(5.2), ty + fs(3), fs(3.4), fs(3.6), '#ffffff', a * .85);
  dot(tx + cw * .08, ty + chh * .24, fs(1.8), DEEP, a); dot(tx + cw * .36, ty + chh * .24, fs(1.8), DEEP, a);
  const drop = ramp(P, at('veolia', .3), at('veolia', .85));
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('veolia', .3 + i * .15), at('veolia', .48 + i * .15)); if (t <= 0) continue;
    csBox(cw * (.2 + i * .22), chh * (.8 + .08 * drop * (i % 2)), cw * .16, chh * .09, '#ffffff', a * t * (1 - drop * .4));
  }
  text('VEOLIA · JERUSALEM LIGHT RAIL', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('€5 BILLION IN LOST CONTRACTS', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: RED, a });
  chip('CONTRACTS LOST', fs(3), fs(4.5), { size: 3, a });
}
function sChurches(P) {
  const a = win(P, at('churches', 0), at('churches', .25), at('unions', 0), at('unions', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  csHouse(cw * .4, chh * .42, cw * .2, chh * .26, PALE, a);
  csLine(cw * .5, chh * .3, cw * .5, chh * .42, TERRA, a, 3);
  csLine(cw * .47, chh * .35, cw * .53, chh * .35, TERRA, a, 3);
  csBook(cw * .5, chh * .72, cw * .1, chh * .18, STONE, a);
  csFigure(cw * .3, chh * .86, fs(1.8), OLIVE, a); csFigure(cw * .7, chh * .86, fs(1.8), OLIVE, a);
  text('KAIROS PALESTINE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('BOYCOTT AS A TOOL OF JUSTICE', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE CHURCHES', fs(3), fs(4.5), { size: 3, a });
}
function sUnions(P) {
  const a = win(P, at('unions', 0), at('unions', .25), at('academic', 0), at('academic', .25)); if (a <= 0) return;
  csBg('#dfe6d8', SAND);
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.fillRect(0, chh * .72, cw, chh * .28); ctx.globalAlpha = 1;
  const sx = cw * .3, sy = chh * .52;
  ctx.globalAlpha = a; ctx.fillStyle = DEEP; ctx.beginPath();
  ctx.moveTo(sx, sy); ctx.lineTo(sx + cw * .4, sy); ctx.lineTo(sx + cw * .34, sy + chh * .14); ctx.lineTo(sx + cw * .06, sy + chh * .14); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  csBox(sx + cw * .08, sy - chh * .12, cw * .2, chh * .12, RED, a * .85);
  csLine(cw * .18, chh * .74, cw * .18, chh * .44, STONE, a, 4);
  csLine(cw * .18, chh * .44, cw * .34, chh * .44, STONE, a, 4);
  csFigure(cw * .14, chh * .7, fs(1.8), TERRA, a); csFigure(cw * .84, chh * .7, fs(1.8), TERRA, a);
  text('DOCKWORKERS BLOCK SHIPS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('OAKLAND · SWEDEN · BRAZIL 20M', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE UNIONS', fs(3), fs(4.5), { size: 3, a });
}
function sAcademic(P) {
  const a = win(P, at('academic', 0), at('academic', .25), at('consumer', 0), at('consumer', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csHouse(cw * .16, chh * .46, cw * .2, chh * .24, PALE, a);
  csHouse(cw * .64, chh * .46, cw * .2, chh * .24, PALE, a);
  const sever = ramp(P, at('academic', .3), at('academic', .8));
  csLine(cw * .36, chh * .56, cw * .64, chh * .56, TERRA, a * (1 - sever), 4);
  if (sever > 0) {
    csLine(cw * .47, chh * .5, cw * .53, chh * .62, RED, a * sever, 3);
    csLine(cw * .53, chh * .5, cw * .47, chh * .62, RED, a * sever, 3);
  }
  text('JOHANNESBURG SEVERS LINKS', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('FIRST UNIVERSITY TO CUT TIES', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE ACADEMIC BOYCOTT', fs(3), fs(4.5), { size: 3, a });
}
function sConsumer(P) {
  const a = win(P, at('consumer', 0), at('consumer', .25), at('sanctions', 0), at('sanctions', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csBox(cw * .14, chh * .6, cw * .72, chh * .05, '#8a6f4d', a);
  const pull = ramp(P, at('consumer', .3), at('consumer', .9));
  csBox(cw * (.24 - .08 * pull), chh * .4, cw * .12, chh * .2, SKYBLUE, a * .85);
  text('AHAVA', cw * (.3 - .08 * pull), chh * .53, { size: 2.2, align: 'center', fill: '#3a3a32', a });
  dot(cw * (.52 + .1 * pull), chh * .5, fs(2.6), '#e07b2e', a);
  text('AGREXCO', cw * (.52 + .1 * pull), chh * .62, { size: 2.2, align: 'center', fill: '#3a3a32', a });
  csBox(cw * .68, chh * .44, cw * .12, chh * .16, OLIVE, a * .7);
  text('SHELVES EMPTIED', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('STOLEN BEAUTY · LIQUIDATION 2011', cw / 2, chh * .9, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE CONSUMERS', fs(3), fs(4.5), { size: 3, a });
}
function sSanctions(P) {
  const a = win(P, at('sanctions', 0), at('sanctions', .25), at('culture', 0), at('culture', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  const items = [['SPAIN', OLIVE], ['NORWAY', SKYBLUE], ['GERMANY', TERRA]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('sanctions', .15 + i * .14), at('sanctions', .32 + i * .14)); if (t <= 0) continue;
    const x = cw * (.16 + i * .24);
    csBox(x, chh * .4, cw * .18, chh * .24, '#ffffff', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = items[i][1]; ctx.lineWidth = 2.5; ctx.strokeRect(x, chh * .4, cw * .18, chh * .24); ctx.globalAlpha = 1;
    text(items[i][0], x + cw * .09, chh * .55, { size: 2.3, align: 'center', fill: '#3a3a32', a: a * t });
    ring(x + cw * .09, chh * .6, fs(1.8), RED, 2, a * t * .8);
  }
  text('GOVERNMENTS FOLLOW', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('EXCLUDED · DIVESTED · WITHDRAWN', cw / 2, chh * .9, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('OFFICIAL SANCTIONS', fs(3), fs(4.5), { size: 3, a });
}
function sCulture(P) {
  const a = win(P, at('culture', 0), at('culture', .25), at('threat', 0), at('threat', .25)); if (a <= 0) return;
  csBg('#1c2417', DEEP);
  csBox(cw * .2, chh * .62, cw * .6, chh * .06, '#5a6058', a);
  csLine(cw * .5, chh * .62, cw * .5, chh * .38, PALE, a, 3);
  dot(cw * .5, chh * .36, fs(1.6), PALE, a);
  const dark = ramp(P, at('culture', .3), at('culture', .9));
  dot(cw * .5, chh * .36, fs(1.6), DEEP, a * dark);
  for (let i = 0; i < 5; i++) csBox(cw * (.24 + i * .11), chh * .78, cw * .08, chh * .09, '#3a4149', a);
  text('AN EMPTY STAGE', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('CONCERTS CANCELLED · SEATS VACANT', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('THE CULTURAL BOYCOTT', fs(3), fs(4.5), { size: 3, a });
}
function sThreat(P) {
  const a = ramp(P, at('threat', 0), at('threat', .3)); if (a <= 0) return;
  csBg('#232a1e', DEEP);
  csBox(cw * .3, chh * .36, cw * .4, chh * .3, '#5a6058', a);
  for (let i = 0; i < 4; i++) csBox(cw * (.34 + i * .09), chh * .4, cw * .05, chh * .22, PALE, a * .7);
  const stamp = ramp(P, at('threat', .3), at('threat', .75));
  ctx.globalAlpha = a * stamp; ctx.strokeStyle = RED; ctx.lineWidth = 3;
  ctx.save(); ctx.translate(cw * .5, chh * .78); ctx.rotate(-.12); ctx.strokeRect(-cw * .18, -chh * .05, cw * .36, chh * .1); ctx.restore(); ctx.globalAlpha = 1;
  text('STRATEGIC THREAT', cw * .5, chh * .795, { size: 2.7, align: 'center', fill: RED, a: a * stamp });
  text('KNESSET · JULY 2011', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('THE MARKETS ARE CLOSING', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: '#e8b34b', a });
}

scrollStory(P => {
  sSpring(P); sCall(P); sDemands(P); sBnc(P); sVeolia(P); sChurches(P);
  sUnions(P); sAcademic(P); sConsumer(P); sSanctions(P); sCulture(P); sThreat(P);
  paperTop(.6);
});
