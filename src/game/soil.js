/* Guin's Garden - v1.81: The soil jar.

   Near the house there is a potting table with a tall glass jar, a jug of
   water and three buckets of soil: from the vegetable bed, from the beach
   and from the stream bank. She spoons one into the jar, adds water, shakes
   it into an even mud and sets it down. The sand drops at once, the silt
   settles over two hours, and the clay takes until the next day. Then she
   measures the layers against the ruler and finds out what that soil is
   made of.

   Every fact was checked (December 2026):
   - Clemson Cooperative Extension, Home & Garden Information Center, HGIC
     1656, "Soil Texture Analysis: The Jar Test" (Andrew Jeffers, revised
     Dec 2023): a straight-edged, clear jar a third full of soil, the rest
     clean water; shake until a uniform slurry; mark the sand after one
     minute, the silt after 2 hours, the clay after 48 hours; each layer's
     height divided by the total height, times 100; the ideal texture is a
     loam, a balanced mix of the three.
   - Washington State University Extension, "Evaluating Your Soil Texture":
     sand "will settle at the bottom in a minute or two"; silt "after about
     an hour"; clay "can take from several hours or days"; texture "falls in
     one of 12 specific texture categories"; a floating layer of organic
     matter "benefits your soil".
   - Colorado State University Extension, GardenNotes #214, "Estimating Soil
     Texture: Sandy, Loamy, or Clayey": clay less than 0.002 mm, silt 0.002
     to 0.05 mm, sand 0.05 to 2.0 mm; sand "feels gritty", silt "has a
     smooth or floury texture", clay "feels sticky"; shake hard; sand after
     1 minute, silt after 2 hours, clay when the water clears, "typically
     1 to 3 days; some soils may take weeks".
   - Oregon State University Extension, "Sand, silt or clay? Texture says a
     lot about soil" (James Cassidy): clay "can be slow to drain", but "it's
     also where soil nutrients are stored"; "Sand and silt don't store
     nutrients"; loam "holds enough water for plants but drains well enough
     for roots to breathe".
   - United States Botanic Garden, "Soil Texture" science page: "If a large
     clay particle were the size of a pea, then a silt particle would be as
     big as a ping pong ball or bigger", "a grain of sand would be the size
     of a basketball or bigger"; water "drains quickly" through sandy soils,
     which must be watered and fertilised often; "Water drains very slowly
     through clay soil", which "remains saturated after a heavy rain".

   In the game the silt settles in two hours of the garden clock (a minute
   of play), and the clay by the same time the next day; real clay can take
   longer, as the facts say. The three buckets' mixes are the game's own.

   Sparkles: 1 for each jar measured, 1 more when she said beforehand which
   layer would be thickest, and 1 for each of seven questions answered (one
   a day, after measuring). Saved: Save.data.soiljar = { jars (measured),
   started, startDay, right, places (measured), jar (one settling), last
   (the last measured), q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the spore print table (465 garden frames) */
  var WAIT = 495;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_JAR = 1, PAY_GUESS = 1, PAY_Q = 1, SILT = 120, CLAY = 1440, SHAKES = 6, MARKS = 20;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* the three buckets, one jar each in turn; mix is sand, silt, clay */
  var PLACES = [
    { id: 'bed', name: 'the vegetable bed by your house', short: 'garden bed', mix: [45, 35, 20], soil: '#5e4330',
      says: 'A good mix of all three. Gardeners call a soil like this loam: it holds enough water for plants but drains well enough for roots to breathe.' },
    { id: 'beach', name: 'the beach', short: 'beach', mix: [90, 5, 5], soil: '#d8bf8c',
      says: 'Almost all sand: a sandy soil. Water runs straight through the spaces between the grains, so plants growing in it need watering and feeding often.' },
    { id: 'bank', name: 'the stream bank', short: 'stream bank', mix: [15, 35, 50], soil: '#7c5d4b',
      says: 'Half of it is clay: a clay soil. It is sticky when wet and drains very slowly, so it stays soggy after heavy rain. But clay is where soil keeps its nutrients.' }
  ];
  var LAYERS = [['sand', 'Sand', '#d6bb84'], ['silt', 'Silt', '#9d8668'], ['clay', 'Clay', '#86604c']];
  /* one question after each jar measured; one waits until she has measured the garden bed */
  var QS = [
    { id: 'first', need: '', q: 'Which part of the soil settles to the bottom of the jar first?',
      opts: ['Sand', 'Silt', 'Clay'], right: 0,
      why: 'Sand grains are the biggest and heaviest, so they settle first, in about a minute.' },
    { id: 'feel', need: '', q: 'You rub wet soil between your fingers and it feels gritty. What does it have a lot of?',
      opts: ['Sand', 'Clay', 'Silt'], right: 0,
      why: 'Sand feels gritty, silt feels smooth like flour, and clay feels sticky.' },
    { id: 'size', need: '', q: 'If a grain of clay were the size of a pea, how big would a grain of sand be?',
      opts: ['A basketball or bigger', 'A marble', 'A grain of rice'], right: 0,
      why: 'Sand grains are huge next to clay: if clay were a pea, silt would be a ping pong ball and sand a basketball or bigger.' },
    { id: 'drain', need: '', q: 'After heavy rain, which soil stays soggy the longest?',
      opts: ['Clay soil', 'Sandy soil', 'They dry the same'], right: 0,
      why: 'Water drains very slowly through clay, but quickly through sand, which has lots of air spaces.' },
    { id: 'loam', need: 'bed', q: 'What do gardeners call a soil with a good balance of sand, silt and clay?',
      opts: ['Loam', 'Gravel', 'Peat'], right: 0,
      why: 'Loam holds enough water for plants but drains well enough for roots to breathe.' },
    { id: 'food', need: '', q: 'Which part of the soil stores the nutrients that plants feed on?',
      opts: ['Clay', 'Sand', 'Silt'], right: 0,
      why: 'Clay is where soil stores its nutrients. Sand and silt are just tiny bits of rock, and do not store them.' },
    { id: 'float', need: '', q: 'What are the bits floating on top of the water in the jar?',
      opts: ['Organic matter', 'Sand', 'Ice'], right: 0,
      why: 'Floating bits are organic matter, and organic matter is good for soil.' }
  ];

  GG.SOIL_FACTS = [
    'Soil is made of tiny bits of rock in three sizes. Sand is the biggest, up to 2 millimetres across, and you can see its grains. Silt is smaller, and clay is smallest of all: less than 0.002 millimetres.',
    'If a grain of clay were the size of a pea, a grain of silt would be as big as a ping pong ball, and a grain of sand as big as a basketball or bigger.',
    'Rub wet soil between your fingers: sand feels gritty, silt feels smooth like flour, and clay feels sticky.',
    'The jar test: fill a clear, straight-sided jar about a third full of soil, fill it nearly to the top with water, put the lid on and shake hard until it is all one even mud. Then set it down and leave it still.',
    'Sand settles first, in about a minute. Silt takes about two hours. Clay is so fine that it can take a day or more, sometimes weeks, before the water is clear.',
    'Measure each layer and divide by the height of all three to find how much of each there is. Soil scientists sort soils into 12 groups by how much sand, silt and clay they have.',
    'Anything floating on top of the water is organic matter, which is good for the soil.',
    'Water runs quickly through sandy soil, with its big air spaces, so sandy soil needs watering and feeding often. Water drains very slowly through clay, which stays soggy after heavy rain, but clay is where soil stores its nutrients.',
    'Gardeners love loam, a balance of sand, silt and clay: it holds enough water for plants but drains well enough for roots to breathe.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function mins() { return GG.Time ? Math.floor(GG.Time.minutes) : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function clock(m) {
    m = ((m % 1440) + 1440) % 1440;
    var h = Math.floor(m / 60), mm = m % 60, hh = h % 12 || 12;
    return hh + ':' + (mm < 10 ? '0' : '') + mm + (h < 12 ? 'am' : 'pm');
  }
  function placeOf(id) { for (var i = 0; i < PLACES.length; i++) if (PLACES[i].id === id) return PLACES[i]; return null; }

  /* on the card: the jar on the left with a ruler beside it, the bench on the right */
  var JX = 40, JW = 150, JTOP = 52, JBOT = 352, SOILH = 120, MARK = SOILH / MARKS, RX = JX + JW + 14, BX0 = 420;

  /* ------------------------------------------------------------------ */
  var SJ = GG.Soil = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, soiljar: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    PLACES: PLACES, QS: QS, SILT: SILT, CLAY: CLAY, SHAKES: SHAKES,
    data: function () {
      var d = GG.Save.data;
      if (!d.soiljar || typeof d.soiljar !== 'object') d.soiljar = {};
      var s = d.soiljar;
      if (!s.places || typeof s.places !== 'object') s.places = {};
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.jars >= 0)) s.jars = 0;
      if (!(s.started >= 0)) s.started = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (s.jar && (typeof s.jar !== 'object' || !placeOf(s.jar.place))) s.jar = null;
      if (s.last && (typeof s.last !== 'object' || !placeOf(s.last.place))) s.last = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.soiljar; return s && typeof s === 'object' ? s : null; },
    /* the jar settling, if any */
    jar: function () { var D = this.peek(); return D && D.jar && typeof D.jar === 'object' && placeOf(D.jar.place) ? D.jar : null; },
    /* game minutes since the jar was set down */
    since: function (J) {
      if (!J) return 0;
      var e = (day() - (J.day | 0)) * 1440 + (mins() - (J.min | 0));
      return e < 0 ? CLAY : e;
    },
    ready: function () { var J = this.jar(); return !!J && this.since(J) >= CLAY; },
    canStart: function () { var D = this.peek(); return !this.jar() && !(D && D.startDay === day()); },
    busy: function () { return this.ready() || this.canStart(); },
    /* the bucket for the next jar, the three in turn */
    nextPlace: function () { var D = this.peek(), n = D ? D.started | 0 : 0; return PLACES[((n % 3) + 3) % 3]; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(15);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(15); return this._spot; }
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
      this._spot = found || { x: H.x - 860, y: H.y + 420 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(15);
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
    labelOf: function () { return ['SOIL', 'jar test']; },
    promptOf: function () {
      if (this.ready()) return 'Tap to measure the layers in your soil jar';
      if (this.jar()) return 'Tap to look at your soil jar';
      return this.canStart() ? 'Tap to test a bucket of soil' : 'Tap to look at the soil jar';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.jars || D.jar)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Near the house there is a potting table with a glass jar and three buckets of soil. What is soil made of?', 6000);
    },

    /* ---------- the settling ---------- */
    /* how far each layer has settled (0 to 1), e game minutes after the jar was set down */
    /* (sand drops within a minute, so it is down as soon as the jar is set) */
    settled: function (e) { return [1, clamp01(e / SILT), clamp01(e / CLAY)]; },
    /* the layers measured against the ruler, in marks (each one 5 in a hundred) */
    marks: function (P) { return P.mix.map(function (m) { return Math.round(m * MARKS / 100); }); },
    thickest: function (P) { var m = P.mix, k = 0; for (var i = 1; i < 3; i++) if (m[i] > m[k]) k = i; return LAYERS[k][0]; },
    /* the next question she can answer, if any */
    question: function () {
      var D = this.data();
      for (var i = 0; i < QS.length; i++) if (!D.q[QS[i].id] && (!QS[i].need || D.places[QS[i].need])) return QS[i];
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
    /* a potting table with a jar of settled soil and three buckets, painted once */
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
        /* the jar, with its three layers and water above */
        c.fillStyle = 'rgba(200,225,235,0.7)'; c.fillRect(-15, -31, 9, 15);
        c.fillStyle = '#d6bb84'; c.fillRect(-14.5, -20, 8, 3.6);
        c.fillStyle = '#9d8668'; c.fillRect(-14.5, -22.4, 8, 2.4);
        c.fillStyle = '#86604c'; c.fillRect(-14.5, -24, 8, 1.6);
        c.fillStyle = '#6c7a86'; c.fillRect(-15.5, -32.5, 10, 2);
        /* three buckets */
        [['#5e4330', -1], ['#d8bf8c', 7], ['#7c5d4b', 15]].forEach(function (b) {
          c.fillStyle = '#8a9aa6'; c.fillRect(b[1] - 3, -21, 6, 5);
          c.fillStyle = b[0]; ell(c, b[1], -21, 3, 1.2);
        });
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 26, y - 44, 52, 48);
      if (this.busy()) {
        var t = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x, sy = y - 38;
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
      var J = this.jar();
      this.v = { stage: 'fill', soil: false, water: false, shakes: 0, shakeT: 0, set0: 0, said: null, asked: null, wrong: {}, place: this.nextPlace() };
      if (J) { this.v.stage = 'settle'; this.v.place = placeOf(J.place); }
      /* a jar measured today shows again (with the day's question, if she
         has not answered it yet) before the next bucket */
      else if ((D.day === day() && D.last) || !this.canStart()) { this.v.stage = 'done'; this.v.place = D.last ? placeOf(D.last.place) : this.nextPlace(); }
      this.render();
      GG.UI.open('screen-soil');
      var body = document.querySelector('#screen-soil .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('sj-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('sj-stage');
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
    spoon: function () {
      var v = this.v;
      if (!v || v.stage !== 'fill' || v.soil) return;
      v.soil = true;
      if (GG.Sfx.place) GG.Sfx.place();
      v.said = 'The jar is a third full of soil from ' + v.place.name + '. Now fill it nearly to the top with water.';
      this.render(true);
    },
    water: function () {
      var v = this.v;
      if (!v || v.stage !== 'fill' || !v.soil || v.water) return;
      v.water = true;
      if (GG.Sfx.splash) GG.Sfx.splash(); else if (GG.Sfx.click) GG.Sfx.click();
      v.stage = 'shake';
      v.said = 'Lid on! Now shake it hard until it is all one even mud.';
      this.render(true);
    },
    shake: function () {
      var v = this.v;
      if (!v || v.stage !== 'shake' || v.shakes >= SHAKES) return;
      v.shakes++; v.shakeT = Date.now();
      if (GG.Sfx.click) GG.Sfx.click();
      v.said = v.shakes < SHAKES ? 'Shake ' + v.shakes + '. Keep going until there are no lumps left.'
        : 'It is all one even mud. Before you set it down: which layer do you think will be the thickest?';
      if (v.shakes >= SHAKES) v.stage = 'guess';
      this.render(true);
    },
    guess: function (k) {
      var v = this.v;
      if (!v || v.stage !== 'guess' || !this.canStart()) return;
      var D = this.data();
      D.jar = { place: v.place.id, day: day(), min: mins(), guess: k };
      D.started++; D.startDay = day();
      GG.Save.save();
      v.stage = 'settle'; v.set0 = Date.now();
      if (GG.Sfx.place) GG.Sfx.place();
      v.said = 'Watch: the sand drops to the bottom almost at once. The silt takes about two hours, so come back at ' + clock(mins() + SILT) +
        '. The clay is so fine that it stays in the water much longer: it will be clear by this time tomorrow.';
      this.render(true);
    },
    /* the next day: measure each layer against the ruler */
    measure: function () {
      var v = this.v, J = this.jar();
      if (!v || !J || !this.ready()) return;
      var D = this.data(), P = placeOf(J.place), right = J.guess === this.thickest(P), pay = PAY_JAR + (right ? PAY_GUESS : 0);
      D.jar = null;
      D.jars++; D.day = day();
      D.places[P.id] = 1;
      if (right) D.right++;
      D.last = { place: P.id, guess: J.guess };
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done'; v.place = P;
      var M = this.marks(P);
      v.said = 'Sand ' + M[0] + ' marks, silt ' + M[1] + ', clay ' + M[2] + ', out of ' + MARKS + ': that is ' + P.mix[0] + ' parts in a hundred sand, ' +
        P.mix[1] + ' silt and ' + P.mix[2] + ' clay. ' + P.says + ' ' +
        (right ? 'You said the ' + J.guess + ' would be thickest: just right! \u2726 +' + pay + '.' : 'You said the ' + J.guess + '; now you know! \u2726 +' + pay + '.');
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
    /* after measuring, the next bucket can go in the same day */
    next: function () {
      var v = this.v;
      if (!v || v.stage !== 'done' || !this.canStart()) return;
      this.v = { stage: 'fill', soil: false, water: false, shakes: 0, shakeT: 0, set0: 0, said: null, asked: null, wrong: {}, place: this.nextPlace() };
      this.render();
    },
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data(), J = this.jar();
      /* after measuring, one question a day (if she has not answered them all) */
      if (v.stage === 'done' && D.day === day() && !v.asked) {
        var Q = null, j;
        if (D.qDay === day()) { for (j = 0; j < QS.length; j++) if (QS[j].id === D.qId && !D.q[D.qId]) Q = QS[j]; }
        else { Q = this.question(); if (Q) { D.qDay = day(); D.qId = Q.id; GG.Save.save(); } }
        v.asked = Q;
      }
      if (keepSay && v.said) this.say(v.said);
      else if (v.stage === 'settle' && J) {
        var e = this.since(J);
        this.say(e >= CLAY ? 'The water has cleared: every layer has settled. Measure them against the ruler.'
          : e >= SILT ? 'The sand and the silt have settled. The water is still cloudy with clay: it will be clear at ' + clock((J.min | 0) + CLAY) + ' tomorrow.'
          : 'The sand dropped to the bottom in a minute. The silt is still settling: come back at ' + clock((J.min | 0) + SILT) + '. The clay will take until this time tomorrow.');
      }
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about soil:' : (this.canStart() ? 'Measured! You can test the next bucket now.' : 'Your next jar is settling. Come back tomorrow to measure it.'));
      else if (v.stage === 'fill') this.say((D.jars || D.started ? 'Next: ' : 'Three buckets of soil, and a tall glass jar. ') + 'Today, soil from ' + v.place.name + '. Spoon it in until the jar is a third full, then add water.');
      this.renderButtons();
      var note = GG.$('sj-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length, pn = PLACES.filter(function (p) { return D.places[p.id]; }).length;
        note.textContent = 'Jars measured: ' + D.jars + '. Thickest layer said right: ' + D.right + '. Buckets tested: ' + pn + ' of ' + PLACES.length + '. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('sj-facts');
      if (fl && !fl.children.length) GG.SOIL_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var mk = GG.$('sj-make'), gs = GG.$('sj-guess'), pick = GG.$('sj-pick'), acts = GG.$('sj-acts');
      [mk, gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (mk) {
        mk.classList.toggle('hidden', v.stage !== 'fill' && v.stage !== 'shake');
        if (v.stage === 'fill') {
          add(mk, 'Spoon in the soil', v.soil ? 'on' : 'primary', function () { self.spoon(); }).disabled = v.soil;
          add(mk, 'Pour in the water', v.soil ? 'primary' : '', function () { self.water(); }).disabled = !v.soil;
        } else if (v.stage === 'shake') add(mk, 'Shake!', 'primary wide', function () { self.shake(); });
      }
      if (gs) {
        gs.classList.toggle('hidden', v.stage !== 'guess');
        if (v.stage === 'guess') LAYERS.forEach(function (L) { add(gs, L[1], '', function () { self.guess(L[0]); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('soil-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) {
        if (v.stage === 'settle') {
          var r = this.ready(), J = this.jar();
          var lb = add(acts, r ? 'Measure the layers' : 'Clear at ' + clock(((J && J.min) | 0) + CLAY), r ? 'primary' : '', function () { self.measure(); });
          lb.disabled = !r;
        }
        if (v.stage === 'done' && !Q && this.canStart()) add(acts, 'Test the next bucket', '', function () { self.next(); });
        add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-soil'); self.close(); });
      }
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    /* v1.87.1: nothing on the card is moving (no shake wobbling, no sand dropping) */
    still: function (now) {
      var v = this.v;
      return !(v.shakeT && now - v.shakeT < 650) && !(v.set0 && now - v.set0 < 1800);
    },
    draw: function () {
      var v = this.v, cv = GG.$('sj-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var D = this.data(), J = this.jar(), P = v.place;
      /* the potting table and the wall behind */
      c.fillStyle = '#c9b48e'; c.fillRect(0, 0, CW, CH);
      c.strokeStyle = 'rgba(110,80,50,0.22)'; c.lineWidth = 2;
      for (i = 0; i < 8; i++) { c.beginPath(); c.moveTo(0, 30 + i * 46); c.lineTo(CW, 30 + i * 46); c.stroke(); }
      c.fillStyle = '#a87c50'; c.fillRect(0, JBOT + 2, CW, CH - JBOT - 2);
      c.fillStyle = '#c49a68'; c.fillRect(0, JBOT + 2, CW, 5);
      /* the three buckets on the bench, the one in use lifted */
      for (i = 0; i < PLACES.length; i++) drawBucket(c, BX0 + i * 70, JBOT, PLACES[i], PLACES[i] === P && (v.stage === 'fill'));
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(60,35,15,0.85)';
      /* (v1.144.1) a two-word name on two lines, so the last one is not cut off at the edge */
      for (i = 0; i < PLACES.length; i++) {
        var nm = cap(PLACES[i].short).split(' ');
        if (nm.length > 1) { c.fillText(nm[0], BX0 + i * 70, JBOT + 20, 66); c.fillText(nm.slice(1).join(' '), BX0 + i * 70, JBOT + 37, 66); }
        else c.fillText(nm[0], BX0 + i * 70, JBOT + 28, 66);
      }
      /* the jar: what is in it */
      var wob = v.stage === 'shake' && now - v.shakeT < 350 ? Math.sin((now - v.shakeT) / 30) * 6 * (1 - (now - v.shakeT) / 350) : 0;
      c.save(); c.translate(JX + JW / 2, JBOT); c.rotate(wob * 0.01); c.translate(-(JX + JW / 2), -JBOT);
      var top = JTOP + 26, inner = JX + 8, iw = JW - 16;
      if (v.stage === 'fill') {
        if (v.soil) { c.fillStyle = P.soil; c.fillRect(inner, JBOT - SOILH - 4, iw, SOILH); dots(c, inner, JBOT - SOILH - 4, iw, SOILH, 'rgba(255,240,210,0.25)', 50); }
      } else if (v.stage === 'shake' || v.stage === 'guess') {
        /* all one mud; lumpy until it is shaken enough */
        c.fillStyle = P.soil; c.globalAlpha = 0.9; c.fillRect(inner, top, iw, JBOT - 4 - top); c.globalAlpha = 1;
        if (v.shakes < SHAKES) dots(c, inner, top + (JBOT - top) * 0.55, iw, (JBOT - top) * 0.4, 'rgba(40,25,15,0.45)', 18 - v.shakes * 3);
      } else {
        /* settling, or settled: the layers from the bottom up, and the water above */
        var Pl = v.stage === 'settle' && J ? placeOf(J.place) : P;
        var e = v.stage === 'settle' && J ? this.since(J) : CLAY, f = this.settled(e);
        /* just set down: the sand drops while she watches */
        if (v.set0) f[0] = clamp01((now - v.set0) / 1500);
        var y = JBOT - 4, hs = [];
        for (i = 0; i < 3; i++) {
          var h = Pl.mix[i] / 100 * SOILH * f[i];
          hs.push(h);
          if (h > 0.2) { c.fillStyle = LAYERS[i][2]; c.fillRect(inner, y - h, iw, h); if (i === 0) dots(c, inner, y - h, iw, h, 'rgba(120,95,60,0.45)', Math.round(h * 1.5)); }
          y -= h;
        }
        /* what is still in the water makes it cloudy */
        var left = (Pl.mix[1] * (1 - f[1]) + Pl.mix[2] * (1 - f[2])) / 100, sandLeft = Pl.mix[0] / 100 * (1 - f[0]);
        c.fillStyle = 'rgba(120,92,62,' + Math.min(0.85, 0.06 + left * 1.6 + sandLeft * 2).toFixed(3) + ')';
        c.fillRect(inner, top, iw, y - top);
        /* organic matter floating on top */
        c.fillStyle = '#4a3520';
        for (i = 0; i < 7; i++) ell(c, inner + 12 + i * 19, top + 3 + (i % 2) * 2, 4 - (i % 3), 1.3);
        /* labels and, once measured, the marks */
        if (v.stage === 'done' || (J && e >= CLAY)) {
          var M = this.marks(Pl), yy = JBOT - 4, ly = 1e9;
          c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'left';
          for (i = 0; i < 3; i++) {
            var hh = hs[i];
            /* each name beside its layer, but never on top of the one below */
            ly = Math.min(yy - hh / 2, ly - 20);
            c.strokeStyle = 'rgba(60,35,15,0.7)'; c.lineWidth = 1.5;
            c.beginPath(); c.moveTo(RX + 30, yy); c.lineTo(RX + 44, yy); c.stroke();
            c.fillStyle = 'rgba(60,35,15,0.9)';
            c.fillText(LAYERS[i][1] + (v.stage === 'done' ? ': ' + M[i] + (M[i] === 1 ? ' mark' : ' marks') : ''), RX + 48, ly);
            yy -= hh;
          }
        }
      }
      /* the glass, its lid and the ruler */
      drawJar(c, JX, JTOP, JW, JBOT, v.stage !== 'fill' || v.water);
      c.restore();
      drawRuler(c, RX, JBOT - 4);
      /* the clock while it settles */
      if (v.stage === 'settle' && J) {
        var e2 = this.since(J), k = e2 >= CLAY ? 1 : e2 / CLAY;
        c.fillStyle = 'rgba(255,252,240,0.92)'; ell(c, 470, 120, 56, 56);
        c.strokeStyle = 'rgba(120,90,60,0.3)'; c.lineWidth = 10; c.beginPath(); c.arc(470, 120, 42, 0, TAU); c.stroke();
        c.strokeStyle = '#7aa95a'; c.beginPath(); c.arc(470, 120, 42, -Math.PI / 2, -Math.PI / 2 + TAU * Math.max(0.02, k)); c.stroke();
        c.fillStyle = '#4a3018'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center';
        c.fillText(e2 >= CLAY ? 'Clear!' : 'Clear at', 470, 112);
        if (e2 < CLAY) c.fillText(clock((J.min | 0) + CLAY), 470, 132);
      }
      c.textAlign = 'left';
      if (night) { c.fillStyle = 'rgba(20,24,60,0.32)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-soil"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  /* how far it keeps from the others, as a part of their usual distance */
  var FAR = 0.55;

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* speckles, the same every frame */
  function dots(c, x, y, w, h, col, n) {
    if (!(n > 0) || !(h > 0)) return;
    c.fillStyle = col;
    for (var i = 0; i < n; i++) {
      var a = ((i * 97 + 13) % 101) / 101, b = ((i * 57 + 29) % 103) / 103;
      c.fillRect(x + a * (w - 2), y + b * (h - 2), 2, 2);
    }
  }
  function drawJar(c, x, y, w, bot, lid) {
    c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(x + 4, y + 22); c.lineTo(x + 4, bot - 8); c.quadraticCurveTo(x + 4, bot, x + 12, bot); c.lineTo(x + w - 12, bot);
    c.quadraticCurveTo(x + w - 4, bot, x + w - 4, bot - 8); c.lineTo(x + w - 4, y + 22); c.stroke();
    c.fillStyle = 'rgba(210,235,245,0.18)'; c.fillRect(x + 6, y + 22, w - 12, bot - y - 24);
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x + 16, y + 34, 8, bot - y - 60);
    if (lid) { c.fillStyle = '#6c7a86'; c.fillRect(x - 2, y + 4, w + 4, 18); c.fillStyle = '#8a98a4'; c.fillRect(x - 2, y + 4, w + 4, 5); }
  }
  /* the ruler: one mark for every 5 in a hundred of the settled soil */
  function drawRuler(c, x, bot) {
    c.fillStyle = '#f2e6b8'; c.fillRect(x, bot - SOILH - 10, 26, SOILH + 14);
    c.strokeStyle = 'rgba(90,60,30,0.75)'; c.lineWidth = 1;
    for (var i = 0; i <= MARKS; i++) {
      var y = bot - i * MARK + 0.5, L = i % 5 === 0 ? 14 : 7;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + L, y); c.stroke();
    }
    c.font = '700 15px Nunito, sans-serif'; c.fillStyle = 'rgba(90,60,30,0.9)'; c.textAlign = 'left'; c.textBaseline = 'middle';
    for (i = 5; i <= MARKS; i += 5) c.fillText(String(i), x + 15, bot - i * MARK);
  }
  function drawBucket(c, x, bot, Pl, up) {
    var y = bot - (up ? 18 : 0);
    c.fillStyle = 'rgba(60,40,20,0.25)'; ell(c, x + 3, bot + 2, 30, 6);
    c.fillStyle = '#8f9ea9';
    c.beginPath(); c.moveTo(x - 28, y - 50); c.lineTo(x + 28, y - 50); c.lineTo(x + 22, y); c.lineTo(x - 22, y); c.closePath(); c.fill();
    c.fillStyle = '#a9b7c1'; c.fillRect(x - 28, y - 52, 56, 5);
    c.fillStyle = Pl.soil; ell(c, x, y - 50, 26, 6);
    c.strokeStyle = '#6b7882'; c.lineWidth = 2; c.beginPath(); c.arc(x, y - 52, 26, Math.PI, TAU); c.stroke();
  }
  void SJ;
})(window.GG = window.GG || {});
