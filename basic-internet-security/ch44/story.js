/* story.js — Basic Internet Security, chapter 44 "Faq": one scene per step, drawn from P alone. */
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
function keyIcon(x, y, s, col, a) {
  ring(x - s * .5, y, s * .42, col, Math.max(2, s * .16), a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .16); ctx.beginPath();
  ctx.moveTo(x - s * .08, y); ctx.lineTo(x + s * .9, y);
  ctx.moveTo(x + s * .55, y); ctx.lineTo(x + s * .55, y + s * .32);
  ctx.moveTo(x + s * .9, y); ctx.lineTo(x + s * .9, y + s * .4); ctx.stroke(); ctx.globalAlpha = 1;
}
function envelope(x, y, w, col, a) {
  const h = w * .62;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2); ctx.lineTo(x, y + h * .1); ctx.lineTo(x + w / 2, y - h / 2); ctx.stroke();
  ctx.globalAlpha = 1;
}
function phone(x, y, w, col, a) {
  const h = w * 1.9;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.2;
  ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = col; ctx.fillRect(x - w * .14, y + h * .38, w * .28, Math.max(2, w * .06));
  ctx.globalAlpha = 1;
}
function shield(x, y, r, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.lineTo(x + r * .8, y - r * .5); ctx.lineTo(x + r * .8, y + r * .3);
  ctx.quadraticCurveTo(x + r * .8, y + r * .9, x, y + r);
  ctx.quadraticCurveTo(x - r * .8, y + r * .9, x - r * .8, y + r * .3);
  ctx.lineTo(x - r * .8, y - r * .5); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
}
function serverBox(x, y, w, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.strokeRect(x - w / 2, y - w * .45, w, w * .9);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x - w * .3, y - w * .22, w * .06, col, a); dot(x - w * .3, y + w * .22, w * .06, col, a);
}
function globe(x, y, r, col, a) {
  ring(x, y, r, col, 2, a);
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath();
  ctx.ellipse(x, y, r * .45, r, 0, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r * .87, y - r * .5); ctx.lineTo(x + r * .87, y - r * .5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - r * .87, y + r * .5); ctx.lineTo(x + r * .87, y + r * .5); ctx.stroke();
  ctx.globalAlpha = 1;
}
function check(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2.5, s * .22); ctx.beginPath();
  ctx.moveTo(x - s * .6, y); ctx.lineTo(x - s * .15, y + s * .45); ctx.lineTo(x + s * .65, y - s * .5); ctx.stroke(); ctx.globalAlpha = 1;
}
function cross(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2.5, s * .2); ctx.beginPath();
  ctx.moveTo(x - s * .5, y - s * .5); ctx.lineTo(x + s * .5, y + s * .5);
  ctx.moveTo(x + s * .5, y - s * .5); ctx.lineTo(x - s * .5, y + s * .5); ctx.stroke(); ctx.globalAlpha = 1;
}
function hbar(x, y, w, col, a) { ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x, y, w, fs(1)); ctx.globalAlpha = 1; }

function sAssess(P) {
  const a = win(P, at('assess', 0), at('assess', .2), at('updated', 0), at('updated', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const tilt = Math.sin(ramp(P, at('assess', .2), at('assess', .9)) * 6.28) * fs(1.2);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .3); ctx.lineTo(cw * .5, chh * .62);
  ctx.moveTo(cw * .26, chh * .38 + tilt); ctx.lineTo(cw * .74, chh * .38 - tilt); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .26, chh * .52 + tilt, fs(2), GLOW, a);
  text('SOCIAL', cw * .26, chh * .66 + tilt, { size: 2.4, align: 'center', fill: GLOW, a });
  node(cw * .74, chh * .46 - tilt, fs(1.2), AMBER, a);
  text('TECHNICAL', cw * .74, chh * .66 - tilt, { size: 2.4, align: 'center', fill: AMBER, a });
  text('POP-UPS · TRAFFIC · FAN ALWAYS ON?', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: RED, a });
  chip('ASSESS YOUR RISKS', fs(3), fs(4.5), { size: 3, a });
}

