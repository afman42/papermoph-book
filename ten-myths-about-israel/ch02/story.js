/* story.js — Ten Myths About Israel, chapter 1 "Palestine Was an Empty Land": one scene per step, drawn from P alone. */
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
function tmScroll(cx, cy, w, h, a) {
  tmBox(cx - w, cy - h / 2, w * 2, h, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.strokeRect(cx - w, cy - h / 2, w * 2, h); ctx.globalAlpha = 1;
  dot(cx - w, cy, fs(1.4), STONE, a); dot(cx + w, cy, fs(1.4), STONE, a);
}

function sRomans(P) {
  const a = win(P, at('romans', 0), at('romans', .25), at('ottomans', 0), at('ottomans', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  tmHill(cw * .3, chh * .78, cw * .6, chh * .16, STONE, a * .6);
  tmHill(cw * .75, chh * .78, cw * .55, chh * .13, STONE, a * .45);
  const t = ramp(P, at('romans', .2), at('romans', .85));
  tmScroll(cw * .5, chh * .48, cw * .22 * t, chh * .26, a * t);
  text('PALESTINA', cw * .5, chh * .5, { size: 3.2, align: 'center', fill: '#3a3a32', a: a * t });
  dot(cw * .82, chh * .2, fs(3), '#e8b34b', a);
  text('A RECOGNIZED COUNTRY SINCE ROME', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('THE ROMANS NAMED IT', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('PALESTINA', fs(3), fs(4.5), { size: 3, a });
}
function sOttomans(P) {
  const a = win(P, at('ottomans', 0), at('ottomans', .25), at('census', 0), at('census', .25)); if (a <= 0) return;
  tmBg('#f2e3c2', SAND);
  tmBox(cw * .1, chh * .62, cw * .8, chh * .2, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.strokeRect(cw * .1, chh * .62, cw * .8, chh * .2); ctx.globalAlpha = 1;
  const t = ramp(P, at('ottomans', .2), at('ottomans', .9));
  tmLine(cw * .14, chh * .72, cw * (.14 + .72 * t), chh * .72, TERRA, a, 4);
  text('1517', cw * .14, chh * .58, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('1917', cw * .86, chh * .58, { size: 2.6, align: 'center', fill: '#3a3a32', a: a * t });
  tmFigure(cw * .3, chh * .46, fs(2.2), OLIVE, a); tmFigure(cw * .4, chh * .46, fs(2.2), TERRA, a); tmFigure(cw * .5, chh * .46, fs(2.2), OLIVE, a);
  tmHouse(cw * .68, chh * .36, cw * .12, chh * .14, PALE, a);
  text('400 YEARS OF OTTOMAN RULE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A MOSTLY MUSLIM, RURAL SOCIETY', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE OTTOMAN CENTURIES', fs(3), fs(4.5), { size: 3, a });
}
function sCensus(P) {
  const a = win(P, at('census', 0), at('census', .25), at('ministry', 0), at('ministry', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const bars = [['MUSLIM 87%', .87, OLIVE], ['CHRISTIAN 10%', .10, SKYBLUE], ['JEWISH 3%', .03, TERRA]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('census', .2 + i * .12), at('census', .45 + i * .12)); if (t <= 0) continue;
    const y = chh * (.38 + i * .16);
    tmBox(cw * .14, y, cw * .72 * bars[i][1] * t, chh * .09, bars[i][2], a * t * .75);
    text(bars[i][0], cw * .14, y - fs(1), { size: 2.4, fill: '#3a3a32', a: a * t });
  }
  text('462,465 PEOPLE · 1878', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('OTTOMAN RECORDS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE 1878 CENSUS', fs(3), fs(4.5), { size: 3, a });
}
function sMinistry(P) {
  const a = win(P, at('ministry', 0), at('ministry', .25), at('desert', 0), at('desert', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const sx = cw * .2, sy = chh * .3, sw = cw * .6, sh = chh * .42;
  tmBox(sx, sy, sw, sh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.strokeRect(sx, sy, sw, sh); ctx.globalAlpha = 1;
  tmBox(sx, sy, sw, chh * .07, SKYBLUE, a * .6);
  text('mfa.gov.il', sx + fs(2), sy + chh * .05, { size: 2.2, fill: '#3a3a32', a });
  const t = ramp(P, at('ministry', .2), at('ministry', .85));
  for (let i = 0; i < 4; i++) {
    const r = ramp(P, at('ministry', .2 + i * .1), at('ministry', .35 + i * .1)); if (r <= 0) continue;
    tmLine(sx + fs(3), sy + chh * (.15 + i * .06), sx + sw * (.9 - i * .12), sy + chh * (.15 + i * .06), STONE, a * r, 2.5);
  }
  dot(sx + sw * .85, sy + sh * .82, fs(2.4) * t, TERRA, a * t);
  text('THE OFFICIAL STORY', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"MAINLY JEWISH" IN THE 16TH CENTURY?', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE FOREIGN MINISTRY WEBSITE', fs(3), fs(4.5), { size: 3, a });
}
function sDesert(P) {
  const a = win(P, at('desert', 0), at('desert', .25), at('scholars', 0), at('scholars', .25)); if (a <= 0) return;
  tmBg('#e8d9b0', SAND);
  dot(cw * .5, chh * .3, fs(4.5), '#e8b34b', a);
  tmHill(cw * .3, chh * .8, cw * .7, chh * .14, '#d9c28a', a);
  tmHill(cw * .75, chh * .8, cw * .65, chh * .11, '#cbb478', a);
  const t = ramp(P, at('desert', .25), at('desert', .9));
  for (let i = 0; i < 3; i++) {
    const x = cw * (.22 + i * .28);
    tmLine(x, chh * .68, x + fs(1), chh * (.68 - .14 * t), STONE, a * t, 3);
    tmLine(x + fs(1), chh * (.68 - .14 * t), x + fs(3), chh * (.62 - .14 * t), STONE, a * t, 2);
  }
  text('BY 1800: A DESERT?', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"SWAMP AND DESERT ENCROACHED"', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('WIDESPREAD NEGLECT', fs(3), fs(4.5), { size: 3, a });
}
function sScholars(P) {
  const a = win(P, at('scholars', 0), at('scholars', .25), at('thriving', 0), at('thriving', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const names = ['GROSSMAN', 'COHEN', 'BEN-ARIEH'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('scholars', .2 + i * .12), at('scholars', .4 + i * .12)); if (t <= 0) continue;
    const x = cw * (.2 + i * .3);
    tmBox(x - cw * .11, chh * .42, cw * .22, chh * .3 * t, '#ffffff', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.strokeRect(x - cw * .11, chh * .42, cw * .22, chh * .3 * t); ctx.globalAlpha = 1;
    tmFigure(x, chh * .68, fs(2.2), TERRA, a * t);
    text(names[i], x, chh * .8, { size: 2.3, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('ISRAELI SCHOLARS CHALLENGE IT', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NOT A DESERT — A THRIVING SOCIETY', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE COUNTER-RECORD', fs(3), fs(4.5), { size: 3, a });
}
function sThriving(P) {
  const a = win(P, at('thriving', 0), at('thriving', .25), at('villages', 0), at('villages', .25)); if (a <= 0) return;
  tmBg('#cfe0ea', SAND);
  tmBox(0, chh * .78, cw, chh * .22, SKYBLUE, a * .6);
  tmHill(cw * .5, chh * .78, cw * .9, chh * .14, STONE, a * .5);
  const t = ramp(P, at('thriving', .2), at('thriving', .9));
  for (let i = 0; i < 4; i++) {
    const r = ramp(P, at('thriving', .2 + i * .1), at('thriving', .4 + i * .1)); if (r <= 0) continue;
    tmHouse(cw * (.14 + i * .2), chh * (.56 - (i % 2) * .06), cw * .11, chh * .16 * r, PALE, a * r);
  }
  // boat
  const bx = cw * (.2 + .5 * t), by = chh * .86;
  tmBox(bx, by, cw * .14, chh * .05, TERRA, a);
  tmLine(bx + cw * .07, by, bx + cw * .07, by - chh * .1, STONE, a, 2.5);
  ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.beginPath();
  ctx.moveTo(bx + cw * .07, by - chh * .1); ctx.lineTo(bx + cw * .13, by - chh * .02); ctx.lineTo(bx + cw * .07, by - chh * .02); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('HAIFA · ACRE · TIBERIAS REBUILT', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('PORTS BOOMING ON EUROPEAN TRADE', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('DAHER AL-UMAR', fs(3), fs(4.5), { size: 3, a });
}
function sVillages(P) {
  const a = win(P, at('villages', 0), at('villages', .25), at('nationalism', 0), at('nationalism', .25)); if (a <= 0) return;
  tmBg('#f2e3c2', SAND);
  tmHill(cw * .25, chh * .82, cw * .55, chh * .15, OLIVE, a * .4);
  tmHill(cw * .78, chh * .82, cw * .55, chh * .18, OLIVE, a * .35);
  const R = rng(42);
  for (let i = 0; i < 24; i++) {
    const t = ramp(P, at('villages', .15 + i * .03), at('villages', .3 + i * .03)); if (t <= 0) continue;
    const x = cw * (.08 + R() * .84), y = chh * (.4 + R() * .38);
    tmHouse(x, y, cw * .05, chh * .07 * t, PALE, a * t);
  }
  text('ALMOST 1,000 VILLAGES', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('HALF A MILLION PEOPLE', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('ON THE EVE OF ZIONISM', fs(3), fs(4.5), { size: 3, a });
}
function sNationalism(P) {
  const a = win(P, at('nationalism', 0), at('nationalism', .25), at('societies', 0), at('societies', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  tmBox(cw * .44, chh * .3, fs(1.2), chh * .5, STONE, a);
  const t = ramp(P, at('nationalism', .25), at('nationalism', .9));
  ctx.globalAlpha = a * t; ctx.fillStyle = OLIVE; ctx.beginPath();
  ctx.moveTo(cw * .44 + fs(1.2), chh * .3); ctx.lineTo(cw * .44 + fs(1.2) + cw * .24 * t, chh * .36); ctx.lineTo(cw * .44 + fs(1.2), chh * .44); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) {
    const r = ramp(P, at('nationalism', .25 + i * .08), at('nationalism', .42 + i * .08)); if (r <= 0) continue;
    tmFigure(cw * (.2 + i * .12), chh * .88, fs(2.1), i % 2 ? OLIVE : TERRA, a * r);
  }
  text('THE IDEA OF THE NATION', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('AUTONOMY, THEN INDEPENDENCE', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('SELF-DETERMINATION', fs(3), fs(4.5), { size: 3, a });
}
function sSocieties(P) {
  const a = win(P, at('societies', 0), at('societies', .25), at('newspaper', 0), at('newspaper', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  tmHouse(cw * .14, chh * .55, cw * .18, chh * .2, PALE, a);
  tmLine(cw * .23, chh * .48, cw * .23, chh * .4, TERRA, a, 3);
  tmLine(cw * .21, chh * .44, cw * .25, chh * .44, TERRA, a, 3);
  tmHouse(cw * .68, chh * .55, cw * .18, chh * .2, PALE, a);
  const t = ramp(P, at('societies', .25), at('societies', .9));
  dot(cw * .77, chh * .48, fs(1.8) * t, OLIVE, a * t);
  ring(cw * .77, chh * .48, fs(2.6) * t, OLIVE, 2, a * t);
  for (let i = 0; i < 4; i++) {
    const r = ramp(P, at('societies', .25 + i * .1), at('societies', .45 + i * .1)); if (r <= 0) continue;
    tmFigure(cw * (.42 + i * .05), chh * .84, fs(1.9), i % 2 ? OLIVE : TERRA, a * r);
  }
  text('MUSLIM-CHRISTIAN SOCIETIES', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A SHARED NATIONAL IDENTITY', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('CHRISTIANS AND MUSLIMS TOGETHER', fs(3), fs(4.5), { size: 3, a });
}
function sNewspaper(P) {
  const a = win(P, at('newspaper', 0), at('newspaper', .25), at('sanjak', 0), at('sanjak', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const sx = cw * .24, sy = chh * .28, sw = cw * .52, sh = chh * .46;
  tmBox(sx, sy, sw, sh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.strokeRect(sx, sy, sw, sh); ctx.globalAlpha = 1;
  text('FILASTIN', sx + sw / 2, sy + chh * .11, { size: 3.6, align: 'center', fill: '#3a3a32', a });
  tmLine(sx + fs(3), sy + chh * .15, sx + sw - fs(3), sy + chh * .15, STONE, a, 2);
  const t = ramp(P, at('newspaper', .2), at('newspaper', .85));
  for (let i = 0; i < 5; i++) {
    const r = ramp(P, at('newspaper', .2 + i * .1), at('newspaper', .35 + i * .1)); if (r <= 0) continue;
    tmLine(sx + fs(3), sy + chh * (.21 + i * .045), sx + sw * (.92 - (i % 2) * .18), sy + chh * (.21 + i * .045), STONE, a * r, 2);
  }
  text('THE COUNTRY HAS A NAME', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ON THE MAPS OF THE WORLD: PALESTINE', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE NEWSPAPER FILASTIN', fs(3), fs(4.5), { size: 3, a });
}
function sSanjak(P) {
  const a = win(P, at('sanjak', 0), at('sanjak', .25), at('notempty', 0), at('notempty', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  const t = ramp(P, at('sanjak', .2), at('sanjak', .9));
  tmBox(cw * .3, chh * (.3 + .2 * (1 - t)), cw * .4, chh * .2, OLIVE, a * .4);
  ctx.globalAlpha = a; ctx.strokeStyle = OLIVE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .3, chh * (.3 + .2 * (1 - t)), cw * .4, chh * .2); ctx.globalAlpha = 1;
  tmBox(cw * .3, chh * (.52 - .02 * (1 - t)), cw * .4, chh * .2, TERRA, a * .4);
  ctx.globalAlpha = a; ctx.strokeStyle = TERRA; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .3, chh * (.52 - .02 * (1 - t)), cw * .4, chh * .2); ctx.globalAlpha = 1;
  text('NORTH', cw * .5, chh * (.42 + .2 * (1 - t)), { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('SOUTH', cw * .5, chh * (.64 - .02 * (1 - t)), { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('1872 · SANJAK OF JERUSALEM', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('1918 · ONE UNIT AGAIN', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('BORDERS TAKE SHAPE', fs(3), fs(4.5), { size: 3, a });
}
function sNotempty(P) {
  const a = ramp(P, at('notempty', 0), at('notempty', .3)); if (a <= 0) return;
  const rise = ramp(P, at('notempty', .2), at('notempty', .9));
  tmBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.78 - .42 * rise), fs(4.5), '#e8b34b', a);
  tmHill(cw * .25, chh * .9, cw * .6, chh * .12, OLIVE, a * .5);
  tmHill(cw * .78, chh * .9, cw * .55, chh * .1, OLIVE, a * .4);
  for (let i = 0; i < 5; i++) tmHouse(cw * (.16 + i * .16), chh * .8 - (i % 2) * chh * .04, cw * .08, chh * .1, PALE, a);
  tmTree(cw * .36, chh * .88, fs(3), OLIVE, a); tmTree(cw * .68, chh * .88, fs(3), OLIVE, a);
  text('NOT AN EMPTY LAND', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: '#3a3a32', a });
  text('NOT A DESERT AWAITING BLOOM', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sRomans(P); sOttomans(P); sCensus(P); sMinistry(P); sDesert(P); sScholars(P);
  sThriving(P); sVillages(P); sNationalism(P); sSocieties(P); sNewspaper(P); sSanjak(P);
  sNotempty(P);
  paperTop(.6);
});
