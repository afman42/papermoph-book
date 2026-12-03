/* story.js — Ten Myths About Israel, chapter 2 "The Jews Were a People Without a Land": one scene per step, drawn from P alone. */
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
function tmBook(cx, cy, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.beginPath();
  ctx.moveTo(cx, cy); ctx.lineTo(cx - w, cy - h * .4); ctx.lineTo(cx - w, cy + h * .6); ctx.lineTo(cx, cy + h); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx, cy); ctx.lineTo(cx + w, cy - h * .4); ctx.lineTo(cx + w, cy + h * .6); ctx.lineTo(cx, cy + h); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  tmLine(cx, cy, cx, cy + h, STONE, a, 2);
}
function tmLetter(cx, cy, w, h, a) {
  tmBox(cx - w, cy - h / 2, w * 2, h, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.strokeRect(cx - w, cy - h / 2, w * 2, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.beginPath();
  ctx.moveTo(cx - w, cy - h / 2); ctx.lineTo(cx, cy + h * .1); ctx.lineTo(cx + w, cy - h / 2); ctx.stroke(); ctx.globalAlpha = 1;
}

function sPair(P) {
  const a = win(P, at('pair', 0), at('pair', .25), at('brightman', 0), at('brightman', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  tmHill(cw * .26, chh * .72, cw * .42, chh * .14, STONE, a * .55);
  text('A LAND WITHOUT PEOPLE', cw * .26, chh * .46, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  const t = ramp(P, at('pair', .3), at('pair', .85));
  for (let i = 0; i < 4; i++) {
    const r = ramp(P, at('pair', .3 + i * .08), at('pair', .48 + i * .08)); if (r <= 0) continue;
    tmFigure(cw * (.64 + i * .07), chh * .72, fs(2.2), OLIVE, a * r);
  }
  text('A PEOPLE WITHOUT A LAND', cw * .74, chh * .46, { size: 2.5, align: 'center', fill: '#3a3a32', a: a * t });
  text('?', cw * .5, chh * .58, { size: 5, align: 'center', fill: RED, a });
  text('TWO CLAIMS, HAND IN HAND', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('BUT WERE THEY A PEOPLE? — SHLOMO SAND', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE MIRROR MYTH', fs(3), fs(4.5), { size: 3, a });
}
function sBrightman(P) {
  const a = win(P, at('brightman', 0), at('brightman', .25), at('empire', 0), at('empire', .25)); if (a <= 0) return;
  tmBg('#2a2620', DEEP);
  tmBook(cw * .5, chh * .5, cw * .19, chh * .18, a);
  const t = ramp(P, at('brightman', .2), at('brightman', .9));
  dot(cw * .5, chh * (.36 - .1 * t), fs(3.2), '#e8b34b', a);
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    tmLine(cw * .5 + Math.cos(ang) * fs(4), chh * (.36 - .1 * t) + Math.sin(ang) * fs(4), cw * .5 + Math.cos(ang) * fs(5.4), chh * (.36 - .1 * t) + Math.sin(ang) * fs(5.4), '#e8b34b', a * t, 2);
  }
  tmFigure(cw * .5, chh * .9, fs(2.2), PALE, a);
  text('THE REFORMATION · 16TH CENTURY', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('"SHALL THEY RETURN TO JERUSALEM AGAIN?"', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('THOMAS BRIGHTMAN', fs(3), fs(4.5), { size: 3, a });
}
function sEmpire(P) {
  const a = win(P, at('empire', 0), at('empire', .25), at('shaftesbury', 0), at('shaftesbury', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  const names = ['OLDENBURG', 'LIGNE', 'CHATEAUBRIAND', 'NAPOLEON'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('empire', .15 + i * .1), at('empire', .32 + i * .1)); if (t <= 0) continue;
    const x = cw * (.16 + i * .23);
    tmBox(x - cw * .09, chh * .44, cw * .18, chh * .26 * t, '#ffffff', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.strokeRect(x - cw * .09, chh * .44, cw * .18, chh * .26 * t); ctx.globalAlpha = 1;
    tmFigure(x, chh * .66, fs(2), TERRA, a * t);
    text(names[i], x, chh * .78, { size: 2.1, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('"A NATION WITHIN A NATION"', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A CHRISTIAN PROJECT FIRST', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE LEGITIMATE MASTERS OF JUDEA?', fs(3), fs(4.5), { size: 3, a });
}
function sShaftesbury(P) {
  const a = win(P, at('shaftesbury', 0), at('shaftesbury', .25), at('palmerston', 0), at('palmerston', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  tmBox(cw * .2, chh * .62, cw * .6, chh * .08, '#8a6f4d', a);
  tmFigure(cw * .34, chh * .6, fs(2.6), TERRA, a);
  tmFigure(cw * .66, chh * .6, fs(2.6), OLIVE, a);
  const t = ramp(P, at('shaftesbury', .25), at('shaftesbury', .9));
  dot(cw * .5, chh * .72, fs(1.6), '#ffffff', a);
  dot(cw * .44, chh * .7, fs(1.2), '#e8b34b', a * t);
  tmLine(cw * .38, chh * .5, cw * .47, chh * .44, TERRA, a * t, 3);
  text('1 AUGUST 1838 · DINNER WITH PALMERSTON', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('"PROPOUNDED MY SCHEMES"', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('LORD SHAFTESBURY', fs(3), fs(4.5), { size: 3, a });
}
function sPalmerston(P) {
  const a = win(P, at('palmerston', 0), at('palmerston', .25), at('times', 0), at('times', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const t = ramp(P, at('palmerston', .2), at('palmerston', .9));
  tmLetter(cw * (.2 + .45 * t), chh * (.62 - .2 * t), cw * .12, chh * .16, a);
  tmHouse(cw * .12, chh * .62, cw * .12, chh * .16, PALE, a);
  tmHouse(cw * .76, chh * .62, cw * .12, chh * .16, PALE, a);
  dot(cw * .82, chh * .48, fs(2.2), TERRA, a);
  ring(cw * .82, chh * .48, fs(3.2), TERRA, 2, a);
  text('11 AUGUST 1840 · TO ISTANBUL', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"EVERY JUST ENCOURAGEMENT TO RETURN"', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('PALMERSTON\'S LETTER', fs(3), fs(4.5), { size: 3, a });
}
function sTimes(P) {
  const a = win(P, at('times', 0), at('times', .25), at('finn', 0), at('finn', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const sx = cw * .24, sy = chh * .28, sw = cw * .52, sh = chh * .46;
  tmBox(sx, sy, sw, sh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.strokeRect(sx, sy, sw, sh); ctx.globalAlpha = 1;
  text('THE TIMES', sx + sw / 2, sy + chh * .11, { size: 3.4, align: 'center', fill: '#3a3a32', a });
  tmLine(sx + fs(3), sy + chh * .15, sx + sw - fs(3), sy + chh * .15, STONE, a, 2);
  for (let i = 0; i < 5; i++) {
    const r = ramp(P, at('times', .2 + i * .1), at('times', .35 + i * .1)); if (r <= 0) continue;
    tmLine(sx + fs(3), sy + chh * (.21 + i * .045), sx + sw * (.92 - (i % 2) * .18), sy + chh * (.21 + i * .045), STONE, a * r, 2);
  }
  text('"PLANT THE JEWISH PEOPLE IN THE LAND OF THEIR FATHERS"', cw / 2, chh * .18, { size: 2.3, align: 'center', fill: '#3a3a32', a });
  text('PROTO-ZIONISM', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: TERRA, a });
  chip('THE ESTABLISHMENT AGREES', fs(3), fs(4.5), { size: 3, a });
}
function sFinn(P) {
  const a = win(P, at('finn', 0), at('finn', .25), at('templer', 0), at('templer', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  tmHouse(cw * .14, chh * .58, cw * .16, chh * .2, PALE, a);
  tmBox(cw * .44, chh * .36, fs(1.2), chh * .44, STONE, a);
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.moveTo(cw * .44 + fs(1.2), chh * .36); ctx.lineTo(cw * .44 + fs(6), chh * .4); ctx.lineTo(cw * .44 + fs(1.2), chh * .45); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  tmFigure(cw * .66, chh * .82, fs(2.5), TERRA, a);
  const t = ramp(P, at('finn', .3), at('finn', .9));
  tmFigure(cw * (.8 + .08 * t), chh * .82, fs(2), OLIVE, a);
  tmFigure(cw * (.86 + .08 * t), chh * .84, fs(1.5), OLIVE, a);
  text('JERUSALEM · 1845–1863', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('RETURN → DISPLACEMENT, SAID OPENLY', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('CONSUL JAMES FINN', fs(3), fs(4.5), { size: 3, a });
}
function sTempler(P) {
  const a = win(P, at('templer', 0), at('templer', .25), at('herzl', 0), at('herzl', .25)); if (a <= 0) return;
  tmBg('#f2e3c2', SAND);
  tmHill(cw * .5, chh * .82, cw * .9, chh * .2, OLIVE, a * .45);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('templer', .2 + i * .1), at('templer', .4 + i * .1)); if (t <= 0) continue;
    tmHouse(cw * (.16 + i * .2), chh * (.66 - (i % 2) * .05), cw * .11, chh * .15 * t, PALE, a * t);
  }
  tmTree(cw * .3, chh * .86, fs(3.4), OLIVE, a); tmTree(cw * .72, chh * .86, fs(3.4), OLIVE, a);
  dot(cw * .84, chh * .2, fs(3), '#e8b34b', a);
  text('MOUNT CARMEL · 1866', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"THE QUIET CRUSADE" — EMULATED LATER', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE GERMAN TEMPLERS', fs(3), fs(4.5), { size: 3, a });
}
function sHerzl(P) {
  const a = win(P, at('herzl', 0), at('herzl', .25), at('aliyah', 0), at('aliyah', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  tmBook(cw * .5, chh * .48, cw * .18, chh * .17, a);
  const t = ramp(P, at('herzl', .2), at('herzl', .85));
  for (let i = 0; i < 4; i++) {
    const r = ramp(P, at('herzl', .2 + i * .1), at('herzl', .38 + i * .1)); if (r <= 0) continue;
    tmLine(cw * .38, chh * (.5 + i * .04), cw * (.46 - i * .005), chh * (.5 + i * .04), STONE, a * r, 2);
    tmLine(cw * .54, chh * (.5 + i * .04), cw * (.62 - i * .005), chh * (.5 + i * .04), STONE, a * r, 2);
  }
  tmFigure(cw * .5, chh * .9, fs(2.4), TERRA, a);
  dot(cw * .5, chh * (.34 - .04 * t), fs(2.6), '#e8b34b', a);
  text('ZIONISM TURNS POLITICAL', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('POGROMS · THE DREYFUS AFFAIR', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THEODOR HERZL', fs(3), fs(4.5), { size: 3, a });
}
function sAliyah(P) {
  const a = win(P, at('aliyah', 0), at('aliyah', .25), at('mufti', 0), at('mufti', .25)); if (a <= 0) return;
  tmBg('#cfe0ea', SAND);
  tmBox(0, chh * .8, cw, chh * .2, SKYBLUE, a * .55);
  const t = ramp(P, at('aliyah', .15), at('aliyah', .95));
  const bx = cw * (.12 + .55 * t), by = chh * .86;
  tmBox(bx, by, cw * .16, chh * .05, TERRA, a);
  tmBox(bx + cw * .03, by - chh * .07, cw * .1, chh * .07, PALE, a);
  tmLine(bx + cw * .08, by - chh * .07, bx + cw * .08, by - chh * .14, STONE, a, 2.5);
  for (let i = 0; i < 3; i++) tmFigure(bx + cw * (.04 + i * .04), by - chh * .05, fs(1.3), OLIVE, a);
  tmHill(cw * .85, chh * .8, cw * .3, chh * .12, STONE, a * .6);
  tmHouse(cw * .8, chh * .66, cw * .09, chh * .11, PALE, a);
  text('FIRST ALIYAH · 1882–1904', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('SECOND WAVE · 1905–14', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE FIRST WAVES', fs(3), fs(4.5), { size: 3, a });
}
function sMufti(P) {
  const a = win(P, at('mufti', 0), at('mufti', .25), at('balfour', 0), at('balfour', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  tmHouse(cw * .16, chh * .56, cw * .16, chh * .2, PALE, a);
  dot(cw * .24, chh * .52, fs(2.4), OLIVE, a);
  const t = ramp(P, at('mufti', .25), at('mufti', .9));
  tmFigure(cw * .58, chh * .82, fs(2.6), TERRA, a);
  tmLine(cw * .58, chh * .66, cw * .66, chh * .6, TERRA, a * t, 3);
  tmBox(cw * .72, chh * .6, cw * .12, chh * .16, '#ffffff', a * t);
  ctx.globalAlpha = a * t; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.strokeRect(cw * .72, chh * .6, cw * .12, chh * .16); ctx.globalAlpha = 1;
  text('✕', cw * .78, chh * .72, { size: 3.4, align: 'center', fill: RED, a: a * t });
  text('JERUSALEM', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('DO NOT SELL THE LAND', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('MUFTI TAHIR AL-HUSSAYNI II', fs(3), fs(4.5), { size: 3, a });
}
function sBalfour(P) {
  const a = win(P, at('balfour', 0), at('balfour', .25), at('jeffries', 0), at('jeffries', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  tmLetter(cw * .5, chh * .52, cw * .2, chh * .3, a);
  const t = ramp(P, at('balfour', .25), at('balfour', .9));
  dot(cw * .62, chh * (.58 + .05 * t), fs(2.2), RED, a * t);
  ring(cw * .62, chh * (.58 + .05 * t), fs(3), RED, 2, a * t);
  tmFigure(cw * .24, chh * .86, fs(2.2), OLIVE, a);
  tmFigure(cw * .76, chh * .86, fs(2.2), TERRA, a);
  text('2 NOVEMBER 1917', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: '#3a3a32', a });
  text('A JEWISH HOMELAND, PROMISED', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE BALFOUR DECLARATION', fs(3), fs(4.5), { size: 3, a });
}
function sJeffries(P) {
  const a = win(P, at('jeffries', 0), at('jeffries', .25), at('koestler', 0), at('koestler', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const t = ramp(P, at('jeffries', .2), at('jeffries', .9));
  for (let i = 0; i < 5; i++) {
    const r = ramp(P, at('jeffries', .2 + i * .09), at('jeffries', .38 + i * .09)); if (r <= 0) continue;
    tmBox(cw * (.34 + i * .012), chh * (.66 - i * .07), cw * .32, chh * .055, i % 2 ? '#ffffff' : PALE, a * r);
    ctx.globalAlpha = a * r; ctx.strokeStyle = STONE; ctx.lineWidth = 1.2; ctx.strokeRect(cw * (.34 + i * .012), chh * (.66 - i * .07), cw * .32, chh * .055); ctx.globalAlpha = 1;
  }
  tmFigure(cw * .24, chh * .84, fs(2.2), TERRA, a);
  text('700 PAGES OF ARCHIVES', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('CHRISTIANS MORE ENTHUSIASTIC THAN ZIONISTS', cw / 2, chh * .92, { size: 2.4, align: 'center', fill: TERRA, a });
  chip('JEFFRIES · PALESTINE: THE REALITY', fs(3), fs(4.5), { size: 3, a });
}
function sKoestler(P) {
  const a = win(P, at('koestler', 0), at('koestler', .25), at('minority', 0), at('minority', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  const cx = cw * .5, cy = chh * .55;
  const t = ramp(P, at('koestler', .2), at('koestler', .95));
  for (let i = 0; i < 5; i++) {
    const y = cy - fs(8) + i * fs(4.2);
    dot(cx, y, fs(1.6), i === 0 ? TERRA : OLIVE, a);
    if (i < 4) tmLine(cx, y + fs(1.6), cx, y + fs(4.2) - fs(1.6), STONE, a, 2);
    if (i === 2) tmLine(cx, y, cx + fs(7) * t, y - fs(2), RED, a * t, 2.5);
  }
  text('KHAZARS?', cx + fs(9), cy - fs(3), { size: 2.6, align: 'center', fill: RED, a: a * t });
  text('ROME · 70 CE', cx - fs(8), cy - fs(6.5), { size: 2.3, align: 'center', fill: '#3a3a32', a });
  text('1882', cx - fs(5), cy + fs(9.5), { size: 2.3, align: 'center', fill: '#3a3a32', a });
  text('DESCENDANTS OF WHOM?', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('KOESTLER · SAND · AN OPEN QUESTION', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE THIRTEENTH TRIBE', fs(3), fs(4.5), { size: 3, a });
}
function sMinority(P) {
  const a = ramp(P, at('minority', 0), at('minority', .3)); if (a <= 0) return;
  const t = ramp(P, at('minority', .2), at('minority', .9));
  tmBg('#f7ecd2', '#e9d9bd');
  for (let i = 0; i < 12; i++) {
    const x = cw * (.14 + (i % 6) * .14), y = chh * (.48 + Math.floor(i / 6) * .24);
    tmFigure(x, y, fs(2.2), i === 3 ? RED : STONE, a * (i === 3 ? 1 : .55));
  }
  ring(cw * .56, chh * .48 - fs(2), fs(3.4) * t, RED, 2.5, a * t);
  tmHill(cw * .5, chh * .94, cw * .95, chh * .1, OLIVE, a * .4);
  text('A MINORITY OPINION AMONG JEWS', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('IT PREVAILED BY BRITISH POWER', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sPair(P); sBrightman(P); sEmpire(P); sShaftesbury(P); sPalmerston(P); sTimes(P);
  sFinn(P); sTempler(P); sHerzl(P); sAliyah(P); sMufti(P); sBalfour(P);
  sJeffries(P); sKoestler(P); sMinority(P);
  paperTop(.6);
});
