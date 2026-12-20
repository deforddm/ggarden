/* Guin's Garden - v1.88: The pendulum race.

   A little wooden frame with two pendulums hanging side by side. Each day
   there are three races of ten swings: a short string against a long one,
   a light weight against a heavy one, and a little pull back against a
   bigger one. Before each race she says which will finish first, or
   whether they will finish together, then watches them swing.

   Every fact was checked (December 2026):
   - American Physical Society, PhysicsQuest "Swinging Science": the length
     of the string "is the only variable (that we can easily change) that
     affects the period of a pendulum"; "The longer the string, the more
     time it takes for the pendulum to go through one swing"; "changing the
     pendulum's mass will not change how fast it swings"; started higher,
     "It will still take the same time to get through one swing, it will
     just be going faster at the bottom of the swing".
   - Science Buddies, "Swing Low: Investigate the Motion of a Pendulum":
     "The time it takes a pendulum to swing back to its original position
     is called the period of the pendulum"; pendulums are found in
     grandfather (longcase) clocks.
   - University of Virginia Physics (Michael Fowler), "The Pendulum":
     "Galileo was the first to record that the period of a swinging lamp
     high in a cathedral was independent of the amplitude"; the period does
     depend on the amplitude, "but provided the angular amplitude is kept
     small, this is a small effect", and "As the amplitude of pendulum
     motion increases, the period lengthens"; pendulums of different masses
     and the same length "behave identically"; the period goes as the
     square root of the length (so four times the length, twice the time);
     "In 1657, Huygens constructed the first pendulum clock, a vast
     improvement in timekeeping over all previous techniques".
   - National Physical Laboratory, "Measurement at home: Give me a second"
     report: a pendulum whose swing there and back takes one second is
     about 24.9 cm long; the swing gets smaller each time "due to friction
     in the pinion and air resistance".

   How it is drawn is the game's own. The race is drawn faster than a real
   pendulum swings, with each pendulum's time for a swing worked out from
   its length (and, for the bigger pull back, the small extra time a wider
   swing takes), so what she sees is what would happen.

   Sparkles: 1 for each day's three races, 1 more when all three guesses
   were right, and 1 for each of seven questions answered (one a day, after
   the races). Saved: Save.data.pendulum = { days, right (days with all
   three right), best, day, got (that day's guesses), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the static balloon */
  var WAIT = 675;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* what she can say about a race */
  var GUESS = [
    { id: 'left', name: 'The left one' },
    { id: 'right', name: 'The right one' },
    { id: 'same', name: 'Both together' }
  ];
  /* the three races. a and b are the two pendulums (string length on the
     card in px, the weight on the end, how far it is pulled back in
     radians); which side each goes on is shuffled every day. win says
     which of a and b finishes ten swings first, or 'same'. */
  var RACES = [
    { id: 'length', name: 'Length', a: { len: 60, bob: 'mid', amp: 0.3 }, b: { len: 240, bob: 'mid', amp: 0.3 }, win: 'a',
      set: 'One pendulum has a short string and the other a long one. The weights are the same, and both are pulled back the same amount.',
      says: 'The short string won easily. The longer the string, the more time each swing takes: this one is four times as long, so each swing takes twice as long.' },
    { id: 'weight', name: 'Weight', a: { len: 100, bob: 'light', amp: 0.3 }, b: { len: 100, bob: 'heavy', amp: 0.3 }, win: 'same',
      set: 'Both strings are the same length, and both are pulled back the same amount. One has a little wooden bead on the end, the other a heavy metal weight.',
      says: 'They swung together all the way. Changing the weight does not change how fast a pendulum swings.' },
    { id: 'push', name: 'Pull', a: { len: 100, bob: 'mid', amp: 0.12 }, b: { len: 100, bob: 'mid', amp: 0.3 }, win: 'same',
      set: 'The two pendulums are just the same, but one is pulled back only a little and the other much further.',
      says: 'They finished at almost exactly the same moment. The one pulled back further goes faster at the bottom, but it has further to go, so each swing takes almost the same time.' }
  ];
  var SWINGS = 10;
  /* seconds for one swing there and back on the card, for a 60 px string (the race is sped up) */
  var T60 = 0.5;

  var QS = [
    { id: 'period', q: 'What is the time a pendulum takes to swing there and back called?',
      opts: ['Its period', 'Its weight', 'Its length'], right: 0,
      why: 'The time for one swing there and back is called the pendulum\u2019s period.' },
    { id: 'longer', q: 'Which swings back and forth more slowly: a pendulum on a long string, or one on a short string?',
      opts: ['The one on the long string', 'The one on the short string', 'They are just the same'], right: 0,
      why: 'The longer the string, the more time each swing takes.' },
    { id: 'heavier', q: 'You hang a heavier weight on the same string. What happens to the time each swing takes?',
      opts: ['It stays the same', 'It gets longer', 'It gets shorter'], right: 0,
      why: 'Changing the weight does not change how fast a pendulum swings. Pendulums with the same length swing together.' },
    { id: 'pull', q: 'You pull a pendulum back further before you let go, but not hugely far. What happens to the time each swing takes?',
      opts: ['It stays almost the same', 'It doubles', 'It halves'], right: 0,
      why: 'It goes faster at the bottom, but it has further to go, so each swing takes almost exactly the same time. Only very big swings take a little longer.' },
    { id: 'four', q: 'A pendulum\u2019s string is made four times as long. How long does each swing take now?',
      opts: ['Twice as long', 'Four times as long', 'Just as long as before'], right: 0,
      why: 'A longer string makes each swing take longer, but not as much longer as you might think: four times the length makes each swing take twice as long.' },
    { id: 'second', q: 'About how long is a pendulum that swings there and back once every second?',
      opts: ['About 25 centimetres', 'About 2 metres', 'About 2 centimetres'], right: 0,
      why: 'A pendulum about 25 centimetres long takes about one second to swing there and back.' },
    { id: 'galileo', q: 'Who was the first to write down that a lamp swinging high in a cathedral took the same time for every swing, big or small?',
      opts: ['Galileo', 'Christiaan Huygens', 'Isaac Newton'], right: 0,
      why: 'It was Galileo. Later, Christiaan Huygens used a pendulum to build the first pendulum clock.' }
  ];

  GG.PENDULUM_FACTS = [
    'A pendulum is a weight hanging from a string or a rod, free to swing back and forth.',
    'The time a pendulum takes to swing there and back is called its period.',
    'The longer the string, the more time each swing takes. A string four times as long makes each swing take twice as long.',
    'Changing the weight does not change how fast a pendulum swings. Pendulums of the same length swing together, light or heavy.',
    'Pulling a pendulum back further makes it go faster at the bottom, but each swing takes almost exactly the same time, as long as the swings are not too big. Very big swings take a little longer each.',
    'A pendulum about 25 centimetres long takes about one second to swing there and back.',
    'A real pendulum\u2019s swings slowly get smaller, because of air pushing against it and rubbing where it hangs.',
    'Galileo was the first to write down that a lamp swinging high in a cathedral took the same time for every swing, whether the swings were big or small. In the 1650s, Christiaan Huygens built the first pendulum clock, and it kept time far better than any clock before it. Grandfather clocks have pendulums too.',
    'Try it: tie a small weight to a piece of string, count its swings for 15 seconds, then try again with the string half as long.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function guessOf(id) { for (var i = 0; i < GUESS.length; i++) if (GUESS[i].id === id) return GUESS[i]; return null; }
  /* seconds for one swing there and back on the card: from the length, and a little more for a wider swing */
  function period(P) { return T60 * Math.sqrt(P.len / 60) * (1 + P.amp * P.amp / 16); }
  /* the angle at a time t seconds after letting go */
  function angle(P, t) { return P.amp * Math.cos(TAU * t / period(P)); }
  /* which side today's pendulum a hangs on: the same all day, shuffled from day to day */
  function aLeft(R) { return GG.answerOrder ? GG.answerOrder('pendulum-side-' + R.id, 2)[0] === 0 : true; }
  /* the right guess for a race, as she would say it */
  function rightGuess(R) { return R.win === 'same' ? 'same' : ((R.win === 'a') === aLeft(R) ? 'left' : 'right'); }
  /* how long a race lasts on the card: until the faster one has done ten swings, or both have when they tie */
  function raceTime(R) { return R.win === 'same' ? SWINGS * Math.max(period(R.a), period(R.b)) : SWINGS * Math.min(period(R.a), period(R.b)); }

  /* on the card */
  var BAR = 46, LX = 190, RX = 410, HOLD = 2.2;

  /* ------------------------------------------------------------------ */
  var PD = GG.Pendulum = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, pendulum: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    RACES: RACES, GUESS: GUESS, QS: QS,
    period: period, rightGuess: rightGuess, aLeft: aLeft, raceTime: raceTime,
    data: function () {
      var d = GG.Save.data;
      if (!d.pendulum || typeof d.pendulum !== 'object') d.pendulum = {};
      var s = d.pendulum;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.pendulum; return s && typeof s === 'object' ? s : null; },
    doneToday: function () { var D = this.peek(); return !!(D && D.day === day()); },
    canStart: function () { return !this.doneToday(); },
    busy: function () { return this.canStart(); },
    /* the day's guesses so far, { race id: what she said } */
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextRace: function () { var G = this.got(); for (var i = 0; i < RACES.length; i++) if (!(RACES[i].id in G)) return RACES[i]; return null; },
    score: function (G) { var n = 0; for (var i = 0; i < RACES.length; i++) if (G[RACES[i].id] === rightGuess(RACES[i])) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(21);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber', 'Cabbage', 'Layers', 'Balloon'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(21); return this._spot; }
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
      /* the ring round the house is full by now (twenty-two things to do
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
      GG.spotRuns++; this._spotStamp = GG.stationStamp(21);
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
      return s && x > s.x - 28 && x < s.x + 28 && y > s.y - 56 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['SWING', 'pendulum race']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to race the pendulums' : 'Tap to look at today\u2019s pendulum races';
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
      GG.UI.toast('Near here there is a wooden frame with two pendulums. Which one will finish ten swings first?', 6000);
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
    /* the wooden frame, painted once; the two pendulums are drawn on it, swinging gently */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 56;
      cv.width = 52 * S; cv.height = 60 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 22, 4.5);
        c.fillStyle = '#7a5434'; c.fillRect(-19, -44, 3, 46); c.fillRect(16, -44, 3, 46);
        c.fillStyle = '#5e3f26'; c.fillRect(-22, 0, 9, 3); c.fillRect(13, 0, 9, 3);
        c.fillStyle = '#a87c50'; c.fillRect(-21, -46, 42, 3);
        c.fillStyle = '#c49a68'; c.fillRect(-21, -46, 42, 1);
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 26, y - 56, 52, 60);
      /* two pendulums, a short one and a long one, swinging at their own pace */
      var t = ((typeof performance !== 'undefined' && performance.now) ? performance.now() : 0) / 1000;
      var swing = function (px, len, T, col, r) {
        var a = 0.3 * Math.cos(TAU * t / T), bx = px + Math.sin(a) * len, by = y - 45 + Math.cos(a) * len;
        c.strokeStyle = 'rgba(70,50,30,0.8)'; c.lineWidth = 0.8;
        c.beginPath(); c.moveTo(px, y - 45); c.lineTo(bx, by); c.stroke();
        c.fillStyle = col; ell(c, bx, by, r, r);
      };
      swing(x - 7, 14, 1.1, '#c8433a', 3);
      swing(x + 7, 30, 1.6, '#3a7ac8', 3);
      if (this.busy()) {
        var tt = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(tt * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x, sy = y - 62;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      this.open_ = true;
      this.fit();
      this.v = { stage: this.doneToday() ? 'done' : 'guess', race: null, raceT0: 0, last: null, said: null, asked: null, wrong: {} };
      this.render();
      GG.UI.open('screen-pendulum');
      var body = document.querySelector('#screen-pendulum .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('pd-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('pd-stage');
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
    /* nothing on the card is moving: no race on (when one ends, the picture stops at the finish) */
    still: function () { return this.v.stage !== 'race'; },

    /* ---------- what she does ---------- */
    guess: function (id) {
      var v = this.v, R = this.nextRace();
      if (!v || v.stage !== 'guess' || !R || !guessOf(id) || !this.canStart()) return;
      var D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[R.id] = id;
      GG.Save.save();
      v.stage = 'race'; v.race = R; v.raceT0 = Date.now(); v.raceLen = raceTime(R); v.last = R.id; v.told = false;
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    /* the race has just ended: say how it went, while the picture holds the finish */
    tell: function () {
      var v = this.v, R = v && v.race;
      if (!v || !R || v.told) return;
      v.told = true;
      var right = this.got()[R.id] === rightGuess(R);
      v.said = (right ? 'Just as you said! ' : 'Not what you said. ') + R.says;
      this.say(v.said);
    },
    /* a moment later: on to the next race, or the end */
    finished: function () {
      var v = this.v, R = v && v.race;
      if (!v || v.stage !== 'race' || !R) return;
      this.tell();
      v.race = null;
      if (!this.nextRace()) this.finish();
      else v.stage = 'guess';
      this.render(true);
    },
    finish: function () {
      var v = this.v, D = this.data(), G = this.got();
      if (this.doneToday()) return;
      var n = this.score(G), all = n === RACES.length, pay = PAY_DAY + (all ? PAY_GUESS : 0);
      D.days++; D.day = day();
      if (all) D.right++;
      if (n > D.best) D.best = n;
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done';
      v.said = (v.said ? v.said + ' ' : '') + 'That is all three races. You said ' + n + ' of 3 right. \u2726 +' + pay + '.';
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
      var R = this.nextRace(), n = R ? RACES.indexOf(R) + 1 : 0;
      var ask = R ? ' Race ' + n + ' of 3: ' + R.set + ' Which will finish ten swings first?' : '';
      if (v.stage === 'race') this.say('And they\u2019re off! Watch the swings add up\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about pendulums:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about pendulums:' : 'Those were today\u2019s races. Come back tomorrow to race them again.');
      this.renderButtons();
      var note = GG.$('pd-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of races: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('pd-facts');
      if (fl && !fl.children.length) GG.PENDULUM_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('pd-guess'), pick = GG.$('pd-pick'), acts = GG.$('pd-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var show = v.stage === 'guess' && this.nextRace();
        gs.classList.toggle('hidden', !show);
        if (show) GUESS.forEach(function (G) { add(gs, G.name, '', function () { self.guess(G.id); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('pendulum-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-pendulum'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('pd-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the wall, the floor, and the frame */
      c.fillStyle = '#eef0e6'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(120,130,100,0.10)';
      for (i = 0; i < 7; i++) c.fillRect(0, 22 + i * 52, CW, 2);
      c.fillStyle = '#a87c50'; c.fillRect(0, 352, CW, CH - 352);
      c.fillStyle = '#c49a68'; c.fillRect(0, 352, CW, 5);
      c.fillStyle = '#7a5434'; c.fillRect(96, BAR - 6, 10, 352 - BAR + 6); c.fillRect(494, BAR - 6, 10, 352 - BAR + 6);
      c.fillStyle = '#a87c50'; c.fillRect(88, BAR - 12, 424, 12);
      c.fillStyle = '#c49a68'; c.fillRect(88, BAR - 12, 424, 3);
      /* which race is on show: the one running, else the next, else the last one run */
      var R = v.race || (v.stage === 'guess' ? this.nextRace() : null), running = v.stage === 'race' && v.race, t = 0;
      if (!R && v.last) for (i = 0; i < RACES.length; i++) if (RACES[i].id === v.last) R = RACES[i];
      if (!R) R = RACES[0];
      if (running) {
        var el = (now - v.raceT0) / 1000;
        t = Math.min(el, v.raceLen);
        if (el >= v.raceLen) this.tell();
        if (el >= v.raceLen + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === R.id && v.raceT0) t = v.raceLen || 0;
      var L = aLeft(R) ? R.a : R.b, Rt = aLeft(R) ? R.b : R.a;
      var fresh = !(v.last === R.id && v.raceT0);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      [[LX, L], [RX, Rt]].forEach(function (pp) {
        var x = pp[0], P = pp[1];
        /* waiting for the race: held back at the start; when it ends the picture stops there */
        var a = fresh ? P.amp : angle(P, t);
        var bx = x + Math.sin(a) * P.len, by = BAR + Math.cos(a) * P.len;
        c.strokeStyle = 'rgba(70,50,30,0.85)'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(x, BAR); c.lineTo(bx, by); c.stroke();
        c.fillStyle = '#5e3f26'; ell(c, x, BAR, 4, 4);
        drawBob(c, bx, by, P.bob);
        /* the swings so far */
        var n = fresh ? 0 : Math.min(SWINGS, Math.floor(t / period(P) + 1e-6));
        c.font = '800 15px Nunito, sans-serif'; c.fillStyle = '#4a3a28';
        c.fillText(n + (n === 1 ? ' swing' : ' swings'), x, 330);
        if (n >= SWINGS) { c.fillStyle = '#4a9a3a'; c.fillText('\u2713 ten!', x, 312); }
      });
      /* the three races along the top, with a tick or a cross once raced */
      var G = this.got();
      c.font = '800 12px Nunito, sans-serif';
      for (i = 0; i < RACES.length; i++) {
        var rr = RACES[i], tx = 210 + i * 90, has = rr.id in G, done = has && !(running && rr === v.race);
        c.fillStyle = rr === R ? 'rgba(240,176,48,0.35)' : 'rgba(255,255,255,0.7)';
        c.fillRect(tx - 40, 6, 80, 22);
        c.fillStyle = '#4a3a28'; c.fillText(rr.name, done ? tx - 8 : tx, 17);
        if (done) { var ok = G[rr.id] === rightGuess(rr); c.fillStyle = ok ? '#4a9a3a' : '#b0583a'; c.fillText(ok ? '\u2713' : '\u2717', tx + 28, 17); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-pendulum"]').forEach(function (e) {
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

  /* the weight on the end: a little wooden bead, a middling brass weight, or a heavy iron one,
     each centred where the string ends, so every pendulum is as long as its string */
  function drawBob(c, x, y, kind) {
    if (kind === 'light') {
      c.fillStyle = '#c99660'; ell(c, x, y, 8, 8);
      c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, x - 2.5, y - 2.5, 2.5, 2.5);
    } else if (kind === 'heavy') {
      c.fillStyle = '#5c6670'; ell(c, x, y, 19, 19);
      c.fillStyle = '#7d8890'; ell(c, x, y, 14, 14);
      c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, x - 6, y - 7, 4, 4);
    } else {
      c.fillStyle = '#c9a03a'; ell(c, x, y, 12, 12);
      c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, x - 4, y - 4, 3, 3);
    }
  }
  void PD;
})(window.GG = window.GG || {});
