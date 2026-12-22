/* Guin's Garden - v1.29: the bee hotel.

   A little wooden house on a post at the corner of her front garden, its
   face full of tunnels: drilled holes in two sizes, and a row of hollow
   stems. On sunny days, bees that live alone come and move in. A mother
   flies in and out, between the tunnel and the flowers, filling it room by
   room, and then she seals it: mason bees with mud, leafcutter bees with
   round pieces of leaf, and the grass-carrying wasp with a tuft of grass.

   Later the young chew their way out and fly off, and she can catch them.
   A used tunnel can hide mites and mould, so she swaps in a fresh one, the
   way real bee-hotel keepers do.

   Everything she has lives in Save.data.beeHotel, which an older save does
   not have yet: it is made the first time it is needed, so nothing she has
   is touched. */
(function (GG) {
  'use strict';
  /* v1.156.1: drawing helpers shared from util.js (GG.dr) */
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, nib = GG.dr.nib;
  var $ = GG.$;
  var TAU = Math.PI * 2;

  /* The tunnels in the hotel's face: across from the middle, the height of
     the hole above the ground, the kind of tunnel and how wide it looks.
     Two rows of drilled holes (the two sizes take turns), then a row of
     hollow stems. */
  var COLS = [-9, -3, 3, 9];
  var ROWS = [50, 43.5, 37];
  var TUBES = [];
  (function () {
    for (var r = 0; r < ROWS.length; r++) {
      for (var c = 0; c < COLS.length; c++) {
        var s = r === 2 ? 'big' : ((r + c) % 2 ? 'small' : 'mid');
        TUBES.push({ i: TUBES.length, x: COLS[c], z: ROWS[r], s: s, w: s === 'big' ? 2.15 : (s === 'mid' ? 1.75 : 1.4) });
      }
    }
  })();
  var N = TUBES.length;
  var ROOM = 110;        // game minutes for one room (55 real seconds)
  var HATCH = 2880;      // game minutes from sealing to coming out (two game days)
  var MAX_BUILD = 2;     // mothers at work at once
  var HALF = 17;         // half the hotel's width
  var FRONT = 24;        // how far in front of the post she stands
  var STATES = { build: 1, sealed: 1, used: 1 };

  function kindOf(id) { return GG.HOTEL_KINDS ? GG.HOTEL_KINDS[id] : null; }
  function bugDef(id) { return GG.BUG_BY_ID ? GG.BUG_BY_ID[id] : null; }
  function ell(c, x, y, rx, ry, rot) {
    c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, TAU); c.fill();
  }
  function now() { return GG.Time.day * 1440 + GG.Time.minutes; }
  function randInt(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }

  var Hotel = GG.Hotel = {
    TUBES: TUBES,
    ROOM: ROOM,
    HATCH: HATCH,
    tapped: false,      // she tapped the hotel, so it wins over NET there
    open_: false,
    cool: 10,           // seconds (while she is near, in the daytime) until a new mother may come
    jobs: [],           // the mother at work on each tunnel now, if she is out in the world
    wcool: [],          // seconds until a mother shows up again for that tunnel
    news: [],           // things to tell her, when the screen is clear
    hatch: null,        // young ones coming out now
    hinted: false,
    peekAt: -1,         // the tunnel the card is looking into

    /* ---------- the saved part ---------- */
    data: function () {
      var d = GG.Save.data;
      if (!d.beeHotel || typeof d.beeHotel !== 'object') d.beeHotel = {};
      var H = d.beeHotel;
      if (!Array.isArray(H.t)) H.t = [];
      while (H.t.length < N) H.t.push(null);
      if (H.t.length > N) H.t.length = N;
      for (var i = 0; i < N; i++) {
        var q = H.t[i];
        if (q && (typeof q !== 'object' || !kindOf(q.k) || !STATES[q.st])) H.t[i] = null;
        else if (q) {
          if (!(q.c >= 0)) q.c = 0;
          if (!(q.n >= 1)) q.n = 5;
          if (q.st === 'sealed' && !(q.at >= 0)) q.at = now();
        }
      }
      if (!H.seen || typeof H.seen !== 'object') H.seen = {};
      if (!H.sealed || typeof H.sealed !== 'object') H.sealed = {};
      if (!H.raised || typeof H.raised !== 'object') H.raised = {};
      if (!(H.hint >= 0)) H.hint = 0;
      if (!(H.swaps >= 0)) H.swaps = 0;
      return H;
    },
    /* read it without making it, for the checks made every frame */
    peek: function () {
      var H = GG.Save.data.beeHotel;
      return H && typeof H === 'object' && Array.isArray(H.t) ? H : null;
    },
    tube: function (i) { var H = this.peek(); return H ? H.t[i] || null : null; },
    prop: function () { return GG.World && GG.World.beeHotel; },
    workTime: function () {
      var ph = GG.Time.phase();
      return (ph === 'morning' || ph === 'day') && !GG.Time.rain && !GG.Time.snow && !this.winter();
    },
    /* v1.186.1: in the winter months (the same ones that bring the garden's
       snow) the hotel rests. Bees that live alone nest in spring and summer,
       and their young wait in the sealed tunnels until spring, so no mother
       moves in, none builds and none comes out until March. */
    winter: function () { return !!(GG.Snow && GG.Snow.season && GG.Snow.season()); },
    /* where a tunnel is on the tube: empty, build, egg, grub, cocoon, ready or used */
    stage: function (q) {
      if (!q) return 'empty';
      if (q.st === 'build') return 'build';
      if (q.st === 'used') return 'used';
      var p = (now() - q.at) / HATCH;
      if (p >= 1) return 'ready';
      return p < 0.25 ? 'egg' : (p < 0.6 ? 'grub' : 'cocoon');
    },
    counts: function () {
      var H = this.peek(), o = { build: 0, sealed: 0, ready: 0, used: 0, empty: N };
      if (!H) return o;
      o.empty = 0;
      for (var i = 0; i < N; i++) {
        var st = this.stage(H.t[i]);
        if (st === 'empty') o.empty++;
        else if (st === 'build') o.build++;
        else if (st === 'used') o.used++;
        else if (st === 'ready') { o.ready++; o.sealed++; }
        else o.sealed++;
      }
      return o;
    },
    raisedAll: function () {
      var H = this.peek(), n = 0;
      if (!H || !H.raised) return 0;
      for (var k in H.raised) if (H.raised[k] > 0) n += H.raised[k];
      return n;
    },

    /* ---------- where it is ---------- */
    near: function (P) {
      var S = this.prop();
      if (!S) return null;
      var dx = Math.abs(P.x - S.x), dy = P.y - S.y;
      return (dx < HALF + 10 && dy > 6 && dy < 44) ? S : null;
    },
    at: function (x, y) {
      var S = this.prop();
      if (!S) return null;
      return (Math.abs(x - S.x) < HALF + 3 && y > S.y - 70 && y < S.y + 8) ? S : null;
    },
    front: function () { var S = this.prop(); return { x: S.x, y: S.y + FRONT }; },
    /* the mouth of a tunnel, out in the world */
    mouth: function (i) {
      var S = this.prop(), T = TUBES[i];
      return { x: S.x + T.x, y: S.y + 1, z: T.z };
    },

    /* ---------- the button and the prompt ---------- */
    labelOf: function () {
      var o = this.counts();
      if (o.used && !o.build && !o.ready) return ['CLEAN', 'bee hotel'];
      return ['LOOK', 'bee hotel'];
    },
    promptOf: function () {
      var o = this.counts();
      if (this.winter()) {
        if (o.used && !o.empty) return 'The tunnels are used. Tap to swap in fresh ones';
        return o.sealed ? 'Young ones are waiting in your bee hotel for spring. Tap to look' : 'Your bee hotel is resting for the winter. Tap to look';
      }
      if (o.ready) return 'Some babies are nearly ready to come out. Tap to look';
      if (o.build) return 'A mother is busy in your bee hotel. Tap to look';
      if (o.used && !o.empty) return 'The tunnels are used. Tap to swap in fresh ones';
      if (o.sealed) return 'Babies are growing in your bee hotel. Tap to look';
      return this.workTime() ? 'Your bee hotel. Tap to look' : 'Your bee hotel. Bees move in on sunny days';
    },
    act: function () {
      GG.Input.clearTarget();
      this.tapped = false;
      GG.Sfx.click();
      this.open();
    },

    /* ---------- flowers for the mothers ---------- */
    bedFlowering: function (i) {
      var B = GG.Beds;
      if (!B || !B.bed) return false;
      var b = B.bed(i), s = b && b.p && GG.BED_SEED_BY_ID ? GG.BED_SEED_BY_ID[b.p] : null;
      if (!s || !s.visitors || !s.visitors.length || !(b.g >= 1)) return false;
      var st = B.state(i);
      return st === 'pick' || st === 'picked';
    },
    anyBedFlowering: function () {
      var B = GG.Beds;
      if (!B || !B.SPOTS) return false;
      for (var i = 0; i < B.SPOTS.length; i++) if (this.bedFlowering(i)) return true;
      return false;
    },
    /* a flower to fly to: one of her flowering beds, or else the flowers in
       the grass in front of the garden */
    flowerSpot: function () {
      var B = GG.Beds, S = this.prop(), W = GG.World, out = [], i;
      if (B && B.SPOTS) for (i = 0; i < B.SPOTS.length; i++) if (this.bedFlowering(i)) out.push(B.SPOTS[i]);
      if (out.length && Math.random() < 0.8) {
        var s = out[Math.floor(Math.random() * out.length)];
        return { x: s.x + GG.rand(-8, 8), y: s.y - 6, z: GG.rand(15, 21) };
      }
      for (i = 0; i < 10; i++) {
        var a = GG.rand(0.15, 0.85) * Math.PI, d = GG.rand(70, 140);
        var x = S.x + Math.cos(a) * d, y = S.y + Math.sin(a) * d * 0.8;
        if (!W.isWater(x, y) && x > 60 && y > 70 && x < W.W - 60 && y < W.H - 60) return { x: x, y: y, z: GG.rand(10, 14) };
      }
      return { x: S.x, y: S.y + 80, z: 12 };
    },

    /* ---------- every frame, out in the world ---------- */
    update: function (dt, P) {
      var S = this.prop();
      if (!S) return;
      var H = this.peek(), work = this.workTime();
      var dist = GG.dist(P.x, P.y, S.x, S.y), i;
      if (this.tapped && !GG.Input.moveTarget && !this.near(P)) this.tapped = false;

      /* v1.186.1: once a visit in winter, say why it is quiet */
      if (!this.winterSaid && this.winter() && dist < 170 && !GG.UI.anyOpen() && !GG.UI.toastBusy()) {
        this.winterSaid = true;
        GG.UI.toast('Your bee hotel is resting for the winter. Bees that live alone nest in spring and summer, and their young wait in the sealed tunnels until spring.', 5600);
      }
      /* the first sunny day she comes by, tell her what it is for */
      if (!this.hinted && work && dist < 170 && !(H && H.hint) && !GG.UI.anyOpen() && !GG.UI.toastBusy()) {
        this.hinted = true;
        this.data().hint = 1;
        GG.Save.save();
        GG.UI.toast('This is your bee hotel! Bees that live alone lay their eggs in its little tunnels. Stay a while and see who moves in.', 5200);
      }

      /* the mothers fill their tunnels, room by room, in the daytime */
      if (H && work) {
        for (i = 0; i < N; i++) {
          var q = H.t[i];
          if (!q || q.st !== 'build') continue;
          q.c += dt * GG.Time.RATE / ROOM;
          if (q.c >= q.n) this.seal(i);
        }
      }

      /* now and then, a new mother moves in */
      if (work && dist < 520) {
        if (this.cool > 0) this.cool -= dt;
        else if (!GG.UI.anyOpen()) {
          var o = this.counts();
          if (o.build < MAX_BUILD) this.arrive();
          this.cool = this.anyBedFlowering() ? GG.rand(40, 75) : GG.rand(90, 150);
        }
      }

      this.workers(dt, P, S, dist, work);
      this.hatching(dt, P, S, dist, work);

      /* tell her the news when the screen is clear */
      if (this.news.length && dist < 560 && !GG.UI.anyOpen() && !GG.UI.toastBusy()) {
        GG.UI.toast(this.news.shift(), 6500);
      }
    },

    /* a mother picks a free tunnel of the size she likes */
    arrive: function () {
      var H = this.data(), cands = [], i, k;
      var free = {};
      for (i = 0; i < N; i++) if (!H.t[i]) (free[TUBES[i].s] = free[TUBES[i].s] || []).push(i);
      (GG.HOTEL_ORDER || []).forEach(function (id) {
        var K = kindOf(id);
        if (K && bugDef(K.bug) && free[K.size] && free[K.size].length) cands.push(id);
      });
      if (!cands.length) return false;
      var fresh = cands.filter(function (id) { return !H.seen[id]; });
      var pool = fresh.length && Math.random() < 0.7 ? fresh : cands, tot = 0;
      pool.forEach(function (id) { tot += kindOf(id).w; });
      var r = Math.random() * tot;
      k = pool[pool.length - 1];
      for (i = 0; i < pool.length; i++) { r -= kindOf(pool[i]).w; if (r <= 0) { k = pool[i]; break; } }
      var K = kindOf(k), list = free[K.size], ti = list[Math.floor(Math.random() * list.length)];
      H.t[ti] = { k: k, c: 0, n: randInt(K.rooms[0], K.rooms[1]), st: 'build' };
      if (!H.seen[k]) { H.seen[k] = GG.Time.day + 1; this.news.push(K.arrive); GG.Sfx.unlocked(); }
      this.wcool[ti] = 0;
      GG.Save.save();
      if (this.open_) this.render();
      return true;
    },

    /* she has filled her tunnel: she seals it and goes */
    seal: function (i) {
      var H = this.data(), q = H.t[i], K = kindOf(q.k);
      q.st = 'sealed'; q.at = now(); q.c = q.n;
      if (!H.sealed[q.k]) { H.sealed[q.k] = 1; this.news.push(K.seal); }
      var v = this.jobs[i];
      if (v && v.hotel) v.hotel.leave = true;
      GG.Save.save();
      if (this.open_) this.render();
    },

    /* the mothers out in the world, going between the tunnel and the flowers */
    workers: function (dt, P, S, dist, work) {
      var H = this.peek(), C = GG.Critters;
      for (var i = 0; i < N; i++) {
        var v = this.jobs[i];
        if (v && (C.list.indexOf(v) < 0 || !v.hotel || v.hotel.i !== i)) v = this.jobs[i] = null;
        var q = H ? H.t[i] : null;
        if (!q || q.st !== 'build') { if (v && v.hotel && !v.hotel.leave) v.hotel.leave = true; continue; }
        if (v || dist > 560 || !work) continue;
        if (this.wcool[i] > 0) { this.wcool[i] -= dt; continue; }
        if (this.spawnWorker(i, q)) this.wcool[i] = GG.rand(8, 14);
        else this.wcool[i] = 3;
      }
    },
    spawnWorker: function (i, q) {
      var K = kindOf(q.k), def = K && bugDef(K.bug), C = GG.Critters;
      if (!def) return false;
      var f = this.flowerSpot(), m = this.mouth(i);
      /* she comes in from her flower, or from a little way off */
      var x = f.x, y = f.y;
      if (GG.dist(x, y, m.x, m.y) < 60) { x = m.x + GG.rand(-120, 120); y = m.y + GG.rand(70, 130); }
      C.add(def, x, y);
      var v = C.list[C.list.length - 1];
      v.hz = f.z; v.z = v.hz;
      v.hotel = { i: i, ph: 'to', tm: 0 };
      this.jobs[i] = v;
      return true;
    },

    /* young ones coming out of a tunnel that is ready */
    hatching: function (dt, P, S, dist, work) {
      var H = this.peek(), C = GG.Critters, h = this.hatch, i;
      if (!H) return;
      if (!h) {
        if (!work || dist > 320 || GG.UI.anyOpen() || GG.UI.toastBusy()) return;
        for (i = 0; i < N; i++) {
          if (this.stage(H.t[i]) !== 'ready') continue;
          var K = kindOf(H.t[i].k);
          this.hatch = { i: i, k: H.t[i].k, left: Math.min(3, Math.max(2, H.t[i].n - 2)), n: 0, tm: 1.2 };
          GG.Sfx.unlocked();
          GG.UI.toast(K.out, 5600);
          if (this.open_) this.render();
          return;
        }
        return;
      }
      var q = H.t[h.i];
      if (!q || q.st !== 'sealed') { this.hatch = null; return; }
      h.tm -= dt;
      if (h.tm > 0) return;
      if (h.left > 0) {
        var def = bugDef(kindOf(h.k).bug), m = this.mouth(h.i);
        if (def) {
          C.add(def, m.x, m.y + 1);
          var v = C.list[C.list.length - 1];
          v.hz = m.z; v.z = m.z;
          v.angle = Math.PI / 2;
          v.raised = true;
          v.hotel = { i: -1, ph: 'born', tm: 1.1 };
          h.n++;
        }
        h.left--;
        h.tm = h.left > 0 ? 1.5 : 2.2;
        return;
      }
      /* all out: the tunnel is used now */
      var D = this.data();
      D.t[h.i] = { k: h.k, c: 0, n: q.n, st: 'used' };
      D.raised[h.k] = (D.raised[h.k] || 0) + h.n;
      GG.Save.save();
      var K2 = kindOf(h.k);
      if (h.n) this.news.unshift(h.n + ' ' + K2.done + ' You helped them grow up!');
      this.hatch = null;
      if (this.open_) this.render();
    },

    /* she swaps the used tunnels for fresh ones */
    swap: function () {
      var H = this.data(), n = 0;
      for (var i = 0; i < N; i++) if (H.t[i] && H.t[i].st === 'used') { H.t[i] = null; n++; }
      if (!n) return 0;
      H.swaps++;
      GG.Save.save();
      GG.Sfx.click();
      GG.UI.toast(n === 1 ? 'You swap in a fresh tunnel. It is clean and ready for a new mother.'
        : 'You swap in ' + n + ' fresh tunnels. They are clean and ready for new mothers.', 3600);
      if (this.open_) this.render();
      return n;
    },

    /* ---------- drawing ---------- */
    /* the hotel's face: x, y is the foot of the post */
    drawFace: function (c, x, y, H, t, big, still) {
      var i, T, q, st, mx, my;
      for (i = 0; i < N; i++) {
        T = TUBES[i]; q = H ? H.t[i] : null; st = this.stage(q);
        mx = x + T.x; my = y - T.z;
        var w = T.w;
        if (T.s === 'big') {
          /* a hollow stem, cut off square */
          c.fillStyle = '#e3cf8e'; ell(c, mx, my, w + 0.9, w + 0.75);
          c.fillStyle = '#c4a85e'; ell(c, mx + 0.25, my + 0.2, w + 0.35, w + 0.25);
        } else {
          c.fillStyle = 'rgba(120,80,40,0.45)'; ell(c, mx, my + 0.35, w + 0.35, w + 0.3);
        }
        if (st === 'empty' || st === 'build' || st === 'used') {
          c.fillStyle = st === 'used' ? '#4a3622' : '#2d1f14';
          ell(c, mx, my, w, w * 0.92);
          if (st === 'used') {
            /* a ragged edge where the young chewed out */
            c.fillStyle = q.k === 'mason_bee' ? '#8b7458' : (q.k === 'leafcutter_bee' ? '#7a8f4a' : '#b2b46a');
            for (var k = 0; k < 4; k++) {
              var a = k * 1.7 + i;
              ell(c, mx + Math.cos(a) * w * 0.85, my + Math.sin(a) * w * 0.8, w * 0.28, w * 0.24);
            }
          }
          if (st === 'build' && q) {
            /* how full it is, showing just inside the mouth when nearly done */
            var fill = q.c / q.n;
            if (fill > 0.7) {
              c.fillStyle = q.k === 'mason_bee' ? 'rgba(139,116,88,0.8)' : (q.k === 'leafcutter_bee' ? 'rgba(106,156,60,0.75)' : 'rgba(190,196,110,0.7)');
              ell(c, mx, my + w * 0.2, w * 0.7 * (fill - 0.5) * 2, w * 0.45 * (fill - 0.5) * 2);
            }
          }
          continue;
        }
        /* sealed */
        this.plug(c, q.k, mx, my, w, t, i, st === 'ready', still ? 'base' : null);
      }
    },
    /* v1.46.1: the hotel standing in her garden is one ready-made picture,
       made again only when a tunnel changes; the grass tufts that sway in
       the wasps' doors are drawn on top, where they stand */
    pictureKey: function (H) {
      if (!H) return '-';
      var s = '', i, q, st, k;
      for (i = 0; i < N; i++) {
        q = H.t[i]; st = this.stage(q);
        k = !q ? '' : (q.k === 'mason_bee' ? 'm' : (q.k === 'leafcutter_bee' ? 'l' : 'g'));
        if (st === 'empty') s += '0';
        else if (st === 'build') s += 'b' + k + (q.c / q.n > 0.7 ? q.c + '/' + q.n : '') + ',';
        else if (st === 'used') s += 'u' + k;
        else if (st === 'ready') s += 'r' + k;
        else s += 's' + k;
      }
      return s;
    },
    drawTufts: function (c, x, y, H, t) {
      if (!H) return;
      for (var i = 0; i < N; i++) {
        var q = H.t[i];
        if (!q || q.k === 'mason_bee' || q.k === 'leafcutter_bee') continue;
        var st = this.stage(q);
        if (st === 'empty' || st === 'build' || st === 'used') continue;
        var T = TUBES[i];
        this.plug(c, q.k, x + T.x, y - T.z, T.w, t, i, st === 'ready', 'tuft');
      }
    },
    /* part: 'base' leaves out a grass tuft's swaying stems (and the hole
       chewed in it), 'tuft' draws only those; nothing draws all of it */
    plug: function (c, k, mx, my, w, t, i, ready, part) {
      if (k === 'mason_bee') {
        c.fillStyle = '#8b7458'; ell(c, mx, my, w, w * 0.92);
        c.fillStyle = '#a08a6a'; ell(c, mx - w * 0.28, my - w * 0.3, w * 0.42, w * 0.3);
        c.fillStyle = '#6e5a42'; ell(c, mx + w * 0.3, my + w * 0.3, w * 0.25, w * 0.2);
      } else if (k === 'leafcutter_bee') {
        c.fillStyle = '#4f7f2a'; ell(c, mx, my, w, w * 0.92);
        c.fillStyle = '#76ad45'; ell(c, mx, my - w * 0.08, w * 0.8, w * 0.72);
        nib(c, 'rgba(60,100,30,0.75)', Math.max(0.3, w * 0.16));
        pen(c, mx - w * 0.55, my - w * 0.1); c.quadraticCurveTo(mx, my + w * 0.25, mx + w * 0.55, my - w * 0.1); c.stroke();
      } else {
        /* a tuft of grass, stuffed in and sticking out */
        if (part !== 'tuft') { c.fillStyle = '#9aa75a'; ell(c, mx, my, w, w * 0.92); }
        if (part === 'base') return;
        nib(c, '#b7c46c', Math.max(0.4, w * 0.22)); c.lineCap = 'round';
        var sw = Math.sin(t * 1.3 + i) * 0.4;
        c.beginPath();
        for (var g = 0; g < 4; g++) {
          var a = -0.9 + g * 0.6;
          c.moveTo(mx + Math.sin(a) * w * 0.4, my + w * 0.1);
          c.quadraticCurveTo(mx + Math.sin(a) * w * 1.6, my + w * 0.6, mx + Math.sin(a) * w * 2.2 + sw, my + w * 1.9);
        }
        c.stroke();
        c.lineCap = 'butt';
      }
      if (ready) {
        /* a little hole being chewed through the plug */
        c.fillStyle = '#2d1f14'; ell(c, mx + w * 0.15, my - w * 0.05, w * 0.36, w * 0.32);
      }
    },
    drawProp: function (c, x, y, r, t, H, still) {
      /* shadow */
      c.fillStyle = 'rgba(30,50,20,0.2)';
      ell(c, x + 1, y + 2, 9, 3);
      /* the post */
      rect(c, '#7a5530', x - 2, y - 31, 4, 32);
      rect(c, '#9a7040', x - 2, y - 31, 1.4, 32);
      rect(c, '#5e3f22', x - 2, y - 31, 4, 1.2);
      /* the box: a back, two sides and the face */
      c.fillStyle = '#9b6a3a';
      GG.roundRect(c, x - 15.5, y - 56, 31, 25, 1.6); c.fill();
      c.fillStyle = '#c89559';
      GG.roundRect(c, x - 14, y - 55, 28, 23, 1.2); c.fill();
      /* the drilled block and the stems below it */
      rect(c, '#d9ab6d', x - 13, y - 54, 26, 14.5);
      c.fillStyle = 'rgba(150,100,50,0.25)';
      c.fillRect(x - 13, y - 47.2, 26, 0.6);
      rect(c, '#b98a4f', x - 13, y - 39.6, 26, 1);
      rect(c, '#a77a46', x - 13, y - 38.6, 26, 5.2);
      this.drawFace(c, x, y, H, t, false, still);
      /* the roof */
      c.fillStyle = '#c9553e';
      pen(c, x - 19, y - 54); c.lineTo(x, y - 64.5); c.lineTo(x + 19, y - 54);
      c.lineTo(x + 19, y - 52.4); c.lineTo(x, y - 62.4); c.lineTo(x - 19, y - 52.4); shut(c);
      c.fillStyle = '#e0705a';
      pen(c, x - 19, y - 54); c.lineTo(x, y - 64.5); c.lineTo(x, y - 63.2); c.lineTo(x - 17.6, y - 53.6); shut(c);
      c.fillStyle = '#a8432f';
      pen(c, x - 14, y - 55.2); c.lineTo(x, y - 62.4); c.lineTo(x + 14, y - 55.2); shut(c);
    },

    /* ---------- the card ---------- */
    open: function () {
      this.open_ = true;
      this.peekAt = -1;
      this.render();
      GG.UI.open('screen-hotel');
    },
    close: function () { this.open_ = false; },
    /* the tunnel worth looking into: one being built, then one with babies */
    bestPeek: function () {
      var H = this.peek();
      if (!H) return -1;
      var order = ['ready', 'build', 'cocoon', 'grub', 'egg', 'used'];
      for (var o = 0; o < order.length; o++) {
        for (var i = 0; i < N; i++) if (this.stage(H.t[i]) === order[o]) return i;
      }
      return -1;
    },
    peekList: function () {
      var H = this.peek(), out = [];
      if (!H) return out;
      for (var i = 0; i < N; i++) if (H.t[i]) out.push(i);
      return out;
    },
    render: function () {
      if (!this.open_ || !$('screen-hotel')) return;
      var self = this, H = this.peek(), o = this.counts(), work = this.workTime(), i;

      /* the picture of the hotel */
      var cv = $('bh-art');
      if (cv) {
        var c = cv.getContext('2d');
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.clearRect(0, 0, cv.width, cv.height);
        c.fillStyle = work ? '#e6f4d8' : '#d9deea';
        c.fillRect(0, 0, cv.width, cv.height);
        c.setTransform(4.8, 0, 0, 4.8, 0, 0);
        this.drawProp(c, 25, 68, 0, 0, H);
        c.setTransform(1, 0, 0, 1, 0, 0);
      }
      $('bh-kick').textContent = this.winter() ? (o.sealed ? 'Waiting for spring' : 'Resting for the winter')
        : o.build ? (o.build === 1 ? 'A mother at work' : o.build + ' mothers at work')
        : (o.ready ? 'Nearly ready to open' : (o.sealed ? 'Babies growing inside' : (work ? 'Open for guests' : 'Quiet for now')));
      $('bh-name').textContent = 'Your Bee Hotel';
      var parts = [];
      if (o.build) parts.push(o.build + (this.winter() ? ' half filled until spring' : (o.build === 1 ? ' tunnel being filled' : ' tunnels being filled')));
      if (o.sealed) parts.push(o.sealed + ' sealed');
      if (o.used) parts.push(o.used + ' used');
      parts.push(o.empty + ' empty');
      var line = parts.join(', ') + '.';
      if (!o.build && !o.sealed && !o.used) line = work ? 'All ' + N + ' tunnels are empty. Bees move in on sunny days, sooner if your beds are in flower.' : (this.winter() ? 'All ' + N + ' tunnels are empty. Bees move in again in the spring.' : 'Bees move in on sunny days. Come back in the daytime.');
      if (this.winter()) line += ' Bees that live alone nest in spring and summer. In winter, their young wait in the sealed tunnels until spring.';
      $('bh-state').textContent = line;

      var acts = $('bh-acts');
      acts.innerHTML = '';
      if (o.used) {
        var b = GG.el('button', 'btn primary', o.used === 1 ? 'Swap in a fresh tunnel' : 'Swap in ' + o.used + ' fresh tunnels');
        b.addEventListener('click', function () { self.swap(); });
        acts.appendChild(b);
      }
      acts.style.display = acts.children.length ? '' : 'none';

      /* a look inside one tunnel */
      var list = this.peekList();
      if (this.peekAt < 0 || list.indexOf(this.peekAt) < 0) this.peekAt = this.bestPeek();
      var box = $('bh-peekbox');
      if (this.peekAt < 0) box.style.display = 'none';
      else {
        box.style.display = '';
        var q = H.t[this.peekAt], K = kindOf(q.k), st = this.stage(q), P = GG.HOTEL_PEEK;
        var pc = $('bh-peek');
        this.drawPeek(pc, q, st);
        var nm = { build: 'Being filled', egg: 'Sealed: eggs', grub: 'Sealed: grubs', cocoon: 'Sealed: cocoons', ready: 'Nearly ready', used: 'Used' }[st];
        $('bh-peekname').textContent = 'Inside a ' + K.name + ' tunnel: ' + nm.toLowerCase();
        var txt = st === 'build' ? P.build[K.plug]
          : (st === 'grub' || st === 'cocoon' ? P[st][K.young] : P[st]);
        $('bh-peekline').textContent = txt;
        var more = $('bh-peeknext');
        more.style.display = list.length > 1 ? '' : 'none';
        more.textContent = 'Next tunnel ›';
      }

      /* the tenants */
      var kl = $('bh-kinds'), seenN = 0;
      kl.innerHTML = '';
      (GG.HOTEL_ORDER || []).forEach(function (id) {
        var K = kindOf(id), bd = K && bugDef(K.bug);
        if (!bd) return;
        var has = !!(H && H.seen[id]);
        if (has) seenN++;
        var row = GG.el('div', 'favrow bedvis hotelvis' + (has ? ' done' : ''));
        var vc = document.createElement('canvas'); vc.width = 128; vc.height = 112;
        var vg = vc.getContext('2d'); vg.scale(2, 2);
        GG.BugArt.draw(vg, bd, 32, 28, 1.7, -Math.PI / 2, 1.2, has ? null : { silhouette: true });
        row.appendChild(vc);
        var tx = GG.el('div', 'grow');
        var n = H && H.raised[id] ? H.raised[id] : 0;
        tx.appendChild(GG.el('div', 'who', K.plug === 'mud' ? 'seals with mud' : (K.plug === 'leaf' ? 'seals with leaves' : 'seals with grass')));
        tx.appendChild(GG.el('div', 'what', has ? bd.name : '???'));
        tx.appendChild(GG.el('div', 'why', has ? K.how : 'Not moved in yet. Keep watching on sunny days.'));
        if (has) tx.appendChild(GG.el('div', 'why hotelreal', K.real));
        if (n) tx.appendChild(GG.el('div', 'why hotelraised', n + ' raised in your hotel'));
        row.appendChild(tx);
        row.appendChild(GG.el('div', 'tick', has ? '✓' : '?'));
        kl.appendChild(row);
      });
      var all = this.raisedAll();
      $('bh-count').textContent = seenN + ' of 3 kinds have moved in.' + (all ? ' You have helped raise ' + all + (all === 1 ? ' young one' : ' young ones') + ' so far.' : '');
    },

    /* the side of one tunnel, cut away so she can see in: the back is on
       the left and the door on the right */
    drawPeek: function (cv, q, st) {
      var c = cv.getContext('2d'), W = cv.width, Hh = cv.height;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, Hh);
      c.setTransform(W / 300, 0, 0, W / 300, 0, 0);
      var h = Hh * 300 / W;
      /* the wood around it */
      c.fillStyle = '#d9ab6d'; GG.roundRect(c, 4, 8, 292, h - 16, 8); c.fill();
      c.fillStyle = 'rgba(150,100,50,0.25)';
      for (var g = 0; g < 4; g++) c.fillRect(10, 14 + g * 11, 270, 0.8);
      var x0 = 14, x1 = 262, cy = h / 2, r = 13;
      /* the tunnel */
      c.fillStyle = '#5a412a'; GG.roundRect(c, x0, cy - r, x1 - x0 + 30, r * 2, 4); c.fill();
      rect(c, '#6e5236', x0 + 2, cy - r + 2, x1 - x0 + 26, 4);
      var K = kindOf(q.k), n = q.n, done = st === 'build' ? Math.floor(q.c) : n;
      var part = st === 'build' ? q.c - Math.floor(q.c) : 0;
      var len = (x1 - x0) * (st === 'build' ? 1 : 1), cw = len / (n + 0.6);
      var p = st === 'used' || st === 'build' || st === 'ready' ? 1 : (now() - q.at) / HATCH;
      var i, x;
      if (K.plug === 'grass') {
        /* crickets for the babies, and the grass packed in at the door */
        var nc = st === 'build' ? done * 2 + (part > 0.5 ? 1 : 0) : n * 2;
        var shown = st === 'used' ? 0 : nc;
        for (i = 0; i < shown; i++) {
          x = x0 + 12 + i * (len * 0.78 / Math.max(6, n * 2));
          if (st === 'build' || st === 'egg' || (st === 'grub' && i % 2)) this.cricket(c, x, cy + 2, i);
        }
        var nl = st === 'build' ? 0 : n;
        for (i = 0; i < nl; i++) {
          x = x0 + 16 + i * (len * 0.78 / Math.max(3, n));
          this.young(c, x, cy, st, K, 0.9, i);
        }
        if (st !== 'build' && st !== 'used') {
          nib(c, '#b7c46c', 2.2); c.lineCap = 'round';
          c.beginPath();
          for (i = 0; i < 9; i++) {
            var gy = cy - r + 3 + i * 2.6;
            c.moveTo(x1 - 26, gy); c.quadraticCurveTo(x1 + 6, gy + Math.sin(i) * 3, x1 + 40, gy + (i - 4) * 2.4);
          }
          c.stroke(); c.lineCap = 'butt';
        }
      } else {
        for (i = 0; i < done + (part > 0 ? 1 : 0) && i < n; i++) {
          x = x0 + i * cw;
          var girl = i < Math.ceil(n * 0.45), w2 = cw - 2;
          if (K.plug === 'leaf') {
            /* a leaf cup */
            c.fillStyle = '#5c8f34'; GG.roundRect(c, x + 1, cy - r + 1.5, w2, r * 2 - 3, 9); c.fill();
            c.fillStyle = '#7cb049'; GG.roundRect(c, x + 3, cy - r + 3.5, w2 - 4, r * 2 - 7, 7); c.fill();
            nib(c, 'rgba(60,100,30,0.6)', 1);
            pen(c, x + 4, cy - 4); c.quadraticCurveTo(x + w2 * 0.5, cy - 9, x + w2 - 3, cy - 3); c.stroke();
          }
          var filling = st === 'build' && i === done;
          if (K.plug !== 'leaf' && !filling) {
            /* a mud wall at the end of the room, once the room is done */
            rect(c, '#8b7458', x + cw - 3, cy - r, 3.4, r * 2);
            rect(c, '#a08a6a', x + cw - 3, cy - r, 1.2, r * 2);
          }
          var pol = filling ? Math.min(1, part * 1.4) : 1;
          if (st === 'used') continue;
          /* the pollen loaf, getting smaller as the grub eats it */
          var eat = st === 'grub' ? Math.max(0.25, 1 - (p - 0.25) / 0.35 * 0.8) : (st === 'cocoon' || st === 'ready' ? 0 : 1);
          var pr = (girl ? 8.5 : 7) * pol * eat;
          if (pr > 0.5) {
            c.fillStyle = '#f2b632'; ell(c, x + cw * 0.42, cy + 3, pr * 1.15, pr * 0.85);
            c.fillStyle = '#f7cf62'; ell(c, x + cw * 0.38, cy + 1.2, pr * 0.6, pr * 0.4);
          }
          if (!filling || part > 0.7) this.young(c, x + cw * 0.45, cy, st, K, girl ? 1 : 0.85, i);
        }
        if (st !== 'build' && st !== 'used') {
          /* the plug at the door */
          var px = x0 + n * cw;
          if (K.plug === 'leaf') {
            for (i = 0; i < 4; i++) { rect(c, i % 2 ? '#5c8f34' : '#76ad45', px + i * 3.4, cy - r, 3.4, r * 2); }
          } else {
            rect(c, '#8b7458', px, cy - r, 12, r * 2);
            rect(c, '#a08a6a', px, cy - r, 4, r * 2);
          }
          if (st === 'ready') { c.fillStyle = '#2d1f14'; ell(c, px + 6, cy - 2, 3.6, 4); }
        }
      }
      /* a label for the back and the door */
      c.fillStyle = 'rgba(70,45,20,0.75)';
      /* (v1.223.1) 13 px here is about 15 px on a phone, as the picture is drawn 300 wide and shown 360 */
      c.font = 'bold 13px "Trebuchet MS", sans-serif';
      c.textAlign = 'left'; c.fillText(K.plug === 'grass' ? 'back' : 'back: girls', x0 + 1, 19);
      c.textAlign = 'right'; c.fillText(K.plug === 'grass' ? 'door' : 'door: boys', 292, 19);
      c.textAlign = 'left';
      c.setTransform(1, 0, 0, 1, 0, 0);
    },
    /* a tree cricket, stung and still */
    cricket: function (c, x, y, i) {
      c.save(); c.translate(x, y); c.rotate((i % 2 ? 0.25 : -0.2));
      c.fillStyle = '#a6cf7a'; ell(c, 0, 0, 7, 2.4);
      c.fillStyle = '#c7e39c'; ell(c, -1, -0.8, 4.5, 1.1);
      nib(c, '#7fa957', 0.7);
      pen(c, -6.5, -0.5); c.lineTo(-11, -3.5); c.moveTo(2, 1.5); c.lineTo(6, 4.2); c.moveTo(-1, 1.6); c.lineTo(-3, 4.4); c.stroke();
      c.restore();
    },
    /* an egg, a grub, a cocoon or a nearly grown bee */
    young: function (c, x, y, st, K, s, i) {
      if (st === 'build' || st === 'egg') {
        c.fillStyle = '#fffbea';
        ell(c, x + 2, y - 4.5 * s, 3.6 * s, 1.3 * s, -0.5);
        return;
      }
      if (st === 'grub') {
        c.fillStyle = '#fbf3dc';
        c.beginPath(); c.arc(x, y - 1, 5.5 * s, 0.4, Math.PI * 1.75); c.lineWidth = 4 * s;
        c.strokeStyle = '#fbf3dc'; c.stroke();
        c.fillStyle = '#e8dcbc'; ell(c, x + 4 * s, y - 4 * s, 1.6 * s, 1.6 * s);
        return;
      }
      if (st === 'cocoon' || st === 'ready') {
        c.fillStyle = K.plug === 'grass' ? '#c7a27a' : '#9b6f45';
        ell(c, x, y, 8 * s, 5.6 * s);
        c.fillStyle = K.plug === 'grass' ? '#d9bb94' : '#b48558';
        ell(c, x - 2 * s, y - 1.8 * s, 4.5 * s, 2.2 * s);
        if (st === 'ready') {
          c.fillStyle = K.bug === 'mason_bee' ? '#2a3a6e' : '#2a2624';
          ell(c, x + 4.5 * s, y, 2.2 * s, 2 * s);
        }
      }
    },

    init: function () {
      var self = this;
      GG.closers('screen-hotel').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      var nx = $('bh-peeknext'), pk = $('bh-peek');
      function next() {
        var L = self.peekList();
        if (L.length < 2) return;
        GG.Sfx.click();
        self.peekAt = L[(L.indexOf(self.peekAt) + 1) % L.length];
        self.render();
      }
      if (nx) nx.addEventListener('click', next);
      if (pk) pk.addEventListener('click', next);
    }
  };

  /* ---------- a mother going between her tunnel and the flowers ---------- */
  Hotel.pull = function (v, dt) {
    var j = v.hotel;
    if (!j) return;
    if (v.angry > 0) { v.hotel = null; v.hid = false; v.hz = null; return; }
    v.flee = 0; v.alert = 0; v.prey = null; v.hunt = 1;
    if (v.hz == null) v.hz = v.z;
    var tx, ty, tz, i = j.i;
    if (j.ph === 'born') {
      /* just out of the tunnel: it drops forward off the hotel */
      j.tm -= dt;
      v.vx = 0; v.vy = 16;
      v.hz += (Math.max(v.baseZ, 24) - v.hz) * Math.min(1, dt * 1.5);
      v.z = v.hz;
      v.angle = Math.PI / 2;
      if (j.tm <= 0) j.ph = 'free';
      return;
    }
    if (j.ph === 'free') {
      /* off she goes, an ordinary bee again */
      v.hz += (v.baseZ - v.hz) * Math.min(1, dt * 2);
      v.z = v.hz;
      if (Math.abs(v.hz - v.baseZ) < 1) { v.hotel = null; v.hz = null; }
      return;
    }
    if (i < 0 || !Hotel.prop()) { j.ph = 'free'; return; }
    var m = Hotel.mouth(i), work = Hotel.workTime();
    if (j.ph === 'in') {
      v.hid = true;
      v.x = m.x; v.y = m.y; v.hz = m.z; v.z = m.z; v.vx = v.vy = 0;
      j.tm -= dt;
      if (j.tm > 0) return;
      if (!j.leave && !work) { j.tm = 2; return; }    // she stays in when it is not flying weather
      v.hid = false;
      j.ph = 'out'; j.tm = 0.6;
      v.angle = Math.PI / 2;
      return;
    }
    if (j.ph === 'out') {
      j.tm -= dt;
      v.vx = 0; v.vy = 18;
      v.z = v.hz;
      if (j.tm <= 0) {
        if (j.leave) { j.ph = 'free'; return; }
        var f = Hotel.flowerSpot();
        j.ph = 'go'; j.tx = f.x; j.ty = f.y; j.tz = f.z;
      }
      return;
    }
    if (j.ph === 'feed') {
      j.tm -= dt;
      var wob = v.t * 1.7;
      v.vx = Math.cos(wob) * 9; v.vy = Math.sin(wob * 1.3) * 6;
      v.z = v.hz + Math.sin(v.t * 8) * 0.8;
      if (j.tm <= 0) j.ph = 'to';
      return;
    }
    if (j.leave && j.ph === 'go') { j.ph = 'free'; return; }
    if (j.ph === 'to') { tx = m.x; ty = m.y; tz = m.z; }
    else { tx = j.tx; ty = j.ty; tz = j.tz; }
    var dx = tx - v.x, dy = ty - v.y, d = Math.sqrt(dx * dx + dy * dy);
    var sp = Math.max(v.def.speed, 30) * (d < 40 ? 0.7 : 1.1);
    if (d < 2.5 && Math.abs(tz - v.hz) < 2.5) {
      if (j.ph === 'to') { j.ph = 'in'; j.tm = GG.rand(4, 7); v.angle = -Math.PI / 2; v.hid = true; v.x = tx; v.y = ty; v.hz = tz; v.z = tz; v.vx = v.vy = 0; return; }
      j.ph = 'feed'; j.tm = GG.rand(3, 6);
      return;
    }
    var step = Math.min(d, sp * dt);
    v.vx = d > 0.01 ? dx / d * step / dt : 0;
    v.vy = d > 0.01 ? dy / d * step / dt : 0;
    v.hz += (tz - v.hz) * Math.min(1, step / Math.max(d, 1));
    v.z = v.hz + (d > 10 ? Math.sin(v.t * 8) * 0.8 : 0);
    v.angle = Math.atan2(v.vy, v.vx);
  };

  /* ---------- the hotel standing in the world ---------- */
  if (GG.Props) {
    GG.Props.beeHotel = function (c, x, y, r, t) {
      Hotel.drawProp(c, x, y, r, t, Hotel.peek());
    };
    /* v1.46.1: as one picture, with the grass tufts drawn live on top */
    if (GG.stampProp) {
      GG.Props.beeHotel = function (c, x, y, r, t) {
        Hotel.drawProp(c, x, y, r, t, Hotel.peek(), true);
      };
      GG.stampProp('beeHotel', [1.1, 3.35, 0.35], null, 1, function () { return Hotel.pictureKey(Hotel.peek()); },
        { step: 1, max: 6, own: true, after: function (c, x, y, r, t) { Hotel.drawTufts(c, x, y, Hotel.peek(), t); } });
    }
  }
})(window.GG = window.GG || {});
