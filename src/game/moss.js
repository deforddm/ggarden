/* Guin's Garden - v1.73: The water bear hunt.

   Near the house there is a little table with a microscope, a jar of
   rainwater and a clump of moss. She soaks the moss in the rainwater, comes
   back three hours later in the garden's day, squeezes the water out of it
   into a dish and looks at a drop under the microscope. Tiny animals live
   in moss: water bears (tardigrades), rotifers, nematodes and moss mites.
   She taps each one she sees and works out what it is from the clues.
   Sometimes a water bear has dried up into a tun, a tiny barrel, and wakes
   up in the water.

   Every fact was checked (December 2026):
   - Science in School, "Moss safari: what lives in moss?" (A. Chandler-
     Grevatt, issue 63, June 2023): moss "should be soaked for at least an
     hour, ideally 24 hours, in rainwater, distilled water, or mineral
     water"; "chlorinated tap water can harm the organisms"; "squeeze the
     moss from the base (rhizoid end) to the tips of the stems"; search
     "using 40x magnification"; the animals there include "rotifers,
     tardigrades, nematodes, mites, and gastrotrichs".
   - Science Education Resource Center, Carleton College, "Tardigrades
     (Water Bears)": they live "in a film of water on lichens and mosses";
     four pairs of legs; soak the moss "for 3-24 hours".
   - Buglife, "Water Bear aka Moss Piglet": "measuring 0.1mm to 1.2mm
     long"; "Each of their eight legs has a foot and each foot has four to
     six claws"; the name "means 'slow walker'"; they suck "the juices from
     algae, lichens and moss".
   - American Museum of Natural History, "Tough Tardigrades": a dried water
     bear sheds more than 95 per cent of its body water and becomes a tun,
     named "for its resemblance to a beer barrel"; tuns revive once water is
     added back; in 2007 the European Space Agency sent them into low Earth
     orbit on the FOTON-M3 mission, and they "became the first animals to
     survive the one-two punch of solar radiation and space vacuum".
   - University of California Museum of Paleontology, "Introduction to the
     Rotifera": the name means "wheel-bearer"; "The rapid movement of the
     cilia in some species makes them appear to whirl like a wheel"; "Most
     species of rotifers are about 200 to 500 micrometers long"; they are
     "commonly found on mosses and lichens".
   - US National Science Foundation, "Arctic rotifers still alive after
     24,000 years" (2021): bdelloid rotifers from Siberian permafrost were
     "about 24,000 years old", and after thawing they reproduced.
   - Nature, News & Views (N. Eisenhauer and C. A. Guerra, 8 August 2019):
     "4.4x10^20 nematodes inhabit the upper soil layer around the world";
     "Nematodes represent approximately 80% of all the multicellular animals
     on Earth".
   - Frontiers for Young Minds, "Armored Mites, Beetle Mites, or Moss Mites:
     The Fantastic World of Oribatida" (C. Barreto and Z. Lindo, 2020):
     "also called beetle mites or armored mites", "sometimes called moss
     mites"; "most are < 1 mm"; eight legs; hard bodies "like beetles";
     armour that covers them "like a tank"; "up to 500,000 individuals per
     m2 in forests"; "abundant within mosses".
   - Australian National Botanic Gardens, "What is a bryophyte?": "Mosses
     don't have flowers"; they make spores, not seeds; their rhizoids are
     not true roots and do not take up water; water is taken in "through the
     leaf surfaces"; "Dormant bryophytes can become active with just a little
     water", often fog or dew.

   Sparkles: 1 the first time each kind is named, 2 more when all four
   have been, and 1 for naming everything in a drop, once a game day.
   Saved: Save.data.moss = { got: {kind: times named}, days, day, cur:
   { day, at, list, named, sq }, log: [[day, kinds]], hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the wind watch (225 garden frames) */
  var WAIT = 255;
  var REACH = 50, HINT = 380, CW = 600, CH = 340;
  var SOAK = 180;                 // three hours of the garden's day
  var SQUEEZES = 3;
  var PAY_NEW = 1, PAY_ALL = 2, PAY_DAY = 1;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };
  var VX = 300, VY = 170, VR = 150;   // the circle seen through the microscope

  var KINDS = {
    bear: { name: 'Water bear', also: 'tardigrade', clue: 'A plump little body on eight stubby legs, with tiny claws on every foot. It plods along slowly.' },
    rotifer: { name: 'Rotifer', also: 'wheel animal', clue: 'A see-through body that stretches out and squashes up. At the front, a crown of tiny hairs whirls like a wheel.' },
    worm: { name: 'Nematode', also: 'roundworm', clue: 'A thin, smooth body like a worm, with no legs at all. It wriggles and whips about.' },
    mite: { name: 'Moss mite', also: 'beetle mite', clue: 'A round, hard, shiny brown body, like a tiny beetle, walking on eight legs.' }
  };
  var ORDER = ['bear', 'rotifer', 'worm', 'mite'];
  var SAY = {
    bear: 'Water bears are between 0.1 and 1.2 millimetres long, and each of their eight legs ends in claws for holding on to moss. Tardigrade means \u201cslow walker\u201d.',
    rotifer: 'Rotifer means \u201cwheel-bearer\u201d: the tiny hairs round its mouth beat so fast that they seem to whirl like a wheel. Most are 0.2 to 0.5 millimetres long.',
    worm: 'Nematodes are tiny roundworms. About four in every five animals on Earth are nematodes!',
    mite: 'Moss mites are also called beetle mites or armoured mites, because their hard bodies protect them like a tank. Most are less than 1 millimetre long.'
  };

  GG.MOSS_FACTS = [
    'Moss is home to animals too small to see: water bears, rotifers, nematodes, mites and more. They live in the thin film of water on the moss.',
    'When their moss dries out, water bears lose more than 95 per cent of the water in their bodies and curl up into a \u201ctun\u201d, named after a barrel. Add water and they can come back to life.',
    'In 2007 the European Space Agency sent water bears into space. They were the first animals known to survive both the Sun\u2019s harsh rays and the empty vacuum of space.',
    'Some rotifers can dry out and come back too. In 2021 scientists found rotifers that had been frozen in the ground in Siberia for about 24,000 years, and they came back to life and had young.',
    'Scientists think there are about 440 quintillion nematodes (440 with 18 zeros after it) in the top layer of the world\u2019s soil.',
    'A square metre of forest floor can hold up to 500,000 moss mites.',
    'Mosses have no flowers or seeds: they make spores. They have no real roots either, and take in water through their leaves, so a dried-up moss can wake up again with just a little water, even dew.',
    'To look yourself, soak moss in rainwater for at least an hour (a whole day is better), squeeze the water out from the bottom of the stems to the tips, and look at a drop under a microscope at 40 times. Tap water with chlorine in it can harm the tiny animals.'
  ];
  GG.MOSS_KINDS = KINDS;

  function hz(i, j, s) { return GG.hash2(i, j, s); }
  function day() { return GG.Time ? GG.Time.day : 0; }
  function nowMin() { return GG.Time ? GG.Time.day * 1440 + GG.Time.minutes : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }

  /* the animals in the moss soaked on a day: two to four kinds, one or two
     of each, rotifers and nematodes the most often */
  function sampleFor(dd) {
    var odds = { bear: 0.55, rotifer: 0.85, worm: 0.8, mite: 0.4 }, list = [], i, k;
    for (i = 0; i < ORDER.length; i++) {
      k = ORDER[i];
      if (hz(dd, i, 7501) < odds[k]) {
        list.push(k);
        if (hz(dd, i, 7502) < 0.35) list.push(k);
      }
    }
    for (i = 0; list.length < 3 && i < ORDER.length; i++) {
      k = ORDER[(i + (dd | 0)) % ORDER.length];
      if (list.indexOf(k) < 0) list.push(k);
    }
    /* shuffled the same way every time */
    for (i = list.length - 1; i > 0; i--) { var j = Math.floor(hz(dd, i, 7503) * (i + 1)), t = list[i]; list[i] = list[j]; list[j] = t; }
    return list;
  }

  /* ------------------------------------------------------------------
     the animals, at about 40 times, facing along +x
     ------------------------------------------------------------------ */
  function drawBear(c, t, wake) {
    var s = 0.55 + 0.45 * wake, i;
    c.save(); c.scale(s, s);
    /* legs: four pairs, plodding, each with dark claws */
    for (i = 0; i < 4; i++) {
      var lx = -16 + i * 10, sw = Math.sin(t * 3 + i * 1.6) * 2.2 * wake;
      for (var side = -1; side <= 1; side += 2) {
        c.fillStyle = 'rgba(196,150,96,0.9)';
        ell(c, lx + sw * side * 0.5, side * 11, 3.4, 5);
        c.strokeStyle = 'rgba(70,50,30,0.85)'; c.lineWidth = 0.9;
        c.beginPath();
        c.moveTo(lx - 2 + sw * side * 0.5, side * 15.5); c.lineTo(lx - 3 + sw * side * 0.5, side * 18);
        c.moveTo(lx + sw * side * 0.5, side * 15.8); c.lineTo(lx + sw * side * 0.5, side * 18.4);
        c.moveTo(lx + 2 + sw * side * 0.5, side * 15.5); c.lineTo(lx + 3 + sw * side * 0.5, side * 18);
        c.stroke();
      }
    }
    /* the plump, ridged body */
    c.fillStyle = 'rgba(214,172,116,0.92)'; ell(c, 0, 0, 27, 12.5);
    c.strokeStyle = 'rgba(150,108,62,0.5)'; c.lineWidth = 1;
    for (i = -2; i <= 2; i++) { c.beginPath(); c.ellipse(i * 9, 0, 3, 11.5, 0, -1.2, 1.2); c.stroke(); }
    c.fillStyle = 'rgba(255,240,210,0.45)'; ell(c, -4, -5, 16, 4);
    /* the green of the moss juice it has sucked up, inside */
    c.fillStyle = 'rgba(110,150,70,0.45)'; ell(c, -2, 1, 11, 5);
    /* head and eyespots */
    c.fillStyle = 'rgba(214,172,116,0.95)'; ell(c, 25, 0, 7, 8);
    c.fillStyle = '#2a1a10'; ell(c, 27, -3.5, 1.3, 1.3); ell(c, 27, 3.5, 1.3, 1.3);
    c.restore();
  }
  /* a tun: a dried water bear, curled into a wrinkled barrel */
  function drawTun(c) {
    c.fillStyle = 'rgba(150,104,60,0.95)'; ell(c, 0, 0, 13, 9);
    c.strokeStyle = 'rgba(80,52,28,0.7)'; c.lineWidth = 1;
    for (var i = -2; i <= 2; i++) { c.beginPath(); c.ellipse(i * 4.5, 0, 2, 8.5, 0, -1.3, 1.3); c.stroke(); }
    c.fillStyle = 'rgba(255,230,190,0.35)'; ell(c, -2, -3.5, 7, 2);
  }
  function drawRotifer(c, t, ph) {
    var e = 0.72 + 0.28 * Math.sin(t * 1.3 + ph), L = 46 * e, W = 9 / Math.sqrt(e), i;
    /* the foot with its two little toes, at the back */
    c.strokeStyle = 'rgba(150,190,170,0.85)'; c.lineWidth = 3.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-L * 0.5, 0); c.lineTo(-L * 0.5 - 12, 0); c.stroke();
    c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(-L * 0.5 - 12, 0); c.lineTo(-L * 0.5 - 17, -3); c.moveTo(-L * 0.5 - 12, 0); c.lineTo(-L * 0.5 - 17, 3); c.stroke();
    /* the see-through body, and the busy jaws inside */
    c.fillStyle = 'rgba(196,228,212,0.7)'; ell(c, 0, 0, L * 0.55, W);
    c.strokeStyle = 'rgba(110,160,140,0.7)'; c.lineWidth = 1; c.beginPath(); c.ellipse(0, 0, L * 0.55, W, 0, 0, TAU); c.stroke();
    c.fillStyle = 'rgba(120,150,90,0.6)'; ell(c, L * 0.05, 0, L * 0.18, W * 0.5);
    c.fillStyle = 'rgba(90,110,80,0.75)'; ell(c, L * 0.3, 0, 2.6, 2.2);
    /* the crown: two discs of tiny hairs, whirling when it is stretched out */
    if (e > 0.8) {
      var spin = t * 9;
      for (var side = -1; side <= 1; side += 2) {
        var cx = L * 0.55 + 2, cy = side * 4.5;
        c.fillStyle = 'rgba(200,232,216,0.8)'; ell(c, cx, cy, 4.4, 4.4);
        c.strokeStyle = 'rgba(90,140,120,0.85)'; c.lineWidth = 0.8;
        c.beginPath();
        for (i = 0; i < 10; i++) {
          var a = spin * side + i * TAU / 10;
          c.moveTo(cx + Math.cos(a) * 4.4, cy + Math.sin(a) * 4.4);
          c.lineTo(cx + Math.cos(a + 0.4) * 7, cy + Math.sin(a + 0.4) * 7);
        }
        c.stroke();
      }
    }
  }
  function drawWorm(c, t, ph) {
    var n = 22, L = 74, i;
    var pt = function (k) {
      var u = k / n, x = (u - 0.5) * L;
      return [x, Math.sin(u * 7 - t * 7 + ph) * 7 * Math.sin(u * Math.PI)];
    };
    for (var pass = 0; pass < 2; pass++) {
      c.strokeStyle = pass ? 'rgba(246,244,236,0.97)' : 'rgba(108,108,96,0.85)';
      for (i = 0; i < n; i++) {
        var a = pt(i), b = pt(i + 1), u = (i + 0.5) / n;
        c.lineWidth = (pass ? 3.4 : 6) * (0.35 + Math.sin(u * Math.PI) * 0.75);
        c.lineCap = 'round';
        c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
      }
    }
  }
  function drawMite(c, t) {
    var i;
    c.strokeStyle = 'rgba(80,46,24,0.95)'; c.lineWidth = 1.5; c.lineCap = 'round';
    c.beginPath();
    for (i = 0; i < 4; i++) {
      var lx = -4 + i * 3.2, sw = Math.sin(t * 9 + i * 1.7) * 2.2;
      c.moveTo(lx, -6); c.lineTo(lx - 3 + sw, -13); c.lineTo(lx - 5 + sw, -15);
      c.moveTo(lx, 6); c.lineTo(lx - 3 - sw, 13); c.lineTo(lx - 5 - sw, 15);
    }
    c.stroke();
    c.fillStyle = '#5a3418'; ell(c, -1, 0, 10.5, 9);
    c.fillStyle = '#7a4a24'; ell(c, 8, 0, 4.2, 4);
    c.fillStyle = 'rgba(255,236,210,0.55)'; ell(c, -4, -3.5, 4.5, 2.4);
  }
  function drawKind(c, k, t, ph, wake) {
    if (k === 'bear') { if (wake <= 0) drawTun(c); else drawBear(c, t, wake); }
    else if (k === 'rotifer') drawRotifer(c, t, ph);
    else if (k === 'worm') drawWorm(c, t, ph);
    else drawMite(c, t);
  }

  /* where each animal is at time t: each has a home of its own, spread
     round the circle so that none sits on another, and wanders near it */
  var SPEED = { bear: 0.25, rotifer: 0.1, worm: 0.4, mite: 0.6 };
  function placeOf(dd, i, n, k, t, still) {
    var a1 = hz(dd, i * 4 + 1, 7511) * TAU, a2 = hz(dd, i * 4 + 2, 7512) * TAU, sp = SPEED[k] * (0.8 + hz(dd, i * 4 + 3, 7513) * 0.4);
    var hx = VX, hy = VY, ring = n > 5 ? n - 1 : n, j = n > 5 ? i - 1 : i;
    if (!(n > 5 && i === 0)) { var h = hz(dd, 9, 7514) * TAU + j * TAU / ring, R = n > 5 ? 92 : 78; hx += Math.cos(h) * R; hy += Math.sin(h) * R * 0.82; }
    var tt = still ? 0 : t, AX = 24, AY = 18;
    var x = hx + Math.sin(tt * sp + a1) * AX, y = hy + Math.cos(tt * sp * 0.83 + a2) * AY;
    var dx = Math.cos(tt * sp + a1) * sp * AX, dy = -Math.sin(tt * sp * 0.83 + a2) * sp * 0.83 * AY;
    return { x: x, y: y, a: Math.atan2(dy, dx) };
  }

  /* ------------------------------------------------------------------ */
  var MO = GG.Moss = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, moss: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TUN_T: 4,
    sampleFor: sampleFor,
    data: function () {
      var d = GG.Save.data;
      if (!d.moss || typeof d.moss !== 'object') d.moss = {};
      var s = d.moss;
      if (!s.got || typeof s.got !== 'object') s.got = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!Array.isArray(s.log)) s.log = [];
      if (s.cur && (typeof s.cur !== 'object' || !Array.isArray(s.cur.list) || !Array.isArray(s.cur.named))) s.cur = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.moss; return s && typeof s === 'object' ? s : null; },
    /* what the table is waiting for: start, soaking, squeeze, look or done */
    stageOf: function (D) {
      var C = D && D.cur;
      if (!C) return 'start';
      var all = C.named.length === C.list.length && C.named.every(Boolean);
      if (all) return C.day === day() ? 'done' : 'start';
      if (nowMin() - C.at < SOAK) return 'soaking';
      return (C.sq || 0) < SQUEEZES ? 'squeeze' : 'look';
    },
    minsLeft: function () { var D = this.peek(); return D && D.cur ? Math.max(0, Math.ceil(SOAK - (nowMin() - D.cur.at))) : 0; },
    busy: function () { var st = this.stageOf(this.peek()); return st === 'start' || st === 'squeeze' || st === 'look'; },

    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(7);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var olds = ['IceArt', 'Stash', 'Compost', 'Beaks', 'Bark', 'Socks', 'Wind'].map(function (k) { return GG[k] && GG[k].spot ? GG[k].spot() : null; });
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = olds.map(at).join('|');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(7); return this._spot; }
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
        if (NF.inside(x - 28, x + 28, y - 16, y + 14)) continue;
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
              if (q.x > x - 28 && q.x < x + 28 && q.y > y - 16 && q.y < y + 14) { if (!UNDER[q.type]) { bad = true; break; } un.push(q); continue; }
              /* nothing tall in front to hide it */
              if (!LOWOK[q.type] && q.x > x - 44 && q.x < x + 44 && q.y > y - 50 && q.y < y + 80) { bad = true; break; }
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
      this._spot = found || { x: H.x - 700, y: H.y + 300 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(7);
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
      return s && x > s.x - 30 && x < s.x + 30 && y > s.y - 60 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['MOSS', 'microscope']; },
    promptOf: function () {
      var st = this.stageOf(this.peek());
      if (st === 'soaking') return 'Tap to see how the moss is soaking';
      if (st === 'squeeze' || st === 'look') return 'Tap to look at the moss water';
      if (st === 'done') return 'Tap to look at your moss notebook';
      return 'Tap to soak some moss';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.days > 0 || D.cur || (D.got && Object.keys(D.got).length))) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Near the house there is a little table with a microscope and a clump of moss. Tiny animals live in moss: come and look for them!', 6000);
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
    /* a little table with a microscope, a jar and a clump of moss, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 30, OY = 60;
      cv.width = 60 * S; cv.height = 66 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 26, 5);
        /* the table */
        c.fillStyle = '#8a6440'; c.fillRect(-22, -22, 4, 24); c.fillRect(18, -22, 4, 24);
        c.fillStyle = '#a87c50'; c.fillRect(-26, -27, 52, 6);
        c.fillStyle = '#c49a68'; c.fillRect(-26, -27, 52, 2);
        /* the microscope */
        c.fillStyle = '#3a4250'; c.fillRect(2, -31, 16, 4);
        c.fillStyle = '#4a5466'; c.fillRect(13, -52, 4, 22);
        c.save(); c.translate(9, -47); c.rotate(-0.35);
        c.fillStyle = '#2e3644'; c.fillRect(-3, -12, 7, 20);
        c.fillStyle = '#1a1e26'; c.fillRect(-2.5, -15, 6, 4);
        c.restore();
        c.fillStyle = '#8ab0d0'; c.fillRect(4, -36, 11, 2);
        /* the jar of rainwater with moss in it */
        c.fillStyle = 'rgba(180,215,235,0.75)'; c.fillRect(-21, -42, 14, 15);
        c.fillStyle = 'rgba(90,140,60,0.9)'; ell(c, -14, -32, 5.5, 3.6);
        c.fillStyle = '#d0c0a0'; c.fillRect(-22, -44, 16, 3);
        /* a clump of moss on the edge of the table */
        c.fillStyle = '#4e7c34'; ell(c, -2, -28, 6, 3.6);
        c.fillStyle = '#6ea044'; ell(c, -3, -29.5, 4, 2.2);
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 30, y - 60, 60, 66);
      if (this.busy()) {
        var t = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x - 2, sy = y - 44;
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
      this.v = { stage: this.stageOf(D), sel: -1, wrong: {}, t0: Date.now(), pos: [] };
      if (this.v.stage === 'look') { this.v.sel = this.firstUnnamed(); this.v.tun = this.tuns(); }
      this.render();
      GG.UI.open('screen-moss');
      var body = document.querySelector('#screen-moss .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('mo-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('mo-stage');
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
    tick: function () {
      var v = this.v;
      if (!v) return;
      /* a soak that finishes while the card is open */
      if (v.stage === 'soaking' && this.stageOf(this.peek()) !== 'soaking') { v.stage = this.stageOf(this.peek()); this.render(); return; }
      /* a tun that wakes up while she is looking at it */
      if (v.stage === 'look' && v.sel >= 0 && this.isTun(v.sel) !== v.selTun) { this.render(); return; }
      this.draw();
    },
    secs: function () { return this.v ? (Date.now() - this.v.t0) / 1000 : 0; },
    /* is animal i still a tun? (only a water bear, on some days, for its first few seconds) */
    tunDay: function (dd, i) { return hz(dd, i, 7521) < 0.45; },
    /* which animals start as tuns this time she looks (set as she starts looking) */
    tuns: function () {
      var D = this.peek(), C = D && D.cur, self = this;
      return C ? C.list.map(function (k, i) { return k === 'bear' && !C.named[i] && self.tunDay(C.day, i); }) : [];
    },
    isTun: function (i) { var v = this.v; return !!(v && v.tun && v.tun[i]) && this.secs() < this.TUN_T; },
    /* 0 a tun, 1 a water bear wide awake */
    wakeOf: function (i) { var v = this.v; return v && v.tun && v.tun[i] ? Math.max(0, Math.min(1, (this.secs() - this.TUN_T) / 1.2)) : 1; },
    firstUnnamed: function () { var C = this.data().cur; if (!C) return -1; for (var i = 0; i < C.list.length; i++) if (!C.named[i]) return i; return -1; },

    /* ---------- what she does ---------- */
    soak: function () {
      var D = this.data();
      if (this.stageOf(D) !== 'start') return;
      var dd = day(), list = sampleFor(dd);
      D.cur = { day: dd, at: nowMin(), list: list, named: list.map(function () { return false; }), sq: 0 };
      if (GG.Sfx.click) GG.Sfx.click();
      GG.Save.save();
      this.v.stage = 'soaking'; this.v.sel = -1;
      this.render();
    },
    squeeze: function () {
      var D = this.data(), C = D.cur, v = this.v;
      if (!C || this.stageOf(D) !== 'squeeze') return;
      C.sq = (C.sq || 0) + 1;
      if (GG.Sfx.click) GG.Sfx.click();
      GG.Save.save();
      if (C.sq >= SQUEEZES) { v.stage = 'look'; v.t0 = Date.now(); v.sel = this.firstUnnamed(); v.tun = this.tuns(); }
      this.render();
    },
    choose: function (i) {
      var v = this.v, C = this.data().cur;
      if (!v || v.stage !== 'look' || !C || !(i >= 0 && i < C.list.length)) return;
      v.sel = i; v.wrong = {}; v.said = null;
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    /* a tap on the circle picks the animal under the finger */
    tapAt: function (x, y) {
      var v = this.v, best = -1, bd = 38 * 38;
      if (!v || v.stage !== 'look') return;
      for (var i = 0; i < v.pos.length; i++) {
        var p = v.pos[i]; if (!p) continue;
        var d = (p.x - x) * (p.x - x) + (p.y - y) * (p.y - y);
        if (d < bd) { bd = d; best = i; }
      }
      if (best >= 0) this.choose(best);
    },
    name: function (k) {
      var v = this.v, D = this.data(), C = D.cur;
      if (!v || v.stage !== 'look' || !C || v.sel < 0 || C.named[v.sel] || this.isTun(v.sel) || !KINDS[k]) return;
      var real = C.list[v.sel];
      if (k !== real) {
        v.wrong[k] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. A ' + KINDS[k].name.toLowerCase() + ' has ' + KINDS[k].clue.charAt(0).toLowerCase() + KINDS[k].clue.slice(1) + ' Look again at the one in the ring.');
        this.renderButtons();
        return;
      }
      C.named[v.sel] = true;
      D.got[k] = (D.got[k] || 0) + 1;
      var msg = 'Yes! It is a ' + KINDS[k].name.toLowerCase() + ' (a ' + KINDS[k].also + '). ' + SAY[k];
      if (D.got[k] === 1) {
        GG.Save.data.sparkles += PAY_NEW;
        msg += ' Your first ' + KINDS[k].name.toLowerCase() + '! \u2726 +' + PAY_NEW;
        if (ORDER.every(function (o) { return D.got[o] > 0; })) { GG.Save.data.sparkles += PAY_ALL; msg += ' You have found all four kinds of moss animal! \u2726 +' + PAY_ALL; }
        if (GG.Sfx.coin) GG.Sfx.coin();
      } else if (GG.Sfx.click) GG.Sfx.click();
      if (C.named.every(Boolean)) {
        var kinds = ORDER.filter(function (o) { return C.list.indexOf(o) >= 0; });
        D.log.push([C.day, kinds]);
        if (D.log.length > 8) D.log.splice(0, D.log.length - 8);
        if (D.day !== day()) {
          D.day = day(); D.days++;
          GG.Save.data.sparkles += PAY_DAY;
          msg += ' You named everything in the drop! \u2726 +' + PAY_DAY;
        } else msg += ' You named everything in the drop!';
      }
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.said = msg; v.wrong = {};
      this.say(msg);
      this.render(true);
    },
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data(), C = D.cur, n = ORDER.filter(function (o) { return D.got[o] > 0; }).length;
      if (!keepSay) {
        if (v.stage === 'start') this.say('Tiny animals live in moss, too small to see. Put a clump of moss in a jar of rainwater to soak, then come back later and look at the water under the microscope.');
        else if (v.stage === 'soaking') {
          var m = this.minsLeft(), h = Math.floor(m / 60), mm = m % 60;
          this.say('The moss is soaking in rainwater. It will be ready in ' + (h ? h + (h === 1 ? ' hour' : ' hours') + (mm ? ' and ' : '') : '') + (mm || !h ? mm + (mm === 1 ? ' minute' : ' minutes') : '') + ' of the garden\u2019s day.');
        }
        else if (v.stage === 'squeeze') this.say(C.sq ? 'Squeeze again, from the bottom of the stems to the tips, to get every drop out.' : 'The moss has soaked. Squeeze the water out of it into the dish, from the bottom of the stems to the tips.');
        else if (v.stage === 'look') {
          if (v.sel >= 0 && C.named[v.sel]) this.say(v.said || ('That one is a ' + KINDS[C.list[v.sel]].name.toLowerCase() + '. Tap another animal in the circle.'));
          else if (v.sel >= 0 && this.isTun(v.sel)) this.say('That little brown barrel is a water bear that dried up into a \u201ctun\u201d. Watch it in the water\u2026');
          else if (v.sel >= 0 && v.selTun && v.tunSel === v.sel) this.say('It is waking up! The water bear is uncurling now that it is wet again. What is it? Read the clues.');
          else this.say('Here is a drop of the moss water at 40 times. ' + C.list.length + ' animals are moving in it. Tap one, then work out what it is from the clues.');
        }
        else if (v.stage === 'done') this.say('You have looked at today\u2019s moss. Come back tomorrow and soak a new clump: every clump has different animals in it.');
      }
      v.selTun = v.sel >= 0 && v.stage === 'look' ? this.isTun(v.sel) : false;
      v.tunSel = v.sel;
      this.renderButtons();
      var note = GG.$('mo-note');
      if (note) note.textContent = 'Kinds found: ' + n + ' of 4' + (D.days ? ' \u00b7 days of moss hunting: ' + D.days : '') + '.';
      var lg = GG.$('mo-log');
      if (lg) {
        while (lg.firstChild) lg.removeChild(lg.firstChild);
        D.log.slice().reverse().forEach(function (e) {
          lg.appendChild(GG.el('li', '', 'Day ' + e[0] + ': ' + e[1].map(function (k) { return KINDS[k] ? KINDS[k].name.toLowerCase() + 's' : k; }).join(', ')));
        });
        lg.classList.toggle('hidden', !D.log.length);
        var lh = GG.$('mo-loghead'); if (lh) lh.classList.toggle('hidden', !D.log.length);
      }
      var fl = GG.$('mo-facts');
      if (fl && !fl.children.length) GG.MOSS_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
      this.draw();
    },
    renderButtons: function () {
      var v = this.v, self = this, D = this.data(), C = D.cur, $ = GG.$;
      var finds = $('mo-finds'), names = $('mo-names'), acts = $('mo-acts');
      [finds, names, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (finds) {
        finds.classList.toggle('hidden', v.stage !== 'look');
        if (v.stage === 'look') C.list.forEach(function (k, i) {
          var b = GG.el('button', 'btn' + (i === v.sel ? ' on' : '') + (C.named[i] ? ' named' : ''));
          var cv = document.createElement('canvas'), dpr = self._dpr || 1;
          cv.width = Math.round(44 * dpr); cv.height = Math.round(44 * dpr); cv.style.width = '44px'; cv.style.height = '44px';
          var c = cv.getContext('2d');
          if (c) { c.setTransform(dpr * 0.5, 0, 0, dpr * 0.5, 22 * dpr, 22 * dpr); drawKind(c, k, 0, 0, self.wakeOf(i)); }
          b.appendChild(cv);
          b.appendChild(GG.el('b', '', C.named[i] ? KINDS[k].name : 'Animal ' + (i + 1)));
          b.addEventListener('click', function () { self.choose(i); });
          finds.appendChild(b);
        });
      }
      if (names) {
        var show = v.stage === 'look' && v.sel >= 0 && !C.named[v.sel] && !this.isTun(v.sel);
        names.classList.toggle('hidden', !show);
        if (show) ORDER.forEach(function (k) {
          var b = GG.el('button', 'btn' + (v.wrong[k] ? ' wrong' : ''));
          b.appendChild(GG.el('b', '', KINDS[k].name + (D.got[k] ? ' \u2713' : '')));
          b.appendChild(GG.el('span', '', KINDS[k].clue));
          if (v.wrong[k]) b.disabled = true;
          b.addEventListener('click', function () { self.name(k); });
          names.appendChild(b);
        });
      }
      if (acts) {
        var add = function (label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); acts.appendChild(b); };
        if (v.stage === 'start') add('Soak the moss in rainwater', 'primary', function () { self.soak(); });
        else if (v.stage === 'squeeze') add('Squeeze the moss', 'primary', function () { self.squeeze(); });
        else if (v.stage === 'look' && v.sel >= 0 && C.named[v.sel] && this.firstUnnamed() >= 0) add('Next animal', 'primary', function () { self.choose(self.firstUnnamed()); });
        else if (v.stage === 'look' && this.firstUnnamed() < 0) add('Put the moss back outside', 'primary', function () { self.v.stage = 'done'; self.v.said = null; self.render(); });
        else if (v.stage === 'soaking' || v.stage === 'done') add('Back to the garden', 'primary', function () { GG.UI.close('screen-moss'); self.close(); });
        acts.classList.toggle('hidden', !acts.children.length);
      }
    },
    draw: function () {
      var v = this.v, cv = GG.$('mo-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, D = this.data(), C = D.cur, i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var t = this.secs();
      if (v.stage !== 'look') {
        /* the table top, the jar and the moss */
        c.fillStyle = '#e8dcc4'; c.fillRect(0, 0, CW, CH);
        c.fillStyle = '#c8a878'; c.fillRect(0, 240, CW, CH - 240);
        c.fillStyle = '#b08e60'; c.fillRect(0, 240, CW, 5);
        var soaking = v.stage === 'soaking' || v.stage === 'squeeze';
        /* the jar of rainwater */
        c.fillStyle = 'rgba(170,210,235,0.55)'; c.fillRect(70, 110, 110, 140);
        c.fillStyle = 'rgba(140,190,225,0.6)'; c.fillRect(70, 140, 110, 110);
        c.strokeStyle = 'rgba(90,120,140,0.6)'; c.lineWidth = 3; c.strokeRect(70, 110, 110, 140);
        c.fillStyle = '#d0c0a0'; c.fillRect(64, 100, 122, 12);
        if (v.stage === 'soaking') {
          c.fillStyle = '#4e7c34'; ell(c, 125, 214, 38, 18);
          c.fillStyle = '#6ea044'; ell(c, 120, 206, 26, 10);
          c.fillStyle = 'rgba(255,255,255,0.6)';
          for (i = 0; i < 5; i++) { var by = 200 - ((t * 14 + i * 22) % 60); c.beginPath(); c.arc(100 + i * 12, by, 2.4, 0, TAU); c.fill(); }
        }
        /* the moss: on the table, or in her hand being squeezed */
        if (v.stage === 'start' || v.stage === 'done') {
          c.fillStyle = '#4e7c34'; ell(c, 330, 232, 64, 26);
          c.fillStyle = '#6ea044'; ell(c, 322, 222, 46, 16);
          c.strokeStyle = '#3e6a28'; c.lineWidth = 2; c.beginPath();
          for (i = 0; i < 16; i++) { var mx = 280 + i * 6.5; c.moveTo(mx, 224); c.lineTo(mx + Math.sin(i * 1.7) * 3, 206 + Math.sin(i * 2.3) * 4); }
          c.stroke();
        }
        if (v.stage === 'squeeze' && C) {
          var sq = C.sq || 0;
          /* the dish below */
          c.fillStyle = 'rgba(220,235,240,0.9)'; ell(c, 420, 232, 90, 18);
          c.fillStyle = 'rgba(150,190,200,' + (0.25 + sq * 0.2).toFixed(2) + ')'; ell(c, 420, 230, 26 + sq * 18, 5 + sq * 3);
          /* the soaked moss above it, a little smaller each squeeze */
          var k2 = 1 - sq * 0.12;
          c.fillStyle = '#3e6a28'; ell(c, 420, 120, 56 * k2, 30 * k2);
          c.fillStyle = '#5a8a3a'; ell(c, 416, 112, 40 * k2, 18 * k2);
          /* a finger and thumb pressing it from each side */
          c.fillStyle = '#f0c8a0'; c.strokeStyle = '#d0a07a'; c.lineWidth = 2;
          c.beginPath(); c.ellipse(420 - 56 * k2 - 10, 118, 16, 26, 0.25, 0, TAU); c.fill(); c.stroke();
          c.beginPath(); c.ellipse(420 + 56 * k2 + 10, 118, 16, 26, -0.25, 0, TAU); c.fill(); c.stroke();
          c.fillStyle = 'rgba(150,200,230,0.85)';
          for (i = 0; i < 3 + sq; i++) { var dy = (t * 60 + i * 37) % 90; ell(c, 400 + i * 9 - sq * 4, 150 + dy, 2.6, 3.6); }
        }
        c.fillStyle = '#4a4a44'; c.font = 'bold 16px Nunito, sans-serif'; c.textAlign = 'center';
        if (v.stage === 'start') c.fillText('A clump of moss and a jar of rainwater', CW / 2, 34);
        else if (v.stage === 'soaking') c.fillText('Soaking: ' + this.minsLeft() + ' minutes to go', CW / 2, 34);
        else if (v.stage === 'squeeze') c.fillText('Squeezes: ' + ((C && C.sq) || 0) + ' of ' + SQUEEZES, CW / 2, 34);
        else c.fillText('Today\u2019s moss is back outside', CW / 2, 34);
        void soaking;
        return;
      }
      /* through the microscope */
      c.fillStyle = '#1e2228'; c.fillRect(0, 0, CW, CH);
      c.save();
      c.beginPath(); c.arc(VX, VY, VR, 0, TAU); c.clip();
      var g = c.createRadialGradient(VX - 30, VY - 30, 20, VX, VY, VR);
      g.addColorStop(0, '#f4f8ec'); g.addColorStop(1, '#d4e2c8');
      c.fillStyle = g; c.fillRect(VX - VR, VY - VR, VR * 2, VR * 2);
      /* bits of moss leaf, grains of sand and bubbles in the water */
      for (i = 0; i < 14; i++) {
        var px = VX + (hz(C.day, i, 7531) - 0.5) * VR * 1.8, py = VY + (hz(C.day, i, 7532) - 0.5) * VR * 1.8, r = hz(C.day, i, 7533);
        if (i < 6) { c.fillStyle = 'rgba(96,150,70,0.55)'; ell(c, px, py, 14 + r * 10, 4 + r * 2, r * 3); }
        else if (i < 11) { c.fillStyle = 'rgba(150,140,120,0.55)'; ell(c, px, py, 3 + r * 3, 2.5 + r * 2.5); }
        else { c.strokeStyle = 'rgba(140,170,180,0.6)'; c.lineWidth = 1.2; c.beginPath(); c.arc(px, py, 5 + r * 6, 0, TAU); c.stroke(); }
      }
      v.pos = [];
      for (i = 0; i < C.list.length; i++) {
        var k = C.list[i], wake = this.wakeOf(i), late = v.tun && v.tun[i] ? this.TUN_T + 1.2 : 0;
        /* a tun lies still; once awake, it plods off from where it lay */
        var p = wake < 1 ? placeOf(C.day, i, C.list.length, k, 0, true) : placeOf(C.day, i, C.list.length, k, t - late, false);
        v.pos[i] = p;
        c.save(); c.translate(p.x, p.y); c.rotate(p.a);
        drawKind(c, k, t, hz(C.day, i, 7541) * TAU, wake);
        c.restore();
        if (i === v.sel) {
          c.strokeStyle = C.named[i] ? 'rgba(80,170,90,0.9)' : 'rgba(240,176,48,0.95)'; c.lineWidth = 3;
          c.setLineDash([6, 5]); c.beginPath(); c.arc(p.x, p.y, 36, 0, TAU); c.stroke(); c.setLineDash([]);
        }
        if (C.named[i]) {
          c.font = 'bold 12px Nunito, sans-serif'; c.textAlign = 'center';
          var lw = c.measureText ? c.measureText(KINDS[k].name).width + 10 : 70;
          c.fillStyle = 'rgba(255,255,255,0.88)';
          c.beginPath(); if (c.roundRect) c.roundRect(p.x - lw / 2, p.y + 22, lw, 16, 8); else c.rect(p.x - lw / 2, p.y + 22, lw, 16); c.fill();
          c.fillStyle = '#2e4a2e'; c.fillText(KINDS[k].name, p.x, p.y + 34);
        }
      }
      c.restore();
      c.strokeStyle = '#0e1014'; c.lineWidth = 8; c.beginPath(); c.arc(VX, VY, VR, 0, TAU); c.stroke();
      c.fillStyle = '#e8e8e0'; c.font = 'bold 15px Nunito, sans-serif'; c.textAlign = 'left';
      c.fillText('40\u00d7', 24, 32);
      c.textAlign = 'right';
      c.fillText(C.named.filter(Boolean).length + ' of ' + C.list.length + ' named', CW - 20, 32);
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-moss"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      var cv = GG.$('mo-stage');
      if (cv) cv.addEventListener('pointerdown', function (e) {
        var r = cv.getBoundingClientRect();
        if (!(r.width > 0) || !(r.height > 0)) return;
        self.tapAt((e.clientX - r.left) * CW / r.width, (e.clientY - r.top) * CH / r.height);
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
