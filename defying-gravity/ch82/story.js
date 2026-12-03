/* story.js — Defying Gravity, Chapter 80 "Avalon": one scene per step, drawn from P alone. */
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
function teapot(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 1.1, s * .8, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + s * .9, y - s * .3); ctx.lineTo(x + s * 1.7, y - s * .7); ctx.lineTo(x + s * 1, y + s * .1); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .16); ctx.beginPath();
  ctx.arc(x - s * 1.2, y, s * .5, 1.2, 4.2); ctx.stroke();
  ctx.fillRect(x - s * .25, y - s * 1, s * .5, s * .25); ctx.globalAlpha = 1;
}
function notebook(x, y, w, h, a, missing) {
  ctx.globalAlpha = a * (missing ? .35 : 1); ctx.fillStyle = missing ? '#3a4048' : '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  if (missing) { text('?', x + w / 2, y + h * .62, { size: 3, align: 'center', fill: GREY, a }); }
  else { ctx.globalAlpha = a * .7; ctx.fillStyle = GREY; for (let i = 0; i < 4; i++) ctx.fillRect(x + w * .14, y + h * (.2 + i * .18), w * .72, Math.max(1.5, h * .05)); ctx.globalAlpha = 1; }
}
function rock(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a6068'; ctx.beginPath();
  ctx.moveTo(x - s, y + s * .5); ctx.lineTo(x - s * .6, y - s * .6); ctx.lineTo(x + s * .2, y - s); ctx.lineTo(x + s, y - s * .3); ctx.lineTo(x + s * .8, y + s * .5); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function fan(x, y, s, spin, a) {
  ring(x, y, s * 1.6, GREY, 2, a);
  ctx.globalAlpha = a; ctx.fillStyle = GLOW;
  for (let i = 0; i < 3; i++) {
    const ang = spin * 6.28 + i * 2.1;
    ctx.beginPath(); ctx.ellipse(x + Math.cos(ang) * s * .8, y + Math.sin(ang) * s * .8, s * .7, s * .3, ang, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  dot(x, y, s * .3, AMBER, a);
}
function waves(y, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col || GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function tree(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .6, s * .16, s * .6);
  ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(x, y - s * 1.1, s * .55, 0, 7); ctx.arc(x - s * .4, y - s * .8, s * .38, 0, 7); ctx.arc(x + s * .4, y - s * .8, s * .38, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function bench(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#8a94a0';
  ctx.fillRect(x - s * 1.6, y - s * .5, s * 3.2, s * .22);
  ctx.fillRect(x - s * 1.3, y - s * .28, s * .25, s * .6); ctx.fillRect(x + s * 1.05, y - s * .28, s * .25, s * .6); ctx.globalAlpha = 1;
}
function gravestone(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#a8b0b8'; ctx.beginPath();
  ctx.moveTo(x - s * .8, y); ctx.lineTo(x - s * .8, y - s * 1.2); ctx.quadraticCurveTo(x, y - s * 1.8, x + s * .8, y - s * 1.2); ctx.lineTo(x + s * .8, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function clockFace(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
}

function sPattern(P) {
  const a = win(P, at('pattern', 0), at('pattern', .25), at('teapot', 0), at('teapot', .25)); if (a <= 0) return;
  bg('#141c28', DEEP);
  for (let i = 0; i < 4; i++) notebook(cw * (.14 + i * .2), chh * .4, cw * .13, chh * .24, a, i === 1 || i === 2);
  text('1958 — 1967', cw / 2, chh * .78, { size: 3.2, align: 'center', fill: RED, a });
  text('“NO NOTES WERE MADE”', cw / 2, chh * .24, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('MORE OF THE SAME', fs(3), fs(4.5), { size: 3, a });
}
function sTeapot(P) {
  const a = win(P, at('teapot', 0), at('teapot', .25), at('check', 0), at('check', .25)); if (a <= 0) return;
  bg('#16202e', DEEP);
  const towns = ['PALISADES', 'ATHERTON', 'CATALINA', 'CHAPEL HILL', 'TAMPA', 'SAN DIEGO', 'CATALINA'];
  for (let i = 0; i < towns.length; i++) {
    const t = ramp(P, at('teapot', .1 + i * .1), at('teapot', .25 + i * .1)); if (t <= 0) continue;
    const x = cw * (.12 + i * .125), y = chh * (.42 + (i % 2) * .16);
    dot(x, y, fs(.8), AMBER, a * t);
    text(towns[i], x, y + fs(2.4), { size: 1.9, align: 'center', fill: GREY, a: a * t });
  }
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .12, chh * .42); ctx.lineTo(cw * .12 + cw * .75 * ramp(P, at('teapot', .1), at('teapot', .9)), chh * .5); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  teapot(cw * .5, chh * .84, fs(2.2), GREEN, a);
  chip('HE JUST MOVED THERE', fs(3), fs(4.5), { size: 3, a });
}
function sCheck(P) {
  const a = win(P, at('check', 0), at('check', .25), at('lungs', 0), at('lungs', .25)); if (a <= 0) return;
  bg('#121a24', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .3, chh * .32, cw * .4, chh * .18); ctx.globalAlpha = 1;
  text('$1,500 / MONTH', cw / 2, chh * .44, { size: 3.4, align: 'center', fill: DEEP, a });
  text('IN PERPETUITY', cw / 2, chh * .6, { size: 2.8, align: 'center', fill: AMBER, a });
  const late = ramp(P, at('check', .4), at('check', .8));
  text('DECEMBER 1969: NO CHECK… $15 LEFT', cw / 2, chh * .74, { size: 2.7, align: 'center', fill: RED, a: a * late });
  text('ARRIVED CHRISTMAS EVE', cw / 2, chh * .85, { size: 2.7, align: 'center', fill: GREEN, a: a * ramp(P, at('check', .75), at('check', .95)) });
  chip('THE GTI CHECK', fs(3), fs(4.5), { size: 3, a });
}
function sLungs(P) {
  const a = win(P, at('lungs', 0), at('lungs', .25), at('catalina', 0), at('catalina', .25)); if (a <= 0) return;
  bg('#1a141c', DEEP);
  figure(cw * .5, chh * .84, fs(4), '#e8e2d0', a);
  const fade = 1 - ramp(P, at('lungs', .3), at('lungs', .85)) * .7;
  ctx.globalAlpha = a * fade; ctx.fillStyle = RED;
  ctx.beginPath(); ctx.ellipse(cw * .44, chh * .44, fs(1.6), fs(2.6), .3, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(cw * .56, chh * .44, fs(1.6), fs(2.6), -.3, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  text('NOVEMBER 1968', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('UCLA HOSPITAL', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: GREY, a });
  chip('HIS COURAGE RETURNED', fs(3), fs(4.5), { size: 3, a });
}
function sCatalina(P) {
  const a = win(P, at('catalina', 0), at('catalina', .25), at('operation', 0), at('operation', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c4a3a'; ctx.beginPath();
  ctx.moveTo(0, chh * .72); ctx.lineTo(cw * .35, chh * .45); ctx.lineTo(cw * .65, chh * .72); ctx.lineTo(cw, chh * .6); ctx.lineTo(cw, chh * .78); ctx.lineTo(0, chh * .78); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  waves(chh * .86, a);
  dot(cw * .82, chh * .22, fs(3), AMBER, a * .9);
  const go = ramp(P, at('catalina', .25), at('catalina', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#cfe8f2'; ctx.beginPath();
  const px = cw * (.15 + .55 * go), py = chh * .5;
  ctx.ellipse(px, py, fs(2.6), fs(.6), 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(px - fs(1), py); ctx.lineTo(px - fs(2), py + fs(1.4)); ctx.lineTo(px, py + fs(.3)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('ROUND-TRIP TICKETS', cw / 2, chh * .3, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THURSDAY THERE, FRIDAY MOVED', fs(3), fs(4.5), { size: 3, a });
}
function sOperation(P) {
  const a = win(P, at('operation', 0), at('operation', .25), at('island', 0), at('island', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .3, chh * .3, cw * .4, chh * .34); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.fillRect(cw * .47, chh * .38, cw * .06, chh * .18); ctx.fillRect(cw * .42, chh * .44, cw * .16, chh * .06); ctx.globalAlpha = 1;
  clockFace(cw * .2, chh * .47, fs(2.6), ramp(P, at('operation', .2), at('operation', .9)) * .25, GLOW, a);
  text('15 MINUTES', cw * .2, chh * .68, { size: 2.4, align: 'center', fill: GLOW, a });
  figure(cw * .84, chh * .78, fs(2.8), AMBER, a);
  text('STANFORD', cw / 2, chh * .78, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('“I WON’T LET THEM TAKE BOTH”', fs(3), fs(4.5), { size: 3, a });
}
function sIsland(P) {
  const a = win(P, at('island', 0), at('island', .25), at('petro', 0), at('petro', .25)); if (a <= 0) return;
  bg('#16242c', DEEP);
  dot(cw * .2, chh * .24, fs(3.4), AMBER, a * .95);
  tree(cw * .78, chh * .8, fs(5), a); tree(cw * .88, chh * .84, fs(4), a);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .34, chh * .42, cw * .24, chh * .26); ctx.globalAlpha = 1;
  text('POST OFFICE', cw * .46, chh * .56, { size: 2.4, align: 'center', fill: '#e8e2d0', a });
  for (let i = 0; i < 3; i++) figure(cw * (.38 + i * .08), chh * .82, fs(1.8), GREY, a);
  figure(cw * .66, chh * .6, fs(2.2), AMBER, a);
  text('“FOR ONCE, SHE HAD A SOCIAL LIFE”', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#cfe8d8', a });
  chip('AVALON', fs(3), fs(4.5), { size: 3, a });
}
function sPetro(P) {
  const a = win(P, at('petro', 0), at('petro', .25), at('ionic', 0), at('ionic', .25)); if (a <= 0) return;
  bg('#181c20', DEEP);
  rock(cw * .3, chh * .55, fs(4), a); rock(cw * .62, chh * .6, fs(3), a); rock(cw * .82, chh * .52, fs(2.4), a);
  const t = ramp(P, at('petro', .25), at('petro', .7));
  ctx.globalAlpha = a * t; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.4; ctx.beginPath();
  ctx.moveTo(cw * .3, chh * .48); ctx.lineTo(cw * .3, chh * .3); ctx.moveTo(cw * .62, chh * .54); ctx.lineTo(cw * .62, chh * .34); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .3, chh * .28, fs(.7), AMBER, a * t); dot(cw * .62, chh * .32, fs(.7), AMBER, a * t);
  text('ELECTRICITY FROM ROCKS?', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('PROJECT XERXES', cw / 2, chh * .84, { size: 3.2, align: 'center', fill: AMBER, a });
  chip('PETRO-VOLTAICS', fs(3), fs(4.5), { size: 3, a });
}
function sIonic(P) {
  const a = win(P, at('ionic', 0), at('ionic', .25), at('killed', 0), at('killed', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  fan(cw * .36, chh * .46, fs(3.8), ramp(P, at('ionic', .1), at('ionic', .9)) * 3, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .62, chh * .28, cw * .24, chh * .4); ctx.globalAlpha = 1;
  text('IONIC', cw * .74, chh * .44, { size: 2.8, align: 'center', fill: '#cfe8f2', a });
  text('BREEZE', cw * .74, chh * .55, { size: 2.8, align: 'center', fill: '#cfe8f2', a });
  text('50+ PATENTS ASSIGNED AWAY', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: RED, a });
  text('MILLIONS SOLD · NO CREDIT', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE FAN, COMMERCIALIZED AT LAST', fs(3), fs(4.5), { size: 3, a });
}
function sKilled(P) {
  const a = win(P, at('killed', 0), at('killed', .25), at('sidereal', 0), at('sidereal', .25)); if (a <= 0) return;
  bg('#1c1618', DEEP);
  rock(cw * .5, chh * .56, fs(5), a);
  const cut = ramp(P, at('killed', .4), at('killed', .7));
  ctx.globalAlpha = a * cut; ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .32, chh * .36); ctx.lineTo(cw * .68, chh * .76); ctx.moveTo(cw * .68, chh * .36); ctx.lineTo(cw * .32, chh * .76); ctx.stroke(); ctx.globalAlpha = 1;
  text('“THERE’S NOTHING HERE”', cw / 2, chh * .22, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('AN ARENA HE SHOULDN’T PLAY WITH', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: RED, a });
  chip('COMPLETELY KILLED', fs(3), fs(4.5), { size: 3, a });
}
function sSidereal(P) {
  const a = win(P, at('sidereal', 0), at('sidereal', .25), at('return', 0), at('return', .25)); if (a <= 0) return;
  bg('#0d1420', DEEP);
  const r = rng(7);
  for (let i = 0; i < 26; i++) dot(r() * cw, r() * chh * .5, fs(.35), PALE, a * .8);
  const st = [[.2, .66], [.5, .78], [.8, .64]];
  const names = ['HAWAII', 'YUCATAN', 'CATALINA'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('sidereal', .15 + i * .18), at('sidereal', .35 + i * .18)); if (t <= 0) continue;
    ring(cw * st[i][0], chh * st[i][1], fs(1.6), GLOW, 2, a * t);
    dot(cw * st[i][0], chh * st[i][1], fs(.6), GLOW, a * t);
    text(names[i], cw * st[i][0], chh * st[i][1] + fs(3.4), { size: 2.3, align: 'center', fill: GLOW, a: a * t });
  }
  text('SIDEREAL RADIATION', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('MONITORING STATIONS', fs(3), fs(4.5), { size: 3, a });
}
function sReturn(P) {
  const a = win(P, at('return', 0), at('return', .25), at('died', 0), at('died', .25)); if (a <= 0) return;
  bg('#16242c', DEEP);
  tree(cw * .16, chh * .86, fs(5), a); tree(cw * .86, chh * .88, fs(5.5), a);
  gravestone(cw * .42, chh * .8, fs(3.4), a);
  bench(cw * .64, chh * .78, fs(2.6), a);
  figure(cw * .64, chh * .74, fs(1.8), AMBER, a * ramp(P, at('return', .4), at('return', .7)));
  text('FALL 1982 — THE LAST TIME', cw / 2, chh * .24, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('A SPOT BY THE BENCH', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: GREY, a });
  chip('AVALON CEMETERY', fs(3), fs(4.5), { size: 3, a });
}
function sDied(P) {
  const a = win(P, at('died', 0), at('died', .25), at('wind', 0), at('wind', .25)); if (a <= 0) return;
  bg('#10141e', DEEP);
  for (let i = 0; i < 7; i++) notebook(cw * (.12 + i * .11), chh * .36, cw * .085, chh * .2, a, false);
  const off = ramp(P, at('died', .45), at('died', .8));
  dot(cw * .5, chh * .74, fs(1.4), RED, a * (1 - off * .85));
  text('OCTOBER 27, 1985', cw / 2, chh * .22, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  text('“DADDY DIED TONIGHT. QUIETLY.”', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('HE JUST SLEPT AWAY', fs(3), fs(4.5), { size: 3, a });
}
function sWind(P) {
  const a = ramp(P, at('wind', 0), at('wind', .3)); if (a <= 0) return;
  bg('#1c2a33', '#0d1512');
  dot(cw * .5, chh * .3, fs(4.5), AMBER, a * .9);
  tree(cw * .16, chh * .9, fs(5), a); tree(cw * .84, chh * .92, fs(5.5), a);
  gravestone(cw * .44, chh * .84, fs(2.8), a);
  bench(cw * .62, chh * .82, fs(2.2), a);
  figure(cw * .62, chh * .78, fs(1.8), '#e8e2d0', a);
  const breeze = ramp(P, at('wind', .35), at('wind', .9));
  ctx.globalAlpha = a * breeze; ctx.strokeStyle = '#cfe8d8'; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i < 3; i++) { const y = chh * (.5 + i * .07); ctx.moveTo(cw * .05, y); ctx.quadraticCurveTo(cw * .4, y - fs(1.2), cw * (.05 + .85 * breeze), y); }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('“I AM THE WIND… I AM.”', cw / 2, chh * .14, { size: 3.4, align: 'center', fill: '#f2e8cf', a });
}

scrollStory(P => {
  sPattern(P); sTeapot(P); sCheck(P); sLungs(P); sCatalina(P); sOperation(P); sIsland(P);
  sPetro(P); sIonic(P); sKilled(P); sSidereal(P); sReturn(P); sDied(P); sWind(P);
  paperTop(.6);
});
