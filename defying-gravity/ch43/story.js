/* story.js — Defying Gravity, Chapter 41 "Forks In The Road": one scene per step, drawn from P alone. */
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
function paper(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.globalAlpha = 1;
}
function fork(x, y, s, a, t) {
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x, y + s);
  ctx.quadraticCurveTo(x, y + s * .3, x - s * .8 * t, y - s * .4 * t);
  ctx.moveTo(x, y + s);
  ctx.quadraticCurveTo(x, y + s * .3, x + s * .8 * t, y - s * .4 * t);
  ctx.stroke(); ctx.globalAlpha = 1;
}
function river(a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(0, chh * .74); ctx.quadraticCurveTo(cw * .4, chh * .66, cw * .7, chh * .76); ctx.quadraticCurveTo(cw * .9, chh * .82, cw, chh * .78); ctx.stroke(); ctx.globalAlpha = 1;
}
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 22; i++) dot(cw * r(), chh * r() * .7, fs(.35 + r() * .4), PALE, a * (.35 + .5 * r()));
}

function sMad(P) {
  const a = win(P, at('mad', 0), at('mad', .2), at('threshold', 0), at('threshold', .25)); if (a <= 0) return;
  bg('#161228', DEEP);
  const grin = ramp(P, at('mad', .25), at('mad', .7));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cw * .5, chh * .42, fs(5), .15 * Math.PI, .85 * Math.PI); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .42, chh * .34, fs(.6), GLOW, a * grin); dot(cw * .58, chh * .34, fs(.6), GLOW, a * grin);
  text('WE\'RE ALL MAD HERE', cw / 2, chh * .72, { size: 3.2, align: 'center', fill: GLOW, a });
  chip('THE CHESHIRE CAT', fs(3), fs(4.5), { size: 3, a });
}
function sThreshold(P) {
  const a = win(P, at('threshold', 0), at('threshold', .25), at('blitz', 0), at('blitz', .25)); if (a <= 0) return;
  bg(DEEP, DEEP);
  stars(a, 43);
  dot(cw * .5, chh * .42, fs(3), AMBER, a * .9);
  ring(cw * .5, chh * .42, fs(4.5), AMBER, 2, a * .6);
  text('BEST OF TIMES', cw * .3, chh * .74, { size: 2.8, align: 'center', fill: GREEN, a });
  text('WORST OF TIMES', cw * .72, chh * .74, { size: 2.8, align: 'center', fill: RED, a });
  text('EARTH, LATE 1930s', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  chip('THE THRESHOLD', fs(3), fs(4.5), { size: 3, a });
}
function sBlitz(P) {
  const a = win(P, at('blitz', 0), at('blitz', .25), at('phoney', 0), at('phoney', .25)); if (a <= 0) return;
  bg('#1c1418', DEEP);
  const strike = ramp(P, at('blitz', .3), at('blitz', .6));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3.5; ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .3); ctx.lineTo(cw * (.2 + .5 * strike), chh * (.3 + .35 * strike)); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .72, chh * .68, fs(2.4), RED, a * strike);
  text('POLAND · 1 SEPT 1939', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: PALE, a });
  text('BLITZKRIEG', cw / 2, chh * .86, { size: 3, align: 'center', fill: RED, a });
  chip('WORLD WAR II BEGINS', fs(3), fs(4.5), { size: 3, a });
}
function sPhoney(P) {
  const a = win(P, at('phoney', 0), at('phoney', .25), at('stephenson', 0), at('stephenson', .25)); if (a <= 0) return;
  bg('#141c2a', DEEP);
  const t = ramp(P, at('phoney', .25), at('phoney', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .15, chh * .6); ctx.lineTo(cw * .85, chh * .6); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) dot(cw * (.2 + i * .15), chh * .6, fs(.8), i / 5 < t ? AMBER : GREY, a);
  text('THE PHONEY WAR', cw / 2, chh * .3, { size: 3.2, align: 'center', fill: PALE, a });
  text('THE CALM BEFORE', cw / 2, chh * .8, { size: 2.8, align: 'center', fill: GREY, a });
  chip('MARSHALLING RESOURCES', fs(3), fs(4.5), { size: 3, a });
}
function sStephenson(P) {
  const a = win(P, at('stephenson', 0), at('stephenson', .25), at('roosevelt', 0), at('roosevelt', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .5, chh * .8, fs(3.4), PALE, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .5 - fs(2.4), chh * .3, fs(4.8), fs(1)); ctx.globalAlpha = 1;
  text('MAY 1940', cw / 2, chh * .2, { size: 3, align: 'center', fill: AMBER, a });
  text('SIS ↔ FBI', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: GLOW, a });
  chip('STEPHENSON TO AMERICA', fs(3), fs(4.5), { size: 3, a });
}
function sRoosevelt(P) {
  const a = win(P, at('roosevelt', 0), at('roosevelt', .25), at('curtain', 0), at('curtain', .25)); if (a <= 0) return;
  bg('#121a2a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(cw * .3, chh * .42, cw * .4, chh * .3);
  ctx.beginPath(); ctx.moveTo(cw * .26, chh * .42); ctx.lineTo(cw * .5, chh * .3); ctx.lineTo(cw * .74, chh * .42); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .55, fs(1.4), AMBER, a);
  text('ROOSEVELT CONSENTS', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('BEHIND HOOVER\'S BACK', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: RED, a });
  chip('THE QUIET YES', fs(3), fs(4.5), { size: 3, a });
}
function sCurtain(P) {
  const a = win(P, at('curtain', 0), at('curtain', .25), at('pennsylvania', 0), at('pennsylvania', .25)); if (a <= 0) return;
  bg(DEEP, DEEP);
  const split = ramp(P, at('curtain', .25), at('curtain', .85));
  fork(cw * .5, chh * .55, fs(6), a, split);
  figure(cw * (.5 - .22 * split), chh * .4, fs(2.4), PALE, a * split);
  figure(cw * (.5 + .22 * split), chh * .4, fs(2.4), GLOW, a * split);
  text('TWO SHADOW TRAILS', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: PALE, a });
  chip('BEHIND THE CURTAIN', fs(3), fs(4.5), { size: 3, a });
}
function sPennsylvania(P) {
  const a = win(P, at('pennsylvania', 0), at('pennsylvania', .25), at('classified', 0), at('classified', .25)); if (a <= 0) return;
  bg('#121a2a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .38, chh * .42, cw * .24, chh * .2);
  ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.strokeRect(cw * .38, chh * .42, cw * .24, chh * .2); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .52, fs(1.2), GLOW, a);
  ring(cw * .5, chh * .52, fs(3.4), GLOW, 2, a * .6);
  text('UNIV. OF PENNSYLVANIA', cw / 2, chh * .24, { size: 2.9, align: 'center', fill: PALE, a });
  text('SIDEREAL RECORDER · 1939', cw / 2, chh * .78, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('TOWNSEND\'S TRAIL', fs(3), fs(4.5), { size: 3, a });
}
function sClassified(P) {
  const a = win(P, at('classified', 0), at('classified', .25), at('josephine', 0), at('josephine', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  paper(cw * .5, chh * .48, cw * .44, chh * .42, a);
  const bars = ramp(P, at('classified', .3), at('classified', .8));
  ctx.globalAlpha = a * bars; ctx.fillStyle = DEEP;
  ctx.fillRect(cw * .32, chh * .36, cw * .36, chh * .045);
  ctx.fillRect(cw * .32, chh * .44, cw * .3, chh * .045);
  ctx.fillRect(cw * .32, chh * .52, cw * .34, chh * .045); ctx.globalAlpha = 1;
  text('CLASSIFIED', cw / 2, chh * .8, { size: 3.2, align: 'center', fill: RED, a });
  chip('EVEN THE REFERENCES WITHHELD', fs(3), fs(4.5), { size: 3, a });
}
function sJosephine(P) {
  const a = win(P, at('josephine', 0), at('josephine', .25), at('potomac', 0), at('potomac', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(cw * .34, chh * .42, cw * .32, chh * .3);
  ctx.beginPath(); ctx.moveTo(cw * .3, chh * .42); ctx.lineTo(cw * .5, chh * .3); ctx.lineTo(cw * .7, chh * .42); ctx.closePath(); ctx.fill();
  ctx.fillStyle = AMBER; ctx.fillRect(cw * .46, chh * .56, cw * .08, chh * .16); ctx.globalAlpha = 1;
  const route = ramp(P, at('josephine', .35), at('josephine', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .14, chh * .84); ctx.quadraticCurveTo(cw * .3, chh * .7, cw * (.14 + .32 * route), chh * (.84 - .12 * route)); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('4447 GREENWICH PARKWAY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('COURIER · NY ↔ WASHINGTON', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('JOSEPHINE\'S TRAIL', fs(3), fs(4.5), { size: 3, a });
}
function sPotomac(P) {
  const a = ramp(P, at('potomac', 0), at('potomac', .3)); if (a <= 0) return;
  bg('#0d1626', DEEP);
  stars(a, 44);
  river(a);
  figure(cw * .44, chh * .68, fs(2.8), GLOW, a);
  figure(cw * .58, chh * .68, fs(2.8), PALE, a);
  dot(cw * .51, chh * .44, fs(2.4), AMBER, a * .35);
  text('BANKS OF THE POTOMAC', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('CLANDESTINE MEETINGS', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('SECRETS OF HER OWN', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sMad(P); sThreshold(P); sBlitz(P); sPhoney(P); sStephenson(P); sRoosevelt(P);
  sCurtain(P); sPennsylvania(P); sClassified(P); sJosephine(P); sPotomac(P);
  paperTop(.6);
});
