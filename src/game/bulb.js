/* Guin's Garden - v1.99: The bulb tester.

   A little table with a battery, a torch bulb in a holder and three wires.
   Two of the wires end in crocodile clips with a gap between them, so the
   circuit is not closed. Each day there are three things to test, one at a
   time, out of eight: a metal spoon, a strip of kitchen foil, a metal paper
   clip, a coin, a wooden lolly stick, a plastic ruler, a rubber band and a
   glass marble (at least one that conducts and one that does not, each
   day). Before each one she says whether the bulb will light up or stay
   dark, then the clips close on it. It is a game about conductors and
   insulators.

   Every fact was checked (December 2026):
   - Science Buddies, "Which Materials Conduct Electricity?" (Ben Finio):
     "Metals are generally very good conductors, meaning they let current
     flow easily"; "Materials that do not let current flow easily are called
     insulators"; electricity is "electrically charged particles (called
     electrons) moving through metal wires"; with paper clips and aluminium
     foil the bulb lights, "because the metal objects are conductors, so
     they create a closed circuit"; with plastic, rubber and wood "the
     circuit is still open, so the bulb stays off"; graphite "has a very
     high resistance compared to metals", so the bulb "may appear very dim
     or not light up at all"; "electricity from wall outlets is very
     dangerous".
   - Science World (Vancouver), "Conductivity Tester": "When a conductor is
     placed between these loose wire ends, the circuit is completed and the
     light goes on"; with an insulator "the circuit is still broken";
     "Objects that are made of metal are all conductors to some degree";
     "Pencil 'lead' (graphite) conducts electric current but provides lots
     of resistance."
   - UK Power Networks, Power Up, "Conductors and insulators": "Metals like
     copper are good conductors - that's why they're used to carry the
     electricity in wires"; "Some types of rubber, glass and plastic are
     really good insulators"; "Electricity wires are covered in plastic so
     you cannot touch the metal core which carries the electricity."
   - Western Power Distribution, Power KS2 Factsheet 6, "Conductors and
     Insulators": "Materials that let electricity pass through are called
     conductors"; "Materials that do not let electricity pass through are
     called insulators"; "aluminium (kitchen foil)"; "graphite from pencils
     is a conductor but offers more resistance than metals such as copper."

   How it is drawn is the game's own: the little dots that run round the
   wires stand for the electrons, and are not to scale.

   Sparkles: 1 for each day's three tries, 1 more when all three guesses
   were right, and 1 for each of seven questions answered (one a day, after
   the tries). Saved: Save.data.bulb = { days, right (days with all three
   right), best, day, got (that day's guesses), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the ramp race */
  var WAIT = 885;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* what she can say about a try */
  var GUESS = [
    { id: 'on', name: 'It lights up' },
    { id: 'off', name: 'It stays dark' }
  ];
  /* the eight things to test; conducts: whether the bulb lights */
  var TRIES = [
    { id: 'spoon', name: 'Spoon', half: 54, conducts: true,
      set: 'A metal spoon goes in the gap between the two clips.',
      says: 'The bulb lights up! The spoon is metal, and metals are good conductors, so the circuit is closed and electricity flows round it.' },
    { id: 'foil', name: 'Kitchen foil', half: 50, conducts: true,
      set: 'A strip of kitchen foil goes in the gap between the two clips.',
      says: 'The bulb lights up! Kitchen foil is a thin sheet of aluminium, which is a metal, so it conducts electricity.' },
    { id: 'clip', name: 'Paper clip', half: 44, conducts: true,
      set: 'A metal paper clip goes in the gap between the two clips.',
      says: 'The bulb lights up! The paper clip is made of metal wire, so electricity flows through it and the circuit is closed.' },
    { id: 'coin', name: 'Coin', half: 22, conducts: true,
      set: 'A coin goes in the gap between the two clips.',
      says: 'The bulb lights up! A coin is made of metal, and things made of metal are all conductors.' },
    { id: 'stick', name: 'Lolly stick', half: 50, conducts: false,
      set: 'A wooden lolly stick goes in the gap between the two clips.',
      says: 'The bulb stays dark. Wood is an insulator, so the circuit is still open and no electricity can flow.' },
    { id: 'ruler', name: 'Plastic ruler', half: 58, conducts: false,
      set: 'A plastic ruler goes in the gap between the two clips.',
      says: 'The bulb stays dark. Plastic is an insulator, so no electricity can flow through the ruler.' },
    { id: 'band', name: 'Rubber band', half: 36, conducts: false,
      set: 'A rubber band goes in the gap between the two clips.',
      says: 'The bulb stays dark. Rubber is an insulator, so the circuit stays open.' },
    { id: 'marble', name: 'Glass marble', half: 18, conducts: false,
      set: 'A glass marble goes in the gap between the two clips.',
      says: 'The bulb stays dark. Glass is an insulator, so no electricity can flow through the marble.' }
  ];

  var QS = [
    { id: 'conductor', q: 'What is a conductor?',
      opts: ['A material that lets electricity pass through it', 'A material that stops electricity', 'A kind of battery'], right: 0,
      why: 'Materials that let electricity pass through are called conductors. Metals are very good conductors.' },
    { id: 'insulator', q: 'What is an insulator?',
      opts: ['A material that does not let electricity pass through', 'A material that makes electricity', 'A very bright bulb'], right: 0,
      why: 'Materials that do not let electricity pass through are called insulators, like plastic, rubber and wood.' },
    { id: 'which', q: 'Which of these is a good conductor?',
      opts: ['A metal paper clip', 'A rubber band', 'A wooden lolly stick'], right: 0,
      why: 'The paper clip is metal, and metals are good conductors. Rubber and wood are insulators.' },
    { id: 'plastic', q: 'Why are electricity wires covered in plastic?',
      opts: ['So nobody can touch the metal inside that carries the electricity', 'To make them heavier', 'To help the electricity go faster'], right: 0,
      why: 'Plastic is an insulator. Electricity wires are covered in it so that you cannot touch the metal core, which carries the electricity.' },
    { id: 'copper', q: 'Which metal is used to carry the electricity in wires?',
      opts: ['Copper', 'Gold', 'Iron'], right: 0,
      why: 'Copper is a good conductor, so it is used to carry the electricity in wires.' },
    { id: 'graphite', q: 'Pencil lead is really graphite. What does it do?',
      opts: ['It conducts, but much less well than metal', 'It conducts better than any metal', 'It makes its own electricity'], right: 0,
      why: 'Graphite conducts electricity, but much less well than metals such as copper, so a bulb may glow only dimly, or not at all.' },
    { id: 'electrons', q: 'What moves through a wire when electricity flows?',
      opts: ['Tiny charged particles called electrons', 'Drops of water', 'Little bits of light'], right: 0,
      why: 'Electricity is tiny charged particles, called electrons, moving through the metal of the wire.' }
  ];

  GG.BULB_FACTS = [
    'Materials that let electricity pass through are called conductors. Materials that do not are called insulators.',
    'Metals are very good conductors: they let electricity flow easily. Things made of metal are all conductors.',
    'Plastic, rubber and wood are insulators, and so is glass.',
    'A bulb lights up only when the circuit is closed: a path all the way round from the battery, through the bulb and back again.',
    'Electricity is tiny charged particles, called electrons, moving through the metal of a wire.',
    'Copper is a good conductor, which is why it is used to carry the electricity in wires. The wires are covered in plastic, so nobody can touch the metal inside.',
    'Pencil lead is really graphite. It conducts electricity, but much less well than metals such as copper.',
    'Only use a battery for testing things like this, with a grown-up. Electricity from the sockets on the wall is very dangerous.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function guessOf(id) { for (var i = 0; i < GUESS.length; i++) if (GUESS[i].id === id) return GUESS[i]; return null; }
  function tryOf(id) { for (var i = 0; i < TRIES.length; i++) if (TRIES[i].id === id) return TRIES[i]; return null; }
  /* today's three, in a new order every day, with at least one that
     conducts and one that does not */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('bulb-order', TRIES.length) : [0, 1, 4, 2, 3, 5, 6, 7];
    var a = o.slice(0, 3).map(function (k) { return TRIES[k]; }), i;
    if (a[0].conducts === a[1].conducts && a[1].conducts === a[2].conducts) {
      for (i = 3; i < o.length; i++) if (TRIES[o[i]].conducts !== a[0].conducts) { a[2] = TRIES[o[i]]; break; }
    }
    return a;
  }
  function rightGuess(R) { return R.conducts ? 'on' : 'off'; }
  /* on the card: the table top, the gap between the clips and the bulb */
  var GAPX = 455, GAPY = 282, OPEN = 82, BX = 300, BY = 128;
  /* the times in a try, in seconds: the clips close, then the bulb */
  var HOLD = 2.2, RUN = 3.0, CLOSE = 0.6;
  /* how far each clip's jaws are from the middle of the gap, t seconds in:
     they close until they bite on the thing on test */
  function clipAt(R, t) {
    var shut = (R ? R.half : 40) + 2;
    if (t <= 0) return OPEN;
    if (t >= CLOSE) return shut;
    var f = t / CLOSE; return OPEN - (OPEN - shut) * f * f * (3 - 2 * f);
  }
  /* how bright the bulb is, 0 to 1, t seconds in */
  function glow(R, t) { if (!R || !R.conducts || t < CLOSE) return 0; return Math.min(1, (t - CLOSE) / 0.25); }

  /* ------------------------------------------------------------------ */
  var BT = GG.Bulb = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, bulb: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TRIES: TRIES, GUESS: GUESS, QS: QS, RUN: RUN, HOLD: HOLD, CLOSE: CLOSE,
    rightGuess: rightGuess, order: order, clipAt: clipAt, glow: glow,
    data: function () {
      var d = GG.Save.data;
      if (!d.bulb || typeof d.bulb !== 'object') d.bulb = {};
      var s = d.bulb;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.bulb; return s && typeof s === 'object' ? s : null; },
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
      var stamp = GG.stationStamp(28);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber', 'Cabbage', 'Layers', 'Balloon', 'Pendulum', 'Heli', 'Tele', 'Tub', 'Pepper', 'Chroma', 'Ramp'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(28); return this._spot; }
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
      /* the ring round the house is full by now (twenty-eight things to do
         share it), so if no spot is left there the frame looks a little
         further out, from 1100 px, in the same order as the others; the
         bulb tester looks out to 1600 px, as the space to 1340 px is full too */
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
      GG.spotRuns++; this._spotStamp = GG.stationStamp(28);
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
    labelOf: function () { return ['TEST', 'bulb tester']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the bulb tester' : 'Tap to look at today\u2019s bulb tester tries';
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
      GG.UI.toast('Near here there is a little table with a battery, a bulb and some wires. Which things will make the bulb light up?', 6000);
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
    /* a little table with a battery, a bulb in its holder and wires, painted once */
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
        /* the battery */
        c.fillStyle = '#2f2f36'; c.fillRect(-18, -20, 13, 6);
        c.fillStyle = '#d0883a'; c.fillRect(-9, -20, 4, 6);
        c.fillStyle = '#c8ccd2'; c.fillRect(-5, -18.5, 1.5, 3);
        /* the bulb in its holder */
        c.fillStyle = '#5a5a62'; c.fillRect(1, -19, 6, 5);
        c.fillStyle = '#c8ccd2'; c.fillRect(2, -22, 4, 3);
        c.fillStyle = 'rgba(255,244,190,0.95)'; ell(c, 4, -26, 4, 4.5);
        c.strokeStyle = 'rgba(120,110,80,0.6)'; c.lineWidth = 0.5; c.beginPath(); c.ellipse(4, -26, 4, 4.5, 0, 0, TAU); c.stroke();
        /* the wires, and the two clips with a gap between them */
        c.strokeStyle = '#d8402e'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(-4, -17); c.quadraticCurveTo(-1, -23, 1, -17); c.stroke();
        c.beginPath(); c.moveTo(7, -17); c.quadraticCurveTo(10, -19, 11, -16); c.stroke();
        c.strokeStyle = '#2a2a2a';
        c.beginPath(); c.moveTo(-18, -17); c.quadraticCurveTo(-21, -15, -14, -15); c.lineTo(17, -15); c.stroke();
        c.fillStyle = '#d8402e'; c.fillRect(10, -16.5, 3, 2);
        c.fillStyle = '#2a2a2a'; c.fillRect(16, -16.5, 3, 2);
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
      GG.UI.open('screen-bulb');
      var body = document.querySelector('#screen-bulb .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('bu-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('bu-stage');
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
      var ask = R ? (n === 1 ? ' The battery, the bulb and the wires make a circuit with a gap in it, between the two clips. Whatever goes in the gap has to carry the electricity across.' : '') + ' Try ' + n + ' of 3: ' + R.set + ' Will the bulb light up, or stay dark?' : '';
      if (v.stage === 'run') this.say('The clips close on it\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about electricity:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about electricity:' : 'Those were today\u2019s tries. Come back tomorrow to test three more things.');
      this.renderButtons();
      var note = GG.$('bu-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of tries: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('bu-facts');
      if (fl && !fl.children.length) GG.BULB_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('bu-guess'), pick = GG.$('bu-pick'), acts = GG.$('bu-acts');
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
        if (Q) GG.answerOrder('bulb-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-bulb'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('bu-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the garden behind, and the table top seen from a little above */
      var g = c.createLinearGradient(0, 0, 0, 210);
      g.addColorStop(0, '#cfe9f8'); g.addColorStop(1, '#e6f2e2');
      c.fillStyle = g; c.fillRect(0, 0, CW, 210);
      c.fillStyle = '#9ccc7a'; ell(c, 110, 214, 180, 40); ell(c, 500, 216, 190, 44);
      c.fillStyle = '#d2a873'; c.fillRect(0, 206, CW, 176);
      c.strokeStyle = 'rgba(150,104,60,0.25)'; c.lineWidth = 2;
      c.beginPath();
      for (i = 0; i < 6; i++) { var gy = 228 + i * 26; c.moveTo(0, gy); c.bezierCurveTo(150, gy - 6, 420, gy + 7, CW, gy - 2); }
      c.stroke();
      c.fillStyle = '#a87c50'; c.fillRect(0, 382, CW, 18);
      c.fillStyle = '#8a6440'; c.fillRect(0, 380, CW, 3);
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
      var dd = clipAt(R, t < 0 ? 0 : t), lit = glow(R, t < 0 ? 0 : t);
      /* the wires: the battery's negative end round to the black clip, the red
         clip up to the bulb, and the bulb back to the positive end */
      var P = loopOf(dd);
      c.lineCap = 'round'; c.lineJoin = 'round';
      wire(c, P, 0, 5, '#2a2a2a');
      wire(c, P, 6, 9, '#d8402e');
      wire(c, P, 10, P.length - 1, '#d8402e');
      /* the battery, lying on the table */
      c.fillStyle = 'rgba(80,50,20,0.18)'; ell(c, 146, 284, 82, 8);
      c.fillStyle = '#2f2f36'; c.fillRect(66, 245, 112, 34);
      c.fillStyle = '#d0883a'; c.fillRect(178, 245, 36, 34);
      c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(66, 249, 148, 6);
      c.fillStyle = '#c8ccd2'; c.fillRect(214, 255, 8, 14);
      c.fillStyle = '#9aa0a8'; c.fillRect(62, 247, 4, 30);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '900 20px Nunito, sans-serif';
      c.fillStyle = '#fff'; c.fillText('\u2212', 84, 263);
      c.fillStyle = '#5a3410'; c.fillText('+', 196, 263);
      /* the bulb holder, and the bulb */
      c.fillStyle = 'rgba(80,50,20,0.18)'; ell(c, BX, 202, 34, 6);
      c.fillStyle = '#4a4a52'; c.fillRect(BX - 26, 180, 52, 20);
      c.fillStyle = '#c8ccd2'; ell(c, BX - 20, 190, 4, 4); ell(c, BX + 20, 190, 4, 4);
      c.fillStyle = '#b8bcc4'; c.fillRect(BX - 10, 156, 20, 25);
      c.strokeStyle = '#8a8e96'; c.lineWidth = 1.5;
      c.beginPath(); for (i = 0; i < 4; i++) { c.moveTo(BX - 10, 160 + i * 6); c.lineTo(BX + 10, 163 + i * 6); } c.stroke();
      if (lit > 0) {
        var rg = c.createRadialGradient(BX, BY, 6, BX, BY, 110);
        rg.addColorStop(0, 'rgba(255,236,140,' + (0.85 * lit).toFixed(2) + ')');
        rg.addColorStop(1, 'rgba(255,236,140,0)');
        c.fillStyle = rg; ell(c, BX, BY, 110, 110);
        c.strokeStyle = 'rgba(255,210,80,' + (0.8 * lit).toFixed(2) + ')'; c.lineWidth = 3;
        c.beginPath();
        for (i = 0; i < 10; i++) { var a = i * TAU / 10 + 0.3; c.moveTo(BX + Math.cos(a) * 42, BY + Math.sin(a) * 42); c.lineTo(BX + Math.cos(a) * 58, BY + Math.sin(a) * 58); }
        c.stroke();
      }
      c.fillStyle = lit > 0 ? 'rgba(255,246,196,' + (0.55 + 0.45 * lit).toFixed(2) + ')' : 'rgba(236,244,250,0.85)';
      ell(c, BX, BY, 30, 32);
      c.strokeStyle = 'rgba(120,130,140,0.7)'; c.lineWidth = 1.5;
      c.beginPath(); c.ellipse(BX, BY, 30, 32, 0, 0, TAU); c.stroke();
      c.strokeStyle = lit > 0 ? '#ffb020' : '#8a8478'; c.lineWidth = lit > 0 ? 2.5 : 1.5;
      c.beginPath(); c.moveTo(BX - 8, 156); c.lineTo(BX - 8, BY + 4); c.lineTo(BX - 5, BY - 4); c.lineTo(BX - 2, BY + 4); c.lineTo(BX + 2, BY - 4); c.lineTo(BX + 5, BY + 4); c.lineTo(BX + 8, BY - 4); c.lineTo(BX + 8, 156); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.55)'; ell(c, BX - 11, BY - 12, 5, 9, -0.4);
      /* the thing on test, and the two clips */
      drawThing(c, R, GAPX, GAPY);
      clip(c, GAPX - dd, GAPY, -1, '#d8402e');
      clip(c, GAPX + dd, GAPY, 1, '#2a2a2a');
      /* the electrons, running round once the circuit is closed */
      if (lit > 0) {
        var L = loopLen(P), off = ((now - v.runT0) / 1000) * 70 % 26;
        c.fillStyle = 'rgba(70,140,255,' + (0.9 * lit).toFixed(2) + ')';
        for (var s = off; s < L; s += 26) { var q = along(P, s); ell(c, q[0], q[1], 3, 3); }
      }
      /* what is on test */
      c.font = '800 14px Nunito, sans-serif'; c.fillStyle = '#5a3c20';
      var ended = t >= RUN;
      c.fillText(ended ? R.name + (R.conducts ? ': the bulb lights up' : ': the bulb stays dark') : R.name, 300, 364);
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
      document.querySelectorAll('[data-close="screen-bulb"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  /* how far it keeps from the others, as a part of their usual distance */
  var FAR = 0.5;


  /* the loop of wire with the clips d px either side of the middle of the
     gap: the battery's negative end, under to the black clip, across the
     gap, the red clip up to the bulb, through it, and down to the positive end */
  function loopOf(d) {
    return [[62, 262], [44, 262], [44, 334], [580, 334], [580, GAPY], [GAPX + d + 26, GAPY],
      [GAPX - d - 26, GAPY], [332, GAPY], [332, 190], [BX + 20, 190],
      [BX - 20, 190], [244, 190], [244, 262], [222, 262]];
  }
  function wire(c, P, a, b, col) {
    c.strokeStyle = 'rgba(60,40,20,0.25)'; c.lineWidth = 7;
    c.beginPath(); c.moveTo(P[a][0], P[a][1] + 2); for (var i = a + 1; i <= b; i++) c.lineTo(P[i][0], P[i][1] + 2); c.stroke();
    c.strokeStyle = col; c.lineWidth = 5;
    c.beginPath(); c.moveTo(P[a][0], P[a][1]); for (i = a + 1; i <= b; i++) c.lineTo(P[i][0], P[i][1]); c.stroke();
  }
  function loopLen(P) { var L = 0; for (var i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return L; }
  function along(P, s) {
    for (var i = 1; i < P.length; i++) {
      var l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
      if (s <= l) { var f = l ? s / l : 0; return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * f, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * f]; }
      s -= l;
    }
    return P[P.length - 1];
  }
  /* a crocodile clip with its jaws at (x, y), its body away from the gap (dir -1: to the left) */
  function clip(c, x, y, dir, col) {
    c.save(); c.translate(x, y); c.scale(dir, 1);
    c.fillStyle = 'rgba(60,40,20,0.22)'; ell(c, 14, 9, 16, 4);
    c.fillStyle = '#b8bcc4';
    c.beginPath(); c.moveTo(0, -3); c.lineTo(10, -8); c.lineTo(10, -1); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(0, 3); c.lineTo(10, 8); c.lineTo(10, 1); c.closePath(); c.fill();
    c.fillStyle = col; c.fillRect(10, -8, 16, 16);
    c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(10, -7, 16, 4);
    c.restore();
  }
  /* each thing to test, lying across the gap with its middle at (x, y) */
  function drawThing(c, R, x, y) {
    var i;
    c.save(); c.translate(x, y);
    c.fillStyle = 'rgba(60,40,20,0.2)'; ell(c, 0, 9, R.half + 4, 6);
    switch (R.id) {
      case 'spoon':
        c.fillStyle = '#c8ccd2'; c.fillRect(-R.half + 30, -3, R.half * 2 - 30, 6);
        ell(c, -R.half + 16, 0, 17, 11);
        c.fillStyle = '#e8ecf0'; ell(c, -R.half + 14, -2, 10, 5);
        c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(-R.half + 34, -2, R.half * 2 - 40, 1.5);
        break;
      case 'foil':
        c.fillStyle = '#d8dce2'; c.beginPath(); c.moveTo(-R.half, -8);
        for (i = 0; i <= 10; i++) c.lineTo(-R.half + i * R.half / 5, -8 + (i % 2 ? 2 : -1));
        for (i = 10; i >= 0; i--) c.lineTo(-R.half + i * R.half / 5, 8 + (i % 2 ? -1 : 2));
        c.closePath(); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.7)'; for (i = 0; i < 5; i++) c.fillRect(-R.half + 6 + i * 20, -5 + (i % 2) * 5, 10, 2);
        c.fillStyle = 'rgba(120,128,140,0.35)'; for (i = 0; i < 5; i++) c.fillRect(-R.half + 14 + i * 20, -1 - (i % 2) * 4, 8, 1.5);
        break;
      case 'clip':
        c.strokeStyle = '#a8aeb8'; c.lineWidth = 2.5; c.beginPath();
        c.moveTo(-R.half + 12, 7); c.lineTo(R.half - 6, 7); c.arc(R.half - 6, 0, 7, Math.PI / 2, -Math.PI / 2, true);
        c.lineTo(-R.half + 6, -7); c.arc(-R.half + 6, -1, 6, -Math.PI / 2, Math.PI / 2, true);
        c.lineTo(R.half - 14, 5); c.arc(R.half - 14, 0, 5, Math.PI / 2, -Math.PI / 2, true); c.lineTo(-R.half + 16, -5);
        c.stroke();
        break;
      case 'coin':
        c.fillStyle = '#c99a3a'; ell(c, 0, 0, R.half, R.half * 0.9);
        c.fillStyle = '#e2b860'; ell(c, -2, -2, R.half - 4, R.half * 0.9 - 4);
        c.strokeStyle = 'rgba(140,100,30,0.6)'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(-2, -2, R.half - 8, R.half * 0.9 - 8, 0, 0, TAU); c.stroke();
        break;
      case 'stick':
        c.fillStyle = '#e8cfa0'; c.beginPath();
        c.moveTo(-R.half + 6, -7); c.lineTo(R.half - 6, -7); c.arc(R.half - 6, 0, 7, -Math.PI / 2, Math.PI / 2); c.lineTo(-R.half + 6, 7); c.arc(-R.half + 6, 0, 7, Math.PI / 2, -Math.PI / 2); c.fill();
        c.strokeStyle = 'rgba(170,130,80,0.45)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-R.half + 10, -2); c.lineTo(R.half - 12, -3); c.moveTo(-R.half + 16, 3); c.lineTo(R.half - 20, 2); c.stroke();
        break;
      case 'ruler':
        c.fillStyle = 'rgba(120,190,230,0.85)'; c.fillRect(-R.half, -10, R.half * 2, 20);
        c.strokeStyle = 'rgba(30,70,110,0.8)'; c.lineWidth = 1; c.beginPath();
        for (i = 0; i <= 20; i++) { var lx = -R.half + 4 + i * (R.half * 2 - 8) / 20; c.moveTo(lx, -10); c.lineTo(lx, i % 5 ? -5 : -1); }
        c.stroke();
        break;
      case 'band':
        c.strokeStyle = '#c87a3a'; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 0, R.half, 9, 0, 0, TAU); c.stroke();
        c.strokeStyle = 'rgba(255,220,180,0.5)'; c.lineWidth = 1; c.beginPath(); c.ellipse(0, -1, R.half - 2, 7, 0, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
        break;
      case 'marble':
        c.fillStyle = 'rgba(150,210,230,0.85)'; ell(c, 0, 0, R.half, R.half);
        c.strokeStyle = 'rgba(40,120,180,0.9)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-R.half * 0.6, R.half * 0.3); c.bezierCurveTo(-4, -10, 4, 10, R.half * 0.6, -R.half * 0.3); c.stroke();
        c.fillStyle = 'rgba(255,255,255,0.75)'; ell(c, -6, -7, 5, 3, -0.6);
        break;
    }
    c.restore();
  }
  void BT;
})(window.GG = window.GG || {});
