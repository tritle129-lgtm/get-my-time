/* QUIZ1 art: hand-built storybook SVGs (ink-and-wash). window.QUIZ_ART = {scene, motif, animal, mini, fx} */
(function () {
'use strict';
var CALL = 0;
var INK = '#43302d';

/* ---------- small tools ---------- */
function RNG(seed) { var a = (seed * 2654435761) >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function F(n) { return Math.round(n * 10) / 10; }
function pt(x, y) { return F(x) + ',' + F(y); }
function sm(p, closed, k) { /* Catmull-Rom through points -> cubic Bezier path */
  k = k == null ? 1 : k; var n = p.length, d = 'M' + pt(p[0][0], p[0][1]), m = closed ? n : n - 1;
  for (var i = 0; i < m; i++) {
    var p0 = p[closed ? (i - 1 + n) % n : Math.max(i - 1, 0)], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[closed ? (i + 2) % n : Math.min(i + 2, n - 1)];
    d += 'C' + pt(p1[0] + (p2[0] - p0[0]) / 6 * k, p1[1] + (p2[1] - p0[1]) / 6 * k) + ' ' + pt(p2[0] - (p3[0] - p1[0]) / 6 * k, p2[1] - (p3[1] - p1[1]) / 6 * k) + ' ' + pt(p2[0], p2[1]);
  }
  return d + (closed ? 'Z' : '');
}
function blob(cx, cy, rx, ry, r, o) {
  o = o || {}; var n = o.n || 8, irr = o.irr == null ? 0.13 : o.irr, rot = o.rot || 0, a0 = r() * 6.283, p = [], cs = Math.cos(rot), sn = Math.sin(rot);
  for (var i = 0; i < n; i++) { var a = a0 + i / n * 6.2832, k = 1 + (r() - 0.5) * 2 * irr, x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k; p.push([cx + x * cs - y * sn, cy + x * sn + y * cs]); }
  return sm(p, true);
}
function hill(r, x0, x1, base, amp, bot, o) {
  o = o || {}; var n = o.n || 7, ph = r() * 6, p = [];
  for (var i = 0; i <= n; i++) p.push([x0 + (x1 - x0) * i / n, base + amp * ((r() - 0.5) * 1.1 + Math.sin(i * (o.f || 1.1) + ph) * 0.55)]);
  return sm(p, false) + 'L' + pt(x1, bot) + 'L' + pt(x0, bot) + 'Z';
}
function wob(x0, y0, x1, y1, amp, r, n) { /* wobbly open line */
  n = n || 4; var p = [[x0, y0]], dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L;
  for (var i = 1; i < n; i++) { var t = i / n, j = (r() - 0.5) * 2 * amp; p.push([x0 + dx * t + nx * j, y0 + dy * t + ny * j]); }
  p.push([x1, y1]); return sm(p, false);
}
function poly(pts, rd, j, r) { /* soft hand-cut polygon: rounded corners, bowed sides */
  var n = pts.length, q = [], i, a, b, c;
  for (i = 0; i < n; i++) q.push([pts[i][0] + (r() - 0.5) * 2 * j, pts[i][1] + (r() - 0.5) * 2 * j]);
  function lp(p1, p2, t) { return [p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t]; }
  var A = [], B = [];
  for (i = 0; i < n; i++) { var pr = q[(i + n - 1) % n], nx = q[(i + 1) % n]; A.push(lp(q[i], pr, rd)); B.push(lp(q[i], nx, rd)); }
  var d = 'M' + pt(A[0][0], A[0][1]);
  for (i = 0; i < n; i++) {
    d += 'Q' + pt(q[i][0], q[i][1]) + ' ' + pt(B[i][0], B[i][1]);
    a = B[i]; b = A[(i + 1) % n]; c = [(a[0] + b[0]) / 2 + (r() - 0.5) * j, (a[1] + b[1]) / 2 + (r() - 0.5) * j];
    d += 'Q' + pt(c[0], c[1]) + ' ' + pt(b[0], b[1]);
  }
  return d + 'Z';
}
function place(d, x, y, ang, sx, sy) { /* transform a path template (pairs written x,y) */
  var ca = Math.cos(ang || 0), sa = Math.sin(ang || 0); sx = sx == null ? 1 : sx; sy = sy == null ? sx : sy;
  return d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (m, a, b) { var px = a * sx, py = b * sy; return pt(x + px * ca - py * sa, y + px * sa + py * ca); });
}
function mix(a, b, t) {
  function h(s) { s = s.replace('#', ''); return [parseInt(s.substr(0, 2), 16), parseInt(s.substr(2, 2), 16), parseInt(s.substr(4, 2), 16)]; }
  var A = h(a), B = h(b), o = '#';
  for (var i = 0; i < 3; i++) { var v = Math.round(A[i] + (B[i] - A[i]) * t); o += (v < 16 ? '0' : '') + v.toString(16); }
  return o;
}
function P(d, fill, o) {
  o = o || {};
  return '<path d="' + d + '" fill="' + fill + '"' + (o.s ? ' stroke="' + o.s + '" stroke-width="' + (o.w || 1) + '" stroke-opacity="' + (o.so == null ? 0.55 : o.so) + '" stroke-linejoin="round" stroke-linecap="round"' : '') + (o.op != null ? ' opacity="' + o.op + '"' : '') + (o.x || '') + '/>';
}
function ink(d, w, op, col) { return '<path d="' + d + '" fill="none" stroke="' + (col || INK) + '" stroke-width="' + (w || 1) + '" stroke-linecap="round" stroke-linejoin="round" opacity="' + (op == null ? 0.6 : op) + '"/>'; }
function OL(d, fill, w) { return P(d, fill, { s: INK, w: w || 0.9 }); } /* filled shape with ink outline */

/* ---------- shared pictures ---------- */
function tuft(r, x, y, H, cols, n, w) {
  var s = '';
  for (var i = 0; i < n; i++) {
    var xx = x + (r() - 0.5) * (w || 14), h = H * (0.55 + r() * 0.8), l = (r() - 0.5) * H * 0.6, c = cols[Math.floor(r() * cols.length)];
    s += '<path d="M' + pt(xx - 1.6, y) + 'Q' + pt(xx + l * 0.3, y - h * 0.55) + ' ' + pt(xx + l, y - h) + 'Q' + pt(xx + l * 0.55 + 1, y - h * 0.5) + ' ' + pt(xx + 2, y) + 'Z" fill="' + c + '"/>';
  }
  return s;
}
function cloud(r, x, y, s, fill, op) {
  var o = '<g fill="' + fill + '" opacity="' + (op == null ? 0.9 : op) + '">', k = [[0, 0, 26, 11], [-24, 5, 20, 9], [24, 4, 22, 9], [8, -7, 17, 10], [-10, -4, 15, 9]];
  for (var i = 0; i < k.length; i++) o += '<path d="' + blob(x + k[i][0] * s, y + k[i][1] * s, k[i][2] * s, k[i][3] * s, r, { n: 7, irr: 0.1 }) + '"/>';
  return o + '</g>';
}
function shad(r, x, y, rx, ry, op, col) { return '<path d="' + blob(x, y, rx, ry, r, { n: 7, irr: 0.1 }) + '" fill="' + (col || '#3b2a3d') + '" opacity="' + (op == null ? 0.2 : op) + '"/>'; }
function star4(x, y, s, fill, op) { return '<path d="M' + pt(x, y - s) + 'Q' + pt(x + s * 0.12, y - s * 0.12) + ' ' + pt(x + s, y) + 'Q' + pt(x + s * 0.12, y + s * 0.12) + ' ' + pt(x, y + s) + 'Q' + pt(x - s * 0.12, y + s * 0.12) + ' ' + pt(x - s, y) + 'Q' + pt(x - s * 0.12, y - s * 0.12) + ' ' + pt(x, y - s) + 'Z" fill="' + fill + '"' + (op != null ? ' opacity="' + op + '"' : '') + '/>'; }
function flower(r, x, y, s, col, mid) {
  var o = '', a0 = r() * 6;
  for (var i = 0; i < 5; i++) o += '<path d="' + place('M0,0C4,-7 12,-7 14,-1C13,5 6,6 0,0Z', x, y, a0 + i * 1.2566, s) + '" fill="' + col + '"/>';
  return o + '<path d="' + blob(x, y, 2.2 * s, 2.1 * s, r, { n: 6 }) + '" fill="' + (mid || '#f6d36a') + '"/>';
}
var LEAF = 'M0,0C7,-7 21,-5 30,0.5C21,7 8,5 0,0Z';
function leaf(x, y, L, W, ang, fill, vein) {
  return '<path d="' + place(LEAF, x, y, ang, L / 30, W / 12) + '" fill="' + fill + '" stroke="' + INK + '" stroke-width=".6" stroke-opacity=".4"/>' + (vein ? ink(place('M2,0.3C10,0 20,0.2 28,0.4', x, y, ang, L / 30, W / 12), 0.5, 0.3) : '');
}
function glow(c, name, x, y, rad, col, a) { return '<path d="' + blob(x, y, rad, rad, c.r, { n: 8, irr: 0.04 }) + '" fill="' + c.rg(name, x, y, rad, [[0, col, a == null ? 0.9 : a], [0.45, col, (a == null ? 0.9 : a) * 0.35], [1, col, 0]]) + '"/>'; }
function sunDisc(c, name, x, y, r, cols) {
  return '<path d="' + blob(x, y, r, r, c.r, { n: 9, irr: 0.03 }) + '" fill="' + c.rg(name, x - r * 0.2, y - r * 0.2, r * 1.2, [[0, cols[0]], [0.6, cols[1]], [1, cols[2]]]) + '"/>';
}

/* ---------- context for one picture ---------- */
function Ctx(seed) {
  var u = 'g' + (++CALL), c = { u: u, r: RNG(seed), defs: [] };
  c.id = function (n) { return u + '_' + n; };
  c.url = function (n) { return 'url(#' + u + '_' + n + ')'; };
  function stops(st) { var s = ''; for (var i = 0; i < st.length; i++) s += '<stop offset="' + st[i][0] + '" stop-color="' + st[i][1] + '"' + (st[i][2] != null ? ' stop-opacity="' + st[i][2] + '"' : '') + '/>'; return s; }
  c.lg = function (n, x1, y1, x2, y2, st) { c.defs.push('<linearGradient id="' + u + '_' + n + '" gradientUnits="userSpaceOnUse" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' + stops(st) + '</linearGradient>'); return 'url(#' + u + '_' + n + ')'; };
  c.rg = function (n, cx, cy, rad, st) { c.defs.push('<radialGradient id="' + u + '_' + n + '" gradientUnits="userSpaceOnUse" cx="' + F(cx) + '" cy="' + F(cy) + '" r="' + F(rad) + '">' + stops(st) + '</radialGradient>'); return 'url(#' + u + '_' + n + ')'; };
  return c;
}
function FILT(u) {
  return '<filter id="' + u + '_hand-ink" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.5" xChannelSelector="R" yChannelSelector="G"/></filter>' +
    '<filter id="' + u + '_wc-wash" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .03" numOctaves="3" seed="4" result="t"/><feColorMatrix in="t" type="matrix" values=".3 0 0 0 .8  0 .3 0 0 .8  0 0 .3 0 .8  0 0 0 0 1" result="m"/><feBlend in="SourceGraphic" in2="m" mode="multiply" result="b"/><feComposite in="b" in2="SourceGraphic" operator="in"/></filter>' +
    '<filter id="' + u + '_mist-blur" x="-15%" y="-40%" width="130%" height="180%"><feGaussianBlur stdDeviation="4.5"/></filter>';
}
function HI(c, inner) { return '<g filter="url(#' + c.u + '_hand-ink)">' + inner + '</g>'; }
function WC(c, inner) { return '<g filter="url(#' + c.u + '_wc-wash)">' + inner + '</g>'; }
function MB(c, inner) { return '<g filter="url(#' + c.u + '_mist-blur)">' + inner + '</g>'; }
function sky(c, st) { return '<rect width="640" height="256" fill="' + c.lg('sky', 0, 0, 0, 256, st) + '"/>'; }
function wrapScene(c, body) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice"><defs>' + FILT(c.u) + c.defs.join('') + '</defs>' + body + '</svg>'; }
function wisps(c, y, n, col, op, x0, x1, hh) { /* mist wisps (put inside MB) */
  var s = '', i; for (i = 0; i < n; i++) s += '<path d="' + blob(x0 + (x1 - x0) * (i + c.r() * 0.6) / n, y + (c.r() - 0.5) * 16, 70 + c.r() * 50, hh || 9, c.r, { n: 7, irr: 0.12 }) + '" fill="' + col + '" opacity="' + op + '"/>'; return s;
}

/* ---------- more shared pieces ---------- */
function tree(c, x, y, h, col, trunk, w) {
  var r = c.r; w = w || h * 0.12; var s = '';
  s += '<path d="' + sm([[x - w, y], [x - w * 0.5, y - h * 0.4], [x - w * 0.3, y - h * 0.7], [x + w * 0.3, y - h * 0.7], [x + w * 0.5, y - h * 0.4], [x + w, y]], false) + 'Z" fill="' + (trunk || '#6b4b3a') + '"/>';
  var k = [[0, -0.78, 0.38, 0.26], [-0.22, -0.66, 0.26, 0.2], [0.22, -0.66, 0.26, 0.2], [0, -0.92, 0.26, 0.2]];
  for (var i = 0; i < k.length; i++) s += '<path d="' + blob(x + k[i][0] * h, y + k[i][1] * h, k[i][2] * h, k[i][3] * h, r, { n: 8, irr: 0.16 }) + '" fill="' + mix(col, '#ffffff', i * 0.06) + '"/>';
  return s;
}
function pot(c, x, y, w, h, col) { return OL(poly([[x - w / 2, y - h], [x + w / 2, y - h], [x + w * 0.36, y], [x - w * 0.36, y]], 0.12, 1.2, c.r), col, 0.9); }
function bell(x, y, s, col) { return '<path d="' + place('M-6,0Q-7,-8 0,-12Q7,-8 6,0Q0,2 -6,0Z', x, y, 0, s) + '" fill="' + col + '" stroke="' + INK + '" stroke-width=".7" stroke-opacity=".5"/>'; }
var PETAL = 'M0,0C-9,-8 -10,-24 0,-34C10,-24 9,-8 0,0Z';
var S = {};
function glints(c, n, y0, y1, col, op) { var s = ''; for (var i = 0; i < n; i++) { var gx = 10 + c.r() * 600, gy = y0 + c.r() * (y1 - y0); s += '<path d="' + wob(gx, gy, gx + 20 + c.r() * 36, gy + (c.r() - 0.5) * 3, 1.4, c.r, 3) + '" fill="none" stroke="' + col + '" stroke-width="' + F(1 + c.r()) + '" stroke-linecap="round" opacity="' + op + '"/>'; } return s; }

S[1] = function (c) {
  var r = c.r;
  var s = WC(c, sky(c, [[0, '#f1b3c4'], [0.4, '#f8d3d4'], [0.75, '#fbe9dc'], [1, '#f2ece7']]) +
    glow(c, 'gl', 330, 150, 150, '#ffe2b4', 0.9) + sunDisc(c, 'sd', 330, 150, 34, ['#fffbea', '#ffe3b2', '#f8bf9c']) +
    cloud(r, 130, 58, 1.3, '#fde4e6', 0.75) + cloud(r, 520, 46, 1.5, '#f9d3da', 0.65) + cloud(r, 430, 92, 0.9, '#ffffff', 0.45) +
    P(hill(r, -20, 660, 148, 14, 270), c.lg('h1', 0, 120, 0, 200, [[0, '#cbc1d9'], [1, '#e5d9df']]), { s: INK, w: 0.8, so: 0.25 }) +
    tree(c, 90, 160, 34, '#b0aac6', '#a39fba') + tree(c, 560, 158, 40, '#b0aac6', '#a39fba') +
    P(hill(r, -20, 660, 170, 12, 270), c.lg('h2', 0, 150, 0, 210, [[0, '#b7c4c0'], [1, '#d9ddcf']]), { s: INK, w: 0.8, so: 0.3 }) +
    P(hill(r, -20, 660, 192, 10, 270), c.lg('h3', 0, 170, 0, 230, [[0, '#a3c2a0'], [1, '#cfdcb7']]), { s: INK, w: 0.8, so: 0.3 }));
  s += MB(c, wisps(c, 168, 6, '#fff7f2', 0.7, -40, 680, 11) + wisps(c, 196, 5, '#f9dfe6', 0.6, -40, 680, 10));
  var g = P(hill(r, -20, 660, 222, 9, 270), c.lg('h4', 0, 205, 0, 262, [[0, '#8ab98c'], [1, '#6fa376']]), { s: INK, w: 1, so: 0.45 });
  var i;
  for (i = 0; i < 30; i++) g += tuft(r, 10 + i * 21, 226 + r() * 26, 10 + r() * 10, ['#5d9266', '#7fb083', '#4f8660', '#9bc79a'], 3, 14);
  for (i = 0; i < 11; i++) g += flower(r, 30 + r() * 580, 232 + r() * 20, 0.7 + r() * 0.4, i % 3 ? '#fff4f0' : '#f6a9bf', '#f3d67e');
  return wrapScene(c, s + HI(c, g));
};

S[2] = function (c) {
  var r = c.r, W = poly([[196, 34], [446, 34], [446, 172], [196, 172]], 0.05, 2, r), i;
  c.defs.push('<clipPath id="' + c.id('win') + '"><path d="' + W + '"/></clipPath>');
  var wall = '<rect width="640" height="256" fill="' + c.lg('wall', 0, 0, 0, 256, [[0, '#fbe9d0'], [0.6, '#f8d9bd'], [1, '#f1c3a2']]) + '"/>';
  var out = '<path d="' + W + '" fill="' + c.lg('osky', 0, 34, 0, 172, [[0, '#f9c9a8'], [0.5, '#fbe0c4'], [1, '#e9eadb']]) + '"/><g clip-path="' + c.url('win') + '">' +
    glow(c, 'osun', 400, 70, 60, '#fff1c8', 0.9) + cloud(r, 270, 70, 0.9, '#fff3e6', 0.8) + tree(c, 224, 150, 70, '#9bb985', '#8a6a52') +
    OL(poly([[300, 150], [300, 112], [330, 92], [362, 112], [362, 150]], 0.06, 1.5, r), '#efcfb2') + OL(poly([[292, 114], [330, 84], [370, 114]], 0.04, 1.5, r), '#b9705a') +
    OL(poly([[380, 150], [380, 124], [430, 124], [430, 150]], 0.06, 1.5, r), '#e3bba2') + OL(poly([[374, 126], [405, 106], [436, 126]], 0.04, 1.2, r), '#a8624f') +
    OL(poly([[320, 148], [320, 130], [338, 130], [338, 148]], 0.1, 1, r), '#f7d776') + OL(poly([[392, 148], [392, 134], [406, 134], [406, 148]], 0.1, 1, r), '#f7d776') +
    P(hill(r, 190, 452, 160, 4, 180), '#dfc6ab') + ink(wob(190, 162, 452, 160, 2, r, 6), 0.8, 0.4) + '</g>';
  var frame = OL(poly([[186, 24], [456, 24], [456, 182], [186, 182]], 0.04, 2, r), '#b98d66', 1.1);
  frame = frame + out + OL(poly([[316, 34], [324, 34], [324, 172], [316, 172]], 0.2, 0.8, r), '#b98d66', 0.7) + OL(poly([[196, 98], [446, 98], [446, 105], [196, 105]], 0.2, 0.8, r), '#b98d66', 0.7);
  var sill = OL(poly([[150, 176], [494, 176], [508, 198], [138, 198]], 0.04, 1.5, r), c.lg('sill', 0, 176, 0, 198, [[0, '#d4a77c'], [1, '#a97c58']]), 1) + ink(wob(160, 184, 480, 185, 1.5, r, 6), 0.7, 0.25);
  function drape(x0, dir) {
    var p = [[x0 - dir * 60, -12], [x0 + dir * 24, -12], [x0 + dir * 12, 50], [x0 + dir * 26, 110], [x0 + dir * 10, 180], [x0 + dir * 22, 270], [x0 - dir * 60, 270]];
    return OL(sm(p, true), c.lg('dr' + (dir > 0 ? 'a' : 'b'), x0 - 60, 0, x0 + 30, 0, dir > 0 ? [[0, '#f0a98c'], [1, '#f8cbb2']] : [[0, '#f8cbb2'], [1, '#f0a98c']]), 1) +
      ink(wob(x0 + dir * 4, 0, x0 + dir * 2, 256, 6, r, 5), 0.8, 0.25) + ink(wob(x0 - dir * 22, 0, x0 - dir * 24, 256, 6, r, 5), 0.8, 0.2);
  }
  var pt1 = pot(c, 232, 176, 30, 28, '#d9825d') + leaf(232, 150, 30, 12, -1.9, '#6fae6d', 1) + leaf(232, 150, 28, 11, -1.2, '#5e9e60', 1) + leaf(232, 150, 26, 10, -1.55, '#86bd77', 1) + leaf(232, 150, 22, 9, -2.4, '#6fae6d') + leaf(232, 150, 22, 9, -0.7, '#5e9e60');
  var cup = shad(r, 336, 178, 44, 5, 0.22, '#7a4b2c') + P(blob(322, 172, 38, 6, r, { n: 7, irr: 0.05 }), '#fbeee0', { s: INK, w: 0.8, so: 0.4 }) +
    OL('M294,136Q294,172 322,172Q350,172 350,136Q322,144 294,136Z', c.lg('cup', 294, 0, 350, 0, [[0, '#f9c7a6'], [0.5, '#fde7d3'], [1, '#f2b08a']]), 1) +
    '<path d="M349,144Q374,140 366,160Q360,172 342,166" fill="none" stroke="' + INK + '" stroke-opacity=".5" stroke-width="7" stroke-linecap="round"/><path d="M349,144Q374,140 366,160Q360,172 342,166" fill="none" stroke="#f6c3a0" stroke-width="4.6" stroke-linecap="round"/>' +
    P(blob(322, 137, 28, 4.5, r, { n: 7, irr: 0.05 }), '#c8884f', { s: INK, w: 0.7, so: 0.4 }) +
    P(sm([[303, 150], [310, 160], [320, 164]], false) + 'Z', '#ffffff', { op: 0.35 });
  var steam = '';
  for (i = 0; i < 3; i++) steam += '<path d="' + sm([[308 + i * 14, 128], [316 + i * 14, 110], [306 + i * 14, 94], [316 + i * 14, 76], [310 + i * 14, 58]], false) + '" fill="none" stroke="#fffaf2" stroke-width="' + (6 - i) + '" stroke-linecap="round" opacity=".7"/>';
  return wrapScene(c, WC(c, wall) + HI(c, frame + sill + pt1 + cup + drape(160, 1) + drape(486, -1)) + MB(c, steam));
};

S[3] = function (c) {
  var r = c.r, i, s = sky(c, [[0, '#d9e9d8'], [0.55, '#eef4ea'], [1, '#f5f1e4']]);
  s += glow(c, 'gl', 470, 40, 110, '#fffbe0', 0.7) + cloud(r, 160, 40, 1.1, '#ffffff', 0.7);
  s += P(hill(r, -20, 660, 100, 9, 270), c.lg('h1', 0, 80, 0, 160, [[0, '#94c2a4'], [1, '#b9d8b4']]), { s: INK, w: 0.8, so: 0.3 });
  for (i = 0; i < 16; i++) s += '<path d="' + blob(20 + i * 42 + r() * 20, 118 + r() * 8, 30 + r() * 12, 16 + r() * 6, r, { n: 7, irr: 0.15 }) + '" fill="' + (i % 2 ? '#6ea17a' : '#82b58b') + '"/>';
  s += tree(c, 90, 128, 80, '#79ac84', '#7b6a58') + tree(c, 540, 130, 70, '#6ea17a', '#7b6a58');
  s += P(hill(r, -20, 660, 136, 5, 270), c.lg('g', 0, 130, 0, 256, [[0, '#a6cf9d'], [1, '#85b787']]));
  var path = sm([[300, 137], [320, 137], [350, 158], [374, 184], [362, 210], [394, 234], [440, 264], [200, 264], [256, 234], [296, 210], [298, 186], [284, 160]], true);
  s += OL(path, c.lg('p', 0, 137, 0, 260, [[0, '#f7f3e6'], [1, '#e0d8c3']]), 1);
  for (i = 0; i < 9; i++) { var t = i / 8, x = 308 + Math.sin(t * 3) * 42 - t * 8 + (r() - 0.5) * 16, y = 150 + t * 100; s += P(blob(x, y, 7 + t * 8, 3.5 + t * 4, r, { n: 6 }), '#fffdf6', { s: INK, w: 0.6, so: 0.3 }); }
  var g = '';
  var L = [[60, 252, 110, 50, -1.2, '#4f9468'], [34, 250, 100, 46, -0.7, '#5fa676'], [100, 256, 96, 44, -1.7, '#3f8160'], [20, 240, 90, 40, -0.2, '#6db583'], [150, 258, 80, 38, -1.45, '#5fa676'],
    [590, 254, 110, 50, -1.95, '#4f9468'], [620, 248, 100, 46, -2.5, '#5fa676'], [545, 258, 96, 44, -1.45, '#3f8160'], [630, 236, 90, 40, -2.95, '#6db583'], [490, 260, 80, 38, -1.7, '#5fa676'], [225, 214, 52, 24, -0.9, '#6db583'], [425, 224, 50, 22, -2.3, '#5fa676']];
  for (i = 0; i < L.length; i++) g += leaf(L[i][0], L[i][1], L[i][2], L[i][3], L[i][4], L[i][5], 1);
  var dw = [[110, 170], [86, 190], [58, 160], [132, 200], [40, 196], [74, 214], [530, 172], [558, 194], [588, 162], [510, 204], [606, 198], [570, 220], [250, 184], [236, 200], [412, 200], [434, 208]];
  for (i = 0; i < dw.length; i++) { var q = 2.6 + r() * 2.2; g += '<path d="' + blob(dw[i][0], dw[i][1], q, q * 1.1, r, { n: 6, irr: 0.08 }) + '" fill="' + c.rg('dw' + i, dw[i][0], dw[i][1], q * 1.3, [[0, '#ffffff'], [0.5, '#dff3f4'], [1, '#8cc7cf']]) + '" stroke="#3a6a70" stroke-width=".4" stroke-opacity=".45"/><path d="' + blob(dw[i][0] - q * 0.3, dw[i][1] - q * 0.35, q * 0.3, q * 0.25, r, { n: 5, irr: 0.05 }) + '" fill="#fff"/>'; }
  g += shad(r, 340, 232, 34, 5, 0.22) + P(blob(330, 224, 26, 6, r, { n: 7, irr: 0.08 }), '#ead9b8', { s: INK, w: 0.8, so: 0.5 }) +
    P(sm([[352, 222], [358, 208], [356, 200]], false) + 'L354,202Q354,214 348,224Z', '#ead9b8', { s: INK, w: 0.7, so: 0.4 }) + ink('M356,201Q352,192 348,190', 0.9, 0.6) + ink('M358,203Q362,194 366,192', 0.9, 0.6) +
    P(blob(336, 208, 17, 16, r, { n: 8, irr: 0.07 }), c.rg('sh', 330, 202, 22, [[0, '#f0be85'], [1, '#c8834d']]), { s: INK, w: 1, so: 0.6 }) + ink(sm([[336, 208], [342, 204], [340, 198], [331, 197], [324, 204], [326, 214], [338, 220]], false), 1.1, 0.55);
  for (i = 0; i < 6; i++) g += flower(r, 150 + r() * 340, 160 + r() * 14, 0.6, '#ffffff', '#f6d36a');
  return wrapScene(c, WC(c, s) + HI(c, g));
};

S[4] = function (c) {
  var r = c.r, i, k, s = sky(c, [[0, '#c9e6ee'], [0.6, '#e6f3ef'], [1, '#f1f4e6']]);
  s += cloud(r, 150, 44, 1.2, '#ffffff', 0.8) + cloud(r, 500, 62, 1, '#ffffff', 0.7);
  s += P(hill(r, -20, 660, 112, 12, 270), c.lg('h1', 0, 90, 0, 180, [[0, '#aed3cb'], [1, '#cfe5d4']]), { s: INK, w: 0.7, so: 0.25 });
  s += P(hill(r, -20, 660, 134, 10, 270), c.lg('h2', 0, 110, 0, 190, [[0, '#8cc3ae'], [1, '#b6d9b3']]), { s: INK, w: 0.7, so: 0.3 });
  for (i = 0; i < 9; i++) {
    var x = 40 + i * 70 + r() * 30, w = 8 + r() * 4, top = -8 + r() * 30;
    s += P(sm([[x - w / 2, 170], [x - w / 2 + 1, 90], [x - w / 2, top], [x + w / 2, top], [x + w / 2 - 1, 90], [x + w / 2, 170]], false) + 'Z', i % 2 ? '#7fb995' : '#6aab86', { s: INK, w: 0.6, so: 0.35 });
    for (k = 0; k < 5; k++) s += ink(wob(x - w / 2 - 1, top + 22 + k * 30, x + w / 2 + 1, top + 22 + k * 30, 1, r, 2), 0.9, 0.5);
    for (k = 0; k < 4; k++) s += leaf(x, top + 10 + k * 22, 30, 7, (k % 2 ? -0.4 : -2.7) + (r() - 0.5) * 0.4, '#8fc89b');
  }
  s += P(hill(r, -20, 660, 168, 3, 270), c.lg('wt', 0, 160, 0, 256, [[0, '#b8e1e1'], [0.5, '#7ec5c0'], [1, '#4fa6a8']]), { s: INK, w: 0.8, so: 0.3 });
  s += P(hill(r, -20, 150, 156, 8, 270), c.lg('bl', 0, 140, 0, 256, [[0, '#8dc283'], [1, '#5f9d68']]), { s: INK, w: 0.9, so: 0.4 });
  s += P(hill(r, 490, 660, 154, 8, 270), c.lg('br', 0, 140, 0, 256, [[0, '#8dc283'], [1, '#5f9d68']]), { s: INK, w: 0.9, so: 0.4 });
  var g = P(blob(320, 218, 150, 12, r, { n: 8, irr: 0.08 }), '#2c6e74', { op: 0.25 });
  function by(t) { return 160 - 30 * 4 * t * (1 - t); }
  for (i = 0; i < 12; i++) {
    var t = i / 11, x0 = 100 + 440 * t, y0 = by(t), sl = Math.atan2(by(Math.min(1, t + 0.01)) - y0, 4.4);
    g += OL(poly([[-19, -5], [19, -5], [20, 7], [-20, 7]].map(function (q) { return [x0 + q[0] * Math.cos(sl) - q[1] * Math.sin(sl), y0 + q[0] * Math.sin(sl) + q[1] * Math.cos(sl)]; }), 0.18, 1.2, r), i % 2 ? '#dcb872' : '#c9a35a', 0.9);
  }
  var rail = []; for (i = 0; i <= 10; i++) rail.push([100 + 440 * i / 10, by(i / 10) - 24]);
  g += '<path d="' + sm(rail, false) + '" fill="none" stroke="' + INK + '" stroke-opacity=".5" stroke-width="7" stroke-linecap="round"/><path d="' + sm(rail, false) + '" fill="none" stroke="#7cb26f" stroke-width="5" stroke-linecap="round"/>';
  for (i = 0; i <= 5; i++) { var tt = i / 5, px = 100 + 440 * tt, py = by(tt); g += P(poly([[px - 3, py - 24], [px + 3, py - 24], [px + 3, py + 6], [px - 3, py + 6]], 0.2, 0.8, r), '#7cb26f', { s: INK, w: 0.7, so: 0.5 }); }
  for (i = 0; i < 4; i++) g += P(poly([[130 + i * 120 - 4, 172], [130 + i * 120 + 4, 172], [130 + i * 120 + 4, 208], [130 + i * 120 - 4, 208]], 0.2, 0.8, r), '#9a8049', { s: INK, w: 0.6, so: 0.45 });
  g += glints(c, 14, 184, 250, '#f4fcff', 0.7);
  for (i = 0; i < 12; i++) {
    var rx = (i < 6 ? 10 + i * 18 : 540 + (i - 6) * 18) + r() * 8, rh = 70 + r() * 70, lean = (i < 6 ? 1 : -1) * (6 + r() * 14);
    g += '<path d="M' + pt(rx, 262) + 'Q' + pt(rx + lean * 0.3, 262 - rh * 0.5) + ' ' + pt(rx + lean, 262 - rh) + '" fill="none" stroke="' + (i % 2 ? '#5b9a62' : '#7bb676') + '" stroke-width="2.6" stroke-linecap="round"/>';
    if (i % 3 == 0) g += P(blob(rx + lean, 262 - rh - 6, 3.2, 9, r, { n: 6, irr: 0.08, rot: lean * 0.03 }), '#8a5a3a', { s: INK, w: 0.6, so: 0.5 });
  }
  return wrapScene(c, WC(c, s) + HI(c, g));
};

S[5] = function (c) {
  var r = c.r, i, s = sky(c, [[0, '#f8d7ae'], [1, '#fbefd8']]);
  s += P(poly([[-20, -20], [180, 24], [180, 190], [-20, 270]], 0.03, 3, r), c.lg('wl', 0, 0, 180, 0, [[0, '#e9bd8e'], [1, '#f4d8b0']]), { s: INK, w: 0.9, so: 0.35 });
  s += P(poly([[660, -20], [460, 24], [460, 190], [660, 270]], 0.03, 3, r), c.lg('wr', 460, 0, 660, 0, [[0, '#f4d8b0'], [1, '#e9bd8e']]), { s: INK, w: 0.9, so: 0.35 });
  s += P(poly([[250, 60], [390, 60], [390, 160], [250, 160]], 0.06, 3, r), '#f1dcc0', { s: INK, w: 0.8, so: 0.3 }) + P(poly([[238, 62], [320, 24], [402, 62]], 0.04, 2, r), '#c06a4a', { s: INK, w: 0.8, so: 0.35 });
  s += P(poly([[170, 190], [470, 190], [700, 270], [-60, 270]], 0.02, 2, r), c.lg('gr', 0, 190, 0, 256, [[0, '#e4c698'], [1, '#d3ad7c']]));
  for (i = 0; i < 20; i++) s += P(blob(100 + r() * 440, 200 + r() * 52, 12 + r() * 8, 4 + r() * 2, r, { n: 6 }), '#efd7ad', { s: INK, w: 0.5, so: 0.2, op: 0.7 });
  var g = '';
  function awn(x0, x1, y0, y1, ca, cb, n) {
    var o = '', w = (x1 - x0) / n;
    for (var j = 0; j < n; j++) {
      var a = x0 + j * w, b = a + w, fl = (x0 + x1) / 2, sa = (a - fl) * 0.18, sb = (b - fl) * 0.18;
      o += OL('M' + pt(a + sa * 0.3, y0) + 'Q' + pt((a + b) / 2, y0 - 4) + ' ' + pt(b + sb * 0.3, y0) + 'L' + pt(b + sb, y1) + 'Q' + pt((a + b) / 2 + (sa + sb) / 2, y1 + 11) + ' ' + pt(a + sa, y1) + 'Z', j % 2 ? cb : ca, 0.8);
    } return o;
  }
  function fruit(x, y, col) { return P(blob(x, y, 14, 12, r, { n: 7 }), col, { s: INK, w: 0.6, so: 0.4 }); }
  g += pot(c, 90, 220, 70, 46, '#9a6b45') + fruit(70, 176, '#d9463a') + fruit(94, 172, '#e8863a') + fruit(114, 176, '#d9463a') + awn(30, 190, 84, 112, '#d27a3e', '#fbefd5', 6);
  g += pot(c, 550, 220, 70, 46, '#9a6b45') + fruit(530, 176, '#8fb85a') + fruit(552, 172, '#e9c64f') + fruit(574, 176, '#8fb85a') + awn(450, 610, 84, 112, '#d27a3e', '#fbefd5', 6);
  g += pot(c, 320, 228, 200, 42, '#a8744a');
  g += P(poly([[216, 186], [424, 186], [434, 202], [206, 202]], 0.05, 1.5, r), '#c08a58', { s: INK, w: 0.9, so: 0.5 }) + shad(r, 330, 204, 80, 6, 0.25, '#5a3a22');
  g += P(poly([[250, 100], [258, 100], [258, 186], [250, 186]], 0.2, 1, r), '#8a5b38', { s: INK, w: 0.7, so: 0.45 }) + P(poly([[382, 100], [390, 100], [390, 186], [382, 186]], 0.2, 1, r), '#8a5b38', { s: INK, w: 0.7, so: 0.45 });
  g += awn(224, 416, 64, 96, '#c8453b', '#fbefd5', 8);
  var loaves = [[300, 160, 24, 11, -0.5, '#d9964f'], [330, 156, 26, 12, 0.2, '#e0a15a'], [358, 162, 22, 11, 0.6, '#d28a45'], [316, 150, 22, 10, 0.1, '#e6ad66']];
  for (i = 0; i < loaves.length; i++) { var Lv = loaves[i]; g += P(blob(Lv[0], Lv[1], Lv[2], Lv[3], r, { n: 8, irr: 0.07, rot: Lv[4] }), c.rg('lv' + i, Lv[0] - 6, Lv[1] - 6, 26, [[0, '#f2c27c'], [1, Lv[5]]]), { s: INK, w: 0.9, so: 0.55 }) + ink(place('M-6,-2Q-4,-5 -2,-3', Lv[0], Lv[1], Lv[4], 1), 1, 0.45) + ink(place('M2,-3Q4,-6 6,-4', Lv[0], Lv[1], Lv[4], 1), 1, 0.45); }
  g += P(sm([[284, 160], [290, 186], [330, 192], [372, 186], [378, 160], [330, 168]], true), '#a8743f', { s: INK, w: 1, so: 0.6 });
  for (i = 0; i < 6; i++) g += ink(wob(290 + i * 15, 168, 292 + i * 15, 188, 1.5, r, 2), 0.7, 0.4);
  for (i = 0; i < 4; i++) { var bx = 250 + i * 46; g += ink('M' + pt(bx, 94) + 'Q' + pt(bx + 2, 104) + ' ' + pt(bx, 112), 0.8, 0.6) + bell(bx, 126, 1.1, '#e9b94e') + P(blob(bx, 128, 1.8, 1.8, r, { n: 5 }), '#6b4a22'); }
  var stm = ''; for (i = 0; i < 3; i++) stm += '<path d="' + sm([[304 + i * 22, 142], [310 + i * 22, 128], [302 + i * 22, 114], [310 + i * 22, 100]], false) + '" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linecap="round" opacity=".6"/>';
  return wrapScene(c, WC(c, s) + HI(c, g) + MB(c, stm));
};

S[6] = function (c) {
  var r = c.r, i, s = sky(c, [[0, '#7cc4ee'], [0.55, '#b8e1f5'], [1, '#f6f1dc']]);
  s += cloud(r, 110, 50, 1.5, '#ffffff', 0.85) + cloud(r, 520, 40, 1.3, '#ffffff', 0.8) + cloud(r, 330, 118, 1.1, '#ffffff', 0.55) + cloud(r, 600, 112, 0.9, '#ffffff', 0.5);
  function kite(x, y, ang, sc, ca, cb, tailc, sx, sy) {
    var o = '<path d="M' + pt(x, y + 36 * sc) + 'Q' + pt((x + sx) / 2 + 30, (y + sy) / 2) + ' ' + pt(sx, sy) + '" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width=".9"/>';
    var tl = [[0, 36], [-6, 52], [6, 66], [-8, 80], [4, 94], [-6, 108]].map(function (q) { return [x + (q[0] * Math.cos(ang) - q[1] * Math.sin(ang)) * sc, y + (q[0] * Math.sin(ang) + q[1] * Math.cos(ang)) * sc]; });
    o += '<path d="' + sm(tl, false) + '" fill="none" stroke="' + tailc + '" stroke-width="2.4" stroke-linecap="round"/>';
    for (var j = 2; j < tl.length; j += 2) o += '<path d="' + place('M0,0C-5,-4 -9,2 -5,5C-2,3 0,2 0,0C5,-4 9,2 5,5C2,3 0,2 0,0Z', tl[j][0], tl[j][1], j, sc * 0.9) + '" fill="' + (j % 4 ? ca : cb) + '"/>';
    o += P(place('M0,-28Q-13,-18 -18,-4Q-10,16 0,36L0,-28Z', x, y, ang, sc), ca, { s: INK, w: 0.9, so: 0.55 }) + P(place('M0,-28Q13,-18 18,-4Q10,16 0,36L0,-28Z', x, y, ang, sc), cb, { s: INK, w: 0.9, so: 0.55 });
    return o + ink(place('M0,-28Q1,0 0,36', x, y, ang, sc), 0.8, 0.45) + ink(place('M-17,-4Q0,-2 17,-4', x, y, ang, sc), 0.8, 0.45);
  }
  s += kite(210, 78, -0.3, 1.1, '#ee6f57', '#f9a58c', '#ee6f57', 300, 232) + kite(350, 48, 0.2, 1.25, '#f7cf5c', '#fff3c4', '#f2a93b', 330, 232) + kite(470, 106, 0.45, 1, '#4fb7c9', '#ee6f57', '#4fb7c9', 380, 236);
  s += P(hill(r, -20, 660, 204, 12, 270), c.lg('h1', 0, 180, 0, 256, [[0, '#a9dc92'], [1, '#86c874']]), { s: INK, w: 0.8, so: 0.3 });
  var g = P(hill(r, -20, 660, 226, 14, 270, { f: 0.8 }), c.lg('h2', 0, 200, 0, 262, [[0, '#8fd07c'], [1, '#62b068']]), { s: INK, w: 1, so: 0.45 });
  for (i = 0; i < 40; i++) g += tuft(r, 8 + i * 16, 226 + r() * 28, 9 + r() * 10, ['#6bb868', '#83c872', '#58a460'], 3, 12);
  for (i = 0; i < 18; i++) g += flower(r, 20 + r() * 600, 234 + r() * 18, 0.6 + r() * 0.4, ['#ff8f78', '#fff6e8', '#f7d561'][i % 3], '#f7d561');
  for (i = 0; i < 8; i++) g += '<path d="' + place('M0,0C4,-5 12,-4 14,0C10,5 3,5 0,0Z', 40 + r() * 560, 60 + r() * 120, r() * 6, 0.8) + '" fill="#fbb6c4" opacity=".85"/>';
  for (i = 0; i < 4; i++) g += '<path d="' + wob(60 + i * 140 + r() * 40, 150 + r() * 40, 150 + i * 140 + r() * 40, 150 + r() * 40, 3, r, 4) + '" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".5"/>';
  return wrapScene(c, WC(c, s) + HI(c, g));
};

S[7] = function (c) {
  var r = c.r, i, s = sky(c, [[0, '#2f5f48'], [0.5, '#4d7f55'], [1, '#6f9a58']]);
  s += glow(c, 'gl', 470, 20, 230, '#ffe9a0', 0.55);
  function trunk(x, w, col, top, ol) {
    var p = [[x - w / 2, 270], [x - w / 2 + 2, 190], [x - w * 0.4, 100], [x - w * 0.42, top], [x + w * 0.42, top], [x + w * 0.4, 100], [x + w / 2 - 2, 190], [x + w / 2, 270]];
    var o = P(sm(p, false) + 'Z', col, ol ? { s: INK, w: 1, so: 0.5 } : null);
    if (ol) for (var j = 0; j < 3; j++) o += ink(wob(x - w * 0.3 + j * w * 0.3, 0, x - w * 0.3 + j * w * 0.3 + (r() - 0.5) * 6, 256, 4, r, 6), 0.9, 0.3);
    return o;
  }
  var far = ''; for (i = 0; i < 8; i++) far += trunk(30 + i * 85 + r() * 30, 20 + r() * 12, '#5f8a63', -10, false);
  s += '<g opacity=".7">' + far + '</g>' + P(hill(r, -20, 660, 160, 8, 270), '#3f6e48', { op: 0.6 });
  var xs = [58, 196, 300, 460, 590], ws = [58, 40, 34, 52, 44];
  for (i = 0; i < xs.length; i++) s += trunk(xs[i], ws[i], i % 2 ? '#5a4535' : '#4b3a2e', -10, true);
  for (i = 0; i < 22; i++) s += '<path d="' + blob(i * 31 + r() * 16, 2 + r() * 26, 36 + r() * 22, 16 + r() * 12, r, { n: 8, irr: 0.2 }) + '" fill="' + ['#274f3c', '#2f5f46', '#3a7048'][i % 3] + '"/>';
  var sh = '', shx = [[360, 40], [430, 36], [500, 30], [560, 34]];
  for (i = 0; i < shx.length; i++) sh += '<path d="' + sm([[shx[i][0], 0], [shx[i][0] + shx[i][1], 0], [shx[i][0] + shx[i][1] - 120, 256], [shx[i][0] - 160, 256]], true, 0.2) + '" fill="' + c.lg('sh' + i, shx[i][0], 0, shx[i][0] - 140, 256, [[0, '#fff1b0', 0.7], [1, '#ffe27a', 0]]) + '"/>';
  s += MB(c, sh);
  s += P(hill(r, -20, 660, 214, 12, 270), c.lg('fl', 0, 196, 0, 262, [[0, '#5d8c44'], [1, '#3f6a38']]), { s: INK, w: 0.9, so: 0.4 });
  for (i = 0; i < 9; i++) s += '<path d="' + blob(40 + r() * 560, 224 + r() * 24, 20 + r() * 20, 5 + r() * 4, r, { n: 7 }) + '" fill="#f6df8a" opacity=".35"/>';
  var g = shad(r, 330, 236, 90, 9, 0.3, '#1f2a18') + P(blob(330, 196, 78, 54, r, { n: 9, irr: 0.08 }), c.rg('mo', 310, 160, 100, [[0, '#9cc860'], [1, '#527c36']]), { s: INK, w: 1.1, so: 0.55 });
  g += P(blob(332, 206, 38, 36, r, { n: 9, irr: 0.1 }), c.rg('hol', 332, 214, 46, [[0, '#120e0a'], [0.7, '#2a2016'], [1, '#4a3a22']]), { s: INK, w: 1, so: 0.6 }) + P(blob(332, 224, 20, 8, r, { n: 6 }), '#ffe08a', { op: 0.25 });
  for (i = 0; i < 12; i++) g += tuft(r, 270 + r() * 120, 188 + r() * 40, 9, ['#a8d068', '#79ad4b', '#c2e07c'], 2, 10);
  for (i = 0; i < 4; i++) { var fx = [150, 220, 450, 520][i]; for (var kk = 0; kk < 7; kk++) g += leaf(fx, 246, 54 - kk * 2, 9, -1.1 - kk * 0.3 + (i > 1 ? 0.8 : 0), '#5f9a4c', 1); }
  var mu = [[420, 228], [436, 232], [150, 236]];
  for (i = 0; i < 3; i++) g += pot(c, mu[i][0], mu[i][1], 5, 12, '#f1e5c8') + P(blob(mu[i][0], mu[i][1] - 13, 10, 6, r, { n: 7, irr: 0.08 }), i == 2 ? '#e2ad5c' : '#d9573f', { s: INK, w: 0.7, so: 0.5 });
  for (i = 0; i < 7; i++) g += leaf(60 + r() * 520, 40 + r() * 170, 14, 6, r() * 6, '#f1c64d');
  return wrapScene(c, WC(c, s) + HI(c, g));
};

S[8] = function (c) {
  var r = c.r, i, k, s = sky(c, [[0, '#cde9e4'], [0.35, '#e9f4ec'], [1, '#d9efe9']]);
  s += P(hill(r, -20, 660, 92, 8, 270), c.lg('h1', 0, 70, 0, 130, [[0, '#7fb3a0'], [1, '#a5cdb7']]), { s: INK, w: 0.7, so: 0.3 });
  for (i = 0; i < 6; i++) { var wx = 50 + i * 120 + r() * 30; s += tree(c, wx, 104, 54, '#67a08c', '#6b6a55'); for (k = 0; k < 5; k++) s += '<path d="' + wob(wx - 20 + k * 10, 70, wx - 22 + k * 10, 104 + r() * 6, 3, r, 3) + '" fill="none" stroke="#7fb59c" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>'; }
  s += P(hill(r, -20, 660, 106, 3, 270), c.lg('wt', 0, 100, 0, 256, [[0, '#8fd0c6'], [0.5, '#4fb0aa'], [1, '#2d8a8e']])) + glints(c, 14, 114, 250, '#d6f4ee', 0.45);
  function pad(x, y, rx, ry, cl) {
    var pts = [], n = 9;
    for (var j = 0; j < n; j++) { var a = 0.45 + (6.283 - 0.45) * j / (n - 1), kk = 1 + (r() - 0.5) * 0.12; pts.push([x + Math.cos(a) * rx * kk, y + Math.sin(a) * ry * kk]); }
    var o = shad(r, x + 4, y + ry * 0.35, rx, ry * 0.7, 0.2, '#0d4a50');
    o += P(sm(pts, false) + 'L' + pt(x + rx * 0.04, y) + 'Z', c.rg('pd' + Math.round(x), x - rx * 0.3, y - ry * 0.3, rx * 1.4, [[0, '#8fcf86'], [1, cl]]), { s: INK, w: 0.9, so: 0.5 });
    for (var v = 0; v < 6; v++) { var av = 1 + v * 0.95; o += ink('M' + pt(x, y) + 'L' + pt(x + Math.cos(av) * rx * 0.85, y + Math.sin(av) * ry * 0.85), 0.5, 0.25); }
    return o;
  }
  var g = pad(180, 196, 62, 22, '#3f8f5b') + pad(500, 216, 70, 24, '#3f8f5b') + pad(430, 164, 40, 14, '#4d9a64') + pad(250, 152, 34, 12, '#4d9a64') + pad(330, 196, 56, 20, '#4d9a64');
  var rpc = [[330, 190, 90, 17], [430, 164, 62, 11], [180, 196, 84, 14]];
  for (i = 0; i < rpc.length; i++) g += '<path d="' + blob(rpc[i][0], rpc[i][1], rpc[i][2], rpc[i][3], r, { n: 9, irr: 0.04 }) + '" fill="none" stroke="#e9fbf7" stroke-width="1.2" opacity=".55"/>';
  var fx = 330, fy = 178, ang = [-1.05, -0.55, 0, 0.55, 1.05];
  g += shad(r, fx + 6, fy + 8, 48, 8, 0.2, '#0d4a50');
  for (i = 0; i < 5; i++) g += '<path d="' + place(PETAL, fx, fy, ang[i], 1.15 - Math.abs(ang[i]) * 0.1) + '" fill="' + c.lg('lp' + i, fx - 20, fy - 40, fx + 20, fy, [[0, '#fbd3e0'], [1, '#ef95b3']]) + '" stroke="' + INK + '" stroke-width=".8" stroke-opacity=".5"/>';
  for (i = 0; i < 3; i++) g += '<path d="' + place(PETAL, fx, fy + 2, [-0.5, 0, 0.5][i], 0.95) + '" fill="' + c.lg('lq' + i, fx - 20, fy - 30, fx + 20, fy, [[0, '#ffe7ee'], [1, '#f4a3bf']]) + '" stroke="' + INK + '" stroke-width=".8" stroke-opacity=".5"/>' + ink(place('M0,-6C0,-14 0,-22 0,-28', fx, fy + 2, [-0.5, 0, 0.5][i], 0.95), 0.5, 0.25);
  g += P(blob(fx, fy - 6, 8, 5, r, { n: 6 }), '#f3c74a', { s: INK, w: 0.6, so: 0.5 });
  g += '<path d="M248,156Q246,150 248,148" fill="none" stroke="#4a8d62" stroke-width="2.4"/>' + P(place('M0,0C-6,-6 -6,-16 0,-24C6,-16 6,-6 0,0Z', 248, 150, 0, 1), '#f2a2bd', { s: INK, w: 0.7, so: 0.5 });
  g += shad(r, 438, 184, 24, 4, 0.25, '#0d4a50') + P(blob(430, 176, 22, 10, r, { n: 8, irr: 0.07 }), c.lg('fb', 0, 164, 0, 186, [[0, '#a5d65e'], [1, '#6aa83f']]), { s: INK, w: 1, so: 0.6 }) +
    P(blob(452, 178, 10, 6, r, { n: 7, irr: 0.07, rot: -0.3 }), '#78b648', { s: INK, w: 0.8, so: 0.5 }) + P(blob(410, 180, 9, 5, r, { n: 7, irr: 0.07 }), '#78b648', { s: INK, w: 0.8, so: 0.5 }) +
    P(blob(420, 168, 6, 6, r, { n: 7, irr: 0.07 }), '#b5de6e', { s: INK, w: 0.8, so: 0.5 }) + P(blob(436, 166, 6, 6, r, { n: 7, irr: 0.07 }), '#b5de6e', { s: INK, w: 0.8, so: 0.5 }) +
    P(blob(421, 167, 2.4, 2.8, r, { n: 6, irr: 0.05 }), '#2a2a22') + P(blob(437, 165, 2.4, 2.8, r, { n: 6, irr: 0.05 }), '#2a2a22') + ink('M416,176Q428,182 442,176', 0.9, 0.6) + P(blob(430, 182, 10, 3, r, { n: 6 }), '#e8f3b8', { op: 0.55 });
  var dx = 396, dy = 96, wing = 'M0,0C8,-10 26,-12 36,-6C26,0 10,2 0,0Z', wa = [-0.35, 0.35, -2.8, 2.8];
  g += '<g opacity=".8">';
  for (i = 0; i < 4; i++) g += '<path d="' + place(wing, dx, dy, wa[i], i < 2 ? 1 : 0.9) + '" fill="#e2f2ff" stroke="' + INK + '" stroke-width=".6" stroke-opacity=".45"/>';
  g += '</g>' + P(sm([[dx - 22, dy + 2], [dx - 8, dy], [dx + 4, dy - 1], [dx + 24, dy - 2], [dx + 46, dy - 1]], false) + 'L' + pt(dx + 46, dy + 1) + 'Q' + pt(dx + 20, dy + 3) + ' ' + pt(dx, dy + 3) + 'Q' + pt(dx - 10, dy + 5) + ' ' + pt(dx - 22, dy + 2) + 'Z', '#2f8fb5', { s: INK, w: 0.7, so: 0.5 }) + P(blob(dx - 24, dy + 2, 4.5, 4, r, { n: 6, irr: 0.06 }), '#e56b5a', { s: INK, w: 0.6, so: 0.5 });
  for (i = 0; i < 6; i++) { var rx = [30, 60, 585, 610, 20, 600][i], rh = 90 + (i % 3) * 20, dr = rx < 300 ? 1 : -1; g += '<path d="M' + pt(rx, 262) + 'Q' + pt(rx + dr * 8, 262 - rh * 0.5) + ' ' + pt(rx + dr * 14, 262 - rh) + '" fill="none" stroke="#3f7f58" stroke-width="2.6" stroke-linecap="round"/>' + (i % 2 ? P(blob(rx + dr * 14, 262 - rh - 8, 3.4, 10, r, { n: 6, irr: 0.07 }), '#7a4f30', { s: INK, w: 0.6, so: 0.5 }) : ''); }
  return wrapScene(c, WC(c, s) + HI(c, g));
};

S[9] = function (c) {
  var r = c.r, i, s = sky(c, [[0, '#c9e8f2'], [0.6, '#eaf5e6'], [1, '#f7f4d6']]);
  s += cloud(r, 480, 46, 1.3, '#ffffff', 0.8) + P(hill(r, -20, 660, 128, 10, 270), c.lg('h1', 0, 110, 0, 190, [[0, '#b7d9a8'], [1, '#d3e6b2']]), { s: INK, w: 0.7, so: 0.25 });
  for (i = 0; i < 18; i++) s += '<path d="' + blob(i * 38 + r() * 14, 146 + r() * 10, 30 + r() * 10, 18 + r() * 5, r, { n: 8, irr: 0.15 }) + '" fill="' + ['#4f8f4a', '#5fa056', '#478542'][i % 3] + '"/>';
  for (i = 0; i < 26; i++) s += '<path d="' + blob(r() * 640, 128 + r() * 30, 7 + r() * 6, 5, r, { n: 6, irr: 0.15 }) + '" fill="#8cc765" opacity=".8"/>';
  s += P(hill(r, -20, 660, 178, 5, 270), c.lg('gr', 0, 160, 0, 256, [[0, '#a9d86a'], [1, '#78b657']])) + shad(r, 290, 214, 190, 26, 0.22, '#2a5a2c');
  var g = shad(r, 236, 232, 50, 8, 0.3, '#2a4a24');
  g += P(sm([[170, 270], [186, 220], [190, 160], [180, 110], [214, 90], [252, 108], [240, 160], [246, 220], [262, 270]], true), c.lg('tk', 170, 0, 260, 0, [[0, '#8a6244'], [0.5, '#a67c58'], [1, '#6f4e36']]), { s: INK, w: 1.1, so: 0.6 });
  for (i = 0; i < 4; i++) g += ink(wob(196 + i * 12, 232, 198 + i * 10, 112, 3, r, 5), 0.9, 0.3);
  var cn = [[210, 40, 120, 56, '#5da04c'], [120, 56, 80, 40, '#4c8f44'], [300, 60, 80, 40, '#6aaf55'], [180, 80, 70, 30, '#4c8f44'], [250, 90, 70, 28, '#5da04c'], [210, 10, 90, 34, '#7bc063'], [130, 20, 60, 28, '#6aaf55'], [290, 20, 60, 30, '#5da04c']];
  for (i = 0; i < cn.length; i++) g += '<path d="' + blob(cn[i][0], cn[i][1], cn[i][2], cn[i][3], r, { n: 10, irr: 0.14 }) + '" fill="' + c.rg('cn' + i, cn[i][0] - 20, cn[i][1] - 20, cn[i][2] * 1.2, [[0, mix(cn[i][4], '#e6f08a', 0.35)], [1, cn[i][4]]]) + '" stroke="' + INK + '" stroke-width=".8" stroke-opacity=".3"/>';
  for (i = 0; i < 12; i++) g += '<path d="' + blob(100 + r() * 220, 20 + r() * 80, 8 + r() * 8, 5 + r() * 4, r, { n: 6 }) + '" fill="#fff6a8" opacity=".5"/>';
  g += P(poly([[330, 200], [520, 200], [566, 244], [296, 244]], 0.03, 2, r), '#fff3cc', { s: INK, w: 1, so: 0.5 });
  var lx = function (y, u) { var t = (y - 200) / 44; return 330 + (296 - 330) * t + (520 + (566 - 520) * t - 330 - (296 - 330) * t) * u; };
  for (var rr = 0; rr < 2; rr++) for (var cc = 0; cc < 6; cc++) if ((rr + cc) % 2 == 0) {
    var y0 = 200 + rr * 22, y1 = y0 + 22;
    g += P(poly([[lx(y0, cc / 6), y0], [lx(y0, (cc + 1) / 6), y0], [lx(y1, (cc + 1) / 6), y1], [lx(y1, cc / 6), y1]], 0.1, 0.8, r), '#f5d462', { op: 0.85 });
  }
  g += shad(r, 410, 206, 46, 6, 0.28, '#4a3a1a') + P(sm([[372, 190], [376, 168], [448, 168], [452, 190], [410, 198]], true), '#b98349', { s: INK, w: 1, so: 0.6 });
  for (i = 0; i < 7; i++) g += ink(wob(380 + i * 11, 172, 382 + i * 10, 194, 1.5, r, 2), 0.7, 0.35);
  g += '<path d="M378,172Q412,128 446,172" fill="none" stroke="#7a4d22" stroke-opacity=".6" stroke-width="5" stroke-linecap="round"/><path d="M378,172Q412,130 446,172" fill="none" stroke="#c99a5a" stroke-width="3.4" stroke-linecap="round"/>';
  g += P(blob(470, 198, 12, 10, r, { n: 8, irr: 0.06 }), c.rg('ap', 466, 194, 14, [[0, '#f27a62'], [1, '#c43d38']]), { s: INK, w: 0.8, so: 0.55 }) + leaf(470, 188, 12, 5, -0.9, '#5da04c') + ink('M470,188Q471,184 473,182', 1, 0.6);
  g += P(blob(344, 224, 24, 9, r, { n: 8, irr: 0.07, rot: 0.1 }), '#e0a962', { s: INK, w: 0.9, so: 0.55 }) + ink('M332,222Q336,218 340,222 M346,220Q350,216 354,220', 0.9, 0.45);
  for (i = 0; i < 12; i++) g += flower(r, 20 + r() * 600, 200 + r() * 50, 0.6, ['#fff6e8', '#f9d46a', '#f6a9bf'][i % 3], '#f3b84a');
  return wrapScene(c, WC(c, s) + HI(c, g));
};

S[10] = function (c) {
  var r = c.r, i, s = sky(c, [[0, '#cfe9ef'], [0.5, '#eaf5ee'], [1, '#f9f1da']]);
  s += cloud(r, 140, 44, 1.2, '#ffffff', 0.85) + cloud(r, 520, 36, 1.3, '#ffffff', 0.75);
  s += P(hill(r, -20, 660, 104, 2, 270), c.lg('sea', 0, 100, 0, 170, [[0, '#6cc7cb'], [0.5, '#8fdad3'], [1, '#c4ece0']]));
  s += P(sm([[470, 106], [490, 90], [520, 84], [556, 94], [580, 106]], false) + 'Z', '#8fb7ac', { s: INK, w: 0.7, so: 0.3 });
  s += P(poly([[250, 106], [250, 82], [268, 106]], 0.1, 1, r), '#fffaf0', { s: INK, w: 0.6, so: 0.35 }) + P(poly([[244, 108], [270, 108], [264, 114], [250, 114]], 0.1, 1, r), '#c8604a', { s: INK, w: 0.6, so: 0.35 });
  s += glints(c, 12, 112, 156, '#ffffff', 0.55);
  var foam = sm([[-20, 166], [60, 158], [130, 170], [210, 160], [300, 172], [390, 160], [480, 172], [560, 160], [660, 168]], false);
  s += '<path d="' + foam + 'L660,270L-20,270Z" fill="' + c.lg('wet', 0, 160, 0, 200, [[0, '#d9c49a'], [1, '#ecdab0']]) + '"/>';
  s += '<path d="' + foam + '" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity=".9"/><path d="' + sm([[-20, 160], [70, 152], [140, 162], [215, 152], [300, 164], [395, 152], [485, 164], [565, 152], [660, 160]], false) + '" fill="none" stroke="#e9fbf8" stroke-width="3" opacity=".8"/>';
  s += P(hill(r, -20, 660, 196, 8, 270), c.lg('sand', 0, 180, 0, 262, [[0, '#f4e4bd'], [1, '#e8cf9b']]));
  var g = '';
  for (i = 0; i < 8; i++) g += '<path d="' + wob(r() * 600, 204 + r() * 48, 60 + r() * 600, 204 + r() * 48, 2, r, 4) + '" fill="none" stroke="#c9ad76" stroke-width="1" opacity=".35"/>';
  for (i = 0; i < 40; i++) g += '<path d="' + blob(r() * 640, 200 + r() * 56, 1.4, 1.2, r, { n: 5 }) + '" fill="#b99a64" opacity=".5"/>';
  g += shad(r, 336, 236, 52, 7, 0.28, '#6a4a22');
  g += P(sm([[290, 222], [296, 204], [318, 192], [346, 188], [372, 196], [380, 214], [364, 232], [330, 238], [300, 234]], true), c.rg('cn', 330, 200, 70, [[0, '#fde3d0'], [1, '#e8a98a']]), { s: INK, w: 1.1, so: 0.6 });
  g += P(sm([[352, 190], [368, 178], [386, 174], [388, 188], [376, 200]], true), '#f3c1a4', { s: INK, w: 0.9, so: 0.55 });
  g += ink(sm([[348, 206], [362, 202], [364, 214], [350, 222], [330, 218], [326, 204], [340, 194], [362, 192]], false), 1.1, 0.5);
  for (i = 0; i < 5; i++) g += P(place('M0,0L5,-12L10,0Z', 300 + i * 17, 200 - (i % 2) * 2 - 3, -0.1, 0.7), '#f5cdb4', { s: INK, w: 0.6, so: 0.45 });
  g += P(sm([[292, 224], [276, 226], [286, 234], [300, 232]], true), '#f5cdb4', { s: INK, w: 0.8, so: 0.5 });
  g += shad(r, 440, 244, 34, 5, 0.25, '#6a4a22');
  var pts = []; for (i = 0; i <= 7; i++) { var a = Math.PI + 0.1 + (Math.PI - 0.2) * i / 7; pts.push([440 + Math.cos(a) * 36, 238 + Math.sin(a) * 34]); }
  var scd = 'M' + pt(430, 240) + 'L' + pt(pts[0][0], pts[0][1]);
  for (i = 0; i < 7; i++) { var A = pts[i], B = pts[i + 1]; scd += 'Q' + pt((A[0] + B[0]) / 2 + (A[0] + B[0] - 880) * 0.04, (A[1] + B[1]) / 2 - 5) + ' ' + pt(B[0], B[1]); }
  scd += 'L' + pt(450, 240) + 'Q' + pt(440, 244) + ' ' + pt(430, 240) + 'Z';
  g += P(scd, c.rg('sc', 440, 220, 46, [[0, '#fde9d9'], [1, '#f1b79b']]), { s: INK, w: 1, so: 0.6 });
  for (i = 1; i < 7; i++) g += ink('M' + pt(440, 240) + 'Q' + pt((440 + pts[i][0]) / 2 + 2, (240 + pts[i][1]) / 2) + ' ' + pt(pts[i][0], pts[i][1] + 3), 0.8, 0.35);
  g += P(poly([[430, 240], [450, 240], [447, 247], [433, 247]], 0.3, 0.6, r), '#e7a98a', { s: INK, w: 0.6, so: 0.4 });
  g += shad(r, 236, 238, 18, 4, 0.25, '#6a4a22') + P(sm([[228, 236], [222, 216], [234, 196], [244, 216], [244, 236]], true), '#f2d9bf', { s: INK, w: 0.9, so: 0.55 }) + ink('M224,226Q234,222 244,226 M226,214Q234,210 242,214 M229,204Q234,201 239,204', 0.8, 0.45);
  for (i = 0; i < 6; i++) g += P(blob(120 + i * 70 + r() * 30, 236 + r() * 14, 6 + r() * 6, 4 + r() * 3, r, { n: 7, irr: 0.12 }), ['#b9b3a8', '#d0c7b6', '#a39d92'][i % 3], { s: INK, w: 0.6, so: 0.4 });
  g += '<path d="' + sm([[560, 176], [548, 190], [568, 204], [552, 220], [570, 232]], false) + '" fill="none" stroke="#4d7a52" stroke-width="3.4" stroke-linecap="round" opacity=".9"/><path d="' + sm([[580, 180], [590, 196], [574, 210]], false) + '" fill="none" stroke="#5f8d5c" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>';
  return wrapScene(c, WC(c, s) + HI(c, g));
};

function rgb(c, n, st) { var s = ''; for (var i = 0; i < st.length; i++) s += '<stop offset="' + st[i][0] + '" stop-color="' + st[i][1] + '" stop-opacity="' + (st[i][2] == null ? 1 : st[i][2]) + '"/>'; c.defs.push('<radialGradient id="' + c.id(n) + '">' + s + '</radialGradient>'); return c.url(n); }
function tiles(c, x0, x1, y0, y1, col, w) { var o = ''; for (var y = y0, j = 0; y < y1; y += 7, j++) for (var x = x0 + (j % 2) * w / 2; x < x1 - w * 0.6; x += w) o += ink('M' + pt(x, y) + 'Q' + pt(x + w / 2, y + 7) + ' ' + pt(x + w, y), 0.9, 0.5, col); return o; }
function books(c, x0, x1, yb, h) {
  var r = c.r, x = x0, o = '', cols = ['#8a3b2a', '#c88a3c', '#3f6a6b', '#6a4a7a', '#b9582f', '#d9b25f', '#4a5a3a', '#a86b4a', '#2f4a63', '#d3c19a'];
  while (x < x1 - 12) {
    var w = 8 + r() * 9, hh = h - 4 + r() * 14, tilt = r() < 0.12 ? (r() - 0.5) * 0.35 : 0, col = cols[Math.floor(r() * cols.length)];
    var pts = [[x, yb], [x + w, yb], [x + w, yb - hh], [x, yb - hh]].map(function (q) { return [x + (q[0] - x) * Math.cos(tilt) - (q[1] - yb) * Math.sin(tilt), yb + (q[0] - x) * Math.sin(tilt) + (q[1] - yb) * Math.cos(tilt)]; });
    o += OL(poly(pts, 0.1, 0.5, r), col, 0.6) + ink('M' + pt(pts[0][0] + w * 0.25, pts[0][1] - hh * 0.8) + 'L' + pt(pts[0][0] + w * 0.25 + 1, pts[0][1] - hh * 0.3), 0.8, 0.35, '#fff3d0');
    x += w + 0.5 + (tilt ? 6 : 0);
  }
  return o;
}
function lantern(c, x, y, s, k) {
  var r = c.r, o = '<path d="' + blob(x, y, 30 * s, 30 * s, r, { n: 8, irr: 0.04 }) + '" fill="' + c.url('lgl') + '"/>';
  o += P(blob(x, y, 10 * s, 12.5 * s, r, { n: 8, irr: 0.05 }), c.rg('lb' + k, x, y, 14 * s, [[0, '#ffe08a'], [0.55, '#ff9a3c'], [1, '#d63f27']]), { s: INK, w: 0.8, so: 0.5 });
  o += ink('M' + pt(x - 4 * s, y - 11 * s) + 'Q' + pt(x - 9 * s, y) + ' ' + pt(x - 4 * s, y + 11 * s), 0.7, 0.35) + ink('M' + pt(x + 4 * s, y - 11 * s) + 'Q' + pt(x + 9 * s, y) + ' ' + pt(x + 4 * s, y + 11 * s), 0.7, 0.35);
  o += P(poly([[x - 5 * s, y - 14 * s], [x + 5 * s, y - 14 * s], [x + 4 * s, y - 11 * s], [x - 4 * s, y - 11 * s]], 0.2, 0.3, r), '#3a2323') + P(poly([[x - 4 * s, y + 11 * s], [x + 4 * s, y + 11 * s], [x + 3 * s, y + 14 * s], [x - 3 * s, y + 14 * s]], 0.2, 0.3, r), '#3a2323');
  return o + ink(wob(x, y + 14 * s, x + s * 0.8, y + 24 * s, s * 0.6, r, 2), 1 * s, 0.7, '#e2a33a');
}

S[11] = function (c) {
  var r = c.r, i, s = sky(c, [[0, '#9aabbd'], [0.6, '#c2ced6'], [1, '#d7dcdc']]);
  s += cloud(r, 140, 40, 1.8, '#dfe6ea', 0.6) + cloud(r, 480, 30, 2, '#cdd7de', 0.6);
  s += P(poly([[40, 100], [140, 80], [150, 200], [30, 200]], 0.05, 3, r), '#aab6c3', { op: 0.6 }) + P(poly([[520, 90], [620, 76], [620, 200], [510, 200]], 0.05, 3, r), '#aab6c3', { op: 0.6 });
  s += OL(poly([[-10, 60], [196, 60], [196, 202], [-10, 202]], 0.02, 3, r), '#7f8e9f', 0.9) + OL(poly([[-30, 66], [50, 16], [150, 16], [216, 66]], 0.04, 2, r), '#5d6f82', 1) + tiles(c, -20, 206, 22, 64, '#2f3d4d', 14);
  s += OL(poly([[496, 56], [680, 56], [680, 202], [496, 202]], 0.02, 3, r), '#7f8e9f', 0.9) + OL(poly([[480, 62], [540, 12], [660, 12], [690, 62]], 0.04, 2, r), '#5d6f82', 1) + tiles(c, 480, 690, 18, 60, '#2f3d4d', 14);
  s += OL(poly([[232, 96], [468, 96], [468, 204], [232, 204]], 0.02, 3, r), '#9aa7b5', 0.9) + OL(poly([[214, 100], [286, 36], [414, 36], [486, 100]], 0.04, 2, r), '#667a8e', 1) + tiles(c, 220, 486, 42, 98, '#2f3d4d', 14);
  s += OL(poly([[18, 90], [90, 90], [90, 150], [18, 150]], 0.12, 1.5, r), '#f2c86a', 0.8) + OL(poly([[560, 96], [630, 96], [630, 150], [560, 150]], 0.12, 1.5, r), '#e6bb5c', 0.8);
  s += glow(c, 'wg', 340, 160, 120, '#ffd47a', 0.55);
  var g = OL(poly([[272, 126], [408, 126], [408, 186], [272, 186]], 0.05, 1.5, r), c.lg('wn', 0, 126, 0, 186, [[0, '#ffe29a'], [1, '#f5b84e']]), 1.1) + ink('M340,126L340,186 M272,156L408,156', 1.6, 0.5, '#6a4a2a');
  g += P(sm([[272, 126], [284, 150], [276, 186], [262, 186], [262, 126]], true), '#7c9a8c', { s: INK, w: 0.8, so: 0.4, op: 0.85 });
  var awn = ''; for (i = 0; i < 8; i++) { var a = 258 + i * 28; awn += OL('M' + pt(a, 108) + 'L' + pt(a + 28, 108) + 'L' + pt(a + 31, 126) + 'Q' + pt(a + 15, 134) + ' ' + pt(a - 3, 126) + 'Z', i % 2 ? '#e8e1cc' : '#5f8e8a', 0.8); }
  g += awn + OL(poly([[256, 188], [424, 188], [430, 196], [250, 196]], 0.1, 1, r), '#8a6a4a', 0.8);
  var jc = ['#e9a85a', '#8fb7a0', '#d96f5a', '#f0d27a', '#9fb6d6'];
  for (i = 0; i < 5; i++) { var jx = 280 + i * 30; g += shad(r, jx + 4, 189, 11, 2, 0.25, '#2a1a10') + P(sm([[jx - 9, 186], [jx - 10, 172], [jx - 5, 164], [jx + 5, 164], [jx + 10, 172], [jx + 9, 186]], true), jc[i], { s: INK, w: 0.9, so: 0.55 }) + P(poly([[jx - 5, 160], [jx + 5, 160], [jx + 5, 165], [jx - 5, 165]], 0.2, 0.5, r), '#8a6a4a', { s: INK, w: 0.6, so: 0.5 }) + P(sm([[jx - 6, 170], [jx - 5, 178]], false), 'none', { s: '#fff', w: 1.4, so: 0.6 }); }
  g += P(hill(r, -20, 660, 204, 3, 270), c.lg('gd', 0, 200, 0, 256, [[0, '#6f7f90'], [1, '#8c9aa8']]));
  g += P(blob(340, 232, 110, 13, r, { n: 9, irr: 0.07 }), c.lg('pd', 0, 220, 0, 246, [[0, '#ffd88a'], [1, '#b9a98e']]), { s: INK, w: 0.8, so: 0.35, op: 0.85 }) + P(blob(150, 228, 56, 8, r, { n: 8, irr: 0.07 }), '#9eb1c3', { op: 0.8 }) + P(blob(540, 236, 60, 9, r, { n: 8, irr: 0.07 }), '#9eb1c3', { op: 0.8 });
  var rp = [[310, 232, 22, 4], [352, 236, 30, 5], [150, 228, 14, 3], [540, 236, 16, 3], [420, 228, 18, 3]];
  for (i = 0; i < rp.length; i++) g += '<path d="' + blob(rp[i][0], rp[i][1], rp[i][2], rp[i][3], r, { n: 8, irr: 0.04 }) + '" fill="none" stroke="#ffffff" stroke-width="1" opacity=".7"/>';
  for (i = 0; i < 36; i++) { var rx = r() * 660, ry = r() * 230; g += '<path d="' + wob(rx, ry, rx - 6, ry + 20, 0.6, r, 2) + '" fill="none" stroke="#f1f6fa" stroke-width="1" stroke-linecap="round" opacity=".5"/>'; }
  return wrapScene(c, WC(c, s) + HI(c, g));
};

S[12] = function (c) {
  var r = c.r, i, k;
  var s = '<rect width="640" height="256" fill="' + c.lg('wall', 0, 0, 0, 256, [[0, '#46301f'], [0.75, '#6b4830'], [1, '#573a27']]) + '"/>';
  for (i = 0; i < 16; i++) s += ink('M' + pt(20 + i * 40, 0) + 'L' + pt(20 + i * 40 + (r() - 0.5) * 3, 206), 7, 0.06, '#24140c');
  s += glow(c, 'lg', 352, 120, 210, '#ffc062', 0.6) + glow(c, 'wgl', 90, 90, 150, '#fff0c0', 0.3);
  /* floor */
  s += P(hill(r, -20, 660, 206, 2, 270), c.lg('fl', 0, 200, 0, 256, [[0, '#8f603a'], [1, '#583821']]), { s: INK, w: 0.8, so: 0.4 });
  for (i = -9; i <= 9; i++) s += ink('M' + pt(320 + i * 32, 208) + 'L' + pt(320 + i * 62, 258), 0.8, 0.22);
  s += ink('M0,203L640,203', 8, 0.8, '#33200f');
  /* window */
  s += P(poly([[34, 26], [140, 26], [140, 150], [34, 150]], 0.03, 1.5, r), '#3a2518', { s: INK, w: 1.2, so: 0.6 });
  s += P(poly([[42, 34], [132, 34], [132, 142], [42, 142]], 0.03, 1, r), c.lg('win', 0, 34, 0, 142, [[0, '#b5d5e0'], [0.6, '#f7e7b8'], [1, '#fbd98e']]));
  s += P(hill(r, 42, 132, 118, 6, 142), '#9ab68a', { op: 0.65 }) + cloud(r, 82, 62, 0.65, '#ffffff', 0.85);
  s += ink('M87,34L87,142M42,88L132,88', 3, 0.9, '#3a2518');
  /* rug + light patch */
  s += P(blob(240, 240, 180, 17, r, { n: 10, irr: 0.04 }), '#8f3a30', { s: INK, w: 1, so: 0.5 }) + P(blob(240, 240, 152, 13, r, { n: 10, irr: 0.04 }), '#d9a04a', { op: 0.5 }) + P(blob(240, 240, 126, 9, r, { n: 10, irr: 0.04 }), '#7a2f2a', { op: 0.6 });
  s += P('M' + pt(62, 216) + 'L' + pt(150, 216) + 'L' + pt(262, 252) + 'L' + pt(118, 254) + 'Z', c.lg('beam', 90, 214, 250, 252, [[0, '#fff3c0', 0.34], [1, '#fff3c0', 0.04]]));

  var g = '';
  /* picture */
  g += OL(poly([[196, 20], [262, 20], [262, 56], [196, 56]], 0.05, 1, r), '#3a2a22', 1) + P(poly([[201, 25], [257, 25], [257, 51], [201, 51]], 0.03, 0.6, r), c.lg('pic', 0, 25, 0, 51, [[0, '#f3cf90'], [1, '#d7a766']])) + P(hill(r, 201, 257, 40, 4, 51), '#8c6a45', { op: 0.85 }) + P(hill(r, 201, 257, 46, 2, 51), '#6e8a52', { op: 0.9 });
  /* curtains + sill + plant */
  g += P(sm([[30, 24], [54, 24], [50, 70], [56, 110], [48, 160], [28, 162], [32, 100]], true, 0.8), c.lg('cur', 30, 0, 56, 0, [[0, '#9a4f44'], [1, '#c4806a']]), { s: INK, w: 0.9, so: 0.5 }) + P(sm([[146, 24], [122, 24], [126, 70], [120, 110], [128, 160], [148, 162], [144, 100]], true, 0.8), c.lg('cur2', 146, 0, 120, 0, [[0, '#9a4f44'], [1, '#c4806a']]), { s: INK, w: 0.9, so: 0.5 });
  g += OL(poly([[26, 150], [150, 150], [154, 160], [22, 160]], 0.1, 1, r), '#7a5236', 0.9) + pot(c, 88, 150, 16, 11, '#b5532f');
  for (i = 0; i < 5; i++) g += leaf(88, 140, 16 + r() * 6, 5, -Math.PI / 2 + (i - 2) * 0.5, i % 2 ? '#5f8f4a' : '#6fa055', 1);
  /* bookshelf */
  g += OL(poly([[388, 14], [630, 14], [630, 206], [388, 206]], 0.01, 1.5, r), '#4a2e1c', 1.2) + P(poly([[398, 22], [620, 22], [620, 200], [398, 200]], 0.01, 0.6, r), '#2a180e');
  var yb = [66, 108, 150, 192], hm = [38, 36, 38, 36];
  function bk(x, y, w, h, tl, col) {
    var px = x + w, p = [[-w, 0], [0, 0], [0, -h], [-w, -h]].map(function (q) { return [px + q[0] * Math.cos(tl) - q[1] * Math.sin(tl), y + q[0] * Math.sin(tl) + q[1] * Math.cos(tl)]; });
    var o = '<path d="M' + pt(p[0][0], p[0][1]) + 'L' + pt(p[1][0], p[1][1]) + 'L' + pt(p[2][0], p[2][1]) + 'Q' + pt((p[2][0] + p[3][0]) / 2, p[2][1] - (r() - 0.3) * 1.6) + ' ' + pt(p[3][0], p[3][1]) + 'Z" fill="' + col + '" stroke="' + INK + '" stroke-width=".55" stroke-opacity=".55" stroke-linejoin="round"/>';
    if (w > 9) o += ink('M' + pt(p[0][0] + (p[3][0] - p[0][0]) * 0.12 + 1, p[0][1] + (p[3][1] - p[0][1]) * 0.12) + 'L' + pt(p[1][0] + (p[2][0] - p[1][0]) * 0.12 - 1, p[1][1] + (p[2][1] - p[1][1]) * 0.12), 0.9, 0.55, '#f0d28a') + ink('M' + pt(p[0][0] + (p[3][0] - p[0][0]) * 0.8 + 1, p[0][1] + (p[3][1] - p[0][1]) * 0.8) + 'L' + pt(p[1][0] + (p[2][0] - p[1][0]) * 0.8 - 1, p[1][1] + (p[2][1] - p[1][1]) * 0.8), 0.9, 0.5, '#f0d28a');
    if (w > 11 && r() < 0.6) o += P('M' + pt((p[0][0] + p[1][0]) / 2 - 3, y - h * 0.5 + 3) + 'l6,0l0,7l-6,0Z', '#f3e2b0', { op: 0.7 });
    return o;
  }
  var cols = ['#9a3b2a', '#d49a3c', '#3f7b78', '#6a4a7a', '#c4602f', '#e6c36a', '#56703c', '#b87a52', '#2f4f73', '#d9c79e', '#8a2f3c'];
  for (k = 0; k < 4; k++) {
    var x = 402, xe = (k == 1) ? 560 : (k == 2 ? 590 : 612);
    while (x < xe) {
      var w = 7 + r() * 8, hh = hm[k] * (0.6 + r() * 0.4), col = cols[Math.floor(r() * cols.length)];
      if (r() < 0.1 && x < xe - 40) { var tl = 0.28 + r() * 0.14; g += bk(x, yb[k], w, hh, tl, col); x += w + hh * Math.sin(tl) * 0.95 + 1; } else { g += bk(x, yb[k], w, hh, 0, col); x += w + 0.4; }
    }
    if (k == 1) g += pot(c, 595, yb[k], 20, 14, '#b5532f') + leaf(595, yb[k] - 14, 20, 6, -1.9, '#5f8f4a', 1) + leaf(595, yb[k] - 14, 22, 6, -1.2, '#6fa055', 1) + leaf(595, yb[k] - 14, 18, 6, -1.55, '#7ab05a', 1);
    if (k == 2) { for (i = 0; i < 3; i++) g += OL(poly([[592 - i, yb[k] - i * 8], [618 + i, yb[k] - i * 8], [618 + i, yb[k] - 7 - i * 8], [592 - i, yb[k] - 7 - i * 8]], 0.15, 0.6, r), cols[(i * 3 + 1) % cols.length], 0.6); }
    if (k == 3) g += OL(poly([[590, 192], [616, 192], [616, 168], [590, 168]], 0.05, 0.6, r), '#e8cf94', 0.7) + P(poly([[594, 188], [612, 188], [612, 172], [594, 172]], 0.05, 0.4, r), '#8fb0a0');
    g += OL(poly([[394, yb[k]], [624, yb[k]], [624, yb[k] + 6], [394, yb[k] + 6]], 0.15, 0.6, r), '#8f6741', 0.8) + P(poly([[400, yb[k] + 6], [620, yb[k] + 6], [620, yb[k] + 14], [400, yb[k] + 14]], 0.2, 1, r), '#120804', { op: 0.35 });
  }
  g += P('M398,22L620,22L620,200L398,200Z', c.lg('shd', 398, 0, 620, 0, [[0, '#000000', 0], [1, '#150a05', 0.38]]));
  /* armchair */
  g += shad(r, 252, 230, 112, 9, 0.4, '#1c0f08');
  function leg(x, y0, y1) { var m = y0 + (y1 - y0) * 0.5; return P('M' + pt(x - 4, y0) + 'L' + pt(x + 4, y0) + 'L' + pt(x + 3, y0 + 3) + 'Q' + pt(x + 6.5, m) + ' ' + pt(x + 2.5, y1 - 3) + 'L' + pt(x + 3.2, y1) + 'L' + pt(x - 3.2, y1) + 'L' + pt(x - 2.5, y1 - 3) + 'Q' + pt(x - 6.5, m) + ' ' + pt(x - 3, y0 + 3) + 'Z', '#5a3a22', { s: INK, w: 0.8, so: 0.6 }); }
  g += leg(176, 214, 226) + leg(304, 214, 226) + leg(172, 216, 232) + leg(310, 216, 232);
  g += P(sm([[168, 206], [160, 168], [158, 128], [164, 100], [180, 80], [206, 70], [240, 66], [274, 70], [300, 80], [316, 100], [322, 128], [320, 168], [312, 206]], true), c.lg('chb', 160, 66, 320, 206, [[0, '#6d8f60'], [1, '#34503f']]), { s: INK, w: 1.4, so: 0.7 });
  g += P(sm([[200, 190], [198, 112], [205, 86], [240, 76], [275, 86], [282, 112], [280, 190], [240, 194]], true), c.lg('chp', 0, 76, 0, 194, [[0, '#86a876'], [1, '#547552']]), { s: INK, w: 0.9, so: 0.5 });
  g += P(sm([[198, 178], [198, 112], [204, 88], [214, 90], [212, 114], [212, 182]], true), '#1f3326', { op: 0.38 }) + P(sm([[282, 178], [282, 112], [276, 88], [266, 90], [268, 114], [268, 182]], true), '#1f3326', { op: 0.38 });
  g += P(sm([[162, 172], [160, 130], [166, 104], [182, 86], [198, 84], [200, 112], [198, 176]], true), c.lg('wl', 160, 0, 200, 0, [[0, '#4f7250'], [1, '#6a8f60']]), { s: INK, w: 1, so: 0.6 }) + P(sm([[318, 172], [320, 130], [314, 104], [298, 86], [282, 84], [280, 112], [282, 176]], true), c.lg('wr', 320, 0, 280, 0, [[0, '#456646'], [1, '#6a8f60']]), { s: INK, w: 1, so: 0.6 });
  g += ink(sm([[164, 104], [182, 86], [198, 84]], false), 1.5, 0.55, '#d4e8b8') + ink(sm([[316, 104], [298, 86], [282, 84]], false), 1.2, 0.4, '#d4e8b8');
  var bt = [[222, 108], [258, 108], [240, 128], [222, 148], [258, 148], [240, 168]];
  g += ink('M222,108Q240,118 258,108M222,108Q231,128 240,128M258,108Q249,128 240,128M240,128Q231,138 222,148M240,128Q249,138 258,148M222,148Q231,160 240,168M258,148Q249,160 240,168', 0.9, 0.3, '#1f3326');
  for (i = 0; i < bt.length; i++) g += P(blob(bt[i][0], bt[i][1], 2.6, 2.6, r, { n: 5, irr: 0.1 }), '#2c4634', { s: INK, w: 0.4, so: 0.4 });
  /* throw pillow */
  g += P(sm([[190, 148], [226, 152], [224, 188], [190, 184]], true, 0.5), c.lg('pil', 190, 150, 226, 186, [[0, '#e47a50'], [1, '#c4562f']]), { s: INK, w: 0.9, so: 0.6 }) + ink('M196,152L218,186M204,150L224,176', 2.2, 0.5, '#f4d9a0') + P(blob(207, 168, 2.4, 2.4, r, { n: 5 }), '#8a3a24');
  /* seat */
  g += P(sm([[196, 186], [284, 186], [314, 203], [166, 203]], true, 0.4), c.lg('cs', 0, 186, 0, 204, [[0, '#f3c978'], [1, '#d99a48']]), { s: INK, w: 1.1, so: 0.65 }) + P(sm([[166, 203], [314, 203], [316, 215], [240, 221], [164, 215]], true, 0.6), c.lg('cf', 0, 203, 0, 221, [[0, '#d08c40'], [1, '#a8662a']]), { s: INK, w: 1.1, so: 0.65 }) + ink('M168,204Q240,210 312,204', 1, 0.5, '#fff0c0') + ink('M240,187L240,204', 1, 0.25, '#7a4a1a');
  /* rolled arms */
  function arm(sd) {
    var m = function (x) { return sd < 0 ? x : 480 - x; }, o = '';
    o += P(poly([[m(150), 172], [m(188), 170], [m(190), 214], [m(154), 220]], 0.12, 1, r), c.lg('ab' + (sd < 0 ? 'l' : 'r'), m(150), 0, m(190), 0, sd < 0 ? [[0, '#46684a'], [1, '#6a8f60']] : [[0, '#3d5b42'], [1, '#5f8456']]), { s: INK, w: 1.1, so: 0.65 });
    o += P(blob(m(172), 162, 24, 11, r, { n: 8, irr: 0.04, rot: sd < 0 ? -0.22 : 0.22 }), c.lg('ar' + (sd < 0 ? 'l' : 'r'), 0, 150, 0, 174, [[0, '#a2c48c'], [1, '#5f8456']]), { s: INK, w: 1.1, so: 0.65 });
    o += P(blob(m(156), 168, 10, 10, r, { n: 8, irr: 0.04 }), '#7ea06c', { s: INK, w: 1, so: 0.65 }) + ink('M' + pt(m(156), 163) + 'Q' + pt(m(162), 164) + ' ' + pt(m(160), 170) + 'Q' + pt(m(155), 173) + ' ' + pt(m(153), 168), 0.9, 0.5);
    return o;
  }
  g += arm(-1) + arm(1);
  g += OL(poly([[158, 215], [322, 215], [320, 223], [160, 223]], 0.1, 0.8, r), '#33503b', 0.9);
  for (i = 0; i < 28; i++) g += ink('M' + pt(162 + i * 5.7, 223) + 'L' + pt(162 + i * 5.7 + (r() - 0.5), 227 + r() * 2), 0.9, 0.7, '#e0a84e');
  /* standing lamp */
  g += P(blob(354, 232, 60, 8, r, { n: 8, irr: 0.05 }), '#ffcf7a', { op: 0.25 }) + P(blob(354, 229, 16, 5, r, { n: 7, irr: 0.07 }), '#2a1a10', { s: INK, w: 0.8, so: 0.5 });
  g += '<path d="M354,226L353.4,128" fill="none" stroke="#2a1a10" stroke-width="2.8" stroke-linecap="round"/>' + P(blob(354, 212, 4.5, 3.5, r, { n: 6 }), '#4a3220');
  g += P(poly([[336, 126], [372, 126], [362, 94], [346, 94]], 0.1, 1, r), c.lg('sh', 0, 94, 0, 126, [[0, '#fff3c0'], [1, '#f7b84e']]), { s: INK, w: 1, so: 0.55 }) + ink('M346,94L362,94', 1.4, 0.6, '#7a4a1a') + glow(c, 'lgl', 354, 118, 70, '#ffe08a', 0.55);
  g += glow(c, 'lg2', 354, 126, 130, '#ffd488', 0.2);
  return wrapScene(c, WC(c, s) + HI(c, g));
};

S[13] = function (c) {
  var r = c.r, i, k, VX = 340, VY = 118;
  var s = sky(c, [[0, '#f2a874'], [0.38, '#f8cf94'], [0.75, '#fbe6b8'], [1, '#f9eed0']]);
  s += glow(c, 'gl', 470, 100, 200, '#fff0b8', 0.9) + sunDisc(c, 'sd', 470, 100, 34, ['#fffbe0', '#ffe8a0', '#f9c978']) + cloud(r, 190, 48, 1.5, '#fde4c0', 0.75) + cloud(r, 590, 34, 1.1, '#ffe7c2', 0.6) + cloud(r, 60, 80, 0.9, '#fff0d0', 0.6);
  s += P(hill(r, -20, 660, 104, 7, 270), c.lg('h1', 0, 96, 0, 140, [[0, '#b4bfa6'], [1, '#d6d9b0']]), { s: INK, w: 0.6, so: 0.2 });
  s += P(hill(r, -20, 660, 112, 5, 270), c.lg('h2', 0, 104, 0, 140, [[0, '#9db98a'], [1, '#cdd8a2']]), { s: INK, w: 0.6, so: 0.2 });
  for (i = 0; i < 16; i++) { var tx = 10 + i * 40 + r() * 20; s += P(blob(tx, 112, 5 + r() * 4, 6 + r() * 5, r, { n: 6, irr: 0.12 }), i % 3 ? '#7f9d6a' : '#8aa870', { op: 0.85 }); }
  s += P(hill(r, -20, 660, 119, 2, 270), c.lg('fld', 0, 116, 0, 262, [[0, '#ebc66a'], [0.4, '#e6b44e'], [1, '#c98a30']]), { s: INK, w: 0.8, so: 0.35 });
  for (i = -14; i < 18; i++) { var xb = i * 44 - 40; s += P('M' + pt(VX, VY + 3) + 'L' + pt(xb, 264) + 'L' + pt(xb + 22, 264) + 'Z', i % 2 ? '#f6d27a' : '#b07a28', { op: i % 2 ? 0.3 : 0.2 }); }
  var g = '';
  function ptAt(xb, d) { return [VX + (xb - VX) * d, VY + d * 146]; }
  for (i = -14; i < 18; i += 1) { if (i % 3 == 1) continue;
    var xb2 = i * 44 - 40 + 11;
    for (k = 0; k < 5; k++) {
      var d = [0.14, 0.25, 0.4, 0.6, 0.85][k] + (r() - 0.5) * 0.04, q = ptAt(xb2, d);
      if (q[0] < -20 || q[0] > 660) continue;
      g += tuft(r, q[0], q[1], 3 + 15 * d, ['#f6d77a', '#d9a23a', '#b88524', '#a9b85a'], 2, 4 + 10 * d);
    }
  }
  /* path */
  function cxp(d) { return 338 + 70 * d * Math.sin(d * 4.3 - 0.6); }
  function hwp(d) { return 2 + 118 * Math.pow(d, 1.15); }
  function Y(d) { return VY + d * 146; }
  var ds = [0, 0.06, 0.14, 0.25, 0.38, 0.52, 0.67, 0.82, 1.0], pl = [], pr = [];
  for (i = 0; i < ds.length; i++) { pl.push([cxp(ds[i]) - hwp(ds[i]), Y(ds[i])]); pr.unshift([cxp(ds[i]) + hwp(ds[i]), Y(ds[i])]); }
  g += P(sm(pl.concat(pr), true, 0.8), c.lg('pth', 0, 118, 0, 264, [[0, '#f6e2b4'], [1, '#d9ac66']]), { s: INK, w: 0.9, so: 0.35 });
  for (var sd = -1; sd <= 1; sd += 2) {
    var a = [], b = [];
    for (i = 1; i < ds.length; i++) { var dd = ds[i], cc = cxp(dd) + sd * 0.42 * hwp(dd), ww = 0.1 * hwp(dd); a.push([cc - ww, Y(dd)]); b.unshift([cc + ww, Y(dd)]); }
    g += P(sm(a.concat(b), true, 0.8), '#b3813f', { op: 0.55 }) + ink(sm(a, false), 0.7, 0.35, '#fff0c8');
  }
  var td = [0.1, 0.18, 0.27, 0.37, 0.48, 0.6, 0.73, 0.87, 1.0];
  for (i = 0; i < td.length; i++) {
    var dm = td[i], cm = cxp(dm), hm = hwp(dm), gy = Y(dm), gc = ['#6f9440', '#9bb450', '#c5c870', '#7fa04a'];
    g += tuft(r, cm - hm - 2, gy + 1, 4 + 20 * dm, gc, 3, 6 + 12 * dm) + tuft(r, cm + hm + 2, gy + 1, 4 + 20 * dm, gc, 3, 6 + 12 * dm);
    if (i % 2) g += tuft(r, cm + (r() - 0.5) * hm * 0.3, gy, 3 + 12 * dm, gc, 2, 4 + 8 * dm);
  }
  /* hay stacks */
  function hay(x, y, w, h, n) {
    var o = shad(r, x - w * 0.35, y + 1, w * 0.62, h * 0.1, 0.3, '#5a3a14');
    o += P(sm([[x - w / 2, y], [x - w * 0.47, y - h * 0.42], [x - w * 0.3, y - h * 0.8], [x - w * 0.06, y - h], [x + w * 0.18, y - h * 0.86], [x + w * 0.44, y - h * 0.44], [x + w / 2, y], [x, y + h * 0.07]], true, 0.9), c.lg('hy' + n, x - w / 2, 0, x + w / 2, 0, [[0, '#b97a2c'], [0.5, '#e4ac4a'], [1, '#f8d676']]), { s: INK, w: 0.9, so: 0.55 });
    for (var j = 0; j < Math.round(w / 3.2); j++) {
      var yy = y - h * (0.08 + 0.78 * r()), fr = (y - yy) / h, hwid = w * 0.5 * (1 - Math.pow(fr, 1.8)) * 0.85, xx = x + (r() - 0.5) * 2 * hwid, ln = 4 + w * 0.12;
      o += ink('M' + pt(xx, yy) + 'Q' + pt(xx + ln * 0.3, yy - ln * 0.3) + ' ' + pt(xx + ln * 0.5, yy - ln * 0.6), 0.8, 0.35, j % 3 ? '#8a5a1a' : '#fff0b0');
    }
    return o + ink('M' + pt(x - w * 0.46, y - h * 0.16) + 'Q' + pt(x, y - h * 0.04) + ' ' + pt(x + w * 0.46, y - h * 0.16), 1.1, 0.4, '#7a4a14') + ink('M' + pt(x - w * 0.06, y - h) + 'L' + pt(x - w * 0.1, y - h - 5) + 'M' + pt(x - w * 0.02, y - h) + 'L' + pt(x + w * 0.02, y - h - 6) + 'M' + pt(x + w * 0.02, y - h + 1) + 'L' + pt(x + w * 0.1, y - h - 4), 0.9, 0.5, '#9a6a20');
  }
  g += hay(250, 142, 22, 18, 1) + hay(448, 136, 18, 15, 2) + hay(168, 164, 42, 34, 3) + hay(524, 190, 74, 60, 4);
  /* foreground stalks */
  for (i = 0; i < 24; i++) {
    var sx = (i < 12 ? 2 + i * 14 : 446 + (i - 12) * 17) + r() * 8, sh = 60 + r() * 62, ln = (r() - 0.5) * 44, top = [sx + ln, 264 - sh];
    g += '<path d="M' + pt(sx, 264) + 'Q' + pt(sx + ln * 0.2, 264 - sh * 0.6) + ' ' + pt(top[0], top[1]) + '" fill="none" stroke="#a89040" stroke-width="1.6" stroke-linecap="round"/>';
    for (var qq = 0; qq < 6; qq++) g += '<path d="' + blob(top[0] + qq * 1.5 - 4 + ln * 0.05 * qq, top[1] + qq * 4.5, 2.6, 4.2, r, { n: 5, irr: 0.1, rot: 0.4 }) + '" fill="' + (qq % 2 ? '#f3c755' : '#e3a93f') + '"/>';
    g += leaf(sx, 264, 40 + r() * 20, 5, -1.3 + (r() - 0.5) * 0.8, '#a2b05a');
  }
  return wrapScene(c, WC(c, s) + HI(c, g));
};

S[14] = function (c) {
  var r = c.r, i, s = sky(c, [[0, '#5d4287'], [0.3, '#b8588b'], [0.58, '#f0825c'], [0.82, '#f8bf78'], [1, '#fbe0a6']]);
  s += glow(c, 'g1', 330, 168, 250, '#ffd27a', 0.8) + sunDisc(c, 'sd', 330, 168, 76, ['#fff6c8', '#ffcb68', '#f0914d']);
  for (i = 0; i < 6; i++) s += P(blob(60 + i * 110 + r() * 40, 50 + r() * 70, 80 + r() * 40, 5 + r() * 4, r, { n: 8, irr: 0.12 }), ['#f6a5a0', '#c76a9a', '#ffd3a0'][i % 3], { op: 0.55 });
  s += P(hill(r, -20, 660, 168, 10, 270), c.lg('h1', 0, 140, 0, 230, [[0, '#9a5f8f'], [1, '#7a4a80']]), { s: INK, w: 0.8, so: 0.25 });
  s += P(hill(r, -20, 660, 192, 10, 270), c.lg('h2', 0, 170, 0, 250, [[0, '#7a4c80'], [1, '#5f3d70']]), { s: INK, w: 0.8, so: 0.3 });
  var g = P(sm([[-20, 262], [-20, 214], [100, 204], [210, 196], [300, 182], [380, 168], [460, 176], [560, 196], [660, 206], [660, 262]], true), c.lg('h3', 0, 170, 0, 262, [[0, '#6a4478'], [1, '#3a2850']]), { s: INK, w: 1.1, so: 0.5 });
  g += ink(sm([[210, 196], [300, 182], [380, 168], [460, 176]], false), 1.4, 0.5, '#ffd27a');
  for (i = 0; i < 20; i++) g += tuft(r, 40 + i * 30, 232 + r() * 22, 8 + r() * 8, ['#8a5f8a', '#ffb870', '#a86a8a'], 3, 14);
  g += shad(r, 410, 174, 40, 5, 0.35, '#2a1838') + OL(poly([[372, 172], [440, 172], [440, 142], [372, 142]], 0.06, 1.2, r), '#f6c895', 1) + OL(poly([[362, 144], [406, 116], [450, 144]], 0.04, 1.4, r), '#a04e48', 1) + tiles(c, 372, 440, 124, 144, '#5a2a2a', 9);
  g += OL(poly([[420, 122], [432, 122], [432, 104], [420, 104]], 0.1, 0.8, r), '#8a4a3e', 0.9) + OL(poly([[384, 172], [398, 172], [398, 150], [384, 150]], 0.2, 1, r), '#7a4a3a', 0.9) + OL(poly([[408, 164], [426, 164], [426, 150], [408, 150]], 0.12, 1, r), '#ffd36a', 0.9) + glow(c, 'wg', 417, 157, 26, '#ffd36a', 0.6);
  g += '<path d="' + sm([[426, 100], [432, 88], [424, 76], [432, 62], [428, 50]], false) + '" fill="none" stroke="#f9d8c8" stroke-width="5" stroke-linecap="round" opacity=".5"/>';
  g += tree(c, 330, 186, 40, '#7a4a80', '#4a2f55') + tree(c, 490, 184, 34, '#7a4a80', '#4a2f55');
  for (i = 0; i < 9; i++) g += '<path d="' + place('M0,0C4,-5 12,-4 14,0C10,5 3,5 0,0Z', 30 + r() * 580, 60 + r() * 150, r() * 6, 0.8) + '" fill="#ffb3b3" opacity=".8"/>';
  return wrapScene(c, WC(c, s) + HI(c, g));
};

S[15] = function (c) {
  var r = c.r, i, j, k, K0 = 200, VX = 320, VY = 128;
  function W(sd, z, y) { var kz = 1 / (1 + z); return [VX + sd * 1.15 * K0 * kz, VY + y * K0 * kz]; }
  function G(x, z, y) { var kz = 1 / (1 + z); return [VX + x * K0 * kz, VY + (y == null ? 0.9 : y) * K0 * kz]; }
  function Qd(p, fill, o) { var d = ''; for (var n = 0; n < p.length; n++) d += (n ? 'L' : 'M') + pt(p[n][0], p[n][1]); return P(d + 'Z', fill, o); }
  var acc = {};
  function Ln(a, b, w, op, col) { var key = F(w) + '|' + op + '|' + col; (acc[key] = acc[key] || { w: F(w), op: op, col: col, d: '' }).d += 'M' + pt(a[0], a[1]) + 'L' + pt(b[0], b[1]); return ''; }
  function emitLn() { var o = ''; for (var key in acc) o += ink(acc[key].d, acc[key].w, acc[key].op, acc[key].col); return o; }
  var s = sky(c, [[0, '#161743'], [0.22, '#3a2a6a'], [0.36, '#9a4a70'], [0.47, '#f08a5a'], [0.57, '#ffc884'], [1, '#ffd9a0']]);
  rgb(c, 'lgl', [[0, '#ffb25a', 0.6], [0.4, '#ff8a3c', 0.2], [1, '#ff8a3c', 0]]);
  rgb(c, 'lbd', [[0, '#fff0a8'], [0.45, '#ffa23c'], [1, '#d83a24']]);
  rgb(c, 'lby', [[0, '#fffbd0'], [0.5, '#ffd060'], [1, '#f08a2c']]);
  s += glow(c, 'hz', 320, 130, 150, '#ffe0a8', 0.95);
  s += P(hill(r, 170, 470, 124, 3, 150), c.lg('hl', 0, 118, 0, 150, [[0, '#7a5a86'], [1, '#a2708a']]), { op: 0.85 });
  var tw = '';
  for (i = 0; i < 4; i++) tw += P(poly([[320 - 14 + i * 2.5, 112 - i * 8 + 8], [320 + 14 - i * 2.5, 112 - i * 8 + 8], [320 + 10 - i * 2.5, 112 - i * 8], [320 - 10 + i * 2.5, 112 - i * 8]], 0.15, 0.6, r), '#4a3568');
  tw += P('M306,92Q320,60 334,92Z', '#4a3568') + ink('M320,66L320,58', 1.2, 0.8, '#4a3568');
  s += tw;
  var g = '';
  /* wet stone ground */
  g += Qd([G(-1.15, -0.4), G(-1.15, 14), G(1.15, 14), G(1.15, -0.4)], c.lg('gr', 0, 126, 0, 256, [[0, '#f0a070'], [0.3, '#7e4660'], [1, '#1c1838']]));
  g += P(blob(320, 214, 130, 30, r, { n: 9, irr: 0.06 }), '#ff9a4a', { op: 0.2 });
  var zl = [-0.3, 0.3, 0.8, 1.4, 2.2, 3.3, 5, 7.5];
  for (i = 0; i < zl.length; i++) { var a = G(-1.15, zl[i]), b = G(1.15, zl[i]); g += ink('M' + pt(a[0], a[1]) + 'Q' + pt(320, a[1] + 1.5) + ' ' + pt(b[0], b[1]), 0.8, 0.22); }
  for (i = -2; i <= 2; i++) { var a0 = G(i * 0.38, -0.4), b0 = G(i * 0.38, 14); g += Ln(a0, b0, 0.8, 0.16); }
  /* light spill from doorways + walls */
  var segs = [[-0.4, 0.55], [0.55, 1.3], [1.3, 2.2], [2.2, 3.4], [3.4, 5.2], [5.2, 8], [8, 14]];
  var wc = ['#3a2748', '#4a2a3c', '#2c2d55', '#4d3040', '#34305a', '#442a44', '#3a3060'];
  var sd, za, zb, zs, ze, p;
  for (j = 0; j < segs.length; j++) for (sd = -1; sd <= 1; sd += 2) {
    za = segs[j][0]; zb = segs[j][1]; zs = za + (zb - za) * 0.2; ze = za + (zb - za) * 0.62;
    g += Qd([G(sd * 1.15, zs), G(sd * 1.15, ze), G(sd * 0.3, ze + (zb - za) * 0.25), G(sd * 0.3, zs - (zb - za) * 0.1)], '#ffb45a', { op: 0.26 });
  }
  /* reflections of lantern light */
  var strs = [[0.55, -0.95, 0.4, 5], [1.9, -0.8, 0.3, 6], [4.2, -0.7, 0.25, 6]];
  for (j = 2; j >= 0; j--) {
    var sz = strs[j]; for (i = 0; i < sz[3]; i++) { var tq = (i + 0.5) / sz[3], gp = G(-1.15 + 2.3 * tq, sz[0]), R0 = 0.15 * K0 / (1 + sz[0]);
      g += '<path d="' + blob(gp[0], gp[1] + R0 * 0.4, R0 * 0.5, R0 * 1.7, r, { n: 7, irr: 0.08 }) + '" fill="#ffa24a" opacity=".28"/>' + (j == 0 ? '<path d="' + blob(gp[0], gp[1] + R0 * 0.2, R0 * 0.2, R0 * 1.1, r, { n: 6, irr: 0.08 }) + '" fill="#ffe2a0" opacity=".3"/>' : ''); }
  }
  g += glints(c, 8, 150, 254, '#ffd9a0', 0.3);
  /* shop fronts, far to near */
  for (j = segs.length - 1; j >= 0; j--) for (sd = -1; sd <= 1; sd += 2) {
    za = segs[j][0]; zb = segs[j][1]; var dz = zb - za, L = sd < 0;
    g += Qd([W(sd, za, -1.7), W(sd, zb, -1.7), W(sd, zb, 0.9), W(sd, za, 0.9)], c.lg('w' + j + (L ? 'l' : 'r'), L ? 0 : 640, 0, 320, 0, [[0, '#15123a'], [1, '#5c3552']]), { s: INK, w: 0.8, so: 0.5 });
    g += Qd([W(sd, za, -1.7), W(sd, zb, -1.7), W(sd, zb, 0.9), W(sd, za, 0.9)], wc[j], { op: 0.38 });
    g += Qd([W(sd, za, -1.1), W(sd, zb, -1.1), W(sd, zb, -1.7), W(sd, za, -1.7)], '#1c1840', { s: INK, w: 0.8, so: 0.5 }) + Qd([W(sd, za, -0.95), W(sd, zb, -0.95), W(sd, zb, -1.1), W(sd, za, -1.1)], '#2e1e30', { s: INK, w: 0.6, so: 0.5 });
    if (j < 5) for (k = 1; k < 4; k++) g += Ln(W(sd, za + dz * k / 4, -1.7), W(sd, za + dz * k / 4, -1.1), 0.6, 0.3, '#05031a');
    g += Ln(W(sd, za, -0.2), W(sd, zb, -0.2), 1.4, 0.6, '#0e0b26');
    /* doorway */
    zs = za + dz * 0.2; ze = za + dz * 0.62;
    var dm = W(sd, (zs + ze) / 2, 0.45), kd = 1 / (1 + (zs + ze) / 2);
    g += '<path d="' + blob(dm[0], dm[1], 70 * kd + 6, 80 * kd + 6, r, { n: 8, irr: 0.05 }) + '" fill="' + c.url('lgl') + '"/>';
    g += Qd([W(sd, zs, 0.9), W(sd, ze, 0.9), W(sd, ze, 0.0), W(sd, zs, 0.0)], c.lg('dr' + j + (L ? 'l' : 'r'), 0, VY - 0.2 * K0 * kd, 0, VY + 0.9 * K0 * kd, [[0, '#ffe29a'], [1, '#e8863a']]), { s: INK, w: 0.9, so: 0.6 });
    if (j < 4) g += Qd([W(sd, zs + (ze - zs) * 0.1, 0.9), W(sd, ze - (ze - zs) * 0.1, 0.9), W(sd, ze - (ze - zs) * 0.1, 0.55), W(sd, zs + (ze - zs) * 0.1, 0.55)], '#7a3a22', { op: 0.55 });
    g += Qd([W(sd, zs, 0.3), W(sd, ze, 0.3), W(sd, ze, -0.05), W(sd, zs, -0.05)], '#b3382c', { s: INK, w: 0.7, so: 0.5 });
    if (j < 5) for (k = 1; k < 3; k++) g += Ln(W(sd, zs + (ze - zs) * k / 3, 0.3), W(sd, zs + (ze - zs) * k / 3, 0.12), 0.6, 0.55, '#3a0f12');
    /* window */
    var z1 = za + dz * 0.2, z2 = za + dz * 0.8;
    g += Qd([W(sd, z1, -0.3), W(sd, z2, -0.3), W(sd, z2, -0.88), W(sd, z1, -0.88)], c.lg('wi' + j + (L ? 'l' : 'r'), 0, VY - 0.88 * K0 * kd, 0, VY - 0.3 * K0 * kd, [[0, '#ffd486'], [1, '#ff9a4a']]), { s: INK, w: 0.8, so: 0.6 });
    if (j < 5) g += Ln(W(sd, (z1 + z2) / 2, -0.3), W(sd, (z1 + z2) / 2, -0.88), 0.8, 0.5, '#3a1a1a') + Ln(W(sd, z1, -0.59), W(sd, z2, -0.59), 0.8, 0.5, '#3a1a1a');
    g += Ln(W(sd, za, -1.1), W(sd, za, 0.9), 2.2 / (1 + za * 0.5), 0.7, '#0c0924');
  }
  g += emitLn();
  g += glow(c, 'hz2', 320, 124, 100, '#ffd9a0', 0.8);
  /* lantern strings */
  function lant(x, y, R, n) {
    var h = R * 1.18, o = '', e = function () { return (r() - 0.5) * R * 0.08; };
    o += '<path d="' + sm([[x + e(), y - h], [x + R * 0.8, y - h * 0.72 + e()], [x + R + e(), y], [x + R * 0.8, y + h * 0.72 + e()], [x + e(), y + h], [x - R * 0.8, y + h * 0.72 + e()], [x - R + e(), y], [x - R * 0.8, y - h * 0.72 + e()]], true) + '" fill="' + c.url(n % 3 == 2 ? 'lby' : 'lbd') + '" stroke="' + INK + '" stroke-width=".7" stroke-opacity=".55"/>';
    if (R > 6.5) { var ra = [-0.62, -0.3, 0.3, 0.62]; for (var q = 0; q < ra.length; q++) o += ink('M' + pt(x, y - h) + 'Q' + pt(x + ra[q] * R * 1.9, y) + ' ' + pt(x, y + h), 0.6, 0.42, '#8a2018'); o += ink('M' + pt(x - R * 0.9, y - h * 0.1) + 'Q' + pt(x, y + h * 0.1) + ' ' + pt(x + R * 0.9, y - h * 0.1), 0.5, 0.25, '#8a2018'); }
    o += '<path d="' + blob(x - R * 0.28, y - h * 0.3, R * 0.28, h * 0.32, r, { n: 6, irr: 0.1 }) + '" fill="#fff6c8" opacity=".5"/>';
    o += P('M' + pt(x - R * 0.34, y - h) + 'L' + pt(x + R * 0.34, y - h) + 'L' + pt(x + R * 0.28, y - h - R * 0.22) + 'L' + pt(x - R * 0.28, y - h - R * 0.22) + 'Z', '#2a1620', { s: INK, w: 0.4, so: 0.4 }) + P('M' + pt(x - R * 0.3, y + h) + 'L' + pt(x + R * 0.3, y + h) + 'L' + pt(x + R * 0.24, y + h + R * 0.2) + 'L' + pt(x - R * 0.24, y + h + R * 0.2) + 'Z', '#2a1620', { s: INK, w: 0.4, so: 0.4 });
    return o + ink('M' + pt(x, y + h + R * 0.2) + 'L' + pt(x + R * 0.04, y + h + R * 0.9), Math.max(0.8, R * 0.1), 0.85, '#e8b050');
  }
  var lan = [], rope = '', glows = '', nn = 0;
  for (j = 2; j >= 0; j--) {
    var st = strs[j], kz = 1 / (1 + st[0]), R = 0.15 * K0 * kz, pts = [];
    for (i = 0; i <= 8; i++) { var tt = i / 8, gp2 = G(-1.15 + 2.3 * tt, st[0], st[1] + st[2] * 4 * tt * (1 - tt)); pts.push(gp2); }
    rope += ink(sm(pts, false), Math.max(0.9, 1.6 * kz * 1.6), 0.85, '#150c26') + P(blob(pts[0][0], pts[0][1], 2.2 * kz + 1, 2.2 * kz + 1, r, { n: 5 }), '#150c26') + P(blob(pts[8][0], pts[8][1], 2.2 * kz + 1, 2.2 * kz + 1, r, { n: 5 }), '#150c26');
    for (i = 0; i < st[3]; i++) { var t2 = (i + 0.5) / st[3], gq = G(-1.15 + 2.3 * t2, st[0], st[1] + st[2] * 4 * t2 * (1 - t2)); lan.push([gq[0], gq[1] + R * 1.18 + R * 0.55, R, nn++, j]); }
  }
  g += rope;
  for (i = 0; i < lan.length; i++) g += '<path d="' + blob(lan[i][0], lan[i][1], lan[i][2] * 3.3, lan[i][2] * 3.3, r, { n: 8, irr: 0.04 }) + '" fill="' + c.url('lgl') + '"/>';
  for (i = 0; i < lan.length; i++) g += ink('M' + pt(lan[i][0], lan[i][1] - lan[i][2] * 1.4) + 'L' + pt(lan[i][0], lan[i][1] - lan[i][2] * 1.75), 0.7, 0.8, '#150c26');
  for (i = 0; i < lan.length; i++) g += lant(lan[i][0], lan[i][1], lan[i][2], lan[i][3]);
  return wrapScene(c, WC(c, s) + HI(c, g));
};

S[16] = function (c) {
  var r = c.r, i, s = '<rect width="640" height="256" fill="' + c.lg('wall', 0, 0, 0, 256, [[0, '#3a2418'], [0.7, '#5a3a26'], [1, '#43291c']]) + '"/>';
  for (i = 0; i < 14; i++) s += ink(wob(i * 48 + r() * 10, 0, i * 48 + r() * 10, 256, 3, r, 5), 0.8, 0.22);
  s += glow(c, 'gl', 320, 150, 260, '#ff9a3a', 0.6);
  s += OL(poly([[196, 192], [196, 56], [444, 56], [444, 192]], 0.12, 3, r), '#6e5442', 1);
  var blocks = ''; for (i = 0; i < 18; i++) { var bx = 200 + (i % 6) * 40 + ((Math.floor(i / 6)) % 2) * 10, by = 60 + Math.floor(i / 6) * 40; if (bx > 230 && bx < 400 && by > 100) continue; blocks += OL(poly([[bx, by], [bx + 38, by], [bx + 38, by + 36], [bx, by + 36]], 0.12, 1.5, r), ['#8a6d56', '#7a5f4a', '#9a7c62'][i % 3], 0.7); }
  s += blocks;
  s += OL(poly([[168, 58], [472, 58], [472, 76], [168, 76]], 0.1, 1.5, r), '#4f3524', 1);
  s += P(sm([[232, 192], [232, 130], [270, 98], [320, 88], [370, 98], [408, 130], [408, 192]], false) + 'Z', c.lg('fb', 0, 88, 0, 192, [[0, '#1a0f0a'], [1, '#2e1a10']]), { s: INK, w: 1.2, so: 0.7 });
  s += glow(c, 'fg', 320, 170, 90, '#ffb64a', 0.9);
  var fl = '';
  var flames = [['M0,0C-26,-10 -28,-40 -8,-70C-6,-52 6,-50 10,-64C30,-44 28,-12 0,0Z', 320, 184, '#e8541f'], ['M0,0C-18,-8 -18,-30 -4,-50C0,-38 6,-36 8,-44C20,-30 18,-8 0,0Z', 320, 184, '#f79a2d'], ['M0,0C-9,-5 -9,-18 -1,-30C2,-22 6,-20 6,-14C10,-8 6,-2 0,0Z', 320, 184, '#ffd966'],
    ['M0,0C-14,-6 -14,-22 -4,-34C-2,-26 4,-24 6,-30C14,-20 12,-6 0,0Z', 288, 186, '#f06a24'], ['M0,0C-14,-6 -14,-22 -4,-34C-2,-26 4,-24 6,-30C14,-20 12,-6 0,0Z', 352, 186, '#f06a24']];
  for (i = 0; i < flames.length; i++) fl += '<path d="' + place(flames[i][0], flames[i][1], flames[i][2], 0, 1) + '" fill="' + flames[i][3] + '"/>';
  s += fl;
  var lg = P(blob(300, 190, 44, 8, r, { n: 8, irr: 0.06, rot: -0.18 }), '#5a3a22', { s: INK, w: 1, so: 0.6 }) + P(blob(342, 190, 44, 8, r, { n: 8, irr: 0.06, rot: 0.18 }), '#4a2e1a', { s: INK, w: 1, so: 0.6 }) + P(blob(262, 187, 8, 7, r, { n: 7, irr: 0.06 }), '#8a6240', { s: INK, w: 0.7, so: 0.5 });
  s += lg;
  s += P(hill(r, -20, 660, 204, 3, 270), c.lg('fl', 0, 196, 0, 256, [[0, '#4a2e1c'], [1, '#2e1a10']]), { s: INK, w: 0.8, so: 0.4 }) + glow(c, 'fgl', 320, 214, 150, '#ff9a3a', 0.4);
  s += P(blob(320, 232, 250, 24, r, { n: 10, irr: 0.04 }), '#8a3a2a', { s: INK, w: 1, so: 0.5 }) + P(blob(320, 232, 220, 18, r, { n: 10, irr: 0.04 }), '#d9a04a', { op: 0.35 });
  var g = '';
  function bowl(x, y, k) { return shad(r, x + 8, y + 12, 44, 7, 0.35, '#1c0f08') + P(sm([[x - 40, y - 8], [x - 36, y + 10], [x - 20, y + 20], [x, y + 22], [x + 20, y + 20], [x + 36, y + 10], [x + 40, y - 8]], false) + 'Q' + pt(x, y - 16) + ' ' + pt(x - 40, y - 8) + 'Z', c.lg('bw' + k, x - 40, 0, x + 40, 0, [[0, '#d8c8a4'], [0.5, '#f4ead0'], [1, '#c8b48a']]), { s: INK, w: 1.1, so: 0.6 }) + P(blob(x, y - 7, 38, 9, r, { n: 9, irr: 0.04 }), c.rg('sp' + k, x, y - 7, 40, [[0, '#f0b050'], [1, '#c8782a']]), { s: INK, w: 0.9, so: 0.5 }) + P(blob(x - 8, y - 8, 4, 2, r, { n: 5 }), '#8fb85a') + P(blob(x + 12, y - 6, 3, 2, r, { n: 5 }), '#f6e3b0') + ink('M' + pt(x - 30, y + 6) + 'Q' + pt(x, y + 12) + ' ' + pt(x + 30, y + 6), 1, 0.35, '#3f6a8f'); }
  g += bowl(250, 222, 0) + bowl(392, 226, 1);
  g += shad(r, 150, 236, 36, 7, 0.3, '#1c0f08') + P(sm([[110, 232], [112, 206], [136, 192], [172, 194], [192, 210], [190, 232], [150, 240]], true), c.lg('cu1', 110, 190, 190, 240, [[0, '#d6703e'], [1, '#8a3a24']]), { s: INK, w: 1.1, so: 0.6 }) + ink('M118,214Q150,206 186,216', 0.9, 0.35) + ink('M150,196L152,238', 0.9, 0.35);
  g += shad(r, 520, 238, 36, 7, 0.3, '#1c0f08') + P(sm([[480, 234], [482, 208], [508, 194], [546, 196], [566, 212], [562, 234], [520, 242]], true), c.lg('cu2', 480, 190, 566, 240, [[0, '#f0c25a'], [1, '#b87e24']]), { s: INK, w: 1.1, so: 0.6 }) + ink('M488,216Q520,208 560,218', 0.9, 0.35) + ink('M522,198L524,240', 0.9, 0.35);
  var stm = ''; for (i = 0; i < 4; i++) { var bx = i < 2 ? 250 : 392; var o = (i % 2) * 18 - 10; stm += '<path d="' + sm([[bx + o, 204], [bx + o + 7, 188], [bx + o - 5, 172], [bx + o + 6, 154]], false) + '" fill="none" stroke="#fff3df" stroke-width="5" stroke-linecap="round" opacity=".55"/>'; }
  return wrapScene(c, WC(c, s) + HI(c, g) + MB(c, stm));
};

S[17] = function (c) {
  var r = c.r, i, s = sky(c, [[0, '#0e173a'], [0.45, '#243468'], [0.8, '#3b4a85'], [1, '#4d5f98']]);
  for (i = 0; i < 24; i++) s += '<path d="' + blob(r() * 640, r() * 100, 0.9 + r() * 0.8, 0.9 + r() * 0.8, r, { n: 5, irr: 0.1 }) + '" fill="#f4eed0" opacity="' + F(0.5 + r() * 0.5) + '"/>';
  s += glow(c, 'mg', 470, 66, 100, '#d9e2ff', 0.8);
  s += P(sm([[462, 40], [486, 56], [488, 86], [466, 100], [476, 82], [474, 58]], true), '#f6f1d4') + P(blob(470, 70, 28, 28, r, { n: 9, irr: 0.03 }), c.rg('mn', 462, 62, 34, [[0, '#fffbe6'], [1, '#e1dcc0']]));
  s += P(hill(r, -20, 660, 124, 12, 270), c.lg('h1', 0, 100, 0, 170, [[0, '#26336a'], [1, '#1c2756']]), { s: INK, w: 0.6, so: 0.2 });
  for (i = 0; i < 9; i++) s += tree(c, 30 + i * 76 + r() * 30, 130, 40 + r() * 24, '#18224a', '#18224a');
  var riv = sm([[272, 128], [330, 128], [360, 150], [410, 176], [490, 206], [570, 262], [220, 262], [300, 232], [290, 202], [262, 170], [260, 148]], true);
  s += P(riv, c.lg('rv', 0, 128, 0, 262, [[0, '#8ea3d6'], [0.5, '#4c5f9f'], [1, '#26336a']]), { s: INK, w: 0.8, so: 0.3 });
  s += P(sm([[470, 120], [486, 150], [470, 190], [480, 230], [460, 262], [500, 262], [520, 220], [510, 180], [500, 140]], true), '#e1e6ff', { op: 0.18 });
  s += glints(c, 14, 150, 256, '#f2f4ff', 0.5);
  s += P(sm([[-20, 262], [-20, 170], [60, 160], [140, 176], [230, 168], [260, 190], [250, 214], [200, 232], [130, 250], [80, 262]], true), c.lg('bk', 0, 160, 0, 262, [[0, '#1b2750'], [1, '#101936']]), { s: INK, w: 0.8, so: 0.3 });
  s += P(sm([[660, 262], [660, 190], [580, 186], [520, 200], [470, 214], [500, 236], [540, 262]], true), c.lg('bk2', 0, 180, 0, 262, [[0, '#1b2750'], [1, '#101936']]), { s: INK, w: 0.8, so: 0.3 });
  var g = '';
  for (i = 0; i < 40; i++) g += tuft(r, (i < 22 ? 10 + r() * 240 : 480 + r() * 160), 190 + r() * 70, 14 + r() * 18, ['#2a4a52', '#1f3a48', '#35606a'], 3, 14);
  for (i = 0; i < 7; i++) { var rx = [40, 80, 190, 520, 560, 610, 150][i], rh = 90 + (i % 3) * 25; g += '<path d="M' + pt(rx, 262) + 'Q' + pt(rx + 6, 262 - rh * 0.5) + ' ' + pt(rx + 4, 262 - rh) + '" fill="none" stroke="#0c1430" stroke-width="2.6" stroke-linecap="round"/>' + P(blob(rx + 4, 262 - rh - 8, 3.4, 10, r, { n: 6, irr: 0.07 }), '#0c1430'); }
  for (i = 0; i < 16; i++) { var fx = 60 + r() * 520, fy = 120 + r() * 120; g += '<path d="' + blob(fx, fy, 11, 11, r, { n: 7, irr: 0.04 }) + '" fill="' + c.url('ffg') + '"/>' + P(blob(fx, fy, 1.8, 1.5, r, { n: 5 }), '#f8ffc8'); }
  rgb(c, 'ffg', [[0, '#e8f77a', 0.85], [0.4, '#c8e85a', 0.3], [1, '#c8e85a', 0]]);
  return wrapScene(c, WC(c, s) + HI(c, g));
};

S[18] = function (c) {
  var r = c.r, i, s = sky(c, [[0, '#091442'], [0.5, '#1a2c70'], [0.85, '#33468f'], [1, '#4a5aa0']]);
  s += MB(c, '<path d="' + blob(300, 80, 360, 26, r, { n: 10, irr: 0.12, rot: -0.35 }) + '" fill="#cfd6ff" opacity=".25"/><path d="' + blob(330, 90, 280, 12, r, { n: 9, irr: 0.12, rot: -0.35 }) + '" fill="#f1dcff" opacity=".25"/>');
  for (i = 0; i < 70; i++) { var sz = 0.8 + r() * r() * 5, gx = r() * 640, gy = r() * 150; s += sz > 2.3 ? star4(gx, gy, sz * 1.6, i % 3 ? '#fff6cf' : '#ffd77a', 0.95) : '<path d="' + blob(gx, gy, sz * 0.7, sz * 0.7, r, { n: 5, irr: 0.1 }) + '" fill="#f6f0d8" opacity="' + F(0.5 + r() * 0.5) + '"/>'; }
  s += '<path d="M' + pt(130, 44) + 'Q' + pt(170, 52) + ' ' + pt(250, 80) + 'Q' + pt(170, 58) + ' ' + pt(130, 44) + 'Z" fill="' + c.lg('shoot', 130, 44, 250, 80, [[0, '#ffffff', 0], [1, '#fff6cf', 0.95]]) + '"/>' + star4(250, 80, 5, '#ffffff', 1);
  s += P(sm([[540, 26], [556, 40], [554, 62], [534, 70], [545, 56], [545, 38]], true), '#f3e8c0', { op: 0.9 });
  s += P(hill(r, -20, 660, 170, 10, 270), c.lg('h1', 0, 150, 0, 240, [[0, '#26336f'], [1, '#18214e']]), { s: INK, w: 0.7, so: 0.25 });
  var g = P(sm([[-20, 262], [-20, 214], [100, 202], [220, 190], [330, 184], [450, 192], [560, 204], [660, 212], [660, 262]], true), c.lg('h2', 0, 184, 0, 262, [[0, '#1c2b5c'], [1, '#0c1432']]), { s: INK, w: 1.1, so: 0.45 });
  g += ink(sm([[100, 202], [220, 190], [330, 184], [450, 192], [560, 204]], false), 1.4, 0.55, '#8fa3e8');
  g += tree(c, 520, 204, 60, '#0e1738', '#0e1738', 7);
  for (i = 0; i < 26; i++) g += tuft(r, 10 + r() * 620, 214 + r() * 40, 8 + r() * 10, ['#1a3a4a', '#15304a', '#2a5560'], 3, 12);
  var cl = poly([[270, 214], [392, 210], [420, 242], [244, 246]], 0.04, 2, r);
  g += shad(r, 340, 246, 100, 8, 0.4, '#050a1c') + P(cl, '#c85a3e', { s: INK, w: 1, so: 0.6 });
  for (i = 0; i < 4; i++) for (var k = 0; k < 3; k++) if ((i + k) % 2 == 0) { var u0 = i / 4, u1 = (i + 1) / 4, v0 = k / 3, v1 = (k + 1) / 3, X = function (u, v) { return 270 + (244 - 270) * v + (392 + (420 - 392) * v - 270 - (244 - 270) * v) * u; }, Y = function (u, v) { return 214 + (246 - 214) * v + (210 - 214) * u * (1 - v) + (242 - 246) * u * v; }; g += P(poly([[X(u0, v0), Y(u0, v0)], [X(u1, v0), Y(u1, v0)], [X(u1, v1), Y(u1, v1)], [X(u0, v1), Y(u0, v1)]], 0.1, 0.6, r), '#f2d8a0', { op: 0.85 }); }
  g += ink('M276,226Q330,214 400,226', 1, 0.3) + ink('M262,238Q330,228 410,236', 1, 0.25);
  g += glow(c, 'lg', 430, 222, 60, '#ffb54a', 0.75) + P(poly([[422, 232], [440, 232], [438, 214], [424, 214]], 0.2, 0.6, r), '#3a2a24', { s: INK, w: 0.8, so: 0.5 }) + P(poly([[425, 214], [437, 214], [437, 226], [425, 226]], 0.2, 0.6, r), '#ffd27a') + P(poly([[423, 212], [439, 212], [431, 205]], 0.1, 0.5, r), '#3a2a24');
  return wrapScene(c, WC(c, s) + HI(c, g));
};

S[19] = function (c) {
  var r = c.r, i, s = '<rect width="640" height="256" fill="' + c.lg('wall', 0, 0, 0, 256, [[0, '#0a0f2b'], [1, '#161c44']]) + '"/>';
  var W = poly([[200, 34], [440, 34], [440, 178], [200, 178]], 0.04, 2, r);
  c.defs.push('<clipPath id="' + c.id('win') + '"><path d="' + W + '"/></clipPath>');
  s += OL(poly([[190, 24], [450, 24], [450, 188], [190, 188]], 0.04, 2, r), '#2d2418', 1);
  s += '<path d="' + W + '" fill="' + c.lg('osk', 0, 34, 0, 178, [[0, '#0f1a4a'], [1, '#27387c']]) + '"/><g clip-path="' + c.url('win') + '">';
  for (i = 0; i < 18; i++) s += '<path d="' + blob(210 + r() * 220, 40 + r() * 80, 0.8 + r() * 0.8, 0.8 + r() * 0.8, r, { n: 5 }) + '" fill="#f6f0d8" opacity="' + F(0.5 + r() * 0.5) + '"/>';
  s += glow(c, 'mg', 370, 84, 80, '#dfe6ff', 0.75) + P(blob(370, 84, 26, 26, r, { n: 9, irr: 0.03 }), c.rg('mn', 362, 76, 32, [[0, '#fffbe6'], [1, '#e3dec4']])) + P(blob(380, 78, 5, 4, r, { n: 5 }), '#d8d2b4', { op: 0.5 });
  s += P(hill(r, 190, 452, 160, 6, 190), '#0a1236') + tree(c, 250, 164, 70, '#0a1236', '#0a1236', 5) + tree(c, 420, 166, 50, '#0a1236', '#0a1236', 4);
  s += '</g>' + OL(poly([[316, 34], [324, 34], [324, 178], [316, 178]], 0.2, 0.8, r), '#2d2418', 0.6) + OL(poly([[200, 100], [440, 100], [440, 107], [200, 107]], 0.2, 0.8, r), '#2d2418', 0.6);
  s += P(poly([[150, 180], [490, 180], [504, 202], [136, 202]], 0.04, 1.5, r), c.lg('sill', 0, 180, 0, 202, [[0, '#6a4a2e'], [1, '#3a2818']]), { s: INK, w: 1, so: 0.5 });
  function drape(x0, dir) { return P(sm([[x0 - dir * 60, -12], [x0 + dir * 22, -12], [x0 + dir * 10, 60], [x0 + dir * 24, 120], [x0 + dir * 8, 190], [x0 + dir * 20, 270], [x0 - dir * 60, 270]], true), c.lg('dr' + (dir > 0 ? 'a' : 'b'), x0 - 60 * dir, 0, x0 + 30 * dir, 0, [[0, '#141a3c'], [1, '#6a4a48']]), { s: INK, w: 1, so: 0.4 }) + ink(wob(x0 - dir * 20, 0, x0 - dir * 22, 256, 6, r, 5), 0.8, 0.25); }
  s += drape(160, 1) + drape(480, -1);
  s += glow(c, 'lg', 320, 150, 220, '#ffb24a', 0.55);
  s += shad(r, 330, 204, 36, 5, 0.4, '#050810');
  var g = P(sm([[296, 198], [292, 186], [304, 178], [340, 178], [350, 186], [346, 198]], true), '#6a4a2e', { s: INK, w: 1, so: 0.6 });
  g += P(sm([[310, 180], [304, 160], [312, 136], [320, 128], [328, 136], [336, 160], [330, 180]], true), c.lg('gls', 304, 0, 336, 0, [[0, '#ffe9b0', 0.55], [0.5, '#fff4d0', 0.35], [1, '#ffd88a', 0.55]]), { s: INK, w: 0.9, so: 0.5 });
  g += '<path d="' + place('M0,0C-10,-6 -10,-20 -1,-34C2,-24 8,-20 8,-12C10,-6 6,-1 0,0Z', 320, 176, 0, 1) + '" fill="#f59a2d"/><path d="' + place('M0,0C-5,-4 -5,-12 0,-20C3,-14 6,-12 5,-6C5,-3 3,-1 0,0Z', 320, 176, 0, 1) + '" fill="#fff0a0"/>';
  g += P(poly([[306, 184], [334, 184], [330, 192], [310, 192]], 0.2, 0.5, r), '#8a6240', { s: INK, w: 0.7, so: 0.5 });
  g += P(blob(400, 196, 22, 6, r, { n: 7, irr: 0.07 }), '#ffb24a', { op: 0.2 }) + OL(poly([[392, 192], [432, 192], [430, 178], [394, 178]], 0.1, 1, r), '#8a4a3a', 0.8) + ink('M396,184L428,184', 1, 0.4, '#e8c07a');
  return wrapScene(c, WC(c, s) + HI(c, g));
};

/* ---------- motifs (300 x 168, own CSS, transform/opacity only) ---------- */
var M = {};
function anim(c, name, kf, dur, o) {
  o = o || {}; var id = c.u + '_' + name;
  c.css.push('@keyframes ' + id + '{' + kf + '}.' + id + '{transform-box:' + (o.box || 'fill-box') + ';transform-origin:' + (o.origin || '50% 50%') + ';animation:' + id + ' ' + dur + 's ' + (o.ease || 'ease-in-out') + ' ' + (o.delay || 0) + 's infinite ' + (o.dir || 'alternate') + '}');
  return id;
}
function G(cls, inner) { return '<g class="' + cls + '">' + inner + '</g>'; }
function sw(a, b, d) { return 'from{transform:rotate(' + a + 'deg)}to{transform:rotate(' + b + 'deg)}'; }
function mwrap(c, body) {
  var wash = '<path d="' + blob(150, 86, 134, 70, c.r, { n: 9, irr: 0.07 }) + '" fill="#fff6e6" opacity=".2"/>';
  var fade = '<radialGradient id="' + c.id('fd') + '" gradientUnits="userSpaceOnUse" cx="150" cy="84" r="150" gradientTransform="translate(150 84) scale(1 .66) translate(-150 -84)"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="' + c.id('fm') + '" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="168"><path d="M0,0L300,0L300,168L0,168Z" fill="' + c.url('fd') + '"/></mask>';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 168"><defs>' + FILT(c.u) + c.defs.join('') + fade + '<style>@media (prefers-reduced-motion: no-preference){' + c.css.join('') + '}</style></defs><g mask="' + c.url('fm') + '">' + wash + body + '</g></svg>';
}
function cup(c, x, y, k) {
  var r = c.r;
  return shad(r, x + 12, y + 8, 46, 5, 0.22, '#7a4b2c') + P(blob(x, y + 4, 44, 7, r, { n: 7, irr: 0.05 }), '#fbeee0', { s: INK, w: 0.9, so: 0.4 }) +
    OL('M' + pt(x - 30, y - 38) + 'Q' + pt(x - 30, y + 4) + ' ' + pt(x, y + 4) + 'Q' + pt(x + 30, y + 4) + ' ' + pt(x + 30, y - 38) + 'Q' + pt(x, y - 30) + ' ' + pt(x - 30, y - 38) + 'Z', c.lg('cu' + k, x - 30, 0, x + 30, 0, [[0, '#f9c7a6'], [0.5, '#fde7d3'], [1, '#f2b08a']]), 1.1) +
    '<path d="M' + pt(x + 29, y - 28) + 'Q' + pt(x + 58, y - 34) + ' ' + pt(x + 48, y - 10) + 'Q' + pt(x + 40, y + 2) + ' ' + pt(x + 24, y - 4) + '" fill="none" stroke="' + INK + '" stroke-opacity=".5" stroke-width="8" stroke-linecap="round"/><path d="M' + pt(x + 29, y - 28) + 'Q' + pt(x + 58, y - 34) + ' ' + pt(x + 48, y - 10) + 'Q' + pt(x + 40, y + 2) + ' ' + pt(x + 24, y - 4) + '" fill="none" stroke="#f6c3a0" stroke-width="5.4" stroke-linecap="round"/>' +
    P(blob(x, y - 34, 30, 5, r, { n: 7, irr: 0.05 }), '#c8884f', { s: INK, w: 0.8, so: 0.4 });
}
M[1] = function (c) {
  var r = c.r, a = anim(c, 'sun', 'from{transform:translateY(10px)}to{transform:translateY(-6px)}', 6), m = anim(c, 'mist', 'from{transform:translateX(-22px)}to{transform:translateX(22px)}', 7);
  return G(a, glow(c, 'gl', 150, 100, 80, '#ffe2b4', 0.9) + sunDisc(c, 'sd', 150, 100, 30, ['#fffbea', '#ffe3b2', '#f8bf9c'])) +
    HI(c, P(hill(r, -10, 310, 112, 8, 170), c.lg('h1', 0, 90, 0, 170, [[0, '#cbc1d9'], [1, '#e5d9df']]), { s: INK, w: 1, so: 0.4 }) + P(hill(r, -10, 310, 134, 7, 170), c.lg('h2', 0, 110, 0, 170, [[0, '#a3c2a0'], [1, '#cfdcb7']]), { s: INK, w: 1, so: 0.4 }) + P(hill(r, -10, 310, 154, 5, 170), '#8ab98c', { s: INK, w: 1, so: 0.4 })) +
    G(m, MB(c, wisps(c, 122, 3, '#fff7f2', 0.8, 10, 290, 8) + wisps(c, 142, 3, '#f9dfe6', 0.7, 0, 300, 8)));
};
M[2] = function (c) {
  var s = HI(c, cup(c, 150, 138, 1)), st = '';
  for (var i = 0; i < 3; i++) { var a = anim(c, 'st' + i, 'from{transform:translateY(8px);opacity:0}30%{opacity:.8}to{transform:translateY(-16px);opacity:0}', 3.2, { delay: i * 0.9, dir: 'normal', ease: 'ease-out' }); st += G(a, '<path d="' + sm([[134 + i * 16, 96], [142 + i * 16, 80], [132 + i * 16, 64], [142 + i * 16, 46]], false) + '" fill="none" stroke="#fffaf2" stroke-width="6" stroke-linecap="round" opacity=".85"/>'); }
  return s + MB(c, st);
};
M[3] = function (c) {
  var r = c.r, sway = anim(c, 'sw', sw(-2, 2), 4, { origin: '0% 100%' }), dp = anim(c, 'dp', 'from{transform:scale(.9)}to{transform:scale(1.1)}', 2.4), gl = anim(c, 'gl', 'from{opacity:.3}to{opacity:1}', 2.4);
  var lf = leaf(30, 130, 240, 76, -0.35, '#5fa676', 1) + leaf(40, 138, 170, 50, -0.9, '#4f9468', 1);
  var dx = 150, dy = 84;
  var drop = '<path d="' + blob(dx, dy, 14, 15, r, { n: 7, irr: 0.05 }) + '" fill="' + c.rg('dw', dx, dy, 18, [[0, '#ffffff'], [0.5, '#dff3f4'], [1, '#8cc7cf']]) + '" stroke="#3a6a70" stroke-width=".8" stroke-opacity=".5"/>';
  return G(sway, HI(c, lf) + G(dp, drop + '<path d="' + blob(dx - 4, dy - 5, 4, 3, r, { n: 5 }) + '" fill="#fff"/>') + G(gl, star4(dx + 22, dy - 18, 7, '#ffffff', 1)));
};
M[4] = function (c) {
  var r = c.r, i; function by(t) { return 108 - 36 * 4 * t * (1 - t) * 0.9; }
  var wt = P(hill(r, -10, 310, 120, 3, 170), c.lg('wt', 0, 112, 0, 170, [[0, '#9fd6d4'], [1, '#4fa6a8']]), { s: INK, w: 1, so: 0.4 });
  var g = '';
  for (i = 0; i < 9; i++) { var t = i / 8, x0 = 40 + 220 * t, y0 = by(t), sl = Math.atan2(by(Math.min(1, t + 0.01)) - y0, 2.2); g += OL(poly([[-15, -4], [15, -4], [16, 7], [-16, 7]].map(function (q) { return [x0 + q[0] * Math.cos(sl) - q[1] * Math.sin(sl), y0 + q[0] * Math.sin(sl) + q[1] * Math.cos(sl)]; }), 0.18, 1, r), i % 2 ? '#dcb872' : '#c9a35a', 1); }
  var rail = []; for (i = 0; i <= 8; i++) rail.push([40 + 220 * i / 8, by(i / 8) - 22]);
  g += '<path d="' + sm(rail, false) + '" fill="none" stroke="' + INK + '" stroke-opacity=".5" stroke-width="8" stroke-linecap="round"/><path d="' + sm(rail, false) + '" fill="none" stroke="#7cb26f" stroke-width="5.6" stroke-linecap="round"/>';
  for (i = 0; i <= 4; i++) { var tt = i / 4; g += P(poly([[40 + 220 * tt - 3.5, by(tt) - 22], [40 + 220 * tt + 3.5, by(tt) - 22], [40 + 220 * tt + 3.5, by(tt) + 8], [40 + 220 * tt - 3.5, by(tt) + 8]], 0.2, 0.8, r), '#7cb26f', { s: INK, w: 0.8, so: 0.5 }); }
  var a = anim(c, 'gl', 'from{transform:translateX(-14px)}to{transform:translateX(14px)}', 3.6);
  return wt + HI(c, g) + G(a, glints(c, 7, 134, 160, '#f4fcff', 0.8));
};
M[5] = function (c) {
  var r = c.r, i, a = anim(c, 'bl', sw(-12, 12), 2.2, { box: 'view-box', origin: '150px 22px' });
  var loaves = [[124, 104, 28, 13, -0.5, '#d9964f'], [152, 98, 30, 14, 0.2, '#e0a15a'], [180, 106, 26, 13, 0.6, '#d28a45']], g = '';
  for (i = 0; i < 3; i++) { var L = loaves[i]; g += P(blob(L[0], L[1], L[2], L[3], r, { n: 8, irr: 0.07, rot: L[4] }), c.rg('lv' + i, L[0] - 6, L[1] - 6, 30, [[0, '#f2c27c'], [1, L[5]]]), { s: INK, w: 1, so: 0.55 }) + ink(place('M-6,-2Q-4,-6 -2,-3', L[0], L[1], L[4], 1.2), 1.1, 0.45) + ink(place('M3,-3Q5,-7 8,-4', L[0], L[1], L[4], 1.2), 1.1, 0.45); }
  g += shad(r, 160, 150, 80, 6, 0.25, '#5a3a22') + P(sm([[100, 104], [108, 140], [150, 150], [196, 140], [204, 104], [150, 114]], true), '#a8743f', { s: INK, w: 1.2, so: 0.6 });
  for (i = 0; i < 8; i++) g += ink(wob(112 + i * 11, 118, 114 + i * 11, 142, 1.5, r, 2), 0.8, 0.4);
  var bl = '<path d="M150,10L150,34" stroke="' + INK + '" stroke-opacity=".6" fill="none"/>' + bell(150, 56, 2.1, '#e9b94e') + P(blob(150, 59, 3, 3, r, { n: 5 }), '#6b4a22');
  return HI(c, g) + G(a, bl);
};
M[6] = function (c) {
  var r = c.r, a = anim(c, 'ky', 'from{transform:rotate(-7deg) translateY(4px)}to{transform:rotate(7deg) translateY(-4px)}', 3, { box: 'view-box', origin: '150px 160px' });
  var x = 150, y = 60, sc = 1.55, o = '<path d="M150,156Q154,120 150,' + F(y + 36 * sc) + '" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.2"/>';
  var tl = [[0, 36], [-6, 52], [6, 66], [-8, 80], [4, 94]].map(function (q) { return [x + q[0] * sc, y + q[1] * sc]; });
  o += '<path d="' + sm(tl, false) + '" fill="none" stroke="#ee6f57" stroke-width="3" stroke-linecap="round"/>';
  for (var j = 2; j < tl.length; j += 2) o += '<path d="' + place('M0,0C-5,-4 -9,2 -5,5C-2,3 0,2 0,0C5,-4 9,2 5,5C2,3 0,2 0,0Z', tl[j][0], tl[j][1], j, 1.3) + '" fill="' + (j % 4 ? '#f7cf5c' : '#ee6f57') + '"/>';
  o += P(place('M0,-28Q-13,-18 -18,-4Q-10,16 0,36L0,-28Z', x, y, 0, sc), '#ee6f57', { s: INK, w: 1.1, so: 0.55 }) + P(place('M0,-28Q13,-18 18,-4Q10,16 0,36L0,-28Z', x, y, 0, sc), '#f9a58c', { s: INK, w: 1.1, so: 0.55 }) + ink(place('M0,-28Q1,0 0,36', x, y, 0, sc), 1, 0.45) + ink(place('M-17,-4Q0,-2 17,-4', x, y, 0, sc), 1, 0.45);
  return P(hill(r, -10, 310, 150, 6, 170), '#86c874', { s: INK, w: 1, so: 0.4 }) + G(a, o);
};
M[7] = function (c) {
  var r = c.r, i, fa = anim(c, 'fl', 'from{transform:translate(0,-14px) rotate(0deg)}to{transform:translate(-26px,130px) rotate(220deg)}', 5.5, { dir: 'normal', ease: 'linear' }), sh = anim(c, 'sh', 'from{opacity:.5}to{opacity:1}', 3.5);
  function trunk(x, w, col) { return P(sm([[x - w / 2, 175], [x - w / 2 + 1, 100], [x - w * 0.42, -10], [x + w * 0.42, -10], [x + w / 2 - 1, 100], [x + w / 2, 175]], false) + 'Z', col, { s: INK, w: 1.2, so: 0.55 }); }
  var s = trunk(40, 44, '#4b3a2e') + trunk(262, 52, '#5a4535') + '<path d="' + blob(150, 140, 100, 18, r, { n: 8, irr: 0.08 }) + '" fill="#5d8c44"/>' + P(blob(150, 128, 58, 30, r, { n: 9, irr: 0.08 }), '#79ad4b', { s: INK, w: 1, so: 0.5 }) + P(blob(150, 138, 26, 20, r, { n: 8, irr: 0.1 }), '#1a120c', { s: INK, w: 1, so: 0.6 });
  for (i = 0; i < 3; i++) s += ink(wob(30 + i * 10, 0, 30 + i * 10, 168, 3, r, 5), 0.9, 0.3);
  var shaft = '<path d="' + sm([[170, 0], [220, 0], [150, 168], [90, 168]], true, 0.2) + '" fill="' + c.lg('sh', 170, 0, 120, 168, [[0, '#fff1b0', 0.8], [1, '#ffe27a', 0]]) + '"/>';
  return s + G(sh, MB(c, shaft)) + G(fa, leaf(180, 4, 22, 9, 0.5, '#f1c64d', 1));
};
M[8] = function (c) {
  var r = c.r, i, g = '', rip = '';
  g += shad(r, 156, 134, 90, 12, 0.25, '#0d4a50') + P(blob(150, 128, 92, 22, r, { n: 10, irr: 0.04 }), c.rg('pd', 120, 120, 120, [[0, '#8fcf86'], [1, '#3f8f5b']]), { s: INK, w: 1.2, so: 0.55 });
  for (i = 0; i < 6; i++) { var av = 3.5 + i * 0.5; g += ink('M150,128L' + pt(150 + Math.cos(av) * 80, 128 + Math.sin(av) * 18), 0.6, 0.25); }
  var ang = [-1.05, -0.55, 0, 0.55, 1.05], fx = 150, fy = 122;
  for (i = 0; i < 5; i++) g += '<path d="' + place(PETAL, fx, fy, ang[i], 1.55 - Math.abs(ang[i]) * 0.1) + '" fill="' + c.lg('lp' + i, fx - 30, fy - 60, fx + 30, fy, [[0, '#fbd3e0'], [1, '#ef95b3']]) + '" stroke="' + INK + '" stroke-width="1" stroke-opacity=".5"/>';
  for (i = 0; i < 3; i++) g += '<path d="' + place(PETAL, fx, fy + 3, [-0.5, 0, 0.5][i], 1.3) + '" fill="' + c.lg('lq' + i, fx - 20, fy - 40, fx + 20, fy, [[0, '#ffe7ee'], [1, '#f4a3bf']]) + '" stroke="' + INK + '" stroke-width="1" stroke-opacity=".5"/>';
  g += P(blob(fx, fy - 8, 11, 6, r, { n: 6 }), '#f3c74a', { s: INK, w: 0.8, so: 0.5 });
  for (i = 0; i < 3; i++) { var a = anim(c, 'rp' + i, 'from{transform:scale(.55);opacity:.7}to{transform:scale(1.5);opacity:0}', 3.6, { delay: i * 1.2, dir: 'normal', ease: 'ease-out' }); rip += G(a, '<path d="' + blob(150, 140, 70, 12, r, { n: 9, irr: 0.03 }) + '" fill="none" stroke="#e9fbf7" stroke-width="1.6"/>'); }
  return HI(c, g) + rip;
};
M[9] = function (c) {
  var r = c.r, i, g = P(hill(r, -10, 310, 140, 5, 170), '#8cc765', { s: INK, w: 1, so: 0.4 });
  g += P(sm([[50, 168], [66, 140], [66, 96], [90, 86], [94, 140], [106, 168]], true), '#a67c58', { s: INK, w: 1.2, so: 0.55 });
  var cn = [[80, 40, 62, 30, '#5da04c'], [40, 56, 36, 22, '#4c8f44'], [124, 56, 36, 22, '#6aaf55'], [80, 72, 36, 16, '#4c8f44'], [90, 14, 44, 20, '#7bc063']];
  for (i = 0; i < cn.length; i++) g += P(blob(cn[i][0], cn[i][1], cn[i][2], cn[i][3], r, { n: 9, irr: 0.12 }), c.rg('cn' + i, cn[i][0] - 10, cn[i][1] - 10, cn[i][2] * 1.2, [[0, mix(cn[i][4], '#e6f08a', 0.35)], [1, cn[i][4]]]), { s: INK, w: 0.9, so: 0.35 });
  g += P(poly([[150, 130], [262, 130], [286, 156], [130, 156]], 0.04, 2, r), '#fff3cc', { s: INK, w: 1.1, so: 0.5 });
  for (i = 0; i < 4; i++) g += P(poly([[150 + i * 28 - (i * 3), 130], [150 + i * 28 + 14 - (i * 3), 130], [145 + i * 31 + 16, 156], [137 + i * 31, 156]], 0.1, 0.8, r), '#f5d462', { op: i % 2 ? 0 : 0.85 });
  g += shad(r, 214, 132, 28, 4, 0.28, '#4a3a1a') + P(sm([[190, 126], [194, 106], [236, 106], [240, 126], [214, 132]], true), '#b98349', { s: INK, w: 1.1, so: 0.6 }) + '<path d="M194,108Q214,78 238,108" fill="none" stroke="#c99a5a" stroke-width="3.6" stroke-linecap="round"/>';
  var sd = '';
  for (i = 0; i < 3; i++) { var a = anim(c, 'sd' + i, 'from{transform:translate(0,0);opacity:0}25%{opacity:.9}to{transform:translate(70px,-34px);opacity:0}', 5, { delay: i * 1.5, dir: 'normal', ease: 'ease-out' }); sd += G(a, ink('M' + pt(120 + i * 8, 110 - i * 14) + 'L' + pt(120 + i * 8 + 4, 110 - i * 14 - 6), 1, 0.7, '#6a5a3a') + '<path d="' + blob(120 + i * 8 + 5, 110 - i * 14 - 8, 4, 3, r, { n: 5 }) + '" fill="#fffdf0"/>'); }
  return HI(c, g) + sd;
};
M[10] = function (c) {
  var r = c.r, i, w = anim(c, 'wv', 'from{transform:translate(-12px,0)}to{transform:translate(12px,-6px)}', 3.2);
  var sand = P(hill(r, -10, 310, 112, 6, 170), c.lg('sd', 0, 100, 0, 170, [[0, '#f4e4bd'], [1, '#e8cf9b']]), { s: INK, w: 1, so: 0.4 });
  var wl = sm([[-30, 112], [30, 100], [90, 114], [150, 100], [210, 114], [270, 100], [330, 112]], false);
  var sea = '<path d="' + wl + 'L330,60L-30,60Z" fill="' + c.lg('sea', 0, 60, 0, 110, [[0, '#8fdad3'], [1, '#c4ece0']]) + '"/>';
  var foam = '<path d="' + wl + '" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>';
  var pts = [], scd; for (i = 0; i <= 7; i++) { var a = Math.PI + 0.1 + (Math.PI - 0.2) * i / 7; pts.push([150 + Math.cos(a) * 58, 150 + Math.sin(a) * 58]); }
  scd = 'M' + pt(136, 152) + 'L' + pt(pts[0][0], pts[0][1]); for (i = 0; i < 7; i++) scd += 'Q' + pt((pts[i][0] + pts[i + 1][0]) / 2 + (pts[i][0] + pts[i + 1][0] - 300) * 0.04, (pts[i][1] + pts[i + 1][1]) / 2 - 8) + ' ' + pt(pts[i + 1][0], pts[i + 1][1]); scd += 'L' + pt(164, 152) + 'Q' + pt(150, 158) + ' ' + pt(136, 152) + 'Z';
  var g = shad(r, 158, 156, 54, 6, 0.28, '#6a4a22') + P(scd, c.rg('sc', 150, 120, 70, [[0, '#fde9d9'], [1, '#f1b79b']]), { s: INK, w: 1.2, so: 0.6 });
  for (i = 1; i < 7; i++) g += ink('M150,152Q' + pt((150 + pts[i][0]) / 2 + 3, (152 + pts[i][1]) / 2) + ' ' + pt(pts[i][0], pts[i][1] + 4), 1, 0.35);
  return sea + HI(c, sand + g) + G(w, foam);
};
M[11] = function (c) {
  var r = c.r, i, g = glow(c, 'wg', 150, 110, 80, '#ffd47a', 0.55);
  g += OL(poly([[70, 70], [230, 70], [230, 156], [70, 156]], 0.02, 2, r), '#9aa7b5', 1) + OL(poly([[52, 74], [110, 22], [190, 22], [248, 74]], 0.04, 2, r), '#667a8e', 1) + tiles(c, 56, 246, 28, 72, '#2f3d4d', 14);
  g += OL(poly([[104, 94], [196, 94], [196, 140], [104, 140]], 0.05, 1.5, r), '#f7cd6c', 1.1) + ink('M150,94L150,140 M104,117L196,117', 1.6, 0.5, '#6a4a2a');
  for (i = 0; i < 6; i++) { var a = 94 + i * 18; g += OL('M' + pt(a, 84) + 'L' + pt(a + 18, 84) + 'L' + pt(a + 20, 98) + 'Q' + pt(a + 9, 104) + ' ' + pt(a - 2, 98) + 'Z', i % 2 ? '#e8e1cc' : '#5f8e8a', 0.8); }
  var dr = ''; for (i = 0; i < 6; i++) { var an = anim(c, 'dr' + i, 'from{transform:translateY(-30px);opacity:0}20%{opacity:.9}to{transform:translateY(120px);opacity:0}', 1.5 + (i % 3) * 0.2, { delay: i * 0.25, dir: 'normal', ease: 'linear' }); dr += G(an, '<path d="' + wob(40 + i * 44, 20, 36 + i * 44, 38, 0.5, r, 2) + '" fill="none" stroke="#f1f6fa" stroke-width="1.8" stroke-linecap="round"/>'); }
  return HI(c, g) + dr + P(blob(150, 160, 70, 6, r, { n: 8, irr: 0.06 }), '#ffd88a', { op: 0.6 });
};
M[12] = function (c) {
  var r = c.r, i, a = anim(c, 'br', 'from{opacity:.55;transform:scale(.96)}to{opacity:1;transform:scale(1.04)}', 3), g = '';
  g += shad(r, 150, 158, 100, 8, 0.3, '#1c0f08') + OL('M' + pt(194, 156) + 'Q' + pt(200, 120) + ' ' + pt(196, 70) + 'L' + pt(202, 70) + 'Q' + pt(206, 120) + ' ' + pt(212, 156) + 'Z', '#3a2a1c', 0.6);
  g += P(poly([[176, 70], [232, 70], [220, 36], [188, 36]], 0.1, 1.5, r), c.lg('sh', 0, 36, 0, 70, [[0, '#ffe9a8'], [1, '#f7c25e']]), { s: INK, w: 1.2, so: 0.55 });
  for (i = 0; i < 3; i++) g += OL(poly([[60, 150 - i * 24], [150, 150 - i * 24], [150, 130 - i * 24], [60, 130 - i * 24]].map(function (q) { return [q[0] + (i % 2) * 8 - 4, q[1]]; }), 0.1, 1.5, r), ['#8a3b2a', '#3f6a6b', '#c88a3c'][i], 1);
  g += P(blob(104, 100, 14, 9, r, { n: 7 }), '#f4e4c8', { s: INK, w: 1, so: 0.5 }) + ink('M98,100L110,100', 1, 0.4);
  return G(a, glow(c, 'lg', 204, 74, 90, '#ffc062', 0.8)) + HI(c, g);
};
M[13] = function (c) {
  var r = c.r, i, s = P(hill(r, -10, 310, 150, 5, 170), '#e0b058', { s: INK, w: 1, so: 0.4 }) + glow(c, 'gl', 240, 40, 70, '#fff0b8', 0.8);
  for (i = 0; i < 5; i++) {
    var sx = 60 + i * 44, a = anim(c, 'sw' + i, sw(-4, 5), 2.6 + i * 0.3, { box: 'view-box', origin: sx + 'px 160px', delay: i * 0.2 }), top = [sx + (i % 2 ? 22 : -22), 56 + (i % 3) * 8], g = '';
    g += '<path d="M' + pt(sx, 160) + 'Q' + pt(sx + (top[0] - sx) * 0.2, 110) + ' ' + pt(top[0], top[1]) + '" fill="none" stroke="#a89040" stroke-width="2.4" stroke-linecap="round"/>';
    for (var q = 0; q < 7; q++) g += '<path d="' + blob(top[0] + q * 1.2 * (i % 2 ? 1 : -1) + (i % 2 ? -4 : 4), top[1] + q * 7, 3.6, 6, r, { n: 5, irr: 0.1, rot: 0.4 }) + '" fill="' + (q % 2 ? '#f3c755' : '#e3a93f') + '" stroke="' + INK + '" stroke-width=".5" stroke-opacity=".4"/>';
    g += leaf(sx, 160, 60, 7, -1.3 + (i % 2) * 0.5, '#a2b05a');
    s += G(a, g);
  }
  return s;
};
M[14] = function (c) {
  var r = c.r, a = anim(c, 'sn', 'from{transform:translateY(-4px)}to{transform:translateY(12px)}', 7);
  var s = G(a, glow(c, 'g1', 150, 100, 110, '#ffd27a', 0.8) + sunDisc(c, 'sd', 150, 100, 46, ['#fff6c8', '#ffcb68', '#f0914d']));
  s += P(hill(r, -10, 310, 112, 8, 170), c.lg('h1', 0, 100, 0, 170, [[0, '#9a5f8f'], [1, '#7a4a80']]), { s: INK, w: 1, so: 0.4 });
  var g = P(sm([[-10, 170], [-10, 138], [80, 130], [170, 124], [250, 130], [310, 136], [310, 170]], true), '#5a3a70', { s: INK, w: 1.2, so: 0.5 });
  g += shad(r, 190, 128, 40, 5, 0.35, '#2a1838') + OL(poly([[152, 128], [226, 128], [226, 96], [152, 96]], 0.06, 1.2, r), '#f6c895', 1.1) + OL(poly([[140, 98], [190, 66], [240, 98]], 0.04, 1.4, r), '#a04e48', 1.1) + OL(poly([[204, 76], [216, 76], [216, 58], [204, 58]], 0.1, 0.8, r), '#8a4a3e', 1) + OL(poly([[164, 128], [180, 128], [180, 106], [164, 106]], 0.2, 1, r), '#7a4a3a', 1) + OL(poly([[192, 118], [214, 118], [214, 104], [192, 104]], 0.12, 1, r), '#ffd36a', 1) + glow(c, 'wg', 203, 111, 30, '#ffd36a', 0.6);
  return s + HI(c, g);
};
M[15] = function (c) {
  var r = c.r; rgb(c, 'lgl', [[0, '#ffb25a', 0.55], [0.5, '#ff8a3c', 0.18], [1, '#ff8a3c', 0]]);
  var s = '<path d="' + sm([[10, 24], [100, 40], [200, 40], [290, 24]], false) + '" fill="none" stroke="#2a1830" stroke-width="2"/>', xs = [[70, 54, 1.55, 0], [150, 62, 2, 1], [230, 54, 1.55, 2]];
  for (var i = 0; i < 3; i++) { var x = xs[i], a = anim(c, 'lw' + i, sw(-7, 7), 2.4 + i * 0.4, { box: 'view-box', origin: x[0] + 'px 30px', delay: i * 0.5 }); s += G(a, '<path d="M' + pt(x[0], 30) + 'L' + pt(x[0], x[1] + 6) + '" stroke="#2a1830" stroke-width="1.6" fill="none"/>' + lantern(c, x[0], x[1] + 28 * x[2] / 1.5, x[2], i)); }
  return s;
};
M[16] = function (c) {
  var r = c.r, i, fa = anim(c, 'fk', 'from{transform:scale(.94,.92) skewX(-3deg)}to{transform:scale(1.04,1.08) skewX(3deg)}', 0.9, { origin: '50% 100%' }), st = '';
  var s = glow(c, 'gl', 150, 100, 110, '#ff9a3a', 0.7) + HI(c, P(poly([[96, 160], [96, 40], [204, 40], [204, 160]], 0.1, 2, r), '#2a1810', { s: INK, w: 1.4, so: 0.7 }) + P(blob(150, 148, 52, 9, r, { n: 8, irr: 0.06 }), '#5a3a22', { s: INK, w: 1, so: 0.6 }));
  var fl = '<path d="' + place('M0,0C-26,-10 -28,-40 -8,-70C-6,-52 6,-50 10,-64C30,-44 28,-12 0,0Z', 150, 146, 0, 1.2) + '" fill="#e8541f"/><path d="' + place('M0,0C-18,-8 -18,-30 -4,-50C0,-38 6,-36 8,-44C20,-30 18,-8 0,0Z', 150, 146, 0, 1.2) + '" fill="#f79a2d"/><path d="' + place('M0,0C-9,-5 -9,-18 -1,-30C2,-22 6,-20 6,-14C10,-8 6,-2 0,0Z', 150, 146, 0, 1.2) + '" fill="#ffd966"/>';
  s += G(fa, fl);
  for (i = 0; i < 2; i++) { var a = anim(c, 'sm' + i, 'from{transform:translateY(6px);opacity:0}30%{opacity:.7}to{transform:translateY(-16px);opacity:0}', 3, { delay: i * 1.2, dir: 'normal' }); st += G(a, '<path d="' + sm([[236 + i * 30 - 20, 136], [244 + i * 30 - 20, 120], [236 + i * 30 - 20, 104]], false) + '" fill="none" stroke="#fff3df" stroke-width="5" stroke-linecap="round"/>'); }
  s += HI(c, P(sm([[212, 150], [216, 140], [244, 138], [262, 142], [272, 150], [266, 162], [220, 164]], false) + 'Z', '#f4ead0', { s: INK, w: 1.2, so: 0.6 }) + P(blob(244, 142, 26, 6, r, { n: 8, irr: 0.04 }), '#e0a040', { s: INK, w: 1, so: 0.5 }));
  return s + MB(c, st);
};
M[17] = function (c) {
  var r = c.r, i, s = glow(c, 'mg', 220, 50, 70, '#d9e2ff', 0.8) + P(blob(220, 50, 22, 22, r, { n: 9, irr: 0.03 }), c.rg('mn', 213, 43, 28, [[0, '#fffbe6'], [1, '#e1dcc0']]));
  s += HI(c, P(sm([[-10, 170], [-10, 120], [70, 124], [150, 134], [210, 150], [310, 160], [310, 170]], true), '#1b2750', { s: INK, w: 1, so: 0.4 }) + P(sm([[120, 112], [180, 112], [230, 138], [290, 170], [70, 170], [100, 140]], true), c.lg('rv', 0, 110, 0, 170, [[0, '#8ea3d6'], [1, '#33427f']]), { s: INK, w: 1, so: 0.4 }));
  for (i = 0; i < 4; i++) s += '<path d="' + wob(190 + i * 8, 126 + i * 10, 200 + i * 6, 136 + i * 10, 1, r, 2) + '" fill="none" stroke="#f2f4ff" stroke-width="2" stroke-linecap="round" opacity=".5"/>';
  for (i = 0; i < 5; i++) s += '<path d="M' + pt(20 + i * 14, 170) + 'Q' + pt(26 + i * 14, 130) + ' ' + pt(24 + i * 14, 100 - (i % 3) * 14) + '" fill="none" stroke="#0c1430" stroke-width="3" stroke-linecap="round"/>' + P(blob(24 + i * 14, 94 - (i % 3) * 14, 3.4, 9, r, { n: 6, irr: 0.07 }), '#0c1430');
  rgb(c, 'ffg', [[0, '#e8f77a', 0.9], [0.4, '#c8e85a', 0.35], [1, '#c8e85a', 0]]);
  var ff = [[130, 96], [96, 120], [166, 120], [200, 90], [80, 78]];
  for (i = 0; i < ff.length; i++) { var a = anim(c, 'ff' + i, 'from{opacity:.25;transform:translate(0,0)}50%{opacity:1}to{opacity:.4;transform:translate(' + (i % 2 ? 8 : -8) + 'px,-8px)}', 2 + i * 0.4, { delay: i * 0.3 }); s += G(a, '<path d="' + blob(ff[i][0], ff[i][1], 16, 16, r, { n: 7, irr: 0.03 }) + '" fill="' + c.url('ffg') + '"/>' + P(blob(ff[i][0], ff[i][1], 2.2, 1.8, r, { n: 5 }), '#f8ffc8')); }
  return s;
};
M[18] = function (c) {
  var r = c.r, i, s = '';
  var pos = [[60, 40, 9], [120, 26, 6], [150, 70, 11], [210, 40, 8], [250, 80, 7], [90, 100, 6], [190, 110, 9], [40, 90, 5], [270, 30, 6]];
  for (i = 0; i < pos.length; i++) { var a = anim(c, 'tw' + i, 'from{opacity:.35;transform:scale(.8)}to{opacity:1;transform:scale(1.15)}', 1.8 + (i % 4) * 0.5, { delay: i * 0.3 }); s += G(a, star4(pos[i][0], pos[i][1], pos[i][2], i % 3 ? '#fff6cf' : '#ffd77a')); }
  var sh = anim(c, 'sh', '0%{opacity:0;transform:translate(0,0)}15%{opacity:1}70%{opacity:.8}100%{opacity:0;transform:translate(110px,46px)}', 5, { dir: 'normal', ease: 'ease-in' });
  s += G(sh, '<path d="M30,20Q70,28 110,44Q70,34 30,20Z" fill="' + c.lg('sht', 30, 20, 110, 44, [[0, '#ffffff', 0], [1, '#fff6cf', 0.95]]) + '"/>' + star4(110, 44, 5, '#fff', 1));
  s += HI(c, P(sm([[-10, 170], [-10, 146], [80, 138], [170, 132], [260, 140], [310, 146], [310, 170]], true), '#0f1a3e', { s: '#8fa3e8', w: 1, so: 0.5 }) + P(poly([[130, 144], [200, 142], [214, 160], [118, 162]], 0.04, 2, r), '#c85a3e', { s: INK, w: 1, so: 0.6 }));
  return s;
};
M[19] = function (c) {
  var r = c.r, fa = anim(c, 'fk', 'from{transform:scale(.95,.92)}to{transform:scale(1.05,1.1)}', 0.8, { origin: '50% 100%' }), ga = anim(c, 'gb', 'from{opacity:.55}to{opacity:1}', 2.4);
  var s = G(ga, glow(c, 'lg', 150, 100, 110, '#ffb24a', 0.75));
  s += HI(c, P(sm([[120, 148], [114, 132], [128, 122], [172, 122], [186, 132], [180, 148]], true), '#6a4a2e', { s: INK, w: 1.2, so: 0.6 }) + P(sm([[132, 124], [124, 96], [134, 66], [150, 56], [166, 66], [176, 96], [168, 124]], true), c.lg('gls', 124, 0, 176, 0, [[0, '#ffe9b0', 0.55], [0.5, '#fff4d0', 0.3], [1, '#ffd88a', 0.55]]), { s: INK, w: 1.1, so: 0.5 }));
  s += G(fa, '<path d="' + place('M0,0C-14,-8 -14,-26 -2,-44C2,-30 10,-26 10,-16C13,-8 8,-2 0,0Z', 150, 120, 0, 1.2) + '" fill="#f59a2d"/><path d="' + place('M0,0C-7,-5 -7,-15 0,-26C4,-17 8,-15 6,-7C6,-3 3,-1 0,0Z', 150, 120, 0, 1.2) + '" fill="#fff0a0"/>');
  s += P(poly([[134, 128], [166, 128], [162, 138], [138, 138]], 0.2, 0.5, r), '#8a6240', { s: INK, w: 0.8, so: 0.5 }) + star4(220, 38, 7, '#dfe6ff', 0.9) + star4(70, 56, 5, '#dfe6ff', 0.8);
  return s;
};

/* ---------- animals (240 x 240 emblems) ---------- */
function wash(c, cx, cy, rx, ry, c1, c2) {
  var d = blob(cx, cy, rx, ry, c.r, { n: 9, irr: 0.09 });
  return WC(c, '<path d="' + d + '" fill="' + c.rg('wsh', cx - rx * 0.25, cy - ry * 0.3, rx * 1.3, [[0, c1], [1, c2]]) + '"/><path d="' + blob(cx + rx * 0.1, cy + ry * 0.06, rx * 0.8, ry * 0.8, c.r, { n: 8, irr: 0.1 }) + '" fill="' + c1 + '" opacity=".4"/>') +
    '<path d="' + d + '" fill="none" stroke="' + c2 + '" stroke-width="1.6" opacity=".55"/>';
}
function wrapA(c, body) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><defs>' + FILT(c.u) + c.defs.join('') + '</defs>' + body + '</svg>'; }
function eye(c, x, y, s) { return P(blob(x, y, 4.4 * s, 5.2 * s, c.r, { n: 7, irr: 0.04 }), '#2b1d1f') + P(blob(x - 1.4 * s, y - 2 * s, 1.6 * s, 1.6 * s, c.r, { n: 5, irr: 0.05 }), '#ffffff'); }
function sleepEye(x, y, w) { return ink('M' + pt(x - w, y) + 'Q' + pt(x, y + w * 0.95) + ' ' + pt(x + w, y), 2.3, 0.85); }
function blush(c, x, y, s, col) { return P(blob(x, y, 7 * s, 4.5 * s, c.r, { n: 7, irr: 0.08 }), col || '#f08aa0', { op: 0.4 }); }
function whisk(x, y, d, l) { return ink('M' + pt(x, y) + 'Q' + pt(x + d * l * 0.5, y - 3) + ' ' + pt(x + d * l, y + 1), 0.9, 0.45) + ink('M' + pt(x, y + 4) + 'Q' + pt(x + d * l * 0.5, y + 5) + ' ' + pt(x + d * l * 0.9, y + 9), 0.9, 0.4); }
var A = {};

A.cat = function (c) {
  var r = c.r, i, s = wash(c, 120, 122, 106, 100, '#fde8d6', '#f5c6a0');
  var g = shad(r, 122, 210, 98, 9, 0.25, '#7a4b2c');
  g += OL(sm([[16, 198], [24, 178], [84, 170], [160, 168], [216, 176], [226, 198], [198, 214], [120, 220], [50, 214]], true), c.lg('bl0', 0, 170, 0, 220, [[0, '#f5bdb2'], [1, '#e08f8d']]), 1.1);
  g += ink(sm([[34, 196], [100, 190], [170, 190], [212, 196]], false), 2.4, 0.5, '#fff0e0') + ink(sm([[44, 207], [110, 204], [170, 204], [200, 206]], false), 2, 0.4, '#fff0e0');
  g += OL(sm([[40, 178], [34, 150], [48, 118], [84, 98], [128, 94], [170, 106], [196, 134], [200, 164], [184, 186], [140, 194], [84, 194]], true), c.rg('bd', 90, 108, 120, [[0, '#fbd5b6'], [0.6, '#f2b38a'], [1, '#dc9366']]), 1.3);
  g += ink('M152,110Q190,132 180,176', 1.4, 0.35) + ink('M70,120Q90,106 120,104', 1.2, 0.25);
  for (i = 0; i < 3; i++) g += ink('M' + pt(120 + i * 14, 98) + 'L' + pt(124 + i * 14, 112), 2.2, 0.28, '#b8683c');
  g += P(sm([[108, 104], [150, 94], [192, 112], [212, 152], [206, 192], [170, 204], [124, 198], [134, 164], [118, 130]], true), c.lg('bl1', 110, 94, 210, 200, [[0, '#f8c2b8'], [1, '#d98080']]), { s: INK, w: 1.3, so: 0.65 });
  g += ink(sm([[136, 98], [172, 112], [198, 148], [198, 190]], false), 3.2, 0.55, '#fff0e0') + ink(sm([[122, 124], [152, 134], [182, 166], [178, 196]], false), 3, 0.4, '#fff0e0') + ink(sm([[116, 150], [140, 154], [166, 182]], false), 2, 0.25, '#fff0e0');
  g += '<path d="' + sm([[114, 112], [152, 100], [190, 116], [208, 152], [202, 188], [170, 198], [128, 194]], false) + '" fill="none" stroke="#fff6ea" stroke-width="1.2" stroke-dasharray="3 3" opacity=".8"/>';
  g += OL(sm([[200, 150], [210, 176], [194, 200], [150, 210], [104, 208], [66, 200], [64, 192], [106, 198], [148, 200], [180, 192], [192, 176], [188, 152]], true), '#f0a97c', 1.2) + P(blob(70, 196, 11, 6, r, { n: 7, irr: 0.07 }), '#ffe9d2', { s: INK, w: 0.9, so: 0.5 });
  g += ink('M150,204Q174,198 190,184', 1.2, 0.3) + ink('M104,203Q130,206 156,203', 1.2, 0.25);
  g += OL('M52,118C48,98 52,84 58,78C70,82 80,92 86,102Z', '#f0a97c', 1.1) + OL('M100,102C108,90 116,82 126,80C132,92 132,108 124,124Z', '#f0a97c', 1.1) + P('M57,106C55,96 57,88 60,85C66,88 72,94 75,100Z', '#f5a0a0', { op: 0.8 }) + P('M110,100C114,94 118,90 123,89C125,96 124,106 120,114Z', '#f5a0a0', { op: 0.8 });
  g += OL(sm([[44, 142], [48, 120], [66, 104], [92, 100], [116, 110], [128, 132], [122, 154], [98, 166], [68, 166], [50, 158]], true), c.rg('hd', 76, 116, 70, [[0, '#fbd5b6'], [1, '#eba578']]), 1.4);
  for (i = 0; i < 3; i++) g += ink('M' + pt(80 + i * 8, 104) + 'L' + pt(80 + i * 8 - (i - 1) * 2, 114), 2.2, 0.3, '#b8683c');
  g += P(blob(86, 152, 22, 13, r, { n: 8, irr: 0.07 }), '#ffe9d2', { op: 0.95 }) + sleepEye(68, 134, 9) + sleepEye(106, 134, 9) + blush(c, 58, 148, 1.1) + blush(c, 116, 148, 1.1);
  g += P(sm([[80, 144], [92, 144], [86, 151]], true), '#e88a8a', { s: INK, w: 0.7, so: 0.5 }) + ink('M86,151Q82,158 75,156 M86,151Q90,158 97,156', 1.4, 0.65) + whisk(54, 150, -1, 22) + whisk(118, 150, 1, 22);
  g += OL(sm([[50, 180], [52, 168], [68, 164], [84, 168], [86, 180], [70, 186]], true), '#ffe9d2', 1) + ink('M62,172L62,180 M72,172L72,180', 0.9, 0.45);
  var st = star4(176, 62, 8, '#f6c65b') + star4(198, 42, 5, '#f6d58b') + star4(158, 38, 3.5, '#f9dfa0') + P(sm([[40, 62], [52, 48], [68, 46], [58, 56], [56, 68], [66, 78], [50, 76]], true), '#f6c65b', { s: INK, w: 0.8, so: 0.4 });
  return wrapA(c, s + HI(c, g) + st);
};

A.owl = function (c) {
  var r = c.r, i, s = wash(c, 120, 120, 106, 102, '#a9acec', '#6a6fc4');
  var star = '';
  var sp = [[44, 62, 9], [196, 50, 11], [168, 30, 6], [214, 100, 6], [28, 118, 5], [76, 36, 5]];
  for (i = 0; i < sp.length; i++) star += star4(sp[i][0], sp[i][1], sp[i][2], '#fbe3a0') + (i < 2 ? glow(c, 'sg' + i, sp[i][0], sp[i][1], 18, '#ffe7a8', 0.5) : '');
  star += P(sm([[184, 82], [196, 70], [212, 70], [204, 80], [204, 94], [212, 102], [196, 104]], true), '#f9e0a0', { s: INK, w: 0.7, so: 0.4 });
  var g = shad(r, 124, 206, 80, 7, 0.3, '#1e1f54');
  g += OL(sm([[14, 202], [60, 192], [126, 198], [190, 190], [228, 196], [228, 206], [190, 204], [126, 210], [60, 206], [18, 210]], true), c.lg('br', 0, 190, 0, 210, [[0, '#8a6a52'], [1, '#5a3f34']]), 1.2) + ink(wob(30, 200, 210, 198, 2, r, 6), 1, 0.3) + leaf(34, 200, 32, 11, -2.4, '#7fbf8e', 1) + leaf(214, 196, 30, 10, -0.7, '#7fbf8e', 1);
  g += OL(sm([[82, 192], [70, 152], [78, 112], [96, 86], [124, 78], [152, 86], [168, 112], [174, 152], [160, 192], [120, 200]], true), c.rg('ob', 100, 100, 110, [[0, '#7478d0'], [0.6, '#4b4fa3'], [1, '#33367f']]), 1.4);
  g += P(sm([[100, 130], [96, 162], [106, 192], [134, 192], [144, 162], [140, 130], [120, 122]], true), c.lg('bel', 0, 120, 0, 192, [[0, '#fbeec6'], [1, '#f1d792']]), { s: INK, w: 0.9, so: 0.4 });
  for (i = 0; i < 4; i++) g += ink('M' + pt(104, 138 + i * 13) + 'Q' + pt(120, 148 + i * 13) + ' ' + pt(136, 138 + i * 13), 1.4, 0.3, '#4b4fa3');
  g += OL(sm([[80, 120], [66, 152], [76, 186], [96, 178], [98, 146], [92, 122]], true), '#3a3d8c', 1.1) + OL(sm([[160, 120], [174, 152], [164, 186], [144, 178], [142, 146], [148, 122]], true), '#3a3d8c', 1.1);
  for (i = 0; i < 3; i++) g += ink('M' + pt(74, 150 + i * 12) + 'Q' + pt(82, 156 + i * 12) + ' ' + pt(92, 150 + i * 12), 1.1, 0.4, '#8a8ee0') + ink('M' + pt(166, 150 + i * 12) + 'Q' + pt(158, 156 + i * 12) + ' ' + pt(148, 150 + i * 12), 1.1, 0.4, '#8a8ee0');
  g += OL('M84,94C78,78 78,66 84,56C94,64 100,76 102,88Z', '#3a3d8c', 1.1) + OL('M156,94C162,78 162,66 156,56C146,64 140,76 138,88Z', '#3a3d8c', 1.1);
  g += P(blob(101, 108, 25, 23, r, { n: 9, irr: 0.04 }), '#c9caf5', { s: INK, w: 1, so: 0.45 }) + P(blob(139, 108, 25, 23, r, { n: 9, irr: 0.04 }), '#c9caf5', { s: INK, w: 1, so: 0.45 });
  g += P(blob(101, 108, 15.5, 15, r, { n: 8, irr: 0.03 }), c.rg('eg0', 98, 104, 18, [[0, '#fff3c4'], [1, '#f2c866']]), { s: INK, w: 1, so: 0.5 }) + P(blob(139, 108, 15.5, 15, r, { n: 8, irr: 0.03 }), c.rg('eg1', 136, 104, 18, [[0, '#fff3c4'], [1, '#f2c866']]), { s: INK, w: 1, so: 0.5 });
  g += eye(c, 103, 106, 1.5) + eye(c, 141, 106, 1.5);
  g += P('M113,121Q120,114 127,121Q123,136 120,137Q117,136 113,121Z', '#e8a83c', { s: INK, w: 1, so: 0.6 });
  g += blush(c, 80, 124, 1, '#f08aa0') + blush(c, 160, 124, 1, '#f08aa0');
  for (i = 0; i < 2; i++) { var fx = i ? 136 : 98; for (var k = 0; k < 3; k++) g += P(blob(fx + k * 7 - 7, 196, 3.6, 5, r, { n: 6, irr: 0.07, rot: (k - 1) * 0.3 }), '#f2c866', { s: INK, w: 0.8, so: 0.5 }); }
  return wrapA(c, s + star + HI(c, g));
};

A.bunny = function (c) {
  var r = c.r, i, s = wash(c, 120, 120, 106, 100, '#f9e4ea', '#cfe8bd');
  var g = P(sm([[24, 206], [60, 195], [116, 200], [180, 193], [216, 203], [214, 224], [120, 230], [30, 222]], true), c.lg('gr', 0, 190, 0, 232, [[0, '#cdeabf'], [1, '#98cf92']]), { s: INK, w: 1, so: 0.35 });
  for (i = 0; i < 18; i++) g += tuft(r, 32 + i * 10, 206 + r() * 16, 10 + r() * 10, ['#7fbf7c', '#a5d8a0', '#6aae6e'], 3, 10);
  g += shad(r, 112, 206, 44, 5, 0.25, '#3a6a3a');
  g += OL('M158,92C150,62 150,40 158,24C170,34 174,64 170,90Z', '#f4a9c0', 1.1) + P('M160,84C156,62 156,46 160,36C166,46 168,64 166,82Z', '#fbd0de');
  g += OL(sm([[62, 152], [44, 168], [30, 172], [34, 182], [62, 180], [84, 162]], true), '#f4a9c0', 1.1) + P(sm([[34, 176], [46, 174], [60, 176]], false), 'none', { s: '#fbd0de', w: 3, so: 0.9 });
  g += P(blob(50, 134, 12, 11, r, { n: 8, irr: 0.07 }), '#fff7f2', { s: INK, w: 0.9, so: 0.5 });
  g += OL(sm([[52, 152], [56, 130], [78, 114], [110, 108], [142, 114], [160, 130], [158, 150], [136, 162], [96, 166], [66, 164]], true), c.rg('bb', 90, 116, 100, [[0, '#fcd5e1'], [1, '#ee9ab6']]), 1.4);
  g += P(blob(84, 140, 26, 20, r, { n: 9, irr: 0.06, rot: 0.3 }), '#f08fae', { s: INK, w: 1, so: 0.35, op: 0.55 }) + P(blob(120, 150, 24, 10, r, { n: 8, irr: 0.07 }), '#fff2ee', { op: 0.8 });
  g += OL(sm([[146, 140], [166, 152], [180, 160], [178, 168], [158, 166], [140, 154]], true), '#f4a9c0', 1.1) + P(blob(178, 165, 5, 3.5, r, { n: 6 }), '#fff2ee', { s: INK, w: 0.7, so: 0.5 });
  g += OL(sm([[142, 106], [150, 88], [170, 82], [188, 90], [194, 108], [186, 124], [166, 130], [148, 122]], true), c.rg('bh', 160, 92, 60, [[0, '#fde0ea'], [1, '#f0a0ba']]), 1.4);
  g += OL('M172,84C188,62 206,48 220,46C222,58 212,74 190,92Z', '#f4a9c0', 1.1) + P('M178,84C190,68 202,58 212,54C212,62 204,72 190,84Z', '#fbd0de');
  g += P(blob(186, 114, 12, 9, r, { n: 8, irr: 0.06 }), '#fff2ee', { op: 0.95 }) + P(blob(194, 108, 3.6, 3, r, { n: 6, irr: 0.06 }), '#e07a9a', { s: INK, w: 0.6, so: 0.5 });
  g += eye(c, 176, 98, 1.15) + blush(c, 168, 116, 1) + ink('M190,114Q186,120 180,119', 1.3, 0.6) + whisk(188, 112, 1, 18);
  var fl = '';
  for (i = 0; i < 9; i++) fl += flower(r, 34 + i * 21 + r() * 8, 214 + r() * 14, 0.8 + r() * 0.4, ['#fff6f0', '#f9d46a', '#f6a9bf'][i % 3], '#f3b84a');
  fl += leaf(26, 218, 20, 8, -1.9, '#7fbf7c') + leaf(206, 214, 22, 9, -0.9, '#7fbf7c');
  for (i = 0; i < 3; i++) fl += ink('M' + pt(28 - i * 10, 130 + i * 8) + 'Q' + pt(20 - i * 10, 132 + i * 8) + ' ' + pt(14 - i * 10, 128 + i * 8), 1.4, 0.3);
  return wrapA(c, s + HI(c, g + fl));
};

A.deer = function (c) {
  var r = c.r, i, s = wash(c, 120, 122, 106, 100, '#e0f1f3', '#9fd3dd');
  var wind = '';
  var wp = [[[18, 70], [50, 56], [80, 84], [110, 58]], [[22, 100], [60, 90], [86, 116], [130, 96]], [[160, 40], [190, 30], [214, 52], [230, 40]]];
  for (i = 0; i < wp.length; i++) wind += '<path d="' + sm(wp[i], false) + '" fill="none" stroke="#8fc9d6" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>';
  wind += leaf(44, 108, 18, 8, 0.3, '#8fc9d6') + leaf(150, 70, 16, 7, 0.5, '#d9c7a0') + leaf(200, 56, 14, 6, -0.4, '#8fc9d6');
  var g = P(sm([[24, 216], [60, 206], [126, 211], [190, 204], [220, 214], [216, 230], [120, 236], [30, 230]], true), c.lg('gr', 0, 204, 0, 234, [[0, '#d6e8c0'], [1, '#a8cf9a']]), { s: INK, w: 1, so: 0.35 });
  for (i = 0; i < 16; i++) g += tuft(r, 32 + i * 12, 214 + r() * 14, 10 + r() * 10, ['#86bd84', '#a9d6a0', '#6faa72'], 3, 10);
  g += shad(r, 150, 216, 70, 6, 0.28, '#3a5a3a');
  function leg(x, col, dx) { return OL('M' + pt(x - 5, 170) + 'C' + pt(x - 5 + dx, 190) + ' ' + pt(x - 4 + dx, 200) + ' ' + pt(x - 3 + dx, 212) + 'L' + pt(x + 3 + dx, 212) + 'C' + pt(x + 4 + dx, 200) + ' ' + pt(x + 5 + dx, 190) + ' ' + pt(x + 5, 170) + 'Z', col, 1) + P(sm([[x - 4 + dx, 210], [x + 4 + dx, 210], [x + 3 + dx, 216], [x - 3 + dx, 216]], true), '#6a5440', { s: INK, w: 0.7, so: 0.5 }); }
  g += leg(178, '#c4b088', 4) + leg(124, '#c4b088', -2) + leg(196, '#d9c7a0', 4) + leg(106, '#d9c7a0', -2);
  g += OL(sm([[96, 150], [98, 128], [120, 116], [160, 114], [192, 124], [204, 146], [198, 170], [170, 178], [130, 178], [104, 170]], true), c.rg('db', 130, 120, 100, [[0, '#ede1c2'], [1, '#cdb98a']]), 1.4);
  g += P(blob(150, 164, 40, 12, r, { n: 8, irr: 0.06 }), '#fff3dc', { op: 0.7 });
  var sp = [[132, 132], [150, 126], [170, 130], [186, 140], [160, 144], [140, 148], [178, 156]];
  for (i = 0; i < sp.length; i++) g += P(blob(sp[i][0], sp[i][1], 3.6, 3, r, { n: 6, irr: 0.12 }), '#fffaec', { op: 0.9 });
  g += P(sm([[204, 138], [214, 132], [212, 144]], true), '#fffaec', { s: INK, w: 0.8, so: 0.5 });
  g += OL(sm([[96, 150], [92, 124], [86, 98], [76, 84], [92, 76], [104, 84], [112, 104], [120, 124]], true), c.lg('nk', 80, 0, 120, 0, [[0, '#e8dbbb'], [1, '#d3bf92']]), 1.2);
  g += OL('M86,62C68,48 48,40 30,40C40,56 62,70 82,76Z', '#d9c7a0', 1.2) + P('M80,64C66,54 52,48 42,48C50,58 64,66 78,70Z', '#f2c9c0') + ink('M78,64Q58,54 44,50', 1, 0.3, '#8fc9d6');
  g += OL('M96,60C100,44 112,32 130,26C128,44 116,60 102,70Z', '#c4b088', 1.2) + P('M100,58C104,46 112,38 122,34C120,46 112,56 104,64Z', '#f2c9c0');
  g += OL(sm([[56, 82], [60, 66], [78, 58], [98, 62], [106, 78], [98, 94], [78, 100], [62, 94]], true), c.rg('dh', 78, 66, 44, [[0, '#f0e4c8'], [1, '#d6c296']]), 1.4);
  g += P(blob(60, 86, 13, 10, r, { n: 8, irr: 0.06 }), '#fff3dc', { s: INK, w: 0.8, so: 0.35 }) + P(blob(48, 86, 4.6, 3.6, r, { n: 6, irr: 0.06 }), '#3a2c2a');
  g += P(sm([[74, 58], [72, 48], [78, 44], [80, 56]], true), '#b89c6a', { s: INK, w: 0.8, so: 0.5 }) + P(sm([[88, 58], [90, 48], [96, 46], [94, 58]], true), '#b89c6a', { s: INK, w: 0.8, so: 0.5 });
  g += eye(c, 76, 74, 1.35) + ink('M70,68Q74,64 80,66', 1, 0.6) + blush(c, 84, 88, 0.9, '#f08aa0') + ink('M56,92Q60,96 66,94', 1.2, 0.55);
  g += tuft(r, 40, 220, 14, ['#86bd84'], 3, 14);
  for (i = 0; i < 5; i++) g += flower(r, 40 + i * 40 + r() * 10, 224 + r() * 8, 0.7, ['#fff6f0', '#8fc9d6', '#f9d46a'][i % 3], '#f3b84a');
  return wrapA(c, s + wind + HI(c, g));
};

A.squirrel = function (c) {
  var r = c.r, i, s = wash(c, 120, 122, 106, 100, '#fbe8c8', '#f2c27e');
  var g = P(sm([[22, 216], [60, 206], [124, 211], [186, 204], [222, 214], [216, 230], [120, 236], [28, 230]], true), c.lg('gr', 0, 204, 0, 234, [[0, '#ead9a8'], [1, '#c9a468']]), { s: INK, w: 1, so: 0.35 });
  var lv = [[30, 222, '#c77b3d', -0.3], [60, 226, '#e8b85c', 0.4], [196, 224, '#c77b3d', 0.2], [220, 220, '#d9954a', -0.5], [170, 228, '#e8b85c', 0.9]];
  for (i = 0; i < lv.length; i++) g += leaf(lv[i][0], lv[i][1], 22, 10, lv[i][3], lv[i][2], 1);
  g += shad(r, 118, 214, 64, 6, 0.28, '#5a3a14');
  g += OL(sm([[150, 198], [186, 188], [208, 152], [206, 106], [186, 70], [160, 58], [146, 74], [160, 92], [168, 120], [160, 150], [134, 170]], true), c.lg('tl', 130, 60, 210, 200, [[0, '#f2b76e'], [0.5, '#d98c4a'], [1, '#c77b3d']]), 1.4);
  for (i = 0; i < 4; i++) g += ink(sm([[160 + i * 7, 186 - i * 12], [184 + i * 4, 160 - i * 10], [190 + i * 2, 120], [178 - i * 2, 84 + i * 6]], false), 1.2, 0.3, '#8a4a1c');
  g += OL(sm([[84, 202], [78, 170], [86, 140], [104, 122], [128, 122], [148, 140], [154, 170], [148, 202], [116, 208]], true), c.rg('sb', 100, 130, 90, [[0, '#e8a266'], [1, '#c77b3d']]), 1.4) + P(blob(116, 172, 22, 28, r, { n: 8, irr: 0.06 }), '#f6e4be', { op: 0.9 });
  g += OL(sm([[84, 206], [84, 198], [102, 196], [108, 204], [100, 210]], true), '#f6e4be', 1) + OL(sm([[130, 206], [128, 198], [146, 196], [152, 204], [144, 210]], true), '#f6e4be', 1);
  g += OL('M88,78C82,60 86,50 96,46C106,52 108,64 104,76Z', '#c77b3d', 1.1) + OL('M140,78C146,60 142,50 132,46C122,52 120,64 124,76Z', '#c77b3d', 1.1) + P('M92,72C90,62 92,56 96,54C100,58 102,64 100,72Z', '#f5a0a0', { op: 0.8 }) + P('M136,72C138,62 136,56 132,54C128,58 126,64 128,72Z', '#f5a0a0', { op: 0.8 });
  g += ink('M92,50L90,40 M96,46L98,38 M134,50L136,40 M132,46L130,38', 1.2, 0.5);
  g += OL(sm([[84, 100], [88, 80], [106, 70], [128, 72], [142, 88], [142, 108], [128, 122], [104, 124], [88, 116]], true), c.rg('sh', 104, 84, 60, [[0, '#e8a266'], [1, '#c4733a']]), 1.4);
  g += P(blob(113, 112, 22, 11, r, { n: 8, irr: 0.07 }), '#f6e4be') + eye(c, 100, 98, 1.3) + eye(c, 126, 98, 1.3) + blush(c, 90, 110, 1) + blush(c, 136, 110, 1);
  g += P(blob(113, 106, 4.2, 3.2, r, { n: 6, irr: 0.06 }), '#3a2420') + ink('M113,109Q109,116 103,114 M113,109Q117,116 123,114', 1.3, 0.65) + whisk(90, 108, -1, 16) + whisk(136, 108, 1, 16);
  g += OL(sm([[92, 164], [98, 152], [126, 150], [132, 162], [130, 184], [118, 198], [108, 198], [96, 184]], true), c.rg('ac', 110, 164, 40, [[0, '#f7d78a'], [1, '#d99a3a']]), 1.2) + ink('M104,172Q108,184 112,192', 0.9, 0.3, '#8a5a1c');
  g += OL(sm([[88, 156], [90, 142], [104, 134], [120, 134], [134, 142], [136, 156], [112, 164]], true), '#8a5a30', 1.2);
  for (i = 0; i < 6; i++) g += ink('M' + pt(94 + i * 7, 148) + 'Q' + pt(98 + i * 7, 152) + ' ' + pt(102 + i * 7, 148), 0.8, 0.4, '#f0d29a');
  g += P(blob(112, 132, 4, 3.4, r, { n: 6 }), '#5a3a1c', { s: INK, w: 0.7, so: 0.5 });
  g += OL(blob(96, 148, 11, 22, r, { n: 8, irr: 0.06, rot: 0.5 }), '#cf8244', 1.1) + OL(blob(130, 148, 11, 22, r, { n: 8, irr: 0.06, rot: -0.5 }), '#cf8244', 1.1) + OL(blob(108, 165, 8, 6, r, { n: 7, irr: 0.07 }), '#f6e4be', 0.9) + OL(blob(120, 165, 8, 6, r, { n: 7, irr: 0.07 }), '#f6e4be', 0.9);
  g += star4(204, 42, 6, '#f6c65b') + star4(38, 66, 4.5, '#f6d58b');
  return wrapA(c, s + HI(c, g));
};

A.turtle = function (c) {
  var r = c.r, i, s = wash(c, 120, 124, 106, 100, '#fcf3c8', '#cfe6bc');
  var rays = '';
  for (i = 0; i < 6; i++) rays += '<path d="' + place('M0,0C20,-8 60,-6 130,-18C110,-2 60,10 0,10Z', 196, 50, 1.6 + i * 0.28, 1) + '" fill="#f6d77a" opacity="' + F(0.28 - i * 0.02) + '"/>';
  s += MB(c, rays);
  s += glow(c, 'sg', 196, 50, 56, '#ffe8a0', 0.9);
  var sun = '';
  for (i = 0; i < 10; i++) sun += '<path d="' + place('M0,0C3,-5 9,-5 12,0C9,5 3,5 0,0Z', 196 + Math.cos(i * 0.628) * 26, 50 + Math.sin(i * 0.628) * 26, i * 0.628, 1.3) + '" fill="#f2c94c"/>';
  sun += P(blob(196, 50, 22, 22, r, { n: 9, irr: 0.04 }), c.rg('sd', 190, 44, 28, [[0, '#fff3b0'], [1, '#f2b830']]), { s: INK, w: 1, so: 0.45 });
  var g = shad(r, 120, 214, 98, 8, 0.28, '#3a4a2a');
  g += OL(sm([[22, 210], [28, 190], [70, 180], [130, 178], [188, 184], [220, 196], [218, 214], [160, 224], [80, 224]], true), c.lg('rk', 0, 180, 0, 224, [[0, '#cfd4b8'], [1, '#9aa586']]), 1.3) + ink('M40,206Q80,200 110,206', 1, 0.3) + tuft(r, 44, 190, 12, ['#7fbf8e', '#a5d8a0'], 4, 16) + tuft(r, 200, 196, 12, ['#7fbf8e', '#a5d8a0'], 4, 16);
  g += OL(blob(70, 180, 14, 9, r, { n: 7, irr: 0.07 }), '#8fcf9a', 1) + OL(sm([[42, 164], [30, 168], [38, 174], [50, 170]], true), '#8fcf9a', 0.9);
  g += OL(sm([[172, 160], [188, 140], [200, 124], [214, 130], [204, 154], [186, 176]], true), '#8fcf9a', 1.2);
  g += OL(blob(166, 180, 14, 9, r, { n: 7, irr: 0.07 }), '#8fcf9a', 1);
  g += OL(sm([[48, 172], [78, 188], [124, 192], [166, 188], [186, 174], [180, 184], [160, 198], [120, 204], [74, 200], [52, 186]], true), '#e8d27a', 1.2);
  g += OL(sm([[52, 172], [54, 138], [76, 110], [116, 98], [156, 106], [178, 130], [184, 170], [150, 184], [110, 188], [74, 184]], true), c.rg('sh', 100, 120, 110, [[0, '#b6e0a8'], [0.55, '#7fbf8e'], [1, '#5ea374']]), 1.5);
  var pl = [[116, 134, 26, 20, 0], [80, 150, 16, 18, -0.6], [152, 148, 16, 18, 0.6], [100, 172, 18, 12, 0.1], [136, 172, 18, 12, -0.1]];
  g += P(poly([[96, 120], [136, 120], [146, 138], [126, 152], [102, 152], [88, 138]], 0.2, 1.2, r), '#9fd49a', { s: '#3f7a52', w: 1.4, so: 0.7, op: 0.9 });
  g += ink('M84,140Q70,150 66,166 M148,140Q164,150 168,166 M100,152Q96,168 100,184 M136,152Q140,168 136,184 M116,152L116,186 M82,128Q96,118 100,122 M150,128Q138,118 134,122', 1.4, 0.45, '#3f7a52');
  g += P(sm([[70, 140], [86, 120], [104, 112], [86, 124]], false) + 'Z', '#ffffff', { op: 0.3 });
  g += OL(blob(208, 116, 19, 16, r, { n: 9, irr: 0.05, rot: -0.3 }), c.rg('th', 202, 108, 26, [[0, '#c4ecb4'], [1, '#86c996']]), 1.3);
  g += sleepEye(212, 112, 6) + ink('M214,124Q220,128 226,122', 1.5, 0.7) + blush(c, 206, 122, 0.9, '#f08aa0') + P(blob(224, 116, 1.4, 1.2, r, { n: 5 }), '#3a4a2a');
  g += star4(110, 62, 6, '#f6c65b') + star4(60, 96, 4, '#f9dfa0') + star4(160, 90, 4.5, '#f9dfa0');
  return wrapA(c, s + sun + HI(c, g));
};

/* ---------- minis (48 x 48) ---------- */
function miniSvg(inner) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">' + inner + '</svg>'; }
function mp(d, f, w) { return '<path d="' + d + '" fill="' + f + '" stroke="' + INK + '" stroke-width="' + (w || 1.3) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
function mi(d, w) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="' + (w || 1.4) + '" stroke-linecap="round"/>'; }
function mdot(x, y, rr) { return '<path d="' + sm([[x - rr, y], [x, y - rr * 1.1], [x + rr, y], [x, y + rr * 1.1]], true) + '" fill="' + INK + '"/>'; }
var MN = {
  cat: function () { return mp('M8,25L7,7L20,15Z', '#F2B38A') + mp('M40,25L41,7L28,15Z', '#F2B38A') + mp(sm([[6, 29], [8, 21], [15, 16], [24, 15], [33, 16], [40, 21], [42, 29], [37, 38], [24, 41], [11, 38]], true), '#F2B38A') + mp(sm([[17, 33], [24, 31], [31, 33], [30, 38], [24, 39], [18, 38]], true), '#FFE9D2', 0.8) + mi('M13,27Q16,30 19,27 M29,27Q32,30 35,27', 1.5) + mp('M22,32L26,32L24,34Z', '#e88a8a', 0.7) + mi('M24,34Q22,37 19,36 M24,34Q26,37 29,36', 1.1); },
  owl: function () { return mp('M10,18L9,6L19,12Z', '#4B4FA3') + mp('M38,18L39,6L29,12Z', '#4B4FA3') + mp(sm([[7, 28], [9, 16], [17, 11], [24, 10], [31, 11], [39, 16], [41, 28], [36, 40], [24, 43], [12, 40]], true), '#4B4FA3') + mp(sm([[10, 24], [14, 17], [20, 16], [24, 22], [28, 16], [34, 17], [38, 24], [34, 31], [28, 30], [24, 26], [20, 30], [14, 31]], true), '#c9caf5', 0.8) + mp(sm([[11, 24], [14, 19], [19, 19], [22, 24], [19, 29], [14, 29]], true), '#F6D58B', 0.9) + mp(sm([[26, 24], [29, 19], [34, 19], [37, 24], [34, 29], [29, 29]], true), '#F6D58B', 0.9) + mdot(17, 24, 2.2) + mdot(31, 24, 2.2) + mp('M22,29L26,29L24,34Z', '#E8A83C', 0.8) + mp(sm([[16, 38], [24, 33], [32, 38], [24, 41]], true), '#F6D58B', 0.7); },
  bunny: function () { return mp('M15,22C11,12 11,5 15,2C20,6 21,14 20,22Z', '#F4A9C0') + mp('M33,22C37,12 37,5 33,2C28,6 27,14 28,22Z', '#F4A9C0') + mp('M16,19C14,12 14,8 16,6C18,9 19,13 19,19Z', '#BFE3B4', 0.6) + mp('M32,19C34,12 34,8 32,6C30,9 29,13 29,19Z', '#BFE3B4', 0.6) + mp(sm([[7, 32], [10, 24], [17, 20], [24, 19], [31, 20], [38, 24], [41, 32], [35, 41], [24, 43], [13, 41]], true), '#F4A9C0') + mdot(17, 30, 1.9) + mdot(31, 30, 1.9) + mp('M22,34L26,34L24,36Z', '#e07a9a', 0.7) + mi('M24,36Q21,39 18,38 M24,36Q27,39 30,38', 1.1) + '<path d="M10,44Q14,40 15,44M33,44Q35,39 38,44" fill="none" stroke="#7fbf7c" stroke-width="2" stroke-linecap="round"/>'; },
  deer: function () { return mp('M12,22C6,18 3,14 3,10C9,10 15,14 17,19Z', '#8FC9D6') + mp('M36,22C42,18 45,14 45,10C39,10 33,14 31,19Z', '#8FC9D6') + mp('M19,13L17,5 M29,13L31,5', '#D9C7A0', 1.6) + mp(sm([[9, 28], [12, 20], [18, 15], [24, 14], [30, 15], [36, 20], [39, 28], [34, 40], [24, 44], [14, 40]], true), '#D9C7A0') + mp(sm([[16, 36], [24, 33], [32, 36], [30, 42], [24, 43], [18, 42]], true), '#F6EBD2', 0.8) + mdot(17, 27, 2) + mdot(31, 27, 2) + mdot(24, 37, 1.7) + '<path d="M22,12Q24,9 26,12" fill="none" stroke="#8FC9D6" stroke-width="1.6" stroke-linecap="round"/>'; },
  squirrel: function () { return mp(sm([[34, 44], [44, 36], [45, 22], [40, 10], [32, 6], [30, 14], [36, 22], [34, 32], [28, 38]], true), '#C77B3D') + mp('M13,17C10,10 12,6 16,5C20,8 21,13 19,18Z', '#C77B3D') + mp('M31,17C34,10 32,6 28,5C24,8 23,13 25,18Z', '#C77B3D') + mp(sm([[7, 28], [10, 19], [17, 14], [24, 13], [31, 14], [37, 19], [40, 28], [35, 36], [24, 38], [12, 36]], true), '#C77B3D') + mp(sm([[15, 29], [24, 27], [33, 29], [30, 35], [24, 36], [18, 35]], true), '#F6E4BE', 0.8) + mdot(16, 24, 2) + mdot(32, 24, 2) + mp('M22,30L26,30L24,32Z', '#3a2420', 0.6) + mp(sm([[14, 42], [16, 38], [24, 36], [32, 38], [34, 42], [28, 47], [20, 47]], true), '#E8B85C', 1.2) + mp(sm([[13, 40], [16, 36], [24, 34], [32, 36], [35, 40], [24, 41]], true), '#8a5a30', 1); },
  turtle: function () { return mp(sm([[34, 30], [40, 24], [44, 22], [45, 28], [40, 33], [34, 34]], true), '#7FBF8E', 1.2) + mp(sm([[5, 36], [6, 28], [12, 21], [22, 18], [32, 21], [38, 28], [40, 36], [32, 41], [14, 41]], true), '#7FBF8E') + mp(sm([[16, 26], [22, 23], [28, 26], [27, 32], [22, 34], [17, 32]], true), '#a8d9a0', 0.9) + mi('M11,28Q14,33 13,38 M33,28Q30,33 31,38 M17,32L12,35 M27,32L32,35', 1) + mdot(42, 26, 1.1) + mp(sm([[8, 38], [14, 42], [34, 42], [40, 38], [38, 44], [10, 44]], true), '#F2C94C', 1) + mp(sm([[34, 6], [37, 3], [40, 6], [43, 5], [41, 9], [43, 12], [39, 11], [36, 14], [35, 10], [31, 9]], true), '#F2C94C', 1); }
};

/* ---------- public API ---------- */
var ANIMALS = ['cat', 'owl', 'bunny', 'deer', 'squirrel', 'turtle'];
var FX = {
  1: { particles: 'mist', light: 'sun' }, 2: { particles: 'steam', light: 'sun' }, 3: { particles: 'dew', light: 'sun' }, 4: { particles: 'glints', light: 'sun' },
  5: { particles: 'steam', light: 'sun' }, 6: { particles: 'petals', light: 'sun' }, 7: { particles: 'leaves', light: 'sun' }, 8: { particles: 'glints', light: 'sun' },
  9: { particles: 'seeds', light: 'sun' }, 10: { particles: 'foam', light: 'sun' }, 11: { particles: 'rain', light: 'none' }, 12: { particles: 'motes', light: 'none' },
  13: { particles: 'grain', light: 'sun' }, 14: { particles: 'petals', light: 'sun' }, 15: { particles: 'embers', light: 'none' }, 16: { particles: 'sparks', light: 'none' },
  17: { particles: 'fireflies', light: 'moon' }, 18: { particles: 'stars', light: 'moon' }, 19: { particles: 'motes', light: 'moon' }
};
function clampN(n) { n = Math.round(+n) || 1; return n < 1 ? 1 : n > 19 ? 19 : n; }
var API = {
  scene: function (n) { n = clampN(n); return S[n](Ctx(n * 131 + 7)); },
  motif: function (n) { n = clampN(n); var c = Ctx(n * 71 + 3); c.css = []; return mwrap(c, M[n](c)); },
  animal: function (key) { var k = ANIMALS.indexOf(key) < 0 ? 'cat' : key, c = Ctx(900 + ANIMALS.indexOf(k)); return A[k](c); },
  mini: function (key) { var k = ANIMALS.indexOf(key) < 0 ? 'cat' : key; return miniSvg(MN[k]()); },
  fx: FX
};
var root = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this);
root.QUIZ_ART = API;
})();
