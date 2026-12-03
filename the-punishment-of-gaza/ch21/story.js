/* story.js — The Punishment of Gaza, ch21 "Talk with Hamas": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function pgBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function pgBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function pgFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function pgHouse(x, y, w, h, col, a) {
  pgBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgArc(x1, y1, x2, y2, lift, col, a, t) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.setLineDash([6, 6]); ctx.beginPath();
  const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - lift;
  ctx.moveTo(x1, y1); ctx.quadraticCurveTo(mx, my, lerp(x1, x2, t), lerp(y1, y2, t) - lift * Math.sin(Math.PI * t) * .5); ctx.stroke();
  ctx.setLineDash([]); ctx.globalAlpha = 1;
}
function pgSea(a) {
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.fillRect(0, chh * .78, cw, chh * .22); ctx.globalAlpha = 1;
}

function sRockets(P) {
  const a = win(P, at('rockets', 0), at('rockets', .25), at('taboo', 0), at('taboo', .25)); if (a <= 0) return;
  pgBg('#3a2c26', DEEP);
  pgSea(a * .55);
  for (let i = 0; i < 5; i++) pgHouse(cw * (.06 + i * .09), chh * .62, cw * .07, chh * .12, '#5a4636', a);
  for (let i = 0; i < 3; i++) pgHouse(cw * (.74 + i * .09), chh * .62, cw * .07, chh * .12, '#5a4636', a);
  const t = ramp(P, at('rockets', .2), at('rockets', .85));
  pgArc(cw * .2, chh * .6, cw * .78, chh * .6, chh * .34, '#e8b34b', a, t);
  pgArc(cw * .3, chh * .6, cw * .84, chh * .6, chh * .26, '#e8b34b', a * .7, Math.max(0, t - .15));
  text('DECEMBER 21, 2008', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('NO MILITARY SOLUTION', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE SOUTH', fs(3), fs(4.5), { size: 3, a });
}
function sTaboo(P) {
  const a = win(P, at('taboo', 0), at('taboo', .25), at('authority', 0), at('authority', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const bx = cw * .2, by = chh * .32, bw = cw * .6, bh = chh * .3;
  pgBox(bx, by, bw, bh, '#3d2f28', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh); ctx.globalAlpha = 1;
  const t = ramp(P, at('taboo', .2), at('taboo', .6));
  text('WIDE-SCALE OPERATION?', cw / 2, chh * .5, { size: 3, align: 'center', fill: PALE, a: a * t });
  const t2 = ramp(P, at('taboo', .55), at('taboo', .9));
  text('TALK WITH HAMAS?', cw / 2, chh * .78, { size: 2.8, align: 'center', fill: '#e8b34b', a: a * t2 });
  text('THE ONLY DEBATE ALLOWED', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  chip('THE TABOO', fs(3), fs(4.5), { size: 3, a });
}
function sAuthority(P) {
  const a = win(P, at('authority', 0), at('authority', .25), at('theory', 0), at('theory', .25)); if (a <= 0) return;
  pgBg('#2c201b', DEEP);
  pgSea(a * .4);
  const t = ramp(P, at('authority', .2), at('authority', .8));
  for (let i = 0; i < 6; i++) pgHouse(cw * (.08 + i * .14), chh * .58, cw * .1, chh * .16 * t, '#6a5546', a * t);
  pgLine(cw * .5, chh * .3, cw * .5, chh * .58, STONE, a, 3);
  pgBox(cw * .5, chh * .3, cw * .12, chh * .08, OLIVE, a);
  ring(cw * .5, chh * .44, fs(9), STONE, 2, a * .35);
  text('AN ESTABLISHED AUTHORITY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('TWO YEARS OF SIEGE · NOT WEAKENED', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('GAZA', fs(3), fs(4.5), { size: 3, a });
}
function sTheory(P) {
  const a = win(P, at('theory', 0), at('theory', .25), at('excuses', 0), at('excuses', .25)); if (a <= 0) return;
  pgBg('#33241e', DEEP);
  const t = ramp(P, at('theory', .2), at('theory', .85));
  pgBox(cw * .14, chh * .3, cw * .3, chh * .34, '#4a382e', a);
  pgBox(cw * .56, chh * .3, cw * .3, chh * .34, '#4a382e', a);
  text('ABUSE', cw * .29, chh * .5, { size: 3, align: 'center', fill: PALE, a });
  text('LOYALTY?', cw * .71, chh * .5, { size: 3, align: 'center', fill: '#e8b34b', a: a * t });
  pgLine(cw * .44, chh * .47, cw * .56, chh * .47, RED, a, 3);
  pgLine(cw * .46, chh * .42, cw * .54, chh * .52, RED, a * t, 3);
  pgLine(cw * .54, chh * .42, cw * .46, chh * .52, RED, a * t, 3);
  text('A THEORY KNOWN TO BE FALSE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('PRACTICED ANYWAY', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE FALSE THEORY', fs(3), fs(4.5), { size: 3, a });
}
function sExcuses(P) {
  const a = win(P, at('excuses', 0), at('excuses', .25), at('eretz', 0), at('eretz', .25)); if (a <= 0) return;
  pgBg('#2c201b', DEEP);
  const items = ['NO RECOGNITION', 'FUNDAMENTALIST', 'THEY WILL REFUSE', 'ABBAS TOO WEAK'];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('excuses', .15 + i * .14), at('excuses', .35 + i * .14)); if (t <= 0) continue;
    const y = chh * (.34 + i * .13);
    pgBox(cw * .22, y - fs(1.8), cw * .56, fs(3.4), '#453228', a * t);
    text(items[i], cw / 2, y + fs(.6), { size: 2.6, align: 'center', fill: PALE, a: a * t });
    pgLine(cw * .24, y + fs(.4), cw * .76, y + fs(.4), RED, a * t, 2.5);
  }
  text('EVERY ARGUMENT DISSOLVES', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('WHAT HAVE WE GOT TO LOSE?', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE EXCUSES', fs(3), fs(4.5), { size: 3, a });
}
function sEretz(P) {
  const a = win(P, at('eretz', 0), at('eretz', .25), at('egypt', 0), at('egypt', .25)); if (a <= 0) return;
  pgBg('#3a2c26', DEEP);
  const t = ramp(P, at('eretz', .2), at('eretz', .85));
  pgLine(cw * .12, chh * .68, cw * .88, chh * .68, STONE, a, 3);
  pgBox(cw * .44, chh * .42, cw * .12, chh * .26, '#5a4636', a);
  pgLine(cw * .5, chh * .42, cw * .5, chh * .3, STONE, a, 2.5);
  dot(cw * .5, chh * .3, fs(.8), '#e8b34b', a);
  const px = lerp(cw * .14, cw * .86, t), py = chh * .3 - Math.sin(Math.PI * t) * chh * .12;
  dot(px, py, fs(1.2), PALE, a);
  pgLine(px - fs(2), py, px + fs(2), py, PALE, a, 2);
  pgFigure(cw * .34, chh * .88, fs(2.2), TERRA, a); pgFigure(cw * .66, chh * .88, fs(2.2), OLIVE, a);
  text('ON THE WAY TO ANKARA', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('STOP AT EREZ · INVITE HANIYEH', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE EREZ CROSSING', fs(3), fs(4.5), { size: 3, a });
}
function sEgypt(P) {
  const a = win(P, at('egypt', 0), at('egypt', .25), at('plo', 0), at('plo', .25)); if (a <= 0) return;
  pgBg('#2c201b', DEEP);
  pgFigure(cw * .18, chh * .62, fs(2.6), TERRA, a);
  pgFigure(cw * .82, chh * .62, fs(2.6), OLIVE, a);
  pgFigure(cw * .5, chh * .62, fs(2.6), STONE, a);
  const t = ramp(P, at('egypt', .2), at('egypt', .7));
  pgLine(cw * .24, chh * .5, cw * .44, chh * .5, SKYBLUE, a * t, 2.5);
  pgLine(cw * .56, chh * .5, cw * .76, chh * .5, SKYBLUE, a * t, 2.5);
  const t2 = ramp(P, at('egypt', .6), at('egypt', .95));
  pgArc(cw * .2, chh * .42, cw * .8, chh * .42, chh * .2, '#e8b34b', a * t2, t2);
  text('ALREADY NEGOTIATING — VIA EGYPT', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('WHY NOT DIRECTLY?', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THROUGH CAIRO', fs(3), fs(4.5), { size: 3, a });
}
function sPlo(P) {
  const a = win(P, at('plo', 0), at('plo', .25), at('offer', 0), at('offer', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const t = ramp(P, at('plo', .2), at('plo', .85));
  pgLine(cw * .1, chh * .62, cw * .9, chh * .62, STONE, a, 3);
  const marks = [['NO TALKS', .18], ['INTIFADA', .48], ['TALKS ANYWAY', .8]];
  for (let i = 0; i < marks.length; i++) {
    const ti = ramp(P, at('plo', .2 + i * .2), at('plo', .4 + i * .2)); if (ti <= 0) continue;
    const x = cw * marks[i][1];
    dot(x, chh * .62, fs(1.4), i === 2 ? '#e8b34b' : RED, a * ti);
    text(marks[i][0], x, chh * .74, { size: 2.4, align: 'center', fill: PALE, a: a * ti });
  }
  text('WE HAVE BEEN HERE BEFORE', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('REFUSAL BOUGHT ONLY AN INTIFADA', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE PLO LESSON', fs(3), fs(4.5), { size: 3, a });
}
function sOffer(P) {
  const a = win(P, at('offer', 0), at('offer', .25), at('call', 0), at('call', .25)); if (a <= 0) return;
  pgBg('#33241e', DEEP);
  const t = ramp(P, at('offer', .2), at('offer', .8));
  pgBox(cw * .16, chh * .3, cw * .26, chh * .36, '#453228', a);
  pgBox(cw * .58, chh * .3, cw * .26, chh * .36, '#453228', a);
  text('LIFT THE', cw * .29, chh * .44, { size: 2.6, align: 'center', fill: PALE, a });
  text('SIEGE', cw * .29, chh * .54, { size: 2.6, align: 'center', fill: PALE, a });
  text('LONG-TERM', cw * .71, chh * .44, { size: 2.6, align: 'center', fill: '#e8b34b', a: a * t });
  text('CALM', cw * .71, chh * .54, { size: 2.6, align: 'center', fill: '#e8b34b', a: a * t });
  pgLine(cw * .44, chh * .48, cw * .56, chh * .48, STONE, a, 3);
  dot(cw * .5, chh * .48, fs(1), STONE, a);
  text('THE UNTRIED OFFER', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('DIPLOMACY BEFORE BOMBS', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE OFFER', fs(3), fs(4.5), { size: 3, a });
}
function sCall(P) {
  const a = ramp(P, at('call', 0), at('call', .3)); if (a <= 0) return;
  pgBg('#2c201b', DEEP);
  const t = ramp(P, at('call', .2), at('call', .85));
  pgBox(cw * .36, chh * .26, cw * .28, chh * .5, '#453228', a);
  pgBox(cw * .39, chh * .3, cw * .1, chh * .42, '#e8b34b', a * t * .85);
  pgBox(cw * .51, chh * .3, cw * .1, chh * .42, '#e8b34b', a * t * .5);
  pgFigure(cw * .5, chh * .9, fs(2.2), PALE, a);
  text('BREAK THE TABOO', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: PALE, a });
  text('"HOW CAN WE BE SURE IF WE DON\'T TRY?"', cw / 2, chh * .97, { size: 2.5, align: 'center', fill: '#e8b34b', a });
}

scrollStory(P => {
  sRockets(P); sTaboo(P); sAuthority(P); sTheory(P); sExcuses(P); sEretz(P);
  sEgypt(P); sPlo(P); sOffer(P); sCall(P);
  paperTop(.6);
});
