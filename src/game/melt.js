/* Guin's Garden - v1.82: The ice melt race.

   Near the house there is a table with a tray of four ice cubes on four
   saucers, and three shakers: salt, sugar and sand. She takes the tray
   indoors, where it is warm, and sets it on the sunny windowsill or on the
   shady shelf. She sprinkles the same small spoonful of salt on one cube,
   sugar on the next and sand on the third, and leaves the fourth plain.
   Then she says which cube will melt away first, and watches the race on
   the stopwatch.

   Every fact was checked (December 2026):
   - Scientific American, "What Makes Ice Melt Fastest?" (Science Buddies
     activity): a quarter teaspoon each of table salt, sugar and sand on
     three cubes, and a fourth with nothing; "the ice cube with salt
     sprinkled on it melted faster than any of the other cubes"; how much
     the freezing point drops "depends on the number of molecules
     dissolved, but not their chemical nature", and "In the same volume
     there are more molecules of salt than there are of sugar or sand".
   - Science Buddies, "Which Melts Ice Fastest?" (Chem_p049): salt lowers
     the freezing point of water; salt and sugar dissolve in water (they
     are soluble) and sand does not; the drop "depends only on the number
     of molecules dissolved, not on their chemical nature".
   - Science News Explores, "Experiment: What makes ice melt fastest?":
     three cubes in each of four bowls, half a teaspoon of salt, sugar or
     sand on three and nothing on the fourth, checked every hour.
   - University of Minnesota (MnLTAP), Smart Winter Salt, "Deicing use":
     rock salt is "effective down to about 15°F" (about minus 9 °C); colder,
     "it will work very slowly and will not melt much ice", and below its
     eutectic point of -6°F (about minus 21 °C) "it will not work at all";
     winter sand "Never melts – provides traction only".
   - NASA Earth Observatory, "Dusting the Virtues of Snow": "Dirty snow
     usually melts faster than fresh snow because it absorbs more energy
     from the Sun"; dusty snow "only reflects 50 to 60 percent".
   - UCAR Center for Science Education, "Albedo and Climate": fresh snow
     "can have an albedo of 90%"; dark colours reflect little or no energy.
   - Minnesota Pollution Control Agency, "Chloride 101": "It takes only one
     teaspoon of salt to permanently pollute five gallons of water" (about
     19 litres); chloride is "toxic to fish, aquatic bugs, and amphibians";
     "Road salt splash can kill plants and trees along the roadside"; "Salt
     can sicken pets who consume it, lick it off their paws, or drink salty
     snow melt".

   The race times on the stopwatch are the game's own; the order is what
   the sources say: salt first, sugar faster than plain ice, and sand no
   help at all in the shade. In the sunshine the dark grains of sand soak
   up warmth, as dusty snow does, so the sand cube beats the plain one.

   Sparkles: 1 for each race, 1 more when she said beforehand that the
   salt cube would melt first, and 1 for each of seven questions answered
   (one a day, after the race). Saved: Save.data.melt = { races, right,
   spots (raced), race (one that has started but not been seen to the
   end), raceDay, last, day, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the soil jar (495 garden frames) */
  var WAIT = 525;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_RACE = 1, PAY_GUESS = 1, PAY_Q = 1;
  /* real seconds for each minute on the stopwatch */
  var SPM = 0.3;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* the four cubes, left to right */
  var CUBES = [
    { id: 'salt', name: 'Salt', said: 'salt', col: '#ffffff', grain: 'rgba(255,255,255,0.95)' },
    { id: 'sugar', name: 'Sugar', said: 'sugar', col: '#fff6e6', grain: 'rgba(255,248,235,0.95)' },
    { id: 'sand', name: 'Sand', said: 'sand', col: '#b08a55', grain: 'rgba(150,112,62,0.95)' },
    { id: 'plain', name: 'Plain', said: 'the plain cube', col: null, grain: null }
  ];
  /* where she races them, and how many minutes each cube takes there (the game's own) */
  var SPOTS = [
    { id: 'sun', name: 'the sunny windowsill', button: 'Sunny windowsill', T: { salt: 20, sugar: 31, sand: 36, plain: 44 } },
    { id: 'shade', name: 'the shady shelf', button: 'Shady shelf', T: { salt: 26, sugar: 40, sand: 54, plain: 54 } }
  ];

  /* one question after each race; one waits until she has raced in the sunshine */
  var QS = [
    { id: 'first', need: '', q: 'Why did the cube with salt on it melt first?',
      opts: ['Salt makes water freeze at a colder temperature', 'Salt is warm', 'Salt is heavier than ice, so it presses the cube flat until it melts'], right: 0,
      why: 'Salty water stays liquid below the temperature plain water freezes at, so ice with salt on it melts.' },
    { id: 'sugar', need: '', q: 'Sugar dissolves too. Why does a spoonful of salt melt more ice?',
      opts: ['It has many more tiny bits in it', 'Salt is whiter', 'Sugar is sticky, so it stays on top of the ice'], right: 0,
      why: 'What matters is how many tiny bits dissolve in the water, not what they are. A spoonful of salt has many more than a spoonful of sugar.' },
    { id: 'sand', need: '', q: 'Does sand melt the ice on an icy path?',
      opts: ['No, it just gives your boots grip', 'Yes, faster than salt', 'Yes, but only once the sun has gone down at night'], right: 0,
      why: 'Sand does not dissolve, and it never melts ice. It is put on icy paths so that feet and tyres can grip.' },
    { id: 'sun', need: 'sun', q: 'In the sunshine, why did the sand cube beat the plain one?',
      opts: ['Dark sand soaks up the sunshine', 'Sand is a little bit salty', 'The sand kept the cube cold'], right: 0,
      why: 'Dark things soak up more of the Sun\u2019s energy and warm up. That is why dusty snow melts faster than clean, white snow.' },
    { id: 'cold', need: '', q: 'How cold can it get before rock salt stops melting much ice?',
      opts: ['About minus 9 \u00b0C', 'Just below 0 \u00b0C', 'About minus 50 \u00b0C'], right: 0,
      why: 'Rock salt works well down to about minus 9 \u00b0C (15 \u00b0F). Colder than that it works very slowly, and below about minus 21 \u00b0C it does not work at all.' },
    { id: 'stream', need: '', q: 'Where does the salt go after the ice on a road has melted?',
      opts: ['Into streams, lakes and the ground', 'Back into the shaker', 'It turns into snow and blows away in the wind'], right: 0,
      why: 'The salty water runs off into streams, lakes and the water underground, and there is no easy way to take the salt out again.' },
    { id: 'paws', need: '', q: 'Why wipe a dog\u2019s paws after a walk on a salted path?',
      opts: ['So it does not lick off the salt', 'To keep its paws cold', 'So it can run faster'], right: 0,
      why: 'Salt can make pets ill if they lick it off their paws or drink salty meltwater.' }
  ];

  GG.MELT_FACTS = [
    'Salt lowers the temperature at which water freezes. Salty water stays liquid below 0 \u00b0C, so ice with salt on it melts.',
    'How far the freezing point drops depends on how many tiny bits are dissolved in the water, not on what they are. A spoonful of salt has many more of them than a spoonful of sugar, so salt melts ice faster.',
    'Sugar dissolves in water too, so it lowers the freezing point a little. Sand does not dissolve at all, so it does nothing to the freezing point.',
    'Sand never melts ice. It is spread on icy paths and roads so that feet and tyres can grip.',
    'Rock salt works well down to about minus 9 \u00b0C (15 \u00b0F). Colder than that it works very slowly, and below about minus 21 \u00b0C it does not work at all.',
    'Fresh snow can bounce back 90 percent of the sunlight that falls on it. Dusty snow bounces back only 50 to 60 percent and soaks up the rest, so it melts faster.',
    'Salt from roads washes into streams and lakes, and it stays there. One teaspoon of salt is enough to spoil about 19 litres of water for fish, water bugs and frogs.',
    'Salt splashed from roads can kill plants and trees, and it can make pets ill if they lick it off their paws. Wipe a dog\u2019s paws after a walk on a salted path.',
    'Try it at home, with a grown-up: put ice cubes in four bowls, sprinkle half a teaspoon of salt, sugar or sand on three of them and nothing on the fourth, and check every hour.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  /* no sunshine on the windowsill at night */
  function night() { var m = GG.Time ? GG.Time.minutes : 600; return m < 7 * 60 || m >= 19 * 60; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function spotOf(id) { for (var i = 0; i < SPOTS.length; i++) if (SPOTS[i].id === id) return SPOTS[i]; return null; }
  function cubeOf(id) { for (var i = 0; i < CUBES.length; i++) if (CUBES[i].id === id) return CUBES[i]; return null; }

  /* on the card: the four saucers along the shelf */
  var SX0 = 90, SDX = 140, SY = 318, CUBE = 66;

  /* ------------------------------------------------------------------ */
  var MR = GG.Melt = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, meltrace: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CUBES: CUBES, SPOTS: SPOTS, QS: QS, SPM: SPM,
    data: function () {
      var d = GG.Save.data;
      if (!d.melt || typeof d.melt !== 'object') d.melt = {};
      var s = d.melt;
      if (!s.spots || typeof s.spots !== 'object') s.spots = {};
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.races >= 0)) s.races = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (s.race && (typeof s.race !== 'object' || !spotOf(s.race.spot))) s.race = null;
      if (s.last && (typeof s.last !== 'object' || !spotOf(s.last.spot))) s.last = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.melt; return s && typeof s === 'object' ? s : null; },
    /* a race that has started but has not been seen to the end */
    race: function () { var D = this.peek(); return D && D.race && typeof D.race === 'object' && spotOf(D.race.spot) ? D.race : null; },
    canStart: function () { var D = this.peek(); return !this.race() && !(D && D.raceDay === day()); },
    busy: function () { return !!this.race() || this.canStart(); },
    /* the cubes in the order they melt away, with their times */
    order: function (S) {
      return CUBES.map(function (c, i) { return { c: c, t: S.T[c.id], i: i }; })
        .sort(function (a, b) { return a.t - b.t || a.i - b.i; });
    },
    /* how long the race takes, in real seconds */
    length: function (S) { var m = 0; for (var k in S.T) if (S.T[k] > m) m = S.T[k]; return m * SPM; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(16);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(16); return this._spot; }
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i, others = [];
      /* a small table: it keeps half as far from the others as they keep
         from each other (a little less than the soil jar, as the ring
         round the house is filling up) */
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
      this._spot = found || { x: H.x + 880, y: H.y + 520 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(16);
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
      return s && x > s.x - 28 && x < s.x + 28 && y > s.y - 46 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['RACE', 'melting ice']; },
    promptOf: function () {
      if (this.race()) return 'Tap to see how the ice race ended';
      return this.canStart() ? 'Tap to race four ice cubes' : 'Tap to look at the ice race';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.races || D.race)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Near the house there is a tray of ice cubes and three shakers: salt, sugar and sand. Which one melts ice fastest?', 6000);
    },
    /* the next question she can answer, if any */
    question: function () {
      var D = this.data();
      for (var i = 0; i < QS.length; i++) if (!D.q[QS[i].id] && (!QS[i].need || D.spots[QS[i].need])) return QS[i];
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
    /* a little table with a tray of four ice cubes and three shakers, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 22, 4.5);
        c.fillStyle = '#7a5434'; c.fillRect(-19, -12, 3, 14); c.fillRect(16, -12, 3, 14);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -15, 44, 4);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -16.4, 44, 2);
        /* the tray and its four cubes */
        c.fillStyle = '#8fa6b4'; c.fillRect(-20, -19, 26, 3);
        for (var i = 0; i < 4; i++) {
          var x = -18.5 + i * 6.2;
          c.fillStyle = 'rgba(215,240,250,0.95)'; c.fillRect(x, -23.5, 4.6, 4.6);
          c.fillStyle = 'rgba(255,255,255,0.9)'; c.fillRect(x + 0.6, -23, 1.6, 1.2);
          if (i < 3) { c.fillStyle = ['#ffffff', '#fff3dc', '#a8844f'][i]; c.fillRect(x + 0.8, -24.2, 3, 0.9); }
        }
        /* three shakers */
        [['#ffffff', 10], ['#fff1d8', 14], ['#b08a55', 18]].forEach(function (b) {
          c.fillStyle = 'rgba(220,235,240,0.9)'; c.fillRect(b[1] - 1.6, -24, 3.2, 7.4);
          c.fillStyle = b[0]; c.fillRect(b[1] - 1.2, -21, 2.4, 3.8);
          c.fillStyle = '#9aa8b2'; c.fillRect(b[1] - 1.8, -25.4, 3.6, 1.8);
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
      var D = this.data();
      this.open_ = true;
      this.fit();
      var R = this.race();
      this.v = this.fresh();
      if (R) {
        /* a race that was left part way: it has finished by now */
        var S = spotOf(R.spot);
        this.v.stage = 'race'; this.v.spot = S; this.v.tops = { salt: 1, sugar: 1, sand: 1 }; this.v.guess = R.guess;
        this.v.t0 = Date.now() - this.length(S) * 1000 - 1;
      } else if (!this.canStart()) {
        /* today's race shows again (with the day's question, if she has not answered it yet) */
        this.v.stage = 'done'; this.v.spot = D.last ? spotOf(D.last.spot) : SPOTS[1]; this.v.tops = { salt: 1, sugar: 1, sand: 1 };
        this.v.guess = D.last ? D.last.guess : null;
      }
      this.render();
      GG.UI.open('screen-melt');
      var body = document.querySelector('#screen-melt .body');
      if (body) body.scrollTop = 0;
      if (this.v.stage === 'race') this.tick();
      this.loop();
    },
    fresh: function () { return { stage: 'place', spot: null, tops: {}, guess: null, t0: 0, said: null, asked: null, wrong: {}, shakeT: 0, shook: null }; },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('mr-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('mr-stage');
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
    /* stopwatch minutes since the race began */
    elapsed: function () { var v = this.v; return v && v.t0 ? (Date.now() - v.t0) / 1000 / SPM : 0; },
    /* the race ends once the last cube has melted away */
    tick: function () {
      var v = this.v;
      if (!v || v.stage !== 'race' || !v.spot) return;
      if (this.elapsed() >= this.length(v.spot) / SPM) this.finish();
    },

    /* ---------- what she does ---------- */
    place: function (id) {
      var v = this.v, S = spotOf(id);
      if (!v || v.stage !== 'place' || !S || !this.canStart() || (S.id === 'sun' && night())) return;
      v.spot = S; v.stage = 'sprinkle';
      if (GG.Sfx.place) GG.Sfx.place();
      v.said = 'Four cubes on ' + S.name + '. Sprinkle the same small spoonful of salt on the first cube, sugar on the second and sand on the third. The fourth gets nothing.';
      this.render(true);
    },
    sprinkle: function (id) {
      var v = this.v;
      if (!v || v.stage !== 'sprinkle' || v.tops[id] || !(id === 'salt' || id === 'sugar' || id === 'sand')) return;
      v.tops[id] = 1; v.shakeT = Date.now(); v.shook = id;
      if (GG.Sfx.click) GG.Sfx.click();
      var n = (v.tops.salt ? 1 : 0) + (v.tops.sugar ? 1 : 0) + (v.tops.sand ? 1 : 0);
      if (n >= 3) { v.stage = 'guess'; v.said = 'All set. Before you start the stopwatch: which cube do you think will melt away first?'; }
      else v.said = cubeOf(id).name + ' on. ' + (3 - n) + (3 - n === 1 ? ' shaker' : ' shakers') + ' to go.';
      this.render(true);
    },
    guess: function (id) {
      var v = this.v;
      if (!v || v.stage !== 'guess' || !cubeOf(id) || !this.canStart()) return;
      var D = this.data();
      D.race = { spot: v.spot.id, guess: id, day: day() };
      D.raceDay = day();
      GG.Save.save();
      v.guess = id; v.stage = 'race'; v.t0 = Date.now();
      if (GG.Sfx.place) GG.Sfx.place();
      v.said = 'Go! Watch the stopwatch, and the puddles growing on the saucers.';
      this.render(true);
    },
    /* the last cube has gone: who won, and the sparkles */
    finish: function () {
      var v = this.v, R = this.race();
      if (!v || v.stage !== 'race') return;
      var D = this.data(), S = v.spot;
      v.stage = 'done';
      if (!R) { this.render(); return; }
      var right = R.guess === 'salt', pay = PAY_RACE + (right ? PAY_GUESS : 0);
      D.race = null;
      D.races++; D.day = day();
      D.spots[S.id] = 1;
      if (right) D.right++;
      D.last = { spot: S.id, guess: R.guess };
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      var T = S.T;
      v.said = 'The salt cube melted away first, in ' + T.salt + ' minutes on the stopwatch, and then the sugar cube, at ' + T.sugar + '. ' +
        (T.sand === T.plain ? 'The sand cube and the plain one finished together, at ' + T.plain + ': sand does not melt ice at all. '
          : 'Then the sand cube, at ' + T.sand + ', and last the plain one, at ' + T.plain + '. In the sunshine the dark sand soaked up warmth, so it beat the plain cube. ') +
        (right ? 'You said salt: just right! \u2726 +' + pay + '.' : 'You said ' + cubeOf(R.guess).said + '; now you know! \u2726 +' + pay + '.');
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
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data();
      /* after the race, one question a day (if she has not answered them all) */
      if (v.stage === 'done' && D.day === day() && !v.asked) {
        var Q = null, j;
        if (D.qDay === day()) { for (j = 0; j < QS.length; j++) if (QS[j].id === D.qId && !D.q[D.qId]) Q = QS[j]; }
        else { Q = this.question(); if (Q) { D.qDay = day(); D.qId = Q.id; GG.Save.save(); } }
        v.asked = Q;
      }
      if (keepSay && v.said) this.say(v.said);
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about melting ice:' : 'That was today\u2019s race. Come back tomorrow for another, and try the other place for the tray.');
      else if (v.stage === 'place') {
        var other = D.spots.sun && !D.spots.shade ? ' Last time it was in the sunshine.' : (D.spots.shade && !D.spots.sun ? ' Last time it was in the shade.' : '');
        this.say('Four ice cubes on four saucers, fresh from the freezer. Take them indoors, where it is warm: ' +
          (night() ? 'the sun has set, so tonight they race on the shady shelf.' : 'will they race on the sunny windowsill or on the shady shelf?' + other));
      }
      this.renderButtons();
      var note = GG.$('mr-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length, pn = SPOTS.filter(function (p) { return D.spots[p.id]; }).length;
        note.textContent = 'Races: ' + D.races + '. Winner said right: ' + D.right + '. Places tried: ' + pn + ' of ' + SPOTS.length + '. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('mr-facts');
      if (fl && !fl.children.length) GG.MELT_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var mk = GG.$('mr-make'), gs = GG.$('mr-guess'), pick = GG.$('mr-pick'), acts = GG.$('mr-acts');
      [mk, gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (mk) {
        mk.classList.toggle('hidden', v.stage !== 'place' && v.stage !== 'sprinkle');
        if (v.stage === 'place') SPOTS.forEach(function (S) { var dark = S.id === 'sun' && night(); add(mk, S.button + (dark ? ' (by day)' : ''), '', function () { self.place(S.id); }).disabled = dark; });
        else if (v.stage === 'sprinkle') ['salt', 'sugar', 'sand'].forEach(function (id) {
          var b = add(mk, 'Sprinkle ' + id, v.tops[id] ? 'on' : '', function () { self.sprinkle(id); });
          b.disabled = !!v.tops[id];
        });
      }
      if (gs) {
        gs.classList.toggle('hidden', v.stage !== 'guess');
        if (v.stage === 'guess') CUBES.forEach(function (C) { add(gs, C.name, '', function () { self.guess(C.id); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('melt-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-melt'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    /* how much of each cube is left (1 whole, 0 gone) */
    left: function (id) {
      var v = this.v;
      if (!v || !v.spot || v.stage === 'place' || v.stage === 'sprinkle' || v.stage === 'guess') return 1;
      if (v.stage === 'done') return 0;
      return 1 - clamp01(this.elapsed() / v.spot.T[id]);
    },
    /* v1.88.1: nothing on the card is moving (no race on, and no shaker still over a cube) */
    still: function (now) { var v = this.v; return v.stage !== 'race' && !(v.shook && v.shakeT && now - v.shakeT < 1000); },
    draw: function () {
      var v = this.v, cv = GG.$('mr-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var dark = night();
      var S = v.spot, sun = S && S.id === 'sun';
      /* the wall, with the window when they are on the sunny windowsill */
      c.fillStyle = sun ? '#efe2c4' : (S ? '#b9b2a2' : '#e2d8c2'); c.fillRect(0, 0, CW, CH);
      if (sun) {
        c.fillStyle = dark ? '#2c3560' : '#9fd4f2'; c.fillRect(60, 20, 480, 210);
        if (!dark) { c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, 170, 80, 44, 16); ell(c, 205, 70, 30, 14); ell(c, 420, 120, 40, 13); }
        if (!dark) { c.fillStyle = '#ffe27a'; ell(c, 470, 60, 26, 26); }
        c.strokeStyle = '#f7f3ea'; c.lineWidth = 12; c.strokeRect(60, 20, 480, 210);
        c.beginPath(); c.moveTo(300, 20); c.lineTo(300, 230); c.moveTo(60, 125); c.lineTo(540, 125); c.stroke();
        c.lineWidth = 6;
      } else if (S) {
        /* the shady shelf: brackets and a dim corner */
        c.fillStyle = 'rgba(60,50,40,0.12)'; c.fillRect(0, 0, CW, CH);
        c.fillStyle = '#8c7a62';
        [44, 556].forEach(function (bx) { c.beginPath(); c.moveTo(bx - 8, SY + 40); c.lineTo(bx + 8, SY + 40); c.lineTo(bx - 8, SY + 76); c.closePath(); c.fill(); });
      }
      /* sunshine through the window, falling across the sill */
      if (sun && !dark) {
        c.fillStyle = 'rgba(255,236,150,0.22)';
        c.beginPath(); c.moveTo(70, 230); c.lineTo(530, 230); c.lineTo(600, SY + 12); c.lineTo(0, SY + 12); c.closePath(); c.fill();
      }
      /* the sill or shelf */
      c.fillStyle = sun ? '#f7f3ea' : '#a87c50'; c.fillRect(20, SY + 10, CW - 40, 22);
      c.fillStyle = sun ? '#ddd6c6' : '#8a6440'; c.fillRect(20, SY + 32, CW - 40, 8);
      if (!S) { c.fillStyle = '#a87c50'; c.fillRect(0, SY + 10, CW, CH - SY - 10); c.fillStyle = '#c49a68'; c.fillRect(0, SY + 10, CW, 5); }
      /* the four saucers and their cubes */
      for (i = 0; i < CUBES.length; i++) {
        var C = CUBES[i], x = SX0 + i * SDX, l = this.left(C.id), gone = 1 - l;
        c.fillStyle = 'rgba(60,40,20,0.18)'; ell(c, x + 3, SY + 12, 62, 9);
        c.fillStyle = '#f4f7fa'; ell(c, x, SY + 6, 58, 12);
        c.fillStyle = '#dfe7ee'; ell(c, x, SY + 4, 44, 8);
        /* the puddle grows as the cube melts; salty and sugary water look the same, sandy water is a little cloudy */
        if (gone > 0.01) {
          c.fillStyle = C.id === 'sand' ? 'rgba(170,140,95,0.55)' : 'rgba(150,200,230,0.6)';
          ell(c, x, SY + 4, 14 + 38 * gone, 3 + 6 * gone);
        }
        if (l > 0.005) {
          var side = CUBE * (0.18 + 0.82 * Math.sqrt(l)), h = side * (0.55 + 0.45 * Math.sqrt(l)), r = Math.min(10, side * 0.18);
          var cx = x - side / 2, cy = SY + 4 - h;
          var g = c.createLinearGradient(cx, cy, cx + side, cy + h);
          g.addColorStop(0, 'rgba(235,248,255,0.95)'); g.addColorStop(1, 'rgba(170,215,240,0.9)');
          c.fillStyle = g;
          rrect(c, cx, cy, side, h, r); c.fill();
          c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 2; rrect(c, cx, cy, side, h, r); c.stroke();
          c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(cx + side * 0.18, cy + h * 0.15, side * 0.14, h * 0.5);
          /* what was sprinkled on it, sitting on the top and sliding down as it melts */
          if (C.grain && v.tops[C.id]) {
            c.fillStyle = C.grain;
            var n = 26;
            for (var k = 0; k < n; k++) {
              var a = rnd(k * 2 + i * 50), b = rnd(k * 2 + 1 + i * 50);
              var gx = cx + 3 + a * (side - 6), gy = cy + 2 + b * Math.min(h * 0.35, 14) + (1 - l) * b * h * 0.5;
              c.fillRect(gx, gy, C.id === 'sand' ? 2.6 : 2.2, C.id === 'sand' ? 2.6 : 2.2);
            }
            if (C.id !== 'sand') { c.strokeStyle = 'rgba(160,170,180,0.6)'; c.lineWidth = 1; for (k = 0; k < 6; k++) { var a3 = ((k * 41 + 7) % 37) / 37; c.strokeRect(cx + 4 + a3 * (side - 10), cy + 3 + (k % 3) * 3, 2.4, 2.4); } }
          }
        }
        /* sand left behind in the puddle once its cube has gone */
        if (C.id === 'sand' && v.tops.sand && gone > 0.5) { c.fillStyle = 'rgba(150,112,62,0.9)'; for (k = 0; k < 16; k++) c.fillRect(x - 16 + ((k * 13) % 32), SY + 1 + ((k * 7) % 6), 2.6, 2.6); }
        /* names under the saucers */
        c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillStyle = sun ? 'rgba(60,45,30,0.9)' : 'rgba(255,248,235,0.95)';
        c.fillText(C.name, x, SY + 52);
      }
      /* a shaker over the cube just sprinkled */
      if (v.stage === 'sprinkle' || v.stage === 'guess') {
        var dt2 = now - v.shakeT;
        if (v.shook && dt2 < 700) {
          var ci = v.shook === 'salt' ? 0 : (v.shook === 'sugar' ? 1 : 2), sx = SX0 + ci * SDX + 20, sy = SY - 120 + Math.sin(dt2 / 40) * 6;
          c.save(); c.translate(sx, sy); c.rotate(-2.3);
          c.fillStyle = 'rgba(225,238,244,0.95)'; c.fillRect(-12, -26, 24, 50);
          c.fillStyle = cubeOf(v.shook).col; c.fillRect(-9, -2, 18, 22);
          c.fillStyle = '#9aa8b2'; c.fillRect(-13, -32, 26, 8);
          c.restore();
        }
      }
      /* the stopwatch */
      if (v.stage === 'race' || v.stage === 'done') {
        var e = v.stage === 'done' ? (S ? this.length(S) / SPM : 0) : this.elapsed(), m = Math.min(Math.floor(e), S ? this.length(S) / SPM : 0);
        var wx = 300, wy = 108;
        c.fillStyle = '#5a6672'; c.fillRect(wx - 7, wy - 66, 14, 12);
        c.fillStyle = 'rgba(255,252,240,0.96)'; ell(c, wx, wy, 56, 56);
        c.strokeStyle = '#5a6672'; c.lineWidth = 6; c.beginPath(); c.arc(wx, wy, 56, 0, TAU); c.stroke();
        c.strokeStyle = '#d0453b'; c.lineWidth = 3; c.beginPath(); c.moveTo(wx, wy);
        var ang = -Math.PI / 2 + TAU * ((e % 60) / 60); c.lineTo(wx + Math.cos(ang) * 44, wy + Math.sin(ang) * 44); c.stroke();
        c.fillStyle = '#2f3a44'; ell(c, wx, wy, 4, 4);
        /* the minutes, on a label under the watch */
        c.fillStyle = 'rgba(255,252,240,0.96)'; rrect(c, wx - 44, wy + 62, 88, 28, 10); c.fill();
        c.strokeStyle = '#5a6672'; c.lineWidth = 2; rrect(c, wx - 44, wy + 62, 88, 28, 10); c.stroke();
        c.fillStyle = '#2f3a44'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(m + ' min', wx, wy + 77);
        /* the places, once each cube has gone */
        if (S) {
          var O = this.order(S), place = 0, lastT = -1;
          for (i = 0; i < O.length; i++) {
            if (O[i].t !== lastT) { place = i + 1; lastT = O[i].t; }
            if (e < O[i].t) continue;
            var bx = SX0 + O[i].i * SDX;
            c.fillStyle = place === 1 ? '#f0b030' : '#8fb4c8'; ell(c, bx, SY - 86, 22, 22);
            c.fillStyle = '#ffffff'; c.font = '800 16px Nunito, sans-serif';
            c.fillText(place + (place === 1 ? 'st' : place === 2 ? 'nd' : place === 3 ? 'rd' : 'th'), bx, SY - 86);
          }
        }
      }
      c.textAlign = 'left';
      if (dark) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-melt"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  /* how far it keeps from the others, as a part of their usual distance */
  var FAR = 0.5;

  /* a number from 0 to 1 that is always the same for the same n */
  function rnd(n) { var x = Math.sin(n * 12.9898 + 4.1414) * 43758.5453; return x - Math.floor(x); }
  function rrect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  void MR;
})(window.GG = window.GG || {});
