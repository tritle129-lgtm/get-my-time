/* QUIZ1 art redraw, scenes 11 (Soft Rain) and 17 (Fireflies on the River). Loaded after art.js. */
(function () {
  var A = window.QUIZ_ART; if (!A) return;
  var base = A.scene, c = 0;

  function RNG(seed) { var a = (seed * 2654435761) >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function f(n) { return Math.round(n * 10) / 10; }
  function L(a, b, t) { return a + (b - a) * t; }
  function P(p) { return f(p[0]) + ' ' + f(p[1]); }
  // smooth Catmull-Rom through points -> path data
  function sm(pts, closed) {
    var n = pts.length, d = 'M' + P(pts[0]), i, p0, p1, p2, p3;
    var end = closed ? n : n - 1;
    for (i = 0; i < end; i++) {
      p0 = pts[closed ? (i - 1 + n) % n : Math.max(i - 1, 0)]; p1 = pts[i]; p2 = pts[(i + 1) % n]; p3 = pts[closed ? (i + 2) % n : Math.min(i + 2, n - 1)];
      d += 'C' + P([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]) + ' ' + P([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]) + ' ' + P(p2);
    }
    return d + (closed ? 'Z' : '');
  }
  function poly(pts) { var d = 'M' + P(pts[0]), i; for (i = 1; i < pts.length; i++) d += 'L' + P(pts[i]); return d + 'Z'; }
  // slightly irregular oval as a closed path
  function ov(cx, cy, rx, ry, r, j) {
    var pts = [], k, a, q = j || 0.06;
    for (k = 0; k < 8; k++) { a = k / 8 * 6.2832; pts.push([cx + Math.cos(a) * rx * (1 + (r() - .5) * q * 2), cy + Math.sin(a) * ry * (1 + (r() - .5) * q * 2)]); }
    return sm(pts, true);
  }
  function lin(id, x1, y1, x2, y2, st) {
    var s = '', i; for (i = 0; i < st.length; i++) s += '<stop offset="' + st[i][0] + '" stop-color="' + st[i][1] + '"' + (st[i][2] != null ? ' stop-opacity="' + st[i][2] + '"' : '') + '/>';
    return '<linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' + s + '</linearGradient>';
  }
  function rad(id, cx, cy, rr, st) {
    var s = '', i; for (i = 0; i < st.length; i++) s += '<stop offset="' + st[i][0] + '" stop-color="' + st[i][1] + '"' + (st[i][2] != null ? ' stop-opacity="' + st[i][2] + '"' : '') + '/>';
    return '<radialGradient id="' + id + '" gradientUnits="userSpaceOnUse" cx="' + cx + '" cy="' + cy + '" r="' + rr + '">' + s + '</radialGradient>';
  }
  // grass blades: one path of tapered blades
  function blades(r, x0, y0, n, h, spread, lean) {
    var d = '', i, x, hh, w, tx, ty, l;
    for (i = 0; i < n; i++) {
      x = x0 + (r() - .5) * spread; hh = h * (.45 + r() * .75); w = .8 + r() * 1.3; l = lean + (r() - .5) * h * .5;
      tx = x + l; ty = y0 - hh;
      d += 'M' + f(x - w) + ' ' + f(y0) + 'Q' + f(x - w * .3 + l * .15) + ' ' + f(y0 - hh * .6) + ' ' + f(tx) + ' ' + f(ty) + 'Q' + f(x + w * .9 + l * .3) + ' ' + f(y0 - hh * .5) + ' ' + f(x + w) + ' ' + f(y0) + 'Z';
    }
    return d;
  }
  function stars(r, n, y1, y2, x1, x2) {
    var d = '', i; for (i = 0; i < n; i++) d += 'M' + f(L(x1, x2, r())) + ' ' + f(L(y1, y2, r())) + 'l.01 0';
    return d;
  }

  /* ============================== 11 SOFT RAIN ============================== */
  function s11(u) {
    var r = RNG(1101), o = [], defs = [], i, j, k, t, d;
    function T(a) { return (1 - 1 / (1 + 1.8 * a)) / (1 - 1 / 2.8); }
    // wall point: side -1 left, 1 right; uu 0 near .. 1 far; v 0 floor .. 1 eave line
    function top(side, tt) { return L(side < 0 ? 6 : 14, 94, tt); }
    function bot(tt) { return L(226, 152, tt); }
    function W(side, uu, v) {
      var tt = T(uu), x = -20 + 282 * tt; if (side > 0) x = 660 - 282 * tt + 0;
      var tp = top(side, tt), bt = bot(tt);
      return [x, bt + (tp - bt) * v];
    }
    function Q(side, u1, u2, v1, v2) { return poly([W(side, u1, v1), W(side, u2, v1), W(side, u2, v2), W(side, u1, v2)]); }
    function curveU(side, a, b, v, n) { var p = [], q; for (q = 0; q <= n; q++) p.push(W(side, L(a, b, q / n), v)); return p; }
    function eave(side, uu) { var tt = T(uu), w = W(side, uu, 1); return [w[0] - side * L(16, 3, tt), w[1] + L(9, 2, tt)]; }
    function ridge(side, uu) { var tt = T(uu), w = W(side, uu, 1); return [w[0] + side * L(34, 5, tt), w[1] - L(78, 22, tt)]; }
    var VX = 320;

    defs.push(lin(u + 'sky', 0, 0, 0, 160, [[0, '#9fb0bf'], [.45, '#bcc9d3'], [1, '#d3dce1']]));
    defs.push(lin(u + 'wallL', 0, 0, 270, 0, [[0, '#3a4650'], [.6, '#56636d'], [1, '#7a8a95']]));
    defs.push(lin(u + 'wallR', 640, 0, 370, 0, [[0, '#3a4650'], [.6, '#56636d'], [1, '#7a8a95']]));
    defs.push(lin(u + 'plast', 0, 0, 0, 1, [[0, '#9ea9ad'], [1, '#7f8b90']]));
    defs.push(lin(u + 'roofL', 0, 20, 0, 110, [[0, '#7f909c'], [.5, '#566774'], [1, '#34414c']]));
    defs.push(lin(u + 'ground', 0, 150, 0, 256, [[0, '#a8b6c1'], [.35, '#7d8d9a'], [1, '#4e5d6b']]));
    defs.push(lin(u + 'pud', 0, 0, 0, 1, [[0, '#d5dfe6'], [.55, '#a9bac6'], [1, '#7c8e9c']]));
    defs.push(rad(u + 'glow', 0, 0, 1, [[0, '#ffe7a8', .95], [.35, '#ffc866', .5], [1, '#ffb347', 0]]));
    defs.push(rad(u + 'win', 0, 0, 1, [[0, '#fff3c4'], [.6, '#ffd37a'], [1, '#f2a644']]));
    defs.push(lin(u + 'spillv', 0, 0, 0, 1, [[0, '#ffd37a', .95], [.5, '#ffc15a', .45], [1, '#ffb347', 0]]));
    defs.push(rad(u + 'mist', 320, 128, 190, [[0, '#e6edf0', .95], [.5, '#d4dee4', .6], [1, '#c3d0d8', 0]]));
    defs.push(lin(u + 'noren', 0, 0, 0, 1, [[0, '#3f5a86'], [1, '#27385a']]));
    defs.push(lin(u + 'vig', 0, 0, 0, 256, [[0, '#2c3944', .55], [.22, '#2c3944', 0], [.8, '#2c3944', 0], [1, '#26323d', .45]]));
    defs.push('<filter id="' + u + 'wash" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".022 .04" numOctaves="2" seed="5" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.5" xChannelSelector="R" yChannelSelector="G"/></filter>');
    defs.push('<filter id="' + u + 'blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>');
    defs.push('<filter id="' + u + 'blur2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6"/></filter>');

    // sky
    o.push('<rect width="640" height="256" fill="url(#' + u + 'sky)"/>');
    // sky mottling (soft cloud blotches)
    d = '';
    for (i = 0; i < 9; i++) d += ov(r() * 640, 12 + r() * 60, 50 + r() * 70, 9 + r() * 12, r, .15);
    o.push('<path d="' + d + '" fill="#8fa1af" opacity=".28" filter="url(#' + u + 'blur)"/>');

    // ---- far end of the lane: faded small houses, a tiny far lamp, mist
    o.push('<g filter="url(#' + u + 'wash)">');
    o.push('<path d="M236 108L272 96L296 90L330 86L360 92L392 100L408 150L236 152Z" fill="#8e9eab"/>');
    o.push('<path d="M262 104Q300 76 336 82Q376 90 402 108L396 112Q360 98 336 96Q300 92 270 112Z" fill="#6f808d"/>');
    o.push('<path d="M246 150L248 116L300 114L302 150Z" fill="#a1afba"/><path d="M312 150L314 104L372 100L376 150Z" fill="#97a7b3"/>');
    o.push('<path d="M326 130L342 129L343 144L327 145Z" fill="#ffd98a" opacity=".85"/>');
    o.push('<path d="M262 124L274 123L275 136L263 137Z" fill="#ffe3a0" opacity=".7"/>');
    o.push('<path d="M300 86Q312 60 324 70Q340 50 352 78Q362 70 366 92Z" fill="#7d9088" opacity=".5"/>');
    o.push('</g>');

    // ---- ground
    o.push('<path d="M-20 226L262 152L378 152L660 226L660 256L-20 256Z" fill="url(#' + u + 'ground)"/>');
    // stones in rows
    var rows = 10, ys = [], rw;
    for (i = 0; i <= rows; i++) ys.push(152 + 106 * Math.pow(i / rows, 1.75));
    function gx(y, q) { var w = L(116, 760, (y - 152) / 106); return 320 + (q - .5) * w; }
    d = ''; var dl = '', dh = '', fills = [];
    for (i = 0; i < rows; i++) {
      var qn = 5 + Math.floor(i * .9), off = r() * .5, q0 = -1.4 + off * .2;
      for (j = 0; j < qn * 3; j++) {
        var qa = -1.0 + (j + (i % 2) * .5) / qn * 1.0, qb = qa + (.8 + r() * .35) / qn, y1 = ys[i] + (r() - .5) * .8, y2 = ys[i + 1] + (r() - .5) * 1.2;
        if (gx(y1, qb) < -30 || gx(y1, qa) > 670) continue;
        var pa = [gx(y1, qa), y1], pb = [gx(y1, qb) - 1, y1], pc = [gx(y2, qb) - 1.5, y2 - .8], pd = [gx(y2, qa), y2 - .8];
        var tone = r(), col = tone < .33 ? '#8c9ca9' : tone < .66 ? '#7a8b99' : '#96a6b2';
        fills.push('<path d="' + poly([pa, pb, pc, pd]) + '" fill="' + col + '" opacity="' + f(.35 + r() * .35) + '"/>');
        dh += 'M' + P([pa[0] + 1.5, pa[1] + .8]) + 'L' + P([pb[0] - 1, pb[1] + .8]);
        dl += 'M' + P(pb) + 'L' + P(pc);
      }
    }
    o.push('<g>' + fills.join('') + '</g>');
    o.push('<path d="' + dl + '" fill="none" stroke="#3e4d5a" stroke-width=".9" opacity=".5"/>');
    o.push('<path d="' + dh + '" fill="none" stroke="#dfe9ef" stroke-width=".8" opacity=".35"/>');

    // ---- walls (left, right)
    function wall(side, p) {
      var g = [], w0, w1, a, b, dd, q, tt;
      var edgeTop = curveU(side, 0, 1, 1, 14), edgeBot = curveU(side, 0, 1, 0, 14);
      g.push('<path d="' + poly(edgeTop.concat(edgeBot.slice().reverse())) + '" fill="url(#' + u + (side < 0 ? 'wallL' : 'wallR') + ')"/>');
      // plaster panel (upper), wooden lower
      g.push('<path d="' + Q(side, 0, 1, .46, .93) + '" fill="url(#' + u + 'plast)" opacity=".62"/>');
      // wet stains (vertical streaks from the eave)
      dd = '';
      for (q = 0; q < 16; q++) { var uu = r(), pa = W(side, uu, .93), pb = W(side, uu, .5 + r() * .3); dd += 'M' + P(pa) + 'L' + P(pb); }
      g.push('<path d="' + dd + '" stroke="#4d5b66" stroke-width="2.4" opacity=".16" fill="none"/>');
      // planks (lower) and posts
      dd = '';
      for (q = 0; q <= 46; q++) { var uq = q / 46; a = W(side, uq, 0); b = W(side, uq, .46); dd += 'M' + P(a) + 'L' + P(b); }
      g.push('<path d="' + dd + '" stroke="#26313a" stroke-width=".7" opacity=".55" fill="none"/>');
      // plank color wash
      g.push('<path d="' + Q(side, 0, 1, 0, .46) + '" fill="#4a3e35" opacity=".28"/>');
      // wood grain
      dd = '';
      for (q = 0; q < 40; q++) { var uu2 = r(), v2 = r() * .42; a = W(side, uu2, v2); b = W(side, Math.min(1, uu2 + .02 + r() * .03), v2 + (r() - .5) * .03); dd += 'M' + P(a) + 'L' + P(b); }
      g.push('<path d="' + dd + '" stroke="#1f2a32" stroke-width=".6" opacity=".4" fill="none"/>');
      // beams: rail at .46, base, posts
      dd = sm(curveU(side, 0, 1, .46, 6)); dd += sm(curveU(side, 0, 1, .93, 6)); dd += sm(curveU(side, 0, 1, .06, 6));
      g.push('<path d="' + dd + '" stroke="#2a2420" stroke-width="2" fill="none" opacity=".75"/>');
      for (q = 0; q < p.posts.length; q++) {
        var ua = p.posts[q]; g.push('<path d="' + Q(side, ua, ua + .028, 0, 1) + '" fill="#2b2622" opacity=".82"/>');
      }
      if (p.door) {
        var dr0 = p.door, k1 = W(side, dr0[0], .05), k2 = W(side, dr0[1], .05), k3 = W(side, dr0[1], .66), k4 = W(side, dr0[0], .66), kk = '', m2;
        g.push('<path d="' + poly([k1, k2, k3, k4]) + '" fill="#5b4332"/>');
        for (m2 = 1; m2 < 4; m2++) { var ud = L(dr0[0], dr0[1], m2 / 4); kk += 'M' + P(W(side, ud, .05)) + 'L' + P(W(side, ud, .66)); }
        for (m2 = 1; m2 < 5; m2++) { var vd = L(.05, .66, m2 / 5); kk += 'M' + P(W(side, dr0[0], vd)) + 'L' + P(W(side, dr0[1], vd)); }
        g.push('<path d="' + kk + '" stroke="#2a1d14" stroke-width=".9" fill="none" opacity=".8"/>');
        g.push('<path d="' + poly([k1, k2, k3, k4]) + '" fill="none" stroke="#231a14" stroke-width="2"/>');
        g.push('<path d="' + poly([k4, k3, [k3[0] + side * 3, k3[1] - 6], [k4[0] + side * 3, k4[1] - 6]]) + '" fill="#a98b6a" opacity=".4"/>');
      }
      // windows
      for (q = 0; q < p.wins.length; q++) {
        var wd = p.wins[q], c1 = W(side, wd[0], wd[2]), c2 = W(side, wd[1], wd[2]), c3 = W(side, wd[1], wd[3]), c4 = W(side, wd[0], wd[3]);
        var cxm = (c1[0] + c3[0]) / 2, cym = (c1[1] + c3[1]) / 2, sz = Math.abs(c2[0] - c1[0]);
        // glow on wall around the window
        g.push('<path d="' + ov(cxm, cym, sz * 1.5 + 14, Math.abs(c1[1] - c4[1]) * 1.2 + 12, r, .05) + '" fill="url(#' + u + 'glow)" transform="translate(0 0)" opacity=".0"/>');
        g.push('<path d="' + poly([c1, c2, c3, c4]) + '" fill="url(#' + u + 'win)"/>');
        // shoji lattice
        dd = ''; var nx = wd[4], ny = 3, m;
        for (m = 0; m <= nx; m++) { var uu3 = L(wd[0], wd[1], m / nx); dd += 'M' + P(W(side, uu3, wd[2])) + 'L' + P(W(side, uu3, wd[3])); }
        for (m = 0; m <= ny; m++) { var vv3 = L(wd[2], wd[3], m / ny); dd += 'M' + P(W(side, wd[0], vv3)) + 'L' + P(W(side, wd[1], vv3)); }
        g.push('<path d="' + dd + '" stroke="#5a3e24" stroke-width="1.1" fill="none" opacity=".85"/>');
        g.push('<path d="' + poly([c1, c2, c3, c4]) + '" fill="none" stroke="#2a2018" stroke-width="2"/>');
        // sill + small eave
        g.push('<path d="' + poly([[c4[0] - side * 2, c4[1] - 2], [c3[0] + side * 2, c3[1] - 2], [c3[0] + side * 2, c3[1] + 2], [c4[0] - side * 2, c4[1] + 2]]) + '" fill="#2a2420" opacity=".8"/>');
      }
      return g.join('');
    }
    var lw = wall(-1, { door: [.33, .46], posts: [.08, .3, .62, .9], wins: [[.55, .78, .52, .84, 4], [.12, .24, .52, .8, 3]] });
    var rwall = wall(1, { posts: [.05, .27, .66, .93], wins: [[.7, .88, .5, .82, 3], [.06, .16, .52, .8, 3]] });
    o.push('<g filter="url(#' + u + 'wash)">' + lw + rwall + '</g>');

    // ---- roofs with rows of curved tiles
    function roof(side, nCols, uA, uB) {
      var g = [], q, e0, e1, r0, r1, tt, dd = '', sc = '', hi = '', rowsD = '';
      var cols = [];
      for (q = 0; q <= nCols; q++) cols.push(L(uA, uB, Math.pow(q / nCols, 1)));
      // soffit (dark underside)
      var wtop = curveU(side, uA, uB, 1, 12), etip = [];
      for (q = 0; q <= 12; q++) etip.push(eave(side, L(uA, uB, q / 12)));
      g.push('<path d="' + poly(wtop.concat(etip.slice().reverse())) + '" fill="#232b32"/>');
      // roof body
      var rp = []; for (q = 0; q <= 12; q++) rp.push(ridge(side, L(uA, uB, q / 12)));
      g.push('<path d="' + poly(etip.concat(rp.slice().reverse())) + '" fill="url(#' + u + 'roofL)"/>');
      for (q = 0; q < nCols; q++) {
        e0 = eave(side, cols[q]); e1 = eave(side, cols[q + 1]); r0 = ridge(side, cols[q]); r1 = ridge(side, cols[q + 1]);
        if (q % 2) g.push('<path d="' + poly([e0, e1, r1, r0]) + '" fill="#26333d" opacity=".34"/>');
        else hi += 'M' + P([L(e0[0], r0[0], .12), L(e0[1], r0[1], .12)]) + 'L' + P([L(e0[0], r0[0], .93), L(e0[1], r0[1], .93)]);
        dd += 'M' + P(e0) + 'L' + P(r0);
        tt = Math.abs(e1[0] - e0[0]);
        sc += 'M' + P(e0) + 'Q' + P([(e0[0] + e1[0]) / 2, (e0[1] + e1[1]) / 2 + Math.min(5, tt * .5)]) + ' ' + P(e1);
      }
      // tile rows
      var fr = [.22, .42, .62, .8];
      for (q = 0; q < fr.length; q++) { var pr = []; for (j = 0; j <= 10; j++) { var ue = L(uA, uB, j / 10), ea = eave(side, ue), ri = ridge(side, ue); pr.push([L(ea[0], ri[0], fr[q]), L(ea[1], ri[1], fr[q])]); } rowsD += sm(pr); }
      g.push('<path d="' + dd + '" stroke="#202c35" stroke-width=".8" opacity=".6" fill="none"/>');
      g.push('<path d="' + rowsD + '" stroke="#1d2830" stroke-width=".9" opacity=".42" fill="none"/>');
      g.push('<path d="' + hi + '" stroke="#c9d6df" stroke-width="1" opacity=".38" fill="none"/>');
      g.push('<path d="' + sc + '" stroke="#171f26" stroke-width="1.6" fill="none"/>');
      g.push('<path d="' + sc + '" stroke="#aebdc8" stroke-width=".7" fill="none" opacity=".55" transform="translate(0 -1.2)"/>');
      // ridge cap
      g.push('<path d="' + sm(rp) + '" stroke="#18222a" stroke-width="3.2" fill="none"/>');
      g.push('<path d="' + sm(rp) + '" stroke="#9fb0bc" stroke-width="1" fill="none" opacity=".6" transform="translate(0 -1.4)"/>');
      // drips
      var dr = '', dots = '';
      for (q = 0; q < nCols * 2; q++) {
        var ud = L(uA, uB, r()), ed = eave(side, ud), ln = L(34, 8, T(ud)) * (.5 + r() * .7);
        dr += 'M' + P([ed[0], ed[1] + 4]) + 'L' + P([ed[0] + .3, ed[1] + 4 + ln]);
        dots += 'M' + P([ed[0] + .3, ed[1] + 6 + ln]) + 'l.01 0';
      }
      g.push('<path d="' + dr + '" stroke="#e6eff4" stroke-width=".8" opacity=".6" fill="none"/>');
      g.push('<path d="' + dots + '" stroke="#f4f9fb" stroke-width="2.4" stroke-linecap="round" opacity=".85" fill="none"/>');
      return g.join('');
    }
    o.push('<g filter="url(#' + u + 'wash)">' + roof(-1, 21, 0, 1) + roof(1, 21, 0, 1) + '</g>');

    // ---- window light spilling on the wet ground (soft, warm)
    function spill(side, ua, ub) {
      var a = W(side, ua, 0), b = W(side, ub, 0), cx = (a[0] + b[0]) / 2;
      var fanx = side < 0 ? 1 : -1;
      return '<path d="' + poly([a, b, [b[0] + fanx * 110, b[1] + 70], [a[0] + fanx * 40, a[1] + 86]]) + '" fill="url(#' + u + 'spillv)"/>';
    }
    o.push('<g filter="url(#' + u + 'blur)">' + spill(-1, .55, .78) + spill(1, .7, .88) + spill(-1, .12, .24) + '</g>');
    // glow bloom behind windows
    var wg = [W(-1, .66, .68), W(1, .79, .66), W(-1, .18, .66), W(1, .11, .66)];
    d = '';
    for (i = 0; i < wg.length; i++) d += '<path d="' + ov(0, 0, 1, 1, r, 0) + '" fill="url(#' + u + 'glow)" transform="translate(' + f(wg[i][0]) + ' ' + f(wg[i][1]) + ') scale(' + (i < 2 ? 56 : 74) + ' ' + (i < 2 ? 46 : 60) + ')" opacity="' + (i < 2 ? .95 : .8) + '"/>';
    o.push(d);

    // ---- shop on the right: sign board, noren curtain, jars
    (function () {
      var u1 = .3, u2 = .66, g = [];
      var a = W(1, u1, .78), b = W(1, u2, .78), c1 = W(1, u1, .95), c2 = W(1, u2, .95);
      g.push('<path d="' + poly([c1, c2, b, a]) + '" fill="#4f3d2e"/><path d="' + sm([a, W(1, .48, .78), b]) + '" stroke="#b69b78" stroke-width="1" fill="none" opacity=".7"/>');
      // sign glyph strokes
      var gl = '', gx0 = W(1, .38, .86), gx1 = W(1, .58, .86);
      gl += 'M' + P(gx0) + 'Q' + P([(gx0[0] + gx1[0]) / 2, gx0[1] - 3]) + ' ' + P(gx1);
      gl += 'M' + P(W(1, .43, .81)) + 'L' + P(W(1, .43, .93)) + 'M' + P(W(1, .5, .81)) + 'L' + P(W(1, .5, .93));
      g.push('<path d="' + gl + '" stroke="#f1dfb8" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".85"/>');
      // doorway dark with warm light behind
      var d1 = W(1, .33, .06), d2 = W(1, .63, .06), d3 = W(1, .63, .72), d4 = W(1, .33, .72);
      g.push('<path d="' + poly([d1, d2, d3, d4]) + '" fill="#2a1f17"/>');
      g.push('<path d="' + poly([d1, d2, d3, d4]) + '" fill="url(#' + u + 'glow)" opacity=".7" transform="translate(0 0)"/>');
      // noren: rod + 3 panels with slits
      var rt = .7, rb = .3, uA = .34, uB = .62, pw = (uB - uA) / 3, q;
      g.push('<path d="' + sm([W(1, uA - .015, rt + .03), W(1, uB + .015, rt + .03)]) + '" stroke="#2a1d14" stroke-width="2.4" fill="none"/>');
      for (q = 0; q < 3; q++) {
        var ua = uA + q * pw + .004, ub = uA + (q + 1) * pw - .004;
        var sway = (q - 1) * .012, pts = [W(1, ua, rt), W(1, ub, rt), [W(1, ub, rb)[0] + 2 + q, W(1, ub, rb)[1] + 2], [W(1, ua, rb)[0] - 1 + q, W(1, ua, rb)[1] + 4 + q * 2]];
        var bm = [(pts[3][0] + pts[2][0]) / 2 + 1, (pts[3][1] + pts[2][1]) / 2 + 3];
        g.push('<path d="M' + P(pts[0]) + 'L' + P(pts[1]) + 'L' + P(pts[2]) + 'Q' + P(bm) + ' ' + P(pts[3]) + 'Z" fill="url(#' + u + 'noren)"/>');
        var fold = ''; for (j = 1; j < 4; j++) { var uf = L(ua, ub, j / 4); fold += 'M' + P(W(1, uf, rt - .02)) + 'L' + P(W(1, uf + sway, rb + .05)); }
        g.push('<path d="' + fold + '" stroke="#1c2a47" stroke-width=".8" opacity=".5" fill="none"/>');
        g.push('<path d="M' + P(pts[0]) + 'L' + P(pts[1]) + '" stroke="#7d97c4" stroke-width="1" opacity=".55"/>');
        // white mark
        var mc = W(1, (ua + ub) / 2, (rt + rb) / 2 + .02);
        g.push('<path d="' + ov(mc[0], mc[1], 4.5, 5, r, .1) + '" fill="none" stroke="#eef0ee" stroke-width="1.5" opacity=".9"/>');
        g.push('<path d="M' + P([mc[0] - 2, mc[1] + 1]) + 'Q' + P([mc[0], mc[1] - 3]) + ' ' + P([mc[0] + 2.5, mc[1] + 1.5]) + '" stroke="#eef0ee" stroke-width="1.1" fill="none" opacity=".85"/>');
      }
      // shelf with jars (right of door, on the ground)
      function jar(x, y, w, h, col, hi) {
        var s = [[x - w * .35, y - h], [x + w * .35, y - h], [x + w * .5, y - h * .8], [x + w * .6, y - h * .5], [x + w * .45, y - h * .12], [x + w * .3, y], [x - w * .3, y], [x - w * .45, y - h * .12], [x - w * .6, y - h * .5], [x - w * .5, y - h * .8]];
        return '<path d="' + sm(s, true) + '" fill="' + col + '"/><path d="M' + P([x - w * .22, y - h * .86]) + 'Q' + P([x - w * .42, y - h * .5]) + ' ' + P([x - w * .3, y - h * .2]) + '" stroke="' + hi + '" stroke-width="1.6" fill="none" opacity=".6" stroke-linecap="round"/>' +
          '<path d="M' + P([x - w * .38, y - h]) + 'L' + P([x + w * .38, y - h]) + 'L' + P([x + w * .3, y - h - 3]) + 'L' + P([x - w * .3, y - h - 3]) + 'Z" fill="#3a2c22"/>';
      }
      var jb = W(1, .27, 0);
      g.push('<path d="' + ov(jb[0] - 18, jb[1] + 3, 40, 5, r, .08) + '" fill="#1f2a33" opacity=".35"/>');
      g.push(jar(jb[0] - 4, jb[1] + 2, 17, 22, '#8a6a4c', '#e2c9a0'));
      g.push(jar(jb[0] - 24, jb[1] + 3, 14, 17, '#6f5b49', '#cfb88e'));
      g.push(jar(jb[0] - 40, jb[1] + 3, 18, 25, '#5c6c70', '#b9ced0'));
      g.push(jar(jb[0] - 13, jb[1] - 20, 11, 13, '#9a7752', '#ecd7ac'));
      g.push('<path d="M' + P([jb[0] - 30, jb[1] - 6]) + 'L' + P([jb[0] + 6, jb[1] - 6]) + '" stroke="#3b2e22" stroke-width="2.2" fill="none"/>');
      o.push('<g filter="url(#' + u + 'wash)">' + g.join('') + '</g>');
    })();

    // ---- paper umbrella leaning by the left door
    (function () {
      var g = [], bx = 176, by = 200, ang = -17;
      g.push('<path d="' + ov(bx + 6, by + 3, 18, 3.4, r, .1) + '" fill="#1f2a33" opacity=".35"/>');
      g.push('<g transform="translate(' + bx + ' ' + by + ') rotate(' + ang + ') scale(.7)">');
      // handle
      g.push('<path d="M0 0L0 -34Q0 -42 -5 -42" stroke="#6c4f33" stroke-width="2.4" fill="none" stroke-linecap="round"/>');
      // canopy (closed-ish dome leaning up)
      var cx = 0, cy = -92;
      g.push('<path d="M0 -36Q-26 -52 -30 -78Q-22 -112 0 -122Q22 -112 30 -78Q26 -52 0 -36Z" fill="#c4553b"/>');
      g.push('<path d="M0 -36Q-26 -52 -30 -78Q-22 -112 0 -122Q-8 -92 0 -36Z" fill="#e0775a" opacity=".55"/>');
      g.push('<path d="M0 -36Q22 -52 30 -78Q22 -112 0 -122Q8 -92 0 -36Z" fill="#7a2a22" opacity=".28"/>');
      // ribs
      var rb = '', q; for (q = -4; q <= 4; q++) rb += 'M' + f(q * 1.2) + ' -37Q' + f(q * 6) + ' -80 ' + f(q * 3.4) + ' -121';
      g.push('<path d="' + rb + '" stroke="#7a2a22" stroke-width=".7" fill="none" opacity=".6"/>');
      g.push('<path d="M-30 -78Q-15 -70 0 -78Q15 -70 30 -78" stroke="#f1d6a6" stroke-width="1.1" fill="none" opacity=".7"/>');
      g.push('<path d="M0 -122L0 -128" stroke="#4d3827" stroke-width="2"/>');
      g.push('<path d="M-12 -104Q-18 -92 -20 -82" stroke="#fff1e0" stroke-width="1.6" fill="none" opacity=".4" stroke-linecap="round"/>');
      g.push('</g>');
      o.push('<g filter="url(#' + u + 'wash)">' + g.join('') + '</g>');
    })();

    // ---- puddles with reflections and ripples
    var pu = [[300, 210, 58, 9], [196, 242, 44, 7], [446, 236, 56, 8], [330, 170, 26, 3.2], [382, 188, 22, 3.6]];
    for (i = 0; i < pu.length; i++) {
      var pd = pu[i];
      o.push('<path d="' + ov(pd[0], pd[1], pd[2], pd[3], r, .07) + '" fill="url(#' + u + 'pud)"/>');
      // reflections: roofs/walls dark band at the far edge, lit window smears, sky light
      var ref = '';
      ref += '<path d="' + ov(pd[0] - pd[2] * .1, pd[1] - pd[3] * .35, pd[2] * .78, pd[3] * .3, r, .1) + '" fill="#e9f0f4" opacity=".55"/>';
      ref += '<path d="' + ov(pd[0] + pd[2] * .35, pd[1] + pd[3] * .15, pd[2] * .24, pd[3] * .55, r, .1) + '" fill="#ffd37a" opacity=".6"/>';
      ref += '<path d="' + ov(pd[0] - pd[2] * .42, pd[1] + pd[3] * .1, pd[2] * .18, pd[3] * .5, r, .1) + '" fill="#ffcf6d" opacity=".45"/>';
      ref += '<path d="' + ov(pd[0] - pd[2] * .1, pd[1] + pd[3] * .55, pd[2] * .6, pd[3] * .22, r, .1) + '" fill="#3d4b57" opacity=".4"/>';
      o.push('<g filter="url(#' + u + 'blur2)">' + ref + '</g>');
      o.push('<path d="' + ov(pd[0], pd[1], pd[2], pd[3], r, .07) + '" fill="none" stroke="#2f3d49" stroke-width="1" opacity=".55"/>');
      o.push('<path d="M' + P([pd[0] - pd[2] * .8, pd[1] + pd[3] * .7]) + 'Q' + P([pd[0], pd[1] + pd[3] * 1.15]) + ' ' + P([pd[0] + pd[2] * .8, pd[1] + pd[3] * .7]) + '" stroke="#ecf3f6" stroke-width=".9" fill="none" opacity=".55"/>');
      // ripples
      var rx = pd[0] + (r() - .5) * pd[2] * 1.0, ry = pd[1] + (r() - .2) * pd[3] * .3, rr;
      for (k = 1; k <= 3; k++) { rr = k * (pd[3] > 5 ? 8 : 4); o.push('<path d="' + ov(rx, ry, rr * 2.5, rr * .32, r, .03) + '" fill="none" stroke="#f3f8fa" stroke-width="' + f(1.1 - k * .22) + '" opacity="' + f(.8 - k * .2) + '"/>'); }
      if (pd[3] > 5) { rx = pd[0] - pd[2] * .5; ry = pd[1] + pd[3] * .2; for (k = 1; k <= 2; k++) o.push('<path d="' + ov(rx, ry, k * 11, k * 1.8, r, .03) + '" fill="none" stroke="#f3f8fa" stroke-width=".8" opacity="' + f(.65 - k * .2) + '"/>'); }
    }

    // ---- mist at the far end (over the far houses, under the near stuff)
    o.push('<path d="' + ov(320, 124, 200, 70, r, .05) + '" fill="url(#' + u + 'mist)" opacity=".85" filter="url(#' + u + 'blur)"/>');
    o.push('<path d="' + sm([[170, 150], [240, 138], [320, 146], [410, 136], [480, 150], [410, 164], [320, 160], [230, 164]], true) + '" fill="#dbe4e8" opacity=".45" filter="url(#' + u + 'blur)"/>');

    // ---- foreground: hydrangea pots (left and right), framing
    function pot(px, py, sc, flip) {
      var g = [], q, hd, cols = ['#7d95d6', '#9f8fd2', '#6f8ccb', '#b4a4de'], lc = '#4f7660';
      g.push('<g transform="translate(' + px + ' ' + py + ') scale(' + (flip ? -sc : sc) + ' ' + sc + ')">');
      g.push('<path d="' + ov(4, 2, 46, 6, r, .06) + '" fill="#1d2832" opacity=".35"/>');
      // pot
      g.push('<path d="M-26 -34Q-30 -10 -22 0Q0 5 22 0Q30 -10 26 -34Q0 -29 -26 -34Z" fill="#7a5a47"/>');
      g.push('<path d="M-26 -34Q0 -29 26 -34L26 -39Q0 -34 -26 -39Z" fill="#a37f66"/>');
      g.push('<path d="M-20 -30Q-24 -12 -17 -3" stroke="#d4b496" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>');
      g.push('<path d="M10 -28Q16 -12 12 -2" stroke="#3b2a22" stroke-width="3" fill="none" opacity=".3" stroke-linecap="round"/>');
      // leaves
      for (q = 0; q < 14; q++) {
        var a = -3.2 + q / 13 * 3.3 + (r() - .5) * .3, ll = 30 + r() * 20, bx = (r() - .5) * 20, tx = bx + Math.cos(a) * ll, ty = -36 + Math.sin(a) * ll * .8;
        g.push('<path d="M' + P([bx, -36]) + 'Q' + P([(bx + tx) / 2 - 7, (ty - 36) / 2 - 6]) + ' ' + P([tx, ty]) + 'Q' + P([(bx + tx) / 2 + 8, (ty - 36) / 2 + 4]) + ' ' + P([bx, -36]) + 'Z" fill="' + (q % 3 ? '#4d7660' : '#5f8a6c') + '"/>');
        g.push('<path d="M' + P([bx, -36]) + 'L' + P([tx, ty]) + '" stroke="#2f4d3f" stroke-width=".6" opacity=".6"/>');
      }
      // flower heads: florets grouped by colour
      var heads = [[-20, -60, 20], [13, -68, 22], [30, -48, 14]];
      var grp = ['', '', '', ''], hl = '';
      for (q = 0; q < heads.length; q++) {
        hd = heads[q];
        g.push('<path d="' + ov(hd[0], hd[1] + 3, hd[2], hd[2] * .9, r, .1) + '" fill="#4b5f94" opacity=".6"/>');
        var m, fx, fy, fr2, s2, fa, gi;
        for (m = 0; m < 30; m++) {
          fr2 = Math.sqrt(r()) * hd[2]; fa = r() * 6.28; fx = hd[0] + Math.cos(fa) * fr2; fy = hd[1] + Math.sin(fa) * fr2 * .9; s2 = 4 + r() * 2.2; gi = (q + m) % 4;
          grp[gi] += 'M' + f(fx) + ' ' + f(fy - s2) + 'Q' + f(fx + s2 * .95) + ' ' + f(fy - s2 * .95) + ' ' + f(fx + s2) + ' ' + f(fy) + 'Q' + f(fx + s2 * .95) + ' ' + f(fy + s2 * .95) + ' ' + f(fx) + ' ' + f(fy + s2) + 'Q' + f(fx - s2 * .95) + ' ' + f(fy + s2 * .95) + ' ' + f(fx - s2) + ' ' + f(fy) + 'Q' + f(fx - s2 * .95) + ' ' + f(fy - s2 * .95) + ' ' + f(fx) + ' ' + f(fy - s2) + 'Z';
          if (m % 3 === 0) hl += 'M' + f(fx - s2 * .3) + ' ' + f(fy - s2 * .3) + 'l.01 0';
        }
      }
      for (q = 0; q < 4; q++) g.push('<path d="' + grp[q] + '" fill="' + cols[q] + '"/>');
      g.push('<path d="' + hl + '" stroke="#f0f3ff" stroke-width="1.7" stroke-linecap="round" opacity=".75" fill="none"/>');
      g.push('</g>');
      return g.join('');
    }
    o.push('<g filter="url(#' + u + 'wash)">' + pot(268, 256, 1.0, false) + pot(486, 255, .95, true) + '</g>');
    // tiny front-left stone + puddle edge shine omitted; vignette under rain
    o.push('<path d="' + sm([[-10, 232], [60, 226], [118, 236], [96, 256], [-10, 256]], true) + '" fill="#3a4753" opacity=".7"/>');

    // ---- rain: fine streaks (far lighter/thin, near longer/brighter)
    var rn = '', rn2 = '', x, y, ln;
    for (i = 0; i < 150; i++) { x = r() * 700 - 30; y = r() * 256; ln = 8 + r() * 12; rn += 'M' + f(x) + ' ' + f(y) + 'l' + f(-ln * .16) + ' ' + f(ln); }
    for (i = 0; i < 36; i++) { x = r() * 700 - 30; y = r() * 256; ln = 18 + r() * 16; rn2 += 'M' + f(x) + ' ' + f(y) + 'l' + f(-ln * .16) + ' ' + f(ln); }
    o.push('<path d="' + rn + '" stroke="#f1f6f9" stroke-width=".6" opacity=".4" fill="none" stroke-linecap="round"/>');
    o.push('<path d="' + rn2 + '" stroke="#ffffff" stroke-width="1" opacity=".5" fill="none" stroke-linecap="round"/>');
    o.push('<path d="M0 0H640V256H0Z" fill="url(#' + u + 'vig)"/>');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice"><defs>' + defs.join('') + '</defs>' + o.join('') + '</svg>';
  }

  /* ============================== 17 FIREFLIES ON THE RIVER ============================== */
  function s17(u) {
    var r = RNG(1717), o = [], defs = [], i, j, k, d;
    var MX = 346, MY = 62;

    defs.push(lin(u + 'sky', 0, 0, 0, 140, [[0, '#0a1230'], [.4, '#16225a'], [.75, '#2b3f82'], [1, '#4a62a0']]));
    defs.push(rad(u + 'halo', MX, MY, 150, [[0, '#dfe8ff', .5], [.2, '#aebfec', .28], [.55, '#6c82c8', .1], [1, '#4560b0', 0]]));
    defs.push(rad(u + 'moon', MX - 8, MY - 8, 40, [[0, '#ffffff'], [.6, '#eef2ff'], [1, '#c3cfee']]));
    defs.push(lin(u + 'hill1', 0, 80, 0, 130, [[0, '#566ca8'], [1, '#7084ba']]));
    defs.push(lin(u + 'hill2', 0, 92, 0, 140, [[0, '#2f437f'], [1, '#4a5f9a']]));
    defs.push(lin(u + 'hill3', 0, 104, 0, 150, [[0, '#1d2d63'], [1, '#34487f']]));
    defs.push(lin(u + 'water', 0, 124, 0, 256, [[0, '#6f86c0'], [.18, '#3d5399'], [.55, '#1f3068'], [1, '#101c45']]));
    defs.push(lin(u + 'bankL', 0, 168, 0, 256, [[0, '#1d2c5c'], [.4, '#101b43'], [1, '#080f2a']]));
    defs.push(lin(u + 'willow', 0, 0, 0, 1, [[0, '#14214f'], [1, '#0a1233']]));
    defs.push(lin(u + 'col', 0, 120, 0, 256, [[0, '#f4f7ff', .9], [.5, '#c9d6f6', .55], [1, '#a9bbea', .1]]));
    defs.push(lin(u + 'mistg', 0, 0, 0, 1, [[0, '#b9c9ef', 0], [.5, '#b9c9ef', .5], [1, '#b9c9ef', 0]]));
    defs.push(rad(u + 'ff', 0, 0, 1, [[0, '#fbffc8', 1], [.18, '#e6f78a', .8], [.5, '#bfe05a', .25], [1, '#9fcf40', 0]]));
    defs.push(rad(u + 'cap', 0, 0, 1, [[0, '#c9d8ff', .5], [1, '#c9d8ff', 0]]));
    defs.push('<filter id="' + u + 'wash" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".02 .035" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter>');
    defs.push('<filter id="' + u + 'blur" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="4.5"/></filter>');
    defs.push('<filter id="' + u + 'blur2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.4"/></filter>');

    o.push('<rect width="640" height="256" fill="url(#' + u + 'sky)"/>');
    // sky wash blotches
    d = '';
    for (i = 0; i < 6; i++) d += ov(r() * 640, 10 + r() * 80, 60 + r() * 80, 8 + r() * 12, r, .15);
    o.push('<path d="' + d + '" fill="#3d56a3" opacity=".3" filter="url(#' + u + 'blur)"/>');
    // stars: three sizes
    o.push('<path d="' + stars(r, 70, 4, 92, 0, 640) + '" stroke="#e8eeff" stroke-width="1" stroke-linecap="round" opacity=".7" fill="none"/>');
    o.push('<path d="' + stars(r, 26, 4, 80, 0, 640) + '" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round" opacity=".85" fill="none"/>');
    d = '';
    for (i = 0; i < 6; i++) { var sx = r() * 640, sy = 8 + r() * 56, s = 3 + r() * 2.5; d += 'M' + f(sx) + ' ' + f(sy - s) + 'Q' + f(sx) + ' ' + f(sy) + ' ' + f(sx + s) + ' ' + f(sy) + 'Q' + f(sx) + ' ' + f(sy) + ' ' + f(sx) + ' ' + f(sy + s) + 'Q' + f(sx) + ' ' + f(sy) + ' ' + f(sx - s) + ' ' + f(sy) + 'Q' + f(sx) + ' ' + f(sy) + ' ' + f(sx) + ' ' + f(sy - s) + 'Z'; }
    o.push('<path d="' + d + '" fill="#ffffff" opacity=".9"/>');
    // halo + moon
    o.push('<path d="' + ov(MX, MY, 160, 140, r, .02) + '" fill="url(#' + u + 'halo)"/>');
    o.push('<path d="' + ov(MX, MY, 54, 54, r, .01) + '" fill="#dfe8ff" opacity=".22" filter="url(#' + u + 'blur2)"/>');
    o.push('<path d="' + ov(MX, MY, 33, 33, r, .008) + '" fill="url(#' + u + 'moon)"/>');
    // maria (soft mottling)
    o.push('<path d="' + ov(MX - 9, MY - 6, 11, 8, r, .2) + ov(MX + 10, MY + 6, 9, 11, r, .2) + ov(MX - 2, MY + 14, 7, 5, r, .2) + '" fill="#9eafd9" opacity=".32"/>');
    o.push('<path d="M' + P([MX - 24, MY + 20]) + 'Q' + P([MX, MY + 38]) + ' ' + P([MX + 24, MY + 22]) + '" stroke="#9fb0de" stroke-width="2" fill="none" opacity=".35"/>');

    // thin clouds crossing the sky
    o.push('<path d="' + sm([[210, 52], [270, 44], [330, 48], [420, 40], [500, 50], [420, 56], [330, 54], [260, 58]], true) + '" fill="#6f86c8" opacity=".3" filter="url(#' + u + 'blur2)"/>');

    // ---- distant layered hills (lighter, bluer, softer when far)
    function ridge(y0, amp, seed, n) {
      var rr = RNG(seed), pts = [], q;
      for (q = 0; q <= n; q++) pts.push([-20 + 680 * q / n, y0 - Math.abs(Math.sin(q * 1.3 + seed)) * amp - rr() * amp * .5]);
      return pts;
    }
    function hill(pts, y1, fill) { return '<path d="' + sm(pts) + 'L660 ' + y1 + 'L-20 ' + y1 + 'Z" fill="' + fill + '"/>'; }
    o.push('<g filter="url(#' + u + 'wash)">');
    o.push(hill(ridge(112, 20, 3, 9), 150, 'url(#' + u + 'hill1)'));
    o.push('<path d="' + sm([[-20, 118], [100, 108], [200, 114], [330, 106], [450, 112], [560, 104], [660, 112], [660, 130], [-20, 130]], true) + '" fill="#8ea0cf" opacity=".4" filter="url(#' + u + 'blur)"/>');
    o.push(hill(ridge(124, 18, 8, 8), 150, 'url(#' + u + 'hill2)'));
    // far tree-line texture on mid hill
    d = '';
    for (i = 0; i < 44; i++) { var tx = r() * 680 - 20, ty = 106 + r() * 22, th = 3 + r() * 5; d += 'M' + f(tx) + ' ' + f(ty) + 'q' + f(-th * .6) + ' ' + f(-th) + ' ' + f(0) + ' ' + f(-th * 1.6) + 'q' + f(th * .6) + ' ' + f(th * .6) + ' 0 ' + f(th * 1.6) + 'Z'; }
    o.push('<path d="' + d + '" fill="#27396f" opacity=".6"/>');
    o.push(hill(ridge(136, 12, 5, 10), 156, 'url(#' + u + 'hill3)'));
    o.push('</g>');
    // rim light along the nearest ridge (moon side)
    o.push('<path d="' + sm(ridge(136, 12, 5, 10)) + '" stroke="#a9baea" stroke-width="1" fill="none" opacity=".35"/>');
    // mist band between hills
    o.push('<path d="' + sm([[-20, 132], [120, 124], [260, 130], [400, 122], [560, 130], [660, 124], [660, 142], [400, 146], [120, 144], [-20, 142]], true) + '" fill="#9db0e0" opacity=".42" filter="url(#' + u + 'blur)"/>');

    // ---- river (a calm bend) : left bank, right bank
    var wat = [[-20, 150], [120, 146], [260, 132], [360, 128], [480, 132], [600, 140], [660, 146], [660, 256], [-20, 256]];
    o.push('<path d="' + sm(wat) + '" fill="url(#' + u + 'water)"/>');
    // sky glow on the water, far part
    o.push('<path d="' + sm([[210, 134], [340, 130], [480, 134], [520, 152], [340, 166], [190, 154]], true) + '" fill="#8fa6dc" opacity=".35" filter="url(#' + u + 'blur)"/>');
    // moon column glimmer
    o.push('<path d="' + sm([[MX - 26, 128], [MX + 26, 128], [MX + 50, 256], [MX - 56, 256]], true) + '" fill="url(#' + u + 'col)" opacity=".5" filter="url(#' + u + 'blur)"/>');
    var gl = '', gl2 = '', y, w, cx, x1, st = 2.6;
    for (y = 130; y < 256; y += st) {
      var tt = (y - 128) / 128; st = 2.4 + tt * 3.2;
      w = L(6, 56, tt) * (.35 + r() * .8); cx = MX + (r() - .5) * L(8, 46, tt) + Math.sin(y * .7) * 3 * tt;
      x1 = cx - w / 2;
      gl += 'M' + f(x1) + ' ' + f(y) + 'q' + f(w * .25) + ' -1.2 ' + f(w * .5) + ' 0t' + f(w * .5) + ' 0';
      if (r() < .45) gl2 += 'M' + f(cx - w * .15) + ' ' + f(y + 1) + 'l' + f(w * .3) + ' 0';
    }
    o.push('<path d="' + gl + '" stroke="#eef3ff" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".7"/>');
    o.push('<path d="' + gl2 + '" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" fill="none" opacity=".85"/>');
    // dark ripple lines across the water + distant reflection of hills
    d = '';
    for (i = 0; i < 38; i++) { var ry = 132 + Math.pow(r(), .8) * 120, rw = 12 + (ry - 130) * (.4 + r() * .6), rx = r() * 700 - 30; d += 'M' + f(rx) + ' ' + f(ry) + 'q' + f(rw * .25) + ' -1 ' + f(rw * .5) + ' 0t' + f(rw * .5) + ' 0'; }
    o.push('<path d="' + d + '" stroke="#0a1233" stroke-width="1" stroke-linecap="round" fill="none" opacity=".45"/>');
    d = '';
    for (i = 0; i < 30; i++) { var ry2 = 134 + Math.pow(r(), .8) * 118, rw2 = 10 + (ry2 - 130) * (.3 + r() * .5), rx2 = r() * 700 - 30; d += 'M' + f(rx2) + ' ' + f(ry2) + 'q' + f(rw2 * .25) + ' -1 ' + f(rw2 * .5) + ' 0t' + f(rw2 * .5) + ' 0'; }
    o.push('<path d="' + d + '" stroke="#8da3dc" stroke-width=".8" stroke-linecap="round" fill="none" opacity=".4"/>');
    // low mist on the water
    o.push('<path d="' + sm([[-20, 152], [90, 146], [210, 152], [330, 144], [460, 152], [580, 146], [660, 152], [660, 164], [520, 170], [380, 164], [240, 170], [100, 166], [-20, 168]], true) + '" fill="#aab9e6" opacity=".4" filter="url(#' + u + 'blur)"/>');
    o.push('<path d="' + sm([[120, 176], [220, 170], [330, 176], [440, 168], [540, 174], [440, 184], [330, 182], [220, 186]], true) + '" fill="#b7c5ee" opacity=".26" filter="url(#' + u + 'blur)"/>');

    // ---- willow fronds helper
    function willow(x0, y0, size, flip, seed, rimDir) {
      var rr = RNG(seed), g = [], q, m, dd = '', rim = '', lf = '', lf2 = '', s = flip ? -1 : 1;
      // trunk
      var tr = [[x0 - 11 * size, y0 + 48 * size], [x0 - 7 * size * s, y0 + 6 * size], [x0 + 2 * size * s, y0 - 36 * size], [x0 + 18 * size * s, y0 - 70 * size], [x0 + 30 * size * s, y0 - 88 * size]];
      var tl = [], trr = [];
      for (q = 0; q < tr.length; q++) { var wdt = L(11, 3.5, q / (tr.length - 1)) * size; tl.push([tr[q][0] - wdt, tr[q][1]]); trr.push([tr[q][0] + wdt, tr[q][1]]); }
      g.push('<path d="' + sm(tl) + 'L' + P(trr[trr.length - 1]) + sm(trr.slice().reverse()).replace('M', 'L') + 'Z" fill="#0b1334"/>');
      var bk = '';
      for (q = 0; q < 14; q++) { var bi = rr() * 3, bp = tr[Math.floor(bi)], bw = (rr() - .5) * 9 * size; bk += 'M' + P([bp[0] + bw, bp[1] - rr() * 12]) + 'l' + f((rr() - .5) * 3) + ' ' + f(8 + rr() * 10); }
      g.push('<path d="' + bk + '" stroke="#26366f" stroke-width=".7" fill="none" opacity=".7"/>');
      g.push('<path d="' + sm(trr.slice(0, 4)) + '" stroke="#8ea4de" stroke-width=".9" fill="none" opacity=".45"/>');
      // limbs from top of trunk, arching outward then drooping
      var top = tr[4], limbs = [], lim = '';
      var angs = [-2.9, -2.45, -2.0, -1.6, -1.2, -.75, -.3];
      for (q = 0; q < angs.length; q++) {
        var ll = (50 + rr() * 44) * size, ca = angs[q], ex = top[0] + Math.cos(ca) * ll * 1.15, ey = top[1] + Math.sin(ca) * ll * .35 + ll * .28;
        var mid = [top[0] + Math.cos(ca) * ll * .55, top[1] + Math.sin(ca) * ll * .8 - 8 * size];
        limbs.push([top, mid, [ex, ey]]);
        lim += 'M' + P(top) + 'Q' + P(mid) + ' ' + P([ex, ey]);
      }
      g.push('<path d="' + lim + '" stroke="#0b1334" stroke-width="' + f(2.6 * size) + '" fill="none" stroke-linecap="round"/>');
      // sparse translucent leaf clumps along the limbs (no solid canopy)
      var cl = '';
      for (q = 0; q < limbs.length; q++) for (m = 0; m < 3; m++) { var tq0 = .35 + m * .28, lq = limbs[q]; cl += ov((1 - tq0) * (1 - tq0) * lq[0][0] + 2 * (1 - tq0) * tq0 * lq[1][0] + tq0 * tq0 * lq[2][0], (1 - tq0) * (1 - tq0) * lq[0][1] + 2 * (1 - tq0) * tq0 * lq[1][1] + tq0 * tq0 * lq[2][1] + 6 * size, (10 + rr() * 8) * size, (6 + rr() * 4) * size, rr, .25); }
      g.push('<path d="' + cl + '" fill="#0c1536" opacity=".75"/>');
      // fronds hanging
      var nf = Math.floor(44 * size + 10);
      for (q = 0; q < nf; q++) {
        var lm = limbs[Math.floor(rr() * limbs.length)], tq = .12 + rr() * .88;
        var px = (1 - tq) * (1 - tq) * lm[0][0] + 2 * (1 - tq) * tq * lm[1][0] + tq * tq * lm[2][0], py = (1 - tq) * (1 - tq) * lm[0][1] + 2 * (1 - tq) * tq * lm[1][1] + tq * tq * lm[2][1];
        var len = (30 + rr() * 82) * size, sw = (rr() - .5) * 12 * size;
        var p1 = [px + sw * .3, py + len * .3], p2 = [px + sw * .9, py + len * .65], p3 = [px + sw * .6 + (rr() - .5) * 4, py + len];
        dd += 'M' + P([px, py]) + 'C' + P(p1) + ' ' + P(p2) + ' ' + P(p3);
        var nl = Math.floor(len / 11);
        for (m = 1; m <= nl; m += 2) { var fm = m / (nl + 1), fx = L(px, p3[0], fm), fy = L(py, p3[1], fm), sd = (m % 2 ? 1 : -1); lf += 'M' + f(fx) + ' ' + f(fy) + 'l' + f(sd * 2.6) + ' ' + f(3.4); }
        if (q % 3 === 0) { rim += 'M' + f(px + rimDir * .9) + ' ' + f(py) + 'C' + f(p1[0] + rimDir * .9) + ' ' + f(p1[1]) + ' ' + f(p2[0] + rimDir * .9) + ' ' + f(p2[1]) + ' ' + f(p3[0] + rimDir * .9) + ' ' + f(p3[1]); }
        if (q % 5 === 0) { for (m = 1; m <= nl; m += 2) { var fm2 = m / (nl + 1); lf2 += 'M' + f(L(px, p3[0], fm2) + rimDir * .8) + ' ' + f(L(py, p3[1], fm2)) + 'l' + f(rimDir * 2.2) + ' ' + f(2.8); } }
      }
      g.push('<path d="' + dd + '" stroke="#0e1840" stroke-width="1.15" fill="none" stroke-linecap="round"/>');
      g.push('<path d="' + lf + '" stroke="#0f1a44" stroke-width="1" fill="none" stroke-linecap="round"/>');
      g.push('<path d="' + rim + '" stroke="#8aa0da" stroke-width=".7" fill="none" opacity=".55" stroke-linecap="round"/>');
      g.push('<path d="' + lf2 + '" stroke="#b6c6f0" stroke-width=".8" fill="none" opacity=".55" stroke-linecap="round"/>');
      return g.join('');
    }

    // small far willow across the water (smaller, paler)
    o.push('<g opacity=".8" filter="url(#' + u + 'wash)">' + willow(486, 164, .42, true, 71, -1) + '</g>');
    o.push('<path d="' + sm([[400, 166], [480, 160], [560, 168], [560, 176], [480, 174], [400, 178]], true) + '" fill="#9fb2e4" opacity=".4" filter="url(#' + u + 'blur)"/>');

    // ---- banks (near)
    // left bank
    var bl = [[-20, 172], [50, 168], [120, 174], [190, 190], [250, 214], [284, 256], [-20, 256]];
    var br = [[660, 196], [600, 196], [546, 206], [504, 224], [478, 256], [660, 256]];
    o.push('<g filter="url(#' + u + 'wash)">');
    o.push('<path d="' + sm(bl.slice(0, 6)) + 'L284 256L-20 256Z" fill="url(#' + u + 'bankL)"/>');
    o.push('<path d="' + sm(br.slice(0, 5)) + 'L478 256L660 256Z" fill="url(#' + u + 'bankL)"/>');
    o.push('</g>');
    // bank rim light on water edge
    o.push('<path d="' + sm(bl.slice(2, 6)) + '" stroke="#8da3dc" stroke-width="1.2" fill="none" opacity=".6"/>');
    o.push('<path d="' + sm(br.slice(0, 5)) + '" stroke="#8da3dc" stroke-width="1.2" fill="none" opacity=".5"/>');
    // reflections of banks in the water (dark, wavering)
    o.push('<path d="' + sm([[190, 192], [250, 218], [284, 256], [240, 256], [214, 226]], true) + '" fill="#080f2a" opacity=".5" filter="url(#' + u + 'blur2)"/>');

    // ---- willows (left large, right large)
    o.push('<g filter="url(#' + u + 'wash)">' + willow(86, 176, 1.12, false, 17, 1) + '</g>');
    o.push('<g filter="url(#' + u + 'wash)">' + willow(566, 188, 1.0, true, 29, -1) + '</g>');

    // ---- stepping stones
    var stn = [[372, 224, 17, 5.5], [412, 236, 20, 6.4], [334, 238, 15, 5], [452, 246, 18, 6]];
    for (i = 0; i < stn.length; i++) {
      var sn = stn[i];
      o.push('<path d="' + ov(sn[0], sn[1] + 3, sn[2] * 1.7, sn[3] * 1.2, r, .1) + '" fill="#0a1233" opacity=".55" filter="url(#' + u + 'blur2)"/>');
      for (k = 1; k <= 2; k++) o.push('<path d="' + ov(sn[0], sn[1] + 3, sn[2] * (1 + k * .45), sn[3] * (1 + k * .45), r, .04) + '" fill="none" stroke="#c9d6f6" stroke-width=".8" opacity="' + f(.55 - k * .18) + '"/>');
      o.push('<path d="' + ov(sn[0], sn[1], sn[2], sn[3], r, .1) + '" fill="#26366f"/>');
      o.push('<path d="' + ov(sn[0] + 1, sn[1] - sn[3] * .35, sn[2] * .8, sn[3] * .5, r, .12) + '" fill="#4b5f9f"/>');
      o.push('<path d="M' + P([sn[0] - sn[2] * .6, sn[1] - sn[3] * .55]) + 'Q' + P([sn[0] + sn[2] * .1, sn[1] - sn[3] * 1.1]) + ' ' + P([sn[0] + sn[2] * .7, sn[1] - sn[3] * .5]) + '" stroke="#d3def7" stroke-width="1.1" fill="none" opacity=".75" stroke-linecap="round"/>');
      o.push('<path d="M' + P([sn[0] - sn[2] * .3, sn[1] - sn[3] * .1]) + 'l' + f(sn[2] * .25) + ' 0M' + P([sn[0] + sn[2] * .2, sn[1] + sn[3] * .2]) + 'l' + f(sn[2] * .2) + ' 0" stroke="#0e1840" stroke-width=".8" opacity=".6"/>');
    }

    // ---- grass, reeds, cattails on banks (rim lit by the moon)
    function grass(x0, y0, n, h, spread, lean, seed) {
      var rr = RNG(seed), dd = '', rim = '', q;
      for (q = 0; q < n; q++) {
        var gx = x0 + (rr() - .5) * spread, gy = y0 + (rr() - .5) * 6, hh = h * (.5 + rr() * .8), l = lean + (rr() - .5) * 8;
        dd += blades(rr, gx, gy, 4, hh, 8, l);
        if (rr() < .7) rim += 'M' + f(gx + 1) + ' ' + f(gy) + 'Q' + f(gx + 1 + l * .2) + ' ' + f(gy - hh * .6) + ' ' + f(gx + 1 + l) + ' ' + f(gy - hh);
      }
      return '<path d="' + dd + '" fill="#09112f"/><path d="' + rim + '" stroke="#9db1e6" stroke-width=".7" fill="none" opacity=".6" stroke-linecap="round"/>';
    }
    var gr = [];
    for (i = 0; i < 20; i++) { var gx = L(-10, 270, i / 19), gy = 172 + (gx > 100 ? (gx - 100) * .18 : 0) + (gx > 190 ? (gx - 190) * .7 : 0); gr.push(grass(gx, gy + 3, 4, 16 + r() * 8, 22, 3 + r() * 4, 300 + i)); }
    for (i = 0; i < 12; i++) { var gx2 = L(484, 660, i / 11), gy2 = 200 + (gx2 < 570 ? (570 - gx2) * .3 : 0); gr.push(grass(gx2, gy2 + 3, 4, 14 + r() * 8, 22, -3 - r() * 3, 400 + i)); }
    o.push('<g filter="url(#' + u + 'wash)">' + gr.join('') + '</g>');
    // taller reeds with cattail heads (left-mid and right-mid foreground)
    function reeds(x0, y0, n, seed, dir) {
      var rr = RNG(seed), dd = '', rim = '', hd = '', q;
      for (q = 0; q < n; q++) {
        var rx = x0 + q * 7 + (rr() - .5) * 6, hh = 54 + rr() * 50, lean = dir * (4 + rr() * 14), tx = rx + lean, ty = y0 - hh;
        dd += 'M' + f(rx) + ' ' + f(y0) + 'Q' + f(rx + lean * .2) + ' ' + f(y0 - hh * .6) + ' ' + f(tx) + ' ' + f(ty);
        rim += 'M' + f(rx + 1.2) + ' ' + f(y0) + 'Q' + f(rx + 1.2 + lean * .2) + ' ' + f(y0 - hh * .6) + ' ' + f(tx + 1.2) + ' ' + f(ty);
        // long leaf blade
        dd += 'M' + f(rx) + ' ' + f(y0 - 6) + 'Q' + f(rx - dir * 14) + ' ' + f(y0 - hh * .5) + ' ' + f(rx - dir * 24) + ' ' + f(y0 - hh * .55 + 14);
        if (q % 2 === 0) { hd += ov(tx, ty + 6, 2.6, 9, rr, .08).replace(/^M/, 'M'); }
      }
      return '<path d="' + dd + '" stroke="#09112f" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="' + rim + '" stroke="#a9bcee" stroke-width=".7" fill="none" opacity=".6"/><path d="' + hd + '" fill="#2b2230"/><path d="' + hd + '" fill="none" stroke="#c4cef0" stroke-width=".6" opacity=".4" transform="translate(.9 0)"/>';
    }
    o.push('<g filter="url(#' + u + 'wash)">' + reeds(214, 226, 6, 61, 1) + reeds(498, 238, 5, 62, -1) + reeds(8, 204, 5, 63, 1) + '</g>');
    // foreground grass framing the bottom corners
    o.push('<g filter="url(#' + u + 'wash)"><path d="' + blades(RNG(88), 40, 258, 26, 44, 120, 8) + blades(RNG(89), 150, 262, 22, 38, 100, 6) + blades(RNG(90), 590, 258, 24, 42, 110, -8) + blades(RNG(91), 500, 262, 14, 30, 80, -5) + '" fill="#050a1e"/></g>');
    o.push('<path d="' + blades(RNG(92), 44, 258, 14, 44, 120, 8).replace(/Z/g, '') + '" stroke="#b3c4f2" stroke-width=".6" fill="none" opacity=".35" transform="translate(1.2 0)"/>');

    // ---- fireflies: warm glows near the grass
    var ffs = [[168, 186], [212, 176], [248, 200], [128, 166], [286, 224], [310, 196], [410, 204], [452, 214], [520, 206], [556, 186], [596, 170], [372, 182], [226, 232], [100, 206], [478, 184], [334, 214], [64, 190], [440, 236]];
    var core = '';
    for (i = 0; i < ffs.length; i++) {
      var fz = ffs[i], sc = 5 + r() * 5;
      o.push('<path d="' + ov(0, 0, 1, 1, r, 0) + '" fill="url(#' + u + 'ff)" transform="translate(' + fz[0] + ' ' + fz[1] + ') scale(' + f(sc * 1.5) + ')" opacity="' + f(.7 + r() * .3) + '"/>');
      core += 'M' + f(fz[0]) + ' ' + f(fz[1]) + 'l.01 0';
    }
    o.push('<path d="' + core + '" stroke="#fffde0" stroke-width="2" stroke-linecap="round" fill="none"/>');
    // moonlit water edge sparkle + vignette
    o.push('<path d="' + stars(RNG(7), 14, 150, 250, 220, 470) + '" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round" opacity=".7" fill="none"/>');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 256" preserveAspectRatio="xMidYMid slice"><defs>' + defs.join('') + '</defs>' + o.join('') + '</svg>';
  }

  var mine = { 11: s11, 17: s17 };
  A.scene = function (n) { return mine[n] ? mine[n]('x3c' + (++c) + '_') : base(n); };
})();
