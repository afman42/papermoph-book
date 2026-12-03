/* story.js — Defying Gravity, Chapter 33 "Dredging the Depths": one scene per step, drawn from P alone. */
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
function ship(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2.2, y); ctx.lineTo(x + s * 2.2, y); ctx.lineTo(x + s * 1.5, y + s * .7); ctx.lineTo(x - s * 1.5, y + s * .7); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .7, y - s * .8, s * 1.4, s * .8);
  ctx.fillRect(x - s * .08, y - s * 1.7, s * .16, s * .9); ctx.globalAlpha = 1;
}
function clockFace(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}

function sSounding(P) {
  const a = win(P, at('sounding', 0), at('sounding', .25), at('pay', 0), at('pay', .25)); if (a <= 0) return;
  bg('#122636', '#0a1622');
  ship(cw * .5, chh * .3, fs(3.4), '#e8e8e2', a);
  const ping = ramp(P, at('sounding', .15), at('sounding', .9));
  for (let i = 0; i < 3; i++) ring(cw * .5, chh * .38, fs(2 + i * 3) * ping, GLOW, 2, a * (1 - i * .3));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .38); ctx.lineTo(cw * .5, chh * (.38 + .44 * ping)); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .8; ctx.fillStyle = '#16303f'; ctx.fillRect(0, chh * .86, cw, chh * .14); ctx.globalAlpha = 1;
  text('3,000 FATHOMS', cw * .5, chh * .94, { size: 3, align: 'center', fill: GLOW, a });
  chip('USEFUL OBSERVATIONS BEGIN', fs(3), fs(4.5), { size: 3, a });
}
function sPay(P) {
  const a = win(P, at('pay', 0), at('pay', .25), at('rough', 0), at('rough', .25)); if (a <= 0) return;
  bg('#141c2e', DEEP);
  doc(cw * .34, chh * .28, cw * .32, chh * .36, a);
  const sign = ramp(P, at('pay', .35), at('pay', .75));
  ctx.globalAlpha = a * sign; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .42, chh * .56); ctx.quadraticCurveTo(cw * .5, chh * .5, cw * .58, chh * .57); ctx.stroke(); ctx.globalAlpha = 1;
  text('$500', cw * .5, chh * .16, { size: 4.4, align: 'center', fill: AMBER, a });
  text('FOR TEN WEEKS OF SERVICE', cw * .5, chh * .74, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('SETTLED, A FEW WEEKS BEFORE SAILING', fs(3), fs(4.5), { size: 3, a });
}
function sRough(P) {
  const a = win(P, at('rough', 0), at('rough', .25), at('lostnets', 0), at('lostnets', .25)); if (a <= 0) return;
  bg('#162636', '#0d1a26');
  const wave = ramp(P, at('rough', .1), at('rough', .95));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const t = i / 24, x = cw * t, y = chh * .6 + Math.sin(t * 12 + wave * 6.28) * chh * .05;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  ship(cw * .5, chh * (.52 + .03 * Math.sin(wave * 6.28)), fs(3.4), '#e8e8e2', a);
  // gyro wheel
  ring(cw * .82, chh * .3, fs(3), AMBER, 3, a);
  const spin = wave * 6.28;
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.5; ctx.beginPath();
  for (let i = 0; i < 3; i++) {
    const ang = spin + i * 2.09;
    ctx.moveTo(cw * .82, chh * .3); ctx.lineTo(cw * .82 + Math.cos(ang) * fs(2.6), chh * .3 + Math.sin(ang) * fs(2.6));
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('A 20-TON GYRO, 1,300 RPM', cw * .5, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ROUGH SEAS, HELD UNDER 2°', fs(3), fs(4.5), { size: 3, a });
}
function sLostnets(P) {
  const a = win(P, at('lostnets', 0), at('lostnets', .25), at('marathon', 0), at('marathon', .25)); if (a <= 0) return;
  bg('#122636', '#0a1622');
  ship(cw * .5, chh * .28, fs(3), '#e8e8e2', a);
  const drop = ramp(P, at('lostnets', .2), at('lostnets', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .32); ctx.lineTo(cw * .5, chh * (.32 + .4 * drop)); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * (1 - drop * .5); ctx.fillStyle = AMBER;
  ctx.beginPath(); ctx.moveTo(cw * .44, chh * (.32 + .4 * drop)); ctx.lineTo(cw * .56, chh * (.32 + .4 * drop)); ctx.lineTo(cw * .5, chh * (.4 + .4 * drop)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('“LOST ALL THE NETS”', cw * .5, chh * .14, { size: 3, align: 'center', fill: RED, a });
  text('“BUT GOT FINE SPECIMENS”', cw * .5, chh * .86, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('JANUARY 31 · THE DIARY', fs(3), fs(4.5), { size: 3, a });
}
function sMarathon(P) {
  const a = win(P, at('marathon', 0), at('marathon', .25), at('dining', 0), at('dining', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  clockFace(cw * .5, chh * .36, fs(5), ramp(P, at('marathon', .15), at('marathon', .9)) * 2, GLOW, a);
  figure(cw * .3, chh * .86, fs(2.8), '#e8e2d0', a);
  figure(cw * .7, chh * .86, fs(2.8), GREY, a);
  // cigar smoke
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('marathon', .3 + i * .15), at('marathon', .5 + i * .15)); if (t <= 0) continue;
    dot(cw * .72 + fs(i * .8), chh * .62 - fs(i * 1.2), fs(.6), PALE, a * t * .7);
  }
  text('TWENTY-FOUR HOURS STRAIGHT', cw * .5, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('DISTINCTLY NOT CHEERFUL', cw * .7, chh * .72, { size: 2.5, align: 'center', fill: GREY, a });
  chip('THE SOUNDING MARATHON', fs(3), fs(4.5), { size: 3, a });
}
function sDining(P) {
  const a = win(P, at('dining', 0), at('dining', .25), at('photo', 0), at('photo', .25)); if (a <= 0) return;
  bg('#181c26', DEEP);
  const tables = ['OWNER', 'CAPTAIN', 'OFFICERS', 'CREW', 'VALETS'];
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('dining', .15 + i * .13), at('dining', .3 + i * .13)); if (t <= 0) continue;
    const y = chh * (.26 + i * .13);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .24, y, cw * .52, chh * .05); ctx.globalAlpha = 1;
    text(tables[i], cw * .5, y + chh * .038, { size: 2.4, align: 'center', fill: '#e8e2d0', a: a * t });
  }
  text('WHO DINES FIRST CLASS?', cw * .5, chh * .14, { size: 3.2, align: 'center', fill: AMBER, a });
  chip('A LETTER TO THE SMITHSONIAN', fs(3), fs(4.5), { size: 3, a });
}
function sPhoto(P) {
  const a = win(P, at('photo', 0), at('photo', .25), at('crisis', 0), at('crisis', .25)); if (a <= 0) return;
  bg('#141a2c', DEEP);
  // photo frame
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 4;
  ctx.strokeRect(cw * .16, chh * .22, cw * .68, chh * .5); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .24, chh * .52, cw * .52, chh * .05); ctx.globalAlpha = 1;
  figure(cw * .32, chh * .5, fs(2.2), GREY, a); figure(cw * .5, chh * .5, fs(2.2), GREY, a); figure(cw * .68, chh * .5, fs(2.2), GREY, a);
  const focus = ramp(P, at('photo', .35), at('photo', .75));
  figure(cw * .5, chh * .66, fs(2.6), AMBER, a * focus);
  text('CLOSEST TO THE CAMERA', cw * .5, chh * .82, { size: 2.8, align: 'center', fill: AMBER, a: a * focus });
  chip('THE ONE DINNER PHOTOGRAPH', fs(3), fs(4.5), { size: 3, a });
}
function sCrisis(P) {
  const a = win(P, at('crisis', 0), at('crisis', .25), at('bankholiday', 0), at('bankholiday', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  // falling chart
  const fall = ramp(P, at('crisis', .15), at('crisis', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .14, chh * .3);
  ctx.lineTo(cw * (.14 + .3 * fall), chh * (.3 + .2 * fall));
  ctx.lineTo(cw * (.14 + .5 * fall), chh * (.3 + .28 * fall));
  ctx.lineTo(cw * (.14 + .7 * fall), chh * (.3 + .42 * fall));
  ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .88, fs(3), '#e8e2d0', a);
  text('“I MAY BE UNABLE', cw * .5, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('TO FINANCE THE CAROLINE”', cw * .5, chh * .24, { size: 3, align: 'center', fill: RED, a });
  chip('JOHNSON AGAINST THE NEW DEAL', fs(3), fs(4.5), { size: 3, a });
}
function sBankholiday(P) {
  const a = win(P, at('bankholiday', 0), at('bankholiday', .25), at('florence', 0), at('florence', .25)); if (a <= 0) return;
  bg('#181c26', DEEP);
  // bank facade
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d';
  ctx.fillRect(cw * .24, chh * .34, cw * .52, chh * .06);
  for (let i = 0; i < 4; i++) ctx.fillRect(cw * (.28 + i * .12), chh * .4, cw * .05, chh * .26);
  ctx.fillRect(cw * .24, chh * .66, cw * .52, chh * .05); ctx.globalAlpha = 1;
  const shut = ramp(P, at('bankholiday', .3), at('bankholiday', .7));
  ctx.globalAlpha = a * shut; ctx.fillStyle = RED; ctx.fillRect(cw * .4, chh * .48, cw * .2, chh * .08); ctx.globalAlpha = 1;
  text('CLOSED', cw * .5, chh * .545, { size: 2.6, align: 'center', fill: '#fff', a: a * shut });
  text('MARCH 1933 · THE BANK HOLIDAY', cw * .5, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('MARCH 9: THE EXPEDITION ENDS', cw * .5, chh * .84, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('THE NEWS ARRIVES BY RADIO', fs(3), fs(4.5), { size: 3, a });
}
function sFlorence(P) {
  const a = win(P, at('florence', 0), at('florence', .25), at('mona', 0), at('mona', .25)); if (a <= 0) return;
  bg('#122636', '#0a1622');
  ship(cw * .5, chh * .72, fs(3.4), '#e8e8e2', a);
  const rise = ramp(P, at('florence', .2), at('florence', .85));
  dot(cw * (.4 + .2 * rise), chh * (.6 - .38 * rise), fs(2.2), PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 1.5; ctx.beginPath();
  ctx.moveTo(cw * (.4 + .2 * rise), chh * (.6 - .38 * rise) + fs(2)); ctx.lineTo(cw * .46, chh * .66); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .42, chh * .7, fs(2.2), '#e8e2d0', a); figure(cw * .54, chh * .7, fs(2.2), AMBER, a);
  text('“TALK TO THIS YOUNG MAN”', cw * .5, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('FLORENCE AT THE BALLOONS', fs(3), fs(4.5), { size: 3, a });
}
function sMona(P) {
  const a = win(P, at('mona', 0), at('mona', .25), at('report', 0), at('report', .25)); if (a <= 0) return;
  bg('#16283a', '#0d1a26');
  ctx.globalAlpha = a * .8; ctx.fillStyle = '#1c3a4a'; ctx.fillRect(0, chh * .68, cw, chh * .32); ctx.globalAlpha = 1;
  // white sand
  ctx.globalAlpha = a; ctx.fillStyle = '#d8d8c8'; ctx.beginPath();
  ctx.moveTo(0, chh * .68); ctx.lineTo(cw * .3, chh * .6); ctx.lineTo(cw * .62, chh * .68); ctx.lineTo(cw, chh * .62); ctx.lineTo(cw, chh * .7); ctx.lineTo(0, chh * .7); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  const play = ramp(P, at('mona', .25), at('mona', .8));
  figure(cw * (.36 + .08 * play), chh * .78, fs(2.4), '#e8e2d0', a);
  figure(cw * (.52 - .04 * play), chh * .78, fs(2.4), AMBER, a);
  figure(cw * .66, chh * .78, fs(2.4), GLOW, a);
  text('“PLAYING PIRATE”', cw * .5, chh * .18, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  text('MONA ISLAND · FEBRUARY 11', cw * .5, chh * .28, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('NOT MUCH SCIENCE THAT DAY', fs(3), fs(4.5), { size: 3, a });
}
function sReport(P) {
  const a = win(P, at('report', 0), at('report', .25), at('group', 0), at('group', .25)); if (a <= 0) return;
  bg('#141a2c', DEEP);
  figure(cw * .32, chh * .84, fs(3), AMBER, a); figure(cw * .68, chh * .84, fs(3), '#e8e2d0', a);
  const words = ['A TRUE GENTLEMAN', 'HONOR AND COURAGE', 'A MAN OF HIS WORD'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('report', .2 + i * .16), at('report', .36 + i * .16)); if (t <= 0) continue;
    text(words[i], cw * .5, chh * (.26 + i * .12), { size: 3, align: 'center', fill: i === 1 ? AMBER : '#e8e2d0', a: a * t });
  }
  text('FLORENCE’S VERDICT', cw * .5, chh * .14, { size: 2.8, align: 'center', fill: GREY, a });
  chip('REPORTED TO HER FATHER', fs(3), fs(4.5), { size: 3, a });
}
function sGroup(P) {
  const a = ramp(P, at('group', 0), at('group', .3)); if (a <= 0) return;
  bg('#12202c', DEEP);
  // network nodes
  const nodes = [[.2, .34], [.42, .22], [.64, .3], [.82, .44], [.5, .52], [.3, .62]];
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 1.6; ctx.beginPath();
  for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
    ctx.moveTo(cw * nodes[i][0], chh * nodes[i][1]); ctx.lineTo(cw * nodes[j][0], chh * nodes[j][1]);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < nodes.length; i++) dot(cw * nodes[i][0], chh * nodes[i][1], fs(1.3), i === 4 ? AMBER : GLOW, a);
  ship(cw * .5, chh * .8, fs(2.6), '#e8e8e2', a);
  text('THE CAROLINE GROUP', cw * .5, chh * .12, { size: 3.6, align: 'center', fill: AMBER, a });
  text('MARCH 14, 1933', cw * .5, chh * .94, { size: 2.7, align: 'center', fill: GREY, a });
}

scrollStory(P => {
  sSounding(P); sPay(P); sRough(P); sLostnets(P); sMarathon(P); sDining(P); sPhoto(P);
  sCrisis(P); sBankholiday(P); sFlorence(P); sMona(P); sReport(P); sGroup(P);
  paperTop(.6);
});
