/* story.js — The Punishment of Gaza, "5. Who Started It?": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function pgBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function pgBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function pgSkyline(y, col, a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 9; i++) {
    const w = cw * (.07 + r() * .05), h = chh * (.1 + r() * .22);
    pgBox(cw * (.04 + i * .105), y - h, w, h, col, a);
  }
}

function sSlogan(P) {
  const a = win(P, at('slogan', 0), at('slogan', .25), at('rules', 0), at('rules', .25)); if (a <= 0) return;
  pgBg('#3a2f28', DEEP);
  pgSkyline(chh * .8, '#241a14', a, 7);
  const arc = ramp(P, at('slogan', .25), at('slogan', .85));
  const rx = cw * (.12 + .6 * arc), ry = chh * (.72 - .55 * arc * (1 - arc) * 2);
  dot(rx, ry, fs(1.1), '#e8b34b', a);
  pgLine(cw * .12, chh * .72, rx, ry, '#e8b34b', a * .5, 1.5);
  text('"WE LEFT GAZA AND THEY ARE FIRING QASSAMS"', cw / 2, chh * .24, { size: 2.7, align: 'center', fill: PALE, a });
  text('THE PREVAILING VIEW', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('JULY 9, 2006', fs(3), fs(4.5), { size: 3, a });
}
function sRules(P) {
  const a = win(P, at('rules', 0), at('rules', .25), at('question', 0), at('question', .25)); if (a <= 0) return;
  pgBg('#4a3a30', DEEP);
  const tilt = ramp(P, at('rules', .2), at('rules', .8)) * .16;
  const cx = cw * .5, cy = chh * .38;
  pgLine(cx, cy - chh * .18, cx, cy + chh * .3, PALE, a, 3);
  pgLine(cx - cw * .28, cy - chh * .18 - tilt * chh, cx + cw * .28, cy - chh * .18 + tilt * chh, PALE, a, 3);
  pgLine(cx - cw * .28, cy - chh * .18 - tilt * chh, cx - cw * .34, cy + chh * .02 - tilt * chh, PALE, a * .8, 2);
  pgLine(cx - cw * .28, cy - chh * .18 - tilt * chh, cx - cw * .22, cy + chh * .02 - tilt * chh, PALE, a * .8, 2);
  pgBox(cx - cw * .37, cy + chh * .02 - tilt * chh, cw * .18, fs(1.2), TERRA, a);
  pgLine(cx + cw * .28, cy - chh * .18 + tilt * chh, cx + cw * .22, cy + chh * .02 + tilt * chh, PALE, a * .8, 2);
  pgLine(cx + cw * .28, cy - chh * .18 + tilt * chh, cx + cw * .34, cy + chh * .02 + tilt * chh, PALE, a * .8, 2);
  pgBox(cx + cw * .19, cy + chh * .02 + tilt * chh, cw * .18, fs(1.2), STONE, a);
  text('A BOMBED UNIVERSITY: ALL RIGHT', cx - cw * .28, chh * .84, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  text('A QASSAM: "ESCALATION"', cx + cw * .28, chh * .84, { size: 2.5, align: 'center', fill: PALE, a });
  chip('THE RULES', fs(3), fs(4.5), { size: 3, a });
}
function sQuestion(P) {
  const a = win(P, at('question', 0), at('question', .25), at('cage', 0), at('cage', .25)); if (a <= 0) return;
  pgBg('#2e2620', DEEP);
  pgFigure(cw * .38, chh * .78, fs(2.8), TERRA, a);
  pgFigure(cw * .62, chh * .78, fs(2.8), OLIVE, a);
  const grow = ramp(P, at('question', .2), at('question', .8));
  text('?', cw * .5, chh * .42, { size: 5 + 5 * grow, align: 'center', fill: '#e8b34b', a });
  text('WHO REALLY STARTED IT?', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('AND HAS ISRAEL "LEFT GAZA"?', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('A SCHOOLYARD FIGHT?', fs(3), fs(4.5), { size: 3, a });
}
function sCage(P) {
  const a = win(P, at('cage', 0), at('cage', .25), at('promises', 0), at('promises', .25)); if (a <= 0) return;
  pgBg('#1d2a33', DEEP);
  pgBox(0, chh * .78, cw, chh * .22, SKYBLUE, a * .35);
  const bars = ramp(P, at('cage', .2), at('cage', .85));
  for (let i = 0; i < 8; i++) {
    const t = clamp(bars * 1.6 - i * .08, 0, 1); if (t <= 0) continue;
    pgBox(cw * (.14 + i * .1), chh * .3, fs(1), chh * .5 * t, STONE, a * t);
  }
  pgBox(cw * .12, chh * .28, cw * .76, fs(1.4), STONE, a);
  pgFigure(cw * .4, chh * .78, fs(2.2), PALE, a);
  pgFigure(cw * .58, chh * .78, fs(1.8), PALE, a * .85);
  text('SEA · AIR · LAND — CLOSED', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('LOCKED THE CAGE, THREW AWAY THE KEYS', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE DISENGAGEMENT', fs(3), fs(4.5), { size: 3, a });
}
function sPromises(P) {
  const a = win(P, at('promises', 0), at('promises', .25), at('elections', 0), at('elections', .25)); if (a <= 0) return;
  pgBg('#3a2f28', DEEP);
  const road = ramp(P, at('promises', .2), at('promises', .6));
  pgLine(cw * .12, chh * .62, cw * (.12 + .3 * road), chh * .62, PALE, a, 5);
  pgLine(cw * .6, chh * .62, cw * .88, chh * .62, PALE, a * .35, 5);
  pgBox(cw * .44, chh * .42, cw * .12, chh * .4, TERRA, a);
  pgLine(cw * .44, chh * .42, cw * .56, chh * .82, RED, a, 4);
  pgLine(cw * .56, chh * .42, cw * .44, chh * .82, RED, a, 4);
  text('SAFE PASSAGE — PROMISED', cw / 2, chh * .22, { size: 2.9, align: 'center', fill: PALE, a });
  text('PRISONERS — PROMISED · NEITHER KEPT', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('BROKEN PROMISES', fs(3), fs(4.5), { size: 3, a });
}
function sElections(P) {
  const a = win(P, at('elections', 0), at('elections', .25), at('quiet', 0), at('quiet', .25)); if (a <= 0) return;
  pgBg('#33302a', DEEP);
  const bx = cw * .32, by = chh * .42, bw = cw * .36, bh = chh * .34;
  pgBox(bx, by, bw, bh, '#8a6f4d', a);
  pgBox(bx + bw * .3, by - fs(1), bw * .4, fs(1.2), DEEP, a);
  const drop = ramp(P, at('elections', .25), at('elections', .7));
  pgBox(bx + bw * .36, by - fs(7) + fs(6) * drop, bw * .28, fs(6), PALE, a);
  const slash = ramp(P, at('elections', .6), at('elections', .95));
  pgLine(bx - cw * .04, by + bh + fs(2), bx - cw * .04 + (bw + cw * .08) * slash, by - fs(2) + (bh + fs(4)) * (1 - slash), RED, a * slash, 5);
  text('DEMOCRATIC ELECTIONS — SUPPORTED', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('THEN: BOYCOTTED, FUNDS CONFISCATED', cw / 2, chh * .92, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE ELECTED LEADERSHIP', fs(3), fs(4.5), { size: 3, a });
}
function sQuiet(P) {
  const a = win(P, at('quiet', 0), at('quiet', .25), at('arsenal', 0), at('arsenal', .25)); if (a <= 0) return;
  pgBg('#2a2d26', DEEP);
  const fade = ramp(P, at('quiet', .3), at('quiet', .95));
  text('GAZA', cw / 2, chh * .5, { size: 7, align: 'center', fill: PALE, a: a * (1 - fade * .85) });
  pgSkyline(chh * .86, '#1c1e18', a, 11);
  text('WHAT IF THEY HAD STAYED QUIET?', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: PALE, a });
  text('THEIR CASE WOULD HAVE DISAPPEARED', cw / 2, chh * .94, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('TWENTY QUIET YEARS', fs(3), fs(4.5), { size: 3, a });
}
function sArsenal(P) {
  const a = win(P, at('arsenal', 0), at('arsenal', .25), at('westarted', 0), at('westarted', .25)); if (a <= 0) return;
  pgBg('#3d2c22', DEEP);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('arsenal', .15 + i * .1), at('arsenal', .3 + i * .1)); if (t <= 0) continue;
    pgBox(cw * (.08 + i * .09), chh * .66, cw * .06, chh * .12 * t, PALE, a * t);
    pgBox(cw * (.08 + i * .09) - fs(.5), chh * .66 - fs(1.2) * t, cw * .06 + fs(1), fs(1.2), TERRA, a * t);
  }
  const boom = ramp(P, at('arsenal', .5), at('arsenal', .9));
  dot(cw * .78, chh * .55, fs(1 + 3.5 * boom), '#e8b34b', a * boom);
  dot(cw * .78, chh * .55, fs(6 * boom), '#e07b2e', a * boom * .35);
  pgBox(cw * .68, chh * .7, cw * .2, chh * .12, '#4a5058', a);
  text('UNDER COVER OF QUIET: SETTLEMENTS', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: PALE, a });
  text('PETTY ARMS vs. AN ENORMOUS ARSENAL', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: '#e8b34b', a });
  chip('THE RESPONSE', fs(3), fs(4.5), { size: 3, a });
}
function sWeStarted(P) {
  const a = win(P, at('westarted', 0), at('westarted', .25), at('verdict', 0), at('verdict', .25)); if (a <= 0) return;
  pgBg('#241a14', DEEP);
  const rise = ramp(P, at('westarted', .2), at('westarted', .85));
  text('WE STARTED IT', cw / 2, chh * (.62 - .2 * rise), { size: 4.5, align: 'center', fill: '#e8b34b', a });
  pgLine(cw * .3, chh * .68, cw * (.3 + .4 * rise), chh * .68, TERRA, a, 3);
  text('WITH THE OCCUPATION', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('"WHO FIRED FIRST" IS AN EVASION', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: PALE, a });
  chip('THE FIRST VIOLENCE', fs(3), fs(4.5), { size: 3, a });
}
function sVerdict(P) {
  const a = ramp(P, at('verdict', 0), at('verdict', .3)); if (a <= 0) return;
  pgBg('#2e2620', DEEP);
  const arc = ramp(P, at('verdict', .25), at('verdict', .9));
  const rx = cw * (.15 + .55 * arc), ry = chh * (.7 - .5 * arc * (1 - arc) * 2);
  dot(rx, ry, fs(1.2), '#e8b34b', a);
  pgLine(cw * .15, chh * .7, rx, ry, '#e8b34b', a * .5, 1.5);
  pgSkyline(chh * .84, '#1a120c', a, 5);
  text('WE ONLY SEE THE QASSAMS', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('THEY DID NOT START IT · JUSTICE IS NOT WITH US', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('THE VERDICT', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sSlogan(P); sRules(P); sQuestion(P); sCage(P); sPromises(P);
  sElections(P); sQuiet(P); sArsenal(P); sWeStarted(P); sVerdict(P);
  paperTop(.6);
});
