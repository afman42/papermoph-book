/* story.js — Basic Internet Security, chapter 10 "Introduction To Safe Browsing": one scene per step, drawn from P alone. */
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
function lock(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .18);
  ctx.beginPath(); ctx.arc(x, y - s * .35, s * .5, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(x - s * .7, y - s * .35, s * 1.4, s * 1.1);
  ctx.fillStyle = DEEP; ctx.beginPath(); ctx.arc(x, y + s * .15, s * .16, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .06, y + s * .15, s * .12, s * .3); ctx.globalAlpha = 1;
}
function envelope(x, y, w, col, a) {
  const h = w * .62;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x, y + h * .1); ctx.lineTo(x + w / 2, y - h / 2); ctx.stroke();
  ctx.globalAlpha = 1;
}
function browserWin(x, y, w, h, title, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - h / 2, w, fs(3.2)); ctx.globalAlpha = 1;
  text(title, x, y - h / 2 + fs(2.3), { size: 2.4, align: 'center', fill: DEEP, a });
  dot(x - w / 2 + fs(1.6), y - h / 2 + fs(1.6), fs(.5), DEEP, a);
  dot(x - w / 2 + fs(3.2), y - h / 2 + fs(1.6), fs(.5), DEEP, a);
}
function node(x, y, r, col, a) { dot(x, y, r, col, a); ring(x, y, r * 1.7, col, 1.5, a * .5); }
function link(x1, y1, x2, y2, col, a, dash) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1.6;
  if (dash) ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
}

