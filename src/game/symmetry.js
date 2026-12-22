/* Guin's Garden - v1.224: Bilateral, radial or asymmetrical?

   A symmetry board: on the left, an animal where it lives, like a
   butterfly on a leaf, a sea star on the sand or a sponge on a reef; on
   the right, the same animal on a dark board. Each day three cards come
   up, one at a time, out of twelve, and she says what symmetry its body
   has: bilateral, radial or none at all (asymmetrical). Then the board
   shows it: one line down the middle with two matching halves, lines all
   round the middle, or a line that turns all the way round and never
   finds two halves that match.
   Every fact was checked (December 2026):
   - OpenStax, Biology 2e, 27.2 "Features Used to Classify Animals":
     radial symmetry is the arrangement of body parts around a central
     axis, like a bicycle wheel or a pie; bilateral symmetry divides the
     animal through one plane into right and left halves; animals with
     bilateral symmetry have a head and a tail end, a front and back, and
     right and left sides; it promoted cephalization (the nervous system
     gathered at the front end) and allows streamlined, directional
     motion; radially symmetrical animals may be sedentary, slow or
     floating, and meet the environment equally from all directions;
     asymmetry is seen in two clades, the Parazoa (sponges) and Placozoa;
     the jellyfish and sea anemone are shown as radial, the butterfly as
     bilateral (Figure 27.7).
   - OpenStax, Biology 2e, 28.1 "Phylum Porifera": sponges are generally
     sessile as adults, attached to a fixed surface; water enters through
     numerous pores (ostia) and leaves through a large opening (the
     osculum); most sponges are supported by small spicules; one class of
     sponges has been used as bath sponges; Placozoa contains Trichoplax.
   - OpenStax, Biology 2e, 28.2 "Phylum Cnidaria": cnidarians, such as
     jellyfish ("sea jellies"), sea anemones, corals and Hydra, show
     radial or biradial symmetry; the stinging cell is the cnidocyte.
   - OpenStax, Biology 2e, 28.7 "Superphylum Deuterostomia": adult
     echinoderms show pentaradial symmetry, with parts arrayed in
     multiples of five around a central axis, while their larvae have
     bilateral symmetry; sea urchins, sand dollars and brittle stars are
     echinoderms, named for their prickly skin.
   - NOAA Ocean Service, "What is a sponge?": sponges are simple animals
     that do not move about, found in a wide variety of colours, shapes
     and sizes, round, encrusting or branching.
   - US EPA ReefLink, "Tube, barrel and finger sponges": the tube sponge
     has long tube-shaped growths; the finger sponge has finger-shaped
     lobes or branches; encrusting sponges grow over coral surfaces.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.symmetry = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,40,56,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 4575;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'bilat', name: 'Bilateral', short: 'Bilateral', secret: 'One middle line' },
    { id: 'radial', name: 'Radial', short: 'Radial', secret: 'Round a middle' },
    { id: 'none', name: 'Asymmetrical', short: 'None', secret: 'No halves match' }
  ];
  var CARDS = [
    { id: 'butterfly', k: 'bilat', name: 'A butterfly', ask: 'A butterfly resting on a leaf with its wings spread open.',
      says: 'Bilateral! One line down its middle splits it into a left half and a right half that match.' },
    { id: 'ladybird', k: 'bilat', name: 'A ladybird', ask: 'A red ladybird with black spots, seen from above.',
      says: 'Bilateral! A line down its back, between its two wing cases, splits it into matching halves.' },
    { id: 'frog', k: 'bilat', name: 'A frog', ask: 'A green frog sitting on a lily pad, seen from above.',
      says: 'Bilateral! It has a head end and a back end, and a left side and a right side that match.' },
    { id: 'you', k: 'bilat', name: 'Your own body', ask: 'You, standing up straight with your arms out wide.',
      says: 'Bilateral! On the outside, your left and right sides match, either side of a line from head to toe.' },
    { id: 'jelly', k: 'radial', name: 'A jellyfish', ask: 'A jellyfish seen from above, its round bell drifting in the sea.',
      says: 'Radial! Its parts are arranged round the middle of its bell, like the spokes of a wheel.' },
    { id: 'anemone', k: 'radial', name: 'A sea anemone', ask: 'A sea anemone on a rock, seen from above, with tentacles all round it.',
      says: 'Radial! Its tentacles ring its middle, so it meets the water the same way on every side.' },
    { id: 'star', k: 'radial', name: 'A sea star', ask: 'A sea star lying on the sand, with five arms.',
      says: 'Radial! Its five arms are spaced round its middle, so five different lines each split it into matching halves.' },
    { id: 'dollar', k: 'radial', name: 'A sand dollar', ask: 'A flat, round sand dollar on the sea floor.',
      says: 'Radial! Like a sea star, a sand dollar has its body arranged in fives round its middle.' },
    { id: 'tube', k: 'none', name: 'A tube sponge', ask: 'A clump of tube sponges on a reef, each tube a different height.',
      says: 'Asymmetrical! Its tubes grow every which way, so no line splits it into matching halves.' },
    { id: 'finger', k: 'none', name: 'A finger sponge', ask: 'A finger sponge on the sea floor, with lumpy branches like fingers.',
      says: 'Asymmetrical! Its branches grow at different lengths and angles, so no two halves match.' },
    { id: 'crust', k: 'none', name: 'A crust sponge', ask: 'A sponge spread thinly over a rock, like a patch of paint.',
      says: 'Asymmetrical! An encrusting sponge spreads over a rock in a patch with no set shape.' },
    { id: 'bath', k: 'none', name: 'A bath sponge', ask: 'A natural bath sponge, which was once a living animal in the sea.',
      says: 'Asymmetrical! A natural bath sponge comes from a sea sponge, and like all sponges it has no symmetry.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'line', q: 'How many lines of symmetry does a butterfly have?',
      opts: ['One', 'Five', 'None'], right: 0,
      why: 'A butterfly has one line of symmetry, down the middle of its body, between its wings.' },
    { id: 'fives', q: 'Sea stars and sand dollars have their body parts arranged in groups of which number?',
      opts: ['Five', 'Two', 'Seven'], right: 0,
      why: 'Their parts are arranged in fives, or multiples of five, round the middle.' },
    { id: 'larva', q: 'What symmetry does a baby sea star, called a larva, have?',
      opts: ['Bilateral', 'Radial', 'None'], right: 0,
      why: 'Sea star larvae have bilateral symmetry. They only become radial as they grow into adults.' },
    { id: 'sponge', q: 'Which of these animals has no symmetry at all?',
      opts: ['A sponge', 'A jellyfish', 'A butterfly'], right: 0,
      why: 'Sponges have no symmetry. No line through a sponge splits it into matching halves.' },
    { id: 'wheel', q: 'Radial symmetry is like the parts of which of these?',
      opts: ['A bicycle wheel', 'A climbing ladder', 'A rope'], right: 0,
      why: 'In radial symmetry the parts are arranged round a middle, like the spokes of a bicycle wheel or slices of a pie.' },
    { id: 'head', q: 'Animals with bilateral symmetry have a head end and a\u2026',
      opts: ['Tail end', 'Second head', 'Round middle'], right: 0,
      why: 'Animals with bilateral symmetry have a head end and a tail end, a front and a back, and a left and a right side.' },
    { id: 'sting', q: 'What are the stinging cells of jellyfish and sea anemones called?',
      opts: ['Cnidocytes', 'Feathers', 'Scales'], right: 0,
      why: 'Jellyfish, sea anemones and corals have stinging cells called cnidocytes.' },
    { id: 'holes', q: 'How does water get into a sponge?',
      opts: ['Through tiny holes', 'Through its mouth', 'Through its gills'], right: 0,
      why: 'Water flows into a sponge through lots of tiny holes in its body wall, and out of one big opening.' }
  ];
  GG.SYMMETRY_FACTS = [
    'A body has symmetry when a line can split it into two halves that match, like a picture and its mirror image.',
    'Bilateral symmetry means one line down the middle splits a body into a left half and a right half that match. Butterflies, frogs and people have it.',
    'Animals with bilateral symmetry have a head end and a tail end, a front and a back, and a left and a right side.',
    'Bilateral symmetry helps animals move forwards in one direction, and their nerves gather together at the head end.',
    'Radial symmetry means the body parts are arranged round a middle, like the spokes of a bicycle wheel or the slices of a pie.',
    'Animals with radial symmetry may stay in one place, move slowly or drift, and they meet the world the same way on every side.',
    'Jellyfish, sea anemones and corals have radial symmetry. They have stinging cells called cnidocytes.',
    'Adult sea stars, sea urchins and sand dollars have their parts arranged in fives round the middle. Their babies, called larvae, have bilateral symmetry.',
    'Sea stars, sea urchins and sand dollars are echinoderms, a name that means prickly skin.',
    'Sponges are animals with no symmetry. They come in many colours, shapes and sizes: round, spread over rocks like a crust, or branching.',
    'Adult sponges usually stay fixed in one place. Water flows in through tiny holes in the body wall and out through one big opening.',
    'Besides sponges, only one other group of animals has no symmetry: the Placozoa, which includes a tiny animal called Trichoplax.'
  ];

  /* ---------- the animals, each drawn round 0, 0, about 100 across ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  /* f draws the left side; it is drawn again, flipped, for the right */
  function both(c, f) { f(c); c.save(); c.scale(-1, 1); f(c); c.restore(); }
  /* f drawn n times, turned evenly round the middle */
  function turn(c, n, f, a0) { for (var i = 0; i < n; i++) { c.save(); c.rotate((a0 || 0) + i * TAU / n); f(c); c.restore(); } }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); }
  /* a smooth closed lump through the points */
  function blob(c, P) {
    var n = P.length / 2, i, mx, my;
    c.beginPath(); c.moveTo((P[0] + P[2]) / 2, (P[1] + P[3]) / 2);
    for (i = 1; i <= n; i++) {
      var j = (i % n) * 2, k = ((i + 1) % n) * 2;
      mx = (P[j] + P[k]) / 2; my = (P[j + 1] + P[k + 1]) / 2;
      c.quadraticCurveTo(P[j], P[j + 1], mx, my);
    }
    c.closePath();
  }
  var ART = {
    butterfly: function (c) {
      c.lineJoin = 'round'; c.lineCap = 'round';
      both(c, function (c) {
        c.fillStyle = '#f08a2a'; nib(c, '#3a2410', 2.5);
        c.beginPath(); c.moveTo(-3, -12); c.bezierCurveTo(-20, -46, -52, -44, -46, -18); c.bezierCurveTo(-42, -4, -22, 0, -3, 0); c.closePath(); c.fill(); c.stroke();
        c.beginPath(); c.moveTo(-3, 2); c.bezierCurveTo(-30, 2, -42, 22, -30, 34); c.bezierCurveTo(-20, 44, -8, 30, -3, 14); c.closePath(); c.fill(); c.stroke();
        nib(c, '#3a2410', 1.5);
        sline(c, -4, -8, -40, -26); sline(c, -4, -5, -38, -10); sline(c, -4, 5, -30, 26); sline(c, -4, 8, -16, 34);
        c.fillStyle = '#ffffff'; circ(c, -40, -18, 2.6); circ(c, -36, -30, 2.4); circ(c, -26, 32, 2.4);
        nib(c, '#3a2410', 1.8); c.beginPath(); c.moveTo(-1, -30); c.quadraticCurveTo(-6, -42, -12, -47); c.stroke();
        c.fillStyle = '#3a2410'; circ(c, -12, -47, 2.6);
      });
      c.fillStyle = '#3a2410'; ell(c, 0, 4, 4, 26); circ(c, 0, -27, 5);
    },
    ladybird: function (c) {
      c.lineCap = 'round';
      both(c, function (c) {
        nib(c, '#1a1a1a', 3);
        sline(c, -22, -6, -38, -16); sline(c, -28, 8, -42, 10); sline(c, -24, 26, -36, 40);
        nib(c, '#1a1a1a', 2); sline(c, -6, -32, -12, -44);
      });
      c.fillStyle = '#d8302a'; ell(c, 0, 8, 30, 34);
      c.fillStyle = '#1a1a1a'; ell(c, 0, -26, 16, 10);
      c.fillStyle = '#f4f0e8'; both(c, function (c) { circ(c, -8, -28, 3.5); });
      nib(c, '#1a1a1a', 2); sline(c, 0, -18, 0, 42);
      c.fillStyle = '#1a1a1a'; circ(c, 0, -12, 6);
      both(c, function (c) { circ(c, -16, 2, 6); circ(c, -20, 20, 5.5); circ(c, -10, 32, 5); });
    },
    frog: function (c) {
      c.lineJoin = 'round'; c.lineCap = 'round';
      both(c, function (c) {
        c.fillStyle = '#4a9a3a'; nib(c, '#2a5a20', 2);
        c.beginPath(); c.moveTo(-14, 20); c.lineTo(-38, 6); c.lineTo(-44, 30); c.lineTo(-24, 40); c.closePath(); c.fill(); c.stroke();
        nib(c, '#3a7a2a', 3.5); sline(c, -24, 40, -36, 50); sline(c, -24, 40, -26, 53); sline(c, -24, 40, -14, 51);
        nib(c, '#3a7a2a', 5); sline(c, -14, -8, -28, 0); sline(c, -28, 0, -32, -10);
        nib(c, '#3a7a2a', 2.5); sline(c, -32, -10, -38, -14); sline(c, -32, -10, -34, -18);
      });
      c.fillStyle = '#5ab84a'; ell(c, 0, 8, 22, 28); ell(c, 0, -18, 19, 14);
      both(c, function (c) {
        c.fillStyle = '#5ab84a'; circ(c, -12, -28, 7);
        c.fillStyle = '#1a1a1a'; circ(c, -12, -29, 3.6);
        c.fillStyle = '#ffffff'; circ(c, -13, -30.5, 1.3);
        c.fillStyle = '#3a8a2a'; circ(c, -9, 6, 3.5); circ(c, -12, 20, 3); circ(c, -5, 26, 2.5);
      });
    },
    you: function (c) {
      both(c, function (c) {
        rect(c, '#e84a5a', -22, -26, 12, 10);
        rect(c, '#e8b890', -44, -24, 24, 7);
        c.fillStyle = '#e8b890'; circ(c, -45, -20.5, 5);
        rect(c, '#3a5a9a', -11, 10, 10, 32);
        rect(c, '#2a2a2a', -13, 41, 12, 6);
      });
      rect(c, '#e84a5a', -13, -26, 26, 38);
      c.fillStyle = '#5a3a1e'; ell(c, 0, -42, 12, 9);
      c.fillStyle = '#e8b890'; circ(c, 0, -37, 10);
      c.fillStyle = '#5a3a1e'; ell(c, 0, -45, 11, 4);
      c.fillStyle = '#1a1a1a'; both(c, function (c) { circ(c, -4, -38, 1.7); });
      nib(c, '#8a3a2a', 1.6); c.beginPath(); c.arc(0, -35, 4, 0.3, Math.PI - 0.3); c.stroke();
    },
    jelly: function (c) {
      c.fillStyle = 'rgba(214,190,240,0.92)'; circ(c, 0, 0, 44);
      nib(c, 'rgba(255,255,255,0.85)', 2); c.beginPath(); c.arc(0, 0, 44, 0, TAU); c.stroke();
      turn(c, 32, function (c) { c.fillStyle = 'rgba(255,255,255,0.8)'; circ(c, 46.5, 0, 1.7); });
      turn(c, 4, function (c) { c.fillStyle = 'rgba(176,130,214,0.9)'; ell(c, 11, 0, 11, 3); });
      turn(c, 4, function (c) { nib(c, '#c05aa0', 4); c.beginPath(); c.arc(21, 0, 8, -Math.PI * 0.72, Math.PI * 0.72); c.stroke(); }, Math.PI / 4);
    },
    anemone: function (c) {
      turn(c, 8, function (c) { c.fillStyle = '#f07aa0'; ell(c, 30, 0, 18, 6); c.fillStyle = '#ffd0e0'; circ(c, 46, 0, 4); });
      turn(c, 8, function (c) { c.fillStyle = '#e0608a'; ell(c, 22, 0, 12, 4.5); }, Math.PI / 8);
      c.fillStyle = '#f0a040'; circ(c, 0, 0, 14); c.fillStyle = '#c06a20'; circ(c, 0, 0, 5);
    },
    star: function (c) {
      c.fillStyle = '#e0602a'; nib(c, '#a83a14', 2); c.lineJoin = 'round';
      c.beginPath();
      for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 17 : 48; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      c.closePath(); c.fill(); c.stroke();
      turn(c, 5, function (c) { c.fillStyle = '#f8a070'; for (var j = 1; j < 5; j++) circ(c, 0, -j * 8 - 4, 2.6 - j * 0.3); });
      c.fillStyle = '#f8a070'; circ(c, 0, 0, 5);
    },
    dollar: function (c) {
      c.fillStyle = '#ddd0c4'; circ(c, 0, 0, 44);
      nib(c, '#b8a898', 2); c.beginPath(); c.arc(0, 0, 44, 0, TAU); c.stroke();
      turn(c, 5, function (c) {
        c.fillStyle = '#c8b8a8'; ell(c, 0, -21, 6, 14);
        c.fillStyle = '#8a7868'; for (var j = 0; j < 5; j++) { circ(c, -5, -11 - j * 5, 1.1); circ(c, 5, -11 - j * 5, 1.1); }
      });
      c.fillStyle = '#9a8878'; circ(c, 0, 0, 3);
    },
    tube: function (c) {
      c.fillStyle = '#8a8070'; poly(c, [-46, 48, -42, 36, -20, 30, 6, 33, 30, 28, 46, 38, 48, 48]); c.fill();
      [[-26, 36, 52, -0.28, 11], [-5, 34, 80, 0.04, 13], [16, 34, 60, 0.22, 10], [34, 36, 32, 0.5, 8]].forEach(function (q) {
        c.save(); c.translate(q[0], q[1]); c.rotate(q[3]);
        var h = q[2], r = q[4];
        c.fillStyle = '#8a5aa8'; c.fillRect(-r, -h, r * 2, h); ell(c, 0, -h, r, r * 0.45);
        c.fillStyle = '#6a3a88'; c.fillRect(r * 0.35, -h, r * 0.65, h);
        c.fillStyle = '#3a1e50'; ell(c, 0, -h, r * 0.7, r * 0.3);
        c.fillStyle = 'rgba(255,255,255,0.25)'; for (var y = -h + 12; y < -4; y += 11) circ(c, -r * 0.4, y, 1.6);
        c.restore();
      });
    },
    finger: function (c) {
      c.fillStyle = '#e8d8a8'; ell(c, 0, 46, 48, 8);
      c.lineCap = 'round'; c.lineJoin = 'round';
      function branch(w, P) { nib(c, '#e8902a', w); c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.stroke(); }
      branch(16, [2, 44, -2, 10, -16, -22, -22, -40]);
      branch(13, [-2, 10, 18, -12, 26, -38]);
      branch(11, [-6, 24, -30, 6, -40, -8]);
      branch(10, [18, -12, 38, -6]);
      branch(9, [-16, -22, -4, -40]);
      c.fillStyle = '#b8601a';
      [[-20, -34], [-3, -36], [24, -32], [36, -6], [-38, -6], [0, 0], [-14, -14], [12, -8], [-26, 8]].forEach(function (p) { circ(c, p[0], p[1], 1.8); });
    },
    crust: function (c) {
      c.fillStyle = '#7a7a82'; poly(c, [-48, 42, -42, -6, -16, -28, 16, -22, 44, -4, 48, 42]); c.fill();
      c.fillStyle = '#8e8e96'; poly(c, [-42, -6, -16, -28, -10, -12, -30, 6]); c.fill();
      c.fillStyle = '#f0b830'; blob(c, [-38, 30, -36, 4, -20, -14, -4, -6, 8, -18, 30, -8, 38, 14, 22, 30, 4, 22, -16, 36]); c.fill();
      c.fillStyle = '#f8d060'; blob(c, [-30, 12, -20, -4, -8, 4, -18, 18]); c.fill();
      c.fillStyle = '#b07a10';
      [[-26, 22], [-10, 10], [12, -2], [26, 8], [16, 20], [-4, 26], [-28, 0]].forEach(function (p) { circ(c, p[0], p[1], 2.2); });
    },
    bath: function (c) {
      c.fillStyle = '#d8b070'; blob(c, [-42, -4, -32, -32, -6, -36, 14, -28, 38, -32, 46, -4, 38, 24, 14, 38, -14, 32, -36, 28]); c.fill();
      c.fillStyle = '#e8c890'; blob(c, [-30, -22, -8, -28, 6, -18, -14, -8, -32, -6]); c.fill();
      c.fillStyle = '#9a7238';
      [[-26, -14, 4, 3], [-6, -20, 3, 2.5], [18, -18, 5, 4], [32, -6, 3, 4], [-18, 8, 6, 4], [6, 2, 3, 3], [24, 14, 4, 3], [-30, 18, 3, 2], [0, 22, 5, 3.5], [14, 28, 2.5, 2], [-8, -4, 2, 2], [36, 10, 2, 2.5]]
        .forEach(function (h) { ell(c, h[0], h[1], h[2], h[3]); });
    }
  };
  /* where each animal lives, painted behind it on the left */
  var SEA = { jelly: 1, anemone: 2, star: 2, dollar: 2, tube: 2, finger: 2, crust: 2, bath: 0 };
  function home(c, id) {
    if (SEA[id]) {
      var g = c.createLinearGradient(0, 54, 0, 302); g.addColorStop(0, '#4a90c0'); g.addColorStop(1, '#1e5a8a');
      c.fillStyle = g; c.fillRect(18, 54, 184, 248);
      c.fillStyle = 'rgba(255,255,255,0.12)'; poly(c, [60, 54, 84, 54, 40, 302, 16, 302]); c.fill(); poly(c, [130, 54, 146, 54, 120, 302, 104, 302]); c.fill();
      if (SEA[id] === 2) { c.fillStyle = '#d8c89a'; c.fillRect(18, 262, 184, 40); }
    } else if (id === 'frog') {
      rect(c, '#5a9ab8', 18, 54, 184, 248);
      nib(c, 'rgba(255,255,255,0.3)', 2); sline(c, 30, 90, 70, 90); sline(c, 140, 270, 190, 270);
      c.fillStyle = '#4a8a3a'; c.beginPath(); c.moveTo(110, 178); c.arc(110, 178, 82, -1.3, -1.3 + TAU - 0.5); c.closePath(); c.fill();
    } else if (id === 'you') {
      rect(c, '#f4ece0', 18, 54, 184, 248); rect(c, '#d8c8a8', 18, 262, 184, 40);
    } else if (id === 'bath') {
      rect(c, '#dceaf0', 18, 54, 184, 248);
      c.fillStyle = '#ffffff'; ell(c, 110, 262, 84, 22);
      c.fillStyle = 'rgba(255,255,255,0.8)'; circ(c, 40, 100, 8); circ(c, 56, 86, 5); circ(c, 172, 120, 7);
    } else {
      rect(c, '#cfe8b8', 18, 54, 184, 248);
      c.fillStyle = '#6ab04a'; ell(c, 110, 182, 80, 100, 0.3);
      nib(c, '#4a8a3a', 3); sline(c, 70, 270, 150, 90);
    }
  }
  function art(c, id, x, y, s) { c.save(); c.translate(x, y); c.scale(s / 100, s / 100); ART[id](c); c.restore(); }
  function paintThing(c, id) {
    home(c, id);
    art(c, id, 110, id === 'you' ? 168 : 176, 150);
  }

  /* the board on the right */
  var BX0 = 214, BX1 = 402, BY0 = 56, BY1 = 300, MX = 308, MY = 170;
  /* each radial animal's lines of symmetry, by their first angle and count */
  var LINES = { jelly: [0, 4], anemone: [0, 8], star: [-Math.PI / 2, 5], dollar: [-Math.PI / 2, 5] };
  function dashed(c, a, f, col) {
    var dx = Math.cos(a) * 84 * f, dy = Math.sin(a) * 84 * f;
    nib(c, col, 3); c.setLineDash([8, 6]); sline(c, MX - dx, MY - dy, MX + dx, MY + dy); c.setLineDash([]);
  }
  function board(c, C, e, t) {
    GG.dr.still(c, 'screen-symmetry', 'board', C.id, SY._dpr || 1, BX0, BY0, BX1 - BX0, BY1 - BY0, function (e2) {
      rect(e2, '#1e3040', BX0, BY0, BX1 - BX0, BY1 - BY0);
      e2.fillStyle = 'rgba(255,255,255,0.06)';
      for (var gx = BX0 + 12; gx < BX1; gx += 16) for (var gy = BY0 + 12; gy < BY1; gy += 16) e2.fillRect(gx - 1, gy - 1, 2, 2);
      art(e2, C.id, MX, MY, 145);
    });
    if (e <= 0) return;
    c.save();
    if (C.k === 'bilat') {
      var f = clamp(e * 2, 0, 1), g = clamp(e * 2 - 1, 0, 1);
      if (g > 0) {
        c.globalAlpha = 0.16 * g; rect(c, GOLD, BX0 + 6, BY0 + 6, MX - BX0 - 8, BY1 - BY0 - 12); rect(c, GOLD, MX + 2, BY0 + 6, BX1 - MX - 8, BY1 - BY0 - 12);
        /* a fold arrow over the top: each half folds onto the other */
        c.globalAlpha = g; nib(c, GOLD, 3); c.lineCap = 'round';
        c.beginPath(); c.arc(MX, 96, 34, -Math.PI * 0.88, -Math.PI * 0.12); c.stroke();
        [-1, 1].forEach(function (m) {
          /* an arrow head at each end, pointing on round the arc */
          var q = -Math.PI / 2 - m * Math.PI * 0.38, px = MX + 34 * Math.cos(q), py = 96 + 34 * Math.sin(q);
          var dx = m * Math.sin(q), dy = -m * Math.cos(q), w;
          for (w = -0.5; w <= 0.5; w += 1) sline(c, px, py, px - 9 * (dx * Math.cos(w) - dy * Math.sin(w)), py - 9 * (dx * Math.sin(w) + dy * Math.cos(w)));
        });
        c.globalAlpha = 1;
      }
      nib(c, GOLD, 3); c.setLineDash([8, 6]); sline(c, MX, 70, MX, 70 + 216 * f); c.setLineDash([]);
    } else if (C.k === 'radial') {
      var L = LINES[C.id], n = L[1];
      for (var i = 0; i < n; i++) {
        var h = clamp(e * (n + 1) * 0.9 - i, 0, 1);
        if (h > 0) dashed(c, L[0] + i * Math.PI / n, ease(h), GOLD);
      }
      c.fillStyle = GOLD; circ(c, MX, MY, 4 * clamp(e * 3, 0, 1));
    } else {
      /* a line turns all the way round: no place gives two matching halves */
      var a = -Math.PI / 2 + ease(clamp(e * 1.2, 0, 1)) * Math.PI * 0.75;
      dashed(c, a, 1, 'rgba(255,138,106,0.95)');
      var x = clamp(e * 3 - 2, 0, 1);
      if (x > 0) {
        c.globalAlpha = x; nib(c, '#ff8a6a', 5); c.lineCap = 'round';
        sline(c, 368, 74, 388, 94); sline(c, 388, 74, 368, 94);
      }
    }
    c.restore();
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  var SAY = { bilat: 'one line of symmetry', radial: 'lines all round the middle', none: 'no line of symmetry' };
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#1e3040', '#e0e8f0', true);
    GG.dr.backdrop(c, '#eef2f6', '#e0e6ee');
    GG.dr.still(c, 'screen-symmetry', 'thing', C.id, SY._dpr || 1, 18, 54, 184, 248, function (e2) { paintThing(e2, C.id); });
    board(c, C, play ? clamp((t - 0.4) / 2.2, 0, 1) : 0, t);
    if (play) GG.dr.lateLabel(c, label, t, SAY[C.k], 110, 318);
    c.restore();
  }

  /* the key at the side: a butterfly with one line, a sea star with five, a lumpy sponge */
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#1e3040', x - 16, y - 16, 32, 32);
    if (id === 'bilat') art(c, 'butterfly', x, y + 1, 26);
    else if (id === 'radial') art(c, 'star', x, y + 1, 26);
    else art(c, 'bath', x, y, 26);
    nib(c, GOLD, 1.5); c.setLineDash([3, 2]);
    if (id === 'bilat') sline(c, x, y - 14, x, y + 14);
    else if (id === 'radial') for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * Math.PI / 5; sline(c, x - Math.cos(a) * 14, y + 1 - Math.sin(a) * 14, x + Math.cos(a) * 14, y + 1 + Math.sin(a) * 14); }
    c.setLineDash([]);
    c.restore();
  }
  var effect = GG.dr.keyFx('Its symmetry', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var SY = GG.Symmetry = GG.dr.kit('symmetry', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SY.order, cardOf = SY.cardOf, kindOf = SY.kindOf;
  GG.pickTable(SY, {
    key: 'symmetry', pre: 'ym', per: PER_DAY, order: order, qs: QS, facts: GG.SYMMETRY_FACTS, next: 'nextCard',
    intro: 'Most animals have symmetry: a line splits their body into halves that match. Bilateral means one line down the middle, radial means lines all round a middle, and asymmetrical means no line at all.',
    q: 'Does it have bilateral, radial or no symmetry?',
    run: 'Watch for matching halves\u2026', more: 'And a question about symmetry:',
    at: 'the symmetry board'
  });
  GG.tableBase(SY, { label: ['SYMMETRY', 'symmetry board'], prompt: ['Tap to find out about body symmetry', 'Tap to look at today\u2019s symmetry cards'], spot: [151, 1180, -300, 7, true, 2], key: 'symmetry', pre: 'ym', hint: 'Near here there is a symmetry board. Does each animal have bilateral, radial or no symmetry?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a butterfly with a dotted line down its middle, on a board on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1e3040'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#f08a2a';
      c.beginPath(); c.ellipse(-7, -36, 7, 5, -0.5, 0, Math.PI * 2); c.ellipse(7, -36, 7, 5, 0.5, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(-5, -26, 5, 4, 0.5, 0, Math.PI * 2); c.ellipse(5, -26, 5, 4, -0.5, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#ffd84a'; c.lineWidth = 1.5; c.setLineDash([3, 2]);
      c.beginPath(); c.moveTo(0, -45); c.lineTo(0, -17); c.stroke(); c.setLineDash([]);
    }], draw: ['ym-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
