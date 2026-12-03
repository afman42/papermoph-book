/* story.js — Basic Internet Security, chapter 4 "Secure Your Computer": one scene per step, drawn from P alone. */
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
function node(x, y, r, col, a) { dot(x, y, r, col, a); ring(x, y, r * 1.7, col, 1.5, a * .5); }
function link(x1, y1, x2, y2, col, a, dash) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1.6;
  if (dash) ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
}
function lock(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .18);
  ctx.beginPath(); ctx.arc(x, y - s * .35, s * .5, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(x - s * .7, y - s * .35, s * 1.4, s * 1.1);
  ctx.fillStyle = DEEP; ctx.beginPath(); ctx.arc(x, y + s * .15, s * .16, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .06, y + s * .15, s * .12, s * .3); ctx.globalAlpha = 1;
}
function envelope(x, y, w, col, a) {
  const h = w * .62;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x, y + h * .1); ctx.lineTo(x + w / 2, y - h / 2); ctx.stroke();
  ctx.globalAlpha = 1;
}
function shield(x, y, r, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.lineTo(x + r * .8, y - r * .5); ctx.lineTo(x + r * .8, y + r * .3);
  ctx.quadraticCurveTo(x + r * .8, y + r * .9, x, y + r); ctx.quadraticCurveTo(x - r * .8, y + r * .9, x - r * .8, y + r * .3);
  ctx.lineTo(x - r * .8, y - r * .5); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
}
function laptop(x, y, w, col, a, screen) {
  const h = w * .64;
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = screen || GLOW; ctx.fillRect(x - w * .44, y - h * .4, w * .88, h * .8);
  ctx.fillStyle = col; ctx.fillRect(x - w * .6, y + h / 2, w * 1.2, h * .14); ctx.globalAlpha = 1;
}
function keyShape(x, y, s, col, a) {
  ring(x - s * .8, y, s * .55, col, Math.max(2, s * .22), a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .22); ctx.beginPath();
  ctx.moveTo(x - s * .25, y); ctx.lineTo(x + s * 1.3, y);
  ctx.moveTo(x + s * .8, y); ctx.lineTo(x + s * .8, y + s * .5);
  ctx.moveTo(x + s * 1.3, y); ctx.lineTo(x + s * 1.3, y + s * .5); ctx.stroke(); ctx.globalAlpha = 1;
}
function book(x, y, w, col, a) {
  const h = w * .62;
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(x, y - h * .4); ctx.quadraticCurveTo(x - w * .3, y - h * .55, x - w * .5, y - h * .4);
  ctx.lineTo(x - w * .5, y + h * .5); ctx.quadraticCurveTo(x - w * .25, y + h * .35, x, y + h * .5);
  ctx.quadraticCurveTo(x + w * .25, y + h * .35, x + w * .5, y + h * .5);
  ctx.lineTo(x + w * .5, y - h * .4); ctx.quadraticCurveTo(x + w * .3, y - h * .55, x, y - h * .4); ctx.fill(); ctx.globalAlpha = 1;
}

