/* Guin's Garden - v1.71: The sock walk.

   Near the house there is a basket of thick woolly socks and a magnifying
   glass. She pulls a sock over one shoe and walks through the long grass
   and weeds, the way an animal would, and seeds hitch a ride on the wool.
   Back at the basket she looks at each seed through the glass and works
   out which plant it came from. Then the sock goes in a bag in a sunny
   window, and about a week later the seeds on it have sprouted.

   The seeds are drawn to match what the sources below say. Every fact was
   checked (December 2026):
   - Nature Canada, "Sock Walk": "Pull a woolen-type thick sock over one
     shoe"; "Go for a walk through a weedy field, along a hedgerow or
     through an overgrown ditch", walking "through and over all sorts of
     plants just as animals would"; "Use a magnifying glass to look closely
     at the seeds"; then dampen the sock, seal it in a bag, hang the bag in
     a sunny window and check daily for sprouts, which "should take about a
     week". Some seeds, like burdock, "hitch a ride on passing animals (and
     humans)"; some fly when the wind blows, others, like the coconut,
     float away on water; seeds that animals swallow are left behind later,
     and "Birds are very good at this sort of seed dispersal."
   - Washington State University Extension (Whitman County), "Common
     Burdock": the flower heads are "covered with spine-tipped bracts, the
     outer ones having hooked tips"; they become "burs with hooked bristles
     that cling to clothing and animal wool or hair", "much like Velcro,
     which they are said to have inspired"; "a single plant produces 15,000
     seeds on average"; flowers "purplish in color".
   - National Inventors Hall of Fame, "How Did a Walk in the Woods Lead to
     the Invention of VELCRO Fasteners?": in 1941 George de Mestral walked
     with his dog, an Irish Pointer; "burrs from burdock plants" clung to his
     trousers and his dog's fur; he looked at one under a microscope and it
     was "covered in thousands of tiny hooks"; he patented the hook and loop
     fastener on 13 May 1955 and named it from the French velours (velvet)
     and crochet (hooks).
   - King County, Washington, "Houndstongue": "bur-like seeds that cling to
     animals and clothing like Velcro"; each flower makes "four nutlets
     (seeds), about 1/3 inch long", "covered with short, hooked bristles";
     flowers "dull reddish-purple"; lower leaves "up to a foot long" that
     "resemble a hound's tongue".
   - Washington State University HortSense, "Catchweed bedstraw (Cleavers)":
     "Fruits consist of two nearly round structures joined along the
     center"; "The seeds are covered with hooked hairs which aid in
     dispersal"; square stems "with short, downward-pointing bristles";
     narrow leaves "in whorls of six to eight"; "The clinging seeds and
     stems of catchweed bedstraw can be a nuisance on animals or in
     clothing."
   - Minnesota Wildflowers, "Devil's Beggarticks": seeds "flat, dark brown",
     "1/4 to 1/3 inch long", with "2 barbed awns at the top" that "catch fur
     or fabric"; the flower heads are orange-yellow and petal-less.
   - Colorado Department of Agriculture, "Downy brome": spikelets "slender"
     and "nodding"; "The awns on the end of the spikelets are usually 3/8 to
     5/8 of an inch long"; the clusters turn "greenish purple" when ripe.
   - Washington State University HortSense, "Downy brome (Cheatgrass)":
     dry seeds work "into clothing, fur, and soft tissues of the mouth";
     "Dogs in particular may suffer from seeds working into ears and between
     toes"; plants dry out after making seed.

   Sparkles: 1 the first time each kind of seed is named, 2 more when all
   five have been, 1 for a sock walk with every seed named (once a game
   day), and 1 when a sock garden sprouts. Saved:
   Save.data.socks = { got, walks, day, hinted, walk, bag, gardens }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the bark rubbings (165 garden frames), so the two
     never land on the same frame */
  var WAIT = 195;
  var REACH = 50, HINT = 380, CW = 600, CH = 340;
  var FULL = 5, EVERY = 380, SPROUT_DAYS = 7;   // seeds on a full sock; px of weedy walking for each; days to sprout
  var PAY_SEED = 1, PAY_ALL = 2, PAY_WALK = 1, PAY_GARDEN = 1;
  var WEEDY = { meadow: 1, garden: 1, orchard: 1, farmyard: 1 };
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };

  var SEEDS = {
    burdock: {
      name: 'Burdock', clue: 'A round burr, covered in spines with hooked tips.',
      facts: 'A burdock burr is covered in spiny scales, and the outer ones have hooked tips that cling to clothes and to animals\u2019 wool or hair. One plant makes about 15,000 seeds! In 1941 George de Mestral went for a walk with his dog, and burdock burrs stuck to his trousers and his dog\u2019s fur. Under a microscope he saw that a burr was covered in thousands of tiny hooks, and that gave him the idea for Velcro.'
    },
    hound: {
      name: 'Houndstongue', clue: 'A flat, rounded nutlet covered in short hooked bristles.',
      facts: 'Each houndstongue flower makes four nutlets, which are its seeds. Each one is about 8 mm long and covered with short, hooked bristles, and they cling to animals and clothes like Velcro. Its big, rough, hairy leaves look like a hound\u2019s tongue.'
    },
    cleavers: {
      name: 'Cleavers', clue: 'Two little round balls joined in the middle, covered in hooked hairs.',
      facts: 'A cleavers fruit is two nearly round parts joined in the middle, covered with hooked hairs. Its square stems have tiny bristles pointing downwards too, so the seeds and the stems both stick to animals and clothes. Its narrow leaves grow in rings of six to eight.'
    },
    beggar: {
      name: 'Devil\u2019s beggarticks', clue: 'A flat, dark brown seed with two barbed prongs at the top.',
      facts: 'A beggarticks seed is flat and dark brown, 6 to 8 mm long, with two barbed prongs called awns at the top. The awns catch on fur and fabric. Its flower heads are orange-yellow, with no petals.'
    },
    cheat: {
      name: 'Cheatgrass', clue: 'A slim grass seed with a long, thin bristle on the end.',
      facts: 'Cheatgrass, also called downy brome, has drooping heads of seeds that turn greenish purple when they are ripe. The seeds come in slim little clusters, each ending in a thin bristle called an awn, about 1 to 1.5 cm long. When the plants dry out, the seeds work their way into clothes and fur, and dogs can get them in their ears and between their toes.'
    }
  };
  var IDS = ['burdock', 'hound', 'cleavers', 'beggar', 'cheat'];

  GG.SOCK_FACTS = [
    'You can do a real sock walk. Pull a thick woolly sock over one shoe, then walk through a weedy field, along a hedge or through an overgrown ditch, through all sorts of plants, just as animals do. Then look at the seeds on the sock with a magnifying glass.',
    'Some seeds, like burdock, hitch a ride on passing animals, and on people too, and fall off somewhere new.',
    'Seeds travel in other ways too. Some fly when the wind blows, and some, like the coconut, float away on water. Some are swallowed by animals and left behind later, and birds are very good at that.',
    'After your sock walk, dampen the sock, seal it in a bag and hang the bag in a sunny window. Check it every day: the seeds should sprout in about a week.'
  ];
  GG.SOCK_SEEDS = SEEDS;
  GG.SOCK_IDS = IDS;

  function hz(i, j, s) { return GG.hash2(i, j, s); }
  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function shuffle(a, seed, salt) {
    for (var q = a.length - 1; q > 0; q--) { var z = Math.floor(hz(q, salt, seed) * (q + 1)), t = a[q]; a[q] = a[z]; a[z] = t; }
    return a;
  }
  /* a little hook: a short line ending in a curl */
  function hook(c, x, y, a, len, curl) {
    var ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len;
    c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey);
    c.arc(ex + Math.cos(a + Math.PI / 2) * curl, ey + Math.sin(a + Math.PI / 2) * curl, curl, a - Math.PI / 2, a + Math.PI * 0.75);
    c.stroke();
  }

  /* ------------------------------------------------------------------
     each seed, as it looks through the glass, centred on 0,0 and about
     90 px across (scale it down for the sock)
     ------------------------------------------------------------------ */
  function drawSeed(c, id, s) {
    var i, a, R = GG.mulberry32(7300 + IDS.indexOf(id));
    c.save(); c.scale(s || 1, s || 1);
    c.lineCap = 'round';
    if (id === 'burdock') {
      /* spines all round, with hooked tips, on a brown ball */
      c.strokeStyle = '#8a6438'; c.lineWidth = 2.2;
      for (i = 0; i < 46; i++) { a = i / 46 * TAU + R() * 0.1; hook(c, Math.cos(a) * 22, Math.sin(a) * 22, a, 18 + R() * 6, 3.2); }
      c.fillStyle = '#7a5530'; ell(c, 0, 0, 26, 26);
      c.fillStyle = '#946a3e';
      for (i = 0; i < 30; i++) { a = R() * TAU; var rr = R() * 20; ell(c, Math.cos(a) * rr, Math.sin(a) * rr, 4, 2.4, a); }
    } else if (id === 'hound') {
      /* one flat, rounded nutlet, bristling with short hooks */
      c.strokeStyle = '#5e4e36'; c.lineWidth = 1.6;
      for (i = 0; i < 40; i++) { a = i / 40 * TAU; hook(c, Math.cos(a) * 28, Math.sin(a) * 34, a, 7, 1.8); }
      c.fillStyle = '#8c7a5c'; ell(c, 0, 0, 30, 36);
      c.fillStyle = 'rgba(0,0,0,0.12)'; ell(c, 5, 6, 18, 24);
      c.fillStyle = '#6e5e42'; ell(c, 0, -30, 6, 4);
      for (i = 0; i < 46; i++) {
        var t = R() * TAU, rr2 = Math.sqrt(R()) * 0.85;
        hook(c, Math.cos(t) * 26 * rr2, Math.sin(t) * 32 * rr2, R() * TAU, 5, 1.5);
      }
    } else if (id === 'cleavers') {
      /* two round halves joined, covered in hooked hairs */
      c.strokeStyle = '#6a6a3a'; c.lineWidth = 1.5;
      for (var h = -1; h <= 1; h += 2) {
        for (i = 0; i < 34; i++) { a = i / 34 * TAU; hook(c, h * 19 + Math.cos(a) * 18, Math.sin(a) * 18, a, 10, 2.2); }
      }
      c.fillStyle = '#7a7a44'; ell(c, -19, 0, 20, 20); ell(c, 19, 0, 20, 20);
      c.fillStyle = 'rgba(255,255,255,0.18)'; ell(c, -24, -6, 8, 6); ell(c, 14, -6, 8, 6);
      c.strokeStyle = '#4e4e28'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -18); c.lineTo(0, 18); c.stroke();
    } else if (id === 'beggar') {
      /* a flat, dark brown seed, wider at the top, with two barbed prongs */
      c.fillStyle = '#4a3220';
      c.beginPath(); c.moveTo(-14, -22); c.lineTo(14, -22); c.lineTo(5, 36); c.lineTo(-5, 36); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(255,255,255,0.15)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, -18); c.lineTo(0, 30); c.stroke();
      c.strokeStyle = '#3a2614'; c.lineWidth = 2.6;
      for (var p = -1; p <= 1; p += 2) {
        var bx = p * 11, by = -22, tx = p * 18, ty = -60;
        c.beginPath(); c.moveTo(bx, by); c.lineTo(tx, ty); c.stroke();
        /* barbs pointing back down the prong */
        c.lineWidth = 1.4;
        for (i = 1; i <= 4; i++) {
          var f = i / 5, qx = bx + (tx - bx) * f, qy = by + (ty - by) * f;
          c.beginPath(); c.moveTo(qx, qy); c.lineTo(qx - 5, qy + 5); c.moveTo(qx, qy); c.lineTo(qx + 5, qy + 5); c.stroke();
        }
        c.lineWidth = 2.6;
      }
    } else if (id === 'cheat') {
      /* a slim, nodding spikelet, greenish purple, with a long thin awn */
      c.save(); c.rotate(0.45); c.translate(0, 18);
      c.fillStyle = '#7a6a8a';
      c.beginPath(); c.moveTo(0, 44); c.quadraticCurveTo(15, 0, 0, -40); c.quadraticCurveTo(-15, 0, 0, 44); c.fill();
      c.fillStyle = '#8a9a64'; c.beginPath(); c.moveTo(0, 38); c.quadraticCurveTo(7, 0, 0, -32); c.quadraticCurveTo(-4, 0, 0, 38); c.fill();
      c.strokeStyle = 'rgba(240,240,240,0.65)'; c.lineWidth = 0.9;
      for (i = 0; i < 18; i++) { var yy = -32 + i * 4; c.beginPath(); c.moveTo(-7, yy); c.lineTo(-11, yy - 3); c.moveTo(7, yy); c.lineTo(11, yy - 3); c.stroke(); }
      c.strokeStyle = '#8a7a6a'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(0, -40); c.quadraticCurveTo(6, -70, 3, -104); c.stroke();
      c.restore();
    }
    c.restore();
  }
  GG.drawSockSeed = drawSeed;

  /* a woolly striped sock, toe to the right, filling w x h at x, y */
  function drawSock(c, x, y, w, h) {
    c.save(); c.translate(x, y);
    var leg = w * 0.42, foot = h * 0.34;
    c.beginPath();
    c.moveTo(0, 0); c.lineTo(leg, 0); c.lineTo(leg, h - foot);
    c.lineTo(w - foot / 2, h - foot);
    c.arc(w - foot / 2, h - foot / 2, foot / 2, -Math.PI / 2, Math.PI / 2);
    c.lineTo(foot * 0.4, h);
    c.quadraticCurveTo(0, h, 0, h - foot * 0.6);
    c.closePath();
    c.fillStyle = '#e8e0d0'; c.fill();
    c.save(); c.clip();
    var cols = ['#c86a58', '#e8e0d0', '#6a8ab0', '#e8e0d0'];
    for (var i = 0, yy = 10; yy < h; i++, yy += 22) { c.fillStyle = cols[i % 4]; c.fillRect(0, yy, w, 11); }
    /* a coloured toe and heel */
    c.fillStyle = '#c86a58'; ell(c, w - foot * 0.08, h - foot / 2, foot * 0.4, foot * 0.62);
    ell(c, 0, h, foot * 0.62, foot * 0.62);
    c.fillStyle = 'rgba(0,0,0,0.06)';
    for (var k = 0; k < 260; k++) c.fillRect(hz(k, 1, 81) * w, hz(k, 2, 81) * h, 2, 1);
    c.restore();
    c.fillStyle = '#d8d0c0'; c.fillRect(-2, -4, leg + 4, 12);
    c.strokeStyle = 'rgba(0,0,0,0.08)'; c.lineWidth = 1;
    for (var r = 0; r < leg; r += 4) { c.beginPath(); c.moveTo(r, -4); c.lineTo(r, 8); c.stroke(); }
    c.restore();
  }

  /* where each seed sits on the sock, for a sock w x h at x, y */
  function sockSpots(x, y, w, h) {
    var leg = w * 0.42, foot = h * 0.34;
    return [
      { x: x + leg * 0.3, y: y + h * 0.18 }, { x: x + leg * 0.72, y: y + h * 0.38 },
      { x: x + leg * 0.3, y: y + h * 0.56 }, { x: x + leg * 0.95, y: y + h - foot * 0.5 },
      { x: x + w - foot * 0.9, y: y + h - foot * 0.45 }
    ];
  }

  /* ------------------------------------------------------------------ */
  var SK = GG.Socks = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, socks: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null,
    _lx: NaN, _ly: NaN, _bt: 0, _weedy: false,
    data: function () {
      var d = GG.Save.data;
      if (!d.socks || typeof d.socks !== 'object') d.socks = {};
      var s = d.socks;
      if (!s.got || typeof s.got !== 'object') s.got = {};
      if (!(s.walks >= 0)) s.walks = 0;
      if (!(s.gardens >= 0)) s.gardens = 0;
      if (s.walk && (typeof s.walk !== 'object' || !Array.isArray(s.walk.seeds))) s.walk = null;
      if (s.walk) {
        s.walk.seeds = s.walk.seeds.filter(function (x) { return !!SEEDS[x]; }).slice(0, FULL);
        if (!Array.isArray(s.walk.named)) s.walk.named = [];
        if (!(s.walk.dist >= 0)) s.walk.dist = 0;
      }
      if (s.bag && !(typeof s.bag === 'object' && s.bag.day >= 0)) s.bag = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.socks; return s && typeof s === 'object' ? s : null; },
    walking: function () { var D = this.peek(); return !!(D && D.walk && D.walk.seeds && D.walk.seeds.length < FULL && !D.walk.look); },
    /* which seed sticks next on this walk: never the same kind twice in a
       row, and each kind at most twice on one sock */
    nextSeed: function (W2) {
      var n = W2.seeds.length, d0 = W2.day | 0, best = null, bv = 2;
      for (var i = 0; i < IDS.length; i++) {
        var id = IDS[i], cnt = 0;
        for (var j = 0; j < n; j++) if (W2.seeds[j] === id) cnt++;
        if (cnt >= 2 || (n && W2.seeds[n - 1] === id)) continue;
        var r = hz(d0 * 7 + n, i, 7311 + (W2.salt | 0));
        if (r < bv) { bv = r; best = id; }
      }
      return best || IDS[n % IDS.length];
    },

    /* ---------- where it is ---------- */
    /* v1.72.1: ready to have a spot (see GG.stationStamp) */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(5);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var ice = GG.IceArt && GG.IceArt.spot ? GG.IceArt.spot() : null, st = GG.Stash && GG.Stash.spot ? GG.Stash.spot() : null;
      var cp = GG.Compost && GG.Compost.spot ? GG.Compost.spot() : null, bk2 = GG.Beaks && GG.Beaks.spot ? GG.Beaks.spot() : null;
      var bx = GG.Bark && GG.Bark.spot ? GG.Bark.spot() : null;
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = at(ice) + '|' + at(st) + '|' + at(cp) + '|' + at(bk2) + '|' + at(bx);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(5); return this._spot; }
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
      add(ice, 320);
      add(st, 320);
      add(cp, 320);
      add(bk2, 320);
      add(bx, 320);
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
        if (NF.inside(x - 30, x + 30, y - 16, y + 14)) continue;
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
              /* under the basket, only grass and flowers, which are left out of the drawing */
              if (q.x > x - 30 && q.x < x + 30 && q.y > y - 16 && q.y < y + 14) { if (!UNDER[q.type]) { bad = true; break; } un.push(q); continue; }
              /* nothing tall in front to hide it */
              if (!LOWOK[q.type] && q.x > x - 44 && q.x < x + 44 && q.y > y - 70 && q.y < y + 80) { bad = true; break; }
            }
          }
        }
        if (bad) continue;
        if (W.isWater(x, y) || W.isWater(x, y + 30) || W.blocked(x, y, 18) || W.blocked(x, y + 30, 12)) continue;
        var E = W.pond, wet = false;
        if (E) { var ex = (x - E.cx) / (E.rx + 160), ey = (y + 30 - E.cy) / (E.ry + 160); if (ex * ex + ey * ey < 1) continue; }
        for (i = 0; i < 12 && !wet; i++) { var a2 = i * TAU / 12; if (W.isWater(x + Math.cos(a2) * 110, y + 30 + Math.sin(a2) * 80)) wet = true; }
        if (wet) continue;
        found = { x: x, y: y }; under = un;
      }
      this._spotProps = W.props; this._spotKey = key;
      this._spot = found || { x: H.x - 520, y: H.y - 480 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(5);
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
      return s && x > s.x - 32 && x < s.x + 32 && y > s.y - 40 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () {
      var D = this.peek();
      return D && D.walk && D.walk.seeds && D.walk.seeds.length ? ['LOOK', 'seeds'] : ['SOCKS', 'walk'];
    },
    promptOf: function () {
      var D = this.peek(), W2 = D && D.walk;
      if (W2 && W2.seeds && W2.seeds.length) return 'Tap to look at the seeds on your sock';
      if (W2) return 'Tap to look at your sock';
      return 'Tap to go on a sock walk';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      var P = GG.Player;
      if (this.walking() && P) this.track(P, dt);
      else { this._lx = NaN; }
      var D = this.peek();
      if (D && (D.hinted || D.walks > 0 || D.walk || (D.got && Object.keys(D.got).length))) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot();
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Near the house there is a basket of woolly socks. Pull one over your shoe and walk through the long grass, and see what seeds hitch a ride!', 6000);
    },
    /* walking in long grass and weeds with the sock on: a seed sticks every
       so often. The kind of ground is looked at a few times a second. */
    track: function (P, dt) {
      if (GG.Friends && GG.Friends.riding) { this._lx = NaN; return; }
      if (this._lx !== this._lx) { this._lx = P.x; this._ly = P.y; return; }
      var dx = P.x - this._lx, dy = P.y - this._ly, step = Math.sqrt(dx * dx + dy * dy);
      this._lx = P.x; this._ly = P.y;
      if (step < 0.2 || step > 60) return;
      this._bt -= dt;
      if (this._bt <= 0) { this._bt = 0.25; this._weedy = !!WEEDY[GG.World.biomeAt(P.x, P.y)] && !GG.World.isWater(P.x, P.y); }
      if (!this._weedy) return;
      this.walkOn(step);
    },
    /* the sock goes this far through the weeds (also for tests) */
    walkOn: function (d) {
      var D = this.data(), W2 = D.walk;
      if (!W2 || W2.seeds.length >= FULL) return;
      W2.dist += d;
      var got = false;
      while (W2.dist >= EVERY && W2.seeds.length < FULL) {
        W2.dist -= EVERY;
        W2.seeds.push(this.nextSeed(W2));
        got = true;
      }
      if (!got) return;
      var n = W2.seeds.length;
      if (n >= FULL) { W2.dist = 0; GG.UI.toast('Your sock is covered in seeds! Take it back to the basket of socks and look at them through the magnifying glass.', 5000); }
      else GG.UI.toast('A seed has hitched a ride on your sock! (' + n + ' of ' + FULL + ')', 1800);
      GG.Save.save();
    },

    /* ---------- in the world ---------- */
    collect: function (list, cam) {
      var s = this.spot();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 50 || s.x > cam.x + vw + 50 || s.y < cam.y - 10 || s.y > cam.y + vh + 60) return;
      this._entry.y = s.y;
      var U = this._under;
      if (U && U.size) {
        var j = 0;
        for (var i = 0; i < list.length; i++) { var e = list[i]; if (!(e.p && U.has(e.p))) list[j++] = e; }
        list.length = j;
      }
      list.push(this._entry);
    },
    /* a wicker basket of striped woolly socks, with a magnifying glass,
       painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 30, OY = 40;
      cv.width = 64 * S; cv.height = 54 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 2, 3, 26, 6);
        /* socks hanging over the edge */
        var sc = [['#c86a58', '#e8e0d0'], ['#6a8ab0', '#e8e0d0'], ['#e8c050', '#8a5a9a']];
        for (var i = 0; i < 3; i++) {
          var x0 = -14 + i * 9;
          c.fillStyle = sc[i][1]; c.fillRect(x0, -24 + (i % 2) * 3, 7, 14);
          c.fillStyle = sc[i][0]; c.fillRect(x0, -20 + (i % 2) * 3, 7, 3); c.fillRect(x0, -14 + (i % 2) * 3, 7, 3);
        }
        c.fillStyle = '#c86a58'; c.fillRect(-20, -12, 6, 12); c.fillStyle = '#e8e0d0'; c.fillRect(-20, -9, 6, 3);
        /* the basket */
        c.fillStyle = '#c09050';
        c.beginPath(); c.moveTo(-20, -12); c.lineTo(16, -12); c.lineTo(13, 2); c.lineTo(-17, 2); c.closePath(); c.fill();
        c.strokeStyle = '#9a7038'; c.lineWidth = 1;
        for (var r = -9; r < 2; r += 3.5) { c.beginPath(); c.moveTo(-19, r); c.lineTo(15, r); c.stroke(); }
        for (var k = -16; k < 16; k += 4) { c.beginPath(); c.moveTo(k, -12); c.lineTo(k + 0.5, 2); c.stroke(); }
        c.fillStyle = '#a87a40'; c.fillRect(-21, -13.5, 38, 3);
        /* the magnifying glass, leaning on it */
        c.strokeStyle = '#5a4a3a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(22, 2); c.lineTo(19, -6); c.stroke();
        c.fillStyle = 'rgba(200,230,250,0.75)'; ell(c, 18, -11, 6, 6);
        c.strokeStyle = '#7a7a7a'; c.lineWidth = 1.6; c.beginPath(); c.arc(18, -11, 6, 0, TAU); c.stroke();
        c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, 16, -13, 1.6, 1.2);
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 30, y - 40, 64, 54);
      /* a twinkle until today's walk is done, or while there are seeds to look at */
      var D = this.peek();
      if (!(D && D.day === day() && !(D.walk && D.walk.seeds.length)) || (D && D.bag && day() - D.bag.day >= SPROUT_DAYS)) {
        var t = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x + 14, sy = y - 34;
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
      var W2 = D.walk;
      if (W2 && W2.seeds.length && (W2.look || W2.seeds.length >= FULL)) this.look();
      else if (W2 && W2.seeds.length) this.v = { stage: 'partial' };
      else if (W2) this.v = { stage: 'walking' };
      else this.v = { stage: 'start' };
      this.checkBag(true);
      this.render();
      GG.UI.open('screen-socks');
      var body = document.querySelector('#screen-socks .body');
      if (body) body.scrollTop = 0;
    },
    close: function () { this.open_ = false; this.v = null; },
    /* take the sock off and look at what is on it */
    look: function () {
      var W2 = this.data().walk;
      if (!W2 || !W2.seeds.length) return;
      W2.look = true;
      this.v = { stage: 'look', pick: this.firstUnnamed(), wrong: {} };
      GG.Save.save();
    },
    keepWalking: function () { GG.UI.close('screen-socks'); this.close(); this._lx = NaN; },
    say: function (s) { var e = GG.$('sk-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('sk-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), hh = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
      this._dpr = dpr;
    },
    firstUnnamed: function () {
      var W2 = this.data().walk;
      if (!W2) return -1;
      for (var i = 0; i < W2.seeds.length; i++) if (!W2.named[i]) return i;
      return -1;
    },
    /* the bag in the window: how many days it has hung, and whether it has
       sprouted (paid once, then the bag is emptied) */
    bagDays: function () { var B = this.data().bag; return B ? Math.max(0, day() - B.day) : -1; },
    checkBag: function (quiet) {
      var D = this.data(), B = D.bag;
      if (!B || this.bagDays() < SPROUT_DAYS) return '';
      D.bag = null; D.gardens++;
      GG.Save.data.sparkles += PAY_GARDEN;
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      this._sprouted = true;
      return quiet ? '' : 'sprouted';
    },
    /* put on a sock: the walk begins */
    putOn: function () {
      var D = this.data();
      D.walk = { seeds: [], named: [], dist: 0, day: day(), salt: (D.walks + D.gardens * 3) | 0 };
      GG.Save.save();
      this._lx = NaN;
      if (GG.Sfx.click) GG.Sfx.click();
      GG.UI.close('screen-socks');
      this.close();
      GG.UI.toast('The sock is on! Now walk through the long grass and weeds of the meadow, the garden or the orchard, just as an animal would.', 5000);
    },
    choose: function (i) {
      var v = this.v, W2 = this.data().walk;
      if (!v || v.stage !== 'look' || !W2 || i < 0 || i >= W2.seeds.length) return;
      v.pick = i; v.wrong = {};
      this.render();
    },
    choicesFor: function (i) {
      var W2 = this.data().walk, id = W2.seeds[i];
      var others = shuffle(IDS.filter(function (z) { return z !== id; }), (W2.day | 0) * 13 + i, 41).slice(0, 2);
      return shuffle([id].concat(others), (W2.day | 0) * 13 + i, 42);
    },
    /* say which plant the seed under the glass came from */
    name: function (t) {
      var v = this.v, D = this.data(), W2 = D.walk;
      if (!v || v.stage !== 'look' || !W2 || v.pick < 0 || W2.named[v.pick] || !SEEDS[t]) return;
      var id = W2.seeds[v.pick];
      if (t !== id) {
        v.wrong[t] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not that one. ' + SEEDS[t].name + ' looks like this: ' + SEEDS[t].clue.charAt(0).toLowerCase() + SEEDS[t].clue.slice(1) + ' Look through the glass again.');
        this.renderButtons();
        return;
      }
      W2.named[v.pick] = true;
      var msg = 'Yes, ' + SEEDS[id].name.toLowerCase() + '! ' + SEEDS[id].facts;
      if (!D.got[id]) {
        D.got[id] = 1;
        GG.Save.data.sparkles += PAY_SEED;
        msg += ' A new kind of seed! \u2726 +' + PAY_SEED;
        if (Object.keys(D.got).length === IDS.length) { GG.Save.data.sparkles += PAY_ALL; msg += ' You have found all five hitchhikers! \u2726 +' + PAY_ALL; }
        if (GG.UI.refreshHud) GG.UI.refreshHud();
        if (GG.Sfx.coin) GG.Sfx.coin();
      } else if (GG.Sfx.click) GG.Sfx.click();
      v.said = msg;
      GG.Save.save();
      this.say(msg);
      this.render(true);
    },
    allNamed: function () { var W2 = this.data().walk; return !!W2 && W2.seeds.length > 0 && this.firstUnnamed() < 0; },
    /* the end of a walk: the sock goes in a bag in the window, or in the
       wash if a bag is already hanging there */
    finish: function () {
      var D = this.data(), W2 = D.walk;
      if (!W2 || !this.allNamed()) return;
      var msg = '';
      D.walks++;
      if (D.day !== day() && W2.seeds.length >= FULL) {
        D.day = day();
        GG.Save.data.sparkles += PAY_WALK;
        msg += ' \u2726 +' + PAY_WALK + ' for your sock walk.';
      }
      if (!D.bag) { D.bag = { day: day(), n: W2.seeds.length }; msg = 'The damp sock is in a bag in a sunny window. Look at it again in a few days: the seeds should sprout in about a week.' + msg; }
      else msg = 'There is already a sock in the window, so this one goes in the wash.' + msg;
      D.walk = null;
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      this.v = { stage: 'done', said: msg };
      this.render();
    },
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data(), W2 = D.walk, n = Object.keys(D.got).length;
      if (!keepSay) {
        if (v.stage === 'start') this.say('Pull a woolly sock over your shoe, then walk through the long grass and weeds. Seeds will hitch a ride on it!');
        else if (v.stage === 'walking') this.say('No seeds yet. Walk through the long grass and weeds of the meadow, the garden or the orchard.');
        else if (v.stage === 'partial') this.say(W2.seeds.length + (W2.seeds.length === 1 ? ' seed has' : ' seeds have') + ' hitched a ride so far, and there is room for ' + (FULL - W2.seeds.length) + ' more. Look at them now, or keep walking?');
        else if (v.stage === 'look') this.say(W2.named[v.pick] ? (v.said || '') : 'Seed ' + (v.pick + 1) + ' of ' + W2.seeds.length + ' under the magnifying glass. Which plant did it come from? Read the clues.');
        else if (v.stage === 'done') this.say(v.said);
      }
      if (this._sprouted) this.say('The seeds on the sock in the window have sprouted! You grew a sock garden. \u2726 +' + PAY_GARDEN + ' ' + (GG.$('sk-say') ? GG.$('sk-say').textContent : ''));
      this._sprouted = false;
      this.renderButtons();
      var note = GG.$('sk-note');
      if (note) {
        var bd = this.bagDays();
        note.textContent = 'Seeds found: ' + n + ' of 5 kinds' + (D.walks ? ' \u00b7 sock walks: ' + D.walks : '') + (D.gardens ? ' \u00b7 sock gardens: ' + D.gardens : '') +
          (bd >= 0 ? ' \u00b7 the sock in the window has hung for ' + bd + (bd === 1 ? ' day' : ' days') : '') + '.';
      }
      var fl = GG.$('sk-facts');
      if (fl && !fl.children.length) GG.SOCK_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
      this.draw();
    },
    renderButtons: function () {
      var v = this.v, self = this, D = this.data(), W2 = D.walk, $ = GG.$, i;
      var seeds = $('sk-seeds'), names = $('sk-names'), acts = $('sk-acts');
      [seeds, names, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (seeds) {
        seeds.classList.toggle('hidden', v.stage !== 'look');
        if (v.stage === 'look') W2.seeds.forEach(function (id, k) {
          var b = GG.el('button', 'btn' + (k === v.pick ? ' on' : '') + (W2.named[k] ? ' named' : ''));
          var cv = document.createElement('canvas'), dpr = self._dpr || 1;
          cv.width = Math.round(44 * dpr); cv.height = Math.round(44 * dpr); cv.style.width = '44px'; cv.style.height = '44px';
          var c = cv.getContext('2d');
          if (c) { c.setTransform(dpr, 0, 0, dpr, 22 * dpr, 22 * dpr); drawSeed(c, id, 0.24); }
          b.appendChild(cv);
          b.appendChild(GG.el('b', '', W2.named[k] ? SEEDS[id].name : 'Seed ' + (k + 1)));
          b.addEventListener('click', function () { self.choose(k); });
          seeds.appendChild(b);
        });
      }
      if (names) {
        var show = v.stage === 'look' && v.pick >= 0 && !W2.named[v.pick];
        names.classList.toggle('hidden', !show);
        if (show) this.choicesFor(v.pick).forEach(function (t) {
          var b = GG.el('button', 'btn' + (v.wrong[t] ? ' wrong' : ''));
          b.appendChild(GG.el('b', '', SEEDS[t].name));
          b.appendChild(GG.el('span', '', SEEDS[t].clue));
          if (v.wrong[t]) b.disabled = true;
          b.addEventListener('click', function () { self.name(t); });
          names.appendChild(b);
        });
      }
      if (acts) {
        var add = function (label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); acts.appendChild(b); };
        if (v.stage === 'start') add('Put on a woolly sock', 'primary', function () { self.putOn(); });
        else if (v.stage === 'walking') add('Keep walking', 'primary', function () { self.keepWalking(); });
        else if (v.stage === 'partial') { add('Look at them now', 'primary', function () { self.look(); self.render(); }); add('Keep walking', '', function () { self.keepWalking(); }); }
        else if (v.stage === 'look' && W2.named[v.pick] && this.firstUnnamed() >= 0) add('Next seed', 'primary', function () { self.choose(self.firstUnnamed()); });
        else if (v.stage === 'look' && this.allNamed()) add(D.bag ? 'Put the sock in the wash' : 'Hang the sock in a sunny window', 'primary', function () { self.finish(); });
        else if (v.stage === 'done') add('Back to the garden', 'primary', function () { GG.UI.close('screen-socks'); self.close(); });
      }
    },
    draw: function () {
      var v = this.v, cv = GG.$('sk-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, D = this.data(), W2 = D.walk, i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* a sunny windowsill */
      var g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, '#cfe8f6'); g.addColorStop(1, '#eaf4e0');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#f4ead8'; c.fillRect(0, CH - 40, CW, 40);
      c.fillStyle = 'rgba(0,0,0,0.06)'; c.fillRect(0, CH - 40, CW, 4);
      /* the bag hanging in the window, if there is one */
      var bd = this.bagDays();
      if (bd >= 0 && v.stage !== 'look') this.drawBag(c, 540, 40, bd);
      var SX = 40, SY = 46, SW = 230, SH = 240;
      if (v.stage === 'start' || v.stage === 'walking' || v.stage === 'partial' || v.stage === 'done') {
        drawSock(c, SX + 40, SY, SW, SH);
        if (v.stage === 'partial') {
          var sp2 = sockSpots(SX + 40, SY, SW, SH);
          for (i = 0; i < W2.seeds.length; i++) { c.save(); c.translate(sp2[i].x, sp2[i].y); c.rotate((hz(i, 3, 91) - 0.5) * 1.2); drawSeed(c, W2.seeds[i], 0.34); c.restore(); }
        }
        c.fillStyle = '#4a4a44'; c.font = 'bold 16px Nunito, sans-serif'; c.textAlign = 'center';
        if (v.stage === 'start') c.fillText(this.bagDays() >= 0 ? 'A sock is in the window' : 'A woolly sock for walking', SX + 40 + SW / 2, SY + SH + 26);
        if (v.stage === 'done') c.fillText(D.bag ? 'Into the bag, into the window' : 'Into the wash', SX + 40 + SW / 2, SY + SH + 26);
        return;
      }
      /* the sock with its seeds, and the glass on the one she picked */
      drawSock(c, SX, SY, SW, SH);
      var spots = sockSpots(SX, SY, SW, SH);
      for (i = 0; i < W2.seeds.length; i++) {
        c.save(); c.translate(spots[i].x, spots[i].y); c.rotate((hz(i, 3, 91) - 0.5) * 1.2);
        drawSeed(c, W2.seeds[i], 0.34);
        c.restore();
        if (i === v.pick) {
          c.strokeStyle = '#f0b030'; c.lineWidth = 3;
          c.beginPath(); c.arc(spots[i].x, spots[i].y, 22, 0, TAU); c.stroke();
        }
      }
      if (v.pick >= 0) {
        var LX = 430, LY = 160, LR = 118;
        c.strokeStyle = 'rgba(240,176,48,0.6)'; c.lineWidth = 3; c.setLineDash([6, 6]);
        c.beginPath(); c.moveTo(spots[v.pick].x + 22, spots[v.pick].y); c.lineTo(LX - LR, LY); c.stroke(); c.setLineDash([]);
        /* the glass */
        c.fillStyle = '#5a4a3a'; c.save(); c.translate(LX, LY); c.rotate(0.7); c.fillRect(-9, LR, 18, 60); c.restore();
        c.fillStyle = '#fbfaf4'; ell(c, LX, LY, LR, LR);
        c.save(); c.beginPath(); c.arc(LX, LY, LR - 4, 0, TAU); c.clip();
        c.translate(LX, LY); drawSeed(c, W2.seeds[v.pick], 1.25);
        c.restore();
        c.strokeStyle = '#8a8a8a'; c.lineWidth = 8; c.beginPath(); c.arc(LX, LY, LR, 0, TAU); c.stroke();
        c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, LX - 50, LY - 56, 28, 16, -0.6);
      }
    },
    /* the bag in the window, with shoots that grow over the week */
    drawBag: function (c, x, y, days) {
      c.save(); c.translate(x, y);
      c.strokeStyle = '#8a8a8a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, -30); c.lineTo(0, 0); c.stroke();
      c.fillStyle = 'rgba(220,235,245,0.75)';
      c.beginPath(); c.moveTo(-28, 0); c.lineTo(28, 0); c.lineTo(26, 74); c.lineTo(-26, 74); c.closePath(); c.fill();
      c.fillStyle = '#c86a58'; c.fillRect(-16, 30, 32, 40);
      c.fillStyle = '#e8e0d0'; c.fillRect(-16, 40, 32, 6); c.fillRect(-16, 56, 32, 6);
      var g = Math.min(days, SPROUT_DAYS) / SPROUT_DAYS;
      c.strokeStyle = '#4a9a3a'; c.lineWidth = 2;
      for (var i = 0; i < 4 && g > 0; i++) {
        var bx = -12 + i * 8, h = 6 + 22 * g * (0.6 + 0.4 * hz(i, 5, 92));
        c.beginPath(); c.moveTo(bx, 32); c.quadraticCurveTo(bx + 4, 32 - h / 2, bx + 2, 32 - h); c.stroke();
        c.fillStyle = '#5aa84a'; ell(c, bx + 4, 32 - h, 3, 1.6, -0.5);
      }
      c.strokeStyle = 'rgba(120,140,150,0.6)'; c.lineWidth = 1.2; c.strokeRect(-28, 0, 56, 74);
      c.fillStyle = '#4a4a44'; c.font = '12px Nunito, sans-serif'; c.textAlign = 'center';
      c.fillText(days >= SPROUT_DAYS ? 'Sprouted!' : 'Day ' + days + ' of about ' + SPROUT_DAYS, 0, 92);
      c.restore();
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-socks"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
