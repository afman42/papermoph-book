/* story.js — The Punishment of Gaza, 16. Caterpillar Fashion: one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b', AMBER = '#e8b34b';

function pgBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function pgFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function pgBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function pgHouse(x, y, w, h, col, a) {
  pgBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function pgHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgDozer(x, y, s, col, a) {
  pgBox(x, y, s * 3.2, s * 1.1, col, a);
  pgBox(x + s * .3, y - s * .9, s * 1.2, s * .9, col, a);
  pgBox(x + s * 3.2, y + s * .1, s * .5, s * 1.3, STONE, a);
  dot(x + s * .6, y + s * 1.25, s * .5, DEEP, a); dot(x + s * 1.6, y + s * 1.25, s * .5, DEEP, a); dot(x + s * 2.6, y + s * 1.25, s * .5, DEEP, a);
}
function pgBoat(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2, y); ctx.lineTo(x + s * 2, y); ctx.lineTo(x + s * 1.4, y + s * .8); ctx.lineTo(x - s * 1.4, y + s * .8); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  pgLine(x, y, x, y - s * 1.8, col, a, 3);
}
function pgWaves(y, col, a, n) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const x = cw * i / 24, yy = y + Math.sin(i * 1.3) * fs(1.1);
    i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function pgStar(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? s * .45 : s;
    const px = x + Math.cos(ang) * r, py = y + Math.sin(ang) * r;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgRubble(x, y, w, a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 12; i++) pgBox(x + r() * w, y + r() * fs(3), fs(1 + r() * 2), fs(.8 + r()), STONE, a * (.5 + r() * .5));
}

function sFashion(P) {
  const a = win(P, at('fashion', 0), at('fashion', .25), at('bigger', 0), at('bigger', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgDozer(cw * .3, chh * .52, fs(3.2), AMBER, a);
  pgBox(cw * .12, chh * .3, cw * .14, chh * .3, STONE, a * .6); pgBox(cw * .74, chh * .3, cw * .14, chh * .3, STONE, a * .6);
  text('A "NEW FASHION" OF TERROR?', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('JERUSALEM · JULY 2008', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE CLAIM', fs(3), fs(4.5), { size: 3, a });
}

function sBigger(P) {
  const a = win(P, at('bigger', 0), at('bigger', .25), at('supplier', 0), at('supplier', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgDozer(cw * .08, chh * .62, fs(1.6), '#7a7264', a);
  pgDozer(cw * .42, chh * .42, fs(4.6), AMBER, a);
  text('SMALL BACKHOE', cw * .18, chh * .84, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('THE D9', cw * .68, chh * .84, { size: 2.6, align: 'center', fill: TERRA, a });
  text('OURS IS MUCH, MUCH BIGGER', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  chip('COLOR AND SIZE', fs(3), fs(4.5), { size: 3, a });
}

function sSupplier(P) {
  const a = win(P, at('supplier', 0), at('supplier', .25), at('razed', 0), at('razed', .25)); if (a <= 0) return;
  pgBg('#d9d3c4', SAND);
  pgBox(cw * .16, chh * .3, cw * .68, chh * .3, AMBER, a);
  text('CATERPILLAR', cw / 2, chh * .5, { size: 4, align: 'center', fill: DEEP, a });
  pgDozer(cw * .36, chh * .68, fs(2.6), AMBER, a);
  text('A MAJOR ARMS SUPPLIER', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('SINCE THE DAWN OF THE OCCUPATION', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE SUPPLIER', fs(3), fs(4.5), { size: 3, a });
}

function sRazed(P) {
  const a = win(P, at('razed', 0), at('razed', .25), at('numbers', 0), at('numbers', .25)); if (a <= 0) return;
  pgBg('#c9c0ac', '#a89c84');
  pgHouse(cw * .1, chh * .44, cw * .18, chh * .2, PALE, a * .5);
  pgHouse(cw * .72, chh * .44, cw * .18, chh * .2, PALE, a * .5);
  pgRubble(cw * .05, chh * .68, cw * .9, a, 7);
  pgDozer(cw * .34, chh * .5, fs(3), AMBER, a);
  text('RAFAH · KHAN YUNIS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('STREETS "STRIPPED" BARE', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE RESULTS', fs(3), fs(4.5), { size: 3, a });
}

function sNumbers(P) {
  const a = win(P, at('numbers', 0), at('numbers', .25), at('kurdi', 0), at('kurdi', .25)); if (a <= 0) return;
  pgBg('#23201c', DEEP);
  const nums = ['1,404 HOMES', '10,704 HOMELESS', '560 IN JENIN'];
  for (let i = 0; i < 3; i++) { const t = ramp(P, at('numbers', .15 + i * .18), at('numbers', .35 + i * .18)); if (t <= 0) continue; text(nums[i], cw / 2, chh * (.34 + i * .16), { size: 4.2, align: 'center', fill: AMBER, a: a * t }); }
  text('2004 · "OPERATIONAL NEEDS"', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: PALE, a });
  text('THE COUNT', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: PALE, a });
  chip('THE NUMBERS', fs(3), fs(4.5), { size: 3, a });
}

function sKurdi(P) {
  const a = win(P, at('kurdi', 0), at('kurdi', .25), at('kill', 0), at('kill', .25)); if (a <= 0) return;
  pgBg('#e9d9bd', SAND);
  pgBox(cw * .14, chh * .4, cw * .72, chh * .36, OLIVE, a * .55);
  ring(cw * .5, chh * .58, fs(5), PALE, 2.5, a);
  pgLine(cw * .5, chh * .4, cw * .5, chh * .76, PALE, a, 2.5);
  pgDozer(cw * .38, chh * .5, fs(2.8), AMBER, a);
  text('"TURNED JENIN INTO A SOCCER FIELD"', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('OPERATION RAINBOW: 120 HOMES IN A DAY', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE LEGENDARY DRIVER', fs(3), fs(4.5), { size: 3, a });
}

function sKill(P) {
  const a = win(P, at('kill', 0), at('kill', .25), at('imitation', 0), at('imitation', .25)); if (a <= 0) return;
  pgBg('#2a2320', DEEP);
  pgRubble(cw * .08, chh * .66, cw * .84, a, 13);
  dot(cw * .3, chh * .5, fs(2), PALE, a * .9); dot(cw * .5, chh * .46, fs(2), PALE, a * .9); dot(cw * .7, chh * .5, fs(2), PALE, a * .9);
  ring(cw * .5, chh * .68, fs(2.2), SKYBLUE, 2.5, a);
  text('RACHEL CORRIE · THE SHUBIS · JAMAL FAID', cw / 2, chh * .18, { size: 2.5, align: 'center', fill: PALE, a });
  text('WAS THAT NOT BULLDOZER TERROR?', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('THEY ALSO KILL', fs(3), fs(4.5), { size: 3, a });
}

function sImitation(P) {
  const a = win(P, at('imitation', 0), at('imitation', .25), at('answer', 0), at('answer', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  pgDozer(cw * .1, chh * .5, fs(2.2), '#7a7264', a);
  pgLine(cw * .36, chh * .58, cw * .56, chh * .58, DEEP, a, 3);
  pgLine(cw * .5, chh * .52, cw * .58, chh * .58, DEEP, a, 3); pgLine(cw * .5, chh * .64, cw * .58, chh * .58, DEEP, a, 3);
  pgDozer(cw * .62, chh * .44, fs(3.4), AMBER, a);
  text('DISCOVERED QUITE LATE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('WHAT IS GOOD FOR US IS GOOD FOR THEM', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('IMITATION', fs(3), fs(4.5), { size: 3, a });
}

function sAnswer(P) {
  const a = ramp(P, at('answer', 0), at('answer', .3)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  pgHouse(cw * .16, chh * .48, cw * .2, chh * .22, PALE, a);
  pgDozer(cw * .52, chh * .52, fs(3.4), AMBER, a);
  text('HOW TO FIGHT THE FASHION?', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('WITH BULLDOZERS, OF COURSE', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE ANSWER', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sFashion(P); sBigger(P); sSupplier(P); sRazed(P); sNumbers(P); sKurdi(P); sKill(P); sImitation(P); sAnswer(P);
  paperTop(.6);
});
