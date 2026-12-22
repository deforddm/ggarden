/* Guin's Garden - v1.186: Who carries the pollen?

   A little flower bed in a box on a stand, with a red flower, a yellow
   one and a tuft of grass. Each day three cards come up, one at a time,
   out of twelve: grass flowers, pines and firs, flowers with no petals,
   a landing platform, a tube and a landing pad, a sweet smell at night,
   a red tube with no smell, somewhere to perch, the trumpet creeper, the
   saguaro cactus, a big pale flower at night, and banana flowers.
   She says whether the wind, insects, birds or bats carry its pollen.
   Then the picture comes alive: a gust full of pollen, or a bee, a
   butterfly, a moth, a hummingbird or a bat comes to the flower.
   Every fact was checked (December 2026), in the US Forest Service's
   pages "Pollinator Syndromes", "Wind and Water Pollination", "Bird
   Pollination" and "Bat Pollination": the look of a flower can be used
   to predict the type of pollinator; wind-pollinated flowers may be
   small, with no petals and no special colours, odours or nectar, make
   enormous numbers of small, smooth, light pollen grains, and may have
   large, feathery stigmas to catch them; grasses and the cereal crops,
   many trees, and most conifers are pollinated by the wind, and so are
   about 12% of the world's flowering plants; bee flowers are bright
   white, yellow, blue or ultraviolet, with a fresh, mild smell and a
   landing platform; butterfly flowers are bright, including red and
   purple, with a narrow tube and a wide landing pad; moth flowers are
   pale, tubular, with a strong sweet smell given off at night; bird
   flowers are red, orange or yellow, tubular, with no smell (birds have
   a poor sense of smell), plenty of nectar deep inside and strong
   supports for perching, and dust the bird's head or back with pollen;
   hummingbirds are very attracted to red and push their long bills deep
   into flowers, coming out with faces dusted in pollen, as at a trumpet
   creeper; bat flowers open at night, are large (1 to 3.5 inches), pale
   or white, with a fermenting or fruit-like smell; the agave and the
   saguaro depend on bats for pollination, and so do over 300 kinds of
   fruit, including mangoes, bananas and guavas.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.pollinate = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'wind', 'insects',
   'birds' or 'bats'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3435;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var POLLEN = '#f6d84a', DAY = '#bfe2f4', NIGHT = '#1a2040';
  var KINDS = [
    { id: 'wind', name: 'The wind', short: 'Wind', secret: 'Tiny, plain, no smell' },
    { id: 'insects', name: 'Insects', short: 'Insects', secret: 'Bright or sweet scent' },
    { id: 'birds', name: 'Birds', short: 'Birds', secret: 'Red tubes, no smell' },
    { id: 'bats', name: 'Bats', short: 'Bats', secret: 'Big, pale, at night' }
  ];
  var CARDS = [
    { id: 'grass', k: 'wind', name: 'Grass flowers', ask: 'Grasses, and crops like wheat that are grasses too, have tiny flowers with no bright petals.',
      says: 'The wind! Grasses and the cereal crops are pollinated by the wind.' },
    { id: 'conifer', k: 'wind', name: 'Pines and firs', ask: 'Pine and fir trees have cones, not flowers, and give off clouds of pollen.',
      says: 'The wind! Most conifers, like pines and firs, are pollinated by the wind.' },
    { id: 'plain', k: 'wind', name: 'No petals at all', ask: 'Small flowers with no petals, no smell and no nectar, and feathery tips to catch pollen.',
      says: 'The wind! Wind flowers are often small and plain, with lots of light pollen and feathery stigmas to catch it.' },
    { id: 'landing', k: 'insects', name: 'A landing platform', ask: 'A bright yellow or blue flower with a mild, fresh smell and a flat place to land.',
      says: 'Insects! Bee flowers are often bright white, yellow or blue, with a mild smell and a landing platform.' },
    { id: 'tube', k: 'insects', name: 'Tube and landing pad', ask: 'A bright purple flower with nectar in a narrow tube and a wide pad to stand on.',
      says: 'Insects! Butterfly flowers are bright, with a narrow tube and a wide landing pad.' },
    { id: 'sweet', k: 'insects', name: 'Sweet smell at night', ask: 'A pale flower shaped like a tube that smells strongly sweet at night.',
      says: 'Insects! Moth flowers are pale and tube shaped, and give off a strong sweet smell at night.' },
    { id: 'red', k: 'birds', name: 'Red and no smell', ask: 'A bright red tube of a flower with lots of nectar deep inside and no smell at all.',
      says: 'Birds! Hummingbirds are very attracted to red, and bird flowers have no smell, because birds have a poor sense of smell.' },
    { id: 'perch', k: 'birds', name: 'Somewhere to perch', ask: 'An orange flower shaped like a cup, with a strong stem for a visitor to hold on to.',
      says: 'Birds! Flowers that birds visit often have strong supports for perching.' },
    { id: 'trumpet', k: 'birds', name: 'Trumpet creeper', ask: 'The long trumpets of the trumpet creeper vine, visited in the day.',
      says: 'Birds! Hummingbirds push their long bills deep into its trumpets and come out with faces dusted in pollen.' },
    { id: 'saguaro', k: 'bats', name: 'Saguaro cactus', ask: 'The white flowers of the giant saguaro cactus in the desert.',
      says: 'Bats! The saguaro cactus and the agave plant depend on bats to pollinate them.' },
    { id: 'night', k: 'bats', name: 'Big, pale, at night', ask: 'A large, pale flower that opens at night and smells of fermenting fruit.',
      says: 'Bats! Bat flowers open at night, are large and pale, and have a fruity smell.' },
    { id: 'fruit', k: 'bats', name: 'Banana flowers', ask: 'The flowers of banana, mango and guava trees in warm places.',
      says: 'Bats! More than 300 kinds of fruit, including mangoes, bananas and guavas, depend on bats for pollination.' }
  ];
  var RUN = 3.4, HOLD = 2.4;
  var QS = [
    { id: 'conifer', q: 'What carries the pollen of most conifers, like pines?',
      opts: ['The wind', 'Hummingbirds', 'Bats'], right: 0,
      why: 'Most conifers are pollinated by the wind.' },
    { id: 'smell', q: 'Why do flowers visited by birds have no smell?',
      opts: ['Birds have a poor sense of smell', 'A smell would frighten the birds away', 'The wind blows it away'], right: 0,
      why: 'Birds have a poor sense of smell, so bird flowers do not need one.' },
    { id: 'colour', q: 'Which colour are hummingbirds very attracted to?',
      opts: ['Red', 'Grey', 'Brown'], right: 0,
      why: 'Hummingbirds have very good eyes and are very attracted to red.' },
    { id: 'pollen', q: 'What is the pollen of wind flowers like?',
      opts: ['Small, smooth and light', 'Big and sticky', 'Bright purple'], right: 0,
      why: 'Wind flowers make huge numbers of small, smooth, light pollen grains that float on the air.' },
    { id: 'when', q: 'When do flowers that bats visit open?',
      opts: ['At night', 'At midday', 'Only in snow'], right: 0,
      why: 'Bat flowers open at night, and are large and pale with a fruity smell.' },
    { id: 'cactus', q: 'Which desert plants depend on bats for pollination?',
      opts: ['The saguaro and the agave', 'Grasses and pines', 'Moss and ferns'], right: 0,
      why: 'The saguaro cactus and the agave depend on bats to pollinate them.' },
    { id: 'share', q: 'About how many of the world\u2019s flowering plants are wind pollinated?',
      opts: ['About 12 in 100', 'All of them', 'None of them'], right: 0,
      why: 'About 12% of the world\u2019s flowering plants are wind pollinated, and so are most conifers.' },
    { id: 'bee', q: 'Which of these do bee flowers often have?',
      opts: ['A landing platform', 'No colour and no smell at all', 'Petals that close in the day'], right: 0,
      why: 'Bee flowers are often bright, with a mild, fresh smell and a landing platform.' }
  ];
  GG.POLLINATE_FACTS = [
    'Pollen is carried from flower to flower by the wind, by insects like bees, butterflies and moths, by birds and by bats.',
    'The shape, colour and smell of a flower can tell you what kind of animal, or the wind, carries its pollen.',
    'Wind flowers are often small and plain, with no petals, smell or nectar, and they make huge amounts of light pollen.',
    'Grasses, cereal crops like wheat, many trees and most conifers are pollinated by the wind, and so are about 12% of the world\u2019s flowering plants.',
    'Bee flowers are often bright white, yellow or blue, with a mild smell and a landing platform.',
    'Moth flowers are pale and tube shaped, and give off a strong sweet smell at night.',
    'Flowers that birds visit are often red, orange or yellow tubes with no smell, because birds have a poor sense of smell.',
    'Hummingbirds push their long bills deep into flowers and come out with their faces dusted in pollen.',
    'Bat flowers open at night and are large and pale, with a fruity smell. Bananas, mangoes and the saguaro cactus depend on bats.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('pollinate', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  function label(c, s, x, y, col, mw) {
    cfont(c, '800 16px Nunito, sans-serif');
    nib(c, 'rgba(0,0,0,0.45)', 4); c.strokeText(s, x, y, mw || 220);
    c.fillStyle = col || '#ffffff'; c.fillText(s, x, y, mw || 220);
  }
  function sky(c, night) {
    var g = c.createLinearGradient(0, 40, 0, 336);
    g.addColorStop(0, night ? NIGHT : '#8ccaf0'); g.addColorStop(1, night ? '#2c3460' : DAY);
    c.fillStyle = g; c.fillRect(10, 40, 400, 296);
    if (night) { c.fillStyle = 'rgba(255,255,240,0.8)'; for (var i = 0; i < 22; i++) circ(c, 16 + (i * 89) % 388, 46 + (i * 53) % 160, 1 + (i % 3) * 0.6); c.fillStyle = '#f4f0dc'; circ(c, 350, 80, 18); }
  }
  function ground(c, col) {
    c.fillStyle = col; c.beginPath(); c.moveTo(10, 300); c.quadraticCurveTo(210, 284, 410, 300); c.lineTo(410, 336); c.lineTo(10, 336); c.closePath(); c.fill();
  }
  function stem(c, x0, y0, x1, y1, w) { nib(c, '#4a8a3a', w || 5); c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + (x1 - x0) * 0.2, (y0 + y1) / 2, x1, y1); c.stroke(); }
  function leaf(c, x, y, a, s) {
    c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#5a9a40';
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * 0.5, -s * 0.35, s, 0); c.quadraticCurveTo(s * 0.5, s * 0.35, 0, 0); c.fill(); c.restore();
  }
  /* a flower shaped like a tube or trumpet, opening at (x, y), pointing at angle a */
  function tubeFlower(c, x, y, a, len, w, col, lip) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = col; poly(c, [0, -w * 0.35, len, -w * 0.18, len, w * 0.18, 0, w * 0.35]);
    c.fillStyle = col; oval(c, 0, 0, w * 0.25, w * (lip || 0.7));
    c.fillStyle = 'rgba(0,0,0,0.18)'; oval(c, 0, 0, w * 0.12, w * 0.3);
    c.restore();
  }
  function daisy(c, x, y, r, petal, mid, n) {
    c.fillStyle = petal;
    for (var i = 0; i < (n || 8); i++) { var a = i / (n || 8) * TAU; oval(c, x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.42, r * 0.42); }
    c.fillStyle = mid; circ(c, x, y, r * 0.42);
  }
  function grass(c, x, y, h, sway) {
    nib(c, '#6a9a3a', 3); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sway * 0.5, y - h * 0.5, x + sway, y - h); c.stroke();
    for (var i = 0; i < 6; i++) {
      var f = 0.55 + i * 0.08, px = x + sway * f, py = y - h * f;
      nib(c, '#8a9a4a', 1.5); sline(c, px, py, px + (i % 2 ? 8 : -8), py + 6);
      c.fillStyle = '#d8c868'; oval(c, px + (i % 2 ? 9 : -9), py + 8, 2.4, 3.6);
    }
  }
  function pine(c, x, y, s) {
    rect(c, '#6a4a2a', x - s * 0.06, y - s * 0.3, s * 0.12, s * 0.3);
    c.fillStyle = '#2e6a3a';
    for (var i = 0; i < 4; i++) { var yy = y - s * 0.25 - i * s * 0.22, ww = s * (0.5 - i * 0.1); poly(c, [x - ww, yy, x, yy - s * 0.32, x + ww, yy]); }
    c.fillStyle = '#8a5a2a'; for (var j = 0; j < 5; j++) oval(c, x - s * 0.3 + j * s * 0.15, y - s * 0.32 - (j % 2) * s * 0.25, s * 0.04, s * 0.07);
  }
  function catkins(c, x, y) {
    nib(c, '#6a4a2a', 5); c.beginPath(); c.moveTo(x - 150, y); c.quadraticCurveTo(x, y - 30, x + 150, y + 4); c.stroke();
    for (var i = 0; i < 7; i++) {
      var cx = x - 120 + i * 40, cy = y - 12 + Math.abs(i - 3) * 3;
      nib(c, '#b8a858', 7); c.beginPath(); c.moveTo(cx, cy); c.quadraticCurveTo(cx + 4, cy + 26, cx - 2, cy + 50); c.stroke();
      c.fillStyle = 'rgba(160,140,60,0.6)'; for (var k = 0; k < 5; k++) circ(c, cx + (k % 2 ? 2 : -2), cy + 8 + k * 9, 2);
    }
  }
  function pollenPuffs(c, x0, y0, t, n, spread) {
    c.fillStyle = 'rgba(246,216,74,0.85)';
    for (var i = 0; i < n; i++) {
      var p = ((t * 0.5 + i * 0.137) % 1), px = x0 + p * spread + Math.sin(i * 7.1 + t * 3) * 10, py = y0 + Math.sin(i * 3.3) * 50 - p * 30;
      circ(c, px, py, 2 + (i % 3));
    }
  }
  function windLines(c, t, a) {
    nib(c, 'rgba(255,255,255,' + (0.8 * a).toFixed(3) + ')', 3);
    for (var i = 0; i < 4; i++) {
      var y = 90 + i * 52, x = 20 + ((t * 120 + i * 70) % 300);
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 30, y - 10, x + 60, y); c.quadraticCurveTo(x + 80, y + 8, x + 96, y - 2); c.stroke();
    }
  }
  function bug(c, id, x, y, s, t, ang) {
    var def = (GG.BUG_BY_ID || {})[id];
    if (def && GG.BugArt) GG.BugArt.draw(c, def, x, y, s, ang === undefined ? -Math.PI / 2 : ang, t);
  }
  /* a hummingbird, facing left at (x, y), wings a blur */
  function hummer(c, x, y, s, t) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = 'rgba(200,230,210,0.55)'; oval(c, 4, -10, 10, 16 + 4 * Math.sin(t * 60));
    c.fillStyle = '#3a8a5a'; oval(c, 6, 0, 16, 9);
    c.fillStyle = '#c8304a'; oval(c, -6, 3, 6, 4);
    c.fillStyle = '#3a8a5a'; circ(c, -10, -4, 7);
    nib(c, '#2a2a2a', 2); sline(c, -16, -4, -36, -2);
    c.fillStyle = '#ffffff'; circ(c, -12, -6, 2); c.fillStyle = '#1a1a1a'; circ(c, -12.5, -6, 1.1);
    c.fillStyle = '#2a6a4a'; poly(c, [20, 0, 32, -4, 32, 6]);
    c.restore();
  }
  /* a bat from the front, wings out */
  function bat(c, x, y, s, t) {
    var f = Math.sin(t * 14) * 0.25;
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#3a2a3a';
    poly(c, [0, -4, -30, -14 - 10 * f, -40, 2 - 6 * f, -32, 0, -26, 8, -18, 4, -10, 10, 0, 6]);
    poly(c, [0, -4, 30, -14 - 10 * f, 40, 2 - 6 * f, 32, 0, 26, 8, 18, 4, 10, 10, 0, 6]);
    c.fillStyle = '#5a4050'; oval(c, 0, 2, 8, 11);
    poly(c, [-6, -8, -4, -16, -1, -9]); poly(c, [6, -8, 4, -16, 1, -9]);
    c.fillStyle = '#ffe080'; circ(c, -3, -4, 1.4); circ(c, 3, -4, 1.4);
    c.restore();
  }
  function cactus(c, x, y) {
    c.fillStyle = '#4a8a4a'; GG.roundRect(c, x - 22, y - 200, 44, 200, 20); c.fill();
    GG.roundRect(c, x - 74, y - 130, 26, 80, 12); c.fill(); rect(c, '#4a8a4a', x - 70, y - 72, 52, 22);
    GG.roundRect(c, x + 48, y - 160, 26, 90, 12); c.fill(); rect(c, '#4a8a4a', x + 18, y - 92, 52, 22);
    nib(c, 'rgba(30,60,30,0.5)', 2); for (var i = -1; i <= 1; i++) sline(c, x + i * 11, y - 190, x + i * 11, y - 6);
    daisy(c, x - 8, y - 204, 9, '#f6f2e4', '#e8d070', 7); daisy(c, x + 12, y - 200, 9, '#f6f2e4', '#e8d070', 7); daisy(c, x + 60, y - 166, 8, '#f6f2e4', '#e8d070', 7);
  }

  /* each card's picture; t is the time (0 before it runs), e how far in */
  function picture(c, C, t, e) {
    var play = e > 0, u = play ? ease(clamp((t - 0.4) / 1.6, 0, 1)) : 0, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    var night = C.id === 'sweet' || C.id === 'night' || C.id === 'saguaro' || C.id === 'fruit';
    sky(c, night);
    ground(c, night ? '#24402a' : C.id === 'saguaro' ? '#d8b878' : '#6aa84a');
    switch (C.id) {
      case 'grass':
        for (i = 0; i < 7; i++) grass(c, 70 + i * 46, 300, 150 + (i % 3) * 20, (play ? 14 * Math.sin(t * 3 + i) + 12 : 4));
        if (play) { windLines(c, t, e); pollenPuffs(c, 80, 170, t, 40, 300); }
        break;
      case 'conifer':
        pine(c, 130, 300, 200); pine(c, 290, 300, 170);
        if (play) { windLines(c, t, e); pollenPuffs(c, 90, 170, t, 46, 300); }
        break;
      case 'plain':
        catkins(c, 210, 120);
        if (play) { windLines(c, t, e); pollenPuffs(c, 70, 190, t, 40, 300); }
        break;
      case 'landing':
        stem(c, 200, 300, 210, 170, 6); leaf(c, 205, 250, -0.6, 40); leaf(c, 207, 225, 3.6, 36);
        daisy(c, 210, 160, 44, '#f6d02a', '#c88a20', 10);
        if (play) bug(c, 'honeybee', 320 - 110 * u, 90 + 56 * u, 2.6, t, Math.PI * (0.75 - 0.25 * u));
        break;
      case 'tube':
        stem(c, 210, 300, 210, 150, 6); leaf(c, 210, 260, -0.5, 40);
        for (i = 0; i < 8; i++) { var a = i / 8 * TAU; tubeFlower(c, 210 + Math.cos(a) * 26, 140 + Math.sin(a) * 18, a + Math.PI, 30, 18, '#a05ad0', 0.9); }
        c.fillStyle = '#c8a0f0'; circ(c, 210, 140, 16);
        if (play) bug(c, 'monarch', 330 - 120 * u, 80 + 52 * u, 2.2, t, -Math.PI / 2);
        break;
      case 'sweet':
        stem(c, 210, 300, 200, 160, 5); leaf(c, 204, 250, -0.6, 36);
        tubeFlower(c, 160, 130, 0.5, 50, 30, '#f2ece0', 1); tubeFlower(c, 250, 140, Math.PI - 0.5, 50, 30, '#f2ece0', 1);
        c.fillStyle = 'rgba(255,255,230,' + (0.25 + 0.15 * Math.sin(t * 2)).toFixed(3) + ')'; circ(c, 160, 130, 26); circ(c, 250, 140, 26);
        if (play) bug(c, 'hawk_moth', 330 - 100 * u, 70 + 50 * u, 2, t, -Math.PI / 2);
        break;
      case 'red':
        stem(c, 210, 300, 210, 110, 6); leaf(c, 210, 250, -0.5, 40); leaf(c, 210, 220, 3.7, 36);
        for (i = 0; i < 5; i++) tubeFlower(c, 210 + (i % 2 ? 14 : -14), 110 + i * 26, i % 2 ? 0.2 : Math.PI - 0.2, 44, 20, '#d82a3a', 0.6);
        if (play) hummer(c, 330 - 70 * u, 130 + 10 * Math.sin(t * 4), 1.5, t);
        break;
      case 'perch':
        stem(c, 210, 300, 200, 150, 9); leaf(c, 205, 250, -0.6, 44);
        c.fillStyle = '#f0802a'; poly(c, [170, 120, 250, 120, 230, 160, 190, 160]); c.fillStyle = '#c85a1a'; oval(c, 210, 120, 40, 10);
        if (play) hummer(c, 320 - 80 * u, 150 + 4 * Math.sin(t * 4), 1.4, t);
        break;
      case 'trumpet':
        nib(c, '#6a4a2a', 6); c.beginPath(); c.moveTo(20, 300); c.quadraticCurveTo(120, 140, 300, 120); c.stroke();
        leaf(c, 120, 200, -1.2, 40); leaf(c, 200, 140, -0.4, 40); leaf(c, 260, 126, 0.3, 34);
        tubeFlower(c, 150, 150, 0.9, 54, 24, '#e8602a', 0.8); tubeFlower(c, 230, 156, 1.4, 54, 24, '#e8602a', 0.8); tubeFlower(c, 300, 140, 0.3, 50, 24, '#e8602a', 0.8);
        if (play) {
          hummer(c, 350 - 140 * u, 200 - 20 * u, 1.5, t);
          if (u > 0.9) { c.fillStyle = POLLEN; for (i = 0; i < 6; i++) circ(c, 350 - 140 * u - 14 + (i % 3) * 5, 200 - 20 * u - 10 + Math.floor(i / 3) * 4, 1.6); }
        }
        break;
      case 'saguaro':
        cactus(c, 210, 300);
        if (play) bat(c, 340 - 120 * u, 70 + 30 * u, 1.3, t);
        break;
      case 'night':
        stem(c, 210, 300, 210, 180, 7); leaf(c, 210, 260, -0.5, 44);
        c.fillStyle = '#f2eedc'; poly(c, [150, 150, 270, 150, 250, 190, 170, 190]); c.fillStyle = '#e0dcc8'; oval(c, 210, 150, 60, 14);
        c.fillStyle = '#f0d870'; for (i = 0; i < 9; i++) circ(c, 180 + i * 7.5, 148 + (i % 2) * 3, 2.4);
        if (play) bat(c, 340 - 120 * u, 70 + 40 * u, 1.3, t);
        break;
      case 'fruit':
        rect(c, '#7a9a5a', 200, 160, 14, 140);
        leaf(c, 207, 170, -2.6, 110); leaf(c, 207, 170, -0.5, 110);
        nib(c, '#6a7a3a', 4); sline(c, 207, 170, 240, 200);
        c.fillStyle = '#7a3a5a'; oval(c, 246, 218, 13, 22);
        c.fillStyle = '#f0e8c0'; for (i = 0; i < 4; i++) oval(c, 236 + i * 7, 200, 2.2, 6);
        if (play) bat(c, 350 - 80 * u, 80 + 70 * u, 1.2, t);
        break;
    }
    if (play && C.k !== 'wind') {
      c.save(); c.globalAlpha = clamp((t - 1.6) / 0.6, 0, 1);
      label(c, C.k === 'insects' ? (C.id === 'landing' ? 'a bee' : C.id === 'tube' ? 'a butterfly' : 'a moth') : C.k === 'birds' ? 'a hummingbird' : 'a bat', 210, 316);
      c.restore();
    } else if (play) { c.save(); c.globalAlpha = clamp((t - 1.6) / 0.6, 0, 1); label(c, 'pollen on the wind', 210, 316); c.restore(); }
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#2a3a2a'; c.fillRect(0, 0, CW, CH);
    rect(c, '#b8c8a8', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var e = play ? clamp((t - 0.3) / 0.6, 0, 1) : 0;
    picture(c, C, play ? t : 0, e);
    c.restore();
  }

  /* the key at the side: the four carriers, the right one lit up */
  var KEYCOL = { wind: '#c8e4f0', insects: '#f6d02a', birds: '#d82a3a', bats: '#5a4050' };
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Who carries it?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 140 + i * 46, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 20, 156, 40);
      rect(c, KEYCOL[K.id], 440, y - 11, 22, 22);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.short, 526, y + 1, 110);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var PO = GG.Pollinate = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, pollinate: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 113, 300, -1180, 5, true, 2); },
    labelOf: function () { return ['POLLEN', 'pollen flower box']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out who carries the pollen' : 'Tap to look at today\u2019s pollen cards';
    },

    /* ---------- in the world ---------- */
    /* a little box of earth on a stand, with a red tube flower, a yellow
       flower and a tuft of grass. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#8a5a3a'; c.fillRect(-18, -22, 36, 8);
        GG.dr.nib(c, '#4a8a3a', 2); GG.dr.sline(c, -10, -22, -10, -38); GG.dr.sline(c, 2, -22, 2, -34); GG.dr.sline(c, 12, -22, 14, -36); GG.dr.sline(c, 10, -22, 8, -34);
        c.fillStyle = '#d82a3a'; GG.dr.poly(c, [-10, -38, -14, -46, -6, -46]);
        c.fillStyle = '#f6d02a'; c.beginPath(); c.arc(2, -36, 4, 0, TAU); c.fill();
        c.fillStyle = '#c88a20'; c.beginPath(); c.arc(2, -36, 1.6, 0, TAU); c.fill();
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('po-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      GG.dr.cardLabel(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(PO, {
    key: 'pollinate', pre: 'po', per: PER_DAY, order: order, qs: QS, facts: GG.POLLINATE_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Pollen is carried from flower to flower. The shape, colour and smell of a flower give clues to what carries it. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' What carries its pollen?';
    },
    run: 'Watch who comes\u2026', more: 'And a question about pollen:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the pollen flower box: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(PO, { key: 'pollinate', pre: 'po', hint: 'Near here there is a little box of flowers on a stand. What carries the pollen for each card\u2019s flower?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
