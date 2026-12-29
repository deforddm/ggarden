/* Guin's Garden - v1.390: Orion, Plough, Cassiopeia or Southern Cross?

   A star patterns board, four of the easiest star patterns to know in the
   night sky: on the left of the card, a picture of something about one of
   them: Orion (three bright stars in a row make its belt; follow the line
   of the belt and you come to Sirius, the brightest star in the night
   sky; below the belt hangs a fuzzy patch of glowing gas where new stars
   are being made), the Plough (two of its stars, the Pointers, lead to the
   North Star; in America it is called the Big Dipper; in its handle, faint
   Alcor sits beside Mizar, an old test of good eyesight), Cassiopeia (five
   bright stars make a W, or an M the other way up; from the British Isles,
   Canada and the northern United States it never sets; a rich part of the
   Milky Way runs through it) or the Southern Cross (the smallest of all 88
   constellations; its stars are on the flags of Australia, New Zealand,
   Brazil, Papua New Guinea and Samoa; a line along it, about four and a
   half times its length, leads close to the point in the sky above the
   South Pole); on the right, four little windows, where the card's one
   lights up in gold and comes to life. Each day three cards come up, one
   at a time, out of twelve, and she says which it is. The space boards
   have the planets, star colours, galaxies and a star's life, but none on
   the star patterns themselves.
   Checked (December 2026):
   - Wikipedia, IAU designated constellations: 88 constellations are
     recognised by the International Astronomical Union; Delporte drew
     their boundaries so that every point in the sky belongs to one.
   - Wikipedia, Asterism (astronomy): an asterism is a pattern or group of
     stars; the Big Dipper, also known as the Plough, is made of the seven
     brightest stars in Ursa Major.
   - Wikipedia, Big Dipper: known as the Plough in Ireland and the United
     Kingdom and as the Big Dipper in the United States and Canada; a line
     from Merak to Dubhe, extended five times the distance between the two
     Pointers, finds Polaris, the North Star; Alcor beside Mizar has served
     as a traditional test of sight, and the pair are called the Horse and
     Rider.
   - Wikipedia, Orion (constellation): its belt is three bright stars,
     Alnitak, Alnilam and Mintaka; Betelgeuse stands out by its red hue;
     Rigel is a blue supergiant; the Orion Nebula can be seen with the
     naked eye, and its Trapezium cluster has many newborn stars; Orion
     lies on the celestial equator; it is most visible in the evening sky
     from January to April; by extending the line of the belt, Sirius can
     be found; it is named after a figure in Greek stories.
   - Wikipedia, Sirius: the brightest star in the night sky.
   - Wikipedia, Cassiopeia (constellation): a W shape formed by five bright
     stars; circumpolar to viewers in the British Isles, Canada and the
     northern United States; named after a queen in Greek stories; a rich
     section of the Milky Way runs through it.
   - Wikipedia, Crux: the smallest of all 88 constellations, commonly known
     as the Southern Cross; its brightest stars appear on the flags of
     Australia, Brazil, New Zealand, Papua New Guinea and Samoa; a line
     from Gamma to Alpha Crucis, about four and a half times beyond, gives
     a point close to the south celestial pole; it is not visible across
     most of the Northern Hemisphere.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.starpatterns = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(38,48,76,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9555;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'or', name: 'Orion', short: 'Orion', secret: 'Three stars in a belt' },
    { id: 'pl', name: 'Plough', short: 'Plough', secret: 'A pan with a handle' },
    { id: 'cs', name: 'Cassiopeia', short: 'Cassiopeia', secret: 'A W of five stars' },
    { id: 'sx', name: 'Southern Cross', short: 'Cross', secret: 'Small, and far south' }
  ];
  var CARDS = [
    { id: 'beltrow', k: 'or', name: 'Three bright stars', ask: 'Three bright stars in a short, straight row make its belt.',
      says: 'Orion! The belt stars are called Alnitak, Alnilam and Mintaka.' },
    { id: 'tosirius', k: 'or', name: 'Follow the belt', ask: 'Follow the line of its belt one way, and you come to Sirius, the brightest star in the night sky.',
      says: 'Orion! Its belt points the way to Sirius.' },
    { id: 'fuzzy', k: 'or', name: 'A fuzzy patch', ask: 'Below its belt hangs a fuzzy patch of glowing gas, where new stars are being made.',
      says: 'Orion! On a dark night you can see that nebula with just your eyes.' },
    { id: 'pointers', k: 'pl', name: 'Pointing the way', ask: 'Two of its stars are called the Pointers, because a line through them leads to the North Star.',
      says: 'Plough! Go five times the gap between the Pointers to reach Polaris.' },
    { id: 'twonames', k: 'pl', name: 'Two names', ask: 'In Britain it is named after a farm tool, but in America it is called the Big Dipper, after a long-handled scoop.',
      says: 'Plough! Its seven stars are the brightest in the Great Bear.' },
    { id: 'eyetest', k: 'pl', name: 'Horse and rider', ask: 'In its handle, faint Alcor sits right beside Mizar. Seeing both was an old test of good eyesight.',
      says: 'Plough! The pair are called the Horse and Rider.' },
    { id: 'zigzag', k: 'cs', name: 'A zigzag', ask: 'Five bright stars make a zigzag like a W, which looks like an M when it is the other way up.',
      says: 'Cassiopeia! It is named after a queen in old Greek stories.' },
    { id: 'neverset', k: 'cs', name: 'Never setting', ask: 'From Britain, Canada and the northern United States, it never sets, so it can be seen on every clear night of the year.',
      says: 'Cassiopeia! Stars that never set are called circumpolar.' },
    { id: 'milkyway', k: 'cs', name: 'In the Milky Way', ask: 'A rich part of the Milky Way, the pale band of our galaxy, runs right through it.',
      says: 'Cassiopeia! That part of the Milky Way stretches from Perseus towards Cygnus.' },
    { id: 'smallest', k: 'sx', name: 'Smallest of all', ask: 'It is the smallest of all 88 constellations in the sky.',
      says: 'Southern Cross! Its proper name is Crux.' },
    { id: 'onflags', k: 'sx', name: 'On five flags', ask: 'Its stars are on the flags of Australia, New Zealand, Brazil, Papua New Guinea and Samoa.',
      says: 'Southern Cross! Four or five of its stars are on each flag.' },
    { id: 'skypole', k: 'sx', name: 'Pointing to the pole', ask: 'Follow its long arm about four and a half times its length, and you come close to the point in the sky above the South Pole.',
      says: 'Southern Cross! That shows which way is south.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'howmany', q: 'How many constellations are on today\u2019s official list for the whole sky?',
      opts: ['88', '12', '365'], right: 0,
      why: 'The International Astronomical Union recognises 88, and together they cover the whole sky.' },
    { id: 'pointq', q: 'Where do the two Pointer stars of the Plough lead you?',
      opts: ['To the North Star', 'To the Moon', 'To Mars'], right: 0,
      why: 'A line through them, five times as long as the gap between them, reaches Polaris, the North Star.' },
    { id: 'brightq', q: 'Which is the brightest star in the night sky?',
      opts: ['Sirius', 'Polaris', 'Rigel'], right: 0,
      why: 'Sirius is the brightest, and the line of Orion\u2019s Belt points to it.' },
    { id: 'nebq', q: 'Which part of Orion is a place where new stars are being made?',
      opts: ['The nebula below its belt', 'Its brightest star', 'Its belt'], right: 0,
      why: 'The Orion Nebula, below the belt, has many newborn stars.' },
    { id: 'circq', q: 'What do you call stars that never set, but circle round the pole all night?',
      opts: ['Circumpolar', 'Shooting stars', 'Planets'], right: 0,
      why: 'Circumpolar stars never set. From the British Isles, Cassiopeia is circumpolar.' },
    { id: 'asterq', q: 'What do you call a star pattern that is only part of a constellation, like the Plough?',
      opts: ['An asterism', 'A galaxy', 'An orbit'], right: 0,
      why: 'The Plough is an asterism: the seven brightest stars in the Great Bear, Ursa Major.' },
    { id: 'flagq', q: 'Which country\u2019s flag shows the stars of the Southern Cross?',
      opts: ['Australia', 'Canada', 'Japan'], right: 0,
      why: 'They are on the flags of Australia, New Zealand, Brazil, Papua New Guinea and Samoa.' },
    { id: 'pairq', q: 'Which pair of stars in the Plough\u2019s handle was an old test of good eyesight?',
      opts: ['Mizar and Alcor', 'Castor and Pollux', 'Sun and Moon'], right: 0,
      why: 'Seeing faint Alcor beside Mizar was a traditional test of sight.' }
  ];
  GG.STARPATTERNS_FACTS = [
    'Today\u2019s official list has 88 constellations, and together they cover the whole sky, so every point in the sky belongs to one of them.',
    'A star pattern that is only part of a constellation, like the Plough, is called an asterism.',
    'The Plough is the seven brightest stars in the constellation of the Great Bear, Ursa Major. In the United States and Canada it is called the Big Dipper.',
    'A line through the Plough\u2019s two Pointers, five times as long as the gap between them, reaches Polaris, the North Star.',
    'Orion\u2019s Belt is three bright stars in a row: Alnitak, Alnilam and Mintaka.',
    'Follow the line of Orion\u2019s Belt and it leads to Sirius, the brightest star in the night sky.',
    'In Orion, Betelgeuse shines reddish and Rigel is a blue supergiant.',
    'Orion lies on the celestial equator, the line in the sky right above the Earth\u2019s equator.',
    'In the northern half of the world, Orion is easiest to see in the evening sky from January to April.',
    'Cassiopeia\u2019s five brightest stars make a W, which looks like an M when it is the other way up.',
    'Cassiopeia is named after a queen in the stories of ancient Greece.',
    'The Southern Cross is the smallest of all 88 constellations. Its proper name is Crux.',
    'From most of the northern half of the world, the Southern Cross can never be seen.',
    'The stars of the Southern Cross are on the flags of Australia, New Zealand, Brazil, Papua New Guinea and Samoa.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#26304c', STAR = '#fffbe8', SKY0 = '#141c38', SKY1 = '#2a3866', LINE = 'rgba(170,200,255,0.55)';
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
  /* a night sky over x, y, w, h, with faint little stars scattered by seed */
  function nightSky(c, x, y, w, h, seed, n) {
    backdrop(c, x, y, w, h, SKY0, SKY1);
    var s = seed || 1;
    var rnd = function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
    c.fillStyle = 'rgba(255,255,255,0.45)';
    for (var i = 0; i < (n || 40); i++) circ(c, x + rnd() * w, y + rnd() * h, 0.6 + rnd() * 0.7);
  }
  /* a star: a bright dot with a soft glow; r is how big, col its colour */
  function star(c, x, y, r, col) {
    var g = c.createRadialGradient(x, y, 0, x, y, r * 3);
    g.addColorStop(0, 'rgba(255,255,240,0.5)'); g.addColorStop(1, 'rgba(255,255,240,0)');
    c.fillStyle = g; circ(c, x, y, r * 3);
    c.fillStyle = col || STAR; circ(c, x, y, r);
  }
  /* a pattern: its stars (x, y, r[, colour]) placed at ox, oy and scaled by s, with lines joining pairs */
  function pattern(c, P, ox, oy, s, lines, lw) {
    if (lines) { nib(c, LINE, lw || 1.6); lines.forEach(function (L) { var a = P[L[0]], b = P[L[1]]; sline(c, ox + a[0] * s, oy + a[1] * s, ox + b[0] * s, oy + b[1] * s); }); }
    P.forEach(function (p) { star(c, ox + p[0] * s, oy + p[1] * s, Math.max(1, p[2] * Math.sqrt(s)), p[3]); });
  }
  /* the four patterns, each around its own middle, about 150 wide */
  var ORI = [[-30, -62, 4.2, '#ffb070'], [32, -56, 3.2], [-12, 4, 3.2], [0, -2, 3.4], [12, -8, 3.2], [-26, 66, 3.2], [36, 60, 4.2, '#cfe0ff']];
  var ORI_L = [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 1]];
  var PLO = [[-72, -34, 3.4], [-46, -26, 3.4], [-20, -14, 3.4], [6, -2, 3], [10, 34, 3.4], [58, 38, 3.6], [60, -6, 3.8]];
  var PLO_L = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]];
  var CAS = [[-64, -18, 3.6], [-32, 22, 3.6], [0, -10, 4], [32, 26, 3.4], [64, -22, 3.4]];
  var CAS_L = [[0, 1], [1, 2], [2, 3], [3, 4]];
  var CRX = [[0, -54, 3.8, '#ffc890'], [-40, -6, 4.2], [0, 52, 4.4], [36, -14, 3.2], [16, 18, 2]];
  var CRX_L = [[0, 2], [1, 3]];
  /* a five-pointed star shape, as on a flag */
  function flagStar(c, x, y, r, col) {
    c.fillStyle = col; c.beginPath();
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    c.closePath(); c.fill();
  }
  /* a dashed line, with a little arrowhead at its end */
  function dashTo(c, x0, y0, x1, y1, col, w, head) {
    nib(c, col, w || 2); c.setLineDash([6, 5]); sline(c, x0, y0, x1, y1); c.setLineDash([]);
    if (head) { var a = Math.atan2(y1 - y0, x1 - x0), h = head; poly(c, [x1, y1, x1 - Math.cos(a - 0.45) * h, y1 - Math.sin(a - 0.45) * h, x1 - Math.cos(a + 0.45) * h, y1 - Math.sin(a + 0.45) * h], col); }
  }
  function ring(c, x, y, rx, ry, a) { nib(c, GOLD, 2.4); c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.stroke(); }
  /* where a star of a pattern lands, placed at ox, oy and scaled by s */
  function at(P, i, ox, oy, s) { return [ox + P[i][0] * s, oy + P[i][1] * s]; }
  /* dark land along the bottom, with a few low trees */
  function horizon(c, y) {
    c.fillStyle = '#16241c'; c.fillRect(18, y, 184, 302 - y);
    [[40, 10], [62, 14], [160, 12], [182, 9]].forEach(function (T) { poly(c, [T[0] - T[1] * 0.6, y + 1, T[0], y - T[1] * 1.6, T[0] + T[1] * 0.6, y + 1], '#16241c'); });
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var p, q, i;
    if (id === 'beltrow') {
      nightSky(c, 18, 54, 184, 248, 11);
      pattern(c, ORI, 110, 152, 1.2, ORI_L);
      ring(c, 110, 149.6, 30, 12, -0.46);
      tag(c, 'three bright stars', 110, 282);
    } else if (id === 'tosirius') {
      nightSky(c, 18, 54, 184, 248, 12);
      pattern(c, ORI, 146, 118, 0.8, ORI_L);
      dashTo(c, 132, 125, 70, 156, GOLD, 2, 9);
      star(c, 58, 162, 6.5);
      nib(c, STAR, 1.4); sline(c, 46, 162, 70, 162); sline(c, 58, 150, 58, 174);
      tag(c, 'follow the belt', 110, 282);
    } else if (id === 'fuzzy') {
      nightSky(c, 18, 54, 184, 248, 13);
      var g = c.createRadialGradient(108, 186, 0, 108, 186, 26);
      g.addColorStop(0, 'rgba(232,180,255,0.85)'); g.addColorStop(0.5, 'rgba(190,150,240,0.45)'); g.addColorStop(1, 'rgba(160,130,230,0)');
      c.fillStyle = g; ell(c, 108, 186, 26, 22);
      pattern(c, ORI, 110, 146, 1.15, ORI_L);
      star(c, 108, 186, 1.4); star(c, 104, 190, 1); star(c, 112, 183, 1);
      tag(c, 'a fuzzy patch', 110, 282);
    } else if (id === 'pointers') {
      nightSky(c, 18, 54, 184, 248, 14);
      pattern(c, PLO, 102, 190, 1.0, PLO_L);
      p = at(PLO, 5, 102, 190, 1); q = at(PLO, 6, 102, 190, 1);
      dashTo(c, q[0], q[1] - 8, q[0] + 3, 88, GOLD, 2, 9);
      star(c, q[0] + 3, 76, 4.4);
      ring(c, p[0], p[1], 9, 9); ring(c, q[0], q[1], 9, 9);
      tag(c, 'pointing the way', 110, 282);
    } else if (id === 'twonames') {
      nightSky(c, 18, 54, 184, 248, 15);
      pattern(c, PLO, 112, 120, 0.95, PLO_L);
      /* a long-handled scoop, below */
      c.fillStyle = '#9aa8c4'; ell(c, 150, 222, 26, 13);
      c.fillStyle = '#6a7894'; ell(c, 150, 216, 24, 6);
      nib(c, '#9aa8c4', 6); sline(c, 126, 214, 44, 186);
      tag(c, 'two names', 110, 282);
    } else if (id === 'eyetest') {
      nightSky(c, 18, 54, 184, 248, 16);
      pattern(c, PLO, 106, 196, 0.9, PLO_L);
      p = at(PLO, 1, 106, 196, 0.9);
      nib(c, 'rgba(255,216,74,0.7)', 1.6); sline(c, p[0], p[1] - 6, 76, 132);
      c.fillStyle = '#0c1228'; circ(c, 76, 100, 32);
      nib(c, GOLD, 3); c.beginPath(); c.arc(76, 100, 32, 0, TAU); c.stroke();
      star(c, 70, 104, 5.2); star(c, 88, 90, 2.6);
      tag(c, 'horse and rider', 110, 282);
    } else if (id === 'zigzag') {
      nightSky(c, 18, 54, 184, 248, 17);
      pattern(c, CAS, 110, 152, 1.15, CAS_L);
      tag(c, 'a zigzag', 110, 282);
    } else if (id === 'neverset') {
      nightSky(c, 18, 54, 184, 248, 18);
      nib(c, 'rgba(255,216,74,0.6)', 1.6); c.setLineDash([4, 6]); c.beginPath(); c.arc(110, 152, 62, 0, TAU); c.stroke(); c.setLineDash([]);
      for (i = 0; i < 4; i++) {
        var a = -Math.PI / 2 + i * Math.PI / 2, cx = 110 + Math.cos(a) * 62, cy = 152 + Math.sin(a) * 62;
        c.save(); c.globalAlpha = i ? 0.45 : 1; c.translate(cx, cy); c.rotate(a + Math.PI / 2);
        pattern(c, CAS, 0, 0, 0.4, CAS_L, 1.2); c.restore();
      }
      star(c, 110, 152, 4);
      horizon(c, 246);
      tag(c, 'never setting', 110, 282);
    } else if (id === 'milkyway') {
      nightSky(c, 18, 54, 184, 248, 19, 20);
      c.save(); c.translate(110, 160); c.rotate(-0.6);
      var mg = c.createLinearGradient(0, -46, 0, 46);
      mg.addColorStop(0, 'rgba(220,228,255,0)'); mg.addColorStop(0.5, 'rgba(220,228,255,0.34)'); mg.addColorStop(1, 'rgba(220,228,255,0)');
      c.fillStyle = mg; c.fillRect(-170, -46, 340, 92);
      c.fillStyle = 'rgba(255,255,255,0.5)';
      var sd = 7; for (i = 0; i < 90; i++) { sd = (sd * 16807) % 2147483647; var rx = sd / 2147483647; sd = (sd * 16807) % 2147483647; var ry = sd / 2147483647; circ(c, -160 + rx * 320, (ry + ry * ry - 1) * 30, 0.7); }
      c.restore();
      pattern(c, CAS, 110, 156, 1.0, CAS_L);
      tag(c, 'in the Milky Way', 110, 282);
    } else if (id === 'smallest') {
      nightSky(c, 18, 54, 184, 248, 20);
      /* boundary lines on a star map: big boxes around, a tiny one round the cross */
      nib(c, 'rgba(170,200,255,0.45)', 1.4); c.setLineDash([5, 4]);
      c.strokeRect(28, 70, 92, 96); c.strokeRect(120, 70, 74, 120); c.strokeRect(28, 166, 64, 84); c.strokeRect(92, 190, 102, 60);
      c.setLineDash([]);
      nib(c, GOLD, 2); c.strokeRect(92, 166, 28, 24);
      pattern(c, CRX, 106, 178, 0.18, CRX_L, 1);
      tag(c, 'smallest of all', 110, 282);
    } else if (id === 'onflags') {
      backdrop(c, 18, 54, 184, 248, '#bfe0f2', '#eaf5fa');
      nib(c, '#8a8478', 4); sline(c, 44, 90, 44, 262);
      c.fillStyle = '#1e3a8a'; c.fillRect(46, 92, 136, 84);
      flagStar(c, 140, 106, 7, '#ffffff'); flagStar(c, 116, 132, 7, '#ffffff'); flagStar(c, 160, 130, 6, '#ffffff'); flagStar(c, 140, 160, 8, '#ffffff'); flagStar(c, 150, 142, 3.4, '#ffffff');
      c.fillStyle = '#7fb86a'; c.fillRect(18, 262, 184, 40);
      tag(c, 'on five flags', 110, 282);
    } else if (id === 'skypole') {
      nightSky(c, 18, 54, 184, 248, 21);
      pattern(c, CRX, 110, 112, 0.8, CRX_L);
      dashTo(c, 110, 160, 110, 226, GOLD, 2, 9);
      ring(c, 110, 232, 7, 7);
      horizon(c, 248);
      tag(c, 'pointing to the pole', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#26304c';
  var IX = { or: 238, pl: 284, cs: 330, sx: 376 }, IY = 86;
  var WX = { or: 222, pl: 310, cs: 222, sx: 310 }, WY = { or: 140, pl: 140, cs: 206, sx: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far the line from the belt to Sirius has grown, 0 to 1 */
  function belt(t) { return ease(clamp((beat(t) - 0.15) / 0.6, 0, 1)); }
  /* how many of the seven lines of the pan and handle are drawn, 0 to 7 */
  function join(t) { return clamp(beat(t) / 0.8, 0, 1) * PLO_L.length; }
  /* how far the W has turned round its middle, in radians: once round every 6 seconds */
  function turn(t) { return ((((+t || 0) % 6) + 6) % 6) / 6 * TAU; }
  /* how far the line from the cross towards the pole has grown, 0 to 1 */
  function point(t) { return ease(clamp((beat(t) - 0.1) / 0.6, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    nightSky(c, x, y, WW, WH, 30 + x + y, 10);
    var mx = x + WW / 2, my = y + WH / 2, i;
    if (k === 'or') {
      pattern(c, ORI, mx + 12, my - 2, 0.36, ORI_L, 1.2);
      if (lit) {
        var u = belt(t), bx = mx + 12, by = my - 3, sx = x + 12, sy = y + 52;
        if (u > 0) { nib(c, GOLD, 1.6); sline(c, bx - 4, by + 2, bx - 4 + (sx - bx + 4) * u, by + 2 + (sy - by - 2) * u); }
        if (u >= 1) star(c, sx, sy, 3.2);
      }
    } else if (k === 'pl') {
      var n = lit ? join(t) : PLO_L.length;
      nib(c, lit ? GOLD : LINE, 1.2);
      for (i = 0; i < PLO_L.length; i++) {
        var f = clamp(n - i, 0, 1); if (f <= 0) break;
        var a = at(PLO, PLO_L[i][0], mx, my, 0.5), b = at(PLO, PLO_L[i][1], mx, my, 0.5);
        sline(c, a[0], a[1], a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f);
      }
      pattern(c, PLO, mx, my, 0.5, null);
    } else if (k === 'cs') {
      c.save(); c.translate(mx, my); c.rotate(lit ? turn(t) : 0);
      pattern(c, CAS, 0, 0, 0.42, CAS_L, 1.2); c.restore();
    } else {
      pattern(c, CRX, mx, y + 21, 0.3, CRX_L, 1.2);
      if (lit) { var v = point(t); nib(c, GOLD, 1.6); c.setLineDash([3, 3]); sline(c, mx, y + 39, mx, y + 39 + 12 * v); c.setLineDash([]); if (v >= 1) { nib(c, GOLD, 1.4); c.beginPath(); c.arc(mx, y + 55, 3, 0, TAU); c.stroke(); } }
    }
    c.restore();
  }
  var SAY = { or: 'pointing to Sirius', pl: 'seven stars joined up', cs: 'a W turning round', sx: 'a cross pointing south' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-starpatterns', BG, 0.6, function (e2) {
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
    c.fillStyle = '#18224a'; c.fillRect(x - 15, y - 15, 30, 30);
    var P = { or: ORI, pl: PLO, cs: CAS, sx: CRX }[k], L = { or: ORI_L, pl: PLO_L, cs: CAS_L, sx: CRX_L }[k], s = { or: 0.17, pl: 0.17, cs: 0.18, sx: 0.2 }[k];
    nib(c, LINE, 1); L.forEach(function (l) { var a = P[l[0]], b = P[l[1]]; sline(c, x + a[0] * s, y + a[1] * s, x + b[0] * s, y + b[1] * s); });
    c.fillStyle = STAR; P.forEach(function (p) { circ(c, x + p[0] * s, y + p[1] * s, 1.4); });
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which pattern is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.StarPatterns = GG.dr.kit('starpatterns', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.belt = belt; SET.join = join; SET.turn = turn; SET.point = point;
  GG.pickTable(SET, {
    key: 'starpatterns', pre: 'uu', per: PER_DAY, order: order, qs: QS, facts: GG.STARPATTERNS_FACTS, next: 'nextCard',
    intro: 'People have long joined up the stars into patterns. Four of the easiest to know are Orion, the Plough, Cassiopeia and the Southern Cross.',
    q: 'Which star pattern is it?',
    run: 'Off to find out\u2026', more: 'And a question about the stars:',
    at: 'the star patterns board'
  });
  GG.tableBase(SET, { label: ['STARS', 'star patterns board'], prompt: ['Tap to look at the star patterns', 'Tap to look at today\u2019s star cards'], spot: [317, 300, -1180, 14, true, 2], key: 'starpatterns', pre: 'uu', hint: 'Near here there is a star patterns board. Is each card about Orion, the Plough, Cassiopeia or the Southern Cross?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a dark sky and three stars in a row on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#26304c'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#141c38'; c.fillRect(-15, -47, 30, 28);
      c.fillStyle = '#fffbe8'; circ(c, -7, -29, 1.8); circ(c, 0, -33, 1.8); circ(c, 7, -37, 1.8); circ(c, -9, -42, 1.4); circ(c, 9, -24, 1.4);
    }], draw: ['uu-stage', GG.dr.scene(SET, 'screen-starpatterns', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
