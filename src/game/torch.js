/* Guin's Garden - v1.103: The torch test.

   A little dark tent with a torch, a stand that holds a sheet of something
   in front of it, and a white screen behind. Eight sheets to test: glass
   from a picture frame, cling film, tissue paper, waxed paper, white
   printer paper, cardboard, a thin piece of wood and kitchen foil. Each
   day there are three to try, one at a time (never all three of the same
   kind). Before each one she says how much of the torch's light will get
   through: all of it, clearly; some, but blurry; or none at all. Then the
   torch is switched on. It is a game about transparent, translucent and
   opaque materials.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Opaque, transparent and
     translucent": "Opaque materials do not let light pass through them";
     "Transparent materials allow light through so objects can clearly be
     seen through them"; "Transparent materials are completely
     see-through"; "Translucent materials allow some light to pass through
     but are not completely see-through"; a common misconception is that
     "All materials that let light through them are transparent"; "make the
     room as dark as possible so children can see whether light is
     passing"; the see-through part of a window is made of glass;
     aluminium foil is a material that won't let light through; materials
     we can see through are good for glasses lenses, and ones that don't
     let any light through are useful for making walls; we "cannot see
     objects clearly through translucent materials".
   - Science Buddies, "Light: Transparent, Translucent, and Opaque":
     "Materials that let all or most of the light pass through are called
     transparent"; "A translucent material also allows light to pass
     through, but the transmitted light is scattered in all directions";
     "the scattering of the light results in a blurry image"; "Opaque
     materials do not let any light pass through"; transparent: "plastic
     wrap", "glass from a picture frame"; translucent: "wax paper", "tissue
     paper", "white printer paper"; opaque: "cardboard", "wood"; aluminium
     foil and mirrors are "reflective"; an opaque cup casts "a black
     shadow" on the wall.

   How it is drawn is the game's own: a picture of what happens.

   Sparkles: 1 for each day's three tries, 1 more when all three guesses
   were right, and 1 for each of seven questions answered (one a day, after
   the tries). Saved: Save.data.torch = { days, right (days with all three
   right), best, day, got (that day's guesses), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the soak test */
  var WAIT = 1005;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* what she can say about a try: how much of the light gets through */
  var GUESS = [
    { id: 'clear', name: 'All of it, clearly' },
    { id: 'some', name: 'Some, but blurry' },
    { id: 'none', name: 'None at all' }
  ];
  /* the eight sheets to test; kind: clear (transparent), some (translucent)
     or none (opaque) */
  var TRIES = [
    { id: 'glass', name: 'Glass', kind: 'clear',
      set: 'A sheet of glass from a picture frame stands in the holder.',
      says: 'The light goes straight through, and the torch shines clearly on the screen. Glass is transparent: completely see-through.' },
    { id: 'film', name: 'Cling film', kind: 'clear',
      set: 'A piece of cling film is stretched across the holder.',
      says: 'The light goes straight through. Cling film is transparent, so you can see clearly through it.' },
    { id: 'tissue', name: 'Tissue paper', kind: 'some',
      set: 'A sheet of tissue paper stands in the holder.',
      says: 'Some light gets through, but it is soft and blurry. Tissue paper is translucent: light passes through it, but it is not see-through.' },
    { id: 'wax', name: 'Waxed paper', kind: 'some',
      set: 'A sheet of waxed paper stands in the holder.',
      says: 'Some light gets through, all blurry. Waxed paper is translucent: the light is scattered in all directions as it goes through.' },
    { id: 'paper', name: 'Printer paper', kind: 'some',
      set: 'A sheet of white printer paper stands in the holder.',
      says: 'A soft glow gets through! Even white printer paper is translucent: some light passes through it, though you cannot see through it.' },
    { id: 'card', name: 'Cardboard', kind: 'none',
      set: 'A piece of cardboard stands in the holder.',
      says: 'No light gets through, and there is a dark shadow on the screen. Cardboard is opaque.' },
    { id: 'wood', name: 'Wood', kind: 'none',
      set: 'A thin piece of wood stands in the holder.',
      says: 'No light gets through, and there is a dark shadow on the screen. Wood is opaque.' },
    { id: 'foil', name: 'Kitchen foil', kind: 'none',
      set: 'A sheet of kitchen foil stands in the holder.',
      says: 'No light gets through. Kitchen foil is opaque, and it is shiny because it reflects the light back.' }
  ];

  var QS = [
    { id: 'clear', q: 'What does transparent mean?',
      opts: ['Completely see-through', 'Letting no light through at all', 'Very heavy'], right: 0,
      why: 'Transparent materials are completely see-through: light passes through them, so we can see things clearly through them.' },
    { id: 'opaque', q: 'What does opaque mean?',
      opts: ['It does not let light pass through it', 'It is completely see-through', 'It glows in the dark'], right: 0,
      why: 'Opaque materials do not let light pass through them.' },
    { id: 'see', q: 'Can you see things clearly through something translucent?',
      opts: ['No, they look blurry', 'Yes, perfectly clearly', 'No light at all gets through'], right: 0,
      why: 'Some light gets through a translucent material, but we cannot see things clearly through it.' },
    { id: 'blur', q: 'Why do things look blurry through a translucent material?',
      opts: ['The light is scattered in all directions as it goes through', 'The material is wet', 'The torch is too bright'], right: 0,
      why: 'A translucent material lets light through, but scatters it in all directions, and that makes what you see through it blurry.' },
    { id: 'all', q: 'Is every material that lets light through transparent?',
      opts: ['No, translucent ones let some light through but are not see-through', 'Yes, every one of them', 'Only the shiny ones'], right: 0,
      why: 'That is a common mistake! Translucent materials let some light through too, but they are not completely see-through.' },
    { id: 'uses', q: 'Which of these is a good use for an opaque material?',
      opts: ['A wall', 'A window', 'The lenses of a pair of glasses'], right: 0,
      why: 'Materials that let no light through are useful for walls. Windows and glasses lenses need see-through materials, like glass.' },
    { id: 'dark', q: 'Why is it best to do the torch test in a dark room?',
      opts: ['So you can see whether light is getting through', 'Because a torch only works in the dark', 'So the materials stay cool'], right: 0,
      why: 'In a dark room it is much easier to see whether light is passing through each material.' }
  ];

  GG.TORCH_FACTS = [
    'Transparent materials are completely see-through. Light passes through them, so we can see things clearly through them, like through glass.',
    'Translucent materials let some light pass through, but they are not completely see-through. Things behind them look blurry.',
    'In a translucent material the light is scattered in all directions as it goes through. That is what makes it blurry.',
    'Opaque materials do not let light pass through them, so there is a shadow behind them.',
    'A common mistake is to think that every material that lets light through is transparent. Translucent ones let light through too!',
    'See-through materials are good for windows and glasses lenses. Materials that let no light through are useful for making walls.',
    'Kitchen foil is opaque, and it is shiny because it reflects light.',
    'Try it with a grown-up: in a room that is as dark as possible, shine a torch at a window, a sheet of paper and a book. Which let the light through?'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function guessOf(id) { for (var i = 0; i < GUESS.length; i++) if (GUESS[i].id === id) return GUESS[i]; return null; }
  function tryOf(id) { for (var i = 0; i < TRIES.length; i++) if (TRIES[i].id === id) return TRIES[i]; return null; }
  /* today's three, in a new order every day, never all of the same kind */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('torch-order', TRIES.length) : [0, 2, 5, 1, 3, 6, 4, 7];
    var a = o.slice(0, 3).map(function (k) { return TRIES[k]; }), i;
    if (a[0].kind === a[1].kind && a[1].kind === a[2].kind) {
      for (i = 3; i < o.length; i++) if (TRIES[o[i]].kind !== a[0].kind) { a[2] = TRIES[o[i]]; break; }
    }
    return a;
  }
  function rightGuess(R) { return R.kind; }
  /* on the card: the torch's front, the sheet in its holder and the white
     screen behind (their x), and the middle of the beam (y) */
  var TX = 150, SX = 300, SCX = 500, BY = 190, SH = 38;
  /* the times in a try, in seconds: the torch goes on, the light reaches
     the sheet, then (if it can) the screen */
  var ON = 0.5, GROW = 0.45, PAST = 0.5, HOLD = 2.2, RUN = 2.9;
  /* how much of the light gets through */
  function through(R) { return !R ? 0 : R.kind === 'clear' ? 1 : R.kind === 'some' ? 0.4 : 0; }
  /* how far the light has got, t seconds in (0 while the torch is off) */
  function reachAt(R, t) {
    if (t < ON) return 0;
    var a = t - ON;
    if (a < GROW) return TX + (SX - TX) * a / GROW;
    if (!through(R)) return SX;
    return Math.min(SCX, SX + (SCX - SX) * (a - GROW) / PAST);
  }
  /* how bright the light on the screen is, t seconds in, from 0 to 1 */
  function glowAt(R, t) {
    var a = t - ON - GROW - PAST;
    if (a <= 0) return 0;
    return through(R) * Math.min(1, a / 0.3);
  }

  /* ------------------------------------------------------------------ */
  var LT = GG.Torch = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, torch: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TRIES: TRIES, GUESS: GUESS, QS: QS, RUN: RUN, HOLD: HOLD, ON: ON, TX: TX, SX: SX, SCX: SCX,
    rightGuess: rightGuess, order: order, through: through, reachAt: reachAt, glowAt: glowAt,
    data: function () {
      var d = GG.Save.data;
      if (!d.torch || typeof d.torch !== 'object') d.torch = {};
      var s = d.torch;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.torch; return s && typeof s === 'object' ? s : null; },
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
      var stamp = GG.stationStamp(32);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber', 'Cabbage', 'Layers', 'Balloon', 'Pendulum', 'Heli', 'Tele', 'Tub', 'Pepper', 'Chroma', 'Ramp', 'Bulb', 'Dissolve', 'Magnet', 'Soak'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(32); return this._spot; }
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
      /* v1.103: and well clear of the logs and stones she can look under,
         so the button in front of the table is always the torch test's */
      if (GG.Under && GG.Under.ensure) {
        GG.Under.ensure();
        var UL = GG.Under.list || [];
        for (i = 0; i < UL.length; i++) { var us = GG.Under.spot(UL[i]); others.push([us.x, us.y, GG.Under.edge(UL[i]) + 90]); }
      }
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
      /* the ring round the house is full by now (thirty-two things to do
         share it), so if no spot is left there the frame looks a little
         further out, from 1100 px, in the same order as the others; the
         torch test looks out to 1600 px, as the space to 1340 px is full too */
      if (!found) {
        var far = GG.outerRing();
        for (var q = 0; q < far.n && !found; q++) {
          var fx = H.x + far.dx[q], fy = H.y + far.dy[q];
          var un2 = tryAt(fx, fy, function () { return W.biomeAt(fx, fy); }, 'outer', q);
          if (un2) { found = { x: fx, y: fy }; under = un2; }
        }
      }
      this._spotProps = W.props; this._spotKey = key;
      this._spot = found || { x: H.x + 300, y: H.y + 1180 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(32);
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
    labelOf: function () { return ['TRY', 'torch test']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the torch test' : 'Tap to look at today\u2019s torch tests';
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
      GG.UI.toast('Near here there is a little dark tent with a torch inside. Which things will let its light through?', 6000);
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
    /* a little table with a torch, a sheet in a holder and a white screen, painted once */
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
        /* the torch, lying on the table, pointing right */
        c.fillStyle = '#3a6ad0'; c.fillRect(-19, -18.5, 9, 4.5);
        c.fillStyle = '#2a4a98'; c.beginPath(); c.moveTo(-10, -18.5); c.lineTo(-7, -19.5); c.lineTo(-7, -13); c.lineTo(-10, -14); c.closePath(); c.fill();
        c.fillStyle = '#fff2b0'; c.fillRect(-7, -19, 1.2, 5.5);
        /* the holder with a sheet of paper in it */
        c.fillStyle = '#6e4e30'; c.fillRect(-1, -15.5, 6, 1.5);
        c.fillStyle = '#f4f4f0'; c.fillRect(1, -25, 2.2, 10);
        /* the white screen on its stand */
        c.fillStyle = '#8a6440'; c.fillRect(14, -16, 2, 2);
        c.fillStyle = '#e8ebf0'; c.fillRect(11, -36, 8, 21);
        c.fillStyle = '#c8ccd4'; c.fillRect(17.5, -36, 1.5, 21);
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
      GG.UI.open('screen-torch');
      var body = document.querySelector('#screen-torch .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('lt-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('lt-stage');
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
      var ask = R ? (n === 1 ? ' Inside the little tent it is dark, so the light is easy to see. The torch points at a holder, with a white screen behind it. Each try, a different sheet goes in the holder and the torch is switched on.' : '') + ' Try ' + n + ' of 3: ' + R.set + ' How much of the torch\u2019s light will get through it?' : '';
      if (v.stage === 'run') this.say('Click! On goes the torch\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about light:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about light:' : 'Those were today\u2019s tries. Come back tomorrow to test three more things.');
      this.renderButtons();
      var note = GG.$('lt-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of tries: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('lt-facts');
      if (fl && !fl.children.length) GG.TORCH_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('lt-guess'), pick = GG.$('lt-pick'), acts = GG.$('lt-acts');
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
        if (Q) GG.answerOrder('torch-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-torch'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('lt-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* inside the little tent: dark, so the light is easy to see */
      var g = c.createLinearGradient(0, 0, 0, 330);
      g.addColorStop(0, '#1a1e30'); g.addColorStop(1, '#2c3250');
      c.fillStyle = g; c.fillRect(0, 0, CW, 330);
      c.fillStyle = 'rgba(255,255,255,0.04)'; for (i = 0; i < 6; i++) c.fillRect(i * 110 + 20, 0, 3, 318);
      c.fillStyle = '#6a5038'; c.fillRect(0, 318, CW, CH - 318);
      c.fillStyle = '#58422e'; c.fillRect(0, 318, CW, 4);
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
      var tt = t < 0 ? 0 : t, reach = reachAt(R, tt), on = tt >= ON, k = through(R);
      var lit = Math.min(1, Math.max(0, tt - ON - GROW - PAST) / 0.3);
      /* the beam, widening as it goes; past the sheet, a clear one goes on
         just the same, a translucent one lets a dim, scattered glow through,
         and an opaque one stops it, so only the light that passes above and
         below the sheet goes on */
      var hw = function (x) { return 10 + (x - TX) * 0.26; }, sh = function (x) { return SH * (x - TX) / (SX - TX); };
      var beam = function (x0, x1, a) {
        if (x1 <= x0) return;
        c.fillStyle = 'rgba(255,240,170,' + a.toFixed(3) + ')';
        c.beginPath(); c.moveTo(x0, BY - hw(x0)); c.lineTo(x1, BY - hw(x1)); c.lineTo(x1, BY + hw(x1)); c.lineTo(x0, BY + hw(x0)); c.closePath(); c.fill();
      };
      var edges = function (x0, x1, a) {
        if (x1 <= x0) return;
        c.fillStyle = 'rgba(255,240,170,' + a.toFixed(3) + ')';
        c.beginPath(); c.moveTo(x0, BY - hw(x0)); c.lineTo(x1, BY - hw(x1)); c.lineTo(x1, BY - sh(x1)); c.lineTo(x0, BY - sh(x0)); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(x0, BY + hw(x0)); c.lineTo(x1, BY + hw(x1)); c.lineTo(x1, BY + sh(x1)); c.lineTo(x0, BY + sh(x0)); c.closePath(); c.fill();
      };
      if (on) beam(TX, Math.min(reach, SX), 0.34);
      /* the white screen behind, on its stand: grey in the dark, and lit
         where the light reaches it */
      c.fillStyle = '#4a3a28'; c.fillRect(SCX - 4, 304, 34, 16);
      c.fillStyle = '#7a7e8c';
      c.beginPath(); c.moveTo(SCX, BY - 122); c.lineTo(SCX + 26, BY - 112); c.lineTo(SCX + 26, BY + 122); c.lineTo(SCX, BY + 112); c.closePath(); c.fill();
      if (lit > 0) {
        var top = hw(SCX), mid = sh(SCX);
        c.fillStyle = 'rgba(255,246,208,' + (0.9 * lit).toFixed(3) + ')';
        c.fillRect(SCX + 2, BY - top, 22, top - mid); c.fillRect(SCX + 2, BY + mid, 22, top - mid);
        if (k >= 1) c.fillRect(SCX + 2, BY - mid, 22, mid * 2);
        else if (k > 0) {
          var sg = c.createLinearGradient(0, BY - mid, 0, BY + mid);
          sg.addColorStop(0, 'rgba(255,246,208,' + (0.7 * lit).toFixed(3) + ')'); sg.addColorStop(0.5, 'rgba(255,246,208,' + (0.42 * lit).toFixed(3) + ')'); sg.addColorStop(1, 'rgba(255,246,208,' + (0.7 * lit).toFixed(3) + ')');
          c.fillStyle = sg; c.fillRect(SCX + 2, BY - mid, 22, mid * 2);
        } else {
          c.fillStyle = 'rgba(20,22,36,' + (0.55 * lit).toFixed(3) + ')'; c.fillRect(SCX + 2, BY - mid, 22, mid * 2);
        }
      }
      /* the light past the sheet */
      if (reach > SX) {
        if (k >= 1) beam(SX, reach, 0.3);
        else {
          edges(SX, reach, 0.3);
          if (k > 0) {
            beam(SX, reach, 0.08);
            var rg = c.createRadialGradient(SX + 10, BY, 4, SX + 10, BY, 150);
            rg.addColorStop(0, 'rgba(255,240,170,' + (0.3 * Math.min(1, (reach - SX) / 80)).toFixed(3) + ')'); rg.addColorStop(1, 'rgba(255,240,170,0)');
            c.fillStyle = rg; c.beginPath(); c.arc(SX + 10, BY, 150, 0, TAU); c.fill();
          }
        }
      }
      /* the holder and the sheet in it */
      c.fillStyle = '#6e4e30'; c.fillRect(SX - 34, 304, 68, 16);
      c.fillStyle = '#8a6440'; c.fillRect(SX - 3, BY + 40, 6, 304 - BY - 40);
      thing(c, R, SX, BY, on && reach >= SX);
      /* the torch, on its little stand, pointing at the sheet */
      c.fillStyle = '#4a3a28'; c.fillRect(70, BY + 17, 40, 304 - BY - 17); c.fillRect(56, 304, 68, 16);
      c.fillStyle = '#3a6ad0'; c.fillRect(40, BY - 17, TX - 40 - 26, 34);
      c.fillStyle = 'rgba(255,255,255,0.22)'; c.fillRect(42, BY - 14, TX - 44 - 26, 6);
      c.fillStyle = '#2a4a98'; c.beginPath(); c.moveTo(TX - 26, BY - 17); c.lineTo(TX, BY - 25); c.lineTo(TX, BY + 25); c.lineTo(TX - 26, BY + 17); c.closePath(); c.fill();
      c.fillStyle = on ? '#e0b040' : '#2a3a70'; c.fillRect(76, BY - 23, 16, 6);
      c.fillStyle = on ? '#fff8d8' : '#b8bcc8'; ell(c, TX, BY, 4, 23);
      if (on) { var hg = c.createRadialGradient(TX, BY, 2, TX, BY, 40); hg.addColorStop(0, 'rgba(255,248,216,0.7)'); hg.addColorStop(1, 'rgba(255,248,216,0)'); c.fillStyle = hg; ell(c, TX, BY, 40, 40); }
      /* what is on test */
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '800 14px Nunito, sans-serif'; c.fillStyle = '#f4ead8';
      c.fillText(tt >= RUN ? R.name + (k >= 1 ? ': all the light gets through' : k > 0 ? ': some light, blurry' : ': no light gets through') : R.name, 300, 364);
      /* the three tries along the top, with a tick or a cross once done */
      var G = this.got(), O = order();
      c.font = '800 12px Nunito, sans-serif';
      for (i = 0; i < O.length; i++) {
        var r2 = O[i], tx = 160 + i * 140, has = r2.id in G, done = has && !(running && r2 === v.run);
        c.fillStyle = r2 === R ? 'rgba(240,176,48,0.55)' : 'rgba(255,255,255,0.8)';
        c.fillRect(tx - 64, 6, 128, 22);
        c.fillStyle = '#4a3a28'; c.fillText(r2.name, done ? tx - 8 : tx, 17);
        if (done) { var ok = G[r2.id] === rightGuess(r2); c.fillStyle = ok ? '#4a9a3a' : '#b0583a'; c.fillText(ok ? '\u2713' : '\u2717', tx + 52, 17); }
      }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-torch"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  /* how far it keeps from the others, as a part of their usual distance */
  var FAR = 0.5;



  /* the sheet in its holder, seen a little from the side, its middle at
     (x, y); hit: the torch's light is on it */
  function face(c, x, y) {
    c.beginPath(); c.moveTo(x - 12, y - SH - 6); c.lineTo(x + 12, y - SH + 4); c.lineTo(x + 12, y + SH + 6); c.lineTo(x - 12, y + SH - 4); c.closePath();
  }
  function thing(c, R, x, y, hit) {
    var i, k = through(R);
    c.save();
    switch (R.id) {
      case 'glass':
        c.fillStyle = 'rgba(200,230,255,0.22)'; face(c, x, y); c.fill();
        c.strokeStyle = 'rgba(220,240,255,0.85)'; c.lineWidth = 2; face(c, x, y); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 6, y - 20); c.lineTo(x + 2, y - 30); c.moveTo(x - 4, y + 4); c.lineTo(x + 6, y - 10); c.stroke();
        break;
      case 'film':
        c.fillStyle = 'rgba(235,245,255,0.16)'; face(c, x, y); c.fill();
        c.strokeStyle = 'rgba(230,240,255,0.45)'; c.lineWidth = 1;
        c.beginPath(); for (i = 0; i < 5; i++) { c.moveTo(x - 10, y - 30 + i * 15); c.lineTo(x + 2, y - 24 + i * 15); c.lineTo(x + 10, y - 28 + i * 15); } c.stroke();
        c.fillStyle = '#8a6440'; c.fillRect(x - 13, y - SH - 9, 26, 5); c.fillRect(x - 13, y + SH + 3, 26, 5);
        break;
      case 'tissue':
        c.fillStyle = 'rgba(250,208,222,0.9)'; face(c, x, y); c.fill();
        c.strokeStyle = 'rgba(220,170,190,0.7)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x - 8, y - 20); c.lineTo(x + 6, y - 6); c.moveTo(x - 6, y + 14); c.lineTo(x + 8, y + 22); c.stroke();
        break;
      case 'wax':
        c.fillStyle = 'rgba(246,236,206,0.88)'; face(c, x, y); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(x - 6, y - 26, 3, 30);
        break;
      case 'paper':
        c.fillStyle = '#f2f2ee'; face(c, x, y); c.fill();
        break;
      case 'card':
        c.fillStyle = '#b8884f'; face(c, x, y); c.fill();
        c.strokeStyle = 'rgba(120,80,40,0.45)'; c.lineWidth = 1; c.beginPath(); for (i = 0; i < 9; i++) { c.moveTo(x - 10, y - 34 + i * 9); c.lineTo(x + 10, y - 27 + i * 9); } c.stroke();
        break;
      case 'wood':
        c.fillStyle = '#c99a5c'; face(c, x, y); c.fill();
        c.strokeStyle = 'rgba(130,86,40,0.55)'; c.lineWidth = 1.2; c.beginPath();
        for (i = 0; i < 4; i++) { c.moveTo(x - 9 + i * 5, y - SH - 2 + i * 2); c.bezierCurveTo(x - 5 + i * 5, y - 10, x - 11 + i * 5, y + 10, x - 8 + i * 5, y + SH + i * 2); }
        c.stroke();
        break;
      case 'foil':
        c.fillStyle = '#cfd4dc'; face(c, x, y); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.75)'; for (i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x - 10, y - 30 + i * 12); c.lineTo(x + 4, y - 36 + i * 12); c.lineTo(x + 10, y - 33 + i * 12); c.lineTo(x - 4, y - 27 + i * 12); c.closePath(); c.fill(); }
        break;
    }
    /* where the light falls on it: a translucent sheet glows all through,
       an opaque one is lit only on the side the torch is on, and foil
       throws a little of the light back */
    if (hit) {
      c.save(); face(c, x, y); c.clip();
      if (k > 0 && k < 1) { c.fillStyle = 'rgba(255,240,170,0.55)'; ell(c, x, y, 16, SH + 6); }
      else if (!k) { c.fillStyle = 'rgba(255,240,170,0.35)'; ell(c, x - 8, y, 7, SH - 4); }
      c.restore();
      if (R.id === 'foil') {
        c.strokeStyle = 'rgba(255,248,210,0.7)'; c.lineWidth = 2; c.beginPath();
        c.moveTo(x - 16, y - 18); c.lineTo(x - 44, y - 34); c.moveTo(x - 16, y + 6); c.lineTo(x - 48, y + 2); c.moveTo(x - 16, y + 24); c.lineTo(x - 40, y + 42); c.stroke();
      }
    }
    c.restore();
  }
  void LT;
})(window.GG = window.GG || {});
