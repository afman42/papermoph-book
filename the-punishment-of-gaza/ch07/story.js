/* story.js — The Punishment of Gaza, "6. Gaza's Darkness": one scene per step, drawn from P alone. */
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
function pgSkyline(y, col, a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 9; i++) {
    const w = cw * (.07 + r() * .05), h = chh * (.1 + r() * .22);
    pgBox(cw * (.04 + i * .105), y - h, w, h, col, a);
  }
}
function pgCandle(x, y, s, a, t) {
  pgBox(x - s * .18, y, s * .36, s * 1.1, PALE, a);
  const fl = .7 + .3 * t;
  dot(x, y - s * .3, s * .22 * fl, '#e8b34b', a);
  dot(x, y - s * .3, s * .5 * fl, '#e8b34b', a * .25);
}

function sReoccupied(P) {
  const a = win(P, at('reoccupied', 0), at('reoccupied', .25), at('power', 0), at('power', .25)); if (a <= 0) return;
  pgBg('#33241c', DEEP);
  pgSkyline(chh * .82, '#1e150f', a, 3);
  const inv = ramp(P, at('reoccupied', .25), at('reoccupied', .85));
  const tx = cw * (.05 + .5 * inv), ty = chh * .74;
  pgBox(tx, ty, cw * .16, chh * .08, '#4a5058', a);
  pgBox(tx + cw * .05, ty - chh * .05, cw * .08, chh * .05, '#4a5058', a);
  pgLine(tx + cw * .13, ty - chh * .04, tx + cw * .24, ty - chh * .06, '#4a5058', a, 3);
  dot(tx + cw * .04, ty + chh * .09, fs(1.4), DEEP, a); dot(tx + cw * .12, ty + chh * .09, fs(1.4), DEEP, a);
  text('GAZA HAS BEEN REOCCUPIED', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('THE DISENGAGEMENT IS DEAD', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('SEPTEMBER 3, 2006', fs(3), fs(4.5), { size: 3, a });
}
function sPower(P) {
  const a = win(P, at('power', 0), at('power', .25), at('garbage', 0), at('garbage', .25)); if (a <= 0) return;
  pgBg('#241c16', DEEP);
  pgSkyline(chh * .84, '#171008', a, 9);
  const out = ramp(P, at('power', .3), at('power', .8));
  const r = rng(21);
  for (let i = 0; i < 26; i++) {
    const x = cw * (.06 + r() * .88), y = chh * (.55 + r() * .24);
    const lit = clamp(1 - out * 1.4 + (i % 5 === 0 ? .35 : 0), 0, 1);
    if (lit <= 0) continue;
    pgBox(x, y, fs(.9), fs(.9), '#e8b34b', a * lit);
  }
  pgCandle(cw * .5, chh * .66, fs(2.6), a, out);
  text('THE ONLY POWER STATION — BOMBED', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('HALF THE ELECTRICITY GONE FOR A YEAR', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('NO POWER · NO WATER', fs(3), fs(4.5), { size: 3, a });
}
function sGarbage(P) {
  const a = win(P, at('garbage', 0), at('garbage', .25), at('crossings', 0), at('crossings', .25)); if (a <= 0) return;
  pgBg('#3a332a', '#241e16');
  pgBox(0, chh * .8, cw, chh * .2, '#2c261e', a);
  const pile = ramp(P, at('garbage', .2), at('garbage', .9));
  for (let i = 0; i < 6; i++) {
    const t = clamp(pile * 1.5 - i * .1, 0, 1); if (t <= 0) continue;
    const x = cw * (.12 + i * .14);
    ctx.globalAlpha = a * t; ctx.fillStyle = STONE; ctx.beginPath();
    ctx.moveTo(x - cw * .07, chh * .8); ctx.quadraticCurveTo(x, chh * (.8 - .16 * t), x + cw * .07, chh * .8); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    dot(x - fs(1), chh * (.8 - .1 * t), fs(.7), '#6e6350', a * t);
    dot(x + fs(1.2), chh * (.8 - .08 * t), fs(.6), '#6e6350', a * t);
  }
  text('NO SALARIES · CLEANERS ON STRIKE', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('PILES OF GARBAGE STRANGLE THE STRIP', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE EMBARGO', fs(3), fs(4.5), { size: 3, a });
}
function sCrossings(P) {
  const a = win(P, at('crossings', 0), at('crossings', .25), at('hunger', 0), at('hunger', .25)); if (a <= 0) return;
  pgBg('#2e2a22', DEEP);
  pgBox(cw * .44, chh * .3, cw * .12, chh * .52, '#4a4034', a);
  pgLine(cw * .44, chh * .3, cw * .56, chh * .82, RED, a, 4);
  pgLine(cw * .56, chh * .3, cw * .44, chh * .82, RED, a, 4);
  for (let i = 0; i < 10; i++) {
    const t = ramp(P, at('crossings', .15 + i * .05), at('crossings', .3 + i * .05)); if (t <= 0) continue;
    pgFigure(cw * (.08 + i * .035), chh * .8, fs(1.7), PALE, a * t);
    pgFigure(cw * (.62 + i * .035), chh * .8, fs(1.7), STONE, a * t);
  }
  text('RAFAH · EREZ · KARNI — SHUT', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('15,000 WAITED TWO MONTHS · SOME DIED WAITING', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('THE PRISON GATE', fs(3), fs(4.5), { size: 3, a });
}
function sHunger(P) {
  const a = win(P, at('hunger', 0), at('hunger', .25), at('deaths', 0), at('deaths', .25)); if (a <= 0) return;
  pgBg('#1d2a33', DEEP);
  pgBox(0, chh * .72, cw, chh * .28, SKYBLUE, a * .3);
  const bx = cw * .4, by = chh * .66;
  ctx.globalAlpha = a; ctx.fillStyle = '#6e4f36'; ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx + cw * .22, by); ctx.lineTo(bx + cw * .17, by + chh * .08); ctx.lineTo(bx + cw * .04, by + chh * .08); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  pgLine(bx + cw * .11, by, bx + cw * .11, by - chh * .18, '#6e4f36', a, 3);
  pgLine(bx + cw * .11, by - chh * .18, bx + cw * .03, by - chh * .02, PALE, a * .5, 1.5);
  pgLine(bx + cw * .11, by - chh * .18, bx + cw * .19, by - chh * .02, PALE, a * .5, 1.5);
  pgLine(cw * .36, chh * .52, cw * .66, chh * .8, RED, a, 4);
  pgLine(cw * .66, chh * .52, cw * .36, chh * .8, RED, a, 4);
  text('FISHING BANNED', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('NO GOODS · NO SALARIES · NO WORK IN ISRAEL', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('POORER AND HUNGRIER', fs(3), fs(4.5), { size: 3, a });
}
function sDeaths(P) {
  const a = win(P, at('deaths', 0), at('deaths', .25), at('hospital', 0), at('hospital', .25)); if (a <= 0) return;
  pgBg('#2a1c16', DEEP);
  const count = ramp(P, at('deaths', .2), at('deaths', .9));
  const r = rng(31);
  for (let i = 0; i < 28; i++) {
    const t = clamp(count * 1.6 - i * .04, 0, 1); if (t <= 0) continue;
    const x = cw * (.08 + r() * .84), y = chh * (.6 + r() * .26);
    dot(x, y, fs(.8), i < 7 ? '#e8b34b' : STONE, a * t);
  }
  text('224 KILLED IN TWO MONTHS', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: PALE, a });
  text('62 CHILDREN · 25 WOMEN', cw / 2, chh * .36, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  text('A DAY DOESN\'T GO BY WITHOUT DEATHS', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: PALE, a });
  chip('THE TOLL', fs(3), fs(4.5), { size: 3, a });
}
function sHospital(P) {
  const a = win(P, at('hospital', 0), at('hospital', .25), at('families', 0), at('families', .25)); if (a <= 0) return;
  pgBg('#26221e', DEEP);
  const bx = cw * .3, by = chh * .34, bw = cw * .4, bh = chh * .44;
  pgBox(bx, by, bw, bh, '#3a352e', a);
  pgBox(bx + bw * .42, by + fs(2), bw * .16, bh * .5, RED, a * .9);
  pgBox(bx + bw * .28, by + fs(2) + bh * .17, bw * .44, bh * .16, RED, a * .9);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('hospital', .2 + i * .12), at('hospital', .35 + i * .12)); if (t <= 0) continue;
    pgBox(cw * (.12 + i * .2), chh * .82, cw * .13, fs(1.4), PALE, a * t);
    dot(cw * (.135 + i * .2), chh * .8, fs(1), STONE, a * t);
  }
  text('SHIFA HOSPITAL', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('900+ IN TREATMENT · CHILDREN CRIPPLED FOR LIFE', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('COLLAPSING', fs(3), fs(4.5), { size: 3, a });
}
function sFamilies(P) {
  const a = win(P, at('families', 0), at('families', .25), at('responsibility', 0), at('responsibility', .25)); if (a <= 0) return;
  pgBg('#201612', DEEP);
  pgBox(cw * .3, chh * .46, cw * .4, chh * .3, '#33241a', a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(cw * .27, chh * .46); ctx.lineTo(cw * .5, chh * .32); ctx.lineTo(cw * .73, chh * .46); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  const bomb = ramp(P, at('families', .3), at('families', .75));
  dot(cw * .5, chh * .62, fs(1 + 4 * bomb), '#e07b2e', a * bomb);
  dot(cw * .5, chh * .62, fs(7 * bomb), '#e07b2e', a * bomb * .3);
  pgFigure(cw * .38, chh * .88, fs(1.6), PALE, a);
  pgFigure(cw * .46, chh * .88, fs(1.6), PALE, a * .9);
  pgFigure(cw * .54, chh * .88, fs(1.2), PALE, a * .9);
  pgFigure(cw * .62, chh * .88, fs(1.2), PALE, a * .9);
  text('KILLED IN THEIR SLEEP', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('"NEVER SEEN SCENES SO HORRIFIC"', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('WHOLE FAMILIES', fs(3), fs(4.5), { size: 3, a });
}
function sResponsibility(P) {
  const a = win(P, at('responsibility', 0), at('responsibility', .25), at('names', 0), at('names', .25)); if (a <= 0) return;
  pgBg('#2c2620', DEEP);
  const tx = cw * .24, ty = chh * .42, tw = cw * .52;
  pgBox(tx, ty, tw, fs(1.6), '#8a6f4d', a);
  pgBox(tx + fs(2), ty + fs(1.6), fs(2), chh * .3, '#8a6f4d', a);
  pgBox(tx + tw - fs(4), ty + fs(1.6), fs(2), chh * .3, '#8a6f4d', a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('responsibility', .2 + i * .12), at('responsibility', .35 + i * .12)); if (t <= 0) continue;
    pgFigure(cw * (.36 + i * .14), chh * .44, fs(2), STONE, a * t);
  }
  const arrow = ramp(P, at('responsibility', .55), at('responsibility', .9));
  pgLine(cw * .5, chh * .8, cw * .5, chh * (.8 - .12 * arrow), '#e8b34b', a * arrow, 3);
  text('THE MINISTERS DECIDED', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('"ISRAEL IS RESPONSIBLE, ONCE AGAIN"', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('RESPONSIBILITY', fs(3), fs(4.5), { size: 3, a });
}
function sNames(P) {
  const a = ramp(P, at('names', 0), at('names', .3)); if (a <= 0) return;
  pgBg('#1c1410', DEEP);
  const r = rng(41);
  for (let i = 0; i < 18; i++) dot(cw * (.06 + r() * .88), chh * (.1 + r() * .5), fs(.5), PALE, a * .7);
  pgSkyline(chh * .88, '#120b07', a, 13);
  text('"SUMMER RAINS"', cw / 2, chh * .4, { size: 3.4, align: 'center', fill: SKYBLUE, a });
  text('"LOCKED KINDERGARTEN"', cw / 2, chh * .52, { size: 3.4, align: 'center', fill: '#e8b34b', a });
  text('NAMES THAT WHITEWASH THE REALITY', cw / 2, chh * .22, { size: 2.8, align: 'center', fill: PALE, a });
  text('AND THE OUTRAGEOUS SILENCE OF US ALL', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: PALE, a });
  chip('THE OPERATIONS', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sReoccupied(P); sPower(P); sGarbage(P); sCrossings(P); sHunger(P);
  sDeaths(P); sHospital(P); sFamilies(P); sResponsibility(P); sNames(P);
  paperTop(.6);
});
