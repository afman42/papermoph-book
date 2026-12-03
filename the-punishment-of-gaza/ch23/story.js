/* story.js — The Punishment of Gaza, ch23 "Making Monsters of Our Finest Young Men": one scene per step, drawn from P alone. */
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
function pgSmoke(x, y, s, a, t) {
  for (let i = 0; i < 4; i++) {
    const ti = Math.max(0, t - i * .15); if (ti <= 0) continue;
    dot(x + (i % 2 ? fs(1) : -fs(1)), y - i * fs(2.2) * ti, s * (0.5 + i * .3) * ti, '#4a4038', a * .85);
  }
}
function pgJet(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + s * 2.4, y + s * .5); ctx.lineTo(x + s * 1.2, y + s * .55);
  ctx.lineTo(x + s * 1.6, y + s * 1.2); ctx.lineTo(x + s * .8, y + s * .9); ctx.lineTo(x, y + s * 1.1);
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgCrosshair(x, y, r, col, a) {
  ring(x, y, r, col, 2, a);
  pgLine(x - r * 1.4, y, x - r * .5, y, col, a, 2); pgLine(x + r * .5, y, x + r * 1.4, y, col, a, 2);
  pgLine(x, y - r * 1.4, x, y - r * .5, col, a, 2); pgLine(x, y + r * .5, x, y + r * 1.4, col, a, 2);
}

