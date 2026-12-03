/* story.js — Basic Internet Security, chapter 33 "Securely Destroying Data": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#0e1620', DEEP = '#0a1016', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function page(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - h / 2, w, h); ctx.globalAlpha = 1;
}
function lines(x, y, w, n, col, a, seed) {
  const r = rng(seed || 42);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  for (let i = 0; i < n; i++) ctx.fillRect(x - w / 2, y + i * fs(1.7), w * (.55 + r() * .4), fs(.45));
  ctx.globalAlpha = 1;
}
function flame(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.beginPath();
  ctx.moveTo(x, y - s); ctx.quadraticCurveTo(x + s * .7, y - s * .2, x + s * .45, y + s * .5);
  ctx.quadraticCurveTo(x, y + s * .8, x - s * .45, y + s * .5); ctx.quadraticCurveTo(x - s * .7, y - s * .2, x, y - s);
  ctx.fill(); ctx.fillStyle = RED; ctx.beginPath();
  ctx.moveTo(x, y - s * .4); ctx.quadraticCurveTo(x + s * .35, y, x + s * .2, y + s * .45);
  ctx.quadraticCurveTo(x, y + s * .6, x - s * .2, y + s * .45); ctx.quadraticCurveTo(x - s * .35, y, x, y - s * .4);
  ctx.fill(); ctx.globalAlpha = 1;
}
function trash(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .14); ctx.beginPath();
  ctx.moveTo(x - s * .6, y - s * .7); ctx.lineTo(x + s * .6, y - s * .7);
  ctx.moveTo(x - s * .45, y - s * .7); ctx.lineTo(x - s * .35, y + s * .8); ctx.lineTo(x + s * .35, y + s * .8); ctx.lineTo(x + s * .45, y - s * .7);
  ctx.moveTo(x - s * .2, y - s * .95); ctx.lineTo(x + s * .2, y - s * .95); ctx.stroke(); ctx.globalAlpha = 1;
}
function disk(x, y, r, a) {
  ring(x, y, r, GREY, 2.5, a); ring(x, y, r * .62, GREY, 1.5, a * .7); ring(x, y, r * .3, GREY, 1.5, a * .7);
  dot(x, y, r * .12, GLOW, a);
}
function checkbox(x, y, s, on, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x, y, s, s);
  if (on) { ctx.beginPath(); ctx.moveTo(x + s * .15, y + s * .55); ctx.lineTo(x + s * .4, y + s * .8); ctx.lineTo(x + s * .85, y + s * .2); ctx.stroke(); }
  ctx.globalAlpha = 1;
}
function menu(x, y, w, items, sel, a) {
  const rh = fs(3);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(x, y, w, rh * items.length);
  ctx.strokeStyle = GREY; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, rh * items.length); ctx.globalAlpha = 1;
  items.forEach((s, i) => {
    if (i === sel) { ctx.globalAlpha = a; ctx.fillStyle = GREEN; ctx.fillRect(x, y + i * rh, w, rh); ctx.globalAlpha = 1; }
    text(s, x + fs(1), y + i * rh + rh * .68, { size: 2.2, align: 'left', fill: i === sel ? DEEP : PALE, a });
  });
}

function sDelete(P) {
  const a = win(P, at('delete', 0), at('delete', .2), at('notebook', 0), at('notebook', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  const cx = cw * .5, cy = chh * .48;
  page(cx - cw * .12, cy, cw * .3, chh * .42, PALE, a);
  lines(cx - cw * .12, cy - chh * .15, cw * .22, 6, GREY, a);
  const press = ramp(P, at('delete', .3), at('delete', .6));
  ctx.globalAlpha = a; ctx.fillStyle = press > .5 ? RED : '#39434d';
  ctx.fillRect(cx + cw * .12, cy - chh * .07, cw * .2, chh * .14); ctx.globalAlpha = 1;
  text('DELETE', cx + cw * .22, cy + chh * .01, { size: 3, align: 'center', fill: PALE, a });
  text('DONE?', cx + cw * .22, cy + chh * .16, { size: 2.8, align: 'center', fill: RED, a: a * press });
  text('JUST HIT DELETE AND YOU ARE DONE?', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('NO — NOT THAT EASY', cw / 2, chh * .84, { size: 3.2, align: 'center', fill: RED, a });
  chip('DELETED ≠ DESTROYED', fs(3), fs(4.5), { size: 3, a });
}
function sNotebook(P) {
  const a = win(P, at('notebook', 0), at('notebook', .25), at('index', 0), at('index', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .42, cy = chh * .5;
  for (let i = 0; i < 5; i++) page(cx + i * fs(.7), cy + i * fs(.7), cw * .34, chh * .44, GREY, a * .8);
  text('10 PAGES', cx, cy - chh * .3, { size: 2.8, align: 'center', fill: PALE, a });
  const burn = ramp(P, at('notebook', .4), at('notebook', .8));
  page(cw * .78, chh * .44, cw * .18, chh * .26, AMBER, a * burn);
  flame(cw * .78, chh * .62, fs(2.4), a * burn);
  text('PAGE 5: BURN IT', cw * .78, chh * .76, { size: 2.5, align: 'center', fill: AMBER, a: a * burn });
  text('IN THE REAL WORLD, BURN THE PAGE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('A DISK HAS MILLIONS OF PAGES', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE NOTEBOOK ANALOGY', fs(3), fs(4.5), { size: 3, a });
}
function sIndex(P) {
  const a = win(P, at('index', 0), at('index', .25), at('reference', 0), at('reference', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const ix = cw * .3, iy = chh * .5;
  page(ix, iy, cw * .36, chh * .52, GLOW, a);
  text('PAGE 1: INDEX', ix, iy - chh * .2, { size: 2.6, align: 'center', fill: GLOW, a });
  const rows = ['WIKILEAKS → P.2', 'GOLDMAN SACHS → P.3', 'HOLIDAY PICS → P.5', 'CONTACTS → P.7'];
  rows.forEach((s, i) => {
    const t = ramp(P, at('index', .2 + i * .14), at('index', .4 + i * .14)); if (t <= 0) return;
    text(s, ix, iy - chh * .1 + i * fs(3.2), { size: 2.3, align: 'center', fill: PALE, a: a * t });
  });
  const docs = ramp(P, at('index', .4), at('index', .8));
  [[.68, .34, 'P.2'], [.84, .5, 'P.3'], [.68, .66, 'P.5']].forEach(p => {
    page(cw * p[0], chh * p[1], cw * .16, chh * .2, GREY, a * docs);
    text(p[2], cw * p[0], chh * p[1] + fs(.8), { size: 2.4, align: 'center', fill: GREY, a: a * docs });
  });
  text('PAGE 1 POINTS TO THE DOCUMENTS', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HOW A DISK STORES DATA', fs(3), fs(4.5), { size: 3, a });
}
function sReference(P) {
  const a = win(P, at('reference', 0), at('reference', .25), at('recover', 0), at('recover', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const ix = cw * .3, iy = chh * .5;
  page(ix, iy, cw * .36, chh * .52, GLOW, a);
  text('PAGE 1: INDEX', ix, iy - chh * .2, { size: 2.6, align: 'center', fill: GLOW, a });
  const gone = ramp(P, at('reference', .3), at('reference', .65));
  const rows = [['WIKILEAKS → P.2', 1], ['GOLDMAN SACHS → P.3', 1 - gone], ['HOLIDAY PICS → P.5', 1]];
  rows.forEach((row, i) => text(row[0], ix, iy - chh * .08 + i * fs(3.4), { size: 2.3, align: 'center', fill: PALE, a: a * row[1] }));
  const px = cw * .72, py = chh * .5;
  page(px, py, cw * .3, chh * .44, AMBER, a);
  text('PAGE 3', px, py - chh * .14, { size: 2.6, align: 'center', fill: AMBER, a });
  lines(px, py - chh * .05, cw * .22, 5, PALE, a, 7);
  text('STILL READABLE', px, py + chh * .3, { size: 2.6, align: 'center', fill: AMBER, a });
  text('ONLY THE INDEX LINE IS REMOVED', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DELETE REMOVES THE REFERENCE', fs(3), fs(4.5), { size: 3, a });
}
function sRecover(P) {
  const a = win(P, at('recover', 0), at('recover', .25), at('eraser', 0), at('eraser', .25)); if (a <= 0) return;
  bg('#141018', DEEP);
  disk(cw * .3, chh * .5, fs(7), a);
  const scan = ramp(P, at('recover', .2), at('recover', .75));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .3, chh * .5); ctx.lineTo(cw * .3 + Math.cos(scan * 6.28) * fs(7), chh * .5 + Math.sin(scan * 6.28) * fs(7)); ctx.stroke(); ctx.globalAlpha = 1;
  const found = ramp(P, at('recover', .55), at('recover', .85));
  page(cw * .72, chh * .5, cw * .28, chh * .4, RED, a * found);
  lines(cw * .72, chh * .38, cw * .2, 5, PALE, a * found, 7);
  text('RECOVERED', cw * .72, chh * .78, { size: 2.7, align: 'center', fill: RED, a: a * found });
  text('SPECIALIZED SOFTWARE READS IT BACK', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('DELETED FILES COME BACK', fs(3), fs(4.5), { size: 3, a });
}
function sEraser(P) {
  const a = win(P, at('eraser', 0), at('eraser', .25), at('traces', 0), at('traces', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const steps = [['1', 'OPEN THE PAGE'], ['2', 'ERASE THE ARTICLE'], ['3', 'DELETE THE INDEX LINE']];
  steps.forEach((s, i) => {
    const t = ramp(P, at('eraser', .15 + i * .2), at('eraser', .35 + i * .2)); if (t <= 0) return;
    const x = cw * (.22 + i * .28), y = chh * .5;
    ring(x, y, fs(4.6), GREEN, 2.5, a * t);
    text(s[0], x, y + fs(1.4), { size: 4.4, align: 'center', fill: PALE, a: a * t });
    text(s[1], x, y + fs(8.4), { size: 2.2, align: 'center', fill: GREY, a: a * t });
    if (i < 2) text('→', x + cw * .14, y + fs(1.2), { size: 4, align: 'center', fill: GLOW, a: a * t });
  });
  text('CONTENT FIRST, POINTER LAST', cw / 2, chh * .18, { size: 3, align: 'center', fill: GREEN, a });
  chip('THE SECURE ORDER', fs(3), fs(4.5), { size: 3, a });
}
function sTraces(P) {
  const a = win(P, at('traces', 0), at('traces', .25), at('overwrite', 0), at('overwrite', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .52;
  page(cx, cy, cw * .52, chh * .5, GREY, a);
  const fade = 1 - ramp(P, at('traces', .25), at('traces', .7)) * .75;
  lines(cx, cy - chh * .14, cw * .4, 6, PALE, a * fade, 99);
  const ghost = ramp(P, at('traces', .55), at('traces', .9));
  lines(cx, cy - chh * .14, cw * .4, 6, AMBER, a * ghost * .5, 99);
  text('ERASED — BUT READABLE IN PART', cx, cy + chh * .34, { size: 2.7, align: 'center', fill: AMBER, a: a * ghost });
  text('PENCIL PRESSURE LEAVES TRACES', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ERASING IS NOT ENOUGH', fs(3), fs(4.5), { size: 3, a });
}
function sOverwrite(P) {
  const a = win(P, at('overwrite', 0), at('overwrite', .25), at('windows', 0), at('windows', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .52;
  page(cx, cy, cw * .52, chh * .5, GREEN, a);
  const passes = ramp(P, at('overwrite', .2), at('overwrite', .85));
  const n = Math.floor(passes * 3);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('overwrite', .2 + i * .2), at('overwrite', .4 + i * .2)); if (t <= 0) continue;
    const r = rng(1000 + i * 17);
    ctx.globalAlpha = a * t * .8; ctx.fillStyle = GLOW;
    for (let j = 0; j < 26; j++) ctx.fillRect(cx - cw * .22 + r() * cw * .44, cy - chh * .18 + r() * chh * .36, fs(1.2), fs(.5));
    ctx.globalAlpha = 1;
  }
  text('OVERWRITE ×' + Math.max(1, n), cx, cy + chh * .34, { size: 3, align: 'center', fill: GREEN, a });
  text('RANDOM DATA OVER THE OLD DATA', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('REPEATED, IT BECOMES UNTRACEABLE', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GREY, a });
  chip('OVERWRITE, MULTIPLE TIMES', fs(3), fs(4.5), { size: 3, a });
}
function sWindows(P) {
  const a = win(P, at('windows', 0), at('windows', .25), at('macfree', 0), at('macfree', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  page(cw * .28, chh * .5, cw * .24, chh * .34, PALE, a);
  lines(cw * .28, chh * .4, cw * .16, 4, GREY, a);
  text('FILE', cw * .28, chh * .74, { size: 2.4, align: 'center', fill: GREY, a });
  const sel = ramp(P, at('windows', .35), at('windows', .6)) > .5 ? 1 : -1;
  menu(cw * .5, chh * .34, cw * .38, ['OPEN', 'FILE SHREDDER → SECURE DELETE', 'DELETE'], sel, a);
  const done = ramp(P, at('windows', .65), at('windows', .9));
  text('CONFIRM — AND IT GOES', cw * .69, chh * .66, { size: 2.6, align: 'center', fill: GREEN, a: a * done });
  text('WINDOWS: FILE SHREDDER', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('RIGHT-CLICK TO SHRED', fs(3), fs(4.5), { size: 3, a });
}
function sMacfree(P) {
  const a = win(P, at('macfree', 0), at('macfree', .25), at('mactrash', 0), at('mactrash', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  disk(cw * .3, chh * .5, fs(6.5), a);
  const wipe = ramp(P, at('macfree', .3), at('macfree', .85));
  ctx.globalAlpha = a * wipe; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cw * .3, chh * .5, fs(6.5), -Math.PI / 2, -Math.PI / 2 + wipe * 6.28); ctx.stroke(); ctx.globalAlpha = 1;
  const opts = ['FAST', 'SECURE', 'MOST SECURE'];
  opts.forEach((s, i) => {
    const t = ramp(P, at('macfree', .2 + i * .15), at('macfree', .4 + i * .15)); if (t <= 0) return;
    const y = chh * (.38 + i * .14);
    checkbox(cw * .58, y, fs(1.6), i === 2, i === 2 ? GREEN : GREY, a * t);
    text(s, cw * .58 + fs(2.4), y + fs(1.3), { size: 2.4, align: 'left', fill: i === 2 ? GREEN : PALE, a: a * t });
  });
  text('MAC: ERASE FREE SPACE', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('TIME AGAINST SECURITY — GET A COFFEE', cw / 2, chh * .86, { size: 2.5, align: 'center', fill: GREY, a });
  chip('DISK UTILITY DOES THE OLD DATA', fs(3), fs(4.5), { size: 3, a });
}
function sMactrash(P) {
  const a = win(P, at('mactrash', 0), at('mactrash', .25), at('linux', 0), at('linux', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  trash(cw * .32, chh * .52, fs(5), GLOW, a);
  const tick = ramp(P, at('mactrash', .3), at('mactrash', .6));
  checkbox(cw * .56, chh * .44, fs(2), tick > .5, GREEN, a);
  text('EMPTY TRASH SECURELY', cw * .56 + fs(3), chh * .44 + fs(1.6), { size: 2.5, align: 'left', fill: PALE, a });
  text('FINDER PREFERENCES → ADVANCED', cw * .56 + fs(3), chh * .44 + fs(4.4), { size: 2.2, align: 'left', fill: GREY, a });
  text('EVERY FUTURE DELETION, SECURE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('SLOWER — UNTICK FOR BIG MEDIA', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('SET IT ONCE', fs(3), fs(4.5), { size: 3, a });
}
function sLinux(P) {
  const a = win(P, at('linux', 0), at('linux', .25), at('nautilus', 0), at('nautilus', .25)); if (a <= 0) return;
  bg('#0c1410', DEEP);
  const cx = cw * .5, cy = chh * .5;
  ctx.globalAlpha = a; ctx.fillStyle = '#101c14'; ctx.fillRect(cx - cw * .34, cy - chh * .24, cw * .68, chh * .48);
  ctx.strokeStyle = GREEN; ctx.lineWidth = 2; ctx.strokeRect(cx - cw * .34, cy - chh * .24, cw * .68, chh * .48); ctx.globalAlpha = 1;
  const t1 = ramp(P, at('linux', .2), at('linux', .45)), t2 = ramp(P, at('linux', .45), at('linux', .7));
  text('$ shred  (built in)', cx - cw * .28, cy - chh * .08, { size: 2.7, align: 'left', fill: GREEN, a: a * t1 });
  text('$ wipe  (a little more secure)', cx - cw * .28, cy + chh * .06, { size: 2.7, align: 'left', fill: GREEN, a: a * t2 });
  text('NO GRAPHICAL TOOL ON UBUNTU', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('COMMAND LINE ONLY', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('SHRED AND WIPE', fs(3), fs(4.5), { size: 3, a });
}
function sNautilus(P) {
  const a = win(P, at('nautilus', 0), at('nautilus', .25), at('quiet', 0), at('quiet', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .48;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cx - cw * .32, cy - chh * .22, cw * .64, chh * .44);
  ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.strokeRect(cx - cw * .32, cy - chh * .22, cw * .64, chh * .44); ctx.globalAlpha = 1;
  text('NAUTILUS ACTIONS', cx, cy - chh * .13, { size: 2.8, align: 'center', fill: GLOW, a });
  const t = ramp(P, at('nautilus', .3), at('nautilus', .65));
  text('CONTEXT LABEL: DELETE FILE SECURELY', cx, cy - chh * .02, { size: 2.3, align: 'center', fill: PALE, a: a * t });
  text('PATH: wipe   PARAMETERS: -rf %M', cx, cy + chh * .08, { size: 2.3, align: 'center', fill: PALE, a: a * t });
  text('APPEARS FOR: BOTH (FILES + FOLDERS)', cx, cy + chh * .18, { size: 2.3, align: 'center', fill: PALE, a: a * t });
  text('ADD WIPE TO THE RIGHT-CLICK MENU', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('SAVE, THEN LOG OUT AND BACK IN', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('A MENU ENTRY OF YOUR OWN', fs(3), fs(4.5), { size: 3, a });
}
function sQuiet(P) {
  const a = ramp(P, at('quiet', 0), at('quiet', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const gone = ramp(P, at('quiet', .3), at('quiet', .85));
  page(cw * .36, chh * .5, cw * .26, chh * .38, PALE, a * (1 - gone));
  lines(cw * .36, chh * .4, cw * .18, 4, GREY, a * (1 - gone));
  menu(cw * .56, chh * .36, cw * .36, ['OPEN', 'DELETE FILE SECURELY'], 1, a * (1 - gone * .5));
  text('NO FEEDBACK · NO NOTICE', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('WHEN THE ICON DISAPPEARS, IT IS GONE', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREEN, a: a * gone });
  chip('WIPED QUIETLY, REALLY GONE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sDelete(P); sNotebook(P); sIndex(P); sReference(P); sRecover(P); sEraser(P); sTraces(P); sOverwrite(P); sWindows(P); sMacfree(P); sMactrash(P); sLinux(P); sNautilus(P); sQuiet(P); paperTop(.6); });
