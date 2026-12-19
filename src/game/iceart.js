/* Guin's Garden - v1.66: Ice suncatchers.

   In the snowy months (December to February, the same as the snow) a
   little wooden table with a round tin on it stands in the meadow near the
   house, under a wooden frame to hang things from. She lays leaves,
   berries, a cone and other bits from the garden in the tin of water, with
   a loop of string, and leaves it out in the frost. A few hours later (in
   the game) it has frozen: she pops it out and hangs it on the frame, where
   it glints in the light. Three can hang there at once.

   Sources:
   - Royal Horticultural Society (RHS), family activities, "Ice mobiles":
     "Natural materials collected from your garden or on a walk (leaves,
     seed heads, berries, small twigs)"; lay the string so it runs "right
     into the shapes allowing the string to freeze into each one"; if it is
     below freezing outside, leave the tray outdoors "overnight if
     possible", otherwise use the freezer; "gently remove the ice from the
     shapes", with "a little warm water" if needed and an adult to help;
     hang it "outside in your garden on a tree or near the window", where
     it will "gradually begin to melt".
   - University of Michigan, Matthaei Botanical Gardens & Nichols Arboretum,
     "How to make an ice collage": "Choose a cold day when the temperature
     is below freezing"; "gathering only from the ground or plants you have
     permission to use"; drape both ends of the string "into the water and
     leaving the middle section dry"; "Leaving them out overnight is usually
     a good bet"; "a piece of beautiful, ephemeral winter art".
   - National Geographic Kids, "Make an ice sun catcher": "Things like pine
     needles, pinecones, red leaves, and berries work well"; "Pop the
     sculpture out of the pan"; "Hang it from a branch".
   - USGS Water Science School, "Water Density": "Upon freezing, the density
     of ice decreases by about 9 percent"; "The density of ice is about 90
     percent that of water"; "ice is less dense than liquid water, which
     causes it to float"; "water at about 39°F (4°C) is denser than water at
     32°F (0°C)".
   - Scientific American (from The Conversation), "Salt Doesn't Melt Ice -
     Here's How It Makes Winter Streets Safer": "If the water is mixed with
     salt, though, the freezing temperature of the solution is lower than 32
     F"; road salt solutions lower it "to around 15 F".
*/
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2;
  var REACH = 50, HINT = 380, FREEZE = 360, KEEP = 3, FIRST_PAY = 2, PAY = 1, SLOTS_N = 6;
  var CW = 600, CH = 380;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1 };

  var ITEMS = {
    maple: { name: 'Red leaf', tip: 'a fallen maple leaf' },
    birch: { name: 'Yellow leaf', tip: 'a little fallen leaf' },
    pine: { name: 'Pine sprig', tip: 'a few needles' },
    cone: { name: 'Small cone', tip: 'from under a pine' },
    hips: { name: 'Rose hips', tip: 'red berries' },
    orange: { name: 'Orange slice', tip: 'a dried one' },
    fern: { name: 'Fern', tip: 'a small frond' },
    twig: { name: 'Twig', tip: 'with its buds' }
  };
  var ORDER = ['maple', 'birch', 'pine', 'cone', 'hips', 'orange', 'fern', 'twig'];
  /* where the bits lie in the round tin, as shares of its radius */
  var SLOT = [[0, 0.08], [-0.46, -0.16], [0.46, -0.12], [-0.38, 0.42], [0.4, 0.44], [0.02, 0.58]];

  GG.ICE_FACTS = [
    'Water freezes into ice at 0 \u00b0C, which is 32 \u00b0F.',
    'When water freezes it takes up about a tenth more room, so ice is lighter than the same amount of water. That is why ice floats.',
    'Water is at its heaviest for its size at about 4 \u00b0C (39 \u00b0F), a little warmer than freezing.',
    'Salt makes water freeze at a lower temperature, which is why salt is spread on icy roads. Below about \u22129 \u00b0C (15 \u00b0F) it does not help much.',
    'Ice art freezes best out of doors on a night below freezing. If it is not cold enough, a freezer works too.',
    'If the ice sticks in its dish, a little warm water round the outside helps it slide out.',
    'Once it hangs outside, ice art slowly melts away. It lasts only as long as the cold.',
    'Only use bits you find on the ground, or from plants you have permission to pick.'
  ];
  GG.ICE_LOOK = 'Try it at home: put a little water in a saucer or a lid, lay leaves, berries, twigs and cones in it, and drape a loop of string in so both ends sit in the water. On a night below freezing, leave it outside. In the morning ask a grown-up to help you get it out, then hang it on a tree or near a window.';

  function nowMin() { var T = GG.Time; return T ? T.day * 1440 + T.minutes : 0; }
  function season(self) { return self.force != null ? !!self.force : !!(GG.Snow && GG.Snow.season && GG.Snow.season()); }

  /* ------------------------------------------------------------------ */
  /* the bits, drawn at 0,0 about 40 px across (scale with c.scale)      */
  /* ------------------------------------------------------------------ */
  function drawItem(c, k) {
    var i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    switch (k) {
      case 'maple':
        c.fillStyle = '#d2452c';
        c.beginPath();
        var pts = [[0, -20], [5, -9], [13, -13], [11, -3], [20, -2], [12, 5], [14, 12], [4, 9], [0, 14], [-4, 9], [-14, 12], [-12, 5], [-20, -2], [-11, -3], [-13, -13], [-5, -9]];
        c.moveTo(pts[0][0], pts[0][1]);
        for (i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
        c.closePath(); c.fill();
        c.strokeStyle = '#8e2a18'; c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(0, 20); c.lineTo(0, -16); c.moveTo(0, 2); c.lineTo(-15, -3); c.moveTo(0, 2); c.lineTo(15, -3); c.stroke();
        break;
      case 'birch':
        c.fillStyle = '#e8b83a';
        c.beginPath(); c.moveTo(0, -17); c.quadraticCurveTo(13, -6, 0, 14); c.quadraticCurveTo(-13, -6, 0, -17); c.fill();
        c.strokeStyle = '#a07a1c'; c.lineWidth = 1.1;
        c.beginPath(); c.moveTo(0, 19); c.lineTo(0, -14);
        for (i = 0; i < 4; i++) { var y = -10 + i * 6; c.moveTo(0, y + 3); c.lineTo(-6, y); c.moveTo(0, y + 3); c.lineTo(6, y); }
        c.stroke();
        break;
      case 'pine':
        c.strokeStyle = '#6a4a2a'; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(0, 18); c.lineTo(0, -18); c.stroke();
        c.strokeStyle = '#2f6e3e'; c.lineWidth = 1.3;
        c.beginPath();
        for (i = 0; i < 9; i++) {
          var py = 14 - i * 3.8;
          c.moveTo(0, py); c.lineTo(-11 + i * 0.5, py - 7);
          c.moveTo(0, py); c.lineTo(11 - i * 0.5, py - 7);
        }
        c.stroke();
        break;
      case 'cone':
        c.fillStyle = '#7a5230';
        c.beginPath(); c.ellipse(0, 0, 9, 16, 0, 0, TAU); c.fill();
        c.strokeStyle = '#4e3218'; c.lineWidth = 1;
        for (i = 0; i < 6; i++) {
          var cy = -12 + i * 5;
          c.beginPath(); c.moveTo(-8 + Math.abs(cy) * 0.12, cy); c.quadraticCurveTo(0, cy + 4, 8 - Math.abs(cy) * 0.12, cy); c.stroke();
        }
        c.fillStyle = 'rgba(255,230,190,0.25)';
        c.beginPath(); c.ellipse(-3, -4, 3, 8, 0, 0, TAU); c.fill();
        break;
      case 'hips':
        c.strokeStyle = '#5a4a2a'; c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(0, -16); c.lineTo(-7, -2); c.moveTo(0, -16); c.lineTo(6, 0); c.moveTo(0, -16); c.lineTo(0, 6); c.stroke();
        [[-7, 1], [6, 3], [0, 10]].forEach(function (b) {
          c.fillStyle = '#c2281e';
          c.beginPath(); c.ellipse(b[0], b[1], 5, 6.5, 0, 0, TAU); c.fill();
          c.fillStyle = 'rgba(255,200,190,0.5)';
          c.beginPath(); c.arc(b[0] - 1.6, b[1] - 2, 1.6, 0, TAU); c.fill();
          c.fillStyle = '#3a2a18';
          c.beginPath(); c.arc(b[0], b[1] + 6, 1.2, 0, TAU); c.fill();
        });
        break;
      case 'orange':
        c.fillStyle = '#f0a43a';
        c.beginPath(); c.arc(0, 0, 15, 0, TAU); c.fill();
        c.fillStyle = '#f7c46a';
        c.beginPath(); c.arc(0, 0, 12, 0, TAU); c.fill();
        c.strokeStyle = '#e88a22'; c.lineWidth = 1.2;
        c.beginPath();
        for (i = 0; i < 9; i++) { var a = i * TAU / 9; c.moveTo(0, 0); c.lineTo(Math.cos(a) * 12, Math.sin(a) * 12); }
        c.stroke();
        break;
      case 'fern':
        c.strokeStyle = '#3f7a2c'; c.lineWidth = 1.4;
        c.beginPath(); c.moveTo(0, 19); c.quadraticCurveTo(2, 0, -2, -19); c.stroke();
        c.fillStyle = '#4f9a38';
        for (i = 0; i < 8; i++) {
          var fy = 14 - i * 4.4, fl = 9 - i * 0.9;
          c.beginPath(); c.ellipse(-fl / 2 - 1, fy - 1, fl / 2, 1.8, -0.3, 0, TAU); c.fill();
          c.beginPath(); c.ellipse(fl / 2 + 1, fy - 1, fl / 2, 1.8, 0.3, 0, TAU); c.fill();
        }
        break;
      default:
        c.strokeStyle = '#6b4a30'; c.lineWidth = 2.2;
        c.beginPath(); c.moveTo(-2, 19); c.lineTo(1, 2); c.lineTo(-1, -18); c.moveTo(1, 2); c.lineTo(10, -8); c.moveTo(-1, -6); c.lineTo(-9, -13); c.stroke();
        c.fillStyle = '#8a5a3a';
        [[-1, -19], [10, -9], [-9, -14], [1, 4]].forEach(function (b) { c.beginPath(); c.ellipse(b[0], b[1], 1.8, 2.8, 0, 0, TAU); c.fill(); });
    }
  }
  /* the bits of one piece, laid out in a disc of radius R */
  function layout(c, items, seed, R) {
    for (var i = 0; i < items.length && i < SLOTS_N; i++) {
      var s = SLOT[i];
      c.save();
      c.translate(s[0] * R, s[1] * R);
      c.rotate((GG.hash2(seed, i, 7101) - 0.5) * 2.4);
      var k = R / 62;
      c.scale(k, k);
      drawItem(c, items[i]);
      c.restore();
    }
  }
  /* the frozen disc, with its bits inside and the string loop on top */
  function drawIce(c, items, seed, R, frost) {
    /* the string loop */
    c.strokeStyle = '#d8c8a8'; c.lineWidth = Math.max(1, R * 0.035);
    c.beginPath(); c.moveTo(-R * 0.18, -R * 0.78); c.bezierCurveTo(-R * 0.25, -R * 1.45, R * 0.25, -R * 1.45, R * 0.18, -R * 0.78); c.stroke();
    c.save();
    c.beginPath(); c.arc(0, 0, R, 0, TAU); c.clip();
    c.fillStyle = 'rgba(214,234,244,0.55)'; c.fillRect(-R, -R, R * 2, R * 2);
    layout(c, items, seed, R);
    /* the ice over the bits: milky in the middle, clear at the rim */
    var g = c.createRadialGradient(-R * 0.25, -R * 0.3, R * 0.1, 0, 0, R);
    g.addColorStop(0, 'rgba(255,255,255,0.32)'); g.addColorStop(0.7, 'rgba(225,240,250,' + (0.2 + frost * 0.2).toFixed(2) + ')'); g.addColorStop(1, 'rgba(190,220,240,0.45)');
    c.fillStyle = g; c.fillRect(-R, -R, R * 2, R * 2);
    /* little bubbles and a crack or two */
    c.fillStyle = 'rgba(255,255,255,0.6)';
    for (var i = 0; i < 14; i++) {
      var a = GG.hash2(seed, i, 7102) * TAU, d = Math.sqrt(GG.hash2(seed, i, 7103)) * R * 0.8;
      c.beginPath(); c.arc(Math.cos(a) * d, Math.sin(a) * d, Math.max(0.6, R * 0.018 * (0.5 + GG.hash2(seed, i, 7104))), 0, TAU); c.fill();
    }
    c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = Math.max(0.6, R * 0.012);
    c.beginPath(); c.moveTo(R * 0.3, -R * 0.9); c.lineTo(R * 0.12, -R * 0.4); c.lineTo(R * 0.24, -R * 0.1); c.stroke();
    c.restore();
    /* the shine on the rim */
    c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = Math.max(1, R * 0.05);
    c.beginPath(); c.arc(0, 0, R * 0.92, Math.PI * 1.05, Math.PI * 1.45); c.stroke();
    c.strokeStyle = 'rgba(150,190,215,0.7)'; c.lineWidth = Math.max(0.8, R * 0.02);
    c.beginPath(); c.arc(0, 0, R, 0, TAU); c.stroke();
  }
  GG.drawIceArt = drawIce;

  /* ------------------------------------------------------------------ */
  var IA = GG.IceArt = {
    v: null, open_: false, force: null, _ticks: 0, _hintT: 0, _entry: { y: 0, iceArt: true }, _bound: false, _spot: undefined, _spotProps: null, _spr: {},
    items: function () { return ORDER.slice(); },
    season: function () { return season(this); },
    data: function () {
      var d = GG.Save.data;
      if (!d.ice || typeof d.ice !== 'object') d.ice = {};
      var s = d.ice;
      if (!(s.n >= 0)) s.n = 0;
      if (!Array.isArray(s.hung)) s.hung = [];
      return s;
    },
    peek: function () { var s = GG.Save.data.ice; return s && typeof s === 'object' ? s : null; },
    /* what the tin holds: 'empty', 'freezing' or 'ready' */
    state: function () {
      var D = this.peek(), M = D && D.mould;
      if (!M || !Array.isArray(M.items)) return 'empty';
      return nowMin() - M.t >= FREEZE ? 'ready' : 'freezing';
    },
    left: function () {
      var D = this.peek(), M = D && D.mould;
      return M ? Math.max(0, FREEZE - (nowMin() - M.t)) : 0;
    },

    /* ---------- where it is ---------- */
    /* an open patch of garden or meadow near the house, clear of the other
       things to do. Only worked out once she has been in the garden for a
       moment (the first frames have plenty to do already), and only in the
       snowy months; worked out again only if the world's props change */
    /* v1.72.1: ready to have a spot (see GG.stationStamp) */
    spotReady: function () { return !!this.season() && this._ticks >= 45; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || !this.season() || this._ticks < 45) return null;
      if (this._spotProps === W.props && this._spot !== undefined) return this._spot;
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
      add(W.DOOR, 300);
      var holes = GG.UnderSnow && GG.UnderSnow.holes ? GG.UnderSnow.holes() : [];
      for (i = 0; i < holes.length; i++) add(holes[i], 220);
      var BS = 80, bins = GG.houseBins(W), NF = GG.houseSolid(W), SPOTS = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1, bed: 1, noticeboard: 1, sign: 1 };
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 360, 1100), found = null, under = null, RB = GG.ringBioKnown(W), bk;
      for (var k = span[0]; k < span[1] && !found; k++) {
        var x = H.x + cand[k][1], y = H.y + cand[k][2];
        if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) continue;
        if (RB && (bk = RB[k]) !== undefined && bk !== 'garden' && bk !== 'meadow') continue;
        if (NF.inside(x - 46, x + 46, y - 24, y + 16)) continue;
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
        if (bm !== 'meadow' && bm !== 'garden') continue;
        var un = [];
        var gx0 = Math.floor((x - 140) / BS), gx1 = Math.floor((x + 140) / BS), gy0 = Math.floor((y - 140) / BS), gy1 = Math.floor((y + 140) / BS);
        for (var gx = gx0; gx <= gx1 && !bad; gx++) {
          for (var gy = gy0; gy <= gy1 && !bad; gy++) {
            var near = bins.get((gx + 512) * 4096 + (gy + 512));
            if (!near) continue;
            for (i = 0; i < near.length; i++) {
              var q = near[i];
              if (SPOTS[q.type] && (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y) < 140 * 140) { bad = true; break; }
              /* under the table and frame, only grass and flowers, which are left out of the drawing */
              if (q.x > x - 46 && q.x < x + 46 && q.y > y - 24 && q.y < y + 16) { if (!UNDER[q.type]) { bad = true; break; } un.push(q); continue; }
              /* nothing tall in front to hide it, nor behind to stand across the frame */
              if (!LOWOK[q.type] && q.x > x - 60 && q.x < x + 60 && q.y > y - 100 && q.y < y + 100) { bad = true; break; }
            }
          }
        }
        if (bad) continue;
        if (W.isWater(x, y) || W.isWater(x, y + 30) || W.blocked(x, y, 22) || W.blocked(x, y + 30, 12)) continue;
        /* well back from any water, and from the pond, whose ice has its own
           button in the snowy months */
        var E = W.pond, wet = false;
        if (E) { var ex = (x - E.cx) / (E.rx + 160), ey = (y + 30 - E.cy) / (E.ry + 160); if (ex * ex + ey * ey < 1) continue; }
        for (i = 0; i < 12 && !wet; i++) { var a2 = i * TAU / 12; if (W.isWater(x + Math.cos(a2) * 120, y + 30 + Math.sin(a2) * 90)) wet = true; }
        if (wet) continue;
        found = { x: x, y: y }; under = un;
      }
      this._spotProps = W.props;
      this._spot = found || { x: H.x - 520, y: H.y + 300 };
      GG.spotRuns++;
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
      return s && x > s.x - 40 && x < s.x + 40 && y > s.y - 72 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { var st = this.state(); return st === 'ready' ? ['POP OUT', 'ice'] : ['ICE', 'art']; },
    promptOf: function () {
      var st = this.state();
      return st === 'ready' ? 'Tap to pop your ice suncatcher out of its tin'
        : st === 'freezing' ? 'Tap to see if the ice has frozen yet' : 'Tap to make an ice suncatcher';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World || !this.season()) return;
      if (this._ticks < 45) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.n > 0)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('It is cold enough for ice art! There is a little table with a tin on it in the meadow. Go and make an ice suncatcher.', 6000);
    },

    /* ---------- in the world ---------- */
    collect: function (list, cam) {
      var s = this.spot();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 70 || s.x > cam.x + vw + 70 || s.y < cam.y - 20 || s.y > cam.y + vh + 90) return;
      this._entry.y = s.y;
      var U = this._under;
      if (U && U.size) {
        var j = 0;
        for (var i = 0; i < list.length; i++) { var e = list[i]; if (!(e.p && U.has(e.p))) list[j++] = e; }
        list.length = j;
      }
      list.push(this._entry);
    },
    /* a small picture of a hung piece, made once (and again if the phone
       throws pictures away) */
    sprite: function (h) {
      var key = h.seed + ':' + h.items.join(','), sp = this._spr[key];
      if (sp) return sp;
      var cv = document.createElement('canvas'), S = 4, R = 8;
      cv.width = Math.ceil((R * 2 + 4) * S); cv.height = Math.ceil((R * 3 + 4) * S);
      var g = cv.getContext('2d');
      if (g) { g.setTransform(S, 0, 0, S, cv.width / 2, (R * 1.6 + 2) * S); drawIce(g, h.items, h.seed, R, 0.4); }
      this._spr[key] = cv;
      return cv;
    },
    /* the table with its tin, under a wooden frame with the hung pieces */
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y), D = this.peek(), st = this.state(), i;
      c.fillStyle = 'rgba(30,40,20,0.16)';
      c.beginPath(); c.ellipse(x + 2, y + 2, 42, 7, 0, 0, TAU); c.fill();
      /* the frame */
      c.fillStyle = '#8a6440';
      c.fillRect(x - 37, y - 68, 5, 68); c.fillRect(x + 32, y - 68, 5, 68);
      c.fillStyle = '#9c7450';
      c.fillRect(x - 41, y - 70, 82, 5);
      c.fillStyle = 'rgba(255,240,210,0.3)'; c.fillRect(x - 41, y - 70, 82, 1.5);
      /* the hung pieces, swinging a little */
      var H = D && D.hung || [], t = (GG.Time && GG.Time.minutes || 0);
      for (i = 0; i < H.length && i < KEEP; i++) {
        /* each one a disc of radius 8 on its loop of string, from a picture 4x as big */
        var hx = x - 20 + i * 20, sw = Math.sin(t * 0.6 + i * 1.7) * 1.5, sp = this.sprite(H[i]), dy = y - 50;
        c.strokeStyle = '#d8c8a8'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(hx, y - 65); c.lineTo(hx + sw, dy - 11.4); c.stroke();
        c.drawImage(sp, hx + sw - sp.width / 8, dy - 14.8, sp.width / 4, sp.height / 4);
      }
      /* the table */
      c.fillStyle = '#7a5434';
      c.fillRect(x - 21, y - 18, 3, 18); c.fillRect(x + 18, y - 18, 3, 18);
      c.fillStyle = '#a57b52';
      c.fillRect(x - 25, y - 23, 50, 6);
      c.fillStyle = 'rgba(255,240,210,0.3)'; c.fillRect(x - 25, y - 23, 50, 1.5);
      /* the tin on it */
      c.fillStyle = '#9aa2a8';
      c.beginPath(); c.ellipse(x, y - 25, 13, 4.5, 0, 0, TAU); c.fill();
      c.fillStyle = st === 'empty' ? '#c4ccd2' : st === 'ready' ? '#dcecf6' : '#a8c8dc';
      c.beginPath(); c.ellipse(x, y - 25.5, 10.5, 3.2, 0, 0, TAU); c.fill();
      if (st !== 'empty') {
        var M = D.mould;
        for (i = 0; i < M.items.length; i++) {
          c.fillStyle = M.items[i] === 'maple' || M.items[i] === 'hips' ? '#c8402a' : M.items[i] === 'birch' || M.items[i] === 'orange' ? '#e8a838' : M.items[i] === 'cone' || M.items[i] === 'twig' ? '#7a5230' : '#3f8a3a';
          c.fillRect(x - 7 + (i % 3) * 5, y - 27 + ((i / 3) | 0) * 2.2, 2.5, 1.6);
        }
      }
      /* a twinkle when there is something to do */
      if (st !== 'freezing' && !(GG.Time && GG.Time.isDark && GG.Time.isDark() && st === 'empty' && H.length >= KEEP)) {
        var g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x + 18, sy = y - 36;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      var D = this.data(), st = this.state();
      this.v = { stage: st === 'empty' ? 'make' : st, items: [], seed: 0, built: '', t0: 0 };
      if (st === 'empty') {
        this.v.seed = Math.floor(GG.hash2(D.n + 1, nowMin() % 9973, 7105) * 9000) + 1;
        this.say('Lay some bits from the garden in the tin of water. Tap them to put them in: up to six. The loop of string is in already, so it can hang up.');
      } else if (st === 'freezing') {
        var h = Math.ceil(this.left() / 60);
        this.say('Your ice is still freezing out here in the frost. Come back in about ' + h + (h === 1 ? ' hour' : ' hours') + ' (in the game).');
      } else this.say('It has frozen solid! Pop it out of the tin.');
      this.open_ = true;
      this.fit();
      this.render();
      GG.UI.open('screen-iceart');
      var body = document.querySelector('#screen-iceart .body');
      if (body) body.scrollTop = 0;
    },
    close: function () {
      this.open_ = false; this.v = null;
      if (this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; }
    },
    say: function (s) { var e = GG.$('ic-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('ic-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), hh = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
      this._dpr = dpr;
    },
    add: function (k) {
      var v = this.v;
      if (!v || v.stage !== 'make' || !ITEMS[k] || v.items.length >= SLOTS_N) return;
      v.items.push(k);
      if (GG.Sfx.click) GG.Sfx.click();
      this.say(v.items.length >= SLOTS_N ? 'The tin is full. Put it out in the frost to freeze, or start again.'
        : 'In goes the ' + ITEMS[k].name.toLowerCase() + '. Add more, or put it out in the frost to freeze.');
      this.render();
    },
    clear: function () {
      var v = this.v;
      if (!v || v.stage !== 'make') return;
      v.items = [];
      this.say('The tin is empty again. Tap the bits to lay them in the water.');
      this.render();
    },
    setOut: function () {
      var v = this.v, D = this.data();
      if (!v || v.stage !== 'make' || !v.items.length) return;
      D.mould = { items: v.items.slice(), seed: v.seed, t: nowMin() };
      GG.Save.save();
      v.stage = 'freezing';
      if (GG.Sfx.click) GG.Sfx.click();
      this.say('You leave the tin out on the table in the frost. Water freezes at 0 \u00b0C (32 \u00b0F). Come back in about ' + Math.round(FREEZE / 60) + ' hours (in the game) and it should be frozen solid.');
      this.render();
    },
    popOut: function () {
      var v = this.v;
      if (!v || v.stage !== 'ready') return;
      v.stage = 'popping'; v.t0 = Date.now();
      if (GG.Sfx.click) GG.Sfx.click();
      this.say('A little warm water round the outside of the tin, and out it slides!');
      this.render();
      this.animate();
    },
    hang: function () {
      var v = this.v, D = this.data(), M = D.mould;
      if (!v || (v.stage !== 'out' && v.stage !== 'popping') || !M) return;
      if (this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; }
      D.hung.push({ items: M.items.slice(), seed: M.seed });
      while (D.hung.length > KEEP) D.hung.shift();
      D.mould = null;
      var pay = D.n ? PAY : FIRST_PAY;
      D.n++;
      GG.Save.data.sparkles += pay;
      GG.Save.save();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      if (GG.Sfx.coin) GG.Sfx.coin();
      v.stage = 'hung';
      this.say('You hang it on the wooden frame, where the light shines through it. It will slowly melt away when the weather warms up.' +
        (D.n === 1 ? ' Your first ice suncatcher!' : '') + ' Up to three can hang here at once. \u2726 +' + pay);
      this.render();
    },
    /* one frame of the ice sliding out; false once it is out */
    tick: function () {
      var v = this.v;
      if (!this.open_ || !v || v.stage !== 'popping') return false;
      this.draw();
      if (Date.now() - v.t0 > 1100) { v.stage = 'out'; this.say('Out it comes, with everything frozen inside. Now hang it up!'); this.render(); return false; }
      return true;
    },
    animate: function () {
      var self = this;
      if (this._raf || typeof requestAnimationFrame !== 'function') return;
      var step = function () {
        self._raf = 0;
        var pn = GG.$('screen-iceart');
        if (pn && pn.classList.contains('hidden')) { self.close(); return; }
        if (self.tick()) self._raf = requestAnimationFrame(step);
      };
      this._raf = requestAnimationFrame(step);
    },
    mini: function (k) {
      var cv = document.createElement('canvas'), dpr = Math.min(2, window.devicePixelRatio || 1), w = 46, h = 40;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      cv.style.width = w + 'px'; cv.style.height = h + 'px';
      var c = cv.getContext('2d');
      if (!c) return cv;
      c.setTransform(dpr * 0.85, 0, 0, dpr * 0.85, w * dpr / 2, h * dpr / 2);
      drawItem(c, k);
      return cv;
    },
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var $ = GG.$, self = this, D = this.peek() || this.data();
      var tray = $('ic-tray');
      if (tray) {
        tray.classList.toggle('hidden', v.stage !== 'make');
        if (v.stage === 'make' && !tray.children.length) ORDER.forEach(function (k) {
          var b = GG.el('button', 'btn');
          b.setAttribute('data-k', k);
          b.appendChild(self.mini(k));
          b.appendChild(GG.el('b', '', ITEMS[k].name));
          b.addEventListener('click', function () { self.add(k); });
          tray.appendChild(b);
        });
        if (v.stage === 'make') Array.prototype.forEach.call(tray.children, function (b) { b.disabled = v.items.length >= SLOTS_N; });
      }
      var acts = $('ic-acts');
      if (acts) {
        var want = v.stage + ':' + (v.items.length ? 1 : 0);
        if (want !== v.built) {
          v.built = want;
          while (acts.firstChild) acts.removeChild(acts.firstChild);
          var btn = function (label, cls, fn, off) {
            var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label);
            if (off) b.disabled = true;
            b.addEventListener('click', fn);
            acts.appendChild(b);
          };
          if (v.stage === 'make') {
            btn('Start again', '', function () { self.clear(); }, !v.items.length);
            btn('Put it out to freeze', 'primary', function () { self.setOut(); }, !v.items.length);
          } else if (v.stage === 'ready') btn('Pop it out', 'primary', function () { self.popOut(); });
          else if (v.stage === 'out' || v.stage === 'popping') btn('Hang it up', 'primary', function () { self.hang(); });
        }
        acts.classList.toggle('hidden', !acts.children.length);
      }
      var note = $('ic-note');
      if (note) note.textContent = 'Use bits you find on the ground, or from plants you have permission to pick.' + (D.n ? ' Suncatchers made: ' + D.n + '.' : '');
      var lk = $('ic-look');
      if (lk && !lk.textContent) lk.textContent = GG.ICE_LOOK;
      var fl = $('ic-facts');
      if (fl && !fl.children.length) GG.ICE_FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
      this.draw();
    },
    /* the tin on the table, or the frame with the pieces hanging */
    draw: function () {
      var v = this.v, cv = GG.$('ic-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, D = this.peek() || this.data(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* a frosty morning */
      var g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, '#cfe3f2'); g.addColorStop(0.55, '#e8f1f6'); g.addColorStop(0.56, '#c6d4b4'); g.addColorStop(1, '#aebf98');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(255,255,255,0.55)';
      for (i = 0; i < 60; i++) c.fillRect(GG.hash2(i, 1, 7106) * CW, CH * 0.56 + GG.hash2(i, 2, 7106) * CH * 0.44, 2, 1);
      if (v.stage === 'hung') {
        /* the frame, close up */
        c.fillStyle = '#8a6440'; c.fillRect(70, 40, 16, 340); c.fillRect(514, 40, 16, 340);
        c.fillStyle = '#9c7450'; c.fillRect(56, 34, 488, 18);
        var H = D.hung || [];
        for (i = 0; i < H.length; i++) {
          var hx = 160 + i * 140;
          c.strokeStyle = '#d8c8a8'; c.lineWidth = 2.5;
          c.beginPath(); c.moveTo(hx, 50); c.lineTo(hx, 92); c.stroke();
          c.save(); c.translate(hx, 172); drawIce(c, H[i].items, H[i].seed, 58, 0.4); c.restore();
        }
        return;
      }
      /* looking down on the frosty table top, and the tin on it */
      c.fillStyle = '#a07650'; c.fillRect(0, 0, CW, CH);
      for (i = 0; i < 6; i++) {
        var py = i * 64;
        c.fillStyle = i % 2 ? 'rgba(255,235,205,0.06)' : 'rgba(60,35,15,0.05)'; c.fillRect(0, py, CW, 64);
        c.fillStyle = 'rgba(60,35,15,0.35)'; c.fillRect(0, py + 62, CW, 2);
      }
      c.strokeStyle = 'rgba(70,40,20,0.14)'; c.lineWidth = 1.2;
      for (i = 0; i < 26; i++) {
        var gx = GG.hash2(i, 3, 7106) * CW, gy = GG.hash2(i, 4, 7106) * CH, gl = 40 + GG.hash2(i, 5, 7106) * 90;
        c.beginPath(); c.moveTo(gx, gy); c.quadraticCurveTo(gx + gl / 2, gy + 3, gx + gl, gy); c.stroke();
      }
      var fr = c.createRadialGradient(CW / 2, CH / 2, CH * 0.35, CW / 2, CH / 2, CW * 0.62);
      fr.addColorStop(0, 'rgba(235,245,255,0)'); fr.addColorStop(1, 'rgba(235,245,255,0.55)');
      c.fillStyle = fr; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(255,255,255,0.7)';
      for (i = 0; i < 90; i++) c.fillRect(GG.hash2(i, 6, 7106) * CW, GG.hash2(i, 7, 7106) * CH, 1.5, 1.5);
      var M = D.mould, items = v.stage === 'make' ? v.items : (M ? M.items : []), seed = v.stage === 'make' ? v.seed : (M ? M.seed : 1);
      var R = 128, cx = CW / 2, cy = 196;
      var lift = v.stage === 'popping' ? Math.min(1, (Date.now() - v.t0) / 1000) : v.stage === 'out' ? 1 : 0;
      /* the tin */
      c.fillStyle = '#7f878e';
      c.beginPath(); c.arc(cx, cy, R + 16, 0, TAU); c.fill();
      c.fillStyle = '#a9b1b8';
      c.beginPath(); c.arc(cx, cy, R + 10, 0, TAU); c.fill();
      c.fillStyle = '#8f979e';
      c.beginPath(); c.arc(cx, cy, R + 2, 0, TAU); c.fill();
      if (lift < 1) {
        c.save(); c.translate(cx, cy);
        if (v.stage === 'make' || v.stage === 'freezing') {
          c.save(); c.beginPath(); c.arc(0, 0, R, 0, TAU); c.clip();
          c.fillStyle = 'rgba(150,190,215,0.85)'; c.fillRect(-R, -R, R * 2, R * 2);
          layout(c, items, seed, R);
          /* the water over them, or ice creeping in from the edge */
          var f = v.stage === 'freezing' ? Math.min(1, 1 - this.left() / FREEZE) : 0;
          c.fillStyle = 'rgba(170,205,228,0.35)'; c.fillRect(-R, -R, R * 2, R * 2);
          if (f > 0) {
            var gf = c.createRadialGradient(0, 0, R * (1 - f) * 0.9, 0, 0, R);
            gf.addColorStop(0, 'rgba(240,248,255,0)'); gf.addColorStop(1, 'rgba(240,248,255,0.8)');
            c.fillStyle = gf; c.fillRect(-R, -R, R * 2, R * 2);
          }
          c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 2;
          c.beginPath(); c.arc(-R * 0.2, -R * 0.25, R * 0.5, Math.PI * 1.1, Math.PI * 1.4); c.stroke();
          c.restore();
          /* the string, its ends in the water */
          c.strokeStyle = '#d8c8a8'; c.lineWidth = 4;
          c.beginPath(); c.moveTo(-R * 0.18, -R * 0.78); c.bezierCurveTo(-R * 0.3, -R * 1.5, R * 0.3, -R * 1.5, R * 0.18, -R * 0.78); c.stroke();
        } else drawIce(c, items, seed, R, 0.6);
        c.restore();
      }
      if (lift > 0) {
        /* out it comes, up and a little to one side */
        c.save(); c.translate(cx + lift * 10, cy - lift * 20); c.rotate(lift * 0.08);
        drawIce(c, items, seed, R, 0.5);
        c.restore();
      }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-iceart"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = {}; });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
