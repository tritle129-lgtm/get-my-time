/* QUIZ1 art round 3, file C: scene 15 (Lantern Street). Overrides art.js. */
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
  var n = p.length, d = 'M' + pt(p[0][0], p[0][1]), m = closed ? n : n - 1, lx = F(p[0][0]), ly = F(p[0][1]);
  for (var i = 0; i < m; i++) {
    var p0 = p[closed ? (i - 1 + n) % n : Math.max(i - 1, 0)], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[closed ? (i + 2) % n : Math.min(i + 2, n - 1)];
    var ax = p1[0] + (p2[0] - p0[0]) / 6, ay = p1[1] + (p2[1] - p0[1]) / 6, bx = p2[0] - (p3[0] - p1[0]) / 6, by = p2[1] - (p3[1] - p1[1]) / 6, ex = F(p2[0]), ey = F(p2[1]);
    d += 'c' + F(ax - lx) + ',' + F(ay - ly) + ' ' + F(bx - lx) + ',' + F(by - ly) + ' ' + F(ex - lx) + ',' + F(ey - ly); lx = ex; ly = ey;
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
function mix(a, b, t) { var p = hx(a), q = hx(b), o = '#'; for (var i = 0; i < 3; i++) { var v = Math.round(p[i] + (q[i] - p[i]) * t); v = v < 0 ? 0 : v > 255 ? 255 : v; o += (v < 16 ? '0' : '') + v.toString(16); } return o; }
function lerp(a, b, t) { return a + (b - a) * t; }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function P(d, fill, ex) { return '<path d="' + d + '" fill="' + fill + '"' + (ex ? ' ' + ex : '') + '/>'; }
function K(d, col, w, op, ex) { return '<path d="' + d + '" stroke="' + col + '" stroke-width="' + F2(w) + '"' + (op != null ? ' stroke-opacity="' + op + '"' : '') + (ex ? ' ' + ex : '') + '/>'; }
function poly(p) { var d = 'M' + pt(p[0][0], p[0][1]), lx = F(p[0][0]), ly = F(p[0][1]); for (var i = 1; i < p.length; i++) { var x = F(p[i][0]), y = F(p[i][1]); d += 'l' + F(x - lx) + ',' + F(y - ly); lx = x; ly = y; } return d + 'Z'; }
function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
function shrink(p, t) { var cx = 0, cy = 0, i; for (i = 0; i < p.length; i++) { cx += p[i][0]; cy += p[i][1]; } cx /= p.length; cy /= p.length; return p.map(function (q) { return [lerp(q[0], cx, t), lerp(q[1], cy, t)]; }); }
function rq(p) {
  var m0 = mid(p[3], p[0]), m1 = mid(p[0], p[1]), m2 = mid(p[1], p[2]), m3 = mid(p[2], p[3]);
  return 'M' + pt(m0[0], m0[1]) + 'Q' + pt(p[0][0], p[0][1]) + ' ' + pt(m1[0], m1[1]) + 'Q' + pt(p[1][0], p[1][1]) + ' ' + pt(m2[0], m2[1]) + 'Q' + pt(p[2][0], p[2][1]) + ' ' + pt(m3[0], m3[1]) + 'Q' + pt(p[3][0], p[3][1]) + ' ' + pt(m0[0], m0[1]) + 'Z';
}
function rc(p, t) {
  var n = p.length, d = '', i;
  for (i = 0; i < n; i++) {
    var a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n];
    var s1 = [lerp(b[0], a[0], t), lerp(b[1], a[1], t)], s2 = [lerp(b[0], c[0], t), lerp(b[1], c[1], t)];
    d += (i ? 'L' : 'M') + pt(s1[0], s1[1]) + 'Q' + pt(b[0], b[1]) + ' ' + pt(s2[0], s2[1]);
  }
  return d + 'Z';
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
function wrap(c, body, filters) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice"><defs>' + c.defs.join('') + filters + '</defs><g fill="none" stroke-linecap="round">' + body + '</g></svg>';
}
function blurF(id, sd) { return '<filter id="' + id + '" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="' + sd + '"/></filter>'; }
function dispF(id, bf, sc, seed) { return '<filter id="' + id + '" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency="' + bf + '" numOctaves="2" seed="' + seed + '" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="' + sc + '" xChannelSelector="R" yChannelSelector="G"/></filter>'; }
var STAR = 'M0,-1C0.1,-0.15 0.15,-0.1 1,0C0.15,0.1 0.1,0.15 0,1C-0.1,0.15 -0.15,0.1 -1,0C-0.15,-0.1 -0.1,-0.15 0,-1Z';
var LEAF = 'M0,0C0.25,-0.5 0.75,-0.5 1,0C0.75,0.5 0.25,0.5 0,0Z';
var HZ = '#8a5f95';

