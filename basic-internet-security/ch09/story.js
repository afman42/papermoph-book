/* story.js — Basic Internet Security, chapter 9 "Encrypting Passwords With A Password Manager": one scene per step, drawn from P alone. */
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
function lock(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .18);
  ctx.beginPath(); ctx.arc(x, y - s * .35, s * .5, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(x - s * .7, y - s * .35, s * 1.4, s * 1.1);
  ctx.fillStyle = DEEP; ctx.beginPath(); ctx.arc(x, y + s * .15, s * .16, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .06, y + s * .15, s * .12, s * .3); ctx.globalAlpha = 1;
}
function key(x, y, s, col, a) {
  ring(x, y, s * .55, col, Math.max(2, s * .16), a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .16); ctx.beginPath();
  ctx.moveTo(x + s * .5, y); ctx.lineTo(x + s * 1.9, y);
  ctx.moveTo(x + s * 1.5, y); ctx.lineTo(x + s * 1.5, y + s * .45);
  ctx.moveTo(x + s * 1.85, y); ctx.lineTo(x + s * 1.85, y + s * .35);
  ctx.stroke(); ctx.globalAlpha = 1;
}
function windowBox(x, y, w, h, title, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = '#39434d'; ctx.fillRect(x - w / 2, y - h / 2, w, fs(3)); ctx.globalAlpha = 1;
  text(title, x, y - h / 2 + fs(2.2), { size: 2.4, align: 'center', fill: PALE, a });
}
function field(x, y, w, label, value, a) {
  text(label, x - w / 2, y - fs(1.2), { size: 2.3, align: 'left', fill: GREY, a });
  ctx.globalAlpha = a; ctx.fillStyle = DEEP; ctx.fillRect(x - w / 2, y, w, fs(3.2)); ctx.globalAlpha = 1;
  text(value, x - w / 2 + fs(1), y + fs(2.4), { size: 2.5, align: 'left', fill: PALE, a });
}
function button(x, y, w, label, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - fs(1.8), w, fs(3.6)); ctx.globalAlpha = 1;
  text(label, x, y + fs(1.1), { size: 2.6, align: 'center', fill: DEEP, a });
}
function folder(x, y, w, label, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - w / 2, y, w, fs(6)); ctx.fillRect(x - w / 2, y - fs(1.6), w * .45, fs(1.8)); ctx.globalAlpha = 1;
  text(label, x, y + fs(4.2), { size: 2.5, align: 'center', fill: DEEP, a });
}

