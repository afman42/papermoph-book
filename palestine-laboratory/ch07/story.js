/* story.js — The Palestine Laboratory, chapter 6 "Israeli Mass Surveillance in the Brain of Your Phone": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#10161f', STEEL = '#7d9bb3', SIGNAL = '#c0392b', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function plBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function plBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function plLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function plFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function plPhone(x, y, w, h, a) {
  plBox(x, y, w, h, DEEP, a);
  ctx.globalAlpha = a; ctx.strokeStyle = STEEL; ctx.lineWidth = 2.5; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  plBox(x + w * .08, y + h * .1, w * .84, h * .72, '#1c2733', a);
  dot(x + w / 2, y + h * .9, fs(.7), STEEL, a);
}
function plHorse(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.lineTo(x - s * .2, y - s * .5); ctx.lineTo(x + s * .5, y - s * .9);
  ctx.lineTo(x + s * .75, y - s * .45); ctx.lineTo(x + s * .3, y + s * .1); ctx.lineTo(x + s * .45, y + s * .7);
  ctx.lineTo(x + s * .1, y + s * .7); ctx.lineTo(x - s * .15, y + s * .15); ctx.lineTo(x - s * .45, y + s * .7);
  ctx.lineTo(x - s * .75, y + s * .7); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - s * .1, y - s * .4); ctx.lineTo(x - s * .9, y - s * 1.25); ctx.lineTo(x + s * .25, y - s * .75); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1;
}
function plGlobe(x, y, r, a) {
  ring(x, y, r, STEEL, 2, a);
  ctx.globalAlpha = a; ctx.strokeStyle = STEEL; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(x, y, r * .45, r, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y, r, r * .4, 0, 0, Math.PI * 2); ctx.stroke();
  plLine(x - r, y, x + r, y, STEEL, a, 1.5);
  ctx.globalAlpha = 1;
}

function sTriana(P) {
  const a = win(P, at('triana', 0), at('triana', .25), at('nsa', 0), at('nsa', .25)); if (a <= 0) return;
  plBg('#232a33', DEEP);
  const px = cw * .38, py = chh * .24, pw = cw * .24, ph = chh * .52;
  plPhone(px, py, pw, ph, a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('triana', .25 + i * .15), at('triana', .42 + i * .15)); if (t <= 0) continue;
    plBox(px + pw * .16, py + ph * (.2 + i * .2), pw * .68, ph * .13, i === 1 ? SIGNAL : STEEL, a * t);
    text('?', px + pw * .5, py + ph * (.3 + i * .2), { size: 2.6, align: 'center', fill: PALE, a: a * t });
  }
  plFigure(cw * .2, chh * .86, fs(2.4), PALE, a);
  text('CULIACÁN · MAY 2017', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('STRANGE TEXTS, TEN DAYS ON', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE WIDOW\'S PHONE', fs(3), fs(4.5), { size: 3, a });
}
function sNsa(P) {
  const a = win(P, at('nsa', 0), at('nsa', .25), at('diplomacy', 0), at('diplomacy', .25)); if (a <= 0) return;
  plBg('#1c2733', DEEP);
  const dish = ramp(P, at('nsa', .2), at('nsa', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = STEEL; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cw * .3, chh * .5, fs(5) * dish, Math.PI * .15, Math.PI * .85); ctx.stroke(); ctx.globalAlpha = 1;
  plLine(cw * .3, chh * .5, cw * .3, chh * .78, STEEL, a, 3);
  for (let i = 0; i < 3; i++) ring(cw * .3, chh * .42, fs(3 + i * 2.5) * dish, STEEL, 1.5, a * (.8 - i * .2));
  plBox(cw * .58, chh * .34, cw * .26, chh * .2, '#2a3947', a);
  text('8200', cw * .71, chh * .47, { size: 4, align: 'center', fill: PALE, a });
  plLine(cw * .42, chh * .44, cw * .58, chh * .44, '#e8b34b', a * dish, 2.5);
  text('NSA ↔ ISRAEL', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('SOFTWARE FLOWS TO PRIVATE FIRMS', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('THE PARTNERSHIP', fs(3), fs(4.5), { size: 3, a });
}
function sDiplomacy(P) {
  const a = win(P, at('diplomacy', 0), at('diplomacy', .25), at('snowden', 0), at('snowden', .25)); if (a <= 0) return;
  plBg('#2a3947', DEEP);
  plGlobe(cw * .5, chh * .52, fs(7), a);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('diplomacy', .2 + i * .09), at('diplomacy', .35 + i * .09)); if (t <= 0) continue;
    const ang = i * Math.PI / 3 + .4;
    dot(cw * .5 + Math.cos(ang) * fs(7), chh * .52 + Math.sin(ang) * fs(7), fs(1.2), '#e8b34b', a * t);
  }
  plBox(cw * .14, chh * .8, cw * .2, chh * .07, PALE, a * .9);
  text('UN VOTE', cw * .24, chh * .85, { size: 2.4, align: 'center', fill: DEEP, a });
  plLine(cw * .34, chh * .83, cw * .44, chh * .6, '#e8b34b', a, 2);
  text('SPYWARE FOR VOTES', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('PENSION FUNDS BEHIND THE DEAL', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('THE CARROT', fs(3), fs(4.5), { size: 3, a });
}
function sSnowden(P) {
  const a = win(P, at('snowden', 0), at('snowden', .25), at('founding', 0), at('founding', .25)); if (a <= 0) return;
  plBg('#10161f', '#05080d');
  const px = cw * .4, py = chh * .22, pw = cw * .2, ph = chh * .5;
  plPhone(px, py, pw, ph, a);
  const inf = ramp(P, at('snowden', .25), at('snowden', .85));
  for (let i = 0; i < 7; i++) {
    const ang = i * Math.PI * 2 / 7;
    dot(px + pw / 2 + Math.cos(ang) * fs(4.5) * inf, py + ph / 2 + Math.sin(ang) * fs(4.5) * inf, fs(1), SIGNAL, a * inf);
  }
  ring(px + pw / 2, py + ph / 2, fs(4.5) * inf, SIGNAL, 2, a * inf * .7);
  text('"THE INSECURITY INDUSTRY"', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: PALE, a });
  text('PERPETUAL INSECURITY', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: SIGNAL, a });
  chip('SNOWDEN', fs(3), fs(4.5), { size: 3, a });
}
function sFounding(P) {
  const a = win(P, at('founding', 0), at('founding', .25), at('mexico', 0), at('mexico', .25)); if (a <= 0) return;
  plBg('#1c2733', DEEP);
  const fly = ramp(P, at('founding', .2), at('founding', .85));
  plHorse(lerp(cw * .18, cw * .62, fly), chh * .38, fs(3.4), PALE, a);
  plPhone(cw * .72, chh * .3, cw * .14, chh * .36, a);
  plLine(lerp(cw * .18, cw * .62, fly) + fs(2), chh * .38, cw * .72, chh * .45, SIGNAL, a * fly, 2);
  for (let i = 0; i < 3; i++) plFigure(cw * (.22 + i * .1), chh * .86, fs(2), STEEL, a);
  text('NSO · FOUNDED 2010', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('A WINGED TROJAN HORSE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('PEGASUS', fs(3), fs(4.5), { size: 3, a });
}
function sMexico(P) {
  const a = win(P, at('mexico', 0), at('mexico', .25), at('global', 0), at('global', .25)); if (a <= 0) return;
  plBg('#2a3947', DEEP);
  plBox(cw * .12, chh * .3, cw * .3, chh * .42, '#1c2733', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STEEL; ctx.lineWidth = 2; ctx.strokeRect(cw * .12, chh * .3, cw * .3, chh * .42); ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('mexico', .2 + i * .08), at('mexico', .33 + i * .08)); if (t <= 0) continue;
    plBox(cw * .15, chh * (.34 + i * .06), cw * .24 * t, chh * .03, i % 2 ? SIGNAL : STEEL, a * t);
  }
  text('$160M', cw * .68, chh * .44, { size: 6, align: 'center', fill: '#e8b34b', a });
  text('15,000 TARGETS', cw * .68, chh * .58, { size: 3, align: 'center', fill: PALE, a });
  text('MEXICO · FIRST DEAL 2011', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('JOURNALISTS TO SODA-TAX CAMPAIGNERS', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('THE FIRST TESTBED', fs(3), fs(4.5), { size: 3, a });
}
function sGlobal(P) {
  const a = win(P, at('global', 0), at('global', .25), at('khashoggi', 0), at('khashoggi', .25)); if (a <= 0) return;
  plBg('#1c2733', DEEP);
  plGlobe(cw * .5, chh * .54, fs(8), a);
  const names = ['MOROCCO', 'HUNGARY', 'RWANDA', 'UGANDA', 'UAE', 'SPAIN'];
  for (let i = 0; i < names.length; i++) {
    const t = ramp(P, at('global', .18 + i * .09), at('global', .32 + i * .09)); if (t <= 0) continue;
    const ang = i * Math.PI * 2 / names.length + .5;
    const x = cw * .5 + Math.cos(ang) * fs(11), y = chh * .54 + Math.sin(ang) * fs(9);
    dot(x, y, fs(1), SIGNAL, a * t);
    text(names[i], x, y - fs(2), { size: 2.2, align: 'center', fill: PALE, a: a * t });
  }
  text('73 NATIONS HAVE USED SPYWARE', cw / 2, chh * .15, { size: 2.8, align: 'center', fill: PALE, a });
  text('22 EU LAW-ENFORCEMENT CONTRACTS', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('THE ROGUE\'S GALLERY', fs(3), fs(4.5), { size: 3, a });
}
function sKhashoggi(P) {
  const a = win(P, at('khashoggi', 0), at('khashoggi', .25), at('tradefair', 0), at('tradefair', .25)); if (a <= 0) return;
  plBg('#10161f', '#05080d');
  plBox(cw * .3, chh * .3, cw * .4, chh * .42, '#2a3947', a);
  plBox(cw * .46, chh * .46, cw * .08, chh * .26, DEEP, a);
  const t = ramp(P, at('khashoggi', .3), at('khashoggi', .8));
  plPhone(cw * .14, chh * .36, cw * .1, chh * .26, a);
  plPhone(cw * .76, chh * .36, cw * .1, chh * .26, a);
  ring(cw * .19, chh * .49, fs(3) * t, SIGNAL, 2, a * t);
  ring(cw * .81, chh * .49, fs(3) * t, SIGNAL, 2, a * t);
  text('ISTANBUL · 2018', cw / 2, chh * .17, { size: 3, align: 'center', fill: PALE, a });
  text('HIS FAMILY, HACKED BEFORE AND AFTER', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: SIGNAL, a });
  chip('KHASHOGGI', fs(3), fs(4.5), { size: 3, a });
}
function sTradefair(P) {
  const a = win(P, at('tradefair', 0), at('tradefair', .25), at('blacklist', 0), at('blacklist', .25)); if (a <= 0) return;
  plBg('#2a3947', DEEP);
  plBox(cw * .2, chh * .3, cw * .6, chh * .36, '#1c2733', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STEEL; ctx.lineWidth = 2; ctx.strokeRect(cw * .2, chh * .3, cw * .6, chh * .36); ctx.globalAlpha = 1;
  text('NSO', cw * .5, chh * .5, { size: 7, align: 'center', fill: PALE, a });
  for (let i = 0; i < 4; i++) plFigure(cw * (.3 + i * .13), chh * .84, fs(1.9), i === 1 ? '#e8b34b' : STEEL, a);
  plBox(cw * .44, chh * .66, cw * .12, chh * .06, PALE, a);
  text('LONDON · 2020–2021', cw / 2, chh * .17, { size: 3, align: 'center', fill: PALE, a });
  text('WELCOMED INSIDE · PROTESTED OUTSIDE', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('THE TRADE FAIR', fs(3), fs(4.5), { size: 3, a });
}
function sBlacklist(P) {
  const a = win(P, at('blacklist', 0), at('blacklist', .25), at('india', 0), at('india', .25)); if (a <= 0) return;
  plBg('#1c2733', DEEP);
  plBox(cw * .24, chh * .26, cw * .52, chh * .46, PALE, a);
  const stamp = ramp(P, at('blacklist', .3), at('blacklist', .6));
  text('ENTITY LIST', cw * .5, chh * .42, { size: 4.2, align: 'center', fill: DEEP, a });
  text('NOVEMBER 2021', cw * .5, chh * .52, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  ctx.globalAlpha = a * stamp; ctx.strokeStyle = SIGNAL; ctx.lineWidth = 4;
  ctx.strokeRect(cw * .3, chh * .56, cw * .4, chh * .1); ctx.globalAlpha = 1;
  text('BLACKLISTED', cw * .5, chh * .635, { size: 3, align: 'center', fill: SIGNAL, a: a * stamp });
  text('WASHINGTON ACTS', cw / 2, chh * .15, { size: 3, align: 'center', fill: PALE, a });
  text('"HYPOCRISY" — AND LITTLE CHANGE', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: STEEL, a });
  chip('THE BLACKLIST', fs(3), fs(4.5), { size: 3, a });
}
function sIndia(P) {
  const a = win(P, at('india', 0), at('india', .25), at('blackcube', 0), at('blackcube', .25)); if (a <= 0) return;
  plBg('#232a33', DEEP);
  plPhone(cw * .4, chh * .22, cw * .2, chh * .5, a);
  const warn = ramp(P, at('india', .25), at('india', .6));
  plBox(cw * .43, chh * .32, cw * .14, chh * .16, '#e8b34b', a * warn);
  text('!', cw * .5, chh * .43, { size: 4, align: 'center', fill: DEEP, a: a * warn });
  plFigure(cw * .22, chh * .86, fs(2.2), PALE, a);
  plBox(cw * .68, chh * .5, cw * .18, chh * .24, '#2a3947', a);
  text('CASE', cw * .77, chh * .63, { size: 2.6, align: 'center', fill: STEEL, a });
  text('INDIA · 2019', cw / 2, chh * .15, { size: 3, align: 'center', fill: PALE, a });
  text('WHATSAPP: YOUR PHONE WAS COMPROMISED', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('THE LAWYER\'S PHONE', fs(3), fs(4.5), { size: 3, a });
}
function sBlackcube(P) {
  const a = win(P, at('blackcube', 0), at('blackcube', .25), at('regulation', 0), at('regulation', .25)); if (a <= 0) return;
  plBg('#10161f', '#05080d');
  plBox(cw * .3, chh * .28, cw * .4, chh * .4, '#05080d', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STEEL; ctx.lineWidth = 2; ctx.strokeRect(cw * .3, chh * .28, cw * .4, chh * .4); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('blackcube', .2 + i * .14), at('blackcube', .36 + i * .14)); if (t <= 0) continue;
    plFigure(cw * (.38 + i * .12), chh * .62, fs(2), i === 1 ? SIGNAL : STEEL, a * t);
    text('?', cw * (.38 + i * .12), chh * .42, { size: 3, align: 'center', fill: PALE, a: a * t });
  }
  text('FAKE PERSONAS', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('STUDENTS · NGO WORKERS · PRODUCERS', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: STEEL, a });
  chip('BLACK CUBE', fs(3), fs(4.5), { size: 3, a });
}
function sRegulation(P) {
  const a = win(P, at('regulation', 0), at('regulation', .25), at('future', 0), at('future', .25)); if (a <= 0) return;
  plBg('#2a3947', DEEP);
  plBox(cw * .3, chh * .26, cw * .4, chh * .44, PALE, a);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('regulation', .2 + i * .1), at('regulation', .33 + i * .1)); if (t <= 0) continue;
    plBox(cw * .34, chh * (.32 + i * .08), cw * .32 * t, chh * .035, STEEL, a * t);
  }
  const seal = ramp(P, at('regulation', .55), at('regulation', .85));
  ring(cw * .62, chh * .62, fs(2.4), SIGNAL, 3, a * seal);
  text('UN', cw * .62, chh * .635, { size: 2.4, align: 'center', fill: SIGNAL, a: a * seal });
  text('2021: GLOBAL MORATORIUM', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('BAN THE PROFIT MOTIVE?', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('REGULATE THE INDUSTRY', fs(3), fs(4.5), { size: 3, a });
}
function sFuture(P) {
  const a = ramp(P, at('future', 0), at('future', .3)); if (a <= 0) return;
  plBg('#1c2733', '#05080d');
  const grow = ramp(P, at('future', .2), at('future', .9));
  // camera
  plBox(cw * .14, chh * .36, cw * .16, chh * .14, '#2a3947', a);
  dot(cw * .22, chh * .43, fs(1.6), SIGNAL, a * grow);
  // fridge
  plBox(cw * .44, chh * .3, cw * .14, chh * .42, '#2a3947', a);
  plLine(cw * .44, chh * .44, cw * .58, chh * .44, STEEL, a, 2);
  dot(cw * .51, chh * .37, fs(.9), SIGNAL, a * grow);
  // car
  plBox(cw * .66, chh * .5, cw * .22, chh * .12, '#2a3947', a);
  plBox(cw * .71, chh * .42, cw * .12, chh * .09, '#2a3947', a);
  dot(cw * .71, chh * .63, fs(1.4), DEEP, a); dot(cw * .83, chh * .63, fs(1.4), DEEP, a);
  dot(cw * .77, chh * .46, fs(.9), SIGNAL, a * grow);
  for (let i = 0; i < 3; i++) ring(cw * (.22 + i * .27), chh * (.43 + (i % 2) * .06), fs(3 + 2 * grow), SIGNAL, 1.5, a * grow * .6);
  text('NEXT TARGETS: YOUR HOME', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('CAMERAS · FRIDGES · CARS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: SIGNAL, a });
}

scrollStory(P => {
  sTriana(P); sNsa(P); sDiplomacy(P); sSnowden(P); sFounding(P); sMexico(P);
  sGlobal(P); sKhashoggi(P); sTradefair(P); sBlacklist(P); sIndia(P); sBlackcube(P);
  sRegulation(P); sFuture(P);
  paperTop(.6);
});
