/* Guin's Garden - v1.102: The soak test.

   A little table with a dropper of water, coloured blue so it shows, a
   saucer, and eight squares of things to test: kitchen roll, cotton wool,
   tissue paper, felt, a sponge, a piece of plastic bag, kitchen foil and
   waxed paper. Each day there are three to try, one at a time (at least one
   that soaks the water up and one that does not, each day). Before each one
   she says whether it will soak the water up or leave the drops on top,
   then three drops fall on it. It is a game about absorbent materials.

   Every fact was checked (December 2026):
   - Oak National Academy, KS1 science, "Absorbent materials": "If a
     material is absorbent, it soaks up something, often a liquid such as
     water"; "Absorbent materials soak up liquids"; a bath mat and a towel
     need to be made with absorbent materials; a scientist can investigate
     whether a material is absorbent "By soaking it in water and squeezing
     any water out of it"; tissue paper, cotton wool and kitchen roll are
     the absorbent ones in its test.
   - American Chemical Society, Inquiry in Action, second grade, lesson
     1.3, "Designing an absorbency test" (and its answer sheet): "The paper
     and felt absorbed water, but the plastic and aluminum foil did not";
     in the teacher's demonstration "the coffee filter absorbed water and
     the wax paper did not"; "Water molecules are attracted to the paper and
     move into tiny spaces between the paper fibers"; "The aluminum and
     plastic are made from materials that do not attract water molecules";
     "the aluminum and plastic do not have spaces for the water to move
     into like felt and paper"; sponges and towels have "many tiny holes,
     spaces, and channels" for water to move through; for a fair test, "Use
     the same size piece of each material" and put them "in the same amount
     of water at the same time".
   - Science Foundation Ireland, primary science, "Absorbency": "Materials
     absorb water through capillary action. This means that water is
     attracted to the surface of the fibres and is drawn up into the spaces
     between them."

   How it is drawn is the game's own: a picture of what happens.

   Sparkles: 1 for each day's three tries, 1 more when all three guesses
   were right, and 1 for each of seven questions answered (one a day, after
   the tries). Saved: Save.data.soak = { days, right (days with all three
   right), best, day, got (that day's guesses), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the magnet test */
  var WAIT = 975;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* what she can say about a try */
  var GUESS = [
    { id: 'yes', name: 'It soaks it up' },
    { id: 'no', name: 'The drops stay on top' }
  ];
  /* the eight things to test; absorbent: whether it soaks the water up.
     h: how thick the square is on the card */
  var TRIES = [
    { id: 'roll', name: 'Kitchen roll', h: 5, absorbent: true,
      set: 'A square of kitchen roll lies on the saucer.',
      says: 'It soaks the water up! Kitchen roll is absorbent: the water moves into the tiny spaces between its paper fibres.' },
    { id: 'wool', name: 'Cotton wool', h: 22, absorbent: true,
      set: 'A ball of cotton wool lies on the saucer.',
      says: 'It soaks the water up! Cotton wool is absorbent, and it is full of spaces between its fibres for the water to go into.' },
    { id: 'tissue', name: 'Tissue paper', h: 3, absorbent: true,
      set: 'A square of tissue paper lies on the saucer.',
      says: 'It soaks the water up! Tissue paper is absorbent, like kitchen roll.' },
    { id: 'felt', name: 'Felt', h: 6, absorbent: true,
      set: 'A square of felt lies on the saucer.',
      says: 'It soaks the water up! Felt is absorbent: the water moves into the tiny spaces between its fibres.' },
    { id: 'sponge', name: 'Sponge', h: 26, absorbent: true,
      set: 'A sponge lies on the saucer.',
      says: 'It soaks the water up! A sponge has many tiny holes and spaces for the water to move into.' },
    { id: 'bag', name: 'Plastic bag', h: 3, absorbent: false,
      set: 'A square cut from a plastic bag lies on the saucer.',
      says: 'The drops stay on top. Plastic does not soak up water: it does not attract water, and it has no spaces for the water to move into.' },
    { id: 'foil', name: 'Kitchen foil', h: 3, absorbent: false,
      set: 'A square of kitchen foil lies on the saucer.',
      says: 'The drops stay on top. Kitchen foil is made of aluminium, which does not attract water, and it has no spaces for the water to move into.' },
    { id: 'wax', name: 'Waxed paper', h: 3, absorbent: false,
      set: 'A square of waxed paper lies on the saucer.',
      says: 'The drops stay on top. Plain paper soaks water up, but waxed paper does not!' }
  ];

  var QS = [
    { id: 'what', q: 'What does absorbent mean?',
      opts: ['It soaks up a liquid, such as water', 'It is very shiny', 'It floats on water'], right: 0,
      why: 'If a material is absorbent, it soaks up something, often a liquid such as water.' },
    { id: 'why', q: 'Why does kitchen roll soak up water?',
      opts: ['The water moves into tiny spaces between its fibres', 'Because kitchen roll is cold', 'Because kitchen roll is heavy'], right: 0,
      why: 'Water is attracted to the paper, and moves into the tiny spaces between the paper fibres.' },
    { id: 'foil', q: 'Why does kitchen foil not soak up water?',
      opts: ['It has no spaces for the water to move into', 'It is too bright', 'It is too thin to hold a drop'], right: 0,
      why: 'Foil is made of aluminium, which does not attract water, and it has no spaces for the water to move into.' },
    { id: 'use', q: 'Which of these needs to be made of an absorbent material?',
      opts: ['A bath mat', 'A window', 'A drinking glass'], right: 0,
      why: 'A bath mat and a towel need to soak up water, so they are made of absorbent materials.' },
    { id: 'fair', q: 'How do you make a soak test fair?',
      opts: ['Same size pieces, the same amount of water, at the same time', 'Give your favourite a bigger piece', 'Test each one on a different day, with different water'], right: 0,
      why: 'Use the same size piece of each material, and put each in the same amount of water at the same time, so they are all treated the same.' },
    { id: 'test', q: 'How could a scientist find out whether a material is absorbent?',
      opts: ['Soak it in water, then squeeze any water out of it', 'Weigh it while it is dry', 'Shine a torch on it'], right: 0,
      why: 'Soak it in water and squeeze it: if water comes out, the material soaked it up.' },
    { id: 'name', q: 'What is it called when water is drawn into the spaces between fibres?',
      opts: ['Capillary action', 'Magnetism', 'Melting'], right: 0,
      why: 'It is called capillary action: the water is attracted to the fibres and drawn into the spaces between them.' }
  ];

  GG.SOAK_FACTS = [
    'If a material is absorbent, it soaks up something, often a liquid such as water.',
    'Water is attracted to paper, and moves into the tiny spaces between the paper fibres. This is called capillary action.',
    'Sponges and towels soak up water because they have many tiny holes and spaces for the water to move into.',
    'Plastic and kitchen foil do not soak up water. They are made of materials that do not attract water, and they have no spaces for the water to move into.',
    'Plain paper soaks up water, but waxed paper does not.',
    'Things like bath mats and towels need to be made of absorbent materials.',
    'To make the test fair, use the same size piece of each material, with the same amount of water, at the same time.',
    'Try it with a grown-up: drip water onto kitchen roll, a sponge and a piece of plastic bag. Which soak it up, and which leave the drops on top?'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function guessOf(id) { for (var i = 0; i < GUESS.length; i++) if (GUESS[i].id === id) return GUESS[i]; return null; }
  function tryOf(id) { for (var i = 0; i < TRIES.length; i++) if (TRIES[i].id === id) return TRIES[i]; return null; }
  /* today's three, in a new order every day, with at least one that soaks
     the water up and one that does not */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('soak-order', TRIES.length) : [0, 5, 1, 6, 2, 7, 3, 4];
    var a = o.slice(0, 3).map(function (k) { return TRIES[k]; }), i;
    if (a[0].absorbent === a[1].absorbent && a[1].absorbent === a[2].absorbent) {
      for (i = 3; i < o.length; i++) if (TRIES[o[i]].absorbent !== a[0].absorbent) { a[2] = TRIES[o[i]]; break; }
    }
    return a;
  }
  function rightGuess(R) { return R.absorbent ? 'yes' : 'no'; }
  /* on the card: the saucer's top, where the square lies, the dropper's tip,
     and where the three drops land along the square */
  var PLATE = 300, MX = 300, TIP = 128;
  var LAND = [-36, 30, -2], DROPT = [0.35, 1.15, 1.95], FALL = 0.42;
  /* the times in a try, in seconds */
  var HOLD = 2.2, RUN = 3.6;
  /* the top of the square, where the drops land */
  function topOf(R) { return PLATE - (R ? R.h : 4) - 3; }
  /* drop i, t seconds in: falling (its y), or landed (null), or not yet let go (-1) */
  function dropAt(R, i, t) {
    var s = t - DROPT[i];
    if (s < 0) return -1;
    if (s >= FALL) return null;
    var f = s / FALL; return TIP + (topOf(R) - TIP) * f * f;
  }
  /* how long drop i has been down, t seconds in (0 if it has not landed) */
  function downFor(i, t) { return Math.max(0, t - DROPT[i] - FALL); }
  /* on something absorbent, the wet patch a landed drop makes: its size */
  function patchAt(R, i, t) {
    var d = downFor(i, t);
    if (!R || !R.absorbent || d <= 0) return 0;
    var f = Math.min(1, d / 0.9); return 7 + 27 * (1 - (1 - f) * (1 - f));
  }
  /* the drop itself, sitting on top: how tall it is (on something absorbent
     it sinks in and is gone in a moment; on the rest it stays as a bead) */
  function beadAt(R, i, t) {
    var d = downFor(i, t);
    if (!R || d <= 0) return 0;
    if (R.absorbent) return Math.max(0, 7 * (1 - d / 0.35));
    return 7;
  }

  /* ------------------------------------------------------------------ */
  var SK = GG.Soak = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, soak: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TRIES: TRIES, GUESS: GUESS, QS: QS, RUN: RUN, HOLD: HOLD, DROPT: DROPT, FALL: FALL, LAND: LAND,
    rightGuess: rightGuess, order: order, dropAt: dropAt, patchAt: patchAt, beadAt: beadAt, topOf: topOf,
    data: function () {
      var d = GG.Save.data;
      if (!d.soak || typeof d.soak !== 'object') d.soak = {};
      var s = d.soak;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.soak; return s && typeof s === 'object' ? s : null; },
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
      var stamp = GG.stationStamp(31);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber', 'Cabbage', 'Layers', 'Balloon', 'Pendulum', 'Heli', 'Tele', 'Tub', 'Pepper', 'Chroma', 'Ramp', 'Bulb', 'Dissolve', 'Magnet'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(31); return this._spot; }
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
      /* v1.98.1: a spot already known to be no good for any table is passed
         over before asking how near it is to the other things to do */
      var KN = GG.spotSharedLists(W);
      var tryAt = function (x, y, bm, kind, idx) {
        if (KN[kind][idx] === null) return null;
        if (!GG.clearOf(others, x, y)) return null;
        return GG.spotShared(W, kind, idx, function () { return still(x, y, bm); });
      };
      for (var k = span[0]; k < span[1] && !found; k++) {
        if (RB && (bk = RB[k]) !== undefined && !OKB[bk]) continue;
        var kk = k, un = tryAt(H.x + cand[k][1], H.y + cand[k][2], function () { return GG.ringBiome(W, kk); }, 'ring', k);
        if (un) { found = { x: H.x + cand[k][1], y: H.y + cand[k][2] }; under = un; }
      }
      /* the ring round the house is full by now (thirty-one things to do
         share it), so if no spot is left there the frame looks a little
         further out, from 1100 px, in the same order as the others; the
         soak test looks out to 1600 px, as the space to 1340 px is full too */
      if (!found) {
        var far = GG.outerRing();
        for (var q = 0; q < far.n && !found; q++) {
          var fx = H.x + far.dx[q], fy = H.y + far.dy[q];
          var un2 = tryAt(fx, fy, function () { return W.biomeAt(fx, fy); }, 'outer', q);
          if (un2) { found = { x: fx, y: fy }; under = un2; }
        }
      }
      this._spotProps = W.props; this._spotKey = key;
      this._spot = found || { x: H.x - 1180, y: H.y + 300 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(31);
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
    labelOf: function () { return ['TRY', 'soak test']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the soak test' : 'Tap to look at today\u2019s soak tests';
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
      GG.UI.toast('Near here there is a dropper of water and some squares of paper, cloth and foil. Which will soak the water up?', 6000);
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
    /* a little table with a saucer, a square of cloth and a dropper bottle, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 50;
      cv.width = 52 * S; cv.height = 54 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        /* the table */
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        /* the saucer, with a square of felt on it and a wet blue patch */
        c.fillStyle = '#f4f2ec'; ell(c, -6, -15, 12, 3);
        c.fillStyle = '#5aa05a'; c.fillRect(-13, -17.5, 14, 3);
        c.fillStyle = 'rgba(40,90,190,0.45)'; ell(c, -7, -16.5, 4, 1.2);
        /* the little bottle of blue water and its dropper */
        c.fillStyle = 'rgba(120,170,235,0.85)'; c.fillRect(9, -24, 8, 10);
        c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillRect(10, -23, 2, 8);
        c.fillStyle = '#d8402e'; c.fillRect(10.5, -30, 5, 6);
        c.fillStyle = '#e8eef2'; c.fillRect(12, -36, 2, 6);
        /* a few squares waiting their turn: foil, kitchen roll */
        c.fillStyle = '#d8dce2'; c.fillRect(-19, -16, 5, 2);
        c.fillStyle = '#fbfbf6'; c.fillRect(2, -16, 5, 2);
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
      GG.UI.open('screen-soak');
      var body = document.querySelector('#screen-soak .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('ab-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('ab-stage');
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
      var ask = R ? (n === 1 ? ' The dropper is full of water with a little blue food colouring in it, so it shows. Each try, a square of something is put on the saucer and three drops fall on it.' : '') + ' Try ' + n + ' of 3: ' + R.set + ' Will it soak the water up, or will the drops stay on top?' : '';
      if (v.stage === 'run') this.say('Drip, drip, drip\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about soaking up:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about soaking up:' : 'Those were today\u2019s tries. Come back tomorrow to test three more things.');
      this.renderButtons();
      var note = GG.$('ab-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of tries: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('ab-facts');
      if (fl && !fl.children.length) GG.SOAK_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('ab-guess'), pick = GG.$('ab-pick'), acts = GG.$('ab-acts');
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
        if (Q) GG.answerOrder('soak-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-soak'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('ab-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the garden behind, and the table */
      var g = c.createLinearGradient(0, 0, 0, 330);
      g.addColorStop(0, '#cfe9f8'); g.addColorStop(1, '#e6f2e2');
      c.fillStyle = g; c.fillRect(0, 0, CW, 330);
      c.fillStyle = '#9ccc7a'; ell(c, 110, 290, 190, 60); ell(c, 500, 294, 200, 64);
      c.fillStyle = '#c49a68'; c.fillRect(0, 318, CW, CH - 318);
      c.fillStyle = '#a87c50'; c.fillRect(0, 318, CW, 4);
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
      var tt = t < 0 ? 0 : t, top = topOf(R);
      /* the stand that holds the dropper */
      c.fillStyle = '#8a6440'; c.fillRect(500, 40, 14, 280); c.fillRect(MX - 10, 34, 524 - MX, 12);
      c.fillStyle = '#6e4e30'; c.fillRect(480, 306, 54, 14);
      /* the saucer */
      c.fillStyle = 'rgba(80,50,20,0.18)'; ell(c, MX, 318, 170, 9);
      c.fillStyle = '#e6e2d8'; ell(c, MX, PLATE + 6, 150, 13);
      c.fillStyle = '#f8f6f0'; ell(c, MX, PLATE + 2, 150, 12);
      c.fillStyle = '#ece8de'; ell(c, MX, PLATE + 2, 110, 8);
      /* the square on test, with the wet patches the drops have made */
      var P = [];
      for (i = 0; i < 3; i++) P.push(patchAt(R, i, tt));
      thing(c, R, MX, PLATE, P);
      /* the drops: beads sitting on top, and any still falling */
      for (i = 0; i < 3; i++) {
        var bh = beadAt(R, i, tt), bx = MX + LAND[i];
        if (bh > 0.2) {
          var bw = R.absorbent ? 9 : 10;
          c.fillStyle = 'rgba(20,40,90,0.18)'; ell(c, bx + 2, top + 1, bw + 1, 3);
          c.fillStyle = 'rgba(70,130,225,0.82)';
          c.beginPath(); c.ellipse(bx, top, bw, bh, 0, Math.PI, TAU); c.closePath(); c.fill();
          c.fillStyle = 'rgba(255,255,255,0.75)'; ell(c, bx - bw * 0.35, top - bh * 0.6, 2.4, Math.max(0.6, bh * 0.22));
        }
        var dy = dropAt(R, i, tt);
        if (dy !== null && dy >= 0) {
          c.fillStyle = 'rgba(70,130,225,0.9)';
          c.beginPath(); c.moveTo(bx, dy - 12); c.quadraticCurveTo(bx + 6, dy - 3, bx, dy); c.quadraticCurveTo(bx - 6, dy - 3, bx, dy - 12); c.fill();
          c.fillStyle = 'rgba(255,255,255,0.7)'; ell(c, bx - 1.5, dy - 5, 1.2, 2);
        }
      }
      /* the dropper: its glass tube, the blue water in it and the rubber
         bulb, squeezed a little as each drop is let go; it moves along to
         where the next drop will land */
      var k = 0;
      for (i = 0; i < 3; i++) if (tt >= DROPT[i]) k = i;
      var nx = MX + LAND[Math.min(2, k + (tt >= DROPT[k] + 0.5 ? 1 : 0))], px = MX + LAND[k];
      var mv = tt >= DROPT[k] + 0.5 && k < 2 ? Math.min(1, (tt - DROPT[k] - 0.5) / 0.3) : 0;
      var dx = px + (nx - px) * mv * mv * (3 - 2 * mv);
      var sq = 0;
      for (i = 0; i < 3; i++) { var s2 = tt - DROPT[i]; if (s2 > -0.15 && s2 < 0.15) sq = Math.max(sq, 1 - Math.abs(s2) / 0.15); }
      c.strokeStyle = '#6a5a44'; c.lineWidth = 2; c.beginPath(); c.moveTo(dx, 46); c.lineTo(dx, 54); c.stroke();
      c.fillStyle = '#d8402e'; c.beginPath(); c.ellipse(dx, 66, 11 - sq * 3, 13, 0, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, dx - 4, 61, 3, 5);
      c.fillStyle = 'rgba(235,245,250,0.85)'; c.fillRect(dx - 5, 78, 10, TIP - 80);
      var gone = 0; for (i = 0; i < 3; i++) if (tt >= DROPT[i]) gone++;
      c.fillStyle = 'rgba(70,130,225,0.75)'; c.fillRect(dx - 3.5, 86 + gone * 9, 7, TIP - 88 - gone * 9);
      c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(dx - 4, 80, 2, TIP - 84);
      c.fillStyle = 'rgba(235,245,250,0.85)'; c.beginPath(); c.moveTo(dx - 5, TIP - 2); c.lineTo(dx, TIP + 3); c.lineTo(dx + 5, TIP - 2); c.closePath(); c.fill();
      /* what is on test */
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '800 14px Nunito, sans-serif'; c.fillStyle = '#5a3c20';
      c.fillText(tt >= RUN ? R.name + (R.absorbent ? ': it soaks the water up' : ': the drops stay on top') : R.name, 260, 364);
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
      document.querySelectorAll('[data-close="screen-soak"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  /* how far it keeps from the others, as a part of their usual distance */
  var FAR = 0.5;



  /* the top face of a flat square lying with its bottom at y, top at t */
  function face(c, x, t) {
    c.beginPath(); c.moveTo(x - 96, t + 6); c.lineTo(x + 104, t + 6); c.lineTo(x + 92, t - 12); c.lineTo(x - 84, t - 12); c.closePath();
  }
  /* each thing to test, lying on the saucer whose top is at y, with the
     wet patches the drops have made (P: their sizes, 0 for none yet) */
  function thing(c, R, x, y, P) {
    var h = R.h, t = y - h - 3, i, j, wool = R.id === 'wool';
    c.save();
    switch (R.id) {
      case 'roll':
        c.fillStyle = '#e6e5dc'; c.fillRect(x - 96, t + 6, 200, h);
        c.fillStyle = '#fbfbf6'; face(c, x, t); c.fill();
        c.fillStyle = '#e6e6dc';
        for (j = 0; j < 3; j++) for (i = 0; i < 14; i++) ell(c, x - 80 + i * 12.5 + j * 4 - j * 1.5, t + 1 - j * 5.5, 1.6, 0.8);
        break;
      case 'wool':
        c.fillStyle = '#e8e8ea';
        for (i = 0; i < 7; i++) ell(c, x - 72 + i * 24, y - 6 + (i % 2) * 2, 26, 10);
        c.fillStyle = '#fbfbfd';
        for (i = 0; i < 8; i++) ell(c, x - 80 + i * 23, t + 6 + (i % 3) * 2, 22, 13);
        for (i = 0; i < 5; i++) ell(c, x - 50 + i * 25, t - 2 + (i % 2) * 3, 20, 10);
        c.fillStyle = 'rgba(200,205,215,0.5)';
        for (i = 0; i < 9; i++) ell(c, x - 76 + i * 19, t + 12 + (i % 2) * 4, 6, 2);
        break;
      case 'tissue':
        c.fillStyle = '#ead0d8'; c.fillRect(x - 96, t + 6, 200, h);
        c.fillStyle = '#f7e6ec'; face(c, x, t); c.fill();
        c.strokeStyle = 'rgba(210,170,185,0.6)'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(x - 60, t + 5); c.lineTo(x - 40, t - 10); c.moveTo(x + 20, t + 5); c.lineTo(x + 46, t - 11); c.moveTo(x - 10, t - 6); c.lineTo(x + 60, t - 2); c.stroke();
        break;
      case 'felt':
        c.fillStyle = '#3f8044'; c.fillRect(x - 96, t + 6, 200, h);
        c.fillStyle = '#5aa05a'; face(c, x, t); c.fill();
        c.fillStyle = 'rgba(140,200,130,0.5)';
        for (i = 0; i < 40; i++) c.fillRect(x - 84 + (i * 37) % 176, t - 10 + (i * 13) % 15, 1.5, 1.5);
        break;
      case 'sponge':
        c.fillStyle = '#e0b432'; c.fillRect(x - 96, t + 6, 200, h);
        c.fillStyle = '#f4d24e'; face(c, x, t); c.fill();
        c.fillStyle = 'rgba(190,140,30,0.55)';
        for (i = 0; i < 26; i++) ell(c, x - 84 + (i * 41) % 180, t - 9 + (i * 7) % 13, 2.2 + (i % 3) * 0.8, 1.1);
        for (i = 0; i < 20; i++) ell(c, x - 90 + (i * 53) % 190, t + 10 + (i * 11) % (h - 6), 1.8 + (i % 2), 2);
        break;
      case 'bag':
        c.fillStyle = 'rgba(200,220,240,0.6)'; c.fillRect(x - 96, t + 6, 200, h);
        c.fillStyle = 'rgba(232,242,252,0.72)'; face(c, x, t); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.8)'; c.fillRect(x - 60, t - 6, 50, 2); c.fillRect(x + 20, t - 1, 60, 1.5);
        c.strokeStyle = 'rgba(150,180,210,0.6)'; c.lineWidth = 1; face(c, x, t); c.stroke();
        break;
      case 'foil':
        c.fillStyle = '#aab0b8'; c.fillRect(x - 96, t + 6, 200, h);
        c.fillStyle = '#d8dce2'; face(c, x, t); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.7)';
        for (i = 0; i < 9; i++) { c.beginPath(); c.moveTo(x - 80 + i * 20, t + 4); c.lineTo(x - 70 + i * 20, t - 9); c.lineTo(x - 66 + i * 20, t - 8); c.lineTo(x - 76 + i * 20, t + 4); c.closePath(); c.fill(); }
        break;
      case 'wax':
        c.fillStyle = '#ddd0b0'; c.fillRect(x - 96, t + 6, 200, h);
        c.fillStyle = 'rgba(246,238,214,0.92)'; face(c, x, t); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.65)'; c.fillRect(x - 50, t - 5, 70, 2); c.fillRect(x + 30, t - 9, 40, 1.5);
        break;
    }
    /* the wet patches, darker where the water has soaked in; on a thick
       sponge or cotton wool the water soaks down into it too */
    c.save();
    if (wool) { c.beginPath(); c.ellipse(x, t + 4, 98, 17, 0, 0, TAU); } else face(c, x, t);
    c.clip();
    for (i = 0; i < 3; i++) if (P[i] > 0) {
      c.fillStyle = 'rgba(30,80,190,0.34)'; ell(c, x + LAND[i], t - 1, P[i] * 1.35, P[i] * 0.42);
      c.fillStyle = 'rgba(30,80,190,0.16)'; ell(c, x + LAND[i], t - 1, P[i] * 1.6, P[i] * 0.52);
    }
    c.restore();
    if (R.absorbent && h > 10) for (i = 0; i < 3; i++) if (P[i] > 0) {
      var dn = Math.min(1, P[i] / 34) * (h + 2);
      c.fillStyle = 'rgba(30,80,190,0.22)'; ell(c, x + LAND[i], t + 6 + dn * 0.5, P[i] * 0.9, dn * 0.5);
    }
    c.restore();
  }
  void SK;
})(window.GG = window.GG || {});
