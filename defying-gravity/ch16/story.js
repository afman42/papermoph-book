/* story.js — Defying Gravity, chapter 14 "Can We Talk For A While?": one scene per step, drawn from P alone. */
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
function poolRect(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = WATER; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .6; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h); ctx.globalAlpha = 1;
}
function guitar(x, y, s, a, col) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.beginPath(); ctx.ellipse(x, y, s, s * .78, -.5, 0, 7); ctx.fill();
  ctx.fillRect(x + s * .55, y - s * 1.15, s * .28, s * 1.3); ctx.globalAlpha = 1;
  dot(x, y, s * .32, DEEP, a);
}
function house(x, y, w, h, a, col) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x, y, w, h);
  ctx.beginPath(); ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w / 2, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sRing(P) {
  const a = win(P, at('ring', 0), at('ring', .25), at('around', 0), at('around', .25)); if (a <= 0) return;
  bg(SKY, DEEP);
  // a road leading away
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 3; ctx.setLineDash([8, 7]); ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .9); ctx.quadraticCurveTo(cw * .42, chh * .6, cw * .55, chh * .3); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  // the returned ring, fading
  const fade = 1 - ramp(P, at('ring', .3), at('ring', .85));
  ring(cw * .3, chh * .45, fs(4), AMBER, 3.5, a * fade);
  figure(cw * .72, chh * .8, fs(3), PALE, a);
  text('NOT ONE TOWN, FOREVER', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('THE RING, GIVEN BACK', fs(3), fs(4.5), { size: 3, a });
}
function sAround(P) {
  const a = win(P, at('around', 0), at('around', .25), at('barn', 0), at('barn', .25)); if (a <= 0) return;
  bg('#14202e', DEEP);
  house(cw * .62, chh * .52, cw * .24, chh * .22, a, '#2c3a44');
  // motorcycle passing, never stopping
  const ride = ramp(P, at('around', .15), at('around', .9));
  const mx = cw * (.08 + .5 * ride), my = chh * .8;
  ring(mx, my, fs(1.6), GREY, 2.5, a); ring(mx + fs(4.4), my, fs(1.6), GREY, 2.5, a);
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2.5; ctx.beginPath();
  ctx.moveTo(mx, my); ctx.lineTo(mx + fs(2.2), my - fs(1.8)); ctx.lineTo(mx + fs(4.4), my); ctx.stroke(); ctx.globalAlpha = 1;
  figure(mx + fs(2.2), my - fs(1.6), fs(1.6), AMBER, a);
  text('AROUND — NEVER FOR LONG', cw / 2, chh * .22, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('ALWAYS PASSING BY', fs(3), fs(4.5), { size: 3, a });
}
function sBarn(P) {
  const a = win(P, at('barn', 0), at('barn', .25), at('arrived', 0), at('arrived', .25)); if (a <= 0) return;
  bg('#2a2018', DEEP);
  sunDisc(cw * .82, chh * .22, fs(3.4), a, false);
  // barn with hay loft
  const bx = cw * .18, by = chh * .42, bw = cw * .5, bh = chh * .36;
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(bx, by, bw, bh);
  ctx.beginPath(); ctx.moveTo(bx - bw * .06, by); ctx.lineTo(bx + bw / 2, by - bh * .5); ctx.lineTo(bx + bw * 1.06, by); ctx.closePath(); ctx.fill();
  ctx.fillStyle = AMBER; ctx.fillRect(bx + bw * .3, by + bh * .12, bw * .4, bh * .3); ctx.globalAlpha = 1;
  // sleepy figures in the loft
  figure(bx + bw * .42, by + bh * .42, fs(1.3), PALE, a);
  figure(bx + bw * .58, by + bh * .42, fs(1.3), GREY, a);
  // the father, furious
  figure(cw * .82, chh * .82, fs(3.2), RED, a);
  text('THIS WILL NEVER HAPPEN AGAIN', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: RED, a });
  chip('FOUND IN THE HAY LOFT', fs(3), fs(4.5), { size: 3, a });
}
function sArrived(P) {
  const a = win(P, at('arrived', 0), at('arrived', .25), at('pool', 0), at('pool', .25)); if (a <= 0) return;
  bg('#16222e', DEEP);
  house(cw * .55, chh * .38, cw * .32, chh * .3, a, '#2c3a44');
  // the car that drops him and leaves
  const drive = ramp(P, at('arrived', .3), at('arrived', .9));
  const cx = cw * (.12 + .3 * drive), cy = chh * .78;
  ctx.globalAlpha = a; ctx.fillStyle = GREY; ctx.fillRect(cx, cy - fs(2), fs(8), fs(2.2)); ctx.globalAlpha = 1;
  ring(cx + fs(1.6), cy, fs(1.1), DEEP, 2.5, a); ring(cx + fs(6.4), cy, fs(1.1), DEEP, 2.5, a);
  figure(cw * .3, chh * .82, fs(3), AMBER, a);
  guitar(cw * .42, chh * .62, fs(2.6), a, '#8a5a2e');
  text('"I\'M MOVING IN FOR THE DAY!"', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('GUITAR · TOWEL · TOOTHBRUSH', fs(3), fs(4.5), { size: 3, a });
}
function sPool(P) {
  const a = win(P, at('pool', 0), at('pool', .25), at('guitar', 0), at('guitar', .25)); if (a <= 0) return;
  bg('#1c3040', DEEP);
  sunDisc(cw * .8, chh * .18, fs(3.6), a, false);
  poolRect(cw * .14, chh * .55, cw * .72, chh * .3, a);
  // strawberry patch
  for (let i = 0; i < 5; i++) dot(cw * (.08 + i * .045), chh * .45, fs(.7), RED, a);
  figure(cw * .38, chh * .5, fs(2.2), PALE, a);
  figure(cw * .58, chh * .5, fs(2.4), AMBER, a);
  text('A CLOUDLESS SKY', cw / 2, chh * .28, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('SWIMMING AT ASHLAWN', fs(3), fs(4.5), { size: 3, a });
}
function sGuitar(P) {
  const a = win(P, at('guitar', 0), at('guitar', .25), at('splash', 0), at('splash', .25)); if (a <= 0) return;
  bg('#1a2432', DEEP);
  const strum = Math.sin(ramp(P, at('guitar', .15), at('guitar', .95)) * 12.56) * fs(.4);
  guitar(cw * .5, chh * .5 + strum, fs(6), a, '#8a5a2e');
  // struggling fingers on the fretboard
  for (let i = 0; i < 3; i++) dot(cw * .5 + fs(3.4 + i * .9), chh * .5 - fs(5.4) + strum, fs(.6), PALE, a);
  text('A GIBSON J200 — LIKE ELVIS PLAYED', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('"ENTERTAIN YOU, NOT JUST AMUSE YOU"', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: AMBER, a });
  chip('BOUGHT AT THE FESTIVAL', fs(3), fs(4.5), { size: 3, a });
}
function sSplash(P) {
  const a = win(P, at('splash', 0), at('splash', .25), at('counts', 0), at('counts', .25)); if (a <= 0) return;
  bg('#14262f', DEEP);
  poolRect(cw * .12, chh * .5, cw * .76, chh * .36, a);
  const fall = ramp(P, at('splash', .2), at('splash', .6));
  const fy = chh * (.34 + .3 * fall);
  figure(cw * .46, fy, fs(2.4), PALE, a);
  figure(cw * .56, fy + fs(1), fs(2.6), AMBER, a);
  // splash drops
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('splash', .45 + i * .05), at('splash', .6 + i * .05)); if (t <= 0) continue;
    dot(cw * (.36 + i * .055), chh * .56 - fs(1.4) * Math.sin(t * 3.14), fs(.55), GLOW, a * t);
  }
  text('"YOU ARE ONE STRONG GIRL!"', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('SHE PULLED HIM IN', fs(3), fs(4.5), { size: 3, a });
}
function sCounts(P) {
  const a = win(P, at('counts', 0), at('counts', .25), at('knocked', 0), at('knocked', .25)); if (a <= 0) return;
  bg('#181c2a', DEEP);
  // journal page
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .2, chh * .2, cw * .6, chh * .6); ctx.globalAlpha = 1;
  const lines = ['HE LOVES TO DANCE', 'I CAN BARELY WALTZ', 'HE CAN SING', 'I AM TOO SHY TO TRY', 'FOURTEEN DAYS LEFT'];
  for (let i = 0; i < lines.length; i++) {
    const t = ramp(P, at('counts', .15 + i * .14), at('counts', .3 + i * .14)); if (t <= 0) continue;
    text(lines[i], cw * .5, chh * (.32 + i * .1), { size: 2.7, align: 'center', fill: '#3a3a3a', a: a * t });
  }
  chip('COUNTING SHORTCOMINGS', fs(3), fs(4.5), { size: 3, a });
}
function sKnocked(P) {
  const a = win(P, at('knocked', 0), at('knocked', .25), at('visions', 0), at('visions', .25)); if (a <= 0) return;
  bg('#0d1420', DEEP);
  house(cw * .34, chh * .3, cw * .34, chh * .42, a, '#22303c');
  // door opening with light
  const open = ramp(P, at('knocked', .25), at('knocked', .6));
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(cw * .47, chh * .5, cw * .07 * (.3 + .7 * open), chh * .22); ctx.globalAlpha = 1;
  figure(cw * .4, chh * .76, fs(2.6), PALE, a);
  figure(cw * .58, chh * .76, fs(2.8), AMBER, a);
  clockFace(cw * .82, chh * .24, fs(3), ramp(P, at('knocked', .2), at('knocked', .9)) * 1.2, GREY, a);
  text('"CAN WE TALK FOR A WHILE?"', cw / 2, chh * .9, { size: 3, align: 'center', fill: '#e8e2d0', a });
  chip('A KNOCK, LATE ON SUNDAY', fs(3), fs(4.5), { size: 3, a });
}
function sVisions(P) {
  const a = win(P, at('visions', 0), at('visions', .25), at('phone', 0), at('phone', .25)); if (a <= 0) return;
  bg('#0c1626', DEEP);
  // moon and stars
  dot(cw * .8, chh * .18, fs(2.6), PALE, a * .9);
  const r = rng(14);
  for (let i = 0; i < 24; i++) dot(r() * cw, r() * chh * .4, fs(.35), PALE, a * .8);
  poolRect(cw * .14, chh * .68, cw * .72, chh * .2, a);
  figure(cw * .44, chh * .66, fs(2), PALE, a);
  figure(cw * .56, chh * .66, fs(2.2), AMBER, a);
  // his rocky trail
  ctx.globalAlpha = a; ctx.fillStyle = '#3a4048'; ctx.beginPath();
  ctx.moveTo(cw * .05, chh * .62); ctx.lineTo(cw * .16, chh * .38); ctx.lineTo(cw * .3, chh * .62); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  for (let i = 0; i < 4; i++) dot(cw * (.13 + i * .03), chh * (.56 - i * .04), fs(.5), GREY, a);
  // her gnarled trees
  ctx.globalAlpha = a; ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .88, chh * .62); ctx.quadraticCurveTo(cw * .84, chh * .48, cw * .9, chh * .38);
  ctx.moveTo(cw * .87, chh * .5); ctx.quadraticCurveTo(cw * .92, chh * .44, cw * .96, chh * .44); ctx.stroke(); ctx.globalAlpha = 1;
  text('HIS PEBBLES', cw * .17, chh * .32, { size: 2.6, align: 'center', fill: GREY, a });
  text('HER TREES', cw * .89, chh * .32, { size: 2.6, align: 'center', fill: GREEN, a });
  chip('TALKING UNTIL FOUR A.M.', fs(3), fs(4.5), { size: 3, a });
}
function sPhone(P) {
  const a = win(P, at('phone', 0), at('phone', .25), at('leftbehind', 0), at('leftbehind', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  // greenhouse phone ringing
  const ringp = ramp(P, at('phone', .15), at('phone', .5));
  const px = cw * .5, py = chh * .42;
  ctx.globalAlpha = a; ctx.fillStyle = '#22303c'; ctx.fillRect(px - fs(3), py - fs(2.4), fs(6), fs(4.8)); ctx.globalAlpha = 1;
  dot(px, py, fs(1.4), RED, a * (.4 + .6 * ringp));
  ring(px, py, fs(3 + 2 * ringp), RED, 2, a * (1 - ringp) * .8);
  ring(px, py, fs(4.5 + 2 * ringp), RED, 2, a * (1 - ringp) * .5);
  figure(cw * .3, chh * .8, fs(2.6), PALE, a);
  // his silent wave goodbye
  const wave = ramp(P, at('phone', .4), at('phone', .8));
  figure(cw * (.68 + .06 * wave), chh * .8, fs(2.8), AMBER, a * (1 - wave * .6));
  text('THE SPELL BREAKS', cw / 2, chh * .18, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  chip('JOSEPH CALLS FROM OREGON', fs(3), fs(4.5), { size: 3, a });
}
function sLeftbehind(P) {
  const a = ramp(P, at('leftbehind', 0), at('leftbehind', .3)); if (a <= 0) return;
  bg('#131a26', DEEP);
  // pre-dawn light
  const dawn = ramp(P, at('leftbehind', .15), at('leftbehind', .8));
  dot(cw * .82, chh * (.5 - .22 * dawn), fs(2.8), AMBER, a * (.3 + .6 * dawn));
  house(cw * .14, chh * .4, cw * .3, chh * .34, a, '#22303c');
  // the Gibson left leaning by the door
  guitar(cw * .5, chh * .66, fs(3.4), a, '#8a5a2e');
  // fading motorcycle in the distance
  const ride = ramp(P, at('leftbehind', .2), at('leftbehind', .9));
  const mx = cw * (.6 + .3 * ride);
  ring(mx, chh * .8, fs(1.2), GREY, 2, a * (1 - ride * .7));
  ring(mx + fs(3.2), chh * .8, fs(1.2), GREY, 2, a * (1 - ride * .7));
  text('HE WILL BE BACK FOR THE GUITAR', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#e8e2d0', a });
}

scrollStory(P => {
  sRing(P); sAround(P); sBarn(P); sArrived(P); sPool(P); sGuitar(P);
  sSplash(P); sCounts(P); sKnocked(P); sVisions(P); sPhone(P); sLeftbehind(P);
  paperTop(.6);
});
