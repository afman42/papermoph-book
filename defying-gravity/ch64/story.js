/* story.js — Defying Gravity, Chapter 62 "Meet The Browns Of Ka-Lae-Hau": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2', PINK = '#e8a7c3';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function building(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s * 1.4, y - s * 2.2, s * 2.8, s * 4.4); ctx.globalAlpha = 1;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) dot(x + s * (-.8 + c * .8), y + s * (-1.6 + r * .8), s * .14, AMBER, a * .85);
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function island(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GREEN; ctx.beginPath(); ctx.ellipse(x, y, s * 2.2, s * .7, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .1, y - s * 1.6, s * .2, s * 1.2); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = Math.max(2, s * .14); ctx.beginPath();
  ctx.moveTo(x, y - s * 1.6); ctx.quadraticCurveTo(x - s, y - s * 2.1, x - s * 1.5, y - s * 1.5);
  ctx.moveTo(x, y - s * 1.6); ctx.quadraticCurveTo(x + s, y - s * 2.1, x + s * 1.5, y - s * 1.5); ctx.stroke(); ctx.globalAlpha = 1;
}
function ship(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x - s * 2.4, y - s * .8, s * 4.8, s * .7);
  ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * 1.4, y - s * 1.6, s * 2.2, s * .8);
  ctx.beginPath(); ctx.moveTo(x - s * 2.4, y - s * .1); ctx.lineTo(x + s * 2.4, y - s * .1); ctx.lineTo(x + s * 1.8, y + s * .6); ctx.lineTo(x - s * 1.8, y + s * .6); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function house(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s * 1.6, y - s * 1.2, s * 3.2, s * 2.2);
  ctx.beginPath(); ctx.moveTo(x - s * 1.9, y - s * 1.2); ctx.lineTo(x, y - s * 2.3); ctx.lineTo(x + s * 1.9, y - s * 1.2); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  dot(x - s * .6, y - s * .3, s * .22, AMBER, a); dot(x + s * .6, y - s * .3, s * .22, AMBER, a);
}
function canePlant(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = Math.max(2, s * .16); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * 2.4); ctx.stroke();
  ctx.strokeStyle = '#8fd49a'; ctx.lineWidth = Math.max(1.5, s * .1); ctx.beginPath();
  ctx.moveTo(x, y - s * 2.4); ctx.quadraticCurveTo(x - s, y - s * 2.8, x - s * 1.3, y - s * 2);
  ctx.moveTo(x, y - s * 2.4); ctx.quadraticCurveTo(x + s, y - s * 2.8, x + s * 1.3, y - s * 2); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 1; i <= 3; i++) ring(x, y - s * i * .6, s * .22, AMBER, 1.5, a * .8);
}
function spark(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.lineTo(x - s * .3, y - s * .5); ctx.lineTo(x + s * .2, y + s * .4); ctx.lineTo(x + s, y - s * .3); ctx.stroke(); ctx.globalAlpha = 1;
}

function sTransition(P) {
  const a = win(P, at('transition', 0), at('transition', .25), at('donovan', 0), at('donovan', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  building(cw * .3, chh * .56, fs(3), '#2c3a44', a);
  building(cw * .56, chh * .5, fs(3.6), '#39424d', a);
  building(cw * .8, chh * .58, fs(2.8), '#2c3a44', a);
  text('WARTIME AGENCIES BECOME PERMANENT', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('THE LATE 1940s', fs(3), fs(4.5), { size: 3, a });
}
function sDonovan(P) {
  const a = win(P, at('donovan', 0), at('donovan', .25), at('truman', 0), at('truman', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  doc(cw * .36, chh * .28, cw * .28, chh * .4, a);
  figure(cw * .5, chh * .9, fs(2.2), AMBER, a);
  text('A PERMANENT, CENTRALIZED AGENCY', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('WILD BILL DONOVAN', fs(3), fs(4.5), { size: 3, a });
}
function sTruman(P) {
  const a = win(P, at('truman', 0), at('truman', .25), at('coldwar', 0), at('coldwar', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  building(cw * .5, chh * .52, fs(3.4), '#39424d', a);
  const t = ramp(P, at('truman', .3), at('truman', .85));
  ctx.globalAlpha = a * t; ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .38, chh * .3); ctx.lineTo(cw * .62, chh * .74); ctx.stroke(); ctx.globalAlpha = 1;
  text('THE OSS, DISSOLVED', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('TRUMAN RESISTS', fs(3), fs(4.5), { size: 3, a });
}
function sColdwar(P) {
  const a = win(P, at('coldwar', 0), at('coldwar', .25), at('act', 0), at('act', .25)); if (a <= 0) return;
  bg('#101826', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c4a7a'; ctx.beginPath(); ctx.ellipse(cw * .3, chh * .5, cw * .18, chh * .2, -.3, 0, 7); ctx.fill();
  ctx.fillStyle = '#7a2c2c'; ctx.beginPath(); ctx.ellipse(cw * .72, chh * .48, cw * .2, chh * .22, .3, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .24); ctx.lineTo(cw * .5, chh * .78); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('SATELLITES IN EASTERN EUROPE', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('“COLD WAR” · 1947', fs(3), fs(4.5), { size: 3, a });
}
function sAct(P) {
  const a = win(P, at('act', 0), at('act', .25), at('west', 0), at('west', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  building(cw * .5, chh * .52, fs(3.8), '#2c3a44', a);
  doc(cw * .42, chh * .76, cw * .16, chh * .14, a);
  text('THE NATIONAL SECURITY ACT', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('JULY 1947 · THE CIA IS BORN', fs(3), fs(4.5), { size: 3, a });
}
function sWest(P) {
  const a = win(P, at('west', 0), at('west', .25), at('lab', 0), at('lab', .25)); if (a <= 0) return;
  bg('#0f2436', '#08131f');
  waves(chh * .72, a);
  island(cw * .7, chh * .62, fs(3.2), a);
  figure(cw * .3, chh * .9, fs(2.4), AMBER, a);
  figure(cw * .4, chh * .9, fs(2.4), PALE, a);
  dot(cw * .16, chh * .2, fs(2.4), AMBER, a * .9);
  text('HIS THOUGHTS TURNED FURTHER WEST', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('JOSEPHINE PROTECTS HER HUSBAND', fs(3), fs(4.5), { size: 3, a });
}
function sLab(P) {
  const a = win(P, at('lab', 0), at('lab', .25), at('shank', 0), at('shank', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  building(cw * .5, chh * .5, fs(3), '#2c3a44', a);
  spark(cw * .5, chh * .4, fs(2.2), a);
  figure(cw * .34, chh * .9, fs(2.2), GLOW, a);
  figure(cw * .5, chh * .9, fs(2.2), AMBER, a);
  figure(cw * .66, chh * .9, fs(2.2), GREY, a);
  text('DOVETAILING GERMAN FINDINGS', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('LOS ANGELES, EARLY 1946', fs(3), fs(4.5), { size: 3, a });
}
function sShank(P) {
  const a = win(P, at('shank', 0), at('shank', .25), at('danapoint', 0), at('danapoint', .25)); if (a <= 0) return;
  bg('#241a12', DEEP);
  const t = ramp(P, at('shank', .2), at('shank', .8));
  dot(cw * .5, chh * .44, fs(1 + 3.5 * t), AMBER, a * (.5 + .5 * t));
  dot(cw * .5, chh * .44, fs(.8 + 1.5 * t), PALE, a * t);
  ctx.globalAlpha = a; ctx.fillStyle = '#4a3826'; ctx.fillRect(0, chh * .74, cw, chh * .26); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .92, fs(2.2), GREY, a);
  text('THE MORNING THE SUN ROSE TWICE', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('BRADFORD SHANK · THE PEACE PLANE', fs(3), fs(4.5), { size: 3, a });
}
function sDanapoint(P) {
  const a = win(P, at('danapoint', 0), at('danapoint', .25), at('birthday', 0), at('birthday', .25)); if (a <= 0) return;
  bg('#1a2a33', '#0d1512');
  waves(chh * .84, a);
  doc(cw * .34, chh * .26, cw * .32, chh * .36, a);
  building(cw * .5, chh * .44, fs(1.8), '#8a94a0', a * .8);
  text('A LABORATORY THAT NEVER MATERIALIZED', cw / 2, chh * .14, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('TEN ACRES AT DANA POINT', fs(3), fs(4.5), { size: 3, a });
}
function sBirthday(P) {
  const a = win(P, at('birthday', 0), at('birthday', .25), at('lurline', 0), at('lurline', .25)); if (a <= 0) return;
  bg('#1c1620', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .3, chh * .62, cw * .4, chh * .12); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .56, fs(1.8), PALE, a);
  dot(cw * .5, chh * .48, fs(.5), AMBER, a);
  figure(cw * .36, chh * .9, fs(2.2), AMBER, a);
  figure(cw * .5, chh * .9, fs(2.2), PALE, a);
  figure(cw * .64, chh * .9, fs(2.2), PINK, a);
  text('A FIST IN THE CAKE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('FIRST BIRTHDAY · DECEMBER 1946', fs(3), fs(4.5), { size: 3, a });
}
function sLurline(P) {
  const a = win(P, at('lurline', 0), at('lurline', .25), at('valley', 0), at('valley', .25)); if (a <= 0) return;
  bg('#0f2436', '#08131f');
  waves(chh * .78, a);
  const t = ramp(P, at('lurline', .15), at('lurline', .9));
  ship(cw * (.3 + .35 * t), chh * .66, fs(3), a);
  island(cw * .82, chh * .6, fs(2.6), a);
  text('NOVEMBER 1947 · THE LURLINE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DECEMBER 5, 1947 · KAUAI', fs(3), fs(4.5), { size: 3, a });
}
function sValley(P) {
  const a = win(P, at('valley', 0), at('valley', .25), at('rugs', 0), at('rugs', .25)); if (a <= 0) return;
  bg('#14201a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(0, chh * .72, cw, chh * .28); ctx.globalAlpha = 1;
  house(cw * .5, chh * .58, fs(3.2), '#8a7a5a', a);
  waves(chh * .84, a);
  island(cw * .16, chh * .6, fs(2), a);
  island(cw * .84, chh * .6, fs(2), a);
  text('A DOLLAR AN ACRE — PER YEAR', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('KA-LAE-HAU, WAINIHA', fs(3), fs(4.5), { size: 3, a });
}
function sRugs(P) {
  const a = win(P, at('rugs', 0), at('rugs', .25), at('electro', 0), at('electro', .25)); if (a <= 0) return;
  bg('#1c1a16', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#c9b896'; ctx.fillRect(0, chh * .74, cw, chh * .26);
  ctx.fillStyle = RED; ctx.fillRect(cw * .3, chh * .8, cw * .4, chh * .1); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .76, fs(2.4), PINK, a);
  text('“IT WORKED FOR THE BEDOUINS”', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PERSIAN RUGS ON THE SAND', fs(3), fs(4.5), { size: 3, a });
}
function sElectro(P) {
  const a = win(P, at('electro', 0), at('electro', .25), at('absent', 0), at('absent', .25)); if (a <= 0) return;
  bg('#12281e', '#0d1512');
  for (let i = 0; i < 5; i++) canePlant(cw * (.18 + i * .16), chh * .84, fs(2.6), a);
  spark(cw * .5, chh * .32, fs(2.4), a);
  text('SIDEREAL RADIATION · GRAVITY', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ELECTROCULTURE AT GROVE FARM', fs(3), fs(4.5), { size: 3, a });
}
function sAbsent(P) {
  const a = ramp(P, at('absent', 0), at('absent', .3)); if (a <= 0) return;
  bg('#101826', DEEP);
  island(cw * .24, chh * .62, fs(2.6), a);
  building(cw * .74, chh * .5, fs(3), '#2c3a44', a);
  const t = ramp(P, at('absent', .2), at('absent', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .28, chh * .58); ctx.quadraticCurveTo(cw * .5, chh * .3, cw * (.28 + .44 * t), chh * .58 + (chh * .44 - chh * .58) * t); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  figure(cw * .68, chh * .9, fs(2.2), AMBER, a);
  figure(cw * .8, chh * .9, fs(2.2), GREY, a);
  text('HE DID NOT COME BACK', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('PUSCHECK AND SPIRITO', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sTransition(P); sDonovan(P); sTruman(P); sColdwar(P); sAct(P); sWest(P); sLab(P); sShank(P);
  sDanapoint(P); sBirthday(P); sLurline(P); sValley(P); sRugs(P); sElectro(P); sAbsent(P);
  paperTop(.6);
});
