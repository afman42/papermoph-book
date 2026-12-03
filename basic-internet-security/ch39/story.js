/* story.js — Basic Internet Security, chapter 39 "Introduction To Mobile Phone Security": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#0e1620', DEEP = '#0a1016', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2', TEAL = '#2fbfa8';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function phone(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5;
  ctx.strokeRect(x - s * .55, y - s, s * 1.1, s * 2);
  ctx.fillStyle = col; ctx.fillRect(x - s * .55, y - s, s * 1.1, s * .28);
  ctx.beginPath(); ctx.arc(x, y + s * .78, s * .12, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function lock(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(x, y - s * .4, s * .45, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(x - s * .6, y - s * .4, s * 1.2, s * 1.1);
  ctx.fillStyle = DEEP; ctx.beginPath(); ctx.arc(x, y + s * .1, s * .16, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function tunnel(x1, y1, x2, y2, a, col, t) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.setLineDash([6, 5]);
  ctx.lineDashOffset = -t * 30; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.setLineDash([]); ctx.globalAlpha = 1;
}
function bubble(x, y, w2, h2, a, col) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x, y, w2, h2);
  ctx.beginPath(); ctx.moveTo(x + w2 * .2, y + h2); ctx.lineTo(x + w2 * .35, y + h2); ctx.lineTo(x + w2 * .22, y + h2 * 1.35); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function wave(x, y, r, a, col) {
  ring(x, y, r * .4, col, 2, a * .9); ring(x, y, r * .7, col, 2, a * .6); ring(x, y, r, col, 2, a * .35);
}
function laptop(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5;
  ctx.strokeRect(x - s, y - s * .7, s * 2, s * 1.3);
  ctx.fillStyle = col; ctx.fillRect(x - s * 1.15, y + s * .6, s * 2.3, s * .18); ctx.globalAlpha = 1;
}

function sEverywhere(P) {
  const a = win(P, at('everywhere', 0), at('everywhere', .25), at('lost', 0), at('lost', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('everywhere', .1 + i * .12), at('everywhere', .3 + i * .12)); if (t <= 0) continue;
    const x = cw * (.16 + i * .17), y = chh * .68;
    figure(x, y, fs(2.2), PALE, a * t);
    phone(x + fs(1.6), y - fs(3), fs(1.1), a * t, GLOW);
  }
  text('EVERY POCKET, A PHONE', cw / 2, chh * .3, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('CALLS · TEXTS · ADDRESS BOOK', cw / 2, chh * .4, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE MOBILE WORLD', fs(3), fs(4.5), { size: 3, a });
}
function sLost(P) {
  const a = win(P, at('lost', 0), at('lost', .25), at('physical', 0), at('physical', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  const fall = ramp(P, at('lost', .2), at('lost', .8));
  phone(cw * .5, chh * (.4 + .3 * fall), fs(3.4), a, RED);
  text('?', cw * .5, chh * .3, { size: 5, align: 'center', fill: AMBER, a: a * fall });
  ctx.globalAlpha = a * .5; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.setLineDash([4, 5]);
  ctx.beginPath(); ctx.moveTo(cw * .5, chh * .36); ctx.lineTo(cw * .5, chh * (.36 + .3 * fall)); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('LOST, EASILY', cw / 2, chh * .86, { size: 3.2, align: 'center', fill: RED, a });
  chip('PRIVATE DATA, SMALL DEVICE', fs(3), fs(4.5), { size: 3, a });
}
function sPhysical(P) {
  const a = win(P, at('physical', 0), at('physical', .25), at('password', 0), at('password', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  phone(cw * .3, chh * .55, fs(3.6), a, AMBER);
  const t = ramp(P, at('physical', .25), at('physical', .8));
  const pts = [[.62, .36], [.78, .3], [.86, .5], [.7, .58], [.8, .68]];
  for (let i = 0; i < pts.length; i++) {
    dot(cw * pts[i][0], chh * pts[i][1], fs(1.1), RED, a * t);
    tunnel(cw * .38, chh * .5, cw * pts[i][0], chh * pts[i][1], a * t * .6, RED, 0);
  }
  text('YOUR NETWORK, EXPOSED', cw / 2, chh * .86, { size: 3, align: 'center', fill: RED, a });
  chip('CONFISCATED OR STOLEN', fs(3), fs(4.5), { size: 3, a });
}
function sPassword(P) {
  const a = win(P, at('password', 0), at('password', .25), at('voice', 0), at('voice', .25)); if (a <= 0) return;
  bg('#0d1a14', DEEP);
  phone(cw * .5, chh * .55, fs(4.4), a, PALE);
  lock(cw * .5, chh * .55, fs(2.2), a, GREEN);
  text('PASSWORD ON THE PHONE', cw / 2, chh * .86, { size: 3, align: 'center', fill: GREEN, a });
  text('NOT ONLY THE SIM', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE MINIMUM MEASURE', fs(3), fs(4.5), { size: 3, a });
}
function sVoice(P) {
  const a = win(P, at('voice', 0), at('voice', .25), at('sms', 0), at('sms', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  phone(cw * .26, chh * .55, fs(3), a, PALE);
  phone(cw * .74, chh * .55, fs(3), a, PALE);
  const t = ramp(P, at('voice', .2), at('voice', .8));
  wave(cw * .5, chh * .5, fs(4 + 2 * t), a, RED);
  lock(cw * .5, chh * .72, fs(1.8), a, RED);
  text('✗', cw * .5, chh * .76, { size: 3.4, align: 'center', fill: RED, a: a * t });
  text('GSM ENCRYPTION: HACKED', cw / 2, chh * .28, { size: 3, align: 'center', fill: RED, a });
  chip('VOICE IS NOT SAFE', fs(3), fs(4.5), { size: 3, a });
}
function sSms(P) {
  const a = win(P, at('sms', 0), at('sms', .25), at('smart', 0), at('smart', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  const t = ramp(P, at('sms', .2), at('sms', .8));
  bubble(cw * (.14 + .4 * t), chh * .42, cw * .24, chh * .14, a, '#22303c');
  text('HELLO…', cw * (.26 + .4 * t), chh * .51, { size: 2.6, align: 'center', fill: PALE, a });
  phone(cw * .82, chh * .55, fs(3), a, AMBER);
  dot(cw * .2, chh * .42, fs(1.2), RED, a);
  text('PLAIN TEXT, READABLE', cw / 2, chh * .74, { size: 3, align: 'center', fill: AMBER, a });
  chip('SMS: OPEN BY DESIGN', fs(3), fs(4.5), { size: 3, a });
}
function sSmart(P) {
  const a = win(P, at('smart', 0), at('smart', .25), at('apps', 0), at('apps', .25)); if (a <= 0) return;
  bg('#0e1620', DEEP);
  phone(cw * .5, chh * .55, fs(4.6), a, GLOW);
  const t = ramp(P, at('smart', .25), at('smart', .75));
  text('AGENDA', cw * .5, chh * .46, { size: 2.4, align: 'center', fill: PALE, a: a * t });
  text('NOTES', cw * .5, chh * .56, { size: 2.4, align: 'center', fill: PALE, a: a * t });
  text('MAIL', cw * .5, chh * .66, { size: 2.4, align: 'center', fill: PALE, a: a * t });
  text('MORE DATA · FEWER DEFENCES', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('SMART, BUT EXPOSED', fs(3), fs(4.5), { size: 3, a });
}
function sApps(P) {
  const a = win(P, at('apps', 0), at('apps', .25), at('wireless', 0), at('wireless', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const bad = (r === 1 && c === 2);
    ctx.globalAlpha = a; ctx.fillStyle = bad ? RED : '#22303c';
    ctx.fillRect(cw * (.14 + c * .13), chh * (.3 + r * .16), cw * .09, chh * .11); ctx.globalAlpha = 1;
  }
  const t = ramp(P, at('apps', .3), at('apps', .85));
  tunnel(cw * .45, chh * .5, cw * .84, chh * .5, a * t, RED, t);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .8, chh * .42, cw * .14, chh * .16); ctx.globalAlpha = 1;
  text('DATA → COMPANIES', cw / 2, chh * .86, { size: 3, align: 'center', fill: RED, a });
  chip('CHECK EVERY APP', fs(3), fs(4.5), { size: 3, a });
}
function sWireless(P) {
  const a = win(P, at('wireless', 0), at('wireless', .25), at('sim', 0), at('sim', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  phone(cw * .3, chh * .55, fs(3.2), a, PALE);
  wave(cw * .3, chh * .4, fs(4), a, AMBER);
  const t = ramp(P, at('wireless', .3), at('wireless', .8));
  tunnel(cw * .4, chh * .62, cw * .78, chh * .62, a * t, GREEN, t);
  ring(cw * .84, chh * .62, fs(2.8), GLOW, 2.5, a);
  text('WIRELESS = EXPOSED', cw / 2, chh * .28, { size: 3, align: 'center', fill: AMBER, a });
  text('A VPN CAN HELP', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREEN, a: a * t });
  chip('SAME WIRELESS PROBLEMS', fs(3), fs(4.5), { size: 3, a });
}
function sSim(P) {
  const a = win(P, at('sim', 0), at('sim', .25), at('guardian', 0), at('guardian', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  phone(cw * .5, chh * .55, fs(4.4), a, PALE);
  text('IMEI', cw * .5, chh * .52, { size: 3, align: 'center', fill: RED, a });
  const t = ramp(P, at('sim', .2), at('sim', .8));
  for (let i = 0; i < 3; i++) {
    const x = cw * (.18 + i * .3) + fs(3) * Math.sin(t * 3.14 + i);
    ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(x, chh * .78, cw * .1, chh * .07); ctx.globalAlpha = 1;
    text('SIM', x + cw * .05, chh * .83, { size: 2.2, align: 'center', fill: GREY, a });
  }
  text('THE PHONE STAYS IDENTIFIED', cw / 2, chh * .26, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('SWAPPING SIMS IS NOT ENOUGH', fs(3), fs(4.5), { size: 3, a });
}
function sGuardian(P) {
  const a = ramp(P, at('guardian', 0), at('guardian', .3)); if (a <= 0) return;
  bg('#0d1a14', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b';
  ctx.beginPath(); ctx.moveTo(cw * .5, chh * .38); ctx.lineTo(cw * .24, chh * .32); ctx.lineTo(cw * .24, chh * .7); ctx.lineTo(cw * .5, chh * .76); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(cw * .5, chh * .38); ctx.lineTo(cw * .76, chh * .32); ctx.lineTo(cw * .76, chh * .7); ctx.lineTo(cw * .5, chh * .76); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  lock(cw * .5, chh * .52, fs(2), a, GREEN);
  text('GUARDIAN PROJECT', cw / 2, chh * .86, { size: 3, align: 'center', fill: GREEN, a });
  text('guardianproject.info', cw / 2, chh * .93, { size: 2.4, align: 'center', fill: GREY, a });
  chip('METHODS AHEAD — STAY CURRENT', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sEverywhere(P); sLost(P); sPhysical(P); sPassword(P); sVoice(P); sSms(P); sSmart(P); sApps(P); sWireless(P); sSim(P); sGuardian(P);
  paperTop(.6);
});
