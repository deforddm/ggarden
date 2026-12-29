/* Guin's Garden - v1.405: Needle ice, hair ice, ice spike or frost flower?

   An ice shapes board, four surprising shapes that ice can grow into: on
   the left of the card, a picture of something about one of them: needle
   ice (columns of ice that grow from water in the ground, on nights when
   the soil is above freezing but the air is below, as water rises through
   the soil and freezes at the top; they lift a thin crust of frozen soil
   on top of them; called shimobashira, frost pillars, in Japan, and
   Kammeis, comb ice, in German), hair ice (fine, silky strands of ice on
   damp old wood from broadleaf trees, also called ice wool or frost
   beard; each strand about 0.02 mm thick and up to 20 cm long; Alfred
   Wegener wrote about it in 1918, and in 2015 scientists found that a
   fungus in the wood is the key to it), ice spikes (often like an icicle
   upside down; they grow in small containers such as bird baths and pets'
   water bowls, and in freezers from trays of distilled water, as water is
   pushed up through a hole in the frozen surface and freezes round the
   hole's edge; in 1963 someone saw spikes 1.5 m high all over Lake Erie)
   or frost flowers (thin layers of ice pushed out of the stems of plants
   such as frostweed in autumn or early winter, curling like petals; the
   ribbon kinds are also called rabbit ice; they melt in sunlight, so they
   are seen early in the morning or in the shade); on the right, four
   little windows, where the card's one lights up in gold and comes to
   life: columns of ice grow up out of the ground and lift the soil on top
   of them, fine hairs of ice grow out of a damp log, a spike of ice grows
   up out of a frozen bird bath, and ribbons of ice curl out of a plant's
   stem. Each day three cards come up, one at a time, out of twelve, and
   she says which it is. The weather and ice boards have frost, snow
   crystals, glaciers and floating ice, but none on these odd shapes.
   Checked (December 2026):
   - Wikipedia, Needle ice: a needle-shaped column of ice formed by
     groundwater; it forms when the soil is above 0 C and the air at the
     surface is below 0 C, as liquid water underground rises to the surface
     by capillary action, usually at night; the needles are typically a few
     centimetres long, the largest recorded 10 cm; they may lift or push
     away small soil particles, and lift a detached, frozen soil crust
     riding on top; called shimobashira (frost pillars) in Japanese and
     Kammeis (comb ice) in German.
   - Wikipedia, Hair ice: ice that forms on dead wood in the shape of fine,
     silky hair, also called ice wool or frost beard; on moist, rotting wood
     from broadleaf trees, not on bark, when it is slightly under 0 C and
     the air is humid; the hairs are about 0.02 mm across and up to 20 cm
     long, and can keep their shape for hours and sometimes days; Alfred
     Wegener described it in 1918; in 2015 German and Swiss scientists
     identified the fungus Exidiopsis effusa as key to its forming.
   - Wikipedia, Ice spike: an ice formation, often in the shape of an
     inverted icicle; spikes tend to form in containers such as bird baths
     and pet drinking bowls, rather than in large lakes or ponds, and on
     ice cubes in freezers, using distilled water in plastic trays, as
     impurities make them less likely; in the Bally-Dorsey model the
     surface freezes over except for a small hole, often triangular, the
     freezing water below pushes the rest up through it, its edge freezes
     while its middle stays liquid, and layer on layer an upward-growing
     tube of ice forms; natural spikes are usually measured in centimetres
     or inches, but a 1963 account from Lake Erie describes spouts 1.5 m
     high, like telephone poles standing all over the lake.
   - Wikipedia, Frost flower: thin layers of ice extruded from long-stemmed
     plants in autumn or early winter, curling into petal-like shapes;
     plants include white crownbeard, Verbesina virginica, commonly called
     frostweed, and dittany; ice ribbons, rabbit frost or rabbit ice come
     from linear cracks in plant stems; the sap in the stem expands as it
     freezes, making long, thin cracks along the stem, and water drawn
     through them freezes on meeting the air, pushing the thin layers
     further out; they need a freeze when the ground is not already frozen;
     they are very delicate, break when touched, and usually melt or
     sublime in sunlight, so they are seen in the early morning or in
     shade.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.iceshapes = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(42,58,78,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10005;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ndl', name: 'Needle ice', short: 'Needle ice', secret: 'Pillars in the soil' },
    { id: 'hai', name: 'Hair ice', short: 'Hair ice', secret: 'Fine hair on wood' },
    { id: 'spk', name: 'Ice spike', short: 'Ice spike', secret: 'An upside-down icicle' },
    { id: 'frf', name: 'Frost flower', short: 'Frost flower', secret: 'Ribbons on stems' }
  ];
  var CARDS = [
    { id: 'japan', k: 'ndl', name: 'A Japanese name', ask: 'In Japan it is called shimobashira, which means frost pillars.',
      says: 'Needle ice! In German it is called Kammeis, which means comb ice.' },
    { id: 'warmsoil', k: 'ndl', name: 'Warm soil, cold air', ask: 'It grows on nights when the soil is just above freezing but the air over it is below freezing.',
      says: 'Needle ice! Water rises up through the soil and freezes at the top.' },
    { id: 'lifted', k: 'ndl', name: 'Lifting the soil', ask: 'As its columns grow out of the ground, they lift a thin crust of frozen soil on top of them.',
      says: 'Needle ice! Its columns are usually a few centimetres long.' },
    { id: 'seen1918', k: 'hai', name: 'Seen in 1918', ask: 'In 1918 Alfred Wegener, the scientist who said the continents move, wrote about it growing on wet wood.',
      says: 'Hair ice! It grows on damp old wood from trees with broad leaves.' },
    { id: 'fungus', k: 'hai', name: 'A fungus helps', ask: 'In 2015 scientists found that a fungus living in the wood is the key to how it grows.',
      says: 'Hair ice! The fungus is called Exidiopsis effusa.' },
    { id: 'thin', k: 'hai', name: '0.02 mm thick', ask: 'Each of its fine white strands is only about 0.02 mm thick, but can be up to 20 cm long.',
      says: 'Hair ice! It can keep its shape for hours, and sometimes days.' },
    { id: 'birdbath', k: 'spk', name: 'In a bird bath', ask: 'It often grows in small containers outside, like bird baths and pets\u2019 water bowls.',
      says: 'Ice spike! It is shaped like an icicle turned upside down.' },
    { id: 'trays', k: 'spk', name: 'Ice cube trays', ask: 'It can grow in a freezer, from an ice cube tray of very pure, distilled water.',
      says: 'Ice spike! In ordinary water, it is less likely to grow.' },
    { id: 'lakeerie', k: 'spk', name: 'Lake Erie, 1963', ask: 'A man at Lake Erie in 1963 said they stood all over the lake, 1.5 metres high, like telephone poles.',
      says: 'Ice spike! Most are only a few centimetres high.' },
    { id: 'frostweed', k: 'frf', name: 'Frostweed', ask: 'It often grows on a plant called frostweed, or white crownbeard, on cold autumn nights.',
      says: 'Frost flower! Its ice curls out from the stem like petals.' },
    { id: 'rabbit', k: 'frf', name: 'Rabbit ice', ask: 'The kinds that come out in long ribbons are also called rabbit ice or rabbit frost.',
      says: 'Frost flower! The ribbons grow out of long cracks in the stem.' },
    { id: 'morning', k: 'frf', name: 'Early in the morning', ask: 'It melts away in sunlight, so the best time to see it is early in the morning, or in the shade.',
      says: 'Frost flower! It is so delicate that it breaks if you touch it.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'shimoq', q: 'What does shimobashira, the Japanese name for needle ice, mean?',
      opts: ['Frost pillars', 'Snow flowers', 'Ice hair'], right: 0,
      why: 'Shimobashira means frost pillars. In German, needle ice is called Kammeis, comb ice.' },
    { id: 'soilq', q: 'When does needle ice grow?',
      opts: ['When the soil is above freezing but the air is below', 'When the soil and the air are both warm', 'Only under deep snow'], right: 0,
      why: 'Needle ice grows when the soil is above freezing but the air over it is below, so water rises up through the soil and freezes at the top.' },
    { id: 'fungusq', q: 'What helps hair ice to grow?',
      opts: ['A fungus in the wood', 'Spiders', 'Strong wind'], right: 0,
      why: 'In 2015 scientists found that a fungus in the wood, Exidiopsis effusa, is the key to how hair ice grows.' },
    { id: 'namesq', q: 'What are two other names for hair ice?',
      opts: ['Ice wool and frost beard', 'Frost pillars and comb ice', 'Rabbit ice and ice ribbons'], right: 0,
      why: 'Hair ice is also called ice wool or frost beard.' },
    { id: 'waterq', q: 'Which water are ice spikes most likely to grow from in a freezer?',
      opts: ['Distilled water', 'Salty sea water', 'Muddy water'], right: 0,
      why: 'Ice spikes grow best from very pure, distilled water. Other things in the water make them less likely.' },
    { id: 'holeq', q: 'How does an ice spike grow?',
      opts: ['Water is pushed up through a hole in the ice and freezes round its edge', 'It drips down from a roof', 'Wind piles snow into a point'], right: 0,
      why: 'As the water below freezes, it pushes water up through a small hole in the ice, which freezes round its edge into a tube that grows upwards.' },
    { id: 'plantq', q: 'Which plant often has frost flowers on it?',
      opts: ['Frostweed', 'Sunflower', 'Water lily'], right: 0,
      why: 'Frost flowers often grow on frostweed, which is also called white crownbeard.' },
    { id: 'whenq', q: 'When are frost flowers easiest to see?',
      opts: ['Early in the morning', 'At noon, in the sun', 'On warm summer evenings'], right: 0,
      why: 'Frost flowers melt away in sunlight, so they are easiest to see early in the morning or in the shade.' }
  ];
  GG.ICESHAPES_FACTS = [
    'Needle ice is a column of ice that grows from water in the ground.',
    'Needle ice usually grows at night.',
    'The longest needle ice ever measured was 10 centimetres long.',
    'Hair ice grows on damp old wood from trees with broad leaves, but not on their bark.',
    'Hair ice grows when it is just below freezing and the air is damp.',
    'Hair ice can keep its shape for hours, and sometimes for days.',
    'An ice spike is often shaped like an icicle turned upside down.',
    'The hole an ice spike grows out of is often a triangle.',
    'Ice spikes usually grow in small containers, rather than in big lakes or ponds.',
    'Frost flowers grow in autumn or early winter, on cold nights before the ground is frozen.',
    'When the sap in a plant\u2019s stem freezes, it splits the stem, and water pushed out through the cracks freezes into thin, curling layers: a frost flower.',
    'Frost flowers are very delicate and break if they are touched.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var ICE = '#e8f6ff', ICEL = '#ffffff', ICED = '#a8d4ee', ICEB = '#7ab8dc', SOIL = '#6a4a32', SOILD = '#4a3222', SOILL = '#8a6a4a', WOOD = '#7a5a3a', WOODD = '#5a3e26', WOODL = '#a07a52', STEM = '#7a6a4a', NIGHT = '#1e2a4a';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  function poly(c, pts) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); }
  /* columns of needle ice standing on the ground at y, from x0 to x1, h tall, with a crust of soil lifted on top */
  function needles(c, x0, x1, y, h, crust) {
    if (h > 0.5) {
      var n = Math.max(3, Math.round((x1 - x0) / 4));
      for (var i = 0; i < n; i++) {
        var x = x0 + (i + 0.5) * (x1 - x0) / n, hh = h * (0.9 + 0.1 * Math.sin(i * 2.3));
        c.fillStyle = i % 2 ? ICE : ICED; c.fillRect(x - 1.4, y - hh, 2.8, hh);
        c.fillStyle = 'rgba(255,255,255,0.8)'; c.fillRect(x - 1.2, y - hh, 0.9, hh);
      }
    }
    if (crust) {
      c.fillStyle = SOIL; poly(c, [[x0 - 3, y - h], [x0 + 2, y - h - 5], [x1 - 4, y - h - 6], [x1 + 3, y - h - 1], [x1, y - h + 2], [x0, y - h + 2]]); c.fill();
      c.fillStyle = SOILL; ell(c, x0 + (x1 - x0) * 0.3, y - h - 6, 3.5, 2.6); ell(c, x0 + (x1 - x0) * 0.72, y - h - 7, 2.6, 2);
    }
  }
  /* a log lying on the ground, its round end on the left at (x,y), w long and r round */
  function log(c, x, y, w, r) {
    c.fillStyle = WOODD; c.fillRect(x, y - r, w, r * 2); ell(c, x + w, y, r * 0.45, r);
    c.fillStyle = WOOD; c.fillRect(x, y - r, w, r * 1.2);
    nib(c, 'rgba(60,40,24,0.5)', 1.4); for (var i = 0; i < 4; i++) sline(c, x + 6 + i * w / 4, y - r * 0.6 + (i % 2) * r * 0.5, x + w / 4 + i * w / 4, y - r * 0.5 + (i % 2) * r * 0.5);
    c.fillStyle = WOODL; ell(c, x, y, r * 0.45, r);
    nib(c, 'rgba(90,62,38,0.7)', 1); c.beginPath(); c.ellipse(x, y, r * 0.3, r * 0.66, 0, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(x, y, r * 0.14, r * 0.32, 0, 0, TAU); c.stroke();
  }
  /* a tuft of fine, wavy hairs of ice growing up out of (x,y), L long, leaning by a */
  function hairs(c, x, y, L, n, a, ph) {
    if (L <= 0.5) return;
    c.lineCap = 'round';
    for (var i = 0; i < n; i++) {
      var f = n > 1 ? i / (n - 1) - 0.5 : 0, an = -Math.PI / 2 + (a || 0) + f * 1.1, ex = x + Math.cos(an) * L, ey = y + Math.sin(an) * L;
      var mx = x + Math.cos(an) * L * 0.5 + Math.sin(i * 1.7 + (ph || 0)) * L * 0.12, my = y + Math.sin(an) * L * 0.5;
      c.strokeStyle = i % 3 ? 'rgba(255,255,255,0.95)' : 'rgba(220,238,250,0.95)'; c.lineWidth = 0.9;
      c.beginPath(); c.moveTo(x + f * 3, y); c.quadraticCurveTo(mx, my, ex, ey); c.stroke();
    }
  }
  /* a bird bath, its bowl's rim at (x,y), s across */
  function birdbath(c, x, y, s) {
    var k = s / 100;
    c.fillStyle = '#a8a49a'; c.fillRect(x - 9 * k, y + 8 * k, 18 * k, 70 * k); ell(c, x, y + 80 * k, 26 * k, 7 * k);
    c.fillStyle = '#c8c4ba'; poly(c, [[x - 50 * k, y], [x + 50 * k, y], [x + 36 * k, y + 16 * k], [x - 36 * k, y + 16 * k]]); c.fill();
    c.fillStyle = '#d8d4ca'; ell(c, x, y, 50 * k, 9 * k);
    c.fillStyle = ICED; ell(c, x, y + 1 * k, 44 * k, 6.5 * k);
    c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, x - 14 * k, y, 14 * k, 2.4 * k);
  }
  /* a spike of ice growing up from (x,y), h tall and w wide at its foot */
  function spike(c, x, y, h, w, lean) {
    if (h <= 0.3) return;
    var tx = x + (lean || 0) * h;
    c.fillStyle = ICED; poly(c, [[x - w / 2, y], [tx - w * 0.12, y - h], [tx + w * 0.12, y - h], [x + w / 2, y]]); c.fill();
    c.fillStyle = ICEL; poly(c, [[x - w / 2, y], [tx - w * 0.12, y - h], [tx, y - h], [x - w * 0.1, y]]); c.fill();
    c.fillStyle = ICEB; ell(c, tx, y - h, w * 0.13, w * 0.06);
  }
  /* a plant stem standing at (x,y), h tall, with a few dry leaves */
  function stem(c, x, y, h) {
    nib(c, STEM, 3); sline(c, x, y, x + 2, y - h);
    nib(c, '#8a7a56', 2); sline(c, x + 1, y - h * 0.5, x + 12, y - h * 0.62); sline(c, x + 1.5, y - h * 0.72, x - 10, y - h * 0.84);
    c.fillStyle = '#9a8a62'; ell(c, x + 14, y - h * 0.63, 5, 2.2, -0.4); ell(c, x - 12, y - h * 0.85, 5, 2.2, 0.4);
    c.fillStyle = '#b8a070'; circ(c, x + 2, y - h - 2, 3);
  }
  /* a curl of ice coming out from a stem at (x,y), L long, to the side s (1 or -1), its curl from 0 to 1 */
  function ribbon(c, x, y, L, s, up) {
    if (L <= 0.5) return;
    var u = up || 0;
    c.fillStyle = 'rgba(255,255,255,0.95)';
    c.beginPath(); c.moveTo(x, y - 3);
    c.bezierCurveTo(x + s * L * 0.4, y - 4 - u * L * 0.6, x + s * L * 1.05, y - L * 0.35 - u * L * 0.3, x + s * L * 0.85, y - L * 0.05);
    c.bezierCurveTo(x + s * L * 0.7, y + L * 0.12, x + s * L * 0.3, y + 2, x, y + 3);
    c.closePath(); c.fill();
    nib(c, 'rgba(160,200,230,0.8)', 0.8); c.beginPath(); c.moveTo(x + s * 2, y); c.bezierCurveTo(x + s * L * 0.35, y - 1 - u * L * 0.4, x + s * L * 0.8, y - L * 0.25, x + s * L * 0.75, y - L * 0.05); c.stroke();
  }
  /* a little bird sitting, facing right, s long */
  function bird(c, x, y, s) {
    var k = s / 30;
    c.fillStyle = '#6a5040'; poly(c, [[x - 12 * k, y - 2 * k], [x - 20 * k, y + 4 * k], [x - 10 * k, y + 4 * k]]); c.fill();
    c.fillStyle = '#7a5a44'; ell(c, x - 2 * k, y - 4 * k, 12 * k, 8 * k);
    c.fillStyle = '#e07040'; ell(c, x + 3 * k, y - 2 * k, 6 * k, 5.5 * k);
    c.fillStyle = '#7a5a44'; circ(c, x + 8 * k, y - 11 * k, 6 * k);
    c.fillStyle = '#e07040'; circ(c, x + 10 * k, y - 8 * k, 3.4 * k);
    c.fillStyle = '#2a2018'; circ(c, x + 10 * k, y - 12 * k, 1.3 * k);
    c.fillStyle = '#d8a040'; poly(c, [[x + 13.5 * k, y - 12 * k], [x + 18 * k, y - 10.5 * k], [x + 13.5 * k, y - 9.5 * k]]); c.fill();
    nib(c, '#5a4030', 1.2 * k); sline(c, x - 2 * k, y + 3 * k, x - 3 * k, y + 8 * k); sline(c, x + 2 * k, y + 3 * k, x + 2 * k, y + 8 * k);
  }
  /* a rabbit sitting, facing left, s tall */
  function rabbit(c, x, y, s) {
    var k = s / 60, B = '#a89078', D = '#8a7460';
    c.fillStyle = B; ell(c, x, y - 16 * k, 18 * k, 16 * k); ell(c, x + 14 * k, y - 6 * k, 10 * k, 7 * k);
    c.fillStyle = '#f4f0e8'; circ(c, x + 18 * k, y - 18 * k, 5 * k);
    c.fillStyle = B; circ(c, x - 14 * k, y - 32 * k, 11 * k);
    c.fillStyle = D; ell(c, x - 12 * k, y - 50 * k, 4 * k, 13 * k, 0.15); ell(c, x - 4 * k, y - 49 * k, 4 * k, 13 * k, 0.4);
    c.fillStyle = '#e8b0b0'; ell(c, x - 12 * k, y - 50 * k, 1.8 * k, 9 * k, 0.15);
    c.fillStyle = '#2a2018'; circ(c, x - 19 * k, y - 34 * k, 1.8 * k);
    c.fillStyle = '#d88a8a'; circ(c, x - 24.5 * k, y - 30 * k, 1.4 * k);
    c.fillStyle = D; ell(c, x - 10 * k, y - 2 * k, 7 * k, 3 * k);
  }
  function stars(c, n, x0, y0, w, h) {
    c.fillStyle = 'rgba(255,255,240,0.85)';
    for (var i = 0; i < n; i++) circ(c, x0 + ((i * 53) % w), y0 + ((i * 37) % h), i % 3 ? 1 : 1.6);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function frostGround(c, y) { c.fillStyle = SOIL; c.fillRect(18, y, 184, 302 - y); c.fillStyle = 'rgba(255,255,255,0.18)'; for (var i = 0; i < 9; i++) ell(c, 26 + i * 21, y + 8 + (i % 3) * 14, 6, 2); }
  function thermometer(c, x, y, h, level, col) {
    c.fillStyle = '#ffffff'; c.fillRect(x - 5, y - h, 10, h); circ(c, x, y + 4, 8);
    c.fillStyle = col; circ(c, x, y + 4, 5.5); c.fillRect(x - 2.2, y - h * level, 4.4, h * level + 4);
    nib(c, 'rgba(60,70,90,0.5)', 1); for (var i = 1; i < 6; i++) sline(c, x + 2.5, y - h * i / 6, x + 5, y - h * i / 6);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'japan') {
      backdrop(c, 18, 54, 184, 248, '#c8dcec', '#eef2f4');
      frostGround(c, 226);
      needles(c, 30, 190, 226, 30, true);
      box(c, 'shimobashira', 110, 96, 136);
      tag(c, 'a Japanese name', 110, 282);
    } else if (id === 'warmsoil') {
      backdrop(c, 18, 54, 184, 150, '#1a2444', '#34446a');
      stars(c, 18, 24, 60, 170, 70);
      c.fillStyle = '#f4f0d8'; circ(c, 170, 78, 10); c.fillStyle = '#26345a'; circ(c, 175, 75, 9);
      c.fillStyle = '#7a5434'; c.fillRect(18, 204, 184, 98); c.fillStyle = 'rgba(255,170,90,0.18)'; c.fillRect(18, 220, 184, 82);
      needles(c, 22, 198, 204, 12, false);
      /* one thermometer in the cold air and one in the warmer soil */
      thermometer(c, 62, 186, 70, 0.22, '#4a8ad8');
      thermometer(c, 152, 252, 34, 0.62, '#e0503a');
      tag(c, 'warm soil, cold air', 110, 282);
    } else if (id === 'lifted') {
      backdrop(c, 18, 54, 184, 248, '#b8d0e4', '#dce8f0');
      frostGround(c, 236);
      /* close up: tall columns, with a crust of soil and little stones riding on top */
      needles(c, 36, 184, 236, 64, true);
      c.fillStyle = '#9a8a7a'; ell(c, 70, 162, 7, 5); ell(c, 140, 160, 6, 4.5); c.fillStyle = '#b8aa98'; ell(c, 68, 160, 3, 2);
      tag(c, 'lifting the soil', 110, 282);
    } else if (id === 'seen1918') {
      backdrop(c, 18, 54, 184, 248, '#9ab0b4', '#c8d4cc');
      c.fillStyle = '#6a7a5a'; c.fillRect(18, 236, 184, 66);
      c.fillStyle = '#5a6a4a'; c.fillRect(40, 90, 14, 150); c.fillRect(168, 70, 12, 170);
      log(c, 40, 222, 128, 20);
      hairs(c, 70, 204, 26, 9, -0.2, 0); hairs(c, 110, 203, 32, 11, 0.1, 1); hairs(c, 146, 205, 22, 8, 0.3, 2);
      box(c, '1918', 110, 92, 70);
      tag(c, 'seen in 1918', 110, 282);
    } else if (id === 'fungus') {
      backdrop(c, 18, 54, 184, 248, '#8a9ca0', '#b8c4be');
      /* a magnifying glass over the wood: thin threads of fungus inside it, and ice hairs coming out */
      c.fillStyle = WOOD; c.fillRect(18, 180, 184, 122);
      c.save(); c.beginPath(); c.arc(104, 190, 64, 0, TAU); c.clip();
      c.fillStyle = WOODL; c.fillRect(18, 120, 184, 160); c.fillStyle = '#c8b090'; c.fillRect(18, 168, 184, 112);
      nib(c, 'rgba(250,246,236,0.9)', 1.2); for (var i = 0; i < 12; i++) { c.beginPath(); c.moveTo(50 + i * 9, 250); c.quadraticCurveTo(46 + i * 10, 214, 60 + i * 8, 180); c.stroke(); }
      hairs(c, 104, 168, 44, 15, 0, 0.5);
      c.restore();
      nib(c, '#3a4a5a', 7); c.beginPath(); c.arc(104, 190, 64, 0, TAU); c.stroke();
      nib(c, '#5a3e26', 12); sline(c, 150, 236, 186, 272);
      tag(c, 'a fungus helps', 110, 282);
    } else if (id === 'thin') {
      backdrop(c, 18, 54, 184, 248, '#4a5a6a', '#6a7a86');
      /* very close: a few long, very thin strands */
      c.fillStyle = WOOD; c.fillRect(18, 250, 184, 52);
      c.lineCap = 'round';
      for (var j = 0; j < 9; j++) { c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(40 + j * 18, 250); c.bezierCurveTo(36 + j * 18, 200, 60 + j * 16, 160, 48 + j * 17, 120 - (j % 3) * 10); c.stroke(); }
      box(c, '0.02 mm', 110, 84, 96);
      tag(c, '0.02 mm thick', 110, 282);
    } else if (id === 'birdbath') {
      backdrop(c, 18, 54, 184, 248, '#c8dcec', '#e8eef2');
      c.fillStyle = '#d8e4ea'; c.fillRect(18, 262, 184, 40);
      birdbath(c, 110, 184, 150);
      spike(c, 122, 186, 58, 12, 0.05);
      bird(c, 56, 178, 34);
      tag(c, 'in a bird bath', 110, 282);
    } else if (id === 'trays') {
      backdrop(c, 18, 54, 184, 248, '#a8d0e8', '#d8ecf6');
      /* an ice cube tray, and a spike growing up out of one cube */
      c.fillStyle = '#d87898'; poly(c, [[34, 200], [150, 200], [186, 248], [56, 248]]); c.fill();
      c.fillStyle = '#f0a0bc'; poly(c, [[34, 196], [150, 196], [186, 244], [56, 244]]); c.fill();
      for (var r = 0; r < 2; r++) for (var q = 0; q < 4; q++) {
        var x0 = 44 + q * 28 + r * 10, y0 = 202 + r * 20;
        c.fillStyle = '#c86a8a'; poly(c, [[x0, y0], [x0 + 22, y0], [x0 + 26, y0 + 15], [x0 + 3, y0 + 15]]); c.fill();
        c.fillStyle = '#f4fbff'; poly(c, [[x0 + 2, y0 + 2], [x0 + 21, y0 + 2], [x0 + 24, y0 + 14], [x0 + 4, y0 + 14]]); c.fill();
        c.fillStyle = 'rgba(160,210,240,0.8)'; poly(c, [[x0 + 12, y0 + 8], [x0 + 23, y0 + 8], [x0 + 24, y0 + 14], [x0 + 13, y0 + 14]]); c.fill(); }
      spike(c, 106, 214, 92, 10, 0.06);
      tag(c, 'ice cube trays', 110, 282);
    } else if (id === 'lakeerie') {
      backdrop(c, 18, 54, 184, 248, '#a8c4dc', '#e4ecf2');
      c.fillStyle = '#8aa0b0'; poly(c, [[18, 160], [70, 150], [130, 156], [202, 148], [202, 166], [18, 168]]); c.fill();
      c.fillStyle = '#dceaf4'; c.fillRect(18, 166, 184, 136);
      [[40, 190, 46], [78, 176, 30], [118, 200, 54], [150, 180, 34], [182, 196, 44], [100, 172, 20], [60, 230, 60], [164, 240, 62], [30, 170, 22]].forEach(function (p) { spike(c, p[0], p[1], p[2], p[2] * 0.14, 0); });
      walkerT(c, 100, 254, 22);
      box(c, '1963', 110, 84, 70);
      tag(c, 'Lake Erie, 1963', 110, 282);
    } else if (id === 'frostweed') {
      backdrop(c, 18, 54, 184, 248, '#b8c8d8', '#e8ecf0');
      c.fillStyle = '#8a7a5a'; c.fillRect(18, 254, 184, 48); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(18, 254, 184, 6);
      [[58, 254, 150], [116, 254, 176], [166, 254, 134]].forEach(function (p, i) { stem(c, p[0], p[1], p[2]); ribbon(c, p[0], p[1] - 10, 26 + i * 4, 1, 0.6); ribbon(c, p[0], p[1] - 18, 22, -1, 0.8); });
      tag(c, 'frostweed', 110, 282);
    } else if (id === 'rabbit') {
      backdrop(c, 18, 54, 184, 248, '#c4d0dc', '#eceff2');
      c.fillStyle = '#9a8a6a'; c.fillRect(18, 254, 184, 48);
      stem(c, 70, 254, 160);
      ribbon(c, 70, 246, 40, 1, 0.3); ribbon(c, 70, 232, 34, 1, 0.9); ribbon(c, 70, 240, 30, -1, 0.6);
      rabbit(c, 160, 254, 70);
      tag(c, 'rabbit ice', 110, 282);
    } else if (id === 'morning') {
      backdrop(c, 18, 54, 184, 248, '#f4c8a8', '#f4e8d8');
      c.fillStyle = '#ffe8a0'; circ(c, 176, 200, 18); c.fillStyle = 'rgba(255,230,160,0.4)'; circ(c, 176, 200, 30);
      c.fillStyle = '#7a6a52'; c.fillRect(18, 236, 184, 66);
      /* a rock's long shadow, and the frost flower safe in it */
      c.fillStyle = '#8a8478'; ell(c, 132, 236, 26, 18); c.fillStyle = 'rgba(40,40,70,0.35)'; poly(c, [[110, 236], [24, 246], [24, 262], [130, 248]]); c.fill();
      stem(c, 62, 252, 110); ribbon(c, 62, 244, 30, 1, 0.6); ribbon(c, 62, 238, 26, -1, 0.8);
      tag(c, 'early in the morning', 110, 282);
    }
    c.restore();
  }
  /* a tiny person standing, h tall, to show how big things are */
  function walkerT(c, x, y, h) {
    nib(c, '#3a4a6a', h * 0.13); sline(c, x, y - h * 0.62, x, y - h * 0.3); sline(c, x, y - h * 0.3, x - h * 0.12, y); sline(c, x, y - h * 0.3, x + h * 0.12, y);
    sline(c, x, y - h * 0.55, x - h * 0.15, y - h * 0.38); sline(c, x, y - h * 0.55, x + h * 0.15, y - h * 0.38);
    c.fillStyle = '#f2c8a0'; circ(c, x, y - h * 0.76, h * 0.12);
    c.fillStyle = '#c84a4a'; c.beginPath(); c.arc(x, y - h * 0.79, h * 0.13, Math.PI, TAU); c.fill();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2a3a4e';
  var IX = { ndl: 238, hai: 284, spk: 330, frf: 376 }, IY = 86;
  var WX = { ndl: 222, hai: 310, spk: 222, frf: 310 }, WY = { ndl: 140, hai: 140, spk: 206, frf: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  function swell(t) { var s = beat(t); return s < 0.55 ? ease(s / 0.55) : 1; }
  /* how tall each one has grown, f of the way through its go */
  function grown(k, f) {
    f = clamp(+f || 0, 0, 1);
    return k === 'ndl' ? 2 + 16 * f : k === 'hai' ? 3 + 13 * f : k === 'spk' ? 2 + 22 * f : 2 + 18 * f;
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? swell(t) : 0, h = grown(k, f);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'ndl') {
      /* columns of ice grow up out of the ground and lift the soil on top of them */
      backdrop(c, x, y, WW, WH, '#24345a', '#3a4a6a');
      stars(c, 8, x + 4, y + 4, 76, 20);
      c.fillStyle = SOIL; c.fillRect(x, y + 48, WW, 14);
      needles(c, x + 10, x + 74, y + 48, h, true);
    } else if (k === 'hai') {
      /* fine hairs of ice grow out of a damp log */
      backdrop(c, x, y, WW, WH, '#3a4a5a', '#5a6a6a');
      c.fillStyle = '#4a5a44'; c.fillRect(x, y + 54, WW, 8);
      log(c, x + 10, y + 46, 62, 9);
      hairs(c, x + 26, y + 37, h, 7, -0.25, f * 2); hairs(c, x + 42, y + 37, h * 1.1, 8, 0.05, f * 2 + 1); hairs(c, x + 58, y + 37, h * 0.9, 6, 0.3, f * 2 + 2);
    } else if (k === 'spk') {
      /* a spike of ice grows up out of a frozen bird bath */
      backdrop(c, x, y, WW, WH, '#a8c4dc', '#d8e6f0');
      birdbath(c, x + 42, y + 42, 64);
      spike(c, x + 46, y + 43, h, 7, 0.05);
    } else {
      /* ribbons of ice curl out of a plant's stem */
      backdrop(c, x, y, WW, WH, '#b8c8d8', '#e8ecf0');
      c.fillStyle = '#8a7a5a'; c.fillRect(x, y + 54, WW, 8);
      stem(c, x + 40, y + 54, 44);
      ribbon(c, x + 40, y + 50, h, 1, 0.3 + 0.5 * f); ribbon(c, x + 40, y + 45, h * 0.85, -1, 0.5 + 0.4 * f);
    }
    c.restore();
  }
  var SAY = { ndl: 'columns lifting soil', hai: 'fine hairs growing', spk: 'a spike pushed up', frf: 'ribbons curling out' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-iceshapes', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 0.6;
      KINDS.forEach(function (K) { windowArt(e2, K.id, WX[K.id], WY[K.id], 0, false); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    windowArt(c, k, WX[k], WY[k], t, true);
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f6f4ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.fillStyle = k === 'ndl' ? '#24345a' : k === 'hai' ? '#3a4a5a' : k === 'spk' ? '#a8c4dc' : '#c8d4e0'; c.fillRect(x - 15, y - 15, 30, 30);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'ndl') { c.fillStyle = SOIL; c.fillRect(x - 15, y + 7, 30, 8); needles(c, x - 10, x + 10, y + 7, 12, true); }
    else if (k === 'hai') { c.fillStyle = WOOD; c.fillRect(x - 15, y + 4, 30, 11); hairs(c, x, y + 4, 14, 9, 0, 1); }
    else if (k === 'spk') { c.fillStyle = '#c8c4ba'; poly(c, [[x - 13, y + 6], [x + 13, y + 6], [x + 9, y + 12], [x - 9, y + 12]]); c.fill(); c.fillStyle = ICED; ell(c, x, y + 6, 12, 2.5); spike(c, x + 1, y + 6, 17, 5, 0.04); }
    else { c.fillStyle = '#8a7a5a'; c.fillRect(x - 15, y + 10, 30, 5); nib(c, STEM, 2.4); sline(c, x, y + 11, x + 1, y - 14); ribbon(c, x, y + 6, 12, 1, 0.6); ribbon(c, x, y + 2, 10, -1, 0.8); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which ice is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.IceShapes = GG.dr.kit('iceshapes', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.swell = swell; SET.grown = grown;
  GG.pickTable(SET, {
    key: 'iceshapes', pre: 'vj', per: PER_DAY, order: order, qs: QS, facts: GG.ICESHAPES_FACTS, next: 'nextCard',
    intro: 'Needle ice, hair ice, ice spikes and frost flowers are four surprising shapes that ice can grow into.',
    q: 'Which kind of ice is it?',
    run: 'Off to find out\u2026', more: 'And a question about the shapes ice can grow into:',
    at: 'the ice shapes board'
  });
  GG.tableBase(SET, { label: ['ICE SHAPES', 'ice shapes board'], prompt: ['Tap to look at ice shapes', 'Tap to look at today\u2019s ice cards'], spot: [332, -1180, -300, 14, true, 2], key: 'iceshapes', pre: 'vj', hint: 'Near here there is an ice shapes board. Is each card about needle ice, hair ice, an ice spike or a frost flower?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a bird bath and its spike of ice. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#a8c4dc'; c.fillRect(-15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      c.fillStyle = '#c8c4ba'; c.fillRect(-10, -28, 20, 5); c.fillStyle = ICED; c.fillRect(-9, -29, 18, 2);
      spike(c, 1, -28, 15, 5, 0.04);
    }], draw: ['vj-stage', GG.dr.scene(SET, 'screen-iceshapes', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
