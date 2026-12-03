/* story.js — The Case for Sanctions Against Israel, chapter 1 "Freedom in Our Lifetime": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#121a12', OLIVE = '#6b7c4a', TERRA = '#4a6b3a', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function csBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function csFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function csSeated(x, y, s, col, a) {
  dot(x, y - s * 1.1, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * .65, s * .7, s * .75);
  ctx.fillRect(x - s * .55, y + s * .05, s * 1.1, s * .3); ctx.globalAlpha = 1;
}
function csBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function csHouse(x, y, w, h, col, a) {
  csBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function csHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function csPillar(x, y, w, h, col, a, n) {
  csBox(x, y, w, h, col, a);
  csBox(x - w * .15, y - h * .08, w * 1.3, h * .08, col, a);
  text(String(n), x + w / 2, y + h * .55, { size: 4, align: 'center', fill: PALE, a });
}

function sGround(P) {
  const a = win(P, at('ground', 0), at('ground', .25), at('moment', 0), at('moment', .25)); if (a <= 0) return;
  csBg('#2a332a', DEEP);
  csBox(0, chh * .74, cw, chh * .26, '#3a443a', a);
  const sit = ramp(P, at('ground', .2), at('ground', .7));
  for (let i = 0; i < 4; i++) csSeated(cw * (.22 + i * .16), chh * (.78 + .02 * sit), fs(2.4), PALE, a);
  csFigure(cw * .86, chh * .8, fs(2.8), STONE, a);
  csLine(cw * .86, chh * .62, cw * .78, chh * .7, STONE, a, 3);
  text('A LIFE UNDER OCCUPATION', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('FORCED TO SIT ON COLD GROUND', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('MUSTAFA BARGHOUTHI', fs(3), fs(4.5), { size: 3, a });
}
function sMoment(P) {
  const a = win(P, at('moment', 0), at('moment', .25), at('choices', 0), at('choices', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const cx = cw * .5, cy = chh * .48, r = fs(9);
  ring(cx, cy, r, STONE, 4, a);
  dot(cx, cy, fs(.8), TERRA, a);
  const spin = ramp(P, at('moment', .15), at('moment', .9)) * Math.PI * 2;
  csLine(cx, cy, cx + Math.cos(spin - Math.PI / 2) * r * .7, cy + Math.sin(spin - Math.PI / 2) * r * .7, TERRA, a, 4);
  csLine(cx, cy, cx + Math.cos(spin * .5 - Math.PI / 2) * r * .5, cy + Math.sin(spin * .5 - Math.PI / 2) * r * .5, OLIVE, a, 4);
  text('?', cx + r + fs(3), cy - fs(3), { size: 6, align: 'center', fill: RED, a });
  text('"NOT TODAY IS THE MOMENT"', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('WHEN IS A GOOD TIME FOR FREEDOM?', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('SOLANA\'S MOMENT', fs(3), fs(4.5), { size: 3, a });
}
function sChoices(P) {
  const a = win(P, at('choices', 0), at('choices', .25), at('weakpoints', 0), at('weakpoints', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const open = ramp(P, at('choices', .2), at('choices', .8));
  csBox(cw * .1, chh * .34, cw * .34, chh * .4, STONE, a * .55);
  csBox(cw * .56, chh * .34, cw * .34, chh * .4, TERRA, a * (.35 + .65 * open));
  text('EVADE', cw * .27, chh * .56, { size: 3.4, align: 'center', fill: '#3a3a32', a });
  text('ENGAGE', cw * .73, chh * .56, { size: 3.4, align: 'center', fill: PALE, a });
  csFigure(cw * .73, chh * .86, fs(2.2), TERRA, a * open);
  text('TWO CHOICES ONLY', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ENGAGE — WITHOUT A CALL TO ARMS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE CHOICE', fs(3), fs(4.5), { size: 3, a });
}
function sWeakpoints(P) {
  const a = win(P, at('weakpoints', 0), at('weakpoints', .25), at('fragmented', 0), at('fragmented', .25)); if (a <= 0) return;
  csBg('#d9d3c4', SAND);
  const crack = ramp(P, at('weakpoints', .25), at('weakpoints', .9));
  csBox(cw * .28, chh * .3, cw * .44, chh * .48, '#6a6258', a);
  csLine(cw * .45, chh * .3, cw * .5, chh * (.45 + .1 * crack), PALE, a * crack, 3);
  csLine(cw * .5, chh * (.45 + .1 * crack), cw * .44, chh * (.6 + .12 * crack), PALE, a * crack, 3);
  csLine(cw * .58, chh * .3, cw * .55, chh * (.5 + .1 * crack), PALE, a * crack, 3);
  for (let i = 0; i < 5; i++) csFigure(cw * (.16 + i * .17), chh * .88, fs(1.9), OLIVE, a);
  text('TWO WEAK POINTS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('FORCE CANNOT IMPOSE A SOLUTION', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('STEADFASTNESS EXPOSES APARTHEID', fs(3), fs(4.5), { size: 3, a });
}
function sFragmented(P) {
  const a = win(P, at('fragmented', 0), at('fragmented', .25), at('resistance', 0), at('resistance', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  const join = ramp(P, at('fragmented', .3), at('fragmented', .9));
  const spots = [[.22, .42], [.5, .36], [.76, .44], [.34, .66], [.64, .68]];
  for (let i = 0; i < spots.length; i++) {
    const x = cw * spots[i][0], y = chh * spots[i][1];
    csBox(x - cw * .09, y - chh * .07, cw * .18, chh * .14, OLIVE, a * .45);
    dot(x, y, fs(1.4), TERRA, a);
  }
  csLine(cw * .22, chh * .42, cw * .5, chh * .36, TERRA, a * join, 2.5);
  csLine(cw * .5, chh * .36, cw * .76, chh * .44, TERRA, a * join, 2.5);
  csLine(cw * .34, chh * .66, cw * .64, chh * .68, TERRA, a * join, 2.5);
  csLine(cw * .5, chh * .36, cw * .34, chh * .66, TERRA, a * join, 2.5);
  text('FRAGMENTED BY WALLS AND ROADS', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('REUNIFIED IN HARDSHIP', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('ONE PEOPLE, CUT APART', fs(3), fs(4.5), { size: 3, a });
}
function sResistance(P) {
  const a = win(P, at('resistance', 0), at('resistance', .25), at('boycott', 0), at('boycott', .25)); if (a <= 0) return;
  csBg('#cfe0ea', SAND);
  csPillar(cw * .08, chh * .34, cw * .1, chh * .44, TERRA, a, 1);
  csBox(cw * .3, chh * .3, cw * .6, chh * .3, '#8a8474', a);
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('resistance', .2 + i * .07), at('resistance', .35 + i * .07)); if (t <= 0) continue;
    csFigure(cw * (.34 + i * .08), chh * .84, fs(2), i % 2 ? OLIVE : TERRA, a * t);
    csLine(cw * (.34 + i * .08), chh * .7, cw * (.34 + i * .08), chh * .62, PALE, a * t, 3);
  }
  text('PILLAR 1 · RESISTANCE', cw * .62, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('90% NONVIOLENT · AGAINST THE WALL', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('NONVIOLENT RESISTANCE', fs(3), fs(4.5), { size: 3, a });
}
function sBoycott(P) {
  const a = win(P, at('boycott', 0), at('boycott', .25), at('steadfast', 0), at('steadfast', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const strike = ramp(P, at('boycott', .25), at('boycott', .7));
  csBox(cw * .14, chh * .32, cw * .3, chh * .36, '#ffffff', a);
  text('IMPORTED', cw * .29, chh * .52, { size: 2.6, align: 'center', fill: STONE, a });
  csLine(cw * .15, chh * .68, cw * (.15 + .28 * strike), chh * .33, RED, a * strike, 4);
  csTree(cw * .68, chh * .78, fs(5), OLIVE, a);
  dot(cw * .66, chh * .52, fs(1.5), '#e07b2e', a); dot(cw * .72, chh * .58, fs(1.5), '#e07b2e', a); dot(cw * .69, chh * .64, fs(1.5), '#e07b2e', a);
  text('BUY LOCAL', cw * .68, chh * .9, { size: 2.8, align: 'center', fill: OLIVE, a });
  text('BOYCOTT · DIVEST · SANCTION', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('IN THE LANGUAGE OF KING', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE BOYCOTT', fs(3), fs(4.5), { size: 3, a });
}
function sSteadfast(P) {
  const a = win(P, at('steadfast', 0), at('steadfast', .25), at('unity', 0), at('unity', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  csPillar(cw * .08, chh * .34, cw * .1, chh * .44, TERRA, a, 2);
  const bars = [['EDUCATION', .85, OLIVE], ['HEALTH', .7, SKYBLUE], ['AGRICULTURE', .75, OLIVE], ['CULTURE', .6, '#e8b34b'], ['SECURITY', .35, RED]];
  for (let i = 0; i < bars.length; i++) {
    const t = ramp(P, at('steadfast', .2 + i * .09), at('steadfast', .38 + i * .09)); if (t <= 0) continue;
    const y = chh * (.34 + i * .1);
    csBox(cw * .3, y, cw * .5 * bars[i][1] * t, chh * .055, bars[i][2], a * t);
    text(bars[i][0], cw * .3, y - fs(1), { size: 2.2, fill: '#3a3a32', a: a * t });
  }
  text('PILLAR 2 · STEADFASTNESS', cw * .62, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('BUDGET TO PEOPLE, NOT SECURITY', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('REMAIN AND BUILD', fs(3), fs(4.5), { size: 3, a });
}
function sUnity(P) {
  const a = win(P, at('unity', 0), at('unity', .25), at('solidarity', 0), at('solidarity', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csPillar(cw * .08, chh * .34, cw * .1, chh * .44, TERRA, a, 3);
  const merge = ramp(P, at('unity', .25), at('unity', .85));
  for (let i = 0; i < 6; i++) {
    const fromX = cw * (.34 + i * .1), toX = cw * (.48 + (i % 3) * .07);
    const x = lerp(fromX, toX, merge);
    csFigure(x, chh * (.82 - (i > 2 ? .08 * merge : 0)), fs(2.1), i % 2 ? OLIVE : TERRA, a);
  }
  ring(cw * .55, chh * .5, fs(4 + 4 * merge), OLIVE, 2.5, a * merge * .7);
  text('PILLAR 3 · UNITY', cw * .62, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ONE LEADERSHIP, NO MONOPOLY', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('NATIONAL UNITY', fs(3), fs(4.5), { size: 3, a });
}
function sSolidarity(P) {
  const a = win(P, at('solidarity', 0), at('solidarity', .25), at('tipping', 0), at('tipping', .25)); if (a <= 0) return;
  csBg('#cfe0ea', SAND);
  csPillar(cw * .08, chh * .34, cw * .1, chh * .44, TERRA, a, 4);
  const cx = cw * .6, cy = chh * .55;
  ring(cx, cy, fs(7), SKYBLUE, 2.5, a * .8);
  dot(cx, cy, fs(2), TERRA, a);
  for (let i = 0; i < 8; i++) {
    const t = ramp(P, at('solidarity', .2 + i * .06), at('solidarity', .35 + i * .06)); if (t <= 0) continue;
    const ang = i * Math.PI / 4;
    dot(cx + Math.cos(ang) * cw * .24, cy + Math.sin(ang) * chh * .24, fs(1.4), OLIVE, a * t);
    csLine(cx, cy, cx + Math.cos(ang) * cw * .24, cy + Math.sin(ang) * chh * .24, OLIVE, a * t * .6, 2);
  }
  text('PILLAR 4 · SOLIDARITY', cw * .62, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('UNIONS · COLLEGES · COUNTRIES DIVEST', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE WORLD JOINS', fs(3), fs(4.5), { size: 3, a });
}
function sTipping(P) {
  const a = win(P, at('tipping', 0), at('tipping', .25), at('states', 0), at('states', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const tilt = ramp(P, at('tipping', .3), at('tipping', .9)) * .28;
  const cx = cw * .5, cy = chh * .62;
  csLine(cx, cy, cx, cy - chh * .3, STONE, a, 5);
  ctx.save(); ctx.translate(cx, cy - chh * .3); ctx.rotate(tilt);
  csLine(-cw * .3, 0, cw * .3, 0, STONE, a, 4);
  csBox(-cw * .36, fs(2), cw * .14, chh * .06, RED, a);
  csBox(cw * .22, fs(2), cw * .14, chh * .06, TERRA, a);
  ctx.restore();
  text('COSTS', cw * .2, chh * .42, { size: 2.8, align: 'center', fill: RED, a });
  text('JUSTICE', cw * .8, chh * .42, { size: 2.8, align: 'center', fill: TERRA, a });
  text('SOUTH AFRICA\'S LESSON', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('WHEN APARTHEID BECOMES UNSUSTAINABLE', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE TIPPING POINT', fs(3), fs(4.5), { size: 3, a });
}
function sStates(P) {
  const a = win(P, at('states', 0), at('states', .25), at('lifetime', 0), at('lifetime', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  const one = ramp(P, at('states', .45), at('states', .9));
  csHouse(cw * .16, chh * .52, cw * .2, chh * .22, PALE, a * (1 - one * .6));
  csHouse(cw * .62, chh * .52, cw * .2, chh * .22, '#d8cfb8', a * (1 - one * .6));
  csLine(cw * .5, chh * .34, cw * .5, chh * .78, RED, a * (1 - one), 3);
  csHouse(cw * .38, chh * .46, cw * .26, chh * .28, PALE, a * one);
  csFigure(cw * .44, chh * .86, fs(1.9), OLIVE, a * one); csFigure(cw * .56, chh * .86, fs(1.9), TERRA, a * one);
  text('ONE STATE OR TWO?', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('EQUAL CITIZENS, EITHER WAY', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE ALTERNATIVE', fs(3), fs(4.5), { size: 3, a });
}
function sLifetime(P) {
  const a = ramp(P, at('lifetime', 0), at('lifetime', .3)); if (a <= 0) return;
  const rise = ramp(P, at('lifetime', .2), at('lifetime', .9));
  csBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.8 - .44 * rise), fs(5), '#e8b34b', a);
  csHill(cw * .25, chh * .9, cw * .6, chh * .12, OLIVE, a * .6);
  csHill(cw * .78, chh * .9, cw * .55, chh * .1, OLIVE, a * .45);
  for (let i = 0; i < 6; i++) csFigure(cw * (.32 + i * .07), chh * .86, fs(1.7), i % 2 ? TERRA : OLIVE, a);
  text('STRATEGY, NOT SLOGANS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"FREEDOM IN OUR LIFETIME!"', cw / 2, chh * .96, { size: 3, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sGround(P); sMoment(P); sChoices(P); sWeakpoints(P); sFragmented(P); sResistance(P);
  sBoycott(P); sSteadfast(P); sUnity(P); sSolidarity(P); sTipping(P); sStates(P); sLifetime(P);
  paperTop(.6);
});
