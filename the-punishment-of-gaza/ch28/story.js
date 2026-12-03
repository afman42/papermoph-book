/* story.js — The Punishment of Gaza, column 27 "When the Guns Fall Silent": one scene per step, drawn from P alone. */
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
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgSmoke(x, y, r, a) {
  dot(x, y, r, '#5a5148', a * .8); dot(x + r * .8, y - r * .5, r * .7, '#5a5148', a * .55); dot(x - r * .8, y - r * .4, r * .6, '#5a5148', a * .45);
}
function pgCannon(x, y, s, col, a) {
  pgBox(x - s * .6, y - s * .35, s * 1.2, s * .35, col, a);
  pgLine(x, y - s * .35, x + s * 1.1, y - s * 1.1, col, a, 4);
  dot(x - s * .3, y, s * .3, col, a); dot(x + s * .35, y, s * .3, col, a);
}

function sSilent(P) {
  const a = win(P, at('silent', 0), at('silent', .25), at('scope', 0), at('scope', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  // mushroom clouds dissipating over a dark skyline
  const clear = ramp(P, at('silent', .2), at('silent', .95));
  pgSmoke(cw * .3, chh * (.45 - .15 * clear), fs(3.4), a * (1 - clear * .85));
  pgSmoke(cw * .65, chh * (.4 - .12 * clear), fs(2.8), a * (1 - clear * .85));
  pgSmoke(cw * .82, chh * (.48 - .1 * clear), fs(2.2), a * (1 - clear * .85));
  for (let i = 0; i < 5; i++) pgHouse(cw * (.08 + i * .19), chh * .72, cw * .13, chh * .16, '#3a4149', a);
  pgCannon(cw * .18, chh * .9, fs(2.6), STONE, a);
  text('WHEN THE CANNONS FALL SILENT', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('THE TIME FOR QUESTIONS', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('JANUARY 12, 2009', fs(3), fs(4.5), { size: 3, a });
}
function sScope(P) {
  const a = win(P, at('scope', 0), at('scope', .25), at('guilty', 0), at('guilty', .25)); if (a <= 0) return;
  pgBg('#2b211c', DEEP);
  // crammed cemetery on the left, a hospital on the right, rubble below
  for (let i = 0; i < 9; i++) {
    const t = ramp(P, at('scope', .15 + i * .06), at('scope', .3 + i * .06)); if (t <= 0) continue;
    const x = cw * (.08 + (i % 3) * .09), y = chh * (.5 + Math.floor(i / 3) * .1);
    pgBox(x, y, fs(1.2), fs(2.4), PALE, a * t * .85);
    pgBox(x - fs(.5), y + fs(.7), fs(2.2), fs(.7), PALE, a * t * .85);
  }
  const hx = cw * .58, hy = chh * .4;
  pgBox(hx, hy, cw * .28, chh * .36, PALE, a);
  pgBox(hx + cw * .105, hy + chh * .08, cw * .07, chh * .2, RED, a);
  pgBox(hx + cw * .04, hy + chh * .14, cw * .2, chh * .07, RED, a);
  for (let i = 0; i < 3; i++) pgFigure(hx + cw * (.05 + i * .09), hy + chh * .44, fs(1.4), TERRA, a);
  for (let i = 0; i < 6; i++) pgBox(cw * (.1 + i * .14), chh * (.86 - (i % 2) * .02), cw * .09, chh * .05, STONE, a * .8);
  text('CRAMMED CEMETERIES · OVERFLOWING HOSPITALS', cw / 2, chh * .16, { size: 2.5, align: 'center', fill: PALE, a });
  text('THE SCOPE OF THE KILLING', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('A CLEAR PICTURE OF GAZA', fs(3), fs(4.5), { size: 3, a });
}
function sGuilty(P) {
  const a = win(P, at('guilty', 0), at('guilty', .25), at('three', 0), at('three', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  // a cracking globe of forgiveness
  const cx = cw * .5, cy = chh * .5;
  const crack = ramp(P, at('guilty', .25), at('guilty', .9));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.arc(cx, cy, fs(6), 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgLine(cx - fs(4), cy - fs(3), cx - fs(1), cy - fs(.5), DEEP, a * crack, 2.5);
  pgLine(cx - fs(1), cy - fs(.5), cx + fs(2), cy + fs(1), DEEP, a * crack, 2.5);
  pgLine(cx + fs(2), cy + fs(1), cx + fs(1), cy + fs(4), DEEP, a * crack, 2.5);
  pgLine(cx - fs(1), cy - fs(.5), cx + fs(3.5), cy - fs(2.5), DEEP, a * crack * .8, 2);
  text('WHO IS GUILTY?', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#3a3a32', a });
  text('WHO IS RESPONSIBLE?', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('FORGIVENESS, CRACKING', fs(3), fs(4.5), { size: 3, a });
}
function sThree(P) {
  const a = win(P, at('three', 0), at('three', .25), at('olmert', 0), at('olmert', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  // three figures before a fence
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('three', .2 + i * .15), at('three', .38 + i * .15)); if (t <= 0) continue;
    const x = cw * (.28 + i * .22);
    pgFigure(x, chh * .78, fs(3.2), i === 1 ? OLIVE : TERRA, a * t);
    pgBox(x - fs(1.4), chh * .62, fs(2.8), fs(.9), DEEP, a * t * .85);
  }
  // the fence of the strip behind them
  for (let i = 0; i < 10; i++) pgLine(cw * (.06 + i * .1), chh * .82, cw * (.06 + i * .1), chh * .6, STONE, a * .8, 2);
  pgLine(cw * .04, chh * .68, cw * .96, chh * .68, STONE, a * .8, 2);
  pgLine(cw * .04, chh * .76, cw * .96, chh * .76, STONE, a * .8, 2);
  text('THREE STATESMEN', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#3a3a32', a });
  text('OLMERT · BARAK · LIVNI', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('AT THE FOREFRONT OF THE GUILTY', fs(3), fs(4.5), { size: 3, a });
}
function sOlmert(P) {
  const a = win(P, at('olmert', 0), at('olmert', .25), at('barak', 0), at('barak', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  // two cannons in one short term: a clock with two flashes
  const cx = cw * .5, cy = chh * .42;
  ring(cx, cy, fs(4.6), DEEP, 3, a);
  pgLine(cx, cy, cx + fs(2.2), cy - fs(3), DEEP, a, 2.5);
  pgLine(cx, cy, cx - fs(1.5), cy + fs(2.6), DEEP, a, 2);
  pgCannon(cw * .22, chh * .82, fs(3), TERRA, a);
  pgCannon(cw * .72, chh * .82, fs(3), TERRA, a);
  const flash = ramp(P, at('olmert', .3), at('olmert', .6));
  dot(cw * .32, chh * .68, fs(1.6) * flash, '#e8b34b', a * flash);
  dot(cw * .82, chh * .68, fs(1.6) * flash, '#e8b34b', a * flash);
  text('TWO WARS OF CHOICE', cw / 2, chh * .14, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('ONE OF THE BRIEFEST TERMS', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('OLMERT', fs(3), fs(4.5), { size: 3, a });
}
function sBarak(P) {
  const a = win(P, at('barak', 0), at('barak', .25), at('livni', 0), at('livni', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  // a UN school under shellfire, white phosphorus falling
  const sx = cw * .3, sy = chh * .56;
  pgBox(sx, sy, cw * .4, chh * .26, '#4a5058', a);
  pgBox(sx + cw * .16, sy - chh * .07, cw * .08, chh * .07, SKYBLUE, a);
  text('UN', sx + cw * .2, sy - chh * .015, { size: 2, align: 'center', fill: PALE, a });
  const fall = ramp(P, at('barak', .15), at('barak', .9));
  for (let i = 0; i < 7; i++) {
    const x = cw * (.16 + i * .11), y = chh * (.2 + .38 * fall) + (i % 3) * chh * .05;
    dot(x, y, fs(.8), '#ffffff', a * .95);
    pgLine(x, y - fs(2.5), x, y, '#ffffff', a * .5, 1.5);
  }
  pgSmoke(sx + cw * .34, sy - chh * .06, fs(2.4), a * fall);
  pgFigure(cw * .16, chh * .88, fs(2), TERRA, a);
  text('PHOSPHORUS OVER CIVILIAN AREAS', cw / 2, chh * .14, { size: 2.7, align: 'center', fill: PALE, a });
  text('A UN SCHOOL, SHELLED', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('BARAK', fs(3), fs(4.5), { size: 3, a });
}
function sLivni(P) {
  const a = win(P, at('livni', 0), at('livni', .25), at('polls', 0), at('polls', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  // a podium, a silent figure, a microphone unused
  const px = cw * .5, py = chh * .56;
  pgBox(px - cw * .1, py, cw * .2, chh * .28, '#8a6f4d', a);
  pgFigure(px, py - fs(.5), fs(3), TERRA, a);
  pgLine(px + fs(1.5), py - fs(3), px + fs(2.6), py - fs(4.4), DEEP, a, 2.5);
  dot(px + fs(2.7), py - fs(4.6), fs(.8), DEEP, a);
  // a zipper over the mouth: silence
  const zip = ramp(P, at('livni', .3), at('livni', .75));
  pgLine(px - fs(1) * zip, py - fs(4.4), px + fs(1) * zip, py - fs(4.4), RED, a * zip, 3);
  text('PUSHED, LEGITIMIZED, SAT SILENT', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('A FULL PARTNER', cw / 2, chh * .94, { size: 2.9, align: 'center', fill: TERRA, a });
  chip('LIVNI', fs(3), fs(4.5), { size: 3, a });
}
function sPolls(P) {
  const a = win(P, at('polls', 0), at('polls', .25), at('world', 0), at('world', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  // two rising poll bars
  const grow = ramp(P, at('polls', .2), at('polls', .9));
  const base = chh * .82;
  pgBox(cw * .3, base - chh * .42 * grow, cw * .14, chh * .42 * grow, OLIVE, a);
  pgBox(cw * .56, base - chh * .5 * grow, cw * .14, chh * .5 * grow, TERRA, a);
  pgLine(cw * .2, base, cw * .8, base, DEEP, a, 2.5);
  pgLine(cw * .37, base - chh * .42 * grow - fs(1.5), cw * .37, base - chh * .42 * grow - fs(4), OLIVE, a * grow, 3);
  pgLine(cw * .63, base - chh * .5 * grow - fs(1.5), cw * .63, base - chh * .5 * grow - fs(4), TERRA, a * grow, 3);
  text('BARAK', cw * .37, base + fs(3), { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('LIVNI', cw * .63, base + fs(3), { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('RISING IN THE POLLS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('HIGHLY DOUBTFUL', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('JUDGED HARSHLY AT HOME?', fs(3), fs(4.5), { size: 3, a });
}
function sWorld(P) {
  const a = win(P, at('world', 0), at('world', .25), at('hague', 0), at('hague', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  // three flags silent; other voices rising below
  const flags = [['AMERICA: SILENT', STONE], ['EUROPE: STUTTERED', SKYBLUE], ['EGYPT: SUPPORTED', OLIVE]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('world', .15 + i * .15), at('world', .32 + i * .15)); if (t <= 0) continue;
    const x = cw * (.16 + i * .26);
    pgLine(x, chh * .62, x, chh * .3, DEEP, a * t, 3);
    pgBox(x, chh * .3, cw * .16, chh * .1, flags[i][1], a * t * .8);
    text(flags[i][0], x + cw * .08, chh * .7, { size: 2.1, align: 'center', fill: '#3a3a32', a: a * t });
  }
  const rise = ramp(P, at('world', .4), at('world', .95));
  for (let i = 0; i < 5; i++) {
    pgFigure(cw * (.2 + i * .15), chh * (.9 - .06 * rise), fs(1.8), TERRA, a * rise);
  }
  text('OTHER VOICES WILL RISE', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('OUT OF THE CRACKLE OF COMBAT', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('NOT A LOCAL TEST', fs(3), fs(4.5), { size: 3, a });
}
function sHague(P) {
  const a = win(P, at('hague', 0), at('hague', .25), at('sorrow', 0), at('sorrow', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  // courthouse columns and a gavel
  const bx = cw * .24, by = chh * .42;
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(bx - cw * .03, by); ctx.lineTo(bx + cw * .26, by - chh * .12); ctx.lineTo(bx + cw * .55, by); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) pgBox(bx + cw * (.04 + i * .11), by + fs(1), cw * .05, chh * .3, PALE, a);
  pgBox(bx - cw * .02, by + chh * .3 + fs(1), cw * .56, fs(1.4), STONE, a);
  const hit = ramp(P, at('hague', .35), at('hague', .8));
  pgLine(cw * .82, chh * .5 - fs(2) * hit, cw * .87, chh * .62 - fs(2) * hit, '#8a6f4d', a, 4);
  pgBox(cw * .79, chh * .66, cw * .12, fs(1.2), DEEP, a);
  text('AN INVESTIGATION, DEMANDED', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A NEW COURT IN THE HAGUE?', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('BOSNIA · RWANDA · ?', fs(3), fs(4.5), { size: 3, a });
}
function sSorrow(P) {
  const a = ramp(P, at('sorrow', 0), at('sorrow', .3)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  // a single bowed figure under a dark sky
  const cx = cw * .5, cy = chh * .62;
  const bow = ramp(P, at('sorrow', .2), at('sorrow', .85));
  dot(cx, cy - fs(4.8) + fs(1.2) * bow, fs(1.4), PALE, a);
  ctx.globalAlpha = a; ctx.fillStyle = PALE;
  ctx.fillRect(cx - fs(1.05), cy - fs(3.3) + fs(1.2) * bow, fs(2.1), fs(4.5)); ctx.globalAlpha = 1;
  pgBox(0, chh * .84, cw, chh * .16, '#333a43', a);
  dot(cw * .2, chh * .2, fs(.5), PALE, a * .6); dot(cw * .8, chh * .16, fs(.4), PALE, a * .5); dot(cw * .62, chh * .28, fs(.35), PALE, a * .4);
  text('NOT WITH JOY', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: PALE, a });
  text('BUT WITH SORROW AND DEEP SHAME', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE WAR KITCHEN CABINET', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sSilent(P); sScope(P); sGuilty(P); sThree(P); sOlmert(P);
  sBarak(P); sLivni(P); sPolls(P); sWorld(P); sHague(P); sSorrow(P);
  paperTop(.6);
});
