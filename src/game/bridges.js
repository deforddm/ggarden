/* Guin's Garden - v1.163: Which kind of bridge?

   A little table with a model of a river and its banks on it. Each day
   three cards come up, one at a time, out of twelve: a log over a stream,
   Tarr Steps, the Sydney Harbour Bridge, the Pont du Gard, the Golden Gate
   Bridge, the Millau Viaduct and more. She says what kind of bridge each
   one is: a beam, an arch, a suspension or a cable-stayed bridge. Then the
   bridge is built across the river from both banks at once, something
   crosses it, and orange arrows show where its weight goes.

   Every fact was checked (December 2026):
   - PBS Building Big, "Bridge basics": a beam bridge is a horizontal beam
     held up at each end by piers, and the weight of the beam pushes
     straight down on the piers; beam bridges rarely span more than 250
     feet; suspension bridges can span 2,000 to 7,000 feet, farther than
     any other kind of bridge; an ancient Roman aqueduct as an arch bridge;
     the Golden Gate Bridge as a suspension bridge.
   - PBS NOVA, "Build a bridge": in an arch bridge the weight is carried
     outward along the curve of the arch to the supports at each end, and
     every part of the arch is under compression; in a suspension bridge
     the cables ride freely across the towers and carry the load to the
     anchorages at either end; in a cable-stayed bridge the cables are
     attached to the towers, which alone bear the load, in a radial
     pattern (a fan, from several points on the road to one point at the
     top of the tower) or a parallel pattern (side by side).
   - PBS Building Big, "Arch bridges, how they're built": an arch is
     unstable until its two halves meet in the middle.
   - Historic England, list entry 1021325: Tarr Steps is a clapper bridge
     of flat sandstone slabs, with 17 spans set on stone piers, crossing
     the River Barle; Exmoor National Park: a 17 span clapper bridge.
   - Institution of Civil Engineers, "Sydney Harbour Bridge": a steel arch
     bridge, nicknamed the Coathanger, built as two halves that met on 19
     August 1930.
   - Pont du Gard (pontdugard.fr), "The monument": a bridge-aqueduct built
     by the Romans around the year 50, three rows of arches one above the
     other; it carried water to Nimes.
   - Golden Gate Bridge (goldengate.org), "Facts and figures": a suspension
     bridge; each main cable is made of 27,572 wires; open to cars on 29
     May 1937.
   - Institution of Civil Engineers, "Forth Replacement Crossing": the
     Queensferry Crossing is a three-tower cable-stayed bridge with a zone
     of crossed cables at mid-span.
   - Institution of Civil Engineers, "Millau Viaduct": spans the Tarn
     gorge in southern France; its deck is suspended from seven steel
     pylons, each supporting 11 cable stays on each side.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.bridges = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'beam', 'arch', 'susp'
   or 'stayed'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the space chart */
  var WAIT = 2745;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  /* the model: the road's height, the two banks, and the water */
  var DY = 236, BL = 40, BR = 380, MID = 210, WY = 332;

  var KINDS = [
    { id: 'beam', name: 'Beam', secret: 'Pushes straight down' },
    { id: 'arch', name: 'Arch', secret: 'Pushes out to the ends' },
    { id: 'susp', name: 'Suspension', secret: 'Held by big cables' },
    { id: 'stayed', name: 'Cable-stayed', secret: 'Cables go to towers' }
  ];
  /* look: how the model draws it */
  var CARDS = [
    { id: 'log', k: 'beam', name: 'Log over a stream', look: 'log', ask: 'A tree trunk laid across a stream, resting on the bank at each end.',
      says: 'Beam! A log over a stream is the simplest beam bridge: a flat beam held up at each end.' },
    { id: 'tarr', k: 'beam', name: 'Tarr Steps', look: 'clapper', ask: 'Tarr Steps on Exmoor: big flat stone slabs laid on stone piers, all the way across the River Barle.',
      says: 'Beam! Tarr Steps is a clapper bridge: flat stone slabs resting on stone piers, with 17 spans.' },
    { id: 'piers', k: 'beam', name: 'Deck on piers', look: 'deck', ask: 'A long, straight, flat road resting on short pillars, each one standing under it.',
      says: 'Beam! The weight of a beam bridge pushes straight down on the piers under it.' },
    { id: 'sydney', k: 'arch', name: 'Sydney Harbour', look: 'steel', ask: 'The Sydney Harbour Bridge, nicknamed the Coathanger: a great steel curve over the harbour.',
      says: 'Arch! The Sydney Harbour Bridge is a steel arch bridge. It was built as two halves that met in the middle.' },
    { id: 'pont', k: 'arch', name: 'Pont du Gard', look: 'roman', ask: 'The Pont du Gard in France: built by the Romans to carry water, with three rows of round stone curves, one above the other.',
      says: 'Arch! The Pont du Gard is a bridge-aqueduct built by the Romans, with three rows of arches one above the other.' },
    { id: 'curve', k: 'arch', name: 'Weight goes outward', look: 'stone', ask: 'A bridge whose weight is carried along a curve, out to strong supports at each end.',
      says: 'Arch! In an arch bridge the weight is carried outward along the curve to the supports at each end, and every part of the arch is squeezed.' },
    { id: 'golden', k: 'susp', name: 'Golden Gate Bridge', look: 'susp', col: '#c0402c', ask: 'The Golden Gate Bridge in San Francisco: a road held up by huge cables that run over two tall towers.',
      says: 'Suspension! The Golden Gate Bridge is a suspension bridge. Each of its main cables is made of 27,572 wires.' },
    { id: 'anchor', k: 'susp', name: 'Tied at both ends', look: 'susp', col: '#7a8490', ask: 'Big cables ride over the tops of two towers and are fixed into the ground at each end.',
      says: 'Suspension! The cables of a suspension bridge ride over the towers and carry the weight to anchorages at each end.' },
    { id: 'far', k: 'susp', name: 'Spans the farthest', look: 'susp', col: '#5a7a9a', wide: 1, ask: 'The kind of bridge that can reach the farthest between its towers: 2,000 to 7,000 feet.',
      says: 'Suspension! Suspension bridges can span 2,000 to 7,000 feet, farther than any other kind of bridge.' },
    { id: 'queensferry', k: 'stayed', name: 'Queensferry Crossing', look: 'three', ask: 'The Queensferry Crossing in Scotland: three tall towers, with straight cables that cross over each other between them.',
      says: 'Cable-stayed! The Queensferry Crossing is a cable-stayed bridge with three towers, and some of its cables cross over each other halfway between the towers.' },
    { id: 'millau', k: 'stayed', name: 'Millau Viaduct', look: 'millau', ask: 'The Millau Viaduct in France: a road high over the valley of the river Tarn, held by straight cables from seven tall masts.',
      says: 'Cable-stayed! The road of the Millau Viaduct hangs from straight cables on seven steel pylons, 11 on each side of each one.' },
    { id: 'fan', k: 'stayed', name: 'Cables like a fan', look: 'fan', ask: 'Straight cables run from the top of one tower down to the road, spread out like a fan.',
      says: 'Cable-stayed! In a cable-stayed bridge the cables are fixed to the towers, which carry the load. They can spread like a fan, or run side by side.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'anchor', q: 'Which bridge has cables that ride over its towers and are fixed into the ground at each end?',
      opts: ['A suspension bridge', 'A beam bridge', 'An arch bridge'], right: 0,
      why: 'In a suspension bridge the cables ride over the towers and carry the weight to anchorages at each end.' },
    { id: 'beam', q: 'Where does the weight of a beam bridge go?',
      opts: ['Straight down onto the piers', 'Up into the cables', 'Into the sky'], right: 0,
      why: 'The weight of a beam bridge pushes straight down on the piers that hold it up.' },
    { id: 'arch', q: 'In an arch bridge, where does the weight go?',
      opts: ['Out along the curve to the ends', 'Straight up into the air', 'Into the water'], right: 0,
      why: 'An arch carries the weight outward along its curve to the supports at each end.' },
    { id: 'far', q: 'Which kind of bridge can reach the farthest between its supports?',
      opts: ['A suspension bridge', 'A beam bridge', 'A path of stepping stones'], right: 0,
      why: 'Suspension bridges can span 2,000 to 7,000 feet, farther than any other kind.' },
    { id: 'tarr', q: 'What is Tarr Steps on Exmoor made of?',
      opts: ['Big flat stone slabs on stone piers', 'Steel cables hung from two tall towers', 'Wooden planks'], right: 0,
      why: 'Tarr Steps is a clapper bridge: flat sandstone slabs resting on stone piers.' },
    { id: 'wires', q: 'What is each main cable of the Golden Gate Bridge made of?',
      opts: ['27,572 wires', 'One thick steel rod', 'Rope'], right: 0,
      why: 'Each main cable of the Golden Gate Bridge is made of 27,572 wires.' },
    { id: 'coat', q: 'What is the Sydney Harbour Bridge nicknamed?',
      opts: ['The Coathanger', 'The Tall Ladder', 'The Steel Spoon'], right: 0,
      why: 'It is called the Coathanger because of the shape of its arch.' },
    { id: 'stayed', q: 'In a cable-stayed bridge, where do the cables go?',
      opts: ['Straight from the towers to the road', 'Over the towers to the ground at each end', 'Under the road'], right: 0,
      why: 'In a cable-stayed bridge the cables are fixed to the towers, and run straight down to the road.' }
  ];

  GG.BRIDGES_FACTS = [
    'A beam bridge is a flat beam held up at each end. Its weight pushes straight down on the piers.',
    'Beam bridges rarely span more than 250 feet.',
    'Tarr Steps, on Exmoor, is a clapper bridge: flat sandstone slabs on stone piers, with 17 spans across the River Barle.',
    'In an arch bridge the weight is carried outward along the curve to the supports at each end, and every part of the arch is squeezed.',
    'An arch cannot stand on its own while it is being built, until its two halves meet in the middle.',
    'The Sydney Harbour Bridge is a steel arch bridge, nicknamed the Coathanger. Its two halves met on 19 August 1930.',
    'The Pont du Gard in France is a bridge-aqueduct built by the Romans around the year 50, with three rows of arches. It carried water to the town of N\u00eemes.',
    'In a suspension bridge the cables ride over the towers and carry the weight to anchorages at each end. Suspension bridges can span 2,000 to 7,000 feet.',
    'Each main cable of the Golden Gate Bridge is made of 27,572 wires. The bridge opened to cars on 29 May 1937.',
    'In a cable-stayed bridge the cables are fixed to the towers, which carry the load. The cables can spread out like a fan, or run side by side.',
    'The Millau Viaduct in France crosses the Tarn valley. Its road hangs from seven steel pylons, each holding 11 cables on each side.'
  ];

  function poly(c, P) { pen(c, P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); shut(c); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fill(); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function kindOf(id) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i]; return KINDS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('bridges-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  function label(c, text, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = c.measureText(text).width + 16;
    rect(c, 'rgba(255,255,255,0.94)', x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }
  function arrow(c, x1, y1, x2, y2) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    nib(c, '#f08a10', 4); c.lineCap = 'round'; sline(c, x1, y1, x2 - Math.cos(a) * 6, y2 - Math.sin(a) * 6); c.lineCap = 'butt';
    c.fillStyle = '#f08a10'; poly(c, [x2, y2, x2 - Math.cos(a - 0.5) * 13, y2 - Math.sin(a - 0.5) * 13, x2 - Math.cos(a + 0.5) * 13, y2 - Math.sin(a + 0.5) * 13]);
  }
  /* the river between its banks, the same for every card; the far valley for the viaduct */
  function land(c, deep) {
    var g = c.createLinearGradient(0, 0, 0, DY);
    g.addColorStop(0, '#8ec8ee'); g.addColorStop(1, '#d8eef8');
    c.fillStyle = g; c.fillRect(0, 0, CW, CH);
    c.fillStyle = '#b8d8a8'; poly(c, [0, DY - 30, 90, DY - 52, 200, DY - 36, 320, DY - 58, 450, DY - 40, CW, DY - 54, CW, DY, 0, DY]);
    rect(c, '#4a90c8', BL, WY, BR - BL, CH - WY);
    c.fillStyle = 'rgba(255,255,255,0.35)'; for (var i = 0; i < 6; i++) c.fillRect(BL + 40 + i * 52, WY + 18 + (i % 2) * 18, 22, 2);
    var cut = deep ? 70 : 40;
    c.fillStyle = '#8a6a48'; poly(c, [0, DY + 2, BL, DY + 2, BL + cut, WY + 2, BL + cut, CH, 0, CH]); poly(c, [CW, DY + 2, BR, DY + 2, BR - cut, WY + 2, BR - cut, CH, CW, CH]);
    rect(c, '#6aa84a', 0, DY - 2, BL + 2, 8); rect(c, '#6aa84a', BR - 2, DY - 2, CW - BR + 2, 8);
  }
  function car(c, x, y) {
    rect(c, '#e0503a', x - 14, y - 11, 28, 8);
    rect(c, '#e0503a', x - 7, y - 17, 13, 7); rect(c, '#bfe4f4', x - 5, y - 15, 9, 4);
    c.fillStyle = '#2a2a2a'; circ(c, x - 8, y - 3, 3.4); circ(c, x + 8, y - 3, 3.4);
  }
  function walker(c, x, y, t) {
    var s = Math.sin(t * 9) * 3;
    nib(c, '#3a4a6a', 3); c.lineCap = 'round';
    sline(c, x, y - 12, x - s, y); sline(c, x, y - 12, x + s, y);
    nib(c, '#e05a8a', 5); sline(c, x, y - 24, x, y - 12);
    c.lineCap = 'butt'; c.fillStyle = '#f0c8a0'; circ(c, x, y - 29, 5);
  }
  /* each kind of bridge, drawn whole; returns where its weight goes, as arrows [x1, y1, x2, y2, ...] */
  function build(c, C, t) {
    var i, x, A = [];
    switch (C.look) {
      case 'log': {
        rect(c, '#7a5232', BL - 16, DY - 14, BR - BL + 32, 16);
        nib(c, 'rgba(60,36,20,0.5)', 1.5); for (i = 0; i < 14; i++) { x = BL - 6 + i * 26; sline(c, x, DY - 11, x + 14, DY - 11); sline(c, x + 8, DY - 4, x + 20, DY - 4); }
        c.fillStyle = '#c8a070'; c.beginPath(); c.ellipse(BR + 16, DY - 6, 4, 8, 0, 0, TAU); c.fill();
        A = [BL - 4, DY + 2, BL - 4, DY + 40, BR + 4, DY + 2, BR + 4, DY + 40];
        return { A: A, y: DY - 14, walk: 1 };
      }
      case 'clapper': {
        var ty = WY - 18, n = 6, w = (BR - BL - 60) / n;
        for (i = 0; i <= n; i++) {
          x = BL + 30 + i * w;
          for (var j = 0; j < 3; j++) rect(c, j % 2 ? '#8a8478' : '#9a9488', x - 11 + (j % 2) * 2, ty + 4 + j * 6, 20, 6);
        }
        for (i = 0; i < n; i++) { x = BL + 30 + i * w; rect(c, '#a8a090', x - 4, ty - 6, w + 8, 10); nib(c, 'rgba(60,56,48,0.45)', 1.5); c.strokeRect(x - 4, ty - 6, w + 8, 10); }
        rect(c, '#a8a090', BL, ty - 6, 34, 10); rect(c, '#a8a090', BR - 34, ty - 6, 34, 10);
        for (i = 1; i < n; i++) A.push(BL + 30 + i * w, ty + 6, BL + 30 + i * w, ty + 40);
        return { A: A, y: ty - 6, walk: 1 };
      }
      case 'deck': {
        for (i = 1; i <= 4; i++) { x = BL + i * (BR - BL) / 5; rect(c, '#a0a4a8', x - 7, DY + 8, 14, CH - DY); rect(c, 'rgba(0,0,0,0.12)', x + 3, DY + 8, 4, CH - DY); }
        rect(c, '#b8bcc0', BL - 10, DY - 8, BR - BL + 20, 14); rect(c, '#55585c', BL - 10, DY - 10, BR - BL + 20, 3);
        for (i = 1; i <= 4; i++) { x = BL + i * (BR - BL) / 5; A.push(x, DY + 14, x, DY + 52); }
        return { A: A, y: DY - 10 };
      }
      case 'steel': {
        rect(c, '#c8b890', BL - 22, DY - 70, 28, 110); rect(c, '#c8b890', BR - 6, DY - 70, 28, 110);
        var top = 96, arc = function (u, lift) { var s = u * 2 - 1; return [BL + 8 + u * (BR - BL - 16), DY + 18 - (DY + 18 - top - lift) * (1 - s * s)]; };
        nib(c, '#7a8a96', 2);
        for (i = 1; i < 20; i++) { var p = arc(i / 20, 0); if (p[1] < DY - 8) sline(c, p[0], p[1], p[0], DY - 8); }
        nib(c, '#7a8a96', 7); c.beginPath(); for (i = 0; i <= 40; i++) { p = arc(i / 40, 0); if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); } c.stroke();
        nib(c, '#8a9aa6', 4); c.beginPath(); for (i = 0; i <= 40; i++) { p = arc(i / 40, 22); if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); } c.stroke();
        nib(c, '#7a8a96', 1.5); for (i = 0; i < 20; i++) { var a1 = arc(i / 20, 0), b1 = arc((i + 1) / 20, 22); sline(c, a1[0], a1[1], b1[0], b1[1]); }
        rect(c, '#b0b4b8', BL - 10, DY - 8, BR - BL + 20, 10); rect(c, '#55585c', BL - 10, DY - 10, BR - BL + 20, 3);
        var e1 = arc(0.12, 0), e2 = arc(0.88, 0);
        A = [e1[0] + 10, e1[1] - 14, e1[0] - 14, e1[1] + 22, e2[0] - 10, e2[1] - 14, e2[0] + 14, e2[1] + 22];
        return { A: A, y: DY - 10 };
      }
      case 'roman': {
        var rows = [[WY + 2, 266, 4], [266, 238, 7], [238, 222, 14]], col = '#d8c08a';
        for (var r = 0; r < 3; r++) {
          var y0 = rows[r][0], y1 = rows[r][1], m = rows[r][2], ww = (BR - BL + 20) / m;
          rect(c, col, BL - 10, y1, BR - BL + 20, y0 - y1);
          c.fillStyle = r === 0 ? '#4a90c8' : '#a8c8e0';
          for (i = 0; i < m; i++) {
            var cx = BL - 10 + (i + 0.5) * ww, rr = ww * 0.36, base = y0, h = (y0 - y1) * 0.72;
            c.beginPath(); c.moveTo(cx - rr, base); c.lineTo(cx - rr, base - h + rr); c.arc(cx, base - h + rr, rr, Math.PI, 0); c.lineTo(cx + rr, base); c.fill();
          }
          nib(c, 'rgba(120,96,60,0.5)', 1.5); sline(c, BL - 10, y1, BR + 10, y1);
        }
        rect(c, col, BL - 10, 212, BR - BL + 20, 10); rect(c, '#5aa0d8', BL - 10, 210, BR - BL + 20, 3);
        A = [BL + 20, 300, BL - 6, 330, BR - 20, 300, BR + 6, 330];
        return { A: A, y: 0, water: 1 };
      }
      case 'stone': {
        c.fillStyle = '#c8b898';
        c.beginPath(); c.moveTo(BL - 10, DY - 2); c.lineTo(BR + 10, DY - 2); c.lineTo(BR + 10, WY + 4); c.lineTo(BR - 8, WY + 4);
        c.quadraticCurveTo(MID, DY - 20, BL + 8, WY + 4); c.lineTo(BL - 10, WY + 4); c.fill();
        nib(c, 'rgba(110,90,60,0.45)', 1.5);
        for (i = 0; i < 13; i++) { var u2 = (i + 0.5) / 13, xa = (1 - u2) * (1 - u2) * (BL + 8) + 2 * u2 * (1 - u2) * MID + u2 * u2 * (BR - 8), ya = (1 - u2) * (1 - u2) * (WY + 4) + 2 * u2 * (1 - u2) * (DY - 20) + u2 * u2 * (WY + 4); sline(c, xa, ya, xa + (xa - MID) * 0.08, ya - 14); }
        rect(c, '#a89878', BL - 10, DY - 8, BR - BL + 20, 8);
        A = [BL + 50, WY - 46, BL + 14, WY - 6, BR - 50, WY - 46, BR - 14, WY - 6];
        return { A: A, y: DY - 8 };
      }
      case 'susp': {
        var w2 = C.wide ? 116 : 90, T1 = MID - w2, T2 = MID + w2, tt = 96, col2 = C.col, sag = DY - 30;
        rect(c, '#b0b4b8', 0, DY - 8, 420, 10); rect(c, '#55585c', 0, DY - 10, 420, 3);
        var cab = function (x3) {
          if (x3 <= T1) return DY - 6 + (tt - DY + 6) * (x3 - 4) / (T1 - 4);
          if (x3 >= T2) return DY - 6 + (tt - DY + 6) * (416 - x3) / (416 - T2);
          var s = (x3 - MID) / w2; return sag + (tt - sag) * s * s;
        };
        nib(c, col2, 1.5); for (x = 10; x < 412; x += 13) { var cy = cab(x); if (cy < DY - 12) sline(c, x, cy, x, DY - 9); }
        nib(c, col2, 4); c.beginPath(); c.moveTo(4, DY - 6); for (x = 6; x <= 416; x += 4) c.lineTo(x, cab(x)); c.stroke();
        [T1, T2].forEach(function (X) { rect(c, col2, X - 8, tt - 6, 6, CH - tt); rect(c, col2, X + 3, tt - 6, 6, CH - tt); rect(c, col2, X - 8, tt + 20, 17, 5); rect(c, col2, X - 8, tt + 70, 17, 5); });
        rect(c, '#8a8a84', 0, DY - 8, 14, 22); rect(c, '#8a8a84', 406, DY - 8, 14, 22);
        A = [T1 - 14, cab(T1 - 14) + 4, 24, cab(24) + 4, T2 + 14, cab(T2 + 14) + 4, 396, cab(396) + 4];
        return { A: A, y: DY - 10 };
      }
      default: {
        /* cable-stayed: one tower (a fan), three (crossing in between) or the viaduct's many masts */
        var Ts = C.look === 'three' ? [80, MID, 340] : C.look === 'millau' ? [60, 160, 260, 360] : [MID], top2 = C.look === 'fan' ? 90 : C.look === 'three' ? 118 : DY - 72;
        var reach = C.look === 'fan' ? 170 : C.look === 'three' ? 96 : 46, step = C.look === 'fan' ? 17 : C.look === 'three' ? 12 : 9;
        if (C.look === 'millau') Ts.forEach(function (X) { rect(c, '#c8ccd0', X - 6, DY + 2, 12, CH - DY); });
        rect(c, '#b0b4b8', 0, DY - 8, 420, 10); rect(c, '#55585c', 0, DY - 10, 420, 3);
        nib(c, '#e8e8ec', 1.5);
        Ts.forEach(function (X) { for (var d = 14; d <= reach; d += step) { var hy = top2 + 6 + (d / reach) * (C.look === 'fan' ? 4 : 14); sline(c, X, hy, X - d, DY - 9); sline(c, X, hy, X + d, DY - 9); } });
        Ts.forEach(function (X) { rect(c, C.look === 'millau' ? '#d8dce0' : '#9ca0a4', X - 4, top2, 8, (C.look === 'millau' ? DY : CH) - top2); });
        var X0 = Ts[Math.floor(Ts.length / 2)];
        A = [X0 - reach * 0.7, DY - 14, X0 - 6, top2 + 12, X0 + reach * 0.7, DY - 14, X0 + 6, top2 + 12];
        return { A: A, y: DY - 10 };
      }
    }
  }

  /* draws a card's scene; u goes 0 to 1 over the run, then holds */
  function scene(c, C, t, u, play) {
    land(c, C.look === 'millau');
    var k = play ? ease(u) : 0;
    if (k <= 0) return;
    /* built from both banks at once, meeting in the middle */
    c.save(); c.beginPath(); c.rect(0, 0, MID * k + 1, CH); c.rect(420 - MID * k - 1, 0, MID * k + 1, CH); c.clip();
    var B = build(c, C, t);
    c.restore();
    if (k < 1) return;
    var f = clamp((t - 1.7) / 1.4, 0, 1);
    if (B.water) { rect(c, '#2a78c0', BL - 10, 210, (BR - BL + 20) * f, 3); }
    else if (B.walk) walker(c, BL - 6 + (BR - BL + 12) * f, B.y, t);
    else car(c, BL - 20 + (BR - BL + 40) * f, B.y);
    var e = clamp((t - 2.2) / 0.6, 0, 1);
    if (e > 0) { c.save(); c.globalAlpha = e; for (var i = 0; i < B.A.length; i += 4) arrow(c, B.A[i], B.A[i + 1], B.A[i + 2], B.A[i + 3]); c.restore(); }
  }

  /* the key at the side: the four kinds, the one it is lit up */
  function icon(c, id, x, y) {
    nib(c, '#5a6066', 2);
    if (id === 'beam') { sline(c, x - 10, y - 2, x + 10, y - 2); sline(c, x - 7, y - 2, x - 7, y + 8); sline(c, x + 7, y - 2, x + 7, y + 8); }
    else if (id === 'arch') { c.beginPath(); c.arc(x, y + 8, 10, Math.PI, 0); c.stroke(); sline(c, x - 11, y - 2, x + 11, y - 2); }
    else if (id === 'susp') { sline(c, x - 6, y - 9, x - 6, y + 8); sline(c, x + 6, y - 9, x + 6, y + 8); c.beginPath(); c.moveTo(x - 11, y + 3); c.lineTo(x - 6, y - 9); c.quadraticCurveTo(x, y + 2, x + 6, y - 9); c.lineTo(x + 11, y + 3); c.stroke(); sline(c, x - 11, y + 3, x + 11, y + 3); }
    else { sline(c, x, y - 10, x, y + 8); sline(c, x, y - 8, x - 10, y + 3); sline(c, x, y - 8, x + 10, y + 3); sline(c, x, y - 4, x - 5, y + 3); sline(c, x, y - 4, x + 5, y + 3); sline(c, x - 11, y + 3, x + 11, y + 3); }
  }
  function effect(c, C, f, t) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 420, 82, 170, 252);
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which kind?', 505, 102, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var id = KINDS[i].id, y = 134 + i * 40, on = id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 428, y - 16, 154, 32);
      rect(c, '#e8eef2', 434, y - 13, 26, 26); icon(c, id, 447, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.textAlign = 'left'; c.fillText(KINDS[i].name, 466, y, 112); c.textAlign = 'center';
    }
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 505, 306, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var BR_ = GG.Bridges = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, bridges: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 90, -300, -1180, 5, true, 2); },
    labelOf: function () { return ['BRIDGE', 'bridge model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to sort the bridges' : 'Tap to look at today\u2019s bridges';
    },

    /* ---------- in the world ---------- */
    /* a little table with a model river and a red suspension bridge over it. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        GG.dr.stand(c);
        rect(c, '#8a6a48', -16, -21, 32, 3);
        rect(c, '#4a90c8', -10, -21, 20, 3);
        rect(c, '#9a9ea2', -16, -25, 32, 2);
        rect(c, '#c0402c', -9, -35, 2, 14); rect(c, '#c0402c', 7, -35, 2, 14);
        nib(c, '#c0402c', 0.8); c.beginPath(); c.moveTo(-16, -25); c.lineTo(-8, -35); c.quadraticCurveTo(0, -26, 8, -35); c.lineTo(16, -25); c.stroke();
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('br-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var C = v.run || (v.stage === 'guess' ? this.nextCard() : null), t = -1;
      if (!C && v.last) C = cardOf(v.last);
      if (!C) C = order()[0];
      if (v.stage === 'run' && v.run) {
        t = GG.dr.run(this, v, now, RUN, HOLD);
        if (t === null) return;
      } else if (v.last === C.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play ? clamp(t / 1.6, 0, 1) : 0, play);
      if (play) effect(c, C, f, t);
      else { c.fillStyle = '#e09a10'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', MID, 170); }
      c.restore();
      if (t >= RUN) {
        var ok = G[C.id] === C.k;
        rect(c, 'rgba(255,255,255,0.94)', 380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; cfont(c, '800 17px Nunito, sans-serif');
        c.fillText(kindOf(C.k).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      if (play && f > 0.3) label(c, C.name, MID, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      cfont(c, '800 16px Nunito, sans-serif');
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === C ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.k; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(BR_, {
    key: 'bridges', pre: 'br', per: PER_DAY, order: order, qs: QS, facts: GG.BRIDGES_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Here are four kinds of bridge: beam, arch, suspension and cable-stayed. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which kind of bridge is it?';
    },
    run: 'Watch it being built\u2026', more: 'And a question about bridges:',
    rest: 'Those were today\u2019s three bridges. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three bridges for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the bridge model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(BR_, { key: 'bridges', pre: 'br', hint: 'Near here there is a model of a river with a bridge over it. Is it a beam, an arch, a suspension or a cable-stayed bridge?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
