/* Guin's Garden - v1.96: The colour detective.

   A tall glass of water on a little wooden table, with a strip of white
   paper hanging into it from a pencil laid across the top. Each day there
   are three pens to test, one from each of three colours (black, green and
   brown), and each one is either a washable felt-tip pen or a permanent
   marker. A dot of the pen's ink goes on the paper just above the water.
   Before each one she says what she thinks the ink will do when the water
   climbs up past it, then watches. It is a game about paper chromatography.

   Every fact was checked (December 2026):
   - Science Buddies, "Chromatography: Be a Color Detective": "Paper
     chromatography is a method used by chemists to separate the
     constituents (or parts) of a mixture"; "A solvent (such as water, oil
     or isopropyl alcohol) is allowed to run up the paper"; "Different
     molecules run up the paper at different rates"; brown is made up of
     several types of color molecules; white coffee filters for the strips.
   - Science Buddies, "Paper Chromatography" (project idea): "The solvent
     will move by capillary action."
   - The Royal Institution, "Colour Quest" information sheet: "If the ink
     is composed of different coloured water-soluble dyes, it will separate
     out into those colours"; "Some inks dissolve more easily in water than
     others and so move more quickly up the paper with the water"; use
     washable pens, not permanent ones.
   - American Chemical Society, "Mystery Markers": "Many markers contain a
     mixture of dyes to create their colors"; black markers of different
     brands "look black on the paper, but each company uses a unique mix of
     pigments"; chromatography is used "by law enforcement in crime scene
     investigations" and "by art experts to determine original paint
     pigments in restoration projects".
   - Scientific American, "Soluble Science: Making Tie-Dye T-Shirts with
     Permanent Markers": "The ink used in permanent markers does not
     dissolve in water".
   - The Children's Museum of Indianapolis, "Why Do Washable Markers Not
     Make Permanent Marks?": washable markers are water-based, which
     "allows them to dissolve or separate and run when they are exposed to
     water, even after they have dried"; permanent marker pigments "won't
     break down and dissolve when they come into contact with water".

   How it is drawn is the game's own: which colours each pen in the game
   splits into is this game's pens, not every pen, as the American Chemical
   Society says each maker uses its own mix.

   Sparkles: 1 for each day's three tries, 1 more when all three guesses
   were right, and 1 for each of seven questions answered (one a day, after
   the tries). Saved: Save.data.chroma = { days, right (days with all three
   right), best, day, got (that day's guesses), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the pepper dish */
  var WAIT = 825;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* what she can say about a pen */
  var GUESS = [
    { id: 'spread', name: 'The colours will spread up the paper' },
    { id: 'stay', name: 'The ink will stay where it is' }
  ];
  /* every pen. fam: its colour (one of each a day); washable: a washable
     felt-tip pen (its ink dissolves in water) or a permanent marker (it does
     not); ink: the colour of its dot; dyes: for a washable pen in this game,
     the colours its ink splits into and how far up each one travels, as a
     part of how far the water climbs past the dot (0 to 1). */
  var TRIES = [
    { id: 'blackw', fam: 'black', name: 'Black felt-tip', washable: true, ink: '#262630',
      dyes: [['#3657c8', 0.3], ['#8a3db4', 0.5], ['#de4a8c', 0.68], ['#f0c22c', 0.86]],
      set: 'A dot of black washable felt-tip pen, just above the water.',
      says: 'The colours spread up the paper! This black ink was really a mix of different coloured dyes, and the water carried each one a different distance.' },
    { id: 'blackp', fam: 'black', name: 'Black permanent', washable: false, ink: '#1c1c22',
      set: 'A dot of black permanent marker, just above the water.',
      says: 'The ink stays where it is. Permanent marker ink does not dissolve in water, so the water climbs straight past it.' },
    { id: 'greenw', fam: 'green', name: 'Green felt-tip', washable: true, ink: '#2e8a3c',
      dyes: [['#2f6cd0', 0.36], ['#e8c42a', 0.8]],
      set: 'A dot of green washable felt-tip pen, just above the water.',
      says: 'The colours spread up the paper! The green ink in this pen was made of more than one dye, and each one travelled a different distance.' },
    { id: 'greenp', fam: 'green', name: 'Green permanent', washable: false, ink: '#24733a',
      set: 'A dot of green permanent marker, just above the water.',
      says: 'The ink stays where it is. Permanent marker ink does not dissolve in water, so it is not carried up the paper.' },
    { id: 'brownw', fam: 'brown', name: 'Brown felt-tip', washable: true, ink: '#6c4226',
      dyes: [['#3d55b8', 0.28], ['#d23e2c', 0.52], ['#f08a22', 0.7], ['#f2cf3a', 0.9]],
      set: 'A dot of brown washable felt-tip pen, just above the water.',
      says: 'The colours spread up the paper! Brown ink is made of several colour dyes, and the water carried each one a different distance.' },
    { id: 'brownp', fam: 'brown', name: 'Brown permanent', washable: false, ink: '#5a3620',
      set: 'A dot of brown permanent marker, just above the water.',
      says: 'The ink stays where it is. Permanent marker ink does not dissolve in water, so the water climbs straight past it.' }
  ];
  var FAMS = ['black', 'green', 'brown'];

  var QS = [
    { id: 'what', q: 'What is chromatography?',
      opts: ['A way to separate the parts of a mixture', 'A way to make ink darker', 'A kind of paper'], right: 0,
      why: 'Chromatography is a way scientists separate the different parts of a mixture.' },
    { id: 'climb', q: 'How does the water get up the paper strip?',
      opts: ['It climbs up by itself, by capillary action', 'Someone pours it in from the top', 'The wind blows it up'], right: 0,
      why: 'Water climbs up paper by itself. This is called capillary action.' },
    { id: 'far', q: 'Why do some dyes travel further up the paper than others?',
      opts: ['They dissolve more easily in water', 'They are heavier', 'They are a brighter colour'], right: 0,
      why: 'Some dyes dissolve more easily in water than others, so they move more quickly up the paper with the water.' },
    { id: 'perm', q: 'Why does permanent marker ink stay where it is?',
      opts: ['It does not dissolve in water', 'It is too dark', 'The paper is too thin'], right: 0,
      why: 'Permanent marker ink does not dissolve in water, so the water climbs straight past it.' },
    { id: 'wash', q: 'Why does washable felt-tip ink run when it gets wet?',
      opts: ['It is water-based, so it dissolves in water', 'It is made of sand', 'The paper pushes it'], right: 0,
      why: 'Washable markers are water-based, so their ink dissolves and runs when it gets wet, even after it has dried.' },
    { id: 'same', q: 'Two black pens look just the same. Is their ink the same?',
      opts: ['Not always: each can be a different mix of dyes', 'Yes, black ink is always the same', 'Only if the pens are the same size'], right: 0,
      why: 'Pens that look just the same can be made from different mixes of dyes. Chromatography shows the difference.' },
    { id: 'jobs', q: 'Who uses chromatography at work?',
      opts: ['Police solving crimes, and art experts', 'Only bakers', 'Nobody any more'], right: 0,
      why: 'Police use chromatography to help solve crimes, and art experts use it to find out which paints were used in old pictures.' }
  ];

  GG.CHROMA_FACTS = [
    'Chromatography is a way scientists separate the different parts of a mixture.',
    'Many felt-tip pens get their colour from a mixture of dyes. Two black pens can look just the same but be made from different mixes.',
    'Water climbs up paper by itself. This is called capillary action.',
    'If an ink is made of different coloured dyes that dissolve in water, the water carries them up the paper and they separate out into those colours.',
    'Some dyes dissolve more easily in water than others, so they move more quickly up the paper with the water.',
    'Washable markers are water-based, so their ink dissolves and runs when it gets wet, even after it has dried.',
    'Permanent marker ink does not dissolve in water, so it stays where it is.',
    'Police use chromatography to help solve crimes, and art experts use it to find out which paints were used in old pictures.',
    'Try it with a grown-up: draw a thick dot of washable felt-tip pen near the bottom of a strip cut from a white coffee filter. Dip the end below the dot into a little water, and watch which colours appear.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function guessOf(id) { for (var i = 0; i < GUESS.length; i++) if (GUESS[i].id === id) return GUESS[i]; return null; }
  function tryOf(id) { for (var i = 0; i < TRIES.length; i++) if (TRIES[i].id === id) return TRIES[i]; return null; }
  /* today's three: one pen of each colour, at least one washable and one
     permanent, in a new order every day */
  function order() {
    var picks = FAMS.map(function (f) {
      var L = TRIES.filter(function (T) { return T.fam === f; });
      return L[GG.answerOrder ? GG.answerOrder('chroma-' + f, L.length)[0] : 0];
    });
    /* never all washable or all permanent: then the green pen is the other kind */
    if (picks[0].washable === picks[2].washable) picks[1] = TRIES.filter(function (T) { return T.fam === 'green' && T.washable !== picks[0].washable; })[0];
    var o = GG.answerOrder ? GG.answerOrder('chroma-order', 3) : [0, 1, 2];
    return o.map(function (k) { return picks[k]; });
  }
  function rightGuess(R) { return R.washable ? 'spread' : 'stay'; }
  /* on the card: the glass, its water, the paper strip and the ink dot */
  var GL = 236, GR = 364, GTOP = 96, TBOT = 320, WATER = 282, FLOOR = 352;
  var SL = 282, SR = 318, STOP = 92, SBOT = 304, DOTY = 266, TOPY = 112;
  /* the times in a try, in seconds: the water climbs the paper, then the picture rests */
  var HOLD = 2.2, RUN = 3.6;
  function ease(k) { return 1 - Math.pow(1 - k, 2); }
  /* how high the wet paper reaches t seconds after the strip touches the water */
  function frontAt(t) { var k = Math.max(0, Math.min(1, t / RUN)); return WATER - (WATER - TOPY) * ease(k); }
  /* where each dye of a washable pen is at time t: it moves only once the water reaches the dot */
  function dyeY(f, t) {
    var fr = frontAt(t);
    if (fr >= DOTY) return DOTY;
    return DOTY - (DOTY - fr) * f;
  }

  /* ------------------------------------------------------------------ */
  var CR = GG.Chroma = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, chroma: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TRIES: TRIES, GUESS: GUESS, QS: QS, RUN: RUN, HOLD: HOLD,
    rightGuess: rightGuess, order: order, frontAt: frontAt, dyeY: dyeY, DOTY: DOTY,
    data: function () {
      var d = GG.Save.data;
      if (!d.chroma || typeof d.chroma !== 'object') d.chroma = {};
      var s = d.chroma;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.chroma; return s && typeof s === 'object' ? s : null; },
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
      var stamp = GG.stationStamp(26);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber', 'Cabbage', 'Layers', 'Balloon', 'Pendulum', 'Heli', 'Tele', 'Tub', 'Pepper'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(26); return this._spot; }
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
      this._spot = found || { x: H.x + 1180, y: H.y - 300 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(26);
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
    labelOf: function () { return ['TEST', 'colour detective']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to be the colour detective' : 'Tap to look at today\u2019s colour detective tries';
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
      GG.UI.toast('Near here there is a glass of water with a strip of paper hanging in it. What colours are hiding in a black felt-tip pen?', 6000);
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
    /* a little table with a glass of water, a paper strip with bands of colour in it, and two pens, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 50;
      cv.width = 52 * S; cv.height = 54 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 22, 4.5);
        c.fillStyle = '#7a5434'; c.fillRect(-17, -14, 3, 16); c.fillRect(14, -14, 3, 16);
        c.fillStyle = '#a87c50'; c.fillRect(-20, -17, 40, 4);
        c.fillStyle = '#c49a68'; c.fillRect(-20, -17, 40, 1.5);
        /* the glass, with a little water in the bottom */
        c.fillStyle = 'rgba(220,238,248,0.6)'; c.fillRect(-9, -42, 16, 25);
        c.fillStyle = 'rgba(120,180,220,0.6)'; c.fillRect(-9, -24, 16, 7);
        c.strokeStyle = 'rgba(90,130,160,0.9)'; c.lineWidth = 1; c.strokeRect(-9, -42, 16, 25);
        /* the pencil across the top, and the paper strip hanging from it */
        c.fillStyle = '#f2c230'; c.fillRect(-13, -44, 24, 2.4);
        c.fillStyle = '#fbfbf6'; c.fillRect(-3.5, -42, 6, 21);
        c.fillStyle = 'rgba(150,180,200,0.35)'; c.fillRect(-3.5, -34, 6, 13);
        var B = [['#f0c22c', -34], ['#de4a8c', -31], ['#8a3db4', -28.5], ['#3657c8', -26]];
        for (var i = 0; i < B.length; i++) { c.fillStyle = B[i][0]; c.fillRect(-3, B[i][1], 5, 1.6); }
        /* two pens lying on the table */
        c.save(); c.translate(13, -18.5); c.rotate(-0.15);
        c.fillStyle = '#2e8a3c'; c.fillRect(-6, -1.2, 12, 2.4); c.fillStyle = '#f4f4f0'; c.fillRect(-1, -1.2, 3, 2.4);
        c.restore();
        c.save(); c.translate(-14, -18.5); c.rotate(0.12);
        c.fillStyle = '#262630'; c.fillRect(-6, -1.2, 12, 2.4); c.fillStyle = '#d8d8d0'; c.fillRect(-2, -1.2, 3, 2.4);
        c.restore();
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
      GG.UI.open('screen-chroma');
      var body = document.querySelector('#screen-chroma .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('cr-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('cr-stage');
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
      var ask = R ? ' Try ' + n + ' of 3: ' + R.set + ' What will the ink do when the water climbs past it?' : '';
      if (v.stage === 'run') this.say('The water is climbing up the paper\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question for the colour detective:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question for the colour detective:' : 'Those were today\u2019s tries. Come back tomorrow for three more pens.');
      this.renderButtons();
      var note = GG.$('cr-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of tries: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('cr-facts');
      if (fl && !fl.children.length) GG.CHROMA_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('cr-guess'), pick = GG.$('cr-pick'), acts = GG.$('cr-acts');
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
        if (Q) GG.answerOrder('chroma-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-chroma'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('cr-stage');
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
      c.fillStyle = '#7a5434'; c.fillRect(140, TBOT + 10, 12, FLOOR - TBOT - 4); c.fillRect(448, TBOT + 10, 12, FLOOR - TBOT - 4);
      c.fillStyle = '#a87c50'; c.fillRect(120, TBOT, 360, 14);
      c.fillStyle = '#c49a68'; c.fillRect(120, TBOT, 360, 4);
      /* which pen is on show: the one running, else the next, else the last one done */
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
      /* the pen, lying on the table, with what kind it is written on it */
      drawPen(c, R, 470, TBOT - 9);
      /* the back of the glass, and the water in it */
      c.fillStyle = 'rgba(225,240,248,0.55)'; c.fillRect(GL, GTOP, GR - GL, TBOT - GTOP);
      /* the paper strip: white, wet below the line the water has reached */
      var fr = fresh ? WATER : frontAt(t);
      c.fillStyle = '#fbfbf6'; c.fillRect(SL, STOP, SR - SL, SBOT - STOP);
      c.fillStyle = 'rgba(160,190,210,0.4)'; c.fillRect(SL, fr, SR - SL, SBOT - fr);
      c.fillStyle = 'rgba(120,160,190,0.35)'; c.fillRect(SL, fr - 1, SR - SL, 2);
      c.strokeStyle = 'rgba(150,150,140,0.7)'; c.lineWidth = 1; c.strokeRect(SL, STOP, SR - SL, SBOT - STOP);
      /* the ink */
      var cx = (SL + SR) / 2;
      if (R.washable && !fresh && fr < DOTY) {
        /* the dot fades as its dyes are carried off, each leaving a faint trail */
        var gone = Math.min(1, (DOTY - fr) / 40);
        for (i = 0; i < R.dyes.length; i++) {
          var D = R.dyes[i], y = dyeY(D[1], t);
          c.globalAlpha = 0.18; c.fillStyle = D[0]; c.fillRect(cx - 7, y, 14, DOTY - y);
          c.globalAlpha = 0.85; ell(c, cx, y, 11, 4.2 + (DOTY - y) * 0.02);
        }
        c.globalAlpha = Math.max(0, 1 - gone); c.fillStyle = R.ink; ell(c, cx, DOTY, 7, 7);
        c.globalAlpha = 1;
      } else {
        c.fillStyle = R.ink; ell(c, cx, DOTY, 7, 7);
        if (!R.washable && !fresh && fr < DOTY) { c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 1; c.beginPath(); c.arc(cx, DOTY, 7, 0, TAU); c.stroke(); }
      }
      /* the water in front of the strip */
      var wg = c.createLinearGradient(0, WATER, 0, TBOT);
      wg.addColorStop(0, 'rgba(120,185,225,0.55)'); wg.addColorStop(1, 'rgba(80,145,200,0.7)');
      c.fillStyle = wg; c.fillRect(GL, WATER, GR - GL, TBOT - WATER);
      c.fillStyle = 'rgba(255,255,255,0.75)'; c.fillRect(GL, WATER - 1, GR - GL, 2);
      /* the front of the glass, and the pencil laid across its top */
      c.strokeStyle = 'rgba(80,120,150,0.85)'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(GL, GTOP); c.lineTo(GL, TBOT); c.lineTo(GR, TBOT); c.lineTo(GR, GTOP); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(GL + 10, GTOP + 8, 8, TBOT - GTOP - 16);
      drawPencil(c, 300, STOP - 4);
      /* what is on test */
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '800 14px Nunito, sans-serif'; c.fillStyle = '#3e5a2a';
      var ended = !fresh && t >= RUN;
      c.fillText(ended ? (R.washable ? R.name + ': the colours spread' : R.name + ': the ink stayed put') : (R.washable ? 'A washable felt-tip pen' : 'A permanent marker'), 300, FLOOR + 28);
      /* the three pens along the top, with a tick or a cross once done */
      var G = this.got(), O = order();
      c.font = '800 12px Nunito, sans-serif';
      for (i = 0; i < O.length; i++) {
        var r2 = O[i], tx = 160 + i * 140, has = r2.id in G, done = has && !(running && r2 === v.run);
        c.fillStyle = r2 === R ? 'rgba(240,176,48,0.35)' : 'rgba(255,255,255,0.75)';
        c.fillRect(tx - 64, 6, 128, 22);
        c.fillStyle = '#4a3a28'; c.fillText(r2.name, done ? tx - 8 : tx, 17);
        if (done) { var ok = G[r2.id] === rightGuess(r2); c.fillStyle = ok ? '#4a9a3a' : '#b0583a'; c.fillText(ok ? '\u2713' : '\u2717', tx + 56, 17); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-chroma"]').forEach(function (e) {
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

  /* the pen lying on the table, its body in its colour and its kind written on a white band */
  function drawPen(c, R, x, y) {
    c.save(); c.translate(x, y); c.rotate(-0.08);
    c.fillStyle = 'rgba(40,30,20,0.18)'; ell(c, 2, 9, 66, 4);
    c.fillStyle = R.ink; c.fillRect(-52, -8, 84, 16);
    c.fillStyle = '#f6f4ec'; c.fillRect(-46, -6, 70, 12);
    c.fillStyle = R.ink; c.beginPath(); c.moveTo(32, -8); c.lineTo(48, -3); c.lineTo(48, 3); c.lineTo(32, 8); c.closePath(); c.fill();
    c.fillStyle = R.ink; c.fillRect(-62, -9, 12, 18);
    c.font = '800 9px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#3a3a3a'; c.fillText(R.washable ? 'WASHABLE' : 'PERMANENT', -11, 0.5);
    c.restore();
  }
  /* a yellow pencil laid across the top of the glass, holding the strip */
  function drawPencil(c, x, y) {
    c.fillStyle = '#f2c230'; c.fillRect(x - 96, y - 4, 172, 8);
    c.fillStyle = '#d9a820'; c.fillRect(x - 96, y + 1, 172, 3);
    c.fillStyle = '#f2d8b0'; c.beginPath(); c.moveTo(x + 76, y - 4); c.lineTo(x + 96, y); c.lineTo(x + 76, y + 4); c.closePath(); c.fill();
    c.fillStyle = '#3a3a3a'; c.beginPath(); c.moveTo(x + 90, y - 1.2); c.lineTo(x + 96, y); c.lineTo(x + 90, y + 1.2); c.closePath(); c.fill();
    c.fillStyle = '#e88aa0'; c.fillRect(x - 108, y - 4, 12, 8);
    c.fillStyle = '#b8bcc4'; c.fillRect(x - 98, y - 4, 4, 8);
  }
  void CR;
})(window.GG = window.GG || {});
