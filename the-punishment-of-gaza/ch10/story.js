/* story.js — The Punishment of Gaza, "9. The Children of 5767": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function pgBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function pgBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function pgHouse(x, y, w, h, col, a) {
  pgBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgCandle(x, y, s, a, t) {
  pgBox(x - s * .18, y, s * .36, s * 1.1, PALE, a);
  const fl = .7 + .3 * t;
  dot(x, y - s * .3, s * .22 * fl, '#e8b34b', a);
  dot(x, y - s * .3, s * .5 * fl, '#e8b34b', a * .25);
}
function pgCar(x, y, s, col, a) {
  pgBox(x, y, s * 4, s * 1.4, col, a);
  pgBox(x + s * .8, y - s * 1.1, s * 2.2, s * 1.2, col, a);
  dot(x + s * .8, y + s * 1.5, s * .55, DEEP, a);
  dot(x + s * 3.2, y + s * 1.5, s * .55, DEEP, a);
}

function sYear(P) {
  const a = win(P, at('year', 0), at('year', .25), at('rover', 0), at('rover', .25)); if (a <= 0) return;
  pgBg('#33241c', DEEP);
  const count = ramp(P, at('year', .2), at('year', .9));
  const r = rng(51);
  for (let i = 0; i < 24; i++) {
    const t = clamp(count * 1.6 - i * .045, 0, 1); if (t <= 0) continue;
    const x = cw * (.08 + r() * .84), y = chh * (.58 + r() * .28);
    dot(x, y, fs(.9), i < 5 ? '#e8b34b' : STONE, a * t);
  }
  text('5767 · A "QUIET" YEAR', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('457 PALESTINIANS · 10 ISRAELIS · 92 CHILDREN', cw / 2, chh * .34, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  text('ONE-FIFTH OF THE DEAD WERE CHILDREN', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: PALE, a });
  chip('SEPTEMBER 27, 2009', fs(3), fs(4.5), { size: 3, a });
}
function sRover(P) {
  const a = win(P, at('rover', 0), at('rover', .25), at('mahmoud', 0), at('mahmoud', .25)); if (a <= 0) return;
  pgBg('#3a2f28', DEEP);
  pgBox(0, chh * .8, cw, chh * .2, '#2c211a', a);
  const drive = ramp(P, at('rover', .2), at('rover', .9));
  pgCar(cw * (.08 + .5 * drive), chh * .68, fs(3.4), '#5a5348', a);
  for (let i = 0; i < 6; i++) pgBox(cw * (.06 + i * .16), chh * .84, cw * .08, fs(.8), PALE, a * .5);
  text('8,000 KILOMETERS IN THE ROVER', cw / 2, chh * .22, { size: 2.9, align: 'center', fill: PALE, a });
  text('THE FORTIETH YEAR OF THE OCCUPATION', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('DOCUMENTING', fs(3), fs(4.5), { size: 3, a });
}
function sMahmoud(P) {
  const a = win(P, at('mahmoud', 0), at('mahmoud', .25), at('dam', 0), at('dam', .25)); if (a <= 0) return;
  pgBg('#26221e', DEEP);
  const bx = cw * .26, by = chh * .42, bw = cw * .48, bh = chh * .3;
  pgBox(bx, by, bw, bh, '#3a352e', a);
  pgBox(bx + bw * .06, by + bh * .14, bw * .4, bh * .3, PALE, a * .85);
  pgLine(bx + bw * .06, by + bh * .29, bx + bw * .46, by + bh * .29, TERRA, a, 3);
  const found = ramp(P, at('mahmoud', .45), at('mahmoud', .9));
  pgBox(bx + bw * .54, by + bh * .14, bw * .4, bh * .3, PALE, a * found * .85);
  pgFigure(cw * .5, chh * .88, fs(2.4), STONE, a);
  text('BURIED TWICE', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: PALE, a });
  text('IDENTIFIED BY HIS BELT AND SOCKS · AGE 14', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('MAHMOUD AL-ZAKH', fs(3), fs(4.5), { size: 3, a });
}
function sDam(P) {
  const a = win(P, at('dam', 0), at('dam', .25), at('maria', 0), at('maria', .25)); if (a <= 0) return;
  pgBg('#241c16', DEEP);
  pgBox(cw * .24, chh * .62, cw * .52, fs(2), '#8a6f4d', a);
  pgBox(cw * .24, chh * .62 + fs(2), fs(2), chh * .14, '#8a6f4d', a);
  pgBox(cw * .72, chh * .62 + fs(2), fs(2), chh * .14, '#8a6f4d', a);
  dot(cw * .38, chh * .6, fs(1.6), PALE, a);
  dot(cw * .5, chh * .61, fs(1.2), PALE, a * .9);
  const crash = ramp(P, at('dam', .35), at('dam', .8));
  ctx.globalAlpha = a; ctx.fillStyle = STONE; ctx.save();
  ctx.translate(cw * .56, chh * .42); ctx.rotate(.5 * crash);
  ctx.fillRect(-fs(1), -chh * .18, fs(2), chh * .36); ctx.restore(); ctx.globalAlpha = 1;
  pgCandle(cw * .84, chh * .66, fs(2), a, crash);
  text('KILLED IN HER SLEEP, IN HER MOTHER\'S ARMS', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  text('DAM HAMAD · AGE 14 · RAFAH', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE BRAZIL NEIGHBORHOOD', fs(3), fs(4.5), { size: 3, a });
}
function sMaria(P) {
  const a = win(P, at('maria', 0), at('maria', .25), at('beithanoun', 0), at('beithanoun', .25)); if (a <= 0) return;
  pgBg('#2c2620', DEEP);
  const wx = cw * .42, wy = chh * .62;
  ring(wx, wy + fs(3), fs(4), SKYBLUE, 3, a);
  ring(wx + fs(4.4), wy + fs(4.4), fs(1.6), SKYBLUE, 2.5, a);
  pgBox(wx - fs(1), wy - fs(4), fs(2), fs(6), PALE, a);
  dot(wx, wy - fs(5.4), fs(1.4), PALE, a);
  pgLine(wx, wy - fs(4.6), wx + fs(3.4), wy - fs(3.4), STONE, a, 2);
  const parrot = ramp(P, at('maria', .35), at('maria', .85));
  dot(wx + fs(4.2), wy - fs(3.2), fs(1.2), OLIVE, a * parrot);
  dot(wx + fs(4.6), wy - fs(4.2), fs(.7), OLIVE, a * parrot);
  pgLine(wx + fs(5), wy - fs(4), wx + fs(5.8), wy - fs(3.6), '#e8b34b', a * parrot, 2);
  text('MARIA AMAN · ALYN HOSPITAL', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('FEEDS A PARROT WITH HER MOUTH', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('ON A RESPIRATOR, DAY AND NIGHT', fs(3), fs(4.5), { size: 3, a });
}
function sBeitHanoun(P) {
  const a = win(P, at('beithanoun', 0), at('beithanoun', .25), at('minibus', 0), at('minibus', .25)); if (a <= 0) return;
  pgBg('#33241c', DEEP);
  pgHouse(cw * .12, chh * .6, cw * .2, chh * .2, PALE, a * .8);
  pgHouse(cw * .4, chh * .62, cw * .18, chh * .18, STONE, a * .8);
  pgHouse(cw * .66, chh * .6, cw * .2, chh * .2, PALE, a * .8);
  const shells = ramp(P, at('beithanoun', .25), at('beithanoun', .9));
  for (let i = 0; i < 11; i++) {
    const t = clamp(shells * 1.5 - i * .09, 0, 1); if (t <= 0) continue;
    const x = cw * (.1 + (i % 6) * .15), y = chh * (.3 + t * .34);
    pgLine(x, y - fs(3), x, y, '#e8b34b', a * t, 2.5);
    dot(x, y, fs(.8), '#e07b2e', a * t);
  }
  pgFigure(cw * .5, chh * .88, fs(1.8), DEEP, a);
  text('ELEVEN SHELLS · TWENTY-TWO KILLED', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('ISLAM, 14, MOURNS EIGHT RELATIVES', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('BEIT HANOUN', fs(3), fs(4.5), { size: 3, a });
}
function sMinibus(P) {
  const a = win(P, at('minibus', 0), at('minibus', .25), at('ayman', 0), at('ayman', .25)); if (a <= 0) return;
  pgBg('#2e2a22', DEEP);
  const bx = cw * .2, by = chh * .5, bw = cw * .5, bh = chh * .26;
  pgBox(bx, by, bw, bh, '#7a7264', a);
  for (let i = 0; i < 6; i++) pgBox(bx + fs(2) + i * fs(6), by + fs(2.5), fs(4), fs(4.5), SKYBLUE, a * .8);
  dot(bx + bw * .2, by + bh, fs(2), DEEP, a); dot(bx + bw * .8, by + bh, fs(2), DEEP, a);
  const hit = ramp(P, at('minibus', .35), at('minibus', .8));
  dot(bx + bw * .55, by + bh * .4, fs(1 + 3 * hit), '#e07b2e', a * hit);
  const draw = ramp(P, at('minibus', .55), at('minibus', .95));
  pgBox(cw * .76, chh * .42, cw * .16, chh * .3, '#ffffff', a * draw);
  for (let i = 0; i < 4; i++) pgLine(cw * .78 + i * fs(2.2), chh * .62, cw * .78 + i * fs(2.2) + fs(1.6), chh * .62, RED, a * draw, 2.5);
  text('THE KINDERGARTEN MINIBUS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('THE CHILDREN DREW WHAT THEY SAW', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('BEIT LAHIA', fs(3), fs(4.5), { size: 3, a });
}
function sAyman(P) {
  const a = win(P, at('ayman', 0), at('ayman', .25), at('jamil', 0), at('jamil', .25)); if (a <= 0) return;
  pgBg('#3a2f28', DEEP);
  pgBox(cw * .3, chh * .62, cw * .4, fs(1.6), '#8a6f4d', a);
  pgBox(cw * .34, chh * .62 + fs(1.6), fs(1.6), chh * .12, '#8a6f4d', a);
  pgBox(cw * .64, chh * .62 + fs(1.6), fs(1.6), chh * .12, '#8a6f4d', a);
  pgFigure(cw * .42, chh * .62, fs(1.5), PALE, a);
  pgFigure(cw * .52, chh * .62, fs(1.5), PALE, a);
  pgFigure(cw * .62, chh * .62, fs(1.5), PALE, a);
  const shot = ramp(P, at('ayman', .4), at('ayman', .85));
  pgLine(cw * .9, chh * .5, cw * (.9 - .38 * shot), chh * (.5 + .08 * shot), '#e8b34b', a * shot, 2.5);
  pgBox(cw * .82, chh * .44, cw * .14, chh * .1, '#4a5058', a);
  pgLine(cw * .82, chh * .48, cw * .72, chh * .5, '#4a5058', a, 3);
  text('ON A BENCH BY HIS SCHOOL', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('AYMAN AL-MAHDI · AGE 10 · JABALYA', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('A TANK BULLET', fs(3), fs(4.5), { size: 3, a });
}
function sJamil(P) {
  const a = win(P, at('jamil', 0), at('jamil', .25), at('taha', 0), at('taha', .25)); if (a <= 0) return;
  pgBg('#3d3424', '#221a10');
  const hx = cw * .3, hy = chh * .66;
  ctx.globalAlpha = a; ctx.fillStyle = '#6e4f36'; ctx.beginPath();
  ctx.ellipse(hx, hy, fs(4.4), fs(2.2), 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgLine(hx + fs(3.6), hy - fs(1), hx + fs(5.2), hy - fs(3.4), '#6e4f36', a, 5);
  dot(hx + fs(5.6), hy - fs(3.8), fs(1.2), '#6e4f36', a);
  pgLine(hx - fs(3), hy + fs(1.6), hx - fs(3), hy + fs(5), '#6e4f36', a, 3);
  pgLine(hx + fs(3), hy + fs(1.6), hx + fs(3), hy + fs(5), '#6e4f36', a, 3);
  pgFigure(cw * .62, chh * .84, fs(1.6), PALE, a);
  const throwT = ramp(P, at('jamil', .3), at('jamil', .8));
  dot(cw * (.62 + .16 * throwT), chh * (.66 - .12 * throwT * (1 - throwT) * 2), fs(.7), STONE, a);
  pgBox(cw * .82, chh * .6, cw * .13, chh * .14, '#4a5058', a);
  text('HE TENDED HORSES IN ASKAR CAMP', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('JAMIL JABAJI · AGE 14 · SHOT IN THE HEAD', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('ROCKS AGAINST ARMOR', fs(3), fs(4.5), { size: 3, a });
}
function sTaha(P) {
  const a = win(P, at('taha', 0), at('taha', .25), at('abir', 0), at('abir', .25)); if (a <= 0) return;
  pgBg('#2e2a22', DEEP);
  for (let i = 0; i < 10; i++) pgLine(cw * (.1 + i * .085), chh * .34, cw * (.1 + i * .085), chh * .66, STONE, a * .8, 2);
  pgLine(cw * .08, chh * .42, cw * .92, chh * .42, STONE, a * .8, 2);
  pgLine(cw * .08, chh * .58, cw * .92, chh * .58, STONE, a * .8, 2);
  dot(cw * .3, chh * .8, fs(1.8), PALE, a);
  pgLine(cw * .3, chh * .8, cw * .3, chh * .8, DEEP, a, 2);
  const fall = ramp(P, at('taha', .4), at('taha', .9));
  pgFigure(cw * (.52 - .06 * fall), chh * (.82 + .05 * fall), fs(1.7), PALE, a * (1 - fall * .4));
  pgBox(cw * .38, chh * .84, cw * .3, fs(1.2), '#4a4034', a);
  text('HE WENT AFTER THE BALL', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('TAHA AL-JAWI · AGE 16 · BLED TO DEATH IN A DITCH', cw / 2, chh * .94, { size: 2.4, align: 'center', fill: '#e8b34b', a });
  chip('ATAROT FENCE', fs(3), fs(4.5), { size: 3, a });
}
function sAbir(P) {
  const a = win(P, at('abir', 0), at('abir', .25), at('shields', 0), at('shields', .25)); if (a <= 0) return;
  pgBg('#3a2f28', DEEP);
  pgHouse(cw * .68, chh * .52, cw * .2, chh * .24, PALE, a);
  pgBox(cw * .72, chh * .62, cw * .12, fs(1.4), TERRA, a);
  const walk = ramp(P, at('abir', .2), at('abir', .7));
  pgFigure(cw * (.2 + .3 * walk), chh * .82, fs(1.4), '#e8b34b', a);
  const shot = ramp(P, at('abir', .65), at('abir', .9));
  pgBox(cw * .06, chh * .6, cw * .13, chh * .13, '#4a5058', a);
  pgLine(cw * .19, chh * .64, cw * (.19 + .3 * shot), chh * (.64 + .1 * shot), '#e8b34b', a * shot, 2);
  text('ON HER WAY TO BUY CANDY', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('ABIR ARAMIN · AGE 11 · THE CASE WAS CLOSED', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('"I DON\'T WANT TO TAKE REVENGE"', fs(3), fs(4.5), { size: 3, a });
}
function sShields(P) {
  const a = win(P, at('shields', 0), at('shields', .25), at('notebooks', 0), at('notebooks', .25)); if (a <= 0) return;
  pgBg('#26221e', DEEP);
  pgFigure(cw * .34, chh * .82, fs(2.4), '#4a5058', a);
  pgFigure(cw * .46, chh * .84, fs(1.6), PALE, a);
  pgLine(cw * .38, chh * .68, cw * .44, chh * .72, '#4a5058', a, 3);
  pgBox(cw * .62, chh * .4, cw * .2, chh * .42, '#3a352e', a);
  pgLine(cw * .62, chh * .4, cw * .82, chh * .82, RED, a, 3.5);
  pgLine(cw * .82, chh * .4, cw * .62, chh * .82, RED, a, 3.5);
  dot(cw * .72, chh * .62, fs(1), PALE, a);
  text('CHILDREN AS HUMAN SHIELDS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('BABY KHALED DIED AT THE CHECKPOINT', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE "NEIGHBOR PROCEDURE"', fs(3), fs(4.5), { size: 3, a });
}
function sNotebooks(P) {
  const a = win(P, at('notebooks', 0), at('notebooks', .25), at('daoud', 0), at('daoud', .25)); if (a <= 0) return;
  pgBg('#2c2620', DEEP);
  const run = ramp(P, at('notebooks', .2), at('notebooks', .7));
  pgFigure(cw * (.16 + .2 * run), chh * .8, fs(1.7), PALE, a);
  pgFigure(cw * .1, chh * .8, fs(2.2), '#4a5058', a);
  const nx = cw * .58, ny = chh * .44, nw = cw * .26, nh = chh * .3;
  pgBox(nx, ny, nw, nh, '#ffffff', a);
  for (let i = 0; i < 5; i++) pgBox(nx + fs(1.5), ny + fs(2) + i * fs(2.6), nw - fs(3), fs(.8), STONE, a * .6);
  const stain = ramp(P, at('notebooks', .45), at('notebooks', .9));
  dot(nx + nw * .5, ny + nh * .45, fs(2.4 * stain), RED, a * stain * .8);
  text('STUDYING FOR A BIG TEST', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('BUSHRA BARGIS · HER NOTEBOOKS BLOODSTAINED', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('AHMED, 15 · BUSHRA', fs(3), fs(4.5), { size: 3, a });
}
function sDaoud(P) {
  const a = ramp(P, at('daoud', 0), at('daoud', .3)); if (a <= 0) return;
  pgBg('#241c16', DEEP);
  const glow = ramp(P, at('daoud', .25), at('daoud', .85));
  dot(cw * .5, chh * .52, fs(3 + 2 * glow), '#e8b34b', a * (.5 + .5 * glow));
  dot(cw * .5, chh * .52, fs(7 * glow), '#e8b34b', a * glow * .22);
  pgCandle(cw * .32, chh * .7, fs(2.2), a, glow);
  pgCandle(cw * .68, chh * .7, fs(2.2), a, glow);
  text('THE UNBORN BABY DAOUD', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('THE YOUNGEST OF ALL · "HAPPY NEW YEAR"', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('5767', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sYear(P); sRover(P); sMahmoud(P); sDam(P); sMaria(P); sBeitHanoun(P);
  sMinibus(P); sAyman(P); sJamil(P); sTaha(P); sAbir(P); sShields(P);
  sNotebooks(P); sDaoud(P);
  paperTop(.6);
});
