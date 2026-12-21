/* Guin's Garden - v1.77: The leaf compass.

   Near the house there is a little table with a bowl of water, a sewing
   needle, a bar magnet and a pile of leaves. She strokes the needle with the
   magnet, always the same way, floats it on a leaf, and watches it turn
   until it points north and south. Then each day the table is seen from a
   different side, a dotted line shows the way to something in the garden,
   and she works out which way that is by her compass.

   Every fact was checked (December 2026):
   - Science Buddies, "Make a Magnetic Compass": "Rub the magnet against the
     sewing needle at least five times"; "Always rub the magnet in the same
     direction against the needle"; this makes it "a weak, temporary magnet";
     floating freely, the needle "aligned itself along the Earth's north and
     south poles".
   - US National Park Service, "How to Make Your Own Compass": rub the needle
     "a few times in one direction only"; it floats so it is "allowed to
     freely rotate in the water in order to align itself with Earth's
     magnetic fields".
   - British Geological Survey, "The Earth's magnetic field": it "is generated
     in the fluid outer core"; "Electrical currents flowing in the slowly
     moving molten iron generate the magnetic field"; "The earliest writings
     about compass navigation are credited to the Chinese and date from 11th
     century A.D."
   - Royal Museums Greenwich, "True north and magnetic north": "True north is
     the direction that points directly towards the geographic North Pole";
     "Magnetic north is the direction that a compass needle points to";
     "Most of the time, compasses don't actually point precisely towards the
     North Pole"; the magnetic North Pole "shifts and changes over time".
   - University of North Carolina at Chapel Hill (2025), loggerhead sea
     turtles "have a magnetic compass sense that enables them to move north,
     south or some other direction".
   The garden's map has north at the top, as the game always has.

   Sparkles: 1 for making the compass, and 1 a day for naming the way to
   the day's place. Saved: Save.data.compass = { made, days, day, pts (the
   ways she has named), hinted }. */
