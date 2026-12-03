/* story.js — The Punishment of Gaza, 19. Obama Should Not Be Israel's Friend: one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b', AMBER = '#e8b34b';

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
function pgDozer(x, y, s, col, a) {
  pgBox(x, y, s * 3.2, s * 1.1, col, a);
  pgBox(x + s * .3, y - s * .9, s * 1.2, s * .9, col, a);
  pgBox(x + s * 3.2, y + s * .1, s * .5, s * 1.3, STONE, a);
  dot(x + s * .6, y + s * 1.25, s * .5, DEEP, a); dot(x + s * 1.6, y + s * 1.25, s * .5, DEEP, a); dot(x + s * 2.6, y + s * 1.25, s * .5, DEEP, a);
}
function pgBoat(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2, y); ctx.lineTo(x + s * 2, y); ctx.lineTo(x + s * 1.4, y + s * .8); ctx.lineTo(x - s * 1.4, y + s * .8); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  pgLine(x, y, x, y - s * 1.8, col, a, 3);
}
function pgWaves(y, col, a, n) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const x = cw * i / 24, yy = y + Math.sin(i * 1.3) * fs(1.1);
    i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function pgStar(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? s * .45 : s;
    const px = x + Math.cos(ang) * r, py = y + Math.sin(ang) * r;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgRubble(x, y, w, a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 12; i++) pgBox(x + r() * w, y + r() * fs(3), fs(1 + r() * 2), fs(.8 + r()), STONE, a * (.5 + r() * .5));
}

function sQuestion(P) {
  const a = win(P, at('question', 0), at('question', .25), at('signs', 0), at('signs', .25)); if (a <= 0) return;
  pgBg('#2a3a5e', '#1c2742');
  for (let i = 0; i < 8; i++) pgStar(cw * (.1 + i * .11), chh * .2, fs(1.2), PALE, a * .8);
  pgFigure(cw * .5, chh * .72, fs(3.4), PALE, a);
  text('?', cw * .62, chh * .38, { size: 6, align: 'center', fill: AMBER, a });
  text('NOVEMBER 2008 · PRESIDENT-ELECT', cw / 2, chh * .14, { size: 2.7, align: 'center', fill: PALE, a });
  text('GOOD OR BAD FOR ISRAEL?', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('THE ONLY QUESTION', fs(3), fs(4.5), { size: 3, a });
}

function sSigns(P) {
  const a = win(P, at('signs', 0), at('signs', .25), at('cloud', 0), at('cloud', .25)); if (a <= 0) return;
  pgBg('#d9d3c4', SAND);
  pgFigure(cw * .22, chh * .8, fs(2.4), TERRA, a); pgFigure(cw * .42, chh * .8, fs(2.4), OLIVE, a); pgFigure(cw * .62, chh * .8, fs(2.4), DEEP, a); pgFigure(cw * .82, chh * .8, fs(2.4), STONE, a);
  ring(cw * .5, chh * .4, fs(5), DEEP, 3, a);
  pgLine(cw * .56, chh * .48, cw * .66, chh * .58, DEEP, a, 4);
  text('SEARCHING FOR SIGNS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ROSS · KURTZER · INDYK?', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE ANALYSTS', fs(3), fs(4.5), { size: 3, a });
}

function sCloud(P) {
  const a = win(P, at('cloud', 0), at('cloud', .25), at('fear', 0), at('fear', .25)); if (a <= 0) return;
  pgBg('#4a5058', '#2a3138');
  dot(cw * .38, chh * .36, fs(5.5), '#333a43', a); dot(cw * .56, chh * .32, fs(6.5), '#333a43', a); dot(cw * .72, chh * .38, fs(5), '#333a43', a);
  pgFigure(cw * .5, chh * .84, fs(2.6), PALE, a);
  text('A DARK CLOUD HOVERED', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: PALE, a });
  text('HUMAN RIGHTS · DIPLOMACY · DIALOGUE', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: AMBER, a });
  chip('CAREFUL: DANGER', fs(3), fs(4.5), { size: 3, a });
}

function sFear(P) {
  const a = win(P, at('fear', 0), at('fear', .25), at('friend', 0), at('friend', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgBox(cw * .2, chh * .36, cw * .6, chh * .34, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .2, chh * .36, cw * .6, chh * .34); ctx.globalAlpha = 1;
  text('END THE OCCUPATION?', cw * .5, chh * .53, { size: 2.9, align: 'center', fill: DEEP, a });
  text('THE TRUTH NEEDS TO BE SAID', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE REAL FEAR', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('WHAT\'S THE PANIC?', fs(3), fs(4.5), { size: 3, a });
}

function sFriend(P) {
  const a = win(P, at('friend', 0), at('friend', .25), at('bush', 0), at('bush', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgBox(cw * .24, chh * .32, cw * .52, chh * .36, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .24, chh * .32, cw * .52, chh * .36); ctx.globalAlpha = 1;
  text('CARTE BLANCHE', cw * .5, chh * .5, { size: 3.2, align: 'center', fill: DEEP, a });
  pgLine(cw * .3, chh * .6, cw * .7, chh * .6, STONE, a, 2);
  text('"FRIEND OF ISRAEL" =', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('FRIEND OF THE OCCUPATION', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE DEFINITION', fs(3), fs(4.5), { size: 3, a });
}

function sBush(P) {
  const a = win(P, at('bush', 0), at('bush', .25), at('greenlight', 0), at('greenlight', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgBox(cw * .36, chh * .28, cw * .28, chh * .36, '#8a6f4d', a);
  pgBox(cw * .39, chh * .31, cw * .22, chh * .3, PALE, a);
  pgFigure(cw * .5, chh * .56, fs(2.4), DEEP, a);
  pgHouse(cw * .1, chh * .56, cw * .16, chh * .18, PALE, a);
  text('ONLY IN ISRAEL', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('THE PORTRAIT IN THE DEN', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE GREATEST FRIEND', fs(3), fs(4.5), { size: 3, a });
}

function sGreenlight(P) {
  const a = win(P, at('greenlight', 0), at('greenlight', .25), at('enemy', 0), at('enemy', .25)); if (a <= 0) return;
  pgBg('#2a2320', DEEP);
  dot(cw * .5, chh * .42, fs(5), OLIVE, a);
  ring(cw * .5, chh * .42, fs(6.5), OLIVE, 3, a * .7);
  pgFigure(cw * .2, chh * .84, fs(2), PALE, a); pgFigure(cw * .8, chh * .84, fs(2), PALE, a);
  text('THE GREEN LIGHT', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: PALE, a });
  text('FUND, EQUIP, ARM — THEN SIT TIGHT', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('DO AS WE PLEASE', fs(3), fs(4.5), { size: 3, a });
}

function sEnemy(P) {
  const a = win(P, at('enemy', 0), at('enemy', .25), at('hope', 0), at('hope', .25)); if (a <= 0) return;
  pgBg('#3a3230', DEEP);
  pgFigure(cw * .36, chh * .76, fs(2.8), PALE, a); pgFigure(cw * .64, chh * .76, fs(2.8), PALE, a);
  pgLine(cw * .44, chh * .6, cw * .56, chh * .6, AMBER, a, 4);
  text('A FRIEND WHO IS AN ENEMY', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('OF PEACE — AND OF ISRAEL', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('THE CLASSIC FRIEND', fs(3), fs(4.5), { size: 3, a });
}

function sHope(P) {
  const a = win(P, at('hope', 0), at('hope', .25), at('truefriend', 0), at('truefriend', .25)); if (a <= 0) return;
  pgBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * .4, fs(4.5), AMBER, a);
  pgHill(cw * .25, chh * .88, cw * .6, chh * .12, STONE, a * .6); pgHill(cw * .78, chh * .88, cw * .55, chh * .1, STONE, a * .45);
  pgFigure(cw * .44, chh * .84, fs(1.8), TERRA, a); pgFigure(cw * .56, chh * .84, fs(1.8), OLIVE, a);
  text('LET US HOPE HE WILL NOT BE LIKE THEM', cw / 2, chh * .16, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('NEGOTIATE · END THE SIEGE · MAKE PEACE', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE HOPE', fs(3), fs(4.5), { size: 3, a });
}

function sTruefriend(P) {
  const a = win(P, at('truefriend', 0), at('truefriend', .25), at('talk', 0), at('talk', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgFigure(cw * .3, chh * .8, fs(2.8), TERRA, a); pgFigure(cw * .7, chh * .8, fs(2.8), OLIVE, a);
  pgLine(cw * .4, chh * .62, cw * .6, chh * .62, DEEP, a, 3);
  text('SDEROT', cw * .3, chh * .34, { size: 2.6, align: 'center', fill: TERRA, a });
  text('GAZA', cw * .7, chh * .34, { size: 2.6, align: 'center', fill: OLIVE, a });
  text('NEXT TO SDEROT IS GAZA', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('CRITICISM IS A TEST OF FRIENDSHIP', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('TRUE FRIENDSHIP', fs(3), fs(4.5), { size: 3, a });
}

function sTalk(P) {
  const a = win(P, at('talk', 0), at('talk', .25), at('change', 0), at('change', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  const names = ['IRAN', 'HEZBOLLAH', 'HAMAS'];
  for (let i = 0; i < 3; i++) { const t = ramp(P, at('talk', .15 + i * .15), at('talk', .35 + i * .15)); if (t <= 0) continue; const x = cw * (.22 + i * .28); pgBox(x - cw * .1, chh * .38, cw * .2, chh * .16, '#ffffff', a * t); text(names[i], x, chh * .49, { size: 2.4, align: 'center', fill: DEEP, a: a * t }); }
  pgFigure(cw * .5, chh * .84, fs(2.4), TERRA, a);
  text('TALK — BEFORE THE NEXT WAR', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NOT AFTER IT', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('WITH WHOMEVER WILL TALK', fs(3), fs(4.5), { size: 3, a });
}

function sChange(P) {
  const a = ramp(P, at('change', 0), at('change', .3)); if (a <= 0) return;
  pgBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * .42, fs(5), AMBER, a);
  pgHill(cw * .5, chh * .9, cw * .9, chh * .14, STONE, a * .5);
  pgFigure(cw * .5, chh * .84, fs(2.4), TERRA, a);
  text('NOT ANOTHER DREADFUL "FRIEND"', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('YOU DID PROMISE CHANGE, DIDN\'T YOU?', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('CHANGE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sQuestion(P); sSigns(P); sCloud(P); sFear(P); sFriend(P); sBush(P); sGreenlight(P); sEnemy(P); sHope(P); sTruefriend(P); sTalk(P); sChange(P);
  paperTop(.6);
});
