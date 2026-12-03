/* story.js — Defying Gravity, Chapter 46 "The Ghost At The Corral": one scene per step, drawn from P alone. */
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
function postcard(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  ctx.fillRect(x + w * .08, y + h * .2, w * .5, Math.max(1.5, h * .07));
  ctx.fillRect(x + w * .08, y + h * .4, w * .42, Math.max(1.5, h * .07)); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.strokeRect(x + w * .78, y + h * .08, w * .14, h * .3); ctx.globalAlpha = 1;
}
function island(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.beginPath();
  ctx.ellipse(x, y, s * 2.6, s * .7, 0, 0, 7); ctx.fill();
  ctx.fillStyle = GREEN; ctx.beginPath(); ctx.ellipse(x, y - s * .3, s * 1.6, s * .5, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  dot(x, y - s * 1.4, s * .5, AMBER, a * .9);
}
function phone(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .5, y - s, s, s * 1.8);
  ctx.fillStyle = DEEP; ctx.fillRect(x - s * .35, y - s * .75, s * .7, s * .9); ctx.globalAlpha = 1;
  dot(x, y + s * .5, s * .12, PALE, a);
}
function token(x, y, r, a) {
  ring(x, y, r, AMBER, 3, a);
  ring(x, y, r * .62, AMBER, 2, a * .8);
  text('1', x, y + r * .25, { size: 3, align: 'center', fill: AMBER, a });
}
function horse(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.ellipse(x, y, s * 1.8, s * .8, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + s * 1.9, y - s * .7, s * .7, s * .4, .6, 0, 7); ctx.fill();
  ctx.fillRect(x - s * 1.4, y + s * .4, s * .25, s * 1.3);
  ctx.fillRect(x + s * 1.2, y + s * .4, s * .25, s * 1.3); ctx.globalAlpha = 1;
}
function heart(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x, y + s * .9);
  ctx.bezierCurveTo(x - s * 1.4, y - s * .1, x - s * .6, y - s * 1.1, x, y - s * .35);
  ctx.bezierCurveTo(x + s * .6, y - s * 1.1, x + s * 1.4, y - s * .1, x, y + s * .9);
  ctx.fill(); ctx.globalAlpha = 1;
}
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 40; i++) dot(r() * cw, r() * chh * .5, fs(.18), PALE, a * .6);
}

