/* Guin's Garden - v1.293: Spider, scorpion, harvestman or mite?

   An arachnid board: on the left of the card, a picture of an arachnid,
   like a spider in the middle of its web, a scorpion on the sand, a
   harvestman on a garden wall or a tiny red mite on a tree trunk; on the
   right, a dark board with an arachnid drawn from above. Each day three
   cards come up, one at a time, out of twelve, and she says which kind of
   arachnid it is: a spider (two body parts joined by a slim waist), a
   scorpion (pincers in front and a sting on its tail), a harvestman (one
   body, with two eyes on a bump) or a mite (most of them tiny, and the
   commonest ones living in the soil). Then one of that kind comes up on
   the board, and the part that marks it out is picked out in gold: a
   spider's waist and spinnerets, a scorpion's pincers and sting, a
   harvestman's eyes on their bump, or a mite's round body, beside a speck
   the size it really is.
   It goes with the minibeast key (v1.106), which sorts spiders from
   insects, woodlice and centipedes, and the insect group board (v1.285),
   which sorts the insects into their groups; nothing sorted the arachnids.
   Every fact was checked (December 2026):
   - Australian Museum, "What are spiders?": two main body parts, the
     cephalothorax and the abdomen, joined by a slim waist (the pedicel);
     eight walking legs; silk glands make the silk, spun from the
     spinnerets; spiders usually have eight eyes (some have six or fewer).
   - Science Learning Hub, "Spiderling ballooning": spiderlings climb to a
     high point, such as the top of a blade of grass, point their abdomens
     at the sky and release fine threads of silk from their spinnerets,
     which carry them off; most travel only a few metres, but some float
     for hundreds of metres or even several kilometres.
   - Australian Museum, "What do scorpions look like?": eight legs;
     pedipalps large, with pincers at their ends; a long tail with a sting
     at the tip; no narrowing between the front part and the abdomen.
   - Arizona State University, Ask A Biologist, "Ultraviolet scorpion": all
     scorpions fluoresce under ultraviolet light, from a substance in a
     thin layer of their skin; newly moulted scorpions do not glow until
     some time after.
   - British Arachnological Society, "Harvestmen, harvest spiders
     (Opiliones)": unlike spiders, a harvestman's body is a single part;
     most have two eyes, on a knob called the ocular tubercle near the
     middle of the body; they are not venomous, lacking the venom glands
     of spiders; many have very long legs and hold their bodies low, with
     their legs bent above them; most are mature in autumn, which is where
     their name comes from; only a couple of dozen kinds live in Britain.
   - University of Kentucky Entomology, "Mites": most mites are very small
     (less than a tenth of an inch, about 2.5 mm); the most common kinds
     live in soil; the newly hatched young have 6 legs instead of 8; red
     velvet mites, 1 to 3 mm long and bright red, are sometimes seen
     crawling on trees.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.arachnids = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,24,30,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6645;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'spider', name: 'Spider', short: 'Spider', secret: 'Two parts, a waist' },
    { id: 'scorp', name: 'Scorpion', short: 'Scorpion', secret: 'Pincers, a sting' },
    { id: 'harv', name: 'Harvestman', short: 'Harvestman', secret: 'One body, two eyes' },
    { id: 'mite', name: 'Mite', short: 'Mite', secret: 'Tiny, often in soil' }
  ];
  var CARDS = [
    { id: 'waist', k: 'spider', name: 'A slim waist', ask: 'Its front part and its back part are joined by a slim waist, called the pedicel.',
      says: 'Spider! A spider has two body parts, joined by a slim waist called the pedicel.' },
    { id: 'spin', k: 'spider', name: 'Spinnerets', ask: 'At the tip of its back end are spinnerets, which spin the silk for its web.',
      says: 'Spider! Spiders make silk in silk glands and spin it from their spinnerets.' },
    { id: 'balloon', k: 'spider', name: 'Flying on a thread', ask: 'Just hatched, it climbs a grass stem, points its back end at the sky and floats off on threads of silk.',
      says: 'Spider! Young spiders balloon on silk; most go a few metres, but some go kilometres.' },
    { id: 'claws', k: 'scorp', name: 'Pincers in front', ask: 'Two big pincers reach out in front of its eight walking legs.',
      says: 'Scorpion! A scorpion\u2019s pincers are at the ends of its pedipalps, in front of its legs.' },
    { id: 'tail', k: 'scorp', name: 'A sting on the tail', ask: 'A long, thin tail curls up behind it, with a sting at the very tip.',
      says: 'Scorpion! A scorpion has a long tail with a sting at the tip.' },
    { id: 'glow', k: 'scorp', name: 'Glows in UV light', ask: 'Shine an ultraviolet torch on it at night, and its skin glows.',
      says: 'Scorpion! All scorpions glow under ultraviolet light, from a thin layer in their skin.' },
    { id: 'eyes', k: 'harv', name: 'Two eyes on a bump', ask: 'It has just two eyes, side by side on a little bump in the middle of its body.',
      says: 'Harvestman! Most harvestmen have two eyes, on a knob called the ocular tubercle.' },
    { id: 'novenom', k: 'harv', name: 'No venom at all', ask: 'A long-legged creature that looks a little like a spider, but has no venom glands at all.',
      says: 'Harvestman! Harvestmen are not venomous: they have no venom glands.' },
    { id: 'legs', k: 'harv', name: 'Legs bent up high', ask: 'Its little round body hangs low, with its very long legs bent up high above it.',
      says: 'Harvestman! Many harvestmen hold their bodies low, with their long legs bent above them.' },
    { id: 'young', k: 'mite', name: 'Six legs when young', ask: 'When it hatches it has only six legs, and when it is grown up it has eight.',
      says: 'Mite! A newly hatched mite has six legs, and a grown-up mite has eight.' },
    { id: 'velvet', k: 'mite', name: 'Red velvet on a tree', ask: 'A bright red, velvety creature, only 1 to 3 mm long, crawling on a tree trunk.',
      says: 'Mite! Red velvet mites are big for mites, 1 to 3 mm long.' },
    { id: 'soil', k: 'mite', name: 'Many in the soil', ask: 'Most of its kind are smaller than 2.5 mm, and the commonest ones live in the soil.',
      says: 'Mite! Most mites are very small, and the most common kinds live in soil.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'legs', q: 'How many legs does a grown-up arachnid have?',
      opts: ['Eight', 'Six', 'Ten'], right: 0,
      why: 'Grown-up arachnids, like spiders, scorpions, harvestmen and mites, have eight legs.' },
    { id: 'waist', q: 'What joins a spider\u2019s two body parts?',
      opts: ['A slim waist', 'A long tail', 'A bump with eyes on it'], right: 0,
      why: 'A spider\u2019s two body parts are joined by a slim waist, called the pedicel.' },
    { id: 'spin', q: 'What do a spider\u2019s spinnerets make?',
      opts: ['Silk', 'Venom', 'Pincers'], right: 0,
      why: 'Spiders make silk in their silk glands and spin it from their spinnerets.' },
    { id: 'sting', q: 'Where is a scorpion\u2019s sting?',
      opts: ['On its tail', 'On its front pincers', 'Under its head'], right: 0,
      why: 'A scorpion\u2019s sting is at the tip of its long tail.' },
    { id: 'uv', q: 'What happens when you shine ultraviolet light on a scorpion?',
      opts: ['Its skin glows', 'It turns see-through', 'It falls asleep'], right: 0,
      why: 'All scorpions glow under ultraviolet light, from a thin layer in their skin.' },
    { id: 'eyes', q: 'How many eyes do most harvestmen have?',
      opts: ['Two', 'Eight', 'Twelve'], right: 0,
      why: 'Most harvestmen have two eyes, on a little bump near the middle of the body.' },
    { id: 'venom', q: 'Which of these has no venom glands?',
      opts: ['A harvestman', 'A spider', 'A scorpion'], right: 0,
      why: 'Harvestmen have no venom glands, while spiders and scorpions do.' },
    { id: 'young', q: 'How many legs does a mite have when it first hatches?',
      opts: ['Six', 'Eight', 'Four'], right: 0,
      why: 'A newly hatched mite has six legs, and it has eight once it is grown up.' }
  ];
  GG.ARACHNID_FACTS = [
    'Spiders, scorpions, harvestmen and mites are all arachnids. Grown-up arachnids have eight legs.',
    'A spider has two body parts, the cephalothorax and the abdomen, joined by a slim waist called the pedicel.',
    'Spiders make silk in silk glands and spin it from spinnerets. Most spiders have eight eyes, and some have six or fewer.',
    'Young spiders can balloon: they point their back end at the sky and float off on silk threads. Most go a few metres, but some go kilometres.',
    'A scorpion has two big pincers, on its pedipalps in front of its legs, and a long tail with a sting at the tip.',
    'All scorpions glow under ultraviolet light, from a thin layer in their skin. One that has just moulted does not glow until later.',
    'A harvestman\u2019s body is one part, not two. Most have two eyes, on a little bump near the middle.',
    'Harvestmen have no venom glands. Many have very long legs, and hold their bodies low with their legs bent above them.',
    'Most harvestmen are grown up in autumn, at harvest time, which is how they got their name. Only a couple of dozen kinds live in Britain.',
    'Most mites are very small, under 2.5 mm long, and the most common kinds live in soil.',
    'A mite hatches with six legs and has eight when it is grown up. Red velvet mites, 1 to 3 mm long, are big for mites.'
  ];

  /* ---------- an arachnid seen from above, its front at the top ---------- */
  var TAU = Math.PI * 2, INK = '#2a2620', GOLD = '#ffd84a';
  /* the eight legs (six for a young mite): each from a root on a ring of
     radius r0 round (0, cy), out to a knee and on to its tip; A gives each
     pair's angle (negative is forwards), lk and lt the knee's and the
     tip's distance, all times s */
  var LEGS = {
    spider: { cy: -5, r0: 3.4, A: [-0.95, -0.4, 0.2, 0.75], lk: 6, lt: 12.5 },
    scorp: { cy: -1, r0: 4.2, A: [-0.55, -0.15, 0.25, 0.65], lk: 5, lt: 9.5 },
    harv: { cy: 0, r0: 3.6, A: [-0.8, -0.3, 0.25, 0.8], lk: 11, lt: 23, long2: 27 },
    mite: { cy: -1.5, r0: 4.2, A: [-1.0, -0.45, 0.15, 0.7], lk: 3.2, lt: 6.6 }
  };
  function legs(c, s, k, col, six) {
    var L = LEGS[k], sd, i;
    nib(c, col, Math.max(1.2, s * (k === 'harv' ? 0.32 : 0.55)));
    for (sd = -1; sd <= 1; sd += 2) for (i = six ? 1 : 0; i < 4; i++) {
      var a = L.A[i], lt = (L.long2 && i === 1) ? L.long2 : L.lt;
      var rx = sd * Math.cos(a) * L.r0 * s, ry = L.cy * s + Math.sin(a) * L.r0 * s;
      var ka = a - 0.35, kx = rx + sd * Math.cos(ka) * L.lk * s, ky = ry + Math.sin(ka) * L.lk * s;
      var ta = a + 0.3, tx = kx + sd * Math.cos(ta) * (lt - L.lk) * s, ty = ky + Math.sin(ta) * (lt - L.lk) * s;
      c.beginPath(); c.moveTo(rx, ry); c.lineTo(kx, ky); c.lineTo(tx, ty); c.stroke();
    }
  }
  /* the scorpion's tail: five segments along a curve behind it, then the
     bulb and the sting (t from 0 to 1 along the curve) */
  function tailAt(t, s) {
    var u = 1 - t;
    return [(u * u * 0 + 2 * u * t * 1 + t * t * 9) * s, (u * u * 10.5 + 2 * u * t * 25 + t * t * 22) * s];
  }
  function stingBulb(c, s) {
    var p = tailAt(1.08, s);
    c.beginPath(); c.ellipse(p[0], p[1], 2.4 * s, 1.9 * s, -0.5, 0, TAU);
  }
  function pincer(c, s, sd) {
    c.beginPath(); c.ellipse(sd * 8.6 * s, -18.5 * s, 2.7 * s, 4.2 * s, sd * 0.25, 0, TAU);
  }
  /* o: k (kind), col (body), legs (leg colour), six (a young mite), eye
     (eye colour), pat (a spider's or a mite's markings) */
  function arach(c, x, y, s, o) {
    var k = o.k, col = o.col || '#4a3a2a', lc = o.legs || INK, sd, i;
    c.save(); c.translate(x, y); c.lineCap = 'round'; c.lineJoin = 'round';
    legs(c, s, k, lc, o.six);
    if (k === 'spider') {
      /* palps at the front */
      nib(c, lc, Math.max(1.2, s * 0.45));
      for (sd = -1; sd <= 1; sd += 2) sline(c, sd * 1.2 * s, -9.4 * s, sd * 1.9 * s, -11.6 * s);
      c.fillStyle = col; c.fillRect(-0.7 * s, -0.8 * s, 1.4 * s, 2.6 * s);
      ell(c, 0, 8 * s, 5.4 * s, 6.6 * s);
      if (o.pat) { c.fillStyle = o.pat; for (i = 0; i < 3; i++) { ell(c, -1.8 * s, (5 + i * 2.6) * s, 0.9 * s, 0.7 * s); ell(c, 1.8 * s, (5 + i * 2.6) * s, 0.9 * s, 0.7 * s); } }
      c.fillStyle = col; ell(c, 0, 14.4 * s, 0.7 * s, 0.9 * s); ell(c, -0.9 * s, 14 * s, 0.6 * s, 0.8 * s); ell(c, 0.9 * s, 14 * s, 0.6 * s, 0.8 * s);
      c.fillStyle = col; ell(c, 0, -5 * s, 4.2 * s, 4.6 * s);
      c.fillStyle = o.eye || '#111'; var EY = [[-1.8, -8.4], [-0.6, -8.8], [0.6, -8.8], [1.8, -8.4], [-2.4, -7.2], [-0.8, -7.6], [0.8, -7.6], [2.4, -7.2]];
      for (i = 0; i < 8; i++) circ(c, EY[i][0] * s, EY[i][1] * s, Math.max(0.8, 0.42 * s));
    } else if (k === 'scorp') {
      /* the tail, segment by segment, then the sting */
      nib(c, col, 3.4 * s); c.beginPath(); c.moveTo(0, 9 * s);
      for (i = 1; i <= 20; i++) { var p = tailAt(i / 20, s); c.lineTo(p[0], p[1]); }
      c.stroke();
      nib(c, 'rgba(0,0,0,0.3)', Math.max(1, s * 0.3));
      for (i = 1; i < 5; i++) { var p0 = tailAt(i / 5 - 0.02, s), p1 = tailAt(i / 5 + 0.02, s), dx = p1[1] - p0[1], dy = -(p1[0] - p0[0]), dl = Math.hypot(dx, dy) || 1, pm = tailAt(i / 5, s); sline(c, pm[0] - dx / dl * 1.6 * s, pm[1] - dy / dl * 1.6 * s, pm[0] + dx / dl * 1.6 * s, pm[1] + dy / dl * 1.6 * s); }
      c.fillStyle = col; stingBulb(c, s); c.fill();
      var q = tailAt(1.08, s); nib(c, col, Math.max(1.2, s * 0.55)); c.beginPath(); c.moveTo(q[0] - 1.6 * s, q[1] - 1 * s); c.quadraticCurveTo(q[0] - 4 * s, q[1] - 2.2 * s, q[0] - 3.6 * s, q[1] - 4.4 * s); c.stroke();
      /* the pedipalps and their pincers */
      nib(c, col, Math.max(1.4, s * 1.3));
      for (sd = -1; sd <= 1; sd += 2) { c.beginPath(); c.moveTo(sd * 2.6 * s, -8 * s); c.lineTo(sd * 6.4 * s, -11 * s); c.lineTo(sd * 8 * s, -15 * s); c.stroke(); }
      c.fillStyle = col; for (sd = -1; sd <= 1; sd += 2) { pincer(c, s, sd); c.fill(); }
      nib(c, 'rgba(0,0,0,0.45)', Math.max(1, s * 0.35)); for (sd = -1; sd <= 1; sd += 2) sline(c, sd * 8.2 * s, -22.4 * s, sd * 8.8 * s, -17.6 * s);
      /* the body: the front shield, then the segmented abdomen */
      c.fillStyle = col; c.beginPath(); c.moveTo(-3.6 * s, -9 * s); c.lineTo(3.6 * s, -9 * s); c.lineTo(4.4 * s, -2.2 * s); c.lineTo(-4.4 * s, -2.2 * s); c.closePath(); c.fill();
      for (i = 0; i < 6; i++) { var w = (4.6 - Math.max(0, i - 3) * 0.9) * s; c.fillRect(-w, (-2 + i * 2) * s, w * 2, 1.8 * s); }
      c.fillStyle = 'rgba(0,0,0,0.25)'; circ(c, -0.8 * s, -7.4 * s, 0.6 * s); circ(c, 0.8 * s, -7.4 * s, 0.6 * s);
    } else if (k === 'harv') {
      c.fillStyle = col; ell(c, 0, 0, 4.6 * s, 3.8 * s);
      c.fillStyle = 'rgba(0,0,0,0.18)'; ell(c, 0, 1.6 * s, 3.4 * s, 1.6 * s);
      c.fillStyle = o.bump || '#8a6a4a'; circ(c, 0, -0.8 * s, 1.4 * s);
      c.fillStyle = o.eye || '#111'; circ(c, -0.55 * s, -0.9 * s, Math.max(0.8, 0.42 * s)); circ(c, 0.55 * s, -0.9 * s, Math.max(0.8, 0.42 * s));
    } else {
      c.fillStyle = col; circ(c, 0, 0, 5 * s);
      c.fillStyle = col; ell(c, 0, -5.4 * s, 1.2 * s, 1 * s);
      if (o.pat) { c.fillStyle = o.pat; for (i = 0; i < 14; i++) { var va = i * 2.4, vr = (i % 4 + 0.6) * 1.1 * s; circ(c, Math.cos(va) * vr, Math.sin(va) * vr, Math.max(0.7, 0.35 * s)); } }
    }
    c.restore();
  }
  /* a harvestman from the side: a little body low down, its long legs
     bent up high above it, like a tent */
  function harvSide(c, x, y, s, col, lc) {
    var i, sd;
    c.save(); c.translate(x, y); c.lineCap = 'round'; c.lineJoin = 'round';
    nib(c, lc, Math.max(1.2, s * 0.32));
    /* each leg: up from the body to a high knee, then straight down and
       out to the ground (knee x, knee y, foot x, all times s) */
    var K = [[7, -14, 14], [10, -17, 22], [5, -12, 8], [9, -15, 18]];
    for (sd = -1; sd <= 1; sd += 2) for (i = 0; i < 4; i++) {
      var r = K[i];
      c.beginPath(); c.moveTo(sd * 1.2 * s, -1 * s); c.lineTo(sd * r[0] * s, r[1] * s); c.lineTo(sd * r[2] * s, 4 * s); c.stroke();
    }
    c.fillStyle = col; ell(c, 0, 0, 4.4 * s, 2.8 * s);
    c.fillStyle = '#8a6a4a'; circ(c, 0.6 * s, -2.4 * s, 1 * s);
    c.restore();
  }
  function lens(c, x, y, r) {
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
  }
  function lensRim(c, x, y, r) {
    nib(c, '#3a3a42', 5); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    nib(c, 'rgba(255,255,255,0.5)', 2); c.beginPath(); c.arc(x, y, r - 5, -2.4, -1.4); c.stroke();
  }
  function sky(c, top, bot) {
    var g = c.createLinearGradient(0, 54, 0, 302);
    g.addColorStop(0, top); g.addColorStop(1, bot);
    c.fillStyle = g; c.fillRect(18, 54, 184, 248);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, j, a;
    if (id === 'waist') {
      rect(c, '#e6ddcc', 18, 54, 184, 248);
      nib(c, 'rgba(150,130,100,0.25)', 2); for (i = 0; i < 6; i++) sline(c, 18, 80 + i * 44, 202, 70 + i * 44);
      arach(c, 110, 172, 5, { k: 'spider', col: '#5a4030', legs: '#4a3424', pat: '#c8a878' });
    } else if (id === 'spin') {
      rect(c, '#24402a', 18, 54, 184, 248);
      nib(c, 'rgba(236,240,248,0.75)', 1.3);
      for (i = 0; i < 12; i++) { a = i / 12 * TAU; sline(c, 110, 170, 110 + Math.cos(a) * 150, 170 + Math.sin(a) * 150); }
      for (j = 1; j < 9; j++) { c.beginPath(); for (i = 0; i <= 12; i++) { a = i / 12 * TAU; var rr = j * 13 + (i % 2) * 2; if (i) c.lineTo(110 + Math.cos(a) * rr, 170 + Math.sin(a) * rr); else c.moveTo(110 + Math.cos(a) * rr, 170 + Math.sin(a) * rr); } c.stroke(); }
      nib(c, '#ffffff', 2); sline(c, 110, 212, 110, 302);
      arach(c, 110, 166, 3.2, { k: 'spider', col: '#c8962a', legs: '#7a5418', pat: '#f6e8b8' });
    } else if (id === 'balloon') {
      sky(c, '#8cc8f0', '#dff0fa');
      c.fillStyle = '#5a9a48'; for (i = 0; i < 7; i++) { c.beginPath(); c.moveTo(18 + i * 30, 302); c.quadraticCurveTo(26 + i * 30, 270, 30 + i * 30 + (i % 2) * 6, 250); c.lineTo(36 + i * 30, 302); c.closePath(); c.fill(); }
      c.fillStyle = '#3a7a2a'; c.beginPath(); c.moveTo(104, 302); c.quadraticCurveTo(100, 240, 80, 170); c.quadraticCurveTo(108, 236, 116, 302); c.closePath(); c.fill();
      nib(c, 'rgba(255,255,255,0.95)', 1.2);
      for (i = 0; i < 5; i++) { c.beginPath(); c.moveTo(80, 164); c.quadraticCurveTo(110 + i * 8, 120 - i * 6, 150 + i * 12, 60 + i * 6); c.stroke(); }
      c.save(); c.translate(80, 168); c.rotate(Math.PI); arach(c, 0, 0, 1.3, { k: 'spider', col: '#6a4a2a', legs: '#4a3420' }); c.restore();
    } else if (id === 'claws') {
      rect(c, '#e8c88a', 18, 54, 184, 248);
      nib(c, 'rgba(170,130,70,0.45)', 2.5); for (i = 0; i < 7; i++) { c.beginPath(); c.moveTo(18, 70 + i * 38); c.bezierCurveTo(70, 58 + i * 38, 130, 84 + i * 38, 202, 68 + i * 38); c.stroke(); }
      arach(c, 110, 176, 3.1, { k: 'scorp', col: '#a8742e', legs: '#8a5a20' });
    } else if (id === 'tail') {
      rect(c, '#9a948a', 18, 54, 184, 248);
      c.fillStyle = '#87817a'; ell(c, 60, 100, 50, 30); ell(c, 170, 260, 60, 34); c.fillStyle = '#aaa49a'; ell(c, 150, 90, 40, 20);
      arach(c, 104, 172, 3, { k: 'scorp', col: '#3a2a20', legs: '#2a1e16' });
    } else if (id === 'glow') {
      rect(c, '#080a16', 18, 54, 184, 248);
      var bg = c.createLinearGradient(20, 56, 130, 220); bg.addColorStop(0, 'rgba(150,90,255,0.55)'); bg.addColorStop(1, 'rgba(150,90,255,0.1)');
      c.fillStyle = bg; c.beginPath(); c.moveTo(26, 62); c.lineTo(46, 58); c.lineTo(200, 230); c.lineTo(110, 300); c.closePath(); c.fill();
      c.fillStyle = '#3a3a48'; c.save(); c.translate(36, 64); c.rotate(0.8); c.fillRect(-8, -26, 16, 30); c.restore();
      c.save(); c.shadowColor = '#7cffd8'; c.shadowBlur = 16;
      arach(c, 120, 186, 2.7, { k: 'scorp', col: '#5af0c8', legs: '#3ad8b0' });
      c.restore();
    } else if (id === 'eyes') {
      rect(c, '#5a8a3a', 18, 54, 184, 248);
      c.fillStyle = '#4a7a2e'; for (i = 0; i < 5; i++) ell(c, 30 + i * 44, 60 + (i % 2) * 220, 40, 26);
      arach(c, 110, 180, 9, { k: 'harv', col: '#a8805a', legs: '#6a4a2e', bump: '#c89a6a' });
    } else if (id === 'novenom') {
      rect(c, '#b8664a', 18, 54, 184, 248);
      nib(c, '#e8dcc8', 3);
      for (j = 0; j < 9; j++) { sline(c, 18, 54 + j * 28, 202, 54 + j * 28); for (i = 0; i < 5; i++) { var bx = 18 + i * 48 + (j % 2) * 24; sline(c, bx, 54 + j * 28, bx, 82 + j * 28); } }
      arach(c, 110, 178, 2.9, { k: 'harv', col: '#7a5a3a', legs: '#3a2a1a', bump: '#9a7a5a' });
    } else if (id === 'legs') {
      sky(c, '#c8e0ec', '#eef6fa');
      rect(c, '#6a9a4a', 18, 252, 184, 50);
      c.fillStyle = '#5a8a3a'; for (i = 0; i < 8; i++) { c.beginPath(); c.moveTo(18 + i * 24, 254); c.lineTo(24 + i * 24, 236); c.lineTo(30 + i * 24, 254); c.closePath(); c.fill(); }
      harvSide(c, 110, 236, 4, '#7a5a3a', '#3a2a1a');
    } else if (id === 'young') {
      rect(c, '#6a5038', 18, 54, 184, 248);
      c.fillStyle = '#7a6046'; for (i = 0; i < 30; i++) circ(c, 22 + (i * 37) % 180, 60 + (i * 53) % 240, 3 + i % 4);
      lens(c, 110, 172, 76); rect(c, '#e8dcc0', 18, 54, 184, 248);
      arach(c, 110, 176, 6.4, { k: 'mite', col: '#e8642a', legs: '#a8401a', six: true }); c.restore();
      lensRim(c, 110, 172, 76);
    } else if (id === 'velvet') {
      rect(c, '#6a4a32', 18, 54, 184, 248);
      nib(c, '#4a3220', 5); for (i = 0; i < 6; i++) { c.beginPath(); c.moveTo(30 + i * 34, 54); c.bezierCurveTo(20 + i * 34, 140, 44 + i * 34, 200, 28 + i * 34, 302); c.stroke(); }
      c.fillStyle = '#d82a2a'; circ(c, 64, 270, 3);
      nib(c, 'rgba(255,255,255,0.6)', 1.5); sline(c, 68, 266, 92, 222);
      lens(c, 124, 150, 70); rect(c, '#7a5a40', 18, 54, 184, 248); nib(c, '#5a3e28', 8); c.beginPath(); c.moveTo(90, 54); c.bezierCurveTo(80, 140, 104, 180, 92, 260); c.stroke();
      arach(c, 128, 154, 6, { k: 'mite', col: '#d82a2a', legs: '#a81a1a', pat: 'rgba(255,170,160,0.55)' }); c.restore();
      lensRim(c, 124, 150, 70);
    } else if (id === 'soil') {
      rect(c, '#9ad0f0', 18, 54, 184, 40);
      rect(c, '#4a7a2a', 18, 90, 184, 10);
      rect(c, '#5a3e28', 18, 100, 184, 202);
      c.fillStyle = '#6e5038'; for (i = 0; i < 40; i++) circ(c, 22 + (i * 41) % 180, 106 + (i * 29) % 190, 2 + i % 3);
      lens(c, 110, 200, 72); rect(c, '#8a6a4a', 18, 54, 184, 248);
      c.fillStyle = '#9a7a5a'; for (i = 0; i < 12; i++) ell(c, 50 + (i * 23) % 120, 140 + (i * 31) % 120, 12, 8);
      arach(c, 90, 186, 3.2, { k: 'mite', col: '#f0e0c0', legs: '#c8a878' });
      c.save(); c.translate(140, 226); c.rotate(0.9); arach(c, 0, 0, 2.6, { k: 'mite', col: '#e8d0a8', legs: '#b89868' }); c.restore();
      c.restore();
      lensRim(c, 110, 200, 72);
    }
    c.restore();
  }

  /* ---------- the board on the right: an arachnid from above ---------- */
  var BG = '#1e1a22';
  var IX = { spider: 238, scorp: 284, harv: 330, mite: 376 }, IY = 86;
  var SX = 218, SY = 136, SW = 180, SH = 136, MX = 308, MY = 202;
  var LOOK = {
    spider: { k: 'spider', col: '#8a6a4a', legs: '#d8d0c0', pat: '#e8d0a0' },
    scorp: { k: 'scorp', col: '#b8843a', legs: '#d8d0c0' },
    harv: { k: 'harv', col: '#9a7a5a', legs: '#d8d0c0', bump: '#c8a07a' },
    mite: { k: 'mite', col: '#d8342a', legs: '#d8d0c0', pat: 'rgba(255,190,180,0.5)' }
  };
  var SIZE = { spider: 3.3, scorp: 2.3, harv: 2.5, mite: 4.6 }, AT = { spider: 0, scorp: -4, harv: 4, mite: 4 };
  function sign(c, k, x, y) {
    c.fillStyle = '#0e0c12'; circ(c, x, y, 15);
    var o = {}, L = LOOK[k];
    for (var p in L) o[p] = L[p];
    o.legs = '#c8c0b0';
    arach(c, x, y + (k === 'scorp' ? -2 : k === 'spider' ? 1 : 0), { spider: 0.62, scorp: 0.44, harv: 0.5, mite: 1.3 }[k], o);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-arachnids', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#2a2430'; e2.fillRect(SX, SY, SW, SH);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.35, 0, 1)), m = ease(clamp((e - 0.4) / 0.35, 0, 1)), d = clamp((e - 0.6) / 0.25, 0, 1), s = SIZE[k], y = MY + AT[k], sd;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.save(); c.beginPath(); c.rect(SX, SY, SW, SH); c.clip();
    c.globalAlpha = g;
    var o = {}, L = LOOK[k];
    for (var p in L) o[p] = L[p];
    arach(c, MX, y, s, o);
    c.globalAlpha = m;
    nib(c, GOLD, 2.5);
    c.save(); c.translate(MX, y);
    if (k === 'spider') {
      c.beginPath(); c.arc(0, 0.6 * s, 2.6 * s, 0, TAU); c.stroke();
      c.beginPath(); c.arc(0, 14.2 * s, 2 * s, 0, TAU); c.stroke();
    } else if (k === 'scorp') {
      for (sd = -1; sd <= 1; sd += 2) { pincer(c, s, sd); c.stroke(); }
      stingBulb(c, s); c.stroke();
    } else if (k === 'harv') {
      c.beginPath(); c.arc(0, -0.8 * s, 2.3 * s, 0, TAU); c.stroke();
    } else {
      c.beginPath(); c.arc(0, 0, 6.2 * s, 0, TAU); c.stroke();
      /* the size a mite really is: a speck */
      c.fillStyle = GOLD; circ(c, 54, -34, 1.6);
      c.setLineDash([3, 4]); sline(c, 4.4 * s, -4.4 * s, 50, -31); c.setLineDash([]);
    }
    c.restore();
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { spider: 'two parts and a waist', scorp: 'pincers and a sting', harv: 'one body, two eyes', mite: 'tiny, often in soil' };

  /* the key at the side: the four signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Arachnids = GG.dr.kit('arachnids', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'arachnids', pre: 'ah', per: PER_DAY, order: order, qs: QS, facts: GG.ARACHNID_FACTS, next: 'nextCard',
    intro: 'Spiders, scorpions, harvestmen and mites are all arachnids, with eight legs when grown up. A spider has two body parts joined by a slim waist, a scorpion has pincers and a sting on its tail, a harvestman has one body with two eyes on a bump, and most mites are tiny.',
    q: 'Which kind of arachnid is it?',
    run: 'Watch the arachnid\u2026', more: 'And a question about arachnids:',
    at: 'the arachnid board'
  });
  GG.tableBase(SET, { label: ['ARACHNIDS', 'arachnid board'], prompt: ['Tap to sort spiders, scorpions and more', 'Tap to look at today\u2019s arachnid cards'], spot: [220, -1180, 300, 13, true, 2], key: 'arachnids', pre: 'ah', hint: 'Near here there is an arachnid board. Is each card about a spider, a scorpion, a harvestman or a mite?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a spider on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1e1a22'; c.fillRect(-18, -46, 36, 30);
      arach(c, 0, -32, 0.62, { k: 'spider', col: '#c8962a', legs: '#c8c0b0' });
    }], draw: ['ah-stage', GG.dr.scene(SET, 'screen-arachnids', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
