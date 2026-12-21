/* Guin's Garden - v1.70: Bark rubbings.

   Near the house, by a tree, a crate holds a clipboard of thin paper
   and a tin of crayons. Each day there are three trees to rub. She rubs the
   crayon over the paper with her finger, and the pattern of the bark comes
   up wherever the crayon touches a ridge: deep furrows stay white, smooth
   bark comes up as an even wash. When enough of it shows, she works out
   which of three trees it came from, using a clue about each one's bark.
   Each tree she names goes into her bark book.

   The rubbings are drawn, not photographed: each is a pattern made to look
   like what the sources below say about that bark. Every fact was checked
   (December 2026):
   - Natural Resources Canada, Trees of Canada fact sheets:
     red alder: bark "Smooth, occasionally shallowly furrowed, with age
     separates into irregular flat plates"; "Light grey, usually almost
     white with lichens"; "Wounds turn red".
     Douglas-fir (coast): "Smooth, thin, resin-blistered when young";
     "Becoming deeply furrowed with irregular, broad ridges"; "Up to 30 cm
     thick"; "Grey when young, becoming dark reddish-brown".
     Garry oak: "Scaly, with narrow, shallow furrows"; "Dark greyish-brown".
     Bigleaf maple: "Shallowly furrowed into narrow scaly ridges"; "Often
     covered with mosses, liverworts, ferns"; "Greyish-brown".
   - Virginia Tech Dendrology fact sheets:
     red alder: "Ashy gray to grayish brown, generally smooth"; the inner
     bark is tan but turns red when exposed to air.
     black cottonwood: "When young it is smooth and yellowish tan to gray;
     later gray to gray-brown and broken into deep furrows and flattened
     ridges, up to 2 1/2 inches thick."
     sweet cherry: "Gray-brown, smooth, with prominant, long horizontal
     lenticels, often peels."
   - City of Portland, "Western redcedar": "The most recognizable marker
     about the western redcedar is its bark"; "It is brownish red and fibrous
     and can be peeled off in long strips"; "the bark is an important
     resource for Pacific Northwest First Peoples for a great many items".
   - US National Park Service, Bryce Canyon, "Ponderosa Pine": "For the
     first 150 or so years, young ponderosas have nearly black bark"; later
     "scaled, rusty-orange bark that has split into big plates"; "Ponderosa
     Pine bark smells like vanilla or butterscotch"; "Its thick bark acts
     like an armor, protecting the life force of the tree known as the
     phloem layer"; "As long as this inner bark that transports sugars isn't
     burned, the tree will be fine."
   - PBS KIDS for Parents, "Make leaf and bark rubbings": "Use tape to hold a
     piece of paper on the trunk or hold the paper tightly"; "Lightly rub a
     crayon horizontally over the surface of the paper on the bark", "just
     hard enough so that the bark's texture shows on the paper"; "Do this to
     other trees and compare the rubbings."
   - BBC Discover Wildlife, "How to make a bark rubbing": "Many trees have
     distinctive bark patterns, which you can use to identify them, even when
     they have no leaves."
   - New York Botanical Garden, glossary, "Lenticel": "A spongy area in the
     bark of roots, trunks, and stems that allows the interchange of gases
     with the environment."

   Sparkles: 1 the first time each tree goes in the bark book, 2 more when
   all eight are in it, and 1 for rubbing all three of the day's trees, once
   a game day. Saved: Save.data.bark = { got: { id: 1 }, days, day, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the beak buffet (135 garden frames), so the two
     never land on the same frame */
  var WAIT = 165;
  var REACH = 50, HINT = 380, CW = 600, CH = 360, ENOUGH = 0.6, BRUSH = 17;
  var PX = 22, PY = 44, PW = 330, PH = 296;       // the paper on the card
  var GX = 22, GY = 20;                           // the grid that counts what has been rubbed
  var PAY_TREE = 1, PAY_ALL = 2, PAY_DAY = 1, PER_DAY = 3;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };
  var TREES_T = { tree: 1, pine: 1, willow: 1, appleTree: 1, cherryTree: 1, garryOak: 1, vineMaple: 1, blackSpruce: 1, subalpineFir: 1 };
  var CRAYONS = ['#5a3826', '#2f5a3e', '#34487a'];

  var TREES = {
    redcedar: {
      name: 'Western redcedar', clue: 'Reddish-brown and stringy: it peels off in long strips.',
      facts: 'Western redcedar bark is brownish red and stringy, and it can be peeled off in long strips. It is an important resource for the First Peoples of the Pacific Northwest, who use it for a great many things.'
    },
    dougfir: {
      name: 'Douglas-fir', clue: 'Very thick when old, with deep furrows between broad ridges.',
      facts: 'A young Douglas-fir has smooth, grey bark with blisters of resin. An old one has dark reddish-brown bark with deep furrows and broad ridges, and it can be up to 30 cm thick!'
    },
    alder: {
      name: 'Red alder', clue: 'Smooth and light grey, often almost white with lichens.',
      facts: 'Red alder bark is smooth and light grey, and often almost white with lichens. Where it is scraped, the inner bark turns red once the air gets to it.'
    },
    cherry: {
      name: 'Sweet cherry', clue: 'Smooth, with long lenticels running sideways, and it often peels.',
      facts: 'Sweet cherry bark is smooth and grey-brown, with long lenticels running sideways round the trunk, and it often peels. Lenticels are spongy patches in the bark that let air in and out.'
    },
    ponderosa: {
      name: 'Ponderosa pine', clue: 'Split into big rusty-orange plates, like a jigsaw.',
      facts: 'A young ponderosa pine has nearly black bark for its first 150 years or so. Then the bark turns rusty orange and splits into big plates. And if you ever meet one, sniff it: ponderosa bark smells like vanilla or butterscotch!'
    },
    garryoak: {
      name: 'Garry oak', clue: 'Scaly, with narrow, shallow furrows.',
      facts: 'Garry oak bark is dark greyish-brown. It is scaly, with narrow, shallow furrows between the scales.'
    },
    cottonwood: {
      name: 'Black cottonwood', clue: 'Broken into deep furrows and flattened ridges, though smooth when young.',
      facts: 'A young black cottonwood has smooth, yellowish tan to grey bark. As it grows, the bark breaks up into deep furrows and flattened ridges, up to about 6 cm (2\u00bd inches) thick.'
    },
    maple: {
      name: 'Bigleaf maple', clue: 'Shallowly furrowed into narrow scaly ridges, and often covered in moss.',
      facts: 'Bigleaf maple bark is greyish-brown, with shallow furrows and narrow scaly ridges. It is often covered with mosses, liverworts and even ferns.'
    }
  };
  var IDS = ['redcedar', 'dougfir', 'alder', 'cherry', 'ponderosa', 'garryoak', 'cottonwood', 'maple'];

  GG.BARK_FACTS = [
    'You can make real bark rubbings. Tape a sheet of plain paper to a trunk, or hold it tight, and lightly rub a crayon sideways over it, just hard enough for the bark\u2019s texture to show. Then try other trees and compare.',
    'Many trees have bark patterns of their own, so you can use the bark to tell which tree it is, even when the tree has no leaves.',
    'A ponderosa pine\u2019s thick bark is like armour. It protects the inner bark, which carries the sugars the tree makes. As long as that inner bark is not burned, the tree will be fine.',
    'Lenticels are spongy patches in bark. They let air in and out of the trunk.'
  ];
  GG.BARK_TREES = TREES;
  GG.BARK_IDS = IDS;

  function hz(i, j, s) { return GG.hash2(i, j, s); }
  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function shuffle(a, seed, salt) {
    for (var q = a.length - 1; q > 0; q--) { var z = Math.floor(hz(q, salt, seed) * (q + 1)), t = a[q]; a[q] = a[z]; a[z] = t; }
    return a;
  }

  /* ------------------------------------------------------------------
     the bark, as a crayon would pick it up: colour where it is raised,
     nothing in the furrows (drawn into c, PW x PH)
     ------------------------------------------------------------------ */
  function paintBark(c, id, col) {
    var R = GG.mulberry32(9100 + IDS.indexOf(id) * 37), i, j, x, y, w, h;
    var cut = function (fn) { c.save(); c.globalCompositeOperation = 'destination-out'; fn(); c.restore(); };
    c.fillStyle = col;
    if (id === 'redcedar') {
      /* long stringy strips running up the trunk */
      for (x = -4; x < PW + 4; x += 5 + R() * 7) {
        w = 2 + R() * 5;
        c.globalAlpha = 0.55 + R() * 0.4;
        c.beginPath();
        var ph = R() * 6, amp = 2 + R() * 3;
        c.moveTo(x, 0);
        for (y = 0; y <= PH; y += 12) c.lineTo(x + Math.sin(y / 40 + ph) * amp, y);
        for (y = PH; y >= 0; y -= 12) c.lineTo(x + w + Math.sin(y / 40 + ph) * amp, y);
        c.closePath(); c.fill();
      }
      c.globalAlpha = 1;
      /* a few loose fibres across */
      cut(function () {
        c.strokeStyle = '#000'; c.lineWidth = 1.2;
        for (var k = 0; k < 14; k++) { var yy = R() * PH, xx = R() * PW; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 8 + R() * 18, yy + 30 + R() * 30); c.stroke(); }
      });
    } else if (id === 'dougfir') {
      /* broad ridges, broken into long blocks, with deep furrows between */
      for (x = -10; x < PW; ) {
        w = 30 + R() * 34;
        for (y = -20; y < PH; ) {
          h = 50 + R() * 90;
          c.globalAlpha = 0.75 + R() * 0.2;
          c.beginPath();
          var j1 = R() * 6, j2 = R() * 6;
          c.moveTo(x + 5 + j1, y + 4); c.lineTo(x + w - 4 - j2, y + 2 + R() * 6);
          c.lineTo(x + w - 2 - R() * 6, y + h - 6); c.lineTo(x + 4 + R() * 6, y + h - 3);
          c.closePath(); c.fill();
          y += h;
        }
        x += w;
      }
      c.globalAlpha = 1;
      cut(function () {
        c.strokeStyle = '#000'; c.lineWidth = 1;
        for (var k = 0; k < 60; k++) { var xx = R() * PW, yy = R() * PH; c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 6 + R() * 10, yy + (R() - 0.5) * 4); c.stroke(); }
      });
    } else if (id === 'alder') {
      /* smooth: an even wash, with lichen patches and a few faint marks */
      c.globalAlpha = 0.42; c.fillRect(0, 0, PW, PH);
      for (i = 0; i < 9; i++) { c.globalAlpha = 0.18; ell(c, R() * PW, R() * PH, 14 + R() * 26, 10 + R() * 18, R() * 3); }
      c.globalAlpha = 0.6;
      for (i = 0; i < 26; i++) c.fillRect(R() * PW, R() * PH, 6 + R() * 8, 1.4);
      c.globalAlpha = 1;
      cut(function () { c.globalAlpha = 0.5; for (var k = 0; k < 7; k++) ell(c, R() * PW, R() * PH, 8 + R() * 16, 6 + R() * 12, R() * 3); });
    } else if (id === 'cherry') {
      /* smooth, with long sideways lenticels, and a band where it peels */
      c.globalAlpha = 0.36; c.fillRect(0, 0, PW, PH);
      c.globalAlpha = 0.95;
      for (i = 0; i < 46; i++) {
        x = R() * PW - 20; y = R() * PH; w = 18 + R() * 46;
        c.beginPath(); c.ellipse(x + w / 2, y, w / 2, 1.8 + R() * 1.2, 0, 0, TAU); c.fill();
      }
      c.globalAlpha = 1;
      var py = PH * (0.35 + R() * 0.3);
      cut(function () { c.fillRect(0, py, PW, 3); c.globalAlpha = 0.4; c.fillRect(0, py + 3, PW, 16); });
    } else if (id === 'ponderosa') {
      /* big plates like jigsaw pieces, with dark cracks between */
      var cols = 5, rows = 4, pw = PW / cols, ph2 = PH / rows;
      for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) {
        var x0 = i * pw + (j % 2) * pw * 0.4 - pw * 0.2, y0 = j * ph2;
        c.globalAlpha = 0.7 + R() * 0.25;
        c.beginPath();
        c.moveTo(x0 + 6 + R() * 8, y0 + 6 + R() * 6);
        c.quadraticCurveTo(x0 + pw / 2, y0 + R() * 10, x0 + pw - 6 - R() * 8, y0 + 6 + R() * 6);
        c.quadraticCurveTo(x0 + pw + R() * 6, y0 + ph2 / 2, x0 + pw - 6 - R() * 8, y0 + ph2 - 5 - R() * 6);
        c.quadraticCurveTo(x0 + pw / 2, y0 + ph2 - R() * 8, x0 + 6 + R() * 8, y0 + ph2 - 5 - R() * 6);
        c.quadraticCurveTo(x0 - R() * 6, y0 + ph2 / 2, x0 + 6 + R() * 8, y0 + 6 + R() * 6);
        c.closePath(); c.fill();
      }
      c.globalAlpha = 1;
      cut(function () {
        c.strokeStyle = '#000'; c.lineWidth = 1.1;
        for (var k = 0; k < 90; k++) { var xx = R() * PW, yy = R() * PH; c.beginPath(); c.arc(xx, yy, 3 + R() * 4, Math.PI * 0.1, Math.PI * 0.9); c.stroke(); }
      });
    } else if (id === 'garryoak') {
      /* small scales, with narrow, shallow furrows */
      for (y = -6; y < PH; y += 14 + R() * 6) {
        for (x = -8 + R() * 8; x < PW; ) {
          w = 12 + R() * 16; h = 10 + R() * 8;
          c.globalAlpha = 0.6 + R() * 0.3;
          c.beginPath();
          if (c.roundRect) c.roundRect(x, y, w, h, 3); else c.rect(x, y, w, h);
          c.fill();
          x += w + 2.5 + R() * 2;
        }
      }
      c.globalAlpha = 1;
    } else if (id === 'cottonwood') {
      /* deep furrows between flattened ridges that join and part, making diamonds */
      c.globalAlpha = 0.85; c.fillRect(0, 0, PW, PH); c.globalAlpha = 1;
      cut(function () {
        for (var r = 0, yy = -30; yy < PH + 30; r++, yy += 52) {
          for (var xx = (r % 2) * 22 - 22; xx < PW + 22; xx += 44) {
            var dw = 7 + R() * 4, dh = 26 + R() * 14;
            c.beginPath(); c.moveTo(xx, yy - dh); c.lineTo(xx + dw, yy); c.lineTo(xx, yy + dh); c.lineTo(xx - dw, yy); c.closePath(); c.fill();
          }
        }
      });
    } else if (id === 'maple') {
      /* narrow scaly ridges with shallow furrows, and patches of soft moss */
      for (x = -4; x < PW; x += 9 + R() * 5) {
        for (y = -10 + R() * 20; y < PH; ) {
          h = 16 + R() * 30;
          c.globalAlpha = 0.55 + R() * 0.3;
          c.fillRect(x + R() * 2, y, 5 + R() * 3, h);
          y += h + 3 + R() * 4;
        }
      }
      c.globalAlpha = 1;
      cut(function () { for (var k = 0; k < 5; k++) { c.globalAlpha = 0.7; ell(c, R() * PW, R() * PH, 24 + R() * 24, 18 + R() * 18, R() * 3); } });
    }
    c.globalAlpha = 1;
    /* the grain of the crayon on the paper */
    cut(function () {
      c.fillStyle = '#000';
      for (var k = 0; k < 1400; k++) c.fillRect(R() * PW, R() * PH, 1 + R() * 1.4, 1);
    });
  }
  GG.paintBark = paintBark;

  /* a little picture of a tree for the book */
  function treeIcon(c, id, got) {
    var con = id === 'redcedar' || id === 'dougfir' || id === 'ponderosa';
    c.fillStyle = got ? '#7a5434' : 'rgba(0,0,0,0.18)'; c.fillRect(-2, 2, 4, 10);
    c.fillStyle = got ? (con ? '#2f6a40' : '#5a9a44') : 'rgba(0,0,0,0.18)';
    if (con) { c.beginPath(); c.moveTo(0, -14); c.lineTo(9, 4); c.lineTo(-9, 4); c.closePath(); c.fill(); }
    else ell(c, 0, -4, 10, 9);
  }

  /* ------------------------------------------------------------------ */
  var BR = GG.Bark = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, bark: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _run: null,
    data: function () {
      var d = GG.Save.data;
      if (!d.bark || typeof d.bark !== 'object') d.bark = {};
      var s = d.bark;
      if (!s.got || typeof s.got !== 'object') s.got = {};
      if (!(s.days >= 0)) s.days = 0;
      return s;
    },
    peek: function () { var s = GG.Save.data.bark; return s && typeof s === 'object' ? s : null; },
    /* the day's three trees, and the three names offered for each */
    runFor: function (dd) {
      var sd = (dd | 0) * 5 + 11;
      /* eight days in a row see all eight trees: the order is shuffled
         afresh every eight days, and each day takes the next three */
      var cyc = Math.floor((dd | 0) * PER_DAY / IDS.length), at = ((dd | 0) * PER_DAY) % IDS.length;
      var pick = [], order = shuffle(IDS.slice(), cyc + 3, 21), next = shuffle(IDS.slice(), cyc + 4, 21);
      for (var i = 0; i < PER_DAY; i++) {
        var k = at + i, t = k < IDS.length ? order[k] : next[k - IDS.length];
        if (pick.indexOf(t) >= 0) t = IDS.filter(function (z) { return pick.indexOf(z) < 0; })[0];
        pick.push(t);
      }
      var choices = {};
      pick.forEach(function (t, i) {
        var others = shuffle(IDS.filter(function (z) { return z !== t; }), sd + i, 22).slice(0, 2);
        choices[t] = shuffle([t].concat(others), sd + i, 23);
      });
      return { day: dd, trees: pick, choices: choices, i: 0, done: false, fin: false };
    },
    run: function () {
      var R = this._run, D = this.peek();
      if (!R || R.day !== day()) {
        R = this._run = this.runFor(day());
        if (D && D.day === day()) R.done = R.fin = true;
      }
      return R;
    },
    doneToday: function () {
      var R = this._run, D = this.peek();
      return !!((R && R.day === day() && R.fin) || (D && D.day === day()));
    },

    /* ---------- where it is ---------- */
    /* an open patch of garden, meadow or orchard near the house with a tree
       close by, clear of the other things to do. Worked out only once she
       has been in the garden a moment, and again only if the props change */
    /* v1.72.1: ready to have a spot (see GG.stationStamp) */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(4);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var ice = GG.IceArt && GG.IceArt.spot ? GG.IceArt.spot() : null, st = GG.Stash && GG.Stash.spot ? GG.Stash.spot() : null;
      var cp = GG.Compost && GG.Compost.spot ? GG.Compost.spot() : null, bk2 = GG.Beaks && GG.Beaks.spot ? GG.Beaks.spot() : null;
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = at(ice) + '|' + at(st) + '|' + at(cp) + '|' + at(bk2);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(4); return this._spot; }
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
      if (W.BIRDTOWN) add({ x: W.BIRDTOWN.cx, y: W.BIRDTOWN.cy }, 480);
      add(W.DOOR, 300);
      var holes = GG.UnderSnow && GG.UnderSnow.holes ? GG.UnderSnow.holes() : [];
      for (i = 0; i < holes.length; i++) add(holes[i], 220);
      var BS = 80, bins = GG.houseBins(W), NF = GG.houseSolid(W), SPOTS = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1, bed: 1, noticeboard: 1, sign: 1, nestBox: 1, feederPole: 1, birdBath: 1 };
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 360, 1100), found = null, under = null, tree = null, RB = GG.ringBioKnown(W), bkn;
      for (var k = span[0]; k < span[1] && !found; k++) {
        var x = H.x + cand[k][1], y = H.y + cand[k][2];
        if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) continue;
        if (RB && (bkn = RB[k]) !== undefined && bkn !== 'garden' && bkn !== 'meadow' && bkn !== 'orchard') continue;
        if (NF.inside(x - 30, x + 30, y - 16, y + 14)) continue;
        var bad = false;
        if (!GG.clearOf(others, x, y)) bad = true;
        if (!bad && GG.slotHit(S, x, y, 80, 130)) bad = true;
        if (bad) continue;
        var bm = GG.ringBiome(W, k);
        if (bm !== 'garden' && bm !== 'meadow' && bm !== 'orchard') continue;
        var un = [], tr = null;
        var gx0 = Math.floor((x - 220) / BS), gx1 = Math.floor((x + 220) / BS), gy0 = Math.floor((y - 220) / BS), gy1 = Math.floor((y + 220) / BS);
        for (var gx = gx0; gx <= gx1 && !bad; gx++) {
          for (var gy = gy0; gy <= gy1 && !bad; gy++) {
            var near = bins.get((gx + 512) * 4096 + (gy + 512));
            if (!near) continue;
            for (i = 0; i < near.length; i++) {
              var q = near[i], dq = (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y);
              /* a tree a little way off, to rub */
              if (TREES_T[q.type] && dq > 90 * 90 && dq < 220 * 220 && (!tr || dq < tr.d)) tr = { p: q, d: dq };
              if (SPOTS[q.type] && dq < 140 * 140) { bad = true; break; }
              /* under the crate, only grass and flowers, which are left out of the drawing */
              if (q.x > x - 30 && q.x < x + 30 && q.y > y - 16 && q.y < y + 14) { if (!UNDER[q.type]) { bad = true; break; } un.push(q); continue; }
              /* nothing tall in front to hide it */
              if (!LOWOK[q.type] && q.x > x - 44 && q.x < x + 44 && q.y > y - 70 && q.y < y + 80) { bad = true; break; }
            }
          }
        }
        if (bad || !tr) continue;
        if (W.isWater(x, y) || W.isWater(x, y + 30) || W.blocked(x, y, 18) || W.blocked(x, y + 30, 12)) continue;
        var E = W.pond, wet = false;
        if (E) { var ex = (x - E.cx) / (E.rx + 160), ey = (y + 30 - E.cy) / (E.ry + 160); if (ex * ex + ey * ey < 1) continue; }
        for (i = 0; i < 12 && !wet; i++) { var a2 = i * TAU / 12; if (W.isWater(x + Math.cos(a2) * 110, y + 30 + Math.sin(a2) * 80)) wet = true; }
        if (wet) continue;
        found = { x: x, y: y }; under = un; tree = tr.p;
      }
      this._spotProps = W.props; this._spotKey = key;
      this._spot = found || { x: H.x - 520, y: H.y + 480 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(4);
      this._fallback = !found;
      this._tree = tree;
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
      return s && x > s.x - 32 && x < s.x + 32 && y > s.y - 46 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['RUB', 'bark']; },
    promptOf: function () {
      return this.doneToday() ? 'Tap to look at your bark book' : 'Tap to make bark rubbings';
    },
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
      GG.UI.toast('By a tree near the house there is a crate with paper and crayons. Rub the crayon over the paper to see the pattern of the bark, then work out which tree it is!', 6000);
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
    /* a crate with a clipboard of paper leaning on it and a tin of crayons,
       painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 30, OY = 46;
      cv.width = 64 * S; cv.height = 60 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 2, 3, 26, 6);
        /* the crate */
        c.fillStyle = '#b08458'; c.fillRect(-18, -16, 30, 17);
        c.fillStyle = '#946a42'; c.fillRect(-18, -11, 30, 2); c.fillRect(-18, -5, 30, 2);
        c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(4, -16, 8, 17);
        /* the clipboard, leaning on it, with a rubbing on it */
        c.save(); c.translate(-6, -16); c.rotate(-0.18);
        c.fillStyle = '#8a5a30'; c.fillRect(-11, -24, 22, 30);
        c.fillStyle = '#fbf8f0'; c.fillRect(-9, -21, 18, 25);
        c.fillStyle = 'rgba(90,56,38,0.55)';
        for (var i = 0; i < 6; i++) c.fillRect(-8 + i * 3, -19, 1.6, 21);
        c.fillStyle = '#c0c4c8'; c.fillRect(-4, -26, 8, 3);
        c.restore();
        /* the tin of crayons */
        c.fillStyle = '#4a7ab0'; c.fillRect(13, -9, 9, 10);
        var cols = ['#e04848', '#f0c030', '#4aa858', '#5a3826'];
        for (var k = 0; k < 4; k++) { c.fillStyle = cols[k]; c.fillRect(13.5 + k * 2.1, -15 + (k % 2) * 2, 1.8, 7); }
      }
      this._spr = cv;
      return cv;
    },
    /* v1.86: whether it is still waiting for her today: the same test as
       the twinkle drawn over it below (Things to do today reads it) */
    busy: function () { return !this.doneToday(); },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 30, y - 46, 64, 60);
      /* a twinkle until today's three are done */
      if (!this.doneToday()) {
        var t = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x + 18, sy = y - 40;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      this.data();
      var R = this.run();
      this.open_ = true;
      this.fit();
      if (R.done) this.v = { stage: 'book', t0: Date.now() };
      else this.start();
      this.render();
      GG.UI.open('screen-bark');
      var body = document.querySelector('#screen-bark .body');
      if (body) body.scrollTop = 0;
    },
    close: function () {
      this.open_ = false; this.v = null;
      this._rubbing = false;
      /* v1.84.1: the sheet of paper and its two helpers (about 4.5 MB on
         a phone) are let go too; a fresh sheet is made for the next tree
         anyway, and the notebook does not use them */
      this._ink = this._mask = this._tmp = null;
    },
    say: function (s) { var e = GG.$('bx-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('bx-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), hh = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
      if (this._dpr !== dpr) { this._ink = null; this._mask = null; this._tmp = null; }
      this._dpr = dpr;
    },
    tree: function () { var R = this.run(); return R.trees[Math.min(R.i, R.trees.length - 1)]; },
    /* a fresh sheet of paper on the next tree */
    start: function () {
      var R = this.run(), id = this.tree(), dpr = this._dpr || 1, k;
      this.v = { stage: 'rub', t0: Date.now(), cells: new Uint8Array(GX * GY), n: 0, wrong: {}, last: null, col: CRAYONS[R.i % CRAYONS.length] };
      var mk = function () { var cv = document.createElement('canvas'); cv.width = Math.round(PW * dpr); cv.height = Math.round(PH * dpr); return cv; };
      this._ink = mk(); this._mask = mk(); this._tmp = mk();
      var c = this._ink.getContext('2d');
      if (c) { c.setTransform(dpr, 0, 0, dpr, 0, 0); paintBark(c, id, this.v.col); }
      var m = this._mask.getContext('2d');
      if (m) m.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.say((R.i === 0 ? 'Three trees today. ' : '') + 'Tree ' + (R.i + 1) + ' of 3: rub the crayon over the paper with your finger to see the bark\u2019s pattern.');
      for (k = 0; k < GX * GY; k++) this.v.cells[k] = 0;
    },
    /* how much of the paper has been rubbed, 0 to 1 */
    share: function () { var v = this.v; return v && v.cells ? v.n / (GX * GY) : 0; },
    /* a rub at (x, y) on the card; a stroke from the last rub joins up */
    rub: function (x, y, fresh) {
      var v = this.v;
      if (!v || (v.stage !== 'rub' && v.stage !== 'name')) return;
      var px = x - PX, py = y - PY;
      if (px < -BRUSH || py < -BRUSH || px > PW + BRUSH || py > PH + BRUSH) { v.last = null; return; }
      var L = fresh ? null : v.last, steps = 1, i;
      if (L) steps = Math.max(1, Math.ceil(Math.hypot(px - L.x, py - L.y) / 6));
      var m = this._mask && this._mask.getContext('2d');
      for (var s = 1; s <= steps; s++) {
        var qx = L ? L.x + (px - L.x) * s / steps : px, qy = L ? L.y + (py - L.y) * s / steps : py;
        if (m) {
          m.fillStyle = 'rgba(0,0,0,0.42)';
          m.beginPath(); m.arc(qx, qy, BRUSH, 0, TAU); m.fill();
          m.fillStyle = 'rgba(0,0,0,0.5)';
          m.beginPath(); m.arc(qx + (hz(s, qx | 0, 31) - 0.5) * 8, qy + (hz(s, qy | 0, 32) - 0.5) * 8, BRUSH * 0.6, 0, TAU); m.fill();
        }
        /* the counting grid: every square the crayon covers */
        var c0 = Math.max(0, Math.floor((qx - BRUSH * 0.8) / PW * GX)), c1 = Math.min(GX - 1, Math.floor((qx + BRUSH * 0.8) / PW * GX));
        var r0 = Math.max(0, Math.floor((qy - BRUSH * 0.8) / PH * GY)), r1 = Math.min(GY - 1, Math.floor((qy + BRUSH * 0.8) / PH * GY));
        for (var r = r0; r <= r1; r++) for (var cc = c0; cc <= c1; cc++) {
          i = r * GX + cc;
          if (!v.cells[i]) { v.cells[i] = 1; v.n++; }
        }
      }
      v.last = { x: px, y: py };
      if (v.stage === 'rub' && this.share() >= ENOUGH) {
        v.stage = 'name';
        this.say('That is enough to see the pattern. Which tree is it? Read the clues.');
        this.render();
        return;
      }
      this.queueDraw();
    },
    /* a rub only marks the paper; it is drawn at most once a frame */
    queueDraw: function () {
      if (this._queued) return;
      var self = this, raf = window.requestAnimationFrame;
      if (!raf) { this.draw(); return; }
      this._queued = true;
      raf(function () { self._queued = false; if (self.open_) self.draw(); });
    },
    /* pick a name for this rubbing */
    pickTree: function (t) {
      var v = this.v, id = this.tree(), D = this.data(), R = this.run();
      if (!v || v.stage !== 'name' || !TREES[t]) return;
      if (t !== id) {
        v.wrong[t] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not that one: ' + TREES[t].name + ' bark is ' + TREES[t].clue.charAt(0).toLowerCase() + TREES[t].clue.slice(1) + ' Look at the rubbing again.');
        this.render();
        return;
      }
      var msg = 'Yes! ' + TREES[t].facts;
      if (!D.got[t]) {
        D.got[t] = 1;
        GG.Save.data.sparkles += PAY_TREE;
        msg += ' Into your bark book it goes! \u2726 +' + PAY_TREE;
        if (Object.keys(D.got).length === IDS.length) { GG.Save.data.sparkles += PAY_ALL; msg += ' All eight trees in your book! \u2726 +' + PAY_ALL; }
        if (GG.UI.refreshHud) GG.UI.refreshHud();
        if (GG.Sfx.coin) GG.Sfx.coin();
      } else if (GG.Sfx.click) GG.Sfx.click();
      v.stage = 'named'; v.got = t;
      if (R.i >= R.trees.length - 1) msg += R.done ? ' That is all three again. Come back tomorrow for three new ones.' : this.dayDone();
      GG.Save.save();
      this.say(msg);
      this.render();
    },
    dayDone: function () {
      var D = this.data(), R = this.run(), out = ' That is all three of today\u2019s trees.';
      R.done = true; R.fin = true;
      if (D.day !== day()) {
        D.day = day(); D.days++;
        GG.Save.data.sparkles += PAY_DAY;
        if (GG.UI.refreshHud) GG.UI.refreshHud();
        out += ' \u2726 +' + PAY_DAY;
      }
      return out + ' Come back tomorrow for three more.';
    },
    next: function () {
      var v = this.v, R = this.run();
      if (!v || v.stage !== 'named') return;
      if (R.i >= R.trees.length - 1) { this.v = { stage: 'book', t0: Date.now() }; this.render(); return; }
      R.i++;
      this.start();
      this.render();
    },
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var $ = GG.$, self = this, R = this.run(), D = this.data(), id = v.stage === 'book' ? null : this.tree();
      var names = $('bx-names');
      if (names) {
        while (names.firstChild) names.removeChild(names.firstChild);
        names.classList.toggle('hidden', v.stage !== 'name');
        if (v.stage === 'name') R.choices[id].forEach(function (t) {
          var b = GG.el('button', 'btn' + (v.wrong[t] ? ' wrong' : ''));
          b.appendChild(GG.el('b', '', TREES[t].name));
          b.appendChild(GG.el('span', '', TREES[t].clue));
          if (v.wrong[t]) b.disabled = true;
          b.addEventListener('click', function () { self.pickTree(t); });
          names.appendChild(b);
        });
      }
      var acts = $('bx-acts');
      if (acts) {
        while (acts.firstChild) acts.removeChild(acts.firstChild);
        if (v.stage === 'named') {
          var nb = GG.el('button', 'btn primary', R.i >= R.trees.length - 1 ? 'See my bark book' : 'Next tree');
          nb.addEventListener('click', function () { self.next(); });
          acts.appendChild(nb);
        } else if (v.stage === 'book' && R.done) {
          var ab = GG.el('button', 'btn', 'Rub today\u2019s trees again');
          ab.addEventListener('click', function () { R.i = 0; self.start(); self.render(); });
          acts.appendChild(ab);
        }
      }
      if (v.stage === 'book') this.say('Your bark book has ' + Object.keys(D.got).length + ' of 8 trees in it.' + (R.done ? ' You have rubbed all three of today\u2019s trees. Come back tomorrow for three new ones!' : ''));
      var note = $('bx-note');
      if (note) note.textContent = 'Bark book: ' + Object.keys(D.got).length + ' of 8 trees' + (D.days ? ' \u00b7 days of rubbing: ' + D.days : '') + '. Three new trees to rub every day.';
      var fl = $('bx-facts');
      if (fl && !fl.children.length) GG.BARK_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
      this.draw();
    },
    draw: function () {
      var v = this.v, cv = GG.$('bx-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, i, R = this.run(), D = this.data();
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* the trunk behind, with the paper pinned on it */
      c.fillStyle = '#6e5038'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(0,0,0,0.12)';
      for (i = 0; i < 14; i++) c.fillRect(i * 44 + 10, 0, 4, CH);
      c.fillStyle = '#3e5a30'; c.fillRect(0, CH - 10, CW, 10);
      if (v.stage === 'book') { this.drawBook(c, D); return; }
      c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(PX + 4, PY + 5, PW, PH);
      c.fillStyle = '#fbf8f0'; c.fillRect(PX, PY, PW, PH);
      var all = v.stage === 'named';
      if (this._ink && this._mask && this._tmp) {
        var t = this._tmp.getContext('2d');
        if (t) {
          t.setTransform(1, 0, 0, 1, 0, 0);
          t.globalCompositeOperation = 'copy'; t.drawImage(this._ink, 0, 0);
          if (!all) { t.globalCompositeOperation = 'destination-in'; t.drawImage(this._mask, 0, 0); }
          t.globalCompositeOperation = 'source-over';
          c.drawImage(this._tmp, PX, PY, PW, PH);
        }
      }
      /* the pins */
      c.fillStyle = '#c84a3a'; ell(c, PX + 14, PY + 10, 4, 4); ell(c, PX + PW - 14, PY + 10, 4, 4);
      /* the side panel */
      var sx = PX + PW + 18, sw = CW - sx - 14;
      c.fillStyle = 'rgba(251,248,240,0.94)';
      c.beginPath(); if (c.roundRect) c.roundRect(sx, PY, sw, PH, 12); else c.rect(sx, PY, sw, PH); c.fill();
      c.fillStyle = '#4a4a44'; c.font = 'bold 15px Nunito, sans-serif'; c.textAlign = 'center';
      var mid = sx + sw / 2;
      c.fillText('Tree ' + (R.i + 1) + ' of 3', mid, PY + 26);
      if (all && v.got) {
        c.font = 'bold 16px Nunito, sans-serif'; c.fillText(TREES[v.got].name, mid, PY + 58);
        c.save(); c.translate(mid, PY + 120); c.scale(3.2, 3.2); treeIcon(c, v.got, true); c.restore();
      } else {
        c.font = '15px Nunito, sans-serif'; c.fillStyle = '#5a5a52';
        c.fillText('Rubbed', mid, PY + 56);
        c.fillStyle = 'rgba(0,0,0,0.1)'; c.fillRect(sx + 16, PY + 66, sw - 32, 14);
        var sh = Math.min(1, this.share());
        c.fillStyle = sh >= ENOUGH ? '#5aa84a' : v.col; c.fillRect(sx + 16, PY + 66, (sw - 32) * sh, 14);
        c.fillStyle = '#4a4a44'; c.font = 'bold 16px Nunito, sans-serif';
        c.fillText(Math.round(sh * 100) + '%', mid, PY + 100);
        /* the crayon */
        c.save(); c.translate(mid, PY + 150); c.rotate(-0.6);
        c.fillStyle = v.col; c.fillRect(-26, -7, 46, 14);
        c.beginPath(); c.moveTo(20, -7); c.lineTo(32, 0); c.lineTo(20, 7); c.closePath(); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(-18, -7, 8, 14); c.fillRect(4, -7, 8, 14);
        c.restore();
      }
      /* the book so far, along the bottom of the panel */
      c.font = '15px Nunito, sans-serif'; c.fillStyle = '#5a5a52'; c.textAlign = 'center';
      c.fillText('Bark book', mid, PY + PH - 62);
      for (i = 0; i < IDS.length; i++) {
        c.save(); c.translate(sx + 22 + (i % 4) * ((sw - 44) / 3), PY + PH - 40 + Math.floor(i / 4) * 26); c.scale(0.9, 0.9); treeIcon(c, IDS[i], !!D.got[IDS[i]]); c.restore();
      }
    },
    /* the bark book: a page for each tree, with its rubbing once she has named it */
    drawBook: function (c, D) {
      var dpr = this._dpr || 1, i;
      c.fillStyle = '#f4ecd8';
      c.beginPath(); if (c.roundRect) c.roundRect(16, 14, CW - 32, CH - 34, 12); else c.rect(16, 14, CW - 32, CH - 34); c.fill();
      c.fillStyle = '#4a4a44'; c.font = 'bold 17px Nunito, sans-serif'; c.textAlign = 'center';
      c.fillText('My bark book', CW / 2, 40);
      if (!this._thumbs) this._thumbs = {};
      for (i = 0; i < IDS.length; i++) {
        var id = IDS[i], col = i % 4, row = Math.floor(i / 4), x = 34 + col * 136, y = 56 + row * 140, w = 120, h = 100;
        c.fillStyle = '#fbf8f0'; c.fillRect(x, y, w, h);
        if (D.got[id]) {
          var th = this._thumbs[id];
          if (!th) {
            th = document.createElement('canvas'); th.width = Math.round(PW * dpr * 0.5); th.height = Math.round(PH * dpr * 0.5);
            var tc = th.getContext('2d');
            if (tc) { tc.setTransform(dpr * 0.5, 0, 0, dpr * 0.5, 0, 0); paintBark(tc, id, CRAYONS[i % CRAYONS.length]); }
            this._thumbs[id] = th;
          }
          c.drawImage(th, 0, 0, th.width, Math.min(th.height, Math.round(th.width * h / w)), x, y, w, h);
        } else {
          c.fillStyle = 'rgba(0,0,0,0.12)'; c.font = 'bold 28px Nunito, sans-serif'; c.fillText('?', x + w / 2, y + h / 2 + 10);
        }
        c.fillStyle = '#4a4a44'; c.font = 'bold 15px Nunito, sans-serif';
        c.fillText(D.got[id] ? TREES[id].name : '', x + w / 2, y + h + 17, w + 12);
      }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, cv = GG.$('bx-stage');
      document.querySelectorAll('[data-close="screen-bark"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; self._thumbs = null; });
      if (!cv) return;
      var at = function (e) {
        var r = cv.getBoundingClientRect();
        if (!r.width || !r.height) return null;
        return { x: (e.clientX - r.left) * CW / r.width, y: (e.clientY - r.top) * CH / r.height };
      };
      cv.addEventListener('pointerdown', function (e) {
        var p = at(e); if (!p) return;
        self._rubbing = true;
        if (cv.setPointerCapture && e.pointerId != null) { try { cv.setPointerCapture(e.pointerId); } catch (er) { /* fine */ } }
        self.rub(p.x, p.y, true);
        if (e.preventDefault) e.preventDefault();
      });
      cv.addEventListener('pointermove', function (e) {
        if (!self._rubbing) return;
        var p = at(e); if (!p) return;
        self.rub(p.x, p.y, false);
        if (e.preventDefault) e.preventDefault();
      });
      var stop = function () { self._rubbing = false; if (self.v) self.v.last = null; };
      cv.addEventListener('pointerup', stop);
      cv.addEventListener('pointercancel', stop);
      cv.addEventListener('pointerleave', stop);
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
