/* story.js — Palestine Speaks, "Tali Shapiro": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#141a22', OLIVE = '#6b7c4a', TERRA = '#b5502e', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function psBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function psBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function psLine(x1, y1, x2, y2, col, w, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}
function psFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function psHouse(x, y, w, h, col, a) {
  psBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .06, y); ctx.lineTo(x + w * .5, y - h * .4); ctx.lineTo(x + w * 1.06, y);
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  psBox(x + w * .38, y + h * .4, w * .24, h * .6, DEEP, a * .9);
}
function psTree(x, y, s, a) {
  psLine(x, y, x, y - s * 1.4, '#5a4632', Math.max(2, s * .22), a);
  dot(x - s * .5, y - s * 1.7, s * .55, OLIVE, a);
  dot(x + s * .5, y - s * 1.7, s * .55, OLIVE, a);
  dot(x, y - s * 2.1, s * .65, OLIVE, a);
}
function psWall(x, y, w, h, a) {
  psBox(x, y, w, h, '#8d8574', a);
  ctx.globalAlpha = a * .6; ctx.strokeStyle = '#6f6757'; ctx.lineWidth = 1.5; ctx.beginPath();
  for (let i = 1; i < 4; i++) { ctx.moveTo(x, y + (h / 4) * i); ctx.lineTo(x + w, y + (h / 4) * i); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function psFlag(x, y, s, a) {
  psLine(x, y, x, y - s * 2.2, DEEP, 2.5, a);
  psBox(x, y - s * 2.2, s * 1.4, s * .9, PALE, a);
  psLine(x, y - s * 2.05, x + s * 1.4, y - s * 2.05, SKYBLUE, 2, a);
  psLine(x, y - s * 1.45, x + s * 1.4, y - s * 1.45, SKYBLUE, 2, a);
  dot(x + s * .7, y - s * 1.75, s * .18, SKYBLUE, a);
}
function psGas(x, y, s, a, t) {
  const R = rng(15);
  for (let i = 0; i < 16; i++) {
    const dx = (R() - .5) * s * 2.4 * t, dy = (R() - .5) * s * 1.6 * t;
    dot(x + dx, y + dy, s * .28, '#cfe0b8', a * .55);
  }
}
function psTent(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = OLIVE; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w * .5, y - h); ctx.lineTo(x + w, y);
  ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}

function sBilin(P) {
  const a = win(P, at('bilin', 0), at('bilin', .25), at('sheltered', 0), at('sheltered', .25)); if (a <= 0) return;
  psBg('#f2e7cf', SAND);
  psLine(0, chh * .84, cw, chh * .84, STONE, 3, a * .6);
  // village on one side, the wall on the other, fields between
  psHouse(cw * .08, chh * .52, cw * .16, chh * .2, PALE, a);
  psHouse(cw * .26, chh * .56, cw * .14, chh * .16, '#cbb891', a);
  psTree(cw * .46, chh * .72, fs(2.6), a);
  psTree(cw * .56, chh * .72, fs(2.2), a);
  const t = ramp(P, at('bilin', .2), at('bilin', .85));
  psWall(cw * .72, chh * (.84 - .5 * t), cw * .2, chh * .5 * t, a * t);
  psLine(cw * .44, chh * .84, cw * .72, chh * .84, TERRA, 2.5, a * t);
  psFigure(cw * .3, chh * .84, fs(1.8), TERRA, a);
  psFigure(cw * .36, chh * .84, fs(1.8), OLIVE, a);
  psFigure(cw * .42, chh * .84, fs(1.8), SKYBLUE, a);
  text("BIL'IN · EVERY FRIDAY SINCE 2005", cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('THE WALL CUTS THROUGH VILLAGE LAND', cw / 2, chh * .93, { size: 2.7, align: 'center', fill: TERRA, a: a * t });
  chip('2007: THE COURT MOVES THE WALL', fs(3), fs(4.5), { size: 3, a });
}
function sSheltered(P) {
  const a = win(P, at('sheltered', 0), at('sheltered', .25), at('seattle', 0), at('seattle', .25)); if (a <= 0) return;
  psBg('#f2e7cf', SAND);
  psLine(0, chh * .84, cw, chh * .84, STONE, 3, a * .6);
  // identical houses, green lawns, flags
  for (let i = 0; i < 3; i++) {
    psHouse(cw * (.14 + i * .26), chh * .56, cw * .18, chh * .2, PALE, a);
    psBox(cw * (.14 + i * .26), chh * .76, cw * .18, chh * .06, OLIVE, a * .7);
  }
  psFlag(cw * .2, chh * .56, fs(2.2), a);
  psFlag(cw * .46, chh * .56, fs(2.2), a);
  psFlag(cw * .72, chh * .56, fs(2.2), a);
  const t = ramp(P, at('sheltered', .3), at('sheltered', .9));
  // a bubble around the child
  ring(cw * .5, chh * .5, fs(6) * (0.6 + .4 * t), SKYBLUE, 2.5, a * .7);
  psFigure(cw * .5, chh * .56, fs(1.6), TERRA, a);
  text('OMER · LOVELY, GREEN, BORING', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('"AS A KID, I WAS VERY SHELTERED"', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a: a * t });
  chip('SOLDIERS WERE HEROES', fs(3), fs(4.5), { size: 3, a });
}
function sSeattle(P) {
  const a = win(P, at('seattle', 0), at('seattle', .25), at('gadna', 0), at('gadna', .25)); if (a <= 0) return;
  psBg('#e8e2d0', '#cfc09a');
  // a classroom flag and a child with hand on heart
  psLine(cw * .5, chh * .78, cw * .5, chh * .3, DEEP, 3, a);
  psBox(cw * .5, chh * .3, cw * .3, chh * .16, '#b5533c', a);
  psBox(cw * .5, chh * .3, cw * .13, chh * .08, '#3c5a7d', a);
  for (let i = 0; i < 3; i++) psLine(cw * .5, chh * (.36 + i * .035), cw * .8, chh * (.36 + i * .035), PALE, 1.5, a * .8);
  psFigure(cw * .34, chh * .8, fs(2), TERRA, a);
  psLine(cw * .34, chh * .68, cw * .38, chh * .63, TERRA, 3, a);
  // the question mark that follows her home
  const t = ramp(P, at('seattle', .4), at('seattle', .9));
  text('?', cw * .34, chh * (.5 - .08 * t), { size: 6, align: 'center', fill: RED, a: a * t, weight: 600 });
  text('SEATTLE · AGE FIVE TO SEVEN', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('A FLAG THAT WAS NOT HER OWN', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a: a * t });
  chip('THE PLEDGE OF ALLEGIANCE', fs(3), fs(4.5), { size: 3, a });
}
function sGadna(P) {
  const a = win(P, at('gadna', 0), at('gadna', .25), at('gaza', 0), at('gaza', .25)); if (a <= 0) return;
  psBg('#f2e0b8', '#e3c98f');
  psLine(0, chh * .84, cw, chh * .84, STONE, 3, a * .6);
  psTent(cw * .1, chh * .84, cw * .22, chh * .2, a);
  psTent(cw * .68, chh * .84, cw * .22, chh * .2, a);
  // the rifle, taken apart and reassembled
  const t = ramp(P, at('gadna', .2), at('gadna', .9));
  const y = chh * .5;
  psBox(cw * (.3 + .06 * t), y, cw * .16, fs(1.6), DEEP, a);
  psBox(cw * (.46 - .04 * t), y - fs(.6), cw * .1, fs(2.6), DEEP, a);
  psBox(cw * (.58 - .05 * t), y + fs(.4), cw * .12, fs(1.2), DEEP, a);
  psFigure(cw * .5, chh * .84, fs(2.2), TERRA, a);
  text('GADNA CAMP · AGE SIXTEEN', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('"SUMMER CAMP WITH GUNS"', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: TERRA, a: a * t });
  chip('BIG, GREASY, HEAVY', fs(3), fs(4.5), { size: 3, a });
}
function sGaza(P) {
  const a = win(P, at('gaza', 0), at('gaza', .25), at('smallthings', 0), at('smallthings', .25)); if (a <= 0) return;
  psBg('#2c3540', DEEP);
  // the base on its hill above the sea
  psLine(0, chh * .6, cw * .55, chh * .44, STONE, 3, a * .6);
  psBox(cw * .18, chh * .3, cw * .3, chh * .16, '#232c36', a);
  psFlag(cw * .3, chh * .3, fs(2), a);
  psBox(cw * .55, chh * .52, cw * .45, chh * .32, SKYBLUE, a * .5);
  // explosions on the horizon
  const t = ramp(P, at('gaza', .2), at('gaza', .9));
  for (let i = 0; i < 3; i++) {
    const ft = ramp(P, at('gaza', .25 + i * .18), at('gaza', .4 + i * .18)); if (ft <= 0) continue;
    const x = cw * (.62 + i * .12);
    dot(x, chh * .5, fs(1.6) * ft, '#e8b34b', a * ft);
    ring(x, chh * .5, fs(3) * ft, '#e8b34b', 2, a * ft * .6);
  }
  psFigure(cw * .3, chh * .8, fs(2), PALE, a);
  psBox(cw * .26, chh * .68, cw * .08, fs(1.4), PALE, a * .8);
  text('KHAN YOUNIS · THE BIGGEST BASE IN GAZA', cw / 2, chh * .14, { size: 2.9, align: 'center', fill: PALE, a });
  text('"US" OR "THEM"?', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: '#e8b34b', a: a * t });
  chip('A SECRETARY, AT EIGHTEEN', fs(3), fs(4.5), { size: 3, a });
}
function sSmallthings(P) {
  const a = win(P, at('smallthings', 0), at('smallthings', .25), at('map', 0), at('map', .25)); if (a <= 0) return;
  psBg('#e8dcc3', '#cfc09a');
  // the dirt road to school below the base
  psLine(0, chh * .7, cw, chh * .56, '#b8a97f', 6, a);
  const t = ramp(P, at('smallthings', .15), at('smallthings', .9));
  for (let i = 0; i < 4; i++) {
    const x = lerp(cw * .12, cw * .7, clamp(t - i * .1));
    psFigure(x, chh * (.74 - .1 * t), fs(1.1), i % 2 ? OLIVE : SKYBLUE, a);
  }
  psHouse(cw * .8, chh * .44, cw * .14, chh * .16, PALE, a);
  psFigure(cw * .24, chh * .44, fs(2), TERRA, a);
  psLine(cw * .24, chh * .44, cw * .5, chh * .62, TERRA, 2, a * .5);
  text('"THAT\'S THE ENEMY?"', cw / 2, chh * .15, { size: 3, align: 'center', fill: '#6b5836', a });
  text('REALITY CAME IN SMALL OBSERVATIONS', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: TERRA, a: a * t });
  chip('CHILDREN WALKING TO SCHOOL', fs(3), fs(4.5), { size: 3, a });
}
function sMap(P) {
  const a = win(P, at('map', 0), at('map', .25), at('documentary', 0), at('documentary', .25)); if (a <= 0) return;
  psBg('#ddd2b8', '#b8a97f');
  // the desk map of Khan Younis, houses as small squares
  psBox(cw * .14, chh * .22, cw * .72, chh * .54, '#efe6cf', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2; ctx.strokeRect(cw * .14, chh * .22, cw * .72, chh * .54); ctx.globalAlpha = 1;
  const R = rng(31);
  for (let i = 0; i < 24; i++) {
    const x = cw * (.18 + R() * .62), y = chh * (.26 + R() * .44);
    psBox(x, y, fs(1.4), fs(1.4), '#c9b98d', a);
  }
  // the count and the three X's
  const t = ramp(P, at('map', .25), at('map', .9));
  text('297', cw * .5, chh * .18, { size: 3.4, align: 'center', fill: DEEP, a, weight: 600 });
  for (let i = 0; i < 3; i++) {
    const xt = ramp(P, at('map', .45 + i * .13), at('map', .58 + i * .13)); if (xt <= 0) continue;
    const x = cw * (.4 + i * .1), y = chh * .52;
    psLine(x - fs(1.4), y - fs(1.4), x + fs(1.4), y + fs(1.4), DEEP, 4, a * xt);
    psLine(x - fs(1.4), y + fs(1.4), x + fs(1.4), y - fs(1.4), DEEP, 4, a * xt);
  }
  text('"ROUND IT UP TO A NICE, EVEN 300"', cw / 2, chh * .9, { size: 2.9, align: 'center', fill: RED, a: a * t });
  chip('HOUSES DEMOLISHED THAT YEAR', fs(3), fs(4.5), { size: 3, a });
}
function sDocumentary(P) {
  const a = win(P, at('documentary', 0), at('documentary', .25), at('castlead', 0), at('castlead', .25)); if (a <= 0) return;
  psBg('#2c3540', DEEP);
  // a television screen; a hospital bed; a girl opening her eyes
  psBox(cw * .16, chh * .2, cw * .68, chh * .5, '#e8e4da', a);
  ctx.globalAlpha = a; ctx.strokeStyle = DEEP; ctx.lineWidth = 3; ctx.strokeRect(cw * .16, chh * .2, cw * .68, chh * .5); ctx.globalAlpha = 1;
  psLine(cw * .3, chh * .56, cw * .72, chh * .56, STONE, 4, a);
  psLine(cw * .34, chh * .56, cw * .34, chh * .64, STONE, 3, a);
  psLine(cw * .68, chh * .56, cw * .68, chh * .64, STONE, 3, a);
  dot(cw * .38, chh * .5, fs(1.8), TERRA, a);
  psLine(cw * .42, chh * .52, cw * .62, chh * .52, TERRA, 4, a);
  const t = ramp(P, at('documentary', .3), at('documentary', .9));
  dot(cw * .375, chh * .495, fs(.45), PALE, a * t);
  dot(cw * .395, chh * .495, fs(.45), PALE, a * t);
  psFigure(cw * .5, chh * .88, fs(2), SKYBLUE, a);
  text('A BBC DOCUMENTARY', cw / 2, chh * .13, { size: 2.9, align: 'center', fill: PALE, a });
  text('SHE WOKE UP BLINDED · AGE TWELVE', cw / 2, chh * .78, { size: 2.8, align: 'center', fill: '#e8b34b', a: a * t });
  chip('HER COMMANDER WAS IN THE FILM', fs(3), fs(4.5), { size: 3, a });
}
function sCastlead(P) {
  const a = win(P, at('castlead', 0), at('castlead', .25), at('protest', 0), at('protest', .25)); if (a <= 0) return;
  psBg('#3a4450', DEEP);
  // news of the invasion; a caged feeling; then the road to Bil'in
  psBox(cw * .14, chh * .24, cw * .34, chh * .3, '#e8e4da', a);
  psBox(cw * .18, chh * .28, cw * .26, chh * .14, '#b5533c', a * .9);
  dot(cw * .26, chh * .36, fs(1.6), '#e8b34b', a);
  ring(cw * .36, chh * .38, fs(2.4), '#e8b34b', 2, a * .7);
  psFigure(cw * .3, chh * .8, fs(2.2), TERRA, a);
  const t = ramp(P, at('castlead', .35), at('castlead', .95));
  psLine(cw * .4, chh * .8, lerp(cw * .4, cw * .8, t), chh * .8, OLIVE, 3, a * t);
  psHouse(cw * .8, chh * .56, cw * .14, chh * .18, PALE, a * t);
  psFigure(cw * .68, chh * .8, fs(1.8), OLIVE, a * t);
  text('OPERATION CAST LEAD · 2008', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: PALE, a });
  text('"YOU WANT TO GO TO BIL\'IN?"', cw / 2, chh * .93, { size: 2.9, align: 'center', fill: '#e8b34b', a: a * t });
  chip('A SOLEMN MARCH WAS NOT ENOUGH', fs(3), fs(4.5), { size: 3, a });
}
function sProtest(P) {
  const a = win(P, at('protest', 0), at('protest', .25), at('arrests', 0), at('arrests', .25)); if (a <= 0) return;
  psBg('#f2e7cf', SAND);
  psWall(cw * .72, chh * .3, cw * .22, chh * .54, a);
  psLine(0, chh * .84, cw, chh * .84, STONE, 3, a * .6);
  // the march: dancing figures, then the gas
  const t = ramp(P, at('protest', .15), at('protest', .9));
  for (let i = 0; i < 5; i++) {
    const x = cw * (.12 + i * .1) + cw * .08 * t;
    const bob = Math.sin(P * 40 + i * 1.3) * fs(.5) * (1 - t * .6);
    psFigure(x, chh * .84 + bob, fs(1.9), i % 2 ? OLIVE : TERRA, a);
  }
  psFigure(cw * .66, chh * .84, fs(2), SKYBLUE, a);
  psGas(cw * .6, chh * .55, fs(4), a, ramp(P, at('protest', .55), at('protest', .95)));
  text('A CELEBRATION OF EXISTENCE', cw / 2, chh * .16, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('THEN THE TEARGAS', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: RED, a: a * ramp(P, at('protest', .6), at('protest', .9)) });
  chip('DANCING, JOKING, MARCHING', fs(3), fs(4.5), { size: 3, a });
}
function sArrests(P) {
  const a = win(P, at('arrests', 0), at('arrests', .25), at('boycott', 0), at('boycott', .25)); if (a <= 0) return;
  psBg('#e5d9bd', '#c9b98d');
  psLine(0, chh * .84, cw, chh * .84, STONE, 3, a * .6);
  // a shield: her presence between soldiers and men
  psFigure(cw * .5, chh * .84, fs(2.4), TERRA, a);
  psLine(cw * .42, chh * .7, cw * .58, chh * .7, TERRA, 3, a);
  const t = ramp(P, at('arrests', .2), at('arrests', .9));
  psFigure(cw * (.3 - .06 * t), chh * .84, fs(2.4), DEEP, a);
  psFigure(cw * (.7 + .06 * t), chh * .84, fs(2.4), DEEP, a);
  psFigure(cw * .64, chh * .84, fs(1.9), OLIVE, a * t);
  psFigure(cw * .36, chh * .84, fs(1.9), SKYBLUE, a * t);
  // canisters arcing overhead
  for (let i = 0; i < 2; i++) {
    const ct = ramp(P, at('arrests', .4 + i * .2), at('arrests', .7 + i * .2)); if (ct <= 0) continue;
    const x = lerp(cw * .3, cw * .62, ct), y = chh * .3 - Math.sin(ct * Math.PI) * chh * .12;
    dot(x, y, fs(.8), DEEP, a * ct);
    psGas(x, y + fs(1), fs(1.6), a * ct * .7, ct);
  }
  text('250 PROTESTS · ARRESTED ~20 TIMES', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('HER PRESENCE DE-ESCALATES', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a: a * t });
  chip('SHIELDING THE MEN', fs(3), fs(4.5), { size: 3, a });
}
function sBoycott(P) {
  const a = win(P, at('boycott', 0), at('boycott', .25), at('ramallah', 0), at('ramallah', .25)); if (a <= 0) return;
  psBg(SAND, '#d9c9a4');
  // two kinds of leverage: the march and the boycott
  psLine(cw * .5, chh * .26, cw * .5, chh * .8, STONE, 2.5, a * .7);
  psFigure(cw * .28, chh * .8, fs(2), TERRA, a);
  psFigure(cw * .36, chh * .8, fs(2), OLIVE, a);
  psFigure(cw * .2, chh * .8, fs(2), SKYBLUE, a);
  text('PROTESTS', cw * .28, chh * .32, { size: 2.7, align: 'center', fill: '#6b5836', a });
  const t = ramp(P, at('boycott', .3), at('boycott', .9));
  // an empty shelf
  psBox(cw * .6, chh * .42, cw * .3, fs(1.2), '#5a4632', a);
  psBox(cw * .6, chh * .58, cw * .3, fs(1.2), '#5a4632', a);
  for (let i = 0; i < 3; i++) {
    const bx = cw * (.64 + i * .09);
    psBox(bx, chh * .34, fs(2.4), fs(3), TERRA, a * (1 - t));
    psBox(bx, chh * .5, fs(2.4), fs(3), OLIVE, a * (1 - t * .5));
  }
  text('BOYCOTTS', cw * .75, chh * .32, { size: 2.7, align: 'center', fill: '#6b5836', a });
  text('MORE LEVERAGE', cw * .75, chh * .7, { size: 2.5, align: 'center', fill: TERRA, a: a * t });
  text('BUT TRUST IS BUILT FACE TO FACE', cw / 2, chh * .92, { size: 2.8, align: 'center', fill: OLIVE, a: a * t });
  chip('WHY SHE STILL SHOWS UP', fs(3), fs(4.5), { size: 3, a });
}
function sRamallah(P) {
  const a = ramp(P, at('ramallah', 0), at('ramallah', .3)); if (a <= 0) return;
  psBg('#f2e7cf', SAND);
  // a Ramallah street: houses, market stalls, evening light
  psHouse(cw * .08, chh * .4, cw * .18, chh * .3, PALE, a);
  psHouse(cw * .74, chh * .4, cw * .18, chh * .3, '#cbb891', a);
  psBox(cw * .3, chh * .62, cw * .16, fs(1.2), TERRA, a);
  psBox(cw * .54, chh * .62, cw * .16, fs(1.2), OLIVE, a);
  dot(cw * .34, chh * .6, fs(1), '#e8b34b', a);
  dot(cw * .38, chh * .6, fs(1), RED, a);
  dot(cw * .6, chh * .6, fs(1), OLIVE, a);
  dot(cw * .64, chh * .6, fs(1), TERRA, a);
  psFigure(cw * .5, chh * .84, fs(2.2), TERRA, a);
  const t = ramp(P, at('ramallah', .3), at('ramallah', .9));
  psFigure(cw * .58, chh * .84, fs(2), OLIVE, a * t);
  psLine(0, chh * .84, cw, chh * .84, STONE, 3, a * .6);
  text('RAMALLAH · MOVED THERE IN 2014', cw / 2, chh * .15, { size: 2.9, align: 'center', fill: '#6b5836', a });
  text('"MORE LIKE MYSELF THAN IN TEL AVIV"', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a: a * t });
}

scrollStory(P => {
  sBilin(P); sSheltered(P); sSeattle(P); sGadna(P); sGaza(P); sSmallthings(P);
  sMap(P); sDocumentary(P); sCastlead(P); sProtest(P); sArrests(P); sBoycott(P);
  sRamallah(P);
  paperTop(.6);
});
