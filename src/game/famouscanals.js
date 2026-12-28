/* Guin's Garden - v1.382: Panama, Suez, Grand Canal or Corinth?

   A board of four famous canals: on the left of the card, a picture about
   one of them: the Panama Canal (it joins the Atlantic Ocean to the
   Pacific across Panama; its locks lift ships 26 metres up to Gatun Lake,
   a lake of fresh water, and down again; its Pacific end is a little east
   of its Atlantic end), the Suez Canal (it joins the Mediterranean Sea to
   the Red Sea, between Africa and Asia, so ships need not sail round
   Africa; it has no locks, as the land is flat and its ends are almost
   level; ships go through in convoys, passing in the Great Bitter Lake),
   the Grand Canal (the longest waterway people have made, about 1,776 km
   from Beijing to Hangzhou; it links five rivers, among them the Yellow
   River and the Yangtze; the pound lock was invented on it in 984) or the
   Corinth Canal (its rock walls rise 90 metres, at about 80 degrees; it
   is about 25 metres wide, too narrow for big ocean-going ships, and
   bigger boats are towed by tugs; before it, ships were pulled across the
   land on a stone trackway, the Diolkos); on the right, four little
   windows, where the card's one lights up in gold and comes to life. Each
   day three cards come up, one at a time, out of twelve, and she says
   which it is. The water boards have seas, straits and the great rivers,
   but none on canals.
   Checked (December 2026):
   - Wikipedia, Panama Canal: an artificial 82 km waterway connecting the
     Caribbean Sea in the Atlantic Ocean with the Pacific Ocean; formally
     opened on 15 August 1914; locks lift ships up to Gatun Lake, an
     artificial fresh water lake 26 metres above sea level; an average of
     200,000,000 litres of fresh water is used in a single passing of a
     ship; a third, wider lane of locks began commercial operation on 26
     June 2016; the Bridge of the Americas at the Pacific side is about a
     third of a degree east of the Colon end, the passage running from
     north-west to south-east.
   - Wikipedia, Suez Canal: connecting the Mediterranean Sea to the Red Sea
     through the Isthmus of Suez, dividing Africa and Asia; 193.3 km; opened
     on 17 November 1869; without locks, seawater flows freely through it,
     because of the flat terrain, the small difference in sea level between
     the ends being of no account for shipping; one shipping lane with
     passing areas in the Ballah Bypass and the Great Bitter Lake, so all
     ships transit in convoys at regular times; a direct route between the
     North Atlantic and the northern Indian Ocean, so ships need not go
     round Africa; the passage takes between 11 and 16 hours.
   - Wikipedia, Grand Canal (China): about 1,776 km, linking Beijing in the
     north to Hangzhou in the south; the longest artificial waterway in the
     world and a World Heritage Site (listed by UNESCO on 22 June 2014); its
     oldest sections were completed in the early 5th century BC; it
     connects to the Hai, Yellow, Huai, Yangtze and Qiantang rivers; Qiao
     Weiyue invented a double-gate system known as the pound lock in 984.
   - Wikipedia, Corinth Canal: connects the Gulf of Corinth with the Saronic
     Gulf and separates the Peloponnese from the Greek mainland; 6.4 km
     long; 24.6 metres wide at the surface; its rock walls rise 90 metres
     above sea level, at a near-vertical 80 degrees; completed on 25 July
     1893; too narrow and shallow for large oceangoing ships, and larger
     ships have to be towed by tugs; before it, the Diolkos, a stone
     carriageway along which ships could be towed across the isthmus.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.famouscanals = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,58,80,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9315;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'pan', name: 'Panama Canal', short: 'Panama', secret: 'Locks lift ships up' },
    { id: 'sue', name: 'Suez Canal', short: 'Suez', secret: 'Sea level all along' },
    { id: 'gra', name: 'Grand Canal', short: 'Grand Canal', secret: 'Longest ever dug' },
    { id: 'cor', name: 'Corinth Canal', short: 'Corinth', secret: 'Cut through rock' }
  ];
  var CARDS = [
    { id: 'twooceans', k: 'pan', name: 'Ocean to ocean', ask: 'It crosses a narrow strip of land in Central America, joining the Atlantic Ocean to the Pacific.',
      says: 'Panama Canal! Ships need not sail all the way round South America.' },
    { id: 'liftup', k: 'pan', name: 'Up to a lake', ask: 'Ships are lifted 26 metres up to a big lake of fresh water in the middle, then lowered back down to the sea.',
      says: 'Panama Canal! Its locks lift ships up to Gatun Lake and down again.' },
    { id: 'eastend', k: 'pan', name: 'A surprising end', ask: 'Its Pacific end is a little further east than its Atlantic end.',
      says: 'Panama Canal! It runs from north-west to south-east.' },
    { id: 'twoseas', k: 'sue', name: 'Sea to sea', ask: 'It joins the Mediterranean Sea to the Red Sea, so ships between Europe and Asia need not sail round Africa.',
      says: 'Suez Canal! It runs between Africa and Asia.' },
    { id: 'nolocks', k: 'sue', name: 'No locks at all', ask: 'It has no locks: the land is flat and its two ends are almost level, so seawater flows freely through it.',
      says: 'Suez Canal! Its ships stay at sea level all the way.' },
    { id: 'convoys', k: 'sue', name: 'Ships in a line', ask: 'Ships go through it in convoys at set times, passing each other in a wide lake along the way.',
      says: 'Suez Canal! One of its passing places is the Great Bitter Lake.' },
    { id: 'longest', k: 'gra', name: 'Over 1,700 km long', ask: 'At about 1,776 km, it is the longest waterway that people have ever made.',
      says: 'Grand Canal! It runs from Beijing in the north to Hangzhou in the south.' },
    { id: 'rivers', k: 'gra', name: 'Joins great rivers', ask: 'It links five great rivers in China, among them the Yellow River and the Yangtze.',
      says: 'Grand Canal! Boats can go from one river to the next along it.' },
    { id: 'poundlock', k: 'gra', name: 'A new kind of lock', ask: 'In the year 984, an official who worked on it invented the pound lock, with a gate at each end.',
      says: 'Grand Canal! Its inventor was called Qiao Weiyue.' },
    { id: 'cliffs', k: 'cor', name: 'Walls of rock', ask: 'Its rock walls rise about 90 metres above the water, almost straight up.',
      says: 'Corinth Canal! Its walls lean back only a little, at about 80 degrees.' },
    { id: 'narrow', k: 'cor', name: 'Only 25 m wide', ask: 'It is only about 25 metres wide, too narrow and shallow for big ocean-going ships.',
      says: 'Corinth Canal! Bigger boats are towed through it by tugs.' },
    { id: 'diolkos', k: 'cor', name: 'Ships on a track', ask: 'Long before it was dug, ships could be pulled across the same strip of land along a road of stone.',
      says: 'Corinth Canal! The old stone trackway was called the Diolkos.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'oceansq', q: 'Which two oceans does the Panama Canal join?',
      opts: ['The Atlantic and the Pacific', 'The Indian and the Arctic', 'The Pacific and the Southern'], right: 0,
      why: 'The Panama Canal joins the Atlantic Ocean to the Pacific Ocean.' },
    { id: 'liftq', q: 'How high do the Panama Canal\u2019s locks lift ships?',
      opts: ['26 metres', '2 metres', '260 metres'], right: 0,
      why: 'Its locks lift ships 26 metres up to Gatun Lake, and lower them down again.' },
    { id: 'eastq', q: 'Which end of the Panama Canal is further east?',
      opts: ['The Pacific end', 'The Atlantic end', 'Both are the same'], right: 0,
      why: 'The canal runs from north-west to south-east, so its Pacific end is a little further east.' },
    { id: 'seasq', q: 'Which two seas does the Suez Canal join?',
      opts: ['The Mediterranean and the Red Sea', 'The Black Sea and the Baltic', 'The North Sea and the Caspian'], right: 0,
      why: 'The Suez Canal joins the Mediterranean Sea to the Red Sea.' },
    { id: 'lockq', q: 'Why does the Suez Canal need no locks?',
      opts: ['The seas at its ends are almost level', 'Its ships are small', 'It runs downhill'], right: 0,
      why: 'The land is flat and the seas at its two ends are almost level, so seawater flows freely through it.' },
    { id: 'longq', q: 'Which is the longest canal that people have ever made?',
      opts: ['The Grand Canal in China', 'The Corinth Canal', 'The Suez Canal'], right: 0,
      why: 'The Grand Canal runs about 1,776 km, from Beijing to Hangzhou.' },
    { id: 'poundq', q: 'What did an official on the Grand Canal invent in 984?',
      opts: ['The pound lock', 'The steam engine', 'The paddle boat'], right: 0,
      why: 'Qiao Weiyue invented the pound lock, with a gate at each end.' },
    { id: 'wallsq', q: 'About how high are the Corinth Canal\u2019s rock walls?',
      opts: ['90 metres', '9 metres', '900 metres'], right: 0,
      why: 'Its rock walls rise about 90 metres above the water.' }
  ];
  GG.FAMOUSCANALS_FACTS = [
    'The Panama Canal crosses Panama, joining the Atlantic Ocean to the Pacific Ocean.',
    'The Panama Canal is about 82 km long, and it opened in 1914.',
    'The Panama Canal\u2019s locks lift ships 26 metres up to Gatun Lake, a lake of fresh water, and lower them down again.',
    'About 200 million litres of fresh water are used each time a ship passes through the Panama Canal.',
    'A third, wider lane of locks opened on the Panama Canal in 2016, for bigger ships.',
    'The Suez Canal in Egypt joins the Mediterranean Sea to the Red Sea, between Africa and Asia.',
    'The Suez Canal is about 193 km long, and it opened in 1869.',
    'The Suez Canal has no locks, because the land is flat and its two ends are almost level.',
    'Ships pass through the Suez Canal in convoys, and a passage takes between 11 and 16 hours.',
    'The Grand Canal in China runs about 1,776 km, from Beijing to Hangzhou. No canal in the world is longer.',
    'The oldest parts of the Grand Canal were finished in the early 5th century BC.',
    'In 984, Qiao Weiyue, who worked on the Grand Canal, invented the pound lock, with a gate at each end.',
    'The Grand Canal became a World Heritage Site in 2014.',
    'The Corinth Canal in Greece is 6.4 km long and about 25 metres wide, with rock walls rising 90 metres above the sea.',
    'Before the Corinth Canal was finished in 1893, ships could be pulled across the land along a stone trackway called the Diolkos.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1e3a50';
  var SEA = '#3a7ac0', SEA2 = '#5a9ad8', LAND = '#6aa85a', SAND = '#e8c888', ROCK = '#9a7050', ROCK2 = '#7a5638';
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
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  /* a little ship seen from the side, its hull's bottom middle at x, y */
  function ship(c, x, y, s, hull, top) {
    poly(c, [x - 14 * s, y - 6 * s, x + 16 * s, y - 6 * s, x + 11 * s, y, x - 11 * s, y], hull || '#c84a3a');
    c.fillStyle = top || '#f4f0e6'; c.fillRect(x - 8 * s, y - 11 * s, 12 * s, 5 * s);
    c.fillStyle = '#4a5a6a'; c.fillRect(x - 1 * s, y - 15 * s, 3 * s, 4 * s);
  }
  /* a ship seen from above, pointing along angle a */
  function shipTop(c, x, y, s, a, col) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = col || '#c84a3a'; c.beginPath(); c.moveTo(14 * s, 0); c.lineTo(6 * s, -4 * s); c.lineTo(-12 * s, -4 * s); c.lineTo(-12 * s, 4 * s); c.lineTo(6 * s, 4 * s); c.closePath(); c.fill();
    c.fillStyle = '#f4f0e6'; c.fillRect(-9 * s, -2.4 * s, 7 * s, 4.8 * s);
    c.restore();
  }
  /* a tug, small and stout, from the side */
  function tug(c, x, y, s) {
    poly(c, [x - 7 * s, y - 5 * s, x + 8 * s, y - 5 * s, x + 6 * s, y, x - 6 * s, y], '#2a5a8a');
    c.fillStyle = '#f4f0e6'; c.fillRect(x - 3 * s, y - 9 * s, 6 * s, 4 * s);
  }
  /* an arched stone bridge across water, its middle at x, the water line at y */
  function archBridge(c, x, y, w, h) {
    c.fillStyle = '#b8aa94';
    c.beginPath(); c.moveTo(x - w / 2, y); c.quadraticCurveTo(x, y - h * 1.5, x + w / 2, y);
    c.lineTo(x + w / 2, y - h * 0.15); c.quadraticCurveTo(x, y - h * 1.85, x - w / 2, y - h * 0.15); c.closePath(); c.fill();
    nib(c, '#8a7c66', 1.4); c.beginPath(); c.moveTo(x - w / 2, y); c.quadraticCurveTo(x, y - h * 1.5, x + w / 2, y); c.stroke();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, '#8ac0e8', '#cfe6f6');
    if (id === 'twooceans') {
      /* a map: an ocean either side of a narrow strip of land, and the canal cut across it */
      c.fillStyle = SEA; c.fillRect(18, 54, 184, 248);
      poly(c, [18, 54, 90, 54, 120, 140, 150, 200, 202, 230, 202, 262, 140, 236, 100, 176, 70, 110, 18, 90], LAND);
      poly(c, [18, 54, 60, 54, 18, 76], '#5a9a4a');
      nib(c, '#cfe6f6', 5); sline(c, 86, 150, 120, 124);
      shipTop(c, 104, 137, 0.9, -0.65);
      tag(c, 'ocean to ocean', 110, 282);
    } else if (id === 'liftup') {
      /* steps of locks climbing to a lake, with a ship at the top */
      backdrop(c, 18, 54, 184, 160, '#8ac0e8', '#cfe6f6');
      c.fillStyle = LAND; c.fillRect(18, 214, 184, 88);
      c.fillStyle = SEA2; c.fillRect(18, 250, 46, 52); c.fillRect(64, 232, 40, 70); c.fillRect(104, 214, 98, 88);
      c.fillStyle = '#8a8a90'; c.fillRect(62, 230, 4, 72); c.fillRect(102, 212, 4, 90);
      ship(c, 150, 214, 1.4);
      ship(c, 40, 250, 1.0, '#4a6a9a');
      nib(c, '#ffffff', 3); sline(c, 84, 220, 84, 200); poly(c, [78, 204, 90, 204, 84, 194], '#ffffff');
      tag(c, 'up to a lake', 110, 282);
    } else if (id === 'eastend') {
      /* a map: the canal slanting down from the north-west to the south-east, a compass, the far end gold */
      c.fillStyle = LAND; c.fillRect(18, 54, 184, 248);
      c.fillStyle = SEA; c.fillRect(18, 54, 80, 54); c.fillRect(120, 236, 82, 66);
      nib(c, SEA2, 6); sline(c, 64, 104, 150, 240);
      c.fillStyle = GOLD; circ(c, 150, 240, 7);
      c.fillStyle = '#f4f0e6'; circ(c, 160, 100, 22);
      nib(c, INK, 2.4); sline(c, 160, 84, 160, 116); sline(c, 144, 100, 176, 100);
      poly(c, [160, 80, 155, 90, 165, 90], INK);
      c.fillStyle = INK; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('E', 188, 100);
      tag(c, 'a surprising end', 110, 282);
    } else if (id === 'twoseas') {
      /* a map: a sea at the top and one at the bottom, joined by a straight canal through the desert */
      c.fillStyle = SAND; c.fillRect(18, 54, 184, 248);
      c.fillStyle = SEA; c.fillRect(18, 54, 184, 50); poly(c, [80, 250, 140, 250, 202, 302, 18, 302], SEA);
      nib(c, SEA2, 6); sline(c, 110, 104, 110, 250);
      shipTop(c, 110, 170, 0.9, Math.PI / 2);
      tag(c, 'sea to sea', 110, 282);
    } else if (id === 'nolocks') {
      /* from the side: one flat line of sea water all the way, a ship on it, desert banks behind */
      backdrop(c, 18, 54, 184, 150, '#9ad0f0', '#f4e4c0');
      poly(c, [18, 204, 60, 190, 120, 196, 202, 186, 202, 210, 18, 210], '#e0b878');
      c.fillStyle = SEA; c.fillRect(18, 210, 184, 92);
      nib(c, '#ffffff', 2); sline(c, 18, 210, 202, 210);
      ship(c, 110, 212, 1.6);
      tag(c, 'no locks at all', 110, 282);
    } else if (id === 'convoys') {
      /* from above: a line of ships in the canal, and a wide lake where others wait */
      c.fillStyle = SAND; c.fillRect(18, 54, 184, 248);
      c.fillStyle = SEA2; c.fillRect(96, 54, 28, 248);
      c.fillStyle = SEA; c.beginPath(); c.ellipse(110, 190, 66, 36, 0, 0, TAU); c.fill();
      for (i = 0; i < 3; i++) shipTop(c, 110, 76 + i * 30, 0.8, Math.PI / 2);
      shipTop(c, 70, 184, 1.1, -Math.PI / 2, '#4a6a9a'); shipTop(c, 152, 196, 1.1, -Math.PI / 2, '#4a6a9a');
      tag(c, 'ships in a line', 110, 282);
    } else if (id === 'longest') {
      /* a map: a very long canal winding from a city at the top to one at the bottom */
      c.fillStyle = '#9ac888'; c.fillRect(18, 54, 184, 248);
      nib(c, SEA2, 5); c.beginPath(); c.moveTo(80, 72);
      c.bezierCurveTo(140, 110, 50, 150, 110, 180); c.bezierCurveTo(160, 205, 90, 230, 130, 256); c.stroke();
      c.fillStyle = INK; circ(c, 80, 72, 7); circ(c, 130, 256, 7); c.fillStyle = GOLD; circ(c, 80, 72, 4.5); circ(c, 130, 256, 4.5);
      tag(c, 'over 1,700 km long', 110, 282);
    } else if (id === 'rivers') {
      /* a canal running down the map, crossing river after river */
      c.fillStyle = '#9ac888'; c.fillRect(18, 54, 184, 248);
      nib(c, '#7ab0e0', 7);
      var RY = [80, 120, 160, 200, 240];
      for (i = 0; i < RY.length; i++) { c.beginPath(); c.moveTo(18, RY[i]); c.quadraticCurveTo(70, RY[i] - 10, 110, RY[i]); c.quadraticCurveTo(150, RY[i] + 10, 202, RY[i] - 4); c.stroke(); }
      nib(c, SEA, 6); sline(c, 110, 60, 110, 262);
      c.fillStyle = GOLD; for (i = 0; i < RY.length; i++) circ(c, 110, RY[i], 4);
      tag(c, 'joins great rivers', 110, 282);
    } else if (id === 'poundlock') {
      /* from the side: a lock with a gate at each end and a boat between them, higher water on the right */
      /* the water low on the left, higher in the lock, higher still on the right; two wooden gates; a stone floor */
      c.fillStyle = SEA2; c.fillRect(18, 206, 54, 50); c.fillRect(80, 168, 62, 88); c.fillRect(150, 130, 52, 126);
      nib(c, '#ffffff', 2); sline(c, 18, 206, 72, 206); sline(c, 80, 168, 142, 168); sline(c, 150, 130, 202, 130);
      c.fillStyle = '#9a9488'; c.fillRect(18, 256, 184, 46);
      for (i = 0; i < 2; i++) {
        var gx = i ? 142 : 72, gt = i ? 112 : 150;
        c.fillStyle = '#8a5a2a'; c.fillRect(gx, gt, 8, 256 - gt);
        nib(c, '#5a3a1a', 1.2); for (var gy = gt + 10; gy < 256; gy += 12) sline(c, gx, gy, gx + 8, gy);
      }
      ship(c, 111, 170, 1.3);
      tag(c, 'a new kind of lock', 110, 282);
    } else if (id === 'cliffs') {
      /* looking along the canal: tall rock walls on both sides, a thin strip of water far below */
      backdrop(c, 18, 54, 184, 248, '#7ab8e8', '#cfe6f6');
      poly(c, [18, 54, 92, 54, 102, 262, 18, 262], ROCK);
      poly(c, [202, 54, 128, 54, 118, 262, 202, 262], ROCK2);
      nib(c, 'rgba(60,40,20,0.35)', 2); for (i = 0; i < 6; i++) { sline(c, 30 + i * 10, 70 + i * 30, 70 + i * 4, 76 + i * 30); sline(c, 190 - i * 10, 80 + i * 30, 150 - i * 4, 86 + i * 30); }
      c.fillStyle = SEA; c.fillRect(18, 262, 184, 40);
      ship(c, 110, 262, 0.5);
      tag(c, 'walls of rock', 110, 282);
    } else if (id === 'narrow') {
      /* from above: a narrow channel between rocks, a tug pulling a ship along */
      c.fillStyle = ROCK; c.fillRect(18, 54, 184, 248);
      c.fillStyle = SEA; c.fillRect(92, 54, 36, 248);
      shipTop(c, 110, 210, 1.0, -Math.PI / 2);
      nib(c, '#f4f0e6', 1.4); sline(c, 110, 196, 110, 150);
      c.fillStyle = '#2a5a8a'; c.beginPath(); c.ellipse(110, 140, 5, 9, 0, 0, TAU); c.fill();
      tag(c, 'only 25 m wide', 110, 282);
    } else if (id === 'diolkos') {
      /* a ship on a cart rolling along a stone road across the land, people pulling it */
      backdrop(c, 18, 54, 184, 160, '#8ac0e8', '#e8eef0');
      c.fillStyle = '#c8b078'; c.fillRect(18, 214, 184, 88);
      c.fillStyle = '#a8a094'; c.fillRect(18, 226, 184, 14);
      nib(c, '#8a8276', 1); for (i = 0; i < 12; i++) sline(c, 18 + i * 16, 226, 18 + i * 16, 240);
      c.fillStyle = '#6a4a2a'; c.fillRect(60, 214, 64, 8); c.fillStyle = '#4a3a2a'; circ(c, 70, 224, 6); circ(c, 114, 224, 6);
      poly(c, [50, 190, 136, 190, 126, 212, 60, 212], '#a86a3a');
      nib(c, '#6a4a2a', 3); sline(c, 92, 190, 92, 128); c.fillStyle = '#f4f0e6'; poly(c, [94, 132, 94, 184, 124, 178], '#f4f0e6');
      nib(c, '#6a5a4a', 1.4); sline(c, 136, 200, 168, 210);
      for (i = 0; i < 2; i++) { var px = 172 + i * 14; c.fillStyle = '#4a6a8a'; c.fillRect(px - 3, 202, 6, 14); c.fillStyle = '#e8b890'; circ(c, px, 198, 4); }
      tag(c, 'ships on a track', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1e3a50';
  var IX = { pan: 238, sue: 284, gra: 330, cor: 376 }, IY = 86;
  var WX = { pan: 222, sue: 310, gra: 222, cor: 310 }, WY = { pan: 140, sue: 140, gra: 206, cor: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far the water in the lock has risen, lifting the ship, 0 (low) to 1 (level with the lake) */
  function lift(t) { return ease(clamp(beat(t) / 0.8, 0, 1)); }
  /* how far the ship has glided across the desert, 0 to 1 */
  function glide(t) { return beat(t); }
  /* how far the boat has floated along, under the bridge, 0 to 1 */
  function pass(t) { return beat(t); }
  /* how far the tug has towed the ship between the cliffs, 0 to 1 */
  function tow(t) { return beat(t); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    if (k === 'pan') {
      backdrop(c, x, y, WW, WH, '#8ac0e8', '#cfe6f6');
      var lv = lit ? lift(t) : 0.2;
      c.fillStyle = LAND; c.fillRect(x, y + 34, WW, 28);
      c.fillStyle = SEA2; c.fillRect(x + 56, y + 30, 28, 32);
      var wy = y + 52 - lv * 22;
      c.fillStyle = SEA2; c.fillRect(x + 16, wy, 38, y + 62 - wy);
      c.fillStyle = '#8a8a90'; c.fillRect(x + 12, y + 24, 4, 38); c.fillRect(x + 54, y + 24, 4, 38);
      ship(c, x + 35, wy, 0.8);
    } else if (k === 'sue') {
      backdrop(c, x, y, WW, WH, '#9ad0f0', '#f4e4c0');
      poly(c, [x, y + 38, x + 30, y + 32, x + 60, y + 36, x + 84, y + 30, x + 84, y + 44, x, y + 44], '#e0b878');
      c.fillStyle = SEA; c.fillRect(x, y + 44, WW, 18);
      c.fillStyle = SAND; c.fillRect(x, y + 54, WW, 8);
      ship(c, x - 16 + (lit ? glide(t) : 0.5) * 116, y + 47, 0.75);
    } else if (k === 'gra') {
      backdrop(c, x, y, WW, WH, '#a8d0ec', '#e0eef6');
      c.fillStyle = '#9ac888'; c.fillRect(x, y + 34, WW, 28);
      c.fillStyle = SEA2; c.fillRect(x, y + 42, WW, 20);
      var bx = x - 20 + (lit ? pass(t) : 0.3) * 124;
      poly(c, [bx - 12, y + 44, bx + 12, y + 44, bx + 9, y + 49, bx - 9, y + 49], '#a86a3a');
      c.fillStyle = '#f0d8a0'; c.fillRect(bx - 6, y + 38, 12, 6);
      archBridge(c, x + 42, y + 44, 50, 14);
    } else {
      backdrop(c, x, y, WW, WH, '#7ab8e8', '#cfe6f6');
      c.fillStyle = SEA; c.fillRect(x, y + 48, WW, 14);
      var tw = lit ? tow(t) : 0.4, sx = x - 24 + tw * 120;
      tug(c, sx + 20, y + 50, 0.8);
      nib(c, '#f4f0e6', 0.8); sline(c, sx + 10, y + 47, sx + 15, y + 47);
      ship(c, sx, y + 50, 0.6);
      poly(c, [x, y, x + 22, y, x + 18, y + 62, x, y + 62], ROCK);
      poly(c, [x + 84, y, x + 64, y, x + 68, y + 62, x + 84, y + 62], ROCK2);
    }
    c.restore();
  }
  var SAY = { pan: 'a ship rising in a lock', sue: 'a ship in the desert', gra: 'a boat under a bridge', cor: 'a tug between cliffs' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-famouscanals', BG, 0.6, function (e2) {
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
    if (k === 'pan') { c.fillStyle = '#8ac0e8'; c.fillRect(x - 15, y - 15, 30, 30); c.fillStyle = SEA2; c.fillRect(x - 15, y + 8, 10, 8); c.fillRect(x - 5, y + 2, 10, 14); c.fillRect(x + 5, y - 4, 10, 20); }
    else if (k === 'sue') { c.fillStyle = SAND; c.fillRect(x - 15, y - 15, 30, 30); c.fillStyle = SEA; c.fillRect(x - 3, y - 15, 6, 30); }
    else if (k === 'gra') { c.fillStyle = '#a8d0ec'; c.fillRect(x - 15, y - 15, 30, 30); c.fillStyle = SEA2; c.fillRect(x - 15, y + 4, 30, 12); archBridge(c, x, y + 5, 26, 8); }
    else { c.fillStyle = '#7ab8e8'; c.fillRect(x - 15, y - 15, 30, 30); poly(c, [x - 15, y - 15, x - 4, y - 15, x - 2, y + 15, x - 15, y + 15], ROCK); poly(c, [x + 15, y - 15, x + 4, y - 15, x + 2, y + 15, x + 15, y + 15], ROCK2); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which canal is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FamousCanals = GG.dr.kit('famouscanals', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.lift = lift; SET.glide = glide; SET.pass = pass; SET.tow = tow;
  GG.pickTable(SET, {
    key: 'famouscanals', pre: 'ul', per: PER_DAY, order: order, qs: QS, facts: GG.FAMOUSCANALS_FACTS, next: 'nextCard',
    intro: 'Here are four famous canals: the Panama Canal, the Suez Canal, the Grand Canal and the Corinth Canal.',
    q: 'Which canal is it?',
    run: 'Off to find out\u2026', more: 'And a question about famous canals:',
    at: 'the famous canals board'
  });
  GG.tableBase(SET, { label: ['FAMOUS CANALS', 'famous canals board'], prompt: ['Tap to look at four famous canals', 'Tap to look at today\u2019s famous canals cards'], spot: [309, 1180, 300, 14, true, 2], key: 'famouscanals', pre: 'ul', hint: 'Near here there is a famous canals board. Is each card about the Panama Canal, the Suez Canal, the Grand Canal or the Corinth Canal?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold ship on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1e3a50'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#5a9ad8'; c.fillRect(-18, -24, 36, 8);
      c.fillStyle = '#ffd84a'; c.beginPath(); c.moveTo(-11, -30); c.lineTo(12, -30); c.lineTo(8, -24); c.lineTo(-8, -24); c.closePath(); c.fill();
      c.fillRect(-5, -36, 9, 5);
    }], draw: ['ul-stage', GG.dr.scene(SET, 'screen-famouscanals', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
