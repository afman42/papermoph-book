/* story.js — Basic Internet Security, chapter 20 "Setting Up Thunderbird to Use Secure Connections": one scene per step, drawn from P alone. */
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
function server(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s * .8, y - s, s * 1.6, s * 2);
  ctx.fillStyle = DEEP; ctx.fillRect(x - s * .55, y - s * .6, s * 1.1, s * .18); ctx.fillRect(x - s * .55, y - s * .1, s * 1.1, s * .18);
  ctx.globalAlpha = 1;
  dot(x + s * .5, y + s * .55, s * .12, GREEN, a);
}
function window_(x, y, w, h, title, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = '#22303c'; ctx.fillRect(x - w / 2, y - h / 2, w, fs(1.8)); ctx.globalAlpha = 1;
  text(title, x - w / 2 + fs(.8), y - h / 2 + fs(1.3), { size: 2.2, align: 'left', fill: col, a });
}
function tunnel(P, key, a, from, to, col) {
  const t = ramp(P, at(key, .25), at(key, .85));
  const x2 = lerp(from, to, t);
  ctx.globalAlpha = a * .25; ctx.fillStyle = col; ctx.fillRect(from, chh * .44, x2 - from, chh * .12); ctx.globalAlpha = 1;
  link(from, chh * .44, x2, chh * .44, col, a); link(from, chh * .56, x2, chh * .56, col, a);
  return t;
}

