/* story.js — The Punishment of Gaza, column 33 "No Moderates Left": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b', AMBER = '#e8b34b';

function pgBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function pgFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function pgBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function pgHouse(x, y, w, h, col, a) {
  pgBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function pgHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgPodium(x, y, s, col, a) {
  pgFigure(x, y - s * 1.2, s, col, a);
  pgBox(x - s * 1.1, y - s * .4, s * 2.2, s * 2.2, '#8a6f4d', a);
}

function sCandidates(P) {
  const a = win(P, at('candidates', 0), at('candidates', .25), at('deception', 0), at('deception', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  const names = ['LIVNI', 'BARAK', 'NETANYAHU'];
  const cols = [SKYBLUE, RED, STONE];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('candidates', .15 + i * .12), at('candidates', .32 + i * .12)); if (t <= 0) continue;
    const x = cw * (.22 + i * .28);
    pgPodium(x, chh * .62, fs(2.6), cols[i], a * t);
    text(names[i], x, chh * .86, { size: 2.5, align: 'center', fill: '#3a3a32', a: a * t });
    const stamp = ramp(P, at('candidates', .5 + i * .1), at('candidates', .65 + i * .1));
    ctx.globalAlpha = a * stamp; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.strokeRect(x - cw * .1, chh * .3, cw * .2, chh * .08); ctx.globalAlpha = 1;
    text('EXTREMIST', x, chh * .365, { size: 2.2, align: 'center', fill: RED, a: a * stamp });
  }
  text('THE THREE LEADING CANDIDATES', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('JANUARY 25, 2009', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('ELECTION EVE', fs(3), fs(4.5), { size: 3, a });
}
function sDeception(P) {
  const a = win(P, at('deception', 0), at('deception', .25), at('whitephosphorus', 0), at('whitephosphorus', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  const lift = ramp(P, at('deception', .2), at('deception', .85));
  pgFigure(cw * .5, chh * .84, fs(3.2), TERRA, a);
  const mx = cw * (.5 + .3 * lift), my = chh * (.42 - .12 * lift);
  dot(mx, my, fs(3), PALE, a);
  dot(mx - fs(1.1), my - fs(.6), fs(.45), DEEP, a); dot(mx + fs(1.1), my - fs(.6), fs(.45), DEEP, a);
  pgLine(mx - fs(1.2), my + fs(1.2), mx + fs(1.2), my + fs(1.2), OLIVE, a, 2.5);
  text('"MODERATE"', mx, my - fs(4.4), { size: 2.3, align: 'center', fill: OLIVE, a });
  text('WAR × 2', cw * .5, chh * .62, { size: 2.6, align: 'center', fill: RED, a: a * lift });
  text('THE "MODERATES" WENT TO WAR', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('NETANYAHU: ONLY WORDS — SO FAR', cw / 2, chh * .95, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('A DECEPTION', fs(3), fs(4.5), { size: 3, a });
}
function sWhitePhosphorus(P) {
  const a = win(P, at('whitephosphorus', 0), at('whitephosphorus', .25), at('olmert', 0), at('olmert', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  for (let i = 0; i < 4; i++) pgHouse(cw * (.1 + i * .2), chh * .68, cw * .14, chh * .14, '#4a5058', a);
  const rain = ramp(P, at('whitephosphorus', .15), at('whitephosphorus', .8));
  for (let i = 0; i < 14; i++) {
    const t = clamp(rain * 14 - i, 0, 1); if (t <= 0) continue;
    const x = cw * (.08 + (i * .063) % .84);
    pgLine(x, chh * (.2 + .2 * t), x - fs(1), chh * (.2 + .45 * t), PALE, a * t, 2.5);
    dot(x - fs(1), chh * (.2 + .45 * t), fs(.7), AMBER, a * t);
  }
  const peace = ramp(P, at('whitephosphorus', .55), at('whitephosphorus', .95));
  pgBox(cw * .68, chh * .18, cw * .24, chh * .1, PALE, a * peace);
  text('"PEACE"', cw * .8, chh * .255, { size: 2.4, align: 'center', fill: DEEP, a: a * peace });
  text('WHITE PHOSPHORUS OVER A CITY', cw / 2, chh * .13, { size: 2.7, align: 'center', fill: PALE, a });
  text('AND PEACE TALK THE NEXT DAY?', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('NO RIGHT TO SPEAK OF PEACE', fs(3), fs(4.5), { size: 3, a });
}
function sOlmert(P) {
  const a = win(P, at('olmert', 0), at('olmert', .25), at('livni', 0), at('livni', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  const dissolve = ramp(P, at('olmert', .2), at('olmert', .9));
  pgFigure(cw * .3, chh * .84, fs(2.8), STONE, a);
  const words = ['END', 'THE', 'OCCUPATION'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('olmert', .15 + i * .1), at('olmert', .3 + i * .1)); if (t <= 0) continue;
    text(words[i], cw * (.55 + i * .13), chh * (.42 - .05 * dissolve * i), { size: 2.8, align: 'center', fill: OLIVE, a: a * t * (1 - dissolve * .8) });
  }
  for (let i = 0; i < 8; i++) {
    const t = clamp(dissolve * 8 - i, 0, 1); if (t <= 0) continue;
    dot(cw * (.5 + (i * .055) % .42), chh * (.4 + .12 * t), fs(.6), STONE, a * t * .8);
  }
  text('THE BRAVEST STATEMENTS', cw / 2, chh * .17, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('TURNED INTO HOLLOW CLICHÉS', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('IN ONE FELL SWOOP', fs(3), fs(4.5), { size: 3, a });
}
function sLivni(P) {
  const a = win(P, at('livni', 0), at('livni', .25), at('macho', 0), at('macho', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  pgPodium(cw * .42, chh * .66, fs(3), SKYBLUE, a);
  const push = ramp(P, at('livni', .25), at('livni', .85));
  const gx = cw * (.66 + .2 * push), gy = chh * .5;
  dot(gx, gy, fs(3.4), SKYBLUE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = OLIVE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.arc(gx, gy, fs(3.4), 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
  pgLine(gx - fs(3.4), gy, gx + fs(3.4), gy, OLIVE, a, 1.5);
  pgLine(cw * .48, chh * .52, gx - fs(3), gy, SKYBLUE, a * push, 3);
  text('"SAVAGELY"', cw * .42, chh * .3, { size: 2.9, align: 'center', fill: TERRA, a });
  text('"WHENEVER ISRAEL DECIDES"', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('AS IF THERE WERE NO WORLD', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE FOREIGN MINISTER', fs(3), fs(4.5), { size: 3, a });
}
function sMacho(P) {
  const a = win(P, at('macho', 0), at('macho', .25), at('barak', 0), at('barak', .25)); if (a <= 0) return;
  pgBg('#241a16', DEEP);
  const ring2 = ramp(P, at('macho', .2), at('macho', .9));
  dot(cw * .5, chh * .34, fs(3), PALE, a);
  pgLine(cw * .5, chh * .34, cw * .5, chh * .34 - fs(2), DEEP, a, 2.5);
  pgLine(cw * .5, chh * .34, cw * .5 + fs(1.4), chh * .34 + fs(1), DEEP, a, 2.5);
  ring(cw * .5, chh * .34, fs(4 + 3 * ring2), AMBER, 2, a * .6);
  ring(cw * .5, chh * .34, fs(6 + 4 * ring2), AMBER, 2, a * .35);
  pgFigure(cw * .34, chh * .86, fs(2.4), SKYBLUE, a);
  pgFigure(cw * .5, chh * .86, fs(2.4), OLIVE, a);
  pgFigure(cw * .66, chh * .86, fs(2.4), OLIVE, a);
  text('THE 3 A.M. PHONE CALL', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: PALE, a });
  text('A BORROWED POSTURE', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('NO DIFFERENT FROM THE MEN', fs(3), fs(4.5), { size: 3, a });
}
function sBarak(P) {
  const a = win(P, at('barak', 0), at('barak', .25), at('lieberman', 0), at('lieberman', .25)); if (a <= 0) return;
  pgBg('#2a2019', DEEP);
  pgFigure(cw * .5, chh * .8, fs(3.4), PALE, a);
  const beat = ramp(P, at('barak', .2), at('barak', .9));
  pgLine(cw * .5, chh * .6, cw * (.5 + .14 * beat), chh * (.6 - .12 * beat), AMBER, a, 4);
  dot(cw * (.5 + .14 * beat), chh * (.6 - .12 * beat), fs(1), AMBER, a);
  for (let i = 0; i < 5; i++) pgFigure(cw * (.16 + i * .17), chh * .9, fs(1.7), OLIVE, a * .9);
  text('THE WAR\'S MARSHAL', cw / 2, chh * .16, { size: 3, align: 'center', fill: PALE, a });
  text('NO MORAL RIGHT TO SPEAK OF COEXISTENCE', cw / 2, chh * .96, { size: 2.4, align: 'center', fill: AMBER, a });
  chip('VOTING LABOR = VOTING WAR', fs(3), fs(4.5), { size: 3, a });
}
function sLieberman(P) {
  const a = win(P, at('lieberman', 0), at('lieberman', .25), at('nodifference', 0), at('nodifference', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  const merge = ramp(P, at('lieberman', .2), at('lieberman', .9));
  const names = ['LIEBERMAN', 'NETANYAHU', 'LIVNI', 'BARAK'];
  const cols = [STONE, STONE, SKYBLUE, RED];
  for (let i = 0; i < 4; i++) {
    const x0 = cw * (.16 + i * .23), x = lerp(x0, cw * .5, merge * .8);
    pgFigure(x, chh * .78, fs(2.4), cols[i], a * (1 - merge * .25));
    text(names[i], x, chh * .9, { size: 2.1, align: 'center', fill: '#3a3a32', a: a * (1 - merge) });
  }
  text('ARE ONE', cw / 2, chh * .2, { size: 3.4, align: 'center', fill: TERRA, a: a * merge });
  text('ALL VOTED TO OUTLAW THE ARAB PARTIES', cw / 2, chh * .96, { size: 2.5, align: 'center', fill: TERRA, a });
  chip('ONE SILHOUETTE', fs(3), fs(4.5), { size: 3, a });
}
function sNoDifference(P) {
  const a = win(P, at('nodifference', 0), at('nodifference', .25), at('ballot', 0), at('ballot', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  const parties = ['KADIMA', 'LABOR', 'LIKUD'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('nodifference', .15 + i * .12), at('nodifference', .3 + i * .12)); if (t <= 0) continue;
    const x = cw * (.22 + i * .28);
    pgLine(x, chh * .34, x, chh * .8, '#5a544a', a * t, 3);
    pgBox(x, chh * .34, cw * .16, chh * .12, STONE, a * t);
    text(parties[i], x + cw * .08, chh * .425, { size: 2.2, align: 'center', fill: PALE, a: a * t });
    pgFigure(x, chh * .84, fs(1.8), '#3a3a32', a * t);
  }
  text('THREE BANNERS, ONE COLOR', cw / 2, chh * .17, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('ONLY THE CREDIT IS DISPUTED', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('NO IDEOLOGICAL DIFFERENCE', fs(3), fs(4.5), { size: 3, a });
}
function sBallot(P) {
  const a = ramp(P, at('ballot', 0), at('ballot', .3)); if (a <= 0) return;
  pgBg('#f7ecd2', '#e9d9bd');
  const bx = cw * .36, by = chh * .48, bw = cw * .28, bh = chh * .3;
  pgBox(bx, by, bw, bh, '#8a6f4d', a);
  pgBox(bx + bw * .2, by + fs(1.4), bw * .6, fs(1), DEEP, a);
  const drop = ramp(P, at('ballot', .2), at('ballot', .8));
  pgBox(cw * .44, chh * (.3 + .18 * drop), cw * .12, chh * .12, '#ffffff', a);
  const stamp = ramp(P, at('ballot', .55), at('ballot', .95));
  text('ENDORSEMENT', cw / 2, by + bh * .5, { size: 2.5, align: 'center', fill: PALE, a: a * stamp });
  text('OF THE LAST WAR', cw / 2, by + bh * .68, { size: 2.2, align: 'center', fill: PALE, a: a * stamp });
  text('"NO MODERATES IN THE ARAB WORLD"?', cw / 2, chh * .15, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('NOW WE ARE THE ONES WITHOUT ANY', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sCandidates(P); sDeception(P); sWhitePhosphorus(P); sOlmert(P); sLivni(P); sMacho(P);
  sBarak(P); sLieberman(P); sNoDifference(P); sBallot(P);
  paperTop(.6);
});
