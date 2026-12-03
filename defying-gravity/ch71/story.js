/* story.js — Defying Gravity, Chapter 69 "How Fast A Fat Pony?": one scene per step, drawn from P alone. */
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
function sunDisc(x, y, r, a, dim) {
  dot(x, y, r, AMBER, a * (dim ? .35 : .95));
  ring(x, y, r * 1.25, AMBER, 2, a * (dim ? .25 : .6));
}
function clockFace(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function saucer(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 2.2, s * .55, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y - s * .35, s * .9, Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
  dot(x - s * 1.2, y + s * .15, s * .22, AMBER, a); dot(x, y + s * .25, s * .22, GLOW, a); dot(x + s * 1.2, y + s * .15, s * .22, AMBER, a);
}
function horse(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 1.9, s * .75, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + s * 1.5, y - s * .3); ctx.lineTo(x + s * 2.3, y - s * 1.5); ctx.lineTo(x + s * 2.8, y - s * 1.3); ctx.lineTo(x + s * 1.9, y + s * .1); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * 1.5, y + s * .5, s * .28, s * 1.4); ctx.fillRect(x + s * 1.2, y + s * .5, s * .28, s * 1.4);
  ctx.beginPath(); ctx.moveTo(x - s * 1.8, y - s * .4); ctx.lineTo(x - s * 2.4, y + s * .9); ctx.lineTo(x - s * 1.6, y + s * .6); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function house(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s * 1.6, y - s * 1.2, s * 3.2, s * 2.2);
  ctx.beginPath(); ctx.moveTo(x - s * 1.9, y - s * 1.2); ctx.lineTo(x, y - s * 2.4); ctx.lineTo(x + s * 1.9, y - s * 1.2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = AMBER; ctx.fillRect(x - s * .35, y - s * .4, s * .7, s * 1.4); ctx.globalAlpha = 1;
}
function tree(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .6, s * .16, s * .6);
  ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(x, y - s * 1.1, s * .55, 0, 7); ctx.arc(x - s * .4, y - s * .8, s * .38, 0, 7); ctx.arc(x + s * .4, y - s * .8, s * .38, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function ship(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2.4, y); ctx.lineTo(x + s * 2.4, y); ctx.lineTo(x + s * 1.8, y + s * .8); ctx.lineTo(x - s * 1.8, y + s * .8); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .8, y - s * 1.1, s * 1.6, s * 1.1); ctx.fillRect(x + s * .2, y - s * 1.8, s * .35, s * .8); ctx.globalAlpha = 1;
}
function plane(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 2, s * .45, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .2, y); ctx.lineTo(x - s * 1.2, y + s * 1.1); ctx.lineTo(x + s * .6, y + s * .2); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * 1.8, y); ctx.lineTo(x - s * 2.4, y - s * .9); ctx.lineTo(x - s * 1.2, y - s * .1); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function car(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.9, y - s * .45, s * 3.8, s * .5);
  ctx.fillRect(x - s * .9, y - s * .85, s * 1.5, s * .45);
  ctx.beginPath(); ctx.arc(x - s * 1.3, y + s * .12, s * .4, 0, 7); ctx.arc(x + s * 1.3, y + s * .12, s * .4, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 26; i++) dot(r() * cw, r() * chh * .55, fs(.35), PALE, a * .7);
}
function capacitor(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GLOW; ctx.fillRect(x - s * 1.6, y - s * 1.2, s * 3.2, s * .35); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(x - s * 1.6, y + s * .85, s * 3.2, s * .35); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y - s * .85); ctx.lineTo(x, y + s * .85); ctx.stroke(); ctx.globalAlpha = 1;
}

