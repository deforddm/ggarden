/* Guin's Garden - v1.92: The cup telephone.

   Two paper cups joined by a long string, each on a little post. Each day
   there are three tries: the string pulled tight, the string sagging in
   the middle, and the string tight again but pinched in the middle by a
   hand. Before each one she says whether her friend at the far cup will
   hear what she says, then speaks into her cup and watches the sound
   travel (or not) along the string. It is a game about how sound travels.

   Every fact was checked (December 2026):
   - Scientific American, "Talk through a String Telephone" (Bring Science
     Home): "your voice vibrated the air inside of the cup, which in turn
     made the bottom of the cup vibrate"; "These vibrations were transferred
     to the string and then into the bottom of your partner's cup"; "When
     the string goes slack, the vibrations dissipate more easily and get
     lost along the way"; "the particles in air are spread out from one
     another more than particles in a liquid or solid"; it is made with
     paper cups and cotton string or fishing line 10 to 30 feet long.
   - Let's Talk Science, "Paper cup phone" (hands-on activity): string
     through the hole in the bottom of each cup, taped inside; "Sound energy
     travels in waves, The waves need to travel through something (like air
     or water)"; "When you pull the string tight on your phone, the sound
     waves can travel easily along the string"; "If the string is loose or
     someone touches the string, the sound waves spread out as they travel
     and the person with the cup to their ear doesn't hear what was said";
     to test a loose string, "have your partner walk a little closer to you
     so the string sags in the middle a bit".
   - NASA, "Sound on a String" (educator guide): "the string must be pulled
     tightly for the vibration to travel through it"; "sound cannot travel
     through the vacuum of space".

   How it is drawn is the game's own: a picture of what happens, not a
   measurement.

   Sparkles: 1 for each day's three tries, 1 more when all three guesses
   were right, and 1 for each of seven questions answered (one a day, after
   the tries). Saved: Save.data.tele = { days, right (days with all three
   right), best, day, got (that day's guesses), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the helicopter drop */
  var WAIT = 735;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1;
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* what she can say about a try */
  var GUESS = [
    { id: 'hear', name: 'My friend will hear me' },
    { id: 'not', name: 'My friend won\u2019t hear me' }
  ];
  /* the three tries, in a new order every day. string: how it hangs
     (tight, sag, or pinch: tight with a hand on it). */
  var TRIES = [
    { id: 'tight', name: 'Tight', string: 'tight', word: 'Hello!', heard: true,
      set: 'The string is pulled tight.',
      says: 'Your friend heard you! When the string is pulled tight, the sound waves travel easily along it.' },
    { id: 'sag', name: 'Sagging', string: 'sag', word: 'Can you hear me?', heard: false,
      set: 'Your friend steps a little closer, so the string sags in the middle.',
      says: 'Your friend did not hear what you said. When the string goes slack, the vibrations get lost along the way.' },
    { id: 'pinch', name: 'Pinched', string: 'pinch', word: 'Ahoy there!', heard: false,
      set: 'The string is pulled tight, but a hand pinches it in the middle.',
      says: 'Your friend did not hear what you said. When someone touches the string, the sound waves spread out as they travel.' }
  ];

  var QS = [
    { id: 'tight', q: 'For a cup telephone to work well, the string should be\u2026',
      opts: ['Pulled tight', 'Loose and floppy', 'As short as it can be'], right: 0,
      why: 'When the string is pulled tight, the sound waves travel easily along it.' },
    { id: 'slack', q: 'What happens to the sound when the string goes slack?',
      opts: ['The vibrations get lost along the way', 'It gets louder', 'Nothing changes'], right: 0,
      why: 'When the string goes slack, the vibrations get lost along the way, so the listener does not hear what was said.' },
    { id: 'touch', q: 'Someone pinches the string while you talk. What happens?',
      opts: ['The sound waves spread out, and the listener does not hear', 'The sound gets louder', 'The sound comes back to you'], right: 0,
      why: 'If someone touches the string, the sound waves spread out as they travel, and the listener does not hear what was said.' },
    { id: 'cup', q: 'You speak into the cup. What does your voice make vibrate first?',
      opts: ['The air inside the cup', 'The string', 'The other cup'], right: 0,
      why: 'Your voice makes the air inside the cup vibrate, and that makes the bottom of the cup vibrate too.' },
    { id: 'path', q: 'How does your voice get to the other cup?',
      opts: ['As vibrations along the string', 'By electricity', 'By radio'], right: 0,
      why: 'The vibrations pass from the bottom of your cup into the string, and along it to the bottom of the other cup.' },
    { id: 'space', q: 'Why can\u2019t sound travel through space?',
      opts: ['There is nothing there for it to travel through', 'It is too cold', 'It is too dark'], right: 0,
      why: 'Sound needs something to travel through, like air or water. Space is a vacuum, almost empty, so sound cannot travel through it.' },
    { id: 'air', q: 'Where are the tiny particles more spread out: in the air, or in a solid like string?',
      opts: ['In the air', 'In a solid', 'They are just the same'], right: 0,
      why: 'The particles in air are more spread out than the particles in a liquid or a solid.' }
  ];

  GG.TELE_FACTS = [
    'Sound travels in waves, and the waves need something to travel through, like air or water.',
    'When you speak into a paper cup, your voice makes the air inside the cup vibrate, and that makes the bottom of the cup vibrate too.',
    'The vibrations pass into the string, travel along it, and go into the bottom of the other cup. That is how your friend hears you.',
    'The string must be pulled tight. Then the sound waves travel easily along it.',
    'When the string goes slack, the vibrations get lost along the way.',
    'If someone touches the string, the sound waves spread out as they travel, and the listener does not hear what was said.',
    'The particles in air are more spread out than the particles in a liquid or a solid.',
    'Sound cannot travel through the vacuum of space, because there is almost nothing there for it to travel through.',
    'Try it with a grown-up: make a small hole in the bottom of two paper cups, push the ends of a long string through, and tape each end inside its cup. Pull the string tight, then one of you talks into a cup while the other holds the other cup over their ear. Then try it with the string sagging.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function guessOf(id) { for (var i = 0; i < GUESS.length; i++) if (GUESS[i].id === id) return GUESS[i]; return null; }
  function tryOf(id) { for (var i = 0; i < TRIES.length; i++) if (TRIES[i].id === id) return TRIES[i]; return null; }
  /* today's order of the three tries */
  function order() { var o = GG.answerOrder ? GG.answerOrder('tele-order', TRIES.length) : [0, 1, 2]; return o.map(function (k) { return TRIES[k]; }); }
  function rightGuess(R) { return R.heard ? 'hear' : 'not'; }
  /* on the card: the two cups, the string between them, and the grass */
  var CY = 196, LB = 120, RB = 480, FLOOR = 330, SAG = 78, MID = 300;
  /* the times in a try, in seconds: she speaks, the sound runs along the
     string, and (if it gets there) her friend hears it */
  var T_SPEAK = 0.8, T_RUN = 1.7, T_HEAR = 1.0, HOLD = 2.2, RUN = T_SPEAK + T_RUN + T_HEAR;
  /* a point along the string, f from 0 (her cup) to 1 (her friend's) */
  function strAt(R, f) {
    var x = LB + (RB - LB) * f, y = CY;
    if (R.string === 'sag') y += 4 * SAG * f * (1 - f);
    return { x: x, y: y };
  }
  /* how strong the vibration still is, f of the way along */
  function strength(R, f) {
    if (R.string === 'sag') return Math.max(0, 1 - f / 0.55);
    if (R.string === 'pinch') return f <= 0.5 ? 1 : 0;
    return 1;
  }

  /* ------------------------------------------------------------------ */
  var TP = GG.Tele = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, tele: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TRIES: TRIES, GUESS: GUESS, QS: QS, RUN: RUN, HOLD: HOLD,
    rightGuess: rightGuess, order: order,
    data: function () {
      var d = GG.Save.data;
      if (!d.tele || typeof d.tele !== 'object') d.tele = {};
      var s = d.tele;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.tele; return s && typeof s === 'object' ? s : null; },
    doneToday: function () { var D = this.peek(); return !!(D && D.day === day()); },
    canStart: function () { return !this.doneToday(); },
    busy: function () { return this.canStart(); },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextTry: function () { var G = this.got(), O = order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
    score: function (G) { var n = 0; for (var i = 0; i < TRIES.length; i++) if (G[TRIES[i].id] === rightGuess(TRIES[i])) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(23);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle', 'Prism', 'Compass', 'Band', 'Choice', 'Spores', 'Soil', 'Melt', 'Blubber', 'Cabbage', 'Layers', 'Balloon', 'Pendulum', 'Heli'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(23); return this._spot; }
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i, others = [];
      /* two little posts: it keeps half as far from the others as they keep
         from each other, as the ice race does */
      var add = function (o, r) { if (o) others.push([o.x, o.y, r * FAR]); };
      add(GG.SnowDepth && GG.SnowDepth.where ? GG.SnowDepth.where() : null, 320);
      add(GG.Shadow && GG.Shadow.where ? GG.Shadow.where() : null, 320);
      /* the seed tower is tall, and the posts would hide behind it: a little more room there */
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
      /* the ring round the house is full by now (twenty-four things to do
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
      this._spot = found || { x: H.x - 300, y: H.y + 1180 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(23);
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
      return s && x > s.x - 28 && x < s.x + 28 && y > s.y - 40 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['TALK', 'cup telephone']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the cup telephone' : 'Tap to look at today\u2019s cup telephone tries';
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
      GG.UI.toast('Near here there are two paper cups joined by a long string. Can your voice travel along a piece of string?', 6000);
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
    /* two little posts with a paper cup on each and a string between, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 46;
      cv.width = 52 * S; cv.height = 50 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 23, 4.5);
        c.fillStyle = '#7a5434'; c.fillRect(-20, -26, 3, 28); c.fillRect(17, -26, 3, 28);
        c.fillStyle = '#5e3f26'; c.fillRect(-20, -26, 3, 1.5); c.fillRect(17, -26, 3, 1.5);
        /* the string, sagging a little while nobody holds it */
        c.strokeStyle = '#f4ead2'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(-13, -31); c.quadraticCurveTo(0, -24, 13, -31); c.stroke();
        /* the two cups lying on their posts, open ends outwards */
        c.save(); c.translate(-13, -31); c.scale(0.42, 0.42); cupSide(c, 0, 0, -1, 1.6); c.restore();
        c.save(); c.translate(13, -31); c.scale(0.42, 0.42); cupSide(c, 0, 0, 1, 1.6); c.restore();
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 26, y - 46, 52, 50);
      if (this.busy()) {
        var tt = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(tt * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x, sy = y - 50;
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
      GG.UI.open('screen-tele');
      var body = document.querySelector('#screen-tele .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('tp-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('tp-stage');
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
      var n = this.score(G), all = n === TRIES.length, pay = PAY_DAY + (all ? PAY_GUESS : 0);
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
      var R = this.nextTry(), n = R ? TRIES.length - order().filter(function (T) { return !(T.id in this); }, this.got()).length + 1 : 0;
      var ask = R ? ' Try ' + n + ' of 3: ' + R.set + ' You will say \u201c' + R.word + '\u201d into your cup. Will your friend hear you?' : '';
      if (v.stage === 'run') this.say('You speak into your cup\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about sound:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about sound:' : 'Those were today\u2019s tries. Come back tomorrow to try the cup telephone again.');
      this.renderButtons();
      var note = GG.$('tp-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of tries: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('tp-facts');
      if (fl && !fl.children.length) GG.TELE_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('tp-guess'), pick = GG.$('tp-pick'), acts = GG.$('tp-acts');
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
        if (Q) GG.answerOrder('tele-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-tele'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('tp-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the sky, a hedge far off, and the grass */
      var g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, '#cfe9f8'); g.addColorStop(1, '#eef6ea');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#9ccc7a'; ell(c, 150, FLOOR + 4, 190, 46); ell(c, 460, FLOOR + 6, 220, 52);
      c.fillStyle = '#8cc46a'; c.fillRect(0, FLOOR, CW, CH - FLOOR);
      c.fillStyle = '#7ab45a'; c.fillRect(0, FLOOR, CW, 4);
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
      var fresh = t < 0;
      /* the two heads at the edges: hers, talking, and her friend's, listening */
      c.fillStyle = '#f0c8a0'; ell(c, -14, CY - 6, 52, 58); ell(c, CW + 14, CY - 6, 52, 58);
      c.fillStyle = '#7a4e2c'; ell(c, -20, CY - 52, 50, 26); c.fillStyle = '#3e2c22'; ell(c, CW + 20, CY - 52, 50, 26);
      var talking = !fresh && t < T_SPEAK;
      c.fillStyle = '#9a4a3a'; ell(c, 30, CY + 18, 5, talking ? 3 + 2 * Math.abs(Math.sin(t * 18)) : 1.6);
      c.fillStyle = '#3a2a20'; ell(c, 22, CY - 18, 3, 3.5); ell(c, CW - 22, CY - 18, 3, 3.5);
      /* her friend's ear */
      c.fillStyle = '#e8b890'; ell(c, CW - 40, CY + 4, 9, 15);
      c.strokeStyle = '#c99470'; c.lineWidth = 2; c.beginPath(); c.arc(CW - 39, CY + 4, 5, -1.9, 1.9); c.stroke();
      /* the string, with the vibration running along it */
      var pf = fresh ? -1 : (t - T_SPEAK) / T_RUN;
      c.strokeStyle = '#d9cba8'; c.lineWidth = 2.2;
      c.beginPath();
      for (i = 0; i <= 60; i++) {
        var f = i / 60, p = strAt(R, f), off = 0;
        if (pf >= 0 && pf <= 1.1) {
          var dd = f - pf, w = Math.exp(-dd * dd / 0.0025), A = 6 * strength(R, f);
          if (R.string === 'pinch' && pf > 0.5) A = 0;
          off = A * w * Math.sin(f * 90 - t * 40);
        }
        if (i) c.lineTo(p.x, p.y + off); else c.moveTo(p.x, p.y + off);
      }
      c.stroke();
      /* where a pinched string stops the sound: it spreads out round the hand */
      if (R.string === 'pinch' && pf > 0.5) {
        var tp = (pf - 0.5) * T_RUN;
        for (i = 0; i < 3; i++) {
          var rr = 12 + (tp - i * 0.18) * 70;
          if (rr < 12 || rr > 100) continue;
          c.strokeStyle = 'rgba(240,150,60,' + (0.55 * (1 - rr / 100)).toFixed(2) + ')'; c.lineWidth = 2;
          c.beginPath(); c.arc(MID, CY, rr, 0, TAU); c.stroke();
        }
      }
      /* the cups, shaking a little while the sound is in them */
      var sh1 = !fresh && t < T_SPEAK + 0.15 ? Math.sin(t * 60) * 1.2 : 0;
      var heard = !fresh && R.heard && t > T_SPEAK + T_RUN;
      var sh2 = heard && t < RUN ? Math.sin(t * 60) * 1.2 : 0;
      c.save(); c.translate(LB + sh1, CY); c.scale(2.4, 2.4); cupSide(c, 0, 0, -1, 0.8); c.restore();
      c.save(); c.translate(RB + sh2, CY); c.scale(2.4, 2.4); cupSide(c, 0, 0, 1, 0.8); c.restore();
      if (R.string === 'pinch') drawHand(c, MID, CY);
      /* her voice going into her cup, and out of her friend's */
      if (talking) arcs(c, 44, CY, t / T_SPEAK, 1);
      if (heard && t < RUN) arcs(c, RB + 40, CY, (t - T_SPEAK - T_RUN) / T_HEAR, 1);
      /* what she said, and what her friend heard */
      c.textAlign = 'center'; c.textBaseline = 'middle';
      if (!fresh) bubble(c, 150, CY - 92, R.word, '#ffffff', '#4a3a28');
      if (!fresh && t >= RUN) bubble(c, 450, CY - 92, R.heard ? R.word : '\u2026?', R.heard ? '#fff6d0' : '#eef0f2', R.heard ? '#4a3a28' : '#8a8f96');
      c.font = '800 14px Nunito, sans-serif'; c.fillStyle = '#3e5a2a';
      c.fillText('You', 90, FLOOR + 30);
      c.fillText(!fresh && t >= RUN ? (R.heard ? 'Your friend heard you' : 'Your friend heard nothing') : 'Your friend', 500, FLOOR + 30);
      if (R.string === 'sag') c.fillText('The string sags', MID, FLOOR + 30);
      else if (R.string === 'pinch') c.fillText('A hand pinches it', MID, FLOOR + 30);
      else c.fillText('The string is tight', MID, FLOOR + 30);
      /* the three tries along the top, with a tick or a cross once done */
      var G = this.got(), O = order();
      c.font = '800 12px Nunito, sans-serif';
      for (i = 0; i < O.length; i++) {
        var rr2 = O[i], tx = 210 + i * 90, has = rr2.id in G, done = has && !(running && rr2 === v.run);
        c.fillStyle = rr2 === R ? 'rgba(240,176,48,0.35)' : 'rgba(255,255,255,0.75)';
        c.fillRect(tx - 40, 6, 80, 22);
        c.fillStyle = '#4a3a28'; c.fillText(rr2.name, done ? tx - 8 : tx, 17);
        if (done) { var ok = G[rr2.id] === rightGuess(rr2); c.fillStyle = ok ? '#4a9a3a' : '#b0583a'; c.fillText(ok ? '\u2713' : '\u2717', tx + 30, 17); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-tele"]').forEach(function (e) {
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

  /* a paper cup on its side: its bottom at (x, y), its open end facing
     out (-1 left, 1 right), its outline lw wide */
  function cupSide(c, x, y, out, lw) {
    var L = 15 * out;
    c.fillStyle = '#ffffff'; c.strokeStyle = 'rgba(120,110,90,0.8)'; c.lineWidth = lw;
    c.beginPath(); c.moveTo(x, y - 4.5); c.lineTo(x + L, y - 8); c.lineTo(x + L, y + 8); c.lineTo(x, y + 4.5); c.closePath(); c.fill(); c.stroke();
    /* a band of colour round the cup */
    c.fillStyle = '#f08c8c';
    c.beginPath(); c.moveTo(x + L * 0.45, y - 6.1); c.lineTo(x + L * 0.62, y - 6.7); c.lineTo(x + L * 0.62, y + 6.7); c.lineTo(x + L * 0.45, y + 6.1); c.closePath(); c.fill();
    /* the open end */
    c.fillStyle = '#e4ddd0'; ell(c, x + L, y, 2.6, 8);
    c.stroke();
  }
  /* a hand coming down from above in a blue sleeve, pinching the string
     between a finger (on top) and a thumb (underneath) */
  function drawHand(c, x, y) {
    c.strokeStyle = 'rgba(150,100,70,0.75)'; c.lineWidth = 1.4;
    c.fillStyle = '#e9b98f'; c.fillRect(x - 11, y - 80, 22, 30);
    c.fillStyle = '#6a8fd0'; c.fillRect(x - 15, y - 130, 30, 56);
    c.fillStyle = '#5a7cbc'; c.fillRect(x - 15, y - 80, 30, 6);
    c.fillStyle = '#e9b98f';
    c.beginPath(); c.ellipse(x, y - 40, 16, 15, 0, 0, TAU); c.fill(); c.stroke();
    /* the finger, pressing on the string from above */
    c.beginPath(); c.moveTo(x - 9, y - 34); c.lineTo(x - 9, y - 3); c.arc(x - 4.5, y - 3, 4.5, Math.PI, 0, true); c.lineTo(x, y - 34); c.closePath(); c.fill(); c.stroke();
    /* the thumb, curled round under it */
    c.beginPath(); c.moveTo(x + 10, y - 32); c.quadraticCurveTo(x + 16, y - 6, x + 8, y + 9); c.quadraticCurveTo(x + 2, y + 12, x + 1, y + 5); c.quadraticCurveTo(x + 6, y - 8, x + 2, y - 30); c.closePath(); c.fill(); c.stroke();
  }
  /* sound coming out, as three curves moving right */
  function arcs(c, x, y, f, dir) {
    for (var k = 0; k < 3; k++) {
      var p = (f * 1.4 + k * 0.33) % 1, r = 8 + p * 26;
      c.strokeStyle = 'rgba(90,120,200,' + (0.7 * (1 - p)).toFixed(2) + ')'; c.lineWidth = 2.4;
      c.beginPath(); c.arc(x + p * 30 * dir - r * dir, y, r, -0.6, 0.6); c.stroke();
    }
  }
  /* a speech bubble */
  function bubble(c, x, y, s, fill, ink) {
    c.font = '800 16px Nunito, sans-serif';
    var w = Math.max(60, c.measureText(s).width + 28), h = 34;
    c.fillStyle = fill; c.strokeStyle = 'rgba(90,80,60,0.45)'; c.lineWidth = 1.5;
    if (GG.roundRect) { GG.roundRect(c, x - w / 2, y - h / 2, w, h, 14); c.fill(); c.stroke(); }
    else { c.fillRect(x - w / 2, y - h / 2, w, h); c.strokeRect(x - w / 2, y - h / 2, w, h); }
    c.fillStyle = ink; c.fillText(s, x, y + 1);
  }
  void TP;
})(window.GG = window.GG || {});