(function (GG) {
  'use strict';
  /* v1.153.1: drawing helpers shared from util.js (GG.dr) */
  var ell = GG.dr.ell;

  var TAU = Math.PI * 2;
  /* worked out after the rainbow maker (345 garden frames) */
  var WAIT = 375;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_MADE = 1, PAY_DAY = 1, STROKES = 5;
  /* the near places are crowded with things to do by now, so the table may
     also stand in the farmyard, a glade or at the edge of the wood */
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* the eight ways, clockwise from north */
  var WAYS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
  /* the other things to do near the house, by the names she knows them by */
  var PLACES = [
    ['IceArt', 'the ice art table'], ['Stash', 'the squirrel\u2019s stash'], ['Compost', 'the compost heap'],
    ['Beaks', 'the beak buffet'], ['Bark', 'the bark rubbing tree'], ['Socks', 'the sock walk'],
    ['Wind', 'the wind watch'], ['Moss', 'the water bear hunt'], ['Bean', 'the bean jar'],
    ['Bottle', 'the cone in a bottle'], ['Prism', 'the rainbow maker'], ['Band', 'the bottle band'], ['Choice', 'the pill bug box'], ['Spores', 'the spore print table'], ['Soil', 'the soil jar'], ['Melt', 'the ice race'], ['Blubber', 'the blubber glove'], ['Cabbage', 'the cabbage colour test'], ['Layers', 'the density tower'], ['Balloon', 'the static balloon'], ['Pendulum', 'the pendulum race'], ['Heli', 'the helicopter drop'], ['Tele', 'the cup telephone'], ['Tub', 'the sink or float tub'], ['Pepper', 'the pepper dish'], ['Chroma', 'the colour detective'], ['Ramp', 'the ramp race'], ['Bulb', 'the bulb tester'], ['Dissolve', 'the dissolving glass'], ['Magnet', 'the magnet test'], ['Soak', 'the soak test'], ['Torch', 'the torch test'], ['Mirror', 'the mirror puzzle'], ['Parts', 'the plant parts game'], ['BugKey', 'the minibeast key'], ['ShapeRace', 'the shape race'], ['States', 'the solid, liquid or gas table'], ['Circuits', 'the circuit detective'], ['Lever', 'the lever lift'], ['Gears', 'the gear train'], ['Pulley', 'the pulley lift'], ['Changes', 'the change-back table'], ['AnimalGroups', 'the animal groups table'], ['Planets', 'the planet line-up'], ['Puppet', 'the shadow puppet'], ['Washing', 'the washing line'], ['Symbols', 'the circuit symbols'], ['Loudness', 'the sound meter'], ['Separate', 'the separating table'], ['WaterCycle', 'the water cycle'], ['Skeleton', 'the skeleton table'], ['Fossil', 'the fossil table'], ['PlantNeeds', 'the plant test'], ['WhereLive', 'the habitat table'], ['Living', 'the living things table'], ['Scales', 'the measuring table'], ['Nature', 'the nature noticeboard'], ['DayNight', 'the spinning globe'], ['Materials', 'the material workbench'], ['Brightness', 'the bulb board'], ['HeartRate', 'the heart rate watch'], ['LifeWheel', 'the life cycle wheel'], ['SeedTravel', 'the seed tray'], ['PushPull', 'the force cards'], ['Inherit', 'the family photos'], ['NewPlants', 'the growing box'], ['RockTypes', 'the rock shelf'], ['BloodTrip', 'the heart chart'], ['LightSource', 'the light box'], ['ForceKind', 'the force finder'], ['FlowerDye', 'the flower vase'], ['ShapeChange', 'the shape tray'], ['Cycles', 'the sky clock'], ['Appliances', 'the gadget shelf'], ['SeasonSigns', 'the season window'], ['Muscles', 'the moving model'], ['Adapt', 'the animal album'], ['Erosion', 'the postcard rack'], ['Gauges', 'the weather station'], ['PlantGroups', 'the plant sorting table'], ['Volcano', 'the volcano model'], ['Senses', 'the senses table'], ['River', 'the river model']
  ];

  GG.COMPASS_FACTS = [
    'Stroking a needle with a magnet, always the same way, turns the needle into a weak magnet for a while. Five strokes or more will do.',
    'A magnet that can turn freely, like a needle floating on a leaf, swings round until one end points north and the other points south.',
    'The Earth is magnetic because of what is deep inside it. Far below our feet, in the Earth\u2019s outer core, melted iron is slowly moving, and that makes the Earth\u2019s magnetic field.',
    'True north points straight at the North Pole. A compass points to magnetic north instead, which is usually a little different, and which moves over time.',
    'The oldest writings we have about finding the way with a compass come from China, about a thousand years ago.',
    'Loggerhead sea turtles have a compass sense of their own. They can feel the Earth\u2019s magnetic field and use it to swim north, south or any other way.',
    'Between north, east, south and west are four more ways: north-east, south-east, south-west and north-west. North-east is halfway between north and east.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  /* the way from (x0, y0) to (x1, y1) in the garden, as degrees clockwise from north (north is up) */
  function bearing(x0, y0, x1, y1) { var b = Math.atan2(x1 - x0, -(y1 - y0)) * 180 / Math.PI; return (b + 360) % 360; }
  function wayOf(b) { return Math.round(b / 45) % 8; }

  var BX = 300, BY = 200, BR = 118;   // the bowl on the card

  /* ------------------------------------------------------------------ */
  var CP = GG.Compass = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, compass: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    WAYS: WAYS,
    PLACES: PLACES,
    bearing: bearing,
    data: function () {
      var d = GG.Save.data;
      if (!d.compass || typeof d.compass !== 'object') d.compass = {};
      var s = d.compass;
      if (!s.pts || typeof s.pts !== 'object') s.pts = {};
      if (!(s.days >= 0)) s.days = 0;
      return s;
    },
    peek: function () { var s = GG.Save.data.compass; return s && typeof s === 'object' ? s : null; },
    made: function () { var D = this.peek(); return !!D && !!D.made; },
    doneToday: function () { var D = this.peek(); return !!D && D.day === day(); },
    busy: function () { return !this.made() || !this.doneToday(); },

    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(11);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(11); return this._spot; }
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i, others = [];
      /* a very small table, and the ring round the house is crowded by
         now: it keeps a little over half as far from the others as they do
         from each other (the cone in a bottle and the prism keep 0.72) */
      var add = function (o, r) { if (o) others.push([o.x, o.y, r * 0.6]); };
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
        if (NF.inside(x - 24, x + 24, y - 16, y + 14)) continue;
        if (!GG.clearOf(others, x, y)) continue;
        if (GG.slotHit(S, x, y, 80, 130)) continue;
        var bm = GG.ringBiome(W, k);
        if (!OKB[bm]) continue;
        var un = [];
        if (!GG.propsClear(bins, x, y, SPOTS, UNDER, LOWOK, 24, 16, 14, 40, 56, 80, un, TALL)) continue;
        if (W.isWater(x, y) || W.isWater(x, y + 30) || W.blocked(x, y, 16) || W.blocked(x, y + 30, 12)) continue;
        var E = W.pond, wet = false;
        if (E) { var ex = (x - E.cx) / (E.rx + 160), ey = (y + 30 - E.cy) / (E.ry + 160); if (ex * ex + ey * ey < 1) continue; }
        for (i = 0; i < 12 && !wet; i++) { var a2 = i * TAU / 12; if (W.isWater(x + Math.cos(a2) * 110, y + 30 + Math.sin(a2) * 80)) wet = true; }
        if (wet) continue;
        found = { x: x, y: y }; under = un;
      }
      this._spotProps = W.props; this._spotKey = key;
      this._spot = found || { x: H.x - 700, y: H.y + 300 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(11);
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
      return s && x > s.x - 26 && x < s.x + 26 && y > s.y - 56 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['COMPASS', 'which way?']; },
    promptOf: function () {
      if (!this.made()) return 'Tap to make a compass';
      if (!this.doneToday()) return 'Tap to find today\u2019s way';
      return 'Tap to look at your compass';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.made)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Near the house there is a bowl of water with a needle and a magnet beside it. Can you make a compass?', 6000);
    },

    /* ---------- the day's place to find ---------- */
    /* the places she could be asked about, with the way to each from the
       table; only ones well inside one of the eight ways (within 15
       degrees of it), so the answer is never a close call */
    places: function () {
      var s = this.spot(), W = GG.World, out = [];
      if (!s || !W) return out;
      var add = function (name, o) {
        if (!o) return;
        var dist = Math.hypot(o.x - s.x, o.y - s.y);
        if (dist < 150) return;
        var b = bearing(s.x, s.y, o.x, o.y), w = wayOf(b), off = Math.abs(((b - w * 45) % 360 + 540) % 360 - 180);
        if (off > 15) return;
        out.push({ name: name, b: b, way: w, x: o.x, y: o.y });
      };
      add('your house', W.DOOR || W.HOUSE);
      for (var i = 0; i < PLACES.length; i++) { var S = GG[PLACES[i][0]]; add(PLACES[i][1], S && S.spot ? S.spot() : null); }
      if (W.BIRDTOWN) add('Bird Town', { x: W.BIRDTOWN.cx, y: W.BIRDTOWN.cy });
      return out;
    },
    /* the day's place, the side the table is seen from, and the four answers */
    today: function () {
      var L = this.places(), n = day();
      if (!L.length) return null;
      var pick = L[Math.floor(GG.hash2(n, 11, 4407) * L.length) % L.length];
      var rot = GG.hash2(n, 13, 9161) * TAU;
      var w = pick.way, opts = [w, (w + 4) % 8], r = GG.hash2(n, 17, 3313);
      while (opts.length < 4) { var o = Math.floor(r * 8) % 8; r = (r * 7.31 + 0.37) % 1; if (opts.indexOf(o) < 0) opts.push(o); }
      /* in an order that changes from day to day */
      var sh = Math.floor(GG.hash2(n, 19, 2207) * 24);
      for (var i = opts.length - 1; i > 0; i--) { var j = sh % (i + 1); sh = Math.floor(sh / (i + 1)) + 7; var tmp = opts[i]; opts[i] = opts[j]; opts[j] = tmp; }
      return { place: pick, rot: rot, opts: opts };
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
    /* a little round table with a bowl of water, a leaf and a magnet, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 24, OY = 50;
      cv.width = 48 * S; cv.height = 56 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 19, 4.5);
        /* the leg and the top */
        c.fillStyle = '#7a5434'; c.fillRect(-2, -16, 4, 18); c.fillRect(-8, 0, 16, 2.5);
        c.fillStyle = '#a87c50'; ell(c, 0, -18, 19, 6);
        c.fillStyle = '#c49a68'; ell(c, 0, -19, 19, 5.4);
        /* the bowl of water */
        c.fillStyle = '#e8e4da'; ell(c, -3, -22, 11, 4.6);
        c.fillStyle = '#6fb0d8'; ell(c, -3, -22.6, 9, 3.4);
        /* the leaf, with the needle on it */
        c.fillStyle = '#5aa84a'; ell(c, -3, -22.8, 4.4, 1.6, -0.15);
        c.strokeStyle = '#d8dde4'; c.lineWidth = 0.7; c.beginPath(); c.moveTo(-7.5, -22.2); c.lineTo(1.5, -23.4); c.stroke();
        c.fillStyle = '#d83c32'; ell(c, -7.4, -22.2, 0.8, 0.8);
        /* the magnet beside it */
        c.fillStyle = '#d83c32'; c.fillRect(8, -22, 5, 2.6);
        c.fillStyle = '#c8ccd2'; c.fillRect(13, -22, 5, 2.6);
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 24, y - 50, 48, 56);
      if (this.busy()) {
        var t = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x - 3, sy = y - 34;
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
      var T = this.today();
      /* the leaf goes in the water pointing some other way, and swings round */
      var start = GG.hash2(day(), 23, 5519) * TAU;
      this.v = { t0: Date.now(), strokes: 0, stroke: -1, wrong: {}, said: null, T: T, floated: D.made ? Date.now() - 6000 : 0, a0: start };
      this.render();
      GG.UI.open('screen-compass');
      var body = document.querySelector('#screen-compass .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('lfc-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('lfc-stage');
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
        self.draw();
        self._raf = window.requestAnimationFrame(step);
      };
      this._raf = window.requestAnimationFrame(step);
    },

    /* ---------- what she does ---------- */
    stroke: function () {
      var v = this.v;
      if (!v || this.made() || v.floated) return;
      v.strokes++;
      v.stroke = Date.now();
      if (GG.Sfx.click) GG.Sfx.click();
      v.said = v.strokes < STROKES
        ? 'Stroke ' + v.strokes + '. Always from the eye of the needle to its point, lifting the magnet away each time.'
        : 'Stroke ' + v.strokes + '. That is enough to turn the needle into a weak magnet. Now float it on a leaf.';
      this.render(true);
    },
    float: function () {
      var v = this.v;
      if (!v || this.made() || v.floated || v.strokes < STROKES) return;
      v.floated = Date.now();
      var D = this.data();
      D.made = true;
      GG.Save.data.sparkles += PAY_MADE;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.said = 'Watch the leaf. It swings round until the needle points north and south, and then it stops. We have put a dab of red on the end that points north. \u2726 +' + PAY_MADE + ' for your compass.';
      this.render(true);
    },
    answer: function (k) {
      var v = this.v, T = v && v.T;
      if (!v || !T || !this.made() || this.doneToday()) return;
      var D = this.data(), w = T.opts[k];
      if (w !== T.place.way) {
        v.wrong[k] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. The red end of the needle points north. If you face north, east is on your right and west on your left. Which way does the dotted line go?');
        this.renderButtons();
        return;
      }
      D.day = day(); D.days++;
      D.pts[WAYS[w]] = 1;
      GG.Save.data.sparkles += PAY_DAY;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.said = 'Yes! ' + cap(T.place.name) + ' is ' + WAYS[w] + ' of the compass table. \u2726 +' + PAY_DAY + '. Come back tomorrow for another place to find.';
      this.render(true);
    },
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data(), T = v.T;
      if (keepSay && v.said) this.say(v.said);
      else if (!this.made()) this.say(v.strokes
        ? 'Keep stroking the needle with the magnet, always the same way.'
        : 'Here is a needle, a magnet, a bowl of water and some leaves. Stroke the needle with the magnet, always the same way, to make it a magnet too.');
      else if (!T) this.say('Your compass is working. The red end of the needle points north.');
      else if (!this.doneToday()) this.say((D.days ? 'Today you are looking at the table from a new side. ' : 'Your compass is working! ') + 'The red end of the needle points north. The dotted line shows the way to ' + T.place.name + '. Which way is that?');
      else this.say('You have found today\u2019s way. Come back tomorrow for another place to find.');
      this.renderButtons();
      var note = GG.$('lfc-note');
      if (note) {
        var got = WAYS.filter(function (w) { return D.pts[w]; });
        note.textContent = (D.made ? 'Days you found the way: ' + D.days + '.' : 'You have not made your compass yet.') + (got.length ? ' Ways you have named: ' + got.join(', ') + '.' : '');
      }
      var fl = GG.$('lfc-facts');
      if (fl && !fl.children.length) GG.COMPASS_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v, T = v && v.T;
      var make = GG.$('lfc-make'), pick = GG.$('lfc-pick'), acts = GG.$('lfc-acts');
      [make, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      var making = !this.made(), asking = !making && !!T && !this.doneToday() && !!v.floated;
      if (make) {
        make.classList.toggle('hidden', !making);
        if (making) {
          add(make, 'Stroke the needle (' + v.strokes + ')', v.strokes < STROKES ? 'primary' : '', function () { self.stroke(); });
          var f = add(make, 'Float it on a leaf', v.strokes >= STROKES ? 'primary' : '', function () { self.float(); });
          f.disabled = v.strokes < STROKES;
        }
      }
      if (pick) {
        pick.classList.toggle('hidden', !asking);
        if (asking) T.opts.forEach(function (w, k) {
          var b = add(pick, cap(WAYS[w]), v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', making || asking ? '' : 'primary', function () { GG.UI.close('screen-compass'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    /* where the needle points on the card now (radians from up, clockwise) */
    needleAngle: function (now) {
      var v = this.v, T = v && v.T, north = T ? T.rot : 0;
      if (!v || !v.floated) return null;
      var s = Math.max(0, ((now || Date.now()) - v.floated) / 1000);
      /* it swings to north and settles, a little past and back */
      var d0 = ((v.a0 - north) % TAU + TAU * 1.5) % TAU - Math.PI;
      return north + d0 * Math.exp(-s * 1.1) * Math.cos(s * 2.6);
    },
    draw: function () {
      var v = this.v, cv = GG.$('lfc-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, T = v.T, i, now = Date.now();
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var t = (now - v.t0) / 1000, Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the table top, seen from above */
      c.fillStyle = '#b88a58'; c.fillRect(0, 0, CW, CH);
      c.strokeStyle = 'rgba(120,80,40,0.25)'; c.lineWidth = 2;
      for (i = 0; i < 9; i++) { c.beginPath(); c.moveTo(0, 22 + i * 46); c.bezierCurveTo(200, 14 + i * 46, 400, 32 + i * 46, CW, 24 + i * 46); c.stroke(); }
      c.strokeStyle = 'rgba(90,60,30,0.35)'; c.lineWidth = 1.5;
      for (i = 1; i < 4; i++) { c.beginPath(); c.moveTo(i * 150, 0); c.lineTo(i * 150, CH); c.stroke(); }
      var north = T ? T.rot : 0;
      /* the dotted way to the day's place: a line from the bowl to the
         place's name, near the edge of the table */
      if (T && this.made() && v.floated) {
        var a = north + T.place.b * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a);
        c.font = '700 17px Nunito, sans-serif'; c.textBaseline = 'middle';
        var name = T.place.name, bw = c.measureText(name).width + 16, bh = 26;
        /* the name's box as far out along the way as the table allows */
        var lim = function (d, lo, hi, o) { return d > 1e-6 ? (hi - o) / d : (d < -1e-6 ? (lo - o) / d : 1e9); };
        var L = Math.min(lim(dx, 8 + bw / 2, CW - 8 - bw / 2, BX), lim(dy, 8 + bh / 2, CH - 8 - bh / 2, BY));
        var qx = BX + dx * L, qy = BY + dy * L;
        /* the line stops just short of the box */
        var back = Math.min(Math.abs(dx) > 1e-6 ? (bw / 2) / Math.abs(dx) : 1e9, Math.abs(dy) > 1e-6 ? (bh / 2) / Math.abs(dy) : 1e9);
        var E = Math.max(BR + 40, L - back - 10), hx = BX + dx * E, hy = BY + dy * E;
        c.strokeStyle = '#fff8e0'; c.lineWidth = 5; c.setLineDash([10, 9]); c.lineCap = 'round';
        c.beginPath(); c.moveTo(BX + dx * (BR + 10), BY + dy * (BR + 10)); c.lineTo(hx - dx * 10, hy - dy * 10); c.stroke();
        c.setLineDash([]);
        c.fillStyle = '#fff8e0';
        c.beginPath(); c.moveTo(hx + dx * 4, hy + dy * 4); c.lineTo(hx - dx * 14 - dy * 10, hy - dy * 14 + dx * 10); c.lineTo(hx - dx * 14 + dy * 10, hy - dy * 14 - dx * 10); c.closePath(); c.fill();
        c.fillStyle = 'rgba(70,45,20,0.8)'; roundRect(c, qx - bw / 2, qy - bh / 2, bw, bh, 8); c.fill();
        c.fillStyle = '#fff8e0'; c.fillText(name, qx - bw / 2 + 8, qy + 1);
      }
      /* the bowl of water */
      c.fillStyle = 'rgba(60,40,20,0.25)'; ell(c, BX + 6, BY + 8, BR + 14, BR + 14);
      c.fillStyle = '#ece8de'; ell(c, BX, BY, BR + 14, BR + 14);
      c.fillStyle = '#d6d0c2'; ell(c, BX, BY, BR + 3, BR + 3);
      var g = c.createRadialGradient(BX - 30, BY - 30, 10, BX, BY, BR);
      g.addColorStop(0, '#9fd2ee'); g.addColorStop(1, '#5c9fca');
      c.fillStyle = g; ell(c, BX, BY, BR, BR);
      c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2;
      for (i = 0; i < 3; i++) { var rr = ((t * 18 + i * 40) % 110) + 10; c.globalAlpha = 1 - rr / 120; c.beginPath(); c.arc(BX + 10, BY - 6, rr, 0, TAU); c.stroke(); }
      c.globalAlpha = 1;
      var made = this.made(), ang = this.needleAngle(now);
      if (!made && !v.floated) {
        /* the needle and the magnet, lying on the table beside the bowl */
        var nx0 = 70, ny = 360, nx1 = 230;
        drawNeedle(c, nx0, ny, nx1, ny, false);
        /* while a stroke is going, one end of the magnet slides along the
           needle from its eye to its point; otherwise it lies beside it */
        var sp = v.stroke > 0 ? Math.min(1, (now - v.stroke) / 450) : 1;
        if (sp < 1) drawMagnet(c, nx0 + 8 + (nx1 - nx0 - 16) * sp, ny - 1, -1.05);
        else drawMagnet(c, 330, 364, 0);
        c.font = '700 15px Nunito, sans-serif'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(60,35,15,0.8)';
        c.fillText('eye', nx0 - 6, ny + 22); c.fillText('point', nx1 - 30, ny + 22);
        /* the leaves */
        drawLeaf(c, 520, 70, 0.6, 1.1); drawLeaf(c, 548, 96, -0.4, 1); drawLeaf(c, 506, 112, 1.9, 0.95);
      } else {
        drawMagnet(c, 520, 352, 0);
        drawLeaf(c, 548, 70, -0.4, 1); drawLeaf(c, 520, 96, 1.9, 0.95);
        /* the leaf floating, with the needle on it */
        var A = ang === null ? north : ang;
        c.save(); c.translate(BX, BY); c.rotate(A);
        drawLeaf(c, 0, 0, -Math.PI / 2, 2.6);
        drawNeedle(c, 0, 72, 0, -72, true);
        c.restore();
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.35)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.18)'; ell(c, BX, BY, 230, 200); }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-compass"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function roundRect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  /* a sewing needle from its eye (x0, y0) to its point (x1, y1); red: the north end marked */
  function drawNeedle(c, x0, y0, x1, y1, red) {
    var L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L;
    c.lineCap = 'round';
    c.strokeStyle = 'rgba(40,40,50,0.35)'; c.lineWidth = 5; c.beginPath(); c.moveTo(x0 + 2, y0 + 3); c.lineTo(x1 + 2, y1 + 3); c.stroke();
    c.strokeStyle = '#9aa2ac'; c.lineWidth = 4.2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - ux * 10, y1 - uy * 10); c.stroke();
    c.strokeStyle = '#e8edf2'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x0 + ux * 4, y0 + uy * 4 - 0.8); c.lineTo(x1 - ux * 12, y1 - uy * 12 - 0.8); c.stroke();
    /* the point */
    c.fillStyle = '#9aa2ac'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - ux * 12 - uy * 2.2, y1 - uy * 12 + ux * 2.2); c.lineTo(x1 - ux * 12 + uy * 2.2, y1 - uy * 12 - ux * 2.2); c.closePath(); c.fill();
    /* the eye */
    c.strokeStyle = '#7a828c'; c.lineWidth = 1.4; c.beginPath(); c.ellipse(x0 + ux * 6, y0 + uy * 6, 4, 1.6, Math.atan2(uy, ux), 0, TAU); c.stroke();
    if (red) { c.fillStyle = '#e03a30'; c.beginPath(); c.arc(x1 - ux * 16, y1 - uy * 16, 5, 0, TAU); c.fill(); }
    c.lineCap = 'butt';
  }
  /* a bar magnet; tilted (a), it stands on its red end at (x, y) */
  function drawMagnet(c, x, y, a) {
    c.save(); c.translate(x, y);
    if (a) { c.rotate(a); c.translate(40, 0); }
    c.fillStyle = 'rgba(40,30,20,0.3)'; c.fillRect(-38, -6, 80, 18);
    c.fillStyle = '#d83c32'; c.fillRect(-40, -9, 40, 16);
    c.fillStyle = '#c8ccd2'; c.fillRect(0, -9, 40, 16);
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(-40, -9, 80, 4);
    c.restore();
  }
  function drawLeaf(c, x, y, a, k) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(k, k);
    c.fillStyle = '#4f9a40';
    c.beginPath(); c.moveTo(-32, 0); c.quadraticCurveTo(-6, -17, 30, 0); c.quadraticCurveTo(-6, 17, -32, 0); c.closePath(); c.fill();
    c.strokeStyle = '#3c7c30'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-36, 0); c.lineTo(26, 0); c.stroke();
    for (var i = -2; i <= 2; i++) { if (!i) continue; c.beginPath(); c.moveTo(i * 8, 0); c.lineTo(i * 8 + 6, -8); c.moveTo(i * 8, 0); c.lineTo(i * 8 + 6, 8); c.stroke(); }
    c.restore();
  }
  void CP;
})(window.GG = window.GG || {});
