/* QUIZ1 art redraw round 2, file C: scene 8 (The Lotus Pond) and scene 14 (Sunset Hill). Overrides art.js. */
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
function reed(c, x, y, h, lean, head) {
  var r = c.r, D = '', hh = h, ln = lean;
  D += P('M' + pt(x - 1.1, y) + 'Q' + pt(x + ln * 0.2, y - hh * 0.6) + ' ' + pt(x + ln, y - hh) + 'Q' + pt(x + ln * 0.45 + 1.5, y - hh * 0.55) + ' ' + pt(x + 1.3, y) + 'Z', head ? '#5f8a44' : '#3f8450');
  D += K('M' + pt(x + 0.3, y - 2) + 'Q' + pt(x + ln * 0.25, y - hh * 0.6) + ' ' + pt(x + ln * 0.97, y - hh * 0.96), '#d6efa2', 0.55, 0.7);
  if (head) {
    var hx2 = x + ln * 0.96, hy = y - hh * 0.8; D += P(place('M0,0C1.8,-1 2.7,-4.5 2,-10C1,-14 -1,-14 -2,-10C-2.7,-4.5 -1.8,-1 0,0Z', hx2, hy, (r() - 0.5) * 0.25, 1.1), '#6a3f26') + K('M' + pt(hx2 + 0.7, hy - 2) + 'L' + pt(hx2 + 0.7, hy - 10), '#d49a62', 0.7, 0.8) + K('M' + pt(hx2, hy - 10.5) + 'L' + pt(hx2 + 0.2, hy - 17), '#4c6b34', 0.6, 0.9);
  }
  return D;
}
function reedClump(c, x, y, s, n) { var D = '', r = c.r; for (var i = 0; i < n; i++) D += reed(c, x + (r() - 0.5) * 16 * s, y + (r() - 0.5) * 3, (28 + r() * 34) * s, (r() - 0.5) * 20 * s, r() < 0.3); return D; }
function pebble(c, x, y, s) {
  var r = c.r;
  return P(blob(x, y, 3.2 * s, 2.2 * s, r, { n: 5, irr: 0.14 }), '#a9b3a2') + P(blob(x + 0.8 * s, y - 0.6 * s, 2 * s, 1.1 * s, r, { n: 5, irr: 0.14 }), '#f2efdc', 'opacity=".85"');
}

