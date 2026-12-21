/* Guin's Garden - v1.42: Under the ice.

   When the snow lies deep in winter, ice creeps out from the banks of the
   Lily Pond: a rim of white near the shore, clearer and bluer towards its
   edge, with cracks and a dusting of snow. The middle stays open, so she
   can still fish there. Standing by the ice, the big button says PEEK, and
   a card shows the pond cut open: the ice on top, the water underneath, and
   the animals spending the winter on the bottom. She taps each one to find
   out how it gets through the winter.

   Sources:
   - USGS Water Science School, "Water Density": water at about 39 F (4 C)
     is denser than water at 32 F (0 C); "Upon freezing, the density of ice
     decreases by about 9 percent"; ice is less dense than liquid water,
     "which causes it to float"; the denser water sinks, so the coldest
     water stays at the top of a lake, where it freezes.
   - Illinois Extension, "Under the Ice: What Winter Means for Your Pond"
     (Amy Lefringhouse, 19 Dec 2025): "during winter, fish use less energy
     and congregate in areas that are warmer and contain more oxygen";
     "Early in winter, fish can be found deep in the water column where it
     is warmer"; "Snow and ice on top of the pond limit the light that
     reaches the water surface".
   - The Conversation, "No, overwintering turtles don't breathe through
     their butts" (Gregory Bulte, Carleton University, 3 Mar 2024): painted
     turtles "can survive for months without oxygen, they can breathe
     underwater when oxygen is present"; a 2004 study "found no evidence
     that aquatic gas exchange took place in the cloaca, but showed that it
     was the turtles' skin"; "The skin and mouth lining are where gas
     exchange happens during winter hibernation."
   - The Nature Conservancy, Cool Green Science, "Is That a Turtle Under
     the Ice?" (Lisa Feldkamp, 30 Jan 2017): painted turtles "overwinter
     under ice, sometimes buried up to 45 cm in the mud"; "Sometimes when a
     pond freezes, you can see the turtles sitting on the bottom."
   - Scientific American, "How do frogs survive winter?" (Rick Emmer,
     Cleveland Metroparks Zoo): "Aquatic frogs such as the leopard frog and
     American bullfrog typically hibernate underwater"; they "spend a good
     portion of the winter just lying on top of the mud or only partially
     buried"; "hibernating frogs would suffocate if they dug into the mud
     for an extended period of time"; "They may even slowly swim around
     from time to time."

   Saved: Save.data.ice = { peeks, all, day, paid } (a new save has none
   until the first peek). */
