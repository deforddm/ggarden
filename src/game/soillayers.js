/* Guin's Garden - v1.180: Which layer of soil?

   A little table with a model of the ground cut open: a block of soil
   under a tuft of grass, with its layers in stripes. Each day three cards
   come up, one at a time, out of fifteen: fallen leaves, a dark layer of
   humus, a layer that is sometimes missing, where roots grow, minerals
   with humus mixed in, darker than below, minerals washing down, clay
   building up, lighter and denser, what the soil formed from, partly
   broken-up rock, under the subsoil, solid rock, not soil at all, and rock
   near the surface or far below. She says which layer it is: the organic
   layer, topsoil, subsoil, parent material or bedrock. Then the picture
   comes alive, and a little cut through the ground shows where the layer
   lies.
   Every fact was checked (December 2026), in the Soil Science Society of
   America's Soils 4 Teachers page "Soil Horizons" and the USDA Natural
   Resources Conservation Service's booklet "From the Surface Down": soils
   have layers called horizons, named O, A, E, B, C and R from the top
   down; the O horizon is mostly organic matter, fresh and decaying leaves,
   needles and twigs, dark with humus, thick in some soils, thin in others
   and missing in some; the A horizon (topsoil) is mostly minerals with
   organic matter mixed in, generally darker than the horizons below, and
   where most roots grow, the most productive layer; the E horizon, found
   in some soils, is often bleached or whitish, having lost clay, iron and
   humus; the B horizon (subsoil) is where minerals washed down from above
   collect, clay often among them, and it is generally lighter coloured,
   denser and lower in organic matter than the topsoil; the C horizon is
   the parent material the soil formed from, partly broken-down rock and
   mineral grains; the R horizon is bedrock, solid rock such as granite,
   basalt, quartzite, limestone or sandstone, under the C horizon and not
   soil, and it can be a few inches under the surface or many feet down;
   tiny living things and the humus they make help hold soil grains
   together; soils form through climate, living things and the shape of
   the land, and their horizons take time to form.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.soillayers = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'o', 'a', 'b', 'c' or
   'r'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3255;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  /* the colours of the layers, top to bottom */
  var COL = { o: '#3a2a1a', a: '#5e4230', b: '#a06c42', c: '#bca27a', r: '#7a7a84' };
  var KINDS = [
    { id: 'o', name: 'Organic layer', short: 'O: organic', secret: 'Leaves and humus on top' },
    { id: 'a', name: 'Topsoil', short: 'A: topsoil', secret: 'Where most roots grow' },
    { id: 'b', name: 'Subsoil', short: 'B: subsoil', secret: 'Things washed down collect' },
    { id: 'c', name: 'Parent material', short: 'C: parent', secret: 'What the soil formed from' },
    { id: 'r', name: 'Bedrock', short: 'R: bedrock', secret: 'Solid rock, not soil' }
  ];
  var CARDS = [
    { id: 'litter', k: 'o', name: 'Fallen leaves', ask: 'The very top layer, made of fresh and rotting leaves, pine needles and twigs.',
      says: 'Organic layer! The O horizon is made of fresh and decaying leaves, needles and twigs.' },
    { id: 'humus', k: 'o', name: 'Dark with humus', ask: 'A layer at the top of the soil, dark because it is full of humus.',
      says: 'Organic layer! The O horizon is dark because of all the humus in it.' },
    { id: 'missing', k: 'o', name: 'Sometimes missing', ask: 'A layer that is thick in some soils, thin in others, and not there at all in some.',
      says: 'Organic layer! The O horizon is thin in some soils, thick in others, and missing in some.' },
    { id: 'roots', k: 'a', name: 'Where roots grow', ask: 'The layer where most roots grow, and usually the best soil for growing plants.',
      says: 'Topsoil! The A horizon is where most roots grow, and it is usually the best layer for plants.' },
    { id: 'mixed', k: 'a', name: 'Minerals and humus', ask: 'Mostly tiny grains of rock, with rotting plant matter mixed in among them.',
      says: 'Topsoil! The A horizon is mostly minerals, with organic matter mixed in.' },
    { id: 'darker', k: 'a', name: 'Darker than below', ask: 'A layer of mineral grains that is darker than the layers underneath it.',
      says: 'Topsoil! Topsoil is usually darker than the layers below it, because of the humus in it.' },
    { id: 'collect', k: 'b', name: 'Washed down here', ask: 'A layer where minerals washed down by water from the layers above pile up.',
      says: 'Subsoil! Minerals washed down from the layers above collect in the B horizon.' },
    { id: 'clay', k: 'b', name: 'Clay builds up', ask: 'A layer where clay, carried down from higher up, has built up.',
      says: 'Subsoil! Clay washed down from above often builds up in the B horizon.' },
    { id: 'lighter', k: 'b', name: 'Lighter and denser', ask: 'A layer lighter in colour and more tightly packed than the topsoil, with less plant matter in it.',
      says: 'Subsoil! The B horizon is usually lighter in colour, denser, and has less organic matter than the topsoil.' },
    { id: 'formed', k: 'c', name: 'What soil came from', ask: 'The material that the soil above it formed from.',
      says: 'Parent material! The C horizon is the deposit that the soil above it formed from.' },
    { id: 'broken', k: 'c', name: 'Broken-up rock', ask: 'Pieces of partly broken-down rock, with mineral grains between them.',
      says: 'Parent material! The C horizon is partly broken-down parent material and mineral grains.' },
    { id: 'between', k: 'c', name: 'Above the bedrock', ask: 'The layer under the subsoil and just above the solid rock.',
      says: 'Parent material! The C horizon lies under the subsoil, and the bedrock is under it.' },
    { id: 'solid', k: 'r', name: 'Solid rock', ask: 'Solid rock such as granite, basalt, limestone or sandstone, at the very bottom.',
      says: 'Bedrock! The R horizon is solid rock, like granite, basalt, limestone or sandstone.' },
    { id: 'notsoil', k: 'r', name: 'Not soil at all', ask: 'The lowest layer, which is not soil at all.',
      says: 'Bedrock! Bedrock lies under the C horizon, and it is not soil.' },
    { id: 'deep', k: 'r', name: 'Near or far down', ask: 'Rock that is just under the surface in some places, and far underground in others.',
      says: 'Bedrock! Bedrock can be within a few inches of the surface, or many feet below it.' }
  ];
  var RUN = 3.2, HOLD = 2.4;
  var QS = [
    { id: 'bottom', q: 'Which layer is at the very bottom?',
      opts: ['Bedrock', 'Topsoil', 'Leaf litter'], right: 0,
      why: 'Bedrock, the R horizon, is the lowest layer, under the C horizon.' },
    { id: 'roots', q: 'In which layer do most roots grow?',
      opts: ['Topsoil', 'Bedrock', 'Subsoil'], right: 0,
      why: 'Most roots grow in the A horizon, the topsoil.' },
    { id: 'humus', q: 'Why is the organic layer dark?',
      opts: ['It is full of humus', 'It is wet', 'It is in shadow'], right: 0,
      why: 'The O horizon is dark because of all the humus in it.' },
    { id: 'clay', q: 'What often builds up in the subsoil?',
      opts: ['Clay washed down from above', 'Snow', 'Seawater'], right: 0,
      why: 'Clay and minerals washed down from above often build up in the B horizon.' },
    { id: 'notsoil', q: 'Which layer is not soil at all?',
      opts: ['Bedrock', 'Topsoil', 'Subsoil'], right: 0,
      why: 'The R horizon is bedrock, solid rock, and it is not soil.' },
    { id: 'letters', q: 'Soil layers are called horizons, and named with...',
      opts: ['letters', 'colours of the rainbow', 'days of the week'], right: 0,
      why: 'Soil horizons are named with letters: O, A, E, B, C and R, from the top down.' },
    { id: 'time', q: 'What do soil layers need to form?',
      opts: ['Time', 'Darkness', 'Snow'], right: 0,
      why: 'Soil horizons take time to form.' },
    { id: 'parent', q: 'The C horizon is the material the soil...',
      opts: ['formed from', 'floats on', 'was painted with'], right: 0,
      why: 'The C horizon is the parent material, the deposit the soil above it formed from.' }
  ];
  GG.SOILLAYER_FACTS = [
    'Soil is made of layers called horizons. From the top down they are named with letters: O, A, E, B, C and R.',
    'The O horizon is made of fresh and decaying leaves, needles and twigs. It is dark because of all the humus in it.',
    'The A horizon, the topsoil, is mostly minerals with organic matter mixed in. Most roots grow there.',
    'The E horizon, found in some soils, is often pale, because clay, iron and humus have washed out of it.',
    'The B horizon, the subsoil, is where minerals and clay washed down from above collect. It is usually lighter and denser than topsoil.',
    'The C horizon is the parent material: partly broken-down rock and mineral grains, which the soil formed from.',
    'The R horizon is bedrock, solid rock such as granite, basalt, limestone or sandstone. It is not soil.',
    'Tiny living things in the soil make humus, which helps hold the grains of soil together.',
    'Soils form through climate, living things and the shape of the land, and their layers take time to form.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('soillayers', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w || 4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * 8, y1 + Math.sin(a) * 8, x1 + Math.cos(a + 2.4) * 10, y1 + Math.sin(a + 2.4) * 10, x1 + Math.cos(a - 2.4) * 10, y1 + Math.sin(a - 2.4) * 10]);
  }
  /* specks of grain over a patch, from a fixed pattern */
  function grains(c, x, y, w, h, n, cols, r) {
    for (var i = 0; i < n; i++) { c.fillStyle = cols[i % cols.length]; circ(c, x + (i * 53 % 997) / 997 * w, y + (i * 31 % 991) / 991 * h, (r || 2) * (0.6 + (i % 3) * 0.3)); }
  }
  function leaf(c, x, y, a, col) {
    c.save(); c.translate(x, y); c.rotate(a);
    c.fillStyle = col; c.beginPath(); c.moveTo(-12, 0); c.quadraticCurveTo(0, -8, 12, 0); c.quadraticCurveTo(0, 8, -12, 0); c.fill();
    nib(c, 'rgba(60,30,10,0.6)', 1); sline(c, -12, 0, 12, 0);
    c.restore();
  }
  function grass(c, x, y, w) {
    nib(c, '#5a9a3a', 2);
    for (var i = 0; i < w / 6; i++) { var gx = x + i * 6; sline(c, gx, y, gx + (i % 3 - 1) * 3, y - 8 - (i % 4) * 2); }
  }
  /* a cut through the ground, its five layers (and the E layer, thin), at x, from y down, w wide, h tall;
     on is the layer to light up */
  var BANDS = [['o', 0.08], ['a', 0.22], ['e', 0.06], ['b', 0.24], ['c', 0.18], ['r', 0.22]];
  function profile(c, x, y, w, h, on, glow) {
    var yy = y;
    for (var i = 0; i < BANDS.length; i++) {
      var id = BANDS[i][0], bh = BANDS[i][1] * h;
      c.fillStyle = id === 'e' ? '#cdbfa2' : COL[id]; c.fillRect(x, yy, w, bh + 0.5);
      if (on === id && glow > 0) { nib(c, 'rgba(255,214,90,' + glow.toFixed(3) + ')', 3); c.strokeRect(x + 1.5, yy + 1.5, w - 3, bh - 3); }
      yy += bh;
    }
    grass(c, x + 2, y, w - 4);
  }
  function crack(c, x, y, len, a, t) {
    nib(c, '#3a3a40', 2); c.beginPath(); c.moveTo(x, y);
    for (var i = 1; i <= 5; i++) { var f = i / 5; c.lineTo(x + Math.cos(a) * len * f + (i % 2 ? 4 : -4), y + Math.sin(a) * len * f); }
    c.stroke();
  }

  /* each card's picture; t is the time (0 before it runs), e how far in */
  function picture(c, C, t, e) {
    var i, u, x, y, play = e > 0, tt = play ? t : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    switch (C.id) {
      case 'litter':
        rect(c, '#4a3422', 10, 40, 400, 296);
        for (i = 0; i < 26; i++) leaf(c, 30 + (i * 67) % 370, 60 + (i * 43) % 260, i * 0.7, ['#c8782a', '#a8502a', '#d8a83a', '#7a5a2a'][i % 4]);
        nib(c, '#6a4a2a', 3); for (i = 0; i < 6; i++) { x = 40 + i * 64; sline(c, x, 90 + (i % 3) * 70, x + 40, 110 + (i % 3) * 70); }
        nib(c, '#5a7a3a', 1.5); for (i = 0; i < 20; i++) { x = 20 + (i * 37) % 380; y = 70 + (i * 59) % 250; sline(c, x, y, x + 14, y - 5); }
        if (play) for (i = 0; i < 4; i++) { u = (t * 0.35 + i / 4) % 1; leaf(c, 60 + i * 90 + Math.sin(t * 2 + i) * 20, 40 + u * 120, t + i, '#e0902a'); }
        break;
      case 'humus':
        rect(c, '#2e2016', 10, 40, 400, 296);
        grains(c, 10, 40, 400, 296, 160, ['#3e2c1e', '#241810', '#4a3424'], 3);
        /* a magnifying glass over it */
        x = 260; y = 170;
        c.fillStyle = 'rgba(90,64,40,0.95)'; circ(c, x, y, 70);
        grains(c, x - 60, y - 60, 120, 120, 40, ['#6a4a2a', '#8a6a3a', '#2a1a10'], 5);
        if (play) for (i = 0; i < 10; i++) { c.fillStyle = 'rgba(255,220,140,' + (0.5 * e * (0.5 + 0.5 * Math.sin(t * 3 + i))).toFixed(3) + ')'; circ(c, x - 50 + (i * 23) % 100, y - 40 + (i * 37) % 80, 3); }
        nib(c, '#c8c8d0', 8); c.beginPath(); c.arc(x, y, 72, 0, TAU); c.stroke();
        nib(c, '#8a5a2a', 14); sline(c, x + 52, y + 52, x + 100, y + 100);
        if (play) { c.fillStyle = 'rgba(255,240,210,' + e.toFixed(3) + ')'; cfont(c, '800 18px Nunito, sans-serif'); c.fillText('humus', 110, 80); }
        break;
      case 'missing':
        rect(c, '#dfe9f2', 10, 40, 400, 296);
        for (i = 0; i < 3; i++) {
          x = 40 + i * 125; var th = [46, 14, 0][i];
          c.fillStyle = COL.o; c.fillRect(x, 90, 90, th);
          c.fillStyle = COL.a; c.fillRect(x, 90 + th, 90, 90);
          c.fillStyle = COL.b; c.fillRect(x, 180 + th, 90, 110 - th);
          grass(c, x + 2, 90, 86);
          c.fillStyle = '#3a3a3a'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText(['thick', 'thin', 'none'][i], x + 45, 316);
        }
        if (play) { nib(c, 'rgba(240,176,48,' + e.toFixed(3) + ')', 3); for (i = 0; i < 2; i++) c.strokeRect(40 + i * 125 - 3, 87, 96, [46, 14][i] + 6); }
        break;
      case 'roots':
        rect(c, '#bfe3f6', 10, 40, 400, 70); rect(c, COL.a, 10, 110, 400, 226);
        grains(c, 10, 110, 400, 226, 90, ['#6e5038', '#4a3424'], 2.5);
        grass(c, 12, 110, 396);
        u = play ? ease(clamp((t - 0.1) / 2.4, 0, 1)) : 0.4;
        nib(c, '#e8d8b8', 3);
        for (i = 0; i < 5; i++) {
          x = 60 + i * 75;
          c.beginPath(); c.moveTo(x, 110);
          for (var j = 1; j <= 8; j++) c.lineTo(x + Math.sin(j * 1.3 + i) * 12, 110 + j * 24 * u);
          c.stroke();
          sline(c, x + Math.sin(1.3 * 3 + i) * 12, 110 + 72 * u, x + 30, 110 + 100 * u);
          /* a little plant on top */
          c.fillStyle = '#4a9a3a'; oval(c, x - 8, 96, 9, 5, -0.5); oval(c, x + 8, 96, 9, 5, 0.5); nib(c, '#4a8a2a', 2); sline(c, x, 110, x, 92);
        }
        break;
      case 'mixed':
        rect(c, '#e8e0d0', 10, 40, 400, 296);
        c.fillStyle = 'rgba(120,90,60,0.25)'; circ(c, 210, 188, 130);
        grains(c, 90, 70, 240, 236, 120, ['#b8a888', '#9a8a6a', '#c8b898', '#8a8a8a'], 5);
        u = play ? clamp((t - 0.2) / 2, 0, 1) : 0.3;
        for (i = 0; i < Math.round(40 * u); i++) { c.fillStyle = '#2e2016'; circ(c, 100 + (i * 71) % 220, 80 + (i * 43) % 216, 3.5); }
        if (play) { c.fillStyle = 'rgba(60,40,20,' + e.toFixed(3) + ')'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('rock grains', 230, 62); c.fillText('+ rotting plants', 330, 320); }
        break;
      case 'darker':
        rect(c, '#bfe3f6', 10, 40, 400, 50);
        rect(c, COL.a, 10, 90, 400, 110); rect(c, COL.b, 10, 200, 400, 136);
        grains(c, 10, 90, 400, 110, 60, ['#3e2c1e', '#6e5038'], 2.5); grains(c, 10, 200, 400, 136, 50, ['#b88050', '#8a5a34'], 2.5);
        grass(c, 12, 90, 396);
        if (play) { arrow(c, 360, 230, 360, 130, 'rgba(255,255,255,' + (0.9 * e).toFixed(3) + ')', 4); c.fillStyle = 'rgba(255,255,255,' + e.toFixed(3) + ')'; cfont(c, '800 17px Nunito, sans-serif'); c.fillText('darker', 300, 150); c.fillText('lighter', 300, 290); }
        break;
      case 'collect':
        rect(c, COL.a, 10, 40, 400, 110); rect(c, '#cdbfa2', 10, 150, 400, 30); rect(c, COL.b, 10, 180, 400, 156);
        grains(c, 10, 40, 400, 110, 40, ['#3e2c1e'], 2.5);
        u = play ? clamp((t - 0.1) / 2.6, 0, 1) : 0;
        for (i = 0; i < 18; i++) { var f = clamp(u * 1.6 - (i % 6) * 0.1, 0, 1); x = 30 + i * 21; y = 60 + f * (200 + (i % 4) * 14); c.fillStyle = i % 2 ? '#e0b070' : '#c86a3a'; circ(c, x, y, 4); }
        if (play) for (i = 0; i < 4; i++) { var w2 = (t * 0.6 + i / 4) % 1; arrow(c, 60 + i * 95, 60 + w2 * 80, 60 + i * 95, 80 + w2 * 80, 'rgba(120,180,240,' + (0.8 * e).toFixed(3) + ')', 3); }
        break;
      case 'clay':
        rect(c, COL.a, 10, 40, 400, 90); rect(c, COL.b, 10, 130, 400, 206);
        u = play ? clamp((t - 0.2) / 2.2, 0, 1) : 0.2;
        c.fillStyle = '#b85a3a'; for (i = 0; i < Math.round(30 + 50 * u); i++) oval(c, 20 + (i * 47) % 380, 200 + (i * 29) % 120, 9, 4, (i % 5) * 0.4);
        nib(c, 'rgba(120,180,240,0.8)', 2); for (i = 0; i < 10; i++) { y = 50 + ((i * 23 + tt * 60) % 150); sline(c, 30 + i * 38, y, 30 + i * 38, y + 10); }
        if (play) { c.fillStyle = 'rgba(255,240,220,' + e.toFixed(3) + ')'; cfont(c, '800 17px Nunito, sans-serif'); c.fillText('clay builds up', 210, 320); }
        break;
      case 'lighter':
        rect(c, '#e8e0d0', 10, 40, 400, 296);
        /* two blocks of soil side by side */
        rect(c, COL.a, 50, 110, 140, 140); grains(c, 50, 110, 140, 140, 40, ['#2e2016', '#3a5a2a'], 3);
        rect(c, COL.b, 230, 110, 140, 140); grains(c, 230, 110, 140, 140, 90, ['#b8804a', '#8a5a34'], 2);
        nib(c, '#3a3a3a', 2); c.strokeRect(50, 110, 140, 140); c.strokeRect(230, 110, 140, 140);
        c.fillStyle = '#3a3a3a'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('topsoil', 120, 290);
        if (play) { c.fillStyle = 'rgba(58,58,58,' + e.toFixed(3) + ')'; c.fillText('lighter, packed tight', 300, 290); u = Math.sin(t * 3) * 3; arrow(c, 300, 70 + u, 300, 100 + u, 'rgba(60,60,60,' + e.toFixed(3) + ')', 3); }
        break;
      case 'formed':
        rect(c, '#e8e0d0', 10, 40, 400, 296);
        c.fillStyle = COL.c; poly(c, [40, 300, 80, 200, 160, 180, 190, 300]);
        nib(c, '#7a6a4a', 2); crack(c, 90, 210, 70, 1.2, tt); crack(c, 140, 200, 80, 1.6, tt);
        u = play ? clamp((t - 0.2) / 2.2, 0, 1) : 0;
        arrow(c, 210, 240, 260, 240, 'rgba(90,70,40,0.9)', 4);
        c.fillStyle = COL.a; c.beginPath(); c.moveTo(280, 300); c.quadraticCurveTo(330, 300 - 80 * (0.4 + 0.6 * u), 390, 300); c.fill();
        grains(c, 290, 250, 90, 50, 30, ['#3e2c1e', '#8a6a4a'], 2);
        c.fillStyle = '#3a3a3a'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('rock', 115, 320); c.fillText('soil', 335, 320);
        break;
      case 'broken':
        rect(c, '#d8ccb0', 10, 40, 400, 296);
        grains(c, 10, 40, 400, 296, 140, ['#c8b890', '#a89870', '#e0d4b4'], 2.5);
        u = play ? clamp((t - 0.2) / 2, 0, 1) : 0;
        for (i = 0; i < 9; i++) {
          x = 50 + (i % 3) * 130; y = 80 + Math.floor(i / 3) * 90;
          c.fillStyle = i % 2 ? '#9a9088' : '#8a8078'; poly(c, [x, y, x + 50, y + 6, x + 60 + u * 6, y + 40, x + 10, y + 50]);
          crack(c, x + 10, y + 10, 40 * (0.3 + 0.7 * u), 0.8, tt);
        }
        break;
      case 'between':
        rect(c, '#e8e0d0', 10, 40, 400, 296);
        profile(c, 150, 60, 120, 270, play ? 'c' : null, e);
        c.fillStyle = '#3a3a3a'; cfont(c, '800 15px Nunito, sans-serif');
        c.fillText('subsoil', 90, 60 + 270 * 0.48); c.fillText('solid rock', 90, 60 + 270 * 0.89); cfont(c, '800 26px Nunito, sans-serif'); c.fillText('?', 310, 60 + 270 * 0.69 + 8);
        break;
      case 'solid':
        rect(c, '#d8dde2', 10, 40, 400, 296);
        var RK = [['granite', '#c8a8a0'], ['basalt', '#4a4a50'], ['limestone', '#e0d8c0'], ['sandstone', '#d8a870']];
        for (i = 0; i < 4; i++) {
          x = 30 + (i % 2) * 190; y = 60 + Math.floor(i / 2) * 140;
          rect(c, RK[i][1], x, y, 170, 110);
          grains(c, x, y, 170, 110, 40, i === 0 ? ['#3a3a3a', '#e8e0e0', '#b89080'] : ['rgba(0,0,0,0.15)', 'rgba(255,255,255,0.2)'], 2);
          if (play) { rect(c, 'rgba(255,255,255,' + (0.85 * e).toFixed(3) + ')', x + 20, y + 40, 130, 28); c.fillStyle = 'rgba(40,40,40,' + e.toFixed(3) + ')'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText(RK[i][0], x + 85, y + 59); }
        }
        break;
      case 'notsoil':
        rect(c, '#bfe3f6', 10, 40, 400, 60); rect(c, COL.c, 10, 100, 400, 80); rect(c, COL.r, 10, 180, 400, 156);
        for (i = 0; i < 6; i++) { nib(c, '#5a5a62', 2); sline(c, 20 + i * 70, 200 + (i % 2) * 40, 70 + i * 70, 230 + (i % 2) * 30); }
        /* a spade that cannot dig in */
        u = play ? Math.abs(Math.sin(t * 4)) * 14 : 0;
        x = 210; y = 150 - u;
        nib(c, '#8a5a2a', 6); sline(c, x, y - 90, x, y);
        c.fillStyle = '#b8bcc4'; poly(c, [x - 16, y, x + 16, y, x + 12, y + 28, x - 12, y + 28]);
        if (play && u < 3) { nib(c, 'rgba(255,255,255,0.9)', 2); for (i = 0; i < 4; i++) { var a = -Math.PI / 2 + (i - 1.5) * 0.5; sline(c, x + Math.cos(a) * 30, y + 40 + Math.sin(a) * 30, x + Math.cos(a) * 44, y + 40 + Math.sin(a) * 44); } }
        if (play) { c.fillStyle = 'rgba(255,255,255,' + e.toFixed(3) + ')'; cfont(c, '800 17px Nunito, sans-serif'); c.fillText('clang!', 300, 230); }
        break;
      default:
        rect(c, '#bfe3f6', 10, 40, 400, 296);
        /* two places side by side: rock close under the grass, and rock far down */
        rect(c, COL.a, 76, 90, 130, 30); rect(c, COL.r, 76, 120, 130, 210); grass(c, 78, 90, 126);
        rect(c, COL.a, 250, 90, 130, 60); rect(c, COL.b, 250, 150, 130, 90); rect(c, COL.c, 250, 240, 130, 60); rect(c, COL.r, 250, 300, 130, 30); grass(c, 252, 90, 126);
        if (play) {
          arrow(c, 222, 90, 222, 116, 'rgba(60,60,60,' + e.toFixed(3) + ')', 3); arrow(c, 396, 90, 396, 296, 'rgba(60,60,60,' + e.toFixed(3) + ')', 3);
          c.fillStyle = 'rgba(40,40,40,' + e.toFixed(3) + ')'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('near', 141, 70); c.fillText('far down', 315, 70);
        }
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#5a3f28'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8b090', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    var e = play ? clamp((t - 0.3) / 0.6, 0, 1) : 0;
    picture(c, C, play ? t : 0, e);
    /* once answered, a little cut through the ground in the corner shows where the layer lies */
    if (e > 0 && C.id !== 'between') { c.globalAlpha = e; rect(c, 'rgba(255,255,255,0.85)', 14, 44, 44, 140); profile(c, 18, 50, 36, 130, C.k, 1); c.globalAlpha = 1; }
    c.restore();
  }

  /* the key at the side: the five layers, each with its colour, the one it is lit up */
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which layer?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 132 + i * 40, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 18, 156, 36);
      rect(c, COL[K.id], 440, y - 11, 26, 22);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.fillText(K.short, 528, y + 1, 110);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var SZ = GG.SoilLayers = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, soillayers: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 107, 300, -1180, 5, true, 2); },
    labelOf: function () { return ['SOIL', 'soil layers model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out which layer of soil' : 'Tap to look at today\u2019s soil layer cards';
    },

    /* ---------- in the world ---------- */
    /* a little table with a block of ground cut open: grass on top, the layers in stripes below. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        var y = -38, H = [3, 5, 5, 4, 4], ids = ['o', 'a', 'b', 'c', 'r'];
        for (var i = 0; i < 5; i++) { c.fillStyle = COL[ids[i]]; c.fillRect(-12, y, 24, H[i]); y += H[i]; }
        c.fillStyle = '#5aa83a'; c.fillRect(-12, -40, 24, 2.5);
        GG.dr.nib(c, '#4a8a2a', 1.2); for (i = 0; i < 6; i++) GG.dr.sline(c, -11 + i * 4.4, -40, -10 + i * 4.4, -44 - (i % 2) * 1.5);
        GG.dr.nib(c, 'rgba(0,0,0,0.35)', 0.8); c.strokeRect(-12, -40, 24, 23);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('sz-stage');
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
  GG.pickTable(SZ, {
    key: 'soillayers', pre: 'sz', per: PER_DAY, order: order, qs: QS, facts: GG.SOILLAYER_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Soil comes in layers. From the top down: the organic layer, topsoil, subsoil, parent material and bedrock. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which layer is it?';
    },
    run: 'Watch the ground\u2026', more: 'And a question about soil layers:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the soil layers model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(SZ, { key: 'soillayers', pre: 'sz', hint: 'Near here there is a little model of the ground cut open, with the soil\u2019s layers in stripes. Which layer is each card about?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
