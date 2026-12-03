/* story.js — Basic Internet Security, chapter 21 "Some Additional Security Settings": one scene per step, drawn from P alone. */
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
function shield(x, y, r, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.lineTo(x + r * .8, y - r * .5); ctx.lineTo(x + r * .8, y + r * .3);
  ctx.quadraticCurveTo(x + r * .8, y + r * .9, x, y + r); ctx.quadraticCurveTo(x - r * .8, y + r * .9, x - r * .8, y + r * .3);
  ctx.lineTo(x - r * .8, y - r * .5); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
}
function window_(x, y, w, h, title, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = '#22303c'; ctx.fillRect(x - w / 2, y - h / 2, w, fs(1.8)); ctx.globalAlpha = 1;
  text(title, x - w / 2 + fs(.8), y - h / 2 + fs(1.3), { size: 2.2, align: 'left', fill: col, a });
}
function checkbox(x, y, s, on, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.strokeRect(x, y, s, s); ctx.globalAlpha = 1;
  if (on > 0) {
    ctx.globalAlpha = a * on; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
    ctx.moveTo(x + s * .15, y + s * .55); ctx.lineTo(x + s * .42, y + s * .82); ctx.lineTo(x + s * .88, y + s * .18); ctx.stroke(); ctx.globalAlpha = 1;
  }
}

