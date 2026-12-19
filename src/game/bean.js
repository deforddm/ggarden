/* Guin's Garden - v1.74: The bean jar.

   Near the house there is a little plant stand with a clear jar on it. She
   slides a pinto bean between a damp paper towel and the glass and keeps
   the paper wet, one day at a time. Night by night the bean swells, its
   root comes out and grows, root hairs and side roots appear, a hooked stem
   lifts the bean itself up, and its seed leaves and first true leaves open.
   Each day she reads the root's length off the ruler. Once the root is long
   enough she can turn the jar on its side, and see the root bend to grow
   down again. When the first leaves are open she plants it out.

   Every fact was checked (December 2026):
   - University of Minnesota open textbook (Horticulture), "Introduction to
     Seed Germination": "Germination begins with activation by water uptake.
     We call this imbibition"; seeds hold stored energy as proteins and
     carbohydrates; the pinto bean "exhibits epigeal germination" (its
     cotyledonary node rises above the ground), while the pea is hypogeal.
   - Ohio State, HCS 300 "Seedling development": the radicle "is usually the
     first part of the embryo to emerge"; in epigeal seedlings "the
     hypocotyl extends, carrying the cotyledons above ground" and "the apex
     of the emergent structure is bent over in a hook as long as it is below
     ground"; lateral roots arise from the tap root.
   - University of Nebraska-Lincoln PASSEL, "From Seed to Seed: A Pictorial
     Story Showing How a Bean Plant Grows" (glossary): a cotyledon "stores
     energy for the developing embryonic plant"; root hairs "aid in
     absorption of water and minerals"; the epicotyl is "the region above
     the cotyledons and below the first true leaves".
   - Science Buddies, "How Do Roots Grow When Gravity Changes?": the root is
     "the first part of the seedling to come out of the seed"; gravitropism
     is growth in response to gravity, roots growing downward; gravity is
     sensed in the root tip by statocytes, whose statoliths "sink to the
     bottom of the cells"; seeds are grown on moist blotting paper in a
     container that is then turned, "effectively altering the direction of
     gravity".
   - Bayer, "Which way do roots grow?" (Making Science Make Sense): a bean in
     a jar; "turn the jar so the roots point upward", and "the roots began
     growing downward again".
   - Scientific American, The Artful Amoeba blog, "Roots Down, Shoots Up":
     plants sense gravity "the way a snow globe does", with statoliths that
     are "food storage vessels called amyloplasts" in the root cap; when the
     plant tips they slide to the new bottom of the cell, and roots then
     bend downward and shoots upward.
   - Wikipedia, "The Power of Movement in Plants": published 6 November
     1880, by Charles Darwin with his son Francis; chapter 11, "Localised
     Sensitiveness to Gravitation"; and the book's own contents (Project
     Gutenberg): "The tip of the radicle acts like a brain".
   - Live Science, "Plants Grow Differently in Zero Gravity": University of
     Florida scientists (Anna-Lisa Paul and Robert Ferl) grew Arabidopsis
     seedlings on the International Space Station; "light acts as a primary
     determinant in root-growth patterns" there (BMC Plant Biology, December
     2012).

   Sparkles: 1 the first time each stage is seen (and the bent root), 2 for
   each bean grown and planted out, and 1 for the day's reading, once a game
   day. Saved: Save.data.bean = { got, grown, days, day, cur: { start, wet:
   [days watered], turnAt, log }, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the water bear hunt (255 garden frames) */
  var WAIT = 285;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_STAGE = 1, PAY_GROWN = 2, PAY_DAY = 1;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };
  var CM = 28;                         // pixels to a centimetre on the card
  var ROOT_CM = [0, 0, 1, 2.5, 4, 5.5, 7];
  var STAGES = [
    { id: 'planted', name: 'Planted', say: 'A dry pinto bean, snug between the damp paper towel and the glass.' },
    { id: 'swollen', name: 'Swollen', say: 'The bean has taken in water overnight. It is bigger, and its coat is wrinkly. Scientists call this imbibition, and it is how a seed wakes up.' },
    { id: 'root', name: 'First root', say: 'A root has come out! The root is always the first part of a new plant to come out of the seed.' },
    { id: 'hairs', name: 'Root hairs', say: 'The root is longer, and fuzzy near its tip with tiny root hairs that soak up water.' },
    { id: 'hook', name: 'The hook', say: 'Side roots are branching off, and a pale stem has come out of the bean, bent over like a hook.' },
    { id: 'lifted', name: 'Seed leaves', say: 'The stem has straightened up and lifted the bean itself into the air. Its two halves are the seed leaves, holding the bean\u2019s store of food.' },
    { id: 'leaves', name: 'First leaves', say: 'The seed leaves have opened, and the bean\u2019s first true leaves are unfolding between them. It is ready to plant out!' }
  ];
  var LAST = STAGES.length - 1;

  GG.BEAN_FACTS = [
    'A seed holds a tiny plant and a store of food to start it off. It begins to grow when it takes in water. Scientists call this imbibition.',
    'The root is always the first part of a new plant to come out of the seed.',
    'In a pinto bean, the stem pulls the bean itself up above the ground. Its two halves are the seed leaves. A pea keeps its seed leaves under the ground.',
    'Roots grow down and shoots grow up, even if you turn the jar on its side. Cells in the root tip feel which way is down a little like a snow globe: tiny grains of stored food settle at the bottom of each cell.',
    'In 1880 Charles Darwin and his son Francis wrote a whole book about how plants move, The Power of Movement in Plants. One part says that the tip of a root acts like a brain.',
    'In 2012 scientists from the University of Florida grew little plants on the International Space Station, where there is no up or down. Their roots still grew away from the light.',
    'You can try it with a grown-up: keep a bean damp in a clear container until its root grows, then turn the container on its side, and watch the root bend to grow down again.'
  ];
  GG.BEAN_STAGES = STAGES;

  function hz(i, j, s) { return GG.hash2(i, j, s); }
  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }

  /* ------------------------------------------------------------------
     the bean and its roots, drawn in the jar
     ------------------------------------------------------------------ */
  function drawBeanSeed(c, x, y, k, wrinkly) {
    c.save(); c.translate(x, y); c.scale(k, k);
    c.fillStyle = '#e8c8a8';
    c.beginPath(); c.moveTo(-15, -2); c.bezierCurveTo(-15, -12, 10, -14, 15, -4); c.bezierCurveTo(19, 4, 10, 11, 0, 9); c.bezierCurveTo(-4, 8, -3, 3, -8, 6); c.bezierCurveTo(-14, 8, -16, 3, -15, -2); c.fill();
    c.fillStyle = '#a0603e';
    var sp = [[-9, -4, 3, 2], [-2, -7, 2.5, 1.6], [6, -6, 3, 1.8], [10, 1, 2.2, 1.6], [2, 3, 3, 1.8], [-6, 2, 2, 1.4]];
    for (var i = 0; i < sp.length; i++) ell(c, sp[i][0], sp[i][1], sp[i][2], sp[i][3], i);
    c.fillStyle = '#7a4a30'; ell(c, -2, 6.5, 3, 1.2);   // where the root comes out
    if (wrinkly) {
      c.strokeStyle = 'rgba(120,80,50,0.45)'; c.lineWidth = 0.8;
      c.beginPath(); c.moveTo(-11, -6); c.quadraticCurveTo(-4, -9, 2, -6); c.moveTo(-8, 0); c.quadraticCurveTo(0, -3, 9, -1); c.stroke();
    }
    c.restore();
  }
  /* a root from (x, y) as a list of points: straight along (dx, dy) for a
     cm, then (when turned) bending round to point down */
  function rootPath(x, y, dx, dy, a, b) {
    var pts = [[x, y]], i, L = a * CM;
    for (i = 1; i <= 8; i++) pts.push([x + dx * L * i / 8, y + dy * L * i / 8]);
    if (b > 0) {
      var px = x + dx * L, py = y + dy * L, ang = Math.atan2(dy, dx), want = Math.PI / 2, n = 16, step = b * CM / n;
      for (i = 1; i <= n; i++) {
        var turn = Math.min(1, i / (n * 0.45));
        var aa = ang + (want - ang) * turn;
        px += Math.cos(aa) * step; py += Math.sin(aa) * step;
        pts.push([px, py]);
      }
    }
    return pts;
  }
  function strokePts(c, pts) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.stroke(); }
  function drawRoot(c, pts, s, seed) {
    var i, tip = pts[pts.length - 1];
    c.lineCap = 'round'; c.lineJoin = 'round';
    /* side roots off the older part */
    if (s >= 4) {
      c.strokeStyle = 'rgba(176,150,100,0.75)'; c.lineWidth = 1.6;
      for (i = 2; i < Math.min(pts.length - 4, 12); i += 2) {
        var p = pts[i], q = pts[i + 1], ang = Math.atan2(q[1] - p[1], q[0] - p[0]), side = i % 4 ? 1 : -1, len = 10 + hz(seed, i, 7611) * 14;
        /* side roots spread out and droop: none sets off straight up */
        if (Math.sin(ang + side * 1.1) < -0.2) side = -side;
        c.beginPath(); c.moveTo(p[0], p[1]);
        c.quadraticCurveTo(p[0] + Math.cos(ang + side * 1.1) * len * 0.6, p[1] + Math.sin(ang + side * 1.1) * len * 0.6, p[0] + Math.cos(ang + side * 0.8) * len + Math.cos(ang) * 4, p[1] + Math.sin(ang + side * 0.8) * len + Math.sin(ang) * 4 + len * 0.3);
        c.stroke();
      }
    }
    c.strokeStyle = 'rgba(160,130,80,0.6)'; c.lineWidth = 5.6; strokePts(c, pts);
    c.strokeStyle = '#f7f0dc'; c.lineWidth = 3.6; strokePts(c, pts);
    /* root hairs: a fuzz a little behind the tip */
    if (s >= 3) {
      c.strokeStyle = 'rgba(250,248,240,0.9)'; c.lineWidth = 0.7;
      c.beginPath();
      for (i = Math.max(1, pts.length - 9); i < pts.length - 2; i++) {
        var a0 = pts[i], a1 = pts[i + 1], an = Math.atan2(a1[1] - a0[1], a1[0] - a0[0]);
        for (var k = 0; k < 4; k++) {
          var sd = k % 2 ? 1 : -1, l = 4 + hz(seed, i * 4 + k, 7612) * 4, t = k / 4;
          var bx = a0[0] + (a1[0] - a0[0]) * t, by = a0[1] + (a1[1] - a0[1]) * t;
          c.moveTo(bx, by); c.lineTo(bx + Math.cos(an + sd * 1.4) * l, by + Math.sin(an + sd * 1.4) * l);
        }
      }
      c.stroke();
    }
    c.fillStyle = '#e8dcc0'; ell(c, tip[0], tip[1], 2.6, 2.6);
  }
  function drawLeaf(c, x, y, a, L, W, col) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = col;
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(L * 0.3, -W, L * 0.8, -W * 0.8, L, 0); c.bezierCurveTo(L * 0.8, W * 0.8, L * 0.3, W, 0, 0); c.fill();
    c.strokeStyle = 'rgba(40,90,30,0.5)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(1, 0); c.lineTo(L * 0.9, 0); c.stroke();
    c.restore();
  }
  /* the stem from the bean's root end, up (screen up when turned) */
  function drawShoot(c, x, y, s, upx, upy, turned, most) {
    var ang = Math.atan2(upy, upx);
    c.lineCap = 'round';
    if (s === 4) {
      /* the hook: an arch, still bent over */
      var hx = x + Math.cos(ang) * 34, hy = y + Math.sin(ang) * 34;
      var hook = function () { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(hx + Math.cos(ang + 1.2) * 12, hy + Math.sin(ang + 1.2) * 12, hx + Math.cos(ang + 2.4) * 14, hy + Math.sin(ang + 2.4) * 14); c.stroke(); };
      c.strokeStyle = 'rgba(120,140,70,0.55)'; c.lineWidth = 6.4; hook();
      c.strokeStyle = '#d6e29c'; c.lineWidth = 4.4; hook();
      return null;
    }
    /* straight up (or bending up, when the jar is on its side) */
    var pts = [[x, y]], px = x, py = y, n = 14, step = Math.min(s >= 6 ? 96 : 78, most || 999) / n;
    for (var i = 1; i <= n; i++) {
      var aa = turned ? ang + (-Math.PI / 2 - ang) * Math.min(1, i / (n * 0.5)) : ang;
      px += Math.cos(aa) * step; py += Math.sin(aa) * step;
      pts.push([px, py]);
    }
    c.strokeStyle = '#a8c870'; c.lineWidth = 4.6; strokePts(c, pts);
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.2; strokePts(c, pts);
    var top = pts[pts.length - 1];
    /* the two halves of the bean: the seed leaves */
    var open = s >= 6 ? 1 : 0.25;
    c.fillStyle = '#c8c060';
    c.save(); c.translate(top[0], top[1]);
    c.save(); c.rotate(-0.6 - open * 0.7); ell(c, 9, 0, 11, 6.5); c.restore();
    c.save(); c.rotate(Math.PI + 0.6 + open * 0.7); ell(c, 9, 0, 11, 6.5); c.restore();
    c.restore();
    if (s >= 6) {
      drawLeaf(c, top[0], top[1] - 2, -Math.PI / 2 - 0.5, 34, 13, '#5aa83c');
      drawLeaf(c, top[0], top[1] - 2, -Math.PI / 2 + 0.5, 34, 13, '#62b244');
    }
    return top;
  }

  /* ------------------------------------------------------------------ */
  var BN = GG.Bean = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, bean: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    ROOT_CM: ROOT_CM,
    data: function () {
      var d = GG.Save.data;
      if (!d.bean || typeof d.bean !== 'object') d.bean = {};
      var s = d.bean;
      if (!s.got || typeof s.got !== 'object') s.got = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.grown >= 0)) s.grown = 0;
      if (s.cur && (typeof s.cur !== 'object' || !Array.isArray(s.cur.wet))) s.cur = null;
      if (s.cur && !Array.isArray(s.cur.log)) s.cur.log = [];
      return s;
    },
    peek: function () { var s = GG.Save.data.bean; return s && typeof s === 'object' ? s : null; },
    /* how far the bean has grown: one stage for each day the paper was wet
       before today (the bean grows in the night after she wets it) */
    stageOf: function (C) {
      if (!C) return -1;
      var n = 0, td = day();
      for (var i = 0; i < C.wet.length; i++) if (C.wet[i] < td) n++;
      return Math.min(LAST, n);
    },
    wetToday: function (C) { return !!C && C.wet.indexOf(day()) >= 0; },
    readToday: function (C) { return !!C && C.log.length > 0 && C.log[C.log.length - 1][0] === day(); },
    canTurn: function (C) { return !!C && C.turnAt < 0 && this.stageOf(C) >= 3 && this.stageOf(C) < LAST; },
    /* what the stand is waiting for */
    busy: function () {
      var C = this.peek() && this.peek().cur;
      if (!C) return true;
      return !this.wetToday(C) || (this.stageOf(C) >= 2 && !this.readToday(C)) || this.stageOf(C) === LAST;
    },

    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(8);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(8); return this._spot; }
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i, others = [];
      var add = function (o, r) { if (o) others.push([o.x, o.y, r]); };
      add(GG.SnowDepth && GG.SnowDepth.where ? GG.SnowDepth.where() : null, 320);
      add(GG.Shadow && GG.Shadow.where ? GG.Shadow.where() : null, 320);
      add(GG.SeedTower && GG.SeedTower.where ? GG.SeedTower.where() : null, 320);
      add(GG.WinterPlans && GG.WinterPlans.where ? GG.WinterPlans.where() : null, 320);
      add(GG.TrailCam && GG.TrailCam.where ? GG.TrailCam.where() : null, 320);
      add(GG.Clouds && GG.Clouds.spot ? GG.Clouds.spot() : null, 360);
      add(GG.Galls && GG.Galls.spot ? GG.Galls.spot() : null, 320);
      add(GG.Lichens && GG.Lichens.spot ? GG.Lichens.spot() : null, 260);
      add(GG.Pellets && GG.Pellets.spot ? GG.Pellets.spot() : null, 260);
      olds.forEach(function (o) { add(o, 320); });
      if (W.BIRDTOWN) add({ x: W.BIRDTOWN.cx, y: W.BIRDTOWN.cy }, 480);
      add(W.DOOR, 300);
      var holes = GG.UnderSnow && GG.UnderSnow.holes ? GG.UnderSnow.holes() : [];
      for (i = 0; i < holes.length; i++) add(holes[i], 220);
      var BS = 80, bins = GG.houseBins(W), NF = GG.houseSolid(W), SPOTS = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1, bed: 1, noticeboard: 1, sign: 1, nestBox: 1, feederPole: 1, birdBath: 1 };
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 360, 1100), found = null, under = null, RB = GG.ringBioKnown(W), bk;
      for (var k = span[0]; k < span[1] && !found; k++) {
        var x = H.x + cand[k][1], y = H.y + cand[k][2];
        if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) continue;
        if (RB && (bk = RB[k]) !== undefined && bk !== 'garden' && bk !== 'meadow' && bk !== 'orchard') continue;
        if (NF.inside(x - 24, x + 24, y - 16, y + 14)) continue;
        var bad = false;
        for (i = 0; i < others.length && !bad; i++) {
          var ox = others[i][0] - x, oy = others[i][1] - y;
          if (ox * ox + oy * oy < others[i][2] * others[i][2]) bad = true;
        }
        for (i = 0; i < S.length && !bad; i++) {
          var sl = S[i];
          if (x > sl.cx - sl.mw / 2 - 80 && x < sl.cx + sl.mw / 2 + 80 && y > sl.by - sl.mh - 130 && y < sl.by + 80) bad = true;
        }
        if (bad) continue;
        var bm = GG.ringBiome(W, k);
        if (bm !== 'garden' && bm !== 'meadow' && bm !== 'orchard') continue;
        var un = [];
        var gx0 = Math.floor((x - 140) / BS), gx1 = Math.floor((x + 140) / BS), gy0 = Math.floor((y - 140) / BS), gy1 = Math.floor((y + 140) / BS);
        for (var gx = gx0; gx <= gx1 && !bad; gx++) {
          for (var gy = gy0; gy <= gy1 && !bad; gy++) {
            var near = bins.get((gx + 512) * 4096 + (gy + 512));
            if (!near) continue;
            for (i = 0; i < near.length; i++) {
              var q = near[i];
              if (SPOTS[q.type] && (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y) < 140 * 140) { bad = true; break; }
              if (q.x > x - 24 && q.x < x + 24 && q.y > y - 16 && q.y < y + 14) { if (!UNDER[q.type]) { bad = true; break; } un.push(q); continue; }
              /* nothing tall in front to hide it */
              if (!LOWOK[q.type] && q.x > x - 40 && q.x < x + 40 && q.y > y - 56 && q.y < y + 80) { bad = true; break; }
            }
          }
        }
        if (bad) continue;
        if (W.isWater(x, y) || W.isWater(x, y + 30) || W.blocked(x, y, 16) || W.blocked(x, y + 30, 12)) continue;
        var E = W.pond, wet = false;
        if (E) { var ex = (x - E.cx) / (E.rx + 160), ey = (y + 30 - E.cy) / (E.ry + 160); if (ex * ex + ey * ey < 1) continue; }
        for (i = 0; i < 12 && !wet; i++) { var a2 = i * TAU / 12; if (W.isWater(x + Math.cos(a2) * 110, y + 30 + Math.sin(a2) * 80)) wet = true; }
        if (wet) continue;
        found = { x: x, y: y }; under = un;
      }
      this._spotProps = W.props; this._spotKey = key;
      this._spot = found || { x: H.x + 700, y: H.y + 300 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(8);
      this._fallback = !found;
      this._under = under && under.length ? new Set(under) : null;
      return this._spot;
    },
    near: function (P) {
      var s = this.spot();
      if (!s) return null;
      var dx = P.x - s.x, dy = (P.y - (s.y + 14)) * 1.2;
      return dx * dx + dy * dy < REACH * REACH ? s : null;
    },
    at: function (x, y) {
      var s = this.spot();
      return s && x > s.x - 26 && x < s.x + 26 && y > s.y - 64 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['BEAN', 'jar']; },
    promptOf: function () {
      var D = this.peek(), C = D && D.cur;
      if (!C) return 'Tap to plant a bean in the jar';
      if (this.stageOf(C) === LAST) return 'Tap to plant your bean out';
      if (!this.wetToday(C)) return 'Tap to look at your bean';
      return 'Tap to look at your bean jar';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.days > 0 || D.cur || D.grown)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Near the house there is a little plant stand with a jar on it. Plant a bean, and watch it grow a little more every day!', 6000);
    },

    /* ---------- in the world ---------- */
    collect: function (list, cam) {
      var s = this.spot();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 60 || s.x > cam.x + vw + 60 || s.y < cam.y - 10 || s.y > cam.y + vh + 80) return;
      this._entry.y = s.y;
      var U = this._under;
      if (U && U.size) {
        var j = 0;
        for (var i = 0; i < list.length; i++) { var e = list[i]; if (!(e.p && U.has(e.p))) list[j++] = e; }
        list.length = j;
      }
      list.push(this._entry);
    },
    /* a little wooden plant stand with a jar, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 24, OY = 62;
      cv.width = 48 * S; cv.height = 68 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 20, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-17, -24, 4, 26); c.fillRect(13, -24, 4, 26);
        c.fillStyle = '#9c7448'; c.fillRect(-15, -8, 30, 3);
        c.fillStyle = '#a87c50'; c.fillRect(-20, -28, 40, 6);
        c.fillStyle = '#c49a68'; c.fillRect(-20, -28, 40, 2);
        /* the jar, its paper towel and a sprout */
        c.fillStyle = 'rgba(190,222,240,0.8)'; c.fillRect(-9, -52, 18, 24);
        c.fillStyle = '#f4f2ea'; c.fillRect(-7, -48, 14, 19);
        c.fillStyle = '#e8c8a8'; ell(c, -1, -42, 4, 2.6);
        c.strokeStyle = '#f6f0e0'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-2, -40); c.lineTo(-1, -31); c.stroke();
        c.strokeStyle = '#7ab84a'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(0, -44); c.lineTo(0, -58); c.stroke();
        c.fillStyle = '#5aa83c'; ell(c, -3, -59, 3.4, 1.8, -0.5); ell(c, 3, -59, 3.4, 1.8, 0.5);
        c.fillStyle = '#d0c0a0'; c.fillRect(-10, -54, 20, 3);
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 24, y - 62, 48, 68);
      if (this.busy()) {
        var t = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x + 12, sy = y - 48;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      var D = this.data();
      this.open_ = true;
      this.fit();
      this.v = { t0: Date.now(), wrong: {}, said: null };
      this.render();
      GG.UI.open('screen-bean');
      var body = document.querySelector('#screen-bean .body');
      if (body) body.scrollTop = 0;
      this.loop();
      void D;
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('bn-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('bn-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), hh = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
      this._dpr = dpr;
    },
    loop: function () {
      var self = this;
      if (!window.requestAnimationFrame || this._raf) return;
      var step = function () {
        self._raf = 0;
        if (!self.open_) return;
        self.draw();
        self._raf = window.requestAnimationFrame(step);
      };
      this._raf = window.requestAnimationFrame(step);
    },

    /* ---------- what she does ---------- */
    plant: function () {
      var D = this.data();
      if (D.cur) return;
      D.cur = { start: day(), wet: [day()], turnAt: -1, log: [] };
      if (GG.Sfx.click) GG.Sfx.click();
      GG.Save.save();
      this.v.said = 'You slid a pinto bean between the damp paper towel and the glass. Come back tomorrow to see what has happened, and wet the paper again each day.';
      this.render(true);
    },
    water: function () {
      var D = this.data(), C = D.cur;
      if (!C || this.wetToday(C)) return;
      C.wet.push(day());
      if (C.wet.length > 40) C.wet.splice(0, C.wet.length - 40);
      if (GG.Sfx.click) GG.Sfx.click();
      GG.Save.save();
      this.v.said = 'You dripped water on the paper towel, so it stays damp tonight.' + (this.stageOf(C) >= 2 && !this.readToday(C) ? ' Now read the root on the ruler.' : '');
      this.render(true);
    },
    /* the three lengths to pick from, the right one among them */
    choices: function () {
      var C = this.data().cur, s = this.stageOf(C), r = ROOT_CM[s], out = [r - 1, r, r + 1];
      if (out[0] <= 0) out = [r, r + 1, r + 2];
      var k = Math.floor(hz(C.start, day(), 7621) * 3);
      for (var i = 0; i < k; i++) out.push(out.shift());
      return out;
    },
    pickLen: function (cm) {
      var v = this.v, D = this.data(), C = D.cur, s = this.stageOf(C);
      if (!v || !C || s < 2 || C.turnAt >= 0 || this.readToday(C)) return;
      if (cm !== ROOT_CM[s]) {
        v.wrong[cm] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. Put your eye level with the ruler, start at the top of the root where it leaves the bean, and count the centimetres down to its tip.');
        this.renderButtons();
        return;
      }
      C.log.push([day(), cm]);
      this.payDay('Yes! The root is ' + cm + ' cm long.');
    },
    /* after the jar is turned, she looks and notes which way the root grows */
    lookTurned: function () {
      var v = this.v, D = this.data(), C = D.cur, s = this.stageOf(C);
      if (!v || !C || C.turnAt < 0 || this.readToday(C)) return;
      var bent = s > C.turnAt, msg;
      C.log.push([day(), bent ? 'bent' : 'turned']);
      if (bent) {
        msg = 'Look! Since you turned the jar, the root tip has bent round to grow down again.' + (s >= 5 ? ' And the stem has bent to grow up.' : '') + ' Cells in the tip feel which way gravity pulls.';
        if (!D.got.bend) { D.got.bend = 1; GG.Save.data.sparkles += PAY_STAGE; msg += ' Your first bent root! \u2726 +' + PAY_STAGE; if (GG.Sfx.coin) GG.Sfx.coin(); }
      } else msg = 'The root is pointing sideways now. Come back tomorrow to see which way it grows.';
      this.payDay(msg);
    },
    payDay: function (msg) {
      var D = this.data();
      if (D.day !== day()) {
        D.day = day(); D.days++;
        GG.Save.data.sparkles += PAY_DAY;
        msg += ' \u2726 +' + PAY_DAY + ' for today\u2019s reading.';
      }
      if (GG.Sfx.coin && msg.indexOf('\u2726') >= 0) GG.Sfx.coin(); else if (GG.Sfx.click) GG.Sfx.click();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      this.v.said = msg; this.v.wrong = {};
      this.render(true);
    },
    turn: function () {
      var D = this.data(), C = D.cur;
      if (!C || !this.canTurn(C)) return;
      C.turnAt = this.stageOf(C);
      if (GG.Sfx.click) GG.Sfx.click();
      GG.Save.save();
      this.v.said = 'You turned the jar on its side, so the root points sideways. Which way will it grow now? Come back tomorrow and look.';
      this.render(true);
    },
    plantOut: function () {
      var D = this.data(), C = D.cur;
      if (!C || this.stageOf(C) !== LAST) return;
      D.cur = null; D.grown++;
      GG.Save.data.sparkles += PAY_GROWN;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      this.v.said = 'You planted your bean out in the garden, root, seed leaves and all. \u2726 +' + PAY_GROWN + ' The jar is ready for a new bean.';
      this.render(true);
    },
    /* the first time each stage is seen */
    noteStage: function () {
      var D = this.data(), C = D.cur, s = this.stageOf(C);
      if (!C || s < 1 || D.got[STAGES[s].id]) return '';
      D.got[STAGES[s].id] = 1;
      GG.Save.data.sparkles += PAY_STAGE;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      return ' The first time you have seen this! \u2726 +' + PAY_STAGE;
    },
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data(), C = D.cur, s = this.stageOf(C);
      var first = this.noteStage();
      if (keepSay && v.said) this.say(v.said);
      else {
        if (!C) this.say('Plant a bean in the jar: slide it between a damp paper towel and the glass, so you can watch it grow day by day.');
        else {
          var gap = C.wet.length && C.wet[C.wet.length - 1] < day() - 1 && !this.wetToday(C);
          var line = (s === 0 && C.start === day() ? 'Your bean is planted. Come back tomorrow.' : 'Day ' + (day() - C.start + 1) + ' of your bean. ' + STAGES[s].say) + first;
          if (gap) line = 'The paper towel dried out while you were away, so the bean waited for you. ' + line;
          if (C.turnAt >= 0 && s > C.turnAt) line += ' The jar is on its side, and the root has bent to grow down.';
          if (!this.wetToday(C) && s < LAST) line += ' Wet the paper towel for tonight.';
          this.say(line);
        }
      }
      this.renderButtons();
      var note = GG.$('bn-note');
      if (note) {
        var seen = STAGES.filter(function (st, i) { return i > 0 && D.got[st.id]; }).length;
        note.textContent = 'Stages seen: ' + seen + ' of ' + LAST + (D.grown ? ' \u00b7 beans grown: ' + D.grown : '') + (D.days ? ' \u00b7 days of readings: ' + D.days : '') + '.';
      }
      var lg = GG.$('bn-log');
      if (lg) {
        while (lg.firstChild) lg.removeChild(lg.firstChild);
        var L = C ? C.log : [];
        L.slice().reverse().forEach(function (e) {
          lg.appendChild(GG.el('li', '', 'Day ' + (e[0] - C.start + 1) + ': ' + (typeof e[1] === 'number' ? 'root ' + e[1] + ' cm' : (e[1] === 'bent' ? 'the root bent to grow down' : 'the jar turned on its side'))));
        });
        lg.classList.toggle('hidden', !L.length);
        var lh = GG.$('bn-loghead'); if (lh) lh.classList.toggle('hidden', !L.length);
      }
      var fl = GG.$('bn-facts');
      if (fl && !fl.children.length) GG.BEAN_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
      this.draw();
    },
    renderButtons: function () {
      var v = this.v, self = this, D = this.data(), C = D.cur, s = this.stageOf(C), $ = GG.$;
      var pick = $('bn-pick'), acts = $('bn-acts');
      [pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      var measuring = !!C && s >= 2 && C.turnAt < 0 && !this.readToday(C) && this.wetToday(C);
      if (pick) {
        pick.classList.toggle('hidden', !measuring);
        if (measuring) this.choices().forEach(function (cm) {
          var b = GG.el('button', 'btn' + (v.wrong[cm] ? ' wrong' : ''), cm + ' cm');
          if (v.wrong[cm]) b.disabled = true;
          b.addEventListener('click', function () { self.pickLen(cm); });
          pick.appendChild(b);
        });
      }
      if (acts) {
        var add = function (label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); acts.appendChild(b); };
        if (!C) add('Plant a bean in the jar', 'primary', function () { self.plant(); });
        else if (s === LAST) add('Plant it out in the garden', 'primary', function () { self.plantOut(); });
        else if (!this.wetToday(C)) add('Wet the paper towel', 'primary', function () { self.water(); });
        else if (C.turnAt >= 0 && !this.readToday(C)) add('Look at the root', 'primary', function () { self.lookTurned(); });
        if (C && this.canTurn(C) && this.wetToday(C) && this.readToday(C)) add('Turn the jar on its side', '', function () { self.turn(); });
        if (!acts.children.length) add('Back to the garden', 'primary', function () { GG.UI.close('screen-bean'); self.close(); });
      }
    },
    draw: function () {
      var v = this.v, cv = GG.$('bn-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, D = this.data(), C = D.cur, s = this.stageOf(C);
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* a sunny windowsill */
      var g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, '#d8ecf6'); g.addColorStop(1, '#f2f0e4');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#e8dcc4'; c.fillRect(0, CH - 26, CW, 26);
      c.fillStyle = 'rgba(0,0,0,0.06)'; c.fillRect(0, CH - 26, CW, 3);
      var t = (Date.now() - v.t0) / 1000;
      var turned = !!C && C.turnAt >= 0;
      /* the jar */
      c.save();
      /* an open jar standing on the sill; on its side it is wider than tall */
      var JX = 300, JW = 150, JH = 280;
      if (turned) { JW = 300; JH = 290; }
      var JY = CH - 26 - JH / 2;
      c.fillStyle = 'rgba(200,228,242,0.55)'; c.fillRect(JX - JW / 2, JY - JH / 2, JW, JH);
      /* the paper towel inside, damp or dry */
      var damp = !!C && (this.wetToday(C) || s >= STAGES.length - 1);
      c.fillStyle = damp ? '#e6ece8' : '#f8f6ee';
      if (turned) c.fillRect(JX - JW / 2 + 10, JY - JH / 2 + 8, JW - 20, JH - 16);
      else c.fillRect(JX - JW / 2 + 8, JY - JH / 2 + 12, JW - 16, JH - 20);
      c.strokeStyle = 'rgba(110,150,170,0.7)'; c.lineWidth = 3;
      c.strokeRect(JX - JW / 2, JY - JH / 2, JW, JH);
      /* the open mouth of the jar, with its thicker glass lip (the left side when turned) */
      c.strokeStyle = 'rgba(150,190,210,0.95)'; c.lineWidth = 6;
      c.beginPath();
      if (turned) { c.moveTo(JX - JW / 2, JY - JH / 2 - 3); c.lineTo(JX - JW / 2, JY + JH / 2 + 3); }
      else { c.moveTo(JX - JW / 2 - 3, JY - JH / 2); c.lineTo(JX + JW / 2 + 3, JY - JH / 2); }
      c.stroke();
      if (!C) {
        c.fillStyle = '#4a4a44'; c.font = 'bold 16px Nunito, sans-serif'; c.textAlign = 'center';
        c.fillText('An empty jar with a damp paper towel', CW / 2, 30);
        drawBeanSeed(c, 500, CH - 40, 1.2, false);
        c.restore();
        return;
      }
      /* the bean, held between the paper and the glass; when the jar is on
         its side, everything in it is turned with it (jar down = screen right) */
      var rot = turned ? function (x, y) { return [y, -x]; } : function (x, y) { return [x, y]; };
      var k = s >= 1 ? 1.25 : 1;
      var B = turned ? [JX - JW / 2 + 74, JY - JH / 2 + 124] : [JX - 10, JY - JH / 2 + 62];
      var hO = rot(-2 * k, 7 * k), Hx = B[0] + hO[0], Hy = B[1] + hO[1];
      var dn = rot(0, 1), up = rot(0, -1), sd = s >= 5 ? [0, 0] : rot(12, 0);
      var a = turned ? ROOT_CM[Math.min(s, C.turnAt)] : ROOT_CM[s], b = turned ? ROOT_CM[s] - ROOT_CM[Math.min(s, C.turnAt)] : 0;
      if (s >= 2) drawRoot(c, rootPath(Hx, Hy, dn[0], dn[1], a, b), s, C.start);
      if (s <= 4) {
        c.save(); c.translate(B[0], B[1]); if (turned) c.rotate(-Math.PI / 2);
        drawBeanSeed(c, 0, 0, k, s >= 1);
        c.restore();
      }
      if (s >= 4) drawShoot(c, Hx + sd[0], Hy + sd[1], s, up[0], up[1], turned && s > C.turnAt, turned ? Hy + sd[1] - (JY - JH / 2) - 30 : 0);
      /* the ruler, beside the root while the jar stands up */
      if (!turned && s >= 2) {
        var rx = Hx + 46, ry = Hy;
        c.fillStyle = 'rgba(250,236,170,0.95)'; c.fillRect(rx, ry - 6, 26, 7 * CM + 12);
        c.strokeStyle = '#6a5a30'; c.lineWidth = 1; c.fillStyle = '#4a4024'; c.font = 'bold 10px Nunito, sans-serif'; c.textAlign = 'left';
        for (var m = 0; m <= 14; m++) {
          var yy = ry + m * CM / 2, L = m % 2 ? 6 : 12;
          c.beginPath(); c.moveTo(rx, yy); c.lineTo(rx + L, yy); c.stroke();
          if (!(m % 2)) c.fillText(String(m / 2), rx + 14, yy + 4);
        }
        c.fillText('cm', rx + 2, ry - 10);
        /* a dotted guide from the root's start to the ruler */
        c.strokeStyle = 'rgba(120,100,60,0.5)'; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(Hx, ry); c.lineTo(rx, ry); c.stroke(); c.setLineDash([]);
      }
      /* a drip of water, just after she wet it */
      if (damp && t < 2) {
        c.fillStyle = 'rgba(120,180,230,' + (0.8 * (1 - t / 2)).toFixed(2) + ')';
        for (var i = 0; i < 3; i++) ell(c, JX - 30 + i * 30, JY - JH / 2 + 10 + ((t * 120 + i * 30) % 80), 3, 4.5);
      }
      c.fillStyle = '#4a4a44'; c.font = 'bold 15px Nunito, sans-serif'; c.textAlign = 'left';
      c.fillText('Day ' + (day() - C.start + 1) + ': ' + STAGES[s].name.toLowerCase(), 16, 28);
      c.restore();
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-bean"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
