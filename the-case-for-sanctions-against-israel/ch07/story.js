/* story.js — The Case for Sanctions Against Israel, chapter 7 "The Brain of the Monster" (Nada Elia): one scene per step, drawn from P alone. */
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
function csLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function csHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csBook(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x - w, y - h * .3); ctx.lineTo(x - w, y + h * .4); ctx.lineTo(x, y + h * .7); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w, y - h * .3); ctx.lineTo(x + w, y + h * .4); ctx.lineTo(x, y + h * .7); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  csLine(x, y, x, y + h * .7, col, a, 2);
}
function csTower(x, y, w, h, col, a) {
  csBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .1, y); ctx.lineTo(x + w * .5, y - h * .3); ctx.lineTo(x + w * 1.1, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sCharge(P) {
  const a = win(P, at('charge', 0), at('charge', .25), at('producers', 0), at('producers', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  const mx = cw * .3, my = chh * .5;
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.beginPath();
  ctx.moveTo(mx, my); ctx.lineTo(mx + cw * .3, my - chh * .16); ctx.lineTo(mx + cw * .3, my + chh * .16); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  csBox(mx - cw * .06, my - chh * .03, cw * .06, chh * .14, DEEP, a);
  csFigure(cw * .78, chh * .82, fs(2.4), TERRA, a); csFigure(cw * .86, chh * .82, fs(2.4), OLIVE, a);
  text('CENSORSHIP?', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#3a3a32', a });
  text('BOYCOTT IS A STRATEGY', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE CHARGE', fs(3), fs(4.5), { size: 3, a });
}
function sProducers(P) {
  const a = win(P, at('producers', 0), at('producers', .25), at('tower', 0), at('tower', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csFigure(cw * .24, chh * .8, fs(2.6), TERRA, a);
  csBook(cw * .3, chh * .52, cw * .1, chh * .22, STONE, a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('producers', .2 + i * .15), at('producers', .4 + i * .15)); if (t <= 0) continue;
    const x = cw * (.48 + i * .17), y = chh * (.4 + (i % 2) * .12);
    csLine(cw * .38, chh * .55, x, y, OLIVE, a * t, 2.5);
    csBox(x, y - fs(2), cw * .12, chh * .12, OLIVE, a * t * .55);
  }
  text('KNOWLEDGE PRODUCERS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NOT MERE OBSERVERS', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('SCHOLARS SHAPE EVENTS', fs(3), fs(4.5), { size: 3, a });
}
function sTower(P) {
  const a = win(P, at('tower', 0), at('tower', .25), at('hassim', 0), at('hassim', .25)); if (a <= 0) return;
  csBg('#dfe6d8', SAND);
  const crack = ramp(P, at('tower', .25), at('tower', .85));
  csTower(cw * .4, chh * .34, cw * .2, chh * .44, STONE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = DEEP; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .36); ctx.lineTo(cw * (.5 + .03 * crack), chh * .55); ctx.lineTo(cw * (.5 - .02 * crack), chh * .76); ctx.stroke(); ctx.globalAlpha = 1;
  csBox(cw * .14, chh * .52, cw * .18, chh * .2, SKYBLUE, a * .6);
  csBook(cw * .76, chh * .5, cw * .08, chh * .2, STONE, a);
  text('NO IVORY TOWER', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  text('ALL KNOWLEDGE IS POLITICAL', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('SAID · ORIENTALISM', fs(3), fs(4.5), { size: 3, a });
}
function sHassim(P) {
  const a = win(P, at('hassim', 0), at('hassim', .25), at('technion', 0), at('technion', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  csTower(cw * .42, chh * .3, cw * .16, chh * .3, PALE, a);
  const shadow = ramp(P, at('hassim', .2), at('hassim', .9));
  ctx.globalAlpha = a * .45; ctx.fillStyle = DEEP; ctx.beginPath();
  ctx.moveTo(cw * .42, chh * .6); ctx.lineTo(cw * (.42 + .3 * shadow), chh * .88); ctx.lineTo(cw * (.58 + .3 * shadow), chh * .88); ctx.lineTo(cw * .58, chh * .6); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  csFigure(cw * .3, chh * .84, fs(1.8), OLIVE, a); csFigure(cw * .38, chh * .84, fs(1.8), OLIVE, a);
  text('UNIVERSITIES UNDER APARTHEID', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('TECHNOLOGIES OF POWER', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('SHIREEN HASSIM', fs(3), fs(4.5), { size: 3, a });
}
function sTechnion(P) {
  const a = win(P, at('technion', 0), at('technion', .25), at('curriculum', 0), at('curriculum', .25)); if (a <= 0) return;
  csBg('#232a1e', DEEP);
  const bx = cw * .18, by = chh * .44;
  csBox(bx, by, cw * .3, chh * .2, '#5a6058', a);
  csBox(bx + cw * .3, by + chh * .04, cw * .14, chh * .16, '#5a6058', a);
  dot(bx + cw * .07, by + chh * .22, fs(2), PALE, a); dot(bx + cw * .24, by + chh * .22, fs(2), PALE, a);
  csLine(bx + cw * .44, by + chh * .12, bx + cw * .52, by - chh * .1, SKYBLUE, a, 3);
  const sweep = ramp(P, at('technion', .2), at('technion', .9));
  ring(cw * .78, chh * .4, fs(2 + 5 * sweep), SKYBLUE, 2, a * .7);
  ring(cw * .78, chh * .4, fs(5 + 6 * sweep), SKYBLUE, 2, a * .4);
  csBox(cw * .76, chh * .36, cw * .04, chh * .3, STONE, a);
  text('REMOTE-CONTROLLED D9', cw * .34, chh * .82, { size: 2.6, align: 'center', fill: PALE, a });
  text('ELBIT SURVEILLANCE', cw * .78, chh * .82, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE TECHNION', fs(3), fs(4.5), { size: 3, a });
}
function sCurriculum(P) {
  const a = win(P, at('curriculum', 0), at('curriculum', .25), at('scholarships', 0), at('scholarships', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csBook(cw * .5, chh * .42, cw * .2, chh * .34, STONE, a);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('curriculum', .2 + i * .12), at('curriculum', .38 + i * .12)); if (t <= 0) continue;
    const y = chh * (.46 + i * .07);
    csLine(cw * .34, y, cw * .47, y, STONE, a * t, 2);
    csLine(cw * .53, y, cw * .66, y, STONE, a * t, 2);
  }
  const erase = ramp(P, at('curriculum', .55), at('curriculum', .95));
  csBox(cw * .34, chh * .44, cw * .32 * erase, chh * .26, PALE, a * erase);
  text('NAKBA ERASED · VILLAGES UNNAMED', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('2,000 YEARS IGNORED', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE TEXTBOOKS', fs(3), fs(4.5), { size: 3, a });
}
function sScholarships(P) {
  const a = win(P, at('scholarships', 0), at('scholarships', .25), at('brain', 0), at('brain', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  csTower(cw * .42, chh * .26, cw * .16, chh * .3, PALE, a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('scholarships', .2 + i * .12), at('scholarships', .38 + i * .12)); if (t <= 0) continue;
    const x = cw * (.2 + i * .16);
    csFigure(x, chh * .82, fs(2), OLIVE, a * t);
    csBox(x + fs(1), chh * .62, fs(3), fs(2), '#ffffff', a * t);
  }
  csFigure(cw * .82, chh * .84, fs(2), RED, a);
  text('90% SCHOLARSHIPS FOR SOLDIERS', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('UNDER 1% OF FACULTY', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: RED, a });
  chip('REWARDED AND EXCLUDED', fs(3), fs(4.5), { size: 3, a });
}
function sBrain(P) {
  const a = win(P, at('brain', 0), at('brain', .25), at('southafrica', 0), at('southafrica', .25)); if (a <= 0) return;
  csBg('#1c2417', DEEP);
  const cx = cw * .5, cy = chh * .42, pulse = ramp(P, at('brain', .2), at('brain', .9));
  dot(cx, cy, fs(5.5 + .6 * pulse), '#e8a0a0', a);
  dot(cx - fs(2), cy - fs(1), fs(2.6), '#e8a0a0', a * .9); dot(cx + fs(2), cy - fs(1), fs(2.6), '#e8a0a0', a * .9);
  ctx.globalAlpha = a; ctx.strokeStyle = '#c97b7b'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cx - fs(3), cy); ctx.quadraticCurveTo(cx, cy - fs(2), cx + fs(3), cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - fs(2), cy + fs(2)); ctx.quadraticCurveTo(cx + fs(1), cy + fs(1), cx + fs(3), cy + fs(2)); ctx.stroke(); ctx.globalAlpha = 1;
  csLine(cx - fs(3), cy + fs(4), cw * .22, chh * .72, SKYBLUE, a, 2.5);
  csLine(cx, cy + fs(5), cw * .5, chh * .76, SKYBLUE, a, 2.5);
  csLine(cx + fs(3), cy + fs(4), cw * .78, chh * .72, SKYBLUE, a, 2.5);
  csBox(cw * .15, chh * .7, cw * .14, chh * .1, '#5a6058', a);
  csBox(cw * .43, chh * .74, cw * .14, chh * .1, STONE, a);
  csBook(cw * .78, chh * .7, cw * .06, chh * .14, STONE, a);
  text('THE BRAIN OF THE MONSTER', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('IDEOLOGY · TOOLS · OCCUPATION', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('NO DETACHED TOWER', fs(3), fs(4.5), { size: 3, a });
}
function sSouthafrica(P) {
  const a = win(P, at('southafrica', 0), at('southafrica', .25), at('brand', 0), at('brand', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const items = [['ORANGES', '#e07b2e'], ['SPORTS', SKYBLUE], ['CULTURE', OLIVE], ['ACADEMY', TERRA]];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('southafrica', .15 + i * .12), at('southafrica', .32 + i * .12)); if (t <= 0) continue;
    const x = cw * (.14 + i * .2);
    csBox(x, chh * .38, cw * .16, chh * .26, items[i][1], a * t * .5);
    ctx.globalAlpha = a * t; ctx.strokeStyle = items[i][1]; ctx.lineWidth = 2.5; ctx.strokeRect(x, chh * .38, cw * .16, chh * .26); ctx.globalAlpha = 1;
    text(items[i][0], x + cw * .08, chh * .56, { size: 2.3, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('COMPREHENSIVE BOYCOTT', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('NOT CONSTRUCTIVE ENGAGEMENT', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE SOUTH AFRICA LESSON', fs(3), fs(4.5), { size: 3, a });
}
function sBrand(P) {
  const a = win(P, at('brand', 0), at('brand', .25), at('pinkwash', 0), at('pinkwash', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csHill(cw * .2, chh * .86, cw * .5, chh * .14, STONE, a * .5);
  const bx = cw * .24, by = chh * .28, bw = cw * .52, bh = chh * .36;
  csBox(bx, by, bw, bh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = TERRA; ctx.lineWidth = 3; ctx.strokeRect(bx, by, bw, bh); ctx.globalAlpha = 1;
  csBox(bx + cw * .25, by + bh, cw * .02, chh * .22, STONE, a);
  text('BRAND ISRAEL', cw / 2, by + chh * .16, { size: 3.6, align: 'center', fill: TERRA, a });
  text('NOVELISTS · THEATER · EXHIBITS', cw / 2, by + chh * .26, { size: 2.3, align: 'center', fill: '#3a3a32', a });
  text('A PRETTIER FACE · 2005', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE REBRAND', fs(3), fs(4.5), { size: 3, a });
}
function sPinkwash(P) {
  const a = win(P, at('pinkwash', 0), at('pinkwash', .25), at('montgomery', 0), at('montgomery', .25)); if (a <= 0) return;
  csBg('#232a1e', DEEP);
  const cols = [RED, '#e07b2e', '#e8b34b', OLIVE, SKYBLUE, '#7d5ba6'];
  for (let i = 0; i < 6; i++) csBox(cw * .28, chh * (.3 + i * .055), cw * .44, chh * .055, cols[i], a * .85);
  csLine(cw * .28, chh * .3, cw * .28, chh * .86, PALE, a, 3);
  csBox(cw * .14, chh * .68, cw * .2, chh * .14, '#5a6058', a);
  text('PINKWASHING', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: PALE, a });
  text('IMAGE COVER, NOT RIGHTS', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('GAY RIGHTS AS PROPAGANDA', fs(3), fs(4.5), { size: 3, a });
}
function sMontgomery(P) {
  const a = ramp(P, at('montgomery', 0), at('montgomery', .3)); if (a <= 0) return;
  csBg('#f7ecd2', '#e9d9bd');
  const bx = cw * .16, by = chh * .44, bw = cw * .44, bh = chh * .28;
  csBox(bx, by, bw, bh, SKYBLUE, a * .8);
  for (let i = 0; i < 4; i++) csBox(bx + fs(2) + i * fs(5), by + fs(3), fs(3.4), fs(3.6), '#ffffff', a * .85);
  dot(bx + bw * .2, by + bh, fs(1.8), DEEP, a); dot(bx + bw * .8, by + bh, fs(1.8), DEEP, a);
  const walk = ramp(P, at('montgomery', .25), at('montgomery', .9));
  for (let i = 0; i < 4; i++) csFigure(cw * (.66 + i * .07) - walk * fs(2), chh * .84, fs(2), TERRA, a);
  text('LIKE MONTGOMERY', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('FREEDOM FOR ALL', cw / 2, chh * .95, { size: 2.9, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sCharge(P); sProducers(P); sTower(P); sHassim(P); sTechnion(P); sCurriculum(P);
  sScholarships(P); sBrain(P); sSouthafrica(P); sBrand(P); sPinkwash(P); sMontgomery(P);
  paperTop(.6);
});
