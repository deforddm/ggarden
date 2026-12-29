/* Guin's Garden - v1.418: Kew, Versailles, Keukenhof or Butchart?

   A famous gardens board, four of the world's best-known gardens: on the
   left of the card, a picture of something about one of them: Kew Gardens
   (its Great Pagoda of 1762, ten storeys with eight dragons on each; a
   walkway 18 metres up in the treetops; the Temperate House, the largest
   glasshouse left from Victorian times), the gardens of Versailles (its
   Grand Canal, 1,500 metres long, dug from 1668 to 1671 and used for
   boating parties; 55 fountains with 620 jets; orange trees kept indoors
   in its Orangery through the winter), Keukenhof (7 million bulbs planted
   each autumn by 40 gardeners; open to everyone for just eight weeks each
   spring, for its tulips; once a castle's kitchen garden) or the Butchart
   Gardens (its Sunken Garden made in a worked-out limestone quarry,
   finished in 1921; a Rose Garden of 2,500 plants of 280 kinds; tennis
   courts made into an Italian garden in 1926); on the right, four little
   windows, where the card's one lights up in gold and comes to life: the
   storeys of Kew's pagoda light up one by one to the top, Versailles'
   fountains leap up and fall back, Keukenhof's tulips open row by row,
   and the bare quarry at Butchart fills with green and flowers. Each day
   three cards come up, one at a time, out of twelve, and she says which
   garden it is about. The plant boards have flowers, leaves, roots and
   record trees, but none is about famous gardens.
   Checked (December 2026):
   - Wikipedia, Kew Gardens and Royal Botanic Gardens, Kew: in south-west
     London, on 132 hectares; it formally started in 1759; a World Heritage
     Site since 2003; the Palm House, built from 1844 to 1848; the Temperate
     House, the world's largest surviving Victorian glass structure, 4,880
     square metres and 19 metres high; the Great Pagoda, finished in 1762,
     50 m high, with ten storeys and eight dragons on each, eighty in all,
     of wood painted gold; the Treetop Walkway, a 200 metre walk 18 metres
     above the ground; the Waterlily House, first built for the giant
     waterlily Victoria amazonica; the Millennium Seed Bank holds over 2.4
     billion seeds from nearly 40,000 species, with partners in more than
     95 countries.
   - Wikipedia, Gardens of Versailles: some 800 hectares; 55 fountains and
     620 water jets, fed by 35 km of pipes; the Grand Canal, 1,500 m long
     and 62 m wide, built from 1668 to 1671, a place for boating parties,
     with gondolas and gondoliers sent as gifts by the Doge of Venice; the
     Orangery, where orange trees were kept in the winter months; created
     in the 1630s and made much bigger by Louis XIV from 1661; 200,000
     trees and 210,000 flowers planted each year; the Apollo Fountain shows
     the sun god driving his chariot; more than six million visitors a
     year; on the World Heritage List.
   - Wikipedia, Keukenhof: in Lisse, in the Netherlands; also called the
     Garden of Europe; 32 hectares; about 7 million bulbs planted each year,
     by 40 gardeners each autumn, from over 100 growers; open to everyone
     for an eight-week tulip display from mid-March to mid-May; its name
     means kitchen garden, as it was a castle's kitchen garden in the 1400s;
     the park was set up in 1949 and opened in 1950, with over 300,000
     visitors in its first year.
   - Wikipedia, Butchart Gardens: in Brentwood Bay, near Victoria on
     Vancouver Island, in British Columbia, Canada; Robert Pim Butchart
     made cement from the limestone there; when the quarry was worked out,
     Jennie Butchart turned it into the Sunken Garden, finished in 1921; in
     1926 their tennis courts became an Italian garden; the Rose Garden has
     2,500 plants of 280 kinds; the Ross Fountain, from 1964; over a million
     visitors a year; a National Historic Site of Canada; lights and
     decorations at Christmas.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.famousgardens = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(32,48,30,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10395;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'kew', name: 'Kew Gardens', short: 'Kew', secret: 'In London' },
    { id: 'ver', name: 'Versailles', short: 'Versailles', secret: 'In France' },
    { id: 'keu', name: 'Keukenhof', short: 'Keukenhof', secret: 'In the Netherlands' },
    { id: 'but', name: 'Butchart Gardens', short: 'Butchart', secret: 'In Canada' }
  ];
  var CARDS = [
    { id: 'pagoda', k: 'kew', name: 'A tall pagoda', ask: 'Its Great Pagoda, finished in 1762, has ten storeys, with eight dragons of wood painted gold on each.',
      says: 'Kew Gardens! Its pagoda is 50 metres high, and has 80 dragons in all.' },
    { id: 'treetops', k: 'kew', name: 'Up in the treetops', ask: 'A walkway there takes you 200 metres through the trees, 18 metres above the ground.',
      says: 'Kew Gardens! It is in south-west London.' },
    { id: 'glasshouse', k: 'kew', name: 'A giant glasshouse', ask: 'Its Temperate House is the largest glasshouse left from Victorian times, 19 metres high.',
      says: 'Kew Gardens! It has been a World Heritage Site since 2003.' },
    { id: 'grandcanal', k: 'ver', name: 'A canal for boats', ask: 'Its Grand Canal, 1,500 metres long, was dug from 1668 to 1671, and boating parties were held on it.',
      says: 'Versailles! It even had gondolas, sent as a gift from Venice.' },
    { id: 'jets', k: 'ver', name: '620 jets of water', ask: 'It has 55 fountains, with 620 jets of water, fed by 35 km of pipes.',
      says: 'Versailles! On some days, all of its fountains play at once.' },
    { id: 'orangery', k: 'ver', name: 'Orange trees indoors', ask: 'Orange trees are kept inside its Orangery through the winter months.',
      says: 'Versailles! King Louis XIV made its gardens much bigger, from 1661.' },
    { id: 'bulbs', k: 'keu', name: '7 million bulbs', ask: 'Each autumn, 40 gardeners plant about 7 million flower bulbs there.',
      says: 'Keukenhof! It is in the Netherlands, and is famous for its tulips.' },
    { id: 'eightweeks', k: 'keu', name: 'Open eight weeks', ask: 'It opens to everyone for just eight weeks a year, from mid-March to mid-May, when its tulips are out.',
      says: 'Keukenhof! It is also called the Garden of Europe.' },
    { id: 'kitchen', k: 'keu', name: 'A kitchen garden', ask: 'Its name means kitchen garden, because in the 1400s it was the kitchen garden of a castle.',
      says: 'Keukenhof! The park opened to everyone in 1950.' },
    { id: 'quarry', k: 'but', name: 'An old quarry', ask: 'Its Sunken Garden was made in an old quarry, once all of its limestone had been dug out.',
      says: 'Butchart Gardens! Jennie Butchart turned the quarry into a garden, finished in 1921.' },
    { id: 'roses', k: 'but', name: '280 kinds of rose', ask: 'Its Rose Garden has 2,500 rose plants, of 280 kinds.',
      says: 'Butchart Gardens! It is near Victoria, on Vancouver Island.' },
    { id: 'tennis', k: 'but', name: 'No more tennis', ask: 'In 1926, the family who made it took away their tennis courts and made an Italian garden in their place.',
      says: 'Butchart Gardens! More than a million people visit it each year.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'dragonsq', q: 'How many dragons are there on the Great Pagoda at Kew?',
      opts: ['80', '8', '800'], right: 0,
      why: 'Each of its ten storeys has eight dragons, so there are 80 in all.' },
    { id: 'kewcityq', q: 'Which city is Kew Gardens in?',
      opts: ['London', 'Paris', 'Amsterdam'], right: 0,
      why: 'Kew Gardens is in south-west London.' },
    { id: 'louisq', q: 'Which king made the gardens of Versailles much bigger, from 1661?',
      opts: ['Louis XIV', 'Henry VIII', 'Charles II'], right: 0,
      why: 'Louis XIV made the gardens much bigger, from 1661.' },
    { id: 'gondolaq', q: 'Where did the gondolas on the Grand Canal at Versailles come from?',
      opts: ['Venice', 'London', 'Toronto'], right: 0,
      why: 'They were a gift from the Doge of Venice, the leader of Venice.' },
    { id: 'tulipq', q: 'Which flowers is Keukenhof most famous for?',
      opts: ['Tulips', 'Sunflowers', 'Cactus flowers'], right: 0,
      why: 'Keukenhof opens each spring for its tulips.' },
    { id: 'europeq', q: 'What is Keukenhof also called?',
      opts: ['The Garden of Europe', 'The Garden of the World', 'The Garden of Snow'], right: 0,
      why: 'Keukenhof is also called the Garden of Europe.' },
    { id: 'cementq', q: 'What was the stone from the old quarry at Butchart Gardens used for?',
      opts: ['Making cement', 'Making glass', 'Making paper'], right: 0,
      why: 'Robert Pim Butchart made cement from the limestone there.' },
    { id: 'islandq', q: 'Which island are the Butchart Gardens on?',
      opts: ['Vancouver Island', 'Long Island', 'Skye'], right: 0,
      why: 'The Butchart Gardens are near Victoria, on Vancouver Island, in Canada.' }
  ];
  GG.FAMOUSGARDENS_FACTS = [
    'The botanic gardens at Kew formally started in 1759.',
    'The Palm House at Kew was built between 1844 and 1848.',
    'Kew\u2019s Millennium Seed Bank keeps more than 2.4 billion seeds, from nearly 40,000 kinds of plant.',
    'Kew\u2019s Waterlily House was first built for the giant waterlily Victoria amazonica.',
    'The gardens of Versailles cover about 800 hectares, and have 200,000 trees.',
    'At Versailles, 210,000 flowers are planted each year.',
    'The Apollo Fountain at Versailles shows the sun god driving his chariot.',
    'More than six million people visit the gardens of Versailles each year.',
    'Keukenhof covers 32 hectares, in the town of Lisse.',
    'In its first year, 1950, more than 300,000 people visited Keukenhof.',
    'The Butchart Gardens are a National Historic Site of Canada.',
    'At Christmas, lights and decorations fill the Butchart Gardens.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#8ec8f0', SKY1 = '#d4ecfa', GRASS = '#7cbf5a', GRASSD = '#5a9a42', WATER = '#5a9ad0', WATERL = '#a8d4f0',
    STONE = '#e8dcc0', ROCK = '#a8a090', ROCKD = '#8a8274', LEAF = '#4a9a3a', LEAFL = '#6ab85a';
  var TULIPS = ['#e84a5a', '#f0d23a', '#e87ab8', '#f08a3a', '#9a6ad8', '#ffffff'];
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
  function sky(c, x, y, w, h) { backdrop(c, x, y, w, h, SKY0, SKY1); }
  function cloud(c, x, y, s) { c.fillStyle = 'rgba(255,255,255,0.9)'; ell(c, x, y, 16 * s, 7 * s); ell(c, x - 9 * s, y + 2 * s, 9 * s, 5 * s); ell(c, x + 10 * s, y + 1 * s, 10 * s, 6 * s); ell(c, x + 2 * s, y - 4 * s, 9 * s, 6 * s); }
  function ground(c, x, y, w, h) { c.fillStyle = GRASS; c.fillRect(x, y, w, h); c.fillStyle = GRASSD; c.fillRect(x, y, w, 3); }
  /* a round leafy tree, its foot at (x, y), s big */
  function tree(c, x, y, s, col) {
    c.fillStyle = '#6a4a2a'; c.fillRect(x - 3 * s, y - 20 * s, 6 * s, 20 * s);
    c.fillStyle = col || LEAF; circ(c, x, y - 28 * s, 13 * s); c.fillStyle = LEAFL; circ(c, x - 6 * s, y - 32 * s, 7 * s); circ(c, x + 6 * s, y - 25 * s, 7 * s);
  }
  /* Kew's Great Pagoda, its foot at (x, y), s big: ten storeys, each a
     little smaller, with curved roofs and a gold dragon at each corner;
     lit storeys, from the bottom, shine gold */
  function pagoda(c, x, y, s, lit) {
    var h = 9 * s, w0 = 26 * s, i;
    for (i = 0; i < 10; i++) {
      var w = w0 * (1 - i * 0.055), yb = y - i * h, on = lit !== undefined && i < lit;
      c.fillStyle = on ? '#ffe6a0' : '#f0e2c8'; c.fillRect(x - w * 0.36, yb - h * 0.72, w * 0.72, h * 0.72);
      c.fillStyle = on ? '#e8b832' : '#c8a070'; for (var k = -1; k <= 1; k++) c.fillRect(x + k * w * 0.2 - w * 0.04, yb - h * 0.58, w * 0.08, h * 0.4);
      c.fillStyle = '#3a8a6a'; c.beginPath(); c.moveTo(x - w * 0.62, yb - h * 0.62); c.quadraticCurveTo(x, yb - h * 1.08, x + w * 0.62, yb - h * 0.62); c.quadraticCurveTo(x, yb - h * 0.8, x - w * 0.62, yb - h * 0.62); c.fill();
      c.fillStyle = GOLD; circ(c, x - w * 0.6, yb - h * 0.66, Math.max(0.8, 1.3 * s)); circ(c, x + w * 0.6, yb - h * 0.66, Math.max(0.8, 1.3 * s));
    }
    c.fillStyle = GOLD; c.fillRect(x - 0.8 * s, y - 10 * h - 5 * s, 1.6 * s, 6 * s); circ(c, x, y - 10 * h - 5 * s, 1.6 * s);
  }
  /* a glasshouse, its foot middle at (x, y), w wide and h tall at its middle */
  function glasshouse(c, x, y, w, h) {
    var wing = h * 0.62;
    c.fillStyle = 'rgba(200,232,248,0.92)';
    c.fillRect(x - w / 2, y - wing, w, wing); poly(c, [[x - w / 2, y - wing], [x - w * 0.3, y - wing - h * 0.12], [x + w * 0.3, y - wing - h * 0.12], [x + w / 2, y - wing]]); c.fill();
    c.fillRect(x - w * 0.16, y - h, w * 0.32, h - wing); poly(c, [[x - w * 0.18, y - h], [x, y - h * 1.16], [x + w * 0.18, y - h]]); c.fill();
    /* palms and ferns inside, seen through the glass */
    for (var i = 0; i < 5; i++) { var px = x - w * 0.36 + i * w * 0.18, ph = wing * (0.55 + (i % 2) * 0.25); nib(c, 'rgba(120,90,60,0.7)', Math.max(1, w / 110)); sline(c, px, y, px, y - ph);
      c.fillStyle = 'rgba(70,150,70,0.75)'; for (var j = 0; j < 5; j++) { var a = -Math.PI / 2 + (j - 2) * 0.55; ell(c, px + Math.cos(a) * w * 0.05, y - ph + Math.sin(a) * w * 0.03, w * 0.06, w * 0.018, a); } }
    nib(c, 'rgba(255,255,255,0.95)', Math.max(1, w / 80)); c.strokeRect(x - w / 2, y - wing, w, wing); c.strokeRect(x - w * 0.16, y - h, w * 0.32, h - wing);
    nib(c, 'rgba(255,255,255,0.45)', Math.max(0.6, w / 160)); for (i = 1; i < 4; i++) sline(c, x - w / 2 + i * w / 4, y - wing, x - w / 2 + i * w / 4, y);
  }
  /* a fountain in a round stone basin, its middle at (x, y), s big, its jets
     h high (0 to 1) */
  function fountain(c, x, y, s, h) {
    c.fillStyle = STONE; ell(c, x, y, 28 * s, 8 * s); c.fillStyle = WATER; ell(c, x, y - 1 * s, 24 * s, 6 * s);
    var jh = (h === undefined ? 1 : h) * 30 * s;
    nib(c, 'rgba(232,244,252,0.95)', Math.max(1, 2.2 * s));
    if (jh > 0.5) {
      sline(c, x, y - 1 * s, x, y - 1 * s - jh);
      [-1, 1].forEach(function (d) { c.beginPath(); c.moveTo(x, y - 1 * s - jh * 0.6); c.quadraticCurveTo(x + d * 12 * s, y - 1 * s - jh * 1.0, x + d * 18 * s, y - 2 * s); c.stroke(); });
      c.fillStyle = 'rgba(232,244,252,0.9)'; circ(c, x, y - 1 * s - jh, 2.4 * s);
    }
  }
  /* a gondola, its middle at (x, y), s big, with its gondolier standing at the back */
  function gondola(c, x, y, s) {
    c.fillStyle = '#22222a'; c.beginPath(); c.moveTo(x - 30 * s, y - 8 * s); c.quadraticCurveTo(x - 20 * s, y + 3 * s, x, y + 3 * s); c.quadraticCurveTo(x + 22 * s, y + 3 * s, x + 32 * s, y - 10 * s); c.lineTo(x + 30 * s, y - 2 * s); c.quadraticCurveTo(x, y + 8 * s, x - 28 * s, y - 2 * s); c.closePath(); c.fill();
    c.fillStyle = '#c84a4a'; c.fillRect(x - 6 * s, y - 4 * s, 12 * s, 4 * s);
    c.fillStyle = '#3a3a4a'; c.fillRect(x + 15 * s, y - 16 * s, 5 * s, 14 * s); c.fillStyle = '#e0b088'; circ(c, x + 17.5 * s, y - 19 * s, 3 * s);
    nib(c, '#8a5a32', 1.4 * s); sline(c, x + 12 * s, y - 14 * s, x + 26 * s, y + 6 * s);
  }
  /* a little orange tree in a square wooden box, its foot at (x, y), s big */
  function orangeTree(c, x, y, s) {
    c.fillStyle = '#3a6a8a'; c.fillRect(x - 9 * s, y - 12 * s, 18 * s, 12 * s); c.fillStyle = '#5a8aaa'; c.fillRect(x - 9 * s, y - 12 * s, 18 * s, 2 * s);
    c.fillStyle = '#6a4a2a'; c.fillRect(x - 1.5 * s, y - 24 * s, 3 * s, 12 * s);
    c.fillStyle = LEAF; circ(c, x, y - 32 * s, 12 * s); c.fillStyle = LEAFL; circ(c, x - 4 * s, y - 35 * s, 6 * s);
    c.fillStyle = '#f0902a'; [[-6, -30], [4, -37], [6, -27], [-2, -40], [-7, -37]].forEach(function (o) { circ(c, x + o[0] * s, y + o[1] * s, 2.1 * s); });
  }
  /* a tulip, its foot at (x, y), s big, its flower col, opened by o (0 a
     green bud to 1 open) */
  function tulip(c, x, y, s, col, o) {
    o = o === undefined ? 1 : o;
    nib(c, '#3a8a3a', Math.max(1, 1.6 * s)); sline(c, x, y, x, y - 16 * s);
    c.fillStyle = '#5aa84a'; ell(c, x - 3 * s, y - 6 * s, 1.8 * s, 5 * s, -0.4);
    var fy = y - 16 * s, r = (2.5 + o * 2.5) * s;
    c.fillStyle = o < 0.2 ? '#7ac85a' : col;
    c.beginPath(); c.moveTo(x - r, fy - r * 1.4); c.lineTo(x - r * 0.4, fy - r * 0.9); c.lineTo(x, fy - r * 1.5); c.lineTo(x + r * 0.4, fy - r * 0.9); c.lineTo(x + r, fy - r * 1.4); c.quadraticCurveTo(x + r, fy, x, fy); c.quadraticCurveTo(x - r, fy, x - r, fy - r * 1.4); c.fill();
  }
  /* a flower bulb, its middle at (x, y), s big */
  function bulb(c, x, y, s) {
    c.fillStyle = '#c8945a'; c.beginPath(); c.moveTo(x, y - 9 * s); c.quadraticCurveTo(x + 8 * s, y - 2 * s, x + 6 * s, y + 4 * s); c.quadraticCurveTo(x, y + 6 * s, x - 6 * s, y + 4 * s); c.quadraticCurveTo(x - 8 * s, y - 2 * s, x, y - 9 * s); c.fill();
    nib(c, '#8a6a3a', Math.max(0.8, 0.9 * s)); sline(c, x, y - 7 * s, x, y + 4 * s);
    nib(c, '#f2e6c8', Math.max(0.8, 0.9 * s)); for (var i = -1; i <= 1; i++) sline(c, x + i * 3 * s, y + 5 * s, x + i * 4 * s, y + 8 * s);
  }
  /* a rose bush, its foot at (x, y), s big */
  function roseBush(c, x, y, s, col) {
    c.fillStyle = '#3a7a3a'; ell(c, x, y - 12 * s, 16 * s, 12 * s); c.fillStyle = '#4a8a3a'; ell(c, x - 6 * s, y - 16 * s, 8 * s, 7 * s);
    [[-8, -16], [6, -20], [9, -9], [-2, -8], [-11, -6], [1, -21]].forEach(function (o, i) {
      c.fillStyle = col || (i % 2 ? '#e84a6a' : '#f07a9a'); circ(c, x + o[0] * s, y + o[1] * s, 3.4 * s);
      nib(c, 'rgba(120,20,40,0.5)', Math.max(0.6, 0.8 * s)); c.beginPath(); c.arc(x + o[0] * s, y + o[1] * s, 1.6 * s, 0.4, 4.4); c.stroke();
    });
  }
  /* the walls of a quarry, a hollow from x0 to x1, its rim at y and its floor at fy */
  function quarry(c, x0, x1, y, fy, green) {
    c.fillStyle = ROCK; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + (x1 - x0) * 0.12, fy); c.lineTo(x1 - (x1 - x0) * 0.12, fy); c.lineTo(x1, y); c.closePath(); c.fill();
    c.fillStyle = ROCKD; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + (x1 - x0) * 0.12, fy); c.lineTo(x0 + (x1 - x0) * 0.2, fy); c.lineTo(x0 + (x1 - x0) * 0.06, y); c.closePath(); c.fill();
    /* the ledges left by the digging */
    nib(c, ROCKD, Math.max(1, (fy - y) / 40));
    for (var i = 1; i < 3; i++) { var ly = y + (fy - y) * i / 3, lx = (x1 - x0) * 0.12 * i / 3; sline(c, x0 + lx + (x1 - x0) * 0.04, ly, x1 - lx - (x1 - x0) * 0.02, ly); }
    /* plants that have grown on the ledges, by green (0 to 1) */
    if (green > 0) for (var k = 0; k < 8; k++) if (green > (k + 1) / 9) { var row = 1 + (k % 2), gy = y + (fy - y) * row / 3, gx = x0 + (x1 - x0) * (0.18 + 0.64 * ((k * 0.37) % 1)); c.fillStyle = k % 3 ? GRASS : LEAFL; ell(c, gx, gy - 1, (x1 - x0) * 0.06, (fy - y) * 0.05); }
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'pagoda') {
      sky(c, 18, 54, 184, 248); cloud(c, 160, 90, 1);
      ground(c, 18, 250, 184, 52);
      tree(c, 46, 254, 1.4); tree(c, 176, 254, 1.2);
      pagoda(c, 104, 254, 2.0);
      box(c, '1762', 164, 96, 70);
      tag(c, 'a tall pagoda', 110, 282);
    } else if (id === 'treetops') {
      sky(c, 18, 54, 184, 248);
      /* tree tops all round, and a walkway through them, high above the ground */
      ground(c, 18, 270, 184, 32);
      [[36, 300, 2.6], [96, 304, 2.9], [160, 300, 2.7], [200, 304, 2.4]].forEach(function (T) { tree(c, T[0], T[1], T[2]); });
      c.fillStyle = '#7a8290'; c.fillRect(18, 176, 184, 6); nib(c, '#7a8290', 2); sline(c, 18, 162, 202, 162); for (i = 0; i < 10; i++) sline(c, 24 + i * 20, 162, 24 + i * 20, 176);
      nib(c, '#5a6270', 4); sline(c, 70, 182, 66, 270); sline(c, 150, 182, 154, 270);
      c.fillStyle = '#3a6ad8'; GG.roundRect(c, 104, 146, 10, 18, 3); c.fill(); c.fillStyle = '#e0b088'; circ(c, 109, 140, 5); nib(c, '#3a3a4a', 3); sline(c, 107, 164, 104, 176); sline(c, 111, 164, 114, 176);
      box(c, '18 m up', 110, 90, 90);
      tag(c, 'up in the treetops', 110, 282);
    } else if (id === 'glasshouse') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 236, 184, 66);
      glasshouse(c, 110, 238, 170, 120);
      tag(c, 'a giant glasshouse', 110, 282);
    } else if (id === 'grandcanal') {
      sky(c, 18, 54, 184, 248);
      /* the long canal going far off, with a gondola on it */
      c.fillStyle = GRASS; c.fillRect(18, 150, 184, 152);
      c.fillStyle = WATER; poly(c, [[100, 150], [120, 150], [196, 302], [24, 302]]); c.fill();
      nib(c, 'rgba(255,255,255,0.45)', 1.5); for (i = 0; i < 5; i++) { var wy = 170 + i * 26; sline(c, 110 - (wy - 150) * 0.3, wy, 110 + (wy - 150) * 0.3, wy); }
      [40, 60, 160, 180].forEach(function (tx, j) { tree(c, tx, 170 + (j % 2) * 4, 0.9); });
      gondola(c, 104, 232, 1.8);
      box(c, '1,500 m', 110, 92, 96);
      tag(c, 'a canal for boats', 110, 282);
    } else if (id === 'jets') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 210, 184, 92);
      fountain(c, 110, 236, 2.6, 1);
      fountain(c, 46, 196, 0.8, 1); fountain(c, 174, 196, 0.8, 1);
      box(c, '55 fountains', 110, 88, 140);
      tag(c, '620 jets of water', 110, 282);
    } else if (id === 'orangery') {
      backdrop(c, 18, 54, 184, 248, '#f4ecd8', '#e8dcc0');
      /* inside the orangery: tall arched windows, and orange trees in their boxes */
      for (i = 0; i < 3; i++) { var ax = 50 + i * 60; c.fillStyle = '#c8e4f4'; c.beginPath(); c.moveTo(ax - 18, 196); c.lineTo(ax - 18, 96); c.arc(ax, 96, 18, Math.PI, TAU); c.lineTo(ax + 18, 196); c.closePath(); c.fill(); cloud(c, ax, 120, 0.4); }
      c.fillStyle = '#b48a5a'; c.fillRect(18, 236, 184, 66);
      [50, 110, 170].forEach(function (ox) { orangeTree(c, ox, 248, 2.1); });
      tag(c, 'orange trees indoors', 110, 282);
    } else if (id === 'bulbs') {
      sky(c, 18, 54, 184, 248);
      /* a cut through the soil: rows of bulbs planted in autumn */
      c.fillStyle = '#8a6a4a'; c.fillRect(18, 150, 184, 152); c.fillStyle = '#7a5a3a'; c.fillRect(18, 150, 184, 6);
      for (i = 0; i < 12; i++) bulb(c, 34 + (i % 6) * 30, 190 + Math.floor(i / 6) * 44, 1.6);
      c.fillStyle = '#d88a3a'; ell(c, 150, 148, 8, 3.4, 0.3); c.fillStyle = '#c86a2a'; ell(c, 176, 147, 7, 3, -0.4);
      box(c, '7 million', 80, 96, 110);
      tag(c, '7 million bulbs', 110, 282);
    } else if (id === 'eightweeks') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 200, 184, 102);
      /* a calendar with eight weeks of spring, and tulips below */
      c.fillStyle = '#ffffff'; c.fillRect(46, 70, 128, 96); c.fillStyle = '#d84a4a'; c.fillRect(46, 70, 128, 20); words(c, 'March to May', 110, 80, 15, '#ffffff');
      for (i = 0; i < 8; i++) { c.fillStyle = '#f0d23a'; c.fillRect(56 + (i % 4) * 28, 98 + Math.floor(i / 4) * 30, 22, 22); }
      for (i = 0; i < 9; i++) tulip(c, 28 + i * 21, 250 + (i % 2) * 8, 1.9, TULIPS[i % TULIPS.length], 1);
      tag(c, 'open eight weeks', 110, 282);
    } else if (id === 'kitchen') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 180, 184, 122);
      /* an old castle, and the rows of its garden in front */
      c.fillStyle = '#c8bca0'; c.fillRect(60, 104, 100, 76); c.fillRect(50, 88, 26, 92); c.fillRect(144, 88, 26, 92);
      for (i = 0; i < 3; i++) { c.fillRect(52 + i * 9, 80, 6, 8); c.fillRect(146 + i * 9, 80, 6, 8); }
      c.fillStyle = '#6a5a4a'; c.beginPath(); c.moveTo(98, 180); c.lineTo(98, 152); c.arc(110, 152, 12, Math.PI, TAU); c.lineTo(122, 180); c.fill();
      for (i = 0; i < 4; i++) { c.fillStyle = '#8a6a4a'; c.fillRect(28, 200 + i * 16, 164, 8); for (var k = 0; k < 9; k++) { c.fillStyle = k % 2 ? LEAF : LEAFL; circ(c, 36 + k * 19, 200 + i * 16, 5); } }
      box(c, '1400s', 110, 70, 76);
      tag(c, 'a kitchen garden', 110, 282);
    } else if (id === 'quarry') {
      sky(c, 18, 54, 184, 248);
      c.fillStyle = GRASS; c.fillRect(18, 150, 184, 152);
      /* the old quarry: steep rock walls, and a garden on its floor */
      quarry(c, 26, 194, 156, 262, 0);
      c.fillStyle = GRASS; ell(c, 110, 254, 66, 12);
      for (i = 0; i < 14; i++) { c.fillStyle = TULIPS[i % TULIPS.length]; circ(c, 52 + i * 8.6, 250 + Math.sin(i * 1.7) * 5, 3.6); }
      tree(c, 60, 250, 0.9); tree(c, 162, 248, 1);
      tag(c, 'an old quarry', 110, 282);
    } else if (id === 'roses') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 196, 184, 106);
      /* an arch of roses, and rose bushes all round */
      nib(c, '#5a7a4a', 6); c.beginPath(); c.moveTo(70, 250); c.lineTo(70, 140); c.arc(110, 140, 40, Math.PI, TAU); c.lineTo(150, 250); c.stroke();
      for (i = 0; i < 9; i++) { var a = Math.PI + i * Math.PI / 8; c.fillStyle = i % 2 ? '#e84a6a' : '#f07a9a'; circ(c, 110 + Math.cos(a) * 40, 140 + Math.sin(a) * 40, 6); }
      roseBush(c, 40, 260, 1.6); roseBush(c, 180, 260, 1.6, '#f0d23a'); roseBush(c, 110, 268, 1.4, '#ffffff');
      box(c, '280 kinds', 110, 78, 110);
      tag(c, '280 kinds of rose', 110, 282);
    } else if (id === 'tennis') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 150, 184, 152);
      /* an Italian garden: a long pool with clipped hedges, where tennis was once played */
      c.fillStyle = '#3a7a3a'; GG.roundRect(c, 28, 170, 164, 18, 6); c.fill(); GG.roundRect(c, 28, 240, 164, 18, 6); c.fill();
      c.fillStyle = STONE; c.fillRect(44, 196, 132, 36); c.fillStyle = WATER; c.fillRect(50, 201, 120, 26);
      fountain(c, 110, 212, 0.7, 1);
      /* a racket and a ball, put away */
      c.save(); c.translate(168, 160); c.rotate(1.3);
      nib(c, '#3a3a4a', 3); c.beginPath(); c.ellipse(0, 0, 12, 16, 0, 0, TAU); c.stroke(); c.fillStyle = '#5a5a6a'; c.fillRect(-2, 16, 4, 22);
      c.restore();
      c.fillStyle = '#d8e84a'; circ(c, 132, 158, 6);
      box(c, '1926', 60, 96, 70);
      tag(c, 'no more tennis', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#28382a';
  var IX = { kew: 238, ver: 284, keu: 330, but: 376 }, IY = 86;
  var WX = { kew: 222, ver: 310, keu: 222, but: 310 }, WY = { kew: 140, ver: 140, keu: 206, but: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how many of the pagoda's ten storeys have lit up */
  function storeys(f) { return Math.min(10, Math.floor(clamp(+f || 0, 0, 1) / 0.08)); }
  /* how high the fountains' jets are, from 0 to 1: up, up and down again */
  function leaping(f) { f = clamp(+f || 0, 0, 1); return Math.sin(Math.PI * Math.min(1, f / 0.9)); }
  /* how far open each of the three rows of tulips is, the front row first */
  function opening(f, row) { return ease(clamp(((+f || 0) - (row || 0) * 0.2) / 0.35, 0, 1)); }
  /* how green the quarry's floor has grown, from 0 bare to 1 full of flowers */
  function greening(f) { return ease(clamp((+f || 0) / 0.75, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    sky(c, x, y, WW, WH);
    if (k === 'kew') {
      ground(c, x, y + 54, WW, 8);
      tree(c, x + 16, y + 56, 0.6); tree(c, x + 70, y + 56, 0.55);
      pagoda(c, x + 42, y + 56, 0.54, lit ? storeys(f) : 0);
    } else if (k === 'ver') {
      ground(c, x, y + 30, WW, 32);
      c.fillStyle = STONE; poly(c, [[x + 36, y + 30], [x + 48, y + 30], [x + 56, y + 46], [x + 28, y + 46]]); c.fill();
      c.fillStyle = WATER; poly(c, [[x + 37.5, y + 30], [x + 46.5, y + 30], [x + 53, y + 46], [x + 31, y + 46]]); c.fill();
      nib(c, 'rgba(255,255,255,0.5)', 1); sline(c, x + 40, y + 34, x + 44, y + 34); sline(c, x + 38, y + 40, x + 46, y + 40);
      [[12, 34], [24, 36], [60, 36], [72, 34]].forEach(function (T) { tree(c, x + T[0], y + T[1], 0.34); });
      fountain(c, x + 42, y + 52, 0.75, lit ? leaping(f) : 0.6);
    } else if (k === 'keu') {
      ground(c, x, y + 30, WW, 32);
      for (var r = 2; r >= 0; r--) for (i = 0; i < 7; i++) tulip(c, x + 8 + i * 11.4 + (r % 2) * 5, y + 38 + r * 10, 0.62 + r * 0.06, TULIPS[(i + r * 2) % TULIPS.length], lit ? opening(f, 2 - r) : 0);
    } else {
      c.fillStyle = GRASS; c.fillRect(x, y + 20, WW, 42);
      var g = lit ? greening(f) : 0;
      quarry(c, x + 4, x + 80, y + 22, y + 58, g);
      if (g > 0) {
        c.fillStyle = GRASS; ell(c, x + 42, y + 56, 32 * g, 6 * g);
        if (g > 0.6) { tree(c, x + 22, y + 57, 0.3 * (g - 0.6) / 0.4 + 0.05); tree(c, x + 64, y + 57, 0.34 * (g - 0.6) / 0.4 + 0.05); }
        for (i = 0; i < 10; i++) if (g > (i + 1) / 11) { c.fillStyle = TULIPS[i % TULIPS.length]; circ(c, x + 18 + i * 5.4, y + 55 + Math.sin(i * 1.7) * 2.4, 1.8); }
      }
    }
    c.restore();
  }
  var SAY = { kew: 'storeys lighting up', ver: 'the fountains playing', keu: 'tulips opening', but: 'a quarry turns green' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-famousgardens', BG, 0.6, function (e2) {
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
    c.lineCap = 'round'; c.lineJoin = 'round';
    sky(c, x - 15, y - 15, 30, 30);
    if (k === 'kew') { pagoda(c, x, y + 14, 0.62); }
    else if (k === 'ver') { ground(c, x - 15, y + 6, 30, 10); fountain(c, x, y + 8, 0.5, 1); }
    else if (k === 'keu') { ground(c, x - 15, y + 8, 30, 8); tulip(c, x - 7, y + 12, 0.9, TULIPS[0], 1); tulip(c, x, y + 10, 1.05, TULIPS[1], 1); tulip(c, x + 7, y + 12, 0.9, TULIPS[2], 1); }
    else { c.fillStyle = GRASS; c.fillRect(x - 15, y - 4, 30, 20); quarry(c, x - 15, x + 15, y - 3, y + 10, 0); c.fillStyle = GRASS; ell(c, x, y + 9, 10, 2.6); c.fillStyle = TULIPS[0]; circ(c, x - 4, y + 8, 1.6); c.fillStyle = TULIPS[1]; circ(c, x + 1, y + 9, 1.6); c.fillStyle = TULIPS[2]; circ(c, x + 5, y + 8, 1.6); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which garden is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FamousGardens = GG.dr.kit('famousgardens', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.storeys = storeys; SET.leaping = leaping; SET.opening = opening; SET.greening = greening;
  GG.pickTable(SET, {
    key: 'famousgardens', pre: 'we', per: PER_DAY, order: order, qs: QS, facts: GG.FAMOUSGARDENS_FACTS, next: 'nextCard',
    intro: 'Kew Gardens, the gardens of Versailles, Keukenhof and the Butchart Gardens are four of the most famous gardens in the world.',
    q: 'Which garden is it?',
    run: 'Off to find out\u2026', more: 'And a question about famous gardens:',
    at: 'the famous gardens board'
  });
  GG.tableBase(SET, { label: ['FAMOUS GARDENS', 'famous gardens board'], prompt: ['Tap to look at famous gardens', 'Tap to look at today\u2019s garden cards'], spot: [345, 1180, 300, 14, true, 2], key: 'famousgardens', pre: 'we', hint: 'Near here there is a famous gardens board. Is each card about Kew Gardens, Versailles, Keukenhof or the Butchart Gardens?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with tulips on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      sky(c, -15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      ground(c, -15, -26, 30, 7);
      tulip(c, -7, -21, 0.9, TULIPS[0], 1); tulip(c, 0, -22, 1.05, TULIPS[1], 1); tulip(c, 7, -21, 0.9, TULIPS[2], 1);
    }], draw: ['we-stage', GG.dr.scene(SET, 'screen-famousgardens', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
