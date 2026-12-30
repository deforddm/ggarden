/* Guin's Garden - v1.450: Uyuni, Bonneville, Etosha or Lake Eyre?

   A board of four salt flats, flat open lands covered with salt, where
   water once stood: Salar de Uyuni in Bolivia, the Bonneville Salt Flats
   in Utah, Etosha Pan in Namibia and Lake Eyre in Australia. Each day
   three cards come up, each about one of them, and she says which it is
   about. On the board on the right, the card's one comes to life in its
   little window: rain lies on Uyuni in a still sheet and the sky shows in
   it as in a mirror, a racing car speeds across the white Bonneville
   flats, Etosha Pan fills with a shallow lake and flamingos come, or
   pelicans fly in to Lake Eyre when it holds water.

   Sources (Wikipedia, Salt flat, Salar de Uyuni, Bonneville Salt Flats,
   Etosha Pan and Kati Thanda-Lake Eyre):
   - a salt flat: a flat, open expanse of ground covered with salt and
     other minerals, usually shining white under the sun, found in
     deserts; it forms as a pool of water, such as a lake, evaporates;
   - Salar de Uyuni: the largest salt flat in the world, about 10,582
     square kilometres, in south-western Bolivia, 3,656 m above sea level;
     a thin layer of still water turns it into the world's largest mirror;
     its large area, clear skies and flatness make it ideal for
     calibrating the altimeters of satellites; every November it is the
     breeding ground of three South American species of flamingo; many
     hotels near it are built almost entirely (walls, roof, furniture) of
     salt blocks cut from it;
   - the Bonneville Salt Flats: a salt pan in north-western Utah, a
     remnant of the ice-age (Pleistocene) Lake Bonneville, the largest of
     many salt flats west of the Great Salt Lake; its crust is almost
     1.5 m thick at the centre; motor racing has taken place there, on the
     part called the Bonneville Speedway, since 1914; freezing and thawing
     brackish water leaves hexagon patterns in it;
   - Etosha Pan: a dry lakebed 120 km long, about 4,800 square
     kilometres, entirely inside the Etosha National Park in northern
     Namibia; Etosha means Great White Place in Oshindonga; its surface is
     white and greenish; in particularly good rainy seasons it becomes a
     shallow lake about 10 cm deep, the breeding ground for flamingos,
     which arrive in their thousands, and great white pelicans;
   - Kati Thanda-Lake Eyre: the lowest natural point in Australia, about
     15 m below sea level, is in it; when full it is the largest lake in
     Australia, up to 9,500 square kilometres, but it is most often empty,
     and was completely filled only three times between 1860 and June
     2025; in its flood of 1989 and 1990, about 200,000 pelicans, 80 per
     cent of Australia's pelicans, came to it; its salt crust is up to
     50 cm thick.

   Other files: index.html (#screen-saltflats), css/style.css (#yf-stage),
   src/data/changelog.js and the notebook's topic list (Landscapes, with
   salt flats). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(62,90,86,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11355;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'uyu', name: 'Salar de Uyuni', short: 'Salar de Uyuni', secret: 'In Bolivia' },
    { id: 'bon', name: 'Bonneville', short: 'Bonneville', secret: 'In Utah' },
    { id: 'eto', name: 'Etosha Pan', short: 'Etosha Pan', secret: 'In Namibia' },
    { id: 'eyr', name: 'Lake Eyre', short: 'Lake Eyre', secret: 'In Australia' }
  ];
  var CARDS = [
    { id: 'biggestflat', k: 'uyu', name: '10,582 square km', ask: 'It is the biggest salt flat in the world, about 10,582 square kilometres, high in the mountains.',
      says: 'Salar de Uyuni! It lies 3,656 metres above the sea, in Bolivia.' },
    { id: 'bigmirror', k: 'uyu', name: 'A giant mirror', ask: 'A thin layer of still water turns it into the biggest mirror in the world.',
      says: 'Salar de Uyuni! It is so big and flat that it is used to check the instruments on satellites.' },
    { id: 'salthotels', k: 'uyu', name: 'Hotels of salt', ask: 'Some hotels near it are built almost all of salt blocks cut from it: their walls, roofs and furniture.',
      says: 'Salar de Uyuni! Every November, three kinds of flamingo raise their young there.' },
    { id: 'since1914', k: 'bon', name: 'Racing since 1914', ask: 'Cars have raced across a part of it called the Speedway since 1914.',
      says: 'Bonneville! It is in Utah, in the United States.' },
    { id: 'icelake', k: 'bon', name: 'An ice age lake', ask: 'It is what is left of a huge lake from the last ice age.',
      says: 'Bonneville! It is the biggest of many salt flats west of the Great Salt Lake.' },
    { id: 'sixsides', k: 'bon', name: 'Six-sided shapes', ask: 'When the salty water on it freezes and thaws, it can leave patterns of six-sided shapes in its crust.',
      says: 'Bonneville! Its salt crust is almost 1.5 metres thick in the middle.' },
    { id: 'greatwhite', k: 'eto', name: 'Great White Place', ask: 'Its name means Great White Place, in the Oshindonga language.',
      says: 'Etosha Pan! Its white ground has a greenish look, from tiny algae.' },
    { id: 'inapark', k: 'eto', name: 'Inside a park', ask: 'It is 120 kilometres long, and lies wholly inside a national park in northern Namibia.',
      says: 'Etosha Pan! It covers about 4,800 square kilometres.' },
    { id: 'tencm', k: 'eto', name: 'Ten centimetres deep', ask: 'In a very good rainy season it turns into a shallow lake, only about 10 centimetres deep.',
      says: 'Etosha Pan! Flamingos and great white pelicans then come there in their thousands.' },
    { id: 'lowestpoint', k: 'eyr', name: 'The lowest point', ask: 'The lowest natural point in Australia is in it, about 15 metres below sea level.',
      says: 'Lake Eyre! It is also called Kati Thanda.' },
    { id: 'fullthrice', k: 'eyr', name: 'Full three times', ask: 'It is most often empty, and filled right up only three times between 1860 and 2025.',
      says: 'Lake Eyre! When it is full, it is the biggest lake in Australia.' },
    { id: 'pelicans', k: 'eyr', name: '200,000 pelicans', ask: 'When it held water in 1989 and 1990, about 200,000 pelicans came to it.',
      says: 'Lake Eyre! That was about 80 per cent of all the pelicans in Australia.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'bigq', q: 'Which is the biggest salt flat in the world?',
      opts: ['Salar de Uyuni', 'Bonneville', 'Etosha Pan'], right: 0,
      why: 'Salar de Uyuni, in Bolivia, is the biggest salt flat in the world.' },
    { id: 'mirrorq', q: 'What does a thin layer of still water turn Salar de Uyuni into?',
      opts: ['A giant mirror', 'A forest', 'A sand dune'], right: 0,
      why: 'A thin layer of still water turns Salar de Uyuni into the biggest mirror in the world.' },
    { id: 'raceq', q: 'What has raced across the Bonneville Salt Flats since 1914?',
      opts: ['Cars', 'Horses', 'Camels'], right: 0,
      why: 'Cars have raced across the Bonneville Salt Flats, on a part called the Speedway, since 1914.' },
    { id: 'icelakeq', q: 'The Bonneville Salt Flats are what is left of a huge lake from when?',
      opts: ['The last ice age', 'Last year', 'The time of the dinosaurs'], right: 0,
      why: 'The Bonneville Salt Flats are what is left of Lake Bonneville, a huge lake from the last ice age.' },
    { id: 'nameq', q: 'What does the name Etosha mean?',
      opts: ['Great White Place', 'Land of Rivers', 'Tall Grass'], right: 0,
      why: 'Etosha means Great White Place, in the Oshindonga language.' },
    { id: 'deepq', q: 'About how deep is the lake on Etosha Pan in a very good rainy season?',
      opts: ['10 centimetres', '1,000 metres', '100 kilometres'], right: 0,
      why: 'In a very good rainy season, Etosha Pan turns into a shallow lake about 10 centimetres deep.' },
    { id: 'lowq', q: 'How far below sea level is the lowest point in Lake Eyre?',
      opts: ['About 15 metres', 'About 1 metre', 'About 500 metres'], right: 0,
      why: 'The lowest natural point in Australia, in Lake Eyre, is about 15 metres below sea level.' },
    { id: 'pelq', q: 'About how many pelicans came to Lake Eyre when it held water in 1989 and 1990?',
      opts: ['200,000', '200', '20'], right: 0,
      why: 'About 200,000 pelicans came to Lake Eyre in 1989 and 1990, about 80 per cent of all the pelicans in Australia.' }
  ];
  GG.SALTFLATS_FACTS = [
    'A salt flat is a flat, open land covered with salt, usually shining white in the sun. It forms where a lake in a desert dries up.',
    'Salar de Uyuni, in Bolivia, is the biggest salt flat in the world, about 10,582 square kilometres, and 3,656 metres above the sea.',
    'A thin layer of still water turns Salar de Uyuni into the biggest mirror in the world.',
    'Salar de Uyuni is so big and flat, under such clear skies, that it is used to check the instruments on satellites.',
    'Some hotels near Salar de Uyuni are built almost all of salt blocks cut from it, even their furniture.',
    'The Bonneville Salt Flats, in Utah, are what is left of Lake Bonneville, a huge lake from the last ice age.',
    'Cars have raced across the Bonneville Salt Flats, on a part called the Speedway, since 1914.',
    'When the salty water on the Bonneville Salt Flats freezes and thaws, it can leave six-sided shapes in its crust.',
    'Etosha Pan, in Namibia, is 120 kilometres long. Its name means Great White Place, in the Oshindonga language.',
    'In a very good rainy season, Etosha Pan turns into a shallow lake about 10 centimetres deep, and flamingos and pelicans come in their thousands.',
    'The lowest natural point in Australia, about 15 metres below sea level, is in Lake Eyre, also called Kati Thanda.',
    'Lake Eyre is most often empty, but when it is full it is the biggest lake in Australia. About 200,000 pelicans came to it in 1989 and 1990.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#6fb0e4', SKY1 = '#cfe6f6', SALT = '#f4f2ec', SALTD = '#dcd8ce', SALTL = '#ffffff', HILL = '#9a8a9c', HILLD = '#7e6e84',
    WATER = '#9cc8e8', PINK = '#f08aa8', PINKD = '#d8607e', GRASS = '#c8b870', GRASSD = '#a89a54', TREE = '#6a8a3a', SALTPAN = '#eef0e2';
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
  /* a little steady wobble, the same each time, from a number */
  function jit(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath();
  }
  /* a salt flat under a blue sky, its horizon at gy, with low hills far
     off; its white salt fading a little towards the horizon */
  function flat(c, x, y, w, h, gy, hills) {
    backdrop(c, x, y, w, gy - y, SKY0, SKY1);
    if (hills !== false) {
      c.fillStyle = HILL; c.beginPath(); c.moveTo(x, gy);
      for (var i = 0; i <= 8; i++) c.lineTo(x + w * i / 8, gy - (4 + jit(i + 2) * 10) * h / 248);
      c.lineTo(x + w, gy); c.closePath(); c.fill();
    }
    backdrop(c, x, gy, w, y + h - gy, SALTD, SALTL);
  }
  /* soft white clouds, at (x, y), s big */
  function cloud(c, x, y, s) {
    c.fillStyle = 'rgba(255,255,255,0.92)';
    ell(c, x, y, 16 * s, 6 * s); ell(c, x - 9 * s, y + 1 * s, 9 * s, 5 * s); ell(c, x + 10 * s, y + 1.5 * s, 9 * s, 4.5 * s); ell(c, x + 2 * s, y - 4 * s, 9 * s, 5 * s);
  }
  /* a long, low racing car, s big, its nose at the right, its wheels on
     (x, y) */
  function car(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = 'rgba(80,70,60,0.18)'; ell(c, 0, 1, 30, 2.4);
    c.fillStyle = '#2a7ad0';
    c.beginPath(); c.moveTo(-30, -5); c.lineTo(-30, -11); c.lineTo(-22, -9); c.quadraticCurveTo(0, -14, 20, -9); c.quadraticCurveTo(32, -6, 31, -3); c.quadraticCurveTo(10, -1, -30, -2); c.closePath(); c.fill();
    c.fillStyle = '#e8eef6'; c.beginPath(); c.moveTo(-2, -12); c.quadraticCurveTo(4, -16, 10, -11.6); c.closePath(); c.fill();
    c.fillStyle = '#ffd84a'; c.fillRect(-18, -8, 22, 1.6);
    c.fillStyle = '#2e3440'; circ(c, -18, -2, 3.2); circ(c, 20, -2, 3.2);
    c.fillStyle = '#9aa0aa'; circ(c, -18, -2, 1.2); circ(c, 20, -2, 1.2);
    c.restore();
  }
  /* a pink flamingo standing on one leg, s big, its foot at (x, y),
     facing right (or left, with flip) */
  function flamingo(c, x, y, s, flip) {
    c.save(); c.translate(x, y); c.scale(flip ? -s : s, s);
    nib(c, PINKD, 1.1); sline(c, 0, 0, 0, -14); sline(c, 0, -9, 3, -7); sline(c, 3, -7, 0.5, -5.5);
    c.fillStyle = PINK; ell(c, -1, -17, 6.5, 3.6, -0.15);
    c.fillStyle = PINKD; ell(c, -3.5, -17.5, 3.6, 2, -0.2);
    nib(c, PINK, 1.8); c.beginPath(); c.moveTo(3.5, -18); c.bezierCurveTo(8, -21, 2, -27, 5, -31); c.stroke();
    c.fillStyle = PINK; circ(c, 5.6, -31.5, 1.8);
    nib(c, '#f6f0e8', 1.2); c.beginPath(); c.moveTo(7, -31.6); c.quadraticCurveTo(9, -31, 8.6, -29.2); c.stroke();
    nib(c, '#2e3440', 1.2); c.beginPath(); c.moveTo(8.6, -29.6); c.lineTo(8.2, -28.4); c.stroke();
    c.restore();
  }
  /* a pelican flying, s big, at (x, y), facing left, its wings beating
     with w (-1 to 1) */
  function pelican(c, x, y, s, w) {
    c.save(); c.translate(x, y); c.scale(s, s);
    var up = (w || 0) * 7;
    c.fillStyle = '#f6f6f2';
    c.beginPath(); c.moveTo(-3, -1); c.quadraticCurveTo(4, -6 - up, 15, -4 - up * 1.4); c.lineTo(9, 0); c.closePath(); c.fill();
    c.fillStyle = '#2e3440'; c.beginPath(); c.moveTo(11, -2.6 - up * 1.2); c.lineTo(15, -4 - up * 1.4); c.lineTo(10.5, -0.6); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; ell(c, 0, 0, 9, 3.4);
    c.fillStyle = '#ffffff'; circ(c, -9, -2.4, 2.8);
    c.fillStyle = '#f2b84a'; c.beginPath(); c.moveTo(-11, -3); c.lineTo(-24, -1.6); c.quadraticCurveTo(-17, 2.6, -10, -0.4); c.closePath(); c.fill();
    c.fillStyle = '#f6f6f2';
    c.beginPath(); c.moveTo(-2, 0); c.quadraticCurveTo(2, -5 + up, 8, -6 + up * 1.6); c.lineTo(5, 1); c.closePath(); c.fill();
    c.fillStyle = '#e8e4dc'; c.beginPath(); c.moveTo(8, 0); c.lineTo(13, 1.6); c.lineTo(8, 2.4); c.closePath(); c.fill();
    c.restore();
  }
  /* a thorn tree of the savanna, its foot at (x, y), s big */
  function acacia(c, x, y, s) {
    nib(c, '#6a5038', 2 * s); sline(c, x, y, x, y - 14 * s); sline(c, x, y - 10 * s, x - 6 * s, y - 16 * s); sline(c, x, y - 10 * s, x + 7 * s, y - 16 * s);
    c.fillStyle = TREE; ell(c, x, y - 18 * s, 15 * s, 4.4 * s);
    c.fillStyle = 'rgba(255,255,255,0.14)'; ell(c, x - 3 * s, y - 19.6 * s, 9 * s, 1.8 * s);
  }
  /* a six-sided shape of raised salt, its middle at (x, y), r across,
     squashed to lie flat */
  function hexRidge(c, x, y, r) {
    c.beginPath();
    for (var i = 0; i <= 6; i++) { var a = i / 6 * TAU + Math.PI / 6, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * 0.45; if (i) c.lineTo(px, py); else c.moveTo(px, py); }
    c.stroke();
  }
  /* the salt's crust of six-sided ridges, seen across the flat from its
     horizon at gy to the bottom at y1: small and squashed far off, bigger
     near by */
  function crust(c, x, w, gy, y1, col, lw) {
    nib(c, col, lw || 1.2);
    var rows = 6;
    for (var i = 0; i < rows; i++) {
      var q = (i + 1) / rows, yy = gy + (y1 - gy) * q * q, r = 6 + 40 * q * q;
      for (var xx = x - r + (i % 2) * r; xx < x + w + r; xx += r * 2.1) hexRidge(c, xx, yy, r);
    }
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'biggestflat') {
      flat(c, 18, 54, 184, 248, 168);
      cloud(c, 150, 120, 1.1);
      c.save(); c.beginPath(); c.rect(18, 168, 184, 134); c.clip();
      crust(c, 18, 184, 168, 330, 'rgba(196,190,178,0.55)', 1.2);
      c.restore();
      box(c, 'the biggest one', 110, 92, 160);
      tag(c, '10,582 square km', 110, 282);
    } else if (id === 'bigmirror') {
      /* the sky above, and the same sky again in the still water below */
      backdrop(c, 18, 54, 184, 124, SKY0, SKY1);
      backdrop(c, 18, 178, 184, 124, SKY1, SKY0);
      cloud(c, 70, 100, 1.2); cloud(c, 150, 130, 0.9);
      c.save(); c.translate(0, 356); c.scale(1, -1); cloud(c, 70, 100, 1.2); cloud(c, 150, 130, 0.9); c.restore();
      c.fillStyle = HILL; c.beginPath(); c.moveTo(18, 178); c.lineTo(50, 168); c.lineTo(80, 174); c.lineTo(120, 164); c.lineTo(160, 172); c.lineTo(202, 166); c.lineTo(202, 178); c.closePath(); c.fill();
      c.fillStyle = 'rgba(154,138,156,0.6)'; c.beginPath(); c.moveTo(18, 178); c.lineTo(50, 188); c.lineTo(80, 182); c.lineTo(120, 192); c.lineTo(160, 184); c.lineTo(202, 190); c.lineTo(202, 178); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(18, 177, 184, 1.5);
      tag(c, 'a giant mirror', 110, 282);
    } else if (id === 'salthotels') {
      flat(c, 18, 54, 184, 248, 176);
      /* a little hotel built of white salt blocks */
      c.fillStyle = '#ece6d8'; c.fillRect(48, 150, 124, 82);
      nib(c, 'rgba(180,170,150,0.8)', 1.2);
      for (i = 0; i < 6; i++) { var by = 150 + i * 14; sline(c, 48, by, 172, by); for (var bx = 48 + (i % 2 ? 0 : 15); bx < 172; bx += 30) sline(c, bx, by, bx, by + 14); }
      c.fillStyle = '#dcd2bc'; c.beginPath(); c.moveTo(42, 152); c.lineTo(110, 118); c.lineTo(178, 152); c.closePath(); c.fill();
      c.fillStyle = '#8a6a4a'; rr(c, 98, 196, 24, 36, 10); c.fill();
      c.fillStyle = '#a8d0ec'; c.fillRect(62, 172, 20, 16); c.fillRect(138, 172, 20, 16);
      tag(c, 'hotels of salt', 110, 282);
    } else if (id === 'since1914') {
      flat(c, 18, 54, 184, 248, 160);
      c.fillStyle = 'rgba(240,236,226,0.85)'; ell(c, 58, 214, 44, 9); ell(c, 28, 210, 26, 7);
      car(c, 124, 222, 1.7);
      box(c, '1914', 110, 92, 80);
      tag(c, 'racing since 1914', 110, 282);
    } else if (id === 'icelake') {
      /* long ago: a huge lake among snowy mountains */
      backdrop(c, 18, 54, 184, 248, '#a8cce8', '#e4f0f8');
      c.fillStyle = HILLD; c.beginPath(); c.moveTo(18, 190); c.lineTo(44, 132); c.lineTo(70, 170); c.lineTo(104, 120); c.lineTo(140, 168); c.lineTo(172, 128); c.lineTo(202, 176); c.lineTo(202, 200); c.lineTo(18, 200); c.closePath(); c.fill();
      c.fillStyle = '#ffffff';
      [[44, 132], [104, 120], [172, 128]].forEach(function (p) { c.beginPath(); c.moveTo(p[0] - 9, p[1] + 14); c.lineTo(p[0], p[1]); c.lineTo(p[0] + 9, p[1] + 14); c.closePath(); c.fill(); });
      backdrop(c, 18, 190, 184, 112, '#5a9ad0', '#3e7ab4');
      c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(40, 214, 60, 2); c.fillRect(120, 236, 50, 2);
      box(c, 'the last ice age', 110, 88, 170);
      tag(c, 'an ice age lake', 110, 282);
    } else if (id === 'sixsides') {
      flat(c, 18, 54, 184, 248, 132);
      /* the crust's ridges meet in a net of six-sided shapes, seen lying
         flat on the ground */
      c.save(); c.beginPath(); c.rect(18, 132, 184, 170); c.clip();
      c.translate(0, 132); c.scale(1, 0.5);
      [['#ffffff', 5, 0], ['rgba(170,164,150,0.6)', 1.4, 2.5]].forEach(function (st) {
        nib(c, st[0], st[1]);
        for (var row = 0; row < 12; row++) for (var col = 0; col < 6; col++) {
          var R = 26, hx = 18 + col * R * 1.732 + (row % 2) * R * 0.866 - 10, hy = row * R * 1.5 + st[2];
          c.beginPath();
          for (var k = 0; k <= 6; k++) { var an = k / 6 * TAU + Math.PI / 6; if (k) c.lineTo(hx + Math.cos(an) * R, hy + Math.sin(an) * R); else c.moveTo(hx + Math.cos(an) * R, hy + Math.sin(an) * R); }
          c.stroke();
        }
      });
      c.restore();
      tag(c, 'six-sided shapes', 110, 282);
    } else if (id === 'greatwhite') {
      backdrop(c, 18, 54, 184, 112, '#8ac0ea', '#d8ecf8');
      c.fillStyle = 'rgba(255,240,180,0.9)'; circ(c, 160, 90, 12);
      backdrop(c, 18, 166, 184, 136, SALTPAN, '#ffffff');
      c.fillStyle = 'rgba(160,190,150,0.25)'; ell(c, 70, 200, 50, 6); ell(c, 150, 230, 44, 5);
      acacia(c, 34, 168, 0.8); acacia(c, 190, 167, 0.6);
      box(c, 'Great White Place', 110, 118, 184);
      tag(c, 'Great White Place', 110, 282);
    } else if (id === 'inapark') {
      backdrop(c, 18, 54, 184, 90, '#8ac0ea', '#d8ecf8');
      c.fillStyle = SALTPAN; c.fillRect(18, 144, 184, 30);
      backdrop(c, 18, 174, 184, 128, GRASS, GRASSD);
      acacia(c, 54, 214, 1.5); acacia(c, 160, 226, 1.2); acacia(c, 108, 186, 0.7);
      box(c, '120 km long', 110, 92, 130);
      tag(c, 'inside a park', 110, 282);
    } else if (id === 'tencm') {
      backdrop(c, 18, 54, 184, 100, '#8ac0ea', '#d8ecf8');
      backdrop(c, 18, 154, 184, 148, '#a8d0ec', '#cce4f4');
      c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(30, 180, 70, 2); c.fillRect(120, 210, 60, 2); c.fillRect(50, 250, 80, 2);
      [[60, 226, 2.4, 0], [106, 236, 2.6, 1], [150, 222, 2.2, 0]].forEach(function (f) { flamingo(c, f[0], f[1], f[2], f[3]); c.fillStyle = 'rgba(240,138,168,0.25)'; ell(c, f[0], f[1] + 6, 12, 2.4); });
      box(c, '10 cm deep', 110, 92, 120);
      tag(c, 'ten centimetres deep', 110, 282);
    } else if (id === 'lowestpoint') {
      backdrop(c, 18, 54, 184, 248, '#8ac0ea', '#d8ecf8');
      c.fillStyle = '#c8a878'; c.beginPath(); c.moveTo(18, 170); c.lineTo(60, 172); c.quadraticCurveTo(110, 240, 160, 172); c.lineTo(202, 170); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = SALT; c.beginPath(); c.moveTo(78, 196); c.quadraticCurveTo(110, 222, 142, 196); c.closePath(); c.fill();
      nib(c, '#3e7ab4', 2.4); c.setLineDash([7, 5]); sline(c, 18, 170, 202, 170); c.setLineDash([]);
      box(c, 'sea level', 110, 142, 110);
      box(c, '15 m below', 110, 238, 126);
      tag(c, 'the lowest point', 110, 282);
    } else if (id === 'fullthrice') {
      backdrop(c, 18, 54, 184, 108, '#8ac0ea', '#d8ecf8');
      c.fillStyle = '#c8a878'; c.fillRect(18, 162, 184, 140);
      c.fillStyle = '#4a8ac8'; ell(c, 110, 222, 92, 46);
      c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, 90, 210, 40, 4);
      box(c, 'full 3 times', 110, 98, 140);
      tag(c, 'full three times', 110, 282);
    } else if (id === 'pelicans') {
      backdrop(c, 18, 54, 184, 150, '#8ac0ea', '#d8ecf8');
      backdrop(c, 18, 204, 184, 98, '#6aa4d8', '#4a8ac8');
      [[60, 110, 1.6, 0.6], [130, 90, 1.4, -0.4], [170, 140, 1.2, 0.2], [90, 160, 1.3, -0.8], [150, 186, 1.1, 0.9]].forEach(function (p) { pelican(c, p[0], p[1], p[2], p[3]); });
      [[50, 236], [100, 248], [150, 232]].forEach(function (p) { c.fillStyle = '#ffffff'; ell(c, p[0], p[1], 10, 3.6); c.fillStyle = '#ffffff'; circ(c, p[0] - 8, p[1] - 5, 2.6); c.fillStyle = '#f2b84a'; c.beginPath(); c.moveTo(p[0] - 10, p[1] - 6); c.lineTo(p[0] - 22, p[1] - 3); c.quadraticCurveTo(p[0] - 15, p[1] + 1, p[0] - 9, p[1] - 3); c.closePath(); c.fill(); });
      tag(c, '200,000 pelicans', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#3e5a56';
  var IX = { uyu: 238, bon: 284, eto: 330, eyr: 376 }, IY = 86;
  var WX = { uyu: 222, bon: 310, eto: 222, eyr: 310 }, WY = { uyu: 140, bon: 140, eto: 206, eyr: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* the still water spreading over Uyuni, and the sky showing in it: how
     far across, 0 to 1 */
  function mirroring(f) { var u = clamp(+f || 0, 0, 1); return ease(clamp((u - 0.1) / 0.55, 0, 1)); }
  /* the racing car speeding across Bonneville: how far along, 0 to 1 */
  function racing(f) { var u = clamp(+f || 0, 0, 1); return clamp((u - 0.1) / 0.7, 0, 1); }
  /* Etosha Pan filling and the flamingos coming: how many of its three
     flamingos have come (the water comes first) */
  function filling(f) { var u = clamp(+f || 0, 0, 1); return Math.min(3, Math.floor(3 * clamp((u - 0.35) / 0.45, 0, 1) + 1e-9)); }
  /* the pelicans flying in to Lake Eyre: how far, 0 to 1 */
  function flying(f) { var u = clamp(+f || 0, 0, 1); return ease(clamp((u - 0.1) / 0.65, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0.99, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'uyu') {
      flat(c, x, y, WW, WH, y + 28, false);
      cloud(c, x + 26, y + 12, 0.5); cloud(c, x + 62, y + 18, 0.4);
      var m = mirroring(f), mw = WW * m;
      if (mw > 0.5) {
        c.save(); c.beginPath(); c.rect(x, y + 28, mw, WH - 28); c.clip();
        backdrop(c, x, y + 28, WW, WH - 28, SKY1, SKY0);
        c.translate(0, 2 * (y + 28)); c.scale(1, -1); cloud(c, x + 26, y + 12, 0.5); cloud(c, x + 62, y + 18, 0.4);
        c.restore();
        c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(x, y + 27.5, mw, 1);
      }
    } else if (k === 'bon') {
      flat(c, x, y, WW, WH, y + 24);
      var r = racing(f), cx = x - 20 + r * (WW + 40);
      if (lit && r > 0 && r < 1) { c.fillStyle = 'rgba(240,236,226,0.9)'; ell(c, cx - 22, y + 46, 18, 4); }
      car(c, lit ? cx : x + 46, y + 48, 0.7);
    } else if (k === 'eto') {
      backdrop(c, x, y, WW, 24, '#8ac0ea', '#d8ecf8');
      backdrop(c, x, y + 24, WW, WH - 24, SALTPAN, '#ffffff');
      acacia(c, x + 8, y + 25, 0.35); acacia(c, x + 76, y + 25, 0.3);
      var wl = lit ? clamp(f / 0.3, 0, 1) : 1;
      c.fillStyle = 'rgba(140,196,236,' + (0.75 * wl) + ')'; c.fillRect(x, y + 27, WW, WH - 27);
      var n = lit ? filling(f) : 3;
      [[x + 22, y + 52, 0], [x + 44, y + 56, 1], [x + 64, y + 50, 0]].slice(0, n).forEach(function (p) { flamingo(c, p[0], p[1], 0.8, p[2]); });
    } else {
      backdrop(c, x, y, WW, 30, '#8ac0ea', '#d8ecf8');
      backdrop(c, x, y + 30, WW, WH - 30, '#6aa4d8', '#4a8ac8');
      var g = lit ? flying(f) : 1;
      [[12, 14, 0], [38, 8, 1.7], [62, 18, 3.1]].forEach(function (p, j) {
        var px = x + p[0] + (1 - g) * (WW + 10), py = y + p[1] + g * 6;
        pelican(c, px, py, 0.6, lit ? Math.sin(t * 7 + p[2]) * 0.7 : 0.3);
      });
    }
    c.restore();
  }
  var SAY = { uyu: 'a giant mirror', bon: 'cars race across it', eto: 'flamingos come', eyr: 'pelicans fly in' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-saltflats', BG, 0.6, function (e2) {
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
    if (k === 'uyu') { backdrop(c, x - 15, y - 15, 30, 15, SKY0, SKY1); backdrop(c, x - 15, y, 30, 15, SKY1, SKY0); cloud(c, x - 3, y - 7, 0.3); c.save(); c.translate(0, 2 * y); c.scale(1, -1); cloud(c, x - 3, y - 7, 0.3); c.restore(); }
    else if (k === 'bon') { flat(c, x - 15, y - 15, 30, 30, y - 2); car(c, x + 2, y + 7, 0.36); }
    else if (k === 'eto') { backdrop(c, x - 15, y - 15, 30, 13, '#8ac0ea', '#d8ecf8'); c.fillStyle = '#b0d6f0'; c.fillRect(x - 15, y - 2, 30, 17); flamingo(c, x, y + 10, 0.5, 0); }
    else { backdrop(c, x - 15, y - 15, 30, 30, '#8ac0ea', '#d8ecf8'); c.fillStyle = '#6aa4d8'; c.fillRect(x - 15, y + 5, 30, 10); pelican(c, x + 1, y - 2, 0.55, 0.5); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which salt flat is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.SaltFlats = GG.dr.kit('saltflats', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.mirroring = mirroring; SET.racing = racing; SET.filling = filling; SET.flying = flying;
  GG.pickTable(SET, {
    key: 'saltflats', pre: 'yf', per: PER_DAY, order: order, qs: QS, facts: GG.SALTFLATS_FACTS, next: 'nextCard',
    intro: 'Salar de Uyuni, Bonneville, Etosha Pan and Lake Eyre are four salt flats: flat, open lands covered with salt, where water once stood.',
    q: 'Which salt flat is it?',
    run: 'Off to find out\u2026', more: 'And a question about salt flats:',
    at: 'the salt flats board'
  });
  GG.tableBase(SET, { label: ['SALT FLATS', 'salt flats board'], prompt: ['Tap to look at the salt flats board', 'Tap to look at today\u2019s salt flats cards'], spot: [377, 300, -1180, 14, true, 2], key: 'saltflats', pre: 'yf', hint: 'Near here there is a salt flats board. Is each card about Salar de Uyuni, Bonneville, Etosha Pan or Lake Eyre?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a white salt flat under a blue sky on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = SKY1; c.fillRect(-14, -47, 28, 13);
      c.fillStyle = HILL; c.fillRect(-14, -35, 28, 2);
      c.fillStyle = SALT; c.fillRect(-14, -33, 28, 14);
      c.fillStyle = 'rgba(200,196,186,0.8)'; c.fillRect(-14, -28, 28, 1); c.fillRect(-14, -23, 28, 1);
    }], draw: ['yf-stage', GG.dr.scene(SET, 'screen-saltflats', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
