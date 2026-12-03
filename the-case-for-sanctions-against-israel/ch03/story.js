/* story.js — The Case for Sanctions Against Israel, chapter 3 "What Goes On When Nothing Goes On?": one scene per step, drawn from P alone. */
'use strict';
const SAND = '#e8dcc3', DEEP = '#121a12', OLIVE = '#6b7c4a', TERRA = '#4a6b3a', STONE = '#9a8f7a', PALE = '#f2ead8', SKYBLUE = '#7d9bb3', RED = '#c0392b';

function csBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function csFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function csBox(x, y, w, h, fill, a) {
  ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function csHouse(x, y, w, h, col, a) {
  csBox(x, y, w, h, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = TERRA; ctx.beginPath();
  ctx.moveTo(x - w * .08, y); ctx.lineTo(x + w * .5, y - h * .55); ctx.lineTo(x + w * 1.08, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csTree(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .7, s * .16, s * .7); ctx.globalAlpha = 1;
  dot(x, y - s * 1.15, s * .55, col, a); dot(x - s * .4, y - s * .85, s * .4, col, a * .9); dot(x + s * .4, y - s * .85, s * .4, col, a * .9);
}
function csHill(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x, y - h * 2, x + w / 2, y); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function csLine(x1, y1, x2, y2, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.globalAlpha = 1;
}

function sEviction(P) {
  const a = win(P, at('eviction', 0), at('eviction', .25), at('homes', 0), at('homes', .25)); if (a <= 0) return;
  csBg('#e9dfc8', SAND);
  csHouse(cw * .3, chh * .42, cw * .34, chh * .3, PALE, a);
  const out = ramp(P, at('eviction', .25), at('eviction', .85));
  for (let i = 0; i < 5; i++) csFigure(lerp(cw * .42, cw * (.18 + i * .05), out), chh * (.82 + (i % 2) * .02), fs(1.9), OLIVE, a);
  csFigure(cw * .78, chh * .8, fs(2.4), STONE, a);
  csFigure(cw * .85, chh * .8, fs(2.4), STONE, a);
  text('SHEIKH JARRAH · AUGUST 2, 2009', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('50 PEOPLE · 50 YEARS · EVICTED', cw / 2, chh * .94, { size: 2.7, align: 'center', fill: RED, a });
  chip('THE EVICTION', fs(3), fs(4.5), { size: 3, a });
}
function sHomes(P) {
  const a = win(P, at('homes', 0), at('homes', .25), at('wallpaint', 0), at('wallpaint', .25)); if (a <= 0) return;
  csBg('#dfe8ee', SAND);
  for (let i = 0; i < 8; i++) {
    const t = ramp(P, at('homes', .15 + i * .08), at('homes', .32 + i * .08)); if (t <= 0) continue;
    const x = cw * (.08 + i * .11), y = chh * (.66 - (i % 3) * .05);
    csHouse(x, y - chh * .16 * t, cw * .09, chh * .16 * t, '#ffffff', a * t);
  }
  csHill(cw * .5, chh * .86, cw * .9, chh * .1, OLIVE, a * .4);
  text('2,600 NEW HOMES · OCTOBER 2011', cw / 2, chh * .2, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('LIP-SERVICE TO TWO STATES', cw / 2, chh * .94, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('FACTS ON THE GROUND', fs(3), fs(4.5), { size: 3, a });
}
function sWallpaint(P) {
  const a = win(P, at('wallpaint', 0), at('wallpaint', .25), at('museum', 0), at('museum', .25)); if (a <= 0) return;
  csBg('#cfe0ea', SAND);
  const wx = cw * .14, wy = chh * .3, ww = cw * .72, wh = chh * .44;
  csBox(wx, wy, ww, wh, '#8a8474', a);
  const paint = ramp(P, at('wallpaint', .25), at('wallpaint', .85));
  csBox(wx + fs(2), wy + fs(2), (ww - fs(4)) * paint, wh - fs(4), '#bcd3a8', a * .9);
  if (paint > .3) {
    csTree(wx + ww * .3 * paint, wy + wh * .8, fs(3), OLIVE, a * paint);
    csTree(wx + ww * .6 * paint, wy + wh * .8, fs(3), OLIVE, a * paint);
    dot(wx + ww * .8 * paint, wy + fs(4), fs(2), '#e8b34b', a * paint);
  }
  text('?', wx + ww * .5, wy + wh + fs(5), { size: 5, align: 'center', fill: RED, a });
  text('A WALL PAINTED WITH COUNTRYSIDE', cw / 2, chh * .18, { size: 2.8, align: 'center', fill: '#3a3a32', a });
  text('BUT WITHOUT THE PALESTINIAN TOWN', cw / 2, chh * .95, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE PAINTED WALL', fs(3), fs(4.5), { size: 3, a });
}
function sMuseum(P) {
  const a = win(P, at('museum', 0), at('museum', .25), at('shortcircuit', 0), at('shortcircuit', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  const rise = ramp(P, at('museum', .2), at('museum', .85));
  csBox(cw * .2, chh * (.72 - .34 * rise), cw * .6, chh * .34 * rise, '#d8cfb8', a);
  ctx.globalAlpha = a; ctx.strokeStyle = STONE; ctx.lineWidth = 2.5; ctx.strokeRect(cw * .2, chh * (.72 - .34 * rise), cw * .6, chh * .34 * rise); ctx.globalAlpha = 1;
  csBox(0, chh * .72, cw, chh * .28, '#5a5244', a * .7);
  for (let i = 0; i < 6; i++) csBox(cw * (.16 + i * .12), chh * .8, fs(2.4), fs(3.4), PALE, a * .6);
  text('MUSEUM OF TOLERANCE', cw / 2, chh * .2, { size: 3, align: 'center', fill: '#3a3a32', a });
  text('ON A MUSLIM CEMETERY', cw / 2, chh * .95, { size: 2.8, align: 'center', fill: RED, a });
  chip('CULTURAL GENTRIFICATION', fs(3), fs(4.5), { size: 3, a });
}
function sShortcircuit(P) {
  const a = win(P, at('shortcircuit', 0), at('shortcircuit', .25), at('bureaucracy', 0), at('bureaucracy', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  const papers = [['SEPT 21, 2011', 'OBAMA ON THE UN BID'], ['SEPT 27, 2011', '1,100 MORE UNITS']];
  for (let i = 0; i < 2; i++) {
    const t = ramp(P, at('shortcircuit', .2 + i * .18), at('shortcircuit', .4 + i * .18)); if (t <= 0) continue;
    const x = cw * (.12 + i * .42);
    csBox(x, chh * .3, cw * .36, chh * .38, '#ffffff', a * t);
    text(papers[i][0], x + cw * .18, chh * .44, { size: 2.3, align: 'center', fill: '#3a3a32', a: a * t });
    text(papers[i][1], x + cw * .18, chh * .54, { size: 2.1, align: 'center', fill: TERRA, a: a * t });
  }
  const spark = ramp(P, at('shortcircuit', .6), at('shortcircuit', .8));
  ctx.globalAlpha = a * spark; ctx.strokeStyle = '#e8b34b'; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cw * .5, chh * .34); ctx.lineTo(cw * .47, chh * .46); ctx.lineTo(cw * .53, chh * .46); ctx.lineTo(cw * .5, chh * .6);
  ctx.stroke(); ctx.globalAlpha = 1;
  text('TWO ITEMS, READ TOGETHER', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('MEANING SPARKS LIKE A SHORT CIRCUIT', cw / 2, chh * .92, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('THE NEWS', fs(3), fs(4.5), { size: 3, a });
}
function sBureaucracy(P) {
  const a = win(P, at('bureaucracy', 0), at('bureaucracy', .25), at('archipelago', 0), at('archipelago', .25)); if (a <= 0) return;
  csBg(PALE, SAND);
  const forms = ['PERMIT TO FARM', 'PERMIT TO DIG A WELL', 'PERMIT TO WORK', 'PERMIT TO STUDY', 'PERMIT FOR HOSPITAL'];
  for (let i = 0; i < forms.length; i++) {
    const t = ramp(P, at('bureaucracy', .15 + i * .1), at('bureaucracy', .32 + i * .1)); if (t <= 0) continue;
    const y = chh * (.3 + i * .11);
    csBox(cw * .18, y, cw * .64, chh * .08, '#ffffff', a * t);
    ctx.globalAlpha = a * t; ctx.strokeStyle = STONE; ctx.lineWidth = 1.5; ctx.strokeRect(cw * .18, y, cw * .64, chh * .08); ctx.globalAlpha = 1;
    text(forms[i], cw * .22, y + chh * .052, { size: 2.2, fill: '#3a3a32', a: a * t });
    text('?', cw * .78, y + chh * .055, { size: 3, align: 'center', fill: RED, a: a * t });
  }
  text('OCCUPATION BY BUREAUCRACY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('WHEN NOTHING GOES ON', cw / 2, chh * .93, { size: 2.8, align: 'center', fill: TERRA, a });
  chip('PERMITS FOR EVERYTHING', fs(3), fs(4.5), { size: 3, a });
}
function sArchipelago(P) {
  const a = win(P, at('archipelago', 0), at('archipelago', .25), at('excess', 0), at('excess', .25)); if (a <= 0) return;
  csBg('#7d9bb3', '#5a7a94');
  const isles = [[.24, .4, .16], [.48, .32, .12], [.72, .44, .18], [.36, .62, .13], [.62, .66, .1], [.82, .68, .09]];
  for (let i = 0; i < isles.length; i++) {
    const t = ramp(P, at('archipelago', .15 + i * .09), at('archipelago', .35 + i * .09)); if (t <= 0) continue;
    const x = cw * isles[i][0], y = chh * isles[i][1], w = cw * isles[i][2];
    ctx.globalAlpha = a * t; ctx.fillStyle = '#e8dcc3'; ctx.beginPath();
    ctx.ellipse(x, y, w / 2, w / 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
    csTree(x, y + fs(1), fs(2.2), OLIVE, a * t);
  }
  text('A FRAGMENTED ARCHIPELAGO', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('THE MAP OF THE WEST BANK', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: PALE, a });
  chip('SLOW · INVISIBLE', fs(3), fs(4.5), { size: 3, a });
}
function sExcess(P) {
  const a = win(P, at('excess', 0), at('excess', .25), at('wagner', 0), at('wagner', .25)); if (a <= 0) return;
  csBg('#e3dbc8', SAND);
  const removed = ramp(P, at('excess', .35), at('excess', .8));
  for (let i = 0; i < 5; i++) {
    const x = cw * (.14 + i * .16), y = chh * .6;
    const gone = i === 2 ? removed : 0;
    csHouse(x, y - chh * .05 * gone, cw * .11, chh * .18, i === 2 ? '#c9bda6' : PALE, a * (1 - gone * .85));
  }
  text('1 EVACUATED', cw * .5, chh * .44, { size: 2.6, align: 'center', fill: RED, a: a * removed });
  text('HALF-HEARTED MEASURES', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('AGAINST A DEEPER POLITICS', cw / 2, chh * .92, { size: 2.7, align: 'center', fill: TERRA, a });
  chip('CONTAINING EXCESSES', fs(3), fs(4.5), { size: 3, a });
}
function sWagner(P) {
  const a = win(P, at('wagner', 0), at('wagner', .25), at('verdict', 0), at('verdict', .25)); if (a <= 0) return;
  csBg('#2a3138', DEEP);
  const cx = cw * .5, cy = chh * .5;
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('wagner', .2 + i * .1), at('wagner', .38 + i * .1)); if (t <= 0) continue;
    const x = cw * (.3 + i * .1);
    csBox(x, chh * .62, fs(3), chh * .2 * t, i % 2 ? '#e8b34b' : PALE, a * t);
  }
  csFigure(cx, chh * .88, fs(2.6), '#e8b34b', a);
  text('♪', cx + fs(5), chh * .5, { size: 5, align: 'center', fill: '#e8b34b', a });
  text('BRÜNNHILDE AND WOTAN', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: PALE, a });
  text('REALISING THE STATE\'S TRUE DESIRE', cw / 2, chh * .96, { size: 2.5, align: 'center', fill: '#e8b34b', a });
  chip('DIE WALKÜRE', fs(3), fs(4.5), { size: 3, a });
}
function sVerdict(P) {
  const a = win(P, at('verdict', 0), at('verdict', .25), at('without', 0), at('without', .25)); if (a <= 0) return;
  csBg('#efe6d0', SAND);
  const cx = cw * .5, cy = chh * .55;
  ctx.globalAlpha = a; ctx.fillStyle = '#ffffff'; ctx.beginPath();
  ctx.moveTo(cx, cy - chh * .18); ctx.lineTo(cx - cw * .2, cy + chh * .14); ctx.lineTo(cx + cw * .2, cy + chh * .14); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  csLine(cx, cy - chh * .18, cx, cy + chh * .14, STONE, a, 2);
  text('ILLEGAL', cx - cw * .1, cy + chh * .05, { size: 2.4, align: 'center', fill: RED, a });
  text('"LEGAL"', cx + cw * .1, cy + chh * .05, { size: 2.4, align: 'center', fill: TERRA, a });
  csLine(cw * .24, chh * .82, cw * .76, chh * .82, STONE, a, 3);
  text('TWO FACES OF ONE VERDICT', cw / 2, chh * .2, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('CONDEMNATION THAT OBSCURES', cw / 2, chh * .93, { size: 2.6, align: 'center', fill: TERRA, a });
  chip('THE COURT\'S HONESTY', fs(3), fs(4.5), { size: 3, a });
}
function sWithout(P) {
  const a = ramp(P, at('without', 0), at('without', .3)); if (a <= 0) return;
  const rise = ramp(P, at('without', .2), at('without', .9));
  csBg('#f7ecd2', '#e9d9bd');
  dot(cw * .5, chh * (.8 - .42 * rise), fs(4.5), '#e8b34b', a);
  csHill(cw * .25, chh * .9, cw * .6, chh * .12, OLIVE, a * .5);
  csHill(cw * .78, chh * .9, cw * .55, chh * .1, OLIVE, a * .38);
  csFigure(cw * .5, chh * .84, fs(2), TERRA, a);
  text('CONDEMN WITHOUT HYPOCRISY', cw / 2, chh * .18, { size: 2.9, align: 'center', fill: '#3a3a32', a });
  text('THE ONLY GROUND', cw / 2, chh * .96, { size: 2.9, align: 'center', fill: TERRA, a });
}

scrollStory(P => {
  sEviction(P); sHomes(P); sWallpaint(P); sMuseum(P); sShortcircuit(P); sBureaucracy(P);
  sArchipelago(P); sExcess(P); sWagner(P); sVerdict(P); sWithout(P);
  paperTop(.6);
});
