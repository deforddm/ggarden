/* Guin's Garden - v1.76: The rainbow maker.

   Near the house there is a little table with a glass prism on a stand and
   a white card on an easel. When the sun is out, a beam of sunshine falls
   across the table. She turns the prism until the light that comes out of
   it lands on the card - and the white sunshine has spread into a rainbow.
   Each day she makes one, and answers a question about what she sees.

   Every fact was checked (December 2026):
   - Met Office, "Rainbows": "Sunlight contains a spectrum of colours, which
     appear white when combined"; when sunlight passes through a raindrop
     "it slows down and bends (refracts), splitting into its component
     colours"; "For a rainbow to appear, the Sun must be behind you and
     water droplets in front"; "The secondary, fainter rainbow appears
     outside the primary one, with its colours reversed"; "The classic order
     is red, orange, yellow, green, blue, indigo, and violet".
   - NOAA SciJinks, "What Causes a Rainbow?": "Sunlight is made up of many
     wavelengths—or colors—of light"; "Violet ... bends the most" and "red
     ... bends the least"; "Violet will be on the bottom and red on the top";
     "The Sun must be behind you".
   - OpenStax, College Physics 2e, 25.5 "Dispersion: The Rainbow and
     Prisms": "Dispersion is defined to be the spreading of white light into
     its full spectrum of wavelengths"; in a prism "violet light is bent more
     than red light".
   - Whipple Library, University of Cambridge, "Isaac Newton: Opticks":
     Newton "claimed that experiments with prisms proved that white light was
     comprised of light of seven distinct colours", "publishing Opticks in
     1704".
   - OpenStax, College Physics, 25.4 "Total Internal Reflection": when light
     inside glass meets a face at too steep an angle, "all of the light is
     reflected back" (the hint when the light bounces inside the glass).
   The prism on the card spreads the colours a little more than real glass
   does, so that they are easy to see (books draw it the same way).

   Sparkles: 1 for the day's rainbow (once a game day), and 1 the first
   time she answers each question right. Saved: Save.data.prism = { got,
   days, day, q (the next question), qday, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the cone in a bottle (315 garden frames) */
  var WAIT = 345;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_Q = 1;
  /* the near places are crowded with things to do by now, so the table may
     also stand in the farmyard, a glade or at the edge of the wood */
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  /* the colours, red to violet, and how much each bends in the prism (its
     refractive index, a little spread out to be easy to see) */
  var NAMES = ['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet'];
  var COLS = ['#e8423a', '#f28a2a', '#f4d22e', '#4cb04a', '#3a86dc', '#4a4cb8', '#8c50cc'];
  var N = [1.5, 1.513, 1.526, 1.54, 1.553, 1.566, 1.58];

  var QS = [
    { id: 'white', q: 'What is white sunshine made of?', a: ['Lots of colours mixed together', 'Only white light', 'Only yellow light'], ok: 0,
      yes: 'Yes! Sunlight looks white, but it is lots of colours mixed together. The prism spreads them apart.' },
    { id: 'most', q: 'Which colour bent the most as it went through the prism?', a: ['Red', 'Green', 'Violet'], ok: 2,
      yes: 'Yes! Violet bends the most, so it ends up furthest from where the beam was heading.' },
    { id: 'least', q: 'Which colour bent the least?', a: ['Red', 'Blue', 'Violet'], ok: 0,
      yes: 'Yes! Red bends the least of all the colours.' },
    { id: 'top', q: 'In a rainbow in the sky, which colour is along the top?', a: ['Violet', 'Red', 'Green'], ok: 1,
      yes: 'Yes! Red is on the top of a rainbow, and violet is on the bottom.' },
    { id: 'sun', q: 'Where must the Sun be for you to see a rainbow in the sky?', a: ['In front of you', 'Behind you', 'Right above you'], ok: 1,
      yes: 'Yes! With the Sun behind you and raindrops in front of you, you can see a rainbow.' }
  ];

  GG.PRISM_FACTS = [
    'Sunlight looks white, but it is made of many colours of light mixed together.',
    'When light goes into glass or water it slows down and bends. Each colour bends by a different amount, so the colours spread apart. Violet bends the most and red the least.',
    'Spreading white light out into all its colours is called dispersion.',
    'A rainbow in the sky is made the same way, by sunlight bending inside raindrops. Red is along the top and violet along the bottom.',
    'To see a rainbow in the sky, the Sun must be behind you, with raindrops in front of you.',
    'Sometimes there is a second, fainter rainbow outside the first one, with its colours the other way round.',
    'Isaac Newton did experiments with prisms and said that white light is made of seven colours. He wrote about it in his book Opticks, in 1704.'
  ];
  GG.PRISM_QS = QS;

  function day() { return GG.Time ? GG.Time.day : 0; }
  function hzDay() { return GG.hash2(day(), 7, 7781); }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }

  /* ------------------------------------------------------------------
     the light: a beam of sunshine, the prism and the card
     ------------------------------------------------------------------ */
  var BX = 0, BY = 212, BDX = 0.976, BDY = 0.2195;     // the beam, from the left, a little downwards
  var PCX = 286, PCY = 276, PR = 62;                    // the prism: its middle and size
  var KX = 528, KY0 = 70, KY1 = 300;                    // the card
  function verts(th) {
    var out = [];
    for (var i = 0; i < 3; i++) { var a = th - Math.PI / 2 + i * TAU / 3; out.push([PCX + Math.cos(a) * PR, PCY + Math.sin(a) * PR]); }
    return out;
  }
  /* where a ray (p, d) first crosses an edge of the triangle, after t0 */
  function cross(V, px, py, dx, dy, skip) {
    var best = null;
    for (var i = 0; i < 3; i++) {
      if (i === skip) continue;
      var a = V[i], b = V[(i + 1) % 3], ex = b[0] - a[0], ey = b[1] - a[1];
      var den = dx * ey - dy * ex;
      if (Math.abs(den) < 1e-9) continue;
      var t = ((a[0] - px) * ey - (a[1] - py) * ex) / den, u = ((a[0] - px) * dy - (a[1] - py) * dx) / den;
      if (t > 1e-6 && u >= 0 && u <= 1 && (!best || t < best.t)) {
        /* the edge's normal, pointing out of the triangle */
        var nx = ey, ny = -ex, L = Math.hypot(nx, ny); nx /= L; ny /= L;
        var mx = (a[0] + b[0]) / 2 - PCX, my = (a[1] + b[1]) / 2 - PCY;
        if (nx * mx + ny * my < 0) { nx = -nx; ny = -ny; }
        best = { t: t, i: i, x: px + dx * t, y: py + dy * t, nx: nx, ny: ny };
      }
    }
    return best;
  }
  /* bend (dx, dy) through a surface whose normal (nx, ny) faces the light, from index n1 into n2; null if it all reflects */
  function bend(dx, dy, nx, ny, n1, n2) {
    var eta = n1 / n2, ci = -(nx * dx + ny * dy), k = 1 - eta * eta * (1 - ci * ci);
    if (k < 0) return null;
    var f = eta * ci - Math.sqrt(k);
    return [eta * dx + f * nx, eta * dy + f * ny];
  }
  /* the path of one colour: [points], and where it is heading at the end */
  function trace(th, n) {
    var V = verts(th), pts = [[BX, BY]], dx = BDX, dy = BDY;
    var h = cross(V, BX, BY, dx, dy, -1);
    if (!h) return { pts: pts.concat([[BX + dx * 900, BY + dy * 900]]), dx: dx, dy: dy, inside: false };
    pts.push([h.x, h.y]);
    var d = bend(dx, dy, h.nx, h.ny, 1, n);
    dx = d[0]; dy = d[1];
    var px = h.x, py = h.y, edge = h.i;
    for (var k = 0; k < 3; k++) {
      var g = cross(V, px, py, dx, dy, edge);
      if (!g) break;
      pts.push([g.x, g.y]);
      var o = bend(dx, dy, -g.nx, -g.ny, n, 1);
      if (o) return { pts: pts, dx: o[0], dy: o[1], inside: true };
      /* all of it reflects inside the glass */
      var dot = dx * g.nx + dy * g.ny;
      dx -= 2 * dot * g.nx; dy -= 2 * dot * g.ny;
      px = g.x; py = g.y; edge = g.i;
    }
    return { pts: pts, dx: dx, dy: dy, inside: true, lost: true };
  }
  /* where a ray leaving the prism meets the card, or null */
  function onCard(r) {
    var p = r.pts[r.pts.length - 1];
    if (r.lost || r.dx <= 0.05) return null;
    var t = (KX - p[0]) / r.dx, y = p[1] + r.dy * t;
    return y > KY0 + 6 && y < KY1 - 6 ? y : null;
  }
  function rays(th) { var out = []; for (var i = 0; i < N.length; i++) out.push(trace(th, N[i])); return out; }
  /* a rainbow on the card: every colour lands on it, straight through the
     glass (in at one face, out at the next), spread well apart */
  function caught(th) {
    var R = rays(th), ys = [];
    for (var i = 0; i < R.length; i++) { var y = R[i].pts.length === 3 ? onCard(R[i]) : null; if (y === null) return false; ys.push(y); }
    return Math.abs(ys[0] - ys[ys.length - 1]) > 12;
  }
  /* where the light goes when it misses: some colours on the card already,
     bouncing inside the glass, down onto the table, or off past the card */
  function where(th) {
    var R = rays(th), on = 0, inside = false, down = true;
    for (var i = 0; i < R.length; i++) {
      if (R[i].pts.length !== 3 || R[i].lost) inside = true;
      else if (onCard(R[i]) !== null) on++;
      if (R[i].dy <= 0) down = false;
    }
    if (on) return 'nearly';
    if (inside) return 'inside';
    return down ? 'table' : 'past';
  }
  var HINTS = {
    nearly: 'Nearly! Some of the colours are on the card. Turn the prism a little more.',
    inside: 'The light is bouncing off the inside of the glass before it comes out. Keep turning the prism.',
    table: 'The colours are landing on the table. Keep turning the prism to lift them up onto the card.',
    past: 'The light is going past the card. Try turning the prism the other way.'
  };

  /* ------------------------------------------------------------------ */
  var PR_ = GG.Prism = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, prism: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    STEP: 4,
    caught: function (deg) { return caught(deg * Math.PI / 180); },
    data: function () {
      var d = GG.Save.data;
      if (!d.prism || typeof d.prism !== 'object') d.prism = {};
      var s = d.prism;
      if (!s.got || typeof s.got !== 'object') s.got = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.q >= 0)) s.q = 0;
      return s;
    },
    peek: function () { var s = GG.Save.data.prism; return s && typeof s === 'object' ? s : null; },
    /* the sun is up, with no rain or snow */
    sunny: function () {
      var T = GG.Time;
      return !!T && !T.rain && !T.snow && T.minutes >= 7 * 60 && T.minutes < 18 * 60;
    },
    madeToday: function () { var D = this.peek(); return !!D && D.day === day(); },
    askedToday: function () { var D = this.peek(); return !!D && D.qday === day(); },
    busy: function () { return this.sunny() && (!this.madeToday() || !this.askedToday()); },
    /* v1.91: not waiting, but not done either, while the sun is not out: for
       Things to do today and its badges */
    later: function () {
      if (this.sunny() || (this.madeToday() && this.askedToday())) return null;
      var T = GG.Time || {};
      return T.rain || T.snow ? 'The prism needs sunshine to make a rainbow' : 'The prism needs sunshine. Come back in the daytime';
    },

    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(10);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean', 'Bottle'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(10); return this._spot; }
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i, others = [];
      /* a small bench: it keeps a little less far from the others than they do from each other */
      var add = function (o, r) { if (o) others.push([o.x, o.y, r * 0.72]); };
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
      var BS = 80, bins = GG.houseBins(W), NF = GG.houseSolid(W), SPOTS = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1, bed: 1, noticeboard: 1, sign: 1, nestBox: 1, feederPole: 1, birdBath: 1 };
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 360, 1100), found = null, under = null, RB = GG.ringBioKnown(W), bk;
      for (var k = span[0]; k < span[1] && !found; k++) {
        var x = H.x + cand[k][1], y = H.y + cand[k][2];
        if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) continue;
        if (RB && (bk = RB[k]) !== undefined && !OKB[bk]) continue;
        if (NF.inside(x - 24, x + 24, y - 16, y + 14)) continue;
        var bad = false;
        if (!GG.clearOf(others, x, y)) bad = true;
        if (!bad && GG.slotHit(S, x, y, 80, 130)) bad = true;
        if (bad) continue;
        var bm = GG.ringBiome(W, k);
        if (!OKB[bm]) continue;
        var un = [];
        if (!bad && !GG.propsClear(bins, x, y, SPOTS, UNDER, LOWOK, 24, 16, 14, 40, 56, 80, un, TALL)) bad = true;
        if (bad) continue;
        if (W.isWater(x, y) || W.isWater(x, y + 30) || W.blocked(x, y, 16) || W.blocked(x, y + 30, 12)) continue;
        var E = W.pond, wet = false;
        if (E) { var ex = (x - E.cx) / (E.rx + 160), ey = (y + 30 - E.cy) / (E.ry + 160); if (ex * ex + ey * ey < 1) continue; }
        for (i = 0; i < 12 && !wet; i++) { var a2 = i * TAU / 12; if (W.isWater(x + Math.cos(a2) * 110, y + 30 + Math.sin(a2) * 80)) wet = true; }
        if (wet) continue;
        found = { x: x, y: y }; under = un;
      }
      this._spotProps = W.props; this._spotKey = key;
      this._spot = found || { x: H.x + 700, y: H.y + 300 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(10);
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
      return s && x > s.x - 26 && x < s.x + 26 && y > s.y - 64 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['PRISM', 'rainbow']; },
    promptOf: function () {
      if (!this.sunny()) return 'Tap to look at the prism';
      if (!this.madeToday()) return 'Tap to make a rainbow';
      if (!this.askedToday()) return 'Tap to look at your rainbow';
      return 'Tap to look at the prism';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.days > 0)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Near the house there is a little table with a glass prism on it. On a sunny day, can you make a rainbow?', 6000);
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
    /* a little table with a glass prism and a white card, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 24, OY = 62, i;
      cv.width = 48 * S; cv.height = 68 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 21, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-17, -18, 3, 20); c.fillRect(14, -18, 3, 20);
        c.fillStyle = '#a87c50'; c.fillRect(-20, -22, 40, 5);
        c.fillStyle = '#c49a68'; c.fillRect(-20, -22, 40, 1.6);
        /* the prism on its little stand */
        c.fillStyle = '#7a5434'; c.fillRect(-11, -26, 2, 4); c.fillRect(-5, -26, 2, 4);
        c.fillStyle = 'rgba(200,232,248,0.85)'; c.beginPath(); c.moveTo(-7, -40); c.lineTo(-14, -26); c.lineTo(0, -26); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(120,170,200,0.95)'; c.lineWidth = 0.9; c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(-8, -36); c.lineTo(-12, -28); c.stroke();
        /* the card on its easel, with a little rainbow on it */
        c.strokeStyle = '#7a5434'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(8, -22); c.lineTo(11, -50); c.lineTo(16, -22); c.stroke();
        c.fillStyle = '#fbfaf4'; c.fillRect(5, -48, 13, 18);
        for (i = 0; i < COLS.length; i++) { c.fillStyle = COLS[i]; c.fillRect(7, -45 + i * 1.6, 9, 1.7); }
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 24, y - 62, 48, 68);
      if (this.busy()) {
        var t = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x - 7, sy = y - 46;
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
      /* the prism starts turned away from the card, a different way each day */
      var th = this.madeToday() ? 55 : (hzDay() < 0.5 ? 24 : 30);
      this.v = { t0: Date.now(), wrong: {}, said: null, th: th };
      this.render();
      GG.UI.open('screen-prism');
      var body = document.querySelector('#screen-prism .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('pr-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('pr-stage');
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
    /* v1.90.1: nothing on the card moves by itself except falling rain or
       snow (the prism only turns when she taps), so it rests otherwise */
    still: function () { var T = GG.Time || {}; return this.sunny() || !(T.rain || T.snow); },

    /* ---------- what she does ---------- */
    turn: function (dir) {
      var v = this.v;
      if (!v || !this.sunny() || this.madeToday()) return;
      v.th = ((v.th + dir * this.STEP) % 120 + 120) % 120;
      if (GG.Sfx.click) GG.Sfx.click();
      if (caught(v.th * Math.PI / 180)) {
        var D = this.data();
        D.day = day(); D.days++;
        GG.Save.data.sparkles += PAY_DAY;
        if (GG.Sfx.coin) GG.Sfx.coin();
        if (GG.UI.refreshHud) GG.UI.refreshHud();
        GG.Save.save();
        v.said = 'A rainbow on the card! The white sunshine has spread out into all its colours. \u2726 +' + PAY_DAY + ' for today\u2019s rainbow.';
        this.render(true);
        return;
      }
      v.said = HINTS[where(v.th * Math.PI / 180)];
      this.render(true);
    },
    answer: function (k) {
      var v = this.v, D = this.data(), Q = QS[D.q % QS.length];
      if (!v || !this.madeToday() || this.askedToday()) return;
      if (k !== Q.ok) {
        v.wrong[k] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. Look at the rainbow on the card, and at where the beam was heading before the prism. ' + Q.q);
        this.renderButtons();
        return;
      }
      var msg = Q.yes;
      if (!D.got[Q.id]) {
        D.got[Q.id] = 1;
        GG.Save.data.sparkles += PAY_Q;
        msg += ' \u2726 +' + PAY_Q;
        if (GG.Sfx.coin) GG.Sfx.coin();
        if (GG.UI.refreshHud) GG.UI.refreshHud();
      } else if (GG.Sfx.click) GG.Sfx.click();
      D.q++; D.qday = day();
      GG.Save.save();
      v.said = msg; v.wrong = {};
      this.render(true);
    },
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data();
      if (keepSay && v.said) this.say(v.said);
      else if (!this.sunny()) this.say(GG.Time && (GG.Time.rain || GG.Time.snow)
        ? 'The prism needs sunshine, and it is ' + (GG.Time.rain ? 'raining' : 'snowing') + '. Come back when it has stopped.'
        : 'The prism needs sunshine, and the sun is not up. Come back in the day, between 7 in the morning and 6 in the evening.');
      else if (!this.madeToday()) this.say(caught(v.th * Math.PI / 180)
        ? 'A rainbow on the card!'
        : 'A beam of sunshine is shining through the glass prism. Turn the prism until the light coming out of it lands on the white card.');
      else if (!this.askedToday()) this.say('Here is today\u2019s rainbow. ' + QS[D.q % QS.length].q);
      else this.say('You have made today\u2019s rainbow. Come back tomorrow and make another.');
      this.renderButtons();
      var note = GG.$('pr-note');
      if (note) {
        var n = QS.filter(function (q) { return D.got[q.id]; }).length;
        note.textContent = 'Rainbows made: ' + D.days + ' \u00b7 questions answered: ' + n + ' of ' + QS.length + '.';
      }
      var fl = GG.$('pr-facts');
      if (fl && !fl.children.length) GG.PRISM_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
      this.draw();
    },
    renderButtons: function () {
      var v = this.v, self = this, D = this.data(), $ = GG.$;
      var turn = $('pr-turn'), pick = $('pr-pick'), acts = $('pr-acts');
      [turn, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      var turning = this.sunny() && !this.madeToday();
      var asking = this.sunny() && this.madeToday() && !this.askedToday();
      if (turn) {
        turn.classList.toggle('hidden', !turning);
        if (turning) [[-1, '\u21ba Turn it this way'], [1, 'Turn it that way \u21bb']].forEach(function (o) {
          var b = GG.el('button', 'btn', o[1]);
          b.addEventListener('click', function () { self.turn(o[0]); });
          turn.appendChild(b);
        });
      }
      if (pick) {
        pick.classList.toggle('hidden', !asking);
        if (asking) QS[D.q % QS.length].a.forEach(function (label, k) {
          var b = GG.el('button', 'btn' + (v.wrong[k] ? ' wrong' : ''), label);
          if (v.wrong[k]) b.disabled = true;
          b.addEventListener('click', function () { self.answer(k); });
          pick.appendChild(b);
        });
      }
      if (acts) add(acts, 'Back to the garden', turning || asking ? '' : 'primary', function () { GG.UI.close('screen-prism'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); }
    },
    draw: function () {
      var v = this.v, cv = GG.$('pr-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, T = GG.Time || {}, sun = this.sunny(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var t = (Date.now() - v.t0) / 1000;
      /* the sky and the garden behind the table */
      var g = c.createLinearGradient(0, 0, 0, CH);
      if (sun) { g.addColorStop(0, '#bfe4f8'); g.addColorStop(1, '#eef6ea'); }
      else if (T.rain || T.snow) { g.addColorStop(0, '#a8b4c0'); g.addColorStop(1, '#d8dcdc'); }
      else { g.addColorStop(0, '#2a3458'); g.addColorStop(1, '#4a5470'); }
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      if (sun) {
        /* a low sun, at the far end of the beam */
        var sx = BX - 16, sy = BY - 16 * BDY / BDX;
        c.fillStyle = 'rgba(255,236,150,0.45)'; ell(c, sx, sy, 50, 50);
        c.fillStyle = '#ffe070'; ell(c, sx, sy, 30, 30);
      } else if (T.rain) {
        c.strokeStyle = 'rgba(240,245,250,0.7)'; c.lineWidth = 1.4;
        for (i = 0; i < 40; i++) { var rx = (i * 61 + t * 50) % CW, ry = (i * 47 + t * 300) % (CH - 40); c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 3, ry + 10); c.stroke(); }
      } else if (T.snow) {
        c.fillStyle = 'rgba(255,255,255,0.95)';
        for (i = 0; i < 46; i++) ell(c, (i * 67 + Math.sin(t + i) * 8) % CW, (i * 37 + t * 26) % (CH - 40), 2.4, 2.4);
      } else {
        c.fillStyle = 'rgba(255,255,240,0.9)';
        for (i = 0; i < 24; i++) ell(c, (i * 97) % CW, (i * 53) % 220, 1.2, 1.2);
        c.fillStyle = '#f4f0d8'; ell(c, 420, 52, 18, 18);
      }
      /* the table */
      c.fillStyle = '#a87c50'; c.fillRect(0, CH - 40, CW, 40);
      c.fillStyle = '#c49a68'; c.fillRect(0, CH - 40, CW, 4);
      var th = v.th * Math.PI / 180, V = verts(th), R = sun ? rays(th) : null, ok = sun && caught(th);
      /* the card on its easel */
      c.strokeStyle = '#7a5434'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(KX + 6, CH - 40); c.lineTo(KX + 22, KY0 - 14); c.lineTo(KX + 40, CH - 40); c.stroke();
      c.fillStyle = sun ? '#fbfaf4' : T.rain || T.snow ? '#e4e4de' : '#9ea4b8'; c.fillRect(KX, KY0, 44, KY1 - KY0);
      c.strokeStyle = 'rgba(120,110,90,0.6)'; c.lineWidth = 1.5; c.strokeRect(KX, KY0, 44, KY1 - KY0);
      /* the stand: a little wooden table, and a post up to the pin the prism turns on */
      c.fillStyle = '#7a5434'; c.fillRect(PCX - 22, CH - 40 - 16, 6, 16); c.fillRect(PCX + 16, CH - 40 - 16, 6, 16); c.fillRect(PCX - 26, CH - 58, 52, 5);
      c.fillStyle = '#6a4a2c'; c.fillRect(PCX - 3, PCY, 6, CH - 58 - PCY);
      c.fillStyle = '#b89a5a'; ell(c, PCX, PCY, 5, 5);
      if (sun) {
        /* the white beam of sunshine, up to the glass */
        var p0 = R[0].pts[0], p1 = R[0].pts[1];
        c.strokeStyle = 'rgba(255,252,220,0.75)'; c.lineWidth = 9; c.lineCap = 'round';
        c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 3; c.stroke();
        /* the colours inside the glass, and spreading out after it */
        c.lineCap = 'butt';
        for (i = 0; i < R.length; i++) {
          var P = R[i].pts;
          c.strokeStyle = COLS[i]; c.globalAlpha = 0.7; c.lineWidth = 1.6;
          c.beginPath(); c.moveTo(P[1][0], P[1][1]);
          for (var k = 2; k < P.length; k++) c.lineTo(P[k][0], P[k][1]);
          c.stroke();
        }
        c.globalAlpha = 1;
        var TOP = CH - 40;
        var ends = R.map(function (r) {
          var q = r.pts[r.pts.length - 1], L = 900;
          if (r.dx > 0.05) { var tk = (KX - q[0]) / r.dx, yk = q[1] + r.dy * tk; if (yk > KY0 && yk < KY1) L = tk; }
          /* or down onto the table */
          if (r.dy > 0.01) L = Math.min(L, (TOP - q[1]) / r.dy);
          return [q[0], q[1], q[0] + r.dx * L, q[1] + r.dy * L];
        });
        /* each colour fills the band between its ray and the next; violet
           gets a band as wide on its far side */
        var nE = ends.length, lastE = ends[nE - 1], prevE = ends[nE - 2];
        ends.push([2 * lastE[0] - prevE[0], 2 * lastE[1] - prevE[1], 2 * lastE[2] - prevE[2], 2 * lastE[3] - prevE[3]]);
        c.globalAlpha = 0.82;
        for (i = 0; i < nE; i++) {
          var a = ends[i], b = ends[i + 1];
          c.fillStyle = COLS[i];
          c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(a[2], a[3]); c.lineTo(b[2], b[3]); c.lineTo(b[0], b[1]); c.closePath(); c.fill();
          /* the colours lying along the table where they land */
          if (Math.abs(a[3] - TOP) < 0.5 && Math.abs(b[3] - TOP) < 0.5) c.fillRect(Math.min(a[2], b[2]), TOP, Math.abs(b[2] - a[2]) + 0.6, 4);
        }
        c.globalAlpha = 1;
        if (ok) {
          /* the rainbow painted across the card */
          var ys = R.map(function (r) { return onCard(r); });
          for (i = 0; i < ys.length; i++) {
            var y0 = i ? (ys[i - 1] + ys[i]) / 2 : ys[0] - (ys[1] - ys[0]) / 2, y1 = i < ys.length - 1 ? (ys[i] + ys[i + 1]) / 2 : ys[i] + (ys[i] - ys[i - 1]) / 2;
            c.fillStyle = COLS[i]; c.fillRect(KX + 1, Math.min(y0, y1), 42, Math.abs(y1 - y0) + 0.6);
          }
          var tw = 0.5 + 0.5 * Math.sin(t * 4);
          c.fillStyle = 'rgba(255,255,255,' + (0.5 + 0.5 * tw).toFixed(2) + ')';
          ell(c, KX + 30, Math.min.apply(null, ys) - 14, 3, 3);
        }
      }
      /* the glass prism */
      c.fillStyle = 'rgba(205,232,248,0.55)';
      c.beginPath(); c.moveTo(V[0][0], V[0][1]); c.lineTo(V[1][0], V[1][1]); c.lineTo(V[2][0], V[2][1]); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(110,160,190,0.95)'; c.lineWidth = 2.5; c.lineJoin = 'round'; c.stroke();
      /* a shine on the glass, just inside one face */
      var gx = (PCX - (V[0][0] + V[1][0]) / 2) * 0.16, gy = (PCY - (V[0][1] + V[1][1]) / 2) * 0.16;
      c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 1.5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(V[0][0] + (V[1][0] - V[0][0]) * 0.25 + gx, V[0][1] + (V[1][1] - V[0][1]) * 0.25 + gy); c.lineTo(V[0][0] + (V[1][0] - V[0][0]) * 0.5 + gx, V[0][1] + (V[1][1] - V[0][1]) * 0.5 + gy); c.stroke();
      c.lineCap = 'butt';
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-prism"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  void PR_;
})(window.GG = window.GG || {});
