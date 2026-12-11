/* QUIZ1 art redraw round 3, file A: scene 1 (Mist on the Meadow) and scene 13 (The Golden Field). Overrides art.js. */
(function () {
'use strict';
var A = window.QUIZ_ART; if (!A) return;
var base = A.scene, cc = 0;

function RNG(seed) { var a = (seed * 2654435761) >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function F(n) { return Math.round(n * 10) / 10; }
function F2(n) { return Math.round(n * 100) / 100; }
function pt(x, y) { return F(x) + ',' + F(y); }
function pa(a) { return pt(a[0], a[1]); }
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
  c.n = 0; c.id = function () { return 'q' + (++c.n); };
  return c;
}
function U(c, id, x, y, ang, sx, sy, fill) {
  return '<use href="#' + c.u + id + '" transform="translate(' + pt(x, y) + ')' + (ang ? ' rotate(' + F(ang * 57.296) + ')' : '') + ' scale(' + F2(sx) + (sy == null ? '' : ',' + F2(sy)) + ')"' + (fill ? ' fill="' + fill + '"' : '') + '/>';
}
function glow(c, x, y, rad, col, a) { return P(blob(x, y, rad, rad, c.r, { n: 8, irr: 0.03 }), c.rg(c.id(), x, y, rad, [[0, col, a], [0.4, col, a * 0.38], [1, col, 0]])); }
function wrap(c, body, filters) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice"><defs>' + c.defs.join('') + filters + '</defs>' + body + '</svg>';
}
function blurF(id, sd) { return '<filter id="' + id + '" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="' + sd + '"/></filter>'; }
var STAR = 'M0,-1C0.1,-0.15 0.15,-0.1 1,0C0.15,0.1 0.1,0.15 0,1C-0.1,0.15 -0.15,0.1 -1,0C-0.15,-0.1 -0.1,-0.15 0,-1Z';
function yAt(pts, x) { for (var i = 0; i < pts.length - 1; i++) if (x <= pts[i + 1][0]) { var t = (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]); return lerp(pts[i][1], pts[i + 1][1], Math.max(0, t)); } return pts[pts.length - 1][1]; }
function hillPath(pts, bot) { return sm(pts) + 'L' + pt(pts[pts.length - 1][0], bot) + 'L' + pt(pts[0][0], bot) + 'Z'; }
function ridge(r, base, a1, a2) {
  var p1 = r() * 6.28, p2 = r() * 6.28, f1 = 0.006 + r() * 0.004, f2 = 0.018 + r() * 0.008, pts = [], x;
  for (x = -30; x <= 670; x += 35) pts.push([x, base + a1 * Math.sin(x * f1 + p1) + a2 * Math.sin(x * f2 + p2)]);
  return pts;
}
function beadDef(c) {
  var r = c.r;
  c.defs.push('<g id="' + c.u + 'bd">' + P(blob(-0.5, 0.7, 1.5, 0.8, r, { n: 5, irr: 0.05 }), '#3b5a62', 'opacity=".35"') + P(blob(0, 0, 1.5, 1.25, r, { n: 6, irr: 0.04 }), '#f4fbff', 'fill-opacity=".5" stroke="#ffffff" stroke-opacity=".9" stroke-width=".22"') + P(blob(0.45, -0.45, 0.38, 0.3, r, { n: 4 }), '#ffffff') + '</g>');
}
function bead(c, x, y, s) { return '<use href="#' + c.u + 'bd" transform="translate(' + pt(x, y) + ') scale(' + F2(s) + ')"/>'; }
function spark(c, x, y, s, col) { return '<use href="#' + c.u + 'st" transform="translate(' + pt(x, y) + ') scale(' + F2(s) + ')" fill="' + (col || '#ffffff') + '"/>'; }
function bladeDefs(c, hi) {
  for (var i = 0; i < 6; i++) { var ln = (i - 2.5) * 5; c.defs.push('<g id="' + c.u + 'gb' + i + '"><path d="M-2.2,0Q' + F(ln * 0.35 - 0.8) + ',-22 ' + F(ln) + ',-40Q' + F(ln * 0.55 + 1.4) + ',-20 2.2,0Z"/>' + K('M' + pt(ln, -40) + 'Q' + pt(ln * 0.55 + 0.7, -26) + ' ' + pt(ln * 0.3 + 0.8, -16), hi, 0.7, 0.55) + '</g>'); }
}
function blade(c, x, y, h, col, mir) { return U(c, 'gb' + Math.floor(c.r() * 6), x, y, (c.r() - 0.5) * 0.22, (mir ? -1 : 1) * h / 40, h / 40, col); }

/* a soft rounded tree: short trunk, dome of clumps with sky gaps, light rim toward the sun */
function tree(c, x, yb, h, o) {
  var r = c.r, D = '', i, w = h * (o.simple ? 0.64 : 0.5), lean = o.lean || 0, sgn = o.sun > x ? 1 : -1, n = o.n || 8, cl = [], ccx = x + lean, ccy = yb - h * (o.simple ? 0.5 : 0.66), ca = r() * 6.28;
  D += P('M' + pt(x - h * 0.03, yb) + 'Q' + pt(x + lean * 0.3 - h * 0.018, yb - h * 0.3) + ' ' + pt(ccx - h * 0.02, ccy + h * 0.1) + 'L' + pt(ccx + h * 0.02, ccy + h * 0.1) + 'Q' + pt(x + lean * 0.3 + h * 0.022, yb - h * 0.3) + ' ' + pt(x + h * 0.03, yb) + 'Z', o.trunk);
  for (i = 0; i < n; i++) {
    var a = ca + i * 2.4, rad = Math.sqrt((i + 0.6) / n), rx = w * (0.26 + r() * 0.12);
    cl.push([ccx + Math.cos(a) * rad * w * 0.78, ccy + Math.sin(a) * rad * h * 0.3, rx, rx * (0.72 + r() * 0.14)]);
  }
  cl.sort(function (p, q) { return p[1] - q[1]; });
  for (i = 0; i < n; i++) D += P(blob(cl[i][0], cl[i][1], cl[i][2], cl[i][3], r, { n: 5, irr: 0.16 }), o.body, o.op ? 'opacity="' + o.op + '"' : null);
  if (!o.simple) for (i = 0; i < n; i++) D += P(blob(cl[i][0] - sgn * cl[i][2] * 0.2, cl[i][1] + cl[i][3] * 0.4, cl[i][2] * 0.75, cl[i][3] * 0.45, r, { n: 5, irr: 0.18 }), o.dark || o.trunk, 'opacity=".26"');
  for (i = 1; i < n - 1 && !o.simple; i += 3) D += P(blob(cl[i][0] + cl[i][2] * 0.3, cl[i][1] + cl[i][3] * 0.1, cl[i][2] * 0.26, cl[i][3] * 0.22, r, { n: 5, irr: 0.2 }), o.gap, 'opacity=".7"');
  for (i = 0; i < Math.min(n, o.simple ? 2 : 4); i++) D += P(blob(cl[i][0] + sgn * cl[i][2] * 0.4, cl[i][1] - cl[i][3] * 0.6, cl[i][2] * 0.55, cl[i][3] * 0.26, r, { n: 5, irr: 0.18 }), o.lit, 'opacity="' + (o.litOp || 0.55) + '"');
  return D;
}

