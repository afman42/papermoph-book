/* story.js — Basic Internet Security, chapter 15 "Extending Firefox": one scene per step, drawn from P alone. */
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
function winBox(x, y, w, h, title, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#232d36'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = '#39434d'; ctx.fillRect(x - w / 2, y - h / 2, w, fs(2.2)); ctx.globalAlpha = 1;
  dot(x - w / 2 + fs(1.6), y - h / 2 + fs(1.1), fs(.55), RED, a);
  dot(x - w / 2 + fs(3.4), y - h / 2 + fs(1.1), fs(.55), AMBER, a);
  dot(x - w / 2 + fs(5.2), y - h / 2 + fs(1.1), fs(.55), GREEN, a);
  if (title) text(title, x + fs(2), y - h / 2 + fs(1.55), { size: 2.4, align: 'center', fill: PALE, a });
}
function fox(x, y, s, a) {
  dot(x, y, s, '#e07b39', a);
  ring(x, y, s * 1.25, '#e07b39', 2, a * .7);
  text('F', x, y + s * .42, { size: 4, align: 'center', fill: PALE, a });
}
function lock(x, y, s, col, a, broken) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = Math.max(2, s * .18);
  ctx.beginPath(); ctx.arc(x, y - s * .35, s * .5, Math.PI, broken ? Math.PI * 1.6 : 0); ctx.stroke();
  ctx.fillStyle = col; ctx.fillRect(x - s * .7, y - s * .35, s * 1.4, s * 1.1);
  ctx.fillStyle = DEEP; ctx.beginPath(); ctx.arc(x, y + s * .15, s * .16, 0, 7); ctx.fill();
  ctx.fillRect(x - s * .06, y + s * .15, s * .12, s * .3); ctx.globalAlpha = 1;
}
function shield(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(x, y - s); ctx.lineTo(x + s * .8, y - s * .5); ctx.lineTo(x + s * .8, y + s * .3);
  ctx.quadraticCurveTo(x + s * .8, y + s * .9, x, y + s); ctx.quadraticCurveTo(x - s * .8, y + s * .9, x - s * .8, y + s * .3);
  ctx.lineTo(x - s * .8, y - s * .5); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
}
function puzzle(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s, y - s, s * 2, s * 2);
  ctx.beginPath(); ctx.arc(x, y - s, s * .45, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(x + s, y, s * .45, -Math.PI / 2, Math.PI / 2); ctx.fill(); ctx.globalAlpha = 1;
}
function button(x, y, w, label, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - w / 2, y - fs(1.4), w, fs(2.8)); ctx.globalAlpha = 1;
  text(label, x, y + fs(.6), { size: 2.6, align: 'center', fill: DEEP, a });
}
function check(x, y, on, label, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2;
  ctx.strokeRect(x - fs(1.1), y - fs(1.1), fs(2.2), fs(2.2));
  if (on) { ctx.strokeStyle = GREEN; ctx.beginPath(); ctx.moveTo(x - fs(.8), y); ctx.lineTo(x - fs(.2), y + fs(.7)); ctx.lineTo(x + fs(.9), y - fs(.8)); ctx.stroke(); }
  ctx.globalAlpha = 1;
  text(label, x + fs(2), y + fs(.6), { size: 2.5, align: 'left', fill: PALE, a });
}
function cable(x1, y1, x2, y2, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + fs(3), x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}

