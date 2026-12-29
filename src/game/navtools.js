/* Guin's Garden - v1.422: Compass, astrolabe, sextant or chronometer?

   A navigation board, four tools sailors used to find their way at sea:
   on the left of the card, a picture of something about one of them: the
   magnetic compass (a magnetised needle floating in a bowl of water; the
   first record of sailors using one, from China, between 1111 and 1117;
   Alexander Neckam, about 1190, the first record of one in Europe), the
   mariner's astrolabe (held up to measure how high the Sun was at noon;
   an open brass ring, so the wind blew through it; made heavy, with extra
   brass low down, to hang steady), the sextant (its frame a sixth of a
   circle; its two mirrors, measuring the angle between the Sun or a star
   and the horizon; Buzz Aldrin used one on Gemini XII in 1966) or the
   marine chronometer (John Harrison's H4, just 5 seconds slow after its
   voyage to Jamaica in 1761; H4 like a big pocket watch, 12 cm across;
   kept below deck in a box hung in gimbals, so it stays level); on the
   right, four little windows, where the card's one lights up in gold and
   comes to life: a compass needle swings and settles on north, an
   astrolabe's arm turns up to sight the Sun, a sextant brings the Sun
   down to sit on the horizon, and a chronometer keeps level in its box
   while the ship rolls. Each day three cards come up, one at a time, out
   of twelve, and she says which tool it is about. The leaf compass and
   the magnets boards have compasses, but no board is about finding the
   way at sea.
   Checked (December 2026):
   - Wikipedia, History of the compass: the earliest clear record of a
     magnetic compass used at sea is in Zhu Yu's Pingzhou Table Talks,
     from 1111 to 1117, in China, in the Song dynasty; the first sure
     mention of a magnetised needle in Chinese writing is from 1088, and
     Shen Kuo noted that such a needle sometimes pointed south, sometimes
     north; the first clear account of magnetic declination is from 880;
     the first record of the compass in Europe, 1190, from Alexander
     Neckam, describes a magnetised needle used by sailors, and is earlier
     than the first in the Muslim world, 1232; the earliest compasses in
     Europe were magnetic needles floating in a bowl of water, and in
     China the sailor's compass stayed so until the 16th century; Flavio
     Gioja, a pilot from Amalfi, is said by tradition to have hung the
     needle over a compass card; Peregrinus described pivoting needles in
     glass boxes in 1269.
   - Wikipedia, Mariner's astrolabe: used to find a ship's latitude by
     measuring the Sun's height at noon; a graduated circle with an
     alidade; an open frame, so the wind passes through and it moves less;
     extra brass low down, as weight helped on a heaving deck; made and
     perfected by Portuguese navigators, known by the end of the 15th
     century; replaced by more exact and easier instruments such as the
     Davis quadrant, and by the late 18th century sailors used the sextant.
   - Wikipedia, Sextant: a doubly reflecting instrument that measures the
     angle between two visible objects, mostly a heavenly body and the
     horizon; its frame is about a sixth of a circle, 60 degrees, and its
     scale runs to 120; sextans is Latin for one sixth; a horizon mirror
     and an index mirror; first made around 1731 by John Hadley and Thomas
     Godfrey, and the idea was later found in Isaac Newton's unpublished
     writings; used for noon sights of the Sun, and for lunar distances,
     to find Greenwich time and longitude; a practical back-up on ships;
     Buzz Aldrin used a sextant and chart on Gemini XII in 1966; Carlos
     Viegas Gago Coutinho changed it for aircraft in 1922.
   - Wikipedia, Marine chronometer and John Harrison: a precision clock
     carried on a ship, to find longitude by comparing Greenwich time with
     the time where the ship is; John Harrison, an English joiner and
     clockmaker, worked on it for 31 years; it took five years to build
     H1, and seventeen on H3; H4, dated 1759, looked like a large pocket
     watch 12 cm across; in 1761 it went by sea to Jamaica and was found to
     be 5 seconds slow; good mechanical chronometers keep time to within
     half a second a day; they were kept below deck in a box hung in
     gimbals, so they stayed dial up; H1 to H4 are on show at the Royal
     Observatory, Greenwich.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.navtools = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(26,36,52,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10515;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'com', name: 'Magnetic compass', short: 'Compass', secret: 'A magnetised needle' },
    { id: 'ast', name: 'Mariner\u2019s astrolabe', short: 'Astrolabe', secret: 'A heavy brass ring' },
    { id: 'sex', name: 'Sextant', short: 'Sextant', secret: 'Mirrors and an arc' },
    { id: 'chr', name: 'Marine chronometer', short: 'Chronometer', secret: 'A clock for the sea' }
  ];
  var CARDS = [
    { id: 'floatbowl', k: 'com', name: 'Floating in a bowl', ask: 'At first it was a magnetised needle, floating in a bowl of water.',
      says: 'Magnetic compass! The first ones in Europe were like this too.' },
    { id: 'firstatsea', k: 'com', name: 'First used at sea', ask: 'The first record of sailors using one comes from China, from between 1111 and 1117.',
      says: 'Magnetic compass! It is in a book by Zhu Yu, from the time of the Song dynasty.' },
    { id: 'neckam', k: 'com', name: 'Sailors of Europe', ask: 'Around 1190, Alexander Neckam wrote of sailors finding their way with a magnetised needle.',
      says: 'Magnetic compass! It is the first record of one in Europe.' },
    { id: 'noonsun', k: 'ast', name: 'The Sun at noon', ask: 'Sailors held it up to measure how high the Sun was at noon, to find how far north or south they were.',
      says: 'Mariner\u2019s astrolabe! How far north or south a place is, is called its latitude.' },
    { id: 'windthrough', k: 'ast', name: 'Wind blows through', ask: 'It was an open brass ring, not a solid plate, so that the wind could blow through it.',
      says: 'Mariner\u2019s astrolabe! That way it swung less in the wind.' },
    { id: 'heavybrass', k: 'ast', name: 'Heavy on purpose', ask: 'It was made heavy, with extra brass low down, to hang steady on a rolling deck.',
      says: 'Mariner\u2019s astrolabe! Portuguese navigators made it and made it better.' },
    { id: 'onesixth', k: 'sex', name: 'A sixth of a circle', ask: 'Its frame is shaped like one sixth of a circle, and that is where its name comes from.',
      says: 'Sextant! Sextans is the Latin word for one sixth.' },
    { id: 'mirrors', k: 'sex', name: 'Two mirrors', ask: 'It has two mirrors, and measures the angle between the Sun or a star and the horizon.',
      says: 'Sextant! John Hadley and Thomas Godfrey first made one, around 1731.' },
    { id: 'inspace', k: 'sex', name: 'Used in space', ask: 'In 1966, Buzz Aldrin used one, with a chart, on the Gemini XII flight into space.',
      says: 'Sextant! Ships still carry one, in case other ways fail.' },
    { id: 'fiveseconds', k: 'chr', name: 'Just 5 seconds slow', ask: 'In 1761 one was taken across the sea to Jamaica, and when it got there it was just 5 seconds slow.',
      says: 'Marine chronometer! It was John Harrison\u2019s H4.' },
    { id: 'bigwatch', k: 'chr', name: 'Like a big watch', ask: 'John Harrison\u2019s H4 looked like a big pocket watch, 12 cm across.',
      says: 'Marine chronometer! It is dated 1759.' },
    { id: 'gimbals', k: 'chr', name: 'Kept level', ask: 'It was kept below deck in a box hung in gimbals, so that its face stayed level as the ship rolled.',
      says: 'Marine chronometer! It told sailors the time at Greenwich, far out at sea.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'southq', q: 'In 1088, what did Shen Kuo notice about a magnetised needle?',
      opts: ['It sometimes pointed south', 'It turned blue', 'It sang'], right: 0,
      why: 'Shen Kuo wrote that a needle made this way sometimes pointed south, and sometimes north.' },
    { id: 'cardq', q: 'What did sailors later hang the compass needle over?',
      opts: ['A compass card', 'A spinning wheel', 'A paper map'], right: 0,
      why: 'With the needle over a compass card, the sailor\u2019s compass was easier to read. The story goes that Flavio Gioja, from Amalfi in Italy, did it first.' },
    { id: 'portugalq', q: 'Navigators from which country made the mariner\u2019s astrolabe and made it better?',
      opts: ['Portugal', 'Switzerland', 'Japan'], right: 0,
      why: 'Portuguese navigators made it and made it better, more than 500 years ago.' },
    { id: 'quadrantq', q: 'Which instrument took the place of the mariner\u2019s astrolabe?',
      opts: ['The Davis quadrant', 'The thermometer', 'The kite'], right: 0,
      why: 'The Davis quadrant was more exact and easier to use.' },
    { id: 'lunarq', q: 'Measuring the Moon with a sextant could tell sailors the time at Greenwich. What did that help them find?',
      opts: ['Their longitude', 'The weather tomorrow', 'How deep the sea was'], right: 0,
      why: 'Knowing the time at Greenwich lets sailors work out their longitude, how far east or west they are.' },
    { id: 'aircraftq', q: 'In 1922, Carlos Viegas Gago Coutinho changed the sextant so that it could be used where?',
      opts: ['In aircraft', 'Under water', 'In mines'], right: 0,
      why: 'He changed the sextant so that people could find their way in aircraft.' },
    { id: 'joinerq', q: 'What was John Harrison\u2019s work, besides making clocks?',
      opts: ['A joiner, working with wood', 'A painter', 'A sailor'], right: 0,
      why: 'John Harrison was an English joiner and clockmaker.' },
    { id: 'greenwichq', q: 'Where can John Harrison\u2019s H1, H2, H3 and H4 be seen today?',
      opts: ['The Royal Observatory, Greenwich', 'On a little island in the Pacific Ocean', 'At the top of a lighthouse'], right: 0,
      why: 'All four are on show at the Royal Observatory, Greenwich.' }
  ];
  GG.NAVTOOLS_FACTS = [
    'In China, the sailor\u2019s compass stayed a needle floating in a bowl of water until the 16th century.',
    'The first clear account of magnetic declination, the way a compass needle points a little away from true north, is from China, from 880.',
    'The first record of the compass in Europe, from 1190, is earlier than the first in the Muslim world, from 1232.',
    'Peregrinus wrote about compass needles turning on a pin inside a glass box, in 1269.',
    'The mariner\u2019s astrolabe was a ring marked with degrees, with a turning arm called an alidade for sighting.',
    'By the late 18th century, sailors were using the sextant.',
    'A sextant\u2019s scale runs up to 120 degrees, though its frame is only a sixth of a circle.',
    'The idea behind the sextant was later found in Isaac Newton\u2019s writings, which he never published.',
    'A good mechanical marine chronometer keeps time to within half a second a day.',
    'Comparing the time at Greenwich with the time where the ship is tells sailors their longitude.',
    'John Harrison worked on his sea clocks for 31 years.',
    'It took John Harrison five years to build his first sea clock, H1.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#a8d4f0', SKY1 = '#e2f2fa', SEA0 = '#4a98cc', SEA1 = '#2a5e94', BRASS = '#d4a640', BRASSD = '#9a7424', BRASSL = '#f0cc70',
    WOOD = '#9a6a3e', WOODD = '#6e4a2a', PAPER = '#f6efd8', NIGHT0 = '#1e2a4a', NIGHT1 = '#34406a', SKIN = '#e8b894';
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
  function sky(c, x, y, w, h) { backdrop(c, x, y, w, h, SKY0, SKY1); }
  function sea(c, x, y, w, h) { backdrop(c, x, y, w, h, SEA0, SEA1); }
  function sun(c, x, y, r) { c.fillStyle = 'rgba(255,220,90,0.35)'; circ(c, x, y, r * 1.6); c.fillStyle = '#ffd03a'; circ(c, x, y, r); }
  /* a compass needle, its middle at (x, y), r long each way, pointing at angle a (0 is up, north) */
  function needle(c, x, y, r, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = '#d83a3a'; poly(c, [[0, -r], [r * 0.16, 0], [-r * 0.16, 0]]); c.fill();
    c.fillStyle = '#3a4a6a'; poly(c, [[0, r], [r * 0.16, 0], [-r * 0.16, 0]]); c.fill();
    c.fillStyle = BRASSL; circ(c, 0, 0, Math.max(1.4, r * 0.1));
    c.restore();
  }
  /* a compass card: eight points of a star, with N at the top, r big */
  function rose(c, x, y, r, withN) {
    c.fillStyle = PAPER; circ(c, x, y, r);
    nib(c, BRASSD, Math.max(1, r * 0.05)); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4 - Math.PI / 2, L = i % 2 ? r * 0.55 : r * 0.85, wd = r * 0.12;
      c.fillStyle = i % 2 ? '#c8b890' : '#6a7aa0';
      poly(c, [[x + Math.cos(a) * L, y + Math.sin(a) * L], [x + Math.cos(a + Math.PI / 2) * wd, y + Math.sin(a + Math.PI / 2) * wd], [x + Math.cos(a - Math.PI / 2) * wd, y + Math.sin(a - Math.PI / 2) * wd]]); c.fill();
    }
    if (withN) words(c, 'N', x, y - r - 11, 15, INK);
  }
  /* a mariner's astrolabe hanging from its ring, its middle at (x, y), r big,
     its sighting arm (the alidade) turned to angle a (0 is level) */
  function astrolabe(c, x, y, r, a) {
    nib(c, BRASSD, Math.max(1.2, r * 0.06)); c.beginPath(); c.arc(x, y - r - r * 0.18, r * 0.14, 0, TAU); c.stroke();
    c.fillStyle = BRASS; c.beginPath(); c.arc(x, y, r, 0, TAU); c.arc(x, y, r * 0.8, 0, TAU, true); c.fill();
    /* the heavy brass low down, and the bar across */
    c.beginPath(); c.moveTo(x - r * 0.8, y + r * 0.05); c.arc(x, y, r * 0.8, Math.PI, 0, true); c.closePath(); c.fill();
    c.fillStyle = BRASSD; c.fillRect(x - r * 0.8, y - r * 0.04, r * 1.6, r * 0.08);
    nib(c, BRASSD, Math.max(1, r * 0.03));
    for (var i = 0; i <= 9; i++) { var t = Math.PI + i * Math.PI / 18; sline(c, x + Math.cos(t) * r * 0.82, y + Math.sin(t) * r * 0.82, x + Math.cos(t) * r * 0.94, y + Math.sin(t) * r * 0.94); }
    c.save(); c.translate(x, y); c.rotate(-(a || 0));
    c.fillStyle = WOODD; c.fillRect(-r * 0.78, -r * 0.05, r * 1.56, r * 0.1);
    c.fillStyle = BRASSL; c.fillRect(-r * 0.74, -r * 0.16, r * 0.08, r * 0.32); c.fillRect(r * 0.66, -r * 0.16, r * 0.08, r * 0.32);
    c.restore();
    c.fillStyle = BRASSL; circ(c, x, y, r * 0.07);
  }
  /* a sextant, its pivot at (x, y) and its arc below, s big, its index arm turned by a (0 is straight down) */
  function sextant(c, x, y, s, a) {
    var R = 60 * s, a0 = Math.PI / 2 - Math.PI / 6, a1 = Math.PI / 2 + Math.PI / 6, i;
    /* its frame: two arms and the arc with its scale */
    nib(c, BRASS, 5 * s); c.beginPath(); c.moveTo(x + Math.cos(a1) * R, y + Math.sin(a1) * R); c.lineTo(x, y); c.lineTo(x + Math.cos(a0) * R, y + Math.sin(a0) * R); c.stroke();
    nib(c, BRASS, 9 * s); c.beginPath(); c.arc(x, y, R - 3 * s, a0, a1); c.stroke();
    nib(c, BRASSD, 1.2 * s); for (i = 0; i <= 12; i++) { var t = a0 + i * (a1 - a0) / 12; sline(c, x + Math.cos(t) * (R - 7 * s), y + Math.sin(t) * (R - 7 * s), x + Math.cos(t) * (R - 1 * s), y + Math.sin(t) * (R - 1 * s)); }
    /* the little telescope and the horizon mirror, on the left arm */
    var hx = x + Math.cos(a1) * R * 0.55, hy = y + Math.sin(a1) * R * 0.55;
    c.fillStyle = '#3a3a44'; GG.roundRect(c, hx - 30 * s, hy - 3 * s, 24 * s, 6 * s, 2 * s); c.fill();
    c.fillStyle = '#a8d8f0'; c.fillRect(hx - 2 * s, hy - 7 * s, 4 * s, 14 * s);
    /* the index arm, turning from the top, with its mirror */
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = BRASSD; c.fillRect(-2 * s, 0, 4 * s, R + 2 * s);
    c.fillStyle = '#a8d8f0'; c.fillRect(-6 * s, -6 * s, 12 * s, 5 * s);
    c.restore();
    c.fillStyle = BRASSL; circ(c, x, y, 2.6 * s);
  }
  /* a chronometer's face, its middle at (x, y), r big, its hands at h hours and its second hand at sec */
  function face(c, x, y, r, h, sec) {
    c.fillStyle = BRASS; circ(c, x, y, r * 1.08);
    c.fillStyle = '#fbf8ee'; circ(c, x, y, r);
    nib(c, INK, Math.max(1, r * 0.05));
    for (var i = 0; i < 12; i++) { var a = i * TAU / 12; sline(c, x + Math.sin(a) * r * 0.82, y - Math.cos(a) * r * 0.82, x + Math.sin(a) * r * 0.94, y - Math.cos(a) * r * 0.94); }
    var ha = (h || 0) / 12 * TAU, ma = ((h || 0) % 1) * TAU;
    nib(c, INK, Math.max(1.2, r * 0.08)); sline(c, x, y, x + Math.sin(ha) * r * 0.5, y - Math.cos(ha) * r * 0.5);
    nib(c, INK, Math.max(1, r * 0.06)); sline(c, x, y, x + Math.sin(ma) * r * 0.75, y - Math.cos(ma) * r * 0.75);
    if (sec != null) { var sa = sec / 60 * TAU; nib(c, '#c83a3a', Math.max(0.8, r * 0.03)); sline(c, x, y, x + Math.sin(sa) * r * 0.85, y - Math.cos(sa) * r * 0.85); }
    c.fillStyle = INK; circ(c, x, y, Math.max(1, r * 0.06));
  }
  /* a sailing ship's hull, its keel at (x, y), s big, tipped by a */
  function hull(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = '#7a4e2e'; poly(c, [[-40 * s, -12 * s], [40 * s, -12 * s], [30 * s, 0], [-30 * s, 0]]); c.fill();
    c.fillStyle = '#5a3a22'; c.fillRect(-40 * s, -14 * s, 80 * s, 3 * s);
    c.fillStyle = '#6a4a2e'; c.fillRect(-1.5 * s, -60 * s, 3 * s, 48 * s);
    c.fillStyle = '#fbf8ee'; poly(c, [[2 * s, -58 * s], [2 * s, -18 * s], [30 * s, -18 * s]]); c.fill(); poly(c, [[-2 * s, -52 * s], [-2 * s, -18 * s], [-24 * s, -18 * s]]); c.fill();
    c.restore();
  }
  /* a simple person, their feet at (x, y), s big */
  function person(c, x, y, s, coat, hair) {
    c.fillStyle = '#3a3a4a'; c.fillRect(x - 4 * s, y - 14 * s, 3 * s, 14 * s); c.fillRect(x + 1 * s, y - 14 * s, 3 * s, 14 * s);
    c.fillStyle = coat; GG.roundRect(c, x - 6 * s, y - 32 * s, 12 * s, 20 * s, 3 * s); c.fill();
    c.fillStyle = SKIN; circ(c, x, y - 38 * s, 6 * s);
    c.fillStyle = hair; c.beginPath(); c.arc(x, y - 39 * s, 6.4 * s, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.fillStyle = '#2e2a30'; circ(c, x - 2 * s, y - 38 * s, 0.8 * s); circ(c, x + 2 * s, y - 38 * s, 0.8 * s);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'floatbowl') {
      backdrop(c, 18, 54, 184, 248, '#f2e6cc', '#e2d2b0');
      c.fillStyle = WOOD; c.fillRect(18, 228, 184, 74); c.fillStyle = WOODD; c.fillRect(18, 228, 184, 5);
      /* a wide bowl of water, and the needle floating on a little leaf */
      c.fillStyle = '#c87a4a'; c.beginPath(); c.moveTo(34, 168); c.quadraticCurveTo(110, 268, 186, 168); c.closePath(); c.fill();
      c.fillStyle = '#a85a32'; ell(c, 110, 168, 76, 22);
      c.fillStyle = '#7ac0e0'; ell(c, 110, 170, 68, 17);
      c.fillStyle = '#6ab04a'; ell(c, 110, 170, 18, 6, -0.3);
      c.save(); c.translate(110, 168); c.scale(1, 0.4); needle(c, 0, 0, 34, -0.5); c.restore();
      words(c, 'N', 74, 132, 15, INK);
      tag(c, 'floating in a bowl', 110, 282);
    } else if (id === 'firstatsea') {
      sky(c, 18, 54, 184, 150); sea(c, 18, 204, 184, 98);
      hull(c, 110, 224, 1.4, 0);
      box(c, '1111 to 1117', 110, 86, 136);
      tag(c, 'first used at sea', 110, 282);
    } else if (id === 'neckam') {
      backdrop(c, 18, 54, 184, 248, '#e8dcc4', '#d4c4a4');
      /* an old book, with a needle drawn on one page and a ship on the other */
      c.fillStyle = '#8a4a3a'; GG.roundRect(c, 26, 108, 168, 128, 5); c.fill();
      c.fillStyle = PAPER; c.fillRect(32, 114, 76, 116); c.fillRect(112, 114, 76, 116);
      nib(c, 'rgba(0,0,0,0.18)', 1.4); sline(c, 110, 114, 110, 230);
      nib(c, 'rgba(60,50,40,0.35)', 1.2); for (i = 0; i < 4; i++) { sline(c, 40, 200 + i * 7, 100, 200 + i * 7); sline(c, 120, 200 + i * 7, 180, 200 + i * 7); }
      needle(c, 70, 156, 30, 0);
      c.save(); c.translate(150, 182); c.scale(0.7, 0.7); hull(c, 0, 0, 0.8, 0); c.restore();
      box(c, '1190', 110, 82, 70);
      tag(c, 'sailors of Europe', 110, 282);
    } else if (id === 'noonsun') {
      sky(c, 18, 54, 184, 160); sea(c, 18, 214, 184, 88);
      c.fillStyle = WOOD; c.fillRect(18, 246, 184, 56);
      sun(c, 168, 84, 14);
      person(c, 58, 248, 2.2, '#3a5a9a', '#5a3a2a');
      /* the arm up, holding the astrolabe by its ring */
      nib(c, '#3a5a9a', 6); sline(c, 66, 186, 92, 132);
      astrolabe(c, 100, 164, 26, 0.75);
      nib(c, 'rgba(255,208,58,0.8)', 2); c.setLineDash([5, 4]); sline(c, 118, 150, 156, 92); c.setLineDash([]);
      tag(c, 'the Sun at noon', 110, 282);
    } else if (id === 'windthrough') {
      sky(c, 18, 54, 184, 248);
      astrolabe(c, 110, 172, 62, 0.3);
      /* the wind, blowing right through its open frame */
      nib(c, 'rgba(255,255,255,0.95)', 3);
      [[104, 0], [124, 1], [146, 0]].forEach(function (W) {
        c.beginPath(); c.moveTo(22, W[0]); c.quadraticCurveTo(110, W[0] - 14 + W[1] * 8, 198, W[0] + 4); c.stroke();
      });
      tag(c, 'wind blows through', 110, 282);
    } else if (id === 'heavybrass') {
      sky(c, 18, 54, 184, 120); sea(c, 18, 174, 184, 128);
      /* the deck tips, but the heavy astrolabe hangs straight down */
      c.fillStyle = WOOD; poly(c, [[18, 230], [202, 200], [202, 302], [18, 302]]); c.fill();
      /* a sailor's hand, holding it up by its ring */
      c.fillStyle = '#3a5a9a'; GG.roundRect(c, 100, 40, 24, 40, 6); c.fill();
      c.fillStyle = SKIN; ell(c, 112, 86, 11, 9);
      nib(c, '#6a5a4a', 2); sline(c, 112, 92, 112, 98);
      astrolabe(c, 112, 140, 34, 0);
      c.fillStyle = 'rgba(255,220,90,0.45)'; c.beginPath(); c.arc(112, 140, 27, 0.15, Math.PI - 0.15); c.closePath(); c.fill();
      tag(c, 'heavy on purpose', 110, 282);
    } else if (id === 'onesixth') {
      backdrop(c, 18, 54, 184, 248, '#eef2f6', '#dde4ec');
      /* a whole circle, with one sixth of it filled in, as a sextant's frame */
      nib(c, 'rgba(46,52,64,0.45)', 2); c.setLineDash([6, 5]); c.beginPath(); c.arc(110, 160, 74, 0, TAU); c.stroke(); c.setLineDash([]);
      for (i = 0; i < 6; i++) { var a = i * Math.PI / 3 + Math.PI / 6; sline(c, 110, 160, 110 + Math.cos(a) * 74, 160 + Math.sin(a) * 74); }
      c.fillStyle = BRASS; c.beginPath(); c.moveTo(110, 160); c.arc(110, 160, 74, Math.PI / 2 - Math.PI / 6, Math.PI / 2 + Math.PI / 6); c.closePath(); c.fill();
      nib(c, BRASSD, 2.4); c.beginPath(); c.moveTo(110, 160); c.arc(110, 160, 74, Math.PI / 2 - Math.PI / 6, Math.PI / 2 + Math.PI / 6); c.closePath(); c.stroke();
      box(c, 'one sixth', 110, 76, 100);
      tag(c, 'a sixth of a circle', 110, 282);
    } else if (id === 'mirrors') {
      sky(c, 18, 54, 184, 172); sea(c, 18, 226, 184, 76);
      sun(c, 168, 78, 13);
      sextant(c, 116, 142, 1.25, 0.35);
      /* the Sun's light, from one mirror to the other and on to the eye */
      nib(c, 'rgba(240,180,30,0.95)', 2.2); c.setLineDash([5, 4]);
      c.beginPath(); c.moveTo(158, 86); c.lineTo(116, 140); c.lineTo(68, 198); c.lineTo(40, 198); c.stroke(); c.setLineDash([]);
      tag(c, 'two mirrors', 110, 282);
    } else if (id === 'inspace') {
      backdrop(c, 18, 54, 184, 248, '#8a9098', '#6a7078');
      /* the spacecraft's window, with space and the Earth outside */
      c.fillStyle = '#10142a'; poly(c, [[44, 74], [176, 74], [160, 184], [60, 184]]); c.fill();
      c.fillStyle = '#ffffff'; [[70, 92], [150, 100], [96, 118], [132, 86], [112, 104], [158, 128], [82, 140]].forEach(function (S) { circ(c, S[0], S[1], 1.6); });
      c.save(); poly(c, [[44, 74], [176, 74], [160, 184], [60, 184]]); c.clip();
      c.fillStyle = '#3a7ad8'; circ(c, 110, 330, 180); c.fillStyle = '#ffffff'; ell(c, 90, 170, 26, 6); ell(c, 140, 162, 18, 4);
      c.restore();
      nib(c, '#4a4e56', 6); c.beginPath(); c.moveTo(44, 74); c.lineTo(176, 74); c.lineTo(160, 184); c.lineTo(60, 184); c.closePath(); c.stroke();
      sextant(c, 110, 204, 0.85, -0.2);
      box(c, '1966', 156, 252, 66);
      tag(c, 'used in space', 110, 282);
    } else if (id === 'fiveseconds') {
      backdrop(c, 18, 54, 184, 248, '#e8dcc4', '#d4c4a4');
      c.fillStyle = WOODD; GG.roundRect(c, 34, 92, 152, 140, 8); c.fill(); c.fillStyle = WOOD; GG.roundRect(c, 40, 98, 140, 128, 6); c.fill();
      face(c, 110, 162, 52, 2.2, 55);
      box(c, '5 seconds', 110, 252, 112);
      tag(c, 'just 5 seconds slow', 110, 282);
    } else if (id === 'bigwatch') {
      backdrop(c, 18, 54, 184, 248, '#eef0f4', '#dfe2ea');
      /* the big watch on its bow, and a ruler under it */
      nib(c, BRASSD, 4); c.beginPath(); c.arc(110, 84, 10, 0, TAU); c.stroke(); c.fillStyle = BRASS; c.fillRect(104, 92, 12, 10);
      face(c, 110, 156, 52, 10.1, 20);
      c.fillStyle = '#f4dc8a'; c.fillRect(46, 222, 128, 22); nib(c, INK, 1.4);
      for (i = 0; i <= 12; i++) sline(c, 50 + i * 10, 222, 50 + i * 10, i % 6 ? 230 : 236);
      box(c, '12 cm', 110, 256, 76);
      tag(c, 'like a big watch', 110, 282);
    } else if (id === 'gimbals') {
      backdrop(c, 18, 54, 184, 248, '#5a4a3a', '#3e3228');
      /* the ship rolls, and the deck tips; the gimbals keep the face level */
      c.fillStyle = WOODD; poly(c, [[18, 238], [202, 210], [202, 302], [18, 302]]); c.fill();
      c.save(); c.translate(110, 168); c.rotate(-0.15);
      c.fillStyle = WOOD; c.fillRect(-70, -60, 140, 120); c.fillStyle = '#7a5434'; c.fillRect(-62, -52, 124, 104);
      c.restore();
      nib(c, BRASSD, 4); c.beginPath(); c.ellipse(110, 168, 58, 22, 0, 0, TAU); c.stroke();
      nib(c, BRASS, 3); c.beginPath(); c.ellipse(110, 168, 48, 17, 0, 0, TAU); c.stroke();
      c.fillStyle = BRASS; ell(c, 110, 166, 40, 14); c.fillStyle = '#fbf8ee'; ell(c, 110, 164, 34, 11);
      nib(c, INK, 2); sline(c, 110, 164, 126, 160); sline(c, 110, 164, 104, 157);
      nib(c, 'rgba(255,255,255,0.7)', 2); c.setLineDash([4, 4]); sline(c, 40, 164, 180, 164); c.setLineDash([]);
      tag(c, 'kept level', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#22303e';
  var IX = { com: 238, ast: 284, sex: 330, chr: 376 }, IY = 86;
  var WX = { com: 222, ast: 310, sex: 222, chr: 310 }, WY = { com: 140, ast: 140, sex: 206, chr: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* the compass needle's angle from north: it swings, and settles */
  function settling(f) { var u = clamp(+f || 0, 0, 1); return 1.6 * Math.exp(-4.2 * u) * Math.cos(u * 15); }
  /* how far the astrolabe's arm has turned up to the Sun, from 0 to 1 */
  function sighting(f) { return ease(clamp(((+f || 0) - 0.1) / 0.6, 0, 1)); }
  /* how far the Sun's picture has come down to the horizon, from 0 to 1 */
  function bringing(f) { return ease(clamp(((+f || 0) - 0.1) / 0.7, 0, 1)); }
  /* how far the ship has rolled, in radians, one way and back */
  function rocking(f) { return Math.sin((+f || 0) * TAU) * 0.22; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, u;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'com') {
      backdrop(c, x, y, WW, WH, '#e8dcc4', '#d4c4a4');
      rose(c, x + 42, y + 37, 21, false);
      words(c, 'N', x + 42, y + 8, 15, INK);
      needle(c, x + 42, y + 37, 18, lit ? settling(f) : 0.9);
    } else if (k === 'ast') {
      sky(c, x, y, WW, 44); sea(c, x, y + 44, WW, 18);
      sun(c, x + 70, y + 12, 6);
      u = lit ? sighting(f) : 0;
      astrolabe(c, x + 32, y + 32, 18, u * 0.62);
    } else if (k === 'sex') {
      sky(c, x, y, WW, 44); sea(c, x, y + 44, WW, 18);
      sun(c, x + 44, y + 12, 6);
      u = lit ? bringing(f) : 0;
      /* the Sun's picture in the mirror, coming down to sit on the horizon */
      c.globalAlpha *= 0.85; c.fillStyle = '#ffb03a'; circ(c, x + 44, y + 12 + u * 26, 5.4); c.globalAlpha /= 0.85;
      nib(c, 'rgba(255,255,255,0.6)', 1); sline(c, x, y + 44, x + WW, y + 44);
      sextant(c, x + 16, y + 30, 0.32, 0.2 - u * 0.3);
    } else {
      backdrop(c, x, y, WW, WH, '#5a4a3a', '#3e3228');
      u = lit ? rocking(f) : 0;
      c.save(); c.translate(x + 42, y + 34); c.rotate(u);
      c.fillStyle = WOODD; c.fillRect(-60, 22, 120, 20);
      c.fillStyle = WOOD; c.fillRect(-26, -22, 52, 44); c.fillStyle = '#7a5434'; c.fillRect(-22, -18, 44, 36);
      c.restore();
      nib(c, BRASS, 2); c.beginPath(); c.ellipse(x + 42, y + 34, 19, 7, 0, 0, TAU); c.stroke();
      c.fillStyle = BRASS; ell(c, x + 42, y + 33, 15, 5.4); c.fillStyle = '#fbf8ee'; ell(c, x + 42, y + 32.4, 12, 4.2);
      var sec = lit ? Math.floor(f * 8) : 0;
      nib(c, '#c83a3a', 1); sline(c, x + 42, y + 32.4, x + 42 + Math.sin(sec * TAU / 8) * 10, y + 32.4 - Math.cos(sec * TAU / 8) * 3.4);
    }
    c.restore();
  }
  var SAY = { com: 'settling on north', ast: 'sighting the Sun', sex: 'down to the horizon', chr: 'level as it rolls' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-navtools', BG, 0.6, function (e2) {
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
    if (k === 'com') { rose(c, x, y, 14, false); needle(c, x, y, 11, 0.2); }
    else if (k === 'ast') { sky(c, x - 15, y - 15, 30, 30); astrolabe(c, x, y + 2, 10, 0.5); }
    else if (k === 'sex') { sky(c, x - 15, y - 15, 30, 30); sextant(c, x, y - 12, 0.38, 0); }
    else { backdrop(c, x - 15, y - 15, 30, 30, '#5a4a3a', '#3e3228'); face(c, x, y, 10, 2.2, 40); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which tool is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.NavTools = GG.dr.kit('navtools', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.settling = settling; SET.sighting = sighting; SET.bringing = bringing; SET.rocking = rocking;
  GG.pickTable(SET, {
    key: 'navtools', pre: 'wu', per: PER_DAY, order: order, qs: QS, facts: GG.NAVTOOLS_FACTS, next: 'nextCard',
    intro: 'The magnetic compass, the mariner\u2019s astrolabe, the sextant and the marine chronometer are four tools that sailors used to find their way at sea.',
    q: 'Which tool is it?',
    run: 'Off to find out\u2026', more: 'And a question about finding the way at sea:',
    at: 'the navigation board'
  });
  GG.tableBase(SET, { label: ['NAVIGATION', 'navigation board'], prompt: ['Tap to look at the navigation tools', 'Tap to look at today\u2019s navigation cards'], spot: [349, 1180, -300, 14, true, 2], key: 'navtools', pre: 'wu', hint: 'Near here there is a navigation board. Is each card about the magnetic compass, the mariner\u2019s astrolabe, the sextant or the marine chronometer?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a compass card on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      backdrop(c, -15, -47, 30, 28, '#e8dcc4', '#d4c4a4');
      c.lineCap = 'round'; c.lineJoin = 'round';
      rose(c, 0, -33, 11, false); needle(c, 0, -33, 9, 0);
    }], draw: ['wu-stage', GG.dr.scene(SET, 'screen-navtools', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
