/* story.js — The Punishment of Gaza, ch39 "A New Consensus": one scene per step, drawn from P alone. */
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
function pgHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgScreen(x, y, w, h, a) {
  pgBox(x, y, w, h, '#1c2430', a);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
}
function pgTank(x, y, w, h, a) {
  pgBox(x, y, w, h, '#4a5058', a);
  pgBox(x + w * .3, y - h * .4, w * .35, h * .4, '#4a5058', a);
  dot(x + w * .15, y + h, fs(1.4), DEEP, a); dot(x + w * .85, y + h, fs(1.4), DEEP, a);
}

function sConsensus(P) {
  const a = win(P, at('consensus', 0), at('consensus', .25), at('noinquiry', 0), at('noinquiry', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  const cols = [SKYBLUE, OLIVE, TERRA];
  const words = ['SQUANDERED', 'NEVER AGAIN', 'TOO SHORT'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('consensus', .2 + i * .12), at('consensus', .4 + i * .12)); if (t <= 0) continue;
    pgFigure(cw * (.24 + i * .26), chh * .8, fs(2.4), cols[i], a * t);
    text(words[i], cw * (.24 + i * .26), chh * .42, { size: 2.3, align: 'center', fill: cols[i], a: a * t });
  }
  text('SUDDENLY, CONSENSUS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('IT WAS A BLUNDER', cw / 2, chh * .94, { size: 2.9, align: 'center', fill: TERRA, a });
  chip('EVERYONE AGREES', fs(3), fs(4.5), { size: 3, a });
}
function sNoinquiry(P) {
  const a = win(P, at('noinquiry', 0), at('noinquiry', .25), at('vain', 0), at('vain', .25)); if (a <= 0) return;
  pgBg('#e3dbc8', SAND);
  const px = cw * .26, py = chh * .28, pw = cw * .48, ph = chh * .46;
  pgBox(px, py, pw, ph, '#ffffff', a);
  const cross = ramp(P, at('noinquiry', .35), at('noinquiry', .75));
  pgLine(px + fs(2), py + fs(2), px + pw - fs(2), py + ph - fs(2), RED, a * cross, 4);
  pgLine(px + pw - fs(2), py + fs(2), px + fs(2), py + ph - fs(2), RED, a * cross, 4);
  text('13 DEAD', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: '#3a3a32', a });
  text('NO COMMISSION OF INQUIRY', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('FIRST TIME IN 36 YEARS', fs(3), fs(4.5), { size: 3, a });
}
function sVain(P) {
  const a = win(P, at('vain', 0), at('vain', .25), at('price', 0), at('price', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  const goals = ['DETERRENCE', 'SMUGGLING', 'HAMAS', 'SHALIT'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('vain', .18 + i * .1), at('vain', .34 + i * .1)); if (t <= 0) continue;
    const y = chh * (.34 + i * .13);
    text(goals[i], cw * .3, y, { size: 2.7, fill: PALE, a: a * t });
    pgLine(cw * .58, y - fs(1.2), cw * .66, y - fs(.2), RED, a * t, 3);
    pgLine(cw * .66, y - fs(1.2), cw * .58, y - fs(.2), RED, a * t, 3);
  }
  text('ALL IN VAIN', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: PALE, a });
  text('NO GOAL ACHIEVED', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('NOTHING', fs(3), fs(4.5), { size: 3, a });
}
function sPrice(P) {
  const a = win(P, at('price', 0), at('price', .25), at('nobody', 0), at('nobody', .25)); if (a <= 0) return;
  pgBg('#2e2620', DEEP);
  const ring2 = ramp(P, at('price', .2), at('price', .9));
  ring(cw * .5, chh * .52, fs(4 + 5 * ring2), SKYBLUE, 2, a * .6);
  ring(cw * .5, chh * .52, fs(7 + 7 * ring2), SKYBLUE, 2, a * .35);
  pgHouse(cw * .44, chh * .44, cw * .12, chh * .14, PALE, a);
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    dot(cw * .5 + Math.cos(ang) * cw * .34, chh * .52 + Math.sin(ang) * chh * .3, fs(1), RED, a * .85);
  }
  text('A PARIAH STATE', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('ANKARA · MALMÖ', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE PRICE PAID', fs(3), fs(4.5), { size: 3, a });
}
function sNobody(P) {
  const a = win(P, at('nobody', 0), at('nobody', .25), at('cheerleaders', 0), at('cheerleaders', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgTank(cw * .3, chh * .52, cw * .4, chh * .16, a);
  const dent = ramp(P, at('nobody', .3), at('nobody', .7));
  text('0', cw * .5, chh * .38, { size: 5 + 2 * dent, align: 'center', fill: TERRA, a });
  pgFigure(cw * .16, chh * .84, fs(2), STONE, a); pgFigure(cw * .84, chh * .84, fs(2), STONE, a);
  text('NOBODY ANSWERS', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('NOT EVEN A TINY DENT', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('NO ACCOUNTABILITY', fs(3), fs(4.5), { size: 3, a });
}
function sCheerleaders(P) {
  const a = win(P, at('cheerleaders', 0), at('cheerleaders', .25), at('recycled', 0), at('recycled', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  const sx = cw * .16, sy = chh * .22, sw = cw * .68, sh = chh * .42;
  pgScreen(sx, sy, sw, sh, a);
  pgFigure(sx + sw * .3, sy + sh * .78, fs(2.2), PALE, a);
  pgFigure(sx + sw * .62, sy + sh * .78, fs(2.2), SKYBLUE, a);
  const cheer = ramp(P, at('cheerleaders', .3), at('cheerleaders', .8));
  pgLine(sx + sw * .3, sy + sh * .5, sx + sw * .2, sy + sh * (.5 - .18 * cheer), PALE, a, 3);
  pgLine(sx + sw * .62, sy + sh * .5, sx + sw * .72, sy + sh * (.5 - .18 * cheer), SKYBLUE, a, 3);
  text('THE CHEERLEADERS', cw / 2, chh * .13, { size: 3, align: 'center', fill: PALE, a });
  text('"STRIKE OUT AT THEM!"', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('IN THE STUDIOS', fs(3), fs(4.5), { size: 3, a });
}
function sRecycled(P) {
  const a = win(P, at('recycled', 0), at('recycled', .25), at('critics', 0), at('critics', .25)); if (a <= 0) return;
  pgBg('#e3dbc8', SAND);
  const spin = ramp(P, at('recycled', .2), at('recycled', .9)) * Math.PI * 1.5;
  ring(cw * .5, chh * .5, fs(6), STONE, 3, a * .7);
  dot(cw * .5 + Math.cos(spin) * fs(6), chh * .5 + Math.sin(spin) * fs(6), fs(1.6), TERRA, a);
  dot(cw * .5 + Math.cos(spin + Math.PI) * fs(6), chh * .5 + Math.sin(spin + Math.PI) * fs(6), fs(1.6), SKYBLUE, a);
  pgFigure(cw * .5, chh * .62, fs(2), '#3a3a32', a);
  text('LEBANON, AGAIN', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('SAME FACES · SAME CLICHÉS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('DÉJÀ VU', fs(3), fs(4.5), { size: 3, a });
}
function sCritics(P) {
  const a = win(P, at('critics', 0), at('critics', .25), at('nextwar', 0), at('nextwar', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgFigure(cw * .5, chh * .78, fs(2.8), TERRA, a);
  const flip = ramp(P, at('critics', .3), at('critics', .8));
  text(flip < .5 ? 'BRAVO!' : 'FAILURE!', cw * .5, chh * .4, { size: 3.4, align: 'center', fill: flip < .5 ? OLIVE : RED, a });
  pgLine(cw * .42, chh * .46, cw * .58, chh * .46, STONE, a * flip, 2.5);
  text('AFTER IT ENDED: THE BIGGEST CRITICS', cw / 2, chh * .16, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('"WE DIDN\'T KILL ENOUGH"', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A MATTER OF TIMING', fs(3), fs(4.5), { size: 3, a });
}
function sNextwar(P) {
  const a = ramp(P, at('nextwar', 0), at('nextwar', .3)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  dot(cw * .82, chh * .18, fs(2.4), PALE, a * .85);
  const gather = ramp(P, at('nextwar', .2), at('nextwar', .9));
  pgTank(cw * (.06 + .24 * gather), chh * .6, cw * .3, chh * .13, a);
  pgTank(cw * (.64 - .24 * gather), chh * .6, cw * .3, chh * .13, a);
  pgHill(cw * .5, chh * .9, cw * .8, chh * .12, '#333a43', a);
  text('THE NEXT WAR', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: PALE, a });
  text('NOTHING NEW UNDER THE SUN', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
}

scrollStory(P => {
  sConsensus(P); sNoinquiry(P); sVain(P); sPrice(P); sNobody(P);
  sCheerleaders(P); sRecycled(P); sCritics(P); sNextwar(P);
  paperTop(.6);
});
