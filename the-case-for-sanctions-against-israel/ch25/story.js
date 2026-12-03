/* story.js — The Case for Sanctions Against Israel, ch25 "An Effective Way of Supporting the Struggle": one scene per step, drawn from P alone. */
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

function sFilmmaker(P) {
  const a = win(P, at('filmmaker', 0), at('filmmaker', .25), at('lawfilm', 0), at('lawfilm', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  // film camera
  const cx = cw * .5, cy = chh * .52;
  csBox(cx - cw * .1, cy - chh * .12, cw * .2, chh * .18, DEEP, a);
  csBox(cx + cw * .1, cy - chh * .08, cw * .07, chh * .1, DEEP, a);
  ring(cx - cw * .05, cy - chh * .2, fs(2.2), DEEP, 2.5, a); ring(cx + cw * .05, cy - chh * .2, fs(2.2), DEEP, 2.5, a);
  csLine(cx, cy + chh * .06, cx - cw * .08, cy + chh * .26, DEEP, a, 3);
  csLine(cx, cy + chh * .06, cx + cw * .08, cy + chh * .26, DEEP, a, 3);
  const t = ramp(P, at('filmmaker', .2), at('filmmaker', .8));
  csHouse(cw * .12, chh * .62, cw * .1, chh * .12 * t, PALE, a * t);
  csHouse(cw * .78, chh * .62, cw * .1, chh * .12 * t, PALE, a * t);
  text('THE INNER TOUR · JAMES\' JOURNEY', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('A FILMMAKER LOOKS AT THE OCCUPATION', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('RA\'ANAN ALEXANDROWICZ', fs(3), fs(4.5), { size: 3, a });
}
function sLawfilm(P) {
  const a = win(P, at('lawfilm', 0), at('lawfilm', .25), at('pyramid', 0), at('pyramid', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  // courtroom: bench and gavel
  csBox(cw * .2, chh * .52, cw * .6, chh * .16, '#8a6f4d', a);
  csBox(cw * .2, chh * .44, cw * .6, chh * .08, '#a5855c', a);
  const strike = ramp(P, at('lawfilm', .3), at('lawfilm', .6));
  csLine(cw * .5, chh * .34 - fs(2) * (1 - strike), cw * .62, chh * .42 - fs(2) * (1 - strike), '#5a4632', a, 5);
  csBox(cw * .58, chh * .38 - fs(2) * (1 - strike), fs(3.4), fs(1.8), '#5a4632', a);
  csBox(cw * .46, chh * .46, fs(4), fs(1), '#5a4632', a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('lawfilm', .2 + i * .12), at('lawfilm', .38 + i * .12)); if (t <= 0) continue;
    csFigure(cw * (.3 + i * .2), chh * .86, fs(2), OLIVE, a * t);
  }
  dot(cw * .82, chh * .24, fs(2.6), '#e8b34b', a);
  text('THE LAW IN THESE PARTS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('BEST DOCUMENTARY · JERUSALEM 2011', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('MILITARY LAW, ON CAMERA', fs(3), fs(4.5), { size: 3, a });
}
function sPyramid(P) {
  const a = win(P, at('pyramid', 0), at('pyramid', .25), at('contradiction', 0), at('contradiction', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const grow = ramp(P, at('pyramid', .2), at('pyramid', .85));
  const bx = cw * .5, by = chh * .8;
  ctx.globalAlpha = a; ctx.fillStyle = STONE; ctx.beginPath();
  ctx.moveTo(bx - cw * .3 * grow, by); ctx.lineTo(bx, by - chh * .44 * grow); ctx.lineTo(bx + cw * .3 * grow, by); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  csLine(bx - cw * .2, by - chh * .15, bx + cw * .2, by - chh * .15, PALE, a * grow, 2);
  csLine(bx - cw * .1, by - chh * .3, bx + cw * .1, by - chh * .3, PALE, a * grow, 2);
  csFigure(bx, by - chh * .44 * grow - fs(1), fs(2.2), TERRA, a * grow);
  csFigure(bx - cw * .22, by + fs(1), fs(1.8), OLIVE, a * grow);
  csFigure(bx + cw * .22, by + fs(1), fs(1.8), OLIVE, a * grow);
  text('THE PYRAMID OF PRIVILEGES', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('HE STANDS NEAR THE TOP', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE EASY SIDE', fs(3), fs(4.5), { size: 3, a });
}
function sContradiction(P) {
  const a = win(P, at('contradiction', 0), at('contradiction', .25), at('solidarity', 0), at('solidarity', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  // balance: funds vs conscience
  const cx = cw * .5, top = chh * .3;
  csLine(cx, top, cx, chh * .62, '#3a3a32', a, 3);
  const tilt = ramp(P, at('contradiction', .3), at('contradiction', .8));
  const dy = fs(2.4) * tilt;
  csLine(cx - cw * .26, top + dy, cx + cw * .26, top - dy, '#3a3a32', a, 3);
  csLine(cx - cw * .26, top + dy, cx - cw * .3, top + dy + fs(4), '#3a3a32', a, 2);
  csLine(cx - cw * .26, top + dy, cx - cw * .22, top + dy + fs(4), '#3a3a32', a, 2);
  csBox(cx - cw * .32, top + dy + fs(4), cw * .12, fs(1.4), TERRA, a);
  csLine(cx + cw * .26, top - dy, cx + cw * .22, top - dy + fs(4), '#3a3a32', a, 2);
  csLine(cx + cw * .26, top - dy, cx + cw * .3, top - dy + fs(4), '#3a3a32', a, 2);
  csBox(cx + cw * .2, top - dy + fs(4), cw * .12, fs(1.4), OLIVE, a);
  text('PUBLIC FUNDS', cx - cw * .26, chh * .66, { size: 2.4, align: 'center', fill: TERRA, a });
  text('CONSCIENCE', cx + cw * .26, chh * .66, { size: 2.4, align: 'center', fill: OLIVE, a });
  text('TAKING WHAT SOCIETY OFFERS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A DOUBLE STANDARD?', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE CONTRADICTION', fs(3), fs(4.5), { size: 3, a });
}
function sSolidarity(P) {
  const a = win(P, at('solidarity', 0), at('solidarity', .25), at('unwelcome', 0), at('unwelcome', .25)); if (a <= 0) return;
  csBg('#cfe0ea', SAND);
  csHill(cw * .25, chh * .66, cw * .6, chh * .2, STONE, a * .6);
  csHill(cw * .78, chh * .66, cw * .55, chh * .16, STONE, a * .45);
  csTree(cw * .14, chh * .84, fs(4), OLIVE, a); csTree(cw * .88, chh * .84, fs(4), OLIVE, a);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('solidarity', .2 + i * .1), at('solidarity', .38 + i * .1)); if (t <= 0) continue;
    csFigure(cw * (.3 + i * .1), chh * .86, fs(2.2), i % 2 ? OLIVE : TERRA, a * t);
  }
  text('TA\'AYUSH · SOUTH HEBRON HILLS · SILWAN', cw / 2, chh * .22, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('SHARE THE STRUGGLE AND THE RISK', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('SOLIDARITY', fs(3), fs(4.5), { size: 3, a });
}
function sUnwelcome(P) {
  const a = win(P, at('unwelcome', 0), at('unwelcome', .25), at('tactic', 0), at('tactic', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  const cx = cw * .5, cy = chh * .55;
  csFigure(cx, cy + chh * .24, fs(3), TERRA, a);
  // hat on, hat off
  const lift = ramp(P, at('unwelcome', .25), at('unwelcome', .7));
  csBox(cx - fs(3.4), cy - fs(4.4) - fs(3) * lift, fs(6.8), fs(1.2), '#3a3a32', a);
  csBox(cx - fs(2.2), cy - fs(6.6) - fs(3) * lift, fs(4.4), fs(2.4), '#3a3a32', a);
  csLine(cx - cw * .3, cy - fs(2), cx - fs(4), cy - fs(4), OLIVE, a, 4);
  csLine(cx + cw * .3, cy - fs(2), cx + fs(4), cy - fs(4) - fs(3) * lift, OLIVE, a, 4);
  text('"ONE HAND SLAPS YOU…"', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('"…THE OTHER PUTS YOUR HAT BACK ON"', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('NOT ALWAYS WELCOME', fs(3), fs(4.5), { size: 3, a });
}
function sTactic(P) {
  const a = win(P, at('tactic', 0), at('tactic', .25), at('boylaw', 0), at('boylaw', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  // a button, clicked
  const cx = cw * .5, cy = chh * .52;
  ring(cx, cy, fs(6), TERRA, 3, a);
  dot(cx, cy, fs(4.6), TERRA, a * .25);
  const press = ramp(P, at('tactic', .3), at('tactic', .6));
  csLine(cx + cw * .16, cy - chh * .24, cx + fs(1), cy - fs(2) + fs(1.4) * press, '#3a3a32', a, 4);
  text('ENDORSE', cx, cy + fs(1), { size: 3, align: 'center', fill: TERRA, a });
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('tactic', .5 + i * .08), at('tactic', .65 + i * .08)); if (t <= 0) continue;
    const ang = i * Math.PI / 2 + .4;
    csLine(cx + Math.cos(ang) * fs(7), cy + Math.sin(ang) * fs(7), cx + Math.cos(ang) * fs(9), cy + Math.sin(ang) * fs(9), '#e8b34b', a * t, 3);
  }
  text('AT THE CLICK OF A BUTTON', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A TACTIC, NOT A PURITY TEST', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A WEAPON OF RESISTANCE', fs(3), fs(4.5), { size: 3, a });
}
function sBoylaw(P) {
  const a = win(P, at('boylaw', 0), at('boylaw', .25), at('democracy', 0), at('democracy', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  // statute page with a red stamp
  const px = cw * .32, py = chh * .26, pw = cw * .36, ph = chh * .5;
  csBox(px, py, pw, ph, PALE, a);
  for (let i = 0; i < 6; i++) csBox(px + fs(2), py + fs(3) + i * fs(3.2), pw - fs(4) - (i % 3) * fs(3), fs(1.1), STONE, a * .7);
  const stamp = ramp(P, at('boylaw', .35), at('boylaw', .6));
  ctx.globalAlpha = a * stamp; ctx.strokeStyle = RED; ctx.lineWidth = 3;
  ctx.strokeRect(px + pw * .2, py + ph * .55, pw * .6, fs(4)); ctx.globalAlpha = 1;
  text('ILLEGAL', px + pw * .5, py + ph * .55 + fs(3), { size: 2.6, align: 'center', fill: RED, a: a * stamp });
  text('THE ANTI-BOYCOTT LAW · 2011', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('"A LAW WE MUST BREAK"', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE BALANCE SHIFTS', fs(3), fs(4.5), { size: 3, a });
}
function sDemocracy(P) {
  const a = win(P, at('democracy', 0), at('democracy', .25), at('settlements', 0), at('settlements', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  // two doors, one open
  const t = ramp(P, at('democracy', .25), at('democracy', .75));
  csBox(cw * .18, chh * .34, cw * .2, chh * .42, TERRA, a);
  csBox(cw * .62, chh * .34, cw * .2, chh * .42, STONE, a * (1 - .5 * t));
  dot(cw * .34, chh * .56, fs(.9), PALE, a);
  csLine(cw * .66, chh * .38, cw * .78, chh * .72, RED, a * t, 4);
  csLine(cw * .78, chh * .38, cw * .66, chh * .72, RED, a * t, 4);
  text('OPEN', cw * .28, chh * .86, { size: 2.6, align: 'center', fill: TERRA, a });
  text('CLOSED', cw * .72, chh * .86, { size: 2.6, align: 'center', fill: RED, a });
  text('"JEWISH AND DEMOCRATIC"?', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('A DEMOCRACY FOR JEWS', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('NAKBA LAW · ACCEPTANCE COMMITTEES', fs(3), fs(4.5), { size: 3, a });
}
function sSettlements(P) {
  const a = win(P, at('settlements', 0), at('settlements', .25), at('effective', 0), at('effective', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csHill(cw * .3, chh * .7, cw * .7, chh * .22, STONE, a * .55);
  csHill(cw * .8, chh * .7, cw * .5, chh * .16, STONE, a * .4);
  for (let i = 0; i < 3; i++) csHouse(cw * (.56 + i * .14), chh * .56, cw * .1, chh * .12, PALE, a);
  // a dashed line he will not cross
  const t = ramp(P, at('settlements', .2), at('settlements', .8));
  for (let i = 0; i < 8; i++) {
    if (i / 8 > t) continue;
    csLine(cw * .5, chh * (.34 + i * .055), cw * .5, chh * (.34 + i * .055) + fs(1.6), RED, a, 3);
  }
  csFigure(cw * .34, chh * .86, fs(2.4), TERRA, a);
  text('NO HIKING · NO PRODUCTS · NO SCREENINGS', cw / 2, chh * .2, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('HIS OWN SETTLEMENT BOYCOTT', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A LINE HE WILL NOT CROSS', fs(3), fs(4.5), { size: 3, a });
}
function sEffective(P) {
  const a = win(P, at('effective', 0), at('effective', .25), at('mirror', 0), at('mirror', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  // an empty stage, one spotlight
  const cx = cw * .5;
  csBox(cw * .14, chh * .72, cw * .72, chh * .06, '#4a5058', a);
  ctx.globalAlpha = a * .35; ctx.fillStyle = '#e8b34b'; ctx.beginPath();
  ctx.moveTo(cx - fs(1.5), chh * .16); ctx.lineTo(cx + fs(1.5), chh * .16); ctx.lineTo(cx + cw * .16, chh * .72); ctx.lineTo(cx - cw * .16, chh * .72); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = '#e8b34b'; ctx.beginPath();
  ctx.ellipse(cx, chh * .72, cw * .16, chh * .03, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  const gone = ramp(P, at('effective', .3), at('effective', .7));
  csFigure(cx, chh * .7, fs(2.4), PALE, a * (1 - gone));
  text('THE EMPTY STAGE', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('IT WORKS BECAUSE IT HURTS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('ACADEMIC & CULTURAL BOYCOTT', fs(3), fs(4.5), { size: 3, a });
}
function sMirror(P) {
  const a = ramp(P, at('mirror', 0), at('mirror', .3)); if (a <= 0) return;
  csBg('#f7ecd2', '#e9d9bd');
  const cx = cw * .5, cy = chh * .52;
  ring(cx, cy, fs(9), TERRA, 3, a);
  ctx.globalAlpha = a * .5; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.arc(cx, cy, fs(8.4), 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  csFigure(cx - fs(2.4), cy + fs(5), fs(2), TERRA, a);
  csFigure(cx + fs(2.4), cy + fs(5), fs(2), TERRA, a * .55);
  const rise = ramp(P, at('mirror', .2), at('mirror', .9));
  dot(cw * .84, chh * (.3 - .1 * rise), fs(2.6), '#e8b34b', a);
  text('LOOK IN THE MIRROR', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('AT LEAST SOMETHING IS MOVING', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE LAW UNMASKS', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sFilmmaker(P); sLawfilm(P); sPyramid(P); sContradiction(P); sSolidarity(P); sUnwelcome(P);
  sTactic(P); sBoylaw(P); sDemocracy(P); sSettlements(P); sEffective(P); sMirror(P);
  paperTop(.6);
});
