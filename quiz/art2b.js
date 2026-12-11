/* QUIZ1 art override b: scene 7 (Sunbeam Forest) and scene 10 (Shells by the Sea). Loaded after art.js. */
(function () {
  var A = window.QUIZ_ART; if (!A) return;
  var base = A.scene, cnt = 0;
  var INK = '#3a2c26';

  /* ---------- tools ---------- */
  function RNG(seed) { var a = (seed * 2654435761) >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  var INTM = 0, HP = 0;
  function F(n) { return INTM && !HP ? Math.round(n) : Math.round(n * 10) / 10; }
  function pt(x, y) { return F(x) + ',' + F(y); }
  function sm(p, closed, k) {
    k = k == null ? 1 : k; var n = p.length, d = 'M' + pt(p[0][0], p[0][1]), m = closed ? n : n - 1;
    for (var i = 0; i < m; i++) {
      var p0 = p[closed ? (i - 1 + n) % n : Math.max(i - 1, 0)], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[closed ? (i + 2) % n : Math.min(i + 2, n - 1)];
      d += 'C' + pt(p1[0] + (p2[0] - p0[0]) / 6 * k, p1[1] + (p2[1] - p0[1]) / 6 * k) + ' ' + pt(p2[0] - (p3[0] - p1[0]) / 6 * k, p2[1] - (p3[1] - p1[1]) / 6 * k) + ' ' + pt(p2[0], p2[1]);
    }
    return d + (closed ? 'Z' : '');
  }
  function blob(cx, cy, rx, ry, r, o) {
    o = o || {}; var n = o.n || 7, irr = o.irr == null ? 0.13 : o.irr, rot = o.rot || 0, a0 = r() * 6.283, p = [], cs = Math.cos(rot), sn = Math.sin(rot);
    for (var i = 0; i < n; i++) { var a = a0 + i / n * 6.2832, k = 1 + (r() - 0.5) * 2 * irr, x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k; p.push([cx + x * cs - y * sn, cy + x * sn + y * cs]); }
    return sm(p, true);
  }
  function Ctx(u, seed) {
    var c = { u: u, r: RNG(seed), defs: [] };
    function stops(st) { var s = ''; for (var i = 0; i < st.length; i++) s += '<stop offset="' + st[i][0] + '" stop-color="' + st[i][1] + '"' + (st[i][2] != null ? ' stop-opacity="' + st[i][2] + '"' : '') + '/>'; return s; }
    c.lg = function (n, x1, y1, x2, y2, st) { c.defs.push('<linearGradient id="' + u + n + '" gradientUnits="userSpaceOnUse" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' + stops(st) + '</linearGradient>'); return 'url(#' + u + n + ')'; };
    c.lb = function (n, x1, y1, x2, y2, st) { c.defs.push('<linearGradient id="' + u + n + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' + stops(st) + '</linearGradient>'); return 'url(#' + u + n + ')'; };
    c.rg = function (n, cx, cy, rad, st) { c.defs.push('<radialGradient id="' + u + n + '" gradientUnits="userSpaceOnUse" cx="' + cx + '" cy="' + cy + '" r="' + rad + '">' + stops(st) + '</radialGradient>'); return 'url(#' + u + n + ')'; };
    c.rb = function (n, st, fx, fy) { c.defs.push('<radialGradient id="' + u + n + '" cx=".5" cy=".5" r=".5"' + (fx != null ? ' fx="' + fx + '" fy="' + fy + '"' : '') + '>' + stops(st) + '</radialGradient>'); return 'url(#' + u + n + ')'; };
    return c;
  }
  function P(d, fill, o) { o = o || {}; return '<path d="' + d + '" fill="' + fill + '"' + (o.op != null ? ' opacity="' + o.op + '"' : '') + (o.s ? ' stroke="' + o.s + '" stroke-width="' + (o.w || 0.8) + '" stroke-linejoin="round"' + (o.so != null ? ' stroke-opacity="' + o.so + '"' : '') : '') + '/>'; }
  function ink(d, w, op, col) { return '<path d="' + d + '" fill="none" stroke="' + (col || INK) + '" stroke-width="' + (w || 1) + '" stroke-linecap="round" stroke-linejoin="round" opacity="' + (op == null ? 0.6 : op) + '"/>'; }
  function wob(x0, y0, x1, y1, amp, r, n) {
    n = n || 4; var p = [[x0, y0]], dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L;
    for (var i = 1; i < n; i++) { var t = i / n, j = (r() - 0.5) * 2 * amp; p.push([x0 + dx * t + nx * j, y0 + dy * t + ny * j]); }
    p.push([x1, y1]); return sm(p, false);
  }
  function lf(x, y, L, W, ang) { var ca = Math.cos(ang), sa = Math.sin(ang); function T(a, b) { return pt(x + a * ca - b * sa, y + a * sa + b * ca); } return 'M' + T(0, 0) + 'C' + T(L * 0.25, -W) + ' ' + T(L * 0.7, -W * 0.8) + ' ' + T(L, 0) + 'C' + T(L * 0.7, W * 0.8) + ' ' + T(L * 0.25, W) + ' ' + T(0, 0) + 'Z'; }
  function lfq(x, y, L, W, ang) { var ca = Math.cos(ang), sa = Math.sin(ang); function T(a, b) { return pt(x + a * ca - b * sa, y + a * sa + b * ca); } return 'M' + T(0, 0) + 'Q' + T(L * 0.45, -W * 1.3) + ' ' + T(L, 0) + 'Q' + T(L * 0.45, W * 1.3) + ' ' + T(0, 0) + 'Z'; }
  function vein(x, y, L, ang, bend) { var ca = Math.cos(ang), sa = Math.sin(ang); function T(a, b) { return pt(x + a * ca - b * sa, y + a * sa + b * ca); } return 'M' + T(0, 0) + 'Q' + T(L * 0.5, bend) + ' ' + T(L * 0.88, 0); }
  function pick(r, a) { return a[Math.floor(r() * a.length) % a.length]; }
  function G(flt, inner) { return '<g filter="url(#' + flt + ')">' + inner + '</g>'; }
  function svg(c, body, extra) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice"><defs>' + (extra || '') + c.defs.join('') + '</defs>' + body + '</svg>';
  }
  function wash(u, id, sc, f) { return '<filter id="' + u + id + '" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="' + (f || '.03') + '" numOctaves="2" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="' + sc + '" xChannelSelector="R" yChannelSelector="G"/></filter>'; }
  function blur(u, id, sd) { return '<filter id="' + u + id + '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="' + sd + '"/></filter>'; }
  var FULL = 'M-10,-10H650V266H-10Z';

  /* ================= SCENE 7: the Sunbeam Forest ================= */
  function trunk(r, x, base, w, o) {
    var ys = [], L = [], R = [], n = o.n || 6, top = -14, H = base - top, k;
    var fr = o.n === 3 ? [0, 0.5, 1] : [0, 0.35, 0.65, 0.82, 0.92, 1]; n = fr.length - 1;
    for (k = 0; k <= n; k++) {
      var q = fr[k], y = top + H * q, f = Math.pow(Math.max(0, (q - 0.74) / 0.26), 1.8) * (o.flare == null ? 0.7 : o.flare);
      var cx = x + (o.lean || 0) * q + Math.sin(k * 1.7 + x) * w * 0.03, hw = w / 2 * (1 + f) * (1 - 0.12 * (1 - q));
      ys.push(y); L.push(cx - hw + (r() - 0.5) * w * 0.04); R.push(cx + hw + (r() - 0.5) * w * 0.04);
    }
    return { ys: ys, L: L, R: R, w: w, base: base, top: top, H: H };
  }
  function at(tr, y, t) {
    var ys = tr.ys, i = 0; while (i < ys.length - 2 && ys[i + 1] < y) i++;
    var q = Math.max(0, Math.min(1, (y - ys[i]) / (ys[i + 1] - ys[i]))), l = tr.L[i] + (tr.L[i + 1] - tr.L[i]) * q, rr = tr.R[i] + (tr.R[i + 1] - tr.R[i]) * q;
    return l + (rr - l) * t;
  }
  function band(tr, t0, t1, y0, y1) {
    var p = [], q = [], y;
    for (y = y0; y <= y1 + 0.1; y += (y1 - y0) / 3) { p.push([at(tr, y, t0), y]); q.unshift([at(tr, y, t1), y]); }
    return sm(p.concat(q), true, 0.8);
  }
  function outline(tr) { var p = [], i; for (i = 0; i < tr.ys.length; i++) p.push([tr.L[i], tr.ys[i]]); for (i = tr.ys.length - 1; i >= 0; i--) p.push([tr.R[i], tr.ys[i]]); return sm(p, true, 0.85); }
  function edgeLine(tr, side, y0, y1) { var p = [], y; for (y = y0; y <= y1 + 0.1; y += (y1 - y0) / 3) p.push([at(tr, y, side), y]); return sm(p, false); }

  function drawTrunk(c, tr, G0, o) {
    var r = c.r, s = '', i, y, t, y1, p, mossC = ['#86ad43', '#a9c552', '#5f9040', '#c8d870'];
    s += P(outline(tr), G0.body);
    if (!o.noband) { s += P(band(tr, 0, 0.34, tr.top + 4, tr.base), G0.lit); s += P(band(tr, 0.66, 1, tr.top + 4, tr.base), G0.sh); }
    var bd = ['', '', ''];
    for (i = 0; i < o.bark; i++) {
      t = 0.04 + r() * 0.92; y = 4 + r() * (tr.base - 40); y1 = y + 20 + r() * 70; p = [];
      for (var yy = y; yy <= y1; yy += 26) p.push([at(tr, yy, t + (r() - 0.5) * 0.05), yy]);
      if (p.length < 3) continue;
      bd[t < 0.3 ? 0 : (r() < 0.5 ? 1 : 2)] += sm(p, false);
    }
    s += ink(bd[0], 0.9, 0.5, '#f0d98a') + ink(bd[1], 0.8, o.barkOp * 0.75, '#231a13') + ink(bd[2], 1.8, o.barkOp * 0.6, '#1c150f');
    var cd = '';
    for (i = 0; i < o.crack; i++) { y = 20 + r() * (tr.base - 30); t = 0.1 + r() * 0.8; var x0 = at(tr, y, t); cd += 'M' + pt(x0, y) + 'q' + pt(2 + r() * 5, 1 + r() * 2) + ' ' + pt(4 + r() * 7, (r() - 0.5) * 3); }
    s += ink(cd, 0.7, 0.4, '#2a1f18');
    var md = {}, mh = '';
    for (i = 0; i < o.moss; i++) {
      y = tr.base - 10 - Math.pow(r(), 1.3) * Math.min(tr.H * 0.45, 110); t = r() < 0.6 ? r() * 0.18 : r() * 0.6; if (y < 6) continue;
      var mx = at(tr, y, t), rr = 2 + r() * (o.mossS || 5), mc = pick(r, mossC);
      md[mc] = (md[mc] || '') + blob(mx, y, rr, rr * (t < 0.2 ? 2 : 0.8), r, { n: 5, irr: 0.25 });
      mh += blob(mx - rr * 0.2, y - rr * 0.3, rr * 0.4, rr * 0.5, r, { n: 4 });
    }
    for (i in md) s += '<path d="' + md[i] + '" fill="' + i + '" opacity=".88"/>';
    s += '<path d="' + mh + '" fill="#e6ef9a" opacity=".55"/>';
    if (!o.noband) s += ink(edgeLine(tr, 0.01, tr.top + 4, tr.base), 0.8, 0.35);
    s += ink(edgeLine(tr, 0.99, tr.top + 4, tr.base), 1.2, 0.5);
    if (o.rim) s += ink(edgeLine(tr, 0.03, tr.top + 4, tr.base), 1.1, 0.55, '#fff0b0');
    return s;
  }
  function root(c, tr, side, len, gy, ys0) {
    var r = c.r, x0 = at(tr, ys0, side ? 1 : 0), sg = side ? 1 : -1, x1 = x0 + sg * len, mid = ys0 + (gy - ys0) * 0.5;
    var top = [[x0, ys0], [x0 + sg * len * 0.22, mid - 10], [x0 + sg * len * 0.6, gy - 10], [x1, gy - 1]];
    var pts = top.concat([[x1 + sg * 3, gy + 3], [x0 + sg * len * 0.55, gy + 4], [x0 + sg * len * 0.15, gy + 8], [x0 - sg * 6, mid + 18]]);
    var s = P(sm(pts, true, 0.9), 'url(#' + c.u + 'rt)', { s: INK, w: 0.7, so: 0.45 });
    s += ink(sm(top, false), side ? 0.8 : 1.2, side ? 0.35 : 0.55, side ? '#1b1a14' : '#f1dc88');
    s += ink(sm([[x0 + sg * 4, ys0 + 14], [x0 + sg * len * 0.4, mid + 4], [x0 + sg * len * 0.8, gy - 3]], false), 0.7, 0.35, '#1b1a14');
    var md = ''; for (var i = 0; i < 4; i++) { var t = 0.15 + r() * 0.6; md += blob(x0 + sg * len * t * 0.8, ys0 + (gy - ys0) * t * 0.85 - 8, 3 + r() * 4, 2 + r() * 1.5, r, { n: 5, irr: 0.25 }); }
    return s + '<path d="' + md + '" fill="#8ab548" opacity=".9"/>';
  }
  function fern(c, x, y, len, a0, cols, nf, step) {
    HP = 1; var r = c.r, s = '', f, t, k;
    for (f = 0; f < nf; f++) {
      var a = a0 + (f - (nf - 1) / 2) * 0.62 + (r() - 0.5) * 0.18, L = len * (0.72 + r() * 0.36), sd = Math.sin(a) >= 0 ? 1 : -1, dr = 0.45 + r() * 0.3;
      var sx = Math.sin(a), cy = Math.cos(a);
      var fx = function (tt) { return x + sx * L * tt + sd * tt * tt * L * 0.3; }, fy = function (tt) { return y - cy * L * tt + tt * tt * L * dr; };
      var sp = []; for (t = 0; t <= 1.001; t += 0.2) sp.push([fx(t), fy(t)]);
      var lv = '', lc = ['', ''];
      for (t = 0.1; t <= 0.97; t += step) {
        var dx = fx(t + 0.02) - fx(t - 0.02), dy = fy(t + 0.02) - fy(t - 0.02), tg = Math.atan2(dy, dx), ll = len * 0.26 * Math.sin(Math.PI * Math.min(1, t * 0.95 + 0.08)) * (1 - t * 0.25);
        for (k = -1; k <= 1; k += 2) lc[k < 0 ? 0 : 1] += lfq(fx(t), fy(t), ll, ll * 0.34, tg + k * 1.1);
      }
      s += '<path d="' + lc[0] + '" fill="' + cols[0] + '"/><path d="' + lc[1] + '" fill="' + cols[1] + '"/>' + ink(sm(sp, false), 1, 0.7, cols[2]);
    }
    HP = 0; return s;
  }
  function mush(c, x, y, sz, cap, spots) {
    HP = 1; var r = c.r, s = '', w = 5 * sz, h = 7 * sz;
    s += P(blob(x + w * 0.5, y + 0.6 * sz, w * 1.2, 1.3 * sz, r, { n: 5 }), '#122a1a', { op: 0.3 });
    var st = 'M' + pt(x - 1.5 * sz, y) + 'C' + pt(x - 1.3 * sz, y - h * 0.4) + ' ' + pt(x - 1.1 * sz, y - h * 0.8) + ' ' + pt(x - 1.4 * sz, y - h) + 'L' + pt(x + 1.7 * sz, y - h) + 'C' + pt(x + 1.3 * sz, y - h * 0.7) + ' ' + pt(x + 1.5 * sz, y - h * 0.3) + ' ' + pt(x + 1.7 * sz, y) + 'Z';
    s += P(st, '#efe3c6', { s: INK, w: 0.5, so: 0.5 });
    s += P('M' + pt(x + 0.2 * sz, y) + 'L' + pt(x + 1.7 * sz, y) + 'C' + pt(x + 1.5 * sz, y - h * 0.4) + ' ' + pt(x + 1.3 * sz, y - h * 0.7) + ' ' + pt(x + 1.7 * sz, y - h) + 'L' + pt(x + 0.5 * sz, y - h) + 'Z', '#b79f7c', { op: 0.5 });
    var cy = y - h;
    var cp = 'M' + pt(x - w, cy + 0.6 * sz) + 'C' + pt(x - w * 1.05, cy - 5 * sz) + ' ' + pt(x - w * 0.3, cy - 6.4 * sz) + ' ' + pt(x + 0.2 * sz, cy - 6.2 * sz) + 'C' + pt(x + w * 0.9, cy - 6 * sz) + ' ' + pt(x + w * 1.15, cy - 2 * sz) + ' ' + pt(x + w, cy + 0.6 * sz) + 'C' + pt(x + w * 0.4, cy + 1.6 * sz) + ' ' + pt(x - w * 0.4, cy + 1.5 * sz) + ' ' + pt(x - w, cy + 0.6 * sz) + 'Z';
    s += P(cp, cap[0], { s: INK, w: 0.6, so: 0.55 });
    s += P('M' + pt(x - w, cy + 0.6 * sz) + 'C' + pt(x - w * 0.4, cy + 1.5 * sz) + ' ' + pt(x + w * 0.4, cy + 1.6 * sz) + ' ' + pt(x + w, cy + 0.6 * sz) + 'C' + pt(x + w * 0.4, cy - 0.4 * sz) + ' ' + pt(x - w * 0.4, cy - 0.4 * sz) + ' ' + pt(x - w, cy + 0.6 * sz) + 'Z', '#5e3d2b', { op: 0.6 });
    s += P('M' + pt(x + w * 0.2, cy - 5.6 * sz) + 'C' + pt(x + w * 0.95, cy - 5 * sz) + ' ' + pt(x + w * 1.1, cy - 2 * sz) + ' ' + pt(x + w, cy + 0.4 * sz) + 'C' + pt(x + w * 0.8, cy - 2 * sz) + ' ' + pt(x + w * 0.6, cy - 4 * sz) + ' ' + pt(x + w * 0.2, cy - 5.6 * sz) + 'Z', cap[1], { op: 0.55 });
    s += P('M' + pt(x - w * 0.8, cy - 2.2 * sz) + 'C' + pt(x - w * 0.6, cy - 4.4 * sz) + ' ' + pt(x - w * 0.3, cy - 5.5 * sz) + ' ' + pt(x - w * 0.05, cy - 5.7 * sz) + 'C' + pt(x - w * 0.4, cy - 4.6 * sz) + ' ' + pt(x - w * 0.65, cy - 3.4 * sz) + ' ' + pt(x - w * 0.8, cy - 2.2 * sz) + 'Z', '#fff6dc', { op: 0.45 });
    if (spots) { var sd = ''; for (var i = 0; i < 6; i++) sd += 'M' + pt(x + (r() - 0.55) * w * 1.4, cy - (1 + r() * 3.6) * sz) + 'h.1'; s += '<path d="' + sd + '" stroke="#fbf1d8" stroke-width="' + F(1.3 * sz) + '" stroke-linecap="round" opacity=".92"/>'; }
    HP = 0; return s;
  }
  function grass(c, x, y, n, h, cols, w) {
    var r = c.r, s = '', i, dd = {};
    for (i = 0; i < n; i++) {
      var a = (r() - 0.5) * 1.1, hh = h * (0.55 + r() * 0.6), bx = x + (r() - 0.5) * (w || 8), col = pick(r, cols);
      dd[col] = (dd[col] || '') + 'M' + pt(bx - 0.9, y) + 'Q' + pt(bx + Math.sin(a) * hh * 0.4, y - hh * 0.6) + ' ' + pt(bx + Math.sin(a) * hh * 0.9, y - hh) + 'L' + pt(bx + 0.9, y) + 'Z';
    }
    for (i in dd) s += '<path d="' + dd[i] + '" fill="' + i + '"/>';
    return s;
  }

  function forest(u) {
    INTM = 1;
    var c = Ctx(u, 7007), r = c.r, o = [], i, j, s;
    var gaps = [118, 188, 252, 322, 396, 468];
    var skyG = c.lg('sk', 0, 0, 0, 256, [[0, '#2c5a3a'], [0.28, '#6d9a54'], [0.55, '#cfd98c'], [0.75, '#c8d684'], [1, '#86a251']]);
    var gGold = c.rb('gg', [[0, '#fff3b6', 0.95], [0.4, '#f8dc7c', 0.45], [1, '#f6d070', 0]]);
    var tFar = c.lb('tf', 0, 0, 1, 0, [[0, '#d2dc94'], [0.5, '#a9bd72'], [1, '#86a164']]);
    var tMid = c.lb('tm', 0, 0, 1, 0, [[0, '#a6a65e'], [0.3, '#6b8641'], [0.7, '#3b5632'], [1, '#243b2a']]);
    var tNear = c.lb('tn', 0, 0, 1, 0, [[0, '#9a8650'], [0.22, '#675c3a'], [0.6, '#363a2b'], [1, '#18271c']]);
    var lit = c.lb('lt', 0, 0, 1, 0, [[0, '#ffefa6', 0.6], [1, '#ffefa6', 0]]);
    var sh = c.lb('sh', 0, 0, 1, 0, [[0, '#10282c', 0], [1, '#10282c', 0.5]]);
    var shaft = c.lb('sf', 0, 0, 0, 1, [[0, '#fff4be', 0], [0.12, '#fff0b0', 0.6], [0.55, '#ffe99a', 0.38], [0.85, '#ffe48c', 0.12], [1, '#ffe48c', 0.06]]);
    var shaft2 = c.lb('s2', 0, 0, 0, 1, [[0, '#ffffff', 0], [0.15, '#fffbe0', 0.75], [0.55, '#fff4c0', 0.45], [0.85, '#ffeea0', 0.12], [1, '#ffeea0', 0.05]]);
    var hazeG = c.lg('hz', 0, 80, 0, 190, [[0, '#e8e8a0', 0], [0.55, '#e6e6a0', 0.55], [1, '#d3dc90', 0.85]]);
    var gndG = c.lg('gn', 0, 172, 0, 256, [[0, '#a8bd62'], [0.18, '#6e9a40'], [0.55, '#3d7234'], [1, '#1b3d26']]);
    var vig = c.rb('vg', [[0.55, '#0d2418', 0], [1, '#0d2418', 0.6]]);
    var rtG = c.lb('rt', 0, 0, 0, 1, [[0, '#6e6542'], [0.5, '#3d3b2a'], [1, '#1d2519']]);
    var mossG = c.lb('mg', 0, 0, 0, 1, [[0, '#c4d86a'], [0.35, '#86ad43'], [1, '#456d34']]);
    var logG = c.lb('lg', 0, 0, 0, 1, [[0, '#6f6040'], [0.4, '#443826'], [1, '#1a1814']]);
    var cutG = c.rb('cg', [[0, '#e9cf93'], [0.7, '#c9a468'], [1, '#8f6a45']], 0.35, 0.35);
    var G0n = { body: tNear, lit: lit, sh: sh }, G0m = { body: tMid, lit: lit, sh: sh }, G0f = { body: tFar, lit: lit, sh: sh };
    var fx = '<filter id="' + u + 'bl1" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="2"/></filter>' + blur(u, 'bl2', 2.6) + blur(u, 'bl3', 5) + wash(u, 'ws', 2.4, '.022');
    // sky + haze
    o.push(P(FULL, skyG));
    o.push(P(blob(240, 40, 260, 120, r, { n: 8, irr: 0.04 }), gGold, { op: 0.9 }));
    for (i = 0; i < gaps.length; i++) o.push(P(blob(gaps[i] + 8, 0, 34 + r() * 14, 40, r, { n: 6 }), gGold, { op: 0.95 }));
    // far trunks (blurred)
    s = '';
    var fd = '', fl = '';
    for (i = 0; i < 16; i++) {
      var fxp = -10 + i * 44 + (r() - 0.5) * 24, fw = 4.5 + r() * 5, ln = (r() - 0.5) * 8;
      fd += 'M' + pt(fxp - fw, -10) + 'Q' + pt(fxp - fw * 0.8 + ln, 90) + ' ' + pt(fxp - fw * 1.5 + ln, 172) + 'L' + pt(fxp + fw * 1.5 + ln, 172) + 'Q' + pt(fxp + fw * 0.8 + ln, 90) + ' ' + pt(fxp + fw, -10) + 'Z';
      fl += 'M' + pt(fxp - fw * 0.5, -10) + 'Q' + pt(fxp - fw * 0.4 + ln, 90) + ' ' + pt(fxp - fw * 0.8 + ln, 172);
    }
    s = '<path d="' + fd + '" fill="' + tFar + '" opacity=".6"/><path d="' + fl + '" stroke="#f3f0b0" stroke-width="2" fill="none" opacity=".5"/>';
    o.push(G(u + 'bl1', s));
    o.push(P(FULL, hazeG, { op: 0.8 }));
    // mid trunks
    var mids = [[60, 190, 26, 6], [150, 186, 20, -4], [236, 184, 14, 3], [410, 184, 16, -3], [488, 188, 22, 5], [570, 192, 28, -5], [350, 180, 10, 0], [612, 190, 24, 4]];
    s = '';
    for (i = 0; i < mids.length; i++) { var mt = trunk(r, mids[i][0], mids[i][1], mids[i][2], { flare: 0.9, n: 6, lean: mids[i][3] }); s += drawTrunk(c, mt, G0m, { bark: 4, barkOp: 0.5, crack: 2, moss: 2, mossS: 3, noband: 1 }); }
    o.push(s);
    o.push(P(FULL, hazeG, { op: 0.4 }));
    // ground (watercolor filtered)
    var gp = [], gx;
    for (gx = -20; gx <= 660; gx += 60) gp.push([gx, 177 + Math.sin(gx / 83) * 3 + (r() - 0.5) * 5]);
    s = P(sm(gp, false) + 'L660,266L-20,266Z', gndG);
    s += P(blob(318, 218, 190, 34, r, { n: 8, irr: 0.06 }), mossG, { op: 0.5 });
    var gb = {};
    for (i = 0; i < 46; i++) {
      var bx = r() * 660 - 10, by = 182 + Math.pow(r(), 0.8) * 76, depth = (by - 176) / 80, br = (5 + r() * 14) * (0.35 + depth);
      var inC = Math.max(0, 1 - Math.abs(bx - 320) / 230);
      var cl = r() < 0.35 + inC * 0.35 ? pick(r, ['#9dc455', '#bdd566', '#8cb94c']) : pick(r, ['#4f8a3a', '#2f6a35', '#3d7a3a', '#27552e']);
      gb[cl] = (gb[cl] || '') + blob(bx, by, br, br * (0.22 + depth * 0.2), r, { n: 5, irr: 0.2 });
    }
    for (i in gb) s += '<path d="' + gb[i] + '" fill="' + i + '" opacity=".55"/>';
    var shd = '';
    for (i = 0; i < 6; i++) { var sx = 40 + i * 105 + r() * 30; shd += 'M' + pt(sx, 180) + 'L' + pt(sx + 22, 180) + 'L' + pt(sx + 110 + r() * 30, 252) + 'L' + pt(sx + 40, 252) + 'Z'; }
    s += '<path d="' + shd + '" fill="#10301f" opacity=".22"/>';
    o.push(G(u + 'ws', s));
    // ground details: grass, pebbles, small flowers
    s = '';
    for (i = 0; i < 24; i++) { var tx = r() * 640, ty = 184 + Math.pow(r(), 0.7) * 70, dpt = (ty - 176) / 80; s += grass(c, tx, ty, 5, 4 + dpt * 8, ['#7fae48', '#a3c75a', '#5b9040', '#c5db72'], 6 + dpt * 6); }
    o.push(s);
    // fallen mossy log (center-left)
    s = P(blob(292, 232, 96, 7, r, { n: 7 }), '#10261a', { op: 0.38 });
    var top = [[206, 207], [226, 201], [256, 199], [292, 202], [326, 200], [354, 204], [372, 208]], bot = [[374, 224], [350, 232], [310, 235], [270, 234], [236, 233], [210, 228]];
    s += P(sm(top.concat(bot), true, 0.9), logG, { s: INK, w: 0.9, so: 0.5 });
    var lb = ''; for (i = 0; i < 8; i++) { var ly = 208 + i * 3.1, lx0 = 214 + r() * 30; lb += wob(lx0, ly, lx0 + 40 + r() * 110, ly + (r() - 0.5) * 3, 1.3, r, 3); } s += ink(lb, 0.7, 0.35, '#1b140f');
    var mt1 = [[203, 208], [226, 201], [256, 199], [292, 202], [326, 200], [354, 204], [374, 210], [350, 212], [326, 209], [292, 211], [258, 208], [228, 210]];
    s += P(sm(mt1, true, 0.9), mossG, { s: '#2d4d2a', w: 0.5, so: 0.5 });
    var lm = ['', '', '']; for (i = 0; i < 21; i++) { var mx = 208 + r() * 164, my = 200 + r() * 7; lm[i % 3] += blob(mx, my, 3 + r() * 5, 2 + r() * 2.5, r, { n: 5, irr: 0.25 }); } s += '<path d="' + lm[0] + '" fill="#c7dc6e"/><path d="' + lm[1] + '" fill="#9cc457"/><path d="' + lm[2] + '" fill="#d9e785" opacity=".8"/>';
    var gg = ''; for (i = 0; i < 10; i++) { var gxx = 216 + r() * 150; gg += 'M' + pt(gxx, 205 + r() * 3) + 'l' + pt((r() - 0.5) * 3, -4 - r() * 4); } s += ink(gg, 0.7, 0.7, '#a7cd5c');
    s += P(blob(207, 217, 9, 14, r, { n: 8, irr: 0.07 }), cutG, { s: INK, w: 0.9, so: 0.55 });
    for (i = 1; i < 5; i++) s += ink(blob(207, 217, 9 - i * 1.7, 14 - i * 2.7, r, { n: 7, irr: 0.09 }), 0.5, 0.4, '#6a4a2c');
    s += P(blob(207, 217, 1.8, 3, r, { n: 5 }), '#4a301c', { op: 0.6 });
    s += P(blob(203, 213, 3, 5, r, { n: 5 }), '#fff3c4', { op: 0.5 });
    s += P(blob(358, 208, 6, 4, r, { n: 5 }), '#3a2b1e', { op: 0.8 });
    s += mush(c, 270, 201, 0.8, ['#e5a24a', '#fff0b4'], 0) + mush(c, 282, 200, 0.55, ['#d58a3c', '#ffe9a4'], 0) + mush(c, 322, 200, 0.6, ['#e5a24a', '#fff0b4'], 0);
    o.push(s);
    // mushrooms at the clearing + ferns
    s = mush(c, 392, 224, 1.7, ['#c8503a', '#ff9a78'], 1) + mush(c, 414, 230, 1.15, ['#d76448', '#ffa584'], 1) + mush(c, 372, 230, 0.85, ['#c8503a', '#ff9a78'], 1) + mush(c, 440, 224, 0.7, ['#e2b66a', '#fff0b4'], 0) + mush(c, 396, 234, 0.55, ['#d76448', '#ffa584'], 1);
    o.push(s);
    s = fern(c, 180, 232, 52, -0.45, ['#7ab04a', '#a6cf5c', '#2d5a2c'], 4, 0.17) + fern(c, 478, 232, 50, 0.45, ['#7ab04a', '#a6cf5c', '#2d5a2c'], 4, 0.17) + fern(c, 436, 205, 22, 0.3, ['#79ae52', '#a9cf66', '#2d5a2c'], 3, 0.2) + fern(c, 246, 214, 18, -0.3, ['#79ae52', '#a9cf66', '#2d5a2c'], 3, 0.2);
    o.push(s);
    // volumetric shafts (blurred)
    var sh1 = '', sh2 = '';
    for (i = 0; i < gaps.length; i++) {
      var gx0 = gaps[i], w0 = 10 + r() * 8, w1 = 30 + r() * 20, bx1 = gx0 + 104 + (r() - 0.5) * 14, k = (i % 2 ? 0.9 : 1);
      sh1 += P('M' + pt(gx0 - w0, -8) + 'L' + pt(gx0 + w0 + 8, -8) + 'L' + pt(bx1 + w1, 244) + 'L' + pt(bx1 - w1, 244) + 'Z', shaft, { op: 0.55 * k });
      sh2 += P('M' + pt(gx0 - w0 * 0.4, -8) + 'L' + pt(gx0 + w0 * 0.4 + 4, -8) + 'L' + pt(bx1 + w1 * 0.35, 238) + 'L' + pt(bx1 - w1 * 0.35, 238) + 'Z', shaft2, { op: 0.55 * k });
    }
    o.push(G(u + 'bl3', sh1)); o.push(G(u + 'bl2', sh2));
    // light pools on the ground
    s = '';
    var pools = [[236, 236, 52, 9], [296, 224, 62, 11], [356, 214, 70, 12], [424, 206, 54, 8], [500, 214, 46, 7]];
    for (i = 0; i < pools.length; i++) s += P(blob(pools[i][0], pools[i][1], pools[i][2], pools[i][3], r, { n: 7, irr: 0.06 }), gGold, { op: 0.7 });
    s += P(blob(330, 214, 120, 22, r, { n: 8, irr: 0.05 }), gGold, { op: 0.4 });
    o.push(s);
    // near trunks
    s = '';
    var nears = [[34, 268, 74, 4, 0], [104, 262, 30, -3, 1], [534, 262, 32, 3, 1], [598, 268, 82, -5, 0]];
    for (i = 0; i < nears.length; i++) {
      var nt = trunk(r, nears[i][0], nears[i][1], nears[i][2], { flare: 1.9, n: 6, lean: nears[i][3] }), big = nears[i][2] > 50;
      s += drawTrunk(c, nt, G0n, { bark: big ? 34 : 14, barkOp: 0.9, crack: big ? 18 : 6, moss: big ? 14 : 6, mossS: 6, rim: 1 });
      
    }
    o.push(s);
    // canopy
    s = '';
    for (i = 0; i < 26; i++) { var cx = -20 + i * 28 + (r() - 0.5) * 14; s += P(blob(cx, 6 + r() * 18, 32 + r() * 18, 28 + r() * 16, r, { n: 7, irr: 0.18 }), pick(r, ['#16361f', '#1d4727', '#25552c']), { op: 0.96 }); }
    o.push(s);
    var cols1 = ['#2c6330', '#3a7a36', '#4f8f3c', '#6aa244', '#86b650'], lg = ['', '', '', '', ''], vs = '';
    for (i = 0; i < 33; i++) {
      var ccx = -10 + i * 21 + (r() - 0.5) * 12, ccy = 26 + r() * 26 - Math.sin(i * 0.7) * 6, near = 0;
      for (j = 0; j < gaps.length; j++) if (Math.abs(ccx - gaps[j]) < 20) near = 1;
      if (near && r() < 0.8) continue;
      for (j = 0; j < 5; j++) {
        var la = r() * 6.283, ll = 11 + r() * 12, lxx = ccx + (r() - 0.5) * 10, lyy = ccy + (r() - 0.5) * 9, ci = Math.floor(r() * 3) + (r() < 0.3 + (ccx < 300 ? 0.12 : 0) ? 2 : 0);
        lg[ci] += lfq(lxx, lyy, ll, ll * 0.34, la);
        if (j < 1) vs += ink(vein(lxx, lyy, ll, la, (r() - 0.5) * 2), 0.4, 0.35, '#10301a');
      }
    }
    s = '';
    for (i = 0; i < 5; i++) s += '<path d="' + lg[i] + '" fill="' + cols1[i] + '" stroke="#12301c" stroke-width=".35" stroke-opacity=".5"/>';
    o.push(s + vs);
    // rim of gold along canopy gaps
    s = '';
    for (i = 0; i < gaps.length; i++) for (j = 0; j < 4; j++) s += P(lf(gaps[i] + (r() - 0.3) * 30, 20 + r() * 10, 12 + r() * 8, 4.5, 0.6 + r() * 2), '#e8d56a', { op: 0.75 });
    o.push(s);
    // hanging sprigs foreground
    s = '';
    function sprig(x0, y0, ang, n, len, col) {
      var q = '', k, px = x0, py = y0, a = ang, vv = '';
      for (k = 0; k < n; k++) {
        var ll = len * (1 - k * 0.04), sd = k % 2 ? 1 : -1;
        q += P(lf(px, py, ll, ll * 0.36, a + sd * 0.8), pick(r, col), { s: '#0f2a18', w: 0.5, so: 0.6 }); vv += ink(vein(px, py, ll, a + sd * 0.8, sd * 1.2), 0.5, 0.45, '#0f2a18');
        px += Math.cos(a) * len * 0.6; py += Math.sin(a) * len * 0.6; a += 0.06;
      }
      return ink('M' + pt(x0, y0) + 'L' + pt(px, py), 1, 0.7, '#16301c') + q + vv;
    }
    s += sprig(560, 4, 1.7, 8, 18, ['#2c6330', '#3a7a36', '#1f4c2a']) + sprig(20, 2, 1.45, 7, 17, ['#2c6330', '#3a7a36', '#1f4c2a']) + sprig(150, 6, 1.6, 5, 11, ['#4f8f3c', '#6aa244']);
    o.push(s);
    // falling leaves + motes
    s = '';
    for (i = 0; i < 9; i++) { var fxx = 150 + r() * 360, fyy = 40 + r() * 170; s += P(lf(fxx, fyy, 6 + r() * 3, 2.4, r() * 6), pick(r, ['#e6c24e', '#c9d45a', '#e9a64c']), { op: 0.9, s: '#6a5420', w: 0.3 }); }
    var md = '';
    for (i = 0; i < 70; i++) md += 'M' + pt(110 + r() * 420, 20 + r() * 215) + 'h.1';
    s += '<path d="' + md + '" stroke="#fffbe0" stroke-width="1.7" stroke-linecap="round" opacity=".8"/>';
    o.push(s);
    // foreground ferns + grass framing
    s = fern(c, 18, 262, 70, 0.55, ['#20502c', '#2f6a35', '#12301c'], 4, 0.17) + fern(c, 628, 262, 66, -0.55, ['#20502c', '#2f6a35', '#12301c'], 4, 0.17) + fern(c, 150, 262, 40, 0.2, ['#2a5e30', '#3d7a3a', '#12301c'], 3, 0.2) + fern(c, 500, 264, 38, -0.2, ['#2a5e30', '#3d7a3a', '#12301c'], 3, 0.2);
    s += grass(c, 60, 258, 14, 24, ['#1b4326', '#2b6032', '#12301c'], 40) + grass(c, 580, 258, 14, 24, ['#1b4326', '#2b6032', '#12301c'], 40) + grass(c, 330, 258, 10, 12, ['#2b6032', '#3d7a3a'], 90);
    o.push(s);
    o.push(P(FULL, vig));
    INTM = 0;
    return svg(c, o.join(''), fx);
  }

  /* ================= SCENE 10: Shells by the Sea ================= */
  function tf(x, y, ang, sx, sy) { var ca = Math.cos(ang), sa = Math.sin(ang); return function (a, b) { a *= sx; b *= sy; return pt(x + a * ca - b * sa, y + a * sa + b * ca); }; }
  function scallop(c, x, y, R, ang) {
    var r = c.r, T = tf(x, y, ang, 1, 1), s = '', ribs = 11, i, a, a1, a2, A0 = -1.0, SP = 2.0;
    function pp(a, rr) { return T(Math.sin(a) * rr, -Math.cos(a) * rr * 0.92); }
    var out = [], k;
    for (k = 0; k <= ribs * 2; k++) { a = A0 + SP * k / (ribs * 2); out.push(pp(a, R * (k % 2 ? 1.04 : 0.97)).split(',').map(Number)); }
    function q(ax, ay) { return T(ax * R, ay * R).split(',').map(Number); }
    var pts = [q(-0.3, -0.02), q(-0.06, 0.08), q(0.06, 0.08), q(0.3, -0.02), q(0.3, -0.14)].concat(out.slice().reverse()).concat([q(-0.3, -0.14)]);
    s += P(blob(x + R * 0.18, y + R * 0.1, R * 0.95, R * 0.28, r, { n: 7, irr: 0.06 }), '#6b4a30', { op: 0.3 });
    s += P(sm(pts, true, 0.75), 'url(#' + c.u + 'sc)', { s: INK, w: 0.9, so: 0.7 });
    for (i = 0; i < ribs; i++) {
      a1 = A0 + SP * i / ribs; a2 = A0 + SP * (i + 1) / ribs; var am = (a1 + a2) / 2;
      var d = 'M' + T(0, 0.05 * R) + 'Q' + pp(a1 + 0.02, R * 0.5) + ' ' + pp(a1, R * 0.97) + 'Q' + pp(am, R * 1.1) + ' ' + pp(a2, R * 0.97) + 'Q' + pp(a2 - 0.02, R * 0.5) + ' ' + T(0, 0.05 * R) + 'Z';
      s += P(d, i % 2 ? '#f3c9a9' : '#fbe5cf', { op: 0.55 - (i > 6 ? 0.1 : 0) });
      s += ink('M' + T(0, 0.05 * R) + 'Q' + pp(a2 - 0.02, R * 0.5) + ' ' + pp(a2, R * 0.97), 0.55, 0.45, '#9b6a4e');
      s += ink('M' + T(0, 0.05 * R) + 'Q' + pp(am - 0.01, R * 0.5) + ' ' + pp(am, R * 1.0), 0.35, 0.22, '#fff6ea');
    }
    for (i = 1; i <= 4; i++) { var pa = []; for (k = 0; k <= 8; k++) { a = -0.95 + 1.9 * k / 8; pa.push(pp(a, R * (0.2 + i * 0.19)).split(',').map(Number)); } s += ink(sm(pa, false), 0.5, 0.22, '#9b6a4e'); }
    s += P('M' + T(-0.06 * R, 0.1 * R) + 'Q' + T(-0.5 * R, -0.35 * R) + ' ' + T(-0.82 * R, -0.62 * R) + 'Q' + T(-0.4 * R, -0.35 * R) + ' ' + T(-0.02 * R, 0.0) + 'Z', '#ffffff', { op: 0.3 });
    s += ink(sm(pts.slice(5, 5 + ribs * 2 + 1), false), 1.1, 0.35, '#fff6ea');
    return s;
  }
  function conch(c, x, y, L, ang) {
    var r = c.r, T = tf(x, y, ang, 1, 1), W = L * 0.27, s = '', i, m;
    function TT(a, b) { return T(a * L, b * W); }
    function PT(a, b) { return TT(a, b).split(',').map(Number); }
    function ell(cx, cy, hl, hh, k) { var p = []; for (var q = 0; q < 8; q++) { var a = q * 0.7854 + 0.2; p.push(PT(cx + Math.cos(a) * hl * (1 + (r() - 0.5) * 0.06), cy + Math.sin(a) * hh * (1 + (r() - 0.5) * 0.06))); } return sm(p, true); }
    var xc = [0.05, 0.14, 0.24, 0.35, 0.47], hl = [0.06, 0.08, 0.11, 0.14, 0.18], hh = [0.1, 0.2, 0.32, 0.46, 0.64];
    s += P(blob(x + L * 0.5, y + W * 1.1, L * 0.62, W * 0.55, r, { n: 7, irr: 0.06, rot: ang }), '#6b4a30', { op: 0.3 });
    var tail = [PT(0.7, -0.5), PT(0.86, -0.3), PT(1.04, 0.02), PT(0.9, 0.22), PT(0.74, 0.6)];
    s += P(sm(tail, true, 0.9), 'url(#' + c.u + 'cn)', { s: INK, w: 0.9, so: 0.7 });
    for (i = 0; i < 5; i++) {
      s += P(ell(xc[i], 0, hl[i], hh[i]), 'url(#' + c.u + 'cn)', { s: INK, w: 0.9, so: 0.7 });
      var sp = ''; for (m = 0; m < 3; m++) { var bx = xc[i] - hl[i] * 0.3 + m * hl[i] * 0.35; sp += 'M' + TT(bx, -hh[i] * 0.85) + 'Q' + TT(bx + 0.02, 0) + ' ' + TT(bx - 0.005, hh[i] * 0.8); }
      s += ink(sp, 0.5, 0.35, '#8a5c3c');
      s += P('M' + TT(xc[i] - hl[i] * 0.6, -hh[i] * 0.6) + 'Q' + TT(xc[i] - hl[i] * 0.1, -hh[i] * 0.98) + ' ' + TT(xc[i] + hl[i] * 0.5, -hh[i] * 0.78) + 'Q' + TT(xc[i], -hh[i] * 0.82) + ' ' + TT(xc[i] - hl[i] * 0.6, -hh[i] * 0.6) + 'Z', '#ffffff', { op: 0.5 });
    }
    s += P(ell(0.64, 0.02, 0.27, 1.0), 'url(#' + c.u + 'cn)', { s: INK, w: 1, so: 0.75 });
    var sp2 = ''; for (i = 0; i < 6; i++) { var by = -0.8 + i * 0.3; sp2 += 'M' + TT(0.42, by * 0.8) + 'Q' + TT(0.62, by * 0.95) + ' ' + TT(0.84, by * 0.55 + 0.1); }
    s += ink(sp2, 0.7, 0.4, '#8a5c3c');
    var kn = ''; for (m = 0; m < 6; m++) kn += 'M' + TT(0.43 + m * 0.02, -0.92 + m * 0.07) + 'q' + pt(1.4, -1.5) + ' ' + pt(2.8, 0.2) + 'q' + pt(-1.3, 1.4) + ' ' + pt(-2.8, -0.2) + 'Z';
    s += '<path d="' + kn + '" fill="#fff2dc" opacity=".65"/>';
    var ap = [PT(0.55, 0.28), PT(0.66, 0.06), PT(0.82, 0.14), PT(0.9, 0.4), PT(0.82, 0.7), PT(0.66, 0.78), PT(0.56, 0.58)];
    s += P(sm(ap, true, 0.9), 'url(#' + c.u + 'ap)', { s: '#fbe3cf', w: 1.8, so: 0.95 });
    s += ink(sm(ap, true, 0.9), 0.6, 0.45, '#7a3a34');
    s += P('M' + TT(0.6, 0.35) + 'Q' + TT(0.7, 0.2) + ' ' + TT(0.82, 0.3) + 'Q' + TT(0.72, 0.28) + ' ' + TT(0.6, 0.35) + 'Z', '#f4b0a0', { op: 0.6 });
    s += ink('M' + TT(0.46, -0.78) + 'Q' + TT(0.62, -1.0) + ' ' + TT(0.8, -0.82), 1.2, 0.5, '#ffffff');
    return s;
  }
  function cowrie(c, x, y, a, b, ang) {
    var r = c.r, T = tf(x, y, ang, 1, 1), s = '', i;
    var ring = [[-1, 0], [-0.8, -0.65], [-0.2, -1], [0.55, -0.9], [0.98, -0.3], [0.95, 0.35], [0.5, 0.92], [-0.25, 1], [-0.85, 0.6]].map(function (p) { return T(p[0] * a, p[1] * b).split(',').map(Number); });
    s += P(blob(x + a * 0.3, y + b * 0.85, a * 1.1, b * 0.4, r, { n: 6, irr: 0.07 }), '#6b4a30', { op: 0.32 });
    s += P(sm(ring, true), 'url(#' + c.u + 'cw)', { s: INK, w: 0.8, so: 0.7 });
    var inner = [[-0.85, 0.02], [-0.5, -0.5], [0.3, -0.55], [0.78, -0.2], [0.76, 0.22], [0.25, 0.55], [-0.5, 0.5]].map(function (p) { return T(p[0] * a, p[1] * b).split(',').map(Number); });
    s += P(sm(inner, true), '#f7e2cd', { op: 0.55 });
    s += ink('M' + T(-0.85 * a, 0.08 * b) + 'Q' + T(0, -0.22 * b) + ' ' + T(0.85 * a, 0.0), 2.4, 0.85, '#5a352c');
    s += ink('M' + T(-0.7 * a, 0.0) + 'Q' + T(0, -0.28 * b) + ' ' + T(0.7 * a, -0.05), 0.8, 0.5, '#b9877c');
    var tk = ''; for (i = 0; i < 10; i++) { var t = -0.78 + i * 0.17, yy = -0.15 * (1 - t * t) + 0.04; tk += 'M' + T(t * a, (yy - 0.08) * b) + 'L' + T(t * a, (yy - 0.34) * b) + 'M' + T(t * a, (yy + 0.1) * b) + 'L' + T(t * a, (yy + 0.34) * b); }
    s += ink(tk, 0.6, 0.75, '#7a4a3a');
    for (i = 0; i < 7; i++) s += P(blob(x + (r() - 0.5) * a * 1.5, y + (r() - 0.5) * b * 1.5, 0.7, 0.5, r, { n: 4 }), '#c79770', { op: 0.6 });
    s += P('M' + T(-0.8 * a, -0.45 * b) + 'Q' + T(-0.4 * a, -0.95 * b) + ' ' + T(0.2 * a, -0.95 * b) + 'Q' + T(-0.4 * a, -0.75 * b) + ' ' + T(-0.8 * a, -0.45 * b) + 'Z', '#ffffff', { op: 0.6 });
    return s;
  }
  function starfish(c, x, y, R, ang) {
    var r = c.r, s = '', i, p = [], T = tf(x, y, ang, 1, 0.72), k;
    for (i = 0; i < 5; i++) {
      var a = i * 1.2566 - 1.5708;
      p.push(T(Math.cos(a - 0.62) * R * 0.3, Math.sin(a - 0.62) * R * 0.3).split(',').map(Number));
      p.push(T(Math.cos(a - 0.2) * R * 0.78, Math.sin(a - 0.2) * R * 0.78).split(',').map(Number));
      p.push(T(Math.cos(a + 0.06) * R, Math.sin(a + 0.06) * R).split(',').map(Number));
      p.push(T(Math.cos(a + 0.26) * R * 0.74, Math.sin(a + 0.26) * R * 0.74).split(',').map(Number));
    }
    s += P(blob(x + R * 0.2, y + R * 0.3, R * 1.0, R * 0.55, r, { n: 7, irr: 0.07 }), '#6b4a30', { op: 0.3 });
    s += P(sm(p, true, 0.9), 'url(#' + c.u + 'sf)', { s: '#8f3a2a', w: 0.9, so: 0.75 });
    var dots = '';
    for (i = 0; i < 5; i++) {
      var a2 = i * 1.2566 - 1.5708 + 0.05;
      s += ink('M' + T(Math.cos(a2) * R * 0.15, Math.sin(a2) * R * 0.15) + 'L' + T(Math.cos(a2) * R * 0.88, Math.sin(a2) * R * 0.88), 0.7, 0.45, '#8f3a2a');
      for (k = 0; k < 7; k++) { var rr = R * (0.28 + k * 0.095); dots += 'M' + T(Math.cos(a2 + 0.07) * rr, Math.sin(a2 + 0.07) * rr) + 'h.1M' + T(Math.cos(a2 - 0.07) * rr, Math.sin(a2 - 0.07) * rr) + 'h.1'; }
    }
    s += '<path d="' + dots + '" stroke="#ffe6c8" stroke-width="1.5" stroke-linecap="round" opacity=".85"/>';
    s += P(blob(x, y, R * 0.17, R * 0.12, r, { n: 6 }), '#f9d3a8', { s: '#8f3a2a', w: 0.5, so: 0.5 });
    s += P('M' + T(-R * 0.1, -R * 0.1) + 'Q' + T(-R * 0.5, -R * 0.6) + ' ' + T(-R * 0.3, -R * 0.95) + 'Q' + T(-R * 0.55, -R * 0.5) + ' ' + T(-R * 0.1, -R * 0.1) + 'Z', '#ffffff', { op: 0.3 });
    return s;
  }
  function pebble(c, x, y, rx, ry, g) {
    var r = c.r, s = P(blob(x + rx * 0.45, y + ry * 0.55, rx * 1.05, ry * 0.6, r, { n: 6, irr: 0.06 }), '#6b4a30', { op: 0.3 });
    s += P(blob(x, y, rx, ry, r, { n: 7, irr: 0.07 }), 'url(#' + c.u + g + ')', { s: INK, w: 0.6, so: 0.45 });
    s += P(blob(x - rx * 0.3, y - ry * 0.35, rx * 0.4, ry * 0.25, r, { n: 5 }), '#ffffff', { op: 0.5 });
    if (r() > 0.4) s += '<path d="M' + pt(x + rx * 0.1, y + ry * 0.1) + 'h.1M' + pt(x + rx * 0.4, y - ry * 0.1) + 'h.1M' + pt(x - rx * 0.1, y + ry * 0.4) + 'h.1" stroke="#5b4a40" stroke-width=".9" stroke-linecap="round" opacity=".5"/>';
    return s;
  }
  function cloud(c, x, y, sc, fillA, fillB) {
    var r = c.r, i, bs = [], d1 = '', d2 = '', d3 = '';
    for (i = 0; i < 5; i++) bs.push([x + (i - 2) * 24 * sc + (r() - 0.5) * 8, y - Math.sin(i * 1.0 + 0.3) * 8 * sc, (22 + r() * 12) * sc, (11 + r() * 7) * sc]);
    for (i = 0; i < bs.length; i++) {
      d1 += blob(bs[i][0], bs[i][1] + 5 * sc, bs[i][2], bs[i][3], r, { n: 6, irr: 0.1 });
      d2 += blob(bs[i][0] - 2 * sc, bs[i][1], bs[i][2] * 0.92, bs[i][3] * 0.85, r, { n: 6, irr: 0.1 });
      d3 += blob(bs[i][0] - 7 * sc, bs[i][1] - 4 * sc, bs[i][2] * 0.5, bs[i][3] * 0.38, r, { n: 5 });
    }
    return '<path d="' + d1 + '" fill="' + fillB + '" opacity=".85"/><path d="' + d2 + '" fill="' + fillA + '"/><path d="' + d3 + '" fill="#fffdf6" opacity=".85"/>';
  }

  function sea(u) {
    var c = Ctx(u, 1010), r = c.r, o = [], i, j, s, x, y;
    function S(x) { return 150 + 9 * Math.sin(x / 95 + 0.6) + 4 * Math.sin(x / 33 + 1); }
    var skyG = c.lg('sk', 0, 0, 0, 92, [[0, '#6fbddb'], [0.45, '#b4e0e6'], [0.85, '#f2efd2'], [1, '#fbe9c6']]);
    var sunG = c.rb('sn', [[0, '#fffbe0', 0.95], [0.35, '#ffefb8', 0.5], [1, '#ffe8a0', 0]]);
    var seaG = c.lg('se', 0, 84, 0, 162, [[0, '#9ad0d4'], [0.1, '#52a6b8'], [0.38, '#3e9db0'], [0.66, '#67c4c0'], [0.9, '#a6e2d4'], [1, '#c9efdc']]);
    var wetG = c.lg('wt', 0, 140, 0, 205, [[0, '#8fbfc4'], [0.25, '#a9c9c0'], [0.55, '#d3c3a6'], [1, '#cdb08a']]);
    var sandG = c.lg('sa', 0, 175, 0, 256, [[0, '#f2dfb2'], [0.4, '#ecd3a0'], [0.8, '#dcb87f'], [1, '#c79f68']]);
    var cliffG = c.lb('cf', 0, 0, 0, 1, [[0, '#b6c3cf'], [0.55, '#ccd6d8'], [1, '#e6ebe4']]);
    var cliff2 = c.lb('c2', 0, 0, 0, 1, [[0, '#9fb3bb'], [0.7, '#b8c9ca'], [1, '#dde6dd']]);
    var cl1 = c.lb('c1', 0, 0, 0, 1, [[0, '#ffffff'], [1, '#f1f7f8']]), cl2 = c.lb('c3', 0, 0, 0, 1, [[0, '#e8f1f5'], [1, '#c9dce8']]);
    var scG = c.rb('sc', [[0, '#fff1e0'], [0.55, '#f5d4b8'], [1, '#e3a98a']], 0.3, 0.8);
    var cnG = c.lb('cn', 0, 0, 0, 1, [[0, '#f7ead2'], [0.5, '#e1c398'], [1, '#b98c62']]);
    var apG = c.rb('ap', [[0, '#8f4a46'], [0.6, '#d98c7e'], [1, '#f4c0ac']], 0.7, 0.3);
    var cwG = c.lb('cw', 0, 0, 0, 1, [[0, '#fbf0e0'], [0.55, '#ecd3b2'], [1, '#c99f76']]);
    var sfG = c.rb('sf', [[0, '#f9b58c'], [0.55, '#ee8660'], [1, '#d0583f']], 0.35, 0.35);
    var p1 = c.lb('p1', 0, 0, 1, 1, [[0, '#f0e6d8'], [0.5, '#cdbfae'], [1, '#8f8478']]), p2 = c.lb('p2', 0, 0, 1, 1, [[0, '#cfd9d6'], [0.5, '#9fb2b4'], [1, '#62767c']]), p3 = c.lb('p3', 0, 0, 1, 1, [[0, '#e4c9a8'], [0.5, '#c4a07c'], [1, '#85624a']]);
    var poolG = c.lb('pl', 0, 0, 0, 1, [[0, '#b2e6e0'], [0.5, '#6cc4c4'], [1, '#3e9ea8']]);
    var fx = wash(u, 'ws', 2.2, '.025') + blur(u, 'bl', 2.2);
    // sky
    o.push(P(FULL, skyG));
    o.push(P(blob(150, 20, 150, 90, r, { n: 8, irr: 0.04 }), sunG));
    s = cloud(c, 420, 30, 1.2, cl1, cl2) + cloud(c, 130, 52, 0.9, cl1, cl2) + cloud(c, 560, 62, 0.8, cl1, cl2) + cloud(c, 290, 16, 0.65, cl1, cl2);
    o.push(G(u + 'ws', s));
    // cliffs
    s = '';
    var cA = [[-20, 90], [-20, 52], [22, 40], [70, 38], [112, 46], [150, 56], [196, 70], [240, 84]];
    s += P(sm(cA, false, 0.55) + 'L240,92L-20,92Z', cliffG, { op: 0.9 });
    var cB = [[-20, 92], [-20, 66], [20, 58], [66, 60], [104, 70], [150, 82], [190, 90]];
    s += P(sm(cB, false, 0.55) + 'L190,94L-20,94Z', cliff2, { op: 0.95 });
    for (i = 0; i < 14; i++) { var vx = -10 + i * 14 + r() * 6, vy = 52 + r() * 10; s += ink('M' + pt(vx, vy) + 'q' + pt(2, 8 + r() * 6) + ' ' + pt(0.5, 16 + r() * 10), 0.6, 0.18, '#5f7284'); }
    s += P(sm([[-20, 52], [22, 40], [70, 38], [112, 46], [150, 56], [150, 60], [112, 50], [70, 43], [22, 45], [-20, 57]], true, 0.6), '#9dc09a', { op: 0.55 });
    var hB = [[500, 90], [530, 80], [566, 72], [610, 66], [660, 62]];
    s += P(sm(hB, false, 0.6) + 'L660,92L500,92Z', '#b5c4cc', { op: 0.8 });
    o.push(G(u + 'ws', s));
    // sea
    var sp = [], swp = [];
    for (x = -20; x <= 660; x += 40) sp.push([x, S(x)]);
    o.push(P('M-20,84L660,84L660,' + F(S(660)) + sm(sp.slice().reverse(), false).replace(/^M[^C]*/, '') + 'Z', seaG));
    // sun glints & ripples
    s = '';
    for (i = 0; i < 70; i++) { y = 88 + Math.pow(r(), 1.3) * 56; var lx = r() * 640, ll = 4 + (y - 84) * 0.16 * (0.5 + r()); s += 'M' + pt(lx, y) + 'h' + F(ll); }
    o.push('<path d="' + s + '" stroke="#e9fbf2" stroke-width="1" stroke-linecap="round" fill="none" opacity=".6"/>');
    s = '';
    for (i = 0; i < 26; i++) { y = 90 + r() * 50; var lx2 = r() * 640; s += 'M' + pt(lx2, y) + 'h' + F(6 + (y - 84) * 0.3 + r() * 6); }
    o.push('<path d="' + s + '" stroke="#2f8da3" stroke-width="1" stroke-linecap="round" fill="none" opacity=".35"/>');
    // sailboat
    s = '<g>';
    s += P('M' + pt(380, 96.5) + 'Q' + pt(405, 100) + ' ' + pt(428, 96) + 'Q' + pt(430, 94) + ' ' + pt(426, 94.4) + 'L' + pt(384, 94.2) + 'Q' + pt(380, 94.4) + ' ' + pt(380, 96.5) + 'Z', '#b4533f', { s: INK, w: 0.5, so: 0.6 });
    s += P('M' + pt(381, 95.2) + 'L' + pt(427, 94.8) + 'L' + pt(426, 95.8) + 'L' + pt(383, 96) + 'Z', '#f4ede0', { op: 0.9 });
    s += P('M' + pt(404, 93.6) + 'Q' + pt(398, 80) + ' ' + pt(401, 66) + 'Q' + pt(414, 78) + ' ' + pt(420, 93) + 'Z', '#fffaf0', { s: INK, w: 0.5, so: 0.5 });
    s += P('M' + pt(404, 93.6) + 'Q' + pt(406, 80) + ' ' + pt(401, 66) + 'Q' + pt(414, 78) + ' ' + pt(420, 93) + 'Z', '#d9dfe4', { op: 0.75 });
    s += P('M' + pt(402, 93.4) + 'Q' + pt(394, 84) + ' ' + pt(391, 76) + 'Q' + pt(386, 86) + ' ' + pt(383, 93.2) + 'Z', '#f6efe2', { s: INK, w: 0.5, so: 0.5 });
    s += ink('M' + pt(403, 94) + 'L' + pt(402.4, 64.5), 0.7, 0.8) + P('M' + pt(402.6, 64.6) + 'l6,2.2l-6,1.6Z', '#d9503f');
    s += P('M' + pt(384, 99) + 'Q' + pt(404, 101.5) + ' ' + pt(424, 99) + 'Q' + pt(404, 100.4) + ' ' + pt(384, 99) + 'Z', '#ffffff', { op: 0.55 }) + '</g>';
    o.push(s);
    // shallow: sand patches + caustics
    s = '';
    for (i = 0; i < 9; i++) { x = r() * 640; s += P(blob(x, S(x) - 6 - r() * 14, 26 + r() * 30, 3 + r() * 3, r, { n: 6 }), '#f0e2a8', { op: 0.3 }); }
    o.push(s);
    var cd = '';
    for (i = 0; i < 70; i++) {
      x = r() * 660 - 10; y = 114 + r() * 40; if (y > S(x) - 7) y = S(x) - 7 - r() * 12; var cs2 = 0.4 + (y - 100) / 70;
      cd += blob(x, y, (4 + r() * 5) * cs2, (1.6 + r() * 1.2) * cs2, r, { n: 5, irr: 0.35 });
    }
    o.push('<path d="' + cd + '" fill="none" stroke="#fff6c8" stroke-width=".7" opacity=".5"/>');
    // wave crest line
    var cr = [], q; for (x = -20; x <= 660; x += 50) cr.push([x, S(x) - 15 - Math.sin(x / 40) * 2]);
    o.push(ink(sm(cr, false), 1.6, 0.55, '#f2fffb'));
    // wet sand
    var wp = [], dp = []; for (x = -20; x <= 660; x += 40) { wp.push([x, S(x) + 26 + Math.sin(x / 26) * 4 + (r() - 0.5) * 6]); }
    o.push(P('M-20,' + F(S(-20)) + sm(sp, false).replace(/^M[^C]*/, '') + 'L660,266L-20,266Z', sandG));
    s = P('M-20,' + F(S(-20)) + sm(sp, false).replace(/^M[^C]*/, '') + 'L660,' + F(wp[wp.length - 1][1]) + sm(wp.slice().reverse(), false).replace(/^M[^C]*/, '') + 'Z', wetG);
    o.push(s);
    // reflections on wet sand
    s = '';
    s += P(blob(70, S(70) + 15, 70, 7, r, { n: 7 }), '#7f98aa', { op: 0.3 }) + P(blob(60, S(60) + 22, 46, 4, r, { n: 6 }), '#9fb3bd', { op: 0.3 });
    s += P(blob(430, S(430) + 14, 38, 5, r, { n: 6 }), '#ffffff', { op: 0.42 }) + P(blob(240, S(240) + 17, 54, 5, r, { n: 6 }), '#ffffff', { op: 0.4 }) + P(blob(560, S(560) + 12, 46, 4, r, { n: 6 }), '#ffffff', { op: 0.36 });
    s += P(blob(150, S(150) + 14, 20, 12, r, { n: 7, irr: 0.1 }), c.rb('gl', [[0, '#fffbe0', 0.8], [1, '#fffbe0', 0]]), { op: 0.9 });
    s += P(blob(404, S(404) + 20, 5, 12, r, { n: 6 }), '#fbe4d8', { op: 0.3 });
    o.push(G(u + 'bl', s));
    // sand ripples + grains
    s = '';
    for (i = 0; i < 24; i++) { y = 186 + r() * 70; x = r() * 600; s += 'M' + pt(x, y) + 'q' + pt(14, -2 - r() * 3) + ' ' + pt(30 + r() * 30, (r() - 0.5) * 3); }
    o.push('<path d="' + s + '" fill="none" stroke="#b78e5a" stroke-width=".8" stroke-linecap="round" opacity=".28"/>');
    s = '';
    for (i = 0; i < 22; i++) { y = 187 + r() * 70; x = r() * 600; s += 'M' + pt(x + 1, y + 1.2) + 'q' + pt(14, -2 - r() * 3) + ' ' + pt(30 + r() * 30, (r() - 0.5) * 3); }
    o.push('<path d="' + s + '" fill="none" stroke="#fff5da" stroke-width=".9" stroke-linecap="round" opacity=".45"/>');
    var gr = '', gl = '';
    for (i = 0; i < 260; i++) { x = r() * 640; y = 172 + Math.pow(r(), 0.7) * 84; gr += 'M' + pt(x, y) + 'h.1'; }
    for (i = 0; i < 140; i++) { x = r() * 640; y = 174 + r() * 82; gl += 'M' + pt(x, y) + 'h.1'; }
    o.push('<path d="' + gr + '" stroke="#a37a4a" stroke-width="1" stroke-linecap="round" opacity=".35"/><path d="' + gl + '" stroke="#fffaf0" stroke-width="1.1" stroke-linecap="round" opacity=".6"/>');
    // retreating wave film + foam edge
    s = '';
    var fp = [], fb = '';
    for (x = -20; x < 660; x += 11) {
      var fy = S(x), dx = 11, sc2 = 3 + r() * 5;
      fb += (x === -20 ? 'M-20,' + F(fy - 2) : '') + 'Q' + pt(x + dx / 2, fy + sc2 + 3) + ' ' + pt(x + dx, S(x + dx) + 1);
    }
    var topLine = ''; for (x = 640; x >= -20; x -= 40) topLine += 'L' + pt(x, S(x) - 5 - Math.sin(x / 13) * 1.5);
    o.push(P(fb + topLine + 'Z', '#ffffff', { op: 0.96, s: '#79c8c6', w: 0.9, so: 0.7 }));
    o.push(P(fb + 'L660,' + F(S(660) + 12) + 'L-20,' + F(S(-20) + 12) + 'Z', c.lg('sw', 0, 140, 0, 175, [[0, '#d6f4ee', 0.65], [1, '#d6f4ee', 0]]), { op: 0.9 }));
    var bw = '', ba = '';
    for (i = 0; i < 70; i++) { x = r() * 660 - 10; y = S(x) + (r() - 0.35) * 9; var bb = blob(x, y, 0.8 + r() * 1.8, 0.6 + r() * 1.2, r, { n: 4 }); if (r() > 0.4) bw += bb; else ba += bb; }
    o.push('<path d="' + bw + '" fill="#ffffff" stroke="#6cbcbc" stroke-width=".3"/><path d="' + ba + '" fill="#bfeee8" stroke="#6cbcbc" stroke-width=".3"/>');
    var tr = [], tl = '';
    for (x = -20; x <= 660; x += 25) { tr.push(x); }
    for (i = 0; i < tr.length - 1; i++) if (r() < 0.8) tl += 'M' + pt(tr[i] + r() * 6, S(tr[i]) + 15 + Math.sin(tr[i] / 20) * 2) + 'q' + pt(8 + r() * 6, -2) + ' ' + pt(16 + r() * 10, 0.5);
    o.push('<path d="' + tl + '" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>');
    // seaweed on sand
    s = '';
    for (i = 0; i < 3; i++) { x = 120 + i * 190 + r() * 40; y = S(x) + 20 + r() * 6; var sw = [[x, y], [x + 8, y - 3], [x + 16, y + 1], [x + 25, y - 2], [x + 34, y + 2]]; s += ink(sm(sw, false), 2.4, 0.8, '#6b6a35') + ink(sm(sw, false), 0.8, 0.7, '#a7a458'); for (j = 0; j < 5; j++) s += P(blob(x + j * 7, y + (j % 2 ? 2 : -3), 2, 1.1, r, { n: 5 }), '#8c8a44', { op: 0.9 }); }
    o.push(s);
    // tide pool (left)
    s = P(blob(176, 228, 46, 11, r, { n: 9, irr: 0.1 }), '#a98b6c', { op: 0.6 });
    s += P(blob(176, 228, 38, 8.2, r, { n: 9, irr: 0.12 }), poolG, { s: '#7a5f46', w: 0.9, so: 0.6 });
    s += P(blob(166, 225, 20, 3.4, r, { n: 7 }), '#e9fbf5', { op: 0.45 }) + P(blob(188, 231, 14, 2, r, { n: 6 }), '#ffffff', { op: 0.3 });
    var pc = ''; for (i = 0; i < 12; i++) { var px = 148 + r() * 56, py = 224 + r() * 9; pc += blob(px, py, 4 + r() * 3, 1.3 + r(), r, { n: 5, irr: 0.3 }); }
    s += '<path d="' + pc + '" fill="none" stroke="#fffbe2" stroke-width=".7" opacity=".6"/>';
    for (i = 0; i < 4; i++) { var wx = 160 + i * 9, wy = 230; s += ink(sm([[wx, wy], [wx - 1.5, wy - 3], [wx + 1, wy - 6]], false), 1.4, 0.8, '#3d8a55'); }
    s += P(blob(190, 229, 3.2, 1.7, r, { n: 6 }), '#f08a8c', { op: 0.9 }) + P(blob(184, 231, 2, 1.1, r, { n: 5 }), '#f6b3a0', { op: 0.9 });
    s += pebble(c, 139, 226, 6, 3.6, 'p3') + pebble(c, 213, 232, 7, 4, 'p2') + pebble(c, 160, 237, 5, 2.8, 'p1') + pebble(c, 205, 220, 4, 2.4, 'p1');
    o.push(s);
    // shells and pebbles (center)
    s = '';
    s += pebble(c, 376, 244, 7, 4, 'p2') + pebble(c, 288, 245, 5, 2.8, 'p1') + pebble(c, 512, 232, 8, 4.4, 'p3') + pebble(c, 534, 242, 5, 2.8, 'p2') + pebble(c, 268, 192, 3.5, 2, 'p3') + pebble(c, 505, 206, 4, 2.2, 'p1') + pebble(c, 436, 238, 4, 2.2, 'p3');
    s += conch(c, 226, 210, 80, 0.3);
    s += scallop(c, 346, 228, 44, 0.08);
    s += starfish(c, 462, 206, 25, 0.35);
    s += cowrie(c, 408, 242, 17, 10, -0.2);
    s += cowrie(c, 300, 190, 7, 4.2, 0.5);
    var fg1 = '', fg2 = '';
    for (i = 0; i < 16; i++) { x = 120 + r() * 440; y = 192 + r() * 60; fg1 += blob(x, y, 1.6 + r() * 2.2, 0.9 + r() * 1, r, { n: 5, irr: 0.3 }); fg2 += 'M' + pt(x - 1, y - 0.5) + 'h2'; }
    s += '<path d="' + fg1 + '" fill="#fbf1e2" stroke="#a98562" stroke-width=".4" stroke-opacity=".6"/><path d="' + fg2 + '" stroke="#d99a8a" stroke-width=".5" opacity=".7"/>';
    o.push(s);
    // foreground: dune grass + boulder, vignette
    s = '';
    function sedge(x0, y0, n, h, cols) {
      var q = '', k, dd = {};
      for (k = 0; k < n; k++) {
        var a = (r() - 0.5) * 1.6 + (x0 < 320 ? 0.25 : -0.25), hh = h * (0.5 + r() * 0.7), bx = x0 + (r() - 0.5) * 14, col = pick(r, cols);
        dd[col] = (dd[col] || '') + 'M' + pt(bx - 1, y0) + 'Q' + pt(bx + Math.sin(a) * hh * 0.4, y0 - hh * 0.6) + ' ' + pt(bx + Math.sin(a) * hh * 1.0 + a * 6, y0 - hh * 0.95) + 'Q' + pt(bx + Math.sin(a) * hh * 0.4 + 1, y0 - hh * 0.55) + ' ' + pt(bx + 1, y0) + 'Z';
      }
      for (k in dd) q += '<path d="' + dd[k] + '" fill="' + k + '"/>';
      return q;
    }
    s += sedge(14, 262, 18, 58, ['#a8a24c', '#c4bc62', '#8a8a3e', '#d8cf78']) + sedge(40, 262, 10, 36, ['#a8a24c', '#8a8a3e', '#c4bc62']) + sedge(618, 262, 18, 60, ['#a8a24c', '#c4bc62', '#8a8a3e', '#d8cf78']) + sedge(596, 262, 8, 34, ['#a8a24c', '#8a8a3e']);
    s += P(blob(560, 262, 54, 22, r, { n: 8, irr: 0.07 }), c.lb('bo', 0, 0, 1, 1, [[0, '#d9d6cc'], [0.5, '#a3a8a6'], [1, '#6a7478']]), { s: INK, w: 0.9, so: 0.5 });
    s += P(blob(545, 252, 24, 7, r, { n: 6 }), '#ffffff', { op: 0.4 });
    o.push(s);
    o.push(P(FULL, c.rb('vg', [[0.6, '#5a3d2a', 0], [1, '#5a3d2a', 0.28]])));
    return svg(c, o.join(''), fx);
  }

  var mine = { 7: forest, 10: sea };
  A.scene = function (n) { return mine[n] ? mine[n]('x' + n + 'b' + (++cnt) + '_') : base(n); };
})();
