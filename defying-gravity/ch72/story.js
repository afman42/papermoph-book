/* story.js — Defying Gravity, Chapter 70 "Look Ma, No Hands – Or Head": one scene per step, drawn from P alone. */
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
function sunDisc(x, y, r, a, dim) {
  dot(x, y, r, AMBER, a * (dim ? .35 : .95));
  ring(x, y, r * 1.25, AMBER, 2, a * (dim ? .25 : .6));
}
function clockFace(x, y, r, turns, col, a) {
  ring(x, y, r, col, 2, a);
  const ang = -Math.PI / 2 + turns * Math.PI * 2;
  ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang) * r * .8, y + Math.sin(ang) * r * .8); ctx.stroke(); ctx.globalAlpha = 1;
}
function doc(x, y, w, h, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#e8e2d0'; ctx.fillRect(x, y, w, h); ctx.globalAlpha = 1;
  ctx.globalAlpha = a * .7; ctx.fillStyle = GREY;
  for (let i = 0; i < 5; i++) ctx.fillRect(x + w * .12, y + h * (.15 + i * .16), w * .76, Math.max(1.5, h * .04));
  ctx.globalAlpha = 1;
}
function saucer(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 2.2, s * .55, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y - s * .35, s * .9, Math.PI, 0); ctx.fill(); ctx.globalAlpha = 1;
  dot(x - s * 1.2, y + s * .15, s * .22, AMBER, a); dot(x, y + s * .25, s * .22, GLOW, a); dot(x + s * 1.2, y + s * .15, s * .22, AMBER, a);
}
function horse(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 1.9, s * .75, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + s * 1.5, y - s * .3); ctx.lineTo(x + s * 2.3, y - s * 1.5); ctx.lineTo(x + s * 2.8, y - s * 1.3); ctx.lineTo(x + s * 1.9, y + s * .1); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * 1.5, y + s * .5, s * .28, s * 1.4); ctx.fillRect(x + s * 1.2, y + s * .5, s * .28, s * 1.4);
  ctx.beginPath(); ctx.moveTo(x - s * 1.8, y - s * .4); ctx.lineTo(x - s * 2.4, y + s * .9); ctx.lineTo(x - s * 1.6, y + s * .6); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function house(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x - s * 1.6, y - s * 1.2, s * 3.2, s * 2.2);
  ctx.beginPath(); ctx.moveTo(x - s * 1.9, y - s * 1.2); ctx.lineTo(x, y - s * 2.4); ctx.lineTo(x + s * 1.9, y - s * 1.2); ctx.closePath(); ctx.fill();
  ctx.fillStyle = AMBER; ctx.fillRect(x - s * .35, y - s * .4, s * .7, s * 1.4); ctx.globalAlpha = 1;
}
function tree(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = '#5a4632'; ctx.fillRect(x - s * .08, y - s * .6, s * .16, s * .6);
  ctx.fillStyle = GREEN; ctx.beginPath(); ctx.arc(x, y - s * 1.1, s * .55, 0, 7); ctx.arc(x - s * .4, y - s * .8, s * .38, 0, 7); ctx.arc(x + s * .4, y - s * .8, s * .38, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function ship(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(x - s * 2.4, y); ctx.lineTo(x + s * 2.4, y); ctx.lineTo(x + s * 1.8, y + s * .8); ctx.lineTo(x - s * 1.8, y + s * .8); ctx.closePath(); ctx.fill();
  ctx.fillRect(x - s * .8, y - s * 1.1, s * 1.6, s * 1.1); ctx.fillRect(x + s * .2, y - s * 1.8, s * .35, s * .8); ctx.globalAlpha = 1;
}
function plane(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath();
  ctx.ellipse(x, y, s * 2, s * .45, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * .2, y); ctx.lineTo(x - s * 1.2, y + s * 1.1); ctx.lineTo(x + s * .6, y + s * .2); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - s * 1.8, y); ctx.lineTo(x - s * 2.4, y - s * .9); ctx.lineTo(x - s * 1.2, y - s * .1); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
}
function car(x, y, s, col, a) {
  ctx.globalAlpha = a; ctx.fillStyle = col;
  ctx.fillRect(x - s * 1.9, y - s * .45, s * 3.8, s * .5);
  ctx.fillRect(x - s * .9, y - s * .85, s * 1.5, s * .45);
  ctx.beginPath(); ctx.arc(x - s * 1.3, y + s * .12, s * .4, 0, 7); ctx.arc(x + s * 1.3, y + s * .12, s * .4, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
}
function waves(y, a) {
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = 0; x <= cw; x += 8) { const yy = y + Math.sin(x * .05) * fs(.5); x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  ctx.stroke(); ctx.globalAlpha = 1;
}
function stars(a, seed) {
  const r = rng(seed);
  for (let i = 0; i < 26; i++) dot(r() * cw, r() * chh * .55, fs(.35), PALE, a * .7);
}
function capacitor(x, y, s, a) {
  ctx.globalAlpha = a; ctx.fillStyle = GLOW; ctx.fillRect(x - s * 1.6, y - s * 1.2, s * 3.2, s * .35); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.fillStyle = AMBER; ctx.fillRect(x - s * 1.6, y + s * .85, s * 3.2, s * .35); ctx.globalAlpha = 1;
  ctx.globalAlpha = a; ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.beginPath();
  ctx.moveTo(x, y - s * .85); ctx.lineTo(x, y + s * .85); ctx.stroke(); ctx.globalAlpha = 1;
}

function sCrabb(P) {
  const a = win(P, at('crabb', 0), at('crabb', .25), at('paris', 0), at('paris', .25)); if (a <= 0) return;
  bg('#12202c', DEEP);
  waves(chh * .6, a);
  waves(chh * .72, a);
  ship(cw * .5, chh * .42, fs(3), GREY, a);
  text('CHICHESTER HARBOR, JUNE 1956', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('SEALED UNTIL 2057', cw / 2, chh * .76, { size: 3, align: 'center', fill: RED, a });
  chip('NO HANDS — OR HEAD', fs(3), fs(4.5), { size: 3, a });
}

function sParis(P) {
  const a = win(P, at('paris', 0), at('paris', .25), at('vacuum', 0), at('vacuum', .25)); if (a <= 0) return;
  bg('#101a2e', DEEP);
  plane(cw * .5, chh * .4, fs(3.2), PALE, a);
  car(cw * .5, chh * .78, fs(2.6), GREY, a);
  doc(cw * .72, chh * .58, cw * .14, chh * .18, a);
  text('FIRST TRIP TO PARIS', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('SIX DAYS IN FRANCE', cw / 2, chh * .76, { size: 3, align: 'center', fill: GREY, a });
  chip('ORLY, JULY 1955', fs(3), fs(4.5), { size: 3, a });
}

function sVacuum(P) {
  const a = win(P, at('vacuum', 0), at('vacuum', .25), at('network', 0), at('network', .25)); if (a <= 0) return;
  bg('#141c2a', DEEP);
  capacitor(cw * .5, chh * .44, fs(3.4), a);
  ring(cw * .5, chh * .44, fs(6), GLOW, 2, a * .6);
  saucer(cw * .5, chh * .72, fs(2.4), PALE, a);
  text('10⁻⁶ MM HG · 70–220 KV', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('“DANGER IT WOULD FLY APART”', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('THRUST IN A VACUUM', fs(3), fs(4.5), { size: 3, a });
}

function sNetwork(P) {
  const a = win(P, at('network', 0), at('network', .25), at('russians', 0), at('russians', .25)); if (a <= 0) return;
  bg('#101820', DEEP);
  dot(cw * .25, chh * .4, fs(1.4), GLOW, a);
  dot(cw * .5, chh * .3, fs(1.4), AMBER, a);
  dot(cw * .75, chh * .42, fs(1.4), GLOW, a);
  dot(cw * .5, chh * .58, fs(1.4), PALE, a);
  ctx.globalAlpha = a; ctx.strokeStyle = GLOW; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(cw * .25, chh * .4); ctx.lineTo(cw * .5, chh * .3); ctx.lineTo(cw * .75, chh * .42); ctx.lineTo(cw * .5, chh * .58); ctx.closePath(); ctx.stroke(); ctx.globalAlpha = 1;
  text('ONE UNIT SUPPLIED', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('“CAROLINE TO CAROLINE”', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('A NETWORK OF SETS', fs(3), fs(4.5), { size: 3, a });
}

function sRussians(P) {
  const a = win(P, at('russians', 0), at('russians', .25), at('record', 0), at('record', .25)); if (a <= 0) return;
  bg('#1a1418', DEEP);
  stars(a, 70);
  figure(cw * .35, chh * .8, fs(2.6), GLOW, a);
  figure(cw * .65, chh * .8, fs(2.6), RED, a);
  doc(cw * .42, chh * .3, cw * .16, chh * .2, a);
  text('MONITOR AND ASSIST', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('“KEEP THE HUMANS OUT OF IT”', cw / 2, chh * .76, { size: 3, align: 'center', fill: RED, a });
  chip('THE RUSSIAN COUNTERPARTS', fs(3), fs(4.5), { size: 3, a });
}

function sRecord(P) {
  const a = win(P, at('record', 0), at('record', .25), at('impulse', 0), at('impulse', .25)); if (a <= 0) return;
  bg('#1c1810', DEEP);
  doc(cw * .38, chh * .3, cw * .24, chh * .34, a);
  figure(cw * .72, chh * .8, fs(2.4), '#e8e2d0', a);
  clockFace(cw * .2, chh * .3, fs(2.6), ramp(P, at('record', .2), at('record', .9)), AMBER, a);
  text('152 NUMBERED PAGES', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('“NOTES AND IDEAS”', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('RECORD BOOK NO. 1', fs(3), fs(4.5), { size: 3, a });
}

function sImpulse(P) {
  const a = win(P, at('impulse', 0), at('impulse', .25), at('berlin', 0), at('berlin', .25)); if (a <= 0) return;
  bg('#141c2a', DEEP);
  capacitor(cw * .35, chh * .44, fs(2.8), a);
  capacitor(cw * .65, chh * .44, fs(2.8), a);
  clockFace(cw * .5, chh * .74, fs(2.6), ramp(P, at('impulse', .2), at('impulse', .9)) * 2, GLOW, a);
  text('FEB 26, 1956', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('APR 7, 1956', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('THE IMPULSE EFFECT', fs(3), fs(4.5), { size: 3, a });
}

function sBerlin(P) {
  const a = win(P, at('berlin', 0), at('berlin', .25), at('compromised', 0), at('compromised', .25)); if (a <= 0) return;
  bg('#141210', DEEP);
  house(cw * .3, chh * .34, fs(2.6), '#39424d', a);
  house(cw * .7, chh * .34, fs(2.6), '#2c3a44', a);
  ctx.globalAlpha = a; ctx.strokeStyle = AMBER; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cw * .18, chh * .62); ctx.lineTo(cw * .82, chh * .62); ctx.stroke(); ctx.globalAlpha = 1;
  figure(cw * .5, chh * .8, fs(2.2), '#e8e2d0', a);
  text('13 FEET UNDER BERLIN', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('“SOMETHING’S NOT RIGHT”', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('THE BERLIN TUNNEL', fs(3), fs(4.5), { size: 3, a });
}

function sCompromised(P) {
  const a = win(P, at('compromised', 0), at('compromised', .25), at('cheltenham', 0), at('cheltenham', .25)); if (a <= 0) return;
  bg('#1a1216', DEEP);
  doc(cw * .3, chh * .32, cw * .2, chh * .28, a);
  doc(cw * .54, chh * .4, cw * .2, chh * .28, a);
  figure(cw * .78, chh * .8, fs(2.4), RED, a);
  text('APRIL 1956: “DISCOVERED”', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('GEORGE BLAKE, 42 YEARS', cw / 2, chh * .76, { size: 3, align: 'center', fill: RED, a });
  chip('BETRAYED FROM THE ONSET', fs(3), fs(4.5), { size: 3, a });
}

function sCheltenham(P) {
  const a = win(P, at('cheltenham', 0), at('cheltenham', .25), at('listening', 0), at('listening', .25)); if (a <= 0) return;
  bg('#1a2014', DEEP);
  horse(cw * .45, chh * .54, fs(3.2), AMBER, a);
  figure(cw * .74, chh * .8, fs(2.4), '#e8e2d0', a);
  clockFace(cw * .2, chh * .28, fs(2.4), ramp(P, at('cheltenham', .2), at('cheltenham', .8)), PALE, a);
  text('CHELTENHAM FESTIVAL', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('THE GOLD CUP', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('LEARNING HORSES AT 4 A.M.', fs(3), fs(4.5), { size: 3, a });
}

function sListening(P) {
  const a = win(P, at('listening', 0), at('listening', .25), at('portsmouth', 0), at('portsmouth', .25)); if (a <= 0) return;
  bg('#101a24', DEEP);
  ring(cw * .5, chh * .42, fs(4), GLOW, 2, a);
  ring(cw * .5, chh * .42, fs(6), GLOW, 2, a * .5);
  dot(cw * .5, chh * .42, fs(1.4), AMBER, a);
  figure(cw * .5, chh * .86, fs(2.2), '#e8e2d0', a);
  text('CHELTENHAM = GCHQ', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('LINKS WITH MOSCOW SHUT DOWN', cw / 2, chh * .76, { size: 3, align: 'center', fill: GLOW, a });
  chip('WHIPPED OUT FULL-GROWN', fs(3), fs(4.5), { size: 3, a });
}

function sPortsmouth(P) {
  const a = win(P, at('portsmouth', 0), at('portsmouth', .25), at('scarves', 0), at('scarves', .25)); if (a <= 0) return;
  bg('#12202c', DEEP);
  ship(cw * .5, chh * .44, fs(3.4), GREY, a);
  waves(chh * .66, a);
  waves(chh * .78, a);
  text('THE ORDZHONIKIDZE BERTH', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('WEEKS BEFORE CRABB', cw / 2, chh * .76, { size: 3, align: 'center', fill: GREY, a });
  chip('PORTSMOUTH HARBOR', fs(3), fs(4.5), { size: 3, a });
}

function sScarves(P) {
  const a = ramp(P, at('scarves', 0), at('scarves', .3)); if (a <= 0) return;
  bg('#141c2a', DEEP);
  ship(cw * .5, chh * .5, fs(3.6), PALE, a);
  waves(chh * .72, a);
  stars(a, 29);
  text('HERMES SCARVES · A PURSE', cw / 2, chh * .68, { size: 3, align: 'center', fill: PALE, a });
  text('MARCH 29, 1956', cw / 2, chh * .76, { size: 3, align: 'center', fill: AMBER, a });
  chip('HOME ON THE LIBERTÉ', fs(3), fs(4.5), { size: 3, a });
}


scrollStory(P => {
  sCrabb(P); sParis(P); sVacuum(P); sNetwork(P); sRussians(P); sRecord(P); sImpulse(P); sBerlin(P); sCompromised(P); sCheltenham(P); sListening(P); sPortsmouth(P); sScarves(P);
  paperTop(.6);
});