/* ======================= SCENE 15 : LANTERN STREET ======================= */
function s15(u) {
  PR = 0;
  var c = Ctx(u, 1515), r = c.r, o = '', i, j, k;
  var CX = 285, CY = 104, FF = 150, CAM = 1.5, W = 1.9;
  function sh(Z) { var d = Z - 1.8; return d > 0 ? 0.045 * d * d : 0; }
  function pj(X, Y, Z) { var s = FF / Z; return [CX + (X + sh(Z)) * s, CY + (CAM - Y) * s]; }
  function fg(col, Z, kk) { return mix(col, HZ, clamp((Z - 2.2) / 14, 0, 1) * 0.78 * (kk == null ? 1 : kk)); }
  function jt(p, a) { return p.map(function (q) { return [q[0] + (r() - 0.5) * a, q[1] + (r() - 0.5) * a]; }); }
  function U(id, x, y, sx, sy, ex) { return '<use href="#' + u + id + '" transform="translate(' + pt(x, y) + ') scale(' + F2(sx) + (sy == null ? '' : ',' + F2(sy)) + ')"' + (ex ? ' ' + ex : '') + '/>'; }

  /* ---------- shared gradients and symbols ---------- */
  var G_WSH = c.bg('wsh', 0, 0, 0, 1, [[0, '#14113f', 0.5], [0.5, '#2b2263', 0.14], [0.85, '#ff9a48', 0.08], [1, '#ffb060', 0.2]]);
  var G_RSH = c.bg('rsh', 0, 0, 0, 1, [[0, '#0e0e36', 0.55], [0.6, '#1c1a52', 0.12], [1, '#ffa050', 0.28]]);
  var G_INT = c.bg('int', 0, 0, 0, 1, [[0, '#6a2f2c'], [0.25, '#f3a14c'], [0.65, '#ffd68a'], [1, '#e07a34']]);
  var G_WIN = c.bg('win', 0, 0, 0, 1, [[0, '#ffe7a0'], [0.6, '#ffc462'], [1, '#f08a3a']]);
  var G_CUR = c.bg('cur', 0, 0, 0, 1, [[0, '#ffffff', 0], [0.7, '#ffb060', 0.12], [1, '#ffb060', 0.45]]);
  var G_RFL = c.bg('rfl', 0, 0, 0, 1, [[0, '#ff9a48', 0], [0.5, '#ffb25a', 0.26], [0.85, '#ffd890', 0.5], [1, '#ff9a48', 0.05]]);
  var G_SPL = c.bg('spl', 0, 0, 0, 1, [[0, '#ffc070', 0.0], [0.5, '#ffb45a', 0.26], [1, '#ff9440', 0.0]]);
  c.defs.push('<g id="' + u + 'gl">' + P(blob(0, 0, 100, 100, r, { n: 10, irr: 0.02 }), c.og('glg', 0.5, 0.5, 0.5, [[0, '#ffd27c', 0.8], [0.2, '#ffa044', 0.42], [0.5, '#e8603a', 0.14], [1, '#e8603a', 0]])) + '</g>');
  c.defs.push('<g id="' + u + 'mt">' + P(blob(0, 0, 1, 1, r, { n: 6, irr: 0.05 }), c.og('mtg', 0.5, 0.5, 0.5, [[0, '#fff4c4', 1], [0.35, '#ffc866', 0.8], [1, '#ff9040', 0]])) + '</g>');

  function lantern(id, tall, base_, hi, dk, tassel) {
    var w = tall ? 27 : 52, t = '', n, q, f, cw = tall ? 17 : 15;
    var bulge = tall ? 1.0 : 1.04;
    var body = 'M0,-50C' + F(w * 0.6) + ',-50 ' + F(w * bulge) + ',-30 ' + w + ',0C' + F(w * bulge) + ',30 ' + F(w * 0.6) + ',50 0,50C' + F(-w * 0.6) + ',50 ' + F(-w * bulge) + ',30 ' + (-w) + ',0C' + F(-w * bulge) + ',-30 ' + F(-w * 0.6) + ',-50 0,-50Z';
    t += K('M0,-52L0,-74', '#3a2a30', 2.2, 0.85);
    t += P(body, c.og(id + 'g', 0.5, 0.55, 0.62, [[0, hi], [0.4, mix(hi, base_, 0.45)], [0.8, base_], [1, dk]]));
    var hwid = function (y) { return w * Math.sqrt(Math.max(0, 1 - (y / 50) * (y / 50))) * 1.02; };
    var rings = tall ? 6 : 4;
    for (q = 0; q < rings; q++) { var yy = -40 + q * (80 / (rings - 1)), hw = hwid(yy); t += K('M' + pt(-hw, yy) + 'Q' + pt(0, yy + 7) + ' ' + pt(hw, yy), dk, 1.5, 0.5); }
    if (!tall) for (q = 1; q < 6; q += 1) { f = q / 3 - 1; if (Math.abs(f) < 0.05 || q % 2 === 0) continue; t += K('M' + pt(f * 10, -48) + 'Q' + pt(f * w * 1.2, 0) + ' ' + pt(f * 10, 48), dk, 1.3, 0.38); }
    t += P(blob(-4, 4, w * 0.42, 24, r, { n: 7, irr: 0.05 }), c.og(id + 'c', 0.5, 0.5, 0.5, [[0, '#fff8d0', 0.95], [0.5, '#ffe9a0', 0.4], [1, '#ffd070', 0]]));
    t += K('M' + pt(-w * 0.78, -22) + 'Q' + pt(-w * 0.86, -4) + ' ' + pt(-w * 0.66, 20), '#fff3c8', 2.2, 0.55);
    t += K(body, dk, 1.6, 0.7);
    t += P('M' + pt(-cw, -55) + 'C' + pt(-cw, -62) + ' ' + pt(cw, -62) + ' ' + pt(cw, -55) + 'L' + pt(cw + 2, -46) + 'C' + pt(8, -42) + ' ' + pt(-8, -42) + ' ' + pt(-cw - 2, -46) + 'Z', '#3b2623');
    t += K('M' + pt(-cw + 2, -55) + 'Q' + pt(0, -59) + ' ' + pt(cw - 2, -55), '#9a6a48', 1.3, 0.8);
    t += P('M' + pt(-cw, 55) + 'C' + pt(-cw, 62) + ' ' + pt(cw, 62) + ' ' + pt(cw, 55) + 'L' + pt(cw - 2, 47) + 'C' + pt(8, 44) + ' ' + pt(-8, 44) + ' ' + pt(-cw + 2, 47) + 'Z', '#3b2623');
    if (tassel) {
      t += K('M0,60L0,70', '#d9a248', 2.2);
      t += P(blob(0, 71, 4, 4, r, { n: 5, irr: 0.1 }), '#e0a850');
      for (n = -2; n <= 2; n++) t += K('M0,73Q' + pt(n * 4, 84) + ' ' + pt(n * 5.5, 96 + (n % 2 ? 2 : 0)), n % 2 ? '#e8b458' : '#c8743c', 1.6, 0.9);
    }
    c.defs.push('<g id="' + u + id + '">' + t + '</g>');
  }
  lantern('lr', 0, '#d8432a', '#ffcf6a', '#7a1c1c', 1);
  lantern('la', 0, '#f09a2e', '#ffe488', '#9a4a14', 1);
  lantern('lc', 0, '#f4c07c', '#fff2c0', '#b0683c', 1);
  lantern('tr', 1, '#cf3a28', '#ffc060', '#6e1818', 1);
  lantern('hl', 0, '#e0562c', '#ffdc7a', '#7a1c1c', 0);
  var LK = [['lr', 0], ['la', 0], ['tr', 1], ['lc', 0], ['tr', 1], ['lr', 0], ['la', 0]];

  /* ---------- lantern positions (world) ---------- */
  var LT = [], CORDS = [], ci;
  var cd = [[2.7, 3.3, 3.05, 4], [4.3, 3.05, 3.4, 4], [6.0, 3.3, 3.0, 5], [7.9, 3.0, 3.3, 4], [10.2, 3.25, 3.0, 4], [12.7, 3.0, 3.2, 3], [15.2, 3.1, 2.95, 3]];
  for (ci = 0; ci < cd.length; ci++) {
    var cz = cd[ci][0], yl = cd[ci][1], yr = cd[ci][2], cn = cd[ci][3], sag = 0.38, pts = [];
    for (i = 0; i <= 10; i++) { var tt = i / 10; pts.push({ X: lerp(-W - 0.05, W + 0.05, tt), Y: lerp(yl, yr, tt) - sag * 4 * tt * (1 - tt), Z: cz }); }
    CORDS.push(pts);
    for (i = 0; i < cn; i++) {
      var t2 = (i + 0.55 + (r() - 0.5) * 0.3) / (cn + 0.1), kd = LK[(ci * 3 + i * 2) % LK.length], tl = kd[1];
      var hh = tl ? 0.74 : 0.5, cy_ = lerp(yl, yr, t2) - sag * 4 * t2 * (1 - t2);
      LT.push({ X: lerp(-W - 0.05, W + 0.05, t2), Y: cy_ - 0.3 - hh * 0.5, Z: cz + (r() - 0.5) * 0.25, h: hh, k: kd[0], tl: tl, top: cy_ });
    }
  }

  /* ---------- sky ---------- */
  o += '<rect width="640" height="256" fill="' + c.lg('sky', 0, 0, 0, 125, [[0, '#14123a'], [0.3, '#2a2368'], [0.55, '#55377f'], [0.76, '#9d4b80'], [0.9, '#e2695a'], [1, '#f6a652']]) + '"/>';
  o += P(blob(372, 106, 190, 78, r, { n: 9, irr: 0.04 }), c.rg('sgl', 372, 106, 190, [[0, '#ffbb62', 0.95], [0.35, '#ff8a4a', 0.5], [0.7, '#c7528a', 0.18], [1, '#c7528a', 0]]));
  /* stars */
  var stars = [[322, 14, 5], [352, 30, 1.6], [404, 38, 1.9], [262, 20, 1.6], [432, 12, 2.1], [300, 8, 1.3], [378, 54, 1.3], [226, 10, 1.4], [455, 34, 1.4], [333, 46, 1.1], [276, 44, 1.1], [418, 62, 1.1], [202, 36, 1.2]];
  o += P(blob(322, 14, 24, 24, r, { n: 8, irr: 0.03 }), c.rg('stg', 322, 14, 24, [[0, '#fff2d0', 0.7], [0.4, '#ffd9a0', 0.25], [1, '#ffd9a0', 0]]));
  for (i = 0; i < stars.length; i++) o += P(place(STAR, stars[i][0], stars[i][1], 0, stars[i][2], stars[i][2]), '#fff6e0', 'fill-opacity="' + (i ? 0.85 : 1) + '"');
  for (i = 0; i < 10; i++) o += P(blob(190 + r() * 280, 4 + r() * 64, 0.5 + r() * 0.5, 0.5 + r() * 0.5, r, { n: 5, irr: 0.1 }), '#ffeed0', 'fill-opacity="' + F2(0.4 + r() * 0.4) + '"');
  /* clouds (watercolor displaced) */
  var cl = '';
  var cloudAt = [[312, 70, 90, 8], [430, 58, 70, 6], [380, 84, 110, 7]];
  for (i = 0; i < cloudAt.length; i++) {
    var cq = cloudAt[i];
    for (j = 0; j < 3; j++) cl += P(blob(cq[0] + (j - 1.5) * cq[2] * 0.28, cq[1] + (j % 2) * 2, cq[2] * (0.3 + r() * 0.12), cq[3] * (0.8 + r() * 0.4), r, { n: 7, irr: 0.18 }), j % 2 ? '#6a4a98' : '#8a5a9e', 'fill-opacity="' + F2(0.42 + r() * 0.2) + '"');
    cl += K('M' + pt(cq[0] - cq[2] * 0.7, cq[1] + cq[3] * 0.7) + 'Q' + pt(cq[0], cq[1] + cq[3] * 1.1) + ' ' + pt(cq[0] + cq[2] * 0.7, cq[1] + cq[3] * 0.6), '#ff9d5c', 1.6, 0.6);
  }
  o += '<g filter="url(#' + u + 'cd)">' + cl + '</g>';

  /* ---------- far layer: hills, town silhouettes, pagoda ---------- */
  var far = '';
  var hl1 = [[300, 108], [350, 98], [410, 104], [470, 93], [540, 101], [600, 94], [660, 100]];
  far += P(sm(hl1) + 'L660,130L300,130Z', c.lg('h1', 0, 90, 0, 125, [[0, '#7a5a9c'], [0.5, '#9a6296'], [1, '#c8708a']]));
  /* pagoda */
  var px = 414, py = 98;
  function pagTier(cx, y, wd, hgt) {
    var s = '';
    s += P('M' + pt(cx - wd * 0.34, y) + 'L' + pt(cx - wd * 0.34, y - hgt * 0.8) + 'L' + pt(cx + wd * 0.34, y - hgt * 0.8) + 'L' + pt(cx + wd * 0.34, y) + 'Z', '#5e4888');
    s += P('M' + pt(cx - wd * 0.32, y - hgt * 0.5) + 'L' + pt(cx - wd * 0.32, y - hgt * 0.72) + 'L' + pt(cx + wd * 0.32, y - hgt * 0.72) + 'L' + pt(cx + wd * 0.32, y - hgt * 0.5) + 'Z', '#ffb85c', 'fill-opacity=".7"');
    s += P('M' + pt(cx - wd * 0.62, y - hgt * 0.7) + 'C' + pt(cx - wd * 0.42, y - hgt * 0.78) + ' ' + pt(cx - wd * 0.2, y - hgt * 1.05) + ' ' + pt(cx, y - hgt * 1.12) + 'C' + pt(cx + wd * 0.2, y - hgt * 1.05) + ' ' + pt(cx + wd * 0.42, y - hgt * 0.78) + ' ' + pt(cx + wd * 0.62, y - hgt * 0.7) + 'C' + pt(cx + wd * 0.3, y - hgt * 0.78) + ' ' + pt(cx + wd * 0.1, y - hgt * 0.8) + ' ' + pt(cx, y - hgt * 0.82) + 'C' + pt(cx - wd * 0.1, y - hgt * 0.8) + ' ' + pt(cx - wd * 0.3, y - hgt * 0.78) + ' ' + pt(cx - wd * 0.62, y - hgt * 0.7) + 'Z', '#4a3878');
    return s;
  }
  far += pagTier(px, py, 34, 14) + pagTier(px, py - 12, 28, 12) + pagTier(px, py - 23, 22, 11) + K('M' + pt(px, py - 36) + 'L' + pt(px, py - 50), '#4a3878', 1.4) + P(blob(px, py - 44, 2.2, 3, r, { n: 5 }), '#4a3878');
  far += P(blob(px, py - 20, 14, 10, r, { n: 7, irr: 0.04 }), c.rg('pgl', px, py - 20, 14, [[0, '#ffc068', 0.5], [1, '#ffc068', 0]]));
  /* small far roofs with lit windows */
  for (i = 0; i < 9; i++) {
    var rx = 470 + i * 26 + r() * 10, rh = 7 + r() * 8, rw = 10 + r() * 8;
    far += P('M' + pt(rx - rw, 112) + 'L' + pt(rx - rw, 112 - rh) + 'C' + pt(rx - rw * 0.4, 112 - rh - 4) + ' ' + pt(rx + rw * 0.4, 112 - rh - 4) + ' ' + pt(rx + rw, 112 - rh) + 'L' + pt(rx + rw, 112) + 'Z', mix('#5c4686', '#8a5a98', r() * 0.5), 'fill-opacity=".95"');
    if (r() > 0.4) far += P(blob(rx + (r() - 0.5) * rw, 112 - rh * 0.4, 1.3, 1.5, r, { n: 5, irr: 0.1 }), '#ffc470');
  }
  far += P('M300,126L300,108' + cont(sm(hl1.map(function (q) { return [q[0], q[1] + 12]; }))) + 'L660,130Z', '#6a5090', 'fill-opacity=".85"');
  o += '<g filter="url(#' + u + 'hb)">' + far + '</g>';

  /* ---------- ground ---------- */
  var gz = [], zz;
  for (zz = 0.5; zz < 17.6; zz *= 1.14) gz.push(zz);
  gz.push(17.6);
  var gl = gz.map(function (z) { return pj(-W - 0.3, 0, z); }), gr = gz.map(function (z) { return pj(W + 0.3, 0, z); });
  o += P(sm(gl.slice().reverse()) + cont(sm(gr)) + 'Z', c.lg('gnd', 0, 118, 0, 256, [[0, '#f0985a'], [0.25, '#9a628c'], [0.55, '#40407c'], [1, '#222048']]));
  function lightAt(X, Z) {
    var s = 0, q, L, dx, dz;
    for (q = 0; q < LT.length; q++) { L = LT[q]; dx = X - L.X; dz = (Z - L.Z) * 0.8; s += 1 / (1 + (dx * dx + dz * dz) / 1.6) * (L.h > 0.6 ? 1.2 : 1); }
    return clamp(s * 0.11, 0, 1);
  }
  /* paving stones */
  var zrow = 0.9, rowi = 0, st = '';
  while (zrow < 15.2) {
    var dz = zrow * 0.3, X0 = -W - 0.25 - ((rowi % 2) ? 0.3 : 0), Zm0 = zrow + dz / 2;
    while (X0 < W + 0.25) {
      var wd = 0.5 + r() * 0.5, XX = X0 + wd, a1 = pj(X0, 0, zrow), a2 = pj(XX, 0, zrow), a3 = pj(XX, 0, zrow + dz), a4 = pj(X0, 0, zrow + dz);
      var li = lightAt((X0 + XX) / 2, Zm0), cool = mix('#2a2e70', '#3e3e86', r()), warm = mix('#e8a468', '#d58a5c', r());
      var col = li < 0.5 ? mix(cool, '#66508e', li * 2) : mix('#66508e', warm, (li - 0.5) * 2);
      col = fg(mix(col, r() > 0.5 ? '#a8a0d8' : '#2c2a60', r() * 0.18), Zm0, 0.9);
            var sq = shrink([a1, a2, a3, a4], 0.1);
      st += P(rc(jt(sq, 0.8), 0.22), col);
      if (Zm0 < 7 && li > 0.3 && r() > 0.4) st += K('M' + pt(lerp(a4[0], a3[0], 0.15), lerp(a4[1], a3[1], 0.15) + 0.5) + 'L' + pt(lerp(a4[0], a3[0], 0.85), lerp(a4[1], a3[1], 0.85) + 0.5), li > 0.35 ? '#ffe2a8' : '#8c8ce0', 0.7, F2(0.25 + li * 0.4));
      if (Zm0 < 3.5 && r() > 0.8) st += P(blob(lerp(a1[0], a3[0], 0.5), lerp(a1[1], a3[1], 0.5), 1.4 + r(), 0.6 + r() * 0.4, r, { n: 5 }), '#3c6a5a', 'fill-opacity=".55"');
      if (false) st += K('M' + pt(lerp(a1[0], a3[0], 0.3), lerp(a1[1], a3[1], 0.3)) + 'l' + pt(2 + r() * 3, (r() - 0.3) * 2), '#1d1b46', 0.6, 0.6);
      X0 = XX;
    }
    zrow += dz; rowi++;
  }
  o += st;
  /* wet sheen of sky and glow */
  for (i = 0; i < 10; i++) {
    var sz = 2.4 + r() * 13, sx0 = (r() - 0.5) * 3.2, sa = pj(sx0, 0, sz), sb = pj(sx0 + 0.5 + r() * 1.2, 0, sz + 0.12 + sz * 0.05);
    o += P(blob((sa[0] + sb[0]) / 2, sa[1], Math.abs(sb[0] - sa[0]) * 0.8 + 6, 0.9 + 4 / sz, r, { n: 6 }), r() > 0.5 ? '#ffb572' : '#9ea4ee', 'fill-opacity="' + F2(0.07 + r() * 0.09) + '"');
  }

  /* ---------- reflections of lanterns on the wet ground ---------- */
  var rf = '', rr2 = '';
  for (i = 0; i < LT.length; i++) {
    var L = LT[i]; if (L.Z > 11 || i % 3 === 2) continue;
    var g0 = pj(L.X, 0, L.Z), g1 = pj(L.X, -L.Y, L.Z), wpx = L.h * FF / L.Z * (L.tl ? 0.22 : 0.4);
    var y0 = g0[1] + 1, y1 = Math.min(g1[1] + wpx * 1.2, 330), bx = g0[0], ptsR = [], ptsL = [], nn = 4;
    for (j = 0; j <= nn; j++) { var f = j / nn, yy = lerp(y0, y1, f), ww = wpx * (0.35 + f * 1.1 + Math.sin(f * 9 + i) * 0.1); ptsR.push([bx + ww, yy]); ptsL.push([bx - ww, yy]); }
    rf += P(sm(ptsL.concat(ptsR.slice().reverse()), true), G_RFL);
    for (j = 1; j < 4; j++) { var yb = lerp(y0, y1, j / 5 + (r() - 0.5) * 0.06); rr2 += K('M' + pt(bx - wpx * 1.6, yb) + 'Q' + pt(bx, yb + 1.2) + ' ' + pt(bx + wpx * 1.6, yb), '#2a2760', 0.8 + wpx * 0.04, 0.35); }
  }
  o += '<g filter="url(#' + u + 'rb)">' + rf + '</g>';

  /* ---------- buildings ---------- */
  var BL = [], zs1 = [0.5, 1.3, 3.4, 5.5, 7.9, 10.0, 12.4, 14.6, 17.0], zs2 = [0.5, 1.2, 2.9, 5.2, 7.3, 9.8, 12.1, 14.3, 17.0];
  for (i = 0; i < 8; i++) { BL.push([-1, zs1[i], zs1[i + 1]]); BL.push([1, zs2[i], zs2[i + 1]]); }
  BL.sort(function (a, b) { return b[1] - a[1]; });
  var wallPal = ['#c9a98a', '#8a6048', '#b9806f', '#c8a05a', '#7e8c80', '#a98a9c'];
  var curPal = ['#27306b', '#7a2b3f', '#2d5a68', '#4a2f6a'];
  var wlit = [];
  function plantG(x, y, sz, v) {
    var t = '', n, q, gcol = ['#2f6b55', '#3f8a62', '#5aa070', '#2a5a58'];
    for (n = 0; n < 7; n++) { var an = -1.57 + (n - 3) * 0.34 + (r() - 0.5) * 0.2; t += P(place(LEAF, x, y - sz * 0.95, an, sz * (0.75 + r() * 0.5), sz * (0.32 + r() * 0.15)), gcol[n % 4], 'fill-opacity=".95"'); }
    t += P('M' + pt(x - sz * 0.5, y - sz) + 'C' + pt(x - sz * 0.55, y - sz * 0.4) + ' ' + pt(x - sz * 0.4, y) + ' ' + pt(x - sz * 0.3, y) + 'L' + pt(x + sz * 0.3, y) + 'C' + pt(x + sz * 0.4, y) + ' ' + pt(x + sz * 0.55, y - sz * 0.4) + ' ' + pt(x + sz * 0.5, y - sz) + 'Z', v ? '#a8573a' : '#6a4a58');
    t += P('M' + pt(x - sz * 0.5, y - sz) + 'C' + pt(x - sz * 0.2, y - sz * 1.08) + ' ' + pt(x + sz * 0.2, y - sz * 1.08) + ' ' + pt(x + sz * 0.5, y - sz) + 'L' + pt(x + sz * 0.46, y - sz * 0.82) + 'L' + pt(x - sz * 0.46, y - sz * 0.82) + 'Z', v ? '#c46a44' : '#8a6070');
    t += K('M' + pt(x + sz * 0.3, y - sz * 0.75) + 'Q' + pt(x + sz * 0.38, y - sz * 0.4) + ' ' + pt(x + sz * 0.25, y - sz * 0.05), '#ffc27a', Math.max(0.5, sz * 0.07), 0.55);
    if (sz > 5) for (n = 0; n < 3; n++) t += P(blob(x + (r() - 0.5) * sz * 1.1, y - sz * (1.4 + r() * 0.7), sz * 0.11, sz * 0.11, r, { n: 5 }), '#ffd8c0');
    return t;
  }
  var PSYM = [];
  for (i = 0; i < 2; i++) { c.defs.push('<g id="' + u + 'pl' + i + '">' + plantG(0, 0, 100, i % 2 ? 0 : 1) + '</g>'); }
  function plant(x, y, sz, v) { return U('pl' + (v ? 0 : 1), x, y, sz / 100); }
  function bld(s, Z0, Z1) {
    var Zm = (Z0 + Z1) / 2, k_ = FF / Zm, farB = Zm > 9, lite = Z1 < 1.5, nearB = Zm < 8 && !lite, midB = Zm < 12 && !lite, H = 3.65, b = '', q, n;
    function Fp(zu, Y, dx) { return pj(s * (W - (dx || 0)), Y, Z0 + (Z1 - Z0) * zu); }
    var col = wallPal[Math.floor(r() * wallPal.length)];
    var wallc = fg(mix(col, '#2a2662', 0.66), Zm);
    var quad = function (a, bb, c1, d, dxa, dxb) { return [Fp(a, bb, dxa), Fp(c1, bb, dxa), Fp(c1, d, dxb == null ? dxa : dxb), Fp(a, d, dxb == null ? dxa : dxb)]; };
    /* wall */
    var wq = jt(quad(0, 0, 1, H), 0.4);
    b += P(poly(wq), wallc) + P(poly(wq), G_WSH);
    /* wall texture: plaster mottling / wood grain */
    if (nearB) {
      for (q = 0; q < 0; q++) { var zu = r(), yy = 0.4 + r() * 3; b += P(blob(Fp(zu, yy)[0], Fp(zu, yy)[1], 6 + r() * 12, 3 + r() * 6, r, { n: 6, irr: 0.2 }), r() > 0.5 ? '#ffffff' : '#10103a', 'fill-opacity="' + F2(0.03 + r() * 0.05) + '"'); }
      var gp = '';
      for (q = 0; q < 5; q++) { var gy = 0.4 + r() * 3.0, gz0 = r() * 0.6, g1_ = gz0 + 0.2 + r() * 0.3; var pa = Fp(gz0, gy), pb = Fp(Math.min(1, g1_), gy + (r() - 0.5) * 0.04); gp += 'M' + pt(pa[0], pa[1]) + 'Q' + pt((pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2 + (r() - 0.5) * 1.5) + ' ' + pt(pb[0], pb[1]); }
      b += K(gp, '#10103a', 0.5, 0.32);
    }
    /* plinth */
    var pl = quad(0, 0, 1, 0.3);
    b += P(poly(pl), fg('#363152', Zm)) + K('M' + pt(pl[3][0], pl[3][1]) + 'L' + pt(pl[2][0], pl[2][1]), '#8c86c8', 0.7, 0.4);
    if (nearB) { var jn = ''; for (q = 1; q < 6; q++) { var ju = q / 6 + (r() - 0.5) * 0.05, ja = Fp(ju, 0), jb = Fp(ju, 0.3); jn += 'M' + pt(ja[0], ja[1]) + 'L' + pt(jb[0], jb[1]); } b += K(jn, '#14123a', 0.6, 0.55); }
    /* shop opening */
    var oa = 0.12 + r() * 0.1, ob = 0.6 + r() * 0.2, open = Z0 < 1.5 || r() > 0.4;
    var oq = quad(oa, 0.3, ob, 1.85);
    var spillQ = [Fp(oa, 0, 0), Fp(ob, 0, 0), Fp(ob, 0, 1.4), Fp(oa, 0, 1.4)];
    if (open) {
      b += P(poly(spillQ), G_SPL) + P(poly(shrink(spillQ, 0.3)), '#ffb45a', 'fill-opacity=".1"');
      b += P(poly(oq), G_INT);
      if (midB) {
        var shv = '';
        for (q = 0; q < 2; q++) { var sy = 0.85 + q * 0.5, s1 = Fp(oa + 0.02, sy), s2 = Fp(ob - 0.02, sy); shv += 'M' + pt(s1[0], s1[1]) + 'L' + pt(s2[0], s2[1]); for (n = 0; n < 5; n++) { var ju2 = lerp(oa + 0.05, ob - 0.08, (n + r() * 0.6) / 5), jp = Fp(ju2, sy); b += P(blob(jp[0], jp[1] - k_ * 0.1, k_ * 0.06, k_ * 0.1, r, { n: 5, irr: 0.12 }), ['#7a2f2a', '#3a3a6a', '#c0562c', '#35574e'][(n + q + Math.floor(r() * 3)) % 4], 'fill-opacity=".8"'); } }
        b += K(shv, '#4a2a2a', Math.max(0.5, k_ * 0.02), 0.85);
      }
      /* noren curtain panels */
      var np = Zm < 4.5 ? 4 : 3, cw = (ob - oa) / np;
      for (q = 0; q < np; q++) {
        var ca = oa + q * cw + 0.008, cb_ = oa + (q + 1) * cw - 0.008, ccol = fg(curPal[(q + Math.floor(r() * 2)) % 4], Zm, 0.8);
        var tp = Fp(ca, 1.88), tp2 = Fp(cb_, 1.88), bt1 = Fp(ca, 1.2 + r() * 0.1), bt2 = Fp(cb_, 1.2 + r() * 0.1);
        var cq = 'M' + pt(tp[0], tp[1]) + 'L' + pt(tp2[0], tp2[1]) + 'L' + pt(bt2[0], bt2[1]) + 'Q' + pt((bt1[0] + bt2[0]) / 2, (bt1[1] + bt2[1]) / 2 + k_ * 0.05) + ' ' + pt(bt1[0], bt1[1]) + 'Z';
        b += P(cq, ccol) + P(cq, G_CUR);
        if (midB) { var em = Fp((ca + cb_) / 2, 1.58); b += P(blob(em[0], em[1], k_ * 0.07, k_ * 0.12, r, { n: 6, irr: 0.18 }), '#f2dcc0', 'fill-opacity=".8"'); if (nearB) b += K('M' + pt(em[0] - k_ * 0.03, em[1] - k_ * 0.07) + 'Q' + pt(em[0] + k_ * 0.04, em[1]) + ' ' + pt(em[0] - k_ * 0.02, em[1] + k_ * 0.08), ccol, 0.8, 0.8); }
      }
      b += K(poly(oq).replace('Z', ''), '#10103a', 0.6, 0.4);
    } else {
      var pq = quad(oa, 0.3, ob, 1.85);
      b += P(poly(pq), fg('#4e3330', Zm)) + P(poly(pq), G_WSH);
      var pls = '';
      for (q = 1; q < 9; q++) { var ppu = lerp(oa, ob, q / 9), pa2 = Fp(ppu, 0.3), pb2 = Fp(ppu, 1.85); pls += 'M' + pt(pa2[0], pa2[1]) + 'L' + pt(pb2[0], pb2[1]); }
      b += K(pls, '#150f26', Math.max(0.4, k_ * 0.012), 0.6);
      var d1 = Fp(oa, 0.4), d2 = Fp(ob, 1.75); b += K('M' + pt(d1[0], d1[1]) + 'L' + pt(d2[0], d2[1]), '#150f26', Math.max(0.6, k_ * 0.03), 0.55);
      var slit = Fp(lerp(oa, ob, 0.5), 1.2); b += K('M' + pt(slit[0], slit[1]) + 'l0,' + F(-k_ * 0.18), '#ffc470', Math.max(0.6, k_ * 0.02), 0.8);
    }
    /* door posts and lintel */
    var pa_ = Fp(oa, 0.3), pb_ = Fp(oa, 1.95), pc = Fp(ob, 0.3), pd = Fp(ob, 1.95);
    b += K('M' + pt(pa_[0], pa_[1]) + 'L' + pt(pb_[0], pb_[1]) + 'M' + pt(pc[0], pc[1]) + 'L' + pt(pd[0], pd[1]), fg('#2a1a22', Zm), Math.max(0.8, k_ * 0.08));
    b += P(poly(quad(oa - 0.02, 1.85, ob + 0.02, 1.98)), fg('#2c1c26', Zm));
    /* sign board */
    var sbq = quad(oa + 0.06, 2.0, ob - 0.06, 2.28);
    b += P(rq(sbq), fg('#2a1a24', Zm)) + K(rq(shrink(sbq, 0.08)), fg('#d9a860', Zm, 0.6), Math.max(0.4, k_ * 0.01), 0.7);
    var brush = '';
    if (!farB) for (q = 0; q < 3; q++) { var ba = Fp(lerp(oa + 0.1, ob - 0.1, q / 2.6), 2.1 + r() * 0.1), bb2 = Fp(lerp(oa + 0.1, ob - 0.1, q / 2.6) + 0.05, 2.1 + r() * 0.1); brush += 'M' + pt(ba[0], ba[1] - k_ * 0.04) + 'Q' + pt((ba[0] + bb2[0]) / 2, (ba[1] + bb2[1]) / 2 + k_ * 0.06) + ' ' + pt(bb2[0], bb2[1]); }
    if (!farB) b += K(brush, '#f0d8a8', Math.max(0.6, k_ * 0.03), 0.8);
    /* floor beam and posts */
    b += P(poly(quad(0, 2.3, 1, 2.46)), fg('#2c1d2a', Zm)) + K('M' + pt(Fp(0, 2.46)[0], Fp(0, 2.46)[1]) + 'L' + pt(Fp(1, 2.46)[0], Fp(1, 2.46)[1]), '#d9a470', 0.5, 0.3);
    var posts = '';
    for (q = 0; q <= 2; q++) { var pu = q / 2, p1 = Fp(pu, 2.46), p2 = Fp(pu, H); posts += 'M' + pt(p1[0], p1[1]) + 'L' + pt(p2[0], p2[1]); }
    if (!farB) b += K(posts, fg('#2a1b28', Zm), Math.max(0.7, k_ * 0.07));
    /* upper windows */
    var wins = [[0.1 + r() * 0.06, 0.4 + r() * 0.05], [0.6 + r() * 0.05, 0.88 - r() * 0.04]];
    for (q = 0; q < 2; q++) {
      var wa = wins[q][0], wb = wins[q][1], lit = r() > 0.5, wq2 = quad(wa, 2.62, wb, 3.35);
      var fr = Fp(wa, 2.62), tp3 = Fp(wb, 3.35);
      b += P(poly(wq2), lit ? G_WIN : fg('#2d3066', Zm)) + (lit ? '' : P(poly(wq2), G_WSH));
      if (lit) {
        wlit.push([(fr[0] + tp3[0]) / 2, (fr[1] + tp3[1]) / 2, Math.abs(fr[1] - tp3[1]), Zm, s]);
        var lat = '';
        for (n = 1; n < 4; n++) { var lu = lerp(wa, wb, n / 4), l1 = Fp(lu, 2.62), l2 = Fp(lu, 3.35); lat += 'M' + pt(l1[0], l1[1]) + 'L' + pt(l2[0], l2[1]); }
        for (n = 1; n < 3; n++) { var lv = lerp(2.62, 3.35, n / 3), l3 = Fp(wa, lv), l4 = Fp(wb, lv); lat += 'M' + pt(l3[0], l3[1]) + 'L' + pt(l4[0], l4[1]); }
        b += K(lat, '#5a2e22', Math.max(0.4, k_ * 0.012), 0.8);
        if (nearB) { var sil = Fp(lerp(wa, wb, 0.5), 3.0); b += P(blob(sil[0], sil[1], k_ * 0.06, k_ * 0.16, r, { n: 6, irr: 0.15 }), '#6a3028', 'fill-opacity=".28"'); }
      } else {
        var rfl = Fp(wa + 0.03, 3.3), rfl2 = Fp(wa + 0.1, 2.7);
        b += K('M' + pt(rfl[0], rfl[1]) + 'L' + pt(rfl2[0], rfl2[1]), '#c0b8ff', Math.max(0.5, k_ * 0.02), 0.28);
      }
      b += K(poly(wq2), '#1a1230', Math.max(0.6, k_ * 0.03), 0.8);
      if (nearB) {
        var sA = quad(wa - 0.07, 2.62, wa, 3.35), sB = quad(wb, 2.62, wb + 0.07, 3.35);
        b += P(poly(sA), fg('#5a3a34', Zm)) + P(poly(sB), fg('#5a3a34', Zm)) + K('M' + pt(Fp(wa - 0.035, 2.62)[0], Fp(wa - 0.035, 2.62)[1]) + 'L' + pt(Fp(wa - 0.035, 3.35)[0], Fp(wa - 0.035, 3.35)[1]), '#1a1230', 0.5, 0.5);
        b += P(poly(quad(wa - 0.04, 2.55, wb + 0.04, 2.63)), fg('#7a5a48', Zm));
      }
    }
    /* balcony */
    var balc = r() > 0.35;
    if (balc) {
      var bx = 0.04;
      b += P(poly(quad(bx, 2.1, 1 - bx, 2.32)), '#0f0c30', 'fill-opacity=".38"');
      b += P(poly(quad(bx, 2.28, 1 - bx, 2.46, 0.34)), fg('#3a2530', Zm)) + K('M' + pt(Fp(bx, 2.46, 0.34)[0], Fp(bx, 2.46, 0.34)[1]) + 'L' + pt(Fp(1 - bx, 2.46, 0.34)[0], Fp(1 - bx, 2.46, 0.34)[1]), '#ffbc78', 0.6, 0.45);
      var spind = '', nsp = farB ? 0 : Math.floor((Z1 - Z0) / 0.16);
      for (q = 0; q <= nsp; q++) { var su = lerp(bx, 1 - bx, q / nsp), s1 = Fp(su, 2.46, 0.34), s2 = Fp(su, 2.95, 0.34); spind += 'M' + pt(s1[0], s1[1]) + 'L' + pt(s2[0], s2[1]); }
      if (nsp) b += K(spind, fg('#2a1a26', Zm), Math.max(0.4, k_ * 0.02), 0.85);
      b += K('M' + pt(Fp(bx, 2.97, 0.34)[0], Fp(bx, 2.97, 0.34)[1]) + 'L' + pt(Fp(1 - bx, 2.97, 0.34)[0], Fp(1 - bx, 2.97, 0.34)[1]), fg('#3a2530', Zm), Math.max(0.8, k_ * 0.05));
      b += K('M' + pt(Fp(bx, 2.99, 0.34)[0], Fp(bx, 2.99, 0.34)[1]) + 'L' + pt(Fp(1 - bx, 2.99, 0.34)[0], Fp(1 - bx, 2.99, 0.34)[1]), '#d9a470', 0.5, 0.35);
      if (midB && r() > 0.3) { var pp = Fp(lerp(0.15, 0.85, r()), 2.99, 0.34); b += plant(pp[0], pp[1], k_ * 0.2, 1); }
    }
    /* eave */
    var eaveU = quad(0, H - 0.02, 1, H - 0.1, 0, 0.6);
    var under = [Fp(0, H), Fp(1, H), Fp(1, H - 0.1, 0.6), Fp(0, H - 0.1, 0.6)];
    b += P(poly(under), '#13102f', 'fill-opacity=".92"');
    b += P(poly(quad(0, H - 0.1, 1, H + 0.04, 0.6)), fg('#2b1f3a', Zm));
    if (Zm < 4.5) { var raf = ''; for (q = 0; q <= 10; q++) { var ru = q / 10, r1 = Fp(ru, H - 0.12, 0.6), r2 = Fp(ru, H - 0.02, 0.6); raf += 'M' + pt(r1[0], r1[1]) + 'L' + pt(r2[0], r2[1]); } b += K(raf, '#e8b078', Math.max(0.4, k_ * 0.012), 0.5); }
    /* roof */
    var Eq = function (zu) { return Fp(zu, H + 0.04, 0.6); }, Rq = function (zu) { return Fp(zu, H + 1.15, -1.5); };
    var roofq = [Eq(0), Eq(1), Rq(1), Rq(0)];
    var tilec = fg(mix('#3a3478', '#5a3a70', r() * 0.6), Zm, 0.95);
    b += P(poly(jt(roofq, 0.4)), tilec) + P(poly(roofq), G_RSH);
    var tl = '', nrow = nearB ? 7 : midB ? 4 : 2, nseam = nearB ? Math.floor((Z1 - Z0) / 0.2) : Math.floor((Z1 - Z0) / 0.35);
    for (q = 1; q < nrow; q++) { var f1 = q / nrow, ra = [lerp(Eq(0)[0], Rq(0)[0], f1), lerp(Eq(0)[1], Rq(0)[1], f1)], rb = [lerp(Eq(1)[0], Rq(1)[0], f1), lerp(Eq(1)[1], Rq(1)[1], f1)]; tl += 'M' + pt(ra[0], ra[1]) + 'Q' + pt((ra[0] + rb[0]) / 2, (ra[1] + rb[1]) / 2 + 0.5) + ' ' + pt(rb[0], rb[1]); }
    if (nearB) for (q = 0; q < nrow; q++) for (n = 0; n <= nseam; n++) { var tu = (n + (q % 2) * 0.5) / (nseam + 0.5), f0 = q / nrow, f2 = (q + 1) / nrow; var t1 = [lerp(Eq(tu)[0], Rq(tu)[0], f0), lerp(Eq(tu)[1], Rq(tu)[1], f0)], t2_ = [lerp(Eq(tu)[0], Rq(tu)[0], f2), lerp(Eq(tu)[1], Rq(tu)[1], f2)]; tl += 'M' + pt(t1[0], t1[1]) + 'L' + pt(t2_[0], t2_[1]); }
    b += K(tl, '#0e0c32', nearB ? 0.6 : 0.45, 0.5);
    if (false) { var tl2 = ''; for (q = 1; q < nrow; q++) { var f3 = q / nrow - 0.04, rr_ = [lerp(Eq(0)[0], Rq(0)[0], f3), lerp(Eq(0)[1], Rq(0)[1], f3)], rs_ = [lerp(Eq(1)[0], Rq(1)[0], f3), lerp(Eq(1)[1], Rq(1)[1], f3)]; tl2 += 'M' + pt(rr_[0], rr_[1]) + 'L' + pt(rs_[0], rs_[1]); } b += K(tl2, '#a090e0', 0.5, 0.28); }
    b += K('M' + pt(Eq(0)[0], Eq(0)[1]) + 'L' + pt(Eq(1)[0], Eq(1)[1]), '#ffb468', nearB ? 0.9 : 0.6, 0.55);
    b += K('M' + pt(Rq(0)[0], Rq(0)[1]) + 'L' + pt(Rq(1)[0], Rq(1)[1]), '#b0a0e8', nearB ? 1.1 : 0.7, 0.5);
    if (midB) { var ee = Eq(1), er = Rq(1); b += P('M' + pt(ee[0], ee[1]) + 'L' + pt(er[0], er[1]) + 'L' + pt(er[0] + (s > 0 ? 1 : -1) * k_ * 0.02, er[1] - k_ * 0.1) + 'Z', '#1a1440', 'fill-opacity=".7"'); }
    /* building edge */
    var ea = Fp(1, 0), eb = Fp(1, H + 0.04); b += K('M' + pt(ea[0], ea[1]) + 'L' + pt(eb[0], eb[1]), '#0c0a2c', Math.max(0.6, k_ * 0.03), 0.7);
    /* base props */
    if (nearB) {
      var np2 = 1;
      for (q = 0; q < np2; q++) { var pp2 = Fp(r() > 0.5 ? oa - 0.1 : ob + 0.1 + r() * 0.1, 0, 0.3 + r() * 0.2); b += plant(pp2[0], pp2[1], k_ * (0.3 + r() * 0.12), r() > 0.4); }
      if (r() > 0.7) {
        var bb3 = Fp(ob + 0.14, 0, 0.35), bs = k_ * 0.32;
        b += P('M' + pt(bb3[0] - bs * 0.55, bb3[1]) + 'C' + pt(bb3[0] - bs * 0.7, bb3[1] - bs * 0.6) + ' ' + pt(bb3[0] - bs * 0.62, bb3[1] - bs * 1.1) + ' ' + pt(bb3[0] - bs * 0.5, bb3[1] - bs * 1.2) + 'L' + pt(bb3[0] + bs * 0.5, bb3[1] - bs * 1.2) + 'C' + pt(bb3[0] + bs * 0.62, bb3[1] - bs * 1.1) + ' ' + pt(bb3[0] + bs * 0.7, bb3[1] - bs * 0.6) + ' ' + pt(bb3[0] + bs * 0.55, bb3[1]) + 'Z', fg('#7a5238', Zm));
        b += K('M' + pt(bb3[0] - bs * 0.64, bb3[1] - bs * 0.4) + 'Q' + pt(bb3[0], bb3[1] - bs * 0.32) + ' ' + pt(bb3[0] + bs * 0.64, bb3[1] - bs * 0.4) + 'M' + pt(bb3[0] - bs * 0.62, bb3[1] - bs * 0.85) + 'Q' + pt(bb3[0], bb3[1] - bs * 0.78) + ' ' + pt(bb3[0] + bs * 0.62, bb3[1] - bs * 0.85), '#2a1a22', Math.max(0.5, bs * 0.05), 0.8);
        b += K('M' + pt(bb3[0] - bs * 0.45, bb3[1] - bs * 1.1) + 'L' + pt(bb3[0] - bs * 0.5, bb3[1] - bs * 0.1), '#ffc27a', 0.6, 0.5);
      }
    }
    return b;
  }
  var hazeFar = false, hazeMid = false;
  for (i = 0; i < BL.length; i++) {
    if (!hazeFar && BL[i][1] < 9) { o += P(blob(372, 108, 120, 44, r, { n: 9, irr: 0.04 }), c.rg('hf', 372, 108, 120, [[0, '#ffb066', 0.6], [0.5, '#e8805e', 0.25], [1, '#c0609a', 0]])); hazeFar = true; }
    if (!hazeMid && BL[i][1] < 5) { o += P(blob(352, 112, 100, 56, r, { n: 9, irr: 0.04 }), c.rg('hm', 352, 112, 100, [[0, '#ff9a58', 0.26], [0.6, '#b0609e', 0.1], [1, '#8a5f95', 0]])); hazeMid = true; }
    if (BL[i][1] === 17.0 - 2.4 && false) continue;
    o += bld(BL[i][0], BL[i][1], BL[i][2]);
  }
  /* end building across the street (the corner) */
  (function () {
    var Z = 17.6, A1 = pj(-W - 0.5, 0, Z), A2 = pj(0.2, 0, Z), A3 = pj(0.2, 4.2, Z), A4 = pj(-W - 0.5, 4.2, Z), t = '';
    t += P(poly([A1, A2, A3, A4]), '#8a5f98') + P(poly([A1, A2, A3, A4]), G_WSH);
    t += P(poly([pj(-W - 0.7, 3.5, Z), pj(0.4, 3.5, Z), pj(0.1, 4.9, Z), pj(-W - 0.4, 4.9, Z)]), '#6a4e92');
    var d1 = pj(-1.4, 0, Z), d2 = pj(-0.6, 1.9, Z); t += P(poly([d1, [d2[0], d1[1]], d2, [d1[0], d2[1]]]), '#ffc068');
    var w1 = pj(-W, 2.3, Z), w2 = pj(-1.2, 3.1, Z); t += P(poly([w1, [w2[0], w1[1]], w2, [w1[0], w2[1]]]), '#ffd078');
    o += t;
  })();
  /* far lanterns' bloom inside the haze, then near light on walls */
  /* ---------- light patches on walls and ground below lanterns ---------- */
  var lp = '';
  LT.sort(function (a, b) { return b.Z - a.Z; });
  for (i = 0; i < LT.length; i++) {
    var L2 = LT[i], fs = FF / L2.Z;
    for (j = -1; j <= 1; j += 2) {
      var dW = Math.abs(L2.X - j * W); if (dW > 1.7 || L2.Z > 9.5) continue;
      var wp = pj(j * W, L2.Y, L2.Z), wr = 1.5 * fs;
      lp += U('gl', wp[0], wp[1], wr / 100 * 0.45, wr / 100, 'opacity="' + F2(0.72 * (1 - dW / 1.7)) + '"');
    }
    var gp2 = pj(L2.X, 0, L2.Z), gr_ = 1.6 * fs;
    if (L2.Z < 10) lp += U('gl', gp2[0], gp2[1], gr_ / 100, gr_ / 100 * clamp(CAM / L2.Z * 1.0, 0.1, 0.5), 'opacity="' + F2(0.26 * clamp(1.4 - L2.Z / 14, 0.3, 1)) + '"');
  }
  for (i = 0; i < wlit.length; i++) { var wl = wlit[i], wr2 = wl[2] * 2.6; lp += U('gl', wl[0], wl[1], wr2 / 100 * 0.7, wr2 / 100, 'opacity=".5"'); }
  o += lp;

  /* ---------- lantern strings, lanterns, bloom ---------- */
  var cords = '', lants = '', blooms = '';
  for (ci = 0; ci < CORDS.length; ci++) {
    var cpts = CORDS[ci].map(function (q) { return pj(q.X, q.Y, q.Z); });
    var cwid = Math.max(0.5, 0.9 * 3 / cd[ci][0]);
    cords += K(sm(cpts), fg('#2e1c26', cd[ci][0]), cwid, 0.95);
    cords += K(sm(cpts.map(function (q) { return [q[0], q[1] - 0.6]; })), '#ffb878', cwid * 0.35, 0.4);
  }
  /* far to near lanterns, with blooms first */
  for (i = 0; i < LT.length; i++) {
    var L3 = LT[i], sp = pj(L3.X, L3.Y, L3.Z), px_ = L3.h * FF / L3.Z, bl = px_ * 2.7;
    blooms += U('gl', sp[0], sp[1], bl / 100, bl / 100, 'opacity=".75"');
  }
  o += cords + blooms;
  for (i = 0; i < LT.length; i++) {
    var L4 = LT[i], sp2 = pj(L4.X, L4.Y, L4.Z), px2 = L4.h * FF / L4.Z, scl = px2 / 100, fgL = clamp((L4.Z - 3) / 14, 0, 1) * 0.5;
    var ex = 'transform="translate(' + pt(sp2[0], sp2[1]) + ') rotate(' + F((r() - 0.5) * 6) + ') scale(' + F2(scl) + ')"';
    lants += '<use href="#' + u + L4.k + '" ' + ex + (fgL > 0.05 ? ' opacity="' + F2(1 - fgL * 0.25) + '"' : '') + '/>';
    if (px2 > 12) { var core = px2 * 1.1; lants += U('gl', sp2[0], sp2[1], core / 100, core / 100, 'opacity=".55"'); }
  }
  o += lants;
  /* door lanterns on brackets */
  var dl = '';
  var dpos = [[-1, 3.0], [1, 3.9], [-1, 6.4], [1, 6.2], [-1, 9.2], [1, 8.6], [-1, 12.0], [1, 11.0]];
  for (i = 0; i < dpos.length; i++) {
    var dd = dpos[i], s_ = dd[0], dp = pj(s_ * (W - 0.45), 2.15, dd[1]), dwall = pj(s_ * W, 2.35, dd[1]), dsz = 0.42 * FF / dd[1];
    dl += K('M' + pt(dwall[0], dwall[1]) + 'Q' + pt((dwall[0] + dp[0]) / 2, dwall[1] - dsz * 0.1) + ' ' + pt(dp[0], dp[1] - dsz * 0.62), '#2a1a22', Math.max(0.5, dsz * 0.05), 0.95);
    dl += U('gl', dp[0], dp[1], dsz * 3.2 / 100, dsz * 3.2 / 100, 'opacity=".8"');
    dl += '<use href="#' + u + (i % 2 ? 'la' : 'lr') + '" transform="translate(' + pt(dp[0], dp[1]) + ') scale(' + F2(dsz / 100) + ')"/>';
    var dg = pj(s_ * (W - 0.9), 0, dd[1]), dgr = 1.6 * FF / dd[1];
    dl += U('gl', dg[0], dg[1], dgr / 100, dgr / 100 * clamp(CAM / dd[1], 0.1, 0.5), 'opacity=".5"');
  }
  o += dl;

  /* ---------- foreground: stone step with the hand-held lantern ---------- */
  PR = 1;
  var fgr = '';
  var bench = [[236, 241], [248, 227], [412, 225], [434, 240]];
  fgr += P(sm([[214, 262], [224, 247], [236, 241]]) + 'L434,240' + cont(sm([[434, 240], [446, 250], [452, 264]])) + 'Z', c.lg('bf', 0, 240, 0, 262, [[0, '#4a4278'], [0.5, '#2c2858'], [1, '#1a1840']]));
  fgr += P(sm([[236, 241], [244, 231], [256, 226], [335, 224], [412, 225], [426, 231], [434, 240]], false) + 'Q335,247 236,241Z', c.lg('bt', 0, 224, 0, 244, [[0, '#6a5e9c'], [0.5, '#a58a9c'], [1, '#d09a7c']]));
  fgr += K('M244,231L256,226L335,224L412,225L426,231', '#d8c8ff', 0.8, 0.5);
  fgr += K('M236,241Q335,247 434,240', '#ffd8a0', 1.1, 0.8);
  fgr += P('M238,242Q335,248 432,241L436,246Q335,254 236,247Z', '#f0b888', 'fill-opacity=".4"');
  for (i = 0; i < 3; i++) { var bxj = 262 + i * 70 + r() * 14; fgr += K('M' + pt(bxj, 247 + r()) + 'Q' + pt(bxj + 3, 254) + ' ' + pt(bxj - 1, 262), '#0e0c30', 1, 0.6); }
  fgr += K('M300,226L296,238M372,225L378,240', '#2a2450', 0.9, 0.5);
  for (i = 0; i < 12; i++) fgr += P(blob(244 + r() * 184, 247 + r() * 13, 1 + r() * 4, 0.7 + r() * 1.2, r, { n: 5 }), r() > 0.5 ? '#12103a' : '#8a82c0', 'fill-opacity="' + F2(0.18 + r() * 0.2) + '"');
  fgr += P(blob(262, 244, 8, 2.4, r, { n: 6 }), '#3a6a58', 'fill-opacity=".6"') + P(blob(402, 244, 6, 2, r, { n: 6 }), '#3a6a58', 'fill-opacity=".55"');
  /* pool of light on the stone */
  fgr += P(blob(338, 234, 64, 9, r, { n: 9, irr: 0.04 }), c.rg('pl', 338, 234, 64, [[0, '#ffe2a0', 0.95], [0.3, '#ffb050', 0.55], [1, '#ff9040', 0]]));
  fgr += P(blob(338, 228, 56, 9, r, { n: 9, irr: 0.04 }), '#ffd890', 'fill-opacity=".35"');
  /* the hand lantern: bloom, handle, body */
  var hx_ = 338, hy_ = 207;
  fgr += U('gl', hx_, hy_, 1.05, 1.05, 'opacity=".95"');
  fgr += K('M' + pt(hx_ - 15, hy_ - 21) + 'C' + pt(hx_ - 20, hy_ - 52) + ' ' + pt(hx_ + 20, hy_ - 52) + ' ' + pt(hx_ + 15, hy_ - 21), '#4a2e22', 2.4, 1);
  fgr += K('M' + pt(hx_ - 15, hy_ - 21) + 'C' + pt(hx_ - 19, hy_ - 49) + ' ' + pt(hx_ + 18, hy_ - 50) + ' ' + pt(hx_ + 14, hy_ - 22), '#d09a62', 0.9, 0.8);
  for (i = 0; i < 4; i++) { var hbx = hx_ - 9 + i * 6; fgr += K('M' + pt(hbx, hy_ - 44 + Math.abs(i - 1.5) * 4) + 'l1.2,2.4', '#2a1a14', 0.8, 0.8); }
  fgr += '<use href="#' + u + 'hl" transform="translate(' + pt(hx_, hy_) + ') scale(0.4)"/>';
  fgr += P(blob(hx_, hy_ + 2, 9, 13, r, { n: 7, irr: 0.04 }), c.rg('hc', hx_, hy_ + 2, 13, [[0, '#fffbe0', 0.95], [0.5, '#ffe7a0', 0.5], [1, '#ffd070', 0]]));
  for (i = 0; i < 5; i++) fgr += K('M' + pt(hx_ - 18 + r() * 36, hy_ - 12 + r() * 24) + 'l' + pt((r() - 0.5) * 8, (r() - 0.5) * 4), '#8a2a1c', 0.5, 0.35);
  fgr += P(blob(hx_ + 2, 241, 20, 3, r, { n: 7 }), '#2a1c34', 'fill-opacity=".28"');
  /* pot plants framing the left, jar on the right */
  fgr += plant(196, 262, 26, 1) + plant(212, 258, 15, 0);
  fgr += P('M452,262C440,258 436,240 440,230C442,226 448,223 460,222C472,223 478,226 480,230C484,240 480,258 468,262Z', c.lg('jr', 436, 0, 484, 0, [[0, '#2a2a5a'], [0.5, '#5a4a8a'], [0.8, '#c08a78'], [1, '#e8a878']]));
  fgr += P('M440,230C442,224 450,221 460,220C470,221 478,224 480,230C474,227 466,226 460,226C452,226 446,227 440,230Z', '#6a5a98') + K('M441,229C446,226 452,225 460,225', '#ffd6a0', 0.8, 0.6);
  fgr += K('M444,246C452,249 468,249 478,245', '#20204a', 1.1, 0.55) + K('M474,232C478,240 476,250 470,258', '#ffc27a', 1, 0.5);
  o += fgr;

  PR = 0;
  /* ---------- motes ---------- */
  var mo = '', mb = '';
  for (i = 0; i < 34; i++) {
    var mx = 190 + r() * 270, my = 14 + r() * 200, ms = 0.7 + r() * 1.6;
    if (r() > 0.55) { mx = 300 + (r() - 0.5) * 150; my = 60 + r() * 140; }
    mo += U('mt', mx, my, ms, ms, 'opacity="' + F2(0.5 + r() * 0.5) + '"');
  }
  for (i = 0; i < 5; i++) { var bs2 = 4 + r() * 6; mb += U('mt', 200 + r() * 250, 140 + r() * 100, bs2, bs2, 'opacity="' + F2(0.3 + r() * 0.3) + '"'); }
  o += mo + '<g filter="url(#' + u + 'mf)">' + mb + '</g>';
  /* edge vignette (blue shadow at the corners) */
  o += P('M0,0L640,0L640,256L0,256Z M130,12C160,4 480,4 510,12C536,60 536,200 510,246C480,254 160,254 130,246C106,200 106,60 130,12Z', c.rg('vg', 320, 130, 360, [[0.55, '#0c0a2a', 0.5], [1, '#0c0a2a', 0.5]]), 'fill-rule="evenodd" fill-opacity="0"');
  o += P('M-20,-20L660,-20L660,276L-20,276Z', c.rg('vg2', 320, 118, 380, [[0, '#0c0a2a', 0], [0.62, '#0c0a2a', 0], [1, '#0c0a2a', 0.5]]));

  return wrap(c, o, dispF(u + 'cd', '0.02 0.05', 5, 3) + blurF(u + 'hb', 0.9) + blurF(u + 'rb', 1.3) + blurF(u + 'mf', 1.6));
}

var mine = { 15: s15 };
A.scene = function (n) { return mine[n] ? mine[n]('x4c4' + (++cc) + '_') : base(n); };
})();