function sQuestion(P) {
  const a = win(P, at('question', 0), at('question', .25), at('postcard', 0), at('postcard', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 6);
  phone(cw * .3, chh * .55, fs(4), '#e8b7c8', a);
  phone(cw * .7, chh * .55, fs(4), GLOW, a);
  text('“DOES THE NAME MEAN', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('ANYTHING TO YOU AT ALL?”', cw / 2, chh * .26, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('FEBRUARY 2004', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: GREY, a });
  chip('A QUICK QUESTION', fs(3), fs(4.5), { size: 3, a });
}
function sPostcard(P) {
  const a = win(P, at('postcard', 0), at('postcard', .25), at('carnival', 0), at('carnival', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  const rise = ramp(P, at('postcard', .2), at('postcard', .7));
  postcard(cw * .26, chh * (.6 - .22 * rise), cw * .48, chh * .28, a);
  text('“HI, REMEMBER ME?”', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('— NORMAN PAPERMAN', cw / 2, chh * .8, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('THE POSTCARD', fs(3), fs(4.5), { size: 3, a });
}
function sCarnival(P) {
  const a = win(P, at('carnival', 0), at('carnival', .25), at('gasp', 0), at('gasp', .25)); if (a <= 0) return;
  bg('#0d2430', DEEP);
  island(cw * .5, chh * .55, fs(4), a);
  const wave = ramp(P, at('carnival', .2), at('carnival', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = chh * .68 + Math.sin(x * .05 + wave * 3) * fs(.4); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('DON’T STOP THE CARNIVAL', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('THE LOCALS CALL IT “KINJA”', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('HERMAN WOUK’S ISLAND', fs(3), fs(4.5), { size: 3, a });
}
function sGasp(P) {
  const a = win(P, at('gasp', 0), at('gasp', .25), at('warning', 0), at('warning', .25)); if (a <= 0) return;
  bg('#141020', DEEP);
  figure(cw * .5, chh * .85, fs(3.2), '#e8b7c8', a);
  const pulse = .5 + .5 * Math.sin(ramp(P, at('gasp', .1), at('gasp', .9)) * 9.4);
  ring(cw * .5, chh * .42, fs(2.4 + pulse * 1.2), RED, 2.5, a * (.4 + .5 * pulse));
  text('“I THINK WE’VE HEARD', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('FROM SOMEONE…”', cw / 2, chh * .26, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE GASP', fs(3), fs(4.5), { size: 3, a });
}
function sWarning(P) {
  const a = win(P, at('warning', 0), at('warning', .25), at('voicemail', 0), at('voicemail', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('warning', .15 + i * .18), at('warning', .3 + i * .18)); if (t <= 0) continue;
    text('?', cw * (.3 + i * .2), chh * .45, { size: 6, align: 'center', fill: AMBER, a: a * t });
  }
  figure(cw * .5, chh * .88, fs(2.4), '#e8b7c8', a);
  text('“HAVE YOUR QUESTIONS AT YOUR COMMAND”', cw / 2, chh * .16, { size: 2.6, align: 'center', fill: '#e8e2d0', a });
  chip('AN ACTUAL LEAD', fs(3), fs(4.5), { size: 3, a });
}
function sVoicemail(P) {
  const a = win(P, at('voicemail', 0), at('voicemail', .25), at('whoknows', 0), at('whoknows', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  phone(cw * .5, chh * .5, fs(5), GLOW, a);
  const ring1 = ramp(P, at('voicemail', .2), at('voicemail', .9));
  ring(cw * .5, chh * .5, fs(6 + ring1 * 3), GLOW, 2, a * .5 * (1 - ring1 * .5));
  text('“MR. PAPERMAN WOULD LIKE YOU', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('TO SEND THE QUESTIONS…”', cw / 2, chh * .23, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('RURAL WEST TEXAS', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREY, a });
  chip('THE HONEY-DIPPED VOICE', fs(3), fs(4.5), { size: 3, a });
}
function sWhoknows(P) {
  const a = win(P, at('whoknows', 0), at('whoknows', .25), at('package', 0), at('package', .25)); if (a <= 0) return;
  bg(DEEP, '#05070d');
  phone(cw * .3, chh * .5, fs(4), '#e8b7c8', a);
  phone(cw * .7, chh * .5, fs(4), GLOW, a);
  const eye = ramp(P, at('whoknows', .3), at('whoknows', .8));
  ctx.globalAlpha = a * eye; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .3, fs(5), fs(2.6), 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .3, fs(1), RED, a * eye);
  text('WHO ELSE KNOWS?', cw / 2, chh * .14, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('“HUH?”', cw / 2, chh * .82, { size: 3, align: 'center', fill: GREY, a });
  chip('OTHER EARS ON THE LINE', fs(3), fs(4.5), { size: 3, a });
}
function sPackage(P) {
  const a = win(P, at('package', 0), at('package', .25), at('token', 0), at('token', .25)); if (a <= 0) return;
  bg('#14202a', DEEP);
  const fly = ramp(P, at('package', .2), at('package', .85));
  postcard(cw * (.2 + .45 * fly), chh * .4, cw * .3, chh * .2, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .18, chh * .52); ctx.lineTo(cw * (.2 + .45 * fly), chh * .5); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('TWO DOZEN QUESTIONS', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('TO A TEXAS P.O. BOX', cw / 2, chh * .76, { size: 2.8, align: 'center', fill: GREY, a });
  chip('PRIORITY MAIL', fs(3), fs(4.5), { size: 3, a });
}
function sToken(P) {
  const a = win(P, at('token', 0), at('token', .25), at('ghost', 0), at('ghost', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  token(cw * .5, chh * .48, fs(5), a);
  text('“DOES LINDA STILL HAVE THE TOKEN?”', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  text('“GOOD FOR ONE FARE”', cw / 2, chh * .78, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('NEW YORK, NEW YEAR’S 1966', fs(3), fs(4.5), { size: 3, a });
}
function sGhost(P) {
  const a = win(P, at('ghost', 0), at('ghost', .25), at('heartbeat', 0), at('heartbeat', .25)); if (a <= 0) return;
  bg('#2a3a2a', '#101a10');
  dot(cw * .8, chh * .18, fs(3.2), AMBER, a * .9);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(0, chh * .78, cw, chh * .22); ctx.globalAlpha = 1;
  // corral fence
  ctx.globalAlpha = a; ctx.strokeStyle = '#8a6a4a'; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i < 4; i++) { ctx.moveTo(cw * (.1 + i * .2), chh * .62); ctx.lineTo(cw * (.1 + i * .2), chh * .8); }
  ctx.moveTo(cw * .08, chh * .66); ctx.lineTo(cw * .72, chh * .66); ctx.moveTo(cw * .08, chh * .74); ctx.lineTo(cw * .72, chh * .74); ctx.stroke(); ctx.globalAlpha = 1;
  horse(cw * .35, chh * .7, fs(2.4), GREY, a);
  figure(cw * .2, chh * .92, fs(2.2), '#e8b7c8', a);
  const appear = ramp(P, at('ghost', .3), at('ghost', .8));
  figure(cw * .82, chh * .88, fs(2.6), GLOW, a * appear);
  text('“HELLO THERE…”', cw * .82, chh * .34, { size: 2.8, align: 'center', fill: GLOW, a: a * appear });
  chip('THE CORRAL', fs(3), fs(4.5), { size: 3, a });
}
function sHeartbeat(P) {
  const a = ramp(P, at('heartbeat', 0), at('heartbeat', .3)); if (a <= 0) return;
  bg('#101820', DEEP);
  figure(cw * .42, chh * .8, fs(3.4), '#e8b7c8', a);
  figure(cw * .62, chh * .8, fs(3.4), GLOW, a);
  const beat = .5 + .5 * Math.sin(ramp(P, at('heartbeat', .1), at('heartbeat', .95)) * 12.6);
  heart(cw * .62, chh * .52, fs(1.6) * (1 + .25 * beat), RED, a * (.5 + .5 * beat));
  text('THIS GHOST HAD A HEARTBEAT', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
}

scrollStory(P => {
  sQuestion(P); sPostcard(P); sCarnival(P); sGasp(P); sWarning(P); sVoicemail(P);
  sWhoknows(P); sPackage(P); sToken(P); sGhost(P); sHeartbeat(P);
  paperTop(.6);
});
