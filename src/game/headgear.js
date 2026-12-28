/* Guin's Garden - v1.373: Antler, horn, ossicone or pronghorn?

   A headgear board: on the left of the card, a picture about one of four
   kinds of headgear that animals grow: antlers (all bone, grown under soft
   velvet and shed every year, on deer and their relatives), horns (a core
   of bone in a keratin sheath, never shed, on cows, goats and their
   relatives), ossicones (cartilage that hardens into bone, covered in
   skin and fur, on giraffes and okapis) or the pronghorn's (a bony core in
   a keratin cover that branches and is shed every year); on the right,
   four little windows, where the card's one lights up in gold and comes
   to life. Each day three cards come up, one at a time, out of twelve,
   and she says which it is. The animal boards have animal colours,
   babies, sounds and builders, but nothing on what grows on their heads.
   Checked (December 2026):
   - American Museum of Natural History, "Horns and Antlers: What's the
     Difference?" (2016): antlers are bone, covered with velvet, shed
     every year, on deer and their relatives, only on males but for
     reindeer, where both have them; horns are a bone core in keratin,
     like fingernails, kept for good, on cows and their relatives, often on
     males and females alike; ossicones begin as cartilage, harden into
     bone fused to the skull, and are covered in skin and fur; the
     pronghorn's headgear, found on just one animal today, has a bony core
     in a keratin sheath that branches like an antler and is shed every
     year.
   - US National Park Service, "Horns vs. Antlers": antlers are made
     entirely of bone and most species grow a new set every year; velvet
     covers them as they grow and is shed once they are fully grown; elk
     antlers can grow about 1 inch a day; horns never shed and keep
     growing through an animal's life; the pronghorn sheds and regrows its
     horn sheath each year.
   - Giraffe Conservation Foundation, "Do all giraffe have horns?": every
     giraffe is born with ossicones, male and female, lying flat at first,
     and they pop upright over the first week; ossicones are shared only
     with the okapi.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.headgear = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(46,42,34,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9045;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ant', name: 'Antler', short: 'Antler', secret: 'All bone, shed yearly' },
    { id: 'hor', name: 'Horn', short: 'Horn', secret: 'Kept for life' },
    { id: 'oss', name: 'Ossicone', short: 'Ossicone', secret: 'Skin and fur on top' },
    { id: 'pro', name: 'Pronghorn', short: 'Pronghorn', secret: 'Sheds its cover' }
  ];
  var CARDS = [
    { id: 'inchaday', k: 'ant', name: 'An inch a day', ask: 'On an elk, these can grow about an inch, or 2.5 cm, in a single day.',
      says: 'Antler! An elk grows a new pair every year.' },
    { id: 'velvet', k: 'ant', name: 'Soft velvet', ask: 'While they grow, they are covered in soft, fuzzy skin called velvet, which comes off once they are fully grown.',
      says: 'Antler! Under the velvet is hard bone.' },
    { id: 'reindeer', k: 'ant', name: 'Reindeer too', ask: 'In nearly every kind of deer only the males grow these, but in reindeer the females do too.',
      says: 'Antler! Female reindeer have antlers as well.' },
    { id: 'nails', k: 'hor', name: 'Like fingernails', ask: 'A core of bone, covered in keratin, the same stuff as your fingernails, and it stays on for good.',
      says: 'Horn! The bone inside grows out of the skull.' },
    { id: 'cattle', k: 'hor', name: 'Cows and goats', ask: 'Cows, goats and their relatives have these, and often the females as well as the males.',
      says: 'Horn! Bison and bighorn sheep have them too.' },
    { id: 'lifelong', k: 'hor', name: 'Growing for life', ask: 'They are never shed, and they keep growing all through the animal\u2019s life.',
      says: 'Horn! A horn is there for good.' },
    { id: 'flat', k: 'oss', name: 'Born lying flat', ask: 'Every giraffe is born with these, lying flat at first, and they pop upright in its first week.',
      says: 'Ossicone! Male and female giraffes both have them.' },
    { id: 'okapi', k: 'oss', name: 'Only two animals', ask: 'Only giraffes and okapis have these, and no other animal on Earth.',
      says: 'Ossicone! The okapi is the giraffe\u2019s closest relative.' },
    { id: 'cartilage', k: 'oss', name: 'Cartilage to bone', ask: 'They start out as soft cartilage, then slowly harden into bone joined to the skull.',
      says: 'Ossicone! Most are covered in skin and fur.' },
    { id: 'onekind', k: 'pro', name: 'One of a kind', ask: 'Only one animal alive today grows this kind of headgear.',
      says: 'Pronghorn! It is named after its headgear.' },
    { id: 'newcover', k: 'pro', name: 'A new cover', ask: 'Each year its keratin cover comes off, and a new one grows over the bone beneath.',
      says: 'Pronghorn! Its bony core stays on.' },
    { id: 'forked', k: 'pro', name: 'A branching cover', ask: 'It has a bony core in a keratin cover, and the cover branches.',
      says: 'Pronghorn! It is the only one of its kind.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'made', q: 'What are antlers made of?',
      opts: ['Bone', 'Keratin', 'Wood'], right: 0,
      why: 'Antlers are made of bone.' },
    { id: 'velvetq', q: 'What is the soft skin on growing antlers called?',
      opts: ['Velvet', 'Leather', 'Wool'], right: 0,
      why: 'It is called velvet, and it comes off once they are fully grown.' },
    { id: 'keratin', q: 'What covers the bone core of a horn?',
      opts: ['Keratin, as in fingernails', 'Velvet', 'Feathers'], right: 0,
      why: 'Keratin covers it, the same stuff as your fingernails.' },
    { id: 'shedh', q: 'How often do cows and goats shed their horns?',
      opts: ['Never', 'Every year', 'Every month'], right: 0,
      why: 'Horns are never shed.' },
    { id: 'okapiq', q: 'Which animal has ossicones, like the giraffe?',
      opts: ['The okapi', 'The zebra', 'The camel'], right: 0,
      why: 'Only giraffes and okapis have ossicones.' },
    { id: 'born', q: 'When do giraffes get their ossicones?',
      opts: ['They are born with them', 'When they are ten', 'Never'], right: 0,
      why: 'Every giraffe is born with them, lying flat at first.' },
    { id: 'sheath', q: 'What does a pronghorn shed every year?',
      opts: ['The keratin cover on its horns', 'Its tail', 'Its ears'], right: 0,
      why: 'It sheds the keratin cover and grows a new one.' },
    { id: 'reindeerq', q: 'In which deer do the females grow antlers too?',
      opts: ['Reindeer', 'Elk', 'Moose'], right: 0,
      why: 'Reindeer females grow antlers as well as the males.' }
  ];
  GG.HEADGEAR_FACTS = [
    'Antlers grow on deer and their relatives, and they are made entirely of bone.',
    'Most kinds of deer shed their antlers and grow a new set every year.',
    'Growing antlers are covered in soft, fuzzy skin called velvet, which comes off once they are fully grown.',
    'Elk antlers can grow about an inch, or 2.5 cm, a day.',
    'Nearly always only males grow antlers, but female reindeer grow them too.',
    'A horn has a core of bone covered in keratin, the same stuff as your fingernails.',
    'Horns are never shed, and they keep growing all through an animal\u2019s life.',
    'Cows, goats and their relatives have horns, often on males and females alike.',
    'Ossicones grow only on giraffes and okapis.',
    'Every giraffe is born with ossicones, lying flat at first, and they pop upright in its first week.',
    'Ossicones start as soft cartilage and harden into bone joined to the skull, and most are covered in skin and fur.',
    'The pronghorn is the only animal alive today with its kind of headgear: a bony core in a keratin cover that branches.',
    'The pronghorn sheds the keratin cover on its horns every year and grows a new one.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e2a22';
  var BONE = '#ece2c8', VELVET = '#8a6440', KERATIN = '#3a3028';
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
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  function line(c, col, w, pts) { nib(c, col, w); c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.stroke(); }
  /* one antler, from its base at bx,by, going out to the side dir (-1 or
     1), sz of its full size */
  function antler(c, bx, by, dir, s, sz, col) {
    var k = s * sz, w = Math.max(1.2, 4.4 * s * (0.5 + 0.5 * sz));
    var p1 = [bx + dir * 10 * k, by - 14 * k], p2 = [bx + dir * 20 * k, by - 30 * k], p3 = [bx + dir * 22 * k, by - 46 * k], p4 = [bx + dir * 16 * k, by - 60 * k];
    line(c, col, w, [bx, by, p1[0], p1[1], p2[0], p2[1], p3[0], p3[1], p4[0], p4[1]]);
    line(c, col, w * 0.8, [p1[0], p1[1], p1[0] - dir * 2 * k, p1[1] - 14 * k]);
    line(c, col, w * 0.8, [p2[0], p2[1], p2[0] - dir * 6 * k, p2[1] - 14 * k]);
    line(c, col, w * 0.8, [p3[0], p3[1], p3[0] + dir * 9 * k, p3[1] - 10 * k]);
  }
  /* a deer's head from the front; ant: { sz, col } or null */
  function deerHead(c, x, y, s, col, ant) {
    c.fillStyle = col; c.fillRect(x - 11 * s, y + 14 * s, 22 * s, 40 * s);
    ell(c, x - 19 * s, y - 15 * s, 10 * s, 5 * s, 0.5); ell(c, x + 19 * s, y - 15 * s, 10 * s, 5 * s, -0.5);
    if (ant) { antler(c, x - 7 * s, y - 20 * s, -1, s, ant.sz, ant.col); antler(c, x + 7 * s, y - 20 * s, 1, s, ant.sz, ant.col); }
    c.fillStyle = col; ell(c, x, y, 15 * s, 23 * s);
    c.fillStyle = '#d8b890'; ell(c, x, y + 15 * s, 10 * s, 9 * s);
    c.fillStyle = '#2a201a'; ell(c, x, y + 20 * s, 5.4 * s, 3.6 * s);
    circ(c, x - 7.5 * s, y - 5 * s, 2.4 * s); circ(c, x + 7.5 * s, y - 5 * s, 2.4 * s);
  }
  /* a head with horns from the front: cow, goat or ram */
  function hornHead(c, x, y, s, kind) {
    var col = kind === 'cow' ? '#f4f0e8' : kind === 'goat' ? '#ece4d4' : '#c8a878';
    c.fillStyle = col; c.fillRect(x - 12 * s, y + 14 * s, 24 * s, 40 * s);
    if (kind === 'cow') {
      nib(c, BONE, 6 * s); c.beginPath(); c.moveTo(x - 12 * s, y - 16 * s); c.quadraticCurveTo(x - 34 * s, y - 18 * s, x - 34 * s, y - 38 * s); c.stroke();
      c.beginPath(); c.moveTo(x + 12 * s, y - 16 * s); c.quadraticCurveTo(x + 34 * s, y - 18 * s, x + 34 * s, y - 38 * s); c.stroke();
      c.fillStyle = col; ell(c, x - 21 * s, y - 8 * s, 9 * s, 4.6 * s, 0.3); ell(c, x + 21 * s, y - 8 * s, 9 * s, 4.6 * s, -0.3);
      ell(c, x, y, 17 * s, 22 * s);
      c.fillStyle = '#2a2622'; ell(c, x - 6 * s, y - 10 * s, 7 * s, 6 * s, 0.4);
      c.fillStyle = '#f0b8b0'; ell(c, x, y + 17 * s, 12 * s, 8 * s);
      c.fillStyle = '#8a4a4a'; circ(c, x - 4.5 * s, y + 17 * s, 1.8 * s); circ(c, x + 4.5 * s, y + 17 * s, 1.8 * s);
    } else if (kind === 'goat') {
      nib(c, '#9a8a6a', 5 * s); c.beginPath(); c.moveTo(x - 6 * s, y - 18 * s); c.quadraticCurveTo(x - 10 * s, y - 44 * s, x - 22 * s, y - 50 * s); c.stroke();
      c.beginPath(); c.moveTo(x + 6 * s, y - 18 * s); c.quadraticCurveTo(x + 10 * s, y - 44 * s, x + 22 * s, y - 50 * s); c.stroke();
      c.fillStyle = col; ell(c, x - 18 * s, y - 8 * s, 9 * s, 4 * s, 0.4); ell(c, x + 18 * s, y - 8 * s, 9 * s, 4 * s, -0.4);
      ell(c, x, y, 13 * s, 22 * s);
      c.fillStyle = '#d8ccb4'; ell(c, x, y + 30 * s, 4 * s, 8 * s);
      c.fillStyle = '#c8a890'; ell(c, x, y + 16 * s, 8 * s, 6 * s);
    } else {
      /* a ram, with big curling horns */
      /* each horn a thick coil at the side of the head, with ridges
         across it, and the head in front */
      [-1, 1].forEach(function (d) {
        var cx = x + d * 20 * s, cy = y - 4 * s, r = 15 * s, i, a;
        c.fillStyle = '#b8a070'; circ(c, cx, cy, r);
        nib(c, '#9a8458', 3 * s); c.beginPath(); c.arc(cx + d * 1.5 * s, cy + 1 * s, r * 0.5, 0, TAU); c.stroke();
        c.fillStyle = '#9a8458'; circ(c, cx + d * 2 * s, cy + 1.5 * s, r * 0.18);
        nib(c, '#8a7450', 1.2 * s);
        for (i = 0; i < 10; i++) { a = i / 10 * TAU; sline(c, cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66, cx + Math.cos(a) * r * 0.96, cy + Math.sin(a) * r * 0.96); }
      });
      c.fillStyle = col; ell(c, x, y, 14 * s, 22 * s);
      c.fillStyle = '#e8dcc8'; ell(c, x, y + 15 * s, 9 * s, 8 * s);
    }
    c.fillStyle = '#2a201a'; circ(c, x - 7 * s, y - 4 * s, 2.3 * s); circ(c, x + 7 * s, y - 4 * s, 2.3 * s);
  }
  /* a giraffe's (or an okapi's) head from the side, facing right; up is
     how far its ossicones stand up (0 lying flat, 1 upright) */
  function giraffeHead(c, x, y, s, up, okapi) {
    var col = okapi ? '#5a3a2a' : '#e8b860', i;
    c.fillStyle = col; c.beginPath(); c.moveTo(x - 20 * s, y); c.lineTo(x - 6 * s, y + 8 * s); c.lineTo(x - 20 * s, y + 80 * s); c.lineTo(x - 44 * s, y + 80 * s); c.closePath(); c.fill();
    var a = (-Math.PI + 0.35) + (Math.PI / 2 - 0.2) * clamp(up, 0, 1), L = (okapi ? 10 : 16) * s;
    [[-7, -12], [-1, -13]].forEach(function (b) {
      var bx = x + b[0] * s, by = y + b[1] * s;
      line(c, okapi ? '#4a2e22' : '#d8a850', 5 * s, [bx, by, bx + Math.cos(a) * L, by + Math.sin(a) * L]);
      c.fillStyle = okapi ? '#e8dcc0' : '#3a2a1a'; circ(c, bx + Math.cos(a) * L, by + Math.sin(a) * L, (okapi ? 2.4 : 3.6) * s);
    });
    c.fillStyle = col; ell(c, x - 15 * s, y - 9 * s, 9 * s, 4 * s, -0.5);
    ell(c, x, y, 20 * s, 13 * s);
    c.fillStyle = okapi ? '#e8dcc8' : '#f0c878'; ell(c, x + 20 * s, y + 7 * s, 13 * s, 9 * s, 0.2);
    if (!okapi) { c.fillStyle = '#a86a30'; for (i = 0; i < 5; i++) rr(c, x - 38 * s + (i % 2) * 8 * s, y + 18 * s + i * 12 * s, 9 * s, 8 * s, 2 * s); circ(c, x - 6 * s, y + 4 * s, 3 * s); }
    else { c.fillStyle = '#f4eee0'; for (i = 0; i < 3; i++) c.fillRect(x - 40 * s + i * 4 * s, y + 62 * s, 22 * s, 2.2 * s); }
    c.fillStyle = '#2a201a'; circ(c, x + 3 * s, y - 3 * s, 2.3 * s); circ(c, x + 29 * s, y + 6 * s, 1.4 * s);
  }
  /* the pronghorn's headgear at bx,by: the pale core, and the black cover
     over it, lifted by lift and grown to size (0 to 1) */
  function proHorn(c, bx, by, s, lift, size, alpha) {
    line(c, BONE, 3.4 * s, [bx, by, bx + 1 * s, by - 20 * s]);
    if (size <= 0 || alpha <= 0) return;
    var y0 = by - lift * 16 * s, k = s * size;
    c.globalAlpha *= alpha;
    line(c, KERATIN, 5.4 * k, [bx, y0, bx + 1 * k, y0 - 18 * k, bx + 1 * k, y0 - 30 * k, bx - 7 * k, y0 - 36 * k]);
    line(c, KERATIN, 4 * k, [bx + 1 * k, y0 - 15 * k, bx + 8 * k, y0 - 20 * k]);
    c.globalAlpha /= alpha;
  }
  function pronghornHead(c, x, y, s, lift, size, alpha) {
    c.fillStyle = '#c8945a'; c.beginPath(); c.moveTo(x - 20 * s, y); c.lineTo(x - 6 * s, y + 8 * s); c.lineTo(x - 18 * s, y + 70 * s); c.lineTo(x - 42 * s, y + 70 * s); c.closePath(); c.fill();
    c.fillStyle = '#f6f0e4'; c.fillRect(x - 34 * s, y + 26 * s, 20 * s, 7 * s); c.fillRect(x - 36 * s, y + 42 * s, 20 * s, 7 * s);
    proHorn(c, x - 4 * s, y - 10 * s, s, lift, size, alpha);
    c.fillStyle = '#c8945a'; ell(c, x - 14 * s, y - 8 * s, 8 * s, 3.6 * s, -0.5);
    ell(c, x, y, 19 * s, 12 * s);
    c.fillStyle = '#f6f0e4'; ell(c, x + 4 * s, y + 8 * s, 10 * s, 5 * s, 0.2);
    c.fillStyle = '#3a2a1a'; ell(c, x + 20 * s, y + 4 * s, 9 * s, 7 * s, 0.2);
    c.fillStyle = '#1a1410'; circ(c, x + 2 * s, y - 3 * s, 2.3 * s);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, '#e4f0f6', '#eef4e4');
    c.fillStyle = '#b8d898'; c.fillRect(18, 236, 184, 70);
    if (id === 'inchaday') {
      deerHead(c, 96, 190, 1.4, '#8a5a30', { sz: 1, col: BONE });
      /* a little ruler beside one antler */
      c.fillStyle = '#ffd84a'; c.fillRect(170, 80, 16, 110);
      nib(c, INK, 1.2); for (i = 0; i <= 10; i++) sline(c, 170, 84 + i * 10.6, 170 + (i % 5 ? 5 : 10), 84 + i * 10.6);
      tag(c, 'an inch a day', 110, 282);
    } else if (id === 'velvet') {
      deerHead(c, 110, 196, 1.3, '#a8743c', { sz: 0.9, col: VELVET });
      c.fillStyle = 'rgba(255,240,220,0.5)';
      for (i = 0; i < 40; i++) circ(c, 64 + (i * 37) % 92, 82 + (i * 23) % 70, 1.4);
      tag(c, 'soft and fuzzy', 110, 282);
    } else if (id === 'reindeer') {
      deerHead(c, 66, 200, 0.95, '#9a8a70', { sz: 0.9, col: BONE });
      deerHead(c, 152, 206, 0.8, '#a89a80', { sz: 0.75, col: BONE });
      tag(c, 'both grow them', 110, 282);
    } else if (id === 'nails') {
      /* a horn opened up, to show its bone core inside the keratin, and a
         fingertip with its nail */
      c.fillStyle = '#9a8a6a'; c.beginPath(); c.moveTo(40, 230); c.quadraticCurveTo(52, 120, 120, 80); c.quadraticCurveTo(84, 140, 96, 230); c.closePath(); c.fill();
      c.fillStyle = BONE; c.beginPath(); c.moveTo(54, 230); c.quadraticCurveTo(64, 150, 104, 104); c.quadraticCurveTo(80, 150, 84, 230); c.closePath(); c.fill();
      c.fillStyle = '#e8b898'; rr(c, 132, 140, 40, 90, 18);
      c.fillStyle = '#f8e4e0'; rr(c, 140, 146, 24, 30, 10);
      tag(c, 'a bone core', 110, 282);
    } else if (id === 'cattle') {
      hornHead(c, 66, 186, 1.05, 'cow');
      hornHead(c, 156, 196, 0.9, 'goat');
      tag(c, 'cows and goats', 110, 282);
    } else if (id === 'lifelong') {
      hornHead(c, 110, 178, 1.6, 'ram');
      tag(c, 'still growing', 110, 282);
    } else if (id === 'flat') {
      giraffeHead(c, 118, 150, 1.5, 0, false);
      tag(c, 'a newborn giraffe', 110, 282);
    } else if (id === 'okapi') {
      giraffeHead(c, 76, 124, 0.95, 1, false);
      giraffeHead(c, 150, 170, 0.85, 1, true);
      tag(c, 'giraffe and okapi', 110, 282);
    } else if (id === 'cartilage') {
      /* two ossicones on the skull: one still soft, one hard bone with fur
         over it */
      c.fillStyle = '#e8b860'; rr(c, 30, 196, 160, 44, 12);
      c.fillStyle = '#a86a30'; rr(c, 44, 208, 22, 16, 5); rr(c, 96, 214, 26, 14, 5); rr(c, 156, 206, 20, 18, 5);
      /* soft cartilage, a small pale nub */
      c.fillStyle = '#b8c8d8'; rr(c, 54, 160, 30, 44, 14);
      /* grown bone, covered in skin and fur, with its dark tuft */
      c.fillStyle = '#e8b860'; rr(c, 132, 112, 32, 92, 15);
      c.fillStyle = '#a86a30'; rr(c, 138, 150, 12, 12, 4); rr(c, 146, 176, 12, 10, 4);
      c.fillStyle = '#3a2a1a'; for (i = 0; i < 7; i++) circ(c, 136 + (i % 4) * 8, 110 - Math.floor(i / 4) * 7 - (i % 2) * 2, 6);
      tag(c, 'soft, then hard', 110, 282);
    } else if (id === 'onekind') {
      c.fillStyle = '#d8c880'; c.fillRect(18, 220, 184, 86);
      pronghornHead(c, 128, 136, 1.4, 0, 1, 1);
      tag(c, 'just one animal', 110, 282);
    } else if (id === 'newcover') {
      /* the old cover lying on the grass, and the bare core still on the
         head, where a new cover will grow */
      c.fillStyle = '#c8945a'; rr(c, 124, 208, 70, 30, 10);
      proHorn(c, 160, 210, 4, 0, 0, 0);
      c.save(); c.translate(34, 246); c.rotate(1.45); proHorn(c, 0, 0, 2.4, 0, 1, 1); c.restore();
      tag(c, 'a new one grows', 110, 282);
    } else if (id === 'forked') {
      c.fillStyle = '#c8945a'; rr(c, 40, 220, 140, 30, 10);
      proHorn(c, 112, 222, 3.8, 0, 1, 1);
      tag(c, 'it branches', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2e2a22';
  var IX = { ant: 238, hor: 284, oss: 330, pro: 376 }, IY = 86;
  var WX = { ant: 222, hor: 310, oss: 222, pro: 310 }, WY = { ant: 140, hor: 140, oss: 206, pro: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function phase(t) { return (((t % 3) + 3) % 3) / 3; }
  /* the antlers: how big (0 to 1), whether still in velvet, and how far
     they have fallen after being shed */
  function antlerAt(t) {
    var p = phase(t);
    return { sz: clamp(p / 0.5, 0.15, 1), velvet: p < 0.55, fall: clamp((p - 0.8) / 0.2, 0, 1) };
  }
  /* the newborn giraffe's ossicones: how far they stand up */
  function upright(t) { return ease(clamp(phase(t) / 0.6, 0, 1)); }
  /* the pronghorn's cover: how far it has lifted off, and how big the new
     one has grown */
  function cover(t) {
    var p = phase(t);
    if (p < 0.5) return { lift: clamp((p - 0.15) / 0.35, 0, 1), size: 1, alpha: 1 - clamp((p - 0.3) / 0.2, 0, 1) };
    return { lift: 0, size: clamp((p - 0.55) / 0.4, 0, 1), alpha: 1 };
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    backdrop(c, x, y, WW, WH, '#e4f0f6', '#eef4e4');
    var p = lit ? phase(t) : 0, i;
    if (k === 'ant') {
      var A = lit ? antlerAt(t) : { sz: 1, velvet: false, fall: 0 };
      deerHead(c, x + 42, y + 48, 0.52, '#a8743c', A.fall > 0 ? null : { sz: A.sz, col: A.velvet ? VELVET : BONE });
      if (A.fall > 0) {
        var ga = c.globalAlpha; c.globalAlpha = ga * (1 - A.fall * 0.5);
        antler(c, x + 38, y + 37 + A.fall * 30, -1, 0.52, 1, BONE); antler(c, x + 46, y + 37 + A.fall * 30, 1, 0.52, 1, BONE);
        c.globalAlpha = ga;
      }
    } else if (k === 'hor') {
      /* summer, then winter snow, and the horns stay on */
      var snow = lit && p >= 0.5;
      if (snow) { c.fillStyle = '#f4f8fc'; c.fillRect(x, y + WH - 12, WW, 12); }
      hornHead(c, x + 42, y + 38, 0.62, 'goat');
      if (snow) { c.fillStyle = '#ffffff'; for (i = 0; i < 14; i++) circ(c, x + (i * 29) % WW, y + ((i * 17 + p * 60) % WH), 1.4); }
      else if (lit) { c.fillStyle = '#ffd84a'; circ(c, x + 72, y + 12, 6); }
    } else if (k === 'oss') {
      giraffeHead(c, x + 46, y + 26, 0.62, lit ? upright(t) : 1, false);
    } else {
      var C2 = lit ? cover(t) : { lift: 0, size: 1, alpha: 1 };
      pronghornHead(c, x + 46, y + 34, 0.58, C2.lift, C2.size, C2.alpha);
    }
    c.restore();
  }
  var SAY = { ant: 'a new set every year', hor: 'kept all year round', oss: 'standing up after birth', pro: 'a new cover each year' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-headgear', BG, 0.6, function (e2) {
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
    c.globalAlpha = g;
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f6f4ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }

  /* the key at the side: a little drawing of each kind */
  function sign(c, k, x, y) {
    c.fillStyle = '#eef4e4'; circ(c, x, y, 15);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'ant') { line(c, '#8a6440', 2.4, [x - 2, y + 9, x, y, x + 4, y - 5, x + 3, y - 10]); line(c, '#8a6440', 2, [x, y, x - 6, y - 5]); line(c, '#8a6440', 2, [x + 4, y - 5, x + 9, y - 8]); }
    else if (k === 'hor') { nib(c, '#8a7450', 3.4); c.beginPath(); c.moveTo(x - 7, y + 8); c.quadraticCurveTo(x - 4, y - 8, x + 8, y - 8); c.stroke(); }
    else if (k === 'oss') { line(c, '#d8a850', 3.4, [x - 4, y + 8, x - 4, y - 4]); line(c, '#d8a850', 3.4, [x + 4, y + 8, x + 4, y - 4]); c.fillStyle = '#3a2a1a'; circ(c, x - 4, y - 6, 3); circ(c, x + 4, y - 6, 3); }
    else { line(c, KERATIN, 2.8, [x, y + 9, x + 1, y - 2, x + 1, y - 7, x - 5, y - 10]); line(c, KERATIN, 2.4, [x + 1, y, x + 7, y - 3]); }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which headgear is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.HeadGear = GG.dr.kit('headgear', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.phase = phase; SET.antlerAt = antlerAt; SET.upright = upright; SET.cover = cover;
  GG.pickTable(SET, {
    key: 'headgear', pre: 'ub', per: PER_DAY, order: order, qs: QS, facts: GG.HEADGEAR_FACTS, next: 'nextCard',
    intro: 'Here are four kinds of headgear that animals grow.',
    q: 'Which headgear is it?',
    run: 'Off to find out\u2026', more: 'And a question about animal headgear:',
    at: 'the headgear board'
  });
  GG.tableBase(SET, { label: ['HEADGEAR', 'headgear board'], prompt: ['Tap to look at what grows on animals\u2019 heads', 'Tap to look at today\u2019s headgear cards'], spot: [300, -300, -1180, 14, true, 2], key: 'headgear', pre: 'ub', hint: 'Near here there is a headgear board. Is each card about antlers, horns, ossicones or a pronghorn\u2019s headgear?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold antler on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2e2a22'; c.fillRect(-18, -50, 36, 34);
      c.strokeStyle = '#ffd84a'; c.lineWidth = 2.6; c.lineJoin = 'round'; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-4, -20); c.lineTo(-2, -32); c.lineTo(3, -38); c.lineTo(2, -46); c.moveTo(-2, -32); c.lineTo(-10, -38); c.moveTo(3, -38); c.lineTo(10, -42); c.stroke();
    }], draw: ['ub-stage', GG.dr.scene(SET, 'screen-headgear', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
