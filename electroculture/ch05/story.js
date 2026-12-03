/* story.js — Electroculture, unit 5 "Applications: Vines and Trees": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#14200f', DEEP = '#0d1207', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#7fae4c', GREY = '#8a94a0', PALE = '#e6e2d0';
const SOIL = '#33261a', WOOD = '#9a7a52';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function sunDisc(x, y, r, a, dim) {
  dot(x, y, r, AMBER, a * (dim ? .35 : .95));
  ring(x, y, r * 1.25, AMBER, 2, a * (dim ? .25 : .6));
}
function groundBand(y, a) {
  ctx.globalAlpha = a; ctx.fillStyle = SOIL; ctx.fillRect(0, y, cw, chh - y);
  ctx.fillStyle = GREEN; ctx.fillRect(0, y, cw, Math.max(2, fs(.35))); ctx.globalAlpha = 1;
}
function apparatusPost(x, y, s, a, lean) {
  // post from ground y up to y-s, pointer on top, aerials skyward; lean tilts the pointer
  ctx.globalAlpha = a; ctx.fillStyle = WOOD; ctx.fillRect(x - s * .05, y - s, s * .1, s);
  ctx.strokeStyle = PALE; ctx.lineWidth = Math.max(1.5, s * .03); ctx.beginPath();
  ctx.moveTo(x - s * .22, y - s * .96 + lean * s * .18); ctx.lineTo(x + s * .3, y - s * .96 - lean * s * .05);
  ctx.moveTo(x - s * .12, y - s * 1.02); ctx.lineTo(x - s * .12, y - s * 1.2);
  ctx.moveTo(x + s * .1, y - s * 1.02); ctx.lineTo(x + s * .1, y - s * 1.2); ctx.stroke();
  ctx.globalAlpha = 1;
  dot(x, y - s * .98, s * .07, GLOW, a);
}
function vineRow(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = WOOD; ctx.lineWidth = Math.max(1.5, s * .06); ctx.beginPath();
  ctx.moveTo(x - s * .8, y - s * .75); ctx.lineTo(x + s * .8, y - s * .75);
  ctx.moveTo(x - s * .6, y); ctx.lineTo(x - s * .6, y - s * .8); ctx.moveTo(x + s * .6, y); ctx.lineTo(x + s * .6, y - s * .8); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath();
  ctx.arc(x - s * .35, y - s * .85, s * .3, 0, 7); ctx.arc(x, y - s * 1, s * .36, 0, 7); ctx.arc(x + s * .35, y - s * .85, s * .3, 0, 7); ctx.fill();
  ctx.strokeStyle = '#5a4632'; ctx.lineWidth = Math.max(1.5, s * .08); ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x, y - s * .7); ctx.stroke(); ctx.globalAlpha = 1;
}
function treeShape(x, y, s, a, fruit) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .6, s * .16, s * .6);
  ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(x, y - s * 1.1, s * .55, 0, 7); ctx.arc(x - s * .4, y - s * .8, s * .38, 0, 7); ctx.arc(x + s * .4, y - s * .8, s * .38, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  if (fruit) { dot(x - s * .3, y - s * .95, s * .09, AMBER, a); dot(x + s * .25, y - s * 1.15, s * .09, AMBER, a); dot(x + s * .05, y - s * .7, s * .09, AMBER, a); }
}
function furrowLine(x0, x1, y, a, t) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]); ctx.beginPath();
  ctx.moveTo(x0, y); ctx.lineTo(x0 + (x1 - x0) * t, y); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
}
function compassMark(x, y, r, a, ang) {
  ring(x, y, r, PALE, 2, a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(ang) * r * .8, y - Math.cos(ang) * r * .8); ctx.stroke();
  ctx.strokeStyle = GREY; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.sin(ang) * r * .6, y + Math.cos(ang) * r * .6); ctx.stroke(); ctx.globalAlpha = 1;
  text('N', x, y - r - fs(1.2), { size: 2.6, align: 'center', fill: PALE, a });
}
function dropperWire(x, yTop, yBot, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, yTop); ctx.lineTo(x, yBot); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, yTop, fs(.5), GLOW, a);
}

function sTimber(P) {
  const a = win(P, at('timber', 0), at('timber', .25), at('pegs', 0), at('pegs', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  sunDisc(cw * .85, chh * .16, fs(3), a, false);
  apparatusPost(cw * .32, chh * .82, fs(11), a, 0);
  const warp = ramp(P, at('timber', .3), at('timber', .85));
  apparatusPost(cw * .68, chh * .82, fs(11), a, warp);
  text('DRY TIMBER — TRUE', cw * .32, chh * .92, { size: 2.6, align: 'center', fill: GREEN, a });
  text('GREEN TIMBER WARPS', cw * .68, chh * .92, { size: 2.6, align: 'center', fill: RED, a });
  chip('NOTE 12 — DRY TIMBER ONLY', fs(3), fs(4.5), { size: 3, a });
}
function sPegs(P) {
  const a = win(P, at('pegs', 0), at('pegs', .25), at('furrow', 0), at('furrow', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .84, a);
  apparatusPost(cw * .5, chh * .84, fs(12), a, 0);
  const sight = ramp(P, at('pegs', .2), at('pegs', .7));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .74); ctx.lineTo(cw * .5, chh * .74 - (chh * .74 - chh * .26) * sight); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .74, fs(.7), AMBER, a); dot(cw * .5, chh * .5, fs(.7), AMBER, a);
  text('PEG', cw * .56, chh * .75, { size: 2.4, align: 'left', fill: AMBER, a });
  text('PEG', cw * .56, chh * .51, { size: 2.4, align: 'left', fill: AMBER, a });
  compassMark(cw * .8, chh * .62, fs(3.4), a, 0);
  figure(cw * .3, chh * .95, fs(2.4), PALE, a);
  chip('SIGHT THE POINTER TRUE', fs(3), fs(4.5), { size: 3, a });
}
function sFurrow(P) {
  const a = win(P, at('furrow', 0), at('furrow', .25), at('tie', 0), at('tie', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .62, a);
  const t = ramp(P, at('furrow', .15), at('furrow', .8));
  furrowLine(cw * .08, cw * .92, chh * .72, a, t);
  const clear = ramp(P, at('furrow', .35), at('furrow', .85));
  ctx.globalAlpha = a * (1 - clear); ctx.fillStyle = GREY;
  ctx.beginPath(); ctx.arc(cw * .34, chh * .7, fs(1.1), 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(cw * .62, chh * .71, fs(.9), 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * (1 - clear); ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .48, chh * .66); ctx.lineTo(cw * .5, chh * .74); ctx.moveTo(cw * .5, chh * .7); ctx.lineTo(cw * .54, chh * .73); ctx.stroke(); ctx.globalAlpha = 1;
  text('ROOTS AND STONES OUT', cw / 2, chh * .3, { size: 3.2, align: 'center', fill: PALE, a });
  text('THE FURROW MUST RUN CLEAN', cw / 2, chh * .4, { size: 2.8, align: 'center', fill: GREY, a });
  chip('NOTE 14 — CLEAR THE FURROW', fs(3), fs(4.5), { size: 3, a });
}
function sTie(P) {
  const a = win(P, at('tie', 0), at('tie', .25), at('vines', 0), at('vines', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .86, a);
  apparatusPost(cw * .42, chh * .86, fs(13), a, 0);
  const drop = ramp(P, at('tie', .15), at('tie', .7));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .42, chh * .22); ctx.lineTo(cw * .42 + fs(1.6), chh * .22 + (chh * .86 - chh * .22) * drop); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) {
    const y = chh * (.34 + i * .17);
    ring(cw * .42 + fs(1.6), y, fs(.8), PALE, 2, a);
    ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 1.6; ctx.beginPath();
    ctx.moveTo(cw * .42 + fs(.8), y); ctx.lineTo(cw * .42 + fs(2.2), y + fs(.5)); ctx.stroke(); ctx.globalAlpha = 1;
  }
  text('NOT WOUND — TIED', cw * .68, chh * .4, { size: 3, align: 'center', fill: PALE, a });
  text('LIGHT TIE WIRE', cw * .68, chh * .5, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('NOTE 15 — TIE, DO NOT WIND', fs(3), fs(4.5), { size: 3, a });
}
function sVines(P) {
  const a = win(P, at('vines', 0), at('vines', .25), at('centre', 0), at('centre', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .8, a);
  vineRow(cw * .26, chh * .8, fs(6), a, GREEN); vineRow(cw * .56, chh * .8, fs(6), a, GREEN); vineRow(cw * .85, chh * .8, fs(6), a, GREEN);
  const strip = ramp(P, at('vines', .25), at('vines', .8));
  ctx.globalAlpha = a * .3 * strip; ctx.fillStyle = GLOW; ctx.fillRect(cw * .41, chh * .8, cw * .3, chh * .2); ctx.globalAlpha = 1;
  text('ONE APPARATUS — A STRIP 14 FT WIDE', cw / 2, chh * .24, { size: 3, align: 'center', fill: PALE, a });
  text('THE TRELLIS WIRES CARRY THE CHARGE', cw / 2, chh * .33, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('WIRED VINES, SIMPLY DONE', fs(3), fs(4.5), { size: 3, a });
}
function sCentre(P) {
  const a = win(P, at('centre', 0), at('centre', .25), at('eachrow', 0), at('eachrow', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  vineRow(cw * .2, chh * .82, fs(6.5), a, GREEN); vineRow(cw * .8, chh * .82, fs(6.5), a, GREEN);
  apparatusPost(cw * .5, chh * .82, fs(12), a, 0);
  const t = ramp(P, at('centre', .2), at('centre', .8));
  furrowLine(cw * .5, cw * .5, chh * .9, a, 1);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]); ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .82); ctx.lineTo(cw * .5, chh * .82 - (chh * .82 - chh * .2) * t); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('SOUTH', cw * .5, chh * .97, { size: 2.6, align: 'center', fill: AMBER, a });
  text('DUE MAGNETIC NORTH', cw * .5, chh * .13, { size: 2.8, align: 'center', fill: GLOW, a });
  text('ROWS 14 FT APART OR LESS', cw * .2, chh * .3, { size: 2.5, align: 'center', fill: GREY, a });
  chip('POST BETWEEN THE ROWS', fs(3), fs(4.5), { size: 3, a });
}
function sEachrow(P) {
  const a = win(P, at('eachrow', 0), at('eachrow', .25), at('trellis', 0), at('trellis', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  vineRow(cw * .18, chh * .82, fs(6), a, GREEN); vineRow(cw * .82, chh * .82, fs(6), a, GREEN);
  apparatusPost(cw * .3, chh * .82, fs(11), a, 0); apparatusPost(cw * .7, chh * .82, fs(11), a, 0);
  const t = ramp(P, at('eachrow', .2), at('eachrow', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.setLineDash([6, 4]); ctx.beginPath();
  ctx.moveTo(cw * .3, chh * .82); ctx.lineTo(cw * .3, chh * .82 - (chh * .82 - chh * .3) * t);
  ctx.moveTo(cw * .7, chh * .82); ctx.lineTo(cw * .7, chh * .82 - (chh * .82 - chh * .3) * t); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('ROWS WIDER THAN 14 FT', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('AN APPARATUS FOR EACH ROW', cw / 2, chh * .27, { size: 2.8, align: 'center', fill: GREY, a });
  chip('WIRE NEAR THE VINE BUTTS', fs(3), fs(4.5), { size: 3, a });
}
function sTrellis(P) {
  const a = win(P, at('trellis', 0), at('trellis', .25), at('eastwest', 0), at('eastwest', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .8, a);
  vineRow(cw * .5, chh * .8, fs(8), a, GREEN);
  const t = ramp(P, at('trellis', .2), at('trellis', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .18, chh * .8 - fs(6)); ctx.lineTo(cw * .18 + (cw * .82 - cw * .18) * t, chh * .8 - fs(6)); ctx.stroke(); ctx.globalAlpha = 1;
  dropperWire(cw * .32, chh * .8 - fs(7.6), chh * .86, a);
  dropperWire(cw * .5, chh * .8 - fs(7.6), chh * .86, a);
  dropperWire(cw * .68, chh * .8 - fs(7.6), chh * .86, a);
  text('16 IN ABOVE THE WIRE', cw * .5, chh * .18, { size: 2.8, align: 'center', fill: GLOW, a });
  text('18 IN BURIED', cw * .5, chh * .94, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('SECOND METHOD — DROPPERS', fs(3), fs(4.5), { size: 3, a });
}
function sEastwest(P) {
  const a = win(P, at('eastwest', 0), at('eastwest', .25), at('effect', 0), at('effect', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  apparatusPost(cw * .18, chh * .82, fs(13), a, 0); apparatusPost(cw * .42, chh * .82, fs(13), a, 0);
  ctx.globalAlpha = a; ctx.fillStyle = WOOD;
  ctx.fillRect(cw * .78, chh * .82 - fs(5), fs(.7), fs(5)); ctx.fillRect(cw * .88, chh * .82 - fs(5), fs(.7), fs(5)); ctx.globalAlpha = 1;
  const t = ramp(P, at('eastwest', .2), at('eastwest', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .18, chh * .82 - fs(12.5)); ctx.lineTo(cw * .18 + (cw * .8 - cw * .18) * t, chh * .82 - fs(5)); ctx.stroke(); ctx.globalAlpha = 1;
  dropperWire(cw * .55, chh * .82 - fs(9), chh * .88, a);
  vineRow(cw * .58, chh * .82, fs(5.5), a, GREEN);
  text('20 FT POSTS SOUTH', cw * .3, chh * .12, { size: 2.8, align: 'center', fill: PALE, a });
  text('8 FT STRAINERS NORTH', cw * .82, chh * .45, { size: 2.6, align: 'center', fill: GREY, a });
  chip('VINES RUNNING EAST–WEST', fs(3), fs(4.5), { size: 3, a });
}
function sEffect(P) {
  const a = win(P, at('effect', 0), at('effect', .25), at('trees', 0), at('trees', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .8, a);
  vineRow(cw * .3, chh * .8, fs(7), a, GREEN); vineRow(cw * .7, chh * .8, fs(7), a, GREEN);
  const wave = ramp(P, at('effect', .2), at('effect', .85));
  for (let i = 0; i < 3; i++) ring(cw * .5, chh * .88, fs(2 + i * 2.2) * (.4 + .6 * wave), GLOW, 2, a * (1 - i * .25));
  text('PARASITES DESTROYED', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('NITROGEN CREATED · MILDEW RESISTED', cw / 2, chh * .3, { size: 2.7, align: 'center', fill: GREEN, a });
  chip('SPRAYING GIVEN UP IN FIVE YEARS', fs(3), fs(4.5), { size: 3, a });
}
function sTrees(P) {
  const a = win(P, at('trees', 0), at('trees', .25), at('harvest', 0), at('harvest', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  treeShape(cw * .2, chh * .82, fs(7), a, false); treeShape(cw * .5, chh * .82, fs(8), a, false); treeShape(cw * .8, chh * .82, fs(7), a, false);
  apparatusPost(cw * .35, chh * .82, fs(12), a, 0);
  const t = ramp(P, at('trees', .2), at('trees', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]); ctx.beginPath();
  ctx.moveTo(cw * .35, chh * .82); ctx.lineTo(cw * .35, chh * .82 - (chh * .82 - chh * .22) * t); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('A ROW OF TREES, SOUTH TO NORTH', cw / 2, chh * .13, { size: 3, align: 'center', fill: PALE, a });
  chip('20 FT POST AT THE SOUTHERN END', fs(3), fs(4.5), { size: 3, a });
}
function sHarvest(P) {
  const a = ramp(P, at('harvest', 0), at('harvest', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  groundBand(chh * .82, a);
  sunDisc(cw * .82, chh * .18, fs(3.4), a, false);
  treeShape(cw * .3, chh * .82, fs(8.5), a, true); treeShape(cw * .62, chh * .82, fs(7.5), a, true);
  const grow = ramp(P, at('harvest', .2), at('harvest', .8));
  dot(cw * .3, chh * .82 - fs(9), fs(1 + grow), AMBER, a); dot(cw * .62, chh * .82 - fs(8), fs(.8 + grow), AMBER, a);
  text('LARGER · SWEETER · TWO WEEKS EARLY', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: AMBER, a });
  text('KEEPS BETTER FOR EXPORT', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('THE PROMISED HARVEST', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sTimber(P); sPegs(P); sFurrow(P); sTie(P); sVines(P); sCentre(P);
  sEachrow(P); sTrellis(P); sEastwest(P); sEffect(P); sTrees(P); sHarvest(P);
  paperTop(.6);
});
