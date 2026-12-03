/* story.js — The Punishment of Gaza, "10. Puppet Leader": one scene per step, drawn from P alone. */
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

function sHome(P) {
  const a = win(P, at('home', 0), at('home', .25), at('visits', 0), at('visits', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgHouse(cw * .14, chh * .5, cw * .22, chh * .26, PALE, a);
  const close = ramp(P, at('home', .2), at('home', .8));
  pgBox(cw * .52, chh * .62, cw * .2, chh * .16, '#8a6f4d', a);
  pgBox(cw * .52, chh * .62 - chh * .05 * (1 - close), cw * .2, chh * .05, '#6f5638', a);
  ring(cw * .62, chh * .6, fs(1.4), STONE, 2.5, a);
  pgFigure(cw * .83, chh * .84, fs(2.4), TERRA, a);
  text('RAMALLAH · SEPTEMBER 2007', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('STAY HOME — DO NOT FLY TO WASHINGTON', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('PUPPET LEADER', fs(3), fs(4.5), { size: 3, a });
}
function sVisits(P) {
  const a = win(P, at('visits', 0), at('visits', .25), at('refusal', 0), at('refusal', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  dot(cw * .84, chh * .2, fs(3.2), '#e8b34b', a);
  pgFigure(cw * .34, chh * .78, fs(2.6), TERRA, a); pgFigure(cw * .46, chh * .78, fs(2.6), OLIVE, a);
  pgLine(cw * .38, chh * .64, cw * .43, chh * .66, '#3a3a32', a, 3);
  const dark = ramp(P, at('visits', .3), at('visits', .9));
  pgBox(cw * .62, chh * .5, cw * .3, chh * .34, DEEP, a * dark * .85);
  for (let i = 0; i < 4; i++) pgBox(cw * (.66 + i * .06), chh * .58, fs(2.2), fs(2.2), '#e8b34b', a * (1 - dark) * .9);
  text('JERUSALEM · JOLLY VISITS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('1.5 MILLION CONDEMNED TO DARKNESS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('CHEEK-KISSES AND A BLOCKADE', fs(3), fs(4.5), { size: 3, a });
}
function sRefusal(P) {
  const a = win(P, at('refusal', 0), at('refusal', .25), at('strings', 0), at('strings', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgBox(cw * .2, chh * .56, cw * .6, chh * .08, '#8a6f4d', a);
  pgFigure(cw * .3, chh * .84, fs(2.2), OLIVE, a); pgFigure(cw * .7, chh * .84, fs(2.2), TERRA, a);
  const empty = ramp(P, at('refusal', .25), at('refusal', .7));
  ring(cw * .5, chh * .42, fs(2.6), STONE, 2.5, a * empty);
  text('?', cw * .5, chh * .47, { size: 4, align: 'center', fill: RED, a: a * empty });
  text('THE SUMMIT TABLE', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NO MEETING UNTIL THE BLOCKADE LIFTS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE DEMAND', fs(3), fs(4.5), { size: 3, a });
}
function sStrings(P) {
  const a = win(P, at('strings', 0), at('strings', .25), at('leverage', 0), at('leverage', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  const pull = ramp(P, at('strings', .2), at('strings', .85));
  const fx = cw * .5, fy = chh * .78;
  pgFigure(fx, fy, fs(3), TERRA, a);
  pgLine(fx - fs(1), fy - fs(3.4), cw * .2, chh * .14, '#3a3a32', a, 2);
  pgLine(fx + fs(1), fy - fs(3.4), cw * .8, chh * .14, '#3a3a32', a, 2);
  pgLine(fx, fy - fs(4.2), cw * .5, chh * .1, '#3a3a32', a, 2);
  pgBox(cw * .12, chh * .08, cw * .16, chh * .1, STONE, a * pull);
  pgBox(cw * .72, chh * .08, cw * .16, chh * .1, STONE, a * pull);
  text('JERUSALEM', cw * .2, chh * .26, { size: 2.5, align: 'center', fill: '#3a3a32', a: a * pull });
  text('WASHINGTON', cw * .8, chh * .26, { size: 2.5, align: 'center', fill: '#3a3a32', a: a * pull });
  text('A MARIONETTE, NOT A LEADER', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('WHO PULLS THE STRINGS?', fs(3), fs(4.5), { size: 3, a });
}
function sLeverage(P) {
  const a = win(P, at('leverage', 0), at('leverage', .25), at('survivor', 0), at('survivor', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const flash = ramp(P, at('leverage', .2), at('leverage', .5)) * (1 - ramp(P, at('leverage', .6), at('leverage', .9)));
  dot(cw * .5, chh * .42, fs(6), '#ffffff', a * flash * .8);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 3; ctx.strokeRect(cw * .34, chh * .26, cw * .32, chh * .34); ctx.globalAlpha = 1;
  pgFigure(cw * .44, chh * .56, fs(1.8), TERRA, a * .35); pgFigure(cw * .56, chh * .56, fs(1.8), OLIVE, a * .35);
  pgBox(cw * .38, chh * .7, cw * .24, chh * .1, RED, a);
  text('BOYCOTT', cw * .5, chh * .775, { size: 2.6, align: 'center', fill: PALE, a });
  text('THE PHOTO-OP THEY BADLY WANT', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('POWER RESTS WITH THE POWERLESS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE LEVERAGE', fs(3), fs(4.5), { size: 3, a });
}
function sSurvivor(P) {
  const a = win(P, at('survivor', 0), at('survivor', .25), at('half', 0), at('half', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgBox(cw * .1, chh * .72, cw * .8, fs(1), '#8a6f4d', a);
  for (let i = 0; i < 6; i++) pgBox(cw * (.14 + i * .13), chh * .72, fs(.8), chh * .14, '#8a6f4d', a);
  const cx = cw * .34, cy = chh * .66;
  dot(cx, cy, fs(1.8), TERRA, a); dot(cx + fs(1.8), cy - fs(1.6), fs(.9), TERRA, a); dot(cx + fs(2), cy - fs(2.6), fs(.5), RED, a);
  ctx.globalAlpha = a; ctx.fillStyle = OLIVE; ctx.beginPath();
  ctx.moveTo(cx - fs(1.6), cy); ctx.lineTo(cx - fs(3.4), cy - fs(2.2)); ctx.lineTo(cx - fs(1.2), cy + fs(.6)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  pgBox(cw * .62, chh * .44, cw * .26, chh * .3, DEEP, a * .8);
  for (let i = 0; i < 5; i++) pgLine(cw * (.65 + i * .05), chh * .44, cw * (.65 + i * .05), chh * .74, STONE, a, 2);
  text('THE POLITICAL SURVIVOR', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('GAZA: "HOSTILE TERRITORY" FOR BOTH', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A CYNICAL ROOSTER', fs(3), fs(4.5), { size: 3, a });
}
function sHalf(P) {
  const a = win(P, at('half', 0), at('half', .25), at('hawks', 0), at('hawks', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const cx = cw * .5, cy = chh * .52, r = fs(9);
  ctx.globalAlpha = a; ctx.fillStyle = OLIVE; ctx.beginPath();
  ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  const miss = ramp(P, at('half', .25), at('half', .8));
  ctx.globalAlpha = a * miss; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5; ctx.setLineDash([6, 5]); ctx.beginPath();
  ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('HALF A PEOPLE', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('HALF AN AGREEMENT', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('HALF AND HALF', fs(3), fs(4.5), { size: 3, a });
}
function sHawks(P) {
  const a = win(P, at('hawks', 0), at('hawks', .25), at('paper', 0), at('paper', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  pgBox(cw * .24, chh * .58, cw * .52, chh * .07, '#8a6f4d', a);
  const sit = ramp(P, at('hawks', .2), at('hawks', .8));
  pgFigure(cw * (.16 + .1 * sit), chh * .84, fs(2.4), TERRA, a);
  pgFigure(cw * (.84 - .1 * sit), chh * .84, fs(2.4), OLIVE, a);
  pgFigure(cw * .5, chh * .84, fs(2), STONE, a * sit);
  text('PEACE IS FORGED BETWEEN ENEMIES', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('WITHOUT HAMAS OR SYRIA: A JOKE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('ALL THE HAWKS', fs(3), fs(4.5), { size: 3, a });
}
function sPaper(P) {
  const a = win(P, at('paper', 0), at('paper', .25), at('farce', 0), at('farce', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const fall = ramp(P, at('paper', .3), at('paper', .9));
  const px = cw * (.34 + .18 * fall), py = chh * (.3 + .3 * fall);
  ctx.save(); ctx.translate(px, py); ctx.rotate(fall * .5);
  pgBox(-cw * .09, -chh * .11, cw * .18, chh * .22, '#ffffff', a);
  ctx.restore();
  pgBox(cw * .56, chh * .66, cw * .2, chh * .2, STONE, a);
  pgBox(cw * .54, chh * .62, cw * .24, chh * .04, '#7a7264', a);
  text('HISTORY', cw * .66, chh * .78, { size: 2.6, align: 'center', fill: PALE, a });
  text('ANOTHER POSITION PAPER', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NOT WORTH THE PAPER IT IS ON', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE GARBAGE BIN OF HISTORY', fs(3), fs(4.5), { size: 3, a });
}
function sFarce(P) {
  const a = ramp(P, at('farce', 0), at('farce', .3)); if (a <= 0) return;
  pgBg('#2a1f1a', DEEP);
  const masks = [cw * .3, cw * .5, cw * .7];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('farce', .15 + i * .12), at('farce', .35 + i * .12)); if (t <= 0) continue;
    pgLine(masks[i], chh * .86, masks[i], chh * .52, STONE, a * t, 3);
    ctx.globalAlpha = a * t; ctx.fillStyle = PALE; ctx.beginPath();
    ctx.ellipse(masks[i], chh * .42, fs(2.6), fs(3.4), 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
    dot(masks[i] - fs(.9), chh * .4, fs(.4), DEEP, a * t); dot(masks[i] + fs(.9), chh * .4, fs(.4), DEEP, a * t);
  }
  pgBox(0, chh * .86, cw, chh * .14, '#0d0908', a);
  text('THE MASKED BALL', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('DO NOT PARTICIPATE IN THIS FARCE', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE FARCE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sHome(P); sVisits(P); sRefusal(P); sStrings(P); sLeverage(P); sSurvivor(P);
  sHalf(P); sHawks(P); sPaper(P); sFarce(P);
  paperTop(.6);
});
