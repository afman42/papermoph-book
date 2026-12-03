/* story.js — Defying Gravity, chapter 15 "A Rare Force Of Nature": one scene per step, drawn from P alone. */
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
function diamond(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x, y - s); ctx.lineTo(x + s * .7, y); ctx.lineTo(x, y + s); ctx.lineTo(x - s * .7, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function sailboat(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#8a5a2e'; ctx.beginPath();
  ctx.moveTo(x - s * 2, y); ctx.lineTo(x + s * 2, y); ctx.lineTo(x + s * 1.4, y + s * .6); ctx.lineTo(x - s * 1.4, y + s * .6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALE; ctx.beginPath();
  ctx.moveTo(x, y - s * 2.6); ctx.lineTo(x, y - s * .2); ctx.lineTo(x + s * 1.5, y - s * .2); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y - s * 2.7); ctx.lineTo(x, y); ctx.stroke(); ctx.globalAlpha = 1;
}

function sCall(P) {
  const a = win(P, at('call', 0), at('call', .25), at('brother', 0), at('brother', .25)); if (a <= 0) return;
  bg('#0d1420', DEEP);
  const px = cw * .5, py = chh * .44;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(px - fs(3.2), py - fs(2.6), fs(6.4), fs(5.2)); ctx.globalAlpha = 1;
  const rp = ramp(P, at('call', .15), at('call', .55));
  dot(px, py, fs(1.5), RED, a * (.4 + .6 * rp));
  ring(px, py, fs(3.4 + 2 * rp), RED, 2, a * (1 - rp) * .8);
  clockFace(cw * .8, chh * .22, fs(3), 4 / 12, GREY, a);
  text('4 A.M.', cw * .8, chh * .36, { size: 2.6, align: 'center', fill: GREY, a });
  text('"HI, CAN I SPEAK TO MOM?"', cw / 2, chh * .72, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('WHO IS THIS?', fs(3), fs(4.5), { size: 3, a });
}
function sBrother(P) {
  const a = win(P, at('brother', 0), at('brother', .25), at('bedside', 0), at('bedside', .25)); if (a <= 0) return;
  bg('#121c2a', DEEP);
  // timeline: Hawaii, college, Air Force, silence
  const stops = ['HAWAII, 1940s', 'COLLEGE', 'AIR FORCE', 'TWO YEARS SILENT'];
  for (let i = 0; i < stops.length; i++) {
    const t = ramp(P, at('brother', .15 + i * .16), at('brother', .3 + i * .16)); if (t <= 0) continue;
    const x = cw * (.16 + i * .22), y = chh * .52;
    dot(x, y, fs(1.4), i === 3 ? RED : GLOW, a * t);
    text(stops[i], x, y + fs(3.4), { size: 2.4, align: 'center', fill: i === 3 ? RED : PALE, a: a * t });
  }
  ctx.globalAlpha = a * .6; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.beginPath();
  ctx.moveTo(cw * .16, chh * .52); ctx.lineTo(cw * .82, chh * .52); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  text('JOSEPH TOWNSEND BROWN', cw / 2, chh * .24, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('TWELVE YEARS OLDER', cw / 2, chh * .32, { size: 2.8, align: 'center', fill: GREY, a });
  chip('A BROTHER, ALMOST FORGOTTEN', fs(3), fs(4.5), { size: 3, a });
}
function sBedside(P) {
  const a = win(P, at('bedside', 0), at('bedside', .25), at('diamond', 0), at('diamond', .25)); if (a <= 0) return;
  bg('#1a1626', DEEP);
  // great four-poster bed
  const bx = cw * .2, by = chh * .55, bw = cw * .6, bh = chh * .18;
  ctx.globalAlpha = a; ctx.fillStyle = '#3a2c44'; ctx.fillRect(bx, by, bw, bh);
  ctx.fillRect(bx, by - chh * .26, cw * .02, chh * .44); ctx.fillRect(bx + bw - cw * .02, by - chh * .26, cw * .02, chh * .44);
  ctx.fillStyle = '#e8e2d0'; ctx.fillRect(bx + bw * .05, by - chh * .06, bw * .28, chh * .07);
  ctx.fillRect(bx + bw * .4, by - chh * .06, bw * .28, chh * .07); ctx.globalAlpha = 1;
  figure(bx + bw * .2, by - chh * .02, fs(1.8), AMBER, a);
  figure(bx + bw * .54, by - chh * .02, fs(1.5), PALE, a);
  // dawn through the window
  const dawn = ramp(P, at('bedside', .3), at('bedside', .9));
  dot(cw * .88, chh * (.4 - .18 * dawn), fs(2.4), AMBER, a * (.25 + .6 * dawn));
  text('WHISPERING AT DAWN', cw / 2, chh * .9, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('MOTHER AND DAUGHTER', fs(3), fs(4.5), { size: 3, a });
}
function sDiamond(P) {
  const a = win(P, at('diamond', 0), at('diamond', .25), at('heirloom', 0), at('heirloom', .25)); if (a <= 0) return;
  bg('#141a2c', DEEP);
  const spark = ramp(P, at('diamond', .2), at('diamond', .7));
  ring(cw * .5, chh * .52, fs(5), AMBER, 3.5, a);
  diamond(cw * .5, chh * .4, fs(1.8), a, PALE);
  for (let i = 0; i < 4; i++) {
    const ang = i * 1.57 + .4;
    dot(cw * .5 + Math.cos(ang) * fs(2.6 + 1.4 * spark), chh * .4 + Math.sin(ang) * fs(2.2 + 1.2 * spark), fs(.5), GLOW, a * spark);
  }
  text('HE HAS FOUND THE GIRL', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('"IT TOOK A DIAMOND TO GET HIM TO CALL"', cw / 2, chh * .84, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('THE PROMISED RING', fs(3), fs(4.5), { size: 3, a });
}
function sHeirloom(P) {
  const a = win(P, at('heirloom', 0), at('heirloom', .25), at('missing', 0), at('missing', .25)); if (a <= 0) return;
  bg('#181c2a', DEEP);
  // brooch with two diamonds becoming two rings
  const t = ramp(P, at('heirloom', .25), at('heirloom', .75));
  const bx = cw * .3, by = chh * .45;
  ctx.globalAlpha = a * (1 - t); ctx.fillStyle = AMBER; ctx.fillRect(bx - fs(4), by - fs(1), fs(8), fs(2)); ctx.globalAlpha = 1;
  diamond(bx - fs(2), by, fs(1.3), a * (1 - t * .4), PALE);
  diamond(bx + fs(2), by, fs(1.3), a * (1 - t * .4), PALE);
  ring(cw * .62, chh * .45, fs(3), AMBER, 3, a * t);
  diamond(cw * .62, chh * .38, fs(1.2), a * t, PALE);
  ring(cw * .8, chh * .45, fs(3), AMBER, 3, a * t);
  diamond(cw * .8, chh * .38, fs(1.2), a * t, PALE);
  text('SARA BEALE\'S BROOCH', cw * .3, chh * .66, { size: 2.6, align: 'center', fill: GREY, a });
  text('TWO RINGS', cw * .71, chh * .66, { size: 2.6, align: 'center', fill: AMBER, a: a * t });
  text('NEVER SOLD, EVEN IN HARD TIMES', cw / 2, chh * .82, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('A FAMILY HEIRLOOM', fs(3), fs(4.5), { size: 3, a });
}
function sMissing(P) {
  const a = win(P, at('missing', 0), at('missing', .25), at('question', 0), at('question', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  figure(cw * .34, chh * .78, fs(3.2), AMBER, a);
  // the unknown girl: a blank silhouette
  const blank = ramp(P, at('missing', .3), at('missing', .8));
  figure(cw * .66, chh * .78, fs(3.2), GREY, a * .5);
  text('?', cw * .66, chh * .3, { size: 5, align: 'center', fill: GREY, a: a * (.4 + .6 * blank) });
  text('"WHAT\'S THE GIRL\'S NAME?"', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('"I DON\'T KNOW, SWEETIE."', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('A WOMAN SHE HAS NEVER MET', fs(3), fs(4.5), { size: 3, a });
}
function sQuestion(P) {
  const a = win(P, at('question', 0), at('question', .25), at('sailboat', 0), at('sailboat', .25)); if (a <= 0) return;
  bg('#1c1826', DEEP);
  const dawn = ramp(P, at('question', .15), at('question', .9));
  dot(cw * .5, chh * (.75 - .4 * dawn), fs(4.4), AMBER, a * (.3 + .65 * dawn));
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(0, chh * .78, cw, chh * .22); ctx.globalAlpha = 1;
  figure(cw * .44, chh * .78, fs(2.4), PALE, a);
  figure(cw * .56, chh * .78, fs(2.6), AMBER, a);
  text('"HOW DID YOU KNOW?"', cw / 2, chh * .18, { size: 3.2, align: 'center', fill: '#e8e2d0', a });
  chip('THE ONE TRUE LOVE', fs(3), fs(4.5), { size: 3, a });
}
function sSailboat(P) {
  const a = win(P, at('sailboat', 0), at('sailboat', .25), at('force', 0), at('force', .25)); if (a <= 0) return;
  bg('#16283a', DEEP);
  sunDisc(cw * .8, chh * .2, fs(3.4), a, false);
  ctx.globalAlpha = a; ctx.fillStyle = WATER; ctx.fillRect(0, chh * .66, cw, chh * .34); ctx.globalAlpha = 1;
  const sail = ramp(P, at('sailboat', .15), at('sailboat', .9));
  sailboat(cw * (.25 + .4 * sail), chh * .64, fs(2.6), a);
  // the rumored playboy dissolves
  const fade = 1 - ramp(P, at('sailboat', .3), at('sailboat', .8));
  text('THE "PLAYBOY" OF GOSSIP', cw * .3, chh * .24, { size: 2.7, align: 'center', fill: GREY, a: a * fade });
  text('QUIET · SHY · CRYSTAL BLUE EYES', cw * .55, chh * .4, { size: 2.8, align: 'center', fill: GLOW, a: a * (1 - fade) });
  text('BUCKEYE LAKE, 1926', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  chip('NOT WHO SHE EXPECTED', fs(3), fs(4.5), { size: 3, a });
}
function sForce(P) {
  const a = ramp(P, at('force', 0), at('force', .3)); if (a <= 0) return;
  bg('#1a2a3a', '#0d1620');
  const sail = ramp(P, at('force', .15), at('force', .85));
  ctx.globalAlpha = a; ctx.fillStyle = WATER; ctx.fillRect(0, chh * .68, cw, chh * .32); ctx.globalAlpha = 1;
  sailboat(cw * (.35 + .25 * sail), chh * .66, fs(3), a);
  // dock they return to
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(cw * .08, chh * .64, cw * .16, chh * .03); ctx.globalAlpha = 1;
  text('"A RARE FORCE OF NATURE"', cw / 2, chh * .2, { size: 3.3, align: 'center', fill: AMBER, a });
  text('HE KNEW ALL ALONG', cw / 2, chh * .3, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
}

scrollStory(P => {
  sCall(P); sBrother(P); sBedside(P); sDiamond(P); sHeirloom(P);
  sMissing(P); sQuestion(P); sSailboat(P); sForce(P);
  paperTop(.6);
});
