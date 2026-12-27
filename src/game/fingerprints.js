/* Guin's Garden - v1.220: Arch, loop or whorl?

   A fingerprint board: one big inked fingerprint at a time, its tiny
   ridges drawn line by line. Each day three cards come up, one at a time,
   out of twelve, each with its own print and something about it, and she
   says which of the three main patterns it is. Then a glowing pen follows
   one ridge, to show where it goes: in on one side and out the other (an
   arch), in and back out the same side (a loop), or round and round (a
   whorl), and the core and the deltas are marked.
   Every fact was checked (December 2026):
   - US National Library of Medicine, MedlinePlus Genetics, "Is
     fingerprint pattern determined by genetics?": whorl, arch and loop
     patterns; the ridges begin to develop during the third month of fetal
     development and are fully formed by the sixth month; they remain the
     same throughout life; even identical twins, who have the same DNA,
     have different fingerprints.
   - US National Institute of Standards and Technology, "Fundamentals of
     AFIS Searching: Pattern Classification": plain arches have ridges
     which enter on one side of the impression and flow out the other with
     a rise or wave in the center; tented arches possess an angle, an
     upthrust, or two of the three basic characteristics of a loop; left
     and right slant loops have recurving ridges that point downward and
     to the left or right of the core; a plain whorl has one core if the
     pattern is circular; a double loop whorl has two separate loop
     formations, two cores and two deltas.
   - US Federal Bureau of Investigation, "The Science of Fingerprints:
     Classification and Uses" (Project Gutenberg): in a loop one or more
     ridges enter on either side, recurve and terminate on or toward the
     same side from whence they entered; the loop is the most numerous
     pattern, about 65 percent of all prints; whorl-type patterns occur in
     about 30 percent of all fingerprints (so arches are the fewest); the
     essentials of a loop include a delta; the plain whorl has two deltas
     and at least one ridge making a complete circuit, which may be
     spiral, oval, circular, or any variant of a circle; the core is the
     approximate center of the finger impression; the delta is the point
     nearest the center of the divergence of the type lines; the
     fingerprints of no two individuals have been found to be identical.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.fingerprints = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(52,40,44,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 4455;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'arch', name: 'Arch', short: 'Arch', secret: 'Side to side' },
    { id: 'loop', name: 'Loop', short: 'Loop', secret: 'Back the same side' },
    { id: 'whorl', name: 'Whorl', short: 'Whorl', secret: 'Round in circles' }
  ];
  /* p: how the card's print is drawn (see prints below) */
  var CARDS = [
    { id: 'plain', k: 'arch', p: 'plain', lab: 'a plain arch', name: 'Rising in the middle', ask: 'Ridges come in on one side and flow out the other side, rising gently in the middle.',
      says: 'Arch! In a plain arch the ridges enter on one side, rise in the middle and flow out the other side.' },
    { id: 'tented', k: 'arch', p: 'tented', lab: 'a tented arch', name: 'Like a tent', ask: 'Ridges cross from side to side, but in the middle they rise to a sharp point, like a tent.',
      says: 'Arch! This is a tented arch: in the middle its ridges rise to a point, with one ridge thrusting up underneath, like a tent pole.' },
    { id: 'wave', k: 'arch', p: 'wave', lab: 'an arch', name: 'A gentle wave', ask: 'Ridges that run right across the print, with a little wave in the middle.',
      says: 'Arch! The ridges of an arch run right across the print, with a rise or a wave in the middle.' },
    { id: 'fewest', k: 'arch', p: 'fewest', lab: 'a plain arch', name: 'The fewest', ask: 'The least common of the three main patterns: loops and whorls together make up about 95 of every 100 prints.',
      says: 'Arch! About 65 of every 100 fingerprints are loops and about 30 are whorls, so arches are the fewest of the three.' },
    { id: 'hairpin', k: 'loop', p: 'loopL', lab: 'a loop', name: 'In and back out', ask: 'Ridges come in from one side, curve round like a hairpin, and go back out the same side.',
      says: 'Loop! In a loop, ridges enter on one side, curve round and leave on the same side they came in.' },
    { id: 'common', k: 'loop', p: 'loopR', lab: 'a loop', name: 'The most common', ask: 'The most common fingerprint pattern of all: about 65 of every 100 prints have it.',
      says: 'Loop! Loops are the most common pattern: about 65 of every 100 fingerprints are loops.' },
    { id: 'delta', k: 'loop', p: 'loopL2', lab: 'a loop', name: 'A delta to one side', ask: 'A pattern with a core in the middle and a delta off to one side, where the ridges split apart.',
      says: 'Loop! A loop has a core, and a delta to one side: the spot where the ridges split apart and go round the loop.' },
    { id: 'slant', k: 'loop', p: 'loopR2', lab: 'a loop', name: 'Leaning to one side', ask: 'Curved ridges like hairpins that point downwards, to the left or to the right of the core.',
      says: 'Loop! The hairpin ridges of a loop point down to the left or down to the right of the core.' },
    { id: 'circles', k: 'whorl', p: 'rings', lab: 'a plain whorl', name: 'Round and round', ask: 'Ridges that go round and round in circles in the middle of the print, like a target.',
      says: 'Whorl! A plain whorl has ridges going right round in circles, with one core in the middle.' },
    { id: 'spiral', k: 'whorl', p: 'spiral', lab: 'a whorl', name: 'A spiral', ask: 'Ridges that curl round and round in a spiral in the middle of the print.',
      says: 'Whorl! A whorl has at least one ridge that goes right round, in a circle, an oval or a spiral.' },
    { id: 'twodeltas', k: 'whorl', p: 'oval', lab: 'a whorl', name: 'Two deltas', ask: 'A pattern with at least two deltas, one on each side of the middle.',
      says: 'Whorl! Every whorl has at least two deltas, where the ridges split apart round the pattern.' },
    { id: 'double', k: 'whorl', p: 'double', lab: 'a double loop whorl', name: 'Two loops in one', ask: 'Two separate loops in the middle, curled round each other, with two cores.',
      says: 'Whorl! This is a double loop whorl: two separate loops, with two cores and two deltas.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'most', q: 'Which fingerprint pattern is the most common?',
      opts: ['The loop', 'The whorl', 'The arch'], right: 0,
      why: 'Loops are the most common pattern: about 65 of every 100 fingerprints.' },
    { id: 'when', q: 'When do the ridges of a fingerprint form?',
      opts: ['Before a baby is born', 'When a child starts school', 'When a child learns to write'], right: 0,
      why: 'A baby\u2019s fingerprint ridges start to form in its third month of growing, long before it is born, and are fully formed by its sixth month.' },
    { id: 'twins', q: 'Do identical twins have the same fingerprints?',
      opts: ['No, theirs are different', 'Yes, exactly the same', 'Only on their thumbs'], right: 0,
      why: 'Even identical twins, who have the same DNA, have different fingerprints.' },
    { id: 'core', q: 'What is the middle of a fingerprint called?',
      opts: ['The core', 'The delta', 'The ridge'], right: 0,
      why: 'The core is the middle of a fingerprint.' },
    { id: 'side', q: 'In a loop, where do the ridges leave the print?',
      opts: ['The same side they came in', 'The opposite side', 'Through the very middle'], right: 0,
      why: 'In a loop, ridges come in on one side, curve round and leave on the same side.' },
    { id: 'deltas', q: 'How many deltas does a whorl have?',
      opts: ['At least two', 'None at all, ever', 'Exactly one'], right: 0,
      why: 'Every whorl has at least two deltas.' },
    { id: 'change', q: 'Do your fingerprints change as you grow up?',
      opts: ['No, they stay the same all through life', 'Yes, they change every year', 'Yes, they swap patterns each birthday'], right: 0,
      why: 'Fingerprints form before birth and stay the same all through life.' },
    { id: 'whorls', q: 'About how many of every 100 fingerprints are whorls?',
      opts: ['About 30', 'About 90', 'About 2'], right: 0,
      why: 'About 30 of every 100 fingerprints are whorls, and about 65 are loops.' }
  ];
  GG.FINGERPRINT_FACTS = [
    'Tiny ridges on your fingertips make patterns. The three main ones are arches, loops and whorls.',
    'A baby\u2019s fingerprint ridges start to form in its third month of growing, long before it is born, and are fully formed by its sixth month.',
    'Fingerprints stay the same all through life.',
    'Even identical twins, who have the same DNA, have different fingerprints.',
    'Loops are the most common pattern: about 65 of every 100 fingerprints are loops.',
    'About 30 of every 100 fingerprints are whorls, so arches are the fewest of the three.',
    'In a loop, ridges enter on one side, curve round and leave on the same side they came in.',
    'In a plain arch, ridges enter on one side and flow out the other. In a tented arch, the ridges in the middle rise to a point.',
    'The core is the middle of a fingerprint. A delta is the spot where the ridges split apart and go round the pattern.',
    'Every whorl has at least two deltas. A double loop whorl has two separate loops, with two cores and two deltas.'
  ];

  /* ---------- the prints ---------- */
  var FX = 210, FY = 180, RX = 108, RY = 124, SP = 9, GLOW = '#f0a020', INK = '#5a3a3c';
  /* the flow of the ridges round the pattern: across, the top ones curving
     down at the sides like the fingertip itself, the low ones flat */
  function B(x, y0) { var u = (x - FX) / RX, cv = Math.max(0, 62 * (1 - (y0 - FY + RY) / 190)); return y0 + cv * u * u; }
  function across(y0, fn, x0, x1) {
    var L = [];
    for (var x = x0; x < x1 - 0.1; x += 5) L.push(x, fn(x, y0));
    L.push(x1, fn(x1, y0));
    return L;
  }
  var X0 = FX - RX - 12, X1 = FX + RX + 12, PR = {};
  /* one print: its ridges (each a list of x, y pairs), the ridge the pen
     follows, its core or cores and its deltas */
  function makePrint(p) {
    var lines = [], hl = null, cores = [], deltas = [], y0, i, k, best = 1e9;
    if (p === 'plain' || p === 'tented' || p === 'wave' || p === 'fewest') {
      var tent = p === 'tented', A = tent ? 30 : p === 'wave' ? 22 : p === 'fewest' ? 26 : 28, mid = p === 'fewest' ? 172 : 190;
      var h = function (x) {
        var d = x - FX;
        if (tent) return Math.pow(Math.max(0, 1 - Math.abs(d) / 46), 1.5);
        if (p === 'wave') return 0.85 * Math.exp(-Math.pow((d + 26) / 24, 2)) + Math.exp(-Math.pow((d - 22) / 28, 2));
        return Math.exp(-Math.pow(d / 50, 2));
      };
      for (y0 = FY - RY - 4; y0 < FY + RY + 12; y0 += SP) {
        var H = A * Math.exp(-Math.pow((y0 - mid) / 46, 2)), yy = y0;
        var f = function (x, v) { return B(x, v) - H * h(x); };
        if (tent && y0 > mid + 8 && y0 < mid + 60) {
          /* below the point: the ridges meet the one thrusting up the middle */
          lines.push(across(y0, f, X0, FX - 5), across(y0, f, FX + 5, X1));
        } else lines.push(across(y0, f, X0, X1));
        if (Math.abs(yy - mid) < best) { best = Math.abs(yy - mid); hl = lines[lines.length - 1]; if (tent) hl = across(y0, f, X0, X1); }
      }
      if (tent) { var top = B(FX, mid + 8) - A * Math.exp(-Math.pow(8 / 46, 2)) + 6; lines.push([FX, top, FX, top + 54]); }
    } else if (p.charAt(0) === 'l') {
      /* a loop: hairpins opening to side s, their arms sloping down towards it */
      var s = p.charAt(4) === 'L' ? -1 : 1, two = p.length > 5, sl = two ? 0.42 : 0.28, hx = FX - s * 26, hy = two ? 170 : 178, n = 6, rmax = 4 + (n - 1) * SP;
      var sg = function (x) { return sl * Math.max(0, s * (x - hx)); };
      var bt = hy - rmax - SP * 0.5, bb = hy + rmax + SP * 0.5, xe = s < 0 ? X0 : X1;
      for (k = 0; k < n; k++) {
        var r = 4 + k * SP, yt = B(hx, hy - r), yb = B(hx, hy + r), cy2 = (yt + yb) / 2, ry2 = (yb - yt) / 2, L = [];
        for (var x = xe; s < 0 ? x <= hx : x >= hx; x -= s * 5) L.push(x, B(x, hy - r) + sg(x));
        for (i = 1; i < 18; i++) { var ph = Math.PI * i / 18; L.push(hx - s * r * Math.sin(ph), cy2 - ry2 * Math.cos(ph)); }
        for (x = hx; s < 0 ? x >= xe : x <= xe; x += s * 5) L.push(x, B(x, hy + r) + sg(x));
        lines.push(L);
        if (k === 3) hl = L;
      }
      for (y0 = FY - RY - 4; y0 < FY + RY + 12; y0 += SP) {
        if (y0 > bt && y0 < bb) {
          /* beside the head of the loop, on the far side: ridges that stop
             short of it, furthest away at its middle, where the delta is */
          var dy = Math.min(1, Math.abs(y0 - hy) / (rmax + 4)), xs = hx - s * ((rmax + 4) * Math.sqrt(1 - dy * dy) + 6 + 16 * (1 - dy));
          lines.push(s < 0 ? across(y0, B, xs, X1) : across(y0, B, X0, xs));
          continue;
        }
        var fade = y0 <= bt ? Math.max(0, 1 - (bt - y0) / 120) : Math.max(0, 1 - (y0 - bb) / 120);
        lines.push(across(y0, function (x, v) { return B(x, v) + fade * sg(x); }, X0, X1));
      }
      cores.push([hx, hy]);
      deltas.push([hx - s * (rmax + 15), hy + 2]);
    } else {
      /* a whorl: circles, an oval, a spiral or two loops curled round each other in the middle */
      var wy = 176, R = 58, sy = p === 'oval' ? 1.3 : 1.1, ring = function (r) { var L = []; for (i = 0; i <= 48; i++) { var a = i / 48 * Math.PI * 2; L.push(FX + r * Math.cos(a), wy + r * sy * Math.sin(a)); } return L; };
      if (p === 'rings' || p === 'oval') {
        for (k = 1; k * SP - 3 <= (p === 'oval' ? 46 : R); k++) { lines.push(ring(k * SP - 3)); if (k === 4) hl = lines[lines.length - 1]; }
        cores.push([FX, wy]);
        if (p === 'oval') R = 46;
      } else if (p === 'spiral') {
        var S = [];
        for (var a2 = 0; a2 < Math.PI * 2 * 5.6; a2 += 0.12) { var rr = 3 + SP * a2 / (Math.PI * 2); S.push(FX + rr * Math.cos(a2), wy - rr * sy * Math.sin(a2)); }
        lines.push(S); hl = S; cores.push([FX, wy]);
      } else {
        /* two arms curling round each other: an S in the middle */
        for (var arm = 0; arm < 2; arm++) {
          var T2 = [];
          for (var b = 0; b < Math.PI * 2 * 2.6; b += 0.12) { var r3 = 7 + SP * b / Math.PI, aa = b + arm * Math.PI; if (r3 > R) break; T2.push(FX + r3 * Math.cos(aa), wy + r3 * sy * Math.sin(aa)); }
          lines.push(T2); if (!arm) hl = T2;
        }
        lines.push([FX - 7, wy, FX + 7, wy]);
        cores.push([FX - 7, wy], [FX + 7, wy]);
      }
      var wt = wy - R * sy - SP * 0.6, wb = wy + R * sy + SP * 0.6;
      for (y0 = FY - RY - 4; y0 < FY + RY + 12; y0 += SP) {
        if (y0 > wt && y0 < wb) {
          /* beside the middle: ridges that stop short of it, furthest away level with it, where the deltas are */
          var dw = Math.min(1, Math.abs(y0 - wy) / (R * sy + 5)), xw = (R + 4) * Math.sqrt(1 - dw * dw) + 6 + 16 * (1 - dw);
          lines.push(across(y0, B, X0, FX - xw), across(y0, B, FX + xw, X1)); continue;
        }
        lines.push(across(y0, B, X0, X1));
      }
      deltas.push([FX - R - 15, wy + 2], [FX + R + 15, wy + 2]);
    }
    return { lines: lines, hl: hl, cores: cores, deltas: deltas };
  }
  function printOf(p) { return PR[p] || (PR[p] = makePrint(p)); }
  function tip(c) { c.beginPath(); c.ellipse(FX, FY, RX, RY, 0, 0, Math.PI * 2); }
  function poly(c, L, upto) {
    c.moveTo(L[0], L[1]);
    for (var i = 2; i < upto; i += 2) c.lineTo(L[i], L[i + 1]);
  }
  /* the still print: a card, the inked fingertip and its ridges */
  function paintPrint(c, p) {
    var P = printOf(p), i;
    rect(c, '#fbf8f0', 84, 46, 252, 274);
    nib(c, 'rgba(90,70,60,0.25)', 1.5); c.strokeRect(84, 46, 252, 274);
    c.save(); tip(c); c.fillStyle = '#f0dcd0'; c.fill(); c.clip();
    nib(c, INK, 3.2); c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
    for (i = 0; i < P.lines.length; i++) poly(c, P.lines[i], P.lines[i].length);
    c.stroke(); c.restore();
    nib(c, 'rgba(90,58,60,0.35)', 2); tip(c); c.stroke();
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#342a2c', '#e8dcd4', true);
    var e = play ? ease(clamp((t - 0.4) / 1.1, 0, 1)) : 0, P = printOf(C.p), i;
    GG.dr.backdrop(c, '#eef0f4', '#e2dcd6');
    GG.dr.still(c, 'screen-fingerprints', 'print', C.p, FP._dpr || 1, 80, 42, 260, 282, function (e2) { paintPrint(e2, C.p); });
    if (e > 0) {
      /* a glowing pen follows one ridge from end to end */
      var f = clamp((t - 0.6) / 2.2, 0, 1), L = P.hl, n = Math.max(4, 2 * Math.round(L.length / 2 * f));
      c.save(); tip(c); c.clip();
      c.globalAlpha = e; nib(c, GLOW, 5); c.lineCap = 'round'; c.lineJoin = 'round';
      c.beginPath(); poly(c, L, n); c.stroke();
      c.fillStyle = '#fff4c8'; circ(c, L[n - 2], L[n - 1], 4.5);
      c.restore();
      /* then the core and the deltas */
      var m = clamp((t - 1.2) / 0.6, 0, 1);
      if (m > 0) {
        c.save(); c.globalAlpha = m;
        for (i = 0; i < P.cores.length; i++) { c.fillStyle = '#2a6ad0'; circ(c, P.cores[i][0], P.cores[i][1], 5.5); }
        c.fillStyle = '#d0402a';
        for (i = 0; i < P.deltas.length; i++) {
          var dx = P.deltas[i][0], dy = P.deltas[i][1];
          c.beginPath(); c.moveTo(dx, dy - 8); c.lineTo(dx + 8, dy + 6); c.lineTo(dx - 8, dy + 6); c.closePath(); c.fill();
        }
        GG.dr.cfont(c, '800 15px Nunito, sans-serif');
        if (P.cores.length) { c.fillStyle = '#2a6ad0'; circ(c, 372, 104, 5); c.fillStyle = '#2a5ab0'; c.fillText(P.cores.length > 1 ? 'cores' : 'core', 372, 124); }
        if (P.deltas.length) { c.fillStyle = '#d0402a'; c.beginPath(); c.moveTo(372, 145); c.lineTo(379, 158); c.lineTo(365, 158); c.closePath(); c.fill(); c.fillStyle = '#b0382a'; c.fillText(P.deltas.length > 1 ? 'deltas' : 'delta', 372, 176); }
        c.restore();
      }
    }
    if (play) GG.dr.lateLabel(c, label, t, C.lab, FX, 318);
    c.restore();
  }

  /* the key at the side: a little drawing of each pattern */
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#f4eee8', x - 16, y - 16, 32, 32);
    nib(c, INK, 2); c.lineCap = 'round'; c.beginPath();
    if (id === 'arch') { for (var i = 0; i < 3; i++) { c.moveTo(x - 13, y + 8 - i * 6); c.quadraticCurveTo(x, y - 8 - i * 6, x + 13, y + 8 - i * 6); } }
    else if (id === 'loop') { for (var j = 0; j < 3; j++) { var r = 3 + j * 4; c.moveTo(x - 13, y - r + 2); c.lineTo(x + 2, y - r); c.arc(x + 2, y, r, -Math.PI / 2, Math.PI / 2); c.lineTo(x - 13, y + r + 2); } }
    else { for (var k = 1; k < 4; k++) { c.moveTo(x + k * 4, y); c.arc(x, y, k * 4, 0, Math.PI * 2); } }
    c.stroke();
    c.restore();
  }
  var effect = GG.dr.keyFx('Which pattern?', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var FP = GG.Fingerprints = GG.dr.kit('fingerprints', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = FP.order, cardOf = FP.cardOf, kindOf = FP.kindOf;
  GG.pickTable(FP, {
    key: 'fingerprints', pre: 'fz', per: PER_DAY, order: order, qs: QS, facts: GG.FINGERPRINT_FACTS, next: 'nextCard',
    intro: 'Look closely at a fingertip and you will see tiny ridges. They make one of three main patterns: arches, loops and whorls.',
    q: 'Is it an arch, a loop or a whorl?',
    run: 'Follow a ridge\u2026', more: 'And a question about fingerprints:',
    at: 'the fingerprint board'
  });
  GG.tableBase(FP, { label: ['FINGERPRINTS', 'fingerprint board'], prompt: ['Tap to find out about fingerprint patterns', 'Tap to look at today\u2019s fingerprint cards'], spot: [147, 1180, 300, 6, true, 2], key: 'fingerprints', pre: 'fz', hint: 'Near here there is a fingerprint board. Is each print an arch, a loop or a whorl?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a big fingerprint on a board on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#fbf8f0'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#f0dcd0'; c.beginPath(); c.ellipse(0, -31, 10, 13, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#5a3a3c'; c.lineWidth = 1.5; c.beginPath();
      for (var k = 1; k < 4; k++) { c.moveTo(k * 3, -31); c.ellipse(0, -31, k * 3, k * 3.6, 0, 0, Math.PI * 2); }
      c.stroke();
    }], draw: ['fz-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
