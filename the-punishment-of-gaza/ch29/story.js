/* story.js — The Punishment of Gaza, column 28 "Child's Play": one scene per step, drawn from P alone. */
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
function pgHouse(x, y, w, h, col, a) {
  pgBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function pgLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function pgSmoke(x, y, r, a) {
  dot(x, y, r, '#5a5148', a * .8); dot(x + r * .8, y - r * .5, r * .7, '#5a5148', a * .55); dot(x - r * .8, y - r * .4, r * .6, '#5a5148', a * .45);
}
function pgChild(x, y, s, col, a) {
  dot(x, y - s * 1.3, s * .5, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .3, y - s * .8, s * .6, s * 1.1); ctx.globalAlpha = 1;
}
function pgJet(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s, y); ctx.lineTo(x + s * .4, y - s * .25); ctx.lineTo(x + s, y); ctx.lineTo(x + s * .4, y + s * .25); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .3, y); ctx.lineTo(x - s * .6, y - s * .5); ctx.lineTo(x - s * .1, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sDeluxe(P) {
  const a = win(P, at('deluxe', 0), at('deluxe', .25), at('third', 0), at('third', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  // jets on unimpeded practice runs over a quiet skyline
  const fly = ramp(P, at('deluxe', .1), at('deluxe', .95));
  pgJet(cw * (.1 + .8 * fly), chh * .22, fs(3), PALE, a);
  pgJet(cw * (.9 - .7 * fly), chh * .34, fs(2.2), PALE, a * .8);
  const drop = ramp(P, at('deluxe', .45), at('deluxe', .85));
  dot(cw * (.1 + .8 * fly) - fs(2), chh * (.3 + .35 * drop), fs(.9), '#e8b34b', a * drop);
  for (let i = 0; i < 5; i++) pgHouse(cw * (.08 + i * .19), chh * .74, cw * .13, chh * .15, '#3a4149', a);
  pgSmoke(cw * .5, chh * .62, fs(2.6), a * drop);
  text('WAR DELUXE', cw / 2, chh * .12, { size: 3.2, align: 'center', fill: PALE, a });
  text('PRACTICE RUNS, UNIMPEDED', cw / 2, chh * .95, { size: 2.7, align: 'center', fill: '#e8b34b', a });
  chip('JANUARY 15, 2009', fs(3), fs(4.5), { size: 3, a });
}
function sThird(P) {
  const a = win(P, at('third', 0), at('third', .25), at('wounded', 0), at('wounded', .25)); if (a <= 0) return;
  pgBg('#2b211c', DEEP);
  // three figures; the child in front fades out
  const fade = ramp(P, at('third', .3), at('third', .9));
  pgFigure(cw * .3, chh * .8, fs(3.4), PALE, a);
  pgFigure(cw * .7, chh * .8, fs(3.4), PALE, a);
  pgChild(cw * .5, chh * .8, fs(3), RED, a * (1 - fade * .85));
  // a pie of thirds
  const cx = cw * .5, cy = chh * .34;
  ctx.globalAlpha = a; ctx.fillStyle = STONE; ctx.beginPath();
  ctx.moveTo(cx, cy); ctx.arc(cx, cy, fs(4.2), -Math.PI / 2, Math.PI / 6); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = RED; ctx.beginPath();
  ctx.moveTo(cx, cy); ctx.arc(cx, cy, fs(4.2), Math.PI / 6, Math.PI * 5 / 6); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = STONE; ctx.beginPath();
  ctx.moveTo(cx, cy); ctx.arc(cx, cy, fs(4.2), Math.PI * 5 / 6, Math.PI * 3 / 2); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  text('A THIRD OF THE DEAD ARE CHILDREN', cw / 2, chh * .14, { size: 2.6, align: 'center', fill: PALE, a });
  text('311 · 270 · OF 1,000 KILLED', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('CHILD\'S PLAY', fs(3), fs(4.5), { size: 3, a });
}
function sWounded(P) {
  const a = win(P, at('wounded', 0), at('wounded', .25), at('shifa', 0), at('shifa', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  // hospital beds in rows, small figures in many
  for (let i = 0; i < 8; i++) {
    const t = ramp(P, at('wounded', .15 + i * .08), at('wounded', .32 + i * .08)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 4) * .21), y = chh * (.44 + Math.floor(i / 4) * .24);
    pgBox(x, y, cw * .16, fs(1.2), '#ffffff', a * t);
    pgBox(x, y - fs(1.6), cw * .16, fs(1.6), SKYBLUE, a * t * .7);
    pgLine(x, y + fs(1.2), x, y + fs(3.4), STONE, a * t, 2);
    pgLine(x + cw * .16, y + fs(1.2), x + cw * .16, y + fs(3.4), STONE, a * t, 2);
    if (i % 3 !== 2) pgChild(x + cw * .08, y - fs(.4), fs(1.1), TERRA, a * t);
  }
  text('1,550 OF 4,500 WOUNDED ARE CHILDREN', cw / 2, chh * .18, { size: 2.5, align: 'center', fill: '#3a3a32', a });
  text('CHILD DEATHS TRIPLED SINCE THE GROUND OP', cw / 2, chh * .93, { size: 2.4, align: 'center', fill: TERRA, a });
  chip('THE UN FIGURES', fs(3), fs(4.5), { size: 3, a });
}
function sShifa(P) {
  const a = win(P, at('shifa', 0), at('shifa', .25), at('half', 0), at('half', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  // a hospital block, windows lit, a candle inside
  const bx = cw * .24, by = chh * .34;
  pgBox(bx, by, cw * .52, chh * .44, '#333a43', a);
  pgBox(bx + cw * .21, by - chh * .06, cw * .1, chh * .06, RED, a);
  for (let i = 0; i < 6; i++) {
    const t = ramp(P, at('shifa', .2 + i * .09), at('shifa', .36 + i * .09)); if (t <= 0) continue;
    pgBox(bx + cw * (.06 + (i % 3) * .16), by + chh * (.08 + Math.floor(i / 3) * .18), cw * .09, chh * .1, '#e8b34b', a * t * .85);
  }
  pgFigure(bx + cw * .2, by + chh * .52, fs(1.6), PALE, a);
  pgChild(bx + cw * .3, by + chh * .52, fs(1.6), PALE, a);
  text('THE PICTURES FROM SHIFA HOSPITAL', cw / 2, chh * .16, { size: 2.7, align: 'center', fill: PALE, a });
  text('BURNED · BLEEDING · DYING CHILDREN', cw / 2, chh * .94, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('NOT SEEN IN RECENT MEMORY', fs(3), fs(4.5), { size: 3, a });
}
function sHalf(P) {
  const a = win(P, at('half', 0), at('half', .25), at('intend', 0), at('intend', .25)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  // a crowd: half of them small
  for (let i = 0; i < 14; i++) {
    const t = ramp(P, at('half', .12 + i * .05), at('half', .27 + i * .05)); if (t <= 0) continue;
    const x = cw * (.07 + i * .065), y = chh * (.8 - (i % 3) * fs(.8));
    if (i % 2 === 0) pgChild(x, y, fs(1.9), i % 4 === 0 ? TERRA : OLIVE, a * t);
    else pgFigure(x, y, fs(2.3), STONE, a * t);
  }
  pgHouse(cw * .38, chh * .3, cw * .24, chh * .2, PALE, a);
  text('ABOUT HALF ARE UNDER FIFTEEN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('WAR HERE IS WAR ON CHILDREN', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('SO BLESSED WITH CHILDREN', fs(3), fs(4.5), { size: 3, a });
}
function sIntend(P) {
  const a = win(P, at('intend', 0), at('intend', .25), at('blame', 0), at('blame', .25)); if (a <= 0) return;
  pgBg('#232a33', DEEP);
  // a pilot's crosshair that does not turn away
  const cx = cw * .5, cy = chh * .5;
  const lock = ramp(P, at('intend', .2), at('intend', .85));
  ring(cx, cy, fs(6), PALE, 2.5, a);
  pgLine(cx - fs(8), cy, cx - fs(3), cy, PALE, a, 2);
  pgLine(cx + fs(3), cy, cx + fs(8), cy, PALE, a, 2);
  pgLine(cx, cy - fs(8), cx, cy - fs(3), PALE, a, 2);
  pgLine(cx, cy + fs(3), cx, cy + fs(8), PALE, a, 2);
  pgChild(cx, cy + fs(2), fs(1.8), RED, a * lock);
  text('952 CHILDREN KILLED SINCE MAY 2000', cw / 2, chh * .14, { size: 2.7, align: 'center', fill: PALE, a });
  text('NOT INTENDING NOT TO KILL', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('NO PILOT INTENDS TO KILL CHILDREN', fs(3), fs(4.5), { size: 3, a });
}
function sBlame(P) {
  const a = win(P, at('blame', 0), at('blame', .25), at('shields', 0), at('shields', .25)); if (a <= 0) return;
  pgBg('#efe6d0', SAND);
  // pointing fingers from a studio; a photograph that answers back
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('blame', .15 + i * .14), at('blame', .32 + i * .14)); if (t <= 0) continue;
    const x = cw * (.14 + i * .12), y = chh * .62;
    pgFigure(x, y, fs(2.2), STONE, a * t);
    pgLine(x + fs(1), y - fs(2.5), x + fs(3.5), y - fs(3.2), STONE, a * t, 2.5);
  }
  const px = cw * .58, py = chh * .3;
  pgBox(px, py, cw * .3, chh * .36, '#ffffff', a);
  pgBox(px + fs(1.2), py + fs(1.2), cw * .3 - fs(2.4), chh * .36 - fs(2.4), DEEP, a);
  pgChild(px + cw * .15, py + chh * .27, fs(2), PALE, a);
  pgSmoke(px + cw * .08, py + chh * .1, fs(1.8), a);
  text('BLAME HAMAS?', cw / 2, chh * .16, { size: 3.2, align: 'center', fill: '#3a3a32', a });
  text('NO REASONABLE PERSON WILL BUY IT', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('IN LIGHT OF THE PICTURES', fs(3), fs(4.5), { size: 3, a });
}
function sShields(P) {
  const a = win(P, at('shields', 0), at('shields', .25), at('memory', 0), at('memory', .25)); if (a <= 0) return;
  pgBg('#2b211c', DEEP);
  // an apartment building hit; a family inside
  const bx = cw * .3, by = chh * .3;
  const fall = ramp(P, at('shields', .25), at('shields', .8));
  pgBox(bx, by, cw * .4, chh * .52, '#4a4038', a);
  for (let i = 0; i < 6; i++) {
    pgBox(bx + cw * (.05 + (i % 3) * .12), by + chh * (.07 + Math.floor(i / 3) * .16), cw * .08, chh * .1, i === 4 ? '#e8b34b' : DEEP, a);
  }
  pgSmoke(bx + cw * .2, by - chh * .05, fs(3), a * fall);
  dot(bx + cw * .2, by + chh * .24, fs(2.4) * fall, '#e8b34b', a * fall);
  pgFigure(bx + cw * .16, by + chh * .46, fs(1.4), PALE, a);
  pgChild(bx + cw * .24, by + chh * .46, fs(1.4), PALE, a);
  text('NOT HUMAN SHIELDS', cw / 2, chh * .15, { size: 3.1, align: 'center', fill: PALE, a });
  text('THE BLOOD IS ON OUR HANDS', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: '#e8b34b', a });
  chip('BOMBED WITH THEIR FAMILIES', fs(3), fs(4.5), { size: 3, a });
}
function sMemory(P) {
  const a = win(P, at('memory', 0), at('memory', .25), at('nursery', 0), at('nursery', .25)); if (a <= 0) return;
  pgBg('#e9dfc8', SAND);
  // a film strip: children growing into fighters
  const fx = cw * .08, fy = chh * .34, fw = cw * .84, fh = chh * .32;
  pgBox(fx, fy, fw, fh, DEEP, a);
  for (let i = 0; i < 12; i++) {
    pgBox(fx + fs(1) + i * (fw - fs(2)) / 12, fy + fs(.8), fs(1.6), fs(1.6), PALE, a * .8);
    pgBox(fx + fs(1) + i * (fw - fs(2)) / 12, fy + fh - fs(2.4), fs(1.6), fs(1.6), PALE, a * .8);
  }
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('memory', .2 + i * .14), at('memory', .38 + i * .14)); if (t <= 0) continue;
    const x = fx + fw * (.16 + i * .23), y = fy + fh * .78;
    pgFigure(x, y, fs(1.6 + i * .5), i < 2 ? OLIVE : TERRA, a * t);
    if (i >= 2) pgLine(x, y - fs(2.2), x + fs(2), y - fs(3), DEEP, a * t, 2.5);
  }
  text('ARNA\'S CHILDREN', cw / 2, chh * .18, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('WILL NOT EASILY FORGIVE', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THEY WILL REMEMBER', fs(3), fs(4.5), { size: 3, a });
}
function sNursery(P) {
  const a = ramp(P, at('nursery', 0), at('nursery', .3)); if (a <= 0) return;
  pgBg('#f2e3c2', SAND);
  // a child's drawing: a school bus, a missile, stick figures
  const dx = cw * .14, dy = chh * .26, dw = cw * .72, dh = chh * .52;
  pgBox(dx, dy, dw, dh, '#ffffff', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(dx, dy, dw, dh); ctx.globalAlpha = 1;
  const draw = ramp(P, at('nursery', .2), at('nursery', .9));
  // the bus
  const bx = dx + dw * .18, by = dy + dh * .5;
  pgBox(bx, by, dw * .4 * draw, dh * .26, '#e8b34b', a);
  dot(bx + dw * .08, by + dh * .28, fs(1.3), DEEP, a * draw);
  dot(bx + dw * .32 * draw, by + dh * .28, fs(1.3), DEEP, a * draw);
  for (let i = 0; i < 3; i++) pgBox(bx + fs(1.2) + i * fs(3.4) * draw, by + fs(1.2), fs(2.6), fs(2.2), SKYBLUE, a * draw);
  // the missile
  const mx = dx + dw * .78, my = dy + dh * .14;
  pgLine(mx, my, mx - dw * .2 * draw, my + dh * .3 * draw, RED, a * draw, 3);
  dot(mx - dw * .22 * draw, my + dh * .33 * draw, fs(1.8) * draw, RED, a * draw);
  // children stick figures
  for (let i = 0; i < 3; i++) pgChild(dx + dw * (.7 + i * .09), dy + dh * .88, fs(1.5), OLIVE, a * draw);
  text('BEIT LAHIA · NOVEMBER 2006', cw / 2, chh * .14, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('WHAT THE CHILDREN DREW', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('THE INDIRA GANDHI NURSERY SCHOOL', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sDeluxe(P); sThird(P); sWounded(P); sShifa(P); sHalf(P);
  sIntend(P); sBlame(P); sShields(P); sMemory(P); sNursery(P);
  paperTop(.6);
});
