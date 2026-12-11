/* QUIZ1 art redraw round 3, set D: scene 12 (The Little Library) and scene 16 (Supper by the Fire). Overrides art.js / art2*. */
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
  o = o || {}; var n = o.n || 7, irr = o.irr == null ? 0.1 : o.irr, rot = o.rot || 0, a0 = o.a0 == null ? r() * 6.283 : o.a0, p = [], cs = Math.cos(rot), sn = Math.sin(rot);
  for (var i = 0; i < n; i++) { var a = a0 + i / n * 6.2832, k = 1 + (r() - 0.5) * 2 * irr, x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k; p.push([cx + x * cs - y * sn, cy + x * sn + y * cs]); }
  return sm(p, true);
}
function place(d, x, y, ang, sx, sy) {
  var ca = Math.cos(ang || 0), sa = Math.sin(ang || 0); sx = sx == null ? 1 : sx; sy = sy == null ? sx : sy;
  return d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (m, a, b) { var px = a * sx, py = b * sy; return pt(x + px * ca - py * sa, y + px * sa + py * ca); });
}
function hx(s) { s = s.replace('#', ''); return [parseInt(s.substr(0, 2), 16), parseInt(s.substr(2, 2), 16), parseInt(s.substr(4, 2), 16)]; }
function mix(a, b, t) { var p = hx(a), q = hx(b), o = '#'; t = Math.max(0, Math.min(1, t)); for (var i = 0; i < 3; i++) { var v = Math.round(p[i] + (q[i] - p[i]) * t); o += (v < 16 ? '0' : '') + v.toString(16); } return o; }
function P(d, fill, ex) { return '<path d="' + d + '" fill="' + fill + '"' + (ex ? ' ' + ex : '') + '/>'; }
function K(d, col, w, op, ex) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '"' + (op != null ? ' stroke-opacity="' + op + '"' : '') + ' stroke-linecap="round"' + (ex ? ' ' + ex : '') + '/>'; }
function lerp(a, b, t) { return a + (b - a) * t; }
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function F2(n) { return Math.round(n * 100) / 100; }
function quad(a, b, c, d) { return 'M' + pt(a[0], a[1]) + 'L' + pt(b[0], b[1]) + 'L' + pt(c[0], c[1]) + 'L' + pt(d[0], d[1]) + 'Z'; }

