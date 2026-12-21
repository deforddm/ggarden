/* Guin's Garden - v1.35: snow days.

   In December, January and February (the real months, from the phone's
   own calendar) most of the showers fall as snow instead of rain. The snow
   settles: GG.Snow.level climbs from 0 to 1 while it falls and slowly melts
   away afterwards, faster in the day than at night. It does not settle all
   at once - a noise field decides which bits of ground go white first, so
   a light fall is patchy and a heavy one covers everything but the water.

   Where it lies deep there are soft snowdrifts. She taps one to roll a
   snowman, one ball at a time, and each finished snowman tells her a true
   thing about snow. Footprints follow her through it, and the little
   animals that really do come out onto fresh snow in winter (snow fleas,
   snow flies and snow scorpionflies) turn up on it in the woods and
   gardens, not only on Cloudtop Ridge.

   Nothing about the weather is saved; Save.data.snowmen only counts the
   snowmen she has built, and an older save simply does not have it yet.

   The facts on the snowman card, and where each one is from:
   - packing snow: UCAR Center for Science Education, "Snowballs"
   - 90 to 95 percent trapped air, a blanket, 30 cm keeps the soil safe:
     NSIDC, "Why snow matters"
   - the subnivium and shrews: U.S. National Science Foundation,
     "Peering into the secret world of life beneath winter snows"
   - why snow looks white: Popular Science, "Snow isn't actually white"
   - six sides, a speck of dust or pollen, Wilson Bentley 1885: Science
     News Explores, "Explainer: The making of a snowflake" */
