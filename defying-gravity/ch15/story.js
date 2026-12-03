/* story.js — Defying Gravity, Chapter 13 "He Made Things Up": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function clockFace(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function sunDisc(x, y, r, a, dim) {
  dot(x, y, r, AMBER, a * (dim ? .35 : .95));
  ring(x, y, r * 1.25, AMBER, 2, a * (dim ? .25 : .6));
}
function stars(a, seed, n) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) dot(r() * cw, r() * chh * .7, fs(.35), PALE, a * (.3 + .6 * r()));
}
function capacitor(x, y, w, h, a, glow) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d';
  ctx.fillRect(x - w / 2, y - h / 2, w * .18, h); ctx.fillRect(x + w * .32, y - h / 2, w * .18, h);
  ctx.globalAlpha = 1;
  dot(x - w * .41, y, fs(.9), RED, a); dot(x + w * .41, y, fs(.9), GLOW, a);
  if (glow > 0) {
    ctx.globalAlpha = a * glow; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
    ctx.moveTo(x - w * .3, y - h * .3); ctx.lineTo(x + w * .3, y - h * .1);
    ctx.moveTo(x - w * .3, y + h * .1); ctx.lineTo(x + w * .3, y + h * .3); ctx.stroke(); ctx.globalAlpha = 1;
  }
}
function tube(x, y, s, a, tilt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt);
  ctx.globalAlpha = a; ctx.strokeStyle = '#cfe8f2'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(0, 0, s * 1.6, s, 0, 0, 7); ctx.stroke();
  ctx.fillStyle = RED; ctx.fillRect(-s * 1.3, -s * .3, s * .5, s * .6);
  ctx.fillStyle = GLOW; ctx.fillRect(s * .9, -s * .12, s * .35, s * .24);
  ctx.globalAlpha = 1; ctx.restore();
}
function ship(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.beginPath();
  ctx.moveTo(x - s * 2, y); ctx.lineTo(x + s * 2, y); ctx.lineTo(x + s * 1.4, y + s * .7); ctx.lineTo(x - s * 1.4, y + s * .7); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .5, y - s * .8, s, s * .8); ctx.globalAlpha = 1;
}
function orbit(x, y, rx, ry, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, -.3, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
}

function sPhone(P) {
  const a = win(P, at('phone', 0), at('phone', .25), at('file', 0), at('file', .25)); if (a <= 0) return;
  bg('#141a20', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .3, chh * .3, cw * .4, chh * .36); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = '#c8ccd2'; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cw * .5, chh * .48, fs(3.4), .6, 2.5); ctx.stroke(); ctx.globalAlpha = 1;
  const ring1 = ramp(P, at('phone', .2), at('phone', .8));
  ring(cw * .5, chh * .48, fs(5 + 2 * ring1), GLOW, 2, a * (1 - ring1) * .8);
  text('DENISON UNIVERSITY ARCHIVES', cw / 2, chh * .78, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('OCTOBER 2004', cw / 2, chh * .87, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE PHONE CALL, 2004', fs(3), fs(4.5), { size: 3, a });
}
function sFile(P) {
  const a = win(P, at('file', 0), at('file', .25), at('email', 0), at('email', .25)); if (a <= 0) return;
  bg('#121a24', DEEP);
  for (let i = 0; i < 4; i++) { const t = ramp(P, at('file', .15 + i * .13), at('file', .3 + i * .13)); if (t <= 0) continue; ctx.globalAlpha = a * t; ctx.fillStyle = ['#8a6a3b', '#a07c44', '#8a6a3b', '#a07c44'][i]; ctx.fillRect(cw * (.24 + i * .02), chh * (.3 + i * .12), cw * .5, chh * .1); ctx.globalAlpha = 1; }
  text('A DETAILED HISTORY OF SCAMS?', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('TOO EXTENSIVE TO COPY', cw / 2, chh * .87, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THE EXTENSIVE FILE', fs(3), fs(4.5), { size: 3, a });
}
function sEmail(P) {
  const a = win(P, at('email', 0), at('email', .25), at('meadville', 0), at('meadville', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .2, chh * .24, cw * .6, chh * .44); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; for (let j = 0; j < 5; j++) ctx.fillRect(cw * .25, chh * (.31 + j * .06), cw * .5, chh * .022); ctx.globalAlpha = 1;
  text('NOTHING AT ALL ON BROWN', cw / 2, chh * .78, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('CREDENTIALS SUSPECT — PHYSICS DEPT.', cw / 2, chh * .87, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE 1999 EMAIL', fs(3), fs(4.5), { size: 3, a });
}
function sMeadville(P) {
  const a = win(P, at('meadville', 0), at('meadville', .25), at('hoffman', 0), at('hoffman', .25)); if (a <= 0) return;
  bg('#141820', DEEP);
  const drive = ramp(P, at('meadville', .2), at('meadville', .85));
  ctx.globalAlpha = a; ctx.fillStyle = '#0c0f14'; ctx.fillRect(cw * (.18 + .3 * drive), chh * .5, cw * .34, chh * .1); ctx.fillRect(cw * (.26 + .3 * drive), chh * .42, cw * .18, chh * .09); ctx.globalAlpha = 1;
  dot(cw * (.25 + .3 * drive), chh * .62, fs(1.4), GREY, a); dot(cw * (.45 + .3 * drive), chh * .62, fs(1.4), GREY, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(0, chh * .66, cw, chh * .34); ctx.globalAlpha = 1;
  text('A SHINY BLACK LINCOLN, 1962', cw / 2, chh * .26, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('THEN HE VANISHED', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: RED, a });
  chip('THE MEADVILLE STORY', fs(3), fs(4.5), { size: 3, a });
}
function sHoffman(P) {
  const a = win(P, at('hoffman', 0), at('hoffman', .25), at('son', 0), at('son', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .24, chh * .24, cw * .52, chh * .44); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = GREEN; ctx.fillRect(cw * .3, chh * .34, cw * .4, chh * .035); ctx.fillRect(cw * .3, chh * .43, cw * .34, chh * .035); ctx.globalAlpha = 1;
  text('DOANE ACADEMY 1922–23', cw / 2, chh * .58, { size: 2.8, align: 'center', fill: '#20262e', a });
  text('FRESHMAN CLASS 1924/25', cw / 2, chh * .66, { size: 2.8, align: 'center', fill: '#20262e', a });
  text('FLORENCE HOFFMAN, ARCHIVIST', cw / 2, chh * .8, { size: 2.6, align: 'center', fill: GREY, a });
  chip('BUT HE WAS A STUDENT', fs(3), fs(4.5), { size: 3, a });
}
function sSon(P) {
  const a = win(P, at('son', 0), at('son', .25), at('thin', 0), at('thin', .25)); if (a <= 0) return;
  bg('#141420', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .22, chh * .26, cw * .56, chh * .4); ctx.globalAlpha = 1;
  text('?', cw / 2, chh * .52, { size: 6.5, align: 'center', fill: '#39424d', a });
  text('I NEVER HEARD MY FATHER SPEAK OF IT', cw / 2, chh * .78, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('BIEFELD’S SON, 1956', cw / 2, chh * .87, { size: 2.6, align: 'center', fill: GREY, a });
  chip('NEWS TO ME', fs(3), fs(4.5), { size: 3, a });
}
function sThin(P) {
  const a = win(P, at('thin', 0), at('thin', .25), at('records', 0), at('records', .25)); if (a <= 0) return;
  bg('#101a20', DEEP);
  for (let i = 0; i < 5; i++) { const t = ramp(P, at('thin', .15 + i * .13), at('thin', .3 + i * .13)); if (t <= 0) continue; ctx.globalAlpha = a * t * (1 - i * .15); ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * (.18 + i * .13), chh * .34, cw * .09, chh * .3); ctx.globalAlpha = 1; }
  text('WHEREVER WE TURNED, THE EVIDENCE THINNED', cw / 2, chh * .76, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('THINNER AND THINNER', fs(3), fs(4.5), { size: 3, a });
}
function sRecords(P) {
  const a = win(P, at('records', 0), at('records', .25), at('affidavit', 0), at('affidavit', .25)); if (a <= 0) return;
  bg('#121a24', DEEP);
  const open2 = ramp(P, at('records', .2), at('records', .7));
  ctx.globalAlpha = a; ctx.fillStyle = '#c8b88a'; ctx.fillRect(cw * .24, chh * .34, cw * .52, chh * .34); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#a89468'; ctx.beginPath(); ctx.moveTo(cw * .24, chh * .34); ctx.lineTo(cw * .5, chh * (.34 + .16 * (1 - open2) - .1 * open2)); ctx.lineTo(cw * .76, chh * .34); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('SERVICE RECORDS, 1930 ENLISTMENT', cw / 2, chh * .78, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('MONTHS OF EFFORT, FINALLY DELIVERED', cw / 2, chh * .87, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE NAVY ENVELOPE', fs(3), fs(4.5), { size: 3, a });
}
function sAffidavit(P) {
  const a = win(P, at('affidavit', 0), at('affidavit', .25), at('stator', 0), at('stator', .25)); if (a <= 0) return;
  bg('#141a20', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .26, chh * .2, cw * .48, chh * .56); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; for (let j = 0; j < 7; j++) ctx.fillRect(cw * .31, chh * (.28 + j * .055), cw * .38, chh * .02); ctx.globalAlpha = 1;
  text('ZANESVILLE, AUGUST 1930', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('THE 1930 AFFIDAVIT', fs(3), fs(4.5), { size: 3, a });
}
function sStator(P) {
  const a = win(P, at('stator', 0), at('stator', .25), at('external', 0), at('external', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  ring(cw * .5, chh * .44, fs(6), '#c8ccd2', 3, a);
  const spin2 = ramp(P, at('stator', .15), at('stator', .9));
  for (let i = 0; i < 4; i++) { const ang = spin2 * 6.28 + i * 1.57; dot(cw * .5 + Math.cos(ang) * fs(3.6), chh * .44 + Math.sin(ang) * fs(3.6), fs(1.3), GLOW, a); }
  dot(cw * .5, chh * .44, fs(1.6), AMBER, a);
  text('A GENERATOR-AND-MOTOR SYSTEM', cw / 2, chh * .74, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('BUILT ON THE EFFECT ITSELF', cw / 2, chh * .83, { size: 2.6, align: 'center', fill: GREY, a });
  chip('STATOR AND ROTOR', fs(3), fs(4.5), { size: 3, a });
}
function sExternal(P) {
  const a = win(P, at('external', 0), at('external', .25), at('signed', 0), at('signed', .25)); if (a <= 0) return;
  bg(SKY, DEEP); stars(a, 51, 35);
  const wave2 = ramp(P, at('external', .2), at('external', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const x = cw * .08 + cw * .84 * (i / 60), y = chh * .44 + Math.sin(i * .5 + wave2 * 6) * fs(2.4) * (0.4 + wave2); i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('SYSTEMATIC VARIATIONS IN OUTPUT', cw / 2, chh * .72, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('NOT LOCALIZED WITHIN THE SYSTEM', cw / 2, chh * .81, { size: 2.6, align: 'center', fill: GREY, a });
  chip('FORCES EXTERNAL TO THE SYSTEM', fs(3), fs(4.5), { size: 3, a });
}
function sSigned(P) {
  const a = ramp(P, at('signed', 0), at('signed', .3)); if (a <= 0) return;
  bg('#141a20', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .22, chh * .26, cw * .56, chh * .42); ctx.globalAlpha = 1;
  const sign = ramp(P, at('signed', .25), at('signed', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = '#20262e'; ctx.lineWidth = 2.5; ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const x = cw * .3 + cw * .4 * (i / 40) * sign, y = chh * .58 + Math.sin(i * .9) * fs(.7); i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('THE WITNESS WAS BIEFELD HIMSELF', cw / 2, chh * .8, { size: 3, align: 'center', fill: AMBER, a });
  chip('SIGNED: PAUL ALFRED BIEFELD', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPhone(P); sFile(P); sEmail(P); sMeadville(P); sHoffman(P); sSon(P); sThin(P); sRecords(P); sAffidavit(P); sStator(P); sExternal(P); sSigned(P);
  paperTop(.6);
});
