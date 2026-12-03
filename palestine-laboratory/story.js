/* story.js — The Palestine Laboratory, Introduction: one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#10161f', STEEL = '#7d9bb3', SIGNAL = '#c0392b', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function plBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function plBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function plFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function plHouse(x, y, w, h, col, a) {
  plBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = STEEL; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function plLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function plDrone(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 2.2, y - s * .18, s * 4.4, s * .36);
  ctx.fillRect(x - s * .4, y - s * .55, s * .8, s * .8);
  ctx.fillRect(x - s * .18, y + s * .2, s * .36, s * .5); ctx.globalAlpha = 1;
  dot(x, y + s * .85, s * .22, SIGNAL, a);
}
function plPhone(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  dot(x + w / 2, y + h * .42, w * .16, STEEL, a);
}

function sRoots(P) {
  const a = win(P, at('roots', 0), at('roots', .25), at('visiting', 0), at('visiting', .25)); if (a <= 0) return;
  plBg('#e9e2cf', SAND);
  plHouse(cw * .2, chh * .5, cw * .26, chh * .26, PALE, a);
  plHouse(cw * .56, chh * .56, cw * .2, chh * .2, PALE, a * .8);
  const fly = ramp(P, at('roots', .25), at('roots', .85));
  const px = lerp(cw * .14, cw * .72, fly), py = lerp(chh * .3, chh * .24, fly);
  plLine(cw * .14, chh * .3, px, py, STEEL, a * .6, 2);
  dot(px, py, fs(1.2), STEEL, a);
  plFigure(cw * .34, chh * .88, fs(2.2), STEEL, a); plFigure(cw * .42, chh * .88, fs(1.6), SIGNAL, a);
  text('MELBOURNE · A LIBERAL ZIONIST HOME', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('GRANDPARENTS FLED EUROPE, 1939', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('ROOTS', fs(3), fs(4.5), { size: 3, a });
}
function sVisiting(P) {
  const a = win(P, at('visiting', 0), at('visiting', .25), at('apartheid', 0), at('apartheid', .25)); if (a <= 0) return;
  plBg('#dfe4e6', SAND);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('visiting', .15 + i * .1), at('visiting', .3 + i * .1)); if (t <= 0) continue;
    plHouse(cw * (.1 + i * .17), chh * .6, cw * .12, chh * .18 * t, PALE, a * t);
  }
  plBox(cw * .42, chh * .3, cw * .03, chh * .3, STEEL, a);
  plLine(cw * .435, chh * .3, cw * .56, chh * .3, STEEL, a, 2);
  plBox(cw * .5, chh * .3, cw * .06, chh * .04, SIGNAL, a);
  plFigure(cw * .7, chh * .88, fs(2.2), STEEL, a);
  text('FIRST TRIP 2005 · SHEIKH JARRAH 2016–2020', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('ILLUSIONS FALL AWAY', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('THE VISITS', fs(3), fs(4.5), { size: 3, a });
}
function sApartheid(P) {
  const a = win(P, at('apartheid', 0), at('apartheid', .25), at('censor', 0), at('censor', .25)); if (a <= 0) return;
  plBg(PALE, SAND);
  const dx = cw * .3, dy = chh * .26, dw = cw * .4, dh = chh * .46;
  plBox(dx, dy, dw, dh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(dx, dy, dw, dh); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('apartheid', .2 + i * .1), at('apartheid', .35 + i * .1)); if (t <= 0) continue;
    plBox(dx + fs(2), dy + fs(3) + i * fs(3.2), dw - fs(4), fs(1.2), STEEL, a * t * .8);
  }
  const stamp = ramp(P, at('apartheid', .55), at('apartheid', .8));
  ctx.globalAlpha = a * stamp; ctx.strokeStyle = SIGNAL; ctx.lineWidth = 3; ctx.strokeRect(dx + dw * .18, dy + dh * .55, dw * .64, dh * .3); ctx.globalAlpha = 1;
  text('APARTHEID', dx + dw * .5, dy + dh * .78, { size: 3.4, align: 'center', fill: SIGNAL, a: a * stamp });
  text("B'TSELEM · 2021", cw / 2, chh * .17, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('HRW AND AMNESTY FOLLOWED', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('THE VERDICT', fs(3), fs(4.5), { size: 3, a });
}
function sCensor(P) {
  const a = win(P, at('censor', 0), at('censor', .25), at('silenced', 0), at('silenced', .25)); if (a <= 0) return;
  plBg('#d9dfe6', SAND);
  const dx = cw * .22, dy = chh * .24, dw = cw * .5, dh = chh * .5;
  plBox(dx, dy, dw, dh, '#ffffff', a);
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('censor', .15 + i * .08), at('censor', .28 + i * .08)); if (t <= 0) continue;
    if (i % 3 === 1) plBox(dx + fs(2), dy + fs(3) + i * fs(3), dw * .6, fs(1.6), DEEP, a * t);
    else plBox(dx + fs(2), dy + fs(3) + i * fs(3), dw - fs(4), fs(1.1), STONE, a * t * .8);
  }
  plFigure(cw * .84, chh * .86, fs(2.4), STEEL, a);
  text('EVERY STORY PASSES THE CENSOR', cw / 2, chh * .15, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('THEN: A JOB AT NSO GROUP', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('THE MILITARY CENSOR', fs(3), fs(4.5), { size: 3, a });
}
function sSilenced(P) {
  const a = win(P, at('silenced', 0), at('silenced', .25), at('flag', 0), at('flag', .25)); if (a <= 0) return;
  plBg('#e6e0d0', SAND);
  const bx = cw * .14, by = chh * .3, bw = cw * .72, bh = chh * .34;
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh); ctx.globalAlpha = 1;
  const fill = ramp(P, at('silenced', .25), at('silenced', .8));
  plBox(bx, by, bw * .98 * fill, bh, STEEL, a * .55);
  plBox(bx + bw * .98 * fill, by, bw * .02 * fill, bh, SIGNAL, a);
  text('OPINION PAGES, 1970–2020', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('PALESTINIAN VOICES: UNDER 2%', cw / 2, chh * .78, { size: 2.8, align: 'center', fill: SIGNAL, a });
  text('TALKED ABOUT, NOT HEARD', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: STEEL, a });
  chip('SILENCED', fs(3), fs(4.5), { size: 3, a });
}
function sFlag(P) {
  const a = win(P, at('flag', 0), at('flag', .25), at('laboratory', 0), at('laboratory', .25)); if (a <= 0) return;
  plBg('#cfd6de', SAND);
  plBox(cw * .47, chh * .3, cw * .02, chh * .5, DEEP, a);
  const wave = ramp(P, at('flag', .2), at('flag', .8));
  plBox(cw * .49, chh * .3, cw * .3 * wave, chh * .07, STEEL, a);
  plBox(cw * .49, chh * .37, cw * .3 * wave, chh * .07, '#ffffff', a);
  plBox(cw * .49, chh * .44, cw * .3 * wave, chh * .07, STEEL, a);
  for (let i = 0; i < 7; i++) plFigure(cw * (.14 + i * .11), chh * .9, fs(2), DEEP, a * .85);
  text('JANUARY 6, 2021 · THE FLAG FLIES', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('"WHITE ZIONIST" — RICHARD SPENCER', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('FAR-RIGHT ADMIRATION', fs(3), fs(4.5), { size: 3, a });
}
function sLaboratory(P) {
  const a = win(P, at('laboratory', 0), at('laboratory', .25), at('workshop', 0), at('workshop', .25)); if (a <= 0) return;
  plBg('#3a4656', DEEP);
  const sx = cw * .2, sy = chh * .22, sw = cw * .6, sh = chh * .42;
  plBox(sx, sy, sw, sh, '#0a0f16', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STEEL; ctx.lineWidth = 2; ctx.strokeRect(sx, sy, sw, sh); ctx.globalAlpha = 1;
  const fly = ramp(P, at('laboratory', .2), at('laboratory', .85));
  plDrone(lerp(sx + sw * .2, sx + sw * .8, fly), sy + sh * .35, fs(1.6), STEEL, a);
  ring(sx + sw * .5, sy + sh * .72, fs(2.4), SIGNAL, 2, a);
  plLine(sx + sw * .5, sy + sh * .55, sx + sw * .5, sy + sh * .68, SIGNAL, a, 2);
  for (let i = 0; i < 5; i++) plFigure(cw * (.28 + i * .11), chh * .88, fs(1.9), PALE, a * .9);
  text('PARIS AIR SHOW · 2009', cw / 2, chh * .15, { size: 3, align: 'center', fill: PALE, a });
  text('REAL FOOTAGE, SHOWN TO GENERALS', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('BATTLE-TESTED', fs(3), fs(4.5), { size: 3, a });
}
function sWorkshop(P) {
  const a = win(P, at('workshop', 0), at('workshop', .25), at('netanyahuism', 0), at('netanyahuism', .25)); if (a <= 0) return;
  plBg('#e9e2cf', SAND);
  const tx = cw * .14, ty = chh * .52, tw = cw * .72, th = chh * .1;
  plBox(tx, ty, tw, th, '#8a6f4d', a);
  plBox(tx + fs(2), ty + th, fs(2), chh * .2, '#8a6f4d', a); plBox(tx + tw - fs(4), ty + th, fs(2), chh * .2, '#8a6f4d', a);
  const build = ramp(P, at('workshop', .2), at('workshop', .8));
  plDrone(tx + tw * .25, ty - fs(2.5) * build, fs(1.5), STEEL, a * build);
  plPhone(tx + tw * .55, ty - fs(6) * build, fs(3.4), fs(6), a * build);
  plBox(tx + tw * .78, ty - fs(3) * build, fs(4.5), fs(3), SIGNAL, a * build * .9);
  text('A WORKSHOP FOR DOMINATION', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('TESTED HERE · SOLD EVERYWHERE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('THE WORKSHOP', fs(3), fs(4.5), { size: 3, a });
}
function sNetanyahuism(P) {
  const a = win(P, at('netanyahuism', 0), at('netanyahuism', .25), at('records', 0), at('records', .25)); if (a <= 0) return;
  plBg('#dfe4e6', SAND);
  const cx = cw * .5, cy = chh * .52;
  dot(cx, cy, fs(2), SIGNAL, a);
  const reach = ramp(P, at('netanyahuism', .2), at('netanyahuism', .85));
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4 + .4;
    const ex = cx + Math.cos(ang) * cw * .34 * reach, ey = cy + Math.sin(ang) * chh * .3 * reach;
    plLine(cx, cy, ex, ey, STEEL, a * .7, 2);
    dot(ex, ey, fs(1.3), STEEL, a);
  }
  text('A WORLD MAP OF ALLIES', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"ALMOST ALL IN OUR HANDS"', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('NETANYAHUISM', fs(3), fs(4.5), { size: 3, a });
}
function sRecords(P) {
  const a = win(P, at('records', 0), at('records', .25), at('rwanda', 0), at('rwanda', .25)); if (a <= 0) return;
  plBg(PALE, SAND);
  const bars = [.45, .62, .85, 1];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('records', .15 + i * .12), at('records', .3 + i * .12)); if (t <= 0) continue;
    const h = chh * .42 * bars[i] * t;
    plBox(cw * (.18 + i * .17), chh * .8 - h, cw * .11, h, i === 3 ? SIGNAL : STEEL, a * t);
  }
  plLine(cw * .14, chh * .8, cw * .9, chh * .8, STONE, a, 2);
  text('US$11.3 BILLION · 2021', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: '#3a3a32', a });
  text('UP 55% IN TWO YEARS · TOP TEN DEALER', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('RECORD SALES', fs(3), fs(4.5), { size: 3, a });
}
function sRwanda(P) {
  const a = win(P, at('rwanda', 0), at('rwanda', .25), at('police', 0), at('police', .25)); if (a <= 0) return;
  plBg('#2a3138', DEEP);
  const ship = ramp(P, at('rwanda', .2), at('rwanda', .85));
  const px = lerp(cw * .12, cw * .62, ship), py = chh * .36;
  plLine(cw * .12, py + fs(3), px, py + fs(3), STEEL, a * .5, 2);
  ctx.globalAlpha = a; ctx.fillStyle = STEEL; ctx.beginPath();
  ctx.moveTo(px, py); ctx.lineTo(px + fs(6), py + fs(2)); ctx.lineTo(px, py + fs(4)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) plBox(cw * (.18 + i * .14), chh * .72, fs(5), fs(3.4), SIGNAL, a * .9);
  text('RWANDA · 1994', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('WEAPONS BEFORE AND DURING GENOCIDE', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('NO CONTROL', fs(3), fs(4.5), { size: 3, a });
}
function sPolice(P) {
  const a = win(P, at('police', 0), at('police', .25), at('warning', 0), at('warning', .25)); if (a <= 0) return;
  plBg('#dfe4e6', SAND);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('police', .15 + i * .1), at('police', .3 + i * .1)); if (t <= 0) continue;
    plFigure(cw * (.2 + i * .13), chh * .78, fs(2.3), STEEL, a * t);
  }
  plFigure(cw * .82, chh * .78, fs(2.3), SIGNAL, a);
  const go = ramp(P, at('police', .3), at('police', .9));
  plLine(cw * .2, chh * .5, lerp(cw * .2, cw * .8, go), chh * .5, STEEL, a * .6, 2);
  dot(lerp(cw * .2, cw * .8, go), chh * .5, fs(1.1), SIGNAL, a);
  text('1,000+ US POLICE SINCE 2004', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"THE HARVARD OF ANTITERRORISM"', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('DEADLY EXCHANGE', fs(3), fs(4.5), { size: 3, a });
}
function sWarning(P) {
  const a = ramp(P, at('warning', 0), at('warning', .3)); if (a <= 0) return;
  plBg('#232a33', DEEP);
  const spread = ramp(P, at('warning', .2), at('warning', .9));
  const cx = cw * .5, cy = chh * .52;
  dot(cx, cy, fs(2.2), SIGNAL, a);
  ring(cx, cy, fs(4 + 6 * spread), STEEL, 2, a * .7);
  ring(cx, cy, fs(8 + 10 * spread), STEEL, 2, a * .4);
  for (let i = 0; i < 10; i++) {
    const ang = i * Math.PI * 2 / 10;
    dot(cx + Math.cos(ang) * cw * .36 * spread, cy + Math.sin(ang) * chh * .3 * spread, fs(1), PALE, a * .9);
  }
  text('DESPOTISM, EASILY SHAREABLE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('52% DISSATISFIED WITH DEMOCRACY', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: SIGNAL, a });
}

scrollStory(P => {
  sRoots(P); sVisiting(P); sApartheid(P); sCensor(P); sSilenced(P); sFlag(P);
  sLaboratory(P); sWorkshop(P); sNetanyahuism(P); sRecords(P); sRwanda(P); sPolice(P);
  sWarning(P);
  paperTop(.6);
});
