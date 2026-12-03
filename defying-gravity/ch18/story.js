/* story.js — Defying Gravity, chapter 16 ""We Will Just Sail Away"": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';
const WATER = '#2f6f9f';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function clockFace(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function sunDisc(x, y, r, a, dim) {
  dot(x, y, r, AMBER, a * (dim ? .35 : .95));
  ring(x, y, r * 1.25, AMBER, 2, a * (dim ? .25 : .6));
}
function sailboat(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#8a5a2e'; ctx.beginPath();
  ctx.moveTo(x - s * 2, y); ctx.lineTo(x + s * 2, y); ctx.lineTo(x + s * 1.4, y + s * .6); ctx.lineTo(x - s * 1.4, y + s * .6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALE; ctx.beginPath();
  ctx.moveTo(x, y - s * 2.6); ctx.lineTo(x, y - s * .2); ctx.lineTo(x + s * 1.5, y - s * .2); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y - s * 2.7); ctx.lineTo(x, y); ctx.stroke(); ctx.globalAlpha = 1;
}
function car(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x, y - s * 1.1, s * 4.6, s * 1.1);
  ctx.fillRect(x + s * .9, y - s * 1.9, s * 2.6, s * .9); ctx.globalAlpha = 1;
  ring(x + s * .9, y, s * .55, DEEP, 2.5, a); ring(x + s * 3.7, y, s * .55, DEEP, 2.5, a);
}
function labBench(x, y, w, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(x, y, w, chh * .03);
  ctx.fillRect(x + w * .06, y, cw * .015, chh * .16); ctx.fillRect(x + w * .88, y, cw * .015, chh * .16); ctx.globalAlpha = 1;
  dot(x + w * .3, y - fs(1), fs(.8), GLOW, a);
  dot(x + w * .55, y - fs(1.3), fs(.6), AMBER, a);
  dot(x + w * .75, y - fs(.9), fs(.7), GREEN, a);
}

function sGossip(P) {
  const a = win(P, at('gossip', 0), at('gossip', .25), at('rumor', 0), at('rumor', .25)); if (a <= 0) return;
  bg('#141c2c', DEEP);
  // whispering girlfriends
  for (let i = 0; i < 3; i++) figure(cw * (.2 + i * .12), chh * .8, fs(2.2), GREY, a);
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('gossip', .2 + i * .18), at('gossip', .35 + i * .18)); if (t <= 0) continue;
    const x = cw * (.55 + i * .02), y = chh * (.28 + i * .16);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#22303c'; ctx.fillRect(x, y, cw * .34, chh * .1); ctx.globalAlpha = 1;
    text(['A GENIUS', 'HIS OWN LABORATORY', 'SECOND EINSTEIN?'][i], x + cw * .17, y + chh * .062, { size: 2.5, align: 'center', fill: '#cfe8f2', a: a * t });
  }
  text('ZANESVILLE TALKS', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  chip('KNOWN ONLY BY GOSSIP', fs(3), fs(4.5), { size: 3, a });
}
function sRumor(P) {
  const a = win(P, at('rumor', 0), at('rumor', .25), at('rehearsal', 0), at('rehearsal', .25)); if (a <= 0) return;
  bg('#16283a', DEEP);
  ctx.globalAlpha = a; ctx.fillStyle = WATER; ctx.fillRect(0, chh * .68, cw, chh * .32); ctx.globalAlpha = 1;
  // the Viking and racing sailboats
  sailboat(cw * .3, chh * .66, fs(3), a);
  text('THE VIKING', cw * .3, chh * .82, { size: 2.6, align: 'center', fill: PALE, a });
  for (let i = 0; i < 3; i++) sailboat(cw * (.6 + i * .13), chh * .68, fs(1.5), a * .85);
  text('FOUR RACING SAILBOATS', cw * .73, chh * .82, { size: 2.6, align: 'center', fill: GREY, a });
  text('AND PAUL GREY, THE LOTHARIO', cw / 2, chh * .2, { size: 3, align: 'center', fill: RED, a });
  text('NOW THE MILL TURNS TO JOSEPHINE', cw / 2, chh * .3, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('THE GOSSIP MILL GRINDS ON', fs(3), fs(4.5), { size: 3, a });
}
function sRehearsal(P) {
  const a = win(P, at('rehearsal', 0), at('rehearsal', .25), at('cars', 0), at('cars', .25)); if (a <= 0) return;
  bg('#181c2a', DEEP);
  figure(cw * .5, chh * .82, fs(3.4), PALE, a);
  // rehearsed speech bubble
  const t = ramp(P, at('rehearsal', .2), at('rehearsal', .6));
  ctx.globalAlpha = a * t; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .18, chh * .18, cw * .64, chh * .18); ctx.globalAlpha = 1;
  text('"THANK YOU, MR. BROWN,', cw / 2, chh * .26, { size: 2.8, align: 'center', fill: '#3a3a3a', a: a * t });
  text('BUT I\'M JUST NOT DATING THIS YEAR…"', cw / 2, chh * .33, { size: 2.8, align: 'center', fill: '#3a3a3a', a: a * t });
  text('A REBUFF, REHEARSED — NEVER USED', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: GREY, a });
  chip('HER CONTINGENCY PLAN', fs(3), fs(4.5), { size: 3, a });
}
function sCars(P) {
  const a = win(P, at('cars', 0), at('cars', .25), at('visitor', 0), at('visitor', .25)); if (a <= 0) return;
  bg('#121a28', DEEP);
  // road home
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3440'; ctx.fillRect(0, chh * .72, cw, chh * .14); ctx.globalAlpha = 1;
  figure(cw * .2, chh * .7, fs(2.4), PALE, a);
  // big cars pass, none stops
  for (let i = 0; i < 2; i++) {
    const t = ramp(P, at('cars', .15 + i * .35), at('cars', .55 + i * .35));
    car(cw * (-.1 + 1.1 * t), chh * .76, fs(2), a, i ? GREY : '#3a4a5a');
  }
  text('NONE EVER STOPPED', cw / 2, chh * .24, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  chip('A FLIGHT OF FANCY?', fs(3), fs(4.5), { size: 3, a });
}
function sVisitor(P) {
  const a = win(P, at('visitor', 0), at('visitor', .25), at('permission', 0), at('permission', .25)); if (a <= 0) return;
  bg('#1a1620', DEEP);
  // dinner table
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .24, chh * .62, cw * .52, chh * .04); ctx.globalAlpha = 1;
  figure(cw * .36, chh * .6, fs(2.4), AMBER, a);
  figure(cw * .64, chh * .6, fs(2.2), PALE, a);
  // the curio cabinet he described
  const t = ramp(P, at('visitor', .3), at('visitor', .7));
  ctx.globalAlpha = a * t; ctx.strokeStyle = AMBER; ctx.lineWidth = 2.5;
  ctx.strokeRect(cw * .8, chh * .3, cw * .1, chh * .3); ctx.globalAlpha = 1;
  text('"AN INTERESTING VISITOR TODAY"', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('A CURIO CABINET — AND A QUESTION', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREY, a });
  chip('DR. BEALE AT DINNER', fs(3), fs(4.5), { size: 3, a });
}
function sPermission(P) {
  const a = win(P, at('permission', 0), at('permission', .25), at('picnic', 0), at('picnic', .25)); if (a <= 0) return;
  bg('#141c26', DEEP);
  figure(cw * .38, chh * .8, fs(3), AMBER, a);
  figure(cw * .62, chh * .8, fs(2.8), GLOW, a);
  // pipe smoke curling
  const smoke = ramp(P, at('permission', .2), at('permission', .9));
  for (let i = 0; i < 4; i++) dot(cw * .38 + fs(1.6) + Math.sin(smoke * 6 + i) * fs(.5), chh * .42 - i * fs(1.6) * smoke, fs(.6), GREY, a * .7);
  text('"HE ASKED MY PERMISSION TO CALL ON YOU"', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('"DON\'T BE SO QUICK TO BELIEVE WHAT OTHERS SAY"', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('IN THE MOST PROPER WAY', fs(3), fs(4.5), { size: 3, a });
}
function sPicnic(P) {
  const a = win(P, at('picnic', 0), at('picnic', .25), at('lab', 0), at('lab', .25)); if (a <= 0) return;
  bg('#1c2a38', DEEP);
  sunDisc(cw * .82, chh * .2, fs(3.2), a, false);
  ctx.globalAlpha = a; ctx.fillStyle = WATER; ctx.fillRect(0, chh * .72, cw, chh * .28); ctx.globalAlpha = 1;
  // picnic blanket
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.fillRect(cw * .3, chh * .6, cw * .24, chh * .05); ctx.globalAlpha = 1;
  figure(cw * .42, chh * .58, fs(2.2), PALE, a);
  // he arrives late in the Packard
  const arrive = ramp(P, at('picnic', .3), at('picnic', .85));
  car(cw * (-.05 + .62 * arrive), chh * .56, fs(2), a, '#3a4a5a');
  clockFace(cw * .16, chh * .24, fs(2.8), ramp(P, at('picnic', .2), at('picnic', .8)) * .5, GREY, a);
  text('LATE — STRAIGHT FROM THE LABORATORY', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('FIRST DATE: A PICNIC', fs(3), fs(4.5), { size: 3, a });
}
function sLab(P) {
  const a = win(P, at('lab', 0), at('lab', .25), at('sail', 0), at('sail', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  labBench(cw * .14, chh * .52, cw * .5, a);
  labBench(cw * .2, chh * .34, cw * .42, a);
  figure(cw * .76, chh * .8, fs(2.8), GLOW, a);
  figure(cw * .86, chh * .8, fs(2.5), PALE, a);
  // sparks of the experiment
  const spark = ramp(P, at('lab', .3), at('lab', .9));
  for (let i = 0; i < 5; i++) dot(cw * (.24 + i * .08), chh * (.42 - .06 * Math.sin(spark * 9 + i * 1.7)), fs(.5), GLOW, a * spark);
  text('IMPRESSIVE — IF LITTLE UNDERSTOOD', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('SPRING 1927: HIS LABORATORY', fs(3), fs(4.5), { size: 3, a });
}
function sSail(P) {
  const a = win(P, at('sail', 0), at('sail', .25), at('dreams', 0), at('dreams', .25)); if (a <= 0) return;
  bg('#16283a', DEEP);
  sunDisc(cw * .18, chh * .2, fs(3.2), a, false);
  ctx.globalAlpha = a; ctx.fillStyle = WATER; ctx.fillRect(0, chh * .68, cw, chh * .32); ctx.globalAlpha = 1;
  // rippled water where the wind is
  for (let i = 0; i < 4; i++) {
    ctx.globalAlpha = a * .7; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
    ctx.arc(cw * (.66 + i * .07), chh * .74, fs(1.1), 3.4, 6); ctx.stroke(); ctx.globalAlpha = 1;
  }
  const sail = ramp(P, at('sail', .15), at('sail', .9));
  sailboat(cw * (.3 + .3 * sail), chh * .66, fs(3), a);
  text('THE TOMCAT', cw * .45, chh * .86, { size: 2.8, align: 'center', fill: PALE, a });
  text('"STEER TOWARD THE RIPPLES"', cw / 2, chh * .3, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('HER TURN AT THE TILLER', fs(3), fs(4.5), { size: 3, a });
}
function sDreams(P) {
  const a = win(P, at('dreams', 0), at('dreams', .25), at('sailaway', 0), at('sailaway', .25)); if (a <= 0) return;
  bg('#0e1626', DEEP);
  const r = rng(16);
  for (let i = 0; i < 26; i++) dot(r() * cw, r() * chh * .5, fs(.35), PALE, a * .8);
  ctx.globalAlpha = a; ctx.fillStyle = WATER; ctx.fillRect(0, chh * .7, cw, chh * .3); ctx.globalAlpha = 1;
  sailboat(cw * .5, chh * .68, fs(2.8), a);
  // dream sparks rising from the boat
  const rise = ramp(P, at('dreams', .2), at('dreams', .9));
  for (let i = 0; i < 6; i++) dot(cw * (.42 + i * .032), chh * (.5 - .28 * rise) - i * fs(.7), fs(.55), GLOW, a * rise);
  text('IDEAS THAT CAME IN HIS SLEEP', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('HER ROLE: TO LISTEN', cw / 2, chh * .88, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('THE ONE HE COULD TRUST', fs(3), fs(4.5), { size: 3, a });
}
function sSailaway(P) {
  const a = win(P, at('sailaway', 0), at('sailaway', .25), at('sleepless', 0), at('sleepless', .25)); if (a <= 0) return;
  bg('#0a1226', DEEP);
  const r = rng(18);
  for (let i = 0; i < 34; i++) dot(r() * cw, r() * chh * .62, fs(.4), PALE, a * .9);
  // the boat becomes a ship among stars
  const lift = ramp(P, at('sailaway', .2), at('sailaway', .9));
  const by = chh * (.66 - .3 * lift);
  ctx.globalAlpha = a * (1 - lift); ctx.fillStyle = WATER; ctx.fillRect(0, chh * .68, cw, chh * .32); ctx.globalAlpha = 1;
  sailboat(cw * .5, by, fs(3.2), a);
  // Earth curving below
  ctx.globalAlpha = a * lift; ctx.fillStyle = '#1d3a5a'; ctx.beginPath();
  ctx.ellipse(cw * .5, chh * 1.15, cw * .62, chh * .42, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  text('"WE WILL JUST SAIL AWAY"', cw / 2, chh * .16, { size: 3.3, align: 'center', fill: AMBER, a });
  text('GREAT SHIPS, PUSHING OFF FROM EARTH', cw / 2, chh * .26, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('STRANGE, FANTASTIC — AND TRUE', fs(3), fs(4.5), { size: 3, a });
}
function sSleepless(P) {
  const a = ramp(P, at('sleepless', 0), at('sleepless', .3)); if (a <= 0) return;
  bg('#0d1420', DEEP);
  // doorstep, no kiss
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .36, chh * .3, cw * .28, chh * .42); ctx.globalAlpha = 1;
  figure(cw * .46, chh * .76, fs(2.6), PALE, a);
  figure(cw * .56, chh * .76, fs(2.8), GLOW, a);
  // moon, sleepless night
  dot(cw * .82, chh * .2, fs(2.6), PALE, a * .9);
  const awake = ramp(P, at('sleepless', .3), at('sleepless', .9));
  text('"THAT NIGHT, I COULDN\'T SLEEP"', cw / 2, chh * .88, { size: 3, align: 'center', fill: '#e8e2d0', a: a * (.4 + .6 * awake) });
  text('A GONE GOOSE', cw / 2, chh * .16, { size: 3, align: 'center', fill: AMBER, a });
}

scrollStory(P => {
  sGossip(P); sRumor(P); sRehearsal(P); sCars(P); sVisitor(P); sPermission(P);
  sPicnic(P); sLab(P); sSail(P); sDreams(P); sSailaway(P); sSleepless(P);
  paperTop(.6);
});
