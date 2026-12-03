/* story.js — Palestine Speaks, Nader Al-Masri: one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141a22', OLIVE = '#6b7c4a', TERRA = '#b5502e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function psBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function psBox(x, y, w, h, fill, a) { ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1; }
function psRunner(x, y, s, col, a, lean) {
  const l = lean || 0;
  dot(x + l, y - s * 1.9, s * .42, col, a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .32); ctx.lineCap = 'round'; ctx.beginPath();
  ctx.moveTo(x + l, y - s * 1.5); ctx.lineTo(x, y - s * .6);
  ctx.moveTo(x, y - s * .6); ctx.lineTo(x - s * .9, y + s * .1); ctx.lineTo(x - s * 1.2, y + s * .9);
  ctx.moveTo(x, y - s * .6); ctx.lineTo(x + s * .8, y - s * .2); ctx.lineTo(x + s * .5, y + s * .7);
  ctx.moveTo(x + l * .7, y - s * 1.3); ctx.lineTo(x + s * .9, y - s * .9);
  ctx.moveTo(x + l * .7, y - s * 1.3); ctx.lineTo(x - s * .8, y - s * 1.6);
  ctx.stroke(); ctx.globalAlpha = 1;
}
function psFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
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
function psTrack(cx, cy, rx, ry, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = TERRA; ctx.lineWidth = fs(1.2); ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, 7); ctx.stroke();
  ctx.strokeStyle = PALE; ctx.lineWidth = 1.5; ctx.beginPath();
  ctx.ellipse(cx, cy, rx * .82, ry * .78, 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
}
function psMedal(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x - s * .5, y - s * 1.6); ctx.lineTo(x, y); ctx.lineTo(x + s * .5, y - s * 1.6); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y + s * .3, s * .7, '#e8b34b', a); ring(x, y + s * .3, s * .7, '#b8860b', 1.5, a);
}
function psHouse(x, y, w, h, col, a) {
  psBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - fs(.6), y); ctx.lineTo(x + w / 2, y - h * .45); ctx.lineTo(x + w + fs(.6), y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psBox(x + w * .38, y + h * .45, w * .24, h * .55, DEEP, a * .85);
}

function sFaster(P) {
  const a = win(P, at('faster', 0), at('faster', .25), at('teacher', 0), at('teacher', .25)); if (a <= 0) return;
  psBg('#4a4636', '#22241c');
  const run = ramp(P, at('faster', .15), at('faster', .9));
  psRunner(lerp(cw * .18, cw * .62, run), chh * .72, fs(3), TERRA, a, fs(1));
  psFigure(cw * .24, chh * .78, fs(2.2), STONE, a * .8); psFigure(cw * .36, chh * .78, fs(2.2), STONE, a * .7);
  dot(cw * .8, chh * .8, fs(1.5), PALE, a); ring(cw * .8, chh * .8, fs(1.5), STONE, 1.5, a);
  text('BEIT HANOUN', cw * .5, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('ALWAYS FASTER THAN THE OTHER BOYS', cw * .5, chh * .9, { size: 2.5, align: 'center', fill: SAND, a });
  chip('HE JUST ENJOYED RUNNING', fs(3), fs(4.5), { size: 3, a });
}
function sTeacher(P) {
  const a = win(P, at('teacher', 0), at('teacher', .25), at('secret', 0), at('secret', .25)); if (a <= 0) return;
  psBg('#3a4030', '#1c2018');
  psBox(cw * .1, chh * .78, cw * .8, fs(.5), PALE, a);
  const run = ramp(P, at('teacher', .2), at('teacher', .85));
  psRunner(lerp(cw * .16, cw * .72, run), chh * .7, fs(2.8), TERRA, a, fs(1));
  psFigure(cw * .84, chh * .8, fs(2.8), OLIVE, a);
  text('AGE FOURTEEN · FIRST RACE', cw * .5, chh * .22, { size: 2.9, align: 'center', fill: PALE, a });
  text('TEACHER SAOUD HAMED', cw * .5, chh * .9, { size: 2.6, align: 'center', fill: SAND, a });
  chip('A SPECIAL TALENT', fs(3), fs(4.5), { size: 3, a });
}
function sSecret(P) {
  const a = win(P, at('secret', 0), at('secret', .25), at('market', 0), at('market', .25)); if (a <= 0) return;
  psBg('#141a22', '#0b0f16');
  dot(cw * .84, chh * .22, fs(2.4), PALE, a * .9);
  const run = ramp(P, at('secret', .2), at('secret', .9));
  psRunner(lerp(cw * .2, cw * .6, run), chh * .74, fs(2.8), SKYBLUE, a, fs(.8));
  psHouse(cw * .68, chh * .5, cw * .2, chh * .3, '#2a3442', a);
  text('TRAINING IN SECRET', cw * .5, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('AN UNCLE PERSUADED HIS FATHER', cw * .5, chh * .9, { size: 2.5, align: 'center', fill: SAND, a });
  chip('RUNNING IS WHAT I WANT TO DO', fs(3), fs(4.5), { size: 3, a });
}
function sMarket(P) {
  const a = win(P, at('market', 0), at('market', .25), at('team', 0), at('team', .25)); if (a <= 0) return;
  psBg('#2a2418', '#14120c');
  psBox(cw * .12, chh * .52, cw * .5, chh * .06, STONE, a);
  const cols = [TERRA, OLIVE, '#e8b34b', RED, OLIVE];
  for (let i = 0; i < 5; i++) psBox(cw * (.16 + i * .09), chh * .44, cw * .07, chh * .08, cols[i], a);
  psFigure(cw * .3, chh * .82, fs(2.6), TERRA, a); psFigure(cw * .46, chh * .82, fs(2.6), OLIVE, a);
  const sun = ramp(P, at('market', .3), at('market', .9));
  dot(cw * .8, lerp(chh * .5, chh * .26, sun), fs(3), '#e8b34b', a * sun);
  text('UP AT 2 A.M.', cw * .5, chh * .2, { size: 3.1, align: 'center', fill: PALE, a });
  text('MARKET FIRST · TRAINING AFTERNOON', cw * .5, chh * .92, { size: 2.5, align: 'center', fill: SAND, a });
  chip('THE FAMILY PRODUCE MARKET', fs(3), fs(4.5), { size: 3, a });
}
function sTeam(P) {
  const a = win(P, at('team', 0), at('team', .25), at('world', 0), at('world', .25)); if (a <= 0) return;
  psBg('#243448', '#101a26');
  const fly = ramp(P, at('team', .2), at('team', .9));
  const px = lerp(cw * .16, cw * .78, fly), py = lerp(chh * .62, chh * .3, fly);
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.beginPath();
  ctx.moveTo(px, py); ctx.lineTo(px - fs(5), py + fs(1.4)); ctx.lineTo(px - fs(4), py + fs(2.2)); ctx.lineTo(px + fs(1), py + fs(1)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psArrow(cw * .14, chh * .7, cw * .8, chh * .34, SKYBLUE, a * fly, 2);
  text('GAZA · RAFAH · CAIRO · IRELAND', cw * .5, chh * .18, { size: 2.7, align: 'center', fill: PALE, a });
  text('NATIONAL TEAM · 1999 · AGE 19', cw * .5, chh * .9, { size: 2.6, align: 'center', fill: SAND, a });
  chip('YOUR SON MADE THE TEAM', fs(3), fs(4.5), { size: 3, a });
}
function sWorld(P) {
  const a = win(P, at('world', 0), at('world', .25), at('westbank', 0), at('westbank', .25)); if (a <= 0) return;
  psBg('#2e3a2a', '#141a12');
  psTrack(cw * .5, chh * .56, cw * .34, chh * .2, a);
  const t = ramp(P, at('world', .2), at('world', .9));
  const ang = -Math.PI / 2 + t * Math.PI * 1.7;
  psRunner(cw * .5 + Math.cos(ang) * cw * .34, chh * .56 + Math.sin(ang) * chh * .2, fs(2.4), TERRA, a, fs(.8));
  text('DOHA 2006 · 8TH · 5,000M', cw * .5, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('BEIJING 2008 · 40 RACES · 25 COUNTRIES', cw * .5, chh * .9, { size: 2.4, align: 'center', fill: SAND, a });
  chip('REPRESENTING PALESTINE', fs(3), fs(4.5), { size: 3, a });
}
function sWestbank(P) {
  const a = win(P, at('westbank', 0), at('westbank', .25), at('alone', 0), at('alone', .25)); if (a <= 0) return;
  psBg('#141a22', '#0b0f16');
  psBox(cw * .44, chh * .26, cw * .12, chh * .56, '#2a3442', a);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .44, chh * .26); ctx.lineTo(cw * .56, chh * .82); ctx.moveTo(cw * .56, chh * .26); ctx.lineTo(cw * .44, chh * .82); ctx.stroke(); ctx.globalAlpha = 1;
  psRunner(cw * .24, chh * .72, fs(2.6), TERRA, a, fs(.8));
  text('BETHLEHEM MARATHON', cw * .78, chh * .44, { size: 2.4, align: 'center', fill: STONE, a });
  text('PERMIT DENIED', cw * .78, chh * .54, { size: 2.6, align: 'center', fill: RED, a });
  text('WEST BANK: ONCE IN 13 YEARS', cw * .5, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('NEVER SEEN BETHLEHEM OR JERUSALEM', cw * .5, chh * .92, { size: 2.4, align: 'center', fill: SAND, a });
  chip('FOUR APPLICATIONS, NO REASONS', fs(3), fs(4.5), { size: 3, a });
}
function sAlone(P) {
  const a = win(P, at('alone', 0), at('alone', .25), at('spikes', 0), at('spikes', .25)); if (a <= 0) return;
  psBg('#6b5a3a', '#3a2e1c');
  psTrack(cw * .5, chh * .56, cw * .36, chh * .22, a);
  const t = ramp(P, at('alone', .15), at('alone', .95));
  const ang = -Math.PI / 2 + t * Math.PI * 2;
  psRunner(cw * .5 + Math.cos(ang) * cw * .36, chh * .56 + Math.sin(ang) * chh * .22, fs(2.5), PALE, a, fs(.8));
  dot(cw * .86, chh * .2, fs(2.6), '#e8b34b', a);
  text('400-METRE SAND TRACK', cw * .5, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('6 A.M. · 6 P.M. · ALONE', cw * .5, chh * .9, { size: 2.6, align: 'center', fill: SAND, a });
  chip('BEACH · SIDEWALK · HEAT · RAMADAN', fs(3), fs(4.5), { size: 3, a });
}
function sSpikes(P) {
  const a = win(P, at('spikes', 0), at('spikes', .25), at('family', 0), at('family', .25)); if (a <= 0) return;
  psBg('#2e2a22', '#161410');
  const t = ramp(P, at('spikes', .2), at('spikes', .9));
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(cw * .28, chh * .62); ctx.lineTo(cw * .52, chh * .56); ctx.lineTo(cw * .72, chh * .62); ctx.lineTo(cw * .72, chh * .68); ctx.lineTo(cw * .28, chh * .68); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) { ctx.globalAlpha = a * t; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cw * (.34 + i * .08), chh * .68); ctx.lineTo(cw * (.34 + i * .08), chh * .74); ctx.stroke(); ctx.globalAlpha = 1; }
  text('14:00', cw * .36, chh * .34, { size: 3.4, align: 'center', fill: PALE, a });
  text('13:00', cw * .66, chh * .34, { size: 3.4, align: 'center', fill: RED, a });
  text('HIS TIME', cw * .36, chh * .42, { size: 2.2, align: 'center', fill: SAND, a });
  text('THE STANDARD', cw * .66, chh * .42, { size: 2.2, align: 'center', fill: SAND, a });
  chip('SPIKES CANNOT RUN ON SAND', fs(3), fs(4.5), { size: 3, a });
}
function sFamily(P) {
  const a = win(P, at('family', 0), at('family', .25), at('free', 0), at('free', .25)); if (a <= 0) return;
  psBg('#33261c', '#1a1410');
  psHouse(cw * .08, chh * .44, cw * .24, chh * .34, SAND, a);
  const t = ramp(P, at('family', .2), at('family', .9));
  for (let i = 0; i < 4; i++) psMedal(cw * (.48 + i * .12), chh * .44, fs(1.6), a * ramp(P, at('family', .2 + i * .1), at('family', .4 + i * .1)));
  psFigure(cw * .56, chh * .84, fs(2.4), TERRA, a); psFigure(cw * .68, chh * .84, fs(2.4), OLIVE, a);
  psFigure(cw * .8, chh * .86, fs(1.8), PALE, a * t);
  text('SAWSAN · FIVE CHILDREN', cw * .5, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('MEDALS AT HOME · $500 A MONTH', cw * .5, chh * .94, { size: 2.5, align: 'center', fill: SAND, a });
  chip('MARRIED 2007', fs(3), fs(4.5), { size: 3, a });
}
function sFree(P) {
  const a = ramp(P, at('free', 0), at('free', .3)); if (a <= 0) return;
  psBg('#7d9bb3', '#3a4a3a');
  psBox(0, chh * .78, cw, chh * .22, OLIVE, a);
  const run = ramp(P, at('free', .15), at('free', .95));
  psRunner(lerp(cw * .16, cw * .78, run), chh * .72, fs(3.2), PALE, a, fs(1.1));
  dot(cw * .84, chh * .2, fs(3), '#e8b34b', a);
  text('THE SECOND I START RUNNING', cw * .5, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('I FEEL FREE TO FLY', cw * .5, chh * .28, { size: 3.2, align: 'center', fill: PALE, a });
  chip('RUNNING MEANS FREEDOM', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sFaster(P); sTeacher(P); sSecret(P); sMarket(P); sTeam(P); sWorld(P);
  sWestbank(P); sAlone(P); sSpikes(P); sFamily(P); sFree(P);
  paperTop(.6);
});
