/* story.js — The Punishment of Gaza, "8. A War on Children": one scene per step, drawn from P alone. */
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
function pgTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function pgLauncher(x, y, s, col, a) {
  pgLine(x - s, y, x + s * .6, y - s * 1.2, col, a, 4);
  pgLine(x - s, y, x + s * .4, y, col, a, 3);
  pgLine(x - s * .3, y, x - s * .3, y + s * .5, col, a, 3);
  pgLine(x + s * .3, y - s * .5, x + s * .3, y + s * .5, col, a, 3);
}

function sFive(P) {
  const a = win(P, at('five', 0), at('five', .25), at('page', 0), at('page', .25)); if (a <= 0) return;
  pgBg('#33241c', DEEP);
  const fall = ramp(P, at('five', .25), at('five', .85));
  for (let i = 0; i < 5; i++) {
    const t = clamp(fall * 1.5 - i * .12, 0, 1); if (t <= 0) continue;
    const x = cw * (.2 + i * .15), y = chh * .82;
    pgFigure(x, y, fs(1.5), PALE, a * (1 - t * .55));
    pgLine(x - fs(1.6), y - fs(1), x + fs(1.6), y - fs(4.4), RED, a * t, 3);
    pgLine(x - fs(1.6), y - fs(4.4), x + fs(1.6), y - fs(1), RED, a * t, 3);
  }
  text('FIVE CHILDREN · EIGHT DAYS', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('A QUARTER OF THE 21 KILLED IN TWO WEEKS', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('SEPTEMBER 2, 2007', fs(3), fs(4.5), { size: 3, a });
}
function sPage(P) {
  const a = win(P, at('page', 0), at('page', .25), at('carob', 0), at('carob', .25)); if (a <= 0) return;
  pgBg('#3a332a', '#241e16');
  const nx = cw * .22, ny = chh * .26, nw = cw * .56, nh = chh * .56;
  pgBox(nx, ny, nw, nh, '#efe9dc', a);
  for (let i = 0; i < 9; i++) pgBox(nx + fs(2), ny + fs(2.5) + i * fs(3.2), nw * (.55 + (i % 3) * .12), fs(1), STONE, a * .55);
  const mark = ramp(P, at('page', .3), at('page', .85));
  const mx = nx + nw * .78, my = ny + nh * .8;
  pgBox(mx, my, nw * .18, fs(4), '#e8b34b', a * mark * .6);
  ctx.globalAlpha = a * mark; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.strokeRect(mx, my, nw * .18, fs(4)); ctx.globalAlpha = 1;
  text('11', mx + nw * .09, my + fs(3.4), { size: 3, align: 'center', fill: RED, a: a * mark });
  text('A SHORT ITEM ON PAGE 11', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('PUBLIC INDIFFERENCE', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE MARGINS', fs(3), fs(4.5), { size: 3, a });
}
function sCarob(P) {
  const a = win(P, at('carob', 0), at('carob', .25), at('tag', 0), at('tag', .25)); if (a <= 0) return;
  pgBg('#3d3424', '#221a10');
  pgTree(cw * .5, chh * .84, fs(7), OLIVE, a);
  const drop = ramp(P, at('carob', .25), at('carob', .9));
  for (let i = 0; i < 8; i++) {
    const t = clamp(drop * 1.5 - i * .08, 0, 1); if (t <= 0) continue;
    const x = cw * (.38 + (i % 4) * .08), y = chh * (.5 + t * .3);
    pgBox(x, y, fs(.6), fs(1.8), '#6e4f36', a * t);
  }
  pgFigure(cw * .4, chh * .86, fs(1.5), PALE, a);
  pgFigure(cw * .6, chh * .86, fs(1.5), PALE, a);
  text('COLLECTING CAROB FRUIT', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('NOT COLLECTING LAUNCHERS', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE FIRST TWO', fs(3), fs(4.5), { size: 3, a });
}
function sTag(P) {
  const a = win(P, at('tag', 0), at('tag', .25), at('collectors', 0), at('collectors', .25)); if (a <= 0) return;
  pgBg('#3d3424', '#221a10');
  const chase = ramp(P, at('tag', .2), at('tag', .9));
  const offs = [0, .18, .36];
  for (let i = 0; i < 3; i++) {
    const x = cw * (.18 + .5 * clamp(chase * 1.3 - offs[i], 0, 1));
    pgFigure(x, chh * (.78 + (i % 2) * .04), fs(1.5), PALE, a);
    pgLine(x - fs(1), chh * .72, x - fs(2.4), chh * .66, PALE, a * .7, 2.5);
  }
  text('PLAYING TAG', cw / 2, chh * .22, { size: 3.2, align: 'center', fill: PALE, a });
  text('BY THE ARMY\'S OWN INVESTIGATION', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE NEXT THREE', fs(3), fs(4.5), { size: 3, a });
}
function sCollectors(P) {
  const a = win(P, at('collectors', 0), at('collectors', .25), at('restraint', 0), at('restraint', .25)); if (a <= 0) return;
  pgBg('#26221e', DEEP);
  pgLauncher(cw * .3, chh * .78, fs(3), STONE, a);
  pgFigure(cw * .42, chh * .82, fs(1.5), PALE, a);
  pgFigure(cw * .52, chh * .82, fs(1.5), PALE, a * .9);
  const aim = ramp(P, at('collectors', .25), at('collectors', .85));
  ring(cw * .47, chh * .7, fs(3.5), RED, 2.5, a * aim);
  pgLine(cw * .47 - fs(5), chh * .7, cw * .47 + fs(5), chh * .7, RED, a * aim, 2);
  pgLine(cw * .47, chh * .7 - fs(5), cw * .47, chh * .7 + fs(5), RED, a * aim, 2);
  text('FIGURES IT CONSIDERS SUSPICIOUS', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('IN FULL KNOWLEDGE THEY MAY BE CHILDREN', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('LAUNCHER COLLECTORS', fs(3), fs(4.5), { size: 3, a });
}
function sRestraint(P) {
  const a = win(P, at('restraint', 0), at('restraint', .25), at('vengeance', 0), at('vengeance', .25)); if (a <= 0) return;
  pgBg('#2c2620', DEEP);
  const stop = ramp(P, at('restraint', .25), at('restraint', .8));
  pgLine(cw * .2, chh * .6, cw * (.2 + .25 * stop), chh * .6, PALE, a, 6);
  pgBox(cw * .47, chh * .44, fs(1.6), chh * .34, '#e8b34b', a * stop);
  pgFigure(cw * .66, chh * .8, fs(1.5), PALE, a);
  text('?', cw * .66, chh * .44, { size: 5, align: 'center', fill: '#e8b34b', a });
  text('IS IT PERMISSIBLE?', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('THE RULES SHOULD HAVE CHANGED', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('RESTRAINT', fs(3), fs(4.5), { size: 3, a });
}
function sVengeance(P) {
  const a = win(P, at('vengeance', 0), at('vengeance', .25), at('context', 0), at('context', .25)); if (a <= 0) return;
  pgBg('#2a1c16', DEEP);
  const arc = ramp(P, at('vengeance', .2), at('vengeance', .85));
  for (let k = 0; k < 3; k++) {
    const t = clamp(arc * 1.4 - k * .25, 0, 1); if (t <= 0) continue;
    const rx = cw * (.2 + .55 * t), ry = chh * (.72 - .5 * t * (1 - t) * 2);
    dot(rx, ry, fs(1), '#e8b34b', a * t);
    pgLine(cw * .2, chh * .72, rx, ry, '#e8b34b', a * t * .4, 1.5);
  }
  pgLauncher(cw * .2, chh * .78, fs(2.4), STONE, a);
  text('THE QASSAMS HAVE NOT STOPPED', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('VENGEANCE AND PUNISHMENT', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE CONCLUSION', fs(3), fs(4.5), { size: 3, a });
}
function sContext(P) {
  const a = win(P, at('context', 0), at('context', .25), at('ceasefire', 0), at('ceasefire', .25)); if (a <= 0) return;
  pgBg('#33241c', DEEP);
  const steps = ['ASSASSINATION', '→', 'QASSAMS', '→', 'ASSASSINATION'];
  for (let i = 0; i < steps.length; i++) {
    const t = ramp(P, at('context', .15 + i * .12), at('context', .3 + i * .12)); if (t <= 0) continue;
    const x = cw * (.16 + i * .17);
    if (steps[i] === '→') { text('→', x, chh * .55, { size: 3.5, align: 'center', fill: '#e8b34b', a: a * t }); }
    else {
      pgBox(x - cw * .075, chh * .44, cw * .15, fs(5), i % 2 ? TERRA : '#4a5058', a * t);
      text(steps[i], x, chh * .44 + fs(3.6), { size: 2, align: 'center', fill: PALE, a: a * t });
    }
  }
  const loop = ramp(P, at('context', .7), at('context', .95));
  pgLine(cw * .85, chh * .62, cw * .85, chh * .74, '#e8b34b', a * loop, 2.5);
  pgLine(cw * .85, chh * .74, cw * .16, chh * .74, '#e8b34b', a * loop, 2.5);
  pgLine(cw * .16, chh * .74, cw * .16, chh * .62, '#e8b34b', a * loop, 2.5);
  text('THE QASSAMS HAVE A CONTEXT', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('BARAK · ASHKENAZI · THE REINS LOOSENED', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('WHO STARTED IT?', fs(3), fs(4.5), { size: 3, a });
}
function sCeasefire(P) {
  const a = ramp(P, at('ceasefire', 0), at('ceasefire', .3)); if (a <= 0) return;
  pgBg('#2a2d26', DEEP);
  pgLauncher(cw * .3, chh * .78, fs(2.6), STONE, a * .6);
  pgLine(cw * .2, chh * .66, cw * .42, chh * .84, RED, a, 3.5);
  pgLine(cw * .42, chh * .66, cw * .2, chh * .84, RED, a, 3.5);
  const paper = ramp(P, at('ceasefire', .3), at('ceasefire', .85));
  pgBox(cw * .58, chh * .4, cw * .24, chh * .36, PALE, a * paper);
  for (let i = 0; i < 4; i++) pgBox(cw * .6, chh * .46 + i * fs(3), cw * .2, fs(.9), STONE, a * paper * .7);
  pgLine(cw * .6, chh * .68, cw * .74, chh * .68, TERRA, a * paper, 2.5);
  text('EVERY LAUNCHER CAN BE REPLACED', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('THE ONLY WAY: A CEASE-FIRE', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('AND IT IS POSSIBLE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sFive(P); sPage(P); sCarob(P); sTag(P); sCollectors(P);
  sRestraint(P); sVengeance(P); sContext(P); sCeasefire(P);
  paperTop(.6);
});
