/* story.js — Ten Myths About Israel, chapter 9 "The Gaza Mythologies": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#171410', OLIVE = '#6b7c4a', TERRA = '#8a6d2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function tmBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function tmFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function tmBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function tmHouse(x, y, w, h, col, a) {
  tmBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function tmTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function tmLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function tmSea(x, y, w, a) {
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(x, y, w, fs(1.6), 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
}

function sStrip(P) {
  const a = win(P, at('strip', 0), at('strip', .25), at('hamas', 0), at('hamas', .25)); if (a <= 0) return;
  tmBg('#efe3c8', SAND);
  tmBox(0, chh * .3, cw * .32, chh * .7, SKYBLUE, a * .55);
  const pack = ramp(P, at('strip', .2), at('strip', .85));
  for (let i = 0; i < 26; i++) {
    const t = ramp(P, at('strip', .2 + i * .02), at('strip', .35 + i * .02)); if (t <= 0) continue;
    const x = cw * (.42 + (i % 6) * .09), y = chh * (.34 + Math.floor(i / 6) * .13);
    tmHouse(x, y, cw * .05, chh * .07 * t, PALE, a * t);
  }
  tmTree(cw * .88, chh * .9, fs(3.4) * pack, OLIVE, a);
  text('THE GAZA STRIP', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('2% OF PALESTINE · 1.8 MILLION PEOPLE', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: RED, a });
  chip('THREE MYTHS', fs(3), fs(4.5), { size: 3, a });
}
function sHamas(P) {
  const a = win(P, at('hamas', 0), at('hamas', .25), at('yassin', 0), at('yassin', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const bx = cw * .34, by = chh * .3, bw = cw * .32, bh = chh * .42;
  tmBox(bx, by, bw, bh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh); ctx.globalAlpha = 1;
  const lines = ['1987 · FOUNDED', '1988 · CHARTER', 'HAMAS =', '"ENTHUSIASM"'];
  for (let i = 0; i < lines.length; i++) {
    const t = ramp(P, at('hamas', .2 + i * .12), at('hamas', .35 + i * .12)); if (t <= 0) continue;
    text(lines[i], bx + bw / 2, by + fs(5) + i * fs(3.6), { size: 2.5, align: 'center', fill: '#3a3a32', a: a * t });
  }
  tmTree(cw * .16, chh * .84, fs(3.6), OLIVE, a); tmTree(cw * .84, chh * .84, fs(3.6), OLIVE, a);
  text('FROM CHARITY TO MOVEMENT', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A BRANCH OF THE MUSLIM BROTHERHOOD', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE MOVEMENT', fs(3), fs(4.5), { size: 3, a });
}
function sYassin(P) {
  const a = win(P, at('yassin', 0), at('yassin', .25), at('elections', 0), at('elections', .25)); if (a <= 0) return;
  tmBg('#efe3c8', SAND);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('yassin', .18 + i * .1), at('yassin', .36 + i * .1)); if (t <= 0) continue;
    tmHouse(cw * (.14 + i * .19), chh * .62, cw * .12, chh * .14 * t, PALE, a * t);
  }
  tmFigure(cw * .5, chh * .88, fs(2.6), DEEP, a);
  dot(cw * .5, chh * .88 - fs(2.6) * 1.6, fs(1.1), '#ffffff', a * .8);
  text('SHEIKH AHMED YASSIN · 1979', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"TO MY GREAT REGRET, ISRAEL\'S CREATION"', cw / 2, chh * .95, { size: 2.4, align: 'center', fill: TERRA, a });
  chip('THE ISLAMIC SOCIETY', fs(3), fs(4.5), { size: 3, a });
}
function sElections(P) {
  const a = win(P, at('elections', 0), at('elections', .25), at('demonize', 0), at('demonize', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const bx = cw * .36, by = chh * .44, bw = cw * .28, bh = chh * .3;
  tmBox(bx, by, bw, bh, '#8a6f4d', a);
  tmBox(bx + bw * .2, by - fs(1.2), bw * .6, fs(1.2), DEEP, a);
  const drop = ramp(P, at('elections', .2), at('elections', .6));
  tmBox(bx + bw * .35, by - fs(4.5) + fs(3.4) * drop, bw * .3, fs(2.4), '#ffffff', a);
  const bar = ramp(P, at('elections', .45), at('elections', .9));
  tmBox(cw * .16, chh * .82, cw * .68 * bar, fs(2), OLIVE, a);
  text('2005 MUNICIPAL · 2006 PARLIAMENT', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A MAJORITY NO EXPERT PREDICTED', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE BALLOT BOX', fs(3), fs(4.5), { size: 3, a });
}
function sDemonize(P) {
  const a = win(P, at('demonize', 0), at('demonize', .25), at('origin', 0), at('origin', .25)); if (a <= 0) return;
  tmBg('#2b2519', DEEP);
  const words = ['"ARABS"', '"NAZIS"', '"FANATICAL MUSLIMS"'];
  for (let i = 0; i < words.length; i++) {
    const t = ramp(P, at('demonize', .18 + i * .16), at('demonize', .34 + i * .16)); if (t <= 0) continue;
    text(words[i], cw / 2, chh * (.36 + i * .17), { size: 3.4, align: 'center', fill: RED, a: a * t });
    tmLine(cw * .24, chh * (.36 + i * .17) - fs(1.2), cw * .76, chh * (.36 + i * .17) - fs(1.2), RED, a * t * .6, 2);
  }
  text('THREE WAVES OF ISLAMOPHOBIA', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('THE LABEL REPLACES THE PEOPLE', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('DEMONIZATION', fs(3), fs(4.5), { size: 3, a });
}
function sOrigin(P) {
  const a = win(P, at('origin', 0), at('origin', .25), at('fence', 0), at('fence', .25)); if (a <= 0) return;
  tmBg('#e9d9bd', SAND);
  tmBox(0, chh * .34, cw * .3, chh * .66, SKYBLUE, a * .5);
  const crowd = ramp(P, at('origin', .2), at('origin', .85));
  for (let i = 0; i < 16; i++) {
    const t = ramp(P, at('origin', .2 + i * .03), at('origin', .36 + i * .03)); if (t <= 0) continue;
    const x = cw * (.44 + (i % 5) * .1), y = chh * (.5 + Math.floor(i / 5) * .14);
    tmFigure(x, y, fs(1.7), i % 3 ? DEEP : TERRA, a * t);
  }
  tmTree(cw * .4, chh * .92, fs(3) * (1 - crowd * .5), OLIVE, a);
  text('1948 · THE STRIP IS MADE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE BIGGEST REFUGEE CAMP ON EARTH', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: RED, a });
  chip('ORIGIN', fs(3), fs(4.5), { size: 3, a });
}
function sFence(P) {
  const a = win(P, at('fence', 0), at('fence', .25), at('civilwar', 0), at('civilwar', .25)); if (a <= 0) return;
  tmBg('#ddd2b8', '#c9bb9c');
  const rise = ramp(P, at('fence', .2), at('fence', .7));
  for (let i = 0; i < 10; i++) {
    const x = cw * (.06 + i * .095);
    tmLine(x, chh * (.8 - .3 * rise), x, chh * .8, STONE, a, 2.5);
  }
  tmLine(cw * .04, chh * (.8 - .3 * rise), cw * .96, chh * (.8 - .3 * rise), STONE, a, 2.5);
  for (let i = 0; i < 5; i++) tmFigure(cw * (.18 + i * .16), chh * .92, fs(1.8), DEEP, a * .85);
  text('SEALED, THEN LET OUT TO WORK', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('INTERNEES · HOSTAGES · PRISONERS', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE FENCE', fs(3), fs(4.5), { size: 3, a });
}
function sCivilwar(P) {
  const a = win(P, at('civilwar', 0), at('civilwar', .25), at('withdrawal', 0), at('withdrawal', .25)); if (a <= 0) return;
  tmBg('#efe3c8', SAND);
  const split = ramp(P, at('civilwar', .2), at('civilwar', .8));
  tmHouse(cw * .22 - cw * .1 * split, chh * .52, cw * .16, chh * .2, PALE, a);
  tmHouse(cw * .62 + cw * .1 * split, chh * .52, cw * .16, chh * .2, PALE, a);
  tmLine(cw * .5, chh * .3, cw * .5, chh * (.3 + .5 * split), RED, a, 3);
  text('RAMALLAH', cw * .28, chh * .86, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('GAZA', cw * .72, chh * .86, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('2006–2007 · ONE GOVERNMENT SPLITS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ABOUT 120 DEAD', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE CLASH', fs(3), fs(4.5), { size: 3, a });
}
function sWithdrawal(P) {
  const a = win(P, at('withdrawal', 0), at('withdrawal', .25), at('sharon', 0), at('sharon', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const leave = ramp(P, at('withdrawal', .2), at('withdrawal', .85));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.18 + i * .18) - cw * .12 * leave;
    tmHouse(x, chh * .5, cw * .11, chh * .16, PALE, a * (1 - leave * .55));
  }
  const tx = cw * (.66 + .18 * leave), ty = chh * .6;
  tmBox(tx, ty, cw * .13, chh * .11, OLIVE, a); tmBox(tx + cw * .13, ty + chh * .03, cw * .06, chh * .08, OLIVE, a);
  dot(tx + cw * .035, ty + chh * .12, fs(1.1), DEEP, a); dot(tx + cw * .15, ty + chh * .12, fs(1.1), DEEP, a);
  text('2005 · THE DISENGAGEMENT', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ARMY AND SETTLERS LEAVE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE WITHDRAWAL', fs(3), fs(4.5), { size: 3, a });
}
function sSharon(P) {
  const a = win(P, at('sharon', 0), at('sharon', .25), at('operations', 0), at('operations', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  tmBox(cw * .1, chh * .34, cw * .3, chh * .36, SKYBLUE, a * .4);
  tmBox(cw * .6, chh * .34, cw * .3, chh * .36, OLIVE, a * .4);
  text('GAZA', cw * .25, chh * .54, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('WEST BANK', cw * .75, chh * .54, { size: 3, align: 'center', fill: '#3a3a32', a });
  const arrow = ramp(P, at('sharon', .25), at('sharon', .75));
  tmLine(cw * .44, chh * .52, cw * (.44 + .12 * arrow), chh * .52, RED, a, 4);
  text('→', cw * .5, chh * .56, { size: 4, align: 'center', fill: RED, a });
  text('THE BARGAIN', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('GAZA TRADED FOR THE WEST BANK', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('SHARON\'S STRATEGY', fs(3), fs(4.5), { size: 3, a });
}
function sOperations(P) {
  const a = win(P, at('operations', 0), at('operations', .25), at('siege', 0), at('siege', .25)); if (a <= 0) return;
  tmBg('#2b2519', DEEP);
  const names = ['"FIRST RAIN"', '"SUMMER RAINS"', '"AUTUMN CLOUDS"'];
  for (let i = 0; i < names.length; i++) {
    const t = ramp(P, at('operations', .16 + i * .18), at('operations', .32 + i * .18)); if (t <= 0) continue;
    text(names[i], cw / 2, chh * (.34 + i * .18), { size: 3.2, align: 'center', fill: '#e8b34b', a: a * t });
    for (let j = 0; j < 4 + i * 2; j++) {
      const x = cw * (.2 + j * .07);
      tmLine(x, chh * (.38 + i * .18), x - fs(1), chh * (.44 + i * .18), SKYBLUE, a * t * .8, 2);
    }
  }
  text('PUNISHMENT BY SEASON', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('EACH HEAVIER THAN THE LAST', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE OPERATIONS', fs(3), fs(4.5), { size: 3, a });
}
function sSiege(P) {
  const a = win(P, at('siege', 0), at('siege', .25), at('castlead', 0), at('castlead', .25)); if (a <= 0) return;
  tmBg('#ddd2b8', '#c9bb9c');
  const cx = cw * .5, cy = chh * .52;
  const close = ramp(P, at('siege', .2), at('siege', .8));
  ring(cx, cy, fs(9 - 2.5 * close), RED, 3, a);
  ring(cx, cy, fs(13 - 3.5 * close), STONE, 2.5, a * .7);
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    dot(cx + Math.cos(ang) * fs(6), cy + Math.sin(ang) * fs(6), fs(.9), DEEP, a);
  }
  text('THE SIEGE', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('"ON THE BRINK OF COLLAPSE"', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: RED, a });
  chip('BLOCKADE', fs(3), fs(4.5), { size: 3, a });
}
function sCastlelead(P) {
  const a = ramp(P, at('castlead', 0), at('castlead', .3)); if (a <= 0) return;
  const fall = ramp(P, at('castlead', .2), at('castlead', .9));
  tmBg('#232a33', DEEP);
  for (let i = 0; i < 5; i++) {
    const x = cw * (.14 + i * .18);
    const h = chh * .3 * (1 - fall * (i % 2 ? .75 : .4));
    tmBox(x, chh * .8 - h, cw * .11, h, '#4a5058', a);
  }
  const ops = ['CAST LEAD 2008', 'PILLAR OF DEFENSE 2012', 'PROTECTIVE EDGE 2014'];
  for (let i = 0; i < ops.length; i++) {
    const t = ramp(P, at('castlead', .2 + i * .16), at('castlead', .36 + i * .16)); if (t <= 0) continue;
    text(ops[i], cw / 2, chh * (.3 + i * .1), { size: 2.7, align: 'center', fill: '#e8b34b', a: a * t });
  }
  text('UNINHABITABLE BY 2020?', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('DEVELOPMENT RUNNING BACKWARDS', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
}

scrollStory(P => {
  sStrip(P); sHamas(P); sYassin(P); sElections(P); sDemonize(P); sOrigin(P);
  sFence(P); sCivilwar(P); sWithdrawal(P); sSharon(P); sOperations(P); sSiege(P);
  sCastlelead(P);
  paperTop(.6);
});
