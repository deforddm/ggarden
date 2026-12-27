/* Guin's Garden - v1.323: Normal, reverse or strike-slip fault?

   A faults board: on the left of the card, a picture about a crack in
   the Earth's crust where blocks of rock have moved, like the one at the
   foot of the Teton Range, the one under Alaska that shook for four and
   a half minutes in 1964 or the San Andreas Fault, which bends streams
   and split a road in 1906; on the right, three windows, one for each
   kind of fault, where the card's kind lights up in gold and its blocks
   move. Each day three cards come up, one at a time, out of twelve, and
   she says which kind of fault the card is about: a normal fault, where
   the block on top drops, a reverse fault, where it is pushed up and
   over, or a strike-slip fault, where the two sides slide past each
   other. The plate boundaries board shows where plates meet and the
   mountains board has mountains lifted beside a fault; this one tells
   the faults apart.
   Every fact was checked (December 2026):
   - US Geological Survey, "What is a fault and what are the different
     types?": "A fault is a fracture or zone of fractures between two
     blocks of rock"; "Faults may range in length from a few millimeters
     to thousands of kilometers"; a normal fault is one "in which the block above the
     fault has moved downward relative to the block below", "often
     observed in the Western United States Basin and Range Province"; a
     reverse (thrust) fault is one "in which the upper block, above the
     fault plane, moves up and over the lower block", found in "regions
     where one plate is being subducted under another as in Japan"; a
     strike-slip fault is one "on which the two blocks slide past one
     another", and "The San Andreas Fault is an example of a right lateral
     fault".
   - National Park Service, Grand Teton, "Teton fault": a normal fault;
     less than 10 million years ago stretching made many cracks, and one
     became the Teton fault; it "has moved over 25,000 feet in less than 10
     million years"; three big earthquakes in the last 10,000 years, the
     most recent about 5,900 years ago.
   - US Geological Survey, "The San Andreas Fault": "more than 800 miles
     long"; the Pacific Plate moves northwestward past the North American
     Plate by "as much as 2 inches per year"; stream channels commonly
     bend sharply to the right where they cross it; in 1906 a road at the
     head of Tomales Bay was offset "almost 21 feet".
   - US Geological Survey, "M9.2 Alaska earthquake and tsunami of March 27,
     1964": "the most powerful recorded earthquake in U.S. history", it
     "lasted approximately 4.5 minutes", caused when the Pacific Plate
     lurched under the North American Plate, on "a low-angle thrust fault".
   - US Geological Survey (Open-File Report 96-263), the 1994 Northridge
     earthquake: magnitude 6.7, on "the buried thrust fault", and "The
     Santa Susana Mountains were pushed up by at least 40 centimeters".
   - US Geological Survey, "Seismicity of the Earth 1900-2010, Himalaya and
     vicinity": the India and Eurasia plates are "converging at a relative
     rate of 40-50 mm/yr", and thrust faults there have caused large,
     damaging earthquakes.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.faults = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,22,16,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7545;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'normal', name: 'Normal fault', short: 'Normal', secret: 'Top side drops' },
    { id: 'reverse', name: 'Reverse fault', short: 'Reverse', secret: 'Top side pushed up' },
    { id: 'strike', name: 'Strike-slip fault', short: 'Strike-slip', secret: 'Sides slide past' }
  ];
  var CARDS = [
    { id: 'tetons', k: 'normal', name: 'Over 25,000 feet', ask: 'The Teton Range in Wyoming rose along one, which has moved over 25,000 feet in less than 10 million years.',
      says: 'Normal fault! The Teton fault has moved over 25,000 feet, the valley block dropping.' },
    { id: 'basin', k: 'normal', name: 'Basin and Range', ask: 'They are often seen in the Basin and Range country of the western United States.',
      says: 'Normal fault! Normal faults are often seen in the Basin and Range country.' },
    { id: 'stretch', k: 'normal', name: 'Stretched to crack', ask: 'Less than 10 million years ago, land in Wyoming was stretched until it cracked, and one crack grew into this kind.',
      says: 'Normal fault! Stretching the land made the cracks that became the Teton fault.' },
    { id: 'shake', k: 'normal', name: '5,900 years ago', ask: 'The last of three big earthquakes on the one in front of the Teton Range came about 5,900 years ago.',
      says: 'Normal fault! The Teton fault last had a big earthquake about 5,900 years ago.' },
    { id: 'japan', k: 'reverse', name: 'One plate under', ask: 'They are found where one plate is being pushed down under another, as near Japan.',
      says: 'Reverse fault! Where one plate goes down under another, the top block is pushed up and over.' },
    { id: 'alaska', k: 'reverse', name: 'Alaska, 1964', ask: 'In 1964 one under Alaska made the strongest earthquake ever measured in the United States, shaking for about 4.5 minutes.',
      says: 'Reverse fault! The 1964 Alaska earthquake was on a low-angle thrust fault.' },
    { id: 'buried', k: 'reverse', name: 'Buried in 1994', ask: 'In 1994, a buried one near Northridge, California, lifted the Santa Susana Mountains by at least 40 cm.',
      says: 'Reverse fault! A buried thrust fault lifted the Santa Susana Mountains.' },
    { id: 'india', k: 'reverse', name: 'India pressing in', ask: 'Where India presses into the rest of Asia, 40 to 50 mm closer every year, these cause big earthquakes in the Himalaya.',
      says: 'Reverse fault! Thrust faults cause big earthquakes in the Himalaya.' },
    { id: 'long', k: 'strike', name: 'Over 800 miles', ask: 'The San Andreas Fault in California is more than 800 miles long and at least 10 miles deep.',
      says: 'Strike-slip fault! The San Andreas Fault is more than 800 miles long.' },
    { id: 'creep', k: 'strike', name: 'Two inches a year', ask: 'Along the San Andreas Fault, one plate moves past the other by as much as 2 inches a year.',
      says: 'Strike-slip fault! The two sides of the San Andreas Fault slide past each other.' },
    { id: 'road', k: 'strike', name: 'A road in 1906', ask: 'In the 1906 earthquake, a road at Tomales Bay in California was split and shifted almost 21 feet.',
      says: 'Strike-slip fault! In 1906 the San Andreas Fault moved a road almost 21 feet.' },
    { id: 'streams', k: 'strike', name: 'Streams that bend', ask: 'Streams that cross the San Andreas Fault often bend sharply to the right.',
      says: 'Strike-slip fault! The far side has slid to the right, taking the streams with it.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'fault', q: 'What is a fault?',
      opts: ['A crack between blocks of rock', 'A kind of volcano', 'A deep cave'], right: 0,
      why: 'A fault is a crack, or a zone of cracks, between two blocks of rock that have moved.' },
    { id: 'sanandreas', q: 'What kind of fault is the San Andreas Fault?',
      opts: ['Strike-slip', 'Normal', 'Reverse'], right: 0,
      why: 'Its two sides slide past each other, so it is a strike-slip fault.' },
    { id: 'long', q: 'How long is the San Andreas Fault?',
      opts: ['More than 800 miles', 'About 8 miles', 'About 80,000 miles'], right: 0,
      why: 'The San Andreas Fault is more than 800 miles long.' },
    { id: 'alaska', q: 'In which year did a great earthquake shake Alaska for about 4.5 minutes?',
      opts: ['1964', '1066', '2010'], right: 0,
      why: 'The 1964 Alaska earthquake is the most powerful ever measured in the United States.' },
    { id: 'india', q: 'How fast are India and the rest of Asia moving together?',
      opts: ['40 to 50 mm a year', '40 to 50 km a day', '4,000 km an hour'], right: 0,
      why: 'India and the rest of Asia are coming together by 40 to 50 mm a year.' },
    { id: 'basin', q: 'Where are normal faults often seen?',
      opts: ['The Basin and Range', 'Under the North Pole', 'Inside the Moon'], right: 0,
      why: 'Normal faults are often seen in the Basin and Range country of the western United States.' },
    { id: 'tetons', q: 'How far has the Teton fault moved in less than 10 million years?',
      opts: ['Over 25,000 feet', 'About 25 feet', 'Over 25,000 miles'], right: 0,
      why: 'The Teton fault has moved over 25,000 feet in less than 10 million years.' },
    { id: 'streams', q: 'Which way do streams crossing the San Andreas Fault often bend?',
      opts: ['To the right', 'Into a circle', 'Straight up'], right: 0,
      why: 'The far side of the fault has slid to the right, so streams crossing it bend to the right.' }
  ];
  GG.FAULTS_FACTS = [
    'A fault is a crack, or a zone of cracks, between two blocks of rock. Faults can be a few millimetres long or thousands of kilometres.',
    'At a normal fault, the block on top of the slanting crack moves down. Normal faults are often seen in the Basin and Range country of the western United States.',
    'The Teton fault in Wyoming is a normal fault. It has moved over 25,000 feet in less than 10 million years, and its last big earthquake was about 5,900 years ago.',
    'At a reverse fault, also called a thrust fault, the block on top is pushed up and over the block below. They are found where one plate is pushed down under another, as near Japan.',
    'The 1964 Alaska earthquake, on a thrust fault, is the most powerful earthquake ever measured in the United States. It lasted about 4.5 minutes.',
    'In 1994 a buried thrust fault near Northridge, California, pushed the Santa Susana Mountains up by at least 40 cm.',
    'India and the rest of Asia are coming together by 40 to 50 mm a year, and thrust faults there cause big earthquakes in the Himalaya.',
    'At a strike-slip fault, the two blocks slide past each other. The San Andreas Fault in California is one, more than 800 miles long.',
    'The two sides of the San Andreas Fault move past each other by as much as 2 inches a year. In 1906 a road at Tomales Bay was shifted almost 21 feet.',
    'Streams that cross the San Andreas Fault often bend sharply to the right, because the far side has slid to the right.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', ROCK = ['#c89a6a', '#a87a52', '#d8b080', '#b88a5e'], SKY = '#bfe0f4';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = '#2a2018'; c.fillText(txt, x, y);
  }
  /* a block of layered rock: P is its outline; the stripes run across it, shifted by dy */
  function layered(c, P, x0, x1, y0, y1, dy) {
    c.save(); c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.clip();
    var h = 12;
    for (var y = y0 - 2 * h + (dy % (2 * h)), j = 0; y < y1 + h; y += h, j++) { c.fillStyle = ROCK[((j % 4) + 4) % 4]; c.fillRect(x0, y, x1 - x0, h + 0.5); }
    c.restore();
  }
  function arrow(c, x0, y0, x1, y1, col) {
    nib(c, col, 3); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * 6, y1 + Math.sin(a) * 6, x1 + Math.cos(a + 2.3) * 7, y1 + Math.sin(a + 2.3) * 7, x1 + Math.cos(a - 2.3) * 7, y1 + Math.sin(a - 2.3) * 7]);
  }
  function wave(c, x0, x1, y, amp, n, col) {
    nib(c, col, 2); c.beginPath(); c.moveTo(x0, y);
    for (var x = x0; x <= x1; x += 2) { var u = (x - x0) / (x1 - x0), k = Math.sin(u * Math.PI); c.lineTo(x, y + Math.sin(u * n * TAU) * amp * k); }
    c.stroke();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { tetons: SKY, basin: '#f0dcb8', stretch: SKY, shake: '#f4efe4', japan: SKY, alaska: '#f4efe4', buried: SKY, india: SKY, long: '#a8d0e8', creep: '#cfe6b8', road: '#cfe6b8', streams: '#cfe6b8' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'tetons') {
      /* steep peaks rising sharply from a flat valley, the fault at their foot */
      c.fillStyle = '#7a8090'; poly(c, [18, 220, 40, 120, 60, 160, 82, 96, 104, 150, 122, 110, 140, 200, 150, 220]);
      c.fillStyle = '#ffffff'; poly(c, [82, 96, 74, 116, 90, 116]); poly(c, [40, 120, 34, 136, 46, 136]); poly(c, [122, 110, 116, 126, 128, 126]);
      c.fillStyle = '#8ab860'; c.fillRect(18, 220, 184, 82);
      nib(c, '#c83a2a', 3); sline(c, 150, 220, 130, 302);
      arrow(c, 70, 250, 70, 214, '#2a2018'); arrow(c, 176, 236, 176, 270, '#2a2018');
      tag(c, '25,000 feet', 110, 284);
    } else if (id === 'basin') {
      /* tilted blocks: ridges and flat basins, one after another */
      c.fillStyle = SKY; c.fillRect(18, 54, 184, 110);
      for (i = 0; i < 4; i++) { x = 6 + i * 50; c.fillStyle = i % 2 ? '#a87a52' : '#b8885e'; poly(c, [x, 240, x + 34, 196, x + 40, 240]); }
      c.fillStyle = '#e8d0a0'; c.fillRect(18, 240, 184, 62);
      nib(c, '#c83a2a', 2); for (i = 0; i < 4; i++) { x = 6 + i * 50; sline(c, x + 34, 196, x + 44, 270); }
    } else if (id === 'stretch') {
      /* a block of rock pulled both ways, with a crack opening in the middle */
      layered(c, [30, 130, 104, 130, 96, 260, 30, 260], 18, 202, 130, 260, 0);
      layered(c, [116, 130, 190, 130, 190, 260, 108, 260], 18, 202, 130, 260, 10);
      arrow(c, 60, 104, 26, 104, '#c83a2a'); arrow(c, 160, 104, 194, 104, '#c83a2a');
      tag(c, 'stretched', 110, 284);
    } else if (id === 'shake') {
      /* an earthquake's wiggly line, quiet, then shaking hard, then quiet */
      c.fillStyle = '#ffffff'; c.fillRect(28, 110, 164, 110);
      nib(c, '#d8d0c0', 1); for (i = 0; i < 6; i++) sline(c, 28, 120 + i * 18, 192, 120 + i * 18);
      wave(c, 30, 190, 165, 38, 9, '#2a2018');
      tag(c, 'about 5,900 years ago', 110, 268);
    } else if (id === 'japan') {
      /* the sea plate sliding down under the land, and an island on top */
      c.fillStyle = '#3a7ab0'; c.fillRect(18, 120, 120, 30);
      c.fillStyle = '#8a6a4a'; poly(c, [18, 150, 140, 150, 202, 230, 202, 302, 18, 302]);
      c.fillStyle = '#5a4a3a'; poly(c, [18, 150, 120, 150, 202, 250, 202, 280]);
      c.fillStyle = '#b8a070'; poly(c, [120, 150, 140, 112, 170, 104, 202, 120, 202, 230]);
      c.fillStyle = '#6aa04a'; poly(c, [140, 112, 156, 96, 170, 104]);
      arrow(c, 60, 196, 120, 232, '#ffd84a');
      tag(c, 'one plate under', 110, 284);
    } else if (id === 'alaska') {
      /* a long, strong earthquake line: four and a half minutes of shaking */
      c.fillStyle = '#ffffff'; c.fillRect(24, 96, 172, 140);
      wave(c, 26, 194, 166, 56, 22, '#c83a2a');
      tag(c, '4.5 minutes', 110, 268);
    } else if (id === 'buried') {
      /* mountains pushed up by a crack hidden underground */
      c.fillStyle = '#9a8a70'; poly(c, [18, 200, 70, 130, 110, 160, 150, 118, 202, 190, 202, 302, 18, 302]);
      c.fillStyle = '#7a6a54'; c.fillRect(18, 230, 184, 72);
      nib(c, '#c83a2a', 3); if (c.setLineDash) c.setLineDash([5, 5]); sline(c, 196, 292, 130, 244); if (c.setLineDash) c.setLineDash([]);
      arrow(c, 150, 150, 150, 104, '#2a2018');
      tag(c, 'at least 40 cm', 82, 280);
    } else if (id === 'india') {
      /* India pressing into the rest of Asia, the land crumpling up into high mountains */
      c.fillStyle = '#c8a878'; poly(c, [18, 302, 18, 220, 100, 220, 100, 302]);
      c.fillStyle = '#a88a60'; poly(c, [100, 302, 100, 220, 202, 220, 202, 302]);
      c.fillStyle = '#8a8090'; poly(c, [90, 220, 104, 150, 118, 180, 132, 136, 148, 176, 164, 160, 180, 220]);
      c.fillStyle = '#ffffff'; poly(c, [104, 150, 98, 166, 110, 166]); poly(c, [132, 136, 126, 154, 138, 154]);
      arrow(c, 30, 250, 84, 250, '#c83a2a');
      tag(c, '40 to 50 mm a year', 110, 284);
    } else if (id === 'long') {
      /* a coast seen from above, and a long red line running along the land */
      c.fillStyle = '#d8c898'; poly(c, [80, 54, 202, 54, 202, 302, 150, 302, 130, 240, 110, 180, 90, 120]);
      nib(c, '#c83a2a', 3); c.beginPath(); c.moveTo(120, 60); c.lineTo(128, 130); c.lineTo(142, 200); c.lineTo(164, 290); c.stroke();
      tag(c, 'over 800 miles', 80, 270);
    } else if (id === 'creep') {
      /* a fence across the fault, the far half moved along a little */
      nib(c, '#c83a2a', 3); sline(c, 110, 54, 110, 302);
      nib(c, '#8a5a30', 3);
      for (i = 0; i < 4; i++) { y = 100 + i * 40; sline(c, 30, y, 108, y); sline(c, 112, y - 14, 190, y - 14); }
      for (x = 34; x < 108; x += 18) sline(c, x, 92, x, 230);
      for (x = 116; x < 192; x += 18) sline(c, x, 78, x, 216);
      tag(c, '2 inches a year', 110, 272);
    } else if (id === 'road') {
      /* a road seen from above, cut in two by the fault and shifted along */
      c.fillStyle = '#6a6a6a'; c.fillRect(18, 150, 92, 40); c.fillRect(110, 102, 92, 40);
      c.fillStyle = '#ffd84a'; for (x = 24; x < 104; x += 20) c.fillRect(x, 168, 10, 4); for (x = 116; x < 200; x += 20) c.fillRect(x, 120, 10, 4);
      nib(c, '#c83a2a', 3); sline(c, 110, 54, 110, 302);
      tag(c, 'almost 21 feet', 110, 260);
    } else if (id === 'streams') {
      /* a stream seen from above, bending sharply where it crosses the fault */
      nib(c, '#3a8ad0', 8);
      c.beginPath(); c.moveTo(30, 260); c.lineTo(110, 200); c.lineTo(110, 150); c.lineTo(190, 90); c.stroke();
      nib(c, '#c83a2a', 3); sline(c, 110, 54, 110, 302);
      c.fillStyle = '#5a9a3a'; for (i = 0; i < 8; i++) circ(c, 30 + (i * 23) % 170, 80 + (i * 37) % 200, 6);
    }
    c.restore();
  }

  /* ---------- the board on the right: three windows, the blocks of each fault ---------- */
  var BG = '#22180f';
  var IX = { normal: 262, reverse: 308, strike: 354 }, IY = 86;
  var WX = { normal: 220, reverse: 280, strike: 340 }, WY = 140, WW = 56, WH = 124;
  /* a cross-section through two blocks, the crack slanting down to the
     right; the block on top of the crack (the right one) moved by dy */
  function section(c, x, y, dy) {
    var t0 = y + 40, b = y + WH, cx0 = x + 22, cx1 = x + 38;
    c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
    layered(c, [x, t0, cx0, t0, cx1, b, x, b], x, x + WW, t0, b, 0);
    layered(c, [cx0, t0 + dy, x + WW, t0 + dy, x + WW, b, cx1, b], x, x + WW, t0, b, dy);
    nib(c, '#c83a2a', 2); sline(c, cx0, t0 - 6, cx1, b);
  }
  function plan(c, x, y, d) {
    c.fillStyle = '#cfe6b8'; c.fillRect(x, y, WW, WH);
    c.fillStyle = '#6a6a6a'; c.fillRect(x, y + 56, WW / 2, 14); c.fillRect(x + WW / 2, y + 56 - d, WW / 2, 14);
    c.fillStyle = '#ffd84a'; c.fillRect(x + 4, y + 62, 8, 2); c.fillRect(x + 16, y + 62, 8, 2); c.fillRect(x + 32, y + 62 - d, 8, 2); c.fillRect(x + 44, y + 62 - d, 8, 2);
    nib(c, '#c83a2a', 2); sline(c, x + WW / 2, y, x + WW / 2, y + WH);
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var m = lit ? 0.5 - 0.5 * Math.cos(t * 2) : 0.5;
    if (k === 'normal') section(c, x, y, 14 * m);
    else if (k === 'reverse') section(c, x, y, -14 * m);
    else plan(c, x, y, 18 * m);
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-faults', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 0.6;
      KINDS.forEach(function (K) { windowArt(e2, K.id, WX[K.id], WY, 0, false); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    windowArt(c, k, WX[k], WY, t, true);
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f4eee4'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { normal: 'top side drops', reverse: 'top side pushed up', strike: 'sides slide past' };

  /* the key at the side: the blocks and which way they go */
  function sign(c, k, x, y) {
    c.fillStyle = SKY; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    var a = function (x0, y0, y1) {
      nib(c, '#2a2018', 2.5); sline(c, x0, y0, x0, y1);
      var s2 = y1 > y0 ? 1 : -1; c.fillStyle = '#2a2018'; poly(c, [x0 - 4, y1 - s2 * 3, x0 + 4, y1 - s2 * 3, x0, y1 + s2 * 3]);
    };
    if (k === 'strike') {
      c.fillStyle = '#9ac080'; c.fillRect(x - 15, y - 15, 15, 30); c.fillStyle = '#b8d8a0'; c.fillRect(x, y - 15, 15, 30);
      nib(c, '#c83a2a', 2); sline(c, x, y - 15, x, y + 15);
      a(x - 7, y + 7, y - 6); a(x + 7, y - 7, y + 6);
    } else {
      var dy = k === 'normal' ? 6 : -6;
      c.fillStyle = '#b8885e'; poly(c, [x - 15, y - 2, x - 3, y - 2, x + 4, y + 15, x - 15, y + 15]);
      c.fillStyle = '#d8b080'; poly(c, [x - 3, y - 2 + dy, x + 15, y - 2 + dy, x + 15, y + 15, x + 4, y + 15]);
      nib(c, '#7a5030', 2); sline(c, x - 15, y + 6, x - 1, y + 6); sline(c, x + 1, y + 6 + dy, x + 15, y + 6 + dy);
      nib(c, '#c83a2a', 2); sline(c, x - 3, y - 4, x + 4, y + 15);
      if (dy > 0) a(x + 9, y - 10, y + 1); else a(x + 9, y + 2, y - 11);
    }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Faults = GG.dr.kit('faults', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'faults', pre: 'fu', per: PER_DAY, order: order, qs: QS, facts: GG.FAULTS_FACTS, next: 'nextCard',
    intro: 'A fault is a crack where two blocks of rock move. At a normal fault the top block drops, at a reverse fault it is pushed up, and at a strike-slip fault the sides slide past.',
    q: 'Which kind of fault is the card about?',
    run: 'Watch the blocks move\u2026', more: 'And a question about faults:',
    at: 'the faults board'
  });
  GG.tableBase(SET, { label: ['FAULTS', 'faults board'], prompt: ['Tap to look at cracks in the Earth', 'Tap to look at today\u2019s faults cards'], spot: [250, -1180, 300, 13, true, 2], key: 'faults', pre: 'fu', hint: 'Near here there is a faults board. Is each card about a normal fault, a reverse fault or a strike-slip fault?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with two blocks of rock and the crack between. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SKY; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#b8885e'; poly(c, [-18, -36, -2, -36, 4, -16, -18, -16]);
      c.fillStyle = '#d8b080'; poly(c, [-2, -32, 18, -32, 18, -16, 4, -16]);
      nib(c, '#c83a2a', 1.5); sline(c, -2, -38, 4, -16);
    }], draw: ['fu-stage', GG.dr.scene(SET, 'screen-faults', BG, '#f4eee4', '#faf6ee', '#f4eee4', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
