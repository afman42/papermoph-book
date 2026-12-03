/* story.js — The Punishment of Gaza, column 32 "We've Won Nothing, Lost Everything": one scene per step, drawn from P alone. */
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
function pgGrave(x, y, s, a) {
  pgBox(x - s * .4, y - s, s * .8, s, STONE, a);
  ctx.globalAlpha = a; ctx.fillStyle = STONE; ctx.beginPath();
  ctx.arc(x, y - s, s * .4, Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
}

function sVain(P) {
  const a = win(P, at('vain', 0), at('vain', .25), at('graves', 0), at('graves', .25)); if (a <= 0) return;
  pgBg('#d9d3c4', SAND);
  const march = ramp(P, at('vain', .15), at('vain', .9));
  pgLine(cw * .7, chh * .3, cw * .7, chh * .82, '#5a544a', a, 3);
  for (let i = 0; i < 5; i++) {
    const x = cw * (.18 + i * .1 + .16 * march);
    pgFigure(x, chh * .8, fs(2.2), OLIVE, a);
    pgLine(x - fs(1), chh * .68, x + fs(1), chh * .68, OLIVE, a, 2.5);
  }
  pgBox(0, chh * .82, cw, chh * .18, STONE, a * .5);
  text('THE LAST SOLDIER RETURNS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THEY ALL WENT IN VAIN', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('JANUARY 22, 2009', fs(3), fs(4.5), { size: 3, a });
}
function sGraves(P) {
  const a = win(P, at('graves', 0), at('graves', .25), at('rockets', 0), at('rockets', .25)); if (a <= 0) return;
  pgBg('#2a2019', DEEP);
  dot(cw * .85, chh * .18, fs(2.6), PALE, a * .9);
  pgHill(cw * .3, chh * .92, cw * .7, chh * .14, '#3a2f28', a);
  pgHill(cw * .78, chh * .92, cw * .6, chh * .11, '#33291f', a);
  for (let i = 0; i < 8; i++) {
    const t = ramp(P, at('graves', .15 + i * .07), at('graves', .3 + i * .07)); if (t <= 0) continue;
    const small = i % 3 === 1;
    pgGrave(cw * (.12 + i * .11), chh * .84, fs(small ? 1.6 : 2.6), a * t);
  }
  text('HUNDREDS OF GRAVES', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('SOME OF THEM VERY SMALL', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('WHAT WAS GAINED', fs(3), fs(4.5), { size: 3, a });
}
function sRockets(P) {
  const a = win(P, at('rockets', 0), at('rockets', .25), at('smuggling', 0), at('smuggling', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  pgBox(0, chh * .8, cw, chh * .2, '#3a4149', a);
  const fire = ramp(P, at('rockets', .15), at('rockets', .9));
  for (let i = 0; i < 4; i++) {
    const t = clamp(fire * 4 - i, 0, 1); if (t <= 0) continue;
    const x = cw * (.16 + i * .16);
    pgLine(x, chh * .8, x + cw * .1 * t, chh * (.8 - .45 * t), RED, a * t, 3);
    dot(x + cw * .1 * t, chh * (.8 - .45 * t), fs(1.1), AMBER, a * t);
  }
  pgHouse(cw * .78, chh * .66, cw * .13, chh * .14, '#4a5058', a);
  text('GOAL ONE: STOP THE QASSAMS', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('FIRED UNTIL THE LAST DAY · 1,000 REMAIN', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: AMBER, a });
  chip('GOAL ONE — MISSED', fs(3), fs(4.5), { size: 3, a });
}
function sSmuggling(P) {
  const a = win(P, at('smuggling', 0), at('smuggling', .25), at('deterrence', 0), at('deterrence', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgBox(0, chh * .55, cw, chh * .45, '#8a6f4d', a * .55);
  pgLine(0, chh * .55, cw, chh * .55, '#5a4632', a, 3);
  pgLine(cw * .5, chh * .3, cw * .5, chh * .55, RED, a, 3);
  text('BORDER', cw * .5, chh * .26, { size: 2.4, align: 'center', fill: RED, a });
  const flow = ramp(P, at('smuggling', .15), at('smuggling', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = '#5a4632'; ctx.lineWidth = fs(2.2); ctx.beginPath();
  ctx.moveTo(cw * .12, chh * .72); ctx.quadraticCurveTo(cw * .5, chh * .88, cw * .88, chh * .72); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) {
    const t = clamp(flow * 3 - i, 0, 1); if (t <= 0) continue;
    dot(cw * (.16 + .2 * t + i * .2), chh * (.74 + .06 * t), fs(1.3), i === 2 ? RED : AMBER, a * t);
  }
  text('MOSTLY FOOD · CRUDE WEAPONS', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: TERRA, a });
  text('GOAL TWO: STOP THE SMUGGLING', cw / 2, chh * .15, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('BACK WITHIN TWO MONTHS', cw / 2, chh * .4, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  chip('GOAL TWO — MISSED', fs(3), fs(4.5), { size: 3, a });
}
function sDeterrence(P) {
  const a = win(P, at('deterrence', 0), at('deterrence', .25), at('training', 0), at('training', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  const cx = cw * .42;
  pgLine(cx, chh * .36, cx, chh * .82, '#5a4632', a, 4);
  pgLine(cx - cw * .12, chh * .46, cx + cw * .12, chh * .46, '#5a4632', a, 3);
  dot(cx, chh * .32, fs(2), AMBER, a);
  pgBox(cx - cw * .07, chh * .42, cw * .14, chh * .2, '#b8a888', a);
  const pass = ramp(P, at('deterrence', .2), at('deterrence', .85));
  pgLine(cw * (.7 - .1 * pass), chh * .82, cw * (.7 + .12 * pass), chh * (.82 - .4 * pass), RED, a, 3);
  dot(cw * (.7 + .12 * pass), chh * (.82 - .4 * pass), fs(1), RED, a);
  pgFigure(cw * .82, chh * .86, fs(2), TERRA, a);
  text('GOAL THREE: DETERRENCE', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('DETERRENCE, MY FOOT', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('GOAL THREE — DUBIOUS', fs(3), fs(4.5), { size: 3, a });
}
function sTraining(P) {
  const a = win(P, at('training', 0), at('training', .25), at('david', 0), at('david', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  const fly = ramp(P, at('training', .15), at('training', .9));
  const px = cw * (.15 + .55 * fly), py = chh * (.34 - .08 * fly);
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath();
  ctx.moveTo(px, py); ctx.lineTo(px + cw * .1, py + fs(1)); ctx.lineTo(px, py + fs(2)); ctx.lineTo(px - cw * .04, py + fs(1)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  pgLine(cw * .15, chh * .36, px, py + fs(1), SKYBLUE, a * .6, 2);
  for (let i = 0; i < 4; i++) pgFigure(cw * (.2 + i * .13), chh * .84, fs(2.2), OLIVE, a);
  text('TRAINING MISSIONS', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('"MILITARY ACHIEVEMENT"? RIDICULOUS', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: AMBER, a });
  chip('THE UNDECLARED GOAL', fs(3), fs(4.5), { size: 3, a });
}
function sDavid(P) {
  const a = win(P, at('david', 0), at('david', .25), at('moderate', 0), at('moderate', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgHill(cw * .3, chh * .9, cw * .6, chh * .12, STONE, a * .5);
  pgHill(cw * .78, chh * .9, cw * .55, chh * .1, STONE, a * .4);
  pgFigure(cw * .28, chh * .84, fs(2), TERRA, a);
  const sling = ramp(P, at('david', .3), at('david', .8));
  pgLine(cw * .28, chh * .7, cw * (.28 + .3 * sling), chh * (.7 - .2 * sling), RED, a, 2.5);
  dot(cw * (.28 + .3 * sling), chh * (.7 - .2 * sling), fs(.8), RED, a);
  pgFigure(cw * .76, chh * .86, fs(6.5), OLIVE, a);
  text('DAVID', cw * .28, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  text('GOLIATH', cw * .76, chh * .92, { size: 2.6, align: 'center', fill: OLIVE, a });
  text('NO DOUBT WHO WAS WHO', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  chip('HAMAS NOT WEAKENED', fs(3), fs(4.5), { size: 3, a });
}
function sModerate(P) {
  const a = win(P, at('moderate', 0), at('moderate', .25), at('image', 0), at('image', .25)); if (a <= 0) return;
  pgBg('#d9d3c4', '#b8b0a0');
  const cx = cw * .5, cy = chh * .52;
  ring(cx, cy, fs(9), '#5a544a', 3, a);
  const swing = ramp(P, at('moderate', .2), at('moderate', .85));
  const ang = Math.PI * (-.5 + .75 * swing);
  pgLine(cx, cy, cx + Math.cos(ang) * fs(7.5), cy + Math.sin(ang) * fs(7.5), RED, a, 4);
  dot(cx, cy, fs(1.4), DEEP, a);
  text('MODERATE', cx, cy - fs(11), { size: 2.4, align: 'center', fill: OLIVE, a });
  text('RESISTANCE', cx + fs(10), cy + fs(6), { size: 2.4, align: 'center', fill: RED, a });
  for (let i = 0; i < 4; i++) pgFigure(cw * (.16 + i * .22), chh * .92, fs(1.8), TERRA, a);
  text('THE POPULATION WILL NOT TURN MODERATE', cw / 2, chh * .15, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  chip('THE MOOD SWINGS', fs(3), fs(4.5), { size: 3, a });
}
function sImage(P) {
  const a = win(P, at('image', 0), at('image', .25), at('polls', 0), at('polls', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  const fade = ramp(P, at('image', .25), at('image', .85));
  pgBox(cw * .3, chh * .28, cw * .4, chh * .3, PALE, a * (1 - fade * .7));
  for (let i = 0; i < 3; i++) pgFigure(cw * (.4 + i * .1), chh * .52, fs(2), DEEP, a * (1 - fade * .7));
  text('PHOTO-OP', cw / 2, chh * .64, { size: 2.4, align: 'center', fill: PALE, a: a * (1 - fade * .7) });
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('image', .3 + i * .1), at('image', .45 + i * .1)); if (t <= 0) continue;
    const x = cw * (.14 + i * .18), y = chh * .86;
    dot(x - fs(1), y, fs(.9), PALE, a * t); dot(x + fs(1), y, fs(.9), PALE, a * t);
    dot(x - fs(1), y, fs(.4), DEEP, a * t); dot(x + fs(1), y, fs(.4), DEEP, a * t);
  }
  text('THE WHOLE WORLD SAW — AND WAS SHOCKED', cw / 2, chh * .15, { size: 2.6, align: 'center', fill: PALE, a });
  text('THE INVESTIGATIONS ARE ON THEIR WAY', cw / 2, chh * .96, { size: 2.5, align: 'center', fill: AMBER, a });
  chip('ISRAEL\'S IMAGE', fs(3), fs(4.5), { size: 3, a });
}
function sPolls(P) {
  const a = ramp(P, at('polls', 0), at('polls', .3)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  const gx = cw * .16, gy = chh * .78, gw = cw * .68, gh = chh * .5;
  pgLine(gx, gy, gx + gw, gy, '#5a544a', a, 3);
  pgLine(gx, gy, gx, gy - gh, '#5a544a', a, 3);
  const rise = ramp(P, at('polls', .2), at('polls', .9));
  const pts = [[0, .25], [.25, .3], [.5, .45], [.75, .65], [1, .9]];
  ctx.globalAlpha = a; ctx.strokeStyle = TERRA; ctx.lineWidth = 4; ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const t = clamp(rise * (pts.length - 1) - (i - 1), 0, 1);
    const x = gx + gw * pts[i][0], y = gy - gh * pts[i][1];
    if (i === 0) ctx.moveTo(x, y); else if (t > 0) ctx.lineTo(x, y);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('NETANYAHU', gx + gw * .85, gy - gh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  text('WHAT WAS ACHIEVED?', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('BECAUSE WE COULD NOT GET ENOUGH OF THE WAR', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sVain(P); sGraves(P); sRockets(P); sSmuggling(P); sDeterrence(P); sTraining(P);
  sDavid(P); sModerate(P); sImage(P); sPolls(P);
  paperTop(.6);
});
