/* story.js — Ten Myths About Israel, chapter 5 "The Palestinians Voluntarily Left Their Homeland in 1948": one scene per step, drawn from P alone. */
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
function tmRoad(y, a) {
  tmBox(0, y, cw, chh * .06, STONE, a * .7);
  for (let i = 0; i < 8; i++) tmBox(cw * (.05 + i * .12), y + chh * .025, cw * .05, fs(.5), PALE, a * .8);
}

function sTransfer(P) {
  const a = win(P, at('transfer', 0), at('transfer', .25), at('katznelson', 0), at('katznelson', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  text('?', cw * .32, chh * .5, { size: 9, align: 'center', fill: TERRA, a });
  text('?', cw * .68, chh * .5, { size: 9, align: 'center', fill: RED, a });
  const move = ramp(P, at('transfer', .3), at('transfer', .9));
  tmHouse(cw * .44, chh * .66, cw * .12, chh * .11, PALE, a * (1 - move * .5));
  tmFigure(cw * (.5 + .3 * move), chh * .88, fs(2), OLIVE, a);
  text('TWO QUESTIONS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3428', a });
  text('WAS EXPULSION WILLED?', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE TRANSFER IDEA', fs(3), fs(4.5), { size: 3, a });
}
function sKatznelson(P) {
  const a = win(P, at('katznelson', 0), at('katznelson', .25), at('bengurion', 0), at('bengurion', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  tmFigure(cw * .5, chh * .82, fs(3.2), DEEP, a);
  tmBox(cw * .3, chh * .36, cw * .4, chh * .16, '#ffffff', a * .9);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .3, chh * .36, cw * .4, chh * .16); ctx.globalAlpha = 1;
  text('"MY CONSCIENCE IS', cw * .5, chh * .44, { size: 2.5, align: 'center', fill: '#3a3428', a });
  text('COMPLETELY CLEAR"', cw * .5, chh * .5, { size: 2.5, align: 'center', fill: '#3a3428', a });
  text('BERL KATZNELSON · 1937', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3428', a });
  text('A DISTANT NEIGHBOR, A CLOSE ENEMY', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE MORAL CONSCIENCE', fs(3), fs(4.5), { size: 3, a });
}
function sBengurion(P) {
  const a = win(P, at('bengurion', 0), at('bengurion', .25), at('closed', 0), at('closed', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  tmBox(cw * .24, chh * .3, cw * .52, chh * .4, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .24, chh * .3, cw * .52, chh * .4); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('bengurion', .2 + i * .1), at('bengurion', .35 + i * .1)); if (t <= 0) continue;
    tmBox(cw * .3, chh * .38 + i * fs(2.4), cw * (.4 - (i % 3) * .06), fs(.9), STONE, a * t * .55);
  }
  tmFigure(cw * .14, chh * .86, fs(2.2), DEEP, a);
  text('A LETTER TO HIS SON · 1937', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('"I SEE NOTHING IMMORAL IN IT"', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: RED, a });
  chip('BEN-GURION', fs(3), fs(4.5), { size: 3, a });
}
function sClosed(P) {
  const a = win(P, at('closed', 0), at('closed', .25), at('myth', 0), at('myth', .25)); if (a <= 0) return;
  tmBg('#2a2620', DEEP);
  tmBox(cw * .2, chh * .3, cw * .6, chh * .42, '#3a352b', a);
  ctx.globalAlpha = a; ctx.strokeStyle = TERRA; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .2, chh * .3, cw * .6, chh * .42); ctx.globalAlpha = 1;
  const flip = ramp(P, at('closed', .35), at('closed', .7));
  text('VOLUNTARY', cw * .5, chh * .47, { size: 3.4, align: 'center', fill: PALE, a: a * (1 - flip) });
  text('COMPULSORY', cw * .5, chh * .47, { size: 3.4, align: 'center', fill: '#e8b34b', a: a * flip });
  tmLine(cw * .32, chh * .55, cw * (.32 + .36 * flip), chh * .55, RED, a * flip, 3.5);
  text('100,000 IN THE FIRST WAVE · SYRIA', cw * .5, chh * .63, { size: 2.4, align: 'center', fill: PALE, a });
  text('JEWISH AGENCY · JUNE 1938', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('BEHIND CLOSED DOORS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE TRICK OF LANGUAGE', fs(3), fs(4.5), { size: 3, a });
}
function sMyth(P) {
  const a = win(P, at('myth', 0), at('myth', .25), at('gabai', 0), at('gabai', .25)); if (a <= 0) return;
  tmBg('#d9d3c4', '#8f8672');
  tmBox(cw * .18, chh * .3, cw * .64, chh * .3, PALE, a * .85);
  text('"THEIR LEADERS TOLD', cw * .5, chh * .42, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('THEM TO LEAVE"', cw * .5, chh * .5, { size: 2.8, align: 'center', fill: '#3a3428', a });
  const cross = ramp(P, at('myth', .4), at('myth', .8));
  tmLine(cw * .2, chh * .32, cw * (.2 + .6 * cross), chh * (.32 + .26 * cross), RED, a * cross, 4);
  tmLine(cw * .8, chh * .32, cw * (.8 - .6 * cross), chh * (.32 + .26 * cross), RED, a * cross, 4);
  text('THE OFFICIAL LINE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3428', a });
  text('NO EVIDENCE EVER PRODUCED', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: RED, a });
  chip('AN INVENTED CALL', fs(3), fs(4.5), { size: 3, a });
}
function sGabai(P) {
  const a = win(P, at('gabai', 0), at('gabai', .25), at('historians', 0), at('historians', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  tmBox(cw * .12, chh * .32, cw * .32, chh * .36, '#ffffff', a);
  text('GABAI', cw * .28, chh * .42, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('EXPULSION', cw * .28, chh * .52, { size: 2.3, align: 'center', fill: RED, a });
  text('FEAR', cw * .28, chh * .59, { size: 2.3, align: 'center', fill: RED, a });
  tmBox(cw * .56, chh * .32, cw * .32, chh * .36, STONE, a * .5);
  text('THE SUMMARY', cw * .72, chh * .42, { size: 2.5, align: 'center', fill: '#3a3428', a });
  text('HE NEVER WROTE', cw * .72, chh * .52, { size: 2.3, align: 'center', fill: DEEP, a });
  const swap = ramp(P, at('gabai', .35), at('gabai', .8));
  tmLine(cw * .44, chh * .5, cw * (.44 + .12 * swap), chh * .5, TERRA, a * swap, 4);
  text('KENNEDY PRESSES · 1961', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('A WHITE PAPER, TO ORDER · 1962', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('PROOF, COMMISSIONED', fs(3), fs(4.5), { size: 3, a });
}
function sHistorians(P) {
  const a = win(P, at('historians', 0), at('historians', .25), at('partition', 0), at('partition', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  const open = ramp(P, at('historians', .2), at('historians', .7));
  tmBox(cw * .24, chh * .32, cw * .52, chh * .38, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .24, chh * .32, cw * .52, chh * .38); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) tmBox(cw * .3, chh * .4 + i * fs(2.6), cw * (.4 - (i % 2) * .08) * open, fs(1), STONE, a * .55);
  dot(cw * .5, chh * .3, fs(1.6), RED, a);
  tmFigure(cw * .18, chh * .88, fs(2), DEEP, a); tmFigure(cw * .82, chh * .88, fs(2), TERRA, a);
  text('THE FILES OPEN · LATE 1980s', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('MORRIS AND PAPPE CONCUR', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE NEW HISTORIANS', fs(3), fs(4.5), { size: 3, a });
}
function sPartition(P) {
  const a = win(P, at('partition', 0), at('partition', .25), at('pland', 0), at('pland', .25)); if (a <= 0) return;
  tmBg('#dfe8ee', SAND);
  const split = ramp(P, at('partition', .3), at('partition', .85));
  tmBox(cw * .18, chh * .3, cw * .28, chh * .42, OLIVE, a * .5);
  tmBox(cw * (.54 + .06 * split), chh * .3, cw * .28, chh * .42, TERRA, a * .5);
  tmLine(cw * .5, chh * .26, cw * .5, chh * (.26 + .5 * split), DEEP, a * split, 3.5);
  text('80% ASKED', cw * .32, chh * .82, { size: 2.5, align: 'center', fill: OLIVE, a });
  text('MAP REVISED', cw * .7, chh * .82, { size: 2.5, align: 'center', fill: TERRA, a });
  text('UN PARTITION · NOV 29, 1947', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('BORDERS SET ON THE GROUND', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: RED, a });
  chip('UNSCOP DECIDES', fs(3), fs(4.5), { size: 3, a });
}
function sPland(P) {
  const a = win(P, at('pland', 0), at('pland', .25), at('cleansing', 0), at('cleansing', .25)); if (a <= 0) return;
  tmBg('#2a2620', DEEP);
  tmBox(cw * .2, chh * .3, cw * .6, chh * .42, '#3a352b', a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .2, chh * .3, cw * .6, chh * .42); ctx.globalAlpha = 1;
  text('PLAN D', cw * .5, chh * .44, { size: 4.2, align: 'center', fill: '#e8b34b', a });
  text('DESTROY · EXPEL', cw * .5, chh * .56, { size: 2.8, align: 'center', fill: PALE, a });
  const stamp = ramp(P, at('pland', .4), at('pland', .75));
  ring(cw * .72, chh * .62, fs(1.8 + .6 * stamp), RED, 3, a * stamp);
  text('MARCH 10, 1948', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('"60% JEWISH IS NOT VIABLE"', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE MASTER PLAN', fs(3), fs(4.5), { size: 3, a });
}
function sCleansing(P) {
  const a = win(P, at('cleansing', 0), at('cleansing', .25), at('definition', 0), at('definition', .25)); if (a <= 0) return;
  tmBg('#e9d9bd', SAND);
  tmRoad(chh * .78, a);
  const gone = ramp(P, at('cleansing', .25), at('cleansing', .9));
  for (let i = 0; i < 4; i++) {
    const f = 1 - gone * ((i + 1) / 4);
    tmHouse(cw * (.08 + i * .24), chh * .52, cw * .15, chh * .17, PALE, a * Math.max(f, .15));
    if (f < .6) tmLine(cw * (.08 + i * .24), chh * .52, cw * (.23 + i * .24), chh * .69, RED, a * (1 - f), 3);
  }
  for (let i = 0; i < 4; i++) tmFigure(cw * (.2 + i * .18 + .08 * gone), chh * .9, fs(1.8), OLIVE, a);
  text('FEB–APRIL 1948 · BEFORE MAY 15', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3428', a });
  text('531 VILLAGES DESTROYED', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: RED, a });
  chip('HAIFA · JAFFA · SAFAD · ACRE', fs(3), fs(4.5), { size: 3, a });
}
function sDefinition(P) {
  const a = win(P, at('definition', 0), at('definition', .25), at('resolution', 0), at('resolution', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const pure = ramp(P, at('definition', .25), at('definition', .85));
  tmBox(cw * .16, chh * .32, cw * .68, chh * .36, OLIVE, a * .45 * (1 - pure));
  tmBox(cw * .16, chh * .32, cw * .68 * pure, chh * .36, TERRA, a * .55);
  tmLine(cw * (.16 + .68 * pure), chh * .3, cw * (.16 + .68 * pure), chh * .7, RED, a, 3.5);
  text('MIXED', cw * .3, chh * .52, { size: 2.8, align: 'center', fill: '#3a3428', a: a * (1 - pure) });
  text('PURE', cw * .7, chh * .52, { size: 2.8, align: 'center', fill: PALE, a: a * pure });
  text('ETHNIC CLEANSING, DEFINED', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3428', a });
  text('A CRIME AGAINST HUMANITY', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: RED, a });
  chip('AFTER THE BALKANS', fs(3), fs(4.5), { size: 3, a });
}
function sResolution(P) {
  const a = win(P, at('resolution', 0), at('resolution', .25), at('memory', 0), at('memory', .25)); if (a <= 0) return;
  tmBg('#dfe8ee', SAND);
  tmBox(cw * .24, chh * .3, cw * .52, chh * .4, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .24, chh * .3, cw * .52, chh * .4); ctx.globalAlpha = 1;
  text('RESOLUTION 194', cw * .5, chh * .42, { size: 3.2, align: 'center', fill: '#3a3428', a });
  text('RETURN · UNCONDITIONAL', cw * .5, chh * .54, { size: 2.6, align: 'center', fill: OLIVE, a });
  const refuse = ramp(P, at('resolution', .4), at('resolution', .8));
  tmLine(cw * .28, chh * .64, cw * (.28 + .44 * refuse), chh * .64, RED, a * refuse, 4);
  text('UN GENERAL ASSEMBLY · DEC 1948', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3428', a });
  text('REFUSED — FOR DECADES', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE IRON WALL', fs(3), fs(4.5), { size: 3, a });
}
function sMemory(P) {
  const a = ramp(P, at('memory', 0), at('memory', .3)); if (a <= 0) return;
  tmBg('#f7ecd2', SAND);
  const rise = ramp(P, at('memory', .2), at('memory', .9));
  dot(cw * .5, chh * (.72 - .34 * rise), fs(4), '#e8b34b', a);
  tmHill(cw * .3, chh * .88, cw * .6, chh * .12, STONE, a * .5);
  tmHill(cw * .76, chh * .88, cw * .5, chh * .1, STONE, a * .4);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('memory', .3 + i * .15), at('memory', .5 + i * .15)); if (t <= 0) continue;
    tmTree(cw * (.24 + i * .26), chh * .88, fs(3.4), OLIVE, a * t);
  }
  tmHouse(cw * .44, chh * .68, cw * .12, chh * .1, PALE, a * .7);
  text('MEMORY, KEPT ALIVE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3428', a });
  text('RESTITUTION BEGINS WITH RETURN', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: OLIVE, a });
}

scrollStory(P => {
  sTransfer(P); sKatznelson(P); sBengurion(P); sClosed(P); sMyth(P); sGabai(P);
  sHistorians(P); sPartition(P); sPland(P); sCleansing(P); sDefinition(P);
  sResolution(P); sMemory(P);
  paperTop(.6);
});
