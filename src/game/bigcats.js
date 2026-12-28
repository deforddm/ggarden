/* Guin's Garden - v1.351: Lion, tiger, cheetah or clouded leopard?

   A wild cats board: on the left of the card, a picture about one of four
   wild cats: the lion (the most social cat, in its pride), the tiger (the
   largest cat, and a fine swimmer), the cheetah (the fastest land mammal)
   or the clouded leopard (a climber of the cloud forests); on the right,
   four windows, one for each, where the card's one lights up in gold and
   comes to life. Each day three cards come up, one at a time, out of
   twelve, and she says which cat it is. The animal boards have bears,
   seals and primates, but no wild cats. Nothing here is about what any of
   them catch: in Guin's garden everybody always gets away. Checked
   (December 2026), all from the Smithsonian's National Zoo:
   - "Do Lions Actually Purr? And Other Questions, Answered": a lion's roar
     can be heard over 5 miles (8 km) away on the open savanna, one measured
     at 114 decibels, nearly as loud as a thunderclap; big cats like lions
     and tigers cannot purr; a pride is usually six to 20 females, one or
     two males and their cubs; lions are the most social species of cats;
     there is still debate about why males grow manes, and some evidence
     that females prefer longer, darker manes.
   - "Just How Big are Tigers? ... And More Tiger Facts": tigers are the
     largest cat species; Amur tigers are the biggest and Sumatran tigers
     the smallest; excellent swimmers; they cannot purr, but they roar,
     bellow, grunt and chuff; cubs live with their mothers until 2 to 3
     years old, and females often choose territories near their mothers.
   - "Why Do Cheetahs Have Spots? And Other Cheetah Facts": the world's
     fastest land mammal, up to 60 to 70 mph; its spots and the ring
     pattern of its tail are unique, like a fingerprint; it cannot roar but
     purrs, barks, growls, hisses and chirps (males chirp when separated
     from or reunited with their coalition); blunt claws, so its paw prints
     look more like a dog's; the tail acts as a rudder for quick turns.
   - Clouded leopard: a brown or yellowish-grey coat with irregular dark
     stripes, spots and blotches; not a type of leopard, whatever its name;
     one of only two cat species that can climb down trees headfirst, with
     special anklebones; short legs and a long tail; it lives in the cloud
     forests of Southeast Asia; it cannot purr.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.bigcats = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(40,30,16,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8385;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'lio', name: 'Lion', short: 'Lion', secret: 'Lives in a pride' },
    { id: 'tig', name: 'Tiger', short: 'Tiger', secret: 'The biggest cat' },
    { id: 'chee', name: 'Cheetah', short: 'Cheetah', secret: 'The fastest runner' },
    { id: 'clo', name: 'Clouded leopard', short: 'Clouded', secret: 'Down trees headfirst' }
  ];
  var CARDS = [
    { id: 'roar', k: 'lio', name: 'Five miles away', ask: 'Its roar can be heard more than 5 miles away on an open savanna.',
      says: 'Lion! One roar was measured at nearly as loud as a thunderclap.' },
    { id: 'pride', k: 'lio', name: 'Six to twenty', ask: 'It lives in a group of six to twenty females, one or two males and their cubs.',
      says: 'Lion! That group is called a pride, and lions are the most social cats of all.' },
    { id: 'mane', k: 'lio', name: 'A thick mane', ask: 'The males grow a thick mane, and scientists still debate why.',
      says: 'Lion! Females may like males with longer, darker manes.' },
    { id: 'size', k: 'tig', name: 'Biggest of all cats', ask: 'No other kind of cat in the world grows as big as this one.',
      says: 'Tiger! The biggest are Amur tigers, and the smallest are Sumatran tigers.' },
    { id: 'swim', k: 'tig', name: 'A good swimmer', ask: 'It is an excellent swimmer.',
      says: 'Tiger! It can roar, bellow, grunt and chuff, but it cannot purr.' },
    { id: 'cubs', k: 'tig', name: 'Two or three years', ask: 'Its cubs stay with their mother until they are two or three years old.',
      says: 'Tiger! Then the females often make their homes near their mothers.' },
    { id: 'speed', k: 'chee', name: '60 to 70 mph', ask: 'It is the fastest land mammal in the world, at up to 60 to 70 miles an hour.',
      says: 'Cheetah! Its long tail helps it steer when it turns quickly.' },
    { id: 'chirp', k: 'chee', name: 'Chirps, not roars', ask: 'It cannot roar, but it can purr, chirp, bark and hiss.',
      says: 'Cheetah! Males chirp when they are apart from their friends, and when they meet again.' },
    { id: 'print', k: 'chee', name: 'Like a fingerprint', ask: 'Its spots and the rings on its tail make a pattern no other one has, like a fingerprint.',
      says: 'Cheetah! Its blunt claws make paw prints that look more like a dog\u2019s.' },
    { id: 'down', k: 'clo', name: 'Headfirst down', ask: 'It is one of only two kinds of cat that can climb down a tree headfirst.',
      says: 'Clouded leopard! Special ankle bones help it climb.' },
    { id: 'coat', k: 'clo', name: 'Blotchy coat', ask: 'Its brown or yellow-grey coat is covered in dark blotches, spots and stripes.',
      says: 'Clouded leopard! Even so, it is not a kind of leopard at all.' },
    { id: 'forest', k: 'clo', name: 'Forests of Asia', ask: 'It lives in the cloud forests of Southeast Asia.',
      says: 'Clouded leopard! It has short legs and a long tail.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'roar', q: 'About how far away can a lion\u2019s roar be heard, on an open savanna?',
      opts: ['More than 5 miles', '50 metres', 'A few steps'], right: 0,
      why: 'A lion\u2019s roar can be heard more than 5 miles, or 8 kilometres, away.' },
    { id: 'pride', q: 'What is a group of lions called?',
      opts: ['A pride', 'A herd', 'A flock'], right: 0,
      why: 'A group of lions is a pride.' },
    { id: 'purr', q: 'Which of these cats can purr?',
      opts: ['The cheetah', 'The lion', 'The tiger'], right: 0,
      why: 'Cheetahs purr. Lions and tigers cannot purr, but they can roar.' },
    { id: 'swim', q: 'What is a tiger very good at?',
      opts: ['Swimming', 'Flying', 'Burrowing'], right: 0,
      why: 'Tigers are excellent swimmers.' },
    { id: 'fast', q: 'About how fast can a cheetah run?',
      opts: ['60 to 70 miles an hour', '6 to 7 miles an hour', '600 miles an hour'], right: 0,
      why: 'Cheetahs are the fastest land mammals, at up to 60 to 70 miles an hour.' },
    { id: 'down', q: 'How can a clouded leopard climb down a tree?',
      opts: ['Headfirst', 'Only by jumping', 'It cannot climb'], right: 0,
      why: 'It is one of only two kinds of cat that can climb down a tree headfirst.' },
    { id: 'mane', q: 'What do scientists say about why male lions grow manes?',
      opts: ['They still debate it', 'It is for keeping cool', 'It helps them swim'], right: 0,
      why: 'Scientists still debate why. Females may like longer, darker manes.' },
    { id: 'cubs', q: 'Until about what age do tiger cubs live with their mothers?',
      opts: ['Two or three years', 'Two weeks', 'Ten years'], right: 0,
      why: 'Tiger cubs live with their mothers until they are two or three years old.' }
  ];
  GG.BIGCATS_FACTS = [
    'A lion\u2019s roar can be heard more than 5 miles, or 8 kilometres, away on an open savanna.',
    'A pride of lions is usually six to twenty females, one or two males and their cubs. Lions are the most social cats of all.',
    'Lions and tigers cannot purr, but they can roar.',
    'Tigers are the largest cats in the world, and excellent swimmers.',
    'Tiger cubs live with their mothers until they are two or three years old.',
    'Cheetahs are the fastest land mammals in the world, at up to 60 to 70 miles an hour.',
    'A cheetah\u2019s spots and the rings on its tail make a pattern no other cheetah has, like a fingerprint.',
    'Cheetahs cannot roar, but they purr, chirp, bark, growl and hiss.',
    'Clouded leopards live in the cloud forests of Southeast Asia. They are one of only two kinds of cat that can climb down trees headfirst.',
    'Whatever its name says, the clouded leopard is not a kind of leopard.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#281e10';
  var FUR = { lio: '#d8a85a', tig: '#e8862a', chee: '#e8c070', clo: '#b8a078', cat: '#8a8a8a' };
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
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
  function txt(c, s, x, y, col, size) {
    c.font = '800 ' + (size || 15) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col; c.fillText(s, x, y);
  }
  /* a cat's face, x, y its middle, s its size; k says whose: a mane for a
     male lion, stripes for a tiger, spots and dark tear lines for a
     cheetah, blotches for a clouded leopard; open, its mouth open (a roar) */
  function face(c, k, x, y, s, open, male) {
    var f = FUR[k], i;
    if (k === 'lio' && male !== false) { c.fillStyle = '#9a5a24'; for (i = 0; i < 14; i++) { var a = i * TAU / 14; c.beginPath(); c.ellipse(x + Math.cos(a) * s * 0.8, y + Math.sin(a) * s * 0.8, s * 0.38, s * 0.38, 0, 0, TAU); c.fill(); } }
    c.fillStyle = f;
    c.beginPath(); c.ellipse(x - s * 0.55, y - s * 0.6, s * 0.24, s * 0.24, 0, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(x + s * 0.55, y - s * 0.6, s * 0.24, s * 0.24, 0, 0, TAU); c.fill();
    c.fillStyle = '#3a2a1a'; circ(c, x - s * 0.55, y - s * 0.6, s * 0.1); circ(c, x + s * 0.55, y - s * 0.6, s * 0.1);
    c.fillStyle = f; c.beginPath(); c.ellipse(x, y, s * 0.72, s * 0.66, 0, 0, TAU); c.fill();
    if (k === 'tig') {
      c.fillStyle = '#2a1a10';
      for (i = -1; i <= 1; i += 2) { poly(c, [x + i * s * 0.7, y - s * 0.15, x + i * s * 0.36, y - s * 0.08, x + i * s * 0.66, y + s * 0.02]); poly(c, [x + i * s * 0.66, y + s * 0.18, x + i * s * 0.36, y + s * 0.22, x + i * s * 0.6, y + s * 0.32]); }
      poly(c, [x - s * 0.08, y - s * 0.6, x, y - s * 0.38, x + s * 0.08, y - s * 0.6]);
    } else if (k === 'chee') {
      c.fillStyle = '#2a1a10';
      for (i = 0; i < 10; i++) circ(c, x + (rnd(i, 1) - 0.5) * s * 1.1, y - s * 0.45 + rnd(i, 2) * s * 0.35, s * 0.05);
      nib(c, '#2a1a10', s * 0.06); sline(c, x - s * 0.2, y - s * 0.05, x - s * 0.3, y + s * 0.38); sline(c, x + s * 0.2, y - s * 0.05, x + s * 0.3, y + s * 0.38);
    } else if (k === 'clo') {
      c.fillStyle = 'rgba(60,40,20,0.75)';
      for (i = 0; i < 5; i++) { c.beginPath(); c.ellipse(x + (rnd(i, 3) - 0.5) * s * 1.1, y - s * 0.35 + rnd(i, 4) * s * 0.5, s * 0.13, s * 0.08, rnd(i, 5) * 3, 0, TAU); c.fill(); }
    }
    c.fillStyle = '#f4ead8'; c.beginPath(); c.ellipse(x, y + s * 0.28, s * 0.36, s * 0.24, 0, 0, TAU); c.fill();
    c.fillStyle = '#2a1a10'; circ(c, x - s * 0.26, y - s * 0.12, s * 0.08); circ(c, x + s * 0.26, y - s * 0.12, s * 0.08);
    c.fillStyle = '#5a3020'; poly(c, [x - s * 0.1, y + s * 0.12, x + s * 0.1, y + s * 0.12, x, y + s * 0.22]);
    if (open) { c.fillStyle = '#7a2a2a'; c.beginPath(); c.ellipse(x, y + s * 0.4, s * 0.16, s * 0.14 * open, 0, 0, TAU); c.fill(); }
  }
  function waves(c, x, y, n, col) {
    nib(c, col || 'rgba(255,255,255,0.85)', 3);
    for (var i = 1; i <= n; i++) { c.beginPath(); c.arc(x, y, i * 12, -0.6, 0.6); c.stroke(); }
  }
  /* a cat seen from the side: x, y its middle, s its size, a long tail; for
     the climbing cat, ang tips it head down */
  function body(c, k, x, y, s, ang, legs) {
    c.save(); c.translate(x, y); c.rotate(ang || 0);
    var f = FUR[k];
    nib(c, f, s * 0.16); c.beginPath(); c.moveTo(-s * 0.9, -s * 0.05); c.quadraticCurveTo(-s * 1.5, -s * 0.2, -s * 1.7, -s * 0.6); c.stroke();
    c.fillStyle = f; c.beginPath(); c.ellipse(0, 0, s, s * 0.38, 0, 0, TAU); c.fill();
    nib(c, f, s * 0.18); var L = legs || 0;
    sline(c, -s * 0.6, s * 0.2, -s * 0.6 - L * s * 0.3, s * 0.75); sline(c, s * 0.6, s * 0.2, s * 0.6 + L * s * 0.3, s * 0.75);
    if (k === 'chee' || k === 'clo') { c.fillStyle = k === 'clo' ? 'rgba(60,40,20,0.7)' : '#2a1a10'; for (var i = 0; i < 9; i++) { c.beginPath(); c.ellipse((rnd(i, 6) - 0.5) * s * 1.6, (rnd(i, 7) - 0.5) * s * 0.5, s * (k === 'clo' ? 0.16 : 0.05), s * (k === 'clo' ? 0.09 : 0.05), 0, 0, TAU); c.fill(); } }
    if (k === 'tig') { c.fillStyle = '#2a1a10'; for (var j = -3; j <= 3; j++) poly(c, [j * s * 0.25, -s * 0.36, j * s * 0.25 + s * 0.08, -s * 0.36, j * s * 0.25 + s * 0.02, s * 0.05]); }
    c.restore();
    var hx = x + Math.cos(ang || 0) * s * 1.05, hy = y + Math.sin(ang || 0) * s * 1.05 - s * 0.25;
    face(c, k, hx, hy, s * 0.5, 0, false);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'roar') {
      backdrop(c, 18, 54, 184, 248, '#f6d8a0', '#e0b070');
      c.fillStyle = '#c8a050'; c.fillRect(18, 230, 184, 72);
      face(c, 'lio', 76, 160, 38, 1);
      waves(c, 104, 176, 4, '#7a3a10');
      tag(c, 'heard 5 miles off', 110, 270);
    } else if (id === 'pride') {
      backdrop(c, 18, 54, 184, 248, '#f6d8a0', '#e0b070');
      c.fillStyle = '#c8a050'; c.fillRect(18, 210, 184, 92);
      face(c, 'lio', 110, 130, 30, 0);
      for (i = 0; i < 4; i++) face(c, 'lio', 44 + i * 44, 200, 18, 0, false);
      face(c, 'lio', 88, 244, 11, 0, false); face(c, 'lio', 134, 244, 11, 0, false);
      tag(c, 'one big family', 110, 280);
    } else if (id === 'mane') {
      backdrop(c, 18, 54, 184, 248, '#e8d0a0', '#c8a868');
      face(c, 'lio', 110, 158, 50, 0);
      tag(c, 'why the mane?', 110, 270);
    } else if (id === 'size') {
      backdrop(c, 18, 54, 184, 248, '#cfe4c4', '#9cc490');
      body(c, 'tig', 104, 170, 52, 0, 0);
      body(c, 'cat', 160, 262, 10, 0, 0);
      tag(c, 'how big it grows', 110, 84);
    } else if (id === 'swim') {
      backdrop(c, 18, 54, 184, 248, '#cfe8c8', '#a8d4a0');
      c.fillStyle = '#3a8ac8'; c.fillRect(18, 170, 184, 132);
      face(c, 'tig', 110, 160, 34, 0);
      c.fillStyle = '#3a8ac8'; c.fillRect(18, 182, 184, 120);
      nib(c, 'rgba(255,255,255,0.8)', 2); for (i = 0; i < 4; i++) { c.beginPath(); for (var x = 24; x < 196; x += 3) c.lineTo(x, 196 + i * 18 + Math.sin(x / 9 + i) * 3); c.stroke(); }
      tag(c, 'a strong swimmer', 110, 84);
    } else if (id === 'cubs') {
      backdrop(c, 18, 54, 184, 248, '#e4ecd0', '#c4d8a4');
      face(c, 'tig', 84, 140, 36, 0);
      face(c, 'tig', 140, 208, 18, 0); face(c, 'tig', 172, 214, 15, 0);
      tag(c, 'cubs with mum', 110, 272);
    } else if (id === 'speed') {
      backdrop(c, 18, 54, 184, 248, '#f4e0b0', '#e4c88a');
      nib(c, 'rgba(120,90,40,0.6)', 3); for (i = 0; i < 4; i++) sline(c, 24, 150 + i * 14, 60 + i * 6, 150 + i * 14);
      body(c, 'chee', 124, 170, 40, 0, 1);
      tag(c, '60 to 70 mph', 110, 270);
    } else if (id === 'chirp') {
      backdrop(c, 18, 54, 184, 248, '#f4e0b0', '#e4c88a');
      face(c, 'chee', 84, 160, 36, 0.6);
      txt(c, 'chirp!', 156, 112, '#7a3a10', 20); txt(c, 'chirp!', 164, 140, '#7a3a10', 16);
      tag(c, 'no roar at all', 110, 270);
    } else if (id === 'print') {
      backdrop(c, 18, 54, 184, 248, '#f4e0b0', '#e4c88a');
      /* a spotted tail, its dark rings near the end, each spot and ring set
         along the curve itself */
      var Q = function (t) { var u = 1 - t; return [u * u * 36 + 2 * u * t * 160 + t * t * 160, u * u * 96 + 2 * u * t * 100 + t * t * 250, 2 * u * (160 - 36) + 2 * t * (160 - 160), 2 * u * (100 - 96) + 2 * t * (250 - 100)]; };
      nib(c, FUR.chee, 26); c.beginPath(); for (i = 0; i <= 30; i++) { var q0 = Q(i / 30); if (i) c.lineTo(q0[0], q0[1]); else c.moveTo(q0[0], q0[1]); } c.stroke();
      c.fillStyle = '#2a1a10';
      for (i = 0; i < 9; i++) { var q1 = Q(0.04 + i * 0.065), L1 = Math.hypot(q1[2], q1[3]), side = (i % 2 ? 1 : -1) * 6; circ(c, q1[0] - q1[3] / L1 * side, q1[1] + q1[2] / L1 * side, 3.2); }
      nib(c, '#2a1a10', 6);
      for (i = 0; i < 4; i++) { var q2 = Q(0.68 + i * 0.09), L2 = Math.hypot(q2[2], q2[3]), nx = -q2[3] / L2 * 13, ny = q2[2] / L2 * 13; sline(c, q2[0] - nx, q2[1] - ny, q2[0] + nx, q2[1] + ny); }
      tag(c, 'spots and rings', 96, 282);
    } else if (id === 'down') {
      backdrop(c, 18, 54, 184, 248, '#b8d8b0', '#6a9a64');
      c.fillStyle = '#6a4a2a'; c.fillRect(96, 54, 30, 248);
      body(c, 'clo', 112, 170, 34, Math.PI / 2, 0);
      tag(c, 'down it goes', 110, 284);
    } else if (id === 'coat') {
      backdrop(c, 18, 54, 184, 248, '#c8b898', '#b0a080');
      /* big cloud-shaped blotches, each a few dark lumps with a paler middle */
      var BL = [[52, 84], [126, 78], [184, 110], [80, 140], [150, 164], [40, 196], [112, 214], [182, 226], [60, 262], [150, 270]];
      for (i = 0; i < BL.length; i++) {
        var bx = BL[i][0], by = BL[i][1], j2;
        c.fillStyle = 'rgba(62,42,22,0.85)';
        for (j2 = 0; j2 < 4; j2++) { var a2 = rnd(i, j2 + 20) * TAU; c.beginPath(); c.ellipse(bx + Math.cos(a2) * 9, by + Math.sin(a2) * 6, 13 + rnd(i, j2 + 30) * 6, 9 + rnd(i, j2 + 40) * 4, a2, 0, TAU); c.fill(); }
        c.fillStyle = '#a08a62'; c.beginPath(); c.ellipse(bx, by, 9, 6, rnd(i, 50) * 3, 0, TAU); c.fill();
      }
      tag(c, 'dark blotches', 110, 272);
    } else if (id === 'forest') {
      backdrop(c, 18, 54, 184, 248, '#e0ece4', '#a8c8a8');
      c.fillStyle = 'rgba(255,255,255,0.65)'; for (i = 0; i < 5; i++) { c.beginPath(); c.ellipse(40 + i * 36, 110 + (i % 2) * 20, 34, 14, 0, 0, TAU); c.fill(); }
      c.fillStyle = '#3a6a3a'; for (i = 0; i < 5; i++) { c.beginPath(); c.ellipse(36 + i * 38, 190 + (i % 2) * 14, 30, 40, 0, 0, TAU); c.fill(); }
      c.fillStyle = '#5a3a20'; c.fillRect(18, 230, 184, 8);
      body(c, 'clo', 100, 214, 22, 0, 0);
      tag(c, 'misty forest', 110, 276);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#281e10';
  var IX = { lio: 238, tig: 284, chee: 330, clo: 376 }, IY = 86;
  var WX = { lio: 222, tig: 310, chee: 222, clo: 310 }, WY = { lio: 140, tig: 140, chee: 206, clo: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var m = lit ? 0.5 + 0.5 * Math.sin(t * 2.4) : 0;
    if (k === 'lio') { backdrop(c, x, y, WW, WH, '#f6d8a0', '#e0b070'); face(c, 'lio', x + 30, y + 34, 16, lit ? m : 0); if (lit) waves(c, x + 46, y + 34, 2 + Math.round(m), '#7a3a10'); }
    else if (k === 'tig') { backdrop(c, x, y, WW, WH, '#cfe8c8', '#3a8ac8'); face(c, 'tig', x + 42, y + 28 + (lit ? Math.sin(t * 3) * 2 : 0), 14, 0); c.fillStyle = '#3a8ac8'; c.fillRect(x, y + 40, WW, 22); nib(c, 'rgba(255,255,255,0.8)', 1.5); sline(c, x + 24 - m * 6, y + 44, x + 60 + m * 6, y + 44); }
    else if (k === 'chee') { backdrop(c, x, y, WW, WH, '#f4e0b0', '#e4c88a'); var cx = lit ? x + 20 + ((t * 30) % 60) : x + 42; body(c, 'chee', cx, y + 36, 12, 0, lit ? Math.sin(t * 12) : 0); }
    else { backdrop(c, x, y, WW, WH, '#b8d8b0', '#6a9a64'); c.fillStyle = '#6a4a2a'; c.fillRect(x + 36, y, 12, WH); body(c, 'clo', x + 42, y + 22 + (lit ? m * 14 : 4), 11, Math.PI / 2, 0); }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-bigcats', BG, 0.6, function (e2) {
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
  var SAY = { lio: 'a roar, in its pride', tig: 'big, and a swimmer', chee: 'faster than any other', clo: 'headfirst down trees' };

  /* the key at the side: each cat's face */
  function sign(c, k, x, y) {
    c.fillStyle = '#f0e4c8'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    face(c, k, x, y + 2, k === 'lio' ? 8 : 10, 0);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which cat is it?', KINDS, icon, [428, 160, 448, 530, 118, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.BigCats = GG.dr.kit('bigcats', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'bigcats', pre: 'vk', per: PER_DAY, order: order, qs: QS, facts: GG.BIGCATS_FACTS, next: 'nextCard',
    intro: 'Here are four wild cats, each one special in its own way.',
    q: 'Which cat is it?',
    run: 'Off to find out\u2026', more: 'And a question about wild cats:',
    at: 'the wild cats board'
  });
  GG.tableBase(SET, { label: ['CATS', 'wild cats board'], prompt: ['Tap to look at the wild cats', 'Tap to look at today\u2019s wild cat cards'], spot: [278, -1180, -300, 14, true, 2], key: 'bigcats', pre: 'vk', hint: 'Near here there is a wild cats board. Is each card about a lion, a tiger, a cheetah or a clouded leopard?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a tiger's face on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#cfe4c4'; c.fillRect(-18, -46, 36, 30);
      face(c, 'tig', 0, -30, 11, 0);
    }], draw: ['vk-stage', GG.dr.scene(SET, 'screen-bigcats', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
