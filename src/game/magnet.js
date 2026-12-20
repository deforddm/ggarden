/* Guin's Garden - v1.101: The magnet test.

   A little table with a strong bar magnet on a string, held over a tray,
   and eight things to test: an iron nail, a steel paper clip, a steel food
   tin, a steel screw, an aluminium drinks can, a strip of kitchen foil, a
   silver ring and a wooden spoon. Each day there are three to try, one at
   a time (at least one that is magnetic and one that is not, each day).
   Before each one she says whether the magnet will pick it up or not, then
   the magnet is lowered over it. It is a game about magnetic and
   non-magnetic materials.

   Every fact was checked (December 2026):
   - Brookhaven National Laboratory, "Marvelous Magnets": "Metal materials
     will only be magnetic if they contain iron, nickel, or cobalt"; "Steel
     is an alloy made with iron"; "Magnets have two different poles, south
     and north"; "south-south and north-north will repel, south-north will
     attract".
   - Oak National Academy, KS2 science, "Magnetic and non-magnetic
     materials": "Magnetic materials will be attracted to a magnet and
     non-magnetic materials will not"; "Magnetic materials always contain
     metal, but not all metals are magnetic"; "Iron is magnetic, so is steel
     because it contains iron"; "Most other metals are not magnetic"; silver
     is non-magnetic; "Magnets are used to separate magnetic materials from
     non-magnetic materials at recycling centres and scrap yards"; a common
     mistake is thinking "All metals and silver coloured objects are
     magnetic".
   - Centre for Industry Education Collaboration (University of York),
     "Marvellous magnets", teachers' notes: "all food and drinks cans are
     either made of steel or aluminium"; "magnets are used in the recycling
     process to separate steel and iron from other types of waste";
     "magnetic forces work through other materials".
   - University of Illinois, Physics Van, "What can Magnets be Made Of?":
     "The most common magnetic metals are iron, nickel, and cobalt";
     "Aluminum isn't magnetic".
   - Western Power Distribution, Power KS2 Factsheet 6: "aluminium (kitchen
     foil)".

   How it is drawn is the game's own: a picture of what happens.

   Sparkles: 1 for each day's three tries, 1 more when all three guesses
   were right, and 1 for each of seven questions answered (one a day, after
   the tries). Saved: Save.data.magnet = { days, right (days with all three
   right), best, day, got (that day's guesses), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the dissolving glass */
  var WAIT = 945;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* what she can say about a try */
  var GUESS = [
    { id: 'yes', name: 'It picks it up' },
    { id: 'no', name: 'It does not' }
  ];
  /* the eight things to test; magnetic: whether the magnet picks it up */
  var TRIES = [
    { id: 'nail', name: 'Iron nail', h: 10, magnetic: true,
      set: 'An iron nail lies in the tray, and the magnet is lowered over it.',
      says: 'The magnet picks it up! Iron is magnetic.' },
    { id: 'clip', name: 'Paper clip', h: 8, magnetic: true,
      set: 'A steel paper clip lies in the tray, and the magnet is lowered over it.',
      says: 'The magnet picks it up! Steel is magnetic, because it is made with iron.' },
    { id: 'tin', name: 'Food tin', h: 62, magnetic: true,
      set: 'An empty steel food tin lies in the tray, and the magnet is lowered over it.',
      says: 'The magnet picks it up! The tin is made of steel, and steel contains iron, so it is magnetic.' },
    { id: 'screw', name: 'Screw', h: 12, magnetic: true,
      set: 'A steel screw lies in the tray, and the magnet is lowered over it.',
      says: 'The magnet picks it up! The screw is steel, so it is magnetic.' },
    { id: 'can', name: 'Drinks can', h: 74, magnetic: false,
      set: 'An empty aluminium drinks can lies in the tray, and the magnet is lowered over it.',
      says: 'It stays in the tray. The can is made of aluminium, and aluminium is not magnetic, even though it is a metal.' },
    { id: 'foil', name: 'Kitchen foil', h: 8, magnetic: false,
      set: 'A strip of kitchen foil lies in the tray, and the magnet is lowered over it.',
      says: 'It stays in the tray. Kitchen foil is aluminium, and aluminium is not magnetic.' },
    { id: 'ring', name: 'Silver ring', h: 14, magnetic: false,
      set: 'A silver ring lies in the tray, and the magnet is lowered over it.',
      says: 'It stays in the tray. Silver is a metal, but it is not magnetic. Not every shiny metal is!' },
    { id: 'spoon', name: 'Wooden spoon', h: 14, magnetic: false,
      set: 'A wooden spoon lies in the tray, and the magnet is lowered over it.',
      says: 'It stays in the tray. Wood is not a metal, and only some metals are magnetic.' }
  ];

  var QS = [
    { id: 'what', q: 'What is a magnetic material?',
      opts: ['A material that is pulled towards a magnet', 'Any material that is shiny', 'A material that is very heavy'], right: 0,
      why: 'Magnetic materials are attracted to a magnet. Non-magnetic materials are not.' },
    { id: 'metals', q: 'Are all metals magnetic?',
      opts: ['No, most metals are not magnetic', 'Yes, every metal is magnetic', 'Only gold is magnetic'], right: 0,
      why: 'Not all metals are magnetic. Iron is, and so is steel, but most other metals are not.' },
    { id: 'steel', q: 'Why is steel magnetic?',
      opts: ['Because it contains iron', 'Because it is shiny', 'Because it contains aluminium'], right: 0,
      why: 'Steel is made with iron, and iron is magnetic.' },
    { id: 'three', q: 'Which are the most common magnetic metals?',
      opts: ['Iron, nickel and cobalt', 'Gold, silver and copper', 'Aluminium, tin and zinc'], right: 0,
      why: 'The most common magnetic metals are iron, nickel and cobalt. A metal is only magnetic if it contains one of them.' },
    { id: 'cans', q: 'How does a recycling centre sort steel cans from aluminium cans?',
      opts: ['With a big magnet, which picks up the steel ones', 'By how loud they rattle', 'By weighing every can'], right: 0,
      why: 'Steel is magnetic and aluminium is not, so magnets are used to pick the steel out.' },
    { id: 'poles', q: 'What happens when the north poles of two magnets meet?',
      opts: ['They push each other away', 'They pull together', 'Nothing at all'], right: 0,
      why: 'Two north poles, or two south poles, push each other away. A north pole and a south pole pull together.' },
    { id: 'through', q: 'Can a magnet pull a paper clip through a sheet of paper?',
      opts: ['Yes, magnetic forces work through other materials', 'No, paper stops it completely', 'Only if the paper is wet'], right: 0,
      why: 'Magnetic forces work through other materials, like paper, as long as the magnet is close enough.' }
  ];

  GG.MAGNET_FACTS = [
    'Magnetic materials are attracted to a magnet. Non-magnetic materials are not.',
    'Magnetic materials always contain metal, but not all metals are magnetic. Most metals are not.',
    'Iron is magnetic, and so is steel, because steel is made with iron. The most common magnetic metals are iron, nickel and cobalt.',
    'Aluminium is not magnetic, so a magnet will not pick up a drinks can made of aluminium, or kitchen foil.',
    'Food and drinks cans are made of steel or of aluminium. Recycling centres use magnets to pick out the steel ones.',
    'A magnet has two poles, north and south. Two north poles, or two south poles, push each other away; a north and a south pull together.',
    'Magnetic forces work through other materials, like paper, as long as the magnet is close enough.',
    'Try it with a grown-up: go round the kitchen with a fridge magnet. Which metal things does it stick to, and which does it not?'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function guessOf(id) { for (var i = 0; i < GUESS.length; i++) if (GUESS[i].id === id) return GUESS[i]; return null; }
  function tryOf(id) { for (var i = 0; i < TRIES.length; i++) if (TRIES[i].id === id) return TRIES[i]; return null; }
  /* today's three, in a new order every day, with at least one that is
     magnetic and one that is not */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('magnet-order', TRIES.length) : [0, 4, 1, 5, 2, 6, 3, 7];
    var a = o.slice(0, 3).map(function (k) { return TRIES[k]; }), i;
    if (a[0].magnetic === a[1].magnetic && a[1].magnetic === a[2].magnetic) {
      for (i = 3; i < o.length; i++) if (TRIES[o[i]].magnetic !== a[0].magnetic) { a[2] = TRIES[o[i]]; break; }
    }
    return a;
  }
  function rightGuess(R) { return R.magnetic ? 'yes' : 'no'; }
  /* on the card: the top of the tray, where things lie, and the magnet's
     resting height; it comes down until it touches the thing on test */
  var TRAY = 300, MX = 300, MTOP = 90;
  /* the times in a try, in seconds: down, a moment, back up */
  var HOLD = 2.2, RUN = 3.2, DOWN = 1.0, WAITB = 1.4;
  function lowOf(R) { return TRAY - (R ? R.h : 10) - 2; }
  /* the magnet's bottom, t seconds in */
  function magnetAt(R, t) {
    var lo = lowOf(R);
    if (t <= 0) return MTOP;
    if (t < DOWN) { var f = t / DOWN; return MTOP + (lo - MTOP) * f * f * (3 - 2 * f); }
    if (t < WAITB) return lo;
    var g = Math.min(1, (t - WAITB) / (RUN - WAITB - 0.4)); return lo - (lo - MTOP) * g * g * (3 - 2 * g);
  }
  /* how far the thing has been lifted off the tray, t seconds in: a
     magnetic one jumps up to the magnet as it comes near, and goes with it */
  function liftAt(R, t) { if (!R || !R.magnetic || t < DOWN * 0.8) return 0; return Math.max(0, lowOf(R) - magnetAt(R, t) + 2); }

  /* ------------------------------------------------------------------ */
  var MG = GG.Magnet = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, magnet: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TRIES: TRIES, GUESS: GUESS, QS: QS, RUN: RUN, HOLD: HOLD, DOWN: DOWN, WAITB: WAITB, MTOP: MTOP,
    rightGuess: rightGuess, order: order, magnetAt: magnetAt, liftAt: liftAt, lowOf: lowOf,
    data: function () {
      var d = GG.Save.data;
      if (!d.magnet || typeof d.magnet !== 'object') d.magnet = {};
      var s = d.magnet;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.magnet; return s && typeof s === 'object' ? s : null; },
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
      var stamp = GG.stationStamp(30);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber', 'Cabbage', 'Layers', 'Balloon', 'Pendulum', 'Heli', 'Tele', 'Tub', 'Pepper', 'Chroma', 'Ramp', 'Bulb', 'Dissolve'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(30); return this._spot; }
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
      /* the ring round the house is full by now (thirty things to do
         share it), so if no spot is left there the frame looks a little
         further out, from 1100 px, in the same order as the others; the
         magnet test looks out to 1600 px, as the space to 1340 px is full too */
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
      GG.spotRuns++; this._spotStamp = GG.stationStamp(30);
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
    labelOf: function () { return ['TRY', 'magnet test']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the magnet test' : 'Tap to look at today\u2019s magnet tries';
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
      GG.UI.toast('Near here there is a magnet hanging on a string over a tray. Which things will it pick up?', 6000);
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
    /* a little table with a stand, a magnet on a string and a tray, painted once */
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
        /* the tray */
        c.fillStyle = '#e8eef2'; c.fillRect(-16, -17, 24, 3);
        c.fillStyle = '#9aa0a8'; c.fillRect(-6, -18, 8, 1.5);
        /* the stand and the magnet on its string */
        c.fillStyle = '#8a6440'; c.fillRect(13, -40, 2.5, 26); c.fillRect(-4, -40, 19, 2.5);
        c.strokeStyle = '#6a5a44'; c.lineWidth = 0.6; c.beginPath(); c.moveTo(-2, -38); c.lineTo(-2, -31); c.stroke();
        c.fillStyle = '#d8402e'; c.fillRect(-8, -31, 6, 5);
        c.fillStyle = '#3a6ad0'; c.fillRect(-2, -31, 6, 5);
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
      GG.UI.open('screen-magnet');
      var body = document.querySelector('#screen-magnet .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('mg-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('mg-stage');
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
      var ask = R ? (n === 1 ? ' The bar magnet hangs on a string over the tray. Each try, something is put in the tray and the magnet is lowered over it.' : '') + ' Try ' + n + ' of 3: ' + R.set + ' Will the magnet pick it up, or not?' : '';
      if (v.stage === 'run') this.say('Down comes the magnet\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about magnets:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about magnets:' : 'Those were today\u2019s tries. Come back tomorrow to test three more things.');
      this.renderButtons();
      var note = GG.$('mg-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of tries: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('mg-facts');
      if (fl && !fl.children.length) GG.MAGNET_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('mg-guess'), pick = GG.$('mg-pick'), acts = GG.$('mg-acts');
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
        if (Q) GG.answerOrder('magnet-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-magnet'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('mg-stage');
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
      var tt = t < 0 ? 0 : t, mb = magnetAt(R, tt), up = liftAt(R, tt);
      /* the stand */
      c.fillStyle = '#8a6440'; c.fillRect(500, 40, 14, 280); c.fillRect(MX - 10, 34, 524 - MX, 12);
      c.fillStyle = '#6e4e30'; c.fillRect(480, 306, 54, 14);
      /* the tray */
      c.fillStyle = 'rgba(80,50,20,0.18)'; ell(c, MX, 318, 170, 8);
      c.fillStyle = '#dfe6ea'; c.fillRect(MX - 160, TRAY, 320, 16);
      c.fillStyle = '#b8c2c8'; c.fillRect(MX - 166, TRAY - 4, 332, 6);
      /* the thing on test, lifted when the magnet has it */
      thing(c, R, MX, TRAY - up);
      /* the string and the bar magnet: red north, blue south */
      c.strokeStyle = '#6a5a44'; c.lineWidth = 2; c.beginPath(); c.moveTo(MX, 46); c.lineTo(MX, mb - 34); c.stroke();
      c.fillStyle = 'rgba(40,30,20,0.18)'; c.fillRect(MX - 66, mb - 30, 136, 34);
      c.fillStyle = '#d8402e'; c.fillRect(MX - 70, mb - 34, 70, 34);
      c.fillStyle = '#3a6ad0'; c.fillRect(MX, mb - 34, 70, 34);
      c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(MX - 70, mb - 32, 140, 7);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '900 18px Nunito, sans-serif'; c.fillStyle = '#fff';
      c.fillText('N', MX - 35, mb - 16); c.fillText('S', MX + 35, mb - 16);
      /* a little pull showing, when the magnet has something */
      if (up > 0 && tt < RUN) {
        c.strokeStyle = 'rgba(255,220,80,0.8)'; c.lineWidth = 2;
        c.beginPath();
        for (i = 0; i < 3; i++) { var yy = mb + 6 + i * 2; c.moveTo(MX - 84 - i * 8, yy - 12); c.lineTo(MX - 76 - i * 8, yy); c.moveTo(MX + 84 + i * 8, yy - 12); c.lineTo(MX + 76 + i * 8, yy); }
        c.stroke();
      }
      /* what is on test */
      c.font = '800 14px Nunito, sans-serif'; c.fillStyle = '#5a3c20';
      c.fillText(tt >= RUN ? R.name + (R.magnetic ? ': the magnet picks it up' : ': it stays in the tray') : R.name, 260, 364);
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
      document.querySelectorAll('[data-close="screen-magnet"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  /* how far it keeps from the others, as a part of their usual distance */
  var FAR = 0.5;



  /* each thing to test, its bottom at (x, y) */
  function thing(c, R, x, y) {
    var h = R.h, i;
    c.save(); c.translate(x, y);
    switch (R.id) {
      case 'nail':
        c.fillStyle = '#8a8e96'; c.fillRect(-44, -8, 80, 5); c.fillRect(-48, -10, 6, 9);
        c.beginPath(); c.moveTo(36, -8); c.lineTo(46, -5.5); c.lineTo(36, -3); c.closePath(); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(-40, -8, 70, 1.5);
        break;
      case 'clip':
        c.strokeStyle = '#a8aeb8'; c.lineWidth = 2.5; c.beginPath();
        c.moveTo(-22, -1.5); c.lineTo(26, -1.5); c.arc(26, -4.5, 3, Math.PI / 2, -Math.PI / 2, true);
        c.lineTo(-26, -7.5); c.arc(-26, -4.5, 3, -Math.PI / 2, Math.PI / 2, true); c.lineTo(20, -1.5);
        c.stroke();
        break;
      case 'tin':
        c.fillStyle = '#b8bcc4'; c.fillRect(-26, -h, 52, h);
        c.fillStyle = '#e07a3a'; c.fillRect(-26, -h + 12, 52, h - 24);
        c.fillStyle = '#fff4dc'; c.fillRect(-14, -h + 24, 28, 14);
        c.fillStyle = '#9aa0a8'; for (i = 0; i < 3; i++) c.fillRect(-26, -h + 3 + i * 3, 52, 1); for (i = 0; i < 3; i++) c.fillRect(-26, -8 + i * 3, 52, 1);
        c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(-20, -h, 6, h);
        break;
      case 'screw':
        c.fillStyle = '#9aa0a8'; c.fillRect(-26, -10, 46, 8); c.fillRect(-32, -13, 8, 14);
        c.strokeStyle = '#6a7078'; c.lineWidth = 1.2; c.beginPath(); for (i = 0; i < 8; i++) { c.moveTo(-22 + i * 5.5, -10); c.lineTo(-19 + i * 5.5, -2); } c.stroke();
        c.fillStyle = '#9aa0a8'; c.beginPath(); c.moveTo(20, -10); c.lineTo(28, -6); c.lineTo(20, -2); c.closePath(); c.fill();
        break;
      case 'can':
        c.fillStyle = '#3a8ad0'; c.fillRect(-22, -h + 6, 44, h - 10);
        c.fillStyle = '#d0d4da'; c.fillRect(-20, -h, 40, 7); c.fillRect(-20, -5, 40, 5);
        c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-22, -h * 0.55); c.bezierCurveTo(-6, -h * 0.75, 6, -h * 0.35, 22, -h * 0.55); c.lineTo(22, -h * 0.45); c.bezierCurveTo(6, -h * 0.25, -6, -h * 0.65, -22, -h * 0.45); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(-16, -h + 6, 6, h - 10);
        break;
      case 'foil':
        c.fillStyle = '#d8dce2'; c.beginPath(); c.moveTo(-50, -2);
        for (i = 0; i <= 10; i++) c.lineTo(-50 + i * 10, -8 + (i % 2 ? 2 : -1));
        c.lineTo(50, 0); c.lineTo(-50, 0); c.closePath(); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.7)'; for (i = 0; i < 5; i++) c.fillRect(-44 + i * 20, -6, 10, 1.5);
        break;
      case 'ring':
        c.strokeStyle = '#d6dbe2'; c.lineWidth = 3.5; c.beginPath(); c.ellipse(0, -7, 15, 6, 0, 0, TAU); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 1; c.beginPath(); c.ellipse(0, -8, 13, 4.5, 0, Math.PI * 1.1, Math.PI * 1.8); c.stroke();
        break;
      case 'spoon':
        c.fillStyle = '#c89860'; c.fillRect(-26, -9, 82, 6); ell(c, -38, -7, 18, 8);
        c.fillStyle = 'rgba(255,240,210,0.35)'; ell(c, -40, -9, 10, 3); c.fillRect(-20, -8.5, 70, 1.5);
        break;
    }
    c.restore();
  }
  void MG;
})(window.GG = window.GG || {});
