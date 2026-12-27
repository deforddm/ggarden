/* Guin's Garden - v1.324: Angel, Victoria, Iguazu or Niagara Falls?

   A waterfalls board: on the left of the card, a picture about one of
   four of the world's great waterfalls, like the tallest of all, a mist
   that can be seen more than 20 km away, cascades in a half circle or
   three falls side by side; on the right, four windows, one for each
   waterfall, where the card's one lights up in gold and its water pours.
   Each day three cards come up, one at a time, out of twelve, and she says
   which waterfall the card is about: Angel Falls, Victoria Falls, Iguazu
   Falls or Niagara Falls. The river board has a waterfall as one part of
   a river's journey; this one tells four famous ones apart.
   Every fact was checked (December 2026):
   - Guinness World Records, "Tallest waterfall": Kerepakupai Meru, also
     called Salto Angel or Angel Falls, in eastern Venezuela, "a total drop
     of 979 m (3,212 ft)", its longest single drop "807 m (2,648 ft)", also
     a record; on a branch of the Carrao River, falling from the Auyan
     tepui; named after the pilot Jimmie Angel, who wrote it in his logbook
     after flying over it in November 1933.
   - IUCN World Heritage Outlook, "Mosi-oa-Tunya / Victoria Falls": "It is
     1708m wide"; the Zambezi "plunges noisily down a series of basalt
     gorges"; the falls "raise an iridescent mist that can be seen more
     than 20 km away", a spray plume that "rises 500m into the air"; a
     riverine rainforest in the splash zone lives on the spray; the site
     spans Zambia and Zimbabwe; eight gorges below the falls.
   - IUCN World Heritage Outlook, "Iguazu National Park": "The semicircular
     waterfall", "2,700 m in diameter", "some 80 m high", "made up of many
     cascades", on the border between Argentina and Brazil; the river's
     name comes from an indigenous term for "great water"; the permanent
     spray forms clouds; tapirs, giant anteaters, howler monkeys, ocelots,
     jaguars and caymans live in the park.
   - New York State Parks, "Niagara Falls State Park": America's oldest
     state park; "the American Falls, the Bridal Veil Falls and the
     Horseshoe Falls".
   - The Canadian Encyclopedia, "Niagara Falls": the Canadian, or
     Horseshoe, Falls are 54 m high and 670 m wide and take about 90 per
     cent of the flow; the river is split in two by Goat Island; the falls
     formed about 14,000 years ago and "now stand 11 km from their place of
     origin"; by treaty at least half the flow is kept for the falls by day
     in summer, and up to three quarters at night and in winter is taken
     for making electricity.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.waterfalls = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(12,34,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7575;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'angel', name: 'Angel Falls', short: 'Angel', secret: 'In Venezuela' },
    { id: 'victoria', name: 'Victoria Falls', short: 'Victoria', secret: 'On the Zambezi' },
    { id: 'iguazu', name: 'Iguazu Falls', short: 'Iguazu', secret: 'Brazil, Argentina' },
    { id: 'niagara', name: 'Niagara Falls', short: 'Niagara', secret: 'Canada, the USA' }
  ];
  var CARDS = [
    { id: 'tallest', k: 'angel', name: 'Tallest on Earth', ask: 'It is the tallest waterfall in the world, dropping 979 metres in all.',
      says: 'Angel Falls! It drops 979 metres, more than any other waterfall.' },
    { id: 'tepui', k: 'angel', name: 'Off a table mountain', ask: 'It pours off the sheer side of Auyan-tepui, a mountain with a flat top.',
      says: 'Angel Falls! It falls from Auyan-tepui, on a branch of the Carrao River.' },
    { id: 'pilot', k: 'angel', name: 'Logged in 1933', ask: 'Its English name comes from a pilot who flew over it in November 1933 and wrote it in his logbook.',
      says: 'Angel Falls! It is named after the pilot Jimmie Angel.' },
    { id: 'wide', k: 'victoria', name: 'Over 1,700 m wide', ask: 'It is 1,708 metres wide, where a great river plunges into deep gorges of dark rock.',
      says: 'Victoria Falls! The Zambezi pours over a lip 1,708 metres wide.' },
    { id: 'mist', k: 'victoria', name: 'Seen 20 km away', ask: 'Its mist rises up to 500 metres into the air and can be seen more than 20 km away.',
      says: 'Victoria Falls! Its rising mist can be seen more than 20 km away.' },
    { id: 'zz', k: 'victoria', name: 'Zambia and Zimbabwe', ask: 'It lies between Zambia and Zimbabwe, and a rainforest grows in its spray.',
      says: 'Victoria Falls! It is shared by Zambia and Zimbabwe.' },
    { id: 'great', k: 'iguazu', name: 'Great water', ask: 'The name of its river comes from a local word meaning great water.',
      says: 'Iguazu Falls! Its name comes from a word for great water.' },
    { id: 'semi', k: 'iguazu', name: 'A half circle', ask: 'Its many cascades curve round in a half circle about 2,700 metres across.',
      says: 'Iguazu Falls! Its cascades make a half circle about 2,700 metres across.' },
    { id: 'jaguar', k: 'iguazu', name: 'Jaguars and tapirs', ask: 'Jaguars, tapirs, giant anteaters and howler monkeys live in the forest around it.',
      says: 'Iguazu Falls! Jaguars and tapirs live in the forest around it.' },
    { id: 'three', k: 'niagara', name: 'Three side by side', ask: 'It is really three waterfalls: the American Falls, the Bridal Veil Falls and the Horseshoe Falls.',
      says: 'Niagara Falls! It is three waterfalls side by side.' },
    { id: 'back', k: 'niagara', name: '11 km back', ask: 'It formed about 14,000 years ago, and has worn its way 11 km back up its river since.',
      says: 'Niagara Falls! It now stands 11 km from where it began.' },
    { id: 'power', k: 'niagara', name: 'Sent off for power', ask: 'At night and in winter, up to three quarters of its river is sent off to make electricity.',
      says: 'Niagara Falls! Much of its river is used to make electricity.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'tallest', q: 'Which is the tallest waterfall in the world?',
      opts: ['Angel Falls', 'Niagara Falls', 'Victoria Falls'], right: 0,
      why: 'Angel Falls, in Venezuela, drops 979 metres, more than any other waterfall.' },
    { id: 'height', q: 'How far does Angel Falls drop in all?',
      opts: ['979 metres', '97 metres', '9,790 metres'], right: 0,
      why: 'Angel Falls drops 979 metres in all. Its longest single drop is 807 metres.' },
    { id: 'zambezi', q: 'Which river pours over Victoria Falls?',
      opts: ['The Zambezi', 'The Thames', 'The Nile'], right: 0,
      why: 'Victoria Falls is on the Zambezi River, between Zambia and Zimbabwe.' },
    { id: 'mist', q: 'How far away can the mist of Victoria Falls be seen?',
      opts: ['More than 20 km', 'About 20 cm', 'About 2 m'], right: 0,
      why: 'The mist of Victoria Falls rises up to 500 metres and can be seen more than 20 km away.' },
    { id: 'name', q: 'What does the name of the Iguazu River mean?',
      opts: ['Great water', 'Little stone', 'Cold mountain'], right: 0,
      why: 'Iguazu comes from a local word meaning great water.' },
    { id: 'border', q: 'Which two countries share Iguazu Falls?',
      opts: ['Argentina and Brazil', 'Canada and the United States', 'Zambia and Zimbabwe'], right: 0,
      why: 'Iguazu Falls is on the border between Argentina and Brazil.' },
    { id: 'three', q: 'How many waterfalls make up Niagara Falls?',
      opts: ['Three', 'One', 'Twelve'], right: 0,
      why: 'Niagara Falls is the American Falls, the Bridal Veil Falls and the Horseshoe Falls.' },
    { id: 'power', q: 'What is much of the Niagara River used for, at night and in winter?',
      opts: ['Making electricity', 'Filling swimming pools', 'Washing cars'], right: 0,
      why: 'At night and in winter, up to three quarters of the river is sent off to make electricity.' }
  ];
  GG.WATERFALLS_FACTS = [
    'Angel Falls in Venezuela is the tallest waterfall in the world. It drops 979 metres in all, and its longest single drop, 807 metres, is a world record too.',
    'Angel Falls pours off Auyan-tepui, a mountain with a flat top and sheer sides. Its English name comes from the pilot Jimmie Angel, who flew over it in 1933.',
    'Victoria Falls, on the Zambezi River between Zambia and Zimbabwe, is 1,708 metres wide. Below it the river runs through a long line of deep gorges.',
    'The mist of Victoria Falls rises up to 500 metres and can be seen more than 20 km away. A rainforest beside the falls lives on its spray.',
    'Iguazu Falls, on the border between Argentina and Brazil, is made of many cascades in a half circle about 2,700 metres across and about 80 metres high.',
    'The name Iguazu comes from a local word meaning great water. Jaguars, tapirs, giant anteaters and howler monkeys live in the forest around the falls.',
    'Niagara Falls is really three waterfalls: the American Falls, the Bridal Veil Falls and the Horseshoe Falls. Goat Island splits the river in two.',
    'The Horseshoe Falls, on the border of Canada and the United States, are about 54 metres high and 670 metres wide, and carry about nine tenths of the water.',
    'Niagara Falls formed about 14,000 years ago, and has worn its way 11 km back up the river since then.',
    'At least half of the Niagara River goes over the falls on summer days, but at night and in winter up to three quarters is sent off to make electricity.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SKY = '#bfe0f4', ROCK = '#6a5a4a', ROCK2 = '#4a3e34', WATER = '#e8f4fa', POOL = '#3a8ab0', GREEN = '#4a8a3a';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function hash(i, k) { var h = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return h - Math.floor(h); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = '#20343a'; c.fillText(txt, x, y);
  }
  /* a sheet of falling water from (x0..x1, top) to bottom, with streaks
     that run down as t goes on */
  function sheet(c, x0, x1, top, bot, t) {
    c.fillStyle = WATER; c.fillRect(x0, top, x1 - x0, bot - top);
    nib(c, '#a8d0e4', 1.5);
    var n = Math.max(2, Math.round((x1 - x0) / 6)), h = bot - top;
    for (var i = 0; i < n; i++) {
      var x = x0 + (i + 0.5) * (x1 - x0) / n, o = ((hash(i, 3) * h + (t || 0) * 60) % h);
      sline(c, x, top + o, x, Math.min(bot, top + o + h * 0.3));
    }
  }
  function foam(c, x0, x1, y, r) {
    c.fillStyle = '#ffffff';
    for (var i = 0; i <= 6; i++) circ(c, x0 + (x1 - x0) * i / 6, y + (i % 2) * 2, r);
  }
  function cloud(c, x, y, s) { c.fillStyle = 'rgba(255,255,255,0.9)'; circ(c, x, y, 10 * s); circ(c, x + 11 * s, y - 4 * s, 12 * s); circ(c, x + 23 * s, y, 9 * s); }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { tallest: SKY, tepui: SKY, pilot: SKY, wide: SKY, mist: SKY, zz: SKY, great: '#cfe8c0', semi: SKY, jaguar: '#cfe8c0', three: SKY, back: SKY, power: '#dce8f0' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'tallest' || id === 'tepui') {
      /* a flat-topped mountain with sheer sides, a thread of water falling from near its top */
      c.fillStyle = '#7a6a5a'; poly(c, [18, 302, 18, 96, 150, 96, 162, 302]);
      c.fillStyle = GREEN; c.fillRect(18, 88, 132, 10);
      c.fillStyle = '#5a4a3e'; poly(c, [150, 96, 162, 302, 150, 302]);
      sheet(c, 140, 152, 98, 288, 0);
      c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, 150, 290, 26, 10);
      c.fillStyle = GREEN; c.fillRect(162, 286, 40, 16);
      if (id === 'tallest') tag(c, '979 metres', 92, 200);
      else { tag(c, 'a flat top', 84, 120); cloud(c, 170, 80, 0.8); }
    } else if (id === 'pilot') {
      /* a little old plane flying past the top of a tall, thin waterfall */
      c.fillStyle = '#7a6a5a'; poly(c, [18, 302, 18, 150, 110, 150, 120, 302]);
      c.fillStyle = GREEN; c.fillRect(18, 144, 92, 8);
      sheet(c, 102, 112, 152, 302, 0);
      c.fillStyle = '#c84a3a'; ell(c, 150, 104, 26, 7);
      c.fillStyle = '#e8e0d0'; c.fillRect(140, 86, 8, 36);
      c.fillStyle = '#c84a3a'; poly(c, [122, 104, 112, 92, 116, 104]);
      c.fillStyle = '#2a2a2a'; c.fillRect(175, 96, 3, 16);
      tag(c, 'November 1933', 110, 270);
    } else if (id === 'wide') {
      /* a very wide curtain of water falling into a deep, narrow gorge */
      c.fillStyle = '#5a8a4a'; c.fillRect(18, 120, 184, 30);
      sheet(c, 18, 202, 150, 230, 0);
      c.fillStyle = ROCK2; c.fillRect(18, 230, 184, 72);
      c.fillStyle = POOL; c.fillRect(18, 236, 184, 14);
      foam(c, 18, 202, 232, 6);
      tag(c, '1,708 metres', 110, 272);
    } else if (id === 'mist') {
      /* a tall column of mist rising high above the falls */
      c.fillStyle = 'rgba(255,255,255,0.85)';
      for (i = 0; i < 9; i++) circ(c, 110 + (hash(i, 7) - 0.5) * 50, 230 - i * 18, 18 + i * 1.5);
      c.fillStyle = '#5a8a4a'; c.fillRect(18, 250, 184, 52);
      sheet(c, 40, 180, 254, 290, 0);
      tag(c, 'seen 20 km away', 110, 80);
    } else if (id === 'zz') {
      /* a river across a map, with the falls on the line between two countries */
      c.fillStyle = '#e4d8a8'; c.fillRect(18, 54, 184, 124);
      c.fillStyle = '#d0e4a8'; c.fillRect(18, 178, 184, 124);
      nib(c, POOL, 8); c.beginPath(); c.moveTo(18, 150); c.quadraticCurveTo(80, 190, 110, 178); c.quadraticCurveTo(150, 166, 202, 210); c.stroke();
      c.fillStyle = '#ffffff'; circ(c, 110, 178, 7);
      c.fillStyle = '#20343a'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('Zambia', 70, 100); c.fillText('Zimbabwe', 140, 250);
    } else if (id === 'great') {
      /* a broad river running through green forest */
      c.fillStyle = '#3a7a3a'; for (i = 0; i < 10; i++) circ(c, 18 + i * 21, 80 + (i % 2) * 8, 18);
      c.fillStyle = POOL; poly(c, [18, 150, 202, 130, 202, 220, 18, 250]);
      nib(c, '#9ac8e0', 2); for (i = 0; i < 6; i++) sline(c, 40 + i * 28, 190 - i * 4, 58 + i * 28, 188 - i * 4);
      c.fillStyle = '#3a7a3a'; for (i = 0; i < 10; i++) circ(c, 18 + i * 21, 280 + (i % 2) * 8, 18);
      tag(c, 'great water', 110, 106);
    } else if (id === 'semi') {
      /* many falls in a curve, seen from above */
      c.fillStyle = '#3a7a3a'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = POOL; ell(c, 110, 210, 70, 50);
      c.fillStyle = '#6a9ac0'; c.fillRect(18, 54, 184, 70);
      for (i = 0; i <= 10; i++) {
        var a = Math.PI + i * Math.PI / 10, fx = 110 + Math.cos(a) * 80, fy = 196 + Math.sin(a) * 66;
        c.fillStyle = WATER; ell(c, fx, fy, 7, 10);
      }
      tag(c, 'about 2,700 metres', 110, 282);
    } else if (id === 'jaguar') {
      /* a jaguar resting by the water, with misty falls behind */
      sheet(c, 120, 202, 60, 180, 0);
      c.fillStyle = '#3a7a3a'; c.fillRect(18, 180, 184, 122); for (i = 0; i < 5; i++) circ(c, 30 + i * 22, 168 - (i % 2) * 14, 18);
      c.fillStyle = '#e0a848'; ell(c, 84, 236, 44, 18); circ(c, 128, 222, 15);
      c.fillStyle = '#e0a848'; ell(c, 120, 209, 4, 5); ell(c, 136, 209, 4, 5);
      c.fillStyle = '#3a2a1a';
      for (i = 0; i < 12; i++) { x = 50 + hash(i, 9) * 66; y = 226 + hash(i, 10) * 20; circ(c, x, y, 2.6); }
      circ(c, 124, 222, 1.8); circ(c, 133, 222, 1.8); circ(c, 128.5, 228, 2);
      nib(c, '#e0a848', 5); c.beginPath(); c.moveTo(42, 236); c.quadraticCurveTo(26, 230, 30, 212); c.stroke();
      tag(c, 'in the forest', 110, 282);
    } else if (id === 'three') {
      /* three falls side by side, with islands between */
      c.fillStyle = '#5a8a4a'; c.fillRect(18, 110, 184, 40);
      sheet(c, 24, 80, 150, 240, 0); sheet(c, 92, 104, 150, 240, 0); sheet(c, 128, 196, 150, 240, 0);
      c.fillStyle = ROCK; c.fillRect(80, 150, 12, 90); c.fillRect(104, 150, 24, 90);
      c.fillStyle = POOL; c.fillRect(18, 240, 184, 62); foam(c, 18, 202, 240, 6);
      c.fillStyle = '#20343a'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#ffffff'; c.fillText('1', 52, 274); c.fillText('2', 98, 274); c.fillText('3', 162, 274);
    } else if (id === 'back') {
      /* a long gorge, with an arrow showing how far the falls have moved back */
      c.fillStyle = '#5a8a4a'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = ROCK2; poly(c, [18, 150, 170, 140, 170, 210, 18, 200]);
      c.fillStyle = POOL; poly(c, [18, 160, 168, 152, 168, 198, 18, 190]);
      c.fillStyle = WATER; c.fillRect(166, 140, 10, 70);
      nib(c, '#c83a2a', 3); sline(c, 30, 236, 156, 236);
      c.fillStyle = '#c83a2a'; poly(c, [164, 236, 152, 229, 152, 243]);
      tag(c, '11 km', 94, 268);
    } else if (id === 'power') {
      /* a power station by the river, with lines leading away */
      c.fillStyle = POOL; c.fillRect(18, 220, 184, 82);
      c.fillStyle = '#a8a098'; c.fillRect(40, 150, 90, 70);
      c.fillStyle = '#7a7268'; for (i = 0; i < 4; i++) c.fillRect(50 + i * 20, 166, 10, 22);
      nib(c, '#3a3a3a', 2); sline(c, 150, 120, 150, 220); sline(c, 186, 110, 186, 220); sline(c, 130, 160, 150, 124); sline(c, 150, 124, 186, 114); sline(c, 186, 114, 202, 110);
      c.fillStyle = '#ffd84a'; poly(c, [86, 96, 74, 124, 86, 124, 78, 146, 100, 114, 88, 114, 96, 96]);
      tag(c, 'electricity', 110, 272);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each waterfall ---------- */
  var BG = '#0e2a30';
  var IX = { angel: 238, victoria: 284, iguazu: 330, niagara: 376 }, IY = 86;
  var WX = { angel: 222, victoria: 310, iguazu: 222, niagara: 310 }, WY = { angel: 140, victoria: 140, iguazu: 206, niagara: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
    var f = lit ? t : 0;
    if (k === 'angel') {
      c.fillStyle = '#7a6a5a'; c.fillRect(x, y + 6, 48, WH);
      c.fillStyle = GREEN; c.fillRect(x, y + 4, 48, 4);
      sheet(c, x + 42, x + 48, y + 8, y + WH, f);
      c.fillStyle = GREEN; c.fillRect(x + 48, y + WH - 8, WW - 48, 8);
    } else if (k === 'victoria') {
      c.fillStyle = '#5a8a4a'; c.fillRect(x, y + 14, WW, 10);
      sheet(c, x, x + WW, y + 24, y + 48, f);
      c.fillStyle = ROCK2; c.fillRect(x, y + 48, WW, WH - 48);
      c.fillStyle = 'rgba(255,255,255,0.8)'; for (var i = 0; i < 4; i++) circ(c, x + 14 + i * 18, y + 10 - (lit ? Math.sin(f * 2 + i) * 2 : 0), 8);
    } else if (k === 'iguazu') {
      c.fillStyle = '#3a7a3a'; c.fillRect(x, y, WW, WH);
      c.fillStyle = POOL; ell(c, x + WW / 2, y + 46, 26, 14);
      for (var j = 0; j <= 6; j++) { var a = Math.PI + j * Math.PI / 6; c.fillStyle = WATER; ell(c, x + WW / 2 + Math.cos(a) * 32, y + 40 + Math.sin(a) * 26, 4, 6 + (lit ? Math.sin(f * 3 + j) : 0)); }
    } else {
      c.fillStyle = '#5a8a4a'; c.fillRect(x, y + 10, WW, 8);
      sheet(c, x + 2, x + 30, y + 18, y + 48, f); sheet(c, x + 36, x + 42, y + 18, y + 48, f); sheet(c, x + 50, x + WW - 2, y + 18, y + 48, f);
      c.fillStyle = ROCK; c.fillRect(x + 30, y + 18, 6, 30); c.fillRect(x + 42, y + 18, 8, 30);
      c.fillStyle = POOL; c.fillRect(x, y + 48, WW, WH - 48);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-waterfalls', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef6f8'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { angel: 'a long, thin ribbon', victoria: 'a wide curtain', iguazu: 'a curve of cascades', niagara: 'split by an island' };

  /* the key at the side: a little picture of each waterfall */
  function sign(c, k, x, y) {
    c.fillStyle = SKY; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'angel') { c.fillStyle = '#7a6a5a'; c.fillRect(x - 15, y - 10, 16, 26); c.fillStyle = WATER; c.fillRect(x - 2, y - 10, 4, 26); }
    else if (k === 'victoria') { c.fillStyle = '#5a8a4a'; c.fillRect(x - 15, y - 9, 30, 5); c.fillStyle = WATER; c.fillRect(x - 15, y - 4, 30, 10); c.fillStyle = ROCK2; c.fillRect(x - 15, y + 6, 30, 10); }
    else if (k === 'iguazu') { c.fillStyle = '#3a7a3a'; c.fillRect(x - 15, y - 15, 30, 30); for (var j = 0; j <= 4; j++) { var a = Math.PI + j * Math.PI / 4; c.fillStyle = WATER; ell(c, x + Math.cos(a) * 9, y + 3 + Math.sin(a) * 9, 2.4, 3.4); } }
    else { c.fillStyle = WATER; c.fillRect(x - 13, y - 6, 9, 14); c.fillRect(x - 1, y - 6, 3, 14); c.fillRect(x + 5, y - 6, 9, 14); c.fillStyle = POOL; c.fillRect(x - 15, y + 8, 30, 8); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Waterfalls = GG.dr.kit('waterfalls', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'waterfalls', pre: 'wf', per: PER_DAY, order: order, qs: QS, facts: GG.WATERFALLS_FACTS, next: 'nextCard',
    intro: 'Here are four of the world\u2019s great waterfalls: Angel Falls, Victoria Falls, Iguazu Falls and Niagara Falls. Each is famous for something different.',
    q: 'Which waterfall is the card about?',
    run: 'Listen to the water\u2026', more: 'And a question about waterfalls:',
    at: 'the waterfalls board'
  });
  GG.tableBase(SET, { label: ['WATERFALLS', 'waterfalls board'], prompt: ['Tap to look at four great waterfalls', 'Tap to look at today\u2019s waterfalls cards'], spot: [251, 300, -1180, 13, true, 2], key: 'waterfalls', pre: 'wf', hint: 'Near here there is a waterfalls board. Is each card about Angel Falls, Victoria Falls, Iguazu Falls or Niagara Falls?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a tall cliff and its waterfall. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SKY; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#7a6a5a'; c.fillRect(-18, -42, 20, 26);
      c.fillStyle = WATER; c.fillRect(-2, -42, 5, 26);
      c.fillStyle = POOL; c.fillRect(-18, -20, 36, 4);
    }], draw: ['wf-stage', GG.dr.scene(SET, 'screen-waterfalls', BG, '#eef6f8', '#f6fafc', '#eef6f8', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
