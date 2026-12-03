/* story.js — Defying Gravity, Chapter 76 "Ftm": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2', TEAL = '#2ec4a6';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function car(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.9, y - s * .45, s * 3.8, s * .5);
  ctx.fillRect(x - s * .9, y - s * .85, s * 1.5, s * .45);
  ctx.beginPath(); ctx.arc(x - s * 1.3, y + s * .12, s * .4, 0, 7); ctx.arc(x + s * 1.3, y + s * .12, s * .4, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function ship(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2.4, y); ctx.lineTo(x + s * 2.4, y); ctx.lineTo(x + s * 1.8, y + s * .7); ctx.lineTo(x - s * 1.8, y + s * .7); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .3, y - s * 1.1, s * .6, s * 1.1); ctx.globalAlpha = 1;
}
function sub(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 2.6, s * .55, 0, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .4, y - s * 1.2, s * .8, s * .8); ctx.globalAlpha = 1;
}
function feather(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = TEAL; ctx.lineWidth = Math.max(2, s * .12); ctx.beginPath();
  ctx.moveTo(x, y + s); ctx.quadraticCurveTo(x + s * .2, y, x, y - s); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y - s * .55, s * .32, TEAL, a); dot(x, y - s * .55, s * .16, AMBER, a);
}
function clockFace(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
}

function sLeaving(P) {
  const a = win(P, at('leaving', 0), at('leaving', .25), at('legend', 0), at('legend', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const drive = ramp(P, at('leaving', .2), at('leaving', .85));
  car(cw * (.2 + .55 * drive), chh * .62, fs(4.5), '#3a6ea5', a);
  dot(cw * (.2 + .55 * drive) + fs(2), chh * .62 - fs(2.2), fs(.8), GREY, a);
  text('“WE ARE LEAVING NOW. GRAB HOBBIT.”', cw / 2, chh * .3, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('ONE BEACH-BAG — WEST OUT OF THE CITY', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREY, a });
  chip('PHILADELPHIA, FOR GOOD', fs(3), fs(4.5), { size: 3, a });
}
function sLegend(P) {
  const a = win(P, at('legend', 0), at('legend', .25), at('eldridge', 0), at('eldridge', .25)); if (a <= 0) return;
  bg('#141c2e', DEEP);
  text('THE PHILADELPHIA', cw / 2, chh * .36, { size: 3.6, align: 'center', fill: GREY, a });
  text('EXPERIMENT', cw / 2, chh * .47, { size: 3.6, align: 'center', fill: GREY, a });
  const cross = ramp(P, at('legend', .35), at('legend', .8));
  ctx.globalAlpha = a * cross; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .22, chh * .55); ctx.lineTo(cw * .78, chh * .3); ctx.stroke(); ctx.globalAlpha = 1;
  text('“IT NEVER HAPPENED” — THE AUTHOR', cw / 2, chh * .72, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('A LEGEND, NOT A FACT', fs(3), fs(4.5), { size: 3, a });
}
function sEldridge(P) {
  const a = win(P, at('eldridge', 0), at('eldridge', .25), at('moore', 0), at('moore', .25)); if (a <= 0) return;
  bg('#101a26', DEEP);
  const vanish = ramp(P, at('eldridge', .3), at('eldridge', .85));
  ship(cw * .5, chh * .5, fs(5), GREY, a * (1 - .75 * vanish));
  ctx.globalAlpha = a * .7; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * .48, fs(7) * (1 + vanish * .4), fs(3), 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  text('DE-173 · FALL 1943 (ALLEGED)', cw / 2, chh * .24, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('VANISHED — SO THE STORY GOES', cw / 2, chh * .78, { size: 2.9, align: 'center', fill: GLOW, a });
  chip('THE TALE AS TOLD', fs(3), fs(4.5), { size: 3, a });
}
function sMoore(P) {
  const a = win(P, at('moore', 0), at('moore', .25), at('timeline', 0), at('timeline', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  doc(cw * .3, chh * .22, cw * .4, chh * .5, a);
  text('PROJECT INVISIBILITY', cw * .5, chh * .34, { size: 2.6, align: 'center', fill: '#3a4a5a', a });
  text('ELEVEN PAGES — NO LINK', cw / 2, chh * .82, { size: 3.1, align: 'center', fill: AMBER, a });
  text('“QUESTIONABLE” — MOORE HIMSELF', cw / 2, chh * .91, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THE FORCE FIELDS OF TOWNSEND BROWN', fs(3), fs(4.5), { size: 3, a });
}
function sTimeline(P) {
  const a = win(P, at('timeline', 0), at('timeline', .25), at('cook', 0), at('cook', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .12, chh * .55); ctx.lineTo(cw * .88, chh * .55); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .3, chh * .55, fs(1.2), AMBER, a); dot(cw * .7, chh * .55, fs(1.2), RED, a);
  text('RESIGNED', cw * .3, chh * .38, { size: 2.9, align: 'center', fill: AMBER, a });
  text('FALL 1942', cw * .3, chh * .66, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('ALLEGED TEST', cw * .7, chh * .38, { size: 2.9, align: 'center', fill: RED, a });
  text('FALL 1943', cw * .7, chh * .66, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('A FULL YEAR TOO LATE', cw / 2, chh * .84, { size: 3.2, align: 'center', fill: RED, a });
  chip('THE CHRONOLOGY FAILS', fs(3), fs(4.5), { size: 3, a });
}
function sCook(P) {
  const a = win(P, at('cook', 0), at('cook', .25), at('keywords', 0), at('keywords', .25)); if (a <= 0) return;
  bg('#141420', DEEP);
  doc(cw * .32, chh * .2, cw * .36, chh * .46, a);
  text('ZERO POINT', cw * .5, chh * .34, { size: 2.8, align: 'center', fill: '#3a4a5a', a });
  text('“DROP HIM LIKE A STONE”', cw / 2, chh * .78, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('CREDIBILITY: MOST OPEN TO QUESTION', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THE HUNT FOR ZERO POINT', fs(3), fs(4.5), { size: 3, a });
}
function sKeywords(P) {
  const a = win(P, at('keywords', 0), at('keywords', .25), at('marckus', 0), at('marckus', .25)); if (a <= 0) return;
  bg('#101a20', DEEP);
  const words = ['BROWN', 'ELECTROSTATICS', 'STEALTH', 'ANTIGRAVITY', 'PARALLEL DIMENSION'];
  for (let i = 0; i < words.length; i++) {
    const t = ramp(P, at('keywords', .15 + i * .13), at('keywords', .3 + i * .13)); if (t <= 0) continue;
    text(words[i], cw / 2, chh * (.28 + i * .11), { size: 3, align: 'center', fill: i === 4 ? RED : GLOW, a: a * t });
  }
  text('NOTHING JUMPED OUT', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: GREY, a });
  chip('FIVE KEYWORDS', fs(3), fs(4.5), { size: 3, a });
}
function sMarckus(P) {
  const a = win(P, at('marckus', 0), at('marckus', .25), at('bell', 0), at('bell', .25)); if (a <= 0) return;
  bg('#181422', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c2438'; ctx.fillRect(cw * .36, chh * .38, cw * .28, chh * .22); ctx.globalAlpha = 1;
  const glow = ramp(P, at('marckus', .3), at('marckus', .85));
  dot(cw * .5, chh * .49, fs(1.5 + 2 * glow), AMBER, a * (.5 + .5 * glow));
  text('A SHOEBOX TO BLOW THE WORLD APART', cw / 2, chh * .24, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('REACTOR — OR BOMB', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('“DAN MARCKUS” ON ZERO-POINT ENERGY', fs(3), fs(4.5), { size: 3, a });
}
function sBell(P) {
  const a = win(P, at('bell', 0), at('bell', .25), at('timemachine', 0), at('timemachine', .25)); if (a <= 0) return;
  bg('#121a20', DEEP);
  const spin = ramp(P, at('bell', .2), at('bell', .9));
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.beginPath();
  ctx.moveTo(cw * .38, chh * .66); ctx.quadraticCurveTo(cw * .5, chh * .26, cw * .62, chh * .66); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  dot(cw * .5, chh * .52, fs(1.4), '#9fd8f0', a * (.4 + .6 * spin));
  ring(cw * .5, chh * .52, fs(3 + 2 * spin), '#9fd8f0', 2, a * .6);
  text('DIE GLOCKE · “CHRONOS”', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('PALE BLUE LIGHT (LEGEND)', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: GREY, a });
  chip('A MINE IN CZECHOSLOVAKIA', fs(3), fs(4.5), { size: 3, a });
}
function sTimemachine(P) {
  const a = win(P, at('timemachine', 0), at('timemachine', .25), at('cutlass', 0), at('cutlass', .25)); if (a <= 0) return;
  bg('#161222', DEEP);
  clockFace(cw * .5, chh * .44, fs(6), ramp(P, at('timemachine', .15), at('timemachine', .9)) * 3, GLOW, a);
  text('“A FUCKING TIME MACHINE”', cw / 2, chh * .72, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('BROWN: “IN YOUR LIFETIME”', cw / 2, chh * .82, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('TORSION BENDS SPACE — AND TIME', fs(3), fs(4.5), { size: 3, a });
}
function sCutlass(P) {
  const a = win(P, at('cutlass', 0), at('cutlass', .25), at('boston', 0), at('boston', .25)); if (a <= 0) return;
  bg('#0d1c26', DEEP);
  sub(cw * .5, chh * .52, fs(5.5), '#2c4a5a', a);
  const fire = ramp(P, at('cutlass', .35), at('cutlass', .7));
  dot(cw * .62, chh * .4, fs(1 + fire), GREEN, a * fire);
  text('USS CUTLASS · SS-478', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('PHILADELPHIA NAVY YARD, SUMMER 1966', cw / 2, chh * .78, { size: 2.8, align: 'center', fill: GLOW, a });
  text('A GREEN FIREBALL, 1945', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('DRY DOCK', fs(3), fs(4.5), { size: 3, a });
}
function sBoston(P) {
  const a = win(P, at('boston', 0), at('boston', .25), at('door', 0), at('door', .25)); if (a <= 0) return;
  bg('#101c22', DEEP);
  feather(cw * .3, chh * .46, fs(4), a);
  doc(cw * .48, chh * .28, cw * .34, chh * .4, a);
  text('“LOOK HARD AT THE OLD CUTLASS”', cw / 2, chh * .8, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('TWO LEVELS — ONE FOR US (CLAIMED)', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: GREY, a });
  chip('“BOSTON” SENDS A FEATHER', fs(3), fs(4.5), { size: 3, a });
}
function sDoor(P) {
  const a = ramp(P, at('door', 0), at('door', .3)); if (a <= 0) return;
  bg('#141c2a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .4, chh * .24, cw * .2, chh * .5); ctx.globalAlpha = 1;
  const open = ramp(P, at('door', .25), at('door', .8));
  ctx.globalAlpha = a * open; ctx.fillStyle = GLOW; ctx.fillRect(cw * .43, chh * .28, cw * .14 * open, chh * .42); ctx.globalAlpha = 1;
  dot(cw * .57, chh * .5, fs(.5), AMBER, a);
  text('FORWARD — AND BACK', cw / 2, chh * .84, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('STORIES AROUND A CAMPFIRE', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TEAL, a });
  chip('“IT’S A FUCKING TIME MACHINE”', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sLeaving(P); sLegend(P); sEldridge(P); sMoore(P); sTimeline(P); sCook(P); sKeywords(P);
  sMarckus(P); sBell(P); sTimemachine(P); sCutlass(P); sBoston(P); sDoor(P);
  paperTop(.6);
});
