/* story.js — Defying Gravity, chapter 17 "A Great Disappointment": one scene per step, drawn from P alone. */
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
function labBench(x, y, w, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(x, y, w, chh * .03);
  ctx.fillRect(x + w * .06, y, cw * .015, chh * .16); ctx.fillRect(x + w * .88, y, cw * .015, chh * .16); ctx.globalAlpha = 1;
  dot(x + w * .3, y - fs(1), fs(.8), GLOW, a);
  dot(x + w * .55, y - fs(1.3), fs(.6), AMBER, a);
  dot(x + w * .75, y - fs(.9), fs(.7), GREEN, a);
}
function church(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#3a4250'; ctx.fillRect(x, y, w, h);
  ctx.beginPath(); ctx.moveTo(x - w * .06, y); ctx.lineTo(x + w / 2, y - h * .4); ctx.lineTo(x + w * 1.06, y); ctx.closePath(); ctx.fill();
  ctx.fillRect(x + w * .42, y - h * .75, w * .16, h * .4); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x + w / 2, y - h * .92); ctx.lineTo(x + w / 2, y - h * .72);
  ctx.moveTo(x + w * .42, y - h * .84); ctx.lineTo(x + w * .58, y - h * .84); ctx.stroke(); ctx.globalAlpha = 1;
}

