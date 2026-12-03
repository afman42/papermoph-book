/* story.js — Defying Gravity, Chapter 31 "Intrepid": one scene per step, drawn from P alone. */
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
function ship(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2.2, y); ctx.lineTo(x + s * 2.2, y); ctx.lineTo(x + s * 1.5, y + s * .7); ctx.lineTo(x - s * 1.5, y + s * .7); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .7, y - s * .8, s * 1.4, s * .8);
  ctx.fillRect(x - s * .08, y - s * 1.7, s * .16, s * .9); ctx.globalAlpha = 1;
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function plane(x, y, s, col, a, tilt) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.save(); ctx.translate(x, y); ctx.rotate(tilt || 0);
  ctx.beginPath(); ctx.ellipse(0, 0, s * 2, s * .35, 0, 0, 7); ctx.fill();
  ctx.fillRect(-s * .3, -s * 1.1, s * .6, s * 2.2);
  ctx.fillRect(-s * 2, -s * .7, s * .5, s * 1.4);
  ctx.restore(); ctx.globalAlpha = 1;
}

function sNassau(P) {
  const a = win(P, at('nassau', 0), at('nassau', .25), at('doctor', 0), at('doctor', .25)); if (a <= 0) return;
  bg('#16202e', DEEP);
  doc(cw * .3, chh * .24, cw * .4, chh * .44, a);
  text('NASSAU DAILY TRIBUNE', cw * .5, chh * .32, { size: 2.6, align: 'center', fill: DEEP, a });
  text('JANUARY 26, 1933', cw * .5, chh * .74, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('THE EXPEDITION ARRIVES', fs(3), fs(4.5), { size: 3, a });
}
function sDoctor(P) {
  const a = win(P, at('doctor', 0), at('doctor', .25), at('stephenson', 0), at('stephenson', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  doc(cw * .14, chh * .26, cw * .34, chh * .4, a);
  const mark = ramp(P, at('doctor', .3), at('doctor', .7));
  ctx.globalAlpha = a * mark; ctx.strokeStyle = AMBER; ctx.lineWidth = 3;
  ctx.strokeRect(cw * .18, chh * .48, cw * .26, chh * .08); ctx.globalAlpha = 1;
  // the unnamed guest, a silhouette at the rail
  ship(cw * .72, chh * .62, fs(2.6), '#e8e8e2', a);
  figure(cw * .72, chh * .58, fs(1.8), DEEP, a);
  text('“DR. TOWNSEND BROWN”', cw * .31, chh * .76, { size: 2.8, align: 'center', fill: AMBER, a });
  text('WHO ELSE BOARDED?', cw * .72, chh * .3, { size: 2.8, align: 'center', fill: GREY, a });
  chip('FIRST TIME IN PRINT', fs(3), fs(4.5), { size: 3, a });
}
function sStephenson(P) {
  const a = win(P, at('stephenson', 0), at('stephenson', .25), at('memory', 0), at('memory', .25)); if (a <= 0) return;
  bg('#141a2c', DEEP);
  figure(cw * .5, chh * .84, fs(4.2), '#e8e2d0', a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('stephenson', .2 + i * .15), at('stephenson', .35 + i * .15)); if (t <= 0) continue;
    doc(cw * (.1 + i * .05), chh * (.3 + i * .06), cw * .18, chh * .24, a * t);
    doc(cw * (.74 - i * .05), chh * (.3 + i * .06), cw * .18, chh * .24, a * t);
  }
  text('WILLIAM S. STEPHENSON', cw * .5, chh * .14, { size: 3.2, align: 'center', fill: AMBER, a });
  text('BETWEEN MAN AND MYTH', cw * .5, chh * .24, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THREE BIOGRAPHIES, ALL DIFFERENT', fs(3), fs(4.5), { size: 3, a });
}
function sMemory(P) {
  const a = win(P, at('memory', 0), at('memory', .25), at('gas', 0), at('gas', .25)); if (a <= 0) return;
  bg('#12202c', DEEP);
  // telegraph key
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .3, chh * .62, cw * .4, chh * .06);
  ctx.strokeStyle = AMBER; ctx.lineWidth = 4; ctx.beginPath();
  const press = Math.abs(Math.sin(ramp(P, at('memory', .1), at('memory', .95)) * 12.56));
  ctx.moveTo(cw * .36, chh * .6); ctx.lineTo(cw * .6, chh * (.52 + .05 * press)); ctx.stroke();
  dot(cw * .62, chh * (.5 + .05 * press), fs(1), AMBER, a); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('memory', .2 + i * .12), at('memory', .35 + i * .12)); if (t <= 0) continue;
    if (i % 2) ring(cw * (.24 + i * .13), chh * .3, fs(.9), GLOW, 2, a * t); else dot(cw * (.24 + i * .13), chh * .3, fs(.5), GLOW, a * t);
  }
  text('A PHOTOGRAPHIC MEMORY', cw * .5, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('WINNIPEG · THE TELEGRAPH OFFICE', fs(3), fs(4.5), { size: 3, a });
}
function sGas(P) {
  const a = win(P, at('gas', 0), at('gas', .25), at('pilot', 0), at('pilot', .25)); if (a <= 0) return;
  bg('#1a1c16', '#0d100b');
  const drift = ramp(P, at('gas', .1), at('gas', .9));
  for (let i = 0; i < 7; i++) {
    const r = rng(i * 11 + 5);
    dot(cw * ((r() + drift * .25) % 1), chh * (.3 + r() * .4), fs(2.5 + r() * 2.5), '#9aa55c', a * .35);
  }
  figure(cw * .5, chh * .86, fs(3.2), '#e8e2d0', a);
  text('“DISABLED FOR LIFE”', cw * .5, chh * .16, { size: 3.2, align: 'center', fill: '#d8d8a8', a });
  text('SO HE ASKED TO FLY', cw * .5, chh * .26, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('FRANCE, 1916 · POISON GAS', fs(3), fs(4.5), { size: 3, a });
}
function sPilot(P) {
  const a = win(P, at('pilot', 0), at('pilot', .25), at('lothar', 0), at('lothar', .25)); if (a <= 0) return;
  bg('#16263a', '#0d1622');
  const fly = ramp(P, at('pilot', .15), at('pilot', .9));
  plane(cw * (.2 + .55 * fly), chh * (.4 - .12 * Math.sin(fly * 6.28)), fs(2.4), '#e8e2d0', a, .12 * Math.sin(fly * 6.28));
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('pilot', .2 + i * .12), at('pilot', .32 + i * .12)); if (t <= 0) continue;
    dot(cw * (.3 + i * .1), chh * .78, fs(.5), AMBER, a * t);
  }
  text('FIVE HOURS OF INSTRUCTION', cw * .5, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('THEN “SUICIDE SERVICE”', cw * .5, chh * .26, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE ROYAL FLYING CORPS', fs(3), fs(4.5), { size: 3, a });
}
function sLothar(P) {
  const a = win(P, at('lothar', 0), at('lothar', .25), at('prisoner', 0), at('prisoner', .25)); if (a <= 0) return;
  bg('#1c2436', DEEP);
  const chase = ramp(P, at('lothar', .15), at('lothar', .8));
  plane(cw * (.24 + .4 * chase), chh * .34, fs(2.2), '#e8e2d0', a, 0);
  plane(cw * (.44 + .4 * chase), chh * (.3 + .22 * chase), fs(2.2), RED, a, .5 * chase);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(0, chh * .82, cw, chh * .18); ctx.globalAlpha = 1;
  text('LOTHAR VON RICHTHOFEN', cw * .5, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('MARCH 1918 · NEVER FLEW AGAIN', cw * .5, chh * .24, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('INFORMATION ABOVE KILLS', fs(3), fs(4.5), { size: 3, a });
}
function sPrisoner(P) {
  const a = win(P, at('prisoner', 0), at('prisoner', .25), at('canopener', 0), at('canopener', .25)); if (a <= 0) return;
  bg('#181c26', DEEP);
  ctx.globalAlpha = a * .5; ctx.fillStyle = '#39424d';
  for (let i = 0; i < 7; i++) ctx.fillRect(cw * (.08 + i * .13), chh * .18, cw * .03, chh * .64);
  ctx.globalAlpha = 1;
  figure(cw * .38, chh * .84, fs(3), '#e8e2d0', a);
  doc(cw * .58, chh * .4, cw * .22, chh * .3, a);
  const pass = ramp(P, at('prisoner', .4), at('prisoner', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .42, chh * .55); ctx.lineTo(cw * (.42 + .16 * pass), chh * (.55 - .08 * pass)); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('A REPORT FROM BEHIND THE LINES', cw * .5, chh * .14, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('HOLZMINDEN · JULY 1918', fs(3), fs(4.5), { size: 3, a });
}
function sCanopener(P) {
  const a = win(P, at('canopener', 0), at('canopener', .25), at('patent', 0), at('patent', .25)); if (a <= 0) return;
  bg('#141a2c', DEEP);
  // can and opener
  ctx.globalAlpha = a; ctx.fillStyle = GREY; ctx.fillRect(cw * .42, chh * .44, cw * .16, chh * .3);
  ctx.fillStyle = PALE; ctx.beginPath(); ctx.ellipse(cw * .5, chh * .44, cw * .08, chh * .03, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = AMBER; ctx.lineWidth = 4; ctx.beginPath();
  const turn = ramp(P, at('canopener', .25), at('canopener', .8)) * 6.28;
  ctx.moveTo(cw * .5, chh * .42); ctx.lineTo(cw * .5 + Math.cos(turn) * fs(3.4), chh * .42 - fs(2.2) + Math.sin(turn) * fs(1)); ctx.stroke(); ctx.globalAlpha = 1;
  text('THE “KLEEN KUT”', cw * .5, chh * .18, { size: 3.2, align: 'center', fill: AMBER, a });
  text('PATENTED IN GERMANY, 1915', cw * .5, chh * .28, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE ONE THING HE TOOK WITH HIM', fs(3), fs(4.5), { size: 3, a });
}
function sPatent(P) {
  const a = win(P, at('patent', 0), at('patent', .25), at('europe', 0), at('europe', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  doc(cw * .16, chh * .3, cw * .24, chh * .34, a);
  // wireless photo waves
  const wave = ramp(P, at('patent', .2), at('patent', .9));
  for (let i = 0; i < 3; i++) ring(cw * .68, chh * .44, fs(2 + i * 2) * (0.4 + .6 * wave), GLOW, 2, a * (1 - i * .25));
  dot(cw * .68, chh * .44, fs(1), GLOW, a);
  text('WIRELESS PHOTOGRAPHY', cw * .5, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('A MILLIONAIRE BY THIRTY', cw * .5, chh * .26, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('BANKRUPTCY → “BRILLIANT SCIENTIST”', fs(3), fs(4.5), { size: 3, a });
}
function sEurope(P) {
  const a = win(P, at('europe', 0), at('europe', .25), at('hitler', 0), at('hitler', .25)); if (a <= 0) return;
  bg('#16202e', DEEP);
  // abstract map of Europe
  ctx.globalAlpha = a * .8; ctx.fillStyle = '#2c3a44';
  ctx.beginPath(); ctx.ellipse(cw * .5, chh * .48, cw * .3, chh * .24, -.2, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  const rise = ramp(P, at('europe', .25), at('europe', .8));
  dot(cw * .54, chh * .46, fs(1.6), RED, a * rise);
  ring(cw * .54, chh * .46, fs(3.4) * rise, RED, 2, a * rise * .7);
  // report route to London
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .54, chh * .46); ctx.quadraticCurveTo(cw * .42, chh * .3, cw * .3, chh * .34); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('LONDON', cw * .3, chh * .28, { size: 2.6, align: 'center', fill: GLOW, a });
  text('GERMANY', cw * .6, chh * .6, { size: 2.6, align: 'center', fill: RED, a: a * rise });
  chip('WATCHING MILITARISM RISE', fs(3), fs(4.5), { size: 3, a });
}
function sHitler(P) {
  const a = ramp(P, at('hitler', 0), at('hitler', .3)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  ctx.globalAlpha = a * .85; ctx.fillStyle = '#3a2028'; ctx.fillRect(0, 0, cw, chh * .4); ctx.globalAlpha = 1;
  text('JANUARY 30, 1933', cw * .5, chh * .16, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  text('HITLER BECOMES CHANCELLOR', cw * .5, chh * .27, { size: 2.8, align: 'center', fill: RED, a });
  const code = ramp(P, at('hitler', .35), at('hitler', .7));
  text('“INTREPID”', cw * .5, chh * .56, { size: 4, align: 'center', fill: AMBER, a: a * code });
  text('AND IN 1964, “MR. X”', cw * .5, chh * .7, { size: 2.8, align: 'center', fill: GLOW, a: a * code });
}

scrollStory(P => {
  sNassau(P); sDoctor(P); sStephenson(P); sMemory(P); sGas(P); sPilot(P);
  sLothar(P); sPrisoner(P); sCanopener(P); sPatent(P); sEurope(P); sHitler(P);
  paperTop(.6);
});
