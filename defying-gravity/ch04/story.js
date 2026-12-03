/* story.js — Defying Gravity, Chapter 2 "No Moving Parts": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2', BLUE = '#3a6ea5';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function fanBox(x, y, w, h, a, flow) {
  ctx.globalAlpha = a; ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 4; ctx.strokeRect(x - w / 2, y - h / 2, w, h);
  ctx.strokeStyle = GREY; ctx.lineWidth = 2;
  for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2, y - h / 2 + i * h / 6); ctx.lineTo(x + w / 2, y - h / 2 + i * h / 6); ctx.stroke(); }
  ctx.globalAlpha = 1;
  if (flow > 0) {
    ctx.globalAlpha = a * flow; ctx.strokeStyle = GLOW; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x + w / 2 + 4, y - h / 4 + i * h / 4); ctx.lineTo(x + w / 2 + fs(3), y - h / 4 + i * h / 4); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }
}
function waves(x, y, n, a, col) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5;
  for (let i = 1; i <= n; i++) { ctx.beginPath(); ctx.arc(x, y, fs(i * 1.4), -0.9, 0.9); ctx.stroke(); }
  ctx.globalAlpha = 1;
}

function sFan(P) {
  const a = win(P, at('fan', 0), at('fan', .2), at('squeezed', 0), at('squeezed', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  fanBox(cw * .42, chh * .5, fs(11), fs(11), a, ramp(P, at('fan', .3), at('fan', .8)));
  figure(cw * .78, chh * .8, fs(2.8), PALE, a);
  text('NO BLADES · NO MOTOR', cw / 2, chh * .18, { size: 3, align: 'center', fill: PALE, a });
  text('AIR POURING THROUGH', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('NO MOVING PARTS', fs(3), fs(4.5), { size: 3, a });
}
function sSqueezed(P) {
  const a = win(P, at('squeezed', 0), at('squeezed', .25), at('speaker', 0), at('speaker', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  fanBox(cw * .5, chh * .5, fs(10), fs(10), a, 0);
  const sq = ramp(P, at('squeezed', .25), at('squeezed', .85));
  dot(cw * (.5 + .25 * sq), chh * .5, fs(1.2), AMBER, a);
  text('SQUEEZED LIKE A', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('WATERMELON SEED', cw / 2, chh * .29, { size: 3, align: 'center', fill: AMBER, a });
  chip('AN ELECTRIC FIELD', fs(3), fs(4.5), { size: 3, a });
}
function sSpeaker(P) {
  const a = win(P, at('speaker', 0), at('speaker', .25), at('pairs', 0), at('pairs', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  fanBox(cw * .38, chh * .5, fs(9), fs(9), a, 0);
  waves(cw * .58, chh * .5, 3, a, GLOW);
  text('A LOUDSPEAKER', cw / 2, chh * .2, { size: 3.2, align: 'center', fill: PALE, a });
  text('NO CONE · NO COIL', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: GREY, a });
  chip('FLIP A SWITCH', fs(3), fs(4.5), { size: 3, a });
}
function sPairs(P) {
  const a = win(P, at('pairs', 0), at('pairs', .25), at('secret', 0), at('secret', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  fanBox(cw * .28, chh * .5, fs(7), fs(7), a, 0);
  fanBox(cw * .72, chh * .5, fs(7), fs(7), a, 0);
  const sig = ramp(P, at('pairs', .3), at('pairs', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .36, chh * .5); ctx.lineTo(cw * (.36 + .28 * sig), chh * .5); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('TRANSMITTER', cw * .28, chh * .74, { size: 2.6, align: 'center', fill: GLOW, a });
  text('RECEIVER', cw * .72, chh * .74, { size: 2.6, align: 'center', fill: AMBER, a });
  text('NO FREQUENCY LIMIT', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  chip('MATCHING PAIRS', fs(3), fs(4.5), { size: 3, a });
}
function sSecret(P) {
  const a = win(P, at('secret', 0), at('secret', .25), at('questions', 0), at('questions', .25)); if (a <= 0) return;
  bg(DEEP, DEEP);
  figure(cw * .4, chh * .78, fs(3.2), PALE, a);
  figure(cw * .62, chh * .78, fs(3.2), GLOW, a);
  text('NOBODY ELSE COULD HEAR IT?', cw / 2, chh * .24, { size: 2.9, align: 'center', fill: PALE, a });
  text('"NOPE."', cw / 2, chh * .88, { size: 3.4, align: 'center', fill: AMBER, a });
  chip('HE JUST SMILED', fs(3), fs(4.5), { size: 3, a });
}
function sQuestions(P) {
  const a = win(P, at('questions', 0), at('questions', .25), at('turning', 0), at('turning', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .35, chh * .78, fs(3), PALE, a);
  figure(cw * .55, chh * .78, fs(3), GLOW, a);
  figure(cw * .75, chh * .78, fs(2.6), AMBER, a);
  text('INSIGHTFUL QUESTIONS', cw / 2, chh * .24, { size: 3, align: 'center', fill: PALE, a });
  text('DADDY WAS DELIGHTED', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('LINDA AT THE DOOR', fs(3), fs(4.5), { size: 3, a });
}
function sTurning(P) {
  const a = win(P, at('turning', 0), at('turning', .25), at('recruiters', 0), at('recruiters', .25)); if (a <= 0) return;
  bg('#0d1426', DEEP);
  const walk = ramp(P, at('turning', .2), at('turning', .85));
  figure(cw * (.25 + .5 * walk), chh * .78, fs(3), PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(0, chh * .88); ctx.lineTo(cw, chh * .88); ctx.stroke(); ctx.globalAlpha = 1;
  text('A TURNING POINT', cw / 2, chh * .24, { size: 3.2, align: 'center', fill: AMBER, a });
  text('HALF A MILE DOWN THE ROAD', cw / 2, chh * .34, { size: 2.6, align: 'center', fill: GREY, a });
  chip('HEAD EXPLODING', fs(3), fs(4.5), { size: 3, a });
}
function sRecruiters(P) {
  const a = win(P, at('recruiters', 0), at('recruiters', .25), at('system', 0), at('system', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .35, chh * .78, fs(3), PALE, a);
  figure(cw * .65, chh * .78, fs(3), GLOW, a);
  text('CIA RECRUITERS', cw * .35, chh * .3, { size: 2.8, align: 'center', fill: GREY, a });
  text('BIG BROTHER', cw * .65, chh * .3, { size: 2.8, align: 'center', fill: RED, a });
  text('NEITHER KNEW', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: PALE, a });
  chip('TWO SECRETS', fs(3), fs(4.5), { size: 3, a });
}
function sSystem(P) {
  const a = win(P, at('system', 0), at('system', .25), at('charles', 0), at('charles', .25)); if (a <= 0) return;
  bg('#141c30', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(0, chh * .8, cw, chh * .2); ctx.globalAlpha = 1;
  text('M', cw * .5, chh * .92, { size: 4, align: 'center', fill: BLUE, a });
  figure(cw * .5, chh * .68, fs(2.8), DEEP, a);
  text('INITIALS IN THE SNOW', cw / 2, chh * .24, { size: 3, align: 'center', fill: PALE, a });
  chip('SYSTEM HAYWIRE', fs(3), fs(4.5), { size: 3, a });
}
function sCharles(P) {
  const a = win(P, at('charles', 0), at('charles', .25), at('may', 0), at('may', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  figure(cw * .5, chh * .78, fs(3.6), GREY, a);
  text('MISS BROWN WILL BE', cw / 2, chh * .22, { size: 3, align: 'center', fill: PALE, a });
  text('UNAVAILABLE THAT EVENING', cw / 2, chh * .31, { size: 3, align: 'center', fill: RED, a });
  text('CHARLES', cw / 2, chh * .9, { size: 3, align: 'center', fill: GREY, a });
  chip('ON THE PHONE', fs(3), fs(4.5), { size: 3, a });
}
function sMay(P) {
  const a = win(P, at('may', 0), at('may', .25), at('guard', 0), at('guard', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  ring(cw * .5, chh * .45, fs(3), AMBER, 3, a);
  const give = ramp(P, at('may', .3), at('may', .85));
  figure(cw * (.35 + .15 * give), chh * .8, fs(2.8), PALE, a);
  figure(cw * (.65 - .15 * give), chh * .8, fs(2.8), GLOW, a);
  text('HOWIE LEAVES IN MAY', cw / 2, chh * .2, { size: 3, align: 'center', fill: PALE, a });
  text('THE RING RETURNED', cw / 2, chh * .66, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('I\'LL BE AROUND', fs(3), fs(4.5), { size: 3, a });
}
function sGuard(P) {
  const a = ramp(P, at('guard', 0), at('guard', .3)); if (a <= 0) return;
  bg('#14202e', DEEP);
  figure(cw * .42, chh * .78, fs(3.2), PALE, a);
  figure(cw * .58, chh * .78, fs(3.2), GLOW, a);
  ring(cw * .5, chh * .5, fs(7), AMBER, 2, a * .6);
  text('GUARD AND PROTECT', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: AMBER, a });
  text('NOT EXPLOIT', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: PALE, a });
  chip('UNDER THE SPELL', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sFan(P); sSqueezed(P); sSpeaker(P); sPairs(P); sSecret(P); sQuestions(P);
  sTurning(P); sRecruiters(P); sSystem(P); sCharles(P); sMay(P); sGuard(P);
  paperTop(.6);
});
