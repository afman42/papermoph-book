/* story.js — Defying Gravity, Chapter 29 "Quadratic Equations & “Mr. X”": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101a2e', DEEP = '#0a0f1a', GLOW = '#6fd3e7', AMBER = '#e8b34b', RED = '#e06c5b', GREEN = '#57b26a', GREY = '#8a94a0', PALE = '#d8d8d2';

function figure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function bg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function house(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.6, y - s * 1.2, s * 3.2, s * 1.2);
  ctx.beginPath(); ctx.moveTo(x - s * 1.9, y - s * 1.2); ctx.lineTo(x, y - s * 2.2); ctx.lineTo(x + s * 1.9, y - s * 1.2); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1;
}
function sailboat(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0';
  ctx.beginPath(); ctx.moveTo(x - s * 1.8, y); ctx.lineTo(x + s * 1.8, y); ctx.lineTo(x + s * 1.2, y + s * .6); ctx.lineTo(x - s * 1.2, y + s * .6); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - s * 2.6); ctx.lineTo(x + s * 1.5, y - s * .2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = GLOW; ctx.beginPath(); ctx.moveTo(x - s * .15, y - s * 2.4); ctx.lineTo(x - s * .15, y - s * .2); ctx.lineTo(x - s * 1.1, y - s * .2); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1;
}
function palm(x, y, s, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = '#5a4632'; ctx.lineWidth = Math.max(2, s * .12); ctx.beginPath();
  ctx.moveTo(x, y); ctx.quadraticCurveTo(x + s * .2, y - s * 1.4, x + s * .5, y - s * 2.4); ctx.stroke();
  ctx.strokeStyle = GREEN; ctx.lineWidth = Math.max(1.5, s * .08);
  for (let i = 0; i < 5; i++) {
    const ang = -.4 + i * .55;
    ctx.beginPath(); ctx.moveTo(x + s * .5, y - s * 2.4);
    ctx.quadraticCurveTo(x + s * .5 + Math.cos(ang) * s * 1.2, y - s * 2.4 - Math.abs(Math.sin(ang)) * s * .8 - s * .3, x + s * .5 + Math.cos(ang) * s * 2, y - s * 2.4 + s * .3);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

function sKiss(P) {
  const a = win(P, at('kiss', 0), at('kiss', .25), at('homestead', 0), at('homestead', .25)); if (a <= 0) return;
  bg('#141c2e', DEEP);
  const close = ramp(P, at('kiss', .2), at('kiss', .7));
  figure(cw * (.42 + .04 * close), chh * .82, fs(3.4), AMBER, a);
  figure(cw * (.58 - .04 * close), chh * .82, fs(3.4), GLOW, a);
  // door frame
  ctx.globalAlpha = a * .8; ctx.strokeStyle = GREY; ctx.lineWidth = 3;
  ctx.strokeRect(cw * .36, chh * .18, cw * .28, chh * .64); ctx.globalAlpha = 1;
  text('“LATER….”', cw / 2, chh * .12, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  chip('SHE KISSED HIM', fs(3), fs(4.5), { size: 3, a });
}
function sHomestead(P) {
  const a = win(P, at('homestead', 0), at('homestead', .25), at('philadelphia', 0), at('philadelphia', .25)); if (a <= 0) return;
  bg('#12202a', DEEP);
  house(cw * .3, chh * .72, fs(3.4), '#2c3a44', a);
  // lab building
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .58, chh * .48, cw * .3, chh * .24); ctx.globalAlpha = 1;
  const lit = ramp(P, at('homestead', .3), at('homestead', .7));
  ctx.globalAlpha = a * lit; ctx.fillStyle = AMBER;
  ctx.fillRect(cw * .63, chh * .54, cw * .06, chh * .06); ctx.fillRect(cw * .76, chh * .54, cw * .06, chh * .06); ctx.globalAlpha = 1;
  // swamp water
  ctx.globalAlpha = a * .7; ctx.fillStyle = '#1c2f2a'; ctx.fillRect(0, chh * .78, cw, chh * .22); ctx.globalAlpha = 1;
  text('THE REMOTE LAB', cw * .73, chh * .42, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('ASHLAWN CLOSED · HOMESTEAD', fs(3), fs(4.5), { size: 3, a });
}
function sPhiladelphia(P) {
  const a = win(P, at('philadelphia', 0), at('philadelphia', .25), at('cadets', 0), at('cadets', .25)); if (a <= 0) return;
  bg('#16202e', DEEP);
  // city canyon
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44';
  ctx.fillRect(cw * .06, chh * .2, cw * .22, chh * .62); ctx.fillRect(cw * .72, chh * .16, cw * .22, chh * .66);
  ctx.fillStyle = AMBER;
  for (let i = 0; i < 6; i++) { ctx.fillRect(cw * (.1 + (i % 2) * .09), chh * (.28 + Math.floor(i / 2) * .16), cw * .04, chh * .05); ctx.fillRect(cw * (.77 + (i % 2) * .09), chh * (.26 + Math.floor(i / 2) * .16), cw * .04, chh * .05); }
  ctx.globalAlpha = 1;
  // snow
  const snow = ramp(P, at('philadelphia', .15), at('philadelphia', .9));
  for (let i = 0; i < 14; i++) {
    const r = rng(i * 7 + 3);
    dot(cw * (.05 + r() * .9), chh * ((r() + snow * .3) % 1) * .8, fs(.35), PALE, a * .8);
  }
  figure(cw * .42, chh * .88, fs(2.2), AMBER, a); figure(cw * .5, chh * .88, fs(2.2), '#e8e2d0', a); figure(cw * .58, chh * .88, fs(2.2), GLOW, a);
  text('WANAMAKER’S', cw / 2, chh * .14, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THANKSGIVING IN PHILADELPHIA', fs(3), fs(4.5), { size: 3, a });
}
function sCadets(P) {
  const a = win(P, at('cadets', 0), at('cadets', .25), at('letters', 0), at('letters', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  for (let i = 0; i < 4; i++) {
    const x = cw * (.18 + i * .16);
    figure(x, chh * .8, fs(2.6), GREY, a);
    ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(x - fs(.9), chh * .8 - fs(4.9), fs(1.8), fs(.5)); ctx.globalAlpha = 1;
  }
  const t = ramp(P, at('cadets', .35), at('cadets', .8));
  figure(cw * .84, chh * .8, fs(2.8), AMBER, a * t);
  text('NONE OF THEM', cw * .4, chh * .3, { size: 3, align: 'center', fill: GREY, a });
  text('COULD HOLD A CANDLE', cw * .4, chh * .4, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('JUDGED AGAINST MORGAN', fs(3), fs(4.5), { size: 3, a });
}
function sLetters(P) {
  const a = win(P, at('letters', 0), at('letters', .25), at('hitch', 0), at('hitch', .25)); if (a <= 0) return;
  bg('#121e2a', DEEP);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('letters', .15 + i * .15), at('letters', .3 + i * .15)); if (t <= 0) continue;
    const x = cw * (.14 + i * .2), y = chh * (.34 + (i % 2) * .16);
    ctx.globalAlpha = a * t; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, cw * .15, chh * .12);
    ctx.strokeStyle = GREY; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + cw * .075, y + chh * .07); ctx.lineTo(x + cw * .15, y); ctx.stroke(); ctx.globalAlpha = 1;
  }
  text('“SHOULDN’T TAKE ME THAT LONG', cw / 2, chh * .72, { size: 2.8, align: 'center', fill: AMBER, a });
  text('TO HITCH DOWN”', cw / 2, chh * .81, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('LETTERS, THEN A PANIC', fs(3), fs(4.5), { size: 3, a });
}
function sHitch(P) {
  const a = win(P, at('hitch', 0), at('hitch', .25), at('arrival', 0), at('arrival', .25)); if (a <= 0) return;
  bg('#1a2436', DEEP);
  // road
  ctx.globalAlpha = a; ctx.fillStyle = '#232c38'; ctx.beginPath();
  ctx.moveTo(cw * .38, chh); ctx.lineTo(cw * .47, chh * .3); ctx.lineTo(cw * .53, chh * .3); ctx.lineTo(cw * .62, chh); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  const car = ramp(P, at('hitch', .2), at('hitch', .9));
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.fillRect(cw * (.52 + .1 * car), chh * (.34 + .3 * car), cw * .12, chh * .05); ctx.globalAlpha = 1;
  figure(cw * .32, chh * .86, fs(3), '#e8e2d0', a);
  // sign
  const lift = ramp(P, at('hitch', .3), at('hitch', .7));
  ctx.globalAlpha = a; ctx.fillStyle = PALE; ctx.fillRect(cw * .38, chh * (.5 - .08 * lift), cw * .3, chh * .16); ctx.globalAlpha = 1;
  text('VISIT LINDA IN', cw * .53, chh * (.55 - .08 * lift), { size: 2.4, align: 'center', fill: DEEP, a });
  text('FLORIDA', cw * .53, chh * (.62 - .08 * lift), { size: 2.8, align: 'center', fill: DEEP, a });
  chip('CHRISTMAS 1964 · OHIO → FLORIDA', fs(3), fs(4.5), { size: 3, a });
}
function sArrival(P) {
  const a = win(P, at('arrival', 0), at('arrival', .25), at('dinner', 0), at('dinner', .25)); if (a <= 0) return;
  bg('#14202c', DEEP);
  house(cw * .68, chh * .74, fs(3.6), '#2c3a44', a);
  const lit = ramp(P, at('arrival', .25), at('arrival', .6));
  ctx.globalAlpha = a * lit; ctx.fillStyle = AMBER; ctx.fillRect(cw * .62, chh * .58, cw * .08, chh * .08); ctx.globalAlpha = 1;
  const walk = ramp(P, at('arrival', .3), at('arrival', .85));
  figure(cw * (.14 + .3 * walk), chh * .88, fs(3), AMBER, a);
  // whistle notes
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('arrival', .4 + i * .12), at('arrival', .55 + i * .12)); if (t <= 0) continue;
    dot(cw * (.2 + .3 * walk) + fs(i * 1.4), chh * .68 - fs(i * .8), fs(.5), GLOW, a * t);
  }
  text('“IT’S MORGAN!”', cw * .68, chh * .3, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  chip('WHISTLING IN FRONT OF THE HOUSE', fs(3), fs(4.5), { size: 3, a });
}
function sDinner(P) {
  const a = win(P, at('dinner', 0), at('dinner', .25), at('bench', 0), at('bench', .25)); if (a <= 0) return;
  bg('#181c26', DEEP);
  // table
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * .2, chh * .62, cw * .6, chh * .05); ctx.globalAlpha = 1;
  figure(cw * .3, chh * .6, fs(2.4), '#e8e2d0', a); figure(cw * .5, chh * .6, fs(2.4), AMBER, a); figure(cw * .7, chh * .6, fs(2.4), GLOW, a);
  const dishes = ramp(P, at('dinner', .4), at('dinner', .8));
  for (let i = 0; i < 3; i++) ring(cw * (.36 + i * .14), chh * .58, fs(1.1), PALE, 2, a * dishes);
  text('HE WILL PROBABLY BREAK YOUR HEART', cw / 2, chh * .24, { size: 2.8, align: 'center', fill: GREY, a });
  text('BUT HE IS PROBABLY WORTH IT', cw / 2, chh * .34, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('DINNER, THEN THE DISHES', fs(3), fs(4.5), { size: 3, a });
}
function sBench(P) {
  const a = win(P, at('bench', 0), at('bench', .25), at('quadratic', 0), at('quadratic', .25)); if (a <= 0) return;
  bg('#0d1626', DEEP);
  palm(cw * .72, chh * .92, fs(4.5), a);
  // bench
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .3, chh * .74, cw * .34, chh * .04); ctx.fillRect(cw * .33, chh * .78, cw * .03, chh * .1); ctx.fillRect(cw * .58, chh * .78, cw * .03, chh * .1); ctx.globalAlpha = 1;
  figure(cw * .44, chh * .76, fs(2.4), AMBER, a); figure(cw * .52, chh * .76, fs(2.4), GLOW, a);
  const yes = ramp(P, at('bench', .45), at('bench', .8));
  text('“YES OR NO?”', cw * .4, chh * .3, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('“YES”', cw * .4, chh * .42, { size: 3.6, align: 'center', fill: AMBER, a: a * yes });
  chip('BACK TO BACK, UNDER THE PALM', fs(3), fs(4.5), { size: 3, a });
}
function sQuadratic(P) {
  const a = win(P, at('quadratic', 0), at('quadratic', .25), at('lab', 0), at('lab', .25)); if (a <= 0) return;
  bg('#141a2c', DEEP);
  // parabola
  const draw = ramp(P, at('quadratic', .2), at('quadratic', .85));
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i <= 24; i++) {
    const t = i / 24 * draw, x = cw * (.16 + .68 * t), y = chh * (.28 + 1.6 * (t - .5) * (t - .5));
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  text('ax² + bx + c = 0', cw / 2, chh * .74, { size: 3.4, align: 'center', fill: '#e8e2d0', a });
  text('…VERY CAREFULLY', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('QUADRATIC EQUATIONS, IN HIS HEAD', fs(3), fs(4.5), { size: 3, a });
}
function sLab(P) {
  const a = win(P, at('lab', 0), at('lab', .25), at('sail', 0), at('sail', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  // fan / loudspeaker apparatus
  const spin = ramp(P, at('lab', .15), at('lab', .95)) * 6.28;
  ring(cw * .62, chh * .42, fs(5.5), GLOW, 3, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i < 3; i++) {
    const ang = spin + i * 2.09;
    ctx.moveTo(cw * .62, chh * .42); ctx.lineTo(cw * .62 + Math.cos(ang) * fs(5), chh * .42 + Math.sin(ang) * fs(5));
  }
  ctx.stroke(); ctx.globalAlpha = 1;
  dot(cw * .62, chh * .42, fs(1.2), GLOW, a);
  figure(cw * .24, chh * .84, fs(2.8), '#e8e2d0', a); figure(cw * .38, chh * .84, fs(2.8), AMBER, a);
  text('THE FAN / LOUDSPEAKER', cw * .62, chh * .66, { size: 2.8, align: 'center', fill: GLOW, a });
  chip('MORGAN MOVES INTO THE LAB', fs(3), fs(4.5), { size: 3, a });
}
function sSail(P) {
  const a = ramp(P, at('sail', 0), at('sail', .3)); if (a <= 0) return;
  bg('#122636', '#0a1622');
  ctx.globalAlpha = a * .8; ctx.fillStyle = '#1c3a4a'; ctx.fillRect(0, chh * .62, cw, chh * .38); ctx.globalAlpha = 1;
  const away = ramp(P, at('sail', .2), at('sail', .85));
  sailboat(cw * (.3 + .42 * away), chh * (.58 - .04 * away), fs(2.6), a);
  figure(cw * .14, chh * .9, fs(2.6), AMBER, a);
  text('A “BOYS CLUB”', cw * .5, chh * .22, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  text('SHE WOULD NOT LEARN WHY FOR YEARS', cw * .5, chh * .32, { size: 2.6, align: 'center', fill: GREY, a });
}

scrollStory(P => {
  sKiss(P); sHomestead(P); sPhiladelphia(P); sCadets(P); sLetters(P); sHitch(P);
  sArrival(P); sDinner(P); sBench(P); sQuadratic(P); sLab(P); sSail(P);
  paperTop(.6);
});
