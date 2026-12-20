/* Guin's Garden - v1.89: The helicopter drop.

   A tall wooden stand with two paper helicopters held up by clothes pegs.
   Each day there are three drops: long blades against short ones, one
   paper clip against three, and a paper helicopter against the same paper
   crumpled into a ball. Before each drop she says which will stay in the
   air longer, or whether they will land together, then lets them go and
   watches them spin down. It is a game about the winged seeds of maples,
   sycamores and ash trees, which spin in just the same way.

   Every fact was checked (December 2026):
   - Woodland Trust, "Helicopter seeds" (blog): in the UK they come from
     sycamore, ash, field maple and Norway maple; "When fruits have wings
     like this, they're called samaras"; "the whole structure rotates like
     helicopter blades"; spinning, they "float on the air before landing",
     and "They can travel further this way than if they fell straight down
     to the ground"; research "has found that they generate a tornado-like
     vortex".
   - Science Buddies, "Paper Helicopter": once it spins, it "should
     generate a push called "lift" which slows its descent"; "The paper
     helicopter that has shorter blades should fall faster because the
     shorter blades do not generate as much lift"; "The more lift they
     generated, the slower they fell"; "Have you ever seen a maple seed
     twirling as it falls through the air?"
   - Scientific American, "Make a Whirlybird from Paper": the spinning
     blades generate "additional lift that slows the whirlybird even as it
     drops", so "it will fall much slower than if you crumpled up the same
     piece of paper and dropped it"; "As you add paper clips, the whirlybird
     should fall faster and faster", until it "drops so fast that it does
     not spin at all".

   How it is drawn is the game's own. The drop is a picture of what
   happens, not a measurement: each helicopter falls at its own steady
   speed, the heavier and the shorter-bladed ones faster, and the paper
   ball fastest of all.

   Sparkles: 1 for each day's three drops, 1 more when all three guesses
   were right, and 1 for each of seven questions answered (one a day, after
   the drops). Saved: Save.data.heli = { days, right (days with all three
   right), best, day, got (that day's guesses), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the pendulum race */
  var WAIT = 705;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* what she can say about a drop */
  var GUESS = [
    { id: 'left', name: 'The left one' },
    { id: 'right', name: 'The right one' },
    { id: 'same', name: 'Both together' }
  ];
  /* the three drops. a and b are the two things dropped (blade length on
     the card in px, 0 for a paper ball; paper clips; steady falling speed
     in px a second); which side each goes on is shuffled every day. win
     says which of a and b stays in the air longer. */
  var DROPS = [
    { id: 'blades', name: 'Blades', a: { blade: 34, clips: 1, v: 70 }, b: { blade: 17, clips: 1, v: 112 }, win: 'a',
      set: 'One helicopter has long blades and the other short ones. Each has one paper clip.',
      says: 'The long blades stayed up longer. Longer blades make more lift, a push upwards, so the helicopter falls more slowly.' },
    { id: 'clips', name: 'Clips', a: { blade: 28, clips: 1, v: 78 }, b: { blade: 28, clips: 3, v: 128 }, win: 'a',
      set: 'Both helicopters have the same blades. One has one paper clip, the other three.',
      says: 'The one with one paper clip stayed up longer. More paper clips make a helicopter heavier, so it falls faster.' },
    { id: 'ball', name: 'Ball', a: { blade: 28, clips: 1, v: 78 }, b: { blade: 0, clips: 1, v: 430 }, win: 'a',
      set: 'One is a paper helicopter. The other is the very same kind of paper, crumpled into a ball, with the same paper clip.',
      says: 'The helicopter stayed up far longer. Its spinning blades make lift that slows it down. The paper ball has no blades, so it drops fast.' }
  ];

  var QS = [
    { id: 'samara', q: 'What are seeds with wings, like a maple\u2019s, called?',
      opts: ['Samaras', 'Acorns', 'Pine cones'], right: 0,
      why: 'Fruits with wings like this are called samaras.' },
    { id: 'spin', q: 'What does spinning do for a helicopter seed?',
      opts: ['It slows its fall, so it can travel further', 'It makes it fall faster', 'It helps it grow'], right: 0,
      why: 'Spinning makes it float on the air before it lands, so it can travel further from its tree than if it fell straight down.' },
    { id: 'short', q: 'Which falls faster: a paper helicopter with long blades, or one with short blades?',
      opts: ['The one with short blades', 'The one with long blades', 'They fall just the same'], right: 0,
      why: 'Short blades make less lift, the push upwards that slows it down, so it falls faster.' },
    { id: 'clips', q: 'What happens when you add more paper clips to a paper helicopter?',
      opts: ['It falls faster', 'It falls more slowly', 'It floats away'], right: 0,
      why: 'More paper clips make it heavier, so it falls faster and faster. With too many, it drops so fast that it does not spin at all.' },
    { id: 'ball', q: 'You crumple the same piece of paper into a ball. Which falls faster, the ball or the helicopter?',
      opts: ['The paper ball', 'The paper helicopter', 'They fall just the same'], right: 0,
      why: 'The ball falls much faster. The helicopter\u2019s spinning blades slow it down.' },
    { id: 'lift', q: 'What is the push upwards that spinning blades make called?',
      opts: ['Lift', 'Gravity', 'Friction'], right: 0,
      why: 'It is called lift. The more lift the blades make, the more slowly the helicopter falls.' },
    { id: 'trees', q: 'Which of these trees has helicopter seeds?',
      opts: ['The sycamore', 'The oak', 'The apple tree'], right: 0,
      why: 'Sycamore, ash and maple trees all have helicopter seeds.' }
  ];

  GG.HELI_FACTS = [
    'Some trees have seeds with a wing. As they fall, they spin round like the blades of a helicopter. Fruits with wings like this are called samaras.',
    'Sycamore, ash and maple trees all have helicopter seeds.',
    'Spinning makes the seeds float on the air before they land, so they can travel further from their tree than if they fell straight down.',
    'Scientists have found that a spinning seed makes a little tornado-like swirl in the air as it falls.',
    'A paper helicopter works the same way. As it falls its blades spin, and the spinning makes lift, a push upwards that slows it down.',
    'Shorter blades make less lift, so a helicopter with short blades falls faster.',
    'Adding paper clips makes a paper helicopter heavier, so it falls faster and faster. With too many, it drops so fast that it does not spin at all.',
    'Crumple the same paper into a ball and drop it, and it falls much faster than the helicopter.',
    'Try it: cut and fold a strip of paper into a helicopter with two blades, put a paper clip on the bottom, and drop it from somewhere high. Then try longer or shorter blades.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function guessOf(id) { for (var i = 0; i < GUESS.length; i++) if (GUESS[i].id === id) return GUESS[i]; return null; }
  /* on the card: where the pegs hold them, and the floor */
  var BAR = 58, TOPY = 84, FLOOR = 346, LX = 200, RX = 400, HOLD = 2.2, TAUF = 0.3, K = 1.7;
  /* how far it has fallen t seconds after letting go: speeding up for a moment, then steady */
  function fallen(P, t) { return P.v * Math.max(0, t - TAUF * (1 - Math.exp(-t / TAUF))); }
  /* seconds until it lands */
  function landT(P) {
    var d = FLOOR - TOPY - (P.blade ? 36 : 16), lo = 0, hi = 30;
    for (var k = 0; k < 40; k++) { var m = (lo + hi) / 2; if (fallen(P, m) < d) lo = m; else hi = m; }
    return hi;
  }
  /* which side today's a goes on: the same all day, shuffled from day to day */
  function aLeft(R) { return GG.answerOrder ? GG.answerOrder('heli-side-' + R.id, 2)[0] === 0 : true; }
  function rightGuess(R) { return R.win === 'same' ? 'same' : ((R.win === 'a') === aLeft(R) ? 'left' : 'right'); }
  function dropTime(R) { return Math.max(landT(R.a), landT(R.b)); }

  /* ------------------------------------------------------------------ */
  var HD = GG.Heli = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, heli: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    DROPS: DROPS, GUESS: GUESS, QS: QS,
    landT: landT, rightGuess: rightGuess, aLeft: aLeft, dropTime: dropTime,
    data: function () {
      var d = GG.Save.data;
      if (!d.heli || typeof d.heli !== 'object') d.heli = {};
      var s = d.heli;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.heli; return s && typeof s === 'object' ? s : null; },
    doneToday: function () { var D = this.peek(); return !!(D && D.day === day()); },
    canStart: function () { return !this.doneToday(); },
    busy: function () { return this.canStart(); },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextDrop: function () { var G = this.got(); for (var i = 0; i < DROPS.length; i++) if (!(DROPS[i].id in G)) return DROPS[i]; return null; },
    score: function (G) { var n = 0; for (var i = 0; i < DROPS.length; i++) if (G[DROPS[i].id] === rightGuess(DROPS[i])) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(22);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber', 'Cabbage', 'Layers', 'Balloon', 'Pendulum'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(22); return this._spot; }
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
      /* the ring round the house is full by now (twenty-three things to do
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
      this._spot = found || { x: H.x + 300, y: H.y + 1180 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(22);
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
    labelOf: function () { return ['DROP', 'helicopter drop']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to drop the paper helicopters' : 'Tap to look at today\u2019s helicopter drops';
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
      GG.UI.toast('Near here there is a tall stand with two paper helicopters, made to spin like the winged seeds of a maple tree. Which one will stay in the air longer?', 6000);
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
    /* a tall stand with a paper helicopter on top, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 66;
      cv.width = 52 * S; cv.height = 70 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 20, 4.5);
        c.fillStyle = '#7a5434'; c.fillRect(-16, -54, 3, 56); c.fillRect(13, -54, 3, 56);
        c.fillStyle = '#5e3f26'; c.fillRect(-14, -36, 28, 2); c.fillRect(-14, -18, 28, 2);
        c.fillStyle = '#a87c50'; c.fillRect(-19, -57, 38, 4);
        c.fillStyle = '#c49a68'; c.fillRect(-19, -57, 38, 1.5);
        /* a paper helicopter on its peg */
        c.fillStyle = '#d8b070'; c.fillRect(-1, -53, 2, 4);
        c.fillStyle = '#ffe98a'; c.fillRect(-1.5, -49, 3, 12);
        c.strokeStyle = '#ffe98a'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -49); c.lineTo(-9, -52); c.moveTo(0, -49); c.lineTo(9, -46); c.stroke();
        c.fillStyle = '#9aa6b0'; c.fillRect(-1.5, -38, 3, 3);
        /* two winged seeds lying on the grass */
        c.fillStyle = '#b8864e';
        ell(c, -8, 0, 1.6, 1.6); ell(c, 9, -1, 1.6, 1.6);
        c.fillStyle = 'rgba(200,160,100,0.85)'; ell(c, -4.5, -1.2, 4, 1.4, -0.3); ell(c, 12.5, -2.2, 4, 1.4, 0.4);
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 26, y - 66, 52, 70);
      if (this.busy()) {
        var tt = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(tt * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x, sy = y - 72;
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
      GG.UI.open('screen-heli');
      var body = document.querySelector('#screen-heli .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('hl-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('hl-stage');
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
    /* nothing on the card is moving: no drop on (when one ends, the picture stops with both landed) */
    still: function () { return this.v.stage !== 'race'; },

    /* ---------- what she does ---------- */
    guess: function (id) {
      var v = this.v, R = this.nextDrop();
      if (!v || v.stage !== 'guess' || !R || !guessOf(id) || !this.canStart()) return;
      var D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[R.id] = id;
      GG.Save.save();
      v.stage = 'race'; v.race = R; v.raceT0 = Date.now(); v.raceLen = dropTime(R); v.last = R.id; v.told = false;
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
      if (!this.nextDrop()) this.finish();
      else v.stage = 'guess';
      this.render(true);
    },
    finish: function () {
      var v = this.v, D = this.data(), G = this.got();
      if (this.doneToday()) return;
      var n = this.score(G), all = n === DROPS.length, pay = PAY_DAY + (all ? PAY_GUESS : 0);
      D.days++; D.day = day();
      if (all) D.right++;
      if (n > D.best) D.best = n;
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done';
      v.said = (v.said ? v.said + ' ' : '') + 'That is all three drops. You said ' + n + ' of 3 right. \u2726 +' + pay + '.';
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
      var R = this.nextDrop(), n = R ? DROPS.indexOf(R) + 1 : 0;
      var ask = R ? ' Drop ' + n + ' of 3: ' + R.set + ' Which will stay in the air longer?' : '';
      if (v.stage === 'race') this.say('Pegs open! Down they come\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about helicopter seeds:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about helicopter seeds:' : 'Those were today\u2019s drops. Come back tomorrow to drop them again.');
      this.renderButtons();
      var note = GG.$('hl-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of drops: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('hl-facts');
      if (fl && !fl.children.length) GG.HELI_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('hl-guess'), pick = GG.$('hl-pick'), acts = GG.$('hl-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var show = v.stage === 'guess' && this.nextDrop();
        gs.classList.toggle('hidden', !show);
        if (show) GUESS.forEach(function (G) { add(gs, G.name, '', function () { self.guess(G.id); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('heli-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-heli'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('hl-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the sky, a maple at the side, the grass, and the stand */
      var g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, '#cfe9f8'); g.addColorStop(1, '#eef6ea');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#8a6a48'; c.fillRect(538, 150, 16, FLOOR - 150);
      c.fillStyle = '#6aa84a'; ell(c, 546, 120, 62, 70); c.fillStyle = '#7cba58'; ell(c, 528, 104, 34, 34);
      c.fillStyle = '#8cc46a'; c.fillRect(0, FLOOR, CW, CH - FLOOR);
      c.fillStyle = '#7ab45a'; c.fillRect(0, FLOOR, CW, 4);
      c.fillStyle = '#7a5434'; c.fillRect(112, BAR - 6, 10, FLOOR - BAR + 6); c.fillRect(478, BAR - 6, 10, FLOOR - BAR + 6);
      c.fillStyle = '#a87c50'; c.fillRect(104, BAR - 12, 392, 12);
      c.fillStyle = '#c49a68'; c.fillRect(104, BAR - 12, 392, 3);
      /* which drop is on show: the one running, else the next, else the last one done */
      var R = v.race || (v.stage === 'guess' ? this.nextDrop() : null), running = v.stage === 'race' && v.race, t = 0;
      if (!R && v.last) for (i = 0; i < DROPS.length; i++) if (DROPS[i].id === v.last) R = DROPS[i];
      if (!R) R = DROPS[0];
      if (running) {
        var el = (now - v.raceT0) / 1000;
        t = Math.min(el, v.raceLen);
        if (el >= v.raceLen) this.tell();
        if (el >= v.raceLen + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === R.id && v.raceT0) t = v.raceLen || 0;
      var fresh = !(v.last === R.id && v.raceT0);
      var L = aLeft(R) ? R.a : R.b, Rt = aLeft(R) ? R.b : R.a, order = [];
      c.textAlign = 'center'; c.textBaseline = 'middle';
      [[LX, L], [RX, Rt]].forEach(function (pp) {
        var x = pp[0], P = pp[1], lt = landT(P), down = fresh ? 0 : Math.min(fallen(P, t), FLOOR - TOPY - (P.blade ? 36 : 16));
        /* the peg, open once it has let go */
        c.fillStyle = '#d8b070'; c.fillRect(x - 3, BAR, 6, 14); c.fillRect(fresh ? x - 3 : x - 7, BAR + 10, 4, 10); c.fillRect(fresh ? x - 1 : x + 3, BAR + 10, 4, 10);
        var y = TOPY + down, spin = fresh ? 0 : down * (P.blade ? 0.09 : 0), landed = !fresh && t >= lt;
        if (landed) spin = (FLOOR - TOPY) * 0.09;
        if (P.blade) drawHeli(c, x, y, P.blade, P.clips, spin, landed);
        else drawBall(c, x, y, landed);
        if (landed) order.push([lt, x]);
      });
      /* which landed first and which second */
      order.sort(function (a, b) { return a[0] - b[0]; });
      c.font = '800 14px Nunito, sans-serif'; c.fillStyle = '#3e5a2a';
      order.forEach(function (o, k) { c.fillText(order.length === 2 && Math.abs(order[0][0] - order[1][0]) < 0.05 ? 'Landed together' : (k ? 'Landed second' : 'Landed first'), o[1], FLOOR + 30); });
      /* the three drops along the top, with a tick or a cross once done */
      var G = this.got();
      c.font = '800 12px Nunito, sans-serif';
      for (i = 0; i < DROPS.length; i++) {
        var rr = DROPS[i], tx = 210 + i * 90, has = rr.id in G, done = has && !(running && rr === v.race);
        c.fillStyle = rr === R ? 'rgba(240,176,48,0.35)' : 'rgba(255,255,255,0.75)';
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
      document.querySelectorAll('[data-close="screen-heli"]').forEach(function (e) {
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

  /* a paper helicopter seen from the side: a strip of paper, paper clips at the bottom, and two
     blades at the top that look longer and shorter as they spin round */
  function drawHeli(c, x, y, blade, clips, spin, landed) {
    c.save(); c.translate(x, y); c.scale(K, K);
    if (landed) { c.translate(0, 18); c.rotate(1.35); c.translate(0, -10); }
    var cs = Math.cos(spin), sn = Math.sin(spin);
    c.fillStyle = PAPER; c.strokeStyle = 'rgba(120,90,40,0.7)'; c.lineWidth = 0.8;
    c.fillRect(-4, -2, 8, 22); c.strokeRect(-4, -2, 8, 22);
    /* the two blades, folded opposite ways */
    c.fillStyle = cs > 0 ? PAPER : PAPER2;
    c.beginPath(); c.moveTo(0, -2); c.lineTo(blade * cs, -6 - 4 * sn); c.lineTo(blade * cs, -0 - 4 * sn); c.lineTo(0, 3); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = cs > 0 ? PAPER2 : PAPER;
    c.beginPath(); c.moveTo(0, -2); c.lineTo(-blade * cs, -6 + 4 * sn); c.lineTo(-blade * cs, 0 + 4 * sn); c.lineTo(0, 3); c.closePath(); c.fill(); c.stroke();
    /* paper clips */
    c.strokeStyle = '#6d7880'; c.lineWidth = 1.3;
    for (var k = 0; k < clips; k++) { c.beginPath(); c.moveTo(-3, 17 + k * 5); c.lineTo(3, 17 + k * 5); c.lineTo(3, 21 + k * 5); c.lineTo(-2, 21 + k * 5); c.stroke(); }
    c.restore();
  }
  /* the same paper crumpled into a ball, with a paper clip in it */
  function drawBall(c, x, y, landed) {
    c.save(); c.translate(x, y); c.scale(K, K);
    c.fillStyle = PAPER; ell(c, 0, landed ? 1 : 0, 9, 8.5);
    c.strokeStyle = 'rgba(120,90,40,0.7)'; c.lineWidth = 0.8;
    c.beginPath(); c.moveTo(-6, -2); c.lineTo(-1, 1); c.lineTo(4, -3); c.moveTo(-3, 5); c.lineTo(2, 3); c.lineTo(6, 5); c.moveTo(-2, -7); c.lineTo(1, -4); c.stroke();
    c.strokeStyle = '#6d7880'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(6, 6); c.lineTo(10, 9); c.stroke();
    c.restore();
  }
  /* the paper they are all made of, and its folded side */
  var PAPER = '#ffe98a', PAPER2 = '#f2d466';
  void HD;
})(window.GG = window.GG || {});