function Ctx(u, seed) {
  var c = { u: u, r: RNG(seed), defs: [] };
  function st(a) { var s = ''; for (var i = 0; i < a.length; i++) s += '<stop offset="' + a[i][0] + '" stop-color="' + a[i][1] + '"' + (a[i][2] != null ? ' stop-opacity="' + a[i][2] + '"' : '') + '/>'; return s; }
  c.lg = function (n, x1, y1, x2, y2, s) { c.defs.push('<linearGradient id="' + u + n + '" gradientUnits="userSpaceOnUse" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' + st(s) + '</linearGradient>'); return 'url(#' + u + n + ')'; };
  c.bg = function (n, x1, y1, x2, y2, s) { c.defs.push('<linearGradient id="' + u + n + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' + st(s) + '</linearGradient>'); return 'url(#' + u + n + ')'; };
  c.rg = function (n, cx, cy, rad, s) { c.defs.push('<radialGradient id="' + u + n + '" gradientUnits="userSpaceOnUse" cx="' + F(cx) + '" cy="' + F(cy) + '" r="' + F(rad) + '">' + st(s) + '</radialGradient>'); return 'url(#' + u + n + ')'; };
  c.og = function (n, cx, cy, rad, s) { c.defs.push('<radialGradient id="' + u + n + '" cx="' + cx + '" cy="' + cy + '" r="' + rad + '">' + st(s) + '</radialGradient>'); return 'url(#' + u + n + ')'; };
  return c;
}
function U(c, id, x, y, ang, sx, sy, fill, op) {
  return '<use href="#' + c.u + id + '" transform="translate(' + pt(x, y) + ')' + (ang ? ' rotate(' + F(ang * 57.296) + ')' : '') + ' scale(' + F2(sx) + (sy == null ? '' : ',' + F2(sy)) + ')"' + (fill ? ' fill="' + fill + '"' : '') + (op != null ? ' opacity="' + op + '"' : '') + '/>';
}
function glow(c, n, x, y, rad, col, a) { return P(blob(x, y, rad, rad, c.r, { n: 8, irr: 0.02 }), c.rg(n, x, y, rad, [[0, col, a], [0.4, col, a * 0.38], [1, col, 0]])); }
function eglow(c, n, x, y, rx, ry, col, a) { return P(blob(x, y, rx, ry, c.r, { n: 8, irr: 0.02 }), c.og(n, 0.5, 0.5, 0.5, [[0, col, a], [0.45, col, a * 0.4], [1, col, 0]])); }
function wrap(c, body, filters) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice"><defs>' + c.defs.join('') + filters + '</defs>' + body + '</svg>';
}
function blurF(id, sd) { return '<filter id="' + id + '" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="' + sd + '"/></filter>'; }
var STAR = 'M0,-1C0.1,-0.15 0.15,-0.1 1,0C0.15,0.1 0.1,0.15 0,1C-0.1,0.15 -0.15,0.1 -1,0C-0.15,-0.1 -0.1,-0.15 0,-1Z';
var DIA = 'M0,-1C0.15,-0.4 0.4,-0.15 1,0C0.4,0.15 0.15,0.4 0,1C-0.15,0.4 -0.4,0.15 -1,0C-0.4,-0.15 -0.15,-0.4 0,-1Z';
function wob(r, x0, y0, x1, y1, w) { return 'M' + pt(x0, y0) + 'Q' + pt((x0 + x1) / 2 + (r() - 0.5) * w, (y0 + y1) / 2 + (r() - 0.5) * w) + ' ' + pt(x1, y1); }

/* ===================== SCENE 12 : THE LITTLE LIBRARY ===================== */
var BKC = ['#7a2e2a', '#a0522d', '#2f5d62', '#c08a3a', '#4b3a63', '#5c6b3a', '#8a3b3b', '#d8c08a', '#3a4a6b', '#b86f3c', '#6b4226', '#2e4a3a', '#cfae6c', '#8c5a7a', '#933c30'];
function lying(c, x, y, w, ht, col, dx, dy, lit) {
  /* a flat book seen from slightly above: front face with pages, cover strips, top face */
  var cv = col, pg = '#f1e2bd', o = '';
  o += P(quad([x, y - ht], [x + w, y - ht], [x + w, y], [x, y]), cv);
  o += P(quad([x + 1.2, y - ht * 0.78], [x + w, y - ht * 0.78], [x + w, y - ht * 0.2], [x + 1.2, y - ht * 0.2]), pg);
  o += K('M' + pt(x + 3, y - ht * 0.55) + 'L' + pt(x + w - 1, y - ht * 0.55) + 'M' + pt(x + 3, y - ht * 0.38) + 'L' + pt(x + w - 1, y - ht * 0.38), '#c9b588', 0.4, 0.8);
  o += P(quad([x, y - ht], [x + w, y - ht], [x + w + dx, y - ht - dy], [x + dx, y - ht - dy]), mix(col, lit, 0.35));
  o += K('M' + pt(x + w, y - ht) + 'L' + pt(x + w + dx, y - ht - dy), mix(col, '#2a1a10', 0.4), 0.6, 0.8);
  return o;
}
function Bag() { var d = {}, keys = []; return { add: function (col, p) { if (!d[col]) { d[col] = ''; keys.push(col); } d[col] += p.replace(/Z$/, 'Z'); }, out: function () { var o = ''; for (var i = 0; i < keys.length; i++) o += P(d[keys[i]], keys[i]); return o; } }; }
function q4(v) { return Math.round(v * 4) / 4; }
function s12(u) {
  var c = Ctx(u, 1201), r = c.r, o = '', i, j, k, x, y;
  var VPX = 360, VPY = 94;
  function top(x) { return -60 + (x + 10) * 0.4205; }
  function bot(x) { return 300 - (x + 10) * 0.5538; }
  function sc(x) { return (bot(x) - top(x)) / 170; }
  function row(x, k) { return top(x) + (bot(x) - top(x)) * k / 5; }
  c.defs.push('<path id="' + u + 'dm" d="' + place(DIA, 0, 0, 0, 2.6, 3.6) + '"/>');
  c.defs.push('<path id="' + u + 'st" d="' + place(STAR, 0, 0, 0, 10) + '"/>');
  /* ceiling base */
  o += '<rect width="640" height="256" fill="' + c.lg('ce', 0, 0, 0, 40, [[0, '#2e1c10'], [0.5, '#4a2e18'], [1, '#6f4a26']]) + '"/>';
  /* floorboards (drawn first, walls cover them) */
  var fl = P('M-10,150L650,150L650,262L-10,262Z', c.lg('fl', 0, 150, 0, 262, [[0, '#8f5f33'], [0.5, '#a97440'], [1, '#6f4426']]));
  var xs = []; for (i = 0; i <= 19; i++) xs.push(-340 + i * 62);
  var pc = ['#b07a45', '#9a6537', '#a8723f', '#8c5a2f'];
  for (i = 0; i < 19; i++) {
    var xa = xs[i], xb = xs[i + 1], a0 = VPX + (xa - VPX) * 0.333, b0 = VPX + (xb - VPX) * 0.333;
    fl += P(quad([a0, 150], [b0, 150], [xb, 262], [xa, 262]), pc[i % 4], 'opacity=".6"');
    fl += K('M' + pt(a0, 150) + 'L' + pt(xa, 262), '#3b2210', 1.1, 0.5);
    for (k = 0; k < 2; k++) { var ga = lerp(xa, xb, 0.12 + 0.76 * r()), gb = ga + (r() - 0.5) * 4; fl += K('M' + pt(VPX + (ga - VPX) * 0.4, 150 + 0.4 * 56 * 0 + 24) + 'Q' + pt(VPX + (ga - VPX) * 0.7 + (r() - 0.5) * 3, 205) + ' ' + pt(gb, 262), '#4a2a14', 0.5 + r() * 0.5, 0.25 + r() * 0.2); }
    for (k = 0; k < 2; k++) {
      var yy = 160 + r() * 100, f = (yy - VPY) / 168, ex1 = VPX + (xa - VPX) * f, ex2 = VPX + (xb - VPX) * f;
      fl += K('M' + pt(ex1, yy) + 'L' + pt(ex2, yy + (r() - 0.5) * 0.6), '#3b2210', 0.8, 0.45);
      if (r() < 0.4) fl += P(blob(lerp(ex1, ex2, 0.3 + r() * 0.4), yy + 6 + r() * 8, (ex2 - ex1) * 0.08 + 1, 1.2, r, { n: 6 }), '#4a2a14', 'opacity=".4"');
    }
  }
  o += fl;
  /* back wall */
  o += P('M185,22L650,22L650,192L185,192Z', c.lg('bw', 0, 22, 0, 192, [[0, '#e6bd7e'], [0.4, '#d19c5e'], [0.8, '#b57a44'], [1, '#98602f']]));
  c.defs.push('<pattern id="' + u + 'pt" width="22" height="34" patternUnits="userSpaceOnUse"><path d="' + place(DIA, 5.5, 8.5, 0, 2.6, 3.6) + place(DIA, 16.5, 25.5, 0, 2.6, 3.6) + '" fill="#8a5528" fill-opacity=".13"/></pattern>');
  o += P('M185,22L650,22L650,150L185,150Z', 'url(#' + u + 'pt)');
  o += glow(c, 'wg', 312, 70, 150, '#fff2c8', 0.55);
  /* wainscot */
  o += P('M185,150L650,150L650,192L185,192Z', c.lg('wn', 0, 150, 0, 192, [[0, '#8a5a30'], [0.5, '#6e4524'], [1, '#52331a']]));
  o += K('M185,150.5L650,150.5', '#e0a864', 1.6, 0.8) + K('M185,152.5L650,152.5', '#2a170a', 1, 0.45);
  for (i = 0; i < 9; i++) { var px = 200 + i * 52; o += P(sm([[px, 158], [px + 40, 157.6], [px + 41, 183], [px + 0.5, 183.5]], true), '#3a230f', 'opacity=".2"') + K('M' + pt(px + 1, 183.6) + 'L' + pt(px + 40, 183.2), '#d79a58', 0.8, 0.5); }
  var wg = ''; for (i = 0; i < 40; i++) { var gx = 190 + r() * 450, gy = 155 + r() * 32; wg += 'M' + pt(gx, gy) + 'Q' + pt(gx + 6, gy + (r() - 0.5) * 2) + ' ' + pt(gx + 12 + r() * 8, gy + (r() - 0.5)); } o += K(wg, '#2f1b0b', 0.5, 0.25);
  o += P('M185,186L650,186L650,192L185,192Z', '#3b2412', 'opacity=".7"') + K('M185,186L650,186', '#d89a58', 0.8, 0.5);

  /* ---------- right bookcase (front view), partly behind the ladder ---------- */
  var BX0 = 474, BX1 = 636, BY0 = 34, BY1 = 190, RH = (BY1 - BY0) / 5;
  o += P(quad([BX0 - 6, BY0 - 8], [BX1 + 6, BY0 - 8], [BX1 + 6, BY1], [BX0 - 6, BY1]), c.lg('bc', BX0, 0, BX1, 0, [[0, '#8a5a2c'], [0.5, '#6e4521'], [1, '#4f3016']]));
  o += P(quad([BX0, BY0], [BX1, BY0], [BX1, BY1], [BX0, BY1]), c.lg('bi', 0, BY0, 0, BY1, [[0, '#2a170a'], [1, '#4a2e17']]));
  var gilt = '', lab = '', bag = Bag(), edg = ['', '', ''], bandsR = '';
  for (k = 0; k < 5; k++) {
    var yb = BY0 + (k + 1) * RH - 3;
    x = BX0 + 2;
    while (x < BX1 - 4) {
      var q = r(), bw = 4 + r() * 6;
      if (q < 0.07) { x += 10 + r() * 14; continue; }
      if (q < 0.12 && x < BX1 - 40) {
        var nn = 2 + Math.floor(r() * 3), by2 = yb;
        for (j = 0; j < nn; j++) { var th = 4 + r() * 3, lw = 22 + r() * 9; o += lying(c, x + (r() - 0.5) * 3, by2, lw, th, BKC[Math.floor(r() * BKC.length)], 3, 2, '#ffd9a0'); by2 -= th + 2; }
        x += 36 + r() * 4; continue;
      }
      var bh = 16 + r() * 13, col = BKC[Math.floor(r() * BKC.length)], lean = (q > 0.93) ? (r() < 0.5 ? -1 : 1) * bh * 0.28 : 0, lit = clamp(1 - (x - BX0) / 180, 0, 1);
      var cl = mix(col, '#ffcf8a', q4(0.12 + 0.18 * lit));
      if (lean) { bag.add(cl, quad([x, yb], [x + bw, yb], [x + bw + lean, yb - bh], [x + lean, yb - bh])); if (lean > 0) x += Math.abs(lean) * 0.6; }
      else {
        bag.add(cl, quad([x, yb], [x + bw, yb], [x + bw, yb - bh], [x, yb - bh]));
        if (bw > 5) gilt += 'M' + pt(x, yb - bh * 0.18) + 'L' + pt(x + bw, yb - bh * 0.18) + 'M' + pt(x, yb - bh * 0.82) + 'L' + pt(x + bw, yb - bh * 0.82);
        if (bw > 6.5) lab += quad([x + 1, yb - bh * 0.66], [x + bw - 1, yb - bh * 0.66], [x + bw - 1, yb - bh * 0.42], [x + 1, yb - bh * 0.42]);
        edg[Math.min(2, Math.floor(lit * 3))] += 'M' + pt(x + 0.4, yb) + 'L' + pt(x + 0.4, yb - bh);
      }
      x += bw + 0.3;
    }
    o += P(quad([BX0 - 6, yb + 0.5], [BX1 + 6, yb + 0.5], [BX1 + 6, yb + 5], [BX0 - 6, yb + 5]), '#7a4d26') + K('M' + pt(BX0 - 6, yb + 0.8) + 'L' + pt(BX1 + 6, yb + 0.8), '#e4b070', 0.8, 0.6);
    bandsR += quad([BX0, yb - RH + 4], [BX1, yb - RH + 4], [BX1, yb - RH + 9], [BX0, yb - RH + 9]);
  }
  o += bag.out() + P(bandsR, '#1c0f06', 'opacity=".28"') + K(edg[0], '#ffe2ae', 0.5, 0.18) + K(edg[1], '#ffe2ae', 0.5, 0.3) + K(edg[2], '#ffe2ae', 0.5, 0.42);
  o += K(gilt, '#e8c46a', 0.5, 0.85) + P(lab, '#f0dcae', 'opacity=".75"');
  o += P(quad([BX0 - 8, BY0 - 12], [BX1 + 8, BY0 - 12], [BX1 + 6, BY0 - 5], [BX0 - 6, BY0 - 5]), '#6b4222') + K('M' + pt(BX0 - 8, BY0 - 11.5) + 'L' + pt(BX1 + 8, BY0 - 11.5), '#f0c080', 0.9, 0.7);
  o += P(quad([BX0, BY0], [BX1, BY0], [BX1, BY1], [BX0, BY1]), c.lg('bh', BX0, 0, BX1, 0, [[0, '#ffd890', 0.0], [1, '#3a2010', 0.35]]));

  /* ---------- left wall: shelves in perspective ---------- */
  o += P('M-10,' + F(top(-10)) + 'L185,22L185,192L-10,300Z', c.lg('lw', -10, 0, 185, 0, [[0, '#2c1a0c'], [1, '#5b3a1e']]));
  var LG = '', LL = '', lbag = Bag(), ledg = ['', '', ''], lbands = '';
  for (k = 0; k < 5; k++) {
    function by(xx) { return row(xx, k + 1) - 3 * sc(xx); }
    x = 186;
    while (x > -14) {
      var q2 = r(), wr = 5 + r() * 9, wp = wr * sc(x) * 0.34, xa2 = x - wp;
      if (q2 < 0.06) { x -= wp * 2.5; continue; }
      if (q2 < 0.11 && x > 60) {
        var n2 = 2 + Math.floor(r() * 2), off = 0, lw2 = (24 + r() * 8) * 0.34;
        for (j = 0; j < n2; j++) {
          var th2 = (4.5 + r() * 3) * 1, xr = x - (r() - 0.5) * 2, xl = xr - lw2 * sc(xr), cvc = BKC[Math.floor(r() * BKC.length)], bb = function (xx) { return by(xx) - off * sc(xx); };
          o += P(quad([xl, bb(xl)], [xr, bb(xr)], [xr, bb(xr) - th2 * sc(xr)], [xl, bb(xl) - th2 * sc(xl)]), cvc);
          o += P(quad([xl + 1, bb(xl) - th2 * sc(xl) * 0.2], [xr, bb(xr) - th2 * sc(xr) * 0.2], [xr, bb(xr) - th2 * sc(xr) * 0.8], [xl + 1, bb(xl) - th2 * sc(xl) * 0.8]), '#ecdcb0');
          off += th2 + 0.5;
        }
        x -= lw2 * sc(x) + 2; continue;
      }
      var hh = 17 + r() * 14, lean2 = q2 > 0.92 ? (r() < 0.5 ? -1 : 1) * hh * 0.13 * sc(x) : 0, col2 = BKC[Math.floor(r() * BKC.length)];
      var lit2 = q4(clamp((x + 10) / 195, 0, 1)), cl2 = mix(col2, '#e8b878', 0.1 + 0.28 * lit2);
      var ya = by(xa2), yb2 = by(x), ta = ya - hh * sc(xa2), tb = yb2 - hh * sc(x);
      lbag.add(cl2, quad([xa2, ya], [x, yb2], [x + lean2, tb], [xa2 + lean2, ta]));
      if (wp > 3.2 && !lean2) {
        LG += 'M' + pt(xa2, ya - (ya - ta) * 0.18) + 'L' + pt(x, yb2 - (yb2 - tb) * 0.18) + 'M' + pt(xa2, ya - (ya - ta) * 0.8) + 'L' + pt(x, yb2 - (yb2 - tb) * 0.8);
        if (wp > 5) LL += quad([xa2 + 1, ya - (ya - ta) * 0.44], [x - 1, yb2 - (yb2 - tb) * 0.44], [x - 1, yb2 - (yb2 - tb) * 0.66], [xa2 + 1, ya - (ya - ta) * 0.66]);
      }
      if (wp > 2.6) ledg[Math.min(2, Math.floor(lit2 * 2.99))] += 'M' + pt(x, yb2) + 'L' + pt(x + lean2, tb);
      x -= wp + 0.25;
    }
    o += P(quad([-10, by(-10) + 3 * sc(-10)], [185, by(185) + 3 * sc(185)], [185, by(185) + 3.4 * sc(185)], [-10, by(-10) + 3.4 * sc(-10)]), '#8a5a2c');
    o += P(quad([-10, by(-10) + 0.5 * sc(-10)], [185, by(185) + 0.5 * sc(185)], [185, by(185) + 3 * sc(185)], [-10, by(-10) + 3 * sc(-10)]), c.lg('bd' + k, -10, 0, 185, 0, [[0, '#6a4220'], [1, '#c48a4c']]));
    o += K('M' + pt(-10, by(-10) + 0.5 * sc(-10)) + 'L' + pt(185, by(185) + 0.5 * sc(185)), '#f2c486', 0.9, 0.6);
    lbands += quad([-10, row(-10, k) + 0.5], [185, row(185, k) + 0.5], [185, row(185, k) + 6 * sc(185)], [-10, row(-10, k) + 6 * sc(-10)]);
  }
  o += lbag.out() + P(lbands, '#1a0e06', 'opacity=".34"') + K(ledg[0], '#ffe0a8', 0.5, 0.18) + K(ledg[1], '#ffe0a8', 0.5, 0.3) + K(ledg[2], '#ffe0a8', 0.5, 0.45);
  o += K(LG, '#e8c46a', 0.55, 0.85) + P(LL, '#f0dcae', 'opacity=".7"');
  o += P('M-10,' + F(top(-10) - 4) + 'L185,18L185,25L-10,' + F(top(-10) + 9) + 'Z', '#5a3718') + K('M-10,' + F(top(-10) + 8) + 'L185,24.5', '#e0a864', 1, 0.6);
  o += P('M-10,' + F(top(-10)) + 'L185,22L185,192L-10,300Z', c.lg('lh', -10, 0, 185, 0, [[0, '#1a0e06', 0.45], [0.35, '#1a0e06', 0], [0.7, '#e8b878', 0.1], [1, '#f6d08c', 0.4]]));
  o += K('M185.5,22L185.5,192', '#f4cc88', 1.4, 0.55);

  /* ---------- window ---------- */
  var WIN = 'M272,120L272,58C272,36 289,21 311,21C333,21 350,36 350,58L350,120Z';
  var skyg = c.lg('ws', 0, 21, 0, 120, [[0, '#d6ecf0'], [0.4, '#f6f3d2'], [1, '#fff0b8']]);
  o += P('M265,126L265,57C265,29 286,13 311,13C336,13 357,29 357,57L357,126Z', '#6b4222');
  o += K('M265.5,126L265.5,57C265.5,29 286,13.5 311,13.5', '#f0c180', 1.2, 0.6);
  o += P(WIN, skyg);
  var out = '';
  out += P(blob(300, 100, 40, 22, r, { n: 8 }), '#9fc08a', 'opacity=".8"') + P(blob(335, 106, 34, 20, r, { n: 8 }), '#7fa87a', 'opacity=".85"') + P(blob(290, 84, 26, 16, r, { n: 7 }), '#b8d19a', 'opacity=".7"');
  out += P('M272,120L272,104C290,98 310,108 350,100L350,120Z', '#6e9a6e', 'opacity=".8"');
  for (i = 0; i < 12; i++) out += P(blob(278 + r() * 68, 62 + r() * 38, 4 + r() * 6, 3 + r() * 4, r, { n: 6 }), i % 2 ? '#f8f2c0' : '#a8cc92', 'opacity="' + (0.3 + r() * 0.4) + '"');
  o += '<g filter="url(#' + u + 'w1)">' + out + '</g>';
  o += P(WIN, c.lg('wsh', 0, 21, 0, 120, [[0, '#fffbe0', 0.5], [1, '#fffbe0', 0.1]]));
  o += K('M311,21L311,120M272,62L350,62M272,92L350,92M283,34L311,62L339,34', '#7a4d26', 2.2, 0.95) + K('M311,21L311,120M272,62L350,62M272,92L350,92M283,34L311,62L339,34', '#e8b878', 0.6, 0.6, 'transform="translate(-0.7,-0.7)"');
  o += P('M262,121L360,121L364,128L258,128Z', '#a87442') + K('M262,121.5L360,121.5', '#fbdc9c', 1.2, 0.8) + P('M258,128L364,128L362,133L260,133Z', '#5a3718');
  /* curtains */
  o += P('M268,22C262,50 258,90 262,150C268,152 276,150 280,148C276,110 276,60 280,22Z', c.lg('cu1', 256, 0, 282, 0, [[0, '#8a5a1e'], [0.5, '#c4902c'], [1, '#e8b858']]));
  o += P('M354,22C358,50 362,90 360,150C354,152 348,150 344,148C346,110 346,60 342,22Z', c.lg('cu2', 342, 0, 366, 0, [[0, '#f0c668'], [0.5, '#d49a36'], [1, '#8a5a1e']]));
  for (i = 0; i < 5; i++) o += K('M' + pt(266 + i * 3.4, 30) + 'Q' + pt(262 + i * 3.4 + (r() - 0.5) * 4, 90) + ' ' + pt(264 + i * 3.4, 148), '#6a4210', 0.7, 0.35) + K('M' + pt(356 - i * 3.4, 30) + 'Q' + pt(360 - i * 3.4 + (r() - 0.5) * 4, 90) + ' ' + pt(358 - i * 3.4, 148), '#6a4210', 0.7, 0.35);
  o += K('M261,98Q270,103 279,97', '#e8d090', 2.4, 0.95) + K('M262,99.4Q270,104.4 278,98.6', '#7a4a14', 0.8, 0.6) + K('M343,97Q352,103 361,98', '#e8d090', 2.4, 0.95) + K('M344,99.4Q352,104.4 360,98.6', '#7a4a14', 0.8, 0.6);
  /* light shaft (volumetric) */
  var shaft = P('M276,40L346,40L486,210L386,210Z', c.lg('sh', 280, 40, 440, 210, [[0, '#fff6d0', 0.7], [0.5, '#ffeaa8', 0.38], [1, '#ffe090', 0.16]]));
  o += '<g filter="url(#' + u + 'w2)">' + shaft + '</g>';
  /* framed painting on the wall, warmed by the lamp */
  o += P(quad([381, 42], [437, 42], [437, 88], [381, 88]), '#7a4a1e') + K('M381,42L437,42L437,88L381,88Z', '#f0c070', 1, 0.8);
  o += P(quad([385, 46], [433, 46], [433, 84], [385, 84]), c.lg('pa', 0, 46, 0, 84, [[0, '#e8d49a'], [0.55, '#f0b868'], [1, '#c87a44']]));
  o += P('M385,72C395,62 405,66 414,60C422,56 428,62 433,60L433,84L385,84Z', '#6b8a5a', 'opacity=".9"') + P('M385,78C398,70 412,76 433,70L433,84L385,84Z', '#4a6648', 'opacity=".9"');
  o += P(blob(420, 56, 5, 5, r, { n: 6, irr: 0.04 }), '#fff1b8') + K('M385,46L433,46', '#fff', 0.6, 0.4);

  /* ---------- ladder (leaning on the right bookcase) ---------- */
  var LR1 = [[444, 214], [451, 130], [458, 40]], LR2 = [[474, 214], [478, 130], [482, 38]];
  o += P(blob(458, 214, 26, 4, r, { n: 7 }), '#2a160a', 'opacity=".35"');
  for (i = 0; i < 10; i++) { var tt = 0.06 + i * 0.094, ay = lerp(214, 40, tt), axl = lerp(444, 458, tt) + (1 - tt) * 0, axr = lerp(474, 482, tt); o += K('M' + pt(axl, ay) + 'L' + pt(axr, ay - 0.6), '#6a4220', 2.4, 1) + K('M' + pt(axl, ay - 0.9) + 'L' + pt(axr, ay - 1.5), '#e0a460', 0.7, 0.75); }
  o += K(sm(LR1, false), '#5a3618', 4.2, 1) + K(sm(LR2, false), '#7a4d26', 4.2, 1) + K(sm([[445.2, 212], [452.2, 130], [459.2, 42]], false), '#d89c58', 0.8, 0.7) + K(sm([[475.4, 212], [479.4, 130], [483.4, 40]], false), '#f0bc78', 0.8, 0.8);
  o += P(sm([[438, 38], [442, 34], [446, 42], [442, 46]], true), '#c9a45a') + P(sm([[480, 34], [486, 31], [490, 38], [485, 42]], true), '#c9a45a');

  /* ---------- rug ---------- */
  var BLx = 190, BRx = 470, FLx = 112, FRx = 528, BYr = 205, FYr = 254;
  function Q(uu, vv) { var xb = lerp(BLx, BRx, uu), xf = lerp(FLx, FRx, uu); return [lerp(xb, xf, vv), lerp(BYr, FYr, vv)]; }
  function perim(u0, u1, v0, v1, nz) {
    var p = [], n = 5, t;
    for (t = 0; t < n; t++) p.push(Q(lerp(u0, u1, t / n), v0));
    for (t = 0; t < n; t++) p.push(Q(u1, lerp(v0, v1, t / n)));
    for (t = 0; t < n; t++) p.push(Q(lerp(u1, u0, t / n), v1));
    for (t = 0; t < n; t++) p.push(Q(u0, lerp(v1, v0, t / n)));
    for (t = 0; t < p.length; t++) { p[t][0] += (r() - 0.5) * nz; p[t][1] += (r() - 0.5) * nz * 0.4; }
    return sm(p, true);
  }
  o += P(perim(-0.01, 1.01, -0.02, 1.04, 1.4), '#1d1008', 'opacity=".4"');
  o += P(perim(0, 1, 0, 1, 0.8), '#d6b476');
  o += P(perim(0.03, 0.97, 0.06, 0.94, 0.6), c.lg('rr', 0, 205, 0, 254, [[0, '#a24a38'], [0.5, '#86372c'], [1, '#6a2822']]));
  o += P(perim(0.08, 0.92, 0.15, 0.85, 0.5), '#d9bd82');
  o += P(perim(0.095, 0.905, 0.19, 0.81, 0.4), c.lg('rf', 0, 205, 0, 254, [[0, '#2f5d5a'], [0.5, '#27504f'], [1, '#1d3e44']]));
  for (i = 0; i < 18; i++) { var uq = 0.07 + 0.86 * i / 17, pa = Q(uq, 0.105), pb = Q(uq, 0.895), sz = (BRx - BLx) / 18 * 0.28; o += U(c, 'dm', pa[0], pa[1], 0, sz / 2.6 * 0.9, sz / 3.6 * 0.5, '#e8cf94') + U(c, 'dm', pb[0], pb[1], 0, sz / 2.6 * 1.2, sz / 3.6 * 0.75, '#e8cf94'); }
  for (i = 0; i < 6; i++) { var vq = 0.2 + 0.6 * i / 5, pl = Q(0.05, vq), pr = Q(0.95, vq), sz2 = 4 + vq * 3; o += U(c, 'dm', pl[0], pl[1], 0, sz2 / 2.6, sz2 / 3.6 * 1.1, '#e8cf94') + U(c, 'dm', pr[0], pr[1], 0, sz2 / 2.6, sz2 / 3.6 * 1.1, '#e8cf94'); }
  var med = [Q(0.5, 0.26), Q(0.76, 0.52), Q(0.5, 0.78), Q(0.24, 0.52)];
  function poly(a) { return 'M' + a.map(function (q) { return pt(q[0], q[1]); }).join('L') + 'Z'; }
  med = [Q(0.5, 0.2), Q(0.8, 0.52), Q(0.5, 0.84), Q(0.2, 0.52)];
  o += P(poly(med), '#c98f3c') + P(poly([Q(0.5, 0.27), Q(0.72, 0.52), Q(0.5, 0.77), Q(0.28, 0.52)]), '#8a3a2c') + P(poly([Q(0.5, 0.35), Q(0.62, 0.52), Q(0.5, 0.69), Q(0.38, 0.52)]), '#e3c27a') + P(poly([Q(0.5, 0.43), Q(0.55, 0.52), Q(0.5, 0.61), Q(0.45, 0.52)]), '#2f5d5a');
  for (i = 0; i < 12; i++) { var uu2 = 0.14 + 0.72 * r(), vv2 = 0.22 + 0.6 * r(), pq = Q(uu2, vv2); if (Math.abs(uu2 - 0.5) < 0.3 && Math.abs(vv2 - 0.52) < 0.3) continue; o += U(c, 'dm', pq[0], pq[1], 0, 0.9 + vv2, 0.55 + vv2 * 0.4, i % 2 ? '#d9a74a' : '#9ec2a4', 0.85); }
  var fr = ''; for (i = 0; i < 34; i++) { var qa = Q(i / 33, 1.0); fr += 'M' + pt(qa[0], qa[1]) + 'l' + pt((r() - 0.5) * 1.6, 3.2 + r()); }
  o += K(fr, '#e2c58a', 0.9, 0.9);
  /* weave texture */
  for (i = 0; i < 20; i++) { var q0 = Q(0.05 + r() * 0.9, 0.08 + r() * 0.84); o += K('M' + pt(q0[0], q0[1]) + 'l' + pt(5 + r() * 8, 0.3), '#fff0c8', 0.4, 0.2); }
  /* window light patch on floor + rug */
  var lp = '';
  lp += P(quad([404, 212], [492, 212], [520, 246], [420, 246]), '#fff0b8', 'opacity=".34"');
  lp += K('M452,212L466,246M404,229L506,229', '#8a5528', 3, 0.24);
  o += '<g filter="url(#' + u + 'w3)">' + lp + '</g>';

  /* ---------- armchair ---------- */
  var chx = 0;
  o += P(blob(268, 206, 76, 9, r, { n: 9 }), '#1a0e06', 'opacity=".42"') + P(blob(256, 207, 56, 5, r, { n: 8 }), '#120a04', 'opacity=".3"');
  /* legs */
  var legs = [[218, 200], [318, 200], [236, 203], [300, 203]];
  for (i = 0; i < legs.length; i++) o += P(sm([[legs[i][0] - 2.4, legs[i][1]], [legs[i][0] - 1.4, legs[i][1] + 4], [legs[i][0] - 2.2, legs[i][1] + 9], [legs[i][0] + 2.2, legs[i][1] + 9], [legs[i][0] + 1.4, legs[i][1] + 4], [legs[i][0] + 2.4, legs[i][1]]], true), i < 2 ? '#6a4220' : '#3e2512') + K('M' + pt(legs[i][0] + 1.4, legs[i][1] + 1) + 'L' + pt(legs[i][0] + 1.2, legs[i][1] + 8), '#e8b070', 0.6, 0.6);
  /* back */
  var backP = sm([[212, 200], [207, 162], [205, 136], [214, 117], [236, 108], [270, 105], [304, 108], [324, 117], [333, 136], [331, 162], [327, 200]], true);
  o += P(backP, c.lg('cb', 205, 0, 333, 0, [[0, '#45201f'], [0.4, '#7a352e'], [0.8, '#a84f3a'], [1, '#c96e4c']]));
  o += P(sm([[231, 176], [229, 142], [236, 124], [257, 117], [284, 117], [305, 124], [311, 142], [309, 176]], true), c.lg('ci', 0, 117, 0, 176, [[0, '#6a2e2a'], [1, '#52241f']]));
  o += K(sm([[212, 119], [236, 109], [270, 106], [304, 109], [326, 119]], false), '#f2a77a', 1.4, 0.75);
  o += K(sm([[322, 124], [331, 140], [330, 164]], false), '#ffc896', 1.1, 0.75);
  /* buttons and creases */
  var bpos = [[252, 135], [270, 135], [288, 135], [243, 152], [261, 152], [279, 152], [297, 152], [252, 168], [270, 168], [288, 168]];
  for (i = 0; i < bpos.length; i++) {
    var bp = bpos[i];
    for (j = 0; j < 4; j++) { var aa = j * 1.57 + 0.78; o += K('M' + pt(bp[0], bp[1]) + 'L' + pt(bp[0] + Math.cos(aa) * 9.5, bp[1] + Math.sin(aa) * 7.5), '#331411', 1, 0.28); }
    o += P(blob(bp[0] + 0.5, bp[1] + 0.8, 2.2, 1.9, r, { n: 5, irr: 0.04 }), '#2a0e0c', 'opacity=".5"') + P(blob(bp[0], bp[1], 1.7, 1.5, r, { n: 5, irr: 0.04 }), '#8a3a30') + P(blob(bp[0] - 0.4, bp[1] - 0.5, 0.6, 0.5, r, { n: 4, irr: 0.02 }), '#ffc9a0');
  }
  /* wings */
  o += P(sm([[207, 136], [214, 118], [230, 112], [241, 122], [241, 172], [238, 192], [214, 198], [208, 168]], true), c.lg('cwl', 205, 0, 242, 0, [[0, '#3e1b1b'], [0.55, '#6a2c28'], [1, '#9a4838']]));
  o += K(sm([[240, 123], [242, 150], [239, 190]], false), '#e68a62', 1.6, 0.8) + K(sm([[212, 120], [226, 113]], false), '#f0a07a', 1, 0.6);
  o += P(sm([[333, 136], [326, 118], [310, 112], [299, 122], [299, 172], [302, 192], [326, 198], [332, 168]], true), c.lg('cwr', 297, 0, 335, 0, [[0, '#5a2822'], [0.5, '#8a3e32'], [1, '#c4684a']]));
  o += K(sm([[300, 123], [298, 150], [301, 190]], false), '#2a0e0c', 1.6, 0.4) + K(sm([[330, 122], [334, 140], [332, 168]], false), '#ffc896', 1.2, 0.8);
  /* seat cushion */
  o += P(quad([227, 190], [313, 190], [321, 201], [219, 201]), c.lg('cs1', 0, 190, 0, 201, [[0, '#8a3a30'], [1, '#5a2420']]));
  o += P(sm([[237, 174], [303, 174], [314, 190], [226, 190]], true), c.lg('cs2', 226, 0, 314, 0, [[0, '#8a3c30'], [0.6, '#b0523c'], [1, '#d07a52']]));
  o += K('M227,190.5Q270,193 313,190.5', '#e69068', 1.2, 0.8) + K('M220,200.5Q270,203 320,200.5', '#2a0e0c', 1, 0.4);
  for (i = 0; i < 16; i++) { var nxx = 224 + i * 6.2; o += P(blob(nxx, 197.6, 0.9, 0.8, r, { n: 4, irr: 0.04 }), '#e8c46a') + P(blob(nxx - 0.2, 197.3, 0.35, 0.3, r, { n: 4, irr: 0.02 }), '#fff3c0'); }
  /* arm rolls */
  o += P(sm([[206, 190], [205, 172], [212, 162], [226, 163], [234, 174], [233, 192], [220, 199]], true), c.lg('cal', 205, 0, 235, 0, [[0, '#4a2220'], [0.6, '#7a362e'], [1, '#a64e3a']]));
  o += K(sm([[209, 176], [212, 169], [218, 170]], false), '#2a0e0c', 1.2, 0.4);
  o += K(sm([[208, 168], [214, 162], [228, 163]], false), '#f0a07c', 1.3, 0.75);
  o += P(sm([[334, 190], [335, 172], [328, 162], [314, 163], [306, 174], [307, 192], [320, 199]], true), c.lg('car', 305, 0, 336, 0, [[0, '#7a362e'], [0.6, '#b25a40'], [1, '#d97c58']]));
  o += K(sm([[332, 168], [326, 162], [313, 163]], false), '#ffd0a0', 1.4, 0.85);
  /* loose cushion with pattern */
  var cpts = [[247, 133], [266, 128], [286, 134], [290, 154], [284, 172], [262, 176], [246, 168], [242, 150]];
  o += P(sm(cpts, true), '#2a0e0c', 'opacity=".3" transform="translate(2,2.5)"');
  o += P(sm(cpts, true), c.lg('cu', 242, 128, 292, 176, [[0, '#d9a64a'], [0.55, '#ecc46c'], [1, '#c08a38']]));
  o += P(sm([[250, 138], [266, 134], [282, 139], [285, 154], [279, 168], [262, 171], [250, 164], [247, 151]], true), '#f2e0b0', 'opacity=".5"');
  for (j = 0; j < 4; j++) for (i = 0; i < 4; i++) o += U(c, 'dm', 252 + i * 8.6 + (j % 2) * 4, 142 + j * 8.4, 0, 0.9, 0.8, j % 2 ? '#2f5d5a' : '#a24a38', 0.9);
  o += K(sm(cpts.concat([cpts[0]]), false), '#8a5a1c', 0.9, 0.7) + K(sm([[250, 134], [266, 129], [285, 135]], false), '#fff0c0', 1.2, 0.7);
  /* knitted throw over the right arm */
  function Lx(yy) { return 317 + (yy - 163) * 0.12 + Math.sin(yy * 0.35) * 0.9; }
  function Rx(yy) { return 336 + (yy - 163) * 0.14 + Math.sin(yy * 0.3 + 1) * 1.1; }
  var tcols = ['#f0e0b4', '#d9a64a', '#b0523c', '#f0e0b4', '#7a9a8a', '#d9a64a', '#b0523c', '#f0e0b4'];
  var ty0 = 162, ty1 = 198, nb = tcols.length, stt = '';
  for (i = 0; i < nb; i++) {
    var ya0 = lerp(ty0, ty1, i / nb), ya1 = lerp(ty0, ty1, (i + 1) / nb) + 0.4;
    o += P('M' + pt(Lx(ya0), ya0) + 'L' + pt(Rx(ya0), ya0) + 'L' + pt(Rx(ya1), ya1) + 'L' + pt(Lx(ya1), ya1) + 'Z', tcols[i]);
    for (j = Lx(ya0) + 2; j < Rx(ya0) - 2; j += 4.2) stt += 'M' + pt(j, ya0 + 1) + 'l1.8,2.2l1.8,-2.2M' + pt(j + 2.1, ya0 + 4.2) + 'l1.8,2.2l1.8,-2.2';
  }
  o += K(stt, '#4a2a14', 0.45, 0.4);
  o += P('M' + pt(Lx(ty0), ty0) + 'L' + pt(Rx(ty0), ty0) + 'L' + pt(Rx(ty1), ty1) + 'L' + pt(Lx(ty1), ty1) + 'Z', c.lg('tsh', 306, 0, 340, 0, [[0, '#2a0e0c', 0.32], [0.5, '#2a0e0c', 0], [1, '#ffe8b0', 0.22]]));
  var tas = ''; for (i = 0; i < 9; i++) tas += 'M' + pt(Lx(ty1) + 1 + i * 3.4, ty1) + 'q' + pt((r() - 0.5) * 2, 4 + r() * 2);
  o += K(tas, '#e8cf94', 1, 0.95);
  o += K('M' + pt(Lx(ty0), ty0) + 'Q' + pt(322, ty0 - 4) + ' ' + pt(Rx(ty0), ty0), '#fff0c0', 1.2, 0.8);
  

  /* ---------- side table with lamp ---------- */
  o += P(blob(396, 214, 38, 5, r, { n: 8 }), '#1a0e06', 'opacity=".38"') + P(blob(374, 215, 22, 3.2, r, { n: 7 }), '#120a04', 'opacity=".35"');
  var tl = [[372, 168], [378, 192], [370, 213]], tm = [[396, 170], [396, 192], [396, 212]], tr = [[420, 168], [414, 192], [422, 213]];
  o += K(sm(tl, false), '#5a3618', 4.2, 1) + K(sm(tr, false), '#7a4d26', 4.2, 1) + K(sm(tm, false), '#4a2c14', 3.6, 1) + K(sm([[373.2, 170], [379.2, 192], [371.5, 211]], false), '#e0a460', 0.7, 0.6) + K(sm([[421.2, 170], [415.2, 192], [423, 211]], false), '#f6c488', 0.8, 0.8);
  o += P(sm([[374, 190], [396, 194], [418, 190], [416, 194], [396, 198], [376, 194]], true), '#6a4220') + K(sm([[374, 190], [396, 194], [418, 190]], false), '#f0b878', 0.8, 0.7);
  o += P(sm([[364, 165], [378, 169], [396, 170.5], [414, 169], [428, 165], [430, 168.5], [414, 173.5], [396, 175], [378, 173.5], [362, 168.5]], true), c.lg('tt', 362, 0, 430, 0, [[0, '#6e4220'], [0.55, '#b27a40'], [1, '#e8b068']]));
  o += P(sm([[364, 163], [378, 159.5], [396, 158.5], [414, 159.5], [428, 163], [414, 167], [396, 168.5], [378, 167], [364, 164]], true), c.lg('tp', 362, 0, 430, 0, [[0, '#9a6430'], [0.5, '#e0a864'], [1, '#ffdca0']]));
  o += K('M368,164Q396,171 426,163', '#fff0c0', 0.8, 0.5) + K('M372,163Q392,160 410,162', '#6a3c18', 0.5, 0.4);
  /* open book */
  var bk = 'M368,163C374,158.5 381,158.5 388,162L388,166C381,163 374,163 368,166Z';
  o += P(blob(378, 166.6, 14, 2.4, r, { n: 6 }), '#1a0e06', 'opacity=".35"');
  o += P('M366,164.5C374,160 382,160 390,164.5L390,167.4C382,164 374,164 366,167.4Z', '#5a2420');
  o += P('M367.6,163.4C373,159.2 381,159.4 388,162.8C388.6,164 388.2,164.8 387.4,164.8C381,161.8 374,161.6 368,165.2C367.4,164.8 367.2,164.1 367.6,163.4Z', '#f6e6bc');
  o += P('M368.2,165C374,161.8 381,162 387.4,165C387,166 386.4,166.2 385.6,166C381,164 374,164 369,166.2C368.4,166 368,165.6 368.2,165Z', '#e8d29c');
  o += K('M370,163.4C374,161 379,161 383,162.4M371,164.4C375,162.4 380,162.4 385,164', '#a08858', 0.4, 0.6) + K('M378,160.8Q379,163 378.4,165', '#8a6c40', 0.6, 0.5) + K('M386,163Q392,164 392,168', '#b0523c', 0.8, 0.9);
  /* lamp */
  var LX = 404;
  o += P(sm([[LX - 7, 159], [LX - 11, 152], [LX - 9, 144], [LX - 3, 140], [LX + 3, 140], [LX + 9, 144], [LX + 11, 152], [LX + 7, 159]], true), c.lg('lb', LX - 11, 0, LX + 11, 0, [[0, '#14403f'], [0.45, '#2f6a66'], [0.8, '#4f9a8e'], [1, '#84c2b0']]));
  o += K(sm([[LX + 5, 145], [LX + 8, 150], [LX + 6, 156]], false), '#d8f6e8', 1, 0.8) + K(sm([[LX - 8, 150], [LX, 146], [LX + 8, 150]], false), '#e8c46a', 0.7, 0.8) + K(sm([[LX - 8.5, 153], [LX, 156.5], [LX + 8.5, 153]], false), '#e8c46a', 0.7, 0.8);
  o += P(sm([[LX - 1.8, 141], [LX - 1.4, 128], [LX + 1.4, 128], [LX + 1.8, 141]], true), '#b88a3a') + K('M' + pt(LX + 0.9, 140) + 'L' + pt(LX + 0.8, 128), '#fff0b0', 0.6, 0.8);
  o += glow(c, 'lg1', LX, 118, 70, '#ffe08a', 0.75);
  var SH = [[LX - 8, 108], [LX + 8, 108], [LX + 19, 132], [LX - 19, 132]];
  o += P(sm([[LX - 8.5, 108.5], [LX, 106.6], [LX + 8.5, 108.5], [LX + 20, 133], [LX, 135], [LX - 20, 133]], true), c.lg('ls', LX - 20, 0, LX + 20, 0, [[0, '#e8a040'], [0.3, '#fbd070'], [0.5, '#fff0b0'], [0.72, '#fbd070'], [1, '#e29a3a']]));
  o += P(sm([[LX - 6, 111], [LX + 6, 111], [LX + 12, 126], [LX - 12, 126]], true), '#fffbe0', 'opacity=".55"');
  for (i = 0; i < 7; i++) o += K('M' + pt(LX - 6 + i * 2, 109) + 'L' + pt(LX - 16 + i * 5.4, 133), '#c07a24', 0.45, 0.35);
  o += K(sm([[LX - 8.5, 108.4], [LX, 106.4], [LX + 8.5, 108.4]], false), '#b0701e', 1.4, 0.9) + K(sm([[LX - 20, 133], [LX, 135.4], [LX + 20, 133]], false), '#a8641a', 1.5, 0.9);
  o += P(sm([[LX - 12, 134.4], [LX, 137], [LX + 12, 134.4], [LX + 4, 139], [LX - 4, 139]], true), '#fff3b8', 'opacity=".75"');
  o += P(sm([[LX - 3, 105.4], [LX, 103.4], [LX + 3, 105.4]], true), '#b88a3a');
  o += glow(c, 'lg2', LX, 134, 46, '#fff6c0', 0.5);
  /* lamp shadow cast on the table and chair-side wall glow */
  o += P(blob(LX - 24, 166, 18, 1.8, r, { n: 6 }), '#3a1f0c', 'opacity=".35"');
  /* dust motes in the shaft */
  for (i = 0; i < 46; i++) {
    var tm2 = 0.05 + r() * 0.9, lx = lerp(280, 392, tm2), rx = lerp(344, 480, tm2), my = lerp(44, 208, tm2), mx = lerp(lx, rx, r());
    if (i % 9 === 0) o += U(c, 'st', mx, my, 0, 0.2 + r() * 0.2, null, '#fffbe0', 0.9);
    else o += P(blob(mx, my, 0.5 + r() * 1.1, 0.5 + r() * 1.1, r, { n: 5, irr: 0.05 }), '#fff6d0', 'opacity="' + F2(0.35 + r() * 0.55) + '"');
  }

  /* ---------- foreground: book stacks ---------- */
  o += P(blob(66, 248, 56, 6, r, { n: 8 }), '#140a04', 'opacity=".5"');
  var sy = 250, stk = [[22, 70, 9, '#7a2e2a'], [30, 58, 8, '#2f5d62'], [20, 66, 8, '#c08a3a'], [28, 52, 7, '#4b3a63'], [24, 60, 7, '#933c30']];
  for (i = 0; i < stk.length; i++) { o += lying(c, stk[i][0] + (i % 2) * 2, sy, stk[i][1], stk[i][2], stk[i][3], 9, 6, '#ffd9a0'); sy -= stk[i][2] + 1; }
  o += K('M42,206L38,226', '#8a6a2a', 0.8, 0.6) + P(sm([[44, 196], [62, 190], [80, 196], [62, 200]], true), '#e0c890', 'opacity=".0"');
  sy = 250; var stk2 = [[560, 62, 9, '#6b4226'], [566, 50, 8, '#8c5a7a'], [558, 56, 7, '#2e4a3a']];
  o += P(blob(594, 249, 50, 5, r, { n: 8 }), '#140a04', 'opacity=".5"');
  for (i = 0; i < stk2.length; i++) { o += lying(c, stk2[i][0] + (i % 2) * 3, sy, stk2[i][1], stk2[i][2], stk2[i][3], 9, 6, '#ffd9a0'); sy -= stk2[i][2] + 1; }
  /* lamp-lit atmosphere over everything + vignette */
  o += glow(c, 'lg3', 404, 130, 180, '#ffcf70', 0.28);
  o += glow(c, 'lg4', 400, 215, 120, '#ffc060', 0.22);
  o += P('M-10,-10L650,-10L650,270L-10,270Z', c.og('vg', 0.5, 0.5, 0.75, [[0, '#2a1608', 0], [0.6, '#2a1608', 0.04], [1, '#1a0d05', 0.5]]));
  var fil = blurF(u + 'w1', 1.6) + blurF(u + 'w2', 3.4) + blurF(u + 'w3', 1.6);
  return wrap(c, o, fil);
}

/* ===================== SCENE 16 : SUPPER BY THE FIRE ===================== */
function tongue(cx, by, h, w, sw) {
  /* soft licking flame: round belly at the base, S-curved sides, a tip that bends with the sway (no zigzag) */
  var tx = cx + sw * 1.6, ty = by - h, k = sw >= 0 ? 1 : -1;
  return 'M' + pt(cx - w, by) +
    'C' + pt(cx - w * 1.25, by - h * 0.3) + ' ' + pt(cx - w * 0.2 + sw * 0.4, by - h * 0.52) + ' ' + pt(cx - w * 0.28 + sw * 0.9, by - h * 0.72) +
    'C' + pt(cx - w * 0.36 + sw * 1.3, by - h * 0.86) + ' ' + pt(tx - k * w * 0.35, ty + h * 0.06) + ' ' + pt(tx, ty) +
    'C' + pt(tx + k * w * 0.1, ty + h * 0.16) + ' ' + pt(cx + w * 0.62 + sw * 1.1, by - h * 0.62) + ' ' + pt(cx + w * 0.7 + sw * 0.5, by - h * 0.42) +
    'C' + pt(cx + w * 0.85 + sw * 0.2, by - h * 0.26) + ' ' + pt(cx + w * 1.22, by - h * 0.14) + ' ' + pt(cx + w, by) +
    'C' + pt(cx + w * 0.6, by + w * 0.42) + ' ' + pt(cx - w * 0.6, by + w * 0.42) + ' ' + pt(cx - w, by) + 'Z';
}
function steam(r, x, y, h, w) {
  var L = [], R = [], n = 6, i;
  for (i = 0; i <= n; i++) { var t = i / n, cx = x + Math.sin(t * 5 + x) * w * (0.5 + t), wd = w * (0.35 + t * 0.8) * (1 - t * 0.3); L.push([cx - wd * 0.5, y - t * h]); R.push([cx + wd * 0.5, y - t * h]); }
  return sm(L) + cont(sm(R.reverse())) + 'Z';
}
function s16(u) {
  var c = Ctx(u, 1601), r = c.r, o = '', i, j, k;
  var FX = 320, FY = 196;
  c.defs.push('<path id="' + u + 'st" d="' + place(STAR, 0, 0, 0, 10) + '"/>');
  c.defs.push('<path id="' + u + 'dm" d="' + place(DIA, 0, 0, 0, 2.6, 3.6) + '"/>');
  /* back wall + beam */
  o += '<rect width="640" height="256" fill="' + c.lg('bw', 0, 0, 0, 256, [[0, '#271a2c'], [0.35, '#44293a'], [0.7, '#6a3a38'], [1, '#4a2a34']]) + '"/>';
  for (i = 0; i < 14; i++) o += P(blob(r() * 640, 24 + r() * 170, 30 + r() * 50, 12 + r() * 20, r, { n: 7 }), i % 2 ? '#6a4254' : '#2a1a2a', 'opacity="' + F2(0.1 + r() * 0.12) + '"');
  o += glow(c, 'wf', FX, 150, 270, '#ff8a3a', 0.85);
  o += glow(c, 'wf2', FX, 170, 120, '#ffb860', 0.45);
  /* window (cool dusk, left) */
  o += P('M54,138L54,70C54,50 70,40 92,40C114,40 130,50 130,70L130,138Z', '#2a1a14');
  o += P('M60,134L60,70C60,54 72,46 92,46C112,46 124,54 124,70L124,134Z', c.lg('wd', 0, 46, 0, 134, [[0, '#2e3a78'], [0.4, '#6a5a98'], [0.7, '#d28a78'], [1, '#f0b06a']]));
  var wo = P(blob(80, 124, 30, 10, r, { n: 7 }), '#2a2a4a', 'opacity=".9"') + P(blob(108, 126, 26, 12, r, { n: 7 }), '#33305a', 'opacity=".9"') + P('M60,134L60,118C80,110 100,120 124,114L124,134Z', '#2a2848');
  for (i = 0; i < 6; i++) wo += P(blob(66 + r() * 52, 52 + r() * 40, 1 + r() * 0.8, 1 + r() * 0.8, r, { n: 4, irr: 0.04 }), '#ffffff', 'opacity="' + F2(0.4 + r() * 0.4) + '"');
  wo += P(blob(106, 76, 9, 8, r, { n: 7, irr: 0.04 }), '#f6e6c0', 'opacity=".85"') + P(blob(109, 74, 7, 7, r, { n: 7, irr: 0.04 }), '#4a4a88', 'opacity=".85"');
  o += '<g filter="url(#' + u + 'f1)">' + wo + '</g>';
  o += K('M92,46L92,134M60,86L124,86', '#2a1a14', 2.4, 0.95) + K('M60,134L124,134', '#8a5a40', 1.2, 0.8) + P('M52,136L132,136L130,141L54,141Z', '#4a2e22') + K('M52,136.4L132,136.4', '#c88a5a', 0.8, 0.6);
  o += K('M54,70C54,50 70,40 92,40', '#8a6a8a', 1, 0.5);
  o += P(blob(92, 148, 40, 3, r, { n: 7 }), '#8aa0e0', 'opacity=".16"');
  /* shelf with jars and a hanging copper pot on the right wall */
  o += P('M478,118L590,116L592,122L480,124Z', c.lg('sf', 0, 116, 0, 124, [[0, '#8a5236'], [1, '#3a2024']])) + K('M479,118.4L590,116.4', '#ff9a58', 1, 0.6);
  o += P('M486,150L596,148L598,154L488,156Z', c.lg('sf2', 0, 148, 0, 156, [[0, '#7a4630'], [1, '#34202a']])) + K('M487,150.4L596,148.4', '#ff9a58', 1, 0.5);
  var jr2 = [[498, 116, 16, 22, '#3e6a66'], [520, 116, 12, 16, '#a8602a'], [546, 116, 18, 26, '#5a4a7a'], [574, 116, 13, 18, '#6a7a3a'], [504, 148, 18, 20, '#a8402e'], [534, 148, 12, 14, '#c8a050'], [568, 148, 16, 22, '#3e6a66']];
  function jar2(x, y, w, h, col) { return P(sm([[x - w * 0.4, y - h], [x + w * 0.4, y - h], [x + w * 0.5, y - h * 0.7], [x + w * 0.55, y - h * 0.3], [x + w * 0.4, y], [x - w * 0.4, y], [x - w * 0.55, y - h * 0.3], [x - w * 0.5, y - h * 0.7]], true), c.lg('j2' + Math.round(x + y), x - w / 2, 0, x + w / 2, 0, [[0, mix(col, '#1a0f14', 0.55)], [0.6, mix(col, '#1a0f14', 0.35)], [1, mix(col, '#ffa860', 0.35)]])) + K('M' + pt(x + w * 0.45, y - h * 0.8) + 'L' + pt(x + w * 0.5, y - h * 0.25), '#ffb070', 0.8, 0.6) + P(sm([[x - w * 0.45, y - h - 2.4], [x + w * 0.45, y - h - 2.4], [x + w * 0.4, y - h], [x - w * 0.4, y - h]], true), '#6a4228'); }
  for (i = 0; i < jr2.length; i++) o += jar2(jr2[i][0], jr2[i][1], jr2[i][2], jr2[i][3], jr2[i][4]);
  o += K('M520,22L520,52', '#2a1818', 1.4, 0.9);
  o += P(sm([[500, 62], [508, 56], [532, 56], [540, 62], [538, 78], [530, 86], [510, 86], [502, 78]], true), c.lg('cp', 500, 0, 540, 0, [[0, '#6a3020'], [0.5, '#c8683a'], [1, '#ffb878']])) + K(sm([[500, 62], [520, 58], [540, 62]], false), '#ffd89a', 1.4, 0.85) + K('M536,66Q538,74 533,82', '#fff0c0', 1, 0.6) + K('M502,64Q494,66 496,74', '#6a3020', 2, 0.9);
  /* ceiling beam */
  o += P('M-10,-6L650,-6L650,20L-10,22Z', c.lg('bm', 0, -6, 0, 22, [[0, '#1a0f0e'], [0.6, '#3e2420'], [1, '#6a3a2a']]));
  for (i = 0; i < 14; i++) { var bx = r() * 640; o += K('M' + pt(bx, 2 + r() * 16) + 'q' + pt(10 + r() * 14, (r() - 0.5) * 2) + ' ' + pt(20 + r() * 26, (r() - 0.5) * 3), '#120908', 0.6, 0.4); }
  o += K('M-10,22L650,20', '#e08a4c', 1.2, 0.5);
  /* herbs hanging */
  var hbs = [[268, 24, 30], [296, 24, 38], [326, 24, 33], [354, 24, 40], [382, 24, 28]], hc = ['#6a7a48', '#8a9a5e', '#4e6040'];
  for (i = 0; i < hbs.length; i++) {
    var hb = hbs[i], hh = hb[2], lv = ['', '', ''], stm2 = '', ty = hb[1] + 9;
    o += P(blob(hb[0], hb[1], 1.8, 1.8, r, { n: 5 }), '#8a6a4a') + K('M' + pt(hb[0], hb[1]) + 'L' + pt(hb[0], ty), '#d8b878', 0.8, 0.9);
    for (j = 0; j < 6; j++) {
      var sa = (j - 2.5) * 0.17, ex = hb[0] + Math.sin(sa) * hh, ey = ty + Math.cos(sa) * hh * 0.96;
      stm2 += 'M' + pt(hb[0], ty) + 'L' + pt(ex, ey);
      for (k = 1; k <= 4; k++) {
        var tq = 0.2 + k * 0.2, lx = lerp(hb[0], ex, tq), ly = lerp(ty, ey, tq), sg = k % 2 ? 1 : -1, la = Math.atan2(ey - ty, ex - hb[0]) + sg * 0.75, ll = 4.4 + r() * 3, mxx = lx + Math.cos(la) * ll * 0.5, myy = ly + Math.sin(la) * ll * 0.5, nx2 = -Math.sin(la) * 1.5, ny2 = Math.cos(la) * 1.5;
        lv[(j + k) % 3] += 'M' + pt(lx, ly) + 'Q' + pt(mxx + nx2, myy + ny2) + ' ' + pt(lx + Math.cos(la) * ll, ly + Math.sin(la) * ll) + 'Q' + pt(mxx - nx2, myy - ny2) + ' ' + pt(lx, ly);
      }
      if (j % 3 === 1) o += P(blob(ex, ey + 1, 1.9, 1.9, r, { n: 5 }), j === 1 ? '#e8a8a0' : '#e8c870');
    }
    o += K(stm2, '#5a5a36', 0.8, 0.9) + P(lv[0], hc[0]) + P(lv[1], hc[1]) + P(lv[2], hc[2]);
    o += K('M' + pt(hb[0] + 4, ty + 6) + 'Q' + pt(hb[0] + 6, ty + hh * 0.6) + ' ' + pt(hb[0] + 4, ty + hh - 2), '#ffb868', 0.7, 0.55);
    o += K('M' + pt(hb[0] - 3, ty + 1) + 'L' + pt(hb[0] + 3, ty + 2.4) + 'M' + pt(hb[0] - 3, ty + 2.6) + 'L' + pt(hb[0] + 3, ty + 4), '#e8d4a0', 1.1, 0.95);
  }
  /* ---- stone surround ---- */
  var CX = 320, CY = 130, RR = 58;
  function inOpen(x, y) { if (x < CX - RR || x > CX + RR) return false; if (y >= CY) return true; var dx = x - CX, dy = y - CY; return dx * dx + dy * dy < RR * RR; }
  o += P('M206,200L206,76L434,76L434,200Z', '#1c0f14');
  var stones = '', hi = '';
  var rows = 10, ry0 = 78, rh = (200 - ry0) / rows;
  for (k = 0; k < rows; k++) {
    var yy = ry0 + k * rh, xx = 208 + (k % 2) * 9 - 14;
    while (xx < 432) {
      var sw = 19 + r() * 22, cx2 = xx + sw / 2, cy2 = yy + rh / 2;
      if (cx2 > 436) break;
      var dist = Math.sqrt((cx2 - FX) * (cx2 - FX) + (cy2 - FY) * (cy2 - FY) * 1.3), tt = clamp(dist / 215 + (200 - cy2) / 520, 0, 1);
      var warm = mix('#ffa660', '#e07a40', tt * 0.6), cool = mix('#7a4852', '#42263a', r()), col3 = mix(warm, cool, Math.pow(tt, 0.85));
      col3 = mix(col3, r() < 0.5 ? '#ffc080' : '#5a4860', 0.22 * r());
      var x0s = Math.max(xx + 1, 207), x1s = Math.min(xx + sw - 1, 433);
      if (x1s - x0s > 3 && !(inOpen(x0s, cy2) && inOpen(x1s, cy2) && inOpen(cx2, yy + 2))) {
        stones += P(sm([[x0s + 1, yy + 1.5 + r()], [x1s - 1, yy + 1.5 + r()], [x1s + 0.3, yy + rh - 1.2], [lerp(x0s, x1s, 0.5), yy + rh - 0.4 - r() * 0.6], [x0s - 0.3, yy + rh - 1.2]], true), col3);
        if (tt < 0.55) hi += K('M' + pt(x0s + 2, yy + rh - 1.6) + 'Q' + pt(lerp(x0s, x1s, 0.5), yy + rh - 0.4) + ' ' + pt(x1s - 2, yy + rh - 1.6), '#ffc27a', 0.8, 0.55 * (1 - tt));
        if (r() < 0.15) hi += K('M' + pt(x0s + 3 + r() * 6, cy2 - 2 + r() * 3) + 'l' + pt(3 + r() * 4, r() - 0.5), mix(col3, '#1a0f14', 0.45), 0.5, 0.5);
      }
      xx += sw;
    }
  }
  o += stones + hi;
  /* mantel */
  o += P(sm([[196, 79], [206, 62], [434, 62], [446, 79], [434, 81], [206, 81]], true), c.lg('mt', 0, 62, 0, 81, [[0, '#6a3a2a'], [0.55, '#4a2a22'], [1, '#2a1818']]));
  o += K('M198,79L444,79', '#ff9a50', 1.4, 0.8) + K('M208,63.4L432,63.4', '#d08a60', 0.8, 0.55);
  for (i = 0; i < 7; i++) { var mx2 = 210 + r() * 220; o += K('M' + pt(mx2, 66 + r() * 10) + 'q' + pt(10 + r() * 10, (r() - 0.5) * 1.5) + ' ' + pt(20 + r() * 12, (r() - 0.5) * 2), '#1c0f10', 0.5, 0.5); }
  /* mantel items: jars and a small clock-like bowl, back-lit */
  function jar(x, y, w, h, col) { return P(sm([[x - w * 0.4, y - h], [x + w * 0.4, y - h], [x + w * 0.5, y - h * 0.7], [x + w * 0.55, y - h * 0.3], [x + w * 0.4, y], [x - w * 0.4, y], [x - w * 0.55, y - h * 0.3], [x - w * 0.5, y - h * 0.7]], true), c.lg('jr' + Math.round(x), x - w / 2, 0, x + w / 2, 0, [[0, mix(col, '#1a0f14', 0.5)], [0.6, mix(col, '#1a0f14', 0.25)], [1, mix(col, '#ffa860', 0.5)]])) + K('M' + pt(x + w * 0.45, y - h * 0.8) + 'L' + pt(x + w * 0.5, y - h * 0.25), '#ffc27a', 0.9, 0.8) + P(sm([[x - w * 0.45, y - h - 2.4], [x + w * 0.45, y - h - 2.4], [x + w * 0.4, y - h], [x - w * 0.4, y - h]], true), '#8a5a3a'); }
  o += jar(232, 62, 15, 20, '#3e6a66') + jar(250, 62, 11, 15, '#a8602a') + jar(412, 62, 14, 18, '#5a4a7a') + jar(396, 62, 10, 13, '#6a7a3a');
  o += P(sm([[222, 62], [226, 52], [232, 62]], false) + 'Z', '#2a1818', 'opacity=".0"');
  /* arch ring stones */
  var arc = '';
  for (i = 0; i < 9; i++) {
    var a1 = Math.PI + i * Math.PI / 9 - 0.006, a2 = Math.PI + (i + 1) * Math.PI / 9 + 0.006, r1 = RR - 1, r2 = RR + 15 + r() * 3;
    var pa = [[CX + Math.cos(a1) * r1, CY + Math.sin(a1) * r1], [CX + Math.cos(a1) * r2, CY + Math.sin(a1) * r2], [CX + Math.cos((a1 + a2) / 2) * (r2 + 1), CY + Math.sin((a1 + a2) / 2) * (r2 + 1)], [CX + Math.cos(a2) * r2, CY + Math.sin(a2) * r2], [CX + Math.cos(a2) * r1, CY + Math.sin(a2) * r1]];
    var tt2 = Math.abs(i - 4) / 4;
    o += P(sm(pa, true), mix('#ffa05a', '#8a5a62', tt2 * 0.75 + r() * 0.12));
    arc += K('M' + pt(pa[4][0], pa[4][1]) + 'Q' + pt(CX + Math.cos((a1 + a2) / 2) * (r1 - 0.4), CY + Math.sin((a1 + a2) / 2) * (r1 - 0.4)) + ' ' + pt(pa[0][0], pa[0][1]), '#ffc88a', 1.1, 0.65 - tt2 * 0.3);
  }
  o += arc + K('M' + pt(CX - RR - 1, CY) + 'A' + (RR + 1) + ',' + (RR + 1) + ' 0 0 1 ' + pt(CX + RR + 1, CY), '#ffb060', 2.6, 0.55);
  o += eglow(c, 'sot', 320, 74, 78, 34, '#0a0406', 0.62);
  /* the opening (soot-dark with firelight) */
  var OPEN = 'M262,202L262,130C262,98 288,72 320,72C352,72 378,98 378,130L378,202Z';
  o += P(OPEN, c.rg('op', FX, 188, 120, [[0, '#ffa040'], [0.3, '#c8501e'], [0.65, '#5a2018'], [1, '#1c0c12']]));
  for (i = 0; i < 14; i++) { var sx = 266 + r() * 106, sy2 = 92 + r() * 90, sw2 = 8 + r() * 12; o += K('M' + pt(sx, sy2) + 'q' + pt(sw2 / 2, (r() - 0.5) * 3) + ' ' + pt(sw2, (r() - 0.5) * 2), '#1a0a0e', 0.7 + r() * 0.5, 0.4); }
  for (i = 0; i < 5; i++) o += P(blob(280 + r() * 80, 100 + r() * 60, 7 + r() * 7, 3 + r() * 3, r, { n: 6 }), '#12060a', 'opacity=".22"');
  /* fire back glow */
  var fb = glow(c, 'fg0', FX, 165, 135, '#ff9a30', 0.9);
  o += fb;
  /* logs */
  function logP(x0, y0, x1, y1, th, grad) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy), nx = -dy / L, ny = dx / L, T = [], B = [], n = 6, t;
    for (t = 0; t <= n; t++) { var q = t / n, px = x0 + dx * q, py = y0 + dy * q, w = th * (0.5 + (r() - 0.5) * 0.12); T.push([px - nx * w, py - ny * w]); B.push([px + nx * w, py + ny * w]); }
    return P(sm(T) + cont(sm(B.reverse())) + 'Z', grad);
  }
  var lgr = c.lg('lgs', 0, 180, 0, 204, [[0, '#4a2a22'], [0.5, '#2a1612'], [1, '#150a0a']]);
  o += logP(268, 202, 346, 184, 13, lgr) + K('M270,196L344,178', '#ff7a2a', 1.3, 0.8) + K('M274,200L338,186', '#ffd070', 0.7, 0.5);
  o += logP(374, 203, 290, 188, 12, c.lg('lgs2', 0, 180, 0, 204, [[0, '#552f25'], [0.5, '#2f1a14'], [1, '#150a0a']])) + K('M372,196L292,182', '#ffb050', 1.1, 0.7);
  o += logP(296, 199, 352, 194, 7, lgr) + K('M298,196L350,191', '#ff9040', 1, 0.7);
  var bk = ''; for (i = 0; i < 9; i++) { var bt = r(), bxx = lerp(272, 344, bt), byy = lerp(198, 185, bt) + (r() - 0.5) * 8; bk += 'M' + pt(bxx, byy) + 'l' + pt(3 + r() * 5, -1 - r() * 1.4); } o += K(bk, '#0c0505', 0.8, 0.7);
  var bk2 = ''; for (i = 0; i < 7; i++) { var bt2 = r(), bxx2 = lerp(372, 294, bt2), byy2 = lerp(199, 188, bt2) + (r() - 0.5) * 7; bk2 += 'M' + pt(bxx2, byy2) + 'l' + pt(-3 - r() * 5, -1 - r() * 1.4); } o += K(bk2, '#0c0505', 0.8, 0.7);
  o += glow(c, 'lc1', 268, 203, 15, '#ff8a30', 0.8) + glow(c, 'lc2', 374, 203, 14, '#ff8a30', 0.8);
  o += P(blob(268, 203, 6, 6.4, r, { n: 7 }), '#6a3a28') + P(blob(268, 203, 4.2, 4.6, r, { n: 7 }), '#ff9a40') + P(blob(268, 203, 2.6, 2.8, r, { n: 7 }), '#ffd080') + K('M265,201Q268,199 271,202', '#b04a1c', 0.6, 0.8);
  o += P(blob(374, 203, 5.6, 6, r, { n: 7 }), '#6a3a28') + P(blob(374, 203, 3.8, 4.2, r, { n: 7 }), '#ff9a40') + P(blob(374, 203, 2.2, 2.4, r, { n: 7 }), '#ffd080') + K('M371,201Q374,199 377,202', '#b04a1c', 0.6, 0.8);
  for (i = 0; i < 12; i++) o += K('M' + pt(270 + r() * 100, 190 + r() * 10) + 'l' + pt(2 + r() * 5, (r() - 0.5) * 2), '#ff8a30', 0.7, 0.5 + r() * 0.4);
  /* ember bed and ash */
  o += P(sm([[256, 202], [282, 196], [320, 194], [358, 196], [384, 202], [370, 207], [320, 208], [270, 207]], true), c.lg('eb', 0, 194, 0, 208, [[0, '#ff9a30'], [0.4, '#c8401c'], [1, '#2a1210']]));
  for (i = 0; i < 16; i++) { var ex = 262 + r() * 116, ey = 197 + r() * 8; o += P(blob(ex, ey, 1 + r() * 2, 0.8 + r() * 1.2, r, { n: 5, irr: 0.2 }), r() < 0.55 ? '#ffc060' : '#ff6a22', 'opacity="' + F2(0.6 + r() * 0.4) + '"'); }
  for (i = 0; i < 8; i++) o += P(blob(268 + r() * 104, 202 + r() * 4, 3 + r() * 3, 1.4, r, { n: 6 }), '#5a4a50', 'opacity=".45"');
  /* flames */
  var fg = '';
  var ol = [[294, 72, 15, -7], [346, 76, 15, 8], [304, 96, 16, 5], [336, 90, 16, -5], [320, 122, 19, 6], [281, 44, 10, -5], [359, 48, 10, 6]];
  var og = c.lg('fo', 0, 100, 0, 200, [[0, '#ff7a22'], [0.45, '#e8481e'], [1, '#a8241c']]), mg = c.lg('fm', 0, 110, 0, 200, [[0, '#ffc040'], [0.5, '#ff8a22'], [1, '#e8501e']]), ig = c.lg('fi', 0, 130, 0, 200, [[0, '#fff0a0'], [0.5, '#ffd048'], [1, '#ff9a28']]), cg = c.lg('fc', 0, 160, 0, 200, [[0, '#fffbe8'], [1, '#ffe888']]);
  for (i = 0; i < ol.length; i++) fg += P(tongue(ol[i][0], 198, ol[i][1], ol[i][2], ol[i][3]), og);
  o += '<g filter="url(#' + u + 'f2)">' + fg + '</g>';
  for (i = 0; i < ol.length; i++) o += P(tongue(ol[i][0] + 0.6, 198, ol[i][1] * 0.98, ol[i][2] * 0.92, ol[i][3]), og);
  for (i = 0; i < ol.length; i++) o += P(tongue(ol[i][0] + 0.4, 198, ol[i][1] * 0.76, ol[i][2] * 0.68, ol[i][3] * 0.8), mg);
  for (i = 2; i < 5; i++) o += P(tongue(ol[i][0] + 0.2, 198, ol[i][1] * 0.5, ol[i][2] * 0.44, ol[i][3] * 0.5), ig);
  for (i = 0; i < 3; i++) o += P(tongue(310 + i * 10, 198, 22 + i % 2 * 14, 6.5, (i - 1) * 2), cg);
  for (i = 0; i < 3; i++) { var wx = 306 + i * 13 + r() * 6, wy = 84 + r() * 14; o += P(tongue(wx, wy, 5 + r() * 3, 1.3 + r() * 0.6, (r() - 0.5) * 2.4), i % 2 ? '#ff9a30' : '#ffb840', 'opacity=".75"'); }
  for (i = 0; i < 6; i++) { var tx = 296 + r() * 48, tyy = 198 - r() * 60; o += K('M' + pt(tx, tyy) + 'q' + pt(1 + r() * 2, -6 - r() * 6) + ' ' + pt((r() - 0.5) * 3, -10 - r() * 10), '#fff2b0', 0.8, 0.35); }
  /* sparks */
  for (i = 0; i < 14; i++) {
    var spx = 286 + r() * 68, spy = 96 + r() * 80, ss = 0.14 + r() * 0.2;
    o += K('M' + pt(spx, spy) + 'l' + pt((r() - 0.5) * 3, 5 + r() * 8), '#ff9a30', 0.5, 0.35);
    o += U(c, 'st', spx, spy, 0, ss, null, r() < 0.5 ? '#ffe090' : '#ffb040', 0.95);
  }
  /* soot glow edge at the arch */
  o += glow(c, 'fg1', FX, 150, 110, '#ffc060', 0.4);
  /* hearth slab */
  o += P(sm([[196, 202], [320, 200], [444, 202], [452, 214], [320, 218], [188, 214]], true), c.lg('hs', 0, 200, 0, 218, [[0, '#f09a58'], [0.4, '#a85a3a'], [1, '#4a2a38']]));
  o += K('M196,202.4Q320,198.6 444,202.4', '#ffd090', 1.4, 0.8) + K('M190,214.4Q320,218.6 450,214.4', '#2a1420', 1, 0.6);
  for (i = 0; i < 7; i++) o += K('M' + pt(214 + i * 34 + r() * 6, 202.6) + 'L' + pt(210 + i * 36, 214), '#3a1c24', 0.8, 0.55);
  /* floor */
  var fl = P('M-10,212L650,212L650,262L-10,262Z', c.lg('fl', 0, 212, 0, 262, [[0, '#6a3a30'], [0.5, '#4a2a30'], [1, '#2a1a28']]));
  var xs = []; for (i = 0; i < 20; i++) xs.push(-270 + i * 58);
  for (i = 0; i < 19; i++) {
    var xa = xs[i], xb = xs[i + 1], f0 = (214 - 110) / 152, a0 = FX + (xa - FX) * f0, b0 = FX + (xb - FX) * f0;
    fl += P(quad([a0, 214], [b0, 214], [xb, 262], [xa, 262]), i % 2 ? '#7a4638' : '#5a3434', 'opacity=".5"');
    fl += K('M' + pt(a0, 214) + 'L' + pt(xa, 262), '#1a0e14', 1, 0.5);
    if (i % 2) fl += K('M' + pt(lerp(a0, b0, 0.5), 216) + 'Q' + pt(lerp(xa, xb, 0.5) * 0.3 + lerp(a0, b0, 0.5) * 0.7 + (r() - 0.5) * 3, 240) + ' ' + pt(lerp(xa, xb, 0.55), 262), '#2a1420', 0.6, 0.4);
  }
  o += fl;
  o += eglow(c, 'fgl', FX, 232, 300, 46, '#ff8a3a', 0.62);
  o += eglow(c, 'fgl2', FX, 222, 150, 22, '#ffc070', 0.5);
  /* shadow of the table toward the viewer */
  o += P(sm([[182, 244], [320, 241], [458, 244], [480, 256], [160, 256]], true), '#1a0c18', 'opacity=".55"');
  /* floor cushions */
  function cushion(x, y, w, h, c1, c2, rimc, tilt) {
    var d = sm([[x - w, y], [x - w * 0.8, y - h * 0.7], [x - w * 0.2, y - h * 1.0], [x + w * 0.4, y - h * 0.92], [x + w * 0.95, y - h * 0.5], [x + w, y + h * 0.1], [x + w * 0.7, y + h * 0.8], [x, y + h * 0.95], [x - w * 0.75, y + h * 0.7]], true), o2 = '';
    o2 += P(blob(x, y + h * 0.95, w * 1.05, h * 0.3, r, { n: 7 }), '#140a14', 'opacity=".5"');
    o2 += P(d, c.lg('cu' + Math.round(x), x - w, 0, x + w, 0, [[0, c1], [0.6, mix(c1, c2, 0.5)], [1, c2]]));
    o2 += P(sm([[x - w * 0.6, y - h * 0.5], [x - w * 0.1, y - h * 0.8], [x + w * 0.5, y - h * 0.6], [x + w * 0.7, y - h * 0.1], [x, y + h * 0.1]], true), '#ffffff', 'opacity=".05"');
    o2 += K(sm([[x - w * 0.8, y - h * 0.6], [x - w * 0.2, y - h * 0.98], [x + w * 0.4, y - h * 0.9], [x + w * 0.9, y - h * 0.5]], false), rimc, 1.4, 0.8);
    for (j = 0; j < 4; j++) { var aa = j * 1.57 + 0.5; o2 += K('M' + pt(x, y) + 'L' + pt(x + Math.cos(aa) * w * 0.7, y + Math.sin(aa) * h * 0.65), mix(c1, '#10060e', 0.5), 1.2, 0.35); }
    o2 += P(blob(x, y, 2.4, 2, r, { n: 5, irr: 0.04 }), mix(c1, '#10060e', 0.5)) + P(blob(x - 0.4, y - 0.5, 0.8, 0.7, r, { n: 4, irr: 0.02 }), rimc);
    for (j = 0; j < 8; j++) o2 += U(c, 'dm', x - w * 0.7 + j * w * 0.2, y + h * 0.5 - Math.abs(j - 3.5) * 0.9, 0, 0.8, 0.5, mix(c2, '#ffd8a0', 0.4), 0.7);
    return o2;
  }
  o += cushion(152, 234, 40, 14, '#2f6670', '#142c3c', '#ffb070', 0);
  o += cushion(490, 237, 40, 14, '#a8402e', '#4a1a28', '#ffb070', 0);
  o += K('M118,244q-2,6 0,9M121,246q-1,6 1,9', '#e8b878', 1, 0.8) + K('M526,247q2,6 0,9M522,248q1,6 -1,9', '#e8b878', 1, 0.8);
  /* ---- the low table ---- */
  o += P(sm([[203, 212], [320, 210.6], [437, 212], [458, 233], [320, 235.4], [182, 233]], true), c.lg('tt', 0, 210, 0, 236, [[0, '#d27a3e'], [0.4, '#8a4a30'], [1, '#52303a']]));
  for (i = 0; i < 5; i++) o += K('M' + pt(206 - i * 4 + 0, 213.4 + i * 4.4) + 'Q' + pt(320, 212 + i * 4.8 + (r() - 0.5)) + ' ' + pt(434 + i * 5, 213.4 + i * 4.4), i % 2 ? '#2a1620' : '#f0a060', 0.5 + (i % 2) * 0.4, 0.3);
  for (i = 0; i < 9; i++) { var gx = 200 + r() * 250, gy = 214 + r() * 18; o += K('M' + pt(gx, gy) + 'q' + pt(8 + r() * 12, (r() - 0.5) * 1.4) + ' ' + pt(16 + r() * 22, (r() - 0.5) * 1.6), '#2a1620', 0.5, 0.3); }
  o += K('M204,212.4Q320,209.6 436,212.4', '#ffd090', 1.4, 0.85);
  o += P(sm([[182, 233], [320, 235.4], [458, 233], [458, 241], [320, 243.6], [182, 241]], true), c.lg('ta', 0, 233, 0, 244, [[0, '#6a3a38'], [1, '#2a1824']]));
  o += K('M184,233.6Q320,236.2 456,233.6', '#ff9a58', 1, 0.6);
  o += P(sm([[190, 241], [198, 241], [197, 254], [191, 254]], true), '#2a1620') + P(sm([[442, 241], [450, 241], [449, 254], [443, 254]], true), '#2a1620') + K('M197.4,242L196.6,253', '#ff9a58', 0.7, 0.4) + K('M442.4,242L443,253', '#ff9a58', 0.7, 0.4);
  o += '<g transform="translate(-38.4,-27.8) scale(1.12)">';
  o += P(blob(426, 230, 24, 3.6, r, { n: 7 }), '#14080f', 'opacity=".5"') + P(blob(320, 230.6, 22, 3.6, r, { n: 7 }), '#14080f', 'opacity=".5"') + P(blob(350, 230.4, 10, 2.6, r, { n: 6 }), '#14080f', 'opacity=".5"') + P(blob(388, 236, 28, 3.6, r, { n: 7 }), '#14080f', 'opacity=".5"');
  /* bread board + loaf */
  o += P(sm([[404, 224], [440, 222.4], [450, 227], [440, 231], [406, 231.6]], true), '#a86a38') + K('M406,224.6Q426,222.8 440,222.8', '#ffc880', 0.8, 0.7) + K('M408,231Q428,232 440,230.8', '#4a2418', 0.7, 0.5);
  o += P(blob(426, 224, 22, 3.4, r, { n: 8 }), '#1a0c14', 'opacity=".35"');
  o += P(sm([[404, 224], [406, 216], [414, 211], [428, 209.6], [441, 212], [446, 219], [441, 225], [426, 226.4], [411, 226]], true), c.lg('lf', 0, 209, 0, 227, [[0, '#f0a860'], [0.35, '#c8803a'], [1, '#6a3a2c']]));
  for (i = 0; i < 4; i++) { var sx2 = 412 + i * 8.6; o += P('M' + pt(sx2, 217.4) + 'Q' + pt(sx2 + 2.4, 213.4) + ' ' + pt(sx2 + 5.6, 212.2) + 'Q' + pt(sx2 + 3.4, 215.8) + ' ' + pt(sx2 + 1.4, 218.6) + 'Z', '#f8d89a', 'opacity=".9"'); }
  o += K(sm([[408, 215], [414, 211.4], [428, 210], [440, 212.4]], false), '#ffe8b0', 1.2, 0.85);
  for (i = 0; i < 8; i++) o += P(blob(408 + r() * 36, 214 + r() * 11, 0.7 + r() * 0.5, 0.6 + r() * 0.4, r, { n: 4, irr: 0.04 }), '#fff0d0', 'opacity="' + F2(0.4 + r() * 0.4) + '"');
  o += K(sm([[409, 224], [425, 226.4], [442, 224]], false), '#3a1c20', 1, 0.45);
  /* teapot */
  var TX = 318, TY = 226;
  o += P(blob(TX + 3, TY + 0.6, 22, 3, r, { n: 7 }), '#14080f', 'opacity=".45"');
  o += K('M' + pt(TX - 13, TY - 12) + 'C' + pt(TX - 25, TY - 20) + ' ' + pt(TX - 24, TY - 3) + ' ' + pt(TX - 13, TY - 5), '#2a1a28', 3, 1) + K('M' + pt(TX - 15, TY - 14) + 'C' + pt(TX - 22, TY - 18) + ' ' + pt(TX - 22, TY - 6) + ' ' + pt(TX - 15, TY - 7), '#ffb070', 0.7, 0.6);
  o += P('M' + pt(TX + 11, TY - 9) + 'C' + pt(TX + 18, TY - 10) + ' ' + pt(TX + 22, TY - 16) + ' ' + pt(TX + 27, TY - 22) + 'L' + pt(TX + 25, TY - 24) + 'C' + pt(TX + 19, TY - 18) + ' ' + pt(TX + 14, TY - 16) + ' ' + pt(TX + 10, TY - 17) + 'Z', '#1e3c40');
  o += K('M' + pt(TX + 14, TY - 12) + 'Q' + pt(TX + 21, TY - 14) + ' ' + pt(TX + 26, TY - 23), '#ffb070', 0.8, 0.7);
  o += P(sm([[TX - 14, TY - 9], [TX - 10, TY - 19], [TX, TY - 22], [TX + 10, TY - 19], [TX + 14, TY - 9], [TX + 10, TY - 1], [TX, TY + 1], [TX - 10, TY - 1]], true), c.lg('tp', TX - 14, 0, TX + 14, 0, [[0, '#15303a'], [0.5, '#24505a'], [1, '#3a7a80']]));
  o += K(sm([[TX - 12, TY - 14], [TX - 6, TY - 20], [TX + 4, TY - 21.6], [TX + 11, TY - 18]], false), '#ffb878', 1.3, 0.85) + K('M' + pt(TX - 11, TY - 6) + 'Q' + pt(TX, TY - 3.4) + ' ' + pt(TX + 11, TY - 6), '#e8c474', 0.8, 0.75);
  o += K('M' + pt(TX + 5, TY - 15) + 'Q' + pt(TX + 8, TY - 10) + ' ' + pt(TX + 6, TY - 5), '#b0e0d8', 1, 0.5);
  o += P(sm([[TX - 5, TY - 21], [TX - 3, TY - 25], [TX + 3, TY - 25], [TX + 5, TY - 21]], true), '#24505a') + P(blob(TX, TY - 26.4, 2.2, 1.8, r, { n: 5, irr: 0.04 }), '#e8c474') + K('M' + pt(TX - 4, TY - 24.4) + 'L' + pt(TX + 4, TY - 24.4), '#ffb878', 0.7, 0.8);
  /* candle */
  var CDX = 349, CDY = 226;
  o += P(blob(CDX + 2, CDY + 0.6, 10, 2, r, { n: 6 }), '#14080f', 'opacity=".45"');
  o += P(sm([[CDX - 9, CDY - 2], [CDX - 6, CDY - 4.4], [CDX + 6, CDY - 4.4], [CDX + 9, CDY - 2], [CDX + 5, CDY + 0.6], [CDX - 5, CDY + 0.6]], true), c.lg('cd', CDX - 9, 0, CDX + 9, 0, [[0, '#6a4a22'], [0.5, '#d8a84a'], [1, '#fff0a8']]));
  o += P(sm([[CDX - 2.8, CDY - 4], [CDX - 2.6, CDY - 17], [CDX + 2.6, CDY - 17.2], [CDX + 2.8, CDY - 4]], true), c.lg('cn', CDX - 3, 0, CDX + 3, 0, [[0, '#a8946a'], [0.5, '#f6e6c0'], [1, '#fff4d0']]));
  o += P(sm([[CDX - 2.6, CDY - 17], [CDX - 1, CDY - 18.4], [CDX + 2.6, CDY - 17.2], [CDX + 1.4, CDY - 15.8], [CDX - 1, CDY - 15.6]], true), '#ffe8a0') + K('M' + pt(CDX + 1, CDY - 16) + 'q1,3 0,6', '#fffbe0', 0.9, 0.8);
  o += glow(c, 'cg', CDX, CDY - 22, 38, '#ffd070', 0.7);
  o += P('M' + pt(CDX, CDY - 18.4) + 'C' + pt(CDX - 3.4, CDY - 22) + ' ' + pt(CDX - 2.4, CDY - 26) + ' ' + pt(CDX, CDY - 30) + 'C' + pt(CDX + 2.6, CDY - 26) + ' ' + pt(CDX + 3.4, CDY - 22) + ' ' + pt(CDX, CDY - 18.4) + 'Z', c.lg('cfl', 0, CDY - 30, 0, CDY - 18, [[0, '#ffd060'], [0.6, '#fff0a0'], [1, '#ffffff']])) + P('M' + pt(CDX, CDY - 19.2) + 'C' + pt(CDX - 1.4, CDY - 21) + ' ' + pt(CDX - 1, CDY - 23) + ' ' + pt(CDX, CDY - 25) + 'C' + pt(CDX + 1.2, CDY - 23) + ' ' + pt(CDX + 1.4, CDY - 21) + ' ' + pt(CDX, CDY - 19.2) + 'Z', '#ff9a30', 'opacity=".7"');
  /* bowls with soup */
  function bowl(bx, by, hw, n) {
    var hh = 15, ry = 4.8, os = '';
    os += P(blob(bx + 2, by + 3.4, hw * 1.15, 3.8, r, { n: 7 }), '#14080f', 'opacity=".55"');
    os += P('M' + pt(bx - hw, by - hh) + 'C' + pt(bx - hw * 0.95, by - 3) + ' ' + pt(bx - hw * 0.62, by) + ' ' + pt(bx - hw * 0.4, by) + 'L' + pt(bx + hw * 0.4, by) + 'C' + pt(bx + hw * 0.62, by) + ' ' + pt(bx + hw * 0.95, by - 3) + ' ' + pt(bx + hw, by - hh) + 'Z', c.bg('bw' + n, 0, 0, 0, 1, [[0, '#f0b070'], [0.18, '#a8603c'], [0.55, '#5a3040'], [1, '#2a1830']]));
    os += P('M' + pt(bx - hw * 0.92, by - 7) + 'C' + pt(bx - hw * 0.5, by - 4) + ' ' + pt(bx + hw * 0.5, by - 4) + ' ' + pt(bx + hw * 0.92, by - 7) + 'L' + pt(bx + hw * 0.86, by - 9) + 'C' + pt(bx + hw * 0.4, by - 6.4) + ' ' + pt(bx - hw * 0.4, by - 6.4) + ' ' + pt(bx - hw * 0.86, by - 9) + 'Z', '#d8a45a', 'opacity=".55"');
    os += K('M' + pt(bx - hw * 0.88, by - 11) + 'Q' + pt(bx, by - 7.4) + ' ' + pt(bx + hw * 0.88, by - 11), '#ffc88a', 0.7, 0.5);
    for (j = 0; j < 5; j++) os += P(blob(bx - hw * 0.6 + j * hw * 0.3, by - 3.6 + Math.sin(j * 1.8) * 0.6, 0.9, 0.7, r, { n: 4, irr: 0.04 }), '#f6d89a', 'opacity=".6"');
    os += P(blob(bx, by - hh, hw, ry, r, { n: 8, irr: 0.02 }), c.lg('br' + n, bx - hw, 0, bx + hw, 0, [[0, '#8a4a38'], [0.5, '#e8a868'], [1, '#ffdca0']]));
    os += P(blob(bx, by - hh + 0.4, hw * 0.88, ry * 0.8, r, { n: 8, irr: 0.02 }), c.og('sp' + n, 0.5, 0.35, 0.65, [[0, '#ffc058'], [0.55, '#e0782a'], [1, '#a8441e']]));
    for (j = 0; j < 7; j++) os += P(blob(bx + (r() - 0.5) * hw * 1.4, by - hh + (r() - 0.5) * 3.4, 0.9 + r() * 0.8, 0.6 + r() * 0.5, r, { n: 5, irr: 0.1 }), j % 3 === 0 ? '#6a8a3a' : j % 3 === 1 ? '#d8601e' : '#f6d89a');
    os += K('M' + pt(bx - hw * 0.5, by - hh - 1.4) + 'Q' + pt(bx, by - hh - 3) + ' ' + pt(bx + hw * 0.5, by - hh - 1.2), '#fff0c0', 0.9, 0.75);
    os += K('M' + pt(bx - hw, by - hh + 1) + 'Q' + pt(bx - hw * 0.92, by - 4) + ' ' + pt(bx - hw * 0.62, by - 1) + 'M' + pt(bx + hw, by - hh + 1) + 'Q' + pt(bx + hw * 0.92, by - 4) + ' ' + pt(bx + hw * 0.62, by - 1), '#ffb468', 1.1, 0.8);
    os += K(sm([[bx - hw, by - hh + 0.4], [bx - hw * 0.5, by - hh - ry * 0.95], [bx + hw * 0.5, by - hh - ry * 0.95], [bx + hw, by - hh + 0.4]], false), '#ffd89a', 1.2, 0.9);
    return os;
  }
  /* cookies on a plate */
  var PX = 388, PY = 230;
  o += P(blob(PX + 3, PY + 0.8, 27, 3.4, r, { n: 8 }), '#14080f', 'opacity=".45"');
  o += P(blob(PX, PY - 2, 25, 5.6, r, { n: 9, irr: 0.02 }), c.lg('pl', PX - 25, 0, PX + 25, 0, [[0, '#8a98a0'], [0.5, '#d8dccf'], [1, '#fff4dc']]));
  o += P(blob(PX, PY - 3, 20, 3.8, r, { n: 9, irr: 0.02 }), '#c8ccc0') + K('M' + pt(PX - 24, PY - 3) + 'Q' + pt(PX, PY - 9) + ' ' + pt(PX + 24, PY - 3), '#fff0c8', 0.9, 0.8);
  var ck = [[-13, -4, 6.6], [-1, -5, 7.2], [12, -4, 6.8], [-7, -9, 7], [5, -10, 7.2], [-1, -14, 6.8]];
  for (i = 0; i < ck.length; i++) {
    var cx3 = PX + ck[i][0], cy3 = PY + ck[i][1], cr = ck[i][2];
    o += P(blob(cx3 + 1.2, cy3 + 1.4, cr, cr * 0.9, r, { n: 8, irr: 0.07 }), '#3a1a14', 'opacity=".4"');
    o += P(blob(cx3, cy3, cr, cr * 0.9, r, { n: 8, irr: 0.07 }), c.og('ck' + i, 0.4, 0.3, 0.8, [[0, '#f0c070'], [0.55, '#c8883a'], [1, '#7a4428']]));
    o += K(sm([[cx3 - cr * 0.8, cy3 - cr * 0.2], [cx3 - cr * 0.3, cy3 - cr * 0.8], [cx3 + cr * 0.5, cy3 - cr * 0.75]], false), '#ffd89a', 0.9, 0.85);
    for (j = 0; j < 3; j++) o += P(blob(cx3 + (r() - 0.5) * cr * 1.2, cy3 + (r() - 0.5) * cr * 1.0, 0.8 + r() * 0.5, 0.7 + r() * 0.3, r, { n: 5, irr: 0.1 }), '#3a1c14');
  }
  for (i = 0; i < 9; i++) o += P(blob(PX - 30 + r() * 60, PY + 2 + r() * 4, 0.5 + r() * 0.5, 0.4 + r() * 0.3, r, { n: 4, irr: 0.04 }), '#c88a44', 'opacity="' + F2(0.6 + r() * 0.3) + '"');
  o += bowl(232, 227, 20, 1);
  o += bowl(280, 233, 21, 2);
  /* steam */
  o += '</g>';
  var sz = '';
  var stm = [[232, 207, 40, 5], [239, 208, 34, 4], [280, 213, 44, 5], [288, 214, 38, 4.5], [273, 214, 32, 4], [TX + 25, TY - 24, 30, 3.6], [TX + 22, TY - 26, 26, 3]];
  for (i = 0; i < stm.length; i++) sz += P(steam(r, stm[i][0], stm[i][1], stm[i][2], stm[i][3]), '#fff2dc', 'opacity="' + F2(0.5 + (i % 2) * 0.1) + '"');
  o += '<g filter="url(#' + u + 'f3)"><g transform="translate(-38.4,-27.8) scale(1.12)">' + sz + '</g></g>';
  for (i = 0; i < 4; i++) o += K('M' + pt(280 + i * 3, 205 - i * 5) + 'q' + pt(4, -6) + ' ' + pt(-1, -12), '#ffffff', 0.7, 0.35);
  /* warm bloom over the table, rim of fire light */
  o += glow(c, 'fgb', FX, 200, 200, '#ff8a3a', 0.2);
  /* foreground frame: dark rim, hanging pot on the right wall (bonus) */
  o += P('M470,64L472,92' + 'L520,92L522,64Z', '#2a1a1e', 'opacity="0"');
  o += P('M-10,-10L650,-10L650,270L-10,270Z', c.og('vg', 0.5, 0.52, 0.72, [[0, '#14060e', 0], [0.6, '#14060e', 0.08], [1, '#0e0408', 0.62]]));
  var fil = blurF(u + 'f1', 1.2) + blurF(u + 'f2', 3.6) + blurF(u + 'f3', 1.5);
  return wrap(c, o, fil);
}

var mine = { 12: s12, 16: s16 };
A.scene = function (n) { return mine[n] ? mine[n]('x3d3' + (++cc) + '_') : base(n); };
})();
