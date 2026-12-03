/* story.js — Defying Gravity, Chapter 49 "Man On The Floor!": one scene per step, drawn from P alone. */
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
function stars(a, seed) { const r = rng(seed); for (let i = 0; i < 40; i++) dot(r() * cw, r() * chh * .5, fs(.18), PALE, a * .6); }
function waves(y, a) { ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath(); for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); ctx.globalAlpha = 1; }
function doc(x, y, w, h, a) { ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1; ctx.globalAlpha = a * .7; ctx.fillStyle = GREY; for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04)); ctx.globalAlpha = 1; }
function saucer(x, y, s, col, a) { ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, s * 2.2, s * .55, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y - s * .4, s * .9, s * .45, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
function plane(x, y, s, col, a) { ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - s*2, y); ctx.lineTo(x + s*2, y); ctx.lineTo(x + s*2.6, y + s*.3); ctx.lineTo(x - s*1.4, y + s*.3); ctx.closePath(); ctx.fill(); ctx.fillRect(x - s*.2, y - s*.9, s*.4, s*.9); ctx.globalAlpha = 1; }
function orbit(x, y, r, t, col, a) { ring(x, y, r, col, 2, a*.7); dot(x + Math.cos(t*6.28)*r, y + Math.sin(t*6.28)*r, fs(.9), col, a); dot(x, y, fs(1.2), AMBER, a); }
function clockFace(x, y, r, turns, col, a) { ring(x, y, r, col, 2, a); const ang = -Math.PI/2 + turns*Math.PI*2; ctx.globalAlpha=a; ctx.strokeStyle=col; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+Math.cos(ang)*r*.8, y+Math.sin(ang)*r*.8); ctx.stroke(); ctx.globalAlpha=1; }
function sunDisc(x, y, r, a, dim) { dot(x, y, r, AMBER, a*(dim?.35:.95)); ring(x, y, r*1.25, AMBER, 2, a*(dim?.25:.6)); }
function horse(x, y, s, col, a) { ctx.globalAlpha=a; ctx.fillStyle=col; ctx.beginPath(); ctx.ellipse(x,y,s*1.6,s*.7,0,0,7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x+s*1.5,y-s*.6,s*.5,s*.35,-.4,0,7); ctx.fill(); ctx.fillRect(x-s*1.1,y+s*.4,s*.25,s*1.2); ctx.fillRect(x+s*.8,y+s*.4,s*.25,s*1.2); ctx.globalAlpha=1; }
function ship(x, y, s, col, a) { ctx.globalAlpha=a; ctx.fillStyle=col; ctx.beginPath(); ctx.moveTo(x-s*2.2,y); ctx.lineTo(x+s*2.2,y); ctx.lineTo(x+s*1.5,y+s*.7); ctx.lineTo(x-s*1.5,y+s*.7); ctx.closePath(); ctx.fill(); ctx.fillRect(x-s*.7,y-s*.8,s*1.4,s*.8); ctx.globalAlpha=1; }

