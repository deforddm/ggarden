/* Guin's Garden - v1.72: The wind watch.

   Near the house there is a wind watch post: a little flag, a weather vane
   and a notebook. She looks at a scene of the garden (the smoke from the
   chimney, the vane, the flag, a bush, a small tree, a big tree and any
   loose paper) and works out how strong the wind is on the Beaufort scale,
   from force 0, calm, to force 7, a near gale. The wind changes every two
   hours of the garden's day, so she can come back and read it again.

   Every fact was checked (December 2026):
   - NOAA National Centers for Environmental Information, "Land Beaufort
     Scale": force 0 "Calm, smoke rises vertically"; 1 "Light air, direction
     of wind shown by smoke drift only" (1 to 3 mph); 2 "Light breeze, wind
     felt on face, leaves rustle, vanes moved by wind" (4 to 7 mph); 3
     "Gentle breeze, leaves and small twigs in constant motion, wind extends
     light flag" (8 to 12 mph); 4 "Moderate breeze, raises dust, loose paper,
     small branches move" (13 to 18 mph); 5 "Fresh breeze, small trees in
     leaf begin to sway" (19 to 24 mph); 6 "Strong breeze, large branches in
     motion, umbrellas used with difficulty" (25 to 31 mph); 7 "Near gale,
     whole trees in motion, inconvenience felt walking against the wind" (32
     to 38 mph); and on to 12, "Hurricane", 74 mph or more.
   - Royal Meteorological Society, "The Beaufort Wind Scale": "The scale was
     devised in 1805 by the Irish hydrographer Francis Beaufort", a Royal
     Navy officer serving on HMS Woolwich; before it "there was no standard
     scale"; it was adopted officially in the 1830s and "first used during
     the voyage of HMS Beagle under Captain Robert FitzRoy", who later went
     on to "set up the first Meteorological Office (Met Office) in Britain";
     the wind at 2 metres may be only 50 to 70 per cent of the figures given
     for 10 metres; force 1 is "Direction shown by smoke drift but not by
     wind vanes".

   Sparkles: 1 the first time each force is read right, 2 more when all
   eight have been, and 1 for the first right reading of each game day.
   Saved: Save.data.wind = { got, days, day, log: [[day, block, force]],
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the sock walk (195 garden frames) */
  var WAIT = 225;
  var REACH = 50, HINT = 380, CW = 600, CH = 340, BLOCK = 120;   // the wind changes every 120 game minutes
  var PAY_NEW = 1, PAY_ALL = 2, PAY_DAY = 1;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  var FORCES = [
    { name: 'Calm', mph: 'under 1 mph', signs: 'Smoke rises straight up.' },
    { name: 'Light air', mph: '1 to 3 mph', signs: 'Smoke drifts, but the weather vane does not move.' },
    { name: 'Light breeze', mph: '4 to 7 mph', signs: 'Leaves rustle and the weather vane turns. You feel it on your face.' },
    { name: 'Gentle breeze', mph: '8 to 12 mph', signs: 'Leaves and small twigs keep moving, and a light flag flies out.' },
    { name: 'Moderate breeze', mph: '13 to 18 mph', signs: 'Dust and loose paper blow about, and small branches move.' },
    { name: 'Fresh breeze', mph: '19 to 24 mph', signs: 'Small trees begin to sway.' },
    { name: 'Strong breeze', mph: '25 to 31 mph', signs: 'Large branches move, and umbrellas are hard to use.' },
    { name: 'Near gale', mph: '32 to 38 mph', signs: 'Whole trees move, and it is hard to walk against the wind.' }
  ];
  var N = FORCES.length;
  /* how often each force comes, out of 100 */
  var WEIGHT = [8, 14, 20, 20, 16, 11, 7, 4];

  GG.WIND_FACTS = [
    'The Beaufort scale was devised in 1805 by Francis Beaufort, an Irish hydrographer and Royal Navy officer, while he served on HMS Woolwich. Before that there was no standard way to describe the wind.',
    'It was made official in the 1830s, and first used on the voyage of HMS Beagle under Captain Robert FitzRoy. FitzRoy later set up Britain\u2019s first Meteorological Office.',
    'The scale goes all the way from force 0, calm, to force 12, a hurricane, with winds of 74 mph or more.',
    'Wind near the ground is gentler than higher up. At 2 metres it may be only 50 to 70 per cent as strong as the wind measured at 10 metres.'
  ];
  GG.WIND_FORCES = FORCES;

  function hz(i, j, s) { return GG.hash2(i, j, s); }
  function day() { return GG.Time ? GG.Time.day : 0; }
  function block() { return Math.floor(((GG.Time && GG.Time.minutes) || 0) / BLOCK); }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }

  /* ------------------------------------------------------------------
     the scene: everything sways or drifts by how strong the wind is
     ------------------------------------------------------------------ */
  function drawScene(c, f, t, dark) {
    var i, w = f / 7;                 // 0 to 1
    var sway = function (amp, speed, ph) { return Math.sin(t * speed + (ph || 0)) * amp; };
    /* sky and ground */
    var g = c.createLinearGradient(0, 0, 0, CH);
    g.addColorStop(0, dark ? '#3a4a6a' : '#a8d4f0'); g.addColorStop(1, dark ? '#5a6a7a' : '#e0f0f8');
    c.fillStyle = g; c.fillRect(0, 0, CW, CH);
    c.fillStyle = dark ? '#3e5a3a' : '#8cc070'; c.fillRect(0, 262, CW, CH - 262);
    c.fillStyle = dark ? '#34502f' : '#7ab060'; c.fillRect(0, 262, CW, 6);
    /* clouds drift faster in a stronger wind */
    c.fillStyle = dark ? 'rgba(200,210,230,0.35)' : 'rgba(255,255,255,0.85)';
    for (i = 0; i < 3; i++) {
      var cx = ((i * 230 + t * (4 + f * 9)) % (CW + 160)) - 80, cy = 40 + i * 22;
      ell(c, cx, cy, 34, 11); ell(c, cx + 22, cy - 6, 22, 11); ell(c, cx - 20, cy - 2, 18, 9);
    }
    /* the cottage, its chimney and its smoke */
    c.fillStyle = dark ? '#8a8070' : '#f2e6d0'; c.fillRect(40, 186, 110, 76);
    c.fillStyle = dark ? '#5a3030' : '#b04a40';
    c.beginPath(); c.moveTo(30, 190); c.lineTo(95, 140); c.lineTo(160, 190); c.closePath(); c.fill();
    c.fillStyle = '#8a5a44'; c.fillRect(124, 132, 14, 34);
    c.fillStyle = dark ? '#d8c070' : '#7a9ab8'; c.fillRect(56, 204, 22, 22); c.fillRect(112, 204, 22, 22);
    c.fillStyle = '#7a5038'; c.fillRect(84, 224, 22, 38);
    for (i = 0; i < 9; i++) {
      var k = ((t * 0.5 + i / 9) % 1), up = k * 110;
      /* calm: straight up; then it leans with the wind */
      var lean = f === 0 ? 0 : (f === 1 ? 0.35 : Math.min(3.2, 0.5 + f * 0.45));
      var sx = 131 + up * lean + sway(f ? 2 : 1, 2, i) * (1 + k), sy = 128 - up / (1 + lean * 0.6);
      c.fillStyle = 'rgba(220,220,225,' + (0.55 * (1 - k)).toFixed(2) + ')';
      ell(c, sx, sy, 6 + k * 12, 5 + k * 9);
    }
    /* the weather vane on the roof: still at force 0 and 1 */
    c.save(); c.translate(95, 140);
    c.strokeStyle = '#3a3a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -26); c.stroke();
    var va = f >= 2 ? 0.05 * Math.sin(t * (2 + f)) : 0.9;
    c.translate(0, -26); c.scale(Math.cos(va), 1);
    c.fillStyle = '#3a3a3a'; c.beginPath(); c.moveTo(-16, 0); c.lineTo(10, -2); c.lineTo(10, 2); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(-16, 0); c.lineTo(-22, -6); c.lineTo(-18, 0); c.lineTo(-22, 6); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(10, -5); c.lineTo(17, 0); c.lineTo(10, 5); c.closePath(); c.fill();
    c.restore();
    /* the flag: limp, then stirring, then flying out (force 3 and up) */
    c.strokeStyle = '#6a6a6a'; c.lineWidth = 3; c.beginPath(); c.moveTo(200, 262); c.lineTo(200, 120); c.stroke();
    flag(c, 201, 124, 52, 26, f, t);
    /* a leafy bush: still, then rustling, then always moving */
    var bj = f >= 2 ? (f >= 3 ? 1.6 + f * 0.25 : 0.7) : 0;
    for (i = 0; i < 22; i++) {
      var bx = 262 + (hz(i, 1, 51) - 0.5) * 60, by = 240 + (hz(i, 2, 51) - 0.5) * 34;
      c.fillStyle = i % 3 ? (dark ? '#2e5a2e' : '#3e8a3e') : (dark ? '#3a6a34' : '#5aa84a');
      ell(c, bx + sway(bj, 9 + hz(i, 3, 51) * 6, i), by + sway(bj * 0.6, 11, i * 2), 9, 7, hz(i, 4, 51) * 3);
    }
    /* a small tree: it sways from force 5 */
    var sa = f >= 5 ? sway(0.05 + (f - 5) * 0.04, 1.6, 1) + 0.04 * (f - 4) : 0;
    var st = f >= 3 ? sway(1.5 + f * 0.4, 6, 2) : 0;   // its twigs move from force 3
    c.save(); c.translate(360, 262); c.rotate(sa);
    c.fillStyle = '#7a5434'; c.fillRect(-4, -80, 8, 80);
    c.fillStyle = dark ? '#2a5030' : '#3a7a44';
    ell(c, st, -96, 30, 28); ell(c, -16 + st * 0.6, -80, 22, 18); ell(c, 16 + st * 0.8, -82, 22, 18);
    c.restore();
    /* a big tree: its large branches move from force 6, the whole tree at 7 */
    var ta = f >= 7 ? sway(0.06, 1.2, 0.4) + 0.05 : 0;
    c.save(); c.translate(500, 262); c.rotate(ta);
    c.fillStyle = '#6a4630'; c.fillRect(-9, -150, 18, 150);
    var lb = f >= 6 ? sway(0.12, 1.8, 0) : (f >= 4 ? sway(0.03, 2.4, 0) : 0);
    for (var s2 = -1; s2 <= 1; s2 += 2) {
      c.save(); c.translate(0, -110); c.rotate(s2 * 0.7 + lb * s2);
      c.fillStyle = '#6a4630'; c.fillRect(-3, -56, 6, 56);
      c.fillStyle = dark ? '#284a2c' : '#357040'; ell(c, 0, -60, 28, 22);
      c.restore();
    }
    c.fillStyle = dark ? '#2c5232' : '#3d7a48'; ell(c, 0 + lb * 40, -170, 46, 36);
    c.restore();
    /* loose paper and dust, from force 4 */
    if (f >= 4) {
      for (i = 0; i < 2 + (f - 4); i++) {
        var px = ((t * (60 + f * 22) + i * 260) % (CW + 80)) - 40, py = 246 - Math.abs(Math.sin(t * 3 + i)) * (12 + f * 3);
        c.save(); c.translate(px, py); c.rotate(t * 4 + i);
        c.fillStyle = '#fbfaf4'; c.fillRect(-7, -5, 14, 10);
        c.restore();
      }
      c.fillStyle = 'rgba(190,170,130,0.35)';
      for (i = 0; i < 6; i++) { var dx = ((t * (90 + f * 20) + i * 97) % (CW + 40)) - 20; ell(c, dx, 256 - (i % 3) * 4, 10, 3); }
    }
    /* someone with an umbrella, from force 6 */
    if (f >= 6) {
      var hx = 430 + (f >= 7 ? sway(3, 3, 0) - 4 : 0), hy = 262, lean2 = f >= 7 ? -0.18 : -0.08;
      c.save(); c.translate(hx, hy); c.rotate(lean2);
      c.fillStyle = '#4a6a9a'; c.fillRect(-6, -40, 12, 26);
      c.fillStyle = '#3a3a4a'; c.fillRect(-6, -14, 5, 14); c.fillRect(1, -14, 5, 14);
      c.fillStyle = '#f0d0b0'; ell(c, 0, -48, 8, 8);
      c.strokeStyle = '#3a3a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(6, -36); c.lineTo(14, -66); c.stroke();
      c.save(); c.translate(14, -66); c.rotate(-0.5 + sway(0.25, 7, 1));
      c.fillStyle = '#e8b030';
      c.beginPath(); c.moveTo(-20, 4); c.quadraticCurveTo(0, f >= 7 ? 10 : -16, 20, 4); c.closePath(); c.fill();
      c.restore();
      c.restore();
    }
  }
  GG.drawWindScene = drawScene;
  /* a flag on a pole at x, y (its top corner), len long and h deep: it
     hangs down the pole when calm and flies out flat from force 3. Its
     edge by the pole stays upright; the far edge droops and ripples. */
  var DROOP = [1.43, 1.33, 0.87, 0.31, 0.14, 0.08, 0.05, 0.04];
  function flag(c, x, y, len, h, f, t) {
    var a = DROOP[Math.max(0, Math.min(7, f))], n = 8, i, rip = f >= 2 ? 1.2 + f * 0.5 : 0.3, sp = 3 + f * 1.4;
    var pt = function (u, edge) {
      var aa = a + (f >= 2 ? Math.sin(t * sp - u * 4) * 0.06 * u : 0);
      return [x + len * u * Math.cos(aa), y + len * u * Math.sin(aa) + edge * h + Math.sin(t * sp - u * 5 + edge) * rip * u];
    };
    c.fillStyle = '#e8584a';
    c.beginPath(); c.moveTo(x, y);
    for (i = 1; i <= n; i++) { var p = pt(i / n, 0); c.lineTo(p[0], p[1]); }
    for (i = n; i >= 0; i--) { var q = pt(i / n, 1); c.lineTo(q[0], q[1]); }
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.12)';
    c.beginPath(); var m0 = pt(0.5, 0), m1 = pt(0.5, 1); c.moveTo(m0[0], m0[1]); c.lineTo(m1[0], m1[1]); var e1 = pt(1, 1), e0 = pt(1, 0); c.lineTo(e1[0], e1[1]); c.lineTo(e0[0], e0[1]); c.closePath(); c.fill();
  }

  /* ------------------------------------------------------------------ */
  var WD = GG.Wind = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, wind: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    data: function () {
      var d = GG.Save.data;
      if (!d.wind || typeof d.wind !== 'object') d.wind = {};
      var s = d.wind;
      if (!s.got || typeof s.got !== 'object') s.got = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!Array.isArray(s.log)) s.log = [];
      return s;
    },
    peek: function () { var s = GG.Save.data.wind; return s && typeof s === 'object' ? s : null; },
    /* the force of the wind on a day, in one two-hour block of it */
    forceAt: function (dd, bl) {
      var r = hz(dd | 0, bl | 0, 7401) * 100, acc = 0;
      for (var i = 0; i < N; i++) { acc += WEIGHT[i]; if (r < acc) return i; }
      return N - 1;
    },
    force: function () { return this.forceAt(day(), block()); },
    readNow: function () {
      var D = this.peek(), L = D && D.log, last = L && L.length ? L[L.length - 1] : null;
      return !!(last && last[0] === day() && last[1] === block());
    },

    /* ---------- where it is ---------- */
    /* v1.72.1: ready to have a spot (see GG.stationStamp) */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(6);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(6); return this._spot; }
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i, others = [];
      var add = function (o, r) { if (o) others.push([o.x, o.y, r]); };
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
        if (RB && (bk = RB[k]) !== undefined && bk !== 'garden' && bk !== 'meadow' && bk !== 'orchard') continue;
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
        if (bm !== 'garden' && bm !== 'meadow' && bm !== 'orchard') continue;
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
              if (!LOWOK[q.type] && q.x > x - 40 && q.x < x + 40 && q.y > y - 60 && q.y < y + 80) { bad = true; break; }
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
      this._spot = found || { x: H.x + 520, y: H.y - 480 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(6);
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
      return s && x > s.x - 26 && x < s.x + 26 && y > s.y - 80 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['WIND', 'watch']; },
    promptOf: function () { return this.readNow() ? 'Tap to look at your wind log' : 'Tap to read the wind'; },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.days > 0 || (D.got && Object.keys(D.got).length))) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Near the house there is a wind watch post with a flag and a weather vane. Look at the smoke, the flag and the trees, and work out how strong the wind is!', 6000);
    },

    /* ---------- in the world ---------- */
    collect: function (list, cam) {
      var s = this.spot();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 60 || s.x > cam.x + vw + 60 || s.y < cam.y - 10 || s.y > cam.y + vh + 100) return;
      this._entry.y = s.y;
      var U = this._under;
      if (U && U.size) {
        var j = 0;
        for (var i = 0; i < list.length; i++) { var e = list[i]; if (!(e.p && U.has(e.p))) list[j++] = e; }
        list.length = j;
      }
      list.push(this._entry);
    },
    /* a post with a notebook box, painted once; the flag is drawn live */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 24, OY = 84;
      cv.width = 48 * S; cv.height = 92 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 14, 4);
        c.fillStyle = '#7a7a80'; c.fillRect(-2, -80, 4, 82);
        /* the notebook box */
        c.fillStyle = '#4a7ab0'; c.fillRect(-9, -40, 18, 14);
        c.fillStyle = '#fbfaf4'; c.fillRect(-6, -37, 12, 8);
        c.fillStyle = '#4a4a44'; c.fillRect(-4, -35, 8, 1); c.fillRect(-4, -32, 6, 1);
        /* the little vane on top */
        c.fillStyle = '#3a3a3a'; c.fillRect(-10, -83, 20, 2);
        c.beginPath(); c.moveTo(10, -85); c.lineTo(14, -82); c.lineTo(10, -79); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(-10, -82); c.lineTo(-14, -86); c.lineTo(-12, -82); c.lineTo(-14, -78); c.closePath(); c.fill();
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y), f = this.force();
      c.drawImage(this.sprite(), x - 24, y - 84, 48, 92);
      /* the flag, flying out as far as the wind says */
      var t = (GG.Time && GG.Time.minutes) || 0;
      flag(c, x + 2, y - 74, 18, 9, f, t * 0.5);
      if (!this.readNow()) {
        var g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x - 14, sy = y - 54;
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
      var f = this.force();
      this.v = { stage: this.readNow() ? 'log' : 'read', f: f, wrong: {}, t0: Date.now() };
      this.render();
      GG.UI.open('screen-wind');
      var body = document.querySelector('#screen-wind .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('wd-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('wd-stage');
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
        self._raf = window.requestAnimationFrame(step);
      };
      this._raf = window.requestAnimationFrame(step);
    },
    tick: function () { this.draw(); },
    /* say which force it is */
    pick: function (f) {
      var v = this.v, D = this.data();
      if (!v || v.stage !== 'read' || !(f >= 0 && f < N)) return;
      if (f !== v.f) {
        v.wrong[f] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        var hint = f < v.f ? 'It is windier than that.' : 'It is calmer than that.';
        this.say('Not quite. At force ' + f + ', ' + FORCES[f].name.toLowerCase() + ': ' + FORCES[f].signs.charAt(0).toLowerCase() + FORCES[f].signs.slice(1) + ' ' + hint + ' Look at the smoke, the flag and the trees again.');
        this.renderButtons();
        return;
      }
      var F = FORCES[f], msg = 'Yes! Force ' + f + ', ' + F.name.toLowerCase() + ', is ' + F.mph + '. ' + F.signs;
      D.log.push([day(), block(), f]);
      if (D.log.length > 8) D.log.splice(0, D.log.length - 8);
      if (!D.got[f]) {
        D.got[f] = 1;
        GG.Save.data.sparkles += PAY_NEW;
        msg += ' The first time you have seen force ' + f + '! \u2726 +' + PAY_NEW;
        if (Object.keys(D.got).length === N) { GG.Save.data.sparkles += PAY_ALL; msg += ' You have seen every force from 0 to 7! \u2726 +' + PAY_ALL; }
        if (GG.Sfx.coin) GG.Sfx.coin();
      } else if (GG.Sfx.click) GG.Sfx.click();
      if (D.day !== day()) {
        D.day = day(); D.days++;
        GG.Save.data.sparkles += PAY_DAY;
        msg += ' \u2726 +' + PAY_DAY + ' for today\u2019s reading.';
      }
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'log'; v.said = msg;
      this.say(msg + ' The wind changes every two hours: come back later and read it again.');
      this.render(true);
    },
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data();
      if (!keepSay) {
        if (v.stage === 'read') this.say('How strong is the wind? Look at the smoke, the weather vane, the flag, the bush and the trees, then pick its force on the Beaufort scale.');
        else this.say('You have read the wind for now. It changes every two hours: come back later and read it again.');
      }
      this.renderButtons();
      var note = GG.$('wd-note');
      if (note) note.textContent = 'Forces seen: ' + Object.keys(D.got).length + ' of 8' + (D.days ? ' \u00b7 days of wind watching: ' + D.days : '') + '.';
      var lg = GG.$('wd-log');
      if (lg) {
        while (lg.firstChild) lg.removeChild(lg.firstChild);
        D.log.slice().reverse().forEach(function (e) {
          var h = (e[1] * BLOCK) / 60, lab = (h % 12 === 0 ? 12 : h % 12) + (h < 12 ? 'am' : 'pm');
          lg.appendChild(GG.el('li', '', 'Day ' + e[0] + ', from ' + lab + ': force ' + e[2] + ', ' + FORCES[e[2]].name.toLowerCase()));
        });
        lg.classList.toggle('hidden', !D.log.length);
        var lh = GG.$('wd-loghead'); if (lh) lh.classList.toggle('hidden', !D.log.length);
      }
      var fl = GG.$('wd-facts');
      if (fl && !fl.children.length) GG.WIND_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
      this.draw();
    },
    renderButtons: function () {
      var v = this.v, self = this, D = this.data(), box = GG.$('wd-scale');
      if (!box) return;
      while (box.firstChild) box.removeChild(box.firstChild);
      box.classList.toggle('hidden', v.stage !== 'read');
      if (v.stage !== 'read') return;
      FORCES.forEach(function (F, f) {
        var b = GG.el('button', 'btn' + (v.wrong[f] ? ' wrong' : ''));
        b.appendChild(GG.el('b', '', f + '  ' + F.name + (D.got[f] ? ' \u2713' : '')));
        b.appendChild(GG.el('span', '', F.signs));
        if (v.wrong[f]) b.disabled = true;
        b.addEventListener('click', function () { self.pick(f); });
        box.appendChild(b);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('wd-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var t = (Date.now() - v.t0) / 1000, dark = !!(GG.Time && GG.Time.isDark && GG.Time.isDark());
      drawScene(c, v.f, t, dark);
      if (v.stage === 'log') {
        c.fillStyle = 'rgba(251,248,240,0.9)';
        c.beginPath(); if (c.roundRect) c.roundRect(CW - 190, 12, 176, 40, 10); else c.rect(CW - 190, 12, 176, 40); c.fill();
        c.fillStyle = '#4a4a44'; c.font = 'bold 15px Nunito, sans-serif'; c.textAlign = 'center';
        c.fillText('Force ' + v.f + ': ' + FORCES[v.f].name, CW - 102, 38);
      }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-wind"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
