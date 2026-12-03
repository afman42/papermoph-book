/* story.js — The Palestine Laboratory, ch.1 "Selling Weapons to Anybody Who Wants Them": one scene per step, drawn from P alone. */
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
function plRifle(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x, y, s * 4.2, s * .45);
  ctx.fillRect(x + s * .8, y + s * .4, s * .5, s * 1.1);
  ctx.fillRect(x + s * 2, y + s * .4, s * .55, s * .9);
  ctx.fillRect(x - s * .9, y + s * .05, s * .9, s * .7); ctx.globalAlpha = 1;
}

function sCoup(P) {
  const a = win(P, at('coup', 0), at('coup', .25), at('disappeared', 0), at('disappeared', .25)); if (a <= 0) return;
  plBg('#5a6b7d', DEEP);
  plBox(cw * .28, chh * .34, cw * .44, chh * .36, '#3a4149', a);
  plBox(cw * .42, chh * .26, cw * .16, chh * .08, '#3a4149', a);
  const blast = ramp(P, at('coup', .3), at('coup', .7));
  dot(cw * .5, chh * .45, fs(2.5) * blast, '#e8b34b', a * blast);
  ctx.globalAlpha = a * blast; ctx.strokeStyle = '#e8b34b'; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4;
    ctx.moveTo(cw * .5, chh * .45);
    ctx.lineTo(cw * .5 + Math.cos(ang) * fs(4.5) * blast, chh * .45 + Math.sin(ang) * fs(4.5) * blast);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  plFigure(cw * .14, chh * .88, fs(2), PALE, a); plFigure(cw * .86, chh * .88, fs(2), PALE, a);
  text('CHILE · SEPTEMBER 11, 1973', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('LA MONEDA BOMBED · ALLENDE DEAD', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE COUP', fs(3), fs(4.5), { size: 3, a });
}
function sDisappeared(P) {
  const a = win(P, at('disappeared', 0), at('disappeared', .25), at('embargo', 0), at('embargo', .25)); if (a <= 0) return;
  plBg('#232a33', DEEP);
  const bx = cw * .32, by = chh * .28, bw = cw * .36, bh = chh * .42;
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5; ctx.strokeRect(bx, by, bw, bh); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) plBox(bx + fs(2) + i * fs(4.6), by, fs(1), bh, STONE, a);
  const fade = ramp(P, at('disappeared', .3), at('disappeared', .85));
  plFigure(bx + bw / 2, by + bh * .9, fs(2.4), PALE, a * (1 - fade));
  text('OCTOBER 4, 1974', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('KIDNAPPED FROM PRISON · NEVER SEEN AGAIN', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: SIGNAL, a });
  chip('DAVID SILBERMAN', fs(3), fs(4.5), { size: 3, a });
}
function sEmbargo(P) {
  const a = win(P, at('embargo', 0), at('embargo', .25), at('watercannon', 0), at('watercannon', .25)); if (a <= 0) return;
  plBg('#dfe4e6', SAND);
  plBox(cw * .12, chh * .42, cw * .3, chh * .12, STEEL, a * .5);
  plLine(cw * .12, chh * .42, cw * .42, chh * .54, SIGNAL, a, 3);
  plLine(cw * .12, chh * .54, cw * .42, chh * .42, SIGNAL, a, 3);
  const go = ramp(P, at('embargo', .25), at('embargo', .85));
  plLine(cw * .56, chh * .42, lerp(cw * .56, cw * .86, go), chh * .6, STEEL, a * .7, 2.5);
  plRifle(cw * .6, chh * .56, fs(1.6), DEEP, a * go);
  plBox(cw * .58, chh * .7, fs(6), fs(3.6), SIGNAL, a * go * .9);
  text('US EMBARGO 1976 · ISRAEL FILLS THE GAP', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('A MAJOR SUPPLIER TO PINOCHET', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('THE EMBARGO', fs(3), fs(4.5), { size: 3, a });
}
function sWatercannon(P) {
  const a = win(P, at('watercannon', 0), at('watercannon', .25), at('archives', 0), at('archives', .25)); if (a <= 0) return;
  plBg('#d9dfe6', SAND);
  const tx = cw * .62, ty = chh * .5;
  plBox(tx, ty, cw * .18, chh * .15, STEEL, a); plBox(tx + cw * .18, ty + chh * .04, cw * .07, chh * .11, STEEL, a);
  dot(tx + cw * .04, ty + chh * .16, fs(1.4), DEEP, a); dot(tx + cw * .19, ty + chh * .16, fs(1.4), DEEP, a);
  const spray = ramp(P, at('watercannon', .25), at('watercannon', .8));
  for (let i = 0; i < 3; i++) {
    const sx = lerp(tx, cw * .3, spray * (1 - i * .08));
    plLine(tx, ty + fs(1), sx, ty - fs(2) + i * fs(2.4), '#4a9e5c', a * spray * .8, 3);
  }
  for (let i = 0; i < 4; i++) plFigure(cw * (.14 + i * .08), chh * .88, fs(1.9), DEEP, a);
  text('SANTIAGO · SEPTEMBER 1989', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('COLORED WATER · MADE IN KIBBUTZ BEIT ALFA', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: SIGNAL, a });
  chip('THE WATER CANNONS', fs(3), fs(4.5), { size: 3, a });
}
function sArchives(P) {
  const a = win(P, at('archives', 0), at('archives', .25), at('birth', 0), at('birth', .25)); if (a <= 0) return;
  plBg(PALE, SAND);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('archives', .12 + i * .08), at('archives', .26 + i * .08)); if (t <= 0) continue;
    plBox(cw * (.14 + (i % 3) * .24), chh * (.34 + Math.floor(i / 3) * .24), cw * .18, chh * .18, i === 4 ? '#ffffff' : STONE, a * t * .85);
    ctx.globalAlpha = a * t; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * (.14 + (i % 3) * .24), chh * (.34 + Math.floor(i / 3) * .24), cw * .18, chh * .18); ctx.globalAlpha = 1;
  }
  text('19,000 DOCUMENTS · 12 PAGES GIVEN', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('SUPREME COURT DECLINES, 2019', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('THE ARCHIVES', fs(3), fs(4.5), { size: 3, a });
}
function sBirth(P) {
  const a = win(P, at('birth', 0), at('birth', .25), at('hooked', 0), at('hooked', .25)); if (a <= 0) return;
  plBg('#e9e2cf', SAND);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('birth', .12 + i * .08), at('birth', .26 + i * .08)); if (t <= 0) continue;
    plHouse(cw * (.1 + i * .14), chh * .58, cw * .1, chh * .16 * t, PALE, a * t);
  }
  const gone = ramp(P, at('birth', .5), at('birth', .9));
  plBox(cw * .24, chh * .58, cw * .1, chh * .16, SAND, a * gone);
  plBox(cw * .52, chh * .58, cw * .1, chh * .16, SAND, a * gone);
  plFigure(cw * .8, chh * .88, fs(2), STEEL, a); plFigure(cw * .86, chh * .88, fs(1.5), STEEL, a);
  text('1948 · THE NAKBA', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('750,000 EXPELLED · 531 VILLAGES DESTROYED', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: SIGNAL, a });
  chip('BORN IN WAR', fs(3), fs(4.5), { size: 3, a });
}
function sHooked(P) {
  const a = win(P, at('hooked', 0), at('hooked', .25), at('uzi', 0), at('uzi', .25)); if (a <= 0) return;
  plBg(PALE, SAND);
  const dx = cw * .18, dy = chh * .26, dw = cw * .64, dh = chh * .46;
  plBox(dx, dy, dw, dh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(dx, dy, dw, dh); ctx.globalAlpha = 1;
  plBox(dx + fs(2), dy + fs(2.5), dw - fs(4), fs(2.4), DEEP, a * .85);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('hooked', .2 + i * .1), at('hooked', .35 + i * .1)); if (t <= 0) continue;
    plBox(dx + fs(2), dy + fs(7) + i * fs(3.4), dw - fs(4), fs(1.2), STONE, a * t * .8);
  }
  text('NEW YORK TIMES · 1986', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"HOOKED ON SELLING ARMS ABROAD"', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('TOP TEN EXPORTER', fs(3), fs(4.5), { size: 3, a });
}
function sUzi(P) {
  const a = win(P, at('uzi', 0), at('uzi', .25), at('iran', 0), at('iran', .25)); if (a <= 0) return;
  plBg('#dfe4e6', SAND);
  plRifle(cw * .3, chh * .42, fs(2.6), DEEP, a);
  const spread = ramp(P, at('uzi', .25), at('uzi', .85));
  for (let i = 0; i < 9; i++) {
    const t = ramp(P, at('uzi', .25 + i * .06), at('uzi', .38 + i * .06)); if (t <= 0) continue;
    dot(cw * (.12 + i * .095), chh * (.72 + (i % 2) * .06), fs(1.2), STEEL, a * t);
  }
  text('THE UZI · SOLD IN 90+ COUNTRIES', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('GERMAN REPARATIONS BANKROLLED IT', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('THE FIRST HIT', fs(3), fs(4.5), { size: 3, a });
}
function sIran(P) {
  const a = win(P, at('iran', 0), at('iran', .25), at('catalogue', 0), at('catalogue', .25)); if (a <= 0) return;
  plBg('#e9dfc8', SAND);
  plBox(cw * .16, chh * .4, fs(5), chh * .36, '#5a4632', a);
  plBox(cw * .16, chh * .34, fs(5), fs(2), DEEP, a);
  dot(cw * .16 + fs(2.5), chh * .58, fs(1.6), '#e8b34b', a);
  const flow = ramp(P, at('iran', .25), at('iran', .85));
  plLine(cw * .3, chh * .5, lerp(cw * .3, cw * .68, flow), chh * .5, '#e8b34b', a * .8, 3);
  plBox(cw * .72, chh * .42, cw * .14, chh * .2, STEEL, a * .8);
  plLine(cw * .72, chh * .42, cw * .86, chh * .62, SIGNAL, a * flow, 3);
  text('THE SHAH\'S IRAN · OIL FOR ARMS', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('1977: A NUCLEAR-CAPABLE MISSILE, BLOCKED', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: SIGNAL, a });
  chip('SECRET LOVE', fs(3), fs(4.5), { size: 3, a });
}
function sCatalogue(P) {
  const a = win(P, at('catalogue', 0), at('catalogue', .25), at('contras', 0), at('contras', .25)); if (a <= 0) return;
  plBg('#d9dfe6', SAND);
  const names = ['INDONESIA', 'ROMANIA', 'HAITI', 'PARAGUAY'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('catalogue', .15 + i * .13), at('catalogue', .3 + i * .13)); if (t <= 0) continue;
    const x = cw * (.1 + i * .21), y = chh * .38;
    plBox(x, y, cw * .17, chh * .3, i % 2 ? STEEL : SIGNAL, a * t * .75);
    text(names[i], x + cw * .085, y + chh * .17, { size: 2, align: 'center', fill: '#ffffff', a: a * t });
  }
  text('A CATALOGUE OF FRIENDS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ANYONE WHO WOULD PAY', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: SIGNAL, a });
  chip('DICTATORS WELCOME', fs(3), fs(4.5), { size: 3, a });
}
function sContras(P) {
  const a = win(P, at('contras', 0), at('contras', .25), at('intermediary', 0), at('intermediary', .25)); if (a <= 0) return;
  plBg('#2a3138', DEEP);
  const go = ramp(P, at('contras', .2), at('contras', .85));
  plRifle(cw * .16, chh * .36, fs(2), STEEL, a);
  plLine(cw * .3, chh * .5, lerp(cw * .3, cw * .66, go), chh * .62, STEEL, a * .7, 2);
  plFigure(cw * .74, chh * .82, fs(2.3), PALE, a);
  plRifle(cw * .72, chh * .68, fs(1.6), PALE, a * go);
  text('NICARAGUA · THE CONTRAS', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('PLO RIFLES, SEIZED IN LEBANON, RESOLD', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: SIGNAL, a });
  chip('A QUARTER OF THE ARMY', fs(3), fs(4.5), { size: 3, a });
}
function sIntermediary(P) {
  const a = win(P, at('intermediary', 0), at('intermediary', .25), at('guatemala', 0), at('guatemala', .25)); if (a <= 0) return;
  plBg('#dfe4e6', SAND);
  const cx = cw * .5, cy = chh * .52;
  dot(cx, cy, fs(2.4), SIGNAL, a);
  const go = ramp(P, at('intermediary', .2), at('intermediary', .85));
  plLine(cw * .16, cy, lerp(cw * .16, cx, go), cy, STEEL, a * .7, 2.5);
  plLine(cx, cy, lerp(cx, cw * .84, go), cy, STEEL, a * .7, 2.5);
  plFigure(cw * .14, chh * .72, fs(2), STEEL, a);
  plFigure(cw * .86, chh * .72, fs(2), DEEP, a);
  text('"ISRAEL IS A PARIAH STATE"', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"LET US DO IT · YOUR INTERMEDIARY"', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('THE PROXY', fs(3), fs(4.5), { size: 3, a });
}
function sGuatemala(P) {
  const a = win(P, at('guatemala', 0), at('guatemala', .25), at('lebanon', 0), at('lebanon', .25)); if (a <= 0) return;
  plBg('#232a33', DEEP);
  const sx = cw * .24, sy = chh * .3, sw = cw * .52, sh = chh * .34;
  plBox(sx, sy, sw, sh, '#0a0f16', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STEEL; ctx.lineWidth = 2; ctx.strokeRect(sx, sy, sw, sh); ctx.globalAlpha = 1;
  for (let i = 0; i < 12; i++) {
    const t = ramp(P, at('guatemala', .15 + i * .05), at('guatemala', .28 + i * .05)); if (t <= 0) continue;
    dot(sx + fs(3) + (i % 6) * fs(5), sy + fs(4) + Math.floor(i / 6) * fs(5), fs(.9), i % 4 === 0 ? SIGNAL : STEEL, a * t);
  }
  plRifle(cw * .38, chh * .76, fs(1.8), STEEL, a);
  text('GUATEMALA · THE LISTENING CENTER', cw / 2, chh * .17, { size: 2.7, align: 'center', fill: PALE, a });
  text('DOS ERRES: GALIL BULLETS', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('80% OF A NATION, FILED', fs(3), fs(4.5), { size: 3, a });
}
function sLebanon(P) {
  const a = win(P, at('lebanon', 0), at('lebanon', .25), at('erasure', 0), at('erasure', .25)); if (a <= 0) return;
  plBg('#3a4656', DEEP);
  const fly = ramp(P, at('lebanon', .2), at('lebanon', .85));
  plDrone(lerp(cw * .2, cw * .8, fly), chh * .3, fs(1.9), STEEL, a);
  plLine(lerp(cw * .2, cw * .8, fly), chh * .36, lerp(cw * .2, cw * .8, fly) + cw * .06, chh * .62, SIGNAL, a * .6, 2);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('lebanon', .15 + i * .08), at('lebanon', .28 + i * .08)); if (t <= 0) continue;
    plHouse(cw * (.12 + i * .16), chh * .62, cw * .11, chh * .16 * t, '#4a5058', a * t);
  }
  text('LEBANON · 1982', cw / 2, chh * .14, { size: 3, align: 'center', fill: PALE, a });
  text('A SHOWROOM OVER BEIRUT', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('WAR AS MARKETING', fs(3), fs(4.5), { size: 3, a });
}
function sErasure(P) {
  const a = ramp(P, at('erasure', 0), at('erasure', .3)); if (a <= 0) return;
  plBg('#e9e2cf', SAND);
  const bx = cw * .5, by = chh * .5;
  ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx - cw * .2, by - chh * .12); ctx.lineTo(bx - cw * .2, by + chh * .14); ctx.lineTo(bx, by + chh * .22); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx + cw * .2, by - chh * .12); ctx.lineTo(bx + cw * .2, by + chh * .14); ctx.lineTo(bx, by + chh * .22); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  plLine(bx, by, bx, by + chh * .22, STONE, a, 2);
  const fade = ramp(P, at('erasure', .35), at('erasure', .9));
  for (let i = 0; i < 4; i++) {
    plBox(bx - cw * .16, by - chh * .05 + i * fs(2.6), cw * .12, fs(1), STONE, a * (1 - fade) * .8);
    plBox(bx + cw * .04, by - chh * .05 + i * fs(2.6), cw * .12, fs(1), STONE, a * (1 - fade) * .8);
  }
  text('THE PLO RESEARCH CENTER ARCHIVE', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('DEFEAT, THEN ERASURE', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: SIGNAL, a });
}

scrollStory(P => {
  sCoup(P); sDisappeared(P); sEmbargo(P); sWatercannon(P); sArchives(P); sBirth(P);
  sHooked(P); sUzi(P); sIran(P); sCatalogue(P); sContras(P); sIntermediary(P);
  sGuatemala(P); sLebanon(P); sErasure(P);
  paperTop(.6);
});
