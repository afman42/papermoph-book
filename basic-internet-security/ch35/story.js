/* story.js — Basic Internet Security, chapter 35 "Getting and Testing a VPN Account": one scene per step, drawn from P alone. */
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
function key(x, y, s, col, a) {
  ring(x, y, s * .5, col, Math.max(2, s * .16), a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .16); ctx.beginPath();
  ctx.moveTo(x + s * .45, y); ctx.lineTo(x + s * 1.6, y);
  ctx.moveTo(x + s * 1.15, y); ctx.lineTo(x + s * 1.15, y + s * .45);
  ctx.moveTo(x + s * 1.55, y); ctx.lineTo(x + s * 1.55, y + s * .6); ctx.stroke(); ctx.globalAlpha = 1;
}
function server(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * 1.1, y - s * 1.5, s * 2.2, s * 3);
  ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x - s * 1.1, y - s * 1.5, s * 2.2, s * 3); ctx.globalAlpha = 1;
  dot(x - s * .6, y - s * .8, s * .16, GREEN, a); dot(x - s * .6, y, s * .16, GREEN, a); dot(x - s * .6, y + s * .8, s * .16, AMBER, a);
}
function laptop(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(x - s * 1.6, y - s * 1.1, s * 3.2, s * 2);
  ctx.fillStyle = col; ctx.fillRect(x - s * 1.4, y - s * .9, s * 2.8, s * 1.6);
  ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - s * 1.9, y + s * .9, s * 3.8, s * .35); ctx.globalAlpha = 1;
}
function phone(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.strokeRect(x - s * .6, y - s * 1.1, s * 1.2, s * 2.2); ctx.globalAlpha = 1;
  dot(x, y + s * .8, s * .12, col, a);
}
function browser(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - w / 2, y - h / 2, w, fs(2.2)); ctx.globalAlpha = 1;
  dot(x - w / 2 + fs(1.2), y - h / 2 + fs(1.1), fs(.45), RED, a);
  dot(x - w / 2 + fs(2.8), y - h / 2 + fs(1.1), fs(.45), AMBER, a);
  dot(x - w / 2 + fs(4.4), y - h / 2 + fs(1.1), fs(.45), GREEN, a);
}
function badge(x, y, s, col, a) { ring(x, y, s, col, 2.5, a); }

