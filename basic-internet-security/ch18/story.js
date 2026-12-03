/* story.js — Basic Internet Security, chapter 18 "Introduction to E-Mail Safety": one scene per step, drawn from P alone. */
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
function eye(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.ellipse(x, y, s, s * .55, 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y, s * .3, col, a);
}
function mailPath(P, key, a, eyeIdx) {
  const pts = [[.16, .55], [.38, .45], [.6, .55], [.82, .45]];
  pts.forEach((p, i) => {
    if (i) link(cw * pts[i - 1][0], chh * pts[i - 1][1], cw * p[0], chh * p[1], GREY, a * .8);
    server(cw * p[0], chh * p[1], fs(1.5), i === eyeIdx ? RED : '#39424d', a);
    if (eyeIdx >= 0 && i <= eyeIdx) eye(cw * p[0], chh * p[1] - fs(3.4), fs(1.4), RED, a * ramp(P, at(key, .25 + i * .15), at(key, .45 + i * .15)));
  });
  const t = ramp(P, at(key, .2), at(key, .85));
  const seg = Math.min(2, Math.floor(t * 3)), f = t * 3 - seg;
  envelope(cw * lerp(pts[seg][0], pts[seg + 1][0], f), chh * lerp(pts[seg][1], pts[seg + 1][1], f) - fs(2.2), fs(4.4), PALE, a);
}

