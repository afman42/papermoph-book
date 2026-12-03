/* story.js — Basic Internet Security, chapter 8 "Installing Keepass": one scene per step, drawn from P alone. */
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
function windowBox(x, y, w, h, title, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = '#39434d'; ctx.fillRect(x - w / 2, y - h / 2, w, fs(3)); ctx.globalAlpha = 1;
  text(title, x, y - h / 2 + fs(2.2), { size: 2.4, align: 'center', fill: PALE, a });
}
function button(x, y, w, label, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - fs(1.8), w, fs(3.6)); ctx.globalAlpha = 1;
  text(label, x, y + fs(1.1), { size: 2.6, align: 'center', fill: DEEP, a });
}
function progressBar(x, y, w, frac, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(x - w / 2, y, w, fs(1.8));
  ctx.fillStyle = col; ctx.fillRect(x - w / 2, y, w * frac, fs(1.8)); ctx.globalAlpha = 1;
}

function sTwoos(P) {
  const a = win(P, at('twoos', 0), at('twoos', .2), at('keychain', 0), at('keychain', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .28, chh * .5, cw * .36, chh * .44, 'UBUNTU', a);
  windowBox(cw * .72, chh * .5, cw * .36, chh * .44, 'WINDOWS', a);
  lock(cw * .28, chh * .54, fs(3), GLOW, a);
  lock(cw * .72, chh * .54, fs(3), GLOW, a);
  text('KEEPASSX', cw * .28, chh * .74, { size: 2.6, align: 'center', fill: GLOW, a });
  text('KEEPASS', cw * .72, chh * .74, { size: 2.6, align: 'center', fill: GLOW, a });
  text('ONE MANAGER, TWO SYSTEMS', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  chip('INSTALLING KEEPASS', fs(3), fs(4.5), { size: 3, a });
}
function sKeychain(P) {
  const a = win(P, at('keychain', 0), at('keychain', .25), at('softwarecenter', 0), at('softwarecenter', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .5, chh * .5, cw * .52, chh * .46, 'MAC OS X', a);
  // keychain ring with keys
  ring(cw * .5, chh * .5, fs(5), AMBER, 2.5, a);
  lock(cw * .5, chh * .5, fs(2), AMBER, a);
  text('KEYCHAIN — BUILT IN', cw / 2, chh * .76, { size: 2.8, align: 'center', fill: AMBER, a });
  text('NOT OPEN SOURCE · MAC ONLY', cw / 2, chh * .84, { size: 2.5, align: 'center', fill: GREY, a });
  chip('JUST AS SAFE, LESS PORTABLE', fs(3), fs(4.5), { size: 3, a });
}
function sSoftwarecenter(P) {
  const a = win(P, at('softwarecenter', 0), at('softwarecenter', .25), at('search', 0), at('search', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const open = ramp(P, at('softwarecenter', .2), at('softwarecenter', .7));
  windowBox(cw * .5, chh * .52, cw * (.3 + .3 * open), chh * (.3 + .2 * open), 'UBUNTU SOFTWARE CENTER', a);
  text('APPLICATIONS →', cw * .5, chh * .26, { size: 2.7, align: 'center', fill: GREY, a });
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('softwarecenter', .4 + i * .12), at('softwarecenter', .55 + i * .12)); if (t <= 0) continue;
    ctx.globalAlpha = a * t; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .3, chh * (.44 + i * .1), cw * .4, fs(2.6)); ctx.globalAlpha = 1;
  }
  chip('THE FRONT DOOR ON UBUNTU', fs(3), fs(4.5), { size: 3, a });
}
function sSearch(P) {
  const a = win(P, at('search', 0), at('search', .25), at('authenticate', 0), at('authenticate', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .5, chh * .52, cw * .6, chh * .5, 'UBUNTU SOFTWARE CENTER', a);
  // search field
  ctx.globalAlpha = a; ctx.fillStyle = DEEP; ctx.fillRect(cw * .62, chh * .36, cw * .2, fs(3.4)); ctx.globalAlpha = 1;
  const typed = ramp(P, at('search', .2), at('search', .6));
  text('KeePass'.slice(0, Math.floor(typed * 7)), cw * .63, chh * .36 + fs(2.5), { size: 2.6, align: 'left', fill: GLOW, a });
  const found = ramp(P, at('search', .55), at('search', .8));
  ctx.globalAlpha = a * found; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .3, chh * .52, cw * .4, fs(5)); ctx.globalAlpha = 1;
  lock(cw * .35, chh * .52 + fs(2.6), fs(1.4), GLOW, a * found);
  text('KeePassX', cw * .42, chh * .52 + fs(3.2), { size: 2.8, align: 'left', fill: PALE, a: a * found });
  button(cw * .62, chh * .52 + fs(2.6), fs(8), 'INSTALL', GREEN, a * found);
  chip('SEARCH, HIGHLIGHT, INSTALL', fs(3), fs(4.5), { size: 3, a });
}
function sAuthenticate(P) {
  const a = win(P, at('authenticate', 0), at('authenticate', .25), at('verify', 0), at('verify', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .5, chh * .5, cw * .48, chh * .4, 'AUTHENTICATE', a);
  lock(cw * .5, chh * .42, fs(2.2), AMBER, a);
  ctx.globalAlpha = a; ctx.fillStyle = DEEP; ctx.fillRect(cw * .36, chh * .55, cw * .28, fs(3.4)); ctx.globalAlpha = 1;
  const typed = ramp(P, at('authenticate', .25), at('authenticate', .6));
  text('••••••••'.slice(0, Math.floor(typed * 8)), cw * .37, chh * .55 + fs(2.5), { size: 2.8, align: 'left', fill: PALE, a });
  const go = ramp(P, at('authenticate', .6), at('authenticate', .8));
  button(cw * .5, chh * .7, fs(13), 'AUTHENTICATE', go > .5 ? GREEN : GREY, a);
  progressBar(cw * .5, chh * .82, cw * .4, ramp(P, at('authenticate', .65), at('authenticate', .95)), GREEN, a * go);
  chip('AUTHORISE THE INSTALL', fs(3), fs(4.5), { size: 3, a });
}
function sVerify(P) {
  const a = win(P, at('verify', 0), at('verify', .25), at('download', 0), at('download', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const done = ramp(P, at('verify', .2), at('verify', .7));
  progressBar(cw * .5, chh * .36, cw * .44, done, GREEN, a * (1 - done * .6));
  text(done > .8 ? 'PROGRESS GONE = INSTALLED' : 'INSTALLING…', cw / 2, chh * .3, { size: 2.9, align: 'center', fill: done > .8 ? GREEN : GREY, a });
  // menu path
  const path = ['APPLICATIONS', 'ACCESSORIES', 'KEEPASSX'];
  path.forEach((s, i) => {
    const t = ramp(P, at('verify', .3 + i * .15), at('verify', .5 + i * .15)); if (t <= 0) return;
    const x = cw * (.22 + i * .28), y = chh * .62;
    ctx.globalAlpha = a * t; ctx.fillStyle = i === 2 ? '#24382c' : '#232d36'; ctx.fillRect(x - fs(7), y - fs(2.4), fs(14), fs(4.8)); ctx.globalAlpha = 1;
    text(s, x, y + fs(1), { size: 2.3, align: 'center', fill: i === 2 ? GREEN : PALE, a: a * t });
    if (i < 2) text('→', x + fs(9), y + fs(1), { size: 3, align: 'center', fill: GREY, a: a * t });
  });
  chip('CHECK: OPEN IT FROM THE MENU', fs(3), fs(4.5), { size: 3, a });
}
function sDownload(P) {
  const a = win(P, at('download', 0), at('download', .25), at('wizard', 0), at('wizard', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .5, chh * .46, cw * .62, chh * .48, 'KEEPASS.INFO / DOWNLOAD', a);
  const dl = ramp(P, at('download', .3), at('download', .8));
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .3, chh * .42, cw * .4, fs(5)); ctx.globalAlpha = 1;
  text('KeePass-2.15-Setup.exe', cw * .5, chh * .42 + fs(3.2), { size: 2.5, align: 'center', fill: GLOW, a });
  progressBar(cw * .5, chh * .56, cw * .4, dl, GLOW, a);
  text(dl > .9 ? 'DOUBLE-CLICK TO RUN' : 'DOWNLOADING…', cw / 2, chh * .68, { size: 2.7, align: 'center', fill: dl > .9 ? GREEN : GREY, a });
  chip('ON WINDOWS: DOWNLOAD FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sWizard(P) {
  const a = win(P, at('wizard', 0), at('wizard', .25), at('install', 0), at('install', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const steps = ['LANGUAGE: ENGLISH', 'I ACCEPT THE AGREEMENT', 'LOCATION: DEFAULT', 'COMPONENTS: DEFAULT'];
  const cur = Math.min(3, Math.floor(ramp(P, at('wizard', .1), at('wizard', .9)) * 4));
  windowBox(cw * .5, chh * .5, cw * .56, chh * .44, 'KEEPASS SETUP', a);
  steps.forEach((s, i) => {
    const t = ramp(P, at('wizard', .15 + i * .18), at('wizard', .3 + i * .18)); if (t <= 0) return;
    const y = chh * (.42 + i * .09);
    text(i < cur ? '✓' : '·', cw * .32, y, { size: 3, align: 'center', fill: i < cur ? GREEN : GREY, a: a * t });
    text(s, cw * .38, y, { size: 2.6, align: 'left', fill: i === cur ? '#e8e2d0' : GREY, a: a * t });
  });
  button(cw * .62, chh * .78, fs(9), 'NEXT >', GLOW, a);
  chip('THE INSTALLER WIZARD', fs(3), fs(4.5), { size: 3, a });
}
function sInstall(P) {
  const a = ramp(P, at('install', 0), at('install', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  windowBox(cw * .5, chh * .48, cw * .56, chh * .44, 'READY TO INSTALL', a);
  text('SUMMARY OF YOUR OPTIONS', cw / 2, chh * .42, { size: 2.6, align: 'center', fill: GREY, a });
  const go = ramp(P, at('install', .25), at('install', .85));
  button(cw * .5, chh * .52, fs(10), 'INSTALL', go > .1 ? GREEN : GLOW, a);
  progressBar(cw * .5, chh * .64, cw * .42, go, GREEN, a);
  lock(cw * .5, chh * .82, fs(2.4), GREEN, a * ramp(P, at('install', .7), at('install', .95)));
  text(go > .9 ? 'KEEPASS IS ON THE MACHINE' : '', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('PRESS INSTALL', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sTwoos(P); sKeychain(P); sSoftwarecenter(P); sSearch(P); sAuthenticate(P); sVerify(P); sDownload(P); sWizard(P); sInstall(P); paperTop(.6); });