function sWatched(P) {
  const a = win(P, at('watched', 0), at('watched', .2), at('browserchoice', 0), at('browserchoice', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  browserWin(cw * .5, chh * .5, cw * .5, chh * .44, 'YOUR BROWSER', GREY, a);
  const rows = ['HISTORY', 'SEARCHES', 'SITES VISITED', 'THINGS POSTED'];
  rows.forEach((s, i) => {
    const t = ramp(P, at('watched', .15 + i * .12), at('watched', .3 + i * .12)); if (t <= 0) return;
    text(s, cw * .5, chh * (.4 + i * .08), { size: 2.6, align: 'center', fill: PALE, a: a * t });
  });
  const watch = ramp(P, at('watched', .4), at('watched', .8));
  [[.16, .3], [.84, .3], [.16, .7], [.84, .7]].forEach(p => {
    dot(cw * p[0], chh * p[1], fs(1.5), RED, a * watch);
    dot(cw * p[0], chh * p[1], fs(.55), DEEP, a * watch);
  });
  text('VALUABLE TO OTHERS', cw / 2, chh * .86, { size: 2.9, align: 'center', fill: RED, a });
  text('COMMERCIAL · POLITICAL', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: GREY, a });
  chip('BROWSING IS REVEALING', fs(3), fs(4.5), { size: 3, a });
}
function sBrowserchoice(P) {
  const a = win(P, at('browserchoice', 0), at('browserchoice', .25), at('firefox', 0), at('firefox', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const items = [['INTERNET EXPLORER', 'WINDOWS', GREY], ['SAFARI', 'APPLE', GREY], ['FIREFOX', 'THIS BOOK', AMBER]];
  items.forEach((it, i) => {
    const t = ramp(P, at('browserchoice', .15 + i * .18), at('browserchoice', .35 + i * .18)); if (t <= 0) return;
    const x = cw * (.22 + i * .28), y = chh * .52;
    browserWin(x, y, cw * .24, chh * .3, it[0], it[2], a * t);
    text(it[1], x, y + chh * .22, { size: 2.5, align: 'center', fill: it[2], a: a * t });
    if (i === 2) ring(x, y, fs(9), AMBER, 2, a * t * .7);
  });
  text('FIRST: CHOOSE YOUR BROWSER', cw / 2, chh * .2, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  chip('THE BOOK USES FIREFOX ONLY', fs(3), fs(4.5), { size: 3, a });
}
function sFirefox(P) {
  const a = win(P, at('firefox', 0), at('firefox', .25), at('portable', 0), at('portable', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .52;
  ring(cx, cy, fs(10), GLOW, 2, a);
  ctx.globalAlpha = a * .6; ctx.strokeStyle = GLOW; ctx.lineWidth = 1.4; ctx.beginPath();
  ctx.ellipse(cx, cy, fs(10), fs(4), 0, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy, fs(4), fs(10), 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(cx, cy, fs(2.6), AMBER, a);
  const os = ['WINDOWS', 'MACOS', 'LINUX'];
  os.forEach((s, i) => {
    const t = ramp(P, at('firefox', .2 + i * .15), at('firefox', .4 + i * .15)); if (t <= 0) return;
    const ang = -.6 + i * 1.1;
    node(cx + Math.cos(ang) * fs(14), cy + Math.sin(ang) * fs(11), fs(1.1), GLOW, a * t);
    text(s, cx + Math.cos(ang) * fs(14), cy + Math.sin(ang) * fs(11) + fs(4), { size: 2.4, align: 'center', fill: GREY, a: a * t });
  });
  text('75+ LANGUAGES', cw / 2, chh * .86, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('THE ONLY VIABLE OPTION, SAYS THE BOOK', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: GREY, a });
  chip('FREE AND EVERYWHERE', fs(3), fs(4.5), { size: 3, a });
}
function sPortable(P) {
  const a = win(P, at('portable', 0), at('portable', .25), at('postcard', 0), at('postcard', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  // USB stick
  const ux = cw * .36, uy = chh * .5;
  ctx.globalAlpha = a; ctx.fillStyle = '#39434d'; ctx.fillRect(ux - fs(1.6), uy - fs(6), fs(3.2), fs(4));
  ctx.fillStyle = AMBER; ctx.fillRect(ux - fs(2.4), uy - fs(2), fs(4.8), fs(8)); ctx.globalAlpha = 1;
  text('USB', ux, uy + fs(3), { size: 2.6, align: 'center', fill: DEEP, a });
  // CD
  ring(cw * .68, chh * .5, fs(6), GLOW, 2.5, a);
  ring(cw * .68, chh * .5, fs(2), GLOW, 2, a);
  text('CD', cw * .68, chh * .5 + fs(9), { size: 2.6, align: 'center', fill: GLOW, a });
  const carry = ramp(P, at('portable', .4), at('portable', .8));
  figure(cw * (.36 + .1 * carry), chh * .88, fs(2.2), PALE, a);
  text('TAKE IT WHEREVER YOU GO', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('FROM A TRUSTED SOURCE', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('FIREFOX, PORTABLE', fs(3), fs(4.5), { size: 3, a });
}
function sPostcard(P) {
  const a = win(P, at('postcard', 0), at('postcard', .25), at('https', 0), at('https', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  const travel = ramp(P, at('postcard', .15), at('postcard', .85));
  const px = cw * (.18 + .64 * travel), py = chh * .5;
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(px - fs(6), py - fs(4), fs(12), fs(8));
  ctx.fillStyle = RED; ctx.fillRect(px + fs(3.4), py - fs(3.4), fs(2), fs(2.4)); ctx.globalAlpha = 1;
  text('USER + PASSWORD', px, py - fs(.6), { size: 2.3, align: 'center', fill: DEEP, a });
  text('IN PLAIN TEXT', px, py + fs(1.8), { size: 2.3, align: 'center', fill: RED, a });
  // readers along the route
  [[.3, .3], [.5, .72], [.7, .3]].forEach((p, i) => {
    const t = ramp(P, at('postcard', .3 + i * .15), at('postcard', .45 + i * .15)); if (t <= 0) return;
    dot(cw * p[0], chh * p[1], fs(1.4), RED, a * t);
    dot(cw * p[0], chh * p[1], fs(.5), DEEP, a * t);
  });
  figure(cw * .12, chh * .62, fs(2.2), PALE, a);
  figure(cw * .88, chh * .62, fs(2.2), PALE, a);
  text('HTTP = A POSTCARD', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: RED, a });
  chip('ANYONE ALONG THE WAY CAN READ IT', fs(3), fs(4.5), { size: 3, a });
}
function sHttps(P) {
  const a = win(P, at('https', 0), at('https', .25), at('notdefault', 0), at('notdefault', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const travel = ramp(P, at('https', .15), at('https', .85));
  const px = cw * (.18 + .64 * travel), py = chh * .5;
  envelope(px, py, fs(13), GREEN, a);
  lock(px, py, fs(1.8), GREEN, a);
  figure(cw * .12, chh * .62, fs(2.2), PALE, a);
  // server with identity check
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .84 - fs(3), chh * .34, fs(6), fs(9)); ctx.globalAlpha = 1;
  text('✓', cw * .84, chh * .42, { size: 3.4, align: 'center', fill: GREEN, a });
  text('SERVER', cw * .84, chh * .66, { size: 2.3, align: 'center', fill: GREY, a });
  text('IDENTIFIED', cw * .84, chh * .72, { size: 2.3, align: 'center', fill: GREY, a });
  text('HTTPS = SEALED ENVELOPE', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: GREEN, a });
  text('ENCRYPTED + SECURE IDENTIFICATION', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE FIX FOR THE POSTCARD', fs(3), fs(4.5), { size: 3, a });
}
function sNotdefault(P) {
  const a = win(P, at('notdefault', 0), at('notdefault', .25), at('roadmap', 0), at('roadmap', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const sites = [['GOOGLE', true], ['WIKIPEDIA', true], ['FACEBOOK', true], ['TWITTER', true], ['MOST SITES', false]];
  sites.forEach((s, i) => {
    const t = ramp(P, at('notdefault', .12 + i * .13), at('notdefault', .27 + i * .13)); if (t <= 0) return;
    const x = cw * (.16 + i * .17), y = chh * .5;
    ctx.globalAlpha = a * t; ctx.fillStyle = '#232d36'; ctx.fillRect(x - fs(5), y - fs(4), fs(10), fs(8)); ctx.globalAlpha = 1;
    if (s[1]) lock(x, y - fs(.5), fs(1.6), GREEN, a * t);
    else text('OPEN', x, y, { size: 2.4, align: 'center', fill: RED, a: a * t });
    text(s[0], x, y + fs(7), { size: 2.2, align: 'center', fill: GREY, a: a * t });
  });
  text('REACHABLE SECURELY — NOT BY DEFAULT', cw / 2, chh * .24, { size: 2.9, align: 'center', fill: AMBER, a });
  text('MOST SITES: NO ENCRYPTION AT ALL', cw / 2, chh * .82, { size: 2.7, align: 'center', fill: RED, a });
  chip('KNOW WHICH ROUTES ARE SEALED', fs(3), fs(4.5), { size: 3, a });
}
function sRoadmap(P) {
  const a = ramp(P, at('roadmap', 0), at('roadmap', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const items = [['INSTALL', 'FIREFOX'], ['EXTEND WITH', 'ADD-ONS'], ['SAFER ROUTES', 'TOR · PROXY']];
  items.forEach((it, i) => {
    const t = ramp(P, at('roadmap', .15 + i * .18), at('roadmap', .35 + i * .18)); if (t <= 0) return;
    const x = cw * (.22 + i * .28), y = chh * .52;
    ctx.globalAlpha = a * t; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - fs(.6), y - fs(8), fs(1.2), fs(16));
    ctx.fillStyle = i === 0 ? AMBER : GLOW; ctx.fillRect(x - fs(6), y - fs(8), fs(12), fs(6)); ctx.globalAlpha = 1;
    text(it[0], x, y - fs(4.6), { size: 2.4, align: 'center', fill: DEEP, a: a * t });
    text(it[1], x, y - fs(2), { size: 2.4, align: 'center', fill: DEEP, a: a * t });
  });
  text('THE CHAPTERS AHEAD', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('INSTALLATION COMES FIRST — UBUNTU', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('A ROADMAP FOR SAFE BROWSING', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sWatched(P); sBrowserchoice(P); sFirefox(P); sPortable(P); sPostcard(P); sHttps(P); sNotdefault(P); sRoadmap(P); paperTop(.6); });
