/* story.js — Basic Internet Security, chapter 36 "VPN on Ubuntu": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#0e1620', DEEP = '#0a1016', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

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
function wifi(x, y, s, col, a) {
  for (let i = 0; i < 3; i++) {
    ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath();
    ctx.arc(x, y, s * (.45 + i * .4), -Math.PI * .78, -Math.PI * .22); ctx.stroke(); ctx.globalAlpha = 1;
  }
  dot(x, y, s * .13, col, a);
}
function window_(x, y, w, h, title, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - w / 2, y - h / 2, w, fs(2.4)); ctx.globalAlpha = 1;
  text(title, x, y - h / 2 + fs(1.7), { size: 2.3, align: 'center', fill: PALE, a });
}
function button(x, y, w, label, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - fs(1.5), w, fs(3)); ctx.globalAlpha = 1;
  text(label, x, y + fs(.9), { size: 2.4, align: 'center', fill: DEEP, a });
}
function field(x, y, w, label, value, a) {
  text(label, x - w / 2, y - fs(.6), { size: 2.1, align: 'left', fill: GREY, a });
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 1.6; ctx.strokeRect(x - w / 2, y, w, fs(2.6)); ctx.globalAlpha = 1;
  text(value, x - w / 2 + fs(.8), y + fs(1.8), { size: 2.2, align: 'left', fill: PALE, a });
}
function checkbox(x, y, s, on, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x, y, s, s);
  if (on) { ctx.beginPath(); ctx.moveTo(x + s * .15, y + s * .55); ctx.lineTo(x + s * .4, y + s * .8); ctx.lineTo(x + s * .85, y + s * .2); ctx.stroke(); }
  ctx.globalAlpha = 1;
}
function fileIcon(x, y, s, name, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x - s * .7, y - s); ctx.lineTo(x + s * .35, y - s); ctx.lineTo(x + s * .7, y - s * .6);
  ctx.lineTo(x + s * .7, y + s); ctx.lineTo(x - s * .7, y + s); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
  text(name, x, y + s + fs(2.6), { size: 2.2, align: 'center', fill: col, a });
}
function menu(x, y, w, items, sel, a) {
  const rh = fs(3);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(x, y, w, rh * items.length);
  ctx.strokeStyle = GREY; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, rh * items.length); ctx.globalAlpha = 1;
  items.forEach((s, i) => {
    if (i === sel) { ctx.globalAlpha = a; ctx.fillStyle = GREEN; ctx.fillRect(x, y + i * rh, w, rh); ctx.globalAlpha = 1; }
    text(s, x + fs(1), y + i * rh + rh * .68, { size: 2.2, align: 'left', fill: i === sel ? DEEP : PALE, a });
  });
}
function progBar(x, y, w, t, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y, w, fs(1.6));
  ctx.fillStyle = col; ctx.fillRect(x - w / 2, y, w * clamp(t), fs(1.6)); ctx.globalAlpha = 1;
}

function sNetworkmanager(P) {
  const a = win(P, at('networkmanager', 0), at('networkmanager', .2), at('plugins', 0), at('plugins', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  // top bar with clock + network icon
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(0, chh * .1, cw, fs(3.4)); ctx.globalAlpha = 1;
  text('12:00', cw * .88, chh * .1 + fs(2.4), { size: 2.6, align: 'center', fill: PALE, a });
  const pulse = ramp(P, at('networkmanager', .25), at('networkmanager', .7));
  wifi(cw * .76, chh * .1 + fs(2.6), fs(1.9), GLOW, a);
  ring(cw * .76, chh * .1 + fs(1.7), fs(2.6), AMBER, 2, a * pulse);
  text('NETWORK MANAGER', cw * .76, chh * .3, { size: 2.7, align: 'center', fill: AMBER, a });
  const opts = [['OpenVPN', GREEN], ['PPTP', GREEN], ['L2TP — NOT AVAILABLE', RED]];
  opts.forEach((o, i) => {
    const t = ramp(P, at('networkmanager', .3 + i * .16), at('networkmanager', .5 + i * .16)); if (t <= 0) return;
    const y = chh * (.5 + i * .13);
    dot(cw * .3, y, fs(.8), o[1], a * t);
    text(o[0], cw * .34, y + fs(.8), { size: 2.6, align: 'left', fill: o[1], a: a * t });
  });
  text('UBUNTU’S BUILT-IN NETWORK UTILITY', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('VPN ON UBUNTU', fs(3), fs(4.5), { size: 3, a });
}
function sPlugins(P) {
  const a = win(P, at('plugins', 0), at('plugins', .25), at('check', 0), at('check', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .5;
  window_(cx, cy, cw * .66, chh * .52, 'UBUNTU SOFTWARE CENTER', a);
  const pkgs = ['network-manager-openvpn-gnome', 'network-manager-pptp-gnome'];
  pkgs.forEach((s, i) => {
    const t = ramp(P, at('plugins', .2 + i * .2), at('plugins', .45 + i * .2)); if (t <= 0) return;
    const y = cy - chh * .08 + i * chh * .18;
    text(s, cx - cw * .28, y, { size: 2.2, align: 'left', fill: PALE, a: a * t });
    progBar(cx + cw * .05, y + fs(1.2), cw * .4, t, GREEN, a * t);
    text(t > .9 ? 'INSTALLED' : 'INSTALLING…', cx + cw * .05, y + fs(5), { size: 2.1, align: 'center', fill: GREEN, a: a * t });
  });
  text('TYPE THE FULL NAMES', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('“TECHNICAL” PACKAGES HIDE OTHERWISE', cw / 2, chh * .88, { size: 2.5, align: 'center', fill: GREY, a });
  chip('INSTALL THE EXTENSIONS FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sCheck(P) {
  const a = win(P, at('check', 0), at('check', .25), at('pptpcreds', 0), at('pptpcreds', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .48;
  window_(cx, cy, cw * .6, chh * .5, 'CONFIGURE VPN — VPN TAB', a);
  const t = ramp(P, at('check', .3), at('check', .6));
  button(cx, cy + chh * .12, cw * .2, 'ADD', GLOW, a);
  if (t > .4) menu(cx - cw * .2, cy - chh * .1, cw * .4, ['OpenVPN', 'PPTP'], -1, a * t);
  const ok = ramp(P, at('check', .65), at('check', .9));
  text('✓ INSTALLED CORRECTLY', cx, cy + chh * .34, { size: 2.8, align: 'center', fill: GREEN, a: a * ok });
  text('VPN CONNECTIONS → CONFIGURE VPN → ADD', cw / 2, chh * .14, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('THE POPUP PROVES IT', fs(3), fs(4.5), { size: 3, a });
}
function sPptpcreds(P) {
  const a = win(P, at('pptpcreds', 0), at('pptpcreds', .25), at('pptpadd', 0), at('pptpadd', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .5;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cx - cw * .3, cy - chh * .26, cw * .6, chh * .52);
  ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.strokeRect(cx - cw * .3, cy - chh * .26, cw * .6, chh * .52); ctx.globalAlpha = 1;
  text('PPTP CREDENTIALS', cx, cy - chh * .17, { size: 2.8, align: 'center', fill: AMBER, a });
  const rows = [['USER NAME', 'bill'], ['PASSWORD', '••••••••'], ['VPN SERVER', 'tunnel.greenhost.nl']];
  rows.forEach((row, i) => {
    const t = ramp(P, at('pptpcreds', .2 + i * .16), at('pptpcreds', .4 + i * .16)); if (t <= 0) return;
    field(cx, cy - chh * .08 + i * chh * .15, cw * .48, row[0], row[1], a * t);
  });
  text('HAVE THESE READY BEFORE YOU START', cw / 2, chh * .12, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('FROM YOUR VPN PROVIDER', fs(3), fs(4.5), { size: 3, a });
}
function sPptpadd(P) {
  const a = win(P, at('pptpadd', 0), at('pptpadd', .25), at('pptpfill', 0), at('pptpfill', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .48;
  window_(cx, cy, cw * .62, chh * .52, 'ADD A VPN CONNECTION', a);
  const sel = ramp(P, at('pptpadd', .35), at('pptpadd', .6)) > .5 ? 0 : -1;
  menu(cx - cw * .26, cy - chh * .12, cw * .52, ['POINT-TO-POINT TUNNELING PROTOCOL (PPTP)', 'OpenVPN'], sel, a);
  const t = ramp(P, at('pptpadd', .6), at('pptpadd', .85));
  button(cx, cy + chh * .17, cw * .22, 'CREATE…', t > .5 ? GREEN : GLOW, a);
  text('CONFIGURE VPN → ADD → PPTP', cw / 2, chh * .13, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('CHOOSE PPTP, THEN CREATE', fs(3), fs(4.5), { size: 3, a });
}
function sPptpfill(P) {
  const a = win(P, at('pptpfill', 0), at('pptpfill', .25), at('mppe', 0), at('mppe', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .5;
  window_(cx, cy, cw * .64, chh * .56, 'EDITING VPN CONNECTION', a);
  const rows = [['CONNECTION NAME', 'VPN to Greenhost'], ['GATEWAY', 'tunnel.greenhost.nl'], ['USER NAME', 'bill'], ['PASSWORD', '••••••••']];
  rows.forEach((row, i) => {
    const t = ramp(P, at('pptpfill', .12 + i * .12), at('pptpfill', .3 + i * .12)); if (t <= 0) return;
    field(cx, cy - chh * .16 + i * chh * .115, cw * .5, row[0], row[1], a * t);
  });
  const auto = ramp(P, at('pptpfill', .6), at('pptpfill', .85));
  checkbox(cx - cw * .25, cy + chh * .2, fs(1.5), auto > .5, GREEN, a);
  text('CONNECT AUTOMATICALLY', cx - cw * .25 + fs(2.2), cy + chh * .2 + fs(1.2), { size: 2.2, align: 'left', fill: PALE, a });
  button(cx + cw * .17, cy + chh * .2 + fs(.7), cw * .18, 'ADVANCED…', AMBER, a);
  chip('FILL IN THE DETAILS', fs(3), fs(4.5), { size: 3, a });
}
function sMppe(P) {
  const a = win(P, at('mppe', 0), at('mppe', .25), at('pptpconnect', 0), at('pptpconnect', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .48;
  window_(cx, cy, cw * .62, chh * .5, 'PPTP ADVANCED OPTIONS', a);
  const on = ramp(P, at('mppe', .3), at('mppe', .6));
  checkbox(cx - cw * .26, cy - chh * .08, fs(1.8), on > .5, GREEN, a);
  text('USE POINT-TO-POINT ENCRYPTION (MPPE)', cx - cw * .26 + fs(2.6), cy - chh * .08 + fs(1.4), { size: 2.3, align: 'left', fill: PALE, a });
  const warn = ramp(P, at('mppe', .55), at('mppe', .8));
  text('⚠ SOME AUTH METHODS UNAVAILABLE — EXPECTED', cx, cy + chh * .08, { size: 2.2, align: 'center', fill: AMBER, a: a * warn });
  button(cx - cw * .12, cy + chh * .18, cw * .16, 'OK', GLOW, a);
  button(cx + cw * .12, cy + chh * .18, cw * .16, 'APPLY', GREEN, a);
  text('ENCRYPTION MUST BE ENABLED', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('MPPE ON, THEN APPLY', fs(3), fs(4.5), { size: 3, a });
}
function sPptpconnect(P) {
  const a = win(P, at('pptpconnect', 0), at('pptpconnect', .25), at('openvpnfiles', 0), at('openvpnfiles', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(0, chh * .1, cw, fs(3.4)); ctx.globalAlpha = 1;
  text('12:00', cw * .9, chh * .1 + fs(2.4), { size: 2.6, align: 'center', fill: PALE, a });
  wifi(cw * .78, chh * .1 + fs(2.6), fs(1.9), GLOW, a);
  const on = ramp(P, at('pptpconnect', .45), at('pptpconnect', .75));
  lock(cw * .72, chh * .1 + fs(1.8), fs(1.2), GREEN, a * on);
  const sel = ramp(P, at('pptpconnect', .25), at('pptpconnect', .5)) > .5 ? 1 : -1;
  menu(cw * .52, chh * .24, cw * .4, ['VPN CONNECTIONS', 'VPN TO GREENHOST'], sel, a);
  text('ACTIVATE THE CONNECTION', cw / 2, chh * .62, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('A LOCK APPEARS BESIDE THE WIFI SIGNAL', cw / 2, chh * .72, { size: 2.6, align: 'center', fill: GREEN, a: a * on });
  chip('PPTP CONNECTED', fs(3), fs(4.5), { size: 3, a });
}
function sOpenvpnfiles(P) {
  const a = win(P, at('openvpnfiles', 0), at('openvpnfiles', .25), at('unzip', 0), at('unzip', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const files = [['air.ovpn', GLOW], ['ca.crt', PALE], ['user.crt', PALE], ['user.key', RED]];
  files.forEach((f, i) => {
    const t = ramp(P, at('openvpnfiles', .15 + i * .16), at('openvpnfiles', .35 + i * .16)); if (t <= 0) return;
    fileIcon(cw * (.17 + i * .22), chh * .46, fs(3), f[0], f[1], a * t);
  });
  const warn = ramp(P, at('openvpnfiles', .7), at('openvpnfiles', .95));
  text('user.key = YOUR PRIVATE KEY — PROTECT IT', cw / 2, chh * .76, { size: 2.6, align: 'center', fill: RED, a: a * warn });
  text('FOUR FILES FROM YOUR PROVIDER', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('OPENVPN NEEDS CERTIFICATES', fs(3), fs(4.5), { size: 3, a });
}
function sUnzip(P) {
  const a = win(P, at('unzip', 0), at('unzip', .25), at('import', 0), at('import', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const zx = cw * .28, zy = chh * .5;
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.5;
  ctx.strokeRect(zx - fs(4), zy - fs(5), fs(8), fs(10)); ctx.globalAlpha = 1;
  text('ZIP', zx, zy + fs(1), { size: 3, align: 'center', fill: AMBER, a });
  const out = ramp(P, at('unzip', .3), at('unzip', .8));
  const names = ['air.ovpn', 'ca.crt', 'user.crt', 'user.key'];
  names.forEach((n, i) => {
    const t = ramp(P, at('unzip', .3 + i * .12), at('unzip', .5 + i * .12)); if (t <= 0) return;
    const x = zx + (cw * (.56 + (i % 2) * .2) - zx) * out, y = zy + (chh * (.36 + Math.floor(i / 2) * .28) - zy) * out;
    fileIcon(x, y, fs(2.4), n, i === 3 ? RED : GLOW, a * t);
  });
  text('UNZIP INTO A FOLDER, E.G. ~/.vpn', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('FOUR FILES, READY TO IMPORT', fs(3), fs(4.5), { size: 3, a });
}
function sImport(P) {
  const a = win(P, at('import', 0), at('import', .25), at('use', 0), at('use', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const cx = cw * .5, cy = chh * .48;
  window_(cx, cy, cw * .62, chh * .52, 'CONFIGURE VPN — VPN TAB', a);
  const t = ramp(P, at('import', .3), at('import', .6));
  button(cx - cw * .14, cy + chh * .14, cw * .2, 'IMPORT', GLOW, a);
  if (t > .3) fileIcon(cx + cw * .16, cy - chh * .04, fs(2.4), 'air.ovpn', GLOW, a * t);
  const done = ramp(P, at('import', .65), at('import', .9));
  button(cx + cw * .14, cy + chh * .14, cw * .2, 'APPLY', GREEN, a * done);
  text('✓ CONNECTION READY', cx, cy + chh * .36, { size: 2.8, align: 'center', fill: GREEN, a: a * done });
  text('IMPORT THE .ovpn FILE, LEAVE THE REST', cw / 2, chh * .13, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('IMPORT, THEN APPLY', fs(3), fs(4.5), { size: 3, a });
}
function sUse(P) {
  const a = win(P, at('use', 0), at('use', .25), at('disconnect', 0), at('disconnect', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(0, chh * .1, cw, fs(3.4)); ctx.globalAlpha = 1;
  text('12:00', cw * .9, chh * .1 + fs(2.4), { size: 2.6, align: 'center', fill: PALE, a });
  wifi(cw * .78, chh * .1 + fs(2.6), fs(1.9), GLOW, a);
  const on = ramp(P, at('use', .4), at('use', .7));
  lock(cw * .72, chh * .1 + fs(1.8), fs(1.2), GREEN, a * on);
  const sel = ramp(P, at('use', .2), at('use', .45)) > .5 ? 1 : -1;
  menu(cw * .52, chh * .24, cw * .4, ['VPN CONNECTIONS', 'MY OPENVPN'], sel, a);
  text('SELECT IT, WAIT FOR THE PADLOCK', cw / 2, chh * .62, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('HOVER TO CONFIRM · THEN TEST', cw / 2, chh * .72, { size: 2.6, align: 'center', fill: GREEN, a: a * on });
  chip('USING YOUR NEW VPN', fs(3), fs(4.5), { size: 3, a });
}
function sDisconnect(P) {
  const a = ramp(P, at('disconnect', 0), at('disconnect', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(0, chh * .1, cw, fs(3.4)); ctx.globalAlpha = 1;
  text('12:00', cw * .9, chh * .1 + fs(2.4), { size: 2.6, align: 'center', fill: PALE, a });
  wifi(cw * .78, chh * .1 + fs(2.6), fs(1.9), GLOW, a);
  const off = ramp(P, at('disconnect', .35), at('disconnect', .7));
  lock(cw * .72, chh * .1 + fs(1.8), fs(1.2), GREEN, a * (1 - off));
  const sel = off > .4 ? 1 : -1;
  menu(cw * .52, chh * .24, cw * .4, ['VPN CONNECTIONS', 'DISCONNECT VPN'], sel, a);
  text('BACK TO THE NORMAL CONNECTION', cw / 2, chh * .62, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('(THE FILTERED ONE)', cw / 2, chh * .72, { size: 2.6, align: 'center', fill: GREY, a: a * off });
  chip('ONE CLICK TO DISCONNECT', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sNetworkmanager(P); sPlugins(P); sCheck(P); sPptpcreds(P); sPptpadd(P); sPptpfill(P); sMppe(P); sPptpconnect(P); sOpenvpnfiles(P); sUnzip(P); sImport(P); sUse(P); sDisconnect(P); paperTop(.6); });
