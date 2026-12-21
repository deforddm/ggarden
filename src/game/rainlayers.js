/* Guin's Garden - v1.174: Which layer of the rainforest?

   A little table with a model of a rainforest: a row of green treetops,
   and one tall tree sticking up above them. Each day three cards come up,
   one at a time, out of twelve: the tallest trees, seeds with wings on the
   wind, small waxy leaves, a green roof of leaves, leaves with pointed
   tips, the busiest layer, big wide leaves, bright flowers, tree frogs,
   the darkest layer, fallen leaves breaking down and shallow roots. She
   says which layer it belongs to: the emergent layer, the canopy, the
   understorey or the forest floor. Then the picture comes alive.
   Every fact was checked (December 2026), in National Geographic
   Education's "Rain Forest" encyclopedic entry: the top layer is the
   emergent layer, with trees as tall as 60 metres (200 feet); there strong
   winds carry and spread lightweight seeds; harpy eagles live there;
   beneath it is the canopy, a deep layer roughly six metres (20 feet)
   thick that forms a roof over the two layers below, blocking winds,
   rainfall and sunlight so that below it is humid, still and dark;
   canopy trees have glossy leaves with pointed tips that repel water;
   more animals live in the canopy than in any other layer, and many are
   noisy; the understory is darker, stiller and more humid still, its
   plants, such as palms, shorter with larger leaves to catch the little
   light, often with bright flowers such as heliconia; tree frogs thrive in
   its humidity, which keeps their skin moist; the forest floor is the
   darkest layer, where it is very hard for plants to grow, and the main
   place of decomposition: fallen leaves decay quickly, termites, slugs,
   worms and fungi break them down into nutrients, and the shallow roots
   of rainforest trees absorb them. And in the Smithsonian Tropical
   Research Institute's "Rainforest layers": the emergent trees stick up
   well above all the rest, where the sun, winds and storms dry them out;
   they have tough little leaves whose small surface and waxy coating keep
   evaporation down, and many have seeds with wings; the harpy eagle lives
   from a home base in these tallest trees.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.rainlayers = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'emergent', 'canopy',
   'under' or 'floor'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3075;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'emergent', name: 'Emergent layer', secret: 'Above the treetops', col: '#8ac8e8' },
    { id: 'canopy', name: 'Canopy', secret: 'The green roof', col: '#3a8a3a' },
    { id: 'under', name: 'Understorey', secret: 'Dim, still and damp', col: '#2a5a32' },
    { id: 'floor', name: 'Forest floor', secret: 'The darkest layer', col: '#4a3422' }
  ];
  var CARDS = [
    { id: 'tallest', k: 'emergent', name: 'The tallest trees', ask: 'A few trees much taller than all the rest, sticking up above the green, as tall as 60 metres.',
      says: 'Emergent layer! A few trees as tall as 60 metres (200 feet) stick up above all the rest.' },
    { id: 'seeds', k: 'emergent', name: 'Seeds with wings', ask: 'Strong winds carrying light seeds with wings away from the tops of the tallest trees.',
      says: 'Emergent layer! Strong winds up here carry light seeds away, and many of these trees have seeds with wings.' },
    { id: 'waxy', k: 'emergent', name: 'Small waxy leaves', ask: 'Tough little leaves with a waxy coat, out in the hot sun and strong winds, that do not dry out.',
      says: 'Emergent layer! Out in the sun and wind, these trees have small, tough, waxy leaves that keep their water in.' },
    { id: 'roof', k: 'canopy', name: 'A green roof', ask: 'A thick layer of leaves and branches, about 6 metres deep, making a roof over the forest below.',
      says: 'Canopy! The canopy is a deep layer of leaves and branches, roughly 6 metres (20 feet) thick, like a roof over the layers below.' },
    { id: 'drip', k: 'canopy', name: 'Pointed tips', ask: 'Glossy leaves with pointed tips, so the rain runs straight off them.',
      says: 'Canopy! Canopy trees have glossy leaves with pointed tips that let the rain run off.' },
    { id: 'busy', k: 'canopy', name: 'The busiest layer', ask: 'The layer where more animals live than in any other, many of them calling loudly.',
      says: 'Canopy! More animals live in the canopy than in any other layer of the rainforest, and many of them are noisy.' },
    { id: 'big', k: 'under', name: 'Big, wide leaves', ask: 'Short plants like palms, under the treetops, with very large leaves to catch the little light that gets through.',
      says: 'Understorey! Understorey plants are shorter, with larger leaves to catch what little sunlight gets past the canopy.' },
    { id: 'flowers', k: 'under', name: 'Bright flowers', ask: 'Plants in the dim, still shade under the treetops with bright flowers like heliconias.',
      says: 'Understorey! Understorey plants often have bright flowers, like heliconia.' },
    { id: 'frog', k: 'under', name: 'A tree frog', ask: 'A bright tree frog in a dim, still, very damp layer under the treetops that keeps its skin moist.',
      says: 'Understorey! Tree frogs do well in the understorey\u2019s damp air, which keeps their skin moist.' },
    { id: 'dark', k: 'floor', name: 'The darkest layer', ask: 'The darkest layer of all, at the very bottom, where it is very hard for plants to grow.',
      says: 'Forest floor! The forest floor is the darkest layer of all, so it is very hard for plants to grow there.' },
    { id: 'decay', k: 'floor', name: 'Leaves breaking down', ask: 'Fallen leaves breaking down quickly, helped by termites, slugs, worms and fungi.',
      says: 'Forest floor! Fallen leaves decay quickly here, broken down by termites, slugs, worms and fungi.' },
    { id: 'roots', k: 'floor', name: 'Shallow roots', ask: 'Nutrients from rotting leaves soaking into the trees\u2019 shallow roots, down at ground level.',
      says: 'Forest floor! Fallen leaves are broken down into nutrients, and the trees\u2019 shallow roots soak them up.' }
  ];
  var RUN = 3.2, HOLD = 2.4;
  var QS = [
    { id: 'top', q: 'Which is the top layer of the rainforest?',
      opts: ['The emergent layer', 'The forest floor', 'The understorey'], right: 0,
      why: 'The emergent layer is at the top, where a few trees stick up above all the rest.' },
    { id: 'dark', q: 'Which layer of the rainforest is the darkest?',
      opts: ['The forest floor', 'The canopy', 'The emergent layer'], right: 0,
      why: 'The forest floor is the darkest layer of all, so it is very hard for plants to grow there.' },
    { id: 'most', q: 'In which layer do the most animals live?',
      opts: ['The canopy', 'The forest floor', 'The emergent layer'], right: 0,
      why: 'More animals live in the canopy than in any other layer of the rainforest.' },
    { id: 'tall', q: 'How tall can the emergent trees grow?',
      opts: ['About 60 metres', 'About 6 metres', 'About 600 metres'], right: 0,
      why: 'The emergent trees can be as tall as 60 metres (200 feet).' },
    { id: 'tips', q: 'Why do canopy leaves have pointed tips?',
      opts: ['So rain runs off them', 'To scare birds', 'To catch the wind'], right: 0,
      why: 'Canopy trees have glossy leaves with pointed tips that let the rain run off.' },
    { id: 'decay', q: 'Which of these help break down fallen leaves on the forest floor?',
      opts: ['Termites, worms and fungi', 'Eagles', 'Butterflies'], right: 0,
      why: 'Termites, slugs, worms and fungi break fallen leaves down into nutrients on the forest floor.' },
    { id: 'wind', q: 'What carries light seeds away from the tallest trees?',
      opts: ['The wind', 'Rivers', 'Falling snow'], right: 0,
      why: 'In the emergent layer, strong winds carry light seeds away from the parent tree.' },
    { id: 'eagle', q: 'Which big bird makes its home in the tallest rainforest trees?',
      opts: ['The harpy eagle', 'The penguin', 'The ostrich'], right: 0,
      why: 'Harpy eagles make their home in the tallest rainforest trees, in the emergent layer.' }
  ];
  GG.RAINLAYER_FACTS = [
    'A tropical rainforest has four layers: the emergent layer at the top, then the canopy, the understorey and the forest floor.',
    'In the emergent layer, a few trees as tall as 60 metres (200 feet) stick up above the rest, out in the hot sun and strong winds.',
    'Many emergent trees have small, tough, waxy leaves that keep their water in, and seeds with wings that the wind carries away.',
    'Harpy eagles make their home in the tallest rainforest trees.',
    'The canopy is a deep layer of leaves and branches, roughly 6 metres (20 feet) thick, that makes a roof over the layers below.',
    'The canopy blocks wind, rain and sunlight, so the layers below are damp, still and dark. More animals live in the canopy than in any other layer.',
    'Understorey plants like palms are shorter, with larger leaves to catch the little light that gets through, and they often have bright flowers.',
    'Tree frogs do well in the damp air of the understorey, which keeps their skin moist.',
    'The forest floor is the darkest layer. Fallen leaves decay quickly there: termites, slugs, worms and fungi turn them into nutrients for the trees\u2019 shallow roots.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('rainlayers-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  /* a leaf from (x,y), len long and w wide, pointing at angle a */
  function leaf(c, x, y, len, w, a, col) {
    var ca = Math.cos(a), sa = Math.sin(a), tx = x + ca * len, ty = y + sa * len, mx = x + ca * len * 0.45, my = y + sa * len * 0.45;
    c.fillStyle = col;
    pen(c, x, y);
    c.quadraticCurveTo(mx - sa * w, my + ca * w, tx, ty);
    c.quadraticCurveTo(mx + sa * w, my - ca * w, x, y);
    shut(c);
  }
  /* a round treetop of overlapping circles */
  function crown(c, x, y, s, col, hi) {
    c.fillStyle = col;
    circ(c, x, y, 26 * s); circ(c, x - 22 * s, y + 6 * s, 18 * s); circ(c, x + 22 * s, y + 6 * s, 18 * s); circ(c, x, y + 10 * s, 20 * s);
    if (hi) { c.fillStyle = hi; circ(c, x - 8 * s, y - 8 * s, 10 * s); circ(c, x + 12 * s, y - 2 * s, 7 * s); }
  }
  /* a row of treetops filling the canopy band */
  function canopyRow(c, y, col, hi) {
    for (var i = 0; i < 8; i++) crown(c, 30 + i * 55, y + (i % 2) * 8, 1.05, col, hi);
  }
  function sun(c, x, y, r) { c.fillStyle = '#f8d040'; circ(c, x, y, r); c.fillStyle = 'rgba(248,208,64,0.25)'; circ(c, x, y, r * 1.45); }
  function winds(c, t, y0, n, a) {
    nib(c, 'rgba(255,255,255,' + a + ')', 2.5);
    for (var i = 0; i < n; i++) {
      var x = 10 + ((i * 113 + t * 160) % 440) - 30, y = y0 + i * 18;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 20, y - 6, x + 44, y); c.stroke();
    }
  }
  /* a winged seed, turning */
  function samara(c, x, y, a, s) {
    var ca = Math.cos(a), sa = Math.sin(a);
    c.fillStyle = '#c8a46a';
    pen(c, x, y); c.quadraticCurveTo(x + ca * 18 * s - sa * 7 * s, y + sa * 18 * s + ca * 7 * s, x + ca * 26 * s, y + sa * 26 * s);
    c.quadraticCurveTo(x + ca * 14 * s + sa * 2 * s, y + sa * 14 * s - ca * 2 * s, x, y); shut(c);
    pen(c, x, y); c.quadraticCurveTo(x - ca * 18 * s + sa * 7 * s, y - sa * 18 * s - ca * 7 * s, x - ca * 26 * s, y - sa * 26 * s);
    c.quadraticCurveTo(x - ca * 14 * s - sa * 2 * s, y - sa * 14 * s + ca * 2 * s, x, y); shut(c);
    c.fillStyle = '#7a5a2a'; circ(c, x, y, 4 * s);
  }
  function frog(c, x, y, s) {
    c.fillStyle = '#4ab84a';
    oval(c, x, y, 26 * s, 17 * s);
    oval(c, x - 22 * s, y + 10 * s, 9 * s, 6 * s); oval(c, x + 22 * s, y + 10 * s, 9 * s, 6 * s);
    c.fillStyle = '#f0a020'; circ(c, x - 30 * s, y + 14 * s, 4 * s); circ(c, x + 30 * s, y + 14 * s, 4 * s);
    c.fillStyle = '#4ab84a'; circ(c, x - 12 * s, y - 14 * s, 8 * s); circ(c, x + 12 * s, y - 14 * s, 8 * s);
    c.fillStyle = '#e83a2a'; circ(c, x - 12 * s, y - 15 * s, 5.5 * s); circ(c, x + 12 * s, y - 15 * s, 5.5 * s);
    c.fillStyle = '#1a1a1a'; oval(c, x - 12 * s, y - 15 * s, 1.6 * s, 4 * s); oval(c, x + 12 * s, y - 15 * s, 1.6 * s, 4 * s);
    c.fillStyle = '#3a7ac8'; oval(c, x - 14 * s, y + 4 * s, 6 * s, 3 * s); oval(c, x + 14 * s, y + 4 * s, 6 * s, 3 * s);
  }
  function mushroom(c, x, y, s) {
    rect(c, '#f0e6d0', x - 3 * s, y - 12 * s, 6 * s, 12 * s);
    c.fillStyle = '#c86a3a'; pen(c, x - 12 * s, y - 11 * s); c.quadraticCurveTo(x, y - 30 * s, x + 12 * s, y - 11 * s); shut(c);
  }
  function worm(c, x, y, t) {
    nib(c, '#c87a7a', 4);
    c.beginPath();
    for (var i = 0; i <= 8; i++) { var px = x + i * 4, py = y + Math.sin(t * 5 + i * 0.9) * 3; if (i) c.lineTo(px, py); else c.moveTo(px, py); }
    c.stroke();
  }
  /* each card's picture; t is the time (0 before it runs), e how far in */
  function picture(c, C, t, e) {
    var i, u, x, y, play = e > 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    switch (C.id) {
      case 'tallest':
        rect(c, '#bfe4f8', 10, 40, 400, 296);
        sun(c, 360, 80, 20);
        rect(c, '#1e4a24', 10, 280, 400, 56);
        rect(c, '#6a4a2a', 232, 120, 14, 170);
        canopyRow(c, 270, '#2e7a32', '#4a9a4a');
        crown(c, 239, 112, 1.5, '#4a9a3a', '#7ac05a');
        if (play) {
          winds(c, t, 66, 3, (0.7 * e).toFixed(3));
          nib(c, 'rgba(40,60,90,' + e.toFixed(3) + ')', 3);
          sline(c, 296, 330, 296, 82); poly(c, [290, 92, 296, 80, 302, 92]); poly(c, [290, 320, 296, 332, 302, 320]);
          c.fillStyle = 'rgba(40,60,90,' + e.toFixed(3) + ')'; cfont(c, '800 18px Nunito, sans-serif'); c.fillText('up to 60 m', 356, 200);
        }
        break;
      case 'seeds':
        rect(c, '#bfe4f8', 10, 40, 400, 296);
        rect(c, '#1e4a24', 10, 290, 400, 46);
        canopyRow(c, 290, '#2e7a32', '#4a9a4a');
        rect(c, '#6a4a2a', 92, 120, 12, 170);
        crown(c, 98, 112, 1.4, '#4a9a3a', '#7ac05a');
        winds(c, t, 90, 4, play ? 0.75 : 0.4);
        for (i = 0; i < 5; i++) {
          u = play ? clamp((t - i * 0.35) / 2.4, 0, 1) : 0;
          x = 130 + i * 6 + u * 250; y = 110 + i * 10 + u * (60 + i * 18) + Math.sin(u * 9 + i) * 8;
          samara(c, x, y, (play ? t * 7 : 0.6) + i, 0.9);
        }
        break;
      case 'waxy':
        rect(c, '#bfe4f8', 10, 40, 400, 296);
        sun(c, 350, 86, 26);
        nib(c, '#6a4a2a', 6); sline(c, 40, 320, 180, 200); sline(c, 180, 200, 300, 230); sline(c, 180, 200, 210, 110);
        for (i = 0; i < 14; i++) {
          var bx = i < 5 ? 60 + i * 28 : (i < 10 ? 190 + (i - 5) * 22 : 186 + (i - 10) * 6), by = i < 5 ? 300 - i * 24 : (i < 10 ? 206 + (i - 5) * 6 : 180 - (i - 10) * 18);
          var la = (i % 2 ? -1 : 1) * 0.9 - 1.2 + (play ? Math.sin(t * 6 + i) * 0.12 : 0);
          leaf(c, bx, by, 34, 10, la, '#2e6a2a');
          c.fillStyle = 'rgba(255,255,255,0.55)'; circ(c, bx + Math.cos(la) * 14, by + Math.sin(la) * 14, 3);
        }
        if (play) {
          winds(c, t, 120, 4, (0.8 * e).toFixed(3));
          nib(c, 'rgba(255,220,90,' + (0.7 * e).toFixed(3) + ')', 3);
          for (i = 0; i < 4; i++) sline(c, 330 - i * 10, 110 + i * 6, 250 - i * 40, 160 + i * 20);
        }
        break;
      case 'roof':
        rect(c, '#bfe4f8', 10, 40, 400, 100); rect(c, '#14281a', 10, 196, 400, 140);
        sun(c, 80, 76, 20);
        for (i = 0; i < 3; i++) canopyRow(c, 150 + i * 20, i === 1 ? '#3a8a3a' : '#2e7a32', i === 0 ? '#5aa84a' : null);
        nib(c, 'rgba(255,255,255,0.8)', 2); sline(c, 380, 138, 380, 200); poly(c, [374, 146, 380, 136, 386, 146]); poly(c, [374, 192, 380, 202, 386, 192]);
        c.fillStyle = '#ffffff'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('6 m', 352, 170);
        if (play) {
          nib(c, 'rgba(255,220,90,' + (0.8 * e).toFixed(3) + ')', 3);
          for (i = 0; i < 4; i++) { u = (t * 0.8 + i / 4) % 1; x = 120 + i * 60; sline(c, x, 50, x + 20, 50 + 84 * u); }
          c.fillStyle = 'rgba(255,240,180,' + (0.9 * e).toFixed(3) + ')'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('dark and still below', 210, 290);
        }
        break;
      case 'drip':
        rect(c, '#2e5a36', 10, 40, 400, 296);
        leaf(c, 60, 110, 300, 70, 0.45, '#3a9a3a');
        nib(c, '#2a6a2a', 3); sline(c, 60, 110, 330, 238);
        c.fillStyle = 'rgba(255,255,255,0.35)'; oval(c, 170, 150, 50, 8, 0.45);
        nib(c, 'rgba(200,230,255,0.6)', 1.6);
        for (i = 0; i < 14; i++) { x = 20 + (i * 31) % 390; y = 40 + ((i * 47 + (play ? t * 220 : 0)) % 280); sline(c, x, y, x - 2, y + 10); }
        if (play) {
          for (i = 0; i < 4; i++) {
            u = (t * 0.6 + i / 4) % 1;
            if (u < 0.7) { var v = u / 0.7; x = 120 + v * 210; y = 138 + v * 100; }
            else { x = 332; y = 240 + (u - 0.7) / 0.3 * 90; }
            c.fillStyle = 'rgba(210,235,255,0.95)'; circ(c, x, y, 5);
          }
        }
        break;
      case 'busy':
        rect(c, '#9ad0ec', 10, 40, 400, 80); rect(c, '#1e3a24', 10, 280, 400, 56);
        for (i = 0; i < 3; i++) canopyRow(c, 140 + i * 50, i === 1 ? '#3a8a3a' : '#2e7a32', '#5aa84a');
        var birds = [[90, 160, '#e8503a'], [210, 200, '#3a7ae8'], [320, 150, '#f0c030'], [150, 240, '#e8803a'], [290, 250, '#c83ac8']];
        for (i = 0; i < birds.length; i++) {
          var b = birds[i], hop = play ? Math.abs(Math.sin(t * 4 + i)) * 4 : 0;
          c.fillStyle = b[2]; oval(c, b[0], b[1] - hop, 14, 10); circ(c, b[0] + 11, b[1] - 8 - hop, 7);
          c.fillStyle = '#2a2a2a'; poly(c, [b[0] + 17, b[1] - 10 - hop, b[0] + 26, b[1] - 7 - hop, b[0] + 17, b[1] - 5 - hop]); circ(c, b[0] + 12, b[1] - 10 - hop, 1.6);
        }
        if (play) {
          c.fillStyle = 'rgba(255,255,255,' + e.toFixed(3) + ')'; cfont(c, '800 22px Nunito, sans-serif');
          for (i = 0; i < 5; i++) { u = (t * 0.7 + i / 5) % 1; c.fillText('\u266a', birds[i][0] + 18 + u * 10, birds[i][1] - 24 - u * 40); }
        }
        break;
      case 'big':
        rect(c, '#1a3a22', 10, 40, 400, 296);
        for (i = 0; i < 6; i++) { c.fillStyle = 'rgba(255,240,160,' + (play ? 0.18 + 0.14 * Math.sin(t * 2 + i) : 0.15).toFixed(3) + ')'; circ(c, 40 + i * 70, 70 + (i % 3) * 30, 10); }
        nib(c, '#4a6a2a', 5); sline(c, 200, 336, 200, 220);
        for (i = 0; i < 5; i++) leaf(c, 200, 226, 150, 46, -2.8 + i * 0.62 + (play ? Math.sin(t * 1.5 + i) * 0.04 : 0), i % 2 ? '#3a8a3a' : '#2e7a32');
        if (play) for (i = 0; i < 5; i++) { u = (t * 0.5 + i / 5) % 1; var a = -2.8 + i * 0.62; c.fillStyle = 'rgba(255,240,160,' + (0.7 * e * (1 - u)).toFixed(3) + ')'; circ(c, 200 + Math.cos(a) * 90, 226 + Math.sin(a) * 90 - 30 * (1 - u), 6); }
        break;
      case 'flowers':
        rect(c, '#1e3e26', 10, 40, 400, 296);
        leaf(c, 40, 320, 170, 40, -1.0, '#2e6a2e'); leaf(c, 380, 330, 170, 40, -2.2, '#2e6a2e');
        nib(c, '#4a7a2a', 4); sline(c, 210, 336, 210, 70);
        for (i = 0; i < 6; i++) {
          var side = i % 2 ? 1 : -1, fy = 90 + i * 34, glow = play ? 0.5 + 0.5 * Math.sin(t * 3 + i) : 0;
          c.fillStyle = '#e83a2a'; poly(c, [210, fy, 210 + side * 56, fy - 16, 210 + side * 14, fy + 18]);
          c.fillStyle = '#f8d040'; poly(c, [210 + side * 56, fy - 16, 210 + side * 44, fy - 12, 210 + side * 50, fy - 6]);
          if (glow > 0) { c.fillStyle = 'rgba(255,250,200,' + (0.9 * glow * e).toFixed(3) + ')'; circ(c, 210 + side * 58, fy - 18, 3); circ(c, 210 + side * 64, fy - 24, 1.8); }
        }
        break;
      case 'frog':
        rect(c, '#1e3e26', 10, 40, 400, 296);
        leaf(c, 30, 290, 380, 80, -0.25, '#3a8a3a');
        frog(c, 210, 220, 1.6);
        for (i = 0; i < 16; i++) {
          u = ((play ? t * 0.25 : 0) + i / 16) % 1;
          c.fillStyle = 'rgba(220,240,255,' + (0.25 + 0.3 * (play ? e : 0)).toFixed(3) + ')'; circ(c, 20 + (i * 53) % 390, 60 + u * 140 + (i % 3) * 10, 3);
        }
        if (play) { c.fillStyle = 'rgba(255,255,255,' + (0.8 * e).toFixed(3) + ')'; circ(c, 196, 204, 3); circ(c, 226, 210, 2.5); circ(c, 212, 230, 2.5); }
        break;
      case 'dark':
        rect(c, '#0c160e', 10, 40, 400, 296); rect(c, '#24180e', 10, 270, 400, 66);
        for (i = 0; i < 7; i++) { nib(c, '#2e5a2a', 2); x = 40 + i * 55; sline(c, x, 272, x, 256); leaf(c, x, 258, 10, 3, -2.4, '#2e5a2a'); leaf(c, x, 258, 10, 3, -0.7, '#2e5a2a'); }
        u = play ? 0.35 + 0.25 * Math.sin(t * 2) : 0.2;
        c.fillStyle = 'rgba(255,240,170,' + (u * 0.5).toFixed(3) + ')'; poly(c, [250, 40, 262, 40, 236, 272, 224, 272]);
        c.fillStyle = 'rgba(255,240,170,' + u.toFixed(3) + ')'; oval(c, 230, 274, 14, 4);
        if (play) { c.fillStyle = 'rgba(255,240,180,' + (0.9 * e).toFixed(3) + ')'; cfont(c, '800 17px Nunito, sans-serif'); c.fillText('very little light reaches here', 210, 150); }
        break;
      case 'decay':
        rect(c, '#1a2a1a', 10, 40, 400, 180); rect(c, '#3a2614', 10, 220, 400, 116);
        mushroom(c, 340, 226, 1.4); mushroom(c, 366, 228, 1);
        u = play ? e : 0;
        var cols = ['#c8a03a', '#a86a2a', '#8a7a2a', '#c87a3a'];
        for (i = 0; i < 12; i++) {
          var sz = (1 - 0.75 * clamp(u * 1.3 - (i % 4) * 0.08, 0, 1));
          c.save(); c.globalAlpha = 0.25 + 0.75 * sz;
          leaf(c, 30 + (i * 37) % 290, 236 + (i * 23) % 70, 34 * sz, 10 * sz, (i * 1.7) % TAU, cols[i % 4]);
          c.restore();
        }
        for (i = 0; i < 40; i++) { c.fillStyle = 'rgba(30,18,8,' + (0.7 * u).toFixed(3) + ')'; circ(c, 20 + (i * 29) % 380, 240 + (i * 17) % 90, 2.5); }
        worm(c, 80, 300, t); worm(c, 230, 318, t + 2);
        break;
      default:
        rect(c, '#1e3a24', 10, 40, 400, 150); rect(c, '#4a3220', 10, 190, 400, 146);
        rect(c, '#6a4a2a', 194, 40, 28, 152);
        for (i = 0; i < 10; i++) leaf(c, 20 + i * 40, 186 + (i % 2) * 4, 26, 8, (i * 0.9) % TAU, i % 2 ? '#a86a2a' : '#c8a03a');
        nib(c, play ? 'rgba(210,170,110,' + (0.7 + 0.3 * e).toFixed(3) + ')' : '#8a6a42', 5);
        var R = [[208, 192, 60, 214], [208, 192, 110, 206], [208, 192, 30, 236], [208, 192, 330, 210], [208, 192, 380, 232], [208, 192, 270, 222]];
        for (i = 0; i < R.length; i++) { c.beginPath(); c.moveTo(R[i][0], R[i][1]); c.quadraticCurveTo((R[i][0] + R[i][2]) / 2, R[i][3] + 4, R[i][2], R[i][3]); c.stroke(); }
        c.fillStyle = '#e8dcc0'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('shallow roots', 300, 290);
        if (play) for (i = 0; i < 10; i++) {
          u = (t * 0.6 + i / 10) % 1; var r = R[i % R.length];
          c.fillStyle = 'rgba(140,240,120,' + (0.9 * e).toFixed(3) + ')';
          circ(c, r[2] + (r[0] - r[2]) * u, r[3] + (r[1] - r[3]) * u, 3.5);
        }
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#2a4a2a'; c.fillRect(0, 0, CW, CH);
    rect(c, '#8ab07a', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    picture(c, C, play ? t : 0, play ? clamp((t - 0.3) / 0.6, 0, 1) : 0);
    c.restore();
  }

  /* the key at the side: the forest cut through, its four layers, the one it is lit up */
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which layer?', 508, 104, 160);
    var y0 = 118, bh = 48;
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = y0 + i * bh, on = K.id === C.k;
      rect(c, K.col, 432, y, 152, bh);
      c.fillStyle = i === 0 ? '#1a3a4a' : '#ffffff';
      cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.fillText(K.name, 508, y + bh / 2 + 1, 144);
      if (on) { nib(c, 'rgba(255,214,90,' + (0.5 + 0.5 * e).toFixed(3) + ')', 4); c.strokeRect(434, y + 2, 148, bh - 4); }
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var RL = GG.RainLayers = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, rainlayers: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 101, 300, -1180, 5, true, 2); },
    labelOf: function () { return ['FOREST', 'rainforest model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out about the rainforest\u2019s layers' : 'Tap to look at today\u2019s rainforest cards';
    },

    /* ---------- in the world ---------- */
    /* a little table with a model rainforest: low treetops and one tall tree. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        GG.dr.nib(c, '#6a4a2a', 2); GG.dr.sline(c, 4, -14, 4, -30);
        for (var i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#2e7a32' : '#3a8a3a'; circ(c, -14 + i * 9, -18, 6); }
        c.fillStyle = '#4a9a3a'; circ(c, 4, -32, 6); circ(c, 0, -29, 4); circ(c, 8, -29, 4);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('rl-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      GG.dr.cardLabel(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(RL, {
    key: 'rainlayers', pre: 'rl', per: PER_DAY, order: order, qs: QS, facts: GG.RAINLAYER_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'A rainforest has four layers: the emergent layer, the canopy, the understorey and the forest floor. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which layer is it?';
    },
    run: 'Watch the rainforest\u2026', more: 'And a question about the rainforest:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the rainforest model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(RL, { key: 'rainlayers', pre: 'rl', hint: 'Near here there is a little model of a rainforest, with one tall tree. Which layer is each card about?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