function sSecret(P) {
  const a = win(P, at('secret', 0), at('secret', .25), at('suitable', 0), at('suitable', .25)); if (a <= 0) return;
  bg('#0d1624', DEEP);
  // a shaded grove, away from wagging tongues
  ctx.globalAlpha = a; ctx.fillStyle = '#22392b';
  ctx.beginPath(); ctx.arc(cw * .3, chh * .4, fs(6), 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(cw * .72, chh * .36, fs(5), 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  figure(cw * .46, chh * .8, fs(2.8), GLOW, a);
  figure(cw * .55, chh * .8, fs(2.5), PALE, a);
  // wagging tongues kept at a distance
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('secret', .25 + i * .15), at('secret', .4 + i * .15)); if (t <= 0) continue;
    text('?', cw * (.08 + i * .05), chh * (.2 + i * .06), { size: 3, align: 'center', fill: GREY, a: a * t * .8 });
  }
  text('MORE THAN A YEAR, KEPT TO THEMSELVES', cw / 2, chh * .9, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  chip('A SHARED SECRET', fs(3), fs(4.5), { size: 3, a });
}
function sSuitable(P) {
  const a = win(P, at('suitable', 0), at('suitable', .25), at('cornelia', 0), at('cornelia', .25)); if (a <= 0) return;
  bg('#181c2c', DEEP);
  church(cw * .38, chh * .42, cw * .24, chh * .3, a);
  // 600 guests imagined
  const r = rng(19);
  const grow = ramp(P, at('suitable', .2), at('suitable', .85));
  for (let i = 0; i < 40; i++) {
    if (i / 40 > grow) continue;
    dot(cw * (.08 + r() * .84), chh * (.78 + r() * .14), fs(.5), GREY, a * .8);
  }
  figure(cw * .5, chh * .74, fs(2.6), AMBER, a);
  text('A "SUITABLE" BRIDE, ALREADY CHOSEN', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
  text('MISS CORNELIA SMITH', cw / 2, chh * .25, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('MAME\'S PLAN: A BIG CHURCH WEDDING', fs(3), fs(4.5), { size: 3, a });
}
function sCornelia(P) {
  const a = win(P, at('cornelia', 0), at('cornelia', .25), at('upside', 0), at('upside', .25)); if (a <= 0) return;
  bg('#141a28', DEEP);
  // a society portrait fading
  const fade = 1 - ramp(P, at('cornelia', .3), at('cornelia', .9));
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3;
  ctx.strokeRect(cw * .38, chh * .2, cw * .24, chh * .4); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .56, fs(2.6), AMBER, a * (.3 + .7 * fade));
  text('THE FOREGONE CONCLUSION', cw / 2, chh * .72, { size: 2.9, align: 'center', fill: GREY, a: a * fade });
  text('LET GO — IF A BIT RELUCTANTLY', cw / 2, chh * .82, { size: 2.9, align: 'center', fill: '#e8e2d0', a: a * (1 - fade) });
  chip('ONLY ONE NOT GETTING WITH THE PROGRAM', fs(3), fs(4.5), { size: 3, a });
}
function sUpside(P) {
  const a = win(P, at('upside', 0), at('upside', .25), at('lab', 0), at('lab', .25)); if (a <= 0) return;
  bg('#101c26', DEEP);
  // a tidy world flipped upside down
  const flip = ramp(P, at('upside', .25), at('upside', .75));
  const hx = cw * .5, hy = chh * .55;
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.PI * flip);
  ctx.globalAlpha = a; ctx.fillStyle = '#3a4250'; ctx.fillRect(-fs(4), -fs(3), fs(8), fs(6));
  ctx.beginPath(); ctx.moveTo(-fs(4.6), -fs(3)); ctx.lineTo(0, -fs(5.6)); ctx.lineTo(fs(4.6), -fs(3)); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.restore();
  text('LIFE WITH TOWNSEND WOULD HAVE', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('TURNED HER WORLD "UPSIDE DOWN"', cw / 2, chh * .27, { size: 2.9, align: 'center', fill: GLOW, a });
  chip('JUST AS WELL, SAID JOSEPHINE', fs(3), fs(4.5), { size: 3, a });
}
function sLab(P) {
  const a = win(P, at('lab', 0), at('lab', .25), at('secretary', 0), at('secretary', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  // office block with a laboratory corner
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3a44'; ctx.fillRect(cw * .12, chh * .24, cw * .76, chh * .5); ctx.globalAlpha = 1;
  for (let i = 0; i < 5; i++) {
    ctx.globalAlpha = a * .5; ctx.fillStyle = '#39424d'; ctx.fillRect(cw * (.16 + i * .15), chh * .3, cw * .09, chh * .1); ctx.globalAlpha = 1;
  }
  labBench(cw * .55, chh * .58, cw * .28, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.strokeRect(cw * .52, chh * .48, cw * .34, chh * .24); ctx.globalAlpha = 1;
  text('L.K. BROWN LABORATORIES', cw / 2, chh * .16, { size: 3.1, align: 'center', fill: '#e8e2d0', a });
  text('FUNDED BY HIS FATHER\'S LARGESSE', cw / 2, chh * .86, { size: 2.8, align: 'center', fill: GREY, a });
  chip('A CORNER OF THE OFFICES', fs(3), fs(4.5), { size: 3, a });
}
function sSecretary(P) {
  const a = win(P, at('secretary', 0), at('secretary', .25), at('letter', 0), at('letter', .25)); if (a <= 0) return;
  bg('#1a1416', DEEP);
  // purse-strings held tight
  const px = cw * .5, py = chh * .46;
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.beginPath();
  ctx.ellipse(px, py, fs(4.4), fs(3.6), 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(px - fs(2.4), py - fs(3)); ctx.quadraticCurveTo(px, py - fs(5.4), px + fs(2.4), py - fs(3)); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .26, chh * .82, fs(3), RED, a);
  figure(cw * .74, chh * .82, fs(2.8), GLOW, a);
  text('GRACE REDMAN, KEEPER OF THE PURSE-STRINGS', cw / 2, chh * .16, { size: 2.8, align: 'center', fill: '#e8e2d0', a });
  text('"UTTER NONSENSE"', cw / 2, chh * .92, { size: 3, align: 'center', fill: RED, a });
  chip('MADE TO BEG FOR FUNDS', fs(3), fs(4.5), { size: 3, a });
}
function sLetter(P) {
  const a = win(P, at('letter', 0), at('letter', .25), at('heir', 0), at('heir', .25)); if (a <= 0) return;
  bg('#181c2a', DEEP);
  // the typewritten letter
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(cw * .2, chh * .16, cw * .6, chh * .62); ctx.globalAlpha = 1;
  const lines = ['DEAR NEPHEW,', 'YOU ARE NOW TWENTY-ONE…', 'GET INTO ACTIVE BUSINESS', 'UNLESS YOU TIE DOWN AT ONCE,', 'YOU WILL BE A GREAT', 'DISAPPOINTMENT TO US ALL.'];
  for (let i = 0; i < lines.length; i++) {
    const t = ramp(P, at('letter', .12 + i * .12), at('letter', .26 + i * .12)); if (t <= 0) continue;
    text(lines[i], cw * .5, chh * (.27 + i * .085), { size: 2.6, align: 'center', fill: i >= 4 ? RED : '#3a3a3a', a: a * t });
  }
  chip('UNCLE ORVILLE WRITES', fs(3), fs(4.5), { size: 3, a });
}
function sHeir(P) {
  const a = win(P, at('heir', 0), at('heir', .25), at('escape', 0), at('escape', .25)); if (a <= 0) return;
  bg('#121826', DEEP);
  // three family pillars, one young man between them and extinction
  const names = ['TOWNSEND', 'BROWN', 'BURTON'];
  for (let i = 0; i < 3; i++) {
    const x = cw * (.22 + i * .28);
    ctx.globalAlpha = a; ctx.fillStyle = '#39424d'; ctx.fillRect(x - fs(2.2), chh * .3, fs(4.4), chh * .42); ctx.globalAlpha = 1;
    text(names[i], x, chh * .26, { size: 2.5, align: 'center', fill: GREY, a });
  }
  figure(cw * .5, chh * .8, fs(3), GLOW, a);
  text('THE ONLY MAN OF THE THREE FAMILIES', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#e8e2d0', a });
  text('ONE HEIR BETWEEN POSTERITY AND EXTINCTION', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: AMBER, a });
  chip('THE WEIGHT OF A DYNASTY', fs(3), fs(4.5), { size: 3, a });
}
function sEscape(P) {
  const a = ramp(P, at('escape', 0), at('escape', .3)); if (a <= 0) return;
  bg('#16222e', DEEP);
  // Zanesville behind, open road ahead
  ctx.globalAlpha = a; ctx.fillStyle = '#2c3440'; ctx.fillRect(0, chh * .74, cw, chh * .12); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = GREY; ctx.lineWidth = 3; ctx.setLineDash([9, 8]); ctx.beginPath();
  ctx.moveTo(0, chh * .8); ctx.lineTo(cw, chh * .8); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = '#22303c'; ctx.fillRect(cw * .06, chh * .46, cw * .16, chh * .28); ctx.globalAlpha = 1;
  text('ZANESVILLE', cw * .14, chh * .42, { size: 2.5, align: 'center', fill: GREY, a });
  figure(cw * .56, chh * .72, fs(3), GLOW, a);
  figure(cw * .65, chh * .72, fs(2.6), PALE, a);
  sunDisc(cw * .86, chh * .22, fs(3.2), a, false);
  text('FIRST, A WEDDING TO ATTEND TO', cw / 2, chh * .16, { size: 3, align: 'center', fill: '#e8e2d0', a });
}

scrollStory(P => {
  sSecret(P); sSuitable(P); sCornelia(P); sUpside(P); sLab(P);
  sSecretary(P); sLetter(P); sHeir(P); sEscape(P);
  paperTop(.6);
});
