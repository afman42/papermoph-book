/* story.js — The Punishment of Gaza, "7. The Little Ahmadinejads": one scene per step, drawn from P alone. */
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
function pgTower(x, y, w, h, col, a) {
  pgBox(x, y - h, w, h, col, a);
  const r = rng(Math.round(x * 10));
  for (let i = 0; i < 8; i++) pgBox(x + w * (.15 + r() * .6), y - h + h * (.08 + r() * .8), fs(.9), fs(.9), '#e8b34b', a * .8);
}
function pgPaper(x, y, w, h, a, lines) {
  pgBox(x, y, w, h, '#ffffff', a);
  for (let i = 0; i < lines; i++) pgBox(x + fs(1.2), y + fs(2) + i * fs(2.2), w - fs(2.4), fs(.7), STONE, a * .7);
}

function sNoose(P) {
  const a = win(P, at('noose', 0), at('noose', .25), at('lawyer', 0), at('lawyer', .25)); if (a <= 0) return;
  pgBg('#2c2620', DEEP);
  pgTower(cw * .72, chh * .82, cw * .16, chh * .5, '#3a352e', a);
  pgTower(cw * .06, chh * .82, cw * .12, chh * .36, '#332e27', a);
  const tighten = ramp(P, at('noose', .25), at('noose', .9));
  ring(cw * .42, chh * .52, fs(9 - 4.5 * tighten), RED, 3.5, a);
  pgLine(cw * .42, chh * .52 - fs(9 - 4.5 * tighten), cw * .42, chh * .18, RED, a, 3);
  const labels = ['FUEL', 'WATER', 'POWER', 'PHONES'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('noose', .3 + i * .1), at('noose', .45 + i * .1)); if (t <= 0) continue;
    text(labels[i], cw * .42, chh * (.44 + i * .07), { size: 2.4, align: 'center', fill: PALE, a: a * t * (1 - tighten * .4) });
  }
  text('A NOOSE FOR 1.5 MILLION PEOPLE', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('FROM ROCKET NUMBER EIGHT', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('JUNE 8, 2007', fs(3), fs(4.5), { size: 3, a });
}
function sLawyer(P) {
  const a = win(P, at('lawyer', 0), at('lawyer', .25), at('consensus', 0), at('consensus', .25)); if (a <= 0) return;
  pgBg('#33302a', DEEP);
  const dx = cw * .2, dy = chh * .56, dw = cw * .4, dh = chh * .2;
  pgBox(dx, dy, dw, dh, '#8a6f4d', a);
  pgPaper(dx + fs(2), dy - fs(2), fs(9), fs(6), a, 3);
  pgFigure(cw * .74, chh * .8, fs(3), TERRA, a);
  pgBox(cw * .74 - fs(1.6), chh * .8 - fs(5.4), fs(3.2), fs(.8), DEEP, a);
  text('A PROMINENT LAWYER', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('NOT CHASTISED · NOT SHUNNED', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE HIGHEST REACHES', fs(3), fs(4.5), { size: 3, a });
}
function sConsensus(P) {
  const a = win(P, at('consensus', 0), at('consensus', .25), at('satan', 0), at('satan', .25)); if (a <= 0) return;
  pgBg('#2e2a22', DEEP);
  const grow = ramp(P, at('consensus', .2), at('consensus', .9));
  ring(cw * .5, chh * .55, fs(3 + 8 * grow), TERRA, 2.5, a * .8);
  ring(cw * .5, chh * .55, fs(2 + 5 * grow), '#e8b34b', 2, a * .7);
  dot(cw * .5, chh * .55, fs(1.6), RED, a);
  for (let i = 0; i < 12; i++) {
    const ang = i * (Math.PI * 2 / 12);
    dot(cw * .5 + Math.cos(ang) * cw * .3 * grow, chh * .55 + Math.sin(ang) * chh * .26 * grow, fs(.8), STONE, a * grow);
  }
  text('FROM THE FRINGE TO THE HEART', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('NOW POLITICALLY CORRECT', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE CONSENSUS', fs(3), fs(4.5), { size: 3, a });
}
function sSatan(P) {
  const a = win(P, at('satan', 0), at('satan', .25), at('kahane', 0), at('kahane', .25)); if (a <= 0) return;
  pgBg('#241c16', DEEP);
  const words = ['"ERADICATE"', '"FLATTEN"', '"STARVE"'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('satan', .2 + i * .15), at('satan', .38 + i * .15)); if (t <= 0) continue;
    text(words[i], cw * (.28 + i * .22), chh * (.42 + (i % 2) * .12), { size: 2.8, align: 'center', fill: '#e8b34b', a: a * t });
  }
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('satan', .15 + i * .08), at('satan', .3 + i * .08)); if (t <= 0) continue;
    pgFigure(cw * (.14 + i * .12), chh * .84, fs(2), SKYBLUE, a * t);
  }
  text('LITTLE BLUE-AND-WHITE AHMADINEJADS', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('SATAN IS ALIVE AND KICKING HERE', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('NOT ONLY IN TEHRAN', fs(3), fs(4.5), { size: 3, a });
}
function sKahane(P) {
  const a = win(P, at('kahane', 0), at('kahane', .25), at('lebanon', 0), at('lebanon', .25)); if (a <= 0) return;
  pgBg('#2c2620', DEEP);
  pgFigure(cw * .3, chh * .78, fs(2.6), STONE, a * .6);
  pgLine(cw * .2, chh * .52, cw * .4, chh * .82, RED, a, 4);
  pgLine(cw * .4, chh * .52, cw * .2, chh * .82, RED, a, 4);
  pgFigure(cw * .7, chh * .78, fs(2.6), TERRA, a);
  dot(cw * .7, chh * .44, fs(2.2), '#e8b34b', a * .5);
  text('KAHANE: SHUNNED', cw * .3, chh * .2, { size: 2.8, align: 'center', fill: STONE, a });
  text('CASPI: STILL ADVISING', cw * .7, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('NO DIFFERENCE IN PRINCIPLE OR MORALITY', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THEN AND NOW', fs(3), fs(4.5), { size: 3, a });
}
function sLebanon(P) {
  const a = win(P, at('lebanon', 0), at('lebanon', .25), at('poetry', 0), at('poetry', .25)); if (a <= 0) return;
  pgBg('#33241c', DEEP);
  const quotes = ['"ANOTHER KFAR KANA"', '"FLATTEN VILLAGES"', '"GRIND LEBANON"'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('lebanon', .2 + i * .15), at('lebanon', .38 + i * .15)); if (t <= 0) continue;
    pgBox(cw * (.14 + i * .06), chh * (.34 + i * .16), cw * .62, fs(4.6), PALE, a * t * .92);
    text(quotes[i], cw * (.17 + i * .06), chh * (.34 + i * .16) + fs(3.4), { size: 2.7, fill: '#3a2c20', a: a * t });
  }
  text('SUMMER 2006 · THE BEGINNINGS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('A JUSTICE MINISTER · A MINISTER · A GENERAL', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('THE SECOND LEBANON WAR', fs(3), fs(4.5), { size: 3, a });
}
function sPoetry(P) {
  const a = win(P, at('poetry', 0), at('poetry', .25), at('list', 0), at('list', .25)); if (a <= 0) return;
  pgBg('#3a332a', '#241e16');
  const bx = cw * .5, by = chh * .52;
  ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx - cw * .2, by - chh * .12); ctx.lineTo(bx - cw * .2, by + chh * .14); ctx.lineTo(bx, by + chh * .22); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx + cw * .2, by - chh * .12); ctx.lineTo(bx + cw * .2, by + chh * .14); ctx.lineTo(bx, by + chh * .22); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  pgLine(bx, by, bx, by + chh * .22, STONE, a, 2);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('poetry', .25 + i * .12), at('poetry', .4 + i * .12)); if (t <= 0) continue;
    pgBox(bx - cw * .17, by - chh * .05 + i * fs(3), cw * .14, fs(.8), RED, a * t * .8);
    pgBox(bx + cw * .03, by - chh * .05 + i * fs(3), cw * .14, fs(.8), RED, a * t * .8);
  }
  text('"PLOWS AND SALT"', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('"SO NO INHABITANT REMAINS"', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE POET', fs(3), fs(4.5), { size: 3, a });
}
function sList(P) {
  const a = win(P, at('list', 0), at('list', .25), at('portrait', 0), at('portrait', .25)); if (a <= 0) return;
  pgBg('#26221e', DEEP);
  const roles = ['A RABBI', 'MINISTERS', 'GENERALS', 'A MAYOR', 'A POET', 'A LAWYER'];
  for (let i = 0; i < roles.length; i++) {
    const t = ramp(P, at('list', .15 + i * .09), at('list', .3 + i * .09)); if (t <= 0) continue;
    const y = chh * (.34 + i * .09);
    pgBox(cw * .22, y, cw * .56, fs(3.6), '#3a352e', a * t);
    text(roles[i], cw * .26, y + fs(2.6), { size: 2.4, fill: PALE, a: a * t });
    dot(cw * .74, y + fs(1.8), fs(.9), STONE, a * t);
  }
  text('THE LIST RUNS ON', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('NOT ONE CASTIGATED · NOT ONE SHUNNED', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE PROPOSALS', fs(3), fs(4.5), { size: 3, a });
}
function sPortrait(P) {
  const a = ramp(P, at('portrait', 0), at('portrait', .3)); if (a <= 0) return;
  pgBg('#2e2620', DEEP);
  const fx = cw * .5, fy = chh * .5;
  ctx.globalAlpha = a; ctx.strokeStyle = '#8a6f4d'; ctx.lineWidth = 6;
  ctx.strokeRect(fx - cw * .17, fy - chh * .26, cw * .34, chh * .52); ctx.globalAlpha = 1;
  pgBox(fx - cw * .17, fy - chh * .26, cw * .34, chh * .52, '#241a12', a);
  dot(fx, fy - chh * .1, fs(3.2), STONE, a);
  pgBox(fx - fs(3), fy - chh * .02, fs(6), chh * .2, STONE, a);
  const dark = ramp(P, at('portrait', .3), at('portrait', .9));
  pgBox(fx - cw * .17, fy - chh * .26, cw * .34, chh * .52, DEEP, a * dark * .45);
  text('THIS IS WHAT WE LOOK LIKE', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('THIS IS OUR MORAL PORTRAIT', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE PORTRAIT', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sNoose(P); sLawyer(P); sConsensus(P); sSatan(P); sKahane(P);
  sLebanon(P); sPoetry(P); sList(P); sPortrait(P);
  paperTop(.6);
});