function sAddons(P) {
  const a = win(P, at('addons', 0), at('addons', .2), at('kinds', 0), at('kinds', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .52, cw * .6, chh * .48, 'FIREFOX', a);
  fox(cw * .5, chh * .48, fs(3), a);
  const cols = [GLOW, AMBER, GREEN, '#c9a7eb'];
  [[.3, .38], [.7, .38], [.3, .64], [.7, .64]].forEach((p, i) => {
    const t = ramp(P, at('addons', .2 + i * .14), at('addons', .4 + i * .14)); if (t <= 0) return;
    puzzle(cw * p[0], chh * p[1], fs(1.6), cols[i], a * t);
  });
  text('SMALL ADDITIONS, MORE POWER', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('EXTEND THE BROWSER', fs(3), fs(4.5), { size: 3, a });
}
function sKinds(P) {
  const a = win(P, at('kinds', 0), at('kinds', .25), at('caution', 0), at('caution', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  const items = [['EXTENSIONS', 'ADD FUNCTION', GLOW], ['THEMES', 'CHANGE LOOKS', AMBER], ['PLUGINS', 'FLASH · JAVA', GREY]];
  items.forEach((it, i) => {
    const t = ramp(P, at('kinds', .15 + i * .16), at('kinds', .35 + i * .16)); if (t <= 0) return;
    const x = cw * (.24 + i * .26), y = chh * .48;
    puzzle(x, y, fs(2.2), it[2], a * t);
    text(it[0], x, y + fs(6), { size: 2.6, align: 'center', fill: it[2], a: a * t });
    text(it[1], x, y + fs(8.6), { size: 2.4, align: 'center', fill: GREY, a: a * t });
  });
  text('THREE KINDS OF ADD-ON', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('THIS BOOK NEEDS EXTENSIONS', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: GLOW, a });
  chip('FUNCTION · LOOKS · PLAYBACK', fs(3), fs(4.5), { size: 3, a });
}
function sCaution(P) {
  const a = win(P, at('caution', 0), at('caution', .25), at('plain', 0), at('plain', .25)); if (a <= 0) return;
  bg('#180e10', DEEP);
  puzzle(cw * .34, chh * .44, fs(3), RED, a);
  const t = ramp(P, at('caution', .2), at('caution', .8));
  for (let i = 0; i < 4; i++) {
    const u = ramp(P, at('caution', .25 + i * .12), at('caution', .45 + i * .12)); if (u <= 0) continue;
    dot(cw * (.42 + .3 * u * t), chh * (.44 - .08 * i * u), fs(.7), RED, a * u);
  }
  figure(cw * .8, chh * .62, fs(2.6), RED, a * t);
  text('SITES VISITED, SENT AWAY', cw * .62, chh * .3, { size: 2.6, align: 'center', fill: RED, a: a * t });
  text('TRUSTED SOURCES ONLY', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('ADDONS.MOZILLA.ORG', cw / 2, chh * .84, { size: 2.7, align: 'center', fill: GREEN, a });
  chip('AN ADD-ON CAN SPY', fs(3), fs(4.5), { size: 3, a });
}
function sPlain(P) {
  const a = win(P, at('plain', 0), at('plain', .25), at('https', 0), at('https', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .16, chh * .62, fs(2.6), PALE, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .78, chh * .32, cw * .12, chh * .24); ctx.globalAlpha = 1;
  text('SITE', cw * .84, chh * .62, { size: 2.5, align: 'center', fill: GREY, a });
  cable(cw * .2, chh * .46, cw * .78, chh * .44, GREY, a);
  const t = ramp(P, at('plain', .2), at('plain', .85));
  text('HELLO — MY PASSWORD IS…', cw * (.24 + .4 * t), chh * .38, { size: 2.4, align: 'center', fill: RED, a });
  figure(cw * .5, chh * .78, fs(2.4), RED, a * t);
  text('READABLE ON THE WIRE', cw / 2, chh * .9, { size: 2.6, align: 'center', fill: RED, a: a * t });
  text('HTTP = PLAIN TEXT', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('ANYONE ON THE PATH CAN READ', fs(3), fs(4.5), { size: 3, a });
}
function sHttps(P) {
  const a = win(P, at('https', 0), at('https', .25), at('list', 0), at('list', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .44, cw * .62, chh * .4, 'ADDRESS BAR', a);
  const t = ramp(P, at('https', .25), at('https', .7));
  text(t > .5 ? 'HTTPS://ENCRYPTED.GOOGLE.COM' : 'HTTP://WWW.GOOGLE.COM', cw * .5, chh * .44, { size: 2.7, align: 'center', fill: t > .5 ? GREEN : RED, a });
  lock(cw * .5, chh * .66, fs(2.6), t > .5 ? GREEN : GREY, a, false);
  text('REWRITTEN AUTOMATICALLY', cw / 2, chh * .8, { size: 2.7, align: 'center', fill: GREEN, a: a * t });
  text('HTTPS EVERYWHERE', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('ALSO STOPS SSL-STRIPPING', fs(3), fs(4.5), { size: 3, a });
}
function sList(P) {
  const a = win(P, at('list', 0), at('list', .25), at('install', 0), at('install', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .42, chh * .5, cw * .44, chh * .48, 'RULE LIST', a);
  ['SITE A — HTTPS ✓', 'SITE B — HTTPS ✓', 'SITE C — NO HTTPS', 'SITE D — NOT LISTED'].forEach((s, i) => {
    const t = ramp(P, at('list', .15 + i * .13), at('list', .35 + i * .13)); if (t <= 0) return;
    text(s, cw * .26, chh * (.38 + i * .09), { size: 2.5, align: 'left', fill: i < 2 ? GREEN : GREY, a: a * t });
  });
  lock(cw * .78, chh * .42, fs(3.2), AMBER, a, true);
  text('BROKEN LOCK =', cw * .78, chh * .58, { size: 2.5, align: 'center', fill: AMBER, a });
  text('STILL EXPOSED', cw * .78, chh * .64, { size: 2.5, align: 'center', fill: AMBER, a });
  text('ONLY LISTED SITES, ONLY WITH HTTPS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('NOT QUITE EVERYWHERE', fs(3), fs(4.5), { size: 3, a });
}
function sInstall(P) {
  const a = win(P, at('install', 0), at('install', .25), at('config', 0), at('config', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .48, cw * .58, chh * .46, 'EFF.ORG/HTTPS-EVERYWHERE', a);
  puzzle(cw * .36, chh * .44, fs(2.2), GREEN, a);
  text('NEWEST RELEASE', cw * .58, chh * .4, { size: 2.6, align: 'center', fill: PALE, a });
  text('(BOOK: VERSION 0.9.4)', cw * .58, chh * .47, { size: 2.3, align: 'center', fill: GREY, a });
  const t = ramp(P, at('install', .3), at('install', .6));
  button(cw * .42, chh * .6, cw * .18, 'ALLOW', GREEN, a);
  button(cw * .62, chh * .6, cw * .2, 'RESTART NOW', GLOW, a * t);
  text('FROM THE OFFICIAL SITE ONLY', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ALLOW, THEN RESTART', fs(3), fs(4.5), { size: 3, a });
}
function sConfig(P) {
  const a = win(P, at('config', 0), at('config', .25), at('blocked', 0), at('blocked', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .5, cw * .58, chh * .48, 'ADD-ONS MANAGER — OPTIONS', a);
  const off = ramp(P, at('config', .45), at('config', .7));
  check(cw * .28, chh * .38, true, 'SITE A RULE', a);
  check(cw * .28, chh * .47, true, 'SITE B RULE', a);
  check(cw * .28, chh * .56, off < .5, 'PROBLEM RULE', a);
  text(off >= .5 ? 'UNCHECKED — LEFT ALONE' : 'ALL RULES ACTIVE', cw * .5, chh * .66, { size: 2.5, align: 'center', fill: off >= .5 ? AMBER : GREEN, a });
  text('UNCHECK A BROKEN RULE', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ADD YOUR OWN RULES, TOO', fs(3), fs(4.5), { size: 3, a });
}
function sBlocked(P) {
  const a = win(P, at('blocked', 0), at('blocked', .25), at('adblock', 0), at('adblock', .25)); if (a <= 0) return;
  bg('#181206', DEEP);
  figure(cw * .16, chh * .62, fs(2.6), PALE, a);
  ctx.globalAlpha = a; ctx.fillStyle = '#39434d'; ctx.fillRect(cw * .46, chh * .26, fs(1.6), chh * .5); ctx.globalAlpha = 1;
  text('NETWORK', cw * .46 + fs(.8), chh * .82, { size: 2.4, align: 'center', fill: GREY, a });
  lock(cw * .72, chh * .36, fs(2.2), GREEN, a, false);
  text('HTTPS BLOCKED', cw * .72, chh * .5, { size: 2.6, align: 'center', fill: RED, a });
  text('HTTP ALLOWED', cw * .72, chh * .57, { size: 2.6, align: 'center', fill: GREY, a });
  const t = ramp(P, at('blocked', .3), at('blocked', .85));
  cable(cw * .2, chh * .5, cw * .68, chh * .68, GLOW, a * t);
  text('GO AROUND: TOR / VPN', cw * .44, chh * .78, { size: 2.6, align: 'center', fill: GLOW, a: a * t });
  text('WHEN THE NETWORK BLOCKS HTTPS', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('SPIES PREFER PLAIN TEXT', fs(3), fs(4.5), { size: 3, a });
}
function sAdblock(P) {
  const a = win(P, at('adblock', 0), at('adblock', .25), at('filters', 0), at('filters', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .5, cw * .62, chh * .5, 'WEB PAGE', a);
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .3, chh * .36, cw * .4, fs(2)); ctx.fillRect(cw * .3, chh * .44, cw * .4, fs(2)); ctx.globalAlpha = 1;
  const t = ramp(P, at('adblock', .25), at('adblock', .7));
  ['AD', 'TRACKER'].forEach((s, i) => {
    const x = cw * (.38 + i * .24), y = chh * .6;
    ctx.globalAlpha = a; ctx.fillStyle = '#4a2c28'; ctx.fillRect(x - fs(3.4), y - fs(2), fs(6.8), fs(4)); ctx.globalAlpha = 1;
    text(s, x, y + fs(.7), { size: 2.6, align: 'center', fill: RED, a });
    ctx.globalAlpha = a * t; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
    ctx.moveTo(x - fs(3.4), y - fs(2)); ctx.lineTo(x + fs(3.4), y + fs(2));
    ctx.moveTo(x + fs(3.4), y - fs(2)); ctx.lineTo(x - fs(3.4), y + fs(2)); ctx.stroke(); ctx.globalAlpha = 1;
  });
  shield(cw * .5, chh * .3, fs(2.4), GREEN, a);
  text('ADBLOCK PLUS: CONTENT POLICY', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ADS AND TRACKERS, STOPPED', fs(3), fs(4.5), { size: 3, a });
}
function sFilters(P) {
  const a = win(P, at('filters', 0), at('filters', .25), at('noscript', 0), at('noscript', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .48, cw * .58, chh * .46, 'FILTER SUBSCRIPTION', a);
  const items = [['EASYLIST', GREEN, true], ['EASYPRIVACY', GLOW, true], ['FANBOY\'S LIST', GREY, false]];
  items.forEach((it, i) => {
    const t = ramp(P, at('filters', .15 + i * .14), at('filters', .35 + i * .14)); if (t <= 0) return;
    check(cw * .3, chh * (.38 + i * .09), it[2], it[0], a * t);
  });
  text('DON\'T PILE ON OVERLAPPING LISTS', cw * .5, chh * .68, { size: 2.5, align: 'center', fill: AMBER, a });
  text('PERSONAL FILTER: BLOCK FACEBOOK ELSEWHERE', cw / 2, chh * .82, { size: 2.5, align: 'center', fill: GREY, a });
  text('IT NEEDS A LIST TO WORK', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('VOLUNTEER-MAINTAINED BLACKLISTS', fs(3), fs(4.5), { size: 3, a });
}
function sNoscript(P) {
  const a = win(P, at('noscript', 0), at('noscript', .25), at('whitelist', 0), at('whitelist', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .5, cw * .6, chh * .48, 'WEB PAGE', a);
  const t = ramp(P, at('noscript', .2), at('noscript', .7));
  ['JS', 'JAVA', 'XSS', 'CLICKJACK'].forEach((s, i) => {
    const x = cw * (.3 + (i % 2) * .3), y = chh * (.4 + Math.floor(i / 2) * .16);
    ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(x - fs(4.4), y - fs(2.2), fs(8.8), fs(4.4)); ctx.globalAlpha = 1;
    text(s, x, y + fs(.7), { size: 2.5, align: 'center', fill: PALE, a });
    ctx.globalAlpha = a * t; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
    ctx.moveTo(x - fs(4.4), y - fs(2.2)); ctx.lineTo(x + fs(4.4), y + fs(2.2));
    ctx.moveTo(x + fs(4.4), y - fs(2.2)); ctx.lineTo(x - fs(4.4), y + fs(2.2)); ctx.stroke(); ctx.globalAlpha = 1;
  });
  shield(cw * .5, chh * .82, fs(2.6), GREEN, a);
  text('NOSCRIPT: NOTHING RUNS BY DEFAULT', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('BLOCKED UNTIL YOU SAY SO', fs(3), fs(4.5), { size: 3, a });
}
function sWhitelist(P) {
  const a = win(P, at('whitelist', 0), at('whitelist', .25), at('others', 0), at('others', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  winBox(cw * .5, chh * .48, cw * .58, chh * .46, 'NOSCRIPT MENU', a);
  const items = ['ALLOW [DOMAIN]', 'ALLOW ALL THIS PAGE', 'TEMPORARILY ALLOW', 'MARK AS UNTRUSTED'];
  items.forEach((s, i) => {
    const t = ramp(P, at('whitelist', .15 + i * .13), at('whitelist', .35 + i * .13)); if (t <= 0) return;
    text((i === 3 ? '✗ ' : '✓ ') + s, cw * .3, chh * (.38 + i * .085), { size: 2.5, align: 'left', fill: i === 3 ? RED : GREEN, a: a * t });
  });
  text('TRUST, SITE BY SITE', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('CONVENIENCE ↔ SECURITY: YOUR BALANCE', cw / 2, chh * .82, { size: 2.5, align: 'center', fill: GREY, a });
  chip('THE WHITELIST', fs(3), fs(4.5), { size: 3, a });
}
function sOthers(P) {
  const a = ramp(P, at('others', 0), at('others', .3)); if (a <= 0) return;
  bg(SKY, DEEP);
  const items = [['FLAGFOX', 'WHERE IS THE SERVER?', GLOW], ['BETTERPRIVACY', 'TRACKING COOKIES', AMBER], ['GOOGLESHARING', 'SEARCH HISTORY', GREEN]];
  items.forEach((it, i) => {
    const t = ramp(P, at('others', .15 + i * .16), at('others', .35 + i * .16)); if (t <= 0) return;
    const x = cw * (.24 + i * .26), y = chh * .48;
    puzzle(x, y, fs(2.2), it[2], a * t);
    text(it[0], x, y + fs(6), { size: 2.6, align: 'center', fill: it[2], a: a * t });
    text(it[1], x, y + fs(8.6), { size: 2.3, align: 'center', fill: GREY, a: a * t });
  });
  text('THREE MORE HELPERS', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('HARDER TO WATCH, STEP BY STEP', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREEN, a });
  chip('CHOOSE CAREFULLY', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => { sAddons(P); sKinds(P); sCaution(P); sPlain(P); sHttps(P); sList(P); sInstall(P); sConfig(P); sBlocked(P); sAdblock(P); sFilters(P); sNoscript(P); sWhitelist(P); sOthers(P); paperTop(.6); });
