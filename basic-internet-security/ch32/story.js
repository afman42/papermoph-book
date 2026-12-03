/* story.js — Basic Internet Security, chapter 32 "Setting Up a Hidden Volume": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#0e1620', DEEP = '#0a1016', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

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
  ring(x, y, s * .5, col, Math.max(2, s * .16), a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .16); ctx.beginPath();
  ctx.moveTo(x + s * .45, y); ctx.lineTo(x + s * 1.6, y);
  ctx.moveTo(x + s * 1.15, y); ctx.lineTo(x + s * 1.15, y + s * .45);
  ctx.moveTo(x + s * 1.55, y); ctx.lineTo(x + s * 1.55, y + s * .6); ctx.stroke(); ctx.globalAlpha = 1;
}
function volume(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5;
  ctx.strokeRect(x - w / 2, y - h / 2, w, h); ctx.globalAlpha = 1;
}
function noise(x, y, w, h, seed, n, col, a) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) dot(x - w / 2 + r() * w, y - h / 2 + r() * h, fs(.28), col, a * .55);
}
function progBar(x, y, w, t, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y, w, fs(1.6));
  ctx.fillStyle = col; ctx.fillRect(x - w / 2, y, w * clamp(t), fs(1.6)); ctx.globalAlpha = 1;
}
function mouseTrail(x, y, t, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const f = i / 24; if (f > t) break;
    const px = x + (f - .5) * cw * .5, py = y + Math.sin(f * 12.6) * chh * .06;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
}

function sHidden(P) {
  const a = win(P, at('hidden', 0), at('hidden', .2), at('random', 0), at('random', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .5;
  volume(cx, cy, cw * .62, chh * .46, GREY, a);
  text('OUTER VOLUME', cx, cy - chh * .29, { size: 2.6, align: 'center', fill: GREY, a });
  const inner = ramp(P, at('hidden', .3), at('hidden', .75));
  volume(cx, cy + chh * .05, cw * .34, chh * .2, AMBER, a * inner);
  text('HIDDEN VOLUME', cx, cy + chh * .07, { size: 2.5, align: 'center', fill: AMBER, a: a * inner });
  text('A VOLUME INSIDE A VOLUME', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('HIDDEN IN THE FREE SPACE', fs(3), fs(4.5), { size: 3, a });
}
function sRandom(P) {
  const a = win(P, at('random', 0), at('random', .25), at('passwords', 0), at('passwords', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .52;
  volume(cx, cy, cw * .62, chh * .44, GREY, a);
  noise(cx, cy, cw * .58, chh * .4, 12345, 90, GLOW, a);
  const ghost = ramp(P, at('random', .35), at('random', .8));
  volume(cx, cy + chh * .04, cw * .32, chh * .18, AMBER, a * ghost * .8);
  text('EMPTY SPACE = RANDOM DATA', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('LOOKS LIKE AN EMPTY VOLUME', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('ALMOST IMPOSSIBLE TO DETECT', fs(3), fs(4.5), { size: 3, a });
}
function sPasswords(P) {
  const a = win(P, at('passwords', 0), at('passwords', .25), at('create', 0), at('create', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cy = chh * .52;
  volume(cw * .5, cy, cw * .3, chh * .36, GREY, a);
  lock(cw * .5, cy, fs(2.4), PALE, a);
  const k1 = ramp(P, at('passwords', .2), at('passwords', .5)), k2 = ramp(P, at('passwords', .45), at('passwords', .75));
  key(cw * .18, cy - chh * .1, fs(2.2), GLOW, a * k1);
  key(cw * .18, cy + chh * .14, fs(2.2), AMBER, a * k2);
  text('PASSWORD 1 → OUTER', cw * .78, cy - chh * .08, { size: 2.5, align: 'center', fill: GLOW, a: a * k1 });
  text('PASSWORD 2 → HIDDEN', cw * .78, cy + chh * .16, { size: 2.5, align: 'center', fill: AMBER, a: a * k2 });
  text('TWO PASSWORDS, TWO VOLUMES', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE PASSWORD DECIDES', fs(3), fs(4.5), { size: 3, a });
}
function sCreate(P) {
  const a = win(P, at('create', 0), at('create', .25), at('choice', 0), at('choice', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .5;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cx - cw * .3, cy - chh * .24, cw * .6, chh * .48);
  ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.strokeRect(cx - cw * .3, cy - chh * .24, cw * .6, chh * .48); ctx.globalAlpha = 1;
  const press = ramp(P, at('create', .35), at('create', .6));
  ctx.globalAlpha = a; ctx.fillStyle = press > .5 ? GREEN : GLOW;
  ctx.fillRect(cx - cw * .16, cy - chh * .05, cw * .32, chh * .1); ctx.globalAlpha = 1;
  text('CREATE VOLUME', cx, cy + chh * .015, { size: 2.8, align: 'center', fill: DEEP, a });
  text('TRUECRYPT', cx, cy - chh * .15, { size: 3, align: 'center', fill: PALE, a });
  text('OPEN TRUECRYPT, PRESS THE BUTTON', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('THE WIZARD BEGINS', fs(3), fs(4.5), { size: 3, a });
}
function sChoice(P) {
  const a = win(P, at('choice', 0), at('choice', .25), at('outer', 0), at('outer', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5;
  const opts = ['CREATE AN ENCRYPTED FILE CONTAINER', 'HIDDEN TRUECRYPT VOLUME'];
  opts.forEach((s, i) => {
    const t = ramp(P, at('choice', .15 + i * .2), at('choice', .35 + i * .2)); if (t <= 0) return;
    const y = chh * (.4 + i * .18), sel = i === 1;
    ctx.globalAlpha = a * t; ctx.strokeStyle = sel ? AMBER : GREY; ctx.lineWidth = 2;
    ctx.strokeRect(cx - cw * .34, y - chh * .06, cw * .68, chh * .12); ctx.globalAlpha = 1;
    ring(cx - cw * .28, y, fs(1), sel ? AMBER : GREY, 2, a * t);
    if (sel) dot(cx - cw * .28, y, fs(.5), AMBER, a * t);
    text(s, cx + cw * .03, y + fs(.8), { size: 2.4, align: 'center', fill: sel ? AMBER : PALE, a: a * t });
  });
  text('CHOOSE THE SECOND OPTION', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('HIDDEN TRUECRYPT VOLUME', fs(3), fs(4.5), { size: 3, a });
}
function sOuter(P) {
  const a = win(P, at('outer', 0), at('outer', .25), at('outerformat', 0), at('outerformat', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .46;
  volume(cx, cy, cw * .6, chh * .4, GREY, a);
  text('myencryptedfile', cx, cy - chh * .1, { size: 3, align: 'center', fill: PALE, a });
  const grow = ramp(P, at('outer', .25), at('outer', .75));
  ctx.globalAlpha = a; ctx.fillStyle = GLOW; ctx.fillRect(cx - cw * .26, cy + chh * .04, cw * .52 * grow, chh * .05); ctx.globalAlpha = 1;
  text('OUTER SIZE: 20 MB', cx, cy + chh * .18, { size: 2.8, align: 'center', fill: GLOW, a });
  text('NAME IT · SIZE IT · DEFAULTS ELSEWHERE', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('OUTER SIZE SETS THE INNER MAXIMUM', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE OUTER VOLUME FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sOuterformat(P) {
  const a = win(P, at('outerformat', 0), at('outerformat', .25), at('innersize', 0), at('innersize', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const t = ramp(P, at('outerformat', .15), at('outerformat', .7));
  mouseTrail(cw * .5, chh * .4, t, GLOW, a);
  text('WAVE THE MOUSE: RANDOM DATA', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  const f = ramp(P, at('outerformat', .55), at('outerformat', .95));
  progBar(cw * .5, chh * .62, cw * .5, f, GREEN, a);
  text('FORMAT', cw * .5, chh * .74, { size: 2.8, align: 'center', fill: GREEN, a });
  lock(cw * .5, chh * .88, fs(1.8), GREEN, a * f);
  chip('OUTER VOLUME FORMATTED', fs(3), fs(4.5), { size: 3, a });
}
function sInnersize(P) {
  const a = win(P, at('innersize', 0), at('innersize', .25), at('innerpass', 0), at('innerpass', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .5;
  volume(cx, cy, cw * .62, chh * .46, GREY, a);
  noise(cx, cy, cw * .58, chh * .42, 777, 60, GREY, a * .6);
  const grow = ramp(P, at('innersize', .25), at('innersize', .8));
  volume(cx, cy + chh * .05, cw * .34 * (0.4 + 0.6 * grow), chh * .2, AMBER, a);
  text('HIDDEN SIZE: 10 MB', cx, cy + chh * .07, { size: 2.7, align: 'center', fill: AMBER, a });
  text('THE WIZARD SETS THE MAXIMUM', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('ENCRYPTION: LEAVE AT DEFAULTS', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('NOW THE HIDDEN VOLUME', fs(3), fs(4.5), { size: 3, a });
}
function sInnerpass(P) {
  const a = win(P, at('innerpass', 0), at('innerpass', .25), at('innerformat', 0), at('innerformat', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  const cx = cw * .5;
  [['OUTER PASSWORD', '••••••••', GLOW, .36], ['HIDDEN PASSWORD', '••••••••••', AMBER, .58]].forEach((row, i) => {
    const t = ramp(P, at('innerpass', .15 + i * .2), at('innerpass', .35 + i * .2)); if (t <= 0) return;
    const y = chh * row[3];
    text(row[0], cx - cw * .3, y - fs(1), { size: 2.4, align: 'left', fill: row[2], a: a * t });
    ctx.globalAlpha = a * t; ctx.strokeStyle = row[2]; ctx.lineWidth = 2;
    ctx.strokeRect(cx - cw * .3, y, cw * .6, chh * .08); ctx.globalAlpha = 1;
    text(row[1], cx - cw * .26, y + chh * .055, { size: 3, align: 'left', fill: PALE, a: a * t });
  });
  const warn = ramp(P, at('innerpass', .55), at('innerpass', .85));
  text('✕ NOT A VARIATION', cw * .78, chh * .36, { size: 2.6, align: 'center', fill: RED, a: a * warn });
  text('SUBSTANTIALLY DIFFERENT', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: RED, a });
  text('THE TWO MUST NOT BE ALIKE', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: GREY, a });
  chip('DIFFERENT PASSWORDS, ALWAYS', fs(3), fs(4.5), { size: 3, a });
}
function sInnerformat(P) {
  const a = win(P, at('innerformat', 0), at('innerformat', .25), at('mount', 0), at('mount', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const t = ramp(P, at('innerformat', .15), at('innerformat', .6));
  mouseTrail(cw * .5, chh * .38, t, AMBER, a);
  text('RANDOM DATA, AGAIN', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  const f = ramp(P, at('innerformat', .5), at('innerformat', .9));
  progBar(cw * .5, chh * .58, cw * .5, f, AMBER, a);
  text('FORMAT', cw * .5, chh * .7, { size: 2.8, align: 'center', fill: AMBER, a });
  const done = ramp(P, at('innerformat', .8), at('innerformat', 1));
  volume(cw * .5, chh * .86, cw * .34, chh * .12, GREEN, a * done);
  text('OK — EXIT TRUECRYPT', cw * .5, chh * .88, { size: 2.4, align: 'center', fill: GREEN, a: a * done });
  chip('BOTH VOLUMES CREATED', fs(3), fs(4.5), { size: 3, a });
}
function sMount(P) {
  const a = ramp(P, at('mount', 0), at('mount', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .52;
  volume(cx, cy, cw * .56, chh * .44, GREY, a);
  const flip = ramp(P, at('mount', .25), at('mount', .8));
  if (flip < .5) {
    text('OUTER CONTENTS', cx, cy, { size: 3, align: 'center', fill: GLOW, a });
    key(cw * .16, cy - chh * .14, fs(2), GLOW, a);
  } else {
    volume(cx, cy + chh * .03, cw * .36, chh * .22, AMBER, a);
    text('HIDDEN CONTENTS', cx, cy + chh * .05, { size: 2.8, align: 'center', fill: AMBER, a });
    key(cw * .16, cy - chh * .14, fs(2), AMBER, a);
  }
  text('MOUNT WITH EITHER PASSWORD', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('SAME FILE · SAME APPEARANCE', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: GREEN, a });
  chip('WHAT IT REVEALS DEPENDS ON YOU', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sHidden(P); sRandom(P); sPasswords(P); sCreate(P); sChoice(P); sOuter(P); sOuterformat(P); sInnersize(P); sInnerpass(P); sInnerformat(P); sMount(P); paperTop(.6); });
