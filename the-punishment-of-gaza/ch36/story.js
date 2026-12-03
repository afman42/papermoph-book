/* story.js — The Punishment of Gaza, ch36 "Waltz with Bashir Is Propaganda": one scene per step, drawn from P alone. */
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
function pgStatue(x, y, s, a) {
  dot(x, y - s * 2.1, s * .5, '#e8b34b', a);
  pgBox(x - s * .35, y - s * 1.6, s * .7, s * 1.4, '#e8b34b', a);
  pgBox(x - s * .8, y - s * .2, s * 1.6, s * .35, '#c9973a', a);
}
function pgScreen(x, y, w, h, a) {
  pgBox(x, y, w, h, '#1c2430', a);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
}

function sOscar(P) {
  const a = win(P, at('oscar', 0), at('oscar', .25), at('shame', 0), at('shame', .25)); if (a <= 0) return;
  pgBg('#2a1a14', DEEP);
  const rise = ramp(P, at('oscar', .2), at('oscar', .8));
  pgStatue(cw * .5, chh * (.78 - .12 * rise), fs(4.2), a);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('oscar', .3 + i * .07), at('oscar', .5 + i * .07)); if (t <= 0) continue;
    dot(cw * (.14 + i * .145), chh * .3, fs(.8), '#e8b34b', a * t);
  }
  text('FINGERS CROSSED FOR SUNDAY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('A FIRST ISRAELI OSCAR?', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE OSCARS', fs(3), fs(4.5), { size: 3, a });
}
function sShame(P) {
  const a = win(P, at('shame', 0), at('shame', .25), at('ambassador', 0), at('ambassador', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  pgStatue(cw * .3, chh * .74, fs(3.4), a * .9);
  const stamp = ramp(P, at('shame', .35), at('shame', .7));
  ring(cw * .7, chh * .5, fs(4.4 * stamp + .1), RED, 4, a * stamp);
  text('SHAME', cw * .7, chh * .5, { size: 3.4, align: 'center', fill: RED, a: a * stamp, base: 'middle' });
  text('OSCAR FOR THE ANIMATION', cw * .3, chh * .9, { size: 2.6, align: 'center', fill: PALE, a });
  text('SILENCE ON GAZA', cw * .7, chh * .9, { size: 2.6, align: 'center', fill: RED, a });
  chip('A BADGE OF SHAME', fs(3), fs(4.5), { size: 3, a });
}
function sAmbassador(P) {
  const a = win(P, at('ambassador', 0), at('ambassador', .25), at('shotcried', 0), at('shotcried', .25)); if (a <= 0) return;
  pgBg('#3a2a22', DEEP);
  pgBox(0, chh * .78, cw, chh * .22, RED, a * .55);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('ambassador', .2 + i * .12), at('ambassador', .4 + i * .12)); if (t <= 0) continue;
    pgFigure(cw * (.3 + i * .2), chh * .78, fs(2.6), PALE, a * t);
  }
  dot(cw * .5, chh * .24, fs(2.6), '#e8b34b', a);
  text('A NEW CULTURAL AMBASSADOR', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('ENLIGHTENED ISRAEL ON TOUR', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('PROPAGANDA, GIFTED', fs(3), fs(4.5), { size: 3, a });
}
function sShotcried(P) {
  const a = win(P, at('shotcried', 0), at('shotcried', .25), at('therapy', 0), at('therapy', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const items = [['SHOT', RED], ['CRIED', SKYBLUE], ['MEMORY', STONE]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('shotcried', .2 + i * .14), at('shotcried', .4 + i * .14)); if (t <= 0) continue;
    const x = cw * (.18 + i * .26);
    pgBox(x, chh * .4, cw * .2, chh * .24, items[i][1], a * t * .5);
    text(items[i][0], x + cw * .1, chh * .55, { size: 2.6, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('"WE SHOT AND WE CRIED"', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('PLUS A DASH OF VICTIMIZATION', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE RECIPE', fs(3), fs(4.5), { size: 3, a });
}
function sTherapy(P) {
  const a = win(P, at('therapy', 0), at('therapy', .25), at('convenient', 0), at('convenient', .25)); if (a <= 0) return;
  pgBg('#2e2620', DEEP);
  pgBox(cw * .14, chh * .62, cw * .3, chh * .05, STONE, a);
  pgFigure(cw * .24, chh * .62, fs(2.2), PALE, a);
  pgFigure(cw * .36, chh * .62, fs(2.2), SKYBLUE, a);
  pgBox(cw * .27, chh * .54, fs(1.2), fs(1.8), '#e8b34b', a);
  dot(cw * .78, chh * .3, fs(2.4), PALE, a * .85);
  text('?', cw * .78, chh * .55, { size: 6, align: 'center', fill: '#e8b34b', a });
  text('WHISKEY · JOINTS · A THERAPIST', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: PALE, a });
  text('THE NIGHTMARE IS OURS ALONE', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('1982, REVISITED', fs(3), fs(4.5), { size: 3, a });
}
function sConvenient(P) {
  const a = win(P, at('convenient', 0), at('convenient', .25), at('notus', 0), at('notus', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgHill(cw * .25, chh * .84, cw * .6, chh * .16, STONE, a * .6);
  pgHill(cw * .78, chh * .84, cw * .55, chh * .12, STONE, a * .45);
  const focus = ramp(P, at('convenient', .3), at('convenient', .8));
  ring(cw * .5, chh * .48, fs(3 + 3 * focus), TERRA, 3, a);
  pgBox(cw * .44, chh * .4, cw * .12, chh * .16, PALE, a);
  text('A REMOTE WAR, CONVENIENTLY', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('SABRA AND CHATILA', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('LEBANON 1982', fs(3), fs(4.5), { size: 3, a });
}
function sNotus(P) {
  const a = win(P, at('notus', 0), at('notus', .25), at('singing', 0), at('singing', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  pgFigure(cw * .32, chh * .8, fs(2.6), PALE, a);
  pgLine(cw * .32, chh * .62, cw * .42, chh * .52, PALE, a, 3);
  pgFigure(cw * .72, chh * .8, fs(2.6), RED, a);
  const wash = ramp(P, at('notus', .3), at('notus', .8));
  pgBox(cw * .2, chh * .66, cw * .24 * wash, chh * .04, SKYBLUE, a * wash * .8);
  text('THAT BLOOD — NOT US', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('FROM JENIN TO RAFAH: NO FILM', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('CLEAN HANDS', fs(3), fs(4.5), { size: 3, a });
}
function sSinging(P) {
  const a = win(P, at('singing', 0), at('singing', .25), at('artistry', 0), at('artistry', .25)); if (a <= 0) return;
  pgBg('#e9d9bd', SAND);
  const crush = ramp(P, at('singing', .35), at('singing', .85));
  pgBox(cw * .16, chh * .5, cw * .34, chh * .16, '#4a5058', a);
  dot(cw * .22, chh * .68, fs(1.6), DEEP, a); dot(cw * .44, chh * .68, fs(1.6), DEEP, a);
  pgBox(cw * .56, chh * (.66 - .02 * crush), cw * .16, chh * (.1 - .06 * crush), TERRA, a);
  pgHouse(cw * .78, chh * .52, cw * .14, chh * .18, PALE, a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('singing', .2 + i * .1), at('singing', .35 + i * .1)); if (t <= 0) continue;
    text('♪', cw * (.22 + i * .1), chh * (.36 - .05 * t), { size: 3.4, align: 'center', fill: OLIVE, a: a * t });
  }
  text('SINGING TO LEBANON', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('SINGING AND WRECKING', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE TANK SINGS', fs(3), fs(4.5), { size: 3, a });
}
function sArtistry(P) {
  const a = win(P, at('artistry', 0), at('artistry', .25), at('deceit', 0), at('deceit', .25)); if (a <= 0) return;
  pgBg(DEEP, '#0a0605');
  const sx = cw * .16, sy = chh * .24, sw = cw * .68, sh = chh * .44;
  pgScreen(sx, sy, sw, sh, a);
  const glow = ramp(P, at('artistry', .2), at('artistry', .7));
  pgBox(sx + sw * .1, sy + sh * .15, sw * .8 * glow, sh * .55, '#3a5a78', a * glow);
  dot(sx + sw * .7, sy + sh * .3, fs(2), '#e8b34b', a * glow);
  for (let i = 0; i < 5; i++) pgFigure(cw * (.24 + i * .13), chh * .9, fs(1.7), '#3a3a32', a);
  text('FIRST VIEWING: BOWLED OVER', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: PALE, a });
  text('WHAT STYLE, WHAT TALENT', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('IN THE CINEMA', fs(3), fs(4.5), { size: 3, a });
}
function sDeceit(P) {
  const a = win(P, at('deceit', 0), at('deceit', .25), at('dogs', 0), at('dogs', .25)); if (a <= 0) return;
  pgBg('#2e2620', DEEP);
  const sx = cw * .24, sy = chh * .3, sw = cw * .52, sh = chh * .36;
  pgScreen(sx, sy, sw, sh, a);
  const red = ramp(P, at('deceit', .3), at('deceit', .85));
  pgBox(sx + sw * .12, sy + sh * .2, sw * .76, sh * .5, RED, a * red * .55);
  pgHouse(sx + sw * .3, sy + sh * .38, sw * .16, sh * .3, PALE, a);
  pgFigure(cw * .5, chh * .9, fs(2.2), PALE, a);
  text('SECOND VIEWING: AT HOME', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('ART RECRUITED FOR DECEIT', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE DIALOGUE', fs(3), fs(4.5), { size: 3, a });
}
function sDogs(P) {
  const a = win(P, at('dogs', 0), at('dogs', .25), at('footage', 0), at('footage', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  for (let i = 0; i < 9; i++) {
    const t = ramp(P, at('dogs', .15 + i * .06), at('dogs', .3 + i * .06)); if (t <= 0) continue;
    const x = cw * (.12 + (i % 3) * .12), y = chh * (.42 + Math.floor(i / 3) * .14);
    pgBox(x, y, fs(2.2), fs(1.2), STONE, a * t);
    dot(x + fs(2.6), y + fs(.6), fs(.55), STONE, a * t);
  }
  text('26', cw * .72, chh * .52, { size: 7, align: 'center', fill: TERRA, a });
  pgFigure(cw * .72, chh * .88, fs(2.2), TERRA, a);
  text('BOAZ REMEMBERS EACH DOG', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('"A THERAPIST, A SHRINK, SHIATSU"', cw / 2, chh * .96, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('TWENTY-SIX DOGS', fs(3), fs(4.5), { size: 3, a });
}
function sFootage(P) {
  const a = ramp(P, at('footage', 0), at('footage', .3)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  const real = ramp(P, at('footage', .25), at('footage', .8));
  const sx = cw * .14, sy = chh * .24, sw = cw * .72, sh = chh * .46;
  pgScreen(sx, sy, sw, sh, a);
  pgBox(sx + sw * .08, sy + sh * .12, sw * .84, sh * .6, '#5a5148', a * real);
  for (let i = 0; i < 4; i++) pgFigure(sx + sw * (.2 + i * .18), sy + sh * .72, fs(1.5), PALE, a * real);
  pgHouse(sx + sw * .6, sy + sh * .3, sw * .2, sh * .3, '#6b6257', a * real);
  text('THE ANIMATION ENDS', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: PALE, a });
  text('THE REAL VICTIMS', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: '#e8b34b', a });
}

scrollStory(P => {
  sOscar(P); sShame(P); sAmbassador(P); sShotcried(P); sTherapy(P); sConvenient(P);
  sNotus(P); sSinging(P); sArtistry(P); sDeceit(P); sDogs(P); sFootage(P);
  paperTop(.6);
});
