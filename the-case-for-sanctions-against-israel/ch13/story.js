/* story.js — The Case for Sanctions Against Israel, ch13 "The Palestinian Sexual Liberation Struggle" (Haneen Maikey): one scene per step, drawn from P alone. */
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
function csFlag(x, y, w, h, cols, a) {
  const sh = h / cols.length;
  for (let i = 0; i < cols.length; i++) csBox(x, y + i * sh, w, sh, cols[i], a);
  csLine(x, y - fs(2), x, y + h + fs(2), STONE, a, 3);
}

function sThreads(P) {
  const a = win(P, at('threads', 0), at('threads', .25), at('oslo', 0), at('oslo', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const weave = ramp(P, at('threads', .2), at('threads', .85));
  const cols = [RED, '#e07b2e', '#e8b34b', OLIVE, SKYBLUE, '#7a5ba6'];
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('threads', .15 + i * .1), at('threads', .35 + i * .1)); if (t <= 0) continue;
    const y = chh * (.34 + i * .075);
    csLine(cw * .14, y, cw * (.14 + .72 * weave), y, cols[i], a * t, 5);
  }
  csFigure(cw * .5, chh * .9, fs(2.4), TERRA, a);
  text('SEXUAL · SOCIAL · POLITICAL', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('INTERLINKED STRUGGLES', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE INTERSECTIONS', fs(3), fs(4.5), { size: 3, a });
}
function sOslo(P) {
  const a = win(P, at('oslo', 0), at('oslo', .25), at('gaze', 0), at('gaze', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const sign = ramp(P, at('oslo', .2), at('oslo', .7));
  csBox(cw * .16, chh * .42, cw * .3, chh * .3, '#ffffff', a);
  csLine(cw * .2, chh * .52, cw * (.2 + .22 * sign), chh * .52, STONE, a, 3);
  csLine(cw * .2, chh * .6, cw * (.2 + .18 * sign), chh * .6, STONE, a, 3);
  csBox(cw * .6, chh * .34, cw * .24, chh * .38, SKYBLUE, a * .4);
  ctx.globalAlpha = a; ctx.strokeStyle = SKYBLUE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .6, chh * .34, cw * .24, chh * .38); ctx.globalAlpha = 1;
  text('1988', cw * .72, chh * .55, { size: 3.4, align: 'center', fill: '#3a3a32', a });
  csLine(cw * .72, chh * .72, cw * .72, chh * .84, RED, a, 3);
  text('OSLO ACCORDS · 1993', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('THE COLONIZER AS YARDSTICK', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('SEXUALITY BECOMES POLITICAL', fs(3), fs(4.5), { size: 3, a });
}
function sGaze(P) {
  const a = win(P, at('gaze', 0), at('gaze', .25), at('blackmail', 0), at('blackmail', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  const cx = cw * .5, cy = chh * .48;
  ring(cx, cy, fs(5), DEEP, 3, a);
  dot(cx, cy, fs(2.2), DEEP, a);
  dot(cx, cy, fs(.9), PALE, a);
  const look = ramp(P, at('gaze', .2), at('gaze', .8));
  for (let i = 0; i < 3; i++) csLine(cx - fs(5) - fs(3) * look, cy + (i - 1) * fs(2.4), cx - fs(5), cy + (i - 1) * fs(2.4), RED, a, 2.5);
  csFigure(cw * .2, chh * .86, fs(2), OLIVE, a); csFigure(cw * .8, chh * .86, fs(2), OLIVE, a);
  text('WESTERN INTEREST ARRIVES FIRST', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('BEFORE ANY GROUP EXISTED', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE PATRONIZING GAZE', fs(3), fs(4.5), { size: 3, a });
}
function sBlackmail(P) {
  const a = win(P, at('blackmail', 0), at('blackmail', .25), at('cleansing', 0), at('cleansing', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const shake = ramp(P, at('blackmail', .25), at('blackmail', .6));
  csBox(cw * .36, chh * .3, cw * .28, chh * .4, '#4a5058', a);
  csBox(cw * .44, chh * .42, cw * .12, chh * .16, '#e8b34b', a * shake);
  ring(cw * .5, chh * .42, fs(1.8), '#e8b34b', 3, a);
  csFigure(cw * .18, chh * .84, fs(2.4), PALE, a);
  csLine(cw * .24, chh * .72, cw * .36, chh * .55, RED, a, 3);
  text('FIRST INTIFADA · 1987–93', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('BLACKMAIL AS A WEAPON', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('THE COLLABORATOR IMAGE', fs(3), fs(4.5), { size: 3, a });
}
function sCleansing(P) {
  const a = win(P, at('cleansing', 0), at('cleansing', .25), at('october', 0), at('october', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  const sweep = ramp(P, at('cleansing', .2), at('cleansing', .85));
  for (let i = 0; i < 5; i++) {
    const x = cw * (.16 + i * .17);
    csFigure(x, chh * .8, fs(2), i === 2 ? RED : PALE, a * (i === 2 ? 1 - sweep * .6 : 1));
  }
  csLine(cw * .1, chh * .62, cw * (.1 + .8 * sweep), chh * .62, RED, a, 3);
  csLine(cw * (.1 + .8 * sweep), chh * .56, cw * (.1 + .8 * sweep), chh * .68, RED, a, 3);
  text('2000–2004 · THE SAME TACTIC', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('"CLEANSING" SOCIETY', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('COPIED AT HOME', fs(3), fs(4.5), { size: 3, a });
}
function sOctober(P) {
  const a = win(P, at('october', 0), at('october', .25), at('worldpride', 0), at('worldpride', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  for (let i = 0; i < 13; i++) {
    const t = ramp(P, at('october', .15 + i * .04), at('october', .3 + i * .04)); if (t <= 0) continue;
    dot(cw * (.14 + i * .06), chh * .42, fs(1.1), RED, a * t);
  }
  csHouse(cw * .4, chh * .6, cw * .2, chh * .18, PALE, a);
  csFigure(cw * .3, chh * .86, fs(2.2), TERRA, a); csFigure(cw * .7, chh * .86, fs(2.2), OLIVE, a);
  text('OCTOBER 2000 · THIRTEEN KILLED', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('ORGANIZING BEGINS', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE TURNING POINT', fs(3), fs(4.5), { size: 3, a });
}
function sWorldpride(P) {
  const a = win(P, at('worldpride', 0), at('worldpride', .25), at('alqaws', 0), at('alqaws', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  csFlag(cw * .18, chh * .34, cw * .2, chh * .26, [RED, '#e07b2e', '#e8b34b', OLIVE, SKYBLUE, '#7a5ba6'], a);
  const wall = ramp(P, at('worldpride', .2), at('worldpride', .7));
  csBox(cw * .62, chh * (.72 - .34 * wall), cw * .26, chh * .34 * wall, STONE, a);
  csLine(cw * .62, chh * .72, cw * .88, chh * .72, DEEP, a, 3);
  dot(cw * .75, chh * .26, fs(2.6), '#e8b34b', a * .9);
  text('WORLDPRIDE · JERUSALEM 2006', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('PRIDE DURING A WAR?', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: RED, a });
  chip('TWENTY MINUTES FROM THE WALL', fs(3), fs(4.5), { size: 3, a });
}
function sAlqaws(P) {
  const a = win(P, at('alqaws', 0), at('alqaws', .25), at('barnour', 0), at('barnour', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const sep = ramp(P, at('alqaws', .25), at('alqaws', .8));
  csHouse(cw * (.24 - .08 * sep), chh * .58, cw * .18, chh * .2, PALE, a);
  csHouse(cw * (.58 + .08 * sep), chh * .58, cw * .18, chh * .2, '#ffffff', a);
  csLine(cw * .5, chh * .5, cw * .5, chh * .8, RED, a * sep, 3);
  csFlag(cw * (.6 + .08 * sep), chh * .44, cw * .12, chh * .12, [RED, '#e8b34b', OLIVE, SKYBLUE], a);
  text('AL-QAWS · NOVEMBER 2005', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('INDEPENDENT BY LATE 2007', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('A PALESTINIAN ENTITY', fs(3), fs(4.5), { size: 3, a });
}
function sBarnour(P) {
  const a = win(P, at('barnour', 0), at('barnour', .25), at('homonationalism', 0), at('homonationalism', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  csBox(cw * .3, chh * .4, cw * .4, chh * .3, '#4a5058', a);
  csFigure(cw * .5, chh * .68, fs(2.4), PALE, a);
  csLine(cw * .2, chh * .5, cw * .2, chh * .86, RED, a, 4);
  csLine(cw * .14, chh * .5, cw * .26, chh * .5, RED, a, 4);
  csFigure(cw * .2, chh * .86, fs(2), '#e8b34b', a);
  dot(cw * .82, chh * .24, fs(2.2), PALE, a * .8);
  text('BAR-NOAR · TEL AVIV 2009', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('BANNED FOR "TALKING POLITICS"', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE VIGIL STAGE', fs(3), fs(4.5), { size: 3, a });
}
function sHomonationalism(P) {
  const a = win(P, at('homonationalism', 0), at('homonationalism', .25), at('pinkwashing', 0), at('pinkwashing', .25)); if (a <= 0) return;
  csBg('#dfe8f0', SAND);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('homonationalism', .15 + i * .1), at('homonationalism', .35 + i * .1)); if (t <= 0) continue;
    const x = cw * (.14 + i * .17);
    csBox(x, chh * .36, cw * .1, chh * .16, '#ffffff', a * t);
    csBox(x, chh * .4, cw * .1, chh * .03, SKYBLUE, a * t);
    csBox(x, chh * .46, cw * .1, chh * .03, SKYBLUE, a * t);
    csLine(x, chh * .3, x, chh * .62, STONE, a * t, 2.5);
  }
  csFigure(cw * .5, chh * .86, fs(2.4), TERRA, a);
  csLine(cw * .5, chh * .7, cw * .6, chh * .62, DEEP, a, 4);
  text('5,000 FLAGS · TEL AVIV 2010', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('"SERVING WITH PRIDE"', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('HOMONATIONALISM', fs(3), fs(4.5), { size: 3, a });
}
function sPinkwashing(P) {
  const a = win(P, at('pinkwashing', 0), at('pinkwashing', .25), at('hierarchy', 0), at('hierarchy', .25)); if (a <= 0) return;
  csBg('#f7ecd2', SAND);
  const wash = ramp(P, at('pinkwashing', .2), at('pinkwashing', .8));
  csBox(cw * .14, chh * .32, cw * .3, chh * .42, STONE, a * .8);
  csBox(cw * .14, chh * .32, cw * .3 * wash, chh * .42, '#e89bb4', a * .85);
  dot(cw * .72, chh * .36, fs(3), '#e8b34b', a);
  csFigure(cw * .68, chh * .8, fs(2.4), TERRA, a);
  csLine(cw * .6, chh * .62, cw * .84, chh * .62, SKYBLUE, a, 3);
  text('THE SAVIOR STORY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('GAY TOURISM OVER OCCUPATION', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: RED, a });
  chip('PINKWASHING', fs(3), fs(4.5), { size: 3, a });
}
function sHierarchy(P) {
  const a = win(P, at('hierarchy', 0), at('hierarchy', .25), at('pqbds', 0), at('pqbds', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const rows = [['NATIONAL', OLIVE], ['WOMEN', SKYBLUE], ['SEXUALITY', RED]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('hierarchy', .15 + i * .14), at('hierarchy', .35 + i * .14)); if (t <= 0) continue;
    const y = chh * (.32 + i * .18), w = cw * (.52 - i * .12) * t;
    csBox(cw * .5 - w / 2, y, w, chh * .13, rows[i][1], a * t * .55);
    text(rows[i][0], cw / 2, y + chh * .095, { size: 2.6, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('A HIERARCHY OF STRUGGLES', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('SEXUALITY RANKED LAST', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('AT HOME, TOO', fs(3), fs(4.5), { size: 3, a });
}
function sPqbds(P) {
  const a = ramp(P, at('pqbds', 0), at('pqbds', .3)); if (a <= 0) return;
  const move = ramp(P, at('pqbds', .25), at('pqbds', .85));
  csBg('#f2e3c2', SAND);
  dot(cw * .5, chh * .28, fs(3.6), '#e8b34b', a);
  csLine(cw * .18, chh * .66, cw * .82, chh * .66, STONE, a, 3);
  const px = lerp(cw * .24, cw * .76, move);
  csFlag(px, chh * .44, cw * .14, chh * .16, [RED, '#e07b2e', '#e8b34b', OLIVE, SKYBLUE, '#7a5ba6'], a);
  text('TEL AVIV', cw * .24, chh * .76, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('AMSTERDAM', cw * .76, chh * .76, { size: 2.6, align: 'center', fill: TERRA, a });
  csFigure(cw * .44, chh * .9, fs(1.8), TERRA, a); csFigure(cw * .56, chh * .9, fs(1.8), OLIVE, a);
  text('PALESTINIAN QUEERS FOR BDS · 2010', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('AGENCY, NOT VICTIMHOOD', cw / 2, chh * .96, { size: 2.7, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sThreads(P); sOslo(P); sGaze(P); sBlackmail(P); sCleansing(P); sOctober(P);
  sWorldpride(P); sAlqaws(P); sBarnour(P); sHomonationalism(P); sPinkwashing(P);
  sHierarchy(P); sPqbds(P);
  paperTop(.6);
});
