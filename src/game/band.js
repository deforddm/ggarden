/* Guin's Garden - v1.78: The bottle band.

   Near the house there is a little table with five glass bottles and a jug
   of water. She taps a bottle with a wooden spoon and hears its note, and a
   dot shows where that note sits on the tune card. She pours water in or out
   until all five bottles play the day's little tune. On the next day she
   blows across the tops instead of tapping them, and finds that water works
   the other way round.

   Every fact was checked (December 2026):
   - Questacon (Australia's National Science and Technology Centre), "Glass
     bottle orchestra": "When you tap the bottle, it makes the glass start to
     vibrate very quickly"; "Adding water to the glass bottles slows down the
     vibrations in the glass. This makes the pitch lower."
   - Science Buddies, "Musical Bottles": blowing, the pitch "depends on the
     frequency of the vibrations of the air in the bottle"; adding water
     reduces the air volume, "causing the resonant frequency to increase";
     "the higher the frequency, the higher the perceived pitch".
   - Science World (British Columbia), "Musical Bottles": blowing, "you set
     the air molecules vibrating"; "more water results in a higher pitch, as
     opposed to tinkling the bottle".
   - Science News Explores / Science Buddies, "Making music with bottles"
     (2024): people hear from "20 hertz at the low end to 20,000 hertz at the
     high end".
   - The Franklin Institute, "Benjamin Franklin's Glass Armonica": "Ben
     Franklin completed his glass armonica in 1761"; glass bowls on an iron
     rod turned by a foot pedal, played with moistened fingers; each bowl's
     size and thickness gave its note, with no water in it, and each was
     painted a different colour for its note; "composers such as Beethoven,
     Mozart, and Donizetti would write music for the armonica".

   In the game each bottle has eight water marks, and each mark gives one
   note of a scale from C to the C above it. Real bottles are not so tidy
   (you tune them by ear, a little at a time), but the way the notes go,
   lower or higher as water goes in, is the real way. The tunes are short
   patterns made for the game.

   Sparkles: 1 for each day's tune, and 1 for each of five questions
   answered (one after each day's tune). Saved: Save.data.band = { days,
   day, tunes (names played), modes (tap / blow tried), q (questions
   answered), lv (the bottles' water today), lvDay, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the leaf compass (375 garden frames) */
  var WAIT = 405;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_Q = 1, N = 5, MARKS = 8;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  var NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'];
  /* like Franklin's bowls, each note has its own colour */
  var COLS = ['#e8463c', '#f08a2c', '#e0b324', '#4caf50', '#22a398', '#3d7fe0', '#8a5bd6', '#e05aa8'];
  /* tapped glass rings high; blown air hums an octave lower */
  var TAPF = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5];
  var TUNES = [
    ['Up the stairs', [0, 1, 2, 3, 4]], ['Down the stairs', [7, 6, 5, 4, 3]],
    ['Over the hill', [0, 2, 4, 2, 0]], ['Into the valley', [7, 5, 3, 5, 7]],
    ['Big jumps', [0, 4, 7, 4, 0]], ['Ding dong', [4, 2, 4, 2, 0]],
    ['Skipping', [0, 2, 1, 3, 2]], ['Tumbling down', [7, 5, 6, 4, 5]],
    ['Climbing up', [2, 3, 4, 5, 7]], ['The echo', [4, 4, 7, 7, 4]],
    ['Wobbly', [3, 4, 3, 4, 3]], ['The rocket', [0, 1, 3, 5, 7]]
  ];
  /* one question after each day's tune; each waits until she has tried the
     way of playing it is about */
  var QS = [
    { id: 'what-tap', mode: 'tap', q: 'When you tap a glass bottle, what shakes back and forth to make the sound?',
      opts: ['The glass', 'The spoon', 'The table'], right: 0,
      why: 'Tapping makes the glass shake very fast. The water in it slows that shaking down.' },
    { id: 'water-tap', mode: 'tap', q: 'You tap a bottle, then pour in more water. What happens to the note?',
      opts: ['It goes lower', 'It goes higher', 'It stays the same'], right: 0,
      why: 'More water slows down the shaking of the glass, and slower shaking makes a lower note.' },
    { id: 'what-blow', mode: 'blow', q: 'When you blow across the top of a bottle, what shakes back and forth to make the sound?',
      opts: ['The air inside the bottle', 'The glass', 'The water'], right: 0,
      why: 'Blowing across the top sets the air inside the bottle shaking.' },
    { id: 'water-blow', mode: 'blow', q: 'You blow across a bottle, then pour in more water. What happens to the note?',
      opts: ['It goes higher', 'It goes lower', 'It stays the same'], right: 0,
      why: 'More water leaves less air inside, and less air shakes faster, so the note goes higher.' },
    { id: 'fast', mode: '', q: 'Something is shaking faster and faster. What happens to its note?',
      opts: ['It goes higher', 'It goes lower', 'It goes quiet'], right: 0,
      why: 'The faster something shakes, the higher the note we hear.' }
  ];

  GG.BAND_FACTS = [
    'Every sound comes from something shaking back and forth very fast. The faster it shakes, the higher the note we hear.',
    'When you tap a glass bottle, the glass shakes. Water in the bottle slows that shaking down, so the more water there is, the lower the note.',
    'When you blow across the top of a bottle, it is the air inside that shakes. More water leaves less air, and the note goes higher.',
    'So tapping and blowing work the opposite way round: to make a note higher, a tapped bottle needs less water and a blown one needs more.',
    'People can hear things that shake from about 20 times a second, a very deep rumble, up to about 20,000 times a second, a very high whistle.',
    'Benjamin Franklin finished an instrument called the glass armonica in 1761. Glass bowls turned on a rod, worked by a foot pedal, and he played them by touching their edges with wet fingers.',
    'Each of Franklin\u2019s bowls was painted a different colour for its note, as the notes are here. Mozart and Beethoven both wrote music for the armonica.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }

  /* on the card: the tune card at the top, the bottles on a shelf below */
  var BXS = [120, 215, 310, 405, 500], SHELF = 372, BH = 150, BW = 64;
  function ry(n) { return 140 - n * 15.5; }

  /* ------------------------------------------------------------------ */
  var BD = GG.Band = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, band: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TUNES: TUNES, QS: QS, NOTES: NOTES,
    data: function () {
      var d = GG.Save.data;
      if (!d.band || typeof d.band !== 'object') d.band = {};
      var s = d.band;
      if (!s.tunes || typeof s.tunes !== 'object') s.tunes = {};
      if (!s.modes || typeof s.modes !== 'object') s.modes = {};
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      return s;
    },
    peek: function () { var s = GG.Save.data.band; return s && typeof s === 'object' ? s : null; },
    doneToday: function () { var D = this.peek(); return !!D && D.day === day(); },
    busy: function () { return !this.doneToday(); },

    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(12);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(12); return this._spot; }
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i, others = [];
      /* a small table; the ring round the house is full by now, so it keeps
         half as far from the others as they keep from each other (at 0.6,
         like the compass, nothing was left) */
      var add = function (o, r) { if (o) others.push([o.x, o.y, r * 0.5]); };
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
      this._spot = found || { x: H.x + 700, y: H.y + 300 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(12);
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
    labelOf: function () { return ['BOTTLES', 'play a tune']; },
    promptOf: function () {
      var D = this.peek();
      if (!D || !D.days) return 'Tap to play the bottles';
      if (!this.doneToday()) return 'Tap for today\u2019s tune';
      return 'Tap to play the bottles';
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
      GG.UI.toast('Near the house there are five glass bottles and a jug of water on a table. Can you make them play a tune?', 6000);
    },

    /* ---------- the day's tune ---------- */
    /* tap on the first day she plays, then blow, then tap, and so on */
    mode: function () {
      var D = this.peek();
      if (!D) return 'tap';
      var n = (D.days | 0) - (D.day === day() ? 1 : 0);
      return n % 2 === 1 ? 'blow' : 'tap';
    },
    /* the twelve tunes come round in turn, a different one each day */
    tune: function (n) {
      n = n === undefined ? day() : n;
      return TUNES[((n * 5 + 3) % TUNES.length + TUNES.length) % TUNES.length];
    },
    /* the water mark that makes note k: a tapped bottle rings lower with
       more water, a blown one hums higher */
    markFor: function (k, mode) { return (mode || this.mode()) === 'tap' ? MARKS - 1 - k : k; },
    noteOf: function (mark, mode) { return (mode || this.mode()) === 'tap' ? MARKS - 1 - mark : mark; },
    /* the bottles as they stand today: kept if she comes back the same day */
    levels: function () {
      var D = this.data(), n = day();
      if (D.lvDay === n && Array.isArray(D.lv) && D.lv.length === N) return D.lv;
      var T = this.tune(n)[1], mode = this.mode(), lv = [];
      for (var i = 0; i < N; i++) {
        var m = Math.floor(GG.hash2(n * 7 + i, 31, 4703) * MARKS) % MARKS;
        if (m === this.markFor(T[i], mode)) m = (m + 3) % MARKS;
        lv.push(m);
      }
      D.lv = lv; D.lvDay = n;
      return lv;
    },
    matches: function () {
      var T = this.tune()[1], lv = this.levels(), mode = this.mode();
      for (var i = 0; i < N; i++) if (this.noteOf(lv[i], mode) !== T[i]) return false;
      return true;
    },
    /* the next question she can answer, if any */
    question: function () {
      var D = this.data();
      for (var i = 0; i < QS.length; i++) if (!D.q[QS[i].id] && (!QS[i].mode || D.modes[QS[i].mode])) return QS[i];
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
    /* a little table with five bottles and a jug, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 50;
      cv.width = 52 * S; cv.height = 56 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 22, 4.5);
        /* the legs and the top */
        c.fillStyle = '#7a5434'; c.fillRect(-19, -14, 3, 16); c.fillRect(16, -14, 3, 16);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -17, 44, 5);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -18.5, 44, 2.4);
        /* five bottles, each with a little more water than the last */
        for (var i = 0; i < 5; i++) {
          var bx = -17 + i * 6.6, top = -36;
          c.fillStyle = 'rgba(220,238,246,0.85)'; c.fillRect(bx - 2.4, top + 5, 4.8, 13.5); c.fillRect(bx - 1, top, 2, 5.5);
          c.fillStyle = '#5ea8d8'; var h = 2.5 + i * 2.2; c.fillRect(bx - 2, top + 18.2 - h, 4, h);
          c.fillStyle = 'rgba(255,255,255,0.8)'; c.fillRect(bx - 1.8, top + 6, 0.9, 6);
        }
        /* the jug */
        c.fillStyle = '#e8d6b8'; c.fillRect(16, -27, 7, 9);
        c.fillStyle = '#c8b090'; c.fillRect(16, -27, 7, 1.6);
        c.strokeStyle = '#c8b090'; c.lineWidth = 1; c.beginPath(); c.arc(23.5, -22.5, 2.4, -1.4, 1.4); c.stroke();
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 26, y - 50, 52, 56);
      if (this.busy()) {
        var t = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x - 4, sy = y - 44;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      this.data();
      this.open_ = true;
      this.fit();
      this.v = { t0: Date.now(), sel: 0, heard: [0, 0, 0, 0, 0], ring: [-1e9, -1e9, -1e9, -1e9, -1e9], pour: [-1e9, -1e9, -1e9, -1e9, -1e9], pourDir: [1, 1, 1, 1, 1], tuneT: -1e9, said: null, wrong: {}, asked: null };
      /* a finished day shows where every bottle's note is */
      if (this.doneToday()) this.v.heard = [1, 1, 1, 1, 1];
      this.render();
      GG.UI.open('screen-band');
      var body = document.querySelector('#screen-band .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('bb-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('bb-stage');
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
    sound: function (k, delay) {
      var f = TAPF[k];
      if (this.mode() === 'tap') { if (GG.Sfx.bottleTap) GG.Sfx.bottleTap(f, delay); }
      else if (GG.Sfx.bottleBlow) GG.Sfx.bottleBlow(f / 2, delay);
    },
    /* tap (or blow across) bottle i, and say how its note sits */
    play: function (i) {
      var v = this.v;
      if (!v || !(i >= 0 && i < N)) return;
      v.sel = i;
      var lv = this.levels(), mode = this.mode(), k = this.noteOf(lv[i], mode), want = this.tune()[1][i];
      v.heard[i] = 1; v.ring[i] = Date.now();
      this.sound(k);
      var D = this.data();
      if (!D.modes[mode]) { D.modes[mode] = 1; GG.Save.save(); }
      var who = 'Bottle ' + (i + 1);
      if (this.doneToday()) v.said = who + ' plays ' + NOTES[k] + (k === 7 ? ' (the high one)' : '') + '.';
      else if (k === want) {
        var n = 0, T = this.tune()[1];
        for (var j = 0; j < N; j++) if (v.heard[j] && this.noteOf(lv[j], mode) === T[j]) n++;
        v.said = who + ' is just right! ' + (n > 1 ? n + ' of the five sound right so far.' : '');
      } else if (k > want) v.said = mode === 'tap'
        ? who + ' sounds too high. When you tap a bottle, more water makes a lower note, so pour in some water.'
        : who + ' sounds too high. Blowing makes the air in the bottle hum, and more air hums lower, so pour some water out.';
      else v.said = mode === 'tap'
        ? who + ' sounds too low. Pour a little water out: less water makes a tapped bottle ring higher.'
        : who + ' sounds too low. Pour in some water: less air inside makes a higher hum.';
      this.render(true);
    },
    /* pour water into (+1) or out of (-1) the chosen bottle */
    water: function (d) {
      var v = this.v;
      if (!v || this.doneToday()) return;
      var lv = this.levels(), i = v.sel, m = lv[i] + d;
      if (m < 0 || m >= MARKS) { v.said = d > 0 ? 'Bottle ' + (i + 1) + ' is as full as it can go.' : 'Bottle ' + (i + 1) + ' is empty.'; this.render(true); return; }
      lv[i] = m; v.heard[i] = 0; v.pour[i] = Date.now(); v.pourDir[i] = d;
      if (GG.Sfx.water && d > 0) GG.Sfx.water(); else if (GG.Sfx.plop) GG.Sfx.plop();
      GG.Save.save();
      if (this.matches()) { this.win(); return; }
      v.said = (d > 0 ? 'A little more water in bottle ' : 'A little water out of bottle ') + (i + 1) + '. ' + (this.mode() === 'tap' ? 'Tap' : 'Blow across') + ' it to hear its note now.';
      this.render(true);
    },
    /* all five, left to right */
    playAll: function () {
      var v = this.v;
      if (!v) return;
      var lv = this.levels(), mode = this.mode(), now = Date.now();
      for (var i = 0; i < N; i++) { this.sound(this.noteOf(lv[i], mode), i * 0.45); v.ring[i] = now + i * 450; v.heard[i] = 1; }
      if (!this.doneToday()) v.said = this.matches() ? 'That is the tune!' : 'Listen: which bottles land in their rings on the tune card, and which are too high or too low?';
      this.render(true);
    },
    /* the day's tune, played on its own */
    hearTune: function () {
      var v = this.v;
      if (!v) return;
      var T = this.tune()[1];
      for (var i = 0; i < N; i++) this.sound(T[i], i * 0.45);
      v.tuneT = Date.now();
      this.render(true);
    },
    win: function () {
      var v = this.v, D = this.data(), T = this.tune(), mode = this.mode();
      D.day = day(); D.days++;
      D.tunes[T[0]] = 1; D.modes[mode] = 1;
      GG.Save.data.sparkles += PAY_DAY;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      var now = Date.now(), lv = this.levels();
      for (var i = 0; i < N; i++) { this.sound(this.noteOf(lv[i], mode), 0.5 + i * 0.45); v.ring[i] = now + 500 + i * 450; v.heard[i] = 1; }
      v.said = 'All five bottles play \u201c' + T[0] + '\u201d! \u2726 +' + PAY_DAY + '. ' + (mode === 'tap'
        ? 'Next time, you will blow across the tops instead. Will water work the same way?'
        : 'Did you notice? Blowing works the other way round to tapping. Come back tomorrow for another tune.');
      this.render(true);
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
      v.asked = null;
      this.render(true);
    },
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data(), T = this.tune(), mode = this.mode();
      /* after the day's tune, one question a day (if she has not answered them all) */
      if (this.doneToday() && !v.asked) {
        var Q = null, j;
        if (D.qDay === day()) { for (j = 0; j < QS.length; j++) if (QS[j].id === D.qId && !D.q[D.qId]) Q = QS[j]; }
        else { Q = this.question(); if (Q) { D.qDay = day(); D.qId = Q.id; GG.Save.save(); } }
        v.asked = Q;
      }
      if (keepSay && v.said) this.say(v.said);
      else if (this.doneToday()) this.say(v.asked ? 'You have played today\u2019s tune. Here is a question about it.' : 'You have played today\u2019s tune. ' + (this.mode() === 'tap' ? 'Tap' : 'Blow across') + ' the bottles as much as you like, and come back tomorrow for another tune.');
      else if (!D.days) this.say('Five glass bottles and a jug of water. Tap a bottle to hear its note: a dot shows where it is on the tune card. Pour water in or out until every bottle\u2019s dot sits in its ring, and the five will play today\u2019s tune, \u201c' + T[0] + '\u201d.');
      else if (mode === 'blow') this.say('Today you blow across the tops of the bottles instead of tapping them. Does water work the same way? Make the five play \u201c' + T[0] + '\u201d.');
      else this.say('Today you tap the bottles with the spoon again. Make the five play \u201c' + T[0] + '\u201d.');
      this.renderButtons();
      var note = GG.$('bb-note');
      if (note) {
        var got = TUNES.filter(function (t) { return D.tunes[t[0]]; }).length, qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days you played the tune: ' + D.days + '. Tunes played: ' + got + ' of ' + TUNES.length + '. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('bb-facts');
      if (fl && !fl.children.length) GG.BAND_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v, done = this.doneToday(), tap = this.mode() === 'tap';
      var wat = GG.$('bb-water'), play = GG.$('bb-play'), pick = GG.$('bb-pick'), acts = GG.$('bb-acts');
      [wat, play, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (wat) {
        wat.classList.toggle('hidden', done);
        if (!done) {
          add(wat, 'Pour in', '', function () { self.water(1); });
          add(wat, (tap ? 'Tap' : 'Blow across') + ' bottle ' + (v.sel + 1), 'primary', function () { self.play(v.sel); });
          add(wat, 'Pour out', '', function () { self.water(-1); });
        }
      }
      if (play) {
        add(play, 'Hear the tune', '', function () { self.hearTune(); });
        add(play, 'Play all five', '', function () { self.playAll(); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('band-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', done && !Q ? 'primary' : '', function () { GG.UI.close('screen-band'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    /* a tap on the card: a bottle chooses it and plays it */
    tapAt: function (x, y) {
      if (!this.v || y < 160) return;
      for (var i = 0; i < N; i++) if (Math.abs(x - BXS[i]) < 46) { this.play(i); return; }
    },
    /* v1.88.1: nothing on the card is moving: tapping day (blowing shows breath moving), no ring
       of sound going out or still to come, no water pouring, and no tune playing */
    still: function (now) {
      var v = this.v, i;
      if (this.mode() !== 'tap' || now - v.tuneT < N * 450 + 1000) return false;
      for (i = 0; i < N; i++) if (now - v.ring[i] < 1200 || now - v.pour[i] < 700) return false;
      return true;
    },
    draw: function () {
      var v = this.v, cv = GG.$('bb-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, i, now = Date.now();
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var lv = this.levels(), mode = this.mode(), T = this.tune()[1], done = this.doneToday();
      /* the wall behind and the shelf */
      var g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, '#f3e6cc'); g.addColorStop(1, '#e2cfa8');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      /* the tune card: eight lines, one for each note, low at the bottom */
      c.fillStyle = 'rgba(80,50,20,0.18)'; roundRect(c, 18, 12, CW - 32, 146, 10); c.fill();
      c.fillStyle = '#fffdf6'; roundRect(c, 14, 8, CW - 32, 146, 10); c.fill();
      c.font = '800 15px Nunito, sans-serif'; c.textBaseline = 'middle'; c.textAlign = 'center';
      for (i = 0; i < MARKS; i++) {
        c.strokeStyle = 'rgba(90,70,50,0.16)'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(58, ry(i)); c.lineTo(CW - 34, ry(i)); c.stroke();
        c.fillStyle = COLS[i]; c.fillText(NOTES[i], 38, ry(i) + 1);
      }
      for (i = 0; i < N; i++) {
        var x = BXS[i], want = T[i], k = this.noteOf(lv[i], mode);
        /* the ring each bottle's note should land in; it pulses while the tune plays */
        var tp = (now - v.tuneT) / 1000 - i * 0.45, pulse = tp > 0 && tp < 0.45 ? 1 + 0.35 * Math.sin(tp / 0.45 * Math.PI) : 1;
        c.strokeStyle = COLS[want]; c.lineWidth = 3;
        c.beginPath(); c.arc(x, ry(want), 9 * pulse, 0, TAU); c.stroke();
        if (i < N - 1) { c.strokeStyle = 'rgba(90,70,50,0.18)'; c.lineWidth = 2; c.setLineDash([4, 5]); c.beginPath(); c.moveTo(x + 11, ry(want)); c.lineTo(BXS[i + 1] - 11, ry(T[i + 1])); c.stroke(); c.setLineDash([]); }
        /* where the bottle's own note is, once she has heard it */
        if (v.heard[i] && now >= v.ring[i]) {
          c.fillStyle = COLS[k]; ell(c, x, ry(k), 7, 7);
          if (k === want) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(x - 3.5, ry(k)); c.lineTo(x - 1, ry(k) + 3); c.lineTo(x + 4, ry(k) - 3); c.stroke(); }
        }
      }
      c.textAlign = 'left';
      /* the shelf */
      c.fillStyle = '#8a5e36'; c.fillRect(0, SHELF, CW, 14);
      c.fillStyle = '#a87648'; c.fillRect(0, SHELF, CW, 4);
      c.fillStyle = 'rgba(60,40,20,0.3)'; c.fillRect(0, SHELF + 14, CW, 6);
      /* the jug, at the side */
      drawJug(c, 563, SHELF);
      for (i = 0; i < N; i++) drawBottle(c, BXS[i], lv[i], i === v.sel && !done, now - v.ring[i], COLS[this.noteOf(lv[i], mode)], mode, now - v.pour[i], v.pourDir[i]);
      /* how she plays them today */
      c.font = '800 16px Nunito, sans-serif'; c.fillStyle = 'rgba(70,45,20,0.75)'; c.textBaseline = 'middle';
      c.fillText(mode === 'tap' ? 'Tap with the spoon' : 'Blow across the top', 22, 174);
      if (mode === 'tap') drawSpoon(c, 18, 214); else drawBreath(c, 18, 200, now / 1000);
      if (night) { c.fillStyle = 'rgba(20,24,60,0.32)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, 280, 300, 140); }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, cv = GG.$('bb-stage');
      document.querySelectorAll('[data-close="screen-band"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
      if (cv) cv.addEventListener('click', function (e) {
        var r = cv.getBoundingClientRect();
        if (!r.width || !r.height) return;
        self.tapAt((e.clientX - r.left) * CW / r.width, (e.clientY - r.top) * CH / r.height);
      });
    },
    init: function () { this.bind(); }
  };

  function roundRect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  /* the outline of a milk bottle standing at (x, foot) */
  function bottlePath(c, x, foot) {
    var hw = BW / 2, top = foot - BH, sh = top + 46, nk = 13;
    c.beginPath();
    c.moveTo(x - hw + 8, foot); c.quadraticCurveTo(x - hw, foot, x - hw, foot - 8);
    c.lineTo(x - hw, sh + 22); c.bezierCurveTo(x - hw, sh, x - nk, sh - 6, x - nk, top + 12);
    c.lineTo(x - nk, top + 4); c.lineTo(x - nk - 3, top + 2); c.lineTo(x - nk - 3, top - 4); c.lineTo(x + nk + 3, top - 4); c.lineTo(x + nk + 3, top + 2); c.lineTo(x + nk, top + 4);
    c.lineTo(x + nk, top + 12); c.bezierCurveTo(x + nk, sh - 6, x + hw, sh, x + hw, sh + 22);
    c.lineTo(x + hw, foot - 8); c.quadraticCurveTo(x + hw, foot, x + hw - 8, foot); c.closePath();
  }
  /* one bottle: m water marks of water; age since it was played; the colour of its note */
  function drawBottle(c, x, m, sel, age, col, mode, pourAge, pourDir) {
    var foot = SHELF, i;
    if (sel) { c.fillStyle = 'rgba(255,240,170,0.55)'; ell(c, x, foot - 70, 50, 92); }
    /* the ring of sound going out from it */
    if (age >= 0 && age < 900) {
      var k = age / 900;
      c.strokeStyle = col; c.lineWidth = 3;
      for (i = 0; i < 2; i++) {
        var kk = k - i * 0.25;
        if (kk <= 0) continue;
        c.globalAlpha = Math.max(0, 1 - kk);
        if (mode === 'tap') { c.beginPath(); c.ellipse(x, foot - 60, 34 + kk * 40, 50 + kk * 40, 0, 0, TAU); c.stroke(); }
        else { c.beginPath(); c.arc(x, foot - BH - 4, 12 + kk * 34, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
      }
      c.globalAlpha = 1;
    }
    /* the water inside (eight marks; the body holds the first seven, the last one fills the shoulder) */
    var inner = foot - 5, h = m * 15;
    c.save(); bottlePath(c, x, foot); c.clip();
    if (h > 0) {
      var wg = c.createLinearGradient(0, inner - h, 0, inner);
      wg.addColorStop(0, '#8cc8ec'); wg.addColorStop(1, '#4d93c8');
      c.fillStyle = wg; c.fillRect(x - BW, inner - h, BW * 2, h + 6);
      c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillRect(x - BW, inner - h, BW * 2, 2.5);
    }
    /* water pouring in from the jug, or out of the top */
    if (pourAge >= 0 && pourAge < 420) {
      c.fillStyle = 'rgba(120,180,225,0.8)';
      if (pourDir > 0) c.fillRect(x - 3, foot - BH - 10, 6, BH + 10 - h - 5);
      else { var drop = pourAge / 420; c.globalAlpha = 1 - drop; ell(c, x, foot - BH + 8 + drop * 20, 10, 5); c.globalAlpha = 1; }
    }
    c.restore();
    /* the glass */
    bottlePath(c, x, foot);
    c.fillStyle = 'rgba(225,242,250,0.28)'; c.fill();
    c.strokeStyle = 'rgba(120,160,180,0.9)'; c.lineWidth = 2.2; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 3.5;
    c.beginPath(); c.moveTo(x - BW / 2 + 9, foot - 16); c.lineTo(x - BW / 2 + 9, foot - BH + 70); c.stroke();
    /* the water marks */
    c.strokeStyle = 'rgba(70,100,120,0.35)'; c.lineWidth = 1.2;
    for (i = 1; i < MARKS; i++) { var my = inner - i * 15; c.beginPath(); c.moveTo(x + BW / 2 - 12, my); c.lineTo(x + BW / 2 - 4, my); c.stroke(); }
    /* its number */
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#fffaf0'; c.fillText(String(BXS.indexOf(x) + 1), x, foot + 8);
    c.textAlign = 'left';
  }
  function drawJug(c, x, foot) {
    c.fillStyle = 'rgba(60,40,20,0.25)'; ell(c, x + 2, foot - 2, 18, 4);
    c.strokeStyle = '#d6c2a0'; c.lineWidth = 5; c.beginPath(); c.arc(x + 14, foot - 30, 10, -1.3, 1.3); c.stroke();
    c.fillStyle = '#efe0c4';
    c.beginPath(); c.moveTo(x - 14, foot - 2); c.lineTo(x - 15, foot - 50); c.lineTo(x - 20, foot - 57); c.lineTo(x + 14, foot - 57); c.lineTo(x + 15, foot - 2); c.closePath(); c.fill();
    c.fillStyle = '#d6c2a0'; c.fillRect(x - 18, foot - 59, 33, 4);
    c.fillStyle = '#6fb0d8'; ell(c, x - 1, foot - 55, 13, 2.4);
  }
  function drawSpoon(c, x, y) {
    c.save(); c.translate(x, y); c.rotate(-0.3);
    c.fillStyle = '#b8864e'; c.fillRect(0, -3, 46, 6);
    c.fillStyle = '#c99660'; ell(c, 52, 0, 10, 7);
    c.restore();
  }
  function drawBreath(c, x, y, t) {
    c.strokeStyle = 'rgba(110,150,190,0.8)'; c.lineWidth = 3; c.lineCap = 'round';
    for (var i = 0; i < 3; i++) {
      var o = ((t * 30 + i * 22) % 44);
      c.beginPath(); c.moveTo(x + o - 4, y + i * 9); c.quadraticCurveTo(x + o + 10, y + i * 9 - 7, x + o + 22, y + i * 9); c.stroke();
    }
    c.lineCap = 'butt';
  }
  void BD;
})(window.GG = window.GG || {});
