/* story.js — Ten Myths About Israel, chapter 6 "The June 1967 War Was a War of 'No Choice'": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#171410', OLIVE = '#6b7c4a', TERRA = '#8a6d2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function tmBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function tmFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function tmBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function tmHouse(x, y, w, h, col, a) {
  tmBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function tmTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function tmHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function tmLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function tmJet(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x + s, y); ctx.lineTo(x - s * .6, y - s * .28); ctx.lineTo(x - s * .35, y); ctx.lineTo(x - s * .6, y + s * .28); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sBenchmark(P) {
  const a = win(P, at('benchmark', 0), at('benchmark', .25), at('mistake', 0), at('mistake', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const rise = ramp(P, at('benchmark', .2), at('benchmark', .85));
  tmBox(cw * .2, chh * .62 - chh * .3 * rise, cw * .6, chh * .3 * rise, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .2, chh * .62 - chh * .3 * rise, cw * .6, chh * .3 * rise); ctx.globalAlpha = 1;
  text('1967', cw / 2, chh * .5, { size: 7, align: 'center', fill: '#3a3a32', a: a * rise });
  tmFigure(cw * .28, chh * .88, fs(2.2), TERRA, a); tmFigure(cw * .72, chh * .88, fs(2.2), OLIVE, a);
  text('LEBANON · 1982: THE DEBATE', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE BENCHMARK OF "NO CHOICE"', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE MYTH', fs(3), fs(4.5), { size: 3, a });
}
function sMistake(P) {
  const a = win(P, at('mistake', 0), at('mistake', .25), at('lobby', 0), at('lobby', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  tmBox(cw * .08, chh * .34, cw * .5, chh * .44, OLIVE, a * .35);
  tmBox(cw * .58, chh * .34, cw * .34, chh * .44, SKYBLUE, a * .4);
  tmLine(cw * .58, chh * .34, cw * .58, chh * .78, DEEP, a, 3);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('mistake', .2 + i * .1), at('mistake', .38 + i * .1)); if (t <= 0) continue;
    tmHouse(cw * (.14 + i * .1), chh * .66, cw * .06, chh * .09 * t, PALE, a * t);
  }
  tmHouse(cw * .72, chh * .62, cw * .08, chh * .12, PALE, a);
  text('1948: THE AGREEMENT WITH JORDAN', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE WEST BANK LEFT BEHIND', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A FATAL HISTORICAL MISTAKE', fs(3), fs(4.5), { size: 3, a });
}
function sLobby(P) {
  const a = win(P, at('lobby', 0), at('lobby', .25), at('brinkmanship', 0), at('brinkmanship', .25)); if (a <= 0) return;
  tmBg('#2a2419', DEEP);
  const tx = cw * .22, ty = chh * .48, tw = cw * .56, th = chh * .3;
  tmBox(tx, ty, tw, th, '#4a3f2a', a);
  tmBox(tx, ty - chh * .03, tw, chh * .03, '#5a4d33', a);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('lobby', .2 + i * .12), at('lobby', .38 + i * .12)); if (t <= 0) continue;
    tmFigure(tx + tw * (.15 + i * .23), ty - chh * .02, fs(2.2), PALE, a * t);
  }
  tmBox(tx + tw * .36, ty - chh * .16, tw * .28, chh * .13, PALE, a * .9);
  text('1958', cw * .3, chh * .9, { size: 3, align: 'center', fill: '#e8b34b', a });
  text('1960', cw * .7, chh * .9, { size: 3, align: 'center', fill: '#e8b34b', a });
  text('DAYAN · ALON · THE GREATER ISRAEL LOBBY', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  chip('WAITING FOR THE MOMENT', fs(3), fs(4.5), { size: 3, a });
}
function sBrinkmanship(P) {
  const a = win(P, at('brinkmanship', 0), at('brinkmanship', .25), at('water', 0), at('water', .25)); if (a <= 0) return;
  tmBg('#e9d9bd', SAND);
  const move = ramp(P, at('brinkmanship', .2), at('brinkmanship', .9));
  tmBox(0, chh * .6, cw, chh * .4, '#d9c49a', a);
  for (let i = 0; i < 4; i++) {
    const x = cw * (.1 + i * .12 + move * .3);
    tmBox(x, chh * .55, cw * .09, chh * .07, '#6b5a3e', a);
    tmBox(x + cw * .02, chh * .5, cw * .045, chh * .05, '#6b5a3e', a);
    tmLine(x + cw * .09, chh * .52, x + cw * .16, chh * .5, '#6b5a3e', a, 3);
  }
  tmLine(cw * .82, chh * .6, cw * .82, chh * .38, DEEP, a, 3);
  text('UN', cw * .82, chh * .34, { size: 2.8, align: 'center', fill: SKYBLUE, a });
  text('SINAI · 1960 AND 1967', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE SAME SCRIPT, A DIFFERENT ENDING', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: RED, a });
  chip('NASSER\'S BRINKMANSHIP', fs(3), fs(4.5), { size: 3, a });
}
function sWater(P) {
  const a = win(P, at('water', 0), at('water', .25), at('manual', 0), at('manual', .25)); if (a <= 0) return;
  tmBg('#cfe0ea', SAND);
  const flow = ramp(P, at('water', .2), at('water', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = fs(1.4); ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .2);
  ctx.bezierCurveTo(cw * .3, chh * .45, cw * .18, chh * .6, cw * .3, chh * .85); ctx.stroke(); ctx.globalAlpha = 1;
  tmLine(cw * .3, chh * .5, cw * .3 + cw * .45 * flow, chh * .62, STONE, a, fs(.9));
  tmHill(cw * .72, chh * .86, cw * .5, chh * .18, STONE, a * .7);
  const jx = cw * (.6 + .25 * flow), jy = chh * .3;
  tmJet(jx, jy, fs(2.2), DEEP, a); tmJet(jx - cw * .14, jy + chh * .07, fs(1.8), RED, a * .9);
  text('THE JORDAN\'S WATERS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('DOGFIGHTS OVER THE GOLAN', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE WATER CARRIER', fs(3), fs(4.5), { size: 3, a });
}
function sManual(P) {
  const a = win(P, at('manual', 0), at('manual', .25), at('honor', 0), at('honor', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const bx = cw * .3, by = chh * .26, bw = cw * .4, bh = chh * .5;
  tmBox(bx, by, bw, bh, '#8a6f4d', a);
  tmBox(bx + fs(1.5), by + fs(2), bw - fs(3), bh - fs(4), PALE, a);
  const lines = ['EMERGENCY', 'REGULATIONS', 'MILITARY GOVERNORS', 'ABSOLUTE POWER'];
  for (let i = 0; i < lines.length; i++) {
    const t = ramp(P, at('manual', .2 + i * .13), at('manual', .36 + i * .13)); if (t <= 0) continue;
    text(lines[i], bx + bw / 2, by + fs(7) + i * fs(4), { size: 2.5, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('1963–1966', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('READY BEFORE THE WAR', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE MANUAL', fs(3), fs(4.5), { size: 3, a });
}
function sHonor(P) {
  const a = win(P, at('honor', 0), at('honor', .25), at('june', 0), at('june', .25)); if (a <= 0) return;
  tmBg('#efe6d0', SAND);
  const tx = cw * .18, ty = chh * .55, tw = cw * .64, th = chh * .24;
  tmBox(tx, ty, tw, th, '#8a6f4d', a);
  for (let i = 0; i < 5; i++) tmFigure(tx + tw * (.12 + i * .19), ty - chh * .02, fs(2.1), i === 2 ? RED : DEEP, a);
  text('?', tx + tw * .5, chh * .36, { size: 5.5, align: 'center', fill: RED, a });
  text('EBAN ASKS: WHY NOT 1960 AGAIN?', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"HONOR AND DETERRENCE"', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE CABINET', fs(3), fs(4.5), { size: 3, a });
}
function sJune5(P) {
  const a = win(P, at('june', 0), at('june', .25), at('jordan', 0), at('jordan', .25)); if (a <= 0) return;
  tmBg('#2a2419', DEEP);
  dot(cw * .85, chh * .18, fs(2.4), '#e8b34b', a);
  const strike = ramp(P, at('june', .2), at('june', .8));
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('june', .2 + i * .12), at('june', .36 + i * .12)); if (t <= 0) continue;
    const x = cw * (.18 + i * .2), y = chh * .68;
    tmJet(x, y, fs(2), PALE, a * t * (1 - strike * .6));
    dot(x, y - chh * .06 * strike, fs(1.6) * strike, '#e07b2e', a * strike);
  }
  const areas = ['GOLAN', 'WEST BANK', 'GAZA', 'SINAI'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('june', .45 + i * .1), at('june', .62 + i * .1)); if (t <= 0) continue;
    text(areas[i], cw * (.18 + i * .2), chh * .88, { size: 2.4, align: 'center', fill: '#e8b34b', a: a * t });
  }
  text('JUNE 5, 1967: THE AIR FORCES DESTROYED', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  chip('SIX DAYS', fs(3), fs(4.5), { size: 3, a });
}
function sJordan(P) {
  const a = win(P, at('jordan', 0), at('jordan', .25), at('euphoria', 0), at('euphoria', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  const cx = cw * .5, cy = chh * .48, r = fs(7);
  ring(cx, cy, r, DEEP, 3, a);
  tmLine(cx, cy, cx, cy - r * .65, DEEP, a, 3);
  tmLine(cx, cy, cx + r * .5, cy + r * .3, DEEP, a, 3);
  const t = ramp(P, at('jordan', .3), at('jordan', .8));
  tmJet(cx - cw * .3, cy + chh * .22, fs(2), DEEP, a * (1 - t));
  dot(cx - cw * .3, cy + chh * .22, fs(2.2) * t, '#e07b2e', a * t);
  tmFigure(cx + cw * .3, cy + chh * .3, fs(2.4), TERRA, a);
  text('NOON, JUNE 5: JORDAN\'S AIR FORCE GONE', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('HUSSEIN REACTS — THE WEST BANK IS TAKEN', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE JORDANIAN FRONT', fs(3), fs(4.5), { size: 3, a });
}
function sEuphoria(P) {
  const a = win(P, at('euphoria', 0), at('euphoria', .25), at('decisions', 0), at('decisions', .25)); if (a <= 0) return;
  tmBg('#f2e3c2', SAND);
  dot(cw * .5, chh * .3, fs(4), '#e8b34b', a);
  const grow = ramp(P, at('euphoria', .2), at('euphoria', .85));
  tmHill(cw * .5, chh * .82, cw * .7, chh * .16, STONE, a * .6);
  tmHouse(cw * .4, chh * .58, cw * .2, chh * .16 * grow, PALE, a);
  tmLine(cw * .5, chh * .58, cw * .5, chh * .42, DEEP, a, 3);
  ctx.globalAlpha = a * grow; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .42); ctx.lineTo(cw * .6, chh * .46); ctx.lineTo(cw * .5, chh * .5); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) tmFigure(cw * (.24 + i * .1), chh * .9, fs(1.7), i % 2 ? OLIVE : TERRA, a);
  text('JERUSALEM: THE JEWEL IN THE CROWN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NO DESIRE TO LEAVE AT ALL', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: RED, a });
  chip('EUPHORIA', fs(3), fs(4.5), { size: 3, a });
}
function sDecisions(P) {
  const a = win(P, at('decisions', 0), at('decisions', .25), at('settlements', 0), at('settlements', .25)); if (a <= 0) return;
  tmBg(PALE, SAND);
  const items = [['1', 'KEEP THE WEST BANK'], ['2', 'NO CITIZENSHIP'], ['3', 'NO NEGOTIATION']];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('decisions', .2 + i * .16), at('decisions', .38 + i * .16)); if (t <= 0) continue;
    const y = chh * (.34 + i * .18);
    tmBox(cw * .16, y, cw * .68, chh * .12, '#ffffff', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .16, y, cw * .68, chh * .12); ctx.globalAlpha = 1;
    text(items[i][0], cw * .23, y + chh * .085, { size: 4, align: 'center', fill: RED, a: a * t });
    text(items[i][1], cw * .3, y + chh * .08, { size: 2.8, fill: '#3a3a32', a: a * t });
  }
  text('THE UNITY GOVERNMENT DECIDES', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('DAYAN: "FIFTY YEARS"', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THREE DECISIONS', fs(3), fs(4.5), { size: 3, a });
}
function sSettlements(P) {
  const a = win(P, at('settlements', 0), at('settlements', .25), at('prison', 0), at('prison', .25)); if (a <= 0) return;
  tmBg('#e9dfc8', SAND);
  tmBox(0, chh * .8, cw, chh * .2, OLIVE, a * .3);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('settlements', .15 + i * .1), at('settlements', .3 + i * .1)); if (t <= 0) continue;
    const x = cw * (.1 + i * .15), y = chh * (.68 - (i % 2) * .08);
    tmHill(x, y + chh * .12, cw * .18, chh * .08, STONE, a * t * .6);
    tmHouse(x - cw * .04, y - chh * .08 * t, cw * .08, chh * .1 * t, PALE, a * t);
  }
  tmTree(cw * .3, chh * .9, fs(3), OLIVE, a); tmTree(cw * .72, chh * .9, fs(3), OLIVE, a);
  text('1968 · 1969 · AND ONWARD', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('IRREVERSIBLE FACTS ON THE GROUND', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE SETTLEMENTS', fs(3), fs(4.5), { size: 3, a });
}
function sPrison(P) {
  const a = ramp(P, at('prison', 0), at('prison', .3)); if (a <= 0) return;
  tmBg('#232a33', DEEP);
  const close = ramp(P, at('prison', .2), at('prison', .9));
  const bx = cw * .16, by = chh * .3, bw = cw * .68, bh = chh * .42;
  tmBox(bx, by, bw, bh, '#333a43', a);
  for (let i = 0; i <= 8; i++) tmLine(bx + bw * i / 8, by, bx + bw * i / 8, by + bh, PALE, a * .85, 3);
  tmLine(bx, by + bh * .5, bx + bw, by + bh * .5, PALE, a * .5, 2);
  for (let i = 0; i < 5; i++) tmFigure(bx + bw * (.14 + i * .18), by + bh * .92, fs(1.7), PALE, a * .9);
  ctx.globalAlpha = a * close * .35; ctx.fillStyle = DEEP; ctx.fillRect(0, 0, cw, chh); ctx.globalAlpha = 1;
  text('NEITHER REFUGEES NOR CITIZENS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('THE TAKEOVER COMPLETED', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
}

scrollStory(P => {
  sBenchmark(P); sMistake(P); sLobby(P); sBrinkmanship(P); sWater(P); sManual(P);
  sHonor(P); sJune5(P); sJordan(P); sEuphoria(P); sDecisions(P); sSettlements(P);
  sPrison(P);
  paperTop(.6);
});
