/* story.js — Defying Gravity, Chapter 77 "Strike Another Match": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2', JADE = '#3fae8a';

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
function teapot(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 1.1, s * .8, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + s * .9, y - s * .3); ctx.lineTo(x + s * 1.7, y - s * .7); ctx.lineTo(x + s * 1, y + s * .1); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .16); ctx.beginPath();
  ctx.arc(x - s * 1.2, y, s * .5, 1.2, 4.2); ctx.stroke();
  ctx.fillRect(x - s * .25, y - s * 1, s * .5, s * .25); ctx.globalAlpha = 1;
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
function phone(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GREY; ctx.fillRect(x - s, y - s * .4, s * 2, s * .8);
  ctx.fillStyle = DEEP; ctx.beginPath(); ctx.arc(x, y, s * .45, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  dot(x, y, s * .12, GLOW, a);
}
function match(x, y, s, lit, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = '#c8a06a'; ctx.lineWidth = Math.max(2, s * .14); ctx.beginPath();
  ctx.moveTo(x, y + s); ctx.lineTo(x + s * .3, y - s * .4); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x + s * .32, y - s * .55, s * .34 * lit, AMBER, a * lit);
  dot(x + s * .32, y - s * .55, s * .16 * lit, RED, a * lit);
}
function clockFace(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
}

function sZanesville(P) {
  const a = win(P, at('zanesville', 0), at('zanesville', .25), at('defaulted', 0), at('defaulted', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  car(cw * .5, chh * .6, fs(4.5), '#3a6ea5', a);
  match(cw * .78, chh * .3, fs(3), ramp(P, at('zanesville', .3), at('zanesville', .8)), a);
  text('400 MILES WEST', cw / 2, chh * .28, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('“STRIKE ANOTHER MATCH, GO START ANEW”', cw / 2, chh * .82, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('ZANESVILLE, OHIO', fs(3), fs(4.5), { size: 3, a });
}
function sDefaulted(P) {
  const a = win(P, at('defaulted', 0), at('defaulted', .25), at('alarm', 0), at('alarm', .25)); if (a <= 0) return;
  bg('#141c2e', DEEP);
  phone(cw * .5, chh * .42, fs(4), a);
  text('“THE GROUP IN LOS ANGELES', cw / 2, chh * .66, { size: 3, align: 'center', fill: RED, a });
  text('HAS DEFAULTED…”', cw / 2, chh * .76, { size: 3, align: 'center', fill: RED, a });
  text('BACK BY 2 P.M.', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: GREY, a });
  chip('FEBRUARY 5', fs(3), fs(4.5), { size: 3, a });
}
function sAlarm(P) {
  const a = win(P, at('alarm', 0), at('alarm', .25), at('kent', 0), at('kent', .25)); if (a <= 0) return;
  bg('#181422', DEEP);
  figure(cw * .4, chh * .82, fs(3.4), '#e8a7c3', a);
  figure(cw * .62, chh * .82, fs(3.4), '#e8e2d0', a);
  text('BROKE IN CALIFORNIA —', cw / 2, chh * .26, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('NOT IN ZANESVILLE!', cw / 2, chh * .36, { size: 3.4, align: 'center', fill: AMBER, a });
  chip('“WE DID NOT COME HERE TO STAY!”', fs(3), fs(4.5), { size: 3, a });
}
function sKent(P) {
  const a = win(P, at('kent', 0), at('kent', .25), at('tacos', 0), at('tacos', .25)); if (a <= 0) return;
  bg('#101a26', DEEP);
  car(cw * .42, chh * .62, fs(4.5), '#3a6ea5', a);
  teapot(cw * .74, chh * .38, fs(2.6), GREEN, a);
  text('TEAPOT FIRST INTO THE TRUNK', cw / 2, chh * .82, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('NEVER RETURNED', cw / 2, chh * .91, { size: 2.8, align: 'center', fill: GREY, a });
  chip('KENT — AND WEST', fs(3), fs(4.5), { size: 3, a });
}
function sTacos(P) {
  const a = win(P, at('tacos', 0), at('tacos', .25), at('motels', 0), at('motels', .25)); if (a <= 0) return;
  bg('#1a1418', DEEP);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('tacos', .15 + i * .12), at('tacos', .3 + i * .12)); if (t <= 0) continue;
    dot(cw * (.2 + i * .15), chh * .3, fs(.9), [RED, AMBER, GLOW, JADE, '#e8a7c3'][i], a * t);
  }
  figure(cw * .38, chh * .84, fs(3), AMBER, a);
  figure(cw * .52, chh * .84, fs(3), '#e8e2d0', a);
  figure(cw * .66, chh * .84, fs(3), GLOW, a);
  text('CHINESE NEW YEAR — ON FOOT', cw / 2, chh * .48, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('FIRST HOMEMADE TACOS', cw / 2, chh * .58, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('CHARLES MILLER’S TABLE', fs(3), fs(4.5), { size: 3, a });
}
function sMotels(P) {
  const a = win(P, at('motels', 0), at('motels', .25), at('tula', 0), at('tula', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  const names = ['EL RANCHO', 'DINAH’S', 'ENCINO'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('motels', .15 + i * .18), at('motels', .35 + i * .18)); if (t <= 0) continue;
    const x = cw * (.2 + i * .26);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - fs(3.4), chh * .4, fs(6.8), fs(3.6)); ctx.globalAlpha = 1;
    text(names[i], x, chh * .4 + fs(2.1), { size: 2.2, align: 'center', fill: GLOW, a: a * t });
  }
  text('LIVING OUT OF SUITCASES', cw / 2, chh * .72, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('LOOKING FOR MORGAN', cw / 2, chh * .82, { size: 2.9, align: 'center', fill: GREY, a });
  chip('ON THE AMERICAN EXPRESS CARD', fs(3), fs(4.5), { size: 3, a });
}
function sTula(P) {
  const a = win(P, at('tula', 0), at('tula', .25), at('odlum', 0), at('odlum', .25)); if (a <= 0) return;
  bg('#141c26', DEEP);
  const fly = ramp(P, at('tula', .2), at('tula', .85));
  const px = cw * (.15 + .6 * fly), py = chh * (.6 - .28 * fly);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.beginPath();
  ctx.moveTo(px, py); ctx.lineTo(px + fs(5), py + fs(.6)); ctx.lineTo(px + fs(1), py + fs(1.4)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('SIX WEEKS OF LIMBO', cw / 2, chh * .78, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('TULA FLIES HOME FROM LAX', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: GREY, a });
  chip('THE DESERT NEXT', fs(3), fs(4.5), { size: 3, a });
}
function sOdlum(P) {
  const a = win(P, at('odlum', 0), at('odlum', .25), at('lunch', 0), at('lunch', .25)); if (a <= 0) return;
  bg('#1c1810', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#8a6a3a'; ctx.beginPath();
  ctx.moveTo(0, chh * .72); ctx.quadraticCurveTo(cw * .3, chh * .58, cw * .55, chh * .72); ctx.quadraticCurveTo(cw * .8, chh * .82, cw, chh * .7); ctx.lineTo(cw, chh); ctx.lineTo(0, chh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  figure(cw * .42, chh * .72, fs(3), AMBER, a);
  figure(cw * .58, chh * .72, fs(3), '#e8a7c3', a);
  text('FLOYD ODLUM · JACKIE COCHRAN', cw / 2, chh * .26, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('ATLAS · RKO · CONVAIR', cw / 2, chh * .36, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('THE ODLUM-COCHRAN RANCH', fs(3), fs(4.5), { size: 3, a });
}
function sLunch(P) {
  const a = win(P, at('lunch', 0), at('lunch', .25), at('fan', 0), at('fan', .25)); if (a <= 0) return;
  bg('#161a24', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.beginPath(); ctx.ellipse(cw * .5, chh * .55, cw * .3, chh * .12, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  figure(cw * .3, chh * .52, fs(2.6), GREY, a);
  figure(cw * .5, chh * .5, fs(2.6), JADE, a);
  figure(cw * .7, chh * .52, fs(2.6), GLOW, a);
  text('LEMAY — LINDA — YEAGER', cw / 2, chh * .26, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('SIXTY GUESTS · APRIL 15, 1967', cw / 2, chh * .8, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('A PLACE OF HONOR', fs(3), fs(4.5), { size: 3, a });
}
function sFan(P) {
  const a = win(P, at('fan', 0), at('fan', .25), at('dunes', 0), at('dunes', .25)); if (a <= 0) return;
  bg('#101a20', DEEP);
  fan(cw * .5, chh * .46, fs(5), ramp(P, at('fan', .15), at('fan', .9)), a);
  figure(cw * .18, chh * .8, fs(2.4), GREY, a);
  figure(cw * .82, chh * .8, fs(2.4), GREY, a);
  text('AIR MOVING — NO MOVING PARTS', cw / 2, chh * .78, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('“HE EVEN BRINGS HIS PRETTY ASSISTANT”', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THE TABLE-TOP FAN', fs(3), fs(4.5), { size: 3, a });
}
function sDunes(P) {
  const a = win(P, at('dunes', 0), at('dunes', .25), at('patron', 0), at('patron', .25)); if (a <= 0) return;
  bg('#201810', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#8a6a3a'; ctx.beginPath();
  ctx.moveTo(0, chh * .7); ctx.quadraticCurveTo(cw * .35, chh * .55, cw * .65, chh * .7); ctx.quadraticCurveTo(cw * .85, chh * .78, cw, chh * .68); ctx.lineTo(cw, chh); ctx.lineTo(0, chh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  car(cw * .38, chh * .66, fs(3.6), AMBER, a);
  figure(cw * .66, chh * .66, fs(2.6), '#e8e2d0', a);
  figure(cw * .78, chh * .62, fs(2.6), GREY, a);
  text('STUCK IN THE SAND', cw / 2, chh * .26, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('GENERALS IN FULL UNIFORM', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('A NEW BATTERY FOR THE TRUCK', fs(3), fs(4.5), { size: 3, a });
}
function sPatron(P) {
  const a = win(P, at('patron', 0), at('patron', .25), at('teller', 0), at('teller', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .28, chh * .34, cw * .44, chh * .2); ctx.globalAlpha = 1;
  text('$', cw * .5, chh * .34 + fs(3.4), { size: 4, align: 'center', fill: GREEN, a });
  text('“MR. ODLUM WANTS TO BE YOUR PATRON”', cw / 2, chh * .66, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('LIKE A BLANK CHECK', cw / 2, chh * .76, { size: 3.1, align: 'center', fill: AMBER, a });
  chip('PENDING ONE MORE VERDICT', fs(3), fs(4.5), { size: 3, a });
}
function sTeller(P) {
  const a = win(P, at('teller', 0), at('teller', .25), at('bus', 0), at('bus', .25)); if (a <= 0) return;
  bg('#141420', DEEP);
  fan(cw * .62, chh * .46, fs(4), ramp(P, at('teller', .2), at('teller', .9)), a);
  figure(cw * .3, chh * .78, fs(3.4), '#e8e2d0', a);
  text('“SHOW ME A PICTURE”', cw * .3, chh * .28, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('“I DON’T UNDERSTAND WHAT MAKES IT WORK”', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('BERKELEY — DR. EDWARD TELLER', fs(3), fs(4.5), { size: 3, a });
}
function sBus(P) {
  const a = win(P, at('bus', 0), at('bus', .25), at('noon', 0), at('noon', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  const move = ramp(P, at('bus', .2), at('bus', .85));
  ctx.globalAlpha = a; ctx.fillStyle = '#3a6ea5'; ctx.fillRect(cw * (.1 + .5 * move), chh * .44, cw * .3, chh * .2); ctx.globalAlpha = 1;
  figure(cw * (.72 - .1 * move), chh * .72, fs(2.8), GLOW, a * (1 - move * .6));
  text('FOUR BLOCKS TOO LATE', cw / 2, chh * .26, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('“YOU’RE NUTS, BROWN”', cw / 2, chh * .84, { size: 3, align: 'center', fill: GREY, a });
  chip('THE EXPRESS BUS', fs(3), fs(4.5), { size: 3, a });
}
function sNoon(P) {
  const a = ramp(P, at('noon', 0), at('noon', .3)); if (a <= 0) return;
  bg('#16202e', DEEP);
  teapot(cw * .26, chh * .5, fs(2.8), GREEN, a);
  clockFace(cw * .66, chh * .46, fs(5.5), ramp(P, at('noon', .15), at('noon', .85)) * .5, AMBER, a);
  text('“WE ARE LEAVING AT NOON… SHARP”', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('SOMEONE BESIDE HER CHAIR', cw / 2, chh * .82, { size: 3.1, align: 'center', fill: GLOW, a });
  chip('SANTA MONICA — THEN SAN FRANCISCO', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sZanesville(P); sDefaulted(P); sAlarm(P); sKent(P); sTacos(P); sMotels(P); sTula(P);
  sOdlum(P); sLunch(P); sFan(P); sDunes(P); sPatron(P); sTeller(P); sBus(P); sNoon(P);
  paperTop(.6);
});
