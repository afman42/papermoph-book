/* story.js — Palestine Speaks, "Riyam Kafri Abu Laban": one scene per step, drawn from P alone. */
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
function psHouse(x, y, w, h, wall, roof, a) {
  psBox(x, y, w, h, wall, a);
  ctx.globalAlpha = a; ctx.fillStyle = roof; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w / 2, y - h * .45); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psBox(x + w * .38, y + h * .4, w * .24, h * .6, DEEP, a * .8);
}
function psTree(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = '#5a4a3a'; ctx.lineWidth = Math.max(2, s * .18); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * 1.2); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y - s * 1.7, s * .85, OLIVE, a); dot(x - s * .6, y - s * 1.3, s * .55, OLIVE, a * .85); dot(x + s * .6, y - s * 1.3, s * .55, OLIVE, a * .85);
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
function psBook(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x - s, y - s * .3); ctx.lineTo(x - s, y + s * .5); ctx.lineTo(x, y + s * .8);
  ctx.lineTo(x + s, y + s * .5); ctx.lineTo(x + s, y - s * .3); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function psCar(x, y, s, col, a) {
  psBox(x, y, s * 2.2, s * .55, col, a);
  psBox(x + s * .45, y - s * .45, s * 1.2, s * .5, col, a);
  dot(x + s * .5, y + s * .6, s * .3, DEEP, a); dot(x + s * 1.7, y + s * .6, s * .3, DEEP, a);
}
function psCheck(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .22); ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.lineTo(x - s * .3, y + s * .7); ctx.lineTo(x + s, y - s * .8); ctx.stroke(); ctx.globalAlpha = 1;
}

