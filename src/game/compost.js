/* Guin's Garden - v1.68: The compost heap.

   A slatted wooden compost bin stands near the house (in the garden, the
   meadow or the orchard), with a
   kitchen caddy beside it and a sack of dry leaves. Each day the caddy has
   six things in it: she decides which belong in the heap and which do not.
   Then she keeps the heap working: about two to three scoops of brown for
   every green, damp like a wrung-out sponge, and turned now and then for
   air. When all of that is right the heap warms up, and after a while
   (much quicker than in real life) the bottom is dark, crumbly compost
   that she can dig out.

   Sources:
   - US EPA, "Composting At Home": browns ("Dry leaves", "Plant stalks and
     twigs", "Shredded paper (non-glossy, uncolored)", "Shredded cardboard
     (no wax coating, tape, or glue)"); greens ("Fruit and vegetable
     scraps", "Grass clippings", "Coffee grounds and paper filters", "Paper
     tea bags (no staples)", "Eggshells (crushed)"); add "at least two to
     three times the volume of browns"; moisture like "a wrung-out
     sponge"; turning "from time to time" speeds it up and lets air in; a
     smelly heap needs dry browns and turning, one that is not heating up
     needs greens and turning. To avoid: meat, fish and bones, cheese and
     dairy, and fats, oils and grease attract animals and are unlikely to
     break down in a backyard pile, which does not get hot enough; also
     weeds with seeds, glossy paper and produce stickers.
   - Royal Horticultural Society, "Composting": green material is "soft,
     leafy material", brown is "mainly dry woody waste", "25-50 per cent"
     green; grass clippings on their own become "a slimy, smelly mess";
     "Turning - or mixing - the composting material adds air"; it "can
     take between six months and two years"; finished compost is "dark
     brown, with a crumbly, soil-like texture" and "should smell like damp
     woodland".
   - Cornell Waste Management Institute, "Compost Physics": "Compost heat
     is produced as a by-product of the microbial breakdown of organic
     material"; decomposition is quickest "during the thermophilic stage of
     composting (40-60°C)"; "Most species of microorganisms cannot survive
     at temperatures above 60-65°C"; oxygen "is essential" for the
     microbes. "The Compost Process": "Bacteria, fungi, and other
     microorganisms"; at the end "the compost takes on a dark, granular
     texture".
   - Clemson Home & Garden Information Center, "Worm Composting": "Red
     wigglers (Eisenia fetida) are small red worms that live in the
     uppermost layer of organic matter on top of the soil". Penn State
     Extension, "Vermicomposting Puts Worms to Work": nightcrawlers "live
     deeply in the cooler areas of the soil".
*/
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  var REACH = 50, HINT = 380, CW = 600, CH = 340, WAIT = 105;
  var CADDY = 6, NEED = 10, HOT_AT = 0.6, AIR = 720, DAMP = 1440, WARM_T = 180, DAY = 1440;
  var PAY_SORT = 1, PAY_FIRST = 4, PAY_BATCH = 3;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1 };

  /* what can turn up in the caddy: g green, b brown, x not for the heap */
  var ITEMS = {
    banana: { name: 'Banana skin', k: 'g' },
    apple: { name: 'Apple core', k: 'g' },
    carrot: { name: 'Carrot tops', k: 'g' },
    grass: { name: 'Grass clippings', k: 'g' },
    coffee: { name: 'Coffee grounds', k: 'g' },
    teabag: { name: 'Paper tea bag', k: 'g' },
    eggshell: { name: 'Crushed eggshells', k: 'g' },
    leaves: { name: 'Dry leaves', k: 'b' },
    twigs: { name: 'Twigs', k: 'b' },
    cardboard: { name: 'Torn cardboard', k: 'b' },
    paper: { name: 'Shredded paper', k: 'b' },
    cheese: { name: 'Cheese', k: 'x', why: 'Cheese and other dairy food can bring animals to the heap, and a garden heap does not get hot enough to break it down properly.' },
    fishbone: { name: 'Fish bones', k: 'x', why: 'Meat, fish and bones can bring animals to the heap, and a garden heap does not get hot enough to break them down properly.' },
    butter: { name: 'Butter', k: 'x', why: 'Fats, oils and grease like butter can bring animals to the heap, and they do not break down properly in a garden heap.' },
    glossy: { name: 'Shiny magazine', k: 'x', why: 'Shiny, glossy paper is on the list of things to keep out of a compost heap. Plain paper is fine.' },
    sticker: { name: 'Fruit sticker', k: 'x', why: 'The little stickers on fruit are on the list of things to keep out of a compost heap. Peel them off first.' },
    seedhead: { name: 'Weed with seeds', k: 'x', why: 'Weeds that have gone to seed are on the list of things to keep out: the seeds could grow wherever the compost is spread.' }
  };
  var GREENS = ['banana', 'apple', 'carrot', 'grass', 'coffee', 'teabag', 'eggshell'];
  var BROWNS = ['leaves', 'twigs', 'cardboard', 'paper'];
  var NOS = ['cheese', 'fishbone', 'butter', 'glossy', 'sticker', 'seedhead'];

  GG.COMPOST_FACTS = [
    'A compost heap needs browns and greens. Browns are dry things like leaves, twigs, cardboard and plain paper. Greens are soft, fresh things like fruit and vegetable scraps, grass clippings, coffee grounds and crushed eggshells.',
    'Put in at least two to three times as much brown as green. Grass clippings piled up on their own turn into a slimy, smelly mess.',
    'Keep it damp, like a sponge that has been squeezed out. Too dry and the rotting slows down or stops.',
    'Turning the heap with a fork mixes in air. The tiny living things that do the work, like bacteria and fungi, need oxygen.',
    'Those tiny living things make heat as they break things down. The rotting goes fastest when the middle of the heap is 40 to 60\u00b0C, and most of them cannot live above about 60 to 65\u00b0C.',
    'Keep meat, fish, bones, cheese, butter and oil out of a garden heap. They can bring animals, and a garden heap does not get hot enough to break them down properly.',
    'In real life, compost takes between six months and two years. It is ready when it is dark brown and crumbly, like soil, and smells like a damp wood.',
    'Red wiggler worms love compost. In the wild they live in the top layer of rotting leaves on the ground, while big nightcrawlers live deep down in cooler soil.'
  ];

  function nowMin() { var T = GG.Time; return T ? T.day * 1440 + T.minutes : 0; }
  function day() { return GG.Time ? GG.Time.day : 0; }

  /* ---------- the pictures of the things ---------- */
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function drawItem(c, k) {
    var i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'banana') {
      c.fillStyle = '#e8c43a';
      c.beginPath(); c.moveTo(-14, -6); c.quadraticCurveTo(0, 14, 15, -7); c.quadraticCurveTo(2, 6, -14, -6); c.fill();
      c.beginPath(); c.moveTo(-2, 4); c.quadraticCurveTo(-10, 12, -15, 14); c.lineTo(-12, 9); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(2, 4); c.quadraticCurveTo(10, 12, 13, 15); c.lineTo(14, 10); c.closePath(); c.fill();
      c.fillStyle = '#7a5a20'; ell(c, -14, -6, 1.6, 1.6); ell(c, 15, -7, 1.6, 1.6);
      c.fillStyle = 'rgba(120,80,20,0.4)'; ell(c, 4, 3, 1.4, 1); ell(c, -5, 2, 1.2, 0.9);
    } else if (k === 'apple') {
      c.fillStyle = '#c83a2c'; ell(c, 0, -10, 9, 4); ell(c, 0, 10, 8, 4);
      c.fillStyle = '#f2e6b8';
      c.beginPath(); c.moveTo(-8, -9); c.quadraticCurveTo(-3, 0, -7, 9); c.lineTo(7, 9); c.quadraticCurveTo(3, 0, 8, -9); c.closePath(); c.fill();
      c.fillStyle = '#4a2a14'; ell(c, -1.5, -1, 1.2, 2, 0.3); ell(c, 1.5, 1, 1.2, 2, 0.3);
      c.strokeStyle = '#6a4424'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(0, -13); c.lineTo(1, -18); c.stroke();
    } else if (k === 'carrot') {
      c.fillStyle = '#e87a2a';
      c.beginPath(); c.moveTo(-5, 2); c.lineTo(5, 2); c.lineTo(0, 16); c.closePath(); c.fill();
      c.strokeStyle = '#3f8a34'; c.lineWidth = 2.2;
      for (i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(0, 2); c.quadraticCurveTo(i * 4, -6, i * 6, -16); c.stroke(); }
      c.fillStyle = '#5aa844'; for (i = -2; i <= 2; i++) ell(c, i * 6, -15, 2.4, 3.2, i * 0.3);
    } else if (k === 'grass') {
      c.strokeStyle = '#5aa63c'; c.lineWidth = 1.8;
      for (i = 0; i < 16; i++) { var gx = -13 + (i * 7) % 26, gy = -6 + (i * 5) % 18, ga = (i * 1.3) % 3.1; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + Math.cos(ga) * 8, gy + Math.sin(ga) * 4); c.stroke(); }
      c.strokeStyle = '#8acb5a'; c.lineWidth = 1.4;
      for (i = 0; i < 8; i++) { var hx = -10 + (i * 9) % 22, hy = -2 + (i * 7) % 12; c.beginPath(); c.moveTo(hx, hy); c.lineTo(hx + 7, hy - 3); c.stroke(); }
    } else if (k === 'coffee') {
      c.fillStyle = '#f4f0e6';
      c.beginPath(); c.moveTo(-13, -8); c.lineTo(13, -8); c.lineTo(7, 12); c.lineTo(-7, 12); c.closePath(); c.fill();
      c.fillStyle = '#4a3020'; ell(c, 0, -6, 12, 3.6);
      c.fillStyle = '#5e3e28'; for (i = 0; i < 10; i++) ell(c, -9 + (i * 5) % 18, -7 + (i % 3), 1.2, 0.8);
    } else if (k === 'teabag') {
      c.fillStyle = '#c8a878'; c.fillRect(-9, -8, 18, 20);
      c.fillStyle = 'rgba(100,60,30,0.35)'; c.fillRect(-9, 4, 18, 8);
      c.strokeStyle = '#e8e0cc'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, -8); c.lineTo(4, -16); c.stroke();
      c.fillStyle = '#f2eee2'; c.fillRect(1, -21, 8, 6);
    } else if (k === 'eggshell') {
      c.fillStyle = '#f2e8d6';
      for (i = 0; i < 6; i++) {
        var ex = -10 + (i % 3) * 10, ey = -4 + Math.floor(i / 3) * 9;
        c.beginPath(); c.moveTo(ex - 4, ey); c.lineTo(ex - 1, ey - 4); c.lineTo(ex + 5, ey - 2); c.lineTo(ex + 3, ey + 4); c.lineTo(ex - 3, ey + 3); c.closePath(); c.fill();
      }
      c.fillStyle = 'rgba(200,170,130,0.45)'; for (i = 0; i < 6; i++) ell(c, -9 + (i % 3) * 10, -3 + Math.floor(i / 3) * 9, 2, 1.2);
    } else if (k === 'leaves') {
      var cols = ['#c8782c', '#a8542a', '#d8a040', '#b06a30'];
      for (i = 0; i < 5; i++) {
        c.save(); c.translate(-8 + (i % 3) * 8, -5 + Math.floor(i / 3) * 9); c.rotate(i * 1.3);
        c.fillStyle = cols[i % 4];
        c.beginPath(); c.moveTo(-8, 0); c.quadraticCurveTo(0, -6, 8, 0); c.quadraticCurveTo(0, 6, -8, 0); c.fill();
        c.strokeStyle = 'rgba(80,40,10,0.4)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(-7, 0); c.lineTo(7, 0); c.stroke();
        c.restore();
      }
    } else if (k === 'twigs') {
      c.strokeStyle = '#6e4a2a'; c.lineWidth = 2.6;
      for (i = 0; i < 4; i++) { var ty = -9 + i * 6; c.beginPath(); c.moveTo(-14, ty + 2); c.lineTo(14, ty - 2); c.stroke(); c.beginPath(); c.moveTo(-2 + i * 3, ty); c.lineTo(3 + i * 3, ty - 5); c.stroke(); }
    } else if (k === 'cardboard') {
      c.fillStyle = '#c49a64';
      c.beginPath(); c.moveTo(-14, -8); c.lineTo(4, -12); c.lineTo(8, 2); c.lineTo(-10, 6); c.closePath(); c.fill();
      c.fillStyle = '#b08856';
      c.beginPath(); c.moveTo(-4, 2); c.lineTo(13, -2); c.lineTo(15, 12); c.lineTo(-2, 14); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(90,60,30,0.4)'; c.lineWidth = 0.8;
      for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-12 + i * 4, -9 + i * 0.5); c.lineTo(-9 + i * 4, 5); c.stroke(); }
    } else if (k === 'paper') {
      for (i = 0; i < 7; i++) {
        c.save(); c.translate(-12 + i * 4, (i % 2) * 3); c.rotate(0.25 * ((i % 3) - 1));
        c.fillStyle = i % 2 ? '#f4f2ea' : '#e8e4d8'; c.fillRect(-1.5, -12, 3, 22);
        c.restore();
      }
    } else if (k === 'cheese') {
      c.fillStyle = '#f2c84a';
      c.beginPath(); c.moveTo(-14, 8); c.lineTo(14, 8); c.lineTo(14, -2); c.lineTo(-14, -10); c.closePath(); c.fill();
      c.fillStyle = '#e0b030'; c.beginPath(); c.moveTo(-14, -10); c.lineTo(14, -2); c.lineTo(14, 2); c.lineTo(-14, -6); c.closePath(); c.fill();
      c.fillStyle = '#d8a428'; ell(c, -4, 3, 2.4, 2); ell(c, 6, 4, 1.8, 1.6); ell(c, 1, -1, 1.4, 1.2);
    } else if (k === 'fishbone') {
      c.strokeStyle = '#e8e4d8'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-12, 0); c.lineTo(10, 0); c.stroke();
      for (i = 0; i < 5; i++) { var bx = -8 + i * 4; c.beginPath(); c.moveTo(bx, -7); c.lineTo(bx + 2, 0); c.lineTo(bx, 7); c.stroke(); }
      c.fillStyle = '#e8e4d8'; c.beginPath(); c.moveTo(10, 0); c.lineTo(16, -5); c.lineTo(16, 5); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(-12, 0); c.lineTo(-17, -6); c.lineTo(-17, 6); c.closePath(); c.fill();
    } else if (k === 'butter') {
      c.fillStyle = '#9ab8d8'; c.fillRect(-15, 4, 30, 6);
      c.fillStyle = '#f6e48a'; c.fillRect(-11, -8, 22, 12);
      c.fillStyle = '#fff2b0'; c.fillRect(-11, -8, 22, 3);
    } else if (k === 'glossy') {
      c.fillStyle = '#e85a8a'; c.fillRect(-12, -14, 24, 28);
      c.fillStyle = '#5ab8e8'; c.fillRect(-9, -10, 18, 10);
      c.fillStyle = '#f8e050'; c.fillRect(-9, 3, 12, 3); c.fillRect(-9, 8, 16, 2);
      c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.moveTo(-12, -14); c.lineTo(-2, -14); c.lineTo(-12, 0); c.closePath(); c.fill();
    } else if (k === 'sticker') {
      c.fillStyle = '#f0a030'; ell(c, 0, 2, 12, 12);
      c.fillStyle = '#fff'; ell(c, 2, -1, 7, 5, -0.2);
      c.fillStyle = '#3a8a3a'; c.fillRect(-2, -3, 8, 1.6); c.fillRect(-1, 0, 6, 1.4);
    } else if (k === 'seedhead') {
      c.strokeStyle = '#5a8a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 16); c.lineTo(0, -2); c.stroke();
      c.fillStyle = '#6aa84a'; ell(c, -6, 12, 6, 2.4, -0.5); ell(c, 6, 10, 6, 2.4, 0.5);
      c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 1;
      for (i = 0; i < 16; i++) { var a = i * TAU / 16; c.beginPath(); c.moveTo(0, -8); c.lineTo(Math.cos(a) * 10, -8 + Math.sin(a) * 10); c.stroke(); }
      c.fillStyle = '#f4f2ea'; for (i = 0; i < 16; i++) { var a2 = i * TAU / 16; ell(c, Math.cos(a2) * 10, -8 + Math.sin(a2) * 10, 1.2, 1.2); }
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }
  GG.drawCompostItem = drawItem;

  /* ------------------------------------------------------------------ */
  var CP = GG.Compost = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _upT: 0, _entry: { y: 0, compost: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null,
    items: ITEMS,
    data: function () {
      var d = GG.Save.data;
      if (!d.compost || typeof d.compost !== 'object') d.compost = {};
      var s = d.compost;
      if (!(s.g >= 0)) s.g = 0;
      if (!(s.b >= 0)) s.b = 0;
      if (!(s.warm >= 0)) s.warm = 0;
      if (!(s.done >= 0)) s.done = 0;
      if (!(s.n >= 0)) s.n = 0;
      if (!(s.t >= 0)) s.t = nowMin();
      if (!Array.isArray(s.caddy)) s.caddy = [];
      return s;
    },
    peek: function () { var s = GG.Save.data.compost; return s && typeof s === 'object' ? s : null; },

    /* ---------- the heap ---------- */
    total: function (D) { return D ? D.g + D.b : 0; },
    /* 'empty', 'green' (too much green), 'brown' (too much brown) or 'good' */
    mix: function (D) {
      if (!D || D.g + D.b <= 0) return 'empty';
      if (D.g <= 0) return 'brown';
      var r = D.b / D.g;
      return r < 2 ? 'green' : (r > 3 ? 'brown' : 'good');
    },
    damp: function (D) { return !!(D && D.wet != null && nowMin() - D.wet < DAMP); },
    airy: function (D) { return !!(D && D.turned != null && nowMin() - D.turned < AIR); },
    working: function (D) { return !!D && this.total(D) >= 6 && this.mix(D) === 'good' && this.damp(D) && this.airy(D); },
    ready: function (D) { return !!D && D.done >= 1 && this.total(D) >= NEED; },
    temp: function (D) { return Math.round(12 + ((D && D.warm) || 0) * 46); },
    /* the heap goes on rotting while she plays: it warms up when it is
       looked after, and cools down when it is not */
    advance: function () {
      var D = this.peek();
      if (!D) return;
      var t = nowMin(), dt = t - (D.t || t);
      D.t = t;
      if (!(dt > 0) || this.total(D) <= 0) { if (this.total(D) <= 0) D.warm = 0; return; }
      if (dt > 3 * DAY) dt = 3 * DAY;
      /* in steps, so a long gap goes the same way as many short ones */
      while (dt > 0) {
        var step = Math.min(dt, 60), w0 = this.working(D), target = w0 ? 1 : 0.15;
        D.warm = target + (D.warm - target) * Math.exp(-step / WARM_T);
        D.done = Math.min(1, D.done + step / DAY * (D.warm >= HOT_AT ? D.warm : D.warm * 0.25));
        dt -= step;
      }
    },
    /* today's caddy: six things, at least one green, one brown and one not
       for the heap, the same all day */
    caddyFor: function (dd) {
      var out = [], pools = [GREENS, GREENS, GREENS, BROWNS, NOS, null], i;
      for (i = 0; i < CADDY; i++) {
        var P = pools[i] || (GG.hash2(dd, 99, 7401) < 0.5 ? GREENS : NOS);
        var k = P[Math.floor(GG.hash2(dd, i, 7402) * P.length)], tries = 0;
        while (out.indexOf(k) >= 0 && tries < 20) { k = P[Math.floor(GG.hash2(dd, i + tries * 31, 7403) * P.length)]; tries++; }
        out.push(k);
      }
      /* a shuffle, so the not-for-the-heap ones are not always last */
      for (i = out.length - 1; i > 0; i--) { var j = Math.floor(GG.hash2(dd, i, 7404) * (i + 1)), t = out[i]; out[i] = out[j]; out[j] = t; }
      return out;
    },
    /* a new caddy each day (what was left in yesterday's goes) */
    fresh: function () {
      var D = this.data();
      if (D.cday !== day()) {
        D.cday = day();
        D.caddy = this.caddyFor(day()).map(function (k) { return { k: k, s: 0 }; });
        D.right = 0; D.wrong = 0; D.paidSort = false;
      }
      return D.caddy;
    },

    /* ---------- where it is ---------- */
    /* v1.72.1: ready to have a spot (see GG.stationStamp) */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(2);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var ice = GG.IceArt && GG.IceArt.spot ? GG.IceArt.spot() : null, st = GG.Stash && GG.Stash.spot ? GG.Stash.spot() : null;
      var key = (ice ? Math.round(ice.x) + ',' + Math.round(ice.y) : '') + '|' + (st ? Math.round(st.x) + ',' + Math.round(st.y) : '');
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(2); return this._spot; }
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
      if (W.BIRDTOWN) add({ x: W.BIRDTOWN.cx, y: W.BIRDTOWN.cy }, 480);
      add(W.DOOR, 300);
      var holes = GG.UnderSnow && GG.UnderSnow.holes ? GG.UnderSnow.holes() : [];
      for (i = 0; i < holes.length; i++) add(holes[i], 220);
      var BS = 80, bins = GG.houseBins(W), NF = GG.houseSolid(W), SPOTS = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1, bed: 1, noticeboard: 1, sign: 1, nestBox: 1, feederPole: 1, birdBath: 1 };
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 360, 1000), found = null, under = null, RB = GG.ringBioKnown(W), bk;
      for (var k = span[0]; k < span[1] && !found; k++) {
        var x = H.x + cand[k][1], y = H.y + cand[k][2];
        if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) continue;
        if (RB && (bk = RB[k]) !== undefined && bk !== 'garden' && bk !== 'meadow' && bk !== 'orchard') continue;
        if (NF.inside(x - 40, x + 40, y - 20, y + 14)) continue;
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
              if (q.x > x - 40 && q.x < x + 40 && q.y > y - 20 && q.y < y + 14) { if (!UNDER[q.type]) { bad = true; break; } un.push(q); continue; }
              if (!LOWOK[q.type] && q.x > x - 54 && q.x < x + 54 && q.y > y - 80 && q.y < y + 90) { bad = true; break; }
            }
          }
        }
        if (bad) continue;
        if (W.isWater(x, y) || W.isWater(x, y + 30) || W.blocked(x, y, 22) || W.blocked(x, y + 30, 12)) continue;
        var E = W.pond, wet = false;
        if (E) { var ex = (x - E.cx) / (E.rx + 160), ey = (y + 30 - E.cy) / (E.ry + 160); if (ex * ex + ey * ey < 1) continue; }
        for (i = 0; i < 12 && !wet; i++) { var a2 = i * TAU / 12; if (W.isWater(x + Math.cos(a2) * 110, y + 30 + Math.sin(a2) * 80)) wet = true; }
        if (wet) continue;
        found = { x: x, y: y }; under = un;
      }
      this._spotProps = W.props; this._spotKey = key;
      this._spot = found || { x: H.x - 520, y: H.y + 300 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(2);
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
      return s && x > s.x - 40 && x < s.x + 40 && y > s.y - 46 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return this.ready(this.peek()) ? ['DIG', 'compost'] : ['HEAP', 'compost']; },
    promptOf: function () {
      var D = this.peek();
      if (this.ready(D)) return 'Tap to dig out your compost';
      if (!D || D.cday !== day()) return 'Tap to sort today\u2019s scraps for the compost heap';
      return 'Tap to look after the compost heap';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      this._upT -= dt;
      if (this._upT <= 0) { this._upT = 2; this.advance(); }
      var D = this.peek();
      if (D && (D.hinted || D.n > 0 || D.cday != null)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('There is a compost bin near the house, with a caddy of kitchen scraps beside it. Go and see what belongs in the heap!', 6000);
    },

    /* ---------- in the world ---------- */
    collect: function (list, cam) {
      var s = this.spot();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 60 || s.x > cam.x + vw + 60 || s.y < cam.y - 10 || s.y > cam.y + vh + 70) return;
      this._entry.y = s.y;
      var U = this._under;
      if (U && U.size) {
        var j = 0;
        for (var i = 0; i < list.length; i++) { var e = list[i]; if (!(e.p && U.has(e.p))) list[j++] = e; }
        list.length = j;
      }
      list.push(this._entry);
    },
    /* the bin, the caddy and the sack of leaves, painted once (twice: with
       the heap low or heaped up) */
    sprite: function (full) {
      var key = full ? 'f' : 'e';
      if (!this._spr) this._spr = {};
      if (this._spr[key]) return this._spr[key];
      var cv = document.createElement('canvas'), S = 3, OX = 40, OY = 48;
      cv.width = 84 * S; cv.height = 62 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 36, 7);
        /* the heap inside, showing over the top */
        c.fillStyle = full ? '#5a3c22' : '#6a4a2a';
        c.beginPath(); c.ellipse(-4, -24 + (full ? -4 : 2), 18, full ? 7 : 4, 0, 0, TAU); c.fill();
        if (full) { c.fillStyle = '#7aa84a'; ell(c, -8, -29, 3, 1.4); c.fillStyle = '#c8782c'; ell(c, 2, -28, 3, 1.2, 0.4); }
        /* the slatted bin */
        for (var i = 0; i < 4; i++) {
          c.fillStyle = i % 2 ? '#a07448' : '#93683e';
          c.fillRect(-24, -26 + i * 6.5, 40, 5.2);
          c.fillStyle = 'rgba(255,235,200,0.25)'; c.fillRect(-24, -26 + i * 6.5, 40, 1);
        }
        c.fillStyle = '#6e4a2c'; c.fillRect(-25, -28, 4, 29); c.fillRect(13, -28, 4, 29);
        c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(5, -26, 11, 26);
        /* the fork leaning on it */
        c.strokeStyle = '#8a6440'; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-28, -2); c.lineTo(-20, -40); c.stroke();
        c.strokeStyle = '#8a9298'; c.lineWidth = 1.2;
        for (var t2 = -1.5; t2 <= 1.5; t2 += 1) { c.beginPath(); c.moveTo(-28 + t2 * 1.6, -2); c.lineTo(-30 + t2 * 1.8, 6); c.stroke(); }
        /* the caddy */
        c.fillStyle = '#4a9a5a'; c.beginPath(); c.moveTo(20, -10); c.lineTo(32, -10); c.lineTo(30, 2); c.lineTo(22, 2); c.closePath(); c.fill();
        c.fillStyle = '#3a7a48'; c.fillRect(20, -11, 12, 2);
        c.strokeStyle = '#3a7a48'; c.lineWidth = 1; c.beginPath(); c.arc(26, -11, 5, Math.PI, TAU); c.stroke();
        /* the sack of dry leaves */
        c.fillStyle = '#c8b088'; c.beginPath(); c.moveTo(-40, 2); c.quadraticCurveTo(-42, -12, -36, -16); c.lineTo(-30, -16); c.quadraticCurveTo(-26, -10, -28, 2); c.closePath(); c.fill();
        c.fillStyle = '#c8782c'; ell(c, -34, -17, 2.6, 1.4); c.fillStyle = '#a8542a'; ell(c, -31, -17, 2, 1.2, 0.5);
      }
      this._spr[key] = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var D = this.peek(), x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y), sp = this.sprite(D && this.total(D) >= 6);
      c.drawImage(sp, x - 40, y - 48, 84, 62);
      var t = (GG.Time && GG.Time.minutes) || 0;
      /* steam off a hot heap */
      if (D && D.warm >= HOT_AT) {
        for (var i = 0; i < 3; i++) {
          var ph = (t * 0.03 + i / 3) % 1;
          c.fillStyle = 'rgba(240,240,235,' + (0.32 * (1 - ph)).toFixed(2) + ')';
          c.beginPath(); c.arc(x - 6 + i * 5 + Math.sin(ph * 6 + i) * 3, y - 32 - ph * 20, 3 + ph * 4, 0, TAU); c.fill();
        }
      }
      /* a twinkle when there is something to do */
      if (!D || D.cday !== day() || this.ready(D)) {
        var g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x + 26, sy = y - 26;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      this.advance();
      this.data();
      this.fresh();
      this.v = { sel: -1, built: '', msg: '' };
      this.open_ = true;
      this.fit();
      this.say(this.status());
      this.render();
      GG.UI.open('screen-compost');
      var body = document.querySelector('#screen-compost .body');
      if (body) body.scrollTop = 0;
    },
    close: function () {
      this.open_ = false; this.v = null;
    },
    say: function (s) { var e = GG.$('cp-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('cp-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), hh = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
      this._dpr = dpr;
    },
    /* what the heap needs next, in a sentence */
    status: function () {
      var D = this.data(), m = this.mix(D), left = D.caddy.filter(function (q) { return !q.s; }).length;
      if (this.ready(D)) return 'The bottom of the heap is dark brown and crumbly, and it smells like a damp wood. Your compost is ready to dig out!';
      if (left) return 'Tap each thing in the caddy, then choose: into the heap, or not for compost?';
      if (D.done >= 1) return 'The heap has rotted down nicely, but there is not quite enough for a barrowful yet. Keep adding scraps and leaves.';
      if (m === 'empty') return 'The heap is empty. Come back tomorrow for more kitchen scraps, or start it off with some dry leaves.';
      if (m === 'green') return 'Too much green: the heap is getting slimy and smelly. Add some dry leaves to balance it.';
      if (m === 'brown') return D.g ? 'Lots of brown and not much green, so it will rot slowly. Tomorrow\u2019s scraps will help.' : 'Only browns so far. It needs some greens too: tomorrow\u2019s kitchen scraps.';
      if (this.total(D) < 6) return 'A good mix, but the heap is still small. Keep adding scraps and leaves each day.';
      if (!this.damp(D)) return 'The mix is right, but the heap is dry. Sprinkle some water on it.';
      if (!this.airy(D)) return 'Damp and well mixed. Now turn it with the fork to let air in.';
      return D.warm >= HOT_AT ? 'The heap is working hard! It is ' + this.temp(D) + '\u00b0C in the middle. Come back later to see how it is doing.' : 'Everything is right. The heap is warming up\u2026';
    },
    pick: function (i) {
      var v = this.v, D = this.data();
      if (!v || !D.caddy[i] || D.caddy[i].s) return;
      v.sel = v.sel === i ? -1 : i;
      if (v.sel >= 0) this.say(ITEMS[D.caddy[i].k].name + ': into the heap, or not for compost?');
      else this.say(this.status());
      this.render();
    },
    /* choose for the picked thing: true = into the heap */
    choose: function (heap) {
      var v = this.v, D = this.data();
      if (!v || v.sel < 0) return;
      var q = D.caddy[v.sel], it = ITEMS[q.k], ok = heap ? it.k !== 'x' : it.k === 'x', msg;
      q.s = ok ? 1 : 2;
      if (ok) D.right = (D.right || 0) + 1; else D.wrong = (D.wrong || 0) + 1;
      if (it.k !== 'x') {
        /* compostable things go in the heap either way: if she said no, it
           is put in for her, with the reason */
        if (it.k === 'g') D.g++; else D.b++;
        msg = ok ? 'Yes! ' + it.name + (it.k === 'g' ? ' is a green: soft and fresh.' : ' is a brown: dry and woody.') + ' In it goes.'
          : 'Actually, ' + it.name.toLowerCase() + ' can go in the heap: it is a ' + (it.k === 'g' ? 'green.' : 'brown.') + ' In it goes.';
      } else msg = (ok ? 'Right, not for compost. ' : 'Not that one! ') + it.why;
      v.sel = -1;
      var left = D.caddy.filter(function (z) { return !z.s; }).length;
      if (!left && !D.paidSort) {
        D.paidSort = true;
        if (!D.wrong) { GG.Save.data.sparkles += PAY_SORT; if (GG.UI.refreshHud) GG.UI.refreshHud(); if (GG.Sfx.coin) GG.Sfx.coin(); msg += ' All six sorted right! \u2726 +' + PAY_SORT; }
        else msg += ' That is today\u2019s caddy done.';
      } else if (GG.Sfx.click) GG.Sfx.click();
      GG.Save.save();
      v.msg = msg;
      this.say(msg);
      this.render();
    },
    leaves: function () {
      var D = this.data();
      if (this.ready(D)) return;
      this.advance();
      D.b += 2;
      GG.Save.save();
      this.say('You add an armful of dry leaves from the sack. ' + this.mixLine());
      this.render();
    },
    water: function () {
      var D = this.data();
      if (this.ready(D)) return;
      this.advance();
      if (this.total(D) <= 0) { this.say('There is nothing in the heap to water yet.'); return; }
      if (this.damp(D)) { this.say('It is damp enough already, like a squeezed-out sponge. Any more and it would go soggy.'); return; }
      D.wet = nowMin();
      GG.Save.save();
      this.say('You sprinkle water over the heap until it is damp, like a squeezed-out sponge.');
      this.render();
    },
    turn: function () {
      var D = this.data();
      if (this.ready(D)) return;
      this.advance();
      if (this.total(D) <= 0) { this.say('There is nothing in the heap to turn yet.'); return; }
      if (this.airy(D)) { this.say('You turned it not long ago. It still has plenty of air in it.'); return; }
      D.turned = nowMin();
      GG.Save.save();
      this.say('You turn the heap with the fork, bringing the outside into the middle and letting air in. ' + (this.working(D) ? 'Now it can warm up.' : this.status()));
      this.render();
    },
    mixLine: function () {
      var m = this.mix(this.data());
      return m === 'good' ? 'The mix is just right.' : m === 'green' ? 'Still too much green.' : m === 'brown' ? 'Now there is more brown than it needs.' : '';
    },
    dig: function () {
      var D = this.data();
      if (!this.ready(D)) return;
      var pay = D.n ? PAY_BATCH : PAY_FIRST;
      D.n++;
      D.g = 0; D.b = 0; D.done = 0; D.warm = 0; D.wet = null; D.turned = null;
      GG.Save.data.sparkles += pay;
      GG.Save.save();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      if (GG.Sfx.coin) GG.Sfx.coin();
      this.v.dug = Date.now();
      this.say('You dig out a barrow of dark, crumbly compost, and a few red wiggler worms wriggle in the top layer. In real life this takes months, but you looked after it well! ' +
        (D.n === 1 ? 'Your first compost! ' : '') + '\u2726 +' + pay);
      this.render();
    },
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var $ = GG.$, self = this, D = this.data();
      var tray = $('cp-caddy');
      if (tray) {
        while (tray.firstChild) tray.removeChild(tray.firstChild);
        D.caddy.forEach(function (q, i) {
          var b = GG.el('button', 'btn' + (v.sel === i ? ' sel' : '') + (q.s === 1 ? ' right' : q.s === 2 ? ' wrong' : ''));
          b.appendChild(self.mini(q.k));
          b.appendChild(GG.el('b', '', ITEMS[q.k].name));
          if (q.s) b.disabled = true;
          b.addEventListener('click', function () { self.pick(i); });
          tray.appendChild(b);
        });
      }
      var acts = $('cp-acts');
      if (acts) {
        while (acts.firstChild) acts.removeChild(acts.firstChild);
        var btn = function (label, cls, fn, off) {
          var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label);
          if (off) b.disabled = true;
          b.addEventListener('click', fn);
          acts.appendChild(b);
        };
        if (v.sel >= 0) {
          btn('Into the heap', 'primary', function () { self.choose(true); });
          btn('Not for compost', '', function () { self.choose(false); });
        } else if (this.ready(D)) btn('Dig out the compost', 'primary', function () { self.dig(); });
        else {
          btn('Add dry leaves', '', function () { self.leaves(); });
          btn('Water it', '', function () { self.water(); }, this.total(D) <= 0);
          btn('Turn it', '', function () { self.turn(); }, this.total(D) <= 0);
        }
      }
      var note = $('cp-note');
      if (note) note.textContent = 'Greens ' + D.g + ' \u00b7 browns ' + D.b + (D.n ? ' \u00b7 compost dug out: ' + D.n : '') + '. A new caddy of scraps comes every day.';
      var fl = $('cp-facts');
      if (fl && !fl.children.length) GG.COMPOST_FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
      this.draw();
    },
    mini: function (k) {
      var cv = document.createElement('canvas'), S = 1.4, dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(44 * dpr); cv.height = Math.round(44 * dpr);
      cv.style.width = '44px'; cv.style.height = '44px';
      var c = cv.getContext('2d');
      if (c) { c.setTransform(S * dpr, 0, 0, S * dpr, 22 * dpr, 22 * dpr); drawItem(c, k); }
      return cv;
    },
    /* the bin from the front with its slats cut away, showing the layers;
       the thermometer and the mix beside it */
    draw: function () {
      var v = this.v, cv = GG.$('cp-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, D = this.data(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, '#d8ecf4'); g.addColorStop(0.5, '#e8f2e2'); g.addColorStop(0.52, '#8ab060'); g.addColorStop(1, '#7a9e52');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      var bx = 150, by = 60, bw = 240, bh = 230, base = by + bh;
      /* the heap: browns and greens in layers, as high as it is full */
      var tot = this.total(D), fill = Math.min(1, tot / 16), top = base - 20 - fill * (bh - 40);
      /* the back of the bin, in shadow */
      for (i = 0; i < 6; i++) {
        c.fillStyle = i % 2 ? '#6a4a2e' : '#5e4028';
        c.fillRect(bx + 8, by + i * (bh / 6), bw - 16, bh / 6 - 3);
        c.fillStyle = '#3a2616'; c.fillRect(bx + 8, by + i * (bh / 6) + bh / 6 - 3, bw - 16, 3);
      }
      if (tot > 0 || v.dug) {
        c.save(); c.beginPath(); c.rect(bx + 8, by, bw - 16, bh); c.clip();
        /* the finished part at the bottom */
        var doneH = this.ready(D) || v.dug ? (v.dug ? 0 : (base - top) * 0.6) : (base - top) * 0.6 * D.done;
        var layers = Math.max(1, tot), lh = (base - top) / layers;
        var seq = [], gi = 0, bi = 0;
        for (i = 0; i < layers; i++) { var wantG = D.g * (i + 1) / layers > gi; if (wantG && gi < D.g) { seq.push('g'); gi++; } else if (bi < D.b) { seq.push('b'); bi++; } else { seq.push('g'); gi++; } }
        for (i = 0; i < seq.length; i++) {
          var ly = base - (i + 1) * lh;
          c.fillStyle = seq[i] === 'g' ? (i % 2 ? '#6a9a3a' : '#7aa84a') : (i % 2 ? '#a8743a' : '#b8844a');
          c.fillRect(bx + 8, ly, bw - 16, lh + 1);
          c.fillStyle = 'rgba(0,0,0,0.12)';
          for (var j = 0; j < 6; j++) c.fillRect(bx + 14 + GG.hash2(i, j, 7411) * (bw - 34), ly + GG.hash2(i, j, 7412) * lh, 5, 2);
        }
        if (tot > 0) {
          c.beginPath(); c.moveTo(bx + 8, top + 6); c.quadraticCurveTo(bx + bw / 2, top - 22, bx + bw - 8, top + 6); c.lineTo(bx + bw - 8, top + 10); c.lineTo(bx + 8, top + 10); c.closePath();
          c.fillStyle = seq.length && seq[seq.length - 1] === 'g' ? '#7aa84a' : '#b8844a'; c.fill();
        }
        if (doneH > 0) {
          var cg = c.createLinearGradient(0, base - doneH - 10, 0, base - doneH);
          cg.addColorStop(0, 'rgba(48,30,18,0)'); cg.addColorStop(1, 'rgba(48,30,18,1)');
          c.fillStyle = cg; c.fillRect(bx + 8, base - doneH - 10, bw - 16, 10);
          c.fillStyle = '#30201a'; c.fillRect(bx + 8, base - doneH, bw - 16, doneH);
          c.fillStyle = 'rgba(90,60,40,0.6)';
          for (i = 0; i < 40; i++) c.fillRect(bx + 12 + GG.hash2(i, 1, 7413) * (bw - 28), base - doneH + GG.hash2(i, 2, 7413) * doneH, 2, 2);
        }
        c.restore();
      }
      if (v.dug) {
        /* the dug-out compost in a barrow, with worms */
        c.fillStyle = '#c84a3a'; c.beginPath(); c.moveTo(410, 240); c.lineTo(560, 240); c.lineTo(540, 290); c.lineTo(430, 290); c.closePath(); c.fill();
        c.fillStyle = '#30201a'; c.beginPath(); c.ellipse(485, 240, 75, 18, 0, Math.PI, TAU); c.fill();
        c.strokeStyle = '#d86a7a'; c.lineWidth = 4; c.lineCap = 'round';
        for (i = 0; i < 3; i++) { var wx = 455 + i * 26, wy = 228 - (i % 2) * 6, ph = Date.now() / 300 + i; c.beginPath(); c.moveTo(wx, wy); c.quadraticCurveTo(wx + 6, wy - 6 + Math.sin(ph) * 3, wx + 12, wy); c.quadraticCurveTo(wx + 18, wy + 6 - Math.sin(ph) * 3, wx + 22, wy); c.stroke(); }
        c.lineCap = 'butt';
        c.fillStyle = '#333'; ell(c, 425, 298, 9, 9);
      }
      /* the front slats, cut away in the middle so the layers show */
      for (i = 0; i < 6; i++) {
        var sy = by + i * (bh / 6);
        c.fillStyle = i % 2 ? '#a07448' : '#93683e';
        c.fillRect(bx, sy, 40, bh / 6 - 4); c.fillRect(bx + bw - 40, sy, 40, bh / 6 - 4);
        c.fillStyle = 'rgba(255,235,200,0.22)'; c.fillRect(bx, sy, 40, 3); c.fillRect(bx + bw - 40, sy, 40, 3);
      }
      c.fillStyle = '#6e4a2c'; c.fillRect(bx - 8, by - 10, 12, bh + 12); c.fillRect(bx + bw - 4, by - 10, 12, bh + 12);
      /* steam when it is hot */
      if (D.warm >= HOT_AT && tot > 0) {
        var tt = Date.now() / 1000;
        for (i = 0; i < 6; i++) {
          var ph2 = (tt * 0.4 + i / 6) % 1;
          c.fillStyle = 'rgba(255,255,255,' + (0.45 * (1 - ph2)).toFixed(2) + ')';
          c.beginPath(); c.arc(bx + 50 + i * 28 + Math.sin(ph2 * 5 + i) * 8, top - 10 - ph2 * 60, 8 + ph2 * 12, 0, TAU); c.fill();
        }
      }
      /* the thermometer */
      var tx = 70, ty = 70, th = 190, tf = Math.max(0.05, D.warm || 0);
      c.fillStyle = '#f4f4f0'; c.beginPath(); c.roundRect ? c.roundRect(tx - 10, ty, 20, th, 10) : c.rect(tx - 10, ty, 20, th); c.fill();
      c.fillStyle = '#d83a2a'; c.fillRect(tx - 5, ty + th - 8 - (th - 20) * tf, 10, (th - 20) * tf + 8);
      ell(c, tx, ty + th + 6, 15, 15);
      c.fillStyle = '#4a4a44'; c.font = 'bold 16px Nunito, sans-serif'; c.textAlign = 'center';
      c.fillText(tot > 0 ? this.temp(D) + '\u00b0C' : '\u2014', tx, ty - 10);
      /* the mix: browns against greens, with the good band */
      var mx = 430, my = 70, mw = 140, mh = 22, r = D.g > 0 ? D.b / D.g : (D.b > 0 ? 9 : 0);
      c.font = 'bold 14px Nunito, sans-serif'; c.fillStyle = '#4a4a44'; c.textAlign = 'left';
      c.fillText('Brown : green', mx, my - 8);
      c.fillStyle = '#e8e2d2'; c.fillRect(mx, my, mw, mh);
      var pos = function (q) { return mx + Math.min(1, q / 5) * mw; };
      c.fillStyle = 'rgba(90,170,70,0.55)'; c.fillRect(pos(2), my, pos(3) - pos(2), mh);
      if (tot > 0) { c.fillStyle = '#3a3a34'; c.fillRect(pos(r) - 2, my - 4, 4, mh + 8); }
      c.font = '12px Nunito, sans-serif'; c.fillStyle = '#5a5a52';
      c.fillText('too green', mx, my + mh + 16); c.textAlign = 'right'; c.fillText('too brown', mx + mw, my + mh + 16);
      /* damp and air */
      c.textAlign = 'left'; c.font = 'bold 14px Nunito, sans-serif';
      c.fillStyle = this.damp(D) ? '#2a7aa8' : '#a87a3a'; c.fillText(this.damp(D) ? '\u25cf Damp' : '\u25cb Dry', mx, my + 74);
      c.fillStyle = this.airy(D) ? '#3a8a3a' : '#8a8a82'; c.fillText(this.airy(D) ? '\u25cf Turned' : '\u25cb Needs turning', mx, my + 98);
      c.fillStyle = '#4a4a44'; c.fillText('Rotted: ' + Math.round((this.ready(D) ? 1 : D.done) * 100) + '%', mx, my + 122);
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-compost"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
