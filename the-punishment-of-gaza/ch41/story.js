/* story.js — The Punishment of Gaza, chapter 40 "Another Wonderful Summer": one scene per step, drawn from P alone. */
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
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgSun(x, y, r, a) {
  dot(x, y, r, '#e8b34b', a);
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    pgLine(x + Math.cos(ang) * r * 1.3, y + Math.sin(ang) * r * 1.3, x + Math.cos(ang) * r * 1.8, y + Math.sin(ang) * r * 1.8, '#e8b34b', a * .8, 3);
  }
}

function sObama(P) {
  const a = win(P, at('obama', 0), at('obama', .25), at('settlers', 0), at('settlers', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  ring(cw * .5, chh * .52, fs(7), SKYBLUE, 3, a);
  dot(cw * .5, chh * .52, fs(1.2), TERRA, a);
  const pulse = ramp(P, at('obama', .2), at('obama', .9));
  ring(cw * .5, chh * .52, fs(7 + 5 * pulse), SKYBLUE, 2, a * .4);
  pgFigure(cw * .18, chh * .84, fs(2.4), TERRA, a);
  pgFigure(cw * .82, chh * .84, fs(2.4), OLIVE, a);
  text('JULY 19, 2009', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('HALF THE WORLD IS WAITING', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('WHO NEEDS ALL THIS?', fs(3), fs(4.5), { size: 3, a });
}
function sSettlers(P) {
  const a = win(P, at('settlers', 0), at('settlers', .25), at('peachy', 0), at('peachy', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgBox(cw * .08, chh * .58, cw * .84, chh * .12, STONE, a * .7);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('settlers', .2 + i * .1), at('settlers', .38 + i * .1)); if (t <= 0) continue;
    pgFigure(cw * (.24 + i * .13), chh * .58, fs(2.2), TERRA, a * t);
    pgLine(cw * (.24 + i * .13) - fs(1.2), chh * .42, cw * (.24 + i * .13) + fs(1.2), chh * .42, DEEP, a * t, 3);
  }
  pgHouse(cw * .78, chh * .3, cw * .13, chh * .13, PALE, a);
  pgTree(cw * .12, chh * .36, fs(3.6), OLIVE, a);
  text('BLOCKED INTERSECTIONS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('BORING NEWS · A CLOSED WINERY', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('PEACE WOULD BE A NUISANCE', fs(3), fs(4.5), { size: 3, a });
}
function sPeachy(P) {
  const a = win(P, at('peachy', 0), at('peachy', .25), at('price', 0), at('price', .25)); if (a <= 0) return;
  pgBg('#f7ecd2', '#e9d9bd');
  pgSun(cw * .84, chh * .22, fs(3.2), a);
  const wave = ramp(P, at('peachy', .2), at('peachy', .8));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .78, cw * .46 * wave, chh * .1 * wave, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('peachy', .25 + i * .12), at('peachy', .42 + i * .12)); if (t <= 0) continue;
    pgBox(cw * (.12 + i * .2), chh * .5, cw * .13, chh * .16 * t, PALE, a * t);
    dot(cw * (.185 + i * .2), chh * .46, fs(1.1), TERRA, a * t);
  }
  text('SUMMER 2009 IS WONDERFUL', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('LA SCALA · MADONNA · FULL BEACHES', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('LIFE IS JUST PEACHY', fs(3), fs(4.5), { size: 3, a });
}
function sPrice(P) {
  const a = win(P, at('price', 0), at('price', .25), at('secure', 0), at('secure', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  pgBox(cw * .16, chh * .34, cw * .28, chh * .34, OLIVE, a * .5);
  pgBox(cw * .56, chh * .34, cw * .28, chh * .34, STONE, a * .5);
  text('NO PRICE PAID', cw * .3, chh * .54, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('CRISIS? BARELY FELT', cw * .7, chh * .54, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  const t = ramp(P, at('price', .3), at('price', .8));
  pgLine(cw * .3, chh * .78, cw * .3, chh * .78 - chh * .08 * t, TERRA, a, 3);
  pgLine(cw * .7, chh * .78, cw * .7, chh * .78 - chh * .02 * t, STONE, a, 3);
  text('BETTER THAN MOST COUNTRIES', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NO PRICE FOR INJUSTICE', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE PRICE TAG IS BLANK', fs(3), fs(4.5), { size: 3, a });
}
function sSecure(P) {
  const a = win(P, at('secure', 0), at('secure', .25), at('outskirts', 0), at('outskirts', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgSun(cw * .5, chh * .34, fs(3.6), a);
  pgHouse(cw * .16, chh * .62, cw * .18, chh * .18, PALE, a);
  pgHouse(cw * .66, chh * .62, cw * .18, chh * .18, PALE, a);
  pgTree(cw * .5, chh * .84, fs(4), OLIVE, a);
  const fade = ramp(P, at('secure', .4), at('secure', .9));
  text('PALESTINIAN PROBLEM?', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: STONE, a: a * (1 - fade * .6) });
  text('NO ATTACKS · ALL QUIET', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  chip('LIFE IS SECURE', fs(3), fs(4.5), { size: 3, a });
}
function sOutskirts(P) {
  const a = win(P, at('outskirts', 0), at('outskirts', .25), at('victim', 0), at('victim', .25)); if (a <= 0) return;
  pgBg('#e3dbc8', SAND);
  pgBox(cw * .38, chh * .3, cw * .24, chh * .5, PALE, a);
  text('THE CENTRE', cw * .5, chh * .58, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  pgBox(cw * .46, chh * .3, cw * .08, chh * .5, STONE, a * .8);
  const blast = ramp(P, at('outskirts', .3), at('outskirts', .75));
  dot(cw * .14, chh * .5, fs(1 + 2.5 * blast), RED, a * blast);
  dot(cw * .86, chh * .5, fs(1 + 2.5 * blast), RED, a * blast);
  text('SDEROT', cw * .14, chh * .72, { size: 2.4, align: 'center', fill: TERRA, a });
  text('KIRYAT SHMONA', cw * .86, chh * .72, { size: 2.4, align: 'center', fill: TERRA, a });
  text('WHO CARES?', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('THE TROUBLES ARE THERE, WE ARE HERE', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('VIOLENCE ON THE OUTSKIRTS', fs(3), fs(4.5), { size: 3, a });
}
function sVictim(P) {
  const a = win(P, at('victim', 0), at('victim', .25), at('neverend', 0), at('neverend', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  pgSun(cw * .24, chh * .3, fs(2.8), a);
  dot(cw * .76, chh * .3, fs(2.6), STONE, a * .8);
  pgFigure(cw * .38, chh * .84, fs(2.6), TERRA, a);
  pgFigure(cw * .62, chh * .84, fs(2.6), OLIVE, a);
  const t = ramp(P, at('victim', .3), at('victim', .85));
  text('PARTY', cw * .38, chh * .52, { size: 2.8, align: 'center', fill: TERRA, a: a * t });
  text('GRIPE', cw * .62, chh * .52, { size: 2.8, align: 'center', fill: '#3a3a32', a: a * t });
  text('THE CULT OF SECURITY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ENJOY LIFE, PLAY THE VICTIM', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('PARTY AND GRIPE', fs(3), fs(4.5), { size: 3, a });
}
function sNeverend(P) {
  const a = win(P, at('neverend', 0), at('neverend', .25), at('scowl', 0), at('scowl', .25)); if (a <= 0) return;
  pgBg('#2a3138', DEEP);
  const loop = ramp(P, at('neverend', .2), at('neverend', .9));
  ring(cw * .5, chh * .52, fs(6 + 2 * loop), '#e8b34b', 3, a);
  pgLine(cw * .5 + fs(6 + 2 * loop), chh * .52, cw * .5 + fs(7.5 + 2 * loop), chh * .46, '#e8b34b', a, 3);
  text('OCCUPATION', cw * .5, chh * .42, { size: 2.6, align: 'center', fill: PALE, a });
  text('NO PRICE → NO END', cw * .5, chh * .62, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  text('CAUSE AND EFFECT, UNLEARNED', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('"THE WORLD IS AGAINST US"', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('IT WILL NEVER END', fs(3), fs(4.5), { size: 3, a });
}
function sScowl(P) {
  const a = win(P, at('scowl', 0), at('scowl', .25), at('blowup', 0), at('blowup', .25)); if (a <= 0) return;
  pgBg('#d9d3c4', SAND);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('scowl', .2 + i * .1), at('scowl', .38 + i * .1)); if (t <= 0) continue;
    const x = cw * (.16 + i * .17);
    dot(x, chh * .36, fs(2), STONE, a * t);
    pgLine(x - fs(1.2), chh * .32, x - fs(.2), chh * .35, DEEP, a * t, 2.5);
    pgLine(x + fs(1.2), chh * .32, x + fs(.2), chh * .35, DEEP, a * t, 2.5);
  }
  pgFigure(cw * .5, chh * .86, fs(3), TERRA, a);
  text('THE WORLD SCOWLS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('SO WHAT? WE ARE SATISFIED', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('SCORN, NOT SELF-CRITICISM', fs(3), fs(4.5), { size: 3, a });
}
function sBlowup(P) {
  const a = ramp(P, at('blowup', 0), at('blowup', .3)); if (a <= 0) return;
  pgBg('#f7ecd2', DEEP);
  pgSun(cw * .5, chh * .3, fs(3.4), a * .9);
  pgHouse(cw * .12, chh * .66, cw * .2, chh * .18, PALE, a);
  pgHouse(cw * .68, chh * .66, cw * .2, chh * .18, STONE, a);
  const blast = ramp(P, at('blowup', .35), at('blowup', .85));
  dot(cw * .5, chh * .72, fs(1 + 4 * blast), RED, a * blast);
  ctx.globalAlpha = a * blast; ctx.strokeStyle = '#e8b34b'; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    ctx.moveTo(cw * .5, chh * .72);
    ctx.lineTo(cw * .5 + Math.cos(ang) * fs(4) * blast, chh * .72 + Math.sin(ang) * fs(4) * blast);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('TEL AVIV — AND GAZA AND JENIN', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('BLINDNESS IS DANGEROUS', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: PALE, a });
}

scrollStory(P => {
  sObama(P); sSettlers(P); sPeachy(P); sPrice(P); sSecure(P);
  sOutskirts(P); sVictim(P); sNeverend(P); sScowl(P); sBlowup(P);
  paperTop(.6);
});