function sIdcard(P) {
  const a = win(P, at('idcard', 0), at('idcard', .25), at('intifada', 0), at('intifada', .25)); if (a <= 0) return;
  psBg('#cfe0ea', SAND);
  psBox(0, chh * .8, cw, chh * .2, OLIVE, a * .5);
  // two ID cards: mother has one, father waits
  psBox(cw * .14, chh * .34, cw * .2, chh * .28, PALE, a);
  psBox(cw * .14, chh * .34, cw * .2, chh * .06, OLIVE, a);
  dot(cw * .19, chh * .48, fs(1.6), TERRA, a);
  psBox(cw * .24, chh * .46, cw * .08, chh * .03, STONE, a);
  psBox(cw * .24, chh * .51, cw * .08, chh * .03, STONE, a);
  psCheck(cw * .29, chh * .58, fs(1.2), OLIVE, a);
  const grow = ramp(P, at('idcard', .35), at('idcard', .9));
  psBox(cw * .58, chh * .34, cw * .2, chh * .28, '#d8cfc0', a * (.4 + .6 * grow));
  psBox(cw * .58, chh * .34, cw * .2, chh * .06, STONE, a * (.4 + .6 * grow));
  dot(cw * .63, chh * .48, fs(1.6), SKYBLUE, a * (.4 + .6 * grow));
  text('?', cw * .72, chh * .53, { size: 4, align: 'center', fill: RED, a: a * (1 - grow * .7) });
  psCheck(cw * .73, chh * .58, fs(1.2), OLIVE, a * grow);
  // baby, then brother
  dot(cw * .44, chh * .74, fs(1.2), TERRA, a);
  dot(cw * .5, chh * .74, fs(1.2), SKYBLUE, a * grow);
  text('NO ID FOR FATHER — ABROAD IN 1967', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: DEEP, a });
  text('A GIRL DIDN\'T COUNT — A BOY DID', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a: a * grow });
  chip('BORN IN AMMAN, 1978', fs(3), fs(4.5), { size: 3, a });
}
function sIntifada(P) {
  const a = win(P, at('intifada', 0), at('intifada', .25), at('school', 0), at('school', .25)); if (a <= 0) return;
  psBg('#c9c2b0', SAND);
  psBox(0, chh * .8, cw, chh * .2, STONE, a * .55);
  psHouse(cw * .12, chh * .54, cw * .18, chh * .26, PALE, TERRA, a);
  // knitted navy V-neck shirt
  const grow = ramp(P, at('intifada', .3), at('intifada', .9));
  const sx = cw * .52, sy = chh * .4;
  psBox(sx, sy, cw * .16, chh * .26, '#2c3a5a', a * grow);
  ctx.globalAlpha = a * grow; ctx.fillStyle = SAND; ctx.beginPath();
  ctx.moveTo(sx + cw * .05, sy); ctx.lineTo(sx + cw * .08, sy + chh * .07); ctx.lineTo(sx + cw * .11, sy); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psBox(sx - cw * .045, sy + chh * .02, cw * .045, chh * .1, '#2c3a5a', a * grow);
  psBox(sx + cw * .16, sy + chh * .02, cw * .045, chh * .1, '#2c3a5a', a * grow);
  // yarn ball + needles
  dot(cw * .78, chh * .72, fs(1.6), '#2c3a5a', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .78, chh * .72); ctx.lineTo(cw * .7, chh * .6);
  ctx.moveTo(cw * .79, chh * .71); ctx.lineTo(cw * .74, chh * .58); ctx.stroke(); ctx.globalAlpha = 1;
  // microphone for BBC
  psFigure(cw * .36, chh * .84, fs(1.2), TERRA, a);
  psBox(cw * .39, chh * .64, cw * .02, chh * .07, DEEP, a);
  dot(cw * .4, chh * .63, fs(.7), DEEP, a);
  text('AGE EIGHT, TO THE BBC', cw / 2, chh * .2, { size: 3, align: 'center', fill: DEEP, a });
  text('WE WANT OUR FREEDOM', cw / 2, chh * .92, { size: 3, align: 'center', fill: TERRA, a });
  chip('KNITTING FOR PRISONERS', fs(3), fs(4.5), { size: 3, a });
}
function sSchool(P) {
  const a = win(P, at('school', 0), at('school', .25), at('oslo', 0), at('oslo', .25)); if (a <= 0) return;
  psBg('#c9c2b0', SAND);
  psBox(0, chh * .82, cw, chh * .18, OLIVE, a * .5);
  // closed school with X
  psHouse(cw * .08, chh * .5, cw * .2, chh * .3, '#cbbfa5', '#8a94a0', a * .8);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .11, chh * .52); ctx.lineTo(cw * .25, chh * .76);
  ctx.moveTo(cw * .25, chh * .52); ctx.lineTo(cw * .11, chh * .76); ctx.stroke(); ctx.globalAlpha = 1;
  // home classroom: mother + kids with books
  psHouse(cw * .52, chh * .5, cw * .24, chh * .3, PALE, TERRA, a);
  const grow = ramp(P, at('school', .3), at('school', .9));
  psFigure(cw * .64, chh * .84, fs(1.8), TERRA, a);
  for (let i = 0; i < 4; i++) {
    const x = cw * (.48 + i * .11);
    psFigure(x, chh * .86, fs(1), OLIVE, a * grow);
    psBook(x, chh * .78, fs(1.2), '#d8cfc0', a * grow);
  }
  // assignment shuttle arrow
  psArrow(cw * .32, chh * .44, cw * (.32 + .18 * grow), chh * .44, OLIVE, a, 3);
  text('SCHOOLS SHUT — DISTANCE LEARNING', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: DEEP, a });
  text('MOTHER TEACHES THE NEIGHBORHOOD', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: OLIVE, a: a * grow });
  chip('FRIENDS SCHOOL, EVERY TWO WEEKS', fs(3), fs(4.5), { size: 2.7, a });
}
function sOslo(P) {
  const a = win(P, at('oslo', 0), at('oslo', .25), at('earlham', 0), at('earlham', .25)); if (a <= 0) return;
  psBg('#b8ccd8', SAND);
  psBox(0, chh * .82, cw, chh * .18, OLIVE, a * .5);
  // hologram peace: shimmering circle
  const grow = ramp(P, at('oslo', .25), at('oslo', .9));
  ring(cw * .5, chh * .48, fs(7), SKYBLUE, 2.5, a * .8);
  ring(cw * .5, chh * .48, fs(5.4), SKYBLUE, 2, a * .5);
  dot(cw * .5, chh * .48, fs(1.6), SKYBLUE, a * .7);
  // city gates opening
  const cities = ['JERUSALEM', 'HAIFA', 'JAFFA'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('oslo', .3 + i * .15), at('oslo', .55 + i * .15)); if (t <= 0) continue;
    const x = cw * (.2 + i * .28);
    psBox(x, chh * (.72 - .14 * t), cw * .1, chh * .14 * t, PALE, a * t);
    psBox(x + cw * .03, chh * (.72 - .18 * t), cw * .04, chh * .04 * t, TERRA, a * t);
    text(cities[i], x + cw * .05, chh * .79, { size: 2.2, align: 'center', fill: DEEP, a: a * t });
  }
  // music note for normal teenager
  dot(cw * .84, chh * .3, fs(1), TERRA, a * grow);
  ctx.globalAlpha = a * grow; ctx.strokeStyle = TERRA; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .84 + fs(1), chh * .3); ctx.lineTo(cw * .84 + fs(1), chh * .2); ctx.lineTo(cw * .88, chh * .22); ctx.stroke(); ctx.globalAlpha = 1;
  text('OSLO 1993 — DOORS OPEN', cw / 2, chh * .18, { size: 3, align: 'center', fill: DEEP, a });
  text('BUT THE PEACE FELT LIKE A HOLOGRAM', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: SKYBLUE, a });
  chip('JUST LIKE ANY OTHER TEENAGER', fs(3), fs(4.5), { size: 2.8, a });
}
function sEarlham(P) {
  const a = win(P, at('earlham', 0), at('earlham', .25), at('roadtrip', 0), at('roadtrip', .25)); if (a <= 0) return;
  psBg('#cfe0ea', SAND);
  psBox(0, chh * .82, cw, chh * .18, OLIVE, a * .55);
  // college building
  psBox(cw * .34, chh * .42, cw * .32, chh * .34, PALE, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(cw * .32, chh * .42); ctx.lineTo(cw * .5, chh * .3); ctx.lineTo(cw * .68, chh * .42); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) psBox(cw * (.38 + i * .07), chh * .5, cw * .035, chh * .2, STONE, a * .8);
  // chemistry flask
  const grow = ramp(P, at('earlham', .35), at('earlham', .9));
  const fx = cw * .8, fy = chh * .66;
  ctx.globalAlpha = a * grow; ctx.strokeStyle = DEEP; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(fx - fs(.8), fy - fs(3.4)); ctx.lineTo(fx + fs(.8), fy - fs(3.4));
  ctx.moveTo(fx - fs(.8), fy - fs(3.4)); ctx.lineTo(fx - fs(2.2), fy + fs(2));
  ctx.lineTo(fx + fs(2.2), fy + fs(2)); ctx.lineTo(fx + fs(.8), fy - fs(3.4)); ctx.stroke(); ctx.globalAlpha = 1;
  psBox(fx - fs(1.8), fy + fs(.6), fs(3.6), fs(1.3), OLIVE, a * grow * .8);
  dot(fx - fs(.6), fy - fs(.4), fs(.5), OLIVE, a * grow); dot(fx + fs(.7), fy - fs(1.4), fs(.4), OLIVE, a * grow);
  // grade swap C -> A
  text('C', cw * .2, chh * .5, { size: 4, align: 'center', fill: RED, a: a * (1 - grow * .6) });
  psArrow(cw * .24, chh * .48, cw * (.24 + .08 * grow), chh * .48, OLIVE, a * grow, 3);
  text('A', cw * .36, chh * .5, { size: 4, align: 'center', fill: OLIVE, a: a * grow });
  text('EARLHAM — FULL SCHOLARSHIP', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: DEEP, a });
  text('M.D. BECOMES Ph.D.', cw / 2, chh * .92, { size: 3, align: 'center', fill: OLIVE, a: a * grow });
  chip('ORGANIC CHEMISTRY WINS', fs(3), fs(4.5), { size: 3, a });
}
function sRoadtrip(P) {
  const a = win(P, at('roadtrip', 0), at('roadtrip', .25), at('september', 0), at('september', .25)); if (a <= 0) return;
  psBg('#d8e6ee', SAND);
  dot(cw * .86, chh * .2, fs(3), '#e8b34b', a);
  psBox(0, chh * .74, cw, chh * .26, OLIVE, a * .55);
  // winding road
  const grow = ramp(P, at('roadtrip', .2), at('roadtrip', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = '#5a6572'; ctx.lineWidth = fs(2.2); ctx.beginPath();
  ctx.moveTo(cw * .05, chh * .8);
  ctx.bezierCurveTo(cw * .35, chh * .55, cw * .6, chh * .9, cw * .95, chh * .62); ctx.stroke(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.setLineDash([fs(1.5), fs(1.2)]); ctx.beginPath();
  ctx.moveTo(cw * .05, chh * .8);
  ctx.bezierCurveTo(cw * .35, chh * .55, cw * .6, chh * .9, cw * .95, chh * .62); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  // car traveling
  const cxp = lerp(cw * .08, cw * .82, grow), cyp = chh * (.78 - .12 * Math.sin(grow * 3.14));
  psCar(cxp, cyp, fs(1.8), TERRA, a);
  // state line markers
  for (let i = 0; i < 3; i++) {
    const x = cw * (.3 + i * .25);
    psBox(x, chh * .4, cw * .015, chh * .2, STONE, a * .7);
    text('STATE LINE', x + cw * .01, chh * .38, { size: 1.9, fill: STONE, a });
  }
  text('DRIVE ANYWHERE, FOR HOURS', cw / 2, chh * .2, { size: 3, align: 'center', fill: DEEP, a });
  text('TENNESSEE AND BACK IN A DAY', cw / 2, chh * .92, { size: 2.9, align: 'center', fill: OLIVE, a });
  chip('IN LOVE WITH THE ROAD TRIP', fs(3), fs(4.5), { size: 3, a });
}
function sSeptember(P) {
  const a = win(P, at('september', 0), at('september', .25), at('return', 0), at('return', .25)); if (a <= 0) return;
  psBg('#5a6572', DEEP);
  psBox(0, chh * .84, cw, chh * .16, '#232c36', a);
  // classroom: teacher + whispering students
  psFigure(cw * .3, chh * .8, fs(2.2), TERRA, a);
  psBook(cw * .3, chh * .68, fs(1.6), PALE, a);
  for (let i = 0; i < 4; i++) {
    const x = cw * (.52 + i * .11);
    psFigure(x, chh * .82, fs(1.4), '#8a94a0', a);
  }
  const grow = ramp(P, at('september', .3), at('september', .85));
  // whisper bubble
  psBox(cw * .55, chh * .34, cw * .3, chh * .1, PALE, a * grow);
  text('"SHE\'S PALESTINIAN..."', cw * .7, chh * .405, { size: 2.2, align: 'center', fill: RED, a: a * grow });
  // tear
  dot(cw * .315, chh * (.56 + .04 * grow), fs(.5), SKYBLUE, a * grow);
  // sweet potato pie
  dot(cw * .18, chh * .88, fs(2), '#d8a05a', a);
  dot(cw * .18, chh * .88, fs(1.4), '#c97a3a', a);
  text('SEPTEMBER 11, 2001', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('A LIFE OF EXPLAINING MYSELF? NO.', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#e8b34b', a: a * grow });
  chip('STILL MAKES SWEET POTATO PIE', fs(3), fs(4.5), { size: 2.7, a });
}
function sReturn(P) {
  const a = win(P, at('return', 0), at('return', .25), at('rhythm', 0), at('rhythm', .25)); if (a <= 0) return;
  psBg('#c9c2b0', SAND);
  psBox(0, chh * .82, cw, chh * .18, STONE, a * .5);
  // the wall cutting through
  const grow = ramp(P, at('return', .25), at('return', .9));
  psBox(cw * .46, chh * (.82 - .5 * grow), cw * .05, chh * .5 * grow, '#8a94a0', a);
  psBox(cw * .44, chh * (.82 - .5 * grow), cw * .09, chh * .04, '#8a94a0', a * grow);
  // Qalandiya crowd (left, dense small figures)
  for (let i = 0; i < 8; i++) psFigure(cw * (.08 + (i % 4) * .07), chh * (.8 + Math.floor(i / 4) * .05), fs(.9), STONE, a);
  // Ramallah towers (right)
  psBox(cw * .62, chh * .42, cw * .1, chh * .4, PALE, a);
  psBox(cw * .75, chh * .5, cw * .09, chh * .32, PALE, a * .9);
  psBox(cw * .86, chh * .56, cw * .08, chh * .26, PALE, a * .8);
  for (let i = 0; i < 6; i++) psBox(cw * (.64 + (i % 2) * .04), chh * (.48 + Math.floor(i / 2) * .09), cw * .02, chh * .04, '#e8b34b', a);
  // plane arrow home
  psArrow(cw * .12, chh * .3, cw * (.12 + .3 * grow), chh * .3, TERRA, a, 3);
  text('JANUARY 2007 — HOME AGAIN', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: DEEP, a });
  text('THE WALL, SEEN FOR THE FIRST TIME', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: RED, a: a * grow });
  chip('QALANDIYA → RAMALLAH', fs(3), fs(4.5), { size: 3, a });
}
function sRhythm(P) {
  const a = win(P, at('rhythm', 0), at('rhythm', .25), at('wedding', 0), at('wedding', .25)); if (a <= 0) return;
  psBg('#d8e6ee', SAND);
  psBox(0, chh * .82, cw, chh * .18, OLIVE, a * .55);
  // heartbeat rhythm line
  const grow = ramp(P, at('rhythm', .2), at('rhythm', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = TERRA; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .08, chh * .34);
  ctx.lineTo(cw * (.08 + .2 * grow), chh * .34);
  ctx.lineTo(cw * (.08 + .26 * grow), chh * .24);
  ctx.lineTo(cw * (.08 + .32 * grow), chh * .44);
  ctx.lineTo(cw * (.08 + .38 * grow), chh * .34);
  ctx.lineTo(cw * (.08 + .62 * grow), chh * .34);
  ctx.lineTo(cw * (.08 + .68 * grow), chh * .24);
  ctx.lineTo(cw * (.08 + .74 * grow), chh * .44);
  ctx.lineTo(cw * (.08 + .8 * grow), chh * .34); ctx.stroke(); ctx.globalAlpha = 1;
  // university + graduates
  psHouse(cw * .36, chh * .52, cw * .28, chh * .3, PALE, OLIVE, a);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('rhythm', .4 + i * .09), at('rhythm', .6 + i * .09)); if (t <= 0) continue;
    const x = cw * (.3 + i * .1);
    psFigure(x, chh * .86, fs(1.1), DEEP, a * t);
    psBox(x - fs(.9), chh * .68, fs(1.8), fs(.5), DEEP, a * t);
  }
  text('A RHYTHM THAT GETS UNDER YOUR SKIN', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: DEEP, a });
  text('FIRST CHEMISTRY CLASS — 2014', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: OLIVE, a: a * grow });
  chip('AL-QUDS + BARD, 2010', fs(3), fs(4.5), { size: 3, a });
}
function sWedding(P) {
  const a = win(P, at('wedding', 0), at('wedding', .25), at('blog', 0), at('blog', .25)); if (a <= 0) return;
  psBg('#e8dcc3', '#d8c9a8');
  psBox(0, chh * .84, cw, chh * .16, TERRA, a * .35);
  // bride + groom
  psFigure(cw * .42, chh * .82, fs(2.4), PALE, a);
  psFigure(cw * .56, chh * .82, fs(2.4), DEEP, a);
  const grow = ramp(P, at('wedding', .3), at('wedding', .9));
  // gold lira headpiece: arc of coins
  for (let i = 0; i < 7; i++) {
    const ang = Math.PI * (.15 + i * .117);
    const x = cw * .42 + Math.cos(ang) * fs(2.2), y = chh * .82 - fs(2.4) * 1.6 - Math.sin(ang) * fs(1.6);
    dot(x, y, fs(.65), '#e8b34b', a * grow);
    ring(x, y, fs(.65), '#b8860b', 1.5, a * grow);
  }
  // ring exchange
  ring(cw * .49, chh * .6, fs(1.3), '#e8b34b', 3, a * grow);
  // crowd of guests
  for (let i = 0; i < 10; i++) {
    const x = cw * (.08 + i * .09);
    if (x > cw * .36 && x < cw * .62) continue;
    psFigure(x, chh * .88, fs(1), i % 2 ? OLIVE : SKYBLUE, a * .8);
  }
  // twins
  dot(cw * .7, chh * .8, fs(.9), TERRA, a * grow); dot(cw * .75, chh * .8, fs(.9), SKYBLUE, a * grow);
  text('MARCH 2011 — 700 GUESTS', cw / 2, chh * .2, { size: 3, align: 'center', fill: DEEP, a });
  text('200 YEARS OF GOLD LIRAS', cw / 2, chh * .93, { size: 3, align: 'center', fill: '#b8860b', a: a * grow });
  chip('PROPOSED BEFORE 360 GUESTS', fs(3), fs(4.5), { size: 2.8, a });
}
function sBlog(P) {
  const a = win(P, at('blog', 0), at('blog', .25), at('checkpoints', 0), at('checkpoints', .25)); if (a <= 0) return;
  psBg('#d8e6ee', SAND);
  psBox(0, chh * .82, cw, chh * .18, OLIVE, a * .55);
  psTree(cw * .2, chh * .82, fs(4), a);
  // big olive
  dot(cw * .2, chh * .44, fs(1.6), OLIVE, a);
  dot(cw * .2, chh * .44, fs(1), '#55663d', a);
  // writing desk: paper + pen
  const grow = ramp(P, at('blog', .3), at('blog', .9));
  psBox(cw * .44, chh * .42, cw * .34, chh * .38, PALE, a);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('blog', .35 + i * .1), at('blog', .55 + i * .1)); if (t <= 0) continue;
    psBox(cw * .48, chh * (.48 + i * .055), cw * .26 * t, chh * .025, STONE, a * .8);
  }
  // pen
  ctx.globalAlpha = a * grow; ctx.strokeStyle = TERRA; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * (.5 + .22 * grow), chh * (.76 - .1 * grow)); ctx.lineTo(cw * (.56 + .22 * grow), chh * (.66 - .1 * grow)); ctx.stroke(); ctx.globalAlpha = 1;
  // two village houses (1948)
  psHouse(cw * .08, chh * .62, cw * .1, chh * .18, '#cbbfa5', '#8a94a0', a * .7);
  psHouse(cw * .82, chh * .62, cw * .1, chh * .18, '#cbbfa5', '#8a94a0', a * .7);
  text('THE BIG OLIVE — A BLOG BEGINS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: DEEP, a });
  text('THE WRITER IN ME, DISCOVERED', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: OLIVE, a: a * grow });
  chip('ABU SHUSHA · ZAKARIYYA, 1948', fs(3), fs(4.5), { size: 2.8, a });
}
function sCheckpoints(P) {
  const a = win(P, at('checkpoints', 0), at('checkpoints', .25), at('students', 0), at('students', .25)); if (a <= 0) return;
  psBg('#8a94a0', DEEP);
  psBox(0, chh * .78, cw, chh * .22, '#2c3540', a);
  // road with queue of cars
  psBox(0, chh * .7, cw, chh * .1, '#3d4a5a', a);
  for (let i = 0; i < 4; i++) psCar(cw * (.1 + i * .13), chh * .71, fs(1.4), i === 0 ? TERRA : STONE, a);
  // checkpoint barrier + tower
  const grow = ramp(P, at('checkpoints', .3), at('checkpoints', .85));
  psBox(cw * .68, chh * .42, cw * .1, chh * .28, '#3d4a5a', a);
  psBox(cw * .66, chh * .38, cw * .14, chh * .06, '#3d4a5a', a);
  psBox(cw * .7, chh * .4, cw * .06, chh * .03, '#e8b34b', a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(cw * .68, chh * .7); ctx.lineTo(cw * (.68 - .14 * (1 - grow)), chh * (.7 - .1 * grow)); ctx.stroke(); ctx.globalAlpha = 1;
  // clock
  ring(cw * .2, chh * .34, fs(3.4), PALE, 2.5, a);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .34); ctx.lineTo(cw * .2, chh * .28);
  ctx.moveTo(cw * .2, chh * .34); ctx.lineTo(cw * (.2 + .06 * grow), chh * .37); ctx.stroke(); ctx.globalAlpha = 1;
  // ambulance standby
  psBox(cw * .82, chh * .62, cw * .13, chh * .08, PALE, a * grow);
  psBox(cw * .875, chh * .64, cw * .02, chh * .04, RED, a * grow);
  psBox(cw * .86, chh * .655, cw * .05, chh * .015, RED, a * grow);
  text('POP-UP CHECKPOINTS RULE THE DAY', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: PALE, a });
  text('AMBULANCE ON STANDBY IN BETHLEHEM', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a: a * grow });
  chip('EVERY OUTING NEEDS A PLAN B', fs(3), fs(4.5), { size: 2.8, a });
}
function sStudents(P) {
  const a = ramp(P, at('students', 0), at('students', .3)); if (a <= 0) return;
  psBg('#d8e6ee', SAND);
  psBox(0, chh * .82, cw, chh * .18, OLIVE, a * .55);
  // classroom semicircle with Hamlet book
  psFigure(cw * .5, chh * .56, fs(2.2), TERRA, a);
  psBook(cw * .5, chh * .68, fs(2), '#2c3a5a', a);
  const grow = ramp(P, at('students', .3), at('students', .9));
  const cols = [OLIVE, SKYBLUE, TERRA, STONE, OLIVE];
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('students', .3 + i * .1), at('students', .5 + i * .1)); if (t <= 0) continue;
    const x = cw * (.26 + i * .12);
    const dim = i === 2 ? .45 : 1;
    psFigure(x, chh * .84, fs(1.3), cols[i], a * t * dim);
    psBook(x, chh * .76, fs(1.3), '#d8cfc0', a * t * dim);
  }
  // pen
  ctx.globalAlpha = a * grow; ctx.strokeStyle = TERRA; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .78, chh * .36); ctx.lineTo(cw * .84, chh * .26); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .78, chh * .36, fs(.6), TERRA, a * grow);
  text('HAMLET, FROM A PALESTINIAN PERSPECTIVE', cw / 2, chh * .18, { size: 2.5, align: 'center', fill: DEEP, a });
  text('CHOOSE THE PEN AND THE BOOK', cw / 2, chh * .93, { size: 3, align: 'center', fill: OLIVE, a: a * grow });
  chip('LIBERATION THROUGH EDUCATION', fs(3), fs(4.5), { size: 2.8, a });
}

scrollStory(P => {
  sIdcard(P); sIntifada(P); sSchool(P); sOslo(P); sEarlham(P); sRoadtrip(P);
  sSeptember(P); sReturn(P); sRhythm(P); sWedding(P); sBlog(P); sCheckpoints(P); sStudents(P);
  paperTop(.6);
});
