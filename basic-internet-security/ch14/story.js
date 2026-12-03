/* story.js — Basic Internet Security, chapter 14 "Protecting Your Internet Passwords": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#0e1620', DEEP = '#0a1016', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function winBox(x, y, w, h, title, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = '#39434d'; ctx.fillRect(x - w / 2, y - h / 2, w, fs(2.2)); ctx.globalAlpha = 1;
  dot(x - w / 2 + fs(1.6), y - h / 2 + fs(1.1), fs(.55), RED, a);
  dot(x - w / 2 + fs(3.4), y - h / 2 + fs(1.1), fs(.55), AMBER, a);
  dot(x - w / 2 + fs(5.2), y - h / 2 + fs(1.1), fs(.55), GREEN, a);
  if (title) text(title, x + fs(2), y - h / 2 + fs(1.55), { size: 2.4, align: 'center', fill: PALE, a });
}
function lock(x, y, s, col, a, open) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .18);
  ctx.beginPath();
  if (open) ctx.arc(x + s * .5, y - s * .35, s * .5, Math.PI * .9, Math.PI * 1.9);
  else ctx.arc(x, y - s * .35, s * .5, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(x - s * .7, y - s * .35, s * 1.4, s * 1.1);
  ctx.fillStyle = DEEP; ctx.beginPath(); ctx.arc(x, y + s * .15, s * .16, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .06, y + s * .15, s * .12, s * .3); ctx.globalAlpha = 1;
}
function keyShape(x, y, s, col, a) {
  ring(x, y, s * .55, col, 2.5, a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(x + s * .5, y); ctx.lineTo(x + s * 1.7, y);
  ctx.moveTo(x + s * 1.35, y); ctx.lineTo(x + s * 1.35, y + s * .45);
  ctx.moveTo(x + s * 1.7, y); ctx.lineTo(x + s * 1.7, y + s * .55);
  ctx.stroke(); ctx.globalAlpha = 1;
}
function stars(x, y, n, col, a) {
  for (let i = 0; i < n; i++) text('*', x + i * fs(1.1), y, { size: 3.4, align: 'center', fill: col, a });
}
function check(x, y, on, label, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2;
  ctx.strokeRect(x - fs(1.1), y - fs(1.1), fs(2.2), fs(2.2));
  if (on) { ctx.strokeStyle = GREEN; ctx.beginPath(); ctx.moveTo(x - fs(.8), y); ctx.lineTo(x - fs(.2), y + fs(.7)); ctx.lineTo(x + fs(.9), y - fs(.8)); ctx.stroke(); }
  ctx.globalAlpha = 1;
  text(label, x + fs(2), y + fs(.6), { size: 2.5, align: 'left', fill: PALE, a });
}

function sRemember(P) {
  const a = win(P, at('remember', 0), at('remember', .2), at('threat', 0), at('threat', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .48, cw * .6, chh * .46, 'LOGIN', a);
  text('USERNAME', cw * .36, chh * .4, { size: 2.4, align: 'left', fill: GREY, a });
  ctx.globalAlpha = a; ctx.fillStyle = '#39434d'; ctx.fillRect(cw * .36, chh * .43, cw * .28, fs(2)); ctx.globalAlpha = 1;
  text('PASSWORD', cw * .36, chh * .52, { size: 2.4, align: 'left', fill: GREY, a });
  ctx.globalAlpha = a; ctx.fillStyle = '#39434d'; ctx.fillRect(cw * .36, chh * .55, cw * .28, fs(2)); ctx.globalAlpha = 1;
  stars(cw * .38, chh * .55 + fs(1.7), 8, PALE, a);
  const t = ramp(P, at('remember', .3), at('remember', .7));
  text('REMEMBER THIS PASSWORD?', cw * .5, chh * .66, { size: 2.6, align: 'center', fill: GLOW, a: a * t });
  text('SO MANY SITES, SO MANY PASSWORDS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('FIREFOX CAN REMEMBER', fs(3), fs(4.5), { size: 3, a });
}
function sThreat(P) {
  const a = win(P, at('threat', 0), at('threat', .25), at('master', 0), at('master', .25)); if (a <= 0) return;
  bg('#180e10', DEEP);
  const t = ramp(P, at('threat', .2), at('threat', .8));
  lock(cw * .5, chh * .44, fs(4.5), RED, a, true);
  for (let i = 0; i < 5; i++) {
    const u = ramp(P, at('threat', .25 + i * .1), at('threat', .45 + i * .1)); if (u <= 0) continue;
    const ang = i * 1.26;
    dot(cw * .5 + Math.cos(ang) * fs(7.5) * t, chh * .44 + Math.sin(ang) * fs(5.5) * t, fs(.8), AMBER, a * u);
  }
  figure(cw * .82, chh * .78, fs(2.6), RED, a * t);
  text('WHOEVER REACHES THE BROWSER…', cw / 2, chh * .7, { size: 2.6, align: 'center', fill: RED, a: a * t });
  text('NO MASTER PASSWORD = A REAL THREAT', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('CONVENIENCE WITHOUT A LOCK', fs(3), fs(4.5), { size: 3, a });
}
function sMaster(P) {
  const a = win(P, at('master', 0), at('master', .25), at('enable', 0), at('enable', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  lock(cw * .5, chh * .44, fs(4.5), GREEN, a, false);
  const t = ramp(P, at('master', .2), at('master', .8));
  keyShape(cw * (.2 + .18 * t), chh * .44 + fs(1.2), fs(2.2), AMBER, a);
  text('ONE KEY FOR THE WHOLE KEYRING', cw / 2, chh * .68, { size: 2.8, align: 'center', fill: GREEN, a });
  text('THE MASTER PASSWORD', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('REMEMBER ONE, PROTECT ALL', fs(3), fs(4.5), { size: 3, a });
}
function sEnable(P) {
  const a = win(P, at('enable', 0), at('enable', .25), at('unlock', 0), at('unlock', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .5, cw * .6, chh * .46, 'PREFERENCES', a);
  lock(cw * .3, chh * .38, fs(1.8), GLOW, a, false);
  text('SECURITY', cw * .34, chh * .38 + fs(.6), { size: 2.6, align: 'left', fill: GLOW, a });
  const on = ramp(P, at('enable', .35), at('enable', .6));
  check(cw * .3, chh * .52, on > .5, 'USE A MASTER PASSWORD', a);
  text(on > .5 ? 'KEYRING LOCKED' : 'ONE CHECKBOX', cw * .5, chh * .64, { size: 2.6, align: 'center', fill: on > .5 ? GREEN : GREY, a });
  text('PREFERENCES > SECURITY', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('TURN IT ON', fs(3), fs(4.5), { size: 3, a });
}
function sUnlock(P) {
  const a = win(P, at('unlock', 0), at('unlock', .25), at('saved', 0), at('saved', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .44, cw * .54, chh * .38, 'MASTER PASSWORD', a);
  ctx.globalAlpha = a; ctx.fillStyle = '#39434d'; ctx.fillRect(cw * .33, chh * .44, cw * .34, fs(2.2)); ctx.globalAlpha = 1;
  const t = ramp(P, at('unlock', .2), at('unlock', .7));
  stars(cw * .35, chh * .44 + fs(1.9), Math.floor(9 * t) + 1, PALE, a);
  lock(cw * .5, chh * .72, fs(2.6), t > .8 ? GREEN : AMBER, a, t > .8);
  text(t > .8 ? 'KEYRING UNLOCKED' : 'ASKED ONCE, AFTER LAUNCH', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: t > .8 ? GREEN : AMBER, a });
  text('ONCE PER SESSION', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE PRICE OF CONVENIENCE', fs(3), fs(4.5), { size: 3, a });
}
function sSaved(P) {
  const a = win(P, at('saved', 0), at('saved', .25), at('autofill', 0), at('autofill', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .5, cw * .62, chh * .5, 'SAVED PASSWORDS', a);
  const sites = ['MAIL.EXAMPLE', 'BANK.EXAMPLE', 'NEWS.EXAMPLE', 'FORUM.EXAMPLE'];
  sites.forEach((s, i) => {
    const t = ramp(P, at('saved', .15 + i * .14), at('saved', .35 + i * .14)); if (t <= 0) return;
    const y = chh * (.38 + i * .085);
    text(s, cw * .28, y, { size: 2.5, align: 'left', fill: PALE, a: a * t });
    stars(cw * .58, y, 6, GREY, a * t);
  });
  text('EVERY PASSWORD, ONE DIALOG AWAY', cw / 2, chh * .82, { size: 2.6, align: 'center', fill: AMBER, a });
  text('INSPECT ALL SAVED PASSWORDS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('USEFUL — FOR YOU, AND FOR THEM', fs(3), fs(4.5), { size: 3, a });
}
function sAutofill(P) {
  const a = win(P, at('autofill', 0), at('autofill', .25), at('timeout', 0), at('timeout', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .48, cw * .6, chh * .46, 'KNOWN SITE — LOGIN', a);
  ctx.globalAlpha = a; ctx.fillStyle = '#39434d'; ctx.fillRect(cw * .36, chh * .43, cw * .28, fs(2));
  ctx.fillRect(cw * .36, chh * .55, cw * .28, fs(2)); ctx.globalAlpha = 1;
  text('USERNAME', cw * .36, chh * .4, { size: 2.4, align: 'left', fill: GREY, a });
  text('PASSWORD', cw * .36, chh * .52, { size: 2.4, align: 'left', fill: GREY, a });
  const t = ramp(P, at('autofill', .25), at('autofill', .75));
  stars(cw * .38, chh * .55 + fs(1.7), Math.floor(8 * t), GREEN, a);
  keyShape(cw * .76, chh * .56, fs(1.6), GREEN, a * t);
  text('ENTERED AUTOMATICALLY', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE CONVENIENCE, KEPT', fs(3), fs(4.5), { size: 3, a });
}
function sTimeout(P) {
  const a = ramp(P, at('timeout', 0), at('timeout', .3)); if (a <= 0) return;
  bg('#181206', DEEP);
  // laptop with open lid, clock running
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(cw * .3, chh * .34, cw * .26, chh * .26);
  ctx.fillStyle = GLOW; ctx.fillRect(cw * .32, chh * .36, cw * .22, chh * .22);
  ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .28, chh * .6, cw * .3, fs(1.2)); ctx.globalAlpha = 1;
  lock(cw * .43, chh * .47, fs(1.8), RED, a, true);
  const t = ramp(P, at('timeout', .2), at('timeout', .85));
  ring(cw * .72, chh * .44, fs(4.4), AMBER, 2.5, a);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .72, chh * .44);
  ctx.lineTo(cw * .72 + Math.cos(-Math.PI / 2 + t * 12.56) * fs(3.4), chh * .44 + Math.sin(-Math.PI / 2 + t * 12.56) * fs(3.4));
  ctx.stroke(); ctx.globalAlpha = 1;
  text('STILL UNLOCKED', cw * .43, chh * .72, { size: 2.6, align: 'center', fill: RED, a });
  text('NO AUTO-LOCK YET', cw * .72, chh * .62, { size: 2.6, align: 'center', fill: AMBER, a });
  text('IDLE OR LID CLOSED — IT STAYS OPEN', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('FIX: MASTER PASSWORD TIMEOUT PLUGIN', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: GREEN, a });
  chip('THE GAP IN THE KEYRING', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sRemember(P); sThreat(P); sMaster(P); sEnable(P); sUnlock(P); sSaved(P); sAutofill(P); sTimeout(P); paperTop(.6); });
