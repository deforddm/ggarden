/* Guin's Garden - v1.410: Dhow, junk, outrigger or coracle?

   A world boats board, four traditional boats from round the world: on
   the left of the card, a picture of something about one of them: the
   dhow (sailing boats of the Red Sea and the Indian Ocean, with one or
   more masts and settee or lateen sails; they often sail south with the
   monsoon in winter or early spring and home again in late spring or
   early summer; in former times the planks of the hull were held
   together with coconut rope; the largest wooden one ever built, in
   Kuwait City, has never been floated), the junk (a Chinese sailing
   ship whose sails have full-length battens, which keep them flat; walls
   inside its hull made watertight rooms; the Keying sailed from China
   round the Cape of Good Hope to the United States and England between
   1846 and 1848), the outrigger canoe (a boat with a float, the ama, at
   its side, which keeps it steady; first built by Austronesian peoples,
   who sailed out from Taiwan across the Indian and Pacific Oceans from
   about 3000 BC; racing them is now a popular sport) or the coracle (a
   small, round, light boat from Wales, made to be carried on its owner's
   back, with a frame of split willow rods woven together; in 1974 Bernard
   Thomas crossed the English Channel in one, in 13 and a half hours); on
   the right, four little windows, where the card's one lights up in gold
   and comes to life: a dhow sails before the monsoon wind, a junk's
   battened sail goes up one panel at a time, an outrigger canoe rocks on
   the waves while its float keeps it steady, and a coracle is paddled
   across a river, turning as it goes. Each day three cards come up, one
   at a time, out of twelve, and she says which it is. The water boards
   have canals, ocean explorers and a tall ship, but none on these boats.
   Checked (December 2026):
   - Wikipedia, Dhow: traditional sailing vessels with one or more masts
     with settee or sometimes lateen sails, of the Red Sea and Indian
     Ocean region; larger ones have crews of about thirty and smaller ones
     about twelve; they often sail south with the monsoon in winter or
     early spring, and back to Arabia in late spring or early summer; in
     former times the planks of the hull were held together by coconut
     rope; some still trade between the Persian Gulf and East Africa with
     sails as their only power; the Al-Hashemi-II, built in Kuwait City in
     1997 to 2001, is the largest wooden dhow ever built, and has never
     been floated.
   - Wikipedia, Junk (ship): a Chinese sailing ship; first river vessels
     with square sails, which took up ocean-going ideas from Southeast
     Asian ships in the Song dynasty, with fully battened rigs by the 12th
     century; the full-length battens keep the sail flat; internal
     bulkheads made compartments that controlled flooding; a big junk's
     rudder could need up to twenty crew in strong weather; the English
     word comes from Portuguese junco, from Malay jong; the Keying sailed
     from China round the Cape of Good Hope to the United States and
     England between 1846 and 1848; in 1955 the Free China sailed about
     6,000 miles from Taiwan to San Francisco in four months.
   - Wikipedia, Outrigger boat: boats with one or more side floats,
     outriggers; first developed by Austronesian-speaking peoples, they
     carried the Austronesian expansion from Taiwan into the islands of
     the Indian and Pacific Oceans from about 3000 BC, as far as
     Madagascar; single outriggers are usual in the Pacific Islands and
     Madagascar, double ones in Island Southeast Asia; the float is called
     the ama in many Polynesian languages, usually on the left side, and
     in Hawaiian the booms are the iako; outrigger canoe racing is a
     popular sport with clubs round the world, and the Molokai Hoe is one
     of its big races; Hokulea and Hawaiiloa sail between Pacific islands
     with traditional navigation and no instruments.
   - Wikipedia, Coracle: a small, rounded, lightweight boat, of Wales,
     Ireland and Scotland, with similar boats in India, Vietnam, Iraq and
     Tibet; a frame of split, interwoven willow rods, tied with willow
     bark, covered today with tarred calico, canvas or fibreglass; paddled
     with one broad paddle at the front; the Welsh coracle is meant to be
     carried on the back; the word is the English spelling of the Welsh
     cwrwgl; the Teifi coracle is flat-bottomed, for shallow rapids; in
     1974 Bernard Thomas crossed the English Channel to France in a Welsh
     coracle, in 13 and a half hours.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.worldboats = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(36,56,72,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10155;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'dho', name: 'Dhow', short: 'Dhow', secret: 'Rides the monsoon' },
    { id: 'jun', name: 'Junk', short: 'Junk', secret: 'Sails with battens' },
    { id: 'out', name: 'Outrigger canoe', short: 'Outrigger', secret: 'A float at its side' },
    { id: 'cor', name: 'Coracle', short: 'Coracle', secret: 'A round willow boat' }
  ];
  var CARDS = [
    { id: 'monsoon', k: 'dho', name: 'Sails with monsoons', ask: 'In winter or early spring it often sails south with the monsoon wind, and sails home again in late spring or early summer.',
      says: 'Dhow! It sails the Red Sea and the Indian Ocean.' },
    { id: 'coconut', k: 'dho', name: 'Coconut rope', ask: 'In former times, the planks of its hull were held together with rope made from coconuts.',
      says: 'Dhow! Its big sails are called lateen or settee sails.' },
    { id: 'floated', k: 'dho', name: 'Never floated', ask: 'The largest wooden one ever built, in Kuwait City, has never even been floated.',
      says: 'Dhow! It is called the Al-Hashemi-II.' },
    { id: 'battens', k: 'jun', name: 'Strips across sails', ask: 'Its sails have long strips called battens all the way across them, which keep each sail flat.',
      says: 'Junk! It is a sailing ship from China.' },
    { id: 'rooms', k: 'jun', name: 'Watertight rooms', ask: 'Walls inside its hull split it into watertight rooms, so water that got in stayed in one room.',
      says: 'Junk! Those walls are called bulkheads.' },
    { id: 'keying', k: 'jun', name: 'Round the Cape', ask: 'One called the Keying sailed from China, round the Cape of Good Hope, to the United States and England, from 1846 to 1848.',
      says: 'Junk! Its English name came from Portuguese, and from jong in Malay.' },
    { id: 'ama', k: 'out', name: 'A float called ama', ask: 'A float called the ama, joined to its side by poles, keeps it steady.',
      says: 'Outrigger canoe! The ama is usually on the left side.' },
    { id: 'taiwan', k: 'out', name: 'Out from Taiwan', ask: 'Austronesian peoples sailed these out from Taiwan, from about 3000 BC, across the Indian and Pacific Oceans.',
      says: 'Outrigger canoe! They reached as far as Madagascar.' },
    { id: 'racing', k: 'out', name: 'Racing clubs', ask: 'Racing them is now a popular sport, with clubs all round the world.',
      says: 'Outrigger canoe! One of the big races is the Molokai Hoe, in Hawaii.' },
    { id: 'onback', k: 'cor', name: 'Carried on the back', ask: 'This little round boat from Wales is made to be carried on its owner\u2019s back.',
      says: 'Coracle! It is paddled from the front with one broad paddle.' },
    { id: 'willow', k: 'cor', name: 'Woven willow', ask: 'Its frame is made of split willow rods woven together and tied with willow bark.',
      says: 'Coracle! Today it is covered with tarred cloth, canvas or fibreglass.' },
    { id: 'channel', k: 'cor', name: 'Across the Channel', ask: 'In 1974 Bernard Thomas crossed the English Channel to France in one, in 13 and a half hours.',
      says: 'Coracle! Its name comes from the Welsh word cwrwgl.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'dhowq', q: 'Which winds do dhows often sail with?',
      opts: ['The monsoon winds', 'Hurricane winds', 'No wind at all'], right: 0,
      why: 'Dhows often sail south with the monsoon in winter or early spring, and home again in late spring or early summer.' },
    { id: 'ropeq', q: 'In former times, what held the planks of a dhow\u2019s hull together?',
      opts: ['Coconut rope', 'Glue', 'Sticky tape'], right: 0,
      why: 'In former times, the planks of a dhow\u2019s hull were held together with coconut rope.' },
    { id: 'battenq', q: 'What are the long strips across a junk\u2019s sails called?',
      opts: ['Battens', 'Bulkheads', 'Rudders'], right: 0,
      why: 'Battens run all the way across a junk\u2019s sails and keep them flat. Bulkheads are the walls inside its hull.' },
    { id: 'bulkq', q: 'What do the walls inside a junk\u2019s hull make?',
      opts: ['Watertight rooms', 'Windows', 'Sails'], right: 0,
      why: 'The walls, called bulkheads, split the hull into watertight rooms.' },
    { id: 'amaq', q: 'What is the float on an outrigger canoe called in many Polynesian languages?',
      opts: ['The ama', 'The keel', 'The mast'], right: 0,
      why: 'In many Polynesian languages the float is called the ama.' },
    { id: 'austroq', q: 'Which peoples first built outrigger boats?',
      opts: ['Austronesian peoples', 'The Vikings', 'The Romans'], right: 0,
      why: 'Outrigger boats were first built by Austronesian peoples, who sailed out from Taiwan.' },
    { id: 'welshq', q: 'The word coracle comes from a word in which language?',
      opts: ['Welsh', 'Spanish', 'Japanese'], right: 0,
      why: 'Coracle is the English spelling of the Welsh word cwrwgl.' },
    { id: 'channelq', q: 'In 1974, what did Bernard Thomas cross in a coracle?',
      opts: ['The English Channel', 'The whole Pacific Ocean', 'The Sahara'], right: 0,
      why: 'In 1974 Bernard Thomas crossed the English Channel to France in a Welsh coracle, in 13 and a half hours.' }
  ];
  GG.WORLDBOATS_FACTS = [
    'Dhows have one or more masts, with settee or sometimes lateen sails.',
    'A large dhow has a crew of about thirty, and a smaller one about twelve.',
    'Some dhows still sail between the Persian Gulf and East Africa, with only their sails to push them.',
    'Junks were first river boats with square sails, and took up ocean-going ideas from Southeast Asian ships in the Song dynasty.',
    'Chinese junks had sails with full-length battens by the 12th century.',
    'A big junk\u2019s rudder could need up to twenty people to turn it in strong weather.',
    'In 1955 the Free China, a junk, sailed about 6,000 miles from Taiwan to San Francisco in four months.',
    'Double-outrigger boats are usual in Island Southeast Asia, and single-outrigger boats in the Pacific Islands and Madagascar.',
    'In Hawaiian, the poles that join an outrigger float to the hull are called iako.',
    'The voyaging canoes Hokulea and Hawaiiloa sail between Pacific islands, finding their way without instruments.',
    'The Teifi coracle, from Wales, has a flat bottom, so it can get over shallow rapids.',
    'Boats like the coracle are also found in India, Vietnam, Iraq and Tibet.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SEA = '#3a8ac8', WOODB = '#8a5a32', WOODD = '#6a4022', WOODL = '#b07a48', SAILC = '#f4ecd8', SAILD = '#d8ccb0',
    JSAIL = '#c8703a', JSAILD = '#9a4a22', TAR = '#3a2e26', WILLOW = '#b8925a', SKIN = '#d8a07a', SHIRT = '#4a8ad8';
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
  /* the sea from y down, with a few wave lines that drift by ph */
  function sea(c, x, y, w, h, ph, col) {
    c.fillStyle = col || SEA; c.fillRect(x, y, w, h);
    nib(c, 'rgba(255,255,255,0.45)', 1.5);
    for (var i = 0; i < 7; i++) { var wx = x + (((i * 37 + (ph || 0)) % w) + w) % w, wy = y + 5 + ((i * 23) % Math.max(1, h - 6)); sline(c, wx, wy, wx + 10, wy); }
  }
  /* a dhow sailing right, its waterline at (x, y), s big: a long curved
     hull and one big three-cornered sail on a mast that leans forward */
  function dhow(c, x, y, s, fill) {
    c.fillStyle = WOODD; poly(c, [[x - 40 * s, y - 14 * s], [x + 44 * s, y - 10 * s], [x + 30 * s, y + 4 * s], [x - 32 * s, y + 4 * s]]); c.fill();
    c.fillStyle = WOODB; poly(c, [[x - 40 * s, y - 14 * s], [x + 44 * s, y - 10 * s], [x + 41 * s, y - 6 * s], [x - 38 * s, y - 9 * s]]); c.fill();
    nib(c, WOODD, 2.4 * s); sline(c, x - 2 * s, y - 10 * s, x + 4 * s, y - 70 * s);
    var b = clamp(fill == null ? 1 : fill, 0, 1);
    c.fillStyle = SAILC;
    c.beginPath(); c.moveTo(x - 36 * s, y - 20 * s); c.lineTo(x + 20 * s, y - 80 * s); c.quadraticCurveTo(x + (22 + 18 * b) * s, y - 40 * s, x + 30 * s, y - 16 * s); c.closePath(); c.fill();
    nib(c, SAILD, 1.5 * s); c.stroke();
    nib(c, WOODD, 2 * s); sline(c, x - 38 * s, y - 18 * s, x + 22 * s, y - 82 * s);
  }
  /* a junk sailing right, waterline at (x, y), s big, its two sails
     raised up (0 to 1) of the way, each panel between its battens */
  function junk(c, x, y, s, up) {
    up = clamp(up == null ? 1 : up, 0, 1);
    c.fillStyle = WOODD; poly(c, [[x - 44 * s, y - 22 * s], [x - 30 * s, y - 12 * s], [x + 36 * s, y - 12 * s], [x + 46 * s, y - 18 * s], [x + 34 * s, y + 4 * s], [x - 34 * s, y + 4 * s]]); c.fill();
    c.fillStyle = WOODB; c.fillRect(x - 32 * s, y - 12 * s, 66 * s, 4 * s);
    [[-8, 70, 30], [24, 54, 22]].forEach(function (M) {
      var mx = x + M[0] * s, top = y - M[1] * s, w = M[2] * s;
      nib(c, WOODD, 2 * s); sline(c, mx, y - 10 * s, mx, top);
      var n = 5, h = (y - 16 * s - top), shown = Math.max(1, Math.round(n * up)), ph = h / n;
      for (var i = 0; i < shown; i++) {
        var py = y - 16 * s - (i + 1) * ph, fan = 1 + i * 0.06;
        c.fillStyle = i % 2 ? JSAIL : '#d07a44'; c.fillRect(mx - w * 0.35 * fan, py, w * fan, ph);
        nib(c, JSAILD, 1.6 * s); sline(c, mx - w * 0.35 * fan, py, mx + w * 0.65 * fan, py);
      }
    });
  }
  /* a paddler from the waist up at (x, y), s big, the paddle at ph (0 to 1 through a stroke) */
  function paddler(c, x, y, s, ph, side) {
    side = side || 1;
    c.fillStyle = SHIRT; GG.roundRect(c, x - 5 * s, y - 16 * s, 10 * s, 16 * s, 4 * s); c.fill();
    c.fillStyle = SKIN; circ(c, x, y - 22 * s, 6 * s);
    c.fillStyle = '#4a3020'; ell(c, x, y - 26 * s, 6 * s, 3 * s);
    var a = -0.5 + Math.sin((ph || 0) * TAU) * 0.5;
    var px = x + side * Math.cos(a) * 8 * s, py = y - 12 * s;
    nib(c, WOODL, 2 * s); sline(c, px - side * 6 * s, py - 12 * s, px + side * 10 * s, py + 18 * s);
    c.fillStyle = WOODL; ell(c, px + side * 11 * s, py + 21 * s, 3 * s, 6 * s, side * -0.5);
  }
  /* an outrigger canoe going right, waterline at (x, y), s big, rocked by tilt (radians); its float, the ama, lies behind it */
  function outrigger(c, x, y, s, tilt, ph) {
    c.save(); c.translate(x, y); c.rotate(tilt || 0);
    /* the ama, a little further off, and the two booms that reach to it */
    c.fillStyle = '#7a5a32'; ell(c, 4 * s, -13 * s, 34 * s, 3.6 * s); c.fillStyle = '#9a7a4a'; ell(c, 4 * s, -14 * s, 30 * s, 1.6 * s);
    nib(c, WOODD, 2.4 * s); c.beginPath(); c.moveTo(-14 * s, -6 * s); c.quadraticCurveTo(-12 * s, -16 * s, -10 * s, -12 * s); c.moveTo(16 * s, -6 * s); c.quadraticCurveTo(18 * s, -16 * s, 20 * s, -12 * s); c.stroke();
    c.fillStyle = WOODD; poly(c, [[-48 * s, -8 * s], [48 * s, -8 * s], [40 * s, 2 * s], [-40 * s, 2 * s]]); c.fill();
    c.fillStyle = WOODL; c.fillRect(-46 * s, -8 * s, 92 * s, 2.4 * s);
    paddler(c, -16 * s, -6 * s, 0.8 * s, ph || 0, 1); paddler(c, 14 * s, -6 * s, 0.8 * s, (ph || 0) + 0.1, 1);
    c.restore();
  }
  /* a coracle at (x, y), s big, seen from the side, with its paddler at the front, turned by rot (0 to 1) */
  function coracle(c, x, y, s, rot, ph) {
    var k = Math.cos((rot || 0) * TAU);
    c.fillStyle = TAR; c.beginPath(); c.ellipse(x, y - 6 * s, 26 * s, 16 * s, 0, 0, Math.PI); c.fill();
    c.fillStyle = '#5a4636'; ell(c, x, y - 6 * s, 26 * s, 6 * s);
    c.fillStyle = '#2a2018'; ell(c, x, y - 6 * s, 22 * s, 4.4 * s);
    paddler(c, x + k * 6 * s, y - 6 * s, 0.85 * s, ph || 0, k >= 0 ? 1 : -1);
  }
  /* a woven willow frame, a round bowl of crossing rods, at (x, y), s big */
  function willowBowl(c, x, y, s) {
    nib(c, WILLOW, 3 * s);
    for (var i = -3; i <= 3; i++) { c.beginPath(); c.ellipse(x + i * 7 * s, y, 4 * s + Math.abs(i) * 0.5, 22 * s, 0, 0, Math.PI); c.stroke(); }
    for (var j = 0; j < 4; j++) { c.beginPath(); c.ellipse(x, y + j * 5 * s, (34 - j * 5) * s, (5 + j) * s * 0.6, 0, 0, Math.PI); c.stroke(); }
    nib(c, '#8a6a3a', 3.4 * s); c.beginPath(); c.ellipse(x, y, 34 * s, 8 * s, 0, 0, TAU); c.stroke();
  }
  function palm(c, x, y, s) {
    nib(c, '#8a6a3a', 5 * s); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 10 * s, y - 40 * s, x + 4 * s, y - 80 * s); c.stroke();
    c.fillStyle = '#3a8a3a';
    for (var i = 0; i < 6; i++) { var a = -Math.PI / 2 + (i - 2.5) * 0.55; c.save(); c.translate(x + 4 * s, y - 80 * s); c.rotate(a); c.beginPath(); c.ellipse(16 * s, 0, 18 * s, 4 * s, 0.3, 0, TAU); c.fill(); c.restore(); }
    c.fillStyle = '#6a4a2a'; circ(c, x + 1 * s, y - 74 * s, 4 * s); circ(c, x + 8 * s, y - 73 * s, 4 * s);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'monsoon') {
      backdrop(c, 18, 54, 184, 248, '#9ad0f4', '#d8eefa');
      sea(c, 18, 214, 184, 88, 0);
      dhow(c, 104, 218, 1.3, 1);
      nib(c, 'rgba(255,255,255,0.9)', 4); [[28, 100, 70], [24, 140, 60], [30, 180, 54]].forEach(function (L) { sline(c, L[0], L[1], L[0] + L[2], L[1]); });
      c.fillStyle = 'rgba(255,255,255,0.9)'; [[100, 100], [86, 140], [86, 180]].forEach(function (A) { poly(c, [[A[0], A[1] - 7], [A[0] + 10, A[1]], [A[0], A[1] + 7]]); c.fill(); });
      tag(c, 'sails with monsoons', 110, 282);
    } else if (id === 'coconut') {
      backdrop(c, 18, 54, 184, 248, '#a8d8f4', '#e0f2fa');
      c.fillStyle = '#f0dca8'; c.fillRect(18, 210, 184, 92);
      palm(c, 50, 238, 1.4);
      /* two planks, stitched together with rope */
      c.fillStyle = WOODB; c.fillRect(96, 196, 96, 18); c.fillStyle = WOODL; c.fillRect(96, 216, 96, 18);
      nib(c, '#d8b878', 3); for (var k = 0; k < 6; k++) { var sx = 104 + k * 15; sline(c, sx, 204, sx + 6, 226); }
      c.fillStyle = '#d8b878'; ell(c, 150, 250, 22, 7); c.fillStyle = '#c0a060'; ell(c, 150, 248, 14, 4);
      tag(c, 'coconut rope', 110, 282);
    } else if (id === 'floated') {
      backdrop(c, 18, 54, 184, 248, '#f4e0b8', '#f8ecd4');
      c.fillStyle = '#e0c890'; c.fillRect(18, 236, 184, 66);
      /* a very big wooden ship, standing on dry land, and a person beside it */
      c.fillStyle = '#8a8e98'; c.fillRect(60, 226, 6, 12); c.fillRect(150, 226, 6, 12);
      c.fillStyle = WOODD; poly(c, [[24, 150], [196, 140], [178, 226], [40, 226]]); c.fill();
      c.fillStyle = WOODB; for (var p = 0; p < 5; p++) c.fillRect(30 + p * 2, 160 + p * 14, 160 - p * 4, 5);
      nib(c, WOODD, 4); sline(c, 100, 150, 108, 64); sline(c, 150, 146, 156, 84);
      c.fillStyle = SHIRT; c.fillRect(186, 216, 6, 16); c.fillStyle = SKIN; circ(c, 189, 211, 4);
      tag(c, 'never floated', 110, 282);
    } else if (id === 'battens') {
      backdrop(c, 18, 54, 184, 248, '#b8dcf4', '#e4f2fa');
      sea(c, 18, 226, 184, 76, 0);
      junk(c, 110, 230, 2, 1);
      tag(c, 'strips across sails', 110, 282);
    } else if (id === 'rooms') {
      backdrop(c, 18, 54, 184, 248, '#b8dcf4', '#e4f2fa');
      sea(c, 18, 232, 184, 70, 0);
      /* the junk's hull, cut open along its side: two walls inside make three rooms, and water that got into one stays there */
      c.fillStyle = WOODD; c.beginPath(); c.moveTo(22, 150); c.lineTo(198, 140); c.quadraticCurveTo(190, 236, 150, 240); c.lineTo(66, 240); c.quadraticCurveTo(30, 230, 22, 150); c.closePath(); c.fill();
      c.fillStyle = '#f4e8d0'; c.beginPath(); c.moveTo(34, 160); c.lineTo(186, 152); c.quadraticCurveTo(180, 226, 148, 230); c.lineTo(70, 230); c.quadraticCurveTo(40, 222, 34, 160); c.closePath(); c.fill();
      c.save(); c.beginPath(); c.moveTo(34, 160); c.lineTo(186, 152); c.quadraticCurveTo(180, 226, 148, 230); c.lineTo(70, 230); c.quadraticCurveTo(40, 222, 34, 160); c.closePath(); c.clip();
      c.fillStyle = '#5aa8e0'; c.fillRect(132, 204, 60, 30); c.restore();
      c.fillStyle = WOODB; c.fillRect(82, 156, 10, 76); c.fillRect(128, 154, 10, 78);
      c.fillStyle = WOODL; c.fillRect(24, 146, 176, 8);
      nib(c, WOODD, 3); sline(c, 110, 146, 110, 64);
      c.fillStyle = JSAIL; c.fillRect(92, 74, 46, 60); nib(c, JSAILD, 2); for (var b2 = 0; b2 < 5; b2++) sline(c, 92, 74 + b2 * 12, 138, 74 + b2 * 12);
      tag(c, 'watertight rooms', 110, 282);
    } else if (id === 'keying') {
      backdrop(c, 18, 54, 184, 248, '#9ad0f4', '#d8eefa');
      sea(c, 18, 210, 184, 92, 0);
      /* a rocky cape at the right, and the junk sailing round it */
      c.fillStyle = '#7a8a5a'; poly(c, [[150, 212], [168, 150], [196, 126], [202, 212]]); c.fill();
      c.fillStyle = '#5a6a4a'; poly(c, [[168, 150], [178, 170], [160, 212], [150, 212]]); c.fill();
      junk(c, 82, 214, 1.1, 1);
      box(c, '1846', 64, 96, 70);
      tag(c, 'round the Cape', 110, 282);
    } else if (id === 'ama') {
      backdrop(c, 18, 54, 184, 248, '#a8dcf4', '#e0f2fa');
      sea(c, 18, 176, 184, 126, 0, '#3aa0c8');
      outrigger(c, 110, 210, 1.7, 0, 0.2);
      /* an arrow to the float */
      nib(c, '#ffffff', 3); sline(c, 160, 140, 148, 180); c.fillStyle = '#ffffff'; poly(c, [[142, 178], [154, 184], [150, 172]]); c.fill();
      tag(c, 'a float called ama', 110, 282);
    } else if (id === 'taiwan') {
      backdrop(c, 18, 54, 184, 248, '#3a8ac8', '#2a6aa8');
      /* islands, and dotted ways out between them */
      c.fillStyle = '#6ab04a'; [[50, 110, 16, 22], [150, 140, 12, 9], [90, 220, 10, 7], [170, 230, 8, 12], [120, 180, 6, 5]].forEach(function (I) { ell(c, I[0], I[1], I[2], I[3]); });
      nib(c, 'rgba(255,255,255,0.8)', 2.4); c.setLineDash([5, 7]);
      c.beginPath(); c.moveTo(60, 124); c.quadraticCurveTo(110, 130, 146, 144); c.moveTo(58, 128); c.quadraticCurveTo(70, 190, 88, 216); c.moveTo(62, 126); c.quadraticCurveTo(140, 190, 166, 226); c.stroke(); c.setLineDash([]);
      box(c, '3000 BC', 140, 86, 90);
      tag(c, 'out from Taiwan', 110, 282);
    } else if (id === 'racing') {
      backdrop(c, 18, 54, 184, 248, '#a8dcf4', '#e0f2fa');
      sea(c, 18, 140, 184, 162, 0, '#3aa0c8');
      outrigger(c, 96, 180, 0.95, 0, 0.1);
      outrigger(c, 120, 238, 0.95, 0, 0.5);
      /* a finishing flag */
      c.fillStyle = '#8a8e98'; c.fillRect(186, 120, 3, 120); c.fillStyle = '#ffffff'; c.fillRect(170, 120, 16, 12); c.fillStyle = INK; c.fillRect(170, 120, 8, 6); c.fillRect(178, 126, 8, 6);
      tag(c, 'racing clubs', 110, 282);
    } else if (id === 'onback') {
      backdrop(c, 18, 54, 184, 248, '#b8dcf0', '#e4f2f8');
      c.fillStyle = '#7ac05a'; c.fillRect(18, 200, 184, 102); c.fillStyle = '#5aa8e0'; c.fillRect(18, 252, 184, 50);
      /* someone walking along the bank with a coracle on their back, its round bowl tipped up behind them, its paddle in hand */
      c.fillStyle = '#3a4a6a'; c.fillRect(104, 214, 6, 26); c.fillRect(116, 214, 6, 26);
      c.save(); c.translate(98, 176); c.rotate(-0.25);
      c.fillStyle = '#c8a870'; ell(c, 0, 0, 30, 40);
      nib(c, '#a88850', 2); for (var q = -2; q <= 2; q++) { c.beginPath(); c.ellipse(q * 10, 0, 3 + Math.abs(q), 38 - Math.abs(q) * 5, 0, 0, TAU); c.stroke(); }
      nib(c, '#8a6a3a', 4); c.beginPath(); c.ellipse(0, 0, 30, 40, 0, 0, TAU); c.stroke();
      c.restore();
      c.fillStyle = SHIRT; GG.roundRect(c, 102, 180, 22, 36, 6); c.fill();
      nib(c, '#5a4636', 3); sline(c, 104, 184, 122, 206);
      c.fillStyle = SKIN; circ(c, 118, 170, 9); c.fillStyle = '#4a3020'; ell(c, 116, 164, 9, 5);
      nib(c, WOODL, 3); sline(c, 126, 196, 156, 238); c.fillStyle = WOODL; ell(c, 158, 242, 5, 9, -0.5);
      tag(c, 'carried on the back', 110, 282);
    } else if (id === 'willow') {
      backdrop(c, 18, 54, 184, 248, '#e8f0d8', '#d4e4c0');
      willowBowl(c, 110, 170, 2);
      nib(c, '#8aa850', 2); for (var w2 = 0; w2 < 6; w2++) { c.beginPath(); c.moveTo(30 + w2 * 30, 54); c.quadraticCurveTo(36 + w2 * 30, 90, 30 + w2 * 30, 120); c.stroke(); }
      tag(c, 'woven willow', 110, 282);
    } else if (id === 'channel') {
      backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#dceef8');
      sea(c, 18, 170, 184, 132, 0);
      /* white cliffs on one side, the far coast on the other, and a coracle between */
      c.fillStyle = '#f4f4ee'; poly(c, [[18, 120], [54, 124], [62, 172], [18, 172]]); c.fill(); c.fillStyle = '#7ac05a'; c.fillRect(18, 114, 38, 8);
      c.fillStyle = '#9ab070'; poly(c, [[170, 162], [202, 150], [202, 172], [164, 172]]); c.fill();
      coracle(c, 112, 216, 1.1, 0.1, 0.3);
      box(c, '1974', 110, 92, 70);
      tag(c, 'across the Channel', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#243848';
  var IX = { dho: 238, jun: 284, out: 330, cor: 376 }, IY = 86;
  var WX = { dho: 222, jun: 310, out: 222, cor: 310 }, WY = { dho: 140, jun: 140, out: 206, cor: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far up the junk's sails are, f of the way through its go: raised one panel at a time, then held */
  function sailUp(f) { f = clamp(+f || 0, 0, 1); return f < 0.7 ? 0.2 + 0.8 * f / 0.7 : 1; }
  /* how far the outrigger canoe leans, t seconds in: a little either way, as the waves pass */
  function rock(t) { return Math.sin((+t || 0) * 2.6) * 0.07; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, tt = lit ? (+t || 0) : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'dho') {
      /* a dhow sails along, its sail full of the monsoon wind */
      backdrop(c, x, y, WW, WH, '#9ad0f4', '#d8eefa');
      sea(c, x, y + 44, WW, 18, -tt * 20);
      nib(c, 'rgba(255,255,255,0.9)', 1.6); for (var i = 0; i < 3; i++) { var wx = x + ((i * 30 + tt * 50) % 100) - 12; sline(c, wx, y + 12 + i * 10, wx + 12, y + 12 + i * 10); }
      dhow(c, lit ? x + 4 + f * 70 : x + 42, y + 46, 0.42, 1);
    } else if (k === 'jun') {
      /* a junk's battened sails go up, one panel at a time */
      backdrop(c, x, y, WW, WH, '#b8dcf4', '#e4f2fa');
      sea(c, x, y + 46, WW, 16, tt * 6);
      junk(c, x + 42, y + 48, 0.62, lit ? sailUp(f) : 1);
    } else if (k === 'out') {
      /* an outrigger canoe rocks on the waves, its float keeping it steady */
      backdrop(c, x, y, WW, WH, '#a8dcf4', '#e0f2fa');
      sea(c, x, y + 34, WW, 28, tt * 10, '#3aa0c8');
      outrigger(c, x + 42, y + 46, 0.62, rock(tt), tt * 0.8);
    } else {
      /* a coracle is paddled across a river, turning as it goes */
      backdrop(c, x, y, WW, WH, '#7ac05a', '#6ab04a');
      c.fillStyle = '#5aa8e0'; c.fillRect(x, y + 20, WW, 30);
      nib(c, 'rgba(255,255,255,0.5)', 1.2); for (var j = 0; j < 4; j++) { var rx = x + ((j * 23 + tt * 12) % 96) - 6; sline(c, rx, y + 26 + (j % 2) * 16, rx + 8, y + 26 + (j % 2) * 16); }
      coracle(c, lit ? x + 14 + f * 56 : x + 42, y + 44, 0.62, lit ? f : 0.1, tt * 1.2);
    }
    c.restore();
  }
  var SAY = { dho: 'sails full of wind', jun: 'its sail going up', out: 'rocking, but steady', cor: 'paddled across' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-worldboats', BG, 0.6, function (e2) {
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
    c.fillStyle = k === 'cor' ? '#5aa8e0' : '#b8dcf4'; c.fillRect(x - 15, y - 15, 30, 30);
    c.fillStyle = SEA; c.fillRect(x - 15, y + 6, 30, 10);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'dho') dhow(c, x, y + 8, 0.26, 1);
    else if (k === 'jun') junk(c, x - 1, y + 9, 0.32, 1);
    else if (k === 'out') outrigger(c, x, y + 9, 0.3, 0, 0.2);
    else coracle(c, x, y + 8, 0.42, 0.1, 0.3);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which boat is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.WorldBoats = GG.dr.kit('worldboats', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.sailUp = sailUp; SET.rock = rock;
  GG.pickTable(SET, {
    key: 'worldboats', pre: 'vu', per: PER_DAY, order: order, qs: QS, facts: GG.WORLDBOATS_FACTS, next: 'nextCard',
    intro: 'The dhow, the junk, the outrigger canoe and the coracle are four boats from round the world.',
    q: 'Which boat is it?',
    run: 'Off to find out\u2026', more: 'And a question about boats from round the world:',
    at: 'the world boats board'
  });
  GG.tableBase(SET, { label: ['WORLD BOATS', 'world boats board'], prompt: ['Tap to look at world boats', 'Tap to look at today\u2019s boat cards'], spot: [337, 1180, -300, 14, true, 2], key: 'worldboats', pre: 'vu', hint: 'Near here there is a world boats board. Is each card about a dhow, a junk, an outrigger canoe or a coracle?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a dhow on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#b8dcf4'; c.fillRect(-15, -47, 30, 28);
      c.fillStyle = SEA; c.fillRect(-15, -27, 30, 8);
      c.lineCap = 'round'; c.lineJoin = 'round';
      dhow(c, 0, -24, 0.26, 1);
    }], draw: ['vu-stage', GG.dr.scene(SET, 'screen-worldboats', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
