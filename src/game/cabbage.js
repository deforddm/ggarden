/* Guin's Garden - v1.84: The cabbage colour test.

   Near the house there is a little table with a jug of purple cabbage
   water, a row of five glasses and five bottles: lemon juice, vinegar,
   plain water, baking powder water and washing powder water. Each day she
   pours cabbage water into every glass, says what colour she thinks each
   bottle will turn it, and adds a splash. Acids turn it red, alkalis turn
   it blue-green or green-yellow, and plain water leaves it purple: a
   rainbow of five glasses.

   Every fact was checked (December 2026):
   - Royal Society of Chemistry, Education, "Red cabbage pH indicator
     experiments": "Lemon juice = acidic = red solution"; "White vinegar =
     acidic = red solution"; "Washing powder solution = alkaline =
     green/yellow"; "Baking powder solution = weakly alkaline = blue/green";
     very acidic solutions (pH 1 to 3) turn it red, very alkaline ones
     (pH 10 to 12) green/yellow, and neutral ones (pH 7 to 8) "should remain
     dark blue/purple".
   - Science Buddies, "Make a Cabbage pH Indicator": red at pH 2, purple at
     4, violet at 6, blue at 8, blue-green at 10, greenish-yellow at 12; the
     pigment is an anthocyanin; grate a small red cabbage, pour boiling water
     over it until just covered, let it steep at least half an hour until
     cool, and strain it: a purple or blue liquid; wear eye protection, an
     adult supervises, and take care with boiling water and cleaning
     products.
   - Science World (British Columbia), "Cabbage Juice Indicator": "Cabbage
     juice contains a special molecule called anthocyanin"; it turns pink
     with an acid and blue or green with a base; "Lemon juice (citric acid)",
     "Vinegar (acetic acid)"; acids "have a low pH (0 - 7)", bases "a high
     pH (7 - 14)".

   The colours on the card follow those sources; how they are drawn is the
   game's own.

   Sparkles: 1 for each day's rainbow, 1 more when at least four of her five
   guesses were right, and 1 for each of seven questions answered (one a
   day, after the rainbow). Saved: Save.data.cabbage = { days, right (days
   with four or more right), day, got (the day's results so far), gotDay,
   best, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the blubber glove (555 garden frames) */
  var WAIT = 585;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1, GOOD = 4;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* the colours she can say, and what each shows */
  var COLS = [
    { id: 'red', name: 'Red', rgb: [214, 48, 82] },
    { id: 'purple', name: 'Purple', rgb: [118, 62, 150] },
    { id: 'bluegreen', name: 'Blue-green', rgb: [42, 140, 140] },
    { id: 'greenyellow', name: 'Green-yellow', rgb: [168, 196, 58] }
  ];
  var START = [104, 66, 160];
  /* the five bottles, in their places along the table */
  var BOTTLES = [
    { id: 'lemon', name: 'Lemon juice', col: 'red', kind: 'acid', bottle: '#f6e27a',
      says: 'Lemon juice is an acid (it has citric acid in it), and acids turn cabbage water red.' },
    { id: 'vinegar', name: 'Vinegar', col: 'red', kind: 'acid', bottle: '#f4f0e2',
      says: 'Vinegar is an acid too (acetic acid), so it turns cabbage water red as well.' },
    { id: 'water', name: 'Plain water', col: 'purple', kind: 'neutral', bottle: '#d8ecf6',
      says: 'Plain water is close to neutral, neither acid nor alkali, so the cabbage water stays purple.' },
    { id: 'baking', name: 'Baking powder water', col: 'bluegreen', kind: 'weak alkali', bottle: '#f2ede4',
      says: 'Baking powder water is weakly alkaline, so it turns cabbage water blue-green.' },
    { id: 'washing', name: 'Washing powder water', col: 'greenyellow', kind: 'alkali', bottle: '#cfe6ff',
      says: 'Washing powder water is strongly alkaline, so it turns cabbage water green-yellow. Washing powder is for a grown-up to handle.' }
  ];

  var QS = [
    { id: 'acid', q: 'What colour does cabbage water turn when you add an acid, like lemon juice?',
      opts: ['Red or pink', 'Green-yellow', 'It stays purple'], right: 0,
      why: 'Acids turn cabbage water red or pink.' },
    { id: 'alkali', q: 'A liquid turns cabbage water green-yellow. What kind of liquid is it?',
      opts: ['A strong alkali', 'A strong acid', 'Plain water'], right: 0,
      why: 'The more alkaline a liquid is, the further the colour goes: blue, then blue-green, then green-yellow.' },
    { id: 'pigment', q: 'What is the colour-changing stuff in red cabbage called?',
      opts: ['Anthocyanin', 'Chlorophyll', 'Salt'], right: 0,
      why: 'Red cabbage has a pigment called anthocyanin, which changes colour in acids and alkalis.' },
    { id: 'neutral', q: 'Why does plain water leave cabbage water purple?',
      opts: ['It is close to neutral', 'It is a strong acid', 'It washes the colour away'], right: 0,
      why: 'Plain water is close to neutral, neither acid nor alkali, so the colour hardly changes.' },
    { id: 'vinegar', q: 'Which acid is in vinegar?',
      opts: ['Acetic acid', 'Citric acid', 'There is no acid in vinegar'], right: 0,
      why: 'Vinegar has acetic acid in it. Lemons have citric acid.' },
    { id: 'scale', q: 'On the pH scale, do acids have low numbers or high numbers?',
      opts: ['Low numbers', 'High numbers', 'Always exactly 7'], right: 0,
      why: 'Acids have a low pH, below 7, and alkalis a high pH, above 7, up to 14.' },
    { id: 'safe', q: 'Who should handle the boiling water and the washing powder?',
      opts: ['A grown-up', 'Anyone at all', 'Nobody needs to be careful'], right: 0,
      why: 'Boiling water and cleaning products are for a grown-up, and goggles keep splashes out of your eyes.' }
  ];

  GG.CABBAGE_FACTS = [
    'Red cabbage has a pigment called anthocyanin. It changes colour depending on whether a liquid is an acid or an alkali.',
    'Acids, like lemon juice and vinegar, turn cabbage water red or pink.',
    'Alkalis turn it blue, then blue-green, and the strongest turn it green-yellow. Baking powder water is weakly alkaline (blue-green) and washing powder water is alkaline (green-yellow).',
    'Liquids that are neutral, neither acid nor alkali, leave it dark blue or purple.',
    'Scientists measure acids and alkalis on the pH scale. Acids have a low pH, below 7, and alkalis a high pH, above 7, up to 14.',
    'The colours go in order: red at about pH 2, purple at 4, violet at 6, blue at 8, blue-green at 10 and greenish-yellow at 12.',
    'Lemon juice has citric acid in it, and vinegar has acetic acid.',
    'Make your own with a grown-up: grate a small red cabbage, pour boiling water over it until it is just covered, leave it for at least half an hour to cool, and strain it. The purple water is your colour tester.',
    'Wear goggles, and let a grown-up handle the boiling water and any cleaning products.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function colOf(id) { for (var i = 0; i < COLS.length; i++) if (COLS[i].id === id) return COLS[i]; return null; }
  function mix(a, b, k) { return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * k) + ',' + Math.round(a[1] + (b[1] - a[1]) * k) + ',' + Math.round(a[2] + (b[2] - a[2]) * k) + ')'; }

  /* on the card: the five glasses along the table */
  var GX0 = 76, GDX = 112, GY = 330;

  /* ------------------------------------------------------------------ */
  var CB = GG.Cabbage = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, cabbage: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    COLS: COLS, BOTTLES: BOTTLES, QS: QS, GOOD: GOOD,
    data: function () {
      var d = GG.Save.data;
      if (!d.cabbage || typeof d.cabbage !== 'object') d.cabbage = {};
      var s = d.cabbage;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.cabbage; return s && typeof s === 'object' ? s : null; },
    doneToday: function () { var D = this.peek(); return !!(D && D.day === day()); },
    canStart: function () { return !this.doneToday(); },
    busy: function () { return this.canStart(); },
    /* the day's results so far, { bottle id: guessed colour id } */
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    /* the next bottle to test today, or null once all five are done */
    nextBottle: function () { var G = this.got(); for (var i = 0; i < BOTTLES.length; i++) if (!(BOTTLES[i].id in G)) return BOTTLES[i]; return null; },
    score: function (G) { var n = 0; for (var i = 0; i < BOTTLES.length; i++) if (G[BOTTLES[i].id] === BOTTLES[i].col) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(18);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(18); return this._spot; }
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
      /* the ring round the house is full by now (nineteen things to do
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
      this._spot = found || { x: H.x + 920, y: H.y - 620 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(18);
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
    labelOf: function () { return ['COLOURS', 'cabbage test']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to test five liquids with cabbage water' : 'Tap to look at today\u2019s cabbage rainbow';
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
      GG.UI.toast('Near the house there is a jug of purple cabbage water and five bottles. What colour will each one turn it?', 6000);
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
    /* a little table with a purple jug and a row of coloured glasses, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 22, 4.5);
        c.fillStyle = '#7a5434'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -13, 44, 4);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14.4, 44, 2);
        /* the jug */
        c.fillStyle = 'rgba(225,238,244,0.85)'; c.fillRect(-19, -27, 8, 13);
        c.fillStyle = 'rgb(104,66,160)'; c.fillRect(-18, -23, 6, 8.6);
        /* five little glasses */
        ['rgb(214,48,82)', 'rgb(214,48,82)', 'rgb(118,62,150)', 'rgb(42,140,140)', 'rgb(168,196,58)'].forEach(function (col, i) {
          var x = -8 + i * 5.6;
          c.fillStyle = 'rgba(225,238,244,0.85)'; c.fillRect(x, -21, 4.2, 7);
          c.fillStyle = col; c.fillRect(x + 0.5, -18.6, 3.2, 4.2);
        });
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 26, y - 40, 52, 44);
      if (this.busy()) {
        var t = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x, sy = y - 34;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      this.open_ = true;
      this.fit();
      this.v = { stage: this.doneToday() ? 'done' : 'test', pourAt: {}, said: null, asked: null, wrong: {} };
      this.render();
      GG.UI.open('screen-cabbage');
      var body = document.querySelector('#screen-cabbage .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('cb-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('cb-stage');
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

    /* ---------- what she does ---------- */
    /* say the colour for the next bottle, and pour */
    guess: function (colId) {
      var v = this.v, B = this.nextBottle();
      if (!v || v.stage !== 'test' || !B || !colOf(colId) || !this.canStart()) return;
      var D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[B.id] = colId;
      v.pourAt[B.id] = Date.now();
      if (GG.Sfx.splash) GG.Sfx.splash(); else if (GG.Sfx.click) GG.Sfx.click();
      var right = colId === B.col;
      v.said = B.name + ': ' + colOf(B.col).name.toLowerCase() + (right ? ', just as you said! ' : ' (you said ' + colOf(colId).name.toLowerCase() + '). ') + B.says;
      if (!this.nextBottle()) this.finish();
      else GG.Save.save();
      this.render(true);
    },
    finish: function () {
      var v = this.v, D = this.data(), G = this.got();
      if (this.doneToday()) return;
      var n = this.score(G), good = n >= GOOD, pay = PAY_DAY + (good ? PAY_GUESS : 0);
      D.days++; D.day = day();
      if (good) D.right++;
      if (n > D.best) D.best = n;
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done';
      v.said = (v.said ? v.said + ' ' : '') + 'That is all five: a cabbage rainbow, from red acids to a green-yellow alkali. You said ' + n + ' of 5 colours right. \u2726 +' + pay + '.';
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
      var B = this.nextBottle();
      if (keepSay && v.said) this.say(v.said + (v.stage === 'test' && B ? ' Next: ' + B.name.toLowerCase() + '. What colour?' : ''));
      else if (v.stage === 'test' && B) this.say((B === BOTTLES[0] ? 'Purple cabbage water in every glass. ' : '') + 'Next: ' + B.name.toLowerCase() + '. What colour will it turn the cabbage water?');
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about acids and alkalis:' : 'That was today\u2019s rainbow. Come back tomorrow to make another.');
      this.renderButtons();
      var note = GG.$('cb-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Rainbows made: ' + D.days + '. Days with four or more right: ' + D.right + '. Best: ' + D.best + ' of 5. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('cb-facts');
      if (fl && !fl.children.length) GG.CABBAGE_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('cb-guess'), pick = GG.$('cb-pick'), acts = GG.$('cb-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      var B = this.nextBottle();
      if (gs) {
        gs.classList.toggle('hidden', !(v.stage === 'test' && B));
        if (v.stage === 'test' && B) COLS.forEach(function (C) {
          var b = add(gs, C.name, '', function () { self.guess(C.id); });
          b.style.borderLeft = '10px solid ' + mix(C.rgb, C.rgb, 0);
        });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('cabbage-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-cabbage'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    /* how far each glass has turned (0 still purple, 1 its new colour) */
    turned: function (id) {
      var v = this.v, G = this.got();
      if (!(id in G)) return 0;
      var t0 = v && v.pourAt[id];
      return t0 ? clamp01((Date.now() - t0) / 900) : 1;
    },
    /* v1.87.1: nothing on the card is moving (no glass still changing colour) */
    still: function (now) {
      var P = this.v.pourAt;
      for (var k in P) if (P[k] && now - P[k] < 1200) return false;
      return true;
    },
    draw: function () {
      var v = this.v, cv = GG.$('cb-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the wall and the table */
      c.fillStyle = '#efe6d2'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(160,130,90,0.12)';
      for (i = 0; i < 6; i++) c.fillRect(0, 26 + i * 52, CW, 2);
      c.fillStyle = '#a87c50'; c.fillRect(0, GY + 6, CW, CH - GY - 6);
      c.fillStyle = '#c49a68'; c.fillRect(0, GY + 6, CW, 6);
      var G = this.got(), B = this.nextBottle();
      c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < BOTTLES.length; i++) {
        var b = BOTTLES[i], x = GX0 + i * GDX, k = this.turned(b.id), up = v.stage === 'test' && b === B;
        /* the bottle above its glass, lifted when it is next */
        drawBottle(c, x, up ? 150 : 166, b);
        /* the glass */
        var gl = mix(START, colOf(b.col).rgb, k);
        c.fillStyle = 'rgba(60,40,20,0.2)'; ell(c, x + 3, GY + 6, 36, 6);
        c.fillStyle = gl; c.beginPath(); c.moveTo(x - 30, GY - 84); c.lineTo(x + 30, GY - 84); c.lineTo(x + 26, GY + 2); c.lineTo(x - 26, GY + 2); c.closePath(); c.fill();
        /* a swirl while the colour spreads */
        if (k > 0 && k < 1) { c.strokeStyle = 'rgba(255,255,255,' + (0.5 * (1 - k)).toFixed(2) + ')'; c.lineWidth = 3; c.beginPath(); c.arc(x, GY - 40, 8 + k * 16, k * 6, k * 6 + 4); c.stroke(); }
        c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(x - 22, GY - 80, 6, 72);
        c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(x - 33, GY - 100); c.lineTo(x - 27, GY + 4); c.lineTo(x + 27, GY + 4); c.lineTo(x + 33, GY - 100); c.stroke();
        /* a tick or a cross for her guess, once poured */
        if (b.id in G && k >= 1) {
          var ok = G[b.id] === b.col;
          c.fillStyle = ok ? '#4a9a3a' : '#b0583a'; ell(c, x, GY - 112, 13, 13);
          c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath();
          if (ok) { c.moveTo(x - 6, GY - 112); c.lineTo(x - 1, GY - 106); c.lineTo(x + 7, GY - 118); }
          else { c.moveTo(x - 5, GY - 117); c.lineTo(x + 5, GY - 107); c.moveTo(x + 5, GY - 117); c.lineTo(x - 5, GY - 107); }
          c.stroke();
        }
      }
      /* the colour scale along the top: acids on the left, alkalis on the right */
      var sx = 60, sw = 480, steps = [[214, 48, 82], [150, 56, 130], [118, 62, 150], [70, 90, 170], [42, 140, 140], [168, 196, 58]];
      for (i = 0; i < steps.length - 1; i++) {
        var g = c.createLinearGradient(sx + i * sw / 5, 0, sx + (i + 1) * sw / 5, 0);
        g.addColorStop(0, mix(steps[i], steps[i], 0)); g.addColorStop(1, mix(steps[i + 1], steps[i + 1], 0));
        c.fillStyle = g; c.fillRect(sx + i * sw / 5, 22, sw / 5 + 1, 18);
      }
      c.strokeStyle = 'rgba(60,40,20,0.5)'; c.lineWidth = 1.5; c.strokeRect(sx, 22, sw, 18);
      c.font = '800 13px Nunito, sans-serif'; c.fillStyle = '#4a3420';
      c.textAlign = 'left'; c.fillText('Acid', sx, 54);
      c.textAlign = 'center'; c.fillText('Neutral', sx + sw * 0.47, 54);
      c.textAlign = 'right'; c.fillText('Alkali', sx + sw, 54);
      c.textAlign = 'left';
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
      void now;
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-cabbage"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  /* how far it keeps from the others, as a part of their usual distance */
  var FAR = 0.5;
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
    c.fillRect(x - 14, y - 46, 28, 48); c.fillRect(x - 6, y - 60, 12, 16);
    c.fillStyle = b.bottle; c.fillRect(x - 12, y - 30, 24, 30);
    c.fillStyle = '#6c7a86'; c.fillRect(x - 7, y - 66, 14, 8);
    c.fillStyle = '#fffaf0'; c.fillRect(x - 13, y - 26, 26, 14);
    c.fillStyle = '#4a3420'; c.font = '800 9px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = b.name.split(' ');
    c.fillText(w[0], x, y - 19);
  }
  void CB;
})(window.GG = window.GG || {});
