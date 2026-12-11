/* QUIZ1 art redraw A: scene 3 (The Dewy Path) and scene 4 (The Bamboo Bridge). Overrides art.js. */
(function () {
'use strict';
var A = window.QUIZ_ART; if (!A) return;
var base = A.scene, cc = 0, INK = '#2c3a30';

function RNG(seed) { var a = (seed * 2654435761) >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function F(n) { return Math.round(n * 10) / 10; }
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
function tf(x, y, ang, sx, sy, px, py) { var ca = Math.cos(ang), sa = Math.sin(ang); px *= sx; py *= sy; return [x + px * ca - py * sa, y + px * sa + py * ca]; }
function hx(s) { s = s.replace('#', ''); return [parseInt(s.substr(0, 2), 16), parseInt(s.substr(2, 2), 16), parseInt(s.substr(4, 2), 16)]; }
function mix(a, b, t) { var p = hx(a), q = hx(b), o = '#'; for (var i = 0; i < 3; i++) { var v = Math.round(p[i] + (q[i] - p[i]) * t); o += (v < 16 ? '0' : '') + v.toString(16); } return o; }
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
function F2(n) { return Math.round(n * 100) / 100; }
function U(c, id, x, y, ang, sx, sy, fill) {
  return '<use href="#' + c.u + id + '" transform="translate(' + pt(x, y) + ')' + (ang ? ' rotate(' + F(ang * 57.296) + ')' : '') + ' scale(' + F2(sx) + (sy == null ? '' : ',' + F2(sy)) + ')"' + (fill ? ' fill="' + fill + '"' : '') + '/>';
}
function shapes(c) {
  var u = c.u;
  c.defs.push('<g id="' + u + 'dw">' + P(place(RND, 5, 9, 0, 19, 15), '#1d4a2f', 'opacity=".3"') + P(place(RND, 0, 0, 0, 18, 17), '#e6f8ee', 'fill-opacity=".6" stroke="#fff" stroke-opacity=".7" stroke-width="4"') + P(place(RND, -6, -7, 0, 5.5, 5), '#fff') + '</g>');
  var T = 'M0,-16C5,-6 12,2 12,10C12,20 6,24 0,24C-6,24 -12,20 -12,10C-12,2 -5,-6 0,-16Z';
  c.defs.push('<g id="' + u + 'hd">' + P(place(T, 3, 5, 0, 1), '#1d4a2f', 'opacity=".28"') + P(T, '#e8f9f0', 'fill-opacity=".62" stroke="#fff" stroke-opacity=".75" stroke-width="3.5"') + P(place(RND, -4.5, 3, 0, 4, 5.5), '#fff') + '</g>');
  c.defs.push('<path id="' + u + 'st" d="' + place(STAR, 0, 0, 0, 10) + '"/>');
  c.defs.push('<path id="' + u + 'lf" d="' + place('M0,0C0.25,-0.5 0.75,-0.5 1,0C0.75,0.5 0.25,0.5 0,0Z', 0, 0, 0, 100, 100) + '"/>');
  c.defs.push('<path id="' + u + 'fl" d="' + place('M0,-3.2C1.2,-3.2 3.2,-1.2 3.2,0C3.2,1.4 1.2,3.2 0,3.2C-1.4,3.2 -3.2,1.4 -3.2,0C-3.2,-1.4 -1.4,-3.2 0,-3.2Z', 0, 0, 0, 10) + '"/>');
  c.defs.push('<path id="' + u + 'bf" d="' + place('M0,0C0.3,-0.14 0.7,-0.12 1,0.03C0.7,0.14 0.3,0.12 0,0Z', 0, 0, 0, 100) + '"/>');
}
function glow(c, n, x, y, rad, col, a) { return P(blob(x, y, rad, rad, c.r, { n: 8, irr: 0.03 }), c.rg(n, x, y, rad, [[0, col, a], [0.4, col, a * 0.38], [1, col, 0]])); }
function wrap(c, vb, body, filters) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice"><defs>' + c.defs.join('') + filters + '</defs>' + body + '</svg>';
}
function blurF(id, sd) { return '<filter id="' + id + '" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="' + sd + '"/></filter>'; }
function dispF(id, bf, sc, seed) { return '<filter id="' + id + '" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency="' + bf + '" numOctaves="2" seed="' + seed + '" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="' + sc + '" xChannelSelector="R" yChannelSelector="G"/></filter>'; }
var STAR = 'M0,-1C0.1,-0.15 0.15,-0.1 1,0C0.15,0.1 0.1,0.15 0,1C-0.1,0.15 -0.15,0.1 -1,0C-0.15,-0.1 -0.1,-0.15 0,-1Z';
var RND = 'M0,-1C0.6,-1 1,-0.6 1,0C1,0.6 0.6,1 0,1C-0.6,1 -1,0.6 -1,0C-1,-0.6 -0.6,-1 0,-1Z';
function tuft(r, x, y, h, n, c1, c2, spread) {
  var o = '', i;
  for (i = 0; i < n; i++) {
    var dx = (i - (n - 1) / 2) * (spread || 2.2) + (r() - 0.5), hh = h * (0.6 + r() * 0.5), lean = (r() - 0.5) * h * 0.7 + (i - (n - 1) / 2) * 1.4;
    o += P('M' + pt(x + dx - 1.1, y) + 'Q' + pt(x + dx + lean * 0.3, y - hh * 0.6) + ' ' + pt(x + dx + lean, y - hh) + 'Q' + pt(x + dx + lean * 0.5 + 1.2, y - hh * 0.5) + ' ' + pt(x + dx + 1.1, y) + 'Z', i % 2 ? c1 : c2);
  }
  return o;
}

/* =================== SCENE 3 : THE DEWY PATH =================== */
function dewDrop(c, x, y, s) { return U(c, 'dw', x, y, 0, s * 0.1); }
function hangDrop(c, x, y, s) { return U(c, 'hd', x, y, 0, s * 0.1 * 1.2); }
function hosta(c, x, y, L, W, ang, deep, nd, hang) {
  var r = c.r, j = function () { return (r() - 0.5) * 0.1; }, D = '';
  var dot = -Math.sin(ang) + 0.6 * Math.cos(ang), s = dot > 0 ? -1 : 1; /* s=-1: lit side is local -y */
  var tA = [0.12 + j(), -0.58 + j()], tB = [0.65 + j(), -0.58 + j()], tip = [1, j() * 0.5], bA = [0.65 + j(), 0.58 + j()], bB = [0.12 + j(), 0.58 + j()];
  function q(a) { return a[0] + ',' + a[1]; }
  var top = 'M0,0C' + q(tA) + ' ' + q(tB) + ' ' + q(tip), bot = 'C' + q(bA) + ' ' + q(bB) + ' 0,0Z';
  var col0 = deep ? '#1b4430' : '#2b6a40', col1 = deep ? '#3d8548' : '#63a955', col2 = deep ? '#6aa650' : '#9bcb62';
  D += P(place(top + bot, x, y, ang, L, W), col0);
  var litSide = s < 0 ? top : 'M0,0C' + q(bB) + ' ' + q(bA) + ' ' + q(tip);
  var litTail = 'C' + (0.7) + ',' + (s < 0 ? 0.03 : -0.03) + ' 0.3,' + (s < 0 ? -0.03 : 0.03) + ' 0,0Z';
  D += P(place(litSide + litTail, x, y, ang, L, W), col1);
  /* veins: sample both edges */
  function edge(A1, B1, u) { var m = 1 - u; return [3 * m * m * u * A1[0] + 3 * m * u * u * B1[0] + u * u * u * tip[0], 3 * m * m * u * A1[1] + 3 * m * u * u * B1[1] + u * u * u * tip[1]]; }
  var vl = '', vd = '', u, e, e2;
  for (u = 0.2; u < 0.84; u += 0.16) {
    e = edge(tA, tB, u); e2 = edge(bB, bA, 1 - u);
    vl += 'M' + (e[0] - 0.2) + ',0Q' + (e[0] - 0.05) + ',' + F(e[1] * 0.3) + ' ' + F(e[0] * 0.98) + ',' + F(e[1] * 0.94);
    vd += 'M' + (e[0] - 0.2) + ',0Q' + (e[0] - 0.05) + ',' + F(-e[1] * 0.3) + ' ' + F(e[0] * 0.98) + ',' + F(-e[1] * 0.94);
  }
  var vlit = s < 0 ? vl : vd, vsh = s < 0 ? vd : vl;
  D += K(place(vlit, x, y, ang, L, W), '#e4f5a8', 0.55, 0.5) + K(place(vsh, x, y, ang, L, W), '#15402a', 0.55, 0.35);
  D += K(place('M0.02,0C0.3,0.01 0.6,-0.01 0.96,0', x, y, ang, L, W), '#d9efa0', 0.8, 0.6);
  D += K(place(litSide.replace(/^M0,0/, 'M0.04,0'), x, y, ang, L, W), '#f6ffc8', 0.9, 0.65);
  for (var k = 0; k < nd; k++) {
    u = 0.2 + r() * 0.6; e = edge(s < 0 ? tA : bB, s < 0 ? tB : bA, s < 0 ? u : 1 - u);
    if (s > 0) e = edge(bB, bA, u);
    var f = 0.25 + r() * 0.6, p = tf(x, y, ang, L, W, e[0] * 0.98, (s < 0 ? -Math.abs(e[1]) : Math.abs(e[1])) * f);
    D += dewDrop(c, p[0], p[1], 0.8 + r() * 1.0);
  }
  if (hang) { var tp = tf(x, y, ang, L, W, 1, 0); D += K('M' + pt(tp[0], tp[1]) + 'L' + pt(tp[0], tp[1] + 2.5), '#e6f8ee', 0.6, 0.7) + hangDrop(c, tp[0], tp[1] + 3.6, 1 + r() * 0.5); }
  return D;
}
function fern(c, x, y, L, ang, bend, deep, ndew) {
  var r = c.r, D = '', p0 = [x, y], p1 = [x + Math.cos(ang) * L * 0.55, y + Math.sin(ang) * L * 0.55], p2 = [p1[0] + Math.cos(ang + bend) * L * 0.5, p1[1] + Math.sin(ang + bend) * L * 0.5];
  function B(t) { var m = 1 - t; return [m * m * p0[0] + 2 * m * t * p1[0] + t * t * p2[0], m * m * p0[1] + 2 * m * t * p1[1] + t * t * p2[1]]; }
  function T(t) { var m = 1 - t, dx = 2 * m * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]), dy = 2 * m * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]); return Math.atan2(dy, dx); }
  var LF = 'M0,0C0.25,-0.5 0.75,-0.5 1,0C0.75,0.5 0.25,0.5 0,0Z';
  var cols = deep ? ['#2f6b3f', '#4d8b45', '#86b857'] : ['#4a8a45', '#78b254', '#b2d96e'];
  D += K('M' + pt(p0[0], p0[1]) + 'Q' + pt(p1[0], p1[1]) + ' ' + pt(p2[0], p2[1]), '#2d5c35', 1.3, 0.9);
  for (var t = 0.1; t < 0.98; t += 0.085) {
    var b = B(t), a = T(t), len = L * 0.23 * (1 - t * 0.8) * (t < 0.2 ? 0.5 + t * 2.5 : 1);
    for (var sd = -1; sd <= 1; sd += 2) {
      var la = a + sd * (1.15 - t * 0.35), dot = -Math.sin(la) + 0.6 * Math.cos(la);
      D += U(c, 'lf', b[0], b[1], la, len / 100, len * 0.3 / 100, dot > 0 ? cols[2 - (r() < 0.3 ? 1 : 0)] : cols[r() < 0.5 ? 0 : 1]);
    }
  }
  for (var k = 0; k < ndew; k++) { var tb = B(0.25 + r() * 0.7); D += dewDrop(c, tb[0] + (r() - 0.5) * 10, tb[1] + (r() - 0.5) * 8, 0.7 + r() * 0.7); }
  var tip = B(0.98); D += hangDrop(c, tip[0], tip[1] + 2, 1.1);
  return D;
}
function tree(c, x, yb, h, s, cols, detail) {
  var r = c.r, D = '', ty = yb - h, i, p = [], n = 9;
  D += P('M' + pt(x - 2.4 * s, yb) + 'Q' + pt(x - 1.4 * s, yb - h * 0.55) + ' ' + pt(x - 0.8 * s, ty + 12 * s) + 'L' + pt(x + 1.2 * s, ty + 12 * s) + 'Q' + pt(x + 1.8 * s, yb - h * 0.5) + ' ' + pt(x + 2.6 * s, yb) + 'Z', cols[3]);
  /* crown: overlapping lobed clumps (not one round blob), darker underside */
  var lob = [[0, 2, 30, 19], [-22, 6, 17, 12], [22, 5, 18, 12], [-13, -11, 16, 13], [12, -12, 17, 13], [0, -19, 15, 11], [-29, -2, 10, 8], [30, -3, 11, 8]];
  for (i = 0; i < (detail ? lob.length : 5); i++) D += P(blob(x + lob[i][0] * s * (0.92 + r() * 0.16), ty + lob[i][1] * s, lob[i][2] * s * (0.9 + r() * 0.2), lob[i][3] * s, r, { n: detail ? 7 : 6, irr: 0.13 }), cols[0]);
  D += P(blob(x + 2 * s, ty + 13 * s, 27 * s, 7 * s, r, { n: 7, irr: 0.15 }), cols[3], 'opacity=".55"');
  D += K('M' + pt(x, ty + 16 * s) + 'Q' + pt(x - 5 * s, ty + 8 * s) + ' ' + pt(x - 12 * s, ty + 6 * s), cols[3], 1.1 * s, 0.8) + K('M' + pt(x + 0.5 * s, ty + 14 * s) + 'Q' + pt(x + 6 * s, ty + 7 * s) + ' ' + pt(x + 13 * s, ty + 5 * s), cols[3], 1 * s, 0.75);
  for (i = 0; i < 2; i++) D += P(blob(x - (8 + r() * 12) * s, ty - (4 + r() * 10) * s, (13 + r() * 9) * s, (9 + r() * 7) * s, r, { n: 5, irr: 0.16 }), cols[1], 'opacity=".85"');
  D += P(blob(x - (4 + r() * 8) * s, ty - (11 + r() * 5) * s, (7 + r() * 4) * s, (4 + r() * 3) * s, r, { n: 5, irr: 0.18 }), cols[2], 'opacity=".7"');
  if (detail) for (i = 0; i < 6; i++) D += P(blob(x + (r() - 0.5) * 56 * s, ty + (r() - 0.35) * 32 * s, (2.4 + r() * 2.5) * s, (1.8 + r() * 1.6) * s, r, { n: 5, irr: 0.2 }), r() < 0.5 ? cols[2] : cols[3], 'opacity=".5"');
  return D;
}
function bpole(x, y0, y1, w, c1, c2, c3) {
  var D = P('M' + pt(x - w / 2, y1) + 'L' + pt(x - w / 2, y0 + w * 0.4) + 'Q' + pt(x, y0 - w * 0.4) + ' ' + pt(x + w / 2, y0 + w * 0.4) + 'L' + pt(x + w / 2, y1) + 'Z', c1);
  D += P('M' + pt(x - w / 2, y1) + 'L' + pt(x - w / 2, y0 + w * 0.4) + 'Q' + pt(x - w * 0.3, y0 - w * 0.25) + ' ' + pt(x - w * 0.05, y0 + w * 0.1) + 'L' + pt(x - w * 0.05, y1) + 'Z', c2);
  var ny = y0 + (y1 - y0) * 0.55; D += K('M' + pt(x - w / 2 - 0.4, ny) + 'Q' + pt(x, ny + 1.2) + ' ' + pt(x + w / 2 + 0.4, ny), c3, 0.9, 0.7);
  return D;
}
function stone(c, x, y, rx, mossy) {
  var r = c.r, ry = rx * 0.3, th = ry * 0.85, D = '', i;
  D += P(blob(x + rx * 0.3, y + th + ry * 0.4, rx * 1.1, ry * 0.75, r, { n: 5, irr: 0.08 }), '#1c4128', 'opacity=".32"');
  D += P(blob(x, y + th, rx, ry, r, { n: 6, irr: 0.07 }), '#7d8179');
  D += P('M' + pt(x - rx, y) + 'L' + pt(x - rx * 0.98, y + th) + 'Q' + pt(x, y + th + ry * 1.05) + ' ' + pt(x + rx * 0.98, y + th) + 'L' + pt(x + rx, y) + 'Z', '#8c8f86');
  D += P(blob(x, y, rx, ry, r, { n: 7, irr: 0.07 }), 'url(#' + c.u + 'stt)');
  D += K('M' + pt(x - rx * 0.88, y + ry * 0.2) + 'Q' + pt(x - rx * 0.75, y - ry * 0.9) + ' ' + pt(x - rx * 0.2, y - ry * 0.98), '#fffdf0', Math.max(0.8, rx * 0.035), 0.8);
  D += K('M' + pt(x + rx * 0.3, y + ry * 0.8) + 'Q' + pt(x + rx * 0.8, y + ry * 0.55) + ' ' + pt(x + rx * 0.98, y + th * 0.4), '#5a6a62', 0.8, 0.4);
  D += K('M' + pt(x - rx * 0.35, y + th + ry * 0.7) + 'Q' + pt(x, y + th + ry * 1.0) + ' ' + pt(x + rx * 0.5, y + th + ry * 0.85), '#4a5750', 0.7, 0.45);
    var nm = mossy ? 9 : 2 + Math.floor(rx / 20);
  for (i = 0; i < nm; i++) {
    var a = Math.PI * (0.85 + r() * 0.9), mx = x + Math.cos(a) * rx * (0.55 + r() * 0.4) * (mossy ? 0.9 : 1), my = y + Math.sin(a) * ry * 0.85 + (mossy ? r() * ry * 0.5 : 0);
    D += P(blob(mx, my, rx * (0.07 + r() * 0.1), ry * (0.18 + r() * 0.2), r, { n: 5, irr: 0.25 }), r() < 0.5 ? '#4f8a3c' : '#6fa24a');
    if (mossy) D += P(blob(mx - rx * 0.02, my - ry * 0.12, rx * 0.05, ry * 0.1, r, { n: 5, irr: 0.25 }), '#b9dc78', 'opacity=".8"');
  }
  return D;
}
function s3(u) {
  var c = Ctx(u, 3031), r = c.r, o = '', i, j, d; shapes(c);
  var SUN = [44, 86];
  o += '<rect width="640" height="256" fill="' + c.lg('sk', 0, 0, 0, 256, [[0, '#c7dde5'], [0.28, '#e1ede3'], [0.52, '#fbf0cc'], [1, '#e8eecd']]) + '"/>';
  o += glow(c, 'sg', SUN[0], SUN[1], 330, '#fff3c4', 0.95);
  o += P(blob(SUN[0], SUN[1], 17, 17, r, { n: 9, irr: 0.03 }), c.rg('sd', SUN[0] - 3, SUN[1] - 3, 22, [[0, '#fffef0'], [0.6, '#fff0b4'], [1, '#ffdf94']]));
  /* far hazy trees (blurred group) */
  var ft = P('M-10,118' + cont(sm([[-10, 108], [80, 100], [170, 106], [260, 98], [360, 104], [450, 99], [540, 105], [650, 100]])) + 'L650,170L-10,170Z', c.lg('fh', 0, 90, 0, 150, [[0, '#b9d3c6'], [1, '#d6e7d0']]));
  var fx = [20, 120, 215, 330, 440, 540, 630], fh = [66, 84, 62, 88, 70, 92, 66];
  for (i = 0; i < fx.length; i++) ft += tree(c, fx[i], 112, fh[i], 0.9, ['#a8c8b8', '#c3dccb', '#d9ead9', '#9db8aa'], false);
  o += '<g filter="url(#' + u + 'fb)">' + ft + '</g>';
  o += P('M-10,126' + cont(sm([[-10, 112], [90, 108], [200, 114], [330, 108], [450, 113], [560, 107], [650, 112]])) + 'L650,160L-10,160Z', c.lg('fh2', 0, 100, 0, 150, [[0, '#b3d0bd'], [1, '#c9e0c6']]), 'opacity=".9"');
  /* mid trees, a bit richer */
  var mx = [14, 128, 300, 532, 618], mh = [112, 84, 64, 100, 90];
  for (i = 0; i < mx.length; i++) o += tree(c, mx[i], 122, mh[i], 1.1, ['#7fae92', '#a5cc9c', '#d2e6ae', '#6f9a82'], true);
  /* ground wash with displacement (watercolor bleed) */
  var gr = P('M-10,124' + cont(sm([[-10, 126], [70, 122], [160, 126], [250, 121], [350, 125], [450, 121], [550, 124], [650, 121]])) + 'L650,260L-10,260Z', c.lg('gr', 0, 120, 0, 256, [[0, '#b7d7a0'], [0.3, '#86b873'], [0.65, '#4c8d4d'], [1, '#2a6038']]));
  gr += P(blob(110, 205, 150, 40, r, { n: 9 }), '#d6ea9c', 'opacity=".28"') + P(blob(240, 150, 110, 12, r, { n: 8 }), '#e6f3b0', 'opacity=".3"') + P(blob(560, 230, 120, 34, r, { n: 8 }), '#1d4d32', 'opacity=".3"') + P(blob(480, 168, 100, 14, r, { n: 8 }), '#d8eca4', 'opacity=".22"');
  /* bamboo fence */
  o += '<g filter="url(#' + u + 'wb)">' + gr + '</g>';
  var fy = 134, fz = '', px;
  fz += K('M205,112Q300,108 400,111T645,109', '#7f8d4d', 3.2, 0.9) + K('M205,111Q300,107 400,110T645,108', '#d3dc94', 1, 0.7);
  fz += K('M205,126Q300,123 400,126T645,124', '#7f8d4d', 3.2, 0.9) + K('M205,125Q300,122 400,125T645,123', '#d3dc94', 1, 0.7);
  for (px = 208; px < 640; px += 17 + r() * 6) {
    var pw = 4.4 + r() * 1.6, top = 96 + r() * 11, mm = Math.min(0.35, Math.max(0, (px - 205) / 800));
    fz += bpole(px, top, fy + 3, pw, mix('#c8d27e', '#cfe0c9', 0.18), mix('#e4ebaa', '#e8f2dc', 0.18), '#6d7b3e');
  }
  o += fz;
  /* hydrangea bushes */
  function bush(x, yb, s, pal) {
    var D = '', k, n;
    D += P(blob(x + 4 * s, yb + 2 * s, 38 * s, 6 * s, r, { n: 8 }), '#1d4a2d', 'opacity=".3"');
    D += P(blob(x, yb - 12 * s, 36 * s, 18 * s, r, { n: 7, irr: 0.1 }), '#2d6a3e');
    for (k = 0; k < 3; k++) D += P(place('M0,0C6,-8 18,-9 26,-2C18,6 6,7 0,0Z', x + (r() - 0.5) * 50 * s, yb - 4 * s - r() * 8 * s, -Math.PI + (r() - 0.5) * 2.4, s, s), '#3f8648');
    var heads = [[-15, -20, 17], [13, -22, 16], [-1, -33, 14]];
    for (k = 0; k < heads.length; k++) {
      var hxp = x + heads[k][0] * s, hyp = yb + heads[k][1] * s, hr = heads[k][2] * s;
      D += P(blob(hxp, hyp, hr * 1.05, hr * 0.9, r, { n: 6, irr: 0.06 }), mix(pal[k % pal.length], '#3a4a8a', 0.3));
      for (n = 0; n < 10; n++) {
        var a = r() * 6.28, rr = Math.sqrt(r()) * hr * 0.85, fxp = hxp + Math.cos(a) * rr, fyp = hyp + Math.sin(a) * rr * 0.88, lit = (Math.cos(a) < -0.1 || Math.sin(a) < -0.5) ? 0.5 : 0;
        D += U(c, 'fl', fxp, fyp, r() * 3, s * (0.8 + r() * 0.4) / 10, null, mix(pal[Math.floor(r() * pal.length)], lit ? '#ffffff' : '#7a86c8', lit ? 0.38 : 0.12));
      }
      D += P(blob(hxp - hr * 0.35, hyp - hr * 0.4, hr * 0.5, hr * 0.35, r, { n: 5 }), '#ffffff', 'opacity=".28"');
    }
    return D;
  }
  o += bush(150, 146, 0.95, ['#8fb0e8', '#a9a9ea', '#c4a8e2', '#9cc0ee']);
  o += bush(398, 137, 0.72, ['#9bb8ee', '#b4aeec', '#8fc0ee']);
  o += bush(510, 140, 0.92, ['#e8a8c4', '#d3a2dc', '#f0bcd2', '#b9aee8']);
  o += bush(604, 144, 1.0, ['#8fb0e8', '#a6a6e8', '#c8aae0']);
  /* path soil, stones */
  var cl = [[238, 262, 72], [262, 236, 62], [322, 196, 47], [372, 171, 34], [412, 152, 24], [440, 140, 17], [458, 132, 12], [468, 127, 8]], L = [], R = [];
  for (i = 0; i < cl.length; i++) { L.push([cl[i][0] - cl[i][2] + (r() - 0.5) * 3, cl[i][1]]); R.push([cl[i][0] + cl[i][2] + (r() - 0.5) * 3, cl[i][1]]); }
  var soil = sm(L) + cont(sm(R.slice().reverse())) + 'Z';
  o += P(soil, c.lg('so', 0, 125, 0, 262, [[0, '#e4dcc0'], [0.5, '#c7b88f'], [1, '#8d7c58']]));
  o += P(sm([[246, 262], [268, 240], [330, 200], [380, 174], [420, 154], [445, 141], [462, 132]]) + cont(sm([[462, 134], [448, 144], [424, 158], [384, 180], [334, 206], [276, 244], [256, 262]])) + 'Z', '#6a5a3c', 'opacity=".22"');
  for (i = 0; i < cl.length; i++) {
    o += K('M' + pt(L[i][0], L[i][1]) + 'Q' + pt(L[i][0] - 2, L[i][1] - cl[i][2] * 0.3) + ' ' + pt(L[i][0] + 1, L[i][1] - cl[i][2] * 0.5), '#3f7a3a', 0.8, 0.35);
  }
  for (i = 0; i < 18; i++) {
    var ci = Math.floor(r() * (cl.length - 1)), cf = cl[ci], pz = (0.6 + r() * 0.35) * (r() < 0.5 ? -1 : 1), px2 = cf[0] + pz * cf[2] * 0.85, py2 = cf[1] - r() * 8, ps = 0.7 + cf[2] / 40;
    o += P(blob(px2, py2, 2 * ps, 1.2 * ps, r, { n: 5, irr: 0.2 }), r() < 0.5 ? '#f1ecdc' : '#d9d2bf');
  }
  var sts = [[262, 240, 52, 0], [322, 197, 43, 1], [368, 172, 29, 0], [403, 155, 21, 0], [430, 143, 15, 0], [451, 135, 11, 0], [466, 129, 8, 0]];
  c.og('stt', 0.35, 0.3, 0.85, [[0, '#fbf7e6'], [0.55, '#dcd8c8'], [1, '#aeb0a4']]);
  for (i = sts.length - 1; i >= 0; i--) if (i !== 1) o += stone(c, sts[i][0], sts[i][1], sts[i][2], sts[i][3]);
  o += stone(c, 322, 197, 43, 1);
  /* snail on the mossy stone */
  var sx = 324, sy = 190;
  o += P(blob(sx + 7, sy + 5, 26, 4.5, r, { n: 7, irr: 0.1 }), '#1d4a2d', 'opacity=".35"');
  o += K('M' + pt(sx - 40, sy + 7) + 'Q' + pt(sx - 28, sy + 4) + ' ' + pt(sx - 14, sy + 5), '#ffffff', 1.4, 0.45);
  var body = 'M' + pt(sx - 16, sy + 5) + 'Q' + pt(sx - 6, sy - 1) + ' ' + pt(sx + 6, sy - 4) + 'Q' + pt(sx + 14, sy - 12) + ' ' + pt(sx + 19, sy - 14) + 'Q' + pt(sx + 25, sy - 14) + ' ' + pt(sx + 25, sy - 9) + 'Q' + pt(sx + 25, sy - 4) + ' ' + pt(sx + 21, sy) + 'Q' + pt(sx + 24, sy + 3.5) + ' ' + pt(sx + 27, sy + 4.5) + 'Q' + pt(sx + 14, sy + 7) + ' ' + pt(sx - 2, sy + 7) + 'Q' + pt(sx - 10, sy + 7) + ' ' + pt(sx - 16, sy + 5) + 'Z';
  o += P(body, c.lg('sb', sx - 16, sy - 14, sx + 20, sy + 8, [[0, '#f3e1c6'], [0.5, '#d8bd9c'], [1, '#a98a6c']]));
  o += K('M' + pt(sx - 14, sy + 4) + 'Q' + pt(sx + 6, sy + 5.5) + ' ' + pt(sx + 25, sy + 3.8), '#7a5f48', 0.7, 0.5);
  o += K('M' + pt(sx + 2, sy - 2) + 'Q' + pt(sx + 14, sy - 9) + ' ' + pt(sx + 20, sy - 12), '#fff7e6', 0.9, 0.8);
  o += K('M' + pt(sx + 21, sy - 13) + 'Q' + pt(sx + 22, sy - 19) + ' ' + pt(sx + 21, sy - 24) + 'M' + pt(sx + 24, sy - 12) + 'Q' + pt(sx + 27, sy - 17) + ' ' + pt(sx + 29, sy - 21), '#b89a78', 0.9, 1) + P(blob(sx + 21, sy - 25, 1.6, 1.6, r, { n: 5, irr: 0.1 }), '#3a2a22') + P(blob(sx + 29.5, sy - 22, 1.5, 1.5, r, { n: 5, irr: 0.1 }), '#3a2a22');
  var sp = [], sa;
  for (i = 0; i < 11; i++) { sa = i * 0.62; var sr = 13.5 - i * 1.15; sp.push([sx - 2 + Math.cos(sa) * sr * 0.98, sy - 14 + Math.sin(sa) * sr * 0.95]); }
  o += P(blob(sx - 2, sy - 13, 15, 14.5, r, { n: 9, irr: 0.04 }), c.rg('sh', sx - 8, sy - 22, 24, [[0, '#f5cf94'], [0.5, '#d9965a'], [1, '#8a4f2c']]));
  o += K(sm(sp.slice(0, 10)), '#5a3220', 0.9, 0.7);
  o += K('M' + pt(sx - 12, sy - 19) + 'Q' + pt(sx - 8, sy - 25) + ' ' + pt(sx - 1, sy - 26.5), '#fff4d6', 1.3, 0.85);
  o += P(blob(sx + 4, sy - 8, 6, 3.5, r, { n: 6 }), '#6a3a20', 'opacity=".22"');
  o += dewDrop(c, sx - 9, sy - 21, 1.2) + dewDrop(c, sx + 3, sy - 6, 0.8) + dewDrop(c, sx + 13, sy - 9, 0.7) + dewDrop(c, sx - 13, sy + 3, 0.6);
  o += U(c, 'st', sx - 10.5, sy - 22.4, 0, 0.32, 0.32, '#fff');
  /* dew/light on path stones */
  o += dewDrop(c, 296, 201, 1.1) + dewDrop(c, 350, 197, 0.9) + dewDrop(c, 376, 168, 0.8) + dewDrop(c, 250, 235, 1.3) + dewDrop(c, 280, 244, 0.9);
  /* mist band + sun rays (blur group) */
  var mz = '', ang = [0.13, 0.2, 0.27, 0.34, 0.43, 0.54, 0.66];
  for (i = 0; i < ang.length; i++) {
    var a1 = ang[i], a2 = a1 + 0.035 + r() * 0.03;
    mz += P('M' + pt(SUN[0], SUN[1]) + 'L' + pt(720, SUN[1] + (720 - SUN[0]) * Math.tan(a1)) + 'L' + pt(720, SUN[1] + (720 - SUN[0]) * Math.tan(a2)) + 'Z', c.lg('ry' + i, SUN[0], SUN[1], 560, 270, [[0, '#fff6cc', 0.55], [0.6, '#fff1b8', 0.18], [1, '#fff1b8', 0]]));
  }
  for (i = 0; i < 7; i++) mz += P(blob(30 + i * 100 + r() * 30, 132 + r() * 8, 80 + r() * 30, 8 + r() * 4, r, { n: 8 }), '#f9fbf0', 'opacity="' + (0.4 + r() * 0.2) + '"');
  o += '<g filter="url(#' + u + 'mb)">' + mz + '</g>';
  /* mid-ground hostas by the path */
  var hs = [[246, 206, 46, 20, [-1.35, -2.1]], [434, 180, 42, 18, [-1.5, -0.8]], [310, 164, 30, 13, [-1.4]]];
  for (i = 0; i < hs.length; i++) for (j = 0; j < hs[i][4].length; j++) o += hosta(c, hs[i][0], hs[i][1], hs[i][2], hs[i][3], hs[i][4][j], false, 2, j === 0);
  for (i = 0; i < 10; i++) { var gx = 180 + r() * 150; o += tuft(r, gx, 160 + r() * 30, 6 + r() * 5, 4, '#6fae56', '#9ccb68', 1.6); }
  for (i = 0; i < 7; i++) { var gx2 = 400 + r() * 200; o += tuft(r, gx2, 160 + r() * 30, 6 + r() * 5, 4, '#5f9e4e', '#8fc263', 1.6); }
  /* near ferns and hostas */
  var fr = [[88, 258, 118, -1.1, -0.9, 1], [560, 258, 116, -2.0, 0.9, 1], [200, 222, 56, -1.0, -0.8, 0], [478, 210, 54, -2.2, 0.8, 0]];
  for (i = 0; i < fr.length; i++) o += fern(c, fr[i][0], fr[i][1], fr[i][2], fr[i][3], fr[i][4], fr[i][5], 3);
  var nh = [
    [26, 258, 118, 50, -0.4, 1], [26, 258, 124, 54, -1.15, 1], [30, 258, 102, 44, -1.9, 1],
    [152, 260, 96, 42, -0.75, 0], [150, 260, 80, 36, -1.6, 0],
    [612, 258, 124, 54, -2.75, 1], [614, 258, 118, 52, -1.9, 1],
    [468, 260, 88, 40, -2.2, 0], [470, 260, 80, 36, -1.3, 0]];
  for (i = 0; i < nh.length; i++) o += hosta(c, nh[i][0], nh[i][1], nh[i][2], nh[i][3], nh[i][4], nh[i][5], 4 + (nh[i][2] > 100 ? 2 : 0), i % 2 === 0);
  for (i = 0; i < 9; i++) { var g3 = r() * 640; if (g3 > 200 && g3 < 420) g3 = (g3 < 310) ? g3 - 90 : g3 + 90; o += tuft(r, g3, 250 + r() * 8, 12 + r() * 12, 5, '#3b8040', '#78b45a', 2); }
  o += tuft(r, 214, 252, 16, 6, '#3b8040', '#78b45a', 2) + tuft(r, 408, 254, 15, 6, '#3b8040', '#78b45a', 2);
  /* top-right hanging branch frame with dew */
  o += K('M650,-4Q610,6 584,26Q570,40 566,58', '#3f3a28', 3.2, 0.9) + K('M650,-5Q612,4 586,24', '#9a8a5c', 1, 0.6);
  var bl = [[612, 8, 34, -2.3], [590, 24, 32, -1.6], [600, 12, 30, -2.9], [570, 48, 28, -1.45]];
  for (i = 0; i < bl.length; i++) o += hosta(c, bl[i][0], bl[i][1], bl[i][2], 13, Math.PI / 2 + (bl[i][3] + 1.57) * 0.5 + (i % 2 ? 0.3 : -0.2), true, 1, true);
  /* bloom: light from the left */
  o += glow(c, 'bl', 60, 100, 200, '#fff4c0', 0.3);
  var fil = blurF(u + 'fb', 1.4) + blurF(u + 'mb', 3.2) + dispF(u + 'wb', '0.012 0.03', 3, 5);
  return wrap(c, '', o, fil);
}

