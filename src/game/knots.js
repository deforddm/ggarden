/* Guin's Garden - v1.417: Reef knot, bowline, clove hitch or figure-eight?

   A knots board, four knots sailors and climbers use: on the left of the
   card, a picture of something about one of them: the reef knot (the
   ancient Greeks called it the Hercules knot; it is tied right over left,
   then left over right; with both ends slipped it is the knot for
   shoelaces), the bowline (called the king of the knots; a rhyme for
   tying it has a rabbit come up its hole and go round a tree; it is
   recommended for tying down small planes), the clove hitch (two single
   hitches, one after the other; good for tying the middle of a rope to a
   post; used to start and finish a lashing) or the figure-eight knot (its
   name was printed in London in 1808; a loop of it is the knot climbers
   most often tie to their harness; it is much easier to untie than an
   overhand knot, as it does not jam); on the right, four little windows,
   where the card's one lights up in gold and comes to life: two loops of
   rope slide into each other and pull tight round a bundle of sticks, a
   rabbit comes up out of its hole, goes round the tree and back down the
   hole, a rope goes twice round a post and crosses itself, and a rope
   runs up through a pulley until its knot stops it. Each day three cards
   come up, one at a time, out of twelve, and she says which knot it is
   about. The forces boards have friction and springs, and the speed board
   has the knot as a unit of speed, but no board is about tying knots.
   Checked (December 2026):
   - Wikipedia, Reef knot: also called the square knot and the Hercules
     knot; an ancient binding knot, at least 4,000 years old, that ties the
     two ends of one rope round something, like a bundle; known to the
     ancient Greeks as the Hercules knot; its name dates from at least 1794,
     from its use to reef sails, tying part of a sail down to make it
     smaller in strong winds; two half knots, one left-handed and one
     right-handed: right over left, left over right; two of the same make a
     weak granny knot; with both ends slipped, a good way to tie shoelaces;
     used for parcels, rolls and bundles; it figures in Scouting worldwide.
   - Wikipedia, Bowline: makes a fixed loop at the end of a rope; sometimes
     called the king of the knots; first mentioned, as the Boling knot, in
     John Smith's A Sea Grammar of 1627; on a square-rigged ship a bowline
     was also a rope holding the edge of a square sail towards the bow; the
     rhyme: up through the rabbit hole, round the big tree, down through the
     rabbit hole and off goes he, with the rope's end as the rabbit; easy to
     tie and untie, even after a load; it can be tied with one hand; the
     Federal Aviation Administration recommends it for tying down light
     aircraft; along with the sheet bend and the clove hitch, one of the
     most essential knots.
   - Wikipedia, Clove hitch: two successive single hitches round an object;
     best for tying a middle part of a rope to something it crosses, like a
     fence post; useful where the length of the end needs to change;
     pioneers use it to start and finish a lashing; named in Falconer's
     dictionary of 1769, but tied in ratlines from at least the first
     quarter of the sixteenth century; tied by passing the end round the
     spar and back over itself to form an X, then round again; less reliable
     on a square post than a round one.
   - Wikipedia, Figure-eight knot: a stopper knot, very important in
     sailing, rock climbing and caving to stop ropes running out of the
     things that hold them; the figure-eight loop is the knot most often
     used to tie a rope to a climbing harness; also called the Flemish knot,
     and in heraldry the Savoy knot; the name appears in Lever's Sheet
     Anchor, or a Key to Rigging (London, 1808); much easier to untie than
     the overhand knot, as it does not jam, and larger and stronger.
   - Wikipedia, The Ashley Book of Knots: first published in 1944, after
     over 11 years of work; 3,857 numbered entries and about 7,000 drawings;
     entry 2545 has no knot, only the words This knot was mislaid.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.knots = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,40,54,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10365;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ree', name: 'Reef knot', short: 'Reef knot', secret: 'Two half knots' },
    { id: 'bow', name: 'Bowline', short: 'Bowline', secret: 'A loop that stays put' },
    { id: 'clo', name: 'Clove hitch', short: 'Clove hitch', secret: 'Holds on to a post' },
    { id: 'fig', name: 'Figure-eight knot', short: 'Figure-eight', secret: 'A stopper knot' }
  ];
  var CARDS = [
    { id: 'hercules', k: 'ree', name: 'The Hercules knot', ask: 'The ancient Greeks called it the Hercules knot, and it is at least 4,000 years old.',
      says: 'Reef knot! It is also called the square knot.' },
    { id: 'rightleft', k: 'ree', name: 'Right over left', ask: 'To tie it, you cross the ends right over left, and then left over right.',
      says: 'Reef knot! Cross them the same way twice and you get a weak granny knot instead.' },
    { id: 'laces', k: 'ree', name: 'Shoelace bows', ask: 'Tied with both of its ends pulled through as loops, it is a good way to tie shoelaces.',
      says: 'Reef knot! Sailors used it to reef sails, tying part of a sail down to make it smaller in strong winds.' },
    { id: 'kingknot', k: 'bow', name: 'King of the knots', ask: 'It is sometimes called the king of the knots, because it is so important.',
      says: 'Bowline! It makes a loop at the end of a rope that does not slip.' },
    { id: 'rabbithole', k: 'bow', name: 'Up the rabbit hole', ask: 'A rhyme helps you tie it: up through the rabbit hole, round the big tree, down through the rabbit hole and off goes he.',
      says: 'Bowline! The end of the rope is the rabbit, and the long part of the rope is the tree.' },
    { id: 'planes', k: 'bow', name: 'Tying down planes', ask: 'In the USA, the people in charge of flying recommend it for tying small planes down on the ground.',
      says: 'Bowline! It is easy to untie again, even after it has been pulled hard.' },
    { id: 'twohitches', k: 'clo', name: 'Two single hitches', ask: 'It is made of two single hitches, one after the other, round something like a pole.',
      says: 'Clove hitch! The rope crosses over itself in an X.' },
    { id: 'fencepost', k: 'clo', name: 'On a fence post', ask: 'It is a good way to tie the middle of a long rope to a fence post it passes.',
      says: 'Clove hitch! It is easy to change how long each end is.' },
    { id: 'lashing', k: 'clo', name: 'Start a lashing', ask: 'Scouts building with poles use it to start and finish a lashing, the rope that ties two poles together.',
      says: 'Clove hitch! It got its name in a sailors\u2019 dictionary in 1769.' },
    { id: 'in1808', k: 'fig', name: 'A name from 1808', ask: 'Its name was printed in a book about ships\u2019 ropes, in London, in 1808.',
      says: 'Figure-eight knot! In books it is also called the Flemish knot.' },
    { id: 'harness', k: 'fig', name: 'Tied to a harness', ask: 'A loop made with it is the knot climbers most often use to tie the rope to their harness.',
      says: 'Figure-eight knot! In sailing and climbing, it stops ropes running out of the things that hold them.' },
    { id: 'nojam', k: 'fig', name: 'Does not jam', ask: 'It is much easier to untie than an overhand knot, because it does not jam.',
      says: 'Figure-eight knot! It is also bigger and stronger than an overhand knot.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'kingq', q: 'Which knot is sometimes called the king of the knots?',
      opts: ['The bowline', 'The granny knot', 'The overhand knot'], right: 0,
      why: 'The bowline is sometimes called the king of the knots, because it is so important.' },
    { id: 'grannyq', q: 'What do you get if you cross both halves of a reef knot the same way?',
      opts: ['A granny knot', 'A bowline', 'A clove hitch'], right: 0,
      why: 'Two halves crossed the same way make a weak granny knot.' },
    { id: 'squareq', q: 'What is another name for the reef knot?',
      opts: ['The square knot', 'The bowline', 'The figure-eight'], right: 0,
      why: 'The reef knot is also called the square knot, and the Hercules knot.' },
    { id: 'rabbitq', q: 'In the rhyme for tying a bowline, what is the end of the rope?',
      opts: ['A rabbit', 'A squirrel', 'A hedgehog'], right: 0,
      why: 'The end of the rope is the rabbit: up through the hole, round the tree and back down the hole.' },
    { id: 'reefq', q: 'Why did sailors reef their sails?',
      opts: ['To make them smaller in strong winds', 'To make them a new colour', 'To wash them'], right: 0,
      why: 'Reefing ties part of a sail down, to make it smaller in strong winds.' },
    { id: 'cloveq', q: 'In which year did the clove hitch get its name, in a sailors\u2019 dictionary?',
      opts: ['1769', '1969', '1569'], right: 0,
      why: 'It was named in Falconer\u2019s dictionary of 1769, though it was tied long before that.' },
    { id: 'stopperq', q: 'What does a stopper knot like the figure-eight do?',
      opts: ['Stops a rope running out', 'Joins two ropes', 'Ties a boat to a post'], right: 0,
      why: 'A stopper knot stops a rope running out of the thing that holds it.' },
    { id: 'mislaidq', q: 'What is in entry 2545 of the famous Ashley Book of Knots?',
      opts: ['No knot, just the words This knot was mislaid', 'The biggest knot in the world', 'A knot for tying shoes'], right: 0,
      why: 'Entry 2545 has no knot in it, only the words This knot was mislaid.' }
  ];
  GG.KNOTS_FACTS = [
    'The reef knot ties the two ends of one rope together round something, like a bundle of sticks.',
    'The name reef knot goes back to at least 1794.',
    'The reef knot is used for tying parcels, rolls and bundles.',
    'The bowline was first written about, as the Boling knot, in a book called A Sea Grammar, in 1627.',
    'On old sailing ships, a bowline was also a rope that held the edge of a square sail towards the front of the ship.',
    'A bowline can be tied with one hand.',
    'The bowline, the clove hitch and the sheet bend are often called three of the most important knots.',
    'The clove hitch was tied on the rope ladders of sailing ships, called ratlines, by the early 1500s.',
    'A clove hitch holds less well on a square post than on a round one.',
    'On coats of arms, the figure-eight knot is called the Savoy knot.',
    'The figure-eight knot is used in sailing, rock climbing and caving.',
    'The Ashley Book of Knots, first printed in 1944, has 3,857 numbered entries and about 7,000 drawings.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#8ec8f0', SKY1 = '#d4ecfa', GRASS = '#7cbf5a', GRASSD = '#5a9a42',
    WOOD = '#8a5a32', WOODD = '#5e3a1e', ROPE = '#e8c88a', ROPED = '#8a6a3a', ROPE2 = '#d8e4f0', ROPE2D = '#5a6a8a', PAPER = '#fbf6e8';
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
  /* a smooth line through the points P (a Catmull-Rom curve), as points about
     step apart */
  function spline(P, step) {
    var out = [], i, k;
    step = step || 2;
    for (i = 0; i < P.length - 1; i++) {
      var p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
      var n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step));
      for (k = 0; k < n; k++) {
        var u = k / n, u2 = u * u, u3 = u2 * u;
        out.push([0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * u + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u3),
          0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * u + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u3)]);
      }
    }
    out.push(P[P.length - 1].slice());
    return out;
  }
  /* a rope along the points S, from point a to point b (as shares of the
     whole, 0 to 1), w thick: drawn a little at a time, so a later part
     lies over an earlier one where they cross */
  function rope(c, S, w, a, b, col, edge) {
    var n = S.length - 1, i0 = Math.max(0, Math.floor((a || 0) * n)), i1 = Math.min(n, Math.ceil((b === undefined ? 1 : b) * n)), i, j;
    if (i1 - i0 < 1) return;
    c.save(); c.lineJoin = 'round';
    for (i = i0; i < i1; i += 5) {
      var e = Math.min(i1, i + 6);
      c.lineCap = i === i0 ? 'round' : 'butt';
      c.beginPath(); c.moveTo(S[i][0], S[i][1]); for (j = i + 1; j <= e; j++) c.lineTo(S[j][0], S[j][1]);
      c.strokeStyle = edge || ROPED; c.lineWidth = w + 2.2; c.stroke();
      c.strokeStyle = col || ROPE; c.lineWidth = w; c.stroke();
      /* the twist of the strands, little slants across it */
      c.strokeStyle = edge || ROPED; c.globalAlpha *= 0.45; c.lineWidth = Math.max(0.8, w * 0.18); c.lineCap = 'butt';
      for (j = i; j < e; j += 2) {
        var dx = S[j + 1][0] - S[j][0], dy = S[j + 1][1] - S[j][1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * w * 0.42, ny = dx / L * w * 0.42;
        c.beginPath(); c.moveTo(S[j][0] - nx - dx * 0.4, S[j][1] - ny - dy * 0.4); c.lineTo(S[j][0] + nx + dx * 0.4, S[j][1] + ny + dy * 0.4); c.stroke();
      }
      c.globalAlpha /= 0.45;
    }
    c.lineCap = 'round'; c.beginPath(); c.moveTo(S[i1][0], S[i1][1]); c.lineTo(S[i1][0] + 0.01, S[i1][1]);
    c.strokeStyle = edge || ROPED; c.lineWidth = w + 2.2; c.stroke(); c.strokeStyle = col || ROPE; c.lineWidth = w; c.stroke();
    c.restore();
  }
  /* the same, along points given as offsets from (x, y), s big */
  function at(P, x, y, s) { return P.map(function (p) { return [x + p[0] * s, y + p[1] * s]; }); }
  /* a wooden post, its top middle at (x, y), w wide, h tall */
  function post(c, x, y, w, h) {
    c.fillStyle = WOOD; c.fillRect(x - w / 2, y, w, h);
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(x - w / 2 + 2, y, w * 0.25, h);
    c.fillStyle = WOODD; c.fillRect(x + w / 2 - w * 0.2, y, w * 0.2, h);
    c.fillStyle = '#a8784a'; ell(c, x, y, w / 2, w * 0.18);
  }
  /* a little rabbit sitting, facing right, at (x, y), s big */
  function rabbit(c, x, y, s, hop) {
    var up = hop ? Math.abs(Math.sin(hop)) * 2 * s : 0;
    y -= up;
    c.fillStyle = '#a8907a'; ell(c, x, y - 5 * s, 7 * s, 5 * s);
    c.fillStyle = '#ffffff'; circ(c, x - 7 * s, y - 6 * s, 2.2 * s);
    c.fillStyle = '#a8907a'; circ(c, x + 6 * s, y - 9 * s, 3.6 * s);
    ell(c, x + 5 * s, y - 15 * s, 1.4 * s, 4.4 * s, -0.15); ell(c, x + 7.6 * s, y - 15 * s, 1.4 * s, 4.4 * s, 0.2);
    c.fillStyle = '#e8b8b0'; ell(c, x + 5 * s, y - 15 * s, 0.6 * s, 3 * s, -0.15);
    c.fillStyle = '#2a2622'; circ(c, x + 7.4 * s, y - 9.6 * s, 0.8 * s);
    c.fillStyle = '#8a7462'; ell(c, x + 3 * s, y - 0.6 * s, 3 * s, 1.4 * s);
  }
  /* a round green tree, its foot at (x, y), s big */
  function tree(c, x, y, s) {
    c.fillStyle = WOODD; c.fillRect(x - 3 * s, y - 22 * s, 6 * s, 22 * s);
    c.fillStyle = '#4a9a3a'; circ(c, x, y - 30 * s, 14 * s); c.fillStyle = '#5aaa4a'; circ(c, x - 6 * s, y - 34 * s, 8 * s); circ(c, x + 7 * s, y - 28 * s, 8 * s);
  }
  /* a pulley block hanging from a hook, its top at (x, y), s big */
  function block(c, x, y, s) {
    nib(c, '#7a8290', 2 * s); c.beginPath(); c.arc(x, y + 3 * s, 3 * s, Math.PI, TAU); c.stroke(); sline(c, x, y + 3 * s, x, y + 7 * s);
    c.fillStyle = WOOD; GG.roundRect(c, x - 8 * s, y + 7 * s, 16 * s, 20 * s, 4 * s); c.fill();
    c.fillStyle = WOODD; c.fillRect(x - 2.5 * s, y + 9 * s, 5 * s, 16 * s);
    c.fillStyle = '#b8bcc4'; circ(c, x, y + 17 * s, 1.6 * s);
  }
  /* the two loops of a reef knot locked together, its middle at (x, y), s
     big; open by o (0 shut tight, 1 apart) */
  function reefKnot(c, x, y, s, o, w) {
    var d = (o || 0) * 16 * s, A = spline(at([[-34, -6], [-14, -6], [2, -6], [9, 0], [2, 6], [-14, 6], [-24, 7]], x - d, y, s)),
      B = spline(at([[34, 6], [14, 5], [-2, 5], [-9, 0], [-2, -5], [14, -5], [24, -7]], x + d, y, s));
    w = w || 4 * s;
    /* over and under in turn: B's lower half, then A, then B's upper half */
    rope(c, B, w, 0, 0.5, ROPE2, ROPE2D);
    rope(c, A, w, 0, 1, ROPE, ROPED);
    rope(c, B, w, 0.5, 1, ROPE2, ROPE2D);
  }
  /* a figure-eight knot lying up a rope, its middle at (x, y), s big, with
     the rope going up from its top; returns nothing */
  function eightKnot(c, x, y, s, w, col, edge) {
    var S = spline(at([[0, 30], [0, 14], [1, 8], [7, 4], [6, -3], [-2, -6], [-6, -1], [-2, 4], [5, 9], [6, 14], [0, 16], [-5, 11], [-1, 3], [0, -8], [0, -40]], x, y, s));
    rope(c, S, w || 3.6 * s, 0, 1, col, edge);
  }
  /* a gold crown, its foot at (x, y), s big */
  function crown(c, x, y, s) {
    c.fillStyle = GOLD; poly(c, [[x - 20 * s, y], [x - 22 * s, y - 22 * s], [x - 11 * s, y - 10 * s], [x, y - 26 * s], [x + 11 * s, y - 10 * s], [x + 22 * s, y - 22 * s], [x + 20 * s, y]]); c.fill();
    c.fillStyle = '#e0a82a'; c.fillRect(x - 20 * s, y - 5 * s, 40 * s, 5 * s);
    c.fillStyle = '#d84a6a'; circ(c, x, y - 12 * s, 2.6 * s); c.fillStyle = '#4a8ad8'; circ(c, x - 12 * s, y - 8 * s, 2 * s); circ(c, x + 12 * s, y - 8 * s, 2 * s);
  }
  /* a person standing, at (x, y), s big, one arm up */
  function person(c, x, y, s, shirt) {
    nib(c, '#3a3a4a', 2.6 * s); sline(c, x, y - 12 * s, x - 4 * s, y); sline(c, x, y - 12 * s, x + 4 * s, y);
    c.fillStyle = shirt || '#3a6ad8'; GG.roundRect(c, x - 4 * s, y - 25 * s, 8 * s, 14 * s, 2 * s); c.fill();
    nib(c, '#e0b088', 2 * s); sline(c, x - 3 * s, y - 23 * s, x - 7 * s, y - 32 * s); sline(c, x + 3 * s, y - 23 * s, x + 7 * s, y - 15 * s);
    c.fillStyle = '#e0b088'; circ(c, x, y - 29 * s, 4 * s);
    c.fillStyle = '#5a3a2a'; c.beginPath(); c.arc(x, y - 30 * s, 4.2 * s, Math.PI, TAU); c.fill();
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, S;
    if (id === 'hercules') {
      backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#f4ecd8');
      /* an old temple of ancient Greece, and the knot in front of it */
      c.fillStyle = '#f2ead6'; poly(c, [[44, 124], [110, 92], [176, 124]]); c.fill();
      c.fillRect(46, 124, 128, 8);
      for (i = 0; i < 5; i++) { c.fillStyle = '#f2ead6'; c.fillRect(54 + i * 26, 132, 12, 64); c.fillStyle = '#d8ccb0'; c.fillRect(62 + i * 26, 132, 3, 64); }
      c.fillStyle = '#e4d8bc'; c.fillRect(40, 196, 140, 8); c.fillRect(34, 204, 152, 8);
      reefKnot(c, 110, 240, 1.9, 0, 7);
      box(c, '4,000 years', 110, 74, 120);
      tag(c, 'the Hercules knot', 110, 282);
    } else if (id === 'rightleft') {
      backdrop(c, 18, 54, 184, 248, '#f4ecd8', '#e4d8bc');
      /* two ends of a rope, crossed right over left, then left over right */
      S = spline([[46, 226], [62, 190], [96, 136], [120, 114], [150, 96]]);
      var S2 = spline([[174, 226], [158, 190], [124, 136], [100, 114], [70, 96]]);
      rope(c, S, 9, 0, 1, ROPE2, ROPE2D);
      rope(c, S2, 9, 0, 1, ROPE, ROPED);
      box(c, 'left', 50, 248, 60); box(c, 'right', 168, 248, 66);
      tag(c, 'right over left', 110, 282);
    } else if (id === 'laces') {
      backdrop(c, 18, 54, 184, 248, '#d4ecfa', '#eef6fa');
      c.fillStyle = '#b48a5a'; c.fillRect(18, 236, 184, 66);
      /* a trainer, from the side, laced and tied in a bow */
      /* its upper, from the heel up to the ankle, down over the laces to the toe */
      c.fillStyle = '#3a6ad8'; c.beginPath(); c.moveTo(34, 226); c.lineTo(32, 178); c.quadraticCurveTo(36, 158, 56, 156); c.quadraticCurveTo(66, 166, 78, 160);
      c.lineTo(86, 144); c.lineTo(98, 148); c.lineTo(100, 164); c.quadraticCurveTo(150, 178, 182, 200); c.quadraticCurveTo(194, 212, 192, 226); c.closePath(); c.fill();
      c.fillStyle = '#5a8ae8'; c.beginPath(); c.moveTo(36, 180); c.quadraticCurveTo(40, 164, 56, 162); c.lineTo(56, 172); c.quadraticCurveTo(44, 174, 42, 184); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(150, 186); c.quadraticCurveTo(184, 196, 190, 214); c.lineTo(160, 214); c.quadraticCurveTo(158, 198, 150, 186); c.fill();
      /* the sole */
      c.fillStyle = '#ffffff'; GG.roundRect(c, 28, 218, 168, 16, 7); c.fill(); c.fillStyle = '#d84a4a'; c.fillRect(32, 228, 160, 4);
      /* the laces crossing over the tongue, and the bow on top */
      nib(c, '#f0d23a', 2.4); for (i = 0; i < 4; i++) { var lx = 100 + i * 13, ly = 166 + i * 5; sline(c, lx - 6, ly - 4, lx + 6, ly + 4); sline(c, lx - 6, ly + 4, lx + 6, ly - 4); }
      S = spline([[96, 158], [74, 136], [66, 152], [96, 160]]); rope(c, S, 4, 0, 1, '#f0d23a', '#a8902a');
      S = spline([[96, 160], [124, 136], [132, 152], [98, 160]]); rope(c, S, 4, 0, 1, '#f0d23a', '#a8902a');
      S = spline([[96, 160], [84, 178], [78, 194]]); rope(c, S, 4, 0, 1, '#f0d23a', '#a8902a');
      S = spline([[98, 160], [112, 176], [118, 190]]); rope(c, S, 4, 0, 1, '#f0d23a', '#a8902a');
      c.fillStyle = '#f0d23a'; circ(c, 97, 159, 4.5);
      tag(c, 'shoelace bows', 110, 282);
    } else if (id === 'kingknot') {
      backdrop(c, 18, 54, 184, 248, '#3a4a6a', '#5a6a8a');
      crown(c, 110, 132, 2.2);
      /* a loop at the end of a rope */
      S = spline([[110, 302], [110, 236], [108, 214], [96, 198], [80, 204], [78, 228], [96, 246], [112, 240], [114, 220], [104, 206]]);
      rope(c, S, 8, 0, 1);
      tag(c, 'king of the knots', 110, 282);
    } else if (id === 'rabbithole') {
      sky(c, 18, 54, 184, 248); cloud(c, 60, 92, 1);
      c.fillStyle = GRASS; c.beginPath(); c.moveTo(18, 210); c.quadraticCurveTo(110, 184, 202, 206); c.lineTo(202, 302); c.lineTo(18, 302); c.fill();
      tree(c, 158, 222, 2.2);
      c.fillStyle = '#4a3422'; ell(c, 72, 228, 22, 9); c.fillStyle = '#2a1c12'; ell(c, 72, 230, 16, 6);
      rabbit(c, 106, 232, 2.2);
      tag(c, 'up the rabbit hole', 110, 282);
    } else if (id === 'planes') {
      sky(c, 18, 54, 184, 248); cloud(c, 156, 86, 1);
      ground(c, 18, 230, 184, 72);
      /* a small plane on the grass, seen from the front, tied down at each wing */
      c.fillStyle = '#d84a4a'; poly(c, [[106, 168], [110, 132], [116, 132], [116, 168]]); c.fill();
      nib(c, '#5a5a6a', 3); sline(c, 98, 204, 84, 224); sline(c, 122, 204, 136, 224); sline(c, 110, 206, 110, 222);
      c.fillStyle = '#3a3a4a'; ell(c, 84, 226, 5, 8); ell(c, 136, 226, 5, 8); ell(c, 110, 226, 4, 6);
      c.fillStyle = '#f6f4ea'; GG.roundRect(c, 90, 166, 40, 40, 14); c.fill();
      c.fillStyle = '#8ec8f0'; GG.roundRect(c, 96, 170, 28, 12, 5); c.fill();
      c.fillStyle = '#f0ece0'; GG.roundRect(c, 26, 160, 168, 9, 4); c.fill(); c.fillStyle = '#d84a4a'; c.fillRect(26, 166, 168, 3);
      nib(c, '#9aa0aa', 2); sline(c, 60, 169, 92, 188); sline(c, 160, 169, 128, 188);
      c.fillStyle = 'rgba(200,204,212,0.45)'; circ(c, 110, 194, 22); c.fillStyle = '#6a6a7a'; circ(c, 110, 194, 4);
      S = spline([[32, 168], [31, 206], [30, 240]]); rope(c, S, 3.4, 0, 1);
      S = spline([[188, 168], [189, 206], [190, 240]]); rope(c, S, 3.4, 0, 1);
      c.fillStyle = '#7a8290'; c.fillRect(26, 238, 8, 5); c.fillRect(186, 238, 8, 5);
      tag(c, 'tying down planes', 110, 282);
    } else if (id === 'twohitches') {
      backdrop(c, 18, 54, 184, 248, '#e8f0e0', '#d4e4c8');
      post(c, 110, 70, 34, 232);
      /* round it twice, the second turn crossing the first */
      S = spline([[18, 140], [60, 138], [93, 140]]); rope(c, S, 9, 0, 1);
      S = spline([[93, 140], [110, 152], [127, 166]]); rope(c, S, 9, 0, 1);
      S = spline([[93, 194], [110, 180], [127, 164]]); rope(c, S, 9, 0, 1);
      S = spline([[127, 158], [160, 150], [202, 146]]); rope(c, S, 9, 0, 1);
      tag(c, 'two single hitches', 110, 282);
    } else if (id === 'fencepost') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 222, 184, 80);
      /* three posts in a field, and a long rope tied to the middle one */
      [40, 110, 180].forEach(function (px) { post(c, px, 150, 16, 90); });
      S = spline([[18, 176], [60, 178], [102, 172]]); rope(c, S, 5, 0, 1);
      S = spline([[102, 172], [110, 178], [118, 184]]); rope(c, S, 5, 0, 1);
      S = spline([[102, 190], [110, 184], [118, 176]]); rope(c, S, 5, 0, 1);
      S = spline([[118, 180], [150, 182], [202, 176]]); rope(c, S, 5, 0, 1);
      tag(c, 'on a fence post', 110, 282);
    } else if (id === 'lashing') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 236, 184, 66);
      /* two poles leaning together, lashed where they cross */
      c.save(); c.translate(110, 112);
      [-0.32, 0.32].forEach(function (a) { c.save(); c.rotate(a); c.fillStyle = WOOD; c.fillRect(-5, -30, 10, 166); c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(-4, -30, 3, 166); c.restore(); });
      c.restore();
      for (i = 0; i < 4; i++) { S = spline([[96, 112 + i * 6], [110, 116 + i * 6], [124, 112 + i * 6]]); rope(c, S, 4.4, 0, 1); }
      S = spline([[98, 104], [110, 124], [122, 136]]); rope(c, S, 4.4, 0, 1);
      c.fillStyle = '#d84a4a'; poly(c, [[110, 74], [110, 54], [130, 62]]); c.fill(); nib(c, WOODD, 2); sline(c, 110, 84, 110, 54);
      tag(c, 'start a lashing', 110, 282);
    } else if (id === 'in1808') {
      backdrop(c, 18, 54, 184, 248, '#f4ecd8', '#e4d8bc');
      c.fillStyle = '#b48a5a'; c.fillRect(18, 250, 184, 52);
      /* an old book about ships' ropes, with a ship on its cover */
      c.fillStyle = '#6a3a2a'; GG.roundRect(c, 58, 112, 104, 140, 4); c.fill();
      c.fillStyle = 'rgba(0,0,0,0.22)'; c.fillRect(58, 112, 8, 140);
      nib(c, '#e8d48a', 2); c.strokeRect(72, 124, 80, 116);
      nib(c, '#e8d48a', 2); sline(c, 112, 210, 112, 146); sline(c, 96, 212, 128, 212);
      c.fillStyle = '#e8d48a'; poly(c, [[114, 150], [114, 200], [134, 200]]); c.fill(); poly(c, [[110, 156], [110, 200], [94, 200]]); c.fill();
      c.beginPath(); c.moveTo(88, 214); c.lineTo(136, 214); c.lineTo(130, 224); c.lineTo(94, 224); c.closePath(); c.fill();
      box(c, '1808', 110, 84, 70);
      tag(c, 'a name from 1808', 110, 282);
    } else if (id === 'harness') {
      backdrop(c, 18, 54, 184, 248, '#c8ccd4', '#a8aeb8');
      /* a climbing wall with bright holds, and a climber roped up */
      var HOLDS = [[40, 90, '#d84a4a'], [84, 118, '#f0d23a'], [142, 108, '#3a8ad8'], [60, 180, '#4aa84a'], [170, 170, '#d84a9a'], [96, 240, '#f0902a'], [142, 230, '#4aa84a'], [96, 70, '#4aa84a'], [176, 240, '#f0d23a'], [170, 86, '#d84a4a']];
      HOLDS.forEach(function (H) { c.fillStyle = H[2]; ell(c, H[0], H[1], 7, 5, 0.4); });
      c.fillStyle = '#7a8290'; c.fillRect(18, 268, 184, 34);
      /* hands and feet on the holds, climbing up */
      nib(c, '#3a3a4a', 6); sline(c, 106, 190, 92, 212); sline(c, 92, 212, 96, 232); sline(c, 118, 190, 132, 206); sline(c, 132, 206, 140, 222);
      c.fillStyle = '#f0902a'; ell(c, 96, 236, 9, 5, 0.2); ell(c, 140, 226, 9, 5, -0.2);
      c.fillStyle = '#3a6ad8'; GG.roundRect(c, 100, 148, 24, 40, 6); c.fill();
      nib(c, '#e0b088', 5); sline(c, 104, 154, 86, 122); sline(c, 120, 154, 140, 112);
      c.fillStyle = '#e0b088'; circ(c, 112, 136, 10); c.fillStyle = '#f0d23a'; c.beginPath(); c.arc(112, 133, 11, Math.PI, TAU); c.fill();
      c.fillStyle = '#f0902a'; c.fillRect(98, 184, 28, 7);
      S = spline([[114, 194], [116, 220], [104, 250], [70, 266], [40, 302]]); rope(c, S, 4, 0, 1, '#d84a4a', '#8a2a2a');
      eightKnot(c, 113, 202, 0.42, 3, '#d84a4a', '#8a2a2a');
      tag(c, 'tied to a harness', 110, 282);
    } else if (id === 'nojam') {
      backdrop(c, 18, 54, 184, 248, '#f4ecd8', '#e4d8bc');
      /* a knot loosened easily, its loops coming open */
      S = spline([[30, 216], [60, 214], [84, 196], [100, 170], [124, 160], [138, 176], [124, 196], [96, 186], [90, 158], [104, 140], [126, 146], [130, 168], [150, 206], [190, 214]]);
      rope(c, S, 9, 0, 1);
      nib(c, '#8a909c', 2.4);
      c.beginPath(); c.arc(112, 172, 48, -2.6, -1.9); c.stroke(); c.beginPath(); c.arc(112, 172, 48, -1.2, -0.5); c.stroke();
      box(c, 'easy to untie', 110, 92, 134);
      tag(c, 'does not jam', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2a3644';
  var IX = { ree: 238, bow: 284, clo: 330, fig: 376 }, IY = 86;
  var WX = { ree: 222, bow: 310, clo: 222, fig: 310 }, WY = { ree: 140, bow: 140, clo: 206, fig: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far apart the two loops of the reef knot are: they slide together
     and stay locked (1 apart, 0 locked) */
  function locking(f) { return 1 - ease(clamp((+f || 0) / 0.55, 0, 1)); }
  /* how far along its way round the tree the rabbit is, from 0 to 1 */
  function hopping(f) { return clamp(((+f || 0) - 0.05) / 0.75, 0, 1); }
  /* how much of the clove hitch's rope is laid on, from 0 to 1 */
  function laying(f) { return clamp((+f || 0) / 0.8, 0, 1); }
  /* how far the rope has been pulled up, from 0 to 1 when its knot is
     stopped against the plank */
  function pulled(f) { return ease(clamp((+f || 0) / 0.6, 0, 1)); }
  /* the rabbit's way, in a window, from its hole, round the tree and back */
  var HOP = [[30, 48], [30, 36], [36, 26], [48, 21], [58, 21], [66, 25], [67, 31], [60, 35], [48, 36], [36, 40], [31, 47]];
  /* the clove hitch, as parts in front of the post and behind it */
  var CLOVE = [[1, [[0, 18], [20, 18], [37, 19]]], [1, [[37, 19], [42, 23], [47, 28]]], [0, [[47, 28], [42, 31], [37, 34]]], [1, [[37, 34], [42, 29], [47, 24]]], [1, [[47, 24], [66, 22], [84, 21]]]];
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, tt = lit ? (+t || 0) : 0, S, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'ree') {
      backdrop(c, x, y, WW, WH, '#f4ecd8', '#e4d8bc');
      /* a bundle of three sticks, tied round with a reef knot on top */
      for (i = 0; i < 3; i++) { c.fillStyle = i === 1 ? '#9a6a3a' : WOOD; GG.roundRect(c, x + 10, y + 36 + i * 8, 64, 6.5, 3); c.fill(); c.fillStyle = '#c8a070'; ell(c, x + 72, y + 39.2 + i * 8, 2.4, 3); }
      var o = lit ? locking(f) : 0, d = o * 16 * 0.62;
      S = spline([[x + 42 - 21 - d, y + 26], [x + 16 - d * 0.5, y + 28], [x + 13, y + 42], [x + 14, y + 62]]); rope(c, S, 3, 0, 1);
      S = spline([[x + 42 + 21 + d, y + 30], [x + 68 + d * 0.5, y + 32], [x + 71, y + 44], [x + 70, y + 62]]); rope(c, S, 3, 0, 1, ROPE2, ROPE2D);
      reefKnot(c, x + 42, y + 30, 0.62, o, 3);
    } else if (k === 'bow') {
      sky(c, x, y, WW, WH);
      c.fillStyle = GRASS; c.fillRect(x, y + 44, WW, 18); c.fillStyle = GRASSD; c.fillRect(x, y + 44, WW, 2);
      c.fillStyle = '#4a3422'; ell(c, x + 30, y + 48, 8, 3.4); c.fillStyle = '#2a1c12'; ell(c, x + 30, y + 49, 6, 2.2);
      /* the tree: its trunk below the rope's first pass, and its top */
      c.fillStyle = WOODD; c.fillRect(x + 59, y + 28, 5, 18);
      c.fillStyle = '#4a9a3a'; circ(c, x + 61.5, y + 12, 10); c.fillStyle = '#5aaa4a'; circ(c, x + 57, y + 9, 6); circ(c, x + 66, y + 14, 6);
      var h = lit ? hopping(f) : 1, P = spline(HOP.map(function (p) { return [x + p[0], y + p[1]]; }), 1.5);
      rope(c, P, 2.4, 0, h);
      /* the trunk again, above the rope where the rope passes behind it */
      c.fillStyle = WOODD; c.fillRect(x + 59, y + 18, 5, 10);
      if (lit && h > 0 && h < 1) {
        var n = Math.min(P.length - 1, Math.round(h * (P.length - 1))), q = P[n], q0 = P[Math.max(0, n - 2)];
        c.save(); c.translate(q[0], q[1] + 4); if (q[0] < q0[0]) c.scale(-1, 1); rabbit(c, 0, 0, 0.55, tt * 9); c.restore();
      } else if (!lit) rabbit(c, x + 16, y + 50, 0.55);
    } else if (k === 'clo') {
      backdrop(c, x, y, WW, WH, '#e8f0e0', '#d4e4c8');
      var parts = CLOVE.map(function (p) { return [p[0], spline(p[1].map(function (q) { return [x + q[0], y + q[1]]; }))]; });
      var tot = 0; parts.forEach(function (p) { tot += p[1].length; });
      var lay = lit ? laying(f) : 1, left = lay * tot;
      var shares = parts.map(function (p) { var s = clamp(left / p[1].length, 0, 1); left -= p[1].length; return s; });
      parts.forEach(function (p, j) { if (!p[0] && shares[j] > 0) rope(c, p[1], 3, 0, shares[j]); });
      post(c, x + 42, y + 2, 10, 62);
      parts.forEach(function (p, j) { if (p[0] && shares[j] > 0) rope(c, p[1], 3, 0, shares[j]); });
    } else {
      sky(c, x, y, WW, WH);
      /* a plank with a hole, and a rope pulled up through it until its
         knot stops it */
      var u = lit ? pulled(f) : 1, ky = y + 52 - u * 17;
      c.save(); c.beginPath(); c.rect(x, y + 28, WW, WH); c.clip(); eightKnot(c, x + 42, ky, 0.62, 2.8); c.restore();
      c.fillStyle = WOOD; c.fillRect(x, y + 20, WW, 8); c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(x, y + 20, WW, 2); c.fillStyle = WOODD; c.fillRect(x, y + 26, WW, 2);
      c.fillStyle = '#3a2412'; ell(c, x + 42, y + 21, 3.4, 1.4);
      var off = (ky - y) % 4;
      S = spline([[x + 42, y - 8 + off], [x + 42, y + 21]]); c.save(); c.beginPath(); c.rect(x, y, WW, 21); c.clip(); rope(c, S, 2.8, 0, 1); c.restore();
    }
    c.restore();
  }
  var SAY = { ree: 'right over left', bow: 'round the big tree', clo: 'twice round the post', fig: 'stopped at the plank' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-knots', BG, 0.6, function (e2) {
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
    backdrop(c, x - 15, y - 15, 30, 30, '#f4ecd8', '#e4d8bc');
    if (k === 'ree') reefKnot(c, x, y, 0.42, 0, 2.6);
    else if (k === 'bow') { var S = spline([[x + 2, y + 16], [x + 2, y + 4], [x, y - 2], [x - 6, y - 8], [x - 10, y - 2], [x - 8, y + 6], [x, y + 8], [x + 6, y + 2], [x + 4, y - 6], [x - 2, y - 10]]); rope(c, S, 2.6, 0, 1); }
    else if (k === 'clo') { post(c, x, y - 15, 8, 30); var A = spline([[x - 15, y - 4], [x - 4, y - 4], [x + 4, y + 2]]), B = spline([[x - 4, y + 6], [x + 4, y - 2], [x + 15, y - 4]]); rope(c, A, 2.6, 0, 1); rope(c, B, 2.6, 0, 1); }
    else eightKnot(c, x, y - 2, 0.62, 2.6);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which knot is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Knots = GG.dr.kit('knots', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.locking = locking; SET.hopping = hopping; SET.laying = laying; SET.pulled = pulled;
  GG.pickTable(SET, {
    key: 'knots', pre: 'wj', per: PER_DAY, order: order, qs: QS, facts: GG.KNOTS_FACTS, next: 'nextCard',
    intro: 'The reef knot, the bowline, the clove hitch and the figure-eight knot are four knots that sailors and climbers use.',
    q: 'Which knot is it?',
    run: 'Off to find out\u2026', more: 'And a question about knots:',
    at: 'the knots board'
  });
  GG.tableBase(SET, { label: ['KNOTS', 'knots board'], prompt: ['Tap to look at knots', 'Tap to look at today\u2019s knot cards'], spot: [344, -1180, -300, 14, true, 2], key: 'knots', pre: 'wj', hint: 'Near here there is a knots board. Is each card about the reef knot, the bowline, the clove hitch or the figure-eight knot?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a knot on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      backdrop(c, -15, -47, 30, 28, '#f4ecd8', '#e4d8bc');
      c.lineCap = 'round'; c.lineJoin = 'round';
      reefKnot(c, 0, -33, 0.4, 0, 2.6);
    }], draw: ['wj-stage', GG.dr.scene(SET, 'screen-knots', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
