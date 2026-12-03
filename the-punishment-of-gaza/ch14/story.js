/* story.js — The Punishment of Gaza, "13. A Minister of War": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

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

function sDisappointment(P) {
  const a = win(P, at('disappointment', 0), at('disappointment', .25), at('bethlehem', 0), at('bethlehem', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgBox(cw * .12, chh * .58, cw * .3, chh * .07, '#8a6f4d', a);
  text('PEACE TABLE', cw * .27, chh * .72, { size: 2.3, align: 'center', fill: OLIVE, a });
  pgBox(cw * .6, chh * .36, cw * .28, chh * .3, STONE, a * .6);
  text('WAR MAP', cw * .74, chh * .72, { size: 2.3, align: 'center', fill: RED, a });
  const slide = ramp(P, at('disappointment', .2), at('disappointment', .85));
  pgFigure(cw * (.27 + .47 * slide), chh * .58, fs(2.6), TERRA, a);
  text('MARCH 2008 · EHUD BARAK', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('A BITTER DISAPPOINTMENT', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE MINISTER', fs(3), fs(4.5), { size: 3, a });
}
function sBethlehem(P) {
  const a = win(P, at('bethlehem', 0), at('bethlehem', .25), at('lull', 0), at('lull', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgHouse(cw * .1, chh * .52, cw * .2, chh * .24, PALE, a);
  pgHouse(cw * .72, chh * .52, cw * .2, chh * .24, PALE, a);
  pgBox(cw * .42, chh * .66, cw * .16, chh * .1, '#4a5058', a);
  dot(cw * .46, chh * .78, fs(1.2), DEEP, a); dot(cw * .54, chh * .78, fs(1.2), DEEP, a);
  const flash = ramp(P, at('bethlehem', .4), at('bethlehem', .6)) * (1 - ramp(P, at('bethlehem', .7), at('bethlehem', .95)));
  dot(cw * .5, chh * .68, fs(4), '#e8b34b', a * flash);
  ctx.globalAlpha = a * flash; ctx.strokeStyle = '#e07b2e'; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    ctx.moveTo(cw * .5, chh * .68);
    ctx.lineTo(cw * .5 + Math.cos(ang) * fs(3.4), chh * .68 + Math.sin(ang) * fs(3.4));
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('TRANQUIL BETHLEHEM', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('JUST TO REKINDLE THE FIRE', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE ASSASSINATION', fs(3), fs(4.5), { size: 3, a });
}
function sLull(P) {
  const a = win(P, at('lull', 0), at('lull', .25), at('revenge', 0), at('revenge', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  dot(cw * .82, chh * .2, fs(3.2), '#e8b34b', a);
  pgHill(cw * .3, chh * .86, cw * .7, chh * .16, STONE, a * .6);
  pgHill(cw * .78, chh * .86, cw * .55, chh * .12, STONE, a * .45);
  const arc = ramp(P, at('lull', .3), at('lull', .85));
  ctx.globalAlpha = a * arc; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.setLineDash([7, 5]); ctx.beginPath();
  ctx.moveTo(cw * .18, chh * .78);
  ctx.quadraticCurveTo(cw * .5, chh * .2, cw * (.18 + .64 * arc), chh * (.78 - .5 * arc * (1 - arc) * 2));
  ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  pgBox(cw * .68, chh * .52, cw * .14, chh * .24, '#8a6f4d', a);
  text('CLOSED', cw * .75, chh * .66, { size: 2.1, align: 'center', fill: PALE, a });
  text('IF THERE IS A LULL...', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('...HE ENSURES THE FIRE RESUMES', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE LULL', fs(3), fs(4.5), { size: 3, a });
}
function sRevenge(P) {
  const a = win(P, at('revenge', 0), at('revenge', .25), at('op', 0), at('op', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgBox(cw * .18, chh * .26, cw * .64, chh * .2, '#ffffff', a);
  text('"SEARCH AND DESTROY"', cw * .5, chh * .34, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('MURDERERS WITH JEWISH BLOOD ON THEIR HANDS', cw * .5, chh * .4, { size: 2, align: 'center', fill: '#3a3a32', a });
  const bag = ramp(P, at('revenge', .3), at('revenge', .8));
  ctx.globalAlpha = a * bag; ctx.fillStyle = DEEP; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .72, cw * .16, chh * .07, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  text('2006 HIGH COURT: NO KILLING TO AVENGE', cw / 2, chh * .9, { size: 2.5, align: 'center', fill: RED, a });
  text('HE TALKS AND THINKS ONLY OF REVENGE', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  chip('THE BOAST', fs(3), fs(4.5), { size: 3, a });
}
function sOp(P) {
  const a = win(P, at('op', 0), at('op', .25), at('ticking', 0), at('ticking', .25)); if (a <= 0) return;
  pgBg('#2a3138', DEEP);
  const arrow = ramp(P, at('op', .15), at('op', .6));
  pgLine(cw * .16, chh * .4, cw * (.16 + .5 * arrow), chh * .4, RED, a, 6);
  ctx.globalAlpha = a * arrow; ctx.fillStyle = RED; ctx.beginPath();
  ctx.moveTo(cw * (.16 + .5 * arrow), chh * .4);
  ctx.lineTo(cw * (.1 + .5 * arrow), chh * .34); ctx.lineTo(cw * (.1 + .5 * arrow), chh * .46); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  const count = ramp(P, at('op', .4), at('op', .9));
  text('120', cw * .36, chh * .68, { size: 6, align: 'center', fill: PALE, a: a * count });
  text('KILLED', cw * .36, chh * .76, { size: 2.5, align: 'center', fill: PALE, a: a * count });
  text('0', cw * .66, chh * .68, { size: 6, align: 'center', fill: '#e8b34b', a: a * count });
  text('RESULTS', cw * .66, chh * .76, { size: 2.5, align: 'center', fill: '#e8b34b', a: a * count });
  text('THE FAILED GAZA OPERATION', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('HAMAS TALKED CEASEFIRE · ISRAEL REFUSED', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('THE OPERATION', fs(3), fs(4.5), { size: 3, a });
}
function sTicking(P) {
  const a = win(P, at('ticking', 0), at('ticking', .25), at('silence', 0), at('silence', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  const fade = ramp(P, at('ticking', .25), at('ticking', .8));
  ring(cw * .36, chh * .5, fs(5), DEEP, 3, a * (1 - fade * .8));
  pgLine(cw * .36, chh * .5, cw * .36, chh * .42, DEEP, a * (1 - fade * .8), 3);
  pgLine(cw * .36, chh * .5, cw * .4, chh * .53, DEEP, a * (1 - fade * .8), 3);
  text('"TICKING BOMBS"', cw * .36, chh * .72, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  pgBox(cw * .6, chh * .62, cw * .18, chh * .1, '#4a5058', a);
  dot(cw * .64, chh * .74, fs(1.2), DEEP, a); dot(cw * .74, chh * .74, fs(1.2), DEEP, a);
  pgFigure(cw * .69, chh * .6, fs(1.6), TERRA, a * fade);
  text('RETIRED, IN HIS CAR', cw * .69, chh * .84, { size: 2.3, align: 'center', fill: RED, a: a * fade });
  text('THE DEBATE IS OVER', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('EXECUTED WITHOUT TRIAL, NOT ARRESTED', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('NO LONGER TICKING', fs(3), fs(4.5), { size: 3, a });
}
function sSilence(P) {
  const a = win(P, at('silence', 0), at('silence', .25), at('blame', 0), at('blame', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('silence', .1 + i * .08), at('silence', .3 + i * .08)); if (t <= 0) continue;
    const x = cw * (.14 + i * .11);
    pgFigure(x, chh * .8, fs(1.9), STONE, a * t);
    pgLine(x - fs(.6), chh * .62, x + fs(.6), chh * .62, DEEP, a * t, 2.5);
  }
  pgFigure(cw * .9, chh * .8, fs(2.4), TERRA, a);
  pgLine(cw * .9, chh * .64, cw * .97, chh * .56, TERRA, a, 4);
  text('THE PARTY SAYS NOTHING', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('AND THE PRIME MINISTER DOES NOT RESTRAIN HIM', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE ABOMINABLE SILENCE', fs(3), fs(4.5), { size: 3, a });
}
function sBlame(P) {
  const a = win(P, at('blame', 0), at('blame', .25), at('hope', 0), at('hope', .25)); if (a <= 0) return;
  pgBg('#3a2f28', DEEP);
  const spread = ramp(P, at('blame', .2), at('blame', .9));
  for (let i = 0; i < 9; i++) {
    const x = cw * (.12 + i * .095);
    const f = spread * (1 - i * .06); if (f <= 0) continue;
    ctx.globalAlpha = a * f; ctx.fillStyle = '#e07b2e'; ctx.beginPath();
    ctx.moveTo(x - fs(1.3), chh * .62); ctx.lineTo(x, chh * .62 - fs(3.4) * f); ctx.lineTo(x + fs(1.3), chh * .62); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  pgBox(0, chh * .62, cw, chh * .04, '#0d0908', a);
  for (let i = 0; i < 5; i++) pgFigure(cw * (.2 + i * .15), chh * .86, fs(1.7), PALE, a * .8);
  text('WHEN THE CONFLAGRATION BEGINS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('NONE OF THEM FREE FROM BLAME', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('FULL PARTICIPANTS', fs(3), fs(4.5), { size: 3, a });
}
function sHope(P) {
  const a = ramp(P, at('hope', 0), at('hope', .3)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  pgBox(0, chh * .82, cw, chh * .18, '#0d0908', a);
  const wilt = ramp(P, at('hope', .3), at('hope', .9));
  pgLine(cw * .42, chh * .82, cw * (.42 + .04 * wilt), chh * (.58 + .1 * wilt), OLIVE, a, 3);
  dot(cw * (.42 + .04 * wilt), chh * (.56 + .1 * wilt), fs(1.4), OLIVE, a * (1 - wilt * .5));
  dot(cw * (.38 + .04 * wilt), chh * (.62 + .1 * wilt), fs(1), OLIVE, a * (1 - wilt * .5));
  const walk = ramp(P, at('hope', .2), at('hope', .9));
  pgFigure(cw * (.55 + .3 * walk), chh * .84, fs(2.2), PALE, a * (1 - walk * .6));
  text('THERE USED TO BE HOPE', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('AND NO ONE DID A THING', cw / 2, chh * .95, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE SABOTAGED HOPE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sDisappointment(P); sBethlehem(P); sLull(P); sRevenge(P); sOp(P);
  sTicking(P); sSilence(P); sBlame(P); sHope(P);
  paperTop(.6);
});