function sLeesburg(P) {
  const a = win(P, at('leesburg', 0), at('leesburg', .25), at('helen', 0), at('helen', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  stars(a, 71);
  house(cw * .3, chh * .62, fs(3), '#2c3a44', a);
  house(cw * .62, chh * .66, fs(2.4), '#39424d', a);
  waves(chh * .86, a);
  text('LEESBURG, VIRGINIA', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('CIA · NSA · SIGINT', cw / 2, chh * .76, { size: 3, align: 'center', fill: GREY, a });
  chip('A TOWN OF SPOOKS', fs(3), fs(4.5), { size: 3, a });
}

function sHelen(P) {
  const a = win(P, at('helen', 0), at('helen', .25), at('russian', 0), at('russian', .25)); if (a <= 0) return;
  bg('#16202c', DEEP);
  house(cw * .5, chh * .66, fs(4), '#2c3a44', a);
  figure(cw * .5, chh * .84, fs(2.6), AMBER, a);
  waves(chh * .3, a * .5);
  text('HELEN TOWT', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('SHE STAYED THREE YEARS', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('THE GIRL WHO CAME FOR LUNCH', fs(3), fs(4.5), { size: 3, a });
}

function sRussian(P) {
  const a = win(P, at('russian', 0), at('russian', .25), at('dupont', 0), at('dupont', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  doc(cw * .18, chh * .4, cw * .16, chh * .22, a);
  doc(cw * .42, chh * .34, cw * .16, chh * .22, a);
  doc(cw * .66, chh * .42, cw * .16, chh * .22, a);
  figure(cw * .5, chh * .88, fs(2.4), '#e8e2d0', a);
  text('SEE EVERYTHING AT ONCE', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('TRUST YOUR INSTINCTS', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('RUSSIAN BANK', fs(3), fs(4.5), { size: 3, a });
}

function sDupont(P) {
  const a = win(P, at('dupont', 0), at('dupont', .25), at('christmas', 0), at('christmas', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  house(cw * .35, chh * .6, fs(3.4), '#2c3a44', a);
  car(cw * .68, chh * .78, fs(2.6), PALE, a);
  clockFace(cw * .78, chh * .32, fs(3), ramp(P, at('dupont', .2), at('dupont', .9)), GLOW, a);
  text('DUPONT CIRCLE', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('WEEKENDS IN LEESBURG', cw / 2, chh * .76, { size: 3, align: 'center', fill: GREY, a });
  chip('WEEKDAYS IN WASHINGTON', fs(3), fs(4.5), { size: 3, a });
}

function sChristmas(P) {
  const a = win(P, at('christmas', 0), at('christmas', .25), at('flood', 0), at('flood', .25)); if (a <= 0) return;
  bg('#1a2436', DEEP);
  stars(a, 12);
  horse(cw * .5, chh * .58, fs(3.2), PALE, a);
  sunDisc(cw * .82, chh * .2, fs(2.6), a, true);
  text('CHRISTMAS 1954', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('A BLACK PLASTIC HORSE', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('FIRST WHITE CHRISTMAS', fs(3), fs(4.5), { size: 3, a });
}

function sFlood(P) {
  const a = win(P, at('flood', 0), at('flood', .25), at('montressor', 0), at('montressor', .25)); if (a <= 0) return;
  bg('#12202c', DEEP);
  waves(chh * .55, a);
  waves(chh * .66, a);
  house(cw * .5, chh * .5, fs(3), '#2c3a44', a);
  figure(cw * .38, chh * .42, fs(2), '#e8e2d0', a);
  text('POTOMAC FLOOD', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('CANOES IN THE LIVING ROOM', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('THE RIVER COMES IN', fs(3), fs(4.5), { size: 3, a });
}

function sMontressor(P) {
  const a = win(P, at('montressor', 0), at('montressor', .25), at('bistro', 0), at('bistro', .25)); if (a <= 0) return;
  bg('#14231a', DEEP);
  house(cw * .5, chh * .58, fs(4.4), PALE, a);
  tree(cw * .16, chh * .82, fs(4), a);
  tree(cw * .84, chh * .84, fs(4.6), a);
  text('MONTRESSOR', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('FIELDS WITHOUT A RUNWAY', cw / 2, chh * .76, { size: 3, align: 'center', fill: GREY, a });
  chip('MONTRESSOR — MY TREASURE', fs(3), fs(4.5), { size: 3, a });
}

function sBistro(P) {
  const a = win(P, at('bistro', 0), at('bistro', .25), at('horses', 0), at('horses', .25)); if (a <= 0) return;
  bg('#1c1a14', DEEP);
  house(cw * .5, chh * .62, fs(4), '#3a3428', a);
  doc(cw * .62, chh * .3, cw * .18, chh * .2, a);
  figure(cw * .34, chh * .86, fs(2.2), '#e8e2d0', a);
  text('THE BISTRO WINDOW', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('SHELVES OF CANNED GOODS', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('BUILT TO HIS SPECIFICATIONS', fs(3), fs(4.5), { size: 3, a });
}

function sHorses(P) {
  const a = win(P, at('horses', 0), at('horses', .25), at('fish', 0), at('fish', .25)); if (a <= 0) return;
  bg('#1a2014', DEEP);
  horse(cw * .46, chh * .56, fs(3.4), AMBER, a);
  figure(cw * .76, chh * .8, fs(2.4), '#e8e2d0', a);
  tree(cw * .14, chh * .84, fs(3.6), a);
  text('STABLE CHORES FOR LESSONS', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('SIX MONTHS, PAID UP FRONT', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('HORSES WERE EVERYTHING', fs(3), fs(4.5), { size: 3, a });
}

function sFish(P) {
  const a = win(P, at('fish', 0), at('fish', .25), at('pony', 0), at('pony', .25)); if (a <= 0) return;
  bg('#0e2233', DEEP);
  saucer(cw * .5, chh * .3, fs(3.2), GLOW, a);
  waves(chh * .62, a);
  waves(chh * .74, a);
  dot(cw * .4, chh * .8, fs(1), AMBER, a);
  dot(cw * .6, chh * .84, fs(1), PALE, a);
  text('“WHY DON’T THEY LAND?”', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('FISH UNDER A HULL', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('WE ARE STILL FISH', fs(3), fs(4.5), { size: 3, a });
}

function sPony(P) {
  const a = win(P, at('pony', 0), at('pony', .25), at('dream', 0), at('dream', .25)); if (a <= 0) return;
  bg('#201a10', DEEP);
  horse(cw * .38, chh * .56, fs(3), PALE, a);
  horse(cw * .74, chh * .5, fs(2.2), AMBER, a);
  sunDisc(cw * .84, chh * .2, fs(2.4), a, false);
  text('TWENTY MILES AN HOUR', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('RACEHORSES OF LIGHT', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('HOW FAST A FAT PONY?', fs(3), fs(4.5), { size: 3, a });
}

function sDream(P) {
  const a = win(P, at('dream', 0), at('dream', .25), at('set', 0), at('set', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  stars(a, 69);
  saucer(cw * .3, chh * .36, fs(2.4), PALE, a);
  saucer(cw * .55, chh * .3, fs(2.8), GLOW, a);
  saucer(cw * .78, chh * .38, fs(2.2), PALE, a);
  figure(cw * .5, chh * .86, fs(2.2), '#e8e2d0', a);
  text('THREE SHIPS, SILENT', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('“IT CAN COMMUNICATE INSTANTLY”', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('THE DREAM', fs(3), fs(4.5), { size: 3, a });
}

function sSet(P) {
  const a = ramp(P, at('set', 0), at('set', .3)); if (a <= 0) return;
  bg('#141c2a', DEEP);
  doc(cw * .3, chh * .36, cw * .24, chh * .3, a);
  figure(cw * .68, chh * .78, fs(2.6), AMBER, a);
  saucer(cw * .72, chh * .28, fs(2), GLOW, a);
  text('THE SAME DREAM, TWICE', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('“THE SET WAS BROUGHT BACK”', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('IT WAS NOT A DREAM', fs(3), fs(4.5), { size: 3, a });
}


scrollStory(P => {
  sLeesburg(P); sHelen(P); sRussian(P); sDupont(P); sChristmas(P); sFlood(P); sMontressor(P); sBistro(P); sHorses(P); sFish(P); sPony(P); sDream(P); sSet(P);
  paperTop(.6);
});
