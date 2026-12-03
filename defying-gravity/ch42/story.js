/* story.js — Defying Gravity, Chapter 40 "The Golden Galleon": one scene per step, drawn from P alone. */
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
function ship(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d';
  ctx.beginPath(); ctx.moveTo(x - s * 2.2, y); ctx.lineTo(x + s * 2.2, y); ctx.lineTo(x + s * 1.7, y + s * .55); ctx.lineTo(x - s * 1.7, y + s * .55); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .5, y - s * .7, s * 1.1, s * .7);
  ctx.fillRect(x + s * .8, y - s * .45, s * .5, s * .45);
  ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - s * 1.2, y); ctx.lineTo(x - s * 1.2, y - s * 1.1); ctx.stroke();
  ctx.globalAlpha = 1;
}
function crate(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#7a5a3a'; ctx.fillRect(x - s / 2, y - s / 2, s, s);
  ctx.strokeStyle = '#4a3622'; ctx.lineWidth = 2; ctx.strokeRect(x - s / 2, y - s / 2, s, s);
  ctx.beginPath(); ctx.moveTo(x - s / 2, y); ctx.lineTo(x + s / 2, y); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y, s * .16, AMBER, a);
}
function truck(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GREY;
  ctx.fillRect(x - s * 1.6, y - s * .8, s * 2.4, s * .9);
  ctx.fillRect(x + s * .8, y - s * .45, s * .9, s * .55);
  ctx.globalAlpha = 1;
  dot(x - s, y + s * .2, s * .3, DEEP, a); dot(x + s, y + s * .2, s * .3, DEEP, a);
}
function waves(a, t) {
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.beginPath();
  ctx.moveTo(0, chh * .78);
  for (let i = 0; i <= 10; i++) ctx.lineTo(cw * i / 10, chh * .78 + Math.sin(i * 1.7 + t * 3) * chh * .03);
  ctx.lineTo(cw, chh); ctx.lineTo(0, chh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sSecret(P) {
  const a = win(P, at('secret', 0), at('secret', .2), at('hidden', 0), at('hidden', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  paper(cw * .5, chh * .46, cw * .42, chh * .38, a);
  text('DIVORCE', cw / 2, chh * .36, { size: 3.4, align: 'center', fill: DEEP, a });
  text('REAL — OR COVER?', cw / 2, chh * .48, { size: 2.8, align: 'center', fill: RED, a });
  text('1937', cw / 2, chh * .58, { size: 2.6, align: 'center', fill: DEEP, a });
  chip('A MATTER OF RECORD', fs(3), fs(4.5), { size: 3, a });
}
function sHidden(P) {
  const a = win(P, at('hidden', 0), at('hidden', .25), at('questions', 0), at('questions', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  const open = ramp(P, at('hidden', .3), at('hidden', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .32, chh * .34, cw * .36, chh * .34); ctx.globalAlpha = 1;
  paper(cw * .5, chh * (.5 - .08 * open), cw * .3, chh * .24, a * (.4 + .6 * open));
  text('HIDDEN 60+ YEARS', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('FOUND · APRIL 2006', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('THE DECREE IN THE ARCHIVE', fs(3), fs(4.5), { size: 3, a });
}
function sQuestions(P) {
  const a = win(P, at('questions', 0), at('questions', .25), at('foundation', 0), at('foundation', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .5, chh * .82, fs(3.4), GLOW, a);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('questions', .2 + i * .14), at('questions', .35 + i * .14)); if (t <= 0) continue;
    text('?', cw * (.2 + i * .2), chh * (.24 + (i % 2) * .12), { size: 4, align: 'center', fill: AMBER, a: a * t });
  }
  text('DID THEY HAVE TO GIVE EACH OTHER UP?', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: PALE, a });
  chip('LINDA ASKS', fs(3), fs(4.5), { size: 3, a });
}
function sFoundation(P) {
  const a = win(P, at('foundation', 0), at('foundation', .25), at('denison', 0), at('denison', .25)); if (a <= 0) return;
  bg('#121a2a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(cw * .3, chh * .4, cw * .4, chh * .36);
  ctx.beginPath(); ctx.moveTo(cw * .26, chh * .4); ctx.lineTo(cw * .5, chh * .26); ctx.lineTo(cw * .74, chh * .4); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('TOWNSEND BROWN', cw / 2, chh * .55, { size: 2.8, align: 'center', fill: PALE, a });
  text('FOUNDATION · 1938', cw / 2, chh * .64, { size: 2.8, align: 'center', fill: AMBER, a });
  text('WHOSE MONEY?', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: GREY, a });
  chip('A NONPROFIT CORPORATION', fs(3), fs(4.5), { size: 3, a });
}
function sDenison(P) {
  const a = win(P, at('denison', 0), at('denison', .25), at('navy', 0), at('navy', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  paper(cw * .5, chh * .48, cw * .44, chh * .4, a);
  text('DENISON UNIVERSITY', cw / 2, chh * .36, { size: 2.8, align: 'center', fill: DEEP, a });
  text('BARNEY SCIENCE HALL', cw / 2, chh * .46, { size: 2.6, align: 'center', fill: DEEP, a });
  const t = ramp(P, at('denison', .45), at('denison', .75));
  text('DECLINED', cw / 2, chh * .58, { size: 3.2, align: 'center', fill: RED, a: a * t });
  chip('THE OFFER REFUSED', fs(3), fs(4.5), { size: 3, a });
}
function sNavy(P) {
  const a = win(P, at('navy', 0), at('navy', .25), at('nashville', 0), at('nashville', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  figure(cw * .5, chh * .8, fs(3.6), PALE, a);
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(cw * .5 - fs(1.4), chh * .42, fs(2.8), fs(.5)); ctx.globalAlpha = 1;
  text('FULL LIEUTENANT', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('SEA DUTY — WITHOUT PAY', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('BACK TO THE NAVY', fs(3), fs(4.5), { size: 3, a });
}
function sNashville(P) {
  const a = win(P, at('nashville', 0), at('nashville', .25), at('ports', 0), at('ports', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  waves(a, ramp(P, at('nashville', .2), at('nashville', .9)));
  ship(cw * .5, chh * .6, fs(4), a);
  text('USS NASHVILLE', cw / 2, chh * .26, { size: 3.4, align: 'center', fill: PALE, a });
  text('JUNE – SEPT 1938', cw / 2, chh * .35, { size: 2.7, align: 'center', fill: GREY, a });
  chip('A BRAND-NEW CRUISER', fs(3), fs(4.5), { size: 3, a });
}
function sPorts(P) {
  const a = win(P, at('ports', 0), at('ports', .25), at('gold', 0), at('gold', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  const sail = ramp(P, at('ports', .2), at('ports', .85));
  ship(cw * (.18 + .5 * sail), chh * .56, fs(3.2), a);
  text('CHERBOURG', cw * .3, chh * .78, { size: 2.6, align: 'center', fill: GLOW, a });
  text('PORTSMOUTH', cw * .72, chh * .78, { size: 2.6, align: 'center', fill: AMBER, a });
  text('GERMAN GUNFIRE AT PRACTICE', cw / 2, chh * .24, { size: 2.8, align: 'center', fill: RED, a });
  chip('THE GOODWILL VISIT', fs(3), fs(4.5), { size: 3, a });
}
function sGold(P) {
  const a = win(P, at('gold', 0), at('gold', .25), at('galleon', 0), at('galleon', .25)); if (a <= 0) return;
  bg('#1a1c26', DEEP);
  truck(cw * .28, chh * .62, fs(2.2), a);
  truck(cw * .28, chh * .44, fs(2.2), a);
  truck(cw * .28, chh * .8, fs(2.2), a);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('gold', .25 + i * .13), at('gold', .4 + i * .13)); if (t <= 0) continue;
    crate(cw * (.55 + (i % 2) * .12), chh * (.42 + Math.floor(i / 2) * .16), fs(2.6), a * t);
  }
  ship(cw * .78, chh * .86, fs(2.4), a);
  text('$50 MILLION IN GOLD', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: AMBER, a });
  chip('THREE GARBAGE TRUCKS', fs(3), fs(4.5), { size: 3, a });
}
function sGalleon(P) {
  const a = win(P, at('galleon', 0), at('galleon', .25), at('sailor', 0), at('sailor', .25)); if (a <= 0) return;
  bg('#0d1626', DEEP);
  const t = ramp(P, at('galleon', .2), at('galleon', .9));
  waves(a, t);
  ship(cw * .5, chh * (.62 + .06 * Math.sin(t * 6.28)), fs(4), a);
  dot(cw * .5, chh * .4, fs(2.6), AMBER, a * .5);
  text('THE GOLDEN GALLEON', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: AMBER, a });
  text('SOUTH OF ICELAND', cw / 2, chh * .33, { size: 2.6, align: 'center', fill: GREY, a });
  chip('NEVER TO BE SALVAGED', fs(3), fs(4.5), { size: 3, a });
}
function sSailor(P) {
  const a = win(P, at('sailor', 0), at('sailor', .25), at('munich', 0), at('munich', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  paper(cw * .5, chh * .46, cw * .44, chh * .4, a);
  text('A SAILOR\'S LIFE', cw / 2, chh * .35, { size: 3, align: 'center', fill: DEEP, a });
  text('ONLY ONE I WILL NOT', cw / 2, chh * .47, { size: 2.6, align: 'center', fill: DEEP, a });
  text('LEAVE BEHIND', cw / 2, chh * .55, { size: 2.6, align: 'center', fill: RED, a });
  text('UNIV. OF PENNSYLVANIA', cw / 2, chh * .8, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('THE POEM', fs(3), fs(4.5), { size: 3, a });
}
function sMunich(P) {
  const a = ramp(P, at('munich', 0), at('munich', .3)); if (a <= 0) return;
  bg('#141c30', DEEP);
  paper(cw * .5, chh * .4, cw * .4, chh * .32, a);
  text('MUNICH AGREEMENT', cw / 2, chh * .33, { size: 2.8, align: 'center', fill: DEEP, a });
  text('30 SEPT 1938', cw / 2, chh * .43, { size: 2.6, align: 'center', fill: RED, a });
  text('PEACE IN OUR TIME', cw / 2, chh * .66, { size: 3.2, align: 'center', fill: PALE, a });
  text('THE TOUR ENDS THE SAME DAY', cw / 2, chh * .76, { size: 2.6, align: 'center', fill: GREY, a });
  chip('CHAMBERLAIN RETURNS', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sSecret(P); sHidden(P); sQuestions(P); sFoundation(P); sDenison(P); sNavy(P);
  sNashville(P); sPorts(P); sGold(P); sGalleon(P); sSailor(P); sMunich(P);
  paperTop(.6);
});