function sPersonal(P) {
  const a = win(P, at('personal', 0), at('personal', .2), at('forged', 0), at('forged', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  envelope(cw * .5, chh * .48, fs(13), PALE, a);
  const lines = ramp(P, at('personal', .3), at('personal', .8));
  for (let i = 0; i < 3; i++) link(cw * .5 - fs(3.6), chh * .48 + fs(.8 + i * 1.1), cw * .5 - fs(3.6) + fs(7.2) * lines, chh * .48 + fs(.8 + i * 1.1), GREY, a);
  figure(cw * .16, chh * .82, fs(2.4), PALE, a); figure(cw * .84, chh * .82, fs(2.4), GLOW, a);
  text('VERY PERSONAL WORDS', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('E-MAIL, BY DEFAULT UNSAFE', fs(3), fs(4.5), { size: 3, a });
}
function sForged(P) {
  const a = win(P, at('forged', 0), at('forged', .25), at('tapped', 0), at('tapped', .25)); if (a <= 0) return;
  bg('#1a1410', DEEP);
  envelope(cw * .5, chh * .5, fs(13), PALE, a);
  const write = ramp(P, at('forged', .3), at('forged', .8));
  text('FROM: ANYONE', cw * .5 - fs(4.6), chh * .5 - fs(2.4), { size: 2.8, align: 'left', fill: RED, a: a * write });
  figure(cw * .16, chh * .82, fs(2.4), RED, a);
  text('WRITE ANY RETURN ADDRESS', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('IT STILL GETS DELIVERED', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('NO SENDER VERIFICATION', fs(3), fs(4.5), { size: 3, a });
}
function sTapped(P) {
  const a = win(P, at('tapped', 0), at('tapped', .25), at('seized', 0), at('seized', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  mailPath(P, 'tapped', a, 3);
  text('EVERY SERVER CAN READ IT', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('SUBJECT · TEXT · ATTACHMENTS', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: RED, a });
  chip('TAPPED, LIKE A TELEPHONE', fs(3), fs(4.5), { size: 3, a });
}
function sSeized(P) {
  const a = win(P, at('seized', 0), at('seized', .25), at('levels', 0), at('levels', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  server(cw * .5, chh * .5, fs(3.4), '#39424d', a);
  const grab = ramp(P, at('seized', .3), at('seized', .85));
  [[.22, .3], [.78, .3], [.5, .78]].forEach((p, i) => {
    const t = ramp(P, at('seized', .3 + i * .15), at('seized', .5 + i * .15)); if (t <= 0) return;
    figure(cw * p[0], chh * p[1] + fs(3), fs(2.2), RED, a * t);
    link(cw * p[0], chh * p[1] + fs(1), cw * .5, chh * .5, RED, a * t * grab, true);
  });
  text('HACKER · ROGUE STAFF · SEIZURE', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('EVEN “TRUSTED” SERVERS', fs(3), fs(4.5), { size: 3, a });
}
function sLevels(P) {
  const a = win(P, at('levels', 0), at('levels', .25), at('hostile', 0), at('hostile', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  link(cw * .22, chh * .5, cw * .78, chh * .5, GREEN, a);
  node(cw * .22, chh * .5, fs(1.4), GLOW, a); server(cw * .78, chh * .5, fs(1.8), '#39424d', a);
  const t1 = ramp(P, at('levels', .25), at('levels', .55)), t2 = ramp(P, at('levels', .5), at('levels', .85));
  lock(cw * .5, chh * .38, fs(2.2), GREEN, a * t1);
  text('1 · SECURE THE CONNECTION', cw / 2, chh * .68, { size: 2.6, align: 'center', fill: GREEN, a: a * t1 });
  envelope(cw * .5, chh * .78, fs(5), GLOW, a * t2);
  lock(cw * .5, chh * .78, fs(1.4), GLOW, a * t2);
  text('2 · ENCRYPT THE MESSAGE', cw / 2, chh * .88, { size: 2.6, align: 'center', fill: GLOW, a: a * t2 });
  chip('TWO LEVELS OF PROTECTION', fs(3), fs(4.5), { size: 3, a });
}
function sHostile(P) {
  const a = win(P, at('hostile', 0), at('hostile', .25), at('phishing', 0), at('phishing', .25)); if (a <= 0) return;
  bg('#1a1210', DEEP);
  server(cw * .5, chh * .52, fs(2.6), '#39424d', a);
  const r = rng(18);
  for (let i = 0; i < 14; i++) {
    const t = ramp(P, at('hostile', .15 + i * .05), at('hostile', .3 + i * .05)); if (t <= 0) continue;
    const x = cw * (.08 + r() * .84), y = chh * (.2 + r() * .55);
    envelope(x, y, fs(2.6), i % 5 === 0 ? PALE : RED, a * t * .85);
  }
  text('OVER 80% IS SPAM OR VIRUSES', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('A HOSTILE INBOX', fs(3), fs(4.5), { size: 3, a });
}
function sPhishing(P) {
  const a = win(P, at('phishing', 0), at('phishing', .25), at('service', 0), at('service', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  envelope(cw * .42, chh * .5, fs(10), AMBER, a);
  const hook = ramp(P, at('phishing', .3), at('phishing', .8));
  ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .72, chh * .18); ctx.lineTo(cw * .72, chh * .52);
  ctx.arc(cw * .68, chh * .52, fs(1.6), 0, Math.PI * .8, true); ctx.stroke(); ctx.globalAlpha = 1;
  text('“SEND YOUR PASSWORD”', cw * .42, chh * .72, { size: 2.7, align: 'center', fill: RED, a: a * hook });
  text('YOUR BANK WILL NEVER ASK', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('PHISHING', fs(3), fs(4.5), { size: 3, a });
}
function sService(P) {
  const a = win(P, at('service', 0), at('service', .25), at('attachments', 0), at('attachments', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  envelope(cw * .5, chh * .42, fs(11), PALE, a);
  const drop = ramp(P, at('service', .35), at('service', .8));
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.fillRect(cw * .5 - fs(2), chh * .42 + fs(2) + drop * chh * .18, fs(4), fs(2.6)); ctx.globalAlpha = 1;
  text('.EXE', cw * .5, chh * .42 + fs(3.8) + drop * chh * .18, { size: 2.4, align: 'center', fill: DEEP, a });
  text('“IMPORTANT UPDATE — RUN THIS”', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('DISCARD IT UNOPENED', cw / 2, chh * .86, { size: 2.7, align: 'center', fill: AMBER, a: a * drop });
  chip('A FAKE “SERVICE”', fs(3), fs(4.5), { size: 3, a });
}
function sAttachments(P) {
  const a = win(P, at('attachments', 0), at('attachments', .25), at('filters', 0), at('filters', .25)); if (a <= 0) return;
  bg('#160f14', DEEP);
  figure(cw * .5, chh * .52, fs(3), PALE, a);
  dot(cw * .5, chh * .52 - fs(4.6), fs(.8), RED, a);
  const pts = [[.18, .3], [.82, .3], [.18, .72], [.82, .72]];
  pts.forEach((p, i) => {
    const t = ramp(P, at('attachments', .3 + i * .13), at('attachments', .5 + i * .13)); if (t <= 0) return;
    link(cw * .5, chh * .5, cw * p[0], chh * p[1], RED, a * t, true);
    envelope(cw * p[0], chh * p[1], fs(4.4), RED, a * t);
  });
  text('THE VIRUS MAILS THE ADDRESS BOOK', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('HIJACKED ACCOUNTS', fs(3), fs(4.5), { size: 3, a });
}
function sFilters(P) {
  const a = win(P, at('filters', 0), at('filters', .25), at('safest', 0), at('safest', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  const cx = cw * .5, cy = chh * .48;
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cx, cy - fs(7)); ctx.lineTo(cx + fs(5.6), cy - fs(3.5)); ctx.lineTo(cx + fs(5.6), cy + fs(2));
  ctx.quadraticCurveTo(cx + fs(5.6), cy + fs(6.4), cx, cy + fs(7)); ctx.quadraticCurveTo(cx - fs(5.6), cy + fs(6.4), cx - fs(5.6), cy + fs(2));
  ctx.lineTo(cx - fs(5.6), cy - fs(3.5)); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
  const gap = ramp(P, at('filters', .4), at('filters', .85));
  dot(cx + fs(7.5), cy - fs(1), fs(1.1), RED, a * gap);
  link(cx + fs(9), cy - fs(1), cx + fs(6.4), cy - fs(1), RED, a * gap, true);
  text('ONLY KNOWN THREATS', cx, cy + fs(.6), { size: 2.5, align: 'center', fill: GREEN, a });
  text('KEEP DEFINITIONS UP TO DATE', cw / 2, chh * .86, { size: 2.6, align: 'center', fill: GREY, a });
  chip('FILTERS HELP — WITH GAPS', fs(3), fs(4.5), { size: 3, a });
}
function sSafest(P) {
  const a = win(P, at('safest', 0), at('safest', .25), at('malware', 0), at('malware', .25)); if (a <= 0) return;
  bg('#0f1c22', DEEP);
  envelope(cw * .5, chh * .5, fs(12), PALE, a);
  const seal = ramp(P, at('safest', .3), at('safest', .8));
  lock(cw * .5, chh * .5, fs(2.4), GREEN, a * seal);
  text('NEVER OPEN IT', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('UNLESS THE SOURCE IS CERTAIN', cw / 2, chh * .82, { size: 2.7, align: 'center', fill: GREEN, a });
  chip('THE SAFEST APPROACH', fs(3), fs(4.5), { size: 3, a });
}
function sMalware(P) {
  const a = ramp(P, at('malware', 0), at('malware', .3)); if (a <= 0) return;
  bg('#1a1210', DEEP);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .32, chh * .34, cw * .36, chh * .28); ctx.globalAlpha = 1;
  const pop = ramp(P, at('malware', .3), at('malware', .8));
  [[.4, .44], [.55, .52], [.46, .56]].forEach((p, i) => {
    const t = ramp(P, at('malware', .35 + i * .14), at('malware', .55 + i * .14)); if (t <= 0) return;
    ctx.globalAlpha = a * t; ctx.fillStyle = AMBER; ctx.fillRect(cw * p[0], chh * p[1], cw * .12, chh * .07); ctx.globalAlpha = 1;
  });
  text('SLOW · POP-UPS · COMPLAINTS', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('UPDATE, THEN SCAN THOROUGHLY', cw / 2, chh * .8, { size: 2.7, align: 'center', fill: GREEN, a: a * pop });
  chip('SIGNS OF MALWARE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sPersonal(P); sForged(P); sTapped(P); sSeized(P); sLevels(P); sHostile(P); sPhishing(P);
  sService(P); sAttachments(P); sFilters(P); sSafest(P); sMalware(P);
  paperTop(.6);
});
