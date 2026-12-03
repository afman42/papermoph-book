/* story.js — The Punishment of Gaza, ch40 "The Most Moral Army in the World": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function pgBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function pgFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function pgBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function pgHouse(x, y, w, h, col, a) {
  pgBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function pgHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgTank(x, y, w, h, a) {
  pgBox(x, y, w, h, '#4a5058', a);
  pgBox(x + w * .3, y - h * .4, w * .35, h * .4, '#4a5058', a);
  dot(x + w * .15, y + h, fs(1.4), DEEP, a); dot(x + w * .85, y + h, fs(1.4), DEEP, a);
}
function pgPaper(x, y, w, h, a) {
  pgBox(x, y, w, h, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
}

function sShock(P) {
  const a = win(P, at('shock', 0), at('shock', .25), at('testimonies', 0), at('testimonies', .25)); if (a <= 0) return;
  pgBg('#3a2a22', DEEP);
  const px = cw * .22, py = chh * .3, pw = cw * .56, ph = chh * .4;
  pgPaper(px, py, pw, ph, a);
  text('Haaretz', cw * .5, py + fs(5), { size: 4, align: 'center', fill: '#3a3a32', a });
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('shock', .2 + i * .1), at('shock', .36 + i * .1)); if (t <= 0) continue;
    pgBox(px + fs(2.5), py + fs(8) + i * fs(3), pw * .72 * t, fs(1.1), STONE, a * t);
  }
  text('WHAT SHOCK, WHAT CONSTERNATION', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: PALE, a });
  text('"THE MOST MORAL ARMY IN THE WORLD"', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE REVELATIONS', fs(3), fs(4.5), { size: 3, a });
}
function sTestimonies(P) {
  const a = win(P, at('testimonies', 0), at('testimonies', .25), at('known', 0), at('known', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  pgHouse(cw * .16, chh * .5, cw * .2, chh * .22, '#4a5058', a);
  pgFigure(cw * .5, chh * .82, fs(2.4), PALE, a);
  pgFigure(cw * .6, chh * .84, fs(1.5), PALE, a);
  pgFigure(cw * .68, chh * .85, fs(1.2), PALE, a);
  pgFigure(cw * .84, chh * .82, fs(2.4), '#3a4149', a);
  pgLine(cw * .84, chh * .64, cw * .74, chh * .58, DEEP, a, 3);
  text('THE ORANIM TESTIMONIES', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('A WOMAN, TWO CHILDREN, AN ELDER', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('IN COLD BLOOD', fs(3), fs(4.5), { size: 3, a });
}
function sKnown(P) {
  const a = win(P, at('known', 0), at('known', .25), at('nineyears', 0), at('nineyears', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('known', .15 + i * .1), at('known', .32 + i * .1)); if (t <= 0) continue;
    pgPaper(cw * (.14 + i * .18), chh * (.4 + (i % 2) * .08), cw * .14, chh * .26, a * t);
    text('GAZA', cw * (.21 + i * .18), chh * (.5 + (i % 2) * .08), { size: 2.1, align: 'center', fill: TERRA, a: a * t });
  }
  text('NOT A BOLT FROM THE BLUE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('AMIRA HASS WROTE IT ALL', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('LONG KNOWN', fs(3), fs(4.5), { size: 3, a });
}
function sNineyears(P) {
  const a = win(P, at('nineyears', 0), at('nineyears', .25), at('training', 0), at('training', .25)); if (a <= 0) return;
  pgBg('#2a1a14', DEEP);
  const count = ramp(P, at('nineyears', .2), at('nineyears', .9));
  text('5,000', cw * .3, chh * .48, { size: 3 + 4 * count, align: 'center', fill: RED, a });
  text('1,000', cw * .72, chh * .48, { size: 3 + 4 * count, align: 'center', fill: '#e8b34b', a });
  text('KILLED IN NINE YEARS', cw * .3, chh * .66, { size: 2.4, align: 'center', fill: PALE, a });
  text('CHILDREN AND TEENAGERS', cw * .72, chh * .66, { size: 2.4, align: 'center', fill: PALE, a });
  text('HALF OF THEM INNOCENT CIVILIANS', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: PALE, a });
  text('ROUTINE, NOT EXCEPTION', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE LEDGER', fs(3), fs(4.5), { size: 3, a });
}
function sTraining(P) {
  const a = win(P, at('training', 0), at('training', .25), at('nice', 0), at('nice', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgTank(cw * .12, chh * .52, cw * .3, chh * .13, a);
  const crush = ramp(P, at('training', .3), at('training', .85));
  pgBox(cw * .46, chh * (.62 - .02 * crush), cw * .14, chh * (.09 - .05 * crush), TERRA, a);
  pgHouse(cw * .7, chh * .48, cw * .18, chh * .2, PALE, a);
  pgLine(cw * .78, chh * .28, cw * .79, chh * .44, RED, a * crush, 3);
  dot(cw * .79, chh * .47, fs(1.4 * crush + .1), '#e8b34b', a * crush);
  text('NO ENEMY TANK IN 36 YEARS', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('CRUSH CARS · BOMB NEIGHBORHOODS', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE TRAINING', fs(3), fs(4.5), { size: 3, a });
}
function sNice(P) {
  const a = win(P, at('nice', 0), at('nice', .25), at('moralyouths', 0), at('moralyouths', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  pgBox(0, chh * .68, cw, chh * .04, '#4a5058', a);
  pgFigure(cw * .62, chh * .66, fs(2), PALE, a);
  const aim = ramp(P, at('nice', .3), at('nice', .8));
  ring(cw * .62, chh * .5, fs(3.4 * aim + .1), RED, 3, a * aim);
  pgLine(cw * .62 - fs(4), chh * .5, cw * .62 + fs(4), chh * .5, RED, a * aim, 2);
  pgLine(cw * .62, chh * .5 - fs(4), cw * .62, chh * .5 + fs(4), RED, a * aim, 2);
  text('"SO NICE, AS IT WERE, ABOUT GAZA"', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: PALE, a });
  text('"YOU CAN JUST SHOOT HIM"', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('FORTY YEARS OF IT', fs(3), fs(4.5), { size: 3, a });
}
function sMoralyouths(P) {
  const a = win(P, at('moralyouths', 0), at('moralyouths', .25), at('values', 0), at('values', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  pgFigure(cw * .34, chh * .82, fs(2.4), OLIVE, a);
  pgFigure(cw * .46, chh * .84, fs(2), STONE, a);
  pgLine(cw * .38, chh * .66, cw * .44, chh * .68, OLIVE, a, 3);
  const change = ramp(P, at('moralyouths', .4), at('moralyouths', .85));
  pgFigure(cw * .72, chh * .82, fs(2.4), '#3a4149', a * change);
  pgLine(cw * .72, chh * .64, cw * .82, chh * .56, DEEP, a * change, 3);
  text('MORAL YOUTHS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('IN GAZA, THE PRINCIPLES CHANGE', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE BRAINWASHING', fs(3), fs(4.5), { size: 3, a });
}
function sValues(P) {
  const a = win(P, at('values', 0), at('values', .25), at('teflon', 0), at('teflon', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const levels = ['THE GROUND', 'THE BATTALION', 'THE COMMAND'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('values', .18 + i * .12), at('values', .36 + i * .12)); if (t <= 0) continue;
    const y = chh * (.36 + i * .16);
    text(levels[i], cw * .32, y, { size: 2.6, fill: '#3a3a32', a: a * t });
    pgLine(cw * .56, y - fs(1.2), cw * .64, y - fs(.2), RED, a * t, 3);
    pgLine(cw * .64, y - fs(1.2), cw * .56, y - fs(.2), RED, a * t, 3);
  }
  text('NOT AN ARMY OF VALUES', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE MESSAGE COMES FROM THE TOP', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('ON THE GROUND', fs(3), fs(4.5), { size: 3, a });
}
function sTeflon(P) {
  const a = win(P, at('teflon', 0), at('teflon', .25), at('mindset', 0), at('mindset', .25)); if (a <= 0) return;
  pgBg('#2a1a14', DEEP);
  pgFigure(cw * .5, chh * .76, fs(3), PALE, a);
  const blood = ramp(P, at('teflon', .3), at('teflon', .85));
  dot(cw * .42, chh * .62, fs(1.2 * blood + .1), RED, a * blood);
  dot(cw * .58, chh * .62, fs(1.2 * blood + .1), RED, a * blood);
  pgLine(cw * .44, chh * .6, cw * .38, chh * .7, PALE, a, 3);
  pgLine(cw * .56, chh * .6, cw * .62, chh * .7, PALE, a, 3);
  text('THE TEFLON CHIEF OF STAFF', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('HE CANNOT WASH HIS HANDS', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: RED, a });
  chip('WAR CRIMES', fs(3), fs(4.5), { size: 3, a });
}
function sMindset(P) {
  const a = ramp(P, at('mindset', 0), at('mindset', .3)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .82, chh * .18, fs(2.4), PALE, a * .85);
  pgHill(cw * .3, chh * .88, cw * .7, chh * .14, '#333a43', a);
  pgFigure(cw * .44, chh * .82, fs(1.8), PALE, a);
  pgFigure(cw * .56, chh * .82, fs(1.8), SKYBLUE, a);
  const gather = ramp(P, at('mindset', .3), at('mindset', .95));
  pgTank(cw * (.04 + .2 * gather), chh * .62, cw * .26, chh * .11, a * .8);
  text('HUMAN BEINGS, JUST AS WE ARE', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('PREPARE FOR THE NEXT WAR', cw / 2, chh * .95, { size: 2.8, align: 'center', fill: '#e8b34b', a });
}

scrollStory(P => {
  sShock(P); sTestimonies(P); sKnown(P); sNineyears(P); sTraining(P);
  sNice(P); sMoralyouths(P); sValues(P); sTeflon(P); sMindset(P);
  paperTop(.6);
});
