/* Inside Guin's cottage: the Critter Compendium on its bookshelf, the tank
   table, the decoration chest, a fireplace, and her own bed.

   v1.16 - David: "make the inside of the house feel more true to the
   player's dimensions. It feels like a giant's home currently." It did: the
   bed was five Guins long and the front door twice her height. The whole room
   is now built to her scale, at about 45 pixels to the metre (Guin is a child
   of about 1.2 m and ~56 px): a 1.9 m bed, a door she could walk through, a
   bookshelf a little taller than she is. The room is drawn at the same zoom as
   the world outside, so she is exactly the same size indoors.

   v1.20 - she can decorate it (David: "add the option to customize the decor
   of your home"). Save.data.home holds her choices - wallpaper, floor, rug,
   quilt, curtains - and the things she has put down or hung up; null is the
   cottage exactly as it was. The room's still parts are drawn ONCE to an
   offscreen canvas at the screen's own resolution and only redrawn when
   something about them changes; each frame just stamps that and adds the
   fire. Things on the floor stand in the y-sorted crowd with Guin and her
   friends, and the big ones (toy chest, shelf of games, rocking chair, doll's
   house) are solid. Nothing may ever be put where it would cut her off from
   the door or anything she uses: every placement is checked with a flood fill
   from where she comes in. */
