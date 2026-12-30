/* Guin's Garden - v1.445: Albatross, frigatebird, gannet or shearwater?

   A board of four seabirds: the albatross, the frigatebird, the gannet
   and the shearwater. Each day three cards come up, each about one of
   them, and she says which it is about. On the board on the right, the
   card's one does what it is known for in its little window: an
   albatross glides on and on over the waves without flapping; a
   frigatebird puffs up its red throat pouch; a gannet dives into the sea
   with a splash; or a shearwater skims low over the waves, tipping from
   side to side.

   Sources (Wikipedia, Albatross, Frigatebird, Northern gannet, Bass Rock
   and Manx shearwater):
   - albatrosses: the wingspans of the largest great albatrosses are the
     largest of any bird, exceeding 3.40 m; a shoulder lock, a sheet of
     tendon, locks the wing when fully extended, and dynamic soaring lets
     the bird cover almost 1,000 km a day without flapping its wings;
     their long tube nostrils gave the order its former name, the
     tubenoses; pair bonds form over several years, with ritualised
     dances, and last for the life of the pair; a Laysan albatross named
     Wisdom, ringed on Midway Island in 1956, hatched another chick in
     February 2021, making her at least 70: the oldest known wild bird;
   - frigatebirds: the males' red gular pouch is inflated in the breeding
     season to attract females; one great frigatebird, tracked by
     satellite in the Indian Ocean, stayed aloft for two months, and they
     sleep on the wing, usually with one hemisphere of the brain at a
     time; they have the largest wing-area-to-body-weight ratio of any
     bird; they do not settle on the ocean, as their feathers would become
     sodden, and do not swim; five species, found over tropical oceans;
   - the northern gannet: the largest seabird in the northern Atlantic,
     mainly white, with dark wingtips and a buff-yellow head and neck;
     dives from heights of up to 70 m and can hit the water at up to
     100 km/h; its nostrils are inside the bill and can be closed; the
     Bass Rock, an island in the Firth of Forth in Scotland, holds more
     than 150,000 of them, the largest colony in the world, and seen from
     the mainland much of it looks white;
   - the Manx shearwater: flies low with a shearing flight, tipping from
     side to side on stiff wings, the wingtips almost touching the water,
     black above and white below; nests in burrows on small islands,
     visited only at night; winters in the South Atlantic, mainly off
     Brazil and Argentina; one ringed on Bardsey Island in 1957 was
     reckoned to have flown over 8 million km in its 50-year life; it has
     the tube nose of its kind.
   (The migration board has the Arctic tern; no board has these four, so
   this board keeps to them.)

   Other files: index.html (#screen-seabirds), css/style.css (#ya-stage),
   src/data/changelog.js and the notebook's topic list (Kinds of animal,
   with seabirds). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(46,84,102,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11205;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'alb', name: 'Albatross', short: 'Albatross', secret: 'Huge, long wings' },
    { id: 'fri', name: 'Frigatebird', short: 'Frigatebird', secret: 'A red throat pouch' },
    { id: 'gan', name: 'Gannet', short: 'Gannet', secret: 'Dives into the sea' },
    { id: 'she', name: 'Shearwater', short: 'Shearwater', secret: 'Skims the waves' }
  ];
  var CARDS = [
    { id: 'widewings', k: 'alb', name: 'The widest wings', ask: 'The biggest of them have the widest wings of any bird, more than 3.4 metres from tip to tip.',
      says: 'Albatross! The biggest kinds are called great albatrosses.' },
    { id: 'winglock', k: 'alb', name: 'Wings locked out', ask: 'A sheet of tendon at each shoulder locks its wing in place when it is held out straight.',
      says: 'Albatross! It can travel almost 1,000 km in a day without flapping its wings.' },
    { id: 'wisdom70', k: 'alb', name: 'Wisdom, at 70', ask: 'One called Wisdom, first ringed on Midway Island in 1956, hatched another chick in 2021, when she was at least 70.',
      says: 'Albatross! Wisdom, a Laysan albatross, is the oldest known wild bird.' },
    { id: 'redpouch', k: 'fri', name: 'A big red pouch', ask: 'In the breeding season, the male puffs up a big red pouch on his throat to attract a mate.',
      says: 'Frigatebird! There are five kinds, all found over tropical oceans.' },
    { id: 'twomonths', k: 'fri', name: 'Two months aloft', ask: 'One, tracked by satellite over the Indian Ocean, stayed up in the air for two months.',
      says: 'Frigatebird! It can sleep as it flies, usually with one half of its brain at a time.' },
    { id: 'neversea', k: 'fri', name: 'Never on the sea', ask: 'It never settles on the sea, as its feathers would soak through, and it cannot swim.',
      says: 'Frigatebird! For its weight, it has more wing than any other bird.' },
    { id: 'whiterock', k: 'gan', name: 'A white rock', ask: 'Over 150,000 of them nest on the Bass Rock in Scotland, and seen from the shore, much of the rock looks white.',
      says: 'Gannet! The Bass Rock is the biggest colony of them in the world.' },
    { id: 'dive100', k: 'gan', name: 'Splash at 100 km/h', ask: 'It dives from high up and can hit the water at up to 100 kilometres an hour.',
      says: 'Gannet! It can dive from as high as 70 metres.' },
    { id: 'nonostril', k: 'gan', name: 'Nostrils inside', ask: 'Its nostrils are inside its bill, and it can close them to keep the water out.',
      says: 'Gannet! It is mainly white, with dark wingtips and a yellowish head.' },
    { id: 'tipsonsea', k: 'she', name: 'Wingtips on the sea', ask: 'It flies low over the sea, tipping from side to side on stiff wings, its wingtips almost touching the water.',
      says: 'Shearwater! Black above and white below, it seems to flash black, then white, as it tips.' },
    { id: 'nightvisit', k: 'she', name: 'Home only at night', ask: 'It nests in a burrow on a small island, which it visits only at night.',
      says: 'Shearwater! In winter, Manx shearwaters fly south to the seas off Brazil and Argentina.' },
    { id: 'eightmillion', k: 'she', name: 'Over 8 million km', ask: 'One, ringed on Bardsey Island in 1957, lived for about 50 years and was thought to have flown over 8 million km.',
      says: 'Shearwater! Like an albatross, it has tube-shaped nostrils on its bill.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'albwingq', q: 'How wide are the wings of the biggest albatrosses, from tip to tip?',
      opts: ['More than 3.4 metres', 'About 1 metre', 'About half a metre'], right: 0,
      why: 'The great albatrosses have the widest wings of any bird, more than 3.4 metres from tip to tip.' },
    { id: 'wisdomq', q: 'What is Wisdom, a Laysan albatross, known for?',
      opts: ['The oldest known wild bird', 'The fastest bird in the world', 'The smallest kind of albatross'], right: 0,
      why: 'Wisdom, first ringed in 1956, hatched another chick in 2021, at least 70 years old.' },
    { id: 'danceq', q: 'How do albatross pairs come together over several years?',
      opts: ['With ritual dances', 'With songs at night', 'With gifts of shells'], right: 0,
      why: 'Albatross pairs come together with ritual dances, and stay together for life.' },
    { id: 'pouchq', q: 'What does a male frigatebird puff up to attract a mate?',
      opts: ['A red pouch on his throat', 'The feathers of its tail', 'A crest on top of its head'], right: 0,
      why: 'In the breeding season, the male puffs up a big red pouch on his throat.' },
    { id: 'aloftq', q: 'How long did one frigatebird, tracked by satellite, stay up in the air?',
      opts: ['Two months', 'Two hours', 'Two days'], right: 0,
      why: 'One great frigatebird, tracked over the Indian Ocean, stayed up in the air for two months.' },
    { id: 'bassq', q: 'Where is the biggest gannet colony in the world?',
      opts: ['The Bass Rock, in Scotland', 'At the top of Mount Everest', 'In the Sahara desert'], right: 0,
      why: 'Over 150,000 gannets nest on the Bass Rock, the biggest colony of them in the world.' },
    { id: 'diveq', q: 'How fast can a gannet hit the water when it dives?',
      opts: ['Up to 100 km an hour', 'Up to 10 km an hour', 'Up to 1 km an hour'], right: 0,
      why: 'A gannet can hit the water at up to 100 kilometres an hour.' },
    { id: 'tipq', q: 'How does a shearwater fly over the sea?',
      opts: ['Low over the waves', 'High above the clouds', 'Only in small circles'], right: 0,
      why: 'A shearwater flies low over the waves, its wingtips almost touching the water.' }
  ];
  GG.SEABIRDS_FACTS = [
    'Albatrosses, frigatebirds, gannets and shearwaters are four kinds of seabird.',
    'The biggest albatrosses, called great albatrosses, have the widest wings of any bird, more than 3.4 metres from tip to tip.',
    'A sheet of tendon locks an albatross\u2019s wing in place when it is held out straight, and an albatross can travel almost 1,000 km in a day without flapping its wings.',
    'A Laysan albatross called Wisdom, first ringed on Midway Island in 1956, hatched another chick in 2021, at least 70 years old: the oldest known wild bird.',
    'Albatross pairs come together over several years, with ritual dances, and stay together for life.',
    'In the breeding season, a male frigatebird puffs up a big red pouch on his throat to attract a mate.',
    'One great frigatebird, tracked by satellite over the Indian Ocean, stayed up in the air for two months, and frigatebirds can sleep as they fly, usually with one half of the brain at a time.',
    'A frigatebird never settles on the sea, as its feathers would soak through, and for its weight it has more wing than any other bird.',
    'The northern gannet is the largest seabird of the northern Atlantic, mainly white, with dark wingtips and a yellowish head.',
    'A gannet can dive from as high as 70 metres and hit the water at up to 100 km an hour, and its nostrils are inside its bill, where it can close them.',
    'Over 150,000 gannets nest on the Bass Rock in Scotland, the biggest colony of them in the world, and seen from the shore, much of the rock looks white.',
    'A Manx shearwater flies low over the sea, its wingtips almost touching the water, and nests in a burrow on a small island; one was thought to have flown over 8 million km in its 50-year life.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#86c0ea', SKY1 = '#d6ecf8', SEA0 = '#4f90c6', SEA1 = '#2f6ca2', FOAM = '#eef6fb', CLOUD = '#f4f8fc', CLOUDD = '#cfdbe8',
    NIGHT0 = '#1c2846', NIGHT1 = '#34446c', ROCK = '#857a6e', ROCKD = '#655c52', SAND = '#e8d6aa', SANDD = '#cfba8a', BUSH = '#5e9a4e', BUSHD = '#467a3a';
  /* each bird's colours: body, pale underside, wing, far wing, wingtip, head,
     bill and its darker edge, and legs */
  var ALB = { body: '#fafaf6', under: '#eceff2', wing: '#555a64', wingFar: '#454a52', tip: '#454a52', head: '#fafaf6', bill: '#efc894', billD: '#c4955a', legs: '#e8b4b0' };
  var FRI = { body: '#2c3038', under: '#2c3038', wing: '#30343c', wingFar: '#22262c', tip: '#22262c', head: '#2c3038', bill: '#a2aab2', billD: '#6e767e', legs: '#4a4e56', pouch: '#e23c3e', pouchL: '#f6857a' };
  var GAN = { body: '#fbfbf6', under: '#eef0ea', wing: '#fbfbf6', wingFar: '#e6e8e2', tip: '#34302c', head: '#f2d88c', bill: '#aeb9c8', billD: '#7a8698', legs: '#4e5660' };
  var SHE = { body: '#2e323a', under: '#f4f6f8', wing: '#2e323a', wingFar: '#25282e', tip: '#25282e', head: '#2e323a', bill: '#3c4048', billD: '#25282e', legs: '#c8a8b0' };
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
  /* a soft cloud, w across, its middle at (x, y) */
  function cloud(c, x, y, w, col, under) {
    var h = w * 0.34;
    c.fillStyle = under || CLOUDD; ell(c, x, y + h * 0.18, w * 0.5, h * 0.42);
    c.fillStyle = col || CLOUD;
    ell(c, x - w * 0.22, y + h * 0.02, w * 0.26, h * 0.42); ell(c, x + w * 0.2, y - h * 0.02, w * 0.28, h * 0.46);
    ell(c, x - w * 0.02, y - h * 0.22, w * 0.24, h * 0.5); ell(c, x, y + h * 0.12, w * 0.46, h * 0.3);
  }
  /* the sea from y down, w across from x, h deep, with little white wave
     crests that drift along by off (0 to 1); s sizes them */
  function sea(c, x, y, w, h, off, s, n) {
    var S = s || 1, N = n || 9;
    backdrop(c, x, y, w, h, SEA0, SEA1);
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(x, y, w, Math.max(1, 1.5 * S));
    nib(c, 'rgba(238,246,251,0.85)', Math.max(0.8, 1.4 * S));
    for (var i = 0; i < N; i++) {
      var v = jit(i * 2.7), px = x + ((v + (off || 0) * (0.5 + jit(i) * 0.5)) % 1) * w, py = y + 3 * S + jit(i * 5.9) * (h - 6 * S), L = (5 + jit(i * 3.3) * 6) * S;
      c.beginPath(); c.moveTo(px - L, py + 1.2 * S); c.quadraticCurveTo(px, py - 1.6 * S, px + L, py + 1.2 * S); c.stroke();
    }
  }
  /* one big wave, its top at (x, y), w across, rising a little with up */
  function swell(c, x, y, w, h) {
    c.fillStyle = SEA0; c.beginPath(); c.moveTo(x - w / 2, y + h);
    c.quadraticCurveTo(x - w * 0.2, y + h * 0.1, x, y); c.quadraticCurveTo(x + w * 0.25, y + h * 0.15, x + w / 2, y + h); c.closePath(); c.fill();
    nib(c, FOAM, Math.max(1, w * 0.02)); c.beginPath(); c.moveTo(x - w * 0.12, y + h * 0.16); c.quadraticCurveTo(x, y - 1, x + w * 0.14, y + h * 0.18); c.stroke();
  }
  /* a seabird in flight, seen from the front with its head turned to
     where it is going: its middle at (x, y), s big, colours P. o.dir is 1
     facing right, -1 left; o.span how long its wings are; o.up how far its
     wingtips are raised (-1 to 1); o.tilt how far it tips over; o.flash
     (-1 to 1) how much of one wing's pale underside shows as it tips; o.bill
     how long its bill is; o.hook a hooked tip to the bill */
  function flyer(c, x, y, s, P, o) {
    o = o || {};
    var span = o.span || 1, up = o.up || 0, d = o.dir || 1, L = 22 * span, lift = up * 8;
    c.save(); c.translate(x, y); c.rotate(o.tilt || 0); c.scale(s * d, s);
    function wingPath(side) {
      c.beginPath();
      c.moveTo(side * 2.4, -1);
      c.quadraticCurveTo(side * L * 0.5, -3.2 - lift * 0.55, side * L, -1.4 - lift);
      c.quadraticCurveTo(side * (L + 1.6), -0.4 - lift, side * L * 0.95, 0.6 - lift);
      c.quadraticCurveTo(side * L * 0.5, 1.8 - lift * 0.4, side * 2.4, 3);
      c.closePath();
    }
    function wing(side, col, flash) {
      wingPath(side); c.fillStyle = col; c.fill();
      if (P.tip && P.tip !== col) {
        c.save(); c.beginPath(); c.rect(side > 0 ? L * 0.7 : -L * 1.3, -20, L * 0.6, 40); c.clip();
        wingPath(side); c.fillStyle = P.tip; c.fill(); c.restore();
      }
      if (flash > 0.02) { c.save(); c.globalAlpha *= clamp(flash, 0, 1); wingPath(side); c.fillStyle = P.under; c.fill(); c.restore(); }
    }
    var fl = o.flash || 0;
    wing(-1, P.wingFar, -fl);
    wing(1, P.wing, fl);
    /* its body and tail, below the wings */
    c.fillStyle = P.body; c.beginPath(); c.moveTo(-1.6, 6); c.lineTo(0, 9.2); c.lineTo(1.6, 6); c.closePath(); c.fill();
    c.fillStyle = P.body; ell(c, 0, 2.2, 3.4, 4.8);
    c.fillStyle = P.under; ell(c, 0.2, 3.2, 2.4, 3.4);
    /* its head, turned to where it is going, and its bill */
    c.fillStyle = P.head; circ(c, 1.4, -3.6, 3.1);
    var b = o.bill || 6;
    c.fillStyle = P.bill; c.beginPath(); c.moveTo(3.6, -4.6); c.lineTo(3.8 + b, -3.6); c.lineTo(3.4, -2.4); c.closePath(); c.fill();
    if (o.hook) { nib(c, P.billD, 0.9); c.beginPath(); c.moveTo(2.8 + b, -4); c.quadraticCurveTo(4.2 + b, -3.8, 3.6 + b, -2.6); c.stroke(); }
    c.fillStyle = P.head === '#2c3038' || P.head === '#2e323a' ? '#d8dee4' : '#262a30'; circ(c, 2.1, -4.4, 0.65);
    c.restore();
  }
  /* a seabird standing or perched, side on, its feet at (x, y), s big,
     colours P. o.dir 1 faces right; o.tail how long its tail is; o.bill and
     o.hook as for flyer; o.pouch (0 to 1) how far a red throat pouch is
     puffed up; o.legs how tall its legs are */
  function percher(c, x, y, s, P, o) {
    o = o || {};
    var d = o.dir || 1, lg = o.legs === undefined ? 6 : o.legs, by = -lg - 6;
    c.save(); c.translate(x, y); c.scale(s * d, s);
    nib(c, P.legs, 1.4); c.beginPath(); c.moveTo(-1.5, by + 3); c.lineTo(-1.8, 0); c.moveTo(1.8, by + 3); c.lineTo(2.2, 0); c.stroke();
    c.fillStyle = P.legs; ell(c, -1.2, 0, 2.2, 0.8); ell(c, 2.8, 0, 2.2, 0.8);
    /* tail, body and folded wing */
    var tl = o.tail || 6;
    c.fillStyle = P.wingFar; c.beginPath(); c.moveTo(-6, by - 1); c.lineTo(-7 - tl, by + 2.6); c.lineTo(-6.5 - tl, by + 3.6); c.lineTo(-5, by + 2); c.closePath(); c.fill();
    c.fillStyle = P.body; ell(c, 0, by, 8.4, 5.2, -0.18);
    c.fillStyle = P.under; ell(c, 1.6, by + 1.6, 5.6, 3.2, -0.18);
    c.fillStyle = P.wing; ell(c, -2.4, by - 1, 7.6, 3.4, -0.12);
    /* the red pouch, puffed up at its throat */
    var pu = clamp(o.pouch || 0, 0, 1);
    if (pu > 0.02) {
      var pr = 1.5 + pu * 6.2;
      c.fillStyle = P.pouch; ell(c, 6.4 + pu * 1.6, by - 1.2 + pu * 1.4, pr * 0.92, pr);
      c.fillStyle = P.pouchL; ell(c, 5.2 + pu * 1.2, by - 3 + pu * 0.6, pr * 0.32, pr * 0.42, -0.4);
    }
    /* neck, head and bill */
    c.fillStyle = P.body; ell(c, 5.2, by - 4.8, 2.6, 3.6, 0.3);
    c.fillStyle = P.head; circ(c, 6.2, by - 8, 3.2);
    var b = o.bill || 6;
    c.fillStyle = P.bill; c.beginPath(); c.moveTo(8.4, by - 9); c.lineTo(8.6 + b, by - 7.8); c.lineTo(8.2, by - 6.6); c.closePath(); c.fill();
    if (o.hook) { nib(c, P.billD, 0.9); c.beginPath(); c.moveTo(7.6 + b, by - 8.4); c.quadraticCurveTo(9 + b, by - 8.2, 8.4 + b, by - 7); c.stroke(); }
    c.fillStyle = P.head === '#2c3038' ? '#d8dee4' : '#262a30'; circ(c, 7, by - 8.8, 0.65);
    c.restore();
  }
  /* a seabird sitting on the sea, its waterline at (x, y), s big, a how
     much it shows (0 to 1) */
  function floater(c, x, y, s, P, a) {
    if (a <= 0.02) return;
    c.save(); c.globalAlpha *= clamp(a, 0, 1);
    c.beginPath(); c.rect(x - 40 * s, y - 40 * s, 80 * s, 40 * s + 1.2 * s); c.clip();
    percher(c, x, y + 7 * s, s, P, { bill: 7, tail: 4, legs: 0 });
    c.restore();
    c.save(); c.globalAlpha *= clamp(a, 0, 1) * 0.9; c.fillStyle = FOAM; ell(c, x + 1 * s, y + 0.8 * s, 9 * s, 1.4 * s); c.restore();
  }
  /* a fluffy grey chick, sitting, its middle at (x, y), s big */
  function chick(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#b8bcc2';
    for (var i = 0; i < 9; i++) { var a = i / 9 * TAU; circ(c, Math.cos(a) * 4.6, Math.sin(a) * 3.8, 2.2); }
    c.fillStyle = '#c8ccd2'; ell(c, 0, 0, 5, 4.2);
    c.fillStyle = '#c0c4ca'; circ(c, 3.6, -5, 2.8);
    c.fillStyle = '#3a3e46'; c.beginPath(); c.moveTo(5.8, -5.6); c.lineTo(8.4, -4.8); c.lineTo(5.8, -4.2); c.closePath(); c.fill();
    c.fillStyle = '#262a30'; circ(c, 4.2, -5.6, 0.55);
    c.restore();
  }
  /* a splash where something has dived in, its foot at (x, y), a (0 to 1)
     how big it is */
  function splash(c, x, y, a, s) {
    if (a <= 0.02) return;
    var S = (s || 1) * a;
    c.fillStyle = 'rgba(238,246,251,0.9)'; ell(c, x, y, 8 * S, 2.4 * S);
    for (var i = 0; i < 9; i++) {
      var ang = -Math.PI / 2 + (i - 4) * 0.26, r = (6 + jit(i * 1.9) * 8) * S;
      circ(c, x + Math.cos(ang) * r, y + Math.sin(ang) * r, (0.8 + jit(i * 4.1) * 0.9) * (s || 1));
    }
  }
  /* a little white bird far off, an M of two wingbeats, at (x, y) */
  function farbird(c, x, y, s, col) {
    nib(c, col || '#fafaf6', Math.max(0.8, 1.2 * s));
    c.beginPath(); c.moveTo(x - 4 * s, y - 1 * s); c.quadraticCurveTo(x - 2 * s, y - 2.6 * s, x, y); c.quadraticCurveTo(x + 2 * s, y - 2.6 * s, x + 4 * s, y - 1 * s); c.stroke();
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function stars(c, x, y, w, h, n) {
    c.fillStyle = 'rgba(255,255,240,0.85)';
    for (var i = 0; i < n; i++) circ(c, x + jit(i * 3.1) * w, y + jit(i * 7.7) * h, 0.8 + jit(i * 1.3) * 0.9);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'widewings') {
      backdrop(c, 18, 54, 184, 180, SKY0, SKY1);
      cloud(c, 160, 88, 60);
      sea(c, 18, 234, 184, 68, 0.2, 1.4, 8);
      flyer(c, 110, 150, 3.3, ALB, { span: 1.15, bill: 7, hook: true });
      box(c, 'over 3.4 metres', 110, 206, 150);
      tag(c, 'the widest wings', 110, 282);
    } else if (id === 'winglock') {
      backdrop(c, 18, 54, 184, 170, SKY0, SKY1);
      sea(c, 18, 224, 184, 78, 0.6, 1.4, 8);
      swell(c, 70, 206, 120, 22); swell(c, 168, 212, 100, 16);
      flyer(c, 106, 140, 2.6, ALB, { span: 1.15, bill: 7, hook: true, tilt: -0.14 });
      tag(c, 'wings locked out', 110, 282);
    } else if (id === 'wisdom70') {
      backdrop(c, 18, 54, 184, 170, SKY0, SKY1);
      sea(c, 18, 196, 184, 30, 0.3, 1, 4);
      c.fillStyle = SAND; c.fillRect(18, 222, 184, 80); c.fillStyle = SANDD; c.fillRect(18, 222, 184, 3);
      percher(c, 78, 262, 3.2, ALB, { bill: 7, hook: true, tail: 4 });
      chick(c, 156, 250, 2.4);
      box(c, 'at least 70', 110, 104, 130);
      tag(c, 'Wisdom, at 70', 110, 282);
    } else if (id === 'redpouch') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      sea(c, 18, 214, 184, 30, 0.5, 1, 4);
      c.fillStyle = BUSHD; ell(c, 110, 268, 100, 34); c.fillStyle = BUSH; ell(c, 96, 258, 70, 24); ell(c, 150, 262, 50, 20);
      percher(c, 98, 244, 3.6, FRI, { bill: 8, hook: true, tail: 10, pouch: 1, legs: 4 });
      tag(c, 'a big red pouch', 110, 282);
    } else if (id === 'twomonths') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      cloud(c, 60, 230, 110); cloud(c, 164, 250, 100);
      flyer(c, 110, 170, 2.6, FRI, { span: 1.1, bill: 7, hook: true, up: 0.3 });
      box(c, '2 months', 110, 96, 110);
      tag(c, 'two months aloft', 110, 282);
    } else if (id === 'neversea') {
      backdrop(c, 18, 54, 184, 170, SKY0, SKY1);
      sea(c, 18, 224, 184, 78, 0.8, 1.4, 9);
      flyer(c, 110, 132, 2.8, FRI, { span: 1.1, bill: 7, hook: true, up: 0.25 });
      tag(c, 'never on the sea', 110, 282);
    } else if (id === 'whiterock') {
      backdrop(c, 18, 54, 184, 200, SKY0, SKY1);
      sea(c, 18, 236, 184, 66, 0.1, 1.2, 7);
      c.fillStyle = ROCKD; c.beginPath(); c.moveTo(34, 244); c.lineTo(46, 176); c.quadraticCurveTo(66, 122, 112, 116); c.quadraticCurveTo(164, 120, 178, 170); c.lineTo(188, 244); c.closePath(); c.fill();
      c.fillStyle = ROCK; c.beginPath(); c.moveTo(48, 244); c.lineTo(56, 182); c.quadraticCurveTo(72, 134, 112, 128); c.quadraticCurveTo(150, 132, 166, 178); c.lineTo(174, 244); c.closePath(); c.fill();
      c.fillStyle = 'rgba(250,250,244,0.95)'; c.beginPath(); c.moveTo(54, 190); c.quadraticCurveTo(72, 128, 112, 122); c.quadraticCurveTo(160, 126, 170, 176); c.lineTo(174, 214);
      c.bezierCurveTo(160, 220, 146, 196, 128, 206); c.bezierCurveTo(112, 214, 100, 194, 84, 200); c.quadraticCurveTo(66, 206, 54, 190);
      c.closePath(); c.fill();
      [[40, 96, 1.6], [70, 80, 1.4], [150, 86, 1.8], [182, 108, 1.3], [128, 70, 1.2], [30, 140, 1.2]].forEach(function (b) { farbird(c, b[0], b[1], b[2], '#fafaf6'); });
      tag(c, 'a white rock', 110, 282);
    } else if (id === 'dive100') {
      backdrop(c, 18, 54, 184, 186, SKY0, SKY1);
      sea(c, 18, 240, 184, 62, 0.4, 1.3, 7);
      splash(c, 150, 244, 1, 2.2);
      flyer(c, 96, 168, 2.5, GAN, { span: 0.95, bill: 7, tilt: 0.85 });
      box(c, '100 km an hour', 110, 92, 160);
      tag(c, 'splash at 100 km/h', 110, 282);
    } else if (id === 'nonostril') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      sea(c, 18, 250, 184, 52, 0.7, 1.2, 5);
      floater(c, 96, 252, 5.4, GAN, 1);
      c.fillStyle = 'rgba(238,246,251,0.9)'; [[158, 222, 2.6], [170, 212, 2], [148, 208, 1.8], [178, 230, 2.2]].forEach(function (q) { circ(c, q[0], q[1], q[2]); });
      tag(c, 'nostrils inside', 110, 282);
    } else if (id === 'tipsonsea') {
      backdrop(c, 18, 54, 184, 160, SKY0, SKY1);
      sea(c, 18, 214, 184, 88, 0.3, 1.4, 9);
      swell(c, 156, 204, 90, 14);
      flyer(c, 104, 160, 2.7, SHE, { span: 1, bill: 5, hook: true, tilt: 0.42, flash: 0.85 });
      tag(c, 'wingtips on the sea', 110, 282);
    } else if (id === 'nightvisit') {
      backdrop(c, 18, 54, 184, 248, NIGHT0, NIGHT1);
      stars(c, 22, 58, 176, 110, 18);
      c.fillStyle = '#f4f0d8'; circ(c, 160, 92, 16); c.fillStyle = 'rgba(244,240,216,0.18)'; circ(c, 160, 92, 26);
      c.fillStyle = '#243a5a'; c.fillRect(18, 250, 184, 52);
      c.fillStyle = '#2e4a36'; c.beginPath(); c.moveTo(18, 262); c.quadraticCurveTo(70, 196, 130, 206); c.quadraticCurveTo(178, 214, 202, 262); c.closePath(); c.fill();
      c.fillStyle = '#1a1e22'; ell(c, 134, 232, 12, 8);
      flyer(c, 78, 150, 2.2, SHE, { span: 1, bill: 5, hook: true, tilt: 0.12, up: 0.2 });
      tag(c, 'home only at night', 110, 282);
    } else if (id === 'eightmillion') {
      backdrop(c, 18, 54, 184, 170, SKY0, SKY1);
      sea(c, 18, 224, 184, 78, 0.9, 1.4, 9);
      flyer(c, 110, 168, 2.5, SHE, { span: 1, bill: 5, hook: true, tilt: -0.2, flash: -0.4 });
      box(c, 'over 8 million km', 110, 96, 176);
      tag(c, 'over 8 million km', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2e5466';
  var IX = { alb: 238, fri: 284, gan: 330, she: 376 }, IY = 86;
  var WX = { alb: 222, fri: 310, gan: 222, she: 310 }, WY = { alb: 140, fri: 140, gan: 206, she: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* an albatross gliding across, rising and falling with the wind but
     never flapping: [how far across it is, 0 to 1; how high, -1 to 1] */
  function gliding(f) { var u = clamp(+f || 0, 0, 1); return [u, Math.sin(u * TAU * 1.5)]; }
  /* a frigatebird's red pouch puffing up, held, then going down: how
     puffed up it is, 0 to 1 */
  function puffing(f) { var u = clamp(+f || 0, 0, 1); return Math.min(ease(clamp(u / 0.35, 0, 1)), ease(clamp((1 - u) / 0.3, 0, 1))); }
  /* a gannet diving into the sea: [how far down its dive it is, 0 to 1;
     how big the splash is, 0 to 1] */
  function diving(f) { var u = clamp(+f || 0, 0, 1); return [ease(clamp((u - 0.15) / 0.45, 0, 1)), Math.min(clamp((u - 0.58) / 0.08, 0, 1), clamp((1 - u) / 0.3, 0, 1))]; }
  /* a shearwater skimming low across the waves: [how far across it is, 0
     to 1; how far it tips, -1 to 1] */
  function skimming(f) { var u = clamp(+f || 0, 0, 1); return [u, Math.sin(u * TAU * 2)]; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, q;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'alb') {
      q = lit ? gliding(f) : [0.5, 0];
      backdrop(c, x, y, WW, 44, SKY0, SKY1);
      sea(c, x, y + 44, WW, 18, f, 0.6, 5);
      flyer(c, x + 10 + q[0] * 64, y + 24 - q[1] * 7, 0.8, ALB, { span: 1.15, bill: 7, hook: true, tilt: -Math.cos(q[0] * TAU * 1.5) * 0.12 });
    } else if (k === 'fri') {
      q = lit ? puffing(f) : 0;
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      sea(c, x, y + 46, WW, 16, 0, 0.6, 4);
      c.fillStyle = BUSHD; ell(c, x + 40, y + 60, 34, 10); c.fillStyle = BUSH; ell(c, x + 34, y + 56, 24, 7);
      percher(c, x + 36, y + 54, 1.55, FRI, { bill: 8, hook: true, tail: 10, pouch: q, legs: 4 });
    } else if (k === 'gan') {
      q = lit ? diving(f) : [0, 0];
      backdrop(c, x, y, WW, 44, SKY0, SKY1);
      sea(c, x, y + 44, WW, 18, f * 0.5, 0.6, 5);
      if (q[0] < 0.98) flyer(c, x + 22 + q[0] * 36, y + 14 + q[0] * 30, 0.62, GAN, { span: 0.95, bill: 7, tilt: 0.2 + q[0] * 0.9 });
      else if (lit && f > 0.7) floater(c, x + 56, y + 50, 0.9, GAN, clamp((f - 0.7) / 0.12, 0, 1));
      splash(c, x + 60, y + 46, q[1], 0.9);
    } else {
      q = lit ? skimming(f) : [0.5, 0.4];
      backdrop(c, x, y, WW, 40, SKY0, SKY1);
      sea(c, x, y + 40, WW, 22, f, 0.6, 6);
      flyer(c, x + 10 + q[0] * 64, y + 32, 0.62, SHE, { span: 1, bill: 5, hook: true, tilt: q[1] * 0.45, flash: q[1] });
    }
    c.restore();
  }
  var SAY = { alb: 'it glides on and on', fri: 'a red pouch puffs up', gan: 'it dives into the sea', she: 'it skims the waves' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-seabirds', BG, 0.6, function (e2) {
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
    if (k === 'alb') { backdrop(c, x - 15, y - 15, 30, 22, SKY0, SKY1); sea(c, x - 15, y + 7, 30, 8, 0, 0.4, 2); flyer(c, x, y - 2, 0.55, ALB, { span: 1.15, bill: 7, hook: true }); }
    else if (k === 'fri') { backdrop(c, x - 15, y - 15, 30, 30, SKY0, SKY1); percher(c, x - 3, y + 15, 0.95, FRI, { bill: 8, hook: true, tail: 10, pouch: 1, legs: 4 }); }
    else if (k === 'gan') { backdrop(c, x - 15, y - 15, 30, 22, SKY0, SKY1); sea(c, x - 15, y + 7, 30, 8, 0, 0.4, 2); flyer(c, x - 1, y - 3, 0.5, GAN, { span: 0.95, bill: 7, tilt: 0.9 }); }
    else { backdrop(c, x - 15, y - 15, 30, 20, SKY0, SKY1); sea(c, x - 15, y + 5, 30, 10, 0, 0.4, 2); flyer(c, x, y, 0.55, SHE, { span: 1, bill: 5, hook: true, tilt: 0.35, flash: 0.8 }); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which seabird is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Seabirds = GG.dr.kit('seabirds', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.gliding = gliding; SET.puffing = puffing; SET.diving = diving; SET.skimming = skimming;
  GG.pickTable(SET, {
    key: 'seabirds', pre: 'ya', per: PER_DAY, order: order, qs: QS, facts: GG.SEABIRDS_FACTS, next: 'nextCard',
    intro: 'Albatrosses, frigatebirds, gannets and shearwaters are four kinds of seabird.',
    q: 'Which seabird is it?',
    run: 'Off to find out\u2026', more: 'And a question about seabirds:',
    at: 'the seabirds board'
  });
  GG.tableBase(SET, { label: ['SEABIRDS', 'seabirds board'], prompt: ['Tap to look at the seabirds board', 'Tap to look at today\u2019s seabirds cards'], spot: [372, -300, -1180, 14, true, 2], key: 'seabirds', pre: 'ya', hint: 'Near here there is a seabirds board. Is each card about an albatross, a frigatebird, a gannet or a shearwater?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a white seabird over the sea on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.lineCap = 'round'; c.lineJoin = 'round';
      backdrop(c, -15, -47, 30, 18, SKY0, SKY1); sea(c, -15, -29, 30, 10, 0, 0.4, 3);
      flyer(c, 0, -38, 0.5, ALB, { span: 1.15, bill: 7, hook: true });
    }], draw: ['ya-stage', GG.dr.scene(SET, 'screen-seabirds', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
