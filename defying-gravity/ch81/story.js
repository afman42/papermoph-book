/* story.js — Defying Gravity, Chapter 79 "Time to Get a Life": one scene per step, drawn from P alone. */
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
function plant(x, y, s, a, dead) {
  ctx.globalAlpha = a; ctx.fillStyle = '#7a4a32'; ctx.fillRect(x - s * .8, y - s * .9, s * 1.6, s * .9); ctx.globalAlpha = 1;
  const col = dead ? '#8a7a5a' : GREEN;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .12); ctx.beginPath();
  ctx.moveTo(x, y - s * .9); ctx.quadraticCurveTo(x + (dead ? s * .5 : -s * .3), y - s * 1.8, x + (dead ? s * .9 : -s * .2), y - s * 2.2);
  ctx.moveTo(x, y - s * .9); ctx.quadraticCurveTo(x - s * .4, y - s * 1.6, x - s * .8, y - s * (dead ? 1.7 : 2)); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x - s * .2, y - s * 2.2, s * .3, col, a); dot(x + s * .9, y - s * 2.2, s * .26, col, a);
}
function stereo(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * 2.4, y - s * .8, s * 4.8, s * 1.3);
  ctx.fillStyle = PALE; ctx.fillRect(x - s * 2.4, y - s * 1, s * 4.8, s * .22); ctx.globalAlpha = 1;
  dot(x - s * 1.1, y - s * .1, s * .5, DEEP, a); dot(x + s * 1.1, y - s * .1, s * .5, DEEP, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = Math.max(1.5, s * .1); ctx.beginPath();
  ctx.moveTo(x + s * 1.8, y - s * .8); ctx.lineTo(x + s * .8, y - s * .1); ctx.stroke(); ctx.globalAlpha = 1;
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
function grid(x, y, w, h, a, broken) {
  ctx.globalAlpha = a; ctx.strokeStyle = '#cfe8f2'; ctx.lineWidth = 1.4; ctx.beginPath();
  for (let i = 0; i <= 6; i++) { ctx.moveTo(x, y + h * i / 6); ctx.lineTo(x + w, y + h * i / 6); }
  for (let i = 0; i <= 8; i++) { ctx.moveTo(x + w * i / 8, y); ctx.lineTo(x + w * i / 8, y + h); }
  ctx.stroke(); ctx.globalAlpha = 1;
  if (broken) {
    ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.4; ctx.beginPath();
    ctx.moveTo(x + w * .45, y + h * .4); ctx.lineTo(x + w * .55, y + h * .55); ctx.moveTo(x + w * .55, y + h * .4); ctx.lineTo(x + w * .45, y + h * .55); ctx.stroke(); ctx.globalAlpha = 1;
  }
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function building(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) dot(x + w * (.14 + c * .18), y + h * (.16 + r * .22), fs(.55), AMBER, a * .8);
}
function keyShape(x, y, s, a) {
  ring(x, y, s * .55, AMBER, 3, a);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x + s * .5, y); ctx.lineTo(x + s * 2, y); ctx.moveTo(x + s * 1.5, y); ctx.lineTo(x + s * 1.5, y + s * .45);
  ctx.moveTo(x + s * 2, y); ctx.lineTo(x + s * 2, y + s * .5); ctx.stroke(); ctx.globalAlpha = 1;
}
function plane(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#cfe8f2'; ctx.beginPath();
  ctx.ellipse(x, y, s * 2.2, s * .45, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .2, y); ctx.lineTo(x - s * 1.4, y + s * 1.2); ctx.lineTo(x + s * .5, y + s * .2); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * 1.9, y - s * .2); ctx.lineTo(x - s * 2.4, y - s * 1); ctx.lineTo(x - s * 1.4, y - s * .1); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function record(x, y, s, a) {
  dot(x, y, s, DEEP, a); ring(x, y, s * .55, GREY, 1.6, a); dot(x, y, s * .18, AMBER, a);
}

