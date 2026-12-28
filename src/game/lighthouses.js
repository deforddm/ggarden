/* Guin's Garden - v1.347: Lens, flash pattern, daymark or fog signal?

   A lighthouse board: on the left of the card, a picture of one of the
   ways a lighthouse helps sailors, with light and with sound: its Fresnel
   lens (glass prisms that send the light out in one strong beam), its
   flash pattern (how sailors know which lighthouse they can see at
   night), its daymark (the pattern painted on the tower, for the daytime)
   or its fog signal (a bell, whistle or horn for when fog hides the
   light); on the right, four windows, one for each, where the card's one
   lights up in gold and comes to life. Each day three cards come up, one
   at a time, out of twelve, and she says which it is. The light and sound
   boards have mirrors, lenses and sound, but nothing on lighthouses.
   Checked (December 2026):
   - US National Park Service, Lighthouse Traveling Trunk activity guide
     (Cape Hatteras, Cape Lookout, Bodie Island, Currituck, Ocracoke): the
     Fresnel lens was invented in 1822 by Augustin Fresnel, a French
     scientist, and used prisms to direct the beam to the centre of the
     lens; there were seven orders; a first-order lens was large enough for
     a person to stand inside; it could be seen 18 miles away in good
     weather; at night sailors identify a lighthouse by its flash pattern,
     and by day by its daymark; each lighthouse on the North Carolina coast
     has a different flash pattern and daymark; Cape Hatteras's light is a
     beacon that rotates every 15 seconds, and its daymark, two black and
     white stripes spiralling 1 1/2 times round the tower, was painted in
     1873; Bodie Island's light is 5 seconds on, 5 off, 5 on, 22.5 off, and
     its daymark broad alternating black and white bands; Currituck was
     never painted; the keeper polished and cleaned the lens each shift.
   - US National Park Service, "South Manitou Island Steam Whistle": if the
     light isn't visible it is no help, so fog signals helped ships in
     foggy, snowy or stormy weather; a 1,000-pound bell was struck by
     machinery, later a steam whistle from a boiler fired with coal or
     wood; every fog signal in the United States had a specific sequence
     of sounds and silences, such as an eight-second blast between
     52-second silences; the keepers timed it with a stopwatch.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.lighthouses = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(22,34,52,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8265;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'lns', name: 'Fresnel lens', short: 'Lens', secret: 'Bends the light' },
    { id: 'fls', name: 'Flash pattern', short: 'Flashes', secret: 'Tells you at night' },
    { id: 'day', name: 'Daymark', short: 'Daymark', secret: 'Tells you by day' },
    { id: 'fog', name: 'Fog signal', short: 'Fog signal', secret: 'Heard, not seen' }
  ];
  var CARDS = [
    { id: 'prisms', k: 'lns', name: 'Rings of prisms', ask: 'Its rings of glass prisms send the light out in one strong beam.',
      says: 'Fresnel lens! Augustin Fresnel, a French scientist, invented it in 1822.' },
    { id: 'inside', k: 'lns', name: 'Room to stand in', ask: 'The biggest ones, called first order, were big enough for a person to stand inside.',
      says: 'Fresnel lens! There were seven orders, or sizes.' },
    { id: 'miles', k: 'lns', name: 'Eighteen miles', ask: 'With one of these, a lighthouse could be seen from 18 miles away in good weather.',
      says: 'Fresnel lens! The keeper polished it during every shift.' },
    { id: 'night', k: 'fls', name: 'Known by night', ask: 'At night, sailors can tell which lighthouse they are looking at by this.',
      says: 'Flash pattern! Each lighthouse has its own.' },
    { id: 'bodie', k: 'fls', name: 'On, off, on, off', ask: 'At Bodie Island it is 5 seconds on, 5 seconds off, 5 seconds on, and 22.5 seconds off.',
      says: 'Flash pattern! Each lighthouse on that coast has a different one.' },
    { id: 'turn', k: 'fls', name: 'Every 15 seconds', ask: 'At Cape Hatteras, a beacon that turns round once every 15 seconds makes it.',
      says: 'Flash pattern! The beacon there is like the ones at airports.' },
    { id: 'day', k: 'day', name: 'Known by day', ask: 'In the daytime, sailors can tell which lighthouse it is by this.',
      says: 'Daymark! It is the pattern painted on the outside of the tower.' },
    { id: 'spiral', k: 'day', name: 'Spiral stripes', ask: 'At Cape Hatteras, two black and white stripes spiral 1\u00bd times round the tower.',
      says: 'Daymark! It was painted on in 1873.' },
    { id: 'bands', k: 'day', name: 'Broad bands', ask: 'At Bodie Island, broad black and white bands go round the tower.',
      says: 'Daymark! Not far away, the Currituck lighthouse was never painted at all.' },
    { id: 'hidden', k: 'fog', name: 'Lost in the mist', ask: 'When fog, snow or storms hide the light, this tells ships where they are by sound.',
      says: 'Fog signal! Bells, whistles and horns were all used.' },
    { id: 'bell', k: 'fog', name: 'A 1,000-pound bell', ask: 'At South Manitou Island, a bell weighing 1,000 pounds was struck by machinery.',
      says: 'Fog signal! Later a steam whistle took its place.' },
    { id: 'blasts', k: 'fog', name: 'Blasts and silences', ask: 'Each one in the United States had its own pattern of sounds and silences, like an eight-second blast once a minute.',
      says: 'Fog signal! Keepers timed it with a stopwatch.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'who', q: 'Who invented the lens used in many lighthouses, in 1822?',
      opts: ['Augustin Fresnel', 'Isaac Newton', 'Thomas Edison'], right: 0,
      why: 'Augustin Fresnel, a French scientist, invented it in 1822.' },
    { id: 'far', q: 'How far away could a lighthouse with a Fresnel lens be seen in good weather?',
      opts: ['About 18 miles', 'About 18 feet', 'All the way round the world'], right: 0,
      why: 'Its light could be seen from about 18 miles away.' },
    { id: 'night', q: 'How do sailors tell lighthouses apart at night?',
      opts: ['By their flash patterns', 'By their smell', 'By the colour of the sea'], right: 0,
      why: 'Each lighthouse has its own flash pattern.' },
    { id: 'day', q: 'How do sailors tell lighthouses apart in the daytime?',
      opts: ['By their daymarks', 'By their fog bells', 'By counting waves'], right: 0,
      why: 'Each has its own daymark, the pattern painted on its tower.' },
    { id: 'fog', q: 'Why do lighthouses need fog signals?',
      opts: ['Fog can hide the light', 'To wake the keeper', 'To scare off seagulls'], right: 0,
      why: 'If the light cannot be seen, a sound can still tell ships where they are.' },
    { id: 'spiral', q: 'What pattern is painted on the Cape Hatteras lighthouse?',
      opts: ['A black and white spiral', 'Red and white dots', 'Green squares'], right: 0,
      why: 'Two black and white stripes spiral 1\u00bd times round the tower.' },
    { id: 'orders', q: 'How many orders, or sizes, of Fresnel lens were there?',
      opts: ['Seven', 'Two', 'One hundred'], right: 0,
      why: 'There were seven orders, and the first order was the biggest.' },
    { id: 'stopwatch', q: 'What did keepers use to keep a fog signal\u2019s timing even?',
      opts: ['A stopwatch', 'A sand timer', 'The tides'], right: 0,
      why: 'They timed it with a stopwatch, so every blast and silence was the right length.' }
  ];
  GG.LIGHTHOUSES_FACTS = [
    'In 1822, the French scientist Augustin Fresnel invented a new lens for lighthouses. Its glass prisms send the light out in one strong beam.',
    'There were seven orders, or sizes, of Fresnel lens. A first-order lens was big enough for a person to stand inside.',
    'A lighthouse with a Fresnel lens could be seen from 18 miles away in good weather.',
    'At night, sailors can tell lighthouses apart by their flash patterns. Each lighthouse along the North Carolina coast has a different one.',
    'The Bodie Island light is on for 5 seconds, off for 5, on for 5, then off for 22.5 seconds.',
    'In the daytime, sailors can tell lighthouses apart by their daymarks, the patterns painted on the outside.',
    'The Cape Hatteras lighthouse has two black and white stripes that spiral 1\u00bd times round the tower. They were painted on in 1873.',
    'When fog, snow or storms hide the light, fog signals such as bells, whistles and horns tell ships where they are.',
    'In the United States, every fog signal had its own pattern of sounds and silences, so sailors could tell where they were even in thick fog.',
    'Lighthouse keepers kept the light working on time, and polished the lens during each shift.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#162234', BEAM = 'rgba(255,240,170,';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function sky(c, x, y, w, h, night, fog) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    if (fog) { g.addColorStop(0, '#b8c2cc'); g.addColorStop(1, '#dde3e8'); }
    else if (night) { g.addColorStop(0, '#0e1630'); g.addColorStop(1, '#263a66'); }
    else { g.addColorStop(0, '#5aa6e0'); g.addColorStop(1, '#cfe8f8'); }
    c.fillStyle = g; c.fillRect(x, y, w, h);
    if (night && !fog) { c.fillStyle = '#ffffff'; for (var i = 0; i < 8; i++) circ(c, x + 6 + rnd(i, x + 3) * (w - 12), y + 6 + rnd(i, y + 5) * h * 0.4, 1); }
  }
  function sea(c, x, y, w, h, night) {
    c.fillStyle = night ? '#1a3a64' : '#3a8ad0'; c.fillRect(x, y, w, h);
    c.fillStyle = night ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.5)';
    for (var i = 0; i < 5; i++) c.fillRect(x + 8 + i * w / 5, y + 6 + (i % 2) * 8, w / 10, 2);
  }
  /* a lighthouse tower, its foot at (x, y), s its size (1 = 100 px tall); paint: 'plain', 'spiral', 'bands' or 'brick'; lit: 0 to 1 */
  function tower(c, x, y, s, paint, lit) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath(); c.moveTo(-14, 0); c.lineTo(-9, -80); c.lineTo(9, -80); c.lineTo(14, 0); c.closePath();
    c.fillStyle = paint === 'brick' ? '#b0563a' : '#f4f4f0'; c.fill();
    if (paint === 'spiral' || paint === 'bands') {
      c.save(); c.clip(); c.fillStyle = '#1e1e24';
      if (paint === 'bands') for (var b = 0; b < 4; b++) c.fillRect(-16, -16 - b * 20, 32, 10);
      else for (var k = 0; k < 3; k++) { c.save(); c.translate(0, -14 - k * 26); c.rotate(-0.5); c.fillRect(-30, -5, 60, 11); c.restore(); }
      c.restore();
    }
    c.fillStyle = '#2a2a34'; c.fillRect(-12, -84, 24, 4);
    c.fillStyle = lit ? 'rgba(255,230,120,' + (0.55 + 0.45 * lit).toFixed(3) + ')' : '#8ab0c8'; c.fillRect(-7, -98, 14, 14);
    nib(c, '#2a2a34', 1.5); c.strokeRect(-7, -98, 14, 14);
    c.fillStyle = '#c8402a'; poly(c, [-10, -98, 0, -108, 10, -98]);
    c.fillStyle = '#4a3a2a'; c.fillRect(-3, -12, 6, 12);
    c.restore();
  }
  /* a beam of light from (x, y) towards angle a */
  function beam(c, x, y, a, L, alpha) {
    var g = c.createLinearGradient(x, y, x + Math.cos(a) * L, y + Math.sin(a) * L);
    g.addColorStop(0, BEAM + (0.85 * alpha).toFixed(3) + ')'); g.addColorStop(1, BEAM + '0)');
    c.fillStyle = g; c.beginPath(); c.moveTo(x, y);
    c.lineTo(x + Math.cos(a - 0.16) * L, y + Math.sin(a - 0.16) * L); c.lineTo(x + Math.cos(a + 0.16) * L, y + Math.sin(a + 0.16) * L); c.closePath(); c.fill();
  }
  /* a Fresnel lens, like a glass beehive of rings, centre (x, y), height h */
  function lens(c, x, y, h, glow) {
    var w = h * 0.62;
    c.fillStyle = 'rgba(200,230,240,0.55)'; c.beginPath(); c.ellipse(x, y, w / 2, h / 2, 0, 0, TAU); c.fill();
    nib(c, '#7a6a3a', 2);
    for (var i = -3; i <= 3; i++) { var yy = y + i * h / 8, half = w / 2 * Math.sqrt(Math.max(0, 1 - Math.pow(i / 4, 2))); sline(c, x - half, yy, x + half, yy); }
    c.fillStyle = 'rgba(255,230,120,' + (0.6 + 0.4 * (glow || 0)).toFixed(3) + ')'; circ(c, x, y, h * 0.1);
    nib(c, '#8a7a3a', 3); c.beginPath(); c.ellipse(x, y, w / 2, h / 2, 0, 0, TAU); c.stroke();
  }
  /* sound waves going out from (x, y) towards angle a */
  function arcs(c, x, y, a, n, r0, col) {
    nib(c, col || '#2a3a5a', 3);
    for (var i = 0; i < n; i++) { c.beginPath(); c.arc(x, y, r0 + i * 12, a - 0.6, a + 0.6); c.stroke(); }
  }
  function ship(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#3a2a22'; poly(c, [-16, 0, 16, 0, 11, 7, -11, 7]);
    c.fillStyle = '#f0ece0'; poly(c, [-2, -2, -2, -20, 10, -4]); poly(c, [-4, -2, -4, -16, -13, -3]);
    c.restore();
  }
  function bellShape(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#b8862a'; c.beginPath(); c.moveTo(-6, -30); c.quadraticCurveTo(-8, -6, -26, 10); c.lineTo(26, 10); c.quadraticCurveTo(8, -6, 6, -30); c.closePath(); c.fill();
    c.fillStyle = '#e0b04a'; c.fillRect(-26, 8, 52, 5); c.fillStyle = '#8a6420'; c.fillRect(-4, -36, 8, 8); circ(c, 0, 16, 5);
    c.restore();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var night = ['night', 'bodie', 'turn', 'prisms', 'inside'].indexOf(id) >= 0, fog = id === 'hidden' || id === 'blasts';
    sky(c, 18, 54, 184, 248, night, fog);
    var i;
    if (id === 'prisms') {
      lens(c, 92, 170, 120, 1);
      c.fillStyle = BEAM + '0.5)'; poly(c, [124, 152, 202, 140, 202, 200, 124, 188]);
      nib(c, 'rgba(255,240,170,0.9)', 2); for (i = 0; i < 5; i++) { var ly = 140 + i * 15; sline(c, 30, 170 + (i - 2) * 30, 92, 170); sline(c, 124, ly + 12, 200, ly + 12); }
      tag(c, 'rings of prisms', 110, 276);
    } else if (id === 'inside') {
      lens(c, 110, 172, 190, 0.4);
      c.fillStyle = '#3a4a6a'; circ(c, 110, 160, 8); c.fillRect(103, 168, 14, 26); c.fillRect(104, 194, 5, 20); c.fillRect(111, 194, 5, 20);
      tag(c, 'room to stand inside', 110, 284);
    } else if (id === 'miles') {
      sea(c, 18, 230, 184, 72, false);
      c.fillStyle = '#6a7a5a'; poly(c, [18, 302, 18, 210, 60, 214, 76, 240, 76, 302]);
      tower(c, 44, 214, 0.9, 'plain', 1);
      beam(c, 44, 126, -0.12, 170, 0.9);
      ship(c, 182, 232, 0.5);
      nib(c, 'rgba(255,255,255,0.8)', 2); c.setLineDash([5, 6]); sline(c, 70, 258, 180, 258); c.setLineDash([]);
      tag(c, '18 miles away', 120, 284);
    } else if (id === 'night') {
      sea(c, 18, 232, 184, 70, true);
      tower(c, 70, 236, 1.1, 'plain', 1);
      beam(c, 70, 128, -0.3, 150, 1); beam(c, 70, 128, Math.PI + 0.3, 80, 0.6);
      ship(c, 172, 240, 0.6);
      tag(c, 'whose light is that?', 110, 278);
    } else if (id === 'bodie') {
      /* one round of the pattern as a strip: on, off, on, then the long dark */
      var x0 = 28, W0 = 164, total = 37.5, segs = [[5, 1], [5, 0], [5, 1], [22.5, 0]], xx = x0;
      segs.forEach(function (sg) { var ww = W0 * sg[0] / total; c.fillStyle = sg[1] ? GOLD : '#1a2440'; c.fillRect(xx, 150, ww - 2, 40); xx += ww; });
      nib(c, 'rgba(255,255,255,0.6)', 2); c.strokeRect(x0 - 2, 148, W0 + 2, 44);
      tower(c, 50, 132, 0.6, 'plain', 1); beam(c, 50, 73, -0.1, 120, 0.9);
      tag(c, '5, 5, 5, then 22.5 seconds', 110, 232);
    } else if (id === 'turn') {
      /* a beacon on a pole, turning, its two beams sweeping round */
      c.fillStyle = '#2a2a34'; c.fillRect(106, 170, 8, 100);
      beam(c, 110, 160, -0.5, 100, 1); beam(c, 110, 160, Math.PI - 0.5, 100, 1);
      c.fillStyle = '#f4f4f0'; c.fillRect(96, 150, 28, 20); c.fillStyle = GOLD; circ(c, 96, 160, 6); circ(c, 124, 160, 6);
      nib(c, 'rgba(255,255,255,0.8)', 2.5); c.beginPath(); c.arc(110, 160, 44, 0.3, 1.6); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.8)'; poly(c, [110 + Math.cos(1.6) * 44 - 6, 160 + Math.sin(1.6) * 44 - 2, 110 + Math.cos(1.6) * 44 + 5, 160 + Math.sin(1.6) * 44 - 6, 110 + Math.cos(1.6) * 44 + 2, 160 + Math.sin(1.6) * 44 + 6]);
      tag(c, 'round every 15 seconds', 110, 284);
    } else if (id === 'day') {
      sea(c, 18, 232, 184, 70, false);
      c.fillStyle = '#e8d08a'; poly(c, [18, 302, 18, 236, 140, 230, 202, 240, 202, 302]);
      tower(c, 70, 240, 1.2, 'bands', 0);
      ship(c, 170, 246, 0.6);
      tag(c, 'which tower is that?', 110, 280);
    } else if (id === 'spiral') {
      c.fillStyle = '#e8d08a'; c.fillRect(18, 264, 184, 38);
      tower(c, 110, 270, 1.9, 'spiral', 0);
      tag(c, 'two stripes, 1\u00bd turns', 110, 288);
    } else if (id === 'bands') {
      c.fillStyle = '#6aac4a'; c.fillRect(18, 264, 184, 38);
      tower(c, 110, 270, 1.9, 'bands', 0);
      tag(c, 'broad bands', 110, 288);
    } else if (id === 'hidden') {
      sea(c, 18, 236, 184, 66, false);
      c.globalAlpha = 0.35; tower(c, 60, 240, 1.1, 'plain', 0.4); c.globalAlpha = 1;
      c.fillStyle = 'rgba(230,234,238,0.7)'; for (i = 0; i < 6; i++) { c.beginPath(); c.ellipse(30 + i * 34, 150 + (i % 2) * 30, 44, 22, 0, 0, TAU); c.fill(); }
      arcs(c, 70, 200, 0, 4, 20);
      ship(c, 172, 244, 0.6);
      tag(c, 'when the light is hidden', 110, 280);
    } else if (id === 'bell') {
      c.fillStyle = '#6a4a2a'; c.fillRect(40, 80, 140, 10); c.fillRect(46, 80, 8, 180); c.fillRect(166, 80, 8, 180);
      bellShape(c, 110, 140, 2);
      c.fillStyle = '#5a5a62'; c.fillRect(150, 150, 34, 10); circ(c, 152, 155, 8);
      arcs(c, 110, 140, 0, 3, 70, '#2a3a5a');
      tag(c, 'a 1,000-pound bell', 110, 282);
    } else if (id === 'blasts') {
      /* a horn, and a minute as a strip: a short blast, then a long silence */
      c.fillStyle = '#5a5a62'; poly(c, [40, 140, 80, 124, 80, 164]); c.fillRect(30, 136, 12, 8);
      arcs(c, 80, 144, 0, 3, 14);
      c.fillStyle = GOLD; c.fillRect(28, 200, 164 * 8 / 60, 30); c.fillStyle = '#3a4a6a'; c.fillRect(28 + 164 * 8 / 60 + 2, 200, 164 * 52 / 60 - 2, 30);
      tag(c, '8 seconds on, 52 off', 110, 260);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#162234';
  var IX = { lns: 238, fls: 284, day: 330, fog: 376 }, IY = 86;
  var WX = { lns: 222, fls: 310, day: 222, fog: 310 }, WY = { lns: 140, fls: 140, day: 206, fog: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    if (k === 'lns') {
      sky(c, x, y, WW, WH, true);
      var g = lit ? 0.5 + 0.5 * Math.sin(t * 3) : 0.3;
      if (lit) { c.fillStyle = BEAM + (0.3 + 0.3 * g).toFixed(3) + ')'; poly(c, [x + 42, y + 31, x + WW, y + 18, x + WW, y + 44]); }
      lens(c, x + 36, y + 31, 50, g);
    } else if (k === 'fls') {
      sky(c, x, y, WW, WH, true); sea(c, x, y + 48, WW, 14, true);
      var on = lit ? ((t % 3) < 1 || ((t % 3) > 1.6 && (t % 3) < 2.0)) : false;
      tower(c, x + 26, y + 52, 0.42, 'plain', on ? 1 : 0);
      if (on) beam(c, x + 26, y + 13, -0.15, 56, 1);
    } else if (k === 'day') {
      sky(c, x, y, WW, WH, false); sea(c, x, y + 48, WW, 14, false);
      tower(c, x + 30, y + 54, 0.44, 'spiral', 0);
      if (lit) ship(c, x + 52 + Math.sin(t) * 8, y + 52, 0.4);
    } else {
      sky(c, x, y, WW, WH, false, true); sea(c, x, y + 48, WW, 14, false);
      c.globalAlpha = (c.globalAlpha || 1) * 0.5; tower(c, x + 22, y + 52, 0.42, 'plain', 0); c.globalAlpha = lit ? 1 : 0.6;
      var n = lit ? 1 + Math.floor((t * 2) % 3) : 2;
      arcs(c, x + 30, y + 26, 0, n, 10);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-lighthouses', BG, 0.6, function (e2) {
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
    c.globalAlpha = g;
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f6f4ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { lns: 'one strong beam', fls: 'which one, by night', day: 'which one, by day', fog: 'a sound in the fog' };

  /* the key at the side: a lens, a flash, a striped tower, sound waves */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'day' ? '#6ab0e4' : k === 'fog' ? '#b8c2cc' : '#1a2850'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'lns') lens(c, x, y, 22, 0.6);
    else if (k === 'fls') { c.fillStyle = GOLD; c.beginPath(); for (var i = 0; i < 16; i++) { var a = i * Math.PI / 8, r = i % 2 ? 4 : 10; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); c.fill(); }
    else if (k === 'day') tower(c, x, y + 13, 0.25, 'spiral', 0);
    else arcs(c, x - 9, y, 0, 3, 5, '#2a3a5a');
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Lighthouses = GG.dr.kit('lighthouses', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'lighthouses', pre: 'kx', per: PER_DAY, order: order, qs: QS, facts: GG.LIGHTHOUSES_FACTS, next: 'nextCard',
    intro: 'Here are four ways a lighthouse helps sailors, with light and with sound.',
    q: 'Which one is it?',
    run: 'Off to find out\u2026', more: 'And a question about lighthouses:',
    at: 'the lighthouse board'
  });
  GG.tableBase(SET, { label: ['LIGHTHOUSES', 'lighthouse board'], prompt: ['Tap to look at the lighthouses', 'Tap to look at today\u2019s lighthouse cards'], spot: [274, -1180, 300, 14, true, 2], key: 'lighthouses', pre: 'kx', hint: 'Near here there is a lighthouse board. Is each card about a Fresnel lens, a flash pattern, a daymark or a fog signal?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a lighthouse and its beam on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1a2850'; c.fillRect(-18, -46, 36, 30);
      tower(c, -6, -17, 0.27, 'spiral', 1); beam(c, -6, -44, -0.1, 24, 1);
    }], draw: ['kx-stage', GG.dr.scene(SET, 'screen-lighthouses', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
