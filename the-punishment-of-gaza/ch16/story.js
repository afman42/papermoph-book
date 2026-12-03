/* story.js — The Punishment of Gaza, 15. A Conditional EU Upgrade: one scene per step, drawn from P alone. */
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

function sPleasant(P) {
  const a = win(P, at('pleasant', 0), at('pleasant', .25), at('symposium', 0), at('symposium', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  dot(cw * .82, chh * .2, fs(3.4), AMBER, a);
  pgTree(cw * .18, chh * .82, fs(4.4), OLIVE, a); pgTree(cw * .5, chh * .86, fs(5), OLIVE, a); pgTree(cw * .8, chh * .82, fs(4.4), OLIVE, a);
  pgFigure(cw * .34, chh * .9, fs(2.2), TERRA, a); pgFigure(cw * .64, chh * .9, fs(2.2), OLIVE, a);
  text('EUROPE · SPRING 2008', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('A FRESH SYMPATHY FOR ISRAEL', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('PLEASANT TIMES', fs(3), fs(4.5), { size: 3, a });
}

function sSymposium(P) {
  const a = win(P, at('symposium', 0), at('symposium', .25), at('upgrade', 0), at('upgrade', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgBox(cw * .14, chh * .34, cw * .72, chh * .4, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .14, chh * .34, cw * .72, chh * .4); ctx.globalAlpha = 1;
  pgFigure(cw * .3, chh * .68, fs(2.4), TERRA, a); pgFigure(cw * .5, chh * .68, fs(2.4), OLIVE, a); pgFigure(cw * .7, chh * .68, fs(2.4), DEEP, a);
  text('!', cw * .5, chh * .3, { size: 5, align: 'center', fill: RED, a });
  text('STOCKHOLM · PEACE SYMPOSIUM', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('A SCANDAL: AN INVITATION', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('EVEN IN SWEDEN', fs(3), fs(4.5), { size: 3, a });
}

function sUpgrade(P) {
  const a = win(P, at('upgrade', 0), at('upgrade', .25), at('paradox', 0), at('paradox', .25)); if (a <= 0) return;
  pgBg('#2a3a5e', '#1c2742');
  for (let i = 0; i < 12; i++) { const ang = i * Math.PI / 6; pgStar(cw * .5 + Math.cos(ang) * fs(9), chh * .5 + Math.sin(ang) * fs(9), fs(1.6), AMBER, a); }
  pgStar(cw * .5, chh * .5, fs(3), PALE, a);
  text('EU FOREIGN MINISTERS', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('UPGRADE ISRAEL\'S STANDING?', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('THE VOTE', fs(3), fs(4.5), { size: 3, a });
}

function sParadox(P) {
  const a = win(P, at('paradox', 0), at('paradox', .25), at('roots', 0), at('roots', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgLine(cw * .5, chh * .3, cw * .5, chh * .72, DEEP, a, 5);
  pgLine(cw * .2, chh * .4, cw * .8, chh * .32, DEEP, a, 4);
  pgBox(cw * .12, chh * .44, cw * .16, chh * .1, RED, a);
  pgBox(cw * .72, chh * .36, cw * .16, chh * .1, OLIVE, a);
  text('BOYCOTT', cw * .2, chh * .62, { size: 2.5, align: 'center', fill: RED, a });
  text('UPGRADE', cw * .8, chh * .54, { size: 2.5, align: 'center', fill: OLIVE, a });
  text('BOYCOTT THE OCCUPIED · UPGRADE THE OCCUPIER', cw / 2, chh * .9, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE PARADOX', fs(3), fs(4.5), { size: 3, a });
}

function sRoots(P) {
  const a = win(P, at('roots', 0), at('roots', .25), at('complains', 0), at('complains', .25)); if (a <= 0) return;
  pgBg('#d9d3c4', '#b8b0a0');
  pgHill(cw * .5, chh * .9, cw * .8, chh * .3, STONE, a * .6);
  pgTree(cw * .5, chh * .62, fs(6), OLIVE, a);
  pgLine(cw * .5, chh * .62, cw * .34, chh * .88, '#5a4632', a, 4); pgLine(cw * .5, chh * .62, cw * .66, chh * .88, '#5a4632', a, 4); pgLine(cw * .5, chh * .62, cw * .5, chh * .9, '#5a4632', a, 4);
  text('OBEDIENCE · GUILT · FEAR', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE ROOTS OF SYMPATHY', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('WHY EUROPE?', fs(3), fs(4.5), { size: 3, a });
}

function sComplains(P) {
  const a = win(P, at('complains', 0), at('complains', .25), at('sderot', 0), at('sderot', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgFigure(cw * .3, chh * .78, fs(3), TERRA, a);
  pgBox(cw * .4, chh * .3, cw * .3, chh * .2, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .4, chh * .3, cw * .3, chh * .2); ctx.globalAlpha = 1;
  text('HOSTILITY!', cw * .55, chh * .43, { size: 2.6, align: 'center', fill: RED, a });
  pgFigure(cw * .82, chh * .78, fs(2.4), OLIVE, a);
  pgLine(cw * .82, chh * .6, cw * .88, chh * .7, OLIVE, a, 3);
  text('IT ALWAYS PAYS TO COMPLAIN', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('GOVERNMENTS TURN THEIR BACKS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE COMPLAINT', fs(3), fs(4.5), { size: 3, a });
}

function sSderot(P) {
  const a = win(P, at('sderot', 0), at('sderot', .25), at('mediator', 0), at('mediator', .25)); if (a <= 0) return;
  pgBg('#e9d9bd', SAND);
  pgHouse(cw * .14, chh * .56, cw * .2, chh * .2, PALE, a);
  pgLine(cw * .62, chh * .72, cw * .74, chh * .44, DEEP, a, 5);
  dot(cw * .76, chh * .42, fs(1.4), RED, a);
  pgFigure(cw * .48, chh * .84, fs(2.4), TERRA, a);
  pgBox(cw * .52, chh * .64, fs(3), fs(2), DEEP, a);
  text('SDEROT · A PHOTO WITH A QASSAM', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('GAZA: STAYING AWAY IN DROVES', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE PHOTO OP', fs(3), fs(4.5), { size: 3, a });
}

function sMediator(P) {
  const a = win(P, at('mediator', 0), at('mediator', .25), at('fayyad', 0), at('fayyad', .25)); if (a <= 0) return;
  pgBg('#d9d3c4', SAND);
  pgBox(cw * .12, chh * .36, cw * .3, chh * .3, SKYBLUE, a * .8);
  text('USA', cw * .27, chh * .55, { size: 3.4, align: 'center', fill: PALE, a });
  pgBox(cw * .58, chh * .36, cw * .3, chh * .3, '#2a3a5e', a * .85);
  pgStar(cw * .73, chh * .51, fs(2.4), AMBER, a);
  pgLine(cw * .42, chh * .51, cw * .58, chh * .51, DEEP, a, 3);
  text('ONE ONE-SIDED MEDIATOR IS ENOUGH', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('SUBSIDIZING THE OCCUPATION', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('NO NEED FOR ANOTHER', fs(3), fs(4.5), { size: 3, a });
}

function sFayyad(P) {
  const a = win(P, at('fayyad', 0), at('fayyad', .25), at('conditions', 0), at('conditions', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgFigure(cw * .3, chh * .8, fs(2.8), OLIVE, a);
  pgBox(cw * .48, chh * .44, cw * .26, chh * .2, AMBER, a);
  text('TAX $', cw * .61, chh * .57, { size: 2.6, align: 'center', fill: DEEP, a });
  pgLine(cw * .74, chh * .54, cw * .86, chh * .54, RED, a, 4);
  pgLine(cw * .82, chh * .48, cw * .88, chh * .54, RED, a, 4); pgLine(cw * .82, chh * .6, cw * .88, chh * .54, RED, a, 4);
  text('FAYYAD DARED TO OBJECT', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('TAX MONEY CONFISCATED', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('HIT IN THE POCKETBOOK', fs(3), fs(4.5), { size: 3, a });
}

function sConditions(P) {
  const a = ramp(P, at('conditions', 0), at('conditions', .3)); if (a <= 0) return;
  pgBg('#f7ecd2', '#e9d9bd');
  pgBox(cw * .2, chh * .3, cw * .6, chh * .42, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .2, chh * .3, cw * .6, chh * .42); ctx.globalAlpha = 1;
  const items = ['INTERNATIONAL LAW', 'HUMAN RIGHTS', 'LIFT THE SIEGE'];
  for (let i = 0; i < 3; i++) { const t = ramp(P, at('conditions', .2 + i * .15), at('conditions', .4 + i * .15)); if (t <= 0) continue; text('✓ ' + items[i], cw * .26, chh * (.44 + i * .11), { size: 2.5, fill: OLIVE, a: a * t }); }
  text('WANT AN UPGRADE?', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NOT A PRIZE FOR SETTLEMENTS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE CONDITIONS', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPleasant(P); sSymposium(P); sUpgrade(P); sParadox(P); sRoots(P); sComplains(P); sSderot(P); sMediator(P); sFayyad(P); sConditions(P);
  paperTop(.6);
});
