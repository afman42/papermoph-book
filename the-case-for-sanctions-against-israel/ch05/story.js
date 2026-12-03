/* story.js — The Case for Sanctions Against Israel, ch05 "The Cultural Boycott": one scene per step, drawn from P alone. */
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
function csStage(x, y, w, h, a, lit) {
  csBox(x, y, w, h, '#3a2f2a', a);
  csBox(x, y, w * .14, h, '#7a2e2e', a); csBox(x + w * .86, y, w * .14, h, '#7a2e2e', a);
  csBox(x, y, w, h * .14, '#7a2e2e', a);
  if (lit > 0) {
    ctx.globalAlpha = a * lit * .5; ctx.fillStyle = '#e8b34b'; ctx.beginPath();
    ctx.moveTo(x + w * .5, y + h * .14); ctx.lineTo(x + w * .28, y + h); ctx.lineTo(x + w * .72, y + h); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  }
}
function csLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function csDoc(x, y, w, h, a) {
  csBox(x, y, w, h, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
}

function sTutu(P) {
  const a = win(P, at('tutu', 0), at('tutu', .25), at('outrage', 0), at('outrage', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  const lit = ramp(P, at('tutu', .2), at('tutu', .7));
  csStage(cw * .22, chh * .3, cw * .56, chh * .42, a, lit);
  csFigure(cw * .5, chh * .68, fs(2.4), PALE, a);
  text('DESMOND TUTU · OCTOBER 26, 2010', cw / 2, chh * .18, { size: 2.6, align: 'center', fill: PALE, a });
  text('WRONG TO PERFORM', cw / 2, chh * .92, { size: 2.9, align: 'center', fill: '#e8b34b', a });
  chip('CAPE TOWN OPERA', fs(3), fs(4.5), { size: 3, a });
}
function sOutrage(P) {
  const a = win(P, at('outrage', 0), at('outrage', .25), at('campaigns', 0), at('campaigns', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  const wave = ramp(P, at('outrage', .2), at('outrage', .85));
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.moveTo(0, chh * .72);
  for (let i = 0; i <= 10; i++) ctx.lineTo(cw * i / 10, chh * .72 - Math.sin(i * 1.2 + wave * 3) * chh * .04 * wave);
  ctx.lineTo(cw, chh); ctx.lineTo(0, chh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  csBox(cw * .42, chh * (.52 - .06 * wave), cw * .16, chh * .08, PALE, a);
  text('GAZA 2008–09 · FLOTILLA 2010', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: PALE, a });
  text('OUTRAGE AWAKENED', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: '#e8b34b', a });
  chip('A THRESHOLD CROSSED', fs(3), fs(4.5), { size: 3, a });
}
function sCampaigns(P) {
  const a = win(P, at('campaigns', 0), at('campaigns', .25), at('artists', 0), at('artists', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const names = ['USA', 'WITHIN', 'NORWAY', 'EUROPE', 'INDIA', 'IRELAND'];
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('campaigns', .12 + i * .1), at('campaigns', .28 + i * .1)); if (t <= 0) continue;
    const x = cw * (.14 + (i % 3) * .27), y = chh * (.36 + Math.floor(i / 3) * .24);
    csBox(x, y, cw * .22, chh * .17, TERRA, a * t * .85);
    text(names[i], x + cw * .11, y + chh * .1, { size: 2.3, align: 'center', fill: PALE, a: a * t });
  }
  text('CAMPAIGNS MULTIPLY · 2009–2010', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('500+ ACADEMICS IN THE USA', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('THE SPREAD', fs(3), fs(4.5), { size: 3, a });
}
function sArtists(P) {
  const a = win(P, at('artists', 0), at('artists', .25), at('watershed', 0), at('watershed', .25)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  csStage(cw * .24, chh * .3, cw * .52, chh * .4, a, 0);
  const cross = ramp(P, at('artists', .3), at('artists', .7));
  csLine(cw * .34, chh * .38, cw * .66, chh * .62, RED, a * cross, 4);
  csLine(cw * .66, chh * .38, cw * .34, chh * .62, RED, a * cross, 4);
  text('COSTELLO · SANTANA · PIXIES · FAITHLESS', cw / 2, chh * .18, { size: 2.4, align: 'center', fill: PALE, a });
  text('STAGES GO DARK', cw / 2, chh * .92, { size: 2.9, align: 'center', fill: '#e8b34b', a });
  chip('CANCELLATIONS', fs(3), fs(4.5), { size: 3, a });
}
function sWatershed(P) {
  const a = win(P, at('watershed', 0), at('watershed', .25), at('setback', 0), at('setback', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  for (let i = 0; i < 10; i++) {
    const t = ramp(P, at('watershed', .12 + i * .06), at('watershed', .26 + i * .06)); if (t <= 0) continue;
    csFigure(cw * (.12 + i * .085), chh * .78, fs(2.2), i % 2 ? OLIVE : TERRA, a * t);
  }
  text('150+ ARTISTS · SEPTEMBER 2010', cw / 2, chh * .2, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('A TABOO BREAKS', cw / 2, chh * .92, { size: 2.9, align: 'center', fill: TERRA, a });
  chip('THE WATERSHED', fs(3), fs(4.5), { size: 3, a });
}
function sSetback(P) {
  const a = win(P, at('setback', 0), at('setback', .25), at('institutions', 0), at('institutions', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  csStage(cw * .24, chh * .3, cw * .52, chh * .4, a, 1);
  const cross = ramp(P, at('setback', .3), at('setback', .75));
  csLine(cw * .18, chh * .82, cw * .82, chh * .82, RED, a, 3);
  csFigure(cw * (.3 + .4 * cross), chh * .8, fs(2.2), DEEP, a);
  text('CAPE TOWN OPERA IN TEL AVIV', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('THE LINE IS CROSSED', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: RED, a });
  chip('THE SETBACK', fs(3), fs(4.5), { size: 3, a });
}
function sInstitutions(P) {
  const a = win(P, at('institutions', 0), at('institutions', .25), at('apartheid', 0), at('apartheid', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  csBox(cw * .3, chh * .32, cw * .4, chh * .3, STONE, a);
  csBox(cw * .36, chh * .38, cw * .07, chh * .1, PALE, a); csBox(cw * .47, chh * .38, cw * .07, chh * .1, PALE, a); csBox(cw * .58, chh * .38, cw * .07, chh * .1, PALE, a);
  ring(cw * .5, chh * .47, fs(5), RED, 3, a);
  csFigure(cw * .16, chh * .82, fs(2), OLIVE, a); csFigure(cw * .84, chh * .82, fs(2), OLIVE, a);
  text('INSTITUTIONS, NOT INDIVIDUALS', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('NO BLACKLISTING', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('PACBI PRINCIPLE', fs(3), fs(4.5), { size: 3, a });
}
function sApartheid(P) {
  const a = win(P, at('apartheid', 0), at('apartheid', .25), at('reddy', 0), at('reddy', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  csBox(cw * .12, chh * .34, cw * .3, chh * .34, '#4a5058', a);
  csBox(cw * .58, chh * .34, cw * .3, chh * .34, '#5a3a3a', a);
  text('SOUTH AFRICA', cw * .27, chh * .54, { size: 2.4, align: 'center', fill: PALE, a });
  text('ISRAEL', cw * .73, chh * .54, { size: 2.6, align: 'center', fill: PALE, a });
  text('VS.', cw * .5, chh * .54, { size: 3, align: 'center', fill: '#e8b34b', a });
  text('APARTHEID BY ANY OTHER NAME', cw / 2, chh * .2, { size: 2.6, align: 'center', fill: PALE, a });
  text('THE SAME SOLIDARITY IS OWED', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('TUTU · KASRILS', fs(3), fs(4.5), { size: 3, a });
}
function sReddy(P) {
  const a = win(P, at('reddy', 0), at('reddy', .25), at('rebranding', 0), at('rebranding', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  csDoc(cw * .3, chh * .3, cw * .4, chh * .4, a);
  const lines = ['STOP ENTERTAINING', 'STOP PROFITING', 'STOP PROPAGANDIZING'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('reddy', .2 + i * .12), at('reddy', .36 + i * .12)); if (t <= 0) continue;
    text(lines[i], cw * .5, chh * (.42 + i * .1), { size: 2.3, align: 'center', fill: RED, a: a * t });
  }
  text('ENUGA REDDY · UN · 1984', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('FREEDOM IS NO SHIELD', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE ANSWER', fs(3), fs(4.5), { size: 3, a });
}
function sRebranding(P) {
  const a = win(P, at('rebranding', 0), at('rebranding', .25), at('contract', 0), at('contract', .25)); if (a <= 0) return;
  csBg('#f2e3c2', SAND);
  dot(cw * .5, chh * .38, fs(5), '#e8b34b', a * .9);
  text('BRAND', cw * .5, chh * .36, { size: 3, align: 'center', fill: DEEP, a });
  text('ISRAEL', cw * .5, chh * .44, { size: 3, align: 'center', fill: DEEP, a });
  csBox(cw * .3, chh * .62, cw * .4, chh * .1, STONE, a * .7);
  text('BRAND ISRAEL · SINCE 2005', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: '#3a3a32', a });
  text('CULTURE AS HASBARA', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('A PRETTIER FACE', fs(3), fs(4.5), { size: 3, a });
}
function sContract(P) {
  const a = win(P, at('contract', 0), at('contract', .25), at('celebrate', 0), at('celebrate', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  csDoc(cw * .28, chh * .28, cw * .44, chh * .46, a);
  csLine(cw * .34, chh * .4, cw * .66, chh * .4, STONE, a, 2);
  csLine(cw * .34, chh * .48, cw * .66, chh * .48, STONE, a, 2);
  csLine(cw * .34, chh * .56, cw * .56, chh * .56, STONE, a, 2);
  const sign = ramp(P, at('contract', .3), at('contract', .75));
  csLine(cw * .38, chh * .68, cw * (.38 + .24 * sign), chh * .68, RED, a * sign, 3);
  text('THE SERVICE CONTRACT', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('PROMOTE POLICY · OR BE TERMINATED', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: RED, a });
  chip('PUTTING OUT A CONTRACT ON ART', fs(3), fs(4.5), { size: 3, a });
}
function sCelebrate(P) {
  const a = ramp(P, at('celebrate', 0), at('celebrate', .3)); if (a <= 0) return;
  csBg('#232a33', DEEP);
  csBox(cw * .2, chh * .3, cw * .6, chh * .3, PALE, a);
  text('NO REASON', cw * .5, chh * .42, { size: 3.4, align: 'center', fill: DEEP, a });
  text('TO CELEBRATE AT 60', cw * .5, chh * .52, { size: 3, align: 'center', fill: RED, a });
  for (let i = 0; i < 5; i++) csFigure(cw * (.3 + i * .1), chh * .82, fs(1.8), PALE, a * .9);
  text('ISRAEL AT 60 · 2008', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: PALE, a });
  text('"IT IS NEITHER NORMAL NOR OKAY"', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
}

scrollStory(P => {
  sTutu(P); sOutrage(P); sCampaigns(P); sArtists(P); sWatershed(P);
  sSetback(P); sInstitutions(P); sApartheid(P); sReddy(P); sRebranding(P);
  sContract(P); sCelebrate(P);
  paperTop(.6);
});
