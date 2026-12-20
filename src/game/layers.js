/* Guin's Garden - v1.85: The density tower.

   A little table with a tall glass jar and four bottles: honey,
   washing-up liquid, water (with a drop of blue food colouring) and
   vegetable oil. Each day she says which order she thinks they will
   stack in, from the bottom up, and pours them in that order; they sort
   themselves out by density whatever the order, so she sees at once which
   she had right. Then she drops in a coin, a plastic bead and a bit of
   polystyrene, saying where each will stop.

   Every fact was checked (December 2026):
   - Royal Society of Chemistry, Education, "Colourful chemistry" (Rainbow
     density column): liquids "separate out in order of density"; poured
     in the order honey, glucose syrup, maple syrup, whole milk,
     washing-up liquid, water, vegetable oil (then rubbing alcohol and lamp
     oil, which are left out here), slowly, in a tall clear container.
   - Science Buddies, "Liquid Stacking": corn syrup about 1.4 g/cm3, water
     about 1 g/cm3 at room temperature, vegetable oil about 0.9 g/cm3; "It
     actually does not matter in which order you add the three different
     liquids into your cup"; oil "is an unpolar liquid, and water ... is a
     polar liquid", so they do not mix; corn syrup can mix with water when
     shaken hard; "the penny fell all the way to the bottom of the cup";
     "the Styrofoam should have floated all the way on top of the vegetable
     oil"; work where spills do not matter.
   - RTE Learn, "Hub Lab: Stacking liquids": density compares the amount of
     matter an object has to its volume (density = mass / volume); a
     plastic bead "settles on top of the water but sinks through the oil",
     being denser than the vegetable oil; pour slowly into the very centre;
     a little mixing while pouring settles out afterwards.

   How it is drawn is the game's own.

   Sparkles: 1 for each day's tower, 1 more when all four layers were in
   the order she said, and 1 for each of seven questions answered (one a
   day, after the tower and the three drops). Saved: Save.data.layers =
   { days, right (days with every layer right), best, day, pick (her order
   that day, bottom first), dgot (her guesses for the drops), dDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the cabbage colour test (585 garden frames) */
  var WAIT = 615;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* the four liquids, densest first (rank 0 ends up at the bottom) */
  var LIQS = [
    { id: 'honey', name: 'Honey', rank: 0, col: '#d48a26', bottle: '#e7a23a',
      says: 'Honey is the densest of the four, so it sinks to the very bottom.' },
    { id: 'soap', name: 'Washing-up liquid', rank: 1, col: '#5cbf56', bottle: '#7fd477',
      says: 'Washing-up liquid is less dense than honey but denser than water, so it sits on the honey.' },
    { id: 'water', name: 'Water', rank: 2, col: '#4b9be0', bottle: '#8cc4f0',
      says: 'Water (with a drop of blue food colouring) is less dense than washing-up liquid, so it floats on it.' },
    { id: 'oil', name: 'Vegetable oil', rank: 3, col: '#efd677', bottle: '#f6e49a',
      says: 'Vegetable oil is the least dense of the four, so it floats on top of them all.' }
  ];
  /* where a dropped thing can stop */
  var STOPS = [
    { id: 'bottom', name: 'At the very bottom' },
    { id: 'honey', name: 'On the honey' },
    { id: 'soap', name: 'On the washing-up liquid' },
    { id: 'water', name: 'On the water' },
    { id: 'top', name: 'On top of the oil' }
  ];
  var OBJS = [
    { id: 'coin', name: 'A coin', stop: 'bottom',
      says: 'The coin is denser than all four liquids, so it falls all the way to the bottom.' },
    { id: 'bead', name: 'A plastic bead', stop: 'water',
      says: 'The bead is denser than the oil but less dense than the water, so it sinks through the oil and rests on top of the water.' },
    { id: 'foam', name: 'A bit of polystyrene', stop: 'top',
      says: 'Polystyrene is less dense than all four liquids, so it floats right on top of the oil.' }
  ];

  var QS = [
    { id: 'bottom', q: 'Which of the four liquids ends up at the bottom of the jar?',
      opts: ['Honey', 'Vegetable oil', 'Water'], right: 0,
      why: 'Honey is the densest of the four, so it sinks below the others.' },
    { id: 'top', q: 'Which liquid floats on top of all the others?',
      opts: ['Vegetable oil', 'Honey', 'Washing-up liquid'], right: 0,
      why: 'Vegetable oil is the least dense, so it floats on top.' },
    { id: 'density', q: 'What does density mean?',
      opts: ['How much stuff is packed into a space', 'How tall something is', 'What colour something is'], right: 0,
      why: 'Density compares how much matter (mass) something has with how much space (volume) it takes up: density = mass \u00f7 volume.' },
    { id: 'mix', q: 'Why do oil and water stay apart instead of mixing?',
      opts: ['Water is polar and oil is not', 'Oil is too cold', 'They do mix in the end'], right: 0,
      why: 'Water is a polar liquid and oil is not, so they will not mix and always stay separate.' },
    { id: 'order', q: 'If you pour the oil in first and the honey last, where does the honey end up?',
      opts: ['At the bottom anyway', 'On top of the oil', 'Mixed into the oil'], right: 0,
      why: 'It does not matter what order you pour them in: the liquids sort themselves out by density, so the honey sinks to the bottom.' },
    { id: 'coin', q: 'Where does a coin stop when you drop it into the tower?',
      opts: ['At the very bottom', 'On top of the oil', 'In the middle of the water'], right: 0,
      why: 'A coin is denser than all the liquids, so it sinks all the way to the bottom.' },
    { id: 'bead', q: 'A plastic bead is denser than oil but less dense than water. Where does it rest?',
      opts: ['On top of the water, under the oil', 'On top of the oil', 'At the very bottom'], right: 0,
      why: 'It sinks through the oil, which is less dense than the bead, and stops on the water, which is denser than the bead.' }
  ];

  GG.LAYERS_FACTS = [
    'Density compares how much matter (mass) something has with how much space (volume) it takes up: density = mass \u00f7 volume.',
    'A liquid with less density floats on top of a liquid with more density, so liquids poured into one jar stack up in layers.',
    'From the bottom up: honey, washing-up liquid, water, vegetable oil. Honey is the densest of the four and oil the least dense.',
    'Water has a density of about 1 gram for every cubic centimetre, vegetable oil about 0.9 and corn syrup about 1.4.',
    'Oil and water never mix. Water is a polar liquid and oil is not, so they always stay separate.',
    'It does not matter in which order you pour them: the liquids sort themselves out by density. Syrup can mix into water if you shake it hard, though.',
    'Things you drop in stop at the layer that matches their density. A coin falls all the way to the bottom, a plastic bead rests on the water under the oil, and polystyrene floats on top of the oil.',
    'A bigger tower can have more layers: maple syrup and whole milk go between the honey and the washing-up liquid.',
    'Make your own with a grown-up: use a tall clear glass and pour each liquid slowly into the middle, honey first, then washing-up liquid, then water with a drop of food colouring, then vegetable oil. Do it where spills do not matter, and do not drink it.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function liq(id) { for (var i = 0; i < LIQS.length; i++) if (LIQS[i].id === id) return LIQS[i]; return null; }
  function stopOf(id) { for (var i = 0; i < STOPS.length; i++) if (STOPS[i].id === id) return STOPS[i]; return null; }
  function ease(k) { return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }

  /* on the card: the jar, its layers and the bottles */
  var JX = 180, JW = 130, JBOT = 330, LH = 50, POUR = 600, SETTLE = 1400, FALL = 1100;
  var BX0 = 340, BDX = 72;
  function slotY(k) { return JBOT - (k + 1) * LH; }   // top of the k-th layer from the bottom
  function restY(o) { var s = o.stop; return s === 'bottom' ? JBOT - 7 : (s === 'top' ? slotY(3) - 6 : slotY(liq(s).rank) - 6); }

  /* ------------------------------------------------------------------ */
  var LY = GG.Layers = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, layers: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    LIQS: LIQS, OBJS: OBJS, STOPS: STOPS, QS: QS,
    data: function () {
      var d = GG.Save.data;
      if (!d.layers || typeof d.layers !== 'object') d.layers = {};
      var s = d.layers;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.pick && !(Array.isArray(s.pick) && s.pick.length === 4 && s.pick.every(liq))) s.pick = null;
      if (s.dgot && (typeof s.dgot !== 'object' || Array.isArray(s.dgot))) s.dgot = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.layers; return s && typeof s === 'object' ? s : null; },
    doneToday: function () { var D = this.peek(); return !!(D && D.day === day() && Array.isArray(D.pick)); },
    canStart: function () { return !this.doneToday(); },
    busy: function () { return this.canStart(); },
    /* the day's drop guesses so far, { thing id: stop id } */
    dgot: function () { var D = this.data(); return D.dDay === day() && D.dgot ? D.dgot : {}; },
    nextObj: function () { var G = this.dgot(); for (var i = 0; i < OBJS.length; i++) if (!(OBJS[i].id in G)) return OBJS[i]; return null; },
    /* how many of her four were in the right place */
    score: function (pick) { var n = 0; for (var i = 0; i < pick.length; i++) if (liq(pick[i]).rank === i) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(19);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber', 'Cabbage'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(19); return this._spot; }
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
      /* the ring round the house is full by now (twenty things to do
         share it), so if no spot is left there the table looks a little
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
      GG.spotRuns++; this._spotStamp = GG.stationStamp(19);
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
      return s && x > s.x - 28 && x < s.x + 28 && y > s.y - 50 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['LAYERS', 'density tower']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to build a tower of four liquids' : 'Tap to look at today\u2019s density tower';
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
      GG.UI.toast('Near here there is a tall jar and four liquids: honey, washing-up liquid, water and oil. Which one will end up at the bottom?', 6000);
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
    /* a little table with a tall jar of four layers and a row of bottles, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 46;
      cv.width = 52 * S; cv.height = 50 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 22, 4.5);
        c.fillStyle = '#7a5434'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -13, 44, 4);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14.4, 44, 2);
        /* the tall jar, its four layers from the bottom up */
        c.fillStyle = 'rgba(225,238,244,0.85)'; c.fillRect(-16, -42, 12, 28);
        ['#d48a26', '#5cbf56', '#4b9be0', '#efd677'].forEach(function (col, i) {
          c.fillStyle = col; c.fillRect(-15, -19.5 - i * 5, 10, 5);
        });
        /* four little bottles */
        ['#e7a23a', '#7fd477', '#8cc4f0', '#f6e49a'].forEach(function (col, i) {
          var x = 1 + i * 5;
          c.fillStyle = 'rgba(225,238,244,0.9)'; c.fillRect(x, -23, 4, 9); c.fillRect(x + 1.2, -26, 1.6, 3);
          c.fillStyle = col; c.fillRect(x + 0.5, -20, 3, 5.5);
        });
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 26, y - 46, 52, 50);
      if (this.busy()) {
        var t = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x, sy = y - 50;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      this.open_ = true;
      this.fit();
      var stage = !this.doneToday() ? 'order' : (this.nextObj() ? 'drop' : 'done');
      this.v = { stage: stage, pick: [], pourT0: 0, shown: stage !== 'order', dropAt: {}, said: null, asked: null, wrong: {} };
      this.render();
      GG.UI.open('screen-layers');
      var body = document.querySelector('#screen-layers .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('ly-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('ly-stage');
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
    /* the order the liquids went in today (hers), and whether it has all been poured and settled */
    order: function () { var v = this.v, D = this.data(); return v && v.stage === 'order' ? v.pick : (D.pick || []); },
    /* 0 while pouring, then 0 to 1 while the layers sort themselves out */
    settled: function () {
      var v = this.v;
      if (!v || !v.pourT0) return v && v.stage !== 'order' ? 1 : 0;
      return clamp01((Date.now() - v.pourT0 - POUR * 4) / SETTLE);
    },

    /* ---------- what she does ---------- */
    /* the next liquid, going up from the bottom */
    pick: function (id) {
      var v = this.v, L = liq(id);
      if (!v || v.stage !== 'order' || !L || v.pick.indexOf(id) >= 0 || !this.canStart()) return;
      v.pick.push(id);
      if (GG.Sfx.click) GG.Sfx.click();
      if (v.pick.length === LIQS.length) this.pour();
      this.render();
    },
    /* take back the last one she chose, before the fourth */
    undo: function () {
      var v = this.v;
      if (!v || v.stage !== 'order' || !v.pick.length) return;
      v.pick.pop();
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    pour: function () {
      var v = this.v, D = this.data();
      if (this.doneToday()) return;
      var n = this.score(v.pick), all = n === LIQS.length, pay = PAY_DAY + (all ? PAY_GUESS : 0);
      D.days++; D.day = day(); D.pick = v.pick.slice();
      D.dgot = {}; D.dDay = day();
      if (all) D.right++;
      if (n > D.best) D.best = n;
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.splash) GG.Sfx.splash(); else if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'drop';
      v.pourT0 = Date.now();
      v.shown = false;
      v.said = (all ? 'Every layer just where you said! ' : 'You had ' + n + ' of 4 in the right place. ') +
        'Whatever order they go in, they sort themselves out by density: honey at the bottom, then washing-up liquid, then water, with oil floating on top. \u2726 +' + pay + '.';
    },
    /* say where the next thing will stop, and drop it in */
    drop: function (stopId) {
      var v = this.v, O = this.nextObj();
      if (!v || v.stage !== 'drop' || !v.shown || !O || !stopOf(stopId)) return;
      var D = this.data();
      if (D.dDay !== day() || !D.dgot) { D.dgot = {}; D.dDay = day(); }
      D.dgot[O.id] = stopId;
      v.dropAt[O.id] = Date.now();
      if (GG.Sfx.splash) GG.Sfx.splash(); else if (GG.Sfx.click) GG.Sfx.click();
      var right = stopId === O.stop;
      v.said = (right ? 'Just as you said! ' : 'Not where you said. ') + O.says;
      if (!this.nextObj()) v.stage = 'done';
      GG.Save.save();
      this.render(true);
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
      if (v.stage === 'done' && this.doneToday() && !v.asked) {
        var Q = null, j;
        if (D.qDay === day()) { for (j = 0; j < QS.length; j++) if (QS[j].id === D.qId && !D.q[D.qId]) Q = QS[j]; }
        else { Q = this.question(); if (Q) { D.qDay = day(); D.qId = Q.id; GG.Save.save(); } }
        v.asked = Q;
      }
      var O = this.nextObj(), ask = O ? ' Now drop in ' + O.name.toLowerCase() + '. Where will it stop?' : '';
      if (v.stage === 'order') {
        var k = v.pick.length;
        this.say(k === 0 ? 'Four liquids for one tall jar. Which one will end up at the very bottom?' :
          (k === 1 ? 'Which one will sit on the ' + liq(v.pick[0]).name.toLowerCase() + '?' : 'And which one next, going up?'));
      } else if (v.stage === 'drop' && !v.shown) this.say('Pouring them in, in the order you chose\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'drop' ? ask : (v.asked ? ' And a question about density:' : '')));
      else if (v.stage === 'drop') this.say((v.said ? v.said : 'There is today\u2019s tower.') + ask);
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about density:' : 'That was today\u2019s tower. Come back tomorrow to build another.');
      this.renderButtons();
      var note = GG.$('ly-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Towers built: ' + D.days + '. Days with every layer right: ' + D.right + '. Best: ' + D.best + ' of 4. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('ly-facts');
      if (fl && !fl.children.length) GG.LAYERS_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('ly-guess'), pick = GG.$('ly-pick'), acts = GG.$('ly-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      var O = this.nextObj();
      if (gs) {
        var showOrder = v.stage === 'order', showDrop = v.stage === 'drop' && v.shown && O;
        gs.classList.toggle('hidden', !(showOrder || showDrop));
        if (showOrder) {
          LIQS.forEach(function (L) {
            if (v.pick.indexOf(L.id) >= 0) return;
            var b = add(gs, L.name, '', function () { self.pick(L.id); });
            b.style.borderLeft = '10px solid ' + L.col;
          });
          if (v.pick.length) add(gs, 'Take back the last one', 'wide', function () { self.undo(); });
        }
        if (showDrop) STOPS.forEach(function (S) { add(gs, S.name, '', function () { self.drop(S.id); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('layers-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-layers'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    /* v1.87.1: nothing on the card is moving (no pouring or settling, nothing falling) */
    still: function (now) {
      var v = this.v;
      if (v.pourT0 && (!v.shown || now - v.pourT0 < POUR * 4 + SETTLE + 300)) return false;
      for (var k in v.dropAt) if (v.dropAt[k] && now - v.dropAt[k] < FALL + 300) return false;
      return true;
    },
    draw: function () {
      var v = this.v, cv = GG.$('ly-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the wall and the table */
      c.fillStyle = '#efe6d2'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(160,130,90,0.12)';
      for (i = 0; i < 6; i++) c.fillRect(0, 26 + i * 52, CW, 2);
      c.fillStyle = '#a87c50'; c.fillRect(0, JBOT + 10, CW, CH - JBOT - 10);
      c.fillStyle = '#c49a68'; c.fillRect(0, JBOT + 10, CW, 6);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      var ord = this.order(), k = this.settled();
      /* the layers: poured one after another in her order, then each moves to its own place */
      var x0 = JX - JW / 2, layers = [];
      for (i = 0; i < ord.length; i++) {
        var L = liq(ord[i]), from = slotY(i), to = slotY(L.rank), grow = 1;
        if (v.pourT0) grow = clamp01((now - v.pourT0 - i * POUR) / POUR);
        if (v.stage === 'order') grow = 0;
        if (grow <= 0) continue;
        var y = from + (to - from) * ease(k);
        layers.push([y, L, grow]);
      }
      layers.sort(function (a, b) { return a[0] - b[0]; });
      for (i = 0; i < layers.length; i++) {
        var ly = layers[i], hh = LH * ly[2];
        c.fillStyle = ly[1].col;
        c.globalAlpha = ly[1].id === 'oil' ? 0.85 : 1;
        c.fillRect(x0 + 4, ly[0] + LH - hh, JW - 8, hh);
        c.globalAlpha = 1;
        if (k >= 1) {
          c.font = '800 12px Nunito, sans-serif';
          c.lineWidth = 3; c.lineJoin = 'round'; c.strokeStyle = 'rgba(255,255,255,0.75)';
          c.strokeText(ly[1].name, JX, ly[0] + LH / 2);
          c.fillStyle = '#3a2a18'; c.fillText(ly[1].name, JX, ly[0] + LH / 2);
        }
      }
      /* the stream from the bottle while pouring */
      if (v.pourT0 && now - v.pourT0 < POUR * 4) {
        var pi = Math.floor((now - v.pourT0) / POUR), pl = liq(ord[pi]);
        if (pl) { c.fillStyle = pl.col; c.fillRect(JX - 3, 46, 6, slotY(pi) + LH - 46); }
      }
      /* the jar */
      c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(x0 + 10, slotY(3) - 10, 8, LH * 4);
      c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(x0, 60); c.lineTo(x0, JBOT + 4); c.lineTo(x0 + JW, JBOT + 4); c.lineTo(x0 + JW, 60); c.stroke();
      c.fillStyle = 'rgba(60,40,20,0.18)'; ell(c, JX + 4, JBOT + 10, JW / 2 + 8, 6);
      /* a tick or a cross beside each layer, once they have settled */
      if (k >= 1 && ord.length === 4) {
        for (i = 0; i < ord.length; i++) {
          var ok = liq(ord[i]).rank === i, ty = slotY(i) + LH / 2, tx = x0 - 22;
          c.fillStyle = ok ? '#4a9a3a' : '#b0583a'; ell(c, tx, ty, 12, 12);
          c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath();
          if (ok) { c.moveTo(tx - 5, ty); c.lineTo(tx - 1, ty + 5); c.lineTo(tx + 6, ty - 6); }
          else { c.moveTo(tx - 4, ty - 4); c.lineTo(tx + 4, ty + 4); c.moveTo(tx + 4, ty - 4); c.lineTo(tx - 4, ty + 4); }
          c.stroke();
          c.font = '800 11px Nunito, sans-serif'; c.fillStyle = '#4a3420';
          c.fillText(['1st', '2nd', '3rd', '4th'][i], tx, ty - 19);
        }
      }
      /* the things dropped in, falling to where they stop */
      var G = v.stage === 'order' ? {} : this.dgot();
      for (i = 0; i < OBJS.length; i++) {
        var o = OBJS[i];
        if (!(o.id in G)) continue;
        var t0 = v.dropAt[o.id], f = t0 ? clamp01((now - t0) / FALL) : 1;
        var ox = JX - 34 + i * 34, oy = 50 + (restY(o) - 50) * (1 - Math.pow(1 - f, 2));
        drawThing(c, o.id, ox, oy);
      }
      /* the bottles, lifted while she is choosing; a chosen one shows its place */
      for (i = 0; i < LIQS.length; i++) {
        var b = LIQS[i], bx = BX0 + i * BDX, at = ord.indexOf(b.id);
        c.globalAlpha = v.stage === 'order' && at >= 0 ? 0.45 : 1;
        drawBottle(c, bx, v.stage === 'order' && at < 0 ? 232 : 250, b);
        c.globalAlpha = 1;
        if (v.stage === 'order' && at >= 0) {
          c.fillStyle = '#f0b030'; ell(c, bx, 150, 13, 13);
          c.fillStyle = '#fff'; c.font = '800 14px Nunito, sans-serif'; c.fillText(String(at + 1), bx, 151);
        }
      }
      if (v.stage === 'order') {
        c.font = '800 13px Nunito, sans-serif'; c.fillStyle = '#4a3420';
        c.fillText('1 goes at the bottom, 4 at the top', BX0 + BDX * 1.5, 116);
      }
      /* the stream ends: show the result once it has settled */
      if (!v.shown && v.pourT0 && k >= 1) { v.shown = true; this.render(true); }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-layers"]').forEach(function (e) {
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

  /* a little bottle with its label */
  function drawBottle(c, x, y, b) {
    c.fillStyle = 'rgba(225,238,244,0.9)';
    c.fillRect(x - 15, y - 50, 30, 52); c.fillRect(x - 6, y - 64, 12, 16);
    c.fillStyle = b.bottle; c.fillRect(x - 13, y - 34, 26, 34);
    c.fillStyle = '#6c7a86'; c.fillRect(x - 7, y - 70, 14, 8);
    c.fillStyle = '#fffaf0'; c.fillRect(x - 14, y - 28, 28, 15);
    c.fillStyle = '#4a3420'; c.font = '800 9px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(b.id === 'soap' ? 'Washing' : b.name.split(' ')[0], x, y - 20.5);
  }
  /* a coin, a bead or a bit of polystyrene */
  function drawThing(c, id, x, y) {
    if (id === 'coin') {
      c.fillStyle = '#9a7a3a'; ell(c, x, y + 1, 9, 4);
      c.fillStyle = '#d9b04a'; ell(c, x, y, 9, 4);
    } else if (id === 'bead') {
      c.fillStyle = '#d0384a'; ell(c, x, y, 6, 6);
      c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, x - 2, y - 2, 2, 2);
    } else {
      c.fillStyle = '#ffffff'; c.fillRect(x - 8, y - 5, 16, 10);
      c.fillStyle = 'rgba(160,170,180,0.6)'; c.fillRect(x - 8, y + 3, 16, 2);
    }
  }
  void LY;
})(window.GG = window.GG || {});
