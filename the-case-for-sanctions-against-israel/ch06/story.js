/* story.js — The Case for Sanctions Against Israel, ch06 "Economic Activism": one scene per step, drawn from P alone. */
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
function csLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function csCoin(x, y, r, a) {
  dot(x, y, r, '#e8b34b', a);
  ring(x, y, r, '#b8862e', 2, a);
}

function sIntifada(P) {
  const a = win(P, at('intifada', 0), at('intifada', .25), at('compromise', 0), at('compromise', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  for (let i = 0; i < 8; i++) {
    const t = ramp(P, at('intifada', .12 + i * .07), at('intifada', .26 + i * .07)); if (t <= 0) continue;
    csFigure(cw * (.14 + i * .105), chh * .8, fs(2.4), i % 2 ? TERRA : OLIVE, a * t);
    csLine(cw * (.14 + i * .105), chh * .64, cw * (.14 + i * .105) + fs(2), chh * .56, RED, a * t, 2);
  }
  text('AFTER THE AL-AQSA INTIFADA', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('SMALL GROUPS · FEMINIST-LED', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('REINVENTION', fs(3), fs(4.5), { size: 3, a });
}
function sCompromise(P) {
  const a = win(P, at('compromise', 0), at('compromise', .25), at('unanimous', 0), at('unanimous', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csBox(cw * .2, chh * .56, cw * .6, chh * .08, '#8a6f4d', a);
  for (let i = 0; i < 5; i++) csFigure(cw * (.28 + i * .11), chh * .52, fs(2), OLIVE, a);
  const doc = ramp(P, at('compromise', .3), at('compromise', .75));
  csBox(cw * .44, chh * (.36 - .06 * doc), cw * .12, chh * .14, '#ffffff', a * doc);
  text('?', cw * .5, chh * .38, { size: 3.4, align: 'center', fill: RED, a: a * doc });
  text('COALITION OF WOMEN FOR PEACE · 2006', cw / 2, chh * .18, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('WHO PROFITS IS BORN', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE COMPROMISE', fs(3), fs(4.5), { size: 3, a });
}
function sUnanimous(P) {
  const a = win(P, at('unanimous', 0), at('unanimous', .25), at('costprofit', 0), at('costprofit', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('unanimous', .12 + i * .07), at('unanimous', .26 + i * .07)); if (t <= 0) continue;
    csFigure(cw * (.16 + i * .11), chh * .78, fs(2.3), TERRA, a * t);
    csLine(cw * (.16 + i * .11) + fs(1), chh * .62, cw * (.16 + i * .11) + fs(2), chh * .5, TERRA, a * t, 3);
  }
  text('NOVEMBER 2009', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('SUPPORT FOR BDS: UNANIMOUS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THREE YEARS LATER', fs(3), fs(4.5), { size: 3, a });
}
function sCostprofit(P) {
  const a = win(P, at('costprofit', 0), at('costprofit', .25), at('captive', 0), at('captive', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csLine(cw * .18, chh * .78, cw * .5, chh * .4, STONE, a, 3);
  csLine(cw * .5, chh * .4, cw * .82, chh * .3, '#e8b34b', a, 3);
  dot(cw * .5, chh * .4, fs(1.4), RED, a);
  csCoin(cw * .82, chh * .26, fs(2.2), a); csCoin(cw * .74, chh * .34, fs(1.6), a); csCoin(cw * .88, chh * .36, fs(1.4), a);
  text('COST', cw * .24, chh * .86, { size: 2.6, align: 'center', fill: STONE, a });
  text('PROFIT', cw * .8, chh * .5, { size: 2.6, align: 'center', fill: '#b8862e', a });
  text('FOLLOW THE MONEY', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  chip('FROM COST TO PROFIT', fs(3), fs(4.5), { size: 3, a });
}
function sCaptive(P) {
  const a = win(P, at('captive', 0), at('captive', .25), at('database', 0), at('database', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  csBox(cw * .22, chh * .34, cw * .56, chh * .4, '#ffffff', a * .6);
  for (let i = 0; i < 6; i++) csLine(cw * (.28 + i * .09), chh * .34, cw * (.28 + i * .09), chh * .74, STONE, a, 2);
  csLine(cw * .22, chh * .48, cw * .78, chh * .48, STONE, a, 2);
  csLine(cw * .22, chh * .62, cw * .78, chh * .62, STONE, a, 2);
  csFigure(cw * .5, chh * .7, fs(2.2), TERRA, a);
  text('DE-DEVELOPMENT · CAPTIVE MARKET', cw / 2, chh * .2, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('PRIVATIZATION DEEPENS THE STAKE', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('ECONOMIC CONTROL', fs(3), fs(4.5), { size: 3, a });
}
function sDatabase(P) {
  const a = win(P, at('database', 0), at('database', .25), at('settlement', 0), at('settlement', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const sx = cw * .2, sy = chh * .28, sw = cw * .6, sh = chh * .42;
  csBox(sx, sy, sw, sh, DEEP, a);
  ctx.globalAlpha = a; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2; ctx.strokeRect(sx, sy, sw, sh); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('database', .15 + i * .1), at('database', .3 + i * .1)); if (t <= 0) continue;
    csLine(sx + fs(2), sy + fs(4) + i * fs(3), sx + fs(2) + (sw - fs(6)) * t, sy + fs(4) + i * fs(3), '#9fd49f', a * t, 2.5);
  }
  text('WHOPROFITS.ORG', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('OVER 1,000 CORPORATIONS MAPPED', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#9fd49f', a });
  chip('THE DATABASE', fs(3), fs(4.5), { size: 3, a });
}
function sSettlement(P) {
  const a = win(P, at('settlement', 0), at('settlement', .25), at('services', 0), at('services', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  csBox(cw * .3, chh * .36, cw * .4, chh * .36, '#ffffff', a);
  for (let i = 0; i < 4; i++) csLine(cw * .36, chh * (.44 + i * .07), cw * .64, chh * (.44 + i * .07), STONE, a, 2);
  const shrink = ramp(P, at('settlement', .3), at('settlement', .8));
  text('TOO SMALL', cw * .5, chh * (.82 - .04 * shrink), { size: 2.6 + shrink, align: 'center', fill: RED, a });
  text('SETTLEMENT PRODUCTS ALONE', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  chip('ETHICAL SHOPPING', fs(3), fs(4.5), { size: 3, a });
}
function sServices(P) {
  const a = win(P, at('services', 0), at('services', .25), at('dexia', 0), at('dexia', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('services', .12 + i * .1), at('services', .28 + i * .1)); if (t <= 0) continue;
    csHouse(cw * (.12 + i * .2), chh * .6, cw * .13, chh * .16 * t, PALE, a * t);
  }
  csLine(cw * .08, chh * .84, cw * .92, chh * .84, STONE, a, 4);
  csBox(cw * .58, chh * .74, cw * .16, chh * .08, SKYBLUE, a);
  dot(cw * .62, chh * .83, fs(1.2), DEEP, a); dot(cw * .7, chh * .83, fs(1.2), DEEP, a);
  text('THE WIDER SETTLEMENT INDUSTRY', cw / 2, chh * .2, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('"NONDISCRIMINATION" = SEGREGATION', cw / 2, chh * .93, { size: 2.4, align: 'center', fill: RED, a });
  chip('SERVICES FOR SETTLERS ONLY', fs(3), fs(4.5), { size: 3, a });
}
function sDexia(P) {
  const a = win(P, at('dexia', 0), at('dexia', .25), at('control', 0), at('control', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csBox(cw * .3, chh * .32, cw * .4, chh * .36, STONE, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(cw * .26, chh * .32); ctx.lineTo(cw * .5, chh * .2); ctx.lineTo(cw * .74, chh * .32); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('DEXIA', cw * .5, chh * .5, { size: 3.2, align: 'center', fill: PALE, a });
  const out = ramp(P, at('dexia', .35), at('dexia', .85));
  csCoin(cw * (.62 + .16 * out), chh * .78, fs(2), a * (1 - out * .4));
  text('DEXIA BANK · 2007 → 2011', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('DIVEST "EVEN AT A LOSS"', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE CAMPAIGN THAT WON', fs(3), fs(4.5), { size: 3, a });
}
function sControl(P) {
  const a = win(P, at('control', 0), at('control', .25), at('exploitation', 0), at('exploitation', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  csBox(cw * .12, chh * .3, cw * .76, chh * .4, '#4a5058', a);
  for (let i = 0; i < 8; i++) csLine(cw * (.18 + i * .09), chh * .3, cw * (.18 + i * .09), chh * .7, SKYBLUE, a * .6, 2);
  const eye = ramp(P, at('control', .25), at('control', .7));
  ring(cw * .5, chh * .5, fs(3) * eye, '#e8b34b', 3, a * eye);
  dot(cw * .5, chh * .5, fs(1.2) * eye, RED, a * eye);
  text('WALL · CHECKPOINTS · SURVEILLANCE', cw / 2, chh * .18, { size: 2.5, align: 'center', fill: PALE, a });
  text('TESTED ON PALESTINIANS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('BUSINESSES OF REPRESSION', fs(3), fs(4.5), { size: 3, a });
}
function sExploitation(P) {
  const a = win(P, at('exploitation', 0), at('exploitation', .25), at('greenline', 0), at('greenline', .25)); if (a <= 0) return;
  csBg('#e9d9bd', SAND);
  ctx.globalAlpha = a; ctx.fillStyle = STONE; ctx.beginPath();
  ctx.moveTo(cw * .18, chh * .78); ctx.lineTo(cw * .36, chh * .4); ctx.lineTo(cw * .56, chh * .78); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  const dig = ramp(P, at('exploitation', .25), at('exploitation', .8));
  csBox(cw * .3, chh * (.6 - .12 * dig), cw * .14, chh * .12, '#e8b34b', a * dig);
  csLine(cw * .72, chh * .78, cw * .72, chh * .4, DEEP, a, 3);
  ring(cw * .72, chh * .38, fs(2.4), SKYBLUE, 2, a * .8);
  ring(cw * .72, chh * .38, fs(4), SKYBLUE, 2, a * .4);
  text('QUARRIES · LABOUR · CAPTIVE CONSUMERS', cw / 2, chh * .18, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('CEMEX · AREA C ANTENNAS', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('EXPLOITATION', fs(3), fs(4.5), { size: 3, a });
}
function sGreenline(P) {
  const a = ramp(P, at('greenline', 0), at('greenline', .3)); if (a <= 0) return;
  csBg('#f7ecd2', '#e9d9bd');
  const fade = ramp(P, at('greenline', .2), at('greenline', .85));
  csLine(cw * .5, chh * .26, cw * .5, chh * .8, TERRA, a * (1 - fade), 5);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('greenline', .15 + i * .07), at('greenline', .3 + i * .07)); if (t <= 0) continue;
    csCoin(cw * (.2 + i * .12), chh * (.44 + (i % 2) * .16), fs(1.6), a * t);
  }
  text('THE GREEN LINE HAS VANISHED', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('TRACE ACCOUNTABILITY HOME', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sIntifada(P); sCompromise(P); sUnanimous(P); sCostprofit(P); sCaptive(P);
  sDatabase(P); sSettlement(P); sServices(P); sDexia(P); sControl(P);
  sExploitation(P); sGreenline(P);
  paperTop(.6);
});
