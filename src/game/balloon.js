/* Guin's Garden - v1.87: The static balloon.

   A little stand with a balloon on a string, a woolly jumper on a peg, and
   four things to try it on: scraps of paper, a thin stream of water from a
   tap, an empty can lying on its side, and a second balloon hanging on a
   string. Each day she rubs the balloon on the jumper, then for each thing
   says whether the charged balloon will pull it closer, push it away, or
   do nothing, and holds the balloon near it to see.

   Every fact was checked (December 2026):
   - Royal Institution, "Static magic" activity sheet: rub a balloon on a
     woolly jumper, towel or T-shirt; "some of the negative charge from the
     cloth rubs off on the balloon", so the balloon becomes negative and the
     cloth positive; "Electrons are very, very tiny, much tinier than the
     atoms that make up everything"; "If two things have opposite charges,
     they attract, or pull towards each other", and things with the same
     charge push away from each other; a charged balloon lifts scraps of
     paper and bends a stream of water; going further, it rolls an empty
     soft drink can across the floor, and two charged balloons hung up
     repel each other; "There are no specific risks with this activity".
   - Scientific American, "Bend Water with Static Electricity": rubbing
     moves loose negative charges (electrons) from the hair; "the positively
     charged parts of the water molecules (the hydrogen atoms) are attracted
     to the negative charge", pulling the stream towards it.
   - UC Santa Barbara Physics Circus, "Balloons and Static Electricity":
     static electricity comes from an imbalance of electrical charge; the
     balloon gains electrons and becomes negatively charged; the water
     stream and a metal can are pulled towards it, because the side nearest
     the balloon is left positively charged.
   - Library of Congress, Everyday Mysteries, "How does static electricity
     work?": "All physical objects are made up of atoms"; protons are
     positively charged, electrons negatively charged and neutrons neutral;
     "Static electricity is the result of an imbalance between negative and
     positive charges in an object."
   - McGill University Office for Science and Society, "How can I stop
     getting static shocks?": humidity is the main factor; in drier air the
     charges stay put instead of leaking away, because water is an excellent
     conductor; heating cold winter air indoors makes it drier still.

   How it is drawn is the game's own.

   Sparkles: 1 for each day's four tries, 1 more when all four guesses were
   right, and 1 for each of seven questions answered (one a day, after the
   tries). Saved: Save.data.balloon = { days, right (days with all four
   right), best, day, got (that day's guesses), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the density tower (615 garden frames) */
  var WAIT = 645;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* what the balloon can do to a thing */
  var DOES = [
    { id: 'pull', name: 'Pulls it closer' },
    { id: 'push', name: 'Pushes it away' },
    { id: 'none', name: 'Nothing happens' }
  ];
  /* the four things, in the order she tries them */
  var THINGS = [
    { id: 'paper', name: 'Scraps of paper', does: 'pull',
      says: 'The paper scraps jump up and cling to the balloon. The balloon\u2019s negative charge pulls on the positive charges in the paper.' },
    { id: 'water', name: 'A thin stream of water', does: 'pull',
      says: 'The stream of water bends towards the balloon. The positive parts of the water molecules (the hydrogen atoms) are pulled towards the balloon\u2019s negative charge.' },
    { id: 'can', name: 'An empty can', does: 'pull',
      says: 'The can rolls towards the balloon. The side of the can nearest the balloon is left with a positive charge, and opposite charges attract.' },
    { id: 'balloon', name: 'A second balloon', does: 'push',
      says: 'The second balloon was rubbed on the jumper too, so both balloons have a negative charge. The same charges push each other away.' }
  ];

  var QS = [
    { id: 'electrons', q: 'When you rub a balloon on a woolly jumper, what moves from the jumper onto the balloon?',
      opts: ['Electrons', 'Water', 'Air'], right: 0,
      why: 'Some electrons, tiny bits with a negative charge, rub off the jumper onto the balloon.' },
    { id: 'negative', q: 'After you rub it on the jumper, what charge does the balloon have?',
      opts: ['A negative charge', 'A positive charge', 'No charge at all'], right: 0,
      why: 'The balloon gains electrons, which are negative, so it ends up with a negative charge, and the jumper is left positive.' },
    { id: 'opposite', q: 'What do two things with opposite charges do?',
      opts: ['Pull towards each other', 'Push each other away', 'Nothing at all'], right: 0,
      why: 'Opposite charges attract: they pull towards each other.' },
    { id: 'same', q: 'Two balloons are both rubbed on the same jumper. What do they do when they meet?',
      opts: ['Push each other away', 'Stick together', 'Nothing at all'], right: 0,
      why: 'Both have a negative charge, and the same charges push each other away.' },
    { id: 'water', q: 'Why does a thin stream of water bend towards a charged balloon?',
      opts: ['Its positive parts are pulled towards the balloon', 'The balloon is wet', 'The water is cold'], right: 0,
      why: 'The positive parts of the water molecules, the hydrogen atoms, are pulled towards the balloon\u2019s negative charge.' },
    { id: 'winter', q: 'Why do static shocks happen more on dry winter days?',
      opts: ['Dry air lets the charge build up', 'Snow is full of electricity', 'Cold air is magnetic'], right: 0,
      why: 'Damp air helps the charges leak away. In dry air they stay put and build up.' },
    { id: 'what', q: 'What is static electricity?',
      opts: ['An imbalance of negative and positive charges', 'A kind of magnet', 'Electricity from a battery'], right: 0,
      why: 'Static electricity is the result of an imbalance between negative and positive charges in an object.' }
  ];

  GG.BALLOON_FACTS = [
    'Everything is made of atoms. Inside atoms are protons, which have a positive charge, electrons, which have a negative charge, and neutrons, which have no charge.',
    'Electrons are very, very tiny, much tinier than the atoms that make up everything.',
    'Static electricity is the result of an imbalance between negative and positive charges in an object.',
    'Rubbing a balloon on a woolly jumper moves some electrons from the jumper onto the balloon, so the balloon ends up with a negative charge and the jumper with a positive charge.',
    'Things with opposite charges attract: they pull towards each other. Things with the same charge push each other away.',
    'A charged balloon can lift scraps of paper, bend a thin stream of water and roll an empty can across the floor. Two charged balloons hung up near each other push apart.',
    'The water bends because the positive parts of its molecules, the hydrogen atoms, are pulled towards the balloon\u2019s negative charge.',
    'Static shocks happen more on dry winter days. Damp air helps electric charges leak away, but in dry air they stay put and build up. Heating cold winter air indoors makes it drier still.',
    'Try it with a balloon, a woolly jumper and some scraps of paper. Which things does the charged balloon pull, and which does it push away?'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function doesOf(id) { for (var i = 0; i < DOES.length; i++) if (DOES[i].id === id) return DOES[i]; return null; }
  function ease(k) { return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }

  /* on the card */
  var BX = 300, BY = 150, RUB = 1600, SHOW = 1600;

  /* ------------------------------------------------------------------ */
  var BL = GG.Balloon = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, balloon: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    THINGS: THINGS, DOES: DOES, QS: QS,
    data: function () {
      var d = GG.Save.data;
      if (!d.balloon || typeof d.balloon !== 'object') d.balloon = {};
      var s = d.balloon;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.balloon; return s && typeof s === 'object' ? s : null; },
    doneToday: function () { var D = this.peek(); return !!(D && D.day === day()); },
    canStart: function () { return !this.doneToday(); },
    busy: function () { return this.canStart(); },
    /* the day's guesses so far, { thing id: what she said } */
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextThing: function () { var G = this.got(); for (var i = 0; i < THINGS.length; i++) if (!(THINGS[i].id in G)) return THINGS[i]; return null; },
    score: function (G) { var n = 0; for (var i = 0; i < THINGS.length; i++) if (G[THINGS[i].id] === THINGS[i].does) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(20);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber', 'Cabbage', 'Layers'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(20); return this._spot; }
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
      /* the ring round the house is full by now (twenty-one things to do
         share it), so if no spot is left there the table looks a little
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
      this._spot = found || { x: H.x - 1180, y: H.y + 300 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(20);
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
    labelOf: function () { return ['STATIC', 'balloon']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the static balloon' : 'Tap to look at today\u2019s balloon tries';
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
      GG.UI.toast('Near here there is a balloon and a woolly jumper. Rub the balloon on the jumper, and see what it can pull and push!', 6000);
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
    /* a little stand with a balloon on a string and a woolly jumper on a peg, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 56;
      cv.width = 52 * S; cv.height = 60 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 22, 4.5);
        /* the stand: two posts and a bar */
        c.fillStyle = '#7a5434'; c.fillRect(-18, -40, 3, 42); c.fillRect(15, -40, 3, 42);
        c.fillStyle = '#a87c50'; c.fillRect(-20, -42, 40, 3);
        /* the jumper on a peg */
        c.fillStyle = '#c8433a'; c.fillRect(-14, -38, 12, 13); c.fillRect(-17, -38, 3, 9); c.fillRect(-2, -38, 3, 9);
        c.fillStyle = 'rgba(255,255,255,0.25)'; for (var k = 0; k < 3; k++) c.fillRect(-13 + k * 4, -36, 1, 10);
        /* the balloon on its string */
        c.strokeStyle = 'rgba(80,60,40,0.7)'; c.lineWidth = 0.6;
        c.beginPath(); c.moveTo(8, -39); c.lineTo(8, -24); c.stroke();
        c.fillStyle = '#e8508a'; ell(c, 8, -30, 6, 7);
        c.fillStyle = 'rgba(255,255,255,0.45)'; ell(c, 6, -33, 1.6, 2.2);
        c.fillStyle = '#c83a70'; c.beginPath(); c.moveTo(8, -23.4); c.lineTo(6.6, -21.6); c.lineTo(9.4, -21.6); c.closePath(); c.fill();
        /* a can and some paper scraps at the foot */
        c.fillStyle = '#9aa6b0'; c.fillRect(-6, -6, 9, 5);
        c.fillStyle = '#fffaf0'; c.fillRect(6, -3, 3, 2); c.fillRect(10, -2, 2.5, 2);
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 26, y - 56, 52, 60);
      if (this.busy()) {
        var t = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x, sy = y - 62;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      this.open_ = true;
      this.fit();
      var started = Object.keys(this.got()).length > 0;
      var stage = this.doneToday() ? 'done' : (started ? 'test' : 'rub');
      this.v = { stage: stage, rubT0: 0, showAt: {}, last: null, said: null, asked: null, wrong: {} };
      this.render();
      GG.UI.open('screen-balloon');
      var body = document.querySelector('#screen-balloon .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('bl-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('bl-stage');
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
    rub: function () {
      var v = this.v;
      if (!v || v.stage !== 'rub' || !this.canStart()) return;
      v.stage = 'rubbing'; v.rubT0 = Date.now();
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    /* the rubbing has finished: on to the four things */
    charged: function () {
      var v = this.v;
      if (!v || v.stage !== 'rubbing') return;
      v.stage = 'test';
      v.said = 'Some electrons rubbed off the jumper onto the balloon. Now the balloon has a negative charge, and the jumper a positive one.';
      this.render(true);
    },
    /* say what the balloon will do to the next thing, and try it */
    guess: function (doesId) {
      var v = this.v, T = this.nextThing();
      if (!v || v.stage !== 'test' || !T || !doesOf(doesId) || !this.canStart()) return;
      var D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[T.id] = doesId;
      v.showAt[T.id] = Date.now(); v.last = T.id;
      if (GG.Sfx.click) GG.Sfx.click();
      var right = doesId === T.does;
      v.said = (right ? 'Just as you said! ' : 'Not what you said. ') + T.says;
      if (!this.nextThing()) this.finish();
      else GG.Save.save();
      this.render(true);
    },
    finish: function () {
      var v = this.v, D = this.data(), G = this.got();
      if (this.doneToday()) return;
      var n = this.score(G), all = n === THINGS.length, pay = PAY_DAY + (all ? PAY_GUESS : 0);
      D.days++; D.day = day();
      if (all) D.right++;
      if (n > D.best) D.best = n;
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done';
      v.said = (v.said ? v.said + ' ' : '') + 'That is all four. You said ' + n + ' of 4 right. \u2726 +' + pay + '.';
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
      var T = this.nextThing(), ask = T ? ' Next: ' + T.name.toLowerCase() + '. What will the balloon do?' : '';
      if (v.stage === 'rub') this.say('Rub the balloon on the woolly jumper to give it a charge of static electricity.');
      else if (v.stage === 'rubbing') this.say('Rubbing the balloon on the jumper\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'test' ? ask : (v.asked ? ' And a question about static electricity:' : '')));
      else if (v.stage === 'test') this.say('The balloon still has its charge.' + ask);
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about static electricity:' : 'Those were today\u2019s tries. Come back tomorrow to try again.');
      this.renderButtons();
      var note = GG.$('bl-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of tries: ' + D.days + '. Days with all four right: ' + D.right + '. Best: ' + D.best + ' of 4. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('bl-facts');
      if (fl && !fl.children.length) GG.BALLOON_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('bl-guess'), pick = GG.$('bl-pick'), acts = GG.$('bl-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      var T = this.nextThing();
      if (gs) {
        var showRub = v.stage === 'rub', showTest = v.stage === 'test' && T;
        gs.classList.toggle('hidden', !(showRub || showTest));
        if (showRub) add(gs, 'Rub the balloon on the jumper', 'wide primary', function () { self.rub(); });
        if (showTest) DOES.forEach(function (Dz) { add(gs, Dz.name, '', function () { self.guess(Dz.id); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('balloon-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-balloon'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    /* v1.87.1: nothing on the card is moving (no rubbing, and no thing still being shown) */
    still: function (now) {
      var v = this.v;
      return v.stage !== 'rubbing' && !(v.last && v.showAt[v.last] && now - v.showAt[v.last] < SHOW + 1200);
    },
    draw: function () {
      var v = this.v, cv = GG.$('bl-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the wall and the table */
      c.fillStyle = '#e9eef2'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(120,140,160,0.10)';
      for (i = 0; i < 6; i++) c.fillRect(0, 26 + i * 52, CW, 2);
      c.fillStyle = '#a87c50'; c.fillRect(0, 336, CW, CH - 336);
      c.fillStyle = '#c49a68'; c.fillRect(0, 336, CW, 6);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      var G = this.got(), charged = v.stage !== 'rub';
      /* the jumper on its peg, on the left */
      drawJumper(c, 110, 120, v.stage === 'rubbing' ? 0.5 : (charged ? 1 : 0));
      /* which thing is on show: the one just tried, while it shows, else the next */
      var T = this.nextThing(), showId = null, k = 1;
      if (v.last && v.showAt[v.last] && now - v.showAt[v.last] < SHOW + 900) { showId = v.last; k = clamp01((now - v.showAt[v.last]) / SHOW); }
      else if (T && v.stage !== 'done') { showId = T.id; k = -1; }
      else if (v.last) showId = v.last;
      else if (v.stage === 'done') showId = THINGS[THINGS.length - 1].id;
      /* the balloon: over the jumper while rubbing, then held near the thing */
      var bx = 300, by = 150;
      if (v.stage === 'rubbing') {
        var r = clamp01((now - v.rubT0) / RUB);
        bx = 150 + Math.sin(r * TAU * 3) * 26; by = 150;
        if (r >= 1) this.charged();
      }
      var trying = showId && k >= 0;
      if (trying) { var a = ease(clamp01(k * 3)); bx = 300 + (370 - 300) * a; by = 150 + (222 - 150) * a; }
      drawThing(c, showId, trying ? k : 0, bx, by, now);
      drawBalloon(c, bx, by, charged && v.stage !== 'rubbing' ? 1 : (v.stage === 'rubbing' ? clamp01((now - v.rubT0) / RUB) : 0), '#e8508a', 0);
      /* little minus signs hopping from the jumper to the balloon while rubbing */
      if (v.stage === 'rubbing') {
        c.font = '800 16px Nunito, sans-serif'; c.fillStyle = '#2a5fa8';
        for (i = 0; i < 4; i++) {
          var ph = ((now - v.rubT0) / 500 + i / 4) % 1;
          c.fillText('\u2013', 120 + (bx - 120) * ph, 150 - Math.sin(ph * Math.PI) * 30);
        }
      }
      /* her four guesses along the top, with a tick or a cross once tried */
      c.font = '800 12px Nunito, sans-serif';
      for (i = 0; i < THINGS.length; i++) {
        var th = THINGS[i], tx = 380 + i * 54, has = th.id in G, done = has && (!(th.id === v.last && k < 1));
        c.fillStyle = th.id === showId ? 'rgba(240,176,48,0.35)' : 'rgba(255,255,255,0.6)';
        c.fillRect(tx - 24, 14, 48, 34);
        c.fillStyle = '#4a3a28'; c.fillText(['Paper', 'Water', 'Can', 'Balloon'][i], tx, 24);
        if (done) {
          var ok = G[th.id] === th.does;
          c.fillStyle = ok ? '#4a9a3a' : '#b0583a'; c.fillText(ok ? '\u2713' : '\u2717', tx, 39);
        }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-balloon"]').forEach(function (e) {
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

  /* the woolly jumper on its peg; plus signs once it has given up electrons */
  function drawJumper(c, x, y, plus) {
    c.fillStyle = '#7a5434'; c.fillRect(x - 4, y - 70, 8, 16);
    c.fillStyle = '#c8433a';
    c.fillRect(x - 44, y - 56, 88, 110);
    c.fillRect(x - 70, y - 56, 28, 70); c.fillRect(x + 42, y - 56, 28, 70);
    c.fillStyle = '#a8352e'; c.fillRect(x - 44, y + 44, 88, 10); c.fillRect(x - 70, y + 6, 28, 8); c.fillRect(x + 42, y + 6, 28, 8);
    c.fillStyle = 'rgba(255,255,255,0.18)';
    for (var i = 0; i < 7; i++) c.fillRect(x - 38 + i * 12, y - 48, 3, 88);
    c.fillStyle = '#8a2a24'; ell(c, x, y - 56, 16, 6);
    if (plus > 0) {
      c.globalAlpha = plus; c.font = '800 16px Nunito, sans-serif'; c.fillStyle = '#fff6d0';
      [[-22, -20], [16, -8], [-8, 18], [24, 30], [-26, 34]].forEach(function (p) { c.fillText('+', x + p[0], y + p[1]); });
      c.globalAlpha = 1;
    }
  }
  /* a balloon on its string; minus signs once it has its charge */
  function drawBalloon(c, x, y, minus, col, tilt, hung) {
    c.save(); c.translate(x, y); c.rotate((tilt || 0) + (hung ? Math.PI : 0));
    c.strokeStyle = 'rgba(80,60,40,0.7)'; c.lineWidth = 1.5;
    if (!hung) {
      c.beginPath(); c.moveTo(0, 38); c.quadraticCurveTo(6, 62, -2, 90); c.stroke();
      /* a hand holding the string */
      c.fillStyle = '#f2c6a0'; ell(c, -2, 96, 9, 8); c.fillRect(-14, 92, 8, 8);
      c.fillStyle = '#5fa8d8'; c.fillRect(-30, 89, 17, 14);
    }
    c.fillStyle = col; ell(c, 0, 0, 30, 36);
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.beginPath(); c.moveTo(0, 36); c.lineTo(-6, 44); c.lineTo(6, 44); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.45)'; ell(c, -10, -14, 6, 10, -0.4);
    if (minus > 0) {
      c.globalAlpha = minus; c.font = '800 18px Nunito, sans-serif'; c.fillStyle = '#ffffff';
      [[-12, 4], [8, -10], [10, 14], [-4, 22], [14, 0]].forEach(function (p) { c.fillText('\u2013', p[0], p[1]); });
      c.globalAlpha = 1;
    }
    c.restore();
  }
  /* the thing being tried: k is -1 waiting, 0 to 1 while the balloon does its work */
  function drawThing(c, id, k, bx, by, now) {
    var e = ease(clamp01((k - 0.3) / 0.7)), i;
    if (id === 'paper') {
      for (i = 0; i < 6; i++) {
        var px = 400 + i * 16 - 10, py = 330 - (i % 2) * 3;
        var tx = bx - 14 + (i % 3) * 14, ty = by + 34 + Math.floor(i / 3) * 6;
        var x = px + (tx - px) * e, y = py + (ty - py) * e;
        c.fillStyle = '#fffaf0'; c.fillRect(x - 5, y - 3, 10, 6);
        c.fillStyle = 'rgba(120,110,90,0.35)'; c.fillRect(x - 5, y + 2, 10, 1);
      }
    } else if (id === 'water') {
      /* a tap on the right, running a thin stream into a bowl */
      c.fillStyle = '#a9b4bc'; c.fillRect(470, 90, 130, 14); c.fillRect(447, 90, 26, 14); c.fillRect(448, 100, 14, 22);
      c.fillStyle = '#c6cfd6'; c.fillRect(470, 92, 130, 3); c.fillRect(492, 78, 8, 12); c.fillRect(482, 74, 28, 6);
      c.fillStyle = '#7aa0b8'; c.fillRect(420, 318, 70, 18);
      c.fillStyle = '#8cc4f0'; c.fillRect(424, 318, 62, 4);
      var bend = (k >= 0 ? e : 0) * 34;
      c.strokeStyle = '#5aa8e6'; c.lineWidth = 4; c.lineCap = 'round';
      c.beginPath(); c.moveTo(455, 122); c.quadraticCurveTo(455 - bend * 1.6, 220, 455 - bend * 0.4, 318); c.stroke();
    } else if (id === 'can') {
      /* an empty can lying on its side, seen end on, rolling towards the balloon */
      var cx = 500 - 80 * e, turn = -(80 * e) / 18;
      c.fillStyle = 'rgba(30,20,10,0.18)'; ell(c, cx, 336, 18, 3);
      c.fillStyle = '#9aa6b0'; ell(c, cx, 318, 18, 18);
      c.fillStyle = '#d8dee2'; ell(c, cx, 318, 14, 14);
      c.fillStyle = '#b8c2c8'; ell(c, cx, 318, 10, 10);
      c.fillStyle = '#c94a4a'; ell(c, cx + Math.cos(turn) * 12, 318 + Math.sin(turn) * 12, 3, 3);
    } else if (id === 'balloon') {
      /* the second balloon hangs from a hook and swings away */
      var sw = (k >= 0 ? e : 0) * 0.55;
      c.strokeStyle = '#7a5434'; c.lineWidth = 3; c.beginPath(); c.moveTo(452, 58); c.lineTo(488, 58); c.moveTo(470, 58); c.lineTo(470, 64); c.stroke();
      c.save(); c.translate(470, 64); c.rotate(-sw);
      c.strokeStyle = 'rgba(80,60,40,0.7)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 110); c.stroke();
      c.restore();
      drawBalloon(c, 470 + Math.sin(sw) * 146, 64 + Math.cos(sw) * 146, 1, '#6a8ae8', -sw, true);
    }
    void now;
  }
  void BL;
})(window.GG = window.GG || {});
