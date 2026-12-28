/* Guin's Garden - v1.340: Challenger, Trieste, Alvin or Argo?

   An ocean explorers board: on the left of the card, a picture about one
   of four ways people have explored the ocean, HMS Challenger (a sailing
   ship that went round the world measuring the sea in the 1870s), Trieste
   (the bathyscaphe that took two people to the deepest place in 1960),
   Alvin (a submarine for three that has dived since 1964) or the Argo
   floats (robots that drift deep in the sea and send what they measure);
   on the right, four windows, one for each, where the card's one lights up
   in gold and comes to life. Each day three cards come up, one at a time,
   out of twelve, and she says which explorer it is. The garden has boards
   for the sea floor, the ocean's zones and sea life, but none for how
   people found out about them. Checked (December 2026):
   - NOAA Ocean Exploration, "Then and Now: The HMS Challenger Expedition":
     the voyage lasted 1,000 days and covered more than 68,000 nautical
     miles, ending in 1876; data at 362 stations on temperature, currents,
     water chemistry and the deposits on the floor; six scientific staff
     led by C. Wyville Thomson; a 200-foot, three-masted, wooden ship, 15
     of whose 17 guns were taken out for laboratories, workrooms and
     storage; a report of 50 volumes and 29,500 pages that took 23 years.
   - Naval History and Heritage Command, "Trieste" and H-Gram 041-6:
     designed by the Swiss scientist Auguste Piccard; on 23 January 1960
     Jacques Piccard, his son, and Lieutenant Don Walsh took it to the
     bottom of the Challenger Deep, at 35,797 feet; most of its hull held
     22,000 gallons of aviation petrol for buoyancy, and its iron ballast
     dropped to let it rise; the crew of two rode in a sphere slung
     underneath, with walls 5 inches thick; the descent took 4 hours 47
     minutes; after about 20 minutes the cloud of sediment it raised hid
     the view.
   - Woods Hole Oceanographic Institution, Alvin FAQs: launched in 1964;
     named after Allyn Vine, a WHOI engineer and geophysicist; a pilot and
     two science observers; five viewports; two robotic arms; dives to
     6,500 m; more than 5,000 dives; in 1977 it led scientists to discover
     tubeworms living at the edges of hydrothermal vents.
   - NOAA AOML, "What is Argo?", and the Argo programme's FAQ: floats
     drift at 1,000 m, go down to 2,000 m and measure temperature and
     salinity as they rise, and send their data by satellite when they
     surface; they drift at depth for 10 days; to rise, oil is pumped out
     into an external bladder; about 40 kg and 1.3 m long; they last 3 to
     5 years; roughly 4,000 floats; 28 countries; deployment began in 2000.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.seaexplorers = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(16,34,56,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8055;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'chl', name: 'Challenger', short: 'Challenger', secret: 'A ship of the 1870s' },
    { id: 'tri', name: 'Trieste', short: 'Trieste', secret: 'Deepest dive, 1960' },
    { id: 'alv', name: 'Alvin', short: 'Alvin', secret: 'Three people inside' },
    { id: 'arg', name: 'Argo floats', short: 'Argo', secret: 'Robots that drift' }
  ];
  var CARDS = [
    { id: 'thousand', k: 'chl', name: 'A thousand days', ask: 'Its voyage lasted 1,000 days and sailed more than 68,000 nautical miles.',
      says: 'Challenger! HMS Challenger\u2019s voyage ended in 1876.' },
    { id: 'guns', k: 'chl', name: 'Guns out, labs in', ask: '15 of a warship\u2019s 17 guns were taken out to make room for laboratories.',
      says: 'Challenger! It was a wooden ship with three masts.' },
    { id: 'report', k: 'chl', name: 'A 50-book report', ask: 'What its scientists found filled a report of 50 volumes, which took 23 years to finish.',
      says: 'Challenger! The report ran to 29,500 pages.' },
    { id: 'deepest', k: 'tri', name: 'To the deepest place', ask: 'On 23 January 1960, two people went down to the deepest known place in the ocean.',
      says: 'Trieste! Jacques Piccard and Don Walsh went down in it.' },
    { id: 'fuel', k: 'tri', name: 'A float of petrol', ask: 'Most of its long hull held 22,000 gallons of petrol, to help it float.',
      says: 'Trieste! Its crew of two rode in a ball slung underneath.' },
    { id: 'twenty', k: 'tri', name: 'Twenty minutes', ask: 'Its two crew stayed about 20 minutes at the bottom, until a cloud of mud hid the view.',
      says: 'Trieste! It took nearly five hours to get down.' },
    { id: 'named', k: 'alv', name: 'An engineer\u2019s name', ask: 'This submarine is named after Allyn Vine, an engineer at Woods Hole.',
      says: 'Alvin! It has been diving since 1964.' },
    { id: 'windows', k: 'alv', name: 'Five windows', ask: 'A pilot and two scientists look out through five little windows and work two robot arms.',
      says: 'Alvin! It has made more than 5,000 dives.' },
    { id: 'tubeworms', k: 'alv', name: 'Tubeworms in 1977', ask: 'In 1977, it led scientists to find strange tubeworms living by hot vents in the deep sea.',
      says: 'Alvin! It can dive as deep as 6,500 metres.' },
    { id: 'drift', k: 'arg', name: 'Drifting for 10 days', ask: 'They drift deep under the sea for 10 days, then rise to the top to send what they measured.',
      says: 'Argo floats! They send it by satellite.' },
    { id: 'oil', k: 'arg', name: 'Oil in a bladder', ask: 'To come up, each one pumps oil out into a bladder on its outside.',
      says: 'Argo floats! Each one lasts 3 to 5 years.' },
    { id: 'robots', k: 'arg', name: 'About 4,000 robots', ask: 'About 4,000 of these robots, sent by 28 countries, are spread across the oceans.',
      says: 'Argo floats! The first ones went out in 2000.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'days', q: 'How long did HMS Challenger\u2019s voyage last?',
      opts: ['1,000 days', '100 days', '10,000 days'], right: 0,
      why: 'It lasted 1,000 days and sailed more than 68,000 nautical miles.' },
    { id: 'guns', q: 'What took the place of most of HMS Challenger\u2019s guns?',
      opts: ['Laboratories', 'Cannonballs', 'Lifeboats'], right: 0,
      why: '15 of its 17 guns were taken out to make room for laboratories, workrooms and storage.' },
    { id: 'crew', q: 'Who went down in Trieste in 1960?',
      opts: ['Jacques Piccard and Don Walsh', 'Amelia Earhart and Ada Lovelace', 'Isaac Newton and Marie Curie'], right: 0,
      why: 'Jacques Piccard and Don Walsh reached the bottom of the Challenger Deep on 23 January 1960.' },
    { id: 'bottom', q: 'How long did Trieste\u2019s crew stay at the bottom?',
      opts: ['About 20 minutes', 'About 2 weeks', 'About 6 months'], right: 0,
      why: 'After about 20 minutes, the mud that Trieste stirred up hid the view.' },
    { id: 'three', q: 'How many people fit inside Alvin?',
      opts: ['3', '30', '300'], right: 0,
      why: 'A pilot and two scientists: three people.' },
    { id: 'vents', q: 'What did Alvin help find in 1977?',
      opts: ['Tubeworms by hot vents', 'A city of gold under the sea', 'A new continent'], right: 0,
      why: 'It led scientists to tubeworms living at the edges of hot vents in the deep sea.' },
    { id: 'send', q: 'How do Argo floats send what they measure?',
      opts: ['By satellite', 'By posting letters', 'By carrier pigeon'], right: 0,
      why: 'When a float comes up to the surface, it sends its measurements by satellite.' },
    { id: 'name', q: 'Who is Alvin named after?',
      opts: ['Allyn Vine, an engineer', 'A famous pirate captain', 'A king of long ago'], right: 0,
      why: 'Allyn Vine was an engineer and geophysicist at Woods Hole.' }
  ];
  GG.SEAEXPLORERS_FACTS = [
    'HMS Challenger\u2019s voyage round the world in the 1870s lasted 1,000 days and sailed more than 68,000 nautical miles.',
    'Its scientists, led by Wyville Thomson, took measurements at 362 places: the water\u2019s temperature, its currents, its chemistry and the mud on the ocean floor.',
    'HMS Challenger was a wooden ship, 200 feet long, with three masts. 15 of its 17 guns were taken out to make room for laboratories.',
    'What the Challenger expedition found filled a report of 50 volumes and 29,500 pages, which took 23 years to finish.',
    'On 23 January 1960, Jacques Piccard and Don Walsh took the bathyscaphe Trieste to the bottom of the Challenger Deep, 35,797 feet down.',
    'Trieste was designed by Jacques\u2019s father, the Swiss scientist Auguste Piccard. Its crew of two rode in a ball slung underneath, with walls 5 inches thick.',
    'Trieste\u2019s dive to the bottom took 4 hours and 47 minutes. Its crew stayed there for about 20 minutes, until the mud it stirred up hid the view.',
    'Alvin, a submarine of the Woods Hole Oceanographic Institution, has been diving since 1964 and has made more than 5,000 dives.',
    'Alvin carries a pilot and two scientists, who look out through five small windows. It can dive as deep as 6,500 metres.',
    'In 1977, Alvin led scientists to discover tubeworms living at the edges of hot vents in the deep sea.',
    'Argo floats are robots that drift deep in the ocean for 10 days, then rise to the surface, measuring how warm and how salty the water is, and send what they found by satellite.',
    'To rise, an Argo float pumps oil out into a bladder on its outside. Each float is about 1.3 metres long, weighs about 40 kg and lasts 3 to 5 years.',
    'About 4,000 Argo floats, from 28 countries, are at work in the oceans (as the Argo programme said in 2026). The first ones went out in 2000.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#102238', PAPER = '#f6f4ea', SEA = '#3a7ab8', DEEP = '#123a66', ABYSS = '#0a1a33', SKY = '#cfe6f6';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function deepWater(c, x, y, w, h) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, SEA); g.addColorStop(0.5, DEEP); g.addColorStop(1, ABYSS);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  /* a three-masted sailing ship, s its size, a its rock */
  function ship(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0); c.scale(s, s);
    c.fillStyle = '#3a2a1e'; poly(c, [-34, -4, 34, -4, 26, 8, -28, 8]);
    c.fillStyle = '#f0e8d0'; c.fillRect(-30, -6, 60, 3);
    nib(c, '#3a2a1e', 2); [-18, 0, 18].forEach(function (mx) { sline(c, mx, -4, mx, -50); });
    c.fillStyle = '#ffffff';
    [-18, 0, 18].forEach(function (mx, i) { var top = i === 1 ? -48 : -42; c.fillRect(mx - 11, top, 22, 12); c.fillRect(mx - 13, top + 14, 26, 14); });
    c.fillStyle = '#d8403a'; poly(c, [0, -50, 9, -47, 0, -44]);
    c.restore();
  }
  /* the bathyscaphe: a long float, and the crew's ball slung under it */
  function bathyscaphe(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#d8dce4'; c.beginPath(); c.ellipse(0, 0, 34, 10, 0, 0, TAU); c.fill();
    c.fillStyle = '#b8bec8'; c.fillRect(-6, -14, 12, 6);
    nib(c, '#8a909a', 1.4); c.beginPath(); c.ellipse(0, 0, 34, 10, 0, 0, TAU); c.stroke();
    c.fillStyle = '#e8eaee'; circ(c, 0, 15, 8);
    c.fillStyle = '#ffd84a'; circ(c, 3, 14, 2.2);
    nib(c, '#8a909a', 1.2); c.beginPath(); c.arc(0, 15, 8, 0, TAU); c.stroke();
    c.restore();
  }
  /* the submarine: white, rounded, a sail on top, two arms in front */
  function sub(c, x, y, s, arm, lights) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#f4f4f0'; c.beginPath(); c.ellipse(0, 0, 26, 13, 0, 0, TAU); c.fill();
    c.fillStyle = '#e04a2a'; c.fillRect(-6, -19, 14, 8);
    c.fillStyle = '#2a3a4a'; c.fillRect(-26, 8, 52, 5);
    c.fillStyle = '#6ab0e0'; circ(c, 16, 0, 3); circ(c, 10, 5, 2); circ(c, 10, -5, 2);
    nib(c, '#8a8a90', 2.2); var a = arm || 0;
    c.beginPath(); c.moveTo(22, 6); c.lineTo(32, 10 + a * 4); c.lineTo(38, 6 + a * 6); c.stroke();
    c.beginPath(); c.moveTo(20, 9); c.lineTo(30, 15); c.lineTo(36, 13); c.stroke();
    if (lights) { c.fillStyle = 'rgba(255,240,170,0.55)'; poly(c, [24, -4, 60, -16, 60, 14]); }
    c.restore();
  }
  /* an Argo float: a yellow tube with an antenna on top */
  function float(c, x, y, s, bladder) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#f0c020'; c.fillRect(-5, -28, 10, 46);
    c.fillStyle = '#d0a010'; c.fillRect(-5, -28, 3, 46);
    nib(c, '#3a3a40', 1.6); sline(c, 0, -28, 0, -42);
    c.fillStyle = '#3a3a40'; circ(c, 0, -42, 2);
    c.fillStyle = '#5a6a7a'; c.fillRect(-7, 16, 14, 4);
    if (bladder) { c.fillStyle = 'rgba(240,150,60,0.9)'; c.beginPath(); c.ellipse(0, 24 + bladder * 2, 5 + bladder * 4, 3 + bladder * 3, 0, 0, TAU); c.fill(); }
    c.restore();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = PAPER; c.fillRect(18, 54, 184, 248);
    var i;
    if (id === 'thousand') {
      c.fillStyle = SKY; c.fillRect(18, 54, 184, 248);
      c.fillStyle = SEA; c.fillRect(18, 210, 184, 92);
      nib(c, 'rgba(255,255,255,0.7)', 2); for (i = 0; i < 5; i++) { c.beginPath(); c.moveTo(30 + i * 36, 240 + (i % 2) * 20); c.quadraticCurveTo(40 + i * 36, 234 + (i % 2) * 20, 50 + i * 36, 240 + (i % 2) * 20); c.stroke(); }
      ship(c, 110, 210, 1.5, -0.03);
      tag(c, '1,000 days', 110, 80);
    } else if (id === 'guns') {
      /* inside the ship: a gun port boarded up, and a laboratory bench */
      c.fillStyle = '#c8a070'; c.fillRect(18, 54, 184, 248);
      nib(c, '#a88050', 1.4); for (i = 0; i < 9; i++) sline(c, 18, 70 + i * 28, 202, 70 + i * 28);
      c.fillStyle = '#7a5a3a'; c.fillRect(30, 200, 160, 10); c.fillRect(40, 210, 8, 50); c.fillRect(172, 210, 8, 50);
      c.fillStyle = '#e8f4f8'; c.fillRect(52, 168, 14, 32); c.fillRect(76, 176, 12, 24);
      c.fillStyle = '#6ac0e0'; c.fillRect(52, 184, 14, 16); c.fillStyle = '#e8a040'; c.fillRect(76, 188, 12, 12);
      c.fillStyle = '#3a3a48'; c.fillRect(120, 186, 30, 6); c.fillRect(132, 150, 6, 36); c.fillRect(126, 146, 20, 10);
      c.fillStyle = '#5a5a68'; c.fillRect(140, 176, 22, 4);
      c.fillStyle = '#3a2a1e'; c.fillRect(60, 90, 60, 44); nib(c, '#a88050', 3); sline(c, 60, 90, 120, 134); sline(c, 120, 90, 60, 134);
      tag(c, 'labs', 160, 100);
    } else if (id === 'report') {
      /* fifty volumes on the shelves */
      c.fillStyle = '#8a5a30'; c.fillRect(24, 54, 172, 248);
      var COLS = ['#2a4a8a', '#8a2a2a', '#2a6a4a', '#6a4a2a', '#4a2a6a'];
      for (var r = 0; r < 5; r++) {
        c.fillStyle = '#6a4220'; c.fillRect(24, 106 + r * 42, 172, 5);
        for (i = 0; i < 10; i++) { c.fillStyle = COLS[(i + r) % 5]; c.fillRect(32 + i * 16, 70 + r * 42, 13, 36); c.fillStyle = 'rgba(255,220,140,0.8)'; c.fillRect(34 + i * 16, 78 + r * 42, 9, 2); }
      }
      tag(c, '50 volumes', 110, 286);
    } else if (id === 'deepest') {
      /* the trench in cross-section, the bathyscaphe at its foot */
      deepWater(c, 18, 54, 184, 248);
      c.fillStyle = '#4a3a2a'; poly(c, [18, 150, 70, 160, 96, 280, 124, 280, 150, 170, 202, 150, 202, 302, 18, 302]);
      bathyscaphe(c, 110, 254, 0.5);
      nib(c, 'rgba(255,255,255,0.5)', 1); c.setLineDash([4, 4]); sline(c, 110, 58, 110, 240); c.setLineDash([]);
      tag(c, '1960', 110, 90);
    } else if (id === 'fuel') {
      /* the long float cut open, full of petrol, the ball below */
      deepWater(c, 18, 54, 184, 248);
      c.fillStyle = '#d8dce4'; c.beginPath(); c.ellipse(110, 150, 84, 30, 0, 0, TAU); c.fill();
      c.fillStyle = '#e8c860'; c.beginPath(); c.ellipse(110, 152, 74, 22, 0, 0, TAU); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(56, 140, 108, 3);
      c.fillStyle = '#b8bec8'; c.fillRect(98, 110, 24, 12);
      c.fillStyle = '#e8eaee'; circ(c, 110, 214, 22); c.fillStyle = '#ffd84a'; circ(c, 118, 210, 5);
      nib(c, '#8a909a', 2); c.beginPath(); c.arc(110, 214, 22, 0, TAU); c.stroke(); sline(c, 110, 180, 110, 192);
      tag(c, 'petrol', 110, 152); tag(c, 'crew of two', 110, 272);
    } else if (id === 'twenty') {
      /* on the bottom, mud billowing up, and a clock */
      deepWater(c, 18, 54, 184, 248);
      c.fillStyle = '#5a4a3a'; c.fillRect(18, 250, 184, 52);
      bathyscaphe(c, 96, 220, 0.9);
      c.fillStyle = 'rgba(160,140,110,0.75)'; for (i = 0; i < 9; i++) circ(c, 60 + i * 12 + rnd(i, 3) * 10, 242 - rnd(i, 4) * 26, 12 + rnd(i, 5) * 8);
      c.fillStyle = '#ffffff'; circ(c, 160, 100, 24); nib(c, INK, 2.5); c.beginPath(); c.arc(160, 100, 24, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,200,80,0.8)'; c.beginPath(); c.moveTo(160, 100); c.arc(160, 100, 22, -Math.PI / 2, -Math.PI / 2 + TAU / 3); c.closePath(); c.fill();
      sline(c, 160, 100, 160, 82);
      tag(c, '20 minutes', 82, 80);
    } else if (id === 'named') {
      /* a harbour, the submarine at the dockside, a little sign */
      c.fillStyle = SKY; c.fillRect(18, 54, 184, 248);
      c.fillStyle = SEA; c.fillRect(18, 200, 184, 102);
      c.fillStyle = '#8a8a90'; c.fillRect(18, 186, 70, 16);
      sub(c, 140, 214, 1.4, 0, false);
      c.fillStyle = '#c8a070'; c.fillRect(30, 140, 50, 30); c.fillStyle = '#7a5a3a'; c.fillRect(52, 170, 6, 16);
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText('WHOI', 55, 155);
      tag(c, 'Woods Hole', 110, 80);
    } else if (id === 'windows') {
      /* the crew sphere, its five windows and two arms */
      deepWater(c, 18, 54, 184, 248);
      c.fillStyle = '#c8ccd4'; circ(c, 104, 170, 62);
      c.fillStyle = '#e8ecf0'; circ(c, 96, 160, 54);
      [[104, 170, 12], [74, 150, 9], [74, 194, 9], [134, 150, 9], [134, 194, 9]].forEach(function (w) { c.fillStyle = '#2a4a6a'; circ(c, w[0], w[1], w[2] + 3); c.fillStyle = '#8ad0f0'; circ(c, w[0], w[1], w[2]); });
      nib(c, '#8a8a90', 6); c.beginPath(); c.moveTo(150, 230); c.lineTo(178, 246); c.lineTo(194, 228); c.stroke(); c.beginPath(); c.moveTo(60, 230); c.lineTo(36, 250); c.lineTo(28, 236); c.stroke();
      tag(c, 'five windows', 110, 82);
    } else if (id === 'tubeworms') {
      /* a hot vent chimney, smoking, tubeworms round its foot */
      c.fillStyle = ABYSS; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#3a3030'; c.fillRect(18, 270, 184, 32);
      c.fillStyle = '#4a3a34'; poly(c, [90, 270, 98, 150, 118, 150, 128, 270]);
      c.fillStyle = 'rgba(60,60,70,0.85)'; for (i = 0; i < 6; i++) circ(c, 108 + Math.sin(i) * 6, 140 - i * 14, 10 + i * 2);
      for (i = 0; i < 12; i++) { var tx = 34 + i * 14 + (i > 5 ? 50 : 0); if (tx > 196) break; c.fillStyle = '#f0ece0'; c.fillRect(tx, 230 + (i % 3) * 6, 4, 40); c.fillStyle = '#e8303a'; circ(c, tx + 2, 230 + (i % 3) * 6, 5); }
      sub(c, 60, 110, 0.9, 0, true);
      tag(c, '1977', 150, 80);
    } else if (id === 'drift') {
      /* the float's path: down, along for 10 days, and up again */
      deepWater(c, 18, 54, 184, 248);
      c.fillStyle = SKY; c.fillRect(18, 54, 184, 26);
      nib(c, 'rgba(255,255,255,0.75)', 2); c.setLineDash([5, 4]);
      c.beginPath(); c.moveTo(40, 86); c.lineTo(52, 200); c.lineTo(150, 200); c.lineTo(160, 250); c.lineTo(176, 86); c.stroke(); c.setLineDash([]);
      float(c, 176, 112, 0.8, 1);
      float(c, 100, 214, 0.7, 0);
      nib(c, '#ffd84a', 2); for (i = 1; i <= 3; i++) { c.beginPath(); c.arc(176, 70, i * 7, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
      tag(c, '10 days', 100, 160);
    } else if (id === 'oil') {
      /* the float cut away: oil pumped down into the bladder below */
      deepWater(c, 18, 54, 184, 248);
      c.fillStyle = '#f0c020'; c.fillRect(90, 80, 40, 150);
      c.fillStyle = '#fff4c0'; c.fillRect(98, 96, 24, 110);
      c.fillStyle = '#e89a40'; c.fillRect(98, 170, 24, 36);
      c.fillStyle = '#5a6a7a'; c.fillRect(84, 230, 52, 10);
      c.fillStyle = 'rgba(240,150,60,0.95)'; c.beginPath(); c.ellipse(110, 256, 30, 16, 0, 0, TAU); c.fill();
      nib(c, '#3a3a40', 3); sline(c, 110, 80, 110, 60);
      nib(c, INK, 2); sline(c, 110, 206, 110, 240);
      tag(c, 'oil', 160, 256);
    } else if (id === 'robots') {
      /* a map of the oceans dotted with floats */
      c.fillStyle = '#4a8ac8'; c.fillRect(18, 54, 184, 248);
      /* the floats first, then the land over them, so they are all at sea */
      c.fillStyle = '#ffd84a'; for (i = 0; i < 160; i++) { var fx = 20 + rnd(i, 81) * 180, fy = 60 + rnd(i, 82) * 200; circ(c, fx, fy, 1.6); }
      c.fillStyle = '#8ab86a';
      poly(c, [26, 96, 72, 86, 84, 132, 62, 164, 44, 154]); poly(c, [52, 166, 80, 164, 86, 222, 66, 254, 54, 214]);
      poly(c, [100, 92, 142, 88, 154, 120, 128, 136, 106, 128]); poly(c, [108, 136, 144, 136, 148, 202, 126, 224, 110, 182]);
      poly(c, [148, 92, 202, 96, 202, 154, 158, 154]); poly(c, [162, 206, 202, 202, 202, 240, 166, 240]);
      tag(c, 'about 4,000', 110, 284);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#102238';
  var IX = { chl: 238, tri: 284, alv: 330, arg: 376 }, IY = 86;
  var WX = { chl: 222, tri: 310, alv: 222, arg: 310 }, WY = { chl: 140, tri: 140, alv: 206, arg: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? t : 0;
    if (k === 'chl') {
      c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
      c.fillStyle = SEA; c.fillRect(x, y + 40, WW, 22);
      ship(c, x + 42, y + 42, 0.62, Math.sin(f * 1.6) * 0.06);
    } else if (k === 'tri') {
      deepWater(c, x, y, WW, WH);
      var dy = lit ? (f * 6) % 50 : 20;
      bathyscaphe(c, x + 42, y + 6 + dy, 0.5);
    } else if (k === 'alv') {
      c.fillStyle = ABYSS; c.fillRect(x, y, WW, WH);
      c.fillStyle = '#3a3030'; c.fillRect(x, y + 54, WW, 8);
      sub(c, x + 34, y + 30, 0.7, lit ? Math.sin(f * 2) : 0, lit ? Math.sin(f * 3) > -0.6 : false);
    } else {
      deepWater(c, x, y, WW, WH);
      var u = lit ? 0.5 - 0.5 * Math.cos(f * 0.9) : 0.5;
      float(c, x + 42, y + 50 - u * 26, 0.55, u > 0.5 ? 1 : 0);
      if (lit && u > 0.9) { nib(c, '#ffd84a', 1.5); for (var i = 1; i <= 2; i++) { c.beginPath(); c.arc(x + 42, y + 12, i * 6, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); } }
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-seaexplorers', BG, 0.6, function (e2) {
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
  var SAY = { chl: 'sails and science', tri: 'to the very bottom', alv: 'three inside, two arms', arg: 'drift, rise and send' };

  /* the key at the side: a little sign of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'chl' ? SKY : DEEP; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'chl') { c.fillStyle = SEA; c.fillRect(x - 15, y + 6, 30, 10); ship(c, x, y + 7, 0.34, 0); }
    else if (k === 'tri') bathyscaphe(c, x, y - 2, 0.36);
    else if (k === 'alv') sub(c, x - 3, y + 1, 0.42, 0, false);
    else float(c, x, y + 4, 0.38, 0);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which explorer is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.SeaExplorers = GG.dr.kit('seaexplorers', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'seaexplorers', pre: 'wq', per: PER_DAY, order: order, qs: QS, facts: GG.SEAEXPLORERS_FACTS, next: 'nextCard',
    intro: 'Here are four ways people have found out about the ocean.',
    q: 'Which explorer is it?',
    run: 'Off to find out\u2026', more: 'And a question about exploring the ocean:',
    at: 'the ocean explorers board'
  });
  GG.tableBase(SET, { label: ['EXPLORE', 'ocean explorers board'], prompt: ['Tap to look at four ocean explorers', 'Tap to look at today\u2019s explorer cards'], spot: [267, 1180, 300, 14, true, 2], key: 'seaexplorers', pre: 'wq', hint: 'Near here there is an ocean explorers board. Is each card about HMS Challenger, Trieste, Alvin or the Argo floats?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a ship on the sea. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SKY; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = SEA; c.fillRect(-18, -26, 36, 10);
      ship(c, 0, -25, 0.36, 0);
    }], draw: ['wq-stage', GG.dr.scene(SET, 'screen-seaexplorers', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