/* =================== SCENE 1 : MIST ON THE MEADOW =================== */
function mistBand(c, x, y, w, h, op, col) {
  var r = c.r, top = [], bot = [], n = 7, i;
  for (i = 0; i < n; i++) { var t = i / (n - 1); top.push([x - w + 2 * w * t, y - h * (0.35 + 0.65 * Math.sin(Math.PI * t) * (0.6 + 0.5 * r()))]); }
  for (i = n - 2; i > 0; i--) { var t2 = i / (n - 1); bot.push([x - w + 2 * w * t2, y + h * 0.45 * (0.5 + 0.5 * Math.sin(Math.PI * t2)) * (0.7 + 0.5 * r())]); }
  return P(sm(top.concat(bot), true), c.bg(c.id(), 0, 0, 0, 1, [[0, col, 0], [0.45, col, op], [1, col, 0]]));
}
function petal(c, id, len, wid) {
  c.defs.push('<path id="' + c.u + id + '" d="M0,0C' + F(wid) + ',' + F(-len * 0.3) + ' ' + F(wid * 0.8) + ',' + F(-len * 0.9) + ' 0,' + F(-len) + 'C' + F(-wid * 0.8) + ',' + F(-len * 0.9) + ' ' + F(-wid) + ',' + F(-len * 0.3) + ' 0,0Z"/>');
}
function flowerDefs(c) {
  var r = c.r, i, g, d;
  petal(c, 'pd', 9, 2.6); petal(c, 'pc', 9, 3.6); petal(c, 'pb', 6.5, 3.2);
  g = c.bg('dpg', 0, 1, 0, 0, [[0, '#f0d6e0'], [0.5, '#ffffff'], [1, '#ffeef4']]);
  d = '';
  for (i = 0; i < 13; i++) { var a = i / 13 * 6.2832; d += U(c, 'pd', 0, 0, a, 1, 1, g) + K('M' + pt(Math.sin(a) * 1.5, -Math.cos(a) * 1.5) + 'L' + pt(Math.sin(a) * 7.6, -Math.cos(a) * 7.6), '#d9b8c8', 0.3, 0.6); }
  d += P(blob(0, 0, 2.7, 2.7, r, { n: 6, irr: 0.06 }), c.og('dcg', 0.4, 0.35, 0.8, [[0, '#fff0a0'], [0.6, '#f2bd3a'], [1, '#c98720']])) + K('M-1.6,-1.2Q0,-2.6 1.4,-1.6', '#fffbd0', 0.5, 0.9);
  c.defs.push('<g id="' + c.u + 'dz">' + d + '</g>');
  g = c.bg('cpg', 0, 1, 0, 0, [[0, '#e8528a'], [0.5, '#f69ab8'], [1, '#ffd9e6']]);
  d = '';
  for (i = 0; i < 8; i++) { var a2 = i / 8 * 6.2832 + 0.2; d += U(c, 'pc', 0, 0, a2, 1, 1, g) + K('M' + pt(Math.sin(a2) * 1.5, -Math.cos(a2) * 1.5) + 'L' + pt(Math.sin(a2) * 7.8, -Math.cos(a2) * 7.8), '#c24478', 0.3, 0.5); }
  d += P(blob(0, 0, 2.2, 2.2, r, { n: 6, irr: 0.06 }), '#f6c23a') + P(blob(-0.5, -0.6, 0.9, 0.7, r, { n: 4 }), '#fff3b0');
  c.defs.push('<g id="' + c.u + 'cs">' + d + '</g>');
  g = c.bg('bpg', 0, 1, 0, 0, [[0, '#e0a010'], [0.6, '#f9cf3a'], [1, '#fff3a0']]);
  d = '';
  for (i = 0; i < 5; i++) d += U(c, 'pb', 0, 0, i * 1.2566, 1, 1, g);
  d += P(blob(0, 0, 1.6, 1.6, r, { n: 5, irr: 0.06 }), '#e29a1a') + K('M-3,-4Q-1,-6.4 1.4,-5.8', '#ffffff', 0.5, 0.7);
  c.defs.push('<g id="' + c.u + 'bt">' + d + '</g>');
  c.defs.push('<path id="' + c.u + 'bell" d="M0,0C-1,-1.4 -3.8,-1.8 -4.4,-6C-4.6,-8.6 -2.6,-9.8 0,-9.8C2.6,-9.8 4.6,-8.6 4.4,-6C3.8,-1.8 1,-1.4 0,0Z"/>');
}
function flowerPlant(c, x, yb, h, lean, kind, s, tilt) {
  var r = c.r, D = '', tx = x + lean, ty = yb - h, i;
  var mid = [x + lean * 0.2 + 1.6, yb - h * 0.55];
  D += K('M' + pt(x, yb) + 'Q' + pt(mid[0], mid[1]) + ' ' + pt(tx, ty), '#2f5e56', 1.5 * s, 0.95) + K('M' + pt(x + 0.7, yb) + 'Q' + pt(mid[0] + 0.7, mid[1]) + ' ' + pt(tx + 0.5, ty), '#bfe0c4', 0.5 * s, 0.8);
  for (i = 0; i < 2; i++) { var ly = yb - h * (0.18 + i * 0.22), sd = i ? 1 : -1, lx = x + lean * (0.18 + i * 0.2); D += P('M' + pt(lx, ly) + 'Q' + pt(lx + sd * 9 * s, ly - 8 * s) + ' ' + pt(lx + sd * 16 * s, ly - 5 * s) + 'Q' + pt(lx + sd * 9 * s, ly - 3 * s) + ' ' + pt(lx, ly) + 'Z', '#3f7a66') + K('M' + pt(lx, ly) + 'Q' + pt(lx + sd * 9 * s, ly - 6.4 * s) + ' ' + pt(lx + sd * 15 * s, ly - 5 * s), '#f4e4e8', 0.5, 0.8); }
  if (kind === 'bell') {
    for (i = 0; i < 3; i++) {
      var t = 0.45 + i * 0.25, bx = lerp(x, tx, t) + 1, by = lerp(yb, ty, t) + 2;
      D += K('M' + pt(bx, by) + 'q' + pt(2 * (i % 2 ? -1 : 1), 2.4), '#2f5e56', 0.6, 0.9) + U(c, 'bell', bx + 2 * (i % 2 ? -1 : 1), by + 2.4, (i % 2 ? 0.2 : -0.2), 0.8 * s, 0.8 * s, c.bg(c.id(), 0, 0, 0, 1, [[0, '#d8dcf4'], [0.5, '#a9b4e6'], [1, '#7f86cc']]));
      D += K('M' + pt(bx - 1.6, by - 5.8) + 'q' + pt(-0.4, 2.4), '#ffffff', 0.5, 0.8);
    }
    return D;
  }
  D += glow(c, tx, ty, 11 * s, '#fff4f4', 0.5);
  D += U(c, kind, tx, ty, (r() - 0.5) * 0.5, 0.95 * s, 0.95 * s * (tilt || 1));
  return D;
}
function plume(c, x, yb, h, lean) {
  var r = c.r, tx = x + lean, ty = yb - h, D = '', i, f = '', hi = '';
  D += K('M' + pt(x, yb) + 'Q' + pt(x + lean * 0.2, yb - h * 0.55) + ' ' + pt(tx, ty), '#4f7a6a', 1.1, 0.95);
  for (i = 0; i < 16; i++) { var t = i / 15, px = lerp(tx - lean * 0.03, tx, t), py = ty + t * 12, sd = i % 2 ? 1 : -1, ln = 3.2 * (1 - t * 0.5) + r() * 1.2; f += 'M' + pt(px, py) + 'L' + pt(px + sd * ln, py - ln * 1.1); hi += 'M' + pt(px + sd * ln * 0.7, py - ln * 0.8) + 'l' + pt(sd * 0.6, -0.8); }
  return D + K(f, '#8aa89a', 0.7, 0.9) + K(hi, '#ffdfe6', 0.8, 0.9);
}

