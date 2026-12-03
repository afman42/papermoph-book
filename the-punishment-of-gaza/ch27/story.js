/* story.js — The Punishment of Gaza, column 26 "My Hero of the Gaza War": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#160f0d', OLIVE = '#6b7c4a', TERRA = '#8a3b2e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function pgBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function pgFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function pgBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgSmoke(x, y, r, a) {
  dot(x, y, r, '#5a5148', a * .8); dot(x + r * .8, y - r * .5, r * .7, '#5a5148', a * .55); dot(x - r * .8, y - r * .4, r * .6, '#5a5148', a * .45);
}
function pgFish(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.quadraticCurveTo(x, y - s * .6, x + s * .8, y); ctx.quadraticCurveTo(x, y + s * .6, x - s, y);
  ctx.moveTo(x + s * .8, y); ctx.lineTo(x + s * 1.3, y - s * .5); ctx.lineTo(x + s * 1.3, y + s * .5); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  dot(x - s * .6, y - s * .1, s * .1, DEEP, a);
}
function pgTower(x, y, h, a) {
  pgLine(x, y, x, y - h, PALE, a, 3);
  pgLine(x - fs(1.2), y - h * .6, x + fs(1.2), y - h * .6, PALE, a, 2);
  pgLine(x - fs(.8), y - h * .8, x + fs(.8), y - h * .8, PALE, a, 2);
  dot(x, y - h, fs(.6), RED, a);
}

function sHero(P) {
  const a = win(P, at('hero', 0), at('hero', .25), at('only', 0), at('only', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  // the sea at Acre, a restaurant table, a fish
  pgBox(0, chh * .62, cw, chh * .38, SKYBLUE, a * .55);
  const swim = ramp(P, at('hero', .15), at('hero', .9));
  pgFish(cw * (.15 + .55 * swim), chh * .74, fs(2.6), OLIVE, a);
  pgFish(cw * (.7 - .3 * swim), chh * .84, fs(1.8), TERRA, a * .9);
  // a table with a plated fish
  const tx = cw * .5, ty = chh * .5;
  pgBox(tx - cw * .16, ty, cw * .32, fs(1), '#8a6f4d', a);
  pgLine(tx - cw * .12, ty + fs(1), tx - cw * .12, ty + chh * .1, '#8a6f4d', a, 3);
  pgLine(tx + cw * .12, ty + fs(1), tx + cw * .12, ty + chh * .1, '#8a6f4d', a, 3);
  ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.beginPath();
  ctx.ellipse(tx, ty - fs(.6), cw * .11, fs(1.4), 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgFish(tx, ty - fs(.7), fs(1.8), STONE, a);
  text('THE BEST FISH IN THE WORLD', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('URI BURRI · ACRE', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('MY WAR HERO', fs(3), fs(4.5), { size: 3, a });
}
function sOnly(P) {
  const a = win(P, at('only', 0), at('only', .25), at('blackout', 0), at('blackout', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  // a dark Gaza skyline, one lit window with a camera light
  for (let i = 0; i < 5; i++) {
    const x = cw * (.08 + i * .18), h = chh * (.24 + (i % 3) * .06);
    pgBox(x, chh * .82 - h, cw * .13, h, '#333a43', a);
  }
  const bx = cw * .44, by = chh * .82 - chh * .3;
  pgBox(bx + cw * .03, by + fs(2), fs(2.2), fs(2.2), '#e8b34b', a);
  const beam = ramp(P, at('only', .25), at('only', .8));
  ring(bx + cw * .065, by + fs(3), fs(3 + 3 * beam), '#e8b34b', 2, a * beam * .8);
  pgFigure(bx + cw * .065, by + fs(2), fs(1.8), PALE, a);
  text('THE ONLY FOREIGN CORRESPONDENT', cw / 2, chh * .18, { size: 2.7, align: 'center', fill: PALE, a });
  text('GAZA, CLOSED TO THE MEDIA', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('AL JAZEERA ENGLISH', fs(3), fs(4.5), { size: 3, a });
}
function sBlackout(P) {
  const a = win(P, at('blackout', 0), at('blackout', .25), at('tune', 0), at('tune', .25)); if (a <= 0) return;
  pgBg(PALE, SAND);
  // a row of TV screens, all dark but one
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('blackout', .15 + i * .12), at('blackout', .32 + i * .12)); if (t <= 0) continue;
    const x = cw * (.1 + i * .21), y = chh * .36;
    pgBox(x, y, cw * .17, chh * .26, DEEP, a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(x, y, cw * .17, chh * .26); ctx.globalAlpha = 1;
    if (i === 2) {
      pgBox(x + fs(1.2), y + fs(1.2), cw * .17 - fs(2.4), chh * .26 - fs(2.4), SKYBLUE, a * t * .85);
      pgFigure(x + cw * .085, y + chh * .19, fs(1.6), PALE, a * t);
    }
  }
  text('THE ISRAELI STATIONS: BLACKOUT', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('ONE CHANNEL SHOWS THE WAR', cw / 2, chh * .9, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('STOPPED CHANGING CHANNELS', fs(3), fs(4.5), { size: 3, a });
}
function sTune(P) {
  const a = win(P, at('tune', 0), at('tune', .25), at('roof', 0), at('roof', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  // speech bubbles of official words, one screen showing the real picture
  const words = ['HEROIC TALES', 'WHITEWASHED WORDS', 'HALF-TRUTHS'];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('tune', .15 + i * .14), at('tune', .32 + i * .14)); if (t <= 0) continue;
    const x = cw * (.1 + i * .28), y = chh * .3;
    pgBox(x, y, cw * .22, chh * .12, '#ffffff', a * t);
    text(words[i], x + cw * .11, y + chh * .075, { size: 2, align: 'center', fill: STONE, a: a * t });
  }
  const sx = cw * .28, sy = chh * .54;
  pgBox(sx, sy, cw * .44, chh * .28, DEEP, a);
  pgBox(sx + fs(1.2), sy + fs(1.2), cw * .44 - fs(2.4), chh * .28 - fs(2.4), '#333a43', a);
  pgSmoke(sx + cw * .2, sy + chh * .12, fs(2), a);
  pgFigure(sx + cw * .32, sy + chh * .22, fs(1.5), PALE, a);
  text('WHO WANTS TO KNOW WHAT IS HAPPENING?', cw / 2, chh * .16, { size: 2.6, align: 'center', fill: '#3a3a32', a });
  text('TUNE IN', cw / 2, chh * .94, { size: 3, align: 'center', fill: TERRA, a });
  chip('REALITY IS HARDER', fs(3), fs(4.5), { size: 3, a });
}
function sRoof(P) {
  const a = win(P, at('roof', 0), at('roof', .25), at('twentynine', 0), at('twentynine', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  // rooftop: a correspondent in helmet and vest, planes overhead, a distant blast
  const ry = chh * .7;
  pgBox(0, ry, cw, chh * .3, '#333a43', a);
  pgBox(cw * .62, ry - chh * .06, cw * .1, chh * .06, '#4a5058', a);
  const fly = ramp(P, at('roof', .1), at('roof', .95));
  const px = cw * (.05 + .9 * fly), py = chh * .2;
  pgLine(px - fs(3), py, px + fs(3), py, PALE, a, 2.5);
  pgLine(px, py - fs(1), px + fs(1.5), py + fs(1), PALE, a, 2);
  const blast = ramp(P, at('roof', .45), at('roof', .85));
  dot(cw * .8, chh * .62, fs(2.5) * blast, '#e8b34b', a * blast);
  pgSmoke(cw * .8, chh * .56, fs(2.4) * blast, a * blast);
  // the correspondent, crouching slightly at the blast
  const duck = ramp(P, at('roof', .5), at('roof', .6)) - ramp(P, at('roof', .75), at('roof', .9));
  pgFigure(cw * .4, ry + duck * fs(1.4), fs(3), PALE, a);
  ctx.globalAlpha = a; ctx.fillStyle = SKYBLUE; ctx.beginPath();
  ctx.arc(cw * .4, ry + duck * fs(1.4) - fs(4.8), fs(1.5), Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
  pgBox(cw * .4 - fs(1.1), ry + duck * fs(1.4) - fs(3.2), fs(2.2), fs(2.6), '#e8b34b', a);
  text('HELMET AND VEST, RESTRAINED TONES', cw / 2, chh * .1, { size: 2.7, align: 'center', fill: PALE, a });
  text('BROADCASTING FROM THE ROOF', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('NOON AND NIGHT', fs(3), fs(4.5), { size: 3, a });
}
function sTwentynine(P) {
  const a = win(P, at('twentynine', 0), at('twentynine', .25), at('fear', 0), at('fear', .25)); if (a <= 0) return;
  pgBg('#cfe0ea', SAND);
  // a broadcast tower whose signal reaches everywhere but one place
  const tx = cw * .5, ty = chh * .82;
  pgTower(tx, ty, chh * .5, a);
  const wave = ramp(P, at('twentynine', .15), at('twentynine', .95));
  for (let i = 1; i <= 3; i++) {
    ring(tx, ty - chh * .5, fs(3 * i * wave), SKYBLUE, 2, a * (1 - i * .25));
  }
  for (let i = 0; i < 6; i++) {
    const x = cw * (.12 + i * .15);
    dot(x, chh * .5 - (i % 2) * chh * .1, fs(1.1), i === 4 ? STONE : OLIVE, a * (i === 4 ? .45 : 1));
  }
  text('X', cw * .72, chh * .42, { size: 3.4, align: 'center', fill: RED, a });
  text('TWENTY-NINE, ALREADY TWO WARS', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('EVERYWHERE EXCEPT THE UNITED STATES', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE UNSEEN IMAGES', fs(3), fs(4.5), { size: 3, a });
}
function sFear(P) {
  const a = win(P, at('fear', 0), at('fear', .25), at('visit', 0), at('visit', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  // the bombed neighboring media center, the correspondent coming down
  const bx = cw * .6, by = chh * .78;
  const fall = ramp(P, at('fear', .2), at('fear', .65));
  pgBox(bx, by - chh * .4 * (1 - fall * .45), cw * .26, chh * .4 * (1 - fall * .45), '#4a5058', a);
  pgSmoke(bx + cw * .13, by - chh * .44 * (1 - fall * .45), fs(2.6), a * fall);
  dot(bx + cw * .13, by - chh * .1, fs(2) * fall, '#e8b34b', a * fall);
  // his own building, a figure descending the stairs
  pgBox(cw * .14, chh * .3, cw * .24, chh * .48, '#333a43', a);
  const down = ramp(P, at('fear', .3), at('fear', .9));
  pgFigure(cw * (.18 + .14 * down), chh * (.42 + .3 * down), fs(2), PALE, a);
  text('THE NEIGHBORING MEDIA CENTER, BOMBED', cw / 2, chh * .16, { size: 2.6, align: 'center', fill: PALE, a });
  text('"MY OBLIGATION IS GREATER THAN THE FEAR"', cw / 2, chh * .93, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('HE CAME DOWN ON FRIDAY', fs(3), fs(4.5), { size: 3, a });
}
function sVisit(P) {
  const a = win(P, at('visit', 0), at('visit', .25), at('dinner', 0), at('dinner', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  dot(cw * .82, chh * .2, fs(3), '#e8b34b', a);
  // an open door, a road, friends waving
  const dx = cw * .42, dy = chh * .38;
  pgBox(dx, dy, cw * .16, chh * .4, PALE, a);
  const open = ramp(P, at('visit', .2), at('visit', .7));
  pgBox(dx + cw * .16 * open * .6, dy, cw * .16 * (1 - open * .6), chh * .4, TERRA, a);
  pgFigure(cw * .3, chh * .82, fs(2.2), OLIVE, a);
  pgFigure(cw * .66, chh * .82, fs(2.2), TERRA, a);
  pgLine(cw * .66, chh * .68, cw * .7, chh * .6, TERRA, a, 2.5);
  pgBox(0, chh * .82, cw, chh * .18, OLIVE, a * .3);
  text('NOT A BAD WORD ABOUT ISRAEL', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('HE WOULD GLADLY RETURN', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('HE HAS FRIENDS HERE', fs(3), fs(4.5), { size: 3, a });
}
function sDinner(P) {
  const a = ramp(P, at('dinner', 0), at('dinner', .3)); if (a <= 0) return;
  pgBg('#f7ecd2', '#e9d9bd');
  // a restaurant table for two, a clock at six
  const tx = cw * .5, ty = chh * .56;
  pgBox(tx - cw * .2, ty, cw * .4, fs(1.2), '#8a6f4d', a);
  pgLine(tx - cw * .16, ty + fs(1.2), tx - cw * .16, ty + chh * .14, '#8a6f4d', a, 3);
  pgLine(tx + cw * .16, ty + fs(1.2), tx + cw * .16, ty + chh * .14, '#8a6f4d', a, 3);
  ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.beginPath();
  ctx.ellipse(tx - cw * .09, ty - fs(.7), cw * .07, fs(1.2), 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(tx + cw * .09, ty - fs(.7), cw * .07, fs(1.2), 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
  pgFish(tx - cw * .09, ty - fs(.8), fs(1.3), STONE, a);
  pgFish(tx + cw * .09, ty - fs(.8), fs(1.3), STONE, a);
  pgFigure(tx - cw * .3, ty + chh * .14, fs(2.4), TERRA, a);
  pgFigure(tx + cw * .3, ty + chh * .14, fs(2.4), OLIVE, a);
  // a clock showing six o'clock
  const cx = cw * .82, cy = chh * .24;
  ring(cx, cy, fs(2.8), DEEP, 2.5, a);
  pgLine(cx, cy, cx, cy + fs(2), DEEP, a, 2.5);
  pgLine(cx, cy, cx + fs(1.4), cy - fs(1.4), DEEP, a, 2);
  text('A DINNER DATE, 6 P.M.', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('AFTER THE WAR', cw / 2, chh * .95, { size: 2.9, align: 'center', fill: TERRA, a });
  chip('AT HIS FAVORITE RESTAURANT', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sHero(P); sOnly(P); sBlackout(P); sTune(P); sRoof(P);
  sTwentynine(P); sFear(P); sVisit(P); sDinner(P);
  paperTop(.6);
});
