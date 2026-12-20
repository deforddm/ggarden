/* Guin's Garden - v1.94: The pepper dish.

   A white dish of water on a little table, with ground pepper sprinkled on
   top. Each day there are four tries. Two are with the pepper: a toothpick
   dipped in washing-up liquid touches the middle, and so does one dipped in
   cooking oil or in milk (a different one from day to day), in a new
   order each day. Then a fresh dish: a metal sewing pin is placed
   carefully on the water, and after that a few drops of washing-up liquid
   go in. Before each one she says what will happen. It is a game about
   surface tension.

   Every fact was checked (December 2026):
   - Science Buddies, "Dancing Spices: Use Surface Tension to Make Your
     Pepper Dance": "The pepper is able to float on the surface of the water
     because water molecules like to cling to one another"; "Soaps and
     cleaners are designed to break down the surface tension of water"; the
     pepper should "instantly dart away from the toothpick"; the water
     molecules "move away from the soap, carrying the pepper with them!"
   - Scientific American, "Use Surface Tension to Make Pepper Dance"
     (Bring Science Home): "Pepper is hydrophobic, which means water is not
     attracted to it"; "the oil and milk should have had very little or no
     effect on the pepper's behavior"; surface tension is "a property of a
     liquid that allows it to resist external forces"; "small insects with
     long legs walking around—on top of the water".
   - Scientific American, "Does It Sink or Float? Depends on the Soap"
     (Bring Science Home): a metal pin placed in the water floats, because
     "water molecules hold on to one another in a way that creates surface
     tension", which lets the surface "behave like a membrane which can
     even support the weight of small objects, such as water strider
     insects"; "adding the dish soap caused the pin to sink to the bottom
     of the bowl"; "Because the soap broke down the surface tension the
     water could no longer support the weight of the pin".

   How it is drawn is the game's own: a picture of what happens, not a
   measurement.

   Sparkles: 1 for each day's four tries, 1 more when all four guesses were
   right, and 1 for each of seven questions answered (one a day, after the
   tries). Saved: Save.data.pepper = { days, right (days with all four
   right), best, day, got (that day's guesses), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the sink or float tub */
  var WAIT = 795;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* what she can say, for the pepper and for the pin */
  var SAYS = {
    pepper: [{ id: 'move', name: 'The pepper will rush away' }, { id: 'stay', name: 'The pepper will stay put' }],
    pin: [{ id: 'float', name: 'It will float' }, { id: 'sink', name: 'It will sink' }]
  };
  /* everything she can try. fam: pepper or pin; right: what happens; tip:
     what the toothpick was dipped in */
  var TRIES = [
    { id: 'soap', fam: 'pepper', name: 'Soap', right: 'move', tip: '#7fd0c8',
      set: 'A toothpick dipped in washing-up liquid touches the middle of the peppery water.',
      says: 'The pepper darts away to the edges! Washing-up liquid breaks down the surface tension. The water molecules pull away from the soap to stay together, and carry the pepper with them.' },
    { id: 'oil', fam: 'pepper', name: 'Oil', right: 'stay', tip: '#e8c040',
      set: 'A toothpick dipped in cooking oil touches the middle of the peppery water.',
      says: 'The pepper hardly moves at all. Cooking oil does not make the pepper dart away the way washing-up liquid does.' },
    { id: 'milk', fam: 'pepper', name: 'Milk', right: 'stay', tip: '#ffffff',
      set: 'A toothpick dipped in milk touches the middle of the peppery water.',
      says: 'The pepper hardly moves at all. Milk does not make the pepper dart away the way washing-up liquid does.' },
    { id: 'pin', fam: 'pin', name: 'Pin', right: 'float',
      set: 'A fresh dish of water, with no pepper. A metal sewing pin is placed carefully on top of the water.',
      says: 'It floats, even though it is made of metal! Water molecules hold on to one another, so the top of the water behaves like a thin layer that can hold up small things.' },
    { id: 'pinsoap', fam: 'pin', name: 'Pin and soap', right: 'sink',
      set: 'Now a few drops of washing-up liquid go into the water next to the floating pin.',
      says: 'It sinks to the bottom. The washing-up liquid broke down the surface tension, so the water could no longer hold up the pin.' }
  ];

  var QS = [
    { id: 'float', q: 'Why can pepper float on top of water?',
      opts: ['Water molecules cling to one another', 'Pepper is full of air', 'The dish is very shallow'], right: 0,
      why: 'Water molecules like to cling to one another. That makes surface tension, which lets the pepper float on top.' },
    { id: 'soap', q: 'What does washing-up liquid do to the surface tension of water?',
      opts: ['It breaks it down', 'It makes it stronger', 'Nothing at all'], right: 0,
      why: 'Soaps and cleaners are made to break down the surface tension of water.' },
    { id: 'rush', q: 'Why does the pepper rush away from a soapy toothpick?',
      opts: ['The water pulls away from the soap and carries the pepper', 'The pepper does not like the smell', 'The toothpick pushes it'], right: 0,
      why: 'The water molecules move away from the soap to stay together, and they carry the pepper with them.' },
    { id: 'pin', q: 'A metal pin is placed carefully on top of some water. What can happen?',
      opts: ['It can float on top', 'It always sinks at once', 'It turns into rust straight away'], right: 0,
      why: 'Surface tension can hold up small things, so the pin can float, even though it is made of metal.' },
    { id: 'strider', q: 'Which of these can walk about on top of water?',
      opts: ['The pond skater, or water strider', 'The ladybird', 'The bumblebee'], right: 0,
      why: 'Surface tension can hold up small insects with long legs, like pond skaters, which are also called water striders.' },
    { id: 'hydro', q: 'Pepper is hydrophobic. What does that mean?',
      opts: ['Water is not attracted to it', 'It soaks up lots of water', 'It is very spicy'], right: 0,
      why: 'Hydrophobic means that water is not attracted to it.' },
    { id: 'sank', q: 'Why did the pin sink when washing-up liquid went into its water?',
      opts: ['The soap broke down the surface tension', 'The soap made the pin heavier', 'The soap pulled the pin down'], right: 0,
      why: 'The soap broke down the surface tension, so the water could no longer hold up the pin.' }
  ];

  GG.PEPPER_FACTS = [
    'Water molecules like to cling to one another. At the top of the water, this makes surface tension.',
    'Surface tension lets the top of the water behave like a thin layer that can hold up small, light things.',
    'Pepper is hydrophobic, which means that water is not attracted to it, so it floats on top.',
    'Soaps and cleaners are made to break down the surface tension of water.',
    'Touch peppery water with a toothpick dipped in washing-up liquid, and the pepper darts away to the edges. The water molecules move away from the soap to stay together, and carry the pepper with them.',
    'A toothpick dipped in cooking oil or in milk has very little effect on the pepper, or none at all.',
    'A metal pin placed carefully on water can float on top. Add some washing-up liquid and it sinks, because the water can no longer hold it up.',
    'Small insects with long legs, like pond skaters (also called water striders), can walk about on top of water.',
    'Try it with a grown-up: sprinkle ground pepper on a plate of water, then touch the middle with a toothpick dipped in washing-up liquid. Keep the pepper away from your eyes, and wash your hands afterwards.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function tryOf(id) { for (var i = 0; i < TRIES.length; i++) if (TRIES[i].id === id) return TRIES[i]; return null; }
  function optsOf(R) { return SAYS[R.fam]; }
  /* today's four: the soap and one of oil or milk, in either order, then the pin, then the pin with soap */
  function order() {
    var ctl = TRIES[1 + (GG.answerOrder ? GG.answerOrder('pepper-ctl', 2)[0] : 0)];
    var two = (GG.answerOrder ? GG.answerOrder('pepper-order', 2)[0] : 0) === 0 ? [TRIES[0], ctl] : [ctl, TRIES[0]];
    return two.concat([TRIES[3], TRIES[4]]);
  }
  function rightGuess(R) { return R.right; }
  /* on the card: the dish (seen a little from above), its water, and the table */
  var DX = 300, DY = 214, RX = 196, RY = 84, FLOOR = 352;
  /* the times in a try, in seconds */
  var T_IN = 0.6, T_ACT = 1.3, HOLD = 2.2, RUN = T_IN + T_ACT;
  /* the pepper: the same flakes every time, scattered over the water */
  var FLAKES = (function () {
    var a = 12345, out = [];
    function rnd() { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    for (var i = 0; i < 170; i++) {
      var r = Math.sqrt(rnd()) * 0.9, an = rnd() * TAU;
      out.push({ r: r, a: an, to: 0.9 + rnd() * 0.07, s: 1.1 + rnd() * 1.4, k: rnd() < 0.7 });
    }
    return out;
  })();

  /* ------------------------------------------------------------------ */
  var PP = GG.Pepper = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, pepper: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TRIES: TRIES, SAYS: SAYS, QS: QS, RUN: RUN, HOLD: HOLD,
    rightGuess: rightGuess, order: order, optsOf: optsOf,
    data: function () {
      var d = GG.Save.data;
      if (!d.pepper || typeof d.pepper !== 'object') d.pepper = {};
      var s = d.pepper;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.pepper; return s && typeof s === 'object' ? s : null; },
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
      var stamp = GG.stationStamp(25);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber', 'Cabbage', 'Layers', 'Balloon', 'Pendulum', 'Heli', 'Tele', 'Tub'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(25); return this._spot; }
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
      /* the ring round the house is full by now (twenty-six things to do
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
      this._spot = found || { x: H.x - 1180, y: H.y + 300 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(25);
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
      return s && x > s.x - 28 && x < s.x + 28 && y > s.y - 40 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['DIP', 'pepper dish']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the pepper dish' : 'Tap to look at today\u2019s pepper dish tries';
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
      GG.UI.toast('Near here there is a dish of water with pepper sprinkled on top. What will a soapy toothpick do to it?', 6000);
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
    /* a little table with a white dish of peppery water and a pepper pot, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 42;
      cv.width = 52 * S; cv.height = 46 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 22, 4.5);
        c.fillStyle = '#7a5434'; c.fillRect(-17, -14, 3, 16); c.fillRect(14, -14, 3, 16);
        c.fillStyle = '#a87c50'; c.fillRect(-20, -17, 40, 4);
        c.fillStyle = '#c49a68'; c.fillRect(-20, -17, 40, 1.5);
        /* the dish */
        c.fillStyle = '#d8dee4'; ell(c, -2, -18.5, 14, 4.6);
        c.fillStyle = '#ffffff'; ell(c, -2, -20, 14, 4.6);
        c.fillStyle = '#a8d4ec'; ell(c, -2, -20, 11.5, 3.4);
        c.fillStyle = '#3a3430';
        for (var k = 0; k < 14; k++) { var a = k * 2.4, d = (k % 5 + 1) * 1.9; c.fillRect(-2 + Math.cos(a) * d - 0.4, -20 + Math.sin(a) * d * 0.3 - 0.4, 0.8, 0.8); }
        /* the pepper pot */
        c.fillStyle = '#3a3a40'; c.fillRect(11, -28, 6, 10); c.fillStyle = '#9aa0a8'; c.fillRect(10.5, -31, 7, 3.5);
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 26, y - 42, 52, 46);
      if (this.busy()) {
        var tt = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(tt * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x, sy = y - 46;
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
      GG.UI.open('screen-pepper');
      var body = document.querySelector('#screen-pepper .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('pp-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('pp-stage');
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
      if (!v || v.stage !== 'guess' || !R || !this.canStart() || !optsOf(R).some(function (o) { return o.id === id; })) return;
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
      var n = this.score(G), all = n === 4, pay = PAY_DAY + (all ? PAY_GUESS : 0);
      D.days++; D.day = day();
      if (all) D.right++;
      if (n > D.best) D.best = n;
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done';
      v.said = (v.said ? v.said + ' ' : '') + 'That is all four tries. You said ' + n + ' of 4 right. \u2726 +' + pay + '.';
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
      var ask = R ? ' Try ' + n + ' of 4: ' + R.set + ' What will happen?' : '';
      if (v.stage === 'run') this.say('Watch closely\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about surface tension:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about surface tension:' : 'Those were today\u2019s tries. Come back tomorrow to try the pepper dish again.');
      this.renderButtons();
      var note = GG.$('pp-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of tries: ' + D.days + '. Days with all four right: ' + D.right + '. Best: ' + D.best + ' of 4. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('pp-facts');
      if (fl && !fl.children.length) GG.PEPPER_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('pp-guess'), pick = GG.$('pp-pick'), acts = GG.$('pp-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var R = v.stage === 'guess' ? this.nextTry() : null;
        gs.classList.toggle('hidden', !R);
        if (R) optsOf(R).forEach(function (G) { add(gs, G.name, '', function () { self.guess(G.id); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('pepper-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-pepper'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('pp-stage');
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
      c.fillStyle = '#7a5434'; c.fillRect(110, 300, 12, FLOOR - 296); c.fillRect(478, 300, 12, FLOOR - 296);
      c.fillStyle = '#a87c50'; c.fillRect(80, 286, 440, 16);
      c.fillStyle = '#c49a68'; c.fillRect(80, 286, 440, 4);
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
      var fresh = t < 0, act = fresh ? 0 : Math.max(0, Math.min(1, (t - T_IN) / T_ACT));
      /* the dish: its side, its rim, and the water in it */
      c.fillStyle = '#cfd7de'; ell(c, DX, DY + 22, RX + 16, RY + 10);
      c.fillStyle = '#f4f7fa'; ell(c, DX, DY + 6, RX + 16, RY + 10);
      c.fillStyle = '#ffffff'; ell(c, DX, DY, RX + 14, RY + 8);
      var wg = c.createRadialGradient(DX, DY, 10, DX, DY, RX);
      wg.addColorStop(0, '#bfe2f4'); wg.addColorStop(1, '#94c8e6');
      c.fillStyle = wg; ell(c, DX, DY, RX, RY);
      if (R.fam === 'pepper') this.drawPepper(c, R, t, act);
      else this.drawPin(c, R, t, act);
      /* what happened, under the dish */
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '800 14px Nunito, sans-serif'; c.fillStyle = '#3e5a2a';
      var ended = !fresh && t >= RUN;
      var said = R.fam === 'pepper' ? (R.right === 'move' ? 'The pepper darted away' : 'The pepper stayed put') : (R.right === 'float' ? 'The pin floats' : 'The pin sank');
      c.fillText(ended ? said : (R.fam === 'pepper' ? 'Pepper on water' : 'A fresh dish of water'), DX, FLOOR + 28);
      /* the four tries along the top, with a tick or a cross once done */
      var G = this.got(), O = order();
      c.font = '800 12px Nunito, sans-serif';
      for (i = 0; i < O.length; i++) {
        var r2 = O[i], tx = 90 + i * 140, has = r2.id in G, done = has && !(running && r2 === v.run);
        c.fillStyle = r2 === R ? 'rgba(240,176,48,0.35)' : 'rgba(255,255,255,0.75)';
        c.fillRect(tx - 62, 6, 124, 22);
        c.fillStyle = '#4a3a28'; c.fillText(r2.name, done ? tx - 8 : tx, 17);
        if (done) { var ok = G[r2.id] === rightGuess(r2); c.fillStyle = ok ? '#4a9a3a' : '#b0583a'; c.fillText(ok ? '\u2713' : '\u2717', tx + 50, 17); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    /* the pepper on the water, and the toothpick coming down into the middle */
    drawPepper: function (c, R, t, act) {
      var fresh = t < 0, push = R.right === 'move' ? 1 - Math.pow(1 - Math.min(1, act * 2.2), 3) : 0, i;
      /* where the toothpick touched, a ring spreading out with the soap */
      if (R.right === 'move' && act > 0) {
        c.strokeStyle = 'rgba(255,255,255,' + (0.6 * (1 - act)).toFixed(2) + ')'; c.lineWidth = 2;
        c.beginPath(); c.ellipse(DX, DY, RX * 0.85 * push + 6, RY * 0.85 * push + 3, 0, 0, TAU); c.stroke();
      }
      for (i = 0; i < FLAKES.length; i++) {
        var F = FLAKES[i], r = F.r + (F.to - F.r) * push;
        var jig = R.right === 'stay' && act > 0 ? Math.sin(i + t * 20) * 0.6 * (1 - act) : 0;
        var x = DX + Math.cos(F.a) * r * RX + jig, y = DY + Math.sin(F.a) * r * RY;
        c.fillStyle = F.k ? '#3a3430' : '#6a5a48';
        c.fillRect(x - F.s / 2, y - F.s / 2, F.s, F.s);
      }
      /* the toothpick: down into the middle, a moment there, then up again */
      var down = fresh ? 0 : Math.min(1, t / T_IN), up = act > 0.6 ? (act - 0.6) / 0.4 : 0;
      var tipY = DY - 150 + 150 * down - 110 * up;
      c.save(); c.translate(DX + 4, tipY); c.rotate(-0.16);
      c.fillStyle = '#e2c48a'; c.fillRect(-2.5, -140, 5, 140);
      c.fillStyle = '#c9a868'; c.fillRect(-2.5, -140, 1.5, 140);
      c.fillStyle = R.tip; c.strokeStyle = 'rgba(80,70,50,0.4)'; c.lineWidth = 1;
      if (down < 1 || up > 0 || fresh) { c.beginPath(); c.ellipse(0, -4, 4, 6, 0, 0, TAU); c.fill(); c.stroke(); }
      c.restore();
    },
    /* the pin: carefully onto the water; with soap, a drop falls in and the pin sinks */
    drawPin: function (c, R, t, act) {
      var fresh = t < 0, onTop = R.id === 'pinsoap' || (!fresh && t >= T_IN), sink = R.id === 'pinsoap' ? Math.min(1, act * 1.6) : 0;
      var y = R.id === 'pin' && !onTop ? DY - 120 + 120 * (fresh ? 0 : t / T_IN) : DY + 34 * (1 - Math.pow(1 - sink, 2));
      var fade = sink;
      /* the little dents the pin makes in the top of the water */
      if (onTop && sink < 0.2) {
        c.strokeStyle = 'rgba(70,120,160,0.45)'; c.lineWidth = 1.5;
        c.beginPath(); c.ellipse(DX, DY + 2, 66, 9, 0, 0, TAU); c.stroke();
        c.fillStyle = 'rgba(60,110,150,0.18)'; ell(c, DX, DY + 2, 62, 7);
      }
      c.save(); c.globalAlpha = 1 - fade * 0.55;
      c.translate(DX, y); c.rotate(-0.05);
      c.strokeStyle = '#8a929c'; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-58, 0); c.lineTo(52, 0); c.stroke();
      c.strokeStyle = '#d4d9df'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-56, -1); c.lineTo(50, -1); c.stroke();
      c.fillStyle = '#8a929c'; c.beginPath(); c.moveTo(52, -2); c.lineTo(62, 0); c.lineTo(52, 2); c.closePath(); c.fill();
      c.fillStyle = '#c04848'; ell(c, -62, 0, 7, 7);
      c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, -64, -2, 2.2, 2.2);
      c.restore();
      /* once it is under, the water over it */
      if (sink > 0) { c.fillStyle = 'rgba(120,180,220,' + (0.45 * sink).toFixed(2) + ')'; ell(c, DX, DY + 30, 90, 20); }
      if (R.id === 'pinsoap') {
        /* a dropper bottle, and the drop of washing-up liquid falling in */
        var drop = fresh ? 0 : Math.min(1, t / T_IN);
        c.fillStyle = '#5ab8b0'; c.fillRect(DX + 96, DY - 168, 22, 40); c.fillStyle = '#f2f2f2'; c.fillRect(DX + 100, DY - 180, 14, 12);
        c.fillStyle = '#3f8f88'; c.fillRect(DX + 104, DY - 128, 6, 10);
        if (!fresh && drop < 1) { c.fillStyle = '#7fd0c8'; ell(c, DX + 107, DY - 112 + 130 * drop * drop, 4, 6); }
        if (!fresh && act > 0) {
          c.strokeStyle = 'rgba(255,255,255,' + (0.7 * (1 - act)).toFixed(2) + ')'; c.lineWidth = 2;
          c.beginPath(); c.ellipse(DX + 107, DY + 18, 20 + 120 * act, 6 + 40 * act, 0, 0, TAU); c.stroke();
        }
      }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-pepper"]').forEach(function (e) {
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
  void PP;
})(window.GG = window.GG || {});
