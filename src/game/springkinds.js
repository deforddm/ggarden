/* Guin's Garden - v1.394: Compression, extension, torsion or leaf spring?

   A springs board, four kinds of spring: on the left of the card, a
   picture of something about one of them: a compression spring (made to
   get shorter when it is pushed; its coils have wide gaps between them,
   leaving room to be squashed; one on a pogo stick is squashed as you land
   and pushes you back up; car suspension is one of its most typical uses),
   an extension spring (made to get longer when it is pulled; its coils lie
   side by side until it is pulled, with a hook or a loop at each end; the
   springs round the edge of a trampoline, and the one across the back of
   a wooden garden gate), a torsion spring (it works by twisting, and
   pushes back harder the further it is twisted; in 1853 a clothes peg was
   given one, so that it snaps shut when let go; big ones help to balance
   heavy garage doors; Coulomb's torsion balance of 1777 measured very
   tiny forces by how far a thin wire twisted) or a leaf spring (a curved
   strip of spring steel, and heavier ones have several leaves stacked on
   top of each other; the earliest known ones appeared on carriages in
   France in the middle of the 1600s; heavy vans, lorries and railway
   carriages still use them); on the right, four little windows, where the
   card's one lights up in gold and comes to life: squashed, stretched,
   twisted or bent under a load, then back. Each day three cards come up,
   one at a time, out of twelve, and she says which it is. The forces
   boards have levers, pulleys, friction and the people behind the laws of
   motion (Hooke and his law of stretching among them), but none on the
   kinds of spring.
   Checked (December 2026):
   - Wikipedia, Spring (device): simple non-coiled springs have been used
     throughout human history; coiled springs appeared early in the 15th
     century, in door locks, and the first spring-powered clocks appeared in
     that century; compression springs are designed to become shorter when
     loaded, tension or extension springs to become longer under load; a
     torsion spring works by twisting; a leaf spring is a flat spring used
     in vehicle suspensions; modern springs are typically made of spring
     steel.
   - Wikipedia, Coil spring: stores energy and releases it; tension or
     extension coil springs resist stretching and usually have a hook or eye
     at each end; compression coil springs resist being compressed, and a
     typical use for them is in car suspension systems; torsion springs
     resist twisting, and are often associated with clothes pegs and
     up-and-over garage doors; coils in innerspring mattresses.
   - RS Components, Extension springs guide: tightly coiled, with hooks or
     loops at either end, the coils resting alongside one another when not
     under load, unlike a compression spring, whose widely spaced coils
     allow for squashing; the springs round the edges of a trampoline, on
     the rear of a wooden garden gate, and in window and door screens that
     snap back closed.
   - Wikipedia, Torsion spring: works by twisting its end along its axis;
     when twisted, it pushes back in the opposite direction, in proportion
     to the amount; it operates clothes pegs; large coiled ones balance
     the weight of garage doors; the torsion balance, for measuring very
     weak forces, was invented by Charles-Augustin de Coulomb in 1777, and
     Henry Cavendish used one in 1798 to measure the gravitational force
     between two masses.
   - Wikipedia, Clothespin: in 1853 David M. Smith of Springfield,
     Vermont, invented a clothes peg with two prongs and a spring; pinch the
     top and the prongs open, let go and the spring draws them shut.
   - Wikipedia, Leaf spring: a slender, arc-shaped length of spring steel,
     and heavier ones have several leaves stacked on top of each other;
     originally called a laminated or carriage spring, or a cart spring;
     one of the oldest forms of vehicle suspension; the earliest known
     appeared on carriages in France in the mid-17th century, and on the
     carriages of the wealthy in England and Germany around 1750; still used
     in vans, trucks and railway carriages.
   - Wikipedia, Pogo stick: when the spring is fully compressed, the jumper
     is lifted by its recoil; invented by Max Pohlig and Ernst Gottschall,
     with a German patent registered in Hanover in March 1920; the name may
     come from the first letters of their surnames.
   - Wikipedia, Trampoline: a taut fabric bed held in a steel frame by many
     coiled springs, around 110 on a competition trampoline; the first
     modern one was built by George Nissen and Larry Griswold in 1936; the
     name comes from the Spanish word for a diving board.
   - Wikipedia, Slinky: a helical spring toy; demonstrated at Gimbels
     department store in Philadelphia on 27 November 1945, when the first
     400 sold within 90 minutes; it walks down stairs end over end, one step
     at a time.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.springkinds = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(58,68,64,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9675;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cp', name: 'Compression spring', short: 'Compression', secret: 'Shorter when pushed' },
    { id: 'ex', name: 'Extension spring', short: 'Extension', secret: 'Longer when pulled' },
    { id: 'to', name: 'Torsion spring', short: 'Torsion', secret: 'Works by twisting' },
    { id: 'lf', name: 'Leaf spring', short: 'Leaf', secret: 'Flat strips in a stack' }
  ];
  var CARDS = [
    { id: 'pogo', k: 'cp', name: 'On a pogo stick', ask: 'On a pogo stick, one of these is squashed as you land, then pushes you back up into the air.',
      says: 'Compression spring! The pogo stick was patented in Germany in 1920.' },
    { id: 'undercar', k: 'cp', name: 'Under a car', ask: 'Big coils of this kind sit by a car\u2019s wheels, squashed by the car, to smooth out the bumps in the road.',
      says: 'Compression spring! Cars are one of its most typical uses.' },
    { id: 'gaps', k: 'cp', name: 'Gaps between coils', ask: 'Its coils have wide gaps between them, leaving room for it to be squashed.',
      says: 'Compression spring! It is made to get shorter when you push on it.' },
    { id: 'trampoline', k: 'ex', name: 'Round a trampoline', ask: 'Lots of these, all round the edge of a trampoline, stretch when you land and pull the bed tight again.',
      says: 'Extension spring! A competition trampoline has around 110 of them.' },
    { id: 'sidebyside', k: 'ex', name: 'Coils side by side', ask: 'Its coils lie side by side, touching, until it is pulled, and it has a hook or a loop at each end.',
      says: 'Extension spring! It is made to get longer when you pull on it.' },
    { id: 'gardengate', k: 'ex', name: 'On a garden gate', ask: 'Fixed across the back of a wooden garden gate, one of these stretches as the gate opens, then pulls it shut.',
      says: 'Extension spring! Window and door screens use them to snap shut too.' },
    { id: 'washpegs', k: 'to', name: 'Pegs for washing', ask: 'In 1853, a peg for hanging up washing was given one of these, so that it snaps shut when you let go.',
      says: 'Torsion spring! Pinch the top of the peg and its two prongs open up.' },
    { id: 'garage', k: 'to', name: 'Garage doors', ask: 'Big, tightly coiled ones help to balance the weight of a heavy garage door, so that it is easy to lift.',
      says: 'Torsion spring! It pushes back harder the more it is twisted.' },
    { id: 'tinyforces', k: 'to', name: 'Tiny forces', ask: 'In 1777, Charles-Augustin de Coulomb made a balance that measures very tiny forces by how far a thin wire twists.',
      says: 'Torsion spring! In 1798, Henry Cavendish used one to measure the pull of gravity between two masses.' },
    { id: 'carriages', k: 'lf', name: 'Old carriages', ask: 'The earliest known ones appeared on carriages in France, in the middle of the 1600s.',
      says: 'Leaf spring! They were once called carriage springs.' },
    { id: 'layered', k: 'lf', name: 'Layered steel', ask: 'It is a long, curved strip of steel, and heavier ones have several strips stacked on top of each other.',
      says: 'Leaf spring! Each of the strips is called a leaf.' },
    { id: 'vanstrains', k: 'lf', name: 'Vans and lorries', ask: 'Heavy vans and lorries, and railway carriages, still use these today.',
      says: 'Leaf spring! It is one of the oldest kinds of spring used under vehicles.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'shortq', q: 'Which spring is made to get shorter when you push on it?',
      opts: ['A compression spring', 'An extension spring', 'A leaf spring'], right: 0,
      why: 'A compression spring is made to get shorter when it is pushed.' },
    { id: 'lockq', q: 'Where were coiled springs used early in the 1400s?',
      opts: ['In door locks', 'In aeroplanes', 'In computers'], right: 0,
      why: 'Coiled springs appeared early in the 1400s, in door locks, and the first clocks driven by a spring came in the same century.' },
    { id: 'twistq', q: 'How does a torsion spring work?',
      opts: ['By twisting', 'By stretching', 'By being squashed'], right: 0,
      why: 'A torsion spring works by twisting, and pushes back harder the further it is twisted.' },
    { id: 'franceq', q: 'Where did the earliest known leaf springs appear?',
      opts: ['On carriages in France', 'On bicycles in Germany', 'On ships in Spain'], right: 0,
      why: 'The earliest known leaf springs appeared on carriages in France, in the middle of the 1600s.' },
    { id: 'trampq', q: 'About how many springs hold the bed of a competition trampoline?',
      opts: ['About 110', 'About 12', 'About 5,000'], right: 0,
      why: 'A competition trampoline\u2019s bed is held in its frame by around 110 steel springs.' },
    { id: 'slinkyq', q: 'Which toy, a soft coil of steel, can walk down stairs?',
      opts: ['The Slinky', 'The yo-yo', 'The spinning top'], right: 0,
      why: 'The Slinky tumbles end over end down the stairs, one step at a time.' },
    { id: 'pegq', q: 'In 1853, which everyday thing was given a spring to snap it shut?',
      opts: ['The clothes peg', 'The umbrella', 'The pencil case'], right: 0,
      why: 'In 1853, David M. Smith of Springfield, Vermont, made a clothes peg with a spring.' },
    { id: 'steelq', q: 'What are most springs made of today?',
      opts: ['Spring steel', 'Copper wire', 'Bamboo cane'], right: 0,
      why: 'Most springs today are made of spring steel.' }
  ];
  GG.SPRINGKINDS_FACTS = [
    'Simple springs that are not coiled have been used all through history.',
    'Coiled springs appeared early in the 1400s, in door locks, and the first clocks driven by a spring came in the same century.',
    'Most springs today are made of spring steel.',
    'A spring stores energy when it is squashed, stretched or twisted, and gives it back when it is let go.',
    'A competition trampoline\u2019s bed is held in its frame by around 110 steel springs.',
    'The first modern trampoline was built by George Nissen and Larry Griswold in 1936. Its name comes from a Spanish word for a diving board.',
    'The Slinky was first shown at a shop in Philadelphia on 27 November 1945, and the first 400 were sold in 90 minutes.',
    'The pogo stick was patented in Germany in 1920 by Max Pohlig and Ernst Gottschall. Its name may come from the first letters of their names.',
    'A torsion spring pushes back harder the further it is twisted.',
    'Leaf springs were once called laminated springs, carriage springs or cart springs.',
    'Around 1750, leaf springs began to appear on the carriages of rich people in England and Germany.',
    'Innerspring mattresses are full of little coil springs.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440', STEEL = '#9aa6b4', STEELL = '#dde4ec', STEELD = '#5a6676', WOOD = '#c89a62', WOODD = '#9a6e3e';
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
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w || 3); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), s = (w || 3) * 3.4; poly(c, [x1, y1, x1 - Math.cos(a - 0.5) * s, y1 - Math.sin(a - 0.5) * s, x1 - Math.cos(a + 0.5) * s, y1 - Math.sin(a + 0.5) * s], col);
  }
  /* a coil spring seen from the side, from (x0,y0) to (x1,y1), radius r, n turns, wire w thick;
     the far side of each turn darker, the near side light */
  function coil(c, x0, y0, x1, y1, r, n, w, col, colD) {
    var L = Math.hypot(x1 - x0, y1 - y0), p = L / n, i;
    c.save(); c.translate(x0, y0); c.rotate(Math.atan2(y1 - y0, x1 - x0) - Math.PI / 2);
    c.lineCap = 'round';
    nib(c, colD || STEELD, w); c.beginPath();
    for (i = 0; i < n; i++) { c.moveTo(r, i * p + p / 2); c.lineTo(-r, (i + 1) * p); }
    c.stroke();
    nib(c, col || STEEL, w); c.beginPath();
    for (i = 0; i < n; i++) { c.moveTo(-r, i * p); c.lineTo(r, i * p + p / 2); }
    c.stroke();
    nib(c, 'rgba(255,255,255,0.55)', Math.max(0.8, w * 0.3)); c.beginPath();
    for (i = 0; i < n; i++) { c.moveTo(-r * 0.7, i * p + p * 0.06); c.lineTo(r * 0.3, i * p + p * 0.32); }
    c.stroke();
    c.restore();
  }
  /* a hook at the end of a spring: at (x,y), opening away along angle a, size s */
  function hook(c, x, y, a, s, w, col) {
    c.save(); c.translate(x, y); c.rotate(a);
    nib(c, col || STEEL, w); c.beginPath(); c.moveTo(0, 0); c.lineTo(s * 0.5, 0); c.arc(s, 0, s * 0.5, Math.PI, Math.PI * 2.75); c.stroke();
    c.restore();
  }
  /* a torsion spring seen end on: a ring of coils at x,y, radius r, with two straight arms at angles a1 and a2, length L */
  function torsion(c, x, y, r, a1, a2, L, w) {
    nib(c, STEELD, w + 2); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    nib(c, STEEL, w); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    nib(c, STEELL, Math.max(0.8, w * 0.35)); c.beginPath(); c.arc(x, y, r - w * 0.15, Math.PI * 1.1, Math.PI * 1.6); c.stroke();
    [a1, a2].forEach(function (a) {
      var sx = x + Math.cos(a + Math.PI / 2) * r * 0.85, sy = y + Math.sin(a + Math.PI / 2) * r * 0.85;
      nib(c, STEELD, w + 1.5); sline(c, sx, sy, sx + Math.cos(a) * L, sy + Math.sin(a) * L);
      nib(c, STEEL, w); sline(c, sx, sy, sx + Math.cos(a) * L, sy + Math.sin(a) * L);
    });
  }
  /* a leaf spring seen from the side: centre x, top of the main leaf at y, half length h, n leaves, sag s (how far the ends rise), t each leaf's thickness */
  function leafStack(c, x, y, h, n, s, t, eyes) {
    for (var i = n - 1; i >= 0; i--) {
      var hh = h * (1 - i * 0.2), yy = y + i * t, ss = s * (hh / h) * (hh / h);
      c.fillStyle = i ? '#7a8696' : '#8e9aaa';
      c.beginPath(); c.moveTo(x - hh, yy - ss); c.quadraticCurveTo(x, yy + ss, x + hh, yy - ss);
      c.lineTo(x + hh, yy - ss + t); c.quadraticCurveTo(x, yy + ss + t, x - hh, yy - ss + t); c.closePath(); c.fill();
      nib(c, '#3e4856', 1); c.stroke();
    }
    if (eyes) { nib(c, '#5a6676', t * 0.8); c.beginPath(); c.arc(x - h, y - s - t * 0.4, t * 1.1, 0, TAU); c.stroke(); c.beginPath(); c.arc(x + h, y - s - t * 0.4, t * 1.1, 0, TAU); c.stroke(); }
    c.fillStyle = '#4a5462'; c.fillRect(x - t * 2.2, y - t * 1.2, t * 4.4, n * t + t * 2.2);
  }
  function wheel(c, x, y, r, spokes) {
    c.fillStyle = '#2e3440'; circ(c, x, y, r);
    c.fillStyle = spokes ? '#c8a06a' : '#8a929e'; circ(c, x, y, r * (spokes ? 0.82 : 0.55));
    if (spokes) { c.fillStyle = '#2e3440'; circ(c, x, y, r * 0.7); nib(c, '#c8a06a', r * 0.1); for (var i = 0; i < 8; i++) sline(c, x, y, x + Math.cos(i * TAU / 8) * r * 0.75, y + Math.sin(i * TAU / 8) * r * 0.75); }
    c.fillStyle = '#5a6270'; circ(c, x, y, r * 0.18);
  }
  /* a wooden clothes peg, upright: hinge (the spring) at x,y, prongs pointing down; open is how far apart the tops are pinched, from 0 */
  function peg(c, x, y, s, open) {
    var o = open || 0;
    [-1, 1].forEach(function (side) {
      c.save(); c.translate(x, y); c.rotate(side * (0.05 - o * 0.25));
      c.fillStyle = side < 0 ? '#d8aa6e' : WOOD; c.fillRect(side < 0 ? -s * 0.16 : 0, -s * 0.55, s * 0.16, s * 1.25);
      c.restore();
    });
    torsion(c, x, y, s * 0.1, -Math.PI / 2 - 0.15, -Math.PI / 2 + 0.15, s * 0.3, Math.max(1.6, s * 0.035));
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'pogo') {
      backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#e4f0f4');
      c.fillStyle = '#8ab86a'; c.fillRect(18, 250, 184, 52);
      c.fillStyle = '#c8433a'; GG.roundRect(c, 78, 80, 64, 10, 5); c.fill();
      c.fillStyle = '#e8564a'; c.fillRect(106, 84, 9, 66);
      coil(c, 110.5, 150, 110.5, 210, 12, 7, 4);
      c.fillStyle = '#4a5462'; c.fillRect(90, 210, 41, 7);
      c.fillStyle = '#2e3440'; c.fillRect(91, 216, 10, 5); c.fillRect(120, 216, 10, 5);
      c.fillStyle = '#8a929e'; c.fillRect(107, 217, 7, 26);
      c.fillStyle = '#2e3440'; GG.roundRect(c, 104, 238, 13, 9, 4); c.fill();
      nib(c, '#ffffff', 2.4); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(110, 252, 18 + i * 10, Math.PI * 1.15, Math.PI * 1.35); c.stroke(); c.beginPath(); c.arc(110, 252, 18 + i * 10, Math.PI * 1.65, Math.PI * 1.85); c.stroke(); }
      arrow(c, 166, 200, 166, 130, '#3a4458', 3);
      tag(c, 'on a pogo stick', 110, 282);
    } else if (id === 'undercar') {
      backdrop(c, 18, 54, 184, 248, '#d8e8f4', '#eef2f4');
      c.fillStyle = '#7a828e'; c.fillRect(18, 248, 184, 54);
      c.fillStyle = '#5a626e'; ell(c, 64, 249, 18, 4); ell(c, 168, 249, 14, 3);
      c.fillStyle = '#3a78c8'; GG.roundRect(c, 4, 96, 214, 112, 18); c.fill();
      c.fillStyle = '#eef2f4'; c.beginPath(); c.arc(110, 216, 44, Math.PI, TAU); c.fill(); c.fillRect(66, 216, 88, 10);
      c.fillStyle = '#f2f6fa'; GG.roundRect(c, 84, 104, 52, 78, 6); c.fill();
      nib(c, '#a8b2c0', 2); GG.roundRect(c, 84, 104, 52, 78, 6); c.stroke();
      c.fillStyle = '#6a7280'; c.fillRect(106, 110, 9, 92);
      coil(c, 110.5, 114, 110.5, 178, 16, 6, 4.5);
      c.fillStyle = '#4a5462'; c.fillRect(90, 108, 41, 7); c.fillRect(92, 177, 37, 6);
      wheel(c, 110, 216, 32);
      tag(c, 'under a car', 110, 282);
    } else if (id === 'gaps') {
      backdrop(c, 18, 54, 184, 248, '#eef0f2', '#dde2e8');
      c.fillStyle = '#4a5462'; c.fillRect(60, 86, 101, 9); c.fillRect(60, 236, 101, 9);
      coil(c, 110.5, 95, 110.5, 236, 34, 5, 7);
      arrow(c, 110, 58, 110, 80, '#c8433a', 4);
      tag(c, 'gaps between coils', 110, 282);
    } else if (id === 'trampoline') {
      backdrop(c, 18, 54, 184, 248, '#9ccc7a', '#7ab45a');
      c.fillStyle = 'rgba(40,70,30,0.25)'; ell(c, 116, 172, 86, 86);
      nib(c, '#3a7ac8', 9); c.beginPath(); c.arc(110, 164, 84, 0, TAU); c.stroke();
      c.fillStyle = '#23262c'; circ(c, 110, 164, 57);
      for (i = 0; i < 20; i++) { var a = i * TAU / 20 + 0.1; coil(c, 110 + Math.cos(a) * 58, 164 + Math.sin(a) * 58, 110 + Math.cos(a) * 79, 164 + Math.sin(a) * 79, 3.4, 7, 2); }
      nib(c, '#5aa0e8', 3); c.beginPath(); c.arc(110, 164, 86, Math.PI * 1.1, Math.PI * 1.45); c.stroke();
      tag(c, 'round a trampoline', 110, 282);
    } else if (id === 'sidebyside') {
      backdrop(c, 18, 54, 184, 248, '#f2f0ea', '#e4e0d6');
      coil(c, 110.5, 104, 110.5, 224, 26, 17, 7);
      hook(c, 110, 104, -Math.PI / 2, 26, 6);
      hook(c, 110, 224, Math.PI / 2, 26, 6);
      tag(c, 'coils side by side', 110, 282);
    } else if (id === 'gardengate') {
      backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#e4f0f4');
      c.fillStyle = '#8ab86a'; c.fillRect(18, 236, 184, 66);
      c.fillStyle = WOODD; c.fillRect(22, 96, 18, 166); c.fillRect(184, 96, 18, 166);
      for (i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#c4945c' : WOOD; c.fillRect(46 + i * 22, 118, 20, 132); }
      c.fillStyle = WOODD; c.fillRect(44, 132, 136, 10); c.fillRect(44, 222, 136, 10);
      nib(c, WOODD, 9); sline(c, 52, 222, 172, 142);
      c.fillStyle = '#3a4048'; c.fillRect(38, 150, 10, 6); c.fillRect(42, 196, 10, 6);
      coil(c, 60, 176, 140, 176, 7, 13, 3.2);
      hook(c, 60, 176, Math.PI, 12, 3); hook(c, 140, 176, 0, 12, 3);
      c.fillStyle = '#3a4048'; circ(c, 36, 176, 3); circ(c, 164, 176, 3);
      tag(c, 'on a garden gate', 110, 282);
    } else if (id === 'washpegs') {
      backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#e4f0f4');
      nib(c, '#f4f4f4', 2.5); c.beginPath(); c.moveTo(18, 124); c.quadraticCurveTo(110, 140, 202, 124); c.stroke();
      c.fillStyle = '#e8789a'; c.beginPath(); c.moveTo(52, 130); c.quadraticCurveTo(110, 142, 168, 130); c.lineTo(164, 246); c.quadraticCurveTo(110, 254, 56, 246); c.closePath(); c.fill();
      nib(c, '#f4a8c0', 4); for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(58, 218 + i * 9); c.quadraticCurveTo(110, 228 + i * 9, 162, 218 + i * 9); c.stroke(); }
      peg(c, 72, 116, 60, 0); peg(c, 148, 116, 60, 0);
      tag(c, 'pegs for washing', 110, 282);
    } else if (id === 'garage') {
      backdrop(c, 18, 54, 184, 248, '#e4dccc', '#d4cab6');
      c.fillStyle = '#c8ccd2'; c.fillRect(38, 132, 144, 132);
      nib(c, '#9aa0aa', 2); for (i = 1; i < 5; i++) sline(c, 38, 132 + i * 26, 182, 132 + i * 26);
      c.fillStyle = '#9aa0aa'; c.fillRect(30, 124, 8, 140); c.fillRect(182, 124, 8, 140);
      c.fillStyle = '#4a5462'; c.fillRect(30, 100, 160, 5);
      c.fillStyle = '#5a6270'; c.fillRect(30, 96, 8, 16); c.fillRect(106, 96, 8, 16); c.fillRect(182, 96, 8, 16);
      coil(c, 42, 102.5, 102, 102.5, 9, 14, 3.4);
      coil(c, 118, 102.5, 178, 102.5, 9, 14, 3.4);
      c.fillStyle = '#4a5462'; c.fillRect(100, 180, 20, 6);
      tag(c, 'garage doors', 110, 282);
    } else if (id === 'tinyforces') {
      backdrop(c, 18, 54, 184, 248, '#3a4440', '#2a3230');
      c.fillStyle = '#6a5440'; c.fillRect(40, 238, 140, 14);
      c.fillStyle = 'rgba(210,236,240,0.22)'; c.fillRect(52, 146, 116, 92); c.fillRect(102, 74, 16, 72);
      nib(c, 'rgba(230,244,248,0.7)', 2); c.strokeRect(52, 146, 116, 92); c.strokeRect(102, 74, 16, 72);
      c.fillStyle = '#c8a050'; c.fillRect(98, 66, 24, 10);
      nib(c, '#e8eef2', 1.2); sline(c, 110, 76, 110, 190);
      nib(c, '#d8dce2', 3.5); sline(c, 70, 190, 150, 190);
      c.fillStyle = '#e8c860'; circ(c, 68, 190, 7); c.fillStyle = '#b8bcc4'; circ(c, 152, 190, 5);
      c.fillStyle = '#e8c860'; circ(c, 70, 214, 6);
      nib(c, '#f2f4f6', 1.4); for (i = 0; i < 9; i++) sline(c, 60 + i * 12.5, 226, 60 + i * 12.5, 232);
      nib(c, GOLD, 2.4); c.beginPath(); c.ellipse(110, 120, 16, 5, 0, 0.2, Math.PI * 1.2); c.stroke();
      c.fillStyle = '#ffffff'; c.fillRect(26, 72, 60, 30); words(c, '1777', 56, 87, 18, INK);
      tag(c, 'tiny forces', 110, 282);
    } else if (id === 'carriages') {
      backdrop(c, 18, 54, 184, 248, '#f4e4c8', '#e8d2a8');
      c.fillStyle = '#b89a6a'; c.fillRect(18, 252, 184, 50);
      wheel(c, 66, 224, 30, true); wheel(c, 154, 230, 24, true);
      leafStack(c, 66, 196, 26, 3, 6, 3.2, true); leafStack(c, 154, 202, 22, 3, 5, 3, true);
      c.fillStyle = '#7a2e3a'; GG.roundRect(c, 46, 124, 128, 68, 12); c.fill();
      c.fillStyle = '#9a4250'; c.fillRect(54, 132, 112, 8);
      c.fillStyle = '#f2e2b8'; GG.roundRect(c, 92, 144, 36, 30, 5); c.fill();
      c.fillStyle = '#e8c860'; c.fillRect(46, 118, 128, 7);
      c.fillStyle = '#ffffff'; c.fillRect(70, 66, 80, 30); words(c, '1600s', 110, 81, 18, INK);
      tag(c, 'old carriages', 110, 282);
    } else if (id === 'layered') {
      backdrop(c, 18, 54, 184, 248, '#eef0f2', '#dde2e8');
      leafStack(c, 110, 150, 80, 5, 26, 8, true);
      nib(c, '#3a4250', 4); sline(c, 98, 136, 98, 214); sline(c, 122, 136, 122, 214);
      c.fillStyle = '#4a5462'; c.fillRect(88, 206, 44, 9);
      c.fillStyle = '#5a6270'; circ(c, 110, 232, 14); c.fillStyle = '#8a929e'; circ(c, 110, 232, 7);
      tag(c, 'layered steel', 110, 282);
    } else if (id === 'vanstrains') {
      backdrop(c, 18, 54, 184, 248, '#d8e8f4', '#eef2f4');
      c.fillStyle = '#7a828e'; c.fillRect(18, 246, 184, 56);
      c.fillStyle = '#f2f4f6'; GG.roundRect(c, 24, 96, 128, 108, 8); c.fill();
      c.fillStyle = '#e8564a'; c.fillRect(24, 168, 128, 12);
      c.fillStyle = '#3a78c8'; GG.roundRect(c, 152, 126, 46, 78, 10); c.fill();
      c.fillStyle = '#b8dcf4'; GG.roundRect(c, 160, 134, 30, 26, 4); c.fill();
      c.fillStyle = '#3a3f48'; c.fillRect(24, 204, 174, 10);
      leafStack(c, 62, 218, 36, 3, 4, 3.4, true); leafStack(c, 166, 218, 34, 3, 4, 3.4, true);
      wheel(c, 62, 228, 21); wheel(c, 166, 228, 21);
      tag(c, 'vans and lorries', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#3a4440';
  var IX = { cp: 238, ex: 284, to: 330, lf: 376 }, IY = 86;
  var WX = { cp: 222, ex: 310, to: 222, lf: 310 }, WY = { cp: 140, ex: 140, to: 206, lf: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how hard it is being pushed, pulled, twisted or loaded: 0 at rest, up to 1, held, then back to 0 */
  function press(t) { var s = beat(t); return s < 0.4 ? ease(s / 0.4) : s < 0.55 ? 1 : ease(clamp((1 - s) / 0.4, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var mx = x + WW / 2, p = lit ? press(t) : 0;
    backdrop(c, x, y, WW, WH, '#eef0f2', '#d8dde4');
    if (k === 'cp') {
      var len = 40 - 18 * p, base = y + 56, top = base - len;
      c.fillStyle = '#4a5462'; c.fillRect(mx - 18, base, 36, 5);
      coil(c, mx, top, mx, base, 12, 5, 3.2);
      c.fillStyle = '#c8433a'; c.fillRect(mx - 18, top - 9, 36, 9);
      if (lit && p > 0.05) arrow(c, mx + 30, top - 18, mx + 30, top - 2, '#c8433a', 2.4);
    } else if (k === 'ex') {
      var ln = 26 + 18 * p;
      c.fillStyle = '#4a5462'; c.fillRect(x + 14, y + 3, 56, 5);
      hook(c, mx, y + 14, -Math.PI / 2, 7, 2.2);
      coil(c, mx, y + 14, mx, y + 14 + ln, 9, 9, 3);
      hook(c, mx, y + 14 + ln, Math.PI / 2, 7, 2.2);
      c.fillStyle = '#c8433a'; c.fillRect(mx - 9, y + 20 + ln, 18, 11);
    } else if (k === 'to') {
      torsion(c, mx, y + 22, 8, Math.PI - 0.3, 0.3 + 0.95 * p, 32, 3);
      if (lit && p > 0.05) { nib(c, '#c8433a', 2.4); c.beginPath(); c.arc(mx, y + 22, 26, 0.45, 0.45 + 0.9 * p); c.stroke(); }
    } else {
      var sag = 9 - 7 * p;
      c.fillStyle = '#5a6270'; circ(c, mx, y + 48, 7);
      leafStack(c, mx, y + 30, 34, 3, sag, 3.5, true);
      c.fillStyle = '#c8433a'; c.fillRect(mx - 13, y + 8 + 9 * p - 0, 26, 12);
    }
    c.restore();
  }
  var SAY = { cp: 'squashed, then back', ex: 'stretched, then back', to: 'twisted, then back', lf: 'bending under a load' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-springkinds', BG, 0.6, function (e2) {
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

  /* the key at the side: a little drawing of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.fillStyle = '#e4e8ec'; c.fillRect(x - 15, y - 15, 30, 30);
    if (k === 'cp') { c.fillStyle = '#4a5462'; c.fillRect(x - 9, y - 11, 18, 3); c.fillRect(x - 9, y + 8, 18, 3); coil(c, x, y - 8, x, y + 8, 7, 3, 2.2); }
    else if (k === 'ex') { coil(c, x, y - 6, x, y + 6, 6, 5, 2.2); hook(c, x, y - 6, -Math.PI / 2, 5, 1.6); hook(c, x, y + 6, Math.PI / 2, 5, 1.6); }
    else if (k === 'to') torsion(c, x, y - 3, 4, Math.PI - 0.4, 0.4, 12, 1.8);
    else leafStack(c, x, y - 1, 12, 3, 3, 2.4, false);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which spring is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.SpringKinds = GG.dr.kit('springkinds', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.press = press;
  GG.pickTable(SET, {
    key: 'springkinds', pre: 'uy', per: PER_DAY, order: order, qs: QS, facts: GG.SPRINGKINDS_FACTS, next: 'nextCard',
    intro: 'A spring stores energy and gives it back. Some springs are squashed, some are stretched, some are twisted and some are bent.',
    q: 'Which spring is it?',
    run: 'Off to find out\u2026', more: 'And a question about springs:',
    at: 'the springs board'
  });
  GG.tableBase(SET, { label: ['SPRINGS', 'springs board'], prompt: ['Tap to look at the springs', 'Tap to look at today\u2019s spring cards'], spot: [321, 1180, 300, 14, true, 2], key: 'springkinds', pre: 'uy', hint: 'Near here there is a springs board. Is each card about a compression spring, an extension spring, a torsion spring or a leaf spring?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a coil spring. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#3a4440'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#e4e8ec'; c.fillRect(-15, -47, 30, 28);
      coil(c, 0, -44, 0, -22, 8, 4, 2.4);
    }], draw: ['uy-stage', GG.dr.scene(SET, 'screen-springkinds', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
