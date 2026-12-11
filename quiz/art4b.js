/* QUIZ1 art redraw round 3, file B: scene 6 (Kites on the Hill) and scene 18 (Counting Stars). Overrides art.js. */
(function () {
'use strict';
var A = window.QUIZ_ART; if (!A) return;
var base = A.scene, cc = 0;

function RNG(seed) { var a = (seed * 2654435761) >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function F(n) { return Math.round(n * 10) / 10; }
function F2(n) { return Math.round(n * 100) / 100; }
function pt(x, y) { return F(x) + ',' + F(y); }
function sm(p, closed) {
  var n = p.length, d = 'M' + pt(p[0][0], p[0][1]), m = closed ? n : n - 1;
  for (var i = 0; i < m; i++) {
    var p0 = p[closed ? (i - 1 + n) % n : Math.max(i - 1, 0)], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[closed ? (i + 2) % n : Math.min(i + 2, n - 1)];
    d += 'C' + pt(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6) + ' ' + pt(p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6) + ' ' + pt(p2[0], p2[1]);
  }
  return d + (closed ? 'Z' : '');
}
function cont(d) { return d.replace(/^M/, 'L'); }
function blob(cx, cy, rx, ry, r, o) {
  o = o || {}; var n = o.n || 7, big = Math.max(rx, ry); if (big < 2.5) n = Math.min(n, 4); else if (big < 6) n = Math.min(n, 5); var  irr = o.irr == null ? 0.12 : o.irr, rot = o.rot || 0, a0 = r() * 6.283, p = [], cs = Math.cos(rot), sn = Math.sin(rot);
  for (var i = 0; i < n; i++) { var a = a0 + i / n * 6.2832, k = 1 + (r() - 0.5) * 2 * irr, x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k; p.push([cx + x * cs - y * sn, cy + x * sn + y * cs]); }
  return sm(p, true);
}
function place(d, x, y, ang, sx, sy) {
  var ca = Math.cos(ang || 0), sa = Math.sin(ang || 0); sx = sx == null ? 1 : sx; sy = sy == null ? sx : sy;
  return d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (m, a, b) { var px = a * sx, py = b * sy; return pt(x + px * ca - py * sa, y + px * sa + py * ca); });
}
function P(d, fill, ex) { return '<path d="' + d + '" fill="' + fill + '"' + (ex ? ' ' + ex : '') + '/>'; }
function K(d, col, w, op, ex) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '"' + (op != null ? ' stroke-opacity="' + op + '"' : '') + ' stroke-linecap="round"' + (ex ? ' ' + ex : '') + '/>'; }
function lerp(a, b, t) { return a + (b - a) * t; }
function Ctx(u, seed) {
  var c = { u: u, r: RNG(seed), defs: [] };
  function st(a) { var s = ''; for (var i = 0; i < a.length; i++) s += '<stop offset="' + a[i][0] + '" stop-color="' + a[i][1] + '"' + (a[i][2] != null ? ' stop-opacity="' + a[i][2] + '"' : '') + '/>'; return s; }
  c.lg = function (n, x1, y1, x2, y2, s) { c.defs.push('<linearGradient id="' + u + n + '" gradientUnits="userSpaceOnUse" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' + st(s) + '</linearGradient>'); return 'url(#' + u + n + ')'; };
  c.bg = function (n, x1, y1, x2, y2, s) { c.defs.push('<linearGradient id="' + u + n + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' + st(s) + '</linearGradient>'); return 'url(#' + u + n + ')'; };
  c.rg = function (n, cx, cy, rad, s) { c.defs.push('<radialGradient id="' + u + n + '" gradientUnits="userSpaceOnUse" cx="' + F(cx) + '" cy="' + F(cy) + '" r="' + F(rad) + '">' + st(s) + '</radialGradient>'); return 'url(#' + u + n + ')'; };
  c.og = function (n, cx, cy, rad, s) { c.defs.push('<radialGradient id="' + u + n + '" cx="' + cx + '" cy="' + cy + '" r="' + rad + '">' + st(s) + '</radialGradient>'); return 'url(#' + u + n + ')'; };
  return c;
}
function U(c, id, x, y, ang, sx, sy, fill) {
  return '<use href="#' + c.u + id + '" transform="translate(' + pt(x, y) + ')' + (ang ? ' rotate(' + F(ang * 57.296) + ')' : '') + ' scale(' + F2(sx) + (sy == null ? '' : ',' + F2(sy)) + ')"' + (fill ? ' fill="' + fill + '"' : '') + '/>';
}
function glow(c, n, x, y, rad, col, a) { return P(blob(x, y, rad, rad, c.r, { n: 8, irr: 0.03 }), c.rg(n, x, y, rad, [[0, col, a], [0.4, col, a * 0.38], [1, col, 0]])); }
function wrap(c, body, filters) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice"><defs>' + c.defs.join('') + filters + '</defs>' + body + '</svg>';
}
function blurF(id, sd) { return '<filter id="' + id + '" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="' + sd + '"/></filter>'; }
function dispF(id, bf, sc, seed) { return '<filter id="' + id + '" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency="' + bf + '" numOctaves="2" seed="' + seed + '" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="' + sc + '" xChannelSelector="R" yChannelSelector="G"/></filter>'; }
var STAR = 'M0,-1C0.1,-0.15 0.15,-0.1 1,0C0.15,0.1 0.1,0.15 0,1C-0.1,0.15 -0.15,0.1 -1,0C-0.15,-0.1 -0.1,-0.15 0,-1Z';
function yAt(pts, x) { for (var i = 0; i < pts.length - 1; i++) if (x <= pts[i + 1][0]) { var t = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]); return lerp(pts[i][1], pts[i + 1][1], Math.max(0, t)); } return pts[pts.length - 1][1]; }

function hillPath(pts, bot) { return sm(pts) + 'L' + pt(pts[pts.length - 1][0], bot) + 'L' + pt(pts[0][0], bot) + 'Z'; }
function ribbon(pts, w0, w1) {
  var L = [], R = [], n = pts.length, i;
  for (i = 0; i < n; i++) {
    var a = pts[Math.min(i + 1, n - 1)], b = pts[Math.max(i - 1, 0)], tx = a[0] - b[0], ty = a[1] - b[1], tl = Math.sqrt(tx * tx + ty * ty) || 1, nx = -ty / tl, ny = tx / tl, w = lerp(w0, w1, i / (n - 1)) / 2;
    L.push([pts[i][0] + nx * w, pts[i][1] + ny * w]); R.push([pts[i][0] - nx * w, pts[i][1] - ny * w]);
  }
  return sm(L) + cont(sm(R.slice().reverse())) + 'Z';
}
function rotP(p, x, y, ang, s) { var ca = Math.cos(ang), sa = Math.sin(ang); s = s || 1; return [x + (p[0] * ca - p[1] * sa) * s, y + (p[0] * sa + p[1] * ca) * s]; }
function bladeD(x, y, h, ln, w) { return 'M' + pt(x - w, y) + 'Q' + pt(x + ln * 0.25 - w * 0.5, y - h * 0.6) + ' ' + pt(x + ln, y - h) + 'Q' + pt(x + ln * 0.5 + w * 0.6, y - h * 0.55) + ' ' + pt(x + w, y) + 'Z'; }
function bladeEdge(x, y, h, ln, w) { return 'M' + pt(x + w, y) + 'Q' + pt(x + ln * 0.5 + w * 0.6, y - h * 0.55) + ' ' + pt(x + ln, y - h); }
var PETAL = 'M0,0C2.4,-1.4 4.2,-4.6 0,-8C-4.2,-4.6 -2.4,-1.4 0,0Z';

/* =================== SCENE 6 : KITES ON THE HILL =================== */
function s6(u) {
  var c = Ctx(u, 6063), r = c.r, o = '', i, j, k, SX = 520, SY = 34, idn = 0;
  function G() { return 'q' + (++idn); }
  c.defs.push('<path id="' + u + 'st" d="' + place(STAR, 0, 0, 0, 10) + '"/>');
  c.defs.push('<path id="' + u + 'pt" d="' + PETAL + '"/>');
  /* sky */
  o += '<rect width="640" height="256" fill="' + c.lg('sk', 0, 0, 0, 150, [[0, '#2f86d8'], [0.3, '#5aa9e8'], [0.62, '#9ad2f2'], [0.88, '#d6eff4'], [1, '#fdf1d6']]) + '"/>';
  o += glow(c, 'sg', SX, SY, 380, '#fff8dc', 0.95);
  o += glow(c, 'sg2', SX, SY, 120, '#fffbe6', 0.95);
  var rays = '', rgr = c.rg('ry', SX, SY, 360, [[0, '#fffbe0', 0.5], [0.5, '#fff0c0', 0.16], [1, '#fff0c0', 0]]);
  for (i = 0; i < 9; i++) { var ra = 1.5 + i / 8 * 1.5 + (r() - 0.5) * 0.12, rw = 0.025 + r() * 0.04; rays += P('M' + pt(SX, SY) + 'L' + pt(SX + Math.cos(ra - rw) * 380, SY + Math.sin(ra - rw) * 380) + 'L' + pt(SX + Math.cos(ra + rw) * 380, SY + Math.sin(ra + rw) * 380) + 'Z', rgr, 'opacity="' + F2(0.3 + r() * 0.5) + '"'); }
  o += '<g filter="url(#' + u + 'rb)">' + rays + '</g>';
  o += P(blob(SX, SY, 17, 17, r, { n: 10, irr: 0.01 }), c.rg('sd', SX, SY, 17, [[0, '#ffffff'], [0.7, '#fffbe2'], [1, '#ffe9a0']]));
  /* cumulus clouds: lit tops (sun upper right), shaded undersides */
  var cgr = c.bg('cgr', 0, 0, 0, 1, [[0, '#ffffff'], [0.45, '#f1f6ff'], [1, '#bccbe8']]);
  var cgr2 = c.bg('cgr2', 0, 0, 0, 1, [[0, '#ffffff'], [0.5, '#e8f0fc'], [1, '#a9bde0']]);
  function cumulus(x, y, w, h, n) {
    var D = '', i2, lumps = [], bot = y + h * 0.3, nl;
    for (i2 = 0; i2 < n; i2++) {
      var t = (i2 + 0.5) / n, env = Math.sin(Math.PI * t), ry = h * (0.2 + 0.36 * env) * (0.8 + 0.4 * r()), rx = w / n * (1.55 + r() * 0.5);
      lumps.push([x - w * 0.92 + 1.84 * w * t, bot - ry * 0.72, rx, ry]);
    }
    nl = lumps.length;
    var m = Math.max(2, Math.round(n / 3));
    for (i2 = 0; i2 < m; i2++) { var t2 = 0.28 + 0.44 * (i2 + 0.5) / m, ry2 = h * (0.26 + 0.16 * r()), rx2 = w * 0.3 * (0.8 + 0.4 * r()), base = bot - h * (0.3 + 0.18 * r()); lumps.push([x - w * 0.92 + 1.84 * w * t2 + w * 0.1, base - ry2 * 0.5, rx2, ry2]); }
    D += P(blob(x, bot - h * 0.08, w * 1.02, h * 0.26, r, { n: 9, irr: 0.05 }), '#b3c4e6', 'opacity=".5"');
    for (i2 = 0; i2 < lumps.length; i2++) D += P(blob(lumps[i2][0], lumps[i2][1], lumps[i2][2], lumps[i2][3], r, { n: 6, irr: 0.1 }), i2 % 2 ? cgr : cgr2);
    for (i2 = 0; i2 < lumps.length; i2++) { var L = lumps[i2]; D += P(blob(L[0] + L[2] * 0.2, L[1] - L[3] * 0.26, L[2] * 0.66, L[3] * 0.5, r, { n: 5, irr: 0.12 }), '#ffffff', 'opacity=".92"'); }
    D += P('M' + pt(x - w * 0.98, bot - 1) + 'Q' + pt(x, bot + h * 0.2) + ' ' + pt(x + w * 1.0, bot - 1) + 'Q' + pt(x, bot - h * 0.18) + ' ' + pt(x - w * 0.98, bot - 1) + 'Z', c.bg(G(), 0, 0, 0, 1, [[0, '#bccbe8', 0.0], [0.6, '#a9bde2', 0.55], [1, '#98aedb', 0.8]]));
    var rim = []; for (i2 = 0; i2 < nl; i2++) rim.push([lumps[i2][0] + lumps[i2][2] * 0.3, lumps[i2][1] - lumps[i2][3] * 0.96]);
    D += K(sm(rim), '#fffdf0', 1.1, 0.8);
    for (i2 = nl; i2 < lumps.length; i2++) D += K(sm([[lumps[i2][0] - lumps[i2][2] * 0.5, lumps[i2][1] - lumps[i2][3] * 0.8], [lumps[i2][0] + lumps[i2][2] * 0.2, lumps[i2][1] - lumps[i2][3]], [lumps[i2][0] + lumps[i2][2] * 0.8, lumps[i2][1] - lumps[i2][3] * 0.5]]), '#fffdf0', 0.9, 0.7);
    return D;
  }
  var cz = '';
  cz += cumulus(120, 66, 105, 40, 7) + cumulus(430, 40, 92, 26, 7) + cumulus(600, 104, 70, 22, 6) + cumulus(300, 116, 130, 14, 8);
  cz += cumulus(210, 22, 50, 12, 4);
  o += '<g filter="url(#' + u + 'cd)">' + cz + '</g>';
  /* far sea and far coast */
  var HZ = 126;
  o += P('M-10,' + HZ + 'L650,' + HZ + 'L650,152L-10,152Z', c.lg('sea', 0, HZ, 0, 152, [[0, '#cfeaf0'], [0.3, '#8fd0dc'], [1, '#5cb4c8']]));
  for (i = 0; i < 16; i++) { var gx = 200 + r() * 290, gy = HZ + 2 + r() * 12; o += K('M' + pt(gx - 4 - r() * 8, gy) + 'Q' + pt(gx, gy - 0.6) + ' ' + pt(gx + 4 + r() * 8, gy + 0.2), '#ffffff', 0.7, 0.4 + r() * 0.4); }
  o += P(sm([[300, HZ + 1], [312, HZ - 3.5], [330, HZ - 5], [350, HZ - 2.5], [368, HZ + 1]]) + 'Z', '#b3cfe0', 'opacity=".8"');
  o += P('M' + pt(418, HZ + 9) + 'L' + pt(434, HZ + 9) + 'L' + pt(431, HZ + 11) + 'L' + pt(420, HZ + 11) + 'Z', '#ffffff', 'opacity=".9"') + P('M' + pt(426, HZ + 8.6) + 'L' + pt(426, HZ - 2) + 'L' + pt(433, HZ + 8.6) + 'Z', '#fff8ea') + P('M' + pt(425, HZ + 8.6) + 'L' + pt(425, HZ + 0.5) + 'L' + pt(419, HZ + 8.6) + 'Z', '#ffc4b0');
  var R1 = [[-10, 98], [50, 92], [110, 100], [170, 112], [215, 122], [240, 130]];
  var R1b = [[420, 132], [470, 116], [530, 104], [590, 96], [650, 100]];
  o += P(sm(R1) + 'L240,140L-10,140Z', c.lg('f1', 0, 92, 0, 140, [[0, '#b7cfe2'], [1, '#d6e8ee']])) + P(sm(R1b) + 'L650,140L420,140Z', c.lg('f1b', 0, 96, 0, 140, [[0, '#b7cfe2'], [1, '#d6e8ee']]));
  o += K(sm(R1), '#f4f8f4', 1, 0.7) + K(sm(R1b), '#f4f8f4', 1, 0.7);
  /* village hill R2 */
  var R2 = [[-10, 146], [60, 138], [140, 142], [220, 152], [320, 158], [400, 152], [460, 140], [520, 130], [590, 126], [650, 128]];
  o += P(hillPath(R2, 262), c.lg('h2', 0, 126, 0, 170, [[0, '#a9d2a2'], [0.5, '#9ccb9a'], [1, '#86bc92']]));
  o += K(sm(R2), '#f6f6c4', 1, 0.6);
  var vz = '';
  function house(x, y, s, roof) {
    return P('M' + pt(x - s * 0.9, y) + 'L' + pt(x + s * 0.9, y) + 'L' + pt(x + s * 0.9, y - s) + 'L' + pt(x - s * 0.9, y - s) + 'Z', '#f4ead4') + P('M' + pt(x + s * 0.1, y) + 'L' + pt(x + s * 0.9, y) + 'L' + pt(x + s * 0.9, y - s) + 'L' + pt(x + s * 0.1, y - s) + 'Z', '#fff6e0') + P('M' + pt(x - s * 1.1, y - s) + 'L' + pt(x, y - s * 1.8) + 'L' + pt(x + s * 1.1, y - s) + 'Z', roof) + P('M' + pt(x, y - s * 1.8) + 'L' + pt(x + s * 1.1, y - s) + 'L' + pt(x + s * 0.1, y - s) + 'Z', '#ffd9c4', 'opacity=".55"') + P('M' + pt(x - s * 0.6, y - s * 0.3) + 'l' + pt(s * 0.35, 0) + 'l0,' + F(-s * 0.4) + 'l' + pt(-s * 0.35, 0) + 'Z', '#8a9ab0', 'opacity=".7"');
  }
  var hx = [[452, 4.5], [468, 5.5], [486, 5], [502, 6.2], [520, 5.2], [538, 6], [556, 5], [574, 4.6], [478, 3.6], [530, 3.8], [596, 4]];
  for (i = 0; i < hx.length; i++) { var yy = yAt(R2, hx[i][0]) + 4 + (i % 3) * 3 + (i > 7 ? 3 : 0); vz += house(hx[i][0], yy, hx[i][1], i % 3 === 1 ? '#e0705a' : i % 3 === 2 ? '#d9866a' : '#cf5f50'); }
  vz += P('M' + pt(506, yAt(R2, 506) + 2) + 'L' + pt(506, yAt(R2, 506) - 20) + 'L' + pt(509, yAt(R2, 509) - 26) + 'L' + pt(512, yAt(R2, 512) - 20) + 'L' + pt(512, yAt(R2, 512) + 2) + 'Z', '#f4ead4') + P('M' + pt(505, yAt(R2, 506) - 20) + 'L' + pt(509, yAt(R2, 509) - 32) + 'L' + pt(513.4, yAt(R2, 512) - 20) + 'Z', '#cf5f50');
  for (i = 0; i < 5; i++) { var tx = 440 + r() * 170, ty = yAt(R2, tx) + 7 + r() * 8; vz += P(blob(tx, ty - 4, 5 + r() * 4, 4 + r() * 3, r, { n: 6, irr: 0.15 }), i % 2 ? '#7fb391' : '#8fc19a') + P(blob(tx + 1.4, ty - 5.4, 3, 2.2, r, { n: 5 }), '#cbe8a8', 'opacity=".6"'); }
  o += vz;
  o += P(blob(320, 148, 360, 10, r, { n: 9 }), c.bg(G(), 0, 0, 0, 1, [[0, '#eaf6e8', 0], [0.5, '#eaf6e8', 0.6], [1, '#eaf6e8', 0]]));
  /* R3 farmland hill with curved fields */
  var R3 = [[-10, 166], [80, 158], [180, 164], [280, 174], [380, 176], [460, 166], [540, 158], [650, 158]];
  o += P(hillPath(R3, 262), c.lg('h3', 0, 156, 0, 200, [[0, '#a8d46a'], [0.3, '#86bd66'], [1, '#5ea468']]));
  var fz = [[120, 176, 46, 6, '#dfe58a'], [200, 184, 40, 5, '#efdc9a'], [470, 172, 46, 6, '#dfe58a'], [550, 170, 40, 5, '#efdc9a'], [60, 172, 30, 5, '#e6e592'], [610, 168, 30, 5, '#cfe27e'], [400, 184, 34, 4, '#e8e090']];
  for (i = 0; i < fz.length; i++) { o += P(blob(fz[i][0], fz[i][1], fz[i][2], fz[i][3], r, { n: 7, irr: 0.1, rot: (r() - 0.5) * 0.14 }), fz[i][4], 'opacity=".7"'); for (j = 0; j < 2; j++) o += K('M' + pt(fz[i][0] - fz[i][2] * 0.8, fz[i][1] - 2 + j * 1.5) + 'Q' + pt(fz[i][0], fz[i][1] - 2.6 + j * 1.5) + ' ' + pt(fz[i][0] + fz[i][2] * 0.8, fz[i][1] - 1.6 + j * 1.5), '#9bb85a', 0.4, 0.45); }
  o += K(sm(R3), c.lg('rim3', 100, 0, 600, 0, [[0, '#fff6b0', 0], [0.6, '#fff8bc', 0.9], [1, '#fff6b0', 0.4]]), 1.3, 0.9);
  var hedges = [[30, 8], [95, 14], [150, 10], [205, 18], [430, 16], [480, 8], [540, 14], [595, 6]];
  for (i = 0; i < hedges.length; i++) { var hp = [], hx0 = hedges[i][0], hl = 26 + r() * 22; for (j = 0; j < 5; j++) { var hxp = hx0 + j * hl / 4; hp.push([hxp, yAt(R3, hxp) + hedges[i][1] + Math.sin(j * 1.7 + i) * 2.2 + j * 0.9]); } o += K(sm(hp), '#5f9a58', 1.8, 0.75) + K(sm(hp.map(function (p2) { return [p2[0] + 0.5, p2[1] - 0.9]; })), '#d4ea88', 0.7, 0.8); }
  /* cloud shadows on the farmland */
  var sz = P(blob(250, 172, 110, 7, r, { n: 8 }), '#2f6a6a', 'opacity=".3"') + P(blob(520, 178, 80, 6, r, { n: 8 }), '#2f6a6a', 'opacity=".26"');
  o += '<g filter="url(#' + u + 'cs)">' + sz + '</g>';
  /* HM mid hill with winding path */
  var HM = [[-10, 190], [70, 182], [150, 180], [230, 186], [310, 196], [400, 200], [490, 194], [570, 186], [650, 184]];
  o += P(hillPath(HM, 262), c.lg('hm', 0, 180, 0, 230, [[0, '#c4e060'], [0.25, '#8fc650'], [0.7, '#58a050'], [1, '#3f8a4c']]));
  o += K(sm(HM), c.lg('rim4', 60, 0, 620, 0, [[0, '#fff6b0', 0], [0.55, '#fffac4', 0.95], [1, '#fff6b0', 0.5]]), 1.5, 1);
  var wp = [[520, 262, 20], [500, 232, 14], [530, 214, 10], [520, 200, 7], [540, 190, 4.5]];
  var pl = [], pr = [];
  for (i = 0; i < wp.length; i++) { var pa = wp[Math.min(i + 1, wp.length - 1)], pb = wp[Math.max(i - 1, 0)], tx6 = pa[0] - pb[0], ty6 = pa[1] - pb[1], tl = Math.sqrt(tx6 * tx6 + ty6 * ty6) || 1, nx = -ty6 / tl, ny = tx6 / tl; pl.push([wp[i][0] + nx * wp[i][2] * 0.5, wp[i][1] + ny * wp[i][2] * 0.2]); pr.push([wp[i][0] - nx * wp[i][2] * 0.5, wp[i][1] - ny * wp[i][2] * 0.2]); }
  o += P(sm(pl) + cont(sm(pr.slice().reverse())) + 'Z', c.lg('pth', 0, 262, 0, 188, [[0, '#e8c47a'], [1, '#f6dca0']])) + K(sm(pl), '#fff3c4', 0.8, 0.8);
  for (i = 0; i < 30; i++) { var sx = r() * 640, sy = yAt(HM, sx) + 4 + r() * 28, ln = 5 + r() * 8; o += K('M' + pt(sx, sy) + 'Q' + pt(sx + ln * 0.5, sy - 1.8) + ' ' + pt(sx + ln, sy - 0.6), i % 2 ? '#e4f08a' : '#3f8a48', 0.7, 0.4); }
  /* a small tree on HM (branching, lit from the right) */
  function lilTree(x, y, s) {
    var D = '';
    D += P(blob(x - 10 * s, y + 1, 18 * s, 2.6 * s, r, { n: 7 }), '#2f6a40', 'opacity=".35"');
    D += P('M' + pt(x - 1.8 * s, y) + 'Q' + pt(x - 1 * s, y - 10 * s) + ' ' + pt(x - 2 * s, y - 18 * s) + 'L' + pt(x + 1.4 * s, y - 18 * s) + 'Q' + pt(x + 1 * s, y - 9 * s) + ' ' + pt(x + 2.2 * s, y) + 'Z', '#7a5a46');
    D += K('M' + pt(x + 1.6 * s, y - 1) + 'Q' + pt(x + 0.8 * s, y - 10 * s) + ' ' + pt(x + 1 * s, y - 17 * s), '#e8c690', 0.7, 0.8);
    D += K('M' + pt(x - 0.4 * s, y - 14 * s) + 'Q' + pt(x - 5 * s, y - 18 * s) + ' ' + pt(x - 8 * s, y - 24 * s) + 'M' + pt(x + 0.4 * s, y - 14 * s) + 'Q' + pt(x + 5 * s, y - 19 * s) + ' ' + pt(x + 8 * s, y - 25 * s), '#7a5a46', 1.1 * s, 1);
    var cs = [[-9, -26, 7, 5.4], [0, -31, 8.4, 6], [9, -27, 7, 5.4], [-4, -22, 6, 4.5], [5, -22, 6.4, 4.6], [-12, -20, 4.4, 3.4], [13, -21, 4.4, 3.4]];
    for (i = 0; i < cs.length; i++) D += P(blob(x + cs[i][0] * s, y + cs[i][1] * s, cs[i][2] * s, cs[i][3] * s, r, { n: 7, irr: 0.14 }), c.og(G(), 0.7, 0.3, 0.9, [[0, '#a6d65a'], [0.5, '#4f9a48'], [1, '#2f7442']]));
    for (i = 0; i < cs.length; i++) D += P(blob(x + (cs[i][0] + 1.6) * s, y + (cs[i][1] - 1.4) * s, cs[i][2] * 0.55 * s, cs[i][3] * 0.45 * s, r, { n: 5, irr: 0.14 }), '#e4f58a', 'opacity=".75"');
    return D;
  }
  o += lilTree(112, yAt(HM, 112) + 3, 1.35) + lilTree(580, yAt(HM, 580) + 3, 1.1) + lilTree(95, yAt(HM, 95) + 2, 0.85);
  /* ===== foreground hilltop with the stake ===== */
  var FG = [[-10, 228], [50, 218], [120, 208], [190, 203], [250, 205], [320, 212], [400, 222], [480, 228], [560, 224], [650, 214]];
  o += P(hillPath(FG, 264), c.lg('hf', 0, 200, 0, 256, [[0, '#d4ea64'], [0.14, '#98cc4c'], [0.5, '#56a24c'], [1, '#2f7a4a']]));
  o += P(blob(330, 214, 120, 14, r, { n: 8, irr: 0.06 }), '#fff2a0', 'opacity=".12"');
  o += K(sm(FG), c.lg('rim5', 0, 0, 640, 0, [[0, '#fff3a8', 0.2], [0.35, '#fffbc8', 0.95], [1, '#fff3a8', 0.95]]), 1.8, 1);
  var KX = 226, KY = 205;
  /* grass patches lit/shaded on the slope */
  for (i = 0; i < 26; i++) { var px = r() * 640, py = yAt(FG, px) + 6 + r() * 36; o += P(blob(px, py, 14 + r() * 24, 2 + r() * 2, r, { n: 6 }), r() < 0.5 ? '#c4e060' : '#3f8a46', 'opacity=".22"'); }
  /* stake (small post) with spool of string */
  o += P('M' + pt(KX - 3, KY + 3) + 'Q' + pt(KX - 26, KY + 6) + ' ' + pt(KX - 50, KY + 5) + 'Q' + pt(KX - 28, KY + 1.4) + ' ' + pt(KX - 4, KY - 1) + 'Z', '#2f7040', 'opacity=".5"');
  o += P('M' + pt(KX - 3, KY + 4) + 'Q' + pt(KX - 3.2, KY - 8) + ' ' + pt(KX - 2.6, KY - 18) + 'L' + pt(KX + 0.4, KY - 20.5) + 'L' + pt(KX + 3.2, KY - 18) + 'Q' + pt(KX + 3, KY - 8) + ' ' + pt(KX + 3.4, KY + 4) + 'Z', c.bg(G(), 0, 0, 1, 0, [[0, '#8a5a3a'], [0.55, '#b88454'], [1, '#e8b878']]));
  o += K('M' + pt(KX + 3, KY + 3) + 'Q' + pt(KX + 2.8, KY - 8) + ' ' + pt(KX + 3, KY - 18), '#ffe2a8', 0.9, 0.9) + K('M' + pt(KX - 1.2, KY) + 'Q' + pt(KX - 1.6, KY - 8) + ' ' + pt(KX - 1, KY - 16) + 'M' + pt(KX + 0.6, KY - 3) + 'l0.2,-9', '#6a4228', 0.5, 0.6);
  o += P('M' + pt(KX - 2.6, KY - 18) + 'L' + pt(KX + 0.4, KY - 20.5) + 'L' + pt(KX + 3.2, KY - 18) + 'Q' + pt(KX + 0.4, KY - 17) + ' ' + pt(KX - 2.6, KY - 18) + 'Z', '#f0c88a');
  for (i = 0; i < 4; i++) o += K('M' + pt(KX - 3.6, KY - 9 - i * 1.3) + 'Q' + pt(KX, KY - 7.6 - i * 1.3) + ' ' + pt(KX + 3.8, KY - 9.4 - i * 1.3), '#fff0d0', 0.9, 0.95);
  o += P(blob(KX - 0.5, KY - 11, 1.6, 1.6, r, { n: 5 }), '#e0603f');
  /* spool of string on the ground */
  var spx = KX + 17, spy = KY + 7;
  o += P(blob(spx - 3, spy + 2, 8, 1.8, r, { n: 6 }), '#2f6a3c', 'opacity=".45"');
  o += P(blob(spx, spy, 5.4, 3.4, r, { n: 8, irr: 0.04 }), c.og(G(), 0.4, 0.3, 0.9, [[0, '#ffe8c4'], [1, '#e8946a']]));
  for (i = 0; i < 3; i++) o += K(blob(spx, spy, 4.4 - i * 1.2, 2.6 - i * 0.7, r, { n: 7, irr: 0.03 }), '#fff6e4', 0.5, 0.8);
  o += K('M' + pt(spx - 4, spy) + 'Q' + pt(KX + 8, KY + 4) + ' ' + pt(KX + 2, KY - 3), '#fff6e4', 0.6, 0.9);

  /* ===== kites ===== */
  var KN = [KX + 0.4, KY - 12];
  function tailPts(p0, ang0, len, amp, per, n, drift) {
    var out = [], q;
    for (q = 0; q < n; q++) { var t = q / (n - 1), lx = Math.sin(t * per) * amp * (0.3 + t), ly = t * len; var pp = rotP([lx, ly], p0[0], p0[1], ang0, 1); out.push([pp[0] + t * t * drift, pp[1]]); }
    return out;
  }
  function stringD(a, b, sag) { var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 + sag; return 'M' + pt(a[0], a[1]) + 'Q' + pt(mx, my) + ' ' + pt(b[0], b[1]); }
  function drawString(a, b, sag, w) { return K(stringD([a[0] + 0.6, a[1] + 0.7], [b[0] + 0.6, b[1] + 0.7], sag), '#2a527e', w * 0.6, 0.28) + K(stringD(a, b, sag), '#fff6e6', w, 0.95); }
  function bows(pts, col1, col2, s) {
    var D = '', q;
    for (q = 2; q < pts.length - 1; q += 2) {
      var a = Math.atan2(pts[q + 1][1] - pts[q - 1][1], pts[q + 1][0] - pts[q - 1][0]) + Math.PI / 2, p = pts[q], c1 = q % 4 === 0 ? col1 : col2;
      D += P('M' + pt(p[0], p[1]) + 'L' + pt(p[0] + Math.cos(a) * 5 * s - Math.sin(a) * 3 * s, p[1] + Math.sin(a) * 5 * s + Math.cos(a) * 3 * s) + 'L' + pt(p[0] + Math.cos(a) * 5 * s + Math.sin(a) * 3 * s, p[1] + Math.sin(a) * 5 * s - Math.cos(a) * 3 * s) + 'Z', c1) + P('M' + pt(p[0], p[1]) + 'L' + pt(p[0] - Math.cos(a) * 5 * s - Math.sin(a) * 3 * s, p[1] - Math.sin(a) * 5 * s + Math.cos(a) * 3 * s) + 'L' + pt(p[0] - Math.cos(a) * 5 * s + Math.sin(a) * 3 * s, p[1] - Math.sin(a) * 5 * s - Math.cos(a) * 3 * s) + 'Z', c1);
    }
    return D;
  }
  function diamond(sc, gl) {
    var g1 = '#f2664a', g2 = '#ff9a78', g3 = '#fff0d6', g4 = '#fffaf0';
    var D = '';
    D += P('M0,-27L16,-4L0,-4Z', g1) + P('M0,-27L-16,-4L0,-4Z', '#e8553f') + P('M16,-4L0,31L0,-4Z', g4) + P('M-16,-4L0,31L0,-4Z', g3);
    D = '';
    D += P('M0,-27Q-9,-15-16,-4L0,-4Z', '#e8553f') + P('M0,-27Q10,-16 16,-4L0,-4Z', g2) + P('M-16,-4Q-8,16 0,31L0,-4Z', '#f4dcc0') + P('M16,-4Q8,16 0,31L0,-4Z', g4);
    D += P('M0,-17L8,-4L0,9L-8,-4Z', '#3f86c8', 'fill-opacity=".9" stroke="#fffaf0" stroke-width="1.1"') + P('M0,-17L8,-4L0,-4Z', '#6aaee6') + P('M0,-9.5L3.5,-4L0,1.5L-3.5,-4Z', '#fff2d4');
    D += K('M0,-27L0,31M-16,-4Q0,-7 16,-4', '#8a5a44', 0.7, 0.75);
    D += K('M0,-27Q10,-16 16,-4Q9,16 0,31', '#fffbe0', 1.1, 0.9) + K('M0,-27Q-9,-15-16,-4Q-8,16 0,31', '#9c3a30', 0.8, 0.7);
    D += P(blob(0, 8, 1.7, 1.7, r, { n: 5 }), '#ffffff', 'stroke="#8a5a44" stroke-width=".5"');
    return D;
  }
  function carp() {
    var D = '', bg = c.bg(G(), 0, 0, 0, 1, [[0, '#ff9a72'], [0.5, '#f2664a'], [1, '#fff0d4']]);
    D += P('M-10,-8Q-4,-22 8,-18Q14,-16 18,-9Z', '#d84a3a') + K('M-6,-9Q-2,-17 4,-15M0,-9Q4,-16 10,-14M6,-9Q10,-14 14,-12', '#ffc4a8', 0.5, 0.7);
    D += P('M-26,-7.4Q-8,-13 12,-8.4Q24,-6 34,-6.6L47,-15Q44,-4 39,0Q44,5 47,15L34,6.6Q24,6 12,8.4Q-8,13 -26,7.4Q-28,0 -26,-7.4Z', bg);
    D += P('M-26,2Q-8,9 12,3.6Q24,2 38,3Q44,6 46,14L34,6.6Q24,6 12,8.4Q-8,13-26,7.4Z', '#fff4dc', 'opacity=".85"');
    D += P('M34,-6.6L47,-15Q44,-4 39,0Q44,5 47,15L34,6.6Q36,0 34,-6.6Z', '#ffb08a') + K('M36,-4L44,-11M37,0L44,0M36,4L44,11', '#d84a3a', 0.5, 0.6);
    var sc2 = '', rr, cc;
    for (rr = 0; rr < 5; rr++) for (cc = 0; cc < 7; cc++) { var sx2 = -16 + cc * 6.4 + (rr % 2) * 3.2, sy2 = -7 + rr * 3.6; if (sx2 > 30) continue; sc2 += 'M' + pt(sx2, sy2) + 'q' + pt(1.6, 1.8) + ' ' + pt(3.2, 0); }
    D += K(sc2, '#b8352c', 0.5, 0.5);
    D += K('M-26,-7.4Q-8,-13 12,-8.4Q24,-6 34,-6.6', '#fff6dc', 1.2, 0.9) + K('M-26,7.4Q-8,13 12,8.4', '#c04a3a', 0.8, 0.5);
    D += P('M2,5Q8,13 16,12Q12,8 10,5Z', '#ef7a5a') + P(blob(-23, 0, 4.2, 7.4, r, { n: 8, irr: 0.04 }), '#6a2a2a') + K(blob(-23, 0, 4.2, 7.4, r, { n: 8, irr: 0.03 }), '#fff0d6', 1.3, 1);
    D += P(blob(-14, -2.6, 3, 3.1, r, { n: 6, irr: 0.04 }), '#fffaf0', 'stroke="#6a2a2a" stroke-width=".6"') + P(blob(-13.6, -2.4, 1.5, 1.5, r, { n: 5, irr: 0.04 }), '#2a1a22') + P(blob(-14.2, -3.2, 0.5, 0.5, r, { n: 4 }), '#ffffff');
    D += K('M-18,-9L-14,-6', '#ffc8a8', 0.6, 0.6);
    return D;
  }
  function birdKite() {
    var D = '';
    var wg = c.bg(G(), 0, 0, 1, 1, [[0, '#2d78c8'], [0.6, '#5aa6ec'], [1, '#bfe0fa']]);
    D += P('M0,-6C-6,-16-24,-20-40,-10C-31,-8-24,-3-19,6C-12,2-5,4 0,9Z', wg) + P('M0,-6C6,-16 24,-20 40,-10C31,-8 24,-3 19,6C12,2 5,4 0,9Z', c.bg(G(), 1, 0, 0, 1, [[0, '#4a9ae0'], [0.5, '#8cc8f6'], [1, '#e4f3ff']]));
    D += P('M-40,-10C-31,-8-24,-3-19,6C-24,5-28,2-34,-1Z', '#fffaf0') + P('M40,-10C31,-8 24,-3 19,6C24,5 28,2 34,-1Z', '#fffdf4');
    D += P('M-24,-12C-18,-13-12,-11-8,-8L-9,-3C-14,-6-20,-8-26,-9Z', '#ff8a6a', 'opacity=".9"') + P('M24,-12C18,-13 12,-11 8,-8L9,-3C14,-6 20,-8 26,-9Z', '#ffb092', 'opacity=".95"');
    D += K('M0,-6C-6,-16-24,-20-40,-10M0,-6C6,-16 24,-20 40,-10', '#fffbe6', 1, 0.9) + K('M0,-4Q-18,-8-34,-8M0,-4Q18,-8 34,-8M0,-2L-19,6M0,-2L19,6', '#3a5f8a', 0.55, 0.55);
    D += P('M-3,6L-9,34L0,25L9,34L3,6Z', '#fff0d6') + K('M0,6L0,25', '#e8553f', 0.7, 0.8);
    D += P('M-3.4,-9C-3.4,-14 3.4,-14 3.4,-9C3.4,-3 3,8 0,12C-3,8-3.4,-3-3.4,-9Z', '#fffaf0') + P('M0,-12.4L3.8,-13.4L0.4,-10Z', '#f2a040') + P(blob(-0.8, -10, 0.9, 0.9, r, { n: 5 }), '#2a1a22');
    return D;
  }
  /* kite A (diamond), kite B (carp), kite C (bird) */
  var A = { x: 292, y: 66, a: 0.3 }, B = { x: 408, y: 108, a: 0.1 }, C = { x: 348, y: 30, a: 0.12 };
  var bA = rotP([0, 8], A.x, A.y, A.a), bB = rotP([-26, 0], B.x, B.y, B.a), bC = rotP([0, 6], C.x, C.y, C.a);
  o += drawString(KN, bA, 6, 0.75) + drawString(KN, bB, 10, 0.75) + drawString(KN, bC, -3, 0.7);
  /* tails */
  var tA = tailPts(rotP([0, 31], A.x, A.y, A.a), A.a + 0.6, 78, 7, 11, 16, 20);
  o += P(ribbon(tA, 2.6, 1.8), '#ff7a5c') + K(sm(tA.slice(0, 15)), '#ffd2b8', 0.5, 0.8) + bows(tA, '#f2664a', '#3f86c8', 1);
  var tC1 = tailPts(rotP([-4, 30], C.x, C.y, C.a), C.a + 0.5, 44, 4, 9, 11, 14), tC2 = tailPts(rotP([4, 30], C.x, C.y, C.a), C.a + 0.8, 40, 4, 8, 11, 18);
  o += P(ribbon(tC1, 2.2, 1.4), '#3f86c8') + P(ribbon(tC2, 2.2, 1.4), '#ff8a6a') + bows(tC1, '#fff0d6', '#ff8a6a', 0.7);
  var mA = '<g transform="translate(' + pt(A.x, A.y) + ') rotate(' + F(A.a * 57.296) + ')">' + diamond() + '</g>';
  o += P(blob(A.x - 9, 206, 9, 1.8, r, { n: 5 }), '#2f6a3c', 'opacity="0"') + mA;
  o += '<g transform="translate(' + pt(C.x, C.y) + ') rotate(' + F(C.a * 57.296) + ')">' + birdKite() + '</g>';
  /* carp streamers from the tail so it reads as a fish kite, then carp */
  var tB = tailPts(rotP([46, 0], B.x, B.y, B.a), B.a + 1.57, 36, 5, 9, 10, 0);
  tB = tB.map(function (p, ii) { return [p[0] + ii * 3.6, p[1] - 10 + ii * 1.2]; });
  o += P(ribbon(tB, 2.2, 1.4), '#3f86c8', 'opacity=".9"');
  o += '<g transform="translate(' + pt(B.x, B.y) + ') rotate(' + F(B.a * 57.296) + ')">' + carp() + '</g>';
  /* far kite drifting away, loose string */
  var D0 = [586, 58], da = 0.5, ds = 0.42;
  var dsPath = 'M' + pt(D0[0] - 4, D0[1] + 8) + 'C' + pt(D0[0] - 30, D0[1] + 40) + ' ' + pt(D0[0] - 20, D0[1] + 66) + ' ' + pt(D0[0] - 54, D0[1] + 70) + 'C' + pt(D0[0] - 70, D0[1] + 72) + ' ' + pt(D0[0] - 72, D0[1] + 60) + ' ' + pt(D0[0] - 62, D0[1] + 58);
  o += K(dsPath, '#fff6e6', 0.6, 0.85, 'stroke-dasharray="none"');
  var tD = tailPts(rotP([0, 31], D0[0], D0[1], da, ds), da + 0.5, 34, 4, 8, 10, 6);
  o += P(ribbon(tD, 1.5, 1), '#ff7a5c') + '<g transform="translate(' + pt(D0[0], D0[1]) + ') rotate(' + F(da * 57.296) + ') scale(' + ds + ')">' + diamond() + '</g>';
  /* wind lines */
  var wl = [[40, 78, 1], [440, 150, 0.8], [118, 134, 0.7], [180, 30, 0.9], [500, 96, 0.8], [330, 168, 0.6], [560, 160, 0.6]];
  for (i = 0; i < wl.length; i++) { var wx = wl[i][0], wy = wl[i][1], ws = wl[i][2]; o += K('M' + pt(wx, wy) + 'C' + pt(wx + 30 * ws, wy - 7) + ' ' + pt(wx + 62 * ws, wy + 6) + ' ' + pt(wx + 92 * ws, wy - 1) + 'C' + pt(wx + 106 * ws, wy - 5) + ' ' + pt(wx + 112 * ws, wy - 14 * ws) + ' ' + pt(wx + 104 * ws, wy - 15 * ws) + 'C' + pt(wx + 97 * ws, wy - 15 * ws) + ' ' + pt(wx + 97 * ws, wy - 8 * ws) + ' ' + pt(wx + 103 * ws, wy - 7 * ws), '#ffffff', 1.1, 0.55); }
  for (i = 0; i < 6; i++) { var wx2 = 100 + r() * 500, wy2 = 180 + r() * 60; o += K('M' + pt(wx2, wy2) + 'C' + pt(wx2 + 20, wy2 - 4) + ' ' + pt(wx2 + 40, wy2 + 4) + ' ' + pt(wx2 + 60, wy2 - 1), '#ffffff', 0.9, 0.35); }
  /* ===== grass clusters (lean right with the breeze), flowers, petals ===== */
  var bd = { a: '', b: '', c2: '', d: '' }, be = '', be2 = '';
  function tuft(x, y, h, n, spread) {
    for (var q = 0; q < n; q++) {
      var hh = h * (0.55 + r() * 0.6), lean = (3 + hh * 0.35) * (0.6 + r() * 0.6) + (q - n / 2) * spread * 0.4, bx = x + (q - n / 2) * spread, key = ['a', 'b', 'c2', 'd'][Math.floor(r() * 4)];
      bd[key] += bladeD(bx, y, hh, lean, 0.9 + hh * 0.025);
      if (r() < 0.7) be += bladeEdge(bx, y, hh, lean, 0.9 + hh * 0.025);
      if (r() < 0.25) be2 += 'M' + pt(bx - 0.6, y - 1) + 'Q' + pt(bx + lean * 0.2, y - hh * 0.5) + ' ' + pt(bx + lean * 0.7, y - hh * 0.8);
    }
  }
  for (i = 0; i < 46; i++) {
    var gx2 = -6 + i * 14.2 + (r() - 0.5) * 6, dd = Math.abs(gx2 - 320) / 330, gy2 = yAt(FG, gx2) + 5 + r() * 30;
    if (gx2 > 270 && gx2 < 372 && gy2 > 214) continue;
    tuft(gx2, gy2, 6 + 24 * Math.pow(dd, 1.3) + (gy2 - 205) * 0.3, 3 + Math.floor(r() * 3), 2.2);
  }
  for (i = 0; i < 10; i++) { var gx3 = 170 + r() * 300, gy3 = yAt(FG, gx3) + 2 + r() * 2; if (gx3 > 270 && gx3 < 372) continue; tuft(gx3, gy3, 7 + r() * 7, 3, 2); }
  for (i = 0; i < 26; i++) { var gx4 = r() * 640, gy4 = 228 + r() * 28, dd4 = Math.abs(gx4 - 320) / 330; if (dd4 < 0.2) continue; tuft(gx4, gy4, 14 + 30 * dd4 * (0.6 + r() * 0.6), 4, 2.6); }
  var tl = '', td = '';
  for (i = 0; i < 110; i++) { var tsx = r() * 640, tsy = yAt(FG, tsx) + 8 + r() * 46, tln = 3 + r() * 6; if (r() < 0.55) tl += 'M' + pt(tsx, tsy) + 'q' + pt(tln * 0.5, -tln * 0.6) + ' ' + pt(tln, -tln * 0.7); else td += 'M' + pt(tsx, tsy) + 'q' + pt(tln * 0.5, -tln * 0.5) + ' ' + pt(tln, -tln * 0.5); }
  o += K(td, '#2f7a42', 0.9, 0.4) + K(tl, '#e0f56a', 0.9, 0.55);
  for (i = 0; i < 16; i++) { var mx2 = 172 + r() * 296; if (mx2 > 262 && mx2 < 380) continue; tuft(mx2, yAt(FG, mx2) + 8 + r() * 30, 7 + r() * 8, 3, 2); }
  o += P(bd.a, '#2f7a42') + P(bd.b, '#4a9a46') + P(bd.c2, '#74b84a') + P(bd.d, '#a2d24e');
  o += K(be, '#f4ff9a', 0.55, 0.75) + K(be2, '#2a6a3a', 0.4, 0.4);
  var fcol = [['#ff7f6a', '#ffc4b0'], ['#fff6e0', '#ffffff'], ['#ffd25a', '#fff0a8'], ['#7ab8f2', '#d4ecff'], ['#ff9a8a', '#ffd8cc']];
  fcol.forEach(function (cl, ci) { var hd = '', q; for (q = 0; q < 5; q++) hd += '<use href="#' + u + 'pt" transform="rotate(' + (q * 72 + 20) + ') scale(0.5,0.62)" fill="' + cl[q % 2] + '"/>'; c.defs.push('<g id="' + u + 'fh' + ci + '">' + hd + P(blob(0, 0, 1.5, 1.5, r, { n: 4 }), '#ffd24a') + '</g>'); });
  function flower(fx, fyb, fh, fs, ci) {
    var ln = 3 + fs * 3 + r() * 3, tx = fx + ln, ty = fyb - fh, D = '';
    D += K('M' + pt(fx, fyb) + 'Q' + pt(fx + ln * 0.15, fyb - fh * 0.6) + ' ' + pt(tx, ty), '#2f7a42', 1.1 * fs, 0.95);
    D += P('M' + pt(fx + ln * 0.15, fyb - fh * 0.4) + 'q' + pt(-6 * fs, -1 * fs) + ' ' + pt(-8 * fs, -7 * fs) + 'q' + pt(6 * fs, 0) + ' ' + pt(8 * fs, 7 * fs) + 'Z', '#3f8f48');
    D += '<use href="#' + u + 'fh' + ci + '" transform="translate(' + pt(tx, ty) + ') rotate(' + F(r() * 70) + ') scale(' + F2(fs) + ')"/>';
    return D;
  }
  for (i = 0; i < 34; i++) {
    var fx = i < 12 ? -4 + r() * 190 : i < 24 ? 450 + r() * 194 : 190 + r() * 260, dd2 = Math.abs(fx - 320) / 330;
    if (fx > 258 && fx < 380) fx += fx < 320 ? -70 : 70;
    var fyb = yAt(FG, fx) + 12 + r() * 22 + (dd2 > 0.5 ? r() * 14 : 0), fh = 12 + 28 * dd2 + r() * 14, fs = 0.8 + dd2 * 0.7 + r() * 0.3;
    o += flower(fx, fyb, fh, fs, i % 5);
  }
  /* petals and seeds on the breeze */
  var pcol = ['#ff8f7a', '#ffd7cc', '#ffffff', '#ffc4b0', '#fff0d6'];
  for (i = 0; i < 26; i++) {
    var ptx = 20 + r() * 600, pty = 24 + r() * 190, ps = 0.35 + r() * 0.5;
    if (ptx > 270 && ptx < 380 && pty > 130) continue;
    o += '<use href="#' + u + 'pt" transform="translate(' + pt(ptx, pty) + ') rotate(' + F(r() * 360) + ') scale(' + F2(ps) + ',' + F2(ps * 1.1) + ')" fill="' + pcol[i % 5] + '" fill-opacity=".92"/>';
    if (i % 4 === 0) o += K('M' + pt(ptx - 12, pty + 3) + 'Q' + pt(ptx - 6, pty - 1) + ' ' + pt(ptx - 2, pty + 1), '#ffffff', 0.6, 0.4);
  }
  for (i = 0; i < 5; i++) { var sxx = 150 + r() * 400, syy = 60 + r() * 100; o += K('M' + pt(sxx, syy) + 'l' + pt(-4, 3), '#ffffff', 0.5, 0.7) + P(blob(sxx, syy, 1, 1, r, { n: 4 }), '#ffffff'); }
  /* a few big foreground blades framing left and right */
  var fb = '', fb2 = '';
  for (i = 0; i < 16; i++) { var fxx = i < 8 ? -4 + i * 8 : 590 + (i - 8) * 8, fh2 = 46 + r() * 36, fyy = 258; fb += bladeD(fxx, fyy, fh2, 14 + fh2 * 0.3, 2.2); fb2 += bladeEdge(fxx, fyy, fh2, 14 + fh2 * 0.3, 2.2); }
  o += P(fb, c.lg('fbg', 0, 170, 0, 258, [[0, '#d4f06a'], [0.5, '#4a9a46'], [1, '#1f5e3c']])) + K(fb2, '#f4ffa0', 0.8, 0.8);
  o += glow(c, 'bl', SX, SY, 160, '#fff6d0', 0.22);
  var fil = blurF(u + 'rb', 2.6) + blurF(u + 'cs', 4) + dispF(u + 'cd', '0.03 0.05', 3, 7);
  return wrap(c, o, fil);
}

/* =================== SCENE 18 : COUNTING STARS =================== */
function branch(c, out, x, y, ang, len, w, depth, tips) {
  var r = c.r, ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len, bend = (r() - 0.5) * len * 0.3, nx = -Math.sin(ang), ny = Math.cos(ang), w2 = w * 0.62;
  var mx = (x + ex) / 2 + nx * bend, my = (y + ey) / 2 + ny * bend;
  out.push('M' + pt(x + nx * w / 2, y + ny * w / 2) + 'Q' + pt(mx + nx * (w + w2) / 4, my + ny * (w + w2) / 4) + ' ' + pt(ex + nx * w2 / 2, ey + ny * w2 / 2) + 'L' + pt(ex - nx * w2 / 2, ey - ny * w2 / 2) + 'Q' + pt(mx - nx * (w + w2) / 4, my - ny * (w + w2) / 4) + ' ' + pt(x - nx * w / 2, y - ny * w / 2) + 'Z');
  if (depth <= 0) { tips.push([ex, ey, ang]); return; }
  var k = depth >= 3 ? 2 : (r() < 0.45 ? 3 : 2), i;
  for (i = 0; i < k; i++) {
    var a2 = ang + (i - (k - 1) / 2) * (0.6 + r() * 0.35) + (r() - 0.5) * 0.2;
    if (Math.sin(a2) > -0.12) a2 = ang + (a2 > ang ? 0.5 : -0.5) * 0.4 - 0.25 * Math.sign(Math.cos(a2));
    branch(c, out, ex, ey, a2, len * (0.7 + r() * 0.12), w2, depth - 1, tips);
  }
  if (depth >= 2 && depth < 4 && r() < 0.75) { var a3 = ang + (r() < 0.5 ? -1 : 1) * (0.8 + r() * 0.3); branch(c, out, mx, my, a3, len * 0.55, w2 * 0.7, depth - 2, tips); }
}
function s18(u) {
  var c = Ctx(u, 1811), r = c.r, o = '', i, j, k, idn = 0;
  function G() { return 'q' + (++idn); }
  c.defs.push('<path id="' + u + 'st" d="' + place(STAR, 0, 0, 0, 10) + '"/>');
  var LX = 372, LY = 218, sgc = {};
  c.defs.push('<path id="' + u + 'gs" d="M-1,0C-1,-0.55-0.55,-1 0,-1C0.55,-1 1,-0.55 1,0C1,0.55 0.55,1 0,1C-0.55,1-1,0.55-1,0Z"/>');
  function sg(x, y, rad, col, a) { var key = col + a; if (!sgc[key]) { sgc[key] = c.og(G(), 0.5, 0.5, 0.5, [[0, col, a], [0.4, col, a * 0.36], [1, col, 0]]); } return '<use href="#' + u + 'gs" transform="translate(' + pt(x, y) + ') scale(' + F2(rad) + ')" fill="' + sgc[key] + '"/>'; }
  /* sky */
  o += '<rect width="640" height="256" fill="' + c.lg('sk', 0, 0, 0, 170, [[0, '#050a24'], [0.28, '#0b1848'], [0.58, '#1b3472'], [0.82, '#3a5a98'], [1, '#8794bc']]) + '"/>';
  o += P(blob(200, 150, 300, 40, r, { n: 9 }), c.bg(G(), 0, 0, 0, 1, [[0, '#d09a90', 0], [0.6, '#d09a90', 0.2], [1, '#d09a90', 0]]));
  /* milky way: slanted band of layered glow, dust lanes, dense small stars */
  var AX = [40, 214], BX = [570, -20], dx = BX[0] - AX[0], dy = BX[1] - AX[1], ang = Math.atan2(dy, dx), len = Math.sqrt(dx * dx + dy * dy);
  function onBand(t, off) { return [AX[0] + dx * t - Math.sin(ang) * off, AX[1] + dy * t + Math.cos(ang) * off]; }
  var mw1 = '', mw2 = '', mw3 = '', mwd = '';
  for (i = 0; i < 12; i++) { var t = i / 11, p = onBand(t, (r() - 0.5) * 14), wid = 1 - Math.abs(t - 0.55) * 0.9; mw1 += P(blob(p[0], p[1], 56 + r() * 30, (30 + r() * 12) * wid, r, { n: 8, irr: 0.16, rot: ang }), '#4a72d0', 'opacity=".22"'); }
  for (i = 0; i < 10; i++) { var t2 = i / 9, p2 = onBand(t2, (r() - 0.5) * 12), wid2 = 1 - Math.abs(t2 - 0.55) * 0.9; mw2 += P(blob(p2[0], p2[1], 44 + r() * 24, (17 + r() * 9) * wid2, r, { n: 8, irr: 0.18, rot: ang }), '#9bbcf2', 'opacity=".24"'); }
  for (i = 0; i < 11; i++) { var t3 = 0.15 + i / 10 * 0.7, p3 = onBand(t3, (r() - 0.5) * 8), wid3 = 1 - Math.abs(t3 - 0.55) * 1.1; mw3 += P(blob(p3[0], p3[1], 34 + r() * 18, (8 + r() * 6) * wid3, r, { n: 8, irr: 0.2, rot: ang }), r() < 0.4 ? '#ffe6c0' : '#e4eeff', 'opacity=".26"'); }
  mw3 += P(blob(onBand(0.5, 0)[0], onBand(0.5, 0)[1], 40, 10, r, { n: 8, rot: ang }), '#fff0d0', 'opacity=".3"');
  o += '<g filter="url(#' + u + 'mb)">' + mw1 + mw2 + mw3 + '</g>';
  for (i = 0; i < 12; i++) { var t4 = 0.1 + r() * 0.8, p4 = onBand(t4, (r() - 0.5) * 22); mwd += P(blob(p4[0], p4[1], 12 + r() * 22, 2.5 + r() * 4, r, { n: 7, irr: 0.25, rot: ang + (r() - 0.5) * 0.5 }), '#06102f', 'opacity="' + F2(0.3 + r() * 0.3) + '"'); }
  mwd += K('M' + pt(onBand(0.3, 0)[0], onBand(0.3, 0)[1]) + 'Q' + pt(onBand(0.45, 6)[0], onBand(0.45, 6)[1]) + ' ' + pt(onBand(0.7, 2)[0], onBand(0.7, 2)[1]), '#060f2c', 4, 0.3);
  o += '<g filter="url(#' + u + 'md)">' + mwd + '</g>';
  /* many tiny stars: dense along the band, sparse elsewhere */
  var cols = ['#ffffff', '#cfe0ff', '#ffe3a8'], sizes = [0.6, 0.9, 1.3], ops = [0.55, 0.8, 1], st = {};
  function dot(x, y, ci, si, oi) { var key = ci + '_' + si + '_' + oi; st[key] = (st[key] || '') + 'M' + pt(x, y) + 'l0.1,0'; }
  for (i = 0; i < 300; i++) {
    var tt = r(), po = onBand(tt, (r() + r() + r() - 1.5) * 34);
    if (po[0] < -4 || po[0] > 644 || po[1] > 168 || po[1] < -4) continue;
    dot(po[0], po[1], r() < 0.55 ? 0 : r() < 0.6 ? 1 : 2, r() < 0.7 ? 0 : 1, r() < 0.4 ? 0 : r() < 0.6 ? 1 : 2);
  }
  for (i = 0; i < 230; i++) {
    var sx = r() * 640, sy = r() * r() * 165 + r() * 18;
    if (sy > 160) continue;
    dot(sx, sy, r() < 0.5 ? 0 : r() < 0.6 ? 1 : 2, r() < 0.65 ? 0 : r() < 0.8 ? 1 : 2, r() < 0.3 ? 0 : r() < 0.6 ? 1 : 2);
  }
  for (var key in st) { var ks = key.split('_'); o += K(st[key], cols[+ks[0]], sizes[+ks[1]], ops[+ks[2]]); }
  /* brighter stars with glow, and a few 4-point sparkles */
  var bright = [];
  for (i = 0; i < 24; i++) { var bx = 20 + r() * 600, by = 8 + r() * 120; bright.push([bx, by, 1 + r() * 0.9, i % 3 === 0 ? '#ffd98a' : i % 3 === 1 ? '#ffffff' : '#bcd4ff']); }
  for (i = 0; i < bright.length; i++) { var bs = bright[i]; o += sg(bs[0], bs[1], 4 + bs[2] * 2.4, bs[3], 0.3) + P(blob(bs[0], bs[1], bs[2], bs[2], r, { n: 5, irr: 0.04 }), bs[3]); }
  var sp = [[286, 24, 8, '#fff6dc'], [452, 44, 6.5, '#ffe2a0'], [214, 94, 5.5, '#ffffff'], [126, 30, 6, '#ffd98a'], [530, 82, 5, '#e4efff'], [402, 14, 4.6, '#ffffff'], [330, 104, 4.2, '#ffe9b0']];
  for (i = 0; i < sp.length; i++) { var q = sp[i]; o += sg(q[0], q[1], q[2] * 2.2, q[3], 0.4) + '<use href="#' + u + 'st" transform="translate(' + pt(q[0], q[1]) + ') scale(' + F2(q[2] / 10 * 1.5) + ')" fill="' + q[3] + '"/>' + '<use href="#' + u + 'st" transform="translate(' + pt(q[0], q[1]) + ') rotate(45) scale(' + F2(q[2] / 10 * 0.7) + ')" fill="#ffffff" fill-opacity=".8"/>' + P(blob(q[0], q[1], q[2] * 0.2, q[2] * 0.2, r, { n: 5 }), '#ffffff'); }
  /* star patterns: Big Dipper, W, and a tiny cluster */
  function pattern(pts, links, col, sz) {
    var D = '', L = '', q2;
    for (q2 = 0; q2 < links.length; q2++) L += 'M' + pt(pts[links[q2][0]][0], pts[links[q2][0]][1]) + 'L' + pt(pts[links[q2][1]][0], pts[links[q2][1]][1]);
    D += K(L, '#ffe2a0', 0.6, 0.3);
    for (q2 = 0; q2 < pts.length; q2++) D += sg(pts[q2][0], pts[q2][1], 5 + sz, col, 0.36) + '<use href="#' + u + 'st" transform="translate(' + pt(pts[q2][0], pts[q2][1]) + ') scale(' + F2(sz * 0.14) + ')" fill="#fffaf0"/>' + P(blob(pts[q2][0], pts[q2][1], sz * 0.55, sz * 0.55, r, { n: 5 }), '#ffffff');
    return D;
  }
  o += pattern([[198, 36], [219, 42], [238, 46], [258, 56], [264, 80], [304, 84], [305, 62]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]], '#ffe6b0', 2.2);
  o += pattern([[386, 86], [398, 102], [414, 90], [428, 106], [444, 92]], [[0, 1], [1, 2], [2, 3], [3, 4]], '#d6e6ff', 1.9);
  for (i = 0; i < 7; i++) { var px = 152 + (r() - 0.5) * 12, py = 70 + (r() - 0.5) * 10; o += sg(px, py, 5, '#cfe0ff', 0.36) + P(blob(px, py, 0.9, 0.9, r, { n: 5 }), '#ffffff'); }
  /* the shooting star */
  var SS = [354, 38], TA = [450, -2];
  o += K('M' + pt(SS[0], SS[1]) + 'L' + pt(TA[0], TA[1]), c.lg('ss', SS[0], SS[1], TA[0], TA[1], [[0, '#ffffff', 0.95], [0.4, '#ffe6b0', 0.5], [1, '#ffd98a', 0]]), 2.4, 1);
  o += K('M' + pt(SS[0] + 1, SS[1] - 1) + 'L' + pt(TA[0] - 14, TA[1] + 6), c.lg('ss2', SS[0], SS[1], TA[0], TA[1], [[0, '#ffffff', 1], [1, '#ffffff', 0]]), 0.9, 1);
  o += sg(SS[0], SS[1], 13, '#fff0c8', 0.6) + P(blob(SS[0], SS[1], 2.2, 2.2, r, { n: 6, irr: 0.03 }), '#ffffff');
  for (i = 0; i < 5; i++) { var tp = lerp(0.2, 0.8, r()); o += P(blob(SS[0] + (TA[0] - SS[0]) * tp + (r() - 0.5) * 3, SS[1] + (TA[1] - SS[1]) * tp + (r() - 0.5) * 3, 0.8, 0.8, r, { n: 4 }), '#ffe9b8', 'opacity=".8"'); }

  /* ===== far hills and sleeping village ===== */
  var F1 = [[-10, 146], [50, 132], [120, 146], [200, 150], [290, 138], [370, 154], [460, 134], [550, 142], [650, 128]];
  o += P(hillPath(F1, 262), c.lg('f1', 0, 138, 0, 180, [[0, '#4a62a0'], [0.5, '#34498a'], [1, '#27397a']]));
  o += K(sm(F1), '#9fb4e0', 0.9, 0.55);
  var R2 = [[-10, 170], [80, 162], [170, 168], [260, 174], [340, 172], [420, 164], [500, 154], [580, 158], [650, 152]];
  o += P(hillPath(R2, 262), c.lg('h2', 0, 150, 0, 200, [[0, '#2e4584'], [0.5, '#223470'], [1, '#182654']]));
  o += K(sm(R2), '#7e96d0', 1, 0.55);
  var vz = '', wz = '';
  function nhouse(x, y, s, lit, cool) {
    var D = P('M' + pt(x - s, y) + 'L' + pt(x + s, y) + 'L' + pt(x + s, y - s * 0.9) + 'L' + pt(x - s, y - s * 0.9) + 'Z', '#151f4a') + P('M' + pt(x - s * 1.2, y - s * 0.9) + 'L' + pt(x, y - s * 1.7) + 'L' + pt(x + s * 1.2, y - s * 0.9) + 'Z', '#1b2858') + K('M' + pt(x - s * 1.2, y - s * 0.9) + 'L' + pt(x, y - s * 1.7) + 'L' + pt(x + s * 1.2, y - s * 0.9), cool, 0.6, 0.8);
    if (lit) { wz += P(blob(x - s * 0.1, y - s * 0.45, s * 0.9, s * 0.9, r, { n: 5, irr: 0.05 }), c.rg(G(), x, y - s * 0.4, s * 2.6, [[0, '#ffc86a', 0.5], [1, '#ffc86a', 0]])); D += P('M' + pt(x - s * 0.4, y - s * 0.2) + 'l' + pt(s * 0.7, 0) + 'l0,' + F(-s * 0.55) + 'l' + pt(-s * 0.7, 0) + 'Z', '#ffd27a'); }
    return D;
  }
  var vh = [[446, 5, 1], [462, 6, 0], [479, 5.2, 0], [496, 6.4, 1], [514, 5, 0], [531, 6, 1], [548, 5, 0], [566, 4.6, 0], [470, 3.6, 0], [522, 3.6, 1], [584, 4, 0]];
  for (i = 0; i < vh.length; i++) vz += nhouse(vh[i][0], yAt(R2, vh[i][0]) + 4 + (i % 3) * 3 + (i > 7 ? 3 : 0), vh[i][1], vh[i][2], '#6a84c0');
  vz += P('M' + pt(505, yAt(R2, 505) + 2) + 'L' + pt(505, yAt(R2, 505) - 20) + 'L' + pt(508, yAt(R2, 508) - 26) + 'L' + pt(511, yAt(R2, 511) - 20) + 'L' + pt(511, yAt(R2, 511) + 2) + 'Z', '#141e48') + P('M' + pt(504, yAt(R2, 505) - 20) + 'L' + pt(508, yAt(R2, 508) - 31) + 'L' + pt(512.4, yAt(R2, 511) - 20) + 'Z', '#1a2758');
  wz += P(blob(508, yAt(R2, 508) - 14, 8, 8, r, { n: 5 }), c.rg(G(), 508, yAt(R2, 508) - 14, 14, [[0, '#ffc86a', 0.55], [1, '#ffc86a', 0]]));
  vz += P('M' + pt(507.4, yAt(R2, 508) - 16) + 'l2,0l0,-4l-2,0Z', '#ffd27a');
  function poplar(x, y, h, col, rimc) { return P('M' + pt(x - 1.4, y) + 'Q' + pt(x - h * 0.22, y - h * 0.5) + ' ' + pt(x + 0.2, y - h) + 'Q' + pt(x + h * 0.24, y - h * 0.48) + ' ' + pt(x + 1.4, y) + 'Z', col) + K('M' + pt(x - h * 0.1, y - h * 0.55) + 'Q' + pt(x - h * 0.08, y - h * 0.8) + ' ' + pt(x + 0.1, y - h * 0.97), rimc, 0.6, 0.6); }
  for (i = 0; i < 9; i++) { var tx = 436 + r() * 168, ty = yAt(R2, tx) + 5 + r() * 8; vz += poplar(tx, ty, 8 + r() * 6, '#131d46', '#5a74b0'); }
  var vl = [[78, 3.4, 0], [92, 4.4, 1], [106, 3.6, 0], [64, 3.2, 0]];
  for (i = 0; i < vl.length; i++) vz += nhouse(vl[i][0], yAt(R2, vl[i][0]) + 3 + (i % 2) * 3, vl[i][1], vl[i][2], '#5b74b0');
  o += vz + '<g filter="url(#' + u + 'hz)">' + wz + '</g>';
  o += P(blob(320, 168, 360, 9, r, { n: 9 }), c.bg(G(), 0, 0, 0, 1, [[0, '#7f95cc', 0], [0.5, '#7f95cc', 0.38], [1, '#7f95cc', 0]]));
  var R3 = [[-10, 184], [70, 176], [150, 190], [240, 188], [320, 198], [400, 192], [480, 180], [560, 188], [650, 176]];
  o += P(hillPath(R3, 262), c.lg('h3', 0, 176, 0, 230, [[0, '#1d2f66'], [0.5, '#15234f'], [1, '#101a3e']]));
  o += K(sm(R3), c.lg('rm3', 0, 0, 640, 0, [[0, '#6d86c4', 0.6], [0.55, '#8aa0d6', 0.9], [1, '#6d86c4', 0.6]]), 1.1, 0.75);
  for (i = 0; i < 14; i++) { var hx = 12 + i * 46 + r() * 20, hy = yAt(R3, hx) + 3; o += poplar(hx, hy, 12 + r() * 10, '#0e1736', '#6d86c4') + poplar(hx + 4, hy + 0.6, 8 + r() * 6, '#101a3c', '#5a74b0'); }
  /* ===== hilltop ===== */
  var FG = [[-10, 236], [60, 224], [140, 212], [220, 207], [300, 208], [380, 211], [460, 217], [540, 224], [650, 230]];
  o += P(hillPath(FG, 264), c.lg('hf', 0, 204, 0, 256, [[0, '#1b3358'], [0.25, '#14264c'], [1, '#0a1230']]));
  o += K(sm(FG), c.lg('rf', 0, 0, 640, 0, [[0, '#5a76b4', 0.7], [0.5, '#7a94cc', 0.9], [1, '#5a76b4', 0.7]]), 1.3, 0.8);
  for (i = 0; i < 14; i++) { var px2 = r() * 640, py2 = yAt(FG, px2) + 6 + r() * 30; o += P(blob(px2, py2, 12 + r() * 22, 1.8 + r() * 2, r, { n: 6 }), r() < 0.5 ? '#233a64' : '#08102c', 'opacity=".4"'); }
  /* lantern light pool on the grass */
  o += P(blob(LX - 6, LY + 8, 140, 30, r, { n: 10, irr: 0.04 }), c.og(G(), 0.5, 0.45, 0.55, [[0, '#ffc86a', 0.62], [0.35, '#e8a050', 0.3], [1, '#c8783a', 0]]));
  o += P(blob(LX - 4, LY + 6, 56, 11, r, { n: 9, irr: 0.04 }), c.og(G(), 0.5, 0.5, 0.55, [[0, '#ffe6a0', 0.7], [1, '#ffd070', 0]]));

  /* ===== lone tree (right) ===== */
  var TX = 432, TY = 219, outB = [], tips = [];
  o += P('M' + pt(TX - 4, TY + 2) + 'Q' + pt(TX - 40, TY + 8) + ' ' + pt(TX - 92, TY + 12) + 'Q' + pt(TX - 44, TY + 3) + ' ' + pt(TX + 3, TY - 2) + 'Z', '#050a1e', 'opacity=".5"');
  var trunk = 'M' + pt(TX - 6, TY + 4) + 'Q' + pt(TX - 3.4, TY - 14) + ' ' + pt(TX - 4.4, TY - 30) + 'L' + pt(TX + 3.4, TY - 30) + 'Q' + pt(TX + 2.6, TY - 12) + ' ' + pt(TX + 7, TY + 4) + 'Z';
  branch(c, outB, TX - 0.5, TY - 28, -1.62, 30, 8, 3, tips);
  var side1 = [], side2 = [];
  branch(c, side1, TX - 3, TY - 16, -2.35, 24, 4.4, 2, tips);
  branch(c, side2, TX + 2, TY - 20, -0.8, 24, 4.4, 2, tips);
  var allB = outB.join('') + side1.join('') + side2.join('');
  o += P(trunk + allB, '#0a1230');
  /* rim light on the lantern side of trunk and boughs, cool sky light on top */
  o += K('M' + pt(TX - 5, TY + 2) + 'Q' + pt(TX - 2.6, TY - 14) + ' ' + pt(TX - 3.8, TY - 28), '#e8a860', 1.2, 0.75) + K('M' + pt(TX - 5.4, TY - 1) + 'Q' + pt(TX - 3.2, TY - 14) + ' ' + pt(TX - 4, TY - 24), '#ffd890', 0.6, 0.8);
  o += K('M' + pt(TX + 3, TY - 28) + 'Q' + pt(TX + 2.4, TY - 14) + ' ' + pt(TX + 5.6, TY + 2), '#4c66a6', 0.9, 0.6);
  var fol = '', folR = '', folW = '';
  for (i = 0; i < tips.length; i++) {
    var tp = tips[i];
    for (j = 0; j < 2; j++) {
      var fx = tp[0] + (r() - 0.5) * 13, fy = tp[1] + (r() - 0.6) * 8, fr = 4.4 + r() * 4;
      fol += P(blob(fx, fy, fr * 1.25, fr * 0.8, r, { n: 5, irr: 0.2 }), '#0b1432');
      if (j === 0) folR += 'M' + pt(fx - fr * 1.1, fy - fr * 0.1) + 'Q' + pt(fx, fy - fr * 0.95) + ' ' + pt(fx + fr * 1.1, fy - fr * 0.05);
      if (j === 1 && fx < TX) folW += 'M' + pt(fx - fr * 1.15, fy + fr * 0.2) + 'Q' + pt(fx - fr * 1.05, fy - fr * 0.5) + ' ' + pt(fx - fr * 0.4, fy - fr * 0.7);
    }
    for (j = 0; j < 2; j++) fol += P(blob(tp[0] + (r() - 0.5) * 24, tp[1] + (r() - 0.4) * 16, 1.2 + r(), 1, r, { n: 4 }), '#0b1432');
  }
  o += fol + K(folR, '#5a74b4', 0.8, 0.65) + K(folW, '#e6a864', 0.9, 0.6);
  /* fallen leaves near the trunk */
  for (i = 0; i < 6; i++) o += P(blob(TX - 14 + r() * 40, TY + 6 + r() * 6, 1.8, 0.9, r, { n: 4 }), i % 2 ? '#2a3c60' : '#8c6a48', 'opacity=".7"');

  /* ===== blanket (left), folded patchwork ===== */
  var BXc = 236, BYc = 228;
  function bil(p00, p10, p11, p01, u1, v1) { return [lerp(lerp(p00[0], p10[0], u1), lerp(p01[0], p11[0], u1), v1), lerp(lerp(p00[1], p10[1], u1), lerp(p01[1], p11[1], u1), v1)]; }
  var pcols = ['#c0583e', '#e2a448', '#3f7a8c', '#d98a72', '#7a5a92', '#efd8a8', '#a8483a', '#5d9a7a'];
  o += P('M' + pt(BXc - 56, BYc + 12) + 'Q' + pt(BXc - 8, BYc + 18) + ' ' + pt(BXc + 46, BYc + 11) + 'Q' + pt(BXc - 8, BYc + 5) + ' ' + pt(BXc - 56, BYc + 12) + 'Z', '#04091c', 'opacity=".55"');
  var layers = [[BXc - 52, BXc + 50, BYc + 6, 1], [BXc - 48, BXc + 46, BYc + 0.6, 0.95], [BXc - 44, BXc + 42, BYc - 4.8, 0.9]];
  for (k = 0; k < 3; k++) {
    var l = layers[k], x0 = l[0], x1 = l[1], yf = l[2] + 4.4, yb = l[2] - 9.4;
    /* front face (thickness) */
    o += P('M' + pt(x0, yf - 4) + 'L' + pt(x1, yf - 4.2) + 'L' + pt(x1 - 1, yf) + 'Q' + pt((x0 + x1) / 2, yf + 1.8) + ' ' + pt(x0 + 1, yf) + 'Z', c.bg(G(), 1, 0, 0, 0, [[0, '#6a2e2e'], [1, '#3a2a40']]));
    o += K('M' + pt(x0 + 2, yf - 2.2) + 'Q' + pt((x0 + x1) / 2, yf - 0.4) + ' ' + pt(x1 - 2, yf - 2.4), '#e2a448', 0.6, 0.6) + K('M' + pt(x0 + 2, yf - 0.8) + 'Q' + pt((x0 + x1) / 2, yf + 0.6) + ' ' + pt(x1 - 2, yf - 0.9), '#efd8a8', 0.4, 0.5);
    /* fringe */
    var fr2 = ''; for (j = 0; j < 14; j++) { var fxx = x0 + 2 + j * (x1 - x0 - 4) / 13; fr2 += 'M' + pt(fxx, yf + 0.6) + 'l' + pt((r() - 0.5) * 0.8, 1.6 + r() * 0.8); } o += K(fr2, '#e8c890', 0.5, 0.75);
    /* top face with patches */
    var TL = [x0 + 4, yb], TR = [x1 - 4, yb], BR = [x1, yf - 4.2], BL = [x0, yf - 4];
    var cols2 = 6, rows2 = 2;
    for (var a = 0; a < rows2; a++) for (var b2 = 0; b2 < cols2; b2++) {
      var q1 = bil(TL, TR, BR, BL, b2 / cols2, a / rows2), q2 = bil(TL, TR, BR, BL, (b2 + 1) / cols2, a / rows2), q3 = bil(TL, TR, BR, BL, (b2 + 1) / cols2, (a + 1) / rows2), q4 = bil(TL, TR, BR, BL, b2 / cols2, (a + 1) / rows2);
      o += P('M' + pt(q1[0], q1[1]) + 'L' + pt(q2[0], q2[1]) + 'L' + pt(q3[0], q3[1]) + 'L' + pt(q4[0], q4[1]) + 'Z', pcols[(a * 3 + b2 * 2 + k * 3) % 8]);
    }
    var st2 = ''; for (b2 = 1; b2 < cols2; b2++) { var s1 = bil(TL, TR, BR, BL, b2 / cols2, 0), s2 = bil(TL, TR, BR, BL, b2 / cols2, 1); st2 += 'M' + pt(s1[0], s1[1]) + 'L' + pt(s2[0], s2[1]); }
    var m1 = bil(TL, TR, BR, BL, 0, 0.5), m2 = bil(TL, TR, BR, BL, 1, 0.5); st2 += 'M' + pt(m1[0], m1[1]) + 'L' + pt(m2[0], m2[1]);
    o += K(st2, '#fff0d0', 0.5, 0.55, 'stroke-dasharray="1.6 1.2"');
    /* lantern light from the right, shade to the left */
    o += P('M' + pt(TL[0], TL[1]) + 'L' + pt(TR[0], TR[1]) + 'L' + pt(BR[0], BR[1]) + 'L' + pt(BL[0], BL[1]) + 'Z', c.lg('bs' + k, x0, 0, x1, 0, [[0, '#0a1230', 0.5], [0.6, '#0a1230', 0.1], [1, '#ffc060', 0.22]]));
    o += K('M' + pt(TR[0], TR[1]) + 'L' + pt(BR[0], BR[1]), '#ffd890', 0.9, 0.7) + K('M' + pt(TL[0], TL[1]) + 'L' + pt(TR[0], TR[1]), '#ffe2b0', 0.5, 0.4);
  }
  /* soft crease shadows */
  o += K('M' + pt(BXc - 28, BYc - 2) + 'Q' + pt(BXc - 8, BYc - 5) + ' ' + pt(BXc + 24, BYc - 3.6), '#1a1030', 0.9, 0.3);

  /* ===== lantern (the near light) ===== */
  o += glow(c, 'lg1', LX, LY - 10, 120, '#ffb860', 0.4);
  o += glow(c, 'lg2', LX, LY - 10, 46, '#ffd98a', 0.7);
  var lan = '';
  lan += P(blob(LX - 14, LY + 3, 14, 2.4, r, { n: 6 }), '#04091c', 'opacity=".5"');
  lan += P('M' + pt(LX - 7, LY + 2) + 'L' + pt(LX + 7, LY + 2) + 'L' + pt(LX + 6, LY - 1) + 'L' + pt(LX - 6, LY - 1) + 'Z', '#3a2c2c') + K('M' + pt(LX + 6.4, LY + 1.4) + 'L' + pt(LX + 6.4, LY - 0.4), '#e8a860', 0.7, 0.9);
  lan += P('M' + pt(LX - 6.4, LY - 1) + 'Q' + pt(LX - 8, LY - 13) + ' ' + pt(LX - 5.4, LY - 22) + 'L' + pt(LX + 5.4, LY - 22) + 'Q' + pt(LX + 8, LY - 13) + ' ' + pt(LX + 6.4, LY - 1) + 'Z', c.og(G(), 0.5, 0.65, 0.65, [[0, '#fffbe0'], [0.35, '#ffe08a'], [1, '#f2a948']]));
  lan += P('M' + pt(LX - 1.6, LY - 3.4) + 'C' + pt(LX - 3.6, LY - 7) + ' ' + pt(LX - 2.4, LY - 10.6) + ' ' + pt(LX - 0.4, LY - 14.6) + 'C' + pt(LX + 0.4, LY - 11) + ' ' + pt(LX + 3.4, LY - 8) + ' ' + pt(LX + 2, LY - 4.6) + 'C' + pt(LX + 1.4, LY - 3) + ' ' + pt(LX - 0.8, LY - 2.6) + ' ' + pt(LX - 1.6, LY - 3.4) + 'Z', '#fff6d0') + P('M' + pt(LX - 0.4, LY - 4) + 'C' + pt(LX - 1.2, LY - 6) + ' ' + pt(LX - 0.4, LY - 8) + ' ' + pt(LX, LY - 10) + 'C' + pt(LX + 1, LY - 8) + ' ' + pt(LX + 1.2, LY - 5.4) + ' ' + pt(LX + 0.4, LY - 4) + 'Z', '#ffffff');
  lan += K('M' + pt(LX - 6, LY - 1) + 'L' + pt(LX - 5, LY - 22) + 'M' + pt(LX, LY - 1) + 'L' + pt(LX, LY - 22) + 'M' + pt(LX + 6, LY - 1) + 'L' + pt(LX + 5, LY - 22), '#3a2a28', 0.8, 0.85);
  lan += P('M' + pt(LX - 6.8, LY - 22) + 'Q' + pt(LX, LY - 25) + ' ' + pt(LX + 6.8, LY - 22) + 'L' + pt(LX + 5, LY - 22.6) + 'L' + pt(LX - 5, LY - 22.6) + 'Z', '#3a2c2c') + P('M' + pt(LX - 6.8, LY - 22) + 'Q' + pt(LX, LY - 29.6) + ' ' + pt(LX + 6.8, LY - 22) + 'Q' + pt(LX, LY - 24.4) + ' ' + pt(LX - 6.8, LY - 22) + 'Z', '#4a3834');
  lan += K('M' + pt(LX - 4.4, LY - 26) + 'C' + pt(LX - 5, LY - 38) + ' ' + pt(LX + 5, LY - 38) + ' ' + pt(LX + 4.4, LY - 26), '#3a2a28', 0.9, 0.95);
  lan += K('M' + pt(LX - 5, LY - 27) + 'Q' + pt(LX, LY - 29.4) + ' ' + pt(LX + 5.4, LY - 26.4), '#ffd890', 0.6, 0.8) + K('M' + pt(LX + 6, LY - 15) + 'L' + pt(LX + 5.6, LY - 4), '#fffbe0', 0.8, 0.8);
  o += lan;
  /* little things beside the lantern */
  o += P(blob(LX + 18, LY + 3, 3.4, 2, r, { n: 6, irr: 0.1 }), '#2a3c60') + P(blob(LX + 17, LY + 2, 2, 1, r, { n: 5 }), '#ffc880', 'opacity=".7"') + P(blob(LX + 26, LY + 5, 2, 1.2, r, { n: 5 }), '#2a3c60') + P(blob(LX + 25.6, LY + 4.6, 1, 0.5, r, { n: 4 }), '#ffc880', 'opacity=".7"');
  /* ===== grass blades: cool rim by default, warm rim near the lantern ===== */
  var gb = { a: '', b: '' }, ge = '', gw = '';
  function tuft(x, y, h, n, sp, warm) {
    for (var q3 = 0; q3 < n; q3++) {
      var hh = h * (0.55 + r() * 0.6), ln = (r() - 0.35) * 3 + hh * 0.12, bx = x + (q3 - n / 2) * sp;
      gb[r() < 0.5 ? 'a' : 'b'] += bladeD(bx, y, hh, ln, 0.8 + hh * 0.02);
      if (warm) gw += bladeEdge(bx, y, hh, ln, 0.8 + hh * 0.02); else if (r() < 0.6) ge += bladeEdge(bx, y, hh, ln, 0.8 + hh * 0.02);
    }
  }
  for (i = 0; i < 74; i++) {
    var gx = -6 + i * 8.8 + (r() - 0.5) * 5, dd = Math.abs(gx - 320) / 330, gy = yAt(FG, gx) + 4 + r() * 32;
    if (gx > 270 && gx < 350 && gy > 214) continue;
    if (gx > 205 && gx < 275 && gy > 214 && gy < 238) continue;
    tuft(gx, gy, 5 + 24 * Math.pow(dd, 1.3) + (gy - 205) * 0.25, 3 + Math.floor(r() * 3), 2.2, Math.abs(gx - LX) < 70);
  }
  for (i = 0; i < 40; i++) { var gx4 = r() * 640, gy4 = 236 + r() * 22, dd4 = Math.abs(gx4 - 320) / 330; if (dd4 < 0.25) continue; tuft(gx4, gy4, 14 + 32 * dd4 * (0.6 + r() * 0.6), 4, 2.6, Math.abs(gx4 - LX) < 60); }
  o += P(gb.a, '#08112e') + P(gb.b, '#0e1b40') + K(ge, '#6f8ac8', 0.5, 0.6) + K(gw, '#ffc878', 0.6, 0.8);
  /* night flowers, pale */
  for (j = 0; j < 2; j++) { var hd = ''; for (k = 0; k < 5; k++) hd += '<use href="#' + u + 'np" transform="rotate(' + (k * 72 + 10) + ')" fill="' + (j ? '#c8d8ff' : '#ffe8c0') + '"/>'; c.defs.push('<g id="' + u + 'nf' + j + '">' + hd + P(blob(0, 0, 0.9, 0.9, r, { n: 4 }), '#ffd070') + '</g>'); }
  c.defs.push('<path id="' + u + 'np" d="M0,0C1.4,-0.6 1.6,-2.2 0,-3.2C-1.6,-2.2 -1.4,-0.6 0,0Z"/>');
  for (i = 0; i < 16; i++) {
    var fx = i < 8 ? 10 + r() * 180 : 450 + r() * 180, fyb = yAt(FG, fx) + 12 + r() * 24, fh = 8 + r() * 14, fs = 0.7 + r() * 0.5;
    o += K('M' + pt(fx, fyb) + 'Q' + pt(fx + 1, fyb - fh * 0.5) + ' ' + pt(fx + 2, fyb - fh), '#0e1b3c', 0.9, 1) + '<use href="#' + u + 'nf' + (i % 2) + '" transform="translate(' + pt(fx + 2, fyb - fh) + ') rotate(' + F(r() * 70) + ') scale(' + F2(fs) + ')"/>';
  }
  /* fireflies */
  var ff = [[330, 170], [398, 176], [300, 188], [452, 160], [270, 160], [498, 198], [140, 196], [186, 178], [350, 150], [412, 140], [96, 210], [560, 204]];
  for (i = 0; i < ff.length; i++) { var f = ff[i]; o += sg(f[0], f[1], 6.5, '#d8f28a', 0.5) + P(blob(f[0], f[1], 1, 0.9, r, { n: 5 }), '#f6ffc0'); }
  o += glow(c, 'bl', LX, LY - 8, 80, '#ffcf8a', 0.18);
  var fil = blurF(u + 'mb', 4) + blurF(u + 'md', 1.8) + blurF(u + 'hz', 2);
  return wrap(c, o, fil);
}

var mine = { 6: s6, 18: s18 };
A.scene = function (n) { return mine[n] ? mine[n]('x4b4' + (++cc) + '_') : base(n); };
})();
