/* Guin's Garden - v1.365: Dromedary, Bactrian, llama or alpaca?

   A camel cousins board: on the left of the card, a picture about one of
   four members of the camel family: the dromedary, with one hump (northern
   Africa and south-western Asia, the taller camel with short light hair,
   brought to Australia too), the Bactrian camel, with two (its shaggy
   winter coat, its freezing winters, the Gobi Desert), the llama, with
   ears shaped like bananas (the bigger of the Andes cousins, carrying a
   quarter of its weight, the Inca's silver) or the alpaca, with its soft,
   fine fleece (about 22 colours, the smallest the family that people keep,
   its two types); on the right, four little windows, where the card's one
   lights up in gold and comes to life. Each day three cards come up, one
   at a time, out of twelve, and she says which it is. The animal boards
   have whales, bears, big cats and seals, and a camel on the habitats
   board, but none on the camel family.
   Checked (December 2026):
   - San Diego Zoo Wildlife Alliance Library, "Camels" fact sheet: the
     Bactrian has two humps and the dromedary one; the humps are fibrous
     tissue and fat, not water; dromedaries stand 180 to 200 cm at the
     shoulder, Bactrians 160 to 180 cm; domestic Bactrians have long, dark
     hair and dromedaries short, light hair; long eyelashes keep blowing
     sand out of their eyes, and their nostrils can close.
   - National Geographic, "Arabian camel": one hump; northern Africa and
     south-western Asia, and introduced to Australia; domesticated for
     about 3,500 years; two rows of long eyelashes.
   - National Geographic, "Bactrian camel": the rocky deserts of Central
     and East Asia, the only truly wild herds in the Gobi Desert of China
     and Mongolia; summers over 100 F (38 C) and winters down to -20 F
     (-29 C); a thick, shaggy coat for winter, shed as it warms up.
   - Discover Wildlife, "Alpacas vs llamas": both from the Andes; llamas
     about 120 cm at the shoulder, with banana-shaped ears, used as pack
     animals; alpacas about 90 cm, kept mainly for their dense, soft
     fleece.
   - DesertUSA, "Llama": llamas carry 25 to 30% of their own weight for
     several miles.
   - PBS, Guns, Germs and Steel, "Llamas": domesticated more than 5,000
     years ago; the Inca used great numbers of them to carry silver ore
     from their mines; 15 to 20 miles (24 to 32 km) a day.
   - Smithsonian's National Zoo, "Alpaca": the smallest of the
     domesticated camelids, 45 to 90 kg; two types, the huacaya, with
     crimpy, woolly fleece, and the suri, with straight fleece that hangs
     towards the ground; about 22 basic fleece colours; they talk with a
     soft hum.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.camelids = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(44,40,32,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8805;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'dro', name: 'Dromedary', short: 'Dromedary', secret: 'One hump' },
    { id: 'bac', name: 'Bactrian camel', short: 'Bactrian', secret: 'Two humps' },
    { id: 'lla', name: 'Llama', short: 'Llama', secret: 'Banana-shaped ears' },
    { id: 'alp', name: 'Alpaca', short: 'Alpaca', secret: 'Soft, fine fleece' }
  ];
  var CARDS = [
    { id: 'africa', k: 'dro', name: 'Northern Africa', ask: 'It lives in northern Africa and south-western Asia, and people have kept it for about 3,500 years.',
      says: 'Dromedary! It has just one hump.' },
    { id: 'tall', k: 'dro', name: 'Short, light hair', ask: 'The taller of the two kinds of camel, up to 2 metres at the shoulder, with short, light-coloured hair.',
      says: 'Dromedary! Its hump is mostly fat, not water.' },
    { id: 'australia', k: 'dro', name: 'Taken to Australia', ask: 'People brought this one-humped camel all the way to Australia too.',
      says: 'Dromedary! It is also called the Arabian camel.' },
    { id: 'shaggy', k: 'bac', name: 'A shaggy winter coat', ask: 'It grows a thick, shaggy coat for the winter and sheds it as the weather warms up.',
      says: 'Bactrian camel! It has two humps.' },
    { id: 'freezing', k: 'bac', name: 'Freezing winters', ask: 'It lives in the rocky deserts of Central and East Asia, where winters can be as cold as \u221229 \u00b0C.',
      says: 'Bactrian camel! Its summers can be hotter than 38 \u00b0C.' },
    { id: 'gobi', k: 'bac', name: 'The Gobi Desert', ask: 'The only truly wild herds of this two-humped camel live in the Gobi Desert, in China and Mongolia.',
      says: 'Bactrian camel! Most others live with people.' },
    { id: 'taller', k: 'lla', name: 'The taller cousin', ask: 'Of the two cousins people keep in the Andes, this is the bigger one, about 120 centimetres tall at the shoulder.',
      says: 'Llama! Its long ears curve like bananas.' },
    { id: 'pack', k: 'lla', name: 'A heavy backpack', ask: 'It can carry about a quarter of its own weight on its back for several miles.',
      says: 'Llama! It can walk 24 to 32 kilometres in a day.' },
    { id: 'silver', k: 'lla', name: 'Inca silver', ask: 'The Inca used huge numbers of these animals to carry silver ore from their mines.',
      says: 'Llama! People have kept them for more than 5,000 years.' },
    { id: 'colours', k: 'alp', name: 'Twenty-two colours', ask: 'Its fleece grows naturally in about 22 basic colours.',
      says: 'Alpaca! It is kept mainly for its soft, warm fleece.' },
    { id: 'small', k: 'alp', name: 'Small and woolly', ask: 'It is the smallest member of the camel family that people keep, weighing about 45 to 90 kilograms.',
      says: 'Alpaca! It stands about 90 centimetres tall at the shoulder.' },
    { id: 'types', k: 'alp', name: 'Huacaya and suri', ask: 'There are two types: the huacaya, with woolly fleece, and the suri, whose fleece hangs down in long locks.',
      says: 'Alpaca! Almost all of them are huacayas.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'humps', q: 'How many humps does a Bactrian camel have?',
      opts: ['Two', 'One', 'Three'], right: 0,
      why: 'A Bactrian camel has two humps, and a dromedary has one.' },
    { id: 'inside', q: 'What is a camel\u2019s hump mostly made of?',
      opts: ['Fat', 'Water', 'Sand'], right: 0,
      why: 'A camel\u2019s hump is mostly fat, not water.' },
    { id: 'winter', q: 'What does a Bactrian camel grow for the winter?',
      opts: ['A thick, shaggy coat', 'Extra humps', 'Wings'], right: 0,
      why: 'It grows a thick, shaggy coat, and sheds it when the weather warms up.' },
    { id: 'where', q: 'Where do llamas and alpacas come from?',
      opts: ['The Andes mountains', 'The Himalayas, in Asia', 'The Sahara'], right: 0,
      why: 'Llamas and alpacas come from the Andes mountains of South America.' },
    { id: 'carry', q: 'About how much of its own weight can a llama carry?',
      opts: ['About a quarter', 'Twice its weight', 'Ten times its weight'], right: 0,
      why: 'A llama can carry 25 to 30 per cent of its own weight for several miles.' },
    { id: 'shades', q: 'About how many natural colours does alpaca fleece come in?',
      opts: ['About 22', 'Just 1', 'About 1,000'], right: 0,
      why: 'Alpaca fleece comes in about 22 basic colours.' },
    { id: 'lashes', q: 'What helps keep blowing sand out of a camel\u2019s eyes?',
      opts: ['Long eyelashes', 'Tiny umbrellas', 'Feathers'], right: 0,
      why: 'Camels have long eyelashes, and nostrils that can close, to keep out the sand.' },
    { id: 'kept', q: 'For how long have people kept llamas?',
      opts: ['More than 5,000 years', 'About 50 years', 'Only since the year 2000'], right: 0,
      why: 'People in the Andes have kept llamas for more than 5,000 years.' }
  ];
  GG.CAMELIDS_FACTS = [
    'There are two kinds of camel: the dromedary, with one hump, and the Bactrian camel, with two.',
    'A camel\u2019s hump is mostly fat, not water.',
    'Dromedaries live in northern Africa and south-western Asia, and people have kept them for about 3,500 years.',
    'Camels have long eyelashes to keep blowing sand out of their eyes, and nostrils that can close.',
    'Bactrian camels live in the rocky deserts of Central and East Asia, where winters can be as cold as \u221229 \u00b0C.',
    'A Bactrian camel grows a thick, shaggy coat for the winter and sheds it as the weather warms up.',
    'Llamas and alpacas come from the Andes mountains of South America, and they are cousins of camels.',
    'A llama can carry 25 to 30 per cent of its own weight for several miles, and walk 24 to 32 kilometres in a day.',
    'The Inca used huge numbers of llamas to carry silver ore from their mines.',
    'Alpacas are the smallest of the camel family that people keep. Their soft fleece comes in about 22 natural colours.',
    'There are two types of alpaca: the huacaya, with woolly fleece, and the suri, whose straight fleece hangs down towards the ground.',
    'Alpacas talk to each other with a soft hum.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2c2820';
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
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  function dunes(c, x, y, w, h, col) {
    c.fillStyle = col; c.beginPath(); c.moveTo(x, y + h);
    for (var i = 0; i <= w; i += 4) c.lineTo(x + i, y + Math.sin(i * 0.035) * 8 + Math.sin(i * 0.11) * 3);
    c.lineTo(x + w, y + h); c.closePath(); c.fill();
  }
  /* a camel facing right, standing on the line y; humps 1 or 2; walk moves
     its legs; shag adds a thick winter coat */
  function camel(c, x, y, s, humps, col, walk, shag) {
    var dark = shag ? '#5a3a1e' : 'rgba(0,0,0,0.25)', w = walk || 0, i;
    nib(c, col, 3.2 * s); c.lineCap = 'round';
    var legs = [[-13, 0.6], [-8, -0.6], [10, -0.6], [15, 0.6]];
    for (i = 0; i < 4; i++) { var lx = x + legs[i][0] * s, sw = Math.sin(w + i * Math.PI / 2) * 3 * s * (walk === undefined ? 0 : 1); sline(c, lx, y - 20 * s, lx + sw, y); }
    c.fillStyle = col; ell(c, x, y - 24 * s, 20 * s, 9 * s);
    if (humps === 1) ell(c, x - 1 * s, y - 32 * s, 11 * s, 9 * s);
    else { ell(c, x - 8 * s, y - 32 * s, 7 * s, 8 * s); ell(c, x + 7 * s, y - 32 * s, 7 * s, 8 * s); }
    nib(c, col, 5.5 * s); c.beginPath(); c.moveTo(x + 16 * s, y - 26 * s); c.quadraticCurveTo(x + 26 * s, y - 24 * s, x + 26 * s, y - 40 * s); c.stroke();
    c.fillStyle = col; ell(c, x + 30 * s, y - 42 * s, 7 * s, 4 * s, 0.15);
    c.fillStyle = '#1a1a1a'; circ(c, x + 30 * s, y - 44 * s, 1 * s);
    nib(c, col, 1.6 * s); sline(c, x - 20 * s, y - 25 * s, x - 23 * s, y - 15 * s);
    if (shag) {
      c.fillStyle = dark;
      if (humps === 2) { ell(c, x - 8 * s, y - 38 * s, 6 * s, 3.5 * s); ell(c, x + 7 * s, y - 38 * s, 6 * s, 3.5 * s); }
      ell(c, x + 23 * s, y - 28 * s, 4 * s, 7 * s); ell(c, x + 13 * s, y - 18 * s, 4 * s, 3 * s); ell(c, x - 11 * s, y - 18 * s, 4 * s, 3 * s);
    }
  }
  /* a llama or an alpaca facing right, standing on the line y */
  function lamoid(c, x, y, s, col, kind, walk) {
    var al = kind === 'alp', h = al ? 0.78 : 1, i;
    nib(c, col, (al ? 3.6 : 3) * s); c.lineCap = 'round';
    var legs = [[-11, 0], [-6, 1], [6, 1], [11, 0]];
    for (i = 0; i < 4; i++) { var lx = x + legs[i][0] * s, sw = walk === undefined ? 0 : Math.sin(walk + i * Math.PI / 2) * 2.5 * s; sline(c, lx, y - 16 * s * h, lx + sw, y); }
    c.fillStyle = col; ell(c, x, y - 20 * s * h, 15 * s, (al ? 10 : 8) * s);
    nib(c, col, (al ? 8 : 6) * s); sline(c, x + 11 * s, y - 24 * s * h, x + 14 * s, y - 44 * s * h);
    c.fillStyle = col; ell(c, x + 17 * s, y - 46 * s * h, 6 * s, 4 * s, 0.1);
    nib(c, col, 1.8 * s);
    if (al) { sline(c, x + 13 * s, y - 49 * s * h, x + 12 * s, y - 54 * s * h); sline(c, x + 16 * s, y - 49 * s * h, x + 16 * s, y - 54 * s * h); }
    else { c.beginPath(); c.moveTo(x + 13 * s, y - 49 * s); c.quadraticCurveTo(x + 9 * s, y - 55 * s, x + 12 * s, y - 59 * s); c.moveTo(x + 16 * s, y - 49 * s); c.quadraticCurveTo(x + 13 * s, y - 56 * s, x + 17 * s, y - 59 * s); c.stroke(); }
    c.fillStyle = '#1a1a1a'; circ(c, x + 18 * s, y - 47 * s * h, 1 * s);
    if (al) {
      c.fillStyle = col;
      for (i = 0; i < 9; i++) { var a = Math.PI + i * Math.PI / 8; circ(c, x + Math.cos(a) * 14 * s, y - 20 * s * h + Math.sin(a) * 9 * s, 3 * s); }
      circ(c, x + 15 * s, y - 52 * s * h, 3.4 * s);
    }
  }
  function sun(c, x, y, r) { c.fillStyle = '#ffe07a'; circ(c, x, y, r); }
  function snow(c, x0, y0, w, h, n, t) {
    c.fillStyle = 'rgba(255,255,255,0.9)';
    for (var i = 0; i < n; i++) { var fx = x0 + ((i * 41 + 7) % w), fy = y0 + (((i * 29 + 5) + t * 14) % h); circ(c, fx + Math.sin(t + i) * 2, fy, 1.4); }
  }
  function peaks(c, x, y, w, base, col, snowy) {
    c.fillStyle = col; c.beginPath(); c.moveTo(x, base); c.lineTo(x + w * 0.2, y + 20); c.lineTo(x + w * 0.38, y + 8); c.lineTo(x + w * 0.6, y + 30); c.lineTo(x + w * 0.8, y); c.lineTo(x + w, y + 24); c.lineTo(x + w, base); c.closePath(); c.fill();
    if (snowy) { c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(x + w * 0.74, y + 8); c.lineTo(x + w * 0.8, y); c.lineTo(x + w * 0.86, y + 8); c.closePath(); c.fill(); c.beginPath(); c.moveTo(x + w * 0.33, y + 13); c.lineTo(x + w * 0.38, y + 8); c.lineTo(x + w * 0.43, y + 13); c.closePath(); c.fill(); }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'africa') {
      backdrop(c, 18, 54, 184, 248, '#8ac8ec', '#f4e8c8');
      sun(c, 166, 92, 16);
      dunes(c, 18, 226, 184, 76, '#e8c47a'); dunes(c, 18, 250, 184, 52, '#d8a85a');
      camel(c, 104, 262, 2.1, 1, '#c8955a');
      tag(c, 'northern Africa', 110, 282);
    } else if (id === 'tall') {
      backdrop(c, 18, 54, 184, 248, '#8ac8ec', '#f4e8c8');
      dunes(c, 18, 258, 184, 44, '#e8c47a');
      camel(c, 98, 276, 2.3, 1, '#d8b080');
      nib(c, '#5a4206', 2.4); sline(c, 186, 276, 186, 102); for (i = 0; i <= 4; i++) sline(c, 180, 276 - i * 43, 192, 276 - i * 43);
      tag(c, 'up to 2 metres tall', 104, 80);
    } else if (id === 'australia') {
      backdrop(c, 18, 54, 184, 248, '#7ab8e8', '#e8d8c0');
      rect(c, '#c86a3a', 18, 230, 184, 72);
      c.fillStyle = '#9a4a2a'; c.beginPath(); c.moveTo(118, 232); c.quadraticCurveTo(150, 186, 196, 232); c.closePath(); c.fill();
      for (i = 0; i < 5; i++) { c.fillStyle = '#7a8a4a'; ell(c, 30 + i * 38, 246 + (i % 2) * 14, 9, 5); }
      camel(c, 76, 268, 1.9, 1, '#c8955a');
      tag(c, 'in Australia too', 110, 82);
    } else if (id === 'shaggy') {
      backdrop(c, 18, 54, 184, 248, '#a8b8c8', '#e8eef2');
      rect(c, '#f4f6f8', 18, 250, 184, 52);
      camel(c, 100, 262, 2.1, 2, '#8a5a32', undefined, true);
      snow(c, 18, 54, 184, 190, 34, 2);
      tag(c, 'shaggy for winter', 110, 282);
    } else if (id === 'freezing') {
      backdrop(c, 18, 54, 184, 248, '#b8c8d8', '#e8eef2');
      rect(c, '#d8d0c0', 18, 250, 184, 52);
      camel(c, 84, 266, 1.8, 2, '#8a5a32', undefined, true);
      /* a thermometer, very cold */
      c.fillStyle = '#ffffff'; rr(c, 166, 96, 18, 130, 9); c.fillStyle = '#3a7ad8'; circ(c, 175, 220, 10); c.fillRect(171, 196, 8, 26);
      nib(c, '#5a4206', 1.6); for (i = 0; i < 6; i++) sline(c, 168, 106 + i * 18, 174, 106 + i * 18);
      tag(c, 'down to \u221229 \u00b0C', 104, 80);
    } else if (id === 'gobi') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#ece0c4');
      peaks(c, 18, 150, 184, 236, '#9a8a7a', true);
      rect(c, '#c8b48a', 18, 232, 184, 70);
      for (i = 0; i < 7; i++) { c.fillStyle = '#9a8468'; ell(c, 30 + i * 28, 250 + (i % 3) * 10, 6, 3); }
      camel(c, 110, 278, 1.8, 2, '#a87848');
      tag(c, 'the Gobi Desert', 110, 82);
    } else if (id === 'taller') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e4f0e4');
      peaks(c, 18, 140, 184, 240, '#8a9aa8', true);
      rect(c, '#8ab86a', 18, 236, 184, 66);
      lamoid(c, 92, 270, 2.6, '#f4ecdc', 'lla');
      nib(c, '#5a4206', 2.4); sline(c, 180, 270, 180, 118); sline(c, 174, 118, 186, 118); sline(c, 174, 270, 186, 270);
      tag(c, 'about 120 cm tall', 110, 82);
    } else if (id === 'pack') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e4f0e4');
      peaks(c, 18, 130, 184, 240, '#8a9aa8', true);
      rect(c, '#8ab86a', 18, 236, 184, 66);
      lamoid(c, 100, 272, 2.6, '#a87848', 'lla');
      c.fillStyle = '#c84a4a'; rr(c, 72, 196, 24, 22, 4); rr(c, 100, 196, 24, 22, 4);
      c.fillStyle = '#e8c44a'; c.fillRect(72, 204, 52, 4);
      tag(c, 'a quarter of its weight', 110, 82);
    } else if (id === 'silver') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e8ece4');
      peaks(c, 18, 110, 184, 230, '#7a8a98', true);
      c.fillStyle = '#b8a888'; c.beginPath(); c.moveTo(18, 302); c.lineTo(18, 250); c.lineTo(202, 210); c.lineTo(202, 302); c.closePath(); c.fill();
      lamoid(c, 60, 262, 1.4, '#f4ecdc', 'lla'); lamoid(c, 112, 252, 1.4, '#a87848', 'lla'); lamoid(c, 164, 240, 1.4, '#5a4a3a', 'lla');
      c.fillStyle = '#c8ccd4'; [60, 112, 164].forEach(function (bx, k) { rr(c, bx - 9, [262, 252, 240][k] - 34, 18, 10, 3); });
      tag(c, 'silver from the mines', 110, 282);
    } else if (id === 'colours') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e4f0e4');
      rect(c, '#8ab86a', 18, 214, 184, 88);
      var cols = ['#f8f4ec', '#e8d4b0', '#c89a6a', '#8a5a3a', '#5a4a42', '#2a2624', '#b8aca4', '#d8b890'];
      for (i = 0; i < 4; i++) lamoid(c, 42 + i * 46, 196, 0.95, cols[i], 'alp');
      for (i = 0; i < 4; i++) lamoid(c, 42 + i * 46, 262, 0.95, cols[i + 4], 'alp');
      tag(c, 'about 22 colours', 110, 282);
    } else if (id === 'small') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e4f0e4');
      rect(c, '#8ab86a', 18, 240, 184, 62);
      lamoid(c, 96, 268, 2.6, '#e8d4b0', 'alp');
      tag(c, '45 to 90 kg', 110, 82);
    } else if (id === 'types') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e4f0e4');
      rect(c, '#8ab86a', 18, 240, 184, 62);
      lamoid(c, 58, 262, 1.7, '#f4ecdc', 'alp');
      lamoid(c, 146, 262, 1.7, '#c89a6a', 'alp');
      /* the suri's long hanging locks */
      nib(c, '#a87848', 2.4); for (i = 0; i < 9; i++) { var lx = 126 + i * 5; c.beginPath(); c.moveTo(lx, 222); c.quadraticCurveTo(lx + 2, 236, lx, 248); c.stroke(); }
      c.fillStyle = '#c89a6a'; ell(c, 146, 230, 26, 10);
      tag(c, 'two types', 110, 82);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2c2820';
  var IX = { dro: 238, bac: 284, lla: 330, alp: 376 }, IY = 86;
  var WX = { dro: 222, bac: 310, lla: 222, alp: 310 }, WY = { dro: 140, bac: 140, lla: 206, alp: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? t : 0;
    if (k === 'dro') {
      /* a dromedary walks across the dunes */
      backdrop(c, x, y, WW, WH, '#8ac8ec', '#f4e8c8');
      dunes(c, x, y + 44, WW, 18, '#e8c47a');
      var dx = x + ((lit ? tt * 10 : 40) % (WW + 40)) - 20;
      camel(c, dx, y + 56, 0.75, 1, '#c8955a', lit ? tt * 5 : 0);
    } else if (k === 'bac') {
      /* snow falls on a Bactrian camel in its winter coat */
      backdrop(c, x, y, WW, WH, '#a8b8c8', '#e8eef2');
      rect(c, '#f4f6f8', x, y + 50, WW, 12);
      camel(c, x + 38, y + 56, 0.75, 2, '#8a5a32', undefined, true);
      snow(c, x, y, WW, WH - 8, 14, tt);
    } else if (k === 'lla') {
      /* a llama with its packs climbs a mountain path */
      backdrop(c, x, y, WW, WH, '#a8d0ec', '#e4f0e4');
      peaks(c, x, y + 10, WW, y + 40, '#8a9aa8', true);
      c.fillStyle = '#b8a888'; c.beginPath(); c.moveTo(x, y + WH); c.lineTo(x, y + 58); c.lineTo(x + WW, y + 42); c.lineTo(x + WW, y + WH); c.closePath(); c.fill();
      var f = lit ? (tt * 0.12) % 1 : 0.4, lx = x - 6 + f * (WW + 12), ly = y + 58 - f * 16;
      lamoid(c, lx, ly, 0.6, '#a87848', 'lla', lit ? tt * 6 : undefined);
      c.fillStyle = '#c84a4a'; rr(c, lx - 6, ly - 17, 12, 5, 1.5);
    } else {
      /* an alpaca hums softly in its field */
      backdrop(c, x, y, WW, WH, '#a8d0ec', '#e4f0e4');
      rect(c, '#8ab86a', x, y + 46, WW, 16);
      lamoid(c, x + 34, y + 56, 0.72, '#e8d4b0', 'alp');
      nib(c, 'rgba(90,66,6,0.8)', 1.4);
      for (var i = 0; i < 3; i++) { var ph = lit ? ((tt * 0.8 + i / 3) % 1) : i / 3, r = 4 + ph * 12; c.globalAlpha = (lit ? 1 - ph : 0.6) * c.globalAlpha; c.beginPath(); c.arc(x + 48, y + 20, r, -0.9, 0.2); c.stroke(); c.globalAlpha = lit ? 1 : 0.6; }
    }
    c.restore();
  }
  var SAY = { dro: 'one hump', bac: 'two humps', lla: 'banana ears', alp: 'soft fleece' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-camelids', BG, 0.6, function (e2) {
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

  /* the key at the side: a little sign for each */
  function sign(c, k, x, y) {
    c.fillStyle = '#f6f0e0'; circ(c, x, y, 15);
    c.fillStyle = INK;
    if (k === 'dro') { c.beginPath(); c.ellipse(x, y + 4, 11, 9, 0, Math.PI, TAU); c.closePath(); c.fill(); }
    else if (k === 'bac') { c.beginPath(); c.ellipse(x - 5, y + 4, 6, 9, 0, Math.PI, TAU); c.closePath(); c.fill(); c.beginPath(); c.ellipse(x + 5, y + 4, 6, 9, 0, Math.PI, TAU); c.closePath(); c.fill(); }
    else if (k === 'lla') { nib(c, INK, 3); c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 4, y + 8); c.quadraticCurveTo(x - 10, y - 2, x - 5, y - 10); c.moveTo(x + 4, y + 8); c.quadraticCurveTo(x - 2, y - 2, x + 5, y - 10); c.stroke(); }
    else { for (var i = 0; i < 6; i++) { var a = i * TAU / 6; circ(c, x + Math.cos(a) * 6, y + Math.sin(a) * 6, 4); } circ(c, x, y, 4); }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which animal is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Camelids = GG.dr.kit('camelids', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'camelids', pre: 'ql', per: PER_DAY, order: order, qs: QS, facts: GG.CAMELIDS_FACTS, next: 'nextCard',
    intro: 'Here are four members of the camel family.',
    q: 'Which animal is it?',
    run: 'Off to find out\u2026', more: 'And a question about the camel family:',
    at: 'the camel cousins board'
  });
  GG.tableBase(SET, { label: ['CAMEL COUSINS', 'camel cousins board'], prompt: ['Tap to look at four members of the camel family', 'Tap to look at today\u2019s camel cousins cards'], spot: [292, -1180, 300, 14, true, 2], key: 'camelids', pre: 'ql', hint: 'Near here there is a camel cousins board. Is each card about a dromedary, a Bactrian camel, a llama or an alpaca?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a camel's hump on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2c2820'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#ffd84a'; c.beginPath(); c.ellipse(-4, -24, 12, 14, 0, Math.PI, TAU); c.closePath(); c.fill();
      c.fillRect(6, -40, 4, 16); c.beginPath(); c.ellipse(10, -41, 5, 3, 0, 0, TAU); c.fill();
    }], draw: ['ql-stage', GG.dr.scene(SET, 'screen-camelids', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
