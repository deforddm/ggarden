/* Guin's Garden - v1.412: Hyperion, General Sherman, Methuselah or Pando?

   A record trees board, four trees that hold world records: on the left
   of the card, a picture of something about one of them: Hyperion (a
   coast redwood, at 116.22 metres the tallest known living tree, found in
   Redwood National Park in 2006 by Chris Atkins and Michael Taylor; trees
   of its kind take in water from fog through their leaves and bark),
   General Sherman (a giant sequoia, by volume the largest known living
   single-stem tree on Earth, 31.3 metres round at the ground, its largest
   branch 2.1 metres across), Methuselah (a Great Basin bristlecone pine,
   found to be 4,789 years old from its rings when it was sampled in 1957,
   thought to have sprouted around 2833 BC; the Forest Service keeps its
   exact spot, high in the White Mountains of California, secret) or Pando
   (a quaking aspen in Utah that looks like a forest of about 47,000 trees
   but is one living thing, joined by one root system, which sends up new
   stems; about 6,000 tonnes, thought the heaviest living thing); on the
   right, four little windows, where the card's one lights up in gold and
   comes to life: fog drifts past Hyperion while an arrow climbs from its
   foot to its top, friends walk round General Sherman's huge trunk,
   Methuselah's rings appear one after another in a slice of its core, and
   Pando's shared roots light up under its trunks while its leaves quake.
   Each day three cards come up, one at a time, out of twelve, and she
   says which it is. The plant boards have tree trunks, leaves, autumn
   colours and roots, but none on these record trees.
   Checked (December 2026):
   - Wikipedia, Sequoia sempervirens: the species has produced the tallest
     living trees on Earth; the current tallest is Hyperion, 116.22 m,
     discovered in Redwood National Park in mid-2006 by Chris Atkins and
     Michael Taylor; the precise places of most of the tallest trees were
     not announced to the public, to avoid harming them; leaves take in fog
     straight from the air, and coast redwoods also take in water through
     their bark; the bark can be up to 35 cm thick; the oldest known coast
     redwood is perhaps 2,200 years old.
   - Wikipedia, General Sherman Tree: by volume the largest known living
     single-stem tree on Earth; 83.8 m tall; a bole volume of about 1,487
     cubic metres; 11.1 m across and 31.3 m round at the ground; its
     largest branch is 2.1 m across; thought to be 2,300 to 2,700 years
     old; in the Giant Forest of Sequoia National Park, California.
   - Wikipedia, Methuselah (pine tree): a Great Basin bristlecone pine;
     4,789 years old when sampled in 1957 by Edmund Schulman and Tom Harlan,
     from its rings; thought to have sprouted around 2833 BC; high in the
     White Mountains of California, in the Inyo National Forest; the United
     States Forest Service does not disclose its exact location; named after
     the patriarch Methuselah in the Bible.
   - Wikipedia, Pando (tree): a clonal colony of quaking aspen in the
     Fishlake National Forest, Sevier County, Utah; about 47,000 stems that
     look like separate trees, sent up from one vast root system; 42.89
     hectares (106 acres); about 6,000 tonnes, generally held to be the
     single largest organism by weight; pando is Latin for I spread;
     thought to be between 9,000 and 16,000 years old.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.recordtrees = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(46,54,38,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10215;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'hyp', name: 'Hyperion', short: 'Hyperion', secret: 'A coast redwood' },
    { id: 'she', name: 'General Sherman', short: 'Sherman', secret: 'A giant sequoia' },
    { id: 'met', name: 'Methuselah', short: 'Methuselah', secret: 'A bristlecone pine' },
    { id: 'pan', name: 'Pando', short: 'Pando', secret: 'A quaking aspen' }
  ];
  var CARDS = [
    { id: 'tallest', k: 'hyp', name: 'Tallest tree alive', ask: 'At 116.22 metres tall, it is the tallest known living tree.',
      says: 'Hyperion! It is a coast redwood.' },
    { id: 'found06', k: 'hyp', name: 'Found in 2006', ask: 'Chris Atkins and Michael Taylor discovered it in Redwood National Park in 2006.',
      says: 'Hyperion! Redwood National Park is in California.' },
    { id: 'fog', k: 'hyp', name: 'Water from fog', ask: 'Trees of its kind take in water from fog straight through their leaves, and through their bark too.',
      says: 'Hyperion! Coast redwood bark can be up to 35 cm thick.' },
    { id: 'volume', k: 'she', name: 'Biggest by volume', ask: 'By volume, it is the largest known living single-stem tree on Earth.',
      says: 'General Sherman! Its trunk holds about 1,487 cubic metres of wood.' },
    { id: 'round31', k: 'she', name: '31 metres round', ask: 'Measured round the ground at its foot, its trunk is 31.3 metres.',
      says: 'General Sherman! It stands 83.8 metres tall.' },
    { id: 'branch', k: 'she', name: 'A branch 2 m wide', ask: 'Its largest branch is 2.1 metres across.',
      says: 'General Sherman! It grows in the Giant Forest, in Sequoia National Park.' },
    { id: 'rings', k: 'met', name: '4,789 rings', ask: 'When it was sampled in 1957, its rings showed it was 4,789 years old.',
      says: 'Methuselah! It was sampled by Edmund Schulman and Tom Harlan.' },
    { id: 'sprouted', k: 'met', name: 'Sprouted in 2833 BC', ask: 'It is thought to have first sprouted around 2833 BC.',
      says: 'Methuselah! It is a Great Basin bristlecone pine.' },
    { id: 'secret', k: 'met', name: 'A secret spot', ask: 'It grows high in the White Mountains of California, but the Forest Service keeps its exact spot a secret.',
      says: 'Methuselah! It is named after a man in the Bible.' },
    { id: 'trunks', k: 'pan', name: '47,000 trunks', ask: 'It looks like a forest of about 47,000 trees, but they are all one living thing, joined by the same roots.',
      says: 'Pando! It grows in the Fishlake National Forest, in Utah.' },
    { id: 'heavy', k: 'pan', name: 'Heaviest of all', ask: 'At about 6,000 tonnes, it is thought to be the heaviest living thing on Earth.',
      says: 'Pando! It is a quaking aspen.' },
    { id: 'stems', k: 'pan', name: 'New stems from roots', ask: 'New stems keep coming up from its huge root system, which spreads under 43 hectares of ground.',
      says: 'Pando! Its name is Latin for I spread.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'tallq', q: 'About how tall is Hyperion, the tallest known living tree?',
      opts: ['About 116 metres', 'About 16 metres', 'About 1,116 metres'], right: 0,
      why: 'Hyperion is 116.22 metres tall.' },
    { id: 'fogq', q: 'Coast redwoods like Hyperion can take in water from fog through which parts?',
      opts: ['Their leaves and bark', 'Their flowers', 'Their cones only'], right: 0,
      why: 'Coast redwoods take in water from fog through their leaves, and also through their bark.' },
    { id: 'byq', q: 'General Sherman is the largest known living single-stem tree, measured by what?',
      opts: ['Volume', 'Height', 'Age'], right: 0,
      why: 'By volume, General Sherman is the largest known living single-stem tree on Earth. Hyperion is taller.' },
    { id: 'parkq', q: 'In which national park does General Sherman grow?',
      opts: ['Sequoia National Park', 'Yellowstone', 'Everglades'], right: 0,
      why: 'General Sherman grows in the Giant Forest, in Sequoia National Park, California.' },
    { id: 'ageq', q: 'How was Methuselah\u2019s age found in 1957?',
      opts: ['From its tree rings', 'By weighing it', 'By measuring its shadow'], right: 0,
      why: 'Methuselah was sampled in 1957, and its rings showed it was 4,789 years old.' },
    { id: 'mountq', q: 'In which mountains does Methuselah grow?',
      opts: ['The White Mountains of California', 'The Alps', 'The Himalayas'], right: 0,
      why: 'Methuselah grows high in the White Mountains of California, in the Inyo National Forest.' },
    { id: 'latinq', q: 'Pando\u2019s name is a Latin word. What does it mean?',
      opts: ['I spread', 'I am tall', 'I sleep'], right: 0,
      why: 'Pando is Latin for I spread, as it spreads by sending up new stems from its roots.' },
    { id: 'stemq', q: 'About how many stems does Pando have?',
      opts: ['47,000', '47', '470 million'], right: 0,
      why: 'Pando has about 47,000 stems, which look like separate trees but share one root system.' }
  ];
  GG.RECORDTREES_FACTS = [
    'The coast redwood has grown the tallest living trees on Earth.',
    'The oldest known coast redwood is perhaps 2,200 years old.',
    'Coast redwood bark can be up to 35 cm thick.',
    'The exact places of most of the tallest redwoods have not been told to the public, so that the trees and the ground round them are not harmed.',
    'General Sherman\u2019s trunk is 11.1 metres across at its foot.',
    'General Sherman is thought to be 2,300 to 2,700 years old.',
    'Methuselah grows in the Inyo National Forest, in California.',
    'Some people think another bristlecone pine is even older than Methuselah, but it has not been found again.',
    'Pando is in Sevier County, Utah.',
    'Pando weighs about 13.2 million pounds.',
    'Pando is thought to be between 9,000 and 16,000 years old.',
    'Each of Pando\u2019s stems looks like a separate tree, but they all grow up from one root system.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var RED_BARK = '#8a4a2a', RED_BARKD = '#6a3420', CINN = '#b0603a', CINND = '#8a4628', NEEDLE = '#2a6a3a', NEEDLED = '#1e4e2c',
    PINE_WOOD = '#c8b8a0', PINE_WOODD = '#9a8a72', ASPEN = '#f0ece0', ASPEND = '#3a3a3a', LEAF_Y = '#d8c84a', LEAF_G = '#8ac04a',
    SKIN = '#d8a07a', SOIL = '#8a6a48', SOILD = '#6a4e34', ROOT = '#c8a070';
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
  /* a little person standing, their feet at (x, y), s big */
  function person(c, x, y, s, col) {
    c.fillStyle = '#3a4a6a'; c.fillRect(x - 3 * s, y - 9 * s, 2.4 * s, 9 * s); c.fillRect(x + 0.6 * s, y - 9 * s, 2.4 * s, 9 * s);
    c.fillStyle = col || '#d84a4a'; GG.roundRect(c, x - 4 * s, y - 20 * s, 8 * s, 12 * s, 3 * s); c.fill();
    c.fillStyle = SKIN; circ(c, x, y - 24 * s, 4 * s);
    c.fillStyle = '#4a3020'; ell(c, x, y - 27 * s, 4.2 * s, 2.2 * s);
  }
  /* a tall coast redwood, its foot at (x, y), h tall: a straight reddish
     trunk that narrows upwards, with clumps of dark needles all up its top
     two thirds */
  function redwood(c, x, y, h, w) {
    w = w || h * 0.06;
    c.fillStyle = RED_BARK; poly(c, [[x - w, y], [x - w * 0.25, y - h], [x + w * 0.25, y - h], [x + w, y]]); c.fill();
    c.fillStyle = RED_BARKD; poly(c, [[x + w * 0.2, y], [x + w * 0.05, y - h], [x + w * 0.25, y - h], [x + w, y]]); c.fill();
    var n = 9;
    for (var i = 0; i < n; i++) {
      var f = i / (n - 1), yy = y - h * (0.34 + 0.66 * f), rr = h * (0.13 - 0.08 * f);
      c.fillStyle = i % 2 ? NEEDLE : NEEDLED;
      ell(c, x - rr * 0.55, yy, rr * 0.75, rr * 0.36); ell(c, x + rr * 0.55, yy - rr * 0.2, rr * 0.75, rr * 0.36);
    }
    c.fillStyle = NEEDLE; ell(c, x, y - h * 0.99, h * 0.03, h * 0.05);
  }
  /* a giant sequoia, its foot at (x, y), its trunk w wide at the foot and
     h tall: a huge cinnamon trunk with a flared foot, two great branches
     and a rounded crown */
  function sequoia(c, x, y, w, h) {
    c.fillStyle = CINN;
    c.beginPath(); c.moveTo(x - w * 0.62, y); c.quadraticCurveTo(x - w * 0.42, y - h * 0.08, x - w * 0.36, y - h * 0.2); c.lineTo(x - w * 0.22, y - h * 0.86);
    c.lineTo(x + w * 0.22, y - h * 0.86); c.lineTo(x + w * 0.36, y - h * 0.2); c.quadraticCurveTo(x + w * 0.42, y - h * 0.08, x + w * 0.62, y); c.closePath(); c.fill();
    nib(c, CINND, Math.max(1, w * 0.03));
    for (var k = -2; k <= 2; k++) sline(c, x + k * w * 0.11, y - 2, x + k * w * 0.07, y - h * 0.8);
    nib(c, CINN, w * 0.14); sline(c, x - w * 0.24, y - h * 0.62, x - w * 0.62, y - h * 0.72); sline(c, x + w * 0.22, y - h * 0.7, x + w * 0.58, y - h * 0.82);
    c.fillStyle = NEEDLE; ell(c, x - w * 0.62, y - h * 0.76, w * 0.3, h * 0.07); ell(c, x + w * 0.6, y - h * 0.86, w * 0.3, h * 0.07);
    c.fillStyle = NEEDLED; ell(c, x, y - h * 0.94, w * 0.46, h * 0.1);
    c.fillStyle = NEEDLE; ell(c, x - w * 0.12, y - h * 0.98, w * 0.3, h * 0.06);
  }
  /* a gnarled bristlecone pine, its foot at (x, y), s big: a twisted
     silvery trunk with an orange streak, and a few bottlebrush tufts of
     needles */
  function bristlecone(c, x, y, s) {
    c.fillStyle = PINE_WOOD;
    c.beginPath(); c.moveTo(x - 18 * s, y); c.quadraticCurveTo(x - 4 * s, y - 20 * s, x - 14 * s, y - 40 * s); c.quadraticCurveTo(x - 20 * s, y - 56 * s, x - 4 * s, y - 66 * s);
    c.lineTo(x + 4 * s, y - 60 * s); c.quadraticCurveTo(x - 6 * s, y - 50 * s, x + 2 * s, y - 38 * s); c.quadraticCurveTo(x + 12 * s, y - 20 * s, x + 16 * s, y); c.closePath(); c.fill();
    nib(c, '#c8783a', 3 * s); c.beginPath(); c.moveTo(x - 6 * s, y - 2 * s); c.quadraticCurveTo(x + 2 * s, y - 22 * s, x - 6 * s, y - 40 * s); c.stroke();
    nib(c, PINE_WOODD, 1.4 * s); c.beginPath(); c.moveTo(x + 8 * s, y - 2 * s); c.quadraticCurveTo(x + 2 * s, y - 24 * s, x - 2 * s, y - 36 * s); c.stroke();
    nib(c, PINE_WOOD, 5 * s); sline(c, x - 10 * s, y - 46 * s, x - 30 * s, y - 56 * s); sline(c, x, y - 40 * s, x + 24 * s, y - 50 * s);
    c.fillStyle = NEEDLED; [[-32, -58, 9, 5], [24, -52, 10, 5], [-2, -70, 8, 5], [12, -62, 6, 4]].forEach(function (T) { ell(c, x + T[0] * s, y + T[1] * s, T[2] * s, T[3] * s); });
  }
  /* a quaking aspen, its foot at (x, y), h tall: a slim white trunk with
     dark marks and a round crown of leaves, which quiver by q */
  function aspen(c, x, y, h, q) {
    var w = Math.max(2, h * 0.07);
    c.fillStyle = ASPEN; c.fillRect(x - w / 2, y - h, w, h);
    c.fillStyle = ASPEND; for (var i = 1; i < 5; i++) c.fillRect(x - w / 2, y - h * i / 5.5, w * (0.4 + 0.2 * (i % 2)), Math.max(1, h * 0.02));
    var qq = q || 0;
    c.fillStyle = LEAF_G; ell(c, x + qq, y - h * 0.98, h * 0.26, h * 0.2);
    c.fillStyle = LEAF_Y; ell(c, x - h * 0.1 - qq, y - h * 1.05, h * 0.14, h * 0.11); ell(c, x + h * 0.12 + qq * 0.6, y - h * 0.92, h * 0.13, h * 0.1);
  }
  /* a wisp of fog, centred at (x, y), w wide */
  function wisp(c, x, y, w, a) {
    c.fillStyle = 'rgba(255,255,255,' + (a == null ? 0.7 : a) + ')';
    ell(c, x, y, w * 0.5, w * 0.09); ell(c, x - w * 0.2, y - w * 0.05, w * 0.22, w * 0.08); ell(c, x + w * 0.18, y - w * 0.04, w * 0.2, w * 0.07);
  }
  /* a strip of wood with its rings: n rings across w, shown up to k of them */
  function core(c, x, y, w, h, n, k) {
    c.fillStyle = '#e8d0a0'; c.fillRect(x, y, w, h);
    nib(c, '#a87848', Math.max(1, w / n * 0.35));
    var m = Math.min(n, Math.max(0, Math.floor(k == null ? n : k)));
    for (var i = 1; i <= m; i++) { var xx = x + w * i / (n + 1); sline(c, xx, y + 1, xx, y + h - 1); }
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function sky(c, a, b) { backdrop(c, 18, 54, 184, 248, a || '#9ad0f4', b || '#e0f2fa'); }
  function ground(c, y, col) { c.fillStyle = col || '#7ac05a'; c.fillRect(18, y, 184, 302 - y); }
  function arrowUp(c, x, y0, y1, col) {
    nib(c, col || '#ffffff', 3); sline(c, x, y0, x, y1 + 8);
    c.fillStyle = col || '#ffffff'; poly(c, [[x - 7, y1 + 10], [x, y1], [x + 7, y1 + 10]]); c.fill();
    poly(c, [[x - 7, y0 - 10], [x, y0], [x + 7, y0 - 10]]); c.fill();
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'tallest') {
      sky(c); ground(c, 262, '#5a8a4a');
      redwood(c, 70, 262, 200, 10);
      person(c, 92, 262, 0.6, '#4a8ad8');
      arrowUp(c, 122, 258, 64);
      box(c, '116 m', 162, 150, 70);
      tag(c, 'tallest tree alive', 110, 282);
    } else if (id === 'found06') {
      backdrop(c, 18, 54, 184, 248, '#b8d8c8', '#e0eee4'); ground(c, 250, '#5a7a4a');
      redwood(c, 40, 250, 170, 7); redwood(c, 176, 250, 150, 6); redwood(c, 112, 250, 196, 9);
      person(c, 80, 262, 1, '#e8a03a'); person(c, 146, 262, 1, '#4a8ad8');
      box(c, '2006', 112, 96, 70);
      tag(c, 'found in 2006', 110, 282);
    } else if (id === 'fog') {
      backdrop(c, 18, 54, 184, 248, '#c8d8e0', '#e8eef0'); ground(c, 260, '#5a7a4a');
      redwood(c, 110, 260, 210, 9);
      wisp(c, 60, 120, 110, 0.85); wisp(c, 160, 170, 100, 0.85); wisp(c, 70, 210, 90, 0.8);
      /* little drops of fog water going into the leaves */
      c.fillStyle = '#5aa8e0'; [[96, 126], [128, 150], [92, 176], [130, 196]].forEach(function (D) { poly(c, [[D[0], D[1] - 5], [D[0] + 3, D[1]], [D[0], D[1] + 3], [D[0] - 3, D[1]]]); c.fill(); });
      tag(c, 'water from fog', 110, 282);
    } else if (id === 'volume') {
      sky(c, '#a8d8f0', '#e4f2f8'); ground(c, 250, '#6aa84a');
      sequoia(c, 110, 250, 100, 230);
      person(c, 40, 262, 0.9, '#d84a4a'); person(c, 180, 262, 0.9, '#4aa86a');
      tag(c, 'biggest by volume', 110, 282);
    } else if (id === 'round31') {
      sky(c, '#a8d8f0', '#e4f2f8'); ground(c, 238, '#6aa84a');
      sequoia(c, 110, 248, 120, 250);
      /* a measuring tape round its foot */
      nib(c, '#ffd84a', 4); c.setLineDash([8, 5]); c.beginPath(); c.ellipse(110, 232, 72, 14, 0, 0, TAU); c.stroke(); c.setLineDash([]);
      box(c, '31.3 m', 110, 100, 84);
      tag(c, '31 metres round', 110, 282);
    } else if (id === 'branch') {
      sky(c, '#a8d8f0', '#e4f2f8');
      /* close up: the great trunk at the side and its biggest branch */
      c.fillStyle = CINN; c.fillRect(18, 54, 60, 248);
      nib(c, CINND, 2); for (var k = 0; k < 4; k++) sline(c, 28 + k * 14, 54, 30 + k * 14, 302);
      c.fillStyle = CINN; poly(c, [[70, 170], [202, 126], [202, 158], [70, 226]]); c.fill();
      nib(c, CINND, 2); sline(c, 80, 196, 200, 142);
      c.fillStyle = NEEDLE; ell(c, 190, 110, 30, 16);
      nib(c, '#ffffff', 3); sline(c, 140, 142, 140, 200); c.fillStyle = '#ffffff'; poly(c, [[134, 150], [140, 140], [146, 150]]); c.fill(); poly(c, [[134, 192], [140, 202], [146, 192]]); c.fill();
      box(c, '2.1 m', 150, 240, 70);
      tag(c, 'a branch 2 m wide', 110, 282);
    } else if (id === 'rings') {
      backdrop(c, 18, 54, 184, 248, '#e8e0d0', '#d8ccb8');
      /* the thin strip of wood taken from it, with its rings */
      core(c, 26, 150, 168, 26, 34, 34);
      c.fillStyle = '#c8b8a0'; c.fillRect(26, 176, 168, 6);
      box(c, '1957', 110, 96, 70);
      bristlecone(c, 110, 262, 0.75);
      tag(c, '4,789 rings', 110, 282);
    } else if (id === 'sprouted') {
      sky(c, '#b8dcf4', '#f0f6fa'); ground(c, 236, '#c8b89a');
      c.fillStyle = '#ffd84a'; circ(c, 160, 96, 16);
      /* a little seedling of a pine, coming up out of rocky ground */
      nib(c, '#8a6a3a', 3); sline(c, 110, 236, 110, 196);
      /* little tufts of short needles all the way up its stem, like a bottlebrush, wider at the bottom */
      c.fillStyle = NEEDLE; for (var n2 = 0; n2 < 5; n2++) { var ny = 228 - n2 * 8, nw = 13 - n2 * 2.2; ell(c, 110, ny, nw, 4); }
      c.fillStyle = NEEDLED; ell(c, 110, 192, 3, 5);
      c.fillStyle = '#9a9aa0'; ell(c, 70, 240, 14, 6); ell(c, 156, 244, 10, 5);
      box(c, '2833 BC', 70, 110, 96);
      tag(c, 'sprouted in 2833 BC', 110, 282);
    } else if (id === 'secret') {
      sky(c, '#9ac8f0', '#dceef8');
      c.fillStyle = '#9aa0b0'; poly(c, [[18, 230], [70, 120], [120, 200], [160, 110], [202, 190], [202, 302], [18, 302]]); c.fill();
      c.fillStyle = '#ffffff'; poly(c, [[70, 120], [82, 146], [60, 142]]); c.fill(); poly(c, [[160, 110], [174, 136], [150, 132]]); c.fill();
      c.fillStyle = '#c8b89a'; c.fillRect(18, 250, 184, 52);
      bristlecone(c, 100, 256, 0.7);
      c.fillStyle = '#ffffff'; circ(c, 162, 214, 18); words(c, '?', 162, 215, 26, INK);
      tag(c, 'a secret spot', 110, 282);
    } else if (id === 'trunks') {
      sky(c, '#a8d8f0', '#e4f2f8'); ground(c, 210, '#7ab05a');
      c.fillStyle = SOIL; c.fillRect(18, 230, 184, 72);
      /* a grove of aspens, and under the ground the one root system they share */
      [[34, 120], [62, 140], [92, 126], [122, 146], [150, 122], [182, 136]].forEach(function (T) { aspen(c, T[0], 230, T[1], 0); });
      nib(c, ROOT, 4); c.beginPath(); c.moveTo(34, 230); c.quadraticCurveTo(48, 254, 62, 232); c.quadraticCurveTo(76, 256, 92, 232); c.quadraticCurveTo(106, 258, 122, 232); c.quadraticCurveTo(136, 256, 150, 232); c.quadraticCurveTo(166, 254, 182, 232); c.stroke();
      nib(c, ROOT, 2); c.beginPath(); c.moveTo(48, 246); c.lineTo(40, 266); c.moveTo(106, 248); c.lineTo(112, 268); c.moveTo(166, 246); c.lineTo(174, 266); c.stroke();
      tag(c, '47,000 trunks', 110, 282);
    } else if (id === 'heavy') {
      sky(c, '#b8dcf4', '#eef6fa');
      /* a great balance: a grove of aspens on one pan, and it pushes its side right down */
      c.fillStyle = '#8a8e98'; c.fillRect(106, 120, 8, 130); c.fillRect(80, 246, 60, 8);
      nib(c, '#6a6e78', 5); sline(c, 40, 170, 180, 110);
      nib(c, '#6a6e78', 2); sline(c, 40, 170, 30, 210); sline(c, 40, 170, 70, 210); sline(c, 180, 110, 160, 150); sline(c, 180, 110, 196, 150);
      c.fillStyle = '#a8aeb8'; c.fillRect(20, 208, 60, 6); c.fillRect(150, 148, 50, 6);
      aspen(c, 32, 208, 54, 0); aspen(c, 50, 208, 64, 0); aspen(c, 68, 208, 50, 0);
      box(c, '6,000 tonnes', 110, 80, 130);
      tag(c, 'heaviest of all', 110, 282);
    } else if (id === 'stems') {
      sky(c, '#a8d8f0', '#e4f2f8'); ground(c, 170, '#7ab05a');
      c.fillStyle = SOIL; c.fillRect(18, 188, 184, 114);
      aspen(c, 50, 188, 110, 0);
      nib(c, ROOT, 5); c.beginPath(); c.moveTo(50, 190); c.quadraticCurveTo(80, 232, 200, 224); c.stroke();
      nib(c, ROOT, 3); c.beginPath(); c.moveTo(50, 192); c.lineTo(30, 250); c.moveTo(90, 220); c.lineTo(96, 262); c.stroke();
      /* new shoots coming up from the root */
      [[116, 0.9], [150, 0.6], [184, 0.35]].forEach(function (S) { var sx = S[0], hh = 60 * S[1]; nib(c, '#9ac06a', 3); sline(c, sx, 222, sx, 188 - hh); c.fillStyle = LEAF_G; ell(c, sx + 6, 188 - hh, 7, 4, -0.4); ell(c, sx - 6, 188 - hh + 8, 6, 3.5, 0.4); });
      nib(c, '#ffffff', 2.4); [116, 150, 184].forEach(function (ax) { sline(c, ax + 10, 214, ax + 10, 196); c.fillStyle = '#ffffff'; poly(c, [[ax + 6, 200], [ax + 10, 192], [ax + 14, 200]]); c.fill(); });
      tag(c, 'new stems from roots', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2e3626';
  var IX = { hyp: 238, she: 284, met: 330, pan: 376 }, IY = 86;
  var WX = { hyp: 222, she: 310, met: 222, pan: 310 }, WY = { hyp: 140, she: 140, met: 206, pan: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* where a friend walking round General Sherman is, t seconds in: angle round the trunk */
  function round(t, i) { return (+t || 0) * 0.9 + (i || 0) * TAU / 3; }
  /* how many of Methuselah's rings show, f of the way through its go */
  function ringsShown(f) { return Math.floor(clamp(+f || 0, 0, 1) * 1.25 * 22); }
  /* how far along Pando's roots the light has run, f of the way through: 0 to 1 */
  function rootGlow(f) { return clamp((+f || 0) * 1.4, 0, 1); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, tt = lit ? (+t || 0) : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'hyp') {
      backdrop(c, x, y, WW, WH, '#c8dce8', '#e8f0f4');
      c.fillStyle = '#5a7a4a'; c.fillRect(x, y + 56, WW, 6);
      redwood(c, x + 34, y + 58, 56, 3.2);
      person(c, x + 44, y + 58, 0.22, '#4a8ad8');
      for (var i = 0; i < 3; i++) { var wx = x + ((i * 37 + tt * 10) % 120) - 20; wisp(c, wx, y + 14 + i * 14, 30, 0.75); }
      if (lit) { var top = y + 56 - 54 * ease(clamp(f / 0.7, 0, 1)); nib(c, GOLD, 2); sline(c, x + 62, y + 56, x + 62, top); c.fillStyle = GOLD; poly(c, [[x + 58, top + 5], [x + 62, top], [x + 66, top + 5]]); c.fill(); }
    } else if (k === 'she') {
      backdrop(c, x, y, WW, WH, '#a8d8f0', '#e4f2f8');
      c.fillStyle = '#6aa84a'; c.fillRect(x, y + 50, WW, 12);
      var cx = x + 42, by = y + 54, j, A, P = [];
      for (j = 0; j < 3; j++) { A = lit ? round(tt, j) : j * TAU / 3 + 0.4; P.push([cx + Math.cos(A) * 24, by + Math.sin(A) * 4, Math.sin(A), ['#d84a4a', '#4a8ad8', '#e8a03a'][j]]); }
      P.forEach(function (Q) { if (Q[2] < 0) person(c, Q[0], Q[1], 0.32, Q[3]); });
      sequoia(c, cx, y + 56, 30, 56);
      P.forEach(function (Q) { if (Q[2] >= 0) person(c, Q[0], Q[1], 0.32, Q[3]); });
    } else if (k === 'met') {
      backdrop(c, x, y, WW, WH, '#9ac8f0', '#dceef8');
      c.fillStyle = '#9aa0b0'; poly(c, [[x, y + 40], [x + 20, y + 14], [x + 44, y + 36], [x + 66, y + 10], [x + 84, y + 30], [x + 84, y + 62], [x, y + 62]]); c.fill();
      c.fillStyle = '#c8b89a'; c.fillRect(x, y + 50, WW, 12);
      bristlecone(c, x + 25, y + 54, 0.55);
      core(c, x + 46, y + 44, 34, 9, 22, lit ? ringsShown(f) : 22);
    } else {
      backdrop(c, x, y, WW, WH, '#a8d8f0', '#e4f2f8');
      c.fillStyle = '#7ab05a'; c.fillRect(x, y + 34, WW, 6);
      c.fillStyle = SOIL; c.fillRect(x, y + 40, WW, 22);
      var xs = [x + 10, x + 26, x + 42, x + 58, x + 74], q = lit ? Math.sin(tt * 14) * 1.2 : 0;
      xs.forEach(function (ax, n) { aspen(c, ax, y + 40, 24 + (n % 2) * 6, n % 2 ? q : -q); });
      nib(c, ROOT, 2.4); c.beginPath(); c.moveTo(xs[0], y + 40); for (var r = 1; r < xs.length; r++) c.quadraticCurveTo((xs[r - 1] + xs[r]) / 2, y + 54, xs[r], y + 40); c.stroke();
      if (lit) {
        var g = rootGlow(f), endX = x + 10 + g * 64;
        c.save(); c.beginPath(); c.rect(x, y + 38, endX - x, 24); c.clip();
        nib(c, GOLD, 3); c.beginPath(); c.moveTo(xs[0], y + 40); for (var r2 = 1; r2 < xs.length; r2++) c.quadraticCurveTo((xs[r2 - 1] + xs[r2]) / 2, y + 54, xs[r2], y + 40); c.stroke();
        c.restore();
      }
    }
    c.restore();
  }
  var SAY = { hyp: 'fog drifting by', she: 'a circle of friends', met: 'ring after ring', pan: 'one tree, many trunks' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-recordtrees', BG, 0.6, function (e2) {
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
    c.fillStyle = '#b8dcf4'; c.fillRect(x - 15, y - 15, 30, 30);
    c.fillStyle = '#7ab05a'; c.fillRect(x - 15, y + 10, 30, 6);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'hyp') redwood(c, x, y + 12, 28, 2);
    else if (k === 'she') sequoia(c, x, y + 12, 14, 27);
    else if (k === 'met') bristlecone(c, x + 2, y + 12, 0.36);
    else { aspen(c, x - 8, y + 12, 16, 0); aspen(c, x + 1, y + 12, 20, 0); aspen(c, x + 9, y + 12, 15, 0); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which tree is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.RecordTrees = GG.dr.kit('recordtrees', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.round = round; SET.ringsShown = ringsShown; SET.rootGlow = rootGlow;
  GG.pickTable(SET, {
    key: 'recordtrees', pre: 'vy', per: PER_DAY, order: order, qs: QS, facts: GG.RECORDTREES_FACTS, next: 'nextCard',
    intro: 'Hyperion, General Sherman, Methuselah and Pando are four trees that hold world records.',
    q: 'Which tree is it?',
    run: 'Off to find out\u2026', more: 'And a question about record trees:',
    at: 'the record trees board'
  });
  GG.tableBase(SET, { label: ['RECORD TREES', 'record trees board'], prompt: ['Tap to look at record trees', 'Tap to look at today\u2019s tree cards'], spot: [339, 1180, 300, 14, true, 2], key: 'recordtrees', pre: 'vy', hint: 'Near here there is a record trees board. Is each card about Hyperion, General Sherman, Methuselah or Pando?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a redwood on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#b8dcf4'; c.fillRect(-15, -47, 30, 28);
      c.fillStyle = '#7ab05a'; c.fillRect(-15, -23, 30, 4);
      c.lineCap = 'round'; c.lineJoin = 'round';
      redwood(c, -4, -21, 25, 2); aspen(c, 8, -21, 14, 0);
    }], draw: ['vy-stage', GG.dr.scene(SET, 'screen-recordtrees', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