(function (GG) {
  'use strict';
  /* v1.153.1: drawing helpers shared from util.js (GG.dr) */
  var clamp = GG.dr.clamp;
  var $ = GG.$;
  var MIN = 0.45;        // snow this deep and the pond starts to freeze at its edges
  var MS = 8;            // the world's water cells, in pixels
  var PX = 2;            // world pixels to one pixel of the ice picture
  var R = 7;             // how far to look for the bank, in cells
  var GRID_ROWS = 8;     // v1.80.1: rows of the grid worked out in one title frame
  var SW = 600, SH = 340;
  var ICE_Y0 = 44, ICE_Y1 = 80, MUD_Y = 298;

  var THINGS = [
    { id: 'ice', name: 'The ice',
      fact: 'When water freezes, it gets about 9 percent lighter for its size. That is why ice floats on top of the pond instead of sinking, and covers it like a lid.' },
    { id: 'water', name: 'The water',
      fact: 'Water is heaviest at about 4\u00b0C (39\u00b0F). That water sinks to the bottom, and the colder water stays at the top, where it freezes. So under the ice, the deepest water is the warmest.' },
    { id: 'fish', name: 'The fish',
      fact: 'Fish use less energy in winter. They gather where the water is a little warmer and has more oxygen, often down deep. Snow on the ice keeps out some of the light, too.' },
    { id: 'turtle', name: 'The painted turtle',
      fact: 'Painted turtles spend the winter on the bottom of the pond, sometimes buried in the mud. They can go for months with no oxygen at all. When there is oxygen in the water, they soak some up through their skin.',
      more: 'You may hear that turtles breathe through their bottoms in winter. When scientists tested painted turtles, they found it was the skin, and the lining of the mouth, that did the breathing.' },
    { id: 'frog', name: 'The bullfrog',
      fact: 'Frogs that live in water, like the bullfrog and the leopard frog, spend the winter underwater, lying on top of the mud or only partly buried. If they dug deep into the mud they would run out of oxygen. Now and then one may even swim slowly about.' }
  ];
  /* where each one is on the card, for tapping */
  var HOT = {
    fish: [[170, 200, 44], [318, 236, 44], [440, 186, 44]],
    turtle: [[140, 300, 52]],
    frog: [[452, 300, 46]]
  };
  var FISH_ON = [{ id: 'bluegill', x: 170, y: 200, s: 0.95 }, { id: 'perch', x: 318, y: 236, s: 0.95, left: true }, { id: 'pumpkinseed', x: 440, y: 186, s: 0.9 }];

  function fishDef(id) { var L = GG.FISH || []; for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
  function animal(id) { return GG.ANIMAL_BY_ID ? GG.ANIMAL_BY_ID[id] : null; }

  var IP = GG.IcePond = {
    w: 0,              // how far the ice reaches out from the bank, in water cells (0: no ice)
    cv: null,          // the picture of the ice, made again whenever w changes
    open_: false, cur: null, _raf: 0, _g: null,

    /* ---------- the ice in the garden ---------- */
    width: function () {
      var S = GG.Snow;
      if (!S || !(S.level >= MIN)) return 0;
      return clamp(Math.round(2 + (S.level - MIN) * 10), 2, 6);
    },
    update: function () {
      var w = this.width();
      if (w !== this.w) { this.w = w; this.cv = null; this._A = null; }
    },
    /* the pond's cells, how far each is from the bank, and the soft outline
       the ground is cut to (worked out once) */
    grid: function () {
      if (this._g) return this._g;
      /* v1.80.1: a job of rows; here it is done all at once (carrying on
         from the title's part done, if any) */
      var J = this._gridJobNow();
      if (!J) return null;
      this._gridRows(J, 1e9);
      return this._g;
    },
    /* v1.80.1: on the title, a few rows a frame (main.js WARM_CACHES), so
       no one frame has the whole grid to work out. Every cell is worked out
       exactly as before, in the same order, from the same water. */
    warmGrid: function () {
      if (this._g) return false;
      var J = this._gridJobNow();
      if (!J) return false;
      return !this._gridRows(J, GRID_ROWS);
    },
    _gridJobNow: function () {
      var W = GG.World, E = W && W.pond, J = this._gj;
      if (!W || !W.mask || !E) return null;
      if (J && J.mask === W.mask && J.E === E) return J;
      var gx0 = Math.floor((E.cx - E.rx * 1.08) / MS) - 2, gy0 = Math.floor((E.cy - E.ry * 1.08) / MS) - 2;
      var nx = Math.ceil(E.rx * 2.16 / MS) + 5, ny = Math.ceil(E.ry * 2.16 / MS) + 5;
      return (this._gj = { mask: W.mask, E: E, gx0: gx0, gy0: gy0, nx: nx, ny: ny, POND: W.KIND.POND, NONE: W.KIND.NONE,
        K: new Uint8Array((nx + 2) * (ny + 2)), D: new Float32Array(nx * ny), V: new Float32Array(nx * ny), S: null, ky: -1, y: 0 });
    },
    /* up to rows more rows; true once the grid is made */
    _gridRows: function (J, rows) {
      var W = GG.World, gx0 = J.gx0, gy0 = J.gy0, nx = J.nx, ny = J.ny, K = J.K, D = J.D, V = J.V, POND = J.POND, NONE = J.NONE, x, y, i, j;
      /* the kinds, with one more cell all round for the outline (quick:
         all of them make one step) */
      if (J.ky <= ny) {
        for (; J.ky <= ny; J.ky++) {
          y = J.ky;
          for (x = -1; x <= nx; x++) K[(y + 1) * (nx + 2) + x + 1] = W.waterKind((gx0 + x) * MS + MS / 2, (gy0 + y) * MS + MS / 2);
        }
        if (rows < 1e9) return false;
      }
      function kind(x, y) { return K[(y + 1) * (nx + 2) + x + 1]; }
      /* v1.69.1: running totals of the cells that are not pond, so a pond
         cell with no bank at all within R cells either way is known at once
         (it is R + 1 away, as before) without looking at each one */
      var W2 = nx + 2, H2 = ny + 2, S = J.S;
      if (!S) {
        S = J.S = new Int32Array((W2 + 1) * (H2 + 1));
        for (j = 0; j < H2; j++) {
          var run = 0;
          for (i = 0; i < W2; i++) {
            run += K[j * W2 + i] === POND ? 0 : 1;
            S[(j + 1) * (W2 + 1) + i + 1] = S[j * (W2 + 1) + i + 1] + run;
          }
        }
      }
      function bankNear(x, y) {
        var a0 = Math.max(0, x - R + 1), a1 = Math.min(W2 - 1, x + R + 1), b0 = Math.max(0, y - R + 1), b1 = Math.min(H2 - 1, y + R + 1);
        return S[(b1 + 1) * (W2 + 1) + a1 + 1] - S[b0 * (W2 + 1) + a1 + 1] - S[(b1 + 1) * (W2 + 1) + a0] + S[b0 * (W2 + 1) + a0] > 0;
      }
      for (; J.y < ny && rows > 0; J.y++, rows--) for (y = J.y, x = 0; x < nx; x++) {
        i = y * nx + x;
        /* the outline, exactly as the ground paints the water */
        var s = 0;
        for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
          if (kind(x + dx, y + dy) !== NONE) s += (dx ? 1 : 2) * (dy ? 1 : 2);
        }
        V[i] = Math.max(s / 16, kind(x, y) !== NONE ? 0.6 : 0);
        if (kind(x, y) !== POND) continue;
        /* how far to the nearest cell that is not pond, R cells either way.
           v1.69.1: looked for ring by ring, nearest ring first. A cell on
           ring r is at least r away, so once the nearest found is r or less
           no further ring can be nearer, and the looking stops. The answer is
           exactly what looking at every cell gave. */
        var best = R + 1;
        if (bankNear(x, y)) for (var r = 1; r <= R && best > r; r++) {
          for (j = -r; j <= r; j++) {
            var edge = j === -r || j === r, kstep = edge ? 1 : 2 * r;
            for (var k = -r; k <= r; k += kstep) {
              var xx = x + k, yy = y + j;
              if (xx < -1 || yy < -1 || xx > nx || yy > ny || kind(xx, yy) === POND) continue;
              var d = Math.sqrt(j * j + k * k);
              if (d < best) best = d;
            }
          }
        }
        D[i] = best;
      }
      if (J.y < ny) return false;
      this._gj = null;
      this._g = { gx0: gx0, gy0: gy0, nx: nx, ny: ny, K: K, D: D, V: V, POND: POND, NONE: NONE };
      return true;
    },
    /* how much ice a cell has: 1 near the bank, 0 out in the open water */
    cellIce: function (g, x, y, w) {
      if (x < 0 || y < 0 || x >= g.nx || y >= g.ny) return 0;
      var k = g.K[(y + 1) * (g.nx + 2) + x + 1];
      if (k === g.POND) return clamp(w + 0.5 + (GG.noise2((g.gx0 + x) / 3.5, (g.gy0 + y) / 3.5, 77) - 0.5) * 1.6 - g.D[y * g.nx + x], 0, 1);
      if (k !== g.NONE) return 0;
      /* a bank cell next to iced pond carries the ice up to the outline */
      for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
        var xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= g.nx || yy >= g.ny) continue;
        if (g.K[(yy + 1) * (g.nx + 2) + xx + 1] === g.POND && g.D[yy * g.nx + xx] <= w + 0.5) return 1;
      }
      return 0;
    },
    /* every cell's ice, worked out once for each width */
    iceCells: function () {
      if (this._A) return this._A;
      var g = this.grid();
      if (!g || !this.w) return null;
      var A = new Float32Array(g.nx * g.ny), x, y;
      for (y = 0; y < g.ny; y++) for (x = 0; x < g.nx; x++) A[y * g.nx + x] = this.cellIce(g, x, y, this.w);
      return (this._A = A);
    },
    /* is there ice at this spot of the garden? */
    isIce: function (x, y) {
      if (!this.w) return false;
      var A = this.iceCells(), g = this._g;
      if (!A) return false;
      var cx = Math.floor(x / MS) - g.gx0, cy = Math.floor(y / MS) - g.gy0;
      if (cx < 0 || cy < 0 || cx >= g.nx || cy >= g.ny) return false;
      return g.K[(cy + 1) * (g.nx + 2) + cx + 1] === g.POND && A[cy * g.nx + cx] >= 0.5;
    },
    build: function () {
      var g = this.grid(), w = this.w, A = this.iceCells();
      if (!g || !w || !A) return null;
      var nx = g.nx, ny = g.ny, x, y;
      var bx = g.gx0 * MS, by = g.gy0 * MS, cw = Math.ceil(nx * MS / PX), ch = Math.ceil(ny * MS / PX);
      var cv = document.createElement('canvas');
      cv.width = cw; cv.height = ch;
      var c = cv.getContext('2d'), img = c.createImageData(cw, ch), d = img.data;
      /* only the squares of four cells that have some ice in them and some
         of the pond's outline are painted - the open middle and the bank
         are skipped whole */
      var any = false, K = MS / PX, D = g.D, V = g.V, i, j;
      for (j = 0; j < ny - 1; j++) {
        var ya = Math.max(0, Math.ceil((j + 0.5) * K - 0.5)), yb = Math.min(ch - 1, Math.ceil((j + 1.5) * K - 0.5) - 1);
        for (i = 0; i < nx - 1; i++) {
          var q0 = j * nx + i, q1 = q0 + 1, q2 = q0 + nx, q3 = q2 + 1;
          var a0 = A[q0], a1 = A[q1], a2 = A[q2], a3 = A[q3];
          if (a0 < 0.3 && a1 < 0.3 && a2 < 0.3 && a3 < 0.3) continue;
          var v0 = V[q0], v1 = V[q1], v2 = V[q2], v3 = V[q3];
          if (v0 < 0.5 && v1 < 0.5 && v2 < 0.5 && v3 < 0.5) continue;
          var d0 = D[q0], d1 = D[q1], d2 = D[q2], d3 = D[q3];
          var xa = Math.max(0, Math.ceil((i + 0.5) * K - 0.5)), xb = Math.min(cw - 1, Math.ceil((i + 1.5) * K - 0.5) - 1);
          for (y = ya; y <= yb; y++) {
            var fv = ((y + 0.5) / K - 0.5) - j;
            for (x = xa; x <= xb; x++) {
              var fu = ((x + 0.5) / K - 0.5) - i;
              var vt = v0 + (v1 - v0) * fu, vb = v2 + (v3 - v2) * fu, vv = vt + (vb - vt) * fv;
              if (vv < 0.5) continue;
              var at = a0 + (a1 - a0) * fu, ab = a2 + (a3 - a2) * fu, a = at + (ab - at) * fv;
              if (a < 0.3) continue;
              var dt = d0 + (d1 - d0) * fu, db = d2 + (d3 - d2) * fu;
              var o = (y * cw + x) * 4;
              var edge = clamp((vv - 0.5) / 0.06, 0, 1), body = clamp((a - 0.3) / 0.3, 0, 1);
              var t = clamp((dt + (db - dt) * fv) / (w + 0.5), 0, 1);
              var rim = clamp(1 - Math.abs(a - 0.5) / 0.22, 0, 1);
              var n = (GG.hash2(x >> 1, y >> 1, 4211) - 0.5) * 10;
              var r = 242 - 50 * t + n, gg = 247 - 30 * t + n, b = 252 - 14 * t + n * 0.5;
              r += (255 - r) * rim * 0.7; gg += (255 - gg) * rim * 0.7; b += (255 - b) * rim * 0.7;
              d[o] = r; d[o + 1] = gg; d[o + 2] = b;
              d[o + 3] = edge * body * (0.96 - 0.2 * t + rim * 0.2) * 255;
              any = true;
            }
          }
        }
      }
      c.putImageData(img, 0, 0);
      if (!any) return null;
      /* cracks and patches of snow, only on the ice itself */
      c.globalCompositeOperation = 'source-atop';
      var rnd = GG.mulberry32(7717 + w), tries = 0, made = 0;
      while (made < 26 && tries < 600) {
        tries++;
        var px = rnd() * cw, py = rnd() * ch;
        var ci = Math.floor(px * PX / MS), cj = Math.floor(py * PX / MS);
        if (A[clamp(cj, 0, ny - 1) * nx + clamp(ci, 0, nx - 1)] < 0.99) continue;
        made++;
        if (made % 3 === 0) {
          c.fillStyle = 'rgba(255,255,255,0.55)';
          c.beginPath(); c.ellipse(px, py, 5 + rnd() * 7, 2 + rnd() * 3, rnd() * 3, 0, Math.PI * 2); c.fill();
          continue;
        }
        var ang = rnd() * Math.PI * 2, segs = 3 + (rnd() * 3 | 0), pts = [px, py];
        for (var s = 0; s < segs; s++) {
          ang += (rnd() - 0.5) * 1.3;
          var L = 3 + rnd() * 5;
          px += Math.cos(ang) * L; py += Math.sin(ang) * L;
          pts.push(px, py);
        }
        c.beginPath(); c.moveTo(pts[0] + 0.6, pts[1] + 0.6);
        for (s = 2; s < pts.length; s += 2) c.lineTo(pts[s] + 0.6, pts[s + 1] + 0.6);
        c.strokeStyle = 'rgba(90,128,168,0.35)'; c.lineWidth = 0.8; c.stroke();
        c.beginPath(); c.moveTo(pts[0], pts[1]);
        for (s = 2; s < pts.length; s += 2) c.lineTo(pts[s], pts[s + 1]);
        c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 0.7; c.stroke();
      }
      c.globalCompositeOperation = 'source-over';
      return { cv: cv, x: bx, y: by, w: cw * PX, h: ch * PX };
    },
    draw: function (c, cam, vw, vh) {
      if (!this.w) return;
      var g = this.grid();
      if (!g) return;
      var bx = g.gx0 * MS, by = g.gy0 * MS, bw = g.nx * MS, bh = g.ny * MS;
      if (bx > cam.x + vw || by > cam.y + vh || bx + bw < cam.x || by + bh < cam.y) return;
      if (!this.cv) this.cv = this.build() || { none: true };
      var P = this.cv;
      if (P.none) return;
      c.drawImage(P.cv, P.x - cam.x, P.y - cam.y, P.w, P.h);
    },

    /* ---------- standing by it ---------- */
    near: function (P) {
      if (!this.w) return null;
      var E = GG.World && GG.World.pond;
      if (!E) return null;
      var dx = (P.x - E.cx) / (E.rx + 60), dy = (P.y - E.cy) / (E.ry + 60);
      if (dx * dx + dy * dy > 1.3) return null;
      for (var r = 12; r <= 40; r += 14) {
        for (var k = 0; k < 12; k++) {
          var a = k * Math.PI / 6, x = P.x + Math.cos(a) * r, y = P.y + Math.sin(a) * r;
          if (this.isIce(x, y)) return { x: x, y: y };
        }
      }
      return null;
    },
    labelOf: function () { return ['PEEK', 'under the ice']; },
    promptOf: function () { return 'Tap to peek through the ice and see who is spending the winter in the pond'; },
    act: function () {
      GG.Input.clearTarget();
      GG.Sfx.click();
      this.open();
    },

    /* ---------- the card ---------- */
    data: function () {
      var d = GG.Save.data;
      if (!d.ice || typeof d.ice !== 'object') d.ice = { peeks: 0, all: 0, day: -1, paid: 0 };
      return d.ice;
    },
    open: function () {
      var D = this.data();
      D.peeks++;
      GG.Save.save();
      this.cur = { found: {}, sel: null, n: 0, pay: 0, done: false };
      this.open_ = true;
      this.render();
      GG.UI.open('screen-ice');
      var body = document.querySelector('#screen-ice .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () {
      this.open_ = false; this.cur = null;
      if (this._raf) cancelAnimationFrame(this._raf);
      this._raf = 0;
    },
    pick: function (id) {
      var c = this.cur;
      if (!c) return;
      GG.Sfx.click();
      c.sel = id;
      if (!c.found[id]) {
        c.found[id] = true; c.n++;
        if (c.n === THINGS.length && !c.done) {
          c.done = true;
          var D = this.data();
          D.all++;
          if (D.day !== GG.Time.day) {
            D.day = GG.Time.day;
            c.pay = 8;
            GG.Save.data.sparkles += c.pay;
            D.paid += c.pay;
            if (GG.Sfx.coin) GG.Sfx.coin();
          }
          GG.Save.save();
        }
      }
      this.render();
    },
    /* what is under the finger on the card */
    hit: function (x, y) {
      var ids = ['fish', 'turtle', 'frog'];
      for (var i = 0; i < ids.length; i++) {
        var H = HOT[ids[i]];
        for (var j = 0; j < H.length; j++) {
          var dx = x - H[j][0], dy = y - H[j][1];
          if (dx * dx + dy * dy < H[j][2] * H[j][2]) return ids[i];
        }
      }
      if (y < ICE_Y1 + 4) return 'ice';
      if (y < MUD_Y + 6) return 'water';
      return null;
    },
    render: function () {
      var c = this.cur, self = this;
      if (!this.open_ || !c || !$('screen-ice')) return;
      var T = null;
      THINGS.forEach(function (t) { if (t.id === c.sel) T = t; });
      $('ip-name').textContent = T ? T.name : 'Who is under the ice?';
      $('ip-fact').textContent = T ? T.fact : 'Tap the ice, the water and each animal to find out how it gets through the winter.';
      $('ip-more').textContent = T && T.more ? T.more : '';
      var row = $('ip-chips');
      row.innerHTML = '';
      THINGS.forEach(function (t) {
        var b = GG.el('button', 'ip-chip' + (c.found[t.id] ? ' got' : '') + (c.sel === t.id ? ' sel' : ''), (c.found[t.id] ? '\u2713 ' : '') + t.name.replace(/^The /, ''));
        b.addEventListener('click', function () { self.pick(t.id); });
        row.appendChild(b);
      });
      $('ip-say').textContent = c.done ? 'You found out how all five get through the winter!' + (c.pay ? ' \u2726 ' + c.pay + ' sparkles for your first look today.' : '') : c.n + ' of ' + THINGS.length + ' found';
      var D = this.data();
      $('ip-count').textContent = D.all ? 'Times you have found all five: ' + D.all + '.' : '';
    },
    loop: function () {
      var self = this;
      if (this._raf) cancelAnimationFrame(this._raf);
      var step = function (now) {
        if (!self.open_ || !self.cur) { self._raf = 0; return; }
        self.drawStage($('ip-stage'), self.cur, now / 1000);
        self._raf = requestAnimationFrame(step);
      };
      this._raf = requestAnimationFrame(step);
    },
    drawStage: function (cv, c, now) {
      if (!cv) return;
      var g = cv.getContext('2d');
      if (!this._bg) {
        this._bg = document.createElement('canvas');
        this._bg.width = SW; this._bg.height = SH;
        this.drawBack(this._bg.getContext('2d'));
      }
      g.drawImage(this._bg, 0, 0);
      /* the fish, hanging almost still in the deep water */
      for (var i = 0; i < FISH_ON.length; i++) {
        var F = FISH_ON[i], def = fishDef(F.id);
        if (!def || !GG.FishArt) continue;
        GG.FishArt.draw(g, def, F.x + Math.sin(now * 0.25 + i * 2) * 14, F.y + Math.sin(now * 0.5 + i) * 3, F.s, !!F.left, now * 0.35 + i);
      }
      /* a few bubbles caught under the ice */
      g.fillStyle = 'rgba(255,255,255,0.55)';
      g.beginPath();
      for (i = 0; i < 7; i++) {
        var bx = 60 + i * 74 + Math.sin(now * 0.4 + i) * 3, by = ICE_Y1 + 4 + (i % 3) * 2;
        g.moveTo(bx + 3 + (i % 2), by); g.ellipse(bx, by, 3 + (i % 2), 2, 0, 0, Math.PI * 2);
      }
      g.fill();
      /* the one she picked */
      var sel = c.sel;
      if (sel) {
        g.save();
        g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.setLineDash([7, 5]); g.lineDashOffset = -now * 12;
        if (HOT[sel]) {
          HOT[sel].forEach(function (h) { g.beginPath(); g.arc(h[0], h[1], h[2] - 4, 0, Math.PI * 2); g.stroke(); });
        } else if (sel === 'ice') {
          GG.roundRect(g, 6, ICE_Y0 - 4, SW - 12, ICE_Y1 - ICE_Y0 + 8, 10); g.stroke();
        } else if (sel === 'water') {
          GG.roundRect(g, 541, ICE_Y1 + 6, 38, MUD_Y - ICE_Y1 - 22, 14); g.stroke();
        }
        g.restore();
      }
      if (!c.n) {
        g.fillStyle = 'rgba(255,255,255,0.82)';
        GG.roundRect(g, 120, 92, 360, 34, 12); g.fill();
        g.fillStyle = '#244a66'; g.font = '700 16px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText('Tap something to find out about it', 300, 109);
      }
    },
    /* everything on the card that does not move */
    drawBack: function (g) {
      var i;
      /* a grey winter sky */
      var sky = g.createLinearGradient(0, 0, 0, ICE_Y0);
      sky.addColorStop(0, '#d7e1ec'); sky.addColorStop(1, '#eef2f7');
      g.fillStyle = sky; g.fillRect(0, 0, SW, ICE_Y0);
      /* the water, colder and lighter at the top, deeper blue below */
      var wat = g.createLinearGradient(0, ICE_Y1, 0, MUD_Y);
      wat.addColorStop(0, '#8dbbd6'); wat.addColorStop(1, '#2f5d80');
      g.fillStyle = wat; g.fillRect(0, ICE_Y1, SW, MUD_Y - ICE_Y1 + 10);
      /* a little light comes down through the ice */
      g.fillStyle = 'rgba(255,255,255,0.07)';
      for (i = 0; i < 4; i++) {
        var lx = 40 + i * 140;
        g.beginPath(); g.moveTo(lx, ICE_Y1); g.lineTo(lx + 50, ICE_Y1); g.lineTo(lx + 110, MUD_Y); g.lineTo(lx + 30, MUD_Y); g.closePath(); g.fill();
      }
      /* the ice, with bubbles frozen in it */
      var ice = g.createLinearGradient(0, ICE_Y0, 0, ICE_Y1);
      ice.addColorStop(0, '#e6f1f9'); ice.addColorStop(1, '#bcd8ec');
      g.fillStyle = ice; g.fillRect(0, ICE_Y0, SW, ICE_Y1 - ICE_Y0);
      g.fillStyle = 'rgba(255,255,255,0.7)';
      var rnd = GG.mulberry32(4401);
      for (i = 0; i < 26; i++) { g.beginPath(); g.arc(rnd() * SW, ICE_Y0 + 8 + rnd() * (ICE_Y1 - ICE_Y0 - 12), 1 + rnd() * 1.8, 0, Math.PI * 2); g.fill(); }
      g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 1;
      for (i = 0; i < 5; i++) {
        var cx = 50 + i * 120 + rnd() * 40, cy = ICE_Y0 + 10 + rnd() * 16;
        g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 14, cy + 8); g.lineTo(cx + 22, cy + 6); g.lineTo(cx + 34, cy + 16); g.stroke();
      }
      g.fillStyle = 'rgba(70,110,150,0.35)'; g.fillRect(0, ICE_Y1 - 2, SW, 2);
      /* snow lying on the ice */
      g.fillStyle = '#ffffff';
      g.beginPath(); g.moveTo(0, ICE_Y0 + 2);
      for (i = 0; i <= 12; i++) g.lineTo(i * 50, ICE_Y0 - 8 - Math.sin(i * 1.7) * 4 - (i % 3) * 2);
      g.lineTo(SW, ICE_Y0 + 2); g.closePath(); g.fill();
      /* the mud on the bottom, with old leaves in it */
      g.fillStyle = '#5b4632';
      g.beginPath(); g.moveTo(0, MUD_Y);
      for (i = 0; i <= 12; i++) g.lineTo(i * 50, MUD_Y - 4 + Math.sin(i * 2.3) * 4);
      g.lineTo(SW, SH); g.lineTo(0, SH); g.closePath(); g.fill();
      for (i = 0; i < 18; i++) {
        g.fillStyle = i % 2 ? 'rgba(140,96,48,0.8)' : 'rgba(96,70,40,0.9)';
        g.beginPath(); g.ellipse(rnd() * SW, MUD_Y + 10 + rnd() * 28, 6 + rnd() * 5, 2.2, rnd() * 3, 0, Math.PI * 2); g.fill();
      }
      /* pond weed, brown and resting for the winter */
      g.strokeStyle = 'rgba(96,104,56,0.85)'; g.lineWidth = 2.4; g.lineCap = 'round';
      [70, 240, 262, 370, 500].forEach(function (x, k) {
        g.beginPath(); g.moveTo(x, MUD_Y + 2);
        g.quadraticCurveTo(x + (k % 2 ? 12 : -10), MUD_Y - 40, x + (k % 2 ? -4 : 6), MUD_Y - 70 - k * 6); g.stroke();
      });
      /* the turtle on the bottom, half in the mud, and the bullfrog lying on it */
      var tu = animal('painted_turtle'), fr = animal('bullfrog');
      if (tu && GG.AnimalArt) GG.AnimalArt.draw(g, tu, 140, 318, 2.6 / (tu.size || 1), false, 0, 0);
      g.fillStyle = '#5b4632';
      g.beginPath(); g.ellipse(140, 326, 70, 11, 0, 0, Math.PI * 2); g.fill();
      if (fr && GG.AnimalArt) GG.AnimalArt.draw(g, fr, 452, 316, 2.2 / (fr.size || 1), true, 0, 0);
      /* the thermometer: 0 C by the ice, 4 C at the bottom */
      var tx = 560;
      g.fillStyle = 'rgba(255,255,255,0.85)';
      GG.roundRect(g, tx - 9, ICE_Y1 + 14, 18, MUD_Y - ICE_Y1 - 34, 9); g.fill();
      var th = g.createLinearGradient(0, ICE_Y1 + 18, 0, MUD_Y - 24);
      th.addColorStop(0, '#7fb3e0'); th.addColorStop(1, '#3a76b8');
      g.fillStyle = th; GG.roundRect(g, tx - 5, ICE_Y1 + 18, 10, MUD_Y - ICE_Y1 - 42, 5); g.fill();
      g.fillStyle = '#ffffff'; g.font = '800 13px Nunito, sans-serif'; g.textAlign = 'right'; g.textBaseline = 'middle';
      g.fillText('0\u00b0C', tx - 24, ICE_Y1 + 22);
      g.fillText('4\u00b0C', tx - 24, MUD_Y - 28);
    },

    init: function () {
      var self = this, cv = $('ip-stage');
      /* v1.78.1: in winter the pond is worked out while the title shows (a
         step of the title's own, main.js), not while the garden loads, and
         never the first time the ice shows */
      if (cv) cv.addEventListener('click', function (e) {
        if (!self.cur) return;
        var r = cv.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var id = self.hit((e.clientX - r.left) * SW / r.width, (e.clientY - r.top) * SH / r.height);
        if (id) self.pick(id);
      });
      document.querySelectorAll('[data-close="screen-ice"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    }
  };
})(window.GG = window.GG || {});
