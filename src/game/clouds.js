/* Guin's Garden - v1.63: cloud spotting.

   A picnic blanket lies on the grass not far from the cottage. In the
   daytime she can lie on it and look up: what kind of cloud is in the sky?
   She works it out the way the cloud books do, in two steps: first how high
   it is (high, middle or low), then which of the three clouds at that
   height it is. Nine kinds can be found, and each goes in her cloud book
   with what its name means and what it often tells you about the weather.

   The sky changes three times a day (morning, the middle of the day and the
   afternoon), and when it is raining or snowing in the garden the cloud up
   there is always nimbostratus, the grey layer that the rain or snow falls
   from. Puffy cumulus clouds only come between eight in the morning and
   five in the afternoon, because they grow with the day and fade by evening.

   Every line was checked (December 2026):
   - NOAA JetStream, "Ten Basic Clouds": cirrus, cirrocumulus and
     cirrostratus are high clouds; "Cirrus clouds are always composed of ice
     crystals"; cirrus are "often colored bright yellow or red" before
     sunrise and after sunset; cirrocumulus are "Thin and white", "a patchy
     sheet or layer arranged somewhat-regularly into grains or ripples",
     "without shading", "Predominantly made of ice crystals"; a halo is
     "nearly always produced around the Sun or Moon shining through a layer
     of cirrostratus"; altocumulus, altostratus and nimbostratus are middle
     clouds, "composed primarily of water droplets"; "In Latin, alto means
     'high' yet altostratus and altocumulus clouds are classified as
     mid-level clouds"; altocumulus is "The most common mid-level cloud",
     "White and/or gray patchy, sheet, or layered clouds", its small
     elements "larger than the little finger and smaller than three fingers
     held at arm's length"; altostratus is thin enough "to regularly reveal
     the sun as if seen through ground glass"; nimbostratus is "a dark gray
     cloud layer diffused by falling rain or snow"; cumulus, stratocumulus,
     stratus and cumulonimbus are "low clouds composed of water droplets";
     cumulus "develops on days of clear skies", "appears in the morning,
     grows, and then more or less dissolves again toward evening", has
     "bulging upper parts often resembling a cauliflower", "sunlit parts ...
     mostly brilliant white while their bases are relatively dark and
     horizontal"; stratocumulus "Gray or whitish patchy, sheet, or layered
     clouds that almost always have dark tessellations"; stratus is "A
     generally gray cloud layer with a uniform base which may, if thick
     enough, produce drizzle"; cumulonimbus "extends well into the high
     level of clouds", its top "nearly always flattened in the shape of an
     anvil", and it produces "hail and tornadoes"
   - NOAA SciJinks, "Types of Clouds": clouds are "water droplets or ice
     crystals that float in the sky"; high clouds 16,500-45,000 feet, middle
     6,500-23,000 feet, low less than 6,500 feet; cirrus "delicate, feathery
     clouds", "A change is on its way!"; cirrocumulus "Fair, but cold.";
     cirrostratus "cover the whole sky like a veil", "Rain or snow will
     arrive within 24 hours!"; altocumulus "patchy white or gray layers",
     "Fair."; altostratus "gray or blue-gray", "Be prepared for continuous
     rain or snow!"; nimbostratus "dark, gray clouds that seem to fade into
     falling rain or snow", "Gloomy with continuous rain or snow."; cumulus
     "fluffy, white cotton balls", "Fair."; stratus "thin, white sheets
     covering the whole sky", "Fair, but gloomy.", "Sometimes, in the
     mountains or hills, these clouds appear to be fog"; stratocumulus
     "patchy gray or white clouds" with a "dark honeycomb-like appearance",
     "Fair weather for now, but a storm might be on its way."
   - Met Office, "Cloud names and classifications": "Stratus/strato:
     flat/layered and smooth"; "Cumulus/cumulo: heaped up/puffy, like
     cauliflower"; "Cirrus/cirro: high up/wispy"; "Alto: medium level";
     "Nimbus/Nimbo: rain-bearing cloud"; named by Luke Howard, a London
     pharmacist and amateur meteorologist, in his 1803 book
   - World Meteorological Organization, International Cloud Atlas, "Etymology
     of Latin names of clouds": cirrus "a lock of hair"; cumulus "a heap, a
     pile"; stratus from "sternere, which means to extend, to spread out";
     nimbus "rainy cloud"; altum "height, upper air"

   Saved as Save.data.clouds, which an older save does not have yet:
     { k, n, found: { kind: times }, all, hinted } */
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2;
  var REACH = 62, HINT = 380, PAY_NEW = 3, PAY = 1, ALL_PAY = 5;
  var CW = 600, CH = 380, SUNX = 452, SUNY = 92, WRAP = CW + 320;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1 };

  var HEIGHTS = {
    high: { name: 'High', tip: 'thin and white, made of ice', say: 'a high cloud' },
    middle: { name: 'Middle', tip: 'grey or white patches or a sheet', say: 'a middle cloud' },
    low: { name: 'Low', tip: 'big and close, often grey underneath', say: 'a low cloud' }
  };
  var H_ORDER = ['high', 'middle', 'low'];
  var H_HINT = 'Look at how big the pieces look. High clouds are far away, so their pieces look small and fine, thin and white with no grey shading. Middle clouds have bigger patches or a grey sheet. Low clouds are the closest and biggest, and often grey underneath.';
  var H_WHY = {
    high: 'It is a high cloud: thin, white and fine, far up where it is so cold that clouds are made of ice.',
    middle: 'It is a middle cloud: its patches are bigger than a high cloud’s, and it can be grey.',
    low: 'It is a low cloud: big and close, and grey underneath.'
  };

  var CLOUDS = {
    cirrus: { name: 'Cirrus', h: 'high', tip: 'wisps, like hair',
      look: 'thin white wisps and streaks, high up', clue: 'are there wisps and streaks, little grains, or one thin veil?',
      means: 'Cirrus is Latin for a lock of hair.', weather: 'A change in the weather is on its way.' },
    cirrocumulus: { name: 'Cirrocumulus', h: 'high', tip: 'tiny grains in ripples',
      look: 'tiny white grains or ripples, with no grey shading', clue: 'are there wisps and streaks, little grains, or one thin veil?',
      means: 'Cirro- means high up, and cumulus means a heap: tiny heaps, high up.', weather: 'Fair, but cold.' },
    cirrostratus: { name: 'Cirrostratus', h: 'high', tip: 'a thin veil, a halo',
      look: 'a thin white veil over the whole sky, with a halo round the Sun', clue: 'are there wisps and streaks, little grains, or one thin veil?',
      means: 'Cirro- means high up, and stratus means spread out: a high, spread-out sheet.', weather: 'Rain or snow may be on its way within a day.' },
    altocumulus: { name: 'Altocumulus', h: 'middle', tip: 'puffs in rows',
      look: 'patches of white and grey puffs, in rows and layers', clue: 'are there rows of puffs with blue between, a grey sheet, or a dark layer with rain or snow?',
      means: 'Alto comes from the Latin for height, and cumulus means a heap. Alto sounds like high, but these are middle clouds!', weather: 'Usually fair.' },
    altostratus: { name: 'Altostratus', h: 'middle', tip: 'grey sheet, misty Sun',
      look: 'a grey or blue-grey sheet, with the Sun as if seen through frosted glass', clue: 'are there rows of puffs with blue between, a grey sheet, or a dark layer with rain or snow?',
      means: 'Alto comes from the Latin for height, and stratus means spread out.', weather: 'Rain or snow that goes on and on may be coming.' },
    nimbostratus: { name: 'Nimbostratus', h: 'middle', tip: 'dark, with rain or snow',
      look: 'a dark grey layer that seems to fade into the falling rain or snow', clue: 'are there rows of puffs with blue between, a grey sheet, or a dark layer with rain or snow?',
      means: 'Nimbus is Latin for a rainy cloud, and stratus means spread out.', weather: 'Gloomy, with rain or snow that goes on and on.' },
    cumulus: { name: 'Cumulus', h: 'low', tip: 'separate fluffy heaps',
      look: 'fluffy white heaps like cotton balls, bright on top and darker along their flat bottoms', clue: 'are there separate heaps, lumps joined into a layer, or one flat grey sheet?',
      means: 'Cumulus is Latin for a heap or a pile.', weather: 'Fair.' },
    stratocumulus: { name: 'Stratocumulus', h: 'low', tip: 'lumps in a layer',
      look: 'big grey and white lumps joined in a layer, with darker lines between like a honeycomb', clue: 'are there separate heaps, lumps joined into a layer, or one flat grey sheet?',
      means: 'Strato- means flat and layered, and cumulus means a heap: heaps in a layer.', weather: 'Fair for now, but a storm might be on its way.' },
    stratus: { name: 'Stratus', h: 'low', tip: 'one flat grey sheet',
      look: 'one flat grey sheet over the whole sky, so low it can look like fog on the hills', clue: 'are there separate heaps, lumps joined into a layer, or one flat grey sheet?',
      means: 'Stratus comes from a Latin word that means to spread out.', weather: 'Fair, but gloomy. A thick one can bring drizzle.' }
  };
  var BY_H = { high: ['cirrus', 'cirrocumulus', 'cirrostratus'], middle: ['altocumulus', 'altostratus', 'nimbostratus'], low: ['cumulus', 'stratocumulus', 'stratus'] };
  var KINDS = ['cirrus', 'cirrocumulus', 'cirrostratus', 'altocumulus', 'altostratus', 'nimbostratus', 'cumulus', 'stratocumulus', 'stratus'];
  /* how often each comes when it is dry (out of 13) */
  var WEIGHTS = [['cumulus', 3], ['altocumulus', 2], ['stratocumulus', 2], ['cirrus', 2], ['cirrocumulus', 1], ['cirrostratus', 1], ['altostratus', 1], ['stratus', 1]];

  GG.CLOUDS = CLOUDS;
  GG.CLOUD_FACTS = [
    'Every cloud is made of tiny drops of water or tiny crystals of ice, floating in the sky.',
    'Clouds are sorted by how high they are. Low clouds are less than about 2,000 metres (6,500 feet) up. High clouds are about 5,000 to 14,000 metres (16,500 to 45,000 feet) up, and middle clouds are in between.',
    'Cirrus clouds are always made of ice crystals. Before sunrise and after sunset they are often coloured bright yellow or red.',
    'Cloud names are made of Latin parts. Cirrus means a lock of hair, cumulus means a heap, stratus means spread out, and nimbus means a rainy cloud.',
    'Alto comes from the Latin for height, but altocumulus and altostratus are middle clouds, not high ones.',
    'A thin veil of cirrostratus nearly always makes a ring of light, called a halo, round the Sun or the Moon.',
    'Cumulus clouds grow on clear days. They appear in the morning, grow, and mostly melt away again towards evening.',
    'The tenth main kind of cloud is cumulonimbus, the thunderstorm cloud. It towers up from low to high, its top is flattened like an anvil, and it can bring hail and even tornadoes.',
    'Clouds got their names in 1803 from Luke Howard, a London pharmacist who loved to watch the weather.'
  ];
  GG.CLOUD_LOOK = 'Try it outside: hold your hand out at arm’s length. Each puff of altocumulus looks bigger than your little finger but smaller than three fingers. And never look straight at the Sun, even through clouds: hide it behind your hand first.';

  function hour() { return GG.Time ? GG.Time.minutes / 60 : 12; }
  function slotOf(h) { return h < 11 ? 0 : h < 15 ? 1 : 2; }
  function wetNow() { var T = GG.Time; return T && T.snow ? 'snow' : T && T.rain ? 'rain' : ''; }
  function skyKey() {
    var T = GG.Time, w = wetNow();
    return 'd' + (T ? T.day : 1) + '-' + slotOf(hour()) + (w ? '-' + w : '');
  }
  function pickKind(day, slot, h, wet) {
    if (wet) return 'nimbostratus';
    var r = GG.hash2(day, slot, 9301) * 13, kind = 'cumulus';
    for (var i = 0; i < WEIGHTS.length; i++) { r -= WEIGHTS[i][1]; if (r < 0) { kind = WEIGHTS[i][0]; break; } }
    /* cumulus grows with the day and fades by evening */
    if (kind === 'cumulus' && (h < 8 || h >= 17)) kind = 'altocumulus';
    return kind;
  }

  /* ------------------------------------------------------------------ */
  /* drawing the sky (in a 600 x 380 box)                                */
  /* ------------------------------------------------------------------ */
  var GEN = {};
  function gen(kind, seed) {
    var key = kind + seed;
    if (GEN[key]) return GEN[key];
    var rnd = GG.mulberry32(seed * 7919 + kind.length * 101), L = [], i, j;
    if (kind === 'cirrus') {
      for (i = 0; i < 10; i++) L.push({ x: 160 - 60 + (i % 5) * 120 + rnd() * 70, y: 22 + (i < 5 ? 0 : 110) + rnd() * 100, len: 120 + rnd() * 150, bend: (rnd() - 0.5) * 46, w: 2.6 + rnd() * 2.6, a: 0.65 + rnd() * 0.3, hook: rnd() < 0.7 });
    } else if (kind === 'cirrocumulus') {
      for (i = 0; i < 3; i++) {
        var px = 160 + 20 + i * 190 + rnd() * 30, py = 30 + (i % 2) * 90 + rnd() * 60, rows = 6 + Math.floor(rnd() * 3), cols = 12 + Math.floor(rnd() * 5), ph = rnd() * 6;
        for (var r = 0; r < rows; r++) for (j = 0; j < cols; j++) {
          if (rnd() < 0.16) continue;
          var edge = Math.abs(j - cols / 2) / (cols / 2) + Math.abs(r - rows / 2) / (rows / 2) * 0.6;
          if (edge > 1.25 && rnd() < 0.6) continue;
          L.push({ x: px + j * 10 + r * 3, y: py + r * 8.5 + Math.sin(j * 0.7 + ph) * 3, r: 2.1 + rnd() * 1.8, a: 0.6 + rnd() * 0.35 });
        }
      }
    } else if (kind === 'cirrostratus') {
      for (i = 0; i < 10; i++) L.push({ x: rnd() * WRAP, y: 20 + rnd() * 260, len: 160 + rnd() * 220, bend: (rnd() - 0.5) * 30 });
    } else if (kind === 'altocumulus') {
      for (var f = 0; f < 2; f++) {
        var fx = 160 + (f ? 290 : 0) + rnd() * 40, fy = 40 + f * 100 + rnd() * 40, rw = 3 + Math.floor(rnd() * 2), cl = 7 + Math.floor(rnd() * 2);
        for (r = 0; r < rw; r++) for (j = 0; j < cl; j++) {
          if (rnd() < 0.14) continue;
          var bx = fx + j * 40 + r * 12 + (rnd() - 0.5) * 8, by = fy + r * 28 + j * 2 + (rnd() - 0.5) * 6, parts = [];
          for (var k = 0; k < 3; k++) parts.push([(k - 1) * 9 + (rnd() - 0.5) * 4, (k === 1 ? -5 : 0) + (rnd() - 0.5) * 3, 8 + rnd() * 6]);
          L.push({ x: bx, y: by, parts: parts });
        }
      }
    } else if (kind === 'altostratus') {
      for (i = 0; i < 8; i++) L.push({ x: rnd() * WRAP, y: 20 + rnd() * 270, len: 200 + rnd() * 240 });
    } else if (kind === 'nimbostratus') {
      for (i = 0; i < 14; i++) L.push({ x: rnd() * WRAP, y: 140 + rnd() * 170, rx: 80 + rnd() * 70, ry: 16 + rnd() * 16 });
      var drops = [];
      for (i = 0; i < 150; i++) drops.push({ x: rnd() * (CW + 80) - 40, y: rnd() * (CH + 40), ph: rnd() * TAU, s: 0.7 + rnd() * 0.6 });
      L.drops = drops;
    } else if (kind === 'cumulus') {
      var n = 4;
      for (i = 0; i < n; i++) {
        var hx = (i + rnd() * 0.6) * WRAP / n, base = 172 + rnd() * 80, w = 92 + rnd() * 80, hh = 60 + rnd() * 50, C = [];
        var nb = Math.round(w / 20);
        for (j = 0; j <= nb; j++) {
          var u = j / nb - 0.5, rr = 15 + rnd() * 9;
          C.push([u * w, -rr * 0.55, rr]);
        }
        var nd = 4 + Math.floor(rnd() * 3);
        for (j = 0; j < nd; j++) {
          var t2 = (j + 0.5) / nd - 0.5, r2 = (26 + rnd() * 16) * (1 - Math.abs(t2) * 0.9);
          C.push([t2 * w * 0.75 + (rnd() - 0.5) * 10, -hh * (0.45 + (0.5 - Math.abs(t2)) * 0.6) + rnd() * 8, r2]);
        }
        L.push({ x: hx, base: base, C: C, nb: nb + 1 });
      }
    } else if (kind === 'stratocumulus') {
      for (r = 0; r < 5; r++) {
        var y0 = 22 + r * 66, off = rnd() * 60;
        for (j = 0; j < 9; j++) {
          if (rnd() < 0.08) continue;
          L.push({ x: off + j * 104 + (rnd() - 0.5) * 22, y: y0 + (rnd() - 0.5) * 14, rx: 42 + rnd() * 22, ry: 22 + rnd() * 10, b: rnd(), lx: (rnd() - 0.5) * 50, ly: (rnd() - 0.5) * 10, lr: 0.5 + rnd() * 0.3 });
        }
      }
      var gaps = [];
      for (i = 0; i < 3; i++) gaps.push({ x: rnd() * WRAP, y: 40 + rnd() * 220, rx: 30 + rnd() * 30, ry: 14 + rnd() * 10 });
      L.gaps = gaps;
    } else {
      for (i = 0; i < 6; i++) L.push({ y: 30 + i * 52 + rnd() * 20 });
    }
    GEN[key] = L;
    return L;
  }
  function wrapX(x, t, speed) { return ((x + t * speed) % WRAP + WRAP) % WRAP - 160; }

  function base(c, h) {
    var g = c.createLinearGradient(0, 0, 0, CH);
    if (h < 8) { g.addColorStop(0, '#5b8bd0'); g.addColorStop(1, '#f2d4b6'); }
    else if (h >= 17) { g.addColorStop(0, '#4d7ac4'); g.addColorStop(1, '#f2c493'); }
    else { g.addColorStop(0, '#3f86d8'); g.addColorStop(1, '#a8d4f5'); }
    c.fillStyle = g; c.fillRect(0, 0, CW, CH);
  }
  function sun(c, mode) {
    var g = c.createRadialGradient(SUNX, SUNY, 0, SUNX, SUNY, mode === 'glass' ? 50 : 70);
    if (mode === 'glass') {
      g.addColorStop(0, 'rgba(255,255,248,0.95)'); g.addColorStop(0.25, 'rgba(255,255,245,0.6)'); g.addColorStop(1, 'rgba(255,255,240,0)');
      c.fillStyle = g; c.beginPath(); c.arc(SUNX, SUNY, 50, 0, TAU); c.fill();
      return;
    }
    g.addColorStop(0, 'rgba(255,252,225,0.9)'); g.addColorStop(0.3, 'rgba(255,248,210,0.35)'); g.addColorStop(1, 'rgba(255,248,210,0)');
    c.fillStyle = g; c.beginPath(); c.arc(SUNX, SUNY, 70, 0, TAU); c.fill();
    c.fillStyle = '#fffbe6'; c.beginPath(); c.arc(SUNX, SUNY, 15, 0, TAU); c.fill();
  }
  var TREES = null;
  function trees(c, snowy) {
    if (!TREES) {
      var rnd = GG.mulberry32(4242);
      TREES = [];
      for (var x = -20; x < CW + 30; x += 22 + rnd() * 18) TREES.push([x, CH - 10 - rnd() * 34, 20 + rnd() * 20, rnd() < 0.35]);
    }
    for (var pass = 0; pass < 2; pass++) {
      c.fillStyle = pass ? '#2f5d3c' : '#23472f';
      c.beginPath();
      for (var i = 0; i < TREES.length; i++) {
        var t = TREES[i], tx = t[0] + (pass ? 6 : 0), ty = t[1] + (pass ? 10 : 0), r = t[2] * (pass ? 0.8 : 1);
        if (t[3]) { c.moveTo(tx - r * 0.75, ty + r); c.lineTo(tx, ty - r * 1.4); c.lineTo(tx + r * 0.75, ty + r); }
        else { c.moveTo(tx + r, ty); c.arc(tx, ty, r, 0, TAU); }
      }
      c.fill();
    }
    if (snowy) {
      c.fillStyle = 'rgba(245,248,252,0.85)';
      c.beginPath();
      for (i = 0; i < TREES.length; i++) {
        t = TREES[i];
        if (t[3]) { c.moveTo(t[0] - t[2] * 0.3, t[1] - t[2] * 0.6); c.lineTo(t[0], t[1] - t[2] * 1.4); c.lineTo(t[0] + t[2] * 0.3, t[1] - t[2] * 0.6); }
        else { c.moveTo(t[0] + t[2] * 0.7, t[1] - t[2] * 0.55); c.ellipse(t[0], t[1] - t[2] * 0.55, t[2] * 0.7, t[2] * 0.3, 0, 0, TAU); }
      }
      c.fill();
    }
  }

  /* v1.63.1: the treetops never move, so on the big sky they are painted
     once into a strip of their own, pixel for pixel at the screen's scale,
     and that strip is laid along the bottom each time. (The small pictures
     in the cloud book are drawn the long way.) */
  var BAND = null, BAND_TOP = 262;
  function treesAt(c, snowy) {
    var m = GG.matOf ? GG.matOf(c) : (c.getTransform ? c.getTransform() : null);
    var sc = m && !m.b && !m.c && m.a === m.d && !m.e && !m.f ? m.a : 0;
    if (!(sc >= 1) || typeof document === 'undefined') { trees(c, snowy); return; }
    var top = Math.floor(BAND_TOP * sc), w = Math.ceil(CW * sc), hh = Math.ceil(CH * sc) - top;
    if (!BAND || BAND.sc !== sc || BAND.snowy !== snowy) {
      var cv = document.createElement('canvas');
      cv.width = w; cv.height = hh;
      var b = cv.getContext('2d');
      if (!b) { trees(c, snowy); return; }
      b.setTransform(sc, 0, 0, sc, 0, -top);
      trees(b, snowy);
      BAND = { cv: cv, sc: sc, snowy: snowy, top: top };
    }
    c.save();
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.drawImage(BAND.cv, 0, BAND.top);
    c.restore();
  }

  /* the sky for one kind of cloud; t is seconds, for the drift */
  function drawSky(c, kind, seed, t, h, wet, snowy) {
    var L = gen(kind, seed), i, j, x, s, g;
    /* v1.63.1: stratus and nimbostratus cover the whole sky with a solid
       sheet, so the blue under it is not painted first */
    if (kind !== 'stratus' && kind !== 'nimbostratus') base(c, h);
    if (kind === 'cirrus') {
      sun(c, 'clear');
      c.lineCap = 'round';
      for (i = 0; i < L.length; i++) {
        s = L[i]; x = wrapX(s.x, t, 4);
        var ex = x + s.len, ey = s.y + s.bend * 0.3;
        for (var p = 0; p < 2; p++) {
          c.strokeStyle = p ? 'rgba(255,255,255,' + s.a.toFixed(2) + ')' : 'rgba(255,255,255,0.13)';
          c.lineWidth = p ? s.w : s.w * 4;
          c.beginPath(); c.moveTo(x, s.y); c.quadraticCurveTo(x + s.len / 2, s.y + s.bend, ex, ey);
          if (s.hook) c.quadraticCurveTo(ex + 20, ey - 4, ex + 13, ey - 17);
          c.stroke();
        }
        c.strokeStyle = 'rgba(255,255,255,' + (s.a * 0.45).toFixed(2) + ')'; c.lineWidth = 1;
        c.beginPath();
        for (j = -2; j <= 2; j++) {
          if (!j) continue;
          var oy = j * 3.4, x0 = x + s.len * (0.12 + Math.abs(j) * 0.06), x1 = x + s.len * (0.86 - Math.abs(j) * 0.08);
          c.moveTo(x0, s.y + s.bend * 0.18 + oy); c.quadraticCurveTo((x0 + x1) / 2, s.y + s.bend * 0.85 + oy, x1, s.y + s.bend * 0.42 + oy);
        }
        c.stroke();
      }
    } else if (kind === 'cirrocumulus') {
      sun(c, 'clear');
      c.fillStyle = 'rgba(255,255,255,0.16)';
      for (i = 0; i < L.length; i += 4) { s = L[i]; c.beginPath(); c.arc(wrapX(s.x, t, 4), s.y, 7, 0, TAU); c.fill(); }
      for (i = 0; i < L.length; i++) {
        s = L[i];
        c.fillStyle = 'rgba(255,255,255,' + s.a.toFixed(2) + ')';
        c.beginPath(); c.arc(wrapX(s.x, t, 4), s.y, s.r, 0, TAU); c.fill();
      }
    } else if (kind === 'cirrostratus') {
      sun(c, 'clear');
      g = c.createLinearGradient(0, 0, CW, CH);
      g.addColorStop(0, 'rgba(244,247,252,0.62)'); g.addColorStop(1, 'rgba(244,247,252,0.34)');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      c.strokeStyle = 'rgba(255,255,255,0.13)'; c.lineWidth = 12; c.lineCap = 'round';
      c.beginPath();
      for (i = 0; i < L.length; i++) { s = L[i]; x = wrapX(s.x, t, 3); c.moveTo(x, s.y); c.quadraticCurveTo(x + s.len / 2, s.y + s.bend, x + s.len, s.y); }
      c.stroke();
      /* the halo: a faint ring, a little reddish on its inside edge */
      c.lineWidth = 11; c.strokeStyle = 'rgba(255,255,255,0.34)';
      c.beginPath(); c.arc(SUNX, SUNY, 112, 0, TAU); c.stroke();
      c.lineWidth = 3; c.strokeStyle = 'rgba(255,186,140,0.3)';
      c.beginPath(); c.arc(SUNX, SUNY, 105, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,253,240,0.9)'; c.beginPath(); c.arc(SUNX, SUNY, 13, 0, TAU); c.fill();
    } else if (kind === 'altocumulus') {
      sun(c, 'clear');
      for (var pass = 0; pass < 3; pass++) {
        c.fillStyle = pass === 0 ? 'rgba(160,172,190,0.95)' : pass === 1 ? 'rgba(248,250,253,0.97)' : 'rgba(255,255,255,0.9)';
        c.beginPath();
        for (i = 0; i < L.length; i++) {
          s = L[i]; x = wrapX(s.x, t, 7);
          for (j = 0; j < 3; j++) {
            var q = s.parts[j], qx = x + q[0], qy = s.y + q[1], qr = q[2];
            if (pass === 0) { c.moveTo(qx + qr, qy + 3); c.arc(qx, qy + 3, qr, 0, TAU); }
            else if (pass === 1) { c.moveTo(qx - 1 + qr * 0.88, qy - 1.5); c.arc(qx - 1, qy - 1.5, qr * 0.88, 0, TAU); }
            else if (j === 1) { c.moveTo(qx - 3 + qr * 0.4, qy - 4); c.arc(qx - 3, qy - 4, qr * 0.4, 0, TAU); }
          }
        }
        c.fill();
      }
    } else if (kind === 'altostratus') {
      g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, 'rgba(146,158,178,0.95)'); g.addColorStop(1, 'rgba(176,186,201,0.92)');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      c.strokeStyle = 'rgba(90,100,120,0.07)'; c.lineWidth = 30; c.lineCap = 'round';
      c.beginPath();
      for (i = 0; i < L.length; i++) { s = L[i]; x = wrapX(s.x, t, 6); c.moveTo(x, s.y); c.lineTo(x + s.len, s.y + 10); }
      c.stroke();
      sun(c, 'glass');
    } else if (kind === 'nimbostratus') {
      g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, '#596069'); g.addColorStop(1, '#7d848e');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(66,71,80,0.3)';
      c.beginPath();
      for (i = 0; i < L.length; i++) { s = L[i]; x = wrapX(s.x, t, 12); c.moveTo(x + s.rx, s.y); c.ellipse(x, s.y, s.rx, s.ry, 0, 0, TAU); }
      c.fill();
    } else if (kind === 'cumulus') {
      sun(c, 'clear');
      for (i = 0; i < L.length; i++) {
        s = L[i]; x = wrapX(s.x, t, 10);
        c.save();
        c.beginPath(); c.rect(x - 200, 0, 400, s.base); c.clip();
        for (pass = 0; pass < 3; pass++) {
          c.fillStyle = pass === 0 ? '#aab6c6' : pass === 1 ? '#f4f7fb' : '#ffffff';
          c.beginPath();
          for (j = 0; j < s.C.length; j++) {
            var cc = s.C[j], cx = x + cc[0], cy = s.base + cc[1], cr = cc[2];
            if (pass === 0) { c.moveTo(cx + cr, cy); c.arc(cx, cy, cr, 0, TAU); }
            else if (pass === 1) { c.moveTo(cx - 2 + cr * 0.84, cy - cr * 0.3); c.arc(cx - 2, cy - cr * 0.3, cr * 0.84, 0, TAU); }
            else { c.moveTo(cx - cr * 0.2 + cr * 0.55, cy - cr * 0.42); c.arc(cx - cr * 0.2, cy - cr * 0.42, cr * 0.55, 0, TAU); }
          }
          c.fill();
        }
        /* the flat, darker bottom */
        c.beginPath(); c.rect(x - 200, s.base - 13, 400, 13); c.clip();
        var bg = c.createLinearGradient(0, s.base - 13, 0, s.base);
        bg.addColorStop(0, 'rgba(176,188,204,0)'); bg.addColorStop(1, 'rgba(150,164,184,0.95)');
        c.fillStyle = bg;
        c.beginPath();
        for (j = 0; j < s.nb; j++) { cc = s.C[j]; c.moveTo(x + cc[0] + cc[2], s.base + cc[1]); c.arc(x + cc[0], s.base + cc[1], cc[2], 0, TAU); }
        c.fill();
        c.restore();
      }
    } else if (kind === 'stratocumulus') {
      /* a few blue gaps, the dark seams, then the lumps */
      c.fillStyle = '#7f8896';
      c.beginPath(); c.rect(0, 0, CW, CH);
      for (i = 0; i < L.gaps.length; i++) { s = L.gaps[i]; x = wrapX(s.x, t, 10); c.moveTo(x + s.rx, s.y); c.ellipse(x, s.y, s.rx, s.ry, 0, 0, TAU); }
      c.fill('evenodd');
      for (pass = 0; pass < 2; pass++) {
        for (i = 0; i < L.length; i++) {
          s = L[i]; x = wrapX(s.x, t, 10);
          var lit = 196 + Math.round(s.b * 30);
          c.fillStyle = pass ? 'rgba(236,239,244,0.85)' : 'rgb(' + (lit - 12) + ',' + (lit - 6) + ',' + lit + ')';
          c.beginPath();
          if (pass) c.ellipse(x - 6, s.y - s.ry * 0.3, s.rx * 0.62, s.ry * 0.5, 0, 0, TAU);
          else {
            c.ellipse(x, s.y, s.rx, s.ry, 0, 0, TAU);
            c.moveTo(x + s.lx + s.rx * s.lr, s.y + s.ly); c.ellipse(x + s.lx, s.y + s.ly, s.rx * s.lr, s.ry * 0.95, 0, 0, TAU);
          }
          c.fill();
        }
      }
    } else {
      g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, '#a6acb5'); g.addColorStop(1, '#b9bec5');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      c.strokeStyle = 'rgba(255,255,255,0.05)'; c.lineWidth = 20;
      c.beginPath();
      for (i = 0; i < L.length; i++) { c.moveTo(0, L[i].y); c.lineTo(CW, L[i].y + 6); }
      c.stroke();
    }
    treesAt(c, snowy);
    if (kind === 'stratus') {
      g = c.createLinearGradient(0, 270, 0, CH);
      g.addColorStop(0, 'rgba(214,218,224,0)'); g.addColorStop(1, 'rgba(214,218,224,0.55)');
      c.fillStyle = g; c.fillRect(0, 270, CW, CH - 270);
    }
    if (kind === 'nimbostratus') {
      var D = L.drops, n = D.length;
      if (wet === 'snow') {
        c.fillStyle = 'rgba(255,255,255,0.88)';
        c.beginPath();
        for (i = 0; i < n; i++) {
          s = D[i];
          var sy = (s.y + t * 45 * s.s) % (CH + 40) - 20, sx = s.x + Math.sin(t * 1.3 + s.ph) * 7, sr = 1.4 + s.s * 1.4;
          c.moveTo(sx + sr, sy); c.arc(sx, sy, sr, 0, TAU);
        }
        c.fill();
      } else {
        c.strokeStyle = 'rgba(205,215,230,0.5)'; c.lineWidth = 1.3;
        c.beginPath();
        for (i = 0; i < n; i++) {
          s = D[i];
          var ry = (s.y + t * 420 * s.s) % (CH + 40) - 20, rx = s.x + ry * 0.12;
          c.moveTo(rx, ry); c.lineTo(rx + 2, ry + 14);
        }
        c.stroke();
      }
    }
  }
  GG.drawCloudSky = drawSky;

  /* v1.63.1: the blanket's corners, its red squares and its stripes, from
     its middle, worked out once rather than on every frame */
  var SHAPE = null;
  function blanketShape(W2, H2) {
    if (SHAPE) return SHAPE;
    var ax = -W2, ay = -H2 + 2, bx = W2, by = -H2, cx = W2 - 2, cy = H2, dx = -W2 + 1, dy = H2 + 1;
    function px(u, v) { return ax + (bx - ax) * u + (dx - ax) * v + (ax - bx + cx - dx) * u * v; }
    function py(u, v) { return ay + (by - ay) * u + (dy - ay) * v + (ay - by + cy - dy) * u * v; }
    var NU = 8, NV = 4, sq = [], st = [], i, j;
    for (i = 0; i < NU; i++) for (j = 0; j < NV; j++) {
      if ((i + j) % 2) continue;
      sq.push(px(i / NU, j / NV), py(i / NU, j / NV), px((i + 1) / NU, j / NV), py((i + 1) / NU, j / NV),
        px((i + 1) / NU, (j + 1) / NV), py((i + 1) / NU, (j + 1) / NV), px(i / NU, (j + 1) / NV), py(i / NU, (j + 1) / NV));
    }
    for (i = 1; i < NU; i += 2) st.push(px((i + 0.5) / NU, 0), py((i + 0.5) / NU, 0), px((i + 0.5) / NU, 1), py((i + 0.5) / NU, 1));
    SHAPE = { q: [ax, ay, bx, by, cx, cy, dx, dy], sq: sq, st: st };
    return SHAPE;
  }

  /* ------------------------------------------------------------------ */
  var CL = GG.Clouds = {
    v: null, open_: false, _hintT: 0, _entry: { y: 0, clouds: true }, _bound: false, _spot: undefined, _spotProps: null, _raf: 0,

    data: function () {
      var d = GG.Save.data;
      if (!d.clouds || typeof d.clouds !== 'object') d.clouds = {};
      var s = d.clouds;
      if (!(s.n >= 0)) s.n = 0;
      if (!s.found || typeof s.found !== 'object') s.found = {};
      return s;
    },
    peek: function () { var s = GG.Save.data.clouds; return s && typeof s === 'object' ? s : null; },
    kinds: function () { return KINDS.slice(); },
    skyKey: skyKey,
    pickKind: pickKind,
    current: function () {
      var T = GG.Time, h = hour();
      return pickKind(T ? T.day : 1, slotOf(h), h, wetNow());
    },
    doneNow: function () {
      var D = this.peek();
      if (!D || !D.k) return false;
      /* v1.63.1: the sky's name is only made again when it could change */
      var T = GG.Time, w = wetNow(), sl = slotOf(hour()), day = T ? T.day : 1, m = this._keyMemo;
      if (!m || m.day !== day || m.sl !== sl || m.w !== w) m = this._keyMemo = { day: day, sl: sl, w: w, k: skyKey() };
      return D.k === m.k;
    },
    dark: function () { return !!(GG.Time && GG.Time.isDark()); },

    /* ---------- where it is ---------- */
    /* an open, flat bit of lawn or meadow near the cottage, with nothing
       growing on it and none of the other things to do close by */
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props) return null;
      if (this._spotProps === W.props && this._spot !== undefined) return this._spot;
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i, others = [];
      var add = function (o, r) { if (o) others.push([o.x, o.y, r]); };
      add(GG.SnowDepth && GG.SnowDepth.where ? GG.SnowDepth.where() : null, 320);
      add(GG.Shadow && GG.Shadow.where ? GG.Shadow.where() : null, 320);
      add(GG.SeedTower && GG.SeedTower.where ? GG.SeedTower.where() : null, 320);
      add(GG.WinterPlans && GG.WinterPlans.where ? GG.WinterPlans.where() : null, 320);
      add(GG.TrailCam && GG.TrailCam.where ? GG.TrailCam.where() : null, 320);
      var holes = GG.UnderSnow && GG.UnderSnow.holes ? GG.UnderSnow.holes() : [];
      for (i = 0; i < holes.length; i++) add(holes[i], 220);
      var BS = 80, bins = GG.houseBins(W), NF = GG.houseSolid(W), SPOTS = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1 };
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 360, 1100), found = null, RB = GG.ringBioKnown(W), bk;
      for (var k = span[0]; k < span[1] && !found; k++) {
        var x = H.x + cand[k][1], y = H.y + cand[k][2];
        if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) continue;
        if (RB && (bk = RB[k]) !== undefined && bk !== 'garden' && bk !== 'meadow') continue;
        /* every test is made, and a spot fits only if it passes them all;
           the cheapest go first */
        /* something that is not grass or flowers plainly on the blanket */
        if (NF.inside(x - 66, x + 66, y - 36, y + 38)) continue;
        var bad = false;
        for (i = 0; i < others.length && !bad; i++) {
          var ox = others[i][0] - x, oy = others[i][1] - y;
          if (ox * ox + oy * oy < others[i][2] * others[i][2]) bad = true;
        }
        for (i = 0; i < S.length && !bad; i++) {
          var sl = S[i];
          if (x > sl.cx - sl.mw / 2 - 70 && x < sl.cx + sl.mw / 2 + 70 && y > sl.by - sl.mh - 120 && y < sl.by + 70) bad = true;
        }
        if (bad) continue;
        var b = GG.ringBiome(W, k);
        if (b !== 'garden' && b !== 'meadow') continue;
        var gx0 = Math.floor((x - 140) / BS), gx1 = Math.floor((x + 140) / BS), gy0 = Math.floor((y - 140) / BS), gy1 = Math.floor((y + 140) / BS);
        for (var gx = gx0; gx <= gx1 && !bad; gx++) {
          for (var gy = gy0; gy <= gy1 && !bad; gy++) {
            var near = bins.get((gx + 512) * 4096 + (gy + 512));
            if (!near) continue;
            for (i = 0; i < near.length; i++) {
              var q = near[i];
              if (SPOTS[q.type] && (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y) < 140 * 140) { bad = true; break; }
              /* on the blanket, only grass and flowers, which it lies over */
              if (q.x > x - 66 && q.x < x + 66 && q.y > y - 36 && q.y < y + 38) { if (!UNDER[q.type]) { bad = true; break; } continue; }
              /* and nothing tall just in front of it, to hide it */
              if (!LOWOK[q.type] && q.x > x - 80 && q.x < x + 80 && q.y > y - 44 && q.y < y + 120) { bad = true; break; }
            }
          }
        }
        if (bad) continue;
        if (W.isWater(x, y) || W.isWater(x - 50, y) || W.isWater(x + 50, y) || W.isWater(x, y + 40)) continue;
        if (W.blocked(x, y, 24) || W.blocked(x - 44, y, 14) || W.blocked(x + 44, y, 14) || W.blocked(x, y + 40, 14)) continue;
        found = { x: x, y: y };
      }
      this._spotProps = W.props;
      this._spot = found || { x: H.x - 520, y: H.y + 460 };
      this._fallback = !found;
      /* the grass and flowers the blanket lies over, which are not drawn */
      var sp = this._spot, under = this._under = new Set();
      for (gx = Math.floor((sp.x - 66) / BS); gx <= Math.floor((sp.x + 66) / BS); gx++) {
        for (gy = Math.floor((sp.y - 36) / BS); gy <= Math.floor((sp.y + 38) / BS); gy++) {
          var ub = bins.get((gx + 512) * 4096 + (gy + 512));
          if (!ub) continue;
          for (i = 0; i < ub.length; i++) {
            var u = ub[i];
            if (UNDER[u.type] && u.x > sp.x - 66 && u.x < sp.x + 66 && u.y > sp.y - 36 && u.y < sp.y + 38) under.add(u);
          }
        }
      }
      return this._spot;
    },
    near: function (P) {
      var s = this.spot();
      if (!s) return null;
      var dx = (P.x - s.x) * 0.8, dy = (P.y - (s.y + 8)) * 1.2;
      return dx * dx + dy * dy < REACH * REACH ? s : null;
    },
    at: function (x, y) {
      var s = this.spot();
      return s && x > s.x - 56 && x < s.x + 56 && y > s.y - 30 && y < s.y + 28 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 34 }; },
    labelOf: function () { return ['LOOK', 'up']; },
    promptOf: function () { return 'Tap to lie on the blanket and spot the clouds'; },
    act: function () {
      GG.Input.clearTarget();
      if (this.dark()) {
        GG.UI.toast('It is too dark to see the clouds now. Lie here in the daytime. At night, the telescope is the way to look at the sky.', 5000);
        return;
      }
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      var D = this.peek();
      if (D && (D.hinted || D.n > 0)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      if (this.dark()) return;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Someone has spread a picnic blanket on the grass. Lie on it and look up: what kind of clouds are in the sky?', 6000);
    },

    /* ---------- in the world ---------- */
    collect: function (list, cam) {
      var s = this.spot();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 80 || s.x > cam.x + vw + 80 || s.y < cam.y - 70 || s.y > cam.y + vh + 50) return;
      this._entry.y = s.y - 26;
      var U = this._under;
      if (U && U.size) {
        var j = 0;
        for (var i = 0; i < list.length; i++) { var e = list[i]; if (!(e.p && U.has(e.p))) list[j++] = e; }
        list.length = j;
      }
      list.push(this._entry);
    },
    /* a red-and-white checked picnic blanket, and a little cloud over it
       when there is a new sky to spot */
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y), W2 = 52, H2 = 24;
      c.fillStyle = 'rgba(30,40,20,0.18)';
      c.beginPath(); c.moveTo(x - W2 + 4, y - H2 + 5); c.lineTo(x + W2 + 6, y - H2 + 3); c.lineTo(x + W2 + 3, y + H2 + 5); c.lineTo(x - W2 + 1, y + H2 + 6); c.closePath(); c.fill();
      /* the cloth, very slightly askew (its squares worked out once) */
      var B = blanketShape(W2, H2), Q = B.q, i4;
      c.fillStyle = '#f6efe2';
      c.beginPath(); c.moveTo(x + Q[0], y + Q[1]); c.lineTo(x + Q[2], y + Q[3]); c.lineTo(x + Q[4], y + Q[5]); c.lineTo(x + Q[6], y + Q[7]); c.closePath(); c.fill();
      var S = B.sq;
      c.fillStyle = 'rgba(214,58,52,0.82)';
      c.beginPath();
      for (i4 = 0; i4 < S.length; i4 += 8) {
        c.moveTo(x + S[i4], y + S[i4 + 1]); c.lineTo(x + S[i4 + 2], y + S[i4 + 3]); c.lineTo(x + S[i4 + 4], y + S[i4 + 5]); c.lineTo(x + S[i4 + 6], y + S[i4 + 7]); c.closePath();
      }
      c.fill();
      var T4 = B.st;
      c.strokeStyle = 'rgba(214,58,52,0.35)'; c.lineWidth = 1;
      c.beginPath();
      for (i4 = 0; i4 < T4.length; i4 += 4) { c.moveTo(x + T4[i4], y + T4[i4 + 1]); c.lineTo(x + T4[i4 + 2], y + T4[i4 + 3]); }
      c.stroke();
      c.strokeStyle = '#b8362f'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(x + Q[0], y + Q[1]); c.lineTo(x + Q[2], y + Q[3]); c.lineTo(x + Q[4], y + Q[5]); c.lineTo(x + Q[6], y + Q[7]); c.closePath(); c.stroke();
      /* a cushion at the top, to lie back on */
      c.fillStyle = '#f2d36b';
      GG.roundRect(c, x - 20, y - H2 - 2, 40, 13, 6); c.fill();
      c.strokeStyle = 'rgba(150,110,30,0.6)'; c.lineWidth = 1.2; c.stroke();
      if (!this.dark() && !this.doneNow()) {
        var t = (GG.Time && GG.Time.minutes || 0), bob = Math.sin(t * 0.6) * 3, ux = x, uy = y - H2 - 26 + bob;
        c.fillStyle = 'rgba(70,90,120,0.25)';
        c.beginPath(); c.ellipse(ux + 1, uy + 9, 13, 3, 0, 0, TAU); c.fill();
        c.fillStyle = '#ffffff';
        c.beginPath();
        c.moveTo(ux - 12, uy + 5); c.arc(ux - 7, uy + 2, 6, Math.PI * 0.7, Math.PI * 1.6);
        c.arc(ux + 1, uy - 2, 8, Math.PI * 1.1, Math.PI * 1.95);
        c.arc(ux + 8, uy + 2, 6, Math.PI * 1.4, Math.PI * 0.35);
        c.closePath(); c.fill();
        c.strokeStyle = 'rgba(90,120,170,0.7)'; c.lineWidth = 1.3; c.stroke();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      var T = GG.Time, h = hour(), k = skyKey(), wet = wetNow(), kind = this.current(), D = this.data();
      this.v = { k: k, kind: kind, h: h, wet: wet, snowy: !!(GG.Snow && GG.Snow.cover && GG.Snow.cover() > 0.25), seed: ((T ? T.day : 1) * 3 + slotOf(h)) % 997 + 1, stage: 'h', tries: 0, firstTry: true, built: '', t0: Date.now() };
      this.open_ = true;
      this.fit();
      if (D.k === k) {
        this.v.stage = 'seen';
        this.say('You have already spotted this sky: it is ' + CLOUDS[kind].name + ', ' + CLOUDS[kind].look + '. The clouds change as the day goes on, so lie here again later.');
      } else {
        var lie = wet === 'rain' ? 'You lie back on the blanket and look up. Raindrops land on your face!'
          : wet === 'snow' ? 'You lie back on the blanket and look up. Snowflakes land on your face!'
          : 'You lie back on the blanket and look up at the sky.';
        this.say(lie + ' What kind of cloud is up there? First: how high is it?');
      }
      this.render();
      GG.UI.open('screen-cloud');
      var body = document.querySelector('#screen-cloud .body');
      if (body) body.scrollTop = 0;
      this.animate();
    },
    close: function () {
      this.open_ = false; this.v = null;
      if (this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; }
    },
    animate: function () {
      var self = this;
      if (this._raf || typeof requestAnimationFrame !== 'function') return;
      /* v1.63.1: the clouds drift slowly, so the sky is painted again
         about thirty times a second, not on every screen refresh */
      var last = 0;
      var step = function (now) {
        self._raf = 0;
        if (!self.open_ || !self.v) return;
        var pn = GG.$('screen-cloud');
        if (pn && pn.classList.contains('hidden')) { self.close(); return; }
        if (!(now - last < 30)) { last = now; self.draw(); }
        self._raf = requestAnimationFrame(step);
      };
      this._raf = requestAnimationFrame(step);
    },
    say: function (s) { var e = GG.$('cl-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('cl-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), hh = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
      this._dpr = dpr;
    },
    pickH: function (hgt) {
      var v = this.v;
      if (!v || v.stage !== 'h' || !HEIGHTS[hgt]) return;
      var truth = CLOUDS[v.kind].h;
      if (hgt !== truth && v.tries < 1) {
        v.tries++; v.firstTry = false;
        if (GG.Sfx.nope) GG.Sfx.nope(); else if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. ' + H_HINT);
        this.render();
        return;
      }
      if (hgt !== truth) v.firstTry = false;
      v.tries = 0;
      v.stage = 'k';
      if (GG.Sfx.click) GG.Sfx.click();
      this.say((hgt === truth ? 'Yes! ' : '') + H_WHY[truth] + ' Now, which of the three ' + truth + ' clouds is it: ' + CLOUDS[v.kind].clue);
      this.render();
    },
    pickK: function (kind) {
      var v = this.v;
      if (!v || v.stage !== 'k' || !CLOUDS[kind]) return;
      var right = kind === v.kind;
      if (!right && v.tries < 1) {
        v.tries++; v.firstTry = false;
        if (GG.Sfx.nope) GG.Sfx.nope(); else if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. Look again at the sky: ' + CLOUDS[v.kind].clue);
        this.render();
        return;
      }
      this.finish(right);
    },
    finish: function (right) {
      var v = this.v, D = this.data(), C = CLOUDS[v.kind], pay = 0, fresh = !D.found[v.kind], all = '';
      v.stage = 'done';
      if (D.k !== v.k) {
        D.k = v.k; D.n++;
        D.found[v.kind] = (D.found[v.kind] || 0) + 1;
        pay = fresh ? PAY_NEW : PAY;
        var got = 0;
        KINDS.forEach(function (k) { if (D.found[k]) got++; });
        if (got === KINDS.length && !D.all) { D.all = true; pay += ALL_PAY; all = ' That is all nine kinds in your cloud book. You are a real cloud spotter!'; }
        GG.Save.data.sparkles += pay;
        if (GG.Sfx.coin) GG.Sfx.coin();
      }
      GG.Save.save();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      this.say((right ? 'Yes! It is ' : 'It is ') + C.name + ': ' + C.look + '. ' + C.means + ' What it often means: ' + C.weather +
        (fresh ? ' A new page in your cloud book!' : '') + all + (pay ? ' \u2726 +' + pay : ''));
      this.render();
    },

    /* ---------- the page ---------- */
    mini: function (kind, w, h) {
      var cv = document.createElement('canvas'), dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      cv.style.width = w + 'px'; cv.style.height = h + 'px';
      var c = cv.getContext('2d');
      if (!c) return cv;
      c.setTransform(dpr * w / CW, 0, 0, dpr * h / CH, 0, 0);
      drawSky(c, kind, 17, 0, 12, kind === 'nimbostratus' ? 'rain' : '', false);
      return cv;
    },
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var $ = GG.$, self = this, D = this.peek() || this.data();
      var acts = $('cl-acts');
      if (acts) {
        var on = v.stage === 'h' || v.stage === 'k';
        acts.classList.toggle('hidden', !on);
        var want = on ? v.stage + (v.stage === 'k' ? CLOUDS[v.kind].h : '') : '';
        if (want !== v.built) {
          v.built = want;
          while (acts.firstChild) acts.removeChild(acts.firstChild);
          acts.className = on && v.stage === 'k' ? 'kinds' : '';
          if (v.stage === 'h') H_ORDER.forEach(function (hg) {
            var b = GG.el('button', 'btn');
            b.appendChild(GG.el('b', '', HEIGHTS[hg].name));
            b.appendChild(GG.el('small', '', HEIGHTS[hg].tip));
            b.addEventListener('click', function () { self.pickH(hg); });
            acts.appendChild(b);
          });
          else if (v.stage === 'k') BY_H[CLOUDS[v.kind].h].forEach(function (k) {
            var b = GG.el('button', 'btn');
            b.appendChild(self.mini(k, 96, 61));
            b.appendChild(GG.el('b', '', CLOUDS[k].name));
            b.appendChild(GG.el('small', '', CLOUDS[k].tip));
            b.addEventListener('click', function () { self.pickK(k); });
            acts.appendChild(b);
          });
        }
      }
      var got = 0;
      KINDS.forEach(function (k) { if (D.found && D.found[k]) got++; });
      var note = $('cl-note');
      if (note) note.textContent = D.n ? 'Skies spotted: ' + D.n + '. Kinds of cloud found: ' + got + ' of 9.' : '';
      var book = $('cl-book');
      if (book && book.getAttribute('data-got') !== String(got) + ':' + (D.n || 0)) {
        book.setAttribute('data-got', String(got) + ':' + (D.n || 0));
        while (book.firstChild) book.removeChild(book.firstChild);
        H_ORDER.forEach(function (hg) {
          var row = GG.el('div', 'cl-row');
          row.appendChild(GG.el('div', 'cl-rowh', HEIGHTS[hg].name + ' clouds'));
          var cards = GG.el('div', 'cl-cards');
          BY_H[hg].forEach(function (k) {
            var has = !!(D.found && D.found[k]), card = GG.el('div', 'cl-card' + (has ? ' got' : ''));
            if (has) card.appendChild(self.mini(k, 88, 56));
            else card.appendChild(GG.el('div', 'cl-blank', '?'));
            card.appendChild(GG.el('b', '', CLOUDS[k].name));
            card.appendChild(GG.el('small', '', has ? CLOUDS[k].tip : 'not spotted yet'));
            cards.appendChild(card);
          });
          row.appendChild(cards);
          book.appendChild(row);
        });
      }
      var lk = $('cl-look');
      if (lk && !lk.textContent) lk.textContent = GG.CLOUD_LOOK;
      var fl = $('cl-facts');
      if (fl && !fl.children.length) GG.CLOUD_FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
      this.draw();
    },
    draw: function () {
      var v = this.v, cv = GG.$('cl-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var t = (Date.now() - v.t0) / 1000;
      drawSky(c, v.kind, v.seed, t, v.h, v.wet, v.snowy);
      if (v.stage === 'done' || v.stage === 'seen') {
        var lab = CLOUDS[v.kind].name;
        c.font = '900 16px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        var tw = c.measureText(lab).width + 24;
        c.fillStyle = 'rgba(30,40,60,0.8)'; GG.roundRect(c, CW / 2 - tw / 2, 14, tw, 28, 12); c.fill();
        c.fillStyle = '#fff'; c.fillText(lab, CW / 2, 28.5);
        c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-cloud"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
