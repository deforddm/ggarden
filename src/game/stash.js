/* Guin's Garden - v1.67: The squirrel's stash.

   Under a tree near the house, a fox squirrel sits on an old stump by a
   little pile of hazelnuts. She watches it bury them one at a time, each in
   its own hole. Then leaves blow over everything, and she has to remember
   where they went: a few digs more than there are nuts. Some rounds another
   squirrel is watching, and then the squirrel turns its back to it and digs
   one pretend hole with no nut in it.

   Sources:
   - Scientific American, "Do Squirrels Remember Where They Buried Their
     Nuts?": "A single squirrel can bury up to 3,000 nuts in a season in a
     process known as caching"; "In 1991, Jacobs and her team provided
     eight hand-raised gray squirrels with 10 nuts each to bury in the same
     enclosed area"; the squirrels "were retrieving twice as many of their
     own [nuts] as [those of] another squirrel's cache"; they "rely
     partially on their sense of smell"; Mike Steele "found that some
     squirrels do fake digging to protect their cache, but they don't
     actually put any nuts in it".
   - Jacobs, L. F. & Liman, E. R. (1991), "Grey squirrels remember the
     locations of buried nuts", Animal Behaviour 41, 103-110: each squirrel
     "cached 10 hazelnuts" in an outdoor arena and "retrieved significantly
     more nuts from their own sites than from sites used by other
     squirrels, after all delays" (2, 4 or 12 days).
   - University of California, Berkeley (ScienceDaily, 13 September 2017),
     "Squirrels use 'chunking' to organize their favorite nuts": "45 male
     and female fox squirrels" buried "almonds, pecans, hazelnuts and
     walnuts" on the campus; at a single location they "frequently
     organized their caches by nut species"; chunking is "a cognitive
     strategy in which humans and other animals organize spatial,
     linguistic, numeric or other information".
   - National Wildlife Federation, National Wildlife magazine, "Baffling the
     Bandits" (1 October 2008): Michael Steele of Wilkes University; the
     squirrel would "hold the tidbit in its teeth" and dig and cover a hole
     without it, "leaving behind a trail of empty cache sites"; observers
     "were able to locate the acorns only one time in ten when the
     squirrels engaged in deceptive caching"; "other animals such as blue
     jays, take advantage of these widely dispersed stashes"; "certain
     squirrels may lose as much as 25 percent of their cached food".
   - Leaver, L. A., Hopewell, L., Caldwell, C. & Mallarky, L. (2007),
     "Audience effects on food caching in grey squirrels", Animal Cognition
     10, 23-27: with other squirrels about they "spaced their caches farther
     apart" and "preferentially cached when oriented with their backs to
     other squirrels".
   - US National Park Service, "Douglas's Squirrel": "Unlike some other
     squirrels that scatter their food caches all around, Douglas's
     squirrels are larder hoarders"; they "collect seeds and cones in mass
     quantities" and store them in "moist underground areas or in tree
     cavities"; the storage areas, "or middens, are often covered in the
     residue of cone scales".
   - Penn State Extension, "Go nuts for acorns" (also in seedtower.js):
     animals that "forget" where they buried acorns "may have
     inadvertently planted an oak tree".
*/
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* v1.67.1: worked out a second after the ice art table (45 frames), so
     the two never land on the same frame */
  var WAIT = 75;
  var REACH = 50, HINT = 380, CW = 600, CH = 380, HIT = 60, EXTRA = 2, PAY_ALL = 2, PAY_SOME = 1;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };
  var TREES = { tree: 1, appleTree: 1 };
  var PILE = { x: 54, y: 262 }, RIVAL = { x: 548, y: 100 };
  /* how long each part of a trip takes, in seconds */
  var SPEED = 520, DIG = 0.6, DROP = 0.25, PAT = 0.45, COVER = 1.6;

  GG.STASH_FACTS = [
    'One squirrel can bury up to 3,000 nuts in a single season, each in a hole of its own. Burying food to eat later is called caching.',
    'Squirrels really do remember where they buried their nuts. In 1991 scientists let grey squirrels each bury 10 hazelnuts, then days later let them search: they found about twice as many nuts at their own spots as at other squirrels\u2019 spots.',
    'Memory is not the only trick. Squirrels also use their sense of smell to sniff out buried nuts.',
    'Fox squirrels can sort their nuts. In a study at a university in California, fox squirrels burying almonds, pecans, hazelnuts and walnuts in one place often buried each kind in its own patch. Scientists call sorting things into groups like this chunking, and people do it to remember things too.',
    'Some squirrels dig pretend holes. They dig a hole and cover it over, but keep the nut in their teeth, to trick anyone watching. When people tried to find the real nuts after a trick like this, they managed only one time in ten.',
    'When other squirrels are about, grey squirrels spread their nuts further apart and bury them with their backs turned, so the watchers cannot see.',
    'Other animals, such as blue jays, raid squirrels\u2019 hidden nuts. By some estimates, some squirrels may lose as much as a quarter of the food they hide.',
    'Not every squirrel scatters its food. Douglas squirrels in Washington\u2019s forests gather huge numbers of cones and keep them together, in damp ground or holes in trees. A store like this is called a midden, and it is often covered in cone scales dropped from a favourite eating perch.',
    'A nut that is never dug up again can grow into a tree. Squirrels and jays that forget where they buried some of their acorns can end up planting new oak trees.'
  ];

  function hz(i, j, s) { return GG.hash2(i, j, s); }
  function day() { return GG.Time ? GG.Time.day : 0; }
  function dark() { return !!(GG.Time && GG.Time.isDark && GG.Time.isDark()); }
  function squirrel() { return GG.ANIMAL_BY_ID && GG.ANIMAL_BY_ID.fox_squirrel; }

  /* a hazelnut, about 7 px across at s = 1 */
  function nut(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.scale(s, s); if (a) c.rotate(a);
    c.fillStyle = '#8a5428';
    c.beginPath(); c.ellipse(0, 0.6, 3.6, 3.3, 0, 0, TAU); c.fill();
    c.fillStyle = '#d8b888';
    c.beginPath(); c.ellipse(0, 3.1, 2.4, 1.1, 0, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,235,200,0.5)';
    c.beginPath(); c.ellipse(-1.2, -0.8, 1, 1.4, -0.4, 0, TAU); c.fill();
    c.fillStyle = '#6a3e1c';
    c.fillRect(-0.4, -3.4, 0.8, 1.4);
    c.restore();
  }

  /* the landmarks on the woodland floor */
  function mark(c, k, x, y, sd) {
    var i;
    c.save(); c.translate(x, y); c.scale(0.8, 0.8); x = 0; y = 0;
    if (k === 'stone') {
      c.fillStyle = 'rgba(40,40,30,0.25)'; c.beginPath(); c.ellipse(x + 3, y + 8, 26, 8, 0, 0, TAU); c.fill();
      c.fillStyle = '#9a9a92'; c.beginPath(); c.ellipse(x, y, 25, 17, -0.1, 0, TAU); c.fill();
      c.fillStyle = '#b8b8ae'; c.beginPath(); c.ellipse(x - 6, y - 5, 14, 8, -0.2, 0, TAU); c.fill();
      c.fillStyle = '#7ea05a'; c.beginPath(); c.ellipse(x + 10, y + 4, 7, 4, 0.3, 0, TAU); c.fill();
    } else if (k === 'fern') {
      c.strokeStyle = '#3f7a34'; c.lineWidth = 2.4;
      for (i = 0; i < 6; i++) {
        var a = -Math.PI / 2 + (i - 2.5) * 0.42, L = 30 + (i % 2) * 6;
        var ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L * 0.8;
        c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo((x + ex) / 2, (y + ey) / 2 - 6, ex, ey); c.stroke();
        c.fillStyle = '#5a9a44';
        for (var j = 1; j < 6; j++) {
          var t = j / 6, px = x + (ex - x) * t, py = y + (ey - y) * t - 4 * Math.sin(t * Math.PI);
          c.beginPath(); c.ellipse(px, py, 5 * (1 - t * 0.6), 2, a + 1.2, 0, TAU); c.fill();
          c.beginPath(); c.ellipse(px, py, 5 * (1 - t * 0.6), 2, a - 1.2, 0, TAU); c.fill();
        }
      }
    } else if (k === 'mushroom') {
      for (i = 0; i < 3; i++) {
        var mx = x + (i - 1) * 13, my = y + (i === 1 ? -6 : 2), r = i === 1 ? 11 : 8;
        c.fillStyle = '#efe4cc'; c.fillRect(mx - 2.5, my - 2, 5, 12);
        c.fillStyle = '#9a6a40'; c.beginPath(); c.ellipse(mx, my - 2, r, r * 0.62, 0, Math.PI, TAU); c.fill();
        c.fillStyle = 'rgba(255,235,205,0.35)';
        c.beginPath(); c.ellipse(mx - r * 0.3, my - r * 0.38, r * 0.4, r * 0.16, -0.2, 0, TAU); c.fill();
      }
    } else if (k === 'stick') {
      c.strokeStyle = '#6e4a2a'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - 34, y + 8); c.lineTo(x + 32, y - 8); c.stroke();
      c.lineWidth = 3; c.beginPath(); c.moveTo(x + 6, y - 1); c.lineTo(x + 18, y - 16); c.stroke();
      c.strokeStyle = 'rgba(255,230,200,0.25)'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(x - 32, y + 5); c.lineTo(x + 30, y - 10); c.stroke();
      c.lineCap = 'butt';
    } else if (k === 'cone') {
      c.save(); c.translate(x, y); c.rotate(0.5);
      c.fillStyle = '#6a4424'; c.beginPath(); c.ellipse(0, 0, 9, 17, 0, 0, TAU); c.fill();
      c.fillStyle = '#9a6a3c';
      for (i = 0; i < 6; i++) for (var q = -1; q <= 1; q += 2) {
        c.beginPath(); c.ellipse(q * 4, -12 + i * 5, 4, 2.4, q * 0.5, 0, TAU); c.fill();
      }
      c.restore();
    } else if (k === 'flower') {
      c.strokeStyle = '#4a8a3a'; c.lineWidth = 2;
      for (i = 0; i < 3; i++) {
        var fx = x + (i - 1) * 12, fy = y - 6 - (i % 2) * 8;
        c.beginPath(); c.moveTo(fx, y + 8); c.lineTo(fx, fy); c.stroke();
        c.fillStyle = '#e8e0f8';
        for (var p = 0; p < 5; p++) { var pa = p * TAU / 5 + sd; c.beginPath(); c.ellipse(fx + Math.cos(pa) * 4, fy + Math.sin(pa) * 4, 3.2, 2, pa, 0, TAU); c.fill(); }
        c.fillStyle = '#f0c040'; c.beginPath(); c.arc(fx, fy, 2.2, 0, TAU); c.fill();
      }
    }
    c.restore();
  }
  var MARKS = ['stone', 'fern', 'mushroom', 'stick', 'cone', 'flower'];

  /* a leaf blown over the ground */
  function leaf(c, x, y, a, col) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = col;
    c.beginPath(); c.moveTo(-7, 0); c.quadraticCurveTo(0, -5, 7, 0); c.quadraticCurveTo(0, 5, -7, 0); c.fill();
    c.strokeStyle = 'rgba(80,40,10,0.35)'; c.lineWidth = 0.8;
    c.beginPath(); c.moveTo(-6, 0); c.lineTo(6, 0); c.stroke();
    c.restore();
  }
  var LEAF_COLS = ['#c8782c', '#b0542a', '#d8a040', '#a8642c', '#c89848'];

  /* ------------------------------------------------------------------ */
  var ST = GG.Stash = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, stash: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1,
    data: function () {
      var d = GG.Save.data;
      if (!d.stash || typeof d.stash !== 'object') d.stash = {};
      var s = d.stash;
      if (!(s.n >= 0)) s.n = 0;
      if (!(s.wins >= 0)) s.wins = 0;
      if (!(s.best >= 0)) s.best = 0;
      return s;
    },
    peek: function () { var s = GG.Save.data.stash; return s && typeof s === 'object' ? s : null; },
    /* how many nuts this round: three to start, one more for every two
       rounds where she found them all, up to six */
    nuts: function () { var D = this.peek(); return Math.min(6, 3 + Math.floor(((D && D.wins) || 0) / 2)); },

    /* ---------- where it is ---------- */
    /* an open patch of garden or meadow near the house with a tree close
       by, clear of the other things to do. Worked out only once she has
       been in the garden a moment, and again only if the props change */
    /* v1.72.1: ready to have a spot (see GG.stationStamp) */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(1);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var ice = GG.IceArt && GG.IceArt.spot ? GG.IceArt.spot() : null;
      var key = ice ? Math.round(ice.x) + ',' + Math.round(ice.y) : '';
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(1); return this._spot; }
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
      add(ice, 320);
      if (W.BIRDTOWN) add({ x: W.BIRDTOWN.cx, y: W.BIRDTOWN.cy }, 480);
      add(W.DOOR, 300);
      var holes = GG.UnderSnow && GG.UnderSnow.holes ? GG.UnderSnow.holes() : [];
      for (i = 0; i < holes.length; i++) add(holes[i], 220);
      var BS = 80, bins = GG.houseBins(W), NF = GG.houseSolid(W), SPOTS = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1, bed: 1, noticeboard: 1, sign: 1, nestBox: 1, feederPole: 1, birdBath: 1 };
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 360, 1100), found = null, under = null, tree = null, RB = GG.ringBioKnown(W), bk;
      for (var k = span[0]; k < span[1] && !found; k++) {
        var x = H.x + cand[k][1], y = H.y + cand[k][2];
        if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) continue;
        if (RB && (bk = RB[k]) !== undefined && bk !== 'garden' && bk !== 'meadow') continue;
        if (NF.inside(x - 30, x + 30, y - 16, y + 14)) continue;
        var bad = false;
        if (!GG.clearOf(others, x, y)) bad = true;
        if (!bad && GG.slotHit(S, x, y, 80, 130)) bad = true;
        if (bad) continue;
        var bm = GG.ringBiome(W, k);
        if (bm !== 'meadow' && bm !== 'garden') continue;
        var un = [], tr = null;
        var gx0 = Math.floor((x - 220) / BS), gx1 = Math.floor((x + 220) / BS), gy0 = Math.floor((y - 220) / BS), gy1 = Math.floor((y + 220) / BS);
        for (var gx = gx0; gx <= gx1 && !bad; gx++) {
          for (var gy = gy0; gy <= gy1 && !bad; gy++) {
            var near = bins.get((gx + 512) * 4096 + (gy + 512));
            if (!near) continue;
            for (i = 0; i < near.length; i++) {
              var q = near[i], dq = (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y);
              /* a tree a little way off, for the squirrel */
              if (TREES[q.type] && dq > 90 * 90 && dq < 220 * 220 && (!tr || dq < tr.d)) tr = { p: q, d: dq };
              if (SPOTS[q.type] && dq < 140 * 140) { bad = true; break; }
              /* under the stump, only grass and flowers, which are left out of the drawing */
              if (q.x > x - 30 && q.x < x + 30 && q.y > y - 16 && q.y < y + 14) { if (!UNDER[q.type]) { bad = true; break; } un.push(q); continue; }
              /* nothing tall in front to hide it */
              if (!LOWOK[q.type] && q.x > x - 44 && q.x < x + 44 && q.y > y - 70 && q.y < y + 80) { bad = true; break; }
            }
          }
        }
        if (bad || !tr) continue;
        if (W.isWater(x, y) || W.isWater(x, y + 30) || W.blocked(x, y, 18) || W.blocked(x, y + 30, 12)) continue;
        var E = W.pond, wet = false;
        if (E) { var ex = (x - E.cx) / (E.rx + 160), ey = (y + 30 - E.cy) / (E.ry + 160); if (ex * ex + ey * ey < 1) continue; }
        for (i = 0; i < 12 && !wet; i++) { var a2 = i * TAU / 12; if (W.isWater(x + Math.cos(a2) * 110, y + 30 + Math.sin(a2) * 80)) wet = true; }
        if (wet) continue;
        found = { x: x, y: y }; under = un; tree = tr.p;
      }
      this._spotProps = W.props; this._spotKey = key;
      this._spot = found || { x: H.x + 520, y: H.y + 300 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(1);
      this._fallback = !found;
      this._tree = tree;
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
      return s && x > s.x - 32 && x < s.x + 32 && y > s.y - 44 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['NUTS', 'squirrel']; },
    promptOf: function () {
      return dark() ? 'The squirrel is not out at night. Come back in the daytime.' : 'Tap to watch the squirrel bury its nuts';
    },
    act: function () {
      GG.Input.clearTarget();
      if (dark()) { GG.UI.toast('The squirrel is not out at night. Come back in the daytime to watch it bury its nuts.', 3500); return; }
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.n > 0)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      if (dark()) return;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('A squirrel is sitting on an old stump near a tree, with a pile of nuts. Go and watch where it hides them. Can you remember?', 6000);
    },

    /* ---------- in the world ---------- */
    collect: function (list, cam) {
      var s = this.spot();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 50 || s.x > cam.x + vw + 50 || s.y < cam.y - 10 || s.y > cam.y + vh + 60) return;
      this._entry.y = s.y;
      var U = this._under;
      if (U && U.size) {
        var j = 0;
        for (var i = 0; i < list.length; i++) { var e = list[i]; if (!(e.p && U.has(e.p))) list[j++] = e; }
        list.length = j;
      }
      list.push(this._entry);
    },
    /* an old stump, a few nuts at its foot and, by day, the squirrel:
       painted once into a small picture (two, for day and night) */
    sprite: function (night) {
      var key = night ? 'n' : 'd', sp = this._spr && this._spr[key];
      if (sp) return sp;
      if (!this._spr) this._spr = {};
      var cv = document.createElement('canvas'), S = 3, OX = 30, OY = 46;
      cv.width = 64 * S; cv.height = 60 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        var x = 0, y = 0;
        c.fillStyle = 'rgba(30,40,20,0.18)';
        c.beginPath(); c.ellipse(x + 2, y + 2, 22, 6, 0, 0, TAU); c.fill();
        /* a patch of dug earth beside it */
        c.fillStyle = 'rgba(110,74,42,0.55)';
        c.beginPath(); c.ellipse(x + 20, y + 6, 9, 3.5, 0.1, 0, TAU); c.fill();
        c.fillStyle = 'rgba(110,74,42,0.4)';
        c.beginPath(); c.ellipse(x - 18, y + 9, 7, 3, -0.2, 0, TAU); c.fill();
        /* the stump */
        c.fillStyle = '#6e4a2c';
        c.fillRect(x - 13, y - 14, 26, 15);
        c.beginPath(); c.ellipse(x, y + 1, 13, 4, 0, 0, Math.PI); c.fill();
        c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(x + 5, y - 14, 8, 15);
        c.fillStyle = '#c8a070';
        c.beginPath(); c.ellipse(x, y - 14, 13, 4.5, 0, 0, TAU); c.fill();
        c.strokeStyle = 'rgba(110,70,35,0.6)'; c.lineWidth = 0.8;
        c.beginPath(); c.ellipse(x, y - 14, 8, 2.8, 0, 0, TAU); c.stroke();
        c.beginPath(); c.ellipse(x, y - 14, 3.5, 1.2, 0, 0, TAU); c.stroke();
        /* the nuts at its foot */
        nut(c, x - 15, y + 2, 0.8); nut(c, x - 10, y + 4, 0.8, 0.5); nut(c, x - 13, y - 1, 0.8, -0.4);
        var def = squirrel();
        if (!night && def && GG.AnimalArt) GG.AnimalArt.draw(c, def, x - 1, y - 15, 1.15, false, 0.4, 0, null);
      }
      this._spr[key] = cv;
      return cv;
    },
    /* v1.86: whether it is still waiting for her today: the same test as
       the twinkle drawn over it below (Things to do today reads it) */
    busy: function () { var D = this.peek(); return !dark() && (!D || !D.n); },
    /* v1.87.2: not waiting, but not done either: for Things to do today */
    later: function () { var D = this.peek(); return dark() && (!D || !D.n) ? 'The squirrel is only out in the daytime' : null; },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y), night = dark(), sp = this.sprite(night);
      c.drawImage(sp, x - 30, y - 46, 64, 60);
      /* a twinkle until she has played */
      var D = this.peek();
      if (!night && (!D || !D.n)) {
        var t = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x + 16, sy = y - 34;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- a round ---------- */
    /* twelve places a nut could go, the landmarks, and which places get a
       nut this time */
    round: function (n, seed, rival) {
      var spots = [], i, j;
      for (var r = 0; r < 3; r++) for (var col = 0; col < 4; col++) {
        i = r * 4 + col;
        spots.push({ x: 150 + col * 112 + (hz(i, 1, seed) - 0.5) * 40, y: 132 + r * 90 + (hz(i, 2, seed) - 0.5) * 30, nut: false, fake: false, dug: false });
      }
      /* four landmarks, in four of the six gaps between the places */
      var marks = [], kinds = MARKS.slice(), gaps = [];
      for (r = 0; r < 2; r++) for (col = 0; col < 3; col++) gaps.push([206 + col * 112, 177 + r * 90]);
      var shuffle = function (a, salt) {
        for (var q = a.length - 1; q > 0; q--) { var z = Math.floor(hz(q, salt, seed) * (q + 1)), tk = a[q]; a[q] = a[z]; a[z] = tk; }
      };
      shuffle(kinds, 3); shuffle(gaps, 4);
      for (i = 0; i < 4; i++) marks.push({ k: kinds[i], x: gaps[i][0] + (hz(i, 5, seed) - 0.5) * 12, y: gaps[i][1] + (hz(i, 6, seed) - 0.5) * 8, sd: hz(i, 6, seed) * 6 });
      /* the holes, spread out (and further apart with a squirrel watching) */
      var order = [], tries = 0, apart = rival ? 150 : 110;
      while (order.length < n + (rival ? 1 : 0) && tries < 400) {
        var pick = Math.floor(hz(tries, 7, seed) * spots.length); tries++;
        if (order.indexOf(pick) >= 0) continue;
        var far = true;
        for (j = 0; j < order.length && far; j++) if (Math.hypot(spots[order[j]].x - spots[pick].x, spots[order[j]].y - spots[pick].y) < (tries < 300 ? apart : 0)) far = false;
        if (far) order.push(pick);
      }
      for (i = 0; i < order.length; i++) spots[order[i]].nut = true;
      var fake = -1;
      if (rival) {
        /* one of them, not the last, is only pretend */
        fake = order[Math.floor(hz(9, 8, seed) * (order.length - 1))];
        spots[fake].nut = false; spots[fake].fake = true;
      }
      /* the trips: from the pile to each place and back, then away */
      var trips = [], at = { x: PILE.x + 26, y: PILE.y }, T = 0;
      var hop = function (to) {
        var d = Math.hypot(to.x - at.x, to.y - at.y), dur = Math.max(0.35, d / SPEED);
        trips.push({ k: 'hop', a: { x: at.x, y: at.y }, b: { x: to.x, y: to.y }, t0: T, t1: T + dur });
        T += dur; at = { x: to.x, y: to.y };
      };
      var still = false;
      for (i = 0; i < order.length; i++) {
        var sp = spots[order[i]];
        /* after a pretend hole it still has the nut in its teeth, so it
           goes straight on to hide that one for real */
        if (!still) { trips.push({ k: 'take', t0: T, t1: T + 0.2, at: { x: at.x, y: at.y } }); T += 0.2; }
        hop({ x: sp.x + 24, y: sp.y + 4 });
        trips.push({ k: 'dig', i: order[i], t0: T, t1: T + DIG, at: at }); T += DIG;
        trips.push({ k: 'drop', i: order[i], t0: T, t1: T + DROP, at: at, fake: sp.fake }); T += DROP;
        trips.push({ k: 'pat', i: order[i], t0: T, t1: T + PAT, at: at, fake: sp.fake }); T += PAT;
        still = sp.fake;
        if (!still && i < order.length - 1) hop({ x: PILE.x + 26, y: PILE.y });
      }
      hop({ x: -60, y: PILE.y + 20 });
      return { spots: spots, marks: marks, order: order, fake: fake, trips: trips, len: T, rival: !!rival, n: n };
    },
    /* where the squirrel is, which way it faces, and what it is doing, t
       seconds in */
    pose: function (R, t) {
      var tr = R.trips, i, s = { x: PILE.x + 26, y: PILE.y, left: false, lift: 0, tilt: 0, hasNut: false, k: 'sit', i: -1, p: 0 };
      var holding = false;
      for (i = 0; i < tr.length; i++) {
        var q = tr[i];
        if (t < q.t0) break;
        var p = Math.min(1, (t - q.t0) / Math.max(0.001, q.t1 - q.t0));
        if (q.k === 'take') { holding = p >= 0.5 || holding; s.x = q.at.x; s.y = q.at.y; s.left = true; s.k = 'take'; s.tilt = Math.sin(p * Math.PI) * 0.35; }
        else if (q.k === 'hop') {
          s.x = q.a.x + (q.b.x - q.a.x) * p; s.y = q.a.y + (q.b.y - q.a.y) * p;
          var hops = Math.max(1, Math.round((q.t1 - q.t0) / 0.18));
          s.lift = Math.abs(Math.sin(p * hops * Math.PI)) * 10; s.left = q.b.x < q.a.x; s.k = 'hop'; s.tilt = 0;
        } else {
          s.x = q.at.x; s.y = q.at.y; s.k = q.k; s.i = q.i; s.p = p; s.lift = 0;
          /* with a squirrel watching, it digs with its back to it */
          s.left = true;
          s.tilt = q.k === 'dig' ? 0.45 + Math.sin(p * 20) * 0.08 : q.k === 'drop' ? 0.6 : 0.35 + Math.abs(Math.sin(p * 9)) * 0.12;
          if (q.k === 'drop' && p >= 0.6 && !q.fake) holding = false;
        }
      }
      s.hasNut = holding;
      return s;
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      this.data();
      this.v = { stage: 'ready', R: null, t0: 0, digs: 0, found: 0, holes: [], built: '', paid: 0, msg: '' };
      this.say('A fox squirrel has a little pile of hazelnuts. Watch carefully where it buries each one, then see if you can find them again!');
      this.open_ = true;
      this.fit();
      this.render();
      GG.UI.open('screen-stash');
      var body = document.querySelector('#screen-stash .body');
      if (body) body.scrollTop = 0;
    },
    /* nothing is saved part way through a round */
    close: function () {
      this.open_ = false; this.v = null;
      if (this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; }
    },
    say: function (s) { var e = GG.$('sq-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('sq-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), hh = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
      this._dpr = dpr;
    },
    /* start watching */
    start: function () {
      var v = this.v, D = this.data();
      if (!v) return;
      var n = this.nuts(), rival = n >= 4 && D.n % 2 === 1;
      var seed = Math.floor(hz(D.n + 1, (GG.Time ? GG.Time.day * 1440 + GG.Time.minutes : 0) % 9973, 7301) * 9000) + 1;
      v.R = this.round(n, seed, rival);
      v.seed = seed;
      v.stage = 'watch'; v.t0 = Date.now(); v.digs = 0; v.found = 0; v.holes = []; v.fakeDug = false;
      this.say(rival ? 'Another squirrel is watching from the stump! Watch closely: a squirrel that is watched sometimes plays a trick.' : 'Watch where it buries each nut. There are ' + n + '.');
      this.render();
      this.animate();
    },
    /* one frame of watching or of the leaves falling; false once it is
       time to dig */
    tick: function () {
      var v = this.v;
      if (!this.open_ || !v || (v.stage !== 'watch' && v.stage !== 'cover')) return false;
      var t = (Date.now() - v.t0) / 1000;
      if (v.stage === 'watch' && t >= v.R.len) {
        v.stage = 'cover'; v.t0 = Date.now();
        this.say('Later that day, the wind blows leaves over everything\u2026');
        this.render();
        return true;
      }
      if (v.stage === 'cover' && t >= COVER) {
        v.stage = 'find';
        this.sayFind();
        this.render();
        return false;
      }
      this.draw();
      return true;
    },
    animate: function () {
      var self = this;
      if (this._raf || typeof requestAnimationFrame !== 'function') return;
      var step = function () {
        self._raf = 0;
        var pn = GG.$('screen-stash');
        if (pn && pn.classList.contains('hidden')) { self.close(); return; }
        if (self.tick()) self._raf = requestAnimationFrame(step);
      };
      this._raf = requestAnimationFrame(step);
    },
    left: function () { var v = this.v; return v && v.R ? v.R.n + EXTRA - v.digs : 0; },
    sayFind: function () {
      var v = this.v;
      this.say('Where did the squirrel bury its nuts? Tap the ground to dig. Nuts found: ' + v.found + ' of ' + v.R.n + '. Digs left: ' + this.left() + '.');
    },
    /* a dig at (x, y) on the card; true if it dug */
    dig: function (x, y) {
      var v = this.v;
      if (!v || v.stage !== 'find') return false;
      var R = v.R, best = -1, bd = HIT * HIT, i;
      for (i = 0; i < R.spots.length; i++) {
        var dx = R.spots[i].x - x, dy = R.spots[i].y - y, d = dx * dx + dy * dy;
        if (d < bd) { bd = d; best = i; }
      }
      var h;
      if (best >= 0) {
        var sp = R.spots[best];
        if (sp.dug) return false;
        sp.dug = true;
        h = { x: sp.x, y: sp.y, nut: sp.nut, fake: sp.fake };
      } else {
        for (i = 0; i < v.holes.length; i++) if (Math.hypot(v.holes[i].x - x, v.holes[i].y - y) < 30) return false;
        h = { x: x, y: y, nut: false, fake: false };
      }
      v.holes.push(h);
      v.digs++;
      if (h.nut) { v.found++; if (GG.Sfx.ding) GG.Sfx.ding(); }
      else { if (h.fake) v.fakeDug = true; if (GG.Sfx.plop) GG.Sfx.plop(); }
      if (v.found >= R.n || this.left() <= 0) this.finish();
      else {
        this.sayFind();
        if (h.fake) this.say('Empty! This is where the squirrel dug its pretend hole and kept the nut in its teeth. Nuts found: ' + v.found + ' of ' + R.n + '. Digs left: ' + this.left() + '.');
        this.render();
      }
      return true;
    },
    finish: function () {
      var v = this.v, D = this.data(), R = v.R, all = v.found >= R.n;
      v.stage = 'done';
      D.n++;
      if (all) D.wins++;
      if (v.found > D.best) D.best = v.found;
      var pay = 0;
      if (D.day !== day() && v.found > 0) { pay = all ? PAY_ALL : PAY_SOME; D.day = day(); }
      v.paid = pay;
      if (pay) {
        GG.Save.data.sparkles += pay;
        if (GG.UI.refreshHud) GG.UI.refreshHud();
        if (GG.Sfx.coin) GG.Sfx.coin();
      }
      GG.Save.save();
      var f = all ? 'You found all ' + R.n + ' nuts! You remembered just like a squirrel does.'
        : v.found ? 'You found ' + v.found + ' of ' + R.n + '. The nuts you missed are showing now.'
        : 'No nuts this time. The squirrel\u2019s holes are showing now. Have another go!';
      if (R.rival) f += v.fakeDug ? ' You dug up the pretend hole too: that was the squirrel\u2019s trick!' : ' Did you spot the pretend hole? It is marked with a ring.';
      if (all && this.nuts() > R.n) f += ' Next time it has ' + this.nuts() + ' nuts to hide.';
      f += pay ? ' \u2726 +' + pay : (v.found ? ' (Sparkles come once a day. Play as often as you like!)' : '');
      this.say(f);
      this.render();
    },
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var $ = GG.$, self = this, D = this.peek() || this.data();
      var acts = $('sq-acts');
      if (acts) {
        if (v.stage !== v.built) {
          v.built = v.stage;
          while (acts.firstChild) acts.removeChild(acts.firstChild);
          var btn = function (label, cls, fn) {
            var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label);
            b.addEventListener('click', fn);
            acts.appendChild(b);
          };
          if (v.stage === 'ready') btn('Watch the squirrel', 'primary', function () { self.start(); });
          else if (v.stage === 'done') btn('Play again', 'primary', function () { self.start(); });
        }
        acts.classList.toggle('hidden', !acts.children.length);
      }
      var note = $('sq-note');
      if (note) note.textContent = D.n ? 'Rounds played: ' + D.n + '. Most nuts found in one go: ' + D.best + '.' + (this.nuts() > 3 ? ' The squirrel now hides ' + this.nuts() + ' nuts.' : '') : 'Watch first, then dig. You get ' + EXTRA + ' more digs than there are nuts.';
      var fl = $('sq-facts');
      if (fl && !fl.children.length) GG.STASH_FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
      this.draw();
    },
    /* the woodland floor under the tree */
    ground: function (c, seed) {
      var g = c.createLinearGradient(0, 0, 0, CH), i;
      g.addColorStop(0, '#7a9a52'); g.addColorStop(1, '#8aa85c');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      /* bare earth patches */
      c.fillStyle = 'rgba(120,90,55,0.28)';
      for (i = 0; i < 9; i++) { c.beginPath(); c.ellipse(hz(i, 11, 7302) * CW, 60 + hz(i, 12, 7302) * (CH - 60), 40 + hz(i, 13, 7302) * 50, 16 + hz(i, 14, 7302) * 14, 0, 0, TAU); c.fill(); }
      /* grass */
      c.strokeStyle = 'rgba(70,110,40,0.55)'; c.lineWidth = 1.4;
      for (i = 0; i < 160; i++) {
        var gx = hz(i, 15, 7302) * CW, gy = hz(i, 16, 7302) * CH;
        c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx - 2, gy - 6); c.moveTo(gx + 2, gy); c.lineTo(gx + 3, gy - 7); c.stroke();
      }
      /* the tree's trunk and roots at the top */
      c.fillStyle = '#5e4026';
      c.fillRect(250, -10, 100, 52);
      c.beginPath(); c.moveTo(250, 40); c.quadraticCurveTo(220, 52, 180, 64); c.lineTo(186, 70); c.quadraticCurveTo(236, 60, 262, 50); c.fill();
      c.beginPath(); c.moveTo(350, 40); c.quadraticCurveTo(390, 54, 430, 60); c.lineTo(424, 68); c.quadraticCurveTo(380, 62, 340, 50); c.fill();
      c.beginPath(); c.moveTo(290, 40); c.quadraticCurveTo(296, 62, 300, 78); c.lineTo(308, 76); c.quadraticCurveTo(306, 58, 312, 40); c.fill();
      c.fillStyle = 'rgba(255,230,200,0.12)'; c.fillRect(256, -10, 14, 52);
      /* the old stump with the pile of nuts by it */
      c.fillStyle = 'rgba(30,40,20,0.22)'; c.beginPath(); c.ellipse(PILE.x - 6, PILE.y + 6, 34, 9, 0, 0, TAU); c.fill();
      /* a stump for the other squirrel */
      c.fillStyle = '#6e4a2c'; c.fillRect(RIVAL.x - 24, RIVAL.y - 6, 48, 22);
      c.fillStyle = '#c8a070'; c.beginPath(); c.ellipse(RIVAL.x, RIVAL.y - 6, 24, 8, 0, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(110,70,35,0.55)'; c.lineWidth = 1;
      c.beginPath(); c.ellipse(RIVAL.x, RIVAL.y - 6, 15, 5, 0, 0, TAU); c.stroke();
      c.beginPath(); c.ellipse(RIVAL.x, RIVAL.y - 6, 6, 2, 0, 0, TAU); c.stroke();
    },
    hole: function (c, x, y, fresh) {
      c.fillStyle = fresh ? '#5a3c22' : '#4a321c';
      c.beginPath(); c.ellipse(x, y, 15, 8, 0, 0, TAU); c.fill();
      c.fillStyle = 'rgba(140,100,60,0.8)';
      c.beginPath(); c.ellipse(x, y + 6, 18, 5, 0, 0, Math.PI); c.fill();
      c.fillStyle = 'rgba(30,18,8,0.5)';
      c.beginPath(); c.ellipse(x, y - 1, 10, 5, 0, 0, TAU); c.fill();
    },
    draw: function () {
      var v = this.v, cv = GG.$('sq-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var R = v.R, seed = v.seed || 1;
      this.ground(c, seed);
      var t = (Date.now() - v.t0) / 1000, def = squirrel();
      var pose = R && v.stage === 'watch' ? this.pose(R, t) : null;
      /* fresh earth where it has buried something, until the leaves come */
      var cover = v.stage === 'cover' ? Math.min(1, t / COVER) : (v.stage === 'find' || v.stage === 'done') ? 1 : 0;
      if (R && cover < 1) {
        for (i = 0; i < R.trips.length; i++) {
          var q = R.trips[i];
          if (q.k !== 'dig' || (v.stage === 'watch' && t < q.t0)) continue;
          var sp = R.spots[q.i], open = v.stage === 'watch' && t < q.t1 + DROP;
          c.globalAlpha = 1 - cover;
          if (open) this.hole(c, sp.x, sp.y, true);
          else {
            c.fillStyle = '#6a4828'; c.beginPath(); c.ellipse(sp.x, sp.y, 14, 7, 0, 0, TAU); c.fill();
            c.fillStyle = 'rgba(150,110,70,0.6)'; c.beginPath(); c.ellipse(sp.x - 3, sp.y - 2, 7, 3, 0, 0, TAU); c.fill();
          }
          c.globalAlpha = 1;
        }
      }
      /* leaves blown over everything */
      if (R && cover > 0) {
        for (i = 0; i < 90; i++) {
          var lx = hz(i, 21, seed) * CW, ly = 70 + hz(i, 22, seed) * (CH - 70), la = hz(i, 23, seed) * TAU;
          var fall = Math.min(1, Math.max(0, cover * 1.6 - hz(i, 24, seed) * 0.6));
          if (fall <= 0) continue;
          var yy = ly - (1 - fall) * (ly + 30), xx = lx + (1 - fall) * 60 * Math.sin(i + cover * 6);
          leaf(c, xx, yy, la + (1 - fall) * 4, LEAF_COLS[i % LEAF_COLS.length]);
        }
      }
      /* the landmarks stand up through the leaves */
      if (R) for (i = 0; i < R.marks.length; i++) mark(c, R.marks[i].k, R.marks[i].x, R.marks[i].y, R.marks[i].sd);
      /* the pile of nuts by the stump: one fewer for every nut taken */
      var left = R ? R.n : this.nuts();
      if (pose && R) {
        var taken = 0;
        for (i = 0; i < R.trips.length; i++) if (R.trips[i].k === 'take' && t >= R.trips[i].t0 + 0.1) taken++;
        left = Math.max(0, R.n - taken);
      } else if (v.stage !== 'ready') left = 0;
      for (i = 0; i < left; i++) nut(c, PILE.x - 18 + (i % 3) * 15, PILE.y + 2 - Math.floor(i / 3) * 10, 2.2, i * 0.7);
      /* the holes she has dug */
      for (i = 0; i < v.holes.length; i++) {
        var h = v.holes[i];
        this.hole(c, h.x, h.y, false);
        if (h.nut) {
          nut(c, h.x, h.y - 3, 1.9, 0.3);
          c.fillStyle = 'rgba(255,245,190,0.85)';
          for (var k = 0; k < 4; k++) { var ka = k * TAU / 4 + 0.4; c.fillRect(h.x + Math.cos(ka) * 22 - 1.5, h.y - 4 + Math.sin(ka) * 14 - 1.5, 3, 3); }
        }
      }
      /* at the end, the ones she missed, and the pretend hole */
      if (R && v.stage === 'done') {
        for (i = 0; i < R.spots.length; i++) {
          var s2 = R.spots[i];
          if (s2.dug) continue;
          if (s2.nut) { c.globalAlpha = 0.75; this.hole(c, s2.x, s2.y, false); nut(c, s2.x, s2.y - 3, 1.7, 0.3); c.globalAlpha = 1; }
          else if (s2.fake) {
            c.strokeStyle = 'rgba(255,250,230,0.9)'; c.lineWidth = 2.5; c.setLineDash([5, 4]);
            c.beginPath(); c.ellipse(s2.x, s2.y, 20, 12, 0, 0, TAU); c.stroke(); c.setLineDash([]);
          }
        }
      }
      if (!def || !GG.AnimalArt) return;
      /* the other squirrel, watching */
      if (R && R.rival && (v.stage === 'watch' || v.stage === 'cover' && t < 0.6)) {
        c.save(); c.globalAlpha = v.stage === 'cover' ? Math.max(0, 1 - t / 0.6) : 1;
        GG.AnimalArt.draw(c, def, RIVAL.x + 2, RIVAL.y - 8, 2.6, true, t * 0.6 + 2, 0, null);
        c.restore();
      }
      /* the squirrel */
      var S = 3.2, sx, sy, fl, tilt = 0, lift = 0, holding = false;
      if (pose) { sx = pose.x; sy = pose.y; fl = pose.left; tilt = pose.tilt; lift = pose.lift; holding = pose.hasNut; }
      else if (v.stage === 'ready') { sx = PILE.x + 30; sy = PILE.y; fl = false; }
      else return;
      if (sx < -50 || sx > CW + 50) return;
      c.fillStyle = 'rgba(30,40,20,0.22)';
      c.beginPath(); c.ellipse(sx, sy + 2, 22 - lift, 6, 0, 0, TAU); c.fill();
      if (pose && (pose.k === 'dig' || pose.k === 'pat')) {
        /* earth flying up behind it */
        c.fillStyle = '#6a4828';
        for (i = 0; i < 6; i++) {
          var ph = (pose.p * 5 + i / 6) % 1, dir = fl ? 1 : -1;
          if (pose.k === 'pat' && i > 2) continue;
          c.fillRect(sx - dir * (16 + ph * 30) + i * 2, sy - 6 - Math.sin(ph * Math.PI) * 24, 3, 3);
        }
      }
      c.save();
      c.translate(sx, sy - lift);
      c.rotate((fl ? -1 : 1) * tilt);
      GG.AnimalArt.draw(c, def, 0, 0, S, fl, t * 0.6, 0, null);
      if (holding) {
        var s = S * (def.size || 1), dirx = fl ? -1 : 1;
        nut(c, dirx * 12 * s, -14 * s - 3.2 * s, 1.5, 0.4);
      }
      c.restore();
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, cv = GG.$('sq-stage');
      document.querySelectorAll('[data-close="screen-stash"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
      if (cv) cv.addEventListener('click', function (e) {
        if (!self.v || self.v.stage !== 'find') return;
        var r = cv.getBoundingClientRect();
        if (!r.width || !r.height) return;
        self.dig((e.clientX - r.left) * CW / r.width, (e.clientY - r.top) * CH / r.height);
      });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