/* =================== SCENE 8 : THE LOTUS POND =================== */
function petalDef(c, id, w, stops) {
  var d = 'M0,0C' + F(w * 0.7) + ',-14 ' + F(w * 0.75) + ',-66 ' + F(w * 0.06) + ',-100C' + F(-w * 0.7) + ',-64 ' + F(-w * 0.72) + ',-14 0,0Z';
  c.defs.push('<g id="' + c.u + id + '">' + P(d, c.bg(id + 'g', 0, 1, 0, 0, stops)) +
    K('M0,-4Q' + F(w * 0.06) + ',-50 ' + F(w * 0.05) + ',-94', '#c4457f', 1.1, 0.35) +
    K('M' + F(-w * 0.2) + ',-10Q' + F(-w * 0.28) + ',-50 ' + F(-w * 0.02) + ',-88', '#c4457f', 0.7, 0.22) +
    K('M' + F(w * 0.22) + ',-10Q' + F(w * 0.3) + ',-50 ' + F(w * 0.06) + ',-90', '#c4457f', 0.7, 0.22) +
    K('M' + F(w * 0.1) + ',-97C' + F(w * 0.6) + ',-66 ' + F(w * 0.66) + ',-20 ' + F(w * 0.12) + ',-9', '#ffffff', 1.3, 0.55) + '</g>');
}
function flowerDef(c, id, rows, podY) {
  var r = c.r, g = '', i, k, a, L;
  for (i = 0; i < rows.length; i++) {
    if (rows[i] === 'pod') {
      g += P('M-13,' + (podY + 3) + 'C-13,' + (podY - 7) + ' 13,' + (podY - 7) + ' 13,' + (podY + 3) + 'C13,' + (podY + 9) + ' -13,' + (podY + 9) + ' -13,' + (podY + 3) + 'Z', c.bg(id + 'pd', 0, 0, 0, 1, [[0, '#f3d65a'], [1, '#c98f2a']]));
      var sl = '', sd = '';
      for (k = 0; k < 13; k++) { a = -1.25 + k / 12 * 2.5; L = 12 + r() * 9; var ex = Math.sin(a) * (9 + L * 0.5) * 1.15, ey = podY - Math.cos(a) * L; sl += 'M' + pt(Math.sin(a) * 9, podY + 1) + 'L' + pt(ex, ey); sd += 'M' + pt(ex, ey) + 'l0.1,0'; }
      g += K(sl, '#f6c93c', 1.1, 0.95) + K(sd, '#fff3a8', 3, 1);
      var sp2 = ''; for (k = 0; k < 6; k++) sp2 += 'M' + pt(-8 + k * 3.2, podY - 1 + (k % 2) * 2.2) + 'l0.1,0'; g += K(sp2, '#8a5a1e', 1.8, 0.7);
    } else {
      var row = rows[i]; g += U(c, row[0], 0, 0, row[1] * Math.PI / 180, row[2] / 100, row[2] / 100);
    }
  }
  c.defs.push('<g id="' + c.u + id + '">' + g + '</g>');
}
function willow(c, x, yb, h, w, cols) {
  var r = c.r, D = '', i, cy = yb - h * 0.6, s0 = '', s1 = '', s2 = '';
  D += P('M' + pt(x - 2.6, yb) + 'Q' + pt(x - 1.6, yb - h * 0.35) + ' ' + pt(x - 4, yb - h * 0.6) + 'L' + pt(x + 4, yb - h * 0.6) + 'Q' + pt(x + 2, yb - h * 0.35) + ' ' + pt(x + 2.8, yb) + 'Z', '#5f6a52');
  for (i = 0; i < 5; i++) D += P(blob(x + (r() - 0.5) * w * 0.7, cy + (r() - 0.5) * h * 0.18, w * (0.22 + r() * 0.14), h * (0.12 + r() * 0.06), r, { n: 6, irr: 0.16 }), cols[0]);
  for (i = 0; i < 3; i++) D += P(blob(x + w * (0.05 + r() * 0.3), cy - h * (0.04 + r() * 0.07), w * (0.1 + r() * 0.07), h * 0.05, r, { n: 5, irr: 0.18 }), cols[3], 'opacity=".75"');
  for (i = 0; i < 39; i++) {
    var t = i / 38, sx = x + (-0.5 + t) * w * 1.05 + (r() - 0.5) * 3, sy = cy + h * 0.05 + r() * h * 0.07 - Math.abs(t - 0.5) * h * 0.04, len = h * (0.24 + r() * 0.36) * (1 - Math.abs(t - 0.5) * 0.5);
    var sd = 'M' + pt(sx, sy) + 'Q' + pt(sx + (r() - 0.5) * 6, sy + len * 0.5) + ' ' + pt(sx + (r() - 0.5) * 9, sy + len);
    if (i % 3 === 0) s0 += sd; else if (i % 3 === 1) s1 += sd; else s2 += sd;
  }
  return D + K(s0, cols[1], 0.9, 0.8) + K(s1, cols[2], 0.8, 0.7) + K(s2, cols[3], 0.7, 0.65);
}
function pad(c, G, x, y, rx, tone, det) {
  var r = c.r, ry = rx * (0.3 + 0.05 * (r() - 0.5)), D = '', i, a, k;
  var a0 = r() * 6.28, gap = 0.2 + r() * 0.1, n = tone === 0 ? 12 : tone === 1 ? 9 : 7, pts = [], far = [], nea = [];
  for (i = 0; i <= n; i++) {
    a = a0 + gap + (6.2832 - 2 * gap) * i / n; k = 1 + (r() - 0.5) * 0.08;
    var p = [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; pts.push(p);
    if (Math.sin(a) < 0.05) far.push([p[0], p[1] + ry * 0.02]); else if (Math.sin(a) > 0.35) nea.push(p);
  }
  D += P(blob(x - rx * 0.05, y + ry * 0.32, rx * 1.04, ry * 1.06, r, { n: 6, irr: 0.04 }), '#0f4a52', 'opacity="' + (tone === 2 ? 0.2 : 0.36) + '"');
  D += P('M' + pt(x, y) + cont(sm(pts)) + 'Z', G[tone]);
  if (tone === 0) D += P(blob(x + rx * 0.3, y - ry * 0.3, rx * 0.4, ry * 0.4, r, { n: 5, irr: 0.2 }), '#f4ffbe', 'opacity=".25"');
  if (det) {
    var nv = tone === 0 ? 15 : 9, dv = '', lv = '';
    for (i = 0; i < nv; i++) {
      a = a0 + gap + 0.15 + (6.2832 - 2 * gap - 0.3) * i / (nv - 1);
      var ex = x + Math.cos(a) * rx * 0.94, ey = y + Math.sin(a) * ry * 0.94, mx = x + Math.cos(a + 0.08) * rx * 0.5, my = y + Math.sin(a + 0.08) * ry * 0.5;
      dv += 'M' + pt(x, y) + 'Q' + pt(mx, my) + ' ' + pt(ex, ey); lv += 'M' + pt(x - 0.5, y - 0.6) + 'Q' + pt(mx - 0.5, my - 0.6) + ' ' + pt(ex - 0.5, ey - 0.6);
    }
    D += K(dv, '#1f6446', 0.55, 0.4) + K(lv, '#e6f7a8', 0.4, 0.35);
  }
  if (far.length > 2) D += K(sm(far), '#eaf9b0', 0.8 + rx * 0.025, 0.9);
  if (far.length > 2 && tone < 2) D += K(sm(far.map(function (q) { return [q[0], q[1] + ry * 0.2]; })), '#2a7a52', 0.5 + rx * 0.01, 0.35);
  if (nea.length > 2 && tone < 2) D += K(sm(nea), '#175040', 0.6 + rx * 0.02, 0.55);
  if (tone === 0) D += K('M' + pt(x + rx * 0.5, y - ry * 0.6) + 'Q' + pt(x + rx * 0.8, y - ry * 0.4) + ' ' + pt(x + rx * 0.92, y - ry * 0.1), '#ffffff', 0.7, 0.5);
  if (tone === 0) {
    for (i = 0; i < 3; i++) { var bx = x + (r() - 0.5) * rx * 1.2, by = y + (r() - 0.4) * ry * 0.9, bs = 0.8 + r() * 1.1; D += bead(c, bx, by, bs); }
  }
  return D;
}
function bead(c, x, y, s) {
  var r = c.r;
  return P(blob(x - s * 0.5, y + s * 0.7, s * 1.5, s * 0.8, r, { n: 5, irr: 0.05 }), '#134a3a', 'opacity=".4"') + P(blob(x, y, s * 1.5, s * 1.25, r, { n: 6, irr: 0.04 }), '#e8fbf0', 'fill-opacity=".55" stroke="#ffffff" stroke-opacity=".85" stroke-width="' + F(s * 0.22) + '"') + P(blob(x + s * 0.45, y - s * 0.45, s * 0.38, s * 0.3, r, { n: 4 }), '#ffffff');
}
function ripple(c, x, y, rx, n, a) {
  var r = c.r, D = '', i;
  for (i = 0; i < n; i++) {
    var k = rx * (0.4 + 0.6 * (i + 1) / n), op = a * (1 - i / (n + 0.5));
    D += K(blob(x + 1, y + 1.2, k, k * 0.28, r, { n: 9, irr: 0.03 }), '#1a6a6c', 1, op * 0.5) + K(blob(x, y, k, k * 0.28, r, { n: 9, irr: 0.03 }), '#ffffff', 1.1, op);
  }
  return D;
}
function frog() {
  var D = '';
  /* hind leg and foot (behind) */
  D += '<path d="M-14,3C-24,5-34,6-41,5L-44,9L-39,9L-41,13L-35,10L-31,13L-28,9C-22,9-16,7-14,3Z" fill="#4e9a45"/>';
  D += '<path d="M-22,-2C-35,-15-22,-27-10,-17C-3,-11-5,0-12,3C-17,5-22,4-22,-2Z" fill="url(#@lg)"/>';
  D += '<path d="M-20,-17C-14,-22-8,-18-7,-12" fill="none" stroke="#e7f7a6" stroke-width="1" stroke-opacity=".8" stroke-linecap="round"/>';
  D += '<path d="M-17,-8C-14,-3-10,0-8,1" fill="none" stroke="#1d5532" stroke-width=".8" stroke-opacity=".5" stroke-linecap="round"/>';
  /* body */
  D += '<path d="M-24,1C-26,-10-16,-20-2,-21C6,-22 12,-25 18,-26C24,-27 30,-23 31,-17C32,-12 30,-8 26,-5C30,-3 30,2 24,3L-20,3C-23,3-24,2-24,1Z" fill="url(#@bd)"/>';
  D += '<path d="M-16,3C-6,-3 12,-4 26,-3C28,0 25,3 22,3Z" fill="#e9f5b0" fill-opacity=".85"/>';
  D += '<path d="M-14,-16C-8,-20-2,-18 2,-13C-2,-11-8,-9-12,-11Z M6,-18C12,-21 16,-18 14,-13C10,-11 6,-12 6,-18Z M-2,-6C3,-9 9,-8 8,-4C4,-2 0,-3-2,-6Z" fill="#1f5a34" fill-opacity=".5"/>';
  D += '<path d="M-14,-18C-8,-23 4,-24 14,-26" fill="none" stroke="#f1ffc4" stroke-width="1.1" stroke-opacity=".85" stroke-linecap="round"/>';
  D += '<path d="M-12,-15C-4,-19 6,-19 14,-21" fill="none" stroke="#e4ef8a" stroke-width="1.6" stroke-opacity=".6" stroke-linecap="round"/>';
  /* front leg */
  D += '<path d="M12,-4C15,2 17,6 16,9L11,9L14,13L18,11L21,13L23,9C25,4 23,0 21,-4Z" fill="#6cb752"/>';
  D += '<path d="M13,-3C16,2 17,5 16,8" fill="none" stroke="#e7f7a6" stroke-width=".8" stroke-opacity=".8" stroke-linecap="round"/>';
  /* head details */
  D += '<path d="M8,-29C8,-33 14,-34 16,-30C17,-27 14,-25 10,-25C8,-26 8,-27 8,-29Z" fill="#5fad4a"/>';
  D += '<path d="M9,-30C10,-32 13,-32 14,-30C13,-29 10,-28 9,-30Z" fill="#e9b53a"/><path d="M11,-31C11.6,-31 12,-30.4 12,-30C12,-29.4 11.6,-29 11,-29C10.5,-29 10.3,-29.6 10.3,-30C10.3,-30.6 10.6,-31 11,-31Z" fill="#1b2a1b"/>';
  D += '<path d="M17,-30C17,-35 24,-37 27,-32C29,-28 26,-24 21,-24C18,-25 17,-27 17,-30Z" fill="url(#@bd)"/>';
  D += '<path d="M18,-30C19,-34 24,-35 26,-31C25,-28 21,-27 18,-30Z" fill="#f0c040"/><path d="M19,-30C20,-32 23,-32 24.6,-30.5C23,-28.6 20,-28.4 19,-30Z" fill="#d9902a" fill-opacity=".7"/>';
  D += '<path d="M22.6,-33.4C23.6,-33.4 24.2,-31 23.6,-28.6C22.8,-28.4 22,-28.8 21.6,-30.4C21.6,-32 22,-33.4 22.6,-33.4Z" fill="#1b2a1b"/>';
  D += '<path d="M20.4,-33C21.4,-33.4 22,-33 21.8,-32C21,-31.6 20.2,-32 20.4,-33Z" fill="#fff"/>';
  D += '<path d="M30,-17C30,-18 31,-18.4 31.6,-17.8" fill="none" stroke="#1d4a2a" stroke-width=".9" stroke-linecap="round"/>';
  D += '<path d="M31,-13C26,-11 20,-10 15,-12" fill="none" stroke="#1d4a2a" stroke-width=".9" stroke-opacity=".8" stroke-linecap="round"/>';
  D += '<path d="M10,-18C13,-20 16,-18 15.6,-15C14,-13 10.4,-14 10,-18Z" fill="#cfe58a" fill-opacity=".5" stroke="#2d6a3c" stroke-width=".6" stroke-opacity=".7"/>';
  D += '<path d="M2,-21C3,-22 5,-22 6,-21 M-8,-19C-7,-20 -5,-20 -4,-19 M20,-8C21,-9 22,-9 23,-8" fill="none" stroke="#fff" stroke-width="1.3" stroke-opacity=".85" stroke-linecap="round"/>';
  return D;
}
function dragonfly(c) {
  var r = c.r, D = '', i;
  var wing = 'M0,0C4,-4 14,-5.5 24,-4.6C32,-3.8 37,-2.2 38,0C37,2 32,3 24,3.4C14,3.6 5,2.6 0,0Z';
  var wg = c.bg('dfw', 0, 0, 1, 0, [[0, '#ffffff', 0.7], [0.55, '#d9f5fb', 0.4], [1, '#bde8f2', 0.34]]);
  var wd = '<g id="' + c.u + 'dwg">' + P(wing, wg, 'stroke="#5f9aa8" stroke-width=".55" stroke-opacity=".85"') + K('M1,-0.4C10,-3.4 24,-3.8 36,-1.8', '#3f7787', 0.7, 0.8);
  for (i = 0; i < 6; i++) wd += K('M' + F(5 + i * 5.6) + ',' + F(-2.2 + i * 0.1) + 'L' + F(4.4 + i * 5.6) + ',' + F(2.4 - i * 0.12), '#5f9aa8', 0.35, 0.6);
  wd += K('M2,0.4C12,0 24,0.4 35,0', '#5f9aa8', 0.35, 0.6) + P('M31,-3.5L34.4,-3L34.4,-1.8L31,-2.2Z', '#7a4a22', 'opacity=".9"') + K('M4,1.8C14,2.6 26,2.4 33,1', '#ffffff', 0.9, 0.7) + '</g>';
  c.defs.push(wd);
  var ws = [[-1.31, 0.95], [-1.83, 0.9], [1.31, 0.82], [1.83, 0.78]];
  for (i = 0; i < 4; i++) D += U(c, 'dwg', i < 2 ? 1 : 0.5, 0, ws[i][0], ws[i][1], ws[i][1], null);
  D += P('M-3,-2.6C-14,-2-28,-1.2-44,0.2C-44,1-44,1.4-44,1.4C-28,1.6-14,2-3,2.4Z', c.bg('dfb', 0, 0, 1, 0, [[0, '#2a3f8a'], [0.4, '#2f8aa6'], [1, '#2fb0b0']]));
  for (i = 0; i < 9; i++) D += K('M' + F(-6 - i * 4.2) + ',' + F(-2.2 + i * 0.12) + 'L' + F(-6 - i * 4.2) + ',' + F(2.2 - i * 0.1), i % 3 === 1 ? '#f0b04a' : '#1c2a5a', 0.7, 0.8);
  D += K('M-4,-1.9C-16,-1.5-28,-0.7-43,0.2', '#bff3f0', 0.6, 0.8);
  D += P('M-5,0C-5,-4.4 0,-5.4 3.6,-4C5.6,-2.6 5.6,2 3.6,3.6C0,5 -5,4 -5,0Z', c.bg('dft', 0, 0, 0, 1, [[0, '#d8e86a'], [0.5, '#6dae4a'], [1, '#2f6a3c']]));
  D += K('M-3,-3.4C-1,-1 -1,1.6 -3,3.4 M0.4,-4.4C2.4,-1.6 2.4,2 0.4,4.2', '#1c3a2a', 0.6, 0.6);
  D += P('M3.4,-1C3.4,-5.4 7,-6.4 9.4,-4.4C11,-2.4 10.6,2 8.4,3.8C5.4,4.8 3.4,2.6 3.4,-1Z', '#2a96b0') + P('M4.4,-4.4C5.6,-5.6 8,-5.4 8.6,-3.8C7,-3 5,-3 4.4,-4.4Z', '#a8ecf2') + P('M6,-4.6C6.6,-5 7.4,-4.8 7.2,-4C6.6,-3.8 6,-4 6,-4.6Z', '#fff');
  D += K('M1,3.4L5,6.4 M-1,3.8L2,7.4 M3,3.6L7.4,5.4', '#1c3a2a', 0.5, 0.8);
  return D;
}
function s8(u) {
  var c = Ctx(u, 8087), r = c.r, o = '', i, j, k;
  c.defs.push('<path id="' + u + 'st" d="' + place(STAR, 0, 0, 0, 10) + '"/>');
  c.defs.push('<path id="' + u + 'bf" d="' + place('M0,0C0.3,-0.14 0.7,-0.12 1,0.03C0.7,0.14 0.3,0.12 0,0Z', 0, 0, 0, 100) + '"/>');
  var SUN = [510, -16], WY = 92;
  /* sky */
  o += '<rect width="640" height="256" fill="' + c.lg('sk', 0, 0, 0, 100, [[0, '#8fd0e6'], [0.45, '#bde6ee'], [0.8, '#e5f4ec'], [1, '#f7f7dc']]) + '"/>';
  o += glow(c, 'sg', SUN[0], SUN[1], 360, '#fffbe2', 0.95);
  var mz = '';
  var cl = [[110, 24, 70, 8], [260, 14, 80, 7], [420, 36, 90, 9], [570, 16, 70, 7], [330, 52, 60, 5]];
  for (i = 0; i < cl.length; i++) { mz += P(blob(cl[i][0], cl[i][1], cl[i][2], cl[i][3], r, { n: 8, irr: 0.2 }), '#ffffff', 'opacity=".62"') + P(blob(cl[i][0] + 18, cl[i][1] - 4, cl[i][2] * 0.5, cl[i][3] * 0.8, r, { n: 7, irr: 0.2 }), '#ffffff', 'opacity=".5"'); }
  o += '<g filter="url(#' + u + 'mb)">' + mz + '</g>';
  /* far bank: hazy tree lumps, then willows */
  var fz = '', wz = '';
  for (i = 0; i < 17; i++) { var bx = -20 + i * 41 + r() * 14, bh = 12 + r() * 16; fz += P(blob(bx, WY - bh * 0.35, 26 + r() * 16, bh, r, { n: 6, irr: 0.16 }), i % 2 ? '#9acbbd' : '#aedbc9'); }
  fz += P(sm([[-20, WY - 6], [120, WY - 9], [260, WY - 5], [420, WY - 8], [560, WY - 5], [660, WY - 8]]) + 'L660,' + (WY + 6) + 'L-20,' + (WY + 6) + 'Z', c.lg('fbk', 0, WY - 10, 0, WY + 6, [[0, '#8fc7b0'], [1, '#c8e6d0']]));
  c.defs.push('<g id="' + u + 'fz">' + fz + '</g>');
  o += '<g filter="url(#' + u + 'fb)"><use href="#' + u + 'fz"/></g>';
  wz += willow(c, 168, WY + 3, 60, 76, ['#6fb29a', '#5aa088', '#86c4a8', '#a9dcbc']);
  wz += willow(c, 498, WY + 3, 64, 82, ['#6fb29a', '#5aa088', '#86c4a8', '#a9dcbc']);
  wz += willow(c, 412, WY + 2, 30, 40, ['#8cc5ae', '#79b79f', '#9ed2b8', '#bde4cc']);
  wz += willow(c, 28, WY + 3, 50, 60, ['#6fb29a', '#5aa088', '#86c4a8', '#a9dcbc']);
  wz += willow(c, 600, WY + 3, 44, 56, ['#7cbca4', '#64a68e', '#90cbb0', '#b1e0c2']);
  for (i = 0; i < 14; i++) wz += P(blob(240 + r() * 150, WY - 1 + r() * 4, 9 + r() * 10, 3 + r() * 3, r, { n: 5 }), i % 2 ? '#7fbba3' : '#98cfb4');
  c.defs.push('<g id="' + u + 'wz">' + wz + '</g>');
  o += '<g filter="url(#' + u + 'wb)"><use href="#' + u + 'wz"/></g>';
  o += P(blob(320, WY + 1, 190, 5, r, { n: 9 }), '#f7fbe8', 'opacity=".55"');
  /* water */
  o += P('M-10,' + WY + 'L650,' + WY + 'L650,262L-10,262Z', c.lg('wa', 0, WY, 0, 256, [[0, '#dff2ec'], [0.1, '#bfe6df'], [0.38, '#7bc8bc'], [0.72, '#3d9e9c'], [1, '#22737e']]));
  o += P(blob(330, 112, 150, 20, r, { n: 8, irr: 0.1 }), '#ffffff', 'opacity=".28"');
  o += P(blob(180, 130, 90, 10, r, { n: 8 }), '#f4b5c6', 'opacity=".18"');
  /* flower sizes */
  petalDef(c, 'pl', 36, [[0, '#fff5ea'], [0.3, '#ffd9df'], [0.72, '#f98fb6'], [1, '#ee5f9a']]);
  petalDef(c, 'pd', 36, [[0, '#f5e1e8'], [0.35, '#eaaec6'], [0.8, '#cc6aa4'], [1, '#aa4a92']]);
  petalDef(c, 'pb', 29, [[0, '#f7e8ee'], [0.5, '#f0b4cc'], [1, '#d878ab']]);
  petalDef(c, 'pw', 44, [[0, '#fff8ee'], [0.28, '#ffe0e4'], [0.7, '#fb9cc0'], [1, '#ef6aa2']]);
  petalDef(c, 'pwd', 44, [[0, '#f8e6ea'], [0.3, '#eebccf'], [0.75, '#d57ab0'], [1, '#b2509a']]);
  flowerDef(c, 'fo1', [['pb', -84, 52], ['pb', 82, 52], ['pb', -55, 86], ['pb', -26, 96], ['pb', 1, 100], ['pb', 28, 94], ['pb', 56, 84],
    ['pd', -40, 92], ['pd', -13, 98], ['pl', 14, 96], ['pl', 41, 90], 'pod', ['pwd', -27, 66], ['pw', 0, 70], ['pw', 25, 66]], -76);
  flowerDef(c, 'fo2', [['pb', 80, 50], ['pb', -82, 48], ['pb', 52, 84], ['pb', 24, 94], ['pb', -3, 98], ['pb', -28, 92], ['pb', -57, 82],
    ['pl', 38, 90], ['pl', 11, 98], ['pd', -16, 96], ['pd', -42, 88], 'pod', ['pw', 28, 66], ['pw', 0, 72], ['pwd', -26, 64]], -74);
  c.defs.push('<g id="' + u + 'bud">' + P('M-9,0C-14,-10-7,-14 0,-14C7,-14 14,-10 9,0Z', '#5d9a4a') + U(c, 'pd', 0, -6, -0.2, 0.62, 0.62) + U(c, 'pl', 0, -6, 0.2, 0.62, 0.62) + U(c, 'pw', 0, -6, 0, 0.7, 0.7) +
    K('M-5,-5C-9,-14-6,-20-1,-24', '#d9f0a0', 0.8, 0.7) + P('M-10,0C-6,-9-4,-12 0,-12C-3,-6-6,-2-10,0Z', '#3f7a3a', 'opacity=".7"') + '</g>');
  function stem(x, yw, yb, lean, w) {
    var m = [x + lean * 0.3, lerp(yw, yb, 0.5)];
    return K('M' + pt(x, yw) + 'Q' + pt(m[0] + 2, m[1]) + ' ' + pt(x + lean, yb), '#2a6a45', w, 0.95) + K('M' + pt(x + 0.7, yw) + 'Q' + pt(m[0] + 2.7, m[1]) + ' ' + pt(x + lean + 0.7, yb), '#a8d878', w * 0.3, 0.8);
  }
  var FL = [[322, 166, 52, 62, 'fo1', 1, 3], [412, 142, 30, 44, 'fo2', 1, -3], [236, 150, 32, 40, 'fo2', -1, -4]];
  var BUD = [[372, 154, 48, 44, 3], [282, 144, 34, 34, -3], [468, 138, 30, 30, 2]];
  var items = [], rf = '';
  /* pads */
  var G = [c.og('pa0', 0.58, 0.36, 0.8, [[0, '#dcec8e'], [0.32, '#92c860'], [0.7, '#409c58'], [1, '#1f6b52']]),
    c.og('pa1', 0.58, 0.36, 0.8, [[0, '#cde5a0'], [0.4, '#82c07c'], [1, '#3f9068']]),
    c.og('pa2', 0.58, 0.36, 0.8, [[0, '#cde6c4'], [1, '#84bca6']])];
  var pads = [];
  for (i = 0; i < 9; i++) pads.push([30 + i * 70 + r() * 20, 101 + r() * 20, 8 + r() * 8, 2]);
  var mid = [[150, 140, 24], [212, 128, 18], [256, 152, 26], [364, 138, 22], [470, 152, 28], [100, 152, 26], [398, 162, 22]];
  for (i = 0; i < mid.length; i++) pads.push([mid[i][0], mid[i][1], mid[i][2], 1]);
  var near = [[262, 198, 40], [196, 238, 54], [296, 226, 32], [414, 206, 30], [478, 230, 42], [128, 210, 36], [566, 216, 34], [84, 246, 50], [362, 250, 42]];
  for (i = 0; i < near.length; i++) pads.push([near[i][0], near[i][1], near[i][2], 0]);
  for (i = 0; i < pads.length; i++) items.push([pads[i][1], pad(c, G, pads[i][0], pads[i][1], pads[i][2], pads[i][3], pads[i][3] < 2)]);
  /* flowers */
  for (i = 0; i < FL.length; i++) {
    var f = FL[i], fy = f[1] - f[2], body = stem(f[0], f[1], fy, f[6], 2.4 * f[3] / 60) + U(c, f[4], f[0] + f[6], fy + 2, 0, f[5] * f[3] / 100, f[3] / 100);
    items.push([f[1] + 0.5, ripple(c, f[0], f[1] + 1, 11, 2, 0.5) + body]);
    rf += '<g transform="translate(0,' + (2 * f[1] + 4) + ') scale(1,-1)" opacity=".2">' + body + '</g>';
  }
  for (i = 0; i < BUD.length; i++) {
    var b = BUD[i], by = b[1] - b[2], bb = stem(b[0], b[1], by, b[4], 2) + U(c, 'bud', b[0] + b[4], by + 1, 0, b[3] / 60, b[3] / 60);
    items.push([b[1] + 0.5, ripple(c, b[0], b[1] + 1, 8, 2, 0.5) + bb]);
    rf += '<g transform="translate(0,' + (2 * b[1] + 4) + ') scale(1,-1)" opacity=".18">' + bb + '</g>';
  }
  /* reflections (flipped far bank and flowers, wobbled) */
  var rz = '<g transform="translate(0,' + (2 * WY) + ') scale(1,-1)" opacity=".5"><use href="#' + u + 'fz"/><use href="#' + u + 'wz"/></g>' + rf;
  for (i = 0; i < 4; i++) rz += P(blob(160 + r() * 330, 108 + r() * 70, 30 + r() * 40, 2.5, r, { n: 6 }), '#ffffff', 'opacity=".5"');
  o += '<g filter="url(#' + u + 'rp)">' + rz + '</g>';
  for (i = 0; i < 8; i++) { var ry3 = 100 + i * 14 + r() * 5, rw = 30 + r() * 70, rcx = 100 + r() * 440; o += K('M' + pt(rcx - rw, ry3) + 'Q' + pt(rcx, ry3 - 1.2 + r() * 2.4) + ' ' + pt(rcx + rw, ry3 + 0.4), i % 2 ? '#ecfbf6' : '#2e8c88', 0.8 + r() * 0.5, 0.3 + r() * 0.2); }
  /* ripple that the dragonfly touches */
  o += ripple(c, 352, 200, 30, 3, 0.9);
  /* the frog */
  var fr = '<g transform="translate(262,194) scale(1.02)">' + frog().replace(/@lg/g, u + 'flg').replace(/@bd/g, u + 'fbd') + '</g>';
  c.defs.push('<linearGradient id="' + u + 'flg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fcf55"/><stop offset=".5" stop-color="#4a9a44"/><stop offset="1" stop-color="#2a6a3a"/></linearGradient>');
  c.defs.push('<radialGradient id="' + u + 'fbd" cx=".68" cy=".2" r=".95"><stop offset="0" stop-color="#e0f48e"/><stop offset=".3" stop-color="#97d058"/><stop offset=".7" stop-color="#439c46"/><stop offset="1" stop-color="#235f3c"/></radialGradient>');
  fr = P(blob(258, 197, 38, 6, r, { n: 7 }), '#0f4a38', 'opacity=".4"') + fr;
  items.push([198.5, fr]);
  /* flat sunlit rock at the edge */
  var rkx = 430, rky = 236, rkw = 38, rkh = 8;
  var rk = K('M' + pt(rkx - rkw * 1.4, rky + rkh * 1.2) + 'Q' + pt(rkx, rky + rkh * 3) + ' ' + pt(rkx + rkw * 1.4, rky + rkh * 1.2), '#e8f8f2', 0.9, 0.55);
  rk += P(blob(rkx - 6, rky + rkh * 1.6, rkw * 1.2, rkh * 1.2, r, { n: 8, irr: 0.06 }), '#1a5a58', 'opacity=".4"');
  rk += P('M' + pt(rkx - rkw, rky + 1) + 'C' + pt(rkx - rkw, rky + rkh * 1.9) + ' ' + pt(rkx - rkw * 0.4, rky + rkh * 2.3) + ' ' + pt(rkx + rkw * 0.2, rky + rkh * 2.2) + 'C' + pt(rkx + rkw * 0.8, rky + rkh * 2.1) + ' ' + pt(rkx + rkw * 1.05, rky + rkh * 1.4) + ' ' + pt(rkx + rkw * 1.04, rky + 1) + 'Z', c.lg('rkf', 0, rky, 0, rky + rkh * 2.3, [[0, '#a99f8a'], [0.5, '#74806f'], [1, '#41605c']]));
  rk += P(blob(rkx, rky, rkw, rkh, r, { n: 9, irr: 0.07 }), c.og('rkt', 0.62, 0.3, 0.8, [[0, '#fff8de'], [0.45, '#e8e0bc'], [1, '#b2b394']]));
  rk += P(blob(rkx + rkw * 0.35, rky - rkh * 0.3, rkw * 0.4, rkh * 0.3, r, { n: 6 }), '#ffffff', 'opacity=".55"');
  rk += K('M' + pt(rkx - rkw * 0.8, rky + rkh * 0.2) + 'Q' + pt(rkx - rkw * 0.3, rky + rkh * 0.6) + ' ' + pt(rkx + rkw * 0.1, rky + rkh * 0.4), '#8c8668', 0.7, 0.55) + K('M' + pt(rkx + rkw * 0.1, rky + rkh * 0.5) + 'Q' + pt(rkx + rkw * 0.4, rky + rkh * 0.2) + ' ' + pt(rkx + rkw * 0.7, rky + rkh * 0.4), '#8c8668', 0.6, 0.5);
  rk += P(blob(rkx - rkw * 0.55, rky - rkh * 0.05, rkw * 0.2, rkh * 0.3, r, { n: 5 }), '#7fae52', 'opacity=".75"') + P(blob(rkx - rkw * 0.4, rky - rkh * 0.2, rkw * 0.1, rkh * 0.2, r, { n: 5 }), '#bfe07a', 'opacity=".8"');
  rk += pebble(c, rkx + rkw * 1.35, rky + 3, 1) + pebble(c, rkx + rkw * 1.5, rky + 5, 0.7);
  items.push([rky + 5, rk]);
  items.sort(function (a, b) { return a[0] - b[0]; });
  for (i = 0; i < items.length; i++) o += items[i][1];
  /* the dragonfly (in front, glassy) */
  o += P(blob(350, 207, 14, 2.4, r, { n: 6 }), '#0f4a52', 'opacity=".26"');
  o += '<g transform="translate(372,176) rotate(-10) scale(1.0)">' + dragonfly(c) + '</g>';
  /* foreground reeds and cattails */
  o += reedClump(c, 52, 256, 1.5, 5) + reedClump(c, 612, 256, 1.5, 5) + reedClump(c, 150, 252, 1.15, 3) + reedClump(c, 512, 254, 1.1, 3);
  for (i = 0; i < 3; i++) o += pebble(c, 40 + i * 8, 252 + (i % 3), 1 + r() * 0.5);
  /* glints, sparkle and bloom */
  for (i = 0; i < 20; i++) {
    var gx = 120 + r() * 400, gy = 98 + r() * 156;
    if (gx > 215 && gx < 310 && gy > 158 && gy < 212) continue;
    o += K('M' + pt(gx - 3 - r() * 5, gy) + 'Q' + pt(gx, gy - 0.8) + ' ' + pt(gx + 3 + r() * 5, gy + 0.2), '#ffffff', 0.7 + r() * 0.6, 0.55 + r() * 0.35);
    if (i % 7 === 0) o += '<use href="#' + u + 'st" transform="translate(' + pt(gx, gy - 1) + ') scale(' + F2((0.3 + r() * 0.3)) + ')" fill="#fff"/>';
  }
  o += glow(c, 'bl', SUN[0], 0, 250, '#fffbd8', 0.4);
  var fil = blurF(u + 'fb', 2.2) + blurF(u + 'mb', 3.2) + blurF(u + 'wb', 0.7) + dispF(u + 'rp', '0.012 0.09', 6, 5);
  return wrap(c, o, fil);
}

/* =================== SCENE 14 : SUNSET HILL =================== */
function hillPath(pts, bot) { return sm(pts) + 'L' + pt(pts[pts.length - 1][0], bot) + 'L' + pt(pts[0][0], bot) + 'Z'; }
function hedge(c, x, y, sz, body, lit) {
  var r = c.r, D = '', o2 = [[0, 0, 1.6, 0.8], [-1.5, 0.2, 1, 0.6], [1.6, 0.3, 1.2, 0.65]], i;
  for (i = 0; i < 3; i++) D += P(blob(x + o2[i][0] * sz + 0.7, y - sz * 0.6 - 0.6 + o2[i][1], o2[i][2] * sz + 0.5, o2[i][3] * sz + 0.4, r, { n: 6, irr: 0.14 }), lit);
  for (i = 0; i < 3; i++) D += P(blob(x + o2[i][0] * sz, y - sz * 0.6 + o2[i][1], o2[i][2] * sz, o2[i][3] * sz, r, { n: 6, irr: 0.14 }), body);
  return D;
}
function slopes(r, pts, n, y0, y1, c1, c2) {
  var d1 = '', d2 = '', k;
  for (k = 0; k < n; k++) {
    var x = r() * 640, y = yAt(pts, x) + y0 + r() * (y1 - y0), sl = (yAt(pts, x + 8) - yAt(pts, x - 8)) / 16, Ln = 5 + r() * 9;
    var d = 'M' + pt(x, y) + 'Q' + pt(x + Ln / 2, y + sl * Ln / 2 - 1.2) + ' ' + pt(x + Ln, y + sl * Ln);
    if (k % 2) d1 += d; else d2 += d;
  }
  return K(d1, c1, 0.8, 0.4) + K(d2, c2, 0.7, 0.32);
}
function litBand(c, pts, h, n) {
  return P(sm(pts) + cont(sm(pts.slice().reverse().map(function (p) { return [p[0], p[1] + h]; }))) + 'Z', c.bg(n, 0, 0, 0, 1, [[0, '#ffe2a0', 0.5], [1, '#ffe2a0', 0]]));
}
function s14(u) {
  var c = Ctx(u, 1409), r = c.r, o = '', i, j, k, SX = 300, SY = 122;
  c.defs.push('<path id="' + u + 'st" d="' + place(STAR, 0, 0, 0, 10) + '"/>');
  c.defs.push('<path id="' + u + 'bf" d="' + place('M0,0C0.3,-0.16 0.7,-0.14 1,0.04C0.7,0.16 0.3,0.14 0,0Z', 0, 0, 0, 100) + '"/>');
  c.defs.push('<path id="' + u + 'fp" d="M0,0C3,-2 5.4,-6 0,-9.5C-5.4,-6 -3,-2 0,0Z"/>');
  for (i = 0; i < 6; i++) { var ln = (i - 2.5) * 5; c.defs.push('<g id="' + u + 'gb' + i + '"><path d="M-2.2,0Q' + F(ln * 0.35 - 0.8) + ',-22 ' + F(ln) + ',-40Q' + F(ln * 0.55 + 1.4) + ',-20 2.2,0Z"/>' + K('M' + pt(ln, -40) + 'Q' + pt(ln * 0.55 + 0.7, -22) + ' ' + pt(1.1, -12), '#ffc874', 0.9, 0.9) + '</g>'); }
  function bl(x, y, h, col, mir) { return U(c, 'gb' + Math.floor(r() * 6), x, y, 0, (mir ? -1 : 1) * h / 40, h / 40, col); }
  c.defs.push('<radialGradient id="' + u + 'pg"><stop offset="0" stop-color="#fff0b8" stop-opacity=".85"/><stop offset=".5" stop-color="#ffd890" stop-opacity=".3"/><stop offset="1" stop-color="#ffd890" stop-opacity="0"/></radialGradient>');
  var PG = 'url(#' + u + 'pg)';
  o += '<rect width="640" height="256" fill="' + c.lg('sk', 0, 0, 0, 132, [[0, '#4a3c86'], [0.2, '#7d58a4'], [0.42, '#cc78a4'], [0.62, '#f2987e'], [0.82, '#ffc07a'], [1, '#ffe4a4']]) + '"/>';
  /* faint stars, first star */
  for (i = 0; i < 7; i++) o += P(blob(120 + r() * 400, 4 + r() * 28, 0.9, 0.9, r, { n: 4 }), '#fff3f0', 'opacity="' + (0.25 + r() * 0.2) + '"');
  o += glow(c, 'fs', 358, 24, 22, '#fff4ff', 0.55) + '<use href="#' + u + 'st" transform="translate(358,24) scale(0.75)" fill="#fffaf4"/>';
  /* sun bloom and rays */
  o += glow(c, 'g1', SX, SY, 250, '#ffc27a', 0.85);
  var rays = '', rgr = c.rg('ry', SX, SY, 300, [[0, '#fff1c4', 0.42], [0.5, '#ffcf8a', 0.14], [1, '#ffcf8a', 0]]);
  for (i = 0; i < 12; i++) {
    var ra = -Math.PI + 0.1 + i / 11 * (Math.PI - 0.2) + (r() - 0.5) * 0.1, rw = 0.02 + r() * 0.045, RL = 300;
    rays += P('M' + pt(SX, SY) + 'L' + pt(SX + Math.cos(ra - rw) * RL, SY + Math.sin(ra - rw) * RL) + 'L' + pt(SX + Math.cos(ra + rw) * RL, SY + Math.sin(ra + rw) * RL) + 'Z', rgr, 'opacity="' + F2(0.4 + r() * 0.5) + '"');
  }
  o += '<g filter="url(#' + u + 'rb)">' + rays + '</g>';
  /* soft back clouds */
  var bz = '';
  var bc = [[120, 66, 120, 9], [500, 74, 120, 10], [330, 98, 160, 8], [210, 40, 90, 7], [560, 40, 80, 6]];
  for (i = 0; i < bc.length; i++) bz += P(blob(bc[i][0], bc[i][1], bc[i][2], bc[i][3], r, { n: 8, irr: 0.12 }), i === 2 ? '#ffc88a' : '#e88aa6', 'opacity=".55"');
  o += '<g filter="url(#' + u + 'mb)">' + bz + '</g>';
  /* sun disc */
  o += glow(c, 'g2', SX, SY, 80, '#fff2c8', 0.8);
  o += P(blob(SX, SY, 42, 42, r, { n: 10, irr: 0.01 }), c.rg('sd', SX, SY, 42, [[0, '#fffbe6'], [0.55, '#ffe9a0'], [0.9, '#ffc064'], [1, '#ffb25a']]));
  /* crisp clouds lit from below */
  var cg = c.bg('cg', 0, 0, 0, 1, [[0, '#7c5ca4'], [0.38, '#d27fa6'], [0.72, '#ff9f82'], [1, '#ffd69c']]);
  var cg2 = c.bg('cg2', 0, 0, 0, 1, [[0, '#e48ca2'], [0.5, '#ffae80'], [1, '#ffe2a8']]);
  function cloud(x, y, w, h, g) {
    var n = 8, top = [], bot = [], q;
    for (q = 0; q < n; q++) { var t = q / (n - 1), s = Math.sin(Math.PI * t); top.push([x - w + 2 * w * t, y - h * s * (0.55 + 0.7 * r())]); }
    for (q = n - 2; q > 0; q--) { var t2 = q / (n - 1), s2 = Math.sin(Math.PI * t2); bot.push([x - w + 2 * w * t2, y + h * 0.3 * s2 * (0.5 + r())]); }
    var d = sm(top.concat(bot), true);
    var lit = []; for (q = 1; q < n - 1; q++) { var t3 = q / (n - 1); lit.push([x - w + 2 * w * t3, y + h * 0.28 * Math.sin(Math.PI * t3) * (0.7 + 0.2 * r()) - 0.6]); }
    return P(d, g) + K(sm(lit), '#fff2c4', 1.1, 0.75) + K(sm(top.slice(1, n - 1).map(function (p) { return [p[0], p[1] + 0.7]; })), '#5c4586', 0.6, 0.3);
  }
  var cls = [[150, 50, 110, 9, cg], [250, 70, 90, 6, cg], [420, 44, 120, 10, cg], [488, 84, 90, 6, cg2], [180, 98, 96, 5, cg2], [380, 96, 80, 4, cg2], [570, 62, 100, 8, cg], [50, 78, 90, 7, cg], [330, 12, 70, 4, cg], [600, 106, 60, 4, cg2]];
  for (i = 0; i < cls.length; i++) o += cloud(cls[i][0], cls[i][1], cls[i][2], cls[i][3], cls[i][4]);
  /* far ridges */
  var R1 = [[-10, 114], [80, 106], [170, 116], [250, 122], [300, 126], [350, 122], [430, 112], [520, 104], [650, 110]];
  var R2 = [[-10, 134], [60, 128], [150, 136], [230, 130], [330, 140], [420, 132], [500, 126], [580, 132], [650, 130]];
  var R3 = [[-10, 152], [70, 148], [160, 156], [260, 148], [340, 154], [440, 150], [540, 144], [650, 150]];
  var rim = c.lg('rim', 80, 0, 520, 0, [[0, '#ffd08a', 0], [0.5, '#ffe2a8', 0.95], [1, '#ffd08a', 0]]);
  o += P(hillPath(R1, 262), c.lg('h1', 0, 104, 0, 190, [[0, '#f0a090'], [0.45, '#c47ca8'], [1, '#9a72ac']]));
  o += K(sm(R1), rim, 1.8, 1);
  var mz = '';
  mz += P(blob(300, 126, 330, 8, r, { n: 9 }), '#ffc89a', 'opacity=".7"');
  o += '<g filter="url(#' + u + 'mb)">' + mz + '</g>';
  o += P(hillPath(R2, 262), c.lg('h2', 0, 126, 0, 200, [[0, '#cb7aa4'], [0.5, '#8a62a6'], [1, '#6c58a0']]));
  o += K(sm(R2), rim, 1.3, 0.8);
  /* second bloom in front of far ridges */
  o += glow(c, 'g3', SX, SY + 14, 150, '#ffc890', 0.35);
  o += P(blob(330, 146, 300, 7, r, { n: 9 }), '#f9b890', 'opacity=".35"');
  o += P(hillPath(R3, 262), c.lg('h3', 0, 142, 0, 210, [[0, '#a2689c'], [0.5, '#6e5a98'], [1, '#4c4c86']]));
  o += K(sm(R3), rim, 1, 0.55);
  o += hedge(c, 60, yAt(R3, 60) + 1, 5, '#5a4a88', '#e8a088') + hedge(c, 255, yAt(R3, 255) + 1, 4.4, '#5a4a88', '#e8a088') + hedge(c, 500, yAt(R3, 500) + 1, 5.4, '#5a4a88', '#e8a088');
  /* mid hill with the cottage */
  var HM = [[-10, 170], [90, 162], [190, 168], [270, 176], [340, 178], [392, 173], [450, 175], [530, 166], [650, 160]];
  var hm = c.lg('hm', 0, 160, 0, 222, [[0, '#d2a860'], [0.18, '#8c8c5c'], [0.55, '#55688a'], [1, '#3e4c84']]);
  o += P(hillPath(HM, 262), hm);
  o += K(sm(HM), c.lg('rim2', 120, 0, 560, 0, [[0, '#ffd890', 0], [0.4, '#ffe2a0', 0.95], [1, '#ffd890', 0]]), 1.6, 1);
  o += litBand(c, HM, 16, 'lb1') + slopes(r, HM, 30, 6, 40, '#e8c070', '#3a4a7a');
  o += hedge(c, 130, yAt(HM, 130) + 1, 7, '#3e4c6e', '#ffc078') + hedge(c, 215, yAt(HM, 215) + 1, 5.5, '#3e4c6e', '#ffc078') + hedge(c, 505, yAt(HM, 505) + 1, 8, '#3e4c6e', '#ffc078') + hedge(c, 585, yAt(HM, 585) + 1, 6.5, '#3e4c6e', '#ffc078');
  o += P(blob(320, 158, 340, 7, r, { n: 9 }), c.bg('hz1', 0, 0, 0, 1, [[0, '#e8b0c0', 0], [0.5, '#e8b0c0', 0.4], [1, '#e8b0c0', 0]]));
  /* the cottage */
  var cx = 392, cy = 178, S = 1.25;
  function q(px, py) { return pt(cx + px * S, cy + py * S); }
  function poly(a) { var s = 'M' + q(a[0][0], a[0][1]); for (var m = 1; m < a.length; m++) s += 'L' + q(a[m][0], a[m][1]); return s + 'Z'; }
  o += P('M' + q(-19, 1) + 'L' + q(19, 1) + 'L' + q(52, 30) + 'L' + q(14, 33) + 'Z', '#2e2860', 'opacity=".42"');
  o += P(blob(cx - 2, cy + 1, 28, 3.4, r, { n: 7 }), '#2c2858', 'opacity=".35"');
  o += P(poly([[-17, -15], [17, -15], [18.5, 0], [-18.5, 0]]), c.bg('cw', 0, 0, 1, 0, [[0, '#f8cc98'], [0.4, '#e2a98e'], [1, '#7a5e8e']]));
  o += P(poly([[-17, -15], [-15, -15], [-16.2, 0], [-18.5, 0]]), '#ffe6b0', 'opacity=".8"');
  o += P(poly([[-22, -14], [22, -14], [14, -29], [-14, -29]]), c.bg('rf', 0, 0, 1, 1, [[0, '#d86a5a'], [0.5, '#a24d6a'], [1, '#5c3a6e']]));
  o += P(poly([[-22, -14], [-23.4, -13], [-15.4, -30], [-14, -29]]), '#ffd890', 'opacity=".9"');
  for (j = 0; j < 3; j++) for (k = 0; k < 8; k++) { var tx5 = -18 + j * 1.8 + k * 4.6 - (j * 1.9), ty5 = -16.5 - j * 4.4; o += K('M' + q(tx5, ty5) + 'Q' + q(tx5 + 2, ty5 + 1.4) + ' ' + q(tx5 + 4, ty5), '#3b2650', 0.5, 0.45); }
  o += K('M' + q(-14, -29.2) + 'L' + q(14, -29.2), '#ffdca0', 1, 0.8);
  o += P(poly([[8, -34], [13, -34], [13, -22], [8, -22]]), '#8e5a74') + P(poly([[7, -35.6], [14, -35.6], [13.6, -34], [7.4, -34]]), '#4e3462') + K('M' + q(8.4, -34) + 'L' + q(8.4, -22.6), '#ffcf90', 0.7, 0.8);
  o += glow(c, 'wg', cx - 8 * S, cy - 8 * S, 24, '#ffd070', 0.95);
  o += P(poly([[-12, -12.4], [-5, -12.4], [-5, -5], [-12, -5]]), c.bg('wn', 0, 0, 0, 1, [[0, '#fff2a6'], [1, '#ffb64a']])) + K('M' + q(-8.5, -12.4) + 'L' + q(-8.5, -5) + 'M' + q(-12, -8.7) + 'L' + q(-5, -8.7), '#6a3a2a', 0.6, 0.85);
  o += P('M' + q(4, 0) + 'L' + q(4, -8) + 'Q' + q(7.5, -11.4) + ' ' + q(11, -8) + 'L' + q(11, 0) + 'Z', '#4e3260') + P(poly([[13, -11], [17, -11], [17, -6], [13, -6]]), '#6a5a8a', 'opacity=".8"');
  for (i = 0; i < 6; i++) o += K('M' + q(-24 - i * 3.4, 2 + i * 0.4) + 'L' + q(-24 - i * 3.4, -4 + i * 0.4), '#c89a74', 0.9, 0.9) + K('M' + q(-24 - i * 3.4, -2.4 + i * 0.4) + 'L' + q(-24 - (i + 1) * 3.4, -2 + (i + 1) * 0.4), '#c89a74', 0.6, 0.7);
  o += P(blob(cx + 24, cy - 1, 7, 5, r, { n: 7, irr: 0.15 }), '#3f5a6a') + P(blob(cx + 22, cy - 3, 4.5, 2.6, r, { n: 6 }), '#d2b46a', 'opacity=".7"') + P(blob(cx + 28, cy - 1, 4, 3.6, r, { n: 6 }), '#334e66');
  var smk = '', sp = [[cx + 10.5 * S, cy - 36 * S], [cx + 7 * S, cy - 48 * S], [cx + 16 * S, cy - 60 * S], [cx + 11 * S, cy - 72 * S], [cx + 22 * S, cy - 86 * S]];
  smk += K(sm(sp), '#ffe2d0', 5, 0.34) + K(sm(sp.map(function (p, ii) { return [p[0] + 2, p[1] - 1 + ii]; })), '#fff0e0', 2.6, 0.32) + K(sm([sp[0], sp[1], sp[2]]), '#ffd2c0', 7, 0.18);
  o += '<g filter="url(#' + u + 'sb)">' + smk + '</g>';
  /* the near hill, lone tree, path */
  var HN = [[-10, 208], [80, 198], [170, 200], [250, 210], [330, 224], [420, 216], [500, 202], [650, 198]];
  o += P(hillPath(HN, 262), c.lg('hn', 0, 196, 0, 256, [[0, '#9a9a5a'], [0.16, '#5c7a58'], [0.6, '#3c5278'], [1, '#2f3c70']]));
  o += K(sm(HN), c.lg('rim3', 40, 0, 560, 0, [[0, '#ffd890', 0], [0.5, '#ffd890', 0.8], [1, '#ffd890', 0]]), 1.4, 0.85);
  o += P(blob(320, 194, 340, 9, r, { n: 9 }), c.bg('hz2', 0, 0, 0, 1, [[0, '#d8a8d0', 0], [0.5, '#d8a8d0', 0.4], [1, '#d8a8d0', 0]])) + litBand(c, HN, 18, 'lb2') + slopes(r, HN, 40, 6, 44, '#e0bc6c', '#2f4476');
  /* path ribbon: centre line with width */
  var pc = [[308, 266, 46], [326, 244, 33], [350, 228, 24], [338, 214, 17], [358, 202, 12], [378, 192, 8], [390, 183, 5]];
  var pl = [], pr = [];
  for (i = 0; i < pc.length; i++) { var pa = pc[Math.min(i + 1, pc.length - 1)], pb = pc[Math.max(i - 1, 0)], tx6 = pa[0] - pb[0], ty6 = pa[1] - pb[1], tl = Math.sqrt(tx6 * tx6 + ty6 * ty6) || 1, nx = -ty6 / tl, ny = tx6 / tl; pl.push([pc[i][0] + nx * pc[i][2] * 0.5, pc[i][1] + ny * pc[i][2] * 0.22]); pr.push([pc[i][0] - nx * pc[i][2] * 0.5, pc[i][1] - ny * pc[i][2] * 0.22]); }
  o += P(sm(pl) + cont(sm(pr.slice().reverse())) + 'Z', c.lg('pth', 0, 262, 0, 180, [[0, '#e0a47e'], [0.5, '#f2c488'], [1, '#ffdca0']]));
  o += K(sm(pl), '#fff0c0', 1, 0.75) + K(sm(pr), '#8c5a78', 1.2, 0.5);
  for (i = 0; i < 12; i++) { var pi2 = 0.5 + r() * 5, pi0 = Math.floor(pi2), ppx = lerp(pc[pi0][0], pc[Math.min(pi0 + 1, 6)][0], pi2 - pi0), ppy = lerp(pc[pi0][1], pc[Math.min(pi0 + 1, 6)][1], pi2 - pi0); o += P(blob(ppx + (r() - 0.5) * 10, ppy + (r() - 0.5) * 3, 1.4 + (ppy - 180) * 0.02, 0.7, r, { n: 5 }), i % 2 ? '#a8708a' : '#fff0c0', 'opacity=".75"'); }
  /* lone tree, rim lit from the sun on its right */
  var tx0 = 220, ty0 = 206;
  o += P('M' + pt(tx0 - 3, ty0 + 2) + 'L' + pt(tx0 + 4, ty0 + 2) + 'L' + pt(tx0 - 28, 260) + 'L' + pt(tx0 - 62, 260) + 'Z', '#2a2858', 'opacity=".42"');
  o += P('M' + pt(tx0 - 3.6, ty0 + 2) + 'Q' + pt(tx0 - 2, ty0 - 24) + ' ' + pt(tx0 - 3, ty0 - 46) + 'L' + pt(tx0 + 1.6, ty0 - 46) + 'Q' + pt(tx0 + 1.4, ty0 - 24) + ' ' + pt(tx0 + 4, ty0 + 2) + 'Z', '#33294e') + K('M' + pt(tx0 + 3, ty0 + 1) + 'Q' + pt(tx0 + 1.2, ty0 - 22) + ' ' + pt(tx0 + 1.2, ty0 - 44), '#f0b472', 0.9, 0.8);
  o += K('M' + pt(tx0 - 1, ty0 - 30) + 'Q' + pt(tx0 - 12, ty0 - 40) + ' ' + pt(tx0 - 24, ty0 - 50) + 'M' + pt(tx0 - 1, ty0 - 42) + 'Q' + pt(tx0 - 4, ty0 - 58) + ' ' + pt(tx0 - 2, ty0 - 70) + 'M' + pt(tx0, ty0 - 34) + 'Q' + pt(tx0 + 12, ty0 - 40) + ' ' + pt(tx0 + 22, ty0 - 52) + 'M' + pt(tx0 + 12, ty0 - 40) + 'Q' + pt(tx0 + 22, ty0 - 38) + ' ' + pt(tx0 + 29, ty0 - 38) + 'M' + pt(tx0 - 12, ty0 - 40) + 'Q' + pt(tx0 - 16, ty0 - 38) + ' ' + pt(tx0 - 19, ty0 - 34), '#33294e', 1.5, 1);
  var tg = c.og('tg', 0.7, 0.3, 0.9, [[0, '#6a6a70'], [0.45, '#3c4866'], [1, '#2a2c5c']]);
  var cl = [[-26, -54, 1], [-2, -74, 1.15], [23, -56, 1], [31, -38, 0.7], [-18, -34, 0.65]], oc = [[0, 0, 11, 7], [-8, 3, 7, 5], [8, 3, 8, 5.5]];
  for (i = 0; i < cl.length; i++) for (j = 0; j < 3; j++) o += P(blob(tx0 + cl[i][0] + oc[j][0] * cl[i][2] + 1.8, ty0 + cl[i][1] + oc[j][1] * cl[i][2] - 1.5, (oc[j][2] + 0.9) * cl[i][2], (oc[j][3] + 0.7) * cl[i][2], r, { n: 7, irr: 0.14 }), '#ffbe74');
  for (i = 0; i < cl.length; i++) for (j = 0; j < 3; j++) o += P(blob(tx0 + cl[i][0] + oc[j][0] * cl[i][2], ty0 + cl[i][1] + oc[j][1] * cl[i][2], oc[j][2] * cl[i][2], oc[j][3] * cl[i][2], r, { n: 7, irr: 0.14 }), tg);
  for (i = 0; i < 9; i++) o += P(blob(tx0 + 14 + r() * 26, ty0 - 82 + r() * 50, 1.3 + r() * 1.2, 0.8 + r() * 0.8, r, { n: 4 }), r() < 0.5 ? '#f2a860' : '#ffd890', 'opacity=".85"');
  for (i = 0; i < 8; i++) o += P(blob(tx0 + 33 + r() * 12, ty0 - 62 + r() * 40, 1.4, 0.8, r, { n: 4 }), '#ffd890', 'opacity=".8"');
  /* mid-ground tufts with lit edges */
  for (i = 0; i < 26; i++) {
    var gx = 20 + r() * 600, gy = 208 + r() * 28 + (gx - 320) * (gx - 320) * 0.00012;
    if (Math.abs(gx - 340) < 30 && gy > 214) continue;
    var gs = (gy - 196) / 50, nb = 3 + Math.floor(r() * 3);
    for (j = 0; j < nb; j++) o += bl(gx + j * 2.2, gy, (7 + r() * 8) * (0.6 + gs), '#2d4468', gx > 320);
  }
  for (i = 0; i < 12; i++) { var pq = pc[1 + (i % 5)], sgn = i % 2 ? 1 : -1, pxx = pq[0] + sgn * (pq[2] * 0.55 + 2 + r() * 4), pyy = pq[1] + 1 + r() * 2; for (j = 0; j < 3; j++) o += bl(pxx + j * 1.8, pyy, 6 + r() * 6 + pq[2] * 0.15, '#3a5a4a', sgn < 0); }
  /* drifting petals */
  var pcol = ['#ffb4c8', '#ffd7e0', '#ffc59a', '#fff0d0'];
  for (i = 0; i < 16; i++) o += U(c, 'bf', 170 + r() * 300, 50 + r() * 150, r() * 6.28, (0.07 + r() * 0.07) * (0.7 + (i % 3) * 0.2), null, pcol[i % 4]).replace('/>', ' fill-opacity=".9"/>');
  /* foreground hill and tall backlit grass */
  var FG = [[-10, 224], [60, 228], [130, 240], [210, 252], [260, 262], [400, 262], [470, 252], [550, 238], [650, 232]];
  o += P(hillPath(FG, 264), c.lg('hf', 0, 224, 0, 262, [[0, '#46604e'], [0.4, '#2f3c64'], [1, '#262a58']]));
  var gz = '', grd = ['#24394f', '#2f4c3a', '#4a5a40', '#2c3a5c'];
  for (i = 0; i < 80; i++) {
    var gx2 = -6 + i * 8.2 + (r() - 0.5) * 4, dd = Math.abs(gx2 - 320) / 330, Hh = 14 + 40 * Math.pow(dd, 1.2), gy2 = Math.min(262, yAt(FG, gx2) + 10 + r() * 4);
    var nb2 = 4;
    for (j = 0; j < nb2; j++) gz += bl(gx2 + (j - 2) * 2.3, gy2, Hh * (0.6 + r() * 0.7), grd[(i + j) % 4], gx2 > 320);
  }
  /* wildflowers (backlit, glowing) */
  var fcol = [['#ff7f9c', '#ffc2cc'], ['#ff9a4a', '#ffd69a'], ['#fff0c8', '#ffffff'], ['#c892dc', '#f0d4f8'], ['#ff8aa8', '#ffd0d8']];
  var fl = '';
  for (i = 0; i < 28; i++) {
    var fx = i < 8 ? 188 + r() * 40 : i < 16 ? 428 + r() * 44 : r() < 0.5 ? -4 + r() * 190 : 450 + r() * 194, dd2 = Math.abs(fx - 320) / 330, fyb = Math.min(262, yAt(FG, fx) + 12 + r() * 6), fh = 14 + 34 * dd2 + r() * 18, fcl = fcol[i % 5], fln = (r() - 0.5) * 8, fs = 0.8 + dd2 * 0.7 + r() * 0.3;
    var ftx = fx + fln, fty = fyb - fh;
    fl += K('M' + pt(fx, fyb) + 'Q' + pt(fx + fln * 0.2, fyb - fh * 0.6) + ' ' + pt(ftx, fty), '#2f5a3e', 1.1, 0.95) + K('M' + pt(fx + 0.6, fyb) + 'Q' + pt(fx + fln * 0.2 + 0.6, fyb - fh * 0.6) + ' ' + pt(ftx + 0.6, fty), '#d8c870', 0.4, 0.7);
    for (j = 0; j < 5; j++) fl += U(c, 'fp', ftx, fty, j * 1.2566 + r() * 0.3, 0.55 * fs, 0.5 * fs, fcl[j % 2]);
    fl += P(blob(ftx, fty, 1.4 * fs, 1.4 * fs, r, { n: 5 }), '#ffd46a');
    if (i % 3 === 0) fl += P(blob(ftx, fty, 9 * fs, 9 * fs, r, { n: 5, irr: 0.02 }), PG, 'opacity=".6"');
  }
  for (i = 0; i < 22; i++) { var cx2 = 190 + r() * 260, cy2 = yAt(FG, cx2) + 9 + r() * 4; for (j = 0; j < 3; j++) gz += bl(cx2 + j * 2, cy2, 9 + r() * 11, grd[(i + j) % 4], cx2 > 320); }
  o += gz + fl;
  /* pollen sparks */
  for (i = 0; i < 20; i++) { var pr = 2.2 + r() * 3; o += P(blob(130 + r() * 380, 90 + r() * 150, pr, pr, r, { n: 4, irr: 0.02 }), PG); }
  o += glow(c, 'bl', SX, SY, 120, '#ffd9a0', 0.2);
  var fil = blurF(u + 'mb', 3.4) + blurF(u + 'rb', 2.4) + blurF(u + 'sb', 1.6);
  return wrap(c, o, fil);
}

var mine = { 8: s8, 14: s14 };
A.scene = function (n) { return mine[n] ? mine[n]('x3c3' + (++cc) + '_') : base(n); };
})();
