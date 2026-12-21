/* Guin's Garden - v1.83: The blubber glove.

   Near the house there is a bench with a bucket of icy water and two
   plastic bags: one is a blubber glove, a mitten with a thick layer of fat
   all round it, and the other is just an empty bag. Each day there is an
   animal that swims in icy water, and she says how it keeps warm. Then she
   puts one hand in the blubber glove and the other in the empty bag, dips
   them both into the icy water, and feels the difference.

   Every fact was checked (December 2026):
   - NOAA Office of Education, "How marine mammals stay warm": lard or
     shortening spread about 1 inch thick in two zip bags, taped into a
     mitten, one hand in the mitten in ice water and the other bare; "The
     thick layer of fat provides insulation from cold ocean temperatures";
     blubber also "stores energy that can be broken down to provide the
     animal energy when food is unavailable"; Weddell seals "live in
     Antarctica and can have more than 2 inches of blubber", weigh
     400-600 kg, "up to 240 kg (530 lbs) of pure blubber"; bowhead whales
     "can have 43-50 cm (17-20 inches) of blubber, thicker than any other
     whale's blubber layer".
   - National Park Service, Glacier Bay, "Blubber Glove": one hand in the
     glove and the other in an empty bag, both in icy water at the same
     time, each timed; animals keep warm with blubber, "air trapped in
     fur", "oil on feathers"; sea otters have no blubber, but "a thick
     layer of fur, which traps air".
   - NOAA Fisheries, "Bowhead Whale": "may live to be over 200 years old";
     their skull lets them "break through 8-inch-thick sea ice".
   - U.S. Department of the Interior, "12 Facts About Otters": sea otter fur
     has "between 600,000 to 1,000,000 hair follicles per square inch";
     "Unlike most other marine mammals, otters lack a blubber layer";
     grooming "traps air and heat next to their skin".
   - Missouri Department of Conservation, "Water Off a Duck's Back": oil
     from a gland near the tail "makes water literally roll off their
     backs, keeping them dry, warm, and afloat"; "Down feathers next to the
     skin keep ducks warm".
   - SeaWorld, "Polar Bear Adaptations": "a thick layer of fur, a tough
     hide, and an insulating fat layer (up to 11 cm or 4.5 in. thick)";
     "Polar bears are so well insulated they tend to overheat".
   - National Weather Service, "Cold Water Safety": "Cold water quickly
     removes heat from the body".

   How long each hand stays comfortable on the card is the game's own; the
   real glove can be tried at home, with a grown-up.

   Sparkles: 1 for each day's dip, 1 more when she said how the day's
   animal keeps warm at the first try, and 1 for each of seven questions
   answered (one a day, after the dip). Saved: Save.data.blubber = { dips,
   right, seen (animals met), day (the last day dipped), aDay, aId, aTry
   (the day's animal and her first answer), q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the ice race (525 garden frames) */
  var WAIT = 555;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DIP = 1, PAY_ANIMAL = 1, PAY_Q = 1;
  /* real seconds: the bare hand wants out after BARE, and the dip ends at LONG */
  var BARE = 3, LONG = 10;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* the ways of keeping warm, and the animal of the day (one each day, in turn) */
  var WAYS = [
    { id: 'blubber', name: 'A thick layer of blubber' },
    { id: 'fur', name: 'Thick fur that traps air' },
    { id: 'feathers', name: 'Oily, waterproof feathers' },
    { id: 'both', name: 'Thick fur and a layer of fat' }
  ];
  var ANIMALS = [
    { id: 'seal', name: 'a Weddell seal', way: 'blubber',
      says: 'A Weddell seal lives in the icy sea round Antarctica. Under its skin there can be more than 5 centimetres of blubber: a big seal can carry up to 240 kilograms of it.' },
    { id: 'otter', name: 'a sea otter', way: 'fur',
      says: 'A sea otter has no blubber at all. Its fur is amazingly thick, with up to a million hair roots in every square inch of skin, and it spends much of the day grooming it to keep air and heat next to its skin.' },
    { id: 'whale', name: 'a bowhead whale', way: 'blubber',
      says: 'A bowhead whale swims in the Arctic, under the sea ice. Its blubber is thicker than any other whale\u2019s: 43 to 50 centimetres, as thick as one and a half school rulers are long.' },
    { id: 'duck', name: 'a duck', way: 'feathers',
      says: 'A duck spreads oil from a gland near its tail over its feathers, so the water rolls straight off, and soft down feathers next to its skin keep it warm.' },
    { id: 'bear', name: 'a polar bear', way: 'both',
      says: 'A polar bear has thick fur, a tough hide and a layer of fat up to 11 centimetres thick. It is so well wrapped up that it can get too hot!' }
  ];

  /* one question after each day's dip */
  var QS = [
    { id: 'why', q: 'Why did your hand in the blubber glove stay warm?',
      opts: ['The fat kept your hand\u2019s heat in', 'Fat is warm all by itself, like a hot water bottle', 'The ice could not reach it'], right: 0,
      why: 'Fat insulates: it slows down the heat leaving your hand, just as blubber keeps a seal\u2019s heat in and the cold of the sea out.' },
    { id: 'store', q: 'What else is blubber good for, besides keeping warm?',
      opts: ['A store of energy for when food is hard to find', 'Helping it breathe under water like a fish does', 'Seeing in the dark'], right: 0,
      why: 'Blubber is a store of energy too: when food is hard to find, the animal can use it up.' },
    { id: 'bowhead', q: 'Which whale has the thickest blubber of any whale?',
      opts: ['The bowhead whale', 'The humpback whale', 'The blue whale'], right: 0,
      why: 'The bowhead whale of the Arctic, with blubber 43 to 50 centimetres thick. Bowheads may live to be over 200 years old.' },
    { id: 'otter', q: 'Sea otters have no blubber. How do they keep warm?',
      opts: ['Very thick fur that traps air', 'They never go in the water, they stay on land', 'They sit on icebergs all day'], right: 0,
      why: 'Their fur is so thick that it traps air and heat next to their skin, and they spend much of the day grooming it.' },
    { id: 'duck', q: 'How does a duck keep its feathers waterproof?',
      opts: ['It spreads oil on them from a gland near its tail', 'It shakes them dry every minute', 'It stays out of the rain'], right: 0,
      why: 'The oil makes the water roll off its back, keeping it dry, warm and afloat.' },
    { id: 'bear', q: 'Polar bears are wrapped up so well. What can happen to them?',
      opts: ['They can get too hot', 'They can never get cold', 'They lose their fur in winter'], right: 0,
      why: 'Polar bears are so well insulated that they tend to overheat, so they let heat out where their fur is thin.' },
    { id: 'water', q: 'What does cold water do to a body with no blubber, fur or feathers to protect it?',
      opts: ['Takes its heat away quickly', 'Warms it up', 'Nothing at all'], right: 0,
      why: 'Cold water quickly takes the heat from a body. That is why you should never go into icy water, and why swimming animals need blubber, fur or feathers.' }
  ];

  GG.BLUBBER_FACTS = [
    'Blubber is a thick layer of fat under the skin of whales and seals. It keeps the cold of the sea out and the animal\u2019s heat in.',
    'Blubber is also a store of energy: when food is hard to find, the animal can use it up.',
    'Weddell seals live round Antarctica and can have more than 5 centimetres (2 inches) of blubber. A big one weighs 400 to 600 kilograms, and up to 240 kilograms of that can be blubber.',
    'The bowhead whale of the Arctic has the thickest blubber of any whale: 43 to 50 centimetres. Bowheads may live to be over 200 years old, and can break through sea ice 20 centimetres thick.',
    'Sea otters have no blubber. Their fur has up to a million hair roots in every square inch of skin, and grooming it keeps air and heat next to their skin.',
    'Ducks spread oil from a gland near the tail over their feathers, so water rolls off their backs, and soft down feathers next to the skin keep them warm.',
    'Polar bears have thick fur, a tough hide and a layer of fat up to 11 centimetres thick. They are so well insulated that they tend to overheat.',
    'Cold water quickly takes the heat from a body. Never go into icy water: leave it to the seals!',
    'Make a blubber glove at home, with a grown-up: spread vegetable shortening about 2.5 centimetres thick in two zip bags, tape them together into a mitten, and dip it into a bowl of iced water beside an empty bag, one hand in each.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function wayOf(id) { for (var i = 0; i < WAYS.length; i++) if (WAYS[i].id === id) return WAYS[i]; return null; }
  function animalOf(id) { for (var i = 0; i < ANIMALS.length; i++) if (ANIMALS[i].id === id) return ANIMALS[i]; return null; }

  /* ------------------------------------------------------------------ */
  var BG = GG.Blubber = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, blubber: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    WAYS: WAYS, ANIMALS: ANIMALS, QS: QS, BARE: BARE, LONG: LONG,
    data: function () {
      var d = GG.Save.data;
      if (!d.blubber || typeof d.blubber !== 'object') d.blubber = {};
      var s = d.blubber;
      if (!s.seen || typeof s.seen !== 'object') s.seen = {};
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.dips >= 0)) s.dips = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (s.aId && !animalOf(s.aId)) { s.aId = null; s.aDay = null; s.aTry = null; }
      return s;
    },
    peek: function () { var s = GG.Save.data.blubber; return s && typeof s === 'object' ? s : null; },
    /* the day's animal: the next one in turn, kept for the whole day */
    animal: function () {
      var D = this.data();
      if (D.aDay === day() && animalOf(D.aId)) return animalOf(D.aId);
      return ANIMALS[(D.dips | 0) % ANIMALS.length];
    },
    dippedToday: function () { var D = this.peek(); return !!(D && D.day === day()); },
    canStart: function () { return !this.dippedToday(); },
    busy: function () { return this.canStart(); },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(17);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(17); return this._spot; }
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i, others = [];
      /* a small bench: it keeps half as far from the others as they keep
         from each other, as the ice race does */
      var add = function (o, r) { if (o) others.push([o.x, o.y, r * FAR]); };
      add(GG.SnowDepth && GG.SnowDepth.where ? GG.SnowDepth.where() : null, 320);
      add(GG.Shadow && GG.Shadow.where ? GG.Shadow.where() : null, 320);
      /* the seed tower is tall, and the bench would hide behind it: a little more room there */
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
        if (!GG.propsClear(bins, x, y, SPOTP, UNDER, LOWOK, 26, 16, 14, 40, 56, 80, un, TALL)) continue;
        if (W.isWater(x, y) || W.isWater(x, y + 30) || W.blocked(x, y, 16) || W.blocked(x, y + 30, 12)) continue;
        var E = W.pond, wet = false;
        if (E) { var ex = (x - E.cx) / (E.rx + 160), ey = (y + 30 - E.cy) / (E.ry + 160); if (ex * ex + ey * ey < 1) continue; }
        for (i = 0; i < 12 && !wet; i++) { var a2 = i * TAU / 12; if (W.isWater(x + Math.cos(a2) * 110, y + 30 + Math.sin(a2) * 80)) wet = true; }
        if (wet) continue;
        found = { x: x, y: y }; under = un;
      }
      this._spotProps = W.props; this._spotKey = key;
      this._spot = found || { x: H.x - 900, y: H.y + 640 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(17);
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
    labelOf: function () { return ['GLOVE', 'blubber']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the blubber glove' : 'Tap to look at the blubber glove';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.dips)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Near the house there is a bucket of icy water and a blubber glove. How do seals and whales keep warm in the icy sea?', 6000);
    },
    /* the next question she can answer, if any */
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
    /* a little bench with a bucket of icy water and the glove beside it, painted once */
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
        /* the bucket, with ice in it */
        c.fillStyle = '#8a9aa6';
        c.beginPath(); c.moveTo(-16, -27); c.lineTo(2, -27); c.lineTo(0, -14); c.lineTo(-14, -14); c.closePath(); c.fill();
        c.fillStyle = '#6fb0d8'; ell(c, -7, -27, 9, 2.2);
        c.fillStyle = 'rgba(235,248,255,0.95)'; c.fillRect(-11, -28.4, 3, 2.4); c.fillRect(-5, -28, 3, 2.2);
        c.strokeStyle = '#6b7882'; c.lineWidth = 0.8; c.beginPath(); c.arc(-7, -27, 9, Math.PI, TAU); c.stroke();
        /* the glove: a bag with a thick layer of fat */
        c.fillStyle = 'rgba(230,238,244,0.9)'; c.fillRect(6, -24, 12, 10);
        c.fillStyle = '#f3e6b6'; c.fillRect(7, -23, 10, 8);
        c.fillStyle = 'rgba(230,238,244,0.95)'; c.fillRect(9.5, -21, 5, 4);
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
      var D = this.data();
      this.open_ = true;
      this.fit();
      this.v = { stage: 'animal', A: this.animal(), wrong: {}, t0: 0, said: null, asked: null, qwrong: {} };
      if (this.dippedToday()) this.v.stage = 'done';
      else if (D.aDay === day() && D.aTry && D.seen[this.v.A.id] === day()) this.v.stage = 'dip';
      this.render();
      GG.UI.open('screen-blubber');
      var body = document.querySelector('#screen-blubber .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('bg-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('bg-stage');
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
    /* real seconds since both hands went in */
    elapsed: function () { var v = this.v; return v && v.t0 ? (Date.now() - v.t0) / 1000 : 0; },
    tick: function () {
      var v = this.v;
      if (v && v.stage === 'dipping' && this.elapsed() >= LONG) this.finish();
    },
    /* how warm each hand feels, 1 cosy to 0 too cold: the bare one quickly, the gloved one hardly at all */
    warmth: function (glove) {
      var v = this.v;
      if (!v || (v.stage !== 'dipping' && v.stage !== 'done')) return 1;
      var e = v.stage === 'done' ? LONG : this.elapsed();
      return glove ? 1 - 0.18 * clamp01(e / LONG) : 1 - clamp01(e / BARE);
    },

    /* ---------- what she does ---------- */
    /* how does the day's animal keep warm? */
    pick: function (wayId) {
      var v = this.v;
      if (!v || v.stage !== 'animal' || !wayOf(wayId) || v.wrong[wayId]) return;
      var D = this.data(), A = v.A, first = D.aDay !== day() || !D.aTry;
      if (first) { D.aDay = day(); D.aId = A.id; D.aTry = wayId; }
      var pay = 0;
      if (wayId !== A.way) {
        v.wrong[wayId] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        GG.Save.save();
        this.say('Not quite: have another look. ' + (A.way === 'blubber' ? 'It is a sea mammal with very little fur.' : A.way === 'fur' ? 'It is a sea mammal with no blubber at all.' : A.way === 'feathers' ? 'It is a bird.' : 'It is a big furry animal that swims between the ice floes.'));
        this.renderButtons();
        return;
      }
      if (first) { D.right++; pay = PAY_ANIMAL; GG.Save.data.sparkles += pay; if (GG.Sfx.coin) GG.Sfx.coin(); if (GG.UI.refreshHud) GG.UI.refreshHud(); }
      else if (GG.Sfx.place) GG.Sfx.place();
      D.seen[A.id] = day();
      GG.Save.save();
      v.stage = 'dip';
      v.said = (pay ? 'Yes! \u2726 +' + pay + '. ' : 'Yes. ') + A.says + ' Now feel it for yourself: one hand in the blubber glove, the other in the empty bag.';
      this.render(true);
    },
    dip: function () {
      var v = this.v;
      if (!v || v.stage !== 'dip' || !this.canStart()) return;
      v.stage = 'dipping'; v.t0 = Date.now();
      if (GG.Sfx.splash) GG.Sfx.splash(); else if (GG.Sfx.click) GG.Sfx.click();
      v.said = 'In they go! Which hand feels the cold?';
      this.render(true);
    },
    finish: function () {
      var v = this.v;
      if (!v || v.stage !== 'dipping') return;
      var D = this.data();
      v.stage = 'done';
      if (this.dippedToday()) { this.render(); return; }
      D.dips++; D.day = day();
      GG.Save.data.sparkles += PAY_DIP;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.said = 'Your hand in the empty bag wanted to come out after ' + BARE + ' seconds, but the hand in the blubber glove still felt fine after ' + LONG +
        '. The fat kept its heat in, just as blubber does for a seal. \u2726 +' + PAY_DIP + '.';
      this.render(true);
    },
    answer: function (k) {
      var v = this.v, Q = v && v.asked;
      if (!v || !Q) return;
      var D = this.data();
      if (k !== Q.right) {
        v.qwrong[k] = 1;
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
      v.asked = null; v.qwrong = {};
      this.render(true);
    },
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data();
      /* after the dip, one question a day (if she has not answered them all) */
      if (v.stage === 'done' && D.day === day() && !v.asked) {
        var Q = null, j;
        if (D.qDay === day()) { for (j = 0; j < QS.length; j++) if (QS[j].id === D.qId && !D.q[D.qId]) Q = QS[j]; }
        else { Q = this.question(); if (Q) { D.qDay = day(); D.qId = Q.id; GG.Save.save(); } }
        v.asked = Q;
      }
      if (keepSay && v.said) this.say(v.said);
      else if (v.stage === 'animal') this.say('Today\u2019s animal swims in icy water: ' + v.A.name + '. How does it keep warm?');
      else if (v.stage === 'dip') this.say('One hand in the blubber glove, the other in the empty bag. Then dip them both into the icy water.');
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about keeping warm:' : 'That was today\u2019s dip. Come back tomorrow to meet another animal.');
      this.renderButtons();
      var note = GG.$('bg-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length, an = ANIMALS.filter(function (a) { return D.seen[a.id]; }).length;
        note.textContent = 'Dips: ' + D.dips + '. Animals met: ' + an + ' of ' + ANIMALS.length + '. Said right first time: ' + D.right + '. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('bg-facts');
      if (fl && !fl.children.length) GG.BLUBBER_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var mk = GG.$('bg-make'), gs = GG.$('bg-guess'), pick = GG.$('bg-pick'), acts = GG.$('bg-acts');
      [mk, gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        gs.classList.toggle('hidden', v.stage !== 'animal');
        if (v.stage === 'animal') WAYS.forEach(function (W) {
          var b = add(gs, W.name, v.wrong[W.id] ? 'wrong' : '', function () { self.pick(W.id); });
          b.disabled = !!v.wrong[W.id];
        });
      }
      if (mk) {
        mk.classList.toggle('hidden', v.stage !== 'dip');
        if (v.stage === 'dip') add(mk, 'Dip both hands in', 'primary wide', function () { self.dip(); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('blubber-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.qwrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.qwrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-blubber'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    /* v1.88.1: nothing on the card is moving (no hands in the water, and not the sea animal's card, whose sea moves) */
    still: function () { var s = this.v.stage; return s !== 'dipping' && s !== 'animal'; },
    draw: function () {
      var v = this.v, cv = GG.$('bg-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now();
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      if (v.stage === 'animal') {
        drawSea(c, v.A.id, now);
        /* the animal's name, on a label in the sky */
        var nm = v.A.name.charAt(0).toUpperCase() + v.A.name.slice(1);
        c.font = '800 20px Nunito, sans-serif';
        var tw = c.measureText ? c.measureText(nm).width : nm.length * 10;
        c.fillStyle = 'rgba(255,255,255,0.92)'; roundRect(c, CW / 2 - tw / 2 - 18, 22, tw + 36, 38, 12); c.fill();
        c.fillStyle = '#23415c'; c.fillText(nm, CW / 2, 42);
        return;
      }
      /* the bench and the wall behind */
      c.fillStyle = '#dfe9ee'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#a87c50'; c.fillRect(0, 330, CW, CH - 330);
      c.fillStyle = '#c49a68'; c.fillRect(0, 330, CW, 6);
      /* the bucket of icy water: the water first, then the hands going
         into it, then the front of the bucket over the part under water */
      c.fillStyle = 'rgba(40,50,60,0.18)'; ell(c, 303, 336, 190, 14);
      c.fillStyle = '#5ea6d0'; ell(c, 300, 204, 186, 20);
      c.fillStyle = 'rgba(240,250,255,0.95)';
      [[150, 200], [240, 210], [360, 199], [450, 206], [300, 212]].forEach(function (p, i) { c.save(); c.translate(p[0], p[1]); c.rotate(i * 0.7); c.fillRect(-11, -8, 22, 16); c.restore(); });
      /* the two hands: in the glove on the left, in the empty bag on the right */
      var inW = v.stage === 'dipping', e = this.elapsed(), bareOut = v.stage === 'dipping' && e >= BARE;
      drawArm(c, 190, inW ? 150 : 40, true, 0);
      drawArm(c, 410, inW && !bareOut ? 150 : 40, false, inW && e >= BARE * 0.6 && e < BARE ? Math.sin(now / 30) * 3 : 0);
      c.fillStyle = '#8f9ea9';
      c.beginPath(); c.moveTo(110, 206); c.lineTo(490, 206); c.lineTo(462, 334); c.lineTo(138, 334); c.closePath(); c.fill();
      c.fillStyle = 'rgba(94,166,208,0.35)'; c.fillRect(116, 206, 368, 8);
      c.fillStyle = '#a9b7c1'; c.fillRect(104, 200, 392, 9);
      /* labels and how warm each hand feels */
      c.font = '800 15px Nunito, sans-serif'; c.fillStyle = '#2f3a44';
      c.fillText('Blubber glove', 190, 362); c.fillText('Empty bag', 410, 362);
      drawWarm(c, 60, this.warmth(true));
      drawWarm(c, 540, this.warmth(false));
      if (bareOut && v.stage === 'dipping') { c.font = '800 22px Nunito, sans-serif'; c.fillStyle = '#2f6fb0'; c.fillText('Brrr!', 470, 60); }
      if (inW || v.stage === 'done') {
        var secs = v.stage === 'done' ? LONG : Math.min(LONG, Math.floor(e));
        c.fillStyle = 'rgba(255,255,255,0.92)'; roundRect(c, 250, 16, 100, 32, 10); c.fill();
        c.fillStyle = '#2f3a44'; c.font = '800 18px Nunito, sans-serif'; c.fillText(secs + ' s', 300, 33);
      }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-blubber"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  /* how far it keeps from the others, as a part of their usual distance */
  var FAR = 0.5;

  function roundRect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  /* an arm coming down from the top, its hand in a bag (with a thick layer of fat, for the glove); bot is where the bag ends */
  function drawArm(c, x, top, glove, shake) {
    x += shake;
    var bot = top + 150;
    c.fillStyle = '#f2c9a5'; c.fillRect(x - 20, 0, 40, top + 30);
    c.fillStyle = '#7fb0d8'; c.fillRect(x - 24, 0, 48, Math.max(0, top - 30));
    /* the bag */
    c.fillStyle = 'rgba(235,242,248,0.85)'; roundRect(c, x - 50, top + 10, 100, bot - top, 14); c.fill();
    if (glove) { c.fillStyle = '#f3e6b6'; roundRect(c, x - 44, top + 16, 88, bot - top - 12, 12); c.fill(); c.fillStyle = 'rgba(255,255,255,0.35)'; for (var i = 0; i < 9; i++) ell(c, x - 34 + (i % 3) * 34, top + 40 + Math.floor(i / 3) * 34, 6, 3); }
    /* the hand inside */
    c.fillStyle = glove ? 'rgba(242,201,165,0.95)' : '#f2c9a5';
    roundRect(c, x - 20, top + 28, 40, 66, 16); c.fill();
    c.strokeStyle = 'rgba(150,170,185,0.9)'; c.lineWidth = 3; roundRect(c, x - 50, top + 10, 100, bot - top, 14); c.stroke();
  }
  /* a thermometer: red and full while it is cosy, blue as it gets cold */
  function drawWarm(c, x, w) {
    c.fillStyle = 'rgba(255,255,255,0.9)'; roundRect(c, x - 14, 80, 28, 170, 14); c.fill();
    var h = 150 * w, col = w > 0.6 ? '#e0533d' : (w > 0.3 ? '#e8a33a' : '#4a8fd0');
    c.fillStyle = col; roundRect(c, x - 7, 240 - h, 14, h + 4, 7); c.fill();
    ell(c, x, 252, 14, 14);
    c.strokeStyle = 'rgba(90,100,110,0.8)'; c.lineWidth = 2; roundRect(c, x - 14, 80, 28, 170, 14); c.stroke();
  }
  /* the icy sea, with the day's animal */
  function drawSea(c, id, now) {
    var g = c.createLinearGradient(0, 0, 0, CH);
    g.addColorStop(0, '#cfe6f5'); g.addColorStop(0.45, '#e9f4fb'); g.addColorStop(0.46, '#3c79a6'); g.addColorStop(1, '#1d4a70');
    c.fillStyle = g; c.fillRect(0, 0, CW, CH);
    /* floes */
    c.fillStyle = '#f4fbff';
    [[90, 230, 70, 14], [480, 250, 90, 16], [300, 330, 150, 24]].forEach(function (f) { ell(c, f[0], f[1], f[2], f[3]); });
    c.fillStyle = 'rgba(160,200,225,0.6)';
    [[90, 236, 66, 6], [480, 257, 86, 7], [300, 340, 146, 9]].forEach(function (f) { ell(c, f[0], f[1], f[2], f[3]); });
    var bob = Math.sin(now / 500) * 3;
    if (id === 'seal') {
      c.fillStyle = '#6d6f78'; ell(c, 300, 300, 110, 26); ell(c, 205, 286, 34, 26);
      c.fillStyle = '#8a8d96'; ell(c, 300, 310, 90, 12);
      c.fillStyle = '#5a5c64'; ell(c, 400, 300, 22, 10, -0.5); ell(c, 280, 320, 20, 7, 0.4);
      c.fillStyle = '#1e2026'; ell(c, 192, 280, 4, 4); ell(c, 210, 279, 4, 4); ell(c, 200, 292, 5, 3);
    } else if (id === 'otter') {
      var y = 270 + bob;
      c.fillStyle = '#6b4a32'; ell(c, 300, y, 92, 24);
      c.fillStyle = '#c9b49a'; ell(c, 215, y - 14, 30, 26); ell(c, 300, y - 6, 60, 12);
      c.fillStyle = '#6b4a32'; ell(c, 270, y - 18, 10, 7); ell(c, 330, y - 18, 10, 7); ell(c, 392, y - 4, 16, 8);
      c.fillStyle = '#1e1a16'; ell(c, 205, y - 20, 3.5, 3.5); ell(c, 224, y - 20, 3.5, 3.5); ell(c, 214, y - 8, 5, 3.5);
      c.strokeStyle = 'rgba(60,40,30,0.8)'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(196, y - 6); c.lineTo(178, y - 10); c.moveTo(196, y - 3); c.lineTo(178, y - 1); c.moveTo(232, y - 6); c.lineTo(250, y - 10); c.moveTo(232, y - 3); c.lineTo(250, y - 1); c.stroke();
    } else if (id === 'whale') {
      c.fillStyle = '#22262e'; c.beginPath(); c.ellipse(300, 250 + bob, 190, 56, 0, Math.PI, TAU); c.fill();
      c.fillStyle = '#e8ecef'; c.beginPath(); c.ellipse(160, 250 + bob, 46, 22, 0, Math.PI * 0.95, TAU * 0.99); c.fill();
      c.fillStyle = '#22262e'; ell(c, 230, 214 + bob, 3, 3);
      /* its blow, in two plumes, from the blowholes on top of its head */
      c.fillStyle = 'rgba(255,255,255,0.6)';
      for (var k = 0; k < 7; k++) { var u = k / 6; ell(c, 262 - u * 26, 186 - u * 70 + bob, 6 + u * 8, 6 + u * 7); ell(c, 278 + u * 26, 186 - u * 70 + bob, 6 + u * 8, 6 + u * 7); }
    } else if (id === 'duck') {
      var dy = 262 + bob;
      c.fillStyle = '#8b6a4a'; ell(c, 300, dy, 70, 26);
      c.fillStyle = '#6d5238'; ell(c, 312, dy - 4, 44, 14, -0.1);
      c.fillStyle = '#2f6b3c'; ell(c, 238, dy - 34, 22, 20);
      c.fillStyle = '#f0f0e8'; c.fillRect(226, dy - 16, 26, 4);
      c.fillStyle = '#e0a020'; ell(c, 212, dy - 30, 14, 6);
      c.fillStyle = '#16181a'; ell(c, 236, dy - 38, 3, 3);
      c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, 300, dy + 22, 90, 5);
    } else {
      c.fillStyle = '#f2ecd8'; ell(c, 320, 290, 100, 44); ell(c, 215, 262, 40, 32);
      c.fillStyle = '#e6dcc0'; ell(c, 250, 326, 18, 20); ell(c, 380, 326, 18, 20);
      c.fillStyle = '#f2ecd8'; ell(c, 198, 236, 9, 9); ell(c, 230, 234, 9, 9);
      c.fillStyle = '#1b1b1f'; ell(c, 180, 268, 7, 5); ell(c, 200, 254, 3, 3); ell(c, 220, 254, 3, 3);
    }
  }
  void BG;
})(window.GG = window.GG || {});
