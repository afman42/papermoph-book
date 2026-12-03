/* story.js — Defying Gravity, Chapter 1 "The Boy With The Chestnut Hair": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2', BLUE = '#3a6ea5';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function book(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = PALE; ctx.fillRect(x - w / 2 + 2, y - h / 2 + 3, w - 4, h - 6);
  ctx.globalAlpha = 1;
}
function house(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#4a5058'; ctx.fillRect(x - w / 2, y - h, w, h);
  ctx.fillStyle = '#39424d'; ctx.beginPath();
  ctx.moveTo(x - w / 2 - 4, y - h); ctx.lineTo(x, y - h * 1.35); ctx.lineTo(x + w / 2 + 4, y - h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = AMBER; ctx.fillRect(x - w * .12, y - h * .55, w * .24, h * .55);
  ctx.globalAlpha = 1;
}
function limo(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#1c2430';
  ctx.fillRect(x - s * 2.4, y - s * .7, s * 4.8, s * .8);
  ctx.fillRect(x - s * 1.4, y - s * 1.25, s * 2.8, s * .65);
  ctx.globalAlpha = 1;
  dot(x - s * 1.5, y + s * .15, s * .35, GREY, a); dot(x + s * 1.5, y + s * .15, s * .35, GREY, a);
}

function sSchool(P) {
  const a = win(P, at('school', 0), at('school', .2), at('spy', 0), at('spy', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .2, chh * .35, cw * .6, chh * .35); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) dot(cw * (.28 + i * .11), chh * .48, fs(.7), GLOW, a * .8);
  text('GREAT VALLEY HIGH · 1963', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('STEEL AND GLASS', cw / 2, chh * .8, { size: 2.8, align: 'center', fill: GREY, a });
  chip('MALVERN, PENNSYLVANIA', fs(3), fs(4.5), { size: 3, a });
}
function sSpy(P) {
  const a = win(P, at('spy', 0), at('spy', .25), at('library', 0), at('library', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .5, chh * .78, fs(3.6), PALE, a);
  text('RUSSIAN', cw * .5, chh * .3, { size: 3.4, align: 'center', fill: RED, a });
  text('COLD WAR', cw * .5, chh * .4, { size: 2.8, align: 'center', fill: GREY, a });
  text('HE WANTED TO BE A SPY', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('MORGAN', fs(3), fs(4.5), { size: 3, a });
}
function sLibrary(P) {
  const a = win(P, at('library', 0), at('library', .25), at('class', 0), at('class', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  for (let i = 0; i < 5; i++) book(cw * (.25 + i * .12), chh * .5, fs(2), fs(6), [BLUE, RED, GREEN, AMBER, GREY][i], a);
  figure(cw * .72, chh * .82, fs(2.4), PALE, a);
  text('JAMES JOYCE', cw * .49, chh * .24, { size: 2.8, align: 'center', fill: AMBER, a });
  text('WHO IS SHE?', cw / 2, chh * .88, { size: 3, align: 'center', fill: PALE, a });
  chip('THE LIBRARY', fs(3), fs(4.5), { size: 3, a });
}
function sClass(P) {
  const a = win(P, at('class', 0), at('class', .25), at('chestnut', 0), at('chestnut', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c';
  ctx.fillRect(cw * .3, chh * .62, cw * .16, chh * .08); ctx.fillRect(cw * .54, chh * .62, cw * .16, chh * .08); ctx.globalAlpha = 1;
  figure(cw * .38, chh * .62, fs(2.2), PALE, a);
  figure(cw * .62, chh * .62, fs(2.2), GLOW, a);
  text('POLITICAL SCIENCE', cw / 2, chh * .24, { size: 3, align: 'center', fill: PALE, a });
  text('THE SEAT BESIDE HER', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREY, a });
  chip('AN HOUR LATER', fs(3), fs(4.5), { size: 3, a });
}
function sChestnut(P) {
  const a = win(P, at('chestnut', 0), at('chestnut', .25), at('debate', 0), at('debate', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .5, chh * .8, fs(4), PALE, a);
  dot(cw * .5, chh * .42, fs(1.8), '#7a4a2b', a);
  text('CHESTNUT HAIR', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: AMBER, a });
  text('CHESS · WRESTLING · TRAVELED', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GREY, a });
  chip('PRINCETON CUT', fs(3), fs(4.5), { size: 3, a });
}
function sDebate(P) {
  const a = win(P, at('debate', 0), at('debate', .25), at('chemistry', 0), at('chemistry', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  figure(cw * .35, chh * .78, fs(3), GLOW, a);
  figure(cw * .65, chh * .78, fs(3), PALE, a);
  text('PRIVACY', cw * .35, chh * .3, { size: 3, align: 'center', fill: GLOW, a });
  text('SECURITY', cw * .65, chh * .3, { size: 3, align: 'center', fill: RED, a });
  text('SHE WON', cw / 2, chh * .88, { size: 3, align: 'center', fill: AMBER, a });
  chip('INTELLECTUAL FOOD FIGHT', fs(3), fs(4.5), { size: 3, a });
}
function sChemistry(P) {
  const a = win(P, at('chemistry', 0), at('chemistry', .25), at('mob', 0), at('mob', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const spark = ramp(P, at('chemistry', .3), at('chemistry', .8));
  figure(cw * .4, chh * .8, fs(3), PALE, a);
  figure(cw * .6, chh * .8, fs(3), GLOW, a);
  dot(cw * .5, chh * .5, fs(1 + spark), AMBER, a * spark);
  text('CHEMISTRY BREWING', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  chip('SQUARED OFF', fs(3), fs(4.5), { size: 3, a });
}
function sMob(P) {
  const a = win(P, at('mob', 0), at('mob', .25), at('charles', 0), at('charles', .25)); if (a <= 0) return;
  bg(DEEP, DEEP);
  figure(cw * .4, chh * .78, fs(3.2), PALE, a);
  figure(cw * .62, chh * .78, fs(3.2), GREY, a);
  text('THE MOB?', cw / 2, chh * .24, { size: 3.4, align: 'center', fill: RED, a });
  text('A HIRED KILLER?', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: GREY, a });
  chip('SCHOOL BUZZ', fs(3), fs(4.5), { size: 3, a });
}
function sCharles(P) {
  const a = win(P, at('charles', 0), at('charles', .25), at('stalking', 0), at('stalking', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  limo(cw * .5, chh * .6, fs(2.6), a);
  text('HOW DID HE KNOW', cw / 2, chh * .26, { size: 3, align: 'center', fill: PALE, a });
  text('WHERE I LIVE?', cw / 2, chh * .35, { size: 3, align: 'center', fill: AMBER, a });
  text('CHARLES', cw / 2, chh * .84, { size: 3, align: 'center', fill: GREY, a });
  chip('NO DIRECTIONS GIVEN', fs(3), fs(4.5), { size: 3, a });
}
function sStalking(P) {
  const a = win(P, at('stalking', 0), at('stalking', .25), at('ashlawn', 0), at('ashlawn', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cross = ramp(P, at('stalking', .2), at('stalking', .85));
  figure(cw * (.2 + .4 * cross), chh * .78, fs(2.8), PALE, a);
  figure(cw * .72, chh * .78, fs(2.8), GLOW, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.setLineDash([4, 4]); ctx.beginPath();
  ctx.moveTo(cw * .15, chh * .88); ctx.lineTo(cw * .85, chh * .88); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('EVERY TIME I TURNED AROUND…', cw / 2, chh * .24, { size: 2.8, align: 'center', fill: PALE, a });
  chip('THERE WAS MORGAN', fs(3), fs(4.5), { size: 3, a });
}
function sAshlawn(P) {
  const a = win(P, at('ashlawn', 0), at('ashlawn', .25), at('hello', 0), at('hello', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  house(cw * .5, chh * .62, cw * .4, chh * .3, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#7fb3d5'; ctx.beginPath(); ctx.ellipse(cw * .5, chh * .82, cw * .3, chh * .08, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  text('ASHLAWN', cw / 2, chh * .18, { size: 3.4, align: 'center', fill: PALE, a });
  text('THE FROZEN POND', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('FIRST VISIT', fs(3), fs(4.5), { size: 3, a });
}
function sHello(P) {
  const a = ramp(P, at('hello', 0), at('hello', .3)); if (a <= 0) return;
  bg(DEEP, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .34, chh * .2, cw * .32, chh * .55); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .68, fs(2.8), PALE, a);
  figure(cw * .5, chh * .92, fs(2.2), GLOW, a);
  text('HELLO THERE.', cw / 2, chh * .12, { size: 3.4, align: 'center', fill: AMBER, a });
  chip('THE STUDY DOORWAY', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sSchool(P); sSpy(P); sLibrary(P); sClass(P); sChestnut(P); sDebate(P);
  sChemistry(P); sMob(P); sCharles(P); sStalking(P); sAshlawn(P); sHello(P);
  paperTop(.6);
});