/* =================== SCENE 4 : THE BAMBOO BRIDGE =================== */
var LEAFB = 'M0,0C0.3,-0.14 0.7,-0.12 1,0.03C0.7,0.14 0.3,0.12 0,0Z';
function stalk(c, x, y0, y1, w, gname, lean, opt) {
  var r = c.r, L = [], R = [], i, n = Math.max(3, Math.round((y1 - y0) / 30)), D = '', xs = [];
  for (i = 0; i <= n; i++) { var t = i / n, xi = x + lean * t + (r() - 0.5) * w * 0.12; xs.push(xi); L.push([xi - w / 2, lerp(y0, y1, t)]); R.push([xi + w / 2, lerp(y0, y1, t)]); }
  D += P(sm(L) + cont(sm(R.slice().reverse())) + 'Z', 'url(#' + c.u + gname + ')');
  if (!opt.simple) D += K(sm(L.map(function (p) { return [p[0] + w * 0.12, p[1]]; })), opt.edge, Math.max(0.6, w * 0.08), 0.5);
  if (!opt.simple) D += K(sm(R.map(function (p) { return [p[0] - w * 0.2, p[1]]; })), opt.hi, Math.max(0.6, w * 0.1), 0.65);
  var yn = y0 + 20 + r() * 20, nodes = [];
  while (yn < y1 - 6) {
    var tt = (yn - y0) / (y1 - y0), xm = lerp(xs[0], xs[xs.length - 1], tt);
    nodes.push([xm, yn]);
    var hw = w / 2;
    D += P('M' + pt(xm - hw - 0.6, yn - 1.6) + 'Q' + pt(xm, yn - 3.6) + ' ' + pt(xm + hw + 0.6, yn - 1.6) + 'L' + pt(xm + hw + 0.8, yn + 1.8) + 'Q' + pt(xm, yn + 3.6) + ' ' + pt(xm - hw - 0.8, yn + 1.8) + 'Z', opt.node);
    if (!opt.simple) D += K('M' + pt(xm - hw, yn + 0.4) + 'Q' + pt(xm, yn + 2.4) + ' ' + pt(xm + hw, yn + 0.4), opt.edge, Math.max(0.6, w * 0.07), 0.7);
    if (!opt.simple) D += K('M' + pt(xm - hw * 0.1, yn - 2.2) + 'Q' + pt(xm + hw * 0.5, yn - 2.8) + ' ' + pt(xm + hw * 0.9, yn - 1.4), opt.hi, 0.7, 0.7);
    yn += (opt.gap || 40) * (0.8 + r() * 0.5);
  }
  return { d: D, nodes: nodes };
}
function leafCluster(c, x, y, n, L, dir, cols) {
  var r = c.r, D = '', i;
  for (i = 0; i < n; i++) {
    var a = dir + (r() - 0.5) * 2.3, ll = L * (0.7 + r() * 0.5), lit = Math.sin(a) < 0.2 ? 1 : 0;
    D += U(c, 'bf', x, y, a, ll / 100, ll * 0.5 / 100, cols[(i + (lit ? 0 : 1)) % cols.length]);
  }
  return D;
}
function reed(c, x, y, h, lean, head) {
  var r = c.r, D = '', hh = h, ln = lean;
  D += P('M' + pt(x - 1, y) + 'Q' + pt(x + ln * 0.2, y - hh * 0.6) + ' ' + pt(x + ln, y - hh) + 'Q' + pt(x + ln * 0.45 + 1.4, y - hh * 0.55) + ' ' + pt(x + 1.2, y) + 'Z', head ? '#6f9a4a' : '#4f8f55');
  D += K('M' + pt(x - 0.3, y - 2) + 'Q' + pt(x + ln * 0.2, y - hh * 0.6) + ' ' + pt(x + ln * 0.96, y - hh * 0.96), '#c9e59a', 0.5, 0.6);
  if (head) {
    var hx2 = x + ln * 0.96, hy = y - hh * 0.8; D += P(place('M0,0C1.6,-1 2.4,-4 1.8,-9C1,-12 -1,-12 -1.8,-9C-2.4,-4 -1.6,-1 0,0Z', hx2, hy, Math.atan2(ln, hh) * -1 * 0.2 + (r() - 0.5) * 0.2, 1), '#7a4a2a') + K('M' + pt(hx2 - 0.6, hy - 2) + 'L' + pt(hx2 - 0.6, hy - 9), '#c58b5a', 0.6, 0.7);
  }
  return D;
}
function reedClump(c, x, y, s, n) { var D = '', r = c.r; for (var i = 0; i < n; i++) D += reed(c, x + (r() - 0.5) * 14 * s, y + (r() - 0.5) * 3, (26 + r() * 30) * s, (r() - 0.5) * 18 * s, r() < 0.3); return D; }
function pebble(c, x, y, s, wet) {
  var r = c.r;
  return P(blob(x, y, 3.2 * s, 2.2 * s, r, { n: 5, irr: 0.14 }), wet ? '#a4aea0' : '#c3c0ac') + P(blob(x + 0.8 * s, y - 0.6 * s, 2 * s, 1.1 * s, r, { n: 5, irr: 0.14 }), '#f2efdc', 'opacity=".8"');
}
function rockW(c, x, y, rx, ry) {
  var r = c.r, D = '';
  D += K('M' + pt(x - rx * 1.5, y + ry * 0.5) + 'Q' + pt(x - rx * 1.7, y + ry * 1.5) + ' ' + pt(x - rx * 1.1, y + ry * 1.9) + 'Q' + pt(x, y + ry * 2.4) + ' ' + pt(x + rx * 1.1, y + ry * 1.9) + 'Q' + pt(x + rx * 1.7, y + ry * 1.5) + ' ' + pt(x + rx * 1.5, y + ry * 0.5), '#eaf8f2', 0.8, 0.6);
  D += P(blob(x - rx * 0.2, y + ry * 0.6, rx * 1.12, ry * 0.8, r, { n: 5, irr: 0.07 }), '#1f5a52', 'opacity=".4"');
  D += P(blob(x, y, rx, ry * 1.05, r, { n: 7, irr: 0.08 }), c.og('rk' + Math.round(x), 0.65, 0.28, 0.85, [[0, '#f1efdb'], [0.45, '#a9b3a5'], [1, '#4f6862']]));
  D += P('M' + pt(x - rx, y + ry * 0.3) + 'Q' + pt(x, y + ry * 1.25) + ' ' + pt(x + rx, y + ry * 0.3) + 'L' + pt(x + rx * 0.96, y + ry * 0.75) + 'Q' + pt(x, y + ry * 1.55) + ' ' + pt(x - rx * 0.96, y + ry * 0.75) + 'Z', '#2e5a55', 'opacity=".55"');
  D += K('M' + pt(x + rx * 0.2, y - ry * 0.8) + 'Q' + pt(x + rx * 0.7, y - ry * 0.75) + ' ' + pt(x + rx * 0.9, y - ry * 0.2), '#ffffff', 1, 0.9);
  D += P(blob(x + rx * 0.35, y - ry * 0.4, rx * 0.22, ry * 0.18, r, { n: 5 }), '#ffffff', 'opacity=".7"');
  D += P(blob(x - rx * 0.5, y - ry * 0.2, rx * 0.15, ry * 0.2, r, { n: 5 }), '#6fa04c', 'opacity=".7"');
  return D;
}
function s4(u) {
  var c = Ctx(u, 4041), r = c.r, o = '', i, j, k; shapes(c);
  var SUN = [560, 12];
  /* gradients for bamboo stalks (obb: left shadow, right light) */
  c.bg('stn', 0, 0, 1, 0, [[0, '#215a45'], [0.35, '#3f8a62'], [0.72, '#8fcb84'], [1, '#c9e8a2']]);
  c.bg('stm', 0, 0, 1, 0, [[0, '#4a8a73'], [0.4, '#69ab8c'], [0.8, '#a8d6a0'], [1, '#d3ecb8']]);
  c.bg('stf', 0, 0, 1, 0, [[0, '#9ccbbb'], [0.5, '#b7dccb'], [1, '#d2eadb']]);
  o += '<rect width="640" height="256" fill="' + c.lg('sk', 0, 0, 0, 256, [[0, '#a9dcec'], [0.22, '#cfeaf0'], [0.42, '#edf5e1'], [0.55, '#f6f1d4'], [1, '#e8f1d8']]) + '"/>';
  o += glow(c, 'sg', SUN[0], SUN[1], 330, '#fffbe0', 0.95);
  /* far hazy grove (blurred) */
  var fz = '';
  fz += P('M-10,104' + cont(sm([[-10, 88], [90, 82], [190, 90], [290, 84], [400, 90], [510, 82], [650, 88]])) + 'L650,130L-10,130Z', c.lg('fgl', 0, 70, 0, 130, [[0, '#a7d3c0'], [1, '#c9e6d4']]));
  for (i = 0; i < 14; i++) {
    var fxx = -10 + i * 49 + (r() - 0.5) * 20, fw = 3 + r() * 3.4, ytop = -6, ybt = 118 + r() * 6;
    fz += stalk(c, fxx, ytop, ybt, fw, 'stf', (r() - 0.5) * 10, { edge: '#82b8a6', hi: '#e6f5e6', node: '#8fc0ae', gap: 48, simple: 1 }).d;
    for (j = 0; j < 1; j++) fz += leafCluster(c, fxx + 1, 14 + r() * 60 + j * 22, 4, 22 + r() * 8, (r() < 0.5 ? 0.2 : Math.PI - 0.2), ['#a9d6c0', '#c0e4cc', '#b2dcc4', '#8fc4aa']);
  }
  o += '<g filter="url(#' + u + 'fb)">' + fz + '</g>';
  /* mist behind the bridge */
  var mz = '';
  for (i = 0; i < 8; i++) mz += P(blob(20 + i * 86 + r() * 30, 118 + r() * 10, 80 + r() * 40, 9 + r() * 5, r, { n: 8 }), '#fbfdf0', 'opacity="' + (0.5 + r() * 0.2) + '"');
  o += '<g filter="url(#' + u + 'mb)">' + mz + '</g>';
  /* mid stalks (hazier, behind the bridge) */
  var ms = [[104, 10, 156, 8], [200, 8, 142, 6], [456, 12, 142, 6.5], [534, 12, 160, 8.5]];
  for (i = 0; i < ms.length; i++) {
    var sk = stalk(c, ms[i][0], -6, ms[i][2], ms[i][3], 'stm', (r() - 0.5) * 8, { edge: '#376f5c', hi: '#eaf8cf', node: '#4f8f78', gap: 46, simple: 1 });
    o += sk.d;
    for (j = 0; j < sk.nodes.length; j++) if (sk.nodes[j][1] < 100 && r() < 0.8) o += leafCluster(c, sk.nodes[j][0], sk.nodes[j][1], 5, 26 + r() * 10, (j % 2 ? -0.3 : Math.PI + 0.3), ['#3f8a63', '#78bc82', '#2f6f55', '#c9eaa0']);
  }
  /* water */
  var LE = [[-10, 226], [70, 198], [140, 172], [200, 153], [250, 131], [292, 111], [308, 100]], RE = [[650, 232], [570, 204], [500, 174], [442, 152], [392, 129], [352, 110], [334, 100]];
  var wat = sm(LE) + cont(sm(RE.slice().reverse())) + 'L650,260L-10,260Z';
  o += P(wat, c.lg('wa', 0, 98, 0, 256, [[0, '#e6f3ea'], [0.12, '#bfe4de'], [0.4, '#79c3b5'], [0.75, '#3f9d97'], [1, '#2a7c82']]));
  o += P(blob(330, 124, 40, 6, r, { n: 7 }), '#fff9d8', 'opacity=".7"');
  for (i = 0; i < 9; i++) o += P(blob(220 + r() * 220, 140 + i * 11 + r() * 5, 40 + r() * 70, 2.2 + r() * 2, r, { n: 7, irr: 0.2 }), i % 2 ? '#d8f1ee' : '#2d7f78', 'opacity="' + (0.25 + r() * 0.2) + '"');
  /* current streaks of the grove, in the water (ripple group) */
  var rz = '';
  var BRI = bridge(c, false), BRS = bridge(c, true);
  rz += '<g transform="translate(0,304) scale(1,-1)" opacity=".42">' + BRS + '</g>';
  for (i = 0; i < 6; i++) { var rx2 = 190 + i * 48 + r() * 14; rz += P(sm([[rx2, 160 + r() * 6], [rx2 + (r() - 0.5) * 5, 190], [rx2 + (r() - 0.5) * 6, 226 + r() * 10]]) + 'L' + pt(rx2 + 5, 232) + cont(sm([[rx2 + 5, 232], [rx2 + 3, 192], [rx2 + 4, 162]])) + 'Z', i % 3 ? '#1f6b5e' : '#6fb062', 'opacity=".2"'); }
  o += '<g filter="url(#' + u + 'rp)">' + rz + '</g>';
  for (i = 0; i < 12; i++) { var ry3 = 156 + i * 7.5, rw = 30 + r() * 60, rcx = 200 + r() * 250; o += K('M' + pt(rcx - rw, ry3) + 'Q' + pt(rcx, ry3 - 1.5 + r() * 3) + ' ' + pt(rcx + rw, ry3 + 0.5), i % 2 ? '#e9faf4' : '#3a948f', 0.9 + r() * 0.6, 0.35 + r() * 0.2); }
  /* banks */
  var bl = sm(LE) + 'L308,60L-10,60L-10,226Z';
  var br = sm(RE) + 'L334,60L650,60L650,232Z';
  var bankG = c.lg('bk', 0, 96, 0, 232, [[0, '#a9d2b0'], [0.35, '#72b077'], [0.7, '#46915a'], [1, '#2a6e4f']]);
  o += P('M-10,226' + cont(sm(LE.slice(1))) + 'L308,98L296,98' + 'L-10,98Z', bankG);
  o += P('M650,232' + cont(sm(RE.slice(1))) + 'L334,98L346,98L650,98Z', bankG);
  o += P(sm([[-10, 160], [90, 166], [160, 160], [200, 150]]) + 'L200,100L-10,100Z', '#c7e3c2', 'opacity=".28"');
  for (i = 0; i < LE.length - 1; i++) { o += K('M' + pt(LE[i][0], LE[i][1]) + 'L' + pt(LE[i + 1][0], LE[i + 1][1]), '#1d5a47', 1.2, 0.35) + K('M' + pt(RE[i][0], RE[i][1]) + 'L' + pt(RE[i + 1][0], RE[i + 1][1]), '#1d5a47', 1.2, 0.35); }
  /* soft mist where the stream bends away, so the far water has no hard point */
  o += '<g filter="url(#' + u + 'mb)">' + P(blob(321, 104, 46, 9, r, { n: 8 }), '#f4f8ea', 'opacity=".95"') + P(blob(321, 112, 30, 6, r, { n: 7 }), '#e4f2e6', 'opacity=".8"') + '</g>';
  for (i = 0; i < 7; i++) { var bx = r() * 200, byb = 156 + r() * 60; o += tuft(r, bx, Math.max(byb - bx * 0.34 + 20, 120), 7 + r() * 6, 4, '#3e8a55', '#7cc27a', 1.7); }
  for (i = 0; i < 6; i++) { var bx2 = 440 + r() * 200, byb2 = 160 + (bx2 - 440) * 0.2 + r() * 40; o += tuft(r, bx2, byb2, 7 + r() * 6, 4, '#3e8a55', '#7cc27a', 1.7); }
  /* far-bank reeds sit behind the bridge */
  o += reedClump(c, 190, 156, 0.8, 4) + reedClump(c, 232, 138, 0.62, 3) + reedClump(c, 450, 156, 0.8, 4) + reedClump(c, 408, 134, 0.6, 3);
  /* the bridge */
  o += P(blob(321, 156, 150, 5, r, { n: 9, irr: 0.06 }), '#144a40', 'opacity=".28"');
  o += BRI;
  /* rocks, ripples, bank stones and reeds */
  var rocks = [[262, 206, 24, 8], [352, 188, 13, 5], [410, 226, 32, 10], [186, 238, 20, 7]];
  for (i = 0; i < rocks.length; i++) o += rockW(c, rocks[i][0], rocks[i][1], rocks[i][2], rocks[i][3]);
  for (i = 0; i < 4; i++) o += pebble(c, 160 + i * 14 + r() * 6, 164 + (i % 3) * 3, 0.8 + r() * 0.6, i % 2) + pebble(c, 476 + i * 14 + r() * 6, 170 + (i % 3) * 3, 0.8 + r() * 0.6, i % 2);
  /* near banks in the bottom corners */
  o += P('M-10,200' + cont(sm([[-10, 200], [40, 214], [92, 236], [124, 262]])) + 'L-10,262Z', c.lg('nb', 0, 200, 0, 262, [[0, '#4a9a5a'], [1, '#1f5a47']]));
  o += P('M650,206' + cont(sm([[650, 206], [596, 220], [548, 240], [520, 262]])) + 'L650,262Z', c.lg('nb2', 0, 206, 0, 262, [[0, '#4a9a5a'], [1, '#1f5a47']]));
  for (i = 0; i < 4; i++) o += pebble(c, 24 + i * 20 + r() * 8, 238 + i * 3, 1.1 + r() * 0.5, 1) + pebble(c, 566 + i * 16 + r() * 6, 242 + i, 1.1 + r() * 0.5, 0);
  /* near framing stalks */
  var nst = [[28, 218, 17, 9], [84, 226, 12, -5], [598, 228, 17, -8]];
  for (i = 0; i < nst.length; i++) {
    var sn = stalk(c, nst[i][0], -8, nst[i][1], nst[i][2], 'stn', nst[i][3], { edge: '#143f33', hi: '#eefbc8', node: '#2f7457', gap: 44 });
    o += P(blob(nst[i][0] + nst[i][3], nst[i][1], nst[i][2] * 1.2, 3, r, { n: 6 }), '#143f33', 'opacity=".35"') + sn.d;
    for (j = 0; j < sn.nodes.length; j++) {
      var nd = sn.nodes[j], side = nst[i][0] < 320 ? 1 : -1;
      if (nd[1] > 30 && nd[1] < 190 && (j % 2 === 0)) { o += K('M' + pt(nd[0], nd[1]) + 'Q' + pt(nd[0] + side * 14, nd[1] - 4) + ' ' + pt(nd[0] + side * 24, nd[1] + 6), '#2a5a3e', 1.4, 0.9) + leafCluster(c, nd[0] + side * 24, nd[1] + 6, 7, 32, side > 0 ? 0.55 : Math.PI - 0.55, ['#2f7a55', '#6db87a', '#1f5f48', '#d4efa6']); }
    }
  }
  o += leafCluster(c, 70, 4, 6, 40, 1.1, ['#2f7a55', '#6db87a', '#1f5f48', '#d4efa6']) + leafCluster(c, 596, 2, 7, 40, 2.1, ['#2f7a55', '#6db87a', '#1f5f48', '#d4efa6']);
  /* foreground reeds */
  o += reedClump(c, 60, 252, 1.5, 6) + reedClump(c, 590, 254, 1.5, 6) + reedClump(c, 130, 258, 1.2, 4) + reedClump(c, 530, 258, 1.2, 4);
  /* water glints and light */
  for (i = 0; i < 24; i++) {
    var gx = 190 + r() * 270, gy = 150 + r() * 100;
    o += K('M' + pt(gx - 3 - r() * 4, gy) + 'Q' + pt(gx, gy - 0.8) + ' ' + pt(gx + 3 + r() * 4, gy + 0.2), '#ffffff', 0.8 + r() * 0.5, 0.65 + r() * 0.3);
    if (i % 6 === 0) o += U(c, 'st', gx, gy - 1, 0, (3 + r() * 2) / 10, null, '#fff');
  }
  o += glow(c, 'bl', 540, 30, 230, '#fffbd8', 0.38);
  var fil = blurF(u + 'fb', 1.3) + blurF(u + 'mb', 3.4) + dispF(u + 'rp', '0.01 0.11', 5, 9);
  return wrap(c, '', o, fil);
}