function sRightway(P) {
  const a = win(P, at('rightway', 0), at('rightway', .2), at('ssl', 0), at('ssl', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  node(cw * .16, chh * .5, fs(1.5), GLOW, a);
  text('YOU', cw * .16, chh * .62, { size: 2.5, align: 'center', fill: GLOW, a });
  server(cw * .84, chh * .5, fs(2), '#39424d', a);
  text('MAIL SERVER', cw * .84, chh * .66, { size: 2.5, align: 'center', fill: GREY, a });
  const good = ramp(P, at('rightway', .3), at('rightway', .8));
  link(cw * .2, chh * .44, cw * .8, chh * .44, GREEN, a * good);
  lock(cw * .5, chh * .4, fs(1.8), GREEN, a * good);
  text('SECURE', cw * .5, chh * .33, { size: 2.6, align: 'center', fill: GREEN, a: a * good });
  link(cw * .2, chh * .58, cw * .8, chh * .58, RED, a * .8, true);
  text('INSECURE', cw * .5, chh * .66, { size: 2.6, align: 'center', fill: RED, a });
  chip('A RIGHT WAY AND A WRONG WAY', fs(3), fs(4.5), { size: 3, a });
}
function sSsl(P) {
  const a = win(P, at('ssl', 0), at('ssl', .25), at('starttls', 0), at('starttls', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  node(cw * .16, chh * .5, fs(1.5), GLOW, a);
  server(cw * .84, chh * .5, fs(2), '#39424d', a);
  tunnel(P, 'ssl', a, cw * .2, cw * .8, GREEN);
  envelope(cw * .5, chh * .5, fs(4.4), PALE, a);
  lock(cw * .5, chh * .5, fs(1.2), GREEN, a);
  text('SSL / TLS', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('PASSWORD + CONTENT SEALED', cw / 2, chh * .78, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('WHENEVER POSSIBLE', fs(3), fs(4.5), { size: 3, a });
}
function sStarttls(P) {
  const a = win(P, at('starttls', 0), at('starttls', .25), at('halfway', 0), at('halfway', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  node(cw * .16, chh * .5, fs(1.5), GLOW, a);
  server(cw * .84, chh * .5, fs(2), '#39424d', a);
  link(cw * .2, chh * .5, cw * .8, chh * .5, GREY, a, true);
  const up = ramp(P, at('starttls', .35), at('starttls', .85));
  tunnel(P, 'starttls', a * up, cw * .2, cw * .8, GLOW);
  text('STARTTLS', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('A VARIATION OF SSL / TLS', cw / 2, chh * .78, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('THE CONNECTION, UPGRADED', fs(3), fs(4.5), { size: 3, a });
}
function sHalfway(P) {
  const a = win(P, at('halfway', 0), at('halfway', .25), at('pgp', 0), at('pgp', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  node(cw * .12, chh * .5, fs(1.4), GLOW, a);
  server(cw * .5, chh * .5, fs(2), '#39424d', a);
  figure(cw * .88, chh * .6, fs(2.4), PALE, a);
  tunnel(P, 'halfway', a, cw * .16, cw * .46, GREEN);
  const open = ramp(P, at('halfway', .45), at('halfway', .85));
  link(cw * .54, chh * .5, cw * .84, chh * .5, RED, a * open, true);
  dot(cw * .7, chh * .42, fs(1.2), RED, a * open);
  dot(cw * .7, chh * .42, fs(.45), DEEP, a * open);
  text('SECURE — ONLY HALFWAY', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('SERVER → RECIPIENT STAYS OPEN', cw / 2, chh * .8, { size: 2.6, align: 'center', fill: RED, a: a * open });
  chip('KNOW THE LIMIT', fs(3), fs(4.5), { size: 3, a });
}
function sPgp(P) {
  const a = win(P, at('pgp', 0), at('pgp', .25), at('details', 0), at('details', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  server(cw * .2, chh * .5, fs(2), '#39424d', a);
  figure(cw * .84, chh * .6, fs(2.4), PALE, a);
  const t = ramp(P, at('pgp', .3), at('pgp', .85));
  const x = lerp(cw * .26, cw * .78, t);
  link(cw * .26, chh * .5, cw * .78, chh * .5, GLOW, a * .6, true);
  envelope(x, chh * .5, fs(5), GLOW, a);
  lock(x, chh * .5, fs(1.3), GLOW, a);
  text('PGP COVERS THE SECOND HALF', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('NEXT CHAPTER', cw / 2, chh * .8, { size: 2.6, align: 'center', fill: GLOW, a });
  chip('FIRST STEP: THE CONNECTION', fs(3), fs(4.5), { size: 3, a });
}
function sDetails(P) {
  const a = win(P, at('details', 0), at('details', .25), at('gmail', 0), at('gmail', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  window_(cw * .5, chh * .5, cw * .6, chh * .48, 'WHAT YOU NEED', GLOW, a);
  const rows = ['USERNAME + PASSWORD', 'INCOMING: NAME · POP/IMAP · PORT', 'OUTGOING: NAME · PORT', 'SECURITY PROTOCOL'];
  rows.forEach((s, i) => {
    const t = ramp(P, at('details', .2 + i * .14), at('details', .4 + i * .14)); if (t <= 0) return;
    text(s, cw * .26, chh * (.38 + i * .1), { size: 2.4, align: 'left', fill: PALE, a: a * t });
  });
  text('FROM YOUR PROVIDER', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('IF AUTO-DETECT FAILS', fs(3), fs(4.5), { size: 3, a });
}
function sGmail(P) {
  const a = win(P, at('gmail', 0), at('gmail', .25), at('wizard', 0), at('wizard', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  window_(cw * .5, chh * .48, cw * .58, chh * .4, 'GMAIL SETTINGS', GLOW, a);
  text('FORWARDING AND POP/IMAP', cw / 2, chh * .4, { size: 2.6, align: 'center', fill: PALE, a });
  const en = ramp(P, at('gmail', .35), at('gmail', .7));
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 2; ctx.strokeRect(cw * .36, chh * .46, fs(1.6), fs(1.6)); ctx.globalAlpha = 1;
  if (en > 0) {
    ctx.globalAlpha = a * en; ctx.strokeStyle = GREEN; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.moveTo(cw * .36 + fs(.25), chh * .46 + fs(.85)); ctx.lineTo(cw * .36 + fs(.65), chh * .46 + fs(1.3)); ctx.lineTo(cw * .36 + fs(1.4), chh * .46 + fs(.3)); ctx.stroke(); ctx.globalAlpha = 1;
  }
  text('ENABLE IMAP', cw * .36 + fs(2.4), chh * .46 + fs(1.2), { size: 2.5, align: 'left', fill: GREEN, a });
  text('SAVE CHANGES', cw / 2, chh * .8, { size: 2.7, align: 'center', fill: '#e8e2d0', a: a * en });
  chip('PREPARE GMAIL FIRST', fs(3), fs(4.5), { size: 3, a });
}
function sWizard(P) {
  const a = win(P, at('wizard', 0), at('wizard', .25), at('detect', 0), at('detect', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  window_(cw * .5, chh * .48, cw * .56, chh * .42, 'ACCOUNT SETUP', GLOW, a);
  const fields = ['NAME (NEED NOT BE REAL)', 'E-MAIL ADDRESS', 'PASSWORD'];
  fields.forEach((s, i) => {
    const t = ramp(P, at('wizard', .25 + i * .16), at('wizard', .45 + i * .16)); if (t <= 0) return;
    ctx.globalAlpha = a * t; ctx.strokeStyle = GREY; ctx.lineWidth = 1.8; ctx.strokeRect(cw * .3, chh * (.36 + i * .1), cw * .4, chh * .065); ctx.globalAlpha = 1;
    text(s, cw * .32, chh * (.36 + i * .1) + chh * .045, { size: 2.2, align: 'left', fill: PALE, a: a * t });
  });
  text('THEN: CONTINUE', cw / 2, chh * .82, { size: 2.6, align: 'center', fill: GREY, a });
  chip('STEP BY STEP', fs(3), fs(4.5), { size: 3, a });
}
function sDetect(P) {
  const a = win(P, at('detect', 0), at('detect', .25), at('manual', 0), at('manual', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  window_(cw * .5, chh * .48, cw * .6, chh * .4, 'DETECTED SETTINGS', GLOW, a);
  const rows = [['IMAP.EXAMPLE.COM', 'SSL/TLS', GREEN], ['SMTP.EXAMPLE.COM', 'STARTTLS', GLOW]];
  rows.forEach((r, i) => {
    const t = ramp(P, at('detect', .3 + i * .2), at('detect', .55 + i * .2)); if (t <= 0) return;
    text(r[0], cw * .26, chh * (.42 + i * .12), { size: 2.4, align: 'left', fill: PALE, a: a * t });
    text(r[1], cw * .74, chh * (.42 + i * .12), { size: 2.4, align: 'right', fill: r[2], a: a * t });
  });
  text('CHECK THE PROTOCOL', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('ANYTHING ELSE = INSECURE', cw / 2, chh * .8, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('AUTO-DETECT', fs(3), fs(4.5), { size: 3, a });
}
function sManual(P) {
  const a = win(P, at('manual', 0), at('manual', .25), at('outgoing', 0), at('outgoing', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  window_(cw * .5, chh * .48, cw * .6, chh * .42, 'SERVER SETTINGS — INCOMING', GLOW, a);
  text('IMAP SERVER NAME', cw * .26, chh * .42, { size: 2.4, align: 'left', fill: PALE, a });
  const sel = ramp(P, at('manual', .35), at('manual', .8));
  ctx.globalAlpha = a * sel; ctx.fillStyle = GREEN; ctx.fillRect(cw * .26, chh * .46, cw * .2, chh * .07); ctx.globalAlpha = 1;
  text('SSL/TLS', cw * .36, chh * .51, { size: 2.5, align: 'center', fill: DEEP, a: a * sel });
  text('CONNECTION SECURITY', cw * .26, chh * .6, { size: 2.3, align: 'left', fill: GREY, a });
  text('“NORMAL PASSWORD” IS ENCRYPTED BY THE CONNECTION', cw / 2, chh * .8, { size: 2.4, align: 'center', fill: GREEN, a });
  chip('MANUAL SETUP', fs(3), fs(4.5), { size: 3, a });
}
function sOutgoing(P) {
  const a = win(P, at('outgoing', 0), at('outgoing', .25), at('test', 0), at('test', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  window_(cw * .5, chh * .48, cw * .6, chh * .42, 'OUTGOING SERVER (SMTP)', GLOW, a);
  const sel = ramp(P, at('outgoing', .3), at('outgoing', .75));
  ctx.globalAlpha = a * sel; ctx.fillStyle = GREEN; ctx.fillRect(cw * .26, chh * .42, cw * .2, chh * .07); ctx.globalAlpha = 1;
  text('SSL/TLS', cw * .36, chh * .47, { size: 2.5, align: 'center', fill: DEEP, a: a * sel });
  text('PORT 465', cw * .62, chh * .47, { size: 2.8, align: 'center', fill: '#e8e2d0', a: a * sel });
  text('GENERALLY, LEAVE THE PORT ALONE', cw / 2, chh * .62, { size: 2.5, align: 'center', fill: GREY, a });
  envelope(cw * .5, chh * .78, fs(5), PALE, a);
  chip('OUTGOING, SECURED TOO', fs(3), fs(4.5), { size: 3, a });
}
function sTest(P) {
  const a = ramp(P, at('test', 0), at('test', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  node(cw * .2, chh * .46, fs(1.5), GLOW, a);
  server(cw * .8, chh * .46, fs(2), '#39424d', a);
  const go = ramp(P, at('test', .2), at('test', .5)), back = ramp(P, at('test', .5), at('test', .8));
  envelope(lerp(cw * .26, cw * .74, go), chh * .42, fs(4), GREEN, a);
  envelope(lerp(cw * .74, cw * .26, back), chh * .56, fs(4), GLOW, a * back);
  text('SEND AND RECEIVE', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('FAILS? STARTTLS — THEN COMPLAIN OR SWITCH', cw / 2, chh * .78, { size: 2.5, align: 'center', fill: AMBER, a });
  chip('TEST THE SETUP', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sRightway(P); sSsl(P); sStarttls(P); sHalfway(P); sPgp(P); sDetails(P); sGmail(P);
  sWizard(P); sDetect(P); sManual(P); sOutgoing(P); sTest(P);
  paperTop(.6);
});
