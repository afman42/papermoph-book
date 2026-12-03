/* story.js — Developer Experience, chapter 8 "Developer Experience and AI": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101820', DEEP = '#0a0f14', BLUE = '#5aa2ff', AMBER = '#e8b34b', GREY = '#8a94a0', GREEN = '#4e9a51', PALE = '#d8d8d2', RED = '#d95f4b';

function dxBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function dxPerson(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function dxBox(x, y, w, h, col, a, fill) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
  ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
}
function dxCode(x, y, rows, col, a, frac) {
  const n = Math.max(1, Math.round(rows * frac));
  ctx.globalAlpha = a; ctx.fillStyle = col;
  for (let i = 0; i < n; i++) ctx.fillRect(x, y + i * fs(1.4), fs(3 + ((i * 7) % 5)), fs(.7));
  ctx.globalAlpha = 1;
}
function dxEditor(x, y, w, h, a) {
  dxBox(x, y, w, h, BLUE, a, '#121e2a');
  ctx.globalAlpha = a; ctx.fillStyle = '#1c2c3e'; ctx.fillRect(x, y, w, fs(2.4)); ctx.globalAlpha = 1;
  dot(x + fs(1.6), y + fs(1.2), fs(.55), RED, a); dot(x + fs(3.2), y + fs(1.2), fs(.55), AMBER, a); dot(x + fs(4.8), y + fs(1.2), fs(.55), GREEN, a);
}

function sPartner(P) {
  const a = win(P, at('partner', 0), at('partner', .2), at('trust', 0), at('trust', .25)); if (a <= 0) return;
  dxBg('#101a26', DEEP);
  dxEditor(cw * .24, chh * .28, cw * .52, chh * .42, a);
  dxCode(cw * .29, chh * .4, 4, BLUE, a, ramp(P, at('partner', .3), at('partner', .8)));
  dxPerson(cw * .36, chh * .88, fs(2.4), PALE, a);
  dxPerson(cw * .64, chh * .88, fs(2.4), BLUE, a);
  text('YOU', cw * .36, chh * .95, { size: 2.5, align: 'center', fill: PALE, a });
  text('AI', cw * .64, chh * .95, { size: 2.5, align: 'center', fill: BLUE, a });
  text('PAIR PROGRAMMER, NOT AUTOCOMPLETE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  chip('A COLLABORATOR', fs(3), fs(4.5), { size: 3, a });
}
function sTrust(P) {
  const a = win(P, at('trust', 0), at('trust', .25), at('relevant', 0), at('relevant', .25)); if (a <= 0) return;
  dxBg('#101820', DEEP);
  const fill = ramp(P, at('trust', .2), at('trust', .9));
  dxBox(cw * .2, chh * .44, cw * .6, chh * .14, GREEN, a, '#16242f');
  ctx.globalAlpha = a; ctx.fillStyle = GREEN; ctx.fillRect(cw * .2, chh * .44, cw * .6 * fill, chh * .14); ctx.globalAlpha = 1;
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('trust', .3 + i * .09), at('trust', .42 + i * .09)); if (t <= 0) continue;
    dot(cw * (.24 + i * .1), chh * .66, fs(1), GREEN, a * t);
  }
  text('TRUST, EARNED SLOWLY', cw / 2, chh * .3, { size: 3.2, align: 'center', fill: PALE, a });
  text('LOST QUICKLY', cw / 2, chh * .78, { size: 2.7, align: 'center', fill: RED, a });
  chip('TRUST IS THE FOUNDATION', fs(3), fs(4.5), { size: 3, a });
}
function sRelevant(P) {
  const a = win(P, at('relevant', 0), at('relevant', .25), at('small', 0), at('small', .25)); if (a <= 0) return;
  dxBg('#101a26', DEEP);
  dxEditor(cw * .2, chh * .26, cw * .6, chh * .46, a);
  dxCode(cw * .25, chh * .36, 3, GREY, a, 1);
  const lock = ramp(P, at('relevant', .3), at('relevant', .75));
  ctx.globalAlpha = a * lock; ctx.fillStyle = '#1a2b1e'; ctx.fillRect(cw * .25, chh * .52, cw * .4, fs(1.6)); ctx.globalAlpha = 1;
  dxCode(cw * .25, chh * .55, 1, GREEN, a * lock, 1);
  ring(cw * .7, chh * .55, fs(2.6), GREEN, 2.5, a * lock);
  ctx.globalAlpha = a * lock; ctx.strokeStyle = GREEN; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(cw * .7 - fs(1.2), chh * .55); ctx.lineTo(cw * .7 - fs(.2), chh * .55 + fs(1)); ctx.lineTo(cw * .7 + fs(1.4), chh * .55 - fs(1.2)); ctx.stroke(); ctx.globalAlpha = 1;
  text('FITS THIS CODE, HERE, NOW', cw / 2, chh * .84, { size: 2.9, align: 'center', fill: PALE, a });
  chip('CONTEXTUALLY RELEVANT', fs(3), fs(4.5), { size: 3, a });
}
function sSmall(P) {
  const a = win(P, at('small', 0), at('small', .25), at('explain', 0), at('explain', .25)); if (a <= 0) return;
  dxBg('#101820', DEEP);
  const grow = ramp(P, at('small', .2), at('small', .85));
  dxBox(cw * .18, chh * .3, cw * .28, chh * .4, RED, a * .6, '#241a1e');
  dxCode(cw * .21, chh * .36, 6, RED, a * .6, 1);
  text('REWRITE?', cw * .32, chh * .78, { size: 2.6, align: 'center', fill: RED, a: a * .7 });
  dxBox(cw * .56, chh * .3, cw * .28, chh * .4, GREEN, a, '#1a2b1e');
  dxCode(cw * .59, chh * .36, 5, GREY, a, 1);
  ctx.globalAlpha = a; ctx.fillStyle = GREEN; ctx.fillRect(cw * .59, chh * .36 + 5 * fs(1.4) * grow, fs(6), fs(.7)); ctx.globalAlpha = 1;
  text('ONE SMALL STEP', cw * .7, chh * .78, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('INCREMENTAL, NOT SUDDEN', fs(3), fs(4.5), { size: 3, a });
}
function sExplain(P) {
  const a = win(P, at('explain', 0), at('explain', .25), at('reliable', 0), at('reliable', .25)); if (a <= 0) return;
  dxBg('#101a26', DEEP);
  dxEditor(cw * .16, chh * .3, cw * .44, chh * .38, a);
  dxCode(cw * .2, chh * .4, 3, BLUE, a, 1);
  const show = ramp(P, at('explain', .3), at('explain', .75));
  dxBox(cw * .64, chh * .3, cw * .26, chh * .38, AMBER, a * show, '#241f16');
  text('WHY?', cw * .77, chh * .4, { size: 3, align: 'center', fill: AMBER, a: a * show });
  dxCode(cw * .68, chh * .46, 3, AMBER, a * show, show);
  ctx.globalAlpha = a * show; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath();
  ctx.moveTo(cw * .6, chh * .49); ctx.lineTo(cw * .64, chh * .49); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('RATIONALE BUILDS CALIBRATED TRUST', cw / 2, chh * .82, { size: 2.7, align: 'center', fill: PALE, a });
  chip('EXPLAIN THE WHY', fs(3), fs(4.5), { size: 3, a });
}
function sReliable(P) {
  const a = win(P, at('reliable', 0), at('reliable', .25), at('familiarity', 0), at('familiarity', .25)); if (a <= 0) return;
  dxBg('#101820', DEEP);
  const draw = ramp(P, at('reliable', .2), at('reliable', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  const x0 = cw * .14, x1 = cw * (.14 + .72 * draw), y = chh * .48;
  ctx.moveTo(x0, y);
  for (let i = 0; i < 6; i++) {
    const sx = x0 + (x1 - x0) * (i / 6);
    ctx.lineTo(sx, y); ctx.lineTo(sx + fs(1.4), y - fs(3)); ctx.lineTo(sx + fs(2.8), y + fs(2)); ctx.lineTo(sx + fs(4), y);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('PREDICTABLE BEATS BRILLIANT', cw / 2, chh * .24, { size: 3, align: 'center', fill: PALE, a });
  text('FLAKY BREAKS TRUST', cw / 2, chh * .72, { size: 2.7, align: 'center', fill: RED, a });
  chip('RELIABLE, EVERY TIME', fs(3), fs(4.5), { size: 3, a });
}
function sFamiliarity(P) {
  const a = win(P, at('familiarity', 0), at('familiarity', .25), at('onboarding', 0), at('onboarding', .25)); if (a <= 0) return;
  dxBg('#16121e', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c2438'; ctx.beginPath(); ctx.arc(cw * .5, chh * .48, fs(9), 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  const learn = ramp(P, at('familiarity', .25), at('familiarity', .85));
  const cols = [BLUE, GREEN, AMBER, BLUE, GREEN];
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('familiarity', .3 + i * .1), at('familiarity', .45 + i * .1)); if (t <= 0) continue;
    const ang = i * 2.4, r = fs(2 + (i % 3) * 1.8);
    dot(cw * .5 + Math.cos(ang) * r, chh * .48 + Math.sin(ang) * r * .8, fs(1), cols[i], a * t);
  }
  ring(cw * .5, chh * .48, fs(9), BLUE, 2, a * learn * .8);
  text('A MENTAL MODEL, BUILT BY USE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: PALE, a });
  text('STRENGTHS AND LIMITS', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: GREY, a });
  chip('FAMILIARITY TAKES TIME', fs(3), fs(4.5), { size: 3, a });
}
function sOnboarding(P) {
  const a = win(P, at('onboarding', 0), at('onboarding', .25), at('customize', 0), at('customize', .25)); if (a <= 0) return;
  dxBg('#101a26', DEEP);
  dxBox(cw * .2, chh * .24, cw * .6, chh * .52, BLUE, a, '#16242f');
  text('HOW TO COLLABORATE', cw * .5, chh * .33, { size: 2.9, align: 'center', fill: BLUE, a });
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('onboarding', .3 + i * .13), at('onboarding', .45 + i * .13)); if (t <= 0) continue;
    const y = chh * (.42 + i * .1);
    dot(cw * .28, y, fs(.8), i === 1 ? AMBER : GREEN, a * t);
    ctx.globalAlpha = a * t; ctx.fillStyle = GREY; ctx.fillRect(cw * .33, y - fs(.35), cw * .36, fs(.7)); ctx.globalAlpha = 1;
  }
  text('CAN DO · CANNOT DO · HOW IT LEARNS', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: PALE, a });
  chip('ONBOARDING GUIDANCE', fs(3), fs(4.5), { size: 3, a });
}
function sCustomize(P) {
  const a = win(P, at('customize', 0), at('customize', .25), at('control', 0), at('control', .25)); if (a <= 0) return;
  dxBg('#101820', DEEP);
  const tune = ramp(P, at('customize', .2), at('customize', .85));
  const labels = ['VERBOSE', 'CREATIVE', 'PROACTIVE'], starts = [.3, .6, .2], ends = [.65, .35, .55];
  for (let i = 0; i < 3; i++) {
    const y = chh * (.36 + i * .15);
    text(labels[i], cw * .2, y - fs(1.2), { size: 2.4, align: 'left', fill: GREY, a });
    ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .2, y, cw * .6, fs(.8)); ctx.globalAlpha = 1;
    dot(cw * (.2 + .6 * lerp(starts[i], ends[i], tune)), y + fs(.4), fs(1.4), BLUE, a);
  }
  text('TUNED TO YOUR WORKFLOW', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('CO-LEARNING, OVER TIME', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: GREY, a });
  chip('CUSTOMIZATION BUILDS FAMILIARITY', fs(3), fs(4.5), { size: 3, a });
}
function sControl(P) {
  const a = win(P, at('control', 0), at('control', .25), at('equals', 0), at('equals', .25)); if (a <= 0) return;
  dxBg('#101a26', DEEP);
  dxEditor(cw * .24, chh * .22, cw * .52, chh * .3, a);
  dxCode(cw * .29, chh * .32, 2, BLUE, a, 1);
  const btns = [['ACCEPT', GREEN], ['IGNORE', GREY], ['MODIFY', AMBER], ['REVERT', RED]];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('control', .3 + i * .12), at('control', .45 + i * .12)); if (t <= 0) continue;
    const x = cw * (.12 + i * .2);
    dxBox(x, chh * .62, cw * .17, chh * .1, btns[i][1], a * t, '#16242f');
    text(btns[i][0], x + cw * .085, chh * .685, { size: 2.4, align: 'center', fill: btns[i][1], a: a * t });
  }
  dxPerson(cw * .5, chh * .88, fs(2), PALE, a);
  text('YOUR HAND ON THE SWITCH', cw / 2, chh * .12, { size: 3, align: 'center', fill: PALE, a });
  chip('CONTROL STAYS WITH YOU', fs(3), fs(4.5), { size: 3, a });
}
function sEquals(P) {
  const a = win(P, at('equals', 0), at('equals', .25), at('augment', 0), at('augment', .25)); if (a <= 0) return;
  dxBg('#101820', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .16, chh * .72, cw * .68, chh * .04); ctx.globalAlpha = 1;
  dxPerson(cw * .36, chh * .7, fs(2.8), PALE, a);
  dxPerson(cw * .64, chh * .7, fs(2.8), BLUE, a);
  dxBox(cw * .44, chh * .4, cw * .12, chh * .16, PALE, a, '#16242f');
  text('=', cw * .5, chh * .515, { size: 4, align: 'center', fill: PALE, a });
  text('COLLABORATION BETWEEN EQUALS', cw / 2, chh * .22, { size: 2.9, align: 'center', fill: PALE, a });
  text('NOT A SUPERIOR', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: GREY, a });
  chip('TEAMWORK, NOT HIERARCHY', fs(3), fs(4.5), { size: 3, a });
}
function sAugment(P) {
  const a = ramp(P, at('augment', 0), at('augment', .3)); if (a <= 0) return;
  dxBg('#0e1a14', DEEP);
  const rise = ramp(P, at('augment', .15), at('augment', .7));
  dxEditor(cw * .28, chh * (.62 - .24 * rise), cw * .44, chh * .32, a);
  dxCode(cw * .32, chh * (.62 - .24 * rise) + fs(4), 3, GREEN, a, rise);
  dxPerson(cw * .5, chh * .92, fs(2.6), PALE, a);
  dot(cw * .5, chh * .92 - fs(7.5) * rise, fs(1.4), GREEN, a * rise);
  text('AUGMENT, DO NOT AUTOMATE AWAY', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#f2e8cf', a });
  text('TRUST · FAMILIARITY · CONTROL', cw / 2, chh * .22, { size: 2.7, align: 'center', fill: GREY, a });
}

scrollStory(P => {
  sPartner(P); sTrust(P); sRelevant(P); sSmall(P); sExplain(P); sReliable(P);
  sFamiliarity(P); sOnboarding(P); sCustomize(P); sControl(P); sEquals(P); sAugment(P);
  paperTop(.6);
});
