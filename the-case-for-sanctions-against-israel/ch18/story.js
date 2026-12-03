/* story.js — The Case for Sanctions Against Israel, chapter 18 "Why Boycott Israel?": one scene per step, drawn from P alone. */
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
function csLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function csArrow(x1, y1, x2, y2, col, a, w) {
  csLine(x1, y1, x2, y2, col, a, w);
  const ang = Math.atan2(y2 - y1, x2 - x1), s = fs(1.6);
  csLine(x2, y2, x2 - Math.cos(ang - .5) * s, y2 - Math.sin(ang - .5) * s, col, a, w);
  csLine(x2, y2, x2 - Math.cos(ang + .5) * s, y2 - Math.sin(ang + .5) * s, col, a, w);
}
function csBoat(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2, y); ctx.lineTo(x + s * 2, y); ctx.lineTo(x + s * 1.4, y + s * .9); ctx.lineTo(x - s * 1.4, y + s * .9); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .8, y - s * .9, s * 1.6, s * .9); ctx.globalAlpha = 1;
}

function sRights(P) {
  const a = win(P, at('rights', 0), at('rights', .25), at('pressure', 0), at('pressure', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const t = ramp(P, at('rights', .2), at('rights', .85));
  // three goal pillars
  const goals = [['END', 'COLONIZATION'], ['FULL', 'EQUALITY'], ['REFUGEE', 'RETURN']];
  for (let i = 0; i < 3; i++) {
    const f = ramp(P, at('rights', .2 + i * .12), at('rights', .42 + i * .12)); if (f <= 0) continue;
    const x = cw * (.18 + i * .26);
    csBox(x, chh * .78 - chh * .34 * f, cw * .2, chh * .34 * f, TERRA, a * f * .85);
    text(goals[i][0], x + cw * .1, chh * .56, { size: 2.6, align: 'center', fill: PALE, a: a * f });
    text(goals[i][1], x + cw * .1, chh * .66, { size: 2.2, align: 'center', fill: PALE, a: a * f });
  }
  // pediment: BDS
  ctx.globalAlpha = a; ctx.fillStyle = DEEP; ctx.beginPath();
  ctx.moveTo(cw * .12, chh * .42); ctx.lineTo(cw * .5, chh * .3); ctx.lineTo(cw * .88, chh * .42); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('BDS', cw * .5, chh * .39, { size: 3.4, align: 'center', fill: PALE, a });
  text('PACBI 2004 · THE 2005 CALL', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A RIGHTS-BASED STRUGGLE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THREE GOALS', fs(3), fs(4.5), { size: 3, a });
}
function sPressure(P) {
  const a = win(P, at('pressure', 0), at('pressure', .25), at('dialogue', 0), at('dialogue', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const t = ramp(P, at('pressure', .2), at('pressure', .85));
  // three crossed-out paths, one open arrow
  const labels = ['DIPLOMACY', 'PERSUASION', 'DIALOGUE'];
  for (let i = 0; i < 3; i++) {
    const y = chh * (.34 + i * .12);
    csArrow(cw * .12, y, cw * .4, y, STONE, a, 3);
    text(labels[i], cw * .26, y - fs(1.4), { size: 2.2, align: 'center', fill: '#3a3a32', a });
    csLine(cw * .16, y - fs(1), cw * .36, y + fs(1), RED, a, 3);
  }
  // big pressure arrow
  csArrow(cw * .55, chh * .52, cw * (.55 + .36 * t), chh * .52, TERRA, a, 6);
  text('PRESSURE', cw * .74, chh * .42, { size: 3.6, align: 'center', fill: TERRA, a });
  text('THE LOGIC OF BDS', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('NOT WORDS — WEIGHT', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('PRESSURE, NOT PERSUASION', fs(3), fs(4.5), { size: 3, a });
}
function sDialogue(P) {
  const a = win(P, at('dialogue', 0), at('dialogue', .25), at('institutional', 0), at('institutional', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const t = ramp(P, at('dialogue', .2), at('dialogue', .85));
  // two figures at a table, drawn equal — then the true scale shows
  csFigure(cw * .3, chh * .72, fs(2.6), TERRA, a);
  csFigure(cw * .7, chh * .72, fs(2.6), STONE, a);
  csBox(cw * .36, chh * .66, cw * .28, chh * .05, '#8a6f4d', a);
  // speech bubbles
  ring(cw * .38, chh * .44, fs(2.6), TERRA, 2, a);
  ring(cw * .62, chh * .44, fs(2.6), STONE, 2, a);
  text('"TWO SIDES"?', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  // scales tipping as t grows: colonizer side heavy
  const tilt = t * chh * .05;
  csLine(cw * .5, chh * .3, cw * .5, chh * .38, DEEP, a, 2.5);
  csLine(cw * .42, chh * .34 + tilt, cw * .58, chh * .34 - tilt, DEEP, a, 2.5);
  text('COLONIZER ≠ COLONIZED', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: RED, a });
  chip('FALSE EQUIVALENCE', fs(3), fs(4.5), { size: 3, a });
}
function sInstitutional(P) {
  const a = win(P, at('institutional', 0), at('institutional', .25), at('spread', 0), at('spread', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const t = ramp(P, at('institutional', .2), at('institutional', .85));
  // university building with columns
  const bx = cw * .24, by = chh * .44, bw = cw * .52, bh = chh * .3;
  ctx.globalAlpha = a; ctx.fillStyle = DEEP; ctx.beginPath();
  ctx.moveTo(bx - cw * .03, by); ctx.lineTo(bx + bw / 2, by - chh * .1); ctx.lineTo(bx + bw + cw * .03, by); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) csBox(bx + cw * .04 + i * cw * .11, by, cw * .045, bh, STONE, a);
  csBox(bx - cw * .03, by + bh, bw + cw * .06, chh * .04, DEEP, a);
  // a lone scholar walks past, unboycotted
  const sx = lerp(cw * .1, cw * .88, t);
  csFigure(sx, chh * .9, fs(2), OLIVE, a);
  text('INSTITUTIONS, NOT INDIVIDUALS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('PACBI GUIDELINES KEEP IT CONSISTENT', cw / 2, chh * .96, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('THE INSTITUTIONAL BOYCOTT', fs(3), fs(4.5), { size: 3, a });
}
function sSpread(P) {
  const a = win(P, at('spread', 0), at('spread', .25), at('law', 0), at('law', .25)); if (a <= 0) return;
  csBg('#cfe0ea', SAND);
  const t = ramp(P, at('spread', .2), at('spread', .85));
  // world map dots spreading
  const places = [[.2, .4], [.3, .55], [.45, .35], [.55, .5], [.68, .42], [.8, .58], [.5, .68], [.35, .7]];
  for (let i = 0; i < places.length; i++) {
    const f = ramp(P, at('spread', .2 + i * .07), at('spread', .4 + i * .07)); if (f <= 0) continue;
    dot(cw * places[i][0], chh * places[i][1], fs(1.2), TERRA, a * f);
    ring(cw * places[i][0], chh * places[i][1], fs(1.2 + 2.4 * f), TERRA, 1.8, a * f * .7);
  }
  // ship silhouette below (Mavi Marmara)
  csBoat(cw * .5, chh * .84, fs(2.2), DEEP, a * t);
  text('CAMPAIGNS WORLDWIDE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('GAZA 2008–09 · MAVI MARMARA 2010', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE SPREAD', fs(3), fs(4.5), { size: 3, a });
}
function sLaw(P) {
  const a = win(P, at('law', 0), at('law', .25), at('flotilla', 0), at('flotilla', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const t = ramp(P, at('law', .2), at('law', .85));
  // law document with a gavel
  csBox(cw * .16, chh * .3, cw * .3, chh * .42, '#ffffff', a);
  csStroke(cw * .16, chh * .3, cw * .3, chh * .42, STONE, a, 2);
  text('ANTI-BOYCOTT', cw * .31, chh * .44, { size: 2.6, align: 'center', fill: RED, a });
  text('LAW', cw * .31, chh * .54, { size: 2.6, align: 'center', fill: RED, a });
  // gavel striking
  const gy = chh * (.34 + .1 * t);
  csLine(cw * .58, gy, cw * .66, gy + chh * .08, '#8a6f4d', a, 4);
  csBox(cw * .54, gy - fs(1.4), fs(5), fs(2.6), '#8a6f4d', a);
  // settlement products: a small crate, only partially boycotted
  csBox(cw * .62, chh * .58, cw * .2, chh * .16, OLIVE, a * .8);
  text('SETTLEMENT', cw * .72, chh * .66, { size: 2.1, align: 'center', fill: PALE, a });
  text('PRODUCTS ONLY', cw * .72, chh * .74, { size: 2.1, align: 'center', fill: PALE, a });
  text('A VINDICATION — WITH LIMITS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"SAVING ISRAELI DEMOCRACY"', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE ANTI-BOYCOTT LAW', fs(3), fs(4.5), { size: 3, a });
}
function sFlotilla(P) {
  const a = win(P, at('flotilla', 0), at('flotilla', .25), at('others', 0), at('others', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const t = ramp(P, at('flotilla', .2), at('flotilla', .85));
  // sea
  csBox(0, chh * .62, cw, chh * .38, '#2c3e50', a);
  ctx.globalAlpha = a * .7; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i <= 20; i++) {
    const x = cw * i / 20, y = chh * .68 + Math.sin(i * 1.4 + t * 6) * fs(.7);
    i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  // boats held at the harbour wall
  csBoat(cw * (.3 + .06 * t), chh * .58, fs(2.4), PALE, a);
  csBoat(cw * (.62 + .06 * t), chh * .6, fs(2), PALE, a);
  csBox(cw * .8, chh * .44, cw * .05, chh * .3, '#6a7078', a);
  // spotlight of publicity sweeping
  ctx.globalAlpha = a * .25; ctx.fillStyle = '#e8b34b'; ctx.beginPath();
  ctx.moveTo(cw * .82, chh * .44); ctx.lineTo(cw * .2, chh * .62); ctx.lineTo(cw * .5, chh * .62); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('JULY 2011 · STOPPED BEFORE SAILING', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('NOT A DEFEAT — A SPOTLIGHT', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE FLOTILLA', fs(3), fs(4.5), { size: 3, a });
}
function sOthers(P) {
  const a = win(P, at('others', 0), at('others', .25), at('shield', 0), at('shield', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const t = ramp(P, at('others', .2), at('others', .85));
  // three distant doors, one open call in front
  const names = ['CHINA', 'INDIA', 'USA'];
  for (let i = 0; i < 3; i++) {
    const x = cw * (.16 + i * .26);
    csBox(x, chh * .34, cw * .18, chh * .3, STONE, a * .5);
    text(names[i], x + cw * .09, chh * .5, { size: 2.4, align: 'center', fill: '#3a3a32', a });
    text('?', x + cw * .09, chh * .6, { size: 3.4, align: 'center', fill: '#3a3a32', a });
  }
  // the appeal: raised hand / megaphone
  csFigure(cw * .5, chh * .88, fs(2.4), TERRA, a);
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.beginPath();
  ctx.moveTo(cw * .54, chh * .76); ctx.lineTo(cw * (.54 + .1 * t), chh * .7); ctx.lineTo(cw * (.54 + .1 * t), chh * .82); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('WHY NOT EVERYONE AT ONCE?', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ANSWER THE APPEAL THAT WAS MADE', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('A RECIPE FOR PARALYSIS?', fs(3), fs(4.5), { size: 3, a });
}
function sShield(P) {
  const a = win(P, at('shield', 0), at('shield', .25), at('brand', 0), at('brand', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  const t = ramp(P, at('shield', .2), at('shield', .85));
  // shield dome over a house
  csHouse(cw * .4, chh * .58, cw * .2, chh * .18, PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 3.5; ctx.beginPath();
  ctx.arc(cw * .5, chh * .62, fs(11), Math.PI, 0); ctx.stroke(); ctx.globalAlpha = 1;
  // censure arrows bouncing off
  for (let i = 0; i < 3; i++) {
    const f = ramp(P, at('shield', .3 + i * .12), at('shield', .55 + i * .12)); if (f <= 0) continue;
    const x = cw * (.3 + i * .2), y = chh * (.2 + .18 * f);
    csArrow(x, y, x, y + chh * .08, RED, a * (1 - f * .5), 3);
  }
  // great-power figures holding the dome
  csFigure(cw * .16, chh * .86, fs(2.4), SKYBLUE, a);
  csFigure(cw * .84, chh * .86, fs(2.4), SKYBLUE, a);
  text('SHIELDED FROM CENSURE', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('NO OTHER IMPETUS FOR CHANGE', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: SKYBLUE, a });
  chip('THE HEGEMONIC SHIELD', fs(3), fs(4.5), { size: 3, a });
}
function sBrand(P) {
  const a = win(P, at('brand', 0), at('brand', .25), at('students', 0), at('students', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const t = ramp(P, at('brand', .2), at('brand', .85));
  // billboard
  csBox(cw * .18, chh * .28, cw * .64, chh * .34, '#ffffff', a);
  csStroke(cw * .18, chh * .28, cw * .64, chh * .34, TERRA, a, 3);
  text('BRAND ISRAEL', cw * .5, chh * .42, { size: 4.2, align: 'center', fill: TERRA, a });
  text('TOURISM · ART · SPORT · NORMAL', cw * .5, chh * .54, { size: 2.4, align: 'center', fill: '#3a3a32', a });
  csLine(cw * .3, chh * .62, cw * .3, chh * .78, DEEP, a, 4);
  csLine(cw * .7, chh * .62, cw * .7, chh * .78, DEEP, a, 4);
  // contract being signed below
  csBox(cw * .36, chh * .7, cw * .28, chh * .14, PALE, a);
  csLine(cw * .4, chh * (.8 - .04 * t), cw * (.4 + .2 * t), chh * .8, DEEP, a, 2.5);
  text('EST. 2005', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ARTISTS AS "CULTURAL AMBASSADORS"', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE BRAND', fs(3), fs(4.5), { size: 3, a });
}
function sStudents(P) {
  const a = win(P, at('students', 0), at('students', .25), at('spring', 0), at('spring', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const t = ramp(P, at('students', .2), at('students', .85));
  // open book (library use OK) vs affiliation stamp (barred)
  const bx = cw * .3, by = chh * .52;
  ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx - cw * .13, by - chh * .08); ctx.lineTo(bx - cw * .13, by + chh * .1); ctx.lineTo(bx, by + chh * .16); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(bx, by); ctx.lineTo(bx + cw * .13, by - chh * .08); ctx.lineTo(bx + cw * .13, by + chh * .1); ctx.lineTo(bx, by + chh * .16); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  csLine(bx, by, bx, by + chh * .16, STONE, a, 2);
  text('LIBRARY: OK', bx, chh * .8, { size: 2.4, align: 'center', fill: TERRA, a });
  // stamp coming down on affiliation paper
  const sy = lerp(chh * .3, chh * .48, t);
  csBox(cw * .62, chh * .5, cw * .24, chh * .2, '#ffffff', a);
  csStroke(cw * .62, chh * .5, cw * .24, chh * .2, STONE, a, 2);
  csBox(cw * .7, sy, cw * .08, chh * .08, RED, a);
  text('AFFILIATION: NO', cw * .74, chh * .8, { size: 2.4, align: 'center', fill: RED, a });
  csFigure(cw * .5, chh * .9, fs(2), '#3a3a32', a);
  text('ETHICS WITHIN SCHOLARSHIP', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('NOT POLITICS ABOVE IT', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE STUDENT GUIDELINES', fs(3), fs(4.5), { size: 3, a });
}
function sSpring(P) {
  const a = win(P, at('spring', 0), at('spring', .25), at('protests', 0), at('protests', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const t = ramp(P, at('spring', .2), at('spring', .85));
  dot(cw * .5, chh * (.7 - .3 * t), fs(4), '#e8b34b', a);
  // parliament dome with ballot boxes
  ctx.globalAlpha = a; ctx.fillStyle = STONE; ctx.beginPath();
  ctx.arc(cw * .5, chh * .62, fs(7), Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
  csBox(cw * .36, chh * .62, cw * .28, chh * .12, STONE, a);
  for (let i = 0; i < 3; i++) {
    const f = ramp(P, at('spring', .35 + i * .12), at('spring', .55 + i * .12)); if (f <= 0) continue;
    csBox(cw * (.24 + i * .2), chh * .8, cw * .1, chh * .09, TERRA, a * f);
    csBox(cw * (.27 + i * .2), chh * (.8 - .06 * f), cw * .04, chh * .05, '#ffffff', a * f);
  }
  // crowd below
  for (let i = 0; i < 9; i++) csFigure(cw * (.14 + i * .09), chh * .94, fs(1.5), i % 2 ? OLIVE : '#3a3a32', a);
  text('THE ARAB SPRING', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('ELECTED PARLIAMENTS MUST LISTEN', cw / 2, chh * .98, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('PALESTINE MORE URGENT', fs(3), fs(4.5), { size: 3, a });
}
function sProtests(P) {
  const a = ramp(P, at('protests', 0), at('protests', .3)); if (a <= 0) return;
  const t = ramp(P, at('protests', .2), at('protests', .9));
  csBg('#e9dfc8', SAND);
  // tents of the social-justice protests
  for (let i = 0; i < 5; i++) {
    const f = ramp(P, at('protests', .2 + i * .08), at('protests', .4 + i * .08)); if (f <= 0) continue;
    const x = cw * (.16 + i * .17);
    ctx.globalAlpha = a * f; ctx.fillStyle = SKYBLUE; ctx.beginPath();
    ctx.moveTo(x - fs(3), chh * .66); ctx.lineTo(x, chh * .54); ctx.lineTo(x + fs(3), chh * .66); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
  // crowd with blank placards (nothing about Palestinians)
  for (let i = 0; i < 7; i++) {
    csFigure(cw * (.18 + i * .11), chh * .88, fs(1.9), i % 2 ? OLIVE : '#3a3a32', a);
    csBox(cw * (.18 + i * .11) - fs(1.6), chh * .72, fs(3.2), fs(2.2), '#ffffff', a * t);
  }
  // one figure apart, holding the connection
  csFigure(cw * .9, chh * .88, fs(2), RED, a);
  text('SOCIAL JUSTICE — FOR WHOM?', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('PRESSURE, NOT PLEADING', cw / 2, chh * .97, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE PROTESTS AT HOME', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sRights(P); sPressure(P); sDialogue(P); sInstitutional(P); sSpread(P); sLaw(P);
  sFlotilla(P); sOthers(P); sShield(P); sBrand(P); sStudents(P); sSpring(P);
  sProtests(P);
  paperTop(.6);
});
