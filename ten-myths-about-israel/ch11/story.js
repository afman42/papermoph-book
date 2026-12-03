/* story.js — Ten Myths About Israel, chapter 10 "The Two-States Solution Is the Only Way Forward": one scene per step, drawn from P alone. */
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
function tmLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function tmMap(x, y, w, h, col, a) {
  tmBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
}

function sCorner(P) {
  const a = win(P, at('corner', 0), at('corner', .25), at('bantustan', 0), at('bantustan', .25)); if (a <= 0) return;
  tmBg('#f7ecd2', SAND);
  dot(cw * .8, chh * .24, fs(3.4), '#e8b34b', a);
  const walk = ramp(P, at('corner', .2), at('corner', .85));
  tmLine(cw * .12, chh * .78, cw * .62, chh * .78, STONE, a, 3);
  tmLine(cw * .62, chh * .78, cw * .62, chh * .4, STONE, a, 3);
  tmFigure(cw * (.16 + .42 * walk), chh * .78, fs(2.4), TERRA, a);
  text('?', cw * .62, chh * .32, { size: 5, align: 'center', fill: RED, a });
  text('A SOLUTION JUST AROUND THE CORNER', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('DELIVERED WITH A SMILE', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE PROMISE', fs(3), fs(4.5), { size: 3, a });
}
function sBantustan(P) {
  const a = win(P, at('bantustan', 0), at('bantustan', .25), at('squaring', 0), at('squaring', .25)); if (a <= 0) return;
  tmBg('#efe3c8', SAND);
  tmMap(cw * .12, chh * .28, cw * .76, chh * .5, '#e3dbc8', a);
  const frag = ramp(P, at('bantustan', .2), at('bantustan', .85));
  const cantons = [[.2, .36], [.42, .5], [.6, .34], [.3, .62], [.68, .58]];
  for (let i = 0; i < cantons.length; i++) {
    const t = ramp(P, at('bantustan', .2 + i * .1), at('bantustan', .38 + i * .1)); if (t <= 0) continue;
    tmBox(cw * cantons[i][0], chh * cantons[i][1], cw * .11 * t, chh * .1 * t, OLIVE, a * t * .8);
  }
  text('20%', cw * .5, chh * .56, { size: 4.5, align: 'center', fill: RED, a: a * frag });
  text('WHAT PARTITION WOULD DRAW', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('CANTONS WITHOUT SOVEREIGNTY', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('A BANTUSTAN', fs(3), fs(4.5), { size: 3, a });
}
function sSquaring(P) {
  const a = win(P, at('squaring', 0), at('squaring', .25), at('antisemitism', 0), at('antisemitism', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const cx = cw * .5, cy = chh * .52;
  ring(cx, cy, fs(9), TERRA, 3, a);
  const sq = ramp(P, at('squaring', .25), at('squaring', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = OLIVE; ctx.lineWidth = 3;
  ctx.strokeRect(cx - fs(9), cy - fs(9), fs(18), fs(18)); ctx.globalAlpha = 1;
  text('×', cx, cy + fs(1.6), { size: 5, align: 'center', fill: RED, a: a * sq });
  text('SQUARING A CIRCLE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE LAND WITHOUT ITS PEOPLE', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE INVENTION', fs(3), fs(4.5), { size: 3, a });
}
function sAntisemitism(P) {
  const a = win(P, at('antisemitism', 0), at('antisemitism', .25), at('corpse', 0), at('corpse', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  tmBox(cw * .16, chh * .34, cw * .28, chh * .3, SKYBLUE, a * .5);
  tmBox(cw * .56, chh * .34, cw * .28, chh * .3, OLIVE, a * .5);
  text('A STATE', cw * .3, chh * .52, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('A RELIGION', cw * .7, chh * .52, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  const fuse = ramp(P, at('antisemitism', .25), at('antisemitism', .8));
  text('=', cw * .5, chh * .54, { size: 5, align: 'center', fill: RED, a: a * fuse });
  text('TREATED AS ONE AND THE SAME', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ANGER AT POLICIES SPILLS ONTO JEWS', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE CONFLATION', fs(3), fs(4.5), { size: 3, a });
}
function sCorpse(P) {
  const a = win(P, at('corpse', 0), at('corpse', .25), at('funeral', 0), at('funeral', .25)); if (a <= 0) return;
  tmBg('#232a33', DEEP);
  const lift = ramp(P, at('corpse', .2), at('corpse', .7));
  const ty = chh * (.66 - .18 * lift);
  tmBox(cw * .2, ty, cw * .6, chh * .07, '#4a5058', a);
  tmBox(cw * .28, ty - chh * .09, cw * .44, chh * .09, PALE, a);
  dot(cw * .34, ty - chh * .06, fs(1.4), STONE, a);
  tmLine(cw * .8, ty + chh * .07, cw * .8, chh * .84, STONE, a, 2.5);
  tmLine(cw * .2, ty + chh * .07, cw * .2, chh * .84, STONE, a, 2.5);
  text('DRESSED UP AND PRESENTED AS ALIVE', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  text('THEN WHEELED BACK TO THE MORGUE', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE CORPSE', fs(3), fs(4.5), { size: 3, a });
}
function sFuneral(P) {
  const a = win(P, at('funeral', 0), at('funeral', .25), at('maps', 0), at('maps', .25)); if (a <= 0) return;
  tmBg('#2b2519', DEEP);
  const sink = ramp(P, at('funeral', .2), at('funeral', .85));
  tmBox(cw * .36, chh * (.42 + .18 * sink), cw * .28, chh * .12, '#5a4632', a);
  tmBox(cw * .44, chh * (.36 + .18 * sink), cw * .12, chh * .06, TERRA, a);
  tmBox(0, chh * .76, cw, chh * .24, '#3a3122', a);
  const entries = ['"THE PEACE PROCESS"', '"PARITY AND RECIPROCITY"', '"A HUMANE SOLUTION"'];
  for (let i = 0; i < entries.length; i++) {
    const t = ramp(P, at('funeral', .3 + i * .14), at('funeral', .46 + i * .14)); if (t <= 0) continue;
    text(entries[i], cw / 2, chh * (.86 + i * .05), { size: 2.3, align: 'center', fill: STONE, a: a * t });
  }
  text('THE COMING FUNERAL', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  chip('BURIED WITH ITS BELONGINGS', fs(3), fs(4.5), { size: 3, a });
}
function sMaps(P) {
  const a = win(P, at('maps', 0), at('maps', .25), at('protests', 0), at('protests', .25)); if (a <= 0) return;
  tmBg('#efe3c8', SAND);
  tmBox(0, chh * .3, cw * .2, chh * .7, SKYBLUE, a * .5);
  tmLine(cw * .86, chh * .3, cw * .86, chh, SKYBLUE, a, 4);
  const shrink = ramp(P, at('maps', .2), at('maps', .8));
  tmMap(cw * .3, chh * .34, cw * (.42 - .3 * shrink), chh * .44, '#ffffff', a);
  text('1/10', cw * .38, chh * .58, { size: 3.4, align: 'center', fill: RED, a });
  text('THE MAPS OF THE DEAD SOLUTION', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('BETWEEN THE RIVER AND THE SEA', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE CARTOGRAPHY', fs(3), fs(4.5), { size: 3, a });
}
function sProtests(P) {
  const a = win(P, at('protests', 0), at('protests', .25), at('onestate', 0), at('onestate', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  for (let i = 0; i < 9; i++) {
    const t = ramp(P, at('protests', .18 + i * .06), at('protests', .34 + i * .06)); if (t <= 0) continue;
    const x = cw * (.12 + i * .095);
    tmFigure(x, chh * .82, fs(2.1), i % 2 ? TERRA : DEEP, a * t);
    tmBox(x - fs(1.6), chh * .52, fs(3.2), fs(2.2), '#ffffff', a * t);
  }
  text('2012 · SEVEN WEEKS OF PROTEST', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('OCCUPATION NOT MENTIONED', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE TENT MOVEMENT', fs(3), fs(4.5), { size: 3, a });
}
function sOnestate(P) {
  const a = win(P, at('onestate', 0), at('onestate', .25), at('buried', 0), at('buried', .25)); if (a <= 0) return;
  tmBg('#f2e3c2', SAND);
  dot(cw * .5, chh * .3, fs(3.6), '#e8b34b', a);
  const grow = ramp(P, at('onestate', .2), at('onestate', .85));
  tmMap(cw * .32, chh * .46, cw * .36, chh * .34 * grow, '#ffffff', a);
  tmFigure(cw * .44, chh * .9, fs(2), OLIVE, a); tmFigure(cw * .56, chh * .9, fs(2), TERRA, a);
  text('FROM DISCOURSE TO ACTION', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ONE STATE · BDS · REPRESENTATION', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE NEW POLITICS', fs(3), fs(4.5), { size: 3, a });
}
function sBuried(P) {
  const a = ramp(P, at('buried', 0), at('buried', .3)); if (a <= 0) return;
  const rise = ramp(P, at('buried', .2), at('buried', .9));
  tmBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.8 - .44 * rise), fs(4.2), '#e8b34b', a);
  tmBox(0, chh * .82, cw, chh * .18, OLIVE, a * .4);
  tmFigure(cw * .44, chh * .84, fs(1.7), OLIVE, a); tmFigure(cw * .56, chh * .84, fs(1.7), TERRA, a);
  text('THE OBSTACLE REMOVED', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('EQUAL STATUS, OR NOT AT ALL', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sCorner(P); sBantustan(P); sSquaring(P); sAntisemitism(P); sCorpse(P);
  sFuneral(P); sMaps(P); sProtests(P); sOnestate(P); sBuried(P);
  paperTop(.6);
});
