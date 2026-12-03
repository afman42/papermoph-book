/* story.js — Defying Gravity, chapter 18 "Wagner In The Trees": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';
const WATER = '#2f6f9f', MINT = '#7fc9a8';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function clockFace(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function sunDisc(x, y, r, a, dim) {
  dot(x, y, r, AMBER, a * (dim ? .35 : .95));
  ring(x, y, r * 1.25, AMBER, 2, a * (dim ? .25 : .6));
}
function pine(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .07, y - s * .3, s * .14, s * .3);
  ctx.fillStyle = '#2c5a3a'; ctx.beginPath();
  ctx.moveTo(x - s * .5, y - s * .25); ctx.lineTo(x, y - s * 1.7); ctx.lineTo(x + s * .5, y - s * .25); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .38, y - s * .85); ctx.lineTo(x, y - s * 2.1); ctx.lineTo(x + s * .38, y - s * .85); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function dog(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#8a6a42';
  ctx.beginPath(); ctx.ellipse(x, y, s * 1.5, s * .8, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(x + s * 1.5, y - s * .7, s * .65, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + s * 1.2, y - s * 1.2); ctx.lineTo(x + s * 1.35, y - s * 1.9); ctx.lineTo(x + s * 1.6, y - s * 1.25); ctx.fill();
  ctx.fillRect(x - s * 1.1, y + s * .5, s * .3, s * .9); ctx.fillRect(x + s * .8, y + s * .5, s * .3, s * .9); ctx.globalAlpha = 1;
}

function sChemistry(P) {
  const a = win(P, at('chemistry', 0), at('chemistry', .25), at('teacher', 0), at('teacher', .25)); if (a <= 0) return;
  bg('#121c26', DEEP);
  // flasks on a lab bench
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .14, chh * .62, cw * .72, chh * .03); ctx.globalAlpha = 1;
  const flaskCols = [RED, GREY, '#3a4a5a'];
  for (let i = 0; i < 3; i++) {
    const x = cw * (.28 + i * .2), y = chh * .62;
    ctx.globalAlpha = a; ctx.fillStyle = flaskCols[i]; ctx.beginPath();
    ctx.moveTo(x - fs(1.8), y); ctx.lineTo(x - fs(.5), y - fs(2.4)); ctx.lineTo(x - fs(.5), y - fs(3.6));
    ctx.lineTo(x + fs(.5), y - fs(3.6)); ctx.lineTo(x + fs(.5), y - fs(2.4)); ctx.lineTo(x + fs(1.8), y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  figure(cw * .5, chh * .88, fs(2.6), PALE, a);
  text('BARELY A PASSING GRADE', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('FALL 1927: SENIOR CHEMISTRY', fs(3), fs(4.5), { size: 3, a });
}
function sTeacher(P) {
  const a = win(P, at('teacher', 0), at('teacher', .25), at('trail', 0), at('trail', .25)); if (a <= 0) return;
  bg('#14202c', DEEP);
  figure(cw * .34, chh * .8, fs(3.2), AMBER, a);
  // rising grade line
  const rise = ramp(P, at('teacher', .15), at('teacher', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .66);
  ctx.lineTo(cw * (.5 + .38 * rise), chh * (.66 - .34 * rise)); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * (.5 + .38 * rise), chh * (.66 - .34 * rise), fs(1), GREEN, a);
  text('?', cw * .34, chh * .3, { size: 4.4, align: 'center', fill: GREY, a });
  text('A DRAMATIC IMPROVEMENT', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE TEACHER IS PUZZLED', fs(3), fs(4.5), { size: 3, a });
}
function sTrail(P) {
  const a = win(P, at('trail', 0), at('trail', .25), at('iceboats', 0), at('iceboats', .25)); if (a <= 0) return;
  bg('#12221c', DEEP);
  pine(cw * .14, chh * .78, fs(6), a); pine(cw * .86, chh * .8, fs(7), a); pine(cw * .3, chh * .7, fs(4.4), a);
  // wooded trail
  ctx.globalAlpha = a; ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = fs(1.2); ctx.beginPath();
  ctx.moveTo(cw * .1, chh * .92); ctx.quadraticCurveTo(cw * .5, chh * .72, cw * .9, chh * .88); ctx.stroke(); ctx.globalAlpha = 1;
  const walk = ramp(P, at('trail', .15), at('trail', .8));
  const wx = cw * (.3 + .18 * walk);
  figure(wx, chh * .8, fs(2.4), GLOW, a);
  figure(wx + fs(2.6), chh * .8, fs(2.1), PALE, a);
  figure(cw * .76, chh * .84, fs(2.8), AMBER, a);
  const dawn = ramp(P, at('trail', .55), at('trail', .85));
  text('"AH….NOW I UNDERSTAND!"', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a: a * (.3 + .7 * dawn) });
  chip('SPRING 1928, ON THE TRAIL', fs(3), fs(4.5), { size: 3, a });
}
function sIceboats(P) {
  const a = win(P, at('iceboats', 0), at('iceboats', .25), at('picnic', 0), at('picnic', .25)); if (a <= 0) return;
  bg('#16242f', DEEP);
  // frozen lake
  ctx.globalAlpha = a; ctx.fillStyle = '#b8cdd8'; ctx.fillRect(0, chh * .68, cw, chh * .32); ctx.globalAlpha = 1;
  const race = ramp(P, at('iceboats', .15), at('iceboats', .9));
  for (let i = 0; i < 2; i++) {
    const x = cw * (.15 + .55 * race + i * .1), y = chh * (.66 - i * .04);
    ctx.globalAlpha = a; ctx.fillStyle = '#8a5a2e'; ctx.fillRect(x, y, fs(5), fs(.7));
    ctx.fillStyle = PALE; ctx.beginPath();
    ctx.moveTo(x + fs(2), y - fs(4.4)); ctx.lineTo(x + fs(2), y); ctx.lineTo(x + fs(4.4), y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(x + fs(.6), y + fs(1.2)); ctx.lineTo(x + fs(4.4), y + fs(1.2)); ctx.stroke(); ctx.globalAlpha = 1;
  }
  text('RACING ICEBOATS ON THE SAME LAKE', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('GRADUATION, SPRING 1928', cw / 2, chh * .3, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('VERY MUCH IN LOVE', fs(3), fs(4.5), { size: 3, a });
}
function sPicnic(P) {
  const a = win(P, at('picnic', 0), at('picnic', .25), at('music', 0), at('music', .25)); if (a <= 0) return;
  bg('#1c2a38', DEEP);
  sunDisc(cw * .84, chh * .18, fs(3.2), a, false);
  pine(cw * .1, chh * .72, fs(5.4), a); pine(cw * .9, chh * .74, fs(6), a);
  // pool
  ctx.globalAlpha = a; ctx.fillStyle = WATER; ctx.fillRect(cw * .6, chh * .6, cw * .3, chh * .16); ctx.globalAlpha = 1;
  // picnic blankets and a hundred guests
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.fillRect(cw * .2, chh * .68, cw * .2, chh * .04); ctx.globalAlpha = 1;
  const r = rng(20);
  for (let i = 0; i < 24; i++) figure(cw * (.12 + r() * .7), chh * (.72 + r() * .2), fs(1.1), GREY, a * .85);
  text('HAWTHORNE FARM — A PICNIC?', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('SEPTEMBER 8, 1928', cw / 2, chh * .3, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('A HUNDRED GUESTS, SOME STILL DRIPPING', fs(3), fs(4.5), { size: 3, a });
}
function sMusic(P) {
  const a = win(P, at('music', 0), at('music', .25), at('ceremony', 0), at('ceremony', .25)); if (a <= 0) return;
  bg('#12221a', DEEP);
  pine(cw * .2, chh * .82, fs(7), a); pine(cw * .5, chh * .84, fs(8), a); pine(cw * .8, chh * .82, fs(7), a);
  // hidden loudspeakers
  const notes = ['♪', '♫', '♪'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('music', .2 + i * .18), at('music', .45 + i * .18)); if (t <= 0) continue;
    const x = cw * (.2 + i * .3), y = chh * (.3 - .06 * t);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#39424d'; ctx.fillRect(x - fs(1.2), chh * .38, fs(2.4), fs(2)); ctx.globalAlpha = 1;
    text(notes[i], x, y, { size: 4, align: 'center', fill: AMBER, a: a * t });
    ring(x, chh * .4, fs(2 + 3 * t), AMBER, 2, a * (1 - t) * .7);
  }
  text('WAGNER FROM THE TREETOPS', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  chip('LOUDSPEAKERS HIDDEN IN THE PINES', fs(3), fs(4.5), { size: 3, a });
}
function sCeremony(P) {
  const a = win(P, at('ceremony', 0), at('ceremony', .25), at('dog', 0), at('dog', .25)); if (a <= 0) return;
  bg('#2a2016', DEEP);
  // setting sun through tall trees
  const set = ramp(P, at('ceremony', .15), at('ceremony', .8));
  dot(cw * .5, chh * (.3 + .16 * set), fs(4.6), AMBER, a * .9);
  pine(cw * .12, chh * .86, fs(7), a); pine(cw * .88, chh * .86, fs(7), a); pine(cw * .28, chh * .9, fs(5), a); pine(cw * .72, chh * .9, fs(5), a);
  // the couple over the brink of the hill
  figure(cw * .46, chh * .82, fs(2.8), GLOW, a);
  figure(cw * .55, chh * .82, fs(2.5), PALE, a);
  // pink and lavender bouquet
  dot(cw * .58, chh * .68, fs(.9), '#e8a7c9', a);
  dot(cw * .6, chh * .7, fs(.8), '#b7a7eb', a);
  text('THE RING SERVICE, READ WITHOUT A BOOK', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('UNITED IN MARRIAGE', fs(3), fs(4.5), { size: 3, a });
}
function sDog(P) {
  const a = win(P, at('dog', 0), at('dog', .25), at('honeymoon', 0), at('honeymoon', .25)); if (a <= 0) return;
  bg('#16202a', DEEP);
  figure(cw * .44, chh * .78, fs(2.8), GLOW, a);
  figure(cw * .53, chh * .78, fs(2.5), PALE, a);
  dog(cw * .48, chh * .86, fs(1.6), a);
  text('DONOVAN TROTSKY', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('"BEST DOG," IF NOT EXACTLY BEST MAN', cw / 2, chh * .3, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('NO WEDDING PARTY', fs(3), fs(4.5), { size: 3, a });
}
function sHoneymoon(P) {
  const a = win(P, at('honeymoon', 0), at('honeymoon', .25), at('elnido', 0), at('elnido', .25)); if (a <= 0) return;
  bg('#141c2c', DEEP);
  // route east: New York, then Green Cove, Florida
  const route = ramp(P, at('honeymoon', .15), at('honeymoon', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.setLineDash([6, 6]); ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .7);
  ctx.quadraticCurveTo(cw * .55, chh * .25, cw * (.2 + .6 * route), chh * (.7 - .35 * route)); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  dot(cw * .2, chh * .7, fs(1.3), GREY, a);
  text('ZANESVILLE', cw * .2, chh * .8, { size: 2.5, align: 'center', fill: GREY, a });
  const t1 = ramp(P, at('honeymoon', .45), at('honeymoon', .6));
  dot(cw * .62, chh * .4, fs(1.3), AMBER, a * t1);
  text('NEW YORK CITY', cw * .62, chh * .5, { size: 2.5, align: 'center', fill: AMBER, a: a * t1 });
  const t2 = ramp(P, at('honeymoon', .7), at('honeymoon', .85));
  dot(cw * .8, chh * .35, fs(1.3), GREEN, a * t2);
  text('GREEN COVE, FLORIDA', cw * .8, chh * .25, { size: 2.5, align: 'center', fill: GREEN, a: a * t2 });
  text('TWO WEEKS IN THE EAST', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE HONEYMOON PLAN', fs(3), fs(4.5), { size: 3, a });
}
function sElnido(P) {
  const a = win(P, at('elnido', 0), at('elnido', .25), at('teapot', 0), at('teapot', .25)); if (a <= 0) return;
  bg('#12202a', DEEP);
  // little pool-side cottage
  const cx = cw * .3, cy = chh * .46, cwid = cw * .3, chgt = chh * .26;
  ctx.globalAlpha = a; ctx.fillStyle = '#3a4a5a'; ctx.fillRect(cx, cy, cwid, chgt);
  ctx.beginPath(); ctx.moveTo(cx - cwid * .08, cy); ctx.lineTo(cx + cwid / 2, cy - chgt * .55); ctx.lineTo(cx + cwid * 1.08, cy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = AMBER; ctx.fillRect(cx + cwid * .38, cy + chgt * .3, cwid * .24, chgt * .7); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = WATER; ctx.fillRect(cw * .66, chh * .62, cw * .26, chh * .14); ctx.globalAlpha = 1;
  pine(cw * .14, chh * .8, fs(5.4), a);
  text('"EL NIDO" — THE NEST', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: AMBER, a });
  text('THEIR FIRST HOME TOGETHER', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE POOL-SIDE COTTAGE', fs(3), fs(4.5), { size: 3, a });
}
function sTeapot(P) {
  const a = ramp(P, at('teapot', 0), at('teapot', .3)); if (a <= 0) return;
  bg('#14202a', DEEP);
  // shelf
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .2, chh * .68, cw * .6, chh * .03); ctx.globalAlpha = 1;
  // mint-green teapot with gold lettering
  const tx = cw * .5, ty = chh * .55;
  ctx.globalAlpha = a; ctx.fillStyle = MINT; ctx.beginPath();
  ctx.ellipse(tx, ty, fs(4.6), fs(3.4), 0, 0, 7); ctx.fill();
  ctx.fillRect(tx - fs(1.4), ty - fs(4.2), fs(2.8), fs(1)); ctx.globalAlpha = 1;
  dot(tx, ty - fs(4.4), fs(.7), MINT, a);
  ctx.globalAlpha = a; ctx.strokeStyle = MINT; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(tx + fs(5.2), ty - fs(.6), fs(1.8), -1.2, 1.2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(tx - fs(4.2), ty - fs(1)); ctx.lineTo(tx - fs(6.4), ty - fs(2.2)); ctx.stroke(); ctx.globalAlpha = 1;
  text('El Nido', tx, ty + fs(.8), { size: 3.2, align: 'center', fill: AMBER, a, italic: true });
  // other shelves to come
  const more = ramp(P, at('teapot', .35), at('teapot', .9));
  for (let i = 0; i < 3; i++) {
    ctx.globalAlpha = a * more * .5; ctx.fillStyle = '#5a4632';
    ctx.fillRect(cw * (.12 + i * .06), chh * (.2 + i * .05), cw * .2, chh * .015); ctx.globalAlpha = 1;
  }
  text('HOW MANY SHELVES IN THE YEARS AHEAD?', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
}

scrollStory(P => {
  sChemistry(P); sTeacher(P); sTrail(P); sIceboats(P); sPicnic(P); sMusic(P);
  sCeremony(P); sDog(P); sHoneymoon(P); sElnido(P); sTeapot(P);
  paperTop(.6);
});
