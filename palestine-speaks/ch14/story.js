/* story.js — Palestine Speaks, "Muhanned Al-Azzah": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141a22', OLIVE = '#6b7c4a', TERRA = '#b5502e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function psBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function psBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function psLine(x1, y1, x2, y2, col, w, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function psFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function psHouse(x, y, w, h, col, a) {
  psBox(x, y, w, h, col, a);
  psBox(x + w * .38, y + h * .4, w * .24, h * .6, DEEP, a * .9);
  psBox(x + w * .14, y + h * .18, w * .18, h * .2, DEEP, a * .7);
}
function psTree(x, y, s, a) {
  psLine(x, y, x, y - s * 1.4, '#5a4632', Math.max(2, s * .22), a);
  dot(x - s * .5, y - s * 1.7, s * .55, OLIVE, a);
  dot(x + s * .5, y - s * 1.7, s * .55, OLIVE, a);
  dot(x, y - s * 2.1, s * .65, OLIVE, a);
}
function psBars(x, y, w, h, n, a) {
  for (let i = 0; i < n; i++) {
    const bx = x + (w / (n - 1)) * i;
    psLine(bx, y, bx, y + h, DEEP, Math.max(2, w * .02), a);
  }
  psLine(x, y, x + w, y, DEEP, Math.max(2, w * .02), a);
  psLine(x, y + h, x + w, y + h, DEEP, Math.max(2, w * .02), a);
}
function psSpray(x, y, s, col, a, t) {
  const R = rng(7);
  for (let i = 0; i < 22; i++) {
    const dx = (R() - .5) * s * 2 * t, dy = (R() - .5) * s * 1.4 * t;
    dot(x + dx, y + dy, fs(.35), col, a * .8);
  }
}
function psHandala(x, y, s, a) {
  // the small faceless boy of the murals: head seen from behind, hands clasped
  dot(x, y - s * 1.5, s * .42, PALE, a);
  psBox(x - s * .38, y - s * 1.05, s * .76, s * 1.5, '#3a3a3a', a);
  psLine(x - s * .1, y + s * .45, x + s * .1, y + s * .45, PALE, 2.5, a);
}
function psTent(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#c9b98d'; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w * .5, y - h); ctx.lineTo(x + w, y);
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = DEEP; ctx.beginPath();
  ctx.moveTo(x + w * .38, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * .62, y);
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sCamp(P) {
  const a = win(P, at('camp', 0), at('camp', .25), at('beitjibrin', 0), at('beitjibrin', .25)); if (a <= 0) return;
  psBg(SAND, '#d9c9a4');
  psLine(0, chh * .84, cw, chh * .84, STONE, 3, a * .6);
  // two rows of tight houses forming one alley
  const R = rng(14);
  for (let i = 0; i < 4; i++) {
    const h = chh * (.16 + R() * .1);
    psHouse(cw * (.04 + i * .13), chh * .84 - h, cw * .12, h, i % 2 ? '#cbb891' : PALE, a);
    psHouse(cw * (.58 + i * .11), chh * .84 - h, cw * .1, h, i % 2 ? PALE : '#cbb891', a);
  }
  // Handala mural on the nearest wall
  const t = ramp(P, at('camp', .3), at('camp', .9));
  psBox(cw * .4, chh * .34, cw * .2, chh * .3, '#efe6cf', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .4, chh * .34, cw * .2, chh * .3); ctx.globalAlpha = 1;
  psHandala(cw * .5, chh * .58, fs(2.4) * t, a * t);
  text('AL-AZZAH CAMP · BETHLEHEM', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('MURALS ON EVERY WALL', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a: a * t });
  chip('1,500 PEOPLE · 120 BUILDINGS', fs(3), fs(4.5), { size: 3, a });
}
function sBeitjibrin(P) {
  const a = win(P, at('beitjibrin', 0), at('beitjibrin', .25), at('walls', 0), at('walls', .25)); if (a <= 0) return;
  psBg('#f2e7cf', SAND);
  psHouse(cw * .12, chh * .46, cw * .18, chh * .24, PALE, a);
  psTree(cw * .38, chh * .7, fs(3), a);
  // the flight east: figures carrying bundles and documents
  const t = ramp(P, at('beitjibrin', .2), at('beitjibrin', .9));
  const xs = [.4, .5, .6, .7];
  for (let i = 0; i < 4; i++) {
    const x = cw * lerp(xs[i] - .12, xs[i], t);
    psFigure(x, chh * .82, fs(2), i % 2 ? TERRA : OLIVE, a);
    psBox(x + fs(1), chh * .72, fs(2), fs(1.6), '#5a4632', a);
  }
  psBox(cw * .82, chh * .6, cw * .1, chh * .14, PALE, a * t);
  text('DEEDS', cw * .87, chh * .69, { size: 2.2, align: 'center', fill: DEEP, a: a * t });
  text('BEIT JIBRIN · OCTOBER 1948', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('THE CAMP TAKES THE FAMILY NAME', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a: a * t });
  chip('THEY CARRIED THE HOUSE DOCUMENTS', fs(3), fs(4.5), { size: 3, a });
}
function sWalls(P) {
  const a = win(P, at('walls', 0), at('walls', .25), at('pflp', 0), at('pflp', .25)); if (a <= 0) return;
  psBg('#3a4450', DEEP);
  psBox(cw * .1, chh * .3, cw * .8, chh * .5, '#2c3540', a);
  ctx.globalAlpha = a * .5; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.beginPath();
  ctx.moveTo(cw * .1, chh * .47); ctx.lineTo(cw * .9, chh * .47);
  ctx.moveTo(cw * .1, chh * .63); ctx.lineTo(cw * .9, chh * .63); ctx.stroke(); ctx.globalAlpha = 1;
  const t = ramp(P, at('walls', .25), at('walls', .85));
  psFigure(cw * .3, chh * .8, fs(2.2), DEEP, a);
  psLine(cw * .31, chh * .66, cw * .4, chh * .56, DEEP, 3, a);
  psSpray(cw * .42, chh * .54, fs(3), '#e8b34b', a, t);
  const lines = ['TOMORROW: STRIKE', 'TUESDAY: DEMONSTRATION', 'A MARTYR IN BETHLEHEM'];
  for (let i = 0; i < 3; i++) {
    const lt = ramp(P, at('walls', .3 + i * .15), at('walls', .45 + i * .15)); if (lt <= 0) continue;
    text(lines[i], cw * .52, chh * (.4 + i * .11), { size: 2.7, fill: '#e8b34b', a: a * lt });
  }
  text('THE WALLS WERE THE ONLY MEDIA', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('IN THE MORNING, EVERYONE READ THEM', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: SKYBLUE, a: a * t });
  chip('WRITTEN AT NIGHT, MASKED', fs(3), fs(4.5), { size: 3, a });
}
function sPflp(P) {
  const a = win(P, at('pflp', 0), at('pflp', .25), at('arrest', 0), at('arrest', .25)); if (a <= 0) return;
  psBg(SAND, '#d9c9a4');
  psLine(0, chh * .84, cw, chh * .84, STONE, 3, a * .6);
  // a key of return, oversized
  const t = ramp(P, at('pflp', .2), at('pflp', .85));
  ring(cw * .34, chh * .46, fs(4.4), '#8a6d2f', 5, a);
  psLine(cw * .34, chh * .46 + fs(4.4), cw * .34, chh * (.46) + fs(4.4) + fs(7) * t, '#8a6d2f', 5, a);
  psLine(cw * .34, chh * .46 + fs(9), cw * (.34 + .05 * t), chh * .46 + fs(9), '#8a6d2f', 5, a * t);
  psLine(cw * .34, chh * .46 + fs(11), cw * (.34 + .04 * t), chh * .46 + fs(11), '#8a6d2f', 5, a * t);
  psHouse(cw * .62, chh * .5, cw * .22, chh * .26, PALE, a * t);
  psTree(cw * .9, chh * .76, fs(2.6), a * t);
  psFigure(cw * .14, chh * .84, fs(2.2), TERRA, a);
  text('AGAINST OSLO · FOR THE RETURN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('ART ALONE WAS NOT ENOUGH', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a: a * t });
  chip('HE JOINS THE PFLP', fs(3), fs(4.5), { size: 3, a });
}
function sArrest(P) {
  const a = win(P, at('arrest', 0), at('arrest', .25), at('interrogation', 0), at('interrogation', .25)); if (a <= 0) return;
  psBg('#2c3540', DEEP);
  psHouse(cw * .36, chh * .3, cw * .28, chh * .44, '#232c36', a);
  dot(cw * .46, chh * .44, fs(1), '#e8b34b', a * .7);
  psLine(0, chh * .84, cw, chh * .84, STONE, 3, a * .5);
  // jeeps and soldiers circling
  psBox(cw * .08, chh * .72, cw * .16, chh * .09, DEEP, a);
  psBox(cw * .76, chh * .72, cw * .16, chh * .09, DEEP, a);
  dot(cw * .12, chh * .82, fs(1.2), DEEP, a); dot(cw * .2, chh * .82, fs(1.2), DEEP, a);
  dot(cw * .8, chh * .82, fs(1.2), DEEP, a); dot(cw * .88, chh * .82, fs(1.2), DEEP, a);
  psFigure(cw * .28, chh * .84, fs(2), DEEP, a);
  psFigure(cw * .72, chh * .84, fs(2), DEEP, a);
  // the man in the doorway, five laser dots
  const t = ramp(P, at('arrest', .3), at('arrest', .9));
  psFigure(cw * .5, chh * .84, fs(2.4), TERRA, a * t);
  for (let i = 0; i < 5; i++) {
    const lt = ramp(P, at('arrest', .5 + i * .08), at('arrest', .58 + i * .08)); if (lt <= 0) continue;
    dot(cw * .5 + (i % 2 ? fs(1.2) : -fs(1.2)), chh * (.6 + Math.floor(i / 2) * .07), fs(.55), RED, a * lt);
  }
  text('15 APRIL 2004 · THE MEGAPHONE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('"YOU CANNOT ESCAPE"', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: RED, a: a * t });
  chip('FIVE LASER SIGHTS ON HIS BODY', fs(3), fs(4.5), { size: 3, a });
}
function sInterrogation(P) {
  const a = win(P, at('interrogation', 0), at('interrogation', .25), at('court', 0), at('court', .25)); if (a <= 0) return;
  psBg('#232c36', DEEP);
  // the fixed chair, white light, no window
  psBox(cw * .3, chh * .22, cw * .4, chh * .52, '#e8e4da', a * .92);
  const flicker = .75 + .25 * Math.sin(P * 90);
  dot(cw * .5, chh * .28, fs(1.6), '#fffbe8', a * flicker);
  psBox(cw * .46, chh * .52, cw * .08, chh * .18, DEEP, a);
  psLine(cw * .44, chh * .7, cw * .56, chh * .7, DEEP, 3, a);
  psFigure(cw * .5, chh * .7, fs(2.2), TERRA, a);
  ring(cw * .5, chh * .66, fs(1.6), STONE, 2, a * .8);
  // clock with no hands turning
  const t = ramp(P, at('interrogation', .2), at('interrogation', .9));
  ring(cw * .82, chh * .3, fs(3), PALE, 2.5, a);
  psLine(cw * .82, chh * .3, cw * .82 + Math.cos(t * 12) * fs(2), chh * .3 + Math.sin(t * 12) * fs(2), PALE, 2, a);
  text('AL-MUSKUBIYA · NO SUNLIGHT', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: PALE, a });
  text('NO DAY, NO NIGHT, NO TIME', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: SKYBLUE, a: a * t });
  chip('CHAINED TO A FIXED CHAIR', fs(3), fs(4.5), { size: 3, a });
}
function sCourt(P) {
  const a = win(P, at('court', 0), at('court', .25), at('cell', 0), at('cell', .25)); if (a <= 0) return;
  psBg('#ddd2b8', '#b8a97f');
  // ruined Beit Jibrin through the bus window
  psBox(cw * .12, chh * .26, cw * .76, chh * .42, '#e8dcc3', a);
  ctx.globalAlpha = a; ctx.strokeStyle = DEEP; ctx.lineWidth = 3; ctx.strokeRect(cw * .12, chh * .26, cw * .76, chh * .42); ctx.globalAlpha = 1;
  const t = ramp(P, at('court', .2), at('court', .9));
  psLine(cw * .3, chh * .68, cw * .34, chh * (.68 - .14 * t), STONE, 4, a);
  psLine(cw * .44, chh * .68, cw * .48, chh * (.68 - .1 * t), STONE, 4, a);
  psBox(cw * .58, chh * .56, cw * .14, chh * .12, PALE, a * t);
  ctx.globalAlpha = a * t; ctx.fillStyle = OLIVE; ctx.beginPath();
  ctx.arc(cw * .65, chh * .56, cw * .05, Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
  psTree(cw * .8, chh * .68, fs(2), a * t);
  psLine(cw * .12, chh * .68, cw * .88, chh * .68, STONE, 2, a);
  // bus below
  psBox(cw * .2, chh * .78, cw * .6, chh * .1, DEEP, a);
  dot(cw * .28, chh * .89, fs(1.4), DEEP, a); dot(cw * .72, chh * .89, fs(1.4), DEEP, a);
  text('THREE YEARS · PFLP MEMBERSHIP', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('THE BUS PASSES BEIT JIBRIN', cw / 2, chh * .96, { size: 2.8, align: 'center', fill: TERRA, a: a * t });
  chip('RUINS, AN OLD MOSQUE', fs(3), fs(4.5), { size: 3, a });
}
function sCell(P) {
  const a = win(P, at('cell', 0), at('cell', .25), at('circle', 0), at('circle', .25)); if (a <= 0) return;
  psBg('#3a4450', DEEP);
  psBox(cw * .14, chh * .24, cw * .72, chh * .56, '#2c3540', a);
  psBars(cw * .14, chh * .24, cw * .72, chh * .56, 9, a * .8);
  // bunk beds, seven men
  const t = ramp(P, at('cell', .2), at('cell', .9));
  for (let r = 0; r < 3; r++) {
    const y = chh * (.34 + r * .15);
    psLine(cw * .2, y, cw * .5, y, STONE, 3, a * t);
    psLine(cw * .2, y + fs(2), cw * .5, y + fs(2), STONE, 2, a * t * .6);
  }
  psFigure(cw * .62, chh * .8, fs(1.8), TERRA, a);
  psFigure(cw * .7, chh * .8, fs(1.8), SKYBLUE, a);
  psFigure(cw * .78, chh * .8, fs(1.8), OLIVE, a);
  // the hidden phone under the tile
  psBox(cw * .3, chh * .74, fs(2.4), fs(3.4), '#e8b34b', a * t);
  text('SEVEN MEN · TEN BY FIFTEEN FEET', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: PALE, a });
  text('A PHONE HIDDEN UNDER THE FLOOR', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a: a * t });
  chip("BE'ER SHEVA PRISON", fs(3), fs(4.5), { size: 3, a });
}
function sCircle(P) {
  const a = win(P, at('circle', 0), at('circle', .25), at('visits', 0), at('visits', .25)); if (a <= 0) return;
  psBg('#3a4450', DEEP);
  const cx = cw * .5, cy = chh * .52, rx = cw * .3, ry = chh * .2;
  ctx.globalAlpha = a * .5; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
  // forty men walking; direction flips at the clap
  const walk = ramp(P, at('circle', .1), at('circle', .95));
  const dir = walk < .5 ? 1 : -1;
  const phase = walk < .5 ? walk * 2 : (1 - walk) * 2;
  for (let i = 0; i < 10; i++) {
    const ang = phase * Math.PI * 2 * dir + i * (Math.PI * 2 / 10);
    const x = cx + Math.cos(ang) * rx, y = cy + Math.sin(ang) * ry;
    psFigure(x, y + fs(2), fs(1.3), i === 0 ? TERRA : PALE, a);
  }
  text('HALF AN HOUR CLOCKWISE…', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('…HALF COUNTER-CLOCKWISE', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: SKYBLUE, a: a * ramp(P, at('circle', .55), at('circle', .8)) });
  chip('THE CIRCLE OF OUR LIFE', fs(3), fs(4.5), { size: 3, a });
}
function sVisits(P) {
  const a = win(P, at('visits', 0), at('visits', .25), at('desert', 0), at('desert', .25)); if (a <= 0) return;
  psBg('#ddd2b8', '#b8a97f');
  // the glass between them
  psBox(cw * .47, chh * .24, cw * .06, chh * .5, SKYBLUE, a * .55);
  psLine(cw * .47, chh * .24, cw * .53, chh * .74, SKYBLUE, 2, a * .6);
  psFigure(cw * .36, chh * .78, fs(2.4), TERRA, a);
  psFigure(cw * .64, chh * .78, fs(2.4), OLIVE, a);
  psFigure(cw * .72, chh * .78, fs(2.4), '#5a4632', a);
  // telephones to ears
  psLine(cw * .36, chh * .64, cw * .4, chh * .6, DEEP, 3, a);
  psLine(cw * .64, chh * .64, cw * .6, chh * .6, DEEP, 3, a);
  const t = ramp(P, at('visits', .3), at('visits', .9));
  text('"THE FOOD IS GOOD"', cw * .3, chh * .32, { size: 2.5, align: 'center', fill: TERRA, a: a * t });
  text('"EVERYTHING IS FINE"', cw * .7, chh * .32, { size: 2.5, align: 'center', fill: OLIVE, a: a * t });
  text('45 MINUTES · EIGHT HOURS OF TRAVEL', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('LYING TO KEEP EACH OTHER HAPPY', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a: a * t });
  chip('BEHIND GLASS', fs(3), fs(4.5), { size: 3, a });
}
function sDesert(P) {
  const a = win(P, at('desert', 0), at('desert', .25), at('release', 0), at('release', .25)); if (a <= 0) return;
  psBg('#f2e0b8', '#e3c98f');
  dot(cw * .5, chh * .2, fs(4), '#e8b34b', a);
  ring(cw * .5, chh * .2, fs(6), '#e8b34b', 2, a * .5);
  // the high wall, men hugging its shade
  psBox(cw * .06, chh * .34, cw * .88, chh * .4, STONE, a);
  psBox(cw * .06, chh * .74, cw * .88, chh * .06, '#7a6d52', a * .8);
  psTent(cw * .14, chh * .9, cw * .24, chh * .18, a);
  psTent(cw * .62, chh * .9, cw * .24, chh * .18, a);
  const t = ramp(P, at('desert', .2), at('desert', .9));
  for (let i = 0; i < 4; i++) psFigure(cw * (.44 + i * .045), chh * .8, fs(1.5), DEEP, a * t);
  text('NAQAB · 104 DEGREES', cw / 2, chh * .12, { size: 2.9, align: 'center', fill: '#8a5a1d', a });
  text('EIGHT MONTHS IN A TENT', cw / 2, chh * .96, { size: 2.8, align: 'center', fill: TERRA, a: a * t });
  chip('SHADE ONLY BY THE WALL', fs(3), fs(4.5), { size: 3, a });
}
function sRelease(P) {
  const a = win(P, at('release', 0), at('release', .25), at('checkpoint', 0), at('checkpoint', .25)); if (a <= 0) return;
  psBg('#f2e7cf', SAND);
  psHouse(cw * .38, chh * .3, cw * .24, chh * .26, PALE, a);
  psLine(0, chh * .84, cw, chh * .84, STONE, 3, a * .6);
  // a hundred people waiting; one man carried on shoulders
  const t = ramp(P, at('release', .2), at('release', .9));
  const R = rng(21);
  for (let i = 0; i < 12; i++) {
    const x = cw * (.1 + R() * .8), y = chh * (.8 + R() * .04);
    psFigure(x, y, fs(1.5), i % 3 ? OLIVE : TERRA, a * t);
  }
  psFigure(cw * .5, chh * .72, fs(2.2), TERRA, a);
  psFigure(cw * .5, chh * .84, fs(2), DEEP, a);
  psLine(cw * .44, chh * .8, cw * .56, chh * .8, DEEP, 3, a);
  text('RELEASED IN JENIN · 2007', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('A HUNDRED PEOPLE WAITING', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a: a * t });
  chip('CARRIED ON SHOULDERS', fs(3), fs(4.5), { size: 3, a });
}
function sCheckpoint(P) {
  const a = win(P, at('checkpoint', 0), at('checkpoint', .25), at('graffiti', 0), at('graffiti', .25)); if (a <= 0) return;
  psBg('#ddd2b8', '#b8a97f');
  // the barrier between Bethlehem and Ramallah
  psBox(cw * .46, chh * .26, cw * .08, chh * .5, STONE, a);
  const t = ramp(P, at('checkpoint', .2), at('checkpoint', .85));
  psLine(cw * .46, chh * .44, lerp(cw * .46, cw * .2, t), chh * (.44 - .14 * t), RED, 4, a);
  psHouse(cw * .08, chh * .5, cw * .16, chh * .2, PALE, a);
  psHouse(cw * .76, chh * .5, cw * .16, chh * .2, PALE, a);
  psFigure(cw * .36, chh * .82, fs(2.2), TERRA, a);
  psFigure(cw * .64, chh * .82, fs(2.2), OLIVE, a * t);
  psFigure(cw * .5, chh * .82, fs(2.2), DEEP, a);
  text('BETHLEHEM', cw * .16, chh * .44, { size: 2.4, align: 'center', fill: '#6b5836', a });
  text('RAMALLAH', cw * .84, chh * .44, { size: 2.4, align: 'center', fill: '#6b5836', a });
  text('ONE HOUR BECOMES HOURS', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('"THE OCCUPATION WILL EVEN STOP LOVE"', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a: a * t });
  chip('ENGAGED, ACROSS A CHECKPOINT', fs(3), fs(4.5), { size: 3, a });
}
function sGraffiti(P) {
  const a = ramp(P, at('graffiti', 0), at('graffiti', .3)); if (a <= 0) return;
  psBg('#f2e7cf', SAND);
  // small square canvases: the world through bars
  const cols = [SKYBLUE, OLIVE, TERRA, '#e8b34b', SKYBLUE, OLIVE];
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('graffiti', .15 + i * .1), at('graffiti', .3 + i * .1)); if (t <= 0) continue;
    const x = cw * (.08 + (i % 3) * .22), y = chh * (.24 + Math.floor(i / 3) * .26);
    psBox(x, y, cw * .18, chh * .2, cols[i], a * t * .85);
    psBars(x, y, cw * .18, chh * .2, 4, a * t * .9);
  }
  // the artist painting the main street wall
  const t = ramp(P, at('graffiti', .5), at('graffiti', .95));
  psBox(cw * .74, chh * .3, cw * .2, chh * .42, '#efe6cf', a);
  psHandala(cw * .84, chh * .62, fs(2.6) * t, a * t);
  psFigure(cw * .68, chh * .84, fs(2.2), TERRA, a);
  psLine(cw * .68, chh * .7, cw * .76, chh * .58, TERRA, 3, a);
  text('"ART IS RESISTANCE"', cw / 2, chh * .15, { size: 3.1, align: 'center', fill: TERRA, a });
  text('FOR THOUSANDS NOBODY KNOWS ABOUT', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#6b5836', a: a * t });
}

scrollStory(P => {
  sCamp(P); sBeitjibrin(P); sWalls(P); sPflp(P); sArrest(P); sInterrogation(P);
  sCourt(P); sCell(P); sCircle(P); sVisits(P); sDesert(P); sRelease(P);
  sCheckpoint(P); sGraffiti(P);
  paperTop(.6);
});
