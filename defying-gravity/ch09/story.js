/* story.js — Defying Gravity, chapter 7 "Preparation And Inspiration": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function stars(a, seed, n) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) dot(cw * r(), chh * r() * .55, fs(.35 + r() * .5), PALE, a * (.4 + .6 * r()));
}
function flash(x, y, r, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  for (let i = 0; i < 8; i++) { const ang = i * Math.PI / 4; ctx.moveTo(x + Math.cos(ang) * r * .4, y + Math.sin(ang) * r * .4); ctx.lineTo(x + Math.cos(ang) * r, y + Math.sin(ang) * r); }
  ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y, r * .22, col, a);
}

function sPrecoded(P) {
  const a = win(P, at('precoded', 0), at('precoded', .2), at('library', 0), at('library', .25)); if (a <= 0) return;
  bg('#0d1426', DEEP);
  stars(a, 11, 30);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c2438'; ctx.beginPath(); ctx.arc(cw * .5, chh * .48, fs(9), 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  const t = ramp(P, at('precoded', .25), at('precoded', .8));
  dot(cw * .5, chh * .48, fs(2.2), GLOW, a * t);
  ring(cw * .5, chh * .48, fs(3.6), GLOW, 2, a * t * .8);
  ctx.globalAlpha = a * t; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .48 - fs(9)); ctx.lineTo(cw * .82, chh * .14); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  dot(cw * .82, chh * .14, fs(1.6), AMBER, a * t);
  text('A DIFFERENT WELL', cw / 2, chh * .84, { size: 3, align: 'center', fill: GREY, a });
  chip('PRE-CODED IDEAS', fs(3), fs(4.5), { size: 3, a });
}
function sLibrary(P) {
  const a = win(P, at('library', 0), at('library', .25), at('eureka', 0), at('eureka', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d';
  for (let r = 0; r < 3; r++) { ctx.fillRect(cw * .1, chh * (.3 + r * .18), cw * .8, chh * .03); for (let i = 0; i < 10; i++) ctx.fillRect(cw * (.13 + i * .075), chh * (.2 + r * .18), cw * .045, chh * .1); }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('library', .3 + i * .15), at('library', .55 + i * .15)); if (t <= 0) continue;
    const x = cw * (.3 + i * .2), y = chh * (.18 + .5 * t);
    ctx.globalAlpha = a * t; ctx.fillStyle = AMBER; ctx.fillRect(x, y, fs(4.5), fs(2.8)); ctx.globalAlpha = 1;
  }
  text('FEW CARDS PER CENTURY', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('LIBRARY OF MAGICAL THINGS', fs(3), fs(4.5), { size: 3, a });
}
function sEureka(P) {
  const a = win(P, at('eureka', 0), at('eureka', .25), at('tesla', 0), at('tesla', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  const t = ramp(P, at('eureka', .2), at('eureka', .7));
  const lx = cw * (.5 - .3 * (1 - t)), rx = cw * (.5 + .3 * (1 - t));
  dot(lx, chh * .48, fs(3), GREY, a); dot(rx, chh * .48, fs(3), AMBER, a);
  text('PREPARATION', lx, chh * .62, { size: 2.7, align: 'center', fill: GREY, a });
  text('INSPIRATION', rx, chh * .62, { size: 2.7, align: 'center', fill: AMBER, a });
  flash(cw * .5, chh * .48, fs(6), a * t, GLOW);
  text('SOMETHING COMPLETELY NEW', cw / 2, chh * .82, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('THE EUREKA MOMENT', fs(3), fs(4.5), { size: 3, a });
}
function sTesla(P) {
  const a = win(P, at('tesla', 0), at('tesla', .25), at('budapest', 0), at('budapest', .25)); if (a <= 0) return;
  bg('#181820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .36, chh * .4, cw * .28, chh * .24); ctx.globalAlpha = 1;
  ring(cw * .5, chh * .52, fs(3.6), GREY, 2.5, a);
  const spark = ramp(P, at('tesla', .3), at('tesla', .85));
  for (let i = 0; i < 5; i++) { const ang = i * 1.3 + spark * 2; dot(cw * .5 + Math.cos(ang) * fs(4.4), chh * .52 + Math.sin(ang) * fs(4.4), fs(.7), AMBER, a * spark); }
  figure(cw * .18, chh * .74, fs(3), '#e8e2d0', a);
  figure(cw * .82, chh * .74, fs(3), GREY, a);
  text('GRAZ · THE 1870s', cw / 2, chh * .16, { size: 3, align: 'center', fill: GREY, a });
  text('THE TEACHERS SAID NO', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: RED, a });
  chip('NIKOLA TESLA', fs(3), fs(4.5), { size: 3, a });
}
function sBudapest(P) {
  const a = win(P, at('budapest', 0), at('budapest', .25), at('farnsworth', 0), at('farnsworth', .25)); if (a <= 0) return;
  bg('#2a1f2e', DEEP);
  const set = ramp(P, at('budapest', .2), at('budapest', .8));
  dot(cw * .78, chh * (.3 + .18 * set), fs(4.5), AMBER, a * .95);
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(0, chh * .74, cw, chh * .26); ctx.globalAlpha = 1;
  figure(cw * .36, chh * .74, fs(3.2), '#e8e2d0', a);
  figure(cw * .52, chh * .74, fs(3), GREY, a);
  ctx.globalAlpha = a; ctx.strokeStyle = '#e8e2d0'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .36, chh * .6); ctx.lineTo(cw * .44, chh * .8); ctx.stroke();
  ring(cw * .44, chh * .86, fs(2), '#e8e2d0', 2, a); ctx.globalAlpha = 1;
  flash(cw * .36, chh * .44, fs(3), a * set, GLOW);
  text('BUDAPEST · 1881', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('LIKE A FLASH OF LIGHTNING', fs(3), fs(4.5), { size: 3, a });
}
function sFarnsworth(P) {
  const a = win(P, at('farnsworth', 0), at('farnsworth', .25), at('electrons', 0), at('electrons', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  figure(cw * .3, chh * .76, fs(3.2), '#e8e2d0', a);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .52, chh * .34, cw * .3, chh * .3); ctx.globalAlpha = 1;
  ring(cw * .67, chh * .49, fs(4), GREY, 2.5, a);
  const cross = ramp(P, at('farnsworth', .4), at('farnsworth', .7));
  ctx.globalAlpha = a * cross; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .56, chh * .36); ctx.lineTo(cw * .78, chh * .62); ctx.moveTo(cw * .78, chh * .36); ctx.lineTo(cw * .56, chh * .62); ctx.stroke(); ctx.globalAlpha = 1;
  text('RURAL IDAHO · AGE 14', cw / 2, chh * .16, { size: 3, align: 'center', fill: GREY, a });
  text('SPINNING DISCS: TOO SLOW', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: RED, a });
  chip('PHILO T. FARNSWORTH', fs(3), fs(4.5), { size: 3, a });
}
function sElectrons(P) {
  const a = win(P, at('electrons', 0), at('electrons', .25), at('furrows', 0), at('furrows', .25)); if (a <= 0) return;
  bg('#0d1426', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .12, chh * .36); ctx.lineTo(cw * .88, chh * .36); ctx.moveTo(cw * .12, chh * .64); ctx.lineTo(cw * .88, chh * .64);
  ctx.moveTo(cw * .12, chh * .36); ctx.lineTo(cw * .12, chh * .64); ctx.moveTo(cw * .88, chh * .36); ctx.lineTo(cw * .88, chh * .64); ctx.stroke(); ctx.globalAlpha = 1;
  const t = ramp(P, at('electrons', .2), at('electrons', .85));
  for (let i = 0; i < 4; i++) {
    const u = clamp(t * 1.3 - i * .12); if (u <= 0) continue;
    const x = cw * (.16 + .66 * u), y = chh * (.5 + .08 * Math.sin(u * 9 + i));
    dot(x, y, fs(1.1), GLOW, a);
  }
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .2); ctx.lineTo(cw * .44, chh * .34); ctx.moveTo(cw * .56, chh * .2); ctx.lineTo(cw * .56, chh * .34); ctx.stroke(); ctx.globalAlpha = 1;
  text('STEERED BY MAGNETS', cw / 2, chh * .8, { size: 2.9, align: 'center', fill: GLOW, a });
  chip('ELECTRONS IN A TUBE', fs(3), fs(4.5), { size: 3, a });
}
function sFurrows(P) {
  const a = win(P, at('furrows', 0), at('furrows', .25), at('puzzle', 0), at('puzzle', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  dot(cw * .82, chh * .18, fs(3.4), AMBER, a * .9);
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(0, chh * .56, cw, chh * .44); ctx.globalAlpha = 1;
  const glow = ramp(P, at('furrows', .3), at('furrows', .8));
  for (let i = 0; i < 6; i++) {
    const y = chh * (.62 + i * .055);
    ctx.globalAlpha = a; ctx.strokeStyle = i % 2 ? '#3d2f22' : GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.moveTo(cw * .06, y); ctx.lineTo(cw * .94, y); ctx.stroke(); ctx.globalAlpha = 1;
    if (i % 2 === 0) { const u = ramp(P, at('furrows', .35 + i * .07), at('furrows', .6 + i * .07)); dot(cw * (.08 + .84 * u), y, fs(1), GLOW, a * glow); }
  }
  figure(cw * .2, chh * .56, fs(3), '#e8e2d0', a);
  text('SUMMER 1921', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ROWS OF ELECTRONS', fs(3), fs(4.5), { size: 3, a });
}
function sPuzzle(P) {
  const a = ramp(P, at('puzzle', 0), at('puzzle', .3)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  stars(a, 17, 24);
  const cols = [GLOW, AMBER, GREY, GREEN, RED, PALE];
  const pos = [[.24, .38], [.42, .3], [.6, .4], [.3, .58], [.5, .62], [.68, .56]];
  pos.forEach((p, i) => {
    const t = ramp(P, at('puzzle', .15 + i * .1), at('puzzle', .35 + i * .1)); if (t <= 0) return;
    ctx.globalAlpha = a * t; ctx.fillStyle = cols[i]; ctx.fillRect(cw * p[0] - fs(2.4), chh * p[1] - fs(2.4), fs(4.8), fs(4.8)); ctx.globalAlpha = 1;
    dot(cw * p[0], chh * p[1] - fs(2.4), fs(1.2), cols[i], a * t);
  });
  text('NO SINGLE EVENT TO RECALL', cw / 2, chh * .84, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('RECONSTRUCT THE PUZZLE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPrecoded(P); sLibrary(P); sEureka(P); sTesla(P); sBudapest(P);
  sFarnsworth(P); sElectrons(P); sFurrows(P); sPuzzle(P);
  paperTop(.6);
});
