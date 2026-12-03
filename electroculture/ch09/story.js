/* story.js — Electroculture, unit 9 "Official Reports": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#14200f', DEEP = '#0d1207', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#7fae4c', GREY = '#8a94a0', PALE = '#e6e2d0', SOIL = '#4a3826', WOOD = '#6b5136', FROST = '#bcd8e8';

function bgGrad(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function figureGrower(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function soilBand(y, a) {
  ctx.globalAlpha = a; ctx.fillStyle = SOIL; ctx.fillRect(0, y, cw, chh - y); ctx.globalAlpha = 1;
}
function letterSheet(x, y, w, h, a, lines) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#8a8474'; ctx.lineWidth = 1.4; ctx.beginPath();
  for (let i = 0; i < lines; i++) { const ly = y + h * (.22 + i * .13); ctx.moveTo(x + w * .12, ly); ctx.lineTo(x + w * (.88 - (i % 2) * .18), ly); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function postApparatus(x, yBase, h, a, spark) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - fs(.5), yBase - h, fs(1), h);
  ctx.fillStyle = '#9aa5ad'; ctx.fillRect(x - fs(1.4), yBase - h - fs(2.6), fs(2.8), fs(2.6));
  ctx.strokeStyle = '#c8d2d8'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, yBase - h - fs(2.6)); ctx.lineTo(x, yBase - h - fs(6));
  ctx.moveTo(x, yBase - h - fs(1.4)); ctx.lineTo(x - fs(3.4), yBase - h - fs(1.4)); ctx.stroke(); ctx.globalAlpha = 1;
  if (spark > 0) dot(x, yBase - h - fs(6), fs(.7), GLOW, a * spark);
}
function wireLine(x1, y1, x2, y2, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col || '#c8d2d8'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function apricotTree(x, y, s, a, shoot) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - s * .09, y - s * .7, s * .18, s * .7);
  ctx.fillStyle = GREEN; ctx.beginPath();
  ctx.arc(x, y - s * 1.25, s * .62, 0, 7); ctx.arc(x - s * .45, y - s * .95, s * .42, 0, 7); ctx.arc(x + s * .45, y - s * .95, s * .42, 0, 7); ctx.fill();
  ctx.strokeStyle = GREEN; ctx.lineWidth = Math.max(2, s * .08); ctx.beginPath();
  for (let i = 0; i < 4; i++) { const sx = x - s * .5 + i * s * .33; ctx.moveTo(sx, y - s * 1.6); ctx.lineTo(sx, y - s * (1.6 + .5 * shoot)); }
  ctx.stroke();
  ctx.fillStyle = AMBER; ctx.beginPath();
  ctx.arc(x - s * .3, y - s * 1.1, s * .11, 0, 7); ctx.arc(x + s * .35, y - s * 1.35, s * .11, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function beanRow(x, y, s, a, col, tall) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .09); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * tall); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x - s * .3, y - s * tall * .55, s * .32, s * .15, -.6, 0, 7);
  ctx.ellipse(x + s * .3, y - s * tall * .75, s * .32, s * .15, .6, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function basketHarvest(x, y, s, a, full) {
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.lineTo(x + s, y); ctx.lineTo(x + s * .7, y + s * .8); ctx.lineTo(x - s * .7, y + s * .8); ctx.closePath(); ctx.fill();
  if (full > 0) { ctx.fillStyle = GREEN; ctx.beginPath(); ctx.ellipse(x, y - s * .15, s * .85, s * .3 * full, 0, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
}

function sLetter(P) {
  const a = win(P, at('letter', 0), at('letter', .25), at('chemist', 0), at('chemist', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  const rise = ramp(P, at('letter', .15), at('letter', .7));
  letterSheet(cw * .32, chh * (.52 - .18 * rise), cw * .36, chh * .34, a, 5);
  text('METZ · 5 AUGUST 1921', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: PALE, a });
  text('TO M. J. CHRISTOFLEAU', cw / 2, chh * .32, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('AN OFFICIAL LETTER', fs(3), fs(4.5), { size: 3, a });
}
function sChemist(P) {
  const a = win(P, at('chemist', 0), at('chemist', .25), at('apricot', 0), at('apricot', .25)); if (a <= 0) return;
  bgGrad('#182812', DEEP);
  soilBand(chh * .82, a);
  figureGrower(cw * .5, chh * .84, fs(3.4), PALE, a);
  const t = ramp(P, at('chemist', .3), at('chemist', .7));
  dot(cw * .5 + fs(3), chh * .52, fs(1.1), GLOW, a * t);
  text('M. SABATIER', cw / 2, chh * .28, { size: 3.2, align: 'center', fill: PALE, a });
  text('PRINCIPAL CHEMIST', cw / 2, chh * .36, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE TRIALS AT METZ', fs(3), fs(4.5), { size: 3, a });
}
function sApricot(P) {
  const a = win(P, at('apricot', 0), at('apricot', .25), at('frost', 0), at('frost', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .8, a);
  postApparatus(cw * .78, chh * .8, fs(7), a, ramp(P, at('apricot', .3), at('apricot', .6)));
  wireLine(cw * .78, chh * .8 - fs(8.4), cw * .42, chh * .8, a, GLOW);
  const cure = ramp(P, at('apricot', .35), at('apricot', .85));
  apricotTree(cw * .38, chh * .8, fs(5), a, cure);
  for (let i = 0; i < 3; i++) dot(cw * (.3 + i * .07), chh * (.42 + i * .04), fs(.7), RED, a * (1 - cure));
  text('PARASITE GONE', cw * .38, chh * .2, { size: 2.8, align: 'center', fill: RED, a: a * cure });
  text('VIGOROUS NEW SHOOTS', cw * .38, chh * .28, { size: 2.8, align: 'center', fill: GREEN, a: a * cure });
  chip('THE AILING APRICOT', fs(3), fs(4.5), { size: 3, a });
}
function sFrost(P) {
  const a = win(P, at('frost', 0), at('frost', .25), at('beans', 0), at('beans', .25)); if (a <= 0) return;
  bgGrad('#16202a', DEEP);
  soilBand(chh * .8, a);
  const fall = ramp(P, at('frost', .2), at('frost', .85));
  apricotTree(cw * .28, chh * .8, fs(4.6), a, 0); apricotTree(cw * .55, chh * .8, fs(5.2), a, 0); apricotTree(cw * .8, chh * .8, fs(4.4), a, 0);
  const r = rng(1921);
  for (let i = 0; i < 26; i++) { const fx = r() * cw, fy = (r() * .5 + fall * .4) * chh; dot(fx, fy, fs(.35), FROST, a * .9); }
  text('BLACK FROST · 6 DEGREES', cw / 2, chh * .22, { size: 3, align: 'center', fill: FROST, a });
  text('TREES IN BLOOM', cw / 2, chh * .3, { size: 2.6, align: 'center', fill: GREY, a });
  chip('FRUITING, MEDIOCRE', fs(3), fs(4.5), { size: 3, a });
}
function sBeans(P) {
  const a = win(P, at('beans', 0), at('beans', .25), at('drought', 0), at('drought', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .78, a);
  const grow = ramp(P, at('beans', .2), at('beans', .8));
  for (let i = 0; i < 4; i++) beanRow(cw * (.1 + i * .1), chh * .78, fs(3), a, GREEN, .5 + grow);
  for (let i = 0; i < 4; i++) beanRow(cw * (.6 + i * .1), chh * .78, fs(3), a, GREEN, .5 + grow);
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(cw * .485, chh * .3, fs(.5), chh * .48); ctx.globalAlpha = 1;
  postApparatus(cw * .26, chh * .78, fs(6), a, 1);
  text('WITH APPARATUS', cw * .26, chh * .2, { size: 2.6, align: 'center', fill: GREEN, a });
  text('COMPARATIVE', cw * .76, chh * .2, { size: 2.6, align: 'center', fill: GREY, a });
  text('SAME MANURING', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: PALE, a });
  chip('A FIELD DIVIDED IN TWO', fs(3), fs(4.5), { size: 3, a });
}
function sDrought(P) {
  const a = win(P, at('drought', 0), at('drought', .25), at('triple', 0), at('triple', .25)); if (a <= 0) return;
  bgGrad('#241d10', DEEP);
  soilBand(chh * .78, a);
  dot(cw * .82, chh * .18, fs(4), AMBER, a * .95); ring(cw * .82, chh * .18, fs(5), AMBER, 2, a * .6);
  const wilt = ramp(P, at('drought', .3), at('drought', .85));
  for (let i = 0; i < 4; i++) beanRow(cw * (.1 + i * .1), chh * .78, fs(3.2), a, GREEN, 1.5);
  for (let i = 0; i < 4; i++) beanRow(cw * (.6 + i * .1), chh * .78, fs(3.2), a, wilt > .5 ? '#c9a83c' : GREEN, 1.5 - .7 * wilt);
  text('RESISTED THE DROUGHT', cw * .26, chh * .3, { size: 2.6, align: 'center', fill: GREEN, a });
  text('TURNED YELLOW', cw * .76, chh * .3, { size: 2.6, align: 'center', fill: '#c9a83c', a: a * wilt });
  chip('THE JULY DROUGHT', fs(3), fs(4.5), { size: 3, a });
}
function sTriple(P) {
  const a = win(P, at('triple', 0), at('triple', .25), at('verdict', 0), at('verdict', .25)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .8, a);
  for (let i = 0; i < 3; i++) { const t = ramp(P, at('triple', .2 + i * .18), at('triple', .4 + i * .18)); basketHarvest(cw * (.16 + i * .16), chh * .62, fs(3), a * t, 1); }
  basketHarvest(cw * .78, chh * .62, fs(3), a, .45);
  text('3 ×', cw * .32, chh * .34, { size: 5, align: 'center', fill: GREEN, a });
  text('1 ×', cw * .78, chh * .34, { size: 5, align: 'center', fill: GREY, a });
  text('THREE TIMES THE CROP', cw / 2, chh * .88, { size: 3, align: 'center', fill: PALE, a });
  chip('THE HEADLINE RESULT', fs(3), fs(4.5), { size: 3, a });
}
function sVerdict(P) {
  const a = win(P, at('verdict', 0), at('verdict', .25), at('persevere', 0), at('persevere', .25)); if (a <= 0) return;
  bgGrad('#182812', DEEP);
  letterSheet(cw * .3, chh * .3, cw * .4, chh * .42, a, 6);
  const seal = ramp(P, at('verdict', .35), at('verdict', .65));
  ring(cw * .62, chh * .64, fs(2.4), RED, 3, a * seal); dot(cw * .62, chh * .64, fs(1), RED, a * seal * .6);
  text('MERITS ATTENTION', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: PALE, a });
  chip('THE OFFICIAL VERDICT', fs(3), fs(4.5), { size: 3, a });
}
function sPersevere(P) {
  const a = ramp(P, at('persevere', 0), at('persevere', .3)); if (a <= 0) return;
  bgGrad(SKY, DEEP);
  soilBand(chh * .8, a);
  const yrs = ['YEAR 1', 'YEAR 2', 'YEAR 3'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('persevere', .15 + i * .2), at('persevere', .35 + i * .2)); if (t <= 0) continue;
    const x = cw * (.2 + i * .3);
    beanRow(x, chh * .8, fs(3), a * t, GREEN, .8 + i * .35);
    text(yrs[i], x, chh * .9, { size: 2.5, align: 'center', fill: GREEN, a: a * t });
  }
  postApparatus(cw * .88, chh * .8, fs(6), a, 1);
  text('PERSEVERE TWO OR THREE YEARS', cw / 2, chh * .24, { size: 3, align: 'center', fill: PALE, a });
  chip('ON DIFFERENT CULTURES', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sLetter(P); sChemist(P); sApricot(P); sFrost(P); sBeans(P);
  sDrought(P); sTriple(P); sVerdict(P); sPersevere(P);
  paperTop(.6);
});
