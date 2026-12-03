/* story.js — Developer Experience, chapter 7 "DX Maturity Levels": one scene per step, drawn from P alone. */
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
function dxLadder(upto, a, highlight) {
  const labels = ['SUFFERING', 'UNDERSTANDING', 'APPLYING', 'PIONEERING'];
  const cols = [RED, AMBER, BLUE, GREEN];
  for (let i = 0; i < 4; i++) {
    if (i >= upto) continue;
    const y = chh * (.78 - i * .16);
    const on = highlight === i;
    dxBox(cw * .24, y, cw * .52, chh * .11, cols[i], a * (on ? 1 : .45), on ? '#16242f' : null);
    text((i + 1) + ' · ' + labels[i], cw * .5, y + chh * .07, { size: 2.7, align: 'center', fill: on ? cols[i] : GREY, a: a * (on ? 1 : .6) });
  }
}

function sMirror(P) {
  const a = win(P, at('mirror', 0), at('mirror', .2), at('suffering', 0), at('suffering', .25)); if (a <= 0) return;
  dxBg('#101a26', DEEP);
  dxLadder(1 + Math.round(ramp(P, at('mirror', .2), at('mirror', .85)) * 3), a, -1);
  text('WHERE ARE WE?', cw / 2, chh * .14, { size: 3.3, align: 'center', fill: PALE, a });
  text('AND WHAT IS NEXT?', cw / 2, chh * .22, { size: 2.7, align: 'center', fill: GREY, a });
  chip('THE MATURITY MIRROR', fs(3), fs(4.5), { size: 3, a });
}
function sSuffering(P) {
  const a = win(P, at('suffering', 0), at('suffering', .25), at('adoption', 0), at('adoption', .25)); if (a <= 0) return;
  dxBg('#1a1216', DEEP);
  dxLadder(4, a * .35, 0);
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .18, chh * .4); ctx.lineTo(cw * .82, chh * .4); ctx.stroke(); ctx.globalAlpha = 1;
  text('USAGE: FLAT', cw / 2, chh * .32, { size: 3, align: 'center', fill: RED, a });
  text('THE TOOL NEVER TAKES OFF', cw / 2, chh * .52, { size: 2.8, align: 'center', fill: PALE, a });
  chip('1 · SUFFERING', fs(3), fs(4.5), { size: 3, a });
}
function sAdoption(P) {
  const a = win(P, at('adoption', 0), at('adoption', .25), at('realizing', 0), at('realizing', .25)); if (a <= 0) return;
  dxBg('#1a1216', DEEP);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('adoption', .25 + i * .13), at('adoption', .42 + i * .13)); if (t <= 0) continue;
    const x = cw * (.16 + (i % 2) * .34), y = chh * (.3 + Math.floor(i / 2) * .22);
    dxBox(x, y, cw * .3, chh * .14, RED, a * t, '#241a1e');
    dxCode(x + fs(2), y + fs(2), 2, RED, a * t, 1);
  }
  dxPerson(cw * .5, chh * .88, fs(2.2), GREY, a);
  text('LOW ADOPTION · NEGATIVE FORUMS', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: RED, a });
  chip('THE SYMPTOMS', fs(3), fs(4.5), { size: 3, a });
}
function sRealizing(P) {
  const a = win(P, at('realizing', 0), at('realizing', .25), at('applying', 0), at('applying', .25)); if (a <= 0) return;
  dxBg('#1a1610', DEEP);
  dxLadder(4, a * .35, 1);
  const glow = ramp(P, at('realizing', .25), at('realizing', .8));
  dot(cw * .5, chh * .36, fs(3.4), AMBER, a * (.4 + .6 * glow));
  ring(cw * .5, chh * .36, fs(5.5), AMBER, 2, a * glow * .7);
  dxPerson(cw * .36, chh * .6, fs(2), PALE, a); dxPerson(cw * .64, chh * .6, fs(2), PALE, a);
  text('DX MATTERS — LET US LEARN IT', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  chip('2 · UNDERSTANDING', fs(3), fs(4.5), { size: 3, a });
}
function sApplying(P) {
  const a = win(P, at('applying', 0), at('applying', .25), at('tracking', 0), at('tracking', .25)); if (a <= 0) return;
  dxBg('#101a26', DEEP);
  dxLadder(4, a * .35, 2);
  dxBox(cw * .3, chh * .3, cw * .4, chh * .3, BLUE, a, '#16242f');
  dxCode(cw * .34, chh * .36, 4, BLUE, a, ramp(P, at('applying', .3), at('applying', .8)));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .58, chh * .5); ctx.lineTo(cw * .62, chh * .55); ctx.lineTo(cw * .7, chh * .42); ctx.stroke(); ctx.globalAlpha = 1;
  text('PRINCIPLES → TOOLS', cw / 2, chh * .7, { size: 3, align: 'center', fill: PALE, a });
  chip('3 · APPLYING', fs(3), fs(4.5), { size: 3, a });
}
function sTracking(P) {
  const a = win(P, at('tracking', 0), at('tracking', .25), at('needs', 0), at('needs', .25)); if (a <= 0) return;
  dxBg('#101820', DEEP);
  dxBox(cw * .14, chh * .28, cw * .72, chh * .44, BLUE, a, '#16242f');
  const grow = ramp(P, at('tracking', .25), at('tracking', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = BLUE; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .2, chh * .6);
  ctx.quadraticCurveTo(cw * .38, chh * .36, cw * (.2 + .56 * grow), chh * (.6 - .12 * grow));
  ctx.stroke(); ctx.globalAlpha = 1;
  const stages = ['DISCOVER', 'LEARN', 'BUILD', 'SCALE'];
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('tracking', .3 + i * .13), at('tracking', .45 + i * .13)); if (t <= 0) continue;
    const x = cw * (.22 + i * .18);
    dot(x, chh * (.6 - i * .04), fs(1.5), BLUE, a * t);
    text(stages[i], x, chh * .68, { size: 2.2, align: 'center', fill: GREY, a: a * t });
  }
  text('JOURNEYS, MAPPED', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  chip('TRACK THE JOURNEY', fs(3), fs(4.5), { size: 3, a });
}
function sNeeds(P) {
  const a = win(P, at('needs', 0), at('needs', .25), at('pioneering', 0), at('pioneering', .25)); if (a <= 0) return;
  dxBg('#101a26', DEEP);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('needs', .25 + i * .15), at('needs', .42 + i * .15)); if (t <= 0) continue;
    const x = cw * (.16 + i * .24);
    dxBox(x, chh * .36, cw * .2, chh * .28, i === 1 ? AMBER : BLUE, a * t, '#16242f');
    dxPerson(x + cw * .1, chh * .6, fs(1.5), PALE, a * t);
    dxCode(x + fs(1.6), chh * .4, 2, i === 1 ? AMBER : BLUE, a * t, 1);
  }
  text('NEEDS · DESIRES · ISSUES', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('NAMED, THEN FIXED IN THE PRODUCT', cw / 2, chh * .78, { size: 2.7, align: 'center', fill: GREY, a });
  chip('LISTEN, THEN BUILD', fs(3), fs(4.5), { size: 3, a });
}
function sPioneering(P) {
  const a = win(P, at('pioneering', 0), at('pioneering', .25), at('sharing', 0), at('sharing', .25)); if (a <= 0) return;
  dxBg('#0e1a14', DEEP);
  dxLadder(4, a * .35, 3);
  const out = ramp(P, at('pioneering', .25), at('pioneering', .85));
  dot(cw * .5, chh * .36, fs(2.4), GREEN, a);
  for (let i = 0; i < 6; i++) {
    const ang = i * 1.05 + .4, r = fs(5 + 6 * out);
    dot(cw * .5 + Math.cos(ang) * r, chh * .36 + Math.sin(ang) * r * .7, fs(1.1), GREEN, a * out);
  }
  text('INSIGHTS, SHARED OUTWARD', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  chip('4 · PIONEERING', fs(3), fs(4.5), { size: 3, a });
}
function sSharing(P) {
  const a = win(P, at('sharing', 0), at('sharing', .25), at('stripe', 0), at('stripe', .25)); if (a <= 0) return;
  dxBg('#0e1a14', DEEP);
  const grow = ramp(P, at('sharing', .2), at('sharing', .85));
  ring(cw * .5, chh * .5, fs(6 + 4 * grow), GREEN, 2, a * .6);
  const n = 3 + Math.round(grow * 7);
  for (let i = 0; i < n; i++) {
    const ang = i * 2.4, r = fs(4 + (i % 3) * 3);
    dxPerson(cw * .5 + Math.cos(ang) * r, chh * .5 + Math.sin(ang) * r * .8 + fs(1.8), fs(1.3), i % 2 ? GREEN : PALE, a);
  }
  text('CONTENT · INSIGHTS · COMMUNITY', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: PALE, a });
  text('KNOWN FOR SOMETHING OUTSTANDING', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: GREEN, a });
  chip('GENEROSITY, AT SCALE', fs(3), fs(4.5), { size: 3, a });
}
function sStripe(P) {
  const a = ramp(P, at('stripe', 0), at('stripe', .3)); if (a <= 0) return;
  dxBg('#101a26', DEEP);
  dxBox(cw * .18, chh * .26, cw * .64, chh * .48, BLUE, a, '#16242f');
  text('DOCS', cw * .22, chh * .33, { size: 2.6, align: 'left', fill: GREY, a });
  dxCode(cw * .22, chh * .38, 3, GREY, a, 1);
  const fill = ramp(P, at('stripe', .3), at('stripe', .8));
  dxBox(cw * .22, chh * .56, cw * .44, chh * .1, GREEN, a, '#1a2b1e');
  text('YOUR API KEY', cw * .44, chh * .625, { size: 2.6, align: 'center', fill: GREEN, a: a * fill });
  text('COPY', cw * .72, chh * .625, { size: 2.4, align: 'center', fill: PALE, a: a * fill });
  text('CONTEXTUAL, READY TO PASTE', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: PALE, a });
  chip('THE PIONEER EXAMPLE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sMirror(P); sSuffering(P); sAdoption(P); sRealizing(P); sApplying(P);
  sTracking(P); sNeeds(P); sPioneering(P); sSharing(P); sStripe(P);
  paperTop(.6);
});
