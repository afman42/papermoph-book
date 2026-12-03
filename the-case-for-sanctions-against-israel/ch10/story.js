/* story.js — The Case for Sanctions Against Israel, chapter 10 "BDS in the USA, 2001–2010" by Noura Erakat: one scene per step, drawn from P alone. */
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
function csTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function csHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csBanner(x, y, w, h, col, a) {
  csBox(x, y, w, h, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
  csLine(x, y, x - fs(1), y + h + fs(3), STONE, a, 2); csLine(x + w, y, x + w + fs(1), y + h + fs(3), STONE, a, 2);
}

function sBerkeley(P) {
  const a = win(P, at('berkeley', 0), at('berkeley', .25), at('beginnings', 0), at('beginnings', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  for (let i = 0; i < 18; i++) {
    const t = ramp(P, at('berkeley', .15 + i * .03), at('berkeley', .3 + i * .03)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 9) * .095), y = chh * (.52 + Math.floor(i / 9) * .2);
    dot(x, y, fs(1.7), i < 13 ? TERRA : STONE, a * t);
  }
  text('13 FOR · 5 AGAINST', cw / 2, chh * .86, { size: 3, align: 'center', fill: RED, a });
  text('UC BERKELEY · APRIL 26, 2010', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  chip('ONE VOTE SHORT', fs(3), fs(4.5), { size: 3, a });
}
function sBeginnings(P) {
  const a = win(P, at('beginnings', 0), at('beginnings', .25), at('call2005', 0), at('call2005', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csBox(cw * .44, chh * .3, cw * .12, chh * .5, STONE, a);
  const rise = ramp(P, at('beginnings', .2), at('beginnings', .7));
  csBanner(cw * .12, chh * (.62 - .34 * rise), cw * .32, chh * .13, TERRA, a);
  text('DIVEST', cw * .28, chh * (.7 - .34 * rise), { size: 2.8, align: 'center', fill: TERRA, a });
  for (let i = 0; i < 5; i++) csFigure(cw * (.16 + i * .16), chh * .88, fs(2), OLIVE, a);
  text('A MOCK CHECKPOINT ON CAMPUS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  chip('FEBRUARY 2001', fs(3), fs(4.5), { size: 3, a });
}
function sCall2005(P) {
  const a = win(P, at('call2005', 0), at('call2005', .25), at('rights', 0), at('rights', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  const px = cw * .3, py = chh * .24, pw = cw * .4, ph = chh * .56;
  csBox(px, py, pw, ph, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(px, py, pw, ph); ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('call2005', .2 + i * .09), at('call2005', .36 + i * .09)); if (t <= 0) continue;
    csLine(px + fs(2), py + fs(4) + i * fs(3), px + pw - fs(2), py + fs(4) + i * fs(3), STONE, a * t, 2);
  }
  dot(cw * .5, chh * .88, fs(2.6), TERRA, a);
  text('170 ORGANIZATIONS SIGN', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a });
  text('JULY 9, 2005', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#3a3a32', a });
  chip('THE CALL', fs(3), fs(4.5), { size: 3, a });
}
function sRights(P) {
  const a = win(P, at('rights', 0), at('rights', .25), at('debate', 0), at('debate', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const cols = [['END OCCUPATION', TERRA], ['FULL EQUALITY', OLIVE], ['REFUGEE RETURN', SKYBLUE]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('rights', .15 + i * .15), at('rights', .35 + i * .15)); if (t <= 0) continue;
    const x = cw * (.1 + i * .28);
    csBox(x, chh * .34, cw * .24, chh * .38 * t, cols[i][1], a * .5);
    ctx.globalAlpha = a; ctx.strokeStyle = cols[i][1]; ctx.lineWidth = 2.5; ctx.strokeRect(x, chh * .34, cw * .24, chh * .38 * t); ctx.globalAlpha = 1;
    text(cols[i][0], x + cw * .12, chh * .86, { size: 2.5, align: 'center', fill: '#3a3a32', a: a * t });
  }
  text('THREE RIGHTS, NO FORMULA', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  chip('RIGHTS-BASED', fs(3), fs(4.5), { size: 3, a });
}
function sDebate(P) {
  const a = win(P, at('debate', 0), at('debate', .25), at('mainstream', 0), at('mainstream', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  csFigure(cw * .3, chh * .78, fs(2.6), TERRA, a); csFigure(cw * .7, chh * .78, fs(2.6), SKYBLUE, a);
  text('?', cw * .5, chh * .44, { size: 6, align: 'center', fill: RED, a });
  csLine(cw * .38, chh * .52, cw * .62, chh * .52, STONE, a, 2);
  text('ONE STATE OR TWO?', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('RIGHTS COME FIRST', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE ARGUMENT', fs(3), fs(4.5), { size: 3, a });
}
function sMainstream(P) {
  const a = win(P, at('mainstream', 0), at('mainstream', .25), at('campaign', 0), at('campaign', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const burst = ramp(P, at('mainstream', .15), at('mainstream', .6));
  ctx.globalAlpha = a * burst; ctx.strokeStyle = '#e8b34b'; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = i * Math.PI / 5;
    ctx.moveTo(cw * .5, chh * .45);
    ctx.lineTo(cw * .5 + Math.cos(ang) * fs(4) * burst, chh * .45 + Math.sin(ang) * fs(4) * burst);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  csHill(cw * .3, chh * .88, cw * .7, chh * .14, '#3a4149', a);
  text('OPERATION CAST LEAD', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('WINTER 2008–09', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('GAZA', fs(3), fs(4.5), { size: 3, a });
}
function sCampaign(P) {
  const a = win(P, at('campaign', 0), at('campaign', .25), at('codepink', 0), at('codepink', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const grow = ramp(P, at('campaign', .15), at('campaign', .85));
  for (let i = 0; i < 24; i++) {
    const t = ramp(P, at('campaign', .15 + i * .025), at('campaign', .3 + i * .025)); if (t <= 0) continue;
    dot(cw * (.14 + (i % 8) * .1), chh * (.4 + Math.floor(i / 8) * .16), fs(1.2), OLIVE, a * t);
  }
  text('$20,000 → $250,000', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: TERRA, a });
  text('300+ MEMBER ORGANIZATIONS', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  chip('THE US CAMPAIGN', fs(3), fs(4.5), { size: 3, a });
}
function sCodepink(P) {
  const a = win(P, at('codepink', 0), at('codepink', .25), at('presbyterians', 0), at('presbyterians', .25)); if (a <= 0) return;
  csBg('#f7e3e3', SAND);
  const pink = '#d45a8a';
  for (let i = 0; i < 4; i++) csFigure(cw * (.2 + i * .18), chh * .82, fs(2.4), pink, a);
  const empty = ramp(P, at('codepink', .3), at('codepink', .8));
  csBox(cw * .66, chh * .3, cw * .24, chh * .3, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = pink; ctx.lineWidth = 2; ctx.strokeRect(cw * .66, chh * .3, cw * .24, chh * .3); ctx.globalAlpha = 1;
  csLine(cw * .66, chh * .45, cw * .9, chh * .45, STONE, a, 3);
  dot(cw * .78, chh * .38, fs(1.6) * (1 - empty), pink, a);
  text('STOLEN BEAUTY', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('AHAVA OFF THE SHELVES', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: pink, a });
  chip('CODE PINK', fs(3), fs(4.5), { size: 3, a });
}
function sPresbyterians(P) {
  const a = win(P, at('presbyterians', 0), at('presbyterians', .25), at('aword', 0), at('aword', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const cx = cw * .5;
  csBox(cx - cw * .05, chh * .3, cw * .1, chh * .42, STONE, a);
  csLine(cx - fs(3), chh * .42, cx + fs(3), chh * .42, STONE, a, 4);
  const yes = ramp(P, at('presbyterians', .2), at('presbyterians', .8));
  csBox(cw * .14, chh * .6, cw * .3 * yes, chh * .09, TERRA, a);
  csBox(cw * .56, chh * .6, cw * .05, chh * .09, STONE, a);
  text('460 TO 41', cw / 2, chh * .86, { size: 3.2, align: 'center', fill: TERRA, a });
  text('PRESBYTERIAN CHURCH USA · 2004', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  chip('THE CHURCH VOTE', fs(3), fs(4.5), { size: 3, a });
}
function sAword(P) {
  const a = win(P, at('aword', 0), at('aword', .25), at('victories', 0), at('victories', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  text('A', cw * .5, chh * .58, { size: 14, align: 'center', fill: RED, a: a * .8 });
  const t = ramp(P, at('aword', .3), at('aword', .8));
  csLine(cw * .2, chh * .62, cw * .8, chh * .62, STONE, a, 3);
  dot(cw * (.5 - .18 * t), chh * .62, fs(1.6), TERRA, a); dot(cw * (.5 + .18 * t), chh * .62, fs(1.6), SKYBLUE, a);
  text('BLESSING AND BURDEN', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('DESCRIBE IT, OR NAME IT?', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE A-WORD', fs(3), fs(4.5), { size: 3, a });
}
function sVictories(P) {
  const a = win(P, at('victories', 0), at('victories', .25), at('logic', 0), at('logic', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  dot(cw * .82, chh * .22, fs(3.2), '#e8b34b', a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('victories', .15 + i * .12), at('victories', .35 + i * .12)); if (t <= 0) continue;
    csBox(cw * (.14 + i * .26), chh * (.72 - .34 * t), cw * .18, chh * .34 * t, PALE, a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * (.14 + i * .26), chh * (.72 - .34 * t), cw * .18, chh * .34 * t); ctx.globalAlpha = 1;
  }
  csTree(cw * .12, chh * .86, fs(3.6), OLIVE, a); csTree(cw * .9, chh * .86, fs(3.6), OLIVE, a);
  text('HAMPSHIRE DIVESTS · 2009', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('FIRST AMERICAN COLLEGE', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('VICTORIES', fs(3), fs(4.5), { size: 3, a });
}
function sLogic(P) {
  const a = win(P, at('logic', 0), at('logic', .25), at('horizon', 0), at('horizon', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const press = ramp(P, at('logic', .2), at('logic', .85));
  csBox(cw * .3, chh * .34, cw * .4, chh * .4, '#4a5058', a);
  csLine(cw * .5, chh * .2, cw * .5, chh * (.2 + .14 * press), '#e8b34b', a, 5);
  dot(cw * .5, chh * (.2 + .14 * press), fs(1.8), '#e8b34b', a);
  ctx.globalAlpha = a * press; ctx.strokeStyle = '#e8b34b'; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .38, chh * .44); ctx.lineTo(cw * .5, chh * .56); ctx.lineTo(cw * .62, chh * .44); ctx.stroke(); ctx.globalAlpha = 1;
  text('DELEGITIMIZATION ALARM', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('THE LOGIC OF PRESSURE', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: '#e8b34b', a });
  chip('AIPAC WARNS · 2009', fs(3), fs(4.5), { size: 3, a });
}
function sHorizon(P) {
  const a = ramp(P, at('horizon', 0), at('horizon', .3)); if (a <= 0) return;
  const rise = ramp(P, at('horizon', .2), at('horizon', .9));
  csBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.8 - .44 * rise), fs(4.5), '#e8b34b', a);
  csHill(cw * .25, chh * .9, cw * .6, chh * .12, STONE, a * .6);
  csHill(cw * .78, chh * .9, cw * .55, chh * .1, STONE, a * .45);
  for (let i = 0; i < 5; i++) csFigure(cw * (.3 + i * .1), chh * .88, fs(1.7), TERRA, a);
  text('THE ACADEMIC BOYCOTT', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ON THE HORIZON', cw / 2, chh * .96, { size: 2.8, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sBerkeley(P); sBeginnings(P); sCall2005(P); sRights(P); sDebate(P); sMainstream(P); sCampaign(P); sCodepink(P); sPresbyterians(P); sAword(P); sVictories(P); sLogic(P); sHorizon(P);
  paperTop(.6);
});
