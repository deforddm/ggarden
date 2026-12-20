/* Guin's Garden - v1.98: The ramp race.

   A wooden ramp propped on a pile of books, on a low table, with a smooth
   board laid along the floor at its foot and a ruler beside it. Each day
   starts with the first run: a toy car rolls down the ramp from the middle
   pile of books onto the smooth board, and a yellow flag marks where it
   stopped. Then there are three tries, in a new order each day: the floor
   covered with carpet, the ramp made steeper, and the ramp made gentler.
   Before each one she says whether the car will roll further than the flag
   or not as far, then lets it go. It is a game about friction and slopes.

   Every fact was checked (December 2026):
   - Science Buddies, "Slip-Sliding Away: Experimenting with Friction" (the
     same activity as Scientific American's "Fight Slippage with Friction",
     Bring Science Home): "Friction is the resistance to motion when two
     objects rub together"; "friction happens when the rough parts of two
     objects catch one another as they rub together"; sledding down an icy
     hill is easy "because both the sled and the ice on the hill are
     smooth", and down "a rough, concrete driveway is almost impossible";
     "the friction that allows the car to move occurs between the tires and
     the road".
   - Science Sparks, "Ramps, Gradients and Friction": "The cars travelled
     less far when we used the carpet surface than when we used the smooth
     surface", because "there is more friction between the car and the
     carpet"; "Our cars travelled further if the gradient was steeper", as
     "a steeper gradient allows the car to pick up more speed".
   - PBS KIDS for Parents, "Friction Racing": "Friction is a natural,
     unseen force that slows things down"; "If you roll a ball across
     gravel or a rough sidewalk, it will slow down sooner than if you roll
     it across a smooth floor or ice"; a ramp of cardboard on a stack of
     books, a toy car, and a dish towel as the second surface.
   - Australian Geographic, "Science Experiment - Friction": "When two
     surfaces rub together they create friction, which works to slow
     movement down."

   How it is drawn is the game's own: a picture of what happens, not a
   measurement. A gentler ramp going less far is the other side of the
   steeper one going further.

   Sparkles: 1 for each day's three tries, 1 more when all three guesses
   were right, and 1 for each of seven questions answered (one a day, after
   the tries). Saved: Save.data.ramp = { days, right (days with all three
   right), best, day, got (that day's guesses), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the colour detective */
  var WAIT = 855;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* what she can say about a try */
  var GUESS = [
    { id: 'further', name: 'Further than the flag' },
    { id: 'less', name: 'Not as far as the flag' }
  ];
  /* the three tries. books: how many books the ramp rests on (the first run
     is on three); carpet: carpet on the floor; far: where the car stops, as
     a part of the first run's distance; further: whether it goes further */
  var TRIES = [
    { id: 'carpet', name: 'Carpet', books: 3, carpet: true, far: 0.5, further: false,
      set: 'The same ramp, but now the floor at the bottom is covered with carpet.',
      says: 'It stops well before the flag. There is more friction between the car and the carpet than on the smooth board.' },
    { id: 'steep', name: 'Steeper ramp', books: 5, carpet: false, far: 1.42, further: true,
      set: 'Now the ramp rests on five books, so it is steeper. The smooth board again.',
      says: 'It rolls past the flag! On a steeper ramp the car picks up more speed, so it travels further.' },
    { id: 'gentle', name: 'Gentler ramp', books: 1, carpet: false, far: 0.6, further: false,
      set: 'Now the ramp rests on just one book, so it is gentler. The smooth board again.',
      says: 'It stops before the flag. On a gentler ramp the car picks up less speed, so it does not travel as far.' }
  ];

  var QS = [
    { id: 'what', q: 'What is friction?',
      opts: ['The resistance when two things rub together', 'A kind of magnet', 'A very strong wind'], right: 0,
      why: 'Friction is the resistance to motion when two objects rub together. It slows things down.' },
    { id: 'carpet', q: 'Why does a toy car roll less far on carpet than on a smooth board?',
      opts: ['There is more friction with the carpet', 'Carpet pulls it like a magnet', 'The car is heavier on carpet'], right: 0,
      why: 'There is more friction between the car and the carpet, so the car slows down sooner.' },
    { id: 'steep', q: 'A toy car rolls down a steeper ramp. What happens?',
      opts: ['It picks up more speed and goes further', 'It goes less far', 'It does not move at all'], right: 0,
      why: 'A steeper ramp lets the car pick up more speed, so it travels further.' },
    { id: 'rough', q: 'What makes friction happen?',
      opts: ['Rough parts of the two surfaces catch on each other', 'Light shining on them', 'Loud noises nearby'], right: 0,
      why: 'Friction happens when the rough parts of two things catch on one another as they rub together.' },
    { id: 'sledge', q: 'Why is sledging easy on an icy hill?',
      opts: ['The sledge and the ice are both smooth', 'Ice is warm', 'Icy hills are always short'], right: 0,
      why: 'Sledging on an icy hill is easy because the sledge and the ice are both smooth. Down a rough concrete drive it is almost impossible.' },
    { id: 'ball', q: 'Where will a rolled ball slow down sooner?',
      opts: ['On gravel', 'On a smooth floor', 'On ice'], right: 0,
      why: 'A ball rolled across gravel or a rough pavement slows down sooner than one rolled across a smooth floor or ice.' },
    { id: 'tyres', q: 'Which friction lets a car move along a road?',
      opts: ['Between its tyres and the road', 'Between its windows and the air', 'Between its seats and the driver'], right: 0,
      why: 'The friction between a car\u2019s tyres and the road is what lets the car move.' }
  ];

  GG.RAMP_FACTS = [
    'Friction is the resistance to motion when two objects rub together. It slows moving things down.',
    'Friction happens when the rough parts of two things catch on one another as they rub together.',
    'A toy car rolls less far on carpet than on a smooth surface, because there is more friction between the car and the carpet.',
    'A toy car travels further from a steeper ramp, because a steeper slope lets it pick up more speed.',
    'A ball rolled across gravel or a rough pavement slows down sooner than one rolled across a smooth floor or ice.',
    'Sledging down an icy hill is easy, because the sledge and the ice are both smooth. Down a rough concrete drive it is almost impossible.',
    'Friction is not only a nuisance: the friction between a car\u2019s tyres and the road is what lets the car move.',
    'Try it with a grown-up: make a ramp from a piece of cardboard and a pile of books, and roll a toy car down it. Mark how far it goes, then lay a towel at the bottom of the ramp and try again.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function guessOf(id) { for (var i = 0; i < GUESS.length; i++) if (GUESS[i].id === id) return GUESS[i]; return null; }
  function tryOf(id) { for (var i = 0; i < TRIES.length; i++) if (TRIES[i].id === id) return TRIES[i]; return null; }
  /* today's three, in a new order every day */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('ramp-order', 3) : [0, 1, 2];
    return o.map(function (k) { return TRIES[k]; });
  }
  function rightGuess(R) { return R.further ? 'further' : 'less'; }
  /* on the card: the ramp from the books down to the floor, and the floor to the right */
  var FLOOR = 352, TOPT = 300, RX0 = 40, FOOT = 190, BOOK = 16, FLAG = 250;
  /* the times in a try, in seconds: down the ramp, along the floor, and rest */
  var HOLD = 2.2, RUN = 3.4;
  function rampTop(books) { return TOPT - 4 - books * BOOK; }
  /* where the car is t seconds after she lets go: [x, y, angle] */
  function carAt(R, t) {
    var y0 = rampTop(R ? R.books : 3), H = TOPT - y0, len = Math.hypot(FOOT - RX0, H), ang = Math.atan2(H, FOOT - RX0);
    var dist = FLAG * (R ? R.far : 1), down = 0.45 + 0.25 * (1 - H / 90);
    if (t < down) { var f = Math.max(0, t) / down, k = f * f, s = 24 + (len - 24) * k; return [RX0 + s * Math.cos(ang), y0 + s * Math.sin(ang) - 4, ang]; }
    var u = Math.min(1, (t - down) / (RUN - down)), e = 1 - Math.pow(1 - u, 2);
    return [FOOT + dist * e, R && R.carpet ? TOPT - 5 : TOPT - 3, 0];
  }

  /* ------------------------------------------------------------------ */
  var RP = GG.Ramp = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, ramp: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TRIES: TRIES, GUESS: GUESS, QS: QS, RUN: RUN, HOLD: HOLD, FLAG: FLAG, FOOT: FOOT,
    rightGuess: rightGuess, order: order, carAt: carAt,
    data: function () {
      var d = GG.Save.data;
      if (!d.ramp || typeof d.ramp !== 'object') d.ramp = {};
      var s = d.ramp;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.ramp; return s && typeof s === 'object' ? s : null; },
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
      var stamp = GG.stationStamp(27);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber', 'Cabbage', 'Layers', 'Balloon', 'Pendulum', 'Heli', 'Tele', 'Tub', 'Pepper', 'Chroma'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(27); return this._spot; }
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
      /* the ring round the house is full by now (twenty-seven things to do
         share it), so if no spot is left there the frame looks a little
         further out, from 1100 px, in the same order as the others; the
         ramp race looks out to 1600 px, as the space to 1340 px is full too */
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
      GG.spotRuns++; this._spotStamp = GG.stationStamp(27);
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
    labelOf: function () { return ['RACE', 'ramp race']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the ramp race' : 'Tap to look at today\u2019s ramp race tries';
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
      GG.UI.toast('Near here there is a wooden ramp on a pile of books, with a toy car at the top. How far will it roll?', 6000);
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
    /* a pile of books with a wooden ramp from it down to a board on the grass, and a little red car, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 50;
      cv.width = 52 * S; cv.height = 54 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        /* the board along the grass */
        c.fillStyle = '#c49a68'; c.fillRect(-6, -2, 30, 3);
        /* the books */
        var B = ['#c0504a', '#4a7ac0', '#e0b040'];
        for (var i = 0; i < B.length; i++) { c.fillStyle = B[i]; c.fillRect(-23, -6 - i * 5, 14, 5); c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(-22, -5 - i * 5, 12, 1); }
        /* the ramp */
        c.strokeStyle = '#a87c50'; c.lineWidth = 3; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-14, -20); c.lineTo(-2, -1); c.stroke();
        /* the car, part way along the board */
        c.fillStyle = '#d83a3a'; c.fillRect(6, -8, 11, 5); c.fillRect(8, -11, 6, 3);
        c.fillStyle = '#bfe0f0'; c.fillRect(9, -10.5, 4, 2);
        c.fillStyle = '#2a2a2a'; ell(c, 8.5, -2.5, 1.8, 1.8); ell(c, 14.5, -2.5, 1.8, 1.8);
        /* the yellow flag */
        c.strokeStyle = '#6a5a44'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(21, -2); c.lineTo(21, -13); c.stroke();
        c.fillStyle = '#f2c230'; c.beginPath(); c.moveTo(21, -13); c.lineTo(26, -11); c.lineTo(21, -9); c.closePath(); c.fill();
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
      GG.UI.open('screen-ramp');
      var body = document.querySelector('#screen-ramp .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('rp-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('rp-stage');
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
      var ask = R ? (n === 1 ? ' The yellow flag shows where the car stopped on the first run, rolling down the ramp on three books onto the smooth board.' : '') + ' Try ' + n + ' of 3: ' + R.set + ' Will it roll further than the flag, or not as far?' : '';
      if (v.stage === 'run') this.say('Off it goes\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about friction:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about friction:' : 'Those were today\u2019s tries. Come back tomorrow to race again.');
      this.renderButtons();
      var note = GG.$('rp-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of tries: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('rp-facts');
      if (fl && !fl.children.length) GG.RAMP_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('rp-guess'), pick = GG.$('rp-pick'), acts = GG.$('rp-acts');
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
        if (Q) GG.answerOrder('ramp-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-ramp'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('rp-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the sky, a hedge far off and the grass */
      var g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, '#cfe9f8'); g.addColorStop(1, '#eef6ea');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#9ccc7a'; ell(c, 120, TOPT + 4, 190, 50); ell(c, 500, TOPT + 6, 200, 54);
      c.fillStyle = '#8cc46a'; c.fillRect(0, TOPT, CW, CH - TOPT);
      c.fillStyle = '#7ab45a'; c.fillRect(0, TOPT, CW, 4);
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
      /* the board along the grass, with the carpet over it when there is carpet, and a ruler */
      c.fillStyle = '#c49a68'; c.fillRect(FOOT - 10, TOPT - 2, CW - FOOT + 10, 10);
      c.fillStyle = '#a87c50'; c.fillRect(FOOT - 10, TOPT + 6, CW - FOOT + 10, 3);
      if (R.carpet) {
        c.fillStyle = '#7d5aa8'; c.fillRect(FOOT, TOPT - 4, CW - FOOT, 9);
        c.fillStyle = 'rgba(255,255,255,0.18)';
        for (i = FOOT + 2; i < CW; i += 5) c.fillRect(i, TOPT - 4, 2, 9);
      }
      c.fillStyle = '#f4e8b0'; c.fillRect(FOOT, TOPT + 14, CW - FOOT, 12);
      c.strokeStyle = 'rgba(110,90,50,0.8)'; c.lineWidth = 1;
      c.beginPath();
      for (i = 0; FOOT + i <= CW; i += 10) { var hi = i % 50 === 0 ? 8 : 4; c.moveTo(FOOT + i + 0.5, TOPT + 14); c.lineTo(FOOT + i + 0.5, TOPT + 14 + hi); }
      c.stroke();
      /* the pile of books and the ramp from its top down to the board */
      var y0 = rampTop(R.books), BC = ['#c0504a', '#4a7ac0', '#e0b040', '#5aa060', '#a060b0'];
      for (i = 0; i < R.books; i++) {
        c.fillStyle = BC[i % BC.length]; c.fillRect(16 - (i % 2) * 3, TOPT - (i + 1) * BOOK, 52, BOOK - 1);
        c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillRect(20 - (i % 2) * 3, TOPT - (i + 1) * BOOK + 3, 44, 2);
      }
      c.strokeStyle = '#8a6440'; c.lineWidth = 9; c.lineCap = 'round';
      c.beginPath(); c.moveTo(RX0, y0); c.lineTo(FOOT, TOPT - 1); c.stroke();
      c.strokeStyle = '#c49a68'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(RX0, y0 - 1); c.lineTo(FOOT, TOPT - 2); c.stroke();
      c.lineCap = 'butt';
      /* the yellow flag where the first run stopped */
      var fx = FOOT + FLAG;
      c.strokeStyle = '#6a5a44'; c.lineWidth = 2; c.beginPath(); c.moveTo(fx, TOPT); c.lineTo(fx, TOPT - 44); c.stroke();
      c.fillStyle = '#f2c230'; c.beginPath(); c.moveTo(fx, TOPT - 44); c.lineTo(fx + 22, TOPT - 37); c.lineTo(fx, TOPT - 30); c.closePath(); c.fill();
      /* the car */
      var P = carAt(R, fresh ? 0 : t);
      drawCar(c, P[0], P[1], P[2], !fresh && t > 0 && t < RUN ? t : 0);
      /* what is on test */
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '800 14px Nunito, sans-serif'; c.fillStyle = '#3e5a2a';
      var ended = !fresh && t >= RUN;
      c.fillText(ended ? R.name + (R.further ? ': further than the flag' : ': not as far as the flag') : (R.carpet ? 'Carpet on the floor' : (R.books > 3 ? 'A steeper ramp' : 'A gentler ramp')), 300, FLOOR + 28);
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
      document.querySelectorAll('[data-close="screen-ramp"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  /* how far it keeps from the others, as a part of their usual distance */
  var FAR = 0.5;
  /* v1.84: past the usual ring, from 1100 px out, in the same order (v1.98:
     out to 1600 px; nearest first, so up to 1340 px each spot keeps the
     same place in the list as for the other tables, and shares its answer) */
  var OUTER = null;
  function outerRing() {
    if (OUTER) return OUTER;
    var c = [];
    for (var dx = -1600; dx <= 1600; dx += 20) {
      for (var dy = -1600; dy <= 1600; dy += 20) {
        var d = Math.hypot(dx, dy);
        if (d > 1100 && d <= 1600) c.push([d, dx, dy]);
      }
    }
    c.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; });
    OUTER = c;
    return c;
  }

  /* the little red toy car, its wheels on the ground at (x, y), tipped by a; t turns its wheels */
  function drawCar(c, x, y, a, t) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = 'rgba(30,30,20,0.18)'; ell(c, 0, 1, 18, 3);
    c.fillStyle = '#d83a3a'; c.fillRect(-17, -15, 34, 10);
    c.beginPath(); c.moveTo(-9, -15); c.lineTo(-5, -24); c.lineTo(7, -24); c.lineTo(11, -15); c.closePath(); c.fill();
    c.fillStyle = '#bfe0f0'; c.beginPath(); c.moveTo(-6, -16); c.lineTo(-3.5, -22); c.lineTo(1, -22); c.lineTo(1, -16); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(3, -16); c.lineTo(3, -22); c.lineTo(6, -22); c.lineTo(8.5, -16); c.closePath(); c.fill();
    c.fillStyle = '#ffe080'; c.fillRect(14, -13, 3, 3);
    for (var k = -1; k <= 1; k += 2) {
      var wx = k * 10;
      c.fillStyle = '#2a2a2a'; ell(c, wx, -4, 5, 5);
      c.fillStyle = '#c8ccd2'; ell(c, wx, -4, 2, 2);
      c.strokeStyle = 'rgba(200,204,210,0.9)'; c.lineWidth = 1;
      var r = t * 24; c.beginPath(); c.moveTo(wx + Math.cos(r) * 4, -4 + Math.sin(r) * 4); c.lineTo(wx - Math.cos(r) * 4, -4 - Math.sin(r) * 4); c.stroke();
    }
    c.restore();
  }
  void RP;
})(window.GG = window.GG || {});
