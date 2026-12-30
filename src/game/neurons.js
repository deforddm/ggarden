/* Guin's Garden - v1.437: Dendrite, axon, myelin or synapse?

   A board of four parts of a nerve cell, a neuron: its dendrites, its
   axon, the myelin wrapped round the axon, and the synapse where it meets
   the next cell. Each day three cards come up, each about one of them,
   and she says which part it is about. On the board on the right, the
   card's part does something in its little window: signals come in along
   the dendrites to the cell, a signal travels down the long axon, a
   signal jumps from gap to gap along the myelin, or little messengers
   cross the gap at a synapse and the next cell lights up.

   Sources (Wikipedia, Neuron, Dendrite, Axon, Myelin and Synapse):
   - neuron: the human brain has some 86 billion neurons; the soma or cell
     body is a compact structure, and the axon and dendrites are filaments
     extruding from it; dendrites receive most input; the axon carries
     nerve signals away from the soma; the word neuron was introduced by
     Heinrich Wilhelm Waldeyer in 1891;
   - dendrites: from the Greek for tree; they branch profusely, a shape
     called a dendritic tree, and give a larger surface to receive signals
     from the axon terminals of other neurons; the dendrites of a large
     pyramidal cell receive signals from about 30,000 other neurons; the
     term was first used in 1889 by Wilhelm His;
   - axon: from the Greek for axis; neurons rarely have more than one; the
     longest axon of a human motor neuron can be over a metre long,
     reaching from the base of the spine to the toes; the squid giant axon,
     0.5 to 1 mm across, was used by Hodgkin and Huxley (1939) to work out
     how the action potential works; axon terminals hold the
     neurotransmitter for release at the synapse;
   - myelin: an insulating sheath round many axons, formed by Schwann
     cells in the nerves of the body and oligodendrocytes in the brain and
     spinal cord, in many layers; it appears white, hence the name white
     matter; signals jump from one node of Ranvier to the next, much faster
     than along an axon without it, up to 100 to 120 m a second in the
     fastest;
   - synapse: where the axon terminal of one cell meets another; the gap
     between them is about 20 nm, and needed an electron microscope, only
     available from the 1950s, to be seen; neurotransmitters released by
     one cell cross the gap and bind to the next; the word, from a Greek
     word meaning to fasten together, was first used in 1897.
   (The reflexes board has sensory and motor neurons and the brain parts
   board has the brain's grey matter, so this board keeps to the parts of
   one nerve cell.)

   Other files: index.html (#screen-neurons), css/style.css (#xs-stage),
   src/data/changelog.js and the notebook's topic list (Your body, with
   hair and nails). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(58,46,94,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10965;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'den', name: 'Dendrite', short: 'Dendrite', secret: 'Branches like a tree' },
    { id: 'axo', name: 'Axon', short: 'Axon', secret: 'A long, thin fibre' },
    { id: 'mye', name: 'Myelin', short: 'Myelin', secret: 'A white wrapping' },
    { id: 'syn', name: 'Synapse', short: 'Synapse', secret: 'Where two cells meet' }
  ];
  var CARDS = [
    { id: 'treename', k: 'den', name: 'Named for a tree', ask: 'Its name comes from the Greek word for a tree, as it branches out like one.',
      says: 'Dendrite! A neuron\u2019s dendrites spread out like a little tree.' },
    { id: 'manyinputs', k: 'den', name: 'Thirty thousand', ask: 'On one big brain cell, these take in signals from about 30,000 other cells.',
      says: 'Dendrite! Dendrites take signals in.' },
    { id: 'named1889', k: 'den', name: 'Named in 1889', ask: 'A scientist named Wilhelm His first called it by its name, in 1889.',
      says: 'Dendrite! Most of a neuron\u2019s signals come in along its dendrites.' },
    { id: 'axisname', k: 'axo', name: 'Named for an axis', ask: 'Its name comes from the Greek word for an axis, and a neuron usually has only one.',
      says: 'Axon! It carries signals away from the cell.' },
    { id: 'spinetoes', k: 'axo', name: 'Spine to toes', ask: 'The longest ones in your body can be more than a metre long, reaching from the bottom of your spine to your toes.',
      says: 'Axon! A nerve cell can be very long.' },
    { id: 'squidaxon', k: 'axo', name: 'A squid\u2019s giant one', ask: 'A squid has a giant one, up to 1 mm across, and in 1939 two scientists used it to work out how nerve signals travel.',
      says: 'Axon! The scientists were Hodgkin and Huxley.' },
    { id: 'lookswhite', k: 'mye', name: 'It looks white', ask: 'It looks white, and it gives the white matter in your brain its name.',
      says: 'Myelin! It is wrapped round many axons.' },
    { id: 'jumpgaps', k: 'mye', name: 'Signals jump', ask: 'With it, signals jump from gap to gap along an axon, and the fastest go about 120 metres a second.',
      says: 'Myelin! The little gaps are called nodes of Ranvier.' },
    { id: 'wrapped', k: 'mye', name: 'Wrapped in layers', ask: 'Cells called Schwann cells wrap it round an axon in many layers.',
      says: 'Myelin! In the brain, other cells make it.' },
    { id: 'narrowgap', k: 'syn', name: 'Too small to see', ask: 'Its gap is only about 20 nanometres wide, so it could not be seen until electron microscopes came along in the 1950s.',
      says: 'Synapse! Signals cross it from one cell to the next.' },
    { id: 'messengers', k: 'syn', name: 'Chemical messengers', ask: 'Chemical messengers called neurotransmitters cross it, to carry a signal on to the next cell.',
      says: 'Synapse! The messengers drift across the gap.' },
    { id: 'fasten', k: 'syn', name: 'Fastened together', ask: 'Its name comes from a Greek word meaning to fasten together, and was first used in 1897.',
      says: 'Synapse! It is where two nerve cells meet.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'countq', q: 'About how many neurons are there in the human brain?',
      opts: ['86 billion', '86 thousand', '86 million'], right: 0,
      why: 'The human brain has about 86 billion neurons.' },
    { id: 'treeq', q: 'Dendrites are named after the Greek word for what?',
      opts: ['A tree', 'A river', 'A star'], right: 0,
      why: 'Dendrites branch out like a tree, and are named after the Greek word for one.' },
    { id: 'lengthq', q: 'How long can the longest axons in your body be?',
      opts: ['Over a metre', 'About 1 cm', 'About 10 cm'], right: 0,
      why: 'They can be over a metre long, from the bottom of the spine to the toes.' },
    { id: 'colourq', q: 'What colour does myelin look?',
      opts: ['White', 'Purple', 'Green'], right: 0,
      why: 'Myelin looks white, and gives the white matter in the brain its name.' },
    { id: 'speedq', q: 'About how fast can signals go along the fastest axons?',
      opts: ['120 metres a second', '2 centimetres a second', '1 metre a second'], right: 0,
      why: 'Along the fastest axons, wrapped in myelin, signals go about 120 metres a second.' },
    { id: 'gapq', q: 'About how wide is the gap at a synapse?',
      opts: ['20 nanometres', '2 millimetres', '2 centimetres'], right: 0,
      why: 'It is only about 20 nanometres wide.' },
    { id: 'squidq', q: 'Which animal has a giant axon that helped scientists in 1939?',
      opts: ['A squid', 'An elephant', 'A whale'], right: 0,
      why: 'Hodgkin and Huxley used the squid\u2019s giant axon.' },
    { id: 'yearq', q: 'In which year was the word synapse first used?',
      opts: ['1897', '1797', '1997'], right: 0,
      why: 'It was first used in 1897.' }
  ];
  GG.NEURONS_FACTS = [
    'The human brain has about 86 billion neurons, or nerve cells.',
    'A neuron has a cell body, dendrites that take signals in, and an axon that carries signals away.',
    'Dendrites branch out like a tree, and their name comes from the Greek word for a tree.',
    'One big brain cell can take in signals from about 30,000 other cells through its dendrites.',
    'The word dendrite was first used in 1889, by Wilhelm His.',
    'An axon carries signals away from its cell body, and most neurons have only one.',
    'The longest axons in your body can be more than a metre long, from the bottom of your spine to your toes.',
    'The squid\u2019s giant axon is up to 1 mm across. Hodgkin and Huxley used it in 1939 to find out how nerve signals travel.',
    'Myelin is a white wrapping round many axons, and it makes signals travel faster.',
    'Along an axon wrapped in myelin, signals jump from gap to gap. The gaps are called nodes of Ranvier.',
    'At a synapse, chemical messengers called neurotransmitters cross a gap about 20 nanometres wide.',
    'The word synapse comes from a Greek word meaning to fasten together.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var DARK0 = '#2a2448', DARK1 = '#40366c', CELL = '#c8a8e8', CELLD = '#9a78c8', CELLL = '#e2d0f4', NUC = '#7a58a8',
    MYE = '#f6f2e6', MYED = '#d8d0bc', CELL2 = '#a8d0e8', CELL2D = '#7aa8c8', MSG = '#7ae0c8';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0 || DARK0); g.addColorStop(1, col1 || DARK1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  /* the dendrites of a cell whose body is at (x, y), spreading out to the
     left (or to the right if flip), s its size: each branch is a list of
     points, the first on the cell body; the first four are the main
     branches, along which signals come in */
  var DEND = [
    [[0, 0], [-14, -6], [-24, -14], [-34, -22]], [[0, 0], [-15, 4], [-25, 12], [-33, 22]],
    [[0, 0], [-5, -12], [-9, -22], [-7, -31]], [[0, 0], [-4, 12], [-8, 21], [-4, 30]],
    [[-14, -6], [-23, -3], [-33, -1]], [[-24, -14], [-27, -25]], [[-15, 4], [-26, 3], [-35, 6]], [[-25, 12], [-21, 23]],
    [[-5, -12], [-15, -19], [-21, -27]], [[-4, 12], [-14, 18], [-20, 25]], [[-34, -22], [-40, -18]], [[-33, 22], [-40, 19]]
  ];
  function dpt(x, y, s, flip, q) { return [x + (flip ? -q[0] : q[0]) * s, y + q[1] * s]; }
  function dendrites(c, x, y, s, flip, col, w0) {
    var w = w0 || 3.2;
    DEND.forEach(function (b, i) {
      for (var j = 1; j < b.length; j++) {
        var p0 = dpt(x, y, s, flip, b[j - 1]), p1 = dpt(x, y, s, flip, b[j]);
        nib(c, col || CELL, Math.max(0.8, (i < 4 ? w * (1.25 - j * 0.28) : w * 0.45) * s)); sline(c, p0[0], p0[1], p1[0], p1[1]);
      }
    });
  }
  /* a point u of the way in along main branch i, from its tip (u 0) to the
     cell body (u 1) */
  function alongDend(x, y, s, flip, i, u) {
    var b = DEND[i], n = b.length - 1, v = (1 - clamp(u, 0, 1)) * n, j = Math.min(n - 1, Math.floor(v)), f = v - j;
    var p0 = dpt(x, y, s, flip, b[j]), p1 = dpt(x, y, s, flip, b[j + 1]);
    return [p0[0] + (p1[0] - p0[0]) * f, p0[1] + (p1[1] - p0[1]) * f];
  }
  /* a cell body at (x, y), r across, a rounded, slightly uneven shape
     with its nucleus a shade darker; glow from 0 to 1 */
  var LUMP = [1, 0.82, 1.06, 0.86, 0.96, 0.9];
  function blob(c, x, y, r) {
    var n = LUMP.length, pts = [];
    for (var i = 0; i < n; i++) { var a = i * TAU / n + 0.3; pts.push([x + Math.cos(a) * r * LUMP[i], y + Math.sin(a) * r * LUMP[i] * 0.92]); }
    c.beginPath();
    for (i = 0; i < n; i++) { var p0 = pts[i], p1 = pts[(i + 1) % n], mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2; if (!i) c.moveTo(mx, my); else c.quadraticCurveTo(p0[0], p0[1], mx, my); }
    var q = pts[0], q1 = pts[1]; c.quadraticCurveTo(q[0], q[1], (q[0] + q1[0]) / 2, (q[1] + q1[1]) / 2);
    c.closePath(); c.fill();
  }
  function soma(c, x, y, r, col, dcol, glow) {
    if (glow > 0) {
      var g = c.createRadialGradient(x, y, r * 0.4, x, y, r * 2.4);
      g.addColorStop(0, 'rgba(255,216,74,' + (0.7 * glow).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,216,74,0)');
      c.fillStyle = g; circ(c, x, y, r * 2.4);
    }
    c.fillStyle = dcol || CELLD; blob(c, x, y, r * 1.1);
    c.fillStyle = col || CELL; blob(c, x - r * 0.05, y - r * 0.05, r);
    c.fillStyle = '#b494dc'; ell(c, x + r * 0.12, y + r * 0.06, r * 0.42, r * 0.36, 0.4);
  }
  /* an axon from (x0, y) to (x1, y), w thick; with myelin, cream segments
     n long with gaps of g between them */
  function axon(c, x0, x1, y, w, col) {
    nib(c, col || CELL, w); sline(c, x0, y, x1, y);
  }
  function myelin(c, x0, x1, y, w, n, g) {
    for (var x = x0; x + n <= x1 + 0.5; x += n + g) {
      c.fillStyle = MYED; GG.roundRect(c, x, y - w / 2, n, w, w / 2); c.fill();
      c.fillStyle = MYE; GG.roundRect(c, x + 0.5, y - w / 2, n - 1, w * 0.78, w / 2.4); c.fill();
    }
  }
  /* the end of an axon at (x, y): three short branches ending in knobs,
     s its size */
  function terminal(c, x, y, s, col) {
    var ends = [[10, -9], [13, 0], [10, 9]];
    ends.forEach(function (q) { nib(c, col || CELL, 1.6 * s); sline(c, x, y, x + q[0] * s, y + q[1] * s); });
    c.fillStyle = col || CELL; ends.forEach(function (q) { circ(c, x + q[0] * s + 1.5 * s, y + q[1] * s, 3 * s); });
  }
  /* a glowing gold signal at (x, y), r across */
  function spark(c, x, y, r) {
    var g = c.createRadialGradient(x, y, 0, x, y, r * 2.6);
    g.addColorStop(0, 'rgba(255,236,150,0.95)'); g.addColorStop(0.35, 'rgba(255,216,74,0.6)'); g.addColorStop(1, 'rgba(255,216,74,0)');
    c.fillStyle = g; circ(c, x, y, r * 2.6);
    c.fillStyle = '#fff6c8'; circ(c, x, y, r * 0.7);
  }
  /* a whole neuron, its body at (x, y), its axon to x1, s its size */
  function neuron(c, x, y, x1, s, wrap, glow) {
    dendrites(c, x, y, s, false);
    axon(c, x, x1, y, 2.6 * s);
    if (wrap) myelin(c, x + 16 * s, x1 - 8 * s, y, 6 * s, 16 * s, 3 * s);
    terminal(c, x1, y, s);
    soma(c, x, y, 9 * s, CELL, CELLD, glow || 0);
  }
  /* a big axon knob from the left, its round end at (x, y), r across, with
     little round sacs of messengers inside */
  function knob(c, x, y, r, sacs) {
    c.fillStyle = CELLD; c.fillRect(x - r * 3, y - r * 0.42, r * 3, r * 0.84);
    c.fillStyle = CELL; c.fillRect(x - r * 3, y - r * 0.36, r * 3, r * 0.6);
    c.fillStyle = CELLD; ell(c, x, y, r * 1.02, r * 1.02);
    c.fillStyle = CELL; ell(c, x - r * 0.04, y - r * 0.04, r * 0.94, r * 0.94);
    if (!sacs) return;
    [[-0.4, -0.35], [0.1, -0.5], [0.35, 0], [-0.1, 0.1], [0.05, 0.5], [-0.5, 0.35]].forEach(function (q) {
      var sx = x + q[0] * r, sy = y + q[1] * r;
      c.fillStyle = 'rgba(255,255,255,0.55)'; circ(c, sx, sy, r * 0.17);
      c.fillStyle = MSG; circ(c, sx - r * 0.05, sy, r * 0.045); circ(c, sx + r * 0.06, sy - r * 0.05, r * 0.045); circ(c, sx + r * 0.03, sy + r * 0.07, r * 0.045);
    });
  }
  /* the next cell's dendrite, coming in from the right, its rounded end at
     (x, y), r across; glow from 0 to 1 */
  function receiver(c, x, y, r, glow) {
    if (glow > 0) { var g = c.createRadialGradient(x + r, y, r * 0.3, x + r, y, r * 2.4); g.addColorStop(0, 'rgba(255,216,74,' + (0.6 * glow).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,216,74,0)'); c.fillStyle = g; circ(c, x + r, y, r * 2.4); }
    c.fillStyle = CELL2D; c.beginPath(); c.moveTo(x + r * 4, y - r * 0.9); c.lineTo(x + r * 0.2, y - r * 0.9); c.quadraticCurveTo(x - r * 0.2, y, x + r * 0.2, y + r * 0.9); c.lineTo(x + r * 4, y + r * 0.9); c.closePath(); c.fill();
    c.fillStyle = CELL2; c.beginPath(); c.moveTo(x + r * 4, y - r * 0.8); c.lineTo(x + r * 0.3, y - r * 0.8); c.quadraticCurveTo(x - r * 0.08, y, x + r * 0.3, y + r * 0.7); c.lineTo(x + r * 4, y + r * 0.7); c.closePath(); c.fill();
    /* little receivers along its face */
    c.fillStyle = CELL2D; for (var i = -2; i <= 2; i++) circ(c, x + r * 0.16 + Math.abs(i) * r * 0.07, y + i * r * 0.28, r * 0.07);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, p;
    if (id === 'treename') {
      backdrop(c, 18, 54, 184, 248);
      dendrites(c, 160, 156, 2.8, false);
      axon(c, 160, 210, 156, 7);
      soma(c, 160, 156, 22, CELL, CELLD, 0);
      /* a little tree, branching the same way */
      c.fillStyle = '#ffffff'; GG.roundRect(c, 150, 62, 46, 50, 8); c.fill();
      nib(c, '#7a5434', 3.4); sline(c, 173, 106, 173, 88);
      nib(c, '#7a5434', 2.2); sline(c, 173, 92, 163, 80); sline(c, 173, 90, 184, 78); sline(c, 173, 88, 173, 74);
      c.fillStyle = '#4a9a4a'; circ(c, 162, 78, 6); circ(c, 185, 76, 6); circ(c, 173, 71, 7);
      tag(c, 'named for a tree', 110, 282);
    } else if (id === 'manyinputs') {
      backdrop(c, 18, 54, 184, 248);
      dendrites(c, 110, 172, 2.2, false); dendrites(c, 110, 172, 2.2, true);
      /* the knobs of other cells' axons touching its branches */
      DEND.forEach(function (b, k) {
        [false, true].forEach(function (fl) {
          var e = dpt(110, 172, 2.2, fl, b[b.length - 1]), dx = e[0] - 110, dy = e[1] - 172, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
          nib(c, CELL2D, 1.6); sline(c, e[0] + ux * 5, e[1] + uy * 5, e[0] + ux * 14, e[1] + uy * 14);
          c.fillStyle = CELL2; circ(c, e[0] + ux * 4, e[1] + uy * 4, 3.4);
        });
      });
      soma(c, 110, 172, 16, CELL, CELLD, 0);
      box(c, '30,000', 110, 78, 84);
      tag(c, 'thirty thousand', 110, 282);
    } else if (id === 'named1889') {
      backdrop(c, 18, 54, 184, 248, '#5a4a3a', '#7a6650');
      c.save(); c.translate(110, 168); c.rotate(-0.06);
      c.fillStyle = '#f4ecd8'; c.fillRect(-74, -96, 148, 186);
      c.fillStyle = '#e4d8bc'; c.fillRect(-74, -96, 148, 6);
      dendrites(c, 34, 6, 2.1, false, '#5a4632', 1.6);
      nib(c, '#5a4632', 2.4); sline(c, 34, 6, 74, 6);
      soma(c, 34, 6, 12, '#d8c8a8', '#5a4632', 0);
      c.restore();
      box(c, '1889', 62, 92, 64);
      tag(c, 'named in 1889', 110, 282);
    } else if (id === 'axisname') {
      backdrop(c, 18, 54, 184, 248);
      /* a straight gold line along the axon, like an axis */
      c.save(); c.setLineDash([6, 6]); nib(c, 'rgba(255,216,74,0.75)', 2); sline(c, 18, 176, 202, 176); c.restore();
      dendrites(c, 58, 176, 1.4, false);
      axon(c, 58, 176, 176, 4);
      terminal(c, 176, 176, 1.4);
      soma(c, 58, 176, 13, CELL, CELLD, 0);
      box(c, 'only one', 120, 120, 100);
      tag(c, 'named for an axis', 110, 282);
    } else if (id === 'spinetoes') {
      backdrop(c, 18, 54, 184, 248);
      /* a person, side on, as a plain shape, and the long nerve from the
         bottom of the spine to the toes */
      c.fillStyle = '#5e4e94';
      circ(c, 92, 84, 15);
      GG.roundRect(c, 76, 102, 30, 76, 12); c.fill();
      GG.roundRect(c, 80, 168, 18, 88, 8); c.fill();
      GG.roundRect(c, 82, 248, 36, 12, 6); c.fill();
      GG.roundRect(c, 98, 108, 10, 56, 5); c.fill();
      nib(c, 'rgba(255,216,74,0.35)', 7);
      c.beginPath(); c.moveTo(80, 170); c.quadraticCurveTo(84, 210, 88, 236); c.quadraticCurveTo(90, 252, 114, 254); c.stroke();
      nib(c, GOLD, 2.6); c.stroke();
      spark(c, 80, 170, 3.6); spark(c, 114, 254, 3.6);
      box(c, 'over 1 m', 156, 92, 84);
      tag(c, 'spine to toes', 110, 282);
    } else if (id === 'squidaxon') {
      backdrop(c, 18, 54, 184, 248, '#1e3a5e', '#2e5a7e');
      /* a squid swimming to the left */
      c.fillStyle = '#e8a890';
      c.beginPath(); c.moveTo(34, 166); c.quadraticCurveTo(70, 140, 140, 150); c.lineTo(140, 190); c.quadraticCurveTo(70, 194, 34, 166); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(40, 166); c.lineTo(62, 136); c.lineTo(72, 156); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(40, 166); c.lineTo(62, 196); c.lineTo(72, 178); c.closePath(); c.fill();
      c.fillStyle = '#d89078'; ell(c, 150, 170, 14, 18);
      nib(c, '#e8a890', 4);
      for (i = 0; i < 6; i++) { var ay = 158 + i * 5; c.beginPath(); c.moveTo(156, ay); c.quadraticCurveTo(174, ay - 6 + i * 2, 194, ay + (i - 2.5) * 4); c.stroke(); }
      c.fillStyle = '#ffffff'; circ(c, 148, 166, 5); c.fillStyle = INK; circ(c, 149, 166, 2.6);
      /* its giant axon, glowing along its body */
      nib(c, 'rgba(255,216,74,0.35)', 7); sline(c, 52, 168, 136, 168);
      nib(c, GOLD, 2.6); sline(c, 52, 168, 136, 168);
      box(c, '1939', 62, 92, 64);
      box(c, '1 mm', 158, 236, 70);
      tag(c, 'a squid\u2019s giant one', 110, 282);
    } else if (id === 'lookswhite') {
      backdrop(c, 18, 54, 184, 248);
      [[104, 7, 0], [168, 12, 14], [234, 8, 30]].forEach(function (q) {
        axon(c, 18, 202, q[0], q[1] * 0.45);
        myelin(c, 14 - q[2] * 0.2, 206, q[0], q[1] * 2.4, q[1] * 4.6, q[1] * 0.7);
      });
      tag(c, 'it looks white', 110, 282);
    } else if (id === 'jumpgaps') {
      backdrop(c, 18, 54, 184, 248);
      axon(c, 18, 202, 200, 6);
      myelin(c, 24, 202, 200, 20, 36, 8);
      /* the signal jumps from gap to gap */
      c.save(); c.setLineDash([4, 5]); nib(c, 'rgba(255,216,74,0.8)', 2.4);
      for (i = 0; i < 4; i++) { var a0 = 20 + i * 44, a1 = a0 + 44; c.beginPath(); c.moveTo(a0, 192); c.quadraticCurveTo((a0 + a1) / 2, 150, a1, 192); c.stroke(); }
      c.restore();
      spark(c, 108, 194, 5);
      box(c, '120 m/s', 110, 96, 96);
      tag(c, 'signals jump', 110, 282);
    } else if (id === 'wrapped') {
      backdrop(c, 18, 54, 184, 248);
      /* a piece of axon running off to the right, its myelin cut away at
         the near end to show the layers wrapped round and round */
      axon(c, 70, 210, 168, 22);
      c.fillStyle = MYED; GG.roundRect(c, 70, 128, 108, 80, 30); c.fill();
      c.fillStyle = MYE; GG.roundRect(c, 70, 128, 104, 68, 30); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.6)'; GG.roundRect(c, 96, 136, 64, 8, 4); c.fill();
      /* the cell that wraps it, with its nucleus */
      c.fillStyle = '#e8dcc0'; ell(c, 132, 128, 28, 12);
      c.fillStyle = '#c8b898'; ell(c, 134, 126, 12, 5.5);
      /* the cut end: a spiral of layers round the axon */
      c.fillStyle = MYED; ell(c, 70, 168, 26, 40);
      nib(c, MYE, 2.6); c.beginPath();
      for (i = 0; i <= 200; i++) { var a = i / 200 * TAU * 5, rr = 1 - i / 200 * 0.62; var px = 70 + Math.cos(a) * 24 * rr, py = 168 + Math.sin(a) * 37 * rr; if (!i) c.moveTo(px, py); else c.lineTo(px, py); }
      c.stroke();
      c.fillStyle = CELLD; ell(c, 70, 168, 9.5, 13.5); c.fillStyle = CELL; ell(c, 69, 167, 8, 12);
      tag(c, 'wrapped in layers', 110, 282);
    } else if (id === 'narrowgap') {
      backdrop(c, 18, 54, 184, 248);
      knob(c, 84, 176, 44, true);
      receiver(c, 136, 176, 44, 0);
      nib(c, GOLD, 2); sline(c, 129, 120, 129, 132); sline(c, 137, 120, 137, 132); sline(c, 116, 126, 129, 126); sline(c, 150, 126, 137, 126);
      box(c, '20 nm', 133, 92, 76);
      tag(c, 'too small to see', 110, 282);
    } else if (id === 'messengers') {
      backdrop(c, 18, 54, 184, 248);
      knob(c, 80, 176, 44, true);
      receiver(c, 140, 176, 44, 0.5);
      c.fillStyle = MSG;
      [[127, 150], [131, 164], [126, 176], [133, 186], [129, 198], [135, 156], [136, 172], [128, 208], [134, 202]].forEach(function (q) { circ(c, q[0], q[1], 2.6); });
      tag(c, 'chemical messengers', 110, 282);
    } else if (id === 'fasten') {
      backdrop(c, 18, 54, 184, 248);
      dendrites(c, 172, 176, 1.1, false, CELL2);
      soma(c, 172, 176, 11, CELL2, CELL2D, 0);
      dendrites(c, 42, 176, 0.8, false);
      axon(c, 42, 118, 176, 3);
      myelin(c, 56, 104, 176, 7, 14, 3);
      terminal(c, 118, 176, 1.1);
      soma(c, 42, 176, 10, CELL, CELLD, 0);
      nib(c, GOLD, 2.4); c.beginPath(); c.arc(133, 176, 15, 0, TAU); c.stroke();
      box(c, '1897', 62, 92, 64);
      tag(c, 'fastened together', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#3a2e5e';
  var IX = { den: 238, axo: 284, mye: 330, syn: 376 }, IY = 86;
  var WX = { den: 222, axo: 310, mye: 222, syn: 310 }, WY = { den: 140, axo: 140, mye: 206, syn: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* signals coming in along the dendrites: [how far in, from 0 at the tips
     to 1 at the cell body; how brightly the cell glows, 0 to 1] */
  function incoming(f) {
    var u = +f || 0;
    return [ease(clamp(u / 0.6, 0, 1)), u < 0.6 ? 0 : u < 0.7 ? (u - 0.6) / 0.1 : 1 - (u - 0.7) / 0.3];
  }
  /* a signal down the axon: [how far along, 0 to 1; how brightly its end glows] */
  function travelling(f) {
    var u = +f || 0;
    return [clamp(u / 0.75, 0, 1), u < 0.75 ? 0 : u < 0.82 ? (u - 0.75) / 0.07 : 1 - (u - 0.82) / 0.18];
  }
  /* a signal jumping along the myelin: [which gap it is leaving, 0 to 4;
     how far through its jump, 0 to 1] */
  function jumping(f) {
    var u = clamp(+f || 0, 0, 1);
    if (u >= 0.8) return [4, 0];
    return [Math.floor(u / 0.2), (u % 0.2) / 0.2];
  }
  /* messengers crossing a synapse: [how far across, 0 to 1; how brightly
     the next cell glows, 0 to 1] */
  function crossing(f) {
    var u = +f || 0;
    return [clamp((u - 0.1) / 0.5, 0, 1), u < 0.6 ? 0 : u < 0.72 ? (u - 0.6) / 0.12 : 1 - (u - 0.72) / 0.28];
  }
  var GAPS = [3, 22.5, 41.5, 60.5, 79.5];
  var MSGS = [[-6, 0.1], [-2, 0.3], [-8, 0.5], [4, 0.2], [7, 0.45], [1, 0.05]];
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, q, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    backdrop(c, x, y, WW, WH);
    if (k === 'den') {
      q = lit ? incoming(f) : [0, 0];
      dendrites(c, x + 66, y + 31, 0.95, false, CELL, 2.6);
      axon(c, x + 66, x + 90, y + 31, 2.4);
      soma(c, x + 66, y + 31, 7, CELL, CELLD, q[1]);
      if (lit && q[0] < 1) for (i = 0; i < 4; i++) { var p = alongDend(x + 66, y + 31, 0.95, false, i, q[0]); spark(c, p[0], p[1], 1.8); }
    } else if (k === 'axo') {
      q = lit ? travelling(f) : [0, 0];
      dendrites(c, x + 12, y + 31, 0.42, false, CELL, 2.2);
      axon(c, x + 12, x + 68, y + 31, 2.4);
      terminal(c, x + 68, y + 31, 0.8);
      soma(c, x + 12, y + 31, 5.5, CELL, CELLD, 0);
      if (lit && q[0] < 1) spark(c, x + 16 + q[0] * 52, y + 31, 2);
      if (q[1] > 0) { c.globalAlpha *= clamp(q[1], 0, 1); spark(c, x + 80, y + 31, 3.4); c.globalAlpha /= clamp(q[1], 0.0001, 1); }
    } else if (k === 'mye') {
      q = lit ? jumping(f) : [4, 0];
      axon(c, x, x + WW, y + 36, 2.4);
      myelin(c, x + 6, x + 78, y + 36, 9, 14, 5);
      if (lit) {
        c.save(); c.setLineDash([2, 3]); nib(c, 'rgba(255,216,74,0.55)', 1.2);
        for (i = 0; i < Math.min(4, q[0] + 1); i++) { var g0 = x + GAPS[i], g1 = x + GAPS[i + 1]; c.beginPath(); c.moveTo(g0, y + 32); c.quadraticCurveTo((g0 + g1) / 2, y + 14, g1, y + 32); c.stroke(); }
        c.restore();
        var a = x + GAPS[q[0]], b = x + GAPS[Math.min(4, q[0] + 1)], sx = a + (b - a) * q[1], sy = y + 34 - Math.sin(q[1] * Math.PI) * 13;
        spark(c, sx, sy, 2);
      }
    } else {
      q = lit ? crossing(f) : [0, 0];
      knob(c, x + 30, y + 31, 16, true);
      receiver(c, x + 52, y + 31, 16, q[1]);
      if (lit && q[0] > 0 && q[0] < 1) { c.fillStyle = MSG; MSGS.forEach(function (m) { var u = clamp(q[0] * 1.3 - m[1], 0, 1); circ(c, x + 44 + u * 9, y + 31 + m[0], 1.3); }); }
    }
    c.restore();
  }
  var SAY = { den: 'signals come in', axo: 'down the long axon', mye: 'jump, jump, jump!', syn: 'across the gap' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-neurons', BG, 0.6, function (e2) {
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
    backdrop(c, x - 15, y - 15, 30, 30);
    if (k === 'den') { dendrites(c, x + 8, y, 0.48, false, CELL, 3); soma(c, x + 8, y, 4, CELL, CELLD, 0); }
    else if (k === 'axo') { axon(c, x - 9, x + 7, y, 2); terminal(c, x + 7, y, 0.5); soma(c, x - 9, y, 4, CELL, CELLD, 0); }
    else if (k === 'mye') { axon(c, x - 15, x + 15, y, 2); myelin(c, x - 13, x + 15, y, 7, 11, 3); }
    else { knob(c, x - 3, y, 7, false); receiver(c, x + 3, y, 7, 0); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which part is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Neurons = GG.dr.kit('neurons', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.incoming = incoming; SET.travelling = travelling; SET.jumping = jumping; SET.crossing = crossing;
  GG.pickTable(SET, {
    key: 'neurons', pre: 'xs', per: PER_DAY, order: order, qs: QS, facts: GG.NEURONS_FACTS, next: 'nextCard',
    intro: 'Dendrites, the axon, myelin and the synapse are four parts of a nerve cell, or neuron.',
    q: 'Which part of a nerve cell?',
    run: 'Off to find out\u2026', more: 'And a question about nerve cells:',
    at: 'the nerve cells board'
  });
  GG.tableBase(SET, { label: ['NERVE CELLS', 'nerve cells board'], prompt: ['Tap to look at the nerve cells', 'Tap to look at today\u2019s nerve cells cards'], spot: [364, -1180, 300, 14, true, 2], key: 'neurons', pre: 'xs', hint: 'Near here there is a nerve cells board. Is each card about the dendrites, the axon, myelin or the synapse?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a nerve cell on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      backdrop(c, -15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      dendrites(c, -3, -33, 0.3, false, CELL, 3.4);
      axon(c, -3, 11, -33, 1.6);
      terminal(c, 11, -33, 0.35);
      soma(c, -3, -33, 3.6, CELL, CELLD, 0);
    }], draw: ['xs-stage', GG.dr.scene(SET, 'screen-neurons', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
