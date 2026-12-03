/* story.js — Ten Myths About Israel, chapter 7 "Israel Is the Only Democracy in the Middle East": one scene per step, drawn from P alone. */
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
function tmHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function tmLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function tmBallot(x, y, w, h, col, a) {
  tmBox(x, y, w, h, col, a);
  tmLine(x + w * .2, y + h * .55, x + w * .42, y + h * .75, DEEP, a, 3);
  tmLine(x + w * .42, y + h * .75, x + w * .82, y + h * .25, DEEP, a, 3);
}

function sBenign(P) {
  const a = win(P, at('benign', 0), at('benign', .25), at('militaryrule', 0), at('militaryrule', .25)); if (a <= 0) return;
  tmBg('#f7ecd2', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  const place = ramp(P, at('benign', .2), at('benign', .85));
  const bx = cw * .3, by = chh * .48, bw = cw * .4, bh = chh * .3;
  tmBox(bx, by, bw, bh, STONE, a);
  tmBox(bx + bw * .3, by - chh * .02, bw * .4, chh * .03, DEEP, a);
  tmBallot(bx + bw * .38, by - chh * .2 * place, bw * .24, chh * .16, PALE, a * place);
  tmFigure(cw * .2, chh * .88, fs(2.2), OLIVE, a); tmFigure(cw * .8, chh * .88, fs(2.2), TERRA, a);
  text('THE ONLY DEMOCRACY?', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('CORRUPTED ONLY BY 1967?', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE MYTH', fs(3), fs(4.5), { size: 3, a });
}
function sMilitaryrule(P) {
  const a = win(P, at('militaryrule', 0), at('militaryrule', .25), at('villages', 0), at('villages', .25)); if (a <= 0) return;
  tmBg('#e3dbc8', SAND);
  const close = ramp(P, at('militaryrule', .2), at('militaryrule', .9));
  tmBox(cw * .14, chh * .3, cw * .72, chh * .46, OLIVE, a * .25);
  ctx.globalAlpha = a; ctx.strokeStyle = DEEP; ctx.lineWidth = 3; ctx.strokeRect(cw * .14, chh * .3, cw * .72, chh * .46); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) tmFigure(cw * (.26 + i * .12), chh * .7, fs(1.8), OLIVE, a);
  tmFigure(cw * .5, chh * .46, fs(2.6), DEEP, a);
  tmLine(cw * .5, chh * .36, cw * .62, chh * .42, DEEP, a, 4);
  tmBox(cw * .14 + cw * .72 * close * .5, chh * .3, cw * .72 * (1 - close * .5), chh * .46, DEEP, a * close * .25);
  text('ONE-FIFTH OF THE CITIZENS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('MILITARY GOVERNORS RULE ABSOLUTELY', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: RED, a });
  chip('BEFORE 1967', fs(3), fs(4.5), { size: 3, a });
}
function sVillages(P) {
  const a = win(P, at('villages', 0), at('villages', .25), at('kafrqasim', 0), at('kafrqasim', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  const gone = ramp(P, at('villages', .35), at('villages', .9));
  for (let i = 0; i < 4; i++) {
    const x = cw * (.16 + i * .18), y = chh * .62;
    tmHouse(x, y, cw * .11, chh * .15 * (1 - gone * .85), PALE, a * (1 - gone * .5));
    tmTree(x + cw * .06, chh * .84, fs(2.6), OLIVE, a * (1 - gone * .6));
  }
  tmBox(0, chh * .84, cw, chh * .16, OLIVE, a * .3);
  const names = ['IQRIT', 'BIRIM', 'GHABSIYYEH', 'QAYDTA'];
  for (let i = 0; i < 4; i++) text(names[i], cw * (.215 + i * .18), chh * .5, { size: 2.2, align: 'center', fill: '#3a3a32', a: a * (1 - gone) });
  text('"LEAVE FOR TWO WEEKS"', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE VILLAGES WERE WIPED OUT', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: RED, a });
  chip('TRICKED INTO LEAVING', fs(3), fs(4.5), { size: 3, a });
}
function sKafrqasim(P) {
  const a = win(P, at('kafrqasim', 0), at('kafrqasim', .25), at('poet', 0), at('poet', .25)); if (a <= 0) return;
  tmBg('#232a33', DEEP);
  dot(cw * .85, chh * .18, fs(2.6), PALE, a * .9);
  const fall = ramp(P, at('kafrqasim', .3), at('kafrqasim', .85));
  for (let i = 0; i < 7; i++) {
    const x = cw * (.2 + i * .1);
    tmFigure(x, chh * .78, fs(1.9), PALE, a * (1 - fall * .7));
    if (fall > 0) dot(x, chh * .8, fs(.7), RED, a * fall);
  }
  tmFigure(cw * .12, chh * .78, fs(2.2), '#e8b34b', a);
  tmLine(cw * .12, chh * .68, cw * .22, chh * .64, '#e8b34b', a, 4);
  text('KAFR QASIM · OCTOBER 1956', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('49 CITIZENS KILLED · SMALL FINES', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE MASSACRE', fs(3), fs(4.5), { size: 3, a });
}
function sPoet(P) {
  const a = win(P, at('poet', 0), at('poet', .25), at('return', 0), at('return', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const bx = cw * .26, by = chh * .28, bw = cw * .48, bh = chh * .46;
  tmBox(bx, by, bw, bh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh); ctx.globalAlpha = 1;
  const lines = ['"STOP!" THE SOLDIER SHOUTED', 'THE BOY RAN — AND WAS SHOT', 'A MOTHER EXPELLED WITH HER CHILDREN', 'AND NO ONE TALKED ABOUT IT'];
  for (let i = 0; i < lines.length; i++) {
    const t = ramp(P, at('poet', .2 + i * .14), at('poet', .36 + i * .14)); if (t <= 0) continue;
    text(lines[i], bx + bw / 2, by + fs(6) + i * fs(4.2), { size: 2.1, align: 'center', fill: '#3a3a32', a: a * t, italic: true });
  }
  text('NATAN ALTERMAN · THE SEVENTH COLUMN', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('"NOTHING, NOT A WORD"', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: RED, a });
  chip('THE POET AS WITNESS', fs(3), fs(4.5), { size: 3, a });
}
function sReturn(P) {
  const a = win(P, at('return', 0), at('return', .25), at('conscription', 0), at('conscription', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const open = ramp(P, at('return', .2), at('return', .85));
  // left gate: open
  tmBox(cw * .18, chh * .34, cw * .2, chh * .42, OLIVE, a * .5);
  tmLine(cw * .18, chh * .34, cw * .18 - cw * .06 * open, chh * .4, OLIVE, a, 5);
  tmFigure(cw * .28, chh * .84, fs(2), OLIVE, a);
  // right gate: shut
  tmBox(cw * .62, chh * .34, cw * .2, chh * .42, STONE, a * .7);
  tmLine(cw * .62, chh * .55, cw * .82, chh * .55, DEEP, a, 5);
  tmFigure(cw * .72, chh * .84, fs(2), TERRA, a);
  text('LAW OF RETURN', cw * .28, chh * .26, { size: 2.5, align: 'center', fill: OLIVE, a });
  text('UN RESOLUTION 194', cw * .72, chh * .26, { size: 2.5, align: 'center', fill: RED, a });
  text('ONE DOOR OPENS, ONE STAYS SHUT', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  chip('WHO MAY RETURN?', fs(3), fs(4.5), { size: 3, a });
}
function sConscription(P) {
  const a = win(P, at('conscription', 0), at('conscription', .25), at('land', 0), at('land', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  const dx = cw * .55, dy = chh * .36, dw = cw * .32, dh = chh * .42;
  tmBox(dx, dy, dw, dh, '#8a6f4d', a);
  tmBox(dx + dw * .35, dy + dh * .35, dw * .3, dh * .65, DEEP, a);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('conscription', .2 + i * .12), at('conscription', .38 + i * .12)); if (t <= 0) continue;
    tmFigure(cw * (.14 + i * .08) + cw * .28 * t, chh * .84, fs(1.9), OLIVE, a * t);
  }
  text('1954: THE CALL-UP TEST', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('EVERY ONE OF THEM SHOWED UP', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('"UNWILLING TO SERVE"?', fs(3), fs(4.5), { size: 3, a });
}
function sLand(P) {
  const a = win(P, at('land', 0), at('land', .25), at('enclaves', 0), at('enclaves', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  const grow = ramp(P, at('land', .2), at('land', .9));
  tmHill(cw * .5, chh * .84, cw * .8, chh * .2, STONE, a * .6);
  // Nazareth below: frozen
  for (let i = 0; i < 3; i++) tmHouse(cw * (.3 + i * .1), chh * .66, cw * .07, chh * .1, PALE, a);
  // Upper Nazareth above: growing
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('land', .2 + i * .12), at('land', .4 + i * .12)); if (t <= 0) continue;
    tmHouse(cw * (.26 + i * .11), chh * .44 - chh * .05 * grow, cw * .08, chh * .12 * t, '#ffffff', a * t);
  }
  text('NAZARETH: NOT ONE SQUARE KILOMETER', cw / 2, chh * .9, { size: 2.5, align: 'center', fill: RED, a });
  text('UPPER NAZARETH: TRIPLED', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  chip('90% OF THE LAND: THE JNF', fs(3), fs(4.5), { size: 3, a });
}
function sEnclaves(P) {
  const a = win(P, at('enclaves', 0), at('enclaves', .25), at('demolitions', 0), at('demolitions', .25)); if (a <= 0) return;
  tmBg('#e3dbc8', SAND);
  const cut = ramp(P, at('enclaves', .2), at('enclaves', .9));
  tmBox(cw * .12, chh * .3, cw * .76, chh * .46, OLIVE, a * .3);
  const cells = [[.2, .38], [.45, .38], [.68, .38], [.32, .6], [.58, .6]];
  for (let i = 0; i < cells.length; i++) {
    const t = ramp(P, at('enclaves', .2 + i * .1), at('enclaves', .38 + i * .1)); if (t <= 0) continue;
    tmBox(cw * cells[i][0], chh * cells[i][1], cw * .13, chh * .14, SKYBLUE, a * t * .55);
    ctx.globalAlpha = a * t; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2; ctx.strokeRect(cw * cells[i][0], chh * cells[i][1], cw * .13, chh * .14); ctx.globalAlpha = 1;
  }
  for (let i = 0; i < 4; i++) tmHouse(cw * (.18 + i * .2), chh * .47, cw * .07, chh * .09 * cut, PALE, a * cut);
  text('AFTER 1967: "ARAB" AND "JEWISH" SPACES', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('DISCONNECTED ENCLAVES', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE MAP IS CUT UP', fs(3), fs(4.5), { size: 3, a });
}
function sDemolitions(P) {
  const a = win(P, at('demolitions', 0), at('demolitions', .25), at('amnesty', 0), at('amnesty', .25)); if (a <= 0) return;
  tmBg('#d9d3c4', '#b8b0a0');
  const crush = ramp(P, at('demolitions', .3), at('demolitions', .85));
  tmHouse(cw * .34, chh * .48, cw * .3, chh * .3 * (1 - crush * .8), PALE, a * (1 - crush * .4));
  tmBox(cw * .3, chh * .76, cw * .38, chh * .06 * crush + 1, STONE, a * crush);
  const bx = cw * .68 + cw * .1 * (1 - crush), by = chh * .5;
  tmBox(bx, by, cw * .16, chh * .12, '#e8b34b', a);
  tmLine(bx, by + chh * .12, bx - cw * .04, by + chh * .2, '#e8b34b', a, 5);
  dot(bx + cw * .04, by + chh * .14, fs(1.4), DEEP, a); dot(bx + cw * .12, by + chh * .14, fs(1.4), DEEP, a);
  text('HUNDREDS OF HOMES EVERY YEAR', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('OR SEALED UP WITH CEMENT', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: RED, a });
  chip('HOUSE DEMOLITIONS', fs(3), fs(4.5), { size: 3, a });
}
function sAmnesty(P) {
  const a = win(P, at('amnesty', 0), at('amnesty', .25), at('detention', 0), at('detention', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const bx = cw * .24, by = chh * .26, bw = cw * .52, bh = chh * .48;
  tmBox(bx, by, bw, bh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh); ctx.globalAlpha = 1;
  const lines = ['UNLAWFUL KILLINGS', 'THOUSANDS DETAINED', 'TORTURE WITH IMPUNITY', 'SETTLER ATTACKS'];
  for (let i = 0; i < lines.length; i++) {
    const t = ramp(P, at('amnesty', .2 + i * .13), at('amnesty', .36 + i * .13)); if (t <= 0) continue;
    text('— ' + lines[i], bx + fs(3), by + fs(7) + i * fs(4.4), { size: 2.4, fill: '#3a3a32', a: a * t });
  }
  text('AMNESTY INTERNATIONAL · 2015', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('15,000 KILLED · 2,000 OF THEM CHILDREN', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE RECORD', fs(3), fs(4.5), { size: 3, a });
}
function sDetention(P) {
  const a = win(P, at('detention', 0), at('detention', .25), at('ethnocracy', 0), at('ethnocracy', .25)); if (a <= 0) return;
  tmBg('#232a33', DEEP);
  const bx = cw * .2, by = chh * .32, bw = cw * .6, bh = chh * .4;
  tmBox(bx, by, bw, bh, '#333a43', a);
  for (let i = 0; i <= 6; i++) tmLine(bx + bw * i / 6, by, bx + bw * i / 6, by + bh, PALE, a * .8, 3);
  for (let i = 0; i < 4; i++) tmFigure(bx + bw * (.16 + i * .22), by + bh * .9, fs(1.8), PALE, a);
  text('?', bx + bw * .5, by - chh * .08, { size: 5, align: 'center', fill: RED, a });
  text('IMPRISONMENT WITHOUT TRIAL', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('EVERY FIFTH PALESTINIAN', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('NO CHARGE, NO LAWYER', fs(3), fs(4.5), { size: 3, a });
}
function sEthnocracy(P) {
  const a = ramp(P, at('ethnocracy', 0), at('ethnocracy', .3)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const labels = [['DEMOCRACY', RED, true], ['ETHNOCRACY', '#3a3a32', false], ['APARTHEID', '#3a3a32', false], ['SETTLER-COLONIAL', '#3a3a32', false]];
  for (let i = 0; i < labels.length; i++) {
    const t = ramp(P, at('ethnocracy', .2 + i * .14), at('ethnocracy', .38 + i * .14)); if (t <= 0) continue;
    const y = chh * (.34 + i * .14);
    text(labels[i][0], cw / 2, y, { size: 3.2, align: 'center', fill: labels[i][1], a: a * t });
    if (labels[i][2]) tmLine(cw * .32, y - fs(1.2), cw * .68, y - fs(1.2), RED, a * t, 3.5);
  }
  text('THE SCHOLARS\' VERDICT · 1990s', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"DEMOCRACY" WAS NOT AMONG THEM', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: RED, a });
}

scrollStory(P => {
  sBenign(P); sMilitaryrule(P); sVillages(P); sKafrqasim(P); sPoet(P); sReturn(P);
  sConscription(P); sLand(P); sEnclaves(P); sDemolitions(P); sAmnesty(P); sDetention(P);
  sEthnocracy(P);
  paperTop(.6);
});
