/* story.js — The Palestine Laboratory, ch.2 "September 11 Was Good for Business": one scene per step, drawn from P alone. */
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
function plPhone(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  dot(x + w / 2, y + h * .42, w * .16, STEEL, a);
}

function sColdwar(P) {
  const a = win(P, at('coldwar', 0), at('coldwar', .25), at('rwanda94', 0), at('rwanda94', .25)); if (a <= 0) return;
  plBg('#3a4656', DEEP);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('coldwar', .12 + i * .09), at('coldwar', .26 + i * .09)); if (t <= 0) continue;
    const x = cw * (.14 + i * .16), y = lerp(chh * .18, chh * .52, t);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#e8b34b'; ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x + fs(1), y + fs(3.4)); ctx.lineTo(x - fs(1), y + fs(3.4)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  for (let i = 0; i < 5; i++) plHouse(cw * (.12 + i * .16), chh * .68, cw * .1, chh * .14, '#4a5058', a);
  text('1991 · 42 SCUDS, NO US HELP', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: PALE, a });
  text('PRIVATIZE · AUTONOMY · EXPORT', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('AFTER THE COLD WAR', fs(3), fs(4.5), { size: 3, a });
}
function sRwanda94(P) {
  const a = win(P, at('rwanda94', 0), at('rwanda94', .25), at('colombia', 0), at('colombia', .25)); if (a <= 0) return;
  plBg('#232a33', DEEP);
  const ship = ramp(P, at('rwanda94', .2), at('rwanda94', .85));
  const px = lerp(cw * .12, cw * .6, ship), py = chh * .34;
  plLine(cw * .12, py + fs(3), px, py + fs(3), STEEL, a * .5, 2);
  ctx.globalAlpha = a; ctx.fillStyle = STEEL; ctx.beginPath();
  ctx.moveTo(px, py); ctx.lineTo(px + fs(6), py + fs(2)); ctx.lineTo(px, py + fs(4)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 8; i++) {
    const t = ramp(P, at('rwanda94', .2 + i * .06), at('rwanda94', .33 + i * .06)); if (t <= 0) continue;
    dot(cw * (.16 + i * .09), chh * (.74 + (i % 2) * .05), fs(1), PALE, a * t * .8);
  }
  text('RWANDA · 1994', cw / 2, chh * .15, { size: 3, align: 'center', fill: PALE, a });
  text('THE PILOT\'S TESTIMONY: DISMISSED', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('NATIONAL SECURITY', fs(3), fs(4.5), { size: 3, a });
}
function sColombia(P) {
  const a = win(P, at('colombia', 0), at('colombia', .25), at('ninel11', 0), at('ninel11', .25)); if (a <= 0) return;
  plBg('#d9dfe6', SAND);
  plRifle(cw * .2, chh * .36, fs(2.4), DEEP, a);
  const go = ramp(P, at('colombia', .25), at('colombia', .85));
  plLine(cw * .38, chh * .52, lerp(cw * .38, cw * .68, go), chh * .62, STEEL, a * .7, 2);
  plFigure(cw * .78, chh * .84, fs(2.3), DEEP, a);
  plBox(cw * .72, chh * .58, fs(5), fs(3), SIGNAL, a * go * .9);
  text('COLOMBIA · GALILS TO A CARTEL', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('"WITHOUT STRINGS ATTACHED"', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('GLOBAL CST', fs(3), fs(4.5), { size: 3, a });
}
function sNine11(P) {
  const a = win(P, at('ninel11', 0), at('ninel11', .25), at('startup', 0), at('startup', .25)); if (a <= 0) return;
  plBg('#2a3138', DEEP);
  const sx = cw * .2, sy = chh * .22, sw = cw * .6, sh = chh * .42;
  plBox(sx, sy, sw, sh, '#0a0f16', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STEEL; ctx.lineWidth = 2; ctx.strokeRect(sx, sy, sw, sh); ctx.globalAlpha = 1;
  plFigure(sx + sw * .5, sy + sh * .82, fs(2.6), PALE, a);
  const blink = ramp(P, at('ninel11', .3), at('ninel11', .9));
  dot(sx + sw * .08, sy + sh * .12, fs(1), SIGNAL, a * blink);
  text('SEPTEMBER 11, 2001 · ON US TV', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: PALE, a });
  text('"IT\'S VERY GOOD… IMMEDIATE SYMPATHY"', cw / 2, chh * .82, { size: 2.5, align: 'center', fill: SIGNAL, a });
  chip('GOOD FOR BUSINESS', fs(3), fs(4.5), { size: 3, a });
}
function sStartup(P) {
  const a = win(P, at('startup', 0), at('startup', .25), at('borders', 0), at('borders', .25)); if (a <= 0) return;
  plBg(PALE, SAND);
  const bx = cw * .34, by = chh * .28, bw = cw * .32, bh = chh * .42;
  plBox(bx, by, bw, bh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(bx, by, bw, bh); ctx.globalAlpha = 1;
  plBox(bx + fs(2), by + fs(3), bw - fs(4), fs(2.2), STEEL, a * .85);
  for (let i = 0; i < 3; i++) plBox(bx + fs(2), by + fs(8) + i * fs(3.2), bw - fs(4), fs(1.2), STONE, a * .8);
  const grow = ramp(P, at('startup', .3), at('startup', .85));
  plDrone(bx + bw * .5, by - fs(3) * grow, fs(1.4), SIGNAL, a * grow);
  text('START-UP NATION · 2009', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE ARMY AS INCUBATOR', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: SIGNAL, a });
  chip('INNOVATION', fs(3), fs(4.5), { size: 3, a });
}
function sBorders(P) {
  const a = win(P, at('borders', 0), at('borders', .25), at('srilanka', 0), at('srilanka', .25)); if (a <= 0) return;
  plBg('#dfe4e6', SAND);
  plBox(cw * .14, chh * .34, cw * .72, chh * .05, STONE, a);
  for (let i = 0; i < 9; i++) plBox(cw * (.16 + i * .08), chh * .3, fs(1.2), chh * .16, STONE, a * .9);
  const fly = ramp(P, at('borders', .2), at('borders', .85));
  plDrone(lerp(cw * .2, cw * .8, fly), chh * .2, fs(1.7), STEEL, a);
  plLine(lerp(cw * .2, cw * .8, fly), chh * .26, lerp(cw * .2, cw * .8, fly), chh * .5, SIGNAL, a * .5, 2);
  for (let i = 0; i < 5; i++) plFigure(cw * (.24 + i * .12), chh * .82, fs(1.8), DEEP, a * .85);
  text('US–MEXICO BORDER · EUROPEAN COASTS', cw / 2, chh * .1, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('"CYBER IS A GREAT BUSINESS"', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('UNWANTED POPULATIONS', fs(3), fs(4.5), { size: 3, a });
}
function sSrilanka(P) {
  const a = win(P, at('srilanka', 0), at('srilanka', .25), at('myanmar', 0), at('myanmar', .25)); if (a <= 0) return;
  plBg('#3a4656', DEEP);
  const fly = ramp(P, at('srilanka', .2), at('srilanka', .85));
  const jx = lerp(cw * .16, cw * .78, fly), jy = chh * .28;
  ctx.globalAlpha = a; ctx.fillStyle = STEEL; ctx.beginPath();
  ctx.moveTo(jx, jy); ctx.lineTo(jx + fs(7), jy + fs(1.6)); ctx.lineTo(jx + fs(2.4), jy + fs(2.6)); ctx.lineTo(jx - fs(2), jy + fs(2)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  plLine(jx - fs(4), jy + fs(1.4), jx - fs(9), jy + fs(1.8), STEEL, a * .5, 2);
  for (let i = 0; i < 4; i++) plHouse(cw * (.16 + i * .18), chh * .64, cw * .12, chh * .16, '#4a5058', a);
  text('SRI LANKA · KFIR JETS', cw / 2, chh * .14, { size: 3, align: 'center', fill: PALE, a });
  text('200,000 DEAD · A BORROWED PLAYBOOK', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: SIGNAL, a });
  chip('THE TAMIL TIGERS DESTROYED', fs(3), fs(4.5), { size: 3, a });
}
function sMyanmar(P) {
  const a = win(P, at('myanmar', 0), at('myanmar', .25), at('despots', 0), at('despots', .25)); if (a <= 0) return;
  plBg('#d9dfe6', SAND);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('myanmar', .15 + i * .12), at('myanmar', .3 + i * .12)); if (t <= 0) continue;
    plFigure(cw * (.3 + i * .16), chh * .8, fs(2.4), STEEL, a * t);
    plBox(cw * (.3 + i * .16) - fs(1.6), chh * .8 - fs(6.2), fs(3.2), fs(1.2), DEEP, a * t);
  }
  plHouse(cw * .74, chh * .5, cw * .14, chh * .18, PALE, a * .9);
  text('MYANMAR DELEGATION · 2015', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('IN UNIFORM AT THE 2019 ARMS FAIR', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('GENOCIDE ALLEGATIONS', fs(3), fs(4.5), { size: 3, a });
}
function sDespots(P) {
  const a = win(P, at('despots', 0), at('despots', .25), at('surveillance', 0), at('surveillance', .25)); if (a <= 0) return;
  plBg('#e9dfc8', SAND);
  const go = ramp(P, at('despots', .2), at('despots', .85));
  plDrone(lerp(cw * .24, cw * .72, go), chh * .34, fs(1.8), SIGNAL, a);
  plLine(cw * .24, chh * .4, lerp(cw * .24, cw * .72, go), chh * .4, STEEL, a * .5, 2);
  plFigure(cw * .2, chh * .86, fs(2.2), STEEL, a);
  plFigure(cw * .8, chh * .86, fs(2.2), DEEP, a);
  text('SINGAPORE · EQUATORIAL GUINEA', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('SUICIDE DRONES, BOUGHT ON A VISIT', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('BIPARTISAN', fs(3), fs(4.5), { size: 3, a });
}
function sSurveillance(P) {
  const a = win(P, at('surveillance', 0), at('surveillance', .25), at('media', 0), at('media', .25)); if (a <= 0) return;
  plBg('#232a33', DEEP);
  const cx = cw * .5, cy = chh * .52;
  const pulse = ramp(P, at('surveillance', .2), at('surveillance', .9));
  ring(cx, cy, fs(4 + 5 * pulse), STEEL, 2, a * .7);
  ring(cx, cy, fs(8 + 9 * pulse), STEEL, 2, a * .4);
  dot(cx, cy, fs(2), PALE, a);
  for (let i = 0; i < 12; i++) {
    const ang = i * Math.PI * 2 / 12;
    dot(cx + Math.cos(ang) * cw * .34, cy + Math.sin(ang) * chh * .28, fs(1), SIGNAL, a * .9);
  }
  text('ATHENS 2004 · BEIJING 2008', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: PALE, a });
  text('SURVEILLANCE AS EVERYDAY LIFE', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('THE EXPERTS ON CALL', fs(3), fs(4.5), { size: 3, a });
}
function sMedia(P) {
  const a = win(P, at('media', 0), at('media', .25), at('checkpts', 0), at('checkpts', .25)); if (a <= 0) return;
  plBg('#dfe4e6', SAND);
  const sx = cw * .2, sy = chh * .24, sw = cw * .6, sh = chh * .42;
  plBox(sx, sy, sw, sh, '#0a0f16', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STEEL; ctx.lineWidth = 2; ctx.strokeRect(sx, sy, sw, sh); ctx.globalAlpha = 1;
  plFigure(sx + sw * .32, sy + sh * .8, fs(2.2), PALE, a);
  plFigure(sx + sw * .68, sy + sh * .8, fs(2.2), STEEL, a * .35);
  plLine(sx + sw * .68 - fs(2), sy + sh * .3, sx + sw * .68 + fs(2), sy + sh * .55, SIGNAL, a, 3);
  plLine(sx + sw * .68 - fs(2), sy + sh * .55, sx + sw * .68 + fs(2), sy + sh * .3, SIGNAL, a, 3);
  text('WHO GETS BOOKED ON TV?', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('SELF-CENSORSHIP FOLLOWS', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: SIGNAL, a });
  chip('THE TERRORISM EXPERTS', fs(3), fs(4.5), { size: 3, a });
}
function sCheckpts(P) {
  const a = win(P, at('checkpts', 0), at('checkpts', .25), at('bluewolf', 0), at('bluewolf', .25)); if (a <= 0) return;
  plBg('#e9e2cf', SAND);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('checkpts', .12 + i * .12), at('checkpts', .26 + i * .12)); if (t <= 0) continue;
    const x = cw * (.18 + i * .24);
    plBox(x, chh * .4, cw * .16, chh * .3, STEEL, a * t * .55);
    ctx.globalAlpha = a * t; ctx.strokeStyle = STEEL; ctx.lineWidth = 2; ctx.strokeRect(x, chh * .4, cw * .16, chh * .3); ctx.globalAlpha = 1;
    dot(x + cw * .08, chh * .46, fs(1), SIGNAL, a * t);
  }
  for (let i = 0; i < 4; i++) plFigure(cw * (.2 + i * .16), chh * .88, fs(1.9), DEEP, a);
  text('593 CHECKPOINTS AND ROADBLOCKS', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('PRIVATIZED · NOBODY ACCOUNTABLE', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('OUTSOURCED OCCUPATION', fs(3), fs(4.5), { size: 3, a });
}
function sBluewolf(P) {
  const a = win(P, at('bluewolf', 0), at('bluewolf', .25), at('mack', 0), at('mack', .25)); if (a <= 0) return;
  plBg('#232a33', DEEP);
  plPhone(cw * .4, chh * .3, cw * .2, chh * .4, a);
  const scan = ramp(P, at('bluewolf', .25), at('bluewolf', .85));
  plLine(cw * .4, lerp(chh * .34, chh * .66, scan), cw * .6, lerp(chh * .34, chh * .66, scan), SIGNAL, a * .9, 2.5);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('bluewolf', .2 + i * .08), at('bluewolf', .33 + i * .08)); if (t <= 0) continue;
    dot(cw * (.12 + (i % 3) * .07), chh * (.4 + Math.floor(i / 3) * .22), fs(1.3), PALE, a * t);
    dot(cw * (.74 + (i % 3) * .07), chh * (.4 + Math.floor(i / 3) * .22), fs(1.3), PALE, a * t);
  }
  text('BLUE WOLF · 50 FACES PER SHIFT', cw / 2, chh * .15, { size: 2.7, align: 'center', fill: PALE, a });
  text('"FACEBOOK FOR PALESTINIANS"', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('ANYVISION / OOSTO', fs(3), fs(4.5), { size: 3, a });
}
function sMack(P) {
  const a = win(P, at('mack', 0), at('mack', .25), at('courts', 0), at('courts', .25)); if (a <= 0) return;
  plBg(PALE, SAND);
  plHouse(cw * .3, chh * .42, cw * .4, chh * .3, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .3, chh * .42, cw * .4, chh * .3); ctx.globalAlpha = 1;
  const flame = ramp(P, at('mack', .3), at('mack', .8));
  dot(cw * .5, chh * .58, fs(2.2) * flame, '#e8b34b', a * flame);
  plFigure(cw * .16, chh * .88, fs(2.2), STEEL, a);
  text('YAD VASHEM · THE PETITION', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"EDUCATIONAL VALUE" — REFUSED', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('EITAY MACK', fs(3), fs(4.5), { size: 3, a });
}
function sCourts(P) {
  const a = ramp(P, at('courts', 0), at('courts', .3)); if (a <= 0) return;
  plBg('#2a3138', DEEP);
  const dx = cw * .36, dy = chh * .3, dw = cw * .28, dh = chh * .46;
  plBox(dx, dy, dw, dh, '#4a5058', a);
  const shut = ramp(P, at('courts', .3), at('courts', .85));
  plBox(dx, dy, dw / 2 * shut, dh, STEEL, a * .85);
  plBox(dx + dw - dw / 2 * shut, dy, dw / 2 * shut, dh, STEEL, a * .85);
  plFigure(cw * .5, chh * .9, fs(2), PALE, a * (1 - shut * .5));
  text('JUNE 2021 · THE DOORS CLOSE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('NO MORE CHALLENGES TO ARMS EXPORTS', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: SIGNAL, a });
}

scrollStory(P => {
  sColdwar(P); sRwanda94(P); sColombia(P); sNine11(P); sStartup(P); sBorders(P);
  sSrilanka(P); sMyanmar(P); sDespots(P); sSurveillance(P); sMedia(P); sCheckpts(P);
  sBluewolf(P); sMack(P); sCourts(P);
  paperTop(.6);
});