function sMaster(P) {
  const a = win(P, at('master', 0), at('master', .2), at('loginlock', 0), at('loginlock', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .5;
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(cx - fs(9), cy - fs(8), fs(18), fs(16));
  ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.strokeRect(cx - fs(9), cy - fs(8), fs(18), fs(16)); ctx.globalAlpha = 1;
  lock(cx, cy, fs(3.6), GLOW, a);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('master', .2 + i * .1), at('master', .35 + i * .1)); if (t <= 0) continue;
    const ang = i * 1.05, r = fs(13);
    key(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r * .8, fs(1.2), AMBER, a * t);
  }
  text('THE KEY TO ALL YOUR KEYS', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('ONE FILE · ONE MASTER PASSWORD', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE MASTER PASSWORD', fs(3), fs(4.5), { size: 3, a });
}
function sLoginlock(P) {
  const a = win(P, at('loginlock', 0), at('loginlock', .25), at('newdb', 0), at('newdb', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .38, chh * .5, cw * .42, chh * .42, 'LOGIN', a);
  figure(cw * .38, chh * .56, fs(2.4), PALE, a);
  const off = ramp(P, at('loginlock', .3), at('loginlock', .7));
  text('AUTOMATIC LOGIN', cw * .72, chh * .4, { size: 2.6, align: 'center', fill: GREY, a });
  ctx.globalAlpha = a; ctx.fillStyle = off > .5 ? '#39434d' : GREEN; ctx.fillRect(cw * .66, chh * .46, fs(9), fs(3.4));
  ctx.fillStyle = PALE; ctx.fillRect(cw * .66 + (off > .5 ? fs(.5) : fs(5)), chh * .46 + fs(.5), fs(3.4), fs(2.4)); ctx.globalAlpha = 1;
  text(off > .5 ? 'OFF' : 'ON', cw * .72, chh * .58, { size: 2.8, align: 'center', fill: off > .5 ? GREEN : RED, a });
  ring(cw * .72, chh * .74, fs(3.4), GLOW, 2, a);
  text('AUTO-LOCK', cw * .72, chh * .74 + fs(.9), { size: 2, align: 'center', fill: GLOW, a });
  text('ALWAYS REQUIRE A LOGIN', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('CONVENIENCE HAS A COST', fs(3), fs(4.5), { size: 3, a });
}
function sNewdb(P) {
  const a = win(P, at('newdb', 0), at('newdb', .25), at('setmaster', 0), at('setmaster', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .5, chh * .5, cw * .56, chh * .46, 'KEEPASSX', a);
  const menu = ['FILE', 'NEW DATABASE', 'OPEN…', 'QUIT'];
  menu.forEach((s, i) => {
    const t = ramp(P, at('newdb', .15 + i * .1), at('newdb', .3 + i * .1)); if (t <= 0) return;
    const y = chh * (.4 + i * .09);
    if (i === 1) { ctx.globalAlpha = a * t; ctx.fillStyle = '#24382c'; ctx.fillRect(cw * .3, y - fs(2), cw * .4, fs(4)); ctx.globalAlpha = 1; }
    text(s, cw * .34, y + fs(1), { size: 2.6, align: 'left', fill: i === 1 ? GREEN : GREY, a: a * t });
  });
  text('FIRST TIME: CREATE THE DATABASE', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('FILE → NEW DATABASE', fs(3), fs(4.5), { size: 3, a });
}
function sSetmaster(P) {
  const a = win(P, at('setmaster', 0), at('setmaster', .25), at('categories', 0), at('categories', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .5, chh * .5, cw * .52, chh * .46, 'SET MASTER KEY', a);
  const t1 = ramp(P, at('setmaster', .2), at('setmaster', .5));
  const t2 = ramp(P, at('setmaster', .5), at('setmaster', .8));
  field(cw * .5, chh * .42, cw * .34, 'MASTER PASSWORD', '••••••••••'.slice(0, Math.floor(t1 * 10)), a);
  field(cw * .5, chh * .58, cw * .34, 'ENTER AGAIN', '••••••••••'.slice(0, Math.floor(t2 * 10)), a);
  const ok = ramp(P, at('setmaster', .8), at('setmaster', .95));
  button(cw * .5, chh * .74, fs(8), 'OK', ok > .5 ? GREEN : GREY, a);
  text(ok > .5 ? 'THEY MATCH — DATABASE READY' : 'CHOOSE A STRONG ONE', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: ok > .5 ? GREEN : AMBER, a });
  chip('TYPE IT TWICE', fs(3), fs(4.5), { size: 3, a });
}
function sCategories(P) {
  const a = win(P, at('categories', 0), at('categories', .25), at('entry', 0), at('entry', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  folder(cw * .3, chh * .44, fs(13), 'INTERNET', GLOW, a);
  folder(cw * .7, chh * .44, fs(13), 'EMAIL', AMBER, a);
  const more = ramp(P, at('categories', .4), at('categories', .8));
  folder(cw * .5, chh * .68, fs(11), 'YOUR GROUPS', '#39434d', a * more);
  text('TWO DEFAULT CATEGORIES', cw / 2, chh * .24, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('KEEP · DELETE · ADD SUB-GROUPS', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GREY, a });
  chip('ORGANISE AS YOU LIKE', fs(3), fs(4.5), { size: 3, a });
}
function sEntry(P) {
  const a = win(P, at('entry', 0), at('entry', .25), at('strength', 0), at('strength', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  folder(cw * .26, chh * .4, fs(11), 'EMAIL', AMBER, a);
  const menu = ramp(P, at('entry', .25), at('entry', .55));
  ctx.globalAlpha = a * menu; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .26, chh * .52, cw * .24, fs(4.4)); ctx.globalAlpha = 1;
  text('ADD NEW ENTRY…', cw * .28, chh * .52 + fs(3), { size: 2.4, align: 'left', fill: GREEN, a: a * menu });
  const form = ramp(P, at('entry', .5), at('entry', .85));
  if (form > 0) {
    field(cw * .72, chh * .38, cw * .32, 'TITLE', 'My mail account', a * form);
    field(cw * .72, chh * .54, cw * .32, 'PASSWORD', '••••••••', a * form);
    text('ALL ELSE IS OPTIONAL', cw * .72, chh * .72, { size: 2.4, align: 'center', fill: GREY, a: a * form });
  }
  chip('RIGHT-CLICK → ADD NEW ENTRY', fs(3), fs(4.5), { size: 3, a });
}
function sStrength(P) {
  const a = win(P, at('strength', 0), at('strength', .25), at('reveal', 0), at('reveal', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  field(cw * .5, chh * .4, cw * .44, 'PASSWORD', '••••••••••', a);
  const m = ramp(P, at('strength', .2), at('strength', .85));
  const x0 = cw * .28, w = cw * .44, y = chh * .56;
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(x0, y, w, fs(2.6));
  ctx.fillStyle = m < .4 ? RED : (m < .75 ? AMBER : GREEN); ctx.fillRect(x0, y, w * m, fs(2.6)); ctx.globalAlpha = 1;
  text('WEAK', x0, y + fs(5), { size: 2.5, align: 'left', fill: RED, a });
  text('STRONG', x0 + w, y + fs(5), { size: 2.5, align: 'right', fill: GREEN, a });
  text(m > .75 ? 'STRONG — KEEP IT' : 'MAKE IT STRONGER', cw / 2, chh * .76, { size: 2.9, align: 'center', fill: m > .75 ? GREEN : AMBER, a });
  chip('KEEPASSX JUDGES YOUR PASSWORD', fs(3), fs(4.5), { size: 3, a });
}
function sReveal(P) {
  const a = win(P, at('reveal', 0), at('reveal', .25), at('save', 0), at('save', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .5, chh * .5, cw * .56, chh * .44, 'ENTRY — MY MAIL ACCOUNT', a);
  const open = ramp(P, at('reveal', .35), at('reveal', .8));
  field(cw * .48, chh * .48, cw * .36, 'PASSWORD', open > .5 ? 'TbRh4$mdL!' : '**********', a);
  // eye icon
  const ex = cw * .72, ey = chh * .48 + fs(1.6);
  ctx.globalAlpha = a; ctx.strokeStyle = open > .5 ? GREEN : GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.ellipse(ex, ey, fs(2.6), fs(1.6), 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(ex, ey, fs(.7), open > .5 ? GREEN : GREY, a);
  text(open > .5 ? 'STARS → PLAIN TEXT' : 'DOUBLE-CLICK THE ENTRY', cw / 2, chh * .72, { size: 2.7, align: 'center', fill: open > .5 ? GREEN : GREY, a });
  chip('THE EYE ICON REVEALS', fs(3), fs(4.5), { size: 3, a });
}
function sSave(P) {
  const a = win(P, at('save', 0), at('save', .25), at('reopen', 0), at('reopen', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .5, chh * .46, cw * .5, chh * .36, 'SAVE CHANGES?', a);
  text('FILE → QUIT ASKS FIRST', cw / 2, chh * .42, { size: 2.6, align: 'center', fill: GREY, a });
  const yes = ramp(P, at('save', .3), at('save', .6));
  button(cw * .42, chh * .54, fs(8), 'YES', yes > .5 ? GREEN : GREY, a);
  button(cw * .58, chh * .54, fs(8), 'NO', '#39434d', a);
  const loc = ramp(P, at('save', .55), at('save', .85));
  ctx.globalAlpha = a * loc; ctx.fillStyle = '#232d36'; ctx.fillRect(cw * .3, chh * .7, cw * .4, fs(4.6)); ctx.globalAlpha = 1;
  text('~/passwords.kdb', cw * .5, chh * .7 + fs(3.2), { size: 2.6, align: 'center', fill: GLOW, a: a * loc });
  text('FIRST TIME: CHOOSE WHERE IT LIVES', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: '#e8e2d0', a });
  chip('DON\'T FORGET TO SAVE', fs(3), fs(4.5), { size: 3, a });
}
function sReopen(P) {
  const a = win(P, at('reopen', 0), at('reopen', .25), at('windows', 0), at('windows', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .5, chh * .48, cw * .5, chh * .4, 'ENTER MASTER KEY', a);
  lock(cw * .5, chh * .42, fs(2.4), GLOW, a);
  const typed = ramp(P, at('reopen', .25), at('reopen', .65));
  field(cw * .5, chh * .56, cw * .32, 'MASTER KEY', '••••••••••'.slice(0, Math.floor(typed * 10)), a);
  const warn = ramp(P, at('reopen', .6), at('reopen', .9));
  text('OPEN ONLY WHEN NEEDED', cw / 2, chh * .8, { size: 2.9, align: 'center', fill: AMBER, a: a * warn });
  text('THEN CLOSE IT AGAIN', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a: a * warn });
  chip('EVERY OPENING ASKS AGAIN', fs(3), fs(4.5), { size: 3, a });
}
function sWindows(P) {
  const a = win(P, at('windows', 0), at('windows', .25), at('keychainmac', 0), at('keychainmac', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .5, chh * .48, cw * .58, chh * .46, 'KEEPASS — WINDOWS', a);
  const steps = ['FILE → NEW', 'my_password_database', 'MASTER PASSWORD → OK', 'CONFIG: LEAVE AS IS', 'INTERNET → ADD ENTRY'];
  steps.forEach((s, i) => {
    const t = ramp(P, at('windows', .12 + i * .14), at('windows', .27 + i * .14)); if (t <= 0) return;
    const y = chh * (.38 + i * .08);
    text('✓', cw * .3, y, { size: 2.8, align: 'center', fill: GREEN, a: a * t });
    text(s, cw * .35, y, { size: 2.5, align: 'left', fill: PALE, a: a * t });
  });
  text('THE SAME IDEA, ON WINDOWS', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('KEEPASS ON WINDOWS', fs(3), fs(4.5), { size: 3, a });
}
function sKeychainmac(P) {
  const a = win(P, at('keychainmac', 0), at('keychainmac', .25), at('notes', 0), at('notes', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const pops = ['MAIL ACCOUNT', 'WI-FI NETWORK', 'CHAT CLIENT'];
  pops.forEach((s, i) => {
    const t = ramp(P, at('keychainmac', .15 + i * .18), at('keychainmac', .35 + i * .18)); if (t <= 0) return;
    const x = cw * (.24 + i * .26), y = chh * .44;
    windowBox(x, y, cw * .22, chh * .2, s, a * t);
    text('STORE IN', x, y + fs(1), { size: 2.2, align: 'center', fill: GREY, a: a * t });
    text('KEYCHAIN?', x, y + fs(3.4), { size: 2.4, align: 'center', fill: AMBER, a: a * t });
  });
  ring(cw * .5, chh * .74, fs(3.6), AMBER, 2, a);
  lock(cw * .5, chh * .74, fs(1.6), AMBER, a);
  text('UNLOCKS WHEN YOU LOG IN', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  text('UTILITIES, INSIDE APPLICATIONS', cw / 2, chh * .95, { size: 2.4, align: 'center', fill: GREY, a });
  chip('KEYCHAIN ON MAC OS X', fs(3), fs(4.5), { size: 3, a });
}
function sNotes(P) {
  const a = ramp(P, at('notes', 0), at('notes', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .38, chh * .5, cw * .4, chh * .44, 'KEYCHAIN ITEM', a);
  const show = ramp(P, at('notes', .25), at('notes', .6));
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.strokeRect(cw * .24, chh * .48, fs(2.6), fs(2.6)); ctx.globalAlpha = 1;
  if (show > .5) text('✓', cw * .24 + fs(1.3), chh * .48 + fs(2.2), { size: 2.6, align: 'center', fill: GREEN, a });
  text('SHOW PASSWORD', cw * .31, chh * .48 + fs(2.2), { size: 2.4, align: 'left', fill: PALE, a });
  field(cw * .38, chh * .6, cw * .3, 'PASSWORD', show > .5 ? '••••••••' : '', a);
  text('MASTER PASSWORD REQUIRED', cw * .38, chh * .76, { size: 2.3, align: 'center', fill: AMBER, a: a * show });
  // secure note
  const note = ramp(P, at('notes', .5), at('notes', .85));
  ctx.globalAlpha = a * note; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .64, chh * .38, cw * .2, chh * .24); ctx.globalAlpha = 1;
  lock(cw * .74, chh * .47, fs(1.8), GLOW, a * note);
  text('SECURE NOTE', cw * .74, chh * .6, { size: 2.4, align: 'center', fill: GLOW, a: a * note });
  text('ONE MASTER PASSWORD, EVERYTHING INSIDE', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: GREEN, a });
  chip('THAT\'S IT', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sMaster(P); sLoginlock(P); sNewdb(P); sSetmaster(P); sCategories(P); sEntry(P); sStrength(P); sReveal(P); sSave(P); sReopen(P); sWindows(P); sKeychainmac(P); sNotes(P); paperTop(.6); });
