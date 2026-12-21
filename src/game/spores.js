/* Guin's Garden - v1.80: Spore prints.

   Near the house there is a little table with a basket of mushrooms from
   the shop, some card and a glass bowl. Each day she takes one mushroom,
   chooses a card to lay its cap on, decides whether to put the bowl over
   it, and says what colour she thinks its spores will be. Two hours later
   (a minute of play) she lifts the bowl and finds a print of the gills,
   drawn in spores far too small to see one by one.

   Every fact was checked (December 2026):
   - Wytham Woods (University of Oxford), "How to make a spore print": uses
     Agaricus bisporus, "the cultivated mushroom"; mushrooms produce millions
     of spores, "similar to the seeds of flowering plants", formed on the
     gills; too small to see without a microscope; cap face down on card,
     covered with a bowl, which keeps the mushroom from drying out and cuts
     down air currents that could blow the spores about; leave it at least
     two hours, or overnight; no pattern may mean the mushroom is too old or
     too dry, or needs longer; suggests comparing an oyster mushroom.
   - "Spore prints" worksheet, Fungi4Schools (David Moore, for the British
     Mycological Society): two sheets, white and black, taped together, the
     cap across both; covered with a jam jar to keep it from drying out; at
     least two hours, and some take up to a day; "ALWAYS WASH YOUR HANDS
     AFTER TOUCHING FUNGI".
   - Imperial College London, "Fungi prints" activity: a large mushroom,
     such as a portobello, or other mushrooms sold in shops; wash your hands
     after handling the mushroom and the print; with mushrooms found in the
     wild, be extremely careful and find out first how to do it safely;
     spore prints help identify different kinds of mushroom.
   - MushroomExpert.com (Michael Kuo), Agaricus bisporus: spore print "dark
     brown"; gills "pinkish to pink at first, becoming dark brown"; the
     portobello is the same mushroom left to mature past the button stage;
     a spore print is "sometimes difficult to obtain from store-bought
     mushrooms".
   - Missouri Department of Conservation, "Oyster Mushroom": spore print
     "white to grayish-lilac"; grows in clusters on stumps, logs and trunks
     of broadleaved trees; gills run down the stalk.
   - University of Florida IFAS Extension, "Oyster Mushrooms (Pleurotus
     species) of Florida" (Burtch and Smith): "Pleurotus species always have
     light-colored spores".
   - Royal Botanic Gardens Victoria, Fungi key, spore print colour: dark
     paper helps show where pale spores have fallen, so "at least use half
     white, half dark paper"; gill colour is only a rough guide.
   - North American Mycological Association, "How to make a spore print":
     ink caps drop so many black spores that, left overnight, there can be
     enough to make ink.

   In the game a print is ready two game hours after it is set (a minute of
   play). How each print looks is drawn for the game, but which prints show
   on which card follows from the spores' real colours.

   Sparkles: 1 for each day's print, 1 more when she said its colour
   beforehand, and 1 for each of seven questions answered (one a day, after
   the print). Saved: Save.data.spores = { days, day, right, kinds (the
   mushrooms printed), set (a print waiting under the bowl), last (the
   day's print, to show again), q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the pill bug choice box (435 garden frames) */
  var WAIT = 465;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1, READY = 120;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* the three mushrooms, one a day in turn */
  var KINDS = [
    { id: 'porto', name: 'a portobello mushroom', short: 'portobello', spore: 'brown', rgb: '74,46,28', a: 0.9,
      gill: '#4e3626', top: '#b58c66', fan: false, r: 78,
      says: 'Dark brown, like chocolate.' },
    { id: 'oyster', name: 'an oyster mushroom', short: 'oyster mushroom', spore: 'white', rgb: '238,232,246', a: 0.92,
      gill: '#eee5d4', top: '#b9b2a6', fan: true, r: 74,
      says: 'White, with a faint lilac-grey tinge. Oyster mushrooms always have pale spores.' },
    { id: 'button', name: 'a button mushroom', short: 'button mushroom', spore: 'brown', rgb: '74,46,28', a: 0.3,
      gill: '#e2a7a2', top: '#f1ece4', fan: false, r: 52,
      says: 'Only a little, but it is brown. Button mushrooms are picked young, before their caps open out; a portobello is the same kind of mushroom, left to grow. Shop mushrooms can be hard to print.' }
  ];
  var COLOURS = [['white', 'White'], ['pink', 'Pink'], ['brown', 'Brown'], ['black', 'Black']];
  var PAPERS = [['white', 'White card'], ['black', 'Black card'], ['half', 'Half and half']];
  /* one question after each day's print; some wait until she has printed
     the mushroom they are about */
  var QS = [
    { id: 'what', need: '', q: 'What is a spore print made of?',
      opts: ['Thousands of tiny spores', 'Mushroom juice', 'Dust from the air'], right: 0,
      why: 'One spore is far too small to see, but thousands of them falling from the gills make a pattern you can see.' },
    { id: 'bowl', need: '', q: 'Why does the bowl go over the mushroom?',
      opts: ['To stop it drying and keep air from blowing the spores about', 'To keep it warm, so that the mushroom keeps on growing all night', 'To keep insects away'], right: 0,
      why: 'Under the bowl the mushroom stays fresh, and no moving air blows the falling spores about.' },
    { id: 'half', need: '', q: 'Why use card that is half white and half black?',
      opts: ['So the spores show up whatever their colour', 'Because it looks nicer when you hang it on the wall', 'Because mushrooms like black'], right: 0,
      why: 'Pale spores show up on the black half, and dark spores on the white half.' },
    { id: 'seeds', need: '', q: 'Spores are a bit like what?',
      opts: ['The seeds of a plant', 'The eggs of a bird', 'The leaves of a tree'], right: 0,
      why: 'Like seeds, spores can start a new fungus growing, and a mushroom makes millions of them.' },
    { id: 'gills', need: 'button', q: 'A button mushroom has pink gills. What colour are its spores?',
      opts: ['Dark brown', 'Pink', 'White'], right: 0,
      why: 'Its gills start pink and turn dark brown as it grows. The colour of the gills is only a rough guide to the spores.' },
    { id: 'oyster', need: 'oyster', q: 'Where do oyster mushrooms grow in the wild?',
      opts: ['On logs and dead trees', 'In ponds', 'In sand dunes beside the sea'], right: 0,
      why: 'Oyster mushrooms grow in clusters on stumps, logs and tree trunks.' },
    { id: 'hands', need: '', q: 'What should you always do after touching mushrooms?',
      opts: ['Wash your hands', 'Nothing at all', 'Touch your eyes'], right: 0,
      why: 'Always wash your hands after touching mushrooms or a spore print.' }
  ];

  GG.SPORE_FACTS = [
    'Mushrooms make millions of tiny spores, a bit like the seeds of a plant. They form on the gills under the cap. One spore is too small to see without a microscope, but a print gathers thousands of them together.',
    'To make one at home, take a mushroom from the shop, take off its stalk and lay the cap gills down on card. Cover it with a bowl or a jar and leave it for at least two hours, or overnight. Some take up to a day.',
    'The bowl stops the mushroom drying out and keeps moving air from blowing the spores about.',
    'Lay the cap across card that is half white and half black: pale spores show up on the black, and dark spores on the white.',
    'The colour of the spores helps people tell mushrooms apart. Portobello and button mushrooms are the same kind, and their spores are dark brown. Oyster mushrooms have white to pale lilac-grey spores.',
    'Gill colour is only a rough guide: a young button mushroom has pink gills, and they turn dark brown as it grows.',
    'If no print appears, the mushroom may be too old or too dry, or it may need longer.',
    'Ink caps drop so many black spores that, left overnight, there can be enough to make ink.',
    'Mushrooms from the shop are best for this. With any found outdoors, a grown-up should find out first how to do it safely. Always wash your hands after touching mushrooms and spore prints.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function mins() { return GG.Time ? Math.floor(GG.Time.minutes) : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function clock(m) {
    m = ((m % 1440) + 1440) % 1440;
    var h = Math.floor(m / 60), mm = m % 60, hh = h % 12 || 12;
    return hh + ':' + (mm < 10 ? '0' : '') + mm + (h < 12 ? 'am' : 'pm');
  }

  /* on the card: the mushroom from underneath on the left, the card on the right */
  var MX = 140, MY = 205, PX = 290, PY = 50, PW = 280, PH = 300, PCX = PX + PW / 2, PCY = PY + PH / 2;
  var PAPER = { white: '#fbfaf6', black: '#1f1e25' };

  /* ------------------------------------------------------------------ */
  var SP = GG.Spores = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, spores: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    KINDS: KINDS, QS: QS, READY: READY,
    data: function () {
      var d = GG.Save.data;
      if (!d.spores || typeof d.spores !== 'object') d.spores = {};
      var s = d.spores;
      if (!s.kinds || typeof s.kinds !== 'object') s.kinds = {};
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (s.set && (typeof s.set !== 'object' || !kindOf(s.set.kind))) s.set = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.spores; return s && typeof s === 'object' ? s : null; },
    doneToday: function () { var D = this.peek(); return !!D && D.day === day(); },
    /* a print waiting under the bowl, and whether it is ready to lift */
    waiting: function () { var D = this.peek(); return D && D.set && typeof D.set === 'object' && kindOf(D.set.kind) ? D.set : null; },
    left: function (S) {
      if (!S) return 0;
      var gone = (day() - (S.day | 0)) * 1440 + (mins() - (S.min | 0));
      return gone < 0 ? 0 : Math.max(0, READY - gone);
    },
    ready: function () { var S = this.waiting(); return !!S && this.left(S) <= 0; },
    busy: function () { return !this.doneToday() || this.ready(); },

    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(14);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(14); return this._spot; }
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i, others = [];
      /* a small table: it keeps about half as far from the others as they
         keep from each other */
      var add = function (o, r) { if (o) others.push([o.x, o.y, r * FAR]); };
      add(GG.SnowDepth && GG.SnowDepth.where ? GG.SnowDepth.where() : null, 320);
      add(GG.Shadow && GG.Shadow.where ? GG.Shadow.where() : null, 320);
      add(GG.SeedTower && GG.SeedTower.where ? GG.SeedTower.where() : null, 320);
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
      var bins = GG.houseBins(W), NF = GG.houseSolid(W), SPOTS = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1, bed: 1, noticeboard: 1, sign: 1, nestBox: 1, feederPole: 1, birdBath: 1 };
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 360, 1100), found = null, under = null, RB = GG.ringBioKnown(W), bk;
      for (var k = span[0]; k < span[1] && !found; k++) {
        var x = H.x + cand[k][1], y = H.y + cand[k][2];
        if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) continue;
        if (RB && (bk = RB[k]) !== undefined && !OKB[bk]) continue;
        if (NF.inside(x - 26, x + 26, y - 16, y + 14)) continue;
        if (!GG.clearOf(others, x, y)) continue;
        if (GG.slotHit(S, x, y, 80, 130)) continue;
        var bm = GG.ringBiome(W, k);
        if (!OKB[bm]) continue;
        var un = [];
        if (!GG.propsClear(bins, x, y, SPOTS, UNDER, LOWOK, 26, 16, 14, 40, 56, 80, un, TALL)) continue;
        if (W.isWater(x, y) || W.isWater(x, y + 30) || W.blocked(x, y, 16) || W.blocked(x, y + 30, 12)) continue;
        var E = W.pond, wet = false;
        if (E) { var ex = (x - E.cx) / (E.rx + 160), ey = (y + 30 - E.cy) / (E.ry + 160); if (ex * ex + ey * ey < 1) continue; }
        for (i = 0; i < 12 && !wet; i++) { var a2 = i * TAU / 12; if (W.isWater(x + Math.cos(a2) * 110, y + 30 + Math.sin(a2) * 80)) wet = true; }
        if (wet) continue;
        found = { x: x, y: y }; under = un;
      }
      this._spotProps = W.props; this._spotKey = key;
      this._spot = found || { x: H.x + 760, y: H.y - 300 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(14);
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
    labelOf: function () { return ['SPORES', 'make a print']; },
    promptOf: function () {
      if (this.ready()) return 'Tap to lift the bowl';
      if (this.waiting()) return 'Tap to look at the bowl';
      return this.doneToday() ? 'Tap to look at your spore print' : 'Tap to make a spore print';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.days || D.set)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Near the house there is a table with mushrooms from the shop. Can you make a spore print?', 6000);
    },

    /* ---------- the day's mushroom ---------- */
    /* the three in turn, by how many days she has printed; a print under
       the bowl keeps its own */
    kind: function () {
      var S = this.waiting();
      if (S) return kindOf(S.kind);
      var D = this.peek();
      var n = D ? (D.days | 0) - (D.day === day() ? 1 : 0) : 0;
      return KINDS[((n % 3) + 3) % 3];
    },
    /* how well a print shows on a card: 'clear', 'faint' or 'hidden' */
    shows: function (K, paper) {
      var dark = K.spore !== 'white';
      var onWhite = dark ? (K.a > 0.5 ? 'clear' : 'faint') : 'hidden';
      var onBlack = dark ? 'hidden' : 'clear';
      if (paper === 'white') return onWhite;
      if (paper === 'black') return onBlack;
      return onWhite === 'clear' || onBlack === 'clear' ? 'clear' : (onWhite === 'faint' ? 'faint' : 'hidden');
    },
    /* the next question she can answer, if any */
    question: function () {
      var D = this.data();
      for (var i = 0; i < QS.length; i++) if (!D.q[QS[i].id] && (!QS[i].need || D.kinds[QS[i].need])) return QS[i];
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
    /* a low table with a half-black card, a glass bowl and a basket, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 44;
      cv.width = 52 * S; cv.height = 48 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 22, 4.5);
        c.fillStyle = '#7a5434'; c.fillRect(-19, -12, 3, 14); c.fillRect(16, -12, 3, 14);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -15, 44, 4);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -16.4, 44, 2);
        /* the card, white and black, with the bowl over a cap */
        c.fillStyle = '#fbfaf6'; c.fillRect(-14, -19.5, 10, 3.4);
        c.fillStyle = '#26252c'; c.fillRect(-4, -19.5, 10, 3.4);
        c.fillStyle = '#b58c66'; ell(c, -4, -19, 5, 2.4);
        c.fillStyle = 'rgba(210,235,245,0.55)'; c.beginPath(); c.ellipse(-4, -18, 8, 8, 0, Math.PI, TAU); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.7)'; ell(c, -7, -23, 1.4, 2.4, 0.5);
        /* a basket of mushrooms */
        c.fillStyle = '#8f6a3e'; c.fillRect(9, -22, 11, 6);
        c.fillStyle = '#c9a26a'; c.fillRect(9, -22, 11, 1.4);
        c.fillStyle = '#efe7dc'; ell(c, 12, -23, 2.6, 1.8); c.fillStyle = '#b58c66'; ell(c, 16.5, -23.2, 3, 2);
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 26, y - 44, 52, 48);
      if (this.busy() && !(this.waiting() && !this.ready())) {
        var t = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x, sy = y - 36;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      var D = this.data();
      this.open_ = true;
      this.fit();
      var S = this.waiting();
      this.v = { paper: 'white', bowl: false, guess: '', stage: 'set', said: null, asked: null, wrong: {}, lift0: 0, last: null, again: false };
      if (S) { this.v.stage = 'wait'; this.v.paper = S.paper; this.v.bowl = !!S.bowl; this.v.guess = S.guess; }
      else if (this.doneToday() && D.last && kindOf(D.last.kind)) { this.v.stage = 'done'; this.v.last = D.last; }
      this._wasReady = this.ready();
      this.render();
      GG.UI.open('screen-spores');
      var body = document.querySelector('#screen-spores .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('spr-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('spr-stage');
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
        self.tick();
        if (!GG.cardRests || !GG.cardRests(self)) self.draw();
        self._raf = window.requestAnimationFrame(step);
      };
      this._raf = window.requestAnimationFrame(step);
    },
    /* while she waits with the card open, the button changes when it is ready */
    tick: function () {
      var r = this.ready();
      if (r !== this._wasReady) { this._wasReady = r; if (this.v && this.v.stage === 'wait') this.render(); }
    },

    /* ---------- what she does ---------- */
    paper: function (p) {
      var v = this.v;
      if (!v || v.stage !== 'set') return;
      v.paper = p;
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    bowl: function () {
      var v = this.v;
      if (!v || v.stage !== 'set') return;
      v.bowl = !v.bowl;
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    /* the cap goes down: now she says what colour the spores will be */
    lay: function () {
      var v = this.v;
      if (!v || v.stage !== 'set') return;
      v.stage = 'guess';
      if (GG.Sfx.place) GG.Sfx.place();
      v.said = 'The cap is lying gills down on the card. Before you leave it: what colour do you think its spores are?';
      this.render(true);
    },
    guess: function (col) {
      var v = this.v;
      if (!v || v.stage !== 'guess') return;
      v.guess = col;
      var D = this.data(), K = this.kind();
      D.set = { kind: K.id, paper: v.paper, bowl: !!v.bowl, guess: col, day: day(), min: mins(), again: this.doneToday() };
      GG.Save.save();
      v.stage = 'wait';
      this._wasReady = false;
      v.said = 'Now leave it for at least two hours. It will be ready at ' + clock(mins() + READY) + '. You can go and do something else, and come back.';
      this.render(true);
    },
    /* two hours later: lift the bowl and the cap */
    lift: function () {
      var v = this.v, S = this.waiting();
      if (!v || !S || !this.ready()) return;
      var D = this.data(), K = kindOf(S.kind), again = this.doneToday();
      D.set = null;
      D.last = { kind: K.id, paper: S.paper, bowl: !!S.bowl };
      var pay = 0, right = S.guess === K.spore;
      if (!again) {
        D.day = day(); D.days++;
        D.kinds[K.id] = 1;
        pay = PAY_DAY;
        if (right) { D.right++; pay += PAY_GUESS; }
        GG.Save.data.sparkles += pay;
        if (GG.Sfx.coin) GG.Sfx.coin();
        if (GG.UI.refreshHud) GG.UI.refreshHud();
      } else if (GG.Sfx.place) GG.Sfx.place();
      GG.Save.save();
      v.stage = 'done'; v.last = D.last; v.lift0 = Date.now(); v.again = again;
      v.said = this.result(K, S, right, pay);
      this.render(true);
    },
    /* what the print shows, in words */
    result: function (K, S, right, pay) {
      var sh = this.shows(K, S.paper), out = '';
      if (sh === 'hidden') {
        out = K.spore === 'white'
          ? 'Can you see it? White spores hardly show on white card. Try card that is half white and half black.'
          : 'Can you see it? Dark spores hardly show on black card. Try card that is half white and half black.';
      } else out = K.says;
      if (!S.bowl) out += ' Without the bowl, moving air blew some of the spores about and the cap began to dry, so the print is thin and blurred.';
      var gname = colourName(S.guess);
      if (pay) out += right ? ' You said ' + gname + ': just right! \u2726 +' + pay + '.' : ' You said ' + gname + '. Now you know! \u2726 +' + pay + '.';
      else out += ' (That was an extra print, just for practice.)';
      return out;
    },
    /* another print today, just for practice */
    again: function () {
      var v = this.v;
      if (!v || v.stage !== 'done' || this.waiting()) return;
      v.stage = 'set'; v.guess = ''; v.said = null; v.lift0 = 0;
      this.render();
    },
    answer: function (k) {
      var v = this.v, Q = v && v.asked;
      if (!v || !Q || !this.doneToday()) return;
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
      var D = this.data(), K = this.kind(), S = this.waiting();
      /* after the day's print, one question a day (if she has not answered them all) */
      if (this.doneToday() && v.stage === 'done' && !v.asked) {
        var Q = null, j;
        if (D.qDay === day()) { for (j = 0; j < QS.length; j++) if (QS[j].id === D.qId && !D.q[D.qId]) Q = QS[j]; }
        else { Q = this.question(); if (Q) { D.qDay = day(); D.qId = Q.id; GG.Save.save(); } }
        v.asked = Q;
      }
      if (keepSay && v.said) this.say(v.said);
      else if (v.stage === 'wait' && S) this.say(this.ready() ? 'Two hours have gone by. Lift the bowl and the cap to see the print.' : 'The print is under the bowl. It will be ready at ' + clock((S.min | 0) + READY) + '. You can go and do something else, and come back.');
      else if (v.stage === 'done') this.say(v.asked ? 'Here is today\u2019s print. And a question about spores:' : 'Here is today\u2019s print. Come back tomorrow for another mushroom.');
      else if (this.doneToday()) this.say('An extra print, just for practice: ' + K.name + ' again. Choose a card, decide about the bowl, then lay the cap down.');
      else if (!D.days) this.say('Today: ' + K.name + ' from the shop, with its stalk taken off. Choose a card to lay the cap on, and decide whether to put the glass bowl over it. Then lay it gills down.');
      else this.say('Today: ' + K.name + ' from the shop. Look at the colour of its gills. Choose a card, decide about the bowl, then lay the cap down.');
      this.renderButtons();
      var note = GG.$('spr-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length, kn = KINDS.filter(function (k) { return D.kinds[k.id]; }).length;
        note.textContent = 'Prints made: ' + D.days + '. Colours you said right: ' + D.right + '. Mushrooms printed: ' + kn + ' of ' + KINDS.length + '. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('spr-facts');
      if (fl && !fl.children.length) GG.SPORE_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v, S = this.waiting();
      var set = GG.$('spr-set'), gs = GG.$('spr-guess'), pick = GG.$('spr-pick'), acts = GG.$('spr-acts');
      [set, gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (set) {
        set.classList.toggle('hidden', v.stage !== 'set');
        if (v.stage === 'set') {
          PAPERS.forEach(function (p) { add(set, p[1], v.paper === p[0] ? 'on' : '', function () { self.paper(p[0]); }); });
          add(set, v.bowl ? 'Take the bowl off' : 'Put the bowl over it', 'wide', function () { self.bowl(); });
          add(set, 'Lay the cap gills down', 'primary wide', function () { self.lay(); });
        }
      }
      if (gs) {
        gs.classList.toggle('hidden', v.stage !== 'guess');
        if (v.stage === 'guess') COLOURS.forEach(function (o) { add(gs, o[1], '', function () { self.guess(o[0]); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('spores-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) {
        if (v.stage === 'wait' && S) {
          var r = this.ready();
          var lb = add(acts, r ? 'Lift the bowl' : 'Ready at ' + clock((S.min | 0) + READY), r ? 'primary' : '', function () { self.lift(); });
          lb.disabled = !r;
        }
        if (v.stage === 'done' && !Q) add(acts, 'Make another', '', function () { self.again(); });
        add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-spores'); self.close(); });
      }
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    /* v1.87.1: nothing on the card is moving (the cap is not being lifted) */
    still: function (now) {
      var v = this.v;
      return !(v.lift0 && now - v.lift0 < 1200);
    },
    draw: function () {
      var v = this.v, cv = GG.$('spr-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var S = this.waiting(), K = v.stage === 'done' && v.last ? kindOf(v.last.kind) : this.kind();
      var paper = v.stage === 'done' && v.last ? v.last.paper : v.paper, bowl = v.stage === 'done' && v.last ? v.last.bowl : v.bowl;
      /* the table */
      c.fillStyle = '#b88a58'; c.fillRect(0, 0, CW, CH);
      c.strokeStyle = 'rgba(120,80,40,0.25)'; c.lineWidth = 2;
      for (i = 0; i < 9; i++) { c.beginPath(); c.moveTo(0, 22 + i * 46); c.bezierCurveTo(200, 14 + i * 46, 400, 32 + i * 46, CW, 24 + i * 46); c.stroke(); }
      /* the card */
      c.fillStyle = 'rgba(60,40,20,0.3)'; c.fillRect(PX + 6, PY + 8, PW, PH);
      if (paper === 'half') {
        c.fillStyle = PAPER.white; c.fillRect(PX, PY, PW / 2, PH);
        c.fillStyle = PAPER.black; c.fillRect(PCX, PY, PW / 2, PH);
      } else { c.fillStyle = PAPER[paper] || PAPER.white; c.fillRect(PX, PY, PW, PH); }
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      var placed = v.stage === 'guess' || v.stage === 'wait' || v.stage === 'done';
      if (!placed || v.stage === 'set') {
        /* the mushroom from underneath, so she can see its gills */
        drawUnder(c, MX, MY, K);
        c.fillStyle = 'rgba(60,35,15,0.85)';
        c.fillText('Underneath: the gills', MX, MY + K.r + 34);
        c.fillText(cap(K.short), MX, PY - 22);
      }
      if (v.stage === 'done') {
        var k = v.lift0 ? Math.min(1, (now - v.lift0) / 900) : 1;
        drawPrint(c, PCX, PCY, K, bowl);
        if (k < 1) {
          c.globalAlpha = 1 - k;
          drawCap(c, PCX, PCY - k * 60, K);
          if (bowl) drawBowl(c, PCX, PCY - k * 90, K.r + 22);
          c.globalAlpha = 1;
        }
        c.fillStyle = 'rgba(60,35,15,0.85)';
        c.fillText('Spore print: ' + K.short, MX, PY - 22);
        drawSwatch(c, MX, MY, K);
      } else if (placed) {
        drawCap(c, PCX, PCY, K);
        var b2 = v.stage === 'wait' && S ? !!S.bowl : bowl;
        if (b2) drawBowl(c, PCX, PCY, K.r + 22);
        if (v.stage === 'wait' && S) {
          /* the clock: how long until it is ready */
          var left = this.left(S), f = 1 - left / READY;
          c.fillStyle = 'rgba(255,252,240,0.9)'; ell(c, MX, MY - 10, 62, 62);
          c.strokeStyle = 'rgba(120,90,60,0.35)'; c.lineWidth = 10;
          c.beginPath(); c.arc(MX, MY - 10, 46, 0, TAU); c.stroke();
          c.strokeStyle = '#7aa95a';
          c.beginPath(); c.arc(MX, MY - 10, 46, -Math.PI / 2, -Math.PI / 2 + TAU * Math.max(0.02, f)); c.stroke();
          c.fillStyle = '#4a3018';
          c.fillText(left > 0 ? 'Ready at' : 'Ready!', MX, MY - 18);
          if (left > 0) c.fillText(clock((S.min | 0) + READY), MX, MY + 2);
        }
      }
      c.textAlign = 'left';
      if (night) { c.fillStyle = 'rgba(20,24,60,0.32)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-spores"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  /* how far it keeps from the others, as a part of their usual distance */
  var FAR = 0.55;

  function kindOf(id) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i]; return null; }
  function colourName(c) { for (var i = 0; i < COLOURS.length; i++) if (COLOURS[i][0] === c) return COLOURS[i][1].toLowerCase(); return c || 'nothing'; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* the underside: a ring of gills round the stalk, or for an oyster a
     shell of gills running from a stalk at one side */
  function drawUnder(c, x, y, K) {
    var r = K.r, i, n = 64;
    c.fillStyle = 'rgba(60,40,20,0.25)'; ell(c, x + 4, y + 6, r + 4, (K.fan ? 0.85 : 1) * r + 4);
    if (K.fan) {
      var O = shell(x, y, r);
      c.fillStyle = K.top; ell(c, O.cx, O.cy, O.rx + 4, O.ry + 4);
      c.fillStyle = K.gill; ell(c, O.cx, O.cy, O.rx, O.ry);
      c.strokeStyle = shade(K.gill, -26); c.lineWidth = 1.2;
      for (i = 0; i < 56; i++) { var e = edge(O, i * TAU / 56, 0.97); c.beginPath(); c.moveTo(O.sx, O.sy); c.lineTo(e[0], e[1]); c.stroke(); }
      c.fillStyle = '#d8cdbb'; ell(c, O.sx, O.sy, 9, 7);
      return;
    }
    c.fillStyle = K.top; ell(c, x, y, r + 4, r + 4);
    c.fillStyle = K.gill; ell(c, x, y, r, r);
    c.strokeStyle = shade(K.gill, -30); c.lineWidth = 1.2;
    for (i = 0; i < n; i++) {
      var a2 = i * TAU / n, r0 = i % 2 ? r * 0.55 : r * 0.24;
      c.beginPath(); c.moveTo(x + Math.cos(a2) * r0, y + Math.sin(a2) * r0); c.lineTo(x + Math.cos(a2) * (r - 2), y + Math.sin(a2) * (r - 2)); c.stroke();
    }
    c.fillStyle = '#e8ddd0'; ell(c, x, y, r * 0.2, r * 0.2);
    c.fillStyle = 'rgba(150,120,90,0.4)'; ell(c, x, y, r * 0.12, r * 0.12);
  }
  /* an oyster mushroom's cap: a shell, with its stalk near one edge */
  function shell(x, y, r) { return { cx: x + r * 0.1, cy: y - r * 0.05, rx: r * 1.08, ry: r * 0.86, sx: x - r * 0.72, sy: y + r * 0.18 }; }
  function edge(O, t, k) { return [O.cx + Math.cos(t) * O.rx * k, O.cy + Math.sin(t) * O.ry * k]; }
  /* the cap from above, lying gills down */
  function drawCap(c, x, y, K) {
    var r = K.r;
    c.fillStyle = 'rgba(40,25,10,0.3)'; ell(c, x + 4, y + 5, r, r * (K.fan ? 0.75 : 0.9));
    if (K.fan) {
      var O = shell(x, y, r);
      c.fillStyle = K.top; ell(c, O.cx, O.cy, O.rx + 4, O.ry + 4);
      c.fillStyle = 'rgba(255,255,255,0.18)'; ell(c, O.cx, O.cy - r * 0.3, r * 0.6, r * 0.25, -0.2);
      c.fillStyle = 'rgba(90,80,70,0.12)'; ell(c, O.sx + 18, O.sy - 4, r * 0.35, r * 0.28);
      return;
    }
    c.fillStyle = K.top; ell(c, x, y, r + 4, r + 4);
    c.fillStyle = 'rgba(255,255,255,0.2)'; ell(c, x - r * 0.3, y - r * 0.35, r * 0.45, r * 0.25, -0.5);
    c.fillStyle = 'rgba(90,60,40,0.12)'; ell(c, x + r * 0.2, y + r * 0.25, r * 0.5, r * 0.4);
  }
  /* the glass bowl over it */
  function drawBowl(c, x, y, R) {
    c.fillStyle = 'rgba(205,232,245,0.28)'; ell(c, x, y, R, R);
    c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 3;
    c.beginPath(); c.arc(x, y, R - 2, 0, TAU); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 6;
    c.beginPath(); c.arc(x, y, R - 12, Math.PI * 1.1, Math.PI * 1.45); c.stroke();
  }
  /* the print: a ring of fine lines where the gills dropped their spores,
     with a gap where the stalk was; thin and blurred without the bowl */
  function drawPrint(c, x, y, K, bowl) {
    var a = K.a * (bowl ? 1 : 0.5), r = K.r, i, n = 120, rgb = K.rgb;
    var g = c.createRadialGradient(x, y, r * 0.2, x, y, r * (bowl ? 1.02 : 1.2));
    g.addColorStop(0, 'rgba(' + rgb + ',0)'); g.addColorStop(0.35, 'rgba(' + rgb + ',' + (a * 0.45).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(' + rgb + ',0)');
    if (K.fan) {
      var O = shell(x, y, r);
      c.fillStyle = 'rgba(' + rgb + ',' + (a * 0.35).toFixed(3) + ')'; ell(c, O.cx, O.cy, O.rx * (bowl ? 1 : 1.12), O.ry * (bowl ? 1 : 1.12));
      c.lineWidth = bowl ? 1.6 : 3;
      for (i = 0; i < 96; i++) {
        var e = edge(O, i * TAU / 96, 1), dx = e[0] - O.sx, dy = e[1] - O.sy, L = Math.hypot(dx, dy) || 1;
        c.strokeStyle = 'rgba(' + rgb + ',' + (a * (i % 2 ? 0.75 : 1)).toFixed(3) + ')';
        c.beginPath(); c.moveTo(O.sx + dx / L * 12, O.sy + dy / L * 12); c.lineTo(e[0], e[1]); c.stroke();
      }
      return;
    }
    c.fillStyle = g; ell(c, x, y, r * 1.2, r * 1.2);
    c.lineWidth = bowl ? 1.5 : 3;
    for (i = 0; i < n; i++) {
      var t2 = i * TAU / n, r0 = i % 2 ? r * 0.5 : r * 0.24;
      c.strokeStyle = 'rgba(' + rgb + ',' + (a * (i % 2 ? 0.7 : 1)).toFixed(3) + ')';
      c.beginPath(); c.moveTo(x + Math.cos(t2) * r0, y + Math.sin(t2) * r0); c.lineTo(x + Math.cos(t2) * r, y + Math.sin(t2) * r); c.stroke();
    }
  }
  /* beside the print, a dab of the spores' own colour */
  function drawSwatch(c, x, y, K) {
    c.fillStyle = 'rgba(255,252,240,0.9)'; ell(c, x, y, 70, 54);
    c.fillStyle = '#4a3018'; c.font = '800 14px Nunito, sans-serif';
    c.fillText('Spore colour', x, y - 28);
    c.fillStyle = '#9a9a9a'; ell(c, x, y + 8, 26, 18);
    c.fillStyle = 'rgb(' + K.rgb + ')'; ell(c, x, y + 8, 24, 16);
  }
  function shade(hex, d) {
    var n = parseInt(hex.slice(1), 16), r = Math.max(0, Math.min(255, (n >> 16) + d)), g = Math.max(0, Math.min(255, ((n >> 8) & 255) + d)), b = Math.max(0, Math.min(255, (n & 255) + d));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }
  void SP;
})(window.GG = window.GG || {});
