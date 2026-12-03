/* story.js — Basic Internet Security, chapter 3 "Understanding Basic Internet Security": one scene per step, drawn from P alone. */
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
function lock(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .18);
  ctx.beginPath(); ctx.arc(x, y - s * .35, s * .5, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(x - s * .7, y - s * .35, s * 1.4, s * 1.1);
  ctx.fillStyle = DEEP; ctx.beginPath(); ctx.arc(x, y + s * .15, s * .16, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .06, y + s * .15, s * .12, s * .3); ctx.globalAlpha = 1;
}
function envelope(x, y, w, col, a, open) {
  const h = w * .62;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.beginPath();
  if (open) { ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x, y - h * .95); ctx.lineTo(x + w / 2, y - h / 2); }
  else { ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x, y + h * .1); ctx.lineTo(x + w / 2, y - h / 2); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function keyShape(x, y, s, col, a) {
  ring(x - s * .8, y, s * .55, col, Math.max(2, s * .22), a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .22); ctx.beginPath();
  ctx.moveTo(x - s * .25, y); ctx.lineTo(x + s * 1.3, y);
  ctx.moveTo(x + s * .8, y); ctx.lineTo(x + s * .8, y + s * .5);
  ctx.moveTo(x + s * 1.3, y); ctx.lineTo(x + s * 1.3, y + s * .5); ctx.stroke(); ctx.globalAlpha = 1;
}
function route(P, key, a, col) {
  const pts = [[.12, .62], [.32, .38], [.52, .58], [.72, .36], [.88, .55]];
  pts.forEach((p, i) => {
    const t = ramp(P, at(key, .1 + i * .13), at(key, .3 + i * .13)); if (t <= 0) return;
    if (i > 0) link(cw * pts[i - 1][0], chh * pts[i - 1][1], cw * p[0], chh * p[1], col, a * t * .7);
    node(cw * p[0], chh * p[1], fs(1.1), col, a * t);
  });
  return pts;
}

