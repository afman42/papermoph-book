/* story.js — Basic Internet Security, chapter 7 "Keeping Passwords Safe": one scene per step, drawn from P alone. */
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
function key(x, y, s, col, a, flip) {
  const d = flip ? -1 : 1;
  ring(x, y, s * .55, col, Math.max(2, s * .16), a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .16); ctx.beginPath();
  ctx.moveTo(x + d * s * .5, y); ctx.lineTo(x + d * s * 1.9, y);
  ctx.moveTo(x + d * s * 1.5, y); ctx.lineTo(x + d * s * 1.5, y + s * .45);
  ctx.moveTo(x + d * s * 1.85, y); ctx.lineTo(x + d * s * 1.85, y + s * .35);
  ctx.stroke(); ctx.globalAlpha = 1;
}
function door(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - h, w, h); ctx.globalAlpha = 1;
  dot(x + w * .32, y - h * .45, fs(.5), DEEP, a);
}
function cross(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s); ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s); ctx.stroke(); ctx.globalAlpha = 1;
}

function sKeys(P) {
  const a = win(P, at('keys', 0), at('keys', .2), at('guessable', 0), at('guessable', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  door(cw * .5, chh * .82, fs(9), fs(15), '#2c3a44', a);
  key(cw * .44, chh * .46, fs(2.6), AMBER, a, false);
  const copy = ramp(P, at('keys', .3), at('keys', .75));
  key(cw * (.44 + .2 * copy), chh * .46, fs(2.6), RED, a * copy, false);
  figure(cw * .78, chh * .9, fs(2.4), RED, a * copy);
  text('LOSE IT — LOCKED OUT', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('COPIED — THEY ENTER AS YOU', cw / 2, chh * .26, { size: 2.8, align: 'center', fill: RED, a: a * copy });
  chip('PASSWORDS ARE KEYS', fs(3), fs(4.5), { size: 3, a });
}
function sGuessable(P) {
  const a = win(P, at('guessable', 0), at('guessable', .25), at('length', 0), at('length', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  const items = ['PET NAME', 'BIRTH DATE', 'DICTIONARY WORD', 'NUMBERS ONLY'];
  items.forEach((s, i) => {
    const t = ramp(P, at('guessable', .12 + i * .16), at('guessable', .3 + i * .16)); if (t <= 0) return;
    const x = cw * (.26 + (i % 2) * .48), y = chh * (.34 + Math.floor(i / 2) * .3);
    text(s, x, y, { size: 2.8, align: 'center', fill: PALE, a: a * t });
    const c = ramp(P, at('guessable', .3 + i * .16), at('guessable', .45 + i * .16));
    if (c > 0) cross(x, y - fs(1), fs(1.6), RED, a * t * c);
  });
  text('COMPUTERS TRY THESE FIRST', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: RED, a });
  chip('GUESSABLE = CRACKABLE', fs(3), fs(4.5), { size: 3, a });
}
function sLength(P) {
  const a = win(P, at('length', 0), at('length', .25), at('damage', 0), at('damage', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const grow = ramp(P, at('length', .15), at('length', .8));
  const x0 = cw * .14, w = cw * .72 * grow, y = chh * .48;
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(x0, y, cw * .72, fs(4));
  ctx.fillStyle = grow > .55 ? GREEN : AMBER; ctx.fillRect(x0, y, w, fs(4)); ctx.globalAlpha = 1;
  const chars = 'aB3!xK9#mQ';
  const n = Math.floor(grow * chars.length);
  for (let i = 0; i < n; i++) text(chars[i], x0 + fs(2.2) + i * fs(3.4), y + fs(3.1), { size: 3, align: 'center', fill: DEEP, a });
  text('LOWER · CAPITALS · NUMBERS · SYMBOLS', cw / 2, chh * .66, { size: 2.7, align: 'center', fill: GREY, a });
  text(grow > .55 ? '8+ CHARACTERS' : 'TOO SHORT', cw / 2, chh * .34, { size: 3.2, align: 'center', fill: grow > .55 ? GREEN : AMBER, a });
  chip('LENGTH + COMPLEXITY', fs(3), fs(4.5), { size: 3, a });
}
function sDamage(P) {
  const a = win(P, at('damage', 0), at('damage', .25), at('rotate', 0), at('rotate', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  // one key, many doors (left, red) vs separate keys (right, green)
  key(cw * .2, chh * .3, fs(1.9), RED, a, false);
  door(cw * .13, chh * .62, fs(5), fs(8), '#3a2c2c', a); door(cw * .25, chh * .62, fs(5), fs(8), '#3a2c2c', a); door(cw * .19, chh * .9, fs(5), fs(8), '#3a2c2c', a);
  text('ONE PASSWORD, EVERY SITE', cw * .19, chh * .97, { size: 2.3, align: 'center', fill: RED, a });
  const split = ramp(P, at('damage', .3), at('damage', .8));
  [[.6, .3], [.8, .3], [.7, .62]].forEach((p, i) => {
    const t = ramp(P, at('damage', .3 + i * .15), at('damage', .5 + i * .15)); if (t <= 0) return;
    key(cw * p[0], chh * p[1], fs(1.9), GREEN, a * t, false);
    door(cw * p[0], chh * (p[1] + .3), fs(5), fs(8), '#24382c', a * t);
  });
  text('A SUFFIX PER SITE', cw * .7, chh * .97, { size: 2.3, align: 'center', fill: GREEN, a: a * split });
  chip('MINIMISE THE DAMAGE', fs(3), fs(4.5), { size: 3, a });
}
function sRotate(P) {
  const a = win(P, at('rotate', 0), at('rotate', .25), at('shoulder', 0), at('shoulder', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const flip = ramp(P, at('rotate', .3), at('rotate', .8));
  const x = cw * .34, y = chh * .5;
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(x - fs(6), y - fs(7), fs(12), fs(14));
  ctx.fillStyle = '#39434d'; ctx.fillRect(x - fs(6), y - fs(7), fs(12), fs(3)); ctx.globalAlpha = 1;
  text(flip > .5 ? 'LATER' : 'NOW', x, y + fs(1.5), { size: 4, align: 'center', fill: PALE, a });
  key(cw * .66, chh * .38, fs(2.2), GREY, a * (1 - flip * .8), false);
  key(cw * .66, chh * .62, fs(2.2), GREEN, a * flip, false);
  text('CHANGE IT FROM TIME TO TIME', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  text('LOCK THE SNEAK OUT AGAIN', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: GREY, a });
  chip('ROTATE SENSITIVE PASSWORDS', fs(3), fs(4.5), { size: 3, a });
}
function sShoulder(P) {
  const a = win(P, at('shoulder', 0), at('shoulder', .25), at('keylogger', 0), at('keylogger', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  figure(cw * .38, chh * .8, fs(3), PALE, a);
  // keyboard
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .44, chh * .62, fs(9), fs(3));
  ctx.fillStyle = GLOW; ctx.fillRect(cw * .45, chh * .63, fs(8), fs(.7)); ctx.globalAlpha = 1;
  // watcher + camera
  const watch = ramp(P, at('shoulder', .3), at('shoulder', .75));
  figure(cw * .72, chh * .66, fs(2.6), RED, a * watch);
  dot(cw * .68, chh * .3, fs(1.3), RED, a * watch);
  ctx.globalAlpha = a * watch; ctx.fillStyle = RED; ctx.fillRect(cw * .68 - fs(1.8), chh * .3 - fs(1), fs(3.6), fs(2)); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * watch * .6; ctx.strokeStyle = RED; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]); ctx.beginPath();
  ctx.moveTo(cw * .7, chh * .4); ctx.lineTo(cw * .5, chh * .62); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('OVER THE SHOULDER', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: RED, a });
  chip('INTERNET CAFES: BE CAREFUL', fs(3), fs(4.5), { size: 3, a });
}
function sKeylogger(P) {
  const a = win(P, at('keylogger', 0), at('keylogger', .25), at('sentence', 0), at('sentence', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  const kx = cw * .5, ky = chh * .44;
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(kx - fs(11), ky - fs(4), fs(22), fs(8));
  ctx.fillStyle = '#39434d';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) ctx.fillRect(kx - fs(10) + c * fs(2.6), ky - fs(3.2) + r * fs(2.2), fs(2), fs(1.6));
  ctx.globalAlpha = 1;
  // hidden recorder under the keyboard
  const rec = ramp(P, at('keylogger', .35), at('keylogger', .8));
  ctx.globalAlpha = a * rec; ctx.fillStyle = RED; ctx.fillRect(kx - fs(4), ky + fs(5.2), fs(8), fs(3)); ctx.globalAlpha = 1;
  dot(kx, ky + fs(6.7), fs(.6), PALE, a * rec);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('keylogger', .2 + i * .12), at('keylogger', .35 + i * .12)); if (t <= 0) continue;
    text('•', kx - fs(8) + i * fs(4), ky - fs(1.2), { size: 4, align: 'center', fill: GLOW, a: a * t });
    dot(kx - fs(8) + i * fs(4), ky + fs(4 + 3 * t), fs(.45), RED, a * t * rec);
  }
  text('EVERY KEYSTROKE, RECORDED', cw / 2, chh * .84, { size: 2.9, align: 'center', fill: RED, a });
  text('INVISIBLE TO YOU', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE KEY LOGGER', fs(3), fs(4.5), { size: 3, a });
}
function sSentence(P) {
  const a = win(P, at('sentence', 0), at('sentence', .25), at('manager', 0), at('manager', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const words = ['this', 'book', 'really', 'helps', 'for', 'securing', 'my', 'digital', 'life!'];
  const show = ramp(P, at('sentence', .15), at('sentence', .45));
  words.forEach((w, i) => {
    const t = ramp(P, at('sentence', .1 + i * .04), at('sentence', .2 + i * .04)); if (t <= 0) return;
    const x = cw * .12 + i * cw * .088, y = chh * .36;
    text(w[0], x, y, { size: 3.4, align: 'center', fill: AMBER, a: a * t });
    text(w.slice(1), x + fs(1.4), y, { size: 2.2, align: 'left', fill: GREY, a: a * t * (1 - show) });
  });
  const sub = ramp(P, at('sentence', .5), at('sentence', .85));
  text('TbRh4$mdL!', cw / 2, chh * .62, { size: 5.5, align: 'center', fill: GREEN, a: a * sub });
  lock(cw / 2, chh * .8, fs(2.4), GREEN, a * sub);
  text('A SENTENCE YOU KNOW BY HEART', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('STRONG AND MEMORABLE', fs(3), fs(4.5), { size: 3, a });
}
function sManager(P) {
  const a = win(P, at('manager', 0), at('manager', .25), at('caveats', 0), at('caveats', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .52;
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(cx - fs(10), cy - fs(9), fs(20), fs(18));
  ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.strokeRect(cx - fs(10), cy - fs(9), fs(20), fs(18)); ctx.globalAlpha = 1;
  lock(cx, cy - fs(1), fs(3.4), GLOW, a);
  const fill = ramp(P, at('manager', .3), at('manager', .85));
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('manager', .3 + i * .1), at('manager', .45 + i * .1)); if (t <= 0) continue;
    key(cx - fs(7) + i * fs(3.4), cy + fs(6.4), fs(1.1), AMBER, a * t * fill, false);
  }
  text('ONE MASTER PASSWORD', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('KEEPASS · OR FIREFOX + MASTER PASSWORD', cw / 2, chh * .88, { size: 2.5, align: 'center', fill: GREY, a });
  chip('LET AN APP HOLD THE REST', fs(3), fs(4.5), { size: 3, a });
}
function sCaveats(P) {
  const a = ramp(P, at('caveats', 0), at('caveats', .3)); if (a <= 0) return;
  bg('#160f14', DEEP);
  const items = [['STORED, RETRIEVABLE', 'NO PROMPT = EASY TO TAKE'], ['INSECURE CONNECTION', 'LOGIN IN THE CLEAR'], ['SHOULDER / KEY LOGGING', 'WATCHED WHILE YOU TYPE']];
  items.forEach((it, i) => {
    const t = ramp(P, at('caveats', .15 + i * .18), at('caveats', .35 + i * .18)); if (t <= 0) return;
    const y = chh * (.3 + i * .22);
    ctx.globalAlpha = a * t; ctx.fillStyle = AMBER; ctx.beginPath();
    ctx.moveTo(cw * .18, y - fs(2.2)); ctx.lineTo(cw * .18 + fs(2.4), y + fs(1.8)); ctx.lineTo(cw * .18 - fs(2.4), y + fs(1.8)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
    text('!', cw * .18, y + fs(1.2), { size: 3, align: 'center', fill: DEEP, a: a * t });
    text(it[0], cw * .3, y - fs(.4), { size: 2.8, align: 'left', fill: '#e8e2d0', a: a * t });
    text(it[1], cw * .3, y + fs(2), { size: 2.4, align: 'left', fill: GREY, a: a * t });
  });
  text('KNOW HOW YOUR PASSWORDS ARE KEPT', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('THREE CAVEATS', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sKeys(P); sGuessable(P); sLength(P); sDamage(P); sRotate(P); sShoulder(P); sKeylogger(P); sSentence(P); sManager(P); sCaveats(P); paperTop(.6); });
