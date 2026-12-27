/* Guin's Garden - v1.296: Sea star, urchin, sea cucumber or brittle star?

   An echinoderm board: on the left of the card, a picture of a spiny-
   skinned animal of the sea, like a sea star in a rock pool, a purple sea
   urchin among the rocks, a brittle star on the sand or a sea cucumber on
   the sea floor; on the right, a dark blue board with the sea floor along
   its bottom. Each day three cards come up, one at a time, out of twelve,
   and she says which kind of echinoderm it is: a sea star (thick arms,
   most often five, with tube feet underneath), a sea urchin (a round shell
   covered in spines), a sea cucumber (a soft body shaped like a tube) or a
   brittle star (long, thin arms from a round disc). Then one of that kind
   comes up on the board, with its body's five parts picked out in gold:
   the sea star's five arms, the five parts of the sea urchin's shell, the
   five rows along the sea cucumber and the brittle star's five arms.
   It goes with the symmetry board (v1.224), which says sea stars have
   their parts in fives, and the sea life board (v1.263), which puts sea
   stars and sea urchins among the benthos; neither sorts the
   echinoderms.
   Every fact was checked (December 2026):
   - Australian Museum, "Sea stars, sea urchins and their relatives": the
     name echinoderm means spiny skin (Ancient Greek ekhinos, spiny, and
     derma, skin); all are found in the sea, from beaches to the deepest
     oceans; all have a skeleton inside and a water vascular system that
     works their tube feet; sea stars often regrow arms; if disturbed,
     brittle stars drop off an arm or part of one, and the cast-off arm
     keeps wriggling to distract an attacker while they escape.
   - Western Australian Museum, "Echinoderms": adults have radial symmetry,
     their bodies arranged round a central mouth and usually in five
     sections; sea stars' arms bend and twist, and lost arms regrow; brittle
     stars have a distinct central disc that their arms come out of, move
     by flexing their whole arms (their tube feet are not for moving), and
     regrow lost arms; sea urchins' spines can be moved, which helps in
     defence, and hard plates under the skin make a shell called a test,
     which stays whole after the animal dies and is often found washed up
     on beaches.
   - NOAA's National Ocean Service, "Are starfish really fish?": sea stars
     are not fish (no gills, scales or fins); about 2,000 kinds, all in
     the sea; most have five arms, but some have 10, 20 or even 40; they
     move on tiny tube feet on their undersides, and a lost arm can grow
     back; an adult sunflower sea star can move a metre a minute on 15,000
     tube feet.
   - Monterey Bay Aquarium, "Purple sea urchin": a round inner shell called
     a test; spines that move on ball-and-socket joints; a young urchin has
     green spines; it moves on its many tube feet.
   - University of Texas Marine Science Institute, Science and the Sea,
     "Slippery characters": sea cucumbers live in all the world's oceans,
     from coral reefs to the deep sea floor; their soft skin can become more
     than ten times stiffer when touched; some kinds shoot out white,
     sticky threads (Cuvierian tubules) that tangle an attacker. "Juggling
     five jobs from behind": sea cucumbers breathe with respiratory trees
     inside, pumping water in and out through the back end.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.echinoderms = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(14,30,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6735;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'star', name: 'Sea star', short: 'Sea star', secret: 'Thick arms, no disc' },
    { id: 'urchin', name: 'Sea urchin', short: 'Sea urchin', secret: 'Round, with spines' },
    { id: 'cuc', name: 'Sea cucumber', short: 'Sea cucumber', secret: 'Soft, tube-shaped' },
    { id: 'brittle', name: 'Brittle star', short: 'Brittle star', secret: 'Thin arms, a disc' }
  ];
  var CARDS = [
    { id: 'arms', k: 'star', name: 'Five arms, or more', ask: 'Most of its kind have five thick arms, but some have 10, 20 or even 40.',
      says: 'Sea star! Most sea stars have five arms, but some kinds have 10, 20 or even 40.' },
    { id: 'fish', k: 'star', name: 'Not a fish at all', ask: 'Its everyday name ends in fish, but it has no gills, no scales and no fins.',
      says: 'Sea star! People call it a starfish, but a sea star is not a fish at all.' },
    { id: 'feet', k: 'star', name: 'Tiny tube feet', ask: 'A big sunflower one crawls a metre a minute, on 15,000 tiny tube feet.',
      says: 'Sea star! Sea stars move on tiny tube feet under their arms.' },
    { id: 'pin', k: 'urchin', name: 'Like a pincushion', ask: 'A round shell, called a test, covered all over in spines, like a pincushion.',
      says: 'Sea urchin! A sea urchin\u2019s round shell is called a test, and it is covered in spines.' },
    { id: 'swivel', k: 'urchin', name: 'Swivelling spines', ask: 'Each of its spines can swivel on a tiny ball-and-socket joint, to fend off attackers.',
      says: 'Sea urchin! A sea urchin\u2019s spines move on ball-and-socket joints, which helps defend it.' },
    { id: 'beach', k: 'urchin', name: 'A shell on the beach', ask: 'After it dies, its round, hard shell stays whole, and is often found washed up on a beach.',
      says: 'Sea urchin! A sea urchin\u2019s test stays whole after it dies, and often washes up on beaches.' },
    { id: 'stiff', k: 'cuc', name: 'Soft, then stiff', ask: 'Its soft, tube-shaped body can turn more than ten times stiffer when it is touched.',
      says: 'Sea cucumber! A sea cucumber\u2019s soft skin can turn more than ten times stiffer when touched.' },
    { id: 'threads', k: 'cuc', name: 'Sticky white threads', ask: 'Attacked, some of its kind shoot out sticky white threads that tangle the attacker.',
      says: 'Sea cucumber! Some sea cucumbers shoot out sticky threads, then crawl away to hide.' },
    { id: 'behind', k: 'cuc', name: 'Breathes from behind', ask: 'It breathes by pumping sea water in and out of its back end.',
      says: 'Sea cucumber! Sea cucumbers pump water in and out of their back end to breathe.' },
    { id: 'disc', k: 'brittle', name: 'A round middle disc', ask: 'Its five long, thin arms all come out of a small, round disc in the middle.',
      says: 'Brittle star! A brittle star\u2019s arms come out of a round disc in the middle.' },
    { id: 'wriggle', k: 'brittle', name: 'Wriggling arms', ask: 'It gets about by bending its whole arms, not by walking on its tube feet.',
      says: 'Brittle star! Brittle stars move by bending their whole arms.' },
    { id: 'drop', k: 'brittle', name: 'An arm left behind', ask: 'Disturbed, it drops off an arm, which keeps wriggling while it gets away.',
      says: 'Brittle star! The dropped arm wriggles to distract an attacker, and a new one grows.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'name', q: 'What does the word echinoderm mean?',
      opts: ['Spiny skin', 'Five legs', 'Sea flower'], right: 0,
      why: 'Echinoderm comes from the Ancient Greek for spiny and skin.' },
    { id: 'where', q: 'Where do echinoderms live?',
      opts: ['In the sea', 'In rivers and ponds', 'In damp woods'], right: 0,
      why: 'All echinoderms live in the sea, from the shore to the deepest oceans.' },
    { id: 'fish', q: 'Is a starfish a kind of fish?',
      opts: ['No: it has no gills, scales or fins', 'Yes, a flat one', 'Yes, a young one'], right: 0,
      why: 'A sea star has no gills, scales or fins, so it is not a fish at all.' },
    { id: 'arms', q: 'How many arms do most sea stars have?',
      opts: ['Five', 'Three', 'Eight'], right: 0,
      why: 'Most sea stars have five arms, though some kinds have 10, 20 or even 40.' },
    { id: 'move', q: 'What does a sea star walk on?',
      opts: ['Tiny tube feet', 'Its fins', 'Its tail'], right: 0,
      why: 'Sea stars move on tiny tube feet under their arms.' },
    { id: 'test', q: 'What is a sea urchin\u2019s round shell called?',
      opts: ['A test', 'A crust', 'A pod'], right: 0,
      why: 'A sea urchin\u2019s round shell is called a test.' },
    { id: 'drop', q: 'How can a brittle star get away when it is disturbed?',
      opts: ['It drops off an arm', 'It puffs up like a ball', 'It changes colour'], right: 0,
      why: 'A brittle star drops off an arm, which keeps wriggling while it gets away.' },
    { id: 'breathe', q: 'How does a sea cucumber breathe?',
      opts: ['By pumping water in and out of its back end', 'Through a blowhole', 'With gills on its head'], right: 0,
      why: 'Sea cucumbers pump water in and out of their back end to breathe.' }
  ];
  GG.ECHINO_FACTS = [
    'Sea stars, sea urchins, sea cucumbers and brittle stars are echinoderms, a name that means spiny skin. All of them live in the sea.',
    'Most grown-up echinoderms have bodies in five parts, arranged round a mouth in the middle.',
    'Echinoderms have a skeleton inside them, and a system of water inside that works their tube feet.',
    'Starfish are not fish: they have no gills, scales or fins. That is why scientists call them sea stars.',
    'There are about 2,000 kinds of sea star. Most have five arms, but some have 10, 20 or even 40.',
    'A sea star that loses an arm can grow it back. A sunflower sea star can move a metre a minute on 15,000 tube feet.',
    'A sea urchin\u2019s round shell is called a test. Its spines move on ball-and-socket joints, and a young purple sea urchin has green spines.',
    'A brittle star\u2019s arms come out of a round disc. Disturbed, it drops an arm, which keeps wriggling while the brittle star gets away.',
    'A sea cucumber\u2019s soft skin can turn more than ten times stiffer when it is touched.',
    'Some sea cucumbers shoot out sticky white threads that tangle an attacker. Sea cucumbers breathe by pumping water in and out of their back end.'
  ];

  /* ---------- the four kinds, drawn from above ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  /* a sea star at (x, y): n arms, r long, w their width at the middle */
  function starPath(c, x, y, r, n, w, rot) {
    var i, a, a0, a1;
    c.beginPath();
    for (i = 0; i < n; i++) {
      a = rot + i / n * TAU; a0 = a - Math.PI / n; a1 = a + Math.PI / n;
      var p0x = x + Math.cos(a0) * w, p0y = y + Math.sin(a0) * w;
      if (!i) c.moveTo(p0x, p0y);
      c.quadraticCurveTo(x + Math.cos(a - 0.12) * r * 0.9, y + Math.sin(a - 0.12) * r * 0.9, x + Math.cos(a) * r, y + Math.sin(a) * r);
      c.quadraticCurveTo(x + Math.cos(a + 0.12) * r * 0.9, y + Math.sin(a + 0.12) * r * 0.9, x + Math.cos(a1) * w, y + Math.sin(a1) * w);
    }
    c.closePath();
  }
  function seastar(c, x, y, r, col, n, rot, dot) {
    n = n || 5; rot = rot === undefined ? -Math.PI / 2 : rot;
    c.fillStyle = col; starPath(c, x, y, r, n, r * (n > 8 ? 0.42 : 0.36), rot); c.fill();
    if (dot) {
      c.fillStyle = dot;
      for (var i = 0; i < n; i++) { var a = rot + i / n * TAU; for (var j = 1; j < 5; j++) circ(c, x + Math.cos(a) * r * j * 0.2, y + Math.sin(a) * r * j * 0.2, Math.max(0.8, r * 0.035)); }
    }
  }
  /* a sea urchin at (x, y): its round test, r across, with spines s long */
  function urchin(c, x, y, r, col, spine, s, n) {
    var i, a;
    n = n || 48;
    nib(c, spine, Math.max(1, r * 0.06));
    for (i = 0; i < n; i++) { a = i / n * TAU + (i % 2) * 0.05; var L = r + s * (0.75 + (i * 7 % 5) * 0.08); sline(c, x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, x + Math.cos(a) * L, y + Math.sin(a) * L); }
    c.fillStyle = col; circ(c, x, y, r);
    c.fillStyle = 'rgba(255,255,255,0.12)'; circ(c, x - r * 0.3, y - r * 0.3, r * 0.4);
  }
  /* a brittle star at (x, y): its disc d across and five thin arms r long,
     evenly round it, each with a gentle S-shaped wave as bend says (skip:
     an arm it has dropped) */
  function brittle(c, x, y, d, r, col, bend, rot, skip) {
    var i, a;
    rot = rot === undefined ? -Math.PI / 2 : rot;
    for (i = 0; i < 5; i++) {
      if (skip === i) continue;
      a = rot + i / 5 * TAU;
      var b = bend ? bend[i] : 0.3, ca = Math.cos(a), sa = Math.sin(a), px = -sa, py = ca;
      var sx = x + ca * d * 0.8, sy = y + sa * d * 0.8, ex = x + ca * r, ey = y + sa * r;
      var w = b * r * 0.3;
      nib(c, col, Math.max(1.4, d * 0.34));
      c.beginPath(); c.moveTo(sx, sy);
      c.bezierCurveTo(x + ca * r * 0.4 + px * w, y + sa * r * 0.4 + py * w, x + ca * r * 0.72 - px * w, y + sa * r * 0.72 - py * w, ex, ey);
      c.stroke();
    }
    c.fillStyle = col; circ(c, x, y, d);
    c.fillStyle = 'rgba(0,0,0,0.2)'; for (i = 0; i < 5; i++) { a = rot + (i + 0.5) / 5 * TAU; circ(c, x + Math.cos(a) * d * 0.55, y + Math.sin(a) * d * 0.55, d * 0.22); }
  }
  /* a sea cucumber lying along from (x, y), len long and h thick, with
     little bumps */
  function cucumber(c, x, y, len, h, col, bump, rot) {
    c.save(); c.translate(x, y); c.rotate(rot || 0);
    c.fillStyle = col; c.beginPath();
    c.moveTo(-len / 2, 0);
    c.bezierCurveTo(-len / 2, -h * 0.7, -len * 0.2, -h * 0.55, 0, -h * 0.5);
    c.bezierCurveTo(len * 0.25, -h * 0.45, len / 2, -h * 0.6, len / 2, 0);
    c.bezierCurveTo(len / 2, h * 0.6, len * 0.25, h * 0.45, 0, h * 0.5);
    c.bezierCurveTo(-len * 0.2, h * 0.55, -len / 2, h * 0.7, -len / 2, 0);
    c.fill();
    if (bump) { c.fillStyle = bump; for (var i = 0; i < 14; i++) circ(c, -len * 0.42 + i * len * 0.065, (i % 3 - 1) * h * 0.22, Math.max(0.9, h * 0.07)); }
    c.restore();
  }
  function seaBg(c, top, bot, floor) {
    var g = c.createLinearGradient(0, 54, 0, 302);
    g.addColorStop(0, top); g.addColorStop(1, bot);
    c.fillStyle = g; c.fillRect(18, 54, 184, 248);
    if (floor) { c.fillStyle = floor; c.beginPath(); c.moveTo(18, 262); c.quadraticCurveTo(110, 246, 202, 258); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill(); }
  }
  function rays(c) {
    c.fillStyle = 'rgba(255,255,255,0.07)';
    for (var i = 0; i < 4; i++) { c.beginPath(); c.moveTo(40 + i * 46, 54); c.lineTo(64 + i * 46, 54); c.lineTo(30 + i * 40, 302); c.lineTo(14 + i * 40, 302); c.closePath(); c.fill(); }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, a;
    if (id === 'arms') {
      /* a five-armed sea star and a many-armed one, on the rocks of a pool */
      seaBg(c, '#3a8ab0', '#1e5a7a', '#6a6458');
      c.fillStyle = '#5a5448'; ell(c, 60, 270, 50, 20); ell(c, 170, 280, 46, 18);
      seastar(c, 76, 150, 52, '#e8742a', 5, -Math.PI / 2, '#f8c890');
      seastar(c, 150, 232, 40, '#b8607a', 12, 0.1, '#e8a0b0');
      c.fillStyle = '#a04a68'; circ(c, 150, 232, 8);
    } else if (id === 'fish') {
      /* a sea star on the rocks, and a real fish swimming past */
      seaBg(c, '#4a9ac0', '#1e5a7a', '#c8b88a');
      rays(c);
      seastar(c, 104, 238, 40, '#d8402a', 5, -Math.PI / 2 + 0.2, '#f8b0a0');
      c.fillStyle = '#e8c838'; ell(c, 120, 112, 30, 15);
      c.beginPath(); c.moveTo(146, 112); c.lineTo(170, 96); c.lineTo(170, 128); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(116, 98); c.lineTo(132, 84); c.lineTo(136, 100); c.closePath(); c.fill();
      c.fillStyle = '#222'; circ(c, 102, 108, 3.5);
      nib(c, 'rgba(160,110,20,0.6)', 2); c.beginPath(); c.arc(112, 112, 10, -1.2, 1.2); c.stroke();
    } else if (id === 'feet') {
      /* a sea star seen from underneath, through the glass of a tank:
         rows of tube feet along each arm */
      rect(c, '#bcd8e4', 18, 54, 184, 248);
      seastar(c, 110, 178, 92, '#e89a5a', 5, -Math.PI / 2, null);
      c.fillStyle = '#c86a2a';
      for (i = 0; i < 5; i++) {
        a = -Math.PI / 2 + i / 5 * TAU;
        for (var j = 1; j < 9; j++) for (var sd = -1; sd <= 1; sd += 2) {
          var px = 110 + Math.cos(a) * j * 9.5 + Math.cos(a + Math.PI / 2) * sd * 5, py = 178 + Math.sin(a) * j * 9.5 + Math.sin(a + Math.PI / 2) * sd * 5;
          circ(c, px, py, 3);
        }
      }
      c.fillStyle = '#a84a1a'; circ(c, 110, 178, 7);
      nib(c, 'rgba(255,255,255,0.6)', 3); sline(c, 30, 70, 70, 60); sline(c, 30, 84, 54, 78);
    } else if (id === 'pin') {
      seaBg(c, '#2a7a9a', '#164a62', '#5a5a52');
      c.fillStyle = '#4a4a44'; ell(c, 110, 290, 90, 30);
      urchin(c, 106, 196, 34, '#6a2a7a', '#8a3a9a', 34);
      c.fillStyle = '#2a8a5a'; for (i = 0; i < 5; i++) { c.beginPath(); c.moveTo(24 + i * 8, 302); c.quadraticCurveTo(30 + i * 6, 220, 22 + i * 10, 160 + i * 12); c.lineTo(30 + i * 8, 302); c.closePath(); c.fill(); }
    } else if (id === 'swivel') {
      /* spines close up, each on its knob, two of them swinging */
      rect(c, '#3a2244', 18, 54, 184, 248);
      c.fillStyle = '#5a3a68'; c.beginPath(); c.arc(110, 360, 150, 0, TAU); c.fill();
      for (i = 0; i < 5; i++) {
        var bx = 40 + i * 35, by = 230 - Math.abs(i - 2) * 10, ang = -Math.PI / 2 + (i - 2) * 0.28 + (i === 1 ? -0.35 : i === 3 ? 0.35 : 0);
        c.fillStyle = '#c8a8d8'; circ(c, bx, by, 8);
        nib(c, '#9a5ab0', 7); sline(c, bx, by, bx + Math.cos(ang) * 130, by + Math.sin(ang) * 130);
        c.fillStyle = '#e8d0f0'; circ(c, bx, by, 4);
      }
      nib(c, 'rgba(255,255,255,0.75)', 2.5);
      c.beginPath(); c.arc(75, 220, 100, -2.15, -1.75); c.stroke();
      c.beginPath(); c.arc(145, 220, 100, -1.4, -1.0); c.stroke();
    } else if (id === 'beach') {
      /* a pale round shell on the sand, the sea beyond */
      rect(c, '#9ad0ec', 18, 54, 184, 70);
      rect(c, '#3a8ab8', 18, 110, 184, 40);
      c.fillStyle = 'rgba(255,255,255,0.8)'; for (i = 0; i < 5; i++) ell(c, 30 + i * 42, 148, 20, 4);
      rect(c, '#e8d6a8', 18, 150, 184, 152);
      c.fillStyle = '#d8c494'; for (i = 0; i < 30; i++) circ(c, 22 + (i * 47) % 180, 158 + (i * 31) % 140, 1.6);
      c.fillStyle = '#f2e8d8'; circ(c, 110, 226, 40);
      c.fillStyle = '#d8c8b0';
      for (i = 0; i < 10; i++) { a = i / 10 * TAU; for (var k = 1; k < 7; k++) circ(c, 110 + Math.cos(a) * k * 5.6, 226 + Math.sin(a) * k * 5.6, 1.7); }
      c.fillStyle = '#c8b8a0'; circ(c, 110, 226, 4);
      c.fillStyle = '#d88a6a'; ell(c, 50, 270, 10, 6); c.fillStyle = '#f0f0e8'; ell(c, 170, 186, 8, 5);
    } else if (id === 'stiff') {
      /* a sea cucumber on the sea floor, and a finger touching it */
      seaBg(c, '#2a7aa0', '#14485e', '#a8987a');
      cucumber(c, 104, 232, 140, 40, '#6a4a2a', '#9a7a4a', -0.1);
      c.fillStyle = '#f0c8a8'; c.beginPath(); c.moveTo(150, 54); c.lineTo(176, 54); c.lineTo(160, 198); c.quadraticCurveTo(150, 208, 144, 196); c.closePath(); c.fill();
      c.fillStyle = '#f8e0d0'; ell(c, 152, 194, 6, 4);
      nib(c, 'rgba(255,255,255,0.8)', 2.5); for (i = 0; i < 3; i++) sline(c, 124 + i * 12, 206 - i * 2, 120 + i * 12, 194 - i * 2);
    } else if (id === 'threads') {
      /* white threads tangling a crab's claw, the sea cucumber beside it */
      seaBg(c, '#2a7aa0', '#14485e', '#a8987a');
      cucumber(c, 70, 238, 110, 34, '#3a3a30', '#6a6a58', 0.15);
      c.fillStyle = '#c8442a'; ell(c, 168, 170, 22, 14);
      c.beginPath(); c.moveTo(150, 166); c.quadraticCurveTo(136, 150, 128, 158); c.quadraticCurveTo(138, 170, 150, 172); c.closePath(); c.fill();
      nib(c, '#c8442a', 3); for (i = 0; i < 3; i++) sline(c, 160 + i * 8, 182, 154 + i * 10, 200);
      c.fillStyle = '#222'; circ(c, 162, 158, 2.5); circ(c, 172, 158, 2.5);
      nib(c, 'rgba(250,250,245,0.95)', 2);
      for (i = 0; i < 9; i++) { c.beginPath(); c.moveTo(120, 238 - i); c.bezierCurveTo(130 + i * 4, 210 - i * 6, 120 + i * 3, 180, 132 + i * 4, 156 + (i % 3) * 6); c.stroke(); }
    } else if (id === 'behind') {
      /* a sea cucumber with water going in and out at its back end */
      seaBg(c, '#2a80a8', '#14485e', '#b0a080');
      cucumber(c, 92, 214, 140, 42, '#a84a2a', '#d8805a', 0);
      nib(c, 'rgba(255,255,255,0.85)', 3);
      for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(196, 196 + i * 14); c.lineTo(170, 204 + i * 6); c.stroke(); }
      c.fillStyle = 'rgba(255,255,255,0.85)';
      c.beginPath(); c.moveTo(166, 208); c.lineTo(176, 200); c.lineTo(178, 214); c.closePath(); c.fill();
      for (i = 0; i < 6; i++) circ(c, 182 + (i % 3) * 7, 160 - i * 14, 3 + i % 2);
      c.fillStyle = '#7a2a1a'; for (i = 0; i < 5; i++) circ(c, 28 + i * 3, 206 + (i % 2) * 8, 2.5);
    } else if (id === 'disc') {
      seaBg(c, '#3a8aaa', '#1a5068', '#cab890');
      c.fillStyle = '#b8a880'; for (i = 0; i < 20; i++) circ(c, 22 + (i * 41) % 180, 268 + (i * 13) % 30, 2);
      brittle(c, 110, 184, 16, 84, '#8a5a8a', [0.5, -0.4, 0.45, -0.5, 0.4]);
    } else if (id === 'wriggle') {
      seaBg(c, '#3a8aaa', '#1a5068', '#cab890');
      brittle(c, 106, 196, 14, 78, '#c8784a', [1.1, -1, 1.1, -1.1, 1], -Math.PI / 2 + 0.3);
      nib(c, 'rgba(255,255,255,0.7)', 2.5);
      for (i = 0; i < 3; i++) { c.beginPath(); c.arc(106, 200, 92 + i * 8, 2.4 + i * 0.05, 2.9); c.stroke(); }
    } else if (id === 'drop') {
      /* the brittle star hurrying off, its dropped arm wriggling behind */
      seaBg(c, '#3a8aaa', '#1a5068', '#cab890');
      brittle(c, 128, 150, 13, 62, '#6a8a4a', [0.4, -0.3, 0.35, -0.4, 0.3], -Math.PI / 2 - 0.5, 3);
      nib(c, '#6a8a4a', 4); c.beginPath(); c.moveTo(48, 258); c.quadraticCurveTo(62, 232, 76, 250); c.quadraticCurveTo(88, 266, 100, 246); c.stroke();
      nib(c, 'rgba(255,255,255,0.75)', 2); for (i = 0; i < 3; i++) sline(c, 54 + i * 18, 272, 60 + i * 18, 280);
      nib(c, 'rgba(255,255,255,0.6)', 2.5); for (i = 0; i < 3; i++) sline(c, 168 + i * 4, 120 + i * 14, 190 + i * 4, 112 + i * 14);
    }
    c.restore();
  }

  /* ---------- the board on the right: one of the kind, its five parts in gold ---------- */
  var BG = '#0e2230';
  var IX = { star: 238, urchin: 284, cuc: 330, brittle: 376 }, IY = 86;
  var SX = 218, SY = 136, SW = 180, SH = 136, MX = 308, MY = 200;
  var LOOK = {
    star: function (c, x, y, s) { seastar(c, x, y, 50 * s, '#e8742a', 5, -Math.PI / 2, '#f8c890'); },
    urchin: function (c, x, y, s) { urchin(c, x, y, 26 * s, '#7a3a8a', '#a86ab8', 26 * s); },
    cuc: function (c, x, y, s) { cucumber(c, x, y, 120 * s, 40 * s, '#8a5a3a', '#b88a5a', 0); },
    brittle: function (c, x, y, s) { brittle(c, x, y, 12 * s, 58 * s, '#a87ab0', [0.45, -0.35, 0.4, -0.45, 0.35]); }
  };
  function sign(c, k, x, y) {
    c.fillStyle = '#081620'; circ(c, x, y, 15);
    if (k === 'star') seastar(c, x, y + 1, 12, '#f08a3a', 5, -Math.PI / 2, null);
    else if (k === 'urchin') urchin(c, x, y, 6, '#9a5aaa', '#c88ad8', 6, 20);
    else if (k === 'cuc') cucumber(c, x, y, 24, 9, '#b8784a', null, -0.3);
    else brittle(c, x, y, 3.2, 12, '#c89ad0', [0.5, -0.4, 0.5, -0.5, 0.4]);
  }
  /* the five parts, in gold */
  function five(c, k, s, g) {
    var i, a;
    nib(c, GOLD, 2.5); c.lineCap = 'round';
    if (k === 'star') { starPath(c, MX, MY, 50 * s, 5, 50 * s * 0.36, -Math.PI / 2); c.stroke(); }
    else if (k === 'urchin') { for (i = 0; i < 5; i++) { a = -Math.PI / 2 + i / 5 * TAU; sline(c, MX, MY, MX + Math.cos(a) * 26 * s, MY + Math.sin(a) * 26 * s); } c.beginPath(); c.arc(MX, MY, 26 * s, 0, TAU); c.stroke(); }
    else if (k === 'cuc') { c.fillStyle = GOLD; for (i = 0; i < 5; i++) { var yy = MY + (i - 2) * 6.5 * s; for (var j = 0; j < 12; j++) circ(c, MX - 44 * s + j * 8 * s, yy + Math.sin(j * 0.9 + i) * 0.8, 1.7); } }
    else { c.beginPath(); c.arc(MX, MY, 12 * s, 0, TAU); c.stroke(); for (i = 0; i < 5; i++) { a = -Math.PI / 2 + i / 5 * TAU; c.fillStyle = GOLD; circ(c, MX + Math.cos(a) * 58 * s, MY + Math.sin(a) * 58 * s, 3.2); } }
    /* the count, one gold dot for each part */
    c.globalAlpha *= g;
    c.fillStyle = GOLD; for (i = 0; i < 5; i++) circ(c, 284 + i * 12, 262, 3.5);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-echinoderms', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#143042'; e2.fillRect(SX, SY, SW, SH);
      e2.fillStyle = '#1c3a4a'; e2.beginPath(); e2.moveTo(SX, SY + SH - 22); e2.quadraticCurveTo(MX, SY + SH - 34, SX + SW, SY + SH - 20); e2.lineTo(SX + SW, SY + SH); e2.lineTo(SX, SY + SH); e2.closePath(); e2.fill();
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.35, 0, 1)), m = ease(clamp((e - 0.4) / 0.35, 0, 1)), d = clamp((e - 0.6) / 0.25, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.save(); c.beginPath(); c.rect(SX, SY, SW, SH); c.clip();
    c.globalAlpha = g;
    LOOK[k](c, MX, MY, 1);
    c.globalAlpha = m;
    five(c, k, 1, d);
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { star: 'five arms, tube feet', urchin: 'a round test, spines', cuc: 'soft, like a tube', brittle: 'thin arms, a disc' };

  /* the key at the side: the four signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Echinoderms = GG.dr.kit('echinoderms', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'echinoderms', pre: 'ek', per: PER_DAY, order: order, qs: QS, facts: GG.ECHINO_FACTS, next: 'nextCard',
    intro: 'Sea stars, sea urchins, sea cucumbers and brittle stars are echinoderms, which means spiny skin, and they all live in the sea. A sea star has thick arms, a sea urchin is round and spiny, a sea cucumber is soft and shaped like a tube, and a brittle star has thin arms from a round disc.',
    q: 'Which kind of echinoderm is it?',
    run: 'Watch the echinoderm\u2026', more: 'And a question about echinoderms:',
    at: 'the echinoderm board'
  });
  GG.tableBase(SET, { label: ['ECHINODERMS', 'echinoderm board'], prompt: ['Tap to sort sea stars, sea urchins and more', 'Tap to look at today\u2019s echinoderm cards'], spot: [223, 1180, -300, 13, true, 2], key: 'echinoderms', pre: 'ek', hint: 'Near here there is an echinoderm board. Is each card about a sea star, a sea urchin, a sea cucumber or a brittle star?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a sea star on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#0e2230'; c.fillRect(-18, -46, 36, 30);
      seastar(c, 0, -31, 12, '#f08a3a', 5, -Math.PI / 2, null);
    }], draw: ['ek-stage', GG.dr.scene(SET, 'screen-echinoderms', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
