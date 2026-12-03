/* story.js — Developer Experience, chapter 3 "What makes for good DX?": one scene per step, drawn from P alone. */
'use strict';
const SKY = '#101820', DEEP = '#0a0f14', BLUE = '#5aa2ff', AMBER = '#e8b34b', GREY = '#8a94a0', GREEN = '#4e9a51', PALE = '#d8d8d2', RED = '#d95f4b';

function dxBg(top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, chh); g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, cw, chh);
}
function dxFigure(x, y, s, col, a) {
  dot(x, y - s * 1.6, s * .45, col, a);
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * .35, y - s * 1.1, s * .7, s * 1.5); ctx.globalAlpha = 1;
}
function dxPanel(x, y, w, h, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
}
function dxGauge(x, y, r, t, col, a) {
  ring(x, y, r, GREY, 3, a * .6);
  const ang = Math.PI * .75 + t * Math.PI * 1.5;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
  dot(x, y, fs(.6), col, a);
}
function dxPath(pts, col, a, w) {
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = w || 3; ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke(); ctx.globalAlpha = 1;
}

function sUxdef(P) {
  const a = win(P, at('uxdef', 0), at('uxdef', .2), at('traits', 0), at('traits', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxPanel(cw * .18, chh * .3, cw * .64, chh * .34, '#16202b', a);
  text('DX = UX', cw * .42, chh * .48, { size: 5, align: 'center', fill: BLUE, a });
  text('for developers', cw * .6, chh * .48, { size: 3.4, align: 'center', fill: PALE, a });
  const blink = ramp(P, at('uxdef', .3), at('uxdef', .9));
  dxPanel(cw * .24, chh * .54, cw * .1 * (1 - blink * .3), chh * .02, AMBER, a * (.4 + .6 * blink));
  text('USEFUL · EASY · EFFICIENT', cw / 2, chh * .78, { size: 3, align: 'center', fill: GREY, a });
  chip('DX = UX FOR DEVELOPERS', fs(3), fs(4.5), { size: 3, a });
}
function sTraits(P) {
  const a = win(P, at('traits', 0), at('traits', .25), at('journeys', 0), at('journeys', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const names = ['USABLE', 'USEFUL', 'CREDIBLE', 'ACCESSIBLE', 'FINDABLE', 'DESIRABLE', 'VALUABLE'];
  for (let i = 0; i < names.length; i++) {
    const t = ramp(P, at('traits', .15 + i * .08), at('traits', .3 + i * .08)); if (t <= 0) continue;
    const x = cw * (.1 + (i % 4) * .21), y = chh * (.34 + Math.floor(i / 4) * .22);
    dxPanel(x, y, cw * .18, chh * .13, '#16202b', a * t);
    ring(x + cw * .09, y + chh * .04, fs(1.4), BLUE, 2, a * t);
    text(names[i], x + cw * .09, y + chh * .105, { size: 2.4, align: 'center', fill: PALE, a: a * t });
  }
  text('SEVEN TRAITS, ONE EXPERIENCE', cw / 2, chh * .82, { size: 3, align: 'center', fill: GREY, a });
  chip('THE UX TRAITS', fs(3), fs(4.5), { size: 3, a });
}
function sJourneys(P) {
  const a = win(P, at('journeys', 0), at('journeys', .25), at('toolchain', 0), at('toolchain', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const grow = ramp(P, at('journeys', .15), at('journeys', .85));
  dxPath([[cw * .08, chh * .3], [cw * .3, chh * .3], [cw * .3, chh * .45], [cw * .55, chh * .45], [cw * .55, chh * .6], [cw * (.55 + .3 * grow), chh * .6]], BLUE, a, 3.5);
  dxPath([[cw * .08, chh * .8], [cw * (.08 + .5 * grow), chh * .8]], GREEN, a, 3.5);
  dot(cw * .08, chh * .3, fs(1.2), BLUE, a); dot(cw * .08, chh * .8, fs(1.2), GREEN, a);
  text('BUILDING THE APP: MONTHS', cw * .45, chh * .24, { size: 2.8, align: 'center', fill: BLUE, a });
  text('ORDERING FROM IT: MINUTES', cw * .33, chh * .9, { size: 2.8, align: 'center', fill: GREEN, a });
  text('CHANGES + DEPENDENCIES', cw * .62, chh * .4, { size: 2.6, align: 'center', fill: AMBER, a });
  chip('LONGER, MORE COMPLEX JOURNEYS', fs(3), fs(4.5), { size: 3, a });
}
function sToolchain(P) {
  const a = win(P, at('toolchain', 0), at('toolchain', .25), at('change', 0), at('change', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const tools = ['SERVER', 'FRAMEWORK', 'LANGUAGE', 'IDE', 'BROWSER', 'TESTS'];
  for (let i = 0; i < tools.length; i++) {
    const t = ramp(P, at('toolchain', .15 + i * .09), at('toolchain', .3 + i * .09)); if (t <= 0) continue;
    const x = cw * (.06 + i * .155);
    dxPanel(x, chh * .42, cw * .13, chh * .2, '#16202b', a * t);
    dot(x + cw * .065, chh * .5, fs(1.8), BLUE, a * t);
    text(tools[i], x + cw * .065, chh * .58, { size: 2.2, align: 'center', fill: PALE, a: a * t });
    if (i > 0) dxPath([[x - cw * .025, chh * .52], [x, chh * .52]], GREEN, a * t, 3);
  }
  text('TOOLS MUST WORK IN TANDEM', cw / 2, chh * .78, { size: 3, align: 'center', fill: GREY, a });
  chip('NEVER ONE TOOL ALONE', fs(3), fs(4.5), { size: 3, a });
}
function sChange(P) {
  const a = win(P, at('change', 0), at('change', .25), at('impact', 0), at('impact', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const climb = ramp(P, at('change', .15), at('change', .85));
  dxPath([[cw * .1, chh * .8], [cw * .4, chh * (.8 - .3 * climb)], [cw * .7, chh * (.8 - .55 * climb)], [cw * .9, chh * (.8 - .62 * climb)]], AMBER, a, 4);
  dxFigure(cw * (.12 + .66 * climb), chh * (.86 - .6 * climb), fs(2.2), PALE, a);
  for (let i = 0; i < 4; i++) {
    const t = ramp(P, at('change', .3 + i * .12), at('change', .45 + i * .12)); if (t <= 0) continue;
    dot(cw * (.2 + i * .18), chh * (.22 + (i % 2) * .08), fs(1.4), BLUE, a * t);
  }
  text('NEW CONCEPTS, CONSTANTLY', cw / 2, chh * .16, { size: 3, align: 'center', fill: BLUE, a });
  chip('THE CURVE NEVER FLATTENS', fs(3), fs(4.5), { size: 3, a });
}
function sImpact(P) {
  const a = win(P, at('impact', 0), at('impact', .25), at('multiplayer', 0), at('multiplayer', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const spread = ramp(P, at('impact', .15), at('impact', .8));
  dxFigure(cw * .5, chh * .52, fs(3), BLUE, a);
  for (let i = 0; i < 8; i++) {
    const ang = i * .785, r = fs(4 + 7 * spread);
    const x = cw * .5 + Math.cos(ang) * r * 1.6, y = chh * .46 + Math.sin(ang) * r;
    dxFigure(x, y + fs(1.6), fs(1.4), PALE, a * spread);
    dxPath([[cw * .5, chh * .46], [x, y]], GREEN, a * spread * .5, 1.6);
  }
  text('ONE DEVELOPER → MANY PEOPLE', cw / 2, chh * .86, { size: 3, align: 'center', fill: PALE, a });
  chip('WIDER IMPACT', fs(3), fs(4.5), { size: 3, a });
}
function sMultiplayer(P) {
  const a = win(P, at('multiplayer', 0), at('multiplayer', .25), at('experts', 0), at('experts', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  for (let i = 0; i < 5; i++) {
    const t = ramp(P, at('multiplayer', .15 + i * .1), at('multiplayer', .3 + i * .1)); if (t <= 0) continue;
    const x = cw * (.16 + i * .17), y = chh * .72;
    dxFigure(x, y, fs(2.6), i === 2 ? AMBER : BLUE, a * t);
    if (i > 0) dxPath([[x - cw * .17, y - fs(3.4)], [x, y - fs(3.4)]], GREEN, a * t, 2);
  }
  text('ONE FRUSTRATION BECOMES EVERYONE’S', cw / 2, chh * .3, { size: 2.9, align: 'center', fill: AMBER, a });
  chip('MULTIPLAYER, NOT SINGLE-PLAYER', fs(3), fs(4.5), { size: 3, a });
}
function sExperts(P) {
  const a = win(P, at('experts', 0), at('experts', .25), at('formula', 0), at('formula', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxFigure(cw * .3, chh * .74, fs(3.4), BLUE, a);
  dxFigure(cw * .7, chh * .74, fs(3.4), GREY, a);
  dxPanel(cw * .14, chh * .3, cw * .32, chh * .1, '#16202b', a);
  text('EXPERTS', cw * .3, chh * .37, { size: 3, align: 'center', fill: BLUE, a });
  dxPanel(cw * .54, chh * .3, cw * .32, chh * .1, '#16202b', a);
  text('GENERAL POPULATION', cw * .7, chh * .37, { size: 2.6, align: 'center', fill: GREY, a });
  text('THEY NOTICE THE DETAILS', cw * .3, chh * .88, { size: 2.6, align: 'center', fill: PALE, a });
  text('THEY HAVE CHOICES', cw * .7, chh * .88, { size: 2.6, align: 'center', fill: GREY, a });
  chip('BUILT FOR PROFESSIONALS', fs(3), fs(4.5), { size: 3, a });
}
function sFormula(P) {
  const a = win(P, at('formula', 0), at('formula', .25), at('usable', 0), at('usable', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const parts = [['PRODUCTIVITY', BLUE], ['IMPACT', GREEN], ['SATISFACTION', AMBER]];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('formula', .15 + i * .14), at('formula', .32 + i * .14)); if (t <= 0) continue;
    const x = cw * (.08 + i * .3);
    dxPanel(x, chh * .34, cw * .26, chh * .2, '#16202b', a * t);
    text(parts[i][0], x + cw * .13, chh * .46, { size: 2.8, align: 'center', fill: parts[i][1], a: a * t });
    if (i < 2) text('+', x + cw * .28, chh * .47, { size: 3.6, align: 'center', fill: PALE, a: a * t });
  }
  const mult = ramp(P, at('formula', .55), at('formula', .8));
  text('× COLLABORATION', cw / 2, chh * .72, { size: 3.6, align: 'center', fill: PALE, a: a * mult });
  chip('GITHUB’S DEVEX FORMULA', fs(3), fs(4.5), { size: 3, a });
}
function sUsable(P) {
  const a = win(P, at('usable', 0), at('usable', .25), at('trust', 0), at('trust', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  dxPanel(cw * .08, chh * .3, cw * .4, chh * .4, '#16202b', a);
  text('USABLE', cw * .28, chh * .4, { size: 3.2, align: 'center', fill: BLUE, a });
  text('FAST BUILDS', cw * .28, chh * .5, { size: 2.6, align: 'center', fill: PALE, a });
  text('CLEAR APIS + DOCS', cw * .28, chh * .6, { size: 2.6, align: 'center', fill: PALE, a });
  dxGauge(cw * .28, chh * .66, fs(2.4), ramp(P, at('usable', .2), at('usable', .8)), GREEN, a);
  dxPanel(cw * .52, chh * .3, cw * .4, chh * .4, '#16202b', a);
  text('USEFUL', cw * .72, chh * .4, { size: 3.2, align: 'center', fill: GREEN, a });
  text('BREAKPOINTS', cw * .72, chh * .5, { size: 2.6, align: 'center', fill: PALE, a });
  text('BOILERPLATE DONE', cw * .72, chh * .6, { size: 2.6, align: 'center', fill: PALE, a });
  dot(cw * .72, chh * .66, fs(1.2), RED, a);
  chip('USABLE + USEFUL', fs(3), fs(4.5), { size: 3, a });
}
function sTrust(P) {
  const a = win(P, at('trust', 0), at('trust', .25), at('value', 0), at('value', .25)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const cx = cw * .28, cy = chh * .48, r = fs(7);
  ctx.globalAlpha = a; ctx.strokeStyle = GREEN; ctx.lineWidth = 3; ctx.beginPath();
  ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r * .8, cy - r * .5); ctx.lineTo(cx + r * .8, cy + r * .3);
  ctx.quadraticCurveTo(cx + r * .8, cy + r * .9, cx, cy + r); ctx.quadraticCurveTo(cx - r * .8, cy + r * .9, cx - r * .8, cy + r * .3);
  ctx.lineTo(cx - r * .8, cy - r * .5); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
  text('CREDIBLE', cx, cy + fs(.6), { size: 2.8, align: 'center', fill: GREEN, a });
  text('STABLE · SECURE · PREDICTABLE', cx, chh * .78, { size: 2.4, align: 'center', fill: GREY, a });
  const fx = cw * .68, fy = chh * .48;
  ring(fx, fy, fs(4), BLUE, 3, a);
  dxPath([[fx + fs(2.8), fy + fs(2.8)], [fx + fs(5), fy + fs(5)]], BLUE, a, 4);
  text('FINDABLE', fx, chh * .78, { size: 2.8, align: 'center', fill: BLUE, a });
  text('HELP YOU CAN LOCATE', fx, chh * .86, { size: 2.4, align: 'center', fill: GREY, a });
  chip('CREDIBLE + FINDABLE', fs(3), fs(4.5), { size: 3, a });
}
function sValue(P) {
  const a = ramp(P, at('value', 0), at('value', .3)); if (a <= 0) return;
  dxBg(SKY, DEEP);
  const parts = [['VALUABLE', GREEN, 'LESS TIME WASTED'], ['ACCESSIBLE', BLUE, 'MANY ROLES + STYLES'], ['DESIRABLE', AMBER, 'BEST-IN-CLASS']];
  for (let i = 0; i < 3; i++) {
    const t = ramp(P, at('value', .15 + i * .14), at('value', .32 + i * .14)); if (t <= 0) continue;
    const x = cw * (.08 + i * .3);
    dxPanel(x, chh * .36, cw * .26, chh * .24, '#16202b', a * t);
    text(parts[i][0], x + cw * .13, chh * .47, { size: 2.8, align: 'center', fill: parts[i][1], a: a * t });
    text(parts[i][2], x + cw * .13, chh * .55, { size: 2.2, align: 'center', fill: PALE, a: a * t });
  }
  text('SEVEN TRAITS GUIDE THE REST OF THIS BOOK', cw / 2, chh * .8, { size: 2.9, align: 'center', fill: PALE, a });
  chip('VALUABLE · ACCESSIBLE · DESIRABLE', fs(3), fs(4.5), { size: 3, a });
}

scrollStory(P => {
  sUxdef(P); sTraits(P); sJourneys(P); sToolchain(P); sChange(P); sImpact(P);
  sMultiplayer(P); sExperts(P); sFormula(P); sUsable(P); sTrust(P); sValue(P);
  paperTop(.6);
});
