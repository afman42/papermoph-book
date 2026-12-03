/* story.js — The Punishment of Gaza, ch24 "And There Lie the Bodies": one scene per step, drawn from P alone. */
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
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgPipe(x1, y1, x2, y2, a, t) {
  const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - chh * .14;
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 7; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.quadraticCurveTo(mx, my, x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * t; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.quadraticCurveTo(mx, my, lerp(x1, x2, t), lerp(y1, y2, t) - chh * .14 * Math.sin(Math.PI * t) * .5); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgBody(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.6, y - s * .35, s * 3.2, s * .7); ctx.globalAlpha = 1;
  dot(x - s * 1.9, y, s * .4, col, a);
}

function sPipeline(P) {
  const a = win(P, at('pipeline', 0), at('pipeline', .25), at('failing', 0), at('failing', .25)); if (a <= 0) return;
  pgBg('#33241e', DEEP);
  const t = ramp(P, at('pipeline', .2), at('pipeline', .85));
  pgPipe(cw * .14, chh * .62, cw * .86, chh * .62, a, t);
  text('HAIFA', cw * .14, chh * .74, { size: 2.5, align: 'center', fill: PALE, a });
  text('EILAT', cw * .86, chh * .74, { size: 2.5, align: 'center', fill: PALE, a });
  pgFigure(cw * .5, chh * .9, fs(2.4), PALE, a);
  text('PROFESSOR HANANI\'S TEST', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('"NONE OF YOU ASKED WHY"', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE BLOOD PIPELINE', fs(3), fs(4.5), { size: 3, a });
}
function sFailing(P) {
  const a = win(P, at('failing', 0), at('failing', .25), at('acceptable', 0), at('acceptable', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const t = ramp(P, at('failing', .2), at('failing', .85));
  pgPipe(cw * .1, chh * .58, cw * .9, chh * .58, a, t);
  text('?', cw * .5, chh * .34, { size: 7, align: 'center', fill: '#e8b34b', a: a * t });
  text('WHOSE BLOOD? WHY?', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: PALE, a: a * t });
  text('FAILING THE TEST', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('EVERYTHING IS PERMITTED', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: RED, a });
  chip('JANUARY 5, 2009', fs(3), fs(4.5), { size: 3, a });
}
function sAcceptable(P) {
  const a = win(P, at('acceptable', 0), at('acceptable', .25), at('shehadeh', 0), at('shehadeh', .25)); if (a <= 0) return;
  pgBg('#2c201b', DEEP);
  const items = [['GHAYAN: 20 UNCOUNTED', 'ACCEPTABLE'], ['POLICE GRADUATION', 'ACCEPTABLE'], ['FIVE LITTLE SISTERS', 'ALLOWED']];
  for (let i = 0; i < items.length; i++) {
    const t = ramp(P, at('acceptable', .15 + i * .18), at('acceptable', .35 + i * .18)); if (t <= 0) continue;
    const y = chh * (.36 + i * .16);
    pgBox(cw * .12, y - fs(1.9), cw * .5, fs(3.6), '#453228', a * t);
    text(items[i][0], cw * .37, y + fs(.7), { size: 2.4, align: 'center', fill: PALE, a: a * t });
    text(items[i][1], cw * .78, y + fs(.7), { size: 2.5, align: 'center', fill: RED, a: a * t });
  }
  text('NOBODY COUNTS THEM', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('"SMALL POTATOES"', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE LEDGER', fs(3), fs(4.5), { size: 3, a });
}
function sShehadeh(P) {
  const a = win(P, at('shehadeh', 0), at('shehadeh', .25), at('rows', 0), at('rows', .25)); if (a <= 0) return;
  pgBg('#33241e', DEEP);
  const t = ramp(P, at('shehadeh', .2), at('shehadeh', .85));
  text('JULY 2002', cw / 2, chh * .3, { size: 3.2, align: 'center', fill: PALE, a });
  text('15 WOMEN AND CHILDREN', cw / 2, chh * .44, { size: 2.9, align: 'center', fill: '#e8b34b', a: a * t });
  const flicker = 0.4 + 0.6 * Math.abs(Math.sin(t * Math.PI * 2));
  dot(cw * .5, chh * .66, fs(1.6), '#e8b34b', a * t * flicker);
  pgLine(cw * .5, chh * .7, cw * .5, chh * .8, STONE, a, 3);
  text('AT LEAST THEN, QUALMS WERE RAISED', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: PALE, a });
  chip('THE OLD DAYS', fs(3), fs(4.5), { size: 3, a });
}
function sRows(P) {
  const a = win(P, at('rows', 0), at('rows', .25), at('intellectuals', 0), at('intellectuals', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const t = ramp(P, at('rows', .2), at('rows', .95));
  for (let r = 0; r < 3; r++) {
    for (let i = 0; i < 5; i++) {
      const ti = ramp(P, at('rows', .15 + (r * 5 + i) * .04), at('rows', .3 + (r * 5 + i) * .04)); if (ti <= 0) continue;
      const s = fs(1.6) * (i === 2 ? .55 : 1);
      pgBody(cw * (.16 + i * .17), chh * (.42 + r * .16), s, '#8a7a68', a * ti);
    }
  }
  text('ROW UPON ROW', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: PALE, a });
  text('SOME OF THEM TINY', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE BODIES', fs(3), fs(4.5), { size: 3, a });
}
function sIntellectuals(P) {
  const a = win(P, at('intellectuals', 0), at('intellectuals', .25), at('revenge', 0), at('revenge', .25)); if (a <= 0) return;
  pgBg('#2c201b', DEEP);
  const voices = [['AMOS OZ', '"CEASE-FIRE NOW"'], ['DAVID GROSSMAN', '"HOLD YOUR FIRE"'], ['MEIR SHALEV', '"A PUNITIVE OPERATION"']];
  for (let i = 0; i < voices.length; i++) {
    const t = ramp(P, at('intellectuals', .15 + i * .18), at('intellectuals', .35 + i * .18)); if (t <= 0) continue;
    const x = cw * (.2 + i * .3);
    pgFigure(x, chh * .62, fs(2.2), PALE, a * t);
    text(voices[i][0], x, chh * .74, { size: 2.3, align: 'center', fill: PALE, a: a * t });
    text(voices[i][1], x, chh * .82, { size: 2.2, align: 'center', fill: '#e8b34b', a: a * t });
  }
  text('THE INTELLECTUALS SPEAK', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('NOT ONE WORD ON THE MORAL IMAGE', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: RED, a });
  chip('THE VOICES', fs(3), fs(4.5), { size: 3, a });
}
function sRevenge(P) {
  const a = win(P, at('revenge', 0), at('revenge', .25), at('questions', 0), at('questions', .25)); if (a <= 0) return;
  pgBg('#33241e', DEEP);
  const t = ramp(P, at('revenge', .2), at('revenge', .85));
  pgBox(cw * .22, chh * .32, cw * .56, chh * .3, '#453228', a);
  text('"DETERRENCE"', cw / 2, chh * .5, { size: 3.2, align: 'center', fill: PALE, a });
  pgLine(cw * .26, chh * .47, cw * .74, chh * .47, RED, a * t, 3);
  text('DISPROVEN IN LEBANON', cw / 2, chh * .74, { size: 2.7, align: 'center', fill: RED, a: a * t });
  text('HUNGRY FOR REVENGE', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('EVERYTHING RENDERED KOSHER', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE EXCUSE', fs(3), fs(4.5), { size: 3, a });
}
function sQuestions(P) {
  const a = win(P, at('questions', 0), at('questions', .25), at('reckoning', 0), at('reckoning', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const qs = ['WHICH ISRAEL STANDS BEFORE US?', 'WHAT OF ITS STANDING IN THE WORLD?', 'WHAT GOOD WILL EMERGE?'];
  for (let i = 0; i < qs.length; i++) {
    const t = ramp(P, at('questions', .15 + i * .2), at('questions', .35 + i * .2)); if (t <= 0) continue;
    text(qs[i], cw / 2, chh * (.4 + i * .15), { size: 2.6, align: 'center', fill: PALE, a: a * t });
  }
  text('IS THERE NOTHING THAT WILL STOP IT?', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  text('THE HATRED WE ARE SOWING', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE QUESTIONS', fs(3), fs(4.5), { size: 3, a });
}
function sReckoning(P) {
  const a = ramp(P, at('reckoning', 0), at('reckoning', .3)); if (a <= 0) return;
  pgBg('#1c1410', DEEP);
  const t = ramp(P, at('reckoning', .2), at('reckoning', .9));
  pgPipe(cw * .08, chh * .5, cw * .92, chh * .5, a, t);
  for (let i = 0; i < 4; i++) pgBody(cw * (.2 + i * .2), chh * .74, fs(1.5), '#8a7a68', a);
  text('NOBODY IS COMING TO THE RESCUE', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('THE PIPELINE IS COMPLETED', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#e8b34b', a });
}

scrollStory(P => {
  sPipeline(P); sFailing(P); sAcceptable(P); sShehadeh(P); sRows(P); sIntellectuals(P);
  sRevenge(P); sQuestions(P); sReckoning(P);
  paperTop(.6);
});
