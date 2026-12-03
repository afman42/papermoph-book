/* story.js — Basic Internet Security, chapter 19 "Using Thunderbird": one scene per step, drawn from P alone. */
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
function lock(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .18);
  ctx.beginPath(); ctx.arc(x, y - s * .35, s * .5, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(x - s * .7, y - s * .35, s * 1.4, s * 1.1);
  ctx.fillStyle = DEEP; ctx.beginPath(); ctx.arc(x, y + s * .15, s * .16, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .06, y + s * .15, s * .12, s * .3); ctx.globalAlpha = 1;
}
function window_(x, y, w, h, title, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = '#22303c'; ctx.fillRect(x - w / 2, y - h / 2, w, fs(1.8)); ctx.globalAlpha = 1;
  text(title, x - w / 2 + fs(.8), y - h / 2 + fs(1.3), { size: 2.2, align: 'left', fill: col, a });
}
function bird(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2, y); ctx.quadraticCurveTo(x - s * .4, y - s * 1.6, x + s * 1.2, y - s * .6);
  ctx.quadraticCurveTo(x + s * 2, y - s * .2, x + s * 1.2, y + s * .5);
  ctx.quadraticCurveTo(x, y + s * 1.2, x - s * 1.4, y + s * .6); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  dot(x + s * .9, y - s * .5, s * .18, DEEP, a);
}

