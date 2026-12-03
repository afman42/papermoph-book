/* story.js — Palestine Speaks, Introduction "Between Us, Bread and Salt": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141a22', OLIVE = '#6b7c4a', TERRA = '#b5502e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function psBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function psFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function psBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function psArrow(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  const ang = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath(); ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - Math.cos(ang - .5) * fs(1.6), y2 - Math.sin(ang - .5) * fs(1.6));
  ctx.lineTo(x2 - Math.cos(ang + .5) * fs(1.6), y2 - Math.sin(ang + .5) * fs(1.6));
  ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.globalAlpha = 1;
}
function psTree(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = '#5a4a38'; ctx.lineWidth = Math.max(2, s * .18); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * 1.1); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y - s * 1.6, s * .85, OLIVE, a); dot(x - s * .6, y - s * 1.2, s * .55, OLIVE, a * .85); dot(x + s * .6, y - s * 1.2, s * .55, OLIVE, a * .85);
}
function psHouse(x, y, w, h, a) {
  psBox(x, y, w, h, SAND, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - fs(.6), y); ctx.lineTo(x + w / 2, y - h * .55); ctx.lineTo(x + w + fs(.6), y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psBox(x + w * .38, y + h * .42, w * .24, h * .58, '#5a4a38', a);
}
function psWall(x, y, w, h, a) {
  psBox(x, y, w, h, STONE, a);
  ctx.globalAlpha = a * .55; ctx.strokeStyle = DEEP; ctx.lineWidth = 1.5; ctx.beginPath();
  for (let i = 1; i < 6; i++) { ctx.moveTo(x + w * i / 6, y); ctx.lineTo(x + w * i / 6, y + h); }
  ctx.moveTo(x, y + h * .5); ctx.lineTo(x + w, y + h * .5); ctx.stroke(); ctx.globalAlpha = 1;
}
function psDome(x, y, s, a) {
  psBox(x - s * 1.5, y, s * 3, s * 1.6, SAND, a);
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.arc(x, y, s * 1.1, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - s * 1.1); ctx.lineTo(x, y - s * 1.6); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y - s * 1.7, fs(.6), TERRA, a);
}

function sWall(P) {
  const a = win(P, at('wall', 0), at('wall', .25), at('checkpoint', 0), at('checkpoint', .25)); if (a <= 0) return;
  psBg('#2a3644', DEEP);
  psBox(0, chh * .78, cw, chh * .22, '#3d4a35', a);
  const rise = ramp(P, at('wall', .15), at('wall', .85));
  psWall(cw * .18, chh * (.78 - .42 * rise), cw * .64, chh * .42 * rise + fs(.5), a);
  psTree(cw * .12, chh * .8, fs(3), a); psTree(cw * .88, chh * .8, fs(3.4), a); psTree(cw * .3, chh * .82, fs(2.2), a * .9);
  text('JERUSALEM', cw * .12, chh * .92, { size: 2.6, align: 'center', fill: PALE, a });
  text('BETHLEHEM', cw * .88, chh * .92, { size: 2.6, align: 'center', fill: PALE, a });
  chip('TWENTY-SIX FEET OF CONCRETE', fs(3), fs(4.5), { size: 3, a });
}
function sCheckpoint(P) {
  const a = win(P, at('checkpoint', 0), at('checkpoint', .25), at('bethlehem', 0), at('bethlehem', .25)); if (a <= 0) return;
  psBg('#1c2530', DEEP);
  psBox(cw * .08, chh * .22, cw * .84, fs(1.2), STONE, a);
  for (let i = 0; i < 4; i++) psBox(cw * (.14 + i * .2), chh * .22, fs(1), chh * .34, STONE, a * .8);
  const walk = ramp(P, at('checkpoint', .2), at('checkpoint', .9));
  psFigure(cw * (.12 + .62 * walk), chh * .78, fs(2.6), TERRA, a);
  psFigure(cw * (.2 + .62 * walk), chh * .78, fs(2.6), PALE, a * .9);
  psFigure(cw * .5, chh * .3, fs(1.6), RED, a);
  ring(cw * .82, chh * .62, fs(3), SKYBLUE, 2.5, a);
  text('THUMBPRINT · ID · TURNSTILE', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: PALE, a });
  chip('CHECKPOINT 300', fs(3), fs(4.5), { size: 3, a });
}
function sBethlehem(P) {
  const a = win(P, at('bethlehem', 0), at('bethlehem', .25), at('outsiders', 0), at('outsiders', .25)); if (a <= 0) return;
  psBg('#3a4a3a', DEEP);
  psWall(cw * .55, chh * .2, cw * .4, chh * .55, a);
  const cols = [TERRA, SKYBLUE, OLIVE, RED];
  for (let i = 0; i < 4; i++) psBox(cw * (.6 + i * .08), chh * (.35 + (i % 2) * .12), fs(2.2), fs(2.2), cols[i], a * .85);
  psHouse(cw * .08, chh * .55, cw * .18, chh * .2, a); psHouse(cw * .3, chh * .6, cw * .15, chh * .16, a);
  psFigure(cw * .22, chh * .88, fs(2.4), PALE, a); psFigure(cw * .34, chh * .88, fs(2.4), TERRA, a); psFigure(cw * .46, chh * .88, fs(2.4), SKYBLUE, a);
  text('TAXIS · VENDORS · COFFEE', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: PALE, a });
  chip('PULSING WITH LIFE', fs(3), fs(4.5), { size: 3, a });
}
function sOutsiders(P) {
  const a = win(P, at('outsiders', 0), at('outsiders', .25), at('mundane', 0), at('mundane', .25)); if (a <= 0) return;
  psBg('#33473d', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = SAND; ctx.lineWidth = 3; ctx.setLineDash([fs(1.2), fs(1)]); ctx.beginPath();
  ctx.moveTo(cw * .08, chh * .82); ctx.lineTo(cw * .4, chh * .55); ctx.lineTo(cw * .62, chh * .68); ctx.lineTo(cw * .9, chh * .4); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  const go = ramp(P, at('outsiders', .2), at('outsiders', .9));
  psFigure(cw * (.1 + .5 * go), chh * (.8 - .18 * go), fs(2.8), TERRA, a);
  psFigure(cw * (.16 + .5 * go), chh * (.8 - .18 * go), fs(2.8), SKYBLUE, a);
  psTree(cw * .78, chh * .5, fs(3), a); psHouse(cw * .8, chh * .62, cw * .14, chh * .14, a);
  text('WALKING TRIPS · 2009', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('OUTSIDERS LEARNING TO LISTEN', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: SAND, a });
  chip('CATE + MATEO', fs(3), fs(4.5), { size: 3, a });
}
function sMundane(P) {
  const a = win(P, at('mundane', 0), at('mundane', .25), at('workday', 0), at('workday', .25)); if (a <= 0) return;
  psBg('#2c3542', DEEP);
  const labels = ['WORK', 'SCHOOL', 'WEDDINGS'];
  const cols = [SKYBLUE, OLIVE, TERRA];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('mundane', .15 + i * .15), at('mundane', .4 + i * .15)); if (t <= 0) continue;
    const x = cw * (.1 + i * .28);
    psBox(x, chh * .34, cw * .22, chh * .3, '#232f3d', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = cols[i]; ctx.lineWidth = 2; ctx.strokeRect(x, chh * .34, cw * .22, chh * .3); ctx.globalAlpha = 1;
    text(labels[i], x + cw * .11, chh * .52, { size: 2.8, align: 'center', fill: PALE, a: a * t });
  }
  const squeeze = ramp(P, at('mundane', .55), at('mundane', .9));
  psWall(cw * .05, chh * (.68 - .08 * squeeze), cw * .9, fs(1.6), a * squeeze);
  text('HOPE BESIDE DESPAIR', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('ABUSE IN MUNDANE DETAILS', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('EVERYDAY LIFE, INTERRUPTED', fs(3), fs(4.5), { size: 3, a });
}
function sWorkday(P) {
  const a = win(P, at('workday', 0), at('workday', .25), at('gaza', 0), at('gaza', .25)); if (a <= 0) return;
  psBg('#141c26', DEEP);
  ring(cw * .5, chh * .34, fs(6), PALE, 2.5, a);
  const sweep = ramp(P, at('workday', .2), at('workday', .9));
  const ang = -Math.PI / 2 + sweep * Math.PI * 1.4;
  psArrow(cw * .5, chh * .34, cw * .5 + Math.cos(ang) * fs(4.5), chh * .34 + Math.sin(ang) * fs(4.5), TERRA, a, 3);
  text('1 A.M.', cw * .5, chh * .52, { size: 3, align: 'center', fill: PALE, a });
  for (let i = 0; i < 6; i++) psFigure(cw * (.18 + i * .13), chh * .82, fs(2), i % 2 ? PALE : SKYBLUE, a);
  psBox(cw * .08, chh * .6, cw * .84, fs(1.2), STONE, a);
  text('500 CHECKPOINTS · PERMITS · NIGHT ARRESTS', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: SAND, a });
  chip('THE WORKDAY QUEUE', fs(3), fs(4.5), { size: 3, a });
}
function sGaza(P) {
  const a = win(P, at('gaza', 0), at('gaza', .25), at('resilience', 0), at('resilience', .25)); if (a <= 0) return;
  psBg('#1a2432', DEEP);
  psBox(cw * .1, chh * .3, cw * .8, chh * .42, '#24303e', a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .1, chh * .3, cw * .8, chh * .42); ctx.globalAlpha = 1;
  psBox(0, chh * .72, cw, chh * .28, SKYBLUE, a * .55);
  const years = ['2008', '2012', '2014'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('gaza', .2 + i * .18), at('gaza', .42 + i * .18)); if (t <= 0) continue;
    dot(cw * (.28 + i * .22), chh * .48, fs(1.8), RED, a * t);
    text(years[i], cw * (.28 + i * .22), chh * .6, { size: 2.6, align: 'center', fill: PALE, a: a * t });
  }
  text('SEALED · BLOCKADED · AID-DEPENDENT', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: PALE, a });
  chip('GAZA', fs(3), fs(4.5), { size: 3, a });
}
function sResilience(P) {
  const a = win(P, at('resilience', 0), at('resilience', .25), at('muhanned', 0), at('muhanned', .25)); if (a <= 0) return;
  psBg('#3d4a35', DEEP);
  psBox(cw * .18, chh * .58, cw * .64, fs(1.6), '#5a4a38', a);
  const grow = ramp(P, at('resilience', .2), at('resilience', .9));
  for (let i = 0; i < 5; i++) {
    const x = cw * (.24 + i * .13);
    psFigure(x, chh * .58, fs(2.2), [TERRA, PALE, SKYBLUE, OLIVE, PALE][i], a * grow);
    dot(x + fs(1.5), chh * .56, fs(.9), SAND, a * grow);
  }
  psBox(cw * .42, chh * .3, cw * .16, chh * .16, PALE, a);
  text('95%+', cw * .5, chh * .4, { size: 3.2, align: 'center', fill: DEEP, a });
  text('LITERACY · FAMILY MEALS · WEDDINGS', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: PALE, a });
  chip('LIFE GOES ON', fs(3), fs(4.5), { size: 3, a });
}
function sMuhanned(P) {
  const a = win(P, at('muhanned', 0), at('muhanned', .25), at('breadsalt', 0), at('breadsalt', .25)); if (a <= 0) return;
  psBg('#2c3542', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .15, chh * .85); ctx.lineTo(cw * .4, chh * .6); ctx.lineTo(cw * .62, chh * .6); ctx.lineTo(cw * .62, chh * .38); ctx.stroke(); ctx.globalAlpha = 1;
  psHouse(cw * .66, chh * .3, cw * .2, chh * .2, a);
  const up = ramp(P, at('muhanned', .2), at('muhanned', .9));
  psFigure(cw * (.16 + .44 * up), chh * (.82 - .34 * up), fs(2.6), TERRA, a);
  dot(cw * .76, chh * .66, fs(1.1), '#e8a0b4', a); dot(cw * .8, chh * .66, fs(1.1), '#e8a0b4', a);
  dot(cw * .86, chh * .8, fs(.8), PALE, a); dot(cw * .9, chh * .76, fs(.6), PALE, a);
  text('AL-AZZAH CAMP · JANUARY 2011', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: PALE, a });
  chip('PINK SLIPPERS + COFFEE', fs(3), fs(4.5), { size: 3, a });
}
function sBreadsalt(P) {
  const a = win(P, at('breadsalt', 0), at('breadsalt', .25), at('chorus', 0), at('chorus', .25)); if (a <= 0) return;
  psBg('#3a2f28', DEEP);
  psBox(cw * .12, chh * .6, cw * .76, fs(1.8), '#5a4a38', a);
  const serve = ramp(P, at('breadsalt', .2), at('breadsalt', .9));
  ctx.globalAlpha = a * serve; ctx.fillStyle = SAND; ctx.beginPath(); ctx.ellipse(cw * .38, chh * .56, fs(4.5), fs(1.8), 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  dot(cw * .56, chh * .56, fs(1.4), PALE, a * serve); dot(cw * .64, chh * .56, fs(1.1), PALE, a * serve);
  psFigure(cw * .2, chh * .6, fs(2.4), TERRA, a); psFigure(cw * .8, chh * .6, fs(2.4), SKYBLUE, a);
  text('BEYNATNA KHUBZ WAH MILAH', cw / 2, chh * .28, { size: 3, align: 'center', fill: PALE, a });
  text('BETWEEN US, BREAD AND SALT', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: SAND, a });
  chip('A FOUNDATION FOR FRIENDSHIP', fs(3), fs(4.5), { size: 3, a });
}
function sChorus(P) {
  const a = win(P, at('chorus', 0), at('chorus', .25), at('settlers', 0), at('settlers', .25)); if (a <= 0) return;
  psBg('#24303e', DEEP);
  const r = rng(42);
  for (let i = 0; i < 24; i++) {
    const t = ramp(P, at('chorus', .1 + i * .025), at('chorus', .25 + i * .025)); if (t <= 0) continue;
    dot(cw * (.12 + r() * .76), chh * (.3 + r() * .42), fs(.9), i < 16 ? TERRA : STONE, a * t);
  }
  text('70 PEOPLE · 100+ INTERVIEWS', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('16 STORIES CHOSEN', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: SAND, a });
  chip('A CHORUS OF VOICES', fs(3), fs(4.5), { size: 3, a });
}
function sSettlers(P) {
  const a = win(P, at('settlers', 0), at('settlers', .25), at('light', 0), at('light', .25)); if (a <= 0) return;
  psBg('#2c3542', DEEP);
  psHouse(cw * .14, chh * .48, cw * .2, chh * .22, a);
  psFigure(cw * .24, chh * .48, fs(2.4), SKYBLUE, a);
  text('AMIAD COHEN', cw * .24, chh * .8, { size: 2.6, align: 'center', fill: PALE, a });
  text('SETTLER', cw * .24, chh * .86, { size: 2.3, align: 'center', fill: STONE, a });
  psFigure(cw * .72, chh * .72, fs(2.8), TERRA, a);
  psArrow(cw * .72, chh * .55, cw * .72, chh * .42, TERRA, a, 3);
  text('TALI SHAPIRO', cw * .72, chh * .8, { size: 2.6, align: 'center', fill: PALE, a });
  text('ACTIVIST', cw * .72, chh * .86, { size: 2.3, align: 'center', fill: STONE, a });
  text('TWO ISRAELI NARRATORS', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  chip('SPEAKING ONLY FOR THEMSELVES', fs(3), fs(4.5), { size: 3, a });
}
function sLight(P) {
  const a = ramp(P, at('light', 0), at('light', .3)); if (a <= 0) return;
  psBg('#141c26', '#0d1512');
  const glow = ramp(P, at('light', .2), at('light', .9));
  dot(cw * .5, chh * .48, fs(3 + 5 * glow), SAND, a * .35);
  dot(cw * .5, chh * .48, fs(2.4), PALE, a);
  psTree(cw * .22, chh * .82, fs(3), a); psTree(cw * .78, chh * .82, fs(3), a);
  psHouse(cw * .4, chh * .66, cw * .2, chh * .16, a);
  text('DARKNESS — AND LIGHT', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: PALE, a });
  text('REFLECTED BACK OUT', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: SAND, a });
}

scrollStory(P => {
  sWall(P); sCheckpoint(P); sBethlehem(P); sOutsiders(P); sMundane(P); sWorkday(P);
  sGaza(P); sResilience(P); sMuhanned(P); sBreadsalt(P); sChorus(P); sSettlers(P); sLight(P);
  paperTop(.6);
});
