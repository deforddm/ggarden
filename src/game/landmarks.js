/* Guin's Garden - v1.327: Grand Canyon, Uluru, Ha Long Bay or Mount Fuji?

   A landmarks board: on the left of the card, a picture about one of four
   of the world's great natural landmarks, like rocks 1.7 billion years old
   at the bottom of a canyon, a single rock rising from a red plain, some
   1,600 limestone islands or a snowy volcano drawn by a famous artist; on
   the right, four windows, one for each, where the card's one lights up in
   gold (the river runs, the rock glows at sunset, a boat sails between the
   towers, a cloud drifts past the peak). Each day three cards come up, one
   at a time, out of twelve, and she says which landmark the card is about.
   The garden has boards for the kinds of landform (canyons, plateaus,
   karst, volcanoes); this one is about four famous places themselves.
   Every fact was checked (December 2026):
   - UNESCO World Heritage Centre, Grand Canyon National Park (the
     nomination summary on the US National Park Service's site): "Carved
     out by the Colorado River", "nearly 1,500 metres deep", in Arizona;
     "Its horizontal strata retrace the geological history of the past 2
     billion years"; inscribed 26 October 1979.
   - US Geological Survey, "Geology of Grand Canyon National Park": "carved
     over millions of years by the Colorado River"; the Vishnu Basement
     Rocks, schist and granite, "are about 1.7 billion years old"; the
     youngest layers "a little less than 300 million years old"; the canyon
     itself about five million years old; marine fossils such as
     brachiopods, bryozoans, coral and crinoids show "a warm, shallow sea".
   - IUCN World Heritage Outlook, "Uluru-Kata Tjuta National Park": "Uluru,
     an immense monolith, and Kata Tjuta, the rock domes located west of
     Uluru", "the vast red sandy plain of central Australia"; "Uluru rises
     approximately 348 m above ground level"; "The traditional owners of
     Uluru-Kata Tjuta are the Anangu Aboriginal people"; joint management
     between the Anangu and the Director of National Parks; "some of the
     largest monoliths in the world".
   - IUCN World Heritage Outlook, "Ha Long Bay - Cat Ba Archipelago": "some
     1,600 islands and islets, forming a spectacular seascape of limestone
     pillars"; most "uninhabited"; "the most extensive and best known example
     of marine-invaded tower karst in the world"; "traditional 'floating
     villages'"; Cai Beo, "the oldest fishing village in Viet Nam, dating
     back 7,000 years".
   - UNESCO World Heritage Centre, "Fujisan, sacred place and source of
     artistic inspiration": a "solitary strato-volcano" about 100 km south-
     west of Tokyo that "rises to 3,776 meters", "often snow-capped";
     pilgrims made worship ascents to its summit and followed a circuit of
     eight lakes; the Fuji Five Lakes; Katsushika Hokusai's Thirty-Six Views
     of Mount Fuji had a great influence on Western art in the 1800s;
     inscribed in 2013.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.landmarks = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(28,42,36,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7665;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'canyon', name: 'Grand Canyon', short: 'Grand Canyon', secret: 'Cut by a river' },
    { id: 'uluru', name: 'Uluru', short: 'Uluru', secret: 'One huge rock' },
    { id: 'halong', name: 'Ha Long Bay', short: 'Ha Long Bay', secret: 'Islands of limestone' },
    { id: 'fuji', name: 'Mount Fuji', short: 'Mount Fuji', secret: 'A snowy volcano' }
  ];
  var CARDS = [
    { id: 'deep', k: 'canyon', name: 'Nearly 1,500 m deep', ask: 'A great river carved it over millions of years, nearly 1,500 metres down into the rock of Arizona.',
      says: 'Grand Canyon! The Colorado River carved it.' },
    { id: 'oldest', k: 'canyon', name: 'Oldest rocks below', ask: 'At the very bottom lie dark rocks about 1.7 billion years old, and its top layers are under 300 million.',
      says: 'Grand Canyon! Its rocks show nearly 2 billion years of the Earth\u2019s story.' },
    { id: 'fossils', k: 'canyon', name: 'Fossils of a sea', ask: 'Its layers hold fossils of corals and shelled sea creatures, from a time when a warm, shallow sea covered the land.',
      says: 'Grand Canyon! A warm sea once covered the land where it is now.' },
    { id: 'rise', k: 'uluru', name: 'Rising 348 m', ask: 'It rises about 348 metres above a red, sandy plain, one of the largest single rocks in the world.',
      says: 'Uluru! It stands in the middle of Australia.' },
    { id: 'anangu', k: 'uluru', name: 'Anangu country', ask: 'The Anangu Aboriginal people are its traditional owners, and they look after its national park.',
      says: 'Uluru! The Anangu care for it together with the national parks.' },
    { id: 'domes', k: 'uluru', name: 'Domes to the west', ask: 'Its neighbour, a group of great rock domes called Kata Tjuta, stands to the west across the desert.',
      says: 'Uluru! Kata Tjuta is in the same national park.' },
    { id: 'islands', k: 'halong', name: 'About 1,600 isles', ask: 'Some 1,600 islands and islets rise from the sea here, and nobody lives on most of them.',
      says: 'Ha Long Bay! It is in Vietnam.' },
    { id: 'villages', k: 'halong', name: 'Floating villages', ask: 'Families live in floating villages on the water, and one fishing village there goes back 7,000 years.',
      says: 'Ha Long Bay! Cai Beo there is the oldest fishing village in Vietnam.' },
    { id: 'towers', k: 'halong', name: 'Towers in the sea', ask: 'The sea has flooded a land of tall stone towers here, the best known place like it in the world.',
      says: 'Ha Long Bay! Its towers are pillars of limestone.' },
    { id: 'height', k: 'fuji', name: '3,776 metres high', ask: 'A lone volcano, often capped with snow, rises 3,776 metres, about 100 km from a great capital city.',
      says: 'Mount Fuji! It stands south-west of Tokyo, in Japan.' },
    { id: 'views', k: 'fuji', name: 'Thirty-six views', ask: 'A famous artist made a set of woodblock prints of it, called the Thirty-Six Views, that changed Western art.',
      says: 'Mount Fuji! Katsushika Hokusai made the Thirty-Six Views of it.' },
    { id: 'lakes', k: 'fuji', name: 'Five lakes', ask: 'Five lakes lie around its foot, and for centuries pilgrims have climbed all the way to its top.',
      says: 'Mount Fuji! They are called the Fuji Five Lakes.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'river', q: 'Which river carved the Grand Canyon?',
      opts: ['The Colorado River', 'The Nile', 'The Thames'], right: 0,
      why: 'The Colorado River carved the Grand Canyon over millions of years.' },
    { id: 'oldest', q: 'About how old are the rocks at the very bottom of the Grand Canyon?',
      opts: ['1.7 billion years', 'About 1,700 years old', '17 years'], right: 0,
      why: 'The oldest rocks, at the bottom, are about 1.7 billion years old.' },
    { id: 'owners', q: 'Who are the traditional owners of Uluru?',
      opts: ['The Anangu people', 'The Romans', 'The Vikings'], right: 0,
      why: 'The Anangu Aboriginal people are the traditional owners of Uluru and Kata Tjuta.' },
    { id: 'rise', q: 'About how high does Uluru rise above the plain?',
      opts: ['About 348 metres', 'About 3 metres', 'About 34 kilometres'], right: 0,
      why: 'Uluru rises about 348 metres above the red, sandy plain around it.' },
    { id: 'islands', q: 'About how many islands and islets are in Ha Long Bay?',
      opts: ['About 1,600', 'About 16', 'About 160,000'], right: 0,
      why: 'Ha Long Bay has some 1,600 islands and islets of limestone.' },
    { id: 'rock', q: 'What rock are the islands of Ha Long Bay made of?',
      opts: ['Limestone', 'Ice', 'Granite blocks'], right: 0,
      why: 'They are pillars of limestone, a landscape of towers that the sea has flooded.' },
    { id: 'height', q: 'How high is Mount Fuji?',
      opts: ['3,776 metres', '37 metres', '37,760 metres'], right: 0,
      why: 'Mount Fuji, a lone volcano, rises 3,776 metres.' },
    { id: 'artist', q: 'Which artist made the Thirty-Six Views of Mount Fuji?',
      opts: ['Katsushika Hokusai', 'Vincent van Gogh', 'Leonardo da Vinci'], right: 0,
      why: 'Katsushika Hokusai made the woodblock prints, which had a great influence on Western art.' }
  ];
  GG.LANDMARKS_FACTS = [
    'The Grand Canyon in Arizona was carved over millions of years by the Colorado River, and is nearly 1,500 metres deep.',
    'The rocks at the bottom of the Grand Canyon are about 1.7 billion years old, and its youngest layers a little less than 300 million. The canyon itself is only about five million years old.',
    'Fossils of corals, sea lilies and lamp shells in the layers of the Grand Canyon show that a warm, shallow sea once covered the land.',
    'Uluru, in the middle of Australia, is one of the largest single rocks in the world. It rises about 348 metres above a red, sandy plain.',
    'The Anangu Aboriginal people are the traditional owners of Uluru and Kata Tjuta, and they look after the national park together with the Director of National Parks.',
    'Kata Tjuta is a group of great rock domes to the west of Uluru, in the same national park.',
    'Ha Long Bay in Vietnam has some 1,600 islands and islets of limestone, and nobody lives on most of them. It is the best known place in the world where the sea has flooded a land of stone towers.',
    'People live in floating villages in Ha Long Bay, and one fishing village there, Cai Beo, goes back 7,000 years.',
    'Mount Fuji, or Fujisan, is a lone volcano in Japan, about 100 km south-west of Tokyo. It rises 3,776 metres and is often capped with snow.',
    'Katsushika Hokusai made a set of woodblock prints called the Thirty-Six Views of Mount Fuji, which had a great influence on Western art in the 1800s.',
    'Five lakes lie around the foot of Mount Fuji, and for centuries pilgrims have climbed to its summit.',
    'The Grand Canyon became a World Heritage Site in 1979, and Mount Fuji in 2013.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SKY = '#bfe0f4', RED = '#c8502a', RED2 = '#9a3a1e', SAND = '#d87a3a', SEA = '#3a8a9a', LIME = '#8a9a7a', LIME2 = '#5a6a52', SNOW = '#ffffff', FUJI = '#5a6a8a';
  var BANDS = ['#c88a5a', '#e0a870', '#b8704a', '#d89a68', '#a8603e', '#c88058'];
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = '#20302a'; c.fillText(txt, x, y);
  }
  /* a canyon seen end on: banded walls stepping down to a river */
  function canyon(c, x, y, w, h, bottom) {
    var i, n = BANDS.length, bh = h / (n + 1);
    for (i = 0; i < n; i++) {
      var inset = (i + 1) * w * 0.06;
      c.fillStyle = BANDS[i];
      c.fillRect(x, y + i * bh, inset, bh + 1); c.fillRect(x + w - inset, y + i * bh, inset, bh + 1);
    }
    c.fillStyle = bottom || '#4a3a44'; c.fillRect(x, y + n * bh, w * 0.42, bh + 1); c.fillRect(x + w * 0.58, y + n * bh, w * 0.42, bh + 1);
  }
  /* a big red rock, its top rounded */
  function rock(c, x, y, w, h, col) {
    c.fillStyle = col || RED;
    c.beginPath(); c.moveTo(x - w / 2, y); c.quadraticCurveTo(x - w / 2 + 4, y - h, x - w / 4, y - h); c.lineTo(x + w / 4, y - h); c.quadraticCurveTo(x + w / 2 - 4, y - h, x + w / 2, y); c.closePath(); c.fill();
  }
  /* a tall limestone tower standing in the sea, with a notch at the water */
  function tower(c, x, y, w, h) {
    c.fillStyle = LIME; c.beginPath(); c.moveTo(x - w / 2, y - 4); c.quadraticCurveTo(x - w / 2 - 2, y - h * 0.7, x - w * 0.2, y - h); c.quadraticCurveTo(x + w * 0.3, y - h - 4, x + w / 2, y - h * 0.6); c.lineTo(x + w / 2, y - 4); c.closePath(); c.fill();
    c.fillStyle = '#4a7a3a'; ell(c, x, y - h + 4, w * 0.36, 5);
    c.fillStyle = LIME2; c.fillRect(x - w / 2 + 2, y - 6, w - 4, 4);
  }
  /* a snowy cone */
  function cone(c, x, y, w, h) {
    c.fillStyle = FUJI; poly(c, [x - w / 2, y, x - w * 0.08, y - h, x + w * 0.08, y - h, x + w / 2, y]);
    c.fillStyle = SNOW; poly(c, [x - w * 0.2, y - h * 0.6, x - w * 0.08, y - h, x + w * 0.08, y - h, x + w * 0.2, y - h * 0.6, x + w * 0.1, y - h * 0.66, x, y - h * 0.58, x - w * 0.1, y - h * 0.66]);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { deep: SKY, oldest: SKY, fossils: '#e8c898', rise: SKY, anangu: '#f4c89a', domes: SKY, islands: SKY, villages: SKY, towers: '#d8e8e8', height: SKY, views: '#f0e8d4', lakes: SKY };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'deep') {
      canyon(c, 18, 110, 184, 192);
      c.fillStyle = '#3a8ab0'; c.fillRect(95, 280, 30, 22);
      nib(c, '#c83a2a', 3); sline(c, 60, 112, 60, 278); c.fillStyle = '#c83a2a'; poly(c, [60, 110, 54, 122, 66, 122]); poly(c, [60, 280, 54, 268, 66, 268]);
      tag(c, 'nearly 1,500 m', 128, 84);
    } else if (id === 'oldest') {
      canyon(c, 18, 110, 184, 192, '#2a2230');
      nib(c, GOLD, 3); c.strokeRect(22, 268, 76, 30); c.strokeRect(122, 268, 76, 30);
      c.fillStyle = '#3a8ab0'; c.fillRect(95, 276, 30, 26);
      tag(c, '1.7 billion years', 110, 84);
    } else if (id === 'fossils') {
      /* a slab of rock with shells and a coral in it */
      c.fillStyle = '#c8a878'; c.fillRect(18, 110, 184, 160);
      nib(c, '#a8885a', 2); for (i = 0; i < 4; i++) sline(c, 18, 140 + i * 36, 202, 136 + i * 36);
      /* three fan-shaped shells with ridges, and a branching coral, pressed into the rock */
      for (i = 0; i < 3; i++) {
        x = 48 + i * 34; y = 236 - (i % 2) * 52;
        c.fillStyle = '#8a6a44'; c.beginPath(); c.moveTo(x, y + 12); c.arc(x, y + 12, 15, Math.PI * 1.08, Math.PI * 1.92); c.closePath(); c.fill();
        nib(c, '#e0c898', 1.4); for (var a = 0; a < 5; a++) { var an = Math.PI * (1.18 + a * 0.16); sline(c, x, y + 12, x + Math.cos(an) * 13, y + 12 + Math.sin(an) * 13); }
      }
      nib(c, '#7a5a3a', 4); sline(c, 168, 254, 168, 200); sline(c, 168, 230, 150, 206); sline(c, 168, 220, 186, 196); sline(c, 158, 216, 150, 188); sline(c, 168, 200, 174, 176);
      c.fillStyle = '#7a5a3a'; circ(c, 150, 188, 3); circ(c, 174, 176, 3); circ(c, 186, 196, 3); circ(c, 150, 206, 3);
      tag(c, 'a sea long ago', 110, 84);
    } else if (id === 'rise') {
      c.fillStyle = SAND; c.fillRect(18, 230, 184, 72);
      rock(c, 110, 232, 170, 92);
      nib(c, RED2, 2); for (i = 0; i < 5; i++) sline(c, 44 + i * 30, 228, 50 + i * 30, 160);
      c.fillStyle = '#2a2a2a'; c.fillRect(190, 222, 2, 8);
      tag(c, '348 metres', 110, 92);
    } else if (id === 'anangu') {
      /* the rock at sunset, desert oaks in front */
      c.fillStyle = '#e88a5a'; c.fillRect(18, 54, 184, 120);
      c.fillStyle = '#ffd890'; circ(c, 170, 110, 16);
      c.fillStyle = SAND; c.fillRect(18, 220, 184, 82);
      rock(c, 110, 222, 160, 80, '#d8582a');
      c.fillStyle = '#5a4a2a'; c.fillRect(48, 238, 4, 40); c.fillRect(162, 246, 4, 34);
      c.fillStyle = '#4a6a3a'; ell(c, 50, 234, 14, 10); ell(c, 164, 242, 12, 9);
      tag(c, 'traditional owners', 110, 278);
    } else if (id === 'domes') {
      c.fillStyle = SAND; c.fillRect(18, 220, 184, 82);
      c.fillStyle = '#b8582e';
      for (i = 0; i < 5; i++) { x = 40 + i * 26; y = 222; ell(c, x, y, 18, 40 - (i % 2) * 12); }
      c.fillStyle = SAND; c.fillRect(18, 222, 184, 80);
      rock(c, 176, 224, 36, 12, '#c85a2a');
      tag(c, 'to the west', 110, 90);
    } else if (id === 'islands') {
      c.fillStyle = SEA; c.fillRect(18, 200, 184, 102);
      for (i = 0; i < 9; i++) { x = 26 + hash(i) * 170; y = 208 + (i % 3) * 30; tower(c, x, y, 14 + (i % 3) * 4, 30 + hash(i + 9) * 30); }
      tag(c, 'about 1,600', 110, 84);
    } else if (id === 'villages') {
      c.fillStyle = SEA; c.fillRect(18, 200, 184, 102);
      tower(c, 40, 210, 34, 110); tower(c, 186, 214, 30, 90);
      for (i = 0; i < 3; i++) {
        x = 76 + i * 34; y = 236 + (i % 2) * 14;
        c.fillStyle = '#8a6a4a'; c.fillRect(x - 14, y, 28, 6);
        c.fillStyle = '#e8d8b0'; c.fillRect(x - 11, y - 14, 22, 14);
        c.fillStyle = '#3a7ab0'; poly(c, [x - 14, y - 14, x, y - 24, x + 14, y - 14]);
      }
      tag(c, '7,000 years', 110, 84);
    } else if (id === 'towers') {
      c.fillStyle = SEA; c.fillRect(18, 220, 184, 82);
      tower(c, 60, 228, 52, 150); tower(c, 150, 232, 44, 120);
      nib(c, '#ffffff', 1.5); for (i = 0; i < 6; i++) sline(c, 24 + i * 30, 260 + (i % 2) * 14, 40 + i * 30, 260 + (i % 2) * 14);
      tag(c, 'flooded by the sea', 110, 282);
    } else if (id === 'height') {
      c.fillStyle = '#6a9a5a'; c.fillRect(18, 250, 184, 52);
      cone(c, 110, 252, 190, 150);
      tag(c, '3,776 metres', 110, 80);
    } else if (id === 'views') {
      /* a print: a great curling wave in front, a small snowy cone behind */
      cone(c, 140, 240, 70, 46);
      c.fillStyle = '#2a4a7a'; c.beginPath(); c.moveTo(18, 302); c.lineTo(18, 200); c.quadraticCurveTo(60, 120, 110, 150); c.quadraticCurveTo(80, 150, 84, 180); c.quadraticCurveTo(100, 220, 202, 250); c.lineTo(202, 302); c.closePath(); c.fill();
      c.fillStyle = '#ffffff'; for (i = 0; i < 6; i++) circ(c, 66 + i * 8, 140 + Math.abs(i - 2) * 3, 4);
      nib(c, '#5a3a2a', 3); c.strokeRect(20, 56, 180, 244);
      tag(c, 'woodblock prints', 110, 84);
    } else if (id === 'lakes') {
      c.fillStyle = '#6a9a5a'; c.fillRect(18, 220, 184, 82);
      cone(c, 110, 222, 170, 130);
      c.fillStyle = '#3a8ab0'; ell(c, 40, 262, 18, 7); ell(c, 82, 280, 16, 6); ell(c, 120, 266, 20, 7); ell(c, 160, 284, 14, 5); ell(c, 186, 258, 12, 5);
      tag(c, 'five lakes', 110, 80);
    }
    c.restore();
  }
  function hash(i) { var h = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return h - Math.floor(h); }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1c2a24';
  var IX = { canyon: 238, uluru: 284, halong: 330, fuji: 376 }, IY = 86;
  var WX = { canyon: 222, uluru: 310, halong: 222, fuji: 310 }, WY = { canyon: 140, uluru: 140, halong: 206, fuji: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
    var f = lit ? t : 0, i;
    if (k === 'canyon') {
      canyon(c, x, y + 8, WW, WH - 8);
      c.fillStyle = '#3a8ab0'; c.fillRect(x + WW * 0.42, y + WH - 9, WW * 0.16, 9);
      if (lit) { nib(c, '#cfe8f4', 1.2); for (i = 0; i < 3; i++) { var o = (f * 12 + i * 3) % 9; sline(c, x + WW * 0.45, y + WH - 9 + o, x + WW * 0.55, y + WH - 9 + o); } }
    } else if (k === 'uluru') {
      var glow = lit ? 0.5 + 0.5 * Math.sin(f * 1.5) : 0;
      if (lit) { c.fillStyle = 'rgba(240,140,80,' + (0.5 * glow).toFixed(2) + ')'; c.fillRect(x, y, WW, WH); }
      c.fillStyle = SAND; c.fillRect(x, y + 44, WW, WH - 44);
      rock(c, x + WW / 2, y + 46, 70, 26, lit ? 'rgb(' + Math.round(200 + 30 * glow) + ',' + Math.round(80 - 20 * glow) + ',42)' : RED);
    } else if (k === 'halong') {
      c.fillStyle = SEA; c.fillRect(x, y + 40, WW, WH - 40);
      tower(c, x + 16, y + 46, 16, 36); tower(c, x + 66, y + 48, 18, 30); tower(c, x + 44, y + 44, 10, 22);
      var bx = x + 10 + (lit ? (f * 10) % 64 : 30);
      c.fillStyle = '#8a4a2a'; poly(c, [bx - 6, y + 52, bx + 6, y + 52, bx + 4, y + 55, bx - 4, y + 55]);
      c.fillStyle = '#c84a3a'; poly(c, [bx, y + 52, bx, y + 42, bx + 6, y + 50]);
    } else {
      c.fillStyle = '#6a9a5a'; c.fillRect(x, y + 50, WW, WH - 50);
      cone(c, x + WW / 2, y + 52, 74, 40);
      var cx = x + (lit ? (f * 8) % (WW + 30) - 15 : 60);
      c.fillStyle = 'rgba(255,255,255,0.9)'; circ(c, cx, y + 16, 6); circ(c, cx + 7, y + 14, 7); circ(c, cx + 14, y + 16, 5);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-landmarks', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef6f2'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { canyon: 'layers cut deep', uluru: 'red rock on a plain', halong: 'stone pillars in a bay', fuji: 'a cone with snow' };

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.fillStyle = SKY; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'canyon') { c.fillStyle = BANDS[0]; poly(c, [x - 15, y - 4, x - 4, y - 4, x - 2, y + 15, x - 15, y + 15]); poly(c, [x + 15, y - 4, x + 4, y - 4, x + 2, y + 15, x + 15, y + 15]); c.fillStyle = BANDS[4]; c.fillRect(x - 15, y + 4, 12, 3); c.fillRect(x + 3, y + 4, 12, 3); c.fillStyle = '#3a8ab0'; c.fillRect(x - 2, y + 10, 4, 6); }
    else if (k === 'uluru') { c.fillStyle = SAND; c.fillRect(x - 15, y + 5, 30, 12); rock(c, x, y + 6, 24, 11); }
    else if (k === 'halong') { c.fillStyle = SEA; c.fillRect(x - 15, y + 5, 30, 12); tower(c, x - 5, y + 7, 9, 18); tower(c, x + 6, y + 8, 8, 13); }
    else { c.fillStyle = '#6a9a5a'; c.fillRect(x - 15, y + 7, 30, 10); cone(c, x, y + 8, 28, 18); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Landmarks = GG.dr.kit('landmarks', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'landmarks', pre: 'qn', per: PER_DAY, order: order, qs: QS, facts: GG.LANDMARKS_FACTS, next: 'nextCard',
    intro: 'Here are four of the world\u2019s great natural landmarks, on four different continents. Each was shaped by the Earth in its own way.',
    q: 'Which landmark is the card about?',
    run: 'Off to see it\u2026', more: 'And a question about landmarks:',
    at: 'the landmarks board'
  });
  GG.tableBase(SET, { label: ['LANDMARKS', 'landmarks board'], prompt: ['Tap to look at four great landmarks', 'Tap to look at today\u2019s landmarks cards'], spot: [254, -1180, -300, 14, true, 2], key: 'landmarks', pre: 'qn', hint: 'Near here there is a landmarks board. Is each card about the Grand Canyon, Uluru, Ha Long Bay or Mount Fuji?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a snowy peak on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SKY; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#6a9a5a'; c.fillRect(-18, -22, 36, 6);
      cone(c, 0, -20, 30, 22);
    }], draw: ['qn-stage', GG.dr.scene(SET, 'screen-landmarks', BG, '#eef6f2', '#f6faf8', '#eef6f2', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
