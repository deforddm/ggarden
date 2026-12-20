/* Guin's Garden - v1.100: Will it dissolve?

   A little table with a tall glass of warm water, a teaspoon and six jars:
   sugar, salt, instant coffee, sand, flour and ground pepper. Each day
   there are three to try, one at a time, in a fresh glass of warm water
   (at least one that dissolves and one that does not, each day). Before
   each one she says whether it will dissolve or not, then a spoonful goes
   in and is stirred. It is a game about soluble and insoluble things.

   Every fact was checked (December 2026):
   - Science Sparks, "Which solids dissolve in water?" (Emma Vanstone):
     "We call substances that dissolve in water soluble"; "Substances that
     do not dissolve in water are called insoluble"; "When a soluble solid
     ( solute ) is mixed with a suitable liquid (solvent), it forms a
     solution"; "Things like salt, sugar and coffee dissolve in water";
     pepper and sand "will not dissolve even in hot water"; "Sand and flour
     are examples of insoluble substances"; a dissolved substance is "still
     there but has mixed with the water to make a transparent liquid called
     a solution"; soluble solids "usually dissolve faster and better in warm
     or hot water".
   - Science World (Vancouver), "Does it Dissolve?": "When a solid
     dissolves, it seems to disappear"; sugar "breaks down into tiny pieces,
     and dissolves in water"; "Rocks and sand do not dissolve in water-they
     sink to the bottom"; "The dissolved solid is still there; we just can't
     see it"; warm water "dissolves the sugar cubes faster than cold water".
   - Scientific American, Bring Science Home, "Salty Science: How to
     Separate Soluble Solutions" (with Science Buddies): "When a chemical is
     dissolved in a liquid, such as water, it creates a solution"; "Salt is
     soluble in water whereas sand is insoluble"; "If sand were soluble in
     water, we would not have beautiful sandy beaches!"; the dissolved salt
     goes through a coffee filter while the sand is caught; once the liquid
     has evaporated "the salt ... should have become apparent again".

   How it is drawn is the game's own: the grains, the cloud of flour and
   the pepper flakes are pictures of what happens, not to scale.

   Sparkles: 1 for each day's three tries, 1 more when all three guesses
   were right, and 1 for each of seven questions answered (one a day, after
   the tries). Saved: Save.data.dissolve = { days, right (days with all
   three right), best, day, got (that day's guesses), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the bulb tester */
  var WAIT = 915;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* what she can say about a try */
  var GUESS = [
    { id: 'yes', name: 'It dissolves' },
    { id: 'no', name: 'It does not dissolve' }
  ];
  /* the six things to try; dissolves: whether it does; col: its colour;
     how: 'sink' (sand), 'cloud' (flour) or 'float' (pepper) for the ones
     that do not, and tint for the colour a solution takes (coffee) */
  var TRIES = [
    { id: 'sugar', name: 'Sugar', dissolves: true, col: '#ffffff', light: true,
      set: 'A spoonful of sugar goes into a glass of warm water, and is stirred.',
      says: 'It dissolves! The sugar breaks into tiny pieces that you cannot see any more. It is still there, mixed into the water.' },
    { id: 'salt', name: 'Salt', dissolves: true, col: '#f4f6f8', light: true,
      set: 'A spoonful of salt goes into a glass of warm water, and is stirred.',
      says: 'It dissolves! Salt is soluble, so it mixes into the water and seems to disappear, though it is still there.' },
    { id: 'coffee', name: 'Instant coffee', dissolves: true, col: '#5a3418', tint: 'rgba(150,84,30,0.62)',
      set: 'A spoonful of instant coffee goes into a glass of warm water, and is stirred.',
      says: 'It dissolves! The granules disappear and the water turns brown, but you can still see through it. That is a solution.' },
    { id: 'sand', name: 'Sand', dissolves: false, col: '#d8b878', how: 'sink',
      set: 'A spoonful of sand goes into a glass of warm water, and is stirred.',
      says: 'It does not dissolve. Sand is insoluble, so it sinks to the bottom of the glass.' },
    { id: 'flour', name: 'Flour', dissolves: false, col: '#f6f2ea', light: true, how: 'cloud',
      set: 'A spoonful of flour goes into a glass of warm water, and is stirred.',
      says: 'It does not dissolve. Flour is insoluble, so the bits of flour are still there to see, however much you stir.' },
    { id: 'pepper', name: 'Pepper', dissolves: false, col: '#4a4038', how: 'float',
      set: 'A spoonful of ground pepper goes into a glass of warm water, and is stirred.',
      says: 'It does not dissolve. Pepper is insoluble, even in hot water, so the little flakes are still there to see.' }
  ];

  var QS = [
    { id: 'soluble', q: 'What does soluble mean?',
      opts: ['It dissolves in water', 'It floats on water', 'It melts in the sun'], right: 0,
      why: 'Substances that dissolve in water are called soluble, like sugar and salt.' },
    { id: 'insoluble', q: 'What does insoluble mean?',
      opts: ['It does not dissolve in water', 'It dissolves very fast', 'It turns water blue'], right: 0,
      why: 'Substances that do not dissolve in water are called insoluble, like sand and flour.' },
    { id: 'which', q: 'Which of these dissolves in water?',
      opts: ['Sugar', 'Sand', 'Pepper'], right: 0,
      why: 'Sugar dissolves in water. Sand and pepper do not, even in hot water.' },
    { id: 'where', q: 'When sugar dissolves in water, where does it go?',
      opts: ['It is still there, mixed into the water', 'It vanishes for ever', 'It turns into air'], right: 0,
      why: 'The dissolved sugar is still there; we just cannot see it.' },
    { id: 'warm', q: 'Do solids usually dissolve faster in warm water or in cold water?',
      opts: ['In warm water', 'In cold water', 'Just the same in both'], right: 0,
      why: 'Solids usually dissolve faster in warm or hot water than in cold water.' },
    { id: 'back', q: 'How can you get the salt back out of salty water?',
      opts: ['Let the water evaporate', 'Stir it faster', 'Add more water'], right: 0,
      why: 'When the water evaporates, the salt is left behind and you can see it again.' },
    { id: 'solution', q: 'What do you call a solid dissolved in a liquid?',
      opts: ['A solution', 'A shadow', 'A fossil'], right: 0,
      why: 'A solid dissolved in a liquid makes a solution. The solid is called the solute, and the liquid is called the solvent.' }
  ];

  GG.DISSOLVE_FACTS = [
    'Substances that dissolve in water are called soluble. Substances that do not dissolve are called insoluble.',
    'Salt, sugar and instant coffee dissolve in water. Sand, flour and pepper do not: sand and pepper will not dissolve even in hot water.',
    'When a solid dissolves it seems to disappear, but it is still there, mixed into the water. We just cannot see it.',
    'A solid dissolved in a liquid makes a solution. The solid is called the solute, and the liquid is called the solvent.',
    'Solids usually dissolve faster in warm water than in cold water.',
    'Sand does not dissolve, so it sinks to the bottom. If sand dissolved in water, there would be no sandy beaches!',
    'Pour salty, sandy water through a coffee filter, and the dissolved salt goes through while the sand is caught. When the water evaporates, the salt is left behind.',
    'Try it with a grown-up: stir a teaspoon of sugar into one glass of warm water and a teaspoon of sand into another. Which one can you still see?'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function guessOf(id) { for (var i = 0; i < GUESS.length; i++) if (GUESS[i].id === id) return GUESS[i]; return null; }
  function tryOf(id) { for (var i = 0; i < TRIES.length; i++) if (TRIES[i].id === id) return TRIES[i]; return null; }
  /* today's three, in a new order every day, with at least one that
     dissolves and one that does not */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('dissolve-order', TRIES.length) : [0, 3, 1, 4, 2, 5];
    var a = o.slice(0, 3).map(function (k) { return TRIES[k]; }), i;
    if (a[0].dissolves === a[1].dissolves && a[1].dissolves === a[2].dissolves) {
      for (i = 3; i < o.length; i++) if (TRIES[o[i]].dissolves !== a[0].dissolves) { a[2] = TRIES[o[i]]; break; }
    }
    return a;
  }
  function rightGuess(R) { return R.dissolves ? 'yes' : 'no'; }
  /* on the card: the glass, from its rim to its bottom, and the water line */
  var GX = 300, GTOP = 96, GBOT = 330, GW = 92, WTOP = 128;
  /* the times in a try, in seconds: the spoonful goes in, stirring, settling */
  var HOLD = 2.2, RUN = 3.6, POUR = 0.6, STIR = 2.4;
  /* how much of a soluble spoonful is left to see, 1 to 0, t seconds in */
  function left(R, t) {
    if (t <= POUR) return 1;
    if (!R.dissolves) return 1;
    var f = Math.min(1, (t - POUR) / (STIR - POUR + 0.4));
    return 1 - f * f * (3 - 2 * f);
  }
  /* how far an insoluble spoonful has settled, 0 to 1, t seconds in */
  function settle(R, t) { if (R.dissolves || t <= STIR - 0.6) return 0; return Math.min(1, (t - (STIR - 0.6)) / (RUN - STIR + 0.4)); }

  /* ------------------------------------------------------------------ */
  var DV = GG.Dissolve = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, dissolve: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TRIES: TRIES, GUESS: GUESS, QS: QS, RUN: RUN, HOLD: HOLD, POUR: POUR, STIR: STIR,
    rightGuess: rightGuess, order: order, left: left, settle: settle,
    data: function () {
      var d = GG.Save.data;
      if (!d.dissolve || typeof d.dissolve !== 'object') d.dissolve = {};
      var s = d.dissolve;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.dissolve; return s && typeof s === 'object' ? s : null; },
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
      var stamp = GG.stationStamp(29);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber', 'Cabbage', 'Layers', 'Balloon', 'Pendulum', 'Heli', 'Tele', 'Tub', 'Pepper', 'Chroma', 'Ramp', 'Bulb'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(29); return this._spot; }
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
      /* the ring round the house is full by now (twenty-nine things to do
         share it), so if no spot is left there the frame looks a little
         further out, from 1100 px, in the same order as the others; the
         dissolving glass looks out to 1600 px, as the space to 1340 px is full too */
      if (!found) {
        var far = GG.outerRing();
        for (var q = 0; q < far.n && !found; q++) {
          var fx = H.x + far.dx[q], fy = H.y + far.dy[q];
          var un2 = tryAt(fx, fy, function () { return W.biomeAt(fx, fy); }, 'outer', q);
          if (un2) { found = { x: fx, y: fy }; under = un2; }
        }
      }
      this._spotProps = W.props; this._spotKey = key;
      this._spot = found || { x: H.x + 1180, y: H.y - 300 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(29);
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
    labelOf: function () { return ['MIX', 'dissolving glass']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the dissolving glass' : 'Tap to look at today\u2019s dissolving tries';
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
      GG.UI.toast('Near here there is a little table with a glass of warm water and six jars. Which of them will dissolve?', 6000);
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
    /* a little table with a glass of water, a spoon and jars, painted once */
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
        /* the jars */
        var J = ['#ffffff', '#d8b878', '#5a3418'];
        for (var i = 0; i < 3; i++) {
          c.fillStyle = 'rgba(220,235,245,0.9)'; c.fillRect(-19 + i * 6, -21, 5, 7);
          c.fillStyle = J[i]; c.fillRect(-18.5 + i * 6, -18, 4, 4);
          c.fillStyle = '#c0504a'; c.fillRect(-19 + i * 6, -22, 5, 1.5);
        }
        /* the glass of water, and the spoon in it */
        c.fillStyle = 'rgba(200,228,245,0.55)'; c.fillRect(4, -30, 11, 16);
        c.fillStyle = 'rgba(150,200,235,0.75)'; c.fillRect(4.5, -26, 10, 11.5);
        c.strokeStyle = 'rgba(120,150,170,0.8)'; c.lineWidth = 0.6; c.strokeRect(4, -30, 11, 16);
        c.strokeStyle = '#a8aeb8'; c.lineWidth = 1; c.beginPath(); c.moveTo(12, -17); c.lineTo(16, -33); c.stroke();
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
      GG.UI.open('screen-dissolve');
      var body = document.querySelector('#screen-dissolve .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('dv-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('dv-stage');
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
      var ask = R ? (n === 1 ? ' Each try has a fresh glass of warm water and a spoonful of something from one of the jars.' : '') + ' Try ' + n + ' of 3: ' + R.set + ' Will it dissolve, or not?' : '';
      if (v.stage === 'run') this.say('In it goes, and round goes the spoon\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about dissolving:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about dissolving:' : 'Those were today\u2019s tries. Come back tomorrow to try three more.');
      this.renderButtons();
      var note = GG.$('dv-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of tries: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('dv-facts');
      if (fl && !fl.children.length) GG.DISSOLVE_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('dv-guess'), pick = GG.$('dv-pick'), acts = GG.$('dv-acts');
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
        if (Q) GG.answerOrder('dissolve-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-dissolve'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('dv-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the garden behind, and the table */
      var g = c.createLinearGradient(0, 0, 0, GBOT);
      g.addColorStop(0, '#cfe9f8'); g.addColorStop(1, '#e6f2e2');
      c.fillStyle = g; c.fillRect(0, 0, CW, GBOT);
      c.fillStyle = '#9ccc7a'; ell(c, 110, GBOT - 40, 190, 60); ell(c, 500, GBOT - 36, 200, 64);
      c.fillStyle = '#c49a68'; c.fillRect(0, GBOT, CW, CH - GBOT);
      c.fillStyle = '#a87c50'; c.fillRect(0, GBOT, CW, 4);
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
      var tt = t < 0 ? 0 : t, fresh = t < 0;
      /* the six jars, three each side, the one on test with its lid off */
      for (i = 0; i < TRIES.length; i++) jar(c, i < 3 ? 70 + i * 52 : 426 + (i - 3) * 52, GBOT, TRIES[i], TRIES[i] === R && !fresh);
      /* the water, tinted once coffee has dissolved */
      var top = WTOP, bot = GBOT - 10, half = function (y) { return GW - 8 - (y - GTOP) * 0.04; };
      c.save();
      c.beginPath(); c.moveTo(GX - half(top), top); c.lineTo(GX + half(top), top); c.lineTo(GX + half(bot), bot); c.lineTo(GX - half(bot), bot); c.closePath(); c.clip();
      c.fillStyle = 'rgba(170,215,240,0.55)'; c.fillRect(GX - GW, top, GW * 2, bot - top);
      if (R.tint && !fresh) { c.globalAlpha = 1 - left(R, tt); c.fillStyle = R.tint; c.fillRect(GX - GW, top, GW * 2, bot - top); c.globalAlpha = 1; }
      /* the spoonful in the water */
      if (!fresh && tt > POUR * 0.6) grains(c, R, tt, top, bot, half);
      c.restore();
      /* the glass itself */
      c.strokeStyle = 'rgba(110,140,160,0.85)'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(GX - GW, GTOP); c.lineTo(GX - GW + 10, GBOT - 2); c.lineTo(GX + GW - 10, GBOT - 2); c.lineTo(GX + GW, GTOP); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(GX - GW + 12, GTOP + 16, 8, GBOT - GTOP - 40);
      c.strokeStyle = 'rgba(110,140,160,0.5)'; c.lineWidth = 2; c.beginPath(); c.ellipse(GX, GTOP, GW, 8, 0, 0, TAU); c.stroke();
      /* the spoon: tipping the spoonful in, then stirring */
      spoon(c, R, fresh ? -1 : tt);
      /* what is on test */
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '800 14px Nunito, sans-serif'; c.fillStyle = '#5a3c20';
      c.fillText(tt >= RUN ? R.name + (R.dissolves ? ': it dissolves' : ': it does not dissolve') : R.name, 300, 372);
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
      document.querySelectorAll('[data-close="screen-dissolve"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  /* how far it keeps from the others, as a part of their usual distance */
  var FAR = 0.5;



  /* a fixed scatter of grains, the same every time: [x from -1 to 1, depth 0 to 1, size] */
  var DOTS = (function () {
    var d = [], s = 7;
    var rnd = function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    for (var i = 0; i < 70; i++) d.push([rnd() * 2 - 1, rnd(), 1.4 + rnd() * 1.8]);
    return d;
  })();
  /* the spoonful in the water, t seconds in; half(y) is the glass's half-width at y */
  function grains(c, R, t, top, bot, half) {
    var i, D, x, y, k = left(R, t), s = settle(R, t), stir = t > POUR && t < STIR, sw = stir ? (t - POUR) * 4.2 : 0;
    var fall = Math.min(1, Math.max(0, (t - POUR * 0.6) / 0.5));
    if (R.how === 'cloud') {
      /* a white cloud while it is stirred, that settles to a layer at the bottom */
      var a = (1 - s) * 0.55 * fall;
      c.fillStyle = 'rgba(250,248,240,' + a.toFixed(2) + ')'; c.fillRect(GX - GW, top + (bot - top) * s * 0.7, GW * 2, (bot - top) * (1 - s * 0.7));
      c.fillStyle = 'rgba(246,242,234,' + (0.4 + 0.5 * s).toFixed(2) + ')'; c.fillRect(GX - GW, bot - 4 - 10 * s, GW * 2, 4 + 10 * s);
    }
    if (R.how === 'sink' && s > 0) { c.fillStyle = R.col; c.fillRect(GX - GW, bot - 12 * s, GW * 2, 12 * s); }
    c.fillStyle = R.col;
    for (i = 0; i < DOTS.length; i++) {
      D = DOTS[i];
      if (R.dissolves && i / DOTS.length > k) continue;
      var r = D[2] * (R.dissolves ? 0.45 + 0.55 * k : 1);
      var depth = D[1] * fall;
      if (R.how === 'float') depth = i % 4 ? 0.02 + D[1] * 0.04 : depth + (1 - depth) * s;
      else if (!R.dissolves) depth = depth + (1 - depth) * s;
      y = top + 6 + depth * (bot - top - 12);
      var w = half(y) - 6, ang = Math.acos(Math.max(-1, Math.min(1, D[0]))) + sw * (0.6 + D[1] * 0.6);
      x = GX + Math.cos(ang) * w;
      if (R.how === 'sink' && s >= 1) continue;
      if (R.how === 'cloud' && i % 2) continue;
      /* pale grains get a soft edge, so they show against the water */
      if (R.light) { c.fillStyle = 'rgba(80,110,130,0.5)'; ell(c, x + 0.4, y + 0.5, r + 0.9, r * 0.8 + 0.9); c.fillStyle = R.col; }
      ell(c, x, y, r, r * 0.8);
    }
  }
  /* the spoon: over the glass tipping the spoonful in, then stirring, then resting in the glass */
  function spoon(c, R, t) {
    var x, y, a;
    if (t < 0) { x = GX + 40; y = GBOT + 22; a = 0; }
    else if (t < POUR) { var f = t / POUR; x = GX + 30 - 10 * f; y = GTOP - 26; a = -0.2 - f * 1.1; }
    else if (t < STIR) { var w = (t - POUR) * 4.2; x = GX + Math.cos(w) * 40; y = WTOP + 70 + Math.sin(w) * 10; a = -1.3; }
    else { x = GX + 40; y = WTOP + 60; a = -1.2; }
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = '#b8bcc4'; c.fillRect(0, -2.5, 120, 5);
    ell(c, -8, 0, 14, 9);
    if (t >= 0 && t < POUR * 0.8) { c.fillStyle = R.col; ell(c, -8, -2, 10, 5); }
    c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(6, -1.5, 100, 1.2);
    c.restore();
  }
  /* a jar of one of the six, on the table at (x, y); open: its lid is off */
  function jar(c, x, y, R, open) {
    c.fillStyle = 'rgba(80,50,20,0.18)'; ell(c, x, y + 4, 22, 5);
    c.fillStyle = 'rgba(225,238,246,0.9)'; c.fillRect(x - 18, y - 46, 36, 46);
    c.fillStyle = R.col; c.fillRect(x - 16, y - 28, 32, 26);
    if (R.how === 'float' || R.id === 'coffee') { c.fillStyle = 'rgba(255,255,255,0.25)'; for (var i = 0; i < 6; i++) c.fillRect(x - 13 + i * 5, y - 26 + (i % 3) * 7, 2, 2); }
    c.strokeStyle = 'rgba(120,150,170,0.8)'; c.lineWidth = 1.5; c.strokeRect(x - 18, y - 46, 36, 46);
    if (!open) { c.fillStyle = '#c0504a'; c.fillRect(x - 20, y - 52, 40, 7); }
    c.fillStyle = '#fffaf0'; c.fillRect(x - 15, y - 40, 30, 10);
    c.fillStyle = '#5a3c20'; c.font = '800 8px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(R.name === 'Instant coffee' ? 'Coffee' : R.name, x, y - 35);
  }
  void DV;
})(window.GG = window.GG || {});