function s1(u) {
  var c = Ctx(u, 1013), r = c.r, o = '', i, j, k, SX = 330, SY = 118;
  c.defs.push('<path id="' + u + 'st" d="' + place(STAR, 0, 0, 0, 10) + '"/>');
  bladeDefs(c, '#ffe0e4'); flowerDefs(c); beadDef(c);
  /* sky: silver at the top, pink, cream at the horizon */
  o += '<rect width="640" height="256" fill="' + c.lg('sk', 0, 0, 0, 140, [[0, '#b7c1e0'], [0.3, '#d9c4dc'], [0.6, '#f6cdd0'], [0.85, '#ffe3d2'], [1, '#fff0de']]) + '"/>';
  o += glow(c, SX, SY, 380, '#ffb8c4', 0.45) + glow(c, SX, SY, 300, '#fff0dc', 0.95);
  /* pale rays */
  var rays = '', rgr = c.rg('ry', SX, SY, 280, [[0, '#fffbe8', 0.55], [0.5, '#ffe4e0', 0.18], [1, '#ffe4e0', 0]]);
  for (i = 0; i < 13; i++) {
    var ra = -Math.PI + 0.12 + i / 12 * (Math.PI - 0.24) + (r() - 0.5) * 0.08, rw = 0.018 + r() * 0.04, RL = 280;
    rays += P('M' + pt(SX, SY) + 'L' + pt(SX + Math.cos(ra - rw) * RL, SY + Math.sin(ra - rw) * RL) + 'L' + pt(SX + Math.cos(ra + rw) * RL, SY + Math.sin(ra + rw) * RL) + 'Z', rgr, 'opacity="' + F2(0.4 + r() * 0.5) + '"');
  }
  o += '<g filter="url(#' + u + 'rb)">' + rays + '</g>';
  /* thin dawn clouds lit from below */
  var cgr = c.bg('cg', 0, 0, 0, 1, [[0, '#c9bfe0', 0.9], [0.5, '#f2bccb', 0.9], [1, '#ffe2d0', 0.9]]);
  var cls = [[150, 40, 100, 5], [250, 62, 80, 4], [470, 36, 110, 6], [560, 66, 80, 4], [380, 22, 70, 3], [60, 70, 80, 4]];
  for (i = 0; i < cls.length; i++) {
    var cl = cls[i], top = [], bot = [], n = 7, q;
    for (q = 0; q < n; q++) { var t = q / (n - 1); top.push([cl[0] - cl[2] + 2 * cl[2] * t, cl[1] - cl[3] * Math.sin(Math.PI * t) * (0.5 + r() * 0.8)]); }
    for (q = n - 2; q > 0; q--) { var t2 = q / (n - 1); bot.push([cl[0] - cl[2] + 2 * cl[2] * t2, cl[1] + cl[3] * 0.3 * Math.sin(Math.PI * t2)]); }
    o += P(sm(top.concat(bot), true), cgr, 'opacity=".8"') + K(sm(bot.slice().reverse()), '#fff4ea', 0.9, 0.7);
  }
  /* the sun, half behind the far ridge */
  o += glow(c, SX, SY, 90, '#fff6e6', 0.9);
  o += P(blob(SX, SY, 27, 27, r, { n: 10, irr: 0.01 }), c.rg('sd', SX, SY, 27, [[0, '#fffdf2'], [0.6, '#ffeed2'], [1, '#ffd2cc']]));
  o += K(blob(SX, SY, 46, 46, r, { n: 10, irr: 0.01 }), '#ffffff', 5, 0.18) + K(blob(SX, SY, 62, 62, r, { n: 10, irr: 0.01 }), '#ffe8e8', 3, 0.12);
  /* far hills with soft trees and mist, one blurred group */
  var R0 = ridge(r, 131, 5, 3), R1 = ridge(r, 144, 9, 4), R2 = ridge(r, 160, 10, 4), R3 = ridge(r, 180, 11, 4);
  var fa = '';
  fa += P(hillPath(R0, 200), c.lg('h0', 0, 120, 0, 175, [[0, '#e6c8d8'], [0.5, '#f1d6dc'], [1, '#fbe6e0']]));
  fa += tree(c, 108, yAt(R0, 108) + 1, 24, { trunk: '#d4bcd0', body: '#d9c2d8', gap: '#f4dce0', lit: '#f9e4e6', simple: 1, sun: SX, n: 4, op: 0.9 });
  fa += tree(c, 548, yAt(R0, 548) + 1, 28, { trunk: '#d4bcd0', body: '#d9c2d8', gap: '#f4dce0', lit: '#f9e4e6', simple: 1, sun: SX, n: 4, op: 0.9 });
  //fa += tree(c, 450, yAt(R0, 450) + 1, 17, { trunk: '#d4bcd0', body: '#dcc6da', gap: '#f4dce0', lit: '#fbe8e8', simple: 1, sun: SX, n: 4, op: 0.9 });
  fa += mistBand(c, 330, 140, 420, 12, 0.9, '#fff3f0');
  fa += P(hillPath(R1, 210), c.lg('h1', 0, 132, 0, 190, [[0, '#cdb9d4'], [0.5, '#e3cbd6'], [1, '#f5dcdc']]));
  fa += tree(c, 190, yAt(R1, 190) + 1, 36, { trunk: '#bfaecc', body: '#bcb8d8', gap: '#ecd2d8', lit: '#f6dede', simple: 1, sun: SX, n: 5, op: 0.92 });
  fa += tree(c, 238, yAt(R1, 238) + 1, 26, { trunk: '#bfaecc', body: '#c0bcda', gap: '#ecd2d8', lit: '#f6dede', simple: 1, sun: SX, n: 4, op: 0.92 });
  fa += tree(c, 484, yAt(R1, 484) + 1, 38, { trunk: '#bfaecc', body: '#bcb8d8', gap: '#ecd2d8', lit: '#f6dede', simple: 1, sun: SX, n: 5, op: 0.92 });
  fa += tree(c, 40, yAt(R1, 40) + 1, 40, { trunk: '#bfaecc', body: '#bcb8d8', gap: '#ecd2d8', lit: '#f6dede', simple: 1, sun: SX, n: 5, op: 0.92 });
  fa += K(sm(R1), c.lg('rm1', 80, 0, 580, 0, [[0, '#ffd8d8', 0], [0.5, '#ffe4dc', 0.9], [1, '#ffd8d8', 0]]), 1.4, 0.9);
  fa += glow(c, SX, 150, 140, '#ffc4cc', 0.45) + mistBand(c, 300, 158, 330, 11, 0.8, '#ffd9d8') + P(blob(330, 152, 380, 7, r, { n: 9 }), '#fff2ee', 'opacity=".6"');
  o += '<g filter="url(#' + u + 'fa)">' + fa + '</g>';
  /* middle hills */
  var fb = '';
  fb += P(hillPath(R2, 220), c.lg('h2', 0, 146, 0, 200, [[0, '#97a8c4'], [0.5, '#b0bcc8'], [1, '#d4d2d0']]));
  fb += K(sm(R2), c.lg('rm2', 100, 0, 560, 0, [[0, '#fff0e8', 0], [0.5, '#fff0e8', 0.85], [1, '#fff0e8', 0]]), 1.4, 0.9);
  fb += tree(c, 300, yAt(R2, 300) + 1, 30, { trunk: '#94a4b6', body: '#a4b8cc', gap: '#d8d2d4', lit: '#f2dcdc', simple: 1, sun: SX, n: 5, op: 0.95 });
  fb += tree(c, 360, yAt(R2, 360) + 1, 20, { trunk: '#94a4b6', body: '#aabccf', gap: '#d8d2d4', lit: '#f2dcdc', simple: 1, sun: SX, n: 4, op: 0.95 });
  fb += tree(c, 420, yAt(R2, 420) + 1, 34, { trunk: '#94a4b6', body: '#a4b8cc', gap: '#d8d2d4', lit: '#f2dcdc', simple: 1, sun: SX, n: 5, op: 0.95 });
  fb += tree(c, 145, yAt(R2, 145) + 1, 44, { trunk: '#8c9eb0', body: '#9eb2ca', gap: '#d4d0d2', lit: '#f2dcdc', simple: 1, sun: SX, n: 6, op: 0.95 });
  fb += tree(c, 575, yAt(R2, 575) + 1, 40, { trunk: '#8c9eb0', body: '#9eb2ca', gap: '#d4d0d2', lit: '#f2dcdc', simple: 1, sun: SX, n: 6, op: 0.95 });
  fb += mistBand(c, 300, 172, 400, 12, 0.6, '#fff1ee');
  o += '<g filter="url(#' + u + 'fb)">' + fb + '</g>';
  var shf = '';
  for (i = 0; i < 6; i++) { var sa5 = -0.8 + i * 0.32 + (r() - 0.5) * 0.1, sw = 5 + r() * 9; shf += P('M' + pt(SX - 3, SY + 22) + 'L' + pt(SX + Math.sin(sa5) * 230 - sw, SY + 22 + Math.cos(sa5) * 160) + 'L' + pt(SX + Math.sin(sa5) * 230 + sw, SY + 22 + Math.cos(sa5) * 160) + 'L' + pt(SX + 3, SY + 22) + 'Z', c.bg(c.id(), 0, 0, 0, 1, [[0, '#fffbf0', 0.2], [1, '#fffbf0', 0]])); }
  o += shf;
  /* nearer hill with bigger trees (no blur) */
  o += P(hillPath(R3, 236), c.lg('h3', 0, 160, 0, 226, [[0, '#7fa59c'], [0.4, '#98b8a0'], [1, '#bccca4']]));
  o += K(sm(R3), c.lg('rm3', 80, 0, 580, 0, [[0, '#ffe8e0', 0], [0.5, '#fff0e4', 0.9], [1, '#ffe8e0', 0]]), 1.5, 0.95);
  o += tree(c, 214, yAt(R3, 214) + 2, 62, { trunk: '#6a7e7c', body: '#78989a', gap: '#d0d2c4', lit: '#c4d8cc', dark: '#4a6a70', sun: SX, n: 11, lean: 3, op: 0.97, litOp: 0.5 });
  o += tree(c, 486, yAt(R3, 486) + 2, 56, { trunk: '#6a7e7c', body: '#78989a', gap: '#d0d2c4', lit: '#c4d8cc', dark: '#4a6a70', sun: SX, n: 10, lean: -3, op: 0.97, litOp: 0.5 });
  o += tree(c, 70, yAt(R3, 70) + 2, 70, { trunk: '#6a7e7c', body: '#72928e', gap: '#cbd0c0', lit: '#c4d8cc', dark: '#4a6a70', sun: SX, n: 11, lean: 4, op: 0.97, litOp: 0.5 });
  o += tree(c, 600, yAt(R3, 600) + 2, 60, { trunk: '#6a7e7c', body: '#72928e', gap: '#cbd0c0', lit: '#c4d8cc', dark: '#4a6a70', sun: SX, n: 10, lean: -3, op: 0.97, litOp: 0.5 });
  o += mistBand(c, 330, 186, 380, 10, 0.5, '#fff0ee');
  /* the meadow */
  var R4 = ridge(r, 196, 5, 3);
  o += P(hillPath(R4, 262), c.lg('h4', 0, 186, 0, 256, [[0, '#a9c79c'], [0.18, '#86ae8c'], [0.55, '#5f8f84'], [1, '#3f6f6c']]));
  o += K(sm(R4), c.lg('rm4', 80, 0, 580, 0, [[0, '#fff0dc', 0], [0.5, '#fff6e4', 0.95], [1, '#fff0dc', 0]]), 1.6, 1);
  o += glow(c, 320, 205, 150, '#ffe8d2', 0.4);
  o += P(blob(330, 198, 330, 8, r, { n: 9 }), c.bg(c.id(), 0, 0, 0, 1, [[0, '#fff2ee', 0], [0.5, '#fff2ee', 0.3], [1, '#fff2ee', 0]]));
  /* distant grass strokes on the meadow (grow bigger toward the viewer) */
  var gd1 = '', gd2 = '';
  for (i = 0; i < 150; i++) {
    var gx = r() * 640, gy = 198 + Math.pow(r(), 1.2) * 52, gh = 3 + (gy - 196) * 0.16, sl = (r() - 0.5) * 3, d = 'M' + pt(gx, gy) + 'q' + pt(sl * 0.5, -gh * 0.55) + ' ' + pt(sl, -gh);
    if (i % 3) gd1 += d; else gd2 += d;
  }
  o += K(gd1, '#4e7a70', 0.7, 0.55) + K(gd2, '#fff0e2', 0.6, 0.7);
  for (i = 0; i < 5; i++) { var qx = [226, 276, 410, 436, 468][i], qy = 216 + (i * 7 % 11); o += plume(c, qx, qy, 17 + (i % 3) * 4, (i % 2 ? 4 : -4)) + bead(c, qx + (i % 2 ? 4 : -4), qy - 18 - (i % 3) * 4, 0.7) + spark(c, qx + 1, qy - 22, 0.3); }
  /* the fence, running toward the light */
  var fx0 = 120, fy0 = 244, fx1 = 340, fy1 = 192, posts = [], np = 9;
  for (i = 0; i < np; i++) { var t = 1 - Math.pow(1 - i / (np - 1), 1.45); posts.push([lerp(fx0, fx1, t) + (r() - 0.5) * 1.2, lerp(fy0, fy1, t)]); }
  var fs = '', fr1 = '', fr2 = '', frl = '';
  for (i = np - 1; i >= 0; i--) {
    var pp = posts[i], sc = (0.35 + (pp[1] - 190) / 54 * 0.9) * 1.3, ph = 21 * sc, pw = 2.3 * sc, lean = (r() - 0.5) * 0.6;
    fs += P('M' + pt(pp[0] - pw, pp[1] + 1) + 'L' + pt(pp[0] + pw * 9, pp[1] + 5 * sc + 1) + 'L' + pt(pp[0] + pw * 10, pp[1] + 3 * sc) + 'L' + pt(pp[0] + pw, pp[1]) + 'Z', '#3a5058', 'opacity=".3"');
    if (i < np - 1) {
      var nx = posts[i + 1], sn = (0.35 + (nx[1] - 190) / 54 * 0.9) * 1.3;
      for (j = 0; j < 2; j++) {
        var y0 = pp[1] - ph * (0.42 + j * 0.34), y1 = nx[1] - 21 * sn * (0.42 + j * 0.34), mxp = (pp[0] + nx[0]) / 2, myp = (y0 + y1) / 2 + 1.2 * sc, th = 1.5 * sc;
        fr1 += 'M' + pt(pp[0], y0 - th) + 'Q' + pt(mxp, myp - th) + ' ' + pt(nx[0], y1 - th) + 'L' + pt(nx[0], y1 + th) + 'Q' + pt(mxp, myp + th) + ' ' + pt(pp[0], y0 + th) + 'Z';
        frl += 'M' + pt(pp[0], y0 - th) + 'Q' + pt(mxp, myp - th) + ' ' + pt(nx[0], y1 - th);
      }
    }
  }
  /* rails first (behind), posts after */
  o += fs + P(fr1, c.bg('fr', 0, 0, 1, 0, [[0, '#a0868a'], [0.5, '#8c7a80'], [1, '#6e6c7c']])) + K(frl, '#ffe2dc', 0.6, 0.85);
  for (i = np - 1; i >= 0; i--) {
    var pq = posts[i], sc2 = (0.35 + (pq[1] - 190) / 54 * 0.9) * 1.3, ph2 = 21 * sc2, pw2 = 2.3 * sc2;
    o += P('M' + pt(pq[0] - pw2, pq[1]) + 'L' + pt(pq[0] - pw2 * 0.85, pq[1] - ph2) + 'Q' + pt(pq[0], pq[1] - ph2 - pw2 * 1.2) + ' ' + pt(pq[0] + pw2 * 0.85, pq[1] - ph2) + 'L' + pt(pq[0] + pw2, pq[1]) + 'Z', c.bg(c.id(), 0, 0, 1, 0, [[0, '#f2d0c6'], [0.3, '#b49aa0'], [1, '#6a6c80']]));
    o += K('M' + pt(pq[0] - pw2 * 0.85, pq[1] - 1) + 'L' + pt(pq[0] - pw2 * 0.7, pq[1] - ph2), '#fff0e8', 0.7 * sc2 + 0.2, 0.9);
    if (i % 2 === 0 && sc2 > 0.7) o += K('M' + pt(pq[0] + 0.3, pq[1] - ph2 * 0.6) + 'l' + pt(0.2, 3 * sc2), '#4a4c60', 0.5, 0.5);
    o += P(blob(pq[0], pq[1] + 0.5, pw2 * 2.6, pw2 * 0.7, r, { n: 5 }), '#4c7068', 'opacity=".5"');
    if (sc2 > 0.8) o += bead(c, pq[0] - pw2 * 0.4, pq[1] - ph2 + 1.5, 0.7 * sc2) + bead(c, pq[0] + 0.2, pq[1] - ph2 * 0.55, 0.55 * sc2);
    /* small grass tufts at the post foot */
    for (j = 0; j < 3; j++) o += blade(c, pq[0] + (j - 1) * 2.4 * sc2, pq[1] + 1, (6 + r() * 6) * sc2, '#5e8f7c', j > 1);
  }
  /* gossamer strand between two posts, dew pearls on it */
  var gp0 = posts[4], gp1 = posts[5], gs = (0.35 + (gp0[1] - 190) / 54 * 0.9) * 1.3;
  o += K('M' + pt(gp0[0], gp0[1] - 21 * gs) + 'Q' + pt((gp0[0] + gp1[0]) / 2, (gp0[1] + gp1[1]) / 2 - 21 * gs + 5) + ' ' + pt(gp1[0], gp1[1] - 21 * 0.9 * gs), '#ffffff', 0.4, 0.8);
  /* the shiny floating seed, near the centre */
  var DX = 354, DY = 166, DS = 0.8;
  o += glow(c, DX, DY - 3, 12, '#8a7cb0', 0.2) + glow(c, DX, DY - 4, 8, '#fff6e8', 0.45);
  o += K('M' + pt(DX - 52, DY + 18) + 'C' + pt(DX - 30, DY - 2) + ' ' + pt(DX - 14, DY + 14) + ' ' + pt(DX - 3, DY + 2), '#ffffff', 0.3, 0.5);
  for (i = 0; i < 3; i++) o += spark(c, DX - 44 + i * 13, DY + 12 - Math.sin(i * 1.1) * 8, 0.28 + (i % 2) * 0.12);
  var fil = '', fil2 = '', tip = '';
  o += '<g transform="translate(' + pt(DX, DY) + ') scale(' + DS + ') translate(' + pt(-DX, -DY) + ')">';
  for (i = 0; i < 24; i++) { var fa2 = -Math.PI * 0.8 + i / 23 * Math.PI * 0.6, flen = 12 + r() * 2, ex2 = DX + Math.cos(fa2) * flen, ey2 = DY + Math.sin(fa2) * flen, cx2 = DX + Math.cos(fa2) * flen * 0.55 + (i - 9) * 0.05, cy2 = DY + Math.sin(fa2) * flen * 0.5; fil += 'M' + pt(DX, DY) + 'Q' + pt(cx2, cy2 + 1.2) + ' ' + pt(ex2, ey2); tip += 'M' + pt(ex2, ey2) + 'l0.1,0'; fil2 += 'M' + pt(DX + 0.6, DY + 0.5) + 'Q' + pt(cx2 + 0.6, cy2 + 1.7) + ' ' + pt(ex2 + 0.6, ey2 + 0.5); }
  o += K(fil2, '#7a72a0', 0.3, 0.3) + K(fil, '#ffffff', 0.3, 0.7) + K(tip, '#ffffff', 1, 0.9);
  o += P('M' + pt(DX - 1.2, DY - 0.4) + 'L' + pt(DX + 1.2, DY - 0.4) + 'L' + pt(DX + 0.5, DY + 9) + 'L' + pt(DX - 0.5, DY + 9) + 'Z', '#a6906a') + P(blob(DX, DY + 9.6, 1.5, 1.9, r, { n: 5 }), '#8a6e4a') + K('M' + pt(DX, DY - 1) + 'L' + pt(DX, DY + 9), '#ffe6c0', 0.4, 0.8);
  o += spark(c, DX + 2, DY - 8, 0.7, '#ffe6b8');
  o += '</g>';
  for (i = 0; i < 3; i++) { var sx3 = 244 + i * 80 + r() * 24, sy3 = 120 + r() * 50, ss = 0.35 + r() * 0.15, ff = ''; for (j = 0; j < 9; j++) { var a3 = -Math.PI * 0.95 + j / 8 * Math.PI * 0.9; ff += 'M' + pt(sx3, sy3) + 'L' + pt(sx3 + Math.cos(a3) * 10 * ss, sy3 + Math.sin(a3) * 9 * ss); } o += glow(c, sx3, sy3, 9, '#ffffff', 0.5) + K(ff, '#ffffff', 0.4, 0.9) + K('M' + pt(sx3, sy3) + 'l0,' + F(5 * ss), '#e6d6c0', 0.5, 0.9); }
  /* foreground: grass clusters (low in the middle so the story reads), seed plumes, flowers */
  var gz1 = '', gz2 = '', grd = ['#2f5a50', '#4a7a5e', '#3a6a58', '#5e8c6a'];
  /* mid-ground grass clusters and tiny wildflowers on the meadow */
  for (i = 0; i < 12; i++) {
    var mx = 10 + r() * 620, my = 206 + Math.pow(r(), 0.8) * 40, ms = (my - 196) / 40;
    for (j = 0; j < 3; j++) gz1 += blade(c, mx + (j - 1) * 1.8 * ms, my, (5 + r() * 6) * (0.5 + ms), i % 3 ? '#5f8f78' : '#7aa688', mx > 330);
    if (i % 2 === 0) gz1 += K('M' + pt(mx + 3 * ms, my - 4 * ms) + 'l0.1,0', i % 4 ? '#ffffff' : '#ffc8d8', 1.4 * ms + 0.6, 0.95);
  }
  for (i = 0; i < 44; i++) {
    var gx2 = -6 + i * 14.8 + (r() - 0.5) * 6, dd = Math.abs(gx2 - 320) / 330, Hh = 14 + 56 * Math.pow(dd, 1.3), gy2 = 262 - r() * 6 - Math.pow(dd, 2) * 4;
    for (j = 0; j < 3; j++) gz1 += blade(c, gx2 + (j - 1) * 2.6, gy2, Hh * (0.55 + r() * 0.7), grd[(i + j) % 4], gx2 > 320);
  }
  o += gz1;
  /* rim-lit plumes */
  o += plume(c, 188, 246, 52, -8) + plume(c, 440, 244, 46, 7);
  /* flowers */
  var FLW = [[200, 250, 38, -3, 'dz', 1.15, 0.9], [224, 252, 52, 5, 'cs', 1.25, 0.8], [250, 252, 30, -4, 'bell', 1, 1], [298, 255, 40, 3, 'bt', 1, 0.85], [394, 252, 44, -5, 'dz', 1.2, 0.85], [424, 254, 34, 4, 'cs', 1.1, 0.9], [452, 254, 46, -3, 'bell', 1.15, 1], [366, 256, 26, 2, 'bt', 0.9, 0.9], [170, 256, 56, -6, 'cs', 1.35, 0.8], [486, 256, 52, 5, 'dz', 1.3, 0.85]];
  for (i = 0; i < FLW.length; i++) { var fw = FLW[i]; o += flowerPlant(c, fw[0], fw[1], fw[2], fw[3], fw[4], fw[5], fw[6]); }
  /* the rustle: a clump near the left-centre whose blades part and sway */
  var rx0 = 276, ry0 = 258;
  o += P(blob(rx0 + 2, ry0 - 9, 15, 10, r, { n: 7, irr: 0.12 }), c.og(c.id(), 0.5, 0.5, 0.7, [[0, '#1f3f46', 0.85], [1, '#1f3f46', 0]]));
  var rbl = '';
  for (i = 0; i < 9; i++) { var sd = i < 5 ? -1 : 1, rh = 24 + r() * 14; rbl += U(c, 'gb' + (i % 6), rx0 + sd * (3 + (i % 5) * 1.6), ry0, sd * (0.5 + r() * 0.25), rh / 40, rh / 40, grd[i % 4]); }
  o += rbl;
  for (i = 0; i < 6; i++) o += K('M' + pt(rx0 - 20 - r() * 6, ry0 - 18 - i * 3 + r() * 2) + 'q' + pt(-4, -2.4) + ' ' + pt(-7, -0.6), '#ffffff', 0.5, 0.5 + r() * 0.3);
  for (i = 0; i < 5; i++) o += K('M' + pt(rx0 + 18 + r() * 6, ry0 - 18 - i * 3 + r() * 2) + 'q' + pt(4, -2.4) + ' ' + pt(7, -0.6), '#ffffff', 0.5, 0.5 + r() * 0.3);
  for (i = 0; i < 5; i++) o += P(blob(rx0 + (r() - 0.5) * 40, ry0 - 34 - r() * 16, 0.9, 0.5, r, { n: 4 }), '#fff6f0', 'opacity=".85"');
  /* tall rim-lit grass in front of everything at the edges + the second grass layer */
  for (i = 0; i < 8; i++) {
    var gx4 = i < 4 ? -4 + r() * 190 : 450 + r() * 194, hh = 30 + r() * 38;
    for (j = 0; j < 3; j++) gz2 += blade(c, gx4 + j * 2.1, 264, hh * (0.6 + r() * 0.6), grd[(i + j) % 4], gx4 > 320);
  }
  o += gz2;
  /* dew sparkle on blades and flower heads */
  for (i = 0; i < 9; i++) {
    var dx = 150 + r() * 340, dy = 200 + r() * 56, ds = 0.7 + r() * 0.8;
    if (r() < 0.45) o += bead(c, dx, dy, ds); else o += spark(c, dx, dy, 0.25 + r() * 0.35);
  }
  o += glow(c, SX, SY, 160, '#fff1de', 0.2);
  var flt = blurF(u + 'rb', 2.4) + blurF(u + 'fa', 1.5) + blurF(u + 'fb', 0.7);
  return wrap(c, o, flt);
}

