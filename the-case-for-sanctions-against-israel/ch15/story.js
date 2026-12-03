/* story.js — The Case for Sanctions Against Israel, ch15 "A Moment of Truth" (Jamal Khader): one scene per step, drawn from P alone. */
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
function csChurch(x, y, w, h, col, a) {
  csBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .06, y); ctx.lineTo(x + w * .5, y - h * .5); ctx.lineTo(x + w * 1.06, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  csLine(x + w * .5, y - h * .5 - fs(2.4), x + w * .5, y - h * .5, DEEP, a, 3);
  csLine(x + w * .5 - fs(1), y - h * .5 - fs(1.6), x + w * .5 + fs(1), y - h * .5 - fs(1.6), DEEP, a, 3);
}

function sKairos(P) {
  const a = win(P, at('kairos', 0), at('kairos', .25), at('wall', 0), at('wall', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const gather = ramp(P, at('kairos', .2), at('kairos', .85));
  csChurch(cw * .42, chh * .44, cw * .16, chh * .24, PALE, a);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('kairos', .15 + i * .09), at('kairos', .35 + i * .09)); if (t <= 0) continue;
    csFigure(cw * (.2 + i * .12), chh * .86, fs(1.9), i % 2 ? OLIVE : TERRA, a * t);
  }
  dot(cw * .5, chh * .28, fs(2.6), '#e8b34b', a * gather);
  text('KAIROS PALESTINE · 2008', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('INSPIRED BY SOUTH AFRICA, 1985', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('A MOMENT OF TRUTH', fs(3), fs(4.5), { size: 3, a });
}
function sWall(P) {
  const a = win(P, at('wall', 0), at('wall', .25), at('checkpoints', 0), at('checkpoints', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  const build = ramp(P, at('wall', .2), at('wall', .8));
  csBox(cw * .46, chh * (.8 - .44 * build), cw * .08, chh * .44 * build, STONE, a);
  csHouse(cw * .12, chh * .62, cw * .16, chh * .16, PALE, a);
  csHouse(cw * .72, chh * .62, cw * .16, chh * .16, PALE, a);
  csTree(cw * .34, chh * .82, fs(3.6), OLIVE, a * (1 - build * .5));
  csBox(0, chh * .8, cw, chh * .2, OLIVE, a * .3);
  text('THE SEPARATION WALL', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('TOWNS BECOME CANTONS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: RED, a });
  chip('REALITY ON THE GROUND', fs(3), fs(4.5), { size: 3, a });
}
function sCheckpoints(P) {
  const a = win(P, at('checkpoints', 0), at('checkpoints', .25), at('jerusalem', 0), at('jerusalem', .25)); if (a <= 0) return;
  csBg('#d9d3c4', '#b8b0a0');
  const queue = ramp(P, at('checkpoints', .2), at('checkpoints', .85));
  csBox(cw * .58, chh * .36, cw * .22, chh * .34, '#7a7264', a);
  csLine(cw * .58, chh * .36, cw * .8, chh * .36, DEEP, a, 3);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('checkpoints', .15 + i * .1), at('checkpoints', .35 + i * .1)); if (t <= 0) continue;
    csFigure(cw * (.14 + i * .09), chh * .78, fs(2), OLIVE, a * t);
  }
  csLine(cw * .1, chh * .66, cw * (.1 + .44 * queue), chh * .66, RED, a, 3);
  csFigure(cw * .69, chh * .82, fs(2.2), DEEP, a);
  text('DAILY HUMILIATION', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('JOBS · SCHOOLS · HOSPITALS', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('MILITARY CHECKPOINTS', fs(3), fs(4.5), { size: 3, a });
}
function sJerusalem(P) {
  const a = win(P, at('jerusalem', 0), at('jerusalem', .25), at('sin', 0), at('sin', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const empty = ramp(P, at('jerusalem', .2), at('jerusalem', .85));
  csHouse(cw * .16, chh * .58, cw * .18, chh * .2, PALE, a * (1 - empty * .6));
  csHouse(cw * .42, chh * .62, cw * .16, chh * .16, PALE, a * (1 - empty * .8));
  csChurch(cw * .68, chh * .56, cw * .16, chh * .22, '#ffffff', a);
  csBox(cw * .2, chh * .34, cw * .14, chh * .1, SKYBLUE, a * (1 - empty));
  csLine(cw * .2, chh * .34, cw * .34, chh * .44, RED, a * empty, 3);
  text('JERUSALEM EMPTIED', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('IDS CONFISCATED · HOMES DEMOLISHED', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: RED, a });
  chip('CITY OF EXCLUSION', fs(3), fs(4.5), { size: 3, a });
}
function sSin(P) {
  const a = win(P, at('sin', 0), at('sin', .25), at('hope', 0), at('hope', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const crack = ramp(P, at('sin', .25), at('sin', .8));
  dot(cw * .5, chh * .42, fs(4.4), PALE, a);
  csLine(cw * .5, chh * .3, cw * (.46 + .04 * crack), chh * .42, DEEP, a, 3);
  csLine(cw * (.46 + .04 * crack), chh * .42, cw * .54, chh * .56, DEEP, a, 3);
  csFigure(cw * .32, chh * .84, fs(2.2), PALE, a);
  csFigure(cw * .68, chh * .84, fs(2.2), '#e8b34b', a);
  text('"A SIN AGAINST GOD AND HUMANITY"', cw / 2, chh * .18, { size: 2.5, align: 'center', fill: PALE, a });
  text('THE IMAGE OF GOD DISTORTED', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('A WORD OF FAITH', fs(3), fs(4.5), { size: 3, a });
}
function sHope(P) {
  const a = win(P, at('hope', 0), at('hope', .25), at('love', 0), at('love', .25)); if (a <= 0) return;
  csBg('#f7ecd2', SAND);
  const rise = ramp(P, at('hope', .2), at('hope', .85));
  dot(cw * .5, chh * (.6 - .22 * rise), fs(3.4), '#e8b34b', a);
  csChurch(cw * .14, chh * .62, cw * .14, chh * .18, PALE, a);
  csHouse(cw * .72, chh * .66, cw * .16, chh * .14, PALE, a);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('hope', .2 + i * .12), at('hope', .4 + i * .12)); if (t <= 0) continue;
    csFigure(cw * (.36 + i * .1), chh * .88, fs(1.8), i % 2 ? TERRA : OLIVE, a * t);
  }
  text('HOPE WITHOUT ILLUSION', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('STEADFAST, NOT SURRENDERED', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('SIGNS OF HOPE', fs(3), fs(4.5), { size: 3, a });
}
function sLove(P) {
  const a = win(P, at('love', 0), at('love', .25), at('boycott', 0), at('boycott', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const reach = ramp(P, at('love', .25), at('love', .85));
  csFigure(cw * .3, chh * .8, fs(2.6), TERRA, a);
  csFigure(cw * .7, chh * .8, fs(2.6), DEEP, a);
  csLine(cw * .36, chh * .66, cw * (.36 + .28 * reach), chh * .66, '#e8b34b', a, 4);
  dot(cw * .5, chh * .36, fs(2.8), '#e8b34b', a * reach);
  csLine(cw * .5, chh * .28, cw * .5, chh * .44, RED, a, 3);
  csLine(cw * .44, chh * .34, cw * .56, chh * .34, RED, a, 3);
  text('"LOVE YOUR ENEMIES"', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('RESISTANCE WITH LOVE AS LOGIC', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE COMMANDMENT OF LOVE', fs(3), fs(4.5), { size: 3, a });
}
function sBoycott(P) {
  const a = win(P, at('boycott', 0), at('boycott', .25), at('partners', 0), at('partners', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const stop = ramp(P, at('boycott', .25), at('boycott', .8));
  csBox(cw * .18, chh * .44, cw * .2, chh * .22, '#e07b2e', a);
  csBox(cw * .62, chh * .44, cw * .2, chh * .22, '#e07b2e', a);
  csLine(cw * .38, chh * .55, cw * .62, chh * .55, STONE, a, 3);
  ring(cw * .5, chh * .55, fs(2.6), RED, 4, a * stop);
  csLine(cw * .5 - fs(1.8), chh * .55 - fs(1.8), cw * .5 + fs(1.8), chh * .55 + fs(1.8), RED, a * stop, 4);
  csFigure(cw * .5, chh * .88, fs(2), TERRA, a);
  text('DIVESTMENT AND BOYCOTT', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NOT REVENGE — LIBERATION', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('PEACEFUL RESISTANCE', fs(3), fs(4.5), { size: 3, a });
}
function sPartners(P) {
  const a = win(P, at('partners', 0), at('partners', .25), at('churches', 0), at('churches', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const join = ramp(P, at('partners', .25), at('partners', .85));
  csHill(cw * .28, chh * .84, cw * .55, chh * .13, STONE, a * .6);
  csHill(cw * .72, chh * .84, cw * .55, chh * .13, STONE, a * .6);
  csLine(cw * .28, chh * .7, cw * (.28 + .44 * join), chh * .7, '#e8b34b', a, 4);
  dot(cw * .5, chh * (.7 - .1 * join), fs(2.4), '#e8b34b', a);
  csFigure(cw * .24, chh * .9, fs(1.9), TERRA, a); csFigure(cw * .76, chh * .9, fs(1.9), OLIVE, a);
  text('ONE FUTURE FOR BOTH PEOPLES', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('PARTNERS IN PEACE', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('NOT THE CYCLE OF VIOLENCE', fs(3), fs(4.5), { size: 3, a });
}
function sChurches(P) {
  const a = win(P, at('churches', 0), at('churches', .25), at('launched', 0), at('launched', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const send = ramp(P, at('churches', .2), at('churches', .85));
  csChurch(cw * .42, chh * .48, cw * .16, chh * .24, PALE, a);
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI / 2 + .4;
    csLine(cw * .5, chh * .5, cw * .5 + Math.cos(ang) * cw * .3 * send, chh * .5 + Math.sin(ang) * chh * .26 * send, SKYBLUE, a, 2.5);
    dot(cw * .5 + Math.cos(ang) * cw * .3 * send, chh * .5 + Math.sin(ang) * chh * .26 * send, fs(1.2), SKYBLUE, a * send);
  }
  text('TO THE CHURCHES OF THE WORLD', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('NO DOUBLE STANDARDS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('JOIN OUR STRUGGLE', fs(3), fs(4.5), { size: 3, a });
}
function sLaunched(P) {
  const a = ramp(P, at('launched', 0), at('launched', .3)); if (a <= 0) return;
  const rise = ramp(P, at('launched', .2), at('launched', .9));
  csBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.74 - .38 * rise), fs(4.2), '#e8b34b', a);
  csChurch(cw * .42, chh * .66, cw * .16, chh * .2, PALE, a);
  csHill(cw * .24, chh * .92, cw * .6, chh * .1, STONE, a * .55);
  csHill(cw * .78, chh * .92, cw * .55, chh * .09, STONE, a * .4);
  csFigure(cw * .34, chh * .9, fs(1.7), TERRA, a); csFigure(cw * .66, chh * .9, fs(1.7), OLIVE, a);
  text('LAUNCHED · 11 DECEMBER 2009', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('THIS MUST NOT CONTINUE', cw / 2, chh * .97, { size: 2.7, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sKairos(P); sWall(P); sCheckpoints(P); sJerusalem(P); sSin(P); sHope(P);
  sLove(P); sBoycott(P); sPartners(P); sChurches(P); sLaunched(P);
  paperTop(.6);
});