function sValuable(P) {
  const a = win(P, at('valuable', 0), at('valuable', .2), at('perfect', 0), at('perfect', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  laptop(cw * .5, chh * .48, fs(14), '#2c3a44', a);
  const items = [['CONTACTS', .3], ['CARD', .5], ['FILES', .7]];
  items.forEach((it, i) => {
    const t = ramp(P, at('valuable', .25 + i * .15), at('valuable', .45 + i * .15)); if (t <= 0) return;
    dot(cw * it[1], chh * .48, fs(1.1), AMBER, a * t);
    text(it[0], cw * it[1], chh * .48 + fs(4.4), { size: 2, align: 'center', fill: AMBER, a: a * t });
  });
  text('VALUABLE INFORMATION', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('IT NEEDS TO BE PROTECTED', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('YOUR COMPUTER HOLDS TREASURE', fs(3), fs(4.5), { size: 3, a });
}
function sPerfect(P) {
  const a = win(P, at('perfect', 0), at('perfect', .25), at('updates', 0), at('updates', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const crack = ramp(P, at('perfect', .3), at('perfect', .75));
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .2, chh * .2, cw * .6, chh * .12); ctx.globalAlpha = 1;
  text('PERFECT SECURITY!', cw * .5, chh * .28, { size: 3.2, align: 'center', fill: PALE, a });
  ctx.globalAlpha = a * crack; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .42, chh * .2); ctx.lineTo(cw * .5, chh * .26); ctx.lineTo(cw * .46, chh * .32); ctx.stroke(); ctx.globalAlpha = 1;
  shield(cw * .34, chh * .58, fs(5.4), GLOW, a);
  text('SOFTWARE', cw * .34, chh * .78, { size: 2.4, align: 'center', fill: GLOW, a });
  figure(cw * .68, chh * .66, fs(2.8), GREEN, a);
  text('BEHAVIOUR', cw * .68, chh * .78, { size: 2.4, align: 'center', fill: GREEN, a });
  text('BEWARE THE PROMISE', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: RED, a: a * crack });
  chip('GOOD SOFTWARE + HUMAN BEHAVIOUR', fs(3), fs(4.5), { size: 3, a });
}
function sUpdates(P) {
  const a = win(P, at('updates', 0), at('updates', .25), at('newpc', 0), at('newpc', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .16, chh * .24, cw * .68, chh * .52); ctx.globalAlpha = 1;
  const holes = [[.3, .38], [.5, .56], [.7, .4], [.42, .68], [.66, .64]];
  holes.forEach((p, i) => {
    const patch = ramp(P, at('updates', .25 + i * .12), at('updates', .45 + i * .12));
    dot(cw * p[0], chh * p[1], fs(1.6), patch > .5 ? GREEN : RED, a);
    if (patch <= .5) figure(cw * p[0] + fs(4), chh * p[1] + fs(2), fs(1), RED, a * .7);
  });
  text('SECURITY HOLES', cw / 2, chh * .16, { size: 3, align: 'center', fill: RED, a });
  text('PATCH THEM PROMPTLY', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('KEEP YOUR OS UPDATED', fs(3), fs(4.5), { size: 3, a });
}
function sNewpc(P) {
  const a = win(P, at('newpc', 0), at('newpc', .25), at('accounts', 0), at('accounts', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .14, chh * .68, cw * .72, fs(1.4)); ctx.globalAlpha = 1;
  laptop(cw * .42, chh * .5, fs(13), '#2c3a44', a);
  const old = 1 - ramp(P, at('newpc', .4), at('newpc', .85));
  text('MONTHS ON THE SHELF', cw * .42, chh * .24, { size: 2.7, align: 'center', fill: AMBER, a: a * old });
  text('UPDATE IT FIRST', cw * .42, chh * .24, { size: 2.9, align: 'center', fill: GREEN, a: a * (1 - old) });
  const up = ramp(P, at('newpc', .4), at('newpc', .85));
  ctx.globalAlpha = a * up; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .78, chh * .68); ctx.lineTo(cw * .78, chh * .38);
  ctx.moveTo(cw * .74, chh * .44); ctx.lineTo(cw * .78, chh * .36); ctx.lineTo(cw * .82, chh * .44); ctx.stroke(); ctx.globalAlpha = 1;
  text('NEW ≠ UP TO DATE', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: PALE, a });
  chip('A NEW COMPUTER NEEDS UPDATES', fs(3), fs(4.5), { size: 3, a });
}
function sAccounts(P) {
  const a = win(P, at('accounts', 0), at('accounts', .25), at('admin', 0), at('admin', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .36, chh * .2, cw * .28, chh * .56); ctx.globalAlpha = 1;
  lock(cw * .5, chh * .44, fs(2.6), GREEN, a);
  text('LOGIN', cw * .5, chh * .66, { size: 2.8, align: 'center', fill: PALE, a });
  text('Aa1!·xY9#', cw * .5, chh * .3, { size: 3, align: 'center', fill: GREEN, a });
  const bounce = ramp(P, at('accounts', .4), at('accounts', .8));
  text('1990-01-01', cw * (.2 - .04 * bounce), chh * .5, { size: 2.4, align: 'center', fill: RED, a });
  text('✕', cw * .2, chh * .58, { size: 3, align: 'center', fill: RED, a: a * bounce });
  text('EVERY ACCOUNT, A PASSWORD', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('GOOD PASSWORDS, HARD TO GUESS', fs(3), fs(4.5), { size: 3, a });
}
function sAdmin(P) {
  const a = win(P, at('admin', 0), at('admin', .25), at('postit', 0), at('postit', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  keyShape(cw * .3, chh * .42, fs(1.8), GREEN, a);
  text('DAILY KEY', cw * .3, chh * .58, { size: 2.6, align: 'center', fill: GREEN, a });
  text('NORMAL ACCOUNT', cw * .3, chh * .66, { size: 2.2, align: 'center', fill: GREY, a });
  keyShape(cw * .7, chh * .42, fs(3), AMBER, a);
  text('ADMIN KEY', cw * .7, chh * .58, { size: 2.6, align: 'center', fill: AMBER, a });
  text('TOTAL ACCESS', cw * .7, chh * .66, { size: 2.2, align: 'center', fill: GREY, a });
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .28); ctx.lineTo(cw * .5, chh * .7); ctx.stroke(); ctx.globalAlpha = 1;
  text('NEVER SURF AS ADMIN', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('SEPARATE THE KEYS', fs(3), fs(4.5), { size: 3, a });
}
function sPostit(P) {
  const a = win(P, at('postit', 0), at('postit', .25), at('physical', 0), at('physical', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  laptop(cw * .5, chh * .46, fs(15), '#2c3a44', a);
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(cw * .6, chh * .3, fs(5), fs(5)); ctx.globalAlpha = 1;
  text('pw123', cw * .6 + fs(2.5), chh * .3 + fs(3), { size: 2.4, align: 'center', fill: DEEP, a });
  const cross = ramp(P, at('postit', .4), at('postit', .8));
  ctx.globalAlpha = a * cross; ctx.strokeStyle = RED; ctx.lineWidth = 3.5; ctx.beginPath();
  ctx.moveTo(cw * .58, chh * .28); ctx.lineTo(cw * .6 + fs(5.4), chh * .3 + fs(5.4));
  ctx.moveTo(cw * .6 + fs(5.4), chh * .28); ctx.lineTo(cw * .58, chh * .3 + fs(5.4)); ctx.stroke(); ctx.globalAlpha = 1;
  text('NOT ON A POST-IT', cw / 2, chh * .78, { size: 3, align: 'center', fill: RED, a });
  text('NOT UNDER THE KEYBOARD', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('A FOUND PASSWORD IS AN INVITATION', fs(3), fs(4.5), { size: 3, a });
}
function sPhysical(P) {
  const a = win(P, at('physical', 0), at('physical', .25), at('lockscreen', 0), at('lockscreen', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  laptop(cw * .3, chh * .46, fs(12), '#2c3a44', a, '#39424d');
  lock(cw * .3, chh * .46, fs(1.8), GREY, a);
  text('PASSWORD GATE', cw * .3, chh * .66, { size: 2.3, align: 'center', fill: GREY, a });
  const bypass = ramp(P, at('physical', .35), at('physical', .8));
  link(cw * .42, chh * .5, cw * (.42 + .26 * bypass), chh * .5, RED, a * bypass);
  laptop(cw * .76, chh * .46, fs(12), '#2c3a44', a * bypass, RED);
  text('DISK READ DIRECTLY', cw * .76, chh * .66, { size: 2.3, align: 'center', fill: RED, a: a * bypass });
  text('PHYSICAL ACCESS BYPASSES IT', cw / 2, chh * .18, { size: 3, align: 'center', fill: RED, a });
  text('NEVER LEAVE IT UNATTENDED', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('A LOST MACHINE LOSES ITS DATA', fs(3), fs(4.5), { size: 3, a });
}
function sLockscreen(P) {
  const a = win(P, at('lockscreen', 0), at('lockscreen', .25), at('antivirus', 0), at('antivirus', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .14, chh * .62, cw * .5, fs(1.4)); ctx.globalAlpha = 1;
  laptop(cw * .38, chh * .48, fs(12), '#2c3a44', a);
  const away = ramp(P, at('lockscreen', .3), at('lockscreen', .75));
  figure(cw * (.62 + .16 * away), chh * .58, fs(2.4), PALE, a);
  lock(cw * .38, chh * .48, fs(1.8), GREEN, a * away);
  text('QUICK BREAK…', cw * .72, chh * .3, { size: 2.7, align: 'center', fill: GREY, a });
  text('SCREEN LOCKED', cw * .38, chh * .78, { size: 2.8, align: 'center', fill: GREEN, a: a * away });
  text('AUTO-LOCK: LID + INACTIVITY', cw / 2, chh * .9, { size: 2.5, align: 'center', fill: GREY, a });
  chip('THE CIGARETTE TEST', fs(3), fs(4.5), { size: 3, a });
}
function sAntivirus(P) {
  const a = win(P, at('antivirus', 0), at('antivirus', .25), at('scareware', 0), at('scareware', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  shield(cw * .5, chh * .48, fs(8), GREEN, a);
  const scan = ramp(P, at('antivirus', .25), at('antivirus', .8));
  ring(cw * .5, chh * .48, fs(8) * (.4 + .6 * scan), GREEN, 2, a * .6);
  envelope(cw * .18, chh * .3, fs(4), RED, a);
  dot(cw * .82, chh * .3, fs(1.2), RED, a); dot(cw * .18, chh * .68, fs(1.2), RED, a);
  text('✕', cw * .18, chh * .38, { size: 3, align: 'center', fill: RED, a });
  text('MALWARE HIDES AND STEALS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: RED, a });
  text('KEEP IT UPDATED', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('ANTI-VIRUS, KEPT CURRENT', fs(3), fs(4.5), { size: 3, a });
}
function sScareware(P) {
  const a = win(P, at('scareware', 0), at('scareware', .25), at('external', 0), at('external', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .18, chh * .24, cw * .64, chh * .44); ctx.globalAlpha = 1;
  text('⚠ 127 VIRUSES FOUND!', cw * .5, chh * .4, { size: 3.2, align: 'center', fill: RED, a });
  text('INSTALL NOW!', cw * .5, chh * .5, { size: 2.8, align: 'center', fill: AMBER, a });
  const unmask = ramp(P, at('scareware', .45), at('scareware', .85));
  dot(cw * .5, chh * .6, fs(1.8), RED, a * unmask);
  text('IT IS THE VIRUS', cw / 2, chh * .78, { size: 3, align: 'center', fill: RED, a: a * unmask });
  text('SEARCH: VENDOR + "SCAREWARE"', cw / 2, chh * .88, { size: 2.4, align: 'center', fill: GREY, a });
  chip('SCAREWARE LIES TO INFECT YOU', fs(3), fs(4.5), { size: 3, a });
}
function sExternal(P) {
  const a = win(P, at('external', 0), at('external', .25), at('foss', 0), at('foss', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  // USB stick
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .2, chh * .34, fs(4), fs(8));
  ctx.fillStyle = GLOW; ctx.fillRect(cw * .2 + fs(.6), chh * .34 - fs(2.4), fs(2.8), fs(2.4)); ctx.globalAlpha = 1;
  text('USB', cw * .2 + fs(2), chh * .58, { size: 2.6, align: 'center', fill: PALE, a });
  envelope(cw * .66, chh * .42, fs(8), PALE, a);
  text('ATTACHMENT', cw * .66, chh * .58, { size: 2.4, align: 'center', fill: GREY, a });
  const spread = ramp(P, at('external', .35), at('external', .85));
  dot(cw * .2 + fs(2), chh * .44, fs(1), RED, a * spread);
  dot(cw * .66, chh * .42, fs(1), RED, a * spread);
  link(cw * .28, chh * .48, cw * .58, chh * .48, RED, a * spread * .6, true);
  text('THE VIRUS SENDS ITSELF', cw / 2, chh * .18, { size: 3, align: 'center', fill: RED, a });
  text('NEVER OPEN WHAT YOU DO NOT TRUST', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: '#e8e2d0', a });
  chip('EXTERNAL DATA CARRIES RISK', fs(3), fs(4.5), { size: 3, a });
}
function sFoss(P) {
  const a = win(P, at('foss', 0), at('foss', .25), at('beupdated', 0), at('beupdated', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  book(cw * .34, chh * .48, fs(15), '#22392b', a);
  text('OPEN SOURCE', cw * .34, chh * .72, { size: 2.6, align: 'center', fill: GREEN, a });
  [[.14, .26], [.54, .26], [.14, .7], [.54, .7]].forEach((p, i) => {
    const t = ramp(P, at('foss', .25 + i * .12), at('foss', .45 + i * .12)); if (t <= 0) return;
    dot(cw * p[0], chh * p[1], fs(1.1), GLOW, a * t);
    link(cw * p[0], chh * p[1], cw * .34, chh * .48, GLOW, a * t * .5, true);
  });
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .7, chh * .32, cw * .18, chh * .3); ctx.globalAlpha = 1;
  text('PIRATED', cw * .79, chh * .46, { size: 2.4, align: 'center', fill: GREY, a });
  dot(cw * .79, chh * .56, fs(1.1), RED, a);
  text('MANY EYES, QUICK FIXES', cw * .34, chh * .16, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('ONLY TRUSTED, OPEN SOFTWARE', fs(3), fs(4.5), { size: 3, a });
}
function sBeupdated(P) {
  const a = ramp(P, at('beupdated', 0), at('beupdated', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const flip = ramp(P, at('beupdated', .3), at('beupdated', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(cw * .18, chh * .26, cw * .28, chh * .44);
  ctx.fillStyle = flip > .5 ? RED : '#39434d'; ctx.fillRect(cw * .18, chh * .26, cw * .28, chh * .1); ctx.globalAlpha = 1;
  text(flip > .5 ? 'TOMORROW' : 'TODAY', cw * .32, chh * .52, { size: 3.4, align: 'center', fill: PALE, a });
  shield(cw * .72, chh * .48, fs(6), flip > .5 ? GREEN : GREY, a);
  text(flip > .5 ? 'REPLACE IT' : 'IT WORKED…', cw * .72, chh * .74, { size: 2.6, align: 'center', fill: flip > .5 ? GREEN : GREY, a });
  text('KEEP YOURSELF UPDATED', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('TODAY’S FIX CAN BE TOMORROW’S THREAT', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sValuable(P); sPerfect(P); sUpdates(P); sNewpc(P); sAccounts(P); sAdmin(P); sPostit(P);
  sPhysical(P); sLockscreen(P); sAntivirus(P); sScareware(P); sExternal(P); sFoss(P); sBeupdated(P);
  paperTop(.6);
});
