/* story.js — The Punishment of Gaza, ch25 "A Different Patriotism": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function pgBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function pgBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function pgFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function pgHouse(x, y, w, h, col, a) {
  pgBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgSmoke(x, y, s, a, t) {
  for (let i = 0; i < 4; i++) {
    const ti = Math.max(0, t - i * .15); if (ti <= 0) continue;
    dot(x + (i % 2 ? fs(1) : -fs(1)), y - i * fs(2.2) * ti, s * (0.5 + i * .3) * ti, '#4a4038', a * .85);
  }
}
function pgFlag(x, y, w, h, col, a) {
  pgLine(x, y, x, y + h * 2.2, STONE, a, 2.5);
  pgBox(x, y, w, h, col, a);
}

function sTolstoy(P) {
  const a = win(P, at('tolstoy', 0), at('tolstoy', .25), at('patriot', 0), at('patriot', .25)); if (a <= 0) return;
  pgBg('#33241e', DEEP);
  const bx = cw * .5, by = chh * .55;
  ctx.globalAlpha = a; ctx.fillStyle = '#e8dcc3'; ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx - cw * .2, by - chh * .12); ctx.lineTo(bx - cw * .2, by + chh * .12); ctx.lineTo(bx, by + chh * .2); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx + cw * .2, by - chh * .12); ctx.lineTo(bx + cw * .2, by + chh * .12); ctx.lineTo(bx, by + chh * .2); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  pgLine(bx, by, bx, by + chh * .2, STONE, a, 2);
  const t = ramp(P, at('tolstoy', .3), at('tolstoy', .8));
  text('"PATRIOTISM IS SLAVERY"', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: '#e8b34b', a: a * t });
  text('TOLSTOY, QUOTED', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  chip('THE SOURCES', fs(3), fs(4.5), { size: 3, a });
}
function sPatriot(P) {
  const a = win(P, at('patriot', 0), at('patriot', .25), at('inbox', 0), at('inbox', .25)); if (a <= 0) return;
  pgBg('#2c201b', DEEP);
  const t = ramp(P, at('patriot', .2), at('patriot', .85));
  pgFlag(cw * .3, chh * .3, cw * .12, chh * .09, SKYBLUE, a);
  pgFigure(cw * .62, chh * .78, fs(3), PALE, a);
  dot(cw * .62, chh * .5, fs(1.4), '#e8b34b', a * t);
  text('I, TOO, AM A PATRIOT', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('ANOTHER WAY TO SAY IT', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE ADMISSION', fs(3), fs(4.5), { size: 3, a });
}
function sInbox(P) {
  const a = win(P, at('inbox', 0), at('inbox', .25), at('ban', 0), at('ban', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const mails = [['TURKEY', 'HOPE FOR PEACE', '#e8b34b'], ['ISRAEL', '"THAT MAN IS SICK"', RED], ['NEW YORK', 'EXILE TO SDEROT!', RED]];
  for (let i = 0; i < mails.length; i++) {
    const t = ramp(P, at('inbox', .15 + i * .18), at('inbox', .35 + i * .18)); if (t <= 0) continue;
    const x = cw * (.2 + i * .3);
    pgBox(x - cw * .12, chh * .36, cw * .24, chh * .3, '#453228', a * t);
    text(mails[i][0], x, chh * .46, { size: 2.4, align: 'center', fill: PALE, a: a * t });
    text(mails[i][1], x, chh * .58, { size: 2.2, align: 'center', fill: mails[i][2], a: a * t });
  }
  text('THE MAIL DIVIDES', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('ONE OF HUNDREDS', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE INBOX', fs(3), fs(4.5), { size: 3, a });
}
function sBan(P) {
  const a = win(P, at('ban', 0), at('ban', .25), at('spirit', 0), at('spirit', .25)); if (a <= 0) return;
  pgBg('#33241e', DEEP);
  const t = ramp(P, at('ban', .2), at('ban', .8));
  pgBox(cw * .24, chh * .34, cw * .52, chh * .28, '#453228', a);
  text('CRITICISM', cw / 2, chh * .5, { size: 3.2, align: 'center', fill: PALE, a });
  ring(cw * .5, chh * .48, fs(6), RED, 4, a * t);
  pgLine(cw * .5 - fs(4.2), chh * .48 + fs(4.2), cw * .5 + fs(4.2), chh * .48 - fs(4.2), RED, a * t, 4);
  text('A TOTAL BAN WANTED', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('ESPECIALLY OF THIS WAR', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE VAST MAJORITY', fs(3), fs(4.5), { size: 3, a });
}
function sSpirit(P) {
  const a = win(P, at('spirit', 0), at('spirit', .25), at('shifa', 0), at('shifa', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const t = ramp(P, at('spirit', .2), at('spirit', .9));
  for (let i = 0; i < 5; i++) pgHouse(cw * (.08 + i * .17), chh * .62, cw * .12, chh * .15, '#5a4636', a);
  pgSmoke(cw * .3, chh * .6, fs(2.6), a, t);
  pgSmoke(cw * .55, chh * .6, fs(3), a, Math.max(0, t - .15));
  pgSmoke(cw * .8, chh * .6, fs(2.4), a, Math.max(0, t - .3));
  pgBox(cw * .2, chh * .3, cw * .6, chh * .1, '#453228', a * t);
  text('"WOUNDS IN GAZA" — ISRAELIS ONLY', cw / 2, chh * .365, { size: 2.4, align: 'center', fill: PALE, a: a * t });
  text('AN EVIL SPIRIT OVER THE LAND', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('"A SPECTACULAR PICTURE"', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE HEADLINES', fs(3), fs(4.5), { size: 3, a });
}
function sShifa(P) {
  const a = win(P, at('shifa', 0), at('shifa', .25), at('suspicion', 0), at('suspicion', .25)); if (a <= 0) return;
  pgBg('#2c201b', DEEP);
  pgBox(cw * .3, chh * .3, cw * .4, chh * .38, '#453228', a);
  text('+', cw * .5, chh * .5, { size: 6, align: 'center', fill: RED, a });
  const t = ramp(P, at('shifa', .2), at('shifa', .8));
  for (let i = 0; i < 5; i++) {
    const ti = ramp(P, at('shifa', .2 + i * .1), at('shifa', .35 + i * .1)); if (ti <= 0) continue;
    pgFigure(cw * (.2 + i * .15), chh * .86, fs(1.9), PALE, a * ti);
    pgLine(cw * (.2 + i * .15), chh * .72, cw * (.2 + i * .15) + fs(1.4), chh * .64, PALE, a * ti, 2);
  }
  text('CHILDREN DYING ON THE FLOOR', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('"THREE CHEERS! HURRAH!"', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('SHIFA HOSPITAL', fs(3), fs(4.5), { size: 3, a });
}
function sSuspicion(P) {
  const a = win(P, at('suspicion', 0), at('suspicion', .25), at('questions', 0), at('questions', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const t = ramp(P, at('suspicion', .2), at('suspicion', .9));
  ctx.globalAlpha = a * .5; ctx.fillStyle = '#5a5048'; ctx.fillRect(0, chh * .3, cw, chh * .3); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) {
    const x = cw * (.16 + i * .17);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#e07b2e'; ctx.beginPath();
    ctx.moveTo(x - fs(1.6), chh * .66); ctx.lineTo(x, chh * .5 - fs(2) * t); ctx.lineTo(x + fs(1.6), chh * .66); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  text('BENEATH THE FOG', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('SOMETHING TERRIBLE IS BURNING', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE SUSPICION', fs(3), fs(4.5), { size: 3, a });
}
function sQuestions(P) {
  const a = win(P, at('questions', 0), at('questions', .25), at('children', 0), at('children', .25)); if (a <= 0) return;
  pgBg('#33241e', DEEP);
  const qs = ['GOOD FOR THE JEWS?', 'GOOD FOR ISRAEL?', 'DESERVED BY THE OTHER SIDE?'];
  for (let i = 0; i < qs.length; i++) {
    const t = ramp(P, at('questions', .15 + i * .2), at('questions', .35 + i * .2)); if (t <= 0) continue;
    text(qs[i], cw / 2, chh * (.4 + i * .15), { size: 2.8, align: 'center', fill: PALE, a: a * t });
  }
  text('THE BIG QUESTIONS', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('PRECISELY NOW', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('THE TIME FOR CRITICISM', fs(3), fs(4.5), { size: 3, a });
}
function sChildren(P) {
  const a = win(P, at('children', 0), at('children', .25), at('media', 0), at('media', .25)); if (a <= 0) return;
  pgBg('#2c201b', DEEP);
  pgLine(cw * .5, chh * .26, cw * .5, chh * .78, STONE, a, 2.5);
  pgHouse(cw * .16, chh * .5, cw * .16, chh * .18, '#5a4636', a);
  pgHouse(cw * .68, chh * .5, cw * .16, chh * .18, '#5a4636', a);
  pgFigure(cw * .24, chh * .82, fs(1.7), PALE, a);
  pgFigure(cw * .76, chh * .82, fs(1.7), PALE, a);
  text('SDEROT', cw * .24, chh * .42, { size: 2.5, align: 'center', fill: PALE, a });
  text('BEIT HANUN', cw * .76, chh * .42, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  text('CHILDREN OF THE SOUTH — BOTH SIDES', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: PALE, a });
  text('SHAME IS NOT TREASON', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE OTHER SIDE', fs(3), fs(4.5), { size: 3, a });
}
function sMedia(P) {
  const a = win(P, at('media', 0), at('media', .25), at('enough', 0), at('enough', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const sx = cw * .24, sy = chh * .3, sw = cw * .52, sh = chh * .38;
  pgBox(sx, sy, sw, sh, '#1c1410', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(sx, sy, sw, sh); ctx.globalAlpha = 1;
  const t = ramp(P, at('media', .2), at('media', .8));
  pgLine(sx + sw * .5, sy, sx + sw * .5, sy + sh, STONE, a, 2);
  pgHouse(sx + fs(2), sy + sh * .45, cw * .1, chh * .12, '#5a4636', a * t);
  pgHouse(sx + sw * .58, sy + sh * .45, cw * .1, chh * .12, '#5a4636', a * t);
  pgSmoke(sx + sw * .72, sy + sh * .42, fs(1.8), a * t, t);
  text('THE WHOLE TRUTH', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('IN WHOSE NAME IS IT DONE?', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE MEDIA', fs(3), fs(4.5), { size: 3, a });
}
function sEnough(P) {
  const a = win(P, at('enough', 0), at('enough', .25), at('majority', 0), at('majority', .25)); if (a <= 0) return;
  pgBg('#33241e', DEEP);
  const t = ramp(P, at('enough', .2), at('enough', .85));
  pgFigure(cw * .5, chh * .76, fs(3.4), PALE, a);
  pgLine(cw * .5 - fs(1.2), chh * .6, cw * .5 - fs(3.4), chh * .5, PALE, a * t, 3);
  text('ENOUGH.', cw / 2, chh * .32, { size: 5, align: 'center', fill: '#e8b34b', a: a * t });
  text('NO LESS PATRIOTIC', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('THE TIME TO SAY IT', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE PATRIOT SPEAKS', fs(3), fs(4.5), { size: 3, a });
}
function sMajority(P) {
  const a = win(P, at('majority', 0), at('majority', .25), at('sarajevo', 0), at('sarajevo', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const t = ramp(P, at('majority', .2), at('majority', .85));
  for (let i = 0; i < 9; i++) {
    const ti = ramp(P, at('majority', .15 + i * .06), at('majority', .3 + i * .06)); if (ti <= 0) continue;
    pgFigure(cw * (.12 + i * .07), chh * .68, fs(1.9), STONE, a * ti);
  }
  pgFigure(cw * .86, chh * .68, fs(2.1), '#e8b34b', a * t);
  text('THE MAJORITY', cw * .38, chh * .82, { size: 2.5, align: 'center', fill: PALE, a });
  text('ONE VOICE', cw * .86, chh * .82, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  text('NO GUARANTEE OF JUSTICE', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('WHO DECIDES WHO IS A TRAITOR?', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('THE FRANCHISE', fs(3), fs(4.5), { size: 3, a });
}
function sSarajevo(P) {
  const a = ramp(P, at('sarajevo', 0), at('sarajevo', .3)); if (a <= 0) return;
  pgBg('#1c1410', DEEP);
  const t = ramp(P, at('sarajevo', .2), at('sarajevo', .9));
  const spots = [['SARAJEVO 1993', .22], ['GEORGIA 2008', .5], ['GAZA — OUR WAR', .78]];
  for (let i = 0; i < spots.length; i++) {
    const ti = ramp(P, at('sarajevo', .2 + i * .2), at('sarajevo', .4 + i * .2)); if (ti <= 0) continue;
    const x = cw * spots[i][1];
    pgHouse(x - cw * .05, chh * .52, cw * .1, chh * .14, i === 2 ? TERRA : '#5a4636', a * ti);
    pgSmoke(x, chh * .5, fs(2), a * ti, ti);
    text(spots[i][0], x, chh * .76, { size: 2.3, align: 'center', fill: i === 2 ? '#e8b34b' : PALE, a: a * ti });
  }
  text('OTHER WARS WERE REMOTE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('A SUPREME DUTY TO SPEAK', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
}

scrollStory(P => {
  sTolstoy(P); sPatriot(P); sInbox(P); sBan(P); sSpirit(P); sShifa(P); sSuspicion(P);
  sQuestions(P); sChildren(P); sMedia(P); sEnough(P); sMajority(P); sSarajevo(P);
  paperTop(.6);
});
