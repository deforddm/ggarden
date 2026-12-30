/* Guin's Garden - v1.442: Geode, concretion, fulgurite or desert rose?

   A board of four rocks that form in surprising ways: geodes, concretions,
   fulgurites and desert roses. Each day three cards come up, each about
   one of them, and she says which it is about. On the board on the right,
   the card's one forms in its little window: a round rock splits open to
   show crystals inside, a round lump grows in layers of mud, lightning
   strikes sand and leaves a branching tube of glass below, or a salty
   pool dries up and crystal petals fan open.

   Sources (Wikipedia, Geode, Concretion, Fulgurite and Desert rose
   (crystal)):
   - geodes: hollow, roughly round rocks with mineral matter, often
     crystals, inside; from the Ancient Greek for earth-like; they can form
     in gas bubbles in lava; quartz (white, or purple as amethyst), calcite
     or celestite; a geode in Spain, 8.0 by 1.8 by 1.7 metres, was once the
     largest known crystal cave;
   - concretions: a hard, compact mass formed as mineral cement fills the
     spaces between grains, in sedimentary rock or soil; from the Latin con
     (together) and crescere (to grow); often round or egg-shaped; taken for
     dinosaur eggs and fossils; the Moeraki Boulders in New Zealand are as
     much as 3 metres across;
   - fulgurites: tubes or masses of fused sand, soil or rock, formed when
     lightning strikes the ground; from the Latin fulgur, lightning; often
     called fossilised lightning; branching glassy tubes like roots; from
     white to black; one of the longest found was a little over 4.9 metres
     long, in northern Florida;
   - desert roses: rose-like clusters of gypsum or baryte crystals, with
     many sand grains inside; flat crystals fanning open; they form in dry,
     sandy places, such as a shallow salt basin drying up; also called sand
     roses and rose rocks; the official rock of Oklahoma since 1968.
   (The rock collection has one line on desert roses, and the rock types
   board has obsidian and pumice; no board has these four, so this board
   keeps to them.)

   Other files: index.html (#screen-oddrocks), css/style.css (#xx-stage),
   src/data/changelog.js and the notebook's topic list (Rocks and the
   Earth, with rock marks). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(78,66,56,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11115;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'geo', name: 'Geode', short: 'Geode', secret: 'Hollow, with crystals' },
    { id: 'con', name: 'Concretion', short: 'Concretion', secret: 'Grows in the mud' },
    { id: 'ful', name: 'Fulgurite', short: 'Fulgurite', secret: 'Made by lightning' },
    { id: 'des', name: 'Desert rose', short: 'Desert rose', secret: 'Petals of crystal' }
  ];
  var CARDS = [
    { id: 'earthlike', k: 'geo', name: 'Earth-like', ask: 'Its name comes from the Ancient Greek for earth-like, and it is a hollow, roundish rock.',
      says: 'Geode! Crystals often line the inside.' },
    { id: 'gasbubble', k: 'geo', name: 'In a gas bubble', ask: 'It can form in a gas bubble left in lava, which slowly fills with crystals.',
      says: 'Geode! Quartz, amethyst and calcite are common inside.' },
    { id: 'crystalcave', k: 'geo', name: 'A crystal cave', ask: 'One found in Spain is 8 metres long, and was once the largest crystal cave known.',
      says: 'Geode! It measures 8 by 1.8 by 1.7 metres.' },
    { id: 'growtogether', k: 'con', name: 'Grown together', ask: 'Its name comes from Latin words meaning to grow together, as mineral cement binds grains of mud or sand.',
      says: 'Concretion! It forms in layers of sediment.' },
    { id: 'bigboulders', k: 'con', name: 'Big round boulders', ask: 'On a beach in New Zealand, the Moeraki Boulders are huge ones, up to 3 metres across.',
      says: 'Concretion! Cracks inside them are filled with calcite.' },
    { id: 'notanegg', k: 'con', name: 'Not an egg', ask: 'Because they are often round or egg-shaped, people have taken them for dinosaur eggs.',
      says: 'Concretion! Others have been taken for fossils.' },
    { id: 'struck', k: 'ful', name: 'Lightning strikes', ask: 'It forms when lightning strikes the ground and melts the sand into glass.',
      says: 'Fulgurite! Its name comes from fulgur, the Latin for lightning.' },
    { id: 'fossilflash', k: 'ful', name: 'Fossilised lightning', ask: 'It is often called fossilised lightning, and its glassy tubes branch like roots.',
      says: 'Fulgurite! Most are somewhere between white and black.' },
    { id: 'nearlyfive', k: 'ful', name: 'Nearly 5 metres', ask: 'One of the longest found was a little over 4.9 metres long.',
      says: 'Fulgurite! That one was found in northern Florida.' },
    { id: 'petals', k: 'des', name: 'Crystal petals', ask: 'Flat crystals fan open in clusters, like the petals of a flower.',
      says: 'Desert rose! It is made of gypsum or baryte.' },
    { id: 'saltbasin', k: 'des', name: 'A dried salt basin', ask: 'It forms in dry, sandy places, such as where a shallow, salty basin dries up.',
      says: 'Desert rose! Grains of sand are caught inside its crystals.' },
    { id: 'rockof1968', k: 'des', name: 'Chosen in 1968', ask: 'In 1968 it was chosen as the official rock of Oklahoma, where it is called the rose rock.',
      says: 'Desert rose! It is also called a sand rose.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'geoq', q: 'What does the word geode mean, in Ancient Greek?',
      opts: ['Earth-like', 'Star-like', 'Egg-shaped'], right: 0,
      why: 'Geode comes from the Ancient Greek for earth-like.' },
    { id: 'insideq', q: 'What often lines the inside of a geode?',
      opts: ['Crystals', 'Seaweed', 'Sand grains'], right: 0,
      why: 'Crystals, such as quartz, amethyst and calcite, often line the inside.' },
    { id: 'latinq', q: 'What do the Latin words behind the name concretion mean?',
      opts: ['To grow together', 'To break apart', 'To fall down'], right: 0,
      why: 'Concretion comes from Latin words meaning to grow together.' },
    { id: 'moerakiq', q: 'In which country are the Moeraki Boulders?',
      opts: ['New Zealand', 'Antarctica', 'South Africa'], right: 0,
      why: 'The Moeraki Boulders are on a beach in New Zealand.' },
    { id: 'fulgurq', q: 'What makes a fulgurite?',
      opts: ['Lightning', 'Wind', 'Ice'], right: 0,
      why: 'A fulgurite forms when lightning strikes the ground.' },
    { id: 'longq', q: 'About how long was one of the longest fulgurites ever found?',
      opts: ['About 5 metres', 'About 5 centimetres', 'About 5 kilometres'], right: 0,
      why: 'One of the longest found was a little over 4.9 metres long.' },
    { id: 'roseq', q: 'What is a desert rose made of?',
      opts: ['Gypsum or baryte', 'Petals from flowers', 'Ice crystals'], right: 0,
      why: 'A desert rose is a cluster of gypsum or baryte crystals, with sand grains inside.' },
    { id: 'okq', q: 'Which US state chose the desert rose as its official rock, in 1968?',
      opts: ['Oklahoma', 'Alaska', 'Hawaii'], right: 0,
      why: 'Oklahoma chose it in 1968, and calls it the rose rock.' }
  ];
  GG.ODDROCKS_FACTS = [
    'Geodes, concretions, fulgurites and desert roses are rocks that form in surprising ways.',
    'A geode is a hollow, roundish rock, and its name comes from the Ancient Greek for earth-like.',
    'Geodes can form in gas bubbles left in lava, and crystals of quartz, amethyst or calcite often line the inside.',
    'A geode found in Spain is 8 metres long, and was once the largest crystal cave known.',
    'A concretion is a hard lump that forms as mineral cement binds grains of mud or sand together, and its name means to grow together.',
    'The Moeraki Boulders, on a beach in New Zealand, are concretions up to 3 metres across, with cracks inside filled with calcite.',
    'Because they are often round or egg-shaped, concretions have been taken for dinosaur eggs and fossils.',
    'A fulgurite forms when lightning strikes the ground and melts sand into glass, and fulgur is the Latin for lightning.',
    'Fulgurites are often called fossilised lightning, and their glassy tubes branch like roots.',
    'One of the longest fulgurites found, in northern Florida, was a little over 4.9 metres long.',
    'A desert rose is a cluster of flat gypsum or baryte crystals that fan open like petals, with grains of sand inside.',
    'Desert roses form in dry, sandy places, and in 1968 Oklahoma chose the rose rock as its official rock.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#8ec4ec', SKY1 = '#d4ecf8', SAND = '#e2c896', SANDD = '#c8a870', MUD0 = '#9a7e60', MUD1 = '#8a6e52', MUD2 = '#aa8e6e',
    ROCK = '#8c8478', ROCKD = '#6e675e', ROCKL = '#a69e92', RIM = '#efe8dc', AME = '#8a5cc0', AMEL = '#b48ae0', AMED = '#6a3ea0',
    BALL = '#8e8070', BALLD = '#6e6052', CALC = '#f2ead8', GLASS = '#ece8e0', GLASSD = '#9a9488', BOLT = '#fff6b0',
    ROSE = '#dcb88c', ROSED = '#a8845c', ROSEL = '#f0d6b0', POOL = '#9cc8e4', SALT = '#f6f4ee', BASALT = '#5a5c62', BASALTL = '#74767c';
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
  function arrow(c, x0, y0, x1, y1, col) {
    nib(c, col || GOLD, 3.4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col || GOLD; c.beginPath(); c.moveTo(x1 + Math.cos(a) * 8, y1 + Math.sin(a) * 8); c.lineTo(x1 + Math.cos(a + 2.4) * 10, y1 + Math.sin(a + 2.4) * 10); c.lineTo(x1 + Math.cos(a - 2.4) * 10, y1 + Math.sin(a - 2.4) * 10); c.closePath(); c.fill();
  }
  /* a lumpy round outline, r across, its wobble from seed */
  function blob(c, cx, cy, r, seed, sq) {
    c.beginPath();
    for (var n = 0; n <= 36; n++) {
      var a = n / 36 * TAU, rr = r * (1 + 0.05 * Math.sin(3 * a + seed) + 0.03 * Math.sin(5 * a + seed * 2));
      var px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr * (sq || 1);
      if (!n) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
  }
  /* layers of mud or sand from (x, y), w by h, in bands */
  function layers(c, x, y, w, h, cols) {
    var k = cols || [MUD0, MUD1, MUD2, MUD1], bh = h / k.length;
    k.forEach(function (col, i) { c.fillStyle = col; c.fillRect(x, y + i * bh, w, bh + 0.5); });
    c.fillStyle = 'rgba(255,255,255,0.12)';
    for (var i = 0; i < 40; i++) circ(c, x + jit(i * 2.3) * w, y + jit(i * 4.1) * h, 1.2);
  }
  /* a plain round rock, as a geode looks from outside */
  function plainRock(c, cx, cy, r, seed) {
    c.fillStyle = ROCKD; blob(c, cx, cy + r * 0.04, r, seed || 1, 0.92); c.fill();
    c.fillStyle = ROCK; blob(c, cx - r * 0.04, cy - r * 0.02, r * 0.95, seed || 1, 0.9); c.fill();
    c.fillStyle = ROCKL; ell(c, cx - r * 0.3, cy - r * 0.35, r * 0.35, r * 0.2, -0.4);
    c.fillStyle = 'rgba(70,64,56,0.35)';
    for (var i = 0; i < 9; i++) circ(c, cx + (jit(i * 3 + seed) - 0.5) * r * 1.3, cy + (jit(i * 7 + seed) - 0.5) * r * 1.1, r * 0.04 + 0.6);
  }
  /* a geode cut open and seen face on: a rocky rim, a pale band, and
     crystals filling the middle as little many-sided facets */
  function geodeFace(c, cx, cy, r, seed) {
    var s = seed || 1, i;
    c.fillStyle = ROCKD; blob(c, cx, cy, r, s, 0.92); c.fill();
    c.fillStyle = RIM; blob(c, cx, cy, r * 0.82, s, 0.92); c.fill();
    c.save(); blob(c, cx, cy, r * 0.7, s, 0.92); c.clip();
    c.fillStyle = AME; c.fillRect(cx - r, cy - r, r * 2, r * 2);
    for (i = 0; i < 26; i++) {
      var a = jit(i * 1.9 + s) * TAU, d = Math.sqrt(jit(i * 3.7 + s)) * r * 0.72, px = cx + Math.cos(a) * d, py = cy + Math.sin(a) * d * 0.92,
        fr = r * (0.12 + jit(i * 5.3 + s) * 0.1), col = [AMEL, '#7c50b4', AME, '#9e72d0'][i % 4];
      c.fillStyle = col; c.beginPath();
      for (var k = 0; k < 6; k++) { var b = k / 6 * TAU + jit(i + s) * 1.0; if (!k) c.moveTo(px + Math.cos(b) * fr, py + Math.sin(b) * fr); else c.lineTo(px + Math.cos(b) * fr, py + Math.sin(b) * fr); }
      c.closePath(); c.fill();
      c.strokeStyle = 'rgba(230,210,250,0.5)'; c.lineWidth = Math.max(0.6, r * 0.015); c.stroke();
    }
    c.restore();
  }
  /* a smooth round concretion, shaded, r across; cracks filled with pale
     calcite when cracks is set */
  function ball(c, cx, cy, r, sq, cracks) {
    if (r < 0.5) return;
    var g = c.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r * 1.05);
    g.addColorStop(0, '#b0a290'); g.addColorStop(0.6, BALL); g.addColorStop(1, BALLD);
    c.fillStyle = g; ell(c, cx, cy, r, r * (sq || 1));
    if (cracks) {
      c.save(); ell(c, cx, cy, r * 0.98, r * (sq || 1) * 0.98); c.clip();
      nib(c, CALC, Math.max(1, r * 0.05));
      [[-0.7, -0.2, 0.6, 0.15], [-0.2, -0.8, 0.1, 0.7], [0.2, -0.6, 0.8, 0.3], [-0.6, 0.4, 0.3, 0.8]].forEach(function (q) { sline(c, cx + q[0] * r, cy + q[1] * r, cx + q[2] * r, cy + q[3] * r); });
      c.restore();
    }
  }
  /* a jagged flash of lightning from (x, y0) down to (x1, y1) */
  function bolt(c, x, y0, x1, y1, w, a) {
    if (a <= 0) return;
    c.save(); c.globalAlpha *= clamp(a, 0, 1);
    var P = [[0, 0], [0.18, 0.22], [-0.1, 0.4], [0.16, 0.62], [-0.06, 0.8], [0, 1]];
    nib(c, 'rgba(255,250,210,0.55)', w * 3); c.beginPath();
    P.forEach(function (p, i) { var px = x + (x1 - x) * p[1] + p[0] * 40, py = y0 + (y1 - y0) * p[1]; if (!i) c.moveTo(px, py); else c.lineTo(px, py); }); c.stroke();
    nib(c, BOLT, w); c.stroke();
    c.restore();
  }
  /* a branching tube of glass below the ground, from (x, y) downwards, as
     far as u (0 to 1) of its length h, its branches spreading like roots */
  function tube(c, x, y, h, u, s) {
    if (u <= 0) return;
    var S = s || 1, segs = [];
    var go = function (x0, y0, ang, len, wid, depth, n) {
      var x1 = x0 + Math.sin(ang) * len, y1 = y0 + Math.cos(ang) * len;
      segs.push([x0, y0, (x0 + x1) / 2 + Math.cos(ang) * len * 0.08 * (jit(n) - 0.5), (y0 + y1) / 2, x1, y1, wid]);
      if (depth > 0) {
        go(x1, y1, ang - 0.35 - jit(n * 3.1) * 0.35, len * (0.55 + jit(n * 1.3) * 0.15), wid * 0.72, depth - 1, n * 2 + 1);
        go(x1, y1, ang + 0.3 + jit(n * 2.7) * 0.35, len * (0.5 + jit(n * 4.9) * 0.15), wid * 0.68, depth - 1, n * 2 + 2);
      }
    };
    go(x, y, 0.04, h * 0.4, 7 * S, 3, 1);
    c.save(); c.beginPath(); c.rect(x - h, y, h * 2, h * u + 2); c.clip();
    var draw = function (col, add) {
      nib(c, col, 1); segs.forEach(function (q) { c.lineWidth = q[6] + add; c.beginPath(); c.moveTo(q[0], q[1]); c.quadraticCurveTo(q[2], q[3], q[4], q[5]); c.stroke(); });
    };
    draw(GLASSD, 2 * S); draw(GLASS, 0);
    c.globalAlpha *= 0.7; nib(c, '#ffffff', 1);
    segs.forEach(function (q) { if (q[6] < 2.5 * S) return; c.lineWidth = q[6] * 0.25; c.beginPath(); c.moveTo(q[0] - q[6] * 0.2, q[1]); c.quadraticCurveTo(q[2] - q[6] * 0.2, q[3], q[4] - q[6] * 0.2, q[5]); c.stroke(); });
    c.restore();
  }
  /* a desert rose: flat crystal petals fanning out round a middle, in
     rings, grown as far as g (0 to 1) */
  function rose(c, cx, cy, r, g, seed) {
    if (g <= 0) return;
    var s = seed || 1;
    [[1, 9, 0.2], [0.75, 7, 0.6], [0.5, 5, 1.1]].forEach(function (ring, ri) {
      var R = r * ring[0] * clamp(g * 1.3 - ri * 0.15, 0, 1);
      if (R <= 0.5) return;
      for (var k = 0; k < ring[1]; k++) {
        var a = k / ring[1] * TAU + ring[2] + s * 0.3, px = cx + Math.cos(a) * R * 0.55, py = cy + Math.sin(a) * R * 0.32;
        c.fillStyle = ROSED; ell(c, px, py + 1, R * 0.5, R * 0.2, a);
        c.fillStyle = (k + ri) % 2 ? ROSE : ROSEL; ell(c, px, py, R * 0.46, R * 0.17, a);
      }
    });
    c.fillStyle = 'rgba(150,110,70,0.45)';
    for (var i = 0; i < 10; i++) circ(c, cx + (jit(i * 4.4 + s) - 0.5) * r * 1.2, cy + (jit(i * 2.9 + s) - 0.5) * r * 0.6, Math.max(0.6, r * 0.03));
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function ground(c, y) { backdrop(c, 18, 54, 184, y - 54, SKY0, SKY1); c.fillStyle = SAND; c.fillRect(18, y, 184, 302 - y); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'earthlike') {
      backdrop(c, 18, 54, 184, 248, '#e8e0d2', '#d4c8b4');
      plainRock(c, 66, 160, 40, 1.3);
      geodeFace(c, 152, 160, 40, 1.3);
      tag(c, 'earth-like', 110, 282);
    } else if (id === 'gasbubble') {
      backdrop(c, 18, 54, 184, 248, BASALTL, BASALT);
      c.fillStyle = 'rgba(255,255,255,0.08)';
      for (i = 0; i < 9; i++) ell(c, 30 + jit(i * 3) * 160, 70 + jit(i * 5) * 180, 5 + jit(i) * 5, 3 + jit(i * 2) * 3);
      geodeFace(c, 110, 160, 56, 2.1);
      tag(c, 'in a gas bubble', 110, 282);
    } else if (id === 'crystalcave') {
      backdrop(c, 18, 54, 184, 248, '#e8e0d2', '#d4c8b4');
      c.save(); c.translate(110, 150); c.scale(1, 0.55); geodeFace(c, 0, 0, 84, 3.4); c.restore();
      box(c, '8 metres', 110, 238, 104);
      tag(c, 'a crystal cave', 110, 282);
    } else if (id === 'growtogether') {
      layers(c, 18, 54, 184, 248);
      ball(c, 110, 160, 48, 1, false);
      c.fillStyle = 'rgba(240,226,200,0.9)';
      for (i = 0; i < 14; i++) { var ga = i / 14 * TAU, gr = 62 + jit(i) * 18; circ(c, 110 + Math.cos(ga) * gr, 160 + Math.sin(ga) * gr, 2.4); }
      tag(c, 'grown together', 110, 282);
    } else if (id === 'bigboulders') {
      backdrop(c, 18, 54, 184, 90, SKY0, SKY1);
      c.fillStyle = '#5a9ac8'; c.fillRect(18, 144, 184, 34);
      c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(18, 176, 184, 4);
      c.fillStyle = SAND; c.fillRect(18, 180, 184, 122);
      ball(c, 66, 206, 34, 0.9, true);
      ball(c, 146, 218, 42, 0.9, true);
      ball(c, 102, 252, 22, 0.9, true);
      tag(c, 'big round boulders', 110, 282);
    } else if (id === 'notanegg') {
      layers(c, 18, 54, 184, 248);
      ball(c, 110, 164, 44, 1.3, false);
      box(c, '?', 172, 92, 36);
      tag(c, 'not an egg', 110, 282);
    } else if (id === 'struck') {
      backdrop(c, 18, 54, 184, 92, '#5a6a88', '#8a98b0');
      bolt(c, 120, 54, 100, 146, 4, 1);
      c.fillStyle = SAND; c.fillRect(18, 146, 184, 156);
      c.fillStyle = SANDD; for (i = 0; i < 40; i++) circ(c, 22 + jit(i * 3.1) * 178, 150 + jit(i * 1.7) * 150, 1.4);
      tube(c, 100, 146, 140, 1);
      tag(c, 'lightning strikes', 110, 282);
    } else if (id === 'fossilflash') {
      backdrop(c, 18, 54, 184, 248, '#efe6d4', '#dccdb2');
      c.save(); c.translate(110, 64); tube(c, 0, 0, 200, 1, 1.2); c.restore();
      tag(c, 'fossilised lightning', 110, 282);
    } else if (id === 'nearlyfive') {
      backdrop(c, 18, 54, 184, 248, '#efe6d4', '#dccdb2');
      c.save(); c.translate(80, 64); tube(c, 0, 0, 170, 1, 1); c.restore();
      nib(c, INK, 2.4); sline(c, 168, 64, 168, 214); sline(c, 160, 64, 176, 64); sline(c, 160, 214, 176, 214);
      box(c, '4.9 m', 150, 139, 64);
      tag(c, 'nearly 5 metres', 110, 282);
    } else if (id === 'petals') {
      ground(c, 190);
      rose(c, 110, 176, 92, 1, 1.4);
      tag(c, 'crystal petals', 110, 282);
    } else if (id === 'saltbasin') {
      ground(c, 150);
      c.fillStyle = SALT; ell(c, 110, 196, 84, 26);
      c.fillStyle = POOL; ell(c, 110, 196, 52, 14);
      rose(c, 60, 232, 40, 1, 2.2); rose(c, 160, 240, 36, 1, 3.1);
      tag(c, 'a dried salt basin', 110, 282);
    } else if (id === 'rockof1968') {
      ground(c, 190);
      rose(c, 110, 196, 72, 1, 4.6);
      box(c, '1968', 110, 104, 80);
      tag(c, 'chosen in 1968', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#4e4238';
  var IX = { geo: 238, con: 284, ful: 330, des: 376 }, IY = 86;
  var WX = { geo: 222, con: 310, ful: 222, des: 310 }, WY = { geo: 140, con: 140, ful: 206, des: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* a round rock splitting open: [how far apart its halves are, 0 to 1;
     how much the crystals glint, 0 to 1] */
  function opening(f) { var u = +f || 0; return [ease(clamp((u - 0.2) / 0.4, 0, 1)), clamp((u - 0.6) / 0.15, 0, 1) * (1 - clamp((u - 0.8) / 0.12, 0, 1))]; }
  /* a concretion growing in the mud: how big it has grown, from a quarter
     to all of it */
  function growing(f) { return 0.25 + 0.75 * ease(clamp((+f || 0) / 0.85, 0, 1)); }
  /* lightning striking the sand: [how bright the flash is, 0 to 1; how
     far down the tube of glass has formed, 0 to 1] */
  function striking(f) { var u = +f || 0; return [clamp(1 - Math.abs(u - 0.15) / 0.12, 0, 1), ease(clamp((u - 0.2) / 0.55, 0, 1))]; }
  /* a salty pool drying up and crystal petals fanning open: [how much
     water is left, 1 to 0; how far the petals have grown, 0 to 1] */
  function blooming(f) { var u = +f || 0; return [1 - ease(clamp(u / 0.5, 0, 1)), ease(clamp((u - 0.35) / 0.5, 0, 1))]; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, q;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'geo') {
      q = lit ? opening(f) : [1, 0];
      backdrop(c, x, y, WW, WH, '#e8e0d2', '#d4c8b4');
      /* the cut face of one half shows as the other half slides away */
      if (q[0] > 0) geodeFace(c, x + 42, y + 32, 21, 1.3);
      if (q[0] < 1) { c.save(); c.globalAlpha *= 1 - q[0] * 0.9; plainRock(c, x + 42 - 46 * q[0], y + 32, 21, 1.3); c.restore(); }
      if (q[1] > 0) { c.fillStyle = 'rgba(255,255,255,' + (0.95 * q[1]).toFixed(3) + ')'; circ(c, x + 36, y + 26, 1.8); circ(c, x + 50, y + 36, 1.8); }
    } else if (k === 'con') {
      q = lit ? growing(f) : 1;
      layers(c, x, y, WW, WH);
      if (lit) { c.fillStyle = 'rgba(240,226,200,0.9)'; for (var i = 0; i < 8; i++) { var a = i / 8 * TAU + 0.3, d = 34 - 14 * ((f * 2 + i / 8) % 1); circ(c, x + 42 + Math.cos(a) * d, y + 32 + Math.sin(a) * d * 0.8, 1.4); } }
      ball(c, x + 42, y + 32, 22 * q, 1, false);
    } else if (k === 'ful') {
      q = lit ? striking(f) : [0, 1];
      backdrop(c, x, y, WW, 20, '#5a6a88', '#8a98b0');
      c.fillStyle = SAND; c.fillRect(x, y + 20, WW, WH - 20);
      tube(c, x + 42, y + 20, 44, q[1], 0.5);
      bolt(c, x + 46, y - 2, x + 42, y + 20, 2, q[0]);
      if (q[0] > 0) { c.fillStyle = 'rgba(255,255,240,' + (0.35 * q[0]).toFixed(3) + ')'; c.fillRect(x, y, WW, WH); }
    } else {
      q = lit ? blooming(f) : [0, 1];
      backdrop(c, x, y, WW, 22, SKY0, SKY1);
      c.fillStyle = SAND; c.fillRect(x, y + 22, WW, WH - 22);
      c.fillStyle = SALT; ell(c, x + 42, y + 40, 34, 10);
      if (q[0] > 0) { c.fillStyle = POOL; ell(c, x + 42, y + 40, 30 * q[0], 8 * q[0]); }
      rose(c, x + 42, y + 40, 30, q[1], 1.4);
    }
    c.restore();
  }
  var SAY = { geo: 'crystals inside!', con: 'it grows in the mud', ful: 'lightning makes glass', des: 'petals of crystal' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-oddrocks', BG, 0.6, function (e2) {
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
    if (k === 'geo') { backdrop(c, x - 15, y - 15, 30, 30, '#e8e0d2', '#d4c8b4'); geodeFace(c, x, y, 12, 1.3); }
    else if (k === 'con') { layers(c, x - 15, y - 15, 30, 30); ball(c, x, y, 9, 1, false); }
    else if (k === 'ful') { backdrop(c, x - 15, y - 15, 30, 10, '#5a6a88', '#8a98b0'); c.fillStyle = SAND; c.fillRect(x - 15, y - 5, 30, 20); tube(c, x, y - 5, 22, 1, 0.3); bolt(c, x + 2, y - 15, x, y - 5, 1.4, 1); }
    else { backdrop(c, x - 15, y - 15, 30, 12, SKY0, SKY1); c.fillStyle = SAND; c.fillRect(x - 15, y - 3, 30, 18); rose(c, x, y + 3, 15, 1, 1.4); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which rock is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.OddRocks = GG.dr.kit('oddrocks', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.opening = opening; SET.growing = growing; SET.striking = striking; SET.blooming = blooming;
  GG.pickTable(SET, {
    key: 'oddrocks', pre: 'xx', per: PER_DAY, order: order, qs: QS, facts: GG.ODDROCKS_FACTS, next: 'nextCard',
    intro: 'Geodes, concretions, fulgurites and desert roses are rocks that form in surprising ways.',
    q: 'Which rock is it?',
    run: 'Off to find out\u2026', more: 'And a question about surprising rocks:',
    at: 'the surprising rocks board'
  });
  GG.tableBase(SET, { label: ['SURPRISING ROCKS', 'surprising rocks board'], prompt: ['Tap to look at the surprising rocks', 'Tap to look at today\u2019s surprising rocks cards'], spot: [369, 1180, 300, 14, true, 2], key: 'oddrocks', pre: 'xx', hint: 'Near here there is a surprising rocks board. Is each card about a geode, a concretion, a fulgurite or a desert rose?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a geode cut open on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.lineCap = 'round'; c.lineJoin = 'round';
      c.fillStyle = '#e8e0d2'; c.fillRect(-15, -47, 30, 28);
      geodeFace(c, 0, -33, 11, 1.3);
    }], draw: ['xx-stage', GG.dr.scene(SET, 'screen-oddrocks', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
