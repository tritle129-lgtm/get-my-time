/* QUIZ1 art round 2, file B: scene 5 (Market Morning) and scene 9 (Lunch Under the Big Tree). Overrides art.js. */
(function () {
'use strict';
var A = window.QUIZ_ART; if (!A) return;
var base = A.scene, cc = 0;

function RNG(seed) { var a = (seed * 2654435761) >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
var PR = 1;
function F(n) { return PR ? Math.round(n * 10) / 10 : Math.round(n); }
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
  o = o || {}; var n = o.n || 7, irr = o.irr == null ? 0.12 : o.irr, rot = o.rot || 0, a0 = r() * 6.283, p = [], cs = Math.cos(rot), sn = Math.sin(rot);
  for (var i = 0; i < n; i++) { var a = a0 + i / n * 6.2832, k = 1 + (r() - 0.5) * 2 * irr, x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k; p.push([cx + x * cs - y * sn, cy + x * sn + y * cs]); }
  return sm(p, true);
}
function place(d, x, y, ang, sx, sy) {
  var ca = Math.cos(ang || 0), sa = Math.sin(ang || 0); sx = sx == null ? 1 : sx; sy = sy == null ? sx : sy;
  return d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (m, a, b) { var px = a * sx, py = b * sy; return pt(x + px * ca - py * sa, y + px * sa + py * ca); });
}
function hx(s) { s = s.replace('#', ''); return [parseInt(s.substr(0, 2), 16), parseInt(s.substr(2, 2), 16), parseInt(s.substr(4, 2), 16)]; }
function mix(a, b, t) { var p = hx(a), q = hx(b), o = '#'; for (var i = 0; i < 3; i++) { var v = Math.round(p[i] + (q[i] - p[i]) * t); o += (v < 16 ? '0' : '') + v.toString(16); } return o; }
function lerp(a, b, t) { return a + (b - a) * t; }
function P(d, fill, ex) { return '<path d="' + d + '" fill="' + fill + '"' + (ex ? ' ' + ex : '') + '/>'; }
function K(d, col, w, op, ex) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '"' + (op != null ? ' stroke-opacity="' + op + '"' : '') + ' stroke-linecap="round"' + (ex ? ' ' + ex : '') + '/>'; }
function poly(p) { var d = 'M' + pt(p[0][0], p[0][1]); for (var i = 1; i < p.length; i++) d += 'L' + pt(p[i][0], p[i][1]); return d + 'Z'; }
function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
function shrink(p, t) { var cx = 0, cy = 0, i; for (i = 0; i < p.length; i++) { cx += p[i][0]; cy += p[i][1]; } cx /= p.length; cy /= p.length; return p.map(function (q) { return [lerp(q[0], cx, t), lerp(q[1], cy, t)]; }); }
function rq(p) { /* rounded quad through 4 corners */
  var m0 = mid(p[3], p[0]), m1 = mid(p[0], p[1]), m2 = mid(p[1], p[2]), m3 = mid(p[2], p[3]);
  return 'M' + pt(m0[0], m0[1]) + 'Q' + pt(p[0][0], p[0][1]) + ' ' + pt(m1[0], m1[1]) + 'Q' + pt(p[1][0], p[1][1]) + ' ' + pt(m2[0], m2[1]) + 'Q' + pt(p[2][0], p[2][1]) + ' ' + pt(m3[0], m3[1]) + 'Q' + pt(p[3][0], p[3][1]) + ' ' + pt(m0[0], m0[1]) + 'Z';
}
function Ctx(u, seed) {
  var c = { u: u, r: RNG(seed), defs: [] };
  function st(a) { var s = ''; for (var i = 0; i < a.length; i++) s += '<stop offset="' + a[i][0] + '" stop-color="' + a[i][1] + '"' + (a[i][2] != null ? ' stop-opacity="' + a[i][2] + '"' : '') + '/>'; return s; }
  c.lg = function (n, x1, y1, x2, y2, s) { c.defs.push('<linearGradient id="' + u + n + '" gradientUnits="userSpaceOnUse" x1="' + F(x1) + '" y1="' + F(y1) + '" x2="' + F(x2) + '" y2="' + F(y2) + '">' + st(s) + '</linearGradient>'); return 'url(#' + u + n + ')'; };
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
var RND = 'M0,-1C0.6,-1 1,-0.6 1,0C1,0.6 0.6,1 0,1C-0.6,1 -1,0.6 -1,0C-1,-0.6 -0.6,-1 0,-1Z';
var APL = 'M0,-0.82C0.5,-1.05 1,-0.6 0.96,0.1C0.9,0.75 0.4,1 0,0.9C-0.4,1 -0.9,0.75 -0.96,0.1C-1,-0.6 -0.5,-1.05 0,-0.82Z';
var PER = 'M0,-1C0.38,-1 0.52,-0.6 0.55,-0.25C0.58,0.1 1,0.35 0.95,0.7C0.9,1 0.4,1.05 0,1.05C-0.4,1.05 -0.9,1 -0.95,0.7C-1,0.35 -0.58,0.1 -0.55,-0.25C-0.52,-0.6 -0.38,-1 0,-1Z';
var LEAF = 'M0,0C0.25,-0.5 0.75,-0.5 1,0C0.75,0.5 0.25,0.5 0,0Z';

function leafU(c, x, y, ang, len, wid) { var ca = Math.cos(ang), sa = Math.sin(ang); return '<use href="#' + c.u + 'lf" transform="matrix(' + F2(len * ca) + ' ' + F2(len * sa) + ' ' + F2(-wid * sa) + ' ' + F2(wid * ca) + ' ' + F(x) + ' ' + F(y) + ')"/>'; }
function shapes(c) {
  var u = c.u;
  c.defs.push('<path id="' + u + 'lf" d="' + LEAF + '"/>');
  c.defs.push('<path id="' + u + 'st" d="' + place(STAR, 0, 0, 0, 10) + '"/>');
  function fr(id, shp, gr, extra) { c.defs.push('<g id="' + u + id + '">' + P(shp, c.og('g' + id, 0.36, 0.3, 0.8, gr)) + P(place(RND, -0.38, -0.42, -0.5, 0.3, 0.17), '#fff', 'fill-opacity=".55"') + (extra || '') + '</g>'); }
  fr('ap', APL, [[0, '#ffa27c'], [0.42, '#dc4430'], [1, '#8c1f27']], K('M0,-0.8C0.05,-1.05 0.15,-1.15 0.22,-1.22', '#4a2f1c', 0.14) + P(place(LEAF, 0.1, -1.05, -0.5, 0.55, 0.3), '#5b9a42'));
  fr('or', RND, [[0, '#ffd88a'], [0.5, '#f58f26'], [1, '#b8501a']], K('M-0.08,-0.7L0.08,-0.68', '#7a8a2a', 0.18));
  fr('pe', PER, [[0, '#f6f0a0'], [0.5, '#bccc4c'], [1, '#6a8a2a']], K('M0,-1C0.02,-1.2 0.1,-1.3 0.2,-1.34', '#4a2f1c', 0.12));
  fr('to', APL, [[0, '#ff9672'], [0.5, '#e4452c'], [1, '#982220']], P(place(STAR, 0, -0.78, 0, 0.35, 0.18), '#4f8f3b'));
  fr('le', 'M-1,0C-0.8,-0.6 -0.4,-0.78 0,-0.78C0.4,-0.78 0.8,-0.6 1,0C0.8,0.6 0.4,0.78 0,0.78C-0.4,0.78 -0.8,0.6 -1,0Z', [[0, '#fff8a8'], [0.55, '#f4d040'], [1, '#b98a1c']]);
  fr('ca', RND, [[0, '#eaf4b8'], [0.5, '#93c46b'], [1, '#3f7d45']], K('M-0.5,0.5C-0.3,0 -0.2,-0.4 0,-0.7M0.5,0.5C0.3,0 0.2,-0.4 0,-0.7M0,0.7L0,-0.3', '#e6f4b0', 0.07, 0.8));
  fr('bn', 'M-1,0.15C-1,-0.55 -0.5,-0.9 0,-0.9C0.5,-0.9 1,-0.55 1,0.15C1,0.65 0.5,0.8 0,0.8C-0.5,0.8 -1,0.65 -1,0.15Z', [[0, '#ffe6a8'], [0.4, '#e9a752'], [1, '#9c5428']], K('M-0.5,-0.4L-0.2,0.2M-0.05,-0.55L0.25,0.1M0.4,-0.4L0.65,0.1', '#8a4a22', 0.09, 0.75) + P(place(RND, 0.2, -0.3, 0.3, 0.12, 0.09), '#fff7e0', 'fill-opacity=".8"') + P(place(RND, -0.4, 0.1, 0, 0.06, 0.05), '#fff7e0', 'fill-opacity=".7"'));
}
function fruit(c, kind, x, y, rad, rot) { var r = c.r; return U(c, kind, x, y, rot == null ? (r() - 0.5) * 0.8 : rot, rad, rad * (0.9 + r() * 0.2)); }
function tuft(r, x, y, h, n, c1, c2, spread) {
  var o = '', i;
  for (i = 0; i < n; i++) {
    var dx = (i - (n - 1) / 2) * (spread || 2.2) + (r() - 0.5), hh = h * (0.6 + r() * 0.5), lean = (r() - 0.5) * h * 0.7 + (i - (n - 1) / 2) * 1.4;
    o += P('M' + pt(x + dx - 1.1, y) + 'Q' + pt(x + dx + lean * 0.3, y - hh * 0.6) + ' ' + pt(x + dx + lean, y - hh) + 'Q' + pt(x + dx + lean * 0.5 + 1.2, y - hh * 0.5) + ' ' + pt(x + dx + 1.1, y) + 'Z', i % 2 ? c1 : c2);
  }
  return o;
}
/* tapered limb along a centre line (array of points), widths w0 -> w1 */
function taper(pts, w0, w1) {
  var L = [], R = [], n = pts.length, i;
  for (i = 0; i < n; i++) {
    var a = pts[Math.max(i - 1, 0)], b = pts[Math.min(i + 1, n - 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1, w = lerp(w0, w1, i / (n - 1)) / 2;
    L.push([pts[i][0] - dy / l * w, pts[i][1] + dx / l * w]); R.push([pts[i][0] + dy / l * w, pts[i][1] - dx / l * w]);
  }
  return { d: sm(L) + cont(sm(R.slice().reverse())) + 'Z', L: L, R: R };
}
function qpts(a, b, cp, n) { var o = [], i; for (i = 0; i <= n; i++) { var t = i / n, m = 1 - t; o.push([m * m * a[0] + 2 * m * t * cp[0] + t * t * b[0], m * m * a[1] + 2 * m * t * cp[1] + t * t * b[1]]); } return o; }

/* ---- wicker basket (screen coordinates): back = body + weave + dark inside, front = rim ---- */
function wickerBack(c, x, y, w, h, hasShadow) {
  var r = c.r, o = '', k, i, hw = w / 2;
  if (hasShadow) o += P(blob(x + w * 0.28, y + 1, w * 0.62, h * 0.16, r, { n: 7 }), '#4a2a1c', 'opacity=".3"');
  o += P(blob(x, y - h, hw, h * 0.2, r, { n: 8, irr: 0.04 }), '#2f1d0e');
  var body = sm([[x - hw, y - h], [x - hw * 0.96, y - h * 0.55], [x - hw * 0.8, y - h * 0.14], [x, y + 1], [x + hw * 0.8, y - h * 0.14], [x + hw * 0.96, y - h * 0.55], [x + hw, y - h]]) + 'Z';
  o += P(body, c.lg('wk' + (cc * 7 + Math.round(x + y)), x - hw, 0, x + hw, 0, [[0, '#ecc283'], [0.35, '#c4904c'], [0.75, '#8a5a2e'], [1, '#5c3a1f']]));
  var dk = '', lt = '';
  for (k = 1; k <= 4; k++) {
    var yy = y - h + h * k / 4.6, wd = hw * (k < 2 ? 0.97 : k < 3 ? 0.9 : k < 4 ? 0.78 : 0.55);
    lt += 'M' + pt(x - wd, yy - 0.6) + 'Q' + pt(x, yy + 2.4) + ' ' + pt(x + wd, yy - 0.6);
    dk += 'M' + pt(x - wd, yy + 1.1) + 'Q' + pt(x, yy + 4.1) + ' ' + pt(x + wd, yy + 1.1);
    for (i = -wd + (k % 2) * 2.5; i < wd - 1; i += 5) { var xx = x + i, ys = yy + 2.2 * (1 - (i / wd) * (i / wd)); dk += 'M' + pt(xx, ys - 0.5) + 'l' + pt(0.6, 2.8); }
  }
  o += K(lt, '#f7d79a', 0.9, 0.65) + K(dk, '#4d2e14', 0.8, 0.55);
  o += P(sm([[x - hw * 0.95, y - h * 0.9], [x - hw * 0.82, y - h * 0.45], [x - hw * 0.55, y - h * 0.1]]) + 'L' + pt(x - hw * 0.4, y - h * 0.1) + 'L' + pt(x - hw * 0.7, y - h * 0.9) + 'Z', '#fff2cc', 'opacity=".18"');
  return o;
}
function wickerFront(c, x, y, w, h) {
  var hw = w / 2, rim = 'M' + pt(x - hw, y - h) + 'Q' + pt(x, y - h + h * 0.46) + ' ' + pt(x + hw, y - h);
  return K(rim, '#4d2e14', 4.4, 0.9) + K(rim, '#c08a46', 3.4) + K('M' + pt(x - hw + 2, y - h - 0.4) + 'Q' + pt(x, y - h + h * 0.4) + ' ' + pt(x + hw - 4, y - h - 0.3), '#fbe3ac', 1, 0.8);
}
function wickerHandle(c, x, y, w, h, tall) {
  var hw = w / 2 - 1.5, d = 'M' + pt(x - hw, y - h) + 'C' + pt(x - hw - 3, y - h - tall) + ' ' + pt(x + hw + 3, y - h - tall) + ' ' + pt(x + hw, y - h);
  return K(d, '#4d2e14', 4.2, 0.85) + K(d, '#b98443', 3) + K(d, '#f0cf8c', 1, 0.7, 'transform="translate(-0.6,-0.5)"');
}
/* gingham patch (screen quad corners a,b,c,d) with n x m squares */
function gingham(a, b, cq, d, n, m, c1, c2) {
  var o = '', i, j;
  function g(uu, vv) { var t = [lerp(a[0], b[0], uu), lerp(a[1], b[1], uu)], bt = [lerp(d[0], cq[0], uu), lerp(d[1], cq[1], uu)]; return [lerp(t[0], bt[0], vv), lerp(t[1], bt[1], vv)]; }
  o += P(poly([a, b, cq, d]), c1);
  for (i = 0; i < n; i++) for (j = 0; j < m; j++) if ((i + j) % 2 === 0) o += P(poly([g(i / n, j / m), g((i + 1) / n, j / m), g((i + 1) / n, (j + 1) / m), g(i / n, (j + 1) / m)]), c2, 'fill-opacity=".62"');
  return o;
}

/* =================== SCENE 9 : LUNCH UNDER THE BIG TREE =================== */
var KIND = [
  { b: '#1d4430', bg: '#2b5c3c', lv: ['#1f4a33', '#376e46', '#417c4c', '#173a29', '#2f6540'], rd: '#173a29', rl: '#4d8648' },
  { b: '#2a5d38', bg: '#417f47', lv: ['#2f6a3c', '#58994f', '#79b25a', '#9dc968', '#2a5d38'], rd: '#2a5d38', rl: '#8ab95a' },
  { b: '#3f7a40', bg: '#7db252', lv: ['#9cc65a', '#c4dd72', '#e6ef90', '#5f9a45', '#f4f7b4'], rd: '#3e7a40', rl: '#e5ee8e' }
];
function patterns(c) {
  var r = c.r, k, i;
  for (k = 0; k < 3; k++) {
    var t = P('M0,0H34V30H0Z', KIND[k].bg);
    for (i = 0; i < 11; i++) t += P(place(LEAF, 2 + r() * 30, 2 + r() * 26, r() * 6.28, 8 + r() * 5, 5 + r() * 3), KIND[k].lv[i % 5], 'fill-opacity="' + (0.55 + r() * 0.4) + '"');
    for (i = 0; i < 4; i++) t += K('M' + pt(2 + r() * 30, 2 + r() * 26) + 'l' + pt(3 + r() * 4, (r() - 0.5) * 6), KIND[k].lv[k === 0 ? 1 : 3], 0.5, 0.5);
    c.defs.push('<pattern id="' + c.u + 'pt' + k + '" width="34" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(' + (k * 17 - 14) + ')">' + t + '</pattern>');
  }
}
var CSZ = [[34, 23, 8], [26, 18, 8], [20, 14, 7]];
function clumpDef(c, id, rx, ry, k, nl) {
  var r = c.r, o = '', q, dk = '', lt = '', K0 = KIND[k], pu = 'url(#' + c.u + 'pt' + k + ')';
  o += P(blob(0, 0, rx, ry, r, { n: 7, irr: 0.17 }), K0.b);
  o += P(blob(-rx * 0.12, -ry * 0.2, rx * 0.84, ry * 0.76, r, { n: 7, irr: 0.15 }), pu);
  if (k === 2) o += P(blob(-rx * 0.28, -ry * 0.36, rx * 0.5, ry * 0.42, r, { n: 6, irr: 0.2 }), 'url(#' + c.u + 'pt2)', 'opacity=".9"');
  for (q = 0; q < nl; q++) {
    var an = r() * 6.283, rr = 0.72 + r() * 0.3, lx = Math.cos(an) * rx * rr, ly = Math.sin(an) * ry * rr, lit = -Math.cos(an) * 0.6 - Math.sin(an) * 0.8 > -0.1;
    var lf = leafU(c, lx, ly, an + (r() - 0.5) * 1.2, 6 + r() * 5, 3.2 + r() * 1.8);
    if (lit) lt += lf; else dk += lf;
  }
  c.defs.push('<g id="' + c.u + id + '">' + o + '<g fill="' + K0.rd + '">' + dk + '</g><g fill="' + K0.rl + '">' + lt + '</g></g>');
}
function clumps(c) { var k, v; for (k = 0; k < 3; k++) for (v = 0; v < CSZ[k][2]; v++) clumpDef(c, 'cl' + k + '_' + v, CSZ[k][0], CSZ[k][1], k, 8); }
function CU(c, k, x, y, sc) {
  var r = c.r, v = Math.floor(r() * CSZ[k][2]), a = (r() - 0.5) * 0.7, s = sc * (0.9 + r() * 0.25), ca = Math.cos(a) * s, sa = Math.sin(a) * s;
  return '<use href="#' + c.u + 'cl' + k + '_' + v + '" transform="matrix(' + F2(ca) + ' ' + F2(sa) + ' ' + F2(-sa) + ' ' + F2(ca * (0.9 + r() * 0.2)) + ' ' + F(x) + ' ' + F(y) + ')"/>';
}
function interp(pts, y) { for (var i = 0; i < pts.length - 1; i++) { var a = pts[i], b = pts[i + 1]; if (y <= a[1] && y >= b[1]) return a[0] + (b[0] - a[0]) * (a[1] - y) / (a[1] - b[1]); } return pts[pts.length - 1][0]; }

function s9(u) {
  var c = Ctx(u, 9091), r = c.r, o = '', i, j, k; PR = 0; shapes(c); patterns(c); clumps(c);
  var SUN = [60, -8];
  o += '<rect width="640" height="256" fill="' + c.lg('sk', 0, 0, 0, 150, [[0, '#b9e0e4'], [0.3, '#dcefd9'], [0.62, '#f7efc2'], [1, '#f7e8ae']]) + '"/>';
  o += glow(c, 'sg', SUN[0], SUN[1], 430, '#fffbe2', 0.95);
  /* far layer: clouds, two hazy hill bands with field stripes, tiny tree line */
  var fz = '';
  for (i = 0; i < 6; i++) { var ccx = 20 + i * 118 + r() * 40, ccy = 20 + r() * 40; for (j = 0; j < 4; j++) fz += P(blob(ccx + j * 17 - 26, ccy + (j % 2) * -4, 24 + r() * 10, 8 + r() * 4, r, { n: 7 }), '#fffdf2', 'opacity="' + (0.4 + r() * 0.2) + '"'); }
  var h1 = [[-10, 104], [70, 95], [150, 104], [250, 92], [340, 100], [440, 89], [540, 98], [650, 91]];
  fz += P(sm(h1) + 'L650,160L-10,160Z', c.lg('h1', 0, 86, 0, 140, [[0, '#b7d6c8'], [0.5, '#cce3c6'], [1, '#e4eebe']]));
  var h2 = [[-10, 117], [60, 110], [140, 118], [230, 107], [330, 116], [430, 105], [530, 114], [650, 107]];
  fz += P(sm(h2) + 'L650,170L-10,170Z', c.lg('h2', 0, 100, 0, 150, [[0, '#a2caa0'], [0.5, '#b9d98c'], [1, '#d4e59a']]));
  for (i = 1; i <= 4; i++) fz += K(sm(h2.map(function (q, ix) { return [q[0], q[1] + i * 7 + Math.sin(ix * 1.7 + i) * 1.6]; })), i % 2 ? '#e8f1a6' : '#8fbd7a', 1.3 - i * 0.12, 0.45);
  for (i = 0; i < 14; i++) { var tx = -5 + i * 48 + r() * 14, ty = interp([[650, 107], [530, 114], [430, 105], [330, 116], [230, 107], [140, 118], [60, 110], [-10, 117]].reverse().reverse(), 0) && (100 + r() * 14); fz += P(blob(tx, 110 + r() * 6 + (i % 3) * 2, 6 + r() * 5, 4 + r() * 3, r, { n: 6 }), '#6fa86f', 'opacity=".5"'); }
  /* a tiny far farmhouse and haystack for scale */
  fz += P('M470,112L470,106L478,101L486,106L486,112Z', '#ecd3b0', 'opacity=".75"') + P('M468,107L478,99L488,107L486,108L478,102L470,108Z', '#c98e72', 'opacity=".8"');
  o += '<g filter="url(#' + u + 'fb)">' + fz + '</g>';
  /* meadow */
  var gr = c.lg('gr', 0, 146, 0, 256, [[0, '#d6e68e'], [0.2, '#b5d56c'], [0.55, '#7db04c'], [1, '#448240']]);
  o += P(sm([[-10, 158], [120, 152], [260, 157], [400, 150], [540, 155], [650, 150]]) + 'L650,262L-10,262Z', gr);
  o += P(sm([[-10, 176], [80, 190], [200, 186], [330, 206], [470, 196], [650, 214]]) + 'L650,262L-10,262Z', '#e9f2a0', 'opacity=".18"');
  /* beyond the hedge gap: a sunlit path and a far tree */
  o += P(blob(407, 150, 30, 22, r, { n: 8 }), c.rg('gp', 407, 150, 34, [[0, '#fffbd0', 0.95], [0.5, '#f3f4a8', 0.6], [1, '#dbe892', 0]]));
  o += P(sm([[401, 172], [405, 160], [412, 152], [414, 142]]) + 'L420,142' + cont(sm([[420, 142], [419, 152], [423, 162], [428, 172]])) + 'Z', '#f4e9b6', 'opacity=".9"');
  o += P(blob(412, 134, 12, 11, r, { n: 7 }), '#8fbc72', 'opacity=".8"') + P(blob(409, 131, 7, 6, r, { n: 6 }), '#b6d68a', 'opacity=".8"');
  /* hedge */
  function hedge(x0, x1, rl, rr) {
    var top = [], x, d = '', q;
    if (rl) top.push([x0 - 2, 172], [x0 + 1, 150]);
    for (x = x0 + (rl ? 8 : -10); x <= x1 - (rr ? 8 : -10); x += 17) top.push([x, 129 + Math.sin(x * 0.07) * 3.5 + (r() - 0.5) * 6]);
    if (rr) top.push([x1 - 1, 150], [x1 + 2, 172]);
    var bot = [[x1, 174], [(x0 + x1) / 2, 178], [x0, 174]];
    d = sm(top) + 'L' + pt(bot[0][0], bot[0][1]) + cont(sm(bot)) + 'Z';
    var hg = P(d, c.lg('hd' + x0, 0, 122, 0, 176, [[0, '#9cc860'], [0.3, '#5a9446'], [0.7, '#3a7340'], [1, '#2a5a3a']]));
    for (x = x0 + (rl ? 6 : -4); x < x1 - (rr ? 4 : -8); x += 15) { var yy = 134 + Math.sin(x * 0.07) * 3 + r() * 4; hg += CU(c, 1 + (r() < 0.5 ? 1 : 0), x, yy, 0.5 + r() * 0.18); }
    for (x = x0 + 10; x < x1 - 8; x += 24) hg += P(blob(x + r() * 10, 152 + r() * 12, 12 + r() * 6, 7 + r() * 3, r, { n: 6 }), '#1d4a33', 'opacity=".4"');
    for (j = 0; j < 14; j++) hg += U(c, 'st', lerp(x0, x1, r()), 136 + r() * 28, r() * 3, (1.2 + r() * 1.4) / 10, null, r() < 0.7 ? '#fffdf0' : '#fbd86a');
    return hg;
  }
  o += hedge(-14, 388, false, true) + hedge(426, 654, true, false);
  /* the little gate */
  o += P('M387,172L387,128Q389,125 392,128L392,172Z', c.bg('gp1', 0, 0, 1, 0, [[0, '#d9b078'], [0.6, '#9a6e44'], [1, '#5c4030']]));
  o += P('M424,172L424,127Q426,124 429,127L429,172Z', c.bg('gp2', 0, 0, 1, 0, [[0, '#d9b078'], [0.6, '#9a6e44'], [1, '#5c4030']]));
  o += P('M392,170L392,137L416,141L416,168Z', c.bg('gt', 0, 0, 1, 0, [[0, '#e8c58a'], [1, '#b08652']]), 'opacity=".95"');
  o += K('M392,146L416,149M392,157L416,158M392,166L416,164M398,138L398,169M405,140L405,168M411,141L411,167', '#6b4a2c', 0.9, 0.7) + K('M393,138L393,168', '#fff0c4', 0.8, 0.7);
  o += P(blob(389.5, 126.5, 3.4, 2.4, r, { n: 5 }), '#e4c690') + P(blob(426.5, 125.5, 3.4, 2.4, r, { n: 5 }), '#e4c690');
  /* hedge base grass */
  for (i = 0; i < 19; i++) o += tuft(r, -6 + i * 36 + r() * 14, 176 + r() * 7, 6 + r() * 5, 3, '#4a8a45', '#86ba58', 1.6);
  /* tree shadow on the meadow (soft) and rays */
  var shd = '';
  shd += P(sm([[160, 180], [260, 176], [400, 174], [560, 178], [645, 196], [610, 236], [450, 262], [220, 266], [140, 234]], true), c.lg('shd', 150, 0, 620, 0, [[0, '#1b5646', 0.22], [0.3, '#1b5646', 0.46], [1, '#22604a', 0.34]]));
  var ry = '';
  var rays = [[70, 110, 190, 252], [140, 130, 250, 240], [220, 150, 310, 236], [300, 130, 380, 230]];
  for (i = 0; i < rays.length; i++) ry += P('M' + pt(rays[i][0], 40) + 'L' + pt(rays[i][0] + 46, 40) + 'L' + pt(rays[i][2] + 70, 262) + 'L' + pt(rays[i][2] - 6, 262) + 'Z', '#fff7c0', 'opacity="' + (0.1 + (i % 2) * 0.05) + '"');
  o += '<g filter="url(#' + u + 'mb)">' + shd + '</g>';
  /* trunk, roots, limbs */
  var TL = [[186, 196], [204, 187], [213, 168], [218, 140], [217, 112], [211, 94]], TR = [[288, 198], [268, 187], [259, 168], [255, 140], [258, 112], [264, 94]];
  var trunkD = sm(TL) + cont(sm(TR.slice().reverse())) + 'Z';
  var limbs = [[[236, 100], [200, 86], [158, 72], [112, 58]], [[236, 98], [244, 66], [236, 34], [226, 8]], [[246, 100], [290, 84], [340, 72], [394, 62]]];
  var wd = [[26, 6], [20, 5], [24, 6]];
  for (i = 0; i < limbs.length; i++) {
    var lb = taper(limbs[i], wd[i][0], wd[i][1]);
    o += P(lb.d, c.lg('lb' + i, 200, 0, 280, 0, [[0, '#b58455'], [0.5, '#7c5a3c'], [1, '#463832']])) + K(sm(lb.L.slice(0, 3)), '#e8bf88', 1.1, 0.7);
  }
  function root(a, b, cp, w0) {
    var pts = qpts(a, b, cp, 6), tp = taper(pts, w0, 2);
    return P(tp.d, c.lg('rt' + Math.round(a[0] + b[0]), a[0], 0, b[0], 0, [[0, '#b58455'], [0.5, '#7c5a3c'], [1, '#4a3a33']])) + K(sm(tp.L), '#efc590', 1.2, 0.65) + K(sm(pts.slice(1, 5).map(function (q) { return [q[0], q[1] + 0.5]; })), '#3c2c28', 0.8, 0.5) + P(blob(b[0], b[1] + 1.5, 6, 1.6, r, { n: 5 }), '#173a26', 'opacity=".3"');
  }
  o += root([200, 182], [148, 207], [166, 190], 24) + root([196, 188], [168, 199], [182, 191], 12) + root([274, 184], [326, 211], [306, 192], 26) + root([282, 190], [306, 204], [296, 194], 11) + root([240, 192], [256, 212], [246, 202], 12);
  o += P(trunkD, c.lg('tk', 190, 0, 288, 0, [[0, '#d7a86c'], [0.22, '#b58455'], [0.55, '#80593a'], [0.82, '#52403a'], [1, '#383030']]));
  var bk = '', bl = '';
  for (i = 0; i < 17; i++) {
    var t = 0.04 + i * 0.056 + (r() - 0.5) * 0.03, pp = [], yy;
    for (yy = 188; yy >= 96; yy -= 23) pp.push([lerp(interp(TL, yy), interp(TR, yy), t + (r() - 0.5) * 0.04), yy]);
    var dd = sm(pp); if (t < 0.4) bl += dd; else bk += dd;
  }
  o += K(bk, '#352826', 1.3, 0.62) + K(bl, '#f0c892', 1.1, 0.5) + K(sm([[227, 120], [231, 145], [228, 175]]), '#2f2422', 1.8, 0.4);
  for (i = 0; i < 6; i++) { var by = 114 + i * 13 + r() * 6; o += K('M' + pt(interp(TL, by) + 4 + r() * 20, by) + 'Q' + pt(interp(TL, by) + 14 + r() * 20, by - 3) + ' ' + pt(interp(TL, by) + 24 + r() * 20, by + 1), '#3a2b27', 0.8, 0.45); }
  o += P(blob(236, 148, 6, 8.5, r, { n: 6 }), '#2a1d1a') + K('M231,142Q229,148 233,156', '#efc590', 1, 0.7) + K('M240,141Q243,148 241,155', '#6a4a36', 0.8, 0.6);
  o += P(blob(207, 176, 12, 7, r, { n: 7, irr: 0.2 }), '#5f9144', 'opacity=".95"') + P(blob(205, 174, 7, 3.6, r, { n: 6 }), '#9acb62', 'opacity=".9"') + P(blob(266, 176, 8, 8, r, { n: 7, irr: 0.2 }), '#4d7f46') + P(blob(264, 172, 4, 4, r, { n: 6 }), '#86b858', 'opacity=".9"');
  o += P(blob(223, 118, 7, 9, r, { n: 6, irr: 0.25 }), '#6e9a4e', 'opacity=".9"');
  for (i = 0; i < 5; i++) o += tuft(r, 178 + i * 24 + r() * 8, 203 + r() * 5, 8 + r() * 5, 4, '#3b7840', '#78ae54', 1.7);
  /* canopy: back (dark), light gaps, middle, front-lit */
  var CX = 318, CY = 42, CRX = 262, CRY = 74;
  function inside(x, y) { var a = (x - CX) / CRX, b = (y - CY) / CRY; return Math.pow(Math.abs(a), 2.4) + Math.pow(Math.abs(b), 2.4) < 1; }
  var pts = [], tries = 0, p;
  while (pts.length < 40 && tries++ < 1400) { p = [CX + (r() * 2 - 1) * CRX, CY - 8 + (r() * 2 - 1) * (CRY + 14)]; if (inside(p[0], p[1])) pts.push(p); }
  pts.sort(function (a, b) { return a[1] - b[1]; });
  for (i = 0; i < pts.length; i++) o += CU(c, 0, pts[i][0], pts[i][1] + 6, 0.9 + r() * 0.35);
  var holes = [[188, 40, 11], [262, 24, 14], [342, 52, 10], [402, 30, 13], [470, 56, 9], [300, 78, 7], [160, 66, 8]];
  for (i = 0; i < holes.length; i++) o += P(blob(holes[i][0], holes[i][1], holes[i][2] * 1.5, holes[i][2], r, { n: 7, irr: 0.2 }), c.rg('hl' + i, holes[i][0], holes[i][1], holes[i][2] * 1.6, [[0, '#fffbd8', 1], [0.6, '#f9f0b0', 0.95], [1, '#e8f0b8', 0.8]]));
  var pm = [], pf = [];
  tries = 0;
  while ((pm.length < 56 || pf.length < 40) && tries++ < 4000) {
    p = [CX + (r() * 2 - 1) * (CRX - 8), CY + (r() * 2 - 1) * CRY];
    if (!inside(p[0], p[1])) continue;
    var near = false; for (j = 0; j < holes.length; j++) if (Math.abs(p[0] - holes[j][0]) < holes[j][2] * 2.1 && Math.abs(p[1] - holes[j][1]) < holes[j][2] * 1.5) near = true;
    if (near) continue;
    var tt = (-(p[0] - CX) / CRX) * 0.55 + (-(p[1] - CY) / CRY) * 0.45;
    if (tt > 0.0 && pf.length < 40 && r() < 0.6 || (pf.length < 40 && r() < 0.05)) pf.push(p); else if (pm.length < 56) pm.push(p);
  }
  pm.sort(function (a, b) { return a[1] - b[1]; }); pf.sort(function (a, b) { return a[1] - b[1]; });
  for (i = 0; i < pm.length; i++) o += CU(c, 1, pm[i][0], pm[i][1], 0.85 + r() * 0.4);
  for (i = 0; i < pf.length; i++) o += CU(c, 2, pf[i][0], pf[i][1], 0.85 + r() * 0.35);
  /* a few low hanging leaf bunches in front of the trunk top and on the right edge */
  o += CU(c, 1, 150, 98, 1) + CU(c, 2, 238, 104, 1.1) + CU(c, 1, 408, 96, 1.1) + CU(c, 1, 505, 88, 1) + CU(c, 1, 330, 92, 0.9) + CU(c, 2, 196, 100, 0.9) + CU(c, 2, 445, 100, 0.8) + CU(c, 1, 122, 78, 0.9) + CU(c, 0, 540, 70, 0.9);
  for (i = 0; i < 4; i++) { var hx2 = 210 + i * 36 + r() * 12, hy2 = 106 + r() * 8; o += K('M' + pt(hx2, hy2) + 'L' + pt(hx2 + 1, hy2 + 14 + r() * 8), '#5b8a4a', 0.8, 0.7) + leafU(c, hx2 + 1, hy2 + 16, 1.5 + r() * 0.4, 7, 4).replace('/>', ' fill="#8cba55"/>'); }
  o += '<g filter="url(#' + u + 'mb)">' + ry + '</g>';

  PR = 1;
  o += '<g transform="translate(-20,0)">';
  /* picnic cloth: bilinear grid on the meadow */
  var FL = [290, 195], FR = [438, 191], NL = [264, 244], NR = [470, 240];
  function G(a, b) { var t = [lerp(FL[0], FR[0], a), lerp(FL[1], FR[1], a)], bt = [lerp(NL[0], NR[0], a), lerp(NL[1], NR[1], a)]; return [lerp(t[0], bt[0], b) + Math.sin(a * 5 + b * 3) * 1.4, lerp(t[1], bt[1], b) + Math.sin(a * 7 + b * 2.4) * 1.1]; }
  var clothD = '', side = [];
  for (i = 0; i <= 8; i++) side.push(G(i / 8, 0));
  for (i = 0; i <= 5; i++) side.push(G(1, i / 5));
  for (i = 8; i >= 0; i--) side.push(G(i / 8, 1));
  for (i = 5; i >= 0; i--) side.push(G(0, i / 5));
  clothD = sm(side, true).replace(/Z$/, 'Z');
  o += P(blob(368, 247, 120, 8, r, { n: 8 }), '#173a26', 'opacity=".4"');
  o += P(clothD, '#f6ead0');
  var NU = 9, NV = 6, ck = '';
  for (i = 0; i < NU; i++) for (j = 0; j < NV; j++) {
    var gq = [G(i / NU, j / NV), G((i + 1) / NU, j / NV), G((i + 1) / NU, (j + 1) / NV), G(i / NU, (j + 1) / NV)];
    if ((i + j) % 2 === 0) ck += poly(gq);
  }
  o += P(ck, '#e04a3c', 'fill-opacity=".85"');
  var weave = '';
  for (i = 0; i < 160; i++) { var wp = G(r(), r()); weave += 'M' + pt(wp[0], wp[1]) + 'l' + pt(1.6, 0.2); }
  o += K(weave, '#fff', 0.5, 0.35);
  o += P(clothD, c.lg('cs', 270, 190, 470, 244, [[0, '#3a5f78', 0.2], [0.5, '#3a5f78', 0.1], [1, '#3a6a5a', 0.2]]));
  /* folds and a curled corner */
  o += K(sm([G(0.12, 0.2), G(0.3, 0.3), G(0.5, 0.26), G(0.7, 0.34)]), '#fff6e0', 1.1, 0.4) + K(sm([G(0.1, 0.7), G(0.35, 0.78), G(0.6, 0.72), G(0.9, 0.8)]), '#6a2a2a', 1, 0.3) + K(sm([G(0.78, 0.1), G(0.8, 0.4), G(0.76, 0.7)]), '#fff6e0', 1, 0.35);
  o += K(sm(side.slice(9, 15).concat([])), '#8a3a34', 1, 0.5) + K(sm(side.slice(15, 25)), '#6a2a2a', 1.4, 0.45) + K(sm(side.slice(0, 10)), '#fff2d8', 0.9, 0.6);

  /* picnic things */
  /* honey jar (back left) */
  var jx = 308, jy = 214;
  o += P(blob(jx + 9, jy + 1, 13, 3.2, r, { n: 6 }), '#3a1d1a', 'opacity=".35"');
  o += P(sm([[jx - 7, jy - 17], [jx - 9, jy - 9], [jx - 8, jy - 1], [jx, jy + 1], [jx + 8, jy - 1], [jx + 9, jy - 9], [jx + 7, jy - 17]]) + 'Z', c.bg('jh', 0, 0, 1, 0, [[0, '#ffe27a'], [0.45, '#f1a92a'], [1, '#a9591a']]));
  o += P(sm([[jx - 6, jy - 15], [jx - 7.4, jy - 8], [jx - 6, jy - 2]]) + 'L' + pt(jx - 4.2, jy - 3) + 'L' + pt(jx - 5, jy - 14) + 'Z', '#fffbe0', 'opacity=".75"');
  o += P(blob(jx, jy - 19, 8.4, 3, r, { n: 6 }), '#f4ecd2') + gingham([jx - 8, jy - 19], [jx + 8, jy - 20], [jx + 9, jy - 15], [jx - 9, jy - 14], 4, 2, '#f7ecd0', '#d9543f') + K('M' + pt(jx - 8, jy - 15) + 'Q' + pt(jx, jy - 12.5) + ' ' + pt(jx + 9, jy - 15), '#a0392f', 1, 0.6);
  o += P(blob(jx, jy - 8, 4, 3, r, { n: 5 }), '#f6efd8') + K('M' + pt(jx - 2.4, jy - 8.4) + 'L' + pt(jx + 2.4, jy - 7.8), '#a9591a', 0.7, 0.7);
  /* picnic basket */
  var bx = 354, by = 218, bw = 52, bh = 25;
  o += wickerBack(c, bx, by, bw, bh, true);
  o += gingham([bx - 22, by - bh], [bx + 6, by - bh - 4], [bx + 12, by - bh + 7], [bx - 20, by - bh + 9], 5, 2, '#f6ead0', '#d9543f');
  o += P('M' + pt(bx + 4, by - bh - 4) + 'C' + pt(bx + 16, by - bh - 14) + ' ' + pt(bx + 20, by - bh - 4) + ' ' + pt(bx + 22, by - bh) + 'L' + pt(bx + 8, by - bh + 4) + 'Z', '#f4e2c0');
  var bag = P('M' + pt(bx - 3, by - bh) + 'C' + pt(bx + 4, by - bh - 17) + ' ' + pt(bx + 16, by - bh - 30) + ' ' + pt(bx + 25, by - bh - 34) + 'C' + pt(bx + 29, by - bh - 30) + ' ' + pt(bx + 20, by - bh - 14) + ' ' + pt(bx + 13, by - bh + 1) + 'Z', c.lg('bg', bx, by - bh - 34, bx + 20, by - bh, [[0, '#f6d58a'], [0.5, '#d9a050'], [1, '#a76a30']]));
  bag += K('M' + pt(bx + 4, by - bh - 8) + 'L' + pt(bx + 8, by - bh - 11) + 'M' + pt(bx + 9, by - bh - 16) + 'L' + pt(bx + 13, by - bh - 19) + 'M' + pt(bx + 14, by - bh - 24) + 'L' + pt(bx + 18, by - bh - 27), '#7a4620', 1.1, 0.7) + K('M' + pt(bx + 1, by - bh - 3) + 'C' + pt(bx + 8, by - bh - 20) + ' ' + pt(bx + 16, by - bh - 28) + ' ' + pt(bx + 23, by - bh - 33), '#fff0c0', 0.8, 0.7);
  o += bag + fruit(c, 'ap', bx - 10, by - bh - 2, 6.5, 0.1);
  o += wickerFront(c, bx, by, bw, bh) + wickerHandle(c, bx, by, bw, bh, 21).replace(/<path/g, '<path opacity=".95"');
  /* teapot */
  var tx2 = 424, ty2 = 216;
  o += P(blob(tx2 + 12, ty2 + 1, 22, 3.6, r, { n: 7 }), '#3a1d1a', 'opacity=".35"');
  var tpb = c.og('tpb', 0.35, 0.3, 0.85, [[0, '#fffbe6'], [0.45, '#f6e08a'], [1, '#c58f38']]);
  o += K('M' + pt(tx2 - 12, ty2 - 21) + 'C' + pt(tx2 - 31, ty2 - 28) + ' ' + pt(tx2 - 31, ty2 - 2) + ' ' + pt(tx2 - 13, ty2 - 7), '#b98536', 4) + K('M' + pt(tx2 - 12, ty2 - 21) + 'C' + pt(tx2 - 31, ty2 - 28) + ' ' + pt(tx2 - 31, ty2 - 2) + ' ' + pt(tx2 - 13, ty2 - 7), '#f6e08a', 2.4);
  o += P('M' + pt(tx2 + 11, ty2 - 12) + 'C' + pt(tx2 + 20, ty2 - 14) + ' ' + pt(tx2 + 22, ty2 - 21) + ' ' + pt(tx2 + 29, ty2 - 27) + 'L' + pt(tx2 + 32, ty2 - 25) + 'C' + pt(tx2 + 26, ty2 - 17) + ' ' + pt(tx2 + 25, ty2 - 8) + ' ' + pt(tx2 + 12, ty2 - 4) + 'Z', '#e6c25c');
  o += P(blob(tx2, ty2 - 13, 16, 13, r, { n: 8, irr: 0.04 }), tpb);
  o += K('M' + pt(tx2 - 15, ty2 - 12) + 'Q' + pt(tx2, ty2 - 5) + ' ' + pt(tx2 + 15, ty2 - 12), '#4f8f5a', 2.2, 0.85) + K('M' + pt(tx2 - 14, ty2 - 18) + 'Q' + pt(tx2, ty2 - 12) + ' ' + pt(tx2 + 14, ty2 - 18), '#e6c25c', 0.8, 0.9);
  for (i = 0; i < 4; i++) o += P(blob(tx2 - 9 + i * 6, ty2 - 21 + (i % 2) * 2, 1.7, 1.7, r, { n: 5 }), '#d9543f') + leafU(c, tx2 - 8 + i * 6, ty2 - 21 + (i % 2) * 2, 0.4 + i, 4.5, 2.6).replace('/>', ' fill="#4f8f5a"/>');
  o += P(blob(tx2, ty2 - 25, 9, 3.4, r, { n: 7 }), '#f4e08a') + P(blob(tx2, ty2 - 29.5, 2.6, 2.4, r, { n: 5 }), '#d09a3c') + P(blob(tx2 - 6, ty2 - 19, 4.5, 2.6, r, { n: 6 }), '#fff', 'opacity=".6"');
  o += K('M' + pt(tx2 + 30, ty2 - 28) + 'C' + pt(tx2 + 24, ty2 - 36) + ' ' + pt(tx2 + 34, ty2 - 42) + ' ' + pt(tx2 + 29, ty2 - 52), '#fffdf0', 2.2, 0.45) + K('M' + pt(tx2 + 33, ty2 - 28) + 'C' + pt(tx2 + 38, ty2 - 36) + ' ' + pt(tx2 + 31, ty2 - 41) + ' ' + pt(tx2 + 36, ty2 - 48), '#fffdf0', 1.6, 0.35);
  /* bowl of peaches */
  var bwx = 328, bwy = 238;
  o += P(blob(bwx + 9, bwy + 1, 22, 3.6, r, { n: 7 }), '#3a1d1a', 'opacity=".35"');
  o += P(sm([[bwx - 18, bwy - 11], [bwx - 15, bwy - 4], [bwx - 7, bwy + 1], [bwx + 8, bwy + 1], [bwx + 15, bwy - 4], [bwx + 18, bwy - 11]]) + 'Z', c.bg('bo', 0, 0, 1, 0, [[0, '#fffaf0'], [0.5, '#e9e4d6'], [1, '#a9b3b6']]));
  o += P(blob(bwx, bwy - 11, 18.5, 5.2, r, { n: 8, irr: 0.03 }), '#6a8fa4');
  var pc = [[-10, -14], [-2, -15], [8, -14], [-6, -19], [3, -20], [12, -17], [-1, -25]];
  for (i = 0; i < pc.length; i++) o += fruit(c, i % 3 === 2 ? 'or' : 'ap', bwx + pc[i][0], bwy + pc[i][1] + 2, 6 + r() * 1.2);
  o += P(sm([[bwx - 18, bwy - 11], [bwx - 15, bwy - 4], [bwx - 7, bwy + 1], [bwx + 8, bwy + 1], [bwx + 15, bwy - 4], [bwx + 18, bwy - 11], [bwx + 10, bwy - 6], [bwx, bwy - 4], [bwx - 10, bwy - 6]], true), '#f4f0e0', 'opacity="0"');
  o += K('M' + pt(bwx - 16, bwy - 8) + 'Q' + pt(bwx, bwy - 3) + ' ' + pt(bwx + 16, bwy - 8), '#6a8fa4', 2, 0.85) + K('M' + pt(bwx - 17, bwy - 11) + 'Q' + pt(bwx, bwy - 5.4) + ' ' + pt(bwx + 17, bwy - 11), '#fffdf2', 1.4, 0.9) + K('M' + pt(bwx - 14, bwy - 6) + 'Q' + pt(bwx - 11, bwy - 1.5) + ' ' + pt(bwx - 6, bwy), '#fff', 1, 0.75);
  /* sandwich on a plate */
  var sx = 392, sy = 236;
  o += P(blob(sx + 7, sy + 2, 30, 4.4, r, { n: 7 }), '#3a1d1a', 'opacity=".35"');
  o += P(blob(sx, sy, 28, 7.4, r, { n: 9, irr: 0.03 }), '#efe9d6') + P(blob(sx, sy - 1, 22, 5.4, r, { n: 9, irr: 0.03 }), '#fffaf0') + K('M' + pt(sx - 26, sy - 1) + 'Q' + pt(sx - 24, sy + 4.5) + ' ' + pt(sx - 8, sy + 6.5), '#9aa8ac', 1, 0.6);
  function half(hx0, hy0, rot, flip) {
    var g = '<g transform="translate(' + pt(hx0, hy0) + ') rotate(' + rot + ')' + (flip ? ' scale(-1,1)' : '') + '">';
    g += P('M-11,-1C-12,-6 -11,-12 -7,-16L9,-17C12,-12 12,-6 11,-1C6,2 -6,2 -11,-1Z', c.bg('sb' + Math.abs(Math.round(hx0)), 0, 0, 0, 1, [[0, '#f4d99a'], [1, '#c4894a']]));
    g += P('M-10.4,-2.4C-5,0 5,0 10.4,-2.4L10.4,-5C5,-2.4 -5,-2.4 -10.4,-5Z', '#f3e0b0') + P('M-10.6,-5.6C-6,-3.6 5,-3.6 10.8,-5.6L10.9,-8C6,-6 -6,-6 -10.8,-8Z', '#e24a3a') + P('M-10.8,-8.6Q-7,-5.4 -4,-8.2Q0,-5.6 4,-8.4Q8,-5.8 10.9,-8.8L10.9,-10.8Q8,-9 4,-10.6Q0,-8.6 -4,-10.8Q-7,-9 -10.8,-10.9Z', '#6aa84a') + P('M-10.9,-11.4C-5,-9 5,-9 10.9,-11.4L11,-13.2C5,-11.2 -5,-11.2 -10.9,-13.2Z', '#f6cd4a');
    g += P('M-9,-14.4C-5,-18 5,-18 9,-15C8,-17 -5,-18.4 -9,-14.4Z', '#fff1c8') + K('M-10.6,-1.4C-12,-6 -10.6,-12 -7,-15.6', '#7a4620', 0.9, 0.75) + K('M-8,-1C-4,1 4,1 9,-0.8', '#7a4620', 0.8, 0.5);
    return g + '</g>';
  }
  o += half(sx - 8, sy - 1, -4, false) + half(sx + 12, sy - 3, 5, true);
  /* cherries / crumbs / apple / fallen leaves */
  o += fruit(c, 'ap', 446, 233, 6.2, 0.2) + P(blob(452, 237, 7, 1.8, r, { n: 5 }), '#3a1d1a', 'opacity=".3"');
  o += fruit(c, 'ap', 300, 234, 5.8, -0.3) + P(blob(305, 238, 6, 1.6, r, { n: 5 }), '#3a1d1a', 'opacity=".3"');
  for (i = 0; i < 18; i++) { var cp2 = G(0.1 + r() * 0.85, 0.25 + r() * 0.7); o += P(blob(cp2[0], cp2[1], 0.7 + r() * 0.9, 0.5 + r() * 0.5, r, { n: 5 }), r() < 0.5 ? '#e6b868' : '#fff2cc'); }
  var fl = [[300, 222, 0.5, '#d9a43c'], [440, 214, 2.4, '#c9d65a'], [284, 241, 3.5, '#e07a3a']];
  for (i = 0; i < fl.length; i++) o += '<g fill="' + fl[i][3] + '">' + leafU(c, fl[i][0], fl[i][1], fl[i][2], 9, 5) + '</g>' + K('M' + pt(fl[i][0], fl[i][1]) + 'L' + pt(fl[i][0] + Math.cos(fl[i][2]) * 8.5, fl[i][1] + Math.sin(fl[i][2]) * 8.5), '#5a3a1c', 0.5, 0.7);

  o += '</g>';
  /* dappled sun on meadow and cloth: soft gradient blobs */
  c.og('dp', 0.5, 0.5, 0.5, [[0, '#fff6b8', 0.8], [0.55, '#fff0a0', 0.5], [1, '#fff0a0', 0]]);
  var dpf = 'url(#' + u + 'dp)';
  var dap = [[262, 210, 15, 8], [300, 200, 10, 5], [330, 236, 12, 5], [366, 207, 14, 6], [398, 226, 9, 5], [434, 232, 14, 7], [452, 205, 11, 5], [286, 246, 9, 4], [352, 246, 10, 3], [412, 246, 9, 3], [476, 222, 10, 6], [240, 224, 12, 5], [504, 238, 14, 6], [210, 238, 12, 5], [330, 190, 10, 3], [392, 186, 10, 3], [356, 228, 6, 4], [418, 213, 7, 4]];
  for (i = 0; i < dap.length; i++) o += P(blob(dap[i][0], dap[i][1], dap[i][2], dap[i][3], r, { n: 7, irr: 0.18 }), dpf);
  for (i = 0; i < dap.length; i += 2) o += P(blob(dap[i][0] + 1, dap[i][1], dap[i][2] * 0.4, dap[i][3] * 0.4, r, { n: 6 }), '#fffbe0', 'opacity=".45"');
  PR = 0;
  /* near grass + flowers (foreground framing) */
  for (i = 0; i < 18; i++) o += tuft(r, 4 + i * 36 + r() * 14, 242 + r() * 14, 8 + r() * 8, 4, '#2f6a3a', '#69a24c', 1.8);
  o += tuft(r, 24, 262, 36, 7, '#1d4a2e', '#3f7e45', 3.4) + tuft(r, 596, 262, 38, 7, '#1d4a2e', '#3f7e45', 3.4) + tuft(r, 118, 262, 24, 5, '#2a5f38', '#58943f', 3) + tuft(r, 538, 262, 24, 5, '#2a5f38', '#58943f', 3);
  function daisy(x, y, s, st) {
    var d = K('M' + pt(x, y + st) + 'Q' + pt(x + 2, y + st / 2) + ' ' + pt(x, y), '#3f7a40', 1.2) + '<g fill="#fffdf2">', a;
    for (a = 0; a < 9; a++) d += leafU(c, x, y, a * 0.7 + 0.2, s, s * 0.5);
    return d + '</g>' + P(blob(x, y, s * 0.26, s * 0.24, r, { n: 5 }), '#f4b92a');
  }
  o += daisy(206, 244, 6, 14) + daisy(226, 250, 5, 10) + daisy(500, 246, 6.5, 14) + daisy(520, 252, 5, 10) + daisy(172, 252, 5.5, 8) + daisy(560, 250, 5, 10) + daisy(118, 246, 5, 12);
  for (i = 0; i < 16; i++) o += U(c, 'st', 120 + r() * 420, 176 + r() * 70, r() * 3, (1.4 + r() * 1.4) / 10, null, r() < 0.5 ? '#fffdf0' : '#ffd95a');
  /* drifting seeds */
  function seed(x, y, s, an) {
    var d = '', k2;
    for (k2 = 0; k2 < 9; k2++) { var a2 = an + k2 / 9 * 6.28; d += 'M' + pt(x, y) + 'L' + pt(x + Math.cos(a2) * s, y + Math.sin(a2) * s * 0.9); }
    return K(d, '#fffdf2', 0.5, 0.9) + P(blob(x, y, 0.9, 0.9, r, { n: 5 }), '#fffdf2') + P(blob(x, y, s * 0.9, s * 0.9, r, { n: 7 }), '#fffdf2', 'opacity=".12"');
  }
  var sd = [[212, 120, 6, 0.1], [262, 148, 4.5, 0.6], [324, 124, 5, 1.1], [384, 150, 6.2, 0.3], [438, 112, 4.5, 0.9], [480, 156, 5, 0.2], [350, 98, 3.8, 1.5], [296, 168, 3.6, 0.7], [410, 176, 3.4, 1.2], [498, 124, 3.6, 0.5]];
  for (i = 0; i < sd.length; i++) o += seed(sd[i][0], sd[i][1], sd[i][2], sd[i][3]);
  o += glow(c, 'bl', 90, 10, 340, '#fffbd8', 0.4);
  var fil = blurF(u + 'fb', 1.4) + blurF(u + 'mb', 4);
  return wrap(c, o, fil);
}

/* =================== SCENE 5 : MARKET MORNING =================== */
function s5(u) {
  var c = Ctx(u, 5051), r = c.r, o = '', i, j, k, gi = 0; PR = 0; shapes(c);
  var HY = 84, E = 150, GY = 172;
  function PJ(X, Z, Y) { var f = 1 / (1 + Z); return [320 + X * E * f, HY + GY * f - (Y || 0) * E * f]; }
  function VP(X, za, zb, ya, yb) { return [PJ(X, za, ya), PJ(X, zb, ya), PJ(X, zb, yb), PJ(X, za, yb)]; }
  function HP(xa, xb, za, zb, y) { return [PJ(xa, za, y), PJ(xb, za, y), PJ(xb, zb, y), PJ(xa, zb, y)]; }
  function ZP(xa, xb, z, ya, yb) { return [PJ(xa, z, ya), PJ(xb, z, ya), PJ(xb, z, yb), PJ(xa, z, yb)]; }
  function fogc(col, z) { return mix(col, '#f9e1c8', Math.min(0.78, z * 0.075)); }
  function GID(n) { return n + (gi++); }
  var SUN = [30, 20];
  o += '<rect width="640" height="256" fill="' + c.lg('sk', 0, 0, 0, 130, [[0, '#eab9a0'], [0.3, '#f6cfae'], [0.6, '#fbe3c0'], [1, '#fff3d8']]) + '"/>';
  o += glow(c, 'sg', SUN[0], SUN[1], 440, '#fff2b8', 0.95);
  /* far end of the lane (blurred, hazy) */
  var fz = '';
  fz += P(sm([[240, 112], [262, 98], [290, 100], [320, 92], [352, 99], [384, 96], [410, 112]]) + 'L410,130L240,130Z', '#d9bfae', 'opacity=".7"');
  fz += P('M318,112L318,78L322,70L326,78L326,112Z', '#e2c4b0') + P('M316,79L322,64L328,79Z', '#c9876e') + P(blob(322, 86, 2.2, 2.4, r, { n: 5 }), '#fff3d0');
  fz += P(poly(ZP(-1.6, 1.6, 9.5, 0, 1.5)), '#ecd0b6') + P(poly([PJ(-1.7, 9.5, 1.5), PJ(0, 9.5, 2.1), PJ(1.7, 9.5, 1.5)]), '#cf8f74');
  for (i = 0; i < 4; i++) { var wq = PJ(-1.1 + i * 0.7, 9.5, 0.9); fz += P(blob(wq[0], wq[1], 2.4, 3, r, { n: 5 }), '#fdeab8'); }
  fz += P(blob(322, 118, 40, 8, r, { n: 8 }), '#fff3d8', 'opacity=".8"');
  o += '<g transform="translate(0,-34)" filter="url(#' + u + 'fb)">' + fz + '</g>';
  /* ground + cobbles */
  o += P(poly([PJ(-1.6, -0.5, 0), PJ(1.6, -0.5, 0), PJ(1.6, 14, 0), PJ(-1.6, 14, 0)]), c.lg('gnd', 0, 84, 0, 270, [[0, '#f8e8cf'], [0.3, '#ecd0a8'], [0.65, '#d9ae82'], [1, '#bd8d66']]));
  var z = -0.12, zs;
  while (z < 2.7) {
    zs = 0.12 + z * 0.06;
    var x = -1.58, rowOff = r() * 0.1;
    while (x < 1.58) {
      var w = 0.2 + r() * 0.14, a0 = x + rowOff, cb = [PJ(a0, z, 0), PJ(a0 + w, z + r() * 0.01, 0), PJ(a0 + w, z + zs, 0), PJ(a0, z + zs, 0)];
      var tone = ['#e9cba4', '#dcb78e', '#f1d8b2', '#cfa47c', '#e3c19a'][Math.floor(r() * 5)];
      var cs = shrink(cb, 0.1);
      o += P(rq(cs), tone, 'fill-opacity=".85"');
      if (z < 0.7) o += K('M' + pt(cs[3][0], cs[3][1]) + 'L' + pt(cs[2][0] - 1, cs[2][1]), '#fff1d6', 0.9, 0.6);
      x += w + 0.015;
    }
    z += zs;
  }
  for (z = 2.8; z < 11; z += 0.5 + z * 0.1) { var yy = PJ(0, z, 0)[1]; o += K('M' + pt(PJ(-1.5, z, 0)[0], yy) + 'Q' + pt(320, yy + 0.8) + ' ' + pt(PJ(1.5, z, 0)[0], yy), '#a87b5a', 0.6, 0.4); }
  o += P(blob(330, 200, 150, 40, r, { n: 9 }), c.rg('lw', 330, 200, 150, [[0, '#fff0b8', 0.5], [0.6, '#ffe6a0', 0.2], [1, '#ffe6a0', 0]]));
  /* house walls */
  var WL = [[8, 14, 1.3, '#e7bfa2'], [5, 8, 1.5, '#e0b494'], [3.3, 5, 1.75, '#ecc9a4'], [2, 3.3, 2.15, '#dfb08c'], [0.95, 2, 1.65, '#e8c4a0'], [-0.7, 0.95, 2.05, '#e2b896']];
  var WR = [[8.5, 14, 1.35, '#f6d8b4'], [5.5, 8.5, 1.8, '#f4c9a0'], [3.6, 5.5, 1.6, '#f9dfb6'], [2.3, 3.6, 2.1, '#f2c096'], [1.1, 2.3, 1.7, '#f8d9ae'], [-0.7, 1.1, 1.95, '#f5cba2']];
  function wall(side, seg, idx) {
    var za = seg[0], zb = seg[1], h = seg[2], col = fogc(seg[3], za), X = side * 1.6, d = '', q, fg = Math.min(0.7, za * 0.08);
    var fq = VP(X, za, zb, 0, h);
    d += P(poly(fq), c.bg(GID('w'), 0, 0, 0, 1, side < 0 ? [[0, mix(col, '#b9a0b8', 0.35)], [0.6, mix(col, '#a5909f', 0.2)], [1, mix(col, '#e9b890', 0.3)]] : [[0, mix(col, '#fff0c8', 0.3)], [0.6, col], [1, mix(col, '#e8985a', 0.3)]]));
    if (za < 3) for (j = 0; j < 4; j++) { var mz = lerp(za, zb, r()), my = r() * h, mp = PJ(X, mz, my); d += P(blob(mp[0], mp[1], (6 + r() * 14) / (1 + mz), (4 + r() * 8) / (1 + mz) * 2.5, r, { n: 6 }), r() < 0.5 ? '#fff4dc' : '#a0705a', 'opacity="' + (0.1 + r() * 0.1) + '"'); }
    var rf = [PJ(side * 1.34, za, h), PJ(side * 1.34, zb, h), PJ(side * 2.0, zb, h + 0.5), PJ(side * 2.0, za, h + 0.5)];
    d += P(poly(rf), c.bg(GID('r'), 0, 0, 0, 1, side < 0 ? [[0, mix('#b36a58', '#f9e1c8', fg)], [1, mix('#8a4e4c', '#f9e1c8', fg)]] : [[0, mix('#e08a62', '#f9e1c8', fg)], [1, mix('#c26a4c', '#f9e1c8', fg)]]));
    var tl = ''; for (j = 1; j < (za < 3 ? 5 : 2); j++) { var t0 = PJ(side * lerp(1.34, 2, j / 5), za, h + 0.5 * j / 5), t1 = PJ(side * lerp(1.34, 2, j / 5), zb, h + 0.5 * j / 5); tl += 'M' + pt(t0[0], t0[1]) + 'L' + pt(t1[0], t1[1]); }
    d += K(tl, side < 0 ? '#5e3440' : '#8d3d2c', 0.7, 0.4 * (1 - fg));
    var eave = VP(side * 1.34, za, zb, h - 0.06, h + 0.02);
    d += P(poly(eave), mix('#6a4634', '#f9e1c8', fg)) + K('M' + pt(eave[3][0], eave[3][1]) + 'L' + pt(eave[2][0], eave[2][1]), side < 0 ? '#c9a09a' : '#ffe2a8', 0.9, 0.7);
    var zc;
    for (zc = za + 0.45; zc < zb - 0.3 && zc < 5; zc += 1.0) {
      var y0 = h - 0.78, y1 = h - 0.28, fw = 0.2, wf = VP(X, zc - fw, zc + fw, y0, y1), fgw = Math.min(0.7, zc * 0.08);
      d += P(poly(shrink(wf, -0.12)), mix(side < 0 ? '#f2dcc2' : '#fff1d2', '#f9e1c8', fgw));
      d += P(poly(wf), mix('#b9cbc4', '#f9e1c8', fgw));
      var cx0 = PJ(X, zc, y0), cx1 = PJ(X, zc, y1), m0 = PJ(X, zc - fw, (y0 + y1) / 2), m1 = PJ(X, zc + fw, (y0 + y1) / 2);
      d += K('M' + pt(cx0[0], cx0[1]) + 'L' + pt(cx1[0], cx1[1]) + 'M' + pt(m0[0], m0[1]) + 'L' + pt(m1[0], m1[1]), '#f2dcc2', 0.8, 0.9);
      var shc = mix((idx + Math.round(zc * 2)) % 2 ? '#6f9a74' : '#c0604c', '#f9e1c8', fgw);
      d += P(poly(VP(X, zc - fw - 0.16, zc - fw - 0.01, y0, y1)), shc) + P(poly(VP(X, zc + fw + 0.01, zc + fw + 0.16, y0, y1)), shc);
      if (za < 3.5) {
        d += P(poly(VP(X, zc - fw - 0.04, zc + fw + 0.04, y0 - 0.1, y0)), '#8a5a3a');
        for (j = 0; j < 4; j++) { var fp = PJ(X, zc - fw + j * (fw * 2 / 3), y0 + 0.02), fs = 1 / (1 + zc); d += P(blob(fp[0], fp[1] - 1, 2.6 * fs + 1, 2.2 * fs + 1, r, { n: 5 }), j % 2 ? '#e4584a' : '#f08aa0'); }
      }
    }
    if (za < 4 && (idx % 2 === 1 || za < 0)) {
      var dz = (za + zb) / 2 + (side < 0 ? 0.1 : -0.1), dq = VP(X, dz - 0.2, dz + 0.2, 0, 0.78);
      d += P(poly(dq), c.bg(GID('d'), 0, 0, 1, 0, [[0, '#7a9a82'], [1, '#4f6e66']])) + K('M' + pt(PJ(X, dz, 0)[0], PJ(X, dz, 0)[1]) + 'L' + pt(PJ(X, dz, 0.78)[0], PJ(X, dz, 0.78)[1]), '#2e4a44', 0.8, 0.6);
    }
    d += K('M' + pt(fq[0][0], fq[0][1]) + 'L' + pt(fq[1][0], fq[1][1]), '#7a5a48', 1, 0.5);
    return d;
  }
  for (i = 0; i < WL.length; i++) o += wall(-1, WL[i], i);
  for (i = 0; i < WR.length; i++) o += wall(1, WR[i], i);
  o += glow(c, 'rw', 560, 120, 170, '#ffd88a', 0.42) + glow(c, 'rw2', 470, 60, 90, '#fff0b0', 0.35);
  o += P(poly(VP(-1.6, -0.7, 14, 0, 2.2)), '#5b4c86', 'opacity=".13"');
  /* soft cast shadows on the lane */
  var sh = '', lh = [[-0.7, 0.95, 2.05], [0.95, 2, 1.65], [2, 3.3, 2.15], [3.3, 5, 1.75], [5, 8, 1.5]];
  for (i = 0; i < lh.length; i++) sh += P(poly([PJ(-1.6, lh[i][0], 0), PJ(-1.6 + lh[i][2] * 0.5, lh[i][0] + 0.1, 0), PJ(-1.6 + lh[i][2] * 0.5, lh[i][1] + 0.1, 0), PJ(-1.6, lh[i][1], 0)]), '#4a3a7a', 'opacity=".38"');
  sh += P(poly([PJ(-1.0, 0.0, 0), PJ(-0.2, 0.15, 0), PJ(-0.2, 0.95, 0), PJ(-1.0, 0.8, 0)]), '#4a3a7a', 'opacity=".38"');
  sh += P(poly([PJ(-1.0, 1.4, 0), PJ(-0.35, 1.5, 0), PJ(-0.35, 2.4, 0), PJ(-1.0, 2.3, 0)]), '#4a3a7a', 'opacity=".34"');
  sh += P(poly([PJ(0.0, 0.2, 0), PJ(0.78, 0.3, 0), PJ(0.78, 0.7, 0), PJ(0.0, 0.62, 0)]), '#4a3a7a', 'opacity=".38"');
  sh += P(poly([PJ(0.6, 2.0, 0), PJ(1.3, 2.1, 0), PJ(1.3, 2.9, 0), PJ(0.6, 2.8, 0)]), '#4a3a7a', 'opacity=".3"');
  o += '<g filter="url(#' + u + 'mb)">' + sh + '</g>';

  /* ---------- helpers: heaps, crates, bells, bunting ---------- */
  function heap(cx, cy, R, kind, rows, cols) {
    var d = '', jj, ii, n;
    for (jj = rows - 1; jj >= 0; jj--) {
      n = cols - jj;
      for (ii = 0; ii < n; ii++) d += fruit(c, Array.isArray(kind) ? kind[(ii + jj) % kind.length] : kind, cx + (ii - (n - 1) / 2) * R * 1.95 + (r() - 0.5) * R * 0.3, cy - jj * R * 1.45 + (r() - 0.5) * R * 0.2, R * (0.92 + r() * 0.16));
    }
    return d;
  }
  var wc = {};
  function sunRays(x, y, r0, r1) { var d = '', a; for (a = 0; a < 6.28; a += 0.9) d += 'M' + pt(x + Math.cos(a) * r0, y + Math.sin(a) * r0) + 'L' + pt(x + Math.cos(a) * r1, y + Math.sin(a) * r1); return d; }
  function woodG(col1, col2) { var key = col1 + col2; if (!wc[key]) wc[key] = c.bg(GID('wd'), 0, 0, 0, 1, [[0, col1], [1, col2]]); return wc[key]; }
  function planks(fq, n, col, w) { var d = '', ii; for (ii = 1; ii < n; ii++) { var t = ii / n; d += 'M' + pt(lerp(fq[0][0], fq[1][0], t), lerp(fq[0][1], fq[1][1], t)) + 'L' + pt(lerp(fq[3][0], fq[2][0], t), lerp(fq[3][1], fq[2][1], t)); } return K(d, col, w, 0.55); }
  function crate(X, Zc, wx, wz, h, kind, rows, cols) {
    var d = '', f = 1 / (1 + Zc), side = X < 0 ? 1 : -1;
    d += P(poly(HP(X - wx / 2 + 0.05, X + wx / 2 + 0.1, Zc - 0.02, Zc + wz + 0.06, 0)), '#5a3a4a', 'opacity=".25"');
    var fr = ZP(X - wx / 2, X + wx / 2, Zc, 0, h), sd = VP(X + side * wx / 2, Zc, Zc + wz, 0, h), tp = HP(X - wx / 2, X + wx / 2, Zc, Zc + wz, h);
    d += P(poly(sd), woodG('#a8703c', '#6e4526')) + P(poly(fr), woodG('#d9a566', '#9a6636')) + planks(fr, 1, '#5a3a1c', 0.7);
    d += K('M' + pt((fr[0][0] + fr[3][0]) / 2, (fr[0][1] + fr[3][1]) / 2) + 'L' + pt((fr[1][0] + fr[2][0]) / 2, (fr[1][1] + fr[2][1]) / 2), '#5a3a1c', 0.8, 0.6) + K('M' + pt(fr[3][0], fr[3][1]) + 'L' + pt(fr[2][0], fr[2][1]), '#ffe2a8', 0.8, 0.7);
    d += P(poly(tp), '#3a2418');
    var tc = PJ(X, Zc + wz / 2, h);
    d += heap(tc[0], tc[1] + 1, 0.052 * E * f, kind, rows, cols);
    return d;
  }
  function bell(x, y, s) {
    var g = c.og(GID('bl'), 0.35, 0.3, 0.8, [[0, '#fff3b0'], [0.5, '#e0a63a'], [1, '#8a5a1c']]);
    return K('M' + pt(x, y - 7 * s) + 'L' + pt(x, y - 4 * s), '#6a4a2c', 0.7) + P('M' + pt(x - 3.4 * s, y) + 'C' + pt(x - 3.4 * s, y - 2 * s) + ' ' + pt(x - 2.4 * s, y - 4.6 * s) + ' ' + pt(x, y - 4.6 * s) + 'C' + pt(x + 2.4 * s, y - 4.6 * s) + ' ' + pt(x + 3.4 * s, y - 2 * s) + ' ' + pt(x + 3.4 * s, y) + 'Z', g) + P(blob(x, y + 0.2 * s, 1 * s, 0.8 * s, r, { n: 5 }), '#5a3a1c') + K('M' + pt(x - 2 * s, y - 0.8 * s) + 'Q' + pt(x - 2 * s, y - 3 * s) + ' ' + pt(x - 0.8 * s, y - 3.8 * s), '#fffbe0', 0.7, 0.85);
  }
  function bunt(Z, Yh, sag, n, cols) {
    var a = PJ(-1.55, Z, Yh), b = PJ(1.55, Z, Yh), cp = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag * 2], pp = qpts(a, b, cp, 24), d = '', ii, f = 1 / (1 + Z);
    d += K(sm(pp), '#6a4a3a', 0.9, 0.85);
    var fl = '';
    for (ii = 1; ii < n; ii++) {
      var t = ii / n, m = 1 - t, px = m * m * a[0] + 2 * m * t * cp[0] + t * t * b[0], py = m * m * a[1] + 2 * m * t * cp[1] + t * t * b[1], wf = (b[0] - a[0]) / n * 0.34, hf = wf * 1.3, ang = (t - 0.5) * 0.5 * sag / 12;
      var colr = cols[ii % cols.length];
      d += P('M' + pt(px - wf, py - ang) + 'L' + pt(px + wf, py + ang) + 'Q' + pt(px + wf * 0.5 + hf * 0.1, py + hf * 0.5) + ' ' + pt(px, py + hf) + 'Q' + pt(px - wf * 0.5, py + hf * 0.5) + ' ' + pt(px - wf, py - ang) + 'Z', colr);
      fl += 'M' + pt(px - wf * 0.85, py + 0.5 - ang) + 'Q' + pt(px - wf * 0.35, py + hf * 0.5) + ' ' + pt(px - 0.5, py + hf * 0.88);
    }
    return d + K(fl, '#fff6dc', 0.7, 0.6);
  }
  /* ---------- stalls ---------- */
  function stall(side, Z0, Z1, sp) {
    var d = '', XF = 0.82, XB = 1.42, ii, lit = side > 0, nz = Math.max(2, Math.round((Z1 - Z0) / 0.32));
    function sc(col) { return side < 0 ? mix(col, '#6a5a90', 0.26) : mix(col, '#ffd890', 0.1); }
    var fg = Math.min(0.5, Z0 * 0.09);
    function fc(col) { return mix(sc(col), '#f9e1c8', fg); }
    /* dark inside with shelves */
    d += P(poly(VP(side * XB, Z0, Z1, 0.46, 1.15)), c.bg(GID('in'), 0, 0, 0, 1, [[0, fc('#8a5238')], [1, fc('#4a2c34')]]));
    var jars = [['#d9453a', '#f0b43c', '#7aa84a'], ['#f0b43c', '#d9453a', '#c88a52']];
    for (ii = 0; ii < nz; ii++) { var jp = PJ(side * (XB - 0.02), Z0 + (Z1 - Z0) * (ii + 0.5) / nz, 0.78 + (ii % 2) * 0.22), js = 1 / (1 + Z0 + (Z1 - Z0) / 2); d += P(blob(jp[0], jp[1], 3.6 * js + 1, 4.6 * js + 1, r, { n: 5 }), fc(jars[ii % 2][ii % 3])) + P(blob(jp[0] - 0.6, jp[1] - 1, 1.2 * js, 1.6 * js, r, { n: 5 }), '#fff', 'opacity=".55"'); }
    var shl = PJ(side * (XB - 0.02), Z0, 0.7), shr = PJ(side * (XB - 0.02), Z1, 0.7), sl2 = PJ(side * (XB - 0.02), Z0, 0.96), sr2 = PJ(side * (XB - 0.02), Z1, 0.96);
    d += K('M' + pt(shl[0], shl[1] + 2) + 'L' + pt(shr[0], shr[1] + 2) + 'M' + pt(sl2[0], sl2[1] + 2) + 'L' + pt(sr2[0], sr2[1] + 2), fc('#a56a3c'), 1.3, 0.9);
    /* counter */
    var top = HP(side * XF, side * 1.38, Z0, Z1, 0.46), cf = VP(side * XF, Z0, Z1, 0, 0.46);
    d += P(poly(top), fc('#dcae72'));
    d += P(poly(cf), c.bg(GID('cf'), 0, 0, 0, 1, [[0, fc('#d29a5c')], [0.6, fc('#a87040')], [1, fc('#6a4228')]])) + planks(cf, nz * 2, fc('#4e2e18'), 0.8);
    d += K('M' + pt(cf[3][0], cf[3][1]) + 'L' + pt(cf[2][0], cf[2][1]), lit ? '#ffe9b0' : '#d8c4d8', 0.9, 0.8);
    /* goods */
    for (ii = 0; ii < nz; ii++) {
      var za = Z0 + (Z1 - Z0) * ii / nz + 0.03, zb = Z0 + (Z1 - Z0) * (ii + 1) / nz - 0.03, zm = (za + zb) / 2, fq = 1 / (1 + zm);
      var cfq = VP(side * (XF + 0.05), za, zb, 0.46, 0.6);
      d += P(poly(cfq), fc('#c48a50')) + K('M' + pt(cfq[3][0], cfq[3][1]) + 'L' + pt(cfq[2][0], cfq[2][1]), '#fff0c0', 0.7, 0.7);
      var kind = sp.goods[ii % sp.goods.length], hc = PJ(side * 1.08, zm, 0.6);
      d += heap(hc[0], hc[1], 0.05 * E * fq, kind, Z0 > 1.8 ? 2 : 3, Z0 > 1.8 ? 3 : 4);
    }
    /* posts */
    var pz = [Z0, Z1];
    for (ii = 0; ii < 2; ii++) { var pq = ZP(side * (XF - 0.03), side * (XF + 0.03), pz[ii], 0, 1.05); d += P(poly(pq), fc('#a8703c')) + K('M' + pt(pq[0][0] + 1, pq[0][1]) + 'L' + pt(pq[3][0] + 1, pq[3][1]), '#ffe2a8', 0.8, 0.6); }
    /* awning */
    function aw(uu, vv) { return PJ(side * (0.74 + 0.7 * vv), Z0 + (Z1 - Z0) * uu, 0.98 + 0.42 * vv); }
    var ns = Math.max(4, Math.round((Z1 - Z0) / 0.14)), awc = [sc(sp.aw[0]), sc(sp.aw[1])];
    for (ii = 0; ii < ns; ii++) d += P(poly([aw(ii / ns, 0), aw((ii + 1) / ns, 0), aw((ii + 1) / ns, 1), aw(ii / ns, 1)]), mix(awc[ii % 2], '#f9e1c8', fg));
    var pa = [aw(0.38, 0.28), aw(0.6, 0.28), aw(0.6, 0.62), aw(0.38, 0.62)];
    d += P(poly(pa), mix(sc(sp.patch), '#f9e1c8', fg)) + K('M' + pt(pa[0][0], pa[0][1]) + 'L' + pt(pa[1][0], pa[1][1]) + 'L' + pt(pa[2][0], pa[2][1]) + 'L' + pt(pa[3][0], pa[3][1]) + 'Z', '#fff2d0', 0.7, 0.8, 'stroke-dasharray="1.6 1.4"');
    d += P(poly([aw(0, 0), aw(1, 0), aw(1, 1), aw(0, 1)]), c.lg(GID('ag'), aw(0.5, 0)[0], aw(0.5, 0)[1], aw(0.5, 1)[0], aw(0.5, 1)[1], lit ? [[0, '#fff3c8', 0.3], [1, '#7a2a24', 0.28]] : [[0, '#a898c8', 0.2], [1, '#3a2a50', 0.34]]));
    var sm0 = '';
    for (ii = 1; ii < ns; ii++) sm0 += 'M' + pt(aw(ii / ns, 0)[0], aw(ii / ns, 0)[1]) + 'L' + pt(aw(ii / ns, 1)[0], aw(ii / ns, 1)[1]);
    d += K(sm0, '#5a2a2a', 0.5, 0.3) + K('M' + pt(aw(0, 1)[0], aw(0, 1)[1]) + 'L' + pt(aw(1, 1)[0], aw(1, 1)[1]), '#4a2a24', 1.2, 0.6);
    /* scalloped valance on the front edge */
    for (ii = 0; ii < ns; ii++) {
      var t0 = PJ(side * 0.74, Z0 + (Z1 - Z0) * ii / ns, 0.98), t1 = PJ(side * 0.74, Z0 + (Z1 - Z0) * (ii + 1) / ns, 0.98), b0 = PJ(side * 0.74, Z0 + (Z1 - Z0) * ii / ns, 0.88), b1 = PJ(side * 0.74, Z0 + (Z1 - Z0) * (ii + 1) / ns, 0.88);
      var dep = 0.075 * E / (1 + Z0 + (Z1 - Z0) * (ii + 0.5) / ns), vm = mid(b0, b1);
      d += P('M' + pt(t0[0], t0[1]) + 'L' + pt(t1[0], t1[1]) + 'L' + pt(b1[0], b1[1]) + 'Q' + pt(vm[0], vm[1] + dep) + ' ' + pt(b0[0], b0[1]) + 'Z', mix(awc[ii % 2], '#f9e1c8', fg)) + K('M' + pt(b1[0], b1[1]) + 'Q' + pt(vm[0], vm[1] + dep) + ' ' + pt(b0[0], b0[1]), '#5a2a2a', 0.7, 0.5);
    }
    d += P(poly([PJ(side * 0.74, Z0, 0.98), PJ(side * 0.74, Z1, 0.98), PJ(side * 0.74, Z1, 0.88), PJ(side * 0.74, Z0, 0.88)]), '#3a1a1a', 'opacity=".12"');
    var vl = PJ(side * 0.74, Z0, 0.98), vr = PJ(side * 0.74, Z1, 0.98);
    d += K('M' + pt(vl[0], vl[1] + 0.5) + 'L' + pt(vr[0], vr[1] + 0.5), lit ? '#fff4d0' : '#d8cce8', 0.9, 0.8);
    /* hanging things */
    if (sp.bells) for (ii = 0; ii < sp.bells; ii++) { var bp = PJ(side * 0.74, Z0 + (Z1 - Z0) * (ii + 0.5) / sp.bells, 0.88), bs = 1.9 / (1 + Z0 + (Z1 - Z0) / 2); d += bell(bp[0], bp[1] + 0.075 * E / (1 + Z0 + (Z1 - Z0) * 0.5) + 6 * bs, 1.3 * bs + 0.3); }
    if (sp.garlic) { var gp = PJ(side * 0.76, Z0 + (Z1 - Z0) * 0.5, 0.88), gs = 1 / (1 + Z0 + (Z1 - Z0) / 2); d += K('M' + pt(gp[0], gp[1]) + 'L' + pt(gp[0], gp[1] + 20 * gs), '#7a5a3a', 1) + [0, 1, 2, 3].map(function (q) { return P(blob(gp[0] + (q % 2 ? 2.6 : -2.6) * gs, gp[1] + (5 + q * 5) * gs, 3 * gs + 0.6, 3.5 * gs + 0.6, r, { n: 5 }), '#fbf0dc') + P(blob(gp[0] + (q % 2 ? 1.8 : -3.4) * gs, gp[1] + (4 + q * 5) * gs, 1 * gs + 0.3, 1.2 * gs + 0.3, r, { n: 5 }), '#fff', 'opacity=".8"'); }).join(''); }
    if (sp.sign) { var sg = VP(side * (XF - 0.01), (Z0 + Z1) / 2 - 0.1, (Z0 + Z1) / 2 + 0.1, 0.06, 0.34), sx1 = (sg[0][0] + sg[1][0]) / 2, sy1 = (sg[0][1] + sg[3][1]) / 2, sr = Math.abs(sg[1][0] - sg[0][0]) * 0.22 + 1; d += P(poly(sg), '#2f4a40') + K(blob(sx1, sy1, sr, sr, r, { n: 6, irr: 0.04 }), '#fbf3e0', 0.8, 0.9) + K(sunRays(sx1, sy1, sr + 1.5, sr + 3.2), '#fbf3e0', 0.7, 0.8); }
    return d;
  }
  var STL = [
    { s: -1, a: 2.9, b: 3.7, sp: { aw: ['#f2dfc0', '#c88a5a'], patch: '#e0b050', goods: ['le', 'or'] } },
    { s: 1, a: 3.7, b: 4.6, sp: { aw: ['#f4e2b0', '#e2a846'], patch: '#c9623f', goods: ['ca', 'pe'] } },
    { s: 1, a: 2.2, b: 3.1, sp: { aw: ['#f8ead0', '#d8483c'], patch: '#f0b43c', goods: ['or', 'ap', 'le'], bells: 2 } },
    { s: -1, a: 1.5, b: 2.4, sp: { aw: ['#f6e8c8', '#c4573c'], patch: '#e8b45a', goods: ['to', 'ca', 'pe'], garlic: 1 } },
    { s: 1, a: 0.25, b: 1.05, sp: { aw: ['#fbefd4', '#d9453a'], patch: '#e8b45a', goods: ['ap', 'or', 'to', 'pe'], bells: 3, sign: 1 } },
    { s: -1, a: 0.2, b: 1.0, sp: { aw: ['#f4e6c6', '#c9623f'], patch: '#7aa070', goods: ['ap', 'pe', 'ca', 'le'], sign: 1 } }
  ];
  /* bench on the right between the stalls */
  function bench() {
    var d = '', b0 = 1.3, b1 = 1.9, X0 = 0.98, X1 = 1.3;
    d += P(poly(HP(X0 - 0.02, X1 + 0.12, b0 - 0.02, b1 + 0.1, 0)), '#5a3a4a', 'opacity=".22"');
    var legs = [[X0 + 0.02, b0 + 0.04], [X0 + 0.02, b1 - 0.04], [X1 - 0.02, b0 + 0.04], [X1 - 0.02, b1 - 0.04]];
    for (var q = 0; q < 4; q++) d += P(poly(ZP(legs[q][0] - 0.03, legs[q][0] + 0.03, legs[q][1], 0, 0.42)), '#6e4526');
    d += P(poly(ZP(X1 - 0.04, X1 + 0.02, b0 + 0.04, 0.42, 0.9)), '#7a4e2c') + P(poly(ZP(X1 - 0.04, X1 + 0.02, b1 - 0.04, 0.42, 0.9)), '#7a4e2c');
    d += P(poly(VP(X1, b0, b1, 0.78, 0.88)), woodG('#e9bd82', '#a8703c')) + P(poly(VP(X1, b0, b1, 0.62, 0.72)), woodG('#e9bd82', '#a8703c')) + K('M' + pt(PJ(X1, b0, 0.88)[0], PJ(X1, b0, 0.88)[1]) + 'L' + pt(PJ(X1, b1, 0.88)[0], PJ(X1, b1, 0.88)[1]), '#fff0c0', 0.8, 0.8);
    var sf = VP(X0, b0, b1, 0.36, 0.42), st = HP(X0, X1, b0, b1, 0.42);
    d += P(poly(st), woodG('#f0cc90', '#c08a50')) + P(poly(sf), woodG('#d9a566', '#8a5a30'));
    d += K('M' + pt(sf[3][0], sf[3][1]) + 'L' + pt(sf[2][0], sf[2][1]), '#fff0c0', 0.9, 0.9);
    d += planks(st, 4, '#7a4e2c', 0.6);
    /* a bun on a cloth, steaming a little */
    var bp = PJ(1.14, 1.6, 0.42), bf = 1 / (1 + 1.6);
    d += P(poly([[bp[0] - 8, bp[1] + 0.5], [bp[0] + 7, bp[1] - 1.6], [bp[0] + 9, bp[1] + 1.6], [bp[0] - 6, bp[1] + 3.4]]), '#f6ead0') + fruit(c, 'bn', bp[0], bp[1] - 2.4, 4.4, 0.1);
    return d;
  }
  var items = [];
  for (i = 0; i < STL.length; i++) items.push({ z: STL[i].a, f: (function (q) { return function () { return stall(q.s, q.a, q.b, q.sp); }; })(STL[i]) });
  items.push({ z: 1.3, f: bench });
  items.push({ z: 0.97, f: function () { return crate(-0.62, 0.95, 0.4, 0.34, 0.28, ['ap', 'le'], 2, 3) + crate(0.5, 0.95, 0.4, 0.34, 0.28, ['ca'], 2, 3); } });
  items.sort(function (a, b) { return b.z - a.z; });
  for (i = 0; i < items.length; i++) o += items[i].f();
  /* bunting */
  var bc = ['#d9453a', '#f6e6c0', '#e8a43c', '#c46a52', '#f1c9a0'];
  o += bunt(4.2, 1.75, 4, 9, bc) + bunt(2.6, 1.85, 7, 10, bc) + bunt(1.3, 1.95, 11, 11, bc) + bunt(0.3, 2.1, 17, 12, bc);
  PR = 1;
  /* ---------- the baker's table with the steaming bread basket ---------- */
  var tt = HP(-0.4, 0.4, 0.12, 0.54, 0.4), tf = ZP(-0.4, 0.4, 0.12, 0, 0.4), hemY = lerp(tf[3][1], tf[0][1], 0.66), NS = 10, tw = tf[2][0] - tf[3][0];
  o += P(blob(352, 238, 76, 7, r, { n: 8 }), '#5a3a4a', 'opacity=".3"');
  /* table legs and the cloth */
  o += P(poly([[tf[3][0] + 3, hemY], [tf[3][0] + 9, hemY], [tf[3][0] + 9, tf[0][1] - 1], [tf[3][0] + 3, tf[0][1] - 1]]), '#7a4e2c') + P(poly([[tf[2][0] - 9, hemY], [tf[2][0] - 3, hemY], [tf[2][0] - 3, tf[0][1] - 1], [tf[2][0] - 9, tf[0][1] - 1]]), '#6a4228');
  o += P(poly(tt), c.bg(GID('tt'), 0, 0, 0, 1, [[0, '#fff8e6'], [1, '#f1dcba']]));
  var ckd = '';
  for (i = 0; i < NS; i++) {
    var xa = lerp(tf[3][0], tf[2][0], i / NS), xb = lerp(tf[3][0], tf[2][0], (i + 1) / NS), ya = lerp(tf[3][1], tf[2][1], i / NS), yb = lerp(tf[3][1], tf[2][1], (i + 1) / NS), hm = hemY + 2.5 * Math.sin(i * 2.1);
    var pth = 'M' + pt(xa, ya) + 'L' + pt(xb, yb) + 'L' + pt(xb + (r() - 0.5), hm + 1) + 'Q' + pt((xa + xb) / 2, hm + 7 + (i % 3)) + ' ' + pt(xa, hm + 1) + 'Z';
    o += P(pth, i % 2 ? '#fbf0d8' : '#d9453a');
  }
  o += P(poly([tf[3], tf[2], [tf[2][0], hemY + 4], [tf[3][0], hemY + 4]]), c.lg(GID('tfs'), 0, tf[3][1], 0, hemY + 6, [[0, '#ffffff', 0.1], [0.5, '#000000', 0], [1, '#5a3a4a', 0.3]]));
  var fl2 = ''; for (i = 1; i < 8; i++) { var fx = lerp(tf[3][0], tf[2][0], i / 8) + (r() - 0.5) * 3; fl2 += 'M' + pt(fx, tf[3][1] + 1) + 'Q' + pt(fx + (r() - 0.5) * 3, (tf[3][1] + hemY) / 2) + ' ' + pt(fx + (r() - 0.5) * 3, hemY + 2); }
  o += K(fl2, '#7a3a30', 0.8, 0.25) + K('M' + pt(tf[3][0], tf[3][1] + 0.4) + 'L' + pt(tf[2][0], tf[2][1] + 0.4), '#ffffff', 1.2, 0.95);
  o += K('M' + pt(tt[0][0] + 4, tt[0][1] - 0.5) + 'Q' + pt(320, tt[0][1] + 2) + ' ' + pt(tt[1][0] - 4, tt[1][1] - 0.5), '#e8d2aa', 1, 0.6);
  /* basket */
  var Bx = 322, By = 173, Bw = 62, Bh = 31;
  o += P(blob(Bx + 12, By + 0.5, 40, 4, r, { n: 7 }), '#5a3a4a', 'opacity=".28"');
  o += wickerBack(c, Bx, By, Bw, Bh, false);
  o += gingham([Bx - 28, By - Bh + 1], [Bx - 4, By - Bh - 4], [Bx + 2, By - Bh + 9], [Bx - 26, By - Bh + 12], 5, 2, '#f6ead0', '#d9453a');
  var rowsB = [[[-18, 0], [-9, 0.5], [0, 0], [9, 0.5], [18, 0]], [[-13, -9], [-4, -9.5], [5, -9], [14, -9.5]], [[-8, -18], [1, -18.5], [10, -18]], [[-2, -26]]], bunsLit = '';
  for (i = rowsB.length - 1; i >= 0; i--) for (j = 0; j < rowsB[i].length; j++) bunsLit += fruit(c, 'bn', Bx + rowsB[i][j][0], By - Bh + rowsB[i][j][1] - 3, 8.2 + r() * 1.2);
  o += bunsLit + wickerFront(c, Bx, By, Bw, Bh);
  o += gingham([Bx + 6, By - Bh + 5], [Bx + 30, By - Bh - 1], [Bx + 30, By - Bh + 12], [Bx + 8, By - Bh + 15], 4, 2, '#f6ead0', '#d9453a');
  o += wickerFront(c, Bx, By, Bw, Bh).replace(/<path[^>]*stroke-width="1"[^>]*\/>/, '');
  o += '<g transform="translate(0,-10)">';
  /* loose buns and a small covered basket on the table */
  o += fruit(c, 'bn', 281, 181, 6.8, -0.1) + fruit(c, 'bn', 292, 184, 6.2, 0.2) + P(blob(286, 187.5, 14, 1.8, r, { n: 6 }), '#5a3a4a', 'opacity=".25"');
  var sb = wickerBack(c, 360, 184, 22, 12, true);
  o += sb + P(poly([[349, 172], [372, 171], [374, 175], [348, 176]]), '#f6ead0') + gingham([349, 172], [372, 171], [374, 176], [348, 177], 4, 1, '#f6ead0', '#d9453a') + wickerFront(c, 360, 184, 22, 12);
  /* chalk sign on the table corner */
  o += P(poly([[366, 190], [382, 189], [383, 176], [367, 177]]), '#2f4a40') + K('M366,190L382,189L383,176L367,177Z', '#c18a4a', 1.5) + K(blob(374, 183, 3, 3, r, { n: 6, irr: 0.04 }), '#fbf3e0', 0.7, 0.9) + K(sunRays(374, 183, 4.4, 6.2), '#fbf3e0', 0.6, 0.8);
  o += '</g>';
  /* ---------- foreground: apple crate (left) and veg basket (right) ---------- */
  var cfq = [[28, 232], [146, 230], [148, 258], [26, 260]], ctq = [[34, 222], [144, 220], [146, 230], [30, 232]];
  o += P(blob(94, 258, 78, 5, r, { n: 8 }), '#5a3a4a', 'opacity=".3"');
  o += P(poly(cfq), c.bg(GID('fc'), 0, 0, 0, 1, [[0, '#d9a566'], [0.6, '#a8703c'], [1, '#6e4526']])) + planks(cfq, 5, '#4e2e18', 0.9) + K('M30,244L146,242', '#4e2e18', 1, 0.5) + K('M28,233L146,231', '#ffe2a8', 1.2, 0.8);
  o += P(poly(ctq), '#3a2418');
  o += heap(88, 222, 12, ['ap', 'or', 'ap', 'pe'], 3, 5) + fruit(c, 'ap', 140, 222, 11) + fruit(c, 'le', 36, 222, 9.5);
  o += P(blob(40, 253, 5, 3, r, { n: 5 }), '#5a3a1c', 'opacity=".35"');
  var Vx = 438, Vy = 256, Vw = 66, Vh = 38;
  o += P(blob(Vx + 14, Vy + 0.5, 44, 3.6, r, { n: 7 }), '#5a3a4a', 'opacity=".3"');
  o += wickerBack(c, Vx, Vy, Vw, Vh, false);
  var veg = '';
  for (i = 0; i < 6; i++) { var vx = Vx - 22 + i * 8.5, vl = 20 + (i % 3) * 6; veg += P('M' + pt(vx - 2.6, Vy - Vh + 1) + 'Q' + pt(vx - 1, Vy - Vh - vl * 0.6) + ' ' + pt(vx + 1.6, Vy - Vh - vl) + 'Q' + pt(vx + 3, Vy - Vh - vl * 0.5) + ' ' + pt(vx + 2.6, Vy - Vh + 1) + 'Z', i % 2 ? '#f08a28' : '#e57a1e') + K('M' + pt(vx - 0.6, Vy - Vh - 2) + 'L' + pt(vx + 0.4, Vy - Vh - vl * 0.7), '#ffc878', 0.8, 0.75) + '<g fill="#5f9a42">' + leafU(c, vx, Vy - Vh - 1, -1.7 + (i - 3) * 0.12, 11, 7) + leafU(c, vx + 1, Vy - Vh - 2, -1.4 + (i - 3) * 0.1, 9, 6) + '</g>'; }
  o += veg + fruit(c, 'ca', Vx - 8, Vy - Vh - 2, 12) + fruit(c, 'ca', Vx + 14, Vy - Vh - 1, 10.5) + fruit(c, 'to', Vx + 26, Vy - Vh + 1, 6.5);
  o += wickerFront(c, Vx, Vy, Vw, Vh) + wickerHandle(c, Vx, Vy, Vw, Vh, 14).replace(/<path/g, '<path opacity=".0"');
  /* ---------- light: shafts, steam, haze, bloom, motes ---------- */
  var shf = '';
  for (i = 0; i < 4; i++) shf += P('M' + pt(20 + i * 70, -6) + 'L' + pt(64 + i * 70, -6) + 'L' + pt(300 + i * 100, 262) + 'L' + pt(200 + i * 100, 262) + 'Z', '#fff2c0', 'opacity="' + (0.09 + (i % 2) * 0.06) + '"');
  o += '<g filter="url(#' + u + 'mb)">' + shf + '</g>';
  var stm = '';
  for (i = 0; i < 4; i++) { var sx0 = Bx - 14 + i * 11 + (r() - 0.5) * 3, sy0 = By - Bh - 24; stm += K('M' + pt(sx0, sy0) + 'C' + pt(sx0 - 6, sy0 - 12) + ' ' + pt(sx0 + 7, sy0 - 22) + ' ' + pt(sx0 + 1 + (i % 2) * 4, sy0 - 38 - r() * 10), '#fffaf0', 3.2 - i * 0.2, 0.5); }
  stm += K('M' + pt(PJ(1.14, 1.6, 0.42)[0], PJ(1.14, 1.6, 0.42)[1] - 7) + 'C' + pt(PJ(1.14, 1.6, 0.42)[0] - 3, PJ(1.14, 1.6, 0.42)[1] - 14) + ' ' + pt(PJ(1.14, 1.6, 0.42)[0] + 3, PJ(1.14, 1.6, 0.42)[1] - 19) + ' ' + pt(PJ(1.14, 1.6, 0.42)[0], PJ(1.14, 1.6, 0.42)[1] - 25), '#fffaf0', 1.6, 0.5);
  o += '<g filter="url(#' + u + 'sb)">' + stm + '</g>';
  o += P(blob(322, 90, 90, 20, r, { n: 9 }), c.rg('hz', 322, 90, 95, [[0, '#fff6dc', 0.75], [0.5, '#fff0d0', 0.35], [1, '#fff0d0', 0]]));
  for (i = 0; i < 26; i++) o += U(c, 'st', 150 + r() * 330, 20 + r() * 210, 0, (1.3 + r() * 1.6) / 10, null, '#fffbe6');
  o += glow(c, 'bl', 40, 24, 300, '#fff2c0', 0.4);
  return wrap(c, o, blurF(u + 'fb', 1.6) + blurF(u + 'mb', 1.5) + blurF(u + 'sb', 1.3));
}

var mine = { 5: s5, 9: s9 };
A.scene = function (n) { return mine[n] ? mine[n]('x3b3' + (++cc) + '_') : base(n); };
})();
