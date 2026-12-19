/* Guin's Garden - v1.75: The cone in a bottle.

   Near the house there is a little bench with a bowl of water, a glass
   bottle with a narrow neck and a basket of pine cones, and a pine cone
   hangs on a string from a post beside it. The hanging cone is a weather
   cone: its scales close in damp air and open in dry air, so each day she
   looks at it and says whether the air is damp or dry. And she can do the
   cone-in-a-bottle trick: soak an open cone in the bowl until its scales
   close (an hour of the garden's day), slide the closed cone through the
   bottle's neck, and leave it to dry. A few days later it has opened up
   inside the bottle, far too wide to come out again.

   Every fact was checked (December 2026):
   - Eger, Horstmann, Poppinga and others, "The Structural and Mechanical
     Basis for Passive-Hydraulic Pine Cone Actuation", Advanced Science
     (2022): when wet, "each scale on the cone is bent toward the cone axis
     and protects the seed"; when dry, "the scales bend away from the cone
     axis and the seeds are released"; seeds are released when "seed
     dispersal by wind is favored"; the scales "bend passively in response
     to changes in environmental humidity"; "an abaxial sclereid layer
     swells and shrinks"; "A cone soaked in water will close completely".
   - Dawson, Vincent and Rocca, "How pine cones open", Nature 390, 668
     (1997): "The scales of seed-bearing pine cones move in response to
     changes in relative humidity"; "The cells in a mature cone are dead,
     so the mechanism is passive."
   - Science Buddies, "Unlocking the Secrets of the Pinecone": the scales
     stay closed in cold, damp weather and open in warm, dry weather,
     "allowing seeds to escape and drift away"; "after pinecones fall from
     the tree, they can still open and close".
   - The Bloomfield Science Museum, Jerusalem, "Pinecone magic": "Soak the
     pinecone in a bowl full of water", "Wait for one hour", put "the
     closed pinecone into the bottle", "Wait for a few days for the
     pinecone to completely dry"; wood holds cellulose, which takes up water
     and swells, and the lower part of a scale has more wood, so it moves
     more.
   - Farmers' Almanac, "Do Pinecones Really Predict Snow?": cones show the
     "humidity in the surrounding air, not tomorrow's forecast"; "Open
     scales: the air is dry", "Closed scales: the air is damp"; a cone may
     close on a damp evening "even when the following day brings sunshine".
   - US National Park Service, "Wildland Fire: Lodgepole Pine": serotinous
     cones "are closed tight with resin that melts during a fire and
     releases seeds that have been stored for years".

   Sparkles: 1 for the day's weather-cone reading (once a game day), 1 the
   first time she watches a cone close in the bowl, 2 for each cone that
   opens in a bottle. Saved: Save.data.bottle = { got, days, day, made,
   cur: { soak (the garden minute it went in the bowl), inDay (the day it
   went in the bottle) }, log: [[day, 'damp' | 'dry']], hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the bean jar (285 garden frames) */
  var WAIT = 315;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_FIRST = 1, PAY_BOTTLE = 2;
  var SOAK = 60;                       // an hour of the garden's day in the bowl
  var DRY_DAYS = 2;                    // fully open on the second day after
  var OPEN_MIN = 120;                  // the weather cone opens over two hours after rain or snow
  /* the near places are crowded with things to do by now, so the bench may
     also stand in the farmyard, a glade or at the edge of the wood */
  var OKB = { garden: 1, meadow: 1, orchard: 1, farmyard: 1, glade: 1, forest: 1 };
  var TALL = /tree|bamboo|willow|pine|oak|birch|palm|bush|hedge/i;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  GG.BOTTLE_FACTS = [
    'A pine cone\u2019s scales bend in and close up when they are damp, and bend out and open when they are dry.',
    'A cone still does this even after it has fallen from the tree. Its cells are dead, so nothing alive is moving it: the scales simply soak up water or dry out.',
    'Wood swells when it gets wet, because water pushes in between its long strands of cellulose. One side of each scale swells more than the other, so the scale bends.',
    'Closing up in wet weather keeps the seeds safe inside. In dry weather the scales open, and the seeds can drift away on the wind.',
    'A pine cone cannot tell you tomorrow\u2019s weather. It shows how damp the air is now, and it can close on a damp evening even when the next day is sunny.',
    'Some pines, like the lodgepole pine, keep their cones shut tight with resin, sometimes for years. The heat of a forest fire melts the resin and lets the seeds out.',
    'You can try it with a grown-up: soak a pine cone in a bowl of water for an hour, slide the closed cone into a bottle, and leave it a few days to dry. It opens up inside, too wide to come out!'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function now() { return GG.Time ? GG.Time.day * 1440 + GG.Time.minutes : 0; }
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }

  /* ------------------------------------------------------------------
     a pine cone: its axis from the stalk (x, y) along angle ang for L,
     its scales lying flat along it when closed (open = 0) and standing
     out from it when open (open = 1). Returns its width across.
     ------------------------------------------------------------------ */
  function coneWidth(L, open) {
    var b = 0.18 + open * 0.85, sl = L * 0.26, sw = sl * (0.55 - 0.2 * open);
    return 2 * (L * 0.035 + sl * Math.sin(b) + sw * 0.62 * Math.cos(b));
  }
  /* one scale: a rounded woody wedge from (bx, by) along angle a */
  function scale(c, bx, by, a, sl, sw) {
    var ca = Math.cos(a), sa = Math.sin(a), nx = -sa, ny = ca;
    c.beginPath();
    c.moveTo(bx + nx * sw * 0.16, by + ny * sw * 0.16);
    c.quadraticCurveTo(bx + ca * sl * 0.55 + nx * sw * 0.62, by + sa * sl * 0.55 + ny * sw * 0.62, bx + ca * sl * 0.92 + nx * sw * 0.36, by + sa * sl * 0.92 + ny * sw * 0.36);
    c.quadraticCurveTo(bx + ca * sl * 1.06, by + sa * sl * 1.06, bx + ca * sl * 0.92 - nx * sw * 0.36, by + sa * sl * 0.92 - ny * sw * 0.36);
    c.quadraticCurveTo(bx + ca * sl * 0.55 - nx * sw * 0.62, by + sa * sl * 0.55 - ny * sw * 0.62, bx - nx * sw * 0.16, by - ny * sw * 0.16);
    c.closePath();
    c.fill(); c.stroke();
  }
  /* a pine cone: its stalk at (x, y), its axis along angle ang for L, its
     scales lying close along it when shut (open = 0) and standing out from
     it when open (open = 1) */
  function drawCone(c, x, y, L, open, ang) {
    var b = 0.18 + open * 0.85, R = 11, i, coreW = L * 0.07;
    c.save(); c.translate(x, y); c.rotate(ang);
    c.lineJoin = 'round';
    c.fillStyle = '#6a4424'; c.fillRect(-L * 0.06, -L * 0.022, L * 0.08, L * 0.044);
    /* the dark middle, seen between the scales when it is open */
    c.fillStyle = '#4a2c14'; ell(c, L * 0.5, 0, L * 0.47, coreW + open * L * 0.08);
    c.lineWidth = Math.max(0.6, L * 0.008); c.strokeStyle = 'rgba(48,26,10,0.7)';
    /* from the tip back to the stalk, so each row lies over the one beyond it */
    for (i = R - 1; i >= 0; i--) {
      var t = (i + 0.5) / R, px = L * (0.05 + 0.88 * t);
      var pr = Math.sin(Math.PI * (0.1 + 0.8 * Math.pow(t, 0.8)));
      var sl = L * (0.12 + 0.14 * pr), sw = sl * (0.55 - 0.2 * open);
      c.fillStyle = i % 2 ? '#8e5a30' : '#9a6436';
      scale(c, px, -coreW * 0.5, -b, sl, sw);
      scale(c, px, coreW * 0.5, b, sl, sw);
      /* the scale facing her: a diamond shield, shorter as it tips open */
      var fw = coreW * 1.5 + sl * Math.sin(b) * 0.7, fh = (L * 0.88 / R) * (1.35 - 0.75 * open), fx = px + sl * Math.cos(b) * 0.25;
      c.fillStyle = i % 2 ? '#a8723e' : '#9e6a3a';
      c.beginPath(); c.moveTo(fx - fh * 0.55, 0); c.quadraticCurveTo(fx - fh * 0.1, -fw * 0.5, fx + fh * 0.1, -fw * 0.5); c.quadraticCurveTo(fx + fh * 0.6, -fw * 0.1, fx + fh * 0.62, 0);
      c.quadraticCurveTo(fx + fh * 0.6, fw * 0.1, fx + fh * 0.1, fw * 0.5); c.quadraticCurveTo(fx - fh * 0.1, fw * 0.5, fx - fh * 0.55, 0); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#6a4424'; ell(c, fx + fh * 0.12, 0, Math.max(0.8, fh * 0.1), Math.max(0.8, fh * 0.1));
    }
    c.restore();
    return coneWidth(L, open);
  }

  /* ------------------------------------------------------------------ */
  var BT = GG.Bottle = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, bottle: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0, _wetAt: undefined,
    SOAK: SOAK, DRY_DAYS: DRY_DAYS,
    data: function () {
      var d = GG.Save.data;
      if (!d.bottle || typeof d.bottle !== 'object') d.bottle = {};
      var s = d.bottle;
      if (!s.got || typeof s.got !== 'object') s.got = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.made >= 0)) s.made = 0;
      if (!Array.isArray(s.log)) s.log = [];
      if (s.cur && (typeof s.cur !== 'object' || !(s.cur.soak >= 0))) s.cur = null;
      if (s.cur && typeof s.cur.inDay !== 'number') s.cur.inDay = -1;
      return s;
    },
    peek: function () { var s = GG.Save.data.bottle; return s && typeof s === 'object' ? s : null; },

    /* ---------- the weather cone ---------- */
    /* how open the hanging cone is: shut while it rains or snows, opening
       again over two hours of the garden's day once it stops */
    wcOpen: function () {
      var T = GG.Time;
      if (T && (T.rain || T.snow)) return 0;
      if (this._wetAt === undefined) return 1;
      return clamp01((now() - this._wetAt) / OPEN_MIN);
    },
    /* 'damp', 'dry', or '' while it is half open and hard to tell */
    wcAnswer: function () { var o = this.wcOpen(); return o <= 0.3 ? 'damp' : (o >= 0.7 ? 'dry' : ''); },
    readToday: function () { var D = this.peek(); return !!D && D.day === day(); },

    /* ---------- the cone in the bowl, then the bottle ---------- */
    shut: function (C) { return C ? clamp01((now() - C.soak) / SOAK) : 0; },
    dried: function (C) { return C && C.inDay >= 0 ? clamp01((day() - C.inDay) / DRY_DAYS) : 0; },
    /* what the bench is waiting for */
    busy: function () {
      var D = this.peek(), C = D && D.cur;
      if (!this.readToday() && this.wcAnswer()) return true;
      if (!C) return false;
      if (C.inDay < 0) return this.shut(C) >= 1;
      return this.dried(C) >= 1;
    },

    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(9);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind', 'Moss', 'Bean'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(9); return this._spot; }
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
        for (i = 0; i < others.length && !bad; i++) {
          var ox = others[i][0] - x, oy = others[i][1] - y;
          if (ox * ox + oy * oy < others[i][2] * others[i][2]) bad = true;
        }
        for (i = 0; i < S.length && !bad; i++) {
          var sl = S[i];
          if (x > sl.cx - sl.mw / 2 - 80 && x < sl.cx + sl.mw / 2 + 80 && y > sl.by - sl.mh - 130 && y < sl.by + 80) bad = true;
        }
        if (bad) continue;
        var bm = GG.ringBiome(W, k);
        if (!OKB[bm]) continue;
        var un = [];
        var gx0 = Math.floor((x - 140) / BS), gx1 = Math.floor((x + 140) / BS), gy0 = Math.floor((y - 140) / BS), gy1 = Math.floor((y + 140) / BS);
        for (var gx = gx0; gx <= gx1 && !bad; gx++) {
          for (var gy = gy0; gy <= gy1 && !bad; gy++) {
            var near = bins.get((gx + 512) * 4096 + (gy + 512));
            if (!near) continue;
            for (i = 0; i < near.length; i++) {
              var q = near[i];
              if (SPOTS[q.type] && (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y) < 140 * 140) { bad = true; break; }
              if (q.x > x - 24 && q.x < x + 24 && q.y > y - 16 && q.y < y + 14) { if (!UNDER[q.type]) { bad = true; break; } un.push(q); continue; }
              /* nothing tall in front to hide it */
              if (!LOWOK[q.type] && q.x > x - 40 && q.x < x + 40 && q.y > y - 56 && q.y < y + 80) { bad = true; break; }
              /* and no tree or bamboo just in front whose leaves would spread over it */
              if (TALL.test(q.type) && q.x > x - 100 && q.x < x + 100 && q.y > y - 10 && q.y < y + 110) { bad = true; break; }
            }
          }
        }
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
      GG.spotRuns++; this._spotStamp = GG.stationStamp(9);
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
    labelOf: function () { return ['CONE', 'bottle']; },
    promptOf: function () {
      var D = this.peek(), C = D && D.cur;
      if (C && C.inDay < 0 && this.shut(C) >= 1) return 'Tap to slide your cone into the bottle';
      if (C && C.inDay >= 0 && this.dried(C) >= 1) return 'Tap to see your cone in the bottle';
      if (!this.readToday() && this.wcAnswer()) return 'Tap to look at the weather cone';
      return 'Tap to look at the pine cones';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      var T = GG.Time;
      if (T && (T.rain || T.snow)) this._wetAt = now();
      if (this._ticks < WAIT) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.days > 0 || D.cur || D.made)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Near the house there is a bench with a bowl, a bottle and some pine cones. Can you get a pine cone into the bottle?', 6000);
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
    /* a little bench with a bowl and a bottle, and a cone on a post, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 24, OY = 62;
      cv.width = 48 * S; cv.height = 68 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 1, 3, 21, 4.5);
        /* the post with its cone */
        c.fillStyle = '#7a5434'; c.fillRect(-21, -50, 3, 52); c.fillRect(-21, -50, 10, 2.5);
        c.strokeStyle = '#d8c8a0'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(-12.5, -48); c.lineTo(-12.5, -42); c.stroke();
        drawCone(c, -12.5, -42, 14, 0.8, Math.PI / 2);
        /* the bench */
        c.fillStyle = '#8a6440'; c.fillRect(-14, -16, 3, 18); c.fillRect(17, -16, 3, 18);
        c.fillStyle = '#a87c50'; c.fillRect(-16, -19, 38, 5);
        c.fillStyle = '#c49a68'; c.fillRect(-16, -19, 38, 1.6);
        /* the bowl of water */
        c.fillStyle = '#e8e2d4'; c.beginPath(); c.ellipse(-4, -21, 8, 4, 0, 0, Math.PI); c.fill();
        c.fillStyle = '#9ccbe8'; ell(c, -4, -21, 7, 1.8);
        /* the bottle, with a cone in it */
        c.fillStyle = 'rgba(190,222,240,0.75)'; c.fillRect(8, -38, 12, 19); c.fillRect(11.5, -46, 5, 9);
        drawCone(c, 14, -20, 14, 0.9, -Math.PI / 2);
        c.strokeStyle = 'rgba(120,160,180,0.9)'; c.lineWidth = 0.8; c.strokeRect(8, -38, 12, 19); c.strokeRect(11.5, -46, 5, 8);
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
        var sx = x + 2, sy = y - 50;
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
      this.v = { t0: Date.now(), wrong: {}, said: null };
      this.render();
      GG.UI.open('screen-bottle');
      var body = document.querySelector('#screen-bottle .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('bt-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('bt-stage');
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
    read: function (ans) {
      var v = this.v, D = this.data(), right = this.wcAnswer();
      if (!v || this.readToday() || !right) return;
      if (ans !== right) {
        v.wrong[ans] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        this.say('Look again at the hanging cone. Are its scales lying flat against it, or standing out from it?');
        this.renderButtons();
        return;
      }
      D.day = day(); D.days++;
      D.log.push([day(), right]);
      if (D.log.length > 8) D.log.splice(0, D.log.length - 8);
      GG.Save.data.sparkles += PAY_DAY;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.said = (right === 'damp'
        ? 'Yes! The scales have closed up, so the air is damp. Rain or snow makes the air damp.'
        : 'Yes! The scales are standing open, so the air is dry.') + ' \u2726 +' + PAY_DAY + ' for today\u2019s reading.';
      v.wrong = {};
      this.render(true);
    },
    soak: function () {
      var D = this.data();
      if (D.cur) return;
      D.cur = { soak: now(), inDay: -1 };
      if (GG.Sfx.click) GG.Sfx.click();
      GG.Save.save();
      this.v.said = 'You dropped an open pine cone into the bowl of water. Come back in an hour of the garden\u2019s day and see what it has done.';
      this.render(true);
    },
    bottle: function () {
      var D = this.data(), C = D.cur, msg = 'The closed cone slid through the neck of the bottle! Now leave it to dry for a few days.';
      if (!C || C.inDay >= 0 || this.shut(C) < 1) return;
      C.inDay = day();
      if (!D.got.shut) {
        D.got.shut = 1;
        GG.Save.data.sparkles += PAY_FIRST;
        msg += ' \u2726 +' + PAY_FIRST + ' for your first cone to close up.';
        if (GG.Sfx.coin) GG.Sfx.coin();
        if (GG.UI.refreshHud) GG.UI.refreshHud();
      } else if (GG.Sfx.click) GG.Sfx.click();
      GG.Save.save();
      this.v.said = msg;
      this.render(true);
    },
    keep: function () {
      var D = this.data(), C = D.cur;
      if (!C || C.inDay < 0 || this.dried(C) < 1) return;
      D.cur = null; D.made++;
      GG.Save.data.sparkles += PAY_BOTTLE;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      this.v.said = 'You put your cone in a bottle on the shelf. Ask people how it got in there! \u2726 +' + PAY_BOTTLE + ' There are more cones in the basket.';
      this.render(true);
    },
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data(), C = D.cur;
      if (keepSay && v.said) this.say(v.said);
      else {
        var line;
        if (!C) line = 'An open pine cone is far too wide to fit through the neck of the bottle. Soak one in the bowl of water, and see what happens.';
        else if (C.inDay < 0) line = this.shut(C) >= 1
          ? 'The cone\u2019s scales have closed up tight in the water, so it is thin enough to slide through the neck of the bottle now.'
          : 'Your cone is soaking in the bowl, and its scales are closing up. Come back in an hour of the garden\u2019s day.';
        else {
          var dd = this.dried(C);
          line = dd >= 1 ? 'Your cone has opened up inside the bottle as it dried! It is far too wide to come out through the neck now.'
            : (dd > 0 ? 'Your cone is drying in the bottle, and its scales are starting to open. Come back tomorrow.'
              : 'Your cone is in the bottle, still damp and closed. Let it dry for a few days.');
        }
        if (!this.readToday()) {
          var a = this.wcAnswer();
          line += a ? ' And look at the weather cone on its post: is the air damp or dry today?'
            : ' The weather cone is half open, as the air dries out after the weather. Look at it again a little later.';
        }
        this.say(line);
      }
      this.renderButtons();
      var note = GG.$('bt-note');
      if (note) note.textContent = 'Weather readings: ' + D.days + (D.made ? ' \u00b7 cones in bottles: ' + D.made : '') + '.';
      var lg = GG.$('bt-log');
      if (lg) {
        while (lg.firstChild) lg.removeChild(lg.firstChild);
        D.log.slice().reverse().forEach(function (e) {
          lg.appendChild(GG.el('li', '', 'Day ' + e[0] + ': the cone was ' + (e[1] === 'damp' ? 'closed, so the air was damp' : 'open, so the air was dry')));
        });
        lg.classList.toggle('hidden', !D.log.length);
        var lh = GG.$('bt-loghead'); if (lh) lh.classList.toggle('hidden', !D.log.length);
      }
      var fl = GG.$('bt-facts');
      if (fl && !fl.children.length) GG.BOTTLE_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
      this.draw();
    },
    renderButtons: function () {
      var v = this.v, self = this, D = this.data(), C = D.cur, $ = GG.$;
      var pick = $('bt-pick'), acts = $('bt-acts');
      [pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      var asking = !this.readToday() && !!this.wcAnswer();
      if (pick) {
        pick.classList.toggle('hidden', !asking);
        if (asking) [['damp', 'The air is damp'], ['dry', 'The air is dry']].forEach(function (o) {
          var b = GG.el('button', 'btn' + (v.wrong[o[0]] ? ' wrong' : ''), o[1]);
          if (v.wrong[o[0]]) b.disabled = true;
          b.addEventListener('click', function () { self.read(o[0]); });
          pick.appendChild(b);
        });
      }
      if (acts) {
        var add = function (label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); acts.appendChild(b); };
        if (!C) add('Soak a cone in the bowl', asking ? '' : 'primary', function () { self.soak(); });
        else if (C.inDay < 0 && this.shut(C) >= 1) add('Slide it into the bottle', 'primary', function () { self.bottle(); });
        else if (C.inDay >= 0 && this.dried(C) >= 1) add('Put it on the shelf', 'primary', function () { self.keep(); });
        if (!acts.children.length) add('Back to the garden', asking ? '' : 'primary', function () { GG.UI.close('screen-bottle'); self.close(); });
      }
    },
    draw: function () {
      var v = this.v, cv = GG.$('bt-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, D = this.data(), C = D.cur, T = GG.Time || {};
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var t = (Date.now() - v.t0) / 1000, i;
      /* the room, with a window on the weather */
      var g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, '#f4ecdc'); g.addColorStop(1, '#ece2cc');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      var WX = 24, WY = 22, WW = 150, WH = 110;
      c.fillStyle = T.rain ? '#98a6b2' : (T.snow ? '#c6ced6' : '#bfe2f6'); c.fillRect(WX, WY, WW, WH);
      c.save(); c.beginPath(); c.rect(WX, WY, WW, WH); c.clip();
      if (T.rain) {
        c.strokeStyle = 'rgba(230,240,250,0.75)'; c.lineWidth = 1.4;
        for (i = 0; i < 26; i++) { var rx = WX + ((i * 37 + t * 40) % WW), ry = WY + ((i * 53 + t * 260) % (WH + 20)) - 10; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 3, ry + 10); c.stroke(); }
      } else if (T.snow) {
        c.fillStyle = 'rgba(255,255,255,0.95)';
        for (i = 0; i < 30; i++) ell(c, WX + ((i * 41 + Math.sin(t + i) * 6) % WW), WY + ((i * 29 + t * 22) % (WH + 10)) - 5, 2.2, 2.2);
      } else {
        c.fillStyle = 'rgba(255,255,255,0.9)'; ell(c, WX + 50, WY + 40, 22, 9); ell(c, WX + 66, WY + 34, 16, 9); ell(c, WX + 108, WY + 70, 18, 7);
      }
      c.restore();
      c.strokeStyle = '#a07a50'; c.lineWidth = 6; c.strokeRect(WX, WY, WW, WH);
      c.lineWidth = 3; c.beginPath(); c.moveTo(WX + WW / 2, WY); c.lineTo(WX + WW / 2, WY + WH); c.moveTo(WX, WY + WH / 2); c.lineTo(WX + WW, WY + WH / 2); c.stroke();
      /* the shelf */
      c.fillStyle = '#b08858'; c.fillRect(0, CH - 40, CW, 40);
      c.fillStyle = '#c49a68'; c.fillRect(0, CH - 40, CW, 4);
      /* the weather cone, hanging from a hook below the window */
      var hx = WX + WW / 2, hy = WY + WH + 26, wo = this.wcOpen();
      c.fillStyle = '#7a5434'; c.fillRect(hx - 30, hy - 6, 60, 6);
      c.strokeStyle = '#d8c8a0'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx, hy + 22); c.stroke();
      drawCone(c, hx, hy + 22, 120, wo, Math.PI / 2);
      c.fillStyle = '#5a4a34'; c.font = 'bold 13px Nunito, sans-serif'; c.textAlign = 'center';
      c.fillText('weather cone', hx, CH - 50);
      /* the bowl of water, with a cone soaking in it */
      var bx = 330, by = CH - 70;
      var soaking = !!C && C.inDay < 0;
      if (soaking) drawCone(c, bx - 54, by - 20, 108, 1 - this.shut(C), -0.06);
      c.fillStyle = 'rgba(120,180,225,0.5)'; c.beginPath(); c.ellipse(bx, by - 8, 78, 16, 0, 0, TAU); c.fill();
      c.fillStyle = '#e8e2d4'; c.beginPath(); c.moveTo(bx - 82, by - 8); c.quadraticCurveTo(bx - 76, by + 30, bx, by + 30); c.quadraticCurveTo(bx + 76, by + 30, bx + 82, by - 8); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(150,140,120,0.8)'; c.lineWidth = 2; c.beginPath(); c.ellipse(bx, by - 8, 82, 18, 0, Math.PI, TAU); c.stroke();
      if (soaking && this.shut(C) < 1) {
        c.fillStyle = 'rgba(255,255,255,0.8)';
        for (i = 0; i < 4; i++) { var bb = (t * 0.7 + i * 0.25) % 1; ell(c, bx - 30 + i * 18, by - 10 - bb * 30, 2.4, 2.4); }
      }
      /* the bottle: a narrow neck, a round body */
      var ox = 486, NW = 46, BW = 120, BT = CH - 40, BH = 150, NT = BT - BH - 62;
      var inB = !!C && C.inDay >= 0;
      if (inB) drawCone(c, ox, BT - 6, 118, this.dried(C), -Math.PI / 2);
      else if (!C) {
        /* an open cone held over the bottle: far too wide for its neck */
        drawCone(c, ox, NT - 112, 100, 1, Math.PI / 2);
      }
      c.fillStyle = 'rgba(200,228,242,0.35)';
      c.beginPath();
      c.moveTo(ox - NW / 2, NT); c.lineTo(ox - NW / 2, BT - BH); c.quadraticCurveTo(ox - BW / 2, BT - BH + 6, ox - BW / 2, BT - BH + 40);
      c.lineTo(ox - BW / 2, BT - 6); c.quadraticCurveTo(ox - BW / 2, BT, ox - BW / 2 + 8, BT); c.lineTo(ox + BW / 2 - 8, BT); c.quadraticCurveTo(ox + BW / 2, BT, ox + BW / 2, BT - 6);
      c.lineTo(ox + BW / 2, BT - BH + 40); c.quadraticCurveTo(ox + BW / 2, BT - BH + 6, ox + NW / 2, BT - BH); c.lineTo(ox + NW / 2, NT); c.closePath();
      c.fill();
      c.strokeStyle = 'rgba(110,150,170,0.85)'; c.lineWidth = 3; c.stroke();
      c.fillStyle = 'rgba(150,190,210,0.95)'; c.fillRect(ox - NW / 2 - 4, NT - 6, NW + 8, 8);
      c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 4; c.beginPath(); c.moveTo(ox - BW / 2 + 12, BT - BH + 46); c.lineTo(ox - BW / 2 + 12, BT - 30); c.stroke();
      /* the bottles she has made, on a little wall shelf */
      var n = Math.min(D.made, 6);
      if (n) {
        c.fillStyle = '#a07a50'; c.fillRect(196, 126, 30 + n * 30, 6);
        for (i = 0; i < n; i++) {
          var sx = 216 + i * 30, sy = 126;
          drawCone(c, sx, sy - 3, 26, 1, -Math.PI / 2);
          c.fillStyle = 'rgba(200,228,242,0.45)'; c.fillRect(sx - 11, sy - 30, 22, 30); c.fillRect(sx - 4, sy - 40, 8, 10);
          c.strokeStyle = 'rgba(110,150,170,0.85)'; c.lineWidth = 1.2; c.strokeRect(sx - 11, sy - 30, 22, 30); c.strokeRect(sx - 4, sy - 40, 8, 10);
        }
      }
      c.fillStyle = '#4a4a44'; c.font = 'bold 15px Nunito, sans-serif'; c.textAlign = 'left';
      c.fillText(T.rain ? 'Raining' : (T.snow ? 'Snowing' : 'No rain or snow'), WX + WW + 18, WY + 20);
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-bottle"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  void BT;
})(window.GG = window.GG || {});
