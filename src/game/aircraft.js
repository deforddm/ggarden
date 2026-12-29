/* Guin's Garden - v1.429: Wright Flyer, Concorde, A380 or Solar Impulse?

   A famous aircraft board: four famous aeroplanes, the Wright Flyer,
   Concorde, the Airbus A380 and Solar Impulse 2. Each day three cards come
   up, each about one of them, and she says which aircraft it is about. On
   the board on the right, the card's aircraft comes to life: the Wright
   Flyer lifts up off the sand, Concorde lowers its nose to land, the A380's
   windows light up deck by deck as it fills, and Solar Impulse flies on
   through the day and the night.

   Sources (Wikipedia):
   - Wright Flyer: the first sustained flight by a manned heavier-than-air
     powered and controlled aircraft, on 17 December 1903, near Kitty Hawk,
     North Carolina; the first flight, with Orville at the controls, lasted
     12 seconds and went 120 feet (37 m); the fourth and last that day, by
     Wilbur, 59 seconds and 852 feet (260 m); spruce and ash wood, with
     cotton muslin on the wings; a 12-horsepower petrol engine built by
     their employee Charlie Taylor; two 2.6 m propellers; a wingspan of
     12.29 m; the pilot lay on his stomach on the lower wing and steered by
     moving a hip cradle; its runway was a 60-foot (18 m) track of wood the
     brothers nicknamed the Junction Railroad; now in the National Air and
     Space Museum; pieces of its fabric and wood went to the Moon in Neil
     Armstrong's kit on Apollo 11 in 1969, and a small piece of its wing
     fabric is on the Ingenuity helicopter, the first vehicle to make a
     controlled flight on Mars, on 19 April 2021.
   - Concorde: a top speed of Mach 2.04, about 2,179 km/h; a highest
     cruising height of 60,000 feet (18,000 m); its long pointed nose was
     lowered for take-off and landing, when the plane flew nose-up and the
     nose would block the pilots' view; its skin warmed in supersonic flight
     and the fuselage grew by as much as 300 mm, the nose tip reaching
     127 C; it crossed the Atlantic in just under 3.5 hours, where other
     airliners took about eight from Paris to New York; first flight
     2 March 1969 from Toulouse; in service from 21 January 1976 until
     2003; twenty were built; an ogival delta wing; its name from the French
     word concorde, agreement, for the treaty between Britain and France.
   - Airbus A380: the world's largest passenger airliner, and the only
     full-length double-deck jet airliner; typical seating for 525, and a
     maximum certified capacity of 853; four engines; first flight 27 April
     2005; Singapore Airlines flew the first passengers, Singapore to
     Sydney, on 25 October 2007; big sections came to Toulouse by road and
     water, and some parts by the Beluga transport plane; Emirates put
     shower spas in first class; nicknamed the Superjumbo; made until 2021.
   - Solar Impulse: Solar Impulse 2 flew round the world using only solar
     power, from Abu Dhabi on 9 March 2015 back to Abu Dhabi on 26 July
     2016, in 17 stages; solar cells cover the tops of its wings, body and
     tailplane; a wingspan of 71.9 m, slightly less than an A380's, but it
     weighs only about 2.3 tonnes; lithium batteries for the night; it
     cruises at about 90 km/h, slower at night to save power; one seat,
     the two pilots taking turns; the leg from Nagoya to Hawaii, 117 hours
     and 52 minutes, was the longest solar-powered flight by time.
   (The units of speed board already says what supersonic means, so that
   is left out here.)

   Other files: index.html (#screen-aircraft), css/style.css (#xg-stage),
   src/data/changelog.js and the notebook's topic list (Forces and
   magnets). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(34,64,100,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10725;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'wri', name: 'Wright Flyer', short: 'Flyer', secret: 'Wood and cotton' },
    { id: 'con', name: 'Concorde', short: 'Concorde', secret: 'Faster than sound' },
    { id: 'abu', name: 'Airbus A380', short: 'A380', secret: 'Two whole decks' },
    { id: 'sol', name: 'Solar Impulse', short: 'Solar', secret: 'Sunshine only' }
  ];
  var CARDS = [
    { id: 'twelvesec', k: 'wri', name: 'Twelve seconds', ask: 'Its first flight, on 17 December 1903, lasted just 12 seconds and went 37 metres.',
      says: 'Wright Flyer! It was the first aeroplane with an engine to keep flying with a pilot steering it.' },
    { id: 'lyingdown', k: 'wri', name: 'Lying down to fly', ask: 'Its pilot flew lying on his front on the lower wing, and steered by moving his hips in a little cradle.',
      says: 'Wright Flyer! Orville Wright flew it first, and his brother Wilbur flew the longest hop that day.' },
    { id: 'moonmars', k: 'wri', name: 'To the Moon and Mars', ask: 'Bits of its wood and cloth went to the Moon with Neil Armstrong, and a scrap of its wing went to Mars on a little helicopter.',
      says: 'Wright Flyer! The scrap rode on Ingenuity, the first craft to make a controlled flight on Mars, in 2021.' },
    { id: 'atlantic', k: 'con', name: 'Across the Atlantic', ask: 'It took passengers across the Atlantic in just under three and a half hours, when other airliners took about eight.',
      says: 'Concorde! It could fly at more than twice the speed of sound.' },
    { id: 'droopnose', k: 'con', name: 'A nose that dips', ask: 'Its long, pointed nose could be lowered for take-off and landing, so the pilots could see past it.',
      says: 'Concorde! It took off and landed with its nose tipped up high.' },
    { id: 'stretches', k: 'con', name: 'Longer as it flew', ask: 'When it flew very fast, its skin warmed up so much that the whole plane grew up to 30 cm longer.',
      says: 'Concorde! The tip of its nose could reach 127 \u00b0C.' },
    { id: 'room853', k: 'abu', name: 'Room for 853', ask: 'It is the biggest passenger airliner in the world, allowed to carry as many as 853 people.',
      says: 'Airbus A380! It is nicknamed the Superjumbo.' },
    { id: 'beluga', k: 'abu', name: 'Parts by Beluga', ask: 'Some of its parts were flown to the factory inside a huge cargo plane called the Beluga.',
      says: 'Airbus A380! Its biggest parts went by water and by road to Toulouse, in France.' },
    { id: 'shower', k: 'abu', name: 'A shower in the sky', ask: 'One airline put showers on board these planes, for its first-class passengers.',
      says: 'Airbus A380! The airline, Emirates, calls them shower spas.' },
    { id: 'nofuel', k: 'sol', name: 'No fuel at all', ask: 'This plane flew right round the world on the Sun\u2019s power alone, without a drop of fuel.',
      says: 'Solar Impulse! Solar cells cover the tops of its wings.' },
    { id: 'oneseat', k: 'sol', name: 'Just one seat', ask: 'It has only one seat, so its two pilots took turns, flying it one at a time.',
      says: 'Solar Impulse! Bertrand Piccard was one of its two pilots.' },
    { id: 'fivedays', k: 'sol', name: 'Five days and nights', ask: 'Its longest hop, from Japan to Hawaii, took almost five days and nights in the air.',
      says: 'Solar Impulse! It was the longest flight ever made on the Sun\u2019s power.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'flyeryearq', q: 'In what year did the Wright Flyer first fly?',
      opts: ['1903', '1803', '2003'], right: 0,
      why: 'It first flew on 17 December 1903.' },
    { id: 'longhopq', q: 'On that first day, how long did the Wright Flyer\u2019s longest flight last?',
      opts: ['59 seconds', '59 minutes', '5 hours'], right: 0,
      why: 'Wilbur flew it for 59 seconds, and 260 metres.' },
    { id: 'concnameq', q: 'What does the French word concorde mean?',
      opts: ['Agreement', 'Lightning', 'Eagle'], right: 0,
      why: 'It means agreement. Britain and France built Concorde together.' },
    { id: 'conccountq', q: 'How many Concordes were built?',
      opts: ['20', '200', '2,000'], right: 0,
      why: 'Twenty Concordes were built.' },
    { id: 'enginesq', q: 'How many engines does an Airbus A380 have?',
      opts: ['Four', 'Two', 'Six'], right: 0,
      why: 'It has four engines.' },
    { id: 'seatsq', q: 'About how many passengers does an A380 usually seat?',
      opts: ['About 525', 'About 52', 'About 5,250'], right: 0,
      why: 'Most seat about 525, though it is allowed to carry up to 853.' },
    { id: 'sunpowerq', q: 'What powered Solar Impulse 2 all the way round the world?',
      opts: ['Only sunshine', 'Only petrol', 'Only wind'], right: 0,
      why: 'It flew using only the Sun\u2019s power.' },
    { id: 'cruiseq', q: 'About how fast does Solar Impulse 2 usually fly?',
      opts: ['About 90 km/h', 'About 900 km/h', 'About 9 km/h'], right: 0,
      why: 'It cruises at about 90 km/h, and more slowly at night to save power.' }
  ];
  GG.AIRCRAFT_FACTS = [
    'The Wright Flyer first flew on 17 December 1903, near Kitty Hawk, in North Carolina.',
    'The Wright Flyer was built of spruce and ash wood, and its wings were covered in cotton cloth.',
    'The Wright Flyer took off from a wooden track 18 metres long, which the brothers called the Junction Railroad.',
    'The Wright Flyer\u2019s little engine was built by Charlie Taylor, who worked for the Wright brothers.',
    'The Wright Flyer\u2019s wings are just over 12 metres from tip to tip, and it is now on show in the National Air and Space Museum.',
    'Concorde first flew on 2 March 1969, from Toulouse, in France, and carried passengers from 1976 until 2003.',
    'Concorde could fly at more than twice the speed of sound, as high as 18,000 metres.',
    'Concorde had a delta wing, shaped like a big triangle with curving edges.',
    'The Airbus A380 is the world\u2019s biggest passenger airliner, and the only jet airliner with two decks all the way along.',
    'The A380 first flew on 27 April 2005, and its first passengers flew from Singapore to Sydney in October 2007.',
    'Solar Impulse 2 flew right round the world, starting and ending in Abu Dhabi, in 17 stages from March 2015 to July 2016.',
    'Solar Impulse 2\u2019s wings are almost 72 metres across, a little less than an A380\u2019s, yet it weighs only about 2.3 tonnes.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#7ab8e8', SKY1 = '#d8eefa', NIGHT0 = '#141c3a', NIGHT1 = '#2a3a6a', SAND = '#e8d4a0', SANDD = '#d4bc84', SEA = '#3a86b8', SEAD = '#2a6a98',
    CLOTH = '#f2ead2', CLOTHD = '#d8ccaa', WOOD = '#9a6e3e', WHITE = '#f6f7f8', GREYL = '#d4d8de', GREY = '#9aa2ae', BLUE = '#2a5ab0', CELL = '#24345e', CELLL = '#4a6aa8', RED = '#c84a3a', WIN = '#5a6a80', WINL = '#ffc23a';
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
  function night(c, x, y, w, h) {
    backdrop(c, x, y, w, h, NIGHT0, NIGHT1);
    c.fillStyle = 'rgba(255,255,240,0.85)';
    for (var i = 0; i < 14; i++) circ(c, x + ((i * 53) % Math.max(1, w - 6)) + 3, y + ((i * 29) % Math.max(1, h * 0.6)) + 3, i % 3 ? 0.8 : 1.3);
  }
  /* sandy dunes from y down */
  function sand(c, x, y, w, h) {
    backdrop(c, x, y, w, h, SAND, SANDD);
    c.fillStyle = 'rgba(255,255,255,0.25)'; c.beginPath(); c.moveTo(x, y + 4); c.quadraticCurveTo(x + w * 0.3, y - 8, x + w * 0.6, y + 3); c.quadraticCurveTo(x + w * 0.8, y + 8, x + w, y + 1); c.lineTo(x + w, y + 6); c.lineTo(x, y + 8); c.closePath(); c.fill();
  }
  function sea(c, x, y, w, h) {
    backdrop(c, x, y, w, h, SEA, SEAD);
    nib(c, 'rgba(255,255,255,0.4)', 1.2);
    for (var i = 0; i < 6; i++) { var rx = x + ((i * 47) % Math.max(1, w - 20)) + 8, ry = y + 8 + ((i * 23) % Math.max(1, h - 10)); sline(c, rx, ry, rx + 12, ry); }
  }
  function cloud(c, x, y, s) { c.fillStyle = 'rgba(255,255,255,0.92)'; circ(c, x, y, 8 * s); circ(c, x + 9 * s, y + 2 * s, 6 * s); circ(c, x - 9 * s, y + 2 * s, 6 * s); ell(c, x, y + 5 * s, 16 * s, 4 * s); }
  function sun(c, x, y, r) {
    c.fillStyle = 'rgba(255,230,120,0.35)'; circ(c, x, y, r * 1.6);
    c.fillStyle = '#ffd84a'; circ(c, x, y, r);
  }
  /* a runway, or a road, along y */
  function runway(c, x, y, w, h) {
    c.fillStyle = '#6a7078'; c.fillRect(x, y, w, h);
    c.fillStyle = '#f4f4f0'; for (var i = 0; i < w; i += 22) c.fillRect(x + i + 4, y + h / 2 - 1, 11, 2);
  }
  /* the Wright Flyer, a little from the side and above, its lower wing's middle at (x, y), s big, flying right;
     p: how far round its propellers are */
  function flyer(c, x, y, s, p, pilot) {
    c.save(); c.translate(x, y); c.scale(s, s);
    var L = 46, D = 9, G = 11;
    function wing(dy) {
      c.fillStyle = CLOTH; poly(c, [[-L, dy], [L - 6, dy - D * 0.4], [L, dy + D * 0.6], [-L + 6, dy + D]]); c.fill();
      nib(c, CLOTHD, 1); c.stroke();
      nib(c, 'rgba(120,90,50,0.35)', 0.6);
      for (var i = -4; i <= 4; i++) { var u = i / 4.5; sline(c, u * L - 2, dy + (1 - u) * 0.15 * D, u * L + 4, dy + D * (0.95 - u * 0.2)); }
    }
    /* the rudder behind, and the propellers' blur */
    nib(c, WOOD, 1.2); sline(c, -L * 0.2, G * 0.1 + 4, -L * 0.55, -2); sline(c, L * 0.2, G * 0.1 + 4, -L * 0.25, -4);
    c.fillStyle = CLOTH; c.fillRect(-L * 0.78, -G - 3, 6, G + 5); c.fillRect(-L * 0.68, -G - 4, 6, G + 5);
    nib(c, CLOTHD, 0.8); c.strokeRect(-L * 0.78, -G - 3, 6, G + 5); c.strokeRect(-L * 0.68, -G - 4, 6, G + 5);
    wing(0);
    /* the struts between the wings */
    nib(c, WOOD, 1.1);
    for (var i = -3; i <= 3; i++) { var sx = i * L / 3.4; sline(c, sx + 2, -G + D * 0.35, sx + 2, D * 0.35); }
    if (pilot) {
      /* the pilot, lying on his front on the lower wing, head forwards */
      c.fillStyle = '#3a3e4a'; ell(c, 2, D * 0.25 - 2.2, 7, 2.2);
      c.fillStyle = '#e8b894'; circ(c, 10, D * 0.25 - 3, 2.4);
      c.fillStyle = '#2a2e3a'; c.beginPath(); c.arc(10, D * 0.25 - 3.4, 2.5, Math.PI, TAU); c.fill();
    }
    wing(-G);
    /* the propellers, two behind the wings */
    var a = (p || 0) * TAU;
    [-14, 10].forEach(function (px) {
      c.fillStyle = 'rgba(110,80,40,0.25)'; ell(c, px - 8, -G * 0.4, 2.2, 8);
      nib(c, WOOD, 1.6); sline(c, px - 8, -G * 0.4 - Math.cos(a) * 8, px - 8, -G * 0.4 + Math.cos(a) * 8);
    });
    /* the elevator in front, two little wings on a frame */
    nib(c, WOOD, 1.1); sline(c, L * 0.15, D * 0.5, L * 0.78, -G * 0.2); sline(c, L * 0.15, -G + 2, L * 0.78, -G * 0.6);
    c.fillStyle = CLOTH; poly(c, [[L * 0.68, -G * 0.6 - 3], [L * 1.02, -G * 0.6 - 5], [L * 1.06, -G * 0.6 - 2], [L * 0.72, -G * 0.6]]); c.fill();
    poly(c, [[L * 0.68, -G * 0.15 - 1], [L * 1.02, -G * 0.15 - 3], [L * 1.06, -G * 0.15], [L * 0.72, -G * 0.15 + 2]]); c.fill();
    nib(c, CLOTHD, 0.8); c.stroke();
    /* its two skids */
    nib(c, WOOD, 1.2); sline(c, -L * 0.25, D + 2, L * 0.55, D + 1); c.beginPath(); c.moveTo(L * 0.55, D + 1); c.quadraticCurveTo(L * 0.66, D, L * 0.66, D - 3); c.stroke();
    c.restore();
  }
  /* Concorde from the side, its middle at (x, y), s big, flying right; droop 0 (nose straight) to 1 (lowered); tilt nose up, in radians */
  function concordeSide(c, x, y, s, droop, tilt) {
    c.save(); c.translate(x, y); c.rotate(-(tilt || 0)); c.scale(s, s);
    /* the tall fin */
    c.fillStyle = WHITE; poly(c, [[-44, -2], [-50, -22], [-44, -22], [-32, -2]]); c.fill();
    nib(c, GREY, 0.8); c.stroke();
    c.fillStyle = BLUE; c.fillRect(-49, -21, 5, 4);
    /* the long, slim body */
    c.fillStyle = WHITE; c.beginPath(); c.moveTo(-50, -2); c.lineTo(28, -3.5); c.lineTo(28, 3); c.lineTo(-48, 3); c.quadraticCurveTo(-52, 1, -50, -2); c.fill();
    nib(c, GREY, 0.8); c.stroke();
    /* windows */
    c.fillStyle = WIN; for (var i = -38; i < 22; i += 4) c.fillRect(i, -1.6, 1.8, 1.6);
    /* the delta wing, seen from the side, and its engines under it */
    c.fillStyle = GREYL; poly(c, [[-40, 3], [4, 2.5], [-34, 5.5]]); c.fill();
    c.fillStyle = GREY; c.fillRect(-36, 4.2, 18, 3.4);
    c.fillStyle = '#5a626e'; c.fillRect(-36, 4.6, 2, 2.6);
    /* the nose, which can be lowered */
    c.save(); c.translate(28, -0.2); c.rotate((droop || 0) * 0.22);
    c.fillStyle = WHITE; c.beginPath(); c.moveTo(0, -3.3); c.quadraticCurveTo(10, -2.4, 22, 0.2); c.quadraticCurveTo(10, 2.4, 0, 3.2); c.closePath(); c.fill();
    nib(c, GREY, 0.8); c.stroke();
    c.restore();
    /* the cockpit windows, just behind the nose */
    c.fillStyle = '#3a4a62'; poly(c, [[22, -3.2], [27, -3.6], [28, -1.8], [23, -1.6]]); c.fill();
    c.restore();
  }
  /* an Airbus A380 from the side, its middle at (x, y), s big, flying right; lit: how many windows are lit, 0 to 1,
     lower deck first */
  function a380(c, x, y, s, lit, tilt) {
    c.save(); c.translate(x, y); c.rotate(-(tilt || 0)); c.scale(s, s);
    /* the fin and the tailplane */
    c.fillStyle = WHITE; poly(c, [[-40, -6], [-48, -26], [-41, -26], [-28, -6]]); c.fill(); nib(c, GREY, 0.8); c.stroke();
    c.fillStyle = BLUE; c.fillRect(-47, -25, 6, 6);
    /* the tall body, with two decks */
    c.fillStyle = WHITE; c.beginPath(); c.moveTo(-44, -6); c.quadraticCurveTo(-38, -11, -28, -11); c.lineTo(26, -11); c.quadraticCurveTo(38, -10, 40, -2); c.quadraticCurveTo(40, 6, 30, 7); c.lineTo(-30, 7); c.quadraticCurveTo(-42, 4, -48, -4); c.closePath(); c.fill();
    nib(c, GREY, 0.8); c.stroke();
    c.fillStyle = BLUE; c.fillRect(-30, 3.4, 60, 1.4);
    /* the windows: the lower deck lights first, then the upper */
    var n = 0, tot = 0, i, k = lit == null ? 1 : lit;
    for (i = -28; i < 26; i += 3.6) tot += 2;
    for (var row = 0; row < 2; row++) for (i = -28; i < 26; i += 3.6) {
      n++; c.fillStyle = n / tot <= k ? WINL : WIN;
      c.fillRect(i, row ? -8.6 : -2.6, 1.8, 2.2);
    }
    c.fillStyle = '#3a4a62'; poly(c, [[31, -9.6], [36.5, -7.6], [37.2, -6.6], [31.5, -8.4]]); c.fill();
    /* the wing and two of its four engines */
    c.fillStyle = GREYL; poly(c, [[-16, 4], [14, 3], [-6, 9]]); c.fill();
    c.fillStyle = GREY; ell(c, -2, 9, 5, 2.2); ell(c, -12, 9.5, 5, 2.2);
    c.restore();
  }
  /* the Beluga cargo plane from the side, its middle at (x, y), s big, flying right */
  function beluga(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = WHITE; poly(c, [[-34, -4], [-42, -24], [-35, -24], [-24, -4]]); c.fill(); nib(c, GREY, 0.8); c.stroke();
    /* the huge rounded hold on top, and the low cockpit under it */
    c.fillStyle = WHITE; c.beginPath(); c.moveTo(-40, -2); c.quadraticCurveTo(-30, -22, 4, -22); c.quadraticCurveTo(30, -22, 32, -4); c.quadraticCurveTo(36, 2, 30, 4); c.lineTo(-30, 4); c.quadraticCurveTo(-40, 3, -40, -2); c.fill();
    nib(c, GREY, 0.8); c.stroke();
    c.fillStyle = '#3a4a62'; poly(c, [[27.5, 0.2], [32.5, 0.6], [33.2, 1.6], [28, 1.4]]); c.fill();
    c.fillStyle = BLUE; c.fillRect(-26, -1, 50, 1.4);
    c.fillStyle = GREYL; poly(c, [[-12, 3], [12, 2], [-4, 7]]); c.fill();
    c.fillStyle = GREY; ell(c, -1, 7, 5, 2);
    c.restore();
  }
  /* Solar Impulse 2 from above, its middle at (x, y), s big (about 150 px across at s = 1), flying up the page;
     p: how far round its four propellers are; glow: its lights, 0 to 1 */
  function solar(c, x, y, s, p, glow) {
    c.save(); c.translate(x, y); c.scale(s, s);
    var W = 75;
    /* the long, slim wing, covered in solar cells */
    c.fillStyle = WHITE; c.beginPath(); c.moveTo(-W, -1); c.lineTo(W, -1); c.lineTo(W, 6); c.lineTo(-W, 6); c.closePath(); c.fill();
    c.fillStyle = CELL; c.fillRect(-W + 2, 0, 2 * W - 4, 5);
    nib(c, CELLL, 0.5);
    for (var i = -W + 6; i < W - 2; i += 4) sline(c, i, 0, i, 5);
    sline(c, -W + 2, 2.5, W - 2, 2.5);
    /* the slim body and the tail, with more cells */
    c.fillStyle = WHITE; c.fillRect(-2, -10, 4, 42);
    c.fillStyle = WHITE; c.fillRect(-14, 30, 28, 4); c.fillStyle = CELL; c.fillRect(-13, 30.8, 26, 2.4);
    c.fillStyle = GREYL; c.fillRect(-1, 26, 2, 10);
    /* the little cockpit pod */
    c.fillStyle = WHITE; ell(c, 0, -10, 3.2, 5);
    c.fillStyle = '#3a4a62'; ell(c, 0, -12, 2, 2.2);
    /* four engines on the wing, each with its propeller */
    [-34, -12, 12, 34].forEach(function (ex) {
      c.fillStyle = WHITE; c.fillRect(ex - 2, -6, 4, 10);
      c.fillStyle = 'rgba(80,90,110,0.25)'; ell(c, ex, -7, 8, 2);
      nib(c, '#4a525e', 1.4); var u = Math.cos(((p || 0) + ex * 0.01) * TAU) * 8; sline(c, ex - u, -7, ex + u, -7);
    });
    if (glow) {
      c.globalAlpha = glow; c.fillStyle = '#ff5a4a'; circ(c, -W, 2.5, 2); c.fillStyle = '#5aff8a'; circ(c, W, 2.5, 2); c.globalAlpha = 1;
    }
    c.restore();
  }
  /* the little Ingenuity helicopter, its feet at (x, y), s big; p: how far round its rotors are */
  function ingenuity(c, x, y, s, p) {
    c.save(); c.translate(x, y); c.scale(s, s);
    nib(c, '#8a8e96', 1); sline(c, -2, -6, -8, 0); sline(c, 2, -6, 8, 0); sline(c, -1, -6, -4, 0); sline(c, 1, -6, 4, 0);
    c.fillStyle = '#c8ccd2'; c.fillRect(-4, -11, 8, 6);
    c.fillStyle = '#6a6e76'; c.fillRect(-0.6, -22, 1.2, 11);
    c.fillStyle = '#2a3a62'; c.fillRect(-5, -24, 10, 2);
    var u = Math.cos((p || 0) * TAU);
    nib(c, '#3a3e46', 1.4); sline(c, -11 * u, -18, 11 * u, -18); sline(c, -11, -15 + 0 * u, 11, -15);
    c.restore();
  }
  /* a little scrap of the Wright Flyer's cloth */
  function scrap(c, x, y, s) {
    c.fillStyle = CLOTH; poly(c, [[x - 6 * s, y - 4 * s], [x + 5 * s, y - 5 * s], [x + 6 * s, y + 4 * s], [x - 5 * s, y + 5 * s]]); c.fill();
    nib(c, CLOTHD, 1); c.stroke();
    nib(c, 'rgba(120,90,50,0.35)', 0.6); sline(c, x - 3 * s, y - 4 * s, x - 2 * s, y + 4 * s); sline(c, x + 2 * s, y - 4 * s, x + 3 * s, y + 4 * s);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'twelvesec') {
      sky(c, 18, 54, 184, 248); cloud(c, 160, 96, 1.1); sand(c, 18, 228, 184, 74);
      /* the wooden track it took off from */
      c.fillStyle = WOOD; c.fillRect(24, 240, 80, 4); c.fillStyle = '#7a5430'; for (i = 0; i < 6; i++) c.fillRect(28 + i * 14, 244, 3, 4);
      flyer(c, 122, 196, 1.45, 0.1, true);
      box(c, '12 seconds', 82, 110, 120);
      tag(c, 'twelve seconds', 110, 282);
    } else if (id === 'lyingdown') {
      sky(c, 18, 54, 184, 248); cloud(c, 54, 92, 1.0); sand(c, 18, 238, 184, 64);
      flyer(c, 108, 176, 2.05, 0.3, true);
      tag(c, 'lying down to fly', 110, 282);
    } else if (id === 'moonmars') {
      night(c, 18, 54, 184, 248);
      /* the Moon, and Mars's red ground with the little helicopter */
      c.fillStyle = '#d8d8d0'; circ(c, 64, 112, 30); c.fillStyle = 'rgba(150,150,140,0.45)'; circ(c, 50, 120, 6); circ(c, 58, 100, 3.5); circ(c, 44, 104, 2.5);
      scrap(c, 98, 92, 1.3);
      c.fillStyle = '#c86a3a'; c.beginPath(); c.moveTo(18, 230); c.quadraticCurveTo(110, 212, 202, 232); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = '#a8522e'; ell(c, 60, 252, 16, 4); ell(c, 168, 262, 12, 3);
      ingenuity(c, 140, 246, 2.3, 0.15);
      scrap(c, 140, 190, 1.3);
      tag(c, 'to the Moon and Mars', 110, 282);
    } else if (id === 'atlantic') {
      sky(c, 18, 54, 184, 248); cloud(c, 48, 186, 1.0); sea(c, 18, 214, 184, 88);
      concordeSide(c, 110, 160, 1.7, 0, 0.04);
      box(c, '3.5 hours', 110, 98, 112);
      tag(c, 'across the Atlantic', 110, 282);
    } else if (id === 'droopnose') {
      sky(c, 18, 54, 184, 248); c.fillStyle = '#7ab85a'; c.fillRect(18, 236, 184, 66); runway(c, 18, 244, 184, 18);
      concordeSide(c, 108, 190, 1.6, 1, 0.17);
      tag(c, 'a nose that dips', 110, 282);
    } else if (id === 'stretches') {
      sky(c, 18, 54, 184, 248); cloud(c, 168, 230, 1.0);
      concordeSide(c, 110, 150, 1.7, 0, 0);
      /* how much longer it grows */
      nib(c, INK, 2); sline(c, 22, 186, 196, 186); sline(c, 22, 180, 22, 192); sline(c, 196, 180, 196, 192);
      box(c, '30 cm longer', 110, 228, 140);
      tag(c, 'longer as it flew', 110, 282);
    } else if (id === 'room853') {
      sky(c, 18, 54, 184, 248); c.fillStyle = '#7ab85a'; c.fillRect(18, 240, 184, 62); runway(c, 18, 246, 184, 16);
      a380(c, 114, 200, 1.9, 1, 0);
      box(c, '853 people', 110, 104, 132);
      tag(c, 'room for 853', 110, 282);
    } else if (id === 'beluga') {
      sky(c, 18, 54, 184, 248); cloud(c, 50, 100, 1.1); cloud(c, 170, 236, 1.2);
      beluga(c, 112, 178, 2.15);
      tag(c, 'parts by Beluga', 110, 282);
    } else if (id === 'shower') {
      backdrop(c, 18, 54, 184, 248, '#f2ece2', '#e2d8c8');
      /* a little window, with the sky and a cloud outside */
      c.fillStyle = '#c8bca8'; GG.roundRect(c, 132, 86, 50, 70, 20); c.fill();
      c.save(); GG.roundRect(c, 137, 91, 40, 60, 16); c.clip(); sky(c, 137, 91, 40, 60); cloud(c, 156, 128, 0.7); c.restore();
      /* the shower: its pipe, its head and the water coming down */
      nib(c, '#9aa2ae', 4); sline(c, 40, 70, 40, 96); sline(c, 40, 96, 74, 96);
      c.fillStyle = '#b8c0cc'; ell(c, 80, 102, 14, 6);
      nib(c, 'rgba(90,150,210,0.7)', 2);
      for (i = 0; i < 7; i++) { var wx = 70 + i * 3.4; sline(c, wx, 112, wx - 6 + i * 2, 226); }
      /* the tiled floor */
      c.fillStyle = '#c8d4dc'; c.fillRect(18, 236, 184, 66); nib(c, '#aebcc6', 1); for (i = 0; i < 9; i++) sline(c, 18 + i * 22, 236, 18 + i * 22, 302); sline(c, 18, 258, 202, 258);
      tag(c, 'a shower in the sky', 110, 282);
    } else if (id === 'nofuel') {
      sky(c, 18, 54, 184, 248); sun(c, 166, 90, 16);
      /* the curve of the Earth below, all the way round */
      c.fillStyle = '#3a86c8'; circ(c, 110, 420, 190);
      c.fillStyle = '#6aa84a'; ell(c, 60, 250, 30, 12, -0.2); ell(c, 160, 244, 22, 9, 0.2);
      nib(c, 'rgba(255,255,255,0.7)', 2); c.setLineDash([5, 6]); c.beginPath(); c.arc(110, 420, 214, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); c.setLineDash([]);
      solar(c, 104, 162, 1.1, 0.1, 0);
      tag(c, 'no fuel at all', 110, 282);
    } else if (id === 'oneseat') {
      sky(c, 18, 54, 184, 248); cloud(c, 160, 230, 1.0);
      /* a close look at the little cockpit pod under the wing, with one pilot */
      c.fillStyle = WHITE; c.fillRect(18, 94, 184, 14); c.fillStyle = CELL; c.fillRect(18, 96, 184, 9);
      nib(c, CELLL, 0.8); for (i = 22; i < 202; i += 8) sline(c, i, 96, i, 105);
      c.fillStyle = WHITE; c.fillRect(100, 106, 14, 36);
      /* the pod, long, with a rounded nose on the right */
      c.fillStyle = WHITE; c.beginPath(); c.moveTo(30, 156); c.lineTo(140, 140); c.quadraticCurveTo(196, 150, 196, 172); c.quadraticCurveTo(190, 196, 140, 204); c.lineTo(30, 190); c.quadraticCurveTo(24, 173, 30, 156); c.fill();
      nib(c, GREY, 1.4); c.stroke();
      /* its canopy, and the pilot in the one seat, looking ahead */
      c.fillStyle = '#9ad0f0'; poly(c, [[116, 144], [146, 141], [176, 156], [116, 160]]); c.fill();
      c.fillStyle = '#8a5a34'; c.fillRect(110, 150, 8, 40); c.fillRect(110, 184, 30, 6);
      c.fillStyle = '#3a4a6a'; ell(c, 132, 176, 13, 9);
      c.fillStyle = '#e8b894'; circ(c, 134, 156, 8);
      c.fillStyle = '#5a3a2a'; c.beginPath(); c.arc(132, 154, 8.4, Math.PI * 0.95, Math.PI * 1.85); c.fill();
      nib(c, '#3a3e46', 2.4); sline(c, 150, 190, 156, 176);
      tag(c, 'just one seat', 110, 282);
    } else if (id === 'fivedays') {
      night(c, 18, 54, 184, 248);
      c.fillStyle = '#fff6d8'; circ(c, 162, 92, 14); c.fillStyle = NIGHT0; circ(c, 168, 88, 12);
      sea(c, 18, 240, 184, 62); c.fillStyle = 'rgba(20,28,58,0.55)'; c.fillRect(18, 240, 184, 62);
      solar(c, 106, 176, 1.1, 0.2, 1);
      box(c, 'almost 5 days', 92, 122, 150);
      tag(c, 'five days and nights', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#22476a';
  var IX = { wri: 238, con: 284, abu: 330, sol: 376 }, IY = 86;
  var WX = { wri: 222, con: 310, abu: 222, sol: 310 }, WY = { wri: 140, con: 140, abu: 206, sol: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far the Wright Flyer has run along its track and up off the sand, from 0 to 1 */
  function liftoff(f) { return clamp(((+f || 0) - 0.05) / 0.85, 0, 1); }
  /* how far down Concorde's nose is, from 0 (straight) to 1 (lowered), as it comes in to land and goes on */
  function drooping(f) { var u = +f || 0; return u < 0.15 ? 0 : u < 0.4 ? ease((u - 0.15) / 0.25) : u < 0.75 ? 1 : u < 0.95 ? 1 - ease((u - 0.75) / 0.2) : 0; }
  /* how many of the A380's windows are lit, lower deck first, from 0 to 1 */
  function filling(f) { return clamp(((+f || 0) - 0.05) / 0.8, 0, 1); }
  /* how dark it is round Solar Impulse, from 0 (day) to 1 (night) */
  function nightfall(f) { return (1 - Math.cos((+f || 0) * TAU)) / 2; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, u;
    c.lineCap = 'round'; c.lineJoin = 'round';
    sky(c, x, y, WW, WH);
    if (k === 'wri') {
      sand(c, x, y + 46, WW, 16);
      c.fillStyle = WOOD; c.fillRect(x + 2, y + 50, 40, 2);
      u = lit ? liftoff(f) : 0.6;
      flyer(c, x + 18 + u * 46, y + 46 - ease(clamp((u - 0.35) / 0.65, 0, 1)) * 18, 0.42, lit ? f * 9 : 0, true);
    } else if (k === 'con') {
      u = lit ? drooping(f) : 1;
      c.fillStyle = '#7ab85a'; c.fillRect(x, y + 50, WW, 12); runway(c, x, y + 52, WW, 6);
      concordeSide(c, x + 43, y + 32 + u * 4, 0.8, u, 0.14 * u);
    } else if (k === 'abu') {
      cloud(c, x + 66, y + 14, 0.5);
      u = lit ? filling(f) : 1;
      a380(c, x + 45, y + 36, 0.86, u, 0);
    } else {
      u = lit ? nightfall(f) : 0;
      c.globalAlpha = u; night(c, x, y, WW, WH); c.globalAlpha = 1;
      if (u < 0.5) { c.globalAlpha = 1 - u * 2; sun(c, x + 68, y + 14, 7); c.globalAlpha = 1; }
      solar(c, x + 42, y + 30, 0.48, lit ? f * 6 : 0, u);
    }
    c.restore();
  }
  var SAY = { wri: 'up off the sand', con: 'nose down to land', abu: 'deck by deck', sol: 'day and night' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-aircraft', BG, 0.6, function (e2) {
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
    sky(c, x - 15, y - 15, 30, 30);
    if (k === 'wri') flyer(c, x, y + 3, 0.29, 0.1, true);
    else if (k === 'con') concordeSide(c, x + 1, y + 1, 0.27, 0, 0.3);
    else if (k === 'abu') a380(c, x + 1, y + 2, 0.33, 1, 0);
    else solar(c, x, y - 1, 0.2, 0.1, 0);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which aircraft is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Aircraft = GG.dr.kit('aircraft', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.liftoff = liftoff; SET.drooping = drooping; SET.filling = filling; SET.nightfall = nightfall;
  GG.pickTable(SET, {
    key: 'aircraft', pre: 'xg', per: PER_DAY, order: order, qs: QS, facts: GG.AIRCRAFT_FACTS, next: 'nextCard',
    intro: 'The Wright Flyer, Concorde, the Airbus A380 and Solar Impulse 2 are four famous aircraft.',
    q: 'Which aircraft is it?',
    run: 'Off to find out\u2026', more: 'And a question about famous aircraft:',
    at: 'the famous aircraft board'
  });
  GG.tableBase(SET, { label: ['FAMOUS AIRCRAFT', 'famous aircraft board'], prompt: ['Tap to look at the famous aircraft', 'Tap to look at today\u2019s famous aircraft cards'], spot: [356, -1180, -300, 14, true, 2], key: 'aircraft', pre: 'xg', hint: 'Near here there is a famous aircraft board. Is each card about the Wright Flyer, Concorde, the Airbus A380 or Solar Impulse 2?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with Concorde in the sky on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      sky(c, -15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      concordeSide(c, 0, -33, 0.27, 0, 0.3);
    }], draw: ['xg-stage', GG.dr.scene(SET, 'screen-aircraft', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
