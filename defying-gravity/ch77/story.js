/* story.js — Defying Gravity, Chapter 75 "Operation Peacock Freedom": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2', TEAL = '#2ec4a6';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function car(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.9, y - s * .45, s * 3.8, s * .5);
  ctx.fillRect(x - s * .9, y - s * .85, s * 1.5, s * .45);
  ctx.beginPath(); ctx.arc(x - s * 1.3, y + s * .12, s * .4, 0, 7); ctx.arc(x + s * 1.3, y + s * .12, s * .4, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function feather(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = TEAL; ctx.lineWidth = Math.max(2, s * .12); ctx.beginPath();
  ctx.moveTo(x, y + s); ctx.quadraticCurveTo(x + s * .2, y, x, y - s); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y - s * .55, s * .32, TEAL, a); dot(x, y - s * .55, s * .16, AMBER, a);
}
function clockFace(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function peacock(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = TEAL; ctx.beginPath(); ctx.ellipse(x, y, s * 1.1, s * .7, 0, 0, 7); ctx.fill();
  ctx.fillRect(x + s * .7, y - s * 1.4, s * .3, s * 1.2); ctx.beginPath(); ctx.arc(x + s * .85, y - s * 1.5, s * .3, 0, 7); ctx.fill();
  for (let i = 0; i < 5; i++) {
    const ang = -2.2 + i * .35;
    ctx.strokeStyle = TEAL; ctx.lineWidth = Math.max(1.5, s * .1); ctx.beginPath();
    ctx.moveTo(x - s * .8, y); ctx.lineTo(x - s * .8 + Math.cos(ang) * s * 2, y + Math.sin(ang) * s * 2); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  dot(x + s * .85, y - s * 1.5, s * .1, AMBER, a);
}

function sWithoutnotice(P) {
  const a = win(P, at('withoutnotice', 0), at('withoutnotice', .25), at('intercom', 0), at('intercom', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  car(cw * .5, chh * .62, fs(4.5), '#3a6ea5', a);
  ctx.globalAlpha = a * .7; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.beginPath();
  ctx.moveTo(cw * .1, chh * .78); ctx.lineTo(cw * .9, chh * .78); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('READY TO LEAVE — WITHOUT NOTICE', cw / 2, chh * .3, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('NOTHING THAT LOOKS LIKE PREPARING', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: GREY, a });
  chip('AND THEN THEY WAITED', fs(3), fs(4.5), { size: 3, a });
}
function sIntercom(P) {
  const a = win(P, at('intercom', 0), at('intercom', .25), at('coat', 0), at('coat', .25)); if (a <= 0) return;
  bg('#0d1622', DEEP);
  clockFace(cw * .5, chh * .36, fs(5), .42, AMBER, a);
  const ring2 = ramp(P, at('intercom', .3), at('intercom', .7));
  ctx.globalAlpha = a * ring2; ctx.strokeStyle = GLOW; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cw * .5, chh * .36, fs(6.5), 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  text('10 P.M.', cw / 2, chh * .58, { size: 3, align: 'center', fill: AMBER, a });
  text('“WHO’S THERE?” — “MORGAN.”', cw / 2, chh * .7, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('THE COURTYARD BELL', fs(3), fs(4.5), { size: 3, a });
}
function sCoat(P) {
  const a = win(P, at('coat', 0), at('coat', .25), at('map', 0), at('map', .25)); if (a <= 0) return;
  bg('#101c2c', DEEP);
  const close = ramp(P, at('coat', .2), at('coat', .7));
  figure(cw * (.46 - .04 * close), chh * .82, fs(4), '#e8e2d0', a);
  figure(cw * (.56 + .04 * close), chh * .82, fs(4.4), '#5a6a7a', a);
  ctx.globalAlpha = a * .85; ctx.fillStyle = '#5a6a7a'; ctx.beginPath();
  ctx.ellipse(cw * .51, chh * .82 - fs(3), fs(3.2), fs(2.6), 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  text('BAREFOOT, IN SERIOUS COLD', cw / 2, chh * .22, { size: 3, align: 'center', fill: GLOW, a });
  text('SHARING THAT COAT', cw / 2, chh * .92, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('UNTIL HER FEET WENT NUMB', fs(3), fs(4.5), { size: 3, a });
}
function sMap(P) {
  const a = win(P, at('map', 0), at('map', .25), at('darkjeans', 0), at('darkjeans', .25)); if (a <= 0) return;
  bg('#121a26', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .18, chh * .2, cw * .64, chh * .52); ctx.globalAlpha = 1;
  const draw = ramp(P, at('map', .2), at('map', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = '#3a4a5a'; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .26, chh * .66); ctx.lineTo(cw * (.26 + .3 * draw), chh * (.66 - .28 * draw)); ctx.stroke();
  ctx.strokeRect(cw * .58, chh * .28, cw * .12, chh * .09); ctx.globalAlpha = 1;
  text('GATEHOUSE', cw * .64, chh * .44, { size: 2.4, align: 'center', fill: '#3a4a5a', a });
  text('LURE THE GUARD DOWNHILL', cw / 2, chh * .84, { size: 3, align: 'center', fill: AMBER, a });
  chip('TULA’S ASSIGNMENT', fs(3), fs(4.5), { size: 3, a });
}
function sDarkjeans(P) {
  const a = win(P, at('darkjeans', 0), at('darkjeans', .25), at('sputter', 0), at('sputter', .25)); if (a <= 0) return;
  bg('#0e1420', DEEP);
  figure(cw * .5, chh * .84, fs(4.4), '#222a36', a);
  dot(cw * .5, chh * .84 - fs(7), fs(.5), GLOW, a);
  text('DARKEST JEANS · BLACK SWEATER', cw / 2, chh * .26, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('COMPARTMENTALIZED', cw / 2, chh * .36, { size: 3.2, align: 'center', fill: GLOW, a });
  chip('“WHAT DO I GET TO DO??”', fs(3), fs(4.5), { size: 3, a });
}
function sSputter(P) {
  const a = win(P, at('sputter', 0), at('sputter', .25), at('georgia', 0), at('georgia', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  const move = ramp(P, at('sputter', .2), at('sputter', .85));
  car(cw * (.22 + .45 * move), chh * .6, fs(4), GREY, a);
  for (let i = 0; i < 4; i++) dot(cw * (.12 + .45 * move) - i * fs(1.6), chh * .56 - i * fs(.6), fs(.7 + i * .2), GREY, a * .6);
  figure(cw * .82, chh * .8, fs(2.6), GLOW, a);
  text('RUN LIKE CRAP — JUST FAR ENOUGH', cw / 2, chh * .84, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('MISCHIEF ON THE ENGINE', fs(3), fs(4.5), { size: 3, a });
}
function sGeorgia(P) {
  const a = win(P, at('georgia', 0), at('georgia', .25), at('wall', 0), at('wall', .25)); if (a <= 0) return;
  bg('#141c26', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.beginPath();
  ctx.moveTo(0, chh); ctx.lineTo(cw, chh * .55); ctx.lineTo(cw, chh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  figure(cw * .68, chh * .62, fs(2.8), '#e8a7c3', a);
  figure(cw * .8, chh * .58, fs(2.8), AMBER, a);
  text('“I’M FROM GEORGIA…”', cw * .5, chh * .24, { size: 3.3, align: 'center', fill: '#e8e2d0', a });
  text('PLATES: ALABAMA', cw * .5, chh * .34, { size: 3, align: 'center', fill: RED, a });
  chip('THE DIVERSION', fs(3), fs(4.5), { size: 3, a });
}
function sWall(P) {
  const a = win(P, at('wall', 0), at('wall', .25), at('safe', 0), at('safe', .25)); if (a <= 0) return;
  bg('#0d1620', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .1, chh * .52, cw * .8, chh * .26); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .1, chh * .48); ctx.lineTo(cw * .9, chh * .48); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(cw * .44, chh * .44, cw * .12, chh * .08); ctx.globalAlpha = 1;
  const over = ramp(P, at('wall', .3), at('wall', .8));
  figure(cw * (.3 + .35 * over), chh * (.52 - .18 * Math.sin(over * 3.14)), fs(2.6), GLOW, a);
  text('FEAR CAUSES HESITATION', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('OVER THE WALL', fs(3), fs(4.5), { size: 3, a });
}
function sSafe(P) {
  const a = win(P, at('safe', 0), at('safe', .25), at('notebooks', 0), at('notebooks', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .3, chh * .26, cw * .4, chh * .46); ctx.globalAlpha = 1;
  ring(cw * .5, chh * .49, fs(4.5), AMBER, 3, a);
  dot(cw * .5, chh * .49, fs(1), AMBER, a);
  const open = ramp(P, at('safe', .35), at('safe', .8));
  ctx.globalAlpha = a * open; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .36, chh * .36, cw * .28, chh * .26); ctx.globalAlpha = 1;
  text('LESS THAN A MINUTE', cw / 2, chh * .84, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  chip('BUILDING #4 BASEMENT', fs(3), fs(4.5), { size: 3, a });
}
function sNotebooks(P) {
  const a = win(P, at('notebooks', 0), at('notebooks', .25), at('peacock', 0), at('peacock', .25)); if (a <= 0) return;
  bg('#141420', DEEP);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('notebooks', .15 + i * .1), at('notebooks', .3 + i * .1)); if (t <= 0) continue;
    ctx.globalAlpha = a * t; ctx.fillStyle = '#1c1c22'; ctx.fillRect(cw * (.18 + i * .11), chh * .36, cw * .09, chh * .3);
    ctx.fillStyle = i < 2 ? AMBER : RED; ctx.fillRect(cw * (.18 + i * .11), chh * .36, cw * .09, chh * .04); ctx.globalAlpha = 1;
  }
  text('SIX NOTEBOOKS', cw / 2, chh * .78, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  text('THERE SHOULD ONLY HAVE BEEN TWO', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: RED, a });
  chip('PAGE TWENTY-ONE', fs(3), fs(4.5), { size: 3, a });
}
function sPeacock(P) {
  const a = win(P, at('peacock', 0), at('peacock', .25), at('california', 0), at('california', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  peacock(cw * .48, chh * .52, fs(3.2), a);
  ctx.globalAlpha = a * .8; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.strokeRect(cw * .24, chh * .34, cw * .48, chh * .36); ctx.globalAlpha = 1;
  text('“WHERE’S THAT DAMN BIRD?”', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('TAIL AND ALL', cw / 2, chh * .84, { size: 3, align: 'center', fill: TEAL, a });
  chip('JUAN’S BUNDLE', fs(3), fs(4.5), { size: 3, a });
}
function sCalifornia(P) {
  const a = ramp(P, at('california', 0), at('california', .3)); if (a <= 0) return;
  bg('#16202e', DEEP);
  car(cw * .5, chh * .6, fs(4.5), GLOW, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .44, chh * .66, cw * .12, chh * .05); ctx.globalAlpha = 1;
  text('CALIFORNIA', cw * .5, chh * .7, { size: 2.2, align: 'center', fill: DEEP, a });
  feather(cw * .82, chh * .3, fs(2.6), a);
  text('“SEE YOU IN CALIFORNIA”', cw / 2, chh * .3, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('FIRST ASSIGNMENT: HEISTING A PEACOCK', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: TEAL, a });
  chip('OUT THROUGH THE GATE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sWithoutnotice(P); sIntercom(P); sCoat(P); sMap(P); sDarkjeans(P); sSputter(P);
  sGeorgia(P); sWall(P); sSafe(P); sNotebooks(P); sPeacock(P); sCalifornia(P);
  paperTop(.6);
});
