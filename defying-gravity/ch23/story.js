/* story.js — Defying Gravity, chapter 21 "Gravity & Electricity, Space & Time": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function paper(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.globalAlpha = 1;
}
function starfield(a, seed) {
  const r = rng(seed || 11);
  for (let i = 0; i < 45; i++) dot(r() * cw, r() * chh * .75, 1.2, PALE, a * .6);
}
function membrane(a, dip) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const y = chh * (.38 + i * .08); ctx.beginPath(); ctx.moveTo(cw * .08, y);
    ctx.quadraticCurveTo(cw * .5, y + dip * fs(3), cw * .92, y); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function sForces(P) {
  const a = win(P, at('forces', 0), at('forces', .25), at('mystery', 0), at('mystery', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const names = ['GRAVITY', 'ELECTROMAGNETISM', 'WEAK', 'STRONG'];
  const cols = [AMBER, GLOW, GREY, RED];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('forces', .15 + i * .12), at('forces', .3 + i * .12)); if (t <= 0) continue;
    const x = cw * (.18 + i * .21), y = chh * .52;
    dot(x, y, fs(2.6), cols[i], a * t);
    text(names[i], x, chh * .68, { size: 2.3, align: 'center', fill: cols[i], a: a * t });
  }
  text('FOUR FORCES TODAY — TWO IN THE 1920s', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  chip('THE FUNDAMENTAL FORCES', fs(3), fs(4.5), { size: 3, a });
}
function sMystery(P) {
  const a = win(P, at('mystery', 0), at('mystery', .25), at('newton', 0), at('newton', .25)); if (a <= 0) return;
  bg('#0c1424', DEEP); starfield(a);
  dot(cw * .5, chh * .55, fs(4), '#3a6ea5', a);
  ring(cw * .5, chh * .55, fs(8), GREY, 1.5, a * .7);
  dot(cw * .5 + fs(8), chh * .55, fs(1.2), PALE, a);
  text('KNOWN LONGEST · EXPLAINED LEAST', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('AND NOT YET MANIPULATED AT ALL', cw / 2, chh * .28, { size: 2.8, align: 'center', fill: GREY, a });
  chip('GRAVITY, THE MYSTERY', fs(3), fs(4.5), { size: 3, a });
}
function sNewton(P) {
  const a = win(P, at('newton', 0), at('newton', .25), at('equations', 0), at('equations', .25)); if (a <= 0) return;
  bg('#121a16', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .46, chh * .5, cw * .06, chh * .3);
  ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(cw * .49, chh * .4, fs(6), 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  const fall = ramp(P, at('newton', .3), at('newton', .7));
  dot(cw * .56, chh * (.42 + .3 * fall), fs(1.4), RED, a);
  text('A “SUBTLE MEDIUM”', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('EVERYTHING CONNECTED TO EVERYTHING', cw / 2, chh * .24, { size: 2.6, align: 'center', fill: GREY, a });
  chip('NEWTON’S APPLE', fs(3), fs(4.5), { size: 3, a });
}
function sEquations(P) {
  const a = win(P, at('equations', 0), at('equations', .25), at('einstein', 0), at('einstein', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  paper(cw * .5, chh * .5, cw * .52, chh * .46, a);
  text('MORE MASS → MORE GRAVITY', cw * .5, chh * .4, { size: 2.8, align: 'center', fill: '#2a2a2a', a });
  text('MORE DISTANCE → LESS EFFECT', cw * .5, chh * .48, { size: 2.8, align: 'center', fill: '#2a2a2a', a });
  text('MEASURED — NEVER EXPLAINED', cw * .5, chh * .6, { size: 2.7, align: 'center', fill: RED, a });
  chip('300 YEARS OF MATHEMATICS', fs(3), fs(4.5), { size: 3, a });
}
function sEinstein(P) {
  const a = win(P, at('einstein', 0), at('einstein', .25), at('eclipse', 0), at('eclipse', .25)); if (a <= 0) return;
  bg('#0c1626', DEEP);
  const dip = ramp(P, at('einstein', .2), at('einstein', .7));
  membrane(a, dip);
  dot(cw * .5, chh * .44, fs(3.4), AMBER, a);
  dot(cw * .74, chh * .4, fs(1.3), GLOW, a);
  text('1916: GRAVITY IS CURVED SPACE', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  chip('THE RUBBER MEMBRANE', fs(3), fs(4.5), { size: 3, a });
}
function sEclipse(P) {
  const a = win(P, at('eclipse', 0), at('eclipse', .25), at('breach', 0), at('breach', .25)); if (a <= 0) return;
  bg('#080c14', DEEP); starfield(a, 23);
  dot(cw * .5, chh * .46, fs(4.5), DEEP, a); ring(cw * .5, chh * .46, fs(4.8), AMBER, 2.5, a);
  const shift = ramp(P, at('eclipse', .3), at('eclipse', .75)) * fs(1.6);
  dot(cw * .5 - fs(7) - shift, chh * .4, fs(.9), PALE, a);
  dot(cw * .5 + fs(7) + shift, chh * .52, fs(.9), PALE, a);
  text('1919 · AFRICA', cw / 2, chh * .16, { size: 3, align: 'center', fill: AMBER, a });
  text('THE STARS APPEARED SHIFTED', cw / 2, chh * .78, { size: 2.9, align: 'center', fill: PALE, a });
  chip('LIGHT, BENT', fs(3), fs(4.5), { size: 3, a });
}
function sBreach(P) {
  const a = win(P, at('breach', 0), at('breach', .25), at('article', 0), at('article', .25)); if (a <= 0) return;
  bg('#121822', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a4c';
  ctx.fillRect(cw * .06, chh * .4, cw * .34, chh * .34); ctx.fillRect(cw * .6, chh * .4, cw * .34, chh * .34); ctx.globalAlpha = 1;
  const step = ramp(P, at('breach', .3), at('breach', .7));
  dot(cw * (.5), chh * (.8 - .12 * step), fs(1.6), GLOW, a);
  text('EXPLAINED IN THE COSMOS', cw * .23, chh * .3, { size: 2.4, align: 'center', fill: GREY, a });
  text('UNUSABLE ON THE FLOOR', cw * .77, chh * .3, { size: 2.4, align: 'center', fill: GREY, a });
  text('BROWN STEPS IN', cw / 2, chh * .9, { size: 3, align: 'center', fill: GLOW, a });
  chip('INTO THE BREACH', fs(3), fs(4.5), { size: 3, a });
}
function sArticle(P) {
  const a = win(P, at('article', 0), at('article', .25), at('condition', 0), at('condition', .25)); if (a <= 0) return;
  bg('#141a26', DEEP);
  paper(cw * .5, chh * .5, cw * .5, chh * .5, a);
  text('SCIENCE AND INVENTION', cw * .5, chh * .36, { size: 2.9, align: 'center', fill: '#2a2a2a', a });
  text('AUGUST 1929', cw * .5, chh * .44, { size: 2.6, align: 'center', fill: '#5a5a5a', a });
  text('“CONTROLLING GRAVITATION”', cw * .5, chh * .56, { size: 2.8, align: 'center', fill: '#2a2a2a', a });
  text('NEVER “ANTIGRAVITY”', cw * .5, chh * .64, { size: 2.6, align: 'center', fill: RED, a });
  chip('BROWN, IN HIS OWN WORDS', fs(3), fs(4.5), { size: 3, a });
}
function sCondition(P) {
  const a = win(P, at('condition', 0), at('condition', .25), at('mathonly', 0), at('mathonly', .25)); if (a <= 0) return;
  bg('#0e1626', DEEP);
  const dissolve = ramp(P, at('condition', .25), at('condition', .8));
  ctx.globalAlpha = a * (1 - dissolve * .7); ctx.fillStyle = '#8a94a0';
  ctx.fillRect(cw * .38, chh * .38, cw * .24, chh * .24); ctx.globalAlpha = 1;
  for (let i = 0; i < 8; i++) {
    const ang = i * 2.4, r = fs(3 + 4 * dissolve);
    dot(cw * .5 + Math.cos(ang) * r, chh * .5 + Math.sin(ang) * r * .8, fs(.8), i % 2 ? GLOW : AMBER, a * dissolve);
  }
  text('MATTER = AN “ELECTRICAL CONDITION”', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('SO ELECTRICITY IS TIED TO GRAVITY', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('THE LOGIC OF THE LINK', fs(3), fs(4.5), { size: 3, a });
}
function sMathonly(P) {
  const a = win(P, at('mathonly', 0), at('mathonly', .25), at('bridge', 0), at('bridge', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  text('E = ?', cw / 2, chh * .42, { size: 5, align: 'center', fill: PALE, a });
  text('PURELY MATHEMATICAL', cw / 2, chh * .58, { size: 3.1, align: 'center', fill: AMBER, a });
  text('NO LABORATORY TEST · NO DEMONSTRATION', cw / 2, chh * .66, { size: 2.6, align: 'center', fill: GREY, a });
  chip('EINSTEIN’S FIELD THEORY', fs(3), fs(4.5), { size: 3, a });
}
function sBridge(P) {
  const a = win(P, at('bridge', 0), at('bridge', .25), at('future', 0), at('future', .25)); if (a <= 0) return;
  bg('#0c1626', DEEP);
  dot(cw * .16, chh * .62, fs(2.6), GLOW, a); dot(cw * .84, chh * .62, fs(2.6), AMBER, a);
  text('ELECTRICITY', cw * .16, chh * .76, { size: 2.5, align: 'center', fill: GLOW, a });
  text('GRAVITATION', cw * .84, chh * .76, { size: 2.5, align: 'center', fill: AMBER, a });
  const grow = ramp(P, at('bridge', .2), at('bridge', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .58); ctx.quadraticCurveTo(cw * .5, chh * .34, cw * (.2 + .6 * grow), chh * .58 - (chh * .58 - chh * .58) * grow); ctx.stroke(); ctx.globalAlpha = 1;
  text('THE BRIDGE — FROM 1923', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  chip('“THE BACKBONE OF THE UNIVERSE”', fs(3), fs(4.5), { size: 3, a });
}
function sFuture(P) {
  const a = ramp(P, at('future', 0), at('future', .3)); if (a <= 0) return;
  bg('#0c1424', DEEP); starfield(a, 31);
  dot(cw * .78, chh * .3, fs(2.6), RED, a);
  text('MARS', cw * .78, chh * .42, { size: 2.6, align: 'center', fill: RED, a });
  const fly = ramp(P, at('future', .2), at('future', .8));
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath();
  const fx = cw * (.2 + .45 * fly), fy = chh * (.68 - .3 * fly);
  ctx.moveTo(fx, fy); ctx.lineTo(fx + fs(4), fy + fs(.8)); ctx.lineTo(fx, fy + fs(1.6)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('LINERS · CARS · PLANES · SPACE CARS', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('CURVED SPACE — BENT TIME?', cw / 2, chh * .86, { size: 3.2, align: 'center', fill: AMBER, a });
}

scrollStory(P => {
  sForces(P); sMystery(P); sNewton(P); sEquations(P); sEinstein(P); sEclipse(P);
  sBreach(P); sArticle(P); sCondition(P); sMathonly(P); sBridge(P); sFuture(P);
  paperTop(.6);
});