function sServer(P) {
  const a = win(P, at('server', 0), at('server', .2), at('account', 0), at('account', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const sx = cw * .5, sy = chh * .44;
  server(sx, sy, fs(2.6), GREEN, a);
  text('VPN SERVER', sx, sy + fs(7), { size: 2.8, align: 'center', fill: GREEN, a });
  text('UNRESTRICTED LOCATION', sx, sy + fs(9.8), { size: 2.3, align: 'center', fill: GREY, a });
  [[.16, .62], [.84, .62], [.3, .78]].forEach((p, i) => {
    const t = ramp(P, at('server', .2 + i * .15), at('server', .4 + i * .15)); if (t <= 0) return;
    link(sx, sy + fs(2), cw * p[0], chh * p[1], GLOW, a * t * .6, true);
    node(cw * p[0], chh * p[1], fs(1.1), GLOW, a * t);
  });
  text('ONE SERVER, MANY CLIENTS', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('TRUST THE FAR END OF THE TUNNEL', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('THE SERVER MUST BE TRUSTED', fs(3), fs(4.5), { size: 3, a });
}
function sAccount(P) {
  const a = win(P, at('account', 0), at('account', .25), at('company', 0), at('company', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cy = chh * .5;
  key(cw * .3, cy - chh * .08, fs(2.4), AMBER, a);
  text('ONE ACCOUNT', cw * .36, cy - chh * .2, { size: 2.7, align: 'center', fill: AMBER, a });
  laptop(cw * .68, cy - chh * .1, fs(1.9), GREEN, a);
  text('LAPTOP: CONNECTED', cw * .68, cy + chh * .02, { size: 2.4, align: 'center', fill: GREEN, a });
  const wait = ramp(P, at('account', .45), at('account', .8));
  phone(cw * .68, cy + chh * .22, fs(1.7), RED, a * wait);
  text('MOBILE: WAITING', cw * .68, cy + chh * .36, { size: 2.4, align: 'center', fill: RED, a: a * wait });
  text('ONE DEVICE AT A TIME', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('TWO DEVICES MAY NEED TWO ACCOUNTS', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: GREY, a });
  chip('AN ACCOUNT AT A TRUSTED SERVER', fs(3), fs(4.5), { size: 3, a });
}
function sCompany(P) {
  const a = win(P, at('company', 0), at('company', .25), at('provider', 0), at('provider', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const bx = cw * .3, by = chh * .52;
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(bx - cw * .12, by - chh * .24, cw * .24, chh * .44);
  ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.strokeRect(bx - cw * .12, by - chh * .24, cw * .24, chh * .44); ctx.globalAlpha = 1;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) dot(bx - cw * .07 + c * cw * .07, by - chh * .15 + r * chh * .12, fs(.6), GLOW, a * .8);
  text('YOUR COMPANY', bx, by + chh * .3, { size: 2.5, align: 'center', fill: GREY, a });
  server(cw * .62, chh * .42, fs(2), GLOW, a);
  const ask = ramp(P, at('company', .3), at('company', .7));
  figure(cw * .82, chh * .72, fs(2.4), PALE, a * ask);
  text('ASK THE SYSADMIN', cw * .82, chh * .56, { size: 2.6, align: 'center', fill: PALE, a: a * ask });
  text('MANY COMPANIES RUN VPN SERVERS', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('AN ACCOUNT FROM WORK', fs(3), fs(4.5), { size: 3, a });
}
function sProvider(P) {
  const a = win(P, at('provider', 0), at('provider', .25), at('pptp', 0), at('pptp', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const offers = [['FREE', GREY, .45], ['FREE', GREY, .3], ['PAID', GREEN, 1], ['PAID', GREEN, .85]];
  offers.forEach((o, i) => {
    const t = ramp(P, at('provider', .15 + i * .13), at('provider', .35 + i * .13)); if (t <= 0) return;
    const x = cw * (.17 + i * .22), y = chh * .5;
    const fade = i < 2 ? 1 - ramp(P, at('provider', .55), at('provider', .9)) * .6 : 1;
    ctx.globalAlpha = a * t * fade; ctx.strokeStyle = o[1]; ctx.lineWidth = 2;
    ctx.strokeRect(x - fs(4.4), y - fs(5.4), fs(8.8), fs(10.8)); ctx.globalAlpha = 1;
    text(o[0], x, y - fs(1.6), { size: 2.7, align: 'center', fill: o[1], a: a * t * fade });
    text(i < 2 ? 'DISAPPEARING' : 'A FEW € / MONTH', x, y + fs(1.4), { size: 1.9, align: 'center', fill: GREY, a: a * t * fade });
  });
  text('DOZENS OF PROVIDERS ONLINE', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('FOR STABILITY, GO PAID', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('CHOOSE A STANDARD PROTOCOL', fs(3), fs(4.5), { size: 3, a });
}
function sPptp(P) {
  const a = win(P, at('pptp', 0), at('pptp', .25), at('ipsec', 0), at('ipsec', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .38, cy = chh * .5;
  lock(cx, cy, fs(3.6), AMBER, a);
  text('PPTP', cx, cy - fs(8), { size: 4.4, align: 'center', fill: AMBER, a });
  text('OLDER · WEAKER ENCRYPTION', cx, cy + fs(8.6), { size: 2.5, align: 'center', fill: AMBER, a });
  const devs = ['WINDOWS', 'MAC', 'LINUX', 'PHONES'];
  devs.forEach((s, i) => {
    const t = ramp(P, at('pptp', .25 + i * .12), at('pptp', .45 + i * .12)); if (t <= 0) return;
    const y = chh * (.3 + i * .13);
    dot(cw * .68, y, fs(.8), GREEN, a * t);
    text(s + ' — BUILT IN', cw * .72, y + fs(.8), { size: 2.3, align: 'left', fill: PALE, a: a * t });
  });
  text('STILL BYPASSES BLOCKING', cw / 2, chh * .88, { size: 2.7, align: 'center', fill: GREY, a });
  chip('PPTP: EASY, BUT WEAK', fs(3), fs(4.5), { size: 3, a });
}
function sIpsec(P) {
  const a = win(P, at('ipsec', 0), at('ipsec', .25), at('openvpn', 0), at('openvpn', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .38, cy = chh * .5;
  lock(cx, cy, fs(3.6), GREEN, a);
  ring(cx, cy, fs(6.4), GREEN, 2, a * .6);
  text('L2TP/IPsec', cx, cy - fs(9), { size: 4.2, align: 'center', fill: GREEN, a });
  text('ONE OF THE SAFEST — WHEN IT RUNS', cx, cy + fs(9), { size: 2.4, align: 'center', fill: GREEN, a });
  const notes = ['WINDOWS · MAC · LINUX', 'ANDROID · IPHONE', 'SERVER: COMPLICATED', 'CHECK IT WORKS'];
  notes.forEach((s, i) => {
    const t = ramp(P, at('ipsec', .25 + i * .13), at('ipsec', .45 + i * .13)); if (t <= 0) return;
    const y = chh * (.3 + i * .13), warn = i >= 2;
    dot(cw * .68, y, fs(.8), warn ? AMBER : GREEN, a * t);
    text(s, cw * .72, y + fs(.8), { size: 2.3, align: 'left', fill: warn ? AMBER : PALE, a: a * t });
  });
  chip('L2TP/IPsec: STRONG, FIDDLY', fs(3), fs(4.5), { size: 3, a });
}
function sOpenvpn(P) {
  const a = win(P, at('openvpn', 0), at('openvpn', .25), at('stick', 0), at('stick', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .38, cy = chh * .5;
  lock(cx, cy, fs(3.6), GLOW, a);
  text('OpenVPN', cx, cy - fs(8), { size: 4.4, align: 'center', fill: GLOW, a });
  text('FREE · OPEN SOURCE', cx, cy + fs(8.6), { size: 2.5, align: 'center', fill: GLOW, a });
  const notes = ['SSL-BASED, LIKE https', 'WINDOWS · MAC · LINUX', 'PHONES: POOR SUPPORT', 'EXTRA SOFTWARE NEEDED'];
  notes.forEach((s, i) => {
    const t = ramp(P, at('openvpn', .25 + i * .13), at('openvpn', .45 + i * .13)); if (t <= 0) return;
    const y = chh * (.3 + i * .13), warn = i >= 2;
    dot(cw * .68, y, fs(.8), warn ? AMBER : GLOW, a * t);
    text(s, cw * .72, y + fs(.8), { size: 2.3, align: 'left', fill: warn ? AMBER : PALE, a: a * t });
  });
  chip('OPENVPN: OPEN AND RESPECTED', fs(3), fs(4.5), { size: 3, a });
}
function sStick(P) {
  const a = win(P, at('stick', 0), at('stick', .25), at('testbefore', 0), at('testbefore', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const three = [['PPTP', AMBER], ['L2TP/IPsec', GREEN], ['OpenVPN', GLOW]];
  three.forEach((s, i) => {
    const t = ramp(P, at('stick', .15 + i * .16), at('stick', .35 + i * .16)); if (t <= 0) return;
    const x = cw * (.24 + i * .26), y = chh * .42;
    badge(x, y, fs(5), s[1], a * t);
    text(s[0], x, y + fs(1.2), { size: 2.9, align: 'center', fill: s[1], a: a * t });
  });
  const others = ramp(P, at('stick', .55), at('stick', .85));
  for (let i = 0; i < 6; i++) dot(cw * (.16 + i * .14), chh * .74, fs(1), GREY, a * others * .5);
  text('DOZENS OF OTHERS', cw / 2, chh * .84, { size: 2.4, align: 'center', fill: GREY, a: a * others });
  text('COMMON AND WELL SUPPORTED', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('STICK TO THESE THREE', fs(3), fs(4.5), { size: 3, a });
}
function sTestbefore(P) {
  const a = win(P, at('testbefore', 0), at('testbefore', .25), at('testafter', 0), at('testafter', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .5;
  browser(cx, cy, cw * .62, chh * .5, a);
  text('whatismyipaddress.com', cx, cy - chh * .19, { size: 2.5, align: 'center', fill: GREY, a });
  const show = ramp(P, at('testbefore', .3), at('testbefore', .65));
  text('YOUR LOCATION:', cx, cy - chh * .05, { size: 2.6, align: 'center', fill: PALE, a: a * show });
  text('BERLIN, GERMANY', cx, cy + chh * .06, { size: 3.6, align: 'center', fill: AMBER, a: a * show });
  text('CORRECT — THAT IS WHERE YOU ARE', cx, cy + chh * .16, { size: 2.3, align: 'center', fill: GREY, a: a * show });
  text('TEST BEFORE SETUP', cw / 2, chh * .13, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE WORLD SEES THE REAL YOU', fs(3), fs(4.5), { size: 3, a });
}
function sTestafter(P) {
  const a = win(P, at('testafter', 0), at('testafter', .25), at('setup', 0), at('setup', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .5;
  browser(cx, cy, cw * .62, chh * .5, a);
  text('whatismyipaddress.com', cx, cy - chh * .19, { size: 2.5, align: 'center', fill: GREY, a });
  const show = ramp(P, at('testafter', .3), at('testafter', .65));
  text('YOUR LOCATION:', cx, cy - chh * .05, { size: 2.6, align: 'center', fill: PALE, a: a * show });
  text('NETHERLANDS', cx, cy + chh * .06, { size: 3.6, align: 'center', fill: GREEN, a: a * show });
  text('WHERE YOUR PROVIDER SITS', cx, cy + chh * .16, { size: 2.3, align: 'center', fill: GREY, a: a * show });
  lock(cx + cw * .36, cy - chh * .3, fs(1.8), GREEN, a * show);
  text('TEST AFTER SETUP', cw / 2, chh * .13, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE TUNNEL REALLY WORKS', fs(3), fs(4.5), { size: 3, a });
}
function sSetup(P) {
  const a = ramp(P, at('setup', 0), at('setup', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5;
  ctx.globalAlpha = a; ctx.fillStyle = '#39434d'; ctx.fillRect(cx - fs(.5), chh * .3, fs(1), chh * .52); ctx.globalAlpha = 1;
  const signs = [['NEXT: VPN ON UBUNTU →', GLOW, .38, 1], ['OPENVPN · WINDOWS: openvpn.se', PALE, .56, -1], ['OPENVPN · MAC: TUNNELBLICK', PALE, .74, 1]];
  signs.forEach((s, i) => {
    const t = ramp(P, at('setup', .15 + i * .16), at('setup', .35 + i * .16)); if (t <= 0) return;
    const y = chh * s[2], dir = s[3];
    ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c';
    ctx.fillRect(dir > 0 ? cx : cx - cw * .42, y - fs(1.7), cw * .42, fs(3.4)); ctx.globalAlpha = 1;
    text(s[0], cx + dir * cw * .21, y + fs(.8), { size: 2.2, align: 'center', fill: s[1], a: a * t });
  });
  text('SETTING UP YOUR ACCOUNT', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE NEXT CHAPTERS SHOW HOW', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sServer(P); sAccount(P); sCompany(P); sProvider(P); sPptp(P); sIpsec(P); sOpenvpn(P); sStick(P); sTestbefore(P); sTestafter(P); sSetup(P); paperTop(.6); });
