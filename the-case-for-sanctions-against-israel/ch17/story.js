/* story.js — The Case for Sanctions Against Israel, chapter 17 "Justice for Palestine: A Call to Action": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#121a12', OLIVE = '#6b7c4a', TERRA = '#4a6b3a', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function csBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function csFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function csBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function csStroke(x, y, w, h, col, a, lw) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw || 2.5; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
}
function csHouse(x, y, w, h, col, a) {
  csBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function csHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}

function sDelegation(P) {
  const a = win(P, at('delegation', 0), at('delegation', .25), at('cities', 0), at('cities', .25)); if (a <= 0) return;
  csBg('#cfe0ea', SAND);
  dot(cw * .84, chh * .2, fs(3.2), '#e8b34b', a);
  csHill(cw * .3, chh * .84, cw * .7, chh * .14, STONE, a * .5);
  // bus arriving
  const t = ramp(P, at('delegation', .2), at('delegation', .85));
  const bx = cw * (.08 + .2 * t), by = chh * .5;
  csBox(bx, by, cw * .34, chh * .2, TERRA, a);
  for (let i = 0; i < 4; i++) csBox(bx + fs(2) + i * fs(5), by + fs(2.4), fs(3.4), fs(3.6), SKYBLUE, a * .9);
  dot(bx + cw * .07, by + chh * .21, fs(1.6), DEEP, a); dot(bx + cw * .27, by + chh * .21, fs(1.6), DEEP, a);
  // eleven figures stepping out
  for (let i = 0; i < 11; i++) {
    const f = ramp(P, at('delegation', .3 + i * .05), at('delegation', .5 + i * .05)); if (f <= 0) continue;
    csFigure(cw * (.52 + i * .038), chh * .86, fs(1.7), i % 2 ? OLIVE : '#3a3a32', a * f);
  }
  text('JUNE 2011 · ELEVEN WOMEN', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('EVERY ONE OF THEM SHOCKED', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE DELEGATION', fs(3), fs(4.5), { size: 3, a });
}
function sCities(P) {
  const a = win(P, at('cities', 0), at('cities', .25), at('settlements', 0), at('settlements', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const cities = ['NABLUS', 'JERUSALEM', 'HEBRON', 'BETHLEHEM', 'RAMALLAH', 'HAIFA'];
  const r = rng(17);
  for (let i = 0; i < cities.length; i++) {
    const t = ramp(P, at('cities', .2 + i * .1), at('cities', .4 + i * .1)); if (t <= 0) continue;
    const x = cw * (.16 + (i % 3) * .34), y = chh * (.34 + Math.floor(i / 3) * .26);
    dot(x, y, fs(1.1), RED, a * t);
    text(cities[i], x + fs(1.8), y + fs(.8), { size: 2.4, fill: '#3a3a32', a: a * t });
  }
  // route line weaving through
  ctx.globalAlpha = a * .6; ctx.strokeStyle = TERRA; ctx.lineWidth = 2.5; ctx.setLineDash([fs(1.2), fs(1)]);
  ctx.beginPath();
  for (let i = 0; i < cities.length; i++) {
    const x = cw * (.16 + (i % 3) * .34), y = chh * (.34 + Math.floor(i / 3) * .26);
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('"TELL THE TRUTH"', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('JUSTICE IS INDIVISIBLE', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('ELEVEN PLACES', fs(3), fs(4.5), { size: 3, a });
}
function sSettlements(P) {
  const a = win(P, at('settlements', 0), at('settlements', .25), at('jarrah', 0), at('jarrah', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('settlements', .15 + i * .1), at('settlements', .35 + i * .1)); if (t <= 0) continue;
    const x = cw * (.16 + i * .22), y = chh * (.62 - (i % 2) * .08);
    csHill(x, y + chh * .16, cw * .3, chh * .12, STONE, a * t * .6);
    csHouse(x - cw * .045, y - chh * .1 * t, cw * .09, chh * .11 * t, PALE, a * t);
    csHouse(x + cw * .03, y - chh * .06 * t, cw * .07, chh * .09 * t, PALE, a * t);
  }
  // refugee tents below
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('settlements', .45 + i * .07), at('settlements', .65 + i * .07)); if (t <= 0) continue;
    const x = cw * (.14 + i * .17);
    ctx.globalAlpha = a * t; ctx.fillStyle = SKYBLUE; ctx.beginPath();
    ctx.moveTo(x - fs(2.6), chh * .88); ctx.lineTo(x, chh * .78); ctx.lineTo(x + fs(2.6), chh * .88); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  text('SETTLEMENTS ON EVERY HILL', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('5,000,000 REFUGEES · NO RETURN', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: RED, a });
  chip('CONFISCATED LAND', fs(3), fs(4.5), { size: 3, a });
}
function sJarrah(P) {
  const a = win(P, at('jarrah', 0), at('jarrah', .25), at('hebron', 0), at('hebron', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  dot(cw * .86, chh * .16, fs(2.4), PALE, a * .9);
  const t = ramp(P, at('jarrah', .2), at('jarrah', .85));
  // the house
  csHouse(cw * .34, chh * .44, cw * .32, chh * .3, PALE, a);
  // door opens, figure moved to the back rooms (small annex)
  csBox(cw * .7, chh * .58, cw * .14, chh * .16, STONE, a);
  const fx = lerp(cw * .5, cw * .77, t);
  csFigure(fx, chh * .82, fs(2.2), '#e8b34b', a);
  // new occupants in the main house
  csFigure(cw * .44, chh * .68, fs(1.8), SKYBLUE, a * t);
  csFigure(cw * .56, chh * .68, fs(1.8), SKYBLUE, a * t);
  text('SHEIKH JARRAH · 2 A.M.', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('EVICTED AT 88 · SHE STAYS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE BACK ROOMS', fs(3), fs(4.5), { size: 3, a });
}
function sHebron(P) {
  const a = win(P, at('hebron', 0), at('hebron', .25), at('wall', 0), at('wall', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const t = ramp(P, at('hebron', .2), at('hebron', .85));
  // big crowd of dots vs tiny cluster
  const r = rng(23);
  for (let i = 0; i < 40; i++) {
    const f = ramp(P, at('hebron', .2 + i * .012), at('hebron', .35 + i * .012)); if (f <= 0) continue;
    dot(cw * (.1 + r() * .42), chh * (.4 + r() * .3), fs(.8), OLIVE, a * f);
  }
  for (let i = 0; i < 3; i++) dot(cw * (.72 + i * .05), chh * .52, fs(.9), RED, a);
  // soldier figure standing between
  csFigure(cw * .62, chh * .76, fs(2.4), DEEP, a);
  text('200,000', cw * .3, chh * .3, { size: 3.6, align: 'center', fill: TERRA, a });
  text('700', cw * .77, chh * .3, { size: 3.6, align: 'center', fill: RED, a });
  // clock for the 27 years
  ring(cw * .5, chh * .84, fs(2.4), DEEP, 2, a);
  csLine(cw * .5, chh * .84, cw * .5 + fs(1.6) * t, chh * .84 - fs(1.4) * (1 - t), DEEP, a, 2.5);
  text('HEBRON', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('27 YEARS BARRED FROM JERUSALEM', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: RED, a });
  chip('APARTHEID CONDITIONS', fs(3), fs(4.5), { size: 3, a });
}
function sWall(P) {
  const a = win(P, at('wall', 0), at('wall', .25), at('prisons', 0), at('prisons', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  const t = ramp(P, at('wall', .2), at('wall', .85));
  // concrete slabs
  for (let i = 0; i < 6; i++) {
    const f = ramp(P, at('wall', .15 + i * .08), at('wall', .35 + i * .08)); if (f <= 0) continue;
    csBox(cw * (.06 + i * .155), chh * .3, cw * .14, chh * .42 * f, '#6a7078', a);
    csStroke(cw * (.06 + i * .155), chh * .3, cw * .14, chh * .42 * f, '#4a5058', a, 2);
  }
  // razor wire on top
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 1.8; ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const x = cw * (.06 + i * .037), y = chh * .28 + (i % 2 ? -fs(1.2) : fs(1.2)) * t;
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  // olive tree cut in two by the wall
  csTree(cw * .2, chh * .86, fs(4), OLIVE, a);
  csTree(cw * .82, chh * .86, fs(4), OLIVE, a);
  // children queueing
  for (let i = 0; i < 4; i++) csFigure(cw * (.42 + i * .05), chh * .9, fs(1.4), PALE, a);
  text('25 FEET OF CONCRETE', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('"THE LARGEST PRISON IN THE WORLD"', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('THE WALL', fs(3), fs(4.5), { size: 3, a });
}
function sPrisons(P) {
  const a = win(P, at('prisons', 0), at('prisons', .25), at('pinkwashing', 0), at('pinkwashing', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const t = ramp(P, at('prisons', .2), at('prisons', .85));
  // cell with bars
  const cx = cw * .3, cy = chh * .34, cw2 = cw * .4, ch2 = chh * .4;
  csBox(cx, cy, cw2, ch2, '#333a43', a);
  for (let i = 0; i < 7; i++) csLine(cx + cw2 * (i + .5) / 7, cy, cx + cw2 * (i + .5) / 7, cy + ch2, PALE, a, 3);
  csFigure(cx + cw2 / 2, cy + ch2 * .92, fs(2.4), PALE, a);
  // small figure: a child prisoner
  csFigure(cw * .82, chh * .8, fs(1.5), '#e8b34b', a);
  text('20,000 INSIDE', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: PALE, a });
  text('8,000 POLITICAL · 300+ CHILDREN', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE PRISON SYSTEM', fs(3), fs(4.5), { size: 3, a });
}
function sPinkwashing(P) {
  const a = win(P, at('pinkwashing', 0), at('pinkwashing', .25), at('murals', 0), at('murals', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const t = ramp(P, at('pinkwashing', .2), at('pinkwashing', .85));
  // rainbow flag on a pole, occupation wall behind it
  csBox(cw * .12, chh * .44, cw * .5, chh * .3, '#9a8f7a', a * .8);
  const flagCols = ['#c0392b', '#e07b2e', '#e8b34b', '#6b7c4a', '#7d9bb3'];
  csLine(cw * .7, chh * .28, cw * .7, chh * .74, DEEP, a, 3);
  for (let i = 0; i < 5; i++) {
    const f = ramp(P, at('pinkwashing', .25 + i * .08), at('pinkwashing', .45 + i * .08)); if (f <= 0) continue;
    csBox(cw * .7, chh * (.3 + i * .055), cw * .2 * f, chh * .055, flagCols[i], a);
  }
  // women organizing below
  for (let i = 0; i < 5; i++) csFigure(cw * (.2 + i * .13), chh * .88, fs(1.9), i % 2 ? TERRA : OLIVE, a);
  text('PINKWASHING', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('EQUALITY AS COVER · WOMEN ORGANIZING', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('FEMINISTS, BOTH SIDES', fs(3), fs(4.5), { size: 3, a });
}
function sMurals(P) {
  const a = win(P, at('murals', 0), at('murals', .25), at('endorse', 0), at('endorse', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const t = ramp(P, at('murals', .2), at('murals', .85));
  // wall panel with a painted sun and bird
  csBox(cw * .14, chh * .3, cw * .72, chh * .44, '#e3dbc8', a);
  csStroke(cw * .14, chh * .3, cw * .72, chh * .44, STONE, a, 2.5);
  dot(cw * .32, chh * .46, fs(3.4 * t), '#e8b34b', a);
  // bird: two arcs
  ctx.globalAlpha = a; ctx.strokeStyle = TERRA; ctx.lineWidth = 3; ctx.beginPath();
  ctx.arc(cw * .62, chh * .5, fs(2.2), Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  ctx.beginPath(); ctx.arc(cw * .7, chh * .5, fs(2.2), Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.globalAlpha = 1;
  // painted words appearing
  text('FREE PALESTINE', cw * .5, chh * .68, { size: 3, align: 'center', fill: RED, a: a * t });
  // child with a book
  csFigure(cw * .5, chh * .9, fs(1.8), TERRA, a);
  csBox(cw * .5 - fs(1.6), chh * .8, fs(3.2), fs(2.2), '#ffffff', a);
  text('MURALS · SLOGANS · SCHOOLS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"SIMPLY REFUSE COMPLICITY"', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE SPIRIT OF RESISTANCE', fs(3), fs(4.5), { size: 3, a });
}
function sEndorse(P) {
  const a = win(P, at('endorse', 0), at('endorse', .25), at('call', 0), at('call', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const t = ramp(P, at('endorse', .2), at('endorse', .85));
  // big BDS letters
  text('B', cw * .3, chh * .6, { size: 12, align: 'center', fill: TERRA, a });
  text('D', cw * .5, chh * .6, { size: 12, align: 'center', fill: OLIVE, a });
  text('S', cw * .7, chh * .6, { size: 12, align: 'center', fill: RED, a });
  // check mark sweeping under
  csLine(cw * (.3 - .02), chh * .72, cw * (.44 + .1 * t), chh * (.72 + .08 * t), DEEP, a, 4);
  csLine(cw * (.44 + .1 * t), chh * (.72 + .08 * t), cw * (.44 + .28 * t), chh * (.8 - .16 * t), DEEP, a, 4);
  // eleven figures below
  for (let i = 0; i < 11; i++) csFigure(cw * (.16 + i * .068), chh * .92, fs(1.5), i % 2 ? OLIVE : '#3a3a32', a);
  text('WE UNEQUIVOCALLY ENDORSE BDS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('CRITICISM IS NOT ANTI-SEMITISM', cw / 2, chh * .97, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE ENDORSEMENT', fs(3), fs(4.5), { size: 3, a });
}
function sCall(P) {
  const a = ramp(P, at('call', 0), at('call', .3)); if (a <= 0) return;
  const t = ramp(P, at('call', .2), at('call', .9));
  csBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.78 - .4 * t), fs(4.5), '#e8b34b', a);
  // dollar pipeline being shut: valve wheel closing
  csBox(cw * .14, chh * .52, cw * .72, chh * .07, STONE, a);
  ring(cw * .5, chh * .555, fs(2.6), RED, 3, a);
  const ang = t * Math.PI;
  csLine(cw * .5 - Math.cos(ang) * fs(2.6), chh * .555 - Math.sin(ang) * fs(2.6), cw * .5 + Math.cos(ang) * fs(2.6), chh * .555 + Math.sin(ang) * fs(2.6), RED, a, 3);
  text('$8.2 MILLION A DAY', cw / 2, chh * .42, { size: 3.2, align: 'center', fill: RED, a });
  // eleven signatures
  for (let i = 0; i < 11; i++) {
    const f = ramp(P, at('call', .3 + i * .05), at('call', .5 + i * .05)); if (f <= 0) continue;
    csLine(cw * (.14 + i * .065), chh * .82, cw * (.14 + i * .065 + .04), chh * .82, DEEP, a * f, 2);
  }
  text('END US SUPPORT FOR THE OCCUPATION', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('INJUSTICE ANYWHERE THREATENS JUSTICE EVERYWHERE', cw / 2, chh * .94, { size: 2.4, align: 'center', fill: TERRA, a });
  chip('A CALL TO ACTION', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sDelegation(P); sCities(P); sSettlements(P); sJarrah(P); sHebron(P); sWall(P);
  sPrisons(P); sPinkwashing(P); sMurals(P); sEndorse(P); sCall(P);
  paperTop(.6);
});