function sPath(P) {
  const a = win(P, at('path', 0), at('path', .2), at('mail', 0), at('mail', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  route(P, 'path', a, GLOW);
  figure(cw * .12, chh * .82, fs(2.2), PALE, a); figure(cw * .88, chh * .75, fs(2.2), PALE, a);
  text('WHICH PATH DOES IT TRAVEL?', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('START WITH THE PATH', fs(3), fs(4.5), { size: 3, a });
}
function sMail(P) {
  const a = win(P, at('mail', 0), at('mail', .25), at('envelope', 0), at('envelope', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .08, chh * .34, cw * .1, chh * .3); ctx.globalAlpha = 1;
  text('POST', cw * .13, chh * .5, { size: 2.4, align: 'center', fill: PALE, a });
  const travel = ramp(P, at('mail', .2), at('mail', .85));
  const ex = cw * (.2 + .58 * travel);
  envelope(ex, chh * .42, fs(5.4), PALE, a, false);
  [.38, .55, .72].forEach((x, i) => {
    const t = ramp(P, at('mail', .25 + i * .15), at('mail', .45 + i * .15)); if (t <= 0) return;
    figure(cw * x, chh * .72, fs(1.9), GREY, a * t);
  });
  figure(cw * .88, chh * .72, fs(2.2), GREEN, a);
  text('A LETTER TO A FRIEND', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE MAIL GAME', fs(3), fs(4.5), { size: 3, a });
}
function sEnvelope(P) {
  const a = win(P, at('envelope', 0), at('envelope', .25), at('secret', 0), at('secret', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  envelope(cw * .5, chh * .44, fs(11), AMBER, a, true);
  const read = ramp(P, at('envelope', .3), at('envelope', .7));
  [.24, .5, .76].forEach((x, i) => {
    const t = ramp(P, at('envelope', .3 + i * .12), at('envelope', .5 + i * .12)); if (t <= 0) return;
    dot(cw * x, chh * .68, fs(1.4), RED, a * t * read);
    dot(cw * x, chh * .68, fs(.5), DEEP, a * t * read);
    figure(cw * x, chh * .88, fs(1.7), RED, a * t);
  });
  text('READ · ALTER · RE-ADDRESS', cw / 2, chh * .16, { size: 3, align: 'center', fill: RED, a });
  text('WITHOUT YOU KNOWING', cw / 2, chh * .24, { size: 2.6, align: 'center', fill: GREY, a });
  chip('SENT IN AN OPEN ENVELOPE', fs(3), fs(4.5), { size: 3, a });
}
function sSecret(P) {
  const a = win(P, at('secret', 0), at('secret', .25), at('endtoend', 0), at('endtoend', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  keyShape(cw * .5, chh * .3, fs(2.6), GREEN, a);
  text('A SECRET LANGUAGE', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: GREEN, a });
  const t1 = ramp(P, at('secret', .35), at('secret', .6)), t2 = ramp(P, at('secret', .5), at('secret', .75));
  link(cw * .18, chh * .58, cw * .82, chh * .58, GREEN, a * t1);
  text('1 · THE WHOLE WAY', cw * .5, chh * .66, { size: 2.6, align: 'center', fill: GREEN, a: a * t1 });
  link(cw * .18, chh * .8, cw * .5, chh * .8, GLOW, a * t2);
  link(cw * .5, chh * .8, cw * .82, chh * .8, GREY, a * t2 * .6, true);
  text('2 · PART OF THE ROUTE', cw * .5, chh * .88, { size: 2.6, align: 'center', fill: GLOW, a: a * t2 });
  chip('TWO METHODS OF ENCRYPTION', fs(3), fs(4.5), { size: 3, a });
}
function sEndtoend(P) {
  const a = win(P, at('endtoend', 0), at('endtoend', .25), at('trust', 0), at('trust', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const pts = route(P, 'endtoend', a, GREEN);
  const travel = ramp(P, at('endtoend', .25), at('endtoend', .85));
  const ex = cw * (.12 + .76 * travel);
  envelope(ex, chh * .44, fs(5.4), GREEN, a, false);
  lock(ex, chh * .44, fs(1.1), GREEN, a);
  figure(cw * .12, chh * .82, fs(2.2), PALE, a); figure(cw * .88, chh * .75, fs(2.2), GREEN, a);
  text('HTTPS · PGP', cw / 2, chh * .18, { size: 3, align: 'center', fill: GREEN, a });
  text('MEANINGLESS IN BETWEEN', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: GREY, a });
  chip('END-TO-END: THE SAFEST WAY', fs(3), fs(4.5), { size: 3, a });
}
function sTrust(P) {
  const a = win(P, at('trust', 0), at('trust', .25), at('bothends', 0), at('bothends', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .3, chh * .62, fs(2.6), GREEN, a);
  text('THE REAL RECIPIENT', cw * .3, chh * .8, { size: 2.4, align: 'center', fill: GREEN, a });
  const fake = ramp(P, at('trust', .35), at('trust', .7));
  figure(cw * .7, chh * .62, fs(2.6), RED, a * fake);
  text('AN IMPOSTOR?', cw * .7, chh * .8, { size: 2.4, align: 'center', fill: RED, a: a * fake });
  text('?', cw * .7, chh * .34, { size: 5, align: 'center', fill: RED, a: a * fake });
  dot(cw * .5, chh * .2, fs(1.5), AMBER, a); dot(cw * .5, chh * .2, fs(.55), DEEP, a);
  text('AN EYE OVER YOUR SHOULDER', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: AMBER, a });
  chip('TRUST STILL HAS TO BE CHECKED', fs(3), fs(4.5), { size: 3, a });
}
function sBothends(P) {
  const a = win(P, at('bothends', 0), at('bothends', .25), at('proxy', 0), at('proxy', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .2, chh * .62, fs(2.6), PALE, a);
  keyShape(cw * .2, chh * .34, fs(2), GREEN, a);
  figure(cw * .8, chh * .62, fs(2.6), PALE, a);
  const missing = ramp(P, at('bothends', .35), at('bothends', .7));
  text('✕', cw * .8, chh * .38, { size: 5, align: 'center', fill: RED, a: a * missing });
  link(cw * .2, chh * .5, cw * .5, chh * .5, GREEN, a);
  link(cw * .5, chh * .5, cw * .8, chh * .5, GREY, a * missing * .7, true);
  text('BOTH ENDS NEED THE TOOLS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('OTHERWISE: ENCRYPT PART WAY', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GLOW, a: a * missing });
  chip('AGREE ON THE SECRET LANGUAGE', fs(3), fs(4.5), { size: 3, a });
}
function sProxy(P) {
  const a = win(P, at('proxy', 0), at('proxy', .25), at('websites', 0), at('websites', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .14, chh * .62, fs(2.4), AMBER, a);
  text('TRAVELLER', cw * .14, chh * .8, { size: 2.2, align: 'center', fill: AMBER, a });
  ctx.globalAlpha = a; ctx.fillStyle = '#5a2e2a'; ctx.fillRect(cw * .3, chh * .3, cw * .16, chh * .4); ctx.globalAlpha = 1;
  text('DISTRUSTED', cw * .38, chh * .5, { size: 2.2, align: 'center', fill: RED, a });
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b'; ctx.fillRect(cw * .56, chh * .3, cw * .16, chh * .4); ctx.globalAlpha = 1;
  text('PROXY', cw * .64, chh * .5, { size: 2.6, align: 'center', fill: GREEN, a });
  figure(cw * .88, chh * .62, fs(2.4), PALE, a);
  text('FRIEND', cw * .88, chh * .8, { size: 2.2, align: 'center', fill: GREY, a });
  const travel = ramp(P, at('proxy', .25), at('proxy', .85));
  const ex = cw * (.14 + .74 * travel);
  envelope(ex, chh * .22, fs(4.6), ex < cw * .64 ? GREEN : PALE, a, false);
  lock(cw * .64, chh * .22, fs(1.2), GREEN, a);
  chip('PARTLY ENCRYPTED, VIA A PROXY', fs(3), fs(4.5), { size: 3, a });
}
function sWebsites(P) {
  const a = win(P, at('websites', 0), at('websites', .25), at('routers', 0), at('routers', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .1, chh * .3, cw * .22, chh * .3); ctx.globalAlpha = 1;
  text('BROWSER', cw * .21, chh * .47, { size: 2.4, align: 'center', fill: GLOW, a });
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .68, chh * .3, cw * .22, chh * .3); ctx.globalAlpha = 1;
  text('WEBSITE', cw * .79, chh * .47, { size: 2.4, align: 'center', fill: PALE, a });
  const go = ramp(P, at('websites', .2), at('websites', .5));
  const back = ramp(P, at('websites', .55), at('websites', .85));
  envelope(cw * (.32 + .36 * go), chh * .38, fs(4), GLOW, a * (1 - back), false);
  text('PLEASE MAIL ME 1984', cw * .5, chh * .28, { size: 2.5, align: 'center', fill: GLOW, a: a * go });
  ctx.globalAlpha = a * back; ctx.fillStyle = AMBER; ctx.fillRect(cw * (.68 - .36 * back) - fs(1.6), chh * .5, fs(3.2), fs(4.2)); ctx.globalAlpha = 1;
  text('1984', cw * (.68 - .36 * back), chh * .62, { size: 2.2, align: 'center', fill: DEEP, a: a * back });
  chip('VISITING A SITE IS COMMUNICATING', fs(3), fs(4.5), { size: 3, a });
}
function sRouters(P) {
  const a = win(P, at('routers', 0), at('routers', .25), at('checks', 0), at('checks', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const hops = [[.14, .5], [.3, .36], [.46, .52], [.62, .38], [.78, .5]];
  hops.forEach((p, i) => {
    const t = ramp(P, at('routers', .12 + i * .13), at('routers', .32 + i * .13)); if (t <= 0) return;
    if (i > 0) link(cw * hops[i - 1][0], chh * hops[i - 1][1], cw * p[0], chh * p[1], GLOW, a * t * .7);
    node(cw * p[0], chh * p[1], fs(1.3), GLOW, a * t);
    text('R' + (i + 1), cw * p[0], chh * p[1] + fs(4), { size: 2, align: 'center', fill: GREY, a: a * t });
  });
  const travel = ramp(P, at('routers', .2), at('routers', .85));
  dot(cw * (.14 + .64 * travel), chh * .44, fs(.9), PALE, a);
  text('5 TO 30 DEVICES', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('EACH FORWARDS A COPY', cw / 2, chh * .78, { size: 2.6, align: 'center', fill: GREY, a });
  chip('HOP BY HOP, ROUTER TO ROUTER', fs(3), fs(4.5), { size: 3, a });
}
function sChecks(P) {
  const a = ramp(P, at('checks', 0), at('checks', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const items = [['ENTRY POINT', 'YOUR CONNECTION', .2, GREEN], ['EXIT POINT', 'THE SITE', .5, GLOW], ['DESTINATION', 'REALLY THE RIGHT ONE?', .8, AMBER]];
  items.forEach((it, i) => {
    const t = ramp(P, at('checks', .15 + i * .15), at('checks', .35 + i * .15)); if (t <= 0) return;
    const x = cw * it[2];
    ring(x, chh * .44, fs(4.6), it[3], 2.5, a * t);
    text('?', x, chh * .5, { size: 4.4, align: 'center', fill: it[3], a: a * t });
    text(it[0], x, chh * .66, { size: 2.4, align: 'center', fill: PALE, a: a * t });
    text(it[1], x, chh * .73, { size: 2, align: 'center', fill: GREY, a: a * t });
  });
  text('CAN YOU TRUST THEM?', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('OR IS A SERVER PRETENDING?', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: RED, a });
  chip('THREE QUESTIONS BEFORE YOU SEND', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPath(P); sMail(P); sEnvelope(P); sSecret(P); sEndtoend(P); sTrust(P);
  sBothends(P); sProxy(P); sWebsites(P); sRouters(P); sChecks(P);
  paperTop(.6);
});
