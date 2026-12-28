/* Guin's Garden - v1.342: Drumlin, esker, kettle or erratic?

   An ice age board: on the left of the card, a picture about one of four
   things the great ice sheets left behind when they melted, the drumlin
   (an oblong hill like an upside-down teaspoon), the esker (a winding
   ridge of sand and gravel from a river in a tunnel under the ice), the
   kettle (a hollow where a buried block of ice melted, often holding a
   pond) or the erratic (a boulder carried far and left on different
   rock); on the right, four windows, one for each, where the card's one
   lights up in gold and the ice melts back to show it. Each day three
   cards come up, one at a time, out of twelve, and she says which it is.
   The garden has a board for the shapes glaciers carve, but none for what
   they leave behind. Checked (December 2026):
   - US National Park Service, Boston Harbor Islands, "Geology": drumlins
     are oblong hills of clay, sand, gravel, cobble and boulders (glacial
     till), shaped by the moving ice like upside-down teaspoons; Boston
     Harbor is the only partially drowned drumlin field in North America,
     and one of only three in the world; eskers are thin, meandering lines
     of low hills formed as rivers of meltwater flowed beneath the ice;
     glacial erratics are boulders carried great distances by glaciers; a
     kettle pond is a deep hollow left by a block of glacial ice.
   - Maine Geological Survey, "Surficial Geology of Maine" and its
     surficial geology questions: sand and gravel laid down by meltwater
     streams in tunnels in the ice were left as ridges (eskers) when the
     ice around them disappeared; Maine's esker systems are among the
     largest in the country and can be traced for up to 100 miles; some
     climb up hillsides and pass through gaps in the hills; drumlins are
     streamlined hills, their long axes parallel to the flow of the ice,
     some of compact till packed under great pressure beneath the ice;
     Daggett Rock, the largest known glacially carried boulder in Maine,
     is about 100 feet long and about 8,000 tons, and is a true erratic,
     carried far enough to rest on different bedrock.
   - US National Park Service, Acadia National Park, "Bubble Rock": a
     glacial erratic, a 100-ton boulder the size of a minivan, of Lucerne
     Granite, which formed about 30 miles north-west of Acadia, near
     Lucerne, Maine.
   - US Geological Survey, Fact Sheet 064-98, "Walden Pond": a kettle
     lake, formed 10,000 to 12,000 years ago, when a huge block of glacial
     ice broke off and stayed behind as the glacier went back north; it
     melted perhaps over 100 to 200 years, leaving a steep-sided basin; it
     is 100 feet deep at its deepest; a seepage lake, with no streams
     flowing in or out; Thoreau lived and wrote there from July 1845 to
     September 1847, and Walden was first published in 1854.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.iceage = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(28,42,46,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8115;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'dru', name: 'Drumlin', short: 'Drumlin', secret: 'A hill shaped by ice' },
    { id: 'esk', name: 'Esker', short: 'Esker', secret: 'A winding ridge' },
    { id: 'ket', name: 'Kettle', short: 'Kettle', secret: 'A hollow from ice' },
    { id: 'err', name: 'Erratic', short: 'Erratic', secret: 'A boulder carried far' }
  ];
  var CARDS = [
    { id: 'spoon', k: 'dru', name: 'Upside-down spoon', ask: 'An oblong hill of clay, sand, gravel and boulders, shaped like an upside-down teaspoon.',
      says: 'Drumlin! The moving ice shaped it as it slid over.' },
    { id: 'harbour', k: 'dru', name: 'Half under the sea', ask: 'The harbour at Boston has a field of these hills, partly drowned by the sea, one of only three in the world.',
      says: 'Drumlin! It is the only field like it in North America.' },
    { id: 'lined', k: 'dru', name: 'Streamlined', ask: 'A smooth hill whose long side points the way the ice sheet was moving.',
      says: 'Drumlin! Some are made of till packed hard under the ice.' },
    { id: 'tunnel', k: 'esk', name: 'A river in a tunnel', ask: 'Sand and gravel laid down by meltwater flowing in a tunnel under the ice.',
      says: 'Esker! It was left as a ridge when the ice around it melted.' },
    { id: 'miles', k: 'esk', name: 'Up to 100 miles', ask: 'In Maine, some of these winding ridges can be followed for up to 100 miles.',
      says: 'Esker! Maine has some of the biggest in the country.' },
    { id: 'uphill', k: 'esk', name: 'Climbing the hills', ask: 'Some of these ridges of sand and gravel climb up hillsides and pass through gaps in the hills.',
      says: 'Esker! It follows the path of its old tunnel in the ice.' },
    { id: 'block', k: 'ket', name: 'A block left behind', ask: 'A hollow left where a huge block of ice broke off a glacier, stayed behind and slowly melted.',
      says: 'Kettle! Many of these hollows hold a pond or a lake.' },
    { id: 'walden', k: 'ket', name: 'Thoreau’s pond', ask: 'Walden Pond, where Henry David Thoreau lived and wrote from 1845 to 1847.',
      says: 'Kettle! It formed 10,000 to 12,000 years ago.' },
    { id: 'slow', k: 'ket', name: '100 to 200 years', ask: 'Its block of ice may have taken 100 to 200 years to melt, leaving a steep-sided basin.',
      says: 'Kettle! Walden Pond is 100 feet deep at its deepest.' },
    { id: 'bubble', k: 'err', name: 'Bubble Rock', ask: 'Bubble Rock, a boulder in Acadia National Park the size of a minivan.',
      says: 'Erratic! It weighs about 100 tons.' },
    { id: 'granite', k: 'err', name: 'From 30 miles away', ask: 'A granite boulder sitting on a different rock, though its granite formed about 30 miles away.',
      says: 'Erratic! A glacier carried it there.' },
    { id: 'daggett', k: 'err', name: 'Daggett Rock', ask: 'Daggett Rock, about 100 feet long and about 8,000 tons, the biggest boulder the ice carried in Maine.',
      says: 'Erratic! It came to rest on a different rock.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'spoon', q: 'What shape does the National Park Service say drumlins are?',
      opts: ['Upside-down teaspoons', 'Perfect cubes', 'Long, thin needles of rock'], right: 0,
      why: 'Drumlins are oblong hills shaped like upside-down teaspoons.' },
    { id: 'points', q: 'Which way does the long side of a drumlin point?',
      opts: ['The way the ice was moving', 'Always towards the Sun', 'Straight up into the sky'], right: 0,
      why: 'Its long side lines up with the way the ice sheet flowed.' },
    { id: 'tunnel', q: 'Where did the meltwater flow that left an esker?',
      opts: ['In a tunnel under the ice', 'Over the top of a mountain', 'Down a waterfall in a cave'], right: 0,
      why: 'It flowed in a tunnel under the ice, and its sand and gravel were left as a ridge.' },
    { id: 'walden', q: 'Which famous pond is a kettle lake?',
      opts: ['Walden Pond', 'The Pacific Ocean', 'A garden pond dug with spades'], right: 0,
      why: 'Walden Pond formed 10,000 to 12,000 years ago, where a block of ice melted.' },
    { id: 'years', q: 'How long might the block of ice at Walden have taken to melt?',
      opts: ['Perhaps 100 to 200 years', 'About ten minutes', 'A single afternoon'], right: 0,
      why: 'It melted slowly, perhaps over 100 to 200 years, and left a steep-sided basin.' },
    { id: 'seep', q: 'How does water get in and out of Walden Pond?',
      opts: ['It seeps through the ground', 'Through big rivers', 'Down a glacier that is still there'], right: 0,
      why: 'No streams flow in or out. Its water seeps through the ground.' },
    { id: 'bubble', q: 'About how heavy is Bubble Rock?',
      opts: ['About 100 tons', 'About 1 ton', 'About as heavy as a cat'], right: 0,
      why: 'Bubble Rock weighs about 100 tons, and it is the size of a minivan.' },
    { id: 'erratic', q: 'Why is a boulder like Bubble Rock called an erratic?',
      opts: ['The ice carried it onto different rock', 'It fell from the sky', 'It grew there from a pebble'], right: 0,
      why: 'A glacier carried it far enough to leave it sitting on a different kind of rock.' }
  ];
  GG.ICEAGE_FACTS = [
    'When the great ice sheets melted at the end of the last Ice Age, they left hills, ridges, hollows and boulders behind them.',
    'A drumlin is an oblong hill of clay, sand, gravel and boulders, shaped like an upside-down teaspoon.',
    'The long side of a drumlin points the way the ice sheet was moving.',
    'The harbour at Boston, in the USA, is the only partly drowned drumlin field in North America, and one of only three in the world.',
    'An esker is a winding ridge of sand and gravel. Meltwater laid it down in a tunnel under the ice, and the ridge was left when the ice melted.',
    'Some of the eskers in Maine can be followed for up to 100 miles, and some climb up hillsides and through gaps in the hills.',
    'A kettle is a hollow left where a big block of ice was buried and slowly melted. Many hold a pond or a lake.',
    'Walden Pond is a kettle lake, formed 10,000 to 12,000 years ago. It is 100 feet deep, and no streams flow in or out: its water seeps through the ground.',
    'Henry David Thoreau lived and wrote at Walden Pond from 1845 to 1847, and his book Walden came out in 1854.',
    'An erratic is a boulder that a glacier carried far enough to leave it sitting on a different kind of rock.',
    'Bubble Rock in Acadia National Park weighs about 100 tons. It is made of granite that formed about 30 miles away.',
    'Daggett Rock is the biggest boulder known to have been carried by the ice in Maine: about 100 feet long and about 8,000 tons.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1c2a2e', GRASS = '#7aa85a', GRASS2 = '#5e8c44', TILL = '#b49a78', SAND = '#d8c08a', ICE = '#eaf4fa', ICE2 = '#bcd8e8', WATER = '#4a8ab8', ROCK = '#8a8a92';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function sky(c, x, y, w, h) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#9ccbe8'); g.addColorStop(1, '#dcefff');
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  /* land seen from above: grass with a few darker tufts */
  function land(c, x, y, w, h) {
    c.fillStyle = GRASS; c.fillRect(x, y, w, h);
    c.fillStyle = GRASS2;
    for (var i = 0; i < 18; i++) circ(c, x + rnd(i, w) * w, y + rnd(i, h + 3) * h, 1.6);
  }
  /* a drumlin seen from above: an egg shape, its blunt end up-ice (to the left), shaded like a hill */
  function egg(c, l, s, dx, dy, k) {
    c.beginPath(); c.moveTo(dx - l * 0.5 * k, dy);
    c.bezierCurveTo(dx - l * 0.5 * k, dy - s * 1.15 * k, dx + l * 0.5 * k, dy - s * 0.75 * k, dx + l * 0.5 * k, dy);
    c.bezierCurveTo(dx + l * 0.5 * k, dy + s * 0.75 * k, dx - l * 0.5 * k, dy + s * 1.15 * k, dx - l * 0.5 * k, dy); c.fill();
  }
  function drumTop(c, x, y, l, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = 'rgba(40,60,30,0.35)'; egg(c, l, s, 1.5, 2, 1.04);
    c.fillStyle = '#5e8a40'; egg(c, l, s, 0, 0, 1);
    c.fillStyle = '#76a452'; egg(c, l, s, -l * 0.08, -s * 0.12, 0.7);
    c.fillStyle = '#92c06c'; egg(c, l, s, -l * 0.14, -s * 0.2, 0.38);
    c.restore();
  }
  /* a drumlin from the side: steep at the up-ice end, a long gentle tail */
  function drumSide(c, x, y, l, h, col) {
    c.fillStyle = col || '#6e9a4c';
    c.beginPath(); c.moveTo(x - l * 0.5, y);
    c.bezierCurveTo(x - l * 0.46, y - h * 1.3, x - l * 0.2, y - h, x + l * 0.5, y); c.closePath(); c.fill();
  }
  /* an esker from above: a winding sandy ridge along points P, w wide */
  function eskerPath(c, P, w) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    function path() { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length - 2; i += 2) c.quadraticCurveTo(P[i], P[i + 1], (P[i] + P[i + 2]) / 2, (P[i + 1] + P[i + 3]) / 2); c.lineTo(P[P.length - 2], P[P.length - 1]); }
    nib(c, '#9a8458', w + 3); path(); c.stroke();
    nib(c, SAND, w); path(); c.stroke();
    nib(c, '#efdcae', w * 0.3); path(); c.stroke();
  }
  /* a pond in a hollow, from above */
  function pond(c, x, y, rx, ry) {
    c.fillStyle = '#6a7a4a'; c.beginPath(); c.ellipse(x, y, rx + 5, ry + 4, 0, 0, TAU); c.fill();
    c.fillStyle = WATER; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.ellipse(x - rx * 0.3, y - ry * 0.35, rx * 0.35, ry * 0.15, 0, 0, TAU); c.fill();
  }
  /* a boulder: a rounded grey rock with a lighter top */
  function boulder(c, x, y, r, col, hi) {
    c.fillStyle = col || ROCK;
    c.beginPath(); c.moveTo(x - r, y);
    c.bezierCurveTo(x - r * 1.05, y - r * 0.9, x - r * 0.3, y - r * 1.25, x + r * 0.25, y - r * 1.15);
    c.bezierCurveTo(x + r * 0.9, y - r * 1.05, x + r * 1.08, y - r * 0.4, x + r, y); c.closePath(); c.fill();
    c.fillStyle = hi || 'rgba(255,255,255,0.28)';
    c.beginPath(); c.ellipse(x - r * 0.15, y - r * 0.85, r * 0.45, r * 0.16, -0.15, 0, TAU); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.18)'; c.beginPath(); c.ellipse(x, y + 1, r * 1.05, r * 0.12, 0, 0, TAU); c.fill();
  }
  /* glacier ice, from the side, with its blue cracks */
  function iceSide(c, x, y, w, h) {
    c.fillStyle = ICE; c.fillRect(x, y, w, h);
    nib(c, ICE2, 1.5);
    for (var i = 0; i < 6; i++) { var px = x + rnd(i, 4) * w; sline(c, px, y + 4, px + 6, y + h * (0.3 + rnd(i, 7) * 0.4)); }
  }
  /* a little person, for size */
  function person(c, x, y, s) {
    c.fillStyle = '#c04a3a'; c.fillRect(x - 2.5 * s, y - 13 * s, 5 * s, 8 * s);
    c.fillStyle = '#2a3a5a'; c.fillRect(x - 2.5 * s, y - 5 * s, 2 * s, 5 * s); c.fillRect(x + 0.5 * s, y - 5 * s, 2 * s, 5 * s);
    c.fillStyle = '#e8c09a'; circ(c, x, y - 16 * s, 3 * s);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'spoon') {
      sky(c, 18, 54, 184, 248);
      c.fillStyle = GRASS2; c.fillRect(18, 230, 184, 72);
      drumSide(c, 110, 232, 170, 62);
      /* the spoon, upside down, its bowl matching the hill */
      nib(c, '#6a6a78', 2.5); c.fillStyle = '#dfe3ea';
      c.beginPath(); c.moveTo(34, 124); c.bezierCurveTo(36, 90, 62, 88, 100, 124); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#c8ccd6'; c.beginPath(); c.moveTo(98, 121); c.lineTo(186, 104); c.lineTo(187, 110); c.lineTo(100, 126); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.7)'; c.beginPath(); c.ellipse(56, 104, 10, 4, -0.4, 0, TAU); c.fill();
      c.fillStyle = TILL; for (i = 0; i < 14; i++) circ(c, 60 + rnd(i, 2) * 100, 222 - rnd(i, 3) * 30, 2 + rnd(i, 5) * 2.5);
      tag(c, 'clay, sand and stones', 110, 276);
    } else if (id === 'harbour') {
      c.fillStyle = '#3a7aa8'; c.fillRect(18, 54, 184, 248);
      nib(c, 'rgba(255,255,255,0.35)', 1.5);
      for (i = 0; i < 12; i++) { var wx = 26 + rnd(i, 1) * 168, wy = 70 + rnd(i, 2) * 220; sline(c, wx, wy, wx + 10, wy); }
      [[62, 96, 46, 15, 0.5], [140, 120, 52, 17, 0.45], [86, 178, 60, 19, 0.55], [158, 214, 40, 13, 0.5], [60, 260, 36, 12, 0.45]].forEach(function (d) {
        c.save(); c.translate(d[0], d[1]); c.rotate(d[4]); c.fillStyle = '#e0cc98'; egg(c, d[2], d[3], 0, 0, 1.18); c.restore();
        drumTop(c, d[0], d[1], d[2], d[3], d[4]);
      });
      tag(c, 'half under the sea', 110, 140 + 4);
    } else if (id === 'lined') {
      land(c, 18, 54, 184, 248);
      [[118, 82], [172, 100], [96, 136], [156, 154], [64, 190], [130, 204], [184, 214], [92, 244]].forEach(function (d, j) { drumTop(c, d[0], d[1], 40 + (j % 3) * 6, 11 + (j % 2) * 2, 0.62); });
      /* the way the ice went: a wide arrow down to the right, like the hills */
      c.save(); c.translate(42, 96); c.rotate(0.62);
      c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(-26, -5, 40, 10); poly(c, [14, -13, 34, 0, 14, 13]);
      c.restore();
      tag(c, 'which way the ice went', 110, 286);
    } else if (id === 'tunnel') {
      c.fillStyle = '#8a7a64'; c.fillRect(18, 54, 184, 248);
      sky(c, 18, 54, 184, 40);
      iceSide(c, 18, 84, 184, 146);
      c.fillStyle = ICE; poly(c, [18, 86, 40, 72, 66, 82, 96, 66, 130, 80, 160, 70, 202, 84, 202, 92, 18, 92]);
      /* the tunnel at the bottom of the ice, its river and its sand and gravel */
      c.fillStyle = '#2e5a7a'; c.beginPath(); c.ellipse(110, 230, 44, 34, 0, Math.PI, TAU); c.fill();
      c.fillStyle = WATER; c.fillRect(66, 218, 88, 12);
      nib(c, '#9ccbe8', 2); for (i = 0; i < 4; i++) sline(c, 76 + i * 20, 223, 86 + i * 20, 223);
      c.fillStyle = SAND; c.beginPath(); c.moveTo(70, 230); c.quadraticCurveTo(110, 214, 150, 230); c.fill();
      c.fillStyle = '#9a8458'; for (i = 0; i < 10; i++) circ(c, 80 + rnd(i, 8) * 60, 228 - rnd(i, 9) * 6, 1.6);
      tag(c, 'a river under the ice', 110, 274);
    } else if (id === 'miles') {
      land(c, 18, 54, 184, 248);
      pond(c, 160, 110, 18, 10); pond(c, 56, 232, 14, 8);
      eskerPath(c, [30, 70, 70, 96, 50, 140, 104, 160, 92, 206, 140, 230, 126, 270, 186, 296], 9);
      tag(c, 'up to 100 miles', 110, 120);
    } else if (id === 'uphill') {
      sky(c, 18, 54, 184, 248);
      /* two hills with a gap between them */
      c.fillStyle = '#5e8a40';
      c.beginPath(); c.moveTo(18, 302); c.lineTo(18, 200); c.quadraticCurveTo(46, 132, 72, 136); c.quadraticCurveTo(96, 140, 112, 196);
      c.quadraticCurveTo(130, 128, 160, 126); c.quadraticCurveTo(188, 128, 202, 190); c.lineTo(202, 302); c.fill();
      c.fillStyle = '#6e9a4c'; c.fillRect(18, 262, 184, 40);
      /* the ridge climbs from the valley, up and through the gap, and down the other side */
      var rp = function () { c.beginPath(); c.moveTo(18, 286); c.quadraticCurveTo(80, 270, 112, 206); c.quadraticCurveTo(144, 270, 202, 282); };
      nib(c, '#9a8458', 12); rp(); c.stroke();
      nib(c, SAND, 8); rp(); c.stroke();
      nib(c, '#efdcae', 2.5); rp(); c.stroke();
      tag(c, 'through the gap', 110, 92);
    } else if (id === 'block') {
      sky(c, 18, 54, 184, 248);
      /* the glacier going back on the right, the left-behind block buried in gravel */
      iceSide(c, 150, 90, 52, 150);
      c.fillStyle = '#c8b48a'; c.fillRect(18, 214, 184, 88);
      c.fillStyle = '#b09a70'; for (i = 0; i < 22; i++) circ(c, 22 + rnd(i, 11) * 180, 220 + rnd(i, 12) * 78, 1.8);
      c.fillStyle = '#9cc4dc'; poly(c, [104, 186, 122, 176, 122, 230, 104, 238]);
      c.fillStyle = ICE; poly(c, [56, 190, 104, 186, 104, 238, 58, 242]);
      c.fillStyle = '#d4e8f4'; poly(c, [56, 190, 74, 180, 122, 176, 104, 186]);
      nib(c, ICE2, 2); sline(c, 70, 198, 78, 228); sline(c, 90, 196, 94, 220);
      c.fillStyle = '#c8b48a'; c.fillRect(18, 226, 184, 20);
      c.fillStyle = '#b09a70'; for (i = 0; i < 10; i++) circ(c, 22 + rnd(i, 13) * 180, 230 + rnd(i, 14) * 14, 1.8);
      nib(c, '#ffffff', 3); sline(c, 156, 76, 186, 76); c.fillStyle = '#ffffff'; poly(c, [184, 68, 196, 76, 184, 84]);
      tag(c, 'a buried block of ice', 110, 284);
    } else if (id === 'walden') {
      land(c, 18, 54, 184, 248);
      c.fillStyle = '#3e6a34';
      for (i = 0; i < 16; i++) { var tx = 22 + rnd(i, 21) * 176, ty = 60 + rnd(i, 22) * 236; if (Math.abs(tx - 110) < 66 && Math.abs(ty - 170) < 56) continue; circ(c, tx, ty, 9); }
      pond(c, 110, 170, 60, 42);
      /* a little cabin by the water */
      c.fillStyle = '#8a5a34'; c.fillRect(150, 238, 26, 18); c.fillStyle = '#5a3a24'; poly(c, [146, 238, 163, 224, 180, 238]);
      c.fillStyle = '#3a2418'; c.fillRect(160, 246, 6, 10);
      tag(c, 'Walden Pond', 110, 98);
    } else if (id === 'slow') {
      sky(c, 18, 54, 184, 248);
      c.fillStyle = '#c8b48a'; c.fillRect(18, 150, 184, 152);
      /* the steep-sided basin, the water, and the ice's last bit melting */
      c.fillStyle = '#9a8060'; c.beginPath(); c.moveTo(34, 150); c.lineTo(58, 250); c.quadraticCurveTo(110, 272, 162, 250); c.lineTo(186, 150); c.fill();
      c.fillStyle = WATER; c.beginPath(); c.moveTo(42, 172); c.lineTo(60, 246); c.quadraticCurveTo(110, 266, 160, 246); c.lineTo(178, 172); c.fill();
      c.fillStyle = 'rgba(234,244,250,0.85)'; c.beginPath(); c.ellipse(110, 176, 22, 7, 0, 0, TAU); c.fill();
      c.fillStyle = '#ffd84a'; circ(c, 176, 86, 14);
      tag(c, '100 to 200 years', 110, 120);
    } else if (id === 'bubble') {
      sky(c, 18, 54, 184, 248);
      /* the mountain top, the boulder at its edge, and a minivan beside it for size */
      c.fillStyle = '#b89a8a'; poly(c, [18, 302, 18, 198, 36, 184, 168, 184, 202, 214, 202, 302]);
      c.fillStyle = '#5e8a40'; poly(c, [168, 184, 202, 214, 202, 236, 180, 220]);
      boulder(c, 130, 184, 34, '#c8a8a0', 'rgba(255,255,255,0.35)');
      c.fillStyle = '#4a6aa8'; c.fillRect(40, 160, 46, 20); c.fillRect(52, 152, 34, 10);
      c.fillStyle = '#cde4f4'; c.fillRect(56, 155, 12, 7); c.fillRect(71, 155, 12, 7);
      c.fillStyle = '#222'; circ(c, 50, 182, 5); circ(c, 76, 182, 5);
      tag(c, 'as big as a minivan', 110, 262);
    } else if (id === 'granite') {
      /* a map: the boulder's granite here, the boulder there, 30 miles apart */
      c.fillStyle = '#e8e0c8'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#9cc8e0'; poly(c, [18, 302, 18, 248, 80, 230, 120, 260, 202, 236, 202, 302]);
      c.fillStyle = '#d8a8a0'; circ(c, 62, 100, 18);
      boulder(c, 156, 222, 12, '#d8a8a0'); c.fillStyle = '#8a8a92'; c.fillRect(140, 223, 34, 4);
      nib(c, '#5a5a6a', 2.5); c.setLineDash([6, 5]); sline(c, 80, 104, 146, 204); c.setLineDash([]);
      c.fillStyle = '#5a5a6a'; poly(c, [150, 210, 138, 202, 148, 194]);
      tag(c, 'about 30 miles', 110, 160);
      tag(c, 'granite', 62, 132);
    } else if (id === 'daggett') {
      sky(c, 18, 54, 184, 248);
      c.fillStyle = '#3e6a34'; for (i = 0; i < 7; i++) circ(c, 22 + i * 30, 214, 18);
      c.fillStyle = GRASS2; c.fillRect(18, 236, 184, 66);
      boulder(c, 106, 252, 76, '#9a9aa2');
      nib(c, 'rgba(0,0,0,0.2)', 2); sline(c, 94, 190, 110, 252);
      person(c, 188, 258, 0.9);
      tag(c, 'about 8,000 tons', 110, 284);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1c2a2e';
  var IX = { dru: 238, esk: 284, ket: 330, err: 376 }, IY = 86;
  var WX = { dru: 222, esk: 310, ket: 222, err: 310 }, WY = { dru: 140, esk: 140, ket: 206, err: 206 }, WW = 84, WH = 62;
  /* each window: the land with the thing on it, and when lit, the ice melting back off it */
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    land(c, x, y, WW, WH);
    var ph = lit ? (t * 0.3) % 1 : 1, melt = clamp(ph / 0.6, 0, 1);
    if (k === 'dru') { drumTop(c, x + 30, y + 22, 34, 9, 0.3); drumTop(c, x + 58, y + 42, 30, 8, 0.3); }
    else if (k === 'esk') eskerPath(c, [x - 4, y + 12, x + 28, y + 30, x + 50, y + 18, x + 90, y + 46], 6);
    else if (k === 'ket') { if (melt < 1) { c.fillStyle = ICE; c.fillRect(x + 32 - (1 - melt) * 14, y + 31 - (1 - melt) * 10, (1 - melt) * 28 + 2, (1 - melt) * 20 + 2); }
      if (melt > 0.25) { c.save(); c.globalAlpha *= clamp((melt - 0.25) / 0.5, 0, 1); pond(c, x + 42, y + 32, 18, 11); c.restore(); } }
    else {
      var bx = x + 20 + 36 * (lit ? melt : 1);
      c.fillStyle = '#6a6a72'; c.fillRect(x, y + 46, WW, 16);
      boulder(c, bx, y + 48, 12, '#d8a8a0');
    }
    /* the ice sheet, melting back to the left */
    if (lit && melt < 1) {
      var edge = x + WW * (1 - melt);
      c.fillStyle = 'rgba(234,244,250,0.92)'; c.fillRect(x, y, edge - x, WH);
      nib(c, ICE2, 2); sline(c, edge, y, edge, y + WH);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-iceage', BG, 0.6, function (e2) {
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
  var SAY = { dru: 'a hill the ice shaped', esk: 'a ridge from a tunnel', ket: 'where a block melted', err: 'a boulder carried far' };

  /* the key at the side: a little sign of each */
  function sign(c, k, x, y) {
    c.fillStyle = GRASS; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'dru') drumTop(c, x, y, 24, 7, 0.4);
    else if (k === 'esk') eskerPath(c, [x - 16, y - 6, x - 4, y + 6, x + 6, y - 4, x + 16, y + 8], 5);
    else if (k === 'ket') pond(c, x, y, 8, 6);
    else { c.fillStyle = '#6a6a72'; c.fillRect(x - 15, y + 4, 30, 12); boulder(c, x, y + 5, 8, '#d8a8a0'); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('What did ice leave?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.IceAge = GG.dr.kit('iceage', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'iceage', pre: 'qw', per: PER_DAY, order: order, qs: QS, facts: GG.ICEAGE_FACTS, next: 'nextCard',
    intro: 'Here are four things the great ice sheets left behind when they melted.',
    q: 'What did ice leave?',
    run: 'Off to find out\u2026', more: 'And a question about what the ice left:',
    at: 'the ice age board'
  });
  GG.tableBase(SET, { label: ['ICE AGE', 'ice age board'], prompt: ['Tap to look at four things the ice left behind', 'Tap to look at today\u2019s ice age cards'], spot: [269, 300, -1180, 14, true, 2], key: 'iceage', pre: 'qw', hint: 'Near here there is an ice age board. Is each card about a drumlin, an esker, a kettle or an erratic?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a hill and a boulder on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = GRASS; c.fillRect(-18, -46, 36, 30);
      drumTop(c, -6, -36, 18, 5, 0.3); boulder(c, 8, -22, 5, '#d8a8a0');
    }], draw: ['qw-stage', GG.dr.scene(SET, 'screen-iceage', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