function sPlant(P) {
  const a = win(P, at('plant', 0), at('plant', .25), at('spiral', 0), at('spiral', .25)); if (a <= 0) return;
  bg('#14202e', DEEP);
  ctx.globalAlpha = a * .9; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .3, chh * .18, cw * .4, chh * .5); ctx.globalAlpha = 1;
  const die = ramp(P, at('plant', .35), at('plant', .85));
  plant(cw * .5, chh * .68, fs(3.4), a, die > .5);
  dot(cw * .62, chh * .3, fs(2.2), AMBER, a * (1 - die * .7));
  text('THE EMBASSY, SANTA MONICA', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('A PLANT ON THE WINDOWSILL', fs(3), fs(4.5), { size: 3, a });
}
function sSpiral(P) {
  const a = win(P, at('spiral', 0), at('spiral', .25), at('stereo', 0), at('stereo', .25)); if (a <= 0) return;
  bg('#161a28', DEEP);
  plant(cw * .24, chh * .72, fs(2.6), a, true);
  ctx.globalAlpha = a; ctx.fillStyle = '#4a5058'; ctx.fillRect(cw * .52, chh * .58, cw * .2, chh * .14); ctx.globalAlpha = 1;
  text('PACKED', cw * .62, chh * .66, { size: 2.4, align: 'center', fill: PALE, a });
  text('NEVER WENT', cw * .62, chh * .8, { size: 2.8, align: 'center', fill: RED, a });
  doc(cw * .74, chh * .3, cw * .14, chh * .2, a * ramp(P, at('spiral', .4), at('spiral', .7)));
  text('“GET OVER HIM”', cw * .5, chh * .22, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('DEADER THAN A DOORNAIL', fs(3), fs(4.5), { size: 3, a });
}
function sStereo(P) {
  const a = win(P, at('stereo', 0), at('stereo', .25), at('tiger', 0), at('tiger', .25)); if (a <= 0) return;
  bg('#1a202e', DEEP);
  stereo(cw * .5, chh * .52, fs(3.6), a);
  const give = ramp(P, at('stereo', .4), at('stereo', .8));
  keyShape(cw * (.32 + .18 * give), chh * .74, fs(1.6), a * give);
  text('“YOU DESERVE IT, SWEETIE”', cw / 2, chh * .24, { size: 3, align: 'center', fill: AMBER, a });
  text('THE FIRST REAL FURNITURE SHE OWNED', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('KEYS TO THE BIGGER APARTMENT', fs(3), fs(4.5), { size: 3, a });
}
function sTiger(P) {
  const a = win(P, at('tiger', 0), at('tiger', .25), at('wirt', 0), at('wirt', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  const spin = ramp(P, at('tiger', .15), at('tiger', .9));
  fan(cw * .42, chh * .48, fs(4.4), spin * 3, a);
  ctx.globalAlpha = a * spin; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i < 3; i++) { const y = chh * (.4 + i * .08); ctx.moveTo(cw * .56, y); ctx.lineTo(cw * .56 + cw * .26 * spin, y); }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('“TIGER”', cw * .42, chh * .78, { size: 3.2, align: 'center', fill: AMBER, a });
  text('AN INCH THICK · A FOOT HIGH', cw * .74, chh * .3, { size: 2.6, align: 'center', fill: '#cfe8f2', a });
  chip('A REAL BLAST OF AIR', fs(3), fs(4.5), { size: 3, a });
}
function sWirt(P) {
  const a = win(P, at('wirt', 0), at('wirt', .25), at('corner', 0), at('corner', .25)); if (a <= 0) return;
  bg('#141c28', DEEP);
  const hit = ramp(P, at('wirt', .45), at('wirt', .6));
  grid(cw * .24, chh * .3, cw * .5, chh * .4, a, hit > .5);
  figure(cw * .85, chh * .78, fs(3), RED, a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .82, chh * .58); ctx.lineTo(cw * (.82 - .2 * ramp(P, at('wirt', .2), at('wirt', .55))), chh * .5); ctx.stroke(); ctx.globalAlpha = 1;
  text('HAIR-FINE WIRES', cw * .49, chh * .82, { size: 2.8, align: 'center', fill: '#cfe8f2', a });
  chip('A BULL IN A CHINA SHOP', fs(3), fs(4.5), { size: 3, a });
}
function sCorner(P) {
  const a = win(P, at('corner', 0), at('corner', .25), at('smokescreen', 0), at('smokescreen', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  figure(cw * .16, chh * .8, fs(2.6), '#e8e2d0', a);
  doc(cw * .11, chh * .66, cw * .12, chh * .16, a);
  for (let i = 0; i < 3; i++) figure(cw * (.5 + i * .16), chh * .74, fs(2.4), GREY, a * .85);
  text('“BLEND IN… BUT KEEP NOTES”', cw * .58, chh * .26, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('A COURT REPORTER NOBODY NOTICED', cw * .58, chh * .36, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE FAR CORNER', fs(3), fs(4.5), { size: 3, a });
}
function sSmokescreen(P) {
  const a = win(P, at('smokescreen', 0), at('smokescreen', .25), at('rand', 0), at('rand', .25)); if (a <= 0) return;
  bg('#18202c', DEEP);
  fan(cw * .3, chh * .5, fs(3.4), ramp(P, at('smokescreen', .1), at('smokescreen', .9)) * 2, a * .8);
  const fog = ramp(P, at('smokescreen', .3), at('smokescreen', .85));
  ctx.globalAlpha = a * fog * .55; ctx.fillStyle = PALE; ctx.fillRect(cw * .45, chh * .28, cw * .42, chh * .44); ctx.globalAlpha = 1;
  text('?', cw * .66, chh * .56, { size: 6, align: 'center', fill: DEEP, a: a * fog });
  text('WAS THE FAN EVER REAL?', cw / 2, chh * .84, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('AN ELABORATE SMOKESCREEN?', fs(3), fs(4.5), { size: 3, a });
}
function sRand(P) {
  const a = win(P, at('rand', 0), at('rand', .25), at('silence', 0), at('silence', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  building(cw * .12, chh * .2, cw * .34, chh * .5, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .29, chh * .7); ctx.lineTo(cw * .29, chh * (.7 + .18 * ramp(P, at('rand', .3), at('rand', .8)))); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('DOWN 23 FLOORS', cw * .29, chh * .94, { size: 2.6, align: 'center', fill: GLOW, a });
  fan(cw * .74, chh * .46, fs(3.2), ramp(P, at('rand', .2), at('rand', .9)) * 2.5, a);
  text('RAND', cw * .74, chh * .74, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  chip('MISSION: IMPOSSIBLE', fs(3), fs(4.5), { size: 3, a });
}
function sSilence(P) {
  const a = win(P, at('silence', 0), at('silence', .25), at('over', 0), at('over', .25)); if (a <= 0) return;
  bg('#10141e', DEEP);
  fan(cw * .5, chh * .4, fs(3.6), ramp(P, at('silence', .1), at('silence', .9)) * 3, a);
  for (let i = 0; i < 4; i++) figure(cw * (.18 + i * .21), chh * .84, fs(2.6), GREY, a);
  text('NO QUESTIONS. NO COMMENTS.', cw / 2, chh * .66, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('OMINOUSLY QUIET', fs(3), fs(4.5), { size: 3, a });
}
function sOver(P) {
  const a = win(P, at('over', 0), at('over', .25), at('handover', 0), at('handover', .25)); if (a <= 0) return;
  bg('#141a26', DEEP);
  figure(cw * .42, chh * .76, fs(3.4), AMBER, a);
  figure(cw * .6, chh * .76, fs(3), '#e8e2d0', a);
  text('“IT’S OVER, SWEETIE”', cw / 2, chh * .26, { size: 3.4, align: 'center', fill: AMBER, a });
  text('THE PROJECT IS CLOSING DOWN', cw / 2, chh * .37, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('TIME TO GET A LIFE', fs(3), fs(4.5), { size: 3, a });
}
function sHandover(P) {
  const a = win(P, at('handover', 0), at('handover', .25), at('george', 0), at('george', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  doc(cw * .14, chh * .34, cw * .16, chh * .26, a);
  const pass = ramp(P, at('handover', .3), at('handover', .75));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .34, chh * .47); ctx.lineTo(cw * (.34 + .3 * pass), chh * .47); ctx.stroke(); ctx.globalAlpha = 1;
  plane(cw * .78, chh * .4, fs(3), a);
  ctx.globalAlpha = a * pass; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .66, chh * .34); ctx.quadraticCurveTo(cw * .78, chh * .26, cw * .9, chh * .34); ctx.stroke(); ctx.globalAlpha = 1;
  text('THE “BLACK APPLICATION”', cw / 2, chh * .72, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('NORTHROP · JANUARY 1968', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('PAPERWORK HANDED OVER', fs(3), fs(4.5), { size: 3, a });
}
function sGeorge(P) {
  const a = ramp(P, at('george', 0), at('george', .3)); if (a <= 0) return;
  bg('#1a202e', DEEP);
  stereo(cw * .5, chh * .36, fs(3), a);
  record(cw * .78, chh * .3, fs(2), a * ramp(P, at('george', .3), at('george', .6)));
  figure(cw * .42, chh * .82, fs(2.8), AMBER, a);
  figure(cw * .58, chh * .82, fs(2.8), '#e8e2d0', a);
  text('SHE SAT NEXT TO GEORGE', cw / 2, chh * .6, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('FOUR DECADES LATER, STILL AT HIS SIDE', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: AMBER, a });
}

scrollStory(P => {
  sPlant(P); sSpiral(P); sStereo(P); sTiger(P); sWirt(P); sCorner(P);
  sSmokescreen(P); sRand(P); sSilence(P); sOver(P); sHandover(P); sGeorge(P);
  paperTop(.6);
});
