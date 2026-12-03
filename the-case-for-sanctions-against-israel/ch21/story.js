/* story.js — The Case for Sanctions Against Israel, ch21 "Why a Boycott?" by John Berger: one scene per step, drawn from P alone. */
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
function csBook(x, y, w, h, col, a) {
  csBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  csLine(x + w * .5, y, x + w * .5, y + h, STONE, a, 2);
}

function sExclusion(P) {
  const a = win(P, at('exclusion', 0), at('exclusion', .25), at('defiance', 0), at('defiance', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  csBox(cw * .48, chh * .26, cw * .04, chh * .52, STONE, a);
  csFigure(cw * .3, chh * .8, fs(2.4), TERRA, a);
  csFigure(cw * .7, chh * .8, fs(2.4), OLIVE, a);
  const pulse = ramp(P, at('exclusion', .2), at('exclusion', .9));
  ring(cw * .3, chh * .62, fs(3 + 2 * pulse), RED, 2, a * .6);
  ring(cw * .7, chh * .62, fs(3 + 2 * pulse), RED, 2, a * .6);
  text('TWO FORMS OF EXCLUSION', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('OVER SIXTY YEARS · THREE GENERATIONS', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('WHY A BOYCOTT?', fs(3), fs(4.5), { size: 3, a });
}
function sDefiance(P) {
  const a = win(P, at('defiance', 0), at('defiance', .25), at('sevenmillion', 0), at('sevenmillion', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('defiance', .2 + i * .1), at('defiance', .35 + i * .1)); if (t <= 0) continue;
    csBox(cw * .3, chh * (.62 - i * .07), cw * .4, chh * .06, '#ffffff', a * t);
    csLine(cw * .32, chh * (.65 - i * .07), cw * .68, chh * (.65 - i * .07), STONE, a * t, 2);
  }
  csFigure(cw * .82, chh * .8, fs(2.4), DEEP, a);
  csLine(cw * .78, chh * .62, cw * .72, chh * .5, DEEP, a, 3);
  text('COUNTLESS RESOLUTIONS DEFIED', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('EXCLUDED ITSELF FROM OBLIGATION', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('UN · INTERNATIONAL COURTS', fs(3), fs(4.5), { size: 3, a });
}
function sSevenmillion(P) {
  const a = win(P, at('sevenmillion', 0), at('sevenmillion', .25), at('tactic', 0), at('tactic', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  csHill(cw * .5, chh * .86, cw * .85, chh * .16, OLIVE, a * .45);
  csTree(cw * .2, chh * .82, fs(4), OLIVE, a); csTree(cw * .82, chh * .82, fs(4), OLIVE, a);
  for (let i = 0; i < 7; i++) {
    const t = ramp(P, at('sevenmillion', .15 + i * .09), at('sevenmillion', .3 + i * .09)); if (t <= 0) continue;
    csFigure(cw * (.2 + i * .1), chh * .86, fs(1.7), TERRA, a * t);
  }
  text('SEVEN MILLION PALESTINIANS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('EXCLUDED FROM LAND — AND FUTURE', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('ACKNOWLEDGED TO BE THEIRS', fs(3), fs(4.5), { size: 3, a });
}
function sTactic(P) {
  const a = win(P, at('tactic', 0), at('tactic', .25), at('policy', 0), at('policy', .25)); if (a <= 0) return;
  csBg('#cfe0ea', SAND);
  csBox(cw * .38, chh * .28, cw * .24, chh * .3, STONE, a);
  const press = ramp(P, at('tactic', .2), at('tactic', .85));
  for (let i = 0; i < 5; i++) csFigure(cw * (.2 + i * .15), chh * (.88 - .08 * press), fs(1.9), OLIVE, a);
  csLine(cw * .5, chh * .72, cw * .5, chh * (.72 - .12 * press), TERRA, a, 4);
  text('BOYCOTT IS NOT A PRINCIPLE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('PEOPLE PRESSING POWER', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('MANDELA: A TACTIC', fs(3), fs(4.5), { size: 3, a });
}
function sPolicy(P) {
  const a = win(P, at('policy', 0), at('policy', .25), at('cultural', 0), at('cultural', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csBox(cw * .2, chh * .3, cw * .24, chh * .34, STONE, a * .5);
  csBox(cw * .56, chh * .3, cw * .24, chh * .34, TERRA, a * .55);
  const aim = ramp(P, at('policy', .3), at('policy', .85));
  ring(cw * .68, chh * .47, fs(2 + 2 * aim), RED, 2.5, a * aim);
  text('NOT A PEOPLE', cw * .32, chh * .76, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('A POLICY', cw * .68, chh * .76, { size: 2.7, align: 'center', fill: TERRA, a });
  text('THE AIM IS CHANGE', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('TARGET: POLICY + INSTITUTIONS', fs(3), fs(4.5), { size: 3, a });
}
function sCultural(P) {
  const a = win(P, at('cultural', 0), at('cultural', .25), at('personal', 0), at('personal', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csBox(cw * .16, chh * .34, cw * .22, chh * .28, OLIVE, a * .7);
  text('GOODS', cw * .27, chh * .72, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  const stage = ramp(P, at('cultural', .2), at('cultural', .85));
  csBox(cw * .58, chh * .34, cw * .28, chh * .28, DEEP, a);
  dot(cw * .72, chh * .48, fs(1 + 2 * stage), '#e8b34b', a * stage);
  text('CULTURE', cw * .72, chh * .72, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('SPEED IS OF THE ESSENCE', cw / 2, chh * .18, { size: 3, align: 'center', fill: TERRA, a });
  text('WORSENING EVERY MONTH', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  chip('SIMPLER IS NOT FASTER', fs(3), fs(4.5), { size: 3, a });
}
function sPersonal(P) {
  const a = win(P, at('personal', 0), at('personal', .25), at('publisher', 0), at('publisher', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const roles = ['ACADEMIC', 'ACTOR', 'MUSICIAN', 'POET'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('personal', .2 + i * .12), at('personal', .38 + i * .12)); if (t <= 0) continue;
    const x = cw * (.16 + i * .23);
    csFigure(x, chh * .72, fs(2.2), i % 2 ? OLIVE : TERRA, a * t);
    text(roles[i], x, chh * .84, { size: 2.3, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('DECLINE — AND EXPLAIN WHY', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('PERSONAL CHOICE, NOT A SYSTEM', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('EACH CASE WEIGHED', fs(3), fs(4.5), { size: 3, a });
}
function sPublisher(P) {
  const a = win(P, at('publisher', 0), at('publisher', .25), at('together', 0), at('together', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csBook(cw * .12, chh * .32, cw * .3, chh * .38, '#8a6f4d', a);
  csLine(cw * .14, chh * .36, cw * .4, chh * .66, RED, a, 4);
  csLine(cw * .4, chh * .36, cw * .14, chh * .66, RED, a, 4);
  csBook(cw * .58, chh * .38, cw * .26, chh * .32, OLIVE, a);
  csLine(cw * .44, chh * .52, cw * .56, chh * .52, TERRA, a, 3);
  text('MAINSTREAM: DECLINED', cw * .27, chh * .82, { size: 2.5, align: 'center', fill: RED, a });
  text('BRIDGE-BUILDERS: WELCOME', cw * .71, chh * .82, { size: 2.5, align: 'center', fill: TERRA, a });
  text('ROYALTIES WAIVED', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: OLIVE, a });
  chip('HIS OWN EXAMPLE', fs(3), fs(4.5), { size: 3, a });
}
function sTogether(P) {
  const a = ramp(P, at('together', 0), at('together', .3)); if (a <= 0) return;
  const rise = ramp(P, at('together', .2), at('together', .9));
  csBg('#232a22', DEEP);
  dot(cw * .5, chh * (.7 - .36 * rise), fs(4.2), '#e8b34b', a);
  for (let i = 0; i < 8; i++) csFigure(cw * (.14 + i * .105), chh * .88, fs(1.8), PALE, a);
  text('SPEAK OUT, TOGETHER', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('BREAK THE SILENCE OF CONNIVANCE', cw / 2, chh * .96, { size: 2.6, align: 'center', fill: '#e8b34b', a });
}

scrollStory(P => {
  sExclusion(P); sDefiance(P); sSevenmillion(P); sTactic(P); sPolicy(P);
  sCultural(P); sPersonal(P); sPublisher(P); sTogether(P);
  paperTop(.6);
});
