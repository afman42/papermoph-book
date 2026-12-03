/* story.js — Basic Internet Security, chapter 34 "Introduction Securing Remote Connection: VPN": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#0e1620', DEEP = '#0a1016', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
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
function envelope(x, y, w, col, a) {
  const h = w * .62;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x, y + h * .1); ctx.lineTo(x + w / 2, y - h / 2); ctx.stroke();
  ctx.globalAlpha = 1;
}
function eye(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.ellipse(x, y, s, s * .55, 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y, s * .32, col, a);
}
function laptop(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(x - s * 1.6, y - s * 1.1, s * 3.2, s * 2);
  ctx.fillStyle = col; ctx.fillRect(x - s * 1.4, y - s * .9, s * 2.8, s * 1.6);
  ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * 1.9, y + s * .9, s * 3.8, s * .35); ctx.globalAlpha = 1;
}
function server(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * 1.1, y - s * 1.5, s * 2.2, s * 3);
  ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x - s * 1.1, y - s * 1.5, s * 2.2, s * 3); ctx.globalAlpha = 1;
  dot(x - s * .6, y - s * .8, s * .16, GREEN, a); dot(x - s * .6, y, s * .16, GREEN, a); dot(x - s * .6, y + s * .8, s * .16, AMBER, a);
}
function tunnel(x1, y1, x2, y2, col, a, t) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(3, fs(1.1)); ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x1 + (x2 - x1) * clamp(t), y1 + (y2 - y1) * clamp(t)); ctx.stroke(); ctx.globalAlpha = 1;
}
function packet(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s / 2, y - s / 2, s, s); ctx.globalAlpha = 1;
}

function sConnect(P) {
  const a = win(P, at('connect', 0), at('connect', .2), at('gaps', 0), at('gaps', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .5;
  figure(cx, cy + fs(3.2), fs(2.6), PALE, a);
  const srcs = [[.16, .26, 'WIFI'], [.84, .24, 'SATELLITE'], [.14, .66, 'CABLE'], [.86, .64, 'MOBILE']];
  srcs.forEach((s, i) => {
    const t = ramp(P, at('connect', .15 + i * .14), at('connect', .35 + i * .14)); if (t <= 0) return;
    node(cw * s[0], chh * s[1], fs(1.1), GLOW, a * t);
    link(cx, cy, cw * s[0], chh * s[1], GLOW, a * t * .6, true);
    text(s[2], cw * s[0], chh * s[1] + fs(3.6), { size: 2.3, align: 'center', fill: GREY, a: a * t });
  });
  text('CONNECTED EVERYWHERE, AT EVERY MOMENT', cw / 2, chh * .13, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('THE URGE TO GET ONLINE', fs(3), fs(4.5), { size: 3, a });
}
function sGaps(P) {
  const a = win(P, at('gaps', 0), at('gaps', .25), at('hops', 0), at('hops', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const apps = [['WEB', true], ['EMAIL', true], ['MSN', false], ['SKYPE', false]];
  apps.forEach((app, i) => {
    const t = ramp(P, at('gaps', .15 + i * .16), at('gaps', .35 + i * .16)); if (t <= 0) return;
    const x = cw * (.17 + i * .22), y = chh * .48;
    ctx.globalAlpha = a * t; ctx.strokeStyle = app[1] ? GREEN : RED; ctx.lineWidth = 2;
    ctx.strokeRect(x - fs(4.2), y - fs(4.2), fs(8.4), fs(8.4)); ctx.globalAlpha = 1;
    if (app[1]) lock(x, y, fs(1.9), GREEN, a * t);
    else text('?', x, y + fs(1.8), { size: 5, align: 'center', fill: RED, a: a * t });
    text(app[0], x, y + fs(7.4), { size: 2.4, align: 'center', fill: app[1] ? GREEN : RED, a: a * t });
  });
  text('NOT EVERY APP CAN BE ENCRYPTED', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('PROTECT THE CONNECTION ITSELF: VPN', cw / 2, chh * .84, { size: 2.9, align: 'center', fill: GLOW, a });
  chip('VIRTUAL PRIVATE NETWORK', fs(3), fs(4.5), { size: 3, a });
}
function sHops(P) {
  const a = win(P, at('hops', 0), at('hops', .25), at('cafe', 0), at('cafe', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .5, n = 6;
  const travel = ramp(P, at('hops', .15), at('hops', .85));
  for (let i = 0; i < n; i++) {
    const x = cw * (.12 + i * .152);
    if (i < n - 1) link(x, y, cw * (.12 + (i + 1) * .152), y, GREY, a * .6);
    node(x, y, fs(1.2), GLOW, a);
    const t = ramp(P, at('hops', .2 + i * .09), at('hops', .35 + i * .09));
    if (t > 0) eye(x, y - fs(4.4), fs(1.5), RED, a * t);
  }
  packet(cw * (.12 + .76 * travel), y, fs(1.7), AMBER, a);
  text('5–10 HOPS BEFORE THE SERVER', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('EVERY HOP CAN SNIFF', cw / 2, chh * .82, { size: 2.9, align: 'center', fill: RED, a });
  chip('ROUTERS ALONG THE WAY', fs(3), fs(4.5), { size: 3, a });
}
function sCafe(P) {
  const a = win(P, at('cafe', 0), at('cafe', .25), at('path', 0), at('path', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const tx = cw * .24, ty = chh * .62;
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(tx - cw * .14, ty, cw * .28, fs(1.2)); ctx.globalAlpha = 1;
  laptop(tx, ty - fs(2.2), fs(1.9), GLOW, a);
  figure(tx - cw * .1, ty + fs(2.6), fs(2.2), PALE, a);
  text('CAFE · CHINA', tx, ty + fs(7.6), { size: 2.5, align: 'center', fill: AMBER, a });
  // open wifi arcs
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('cafe', .2 + i * .12), at('cafe', .4 + i * .12)); if (t <= 0) continue;
    ring(tx + cw * .1, ty - fs(4.5), fs(1.4 + i * 1.3), RED, 2, a * t * .8);
  }
  text('OPEN WIFI', tx + cw * .1, ty - fs(9.5), { size: 2.3, align: 'center', fill: RED, a });
  const sx = cw * .82, sy = chh * .4;
  server(sx, sy, fs(2.2), GLOW, a);
  text('SERVER · AMSTERDAM', sx, sy + fs(6.4), { size: 2.5, align: 'center', fill: GLOW, a });
  const travel = ramp(P, at('cafe', .35), at('cafe', .9));
  packet(tx + (sx - tx) * travel, (ty - fs(2.2)) + (sy - (ty - fs(2.2))) * travel - Math.sin(travel * 3.14) * chh * .08, fs(1.6), AMBER, a);
  text('ONE REQUEST, MANY PLACES', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE BOOK’S EXAMPLE', fs(3), fs(4.5), { size: 3, a });
}
function sPath(P) {
  const a = win(P, at('path', 0), at('path', .25), at('weakpoints', 0), at('weakpoints', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const pts = [[.1, .55, '1 CAFE WIFI'], [.3, .4, '2 MODEM'], [.5, .55, '3 PROVIDER'], [.7, .4, '4 EXCHANGE'], [.9, .55, '5 SERVER']];
  pts.forEach((p, i) => {
    const t = ramp(P, at('path', .12 + i * .13), at('path', .3 + i * .13)); if (t <= 0) return;
    if (i > 0) link(cw * pts[i - 1][0], chh * pts[i - 1][1], cw * p[0], chh * p[1], GREY, a * t * .7);
    node(cw * p[0], chh * p[1], fs(1.3), RED, a * t);
    text(p[2], cw * p[0], chh * p[1] + (i % 2 ? -fs(4.6) : fs(5.4)), { size: 2.2, align: 'center', fill: PALE, a: a * t });
  });
  text('EVERY HOP IS VULNERABLE', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('MORE SECURE FURTHER DOWN THE ROAD', cw / 2, chh * .86, { size: 2.5, align: 'center', fill: GREY, a });
  chip('FIVE WEAK POINTS', fs(3), fs(4.5), { size: 3, a });
}
function sWeakpoints(P) {
  const a = win(P, at('weakpoints', 0), at('weakpoints', .25), at('tunnel', 0), at('tunnel', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  const y = chh * .52;
  const cols = [RED, RED, AMBER, GLOW, GLOW];
  for (let i = 0; i < 5; i++) {
    const x = cw * (.12 + i * .19);
    if (i < 4) link(x, y, cw * (.12 + (i + 1) * .19), y, GREY, a * .5);
    node(x, y, fs(1.4), cols[i], a);
  }
  eye(cw * .12, y - fs(5.5), fs(2.2), RED, a);
  eye(cw * .31, y - fs(5.5), fs(1.9), RED, a);
  text('WEAKEST = MOST INTERESTED', cw * .22, chh * .24, { size: 2.8, align: 'center', fill: RED, a });
  text('APPEAR TO START ELSEWHERE?', cw * .72, chh * .24, { size: 2.8, align: 'center', fill: GLOW, a });
  text('GERMANY INSTEAD OF CHINA', cw / 2, chh * .84, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('SECURE THE NEAR END', fs(3), fs(4.5), { size: 3, a });
}
function sTunnel(P) {
  const a = win(P, at('tunnel', 0), at('tunnel', .25), at('default', 0), at('default', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const lx = cw * .18, ly = chh * .55, sx = cw * .84, sy = chh * .42;
  laptop(lx, ly, fs(2), GLOW, a);
  text('YOU', lx, ly + fs(5.4), { size: 2.5, align: 'center', fill: PALE, a });
  server(sx, sy, fs(2.2), GREEN, a);
  text('VPN SERVER', sx, sy + fs(6.4), { size: 2.5, align: 'center', fill: GREEN, a });
  const grow = ramp(P, at('tunnel', .2), at('tunnel', .8));
  tunnel(lx + fs(4), ly - fs(1), sx - fs(3), sy, GREEN, a, grow);
  lock(cw * .5, chh * .4, fs(2), GREEN, a * grow);
  text('ENCRYPTED TUNNEL', cw * .5, chh * .6, { size: 2.9, align: 'center', fill: GREEN, a });
  text('A SERVICE · YOUR ORGANIZATION · A TRUSTED CONTACT', cw / 2, chh * .86, { size: 2.4, align: 'center', fill: GREY, a });
  chip('ALL TRAFFIC, ONE TUNNEL', fs(3), fs(4.5), { size: 3, a });
}
function sDefault(P) {
  const a = win(P, at('default', 0), at('default', .25), at('circumvention', 0), at('circumvention', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .5;
  tunnel(cw * .08, y, cw * .92, y, GREEN, a, 1);
  const kinds = ['EMAIL', 'CHAT', 'VOIP', 'WEB'];
  kinds.forEach((s, i) => {
    const t = ramp(P, at('default', .15 + i * .16), at('default', .35 + i * .16)); if (t <= 0) return;
    const x = cw * (.18 + i * .21);
    if (i === 0) envelope(x, y - fs(4.6), fs(5), GLOW, a * t);
    else dot(x, y - fs(4.6), fs(1.5), GLOW, a * t);
    text(s, x, y + fs(5.6), { size: 2.4, align: 'center', fill: GLOW, a: a * t });
  });
  text('EVERYTHING INSIDE IS UNREADABLE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('MORE SECURE BY DEFAULT', cw / 2, chh * .86, { size: 3, align: 'center', fill: GREEN, a });
  chip('NOT APP BY APP — ALL OF IT', fs(3), fs(4.5), { size: 3, a });
}
function sCircumvention(P) {
  const a = win(P, at('circumvention', 0), at('circumvention', .25), at('endpoint', 0), at('endpoint', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .52;
  const lx = cw * .14, sx = cw * .86;
  laptop(lx, y, fs(1.8), GLOW, a);
  text('CHINA', lx, y + fs(5.2), { size: 2.5, align: 'center', fill: PALE, a });
  server(sx, y - fs(1), fs(2), GREEN, a);
  text('GERMANY', sx, y + fs(5.2), { size: 2.5, align: 'center', fill: GREEN, a });
  tunnel(lx + fs(3.6), y - fs(1), sx - fs(2.6), y - fs(1), GREEN, a, 1);
  const travel = ramp(P, at('circumvention', .2), at('circumvention', .85));
  packet(lx + (sx - lx) * travel, y - fs(1), fs(1.6), AMBER, a);
  [[.34, '▓▓▓'], [.5, '▓▓▓'], [.66, '▓▓▓']].forEach((p, i) => {
    const t = ramp(P, at('circumvention', .3 + i * .14), at('circumvention', .5 + i * .14)); if (t <= 0) return;
    eye(cw * p[0], y - fs(6), fs(1.5), RED, a * t);
    text(p[1], cw * p[0], y + fs(5.4), { size: 2.4, align: 'center', fill: GREY, a: a * t });
  });
  text('THE HOPS SEE ONLY ENCRYPTED DATA', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('CIRCUMVENTION BY TUNNEL', fs(3), fs(4.5), { size: 3, a });
}
function sEndpoint(P) {
  const a = win(P, at('endpoint', 0), at('endpoint', .25), at('journey', 0), at('journey', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const y = chh * .52;
  const lx = cw * .12, vx = cw * .52, dx = cw * .88;
  laptop(lx, y, fs(1.8), GLOW, a);
  server(vx, y - fs(1), fs(2), GREEN, a);
  server(dx, y - fs(1), fs(2), GREY, a);
  tunnel(lx + fs(3.6), y - fs(1), vx - fs(2.6), y - fs(1), GREEN, a, 1);
  lock(cw * .32, y - fs(5), fs(1.7), GREEN, a);
  const open = ramp(P, at('endpoint', .4), at('endpoint', .8));
  link(vx + fs(2.6), y - fs(1), dx - fs(2.6), y - fs(1), AMBER, a * open, true);
  envelope(cw * .7, y - fs(1), fs(4.6), AMBER, a * open);
  text('ENCRYPTED', cw * .32, y + fs(5.4), { size: 2.5, align: 'center', fill: GREEN, a });
  text('UNENCRYPTED', cw * .7, y + fs(5.4), { size: 2.5, align: 'center', fill: AMBER, a: a * open });
  text('ENCRYPTION ENDS AT THE TUNNEL’S END', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('ONLY PART OF THE PATH', fs(3), fs(4.5), { size: 3, a });
}
function sJourney(P) {
  const a = win(P, at('journey', 0), at('journey', .25), at('local', 0), at('local', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const legs = [['1', 'UNREADABLE', 'TO GERMANY', GREEN], ['2', 'DECRYPTED', 'AT THE VPN SERVER', AMBER], ['3', 'DELIVERED', 'TO AMSTERDAM', GLOW]];
  legs.forEach((leg, i) => {
    const t = ramp(P, at('journey', .15 + i * .2), at('journey', .35 + i * .2)); if (t <= 0) return;
    const x = cw * (.2 + i * .3), y = chh * .5;
    ring(x, y, fs(4.4), leg[3], 2.5, a * t);
    text(leg[0], x, y + fs(1.4), { size: 4.2, align: 'center', fill: PALE, a: a * t });
    text(leg[1], x, y + fs(8), { size: 2.4, align: 'center', fill: leg[3], a: a * t });
    text(leg[2], x, y + fs(10.6), { size: 2.2, align: 'center', fill: GREY, a: a * t });
    if (i < 2) text('→', x + cw * .15, y + fs(1.2), { size: 4, align: 'center', fill: GLOW, a: a * t });
  });
  text('THE FULL JOURNEY, IN THREE LEGS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('OBSCURED WHERE IT MATTERS MOST', fs(3), fs(4.5), { size: 3, a });
}
function sLocal(P) {
  const a = ramp(P, at('local', 0), at('local', .3)); if (a <= 0) return;
  bg('#160f14', DEEP);
  const y = chh * .5;
  const lx = cw * .16, vx = cw * .52, px = cw * .86;
  laptop(lx, y, fs(1.8), GLOW, a);
  text('YOU · CHINA', lx, y + fs(5.4), { size: 2.4, align: 'center', fill: PALE, a });
  server(vx, y - fs(1), fs(2), GREEN, a);
  text('VPN · GERMANY', vx, y + fs(5.4), { size: 2.4, align: 'center', fill: GREEN, a });
  figure(px, y + fs(3), fs(2.4), AMBER, a);
  text('LOCAL CONTACT', px, y + fs(8.4), { size: 2.4, align: 'center', fill: AMBER, a });
  tunnel(lx + fs(3.6), y - fs(1), vx - fs(2.6), y - fs(1), GREEN, a, 1);
  const back = ramp(P, at('local', .3), at('local', .8));
  link(vx + fs(2.6), y - fs(1), px - fs(2), y - fs(1), RED, a * back, true);
  envelope(vx + (px - vx) * back, y - fs(1), fs(4.4), RED, a * back);
  eye(cw * .69, y - fs(6), fs(1.7), RED, a * back);
  text('THE LEG BACK IS UNENCRYPTED', cw / 2, chh * .14, { size: 3, align: 'center', fill: RED, a });
  text('SAFE ON ONE PART OF THE PATH ONLY', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('MIND THE RETURN LEG', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sConnect(P); sGaps(P); sHops(P); sCafe(P); sPath(P); sWeakpoints(P); sTunnel(P); sDefault(P); sCircumvention(P); sEndpoint(P); sJourney(P); sLocal(P); paperTop(.6); });
