/* QUIZ1 art round 2, file A: scene 2 (Tea by the Window) and scene 19 (The Last Lamp). Overrides art.js. */
(function () {
'use strict';
var A = window.QUIZ_ART; if (!A) return;
var base = A.scene, cc = 0;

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
function dot(x, y, rx, ry, fill, op) { rx = F(rx); ry = F(ry); return '<path d="M' + pt(x - rx, y) + 'a' + rx + ',' + ry + ' 0 1,0 ' + F(rx * 2) + ',0a' + rx + ',' + ry + ' 0 1,0 -' + F(rx * 2) + ',0Z" fill="' + fill + '"' + (op != null ? ' fill-opacity="' + F2(op) + '"' : '') + '/>'; }
function place(d, x, y, ang, sx, sy) {
  var ca = Math.cos(ang || 0), sa = Math.sin(ang || 0); sx = sx == null ? 1 : sx; sy = sy == null ? sx : sy;
  return d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (m, a, b) { var px = a * sx, py = b * sy; return pt(x + px * ca - py * sa, y + px * sa + py * ca); });
}
function hx(s) { s = s.replace('#', ''); return [parseInt(s.substr(0, 2), 16), parseInt(s.substr(2, 2), 16), parseInt(s.substr(4, 2), 16)]; }
function mix(a, b, t) { var p = hx(a), q = hx(b), o = '#'; for (var i = 0; i < 3; i++) { var v = Math.round(p[i] + (q[i] - p[i]) * t); o += (v < 16 ? '0' : '') + v.toString(16); } return o; }
function P(d, fill, ex) { return '<path d="' + d + '" fill="' + fill + '"' + (ex ? ' ' + ex : '') + '/>'; }
function K(d, col, w, op, ex) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '"' + (op != null ? ' stroke-opacity="' + op + '"' : '') + ' stroke-linecap="round"' + (ex ? ' ' + ex : '') + '/>'; }
function lerp(a, b, t) { return a + (b - a) * t; }
function F2(n) { return Math.round(n * 100) / 100; }
function Ctx(u, seed) {
  var c = { u: u, r: RNG(seed), defs: [], k: 0 };
  function st(a) { var s = ''; for (var i = 0; i < a.length; i++) s += '<stop offset="' + a[i][0] + '" stop-color="' + a[i][1] + '"' + (a[i][2] != null ? ' stop-opacity="' + a[i][2] + '"' : '') + '/>'; return s; }
  c.id = function (n) { return n || ('g' + (++c.k)); };
  c.lg = function (n, x1, y1, x2, y2, s) { n = c.id(n); c.defs.push('<linearGradient id="' + u + n + '" gradientUnits="userSpaceOnUse" x1="' + F(x1) + '" y1="' + F(y1) + '" x2="' + F(x2) + '" y2="' + F(y2) + '">' + st(s) + '</linearGradient>'); return 'url(#' + u + n + ')'; };
  c.bg = function (n, x1, y1, x2, y2, s) { n = c.id(n); c.defs.push('<linearGradient id="' + u + n + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' + st(s) + '</linearGradient>'); return 'url(#' + u + n + ')'; };
  c.rg = function (n, cx, cy, rad, s) { n = c.id(n); c.defs.push('<radialGradient id="' + u + n + '" gradientUnits="userSpaceOnUse" cx="' + F(cx) + '" cy="' + F(cy) + '" r="' + F(rad) + '">' + st(s) + '</radialGradient>'); return 'url(#' + u + n + ')'; };
  c.og = function (n, cx, cy, rad, s) { n = c.id(n); c.defs.push('<radialGradient id="' + u + n + '" cx="' + cx + '" cy="' + cy + '" r="' + rad + '">' + st(s) + '</radialGradient>'); return 'url(#' + u + n + ')'; };
  return c;
}
function glow(c, x, y, rad, col, a, sq) { return P(blob(x, y, rad, rad * (sq || 1), c.r, { n: 8, irr: 0.03 }), c.rg(null, x, y, rad, [[0, col, a], [0.4, col, a * 0.38], [1, col, 0]])); }
function wrap(c, body, filters) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice"><defs>' + c.defs.join('') + filters + '</defs>' + body + '</svg>';
}
function blurF(id, sd) { return '<filter id="' + id + '" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="' + sd + '"/></filter>'; }
function dispF(id, bf, sc, seed) { return '<filter id="' + id + '" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency="' + bf + '" numOctaves="2" seed="' + seed + '" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="' + sc + '" xChannelSelector="R" yChannelSelector="G"/></filter>'; }
var STAR = 'M0,-1C0.1,-0.15 0.15,-0.1 1,0C0.15,0.1 0.1,0.15 0,1C-0.1,0.15 -0.15,0.1 -1,0C-0.15,-0.1 -0.1,-0.15 0,-1Z';
var LEAF = 'M0,0C0.15,-0.5 0.7,-0.55 1,0C0.7,0.55 0.15,0.5 0,0Z';
function S(c, id, x, y, ang, sx, sy, fill) { return '<use href="#' + c.u + id + '" transform="translate(' + pt(x, y) + ')' + (ang ? ' rotate(' + F(ang * 57.296) + ')' : '') + ' scale(' + F2(sx) + (sy == null ? '' : ',' + F2(sy)) + ')"' + (fill ? ' fill="' + fill + '"' : '') + '/>'; }
function defs0(c) {
  c.defs.push('<path id="' + c.u + 'st" d="' + place(STAR, 0, 0, 0, 10) + '"/>');
  c.defs.push('<path id="' + c.u + 'lf" d="' + place(LEAF, 0, 0, 0, 100, 100) + '"/>');
}
function wave(r, x0, x1, y, amp, step) { var p = [], x; for (x = x0; x <= x1 + 0.1; x += step) p.push([x, y + (r() - 0.5) * amp]); return sm(p); }

/* =================== SCENE 2 : TEA BY THE WINDOW =================== */
var HAZE2 = '#f5d9c2';
function house(c, x, b, w, h, col, rcol, t, o) {
  var r = c.r, D = '', ik = mix('#6a4a3a', HAZE2, t * 0.9), i;
  var litR = o.lit > 0;
  var wl = mix(col[0], HAZE2, t), wm = mix(col[1], HAZE2, t), wd = mix(col[2], HAZE2, t);
  var eave = b - h, rise = h * (o.rise || 0.4), ax = x + w * (0.5 + (r() - 0.5) * 0.1), ay = eave - rise;
  var wallG = c.bg(null, 0, 0, 1, 0, litR ? [[0, wd], [0.55, wm], [1, wl]] : [[0, wl], [0.45, wm], [1, wd]]);
  D += P('M' + pt(x, b) + 'Q' + pt(x - 0.8, b - h * 0.5) + ' ' + pt(x + 0.3, eave) + 'L' + pt(x + w, eave + 0.6) + 'Q' + pt(x + w + 0.8, b - h * 0.5) + ' ' + pt(x + w, b) + 'Z', wallG);
  for (i = 0; i < (t < 0.2 ? Math.round(w / 9) : 2); i++) D += dot(x + r() * w, eave + h * (0.3 + r() * 0.65), 3 + r() * 4, 1.4 + r() * 2, r() < 0.5 ? wl : wd, 0.22);
  var rl = mix(rcol[0], HAZE2, t), rm = mix(rcol[1], HAZE2, t), rd = mix(rcol[2], HAZE2, t);
  var rg = c.bg(null, 0, 0, 1, 0, litR ? [[0, rd], [0.6, rm], [1, rl]] : [[0, rl], [0.4, rm], [1, rd]]);
  var x0 = x - 6, x1 = x + w + 6, ye = eave + 3;
  D += P('M' + pt(x0, ye) + 'Q' + pt(x + w * 0.22, eave - rise * 0.52) + ' ' + pt(ax, ay) + 'Q' + pt(x + w * 0.78, eave - rise * 0.52) + ' ' + pt(x1, ye) + 'Q' + pt(ax, ye + 3.5) + ' ' + pt(x0, ye) + 'Z', rg);
  var rows = Math.max(2, Math.round(rise / 5)), rs = '';
  for (i = 1; i <= rows; i++) {
    var f = i / (rows + 0.6), yy = lerp(ye, ay, f), half = (1 - f) * (w / 2 + 6) + 1;
    rs += 'M' + pt(ax - half + 1, yy + 0.8) + 'Q' + pt(ax, yy + 2.2) + ' ' + pt(ax + half - 1, yy + 0.8);
  }
  D += K(rs, mix('#5a2e22', HAZE2, t), 0.55, 0.5);
  D += K('M' + pt(ax + 1, ay + 1) + 'Q' + pt(x + w * 0.8, eave - rise * 0.5) + ' ' + pt(x1 - 1, ye - 0.2), mix('#fff0d0', HAZE2, t * 0.5), 1.1, litR ? 0.85 : 0.35);
  D += K('M' + pt(x0 + 1, ye + 0.4) + 'Q' + pt(ax, ye + 3.8) + ' ' + pt(x1 - 1, ye + 0.4), ik, 0.8, 0.55);
  D += P('M' + pt(x + 0.5, eave + 1) + 'L' + pt(x + w, eave + 1.5) + 'L' + pt(x + w, eave + 6) + 'Q' + pt(x + w / 2, eave + 9) + ' ' + pt(x, eave + 6) + 'Z', '#7a4636', 'opacity="' + F2(0.28 * (1 - t)) + '"');
  if (o.chim) {
    var cx = x + w * o.chim;
    D += P('M' + pt(cx - 3, ye - 5) + 'L' + pt(cx - 2.6, ye - 15) + 'L' + pt(cx + 3.2, ye - 15.4) + 'L' + pt(cx + 3.6, ye - 6) + 'Z', mix('#c98a6a', HAZE2, t)) + P('M' + pt(cx - 3.4, ye - 15) + 'L' + pt(cx + 3.8, ye - 15.6) + 'L' + pt(cx + 3.6, ye - 17.4) + 'L' + pt(cx - 3.4, ye - 17) + 'Z', mix('#8a5a48', HAZE2, t));
  }
  var nw = o.nw || Math.max(1, Math.round(w / 24)), gw = w / nw, hh = Math.min(15, h * 0.3), wwid = Math.min(11, gw * 0.46);
  for (i = 0; i < nw; i++) {
    var wx = x + gw * (i + 0.5), wy = eave + h * 0.2, ww = wwid, lit = o.lights && o.lights.indexOf(i) >= 0;
    if (o.door === i) continue;
    if (t < 0.5 && o.shut) D += P('M' + pt(wx - ww / 2 - 4.4, wy - 0.5) + 'L' + pt(wx - ww / 2 - 0.6, wy) + 'L' + pt(wx - ww / 2 - 0.6, wy + hh) + 'L' + pt(wx - ww / 2 - 4.4, wy + hh + 0.6) + 'Z', mix(o.shut, HAZE2, t)) + P('M' + pt(wx + ww / 2 + 0.6, wy) + 'L' + pt(wx + ww / 2 + 4.4, wy - 0.5) + 'L' + pt(wx + ww / 2 + 4.4, wy + hh + 0.6) + 'L' + pt(wx + ww / 2 + 0.6, wy + hh) + 'Z', mix(o.shut, HAZE2, t));
    D += P('M' + pt(wx - ww / 2 - 1, wy + hh + 1) + 'L' + pt(wx + ww / 2 + 1, wy + hh + 1) + 'L' + pt(wx + ww / 2 + 2, wy + hh + 3) + 'L' + pt(wx - ww / 2 - 2, wy + hh + 3.2) + 'Z', mix('#fff3e0', HAZE2, t));
    D += P('M' + pt(wx - ww / 2, wy + 0.4) + 'Q' + pt(wx, wy - 3.4) + ' ' + pt(wx + ww / 2, wy + 0.2) + 'L' + pt(wx + ww / 2, wy + hh) + 'L' + pt(wx - ww / 2, wy + hh) + 'Z', mix('#fff3e0', HAZE2, t));
    var gl = lit ? c.bg(null, 0, 0, 0, 1, [[0, mix('#ffe9a0', HAZE2, t * 0.5)], [1, mix('#f2a24a', HAZE2, t * 0.5)]]) : c.bg(null, 0, 0, 0, 1, [[0, mix('#9ab9c8', HAZE2, t)], [0.6, mix('#5e7c92', HAZE2, t)], [1, mix('#3f5670', HAZE2, t)]]);
    D += P('M' + pt(wx - ww / 2 + 1, wy + 1) + 'Q' + pt(wx, wy - 2.2) + ' ' + pt(wx + ww / 2 - 1, wy + 0.8) + 'L' + pt(wx + ww / 2 - 1, wy + hh - 1) + 'L' + pt(wx - ww / 2 + 1, wy + hh - 1) + 'Z', gl);
    if (t < 0.5) D += K('M' + pt(wx, wy - 1.5) + 'L' + pt(wx, wy + hh - 1) + 'M' + pt(wx - ww / 2 + 1, wy + hh * 0.5) + 'L' + pt(wx + ww / 2 - 1, wy + hh * 0.5), mix('#fff3e0', HAZE2, t), 0.7, 0.9) + K('M' + pt(wx - ww / 2 + 1.6, wy + 2) + 'L' + pt(wx - ww / 2 + 3.4, wy + hh * 0.4), '#ffffff', 0.9, 0.55);
    if (o.box && o.box.indexOf(i) >= 0 && t < 0.3) { D += P('M' + pt(wx - ww / 2 - 1.5, wy + hh + 3) + 'L' + pt(wx + ww / 2 + 1.5, wy + hh + 3) + 'L' + pt(wx + ww / 2 + 0.8, wy + hh + 6.5) + 'L' + pt(wx - ww / 2 - 0.8, wy + hh + 6.5) + 'Z', '#a8603c'); for (var q = 0; q < 5; q++) D += P(blob(wx - ww / 2 + q * ww / 4 + (r() - 0.5), wy + hh + 2 + (r() - 0.5), 1.8, 1.5, r, { n: 5 }), q % 2 ? '#e86a5a' : '#f6b24a') + P(blob(wx - ww / 2 + q * ww / 4 + 1, wy + hh + 3.4, 1.6, 1, r, { n: 5 }), '#4f8a4c'); }
  }
  if (o.door != null) {
    var dx = x + gw * (o.door + 0.5), dh = Math.min(22, h * 0.42), dw = 8.6;
    D += P('M' + pt(dx - dw / 2 - 1.4, b) + 'L' + pt(dx - dw / 2 - 1.4, b - dh + 3) + 'Q' + pt(dx, b - dh - 3.2) + ' ' + pt(dx + dw / 2 + 1.4, b - dh + 3) + 'L' + pt(dx + dw / 2 + 1.4, b) + 'Z', mix('#fff3e0', HAZE2, t));
    D += P('M' + pt(dx - dw / 2, b) + 'L' + pt(dx - dw / 2, b - dh + 3.4) + 'Q' + pt(dx, b - dh - 1.4) + ' ' + pt(dx + dw / 2, b - dh + 3.4) + 'L' + pt(dx + dw / 2, b) + 'Z', c.bg(null, 0, 0, 1, 0, [[0, mix(o.doorc || '#3e6a78', HAZE2, t)], [1, mix(mix(o.doorc || '#3e6a78', '#ffffff', 0.35), HAZE2, t)]]));
    if (t < 0.4) D += P(blob(dx + 2, b - dh * 0.45, 0.8, 0.8, r, { n: 5 }), '#f6d27a') + K('M' + pt(dx - 1, b - dh + 5) + 'L' + pt(dx - 1, b - 2), mix('#1d3a46', HAZE2, t), 0.5, 0.5);
    D += P('M' + pt(dx - dw / 2 - 3, b) + 'L' + pt(dx + dw / 2 + 3, b) + 'L' + pt(dx + dw / 2 + 2.4, b - 1.6) + 'L' + pt(dx - dw / 2 - 2.4, b - 1.6) + 'Z', mix('#c9a888', HAZE2, t));
  }
  D += K('M' + pt(x + 0.4, b) + 'Q' + pt(x - 0.4, b - h * 0.5) + ' ' + pt(x + 0.5, eave + 1), ik, 0.8, 0.5);
  D += K('M' + pt(x + w, b) + 'Q' + pt(x + w + 0.6, b - h * 0.5) + ' ' + pt(x + w, eave + 1.5), ik, 0.6, 0.35);
  return D;
}
function leafy(c, cx, cy, rx, ry, n, cols, sz, sunx) {
  var r = c.r, D = '', i;
  for (i = 0; i < n; i++) {
    var a = r() * 6.283, d = Math.sqrt(r()), lx = cx + Math.cos(a) * rx * d, ly = cy + Math.sin(a) * ry * d, lit = (lx - cx) * (sunx - cx) > 0 ? 1 : 0;
    var t = (ly - cy) / ry; var col = cols[Math.min(cols.length - 1, Math.max(0, Math.floor((t + 1) / 2 * cols.length + (lit ? -0.8 : 0.6) + (r() - 0.5))))];
    D += S(c, 'lf', lx, ly, a + (r() - 0.5), sz * (0.7 + r() * 0.6) / 100, sz * 0.5 * (0.7 + r() * 0.6) / 100, col);
  }
  return D;
}
function wisp(c, x0, y0, h, amp, w, ph, op) {
  var p = [], i, n = 7, r = c.r;
  for (i = 0; i <= n; i++) { var t = i / n; p.push([x0 + Math.sin(t * 3.4 + ph) * amp * (0.25 + t * 0.9) + (r() - 0.5) * 1.4, y0 - t * h]); }
  var g = c.lg(null, 0, y0, 0, y0 - h, [[0, '#fffdf6', Math.min(1, op * 1.3)], [0.6, '#fffaf0', op * 0.8], [1, '#fffaf0', 0]]);
  return K(sm(p), '#b88a78', w * 1.5, 0.16) + K(sm(p), g, w, null, 'stroke-linejoin="round"');
}
function cupShape(c, cx, by, s) {
  var r = c.r, D = '', X = function (v) { return cx + v * s; }, Y = function (v) { return by + v * s; }, i;
  var rimY = -46;
  D += P(sm([[X(-14), Y(0)], [X(-44), Y(5)], [X(-86), Y(14)], [X(-100), Y(18)], [X(-76), Y(19)], [X(-38), Y(10)], [X(8), Y(5)]], true), c.lg(null, X(12), Y(2), X(-100), Y(18), [[0, '#5a2e22', 0.55], [0.6, '#7a4636', 0.28], [1, '#8a5a46', 0]]));
  D += P(blob(cx, Y(3), 46 * s, 8.4 * s, r, { n: 9, irr: 0.02 }), c.lg(null, X(-46), 0, X(46), 0, [[0, '#8fa8a8'], [0.5, '#dbe6df'], [1, '#fff6e2']]));
  D += P(blob(cx + 1, Y(1.2), 38 * s, 6.2 * s, r, { n: 9, irr: 0.02 }), c.lg(null, 0, Y(-6), 0, Y(8), [[0, '#a6b8b2'], [0.6, '#dfe9e0'], [1, '#f6efdc']]));
  D += K('M' + pt(X(-44), Y(4.6)) + 'Q' + pt(X(0), Y(12.5)) + ' ' + pt(X(44), Y(4.6)), '#fffaf0', 0.9, 0.8);
  D += K('M' + pt(X(-40), Y(2)) + 'Q' + pt(X(-10), Y(-4.6)) + ' ' + pt(X(30), Y(-4.2)), '#6f8c8c', 0.7, 0.5);
  D += P(blob(cx - 2, Y(1.6), 21 * s, 3.8 * s, r, { n: 7 }), '#4a3a30', 'opacity=".35"');
  var body = [[X(-31), Y(rimY + 1)], [X(-32.5), Y(-30)], [X(-28), Y(-14)], [X(-20), Y(-3)], [X(-12), Y(0)], [X(14), Y(0.4)], [X(21), Y(-3)], [X(29), Y(-14)], [X(32.5), Y(-30)], [X(31), Y(rimY + 1)]];
  var bg = c.lg(null, X(-32), 0, X(33), 0, [[0, '#5f8890'], [0.28, '#86b3b3'], [0.62, '#b9d6c8'], [0.86, '#f0ecce'], [1, '#fff7da']]);
  D += P(sm(body, true), bg);
  var dip = [];
  for (i = 0; i <= 8; i++) dip.push([X(-31.5 + i * 7.9), Y(-31 + Math.sin(i * 1.3 + 0.5) * 1.8 + (r() - 0.5) * 0.8)]);
  D += P('M' + pt(X(-31.5), Y(rimY + 1)) + cont(sm(dip)) + 'L' + pt(X(31), Y(rimY + 1)) + 'Z', c.lg(null, X(-32), 0, X(33), 0, [[0, '#b8cdc2'], [0.35, '#dbe8d6'], [0.75, '#f6f2d8'], [1, '#fffaea']]));
  D += K(sm(dip), '#8a6c50', 0.7, 0.45);
  for (i = 0; i < 2; i++) { var dxx = X(-14 + i * 24 + r() * 4), dyy = Y(-28 + Math.sin((dxx - cx) * 0.2) * 2); var dl = (6 + r() * 5) * s; D += P('M' + pt(dxx - 1.8 * s, dyy - 1) + 'C' + pt(dxx - 1.8 * s, dyy + dl) + ' ' + pt(dxx + 1.8 * s, dyy + dl) + ' ' + pt(dxx + 1.8 * s, dyy - 1) + 'Z', '#fff2d2', 'opacity=".92"'); }
  var rid = '';
  for (i = 0; i < 3; i++) { var ry = -22 + i * 8; rid += 'M' + pt(X(-30 + i * 2.2), Y(ry + 1)) + 'Q' + pt(X(0), Y(ry + 4.6 - i * 0.4)) + ' ' + pt(X(30 - i * 2.2), Y(ry + 1)); }
  D += K(rid, '#3f6a72', 0.7, 0.28);
  for (i = 0; i < 20; i++) { var sx = X(-27 + r() * 54), sy = Y(-28 + r() * 27); D += dot(sx, sy, 0.55 * s, 0.45 * s, r() < 0.7 ? '#3e5a58' : '#fff6d8', 0.35 + r() * 0.4); }
  D += K('M' + pt(X(-14), Y(-8)) + 'Q' + pt(X(-6), Y(-18)) + ' ' + pt(X(4), Y(-20)), '#2d5a4a', 0.8, 0.8);
  for (i = 0; i < 3; i++) D += S(c, 'lf', X(-12 + i * 5), Y(-10 - i * 3.6), -0.9 - i * 0.12, 0.085 * s, 0.045 * s, '#2d5a4a') + S(c, 'lf', X(-9 + i * 5), Y(-8 - i * 3.2), 0.5 - i * 0.1, 0.07 * s, 0.04 * s, '#c96a4e');
  D += K('M' + pt(X(27), Y(-36)) + 'Q' + pt(X(32), Y(-24)) + ' ' + pt(X(29), Y(-12)) + 'Q' + pt(X(24), Y(-4)) + ' ' + pt(X(17), Y(-1.4)), '#fffbe8', 2.4 * s, 0.95);
  D += K('M' + pt(X(-22), Y(-36)) + 'Q' + pt(X(-25), Y(-22)) + ' ' + pt(X(-20), Y(-9)), '#ffffff', 1.5 * s, 0.55);
  D += K('M' + pt(X(-29), Y(-40)) + 'Q' + pt(X(-31), Y(-26)) + ' ' + pt(X(-26), Y(-12)), '#2c4a54', 1 * s, 0.35);
  D += P(blob(cx, Y(rimY), 31.5 * s, 7.6 * s, r, { n: 10, irr: 0.015 }), c.lg(null, X(-32), 0, X(32), 0, [[0, '#d8cdae'], [0.5, '#fff4d8'], [1, '#ffffff']]));
  D += P(blob(cx, Y(rimY + 0.3), 27.8 * s, 6 * s, r, { n: 10, irr: 0.015 }), c.lg(null, 0, Y(rimY - 6), 0, Y(rimY + 6), [[0, '#6a3f26'], [1, '#2e1a12']]));
  D += P(blob(cx + 0.5, Y(rimY + 1.6), 25.6 * s, 4.3 * s, r, { n: 10, irr: 0.02 }), c.lg(null, X(-26), 0, X(26), 0, [[0, '#b0642c'], [0.55, '#e29445'], [1, '#f6c06a']]));
  D += P(blob(X(10), Y(rimY + 0.8), 11 * s, 1.6 * s, r, { n: 7 }), '#ffe9b0', 'opacity=".75"');
  D += K('M' + pt(X(-24), Y(rimY + 0.5)) + 'Q' + pt(X(-4), Y(rimY + 6.8)) + ' ' + pt(X(24), Y(rimY + 1)), '#3a2214', 0.7, 0.6);
  D += K('M' + pt(X(-30), Y(rimY - 1.8)) + 'Q' + pt(X(0), Y(rimY - 8.6)) + ' ' + pt(X(30), Y(rimY - 2)), '#fff', 0.9, 0.85);
  var hd = 'M' + pt(X(30.5), Y(-37)) + 'C' + pt(X(52), Y(-40)) + ' ' + pt(X(54), Y(-14)) + ' ' + pt(X(28), Y(-12));
  D += K(hd, '#4f7880', 6.6 * s, 1, 'stroke-linejoin="round"');
  D += K(hd, '#a9ccc4', 5 * s, 1);
  D += K('M' + pt(X(32), Y(-36)) + 'C' + pt(X(48), Y(-38)) + ' ' + pt(X(50), Y(-17)) + ' ' + pt(X(31), Y(-14.4)), '#fff8e0', 1.4 * s, 0.95);
  D += K('M' + pt(X(30), Y(-33)) + 'C' + pt(X(44), Y(-34)) + ' ' + pt(X(45), Y(-20)) + ' ' + pt(X(30), Y(-18)), '#4f7880', 1 * s, 0.4);
  return D;
}
function bun(c, x, y, s) {
  var r = c.r, D = '', X = function (v) { return x + v * s; }, Y = function (v) { return y + v * s; };
  D += P(sm([[X(-12), Y(4)], [X(-40), Y(10)], [X(-70), Y(16)], [X(-52), Y(17)], [X(-20), Y(10)], [X(4), Y(6)]], true), '#5a2e22', 'opacity=".3"');
  D += P(blob(x, Y(3), 44 * s, 8.4 * s, r, { n: 9, irr: 0.02 }), c.lg(null, X(-44), 0, X(44), 0, [[0, '#9bb0aa'], [0.5, '#e2eadd'], [1, '#fff6e2']]));
  D += P(blob(x, Y(2.2), 34 * s, 5.8 * s, r, { n: 9, irr: 0.02 }), c.lg(null, 0, Y(-4), 0, Y(8), [[0, '#b7c6bc'], [1, '#f3ecd8']]));
  D += K('M' + pt(X(-40), Y(6)) + 'Q' + pt(X(0), Y(13)) + ' ' + pt(X(40), Y(6)), '#fffaf0', 0.9, 0.8);
  D += K('M' + pt(X(-30), Y(1)) + 'Q' + pt(X(0), Y(6.6)) + ' ' + pt(X(30), Y(1)), '#5f8ea0', 0.8, 0.55);
  var bd = 'M' + pt(X(-24), Y(2)) + 'C' + pt(X(-26), Y(-14)) + ' ' + pt(X(-12), Y(-26)) + ' ' + pt(X(2), Y(-26)) + 'C' + pt(X(16), Y(-26)) + ' ' + pt(X(27), Y(-14)) + ' ' + pt(X(25), Y(2)) + 'C' + pt(X(12), Y(6.4)) + ' ' + pt(X(-10), Y(6.4)) + ' ' + pt(X(-24), Y(2)) + 'Z';
  D += P(bd, c.og(null, 0.66, 0.2, 0.95, [[0, '#ffe2a0'], [0.3, '#e8a84e'], [0.7, '#b86a2a'], [1, '#7a3e1c']]));
  D += P('M' + pt(X(-24), Y(2)) + 'C' + pt(X(-10), Y(6.4)) + ' ' + pt(X(12), Y(6.4)) + ' ' + pt(X(25), Y(2)) + 'C' + pt(X(14), Y(-1)) + ' ' + pt(X(-10), Y(-1)) + ' ' + pt(X(-24), Y(2)) + 'Z', '#7a3e1c', 'opacity=".5"');
  D += K('M' + pt(X(-6), Y(-24)) + 'Q' + pt(X(0), Y(-12)) + ' ' + pt(X(-4), Y(-2)) + 'M' + pt(X(8), Y(-24)) + 'Q' + pt(X(14), Y(-12)) + ' ' + pt(X(11), Y(-2)) + 'M' + pt(X(-17), Y(-17)) + 'Q' + pt(X(-15), Y(-9)) + ' ' + pt(X(-17), Y(-1)), '#8a4a20', 0.9, 0.55);
  D += K('M' + pt(X(-4), Y(-23)) + 'Q' + pt(X(2), Y(-12)) + ' ' + pt(X(-2), Y(-3)), '#ffe8b0', 0.6, 0.6);
  D += K('M' + pt(X(14), Y(-24)) + 'Q' + pt(X(22), Y(-18)) + ' ' + pt(X(24), Y(-8)), '#fff6d0', 1.8 * s, 0.9);
  D += P(blob(X(-8), Y(-20), 6 * s, 2 * s, r, { n: 6, rot: -0.3 }), '#fff0c0', 'opacity=".55"');
  var i;
  for (i = 0; i < 22; i++) { var sx = X(-20 + r() * 40), sy = Y(-22 + r() * 22); D += dot(sx, sy, 0.9 * s, 0.55 * s, i % 3 ? '#fff4d0' : '#6a3416', 0.55 + r() * 0.4); }
  for (i = 0; i < 9; i++) D += dot(X(-50 + r() * 100), Y(8 + r() * 7), (0.7 + r() * 0.9) * s, (0.5 + r() * 0.5) * s, r() < 0.6 ? '#d79a52' : '#f2d29a', 0.95);
  return D;
}
function basilPot(c, x, y, s) {
  var r = c.r, D = '', X = function (v) { return x + v * s; }, Y = function (v) { return y + v * s; }, i;
  D += P(sm([[X(10), Y(2)], [X(40), Y(8)], [X(82), Y(18)], [X(60), Y(19)], [X(30), Y(11)], [X(6), Y(6)]], true), '#5a2e22', 'opacity=".28"');
  var cols = ['#2f6a3c', '#4a8a46', '#78ae52', '#a8cc6c'];
  for (i = 0; i < 6; i++) { var sx = X(-14 + i * 5.6), ex = X(-30 + i * 12 + (r() - 0.5) * 8), ey = Y(-52 - r() * 22 + (i % 2) * 12); D += K('M' + pt(sx, Y(-24)) + 'Q' + pt((sx + ex) / 2, Y(-44)) + ' ' + pt(ex, ey), '#3d7040', 1.3 * s, 0.95); }
  var lv = [];
  for (i = 0; i < 26; i++) { var a = -Math.PI / 2 + (r() - 0.5) * 3.0, d = 16 + r() * 28; lv.push([X(Math.cos(a) * d * 1.05), Y(-34 + Math.sin(a) * d * 1.15), a, r()]); }
  lv.sort(function (p, q) { return p[1] - q[1]; });
  for (i = 0; i < lv.length; i++) {
    var l = lv[i], ln = (13 + l[3] * 8) * s, an = l[2] + (l[0] < x ? -0.5 : 0.5) + (r() - 0.5) * 0.6, lit = Math.cos(an) > -0.1 ? 1 : 0;
    var col = cols[(lit ? 2 : 0) + (r() < 0.4 ? 1 : 0)];
    D += P(place(LEAF, l[0], l[1], an, ln, ln * 0.52), col);
    D += K(place('M0.05,0C0.35,0 0.65,0 0.92,0', l[0], l[1], an, ln, ln * 0.52), lit ? '#e2f2a6' : '#1d4a2a', 0.5, 0.7);
    if (i % 4 === 0) D += P(place(LEAF, l[0], l[1], an - 0.1, ln * 0.9, ln * 0.2), '#fff8c0', 'opacity=".35"');
  }
  var pg = c.lg(null, X(-30), 0, X(32), 0, [[0, '#8a3e24'], [0.35, '#bf6a3c'], [0.75, '#e6945a'], [1, '#ffd49c']]);
  D += P('M' + pt(X(-24), Y(-26)) + 'Q' + pt(X(-22), Y(-10)) + ' ' + pt(X(-17), Y(1)) + 'Q' + pt(X(0), Y(5.5)) + ' ' + pt(X(17), Y(1)) + 'Q' + pt(X(22), Y(-10)) + ' ' + pt(X(24), Y(-26)) + 'Z', pg);
  D += P(blob(x, Y(-27), 28 * s, 5.6 * s, r, { n: 9, irr: 0.02 }), c.lg(null, X(-28), 0, X(28), 0, [[0, '#a24c2c'], [0.55, '#e29a62'], [1, '#ffe2b0']]));
  D += P(blob(x, Y(-27.4), 22 * s, 3.6 * s, r, { n: 9, irr: 0.03 }), '#3a2418');
  for (i = 0; i < 9; i++) D += dot(X(-18 + r() * 36), Y(-27.6 + (r() - 0.5) * 2.4), 1.2 * s, 0.7 * s, i % 2 ? '#5a3a26' : '#241610');
  D += K('M' + pt(X(-27), Y(-26)) + 'Q' + pt(X(0), Y(-20.4)) + ' ' + pt(X(27), Y(-26)), '#6a2e1a', 1, 0.5);
  D += K('M' + pt(X(20), Y(-24)) + 'Q' + pt(X(20), Y(-12)) + ' ' + pt(X(15), Y(-1)), '#fff4d2', 1.6 * s, 0.85);
  D += K('M' + pt(X(-20), Y(-20)) + 'Q' + pt(X(-18), Y(-10)) + ' ' + pt(X(-14), Y(-2)), '#5a2414', 1 * s, 0.4);
  for (i = 0; i < 5; i++) D += dot(X(-12 + i * 6), Y(-12 + (i % 2) * 3), 1.1 * s, 1 * s, '#fff2d6', 0.8);
  for (i = 0; i < 4; i++) { var fx = X(-20 + i * 13), fa = -2.2 + i * 0.7; D += P(place(LEAF, fx, Y(-26), fa, 14 * s, 7 * s), cols[1 + (i % 2)]) + K(place('M0.05,0C0.4,0 0.7,0 0.9,0', fx, Y(-26), fa, 14 * s, 7 * s), '#d0e898', 0.5, 0.7); }
  return D;
}
function s2(u) {
  var c = Ctx(u, 2021), r = c.r, o = '', i; defs0(c);
  var SUN = [404, 122];
  o += '<rect width="640" height="256" fill="' + c.lg(null, 0, 0, 0, 200, [[0, '#9fcbe0'], [0.3, '#d3e3e4'], [0.55, '#fbe6c6'], [0.8, '#ffd3a0'], [1, '#ffe2b8']]) + '"/>';
  o += glow(c, SUN[0], SUN[1], 340, '#fff2c8', 0.95, 0.9);
  o += glow(c, SUN[0], SUN[1], 120, '#fffbe6', 0.95);
  o += P(blob(SUN[0], SUN[1], 15, 15, r, { n: 9, irr: 0.02 }), c.og(null, 0.5, 0.5, 0.5, [[0, '#ffffff'], [0.7, '#fff6d6'], [1, '#ffe7a8']]));
  var cz = '';
  var cl = [[120, 36, 90, 7], [250, 24, 120, 8], [330, 52, 80, 5], [520, 40, 100, 7], [440, 18, 70, 5], [190, 66, 70, 4]];
  for (i = 0; i < cl.length; i++) {
    cz += P(blob(cl[i][0], cl[i][1] + 3, cl[i][2], cl[i][3] * 0.9, r, { n: 9, irr: 0.18 }), '#fff6ea', 'opacity=".55"');
    cz += P(blob(cl[i][0] - 6, cl[i][1], cl[i][2] * 0.78, cl[i][3] * 0.7, r, { n: 9, irr: 0.2 }), '#ffffff', 'opacity=".5"');
    cz += P(blob(cl[i][0] + 8, cl[i][1] + 5, cl[i][2] * 0.9, cl[i][3] * 0.5, r, { n: 9, irr: 0.2 }), '#f6b890', 'opacity=".4"');
  }
  o += '<g filter="url(#' + u + 'wb)">' + cz + '</g>';
  var fz = '';
  fz += P(sm([[-10, 124], [80, 108], [170, 116], [260, 100], [350, 112], [450, 98], [560, 112], [650, 104]]) + 'L650,160L-10,160Z', c.lg(null, 0, 96, 0, 150, [[0, '#cbb8c8'], [0.5, '#e6cdc6'], [1, '#f6dcc4']]));
  for (i = 0; i < 12; i++) {
    var hx2 = -6 + i * 56 + r() * 16, hw = 14 + r() * 10, hy = 124 + r() * 6, hh = 12 + r() * 9;
    fz += P('M' + pt(hx2, hy) + 'L' + pt(hx2, hy - hh) + 'L' + pt(hx2 + hw / 2, hy - hh - 8) + 'L' + pt(hx2 + hw, hy - hh) + 'L' + pt(hx2 + hw, hy) + 'Z', mix(['#e4b8a4', '#e8c8b0', '#d9b4b0'][i % 3], '#f8e2cc', 0.4));
    fz += P('M' + pt(hx2 - 2, hy - hh + 1) + 'L' + pt(hx2 + hw / 2, hy - hh - 9) + 'L' + pt(hx2 + hw + 2, hy - hh + 1) + 'Z', mix(['#b98a86', '#c49a8a', '#a9808a'][i % 3], '#f8e2cc', 0.35));
  }
  fz += P('M' + pt(300, 118) + 'L' + pt(300, 78) + 'L' + pt(304.6, 62) + 'L' + pt(309.4, 78) + 'L' + pt(309.4, 118) + 'Z', '#e2c2b4') + P('M' + pt(299, 79) + 'L' + pt(304.6, 58) + 'L' + pt(310.4, 79) + 'Z', '#c9a0a0');
  fz += P(blob(304.6, 88, 2, 2.2, r, { n: 5 }), '#d6a6a0');
  o += '<g filter="url(#' + u + 'fb)">' + fz + '</g>';
  for (i = 0; i < 3; i++) { var a1 = 2.5 + i * 0.2 + r() * 0.04; o += P('M' + pt(SUN[0], SUN[1]) + 'L' + pt(SUN[0] + Math.cos(a1) * 420, SUN[1] + Math.sin(a1) * 420) + 'L' + pt(SUN[0] + Math.cos(a1 + 0.05) * 420, SUN[1] + Math.sin(a1 + 0.05) * 420) + 'Z', c.lg(null, SUN[0], SUN[1], SUN[0] + Math.cos(a1) * 300, SUN[1] + Math.sin(a1) * 300, [[0, '#fff4c8', 0.38], [1, '#fff4c8', 0]])); }
  var HW = [['#fff0d8', '#f4cfa8', '#c9988a'], ['#ffe9d0', '#f0bf9c', '#b98090'], ['#f6f0d0', '#e2d29a', '#a8987a'], ['#f8e0d8', '#e8b4a8', '#b07880'], ['#e6efe0', '#c4d6b4', '#8a9f98']];
  var RC = [['#e89a7a', '#c0604a', '#7e3a3a'], ['#d68a6a', '#a8503e', '#6a3034'], ['#a8b0b8', '#7a8898', '#4e5a6e']];
  var back = [[118, 16, 30, 34, 0], [148, 18, 34, 38, 1], [186, 14, 28, 30, 2], [214, 18, 36, 40, 3], [262, 16, 38, 34, 4], [330, 18, 34, 40, 0], [366, 16, 32, 36, 1], [440, 14, 36, 42, 3]];
  for (i = 0; i < back.length; i++) o += house(c, back[i][0], 150 + (i % 3) * 1.4, back[i][2], back[i][3], HW[back[i][4]], RC[i % 3], 0.34, { lit: back[i][0] < SUN[0] ? 1 : -1, chim: i % 3 === 0 ? 0.7 : 0, lights: i % 4 === 1 ? [0] : [], shut: '#7a9a84' });
  o += '<g filter="url(#' + u + 'mb)">' + P(blob(300, 150, 260, 6, r, { n: 9 }), '#fff1dc', 'opacity=".75"') + P(blob(380, 143, 140, 4, r, { n: 8 }), '#ffe9c8', 'opacity=".6"') + '</g>';
  o += P('M-10,152L650,152L650,200L-10,200Z', c.lg(null, 0, 150, 0, 190, [[0, '#e8c8ae'], [0.5, '#d9ae94'], [1, '#bd8e7c']]));
  var cob = '';
  for (i = 0; i < 6; i++) { var cy = 154 + i * 6.2; cob += wave(r, 100 + i * 8, 560 - i * 6, cy, 1.2, 70); }
  o += K(cob, '#9a6a5a', 0.6, 0.35);
  for (i = 0; i < 30; i++) { var kx = 110 + r() * 420, ky = 154 + r() * 24; o += P(blob(kx, ky, 3 + (ky - 150) * 0.12, 1 + (ky - 150) * 0.04, r, { n: 6 }), r() < 0.5 ? '#f6dcc4' : '#a47c6c', 'opacity="' + F2(0.18 + r() * 0.2) + '"'); }
  o += P(sm([[430, 156], [330, 158], [230, 164], [120, 166], [230, 172], [350, 168], [440, 160]], true), '#7a4a54', 'opacity=".16"');
  o += P(sm([[420, 154], [470, 156], [560, 164], [470, 164], [420, 160]], true), '#fff2c8', 'opacity=".28"');
  o += house(c, 110, 170, 62, 60, HW[0], RC[0], 0.1, { lit: 1, chim: 0.3, nw: 2, lights: [1], shut: '#5f8a78', door: 0, doorc: '#3b6c7a', box: [1], rise: 0.45 });
  o += house(c, 478, 172, 66, 64, HW[3], RC[1], 0.12, { lit: -1, chim: 0.7, nw: 2, lights: [0], shut: '#c06a4a', door: 1, doorc: '#a8483c', box: [0], rise: 0.42 });
  o += house(c, 188, 168, 54, 46, HW[2], RC[2], 0.18, { lit: 1, chim: 0, nw: 2, lights: [], shut: '#8aa0ac', rise: 0.4 });
  var hz = 380, hb = 168;
  o += house(c, hz, hb, 70, 62, HW[1], RC[0], 0.16, { lit: -1, chim: 0.2, nw: 3, lights: [2], shut: '#6a8f7a', door: 1, doorc: '#c9884a', box: [0, 2], rise: 0.42 });
  var ax0 = hz + 22, ay0 = hb - 28, aw = 24;
  for (i = 0; i < 4; i++) { var xa = ax0 + i * aw / 4; o += P('M' + pt(xa, ay0) + 'L' + pt(xa + aw / 4, ay0) + 'L' + pt(xa + aw / 4 + 1, ay0 + 10) + 'Q' + pt(xa + aw / 8 + 0.5, ay0 + 12.4) + ' ' + pt(xa - 0.2, ay0 + 10) + 'Z', i % 2 ? '#fff0d6' : '#d6584a'); }
  o += K('M' + pt(ax0, ay0) + 'L' + pt(ax0 + aw, ay0), '#7a3a2a', 1, 0.7);
  var lpx = 168;
  o += P('M' + pt(lpx - 1.6, 178) + 'Q' + pt(lpx - 1.2, 120) + ' ' + pt(lpx - 1.4, 76) + 'L' + pt(lpx + 1.6, 76) + 'Q' + pt(lpx + 1.2, 120) + ' ' + pt(lpx + 1.8, 178) + 'Z', c.bg(null, 0, 0, 1, 0, [[0, '#2f3a40'], [1, '#6a7078']]));
  o += P('M' + pt(lpx - 5, 78) + 'L' + pt(lpx + 5, 78) + 'L' + pt(lpx + 3.4, 66) + 'Q' + pt(lpx, 61) + ' ' + pt(lpx - 3.4, 66) + 'Z', '#2f3a40') + P('M' + pt(lpx - 3.4, 77) + 'L' + pt(lpx + 3.4, 77) + 'L' + pt(lpx + 2.4, 67) + 'L' + pt(lpx - 2.4, 67) + 'Z', '#ffe7a8', 'opacity=".55"');
  o += K('M' + pt(lpx + 1, 80) + 'Q' + pt(lpx + 70, 94) + ' ' + pt(lpx + 140, 78), '#3a3a40', 0.7, 0.8);
  var bx = lpx + 72, by = 92.6;
  o += P('M' + pt(bx - 7, by - 3) + 'Q' + pt(bx - 12, by - 3) + ' ' + pt(bx - 15, by + 1) + 'Q' + pt(bx - 11, by) + ' ' + pt(bx - 6, by - 0.4) + 'Z', '#5a4636');
  o += P(sm([[bx - 8, by - 1.5], [bx - 6, by - 6], [bx - 1, by - 8.4], [bx + 4, by - 6], [bx + 5.4, by - 2.6], [bx + 2, by - 0.4], [bx - 3, by]], true), c.og(null, 0.7, 0.3, 0.9, [[0, '#f6d6a2'], [0.5, '#c88a52'], [1, '#6a4a3a']]));
  o += P(blob(bx + 3.6, by - 7.6, 3.6, 3.4, r, { n: 6, irr: 0.05 }), '#9a6a48') + P('M' + pt(bx + 6.8, by - 8) + 'L' + pt(bx + 10, by - 7.2) + 'L' + pt(bx + 6.8, by - 6.4) + 'Z', '#f6b84a') + P(blob(bx + 4.6, by - 8.4, 0.7, 0.7, r, { n: 4 }), '#1a1210');
  o += P(sm([[bx - 3, by - 4], [bx - 0, by - 6.4], [bx + 3, by - 4], [bx - 1, by - 2.4]], true), '#7a5238', 'opacity=".8"') + P(blob(bx + 1, by - 3, 3.4, 2, r, { n: 6, rot: 0.3 }), '#fff0d4', 'opacity=".5"');
  o += K('M' + pt(bx - 1, by - 0.4) + 'L' + pt(bx - 1, by + 1) + 'M' + pt(bx + 2, by - 0.4) + 'L' + pt(bx + 2, by + 1), '#5a3a2a', 0.5, 0.9);
  var fb2 = [[300, 44, 1], [334, 30, 0.75], [262, 58, 0.6]];
  for (i = 0; i < fb2.length; i++) { var q = fb2[i], s = q[2]; o += P('M' + pt(q[0] - 9 * s, q[1] + 2 * s) + 'Q' + pt(q[0] - 4 * s, q[1] - 5 * s) + ' ' + pt(q[0], q[1]) + 'Q' + pt(q[0] + 4 * s, q[1] - 5 * s) + ' ' + pt(q[0] + 9 * s, q[1] + 2 * s) + 'Q' + pt(q[0] + 4 * s, q[1] - 2 * s) + ' ' + pt(q[0], q[1] + 2.2 * s) + 'Q' + pt(q[0] - 4 * s, q[1] - 2 * s) + ' ' + pt(q[0] - 9 * s, q[1] + 2 * s) + 'Z', '#7a5a58', 'opacity=".85"'); }
  var tx = 468;
  o += P('M' + pt(tx - 4, 176) + 'Q' + pt(tx - 3, 140) + ' ' + pt(tx - 6, 112) + 'L' + pt(tx + 5, 112) + 'Q' + pt(tx + 3, 140) + ' ' + pt(tx + 6, 176) + 'Z', c.bg(null, 0, 0, 1, 0, [[0, '#5a3a2e'], [0.6, '#8a5a3e'], [1, '#c98a58']]));
  o += K('M' + pt(tx, 150) + 'Q' + pt(tx - 8, 134) + ' ' + pt(tx - 20, 126) + 'M' + pt(tx + 1, 138) + 'Q' + pt(tx + 12, 122) + ' ' + pt(tx + 24, 118), '#6a4630', 3, 0.9);
  var tcols = ['#4f7a3c', '#7aa447', '#aac85c', '#d8e386'];
  o += P(blob(tx, 84, 62, 40, r, { n: 10, irr: 0.12 }), c.og(null, 0.7, 0.3, 0.8, [[0, '#d0dc78'], [0.5, '#8aae4c'], [1, '#4a7440']]));
  o += glow(c, tx - 20, 82, 50, '#fff0b0', 0.4);
  o += leafy(c, tx, 86, 64, 40, 150, tcols, 12, SUN[0]);
  for (i = 0; i < 26; i++) { var ra = r() * 6.28, rr = 0.5 + r() * 0.5; o += dot(tx + Math.cos(ra) * 64 * rr, 86 + Math.sin(ra) * 40 * rr, 1.2, 1.2, '#fff6c8', 0.5 + r() * 0.4); }
  /* ---------- the room ---------- */
  var wallL = c.lg(null, 0, 0, 120, 0, [[0, '#d8a98a'], [0.55, '#ecc3a0'], [1, '#f9dcb6']]);
  var wallR = c.lg(null, 520, 0, 640, 0, [[0, '#f2d0a6'], [0.5, '#d9a888'], [1, '#b98270']]);
  o += P('M-10,-6L108,-6Q112,60 106,120Q110,160 108,192L-10,192Z', wallL);
  o += P('M650,-6L538,-6Q534,50 540,110Q536,150 538,192L650,192Z', wallR);
  for (i = 0; i < 14; i++) { var px = r() < 0.5 ? r() * 100 : 545 + r() * 95; o += P(blob(px, r() * 190, 14 + r() * 22, 6 + r() * 10, r, { n: 5, irr: 0.2 }), r() < 0.5 ? '#fff0d8' : '#a8705e', 'opacity="' + F2(0.05 + r() * 0.06) + '"'); }
  for (i = 0; i < 4; i++) { var px2 = r() < 0.5 ? 6 + r() * 90 : 548 + r() * 86, py2 = 10 + r() * 170; o += K('M' + pt(px2, py2) + 'Q' + pt(px2 + 10, py2 - 4) + ' ' + pt(px2 + 24, py2 + 2 + r() * 3), '#fff4dc', 0.7, 0.25); }
  o += P('M108,-6L126,6Q130,60 124,120Q128,160 124,186L108,192Q110,160 106,120Q112,60 108,-6Z', c.lg(null, 106, 0, 130, 0, [[0, '#fff0d4'], [1, '#e8b890']]));
  o += P('M538,-6L520,6Q524,54 520,110Q524,150 520,186L538,192Q534,150 540,110Q534,50 538,-6Z', c.lg(null, 540, 0, 518, 0, [[0, '#b8806c'], [1, '#d6a082']]));
  o += P('M108,-6L538,-6L520,6L126,6Z', c.lg(null, 0, -6, 0, 8, [[0, '#c98a70'], [1, '#e8b894']]));
  o += K('M126,6Q130,60 124,120Q128,160 124,186', '#fffaf0', 1.2, 0.8) + K('M108,-4Q112,60 106,120Q110,160 108,190', '#8a5a4a', 1, 0.45) + K('M538,-4Q534,50 540,110Q536,150 538,190', '#7a4a3e', 1, 0.5);
  var cu = '';
  var cg = c.bg(null, 0, 0, 1, 0, [[0, '#fbe3cc'], [0.5, '#fff1de'], [1, '#fffaf0']]);
  cu += P('M92,10Q108,8 126,12L204,24Q216,80 198,130Q204,160 190,184L178,186Q172,176 150,184L126,186Q118,150 112,120Q104,60 92,10Z', cg, 'opacity=".9"');
  var fo = [[110, 14, 106, 100, 108, 184], [128, 16, 130, 100, 126, 186], [150, 20, 156, 110, 150, 184], [172, 22, 182, 110, 176, 186], [192, 24, 202, 120, 192, 184]];
  for (i = 0; i < fo.length; i++) {
    var f = fo[i];
    cu += P('M' + pt(f[0], f[1]) + 'Q' + pt(f[2], f[3]) + ' ' + pt(f[4], f[5]) + 'L' + pt(f[4] + 10, f[5] - 1) + 'Q' + pt(f[2] + 11, f[3]) + ' ' + pt(f[0] + 10, f[1] + 1) + 'Z', '#e8b690', 'opacity=".28"');
    cu += K('M' + pt(f[0] + 9, f[1] + 2) + 'Q' + pt(f[2] + 10, f[3]) + ' ' + pt(f[4] + 9, f[5] - 2), '#fffefa', 1.1, 0.85);
    cu += K('M' + pt(f[0], f[1] + 1) + 'Q' + pt(f[2], f[3]) + ' ' + pt(f[4], f[5]), '#b8806c', 0.7, 0.4);
  }
  cu += K('M126,176Q150,172 178,178Q190,176 196,176', '#c78a6a', 1.1, 0.35) + K('M126,178Q150,182 178,178', '#fffaf0', 0.8, 0.7);
  for (i = 0; i < 16; i++) cu += dot(124 + i * 4.6, 183 + (i % 2) * 0.8, 1.6, 1.4, '#fffaf0', 0.85);
  o += cu;
  o += P('M80,6Q100,2 120,6L210,18L212,22L120,10Q100,8 80,10Z', '#6a4430') + K('M82,7Q102,4 120,8L208,20', '#c99a6a', 1, 0.8) + P(blob(80, 8, 4, 4, r, { n: 7 }), '#8a5a3a') + P(blob(212, 20, 4, 4, r, { n: 7 }), '#8a5a3a') + P(blob(79, 6.8, 1.6, 1.4, r, { n: 5 }), '#e8c898') + P(blob(211, 18.8, 1.6, 1.4, r, { n: 5 }), '#e8c898');
  /* ---------- sill ---------- */
  var sillTop = c.lg(null, 0, 180, 0, 246, [[0, '#d7a070'], [0.18, '#e9b684'], [0.6, '#cb8a58'], [1, '#a8663e']]);
  o += P('M-10,182Q160,177 322,178Q480,177 650,182L650,244Q320,236 -10,244Z', sillTop);
  for (i = 0; i < 4; i++) {
    var lx = 150 + i * 80 + r() * 10;
    o += P('M' + pt(lx, 180) + 'L' + pt(lx + 36, 180) + 'L' + pt(lx - 22, 240) + 'L' + pt(lx - 70, 241) + 'Z', c.lg(null, lx, 180, lx - 40, 242, [[0, '#fff6d0', 0.5], [1, '#ffeab0', 0.08]]));
  }
  var gr = '';
  for (i = 0; i < 16; i++) { var gy = 183 + Math.pow(i / 16, 0.85) * 60; gr += wave(r, -10, 650, gy, 1.6 + i * 0.1, 66); }
  o += K(gr, '#8a4e2c', 0.7, 0.28);
  var gr2 = '';
  for (i = 0; i < 14; i++) { var g2 = 184 + r() * 58, g0 = r() * 600; gr2 += wave(r, g0, g0 + 40 + r() * 80, g2, 1.4, 26); }
  o += K(gr2, '#fff0d0', 0.6, 0.3);
  for (i = 0; i < 3; i++) { var kx2 = 40 + r() * 560, ky2 = 204 + r() * 30; o += P(blob(kx2, ky2, 7, 2.6, r, { n: 7 }), '#9a5a34', 'opacity=".4"') + K(sm([[kx2 - 11, ky2], [kx2, ky2 - 3.4], [kx2 + 11, ky2]]), '#7a4224', 0.6, 0.45) + K(sm([[kx2 - 8, ky2 + 1.6], [kx2, ky2 + 4], [kx2 + 8, ky2 + 1.6]]), '#7a4224', 0.6, 0.35); }
  o += K('M-10,182Q160,177 322,178Q480,177 650,182', '#7a4a2e', 1.4, 0.6) + K('M-10,184.4Q160,179.4 322,180.4Q480,179.4 650,184.4', '#fff0c8', 0.9, 0.7);
  o += P('M-10,244Q320,236 650,244L650,264L-10,264Z', c.lg(null, 0, 242, 0, 262, [[0, '#8a4e2e'], [0.5, '#6a3a22'], [1, '#4a2616']]));
  o += K('M-10,244.4Q320,236.4 650,244.4', '#fff2cc', 1.6, 0.8) + K('M-10,247Q320,239 650,247', '#e8b27c', 0.8, 0.6);
  o += basilPot(c, 238, 211, 1);
  o += bun(c, 410, 221, 1);
  for (i = 0; i < 12; i++) o += dot(352 + r() * 50, 224 + r() * 14, 0.9 + r() * 0.8, 0.6 + r() * 0.4, i % 3 ? '#e2b06a' : '#f6dcaa');
  o += cupShape(c, 322, 214, 1);
  var sz = '';
  sz += wisp(c, 312, 170, 84, 9, 7, 0.2, 0.8) + wisp(c, 326, 170, 100, 11, 6, 1.8, 0.75) + wisp(c, 336, 170, 74, 8, 5, 3.4, 0.7) + wisp(c, 318, 170, 116, 12, 3.4, 0.9, 0.6) + wisp(c, 302, 170, 62, 7, 4, 2.6, 0.6);
  o += '<g filter="url(#' + u + 'mb)">' + sz + '</g>';
  for (i = 0; i < 16; i++) { var mx = 150 + r() * 330, my = 60 + r() * 120; o += dot(mx, my, 0.7 + r() * 0.9, 0.7 + r() * 0.9, '#fffbe0', 0.4 + r() * 0.5); }
  o += glow(c, 470, 150, 260, '#ffe6b0', 0.22);
  var fil = blurF(u + 'fb', 1.5) + blurF(u + 'mb', 2.2) + dispF(u + 'wb', '0.012 0.03', 4, 6);
  return wrap(c, o, fil);
}

/* =================== SCENE 19 : THE LAST LAMP =================== */
function hillLine(r, x0, x1, y, amp, step, ph) { var p = [], x; for (x = x0; x <= x1 + 0.1; x += step) p.push([x, y + Math.sin((x - x0) * 0.035 + ph) * amp + (r() - 0.5) * amp * 0.5]); return p; }
function cottage(c, x, b, w, h, col, roof, winN, lit) {
  var r = c.r, D = '', i;
  D += P('M' + pt(x, b) + 'L' + pt(x, b - h) + 'L' + pt(x + w, b - h + 0.6) + 'L' + pt(x + w, b) + 'Z', col);
  D += P('M' + pt(x - 2, b - h + 1) + 'L' + pt(x + w / 2, b - h - w * 0.36) + 'L' + pt(x + w + 2, b - h + 1.6) + 'Z', roof);
  D += K('M' + pt(x + w / 2, b - h - w * 0.36) + 'L' + pt(x + w + 2, b - h + 1.6), '#9db3e0', 0.7, 0.55);
  for (i = 0; i < winN; i++) if (lit && lit.indexOf(i) >= 0) D += P('M' + pt(x + 2 + i * (w - 2) / winN, b - h * 0.7) + 'l2.2,0l0,2.6l-2.2,0Z', '#ffc060');
  return D;
}
function lampPool(c, cx, cy, rx, ry, a) {
  return P(blob(cx, cy, rx, ry, c.r, { n: 10, irr: 0.02 }), c.og(null, 0.5, 0.5, 0.5, [[0, '#ffb757', a], [0.45, '#e8802f', a * 0.5], [1, '#c05a24', 0]]));
}
function s19(u) {
  var c = Ctx(u, 1919), r = c.r, o = '', i, j; defs0(c);
  var LX = 296, FY = 166;
  /* wall */
  o += '<rect width="640" height="256" fill="' + c.lg(null, 0, 0, 0, 200, [[0, '#0f1332'], [0.45, '#1a2050'], [1, '#262a5c']]) + '"/>';
  /* wall mottle (cool) */
  for (i = 0; i < 12; i++) o += P(blob(r() * 640, r() * 170, 30 + r() * 40, 10 + r() * 16, r, { n: 6, irr: 0.25 }), r() < 0.5 ? '#3a4278' : '#0a0d26', 'opacity="' + F2(0.05 + r() * 0.06) + '"');
  /* door on the left (in shadow, edge lit by the lamp) */
  var dg = c.lg(null, 20, 0, 150, 0, [[0, '#0e1230'], [0.6, '#1a1d44'], [1, '#33305a']]);
  o += P('M18,-6L152,-6L152,180L18,180Z', c.lg(null, 18, 0, 152, 0, [[0, '#1a1d44'], [1, '#4a3c56']]));
  o += P('M28,-6L144,-6L144,180L28,180Z', dg);
  var pan = [[40, 6, 60, 70], [40, 86, 60, 80], [106, 6, 32, 70], [106, 86, 32, 80]];
  for (i = 0; i < pan.length; i++) {
    var pn = pan[i];
    o += P('M' + pt(pn[0], pn[1]) + 'L' + pt(pn[0] + pn[2], pn[1] + 0.6) + 'L' + pt(pn[0] + pn[2] - 0.6, pn[1] + pn[3]) + 'L' + pt(pn[0] + 0.4, pn[1] + pn[3] - 0.5) + 'Z', '#0b0e28', 'opacity=".55"');
    o += K('M' + pt(pn[0] + pn[2], pn[1] + 0.6) + 'L' + pt(pn[0] + pn[2] - 0.6, pn[1] + pn[3]) + 'L' + pt(pn[0] + 0.4, pn[1] + pn[3] - 0.5), '#6a5462', 1, 0.55);
    o += K('M' + pt(pn[0], pn[1]) + 'L' + pt(pn[0] + pn[2], pn[1] + 0.6), '#05071a', 1, 0.6);
  }
  for (i = 0; i < 9; i++) { var gx = 32 + i * 13 + r() * 4; o += K(wave(r, gx, gx + 2, 2, 1, 9) + 'L' + pt(gx + r() * 3, 178), '#3b3a66', 0.5, 0.3); }
  o += P('M138,100L148,98L148,126L138,124Z', '#3a2c34', 'opacity="0"');
  o += P(blob(134, 124, 3.4, 3.4, r, { n: 7, irr: 0.03 }), c.og(null, 0.7, 0.35, 0.7, [[0, '#ffe2a0'], [0.5, '#d49040'], [1, '#6a4020']]));
  o += P(blob(134.6, 123.4, 1.1, 1.1, r, { n: 5 }), '#fff6d8');
  o += K('M136,129L136,138', '#05071a', 1.2, 0.7);
  /* architrave around the door, right side catches amber */
  o += K('M28,-6L28,180', '#05071a', 1.4, 0.8) + K('M144,-6L144,180', '#d98a46', 1.6, 0.65) + K('M146,-6L146,180', '#ffb86a', 0.8, 0.5);
  o += P('M152,-6L166,-6L166,180L152,180Z', c.lg(null, 152, 0, 166, 0, [[0, '#2e3260'], [1, '#3a2a40']]), 'opacity=".0"');
  /* amber falloff on the wall */
  o += glow(c, LX, FY, 250, '#ff9a3a', 0.78, 0.95);
  /* ---------- window ---------- */
  var WI = 'M244,172L244,66Q244,24 335,24Q426,24 426,66L426,172Z', WO = 'M235,178L235,64Q235,14 335,14Q435,14 435,64L435,178Z';
  c.defs.push('<clipPath id="' + u + 'wc"><path d="' + WI + '"/></clipPath>');
  var sky = '';
  sky += P('M230,10L440,10L440,180L230,180Z', c.lg(null, 0, 14, 0, 172, [[0, '#080c2c'], [0.35, '#14205a'], [0.65, '#2b4079'], [0.88, '#4d6598'], [1, '#7487b2']]));
  /* milky way wash */
  for (i = 0; i < 5; i++) sky += P(blob(300 + i * 28, 70 + i * 8 - 18, 70, 9, r, { n: 8, irr: 0.25, rot: 0.5 }), '#9aa8e0', 'opacity="' + F2(0.07 + (i % 2) * 0.03) + '"');
  /* stars */
  for (i = 0; i < 80; i++) {
    var sx = 240 + r() * 190, sy = 18 + r() * 118, sz = 0.35 + r() * r() * 1.1;
    if (r() < 0.12) sky += S(c, 'st', sx, sy, 0, 0.14 + sz * 0.14, null, '#fffbe8') + glow(c, sx, sy, 4 + sz * 2, '#cfe0ff', 0.3); else sky += dot(sx, sy, sz * 0.7, sz * 0.7, i % 3 ? '#e8eeff' : '#ffe8c4', 0.55 + r() * 0.45);
  }
  /* moon */
  var MX = 394, MY = 62;
  sky += glow(c, MX, MY, 96, '#a8c0f4', 0.5) + glow(c, MX, MY, 40, '#dfe9ff', 0.55);
  sky += P(blob(MX, MY, 17, 17, r, { n: 10, irr: 0.01 }), c.og(null, 0.38, 0.35, 0.75, [[0, '#fffdf0'], [0.55, '#e8eef6'], [1, '#b7c6e0']]));
  sky += P(blob(MX + 5, MY + 3, 5, 4, r, { n: 6 }), '#a9b8d4', 'opacity=".4"') + P(blob(MX - 6, MY - 4, 3.4, 3, r, { n: 6 }), '#a9b8d4', 'opacity=".35"') + P(blob(MX + 1, MY + 9, 3, 2.4, r, { n: 6 }), '#a9b8d4', 'opacity=".3"') + P(blob(MX - 3, MY + 4, 6, 5, r, { n: 6 }), '#c8d4ea', 'opacity=".3"');
  sky += K('M' + pt(MX - 13, MY - 9) + 'Q' + pt(MX, MY - 19) + ' ' + pt(MX + 14, MY - 8), '#ffffff', 1, 0.6);
  /* thin moonlit clouds */
  var cl = [[330, 48, 56, 3.4], [412, 82, 46, 3], [286, 96, 50, 3], [380, 36, 40, 2.4]];
  for (i = 0; i < cl.length; i++) {
    var d2 = Math.sqrt(Math.pow(cl[i][0] - MX, 2) + Math.pow(cl[i][1] - MY, 2)), lt = Math.max(0, 1 - d2 / 120);
    sky += P(blob(cl[i][0], cl[i][1], cl[i][2], cl[i][3], r, { n: 9, irr: 0.18, rot: -0.04 }), mix('#46588f', '#c4d2f4', lt), 'opacity="' + F2(0.5 + lt * 0.3) + '"');
    sky += P(blob(cl[i][0] - 4, cl[i][1] - 1.4, cl[i][2] * 0.7, cl[i][3] * 0.5, r, { n: 8, irr: 0.2 }), mix('#7a8cc0', '#f2f6ff', lt), 'opacity="' + F2(0.4 + lt * 0.4) + '"');
  }
  /* far hills (hazy blue) */
  var h1 = hillLine(r, 228, 442, 128, 7, 16, 0.5);
  sky += P(sm(h1) + 'L442,180L228,180Z', c.lg(null, 0, 118, 0, 160, [[0, '#4a5f94'], [1, '#2c3d78']]));
  sky += K(sm(h1), '#a8bdee', 0.9, 0.45);
  /* fog in the valley (blurred) */
  var fg = '';
  fg += P(blob(300, 144, 100, 6, r, { n: 8 }), '#8da2d2', 'opacity=".4"') + P(blob(390, 150, 80, 5, r, { n: 8 }), '#8da2d2', 'opacity=".35"');
  sky += '<g filter="url(#' + u + 'mb)">' + fg + '</g>';
  /* mid hill with the sleeping village */
  var h2 = hillLine(r, 228, 442, 146, 6, 14, 2.2);
  sky += P(sm(h2) + 'L442,180L228,180Z', c.lg(null, 0, 136, 0, 172, [[0, '#2a3a74'], [0.5, '#1d2a5c'], [1, '#141c46']]));
  sky += K(sm(h2), '#8ea6dc', 1, 0.5);
  var vil = [[258, 150, 11, 8], [276, 148, 9, 7], [316, 148, 12, 9], [340, 146, 9, 7], [368, 148, 11, 8], [398, 150, 9, 6], [418, 150, 10, 7]];
  for (i = 0; i < vil.length; i++) sky += cottage(c, vil[i][0], vil[i][1], vil[i][2], vil[i][3], '#171f4a', '#10163a', 2, (i === 2 ? [1] : i === 5 ? [0] : []));
  sky += P('M' + pt(266, 150) + 'L' + pt(266, 136) + 'L' + pt(268.4, 129) + 'L' + pt(270.8, 136) + 'L' + pt(270.8, 150) + 'Z', '#141b44') + K('M269,130L270.8,136', '#9db3e0', 0.6, 0.5);
  for (i = 0; i < 9; i++) { var tx = 236 + r() * 200, ty = 152 + (tx > 300 ? -2 : 0); sky += P(blob(tx, ty - 4, 3 + r() * 2.4, 5 + r() * 3, r, { n: 6 }), '#0f1640'); }
  /* near hill, dark, with a path and a lone cypress */
  var h3 = hillLine(r, 228, 442, 160, 4, 18, 4);
  sky += P(sm(h3) + 'L442,180L228,180Z', c.lg(null, 0, 150, 0, 178, [[0, '#121944'], [1, '#0a0e2c']]));
  sky += K(sm(h3), '#7690d0', 0.9, 0.4);
  sky += K('M330,176Q340,168 352,164Q364,160 376,157', '#6272a8', 2.6, 0.3) + K('M334,176Q342,170 352,166', '#a0b2e0', 0.8, 0.3);
  sky += P('M' + pt(410, 164) + 'Q' + pt(404, 150) + ' ' + pt(409, 130) + 'Q' + pt(411, 124) + ' ' + pt(413, 130) + 'Q' + pt(418, 150) + ' ' + pt(413, 164) + 'Z', '#0a0f2a') + K('M413,131Q417,150 413,163', '#7690d0', 0.7, 0.45);
  for (i = 0; i < 7; i++) { var fx = 250 + i * 8, fy = 164 + Math.sin(i) * 0.6; sky += K('M' + pt(fx, fy) + 'L' + pt(fx + 0.4, fy - 6), '#0a0f2a', 1, 0.9); }
  sky += K('M248,159Q262,160 300,162', '#0a0f2a', 0.7, 0.8);
  /* glass: soft diagonal sheen and the lamp seen again in the pane */
  sky += P('M258,24L284,24L252,176L244,176Z', '#ffffff', 'opacity=".05"') + P('M300,24L308,24L276,176L268,176Z', '#ffffff', 'opacity=".035"');
  o += '<g clip-path="url(#' + u + 'wc)">' + sky + '</g>';
  /* frame */
  o += P(WO + ' ' + WI, c.lg(null, 235, 0, 435, 0, [[0, '#4a3446'], [0.4, '#241d40'], [1, '#2b3260']]), 'fill-rule="evenodd"');
  o += K('M243.2,172L243.2,66Q243.2,23.4 335,23.4', '#ff9a48', 1.4, 0.75) + K('M244.6,173L244.6,66', '#ffc888', 0.7, 0.5);
  o += K('M335,23.4Q426.8,23.4 426.8,66L426.8,172', '#a4bcf0', 1.3, 0.6);
  o += K('M235.6,178L235.6,64Q235.6,14 335,14.6', '#0a0d26', 1, 0.6);
  o += K('M335,14.6Q434.4,14 434.4,64L434.4,178', '#6a82c0', 0.8, 0.5);
  /* mullions */
  o += P('M332.4,24L337.8,24L337.8,172L332.4,172Z', c.lg(null, 332, 0, 338, 0, [[0, '#ff9a48', 0.85], [0.3, '#4a3446'], [1, '#26305e']]));
  o += P('M244,94L426,93.4L426,98.8L244,99.4Z', c.lg(null, 0, 93, 0, 100, [[0, '#8a6a70'], [0.35, '#3a2c4c'], [1, '#202850']]));
  o += K('M333,25L333,171', '#ffb870', 0.8, 0.7) + K('M244,94.4L426,93.8', '#a4bcf0', 0.7, 0.55) + K('M244,99L426,98.4', '#05071a', 0.7, 0.5);
  /* latch */
  o += P(blob(335, 98, 3.2, 3.6, r, { n: 7 }), c.og(null, 0.4, 0.35, 0.75, [[0, '#ffe9b0'], [0.6, '#c88a44'], [1, '#6a4020']])) + K('M335,100L335,108', '#c88a44', 1.4, 0.9);
  /* window sill (inner step) and table */
  var tbl = c.lg(null, 0, 172, 0, 246, [[0, '#4a3a4c'], [0.35, '#322a50'], [1, '#1a1c42']]);
  o += P('M-10,174Q160,171 322,171.6Q480,171 650,175L650,246Q320,238 -10,246Z', tbl);
  /* moonlight patch (cool) from the window across the table, well away from the lamp */
  o += P('M' + pt(334, 172) + 'L' + pt(418, 172) + 'L' + pt(450, 214) + 'L' + pt(356, 216) + 'Z', c.lg(null, 380, 172, 400, 226, [[0, '#a8c0f4', 0.35], [1, '#a8c0f4', 0.04]]));
  o += P('M' + pt(250, 172) + 'L' + pt(330, 172) + 'L' + pt(352, 216) + 'L' + pt(262, 218) + 'Z', c.lg(null, 290, 172, 300, 226, [[0, '#a8c0f4', 0.16], [1, '#a8c0f4', 0]]));
  /* wood grain */
  var gr = '';
  for (i = 0; i < 12; i++) { var gy = 175 + Math.pow(i / 12, 0.85) * 66; gr += wave(r, -10, 650, gy, 1.6 + i * 0.1, 66); }
  o += K(gr, '#0a0d26', 0.7, 0.45);
  /* lamp light pool on the table */
  o += lampPool(c, LX + 4, 214, 250, 44, 0.75) + lampPool(c, LX, 216, 120, 24, 1);
  var gr3 = '';
  for (i = 0; i < 10; i++) { var g3 = 178 + r() * 62, g30 = LX - 150 + r() * 200; gr3 += wave(r, g30, g30 + 50 + r() * 60, g3, 1.4, 26); }
  o += K(gr3, '#ffd29a', 0.6, 0.35);
  o += K('M-10,174Q160,171 322,171.6Q480,171 650,175', '#05071a', 1.4, 0.7) + K('M60,176Q200,173 322,173.8', '#ffb870', 0.9, 0.35);
  o += P('M-10,246Q320,238 650,246L650,264L-10,264Z', c.lg(null, 0, 242, 0, 262, [[0, '#2a2036'], [0.5, '#1a1630'], [1, '#0c0c22']]));
  o += K('M-10,246.4Q320,238.4 650,246.4', '#ffb870', 1.3, 0.5) + K('M-10,249Q320,241 650,249', '#9a6a60', 0.7, 0.3);
  /* small jar of dried flowers (left of the lamp) */
  var jx = 226, jy = 214;
  o += P(sm([[jx + 4, jy - 1], [jx - 20, jy + 3], [jx - 44, jy + 8], [jx - 52, jy + 11], [jx - 36, jy + 12], [jx - 12, jy + 7], [jx + 8, jy + 3]], true), '#06081c', 'opacity=".5"');
  for (i = 0; i < 7; i++) {
    var sx2 = jx - 8 + i * 2.8, ex = jx - 18 + i * 6 + (r() - 0.5) * 6, ey = jy - 50 - r() * 22;
    o += K('M' + pt(sx2, jy - 14) + 'Q' + pt((sx2 + ex) / 2 + (r() - 0.5) * 6, jy - 34) + ' ' + pt(ex, ey), '#5a5a58', 1, 0.95);
    o += P(blob(ex, ey, 2.6, 4.2, r, { n: 6, rot: (r() - 0.5) * 0.6 }), i % 2 ? '#8a6aa0' : '#b8a0c8');
    o += P(blob(ex + 0.8, ey - 0.6, 1, 2, r, { n: 5 }), '#ffd2a0', 'opacity=".7"');
    for (j = 0; j < 3; j++) o += dot(ex + (r() - 0.5) * 3, ey + 4 + j * 4, 1.4, 1.8, '#7a5a90', 0.9);
  }
  o += P(sm([[jx - 15, jy - 18], [jx - 16, jy - 4], [jx - 12, jy + 3], [jx + 12, jy + 3], [jx + 16, jy - 4], [jx + 15, jy - 18]], true), c.lg(null, jx - 16, 0, jx + 16, 0, [[0, '#3a3a66', 0.55], [0.5, '#6a6a96', 0.35], [1, '#ffbe78', 0.7]]));
  o += P(sm([[jx - 14, jy - 8], [jx - 12, jy + 2], [jx + 12, jy + 2], [jx + 14, jy - 8], [jx, jy - 6]], true), '#3a4a7a', 'opacity=".45"');
  o += K('M' + pt(jx + 14, jy - 16) + 'Q' + pt(jx + 16, jy - 6) + ' ' + pt(jx + 11, jy + 2), '#ffd49a', 1.6, 0.9) + K('M' + pt(jx - 13, jy - 16) + 'L' + pt(jx - 14, jy - 4), '#a4bcf0', 0.9, 0.5);
  o += P(blob(jx, jy - 18, 15, 3, r, { n: 8, irr: 0.02 }), '#8a8ab8', 'opacity=".55"') + K(sm([[jx - 15, jy - 18], [jx, jy - 15], [jx + 15, jy - 18]]), '#ffe0b0', 0.9, 0.7);
  /* matchbox and a match (left of the lamp, near) */
  var mx0 = 262, my0 = 228;
  o += P(sm([[mx0 + 22, my0 + 4], [mx0 + 40, my0 + 8], [mx0 + 24, my0 + 9]], true), '#06081c', 'opacity=".5"');
  o += P('M' + pt(mx0, my0) + 'L' + pt(mx0 + 22, my0 - 1) + 'L' + pt(mx0 + 24, my0 + 5) + 'L' + pt(mx0 - 2, my0 + 6) + 'Z', c.lg(null, mx0, 0, mx0 + 24, 0, [[0, '#d8884a'], [1, '#7a3a28']]));
  o += P('M' + pt(mx0 - 2, my0 + 6) + 'L' + pt(mx0 + 24, my0 + 5) + 'L' + pt(mx0 + 24, my0 + 9) + 'L' + pt(mx0 - 2, my0 + 10) + 'Z', '#4a2630');
  o += P('M' + pt(mx0 + 3, my0 + 1) + 'L' + pt(mx0 + 18, my0 + 0.4) + 'L' + pt(mx0 + 19, my0 + 3.6) + 'L' + pt(mx0 + 3, my0 + 4.4) + 'Z', '#f0d8a0', 'opacity=".8"') + K('M' + pt(mx0 + 6, my0 + 2.6) + 'L' + pt(mx0 + 16, my0 + 2), '#7a3a28', 0.8, 0.8);
  o += K('M' + pt(mx0 + 28, my0 + 12) + 'L' + pt(mx0 + 48, my0 + 7), '#c8a060', 1.3, 0.95) + P(blob(mx0 + 49, my0 + 6.8, 1.4, 1.2, r, { n: 5 }), '#8a2a20') + K('M' + pt(mx0 + 28, my0 + 11.4) + 'L' + pt(mx0 + 48, my0 + 6.4), '#ffe0a0', 0.5, 0.8);
  /* closed book (right of the lamp) with ribbon */
  var bx0 = 358, by0 = 216;
  o += P(sm([[bx0 + 70, by0 + 8], [bx0 + 110, by0 + 10], [bx0 + 140, by0 + 14], [bx0 + 108, by0 + 17], [bx0 + 74, by0 + 14]], true), '#05071a', 'opacity=".5"');
  o += P('M' + pt(bx0 + 2, by0 + 12) + 'L' + pt(bx0 + 76, by0 + 8) + 'L' + pt(bx0 + 78, by0 + 22) + 'L' + pt(bx0 + 4, by0 + 26) + 'Z', '#f0e0c0');
  for (i = 0; i < 6; i++) o += K('M' + pt(bx0 + 4, by0 + 14 + i * 2) + 'L' + pt(bx0 + 77, by0 + 10 + i * 2), '#b89a70', 0.4, 0.5);
  o += P('M' + pt(bx0, by0 + 14) + 'L' + pt(bx0 + 4, by0 + 26) + 'L' + pt(bx0 + 2, by0 + 12) + 'Z', '#3a2a44');
  o += P('M' + pt(bx0 - 2, by0 + 0) + 'L' + pt(bx0 + 74, by0 - 5) + 'L' + pt(bx0 + 78, by0 + 9) + 'L' + pt(bx0 + 2, by0 + 14) + 'Z', c.lg(null, bx0, 0, bx0 + 78, 0, [[0, '#4a8a98'], [0.4, '#2a5a70'], [1, '#162e4e']]));
  o += P('M' + pt(bx0 + 2, by0 + 14) + 'L' + pt(bx0 + 78, by0 + 9) + 'L' + pt(bx0 + 78.4, by0 + 12) + 'L' + pt(bx0 + 3, by0 + 17.4) + 'Z', '#16304a');
  o += K('M' + pt(bx0 + 6, by0 + 3) + 'L' + pt(bx0 + 70, by0 - 1.4) + 'L' + pt(bx0 + 73, by0 + 8) + 'L' + pt(bx0 + 8, by0 + 12) + 'Z', '#e8b868', 0.8, 0.7);
  o += K('M' + pt(bx0 + 30, by0 + 4) + 'Q' + pt(bx0 + 40, by0 + 0.4) + ' ' + pt(bx0 + 50, by0 + 3) + 'Q' + pt(bx0 + 40, by0 + 8) + ' ' + pt(bx0 + 30, by0 + 4), '#e8b868', 0.8, 0.8);
  o += K('M' + pt(bx0 - 2, by0 + 0.2) + 'L' + pt(bx0 + 2, by0 + 14), '#ffb870', 1.4, 0.85) + K('M' + pt(bx0 + 74, by0 - 5) + 'L' + pt(bx0 + 78, by0 + 9), '#a4bcf0', 1, 0.6);
  o += P('M' + pt(bx0 + 56, by0 + 12) + 'L' + pt(bx0 + 60, by0 + 11.6) + 'Q' + pt(bx0 + 64, by0 + 22) + ' ' + pt(bx0 + 62, by0 + 30) + 'L' + pt(bx0 + 60, by0 + 28) + 'L' + pt(bx0 + 58, by0 + 30) + 'Q' + pt(bx0 + 58, by0 + 20) + ' ' + pt(bx0 + 56, by0 + 12) + 'Z', '#b83a44');
  /* ---------- the lamp ---------- */
  var lamp = '';
  lamp += P(sm([[LX + 8, 214], [LX + 34, 218], [LX + 66, 223], [LX + 96, 228], [LX + 60, 229], [LX + 26, 224], [LX + 6, 219]], true), c.lg(null, LX + 8, 216, LX + 96, 228, [[0, '#05071a', 0.6], [1, '#05071a', 0]]));
  lamp += P(blob(LX, 216, 25, 5.6, r, { n: 10, irr: 0.02 }), c.lg(null, LX - 25, 0, LX + 25, 0, [[0, '#9a6a34'], [0.4, '#e8b062'], [1, '#6a4020']]));
  lamp += P(blob(LX, 214.6, 20, 3.8, r, { n: 10, irr: 0.02 }), c.lg(null, 0, 210, 0, 220, [[0, '#ffe2a0'], [1, '#a8742e']]));
  lamp += K('M' + pt(LX - 24, 217.6) + 'Q' + pt(LX, 223) + ' ' + pt(LX + 24, 217.6), '#ffd49a', 0.9, 0.7);
  lamp += P('M' + pt(LX - 5, 213) + 'Q' + pt(LX - 3.4, 207) + ' ' + pt(LX - 4, 203) + 'L' + pt(LX + 4, 203) + 'Q' + pt(LX + 3.4, 207) + ' ' + pt(LX + 5, 213) + 'Z', c.lg(null, LX - 5, 0, LX + 5, 0, [[0, '#8a5a2a'], [0.4, '#e8b062'], [1, '#6a4020']]));
  lamp += P(blob(LX, 209, 6.4, 1.6, r, { n: 7, irr: 0.02 }), '#e8b062') + K('M' + pt(LX - 6, 209.4) + 'Q' + pt(LX, 211) + ' ' + pt(LX + 6, 209.4), '#6a4020', 0.6, 0.7);
  /* handle */
  lamp += K('M' + pt(LX - 14, 190) + 'C' + pt(LX - 36, 186) + ' ' + pt(LX - 38, 208) + ' ' + pt(LX - 15, 205), '#8a5a2a', 3.2) + K('M' + pt(LX - 14, 190) + 'C' + pt(LX - 36, 186) + ' ' + pt(LX - 38, 208) + ' ' + pt(LX - 15, 205), '#e8b062', 1.7) + K('M' + pt(LX - 22, 188.6) + 'C' + pt(LX - 32, 189) + ' ' + pt(LX - 33, 197) + ' ' + pt(LX - 30, 200), '#fff0c0', 0.7, 0.8);
  /* reservoir, a glass bowl of oil glowing from above */
  lamp += P(sm([[LX - 17, 196], [LX - 14, 187], [LX, 183], [LX + 14, 187], [LX + 17, 196], [LX + 13, 205], [LX, 209], [LX - 13, 205]], true), c.og(null, 0.5, 0.3, 0.75, [[0, '#ffe3a0'], [0.4, '#f6a846'], [0.8, '#c0662a'], [1, '#7a3a20']]));
  lamp += P(sm([[LX - 15, 193], [LX, 190.4], [LX + 15, 193], [LX + 14, 205], [LX, 208.2], [LX - 14, 205]], true), c.lg(null, 0, 190, 0, 208, [[0, '#ffcf70', 0.0], [0.5, '#ffb04a', 0.5], [1, '#a84a20', 0.65]]));
  lamp += K('M' + pt(LX - 15, 192.8) + 'Q' + pt(LX, 196) + ' ' + pt(LX + 15, 192.8), '#fff0c0', 0.8, 0.85);
  lamp += K('M' + pt(LX - 12, 187.6) + 'Q' + pt(LX - 16.6, 194) + ' ' + pt(LX - 12.6, 202), '#fffbe8', 1.5, 0.9);
  lamp += K('M' + pt(LX + 13, 189) + 'Q' + pt(LX + 17, 196) + ' ' + pt(LX + 13, 203), '#ffd98a', 1.2, 0.8);
  lamp += P(blob(LX + 5, 199, 3, 1.4, r, { n: 5, rot: -0.4 }), '#fffbe8', 'opacity=".4"');
  lamp += P('M' + pt(LX - 1.6, 185) + 'L' + pt(LX + 1.6, 185) + 'L' + pt(LX + 1.2, 197) + 'L' + pt(LX - 1.2, 197) + 'Z', '#5a2a1c', 'opacity=".45"');
  /* chimney glass */
  var offs = [[5.5, 0], [6.5, -9], [11, -19], [11.4, -30], [7.4, -37], [6.6, -45], [7, -52]], CL = [], CR = [];
  for (i = 0; i < offs.length; i++) { CL.push([LX - offs[i][0] - 0.3 * i % 1, 183 + offs[i][1]]); CR.push([LX + offs[i][0] + 0.2 * i % 1, 183 + offs[i][1]]); }
  var chim = sm(CL) + cont(sm(CR.slice().reverse())) + 'Q' + pt(LX, 126.4) + ' ' + pt(CL[CL.length - 1][0], CL[CL.length - 1][1]) + 'Z';
  /* burner collar */
  lamp += P('M' + pt(LX - 9, 186) + 'L' + pt(LX - 6, 180) + 'L' + pt(LX + 6, 180) + 'L' + pt(LX + 9, 186) + 'Q' + pt(LX, 188.4) + ' ' + pt(LX - 9, 186) + 'Z', c.lg(null, LX - 9, 0, LX + 9, 0, [[0, '#7a4a24'], [0.4, '#ffd58a'], [1, '#8a5a2a']]));
  lamp += K('M' + pt(LX - 7, 181.6) + 'L' + pt(LX + 7, 181.6), '#ffe9b0', 0.8, 0.8);
  lamp += P(chim, c.rg(null, LX, FY, 40, [[0, '#ffe6b0', 0.4], [0.6, '#ffc070', 0.2], [1, '#ff9a48', 0.12]]));
  lamp += K(sm(CL), '#ffe9b8', 1.2, 0.85) + K(sm(CR), '#ffcf88', 1, 0.8);
  lamp += K('M' + pt(LX - 6, 178) + 'Q' + pt(LX - 10, 166) + ' ' + pt(LX - 8, 154), '#ffffff', 1.2, 0.55);
  lamp += K('M' + pt(LX - 5, 131) + 'Q' + pt(LX, 127.4) + ' ' + pt(LX + 6, 131), '#fff0d0', 0.9, 0.7);
  /* soot kiss near the top */
  lamp += P('M' + pt(LX - 6, 132) + 'Q' + pt(LX, 128) + ' ' + pt(LX + 6, 132) + 'Q' + pt(LX, 138) + ' ' + pt(LX - 6, 132) + 'Z', '#6a4a40', 'opacity=".22"');
  /* wick */
  lamp += P('M' + pt(LX - 3, 180.4) + 'L' + pt(LX - 2.4, 177.6) + 'L' + pt(LX + 2.4, 177.6) + 'L' + pt(LX + 3, 180.4) + 'Z', '#2a1a1a');
  o += lamp;
  /* flame group (blurred glow plus crisp flame on top) */
  var fl = '';
  fl += P('M' + pt(LX, 148) + 'C' + pt(LX + 5, 158) + ' ' + pt(LX + 10, 166) + ' ' + pt(LX + 8, 172) + 'C' + pt(LX + 7, 178) + ' ' + pt(LX - 7, 178) + ' ' + pt(LX - 8, 172) + 'C' + pt(LX - 10, 165) + ' ' + pt(LX - 4, 157) + ' ' + pt(LX, 148) + 'Z', '#ff9a30', 'opacity=".75"');
  o += '<g filter="url(#' + u + 'fb)">' + fl + glow(c, LX, FY, 30, '#ffd070', 0.8) + '</g>';
  o += P('M' + pt(LX + 0.6, 150.6) + 'C' + pt(LX + 3.6, 158) + ' ' + pt(LX + 7.6, 164) + ' ' + pt(LX + 6.6, 170) + 'C' + pt(LX + 5.6, 177) + ' ' + pt(LX - 5.6, 177) + ' ' + pt(LX - 6.6, 170) + 'C' + pt(LX - 7.6, 164) + ' ' + pt(LX - 3, 158) + ' ' + pt(LX + 0.6, 150.6) + 'Z', c.lg(null, 0, 150, 0, 178, [[0, '#ff7a22'], [0.45, '#ffb43e'], [1, '#ffe27a']]));
  o += P('M' + pt(LX + 0.2, 158) + 'C' + pt(LX + 2.4, 163) + ' ' + pt(LX + 4.2, 167) + ' ' + pt(LX + 3.4, 171) + 'C' + pt(LX + 2.6, 175.6) + ' ' + pt(LX - 3, 175.6) + ' ' + pt(LX - 3.6, 171) + 'C' + pt(LX - 4, 167) + ' ' + pt(LX - 1.6, 163) + ' ' + pt(LX + 0.2, 158) + 'Z', c.lg(null, 0, 158, 0, 176, [[0, '#ffd870'], [0.6, '#fff4c8'], [1, '#ffffff']]));
  o += P(blob(LX, 176.4, 2.4, 1.4, r, { n: 6 }), '#7ab0ff', 'opacity=".75"');
  /* embers drifting up */
  for (i = 0; i < 6; i++) o += dot(LX + (r() - 0.5) * 14, 118 - i * 7 - r() * 6, 0.7 + r() * 0.5, 0.7 + r() * 0.5, '#ffc870', 0.9 - i * 0.12);
  /* light falling on the sill/table near the lamp: bright rim on the base and book edge was drawn; add glints on wood */
  for (i = 0; i < 10; i++) o += dot(LX - 60 + r() * 150, 220 + r() * 18, 0.8 + r() * 0.8, 0.5, '#ffe2b0', 0.4 + r() * 0.4);
  /* ---------- blanket in the right foreground ---------- */
  var bl = [[470, 262], [478, 218], [500, 192], [530, 178], [580, 171], [650, 174], [650, 262]];
  var BSH = sm(bl, false) + 'Z';
  o += P(BSH, c.lg(null, 440, 0, 650, 0, [[0, '#3a2c5a'], [0.4, '#22204e'], [1, '#12163a']]));
  /* patchwork squares */
  var pc = ['#4a2a58', '#2a3a6a', '#5a3a50', '#223060', '#3a2a58', '#2e4a6a'];
  for (i = 0; i < 5; i++) for (j = 0; j < 4; j++) {
    var qx = 490 + i * 34 + j * 3, qy = 188 + j * 22 - i * 4;
    o += P('M' + pt(qx, qy) + 'L' + pt(qx + 34, qy - 1 - i * 0.3) + 'L' + pt(qx + 35 + j, qy + 20) + 'L' + pt(qx + 2, qy + 21) + 'Z', pc[(i * 2 + j * 3) % pc.length], 'opacity=".5"');
    o += K('M' + pt(qx + 1.4, qy + 1.4) + 'L' + pt(qx + 32, qy + 0.4) + 'L' + pt(qx + 33, qy + 18.6) + 'L' + pt(qx + 3, qy + 19.6) + 'Z', '#c9a888', 0.5, 0.18, 'stroke-dasharray="1.6 1.8"');
  }
  /* folds: soft dark creases and lamp-warm ridges */
  o += K('M490,240Q506,218 530,208Q560,198 610,198', '#08091e', 4, 0.5) + K('M496,250Q520,230 550,224Q590,218 640,220', '#08091e', 4, 0.45);
  o += K('M480,214Q494,198 514,188Q540,178 570,175', '#e08a46', 1.6, 0.55) + K('M478,224Q486,210 500,200', '#ffb870', 1, 0.5);
  o += P('M470,262L478,218L500,194L496,262Z', c.lg(null, 470, 0, 500, 0, [[0, '#ff9a48', 0.28], [1, '#ff9a48', 0]]));
  o += K('M470,262Q476,236 478,218', '#ffb870', 1.2, 0.5);
  /* lamp-side shadow and a soft pillow edge */
  o += K('M520,176Q560,170 600,172', '#6a82c0', 0.9, 0.35);
  /* ---------- overall bloom, vignette ---------- */
  o += glow(c, LX, FY, 120, '#ffc070', 0.34) + glow(c, LX, FY + 10, 60, '#ffe2a0', 0.4);
  for (i = 0; i < 22; i++) { var ma = r() * 6.28, mr = 20 + r() * 110; o += dot(LX + Math.cos(ma) * mr * 1.2, FY + Math.sin(ma) * mr * 0.7 - 10, 0.6 + r() * 0.8, 0.6 + r() * 0.8, '#ffe2b0', 0.2 + r() * 0.5); }
  o += P('M-10,-10L650,-10L650,266L-10,266Z', c.rg(null, LX, 160, 420, [[0, '#05071a', 0], [0.6, '#05071a', 0], [1, '#05071a', 0.45]]));
  var fil = blurF(u + 'fb', 3.4) + blurF(u + 'mb', 3);
  return wrap(c, o, fil);
}

var mine = { 2: s2, 19: s19 };
A.scene = function (n) { return mine[n] ? mine[n]('x3a3' + (++cc) + '_') : base(n); };
})();