(function (GG) {
  'use strict';
  /* v1.153.1: drawing helpers shared from util.js (GG.dr) */
  var clamp = GG.dr.clamp;
  var TAU = Math.PI * 2;
  var CELL = 4;              // ground cells of the snow picture, in world px
  var CAP = 48;              // chunk pictures kept at once
  var DEEP = 0.45;           // drifts show (and snowmen can be built) from here
  var DRIFT_ROWS = 3;        // v1.80.1: rows of the drift search in one title frame
  var MELT_MEN = 0.3;        // snowmen start to melt below this
  var MAX_MEN = 6;           // standing at once
  var REACH = 30;

  var FACTS = [
    'Snow that holds more water sticks together, so it makes the best snowmen. Very cold, dry snow is light and fluffy and will not stick.',
    'Fresh snow is mostly air: about nine parts in every ten. All that still air is why a blanket of snow keeps the ground underneath from freezing hard.',
    'Under just a foot of snow the soil, and the little things living in it, are kept safe from the freezing air above.',
    'Under the snow, down by the ground, there is a hidden snug space called the subnivium. Tiny animals like shrews spend the whole winter in it.',
    'Ice is clear, like water. Snow looks white because every little crystal bounces the light about, and all the colours mixed together look white.',
    'Every snowflake has six sides or six arms, because of the way water molecules fit together when they freeze.',
    'A snowflake starts high in a cloud, when tiny drops of water freeze onto a speck of dust or pollen.',
    'In 1885 Wilson Bentley fixed a microscope to his camera and became the first person ever to photograph a snowflake.'
  ];
  var SCARF = ['#e0464b', '#3f7fd6', '#f2a531', '#5aa84e', '#9a5bd1', '#e7609b'];

  /* the snow animals, and where on the island they come out onto snow */
  var WOODS = ['forest', 'rainforest', 'taiga', 'glade', 'mountain', 'hill', 'bamboo', 'cherry', 'orchard', 'savanna', 'riverbank'];
  var GARDENS = WOODS.concat(['meadow', 'garden', 'pond', 'swamp', 'birdtown', 'farmyard', 'dogpark', 'tundra']);
  var BUGS = { snow_flea: GARDENS, snow_fly: WOODS, snow_scorpionfly: WOODS };
  var NOSNOW = { beach: 1, shore: 1, tidepool: 1, river: 1 };
  /* v1.37: what kind of print her companion leaves: paws, hooves, or a
     bird's toes. Animals that fly, slither or swim leave none. */
  var FEET = { cat: 'paw', dog: 'paw', fox: 'paw', ocelot: 'paw', raccoon: 'paw', bear: 'paw', panda: 'paw', redpanda: 'paw',
    rabbit: 'paw', groundsquirrel: 'paw', treesquirrel: 'paw', otter: 'paw', koala: 'paw',
    cow: 'hoof', deer: 'hoof', horse: 'hoof', moose: 'hoof', sheep: 'hoof', chicken: 'bird', duck: 'bird' };
  var RING = 110;
  var ANGEL_T = 1.8;   // seconds she lies in the snow making an angel   // how many prints are kept, hers and her friend's
  var STAND = { sign: 1, house: 1, telescope: 1, noticeboard: 1, fence: 1, leafSpot: 1, rockSpot: 1, trackMud: 1, logPile: 1, dipRail: 1, mushroom: 1 };

  /* how deep the snow lies at a spot, for a given level (0..1) */
  function field(x, y) {
    return GG.noise2(x / 90, y / 90, 401) * 0.65 + GG.noise2(x / 23, y / 23, 402) * 0.35;
  }
  function depth(n, L) { return clamp((L * 1.55 - 0.25 - n) * 5, 0, 1); }

  var Sn = GG.Snow = {
    level: 0,           // how much snow lies, 0..1
    flakes: [],
    prints: [],         // footprints, a ring of PRINTS
    men: [],            // snowmen: { d (drift), stage, grow, scarf, melt, fact }
    drifts: null,       // made the first time the snow is deep
    tapped: null,
    rolling: null,      // { m, t }
    angels: [],         // v1.38: snow angels: { x, y, s (0..1 how far the arms swept), melt }
    making: null,       // the angel she is lying in now: { a, t }
    paidA: 0,           // sparkles paid for angels this snowfall
    _still: 0,          // how long she has stood still
    paid: 0,            // sparkles paid this snowfall
    _cache: new Map(),
    _t: 0,

    /* ---------- the season and the weather ---------- */
    season: function () {
      if (this.force != null) return this.force;
      var m = new Date().getMonth();
      return m === 11 || m <= 1;
    },
    /* A winter day may start with snow already lying, the same for the
       whole of one real day so a reload does not change it. */
    init: function () {
      if (!this.season()) return;
      var d = new Date(), key = d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate();
      if (GG.hash2(key, 7, 4407) < 0.6) this.level = 0.55 + GG.hash2(key, 9, 4408) * 0.35;
      /* and the first shower of the session comes soon, and is snow */
      if (GG.Time.rainTimer > 45) GG.Time.rainTimer = 45;
      GG.Time.firstSnow = true;
      /* v1.78.1: the drifts are worked out while the title shows (a step
         of the title's own, main.js), not while the garden loads, so the
         title comes sooner; anything that wants them first makes them then */
    },
    falling: function () { return !!GG.Time.snow; },
    /* v1.50: how early the snow lies at a spot (lower: snowy sooner) */
    fieldAt: function (x, y) { return field(x, y); },
    cover: function () { return this.level; },
    coverAt: function (x, y) {
      if (this.level < 0.02) return 0;
      var W = GG.World;
      if (!W || !W.mask || W.isWater(x, y)) return 0;
      /* v1.37: and none on the beach, where none is drawn */
      if (NOSNOW[W.biomeAt(x, y)]) return 0;
      return depth(field(x, y), this.level);
    },
    /* the snow animals out on it now, for the critters */
    bugHere: function (id, biome) {
      if (this.level < 0.3) return false;
      var L = BUGS[id];
      return !!(L && L.indexOf(biome) >= 0);
    },
    isSnowBug: function (id) { return !!BUGS[id]; },
    bookNote: function (id) {
      if (!BUGS[id]) return '';
      return BUGS[id] === WOODS ? 'and on fresh snow in the woods in winter' : 'and on fresh snow almost anywhere in winter';
    },

    update: function (dt, P) {
      this._t += dt;
      var T = GG.Time;
      if (T.snow) this.level = Math.min(1, this.level + dt / 45);
      else if (this.level > 0) {
        var night = T.isDark ? T.isDark() : false;
        this.level = Math.max(0, this.level - dt / (night ? 900 : 300));
      }
      if (this.level < 0.05) { this.paid = 0; this.paidA = 0; }
      this.stepFlakes(dt);
      this.stepAngels(dt);
      /* the prints fade */
      for (var i = 0; i < this.prints.length; i++) { var p = this.prints[i]; if (p.a > 0) p.a -= dt / 40; }
      this.stepFriend();
      /* a ball being rolled */
      var R = this.rolling;
      if (R) {
        R.t += dt;
        R.m.grow = Math.min(1, R.t / 0.9);
        if (R.t >= 0.9) { this.rolling = null; if (R.m.stage === 3) this.finish(R.m); }
      }
      /* snowmen melt when the snow does */
      for (var j = this.men.length - 1; j >= 0; j--) {
        var m = this.men[j];
        if (this.level < MELT_MEN) m.melt += dt / 30;
        if (m.melt >= 1) { if (this.rolling && this.rolling.m === m) this.rolling = null; this.men.splice(j, 1); }
      }
    },

    /* ---------- falling snow, over everything ---------- */
    stepFlakes: function (dt) {
      var F = this.flakes, vw = GG.view.w, vh = GG.view.h;
      if (GG.Time.snow) {
        while (F.length < 110) F.push({ x: Math.random() * (vw + 60) - 30, y: Math.random() * vh, s: GG.rand(26, 64), r: GG.rand(0.9, 2.6), ph: Math.random() * TAU });
      } else if (F.length) F.length = Math.max(0, F.length - 2);
      var t = this._t;
      for (var i = 0; i < F.length; i++) {
        var f = F[i];
        f.y += f.s * dt;
        f.x += (Math.sin(t * 1.3 + f.ph) * 16 + 7) * dt;
        if (f.y > vh + 4) { f.y = -4; f.x = Math.random() * (vw + 60) - 30; }
        if (f.x > vw + 30) f.x -= vw + 60;
      }
    },
    drawFlakes: function (c, night) {
      var F = this.flakes;
      if (!F.length) return;
      c.fillStyle = night > 0.3 ? 'rgba(222,230,255,' + (0.9 - night * 0.3).toFixed(2) + ')' : 'rgba(255,255,255,0.9)';
      c.beginPath();
      for (var i = 0; i < F.length; i++) {
        var f = F[i];
        c.moveTo(f.x + f.r, f.y);
        c.arc(f.x, f.y, f.r, 0, TAU);
      }
      c.fill();
    },

    /* ---------- the snow on the ground ---------- */
    /* One small picture per 400px chunk, a quarter of the size and
       stretched (snow is soft, so it does not mind), made again only when
       the level moves on a twentieth - and never more than three a frame. */
    _chunk: function (cx, cy, q, budget) {
      var key = cy * 1000 + cx, E = this._cache.get(key);
      if (E) { this._cache.delete(key); this._cache.set(key, E); }
      if (E && E.q === q) return E.cv;
      /* a new chunk costs a few milliseconds, so only one a frame; a new
         level on one already made is cheap */
      if (budget.n <= 0 || (!E && budget.fresh <= 0)) return E && E.q >= 0 ? E.cv : null;
      budget.n--;
      /* each picture has a border of one cell taken from its neighbours,
         so that when it is stretched its edges blend into theirs instead of
         showing a seam */
      var W = GG.World, C = W.CHUNK, n = C / CELL, N = n + 2, i, x, y;
      if (!E) {
        budget.fresh--;
        var fld = new Float32Array(N * N), keep = null, ox = cx * C - CELL, oy = cy * C - CELL;
        /* the noise on a coarse grid (every other cell) and the place on a
           coarser one (every fourth), filled in between */
        var m = (N >> 1) + 2, nz = new Float32Array(m * m), bl = (N + 3) >> 2, no = new Uint8Array(bl * bl);
        for (y = 0; y < m; y++) for (x = 0; x < m; x++) nz[y * m + x] = field(ox + (x * 2 + 0.5) * CELL, oy + (y * 2 + 0.5) * CELL);
        var nNo = 0;
        for (y = 0; y < bl; y++) for (x = 0; x < bl; x++) nNo += (no[y * bl + x] = NOSNOW[W.biomeAt(ox + (x * 4 + 2) * CELL, oy + (y * 4 + 2) * CELL)] ? 1 : 0);
        /* only a chunk with a beach edge in it needs the soft slope */
        if (nNo) keep = new Float32Array(N * N);
        /* v1.37: how much snow a cell may hold, blended between the coarse
           places, so the edge of a beach is a soft slope and not steps */
        function room(bx, by) {
          bx = bx < 0 ? 0 : bx >= bl ? bl - 1 : bx; by = by < 0 ? 0 : by >= bl ? bl - 1 : by;
          return 1 - no[by * bl + bx];
        }
        for (y = 0; y < N; y++) {
          var y0 = y >> 1, fy = (y & 1) * 0.5, vy = (y - 1.5) / 4, by0 = Math.floor(vy), ty = vy - by0;
          for (x = 0; x < N; x++) {
            var wx = ox + (x + 0.5) * CELL, wy = oy + (y + 0.5) * CELL;
            if (keep) {
              var vx = (x - 1.5) / 4, bx0 = Math.floor(vx), tx = vx - bx0;
              var rm = (room(bx0, by0) * (1 - tx) + room(bx0 + 1, by0) * tx) * (1 - ty) +
                (room(bx0, by0 + 1) * (1 - tx) + room(bx0 + 1, by0 + 1) * tx) * ty;
              /* full up to halfway between the two places, then thinning
                 out over the sand, so no strip of bare grass shows */
              rm = rm * 2 > 1 ? 1 : rm * 2;
              if (rm <= 0.02) { fld[y * N + x] = -1; continue; }
              keep[y * N + x] = rm * 228;
            }
            if (W.isWater(wx, wy)) { fld[y * N + x] = -1; continue; }
            var x0 = x >> 1, fx = (x & 1) * 0.5, o = y0 * m + x0;
            var top = nz[o] + (nz[o + 1] - nz[o]) * fx, bot = nz[o + m] + (nz[o + m + 1] - nz[o + m]) * fx;
            fld[y * N + x] = top + (bot - top) * fy;
          }
        }
        var cv = document.createElement('canvas');
        cv.width = cv.height = N;
        E = { fld: fld, keep: keep, cv: cv, q: -1, img: null };
        this._cache.set(key, E);
        if (this._cache.size > CAP) this._cache.delete(this._cache.keys().next().value);
      }
      var g = E.cv.getContext('2d');
      if (!E.img) E.img = g.createImageData(N, N);
      var d = E.img.data, f = E.fld, kp = E.keep, v, o4;
      /* the colour only changes when the picture is new */
      if (E.q < 0) for (i = 0; i < N * N; i++) {
        v = f[i]; o4 = i * 4;
        if (v >= 0) { d[o4] = 238 + (1 - v) * 14; d[o4 + 1] = 243 + (1 - v) * 10; d[o4 + 2] = 255; }
      }
      /* how thick it lies; on a chunk with a beach edge it thins towards the sand */
      var lo = q * 1.55 - 0.25;
      if (kp) for (i = 0; i < N * N; i++) { v = f[i]; d[i * 4 + 3] = v < 0 ? 0 : clamp((lo - v) * 5, 0, 1) * kp[i]; }
      else for (i = 0; i < N * N; i++) { v = f[i]; d[i * 4 + 3] = v < 0 ? 0 : clamp((lo - v) * 5, 0, 1) * 228; }
      g.putImageData(E.img, 0, 0);
      E.q = q;
      return E.cv;
    },
    /* v1.49.1: on the title screen, make the snow pictures for the ground
       she will see first, one a frame. False when they are all made. */
    warm: function (cam, vw, vh) {
      if (this.level < 0.02 || !GG.World || !GG.World.W) return false;
      var W = GG.World, C = W.CHUNK, q = Math.round(this.level * 20) / 20;
      if (q <= 0) q = 0.05;
      var x0 = Math.floor(cam.x / C), x1 = Math.floor((cam.x + vw) / C);
      var y0 = Math.floor(cam.y / C), y1 = Math.floor((cam.y + vh) / C);
      for (var cy = y0; cy <= y1; cy++) {
        for (var cx = x0; cx <= x1; cx++) {
          if (cx < 0 || cy < 0 || cx * C >= W.W || cy * C >= W.H) continue;
          var E = this._cache.get(cy * 1000 + cx);
          if (E && E.q === q) continue;
          this._chunk(cx, cy, q, { n: 1, fresh: 1 });
          return true;
        }
      }
      return false;
    },
    drawCover: function (c, cam, vw, vh) {
      if (this.level < 0.02) return;
      var W = GG.World, C = W.CHUNK, q = Math.round(this.level * 20) / 20, budget = { n: 4, fresh: 1 };
      if (q <= 0) q = 0.05;
      var x0 = Math.floor(cam.x / C), x1 = Math.floor((cam.x + vw) / C);
      var y0 = Math.floor(cam.y / C), y1 = Math.floor((cam.y + vh) / C);
      var was = c.imageSmoothingEnabled;
      c.imageSmoothingEnabled = true;
      for (var cy = y0; cy <= y1; cy++) {
        for (var cx = x0; cx <= x1; cx++) {
          if (cx < 0 || cy < 0 || cx * C >= W.W || cy * C >= W.H) continue;
          var cv = this._chunk(cx, cy, q, budget);
          if (cv) c.drawImage(cv, 1, 1, cv.width - 2, cv.height - 2, cx * C - cam.x, cy * C - cam.y, C, C);
        }
      }
      c.imageSmoothingEnabled = was;
      this.drawDrifts(c, cam, vw, vh);
      this.drawAngels(c, cam, vw, vh);
      this.drawPrints(c, cam);
    },

    /* ---------- footprints ---------- */
    step: function (x, y, dir) {
      /* up on her horse, it is the horse's feet that touch the snow */
      if (GG.Friends && GG.Friends.riding) return;
      if (this.coverAt(x, y) < 0.35) return;
      var side = (this._side = !this._side) ? 1 : -1;
      var ox = (dir === 'left' || dir === 'right') ? 0 : side * 3.2;
      var oy = (dir === 'left' || dir === 'right') ? side * 2.2 : 0;
      var pr = this.addPrint(x + ox, y + oy, null, 0, 1);
      pr.h = (dir === 'left' || dir === 'right');
    },
    addPrint: function (x, y, k, ang, s) {
      var P = this.prints;
      var pr = P.length < RING ? (P[P.length] = {}) : P[(this._pi = ((this._pi || 0) + 1) % RING)];
      pr.x = x; pr.y = y; pr.a = 1; pr.k = k; pr.ang = ang; pr.s = s; pr.h = false;
      return pr;
    },
    /* v1.37: her companion's prints, one each time it has gone a stride */
    stepFriend: function () {
      var F = GG.Friends, comp = F && F.companion;
      if (!comp || this.level < 0.3 || (F.sceneNow && F.sceneNow() !== 'world')) { this._cp = null; return; }
      var def = GG.ANIMAL_BY_ID && GG.ANIMAL_BY_ID[comp.id], kind = def && def.art && FEET[def.art.shape];
      if (!kind) return;
      var L = this._cp;
      if (!L) { this._cp = { x: comp.x, y: comp.y }; return; }
      var dx = comp.x - L.x, dy = comp.y - L.y, d2 = dx * dx + dy * dy;
      var sz = clamp(def.size || 1, 0.7, 1.6), stride = (kind === 'hoof' ? 14 : kind === 'bird' ? 7 : 9) * sz;
      if (d2 < stride * stride) return;
      L.x = comp.x; L.y = comp.y;
      var d = Math.sqrt(d2);
      if (d > 60 || this.coverAt(comp.x, comp.y) < 0.35) return;   // it jumped, or the snow is thin here
      var ux = dx / d, uy = dy / d, side = (this._cs = !this._cs) ? 1 : -1, w = (kind === 'hoof' ? 3.4 : 2.4) * sz;
      this.addPrint(comp.x - uy * side * w, comp.y + ux * side * w * 0.7, kind, Math.atan2(uy, ux), sz);
    },
    drawPrints: function (c, cam) {
      var P = this.prints, any = false;
      for (var i = 0; i < P.length; i++) {
        var p = P[i];
        if (p.a <= 0) continue;
        if (!any) { c.fillStyle = 'rgb(168,182,210)'; any = true; }
        c.globalAlpha = Math.min(0.55, p.a * 0.55) * Math.min(1, this.level * 2);
        c.beginPath();
        if (p.k) this.pathPrint(c, p.k, p.x - cam.x, p.y - cam.y, p.ang, p.s);
        else if (p.h) c.ellipse(p.x - cam.x, p.y - cam.y, 3.2, 1.7, 0, 0, TAU);
        else c.ellipse(p.x - cam.x, p.y - cam.y, 1.7, 3, 0, 0, TAU);
        c.fill();
      }
      c.globalAlpha = 1;
    },

    /* a companion's print, as one path: a paw is a pad and three toes, a
       hoof two halves side by side, a bird three thin toes */
    pathPrint: function (c, k, x, y, a, s) {
      var ca = Math.cos(a), sa = Math.sin(a);
      function oval(f, r, rx, ry, rot) {   // f ahead, r to the right, in pixels
        var ex = x + ca * f - sa * r, ey = y + sa * f + ca * r;
        c.moveTo(ex + Math.cos(rot) * rx, ey + Math.sin(rot) * rx);
        c.ellipse(ex, ey, rx, ry, rot, 0, TAU);
      }
      if (k === 'paw') {
        oval(-0.5 * s, 0, 1.5 * s, 1.3 * s, a);
        oval(1.5 * s, -1.2 * s, 0.6 * s, 0.6 * s, 0); oval(1.9 * s, 0, 0.6 * s, 0.6 * s, 0); oval(1.5 * s, 1.2 * s, 0.6 * s, 0.6 * s, 0);
      } else if (k === 'hoof') {
        oval(0, -1.05 * s, 2.3 * s, 0.95 * s, a); oval(0, 1.05 * s, 2.3 * s, 0.95 * s, a);
      } else {
        oval(1.3 * s, -0.75 * s, 1.5 * s, 0.4 * s, a - 0.55); oval(1.5 * s, 0, 1.6 * s, 0.4 * s, a); oval(1.3 * s, 0.75 * s, 1.5 * s, 0.4 * s, a + 0.55);
      }
    },

    /* ---------- drifts and snowmen ---------- */
    /* Open places with room round them, chosen once, the same every time:
       no random numbers, so nothing else in the world moves. */
    makeDrifts: function () {
      /* v1.80.1: the search is a job of rows; here it is done all at once */
      var J = this._driftJob();
      this._driftRows(J, 1e9);
      this._dj = null;
      this.drifts = J.out;
      return J.out;
    },
    /* v1.80.1: on the title, a few rows a frame (main.js WARM_CACHES), so
       no one frame has the whole search to do. The rows are looked at in the
       same order, from the same props, so the drifts are exactly the ones
       makeDrifts finds; if the props change part way, it starts again. */
    warmDrifts: function () {
      if (this.drifts) return false;
      var W = GG.World, J = this._dj;
      if (!W || !W.props) return false;
      /* the buckets are one step, the rows the next ones */
      if (!J || J.props !== W.props || J.n !== W.props.length) { this._dj = this._driftJob(); return true; }
      if (!this._driftRows(J, DRIFT_ROWS)) return true;
      this._dj = null;
      this.drifts = J.out;
      return false;
    },
    _driftJob: function () {
      /* v1.69.1: only the props that could keep a drift away (the ones
         that stand up, or that she uses) go in the buckets, and the buckets
         are found by a number, not by a string made for every prop. Each
         bucket holds the same props, in the same order, as before. */
      var W = GG.World, CS = 60, B = new Map(), P = W.props, floor = Math.floor;
      for (var n = 0; n < P.length; n++) {
        var p = P[n];
        if (!p.solid && !p.pick && !STAND[p.type]) continue;
        var key = (floor(p.x / CS) + 1024) * 8192 + floor(p.y / CS) + 1024, L0 = B.get(key);
        if (L0) L0.push(p); else B.set(key, [p]);
      }
      var spec = [W.mothSheet, W.beeHotel, W.dipDeck, W.board].concat(W.rockSpots || [], W.leafSpots || [], W.telescopes || []);
      if (GG.Yard && GG.Yard.SLOTS) GG.Yard.SLOTS.forEach(function (s) { spec.push({ x: s.cx, y: s.by }); });
      return { props: P, n: P.length, B: B, CS: CS, spec: spec, out: [], gy: 1 };
    },
    /* up to rows more rows of the search; true once every row is done */
    _driftRows: function (J, rows) {
      var W = GG.World, H = W.HOUSE, B = J.B, CS = J.CS, spec = J.spec, out = J.out;
      function clear(x, y) {
        var gx = Math.floor(x / CS), gy = Math.floor(y / CS);
        for (var a = gx - 1; a <= gx + 1; a++) for (var b = gy - 1; b <= gy + 1; b++) {
          var L = B.get((a + 1024) * 8192 + b + 1024);
          if (!L) continue;
          for (var i = 0; i < L.length; i++) {
            /* little plants are simply under the snow (they are not in the
               buckets); anything that stands up, or that she uses, keeps
               its room */
            var q = L[i], r = (q.rad || q.r || 10);
            if (Math.abs(q.x - x) < 34 + r * 0.6 && q.y > y - 40 - r && q.y < y + 34) return false;
          }
        }
        return true;
      }
      var STEP = 230;
      for (var gy = J.gy; gy * STEP < W.H - 100 && rows > 0; gy++, rows--) {
        J.gy = gy + 1;
        for (var gx = 1; gx * STEP < W.W - 100; gx++) {
          if (GG.hash2(gx, gy, 4411) > 0.7) continue;
          var x = Math.round(gx * STEP + (GG.hash2(gx, gy, 4412) - 0.5) * 140);
          var y = Math.round(gy * STEP + (GG.hash2(gx, gy, 4413) - 0.5) * 140);
          var bm = W.biomeAt(x, y);
          if (NOSNOW[bm] || bm === 'mesa' || bm === 'cave') continue;
          if (H && Math.hypot(H.x - x, H.y - y) < 260) continue;
          var ok = true;
          for (var i = -1; i <= 1 && ok; i++) for (var j = -1; j <= 1 && ok; j++) {
            if (W.isWater(x + i * 30, y + j * 22) || W.blocked(x + i * 18, y + j * 12, 8)) ok = false;
          }
          if (!ok || (W.onBridge && W.onBridge(x, y, 40)) || (W.onDeck && W.onDeck(x, y, 40))) continue;
          if ((W.blocked(x - 40, y + 4, 8) || W.isWater(x - 40, y + 4)) && (W.blocked(x + 40, y + 4, 8) || W.isWater(x + 40, y + 4))) continue;
          if (!clear(x, y)) continue;
          for (i = 0; i < spec.length; i++) if (spec[i] && Math.hypot(spec[i].x - x, spec[i].y - y) < 120) { ok = false; break; }
          if (!ok || field(x, y) > 0.62) continue;   // only where the snow lies deep
          out.push({ x: x, y: y, i: out.length, man: null, seed: GG.hash2(x, y, 4414) });
        }
      }
      return !(J.gy * STEP < W.H - 100);
    },
    list: function () { return this.level >= DEEP ? (this.drifts || this.makeDrifts()) : []; },
    /* v1.135.1: a drift right by a table of things to do (within 70 px of
       where it stands) is left as it is: a snowman there would hide the
       table, so no new one is started there. One already begun can still
       be finished. */
    byTable: function (d) {
      var L = GG.STATIONS || [];
      for (var i = 0; i < L.length; i++) {
        var T = GG[L[i]], s = T && T.spotReady && T.spotReady() && T.spot ? T.spot() : null;
        if (s && (s.x - d.x) * (s.x - d.x) + (s.y - d.y) * (s.y - d.y) < 70 * 70) return true;
      }
      return false;
    },
    near: function (P) {
      var L = this.list(), best = null, bd = 1e9;
      for (var i = 0; i < L.length; i++) {
        var d = L[i], dx = P.x - d.x, dy = P.y - d.y;
        if (dx > 70 || dx < -70 || dy > 60 || dy < -60) continue;
        if (d.man && d.man.stage >= 3) continue;
        if (!d.man && this.byTable(d)) continue;
        var dist = Math.sqrt(dx * dx + dy * dy * 1.3) - 16;
        if (dist < REACH && dist < bd) { bd = dist; best = d; }
      }
      return best;
    },
    at: function (x, y) {
      var L = this.list();
      for (var i = 0; i < L.length; i++) {
        var d = L[i], dx = x - d.x, dy = y - d.y + 8;
        if (dx * dx + dy * dy < 30 * 30 && !(d.man && d.man.stage >= 3) && (d.man || !this.byTable(d))) return d;
      }
      return null;
    },
    front: function (d, P) {
      var W = GG.World, s = (P && P.x < d.x) ? -1 : 1, tries = [[s * 34, 6], [-s * 34, 6], [0, 30]];
      for (var i = 0; i < tries.length; i++) {
        var x = d.x + tries[i][0], y = d.y + tries[i][1];
        if (!W.blocked(x, y, 8) && !W.isWater(x, y)) return { x: x, y: y };
      }
      return { x: d.x, y: d.y + 30 };
    },
    labelOf: function (d) {
      var s = d.man ? d.man.stage : 0;
      return ['ROLL', ['the base', 'the middle', 'the head'][s] || 'snow'];
    },
    promptOf: function (d) {
      var s = d.man ? d.man.stage : 0;
      if (this.rolling) return 'Rolling\u2026';
      if (!d.man && this.men.length >= MAX_MEN) return 'That is a lot of snowmen! Wait for one to melt before you start another';
      return ['Tap to roll a big snowball for the bottom of a snowman', 'Tap to roll a middle-sized ball and lift it on top',
        'Tap to roll a little ball for the head'][s] || '';
    },
    act: function (d) {
      GG.Input.clearTarget();
      this.tapped = null;
      if (this.rolling) return;
      if (!d.man && this.men.length >= MAX_MEN) { GG.UI.toast('That is a lot of snowmen! Wait for one to melt first.', 2400); return; }
      var P = GG.Player;
      if (P) {
        var a = Math.atan2(d.y - P.y, d.x - P.x);
        P.angle = a;
        P.dir = Math.abs(Math.cos(a)) > 0.7 ? (Math.cos(a) > 0 ? 'right' : 'left') : (Math.sin(a) > 0 ? 'down' : 'up');
      }
      if (!d.man) {
        d.man = { d: d, stage: 0, grow: 0, melt: 0, scarf: SCARF[Math.floor(d.seed * SCARF.length) % SCARF.length], tilt: (d.seed - 0.5) * 0.3, fact: -1 };
        this.men.push(d.man);
      }
      var m = d.man;
      if (m.stage >= 3) return;
      m.stage++; m.grow = 0;
      this.rolling = { m: m, t: 0 };
      if (GG.Sfx) { GG.Sfx.step('snow'); setTimeout(function () { if (GG.Sfx) GG.Sfx.step('snow'); }, 260); setTimeout(function () { if (GG.Sfx) GG.Sfx.step('snow'); }, 520); }
    },
    finish: function (m) {
      var S = GG.Save.data, n = (S.snowmen | 0);
      S.snowmen = n + 1;
      m.fact = n % FACTS.length;
      var pay = this.paid < 3 ? 10 : 0;
      if (pay) { this.paid++; S.sparkles += pay; }
      GG.Save.save();
      if (GG.Sfx && GG.Sfx.coin && pay) GG.Sfx.coin();
      GG.UI.toast((n === 0 ? 'Your first snowman!' : 'Snowman number ' + (n + 1) + '!') + (pay ? ' \u2726 ' + pay : '') + '\n' + FACTS[m.fact], 7000);
    },
    facts: function () { return FACTS.slice(); },

    /* ---------- snow angels (v1.38) ---------- */
    /* the round button offers ANGEL when she has stopped in deep, open snow
       and it is not snowing (then the button is the snowflake lens) */
    angelReady: function (P) {
      if (!P || this.making || GG.Time.snow || this.level < 0.45 || this._still < 0.35) return false;
      if (this.coverAt(P.x, P.y) < 0.75 || this.coverAt(P.x, P.y - 14) < 0.75) return false;
      var W = GG.World;
      if (W && (W.blocked(P.x - 26, P.y - 20, 6) || W.blocked(P.x + 26, P.y - 20, 6))) return false;
      for (var i = 0; i < this.angels.length; i++) {
        var a = this.angels[i];
        if (Math.abs(a.x - P.x) < 40 && Math.abs(a.y - (P.y - 18)) < 46) return false;
      }
      return true;
    },
    angelLabel: function () { return ['ANGEL', 'lie back']; },
    makeAngel: function (P) {
      if (!this.angelReady(P)) return false;
      GG.Input.clearTarget();
      P.dir = 'down'; P.angle = Math.PI / 2;
      var a = { x: P.x, y: P.y - 18, s: 0, melt: 0 };
      this.angels.push(a);
      if (this.angels.length > 8) this.angels.shift();
      this.making = { a: a, t: 0 };
      if (GG.Sfx) { GG.Sfx.step('snow'); setTimeout(function () { if (GG.Sfx) GG.Sfx.step('snow'); }, 600); setTimeout(function () { if (GG.Sfx) GG.Sfx.step('snow'); }, 1200); }
      return true;
    },
    stepAngels: function (dt) {
      var P = GG.Player;
      if (P && P.speed < 5) this._still += dt; else this._still = 0;
      var M = this.making;
      if (M) {
        M.t += dt;
        /* the arms and legs sweep out and back twice; the shape left behind
           is as wide as the widest sweep */
        M.a.s = Math.max(M.a.s, Math.abs(Math.sin(Math.min(1, M.t / ANGEL_T) * Math.PI * 1.5)));
        if (M.t >= ANGEL_T) {
          M.a.s = 1;
          this.making = null;
          /* she gets up and steps out of it, so it shows */
          var W = GG.World, steps = [[0, 30], [-34, 6], [34, 6], [0, 18]];
          for (var k = 0; P && W && k < steps.length; k++) {
            var nx = P.x + steps[k][0], ny = P.y + steps[k][1];
            if (!W.blocked(nx, ny, 8) && !W.isWater(nx, ny)) { P.x = nx; P.y = ny; break; }
          }
          this.angelDone();
        }
      }
      for (var i = this.angels.length - 1; i >= 0; i--) {
        var a = this.angels[i];
        if (this.level < 0.3) a.melt += dt / 30;
        if (a.melt >= 1) this.angels.splice(i, 1);
      }
    },
    angelDone: function () {
      var S = GG.Save.data, n = (S.angels | 0);
      S.angels = n + 1;
      var pay = this.paidA < 3 ? 5 : 0;
      if (pay) { this.paidA++; S.sparkles += pay; }
      GG.Save.save();
      if (GG.Sfx && GG.Sfx.coin && pay) GG.Sfx.coin();
      GG.UI.toast((n === 0 ? 'Your first snow angel!' : 'Snow angel number ' + (n + 1) + '!') + (pay ? ' \u2726 ' + pay : '') +
        '\n' + FACTS[(n + 3) % FACTS.length], 6500);
    },
    /* she lies in the one she is making: drawn under her, on the snow */
    drawAngels: function (c, cam, vw, vh) {
      var L = this.angels;
      if (!L.length) return;
      var fade = Math.min(1, this.level * 2);
      for (var i = 0; i < L.length; i++) {
        var a = L[i], x = a.x - cam.x, y = a.y - cam.y;
        if (x < -40 || y < -40 || x > vw + 40 || y > vh + 40) continue;
        var al = fade * (1 - a.melt), s = a.s;
        if (al <= 0.01) continue;
        var lo = Math.PI * 0.62, sw = Math.PI * 0.55 * s, leg = 5 + 8 * s;
        c.beginPath();
        /* the wings: a fan from each shoulder */
        c.moveTo(x - 6, y - 8); c.arc(x - 6, y - 8, 22, lo, lo + sw); c.closePath();
        c.moveTo(x + 6, y - 8); c.arc(x + 6, y - 8, 22, Math.PI - lo - sw, Math.PI - lo); c.closePath();
        /* the body and the skirt the legs sweep out */
        c.moveTo(x - 6.5, y - 9); c.lineTo(x + 6.5, y - 9); c.lineTo(x + leg, y + 19);
        c.quadraticCurveTo(x, y + 23, x - leg, y + 19); c.closePath();
        /* the head */
        c.moveTo(x + 7, y - 17); c.arc(x, y - 17, 7, 0, TAU);
        c.globalAlpha = al;
        c.fillStyle = 'rgba(150,170,208,0.42)'; c.fill();
        c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 1.2; c.stroke();
      }
      c.globalAlpha = 1;
    },

    drawDrifts: function (c, cam, vw, vh) {
      var L = this.list();
      if (!L.length) return;
      var a = clamp((this.level - DEEP) / 0.15, 0, 1);
      for (var i = 0; i < L.length; i++) {
        var d = L[i];
        if (d.man) continue;
        var sx = d.x - cam.x, sy = d.y - cam.y;
        if (sx < -40 || sy < -30 || sx > vw + 40 || sy > vh + 30) continue;
        c.globalAlpha = a;
        c.fillStyle = 'rgba(150,170,205,0.45)';
        c.beginPath(); c.ellipse(sx + 2, sy + 3, 22, 7, 0, 0, TAU); c.fill();
        c.fillStyle = '#f7faff';
        c.beginPath(); c.ellipse(sx, sy - 2, 20, 8.5, 0, Math.PI, TAU); c.ellipse(sx, sy - 2, 20, 4, 0, 0, Math.PI); c.fill();
        c.fillStyle = '#ffffff';
        c.beginPath(); c.ellipse(sx - 5, sy - 6, 9, 3.2, -0.15, 0, TAU); c.fill();
        /* a twinkle, so she can tell it from the snow round it */
        var ph = Math.sin(this._t * 2.4 + d.seed * 40);
        if (ph > 0.3) {
          var r = 1 + (ph - 0.3) * 3.2, tx = sx + 6, ty = sy - 9;
          c.globalAlpha = a * (0.5 + ph * 0.5);
          c.beginPath();
          c.moveTo(tx, ty - r); c.quadraticCurveTo(tx, ty, tx + r, ty); c.quadraticCurveTo(tx, ty, tx, ty + r);
          c.quadraticCurveTo(tx, ty, tx - r, ty); c.quadraticCurveTo(tx, ty, tx, ty - r); c.fill();
        }
      }
      c.globalAlpha = 1;
    },
    collect: function (out, cam) {
      var vw = GG.view.w, vh = GG.view.h;
      for (var i = 0; i < this.men.length; i++) {
        var m = this.men[i], d = m.d;
        if (d.x + 40 < cam.x || d.x - 40 > cam.x + vw || d.y + 20 < cam.y || d.y - 90 > cam.y + vh) continue;
        if (!m.entry) m.entry = { y: 0, snowman: m };
        m.entry.y = d.y; out.push(m.entry);
      }
    },
    drawEntry: function (c, e, cam) {
      var m = e.snowman, d = m.d, x = d.x - cam.x, y = d.y - cam.y;
      var melt = clamp(m.melt, 0, 1), k = 1 - melt * 0.55, sq = 1 - melt * 0.35;
      var radii = [13, 9.8, 7.2], cy = y;
      c.save();
      c.globalAlpha = 1 - melt * 0.6;
      /* its shadow */
      c.fillStyle = 'rgba(120,140,180,0.35)';
      c.beginPath(); c.ellipse(x + 3, y + 1, 16 * k, 5, 0, 0, TAU); c.fill();
      for (var s = 0; s < m.stage; s++) {
        var r = radii[s] * k * (s === m.stage - 1 && this.rolling && this.rolling.m === m ? (0.2 + 0.8 * m.grow) : 1);
        var ry = r * sq;
        var bx = x + (s === 2 ? m.tilt * 3 : 0);
        var by = cy - ry;
        c.fillStyle = '#c9d6ec';
        c.beginPath(); c.ellipse(bx + 0.8, by + 0.8, r, ry, 0, 0, TAU); c.fill();
        c.fillStyle = '#f9fbff';
        c.beginPath(); c.ellipse(bx - 0.6, by - 0.6, r * 0.94, ry * 0.94, 0, 0, TAU); c.fill();
        if (s < 2 && m.stage > s + 1) {
          /* pebble buttons */
          c.fillStyle = '#3b3a40';
          c.beginPath(); c.arc(bx, by - ry * 0.25, 1.3, 0, TAU); c.arc(bx, by + ry * 0.3, 1.3, 0, TAU); c.fill();
        }
        if (s === 1 && m.stage >= 2) {
          /* twig arms */
          c.strokeStyle = '#6b4a2b'; c.lineWidth = 1.4; c.lineCap = 'round';
          c.beginPath();
          c.moveTo(bx - r * 0.8, by - 1); c.lineTo(bx - r * 1.9, by - r * 0.9); c.moveTo(bx - r * 1.55, by - r * 0.62); c.lineTo(bx - r * 1.75, by - r * 1.2);
          c.moveTo(bx + r * 0.8, by - 1); c.lineTo(bx + r * 1.9, by - r * 0.7); c.moveTo(bx + r * 1.6, by - r * 0.55); c.lineTo(bx + r * 2.0, by - r * 0.95);
          c.stroke();
        }
        if (s === 2 && (!this.rolling || this.rolling.m !== m)) {
          /* a scarf, two pebble eyes and a pebble smile */
          c.fillStyle = m.scarf;
          c.beginPath(); c.ellipse(bx, by + ry * 0.92, r * 0.95, 2.2, 0, 0, TAU); c.fill();
          c.fillRect(bx + r * 0.35, by + ry * 0.92, 2.6, 7);
          c.fillStyle = '#2f2e34';
          c.beginPath();
          c.arc(bx - 2.4, by - 1.4, 1.1, 0, TAU); c.arc(bx + 2.4, by - 1.4, 1.1, 0, TAU);
          c.arc(bx - 2.2, by + 2.2, 0.6, 0, TAU); c.arc(bx, by + 2.9, 0.6, 0, TAU); c.arc(bx + 2.2, by + 2.2, 0.6, 0, TAU);
          c.fill();
        }
        cy = by - ry * 0.72;
      }
      c.restore();
    }
  };

  /* the chunk pictures are kept between frames: paint them again when the
     phone may have spoiled them (see GG.freshPictures) */
  if (GG.onFreshPictures) GG.onFreshPictures(function () { Sn._cache.forEach(function (E) { E.q = -1; E.img = null; }); });
})(window.GG = window.GG || {});