function sBetsy(P) {
  const a = win(P, at('betsy', 0), at('betsy', .25), at('seminary', 0), at('seminary', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  stars(a, 3);
  saucer(cw * .5, chh * .42, fs(3), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('HURRICANE BETSY TURNS BACK ON SOUTHERN FLORIDA', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HURRICANE BETSY TURNS BACK ON SOUTHERN FLO', fs(3), fs(4.5), { size: 3, a });
}

function sSeminary(P) {
  const a = win(P, at('seminary', 0), at('seminary', .25), at('cadet', 0), at('cadet', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('BACK AT SCHOOL: CLASSES, HORSE SHOWS, AND A SO', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('BACK AT SCHOOL', fs(3), fs(4.5), { size: 3, a });
}

function sCadet(P) {
  const a = win(P, at('cadet', 0), at('cadet', .25), at('postcard', 0), at('postcard', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('cadet', .2), at('cadet', .85));
  orbit(cw * .5, chh * .46, fs(6), t, GREEN, a);
  sunDisc(cw * .82, chh * .2, fs(2.6), a, false);
  text('A COLD HORSE-SHOW DAY, A CADET NAMED PHILLIP L', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A COLD HORSE-SHOW DAY', fs(3), fs(4.5), { size: 3, a });
}

function sPostcard(P) {
  const a = win(P, at('postcard', 0), at('postcard', .25), at('tula', 0), at('tula', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  plane(cw * .5, chh * .42, fs(3), GREY, a);
  dot(cw * .72, chh * .34, fs(1.4), AMBER, a);
  dot(cw * .8, chh * .38, fs(1.1), RED, a);
  stars(a, 14);
  text('A ONE-SENTENCE POSTCARD FROM VERMONT: HERE I ', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A ONE-SENTENCE POSTCARD FROM VERMONT', fs(3), fs(4.5), { size: 3, a });
}

function sTula(P) {
  const a = win(P, at('tula', 0), at('tula', .25), at('kokomo', 0), at('kokomo', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  horse(cw * .42, chh * .6, fs(3), PALE, a);
  figure(cw * .68, chh * .84, fs(2.2), AMBER, a);
  clockFace(cw * .2, chh * .3, fs(3), ramp(P, at('tula', .2), at('tula', .9)), GLOW, a);
  text('DORM-MATE TULA, DYLAN ON THE RECORD PLAYER, AN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DORM-MATE TULA', fs(3), fs(4.5), { size: 3, a });
}

function sKokomo(P) {
  const a = win(P, at('kokomo', 0), at('kokomo', .25), at('hospital', 0), at('hospital', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  ship(cw * .5, chh * .52, fs(3), PALE, a);
  waves(chh * .72, a);
  ring(cw * .5, chh * .3, fs(3.5), GLOW, 2, a * .6);
  text('AFTER A THRILLING RIDE ON KOKOMO, THE CHILL RE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('AFTER A THRILLING RIDE ON KOKOMO', fs(3), fs(4.5), { size: 3, a });
}

function sHospital(P) {
  const a = win(P, at('hospital', 0), at('hospital', .25), at('return', 0), at('return', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  stars(a, 9);
  saucer(cw * .5, chh * .42, fs(3), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('PNEUMONIA, A HOSPITAL STAY, SEDATION AND A JOU', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('PNEUMONIA', fs(3), fs(4.5), { size: 3, a });
}

function sReturn(P) {
  const a = win(P, at('return', 0), at('return', .25), at('call', 0), at('call', .25)); if (a <= 0) return;
  bg('#12202e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  figure(cw * .2, chh * .8, fs(2.4), PALE, a);
  figure(cw * .8, chh * .8, fs(2.4), GLOW, a);
  text('ROOM 62, PERMISSION TO REST AND SKIP CLASSES, ', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ROOM 62', fs(3), fs(4.5), { size: 3, a });
}

function sCall(P) {
  const a = win(P, at('call', 0), at('call', .25), at('floor', 0), at('floor', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  const t = ramp(P, at('call', .2), at('call', .85));
  orbit(cw * .5, chh * .46, fs(6), t, GREEN, a);
  sunDisc(cw * .82, chh * .2, fs(2.6), a, false);
  text('A PHONE CALL: NOT THE SACK-OF-QUARTERS ROUTINE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A PHONE CALL', fs(3), fs(4.5), { size: 3, a });
}

function sFloor(P) {
  const a = win(P, at('floor', 0), at('floor', .25), at('mg', 0), at('mg', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  plane(cw * .5, chh * .42, fs(3), GREY, a);
  dot(cw * .72, chh * .34, fs(1.4), AMBER, a);
  dot(cw * .8, chh * .38, fs(1.1), RED, a);
  stars(a, 20);
  text('MAN ON THE FLOOR! MORGAN BOUNDS UP THE FORBI', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('MAN ON THE FLOOR! MORGAN BOUNDS UP THE F', fs(3), fs(4.5), { size: 3, a });
}

function sMg(P) {
  const a = win(P, at('mg', 0), at('mg', .25), at('newyear', 0), at('newyear', .25)); if (a <= 0) return;
  bg('#0f1c14', DEEP);
  horse(cw * .42, chh * .6, fs(3), PALE, a);
  figure(cw * .68, chh * .84, fs(2.2), AMBER, a);
  clockFace(cw * .2, chh * .3, fs(3), ramp(P, at('mg', .2), at('mg', .9)), GLOW, a);
  text('A CHANGED MORGAN: CLEAN-SHAVEN, COAT AND TIE, ', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A CHANGED MORGAN', fs(3), fs(4.5), { size: 3, a });
}

function sNewyear(P) {
  const a = win(P, at('newyear', 0), at('newyear', .25), at('arrested', 0), at('arrested', .25)); if (a <= 0) return;
  bg('#20141a', DEEP);
  ship(cw * .5, chh * .52, fs(3), PALE, a);
  waves(chh * .72, a);
  ring(cw * .5, chh * .3, fs(3.5), GLOW, 2, a * .6);
  text('STUCK IN NEW YORK THROUGH NEW YEARS: WHY DON', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('STUCK IN NEW YORK THROUGH NEW YEARS', fs(3), fs(4.5), { size: 3, a });
}

function sArrested(P) {
  const a = ramp(P, at('arrested', 0), at('arrested', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  stars(a, 15);
  saucer(cw * .5, chh * .42, fs(3), PALE, a);
  figure(cw * .5, chh * .82, fs(2.2), AMBER, a);
  waves(chh * .68, a);
  text('2006: ORILEY REVEALS LINDA HAD ARRESTED IN ', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('2006', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sBetsy(P); sSeminary(P); sCadet(P); sPostcard(P); sTula(P); sKokomo(P); sHospital(P); sReturn(P); sCall(P); sFloor(P); sMg(P); sNewyear(P); sArrested(P);
  paperTop(.6);
});
