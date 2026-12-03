/* story.js — Blaming the Victims, chapter 6 "The Essential Terrorist": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141118', OLIVE = '#6b7c4a', TERRA = '#5a4a6b', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function bvBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function bvFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bvBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function bvHouse(x, y, w, h, col, a) {
  bvBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function bvTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function bvHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function bvLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function bvBook(x, y, w, h, col, a) {
  bvBox(x, y, w, h, col, a);
  bvBox(x + w * .08, y + h * .08, w * .84, h * .1, PALE, a * .8);
  bvBox(x + w * .08, y + h * .24, w * .6, h * .06, PALE, a * .5);
  bvBox(x + w * .08, y + h * .34, w * .7, h * .06, PALE, a * .5);
}

function sVogue(P) {
  const a = win(P, at('vogue', 0), at('vogue', .25), at('donahue', 0), at('donahue', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  const rise = ramp(P, at('vogue', .2), at('vogue', .8));
  for (let i = 0; i < 7; i++) bvBox(cw * (.06 + i * .13), chh * (.72 - (i % 3) * .05), cw * .1, chh * .22, '#3a3348', a);
  dot(cw * .5, chh * (.5 - .22 * rise), fs(5), TERRA, a);
  text('TERRORISM', cw / 2, chh * (.5 - .22 * rise) + fs(1), { size: 3.4, align: 'center', fill: PALE, a });
  const fade = 1 - ramp(P, at('vogue', .3), at('vogue', .7));
  dot(cw * .16, chh * .3, fs(2.4), RED, a * fade * .7);
  text('PUBLIC ENEMY NUMBER ONE', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('MORE AMERICANS DROWN IN BATHTUBS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: SKYBLUE, a });
  chip('THE NEW VOGUE', fs(3), fs(4.5), { size: 3, a });
}
function sDonahue(P) {
  const a = win(P, at('donahue', 0), at('donahue', .25), at('networks', 0), at('networks', .25)); if (a <= 0) return;
  bvBg('#241f2e', DEEP);
  bvBox(cw * .3, chh * .3, cw * .4, chh * .3, '#3a3348', a);
  ctx.globalAlpha = a; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2; ctx.strokeRect(cw * .3, chh * .3, cw * .4, chh * .3); ctx.globalAlpha = 1;
  bvFigure(cw * .42, chh * .56, fs(2), PALE, a); bvFigure(cw * .58, chh * .56, fs(2), PALE, a);
  const lower = ramp(P, at('donahue', .35), at('donahue', .85));
  for (let i = 0; i < 8; i++) {
    const x = cw * (.12 + i * .11), y = chh * .82;
    dot(x, y - fs(2.6), fs(1.1), STONE, a);
    bvLine(x, y - fs(1.6), x + fs(1.2), y - fs(1.6) - fs(2.4) * (1 - lower), STONE, a, 2.5);
  }
  text('THE DONAHUE SHOW · 1986', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('THE AUDIENCE GROWS TROUBLED', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: SKYBLUE, a });
  chip('PAPER THIN', fs(3), fs(4.5), { size: 3, a });
}
function sNetworks(P) {
  const a = win(P, at('networks', 0), at('networks', .25), at('streamlining', 0), at('streamlining', .25)); if (a <= 0) return;
  bvBg('#241f2e', DEEP);
  const pts = [[.2, .35], [.5, .25], [.8, .35], [.35, .6], [.68, .6], [.5, .45]];
  const dissolve = ramp(P, at('networks', .4), at('networks', .9));
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++)
    bvLine(cw * pts[i][0], chh * pts[i][1], cw * pts[j][0], chh * pts[j][1], TERRA, a * (1 - dissolve) * .6, 1.5);
  for (let i = 0; i < pts.length; i++) dot(cw * pts[i][0], chh * pts[i][1], fs(1.2), PALE, a);
  text('?', cw * .5, chh * .5, { size: 6, align: 'center', fill: RED, a: a * dissolve });
  text('GIGANTIC NETWORKS?', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('A PAUCITY OF EVIDENCE', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: SKYBLUE, a });
  chip('THE CONSPIRACY', fs(3), fs(4.5), { size: 3, a });
}
function sStreamlining(P) {
  const a = win(P, at('streamlining', 0), at('streamlining', .25), at('netanyahu', 0), at('netanyahu', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  const shrink = ramp(P, at('streamlining', .25), at('streamlining', .8));
  bvBook(cw * .12, chh * (.32 + .12 * shrink), cw * .3 * (1 - .5 * shrink), chh * .42 * (1 - .5 * shrink), '#8a6f4d', a);
  const tx = cw * .58, ty = chh * .28, tw = cw * .3, th = chh * .36;
  bvBox(tx, ty, tw, th, DEEP, a);
  ctx.globalAlpha = a; ctx.strokeStyle = TERRA; ctx.lineWidth = 2.5; ctx.strokeRect(tx, ty, tw, th); ctx.globalAlpha = 1;
  text('LIVE', tx + tw / 2, ty + th * .45, { size: 3.2, align: 'center', fill: RED, a });
  text('NEWS BULLETIN', tx + tw / 2, ty + th * .72, { size: 2.2, align: 'center', fill: PALE, a });
  text('FOOTNOTES', cw * .27, chh * .86, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('THE EVENING NEWS', cw * .73, chh * .86, { size: 2.7, align: 'center', fill: TERRA, a });
  text('OLD SCHOLARSHIP, NEW PARADIGM', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  chip('STREAMLINED', fs(3), fs(4.5), { size: 3, a });
}
function sNetanyahu(P) {
  const a = win(P, at('netanyahu', 0), at('netanyahu', .25), at('sections', 0), at('sections', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  bvBox(cw * .34, chh * .66, cw * .32, chh * .05, '#8a6f4d', a);
  bvBox(cw * .46, chh * .71, cw * .08, chh * .16, '#8a6f4d', a);
  bvBook(cw * .38, chh * .3, cw * .24, chh * .36, TERRA, a);
  text('HOW THE', cw * .5, chh * .44, { size: 2.4, align: 'center', fill: PALE, a });
  text('WEST CAN WIN', cw * .5, chh * .52, { size: 2.4, align: 'center', fill: PALE, a });
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('netanyahu', .2 + i * .08), at('netanyahu', .35 + i * .08)); if (t <= 0) continue;
    bvBox(cw * (.1 + i * .135), chh * .8, cw * .1, chh * .06, '#ffffff', a * t);
  }
  text('THE JONATHAN INSTITUTE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('FORTY OR SO OF THE USUAL SUSPECTS', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE BOOK AT HAND', fs(3), fs(4.5), { size: 3, a });
}
function sSections(P) {
  const a = win(P, at('sections', 0), at('sections', .25), at('definition', 0), at('definition', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const heads = ['THE DEMOCRACIES', 'TOTALITARIANISM', 'THE ISLAMIC WORLD', 'THE NETWORK', 'THE MEDIA', 'THE LAW', 'THE GLOBAL BATTLE'];
  for (let i = 0; i < heads.length; i++) {
    const t = ramp(P, at('sections', .15 + i * .09), at('sections', .3 + i * .09)); if (t <= 0) continue;
    const w = cw * (.3 + i * .07), x = cw / 2 - w / 2, y = chh * (.78 - i * .085);
    bvBox(x, y, w, chh * .065, i === heads.length - 1 ? RED : TERRA, a * t * .85);
    text(heads[i], cw / 2, y + chh * .048, { size: 2.1, align: 'center', fill: PALE, a: a * t });
  }
  text('SEVEN SECTIONS, CLIMBING', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('SOURCES AND FIGURES: NEVER CITED', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE TABLE OF CONTENTS', fs(3), fs(4.5), { size: 3, a });
}
function sDefinition(P) {
  const a = win(P, at('definition', 0), at('definition', .25), at('denial', 0), at('denial', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  bvBox(cw * .14, chh * .26, cw * .4, chh * .5, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .14, chh * .26, cw * .4, chh * .5); ctx.globalAlpha = 1;
  text('terrorism (n.)', cw * .18, chh * .38, { size: 2.8, fill: '#3a3a32', a, italic: true });
  const ul = ramp(P, at('definition', .3), at('definition', .7));
  bvLine(cw * .18, chh * .5, cw * .18 + cw * .3 * ul, chh * .5, RED, a, 3);
  bvBox(cw * .18, chh * .56, cw * .3, chh * .03, STONE, a * .6);
  bvBox(cw * .18, chh * .63, cw * .26, chh * .03, STONE, a * .6);
  const mx = cw * .7, my = chh * .3;
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath(); ctx.ellipse(mx, my + chh * .2, cw * .1, chh * .2, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  bvFigure(mx, my + chh * .36, fs(2), DEEP, a * .7);
  text('"WE" ARE NEVER TERRORISTS', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE AXIOM BENEATH THE DEFINITION', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE DEFINITION', fs(3), fs(4.5), { size: 3, a });
}
function sDenial(P) {
  const a = win(P, at('denial', 0), at('denial', .25), at('delegitimize', 0), at('delegitimize', .25)); if (a <= 0) return;
  bvBg('#e9dfc8', SAND);
  const fade = ramp(P, at('denial', .3), at('denial', .85));
  for (let i = 0; i < 5; i++) bvHouse(cw * (.1 + i * .17), chh * .6, cw * .12, chh * .16, PALE, a * (1 - fade * .6));
  bvTree(cw * .2, chh * .82, fs(4), OLIVE, a * (1 - fade * .5)); bvTree(cw * .8, chh * .82, fs(4), OLIVE, a * (1 - fade * .5));
  for (let i = 0; i < 4; i++) bvFigure(cw * (.3 + i * .12 + fade * .12), chh * .88, fs(1.9), '#3a3a32', a);
  bvBox(0, 0, cw, chh * .12, TERRA, a * fade * .8);
  text('1948', cw / 2, chh * .2, { size: 3.4, align: 'center', fill: '#3a3a32', a });
  text('THE BURIED FACT: DISPOSSESSION', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE FOUNDING DENIAL', fs(3), fs(4.5), { size: 3, a });
}
function sDelegitimize(P) {
  const a = win(P, at('delegitimize', 0), at('delegitimize', .25), at('essence', 0), at('essence', .25)); if (a <= 0) return;
  bvBg('#e3dbc8', SAND);
  bvBox(cw * .2, chh * .3, cw * .34, chh * .24, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = OLIVE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .2, chh * .3, cw * .34, chh * .24); ctx.globalAlpha = 1;
  text('PLO', cw * .37, chh * .47, { size: 4, align: 'center', fill: OLIVE, a });
  const stamp = ramp(P, at('delegitimize', .35), at('delegitimize', .55));
  ctx.globalAlpha = a * stamp; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.strokeRect(cw * .22, chh * .36, cw * .3, chh * .12); ctx.globalAlpha = 1;
  text('TERRORIST', cw * .37, chh * .45, { size: 3, align: 'center', fill: RED, a: a * stamp });
  for (let i = 0; i < 6; i++) bvBox(cw * (.62 + (i % 3) * .08), chh * (.34 + Math.floor(i / 3) * .12), cw * .06, chh * .09, PALE, a);
  text('CEASE-FIRE', cw * .74, chh * .28, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  text('JULY 1981 – JUNE 1982', cw * .74, chh * .64, { size: 2.2, align: 'center', fill: STONE, a });
  text('DEFINED OUT OF LEGITIMACY', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THEN: LEBANON, 1982', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE POLICY', fs(3), fs(4.5), { size: 3, a });
}
function sEssence(P) {
  const a = win(P, at('essence', 0), at('essence', .25), at('shakra', 0), at('shakra', .25)); if (a <= 0) return;
  bvBg('#2a2433', DEEP);
  bvLine(cw * .1, chh * .8, cw * .9, chh * .8, STONE, a, 3);
  for (let i = 0; i < 6; i++) bvLine(cw * (.14 + i * .14), chh * .77, cw * (.14 + i * .14), chh * .83, STONE, a, 2);
  const lift = ramp(P, at('essence', .25), at('essence', .8));
  bvFigure(cw * .5, chh * (.76 - .34 * lift), fs(2.6), RED, a);
  ring(cw * .5, chh * (.76 - .34 * lift) - fs(2), fs(3.4), RED, 2, a * lift);
  text('=', cw * .66, chh * (.76 - .34 * lift) - fs(1), { size: 4, align: 'center', fill: PALE, a: a * lift });
  bvFigure(cw * .78, chh * (.76 - .34 * lift), fs(2.6), RED, a * lift);
  text('ISOLATED FROM TIME AND CAUSALITY', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('"THE ROOT CAUSE OF TERRORISM IS TERRORISTS"', cw / 2, chh * .94, { size: 2.4, align: 'center', fill: SKYBLUE, a });
  chip('THE ESSENCE', fs(3), fs(4.5), { size: 3, a });
}
function sShakra(P) {
  const a = win(P, at('shakra', 0), at('shakra', .25), at('experts', 0), at('experts', .25)); if (a <= 0) return;
  bvBg('#e9d9bd', SAND);
  dot(cw * .85, chh * .2, fs(2.8), '#e8b34b', a);
  bvHouse(cw * .3, chh * .34, cw * .4, chh * .3, PALE, a);
  bvBox(cw * .46, chh * .48, cw * .08, chh * .16, '#5a4632', a);
  dot(cw * .5, chh * .56, fs(.8), RED, a);
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('shakra', .2 + i * .07), at('shakra', .35 + i * .07)); if (t <= 0) continue;
    dot(cw * (.22 + i * .09), chh * .8, fs(1.2), '#3a3a32', a * t);
    bvBox(cw * (.22 + i * .09) - fs(1), chh * .8, fs(2), fs(1.4), '#3a3a32', a * t);
  }
  bvFigure(cw * .86, chh * .82, fs(2.2), TERRA, a);
  text('SHAKRA · MARCH 1986', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"IF WE STOOD UP THEY HIT US"', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: RED, a });
  chip('SWEPT OFF THE RECORD', fs(3), fs(4.5), { size: 3, a });
}
function sExperts(P) {
  const a = win(P, at('experts', 0), at('experts', .25), at('inches', 0), at('inches', .25)); if (a <= 0) return;
  bvBg(PALE, SAND);
  const names = ['LEWIS', 'KEDOURIE', 'VATIKIOTIS'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('experts', .2 + i * .12), at('experts', .38 + i * .12)); if (t <= 0) continue;
    const x = cw * (.16 + i * .26);
    bvBox(x, chh * .44, cw * .18, chh * .3, '#8a6f4d', a * t);
    bvFigure(x + cw * .09, chh * .42, fs(2), TERRA, a * t);
    text(names[i], x + cw * .09, chh * .84, { size: 2.2, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('THE ACCREDITED EXPERTS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('"ISLAM IS A TERRORIST RELIGION"', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('GUNS FOR HIRE', fs(3), fs(4.5), { size: 3, a });
}
function sInches(P) {
  const a = win(P, at('inches', 0), at('inches', .25), at('task', 0), at('task', .25)); if (a <= 0) return;
  bvBg('#efe6d0', SAND);
  const grow = ramp(P, at('inches', .2), at('inches', .8));
  bvBox(cw * .24, chh * (.82 - .56 * grow), cw * .16, chh * .56 * grow, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .24, chh * (.82 - .56 * grow), cw * .16, chh * .56 * grow); ctx.globalAlpha = 1;
  bvBox(cw * .62, chh * (.82 - .03 * grow), cw * .16, chh * .03 * grow, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .62, chh * (.82 - .03 * grow), cw * .16, chh * .03 * grow); ctx.globalAlpha = 1;
  bvLine(cw * .16, chh * .26, cw * .16, chh * .82, RED, a, 2.5);
  text('1,043', cw * .32, chh * .2, { size: 3.4, align: 'center', fill: '#3a3a32', a });
  text('14', cw * .7, chh * .74, { size: 3, align: 'center', fill: RED, a });
  text('KLINGHOFFER', cw * .32, chh * .9, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('ODEH', cw * .7, chh * .9, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('GRIEF, MEASURED IN COLUMN INCHES', cw / 2, chh * .12, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  chip('THE MEASURE', fs(3), fs(4.5), { size: 3, a });
}
function sTask(P) {
  const a = ramp(P, at('task', 0), at('task', .3)); if (a <= 0) return;
  const rise = ramp(P, at('task', .2), at('task', .9));
  bvBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.72 - .34 * rise), fs(4), '#e8b34b', a);
  bvHill(cw * .22, chh * .88, cw * .55, chh * .12, STONE, a * .6);
  bvHill(cw * .8, chh * .88, cw * .5, chh * .1, STONE, a * .5);
  bvLine(cw * .3, chh * .8, cw * .7, chh * .8, TERRA, a, 3);
  bvLine(cw * .38, chh * .8, cw * .38, chh * .86, TERRA, a, 2);
  bvLine(cw * .62, chh * .8, cw * .62, chh * .86, TERRA, a, 2);
  for (let i = 0; i < 4; i++) bvBox(cw * (.14 + i * .05), chh * (.66 + i * .02), cw * .04, chh * .1, STONE, a * (1 - rise * .7));
  text('COMMUNAL COEXISTENCE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NOT A PERPETUAL STATE OF SIEGE', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE TASK', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sVogue(P); sDonahue(P); sNetworks(P); sStreamlining(P); sNetanyahu(P); sSections(P);
  sDefinition(P); sDenial(P); sDelegitimize(P); sEssence(P); sShakra(P); sExperts(P);
  sInches(P); sTask(P);
  paperTop(.6);
});