function sUpdated(P) {
  const a = win(P, at('updated', 0), at('updated', .25), at('traces', 0), at('traces', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .485, chh * .3, cw * .03, chh * .5); ctx.globalAlpha = 1;
  const t1 = ramp(P, at('updated', .2), at('updated', .5)), t2 = ramp(P, at('updated', .4), at('updated', .7));
  ctx.globalAlpha = a * t1; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .2, chh * .34, cw * .3, chh * .09); ctx.globalAlpha = 1;
  text('EFF.ORG', cw * .35, chh * .4, { size: 2.8, align: 'center', fill: GLOW, a: a * t1 });
  ctx.globalAlpha = a * t2; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .5, chh * .48, cw * .3, chh * .09); ctx.globalAlpha = 1;
  text('EDRI.ORG', cw * .65, chh * .54, { size: 2.8, align: 'center', fill: AMBER, a: a * t2 });
  text('AND UPDATE THIS BOOK ONLINE', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('STAY UPDATED', fs(3), fs(4.5), { size: 3, a });
}

function sTraces(P) {
  const a = win(P, at('traces', 0), at('traces', .25), at('companies', 0), at('companies', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .5, chh * .8, fs(2.8), PALE, a);
  const layers = [['PUBLIC: GOOGLE YOUR NAME', GLOW, .28], ['SEMI-PUBLIC: SOCIAL NETWORKS', AMBER, .42], ['NON-PUBLIC: TAPPED LINES', RED, .56]];
  layers.forEach((L, i) => {
    const t = ramp(P, at('traces', .2 + i * .18), at('traces', .4 + i * .18)); if (t <= 0) return;
    ring(cw * .5, chh * .52, fs(5 + i * 3), L[1], 2, a * t * .8);
    text(L[0], cw / 2, chh * (L[2] - .14), { size: 2.5, align: 'center', fill: L[1], a: a * t });
  });
  chip('IT DEPENDS ON YOUR TRACES', fs(3), fs(4.5), { size: 3, a });
}

function sCompanies(P) {
  const a = win(P, at('companies', 0), at('companies', .25), at('facebook', 0), at('facebook', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  serverBox(cw * .22, chh * .44, fs(9), GLOW, a);
  text('COMPANY', cw * .22, chh * .62, { size: 2.6, align: 'center', fill: GLOW, a });
  ctx.globalAlpha = a; ctx.fillStyle = '#39434d';
  ctx.fillRect(cw * .7, chh * .36, cw * .18, chh * .3);
  ctx.beginPath(); ctx.moveTo(cw * .68, chh * .36); ctx.lineTo(cw * .79, chh * .28); ctx.lineTo(cw * .9, chh * .36); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('GOVERNMENT', cw * .79, chh * .76, { size: 2.6, align: 'center', fill: GREY, a });
  const give = ramp(P, at('companies', .3), at('companies', .8));
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(cw * (.28 + .36 * give), chh * .46, fs(3.4), fs(2.6)); ctx.globalAlpha = 1;
  text('YOUR DATA', cw * (.3 + .36 * give), chh * .44, { size: 2.4, align: 'center', fill: AMBER, a });
  text('PROFIT, NOT YOUR PRIVACY', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('BASICALLY ALL OF IT', fs(3), fs(4.5), { size: 3, a });
}

function sFacebook(P) {
  const a = win(P, at('facebook', 0), at('facebook', .25), at('sim', 0), at('sim', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .36, chh * .26, cw * .28, chh * .36); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .52, fs(2.6), GLOW, a);
  text('YOUR PROFILE', cw * .5, chh * .68, { size: 2.6, align: 'center', fill: GLOW, a });
  const keep = ramp(P, at('facebook', .35), at('facebook', .8));
  text('KEPT FOREVER?', cw * .5, chh * .78, { size: 3, align: 'center', fill: RED, a: a * keep });
  text("DO: KEEP AWAY · DON'T: CREATE AN ACCOUNT", cw / 2, chh * .88, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('NO SAFE WAY. PERIOD.', fs(3), fs(4.5), { size: 3, a });
}

function sSim(P) {
  const a = win(P, at('sim', 0), at('sim', .25), at('webmail', 0), at('webmail', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  phone(cw * .34, chh * .5, fs(8), GLOW, a);
  text('ID COPY REQUIRED', cw * .34, chh * .82, { size: 2.4, align: 'center', fill: GREY, a });
  const tower = ramp(P, at('sim', .3), at('sim', .6));
  ctx.globalAlpha = a * tower; ctx.strokeStyle = RED; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .74, chh * .72); ctx.lineTo(cw * .79, chh * .3); ctx.lineTo(cw * .84, chh * .72); ctx.stroke(); ctx.globalAlpha = 1;
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('sim', .45 + i * .15), at('sim', .6 + i * .15)); if (t <= 0) continue;
    ring(cw * .79, chh * .3, fs(2 + i * 2), RED, 2, a * t * .7);
  }
  text('TRACKED, EVEN WHEN SILENT', cw * .79, chh * .82, { size: 2.4, align: 'center', fill: RED, a });
  chip('THE NETWORK KNOWS WHERE', fs(3), fs(4.5), { size: 3, a });
}

function sWebmail(P) {
  const a = win(P, at('webmail', 0), at('webmail', .25), at('pgp', 0), at('pgp', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const parts = ['SAFE PROVIDER', 'SAFE TECHNOLOGY', 'SAFE CONNECTION', 'NO SHOULDER'];
  parts.forEach((s, i) => {
    const t = ramp(P, at('webmail', .15 + i * .15), at('webmail', .3 + i * .15)); if (t <= 0) return;
    const x = cw * (.14 + i * .24), y = chh * .46;
    ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(x, y, cw * .2, chh * .1); ctx.globalAlpha = 1;
    text(s, x + cw * .1, y + chh * .06, { size: 2, align: 'center', fill: '#cfe8f2', a: a * t });
    if (i < 3) text('+', x + cw * .22, y + chh * .06, { size: 3.4, align: 'center', fill: AMBER, a: a * t });
  });
  envelope(cw * .5, chh * .7, fs(8), GREEN, a);
  text('THUNDERBIRD BEATS WEBMAIL', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('SAFE WEBMAIL = A SUM', fs(3), fs(4.5), { size: 3, a });
}

function sPgp(P) {
  const a = win(P, at('pgp', 0), at('pgp', .25), at('location', 0), at('location', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  envelope(cw * .3, chh * .46, fs(9), GREY, a);
  lock(cw * .3, chh * .32, fs(2), GREY, a);
  text('SECURE CONNECTION', cw * .3, chh * .64, { size: 2.4, align: 'center', fill: GREY, a });
  envelope(cw * .7, chh * .46, fs(9), GREEN, a);
  lock(cw * .7, chh * .46, fs(2.2), GREEN, a);
  text('ENCRYPTED MAIL: PGP', cw * .7, chh * .64, { size: 2.4, align: 'center', fill: GREEN, a });
  text('PRETTY GOOD PRIVACY', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('A DIFFERENCE THAT MATTERS', cw / 2, chh * .8, { size: 2.6, align: 'center', fill: GREY, a });
  chip('LOCK THE MAIL ITSELF', fs(3), fs(4.5), { size: 3, a });
}

function sLocation(P) {
  const a = win(P, at('location', 0), at('location', .25), at('passwords', 0), at('passwords', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .16, chh * .62, fs(2.4), PALE, a);
  envelope(cw * .84, chh * .4, fs(6), GLOW, a);
  const go = ramp(P, at('location', .25), at('location', .85));
  link(cw * .2, chh * .5, cw * .8, chh * .42, GREEN, a * go, true);
  node(cw * .4, chh * .3, fs(1.2), GREEN, a);
  node(cw * .55, chh * .62, fs(1.2), GREEN, a);
  node(cw * .68, chh * .34, fs(1.2), GREEN, a);
  link(cw * .2, chh * .5, cw * .4, chh * .3, GREEN, a * go * .7);
  link(cw * .4, chh * .3, cw * .55, chh * .62, GREEN, a * go * .7);
  link(cw * .55, chh * .62, cw * .68, chh * .34, GREEN, a * go * .7);
  link(cw * .68, chh * .34, cw * .8, chh * .42, GREEN, a * go * .7);
  text('TOR: SAFEST, SLOWER', cw * .44, chh * .16, { size: 2.8, align: 'center', fill: GREEN, a });
  text('VPN: FASTER', cw * .5, chh * .84, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('HIDE YOUR LOCATION', fs(3), fs(4.5), { size: 3, a });
}

function sPasswords(P) {
  const a = win(P, at('passwords', 0), at('passwords', .25), at('strange', 0), at('strange', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .14, chh * .3, cw * .34, chh * .12); ctx.globalAlpha = 1;
  text('"SEND ME YOUR PASSWORD"', cw * .31, chh * .375, { size: 2.2, align: 'center', fill: '#cfe8f2', a });
  figure(cw * .2, chh * .58, fs(2.4), RED, a);
  text('A CROOK, NOT A FRIEND', cw * .2, chh * .74, { size: 2.4, align: 'center', fill: RED, a });
  figure(cw * .74, chh * .58, fs(2.4), PALE, a);
  keyIcon(cw * .74, chh * .38, fs(2.6), AMBER, a);
  const no = ramp(P, at('passwords', .5), at('passwords', .85));
  cross(cw * .56, chh * .44, fs(2), RED, a * no);
  text('NEVER GIVE YOUR PASSWORDS TO ANYBODY', cw / 2, chh * .88, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('SOCIAL ENGINEERING', fs(3), fs(4.5), { size: 3, a });
}

function sStrange(P) {
  const a = win(P, at('strange', 0), at('strange', .25), at('travel', 0), at('travel', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  envelope(cw * .36, chh * .44, fs(10), AMBER, a);
  text('FROM: A FRIEND?', cw * .36, chh * .62, { size: 2.6, align: 'center', fill: AMBER, a });
  const fake = ramp(P, at('strange', .3), at('strange', .65));
  text('FORGED!', cw * .36, chh * .3, { size: 3.2, align: 'center', fill: RED, a: a * fake });
  figure(cw * .72, chh * .66, fs(2.6), PALE, a);
  phone(cw * .72, chh * .4, fs(4), GREEN, a);
  text('CALL AND WARN HER', cw * .72, chh * .82, { size: 2.4, align: 'center', fill: GREEN, a });
  chip('ADDRESSES ARE EASILY FORGED', fs(3), fs(4.5), { size: 3, a });
}

function sTravel(P) {
  const a = win(P, at('travel', 0), at('travel', .25), at('tradeoff', 0), at('tradeoff', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const items = [['BAR WI-FI', AMBER, 'WITH CARE'], ['INTERNET CAFÉ', RED, 'UNTRUSTED'], ['USB FIREFOX', GREEN, 'YOUR OWN'], ['SKYPE', GLOW, 'CLOSED PROTOCOL']];
  items.forEach((it, i) => {
    const t = ramp(P, at('travel', .15 + i * .15), at('travel', .3 + i * .15)); if (t <= 0) return;
    const x = cw * (.14 + i * .24), y = chh * .44;
    ctx.globalAlpha = a * t; ctx.strokeStyle = it[1]; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .2, chh * .18); ctx.globalAlpha = 1;
    text(it[0], x + cw * .1, y + chh * .08, { size: 2.2, align: 'center', fill: it[1], a: a * t });
    text(it[2], x + cw * .1, y + chh * .13, { size: 1.9, align: 'center', fill: GREY, a: a * t });
  });
  text('PLAN ALTERNATIVES BEFORE YOU GO', cw / 2, chh * .78, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('INTERNET WHILE TRAVELLING', fs(3), fs(4.5), { size: 3, a });
}

function sTradeoff(P) {
  const a = ramp(P, at('tradeoff', 0), at('tradeoff', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const tilt = Math.sin(ramp(P, at('tradeoff', .2), at('tradeoff', .9)) * 6.28) * fs(1);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .28); ctx.lineTo(cw * .5, chh * .6);
  ctx.moveTo(cw * .26, chh * .36 + tilt); ctx.lineTo(cw * .74, chh * .36 - tilt); ctx.stroke(); ctx.globalAlpha = 1;
  text('DANGER', cw * .26, chh * .52 + tilt, { size: 2.8, align: 'center', fill: RED, a });
  envelope(cw * .74, chh * .48 - tilt, fs(6), GREEN, a);
  text('YOUR MESSAGE', cw * .74, chh * .62 - tilt, { size: 2.6, align: 'center', fill: GREEN, a });
  text('MAKE YOUR OWN RISK ASSESSMENT', cw / 2, chh * .82, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ALWAYS A TRADE-OFF', fs(3), fs(4.5), { size: 3, a });
}
scrollStory(P => { sAssess(P), sUpdated(P), sTraces(P), sCompanies(P), sFacebook(P), sSim(P), sWebmail(P), sPgp(P), sLocation(P), sPasswords(P), sStrange(P), sTravel(P), sTradeoff(P); paperTop(.6); });
