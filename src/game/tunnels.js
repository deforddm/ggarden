/* Guin's Garden - v1.421: Channel, Gotthard, Seikan or Thames Tunnel?

   A famous tunnels board, four tunnels that each did something no tunnel
   had done before: on the left of the card, a picture of something about
   one of them: the Channel Tunnel (the workers from England and France
   who broke through and met under the sea in 1990; the shuttle trains
   that carry cars and coaches through it; the longest part under water of
   any tunnel, 37.9 km), the Gotthard Base Tunnel (the longest railway
   tunnel in the world, 57.09 km; 2,450 metres of rock above it, the
   deepest railway tunnel; the first flat route through the Alps), the
   Seikan Tunnel (under the sea between Honshu and Hokkaido, two islands
   of Japan; its track 240 metres below sea level; bullet trains through
   it since 2016) or the Thames Tunnel (the first tunnel known to be built
   under a river that ships sail on; Marc Brunel and his son Isambard
   Kingdom Brunel; used first by people on foot, and now by trains); on
   the right, four little windows, where the card's one lights up in gold
   and comes to life: a train crosses under the sea from England to France
   while a ship sails over it, a red train runs straight through under the
   Alps, a bullet train dips down under the strait between two islands and
   up again, and people walk through under the Thames, then a train. Each
   day three cards come up, one at a time, out of twelve, and she says
   which tunnel it is about. The towers and bridges boards have famous
   towers and kinds of bridge, but none is about tunnels.
   Checked (December 2026):
   - Wikipedia, Channel Tunnel: a 50.46 km railway tunnel beneath the
     English Channel, joining Folkestone in the United Kingdom with
     Coquelles in northern France; it has the longest underwater section of
     any tunnel in the world, 37.9 km; opened in 1994, it is the only fixed
     link between Great Britain and the European mainland; it reaches 75 m
     below sea level; three bores, two 7.6 m rail tunnels with a service
     tunnel between them; LeShuttle trains carry cars and coaches, with
     their passengers; on 1 December 1990 Englishman Graham Fagg and
     Frenchman Philippe Cozette broke through the service tunnel; trains
     are limited to 160 km/h in it, for safety.
   - Wikipedia, Gotthard Base Tunnel: 57.09 km long, the longest railway
     tunnel in the world, in Switzerland, through the Alps; the deepest
     railway tunnel in the world, with a rock layer of 2,450 m above it;
     officially opened on 1 June 2016; the first flat route through the
     Alps or any other major mountain range; two single-track tubes;
     passenger trains go at up to 200 km/h; without ventilation, the
     temperature inside the mountain reaches 46 degrees C; a train service
     between Zurich and Milan is planned to take 2:45 hours, down from 3:50.
   - Wikipedia, Seikan Tunnel: a 53.85 km railway tunnel, 23.3 km of it
     beneath the seabed, under the Tsugaru Strait between Aomori Prefecture
     on Honshu and Hokkaido; its track lies about 100 m below the seabed
     and 240 m below sea level, the deepest railway tunnel below sea level;
     opened on 13 March 1988; the longest tunnel from 1988 to 2016;
     Shinkansen services to Hakodate began in March 2016; two old undersea
     stations, Tappi-Kaitei and Yoshioka-Kaitei, are kept as emergency
     escape points; the ferry between the two islands stopped after it
     opened, and most people still travel between them by air.
   - Wikipedia, Thames Tunnel: built between 1825 and 1843 by Marc Brunel
     and his son Isambard Kingdom Brunel, and opened on 25 March 1843; the
     first tunnel known to have been built successfully under a navigable
     river; dug with a shield of twelve great frames, each over 7 tons; 400
     m long, 23 m below the river surface at high tide; built for
     horse-drawn carriages but mainly used by people on foot; in 1869 it
     became a railway tunnel for the East London line, since 2010 part of
     the London Overground; William Allen Drew, an American traveller,
     called it the eighth wonder of the world; while it was being dug,
     sightseers paid a shilling to see the shield, 600 to 800 a day.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.tunnels = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,40,48,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10485;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'cha', name: 'Channel Tunnel', short: 'Channel', secret: 'England to France' },
    { id: 'got', name: 'Gotthard Base Tunnel', short: 'Gotthard', secret: 'Through the Alps' },
    { id: 'sei', name: 'Seikan Tunnel', short: 'Seikan', secret: 'Between two islands' },
    { id: 'tha', name: 'Thames Tunnel', short: 'Thames', secret: 'Under a London river' }
  ];
  var CARDS = [
    { id: 'handshake', k: 'cha', name: 'Hands under the sea', ask: 'On 1 December 1990, a worker digging from England and one digging from France broke through and met under the sea.',
      says: 'Channel Tunnel! They were Graham Fagg and Philippe Cozette.' },
    { id: 'shuttlecars', k: 'cha', name: 'Cars on a train', ask: 'Shuttle trains carry cars and coaches through it, with their passengers.',
      says: 'Channel Tunnel! These trains are called LeShuttle.' },
    { id: 'underwater', k: 'cha', name: '37.9 km under water', ask: 'Of every tunnel in the world, it has the longest part under water: 37.9 km.',
      says: 'Channel Tunnel! In all, it is 50.46 km long.' },
    { id: 'longest', k: 'got', name: 'Longest rail tunnel', ask: 'It is the longest railway tunnel in the world: 57.09 km.',
      says: 'Gotthard Base Tunnel! It goes under the mountains of Switzerland.' },
    { id: 'rockabove', k: 'got', name: '2,450 m of rock', ask: 'Up to 2,450 metres of mountain rock sit above it. No railway tunnel goes deeper under the ground.',
      says: 'Gotthard Base Tunnel! It opened on 1 June 2016.' },
    { id: 'flatway', k: 'got', name: 'A flat way through', ask: 'It was the first flat route right through the Alps, so trains do not have to climb the mountains.',
      says: 'Gotthard Base Tunnel! It has two tubes, each with one track.' },
    { id: 'twoislands', k: 'sei', name: 'Two islands joined', ask: 'It runs under the sea between Honshu and Hokkaido, two islands of Japan.',
      says: 'Seikan Tunnel! It goes under the Tsugaru Strait.' },
    { id: 'belowsea', k: 'sei', name: '240 m below the sea', ask: 'Its track lies 240 metres below sea level, deeper below the sea than any other railway tunnel.',
      says: 'Seikan Tunnel! It opened on 13 March 1988.' },
    { id: 'bullettrains', k: 'sei', name: 'Bullet trains below', ask: 'Since 2016, Shinkansen bullet trains have run through it on their way to Hakodate.',
      says: 'Seikan Tunnel! It is 53.85 km long.' },
    { id: 'firstriver', k: 'tha', name: 'First under a river', ask: 'It was the first tunnel known to be built under a river that ships sail on.',
      says: 'Thames Tunnel! It opened on 25 March 1843.' },
    { id: 'fatherson', k: 'tha', name: 'Father and son', ask: 'Marc Brunel built it, with help from his son, Isambard Kingdom Brunel.',
      says: 'Thames Tunnel! It took from 1825 to 1843 to build.' },
    { id: 'onfoot', k: 'tha', name: 'On foot, then trains', ask: 'At first it was used mostly by people walking through. Now trains run through it.',
      says: 'Thames Tunnel! Its trains are part of the London Overground.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'openedq', q: 'In which year did the Channel Tunnel open?',
      opts: ['1994', '1894', '2014'], right: 0,
      why: 'The Channel Tunnel opened in 1994.' },
    { id: 'boresq', q: 'How many tunnels side by side make up the Channel Tunnel?',
      opts: ['Three', 'One', 'Six'], right: 0,
      why: 'Two rail tunnels, each 7.6 metres across, with a service tunnel between them.' },
    { id: 'warmq', q: 'Without fans to blow air through, how warm would it get deep inside the Gotthard Base Tunnel?',
      opts: ['46 \u00b0C', '15 \u00b0C', '0 \u00b0C'], right: 0,
      why: 'Deep inside the mountain the rock is hot. Without fans, it would reach 46 \u00b0C.' },
    { id: 'speedq', q: 'How fast can passenger trains go through the Gotthard Base Tunnel?',
      opts: ['200 km/h', '20 km/h', '2,000 km/h'], right: 0,
      why: 'Passenger trains go through it at up to 200 km/h.' },
    { id: 'straitq', q: 'Which strait does the Seikan Tunnel go under?',
      opts: ['The Tsugaru Strait', 'The Strait of Dover', 'The Bering Strait'], right: 0,
      why: 'It goes under the Tsugaru Strait, between Honshu and Hokkaido.' },
    { id: 'ferryq', q: 'What did the Seikan Tunnel take the place of, for travellers?',
      opts: ['A ferry between the islands', 'A bridge', 'A road'], right: 0,
      why: 'The ferry between Honshu and Hokkaido stopped after the tunnel opened. Most people still fly between the islands.' },
    { id: 'wonderq', q: 'What did a traveller from America call the Thames Tunnel?',
      opts: ['The eighth wonder of the world', 'The longest hole', 'The deepest well'], right: 0,
      why: 'William Allen Drew called it the eighth wonder of the world.' },
    { id: 'shillingq', q: 'While the Thames Tunnel was being dug, how much did sightseers pay to see the digging?',
      opts: ['A shilling', 'A gold bar', 'Nothing'], right: 0,
      why: 'Sightseers paid a shilling to see it, and 600 to 800 came every day.' }
  ];
  GG.TUNNELS_FACTS = [
    'The Channel Tunnel joins Folkestone, in England, to Coquelles, in France.',
    'At its lowest, the Channel Tunnel is 75 metres below sea level.',
    'In the Channel Tunnel, trains go no faster than 160 km/h, to keep everyone safe.',
    'The Channel Tunnel is the only fixed link between Great Britain and the mainland of Europe.',
    'A train between Zurich and Milan through the Gotthard Base Tunnel is planned to take 2 hours 45 minutes, down from 3 hours 50.',
    'The Seikan Tunnel was the longest tunnel in the world from 1988 until 2016, when the Gotthard Base Tunnel opened.',
    'The Seikan Tunnel is 53.85 km long, and 23.3 km of it is under the seabed.',
    'The Seikan Tunnel\u2019s track lies about 100 metres below the seabed.',
    'The Seikan Tunnel has two old stations under the sea, kept now as ways out in an emergency.',
    'The Thames Tunnel is 400 metres long, and 23 metres below the river at high tide.',
    'The Thames Tunnel was dug from inside a great machine of twelve frames, called a shield.',
    'In 1869 the Thames Tunnel became a railway tunnel, for the East London line.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#a8d4f0', SKY1 = '#e2f2fa', SEA0 = '#5aa8d8', SEA1 = '#2e6ea8', ROCK = '#a08a6c', ROCKD = '#86705a',
    BED = '#c8ac78', SNOW = '#f6f8fa', HILL = '#7ab85a', HILLD = '#5a9a44', BRICK = '#b8704a', BRICKD = '#8a5034',
    SKIN = '#e8b894', BORE = '#d8d0c0', BORED = '#5a5048', RAIL = '#4a4440';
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
  /* rock seen in a cut through the ground, with darker flecks, s big */
  function rock(c, x, y, w, h, s) {
    s = s || 1; c.fillStyle = ROCK; c.fillRect(x, y, w, h);
    c.fillStyle = ROCKD;
    var n = Math.floor(w * h / (240 * s * s));
    for (var i = 0; i < n; i++) { var u = (i * 37 % 97) / 97, v = (i * 61 % 89) / 89; ell(c, x + u * w, y + v * h, 2.4 * s, 1.4 * s); }
  }
  /* a row of mountains along y (their feet), from x0 to x1, peaks as [x, height] */
  function mountains(c, y, peaks, col, snow) {
    peaks.forEach(function (P) {
      var px = P[0], h = P[1], w = P[2] || h * 0.9;
      c.fillStyle = col || '#8a8aa0'; poly(c, [[px - w, y], [px, y - h], [px + w, y]]); c.fill();
      if (snow !== false) { c.fillStyle = SNOW; poly(c, [[px - w * 0.3, y - h * 0.7], [px, y - h], [px + w * 0.3, y - h * 0.7], [px + w * 0.12, y - h * 0.64], [px - w * 0.08, y - h * 0.72]]); c.fill(); }
    });
  }
  /* a train seen from the side, its front at (x, y) (y at the rails), n cars
     long, s big, going dir (1 to the right); a bullet train has a long nose */
  function train(c, x, y, n, s, col, band, dir, bullet) {
    dir = dir || 1; var L = 40 * s, H = 14 * s, i, k;
    for (i = 0; i < n; i++) {
      var front = x - dir * i * (L + 2 * s), back = front - dir * L, lx = Math.min(front, back);
      c.fillStyle = col;
      if (i === 0 && bullet) {
        var nb = front - dir * 16 * s;
        c.fillRect(Math.min(nb, back), y - H - 2 * s, Math.abs(nb - back), H);
        c.beginPath(); c.moveTo(nb, y - H - 2 * s); c.quadraticCurveTo(front - dir * 2 * s, y - H * 0.75 - 2 * s, front, y - 3 * s); c.lineTo(nb, y - 2 * s); c.closePath(); c.fill();
      } else if (i === 0) {
        GG.roundRect(c, lx, y - H - 2 * s, L, H, 2.5 * s); c.fill();
      } else { c.fillRect(lx, y - H - 2 * s, L, H); }
      if (band) { c.fillStyle = band; c.fillRect(lx + (i === 0 && bullet && dir > 0 ? 0 : 0), y - 6 * s, i === 0 && bullet ? L - 12 * s : L, 1.8 * s); if (i === 0 && bullet && dir < 0) c.fillRect(lx + 12 * s, y - 6 * s, L - 12 * s, 1.8 * s); }
      c.fillStyle = 'rgba(40,60,90,0.75)';
      for (k = 0; k < 5; k++) { var wx = lx + 4 * s + k * 6.6 * s; if (i === 0 && ((dir > 0 && wx > lx + L - (bullet ? 20 : 8) * s) || (dir < 0 && wx < lx + (bullet ? 16 : 6) * s))) continue; c.fillRect(wx, y - H + 1 * s, 4.4 * s, 4 * s); }
      /* the one windscreen at the front */
      if (i === 0) { c.fillStyle = 'rgba(30,45,70,0.85)'; if (bullet) { var wsx = front - dir * 13 * s; poly(c, [[wsx, y - H - 1.2 * s], [wsx + dir * 6 * s, y - H + 1.4 * s], [wsx, y - H + 3.6 * s]]); c.fill(); } else c.fillRect(dir > 0 ? front - 4 * s : front + 1 * s, y - H, 3 * s, 5 * s); }
      c.fillStyle = '#2a2a30'; circ(c, lx + 7 * s, y - 1.2 * s, 1.6 * s); circ(c, lx + L - 7 * s, y - 1.2 * s, 1.6 * s);
    }
  }
  /* a simple person, standing or walking, their feet at (x, y), s big */
  function person(c, x, y, s, coat, hair, step) {
    var a = (step || 0) * 3 * s;
    c.fillStyle = '#3a3a4a'; c.fillRect(x - 4 * s + a, y - 14 * s, 3 * s, 14 * s); c.fillRect(x + 1 * s - a, y - 14 * s, 3 * s, 14 * s);
    c.fillStyle = coat; GG.roundRect(c, x - 6 * s, y - 32 * s, 12 * s, 20 * s, 3 * s); c.fill();
    c.fillStyle = SKIN; circ(c, x, y - 38 * s, 6 * s);
    c.fillStyle = hair; c.beginPath(); c.arc(x, y - 39 * s, 6.4 * s, Math.PI * 1.05, Math.PI * 1.95); c.fill();
    c.fillStyle = '#2e2a30'; circ(c, x - 2 * s, y - 38 * s, 0.8 * s); circ(c, x + 2 * s, y - 38 * s, 0.8 * s);
  }
  function hardHat(c, x, y, s, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y - 40 * s, 7 * s, Math.PI, TAU); c.fill(); c.fillRect(x - 8.5 * s, y - 40.6 * s, 17 * s, 2 * s); }
  function topHat(c, x, y, s) { c.fillStyle = '#26262e'; c.fillRect(x - 5 * s, y - 56 * s, 10 * s, 13 * s); c.fillRect(x - 8 * s, y - 44 * s, 16 * s, 2.4 * s); }
  /* a sailing boat on the water, its keel at (x, y), s big */
  function sailboat(c, x, y, s, dir) {
    dir = dir || 1;
    c.fillStyle = '#8a5a3a'; poly(c, [[x - 16 * s, y - 6 * s], [x + 16 * s, y - 6 * s], [x + 11 * s, y], [x - 11 * s, y]]); c.fill();
    c.fillStyle = '#6a4a2e'; c.fillRect(x - 1 * s, y - 34 * s, 2 * s, 28 * s);
    c.fillStyle = '#fbf8ee'; poly(c, [[x + dir * 1.5 * s, y - 33 * s], [x + dir * 1.5 * s, y - 9 * s], [x + dir * 14 * s, y - 9 * s]]); c.fill();
    poly(c, [[x - dir * 1.5 * s, y - 30 * s], [x - dir * 1.5 * s, y - 10 * s], [x - dir * 10 * s, y - 10 * s]]); c.fill();
  }
  /* a little car seen from the side, its wheels at (x, y), s big */
  function car(c, x, y, s, col) {
    c.fillStyle = col; GG.roundRect(c, x - 12 * s, y - 9 * s, 24 * s, 6.5 * s, 2 * s); c.fill();
    GG.roundRect(c, x - 7 * s, y - 14 * s, 13 * s, 6 * s, 2.4 * s); c.fill();
    c.fillStyle = 'rgba(200,230,250,0.9)'; c.fillRect(x - 5.5 * s, y - 12.6 * s, 4.6 * s, 3.6 * s); c.fillRect(x + 0.4 * s, y - 12.6 * s, 4.4 * s, 3.6 * s);
    c.fillStyle = '#2a2a30'; circ(c, x - 7 * s, y - 2.4 * s, 2.6 * s); circ(c, x + 7 * s, y - 2.4 * s, 2.6 * s);
  }
  /* bricks over a rectangle */
  function bricks(c, x, y, w, h, s) {
    s = s || 1; c.fillStyle = BRICK; c.fillRect(x, y, w, h);
    nib(c, BRICKD, Math.max(0.8, s)); var bh = 8 * s, bw = 18 * s, r, k;
    for (r = 0; r * bh < h; r++) { sline(c, x, y + r * bh, x + w, y + r * bh); for (k = (r % 2) * bw / 2; k < w; k += bw) sline(c, x + k, y + r * bh, x + k, y + Math.min(h, (r + 1) * bh)); }
  }
  /* a tunnel seen in a cut through the ground, from (x0, y) to (x1, y), its
     floor at y, h high, lit inside, with its rails */
  function bore(c, x0, x1, y, h) {
    c.fillStyle = BORED; GG.roundRect(c, x0 - 1.5, y - h - 1.5, x1 - x0 + 3, h + 3, Math.min(h / 2, 6)); c.fill();
    c.fillStyle = BORE; GG.roundRect(c, x0, y - h, x1 - x0, h, Math.min(h / 2, 5)); c.fill();
    c.fillStyle = RAIL; c.fillRect(x0, y - 1.6, x1 - x0, 1.6);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'handshake') {
      sky(c, 18, 54, 184, 28); sea(c, 18, 82, 184, 30);
      rock(c, 18, 112, 184, 190);
      words(c, 'England', 58, 68, 15, INK); words(c, 'France', 164, 68, 15, INK);
      bore(c, 22, 198, 236, 78);
      /* what is left of the last rock between the two sides */
      c.fillStyle = ROCK; poly(c, [[102, 158], [118, 158], [116, 172], [120, 182], [104, 180], [100, 168]]); c.fill();
      poly(c, [[100, 236], [104, 214], [114, 210], [120, 220], [118, 236]]); c.fill();
      person(c, 80, 234, 1.5, '#e86a2a', '#5a4030');
      hardHat(c, 80, 234, 1.5, '#f6c83a');
      person(c, 140, 234, 1.5, '#2a7ad8', '#3a2a20');
      hardHat(c, 140, 234, 1.5, '#ffffff');
      /* their arms, reaching out to shake hands through the gap */
      nib(c, '#e86a2a', 4.4); sline(c, 88, 192, 108, 194); nib(c, '#2a7ad8', 4.4); sline(c, 132, 192, 112, 194);
      c.fillStyle = SKIN; circ(c, 110, 194, 4);
      box(c, '1990', 110, 134, 70);
      tag(c, 'hands under the sea', 110, 282);
    } else if (id === 'shuttlecars') {
      rock(c, 18, 54, 184, 248);
      bore(c, 18, 202, 250, 156);
      /* a tall shuttle wagon, open at the side, with cars inside */
      c.fillStyle = '#eef0f2'; c.fillRect(22, 118, 176, 122); c.fillStyle = '#c8ccd4'; c.fillRect(22, 118, 176, 6); c.fillRect(22, 176, 176, 4);
      c.fillStyle = '#3a4a6a'; c.fillRect(30, 128, 160, 44); c.fillRect(30, 184, 160, 48);
      car(c, 66, 170, 1.4, '#e8484a'); car(c, 148, 170, 1.4, '#3aa84a');
      car(c, 66, 230, 1.4, '#f0c03a'); car(c, 148, 230, 1.4, '#6a8ae8');
      c.fillStyle = '#2a2a30'; circ(c, 46, 244, 6); circ(c, 70, 244, 6); circ(c, 150, 244, 6); circ(c, 174, 244, 6);
      tag(c, 'cars on a train', 110, 282);
    } else if (id === 'underwater') {
      sky(c, 18, 54, 184, 40); sea(c, 18, 94, 184, 66);
      rock(c, 18, 160, 184, 142);
      c.fillStyle = BED; c.fillRect(18, 158, 184, 5);
      /* the white cliffs of England, and the shore of France */
      c.fillStyle = '#f2efe4'; poly(c, [[18, 84], [46, 84], [52, 166], [18, 166]]); c.fill(); c.fillStyle = HILL; c.fillRect(18, 80, 28, 5);
      c.fillStyle = '#c8b890'; poly(c, [[174, 92], [202, 92], [202, 166], [168, 166]]); c.fill(); c.fillStyle = HILL; c.fillRect(174, 88, 28, 5);
      bore(c, 26, 194, 206, 16);
      /* the part under the sea, marked off */
      nib(c, '#ffffff', 2); sline(c, 52, 180, 168, 180); sline(c, 52, 174, 52, 186); sline(c, 168, 174, 168, 186);
      box(c, '37.9 km', 110, 236, 92);
      tag(c, '37.9 km under water', 110, 282);
    } else if (id === 'longest') {
      sky(c, 18, 54, 184, 150);
      mountains(c, 196, [[46, 96, 48], [104, 124, 58], [166, 104, 52]], '#8a8aa8');
      rock(c, 18, 196, 184, 106);
      bore(c, 18, 202, 252, 14);
      c.fillStyle = '#2a2a30'; c.fillRect(18, 236, 4, 16); c.fillRect(198, 236, 4, 16);
      box(c, '57.09 km', 110, 216, 100);
      tag(c, 'the longest rail tunnel', 110, 282);
    } else if (id === 'rockabove') {
      sky(c, 18, 54, 184, 200);
      mountains(c, 254, [[98, 186, 96]], '#8a8aa8');
      rock(c, 18, 254, 184, 48);
      bore(c, 18, 202, 266, 10);
      /* how much mountain there is above the tunnel */
      nib(c, INK, 2.2); sline(c, 178, 70, 178, 256); sline(c, 170, 70, 186, 70); sline(c, 170, 256, 186, 256);
      nib(c, 'rgba(46,52,64,0.4)', 1.4); c.setLineDash([4, 4]); sline(c, 98, 70, 170, 70); c.setLineDash([]);
      box(c, '2,450 m', 106, 190, 92);
      tag(c, '2,450 m of rock', 110, 282);
    } else if (id === 'flatway') {
      sky(c, 18, 54, 184, 170);
      mountains(c, 226, [[70, 150, 70], [160, 120, 60]], '#8a8aa8');
      rock(c, 18, 226, 184, 76);
      /* the old way, climbing up and over, and the new flat way through */
      nib(c, 'rgba(255,255,255,0.85)', 2.4); c.setLineDash([5, 5]);
      c.beginPath(); c.moveTo(18, 222); c.lineTo(40, 190); c.lineTo(30, 170); c.lineTo(58, 140); c.lineTo(50, 118); c.lineTo(78, 102); c.stroke(); c.setLineDash([]);
      bore(c, 18, 202, 252, 16);
      train(c, 150, 251, 3, 1, '#d8282a', '#ffffff', 1);
      tag(c, 'a flat way through', 110, 282);
    } else if (id === 'twoislands') {
      sea(c, 18, 54, 184, 248);
      /* Hokkaido at the top, Honshu at the bottom, and the strait between */
      c.fillStyle = HILL; poly(c, [[96, 54], [202, 54], [202, 132], [168, 140], [140, 122], [116, 128], [100, 104]]); c.fill();
      poly(c, [[18, 196], [66, 178], [104, 186], [118, 206], [112, 240], [72, 270], [18, 270]]); c.fill();
      c.fillStyle = HILLD; ell(c, 170, 86, 16, 9); ell(c, 54, 226, 14, 8);
      nib(c, '#ffffff', 3); c.setLineDash([6, 5]); c.beginPath(); c.moveTo(92, 196); c.quadraticCurveTo(110, 160, 126, 124); c.stroke(); c.setLineDash([]);
      box(c, 'Hokkaido', 150, 102, 96); box(c, 'Honshu', 64, 216, 80);
      tag(c, 'two islands joined', 110, 282);
    } else if (id === 'belowsea') {
      sky(c, 18, 54, 184, 26); sea(c, 18, 80, 184, 90);
      rock(c, 18, 170, 184, 132);
      c.fillStyle = BED; c.fillRect(18, 168, 184, 5);
      c.fillStyle = HILL; poly(c, [[18, 70], [44, 70], [56, 176], [18, 176]]); c.fill();
      poly(c, [[176, 74], [202, 74], [202, 176], [166, 176]]); c.fill();
      /* the tunnel dips down deep under the strait */
      nib(c, BORED, 13); c.beginPath(); c.moveTo(30, 150); c.quadraticCurveTo(92, 282, 190, 150); c.stroke();
      nib(c, BORE, 9); c.beginPath(); c.moveTo(30, 150); c.quadraticCurveTo(92, 282, 190, 150); c.stroke();
      nib(c, INK, 2.2); sline(c, 186, 80, 186, 216); sline(c, 180, 80, 192, 80); sline(c, 180, 216, 192, 216);
      box(c, '240 m', 132, 196, 72);
      tag(c, '240 m below the sea', 110, 282);
    } else if (id === 'bullettrains') {
      sky(c, 18, 54, 184, 150);
      c.fillStyle = HILL; c.beginPath(); c.moveTo(18, 118); c.quadraticCurveTo(70, 92, 122, 128); c.quadraticCurveTo(158, 166, 178, 240); c.lineTo(18, 240); c.closePath(); c.fill();
      c.fillStyle = HILLD; c.fillRect(18, 238, 184, 64);
      /* the tunnel's mouth in the hill, and a bullet train coming out */
      c.fillStyle = '#9a9488'; GG.roundRect(c, 22, 168, 66, 74, 30); c.fill();
      c.fillStyle = '#2a2830'; GG.roundRect(c, 30, 178, 50, 64, 24); c.fill();
      c.fillStyle = '#6a6460'; c.fillRect(18, 240, 184, 6);
      train(c, 198, 240, 3, 1.6, '#f6f8fa', '#3aa86a', 1, true);
      tag(c, 'bullet trains below', 110, 282);
    } else if (id === 'firstriver') {
      sky(c, 18, 54, 184, 70);
      bricks(c, 18, 124, 30, 50, 0.8); bricks(c, 172, 124, 30, 50, 0.8);
      sea(c, 48, 124, 124, 46);
      sailboat(c, 112, 150, 1.5, 1);
      c.fillStyle = '#8a7050'; c.fillRect(18, 170, 184, 132);
      rock(c, 18, 176, 184, 126, 0.8);
      c.fillStyle = BED; c.fillRect(48, 168, 124, 6);
      bore(c, 22, 198, 246, 34);
      person(c, 70, 244, 0.7, '#6a5ab8', '#4a3a2a', 0.6); person(c, 140, 244, 0.7, '#c85a5a', '#3a2a20', -0.6);
      tag(c, 'first under a river', 110, 282);
    } else if (id === 'fatherson') {
      bricks(c, 18, 54, 184, 248, 1);
      /* the tunnel's arched mouth behind them */
      c.fillStyle = '#3a3438'; c.beginPath(); c.moveTo(56, 262); c.lineTo(56, 150); c.arc(110, 150, 54, Math.PI, TAU); c.lineTo(164, 262); c.closePath(); c.fill();
      c.fillStyle = '#5a5250'; c.fillRect(18, 258, 184, 44);
      person(c, 82, 262, 2.2, '#2e2e3a', '#6a5040'); topHat(c, 82, 262, 2.2);
      person(c, 144, 262, 1.7, '#3a3a5a', '#3a2a20'); topHat(c, 144, 262, 1.7);
      tag(c, 'father and son', 110, 282);
    } else if (id === 'onfoot') {
      bricks(c, 18, 54, 184, 248, 0.9);
      /* looking along inside the tunnel: arch after arch, smaller and smaller */
      for (i = 0; i < 5; i++) {
        var r = 78 - i * 15, top = 146 + i * 6;
        c.fillStyle = i % 2 ? '#e0d4c0' : '#d0c4ae';
        c.beginPath(); c.moveTo(110 - r, 268); c.lineTo(110 - r, top); c.arc(110, top, r, Math.PI, TAU); c.lineTo(110 + r, 268); c.closePath(); c.fill();
      }
      c.fillStyle = '#a89880'; poly(c, [[32, 268], [188, 268], [130, 222], [90, 222]]); c.fill();
      c.fillStyle = '#fff4c0'; [[44, 170], [176, 170], [66, 182], [154, 182]].forEach(function (L) { circ(c, L[0], L[1], 5); });
      person(c, 88, 262, 1, '#5a7ad8', '#4a3a2a', 0.6); person(c, 116, 252, 0.8, '#d86a8a', '#2a2020', -0.6); person(c, 136, 244, 0.6, '#5aa86a', '#6a4a2a', 0.6);
      tag(c, 'on foot, then trains', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#28323a';
  var IX = { cha: 238, got: 284, sei: 330, tha: 376 }, IY = 86;
  var WX = { cha: 222, got: 310, sei: 222, tha: 310 }, WY = { cha: 140, got: 140, sei: 206, tha: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far across under the sea the Channel train has come, from 0 to 1 */
  function crossing(f) { return ease(clamp(((+f || 0) - 0.05) / 0.85, 0, 1)); }
  /* how far the Gotthard train has come along its flat tunnel, steadily */
  function through(f) { return clamp(((+f || 0) - 0.05) / 0.85, 0, 1); }
  /* how far the bullet train has come down under the strait and up again */
  function dipping(f) { return ease(clamp(((+f || 0) - 0.05) / 0.85, 0, 1)); }
  /* the people walking under the Thames in the first half, then the train */
  function walking(f) { return clamp((+f || 0) / 0.48, 0, 1); }
  function oncoming(f) { return clamp(((+f || 0) - 0.52) / 0.44, 0, 1); }
  /* where along the Seikan tunnel's dip the train is, at u from 0 to 1 */
  function dipAt(x, y, u) {
    var x0 = x + 6, x1 = x + 78, cx = x + 42, cy = y + 66, y0 = y + 34;
    var px = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * cx + u * u * x1, py = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * y0;
    var dx = 2 * (1 - u) * (cx - x0) + 2 * u * (x1 - cx), dy = 2 * (1 - u) * (cy - y0) + 2 * u * (y0 - cy);
    return { x: px, y: py, a: Math.atan2(dy, dx) };
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, u;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'cha') {
      sky(c, x, y, WW, 10); sea(c, x, y + 10, WW, 18); rock(c, x, y + 28, WW, 34, 0.5);
      c.fillStyle = '#f2efe4'; c.fillRect(x, y + 6, 10, 24); c.fillStyle = '#c8b890'; c.fillRect(x + 74, y + 8, 10, 22);
      bore(c, x + 2, x + 82, y + 50, 9);
      u = lit ? crossing(f) : 0.2;
      sailboat(c, x + 64 - (lit ? f * 30 : 0), y + 19, 0.42, -1);
      train(c, x + 4 + u * 78, y + 49, 3, 0.3, '#f6f8fa', '#f0c83a', 1);
    } else if (k === 'got') {
      sky(c, x, y, WW, 40);
      mountains(c, y + 40, [[x + 18, 30, 22], [x + 48, 38, 26], [x + 74, 28, 20]], '#8a8aa8');
      rock(c, x, y + 40, WW, 22, 0.5);
      bore(c, x, x + WW, y + 54, 8);
      u = lit ? through(f) : 0.3;
      train(c, x - 8 + u * 100, y + 53, 3, 0.3, '#d8282a', '#ffffff', 1);
    } else if (k === 'sei') {
      sky(c, x, y, WW, 12); sea(c, x, y + 12, WW, 30); rock(c, x, y + 42, WW, 20, 0.5);
      c.fillStyle = HILL; c.fillRect(x, y + 8, 10, 34); c.fillRect(x + 74, y + 9, 10, 33);
      nib(c, BORED, 7); c.beginPath(); c.moveTo(x + 6, y + 34); c.quadraticCurveTo(x + 42, y + 66, x + 78, y + 34); c.stroke();
      nib(c, BORE, 4.6); c.beginPath(); c.moveTo(x + 6, y + 34); c.quadraticCurveTo(x + 42, y + 66, x + 78, y + 34); c.stroke();
      u = lit ? dipping(f) : 0.3;
      var P = dipAt(x, y, u);
      c.save(); c.translate(P.x, P.y + 1.6); c.rotate(P.a); train(c, 0, 0, 2, 0.24, '#f6f8fa', '#3aa86a', 1, true); c.restore();
    } else {
      sky(c, x, y, WW, 8); c.fillStyle = '#9a7a5a'; c.fillRect(x, y + 8, 12, 18); c.fillRect(x + 72, y + 8, 12, 18);
      sea(c, x + 12, y + 8, 60, 18);
      sailboat(c, x + 42 + (lit ? f * 14 : 0), y + 19, 0.36, 1);
      c.fillStyle = '#8a7050'; c.fillRect(x, y + 26, WW, 36);
      bore(c, x + 2, x + 82, y + 52, 18);
      var wk = lit ? walking(f) : 0.4, tr = lit ? oncoming(f) : 0;
      if (!lit || f < 0.5) { person(c, x + 8 + wk * 60, y + 51, 0.36, '#5a7ad8', '#4a3a2a', Math.sin(wk * 20)); person(c, x + 20 + wk * 60, y + 51, 0.3, '#d86a8a', '#2a2020', -Math.sin(wk * 20)); }
      else train(c, x + 4 + tr * 90, y + 51, 2, 0.32, '#e8a030', '#ffffff', 1);
    }
    c.restore();
  }
  var SAY = { cha: 'across to France', got: 'flat under the Alps', sei: 'down under the strait', tha: 'under the Thames' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-tunnels', BG, 0.6, function (e2) {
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
    if (k === 'cha') { sea(c, x - 15, y - 15, 30, 14); rock(c, x - 15, y - 1, 30, 16, 0.4); bore(c, x - 15, x + 15, y + 8, 5); }
    else if (k === 'got') { sky(c, x - 15, y - 15, 30, 22); mountains(c, y + 7, [[x, 18, 14]], '#8a8aa8'); rock(c, x - 15, y + 7, 30, 8, 0.4); bore(c, x - 15, x + 15, y + 12, 3); }
    else if (k === 'sei') { sea(c, x - 15, y - 15, 30, 30); c.fillStyle = HILL; ell(c, x - 9, y + 7, 9, 7); ell(c, x + 9, y - 7, 9, 7); nib(c, '#ffffff', 1.6); c.setLineDash([2, 2]); sline(c, x - 5, y + 3, x + 5, y - 3); c.setLineDash([]); }
    else { sky(c, x - 15, y - 15, 30, 11); sea(c, x - 15, y - 4, 30, 7); sailboat(c, x + 1, y - 1, 0.36, 1); c.fillStyle = '#8a7050'; c.fillRect(x - 15, y + 3, 30, 12); bore(c, x - 15, x + 15, y + 13, 6); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which tunnel is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Tunnels = GG.dr.kit('tunnels', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.crossing = crossing; SET.through = through; SET.dipping = dipping; SET.walking = walking; SET.oncoming = oncoming;
  GG.pickTable(SET, {
    key: 'tunnels', pre: 'wo', per: PER_DAY, order: order, qs: QS, facts: GG.TUNNELS_FACTS, next: 'nextCard',
    intro: 'The Channel Tunnel, the Gotthard Base Tunnel, the Seikan Tunnel and the Thames Tunnel are four famous tunnels, each the first or the longest or the deepest of its kind.',
    q: 'Which tunnel is it?',
    run: 'Off to find out\u2026', more: 'And a question about tunnels:',
    at: 'the famous tunnels board'
  });
  GG.tableBase(SET, { label: ['TUNNELS', 'famous tunnels board'], prompt: ['Tap to look at famous tunnels', 'Tap to look at today\u2019s tunnel cards'], spot: [348, -300, -1180, 14, true, 2], key: 'tunnels', pre: 'wo', hint: 'Near here there is a famous tunnels board. Is each card about the Channel Tunnel, the Gotthard Base Tunnel, the Seikan Tunnel or the Thames Tunnel?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a mountain and its tunnel on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      sky(c, -15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      mountains(c, -24, [[0, 20, 15]], '#8a8aa8');
      rock(c, -15, -24, 30, 5, 0.4);
      c.fillStyle = '#2a2830'; GG.roundRect(c, -5, -28, 10, 9, 4); c.fill();
    }], draw: ['wo-stage', GG.dr.scene(SET, 'screen-tunnels', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
