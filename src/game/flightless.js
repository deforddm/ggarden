/* Guin's Garden - v1.304: Ostrich, emu, penguin or kiwi?

   A flightless bird board: on the left of the card, a picture of one of
   four birds that cannot fly, like an ostrich sprinting across the
   grass, an emu father sitting on his eggs, emperor penguins huddled in a
   storm or a kiwi out at night; on the right, a dark board with the four
   birds standing side by side, drawn to the same scale against a ruler
   in metres. Each day three cards come up, one at a time, out of twelve,
   and she says which bird the card is about: an ostrich, an emu, a
   penguin or a kiwi. Then that bird lights up in gold, with how tall the
   tallest of its kind can stand. The sea life board has a penguin, but no
   other table compares the birds that cannot fly.
   Every fact was checked (December 2026):
   - Smithsonian's National Zoo, "How fast is an ostrich? And more fun
     facts": the common ostrich is the largest living bird in the world;
     adults can measure up to 9 feet tall; ostriches are the fastest
     running birds in the world, sprinting up to 43 mph; emus have three
     toes on each foot, while an ostrich has only two; an average ostrich
     egg weighs about as much as two dozen chicken eggs and is about 6
     inches long; both ostrich species live in Africa.
   - PBS Nature, "Ostrich fact sheet": ostriches have the largest eye of
     any land animal; two clawed toes; ostriches are native to Africa.
   - Australian Museum, "Emu": height 150 to 190 cm; Australia's largest
     native bird and the second largest in the world after the ostrich;
     found throughout the mainland; the female lays large bluish-green
     eggs and leaves the male to incubate them for about eight weeks;
     capable of running up to 50 km per hour; small wings.
   - Department of the Prime Minister and Cabinet, Australian Symbols,
     "Commonwealth Coat of Arms": the kangaroo and emu support the shield.
   - Australian Antarctic Division, "Emperor penguin": the largest of the
     18 penguin species; the only animals that breed during the Antarctic
     winter; only the males incubate, shuffling with the egg on their
     feet; huddling cuts heat loss by as much as 50%; the deepest dive
     recorded was to 565 metres.
   - Woods Hole Oceanographic Institution, "Fascinating facts about
     emperor penguins": they stand up to 1.2 metres tall; the males cradle
     the eggs on top of their feet, under a fold of skin called a brood
     pouch.
   - Te Ara, the Encyclopedia of New Zealand, "Kiwi": the flightless,
     nocturnal kiwi; feathers more like shaggy hair, lacking the barbs of
     most feathers; nostrils at the tip of the beak; the eggs are about a
     fifth of the female's weight in most species; five species; 25 cm
     (little spotted kiwi) to 45 cm (great spotted kiwi) tall; in the 20th
     century the kiwi began to represent the nation.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.flightless = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,26,18,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6975;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ostrich', name: 'Ostrich', short: 'Ostrich', secret: 'Tallest, from Africa' },
    { id: 'emu', name: 'Emu', short: 'Emu', secret: 'Tall, from Australia' },
    { id: 'penguin', name: 'Penguin', short: 'Penguin', secret: 'Swims in icy seas' },
    { id: 'kiwi', name: 'Kiwi', short: 'Kiwi', secret: 'Small, New Zealand' }
  ];
  var CARDS = [
    { id: 'tallest', k: 'ostrich', name: 'The tallest bird', ask: 'It is the largest bird alive today, and it can stand up to 9 feet (2.7 m) tall.',
      says: 'Ostrich! The common ostrich is the largest living bird in the world.' },
    { id: 'toes', k: 'ostrich', name: 'Just two toes', ask: 'Its long, strong legs end in feet with only two toes each.',
      says: 'Ostrich! An ostrich has only two toes on each foot, and an emu has three.' },
    { id: 'sprint', k: 'ostrich', name: 'A 43 mph sprint', ask: 'It is the fastest running bird in the world, sprinting at up to 43 miles an hour (about 69 km/h).',
      says: 'Ostrich! Ostriches are the fastest running birds in the world.' },
    { id: 'arms', k: 'emu', name: 'On a coat of arms', ask: 'Beside a kangaroo, it holds up the shield on its country\u2019s coat of arms.',
      says: 'Emu! A kangaroo and an emu hold up the shield on Australia\u2019s coat of arms.' },
    { id: 'dad', k: 'emu', name: 'Dad keeps them warm', ask: 'The mother lays big bluish-green eggs, and the father keeps them warm for about eight weeks.',
      says: 'Emu! The father emu keeps the eggs warm for about eight weeks.' },
    { id: 'second', k: 'emu', name: 'Second biggest bird', ask: 'It is the biggest bird in its own country, and the second biggest in the world.',
      says: 'Emu! The emu is Australia\u2019s largest native bird, and the second largest in the world after the ostrich.' },
    { id: 'winter', k: 'penguin', name: 'Breeding in winter', ask: 'It is the only animal that raises its young through the long, dark Antarctic winter.',
      says: 'Penguin! Emperor penguins are the only animals that breed during the Antarctic winter.' },
    { id: 'feet', k: 'penguin', name: 'An egg on his feet', ask: 'The father holds the egg on top of his feet, under a warm fold of skin.',
      says: 'Penguin! A father emperor penguin keeps the egg on his feet, under a fold of skin called a brood pouch.' },
    { id: 'huddle', k: 'penguin', name: 'Huddled in a storm', ask: 'Packed tightly together against the icy wind, they lose as little as half as much heat.',
      says: 'Penguin! Huddling together cuts the heat emperor penguins lose by as much as half.' },
    { id: 'night', k: 'kiwi', name: 'Out at night', ask: 'It rests through the day and comes out among the ferns at night.',
      says: 'Kiwi! Kiwi are nocturnal: they are busy at night.' },
    { id: 'hair', k: 'kiwi', name: 'Feathers like hair', ask: 'Its feathers are more like shaggy hair, without the little barbs most feathers have.',
      says: 'Kiwi! A kiwi\u2019s feathers are more like shaggy hair than feathers.' },
    { id: 'egg', k: 'kiwi', name: 'A fifth of Mum', ask: 'In most kinds, the mother\u2019s egg weighs about a fifth as much as she does.',
      says: 'Kiwi! A kiwi\u2019s egg is about a fifth of its mother\u2019s weight, enormous for her size.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'where', q: 'Where do emus live in the wild?',
      opts: ['Australia', 'Antarctica', 'New Zealand'], right: 0,
      why: 'Emus live only in Australia, all over the mainland.' },
    { id: 'toes', q: 'How many toes does an ostrich have on each foot?',
      opts: ['Two', 'Five', 'Ten'], right: 0,
      why: 'An ostrich has only two toes on each foot, and an emu has three.' },
    { id: 'egg', q: 'Who keeps an emperor penguin\u2019s egg warm?',
      opts: ['The father', 'The mother', 'Nobody'], right: 0,
      why: 'The father holds the egg on his feet, under a fold of skin called a brood pouch.' },
    { id: 'night', q: 'When are kiwi busy?',
      opts: ['At night', 'At noon', 'Only in summer'], right: 0,
      why: 'Kiwi are nocturnal: they come out at night.' },
    { id: 'largest', q: 'Which is the largest living bird?',
      opts: ['The ostrich', 'The emu', 'The kiwi'], right: 0,
      why: 'The common ostrich is the largest living bird. The emu comes second.' },
    { id: 'warm', q: 'What helps emperor penguins keep warm in a winter storm?',
      opts: ['Huddling together', 'Flying north', 'Digging a burrow'], right: 0,
      why: 'Huddling together cuts the heat they lose by as much as half. They cannot fly at all.' },
    { id: 'symbol', q: 'Which country has the kiwi as its symbol?',
      opts: ['New Zealand', 'Australia', 'Egypt'], right: 0,
      why: 'In the 20th century the kiwi came to stand for New Zealand.' },
    { id: 'nose', q: 'Where are a kiwi\u2019s nostrils?',
      opts: ['At the tip of its beak', 'On top of its head', 'Under its wings'], right: 0,
      why: 'A kiwi\u2019s nostrils are at the very tip of its long beak.' }
  ];
  GG.FLIGHTLESS_FACTS = [
    'Ostriches, emus, penguins and kiwi are all birds that cannot fly.',
    'The common ostrich is the largest living bird. It can stand up to 9 feet (2.7 m) tall.',
    'Ostriches live in Africa. They are the fastest running birds in the world, and they have only two toes on each foot.',
    'An ostrich egg is about 6 inches (15 cm) long, and weighs about as much as two dozen chicken eggs.',
    'The emu lives only in Australia. It is 150 to 190 cm tall, the second largest bird in the world, and it can run at up to 50 km an hour.',
    'A mother emu lays big bluish-green eggs, and the father keeps them warm for about eight weeks.',
    'The emperor penguin is the largest of the 18 kinds of penguin, standing up to 1.2 m tall. It is the only animal that breeds in the Antarctic winter.',
    'The deepest dive an emperor penguin has been seen to make went down 565 metres.',
    'Kiwi are birds of New Zealand, from 25 to 45 cm tall. They come out at night, their feathers are like shaggy hair, and their nostrils are at the tip of their beak.'
  ];

  /* ---------- small drawings ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function limb(c, col, w, x1, y1, x2, y2, x3, y3) { nib(c, col, w); c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(x2, y2, x3, y3); c.stroke(); }
  /* each bird standing on y, facing right, h px tall to the top of its head */
  function ostrich(c, x, y, h, body, skin) {
    var u = h / 100;
    nib(c, skin, Math.max(1.2, 3.2 * u)); sline(c, x - 4 * u, y - 52 * u, x - 7 * u, y); sline(c, x + 4 * u, y - 52 * u, x + 6 * u, y);
    sline(c, x - 7 * u, y, x - 1 * u, y); sline(c, x + 6 * u, y, x + 12 * u, y);
    c.fillStyle = body; ell(c, x - 2 * u, y - 60 * u, 21 * u, 13 * u);
    c.fillStyle = '#f4f0e8'; ell(c, x - 21 * u, y - 63 * u, 6 * u, 7 * u); ell(c, x - 6 * u, y - 64 * u, 10 * u, 5 * u);
    limb(c, skin, Math.max(1.2, 4 * u), x + 13 * u, y - 66 * u, x + 18 * u, y - 80 * u, x + 15 * u, y - 94 * u);
    c.fillStyle = skin; circ(c, x + 16 * u, y - 95 * u, 4 * u);
    c.beginPath(); c.moveTo(x + 18 * u, y - 97 * u); c.lineTo(x + 25 * u, y - 94 * u); c.lineTo(x + 18 * u, y - 92 * u); c.fill();
    c.fillStyle = '#201814'; circ(c, x + 17 * u, y - 96 * u, 1.1 * u);
  }
  function emu(c, x, y, h, body, neck) {
    var u = h / 100, i;
    nib(c, '#7a7a80', Math.max(1.4, 4 * u)); sline(c, x - 4 * u, y - 46 * u, x - 6 * u, y); sline(c, x + 5 * u, y - 46 * u, x + 7 * u, y);
    nib(c, '#7a7a80', Math.max(1, 2 * u)); sline(c, x - 6 * u, y, x + 1 * u, y); sline(c, x + 7 * u, y, x + 14 * u, y);
    c.fillStyle = body; ell(c, x - 2 * u, y - 58 * u, 23 * u, 17 * u);
    nib(c, 'rgba(0,0,0,0.25)', Math.max(1, 1.6 * u));
    for (i = 0; i < 6; i++) sline(c, x - 18 * u + i * 6 * u, y - 52 * u, x - 20 * u + i * 6 * u, y - 44 * u);
    limb(c, neck, Math.max(1.4, 5 * u), x + 14 * u, y - 64 * u, x + 20 * u, y - 78 * u, x + 16 * u, y - 92 * u);
    c.fillStyle = '#3a3430'; circ(c, x + 17 * u, y - 94 * u, 5 * u);
    c.beginPath(); c.moveTo(x + 20 * u, y - 96 * u); c.lineTo(x + 27 * u, y - 94 * u); c.lineTo(x + 20 * u, y - 92 * u); c.fill();
    c.fillStyle = '#e8d8b0'; circ(c, x + 18 * u, y - 95 * u, 1.1 * u);
  }
  function penguin(c, x, y, h, back, front) {
    var u = h / 100;
    c.fillStyle = '#e07830'; ell(c, x - 6 * u, y - 2 * u, 7 * u, 3 * u); ell(c, x + 8 * u, y - 2 * u, 7 * u, 3 * u);
    c.fillStyle = back; ell(c, x, y - 46 * u, 21 * u, 45 * u); circ(c, x + 2 * u, y - 87 * u, 12 * u);
    c.fillStyle = front; ell(c, x + 6 * u, y - 42 * u, 13 * u, 37 * u);
    c.fillStyle = '#f0c040'; ell(c, x + 9 * u, y - 70 * u, 9 * u, 6 * u);
    c.fillStyle = '#f0a020'; ell(c, x + 9 * u, y - 85 * u, 4 * u, 6 * u);
    nib(c, '#e07830', Math.max(1, 2.2 * u)); sline(c, x + 12 * u, y - 89 * u, x + 22 * u, y - 86 * u);
    c.fillStyle = back; c.save(); c.translate(x - 12 * u, y - 52 * u); c.rotate(0.25); ell(c, 0, 0, 6 * u, 24 * u); c.restore();
    c.fillStyle = '#f4f4f0'; circ(c, x + 6 * u, y - 89 * u, 1.4 * u);
  }
  function kiwi(c, x, y, h, body, hairs) {
    var u = h / 100, i;
    nib(c, '#c8a878', Math.max(1.2, 6 * u)); sline(c, x - 12 * u, y - 18 * u, x - 14 * u, y); sline(c, x + 8 * u, y - 18 * u, x + 10 * u, y);
    c.fillStyle = body; ell(c, x - 4 * u, y - 52 * u, 42 * u, 38 * u); circ(c, x + 32 * u, y - 70 * u, 15 * u);
    if (hairs) {
      nib(c, 'rgba(40,24,10,0.45)', Math.max(1, 1.8 * u));
      for (i = 0; i < 26; i++) {
        var a = Math.PI * (0.95 + i * 0.045), r = 36 * u, hx = x - 4 * u + Math.cos(a) * r, hy = y - 52 * u + Math.sin(a) * r * 0.9;
        sline(c, hx, hy, hx + Math.cos(a + 0.6) * 9 * u, hy + Math.sin(a + 0.6) * 9 * u);
      }
    }
    limb(c, '#e8d8a8', Math.max(1.2, 4 * u), x + 44 * u, y - 72 * u, x + 70 * u, y - 60 * u, x + 82 * u, y - 24 * u);
    c.fillStyle = '#100c08'; circ(c, x + 36 * u, y - 74 * u, 2.2 * u);
  }
  function chick(c, x, y, s) {
    c.fillStyle = '#9aa0a8'; ell(c, x, y - 14 * s, 10 * s, 14 * s);
    c.fillStyle = '#1c2028'; circ(c, x + 1 * s, y - 30 * s, 7 * s);
    c.fillStyle = '#f4f4f0'; ell(c, x + 3 * s, y - 29 * s, 4 * s, 4.5 * s);
  }
  function stars(c, n, seed) {
    c.fillStyle = 'rgba(255,255,240,0.85)';
    for (var i = 0; i < n; i++) { var a = (i * 97 + seed * 31) % 173, b = (i * 53 + seed * 17) % 101; circ(c, 24 + a, 60 + b, (i % 3) ? 1.2 : 1.8); }
  }
  function fern(c, x, y, len, ang, col) {
    nib(c, col, 2); var ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len; sline(c, x, y, ex, ey);
    for (var i = 1; i < 8; i++) {
      var t = i / 8, px = x + (ex - x) * t, py = y + (ey - y) * t, l = (1 - t) * len * 0.32;
      sline(c, px, py, px + Math.cos(ang - 1.2) * l, py + Math.sin(ang - 1.2) * l);
      sline(c, px, py, px + Math.cos(ang + 1.2) * l, py + Math.sin(ang + 1.2) * l);
    }
  }
  var LOOK = {
    tallest: '#f4dca0', toes: '#e8cf98', sprint: '#f0d898', arms: '#cfe0ee', dad: '#d8c8a0', second: '#a8d0ec',
    winter: '#1a2440', feet: '#c8dcec', huddle: '#b8cce0', night: '#14281e', hair: '#d8c8a8', egg: '#cfe0c4'
  };

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x;
    if (id === 'tallest') {
      /* an ostrich on the grassland, with a flat-topped tree */
      c.fillStyle = '#c8a860'; c.fillRect(18, 262, 184, 40);
      nib(c, '#6a4a2a', 4); sline(c, 46, 262, 50, 150);
      c.fillStyle = '#5a7a3a'; ell(c, 50, 146, 30, 9);
      ostrich(c, 112, 290, 222, '#2a2622', '#d8a898');
    } else if (id === 'toes') {
      /* one foot up close: a big toe with a claw, and a small one */
      c.fillStyle = '#d8b878'; c.fillRect(18, 250, 184, 52);
      c.fillStyle = '#d0a090'; c.fillRect(98, 54, 30, 180);
      nib(c, 'rgba(90,50,40,0.25)', 2); for (i = 0; i < 9; i++) { c.beginPath(); c.arc(113 + (i % 2 ? 6 : -6), 66 + i * 18, 8, 0.2, Math.PI - 0.2); c.stroke(); }
      c.fillStyle = '#d0a090'; ell(c, 113, 238, 24, 18);
      c.save(); c.translate(150, 258); c.rotate(0.12); ell(c, 0, 0, 44, 15); c.restore();
      c.fillStyle = '#3a2a22'; c.beginPath(); c.moveTo(190, 258); c.lineTo(202, 264); c.lineTo(189, 268); c.fill();
      c.fillStyle = '#c89888'; c.save(); c.translate(80, 254); c.rotate(-0.25); ell(c, 0, 0, 22, 9); c.restore();
      nib(c, 'rgba(90,50,40,0.35)', 2); for (i = 0; i < 4; i++) sline(c, 128 + i * 14, 250, 130 + i * 14, 266);
    } else if (id === 'sprint') {
      /* running flat out, legs stretched, dust behind */
      c.fillStyle = '#c8a860'; c.fillRect(18, 262, 184, 40);
      c.fillStyle = 'rgba(200,170,110,0.7)'; circ(c, 40, 256, 12); circ(c, 58, 260, 9); circ(c, 28, 248, 8);
      nib(c, 'rgba(120,90,50,0.55)', 3); for (i = 0; i < 4; i++) sline(c, 24, 140 + i * 22, 58, 140 + i * 22);
      nib(c, '#d8a898', 6); sline(c, 112, 190, 82, 262); sline(c, 120, 190, 162, 250);
      sline(c, 82, 262, 96, 264); sline(c, 162, 250, 174, 256);
      c.fillStyle = '#2a2622'; c.save(); c.translate(116, 176); c.rotate(-0.15); ell(c, 0, 0, 44, 24); c.restore();
      c.fillStyle = '#f4f0e8'; ell(c, 76, 172, 13, 12); ell(c, 108, 166, 20, 9);
      limb(c, '#d8a898', 8, 146, 160, 166, 130, 172, 98);
      c.fillStyle = '#d8a898'; circ(c, 176, 94, 8); c.beginPath(); c.moveTo(180, 90); c.lineTo(198, 96); c.lineTo(180, 100); c.fill();
      c.fillStyle = '#201814'; circ(c, 178, 92, 2);
    } else if (id === 'arms') {
      /* a shield held up by a kangaroo and an emu, on a grassy mound, a star above */
      c.fillStyle = '#7aa850'; c.beginPath(); c.moveTo(18, 302); c.quadraticCurveTo(110, 236, 202, 302); c.fill();
      c.fillStyle = '#e8b020';
      c.beginPath(); for (i = 0; i < 14; i++) { var a = -Math.PI / 2 + i * Math.PI / 7, r = i % 2 ? 8 : 18; c.lineTo(110 + Math.cos(a) * r, 92 + Math.sin(a) * r); } c.closePath(); c.fill();
      c.fillStyle = '#f4e8c8'; c.beginPath(); c.moveTo(80, 120); c.lineTo(140, 120); c.lineTo(140, 186); c.quadraticCurveTo(110, 222, 80, 186); c.closePath(); c.fill();
      c.fillStyle = '#c84a3a'; c.fillRect(80, 120, 30, 32); c.fillStyle = '#3a5aa0'; c.fillRect(110, 152, 30, 34);
      nib(c, '#e8b020', 4); c.beginPath(); c.moveTo(80, 120); c.lineTo(140, 120); c.lineTo(140, 186); c.quadraticCurveTo(110, 222, 80, 186); c.closePath(); c.stroke();
      /* the kangaroo, on the left, facing the shield */
      c.fillStyle = '#a8683a'; limb(c, '#a8683a', 8, 46, 236, 26, 258, 22, 286);
      ell(c, 52, 200, 15, 30); circ(c, 60, 160, 9); ell(c, 54, 150, 3, 8); ell(c, 62, 149, 3, 8);
      c.beginPath(); c.moveTo(64, 156); c.lineTo(74, 162); c.lineTo(64, 168); c.fill();
      ell(c, 56, 254, 20, 6); nib(c, '#a8683a', 5); sline(c, 64, 186, 80, 168);
      c.fillStyle = '#201814'; circ(c, 63, 158, 1.6);
      /* the emu, on the right, facing the shield */
      c.save(); c.translate(326, 0); c.scale(-1, 1); emu(c, 160, 262, 128, '#5a4a3a', '#6a7a8a'); c.restore();
    } else if (id === 'dad') {
      /* the father sitting on a grassy nest, the eggs showing at its side */
      c.fillStyle = '#b8a070'; c.fillRect(18, 250, 184, 52);
      nib(c, '#8a7040', 3); for (i = 0; i < 14; i++) sline(c, 30 + i * 12, 268, 40 + i * 12, 252);
      c.fillStyle = '#2e6a5e'; ell(c, 150, 262, 13, 10); ell(c, 170, 270, 12, 9); ell(c, 132, 272, 12, 9);
      c.fillStyle = 'rgba(255,255,255,0.3)'; circ(c, 146, 258, 3); circ(c, 166, 266, 2.6);
      c.fillStyle = '#5a4a3a'; ell(c, 92, 236, 56, 30);
      nib(c, 'rgba(0,0,0,0.25)', 3); for (i = 0; i < 8; i++) sline(c, 50 + i * 12, 244, 46 + i * 12, 262);
      limb(c, '#6a7a8a', 10, 128, 220, 146, 180, 138, 132);
      c.fillStyle = '#3a3430'; circ(c, 140, 126, 11); c.beginPath(); c.moveTo(148, 122); c.lineTo(164, 128); c.lineTo(148, 134); c.fill();
      c.fillStyle = '#e8d8b0'; circ(c, 143, 124, 2.4);
    } else if (id === 'second') {
      /* an emu on red earth, with clumps of spiky grass */
      c.fillStyle = '#c06a40'; c.fillRect(18, 258, 184, 44);
      nib(c, '#a0a050', 3);
      [[40, 270], [176, 266], [150, 290]].forEach(function (P) { for (var j = -3; j <= 3; j++) sline(c, P[0], P[1], P[0] + j * 5, P[1] - 18 + Math.abs(j) * 3); });
      emu(c, 104, 280, 206, '#5a4a3a', '#6a7a8a');
    } else if (id === 'winter') {
      /* a dark winter sky, snow falling, a father and his chick on the ice */
      stars(c, 22, 3);
      c.fillStyle = '#dce8f4'; c.fillRect(18, 262, 184, 40);
      c.fillStyle = 'rgba(255,255,255,0.8)'; for (i = 0; i < 18; i++) circ(c, 26 + (i * 41) % 172, 120 + (i * 59) % 136, 2);
      penguin(c, 96, 278, 176, '#1c2028', '#f4f4f0');
      chick(c, 162, 280, 1.4);
    } else if (id === 'feet') {
      /* the egg on top of two feet, a warm fold of skin over it */
      c.fillStyle = '#e8f0f8'; c.fillRect(18, 262, 184, 40);
      c.fillStyle = '#1c2028'; ell(c, 110, 120, 84, 106);
      c.fillStyle = '#f4f4f0'; ell(c, 114, 128, 64, 92);
      c.fillStyle = 'rgba(240,192,64,0.7)'; ell(c, 114, 60, 40, 16);
      c.fillStyle = '#1c2028'; c.save(); c.translate(36, 150); c.rotate(0.18); ell(c, 0, 0, 12, 56); c.restore();
      c.save(); c.translate(186, 150); c.rotate(-0.18); ell(c, 0, 0, 12, 56); c.restore();
      c.fillStyle = '#e07830'; ell(c, 80, 270, 32, 10); ell(c, 142, 270, 32, 10);
      nib(c, '#a04818', 2); for (i = 0; i < 3; i++) { sline(c, 58 + i * 14, 272, 52 + i * 14, 280); sline(c, 126 + i * 14, 272, 132 + i * 14, 280); }
      c.fillStyle = '#fbf6e4'; ell(c, 111, 248, 24, 19);
      nib(c, '#b8ae94', 2); c.beginPath(); c.ellipse(111, 248, 24, 19, 0, 0, TAU); c.stroke();
      /* the fold of skin, hanging down over the top of the egg */
      c.fillStyle = '#d8d0c0'; c.beginPath(); c.moveTo(62, 222); c.quadraticCurveTo(111, 200, 160, 222); c.quadraticCurveTo(150, 246, 111, 240); c.quadraticCurveTo(72, 246, 62, 222); c.fill();
      nib(c, '#a8a090', 2); c.beginPath(); c.moveTo(66, 230); c.quadraticCurveTo(111, 252, 156, 230); c.stroke();
    } else if (id === 'huddle') {
      /* a tight crowd of penguins, wind and snow blowing in from the left */
      c.fillStyle = '#eef4fa'; c.fillRect(18, 262, 184, 40);
      for (i = 0; i < 15; i++) { var row = Math.floor(i / 5), col = i % 5; penguin(c, 54 + col * 30 + (row % 2) * 14, 226 + row * 22, 78, '#1c2028', '#f4f4f0'); }
      nib(c, 'rgba(255,255,255,0.9)', 3); for (i = 0; i < 5; i++) sline(c, 22, 76 + i * 22, 70, 84 + i * 22);
      c.fillStyle = 'rgba(255,255,255,0.9)'; for (i = 0; i < 14; i++) circ(c, 26 + (i * 37) % 170, 66 + (i * 23) % 80, 2);
    } else if (id === 'night') {
      /* a kiwi out under the moon among the ferns */
      c.fillStyle = '#f4ecc8'; circ(c, 168, 88, 18); c.fillStyle = LOOK.night; circ(c, 176, 82, 15);
      stars(c, 10, 5);
      c.fillStyle = '#1e3a28'; c.fillRect(18, 272, 184, 30);
      fern(c, 26, 290, 90, -1.2, '#3a7a48'); fern(c, 196, 292, 96, -2.0, '#3a7a48'); fern(c, 160, 296, 60, -1.5, '#2e6a3c');
      kiwi(c, 76, 286, 112, '#6a4e32', true);
    } else if (id === 'hair') {
      /* up close: a kiwi's shaggy, hair-like feathers */
      c.fillStyle = '#7a6040'; c.fillRect(18, 262, 184, 40);
      kiwi(c, 74, 286, 132, '#8a6a46', true);
      nib(c, 'rgba(50,30,14,0.5)', 2);
      for (i = 0; i < 40; i++) { x = 30 + (i * 29) % 130; var y = 150 + (i * 17) % 100; sline(c, x, y, x - 4, y + 12); }
    } else if (id === 'egg') {
      /* a mother kiwi beside her own huge egg */
      c.fillStyle = '#8aa870'; c.fillRect(18, 266, 184, 36);
      c.fillStyle = '#f8f6ee'; ell(c, 58, 228, 32, 42);
      c.fillStyle = 'rgba(0,0,0,0.08)'; ell(c, 66, 238, 20, 28);
      kiwi(c, 112, 284, 96, '#6a4e32', true);
    }
    c.restore();
  }

  /* ---------- the board on the right: the four to the same scale ---------- */
  var BG = '#1a1a16';
  var IX = { ostrich: 238, emu: 284, penguin: 330, kiwi: 376 }, IY = 86;
  var M = 38, GY = 262;
  /* how tall the tallest of each kind stands, in metres, and where it stands */
  var TALL = { ostrich: 2.7, emu: 1.9, penguin: 1.2, kiwi: 0.45 }, AT = { ostrich: 278, emu: 324, penguin: 360, kiwi: 378 };
  var HIGH = { ostrich: '2.7 m', emu: '1.9 m', penguin: '1.2 m', kiwi: '45 cm' };
  function bird(c, k, x, y, h, gold) {
    if (k === 'ostrich') ostrich(c, x, y, h, gold ? GOLD : '#4a4640', gold ? '#f4e0b0' : '#a08880');
    else if (k === 'emu') emu(c, x, y, h, gold ? GOLD : '#5a4c40', gold ? '#f4e0b0' : '#6a7480');
    else if (k === 'penguin') penguin(c, x, y, h, gold ? '#b08a20' : '#30343c', gold ? GOLD : '#c8c8c0');
    else kiwi(c, x, y, h, gold ? GOLD : '#6a5038', false);
  }
  function sign(c, k, x, y, gold) {
    c.fillStyle = '#0a0a08'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'ostrich') ostrich(c, x - 8, y + 38, 52, gold ? GOLD : '#3a3630', gold ? '#f4e0b0' : '#d8a898');
    else if (k === 'emu') emu(c, x - 8, y + 36, 50, gold ? GOLD : '#5a4a3a', gold ? '#f4e0b0' : '#7a8a98');
    else if (k === 'penguin') penguin(c, x - 2, y + 22, 40, gold ? '#b08a20' : '#1c2028', gold ? GOLD : '#f4f4f0');
    else kiwi(c, x - 4, y + 12, 22, gold ? GOLD : '#8a6a46', false);
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-flightless', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#4a4030'; e2.fillRect(218, GY, 180, 4);
      /* a ruler in metres, up the left */
      nib(e2, '#c8c0a8', 2); sline(e2, 248, GY, 248, GY - 2.75 * M);
      e2.font = '700 15px Nunito, sans-serif'; e2.textAlign = 'right'; e2.textBaseline = 'middle'; e2.fillStyle = '#c8c0a8';
      for (var m = 1; m <= 2; m++) { sline(e2, 242, GY - m * M, 254, GY - m * M); e2.fillText(m + ' m', 239, GY - m * M); }
      KINDS.forEach(function (K) { bird(e2, K.id, AT[K.id], GY, TALL[K.id] * M, false); });
      e2.fillStyle = 'rgba(26,26,22,0.4)'; e2.fillRect(256, 136, 142, 126);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1), x = AT[k], h = TALL[k] * M;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    /* the card's bird, bright, and how tall the tallest of its kind stands */
    c.fillStyle = 'rgba(255,216,74,0.16)'; circ(c, x + (k === 'kiwi' ? 4 : 2), GY - h / 2, Math.max(16, h * 0.4) + 3 * Math.sin(t * 3));
    bird(c, k, x, GY, h, true);
    nib(c, GOLD, 2); c.setLineDash([3, 4]); sline(c, 250, GY - h, x - 8, GY - h); c.setLineDash([]);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var ly = k === 'kiwi' ? 198 : GY - h - 12;
    if (k === 'kiwi') { nib(c, GOLD, 2); sline(c, x + 6, ly + 9, x + 4, GY - h - 3); }
    c.fillStyle = GOLD; c.fillText(HIGH[k], k === 'kiwi' ? x - 2 : x + 2, ly);
    c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f4f2ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { ostrich: 'from Africa', emu: 'from Australia', penguin: 'from Antarctica', kiwi: 'from New Zealand' };

  /* the key at the side: the four birds */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Flightless = GG.dr.kit('flightless', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'flightless', pre: 'nf', per: PER_DAY, order: order, qs: QS, facts: GG.FLIGHTLESS_FACTS, next: 'nextCard',
    intro: 'Ostriches, emus, penguins and kiwi are all birds that cannot fly. Ostriches live in Africa, emus in Australia, emperor penguins round Antarctica, and kiwi in New Zealand.',
    q: 'Which bird is the card about?',
    run: 'Watch the board\u2026', more: 'And a question about birds that cannot fly:',
    at: 'the flightless bird board'
  });
  GG.tableBase(SET, { label: ['FLIGHTLESS BIRDS', 'flightless bird board'], prompt: ['Tap to meet some birds that cannot fly', 'Tap to look at today\u2019s flightless bird cards'], spot: [231, 1180, 300, 13, true, 2], key: 'flightless', pre: 'nf', hint: 'Near here there is a flightless bird board. Is each card about an ostrich, an emu, a penguin or a kiwi?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with an ostrich on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1a1a16'; c.fillRect(-18, -46, 36, 30);
      ostrich(c, -2, -18, 26, '#2a2622', '#e8b8a8');
      c.fillStyle = '#f8f6ee'; ell(c, 11, -22, 4, 5);
    }], draw: ['nf-stage', GG.dr.scene(SET, 'screen-flightless', BG, '#f4f2ea', '#f8f6f0', '#f4f2ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