(function (GG) {
  'use strict';
  /* v1.156.1: drawing helpers shared from util.js (GG.dr) */
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, nib = GG.dr.nib;
  var clampN = GG.dr.clamp;   // v1.342.1

  var W = 560, H = 440;

  /* The corner plant's bush exactly as v1.19's GG.Props.bush drew it, kept
     here so the room does not change when the outdoor props are restyled. */
  function bushEll(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), 0, 0, Math.PI * 2); c.fill(); }
  function cornerBush(c, x, y, r) {
    c.fillStyle = 'rgba(30,60,25,0.16)';
    bushEll(c, x + 1, y, r * 0.85, r * 0.85 * 0.38);
    c.fillStyle = '#33783a';
    bushEll(c, x - r * 0.42, y - r * 0.36, r * 0.6, r * 0.48);
    bushEll(c, x + r * 0.42, y - r * 0.36, r * 0.6, r * 0.48);
    bushEll(c, x, y - r * 0.6, r * 0.68, r * 0.56);
    c.fillStyle = '#47954a';
    bushEll(c, x - r * 0.2, y - r * 0.62, r * 0.42, r * 0.34);
    bushEll(c, x + r * 0.28, y - r * 0.46, r * 0.34, r * 0.28);
  }
  var FLOOR = 112;          // where the back wall stops and the floorboards start
  var SIDE = 14;            // thickness of the side and front walls
  var BACK = FLOOR + 16;    // furniture along the back wall stands out this far

  /* the solid things on the floor, as rectangles (the back-wall furniture is
     covered by BACK) */
  var BED = { x0: 468, x1: W - SIDE, y0: 244, y1: 344 };
  var PLANT = { x0: SIDE, x1: 58, y0: 360, y1: 396 };
  var DOOR = { x: 280, w: 46 };
  /* v1.20: the paint pots and little easel just inside the door, where she
     goes to decorate. Its base is at STAND.y; it is solid, like the plant. */
  var STAND = { x: 206, y: 404, x0: 192, x1: 220, y0: 394, y1: 406 };

  /* where things may not go (floor), so the bed, the plant, the doorway and
     every spot stay clear to walk up to */
  var KEEP_FLOOR = [
    { x0: BED.x0 - 4, x1: W, y0: BED.y0 - 14, y1: BED.y1 + 6 },
    { x0: BED.x0 - 32, x1: BED.x0 - 4, y0: BED.y0 + 28, y1: BED.y0 + 72 },     // the bedside rug
    { x0: 0, x1: PLANT.x1 + 4, y0: PLANT.y0 - 10, y1: H },
    { x0: DOOR.x - 38, x1: DOOR.x + 38, y0: H - 96 - 26, y1: H },               // START to the door
    { x0: 182, x1: 232, y0: 378, y1: H },                                       // the paint pots
    { x0: 30, x1: 94, y0: FLOOR + 6, y1: FLOOR + 38 },                          // bookshelf spot
    { x0: 330, x1: 426, y0: FLOOR + 8, y1: FLOOR + 40 },                        // tank table spot
    { x0: 455, x1: 509, y0: FLOOR + 8, y1: FLOOR + 40 }                         // decoration box spot
  ];
  /* where nothing may hang on the back wall: the window (and its curtains),
     the bookshelf, the fireplace, the tank table and the toy box */
  var KEEP_WALL = [
    { x0: 110, x1: 218, y0: 0, y1: 88 },
    { x0: 28, x1: 96, y0: 50, y1: FLOOR },
    { x0: 222, x1: 306, y0: 36, y1: FLOOR },
    { x0: 326, x1: 430, y0: 66, y1: FLOOR },
    { x0: 454, x1: 510, y0: 86, y1: FLOOR }
  ];
  function hit(a, b, pad) {
    pad = pad || 0;
    return a.x0 < b.x1 + pad && a.x1 > b.x0 - pad && a.y0 < b.y1 + pad && a.y1 > b.y0 - pad;
  }

  var DEF_STYLE = { wall: 'cream', floor: 'honey', rug: 'blue', quilt: 'pink', curtain: 'none' };
  var CELL = 4, GW = W / CELL, GH = H / CELL;

  var House = GG.House = {
    W: W, H: H, FLOOR: FLOOR, BACK: BACK, SIDE: SIDE, BED: BED, DOOR: DOOR, STAND: STAND,
    START: { x: 280, y: H - 96 },   // a step in from the door, so a double tap does not walk her straight back out
    DEFAULT_STYLE: DEF_STYLE,

    spots: [
      { id: 'book', x: 62, y: FLOOR + 22, w: 64, h: 32, label: 'Critter Compendium' },
      { id: 'terrarium', x: 378, y: FLOOR + 24, w: 96, h: 32, label: 'My Tanks' },
      { id: 'shop', x: 482, y: FLOOR + 24, w: 54, h: 32, label: 'Decoration Box' },
      { id: 'bed', x: (BED.x0 + BED.x1) / 2, y: (BED.y0 + BED.y1) / 2, w: BED.x1 - BED.x0 + 8, h: BED.y1 - BED.y0 + 8, label: 'Bed — have a nap' },
      { id: 'door', x: DOOR.x, y: H - 22, w: DOOR.w + 8, h: 26, label: 'Go Outside' },
      { id: 'decorate', x: STAND.x, y: STAND.y - 8, w: 40, h: 28, label: 'Decorate my home' }
    ],

    /* ---------------- her choices ---------------- */
    home: function () { return GG.Save.data.home || null; },
    /* the home record, made the first time she changes anything */
    ensureHome: function () {
      var d = GG.Save.data;
      if (!d.home) d.home = { wall: null, floor: null, rug: null, quilt: null, curtain: null, owned: [], items: [] };
      if (!d.home.owned) d.home.owned = [];
      if (!d.home.items) d.home.items = [];
      return d.home;
    },
    /* which option of a kind is showing: her choice, or the cottage as built */
    look: function (kind) {
      var h = this.home(), id = h && h[kind];
      var by = GG.HOME_DECOR && GG.HOME_DECOR.byId[kind];
      return (id && by && by[id]) ? id : DEF_STYLE[kind];
    },
    style: function () {
      return { wall: this.look('wall'), floor: this.look('floor'), rug: this.look('rug'),
        quilt: this.look('quilt'), curtain: this.look('curtain') };
    },
    items: function () { var h = this.home(); return (h && h.items) || []; },
    owns: function (kind, id) {
      var def = GG.HOME_DECOR.byId[kind][id];
      if (!def) return false;
      if (!def.price) return true;
      var h = this.home();
      return !!(h && h.owned && h.owned.indexOf(kind + ':' + id) >= 0);
    },
    /* how many of a thing are bought but not out in the room */
    spare: function (id) {
      var def = GG.HOME_DECOR.byId.item[id];
      if (!def) return 0;
      if (!def.price) return 99;
      var h = this.home(), n = 0, i;
      if (!h) return 0;
      for (i = 0; i < h.owned.length; i++) if (h.owned[i] === 'item:' + id) n++;
      for (i = 0; i < h.items.length; i++) if (h.items[i].id === id) n--;
      return Math.max(0, n);
    },
    /* buy (if need be) and use a wallpaper / floor / rug / quilt / curtains.
       Returns 'ok', 'short' (not enough sparkles) or 'bad'. */
    useLook: function (kind, id) {
      var def = GG.HOME_DECOR.byId[kind] && GG.HOME_DECOR.byId[kind][id];
      if (!def) return 'bad';
      var d = GG.Save.data;
      if (!this.owns(kind, id)) {
        if ((d.sparkles || 0) < def.price) return 'short';
        var h0 = this.ensureHome();
        d.sparkles -= def.price;
        h0.owned.push(kind + ':' + id);
      }
      var h = this.ensureHome();
      h[kind] = id;
      this.refresh();
      GG.Save.save();
      return 'ok';
    },

    /* ---------------- things in the room ---------------- */
    _solids: [],
    _entries: [],
    _ver: 0,
    _homeRef: undefined,
    /* rebuild the solid rectangles and the draw list after any change */
    refresh: function () {
      var list = this.items(), solids = [], ents = [], i;
      ents.push({ y: STAND.y, homeItem: true, id: '_decorate', x: STAND.x });
      for (i = 0; i < list.length; i++) {
        var it = list[i], def = GG.HOME_DECOR.byId.item[it.id];
        if (!def || def.wall) continue;
        if (def.solid) solids.push({ x0: it.x - def.fw / 2, x1: it.x + def.fw / 2, y0: it.y - def.fd, y1: it.y });
        ents.push({ y: it.y, homeItem: true, id: it.id, x: it.x, def: def });
      }
      this._solids = solids;
      this._entries = ents;
      this._ver++;
      this._reach = {};
      this._homeRef = GG.Save.data.home;
      this._cacheKey = null;
    },
    _sync: function () { if (GG.Save.data.home !== this._homeRef) this.refresh(); },

    blockedWith: function (x, y, rad, solids) {
      rad = rad || 0;
      if (x < SIDE + rad || x > W - SIDE - rad) return true;
      if (y < BACK + rad * 0.6) return true;
      if (y > H - SIDE - rad * 0.6) return true;
      if (x > BED.x0 - rad && x < BED.x1 + rad && y > BED.y0 - rad * 0.6 && y < BED.y1 + rad * 0.4) return true;
      if (x < PLANT.x1 + rad && y > PLANT.y0 - rad * 0.6 && y < PLANT.y1 + rad * 0.4) return true;
      if (x > STAND.x0 - rad && x < STAND.x1 + rad && y > STAND.y0 - rad * 0.6 && y < STAND.y1 + rad * 0.4) return true;
      for (var i = 0; i < solids.length; i++) {
        var s = solids[i];
        if (x > s.x0 - rad && x < s.x1 + rad && y > s.y0 - rad * 0.6 && y < s.y1 + rad * 0.4) return true;
      }
      return false;
    },
    blocked: function (x, y, rad) {
      if (GG.Save.data.home !== this._homeRef) this.refresh();
      return this.blockedWith(x, y, rad, this._solids);
    },

    /* Which 4-px cells something of radius rad can walk to from the door.
       Cached until the room changes. */
    reachGrid: function (rad, solids) {
      var g = new Uint8Array(GW * GH), q = new Int32Array(GW * GH), qh = 0, qt = 0;
      var sx = Math.floor(this.START.x / CELL), sy = Math.floor(this.START.y / CELL);
      var self = this;
      function free(cx, cy) { return !self.blockedWith(cx * CELL + CELL / 2, cy * CELL + CELL / 2, rad, solids); }
      if (!free(sx, sy)) return g;
      g[sy * GW + sx] = 1; q[qt++] = sy * GW + sx;
      while (qh < qt) {
        var k = q[qh++], cx = k % GW, cy = (k - cx) / GW;
        for (var d = 0; d < 4; d++) {
          var nx = cx + (d === 0 ? 1 : d === 1 ? -1 : 0), ny = cy + (d === 2 ? 1 : d === 3 ? -1 : 0);
          if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue;
          var nk = ny * GW + nx;
          if (g[nk]) continue;
          if (!free(nx, ny)) { g[nk] = 2; continue; }
          g[nk] = 1; q[qt++] = nk;
        }
      }
      return g;
    },
    _reach: {},
    reach: function (rad) {
      this._sync();
      var key = Math.round(rad || 0);
      if (!this._reach[key]) this._reach[key] = this.reachGrid(key, this._solids);
      return this._reach[key];
    },
    reachable: function (x, y, rad) {
      var cx = Math.floor(x / CELL), cy = Math.floor(y / CELL);
      if (cx < 0 || cy < 0 || cx >= GW || cy >= GH) return false;
      return this.reach(rad)[cy * GW + cx] === 1;
    },
    /* true if, with these solid things, Guin can still walk from the door to
       the door and up to every spot in the room */
    allReachable: function (solids, out) {
      var g = this.reachGrid(11, solids), found = {}, n = 0, i;
      for (var k = 0; k < g.length; k++) {
        if (g[k] !== 1) continue;
        var cx = k % GW, cy = (k - cx) / GW;
        var s = this.nearest(cx * CELL + CELL / 2, cy * CELL + CELL / 2);
        if (s && !found[s.id]) { found[s.id] = 1; n++; if (n === this.spots.length) break; }
      }
      if (out) for (i = 0; i < this.spots.length; i++) out[this.spots[i].id] = !!found[this.spots[i].id];
      return n === this.spots.length;
    },

    /* The nearest place to (x, y) where something of this size can stand -
       for putting a friend back on the floor if it ever ends up inside the
       bed or the wall. v1.20: and somewhere she can walk to from the door,
       never a corner closed off by the furniture. */
    freeNear: function (x, y, rad) {
      if (!this.blocked(x, y, rad) && this.reachable(x, y, rad)) return { x: x, y: y };
      var loose = null;
      for (var r = 6; r < 400; r += 6) {
        for (var a = 0; a < Math.PI * 2; a += 0.3) {
          var nx = x + Math.cos(a) * r, ny = y + Math.sin(a) * r;
          if (!this.blocked(nx, ny, rad)) {
            if (this.reachable(nx, ny, rad)) return { x: nx, y: ny };
            if (!loose) loose = { x: nx, y: ny };
          }
        }
      }
      return loose || { x: this.START.x, y: this.START.y - 60 };
    },

    /* Open floor, spread about the room and clear of the furniture and the
       doorway, for the friends waiting at home. */
    homeSpots: function (rad) {
      var out = [];
      for (var y = BACK + 36; y < H - 40; y += 54) {
        for (var x = SIDE + 44; x < W - SIDE - 30; x += 62) {
          if (this.blocked(x, y, rad)) continue;
          if (!this.reachable(x, y, rad)) continue;
          if (GG.dist(x, y, this.START.x, this.START.y) < 70) continue;
          out.push({ x: x, y: y });
        }
      }
      return out;
    },

    nearest: function (px, py) {
      var best = null, bd = 1e9;
      for (var i = 0; i < this.spots.length; i++) {
        var s = this.spots[i];
        var dx = Math.max(0, Math.abs(px - s.x) - s.w / 2);
        var dy = Math.max(0, Math.abs(py - s.y) - s.h / 2);
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d < 24 && d < bd) { bd = d; best = s; }
      }
      return best;
    },

    /* ---------------- placing things ---------------- */
    rectFor: function (def, x, y) {
      return def.wall ? { x0: x - def.fw / 2, x1: x + def.fw / 2, y0: y - def.ht, y1: y }
        : { x0: x - def.fw / 2, x1: x + def.fw / 2, y0: y - def.fd, y1: y };
    },
    /* Why a thing cannot go here (a short reason), or null if it can.
       skip = index of an item being moved, so it does not collide with itself. */
    canPlace: function (id, x, y, skip, noReach) {
      var def = GG.HOME_DECOR.byId.item[id];
      if (!def) return 'bad';
      var r = this.rectFor(def, x, y), list = this.items(), i;
      if (def.wall) {
        if (r.x0 < SIDE + 2 || r.x1 > W - SIDE - 2 || r.y0 < 6 || r.y1 > FLOOR - 10) return 'wall';
        for (i = 0; i < KEEP_WALL.length; i++) if (hit(r, KEEP_WALL[i])) return 'taken';
      } else {
        if (r.x0 < SIDE + 2 || r.x1 > W - SIDE - 2 || r.y0 < BACK - 4 || r.y1 > H - SIDE - 2) return 'floor';
        for (i = 0; i < KEEP_FLOOR.length; i++) if (hit(r, KEEP_FLOOR[i])) return 'taken';
      }
      for (i = 0; i < list.length; i++) {
        if (i === skip) continue;
        var od = GG.HOME_DECOR.byId.item[list[i].id];
        if (!od || !!od.wall !== !!def.wall) continue;
        if (hit(r, this.rectFor(od, list[i].x, list[i].y), 2)) return 'taken';
      }
      if (def.solid && !noReach) {
        var solids = [r];
        for (i = 0; i < list.length; i++) {
          if (i === skip) continue;
          var sd = GG.HOME_DECOR.byId.item[list[i].id];
          if (sd && sd.solid && !sd.wall) solids.push(this.rectFor(sd, list[i].x, list[i].y));
        }
        if (!this.allReachable(solids)) return 'path';
      }
      return null;
    },
    /* The nearest good place to where she tapped, snapped to a 4 px grid. */
    findPlace: function (id, x, y, skip) {
      var def = GG.HOME_DECOR.byId.item[id];
      if (!def) return null;
      var snap = function (v) { return Math.round(v / 4) * 4; };
      var tries = 0;
      for (var r = 0; r <= 72; r += 4) {
        var n = r === 0 ? 1 : Math.max(8, Math.round(r * 1.2));
        for (var k = 0; k < n; k++) {
          var a = k / n * Math.PI * 2;
          var px = snap(x + Math.cos(a) * r), py = snap(y + Math.sin(a) * r);
          if (this.canPlace(id, px, py, skip, true)) continue;
          if (def.solid) {
            if (++tries > 14) return null;
            if (this.canPlace(id, px, py, skip)) continue;
          }
          return { x: px, y: py };
        }
      }
      return null;
    },
    /* Put a thing down (buying it first if she has none spare).
       Returns { ok, reason, index }: reason 'short' = not enough sparkles,
       'full' = the room has as much as it can hold, 'nowhere' = no room near there. */
    placeItem: function (id, x, y) {
      var def = GG.HOME_DECOR.byId.item[id], d = GG.Save.data;
      if (!def) return { ok: false, reason: 'bad' };
      if (this.items().length >= GG.HOME_DECOR.MAX_ITEMS) return { ok: false, reason: 'full' };
      var p = this.findPlace(id, x, y, -1);
      if (!p) return { ok: false, reason: 'nowhere' };
      var buy = def.price > 0 && this.spare(id) <= 0;
      if (buy && (d.sparkles || 0) < def.price) return { ok: false, reason: 'short' };
      var h = this.ensureHome();
      if (buy) { d.sparkles -= def.price; h.owned.push('item:' + id); }
      /* v1.412.1: a thing that grows remembers the day she got it */
      if (buy && def.grows) { h.since = h.since || {}; if (h.since[id] == null) h.since[id] = (GG.Time && GG.Time.day) || 0; }
      h.items.push({ id: id, x: p.x, y: p.y });
      this.refresh();
      GG.Save.save();
      return { ok: true, index: h.items.length - 1, bought: buy, x: p.x, y: p.y };
    },
    moveItem: function (i, x, y) {
      var list = this.items(), it = list[i];
      if (!it) return { ok: false, reason: 'bad' };
      var p = this.findPlace(it.id, x, y, i);
      if (!p) return { ok: false, reason: 'nowhere' };
      it.x = p.x; it.y = p.y;
      this.refresh();
      GG.Save.save();
      return { ok: true, index: i, x: p.x, y: p.y };
    },
    /* back in the box: still hers, and free to put out again */
    removeItem: function (i) {
      var list = this.items();
      if (!list[i]) return false;
      list.splice(i, 1);
      this.refresh();
      GG.Save.save();
      return true;
    },
    /* the item under a point in room coordinates (front-most first) */
    itemAt: function (x, y) {
      var list = this.items(), best = -1, by = -1e9;
      for (var i = 0; i < list.length; i++) {
        var def = GG.HOME_DECOR.byId.item[list[i].id];
        if (!def) continue;
        var it = list[i];
        var x0 = it.x - def.fw / 2 - 4, x1 = it.x + def.fw / 2 + 4, y0 = it.y - def.ht - 4, y1 = it.y + 4;
        if (x >= x0 && x <= x1 && y >= y0 && y <= y1 && it.y > by) { best = i; by = it.y; }
      }
      return best;
    },

    /* ---------------- drawing ---------------- */

    /* everything in the room that does not move, in the order v1.19 drew it */
    drawStatic: function (c, st, night, items) {
      var i;
      var HA = GG.HomeArt;

      /* ---- floor, back wall, rug ---- */
      HA.floor(c, st.floor);
      HA.wall(c, st.wall);
      HA.rug(c, st.rug, 262, 290);

      /* ---- window: 1.2 m wide, with the real time of day in it ---- */
      var wx = 136, wy = 24, ww = 56, wh = 46;
      c.fillStyle = '#8a6a45';
      GG.roundRect(c, wx - 4, wy - 4, ww + 8, wh + 8, 4); c.fill();
      c.fillStyle = night ? '#20306a' : '#a7dcf4';
      c.fillRect(wx, wy, ww, wh);
      if (night) {
        c.fillStyle = '#fff6c4';
        c.beginPath(); c.arc(wx + 40, wy + 13, 5, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#dfe8ff';
        for (var s = 0; s < 7; s++) c.fillRect(wx + 4 + (s * 17) % 48, wy + 4 + (s * 11) % 38, 1.5, 1.5);
      } else {
        rect(c, '#7fc46a', wx, wy + wh - 12, ww, 12);
        c.fillStyle = '#ffe98a';
        c.beginPath(); c.arc(wx + 42, wy + 12, 6, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ffffff';
        c.beginPath(); c.ellipse(wx + 16, wy + 14, 9, 4, 0, 0, Math.PI * 2); c.fill();
      }
      nib(c, '#8a6a45', 3);
      pen(c, wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh);
      c.moveTo(wx, wy + wh / 2); c.lineTo(wx + ww, wy + wh / 2);
      c.stroke();
      rect(c, '#9a6f43', wx - 6, wy + wh + 3, ww + 12, 4);   // sill
      HA.curtain(c, st.curtain, wx, wy, ww, wh);

      /* ---- things hung on the wall ---- */
      if (items) {
        for (i = 0; i < items.length; i++) {
          var wd = GG.HOME_DECOR.byId.item[items[i].id];
          if (wd && wd.wall) HA.drawItem(c, items[i].id, items[i].x, items[i].y, 0, wd, true);   // v1.357.1: still, without what moves
        }
      }

      /* ---- fireplace, 1.4 m across (its fire is drawn every frame) ---- */
      var fx = 232, fw = 64;
      c.fillStyle = '#b3a494';
      c.fillRect(fx, FLOOR - 56, fw, 56 + 10);
      c.fillStyle = '#a09080';
      for (var bk = 0; bk < 7; bk++) {
        for (var bc = 0; bc < 4; bc++) {
          c.fillRect(fx + 2 + bc * 16 + (bk % 2) * 8, FLOOR - 54 + bk * 9, 14, 1.2);
        }
      }
      c.fillStyle = '#8a5f36';
      c.fillRect(fx - 6, FLOOR - 60, fw + 12, 7);                              // mantel
      c.fillStyle = '#2b1f18';
      GG.roundRect(c, fx + 14, FLOOR - 34, fw - 28, 34, 10); c.fill();       // firebox
      c.fillStyle = '#6b4a2e';
      c.fillRect(fx + 18, FLOOR - 6, fw - 36, 4);                             // log
      c.fillStyle = '#8f8274';
      c.fillRect(fx - 4, FLOOR + 6, fw + 8, 8);                               // hearth stone
      /* a little clock and a candle on the mantel, for the sense of size */
      rect(c, '#f2e6cf', fx + 6, FLOOR - 68, 5, 8);
      c.fillStyle = '#ffd45c'; c.beginPath(); c.ellipse(fx + 8.5, FLOOR - 70, 1.6, 2.4, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#c98f56'; GG.roundRect(c, fx + fw - 18, FLOOR - 72, 12, 12, 3); c.fill();
      c.fillStyle = '#fff6e0'; c.beginPath(); c.arc(fx + fw - 12, FLOOR - 66, 4, 0, Math.PI * 2); c.fill();

      /* ---- bookshelf: 1.2 m wide, a little taller than Guin ---- */
      var sx0 = 32, sw = 60, stop = FLOOR - 58, sbase = FLOOR + 14;
      c.fillStyle = '#9a6f43';
      GG.roundRect(c, sx0, stop, sw, sbase - stop, 3); c.fill();
      c.fillStyle = '#7d5733';
      c.fillRect(sx0 + 3, stop + 3, sw - 6, sbase - stop - 6);
      var bookCols = ['#d2584f', '#e0a34a', '#5f9ed6', '#78bb63', '#b57fd1', '#e07f9c', '#6fb2a8'];
      for (var shelf = 0; shelf < 3; shelf++) {
        var sy = stop + 5 + shelf * 19;
        var bxp = sx0 + 5, k = shelf * 3;
        while (bxp < sx0 + sw - 8) {
          var bw = 4 + ((k * 7) % 3);
          var bh = 12 + ((k * 5) % 4);
          c.fillStyle = bookCols[k % bookCols.length];
          c.fillRect(bxp, sy + (16 - bh), bw, bh);
          bxp += bw + 1; k++;
        }
        rect(c, '#9a6f43', sx0 + 3, sy + 16, sw - 6, 3);
      }
      /* the Collections sign across the bottom shelf */
      c.fillStyle = '#f2e6cf';
      GG.roundRect(c, sx0 + 3, sbase - 17, sw - 6, 14, 3); c.fill();
      c.fillStyle = '#4b6b3a';
      c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      var fs = 11;
      do {
        c.font = 'bold ' + fs + 'px "Trebuchet MS", sans-serif';
      } while (c.measureText('Collections').width > sw - 12 && --fs > 6);
      c.fillText('Collections', sx0 + sw / 2, sbase - 6);

      /* ---- tank table: 2 m long, waist height to a grown-up ---- */
      var tx0 = 330, tw = 96, ttop = FLOOR - 20, tbase = FLOOR + 14;
      c.fillStyle = '#8a5f36';
      c.fillRect(tx0 + 5, ttop + 6, 5, tbase - ttop - 6);
      c.fillRect(tx0 + tw - 10, ttop + 6, 5, tbase - ttop - 6);
      c.fillStyle = '#9a6f43';
      GG.roundRect(c, tx0, ttop, tw, 8, 3); c.fill();
      var tanks = GG.Save.data.terrariums;
      for (var tk = 0; tk < Math.min(3, tanks.length); tk++) {
        var gx = tx0 + 5 + tk * 30, gw = 26, gh = 20, gy = ttop - gh, type = tanks[tk].type || 'terrarium';
        c.save();
        GG.roundRect(c, gx, gy, gw, gh, 3); c.clip();
        if (type === 'aquarium') {
          rect(c, '#8fd3ea', gx, gy, gw, gh);
          rect(c, '#3f93b8', gx, gy + 12, gw, 8);
          rect(c, '#e3d6a8', gx + 1, gy + 16, gw - 2, 4);
        } else if (type === 'hybrid') {
          rect(c, '#cfeeff', gx, gy, gw, gh);
          rect(c, '#8ecf63', gx, gy + 8, gw, 4);
          rect(c, '#7fc4d2', gx, gy + 12, gw, 8);
        } else if (type === 'habitat') {
          rect(c, '#cfeeff', gx, gy, gw, gh);
          rect(c, '#6fae52', gx, gy + 8, gw, 4);
          rect(c, '#8ecf63', gx, gy + 12, gw, 8);
        } else {
          rect(c, 'rgba(180,230,255,0.55)', gx, gy, gw, gh);
          rect(c, '#7fc46a', gx, gy + 13, gw, 7);
        }
        c.restore();
        nib(c, '#cfe9f5', 1.2);
        GG.roundRect(c, gx, gy, gw, gh, 3); c.stroke();
      }

      /* ---- decoration chest: a toy box, knee high ---- */
      var cx0 = 460, cw = 44, cbase = FLOOR + 14;
      c.fillStyle = '#c98f56';
      GG.roundRect(c, cx0, cbase - 24, cw, 24, 3); c.fill();
      c.fillStyle = '#e0a86c';
      GG.roundRect(c, cx0 - 2, cbase - 31, cw + 4, 9, 3); c.fill();
      rect(c, '#8a5f36', cx0 + cw / 2 - 3, cbase - 24, 6, 8);
      c.fillStyle = '#ffd45c';
      c.beginPath(); c.arc(cx0 + cw / 2, cbase - 16, 2.4, 0, Math.PI * 2); c.fill();

      /* ---- her bed: a real single bed, 1.9 m by 0.9 m ---- */
      c.fillStyle = '#9a6f43';
      GG.roundRect(c, BED.x0, BED.y0 - 8, BED.x1 - BED.x0, BED.y1 - BED.y0 + 8, 5); c.fill();  // frame + headboard
      c.fillStyle = '#f6eadf';
      GG.roundRect(c, BED.x0 + 4, BED.y0, BED.x1 - BED.x0 - 8, 22, 5); c.fill();                // pillow
      HA.quilt(c, st.quilt, BED);
      /* a bedside rug */
      c.fillStyle = '#e8c870';
      GG.roundRect(c, BED.x0 - 30, BED.y0 + 30, 24, 40, 6); c.fill();

      /* ---- potted plant in the corner ---- */
      c.fillStyle = '#c4703f';
      GG.roundRect(c, PLANT.x0 + 12, PLANT.y1 - 20, 24, 20, 4); c.fill();
      cornerBush(c, PLANT.x0 + 24, PLANT.y1 - 18, 20);

      /* ---- side and front walls, with the doorway in the front one ---- */
      c.fillStyle = '#b3906a';
      c.fillRect(0, 0, SIDE, H);
      c.fillRect(W - SIDE, 0, SIDE, H);
      c.fillRect(0, H - SIDE, DOOR.x - DOOR.w / 2, SIDE);
      c.fillRect(DOOR.x + DOOR.w / 2, H - SIDE, W - DOOR.x - DOOR.w / 2, SIDE);
      c.fillStyle = '#9d7b57';
      c.fillRect(SIDE - 2, 0, 2, H - SIDE); c.fillRect(W - SIDE, 0, 2, H - SIDE);
      /* the doorway: open, with the doormat and daylight (or night) outside */
      c.fillStyle = night ? '#223066' : '#9fd87a';
      c.fillRect(DOOR.x - DOOR.w / 2, H - SIDE, DOOR.w, SIDE);
      c.fillStyle = '#8a5f36';
      c.fillRect(DOOR.x - DOOR.w / 2 - 3, H - SIDE, 3, SIDE);
      c.fillRect(DOOR.x + DOOR.w / 2, H - SIDE, 3, SIDE);
      c.fillStyle = '#a9743f';
      GG.roundRect(c, DOOR.x - 20, H - SIDE - 16, 40, 13, 3); c.fill();       // doormat
      c.fillStyle = '#8a5f36';
      c.font = 'bold 8px "Trebuchet MS", sans-serif'; c.textAlign = 'center';
      c.fillText('HELLO', DOOR.x, H - SIDE - 6.5);
    },

    /* v1.342.1: the weather at the window, every frame: rain running down
       the glass, snow falling past, snow lying on the ground outside, and on
       a winter morning, frost in the corners of the panes until about ten */
    WIN: { x: 136, y: 24, w: 56, h: 46 },
    frostAt: function () {
      if (!GG.Snow || !GG.Snow.season()) return 0;
      var h = GG.Time.minutes / 60;
      if (h < 5.5 || h >= 10) return 0;
      return h < 8 ? 1 : 1 - (h - 8) / 2;
    },
    weatherNow: function () {
      var T = GG.Time, night = T.isDark();
      return { rain: !!T.rain, snow: !!T.snow, lying: !night && GG.Snow ? clampN(GG.Snow.level * 1.6, 0, 1) : 0, frost: this.frostAt(), night: night };
    },
    drawWindowWeather: function (c, t) {
      var W = this.WIN, wx = W.x, wy = W.y, ww = W.w, wh = W.h, k = this.weatherNow(), i, x, y;
      var Th = GG.Thunder, fl = Th && Th.flash > 0 && !Th.reduced() ? Th.flash : 0;   // v1.343.1: a flash of lightning
      if (!k.rain && !k.snow && k.lying <= 0 && k.frost <= 0 && !fl) return;
      c.save();
      c.beginPath(); c.rect(wx, wy, ww, wh);
      if (GG.HomeArt.curtainPath) GG.HomeArt.curtainPath(c, this.style().curtain, wx, wy, ww, wh);
      c.clip('evenodd');
      /* clouds over the sun or the moon while it rains or snows */
      if (k.rain || k.snow) {
        var g = c.createLinearGradient(0, wy, 0, wy + wh);
        if (k.night) { g.addColorStop(0, 'rgba(36,44,68,0.94)'); g.addColorStop(1, 'rgba(36,44,68,0.6)'); }
        else { g.addColorStop(0, 'rgba(158,168,182,0.96)'); g.addColorStop(0.7, 'rgba(158,168,182,0.7)'); g.addColorStop(1, 'rgba(120,132,146,0.45)'); }
        c.fillStyle = g; c.fillRect(wx, wy, ww, wh);
      }
      if (k.lying > 0) { c.fillStyle = 'rgba(246,250,255,' + k.lying.toFixed(3) + ')'; c.fillRect(wx, wy + wh - 12, ww, 12); }
      if (k.rain) {
        c.strokeStyle = 'rgba(222,236,255,0.75)'; c.lineWidth = 1; c.beginPath();
        for (i = 0; i < 16; i++) {
          x = wx - 4 + ((i * 13.7 + t * 9) % (ww + 8)); y = wy - 8 + ((i * 29.3 + t * 120) % (wh + 16));
          c.moveTo(x, y); c.lineTo(x - 1.5, y + 7);
        }
        c.stroke();
      }
      if (k.snow) {
        c.fillStyle = 'rgba(255,255,255,0.92)';
        for (i = 0; i < 18; i++) {
          y = wy - 4 + ((i * 23.1 + t * 14) % (wh + 8));
          x = wx + ((i * 17.9) % ww) + Math.sin(t * 1.3 + i) * 2.5;
          c.beginPath(); c.arc(x, y, 1.1 + (i % 3) * 0.3, 0, 6.2832); c.fill();
        }
      }
      if (k.frost > 0) this.drawFrost(c, wx, wy, ww, wh, k.frost);
      if (fl) { c.fillStyle = 'rgba(236,240,255,' + (0.85 * fl).toFixed(3) + ')'; c.fillRect(wx, wy, ww, wh); }
      /* the glazing bars again, over the weather */
      nib(c, '#8a6a45', 3);
      pen(c, wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh);
      c.moveTo(wx, wy + wh / 2); c.lineTo(wx + ww, wy + wh / 2);
      c.stroke();
      c.restore();
    },
    /* v1.413.1: on a clear night, just after dark and just before dawn, the
       International Space Station glides across the window, a steady bright
       point with no blinking lights, from the left to the right (Wikipedia,
       Night sky: shortly after sunset and before sunrise, satellites often
       look like stars but move quite quickly, and those in low Earth orbit
       cross the sky in a couple of minutes; Satellite watching: they shine
       only by sunlight they reflect, so the best times are a few hours after
       dusk or before dawn, and they grow dimmer towards the horizon). It
       goes over on the hour at 8 and 9 in the evening and 4 and 5 in the
       morning, taking 24 minutes of the garden's clock (12 seconds) */
    STATION_EVERY: 60, STATION_CROSS: 24, STATION_LOOK: 2, _stationLook: 0,
    stationAt: function () {
      var T = GG.Time;
      if (!T || T.rain || T.snow) return null;
      var m = +T.minutes || 0, h = m / 60;
      if (!((h >= 20 && h < 21.4) || (h >= 4 && h < 5.4))) return null;
      var k = m % this.STATION_EVERY;
      return k < this.STATION_CROSS ? k / this.STATION_CROSS : null;
    },
    /* where it is in the window, p of the way across, and how bright */
    stationSpot: function (p) {
      var W = this.WIN, s = Math.sin(Math.PI * p);
      return { x: W.x - 4 + (W.w + 8) * p, y: W.y + W.h - 4 - 12 * s, a: Math.min(1, s * 2.4) };
    },
    drawWindowStation: function (c) {
      var p = this.stationAt();
      if (p == null) return;
      var W = this.WIN, wx = W.x, wy = W.y, ww = W.w, wh = W.h, P = this.stationSpot(p);
      c.save();
      c.beginPath(); c.rect(wx, wy, ww, wh);
      if (GG.HomeArt.curtainPath) GG.HomeArt.curtainPath(c, this.style().curtain, wx, wy, ww, wh);
      c.clip('evenodd');
      c.globalAlpha *= P.a;
      var g = c.createRadialGradient(P.x, P.y, 0, P.x, P.y, 5);
      g.addColorStop(0, 'rgba(255,255,248,0.85)'); g.addColorStop(1, 'rgba(255,255,248,0)');
      c.fillStyle = g; c.fillRect(P.x - 5, P.y - 5, 10, 10);
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(P.x, P.y, 1.6, 0, 6.2832); c.fill();
      c.globalAlpha = 1;
      /* the glazing bars again, over it */
      nib(c, '#8a6a45', 3);
      pen(c, wx + ww / 2, wy); c.lineTo(wx + ww / 2, wy + wh);
      c.moveTo(wx, wy + wh / 2); c.lineTo(wx + ww, wy + wh / 2);
      c.stroke();
      c.restore();
    },
    /* the first time she watches it go over (awake, for a couple of seconds
       while it is well inside the window), a word about it */
    stationUpdate: function (dt, asleep) {
      var S = GG.Save;
      if (!S || !S.data || S.data.seenStation || !GG.UI || !GG.UI.toast) return;
      var p = this.stationAt();
      if (asleep || p == null || p < 0.15 || p > 0.85) { this._stationLook = 0; return; }
      this._stationLook += dt || 0;
      if (this._stationLook < this.STATION_LOOK) return;
      if (GG.UI.toastBusy && GG.UI.toastBusy()) return;
      S.data.seenStation = true; S.save();
      GG.UI.toast('The Space Station! Just after dark and before dawn, it can look like a star gliding across the sky. Sunlight still shines on it, high above, though it is dark where you are.', 7500);
    },
    /* v1.447.1: the haiku scroll. Each garden day, the first time she
       comes up to it on the wall (and stays a moment), a note shows the
       day's haiku, one of four for the season it is now
       (GG.HomeArt.haikuFor); the first time ever, with a word on what a
       haiku is. Saved as haikuDay, so it comes once a garden day */
    HAIKU_NEAR_X: 40, HAIKU_NEAR_Y: 70, HAIKU_LOOK: 0.6,
    haikuUpdate: function (dt, asleep) {
      var S = GG.Save, P = GG.Player, HA = GG.HomeArt, items, it = null, i;
      if (!S || !S.data || !P || !HA || !HA.haikuFor || !GG.UI || !GG.UI.toast) return;
      items = this.items();
      for (i = 0; i < items.length; i++) if (items[i].id === 'haikuscroll') { it = items[i]; break; }
      var day = (GG.Time && GG.Time.day) || 0;
      if (!it || asleep || S.data.haikuDay === day) { this._haikuLook = 0; return; }
      if (Math.abs(P.x - it.x) > this.HAIKU_NEAR_X || P.y > FLOOR + this.HAIKU_NEAR_Y) { this._haikuLook = 0; return; }
      this._haikuLook = (this._haikuLook || 0) + (dt || 0);
      if (this._haikuLook < this.HAIKU_LOOK) return;
      if (GG.UI.toastBusy && GG.UI.toastBusy()) return;
      var first = !S.data.seenHaikuScroll, poem = HA.haikuFor(day).join(' / ');
      S.data.haikuDay = day; S.data.seenHaikuScroll = true; S.save();
      GG.UI.toast((first ? 'Your haiku scroll! A haiku is a short poem from Japan, in three lines of 5, 7 and 5 sounds. Today\u2019s is: ' : 'Today\u2019s haiku: ') + poem, 9000);
    },
    /* frost ferns growing in from the corners of each of the four panes */
    drawFrost: function (c, wx, wy, ww, wh, a) {
      var pw = ww / 2, ph = wh / 2, q, cx, cy, sx, sy, b, j, L, ang, ex, ey, m;
      c.save(); c.globalAlpha *= a;
      c.fillStyle = 'rgba(240,248,255,0.28)';
      for (q = 0; q < 4; q++) {
        cx = wx + (q % 2) * pw; cy = wy + (q >> 1) * ph;
        /* the pane's outer corner, where the frost is thickest */
        sx = q % 2 ? cx + pw : cx; sy = q >> 1 ? cy + ph : cy;
        var g = c.createRadialGradient(sx, sy, 1, sx, sy, 14);
        g.addColorStop(0, 'rgba(244,250,255,0.75)'); g.addColorStop(1, 'rgba(244,250,255,0)');
        c.fillStyle = g; c.fillRect(cx, cy, pw, ph);
        c.strokeStyle = 'rgba(250,253,255,0.9)'; c.lineWidth = 0.8; c.beginPath();
        for (b = 0; b < 3; b++) {
          ang = (q % 2 ? Math.PI : 0) + (q % 2 ? -1 : 1) * ((q >> 1) ? -1 : 1) * (0.25 + b * 0.5);
          L = 9 + ((q * 3 + b * 5) % 4) * 2;
          ex = sx + Math.cos(ang) * L; ey = sy + Math.sin(ang) * L;
          c.moveTo(sx, sy); c.lineTo(ex, ey);
          for (j = 1; j <= 3; j++) {
            m = j / 4; var px = sx + (ex - sx) * m, py = sy + (ey - sy) * m, tl = (1 - m) * 4.5;
            c.moveTo(px, py); c.lineTo(px + Math.cos(ang + 0.7) * tl, py + Math.sin(ang + 0.7) * tl);
            c.moveTo(px, py); c.lineTo(px + Math.cos(ang - 0.7) * tl, py + Math.sin(ang - 0.7) * tl);
          }
        }
        c.stroke();
      }
      c.restore();
    },
    /* the first frosty morning she spends at home, a word about it, once she
       has been up and about by the window for a few seconds (not while she
       sleeps, nor the moment she wakes) */
    FROST_LOOK: 6, _frostLook: 0,
    weatherUpdate: function (dt, asleep) {
      var S = GG.Save;
      if (!S || !S.data || S.data.seenWindowFrost || !GG.UI || !GG.UI.toast) return;
      if (asleep || this.frostAt() < 0.5) { this._frostLook = 0; return; }
      this._frostLook += dt || 0;
      if (this._frostLook < this.FROST_LOOK) return;
      if (GG.UI.toastBusy && GG.UI.toastBusy()) return;   // v1.345.1: not over another note (the first dream's)
      S.data.seenWindowFrost = true; S.save();
      GG.UI.toast('Frost on the window! On a cold night, water vapour in the air turns straight into ice on the glass, in patterns that branch like tiny trees.', 7000);
    },

    /* the fire and its glow, every frame */
    drawFire: function (c, t) {
      var fx = 232, fw = 64;
      var fl = 0.5 + 0.5 * Math.sin(t * 9.1) * Math.sin(t * 5.3 + 1);
      c.fillStyle = 'rgba(255,150,40,0.95)';
      pen(c, fx + 22, FLOOR - 5); c.quadraticCurveTo(fx + 26, FLOOR - 20 - fl * 5, fx + 32, FLOOR - 26 - fl * 3);
      c.quadraticCurveTo(fx + 38, FLOOR - 18 - fl * 4, fx + 42, FLOOR - 5); shut(c);
      c.fillStyle = 'rgba(255,230,120,0.95)';
      pen(c, fx + 27, FLOOR - 5); c.quadraticCurveTo(fx + 30, FLOOR - 14 - fl * 3, fx + 32, FLOOR - 17 - fl * 2);
      c.quadraticCurveTo(fx + 35, FLOOR - 12 - fl * 2, fx + 37, FLOOR - 5); shut(c);
      /* a warm glow on the floor in front of it */
      var g = c.createRadialGradient(fx + fw / 2, FLOOR + 14, 4, fx + fw / 2, FLOOR + 14, 80);
      g.addColorStop(0, 'rgba(255,170,70,' + (0.22 + fl * 0.06).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(255,170,70,0)');
      rect(c, g, fx - 60, FLOOR, fw + 120, 100);
      /* the glow is under the tank table's near leg, as it always was */
      c.fillStyle = '#8a5f36';
      c.fillRect(335, FLOOR, 5, 14);
    },

    /* is the cached room still right? (no allocation unless it is not) */
    _cache: null, _cacheKey: null, _cs: 0, _cNight: null, _cTanks: '',
    _tankSig: function () {
      var t = GG.Save.data.terrariums, n = Math.min(3, t.length), c = this._cTanksArr || (this._cTanksArr = []);
      var same = c.length === n;
      for (var i = 0; i < n && same; i++) if (c[i] !== (t[i].type || 'terrarium')) same = false;
      if (!same) { c.length = 0; for (i = 0; i < n; i++) c.push(t[i].type || 'terrarium'); }
      return same;
    },

    draw: function (c, cam, t) {
      this._sync();
      var night = GG.Time.isDark();
      var m = (GG.matOf ? GG.matOf(c) : c.getTransform()), s = m.a;   // v1.48.1: read only
      var tanksSame = this._tankSig();
      if (!this._cache || this._cacheKey !== this._ver || this._cs !== s || this._cNight !== night || !tanksSame) {
        var cw = Math.ceil(W * s), ch = Math.ceil(H * s);
        if (!this._cache) this._cache = document.createElement('canvas');
        if (this._cache.width !== cw || this._cache.height !== ch) { this._cache.width = cw; this._cache.height = ch; }
        var cc = this._cache.getContext('2d');
        cc.setTransform(1, 0, 0, 1, 0, 0);
        cc.clearRect(0, 0, cw, ch);
        cc.setTransform(s, 0, 0, s, 0, 0);
        this.drawStatic(cc, this.style(), night, this.items());
        this._cacheKey = this._ver; this._cs = s; this._cNight = night;
      }
      this.scale = s;
      /* stamp it on whole device pixels, so it stays crisp */
      var dx = Math.round(m.e - cam.x * s), dy = Math.round(m.f - cam.y * m.d);
      c.save();
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.drawImage(this._cache, dx, dy);
      c.restore();
      c.save();
      c.translate(-cam.x, -cam.y);
      this.drawWindowWeather(c, t);   // v1.342.1
      this.drawWindowStation(c);   // v1.413.1
      this.drawWallLive(c, t);   // v1.357.1
      this.drawFire(c, t);
      c.restore();
    },

    /* v1.357.1: the parts of things on the wall that move (the world winds
       map's arrows, from v1.363.1 the height chart's flag, from v1.364.1
       the Earth history clock's hand, from v1.366.1 the wind chimes and
       from v1.370.1 the tide clock's hand and sea),
       drawn every frame over the room's still picture */
    drawWallLive: function (c, t) {
      var items = this.items(), HA = GG.HomeArt;
      for (var i = 0; i < items.length; i++) {
        if (items[i].id === 'windmap') HA.windMapLive(c, items[i].x, items[i].y, t);
        if (items[i].id === 'peakchart') HA.peakChartLive(c, items[i].x, items[i].y, t);   // v1.363.1: its flag climbs each peak in turn
        if (items[i].id === 'eonclock') HA.eonClockLive(c, items[i].x, items[i].y, t);   // v1.364.1: its hand sweeps through the eons
        if (items[i].id === 'windchimes') HA.windChimesLive(c, items[i].x, items[i].y, t);   // v1.366.1: its tubes swing on their strings
        if (items[i].id === 'tideclock') HA.tideClockLive(c, items[i].x, items[i].y);   // v1.370.1: its hand and its sea follow the garden's tide
        if (items[i].id === 'rainradar') HA.rainRadarLive(c, items[i].x, items[i].y, t);   // v1.380.1: its beam goes round, and shows the garden's rain
        if (items[i].id === 'cyanometer') HA.cyanometerLive(c, items[i].x, items[i].y, t);   // v1.381.1: its needle points to the square that matches the sky
        if (items[i].id === 'corvidmobile') HA.corvidMobileLive(c, items[i].x, items[i].y, t);   // v1.384.1: its birds swing and turn, and the raven rolls over
        if (items[i].id === 'ellipseboard') HA.ellipseBoardLive(c, items[i].x, items[i].y, t);   // v1.385.1: its pencil draws ellipses, rounder each time
        if (items[i].id === 'signalflags') HA.signalFlagsLive(c, items[i].x, items[i].y, t);   // v1.388.1: its flags sway along the cord
        if (items[i].id === 'planisphere') HA.planisphereLive(c, items[i].x, items[i].y, t);   // v1.390.1: its star disc turns with the garden clock
        if (items[i].id === 'snowframe') HA.snowFrameLive(c, items[i].x, items[i].y, t);   // v1.391.1: its snow crystals fade one into the next
        if (items[i].id === 'loom') HA.loomLive(c, items[i].x, items[i].y, t);   // v1.392.1: its cloth is woven row by row
        if (items[i].id === 'slidepuzzle') HA.slidePuzzleLive(c, items[i].x, items[i].y, t);   // v1.397.1: its tiles slide until the picture comes right
        if (items[i].id === 'pantograph') HA.pantographLive(c, items[i].x, items[i].y, t);   // v1.401.1: its pointer traces a small shape while its pencil draws it twice the size
        if (items[i].id === 'planthanger') HA.plantHangerLive(c, items[i].x, items[i].y, t);   // v1.417.1: it sways gently on its nail
        if (items[i].id === 'ptable') HA.ptableLive(c, items[i].x, items[i].y, t);   // v1.420.1: a soft light goes through the elements in order
        if (items[i].id === 'seasonspic') HA.seasonsPicLive(c, items[i].x, items[i].y, t);   // v1.423.1: the season it is now, with its birds, sun, leaves or snow
        if (items[i].id === 'dotpic') HA.dotPicLive(c, items[i].x, items[i].y, t);   // v1.425.1: a little more painted each day, dot by dot
        if (items[i].id === 'namelights') HA.nameLightsLive(c, items[i].x, items[i].y, t);   // v1.427.1: her name, a letter at a time, each with its byte
        if (items[i].id === 'shipbell') HA.shipBellLive(c, items[i].x, items[i].y, t);   // v1.430.1: it strikes the bells every half hour of the garden clock
        if (items[i].id === 'noteboard') HA.noteBoardLive(c, items[i].x, items[i].y, t);   // v1.433.1: a yellow note for each thing she has done today
        if (items[i].id === 'solidshelf') HA.solidShelfLive(c, items[i].x, items[i].y, t);   // v1.434.1: its five solids turn slowly, each at its own pace
        if (items[i].id === 'haikuscroll') HA.haikuScrollLive(c, items[i].x, items[i].y, t);   // v1.447.1: the season's little painting, its petal, dragonfly, leaf or snow drifting
      }
    },

    /* the paint pots and the things on the floor, for main.js's y-sorted pass */
    collect: function (out) {
      this._sync();
      for (var i = 0; i < this._entries.length; i++) out.push(this._entries[i]);
    },
    drawEntry: function (c, e, cam, t) {
      var sp = GG.HomeArt.sprite(e.id, this.scale || 2);
      c.drawImage(sp.cv, e.x - cam.x - sp.ax, e.y - cam.y - sp.ay, sp.cv.width / (this.scale || 2), sp.cv.height / (this.scale || 2));
      if (e.id === 'fishbowl') GG.HomeArt.fishInBowl(c, e.x - cam.x, e.y - cam.y, t);
      if (e.id === 'grandclock') GG.HomeArt.clockLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.319.1: the hands show the garden's time
      if (e.id === 'orrery') GG.HomeArt.orreryLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.322.1: its planets go round the Sun
      if (e.id === 'telegraph') GG.HomeArt.telegraphLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.326.1: it taps out GUIN in Morse code
      if (e.id === 'snowglobe') GG.HomeArt.snowGlobeLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.328.1: the snow falls round the little polar bear
      if (e.id === 'globe') GG.HomeArt.globeLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.331.1: the continents go slowly round
      if (e.id === 'shipbottle') GG.HomeArt.shipBottleLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.332.1: the little ship rocks on its waves
      if (e.id === 'lavalamp') GG.HomeArt.lavaLampLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.333.1: its blobs rise and sink
      if (e.id === 'weatherhouse') GG.HomeArt.weatherHouseLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.334.1: the girl or the boy comes out, by the weather
      if (e.id === 'sandtimer') GG.HomeArt.sandTimerLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.339.1: its sand runs down, and it turns over
      if (e.id === 'lighthouse') GG.HomeArt.lighthouseLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.347.1: its lamp keeps Bodie Island's flash pattern
      if (e.id === 'abacus') GG.HomeArt.abacusLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.349.1: its beads show the day in her garden
      if (e.id === 'meteorite') GG.HomeArt.meteoriteLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.352.1: a glint of light crosses it
      if (e.id === 'cactus') GG.HomeArt.cactusLive(c, e.x - cam.x, e.y - cam.y);   // v1.354.1: its flower opens after rain
      if (e.id === 'camtoy') GG.HomeArt.camToyLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.356.1: its handle turns and the bird bobs
      if (e.id === 'binclock') GG.HomeArt.binClockLive(c, e.x - cam.x, e.y - cam.y);   // v1.358.1: its lights show the garden's time in base 2
      if (e.id === 'settlejar') GG.HomeArt.settleJarLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.359.1: it turns over, and the sand, silt and clay settle in turn
      if (e.id === 'spinemodel') GG.HomeArt.spineModelLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.360.1: it bends gently from side to side
      if (e.id === 'kaleidoscope') GG.HomeArt.kaleidoscopeLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.361.1: its cell turns and the pattern slowly changes
      if (e.id === 'trainset') GG.HomeArt.trainSetLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.362.1: the little train runs round its track
      if (e.id === 'rockcamel') GG.HomeArt.rockCamelLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.365.1: it rocks to and fro on its rockers
      if (e.id === 'metronome') GG.HomeArt.metronomeLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.367.1: its arm swings to the beat
      if (e.id === 'marblerun') GG.HomeArt.marbleRunLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.368.1: a marble rolls down its ramps and rides the lift back up
      if (e.id === 'balancescale') GG.HomeArt.balanceScaleLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.369.1: ounces go on one by one until they balance the pound
      if (e.id === 'blinker') GG.HomeArt.blinkerLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.371.1: its capacitor charges and its LED flashes
      if (e.id === 'geardraw') GG.HomeArt.gearDrawLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.372.1: its wheel rolls round the ring and its pen draws loops
      if (e.id === 'lungmodel') GG.HomeArt.lungModelLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.374.1: its sheet is pulled down and its balloons fill with air
      if (e.id === 'icespar') GG.HomeArt.iceSparLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.376.1: the crystal turns, and one of the two dots seen through it goes round the other
      if (e.id === 'newtoncradle') GG.HomeArt.newtonCradleLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.377.1: an end ball swings in, and the one at the other end swings out
      if (e.id === 'rocktumbler') GG.HomeArt.rockTumblerLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.378.1: the barrel turns and its stones tumble
      if (e.id === 'galileothermo') GG.HomeArt.galileoThermoLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.379.1: its bulbs sink as the room warms and float up as it cools
      if (e.id === 'canallock') GG.HomeArt.canalLockLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.382.1: its boat goes up and down through the lock
      if (e.id === 'seahorsetank') GG.HomeArt.seahorseTankLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.383.1: its seahorses swim from blade to blade
      if (e.id === 'birdbox') GG.HomeArt.birdBoxLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.387.1: its lid lifts and the bird sings
      if (e.id === 'hillmodel') GG.HomeArt.hillModelLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.389.1: its walker hops up the layers and back
      if (e.id === 'pinbox') GG.HomeArt.pinboxLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.393.1: its screen shows the garden upside down, clouds drifting
      if (e.id === 'walkspring') GG.HomeArt.walkSpringLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.394.1: its spring walks down the steps, end over end
      if (e.id === 'windhog') GG.HomeArt.windHogLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.395.1: it walks across its mat, rolls into a ball and rolls back
      if (e.id === 'carousel') GG.HomeArt.carouselLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.396.1: its horses go round, rising and falling as they go
      if (e.id === 'recordplayer') GG.HomeArt.recordPlayerLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.399.1: its record turns and its arm plays it from the outside edge in
      if (e.id === 'wavebottle') GG.HomeArt.waveBottleLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.400.1: it rocks, and the water rolls from end to end under the oil
      if (e.id === 'geode') GG.HomeArt.geodeLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.403.1: it turns slowly, showing its rough outside and its crystals
      if (e.id === 'magnettray') GG.HomeArt.magnetTrayLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.404.1: its little compass goes round the magnet
      if (e.id === 'bamboofount') GG.HomeArt.bambooFountLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.406.1: its tube fills, tips, pours and clacks
      if (e.id === 'musicbox') GG.HomeArt.musicBoxLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.407.1: its cylinder turns and its pins pluck the comb
      if (e.id === 'thaumatrope') GG.HomeArt.thaumatropeLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.408.1: its disc twirls and its two pictures blend into one
      if (e.id === 'modeljunk') GG.HomeArt.modelJunkLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.410.1: its sails go up and come down again
      if (e.id === 'sapling') GG.HomeArt.saplingLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.412.1: as tall as it has grown
      if (e.id === 'tulippot') GG.HomeArt.tulipPotLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.418.1: open by day and shut at night
      if (e.id === 'antfarm') GG.HomeArt.antFarmLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.421.1: its ants dig a little further each day, and walk their tunnels
      if (e.id === 'shipcompass') GG.HomeArt.shipCompassLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.422.1: its card swings now and then, and settles on north
      if (e.id === 'modelflyer') GG.HomeArt.modelFlyerLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.429.1: its propellers now and then spin up, turning opposite ways
      if (e.id === 'moonlander') GG.HomeArt.moonLanderLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.431.1: its astronaut now and then climbs down and walks out
      if (e.id === 'plasmaball') {   // v1.435.1: its tendrils of light wander, and one reaches out to her side when she comes close
        var Pb = GG.Player, PB = GG.HomeArt.PLASMABALL, toward = null;
        if (Pb && Math.hypot(Pb.x - e.x, Pb.y - e.y) < PB.reach) toward = Math.atan2(Pb.y - (e.y + PB.cy), Pb.x - e.x);
        GG.HomeArt.plasmaBallLive(c, e.x - cam.x, e.y - cam.y, t, toward);
      }
      if (e.id === 'budgiestand') {   // v1.436.1: its budgerigar hops along its perch and rings its bell, turns to look at her when she comes close, and sits still at night
        var Pg = GG.Player, BS = GG.HomeArt.BUDGIESTAND, lookL = null;
        if (Pg && Math.hypot(Pg.x - e.x, Pg.y - e.y) < BS.reach) lookL = Pg.x < e.x;
        GG.HomeArt.budgieStandLive(c, e.x - cam.x, e.y - cam.y, t, lookL, GG.Time.isDark());
      }
      if (e.id === 'fibrelamp') {   // v1.437.1: the coloured lights at its tips drift round the rainbow, and shine brighter when she comes close
        var Pf = GG.Player, near = !!(Pf && Math.hypot(Pf.x - e.x, Pf.y - e.y) < GG.HomeArt.FIBRELAMP.reach);
        GG.HomeArt.fibreLampLive(c, e.x - cam.x, e.y - cam.y, t, near);
      }
      if (e.id === 'rockgarden') {   // v1.438.1: when she comes close its little rake draws fresh ripples in the sand
        var Pr = GG.Player, rakeOn = !!(Pr && Math.hypot(Pr.x - e.x, Pr.y - e.y) < GG.HomeArt.ROCKGARDEN.reach);
        GG.HomeArt.rockGardenLive(c, e.x - cam.x, e.y - cam.y, t, rakeOn);
      }
      if (e.id === 'northlamp') {   // v1.439.1: its curtains of light ripple above it, brighter at night and when she comes close
        var Pn = GG.Player, nearN = !!(Pn && Math.hypot(Pn.x - e.x, Pn.y - e.y) < GG.HomeArt.NORTHLAMP.reach);
        GG.HomeArt.northLampLive(c, e.x - cam.x, e.y - cam.y, t, nearN, false, !!(GG.Time && GG.Time.isDark && GG.Time.isDark()));
      }
      if (e.id === 'raincloud') {   // v1.440.1: when she comes close its little cloud gives the plant a shower
        var Pc = GG.Player, rainOn = !!(Pc && Math.hypot(Pc.x - e.x, Pc.y - e.y) < GG.HomeArt.RAINCLOUD.reach);
        GG.HomeArt.rainCloudLive(c, e.x - cam.x, e.y - cam.y, t, rainOn);
      }
      if (e.id === 'twolamp') {   // v1.441.1: when she comes close its switches flick on and off in turn
        var Pt = GG.Player, flickOn = !!(Pt && Math.hypot(Pt.x - e.x, Pt.y - e.y) < GG.HomeArt.TWOLAMP.reach);
        GG.HomeArt.twoLampLive(c, e.x - cam.x, e.y - cam.y, t, flickOn);
      }
      if (e.id === 'crystaljar') {   // v1.442.1: as big as its crystal has grown, its faces catching the light when she comes close
        var Pj = GG.Player, nearJ = !!(Pj && Math.hypot(Pj.x - e.x, Pj.y - e.y) < GG.HomeArt.CRYSTALJAR.reach);
        GG.HomeArt.crystalJarLive(c, e.x - cam.x, e.y - cam.y, t, false, nearJ);
      }
      if (e.id === 'countrods') {   // v1.443.1: its rods show how many bugs she has caught, laid down one by one when she comes close
        var Pr = GG.Player, nearR = !!(Pr && Math.hypot(Pr.x - e.x, Pr.y - e.y) < GG.HomeArt.COUNTRODS.reach);
        GG.HomeArt.countRodsLive(c, e.x - cam.x, e.y - cam.y, t, nearR);
      }
      if (e.id === 'rainstick') {   // v1.444.1: it turns over every few seconds when she comes close, as its pebbles make a sound of rain
        var Pk = GG.Player, nearK = !!(Pk && Math.hypot(Pk.x - e.x, Pk.y - e.y) < GG.HomeArt.RAINSTICK.reach);
        GG.HomeArt.rainstickLive(c, e.x - cam.x, e.y - cam.y, t, nearK, false);
      }
      if (e.id === 'cratertray') {   // v1.448.1: when she comes close, its sand is smoothed and its marbles drop in one by one, each making a crater
        var CT = GG.HomeArt.craterTrayState(e.x, e.y), Pm = GG.Player, nearM = !!(Pm && Math.hypot(Pm.x - e.x, Pm.y - e.y) < GG.HomeArt.CRATERTRAY.reach);
        if (!nearM) CT.t0 = null; else if (CT.t0 === null || t < CT.t0) CT.t0 = t;
        GG.HomeArt.craterTrayLive(c, e.x - cam.x, e.y - cam.y, t, nearM ? t - CT.t0 : -1, false);
      }
      if (e.id === 'paintbox') {   // v1.449.1: when she comes close, its paper is fresh again and its brush paints three washes, one by one
        var PB = GG.HomeArt.paintBoxState(e.x, e.y), Pp = GG.Player, nearP = !!(Pp && Math.hypot(Pp.x - e.x, Pp.y - e.y) < GG.HomeArt.PAINTBOX.reach);
        if (!nearP) PB.t0 = null; else if (PB.t0 === null || t < PB.t0) PB.t0 = t;
        GG.HomeArt.paintBoxLive(c, e.x - cam.x, e.y - cam.y, t, nearP ? t - PB.t0 : -1, false);
      }
      if (e.id === 'deltatray') {   // v1.452.1: when she comes close, its sand is smoothed and a stream runs from its tank and builds a little delta into its pool
        var DT = GG.HomeArt.deltaTrayState(e.x, e.y), Pd = GG.Player, nearD = !!(Pd && Math.hypot(Pd.x - e.x, Pd.y - e.y) < GG.HomeArt.DELTATRAY.reach);
        if (!nearD) DT.t0 = null; else if (DT.t0 === null || t < DT.t0) DT.t0 = t;
        GG.HomeArt.deltaTrayLive(c, e.x - cam.x, e.y - cam.y, t, nearD ? t - DT.t0 : -1, false);
      }
      if (e.id === 'saturnlamp') {   // v1.453.1: when she comes close, it glows brighter and its ring tilts shut until it is edge on, then open again
        var SA = GG.HomeArt.saturnLampState(e.x, e.y), Ps = GG.Player, nearS = !!(Ps && Math.hypot(Ps.x - e.x, Ps.y - e.y) < GG.HomeArt.SATURNLAMP.reach);
        if (!nearS) SA.t0 = null; else if (SA.t0 === null || t < SA.t0) SA.t0 = t;
        GG.HomeArt.saturnLampLive(c, e.x - cam.x, e.y - cam.y, t, nearS ? t - SA.t0 : -1, false);
      }
      if (e.id === 'letterpress') {   // v1.454.1: when she comes close, its tray is empty again and it prints three cards, one by one
        var LP = GG.HomeArt.letterpressState(e.x, e.y), Pq = GG.Player, nearL = !!(Pq && Math.hypot(Pq.x - e.x, Pq.y - e.y) < GG.HomeArt.LETTERPRESS.reach);
        if (!nearL) LP.t0 = null; else if (LP.t0 === null || t < LP.t0) LP.t0 = t;
        GG.HomeArt.letterpressLive(c, e.x - cam.x, e.y - cam.y, t, nearL ? t - LP.t0 : -1, false);
      }
      if (e.id === 'marblingtray') {   // v1.455.1: when she comes close, colours are dropped on its water, swirled and taken up on a sheet of paper
        var MT = GG.HomeArt.marblingTrayState(e.x, e.y), Pm = GG.Player, nearM = !!(Pm && Math.hypot(Pm.x - e.x, Pm.y - e.y) < GG.HomeArt.MARBLINGTRAY.reach);
        if (!nearM) MT.t0 = null; else if (MT.t0 === null || t < MT.t0) MT.t0 = t;
        GG.HomeArt.marblingTrayLive(c, e.x - cam.x, e.y - cam.y, t, nearM ? t - MT.t0 : -1, false);
      }
      if (e.id === 'rainbowcrystal') {   // v1.456.1: on a sunny day its little rainbows lie round it, and drift round it when she comes close
        var RC = GG.HomeArt.rainbowCrystalState(e.x, e.y), Pr = GG.Player, nearR = !!(Pr && Math.hypot(Pr.x - e.x, Pr.y - e.y) < GG.HomeArt.RAINBOWCRYSTAL.reach);
        if (!nearR) RC.t0 = null; else if (RC.t0 === null || t < RC.t0) RC.t0 = t;
        GG.HomeArt.rainbowCrystalLive(c, e.x - cam.x, e.y - cam.y, t, nearR ? t - RC.t0 : -1, false);
      }
      if (e.id === 'beanmachine') GG.HomeArt.beanMachineLive(c, e.x - cam.x, e.y - cam.y, t);   // v1.415.1: its beads drop through the pegs and pile up into a hump
      if (e.id === 'sensorlamp') {   // v1.386.1: at night it lights up when she walks near it
        var SL = GG.HomeArt.sensorLampState(e.x, e.y), Pl = GG.Player, near = !!Pl && Math.hypot(Pl.x - e.x, Pl.y - e.y) < GG.HomeArt.SENSOR_LAMP.reach;
        GG.HomeArt.sensorLampStep(SL, GG.Time.isDark(), near, SL.t === null ? 0 : t - SL.t); SL.t = t;
        GG.HomeArt.sensorLampLive(c, e.x - cam.x, e.y - cam.y, t, SL.level);
      }
      if (e.id === 'mimosapot') {   // v1.432.1: its leaves fold shut when she comes close, and in the dark
        var MS = GG.HomeArt.mimosaState(e.x, e.y), Pm = GG.Player, nearM = !!Pm && Math.hypot(Pm.x - e.x, Pm.y - e.y) < GG.HomeArt.MIMOSAPOT.reach;
        GG.HomeArt.mimosaStep(MS, GG.Time.isDark(), nearM, MS.t === null ? 0 : t - MS.t); MS.t = t;
        GG.HomeArt.mimosaPotLive(c, e.x - cam.x, e.y - cam.y, t, MS.fold);
      }
    },
    /* lamps glow at night (drawn over the night tint) */
    drawGlows: function (c, cam) {
      var g = null;
      /* v1.402.1: glow-in-the-dark stars on the wall glow green, brightest at dusk */
      var wall = this.items();
      for (var w = 0; w < wall.length; w++) if (wall[w].id === 'glowstars') GG.HomeArt.glowStarsGlow(c, wall[w].x - cam.x, wall[w].y - cam.y, GG.Time.minutes);
      for (var i = 0; i < this._entries.length; i++) {
        var e = this._entries[i];
        if (e.id === 'sensorlamp') { GG.HomeArt.sensorLampGlow(c, e.x - cam.x, e.y - cam.y, GG.HomeArt.sensorLampState(e.x, e.y).level); continue; }   // v1.386.1: only while it is lit
        if (!e.def || !e.def.glow) continue;
        g = g || GG.HomeArt.glowSprite();
        var r = e.id === 'lamp' ? 70 : 46, hy = e.id === 'lamp' ? e.y - 50 : e.y - 20;
        c.drawImage(g, e.x - cam.x - r, hy - cam.y - r, r * 2, r * 2);
      }
    },

    /* The whole room, for the decorating panel's preview: st may be a look
       she is only trying on. No cache - it is only drawn when something changes. */
    drawPreview: function (c, st, opts) {
      opts = opts || {};
      var night = GG.Time.isDark(), items = this.items(), i;
      this.drawStatic(c, st, night, items);
      this.drawWindowWeather(c, 1.234);
      this.drawWallLive(c, 1.234);
      this.drawFire(c, 1.234);
      var list = [{ y: STAND.y, id: '_decorate', x: STAND.x }];
      for (i = 0; i < items.length; i++) {
        var def = GG.HOME_DECOR.byId.item[items[i].id];
        if (def && !def.wall) list.push({ y: items[i].y, id: items[i].id, x: items[i].x, idx: i });
      }
      list.sort(function (a, b) { return a.y - b.y; });
      for (i = 0; i < list.length; i++) {
        if (opts.hide === list[i].idx) continue;
        GG.HomeArt.drawItem(c, list[i].id, list[i].x, list[i].y, 1.234);
      }
    }
  };
})(window.GG = window.GG || {});