function sClient(P) {
  const a = win(P, at('client', 0), at('client', .2), at('features', 0), at('features', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  window_(cw * .36, chh * .5, cw * .4, chh * .34, 'THUNDERBIRD — ON YOUR PC', GLOW, a);
  bird(cw * .36, chh * .52, fs(2.6), GLOW, a);
  const web = ramp(P, at('client', .35), at('client', .8));
  window_(cw * .78, chh * .5, cw * .3, chh * .26, 'WEBMAIL', GREY, a * web);
  envelope(cw * .78, chh * .52, fs(4), GREY, a * web);
  text('A MAIL USER AGENT (MUA)', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('INSTALLED, NOT BROWSED', fs(3), fs(4.5), { size: 3, a });
}
function sFeatures(P) {
  const a = win(P, at('features', 0), at('features', .25), at('accounts', 0), at('accounts', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  window_(cw * .5, chh * .5, cw * .62, chh * .44, 'THUNDERBIRD', GLOW, a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('features', .25 + i * .15), at('features', .45 + i * .15)); if (t <= 0) continue;
    const y = chh * (.38 + i * .11);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .24, y, cw * .2, chh * .07); ctx.globalAlpha = 1;
    text(['INBOX', 'WORK', 'FAMILY'][i], cw * .34, y + chh * .047, { size: 2.3, align: 'center', fill: GLOW, a: a * t });
  }
  const srch = ramp(P, at('features', .6), at('features', .9));
  ctx.globalAlpha = a * srch; ctx.strokeStyle = AMBER; ctx.lineWidth = 2; ctx.strokeRect(cw * .5, chh * .36, cw * .22, chh * .06); ctx.globalAlpha = 1;
  text('SEARCH', cw * .61, chh * .405, { size: 2.3, align: 'center', fill: AMBER, a: a * srch });
  text('MANY MAILBOXES · FOLDERS · SEARCH', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('ONE INTERFACE', fs(3), fs(4.5), { size: 3, a });
}
function sAccounts(P) {
  const a = win(P, at('accounts', 0), at('accounts', .25), at('privacy', 0), at('privacy', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  bird(cw * .5, chh * .5, fs(3), GLOW, a);
  [[.2, .32, 'ISP ACCOUNT'], [.8, .32, 'WEBMAIL ACCOUNT']].forEach((p, i) => {
    const t = ramp(P, at('accounts', .25 + i * .2), at('accounts', .5 + i * .2)); if (t <= 0) return;
    node(cw * p[0], chh * p[1], fs(1.4), GREEN, a * t);
    link(cw * .5, chh * .5, cw * p[0], chh * p[1], GREEN, a * t * .8);
    text(p[2], cw * p[0], chh * p[1] - fs(3), { size: 2.4, align: 'center', fill: GREEN, a: a * t });
  });
  text('KEEP THE ADDRESS — CHANGE THE TOOL', cw / 2, chh * .82, { size: 2.7, align: 'center', fill: '#e8e2d0', a });
  chip('WORKS WITH YOUR ACCOUNT', fs(3), fs(4.5), { size: 3, a });
}
function sPrivacy(P) {
  const a = win(P, at('privacy', 0), at('privacy', .25), at('windows', 0), at('windows', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  const cx = cw * .34, cy = chh * .5;
  bird(cx, cy, fs(2.8), GLOW, a);
  const sh = ramp(P, at('privacy', .3), at('privacy', .8));
  ring(cx, cy, fs(6), GREEN, 3, a * sh);
  text('ON YOUR MACHINE', cx, chh * .76, { size: 2.6, align: 'center', fill: GREEN, a });
  window_(cw * .76, chh * .5, cw * .3, chh * .26, 'WEBMAIL', GREY, a);
  dot(cw * .76, chh * .44, fs(1.2), RED, a);
  dot(cw * .76, chh * .44, fs(.45), DEEP, a);
  text('ON THEIR SERVER', cw * .76, chh * .76, { size: 2.6, align: 'center', fill: GREY, a });
  chip('GREATER PRIVACY', fs(3), fs(4.5), { size: 3, a });
}
function sWindows(P) {
  const a = win(P, at('windows', 0), at('windows', .25), at('wizard', 0), at('wizard', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  window_(cw * .5, chh * .46, cw * .56, chh * .4, 'DOWNLOAD PAGE', GLOW, a);
  text('OS + LANGUAGE DETECTED', cw / 2, chh * .38, { size: 2.6, align: 'center', fill: GLOW, a });
  const dl = ramp(P, at('windows', .3), at('windows', .85));
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .3, chh * .46, cw * .4, chh * .04);
  ctx.fillStyle = GREEN; ctx.fillRect(cw * .3, chh * .46, cw * .4 * dl, chh * .04); ctx.globalAlpha = 1;
  text('SAVE THE SETUP FILE', cw / 2, chh * .58, { size: 2.6, align: 'center', fill: GREY, a });
  text('CLOSE ALL APPLICATIONS', cw / 2, chh * .8, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('WINDOWS: DOWNLOAD FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sWizard(P) {
  const a = win(P, at('wizard', 0), at('wizard', .25), at('ubuntu', 0), at('ubuntu', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  window_(cw * .5, chh * .48, cw * .56, chh * .42, 'SETUP WIZARD', GLOW, a);
  const steps = ['WELCOME', 'STANDARD SETUP', 'DEFAULT MAIL? ✓', 'FINISH'];
  steps.forEach((s, i) => {
    const t = ramp(P, at('wizard', .2 + i * .16), at('wizard', .4 + i * .16)); if (t <= 0) return;
    text(s, cw * .5, chh * (.38 + i * .09), { size: 2.6, align: 'center', fill: i === 1 ? GREEN : PALE, a: a * t });
  });
  text('CUSTOM IS FOR EXPERTS', cw / 2, chh * .82, { size: 2.5, align: 'center', fill: GREY, a });
  chip('NEXT → FINISH', fs(3), fs(4.5), { size: 3, a });
}
function sUbuntu(P) {
  const a = win(P, at('ubuntu', 0), at('ubuntu', .25), at('mac', 0), at('mac', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  window_(cw * .5, chh * .46, cw * .56, chh * .4, 'UBUNTU SOFTWARE CENTER', GLOW, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.strokeRect(cw * .3, chh * .36, cw * .4, chh * .06); ctx.globalAlpha = 1;
  text('THUNDERBIRD', cw / 2, chh * .405, { size: 2.5, align: 'center', fill: PALE, a });
  const inst = ramp(P, at('ubuntu', .35), at('ubuntu', .8));
  ctx.globalAlpha = a * inst; ctx.fillStyle = GREEN; ctx.fillRect(cw * .42, chh * .5, cw * .16, chh * .07); ctx.globalAlpha = 1;
  text('INSTALL', cw / 2, chh * .55, { size: 2.5, align: 'center', fill: DEEP, a: a * inst });
  text('LIBRARIES COME ALONG', cw / 2, chh * .8, { size: 2.6, align: 'center', fill: GREY, a });
  chip('UBUNTU 10.04+', fs(3), fs(4.5), { size: 3, a });
}
function sMac(P) {
  const a = win(P, at('mac', 0), at('mac', .25), at('warning', 0), at('warning', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const drag = ramp(P, at('mac', .3), at('mac', .85));
  const bx = lerp(cw * .3, cw * .66, drag), by = chh * .46;
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.strokeRect(cw * .16, chh * .34, cw * .28, chh * .26); ctx.globalAlpha = 1;
  text('DISK IMAGE', cw * .3, chh * .66, { size: 2.4, align: 'center', fill: GREY, a });
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 2; ctx.strokeRect(cw * .56, chh * .34, cw * .28, chh * .26); ctx.globalAlpha = 1;
  text('APPLICATIONS', cw * .7, chh * .66, { size: 2.4, align: 'center', fill: GREEN, a });
  bird(bx, by, fs(2.2), GLOW, a);
  link(cw * .3, chh * .46, bx, by, GLOW, a * .6, true);
  text('DRAG IT IN — INSTALLED', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('MAC OS X', fs(3), fs(4.5), { size: 3, a });
}
function sWarning(P) {
  const a = win(P, at('warning', 0), at('warning', .25), at('first', 0), at('first', .25)); if (a <= 0) return;
  bg('#1a1410', DEEP);
  window_(cw * .5, chh * .48, cw * .56, chh * .36, 'MAC OS X', AMBER, a);
  text('DOWNLOADED FROM THE INTERNET', cw / 2, chh * .44, { size: 2.6, align: 'center', fill: AMBER, a });
  const ok = ramp(P, at('warning', .4), at('warning', .85));
  ctx.globalAlpha = a * ok; ctx.fillStyle = GREEN; ctx.fillRect(cw * .42, chh * .52, cw * .16, chh * .07); ctx.globalAlpha = 1;
  text('OPEN', cw / 2, chh * .57, { size: 2.5, align: 'center', fill: DEEP, a: a * ok });
  text('FROM THE MOZILLA SITE? OPEN IT', cw / 2, chh * .78, { size: 2.6, align: 'center', fill: GREY, a });
  chip('THE FIRST-RUN WARNING', fs(3), fs(4.5), { size: 3, a });
}
function sFirst(P) {
  const a = win(P, at('first', 0), at('first', .25), at('next', 0), at('next', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  window_(cw * .5, chh * .48, cw * .56, chh * .42, 'ACCOUNT SETUP', GLOW, a);
  const fields = ['NAME', 'E-MAIL ADDRESS', 'PASSWORD'];
  fields.forEach((s, i) => {
    const t = ramp(P, at('first', .25 + i * .16), at('first', .45 + i * .16)); if (t <= 0) return;
    ctx.globalAlpha = a * t; ctx.strokeStyle = GREY; ctx.lineWidth = 1.8; ctx.strokeRect(cw * .32, chh * (.36 + i * .1), cw * .36, chh * .065); ctx.globalAlpha = 1;
    text(s, cw * .34, chh * (.36 + i * .1) + chh * .045, { size: 2.3, align: 'left', fill: PALE, a: a * t });
  });
  text('SETTINGS COME FROM YOUR PROVIDER', cw / 2, chh * .82, { size: 2.6, align: 'center', fill: GREY, a });
  chip('FIRST RUN', fs(3), fs(4.5), { size: 3, a });
}
function sNext(P) {
  const a = ramp(P, at('next', 0), at('next', .3)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  bird(cw * .5, chh * .44, fs(3.4), GLOW, a);
  const lk = ramp(P, at('next', .3), at('next', .8));
  lock(cw * .5, chh * .44, fs(2), GREEN, a * lk);
  text('INSTALLED IS ONLY THE BEGINNING', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('NEXT: SECURE CONNECTIONS', cw / 2, chh * .78, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('NOW LOCK IT DOWN', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sClient(P); sFeatures(P); sAccounts(P); sPrivacy(P); sWindows(P); sWizard(P); sUbuntu(P);
  sMac(P); sWarning(P); sFirst(P); sNext(P);
  paperTop(.6);
});