/* =================== SCENE 13 : THE GOLDEN FIELD =================== */
function cub(p0, p1, p2, p3, t) { var m = 1 - t; return [m * m * m * p0[0] + 3 * m * m * t * p1[0] + 3 * m * t * t * p2[0] + t * t * t * p3[0], m * m * m * p0[1] + 3 * m * m * t * p1[1] + 3 * m * t * t * p2[1] + t * t * t * p3[1]]; }
function cubd(p0, p1, p2, p3, t) { var m = 1 - t; return [3 * m * m * (p1[0] - p0[0]) + 6 * m * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]), 3 * m * m * (p1[1] - p0[1]) + 6 * m * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1])]; }
function panicle(c, bx, by, h, lean, droop, sc, ng, rim) {
  var r = c.r, p0 = [bx, by], p1 = [bx + lean * 0.25, by - h * 1.0], p2 = [bx + lean + droop * 1.15, by - h * 1.2], p3 = [bx + lean + droop, by - h * 0.52];
  var D = '', gu = '', br = '', hl = '', aw = '', k, cols = ['#e9a92e', '#f4c048', '#d9951f', '#f0b83c'];
  D += K('M' + pa(p0) + 'C' + pa(p1) + ' ' + pa(p2) + ' ' + pa(p3), '#7a6a2c', 1.7 * sc, 0.95) + K('M' + pt(bx + 0.5, by) + 'C' + pt(p1[0] + 0.5, p1[1]) + ' ' + pt(p2[0] + 0.4, p2[1] - 0.4) + ' ' + pt(p3[0] + 0.4, p3[1]), '#e4cc6a', 0.6 * sc, 0.9);
  for (k = 0; k < ng; k++) {
    var t = 0.5 + 0.49 * k / (ng - 1) + (r() - 0.5) * 0.02, ps = cub(p0, p1, p2, p3, t), dv = cubd(p0, p1, p2, p3, t), dl = Math.sqrt(dv[0] * dv[0] + dv[1] * dv[1]) || 1, nx = -dv[1] / dl, ny = dv[0] / dl, sd = k % 2 ? 1 : -1;
    var off = sc * (1.2 + r() * 2.4), gx = ps[0] + nx * off * sd, gy = ps[1] + ny * off * sd + sc * r() * 2.4;
    var a = Math.atan2(dv[1], dv[0]), da = Math.PI / 2 - a; while (da > Math.PI) da -= 6.2832; while (da < -Math.PI) da += 6.2832;
    var ang = a + da * 0.5 + (r() - 0.5) * 0.6, ca = Math.cos(ang), sa = Math.sin(ang), gs = sc * (0.85 + r() * 0.35);
    if (k % 3 === 0) br += 'M' + pa(ps) + 'L' + pt(gx, gy);
    gu += U(c, 'gr', gx, gy, ang, gs, null, cols[k % 4]);
    if (k % 2 === 0) hl += 'M' + pt(gx + ca * 0.6 * gs - 0.2 * sc, gy + sa * 0.6 * gs - 0.55 * gs) + 'l' + pt(ca * 3.6 * gs, sa * 3.6 * gs);
    if (k % 4 === 0) aw += 'M' + pt(gx + ca * 5.4 * gs, gy + sa * 5.4 * gs) + 'l' + pt(ca * (3 + r() * 3) * gs, sa * (3 + r() * 3) * gs);
  }
  return D + K(br, '#b8963c', 0.45 * sc, 0.8) + gu + K(hl, rim || '#fff4b4', 0.65 * Math.max(sc, 0.8), 0.9) + K(aw, '#f8e2a0', 0.35 * Math.max(sc, 0.8), 0.85);
}
function leaf(c, bx, by, len, lean, w, gid) {
  var tx = bx + lean * 1.5, ty = by - len * 0.7;
  return P('M' + pt(bx - w, by) + 'C' + pt(bx + lean * 0.1 - w, by - len * 0.75) + ' ' + pt(bx + lean * 0.5 - w * 0.5, by - len * 1.1) + ' ' + pt(tx, ty) + 'C' + pt(bx + lean * 0.6 + w, by - len * 1.0) + ' ' + pt(bx + lean * 0.1 + w, by - len * 0.7) + ' ' + pt(bx + w, by) + 'Z', gid) + K('M' + pt(bx - w * 0.4, by - 2) + 'C' + pt(bx + lean * 0.1 - w * 0.4, by - len * 0.75) + ' ' + pt(bx + lean * 0.5 - w * 0.4, by - len * 1.08) + ' ' + pt(tx, ty), '#fff2a8', 0.5, 0.85);
}
function palm(c, x, yb, h, lean, sun) {
  var r = c.r, D = '', i, tx = x + lean, ty = yb - h, fr = '', hl = '', lf = '';
  D += P('M' + pt(x - 1.1, yb) + 'Q' + pt(x + lean * 0.2 - 0.9, yb - h * 0.5) + ' ' + pt(tx - 0.8, ty) + 'L' + pt(tx + 0.8, ty) + 'Q' + pt(x + lean * 0.2 + 1, yb - h * 0.5) + ' ' + pt(x + 1.2, yb) + 'Z', '#5a5232');
  D += K('M' + pt(x + 0.8, yb) + 'Q' + pt(x + lean * 0.2 + 0.7, yb - h * 0.5) + ' ' + pt(tx + 0.5, ty), '#f0c466', 0.5, 0.8);
  for (i = 0; i < 9; i++) {
    var a = -Math.PI + 0.1 + i / 8 * (Math.PI - 0.2) + (r() - 0.5) * 0.15, L = h * (0.38 + r() * 0.14), ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.35 + L * 0.34 * Math.abs(Math.cos(a)), mx = tx + Math.cos(a) * L * 0.55, my = ty + Math.sin(a) * L * 0.55 - h * 0.1;
    fr += P('M' + pt(tx, ty) + 'Q' + pt(mx, my - 1.3) + ' ' + pt(ex, ey) + 'Q' + pt(mx, my + 1.6) + ' ' + pt(tx, ty) + 'Z', i % 2 ? '#4c5a30' : '#3f4f2c');
    hl += 'M' + pt(tx, ty - 0.3) + 'Q' + pt(mx, my - 1.3) + ' ' + pt(ex, ey);
    for (var q = 1; q < 4; q++) { var tt = q / 4, lx = (1 - tt) * (1 - tt) * tx + 2 * tt * (1 - tt) * mx + tt * tt * ex, ly = (1 - tt) * (1 - tt) * ty + 2 * tt * (1 - tt) * my + tt * tt * ey; lf += 'M' + pt(lx, ly) + 'l' + pt(Math.cos(a) * 0.2, 3.2 * (1 - tt * 0.4)); }
  }
  return D + fr + K(lf, '#4c5a30', 0.5, 0.8) + K(hl, '#ffd884', 0.7, 0.85) + P(blob(tx, ty + 1, 2.4, 1.8, r, { n: 5 }), '#6a5a2e');
}
function bamboo(c, x, yb, h) {
  var r = c.r, cu = '', hi = '', nd = '', lv = '', lh = '', i, j;
  for (i = 0; i < 7; i++) {
    var bx = x + (i - 3) * 3.2 + (r() - 0.5) * 2, ln = (i - 3) * 3.4 + (r() - 0.5) * 3, hh = h * (0.7 + r() * 0.3), tx2 = bx + ln, ty2 = yb - hh;
    cu += 'M' + pt(bx, yb) + 'Q' + pt(bx + ln * 0.3, yb - hh * 0.6) + ' ' + pt(tx2, ty2);
    hi += 'M' + pt(bx + 0.7, yb) + 'Q' + pt(bx + ln * 0.3 + 0.7, yb - hh * 0.6) + ' ' + pt(tx2 + 0.5, ty2);
    for (j = 1; j < 5; j++) { var t = j / 5; nd += 'M' + pt(lerp(bx, tx2, t) - 1.2 + ln * 0.05, lerp(yb, ty2, t)) + 'l2.4,0'; }
    for (j = 0; j < 4; j++) { var sd = j % 2 ? 1 : -1, ex3 = tx2 + sd * (5 + r() * 5), ey3 = ty2 + 2 + r() * 6; lv += 'M' + pt(tx2, ty2 - 1 + j) + 'Q' + pt(tx2 + sd * 5, ty2 - 3) + ' ' + pt(ex3, ey3); if (j < 2) lh += 'M' + pt(tx2 + sd * 2, ty2 - 2.4 + j) + 'Q' + pt(tx2 + sd * 5, ty2 - 3.4) + ' ' + pt(ex3 - sd, ey3 - 1); }
  }
  return K(cu, '#6a7a38', 1.4, 0.95) + K(hi, '#e8d278', 0.45, 0.85) + K(nd, '#4a5a2c', 0.5, 0.8) + K(lv, '#6a7a34', 0.9, 0.9) + K(lh, '#f0dc80', 0.5, 0.8);
}
function s13(u) {
  var c = Ctx(u, 1313), r = c.r, o = '', i, j, k, SX = 372, SY = 108, VX = 352, VY = 142;
  c.defs.push('<path id="' + u + 'st" d="' + place(STAR, 0, 0, 0, 10) + '"/>');
  c.defs.push('<path id="' + u + 'gr" d="M0,0C1,-1.3 3.6,-1.5 5.6,0C3.6,1.4 1,1.3 0,0Z"/>');
  bladeDefs(c, '#ffe9a0');
  var LG = c.bg('lg', 0, 1, 0, 0, [[0, '#4e6e2c'], [0.55, '#8a9c3a'], [1, '#dcc65c']]);
  /* sky */
  o += '<rect width="640" height="256" fill="' + c.lg('sk', 0, 0, 0, 140, [[0, '#8fb5cc'], [0.3, '#d8d2b4'], [0.6, '#fbd98e'], [0.85, '#ffdc86'], [1, '#ffe8a8']]) + '"/>';
  o += glow(c, SX, SY, 400, '#ffc66a', 0.55) + glow(c, SX, SY, 300, '#fff0b8', 0.95);
  var rays = '', rgr = c.rg('ry', SX, SY, 300, [[0, '#fff6c8', 0.6], [0.5, '#ffe29a', 0.2], [1, '#ffe29a', 0]]);
  for (i = 0; i < 14; i++) {
    var ra = -Math.PI + 0.08 + i / 13 * (Math.PI - 0.16) + (r() - 0.5) * 0.08, rw = 0.02 + r() * 0.045, RL = 300;
    rays += P('M' + pt(SX, SY) + 'L' + pt(SX + Math.cos(ra - rw) * RL, SY + Math.sin(ra - rw) * RL) + 'L' + pt(SX + Math.cos(ra + rw) * RL, SY + Math.sin(ra + rw) * RL) + 'Z', rgr, 'opacity="' + F2(0.4 + r() * 0.5) + '"');
  }
  o += '<g filter="url(#' + u + 'rb)">' + rays + '</g>';
  /* streaky clouds lit gold underneath */
  var cgr = c.bg('cg', 0, 0, 0, 1, [[0, '#b8bcc8', 0.85], [0.5, '#f2cc98', 0.9], [1, '#ffe39a', 0.9]]);
  var cls = [[130, 48, 100, 6], [500, 44, 110, 6], [330, 30, 90, 4], [250, 74, 90, 4]];
  for (i = 0; i < cls.length; i++) {
    var cl = cls[i], top = [], bot = [], n = 6, q;
    for (q = 0; q < n; q++) { var t = q / (n - 1); top.push([cl[0] - cl[2] + 2 * cl[2] * t, cl[1] - cl[3] * Math.sin(Math.PI * t) * (0.5 + r() * 0.8)]); }
    for (q = n - 2; q > 0; q--) { var t2 = q / (n - 1); bot.push([cl[0] - cl[2] + 2 * cl[2] * t2, cl[1] + cl[3] * 0.3 * Math.sin(Math.PI * t2)]); }
    o += P(sm(top.concat(bot), true), cgr, 'opacity=".85"') + K(sm(bot.slice().reverse()), '#fff6c8', 1, 0.8);
  }
  o += glow(c, SX, SY, 80, '#fffbe0', 0.95);
  o += P(blob(SX, SY, 24, 24, r, { n: 10, irr: 0.01 }), c.rg('sd', SX, SY, 24, [[0, '#fffdf0'], [0.6, '#fff0b0'], [1, '#ffd070']]));
  /* birds */
  var bd = '', bds = [[236, 58, 1.1], [262, 46, 0.9], [288, 66, 1], [316, 40, 0.7], [210, 74, 0.8], [250, 80, 0.7], [440, 52, 0.8]];
  for (i = 0; i < bds.length; i++) { var b = bds[i], s = b[2] * 5.5; bd += 'M' + pt(b[0] - s, b[1] - s * 0.2) + 'Q' + pt(b[0] - s * 0.4, b[1] - s * 0.7) + ' ' + pt(b[0], b[1]) + 'Q' + pt(b[0] + s * 0.4, b[1] - s * 0.7) + ' ' + pt(b[0] + s, b[1] - s * 0.1); }
  o += K(bd, '#6a4a3c', 1.1, 0.85);
  /* hazy far hills + tree line, one blurred group */
  var H1 = ridge(r, 124, 5, 3), H2 = ridge(r, 133, 4, 2), fa = '';
  fa += P(hillPath(H1, 150), c.lg('h1', 0, 112, 0, 146, [[0, '#d8c490'], [1, '#f2dc9e']]));
  fa += P(hillPath(H2, 150), c.lg('h2', 0, 124, 0, 148, [[0, '#b8b070'], [0.6, '#cbbf80'], [1, '#e2d08a']]));
  fa += K(sm(H1), c.lg('rh1', 80, 0, 640, 0, [[0, '#fff0b8', 0], [0.55, '#fff0b8', 0.9], [1, '#fff0b8', 0]]), 1.2, 0.9);
  var tl = '', tx, hp = [];
  for (tx = -20; tx <= 660; tx += 40) hp.push([tx, 142 - 3 - r() * 5]);
  tl += P(sm(hp) + 'L660,150L-20,150Z', c.bg(c.id(), 0, 0, 0, 1, [[0, '#8a8a42'], [1, '#6a7236']])) + K(sm(hp), '#f6dc80', 1.2, 0.8);
  var tpos = [48, 128, 214, 320, 410, 540, 614], tsz = [38, 30, 44, 36, 30, 46, 34];
  for (i = 0; i < tpos.length; i++) tl += tree(c, tpos[i], 147, tsz[i], { trunk: '#5e5c30', body: i % 2 ? '#7a7e3c' : '#6a7436', gap: '#f2d890', lit: '#f6dc80', sun: SX, n: 7, op: 0.96, simple: 1, litOp: 0.8 });
  var bbx = [170, 360, 496];
  for (i = 0; i < 3; i++) tl += bamboo(c, bbx[i], 147, 30 + i * 4);
  fa += tl;
  fa += P(blob(330, 146, 380, 8, r, { n: 9 }), '#ffe6a0', 'opacity=".55"');
  o += '<g filter="url(#' + u + 'fa)">' + fa + '</g>';
  /* palms and a few taller trees, sharp enough to read */
  o += palm(c, 212, 146, 46, -4, SX) + palm(c, 262, 144, 30, 2, SX) + palm(c, 478, 146, 50, 4, SX) + palm(c, 556, 145, 36, 3, SX);
  o += tree(c, 320, 144, 28, { trunk: '#4a4a2c', body: '#5a6a34', gap: '#f2d890', lit: '#f0cc70', sun: SX, n: 7, op: 0.95 });
  o += tree(c, 412, 145, 24, { trunk: '#4a4a2c', body: '#5a6a34', gap: '#f2d890', lit: '#f0cc70', sun: SX, n: 6, op: 0.95 });
  /* the far paddy: field plane */
  o += P('M-10,141L650,141L650,262L-10,262Z', c.lg('fd', 0, 141, 0, 258, [[0, '#cdc268'], [0.22, '#e2b848'], [0.55, '#dc9c34'], [1, '#b87424']]));
  o += P(blob(VX, 150, 330, 12, r, { n: 9 }), c.bg(c.id(), 0, 0, 0, 1, [[0, '#ffe9a8', 0], [0.5, '#ffe9a8', 0.6], [1, '#ffe9a8', 0]]));
  o += glow(c, VX + 8, 168, 170, '#ffe6a0', 0.55);
  /* rows: wedges toward the vanishing point, alternate shadow and light */
  var NR = 38, ends = [], cps = [], wl = '', wd = '', rowD = [];
  for (i = 0; i <= NR; i++) { var xb = VX + (i - NR / 2) * 31; ends.push([xb, 264]); cps.push([lerp(VX, xb, 0.45) + 5 * Math.sin(i * 1.3 + 0.6) * (Math.abs(i - NR / 2) / 6 + 0.3), 202]); }
  for (i = 0; i < NR; i++) {
    var w = 'M' + pt(VX, VY) + 'Q' + pa(cps[i]) + ' ' + pa(ends[i]) + 'L' + pa(ends[i + 1]) + 'Q' + pa(cps[i + 1]) + ' ' + pt(VX, VY) + 'Z';
    if (i % 2) wd += w; else wl += w;
  }
  o += P(wd, c.lg('wds', 0, 141, 0, 262, [[0, '#7a5a30', 0], [0.4, '#7a4e26', 0.3], [1, '#4e2e1c', 0.58]]));
  o += P(wl, c.lg('wls', 0, 141, 0, 262, [[0, '#fff0a8', 0.4], [0.5, '#ffd868', 0.22], [1, '#ffc850', 0.1]]));
  /* plants along the rows, far to near in bands */
  function onRow(i2, t) { var a = [VX, VY], b = cps[i2], e = ends[i2], m = 1 - t; return [m * m * a[0] + 2 * m * t * b[0] + t * t * e[0], m * m * a[1] + 2 * m * t * b[1] + t * t * e[1]]; }
  var bands = [[0.04, 0.2], [0.2, 0.36], [0.36, 0.52], [0.52, 0.68], [0.68, 0.84], [0.84, 1]], bi;
  for (bi = 0; bi < bands.length; bi++) {
    var dl = '', dm = '', dh = '', dk = '', cnt = [6, 10, 20, 28, 30, 26][bi], sc = 0.35 + bi * 0.34;
    for (k = 0; k < cnt; k++) {
      var ri = Math.floor(r() * NR), tt = lerp(bands[bi][0], bands[bi][1], r()), pp = onRow(ri, tt), ph = (3.4 + bi * 2.8) * (0.8 + r() * 0.5), lw = (r() - 0.5) * (2 + bi);
      dk += 'M' + pt(pp[0] - 1.5 - bi * 0.3, pp[1] + 0.6) + 'l' + pt(3 + bi * 1.2, 0.1);
      dm += 'M' + pt(pp[0], pp[1]) + 'q' + pt(lw * 0.4, -ph * 0.7) + ' ' + pt(lw, -ph) + 'M' + pt(pp[0] - 0.6, pp[1]) + 'q' + pt(-1 - bi * 0.3, -ph * 0.6) + ' ' + pt(-1.6 - bi * 0.5, -ph * 0.8);
      dh += 'M' + pt(pp[0] + lw - 0.4, pp[1] - ph - 0.4) + 'l' + pt(1.3 + bi * 0.4, 0.5 + bi * 0.2);
      dl += 'M' + pt(pp[0] + lw, pp[1] - ph) + 'q' + pt(1.6 + bi * 0.5, -0.8) + ' ' + pt(2.2 + bi * 0.7, 1.6 + bi * 0.9);
    }
    o += K(dk, '#6a3a14', 1.1 + bi * 0.4, 0.55) + K(dm, bi < 2 ? '#c8b45a' : '#e0a838', 0.5 + bi * 0.18, 0.85) + K(dh, '#fff0a0', 0.7 + bi * 0.2, 0.95) + K(dl, '#f8c850', 1 + bi * 0.45, 0.95);
  }
  var wr = '';
  for (i = 0; i < 3; i++) { var wy = 196 + i * 20, wt = [], wb = []; for (j = 0; j < 6; j++) { wt.push([-20 + j * 136, wy - j * 5 + Math.sin(j + i) * 4 - 7]); wb.push([-20 + j * 136, wy - j * 5 + Math.sin(j + i) * 4 + 7]); } wr += P(sm(wt) + cont(sm(wb.reverse())) + 'Z', c.bg(c.id(), 0, 0, 0, 1, [[0, '#fff2a8', 0], [0.5, '#fff2a8', 0.2], [1, '#fff2a8', 0]])); }
  o += wr;
  /* the raised bank across the field */
  var BK = [[-10, 167], [90, 164], [200, 167], [310, 166], [420, 163], [540, 165], [650, 162]];
  var BKf = BK.map(function (p) { return [p[0], p[1] + 8]; });
  o += P(sm(BK) + cont(sm(BKf.slice().reverse())) + 'Z', c.bg('bkf', 0, 0, 0, 1, [[0, '#b08040'], [0.5, '#8a5a30'], [1, '#5e3c28']]));
  o += P(sm(BK) + cont(sm(BK.map(function (p) { return [p[0], p[1] - 3.2]; }).reverse())) + 'Z', c.bg('bkt', 0, 0, 0, 1, [[0, '#f4e08a'], [0.5, '#c8c05a'], [1, '#98a448']]));
  o += K(sm(BK.map(function (p) { return [p[0], p[1] - 3.2]; })), '#fff6b8', 1.2, 0.95) + P(sm(BKf) + 'L650,' + 176 + 'L-10,176Z', c.bg(c.id(), 0, 0, 0, 1, [[0, '#4a2c20', 0.45], [1, '#4a2c20', 0]]));
  var bt = '';
  for (i = 0; i < 60; i++) { var bxx = r() * 650; bt += 'M' + pt(bxx, yAt(BK, bxx) - 3) + 'q' + pt((r() - 0.5) * 2, -2.6 - r() * 2) + ' ' + pt((r() - 0.5) * 3, -3.4 - r() * 3.4); }
  o += K(bt, '#8aa040', 0.7, 0.8);
  var bt2 = ''; for (i = 0; i < 24; i++) { var bx2 = r() * 650; bt2 += 'M' + pt(bx2, yAt(BK, bx2) + 2) + 'l' + pt(2 + r() * 3, 0.3); } o += K(bt2, '#d8a870', 0.6, 0.5);
  /* the hut on stilts, backlit from the left */
  var hx = 420, hy = 166, S = 1.18;
  function hq(px, py) { return pt(hx + px * S, hy + py * S); }
  function poly(a) { var s = 'M' + hq(a[0][0], a[0][1]); for (var m = 1; m < a.length; m++) s += 'L' + hq(a[m][0], a[m][1]); return s + 'Z'; }
  o += P('M' + hq(-12, 1) + 'L' + hq(14, 1) + 'L' + hq(70, 30) + 'L' + hq(36, 31) + 'Z', c.bg(c.id(), 0, 0, 1, 1, [[0, '#4a2c28', 0.5], [1, '#4a2c28', 0]]));
  o += P(blob(hx, hy + 1, 18, 2.6, r, { n: 7 }), '#4a2c28', 'opacity=".4"');
  var stl = [[-11, 0], [-4.5, 1], [7, 0], [13, 1]];
  for (i = 0; i < 4; i++) o += P('M' + hq(stl[i][0] - 0.9, stl[i][1]) + 'L' + hq(stl[i][0] - 0.8, -17) + 'L' + hq(stl[i][0] + 0.9, -17) + 'L' + hq(stl[i][0] + 1, stl[i][1]) + 'Z', i < 2 ? '#6e4a32' : '#4e3426') + K('M' + hq(stl[i][0] - 0.7, stl[i][1]) + 'L' + hq(stl[i][0] - 0.6, -17), '#f2c880', 0.5, 0.8);
  o += K('M' + hq(-11, -7) + 'L' + hq(13, -7) + 'M' + hq(-11, -3) + 'L' + hq(13, -2.4), '#5a3c2c', 0.7, 0.8);
  o += P(poly([[-16, -17], [16, -17], [17, -19.4], [-15, -19.4]]), c.bg(c.id(), 0, 0, 1, 0, [[0, '#e0b46c'], [1, '#8a6040']]));
  o += P(poly([[-13, -19.4], [13, -19.4], [13, -31], [-13, -31]]), c.bg(c.id(), 0, 0, 1, 0, [[0, '#f0cc84'], [0.5, '#c89a60'], [1, '#8a643e']]));
  var wv = ''; for (i = 0; i < 9; i++) wv += 'M' + hq(-11.4 + i * 2.9, -19.6) + 'L' + hq(-11.4 + i * 2.9, -30.6); for (i = 0; i < 4; i++) wv += 'M' + hq(-13, -22 - i * 2.6) + 'L' + hq(13, -22 - i * 2.6);
  o += K(wv, '#7a5232', 0.4, 0.5) + K('M' + hq(-12.8, -19.6) + 'L' + hq(-12.8, -30.6), '#fff0b0', 0.8, 0.9);
  o += P(poly([[-3, -19.4], [5, -19.4], [5, -29], [-3, -29]]), c.bg(c.id(), 0, 0, 0, 1, [[0, '#4a2c20'], [1, '#6a4028']]));
  o += P(poly([[-22, -30], [22, -30], [10, -48], [-10, -48]]), c.bg(c.id(), 0, 0, 1, 1, [[0, '#e8c066'], [0.45, '#b8884a'], [1, '#6e4a34']]));
  var th2 = ''; for (j = 0; j < 4; j++) for (k = 0; k < 10; k++) { var ttx = -20 + j * 2 + k * 4 - j * 1.6, tty = -32 - j * 4.4; th2 += 'M' + hq(ttx, tty) + 'L' + hq(ttx + 1, tty + 3.6); }
  o += K(th2, '#6a4430', 0.5, 0.5) + K('M' + hq(-22, -30) + 'L' + hq(-10, -48) + 'L' + hq(10, -48), '#fff0a8', 1.3, 0.95) + K('M' + hq(-22, -29.4) + 'L' + hq(22, -29.4), '#5a3a28', 0.8, 0.6);
  o += P(poly([[-10, -48], [10, -48], [9, -49.6], [-9, -49.6]]), '#d8a858');
  /* ladder */
  o += K('M' + hq(-17, 1) + 'L' + hq(-14, -17.5) + 'M' + hq(-14, 1) + 'L' + hq(-12, -17.5), '#6a4630', 0.7, 0.9);
  for (i = 0; i < 4; i++) o += K('M' + hq(-16.6 + i * 0.7, -2 - i * 4) + 'L' + hq(-13.6 + i * 0.5, -2 - i * 4), '#8a6040', 0.5, 0.9);
  /* haystack with sheaves */
  var hsx = 268, hsy = 178;
  o += P('M' + pt(hsx - 14, hsy + 1) + 'L' + pt(hsx + 8, hsy + 2) + 'L' + pt(hsx - 56, hsy + 32) + 'L' + pt(hsx - 78, hsy + 24) + 'Z', c.bg(c.id(), 1, 0, 0, 1, [[0, '#4a2c28', 0.45], [1, '#4a2c28', 0]]));
  var hs = 'M' + pt(hsx - 17, hsy) + 'C' + pt(hsx - 18, hsy - 9) + ' ' + pt(hsx - 11, hsy - 20) + ' ' + pt(hsx - 3, hsy - 29) + 'C' + pt(hsx - 1, hsy - 32) + ' ' + pt(hsx + 1, hsy - 32) + ' ' + pt(hsx + 3, hsy - 29) + 'C' + pt(hsx + 11, hsy - 20) + ' ' + pt(hsx + 18, hsy - 9) + ' ' + pt(hsx + 17, hsy) + 'C' + pt(hsx + 8, hsy + 3) + ' ' + pt(hsx - 8, hsy + 3) + ' ' + pt(hsx - 17, hsy) + 'Z';
  o += P(hs, c.bg('hsg', 0, 0, 1, 0, [[0, '#ffe08a'], [0.35, '#e0aa50'], [1, '#8e5e34']]));
  var st1 = '', st2 = '';
  for (i = 0; i < 34; i++) { var sa = (r() - 0.5) * 2, sy0 = hsy - 28 + r() * 24, sx0 = hsx + sa * (3 + (sy0 - (hsy - 30)) * 0.55), ln = 4 + r() * 6; (i % 3 ? st1 : st2); if (i % 3) st1 += 'M' + pt(sx0, sy0) + 'l' + pt(sa * 2.4, ln); else st2 += 'M' + pt(sx0, sy0) + 'l' + pt(sa * 2.4, ln); }
  o += K(st1, '#a8742e', 0.6, 0.65) + K(st2, '#fff0a0', 0.6, 0.85);
  o += K('M' + pt(hsx - 3.4, hsy - 29) + 'C' + pt(hsx - 11, hsy - 20) + ' ' + pt(hsx - 17, hsy - 10) + ' ' + pt(hsx - 16.4, hsy - 1), '#fff4b0', 1.3, 0.95);
  o += K('M' + pt(hsx + 2, hsy - 31) + 'Q' + pt(hsx + 1, hsy - 37) + ' ' + pt(hsx + 3, hsy - 41), '#8a5a32', 0.9, 0.95) + P(blob(hsx + 3, hsy - 29, 7, 3, r, { n: 6 }), '#c89040', 'opacity=".5"');
  o += K('M' + pt(hsx - 10, hsy + 1) + 'Q' + pt(hsx, hsy + 3.4) + ' ' + pt(hsx + 12, hsy + 1.2), '#5a3a28', 1.2, 0.5);
  for (i = 0; i < 2; i++) {
    var shx = hsx + 28 + i * 9, shy = hsy + 3 + i * 1, sg = '', sl = '';
    for (j = 0; j < 9; j++) { var a5 = (j - 4) * 0.13; sg += 'M' + pt(shx + Math.sin(a5) * 1.4, shy) + 'L' + pt(shx + Math.sin(a5) * 11, shy - 15 - (4 - Math.abs(j - 4)) * 0.8); }
    o += P(blob(shx + 2, shy + 1, 8, 1.8, r, { n: 6 }), '#4a2c28', 'opacity=".35"') + K(sg, '#d8a040', 1.1, 0.95) + K('M' + pt(shx - 6, shy - 14) + 'Q' + pt(shx - 1, shy - 16) + ' ' + pt(shx + 6, shy - 13), '#fff0a0', 0.6, 0.9) + K('M' + pt(shx - 5, shy - 6) + 'Q' + pt(shx, shy - 4) + ' ' + pt(shx + 5, shy - 6.4), '#7a5026', 1.4, 0.9);
  }
  /* the dirt path winding through the bank into the field */
  var pc = [[316, 268, 70], [340, 242, 52], [336, 218, 36], [362, 198, 24], [352, 182, 14], [358, 170, 8], [353, 156, 4], [352, 146, 2]];
  var pl = [], pr = [];
  for (i = 0; i < pc.length; i++) { var pA = pc[Math.min(i + 1, pc.length - 1)], pB = pc[Math.max(i - 1, 0)], tx6 = pA[0] - pB[0], ty6 = pA[1] - pB[1], tl2 = Math.sqrt(tx6 * tx6 + ty6 * ty6) || 1, nx = -ty6 / tl2, ny = tx6 / tl2; pl.push([pc[i][0] + nx * pc[i][2] * 0.5, pc[i][1] + ny * pc[i][2] * 0.2]); pr.push([pc[i][0] - nx * pc[i][2] * 0.5, pc[i][1] - ny * pc[i][2] * 0.2]); }
  o += P(sm(pl) + cont(sm(pr.slice().reverse())) + 'Z', c.lg('pth', 0, 266, 0, 146, [[0, '#d8964a'], [0.45, '#efbb66'], [1, '#ffe49a']]));
  o += K(sm(pl), '#fff2b8', 1.1, 0.85) + K(sm(pr), '#7a4a2e', 1.2, 0.5);
  var rt = '';
  for (i = 0; i < 2; i++) { var rp = []; for (j = 0; j < pc.length - 1; j++) rp.push([pc[j][0] + (i - 0.5) * pc[j][2] * 0.38, pc[j][1]]); rt += sm(rp); }
  o += K(rt, '#9a6a3e', 1.2, 0.45);
  for (i = 0; i < 9; i++) { var pi2 = 0.4 + r() * 6, pi0 = Math.floor(pi2), ppx = lerp(pc[pi0][0], pc[Math.min(pi0 + 1, 7)][0], pi2 - pi0), ppy = lerp(pc[pi0][1], pc[Math.min(pi0 + 1, 7)][1], pi2 - pi0), pw3 = lerp(pc[pi0][2], pc[Math.min(pi0 + 1, 7)][2], pi2 - pi0); o += P(blob(ppx + (r() - 0.5) * pw3 * 0.8, ppy + (r() - 0.5) * 3, 1 + (ppy - 146) * 0.02, 0.6 + (ppy - 146) * 0.008, r, { n: 5 }), i % 3 ? '#b8825a' : '#fff0c0', 'opacity=".8"'); }
  /* long shadows falling toward us across the path */
  o += P('M' + pt(300, 232) + 'L' + pt(380, 228) + 'L' + pt(402, 262) + 'L' + pt(292, 264) + 'Z', c.bg(c.id(), 0, 0, 0, 1, [[0, '#4a2c28', 0], [1, '#4a2c28', 0.22]]));
  /* edge grass beside the path */
  for (i = 0; i < 20; i++) { var pq = pc[1 + (i % 5)], sgn = i % 2 ? 1 : -1, pxx = pq[0] + sgn * (pq[2] * 0.55 + 1 + r() * 4), pyy = pq[1] + 1 + r() * 2; for (j = 0; j < 4; j++) o += blade(c, pxx + j * 1.8, pyy, 5 + r() * 7 + pq[2] * 0.14, j % 2 ? '#a89a3c' : '#7a8a30', sgn < 0); }
  /* mid-field panicles */
  for (i = 0; i < 6; i++) {
    var mx = 130 + r() * 380, my = 196 + r() * 40;
    if (Math.abs(mx - 345) < 46 + (my - 190) * 0.3 && my < 232) continue;
    var ms = 0.5 + (my - 190) / 80;
    o += panicle(c, mx, my + 8, 24 * ms + r() * 6, (r() - 0.5) * 6, (r() < 0.5 ? -1 : 1) * (8 + r() * 6) * ms, 0.6 * ms + 0.2, 8, '#fff0a0');
  }
  for (i = 0; i < 6; i++) { var qx = i < 3 ? 262 + i * 14 : 392 + (i - 3) * 14, qy = 240 + (i % 3) * 6; o += panicle(c, qx, qy + 10, 34 + (i % 2) * 8, (i < 3 ? -1 : 1) * 3, (i < 3 ? -1 : 1) * (10 + i % 3 * 3), 0.95, 9, '#fff4b0'); }
  /* foreground: large heavy heads framing both sides */
  var FH = [[200, 270, 118, -8, -34, 1.9], [236, 272, 92, 8, 28, 1.65], [440, 272, 112, 8, 36, 1.85], [410, 272, 80, -6, -26, 1.55], [384, 274, 48, 3, 18, 1.3], [158, 272, 100, 4, 28, 1.7], [484, 272, 100, -4, -30, 1.75]];
  var fgl = '';
  for (i = 0; i < FH.length; i++) { var fh = FH[i]; for (j = 0; j < 3; j++) fgl += leaf(c, fh[0] + (j - 1) * 3, 270, 70 + ((i + j) % 3) * 16, (j - 1) * 30 + (i % 2 ? 8 : -8), 0.9, LG); }
  o += fgl;
  for (i = 0; i < 8; i++) { var gx3 = i < 18 ? -4 + r() * 200 : 400 + r() * 250; o += blade(c, gx3, 266, 24 + r() * 30, i % 3 ? '#a8a038' : '#7a8a30', gx3 > 320); }
  for (i = 0; i < FH.length; i++) { var f = FH[i]; o += panicle(c, f[0], f[1], f[2], f[3], f[4], f[5] * 1.15, 16, '#fff8c8'); }
  /* floating grain seeds and glints in the light */
  for (i = 0; i < 16; i++) {
    var sx4 = 150 + r() * 360, sy4 = 70 + r() * 170;
    if (sy4 > 124 && sy4 < 150 && r() < 0.7) continue;
    var sa4 = r() * 6.28, ss4 = 0.35 + r() * 0.7;
    if (i % 3 === 0) o += glow(c, sx4, sy4, 5 + ss4 * 5, '#fff2b0', 0.65) + U(c, 'gr', sx4, sy4, sa4, ss4, null, '#fff0a0');
    else if (i % 3 === 1) o += P(blob(sx4, sy4, 0.8 + r() * 0.8, 0.8 + r() * 0.8, r, { n: 4 }), '#fff6c0', 'opacity=".85"');
    else o += spark(c, sx4, sy4, 0.25 + r() * 0.4, '#fff6c8');
  }
  o += P('M-10,150L650,150L650,264L-10,264Z', c.rg(c.id(), 340, 220, 420, [[0, '#7a3a14', 0], [0.6, '#7a3a14', 0], [1, '#5a2a14', 0.4]]));
  o += glow(c, SX, SY, 180, '#ffe08a', 0.25);
  var flt = blurF(u + 'rb', 2.4) + blurF(u + 'fa', 0.9);
  return wrap(c, o, flt);
}

var mine = { 1: s1, 13: s13 };
A.scene = function (n) { return mine[n] ? mine[n]('x4a4' + (++cc) + '_') : base(n); };
})();
