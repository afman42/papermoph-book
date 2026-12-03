/* story.js — Ten Myths About Israel, Timeline: one scene per era, drawn from P alone. */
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
function tmYear(y, a) {
  text(y, cw / 2, chh * .2, { size: 3.6, align: 'center', fill: '#3a3a32', a });
}

function sAliyah(P) {
  const a = win(P, at('aliyah', 0), at('aliyah', .25), at('promises', 0), at('promises', .25)); if (a <= 0) return;
  tmBg('#efe3c8', SAND);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('aliyah', .18 + i * .1), at('aliyah', .36 + i * .1)); if (t <= 0) continue;
    tmHouse(cw * (.13 + i * .19), chh * .58, cw * .12, chh * .15 * t, PALE, a * t);
  }
  tmTree(cw * .18, chh * .9, fs(3.4), OLIVE, a); tmTree(cw * .82, chh * .9, fs(3.4), OLIVE, a);
  tmYear('1881–1909', a);
  text('POGROMS · FIRST ALIYAH · BASEL 1897', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE BEGINNINGS', fs(3), fs(4.5), { size: 3, a });
}
function sPromises(P) {
  const a = win(P, at('promises', 0), at('promises', .25), at('revolt', 0), at('revolt', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const letters = ['McMAHON', 'SYKES-PICOT', 'BALFOUR'];
  for (let i = 0; i < letters.length; i++) {
    const t = ramp(P, at('promises', .18 + i * .14), at('promises', .36 + i * .14)); if (t <= 0) continue;
    const x = cw * (.14 + i * .26), y = chh * .38;
    tmBox(x, y, cw * .2, chh * .26, '#ffffff', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .2, chh * .26); ctx.globalAlpha = 1;
    text(letters[i], x + cw * .1, y + chh * .16, { size: 2.3, align: 'center', fill: '#3a3a32', a: a * t });
  }
  tmYear('1915–1923', a);
  text('THREE PROMISES, ONE LAND', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE MANDATE', fs(3), fs(4.5), { size: 3, a });
}
function sRevolt(P) {
  const a = win(P, at('revolt', 0), at('revolt', .25), at('partition', 0), at('partition', .25)); if (a <= 0) return;
  tmBg('#e9d9bd', SAND);
  const rise = ramp(P, at('revolt', .2), at('revolt', .8));
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('revolt', .2 + i * .06), at('revolt', .36 + i * .06)); if (t <= 0) continue;
    tmFigure(cw * (.16 + i * .11), chh * .84, fs(2), DEEP, a * t);
  }
  tmLine(cw * .5, chh * (.84 - .3 * rise), cw * .5, chh * .84, RED, a, 3);
  text('1936–1939', cw * .5, chh * (.84 - .36 * rise), { size: 3, align: 'center', fill: RED, a });
  tmYear('1931–1939', a);
  text('THE ARAB REVOLT · THE PEEL COMMISSION', cw / 2, chh * .94, { size: 2.4, align: 'center', fill: TERRA, a });
  chip('THE UPRISING', fs(3), fs(4.5), { size: 3, a });
}
function sPartition(P) {
  const a = win(P, at('partition', 0), at('partition', .25), at('militaryrule', 0), at('militaryrule', .25)); if (a <= 0) return;
  tmBg('#efe3c8', SAND);
  tmBox(cw * .2, chh * .32, cw * .6, chh * .44, '#e3dbc8', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .2, chh * .32, cw * .6, chh * .44); ctx.globalAlpha = 1;
  const cut = ramp(P, at('partition', .25), at('partition', .75));
  tmLine(cw * .5, chh * .32, cw * (.5 + .12 * cut), chh * .76, RED, a, 3);
  const empty = ramp(P, at('partition', .5), at('partition', .95));
  for (let i = 0; i < 4; i++) tmHouse(cw * (.24 + i * .07), chh * .58, cw * .05, chh * .09 * (1 - empty * .8), PALE, a * (1 - empty * .6));
  tmYear('1940–1949', a);
  text('PARTITION · 1948 · RESOLUTION 194', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE CATASTROPHE', fs(3), fs(4.5), { size: 3, a });
}
function sMilitaryrule(P) {
  const a = win(P, at('militaryrule', 0), at('militaryrule', .25), at('occupation', 0), at('occupation', .25)); if (a <= 0) return;
  tmBg('#ddd2b8', '#c9bb9c');
  for (let i = 0; i < 5; i++) {
    const x = cw * (.14 + i * .17);
    tmLine(x, chh * .4, x, chh * .8, STONE, a, 2.5);
  }
  tmLine(cw * .1, chh * .4, cw * .9, chh * .4, STONE, a, 2.5);
  for (let i = 0; i < 4; i++) tmFigure(cw * (.24 + i * .17), chh * .9, fs(1.9), DEEP, a * .85);
  tmYear('1950–1963', a);
  text('MILITARY RULE UNTIL 1966', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('INSIDE THE NEW STATE', fs(3), fs(4.5), { size: 3, a });
}
function sOccupation(P) {
  const a = win(P, at('occupation', 0), at('occupation', .25), at('intifada', 0), at('intifada', .25)); if (a <= 0) return;
  tmBg('#e9d9bd', SAND);
  const spread = ramp(P, at('occupation', .2), at('occupation', .85));
  tmBox(cw * .18, chh * .4, cw * .64, chh * .34, OLIVE, a * .3);
  tmBox(cw * .18, chh * .4, cw * .64 * spread, chh * .34, TERRA, a * .5);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('occupation', .45 + i * .08), at('occupation', .6 + i * .08)); if (t <= 0) continue;
    tmHouse(cw * (.24 + i * .14), chh * .56, cw * .08, chh * .1 * t, PALE, a * t);
  }
  tmYear('1967', a);
  text('SIX-DAY WAR · RESOLUTION 242 · SETTLEMENTS BEGIN', cw / 2, chh * .93, { size: 2.4, align: 'center', fill: RED, a });
  chip('THE OCCUPATION', fs(3), fs(4.5), { size: 3, a });
}
function sIntifada(P) {
  const a = win(P, at('intifada', 0), at('intifada', .25), at('oslo', 0), at('oslo', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const throwT = ramp(P, at('intifada', .2), at('intifada', .75));
  tmFigure(cw * .3, chh * .84, fs(2.4), DEEP, a);
  dot(cw * (.34 + .3 * throwT), chh * (.6 - .12 * Math.sin(throwT * Math.PI)), fs(1), STONE, a);
  tmBox(cw * .72, chh * .5, cw * .14, chh * .3, '#4a5058', a);
  tmTree(cw * .14, chh * .9, fs(3.2), OLIVE, a);
  tmYear('1973–1989', a);
  text('LAND DAY · LEBANON · FIRST INTIFADA', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE STONE UPRISING', fs(3), fs(4.5), { size: 3, a });
}
function sOslo(P) {
  const a = win(P, at('oslo', 0), at('oslo', .25), at('wall', 0), at('wall', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const bx = cw * .3, by = chh * .34, bw = cw * .4, bh = chh * .38;
  tmBox(bx, by, bw, bh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh); ctx.globalAlpha = 1;
  const lines = ['1993', 'OSLO', 'DECLARATION', 'OF PRINCIPLES'];
  for (let i = 0; i < lines.length; i++) {
    const t = ramp(P, at('oslo', .2 + i * .12), at('oslo', .36 + i * .12)); if (t <= 0) continue;
    text(lines[i], bx + bw / 2, by + fs(5) + i * fs(3.6), { size: 2.5, align: 'center', fill: '#3a3a32', a: a * t });
  }
  const crack = ramp(P, at('oslo', .6), at('oslo', .95));
  tmLine(bx + bw * .5, by, bx + bw * (.4 + .2 * crack), by + bh, RED, a * crack, 2.5);
  tmYear('1991–1996', a);
  text('OSLO · THE AUTHORITY · RABIN ASSASSINATED', cw / 2, chh * .93, { size: 2.4, align: 'center', fill: TERRA, a });
  chip('THE HANDSHAKE', fs(3), fs(4.5), { size: 3, a });
}
function sWall(P) {
  const a = win(P, at('wall', 0), at('wall', .25), at('assaults', 0), at('assaults', .25)); if (a <= 0) return;
  tmBg('#ddd2b8', '#c9bb9c');
  const rise = ramp(P, at('wall', .2), at('wall', .75));
  tmBox(cw * .42, chh * (.86 - .44 * rise), cw * .16, chh * .44 * rise, '#8a8272', a);
  tmTree(cw * .18, chh * .9, fs(3.4), OLIVE, a); tmTree(cw * .82, chh * .9, fs(3.4), OLIVE, a);
  tmFigure(cw * .3, chh * .92, fs(1.9), DEEP, a);
  tmYear('2000–2006', a);
  text('SECOND INTIFADA · THE WALL · BDS · THE SIEGE', cw / 2, chh * .94, { size: 2.4, align: 'center', fill: RED, a });
  chip('THE WALL', fs(3), fs(4.5), { size: 3, a });
}
function sAssaults(P) {
  const a = win(P, at('assaults', 0), at('assaults', .25), at('end', 0), at('end', .25)); if (a <= 0) return;
  tmBg('#232a33', DEEP);
  const fall = ramp(P, at('assaults', .2), at('assaults', .9));
  for (let i = 0; i < 5; i++) {
    const x = cw * (.14 + i * .18);
    const h = chh * .3 * (1 - fall * (i % 2 ? .7 : .35));
    tmBox(x, chh * .82 - h, cw * .11, h, '#4a5058', a);
  }
  const counts = ['CAST LEAD · 1,400+', 'PILLAR OF CLOUD · 174', 'PROTECTIVE EDGE · 2,100+'];
  for (let i = 0; i < counts.length; i++) {
    const t = ramp(P, at('assaults', .2 + i * .16), at('assaults', .36 + i * .16)); if (t <= 0) continue;
    text(counts[i], cw / 2, chh * (.3 + i * .1), { size: 2.6, align: 'center', fill: '#e8b34b', a: a * t });
  }
  text('2008–2014', cw / 2, chh * .18, { size: 3.4, align: 'center', fill: PALE, a });
  text('THE COUNTS MOUNT', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE ASSAULTS', fs(3), fs(4.5), { size: 3, a });
}
function sEnd(P) {
  const a = ramp(P, at('end', 0), at('end', .3)); if (a <= 0) return;
  const rise = ramp(P, at('end', .2), at('end', .9));
  tmBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.8 - .44 * rise), fs(4.4), '#e8b34b', a);
  tmBox(0, chh * .82, cw, chh * .18, OLIVE, a * .4);
  tmLine(cw * .14, chh * .66, cw * .86, chh * .66, STONE, a, 2.5);
  for (let i = 0; i < 11; i++) dot(cw * (.16 + i * .068), chh * .66, fs(.8), i === 10 ? RED : TERRA, a);
  text('2015', cw / 2, chh * .18, { size: 3.6, align: 'center', fill: '#3a3a32', a });
  text('THE RECORD ENDS — THE STORY DOES NOT', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sAliyah(P); sPromises(P); sRevolt(P); sPartition(P); sMilitaryrule(P);
  sOccupation(P); sIntifada(P); sOslo(P); sWall(P); sAssaults(P); sEnd(P);
  paperTop(.6);
});
