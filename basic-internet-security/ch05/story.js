/* story.js — Basic Internet Security, chapter 5 "Internet Cafes": one scene per step, drawn from P alone. */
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
function laptop(x, y, w, col, a, screen) {
  const h = w * .64;
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = screen || GLOW; ctx.fillRect(x - w * .44, y - h * .4, w * .88, h * .8);
  ctx.fillStyle = col; ctx.fillRect(x - w * .6, y + h / 2, w * 1.2, h * .14); ctx.globalAlpha = 1;
}
function usbStick(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(x - s * .5, y - s, s, s * 2);
  ctx.fillStyle = col; ctx.fillRect(x - s * .35, y - s * 1.6, s * .7, s * .6); ctx.globalAlpha = 1;
}
function eye(x, y, s, col, a, open) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
  ctx.ellipse(x, y, s, s * .55 * (.3 + .7 * open), 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y, s * .22, col, a);
}

function sPublic(P) {
  const a = win(P, at('public', 0), at('public', .2), at('owner', 0), at('owner', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .16, chh * .18, cw * .68, chh * .1); ctx.globalAlpha = 1;
  text('INTERNET CAFÉ', cw * .5, chh * .25, { size: 3.2, align: 'center', fill: PALE, a });
  [.26, .5, .74].forEach((x, i) => {
    const t = ramp(P, at('public', .15 + i * .12), at('public', .35 + i * .12)); if (t <= 0) return;
    laptop(cw * x, chh * .52, fs(9), '#2c3a44', a * t);
    figure(cw * x, chh * .78, fs(1.8), PALE, a * t);
  });
  const cross = ramp(P, at('public', .5), at('public', .85));
  text('ANONYMOUS?', cw / 2, chh * .9, { size: 3, align: 'center', fill: GREY, a });
  ctx.globalAlpha = a * cross; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .36, chh * .9); ctx.lineTo(cw * .64, chh * .88); ctx.stroke(); ctx.globalAlpha = 1;
  chip('PUBLIC ≠ ANONYMOUS, PUBLIC ≠ SAFE', fs(3), fs(4.5), { size: 3, a });
}
function sOwner(P) {
  const a = win(P, at('owner', 0), at('owner', .25), at('identity', 0), at('identity', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  laptop(cw * .5, chh * .44, fs(14), '#2c3a44', a);
  figure(cw * .16, chh * .78, fs(2.2), RED, a);
  text('OWNER', cw * .16, chh * .9, { size: 2.3, align: 'center', fill: RED, a });
  figure(cw * .84, chh * .78, fs(2.2), RED, a);
  text('PREVIOUS USER', cw * .84, chh * .9, { size: 2.3, align: 'center', fill: RED, a });
  const drip = ramp(P, at('owner', .3), at('owner', .85));
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('owner', .3 + i * .12), at('owner', .45 + i * .12)); if (t <= 0) continue;
    dot(cw * (.47 + i * .02), chh * .44 + fs(4 + i * 2.4 * drip), fs(.55), RED, a * t);
  }
  ctx.globalAlpha = a * drip; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .4, chh * .82, cw * .2, chh * .08); ctx.globalAlpha = 1;
  text('PASSWORDS LOGGED', cw * .5, chh * .875, { size: 2.1, align: 'center', fill: RED, a: a * drip });
  text('PROGRAMMED TO SPY', cw / 2, chh * .16, { size: 3, align: 'center', fill: RED, a });
  chip('YOUR PROTECTIONS CAN BE NULLIFIED', fs(3), fs(4.5), { size: 3, a });
}
function sIdentity(P) {
  const a = win(P, at('identity', 0), at('identity', .25), at('keylogger', 0), at('keylogger', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .14, chh * .3, cw * .3, chh * .34); ctx.globalAlpha = 1;
  text('ID / PASSPORT', cw * .29, chh * .42, { size: 2.5, align: 'center', fill: PALE, a });
  dot(cw * .22, chh * .54, fs(1.6), PALE, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .56, chh * .3, cw * .3, chh * .34); ctx.globalAlpha = 1;
  text('BROWSING HISTORY', cw * .71, chh * .42, { size: 2.3, align: 'center', fill: AMBER, a });
  ['COOKIES', 'DOWNLOADS', 'HISTORY'].forEach((s, i) => {
    const t = ramp(P, at('identity', .3 + i * .12), at('identity', .5 + i * .12)); if (t <= 0) return;
    text(s, cw * .71, chh * (.52 + i * .06), { size: 2.1, align: 'center', fill: GREY, a: a * t });
  });
  const join = ramp(P, at('identity', .45), at('identity', .8));
  link(cw * .44, chh * .47, cw * (.44 + .12 * join), chh * .47, AMBER, a * join);
  text('FILED TOGETHER', cw / 2, chh * .18, { size: 3, align: 'center', fill: AMBER, a });
  text('BURMA · CUBA · ITALY', cw / 2, chh * .84, { size: 2.5, align: 'center', fill: GREY, a });
  chip('SHOW ID, LEAVE A TRAIL', fs(3), fs(4.5), { size: 3, a });
}
function sKeylogger(P) {
  const a = win(P, at('keylogger', 0), at('keylogger', .25), at('watched', 0), at('watched', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  const keys = 'QWERTYUIOPASDFGHJKL';
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 8; i++) {
      const idx = row * 8 + i;
      const t = ramp(P, at('keylogger', .15 + idx * .03), at('keylogger', .3 + idx * .03)); if (t <= 0) continue;
      const x = cw * (.16 + i * .095), y = chh * (.4 + row * .13);
      ctx.globalAlpha = a; ctx.fillStyle = t > .6 ? RED : '#39424d'; ctx.fillRect(x, y, cw * .075, chh * .09); ctx.globalAlpha = 1;
      text(keys[idx], x + cw * .037, y + chh * .06, { size: 2.2, align: 'center', fill: PALE, a });
    }
  }
  const rec = ramp(P, at('keylogger', .5), at('keylogger', .85));
  dot(cw * .5, chh * .72, fs(1.4), RED, a * rec);
  text('EVERY KEYSTROKE RECORDED', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: RED, a: a * rec });
  text('EVEN BEFORE IT IS SENT', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('KEYLOGGERS READ YOUR PASSWORDS', fs(3), fs(4.5), { size: 3, a });
}
function sWatched(P) {
  const a = win(P, at('watched', 0), at('watched', .25), at('censored', 0), at('censored', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  laptop(cw * .5, chh * .52, fs(13), '#2c3a44', a);
  const open = ramp(P, at('watched', .25), at('watched', .65));
  eye(cw * .18, chh * .26, fs(4.4), RED, a, open);
  text('SCREENSHOTS', cw * .18, chh * .42, { size: 2.1, align: 'center', fill: RED, a });
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .76, chh * .2, cw * .12, chh * .09); ctx.globalAlpha = 1;
  dot(cw * .82, chh * .245, fs(.8), RED, a);
  text('CCTV', cw * .82, chh * .36, { size: 2.3, align: 'center', fill: RED, a });
  figure(cw * .82, chh * .74, fs(2.2), AMBER, a);
  text('OVER YOUR SHOULDER', cw * .82, chh * .9, { size: 2.1, align: 'center', fill: AMBER, a });
  text('THE SCREEN ITSELF IS WATCHED', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('ENCRYPTION CANNOT HIDE THE SCREEN', fs(3), fs(4.5), { size: 3, a });
}
function sCensored(P) {
  const a = win(P, at('censored', 0), at('censored', .25), at('identify', 0), at('identify', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .12, chh * .22, cw * .3, chh * .44); ctx.globalAlpha = 1;
  text('BANNED', cw * .27, chh * .38, { size: 3, align: 'center', fill: RED, a });
  text('CONTENT', cw * .27, chh * .47, { size: 3, align: 'center', fill: RED, a });
  text('POSTER', cw * .27, chh * .58, { size: 2.2, align: 'center', fill: GREY, a });
  usbStick(cw * .62, chh * .42, fs(2.4), GREY, a);
  const cross = ramp(P, at('censored', .4), at('censored', .75));
  ctx.globalAlpha = a * cross; ctx.strokeStyle = RED; ctx.lineWidth = 3.5; ctx.beginPath();
  ctx.moveTo(cw * .56, chh * .3); ctx.lineTo(cw * .68, chh * .56);
  ctx.moveTo(cw * .68, chh * .3); ctx.lineTo(cw * .56, chh * .56); ctx.stroke(); ctx.globalAlpha = 1;
  text('USB BLOCKED', cw * .62, chh * .66, { size: 2.3, align: 'center', fill: RED, a: a * cross });
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .78, chh * .3, cw * .14, chh * .24); ctx.globalAlpha = 1;
  text('IE', cw * .85, chh * .44, { size: 3.4, align: 'center', fill: GREY, a });
  text('ONLY ONE BROWSER', cw * .85, chh * .62, { size: 2, align: 'center', fill: GREY, a });
  text('CENSORSHIP, ENFORCED IN THE SHOP', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: RED, a });
  chip('INSTALLING TOOLS MAY BE FORBIDDEN', fs(3), fs(4.5), { size: 3, a });
}
function sIdentify(P) {
  const a = win(P, at('identify', 0), at('identify', .25), at('portable', 0), at('portable', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const items = [['CCTV', RED], ['PEOPLE WATCHING', AMBER], ['KEYLOGGERS', RED], ['LOGS', AMBER]];
  items.forEach((it, i) => {
    const t = ramp(P, at('identify', .15 + i * .14), at('identify', .35 + i * .14)); if (t <= 0) return;
    const y = chh * (.32 + i * .13);
    ctx.globalAlpha = a * t; ctx.fillStyle = it[1]; ctx.fillRect(cw * .24, y - fs(1.5), fs(2), fs(2)); ctx.globalAlpha = 1;
    text(it[0], cw * .31, y + fs(.8), { size: 2.9, fill: PALE, a: a * t });
  });
  ring(cw * .78, chh * .44, fs(4), GLOW, 2.5, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .78 + fs(3), chh * .44 + fs(3)); ctx.lineTo(cw * .78 + fs(5.4), chh * .44 + fs(5.4)); ctx.stroke(); ctx.globalAlpha = 1;
  text('LOOK FIRST', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('THEN BEHAVE ACCORDINGLY', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: GREEN, a });
  chip('IDENTIFY THE SURVEILLANCE', fs(3), fs(4.5), { size: 3, a });
}
function sPortable(P) {
  const a = win(P, at('portable', 0), at('portable', .25), at('ownlaptop', 0), at('ownlaptop', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  laptop(cw * .44, chh * .46, fs(13), '#2c3a44', a);
  const plug = ramp(P, at('portable', .3), at('portable', .7));
  usbStick(cw * (.78 - .12 * plug), chh * .5, fs(2.4), GREEN, a);
  lock(cw * .44, chh * .46, fs(1.7), GREEN, a * plug);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.arc(cw * .44, chh * .76, fs(4.4), 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .44, chh * .76, fs(1), PALE, a);
  text('LIVE CD', cw * .44, chh * .9, { size: 2.3, align: 'center', fill: PALE, a });
  text('DATA STAYS ON YOUR DRIVE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: GREEN, a });
  text('ENCRYPT WHAT YOU SEND', cw * .8, chh * .72, { size: 2.3, align: 'center', fill: GREY, a });
  chip('PORTABLE SOFTWARE, YOUR OWN SYSTEM', fs(3), fs(4.5), { size: 3, a });
}
function sOwnlaptop(P) {
  const a = ramp(P, at('ownlaptop', 0), at('ownlaptop', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  [.18, .38, .58].forEach((x, i) => {
    ctx.globalAlpha = a * .5; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * x, chh * .2, cw * .14, chh * .16); ctx.globalAlpha = 1;
    text('CAFÉ', cw * (x + .07), chh * .3, { size: 2.2, align: 'center', fill: GREY, a: a * .7 });
  });
  laptop(cw * .5, chh * .58, fs(13), '#2c3a44', a, GREEN);
  figure(cw * .5, chh * .88, fs(2.2), PALE, a);
  lock(cw * .5, chh * .58, fs(1.7), DEEP, a);
  text('YOUR OWN LAPTOP', cw / 2, chh * .42, { size: 3, align: 'center', fill: GREEN, a });
  text('ROTATE CAFÉS, OR TRUST ONE', cw / 2, chh * .96, { size: 2.4, align: 'center', fill: GREY, a });
  chip('BEST: BRING YOUR OWN MACHINE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPublic(P); sOwner(P); sIdentity(P); sKeylogger(P); sWatched(P);
  sCensored(P); sIdentify(P); sPortable(P); sOwnlaptop(P);
  paperTop(.6);
});
