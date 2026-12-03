/* story.js — Basic Internet Security, chapter 17 "What Is Tor?": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#0e1620', DEEP = '#0a1016', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function node(x, y, r, col, a) { dot(x, y, r, col, a); ring(x, y, r * 1.7, col, 1.5, a * .5); }
function link(x1, y1, x2, y2, col, a, dash) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1.6;
  if (dash) ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
}
function envelope(x, y, w, col, a) {
  const h = w * .62;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x, y + h * .1); ctx.lineTo(x + w / 2, y - h / 2); ctx.stroke();
  ctx.globalAlpha = 1;
}
function onion(x, y, r, layers, a) {
  for (let i = layers; i >= 1; i--) ring(x, y, r * i / layers, GLOW, 2, a * (.35 + .6 * (1 - i / layers)));
  dot(x, y, r * .22, PALE, a);
}
function relayChain(P, key, a, glowIdx) {
  const pts = [[.18, .55], [.38, .42], [.58, .55], [.78, .42]];
  pts.forEach((p, i) => {
    if (i) link(cw * pts[i - 1][0], chh * pts[i - 1][1], cw * p[0], chh * p[1], GREY, a * .8);
    node(cw * p[0], chh * p[1], fs(1.3), i === glowIdx ? GREEN : GLOW, a);
  });
  const t = ramp(P, at(key, .2), at(key, .85));
  const seg = Math.min(2, Math.floor(t * 3)), f = t * 3 - seg;
  const x = cw * lerp(pts[seg][0], pts[seg + 1][0], f), y = chh * lerp(pts[seg][1], pts[seg + 1][1], f);
  onion(x, y, fs(2.6), 3 - seg, a);
  return pts;
}

function sLayers(P) {
  const a = win(P, at('layers', 0), at('layers', .2), at('trace', 0), at('trace', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  relayChain(P, 'layers', a, -1);
  figure(cw * .18, chh * .82, fs(2.4), PALE, a);
  text('EACH SERVER PEELS ONE LAYER', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('AND DELETES THE SENDER BEFORE IT', cw / 2, chh * .3, { size: 2.6, align: 'center', fill: GREY, a });
  chip('WRAPPED IN LAYERS', fs(3), fs(4.5), { size: 3, a });
}
function sTrace(P) {
  const a = win(P, at('trace', 0), at('trace', .25), at('freedom', 0), at('freedom', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  relayChain(P, 'trace', a, -1);
  const fade = 1 - ramp(P, at('trace', .3), at('trace', .85));
  link(cw * .78, chh * .42, cw * .18, chh * .82, RED, a * fade, true);
  text('HARD TO TRACE BACK', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('VISITS · POSTS · MESSAGES', cw / 2, chh * .3, { size: 2.6, align: 'center', fill: GREY, a });
  chip('OPEN SOURCE · FREE TO USE', fs(3), fs(4.5), { size: 3, a });
}
function sFreedom(P) {
  const a = win(P, at('freedom', 0), at('freedom', .25), at('boundaries', 0), at('boundaries', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  const cx = cw * .5, cy = chh * .5;
  [[.2, .3], [.8, .3], [.2, .7], [.8, .7]].forEach(p => node(cw * p[0], chh * p[1], fs(1.2), GLOW, a * .8));
  figure(cx, cy + fs(3), fs(3), PALE, a);
  const sh = ramp(P, at('freedom', .25), at('freedom', .8));
  ring(cx, cy, fs(7), GREEN, 3, a * sh);
  text('FREEDOM · PRIVACY', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('CONFIDENTIAL BUSINESS', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('WHY TOR EXISTS', fs(3), fs(4.5), { size: 3, a });
}
function sBoundaries(P) {
  const a = win(P, at('boundaries', 0), at('boundaries', .25), at('exit', 0), at('exit', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  relayChain(P, 'boundaries', a, -1);
  const watch = ramp(P, at('boundaries', .3), at('boundaries', .8));
  [[.18, .55], [.78, .42]].forEach(p => {
    dot(cw * p[0], chh * p[1] - fs(4), fs(1.5), RED, a * watch);
    dot(cw * p[0], chh * p[1] - fs(4), fs(.55), DEEP, a * watch);
  });
  link(cw * .18, chh * .55 - fs(4), cw * .78, chh * .42 - fs(4), RED, a * watch * .8, true);
  text('BOTH ENDS WATCHED AT ONCE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('END-TO-END CORRELATION', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: RED, a });
  chip('THE BOUNDARY LIMIT', fs(3), fs(4.5), { size: 3, a });
}
function sExit(P) {
  const a = win(P, at('exit', 0), at('exit', .25), at('bundle', 0), at('bundle', .25)); if (a <= 0) return;
  bg('#1a1410', DEEP);
  const pts = relayChain(P, 'exit', a, 3);
  const open = ramp(P, at('exit', .4), at('exit', .85));
  envelope(cw * .78, chh * .72, fs(7), AMBER, a);
  if (open > 0) {
    ctx.globalAlpha = a * open; ctx.fillStyle = PALE;
    ctx.fillRect(cw * .78 - fs(2.4), chh * .72 - fs(1.6 + 1.2 * open), fs(4.8), fs(3)); ctx.globalAlpha = 1;
  }
  text('THE LAST HOP IS NOT ENCRYPTED', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('USE TLS · WATCH THE CONTENT', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('THE EXIT NODE WARNING', fs(3), fs(4.5), { size: 3, a });
}
function sBundle(P) {
  const a = win(P, at('bundle', 0), at('bundle', .25), at('download', 0), at('download', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const ux = cw * .5, uy = chh * .52;
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(ux - fs(5), uy - fs(1.6), fs(10), fs(3.2));
  ctx.fillStyle = GLOW; ctx.fillRect(ux + fs(5), uy - fs(.9), fs(1.8), fs(1.8)); ctx.globalAlpha = 1;
  onion(ux, uy, fs(1.1), 3, a);
  const plug = ramp(P, at('bundle', .3), at('bundle', .8));
  ctx.globalAlpha = a * plug; ctx.strokeStyle = GREEN; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .78, chh * .34, cw * .14, chh * .3); ctx.globalAlpha = 1;
  text('ANY PC · NO INSTALL', cw * .85, chh * .74, { size: 2.6, align: 'center', fill: GREEN, a: a * plug });
  text('TOR BROWSER BUNDLE', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('PORTABLE ON USB', fs(3), fs(4.5), { size: 3, a });
}
function sDownload(P) {
  const a = win(P, at('download', 0), at('download', .25), at('mirrors', 0), at('mirrors', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const t = ramp(P, at('download', .25), at('download', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .16, chh * .38, cw * .3, chh * .2); ctx.globalAlpha = 1;
  text('13 MB', cw * .31, chh * .47, { size: 3, align: 'center', fill: GLOW, a });
  text('ONE FILE', cw * .31, chh * .54, { size: 2.4, align: 'center', fill: GREY, a });
  for (let i = 0; i < 5; i++) {
    const ti = ramp(P, at('download', .3 + i * .1), at('download', .5 + i * .1)); if (ti <= 0) continue;
    ctx.globalAlpha = a * ti; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * (.56 + i * .07), chh * .38, cw * .055, chh * .2); ctx.globalAlpha = 1;
  }
  text('1.4 MB × 10', cw * .72, chh * .7, { size: 2.6, align: 'center', fill: GLOW, a: a * t });
  text('SPLIT, FOR SLOW LINES', cw * .72, chh * .77, { size: 2.4, align: 'center', fill: GREY, a: a * t });
  chip('TORPROJECT.ORG', fs(3), fs(4.5), { size: 3, a });
}
function sMirrors(P) {
  const a = win(P, at('mirrors', 0), at('mirrors', .25), at('signatures', 0), at('signatures', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  node(cw * .3, chh * .45, fs(1.6), RED, a);
  link(cw * .22, chh * .37, cw * .38, chh * .53, RED, a); link(cw * .38, chh * .37, cw * .22, chh * .53, RED, a);
  text('FILTERED', cw * .3, chh * .62, { size: 2.6, align: 'center', fill: RED, a });
  [[.62, .35], [.78, .5], [.62, .65]].forEach((p, i) => {
    const t = ramp(P, at('mirrors', .3 + i * .15), at('mirrors', .5 + i * .15)); if (t <= 0) return;
    node(cw * p[0], chh * p[1], fs(1.3), GREEN, a * t);
    link(cw * .45, chh * .5, cw * p[0], chh * p[1], GREEN, a * t * .7, true);
  });
  text('SEARCH “TOR MIRRORS”', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ALTERNATIVE ADDRESSES', fs(3), fs(4.5), { size: 3, a });
}
function sSignatures(P) {
  const a = win(P, at('signatures', 0), at('signatures', .25), at('install', 0), at('install', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .3, chh * .36, cw * .26, chh * .28); ctx.globalAlpha = 1;
  text('FILE', cw * .43, chh * .52, { size: 2.6, align: 'center', fill: GREY, a });
  const ok = ramp(P, at('signatures', .35), at('signatures', .8));
  ring(cw * .68, chh * .5, fs(3.4), GREEN, 3, a * ok);
  ctx.globalAlpha = a * ok; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .68 - fs(1.8), chh * .5); ctx.lineTo(cw * .68 - fs(.5), chh * .5 + fs(1.4)); ctx.lineTo(cw * .68 + fs(2), chh * .5 - fs(1.6)); ctx.stroke(); ctx.globalAlpha = 1;
  text('SIGNATURE CHECKED', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('NOT TAMPERED WITH', cw / 2, chh * .8, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('ESPECIALLY FROM A MIRROR', fs(3), fs(4.5), { size: 3, a });
}
function sInstall(P) {
  const a = win(P, at('install', 0), at('install', .25), at('split', 0), at('split', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .24, chh * .3, cw * .52, chh * .34); ctx.globalAlpha = 1;
  text('7-ZIP SELF-EXTRACTING', cw / 2, chh * .38, { size: 2.5, align: 'center', fill: GLOW, a });
  const bar = ramp(P, at('install', .3), at('install', .85));
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .3, chh * .46, cw * .4, chh * .04);
  ctx.fillStyle = GREEN; ctx.fillRect(cw * .3, chh * .46, cw * .4 * bar, chh * .04); ctx.globalAlpha = 1;
  text('FOLDER — OR STRAIGHT TO USB', cw / 2, chh * .58, { size: 2.5, align: 'center', fill: GREY, a });
  text('THEN DELETE THE .EXE', cw / 2, chh * .78, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('EXTRACT', fs(3), fs(4.5), { size: 3, a });
}
function sSplit(P) {
  const a = win(P, at('split', 0), at('split', .25), at('launch', 0), at('launch', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const gather = ramp(P, at('split', .3), at('split', .85));
  for (let i = 0; i < 10; i++) {
    const sx = cw * (.12 + (i % 5) * .09), sy = chh * (.34 + Math.floor(i / 5) * .14);
    const x = lerp(sx, cw * .66, gather), y = lerp(sy, chh * .48, gather);
    ctx.globalAlpha = a; ctx.fillStyle = i === 0 ? AMBER : '#39424d'; ctx.fillRect(x, y, cw * .055, chh * .07); ctx.globalAlpha = 1;
  }
  text('.EXE + 9 × .RAR', cw * .3, chh * .66, { size: 2.6, align: 'center', fill: GREY, a });
  text('ONE FOLDER', cw * .72, chh * .66, { size: 2.6, align: 'center', fill: GREEN, a: a * gather });
  chip('RUN THE FIRST PART', fs(3), fs(4.5), { size: 3, a });
}
function sLaunch(P) {
  const a = win(P, at('launch', 0), at('launch', .25), at('check', 0), at('check', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  const conn = ramp(P, at('launch', .25), at('launch', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .3, chh * .3, cw * .4, chh * .3); ctx.globalAlpha = 1;
  text('VIDALIA', cw / 2, chh * .38, { size: 2.6, align: 'center', fill: GLOW, a });
  onion(cw / 2, chh * .5, fs(2.4), 3, a * (.4 + .6 * conn));
  dot(cw * .88, chh * .86, fs(1.6), GREEN, a * conn);
  text('TORCHECK CONFIRMS', cw / 2, chh * .74, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('GREEN ONION = CONNECTED', cw / 2, chh * .82, { size: 2.5, align: 'center', fill: GREEN, a: a * conn });
  chip('START TOR BROWSER', fs(3), fs(4.5), { size: 3, a });
}
function sCheck(P) {
  const a = ramp(P, at('check', 0), at('check', .3)); if (a <= 0) return;
  bg('#160f14', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .24, chh * .32, cw * .52, chh * .24); ctx.globalAlpha = 1;
  text('“SORRY. YOU ARE NOT USING TOR”', cw / 2, chh * .42, { size: 2.6, align: 'center', fill: RED, a });
  text('NOT PROTECTED — START OVER', cw / 2, chh * .5, { size: 2.5, align: 'center', fill: GREY, a });
  const fix = ramp(P, at('check', .35), at('check', .8));
  text('END FIREFOX.EXE · TRY AGAIN', cw / 2, chh * .68, { size: 2.6, align: 'center', fill: AMBER, a: a * fix });
  text('STILL BLOCKED? USE A BRIDGE', cw / 2, chh * .77, { size: 2.6, align: 'center', fill: GLOW, a: a * fix });
  chip('CHECK BEFORE YOU TRUST', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sLayers(P); sTrace(P); sFreedom(P); sBoundaries(P); sExit(P); sBundle(P); sDownload(P);
  sMirrors(P); sSignatures(P); sInstall(P); sSplit(P); sLaunch(P); sCheck(P);
  paperTop(.6);
});
