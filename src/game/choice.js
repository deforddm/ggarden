/* Guin's Garden - v1.79: The pill bug choice box.

   Near the house there is a table with a shallow tray: a choice box, as
   scientists call it. Each day there is one question about pill bugs. She
   sets the tray up as a fair test (only the one thing different between
   its two sides), says where she thinks most of them will go, puts ten
   pill bugs in the middle and watches. Then she counts them, and they go
   back under their log.

   Every fact was checked (December 2026):
   - Nuffield Foundation, "Woodlice habitats - Practical guidance": woodlice
     "move around more in bright, dry conditions and slow down when they
     reach a darker, damper area"; "Woodlice will settle in brightly-lit
     areas as long as the air around them is damp"; "Place 10-20 woodlice in
     the choice chamber."
   - Missouri Department of Conservation, "Pillbugs and Sowbugs (Land
     Isopods)": "Land-dwelling members of the crustacean order Isopoda";
     their closest relatives include "the decapods (crayfish, crabs,
     lobsters, prawns, and shrimp)"; they breathe with gills, which must
     stay wet; "The underside of the body is especially vulnerable to drying
     out"; "7 pairs of walking legs"; a pillbug can "roll itself into a
     ball", sowbugs "cannot roll into a ball, but they have two short,
     pointy "tails""; eating rotting wood, decaying plants and fungi, they
     "contribute to decomposition and soil fertility".
   - Clemson Cooperative Extension, Home & Garden Information Center
     (pillbugs and sowbugs): "They are not insects but crustaceans"; "They
     breathe with gill-like structures and require moist conditions to
     survive"; "They are nocturnal, coming out at night to feed on decaying
     plants."

   How the pill bugs move on the card is a model of what the Nuffield
   guidance describes: each one wanders, faster and turning more where it is
   dry and light, slowly where it is damp and dark, so over a few minutes
   they gather where they slow down. The model is the game's own; its
   numbers are not measured ones.

   Sparkles: 1 for each day's test, and 1 more when she said beforehand
   where most of them would go. Saved: Save.data.pillbox = { days, day,
   right, tests (the questions done), hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the bottle band (405 garden frames) */
  var WAIT = 435;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, BUGS = 10, SIM = 140, PLAY = 10;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* the tray on the card */
  var TX = 40, TY = 56, TW = 520, TH = 290, MID = TX + TW / 2;

  /* the three questions, one a day in turn */
  var TESTS = [
    { id: 'wet', q: 'Do pill bugs like damp or dry?',
      how: 'Put wet paper on one side only, and cover both sides or neither, so the only difference is damp or dry.',
      opts: ['The damp side', 'The dry side', 'About the same'] },
    { id: 'dark', q: 'Do pill bugs like dark or light?',
      how: 'Cover one side only, and keep both sides dry (or both damp), so the only difference is dark or light.',
      opts: ['The dark side', 'The light side', 'About the same'] },
    { id: 'both', q: 'Which matters more to pill bugs: damp or dark?',
      how: 'Make one side damp but light, and the other side dry but dark.',
      opts: ['The damp, light side', 'The dry, dark side', 'About the same'] }
  ];

  GG.PILLBOX_FACTS = [
    'Pill bugs are not insects. They are crustaceans, and their closest relatives include crabs, lobsters, crayfish, prawns and shrimp.',
    'Pill bugs breathe with gills, which have to stay wet. That is why they live in damp places, under logs, stones and dead leaves.',
    'In dry, bright places pill bugs walk about more. When they reach somewhere darker and damper they slow down, so that is where they end up.',
    'If the air is damp enough, pill bugs will even settle where it is light. Damp matters to them most of all.',
    'Pill bugs have seven pairs of walking legs. A pill bug can roll itself into a ball; its cousin the sow bug cannot, and has two short tails instead.',
    'Pill bugs come out at night to eat rotting wood, dead leaves and fungi. That helps turn them back into rich soil.',
    'A fair test changes only one thing at a time. If the damp side were also the dark side, you could not tell which one the pill bugs chose.',
    'Scientists who do this test with a choice box use ten or twenty animals, and put them back where they found them afterwards.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }

  /* ---------- the model ---------- */
  /* how much a pill bug wants to move on: low where it is damp, lower
     still where it is dark too; where it is damp, the light makes little
     difference (Nuffield: they settle in the light if the air is damp) */
  function unease(wet, dark) { return wet ? (dark ? 0.02 : 0.025) : (dark ? 0.25 : 1); }
  function Sim(seed, setL, setR) {
    this.rnd = GG.mulberry32(seed >>> 0);
    this.t = 0; this.L = setL; this.R = setR;
    this.bugs = [];
    for (var i = 0; i < BUGS; i++) {
      this.bugs.push({ x: MID + (this.rnd() - 0.5) * 50, y: TY + TH / 2 + (this.rnd() - 0.5) * 90, a: this.rnd() * TAU, moved: 0, rest: false });
    }
  }
  Sim.DT = 1 / 20;
  Sim.prototype.side = function (x) { return x < MID ? this.L : this.R; };
  Sim.prototype.step = function () {
    var dt = Sim.DT, r = this.rnd;
    for (var i = 0; i < this.bugs.length; i++) {
      var b = this.bugs[i], s = this.side(b.x), u = unease(s.wet, s.dark);
      /* now and then it stops for a while: often, and for long, where it
         is at ease; never where it is dry and light */
      if (b.rest) { if (r() < u * 0.6 * dt) b.rest = false; else continue; }
      else if (r() < (1 - u) * 0.12 * dt) { b.rest = true; continue; }
      /* a turn now and then, more often where it is uneasy */
      var g = (r() + r() + r() - 1.5) * 2;
      b.a += g * (0.6 + 3.2 * u) * Math.sqrt(dt);
      var v = 6 + 60 * u;
      b.x += Math.cos(b.a) * v * dt; b.y += Math.sin(b.a) * v * dt; b.moved += v * dt;
      /* the walls of the tray: it turns along them */
      if (b.x < TX + 10) { b.x = TX + 10; b.a = Math.PI - b.a; }
      if (b.x > TX + TW - 10) { b.x = TX + TW - 10; b.a = Math.PI - b.a; }
      if (b.y < TY + 10) { b.y = TY + 10; b.a = -b.a; }
      if (b.y > TY + TH - 10) { b.y = TY + TH - 10; b.a = -b.a; }
    }
    this.t += dt;
  };
  Sim.prototype.runTo = function (T) { while (this.t + 1e-9 < T) this.step(); };
  Sim.prototype.count = function () { var n = 0; for (var i = 0; i < this.bugs.length; i++) if (this.bugs[i].x < MID) n++; return [n, this.bugs.length - n]; };

  /* ------------------------------------------------------------------ */
  var PB = GG.Choice = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, pillbox: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TESTS: TESTS, Sim: Sim, SIM: SIM, PLAY: PLAY,
    data: function () {
      var d = GG.Save.data;
      if (!d.pillbox || typeof d.pillbox !== 'object') d.pillbox = {};
      var s = d.pillbox;
      if (!s.tests || typeof s.tests !== 'object') s.tests = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      return s;
    },
    peek: function () { var s = GG.Save.data.pillbox; return s && typeof s === 'object' ? s : null; },
    doneToday: function () { var D = this.peek(); return !!D && D.day === day(); },
    busy: function () { return !this.doneToday(); },

    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(13);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(13); return this._spot; }
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i, others = [];
      /* a small table: it keeps a little over half as far from the others
         as they keep from each other (at half, it stood right behind the
         seed tower; at 0.6 nothing was left) */
      var add = function (o, r) { if (o) others.push([o.x, o.y, r * 0.55]); };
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
      this._spot = found || { x: H.x - 760, y: H.y - 300 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(13);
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
    labelOf: function () { return ['PILL BUGS', 'damp or dry?']; },
    promptOf: function () { return this.doneToday() ? 'Tap to look at the choice box' : 'Tap for today\u2019s pill bug test'; },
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
      GG.UI.toast('Near the house there is a tray called a choice box. Can you find out what pill bugs like?', 6000);
    },

    /* ---------- the day's test ---------- */
    /* the three questions in turn, by how many days she has done */
    test: function () {
      var D = this.peek();
      var n = D ? (D.days | 0) - (D.day === day() ? 1 : 0) : 0;
      return TESTS[((n % 3) + 3) % 3];
    },
    /* is the tray a fair test of the question? returns '' if so, or what is wrong */
    fair: function (T, L, R) {
      if (T.id === 'wet') {
        if (L.wet === R.wet) return L.wet ? 'Both sides are damp. Take the wet paper off one side.' : 'Both sides are dry. Put wet paper on one side.';
        if (L.dark !== R.dark) return 'One side is covered and the other is not, so that is two differences. Cover both sides or neither.';
        return '';
      }
      if (T.id === 'dark') {
        if (L.dark === R.dark) return L.dark ? 'Both sides are covered. Take the cover off one side.' : 'Neither side is covered. Cover one side.';
        if (L.wet !== R.wet) return 'One side is damp and the other is dry, so that is two differences. Make them both dry, or both damp.';
        return '';
      }
      if (L.wet === R.wet) return 'Put wet paper on one side only.';
      if (L.dark === R.dark) return 'Cover one side only.';
      if ((L.wet && L.dark) || (R.wet && R.dark)) return 'Today the damp side should be light, and the dry side dark. Move the cover to the dry side.';
      return '';
    },
    /* which side a guess means: 0 left, 1 right, 2 same */
    sideOf: function (T, k, L, R) {
      if (k === 2) return 2;
      var want = k === 0;   // the first answer is the damp (or dark) side
      if (T.id === 'dark') return (L.dark === want) ? 0 : 1;
      return (L.wet === want) ? 0 : 1;
    },
    /* where most of them ended up: 0 left, 1 right, 2 about the same */
    outcome: function (c) { return c[0] >= 6 ? 0 : (c[1] >= 6 ? 1 : 2); },
    seedOf: function (L, R) { return (day() * 131 + (L.wet ? 1 : 0) + (L.dark ? 2 : 0) + (R.wet ? 4 : 0) + (R.dark ? 8 : 0)) * 7919 + 17; },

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
    /* a low table with a tray on it, half of it under a cover, painted once */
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
        /* the tray: damp paper on the left, a cover over the right */
        c.fillStyle = '#e9edf0'; c.fillRect(-17, -24, 34, 8);
        c.fillStyle = '#9fb3c4'; c.fillRect(-15.5, -22.8, 15, 5.6);
        c.fillStyle = '#e8d8b0'; c.fillRect(0.5, -22.8, 15, 5.6);
        c.fillStyle = 'rgba(50,40,30,0.75)'; c.fillRect(0, -25.5, 18, 6);
        c.fillStyle = '#5c5c68'; ell(c, -9, -20, 1.6, 1); ell(c, -5, -19, 1.6, 1);
        /* a log beside it, where they live */
        c.fillStyle = '#6e4a2a'; c.fillRect(-26, -6, 12, 5);
        c.fillStyle = '#c9a574'; ell(c, -26, -3.5, 1.6, 2.5);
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
      /* the tray starts plain: both sides dry and open */
      this.v = { t0: Date.now(), L: { wet: false, dark: false }, R: { wet: false, dark: false }, stage: this.doneToday() ? 'done' : 'set', guess: -1, sim: null, run0: 0, said: null, counts: null };
      if (this.doneToday() && D.last) { this.v.L = { wet: !!D.last.L.wet, dark: !!D.last.L.dark }; this.v.R = { wet: !!D.last.R.wet, dark: !!D.last.R.dark }; this.v.counts = D.last.c; }
      this.render();
      GG.UI.open('screen-pillbox');
      var body = document.querySelector('#screen-pillbox .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('pb-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('pb-stage');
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

    /* ---------- what she does ---------- */
    toggle: function (side, what) {
      var v = this.v;
      if (!v || v.stage !== 'set') return;
      var S = side === 'L' ? v.L : v.R;
      S[what] = !S[what];
      if (GG.Sfx.click) GG.Sfx.click();
      v.said = null;
      this.render();
    },
    /* the tray is ready: now she says where they will go */
    ready: function () {
      var v = this.v, T = this.test();
      if (!v || v.stage !== 'set') return;
      var bad = this.fair(T, v.L, v.R);
      if (bad) { v.said = 'Not a fair test yet. ' + bad; this.render(true); return; }
      v.stage = 'guess';
      v.said = 'A fair test! Now, before you put the pill bugs in: where do you think most of them will be in a few minutes?';
      this.render(true);
    },
    guess: function (k) {
      var v = this.v;
      if (!v || v.stage !== 'guess') return;
      v.guess = k;
      v.stage = 'run';
      v.sim = new Sim(this.seedOf(v.L, v.R), v.L, v.R);
      v.run0 = Date.now();
      if (GG.Sfx.place) GG.Sfx.place();
      v.said = 'Ten pill bugs go in the middle of the tray. Watch where they wander, and where they slow down.';
      this.render(true);
    },
    /* the run, moved on to now; at the end, the count */
    tick: function (now) {
      var v = this.v;
      if (!v || v.stage !== 'run' || !v.sim) return;
      var t = Math.min(SIM, ((now || Date.now()) - v.run0) / 1000 * SIM / PLAY);
      v.sim.runTo(t);
      if (t >= SIM) this.finish();
    },
    finish: function () {
      var v = this.v, T = this.test();
      if (!v || v.stage !== 'run') return;
      v.sim.runTo(SIM);
      var c = v.sim.count(), out = this.outcome(c), mine = this.sideOf(T, v.guess, v.L, v.R);
      var D = this.data();
      D.day = day(); D.days++;
      D.tests[T.id] = 1;
      D.last = { L: { wet: v.L.wet, dark: v.L.dark }, R: { wet: v.R.wet, dark: v.R.dark }, c: c };
      var pay = PAY_DAY, right = mine === out;
      if (right) { D.right++; pay += PAY_GUESS; }
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.counts = c; v.stage = 'done';
      var name = function (S) { return (S.wet ? 'damp' : 'dry') + (S.dark ? ', dark' : (T.id === 'dark' || T.id === 'both' ? ', light' : '')) + ' side'; };
      var most = out === 2 ? 'about the same on each side' : 'most on the ' + name(out === 0 ? v.L : v.R);
      /* both sides damp: the light made less difference (Nuffield) */
      var damp = T.id === 'dark' && v.L.wet && v.R.wet && out !== (v.L.dark ? 0 : 1)
        ? ' With both sides damp, the light made less difference: pill bugs will settle even in the light if it is damp.' : '';
      v.said = c[0] + ' on the left, ' + c[1] + ' on the right: ' + most + '. ' +
        (right ? 'Just as you said! \u2726 +' + pay + '.' : 'Not what you said, but now you know. \u2726 +' + pay + '.') + damp +
        ' The pill bugs go back under their log. Come back tomorrow for another question.';
      this.render(true);
    },
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data(), T = this.test();
      if (keepSay && v.said) this.say(v.said);
      else if (v.stage === 'done') this.say(v.counts ? 'Today\u2019s test is done: ' + v.counts[0] + ' on the left, ' + v.counts[1] + ' on the right. Come back tomorrow for another question.' : 'Today\u2019s test is done. Come back tomorrow for another question.');
      else if (v.stage === 'set') this.say('Today\u2019s question: ' + T.q + ' ' + T.how);
      var q = GG.$('pb-q');
      if (q) q.textContent = T.q;
      this.renderButtons();
      var note = GG.$('pb-note');
      if (note) note.textContent = 'Tests done: ' + D.days + '. Times you said where they would go: ' + D.right + '.';
      var fl = GG.$('pb-facts');
      if (fl && !fl.children.length) GG.PILLBOX_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v, T = this.test();
      var set = GG.$('pb-set'), gs = GG.$('pb-guess'), acts = GG.$('pb-acts');
      [set, gs, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (set) {
        set.classList.toggle('hidden', v.stage !== 'set');
        if (v.stage === 'set') {
          add(set, v.L.wet ? 'Dry the left' : 'Wet the left', '', function () { self.toggle('L', 'wet'); });
          add(set, v.R.wet ? 'Dry the right' : 'Wet the right', '', function () { self.toggle('R', 'wet'); });
          add(set, v.L.dark ? 'Uncover the left' : 'Cover the left', '', function () { self.toggle('L', 'dark'); });
          add(set, v.R.dark ? 'Uncover the right' : 'Cover the right', '', function () { self.toggle('R', 'dark'); });
          add(set, 'The tray is ready', 'primary wide', function () { self.ready(); });
        }
      }
      if (gs) {
        gs.classList.toggle('hidden', v.stage !== 'guess');
        if (v.stage === 'guess') T.opts.forEach(function (o, k) { add(gs, o, '', function () { self.guess(k); }); });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' ? 'primary' : '', function () { GG.UI.close('screen-pillbox'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    /* v1.87.1: nothing on the card is moving (the pill bugs are only walking during a run) */
    still: function () { return this.v.stage !== 'run'; },
    draw: function () {
      var v = this.v, cv = GG.$('pb-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the table */
      c.fillStyle = '#b88a58'; c.fillRect(0, 0, CW, CH);
      c.strokeStyle = 'rgba(120,80,40,0.25)'; c.lineWidth = 2;
      for (i = 0; i < 9; i++) { c.beginPath(); c.moveTo(0, 22 + i * 46); c.bezierCurveTo(200, 14 + i * 46, 400, 32 + i * 46, CW, 24 + i * 46); c.stroke(); }
      /* the tray */
      c.fillStyle = 'rgba(60,40,20,0.3)'; roundRect(c, TX - 6, TY - 2, TW + 16, TH + 16, 14); c.fill();
      c.fillStyle = '#f1f4f6'; roundRect(c, TX - 10, TY - 10, TW + 20, TH + 20, 14); c.fill();
      drawHalf(c, TX, TY, TW / 2, TH, v.L, now);
      drawHalf(c, MID, TY, TW / 2, TH, v.R, now);
      c.strokeStyle = 'rgba(80,90,100,0.45)'; c.lineWidth = 2; c.setLineDash([8, 7]);
      c.beginPath(); c.moveTo(MID, TY); c.lineTo(MID, TY + TH); c.stroke(); c.setLineDash([]);
      /* the pill bugs */
      var bugs = v.sim ? v.sim.bugs : null;
      if (!bugs && v.stage === 'done' && v.counts) bugs = restBugs(v.counts);
      if (bugs) for (i = 0; i < bugs.length; i++) drawBug(c, bugs[i].x, bugs[i].y, bugs[i].a, bugs[i].moved || 0);
      /* the covers go over them, a little see-through so she can watch */
      if (v.L.dark) drawCover(c, TX, TY, TW / 2, TH);
      if (v.R.dark) drawCover(c, MID, TY, TW / 2, TH);
      /* labels and, at the end, the count */
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      var lab = function (S) { return (S.wet ? 'damp' : 'dry') + ' \u00b7 ' + (S.dark ? 'dark' : 'light'); };
      c.fillStyle = 'rgba(60,35,15,0.85)';
      c.fillText(lab(v.L), TX + TW / 4, TY - 30); c.fillText(lab(v.R), MID + TW / 4, TY - 30);
      if (v.counts && v.stage === 'done') {
        c.font = '800 30px Nunito, sans-serif';
        [[v.counts[0], TX + TW / 4], [v.counts[1], MID + TW / 4]].forEach(function (p) {
          c.fillStyle = 'rgba(255,252,240,0.9)'; ell(c, p[1], TY + TH + 30, 26, 20);
          c.fillStyle = '#4a3018'; c.fillText(String(p[0]), p[1], TY + TH + 31);
        });
      } else if (v.stage === 'run' && v.sim) {
        /* how long until she counts them */
        var k = Math.min(1, v.sim.t / SIM), bw = 260;
        c.fillStyle = 'rgba(255,252,240,0.7)'; roundRect(c, CW / 2 - bw / 2, TY + TH + 22, bw, 14, 7); c.fill();
        c.fillStyle = '#7aa95a'; roundRect(c, CW / 2 - bw / 2, TY + TH + 22, Math.max(14, bw * k), 14, 7); c.fill();
      }
      c.textAlign = 'left';
      if (night) { c.fillStyle = 'rgba(20,24,60,0.32)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-pillbox"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };

  function roundRect(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  /* one half of the tray: dry sand-coloured paper, or wet paper towel */
  function drawHalf(c, x, y, w, h, S) {
    c.fillStyle = S.wet ? '#a9bccb' : '#eadcb8';
    c.fillRect(x, y, w, h);
    c.strokeStyle = S.wet ? 'rgba(70,100,130,0.25)' : 'rgba(150,120,70,0.18)'; c.lineWidth = 1;
    for (var i = 1; i < 12; i++) { c.beginPath(); c.moveTo(x + 4, y + i * h / 12); c.lineTo(x + w - 4, y + i * h / 12 + (i % 2 ? 2 : -2)); c.stroke(); }
    if (S.wet) {
      c.fillStyle = 'rgba(255,255,255,0.35)';
      for (i = 0; i < 9; i++) ell(c, x + 20 + ((i * 53) % (w - 40)), y + 24 + ((i * 97) % (h - 48)), 6, 3.5);
    }
  }
  /* a dark card over one half */
  function drawCover(c, x, y, w, h) {
    c.fillStyle = 'rgba(40,30,25,0.58)'; c.fillRect(x, y, w, h);
    c.strokeStyle = 'rgba(30,20,15,0.8)'; c.lineWidth = 3; c.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
  }
  /* a pill bug from above: a grey oval in bands, feelers in front, legs that move as it walks */
  function drawBug(c, x, y, a, moved) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.strokeStyle = '#3c3c46'; c.lineWidth = 1.1;
    var ph = moved * 0.6;
    for (var i = 0; i < 4; i++) {
      var lx = -4 + i * 2.8, sw = Math.sin(ph + i * 1.3) * 1.6;
      c.beginPath(); c.moveTo(lx, -3.5); c.lineTo(lx + sw, -6.5); c.moveTo(lx, 3.5); c.lineTo(lx - sw, 6.5); c.stroke();
    }
    c.beginPath(); c.moveTo(7, -1.5); c.lineTo(12, -4.5); c.moveTo(7, 1.5); c.lineTo(12, 4.5); c.stroke();
    c.fillStyle = '#6b6b78'; ell(c, 0, 0, 8, 5);
    c.strokeStyle = 'rgba(40,40,50,0.6)'; c.lineWidth = 0.9;
    for (i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 2.6, -4.6); c.lineTo(i * 2.6, 4.6); c.stroke(); }
    c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, -1, -2, 5, 1.4);
    c.restore();
  }
  /* where they lie when she comes back to a test already done */
  function restBugs(cn) {
    var out = [], r = GG.mulberry32(4401);
    for (var s = 0; s < 2; s++) for (var i = 0; i < cn[s]; i++) {
      out.push({ x: (s ? MID : TX) + 26 + r() * (TW / 2 - 52), y: TY + 26 + r() * (TH - 52), a: r() * TAU, moved: 0 });
    }
    return out;
  }
  void PB;
})(window.GG = window.GG || {});