function sExtra(P) {
  const a = win(P, at('extra', 0), at('extra', .2), at('train', 0), at('train', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  envelope(cw * .5, chh * .5, fs(8), PALE, a);
  shield(cw * .5, chh * .5, fs(7), GREEN, a);
  const labels = [['JUNK', .2, .3], ['SCAMS', .8, .3], ['VIRUSES', .2, .72], ['ID THEFT', .8, .72]];
  labels.forEach((l, i) => {
    const t = ramp(P, at('extra', .25 + i * .13), at('extra', .45 + i * .13)); if (t <= 0) return;
    text(l[0], cw * l[1], chh * l[2], { size: 2.6, align: 'center', fill: GREEN, a: a * t });
    link(cw * l[1], chh * l[2], cw * .5, chh * .5, GREEN, a * t * .5, true);
  });
  chip('EXTRA DEFENCES', fs(3), fs(4.5), { size: 3, a });
}
function sTrain(P) {
  const a = win(P, at('train', 0), at('train', .25), at('antivirus', 0), at('antivirus', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  window_(cw * .5, chh * .5, cw * .6, chh * .44, 'INBOX', GLOW, a);
  const rows = [['OFFER!!!', RED, 1], ['MEETING NOTES', PALE, 0], ['YOU WON', RED, 1], ['REPORT', PALE, 0]];
  rows.forEach((r, i) => {
    const t = ramp(P, at('train', .2 + i * .14), at('train', .4 + i * .14)); if (t <= 0) return;
    const y = chh * (.38 + i * .09);
    text(r[0], cw * .26, y, { size: 2.4, align: 'left', fill: r[1], a: a * t });
    if (r[2]) {
      const mark = ramp(P, at('train', .45 + i * .1), at('train', .65 + i * .1));
      text('JUNK', cw * .7, y, { size: 2.4, align: 'center', fill: RED, a: a * mark });
    }
  });
  text('TEACH IT WHAT SPAM LOOKS LIKE', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREY, a });
  chip('ADAPTIVE JUNK CONTROLS', fs(3), fs(4.5), { size: 3, a });
}
function sAntivirus(P) {
  const a = win(P, at('antivirus', 0), at('antivirus', .25), at('master', 0), at('master', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  const t = ramp(P, at('antivirus', .3), at('antivirus', .8));
  envelope(cw * .42, chh * .5, fs(8), RED, a);
  dot(cw * .42, chh * .5, fs(.9), RED, a);
  ctx.globalAlpha = a * t; ctx.strokeStyle = GREEN; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .62, chh * .36, cw * .24, chh * .28); ctx.globalAlpha = 1;
  text('QUARANTINE', cw * .74, chh * .7, { size: 2.5, align: 'center', fill: GREEN, a: a * t });
  link(cw * .5, chh * .5, cw * .62, chh * .5, GREEN, a * t, true);
  text('ANTIVIRUS + THUNDERBIRD', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('VIRUSES, HELD ASIDE', fs(3), fs(4.5), { size: 3, a });
}
function sMaster(P) {
  const a = win(P, at('master', 0), at('master', .25), at('cookies', 0), at('cookies', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  lock(cw * .5, chh * .42, fs(3.2), GREEN, a);
  const open = ramp(P, at('master', .4), at('master', .85));
  [[.3, .66], [.5, .7], [.7, .66]].forEach((p, i) => {
    const t = ramp(P, at('master', .45 + i * .12), at('master', .65 + i * .12)); if (t <= 0) return;
    lock(cw * p[0], chh * p[1], fs(1.6), GLOW, a * t);
    link(cw * .5, chh * .48, cw * p[0], chh * p[1] - fs(1.6), GLOW, a * t * open, true);
  });
  text('ONE PASSWORD AT STARTUP', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('OPENS EVERY SAVED ACCOUNT', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('THE MASTER PASSWORD', fs(3), fs(4.5), { size: 3, a });
}
function sCookies(P) {
  const a = win(P, at('cookies', 0), at('cookies', .25), at('prefs', 0), at('prefs', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  envelope(cw * .36, chh * .5, fs(8), PALE, a);
  text('RSS FEED', cw * .36, chh * .7, { size: 2.5, align: 'center', fill: GREY, a });
  const bounce = ramp(P, at('cookies', .35), at('cookies', .8));
  const cx = lerp(cw * .62, cw * .74, bounce), cy = chh * .44;
  dot(cx, cy, fs(2), AMBER, a);
  [[-.6, -.4], [.5, .3], [0, .7]].forEach(o => dot(cx + fs(o[0]), cy + fs(o[1]), fs(.3), DEEP, a));
  link(cw * .48, chh * .48, cx, cy, RED, a * bounce);
  link(cx - fs(2), cy - fs(2), cx + fs(2), cy + fs(2), RED, a * bounce);
  link(cx + fs(2), cy - fs(2), cx - fs(2), cy + fs(2), RED, a * bounce);
  text('REJECTED BY DEFAULT', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('NO TARGETED ADS FROM YOUR MAIL', cw / 2, chh * .84, { size: 2.5, align: 'center', fill: AMBER, a });
  chip('COOKIES IN FEEDS', fs(3), fs(4.5), { size: 3, a });
}
function sPrefs(P) {
  const a = win(P, at('prefs', 0), at('prefs', .25), at('junk', 0), at('junk', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  window_(cw * .5, chh * .48, cw * .6, chh * .44, 'SECURITY PREFERENCES', GLOW, a);
  const tabs = ['JUNK', 'E-MAIL SCAMS', 'ANTI-VIRUS', 'PASSWORDS'];
  tabs.forEach((s, i) => {
    const t = ramp(P, at('prefs', .25 + i * .13), at('prefs', .45 + i * .13)); if (t <= 0) return;
    ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * (.24 + i * .13), chh * .36, cw * .12, chh * .06); ctx.globalAlpha = 1;
    text(s, cw * (.3 + i * .13), chh * .405, { size: 2, align: 'center', fill: GLOW, a: a * t });
  });
  text('TOOLS → OPTIONS · EDIT → PREFERENCES', cw / 2, chh * .58, { size: 2.4, align: 'center', fill: GREY, a });
  text('ONE DIALOG, FOUR TABS', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: '#e8e2d0', a });
  chip('WHERE IT ALL LIVES', fs(3), fs(4.5), { size: 3, a });
}
function sJunk(P) {
  const a = win(P, at('junk', 0), at('junk', .25), at('scams', 0), at('scams', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  window_(cw * .5, chh * .48, cw * .62, chh * .46, 'SECURITY — JUNK', GLOW, a);
  const rows = ['WHEN I MARK MESSAGE AS JUNK', 'MOVE THEM TO JUNK FOLDER', 'DELETE THEM', 'MARK JUNK AS READ', 'ENABLE JUNK FILTER LOGGING'];
  rows.forEach((s, i) => {
    const t = ramp(P, at('junk', .2 + i * .12), at('junk', .4 + i * .12)); if (t <= 0) return;
    checkbox(cw * .26, chh * (.34 + i * .085) - fs(1.2), fs(1.5), i === 2 ? 0 : ramp(P, at('junk', .45 + i * .08), at('junk', .6 + i * .08)), GREEN, a * t);
    text(s, cw * .26 + fs(2.4), chh * (.34 + i * .085), { size: 2.2, align: 'left', fill: PALE, a: a * t });
  });
  chip('THE JUNK TAB', fs(3), fs(4.5), { size: 3, a });
}
function sScams(P) {
  const a = win(P, at('scams', 0), at('scams', .25), at('quarantine', 0), at('quarantine', .25)); if (a <= 0) return;
  bg('#1a1410', DEEP);
  envelope(cw * .5, chh * .46, fs(11), AMBER, a);
  const warn = ramp(P, at('scams', .35), at('scams', .8));
  ctx.globalAlpha = a * warn; ctx.fillStyle = AMBER; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .62); ctx.lineTo(cw * .56, chh * .76); ctx.lineTo(cw * .44, chh * .76); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('!', cw * .5, chh * .74, { size: 2.6, align: 'center', fill: DEEP, a: a * warn });
  text('SUSPECTED E-MAIL SCAM', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('WARNED BEFORE YOU TRUST IT', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('THE SCAM WARNING', fs(3), fs(4.5), { size: 3, a });
}
function sQuarantine(P) {
  const a = win(P, at('quarantine', 0), at('quarantine', .25), at('passwords', 0), at('passwords', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  window_(cw * .5, chh * .48, cw * .62, chh * .36, 'SECURITY — ANTI-VIRUS', GLOW, a);
  const on = ramp(P, at('quarantine', .4), at('quarantine', .8));
  checkbox(cw * .26, chh * .44, fs(1.8), on, GREEN, a);
  text('ALLOW ANTIVIRUS CLIENTS TO', cw * .26 + fs(2.8), chh * .47, { size: 2.3, align: 'left', fill: PALE, a });
  text('QUARANTINE INCOMING MESSAGES', cw * .26 + fs(2.8), chh * .55, { size: 2.3, align: 'left', fill: PALE, a });
  shield(cw * .82, chh * .74, fs(2.6), GREEN, a * on);
  text('ONE CHECKBOX', cw / 2, chh * .84, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('TURN IT ON', fs(3), fs(4.5), { size: 3, a });
}
function sPasswords(P) {
  const a = win(P, at('passwords', 0), at('passwords', .25), at('adaptive', 0), at('adaptive', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  window_(cw * .5, chh * .48, cw * .62, chh * .44, 'SECURITY — PASSWORDS', GLOW, a);
  const set = ramp(P, at('passwords', .3), at('passwords', .65));
  checkbox(cw * .26, chh * .36, fs(1.7), set, GREEN, a);
  text('USE A MASTER PASSWORD', cw * .26 + fs(2.6), chh * .395, { size: 2.4, align: 'left', fill: PALE, a });
  const show = ramp(P, at('passwords', .6), at('passwords', .9));
  ['••••••••', '••••••••'].forEach((s, i) => {
    const t = ramp(P, at('passwords', .5 + i * .12), at('passwords', .7 + i * .12)); if (t <= 0) return;
    text(show > .5 ? 'PASSWORD' + (i + 1) : s, cw * .3, chh * (.5 + i * .09), { size: 2.5, align: 'left', fill: show > .5 ? RED : GREY, a: a * t });
  });
  text('SHOW PASSWORDS REVEALS THEM', cw / 2, chh * .8, { size: 2.5, align: 'center', fill: AMBER, a: a * show });
  chip('WHY THE MASTER MATTERS', fs(3), fs(4.5), { size: 3, a });
}
function sAdaptive(P) {
  const a = win(P, at('adaptive', 0), at('adaptive', .25), at('tidy', 0), at('tidy', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  window_(cw * .5, chh * .48, cw * .62, chh * .46, 'ACCOUNT SETTINGS — JUNK SETTINGS', GLOW, a);
  const rows = ['ADAPTIVE CONTROLS FOR THIS ACCOUNT', 'IGNORE ADDRESS BOOK SENDERS', 'TRUST HEADERS: SPAMASSASSIN', 'MOVE NEW JUNK TO FOLDER'];
  rows.forEach((s, i) => {
    const t = ramp(P, at('adaptive', .2 + i * .13), at('adaptive', .4 + i * .13)); if (t <= 0) return;
    checkbox(cw * .26, chh * (.36 + i * .09) - fs(1.2), fs(1.5), ramp(P, at('adaptive', .45 + i * .08), at('adaptive', .6 + i * .08)), GREEN, a * t);
    text(s, cw * .26 + fs(2.4), chh * (.36 + i * .09), { size: 2.1, align: 'left', fill: PALE, a: a * t });
  });
  text('PER ACCOUNT — LOCAL FOLDERS SEPARATELY', cw / 2, chh * .84, { size: 2.4, align: 'center', fill: GREY, a });
  chip('ADAPTIVE, PER ACCOUNT', fs(3), fs(4.5), { size: 3, a });
}
function sTidy(P) {
  const a = ramp(P, at('tidy', 0), at('tidy', .3)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  window_(cw * .5, chh * .46, cw * .6, chh * .4, 'INBOX', GLOW, a);
  const clean = ramp(P, at('tidy', .3), at('tidy', .85));
  for (let i = 0; i < 4; i++) {
    const y = chh * (.38 + i * .09);
    const junk = i % 2 === 0;
    text(junk ? 'SPAM' : 'REAL MAIL', cw * .28, y, { size: 2.5, align: 'left', fill: junk ? RED : PALE, a: a * (junk ? 1 - clean : 1) });
  }
  text('DELETE JUNK AFTER 14 DAYS', cw / 2, chh * .78, { size: 2.7, align: 'center', fill: GREEN, a });
  text('OK — SAVED', cw / 2, chh * .86, { size: 2.5, align: 'center', fill: GREY, a: a * clean });
  chip('A TIDY INBOX', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sExtra(P); sTrain(P); sAntivirus(P); sMaster(P); sCookies(P); sPrefs(P); sJunk(P);
  sScams(P); sQuarantine(P); sPasswords(P); sAdaptive(P); sTidy(P);
  paperTop(.6);
});