/* ---- the bamboo bridge (side view, arched, lashed) ---- */
function bridge(c, simple) {
  var r = c.r, D = '', i, x;
  function DT(x) { var q = (x - 320) / 172; return 148 - 33 * (1 - q * q) + 1.6 * Math.sin(Math.PI * (((x - 172) % 74 + 74) % 74) / 74); }
  function band(x0, x1, off, th, step) {
    var T = [], B = [];
    for (x = x0; x <= x1 + 0.01; x += step) { T.push([x, DT(x) + off]); B.push([x, DT(x) + off + th]); }
    return sm(T) + cont(sm(B.reverse())) + 'Z';
  }
  function line(x0, x1, off, step) { var T = []; for (x = x0; x <= x1 + 0.01; x += step) T.push([x, DT(x) + off]); return sm(T); }
  function rope(cx, y0, h, w) {
    var sd = '', k, o = P('M' + pt(cx - w / 2, y0) + 'L' + pt(cx + w / 2, y0 - 0.4) + 'L' + pt(cx + w / 2 + 0.4, y0 + h) + 'L' + pt(cx - w / 2 - 0.2, y0 + h + 0.3) + 'Z', '#8a6738');
    for (k = 0; k < 4; k++) { var yy = y0 + 1 + k * (h - 2) / 3.6; sd += 'M' + pt(cx - w / 2 - 0.4, yy + 1.2) + 'L' + pt(cx + w / 2 + 0.5, yy - 0.9); }
    return o + K(sd, '#e0c07c', 0.9, 0.9);
  }
  var gB = ['#cbd98a', '#a9c46f', '#8dac62'];
  if (!simple) {
    gB = [c.bg('bm0', 0, 0, 0, 1, [[0, '#e9f2b6'], [0.4, '#cbd98a'], [1, '#7d8f46']]), c.bg('bm1', 0, 0, 0, 1, [[0, '#d3e69a'], [0.4, '#a9c46f'], [1, '#6a7f3a']]), c.bg('bm2', 0, 0, 0, 1, [[0, '#b8d482'], [0.4, '#8dac62'], [1, '#566e34']])];
    D += P(band(160, 482, 12, 14, 24), c.lg('ush', 0, 110, 0, 170, [[0, '#0f3d36', 0.5], [1, '#0f3d36', 0]]));
  }
  var T0 = [], B0 = [];
  for (x = 150; x <= 490; x += 24) { T0.push([x, DT(x) - 6.5]); B0.push([x, DT(x) - 0.5]); }
  D += P(sm(T0) + cont(sm(B0.reverse())) + 'Z', simple ? '#d9c98a' : c.bg('dk', 0, 0, 0, 1, [[0, '#f0e4a8'], [1, '#c9b472']]));
  if (!simple) { var sl = ''; for (x = 156; x < 486; x += 9) sl += 'M' + pt(x, DT(x) - 6.3) + 'L' + pt(x + 1.6, DT(x) - 0.8); D += K(sl, '#8c7440', 0.55, 0.6); }
  for (i = 0; i < 3; i++) {
    D += P(band(150, 490, i * 6 - 0.5, 6.4, 24), gB[i]);
    if (simple) continue;
    D += K(line(150, 490, i * 6 + 0.9, 24), '#fbffd8', 0.7, 0.7);
    D += K(line(150, 490, i * 6 + 5.6, 24), '#3d4f27', 0.6, 0.55);
    var nd = ''; for (x = 164 + i * 11; x < 480; x += 58 + r() * 14) nd += 'M' + pt(x, DT(x) + i * 6 - 0.4) + 'Q' + pt(x + 1.8, DT(x) + i * 6 + 3) + ' ' + pt(x, DT(x) + i * 6 + 6.2);
    D += K(nd, '#4c5f2c', 0.9, 0.75);
  }
  if (!simple) {
    var shd = '';
    for (x = 160; x <= 480; x += 32) {
      var cy = DT(x) + 20.5;
      D += P(blob(x, cy, 4.4, 4.7, r, { n: 6, irr: 0.07 }), c.og('pe' + x, 0.4, 0.35, 0.8, [[0, '#f0f5b8'], [0.6, '#b7cf74'], [1, '#6a8038']]));
      D += P(blob(x, cy + 0.2, 2.4, 2.6, r, { n: 5, irr: 0.08 }), '#6e5a30', 'opacity=".9"');
      shd += 'M' + pt(x - 2.8, cy - 3) + 'Q' + pt(x, cy - 4.8) + ' ' + pt(x + 2.4, cy - 3.6);
    }
    D += K(shd, '#fbffd8', 0.7, 0.8);
    for (i = 0; i < 3; i++) {
      D += P(blob(150.5, DT(150) + i * 6 + 3, 2.8, 3.4, r, { n: 5 }), '#b4cb70') + P(blob(150.3, DT(150) + i * 6 + 3, 1.4, 1.8, r, { n: 5 }), '#6e5a30');
      D += P(blob(489.5, DT(490) + i * 6 + 3, 2.8, 3.4, r, { n: 5 }), '#b4cb70') + P(blob(489.3, DT(490) + i * 6 + 3, 1.4, 1.8, r, { n: 5 }), '#6e5a30');
    }
  }
  var px = [174, 248, 320, 394, 468], sg = function (x) { return Math.sin(Math.PI * (((x - 174) % 74 + 74) % 74) / 74); };
  var RL = function (x) { return DT(x) - 40 + 2.6 * sg(x); }, RM = function (x) { return DT(x) - 21 + 1.8 * sg(x); };
  function rail(fn, x0, x1, th, c1, c2) {
    var T = [], B = [], T2 = [];
    for (x = x0; x <= x1 + 0.01; x += 16) { T.push([x, fn(x)]); B.push([x, fn(x) + th]); T2.push([x, fn(x) + 0.8]); }
    var o = P(sm(T) + cont(sm(B.reverse())) + 'Z', c1);
    if (!simple) { o += K(sm(T2), '#fbffd8', 0.8, 0.75); var nn = ''; for (x = x0 + 20; x < x1 - 10; x += 52 + r() * 12) nn += 'M' + pt(x, fn(x) - 0.2) + 'Q' + pt(x + 1.4, fn(x) + th / 2) + ' ' + pt(x, fn(x) + th + 0.2); o += K(nn, c2, 0.8, 0.8); }
    return o;
  }
  for (i = 0; i < px.length; i++) {
    x = px[i]; var y0 = RL(x) - 1, y1 = DT(x) + 18;
    D += P('M' + pt(x - 2.7, y1) + 'L' + pt(x - 2.7, y0 + 2) + 'Q' + pt(x, y0 - 1.5) + ' ' + pt(x + 2.7, y0 + 2) + 'L' + pt(x + 2.7, y1) + 'Z', simple ? '#a9c46f' : c.bg('po' + i, 0, 0, 1, 0, [[0, '#6f8a45'], [0.5, '#b2cc72'], [1, '#e6f2ac']]));
    if (!simple) D += K('M' + pt(x + 1.2, y0 + 4) + 'L' + pt(x + 1.2, y1 - 2) + 'M' + pt(x - 2.7, DT(x) - 12) + 'Q' + pt(x, DT(x) - 10.5) + ' ' + pt(x + 2.7, DT(x) - 12), '#4c5f2c', 0.7, 0.75);
  }
  D += rail(RM, 174, 468, 3.4, '#a9c46f', '#4c5f2c');
  D += rail(RL, 160, 482, 4.4, '#bcd47e', '#4c5f2c');
  if (!simple) {
    D += P(blob(160, RL(160) + 2.2, 2.4, 2.9, r, { n: 5 }), '#b4cb70') + P(blob(160, RL(160) + 2.2, 1.3, 1.6, r, { n: 5 }), '#6e5a30');
    D += P(blob(482, RL(482) + 2.2, 2.4, 2.9, r, { n: 5 }), '#b4cb70') + P(blob(482, RL(482) + 2.2, 1.3, 1.6, r, { n: 5 }), '#6e5a30');
    for (i = 0; i < px.length; i++) {
      x = px[i];
      D += rope(x, RL(x) - 1.4, 7.6, 7.4) + rope(x, RM(x) - 1.4, 6.4, 7) + rope(x, DT(x) - 1, 20, 8);
      D += P(blob(x + 3.4, DT(x) + 8, 1.9, 2.1, r, { n: 5 }), '#6e4f26') + K('M' + pt(x + 3, RL(x) + 2) + 'Q' + pt(x + 7, RL(x) + 5) + ' ' + pt(x + 6, RL(x) + 9) + 'M' + pt(x - 3, DT(x) + 20) + 'Q' + pt(x - 7, DT(x) + 24) + ' ' + pt(x - 5, DT(x) + 28), '#8a6738', 1.2, 0.9);
    }
  }
  return D;
}

var mine = { 3: s3, 4: s4 };
A.scene = function (n) { return mine[n] ? mine[n]('x3a' + (++cc) + '_') : base(n); };
})();
