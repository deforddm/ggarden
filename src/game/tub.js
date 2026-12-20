/* Guin's Garden - v1.93: The sink or float tub.

   A clear tub of water on a little wooden table. Each day there are three
   tries, one from each of three families: an orange (with its peel on,
   with all its peel taken off, or just a piece of peel), an egg (in tap
   water, or in water with lots of salt stirred in), and a square of
   kitchen foil (crumpled loosely into a ball, or squeezed into a tiny,
   tight ball). Before each one she says whether it will float or sink,
   then drops it in and watches. It is a game about density and floating.

   Every fact was checked (December 2026):
   - CSIRO Double Helix, "Orange life jacket": "When you first put the
     orange into water, it floats because it is lighter than the amount of
     water that it displaces"; "An object sinks when it weighs more than
     the water it displaces"; "Orange peel has pockets of air which makes
     it lighter than the water it displaces, so it floats"; "The orange
     peel acts like a life jacket; it keeps the orange flesh floating but
     without it the orange will sink"; try a piece of the peel on its own.
   - Science Buddies, "Salty Science: Floating Eggs in Water": "If you put
     an egg in a cup of tap water, it will sink to the bottom"; "Because
     the density of the egg is higher than the density of tap water, the
     egg sinks"; "Adding salt to the water increases the density of the
     water"; "if you add enough salt, the egg will float back up to the
     surface"; "Density is the mass of a material per unit volume"; "The
     ability of something, like the egg, to float in water or some other
     liquid is known as buoyancy".
   - Scientific American, "Buoyant Science: How Metal 'Boats' Float"
     (Bring Science Home): "when an object is placed in water, water is
     pushed out of the way"; the water pushes back on it; "If the object
     is floating, the amount of water that gets displaced weighs the same
     as the object"; "Whether an object sinks or floats depends on its
     density and the amount of water it displaces"; a loosely crumpled
     foil ball "should have floated well because it had a density lower
     than that of water due to the air inside of the ball", and squeezed
     smaller and smaller ("As the diameter decreased and density
     increased") it sinks; "steel ships that can float because their
     density has been lowered by encasing air inside the hull".

   How it is drawn is the game's own: a picture of what happens, not a
   measurement.

   Sparkles: 1 for each day's three tries, 1 more when all three guesses
   were right, and 1 for each of seven questions answered (one a day, after
   the tries). Saved: Save.data.tub = { days, right (days with all three
   right), best, day, got (that day's guesses), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the cup telephone */
  var WAIT = 765;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* what she can say about a try */
  var GUESS = [
    { id: 'float', name: 'It will float' },
    { id: 'sink', name: 'It will sink' }
  ];
  /* everything that can go in the tub. fam: which family it is from (one
     of each family a day); floats: whether it floats; sit: where it rests
     when it floats, as how much of it is under the water (0 to 1); salty:
     the water has lots of salt in it. */
  var TRIES = [
    { id: 'orange', fam: 'orange', name: 'Orange', floats: true, sit: 0.75,
      set: 'An orange, with its peel on.',
      says: 'It floats! Orange peel has pockets of air in it, so the peel works like a life jacket for the orange.' },
    { id: 'peeled', fam: 'orange', name: 'Peeled orange', floats: false,
      set: 'The same kind of orange, with all its peel taken off.',
      says: 'It sinks! Without its peel, the orange weighs more than the water it pushes out of the way. The peel was its life jacket.' },
    { id: 'peel', fam: 'orange', name: 'Orange peel', floats: true, sit: 0.4,
      set: 'Just a piece of orange peel.',
      says: 'It floats! Orange peel has pockets of air, which make it lighter than the water it pushes out of the way.' },
    { id: 'egg', fam: 'egg', name: 'Egg in tap water', floats: false,
      set: 'An egg, in plain tap water.',
      says: 'It sinks to the bottom. An egg is denser than tap water.' },
    { id: 'salty', fam: 'egg', name: 'Egg in salt water', floats: true, sit: 0.85, salty: true,
      set: 'An egg, in water with lots of salt stirred in.',
      says: 'It floats! Salt makes the water denser, and with enough salt the egg floats up to the top.' },
    { id: 'loose', fam: 'foil', name: 'Loose foil', floats: true, sit: 0.55,
      set: 'A square of kitchen foil, crumpled loosely into a ball.',
      says: 'It floats! There is air inside the loose ball, so all together it is less dense than water.' },
    { id: 'tight', fam: 'foil', name: 'Tight foil', floats: false,
      set: 'The same foil, squeezed again and again into a tiny, tight ball.',
      says: 'It sinks! Squeezed tight, the foil takes up so little room that it is denser than water.' }
  ];
  var FAMS = ['orange', 'egg', 'foil'];

  var QS = [
    { id: 'peel', q: 'Why does an orange with its peel on float?',
      opts: ['Its peel has pockets of air in it', 'It is full of juice', 'It is round'], right: 0,
      why: 'Orange peel has pockets of air in it, so it works like a life jacket for the orange.' },
    { id: 'peeled', q: 'What happens to an orange when you take off all its peel and put it in water?',
      opts: ['It sinks', 'It floats higher than before', 'It spins round and round'], right: 0,
      why: 'Without its peel, the orange weighs more than the water it pushes out of the way, so it sinks.' },
    { id: 'salt', q: 'An egg sinks in tap water. What can you stir into the water to make it float?',
      opts: ['Lots of salt', 'More tap water', 'Nothing at all'], right: 0,
      why: 'Salt makes the water denser, and with enough salt the egg floats back up to the top.' },
    { id: 'foil', q: 'A loose ball of kitchen foil floats. What happens if you squeeze it smaller and smaller?',
      opts: ['In the end it sinks', 'It floats higher and higher', 'It floats away'], right: 0,
      why: 'Squeezed smaller and smaller, the foil gets denser, and in the end it is denser than water and sinks.' },
    { id: 'density', q: 'What is density?',
      opts: ['How heavy something is for its size', 'How cold something is', 'How shiny something is'], right: 0,
      why: 'Density is how heavy something is for its size: how much mass is packed into each bit of space.' },
    { id: 'ship', q: 'How can a big, heavy steel ship float?',
      opts: ['The air inside its hull lowers its density', 'Steel is lighter than water', 'The sea is too deep to sink in'], right: 0,
      why: 'Steel ships can float because the air inside their hulls lowers their density.' },
    { id: 'buoyancy', q: 'What is the ability to float in water called?',
      opts: ['Buoyancy', 'Gravity', 'Friction'], right: 0,
      why: 'The ability of something to float in water or another liquid is called buoyancy.' }
  ];

  GG.TUB_FACTS = [
    'Whether something floats or sinks depends on its density, how heavy it is for its size, and on how much water it pushes out of the way.',
    'When something is put in water, it pushes water out of the way, and the water pushes back up on it.',
    'Something that floats pushes aside water that weighs just as much as it does. Something sinks when it weighs more than the water it pushes aside.',
    'Orange peel has pockets of air in it. It works like a life jacket: an orange with its peel on floats, and an orange with no peel sinks.',
    'An egg sinks in tap water. Stirring salt into the water makes the water denser, and with enough salt the egg floats back up.',
    'Kitchen foil crumpled loosely into a ball floats, because of the air inside it. Squeeze the same foil smaller and smaller, and in the end it sinks.',
    'Big steel ships can float because the air inside their hulls lowers their density.',
    'The ability to float in water or another liquid is called buoyancy.',
    'Try it: fill a bowl with water and put in an orange. Does it float? Then take off all the peel and try again. Try a piece of the peel on its own too.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function guessOf(id) { for (var i = 0; i < GUESS.length; i++) if (GUESS[i].id === id) return GUESS[i]; return null; }
  function tryOf(id) { for (var i = 0; i < TRIES.length; i++) if (TRIES[i].id === id) return TRIES[i]; return null; }
  /* today's three: one from each family, at least one that floats and one
     that sinks, in a new order every day */
  function order() {
    var picks = FAMS.map(function (f) {
      var L = TRIES.filter(function (T) { return T.fam === f; });
      return L[GG.answerOrder ? GG.answerOrder('tub-' + f, L.length)[0] : 0];
    });
    /* never all floating or all sinking: then the egg goes in the other water */
    if (picks[0].floats === picks[2].floats) picks[1] = TRIES.filter(function (T) { return T.fam === 'egg' && T.floats !== picks[0].floats; })[0];
    var o = GG.answerOrder ? GG.answerOrder('tub-order', 3) : [0, 1, 2];
    return o.map(function (k) { return picks[k]; });
  }
  function rightGuess(R) { return R.floats ? 'float' : 'sink'; }
  /* on the card: the tub, its water and the table */
  var TL = 170, TR = 430, TTOP = 120, TBOT = 320, WATER = 160, HOLDY = 70, FLOOR = 352;
  /* the times in a try, in seconds: it drops in, settles, and rests */
  var T_DROP = 0.55, T_SETTLE = 1.9, HOLD = 2.2, RUN = T_DROP + T_SETTLE;
  /* how big each thing is drawn (its half height, for where it rests) */
  function sizeOf(R) { return R.id === 'tight' ? 9 : R.id === 'peel' ? 8 : R.fam === 'egg' ? 24 : R.id === 'loose' ? 24 : R.id === 'peeled' ? 27 : 30; }
  /* where it is t seconds after she lets go: falling, then easing to where it rests */
  function yAt(R, t) {
    var r = sizeOf(R), start = HOLDY, splash = WATER - r * 0.3;
    if (t <= 0) return start;
    if (t < T_DROP) { var f = t / T_DROP; return start + (splash - start) * f * f; }
    var end = R.floats ? WATER + r * (2 * R.sit - 1) : TBOT - 6 - r;
    var k = Math.min(1, (t - T_DROP) / T_SETTLE), e = 1 - Math.pow(1 - k, 3);
    /* a thing that floats dips under first and bobs back up */
    var y = splash + (end - splash) * e;
    if (R.floats) y += Math.sin(k * Math.PI * 2.5) * (1 - k) * 22;
    return y;
  }

  /* ------------------------------------------------------------------ */
  var TB = GG.Tub = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, tub: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TRIES: TRIES, GUESS: GUESS, QS: QS, RUN: RUN, HOLD: HOLD,
    rightGuess: rightGuess, order: order, yAt: yAt,
    data: function () {
      var d = GG.Save.data;
      if (!d.tub || typeof d.tub !== 'object') d.tub = {};
      var s = d.tub;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.tub; return s && typeof s === 'object' ? s : null; },
    doneToday: function () { var D = this.peek(); return !!(D && D.day === day()); },
    canStart: function () { return !this.doneToday(); },
    busy: function () { return this.canStart(); },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextTry: function () { var G = this.got(), O = order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
    score: function (G) { var n = 0, O = order(); for (var i = 0; i < O.length; i++) if (G[O[i].id] === rightGuess(O[i])) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(24);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber', 'Cabbage', 'Layers', 'Balloon', 'Pendulum', 'Heli', 'Tele'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(24); return this._spot; }
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i, others = [];
      /* a small table: it keeps half as far from the others as they keep
         from each other, as the ice race does */
      var add = function (o, r) { if (o) others.push([o.x, o.y, r * FAR]); };
      add(GG.SnowDepth && GG.SnowDepth.where ? GG.SnowDepth.where() : null, 320);
      add(GG.Shadow && GG.Shadow.where ? GG.Shadow.where() : null, 320);
      /* the seed tower is tall, and the table would hide behind it: a little more room there */
      add(GG.SeedTower && GG.SeedTower.where ? GG.SeedTower.where() : null, 400);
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
      var bins = GG.houseBins(W), NF = GG.houseSolid(W), SPOTP = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1, bed: 1, noticeboard: 1, sign: 1, nestBox: 1, feederPole: 1, birdBath: 1 };
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 360, 1100), found = null, under = null, RB = GG.ringBioKnown(W), bk;
      var E = W.pond;
      /* v1.96.1: everything this asks about a spot, except how near it is
         to the other things to do, is the same for each table that looks
         for its place this way, so the answer for each spot is worked out
         once and shared (GG.spotShared); the spot found is the same */
      var still = function (x, y, bm) {
        if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) return null;
        if (NF.inside(x - 26, x + 26, y - 16, y + 14)) return null;
        if (GG.slotHit(S, x, y, 80, 130)) return null;
        if (!OKB[bm()]) return null;
        var un = [];
        if (!GG.propsClear(bins, x, y, SPOTP, UNDER, LOWOK, 26, 16, 14, 40, 56, 80, un, TALL)) return null;
        if (W.isWater(x, y) || W.isWater(x, y + 30) || W.blocked(x, y, 16) || W.blocked(x, y + 30, 12)) return null;
        if (E) { var ex = (x - E.cx) / (E.rx + 160), ey = (y + 30 - E.cy) / (E.ry + 160); if (ex * ex + ey * ey < 1) return null; }
        for (var j = 0; j < 12; j++) { var a2 = j * TAU / 12; if (W.isWater(x + Math.cos(a2) * 110, y + 30 + Math.sin(a2) * 80)) return null; }
        return un;
      };
      var tryAt = function (x, y, bm, kind, idx) {
        if (!GG.clearOf(others, x, y)) return null;
        return GG.spotShared(W, kind, idx, function () { return still(x, y, bm); });
      };
      for (var k = span[0]; k < span[1] && !found; k++) {
        if (RB && (bk = RB[k]) !== undefined && !OKB[bk]) continue;
        var kk = k, un = tryAt(H.x + cand[k][1], H.y + cand[k][2], function () { return GG.ringBiome(W, kk); }, 'ring', k);
        if (un) { found = { x: H.x + cand[k][1], y: H.y + cand[k][2] }; under = un; }
      }
      /* the ring round the house is full by now (twenty-five things to do
         share it), so if no spot is left there the frame looks a little
         further out, from 1100 to 1340 px, in the same order */
      if (!found) {
        var far = outerRing();
        for (var q = 0; q < far.length && !found; q++) {
          var fx = H.x + far[q][1], fy = H.y + far[q][2];
          var un2 = tryAt(fx, fy, function () { return W.biomeAt(fx, fy); }, 'outer', q);
          if (un2) { found = { x: fx, y: fy }; under = un2; }
        }
      }
      this._spotProps = W.props; this._spotKey = key;
      this._spot = found || { x: H.x + 1180, y: H.y - 300 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(24);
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
      return s && x > s.x - 28 && x < s.x + 28 && y > s.y - 44 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['DROP', 'sink or float tub']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the sink or float tub' : 'Tap to look at today\u2019s sink or float tries';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.days)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Near here there is a tub of water on a little table. Will an orange float? What about an egg, or a ball of kitchen foil?', 6000);
    },
    question: function () {
      var D = this.data();
      for (var i = 0; i < QS.length; i++) if (!D.q[QS[i].id]) return QS[i];
      return null;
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
    /* a little table with a clear tub of water on it and an orange bobbing in it, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 50;
      cv.width = 52 * S; cv.height = 54 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 22, 4.5);
        c.fillStyle = '#7a5434'; c.fillRect(-17, -14, 3, 16); c.fillRect(14, -14, 3, 16);
        c.fillStyle = '#a87c50'; c.fillRect(-20, -17, 40, 4);
        c.fillStyle = '#c49a68'; c.fillRect(-20, -17, 40, 1.5);
        /* the tub: clear plastic, two thirds full of water */
        c.fillStyle = 'rgba(120,180,220,0.55)'; c.fillRect(-14, -36, 28, 19);
        c.fillStyle = 'rgba(200,230,245,0.5)'; c.fillRect(-14, -44, 28, 8);
        c.strokeStyle = 'rgba(90,130,160,0.9)'; c.lineWidth = 1; c.strokeRect(-14, -44, 28, 27);
        c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(-14, -36.5, 28, 1);
        /* an orange floating, and an egg on the bottom */
        c.fillStyle = '#f39a2a'; ell(c, -4, -37, 4.2, 4.2);
        c.fillStyle = '#5c9a3a'; ell(c, -3, -41.3, 1.4, 0.8);
        c.fillStyle = '#f2e2c4'; ell(c, 6, -21, 3, 3.8);
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 26, y - 50, 52, 54);
      if (this.busy()) {
        var tt = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(tt * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x, sy = y - 54;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      this.open_ = true;
      this.fit();
      this.v = { stage: this.doneToday() ? 'done' : 'guess', run: null, runT0: 0, last: null, said: null, asked: null, wrong: {} };
      this.render();
      GG.UI.open('screen-tub');
      var body = document.querySelector('#screen-tub .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('tb-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('tb-stage');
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
        if (!GG.cardRests || !GG.cardRests(self)) self.draw();
        self._raf = window.requestAnimationFrame(step);
      };
      this._raf = window.requestAnimationFrame(step);
    },
    /* nothing on the card is moving: no try on (when one ends, the picture holds how it ended) */
    still: function () { return this.v.stage !== 'run'; },

    /* ---------- what she does ---------- */
    guess: function (id) {
      var v = this.v, R = this.nextTry();
      if (!v || v.stage !== 'guess' || !R || !guessOf(id) || !this.canStart()) return;
      var D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[R.id] = id;
      GG.Save.save();
      v.stage = 'run'; v.run = R; v.runT0 = Date.now(); v.last = R.id; v.told = false;
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    /* the try has just ended: say how it went, while the picture holds the end */
    tell: function () {
      var v = this.v, R = v && v.run;
      if (!v || !R || v.told) return;
      v.told = true;
      var right = this.got()[R.id] === rightGuess(R);
      v.said = (right ? 'Just as you said! ' : 'Not what you said. ') + R.says;
      this.say(v.said);
    },
    /* a moment later: on to the next try, or the end */
    finished: function () {
      var v = this.v, R = v && v.run;
      if (!v || v.stage !== 'run' || !R) return;
      this.tell();
      v.run = null;
      if (!this.nextTry()) this.finish();
      else v.stage = 'guess';
      this.render(true);
    },
    finish: function () {
      var v = this.v, D = this.data(), G = this.got();
      if (this.doneToday()) return;
      var n = this.score(G), all = n === 3, pay = PAY_DAY + (all ? PAY_GUESS : 0);
      D.days++; D.day = day();
      if (all) D.right++;
      if (n > D.best) D.best = n;
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done';
      v.said = (v.said ? v.said + ' ' : '') + 'That is all three tries. You said ' + n + ' of 3 right. \u2726 +' + pay + '.';
    },
    answer: function (k) {
      var v = this.v, Q = v && v.asked;
      if (!v || !Q) return;
      var D = this.data();
      if (k !== Q.right) {
        v.wrong[k] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. ' + Q.why);
        this.renderButtons();
        return;
      }
      D.q[Q.id] = 1;
      GG.Save.data.sparkles += PAY_Q;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.said = 'Yes! ' + Q.why + ' \u2726 +' + PAY_Q + '.';
      v.asked = null; v.wrong = {};
      this.render(true);
    },
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data();
      if (v.stage === 'done' && D.day === day() && !v.asked) {
        var Q = null, j;
        if (D.qDay === day()) { for (j = 0; j < QS.length; j++) if (QS[j].id === D.qId && !D.q[D.qId]) Q = QS[j]; }
        else { Q = this.question(); if (Q) { D.qDay = day(); D.qId = Q.id; GG.Save.save(); } }
        v.asked = Q;
      }
      var R = this.nextTry(), G0 = this.got(), n = R ? order().filter(function (T) { return T.id in G0; }).length + 1 : 0;
      var ask = R ? ' Try ' + n + ' of 3: ' + R.set + ' Will it float or sink?' : '';
      if (v.stage === 'run') this.say('In it goes\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about floating:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about floating:' : 'Those were today\u2019s tries. Come back tomorrow for three more.');
      this.renderButtons();
      var note = GG.$('tb-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of tries: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('tb-facts');
      if (fl && !fl.children.length) GG.TUB_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('tb-guess'), pick = GG.$('tb-pick'), acts = GG.$('tb-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var show = v.stage === 'guess' && this.nextTry();
        gs.classList.toggle('hidden', !show);
        if (show) GUESS.forEach(function (G) { add(gs, G.name, '', function () { self.guess(G.id); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('tub-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-tub'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('tb-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the sky, a hedge far off, the grass and the table */
      var g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, '#cfe9f8'); g.addColorStop(1, '#eef6ea');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#9ccc7a'; ell(c, 120, FLOOR + 4, 190, 50); ell(c, 500, FLOOR + 6, 200, 54); ell(c, 310, FLOOR + 8, 150, 34);
      c.fillStyle = '#8cc46a'; c.fillRect(0, FLOOR, CW, CH - FLOOR);
      c.fillStyle = '#7ab45a'; c.fillRect(0, FLOOR, CW, 4);
      c.fillStyle = '#7a5434'; c.fillRect(140, TBOT + 10, 12, FLOOR - TBOT - 4); c.fillRect(448, TBOT + 10, 12, FLOOR - TBOT - 4);
      c.fillStyle = '#a87c50'; c.fillRect(120, TBOT, 360, 14);
      c.fillStyle = '#c49a68'; c.fillRect(120, TBOT, 360, 4);
      /* which try is on show: the one running, else the next, else the last one done */
      var R = v.run || (v.stage === 'guess' ? this.nextTry() : null), running = v.stage === 'run' && v.run, t = -1;
      if (!R && v.last) R = tryOf(v.last);
      if (!R) R = order()[0];
      if (running) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === R.id && v.runT0) t = RUN;
      var fresh = t < 0;
      /* a salt shaker by the tub when the water is salty */
      if (R.salty) drawShaker(c, 456, TBOT);
      /* the back of the tub, and the water in it */
      c.fillStyle = 'rgba(225,240,248,0.55)'; c.fillRect(TL, TTOP, TR - TL, TBOT - TTOP);
      var wg = c.createLinearGradient(0, WATER, 0, TBOT);
      wg.addColorStop(0, R.salty ? 'rgba(150,200,225,0.75)' : 'rgba(120,185,225,0.7)'); wg.addColorStop(1, R.salty ? 'rgba(110,165,200,0.85)' : 'rgba(80,145,200,0.8)');
      var y = fresh ? HOLDY : yAt(R, t);
      /* the thing, then the water drawn over the part of it that is under */
      drawThing(c, R, 300, y, fresh ? 0 : t);
      c.fillStyle = wg; c.fillRect(TL, WATER, TR - TL, TBOT - WATER);
      /* ripples on the top when it has just gone in */
      var wt = t - T_DROP;
      if (!fresh && wt > 0 && wt < 1.6) {
        for (i = 0; i < 2; i++) {
          var rr = 14 + (wt - i * 0.25) * 70;
          if (rr < 14 || rr > 125) continue;
          c.strokeStyle = 'rgba(255,255,255,' + (0.8 * (1 - rr / 125)).toFixed(2) + ')'; c.lineWidth = 2;
          c.beginPath(); c.ellipse(300, WATER, rr, rr * 0.12, 0, 0, TAU); c.stroke();
        }
      }
      c.fillStyle = 'rgba(255,255,255,0.75)'; c.fillRect(TL, WATER - 1, TR - TL, 2);
      /* the front of the tub */
      c.strokeStyle = 'rgba(80,120,150,0.85)'; c.lineWidth = 3;
      c.strokeRect(TL, TTOP, TR - TL, TBOT - TTOP);
      c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(TL + 10, TTOP + 8, 8, TBOT - TTOP - 16);
      /* what she is about to drop, held over the tub */
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '800 14px Nunito, sans-serif'; c.fillStyle = '#3e5a2a';
      var ended = !fresh && t >= RUN;
      c.fillText(ended ? (R.floats ? R.name + ': it floats' : R.name + ': it sinks') : (R.salty ? 'Very salty water' : 'Tap water'), 300, FLOOR + 28);
      /* the three tries along the top, with a tick or a cross once done */
      var G = this.got(), O = order();
      c.font = '800 12px Nunito, sans-serif';
      for (i = 0; i < O.length; i++) {
        var r2 = O[i], tx = 160 + i * 140, has = r2.id in G, done = has && !(running && r2 === v.run);
        c.fillStyle = r2 === R ? 'rgba(240,176,48,0.35)' : 'rgba(255,255,255,0.75)';
        c.fillRect(tx - 64, 6, 128, 22);
        c.fillStyle = '#4a3a28'; c.fillText(r2.name, done ? tx - 8 : tx, 17);
        if (done) { var ok = G[r2.id] === rightGuess(r2); c.fillStyle = ok ? '#4a9a3a' : '#b0583a'; c.fillText(ok ? '\u2713' : '\u2717', tx + 52, 17); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-tub"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  /* how far it keeps from the others, as a part of their usual distance */
  var FAR = 0.5;
  /* v1.84: past the usual ring, from 1100 to 1340 px out, in the same order */
  var OUTER = null;
  function outerRing() {
    if (OUTER) return OUTER;
    var c = [];
    for (var dx = -1340; dx <= 1340; dx += 20) {
      for (var dy = -1340; dy <= 1340; dy += 20) {
        var d = Math.hypot(dx, dy);
        if (d > 1100 && d <= 1340) c.push([d, dx, dy]);
      }
    }
    c.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; });
    OUTER = c;
    return c;
  }

  /* each thing that goes in the tub, centred on (x, y); t turns it a little as it settles */
  function drawThing(c, R, x, y, t) {
    var r = sizeOf(R), tilt = Math.sin(t * 3) * 0.12 * Math.max(0, 1 - t / RUN);
    c.save(); c.translate(x, y); c.rotate(tilt);
    c.strokeStyle = 'rgba(90,60,30,0.55)'; c.lineWidth = 1.5;
    if (R.id === 'orange') {
      c.fillStyle = '#f39a2a'; ell(c, 0, 0, r, r); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(200,110,20,0.5)';
      for (var k = 0; k < 14; k++) { var a = k * 2.4, d = (k % 4 + 1) * r * 0.2; ell(c, Math.cos(a) * d, Math.sin(a) * d, 1.4, 1.4); }
      c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, -r * 0.35, -r * 0.4, r * 0.3, r * 0.18, -0.5);
      c.fillStyle = '#5c9a3a'; ell(c, 5, -r - 3, 7, 3.5, -0.3);
      c.fillStyle = '#6a4a2a'; c.fillRect(-1.5, -r - 3, 3, 5);
    } else if (R.id === 'peeled') {
      c.fillStyle = '#f7b955'; ell(c, 0, 0, r, r * 0.94); c.beginPath(); c.ellipse(0, 0, r, r * 0.94, 0, 0, TAU); c.stroke();
      c.strokeStyle = 'rgba(255,240,210,0.9)'; c.lineWidth = 1.6;
      for (var s = -2; s <= 2; s++) { c.beginPath(); c.moveTo(0, -r * 0.94); c.quadraticCurveTo(s * r * 0.42, 0, 0, r * 0.94); c.stroke(); }
    } else if (R.id === 'peel') {
      c.fillStyle = '#f39a2a'; c.strokeStyle = 'rgba(160,80,10,0.7)';
      c.beginPath(); c.moveTo(-34, -2); c.quadraticCurveTo(0, -14, 34, -2); c.lineTo(32, 6); c.quadraticCurveTo(0, -4, -32, 6); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#fbe3b0'; c.beginPath(); c.moveTo(-31, 5); c.quadraticCurveTo(0, -5, 31, 5); c.lineTo(32, 6); c.quadraticCurveTo(0, -4, -32, 6); c.closePath(); c.fill();
    } else if (R.fam === 'egg') {
      c.fillStyle = '#f2e2c4'; ell(c, 0, 0, r * 0.78, r); c.beginPath(); c.ellipse(0, 0, r * 0.78, r, 0, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, -r * 0.28, -r * 0.45, r * 0.2, r * 0.3, -0.3);
    } else {
      /* kitchen foil: crumpled loosely, or squeezed tight */
      c.fillStyle = '#c8ccd2'; ell(c, 0, 0, r, r * 0.92);
      c.strokeStyle = 'rgba(90,96,104,0.8)'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(0, 0, r, r * 0.92, 0, 0, TAU); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = R.id === 'tight' ? 1 : 1.4;
      var n = R.id === 'tight' ? 3 : 8;
      c.beginPath();
      for (var j = 0; j < n; j++) { var a2 = j * 2.3, a3 = a2 + 1.1; c.moveTo(Math.cos(a2) * r * 0.75, Math.sin(a2) * r * 0.7); c.lineTo(Math.cos(a3) * r * 0.25, Math.sin(a3) * r * 0.3); }
      c.stroke();
      c.strokeStyle = 'rgba(110,116,124,0.6)'; c.beginPath();
      for (j = 0; j < n; j++) { var a4 = j * 2.9 + 0.5; c.moveTo(Math.cos(a4) * r * 0.2, Math.sin(a4) * r * 0.2); c.lineTo(Math.cos(a4 + 0.7) * r * 0.8, Math.sin(a4 + 0.7) * r * 0.75); }
      c.stroke();
    }
    c.restore();
  }
  /* a salt shaker standing on the table */
  function drawShaker(c, x, y) {
    c.fillStyle = '#ffffff'; c.strokeStyle = 'rgba(110,110,120,0.8)'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(x - 11, y); c.lineTo(x - 9, y - 34); c.lineTo(x + 9, y - 34); c.lineTo(x + 11, y); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#aab2bc'; c.fillRect(x - 10, y - 42, 20, 9); c.strokeRect(x - 10, y - 42, 20, 9);
    c.fillStyle = '#5a6068'; ell(c, x - 4, y - 38, 1.2, 1.2); ell(c, x + 4, y - 38, 1.2, 1.2); ell(c, x, y - 36, 1.2, 1.2);
    c.font = '800 9px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#6a7078'; c.fillText('SALT', x, y - 16);
  }
  void TB;
})(window.GG = window.GG || {});