function sFinest(P) {
  const a = win(P, at('finest', 0), at('finest', .25), at('targets', 0), at('targets', .25)); if (a <= 0) return;
  pgBg('#3a2c26', DEEP);
  for (let i = 0; i < 5; i++) pgHouse(cw * (.06 + i * .11), chh * .6, cw * .08, chh * .13, '#5a4636', a);
  const t = ramp(P, at('finest', .2), at('finest', .85));
  pgFigure(cw * .68, chh * .82, fs(2.8), PALE, a);
  pgFigure(cw * .78, chh * .82, fs(2.8), PALE, a);
  pgFigure(cw * .88, chh * .82, fs(2.8), PALE, a);
  pgJet(lerp(cw * .1, cw * .5, t), chh * .26, fs(2), '#8a7a68', a);
  text('DECEMBER 31, 2008', cw / 2, chh * .15, { size: 3, align: 'center', fill: PALE, a });
  text('GOOD BOYS FROM GOOD HOMES', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('OUR FINEST YOUNG MEN', fs(3), fs(4.5), { size: 3, a });
}
function sTargets(P) {
  const a = win(P, at('targets', 0), at('targets', .25), at('shifa', 0), at('shifa', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const t = ramp(P, at('targets', .2), at('targets', .9));
  const spots = [[.22, 'POLICE GRADUATION'], [.5, 'A MOSQUE'], [.78, 'A UNIVERSITY']];
  for (let i = 0; i < spots.length; i++) {
    const x = cw * spots[i][0];
    pgHouse(x - cw * .06, chh * .62, cw * .12, chh * .16, '#5a4636', a);
    pgCrosshair(x, chh * .66, fs(3), RED, a * .8);
    pgSmoke(x, chh * .6, fs(2.2), a, Math.max(0, t - i * .18));
    text(spots[i][1], x, chh * .88, { size: 2.3, align: 'center', fill: PALE, a });
  }
  pgJet(lerp(cw * .06, cw * .55, t), chh * .24, fs(2), '#8a7a68', a);
  text('THE "TARGET BANK"', cw / 2, chh * .15, { size: 3, align: 'center', fill: PALE, a });
  text('HUNDREDS OF BOMBS · NO RESISTANCE', cw / 2, chh * .96, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('BLACK SATURDAY', fs(3), fs(4.5), { size: 3, a });
}
function sShifa(P) {
  const a = win(P, at('shifa', 0), at('shifa', .25), at('count', 0), at('count', .25)); if (a <= 0) return;
  pgBg('#33241e', DEEP);
  pgBox(cw * .3, chh * .3, cw * .4, chh * .42, '#453228', a);
  text('+', cw * .5, chh * .52, { size: 7, align: 'center', fill: RED, a });
  const t = ramp(P, at('shifa', .2), at('shifa', .9));
  for (let i = 0; i < 8; i++) {
    const ti = ramp(P, at('shifa', .2 + i * .08), at('shifa', .35 + i * .08)); if (ti <= 0) continue;
    pgFigure(cw * (.14 + i * .1), chh * .86, fs(1.6), i % 2 ? STONE : PALE, a * ti);
  }
  text('SHIFA HOSPITAL', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('FULL TO BURSTING', cw / 2, chh * .95, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE DOCTOR', fs(3), fs(4.5), { size: 3, a });
}
function sCount(P) {
  const a = win(P, at('count', 0), at('count', .25), at('distinguish', 0), at('distinguish', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const t = ramp(P, at('count', .2), at('count', .85));
  const n = Math.round(375 * t);
  text(String(n), cw / 2, chh * .52, { size: 9, align: 'center', fill: RED, a });
  text('KILLED IN FOUR DAYS', cw / 2, chh * .64, { size: 2.8, align: 'center', fill: PALE, a });
  text('ABOUT HALF OF THEM CIVILIANS', cw / 2, chh * .74, { size: 2.6, align: 'center', fill: '#e8b34b', a: a * t });
  text('NOT INACCURACY — INEVITABILITY', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  chip('THE COUNT', fs(3), fs(4.5), { size: 3, a });
}
function sDistinguish(P) {
  const a = win(P, at('distinguish', 0), at('distinguish', .25), at('altitude', 0), at('altitude', .25)); if (a <= 0) return;
  pgBg('#2c201b', DEEP);
  const pairs = [['TRAFFIC COP', 'LAUNCHER'], ['CLINIC', 'CACHE'], ['1ST FLOOR', '2ND FLOOR']];
  for (let i = 0; i < pairs.length; i++) {
    const t = ramp(P, at('distinguish', .15 + i * .18), at('distinguish', .35 + i * .18)); if (t <= 0) continue;
    const y = chh * (.36 + i * .16);
    pgBox(cw * .12, y - fs(1.8), cw * .3, fs(3.4), '#453228', a * t);
    pgBox(cw * .58, y - fs(1.8), cw * .3, fs(3.4), '#453228', a * t);
    text(pairs[i][0], cw * .27, y + fs(.6), { size: 2.3, align: 'center', fill: PALE, a: a * t });
    text(pairs[i][1], cw * .73, y + fs(.6), { size: 2.3, align: 'center', fill: PALE, a: a * t });
    text('?', cw * .5, y + fs(.8), { size: 3.4, align: 'center', fill: RED, a: a * t });
  }
  text('THEY COULD NOT DISTINGUISH', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('DOZENS OF CHILDREN INSIDE', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('FROM THE AIR', fs(3), fs(4.5), { size: 3, a });
}
function sAltitude(P) {
  const a = win(P, at('altitude', 0), at('altitude', .25), at('questions', 0), at('questions', .25)); if (a <= 0) return;
  pgBg('#1c1410', DEEP);
  const t = ramp(P, at('altitude', .2), at('altitude', .85));
  pgJet(cw * .14, chh * .22, fs(2.2), '#8a7a68', a);
  const cx = cw * .55, cy = chh * .6;
  for (let i = 0; i < 6; i++) {
    const ang = i * Math.PI / 3, r = fs(3.2) * (0.6 + 0.4 * t);
    dot(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r * .7, fs(2), '#3d322a', a * .9);
  }
  dot(cx, cy, fs(2.6), '#3d322a', a);
  pgCrosshair(cx, cy, fs(4.2), RED, a * t);
  pgSmoke(cx, cy - fs(2), fs(2.4), a, Math.max(0, t - .45));
  text('THOUSANDS OF FEET UP', cw / 2, chh * .15, { size: 3, align: 'center', fill: PALE, a });
  text('STERILE AS AN INKBLOT', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('LOCK ON · PRESS · SMOKE', fs(3), fs(4.5), { size: 3, a });
}
function sQuestions(P) {
  const a = win(P, at('questions', 0), at('questions', .25), at('heroes', 0), at('heroes', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const qs = ['THE REFUGEE CHILDREN?', 'THE DISABLED, NO REHAB?', 'THE HATRED PLANTED?'];
  for (let i = 0; i < qs.length; i++) {
    const t = ramp(P, at('questions', .15 + i * .2), at('questions', .35 + i * .2)); if (t <= 0) continue;
    const y = chh * (.38 + i * .15);
    text(qs[i], cw / 2, y, { size: 2.8, align: 'center', fill: PALE, a: a * t });
  }
  text('DO THE PILOTS THINK?', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('A MILLION AND A HALF PEOPLE BELOW', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('THE QUESTIONS', fs(3), fs(4.5), { size: 3, a });
}
function sHeroes(P) {
  const a = win(P, at('heroes', 0), at('heroes', .25), at('marya', 0), at('marya', .25)); if (a <= 0) return;
  pgBg('#33241e', DEEP);
  const t = ramp(P, at('heroes', .2), at('heroes', .8));
  pgFigure(cw * .5, chh * .78, fs(3), PALE, a);
  dot(cw * .5, chh * .52, fs(2.2), '#e8b34b', a * t);
  text('★', cw * .5, chh * .53, { size: 3.4, align: 'center', fill: DEEP, a: a * t });
  for (let i = 0; i < 4; i++) pgFigure(cw * (.22 + i * .19), chh * .9, fs(1.7), STONE, a * .8);
  pgBox(cw * .14, chh * .26, cw * .72, chh * .1, '#453228', a * t);
  text('"WONDERFUL WORK" — THE SPOKESMAN', cw / 2, chh * .325, { size: 2.5, align: 'center', fill: PALE, a: a * t });
  text('WELCOMED AS HEROES', cw / 2, chh * .15, { size: 3, align: 'center', fill: PALE, a });
  text('SUBCONTRACTORS OF THE DECISION', cw / 2, chh * .97, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('THE HOMECOMING', fs(3), fs(4.5), { size: 3, a });
}
function sMarya(P) {
  const a = win(P, at('marya', 0), at('marya', .25), at('return', 0), at('return', .25)); if (a <= 0) return;
  pgBg('#2c201b', DEEP);
  const t = ramp(P, at('marya', .2), at('marya', .85));
  const x = lerp(cw * .3, cw * .62, t), y = chh * .72;
  ring(x - fs(2), y, fs(2.6), STONE, 2.5, a);
  ring(x + fs(2.6), y + fs(1), fs(1.4), STONE, 2.5, a);
  pgLine(x - fs(2), y, x + fs(1), y - fs(3.4), STONE, a, 2.5);
  pgLine(x + fs(1), y - fs(3.4), x + fs(2.6), y + fs(1), STONE, a, 2.5);
  dot(x + fs(.6), y - fs(5), fs(1.5), PALE, a);
  pgBox(x - fs(.4), y - fs(4.2), fs(2), fs(3), TERRA, a);
  text('MARYA AMAN · AGE SEVEN', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('SHE STEERS WITH HER CHIN', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('ALYN HOSPITAL, JERUSALEM', fs(3), fs(4.5), { size: 3, a });
}
function sReturn(P) {
  const a = ramp(P, at('return', 0), at('return', .3)); if (a <= 0) return;
  pgBg('#1c1410', DEEP);
  const t = ramp(P, at('return', .2), at('return', .9));
  pgJet(lerp(cw * .55, cw * .12, t), chh * .3, fs(2.2), '#8a7a68', a);
  pgSmoke(cw * .68, chh * .68, fs(2.8), a, t);
  pgHouse(cw * .6, chh * .66, cw * .13, chh * .14, '#5a4636', a);
  pgHouse(cw * .78, chh * .66, cw * .13, chh * .14, '#5a4636', a);
  text('RETURNING TO BASE', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('SAFELY — OR CALLOUS, CRUEL, BLIND?', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
}

scrollStory(P => {
  sFinest(P); sTargets(P); sShifa(P); sCount(P); sDistinguish(P); sAltitude(P);
  sQuestions(P); sHeroes(P); sMarya(P); sReturn(P);
  paperTop(.6);
});
