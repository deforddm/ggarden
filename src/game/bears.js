/* Guin's Garden - v1.328: Polar bear, panda, brown bear or sun bear?

   A bears board: on the left of the card, a picture about one of four
   kinds of bear, like a coat of hollow hairs over black skin, a newborn cub
   about 1/900th the size of its mother, a hump of muscle on the shoulders
   or a golden mark on the chest; on the right, four windows, one for each,
   where the card's one lights up in gold (snow drifts past on the ice, the
   panda rolls among the bamboo, the bear plods across the hillside, the
   little bear climbs its tree). Each day three cards come up, one at a
   time, out of twelve, and she says which bear the card is about. The
   garden has boards for groups of animals (fish, amphibians, reptiles,
   primates, whales, crustaceans); this one is about one family of them.
   Nothing here is about what bears find to live on. Every fact was checked
   (December 2026):
   - World Wildlife Fund, "Why do polar bears have white fur? And nine other
     polar bear facts": the coat has no white pigment, "its hairs are
     hollow", the skin is black; they paddle with their front paws, holding
     their hind legs flat like a rudder; their paws are slightly webbed;
     they can keep up six miles per hour; "classified as marine mammals".
   - US Fish and Wildlife Service, "Polar bear (Ursus maritimus)": "is
     classified as a marine mammal", "the largest of the extant bear
     species", "largely dependent on sea ice"; 19 subpopulations in Canada,
     Greenland, Norway, Russia and the United States.
   - Smithsonian's National Zoo, giant panda pages: wild giant pandas live
     in a few mountain ranges in south central China, in Sichuan, Shaanxi
     and Gansu; a newborn is "pink, hairless and blind" and "1/900th the
     size of its mother"; cubs open their eyes at 6 to 8 weeks; the "pseudo
     thumb", an elongated and enlarged wrist bone that helps them grasp;
     solitary, but they chirp, honk, bleat and bark when they meet.
   - US National Park Service, Katmai, "Brown Bear Frequently Asked
     Questions": "All grizzly bears are brown bears, but not all brown bears
     are grizzly bears", the same species; "The shoulder hump on a brown
     bear is a mass of muscle", which helps it dig.
   - US National Park Service, "Yellowstone Grizzly Bear Facts": mothers
     with cubs stay in their dens about 171 days on average; cubs are born
     in the winter den in late January or early February; claws average
     45 mm, the longest 150 mm.
   - Saint Louis Zoo, "Sun bear": the smallest bear species; named for a
     chest marking like a rising or setting sun; lowland rainforests in
     Malaysia, southern China, eastern India and Indonesia; excellent
     climbers; they do not hibernate; a tongue "about one foot-long".
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.bears = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(36,30,24,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7695;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'polar', name: 'Polar bear', short: 'Polar bear', secret: 'Lives on the sea ice' },
    { id: 'panda', name: 'Giant panda', short: 'Panda', secret: 'Black and white' },
    { id: 'brown', name: 'Brown bear', short: 'Brown bear', secret: 'A shoulder hump' },
    { id: 'sun', name: 'Sun bear', short: 'Sun bear', secret: 'The smallest bear' }
  ];
  var CARDS = [
    { id: 'hairs', k: 'polar', name: 'Hollow hairs', ask: 'Its coat has no white colour in it at all: each hair is hollow, and the skin underneath is black.',
      says: 'Polar bear! Its white look comes from those hollow hairs.' },
    { id: 'marine', k: 'polar', name: 'A marine mammal', ask: 'Like seals and whales, it is counted as a marine mammal, and it depends on the frozen sea of the Arctic.',
      says: 'Polar bear! It is the largest bear alive today.' },
    { id: 'paws', k: 'polar', name: 'Webbed front paws', ask: 'It swims by paddling with its slightly webbed front paws, holding its back legs flat like a rudder.',
      says: 'Polar bear! It can keep up about 10 km an hour in the water.' },
    { id: 'tiny', k: 'panda', name: 'A tiny pink cub', ask: 'Its newborn cub is pink, hairless and blind, and only about 1/900th the size of its mother.',
      says: 'Giant panda! The cub opens its eyes at 6 to 8 weeks old.' },
    { id: 'thumb', k: 'panda', name: 'A wrist-bone thumb', ask: 'A long, big bone in its wrist works like an extra thumb, so it can grip things well.',
      says: 'Giant panda! Scientists call it a pseudo thumb.' },
    { id: 'honks', k: 'panda', name: 'Chirps and honks', ask: 'It mostly lives alone, but when two of them meet, they may chirp, honk, bleat or even bark.',
      says: 'Giant panda! Wild ones live only in the mountains of China.' },
    { id: 'grizzly', k: 'brown', name: 'Grizzlies too', ask: 'Every grizzly is one of these, but not every one of these is a grizzly: they are all one species.',
      says: 'Brown bear! A grizzly is a kind of brown bear.' },
    { id: 'hump', k: 'brown', name: 'A hump of muscle', ask: 'The big hump on its shoulders is a mass of muscle, which helps it dig hard into the ground.',
      says: 'Brown bear! The longest grizzly claw measured in Yellowstone was 15 cm.' },
    { id: 'den', k: 'brown', name: 'Months in a den', ask: 'In Yellowstone, mothers with cubs spend about 171 days of the winter in their dens, and the cubs are born there.',
      says: 'Brown bear! The cubs are born in late January or early February.' },
    { id: 'mark', k: 'sun', name: 'A golden crescent', ask: 'It is named for the golden marking on its chest, shaped like a rising or setting sun.',
      says: 'Sun bear! It is the smallest bear of all.' },
    { id: 'tongue', k: 'sun', name: 'Tongue 30 cm long', ask: 'Its tongue is about 30 centimetres long, about as long as a school ruler.',
      says: 'Sun bear! It lives in the rainforests of South-East Asia.' },
    { id: 'trees', k: 'sun', name: 'No winter sleep', ask: 'It lives in warm, lowland rainforests and does not hibernate, and it is an excellent climber.',
      says: 'Sun bear! Its big paws have bare soles for climbing.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'skin', q: 'What colour is a polar bear\u2019s skin, under its fur?',
      opts: ['Black', 'Pink', 'Bright white'], right: 0,
      why: 'Its skin is black, and its hollow hairs have no white colour in them.' },
    { id: 'hairs', q: 'What is unusual about a polar bear\u2019s hairs?',
      opts: ['They are hollow', 'They are made of ice', 'They glow in the dark'], right: 0,
      why: 'A polar bear\u2019s hairs are hollow, which helps make its coat look white.' },
    { id: 'country', q: 'In which country do wild giant pandas live?',
      opts: ['China', 'Brazil', 'Canada'], right: 0,
      why: 'Wild giant pandas live only in the mountains of south central China.' },
    { id: 'newborn', q: 'About how big is a newborn giant panda cub, next to its mother?',
      opts: ['About 1/900th of her size', 'About half her size', 'Bigger than her'], right: 0,
      why: 'A newborn cub is only about 1/900th the size of its mother, and pink, hairless and blind.' },
    { id: 'grizzly', q: 'What kind of bear is a grizzly?',
      opts: ['A kind of brown bear', 'A kind of panda', 'A kind of sun bear'], right: 0,
      why: 'All grizzly bears are brown bears: they are the same species.' },
    { id: 'hump', q: 'What is the hump on a brown bear\u2019s shoulders?',
      opts: ['A mass of muscle', 'A store of water for later', 'A bag of air'], right: 0,
      why: 'The hump is a mass of muscle, which helps a brown bear dig.' },
    { id: 'name', q: 'Why is the sun bear called the sun bear?',
      opts: ['The gold mark on its chest', 'It sleeps in the sun all day', 'It glows in the dark'], right: 0,
      why: 'It is named for the golden marking on its chest, shaped like a rising or setting sun.' },
    { id: 'small', q: 'Which is the smallest kind of bear?',
      opts: ['The sun bear', 'The polar bear', 'The brown bear'], right: 0,
      why: 'The sun bear, from the rainforests of South-East Asia, is the smallest bear.' }
  ];
  GG.BEARS_FACTS = [
    'A polar bear\u2019s fur has no white colour in it: its hairs are hollow, and its skin underneath is black.',
    'Polar bears are counted as marine mammals, like seals and whales, and they depend on the sea ice of the Arctic. They are the largest bears alive today.',
    'A polar bear swims by paddling with its slightly webbed front paws, holding its back legs flat like a rudder, and can keep up about 10 km an hour.',
    'Polar bears live around the Arctic, in Canada, Greenland, Norway, Russia and the United States.',
    'A newborn giant panda cub is pink, hairless and blind, and only about 1/900th the size of its mother. Its eyes open at 6 to 8 weeks old.',
    'A giant panda has a pseudo thumb: a long, big bone in its wrist that works like an extra thumb, so it can grip things.',
    'Wild giant pandas live only in a few mountain ranges of south central China, in Sichuan, Shaanxi and Gansu.',
    'Giant pandas mostly live alone, but when they meet, they may chirp, honk, bleat or bark.',
    'All grizzly bears are brown bears, but not all brown bears are grizzlies: they are the same species.',
    'The hump on a brown bear\u2019s shoulders is a mass of muscle, which helps it dig.',
    'In Yellowstone, grizzly bear mothers with cubs stay in their winter dens for about 171 days on average. The cubs are born there in late January or early February.',
    'The sun bear is the smallest bear. It is named for the golden marking on its chest, shaped like a rising or setting sun.',
    'Sun bears live in lowland rainforests in Malaysia, Indonesia, southern China and eastern India. They do not hibernate, and they are excellent climbers, with a tongue about 30 cm long.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SKY = '#bfe0f4', ICE = '#eef6fa', SEA = '#3a7aa8', HILL = '#7a9a5a', LEAF = '#3a7a3a', BAMB = '#8ab85a';
  var FUR = { polar: '#f4efe0', panda: '#fafafa', brown: '#8a5a34', sun: '#2e2622' };
  var EDGE = { polar: '#b8b098', panda: '#9a9a9a', brown: '#5a3a1e', sun: '#121010' };
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = '#2a2420'; c.fillText(txt, x, y);
  }
  /* a bear seen from the side, facing right, standing on all four feet at
     (x, y), s times its own size (s 1 is about 90 px long) */
  function bear(c, k, x, y, s, step) {
    var f = FUR[k], dark = k === 'panda' ? '#1e1e1e' : f, ph = step || 0;
    var L = [[-24, 0], [-12, 0], [14, 0], [26, 0]];
    for (var i = 0; i < 4; i++) {
      var sw = Math.sin(ph + (i % 2 ? Math.PI : 0)) * 3 * s;
      c.fillStyle = (k === 'panda') ? '#1e1e1e' : (i % 2 ? f : EDGE[k]);
      c.fillRect(x + L[i][0] * s + sw - 5 * s, y - 20 * s, 10 * s, 20 * s);
    }
    c.fillStyle = f; ell(c, x, y - 26 * s, 36 * s, 18 * s);
    if (k === 'brown') { c.fillStyle = f; ell(c, x + 14 * s, y - 40 * s, 16 * s, 10 * s); }
    if (k === 'panda') { c.fillStyle = '#1e1e1e'; ell(c, x + 18 * s, y - 28 * s, 10 * s, 17 * s); }
    var hx = x + 36 * s, hy = y - (k === 'polar' ? 30 : 34) * s;
    c.fillStyle = (k === 'panda') ? '#1e1e1e' : f; circ(c, hx - 4 * s, hy - 11 * s, 5 * s);
    c.fillStyle = f; circ(c, hx, hy, 12 * s);
    c.fillStyle = (k === 'sun') ? '#c8a070' : f; ell(c, hx + 11 * s, hy + 3 * s, 8 * s, 6 * s);
    c.fillStyle = '#111111'; circ(c, hx + 18 * s, hy + 1 * s, 2.4 * s);
    if (k === 'panda') { c.fillStyle = '#1e1e1e'; ell(c, hx + 4 * s, hy - 2 * s, 4 * s, 5 * s); c.fillStyle = '#ffffff'; circ(c, hx + 5 * s, hy - 3 * s, 1.4 * s); }
    else { c.fillStyle = '#111111'; circ(c, hx + 4 * s, hy - 3 * s, 1.8 * s); }
    if (k === 'polar') { nib(c, EDGE.polar, 1.2 * s); c.beginPath(); c.ellipse(x, y - 26 * s, 36 * s, 18 * s, 0, 0, TAU); c.stroke(); }
    if (k === 'sun') { c.fillStyle = GOLD; c.beginPath(); c.ellipse(hx - 6 * s, y - 20 * s, 7 * s, 4 * s, 0.4, 0, Math.PI); c.fill(); }
    void dark;
  }
  /* a bear seen from the front, sitting up, for the sun bear's chest */
  function bearFront(c, k, x, y, s) {
    var f = FUR[k];
    c.fillStyle = f; ell(c, x, y - 34 * s, 30 * s, 36 * s);
    circ(c, x - 18 * s, y - 92 * s, 9 * s); circ(c, x + 18 * s, y - 92 * s, 9 * s);
    circ(c, x, y - 78 * s, 24 * s);
    c.fillStyle = '#c8a070'; ell(c, x, y - 70 * s, 12 * s, 9 * s);
    c.fillStyle = '#111111'; ell(c, x, y - 75 * s, 5 * s, 3.5 * s); circ(c, x - 10 * s, y - 84 * s, 2.6 * s); circ(c, x + 10 * s, y - 84 * s, 2.6 * s);
    c.fillStyle = f; ell(c, x - 24 * s, y - 6 * s, 12 * s, 8 * s); ell(c, x + 24 * s, y - 6 * s, 12 * s, 8 * s);
    if (k === 'sun') {
      c.fillStyle = GOLD; c.beginPath(); c.arc(x, y - 52 * s, 16 * s, 0.15 * Math.PI, 0.85 * Math.PI); c.arc(x, y - 58 * s, 13 * s, 0.82 * Math.PI, 0.18 * Math.PI, true); c.closePath(); c.fill();
    }
  }
  /* bamboo stems, with joints and a few leaves */
  function bamboo(c, x, y, h) {
    c.fillStyle = BAMB; c.fillRect(x - 3, y - h, 6, h);
    nib(c, '#5a8a3a', 1.5); for (var j = y - 22; j > y - h; j -= 22) sline(c, x - 3, j, x + 3, j);
    c.fillStyle = LEAF; ell(c, x + 9, y - h + 10, 9, 3); ell(c, x - 9, y - h + 24, 9, 3);
  }
  function tree(c, x, y, h) {
    c.fillStyle = '#6a4a2a'; c.fillRect(x - 6, y - h, 12, h);
    c.fillStyle = LEAF; circ(c, x, y - h, 26); circ(c, x - 18, y - h + 10, 18); circ(c, x + 18, y - h + 10, 18);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { hairs: '#2a2a30', marine: SKY, paws: SKY, tiny: '#f4ead8', thumb: '#e8e0d0', honks: '#d8ecc8', grizzly: SKY, hump: SKY, den: '#dfe8f0', mark: '#cfe6c0', tongue: '#cfe6c0', trees: '#cfe6c0' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'hairs') {
      /* hairs seen close up: clear tubes, hollow inside, standing on black skin */
      c.fillStyle = '#141416'; c.fillRect(18, 262, 184, 40);
      for (i = 0; i < 5; i++) {
        x = 40 + i * 34; var top = 128 + (i % 2) * 22;
        c.fillStyle = 'rgba(230,240,250,0.85)'; c.fillRect(x - 9, top, 18, 262 - top);
        c.fillStyle = '#2a2a30'; c.fillRect(x - 4, top + 6, 8, 256 - top);
        c.fillStyle = 'rgba(230,240,250,0.85)'; ell(c, x, top, 9, 4);
        c.fillStyle = '#2a2a30'; ell(c, x, top, 4, 2);
      }
      tag(c, 'hollow inside', 110, 92);
      tag(c, 'black skin', 110, 282);
    } else if (id === 'marine') {
      c.fillStyle = SEA; c.fillRect(18, 220, 184, 82);
      c.fillStyle = ICE; poly(c, [30, 226, 150, 222, 168, 236, 40, 240]);
      bear(c, 'polar', 92, 228, 0.9);
      c.fillStyle = '#5a6a7a'; ell(c, 176, 262, 16, 6); circ(c, 190, 258, 5);
      tag(c, 'like seals and whales', 110, 84);
    } else if (id === 'paws') {
      c.fillStyle = SEA; c.fillRect(18, 160, 184, 142);
      /* a bear swimming: head above, a paw paddling, the back legs held out flat */
      c.fillStyle = 'rgba(244,239,224,0.8)'; ell(c, 100, 186, 46, 14);
      nib(c, 'rgba(244,239,224,0.8)', 9); sline(c, 128, 192, 134, 208);
      c.fillStyle = FUR.polar; circ(c, 150, 166, 14); ell(c, 162, 170, 9, 6);
      c.fillStyle = '#111111'; circ(c, 170, 168, 2.4); circ(c, 152, 162, 1.8);
      c.fillStyle = FUR.polar; circ(c, 145, 154, 5);
      c.fillStyle = FUR.polar; ell(c, 136, 212, 14, 8);
      nib(c, '#c8c0a8', 1.5); for (i = 0; i < 3; i++) sline(c, 129 + i * 7, 218, 127 + i * 7, 226);
      c.fillStyle = FUR.polar; ell(c, 56, 192, 18, 6);
      nib(c, '#ffffff', 1.5); sline(c, 120, 160, 140, 160); sline(c, 176, 174, 190, 172);
      tag(c, 'slightly webbed', 110, 84);
      tag(c, 'flat like a rudder', 110, 272);
    } else if (id === 'tiny') {
      /* a big black paw and a tiny pink cub beside it */
      c.fillStyle = '#1e1e1e'; ell(c, 70, 220, 46, 40); circ(c, 38, 186, 12); circ(c, 62, 176, 12); circ(c, 88, 178, 12); circ(c, 108, 192, 11);
      c.fillStyle = '#4a4a4a'; ell(c, 72, 226, 22, 18);
      c.fillStyle = '#f0a8b0'; ell(c, 158, 238, 20, 11); circ(c, 176, 232, 8);
      c.fillStyle = '#f0a8b0'; circ(c, 172, 224, 3.5);
      nib(c, '#b86a74', 1.4); sline(c, 176, 230, 181, 230); c.fillStyle = '#b86a74'; circ(c, 184, 234, 1.6);
      tag(c, '1/900th her size', 110, 92);
    } else if (id === 'thumb') {
      /* a paw from below: five toes and a sixth pad, the wrist bone's, in gold */
      c.fillStyle = '#1e1e1e'; ell(c, 104, 196, 64, 80);
      c.fillStyle = '#5a4a4a'; ell(c, 104, 214, 34, 26);
      for (i = 0; i < 5; i++) { c.fillStyle = '#5a4a4a'; circ(c, 62 + i * 21, 152 - Math.abs(i - 2) * 6, 9); }
      c.fillStyle = '#7a6a6a'; ell(c, 58, 220, 11, 15);
      nib(c, GOLD, 3); c.beginPath(); c.ellipse(58, 220, 15, 19, 0, 0, TAU); c.stroke();
      tag(c, 'an extra thumb', 110, 84);
    } else if (id === 'honks') {
      c.fillStyle = HILL; c.fillRect(18, 250, 184, 52);
      bamboo(c, 34, 252, 150); bamboo(c, 190, 252, 130);
      bear(c, 'panda', 70, 262, 0.55);
      c.save(); c.translate(150, 0); c.scale(-1, 1); bear(c, 'panda', 0, 262, 0.55); c.restore();
      nib(c, '#3a6a2a', 3); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(110, 210, 10 + i * 9, -Math.PI * 0.75, -Math.PI * 0.25); c.stroke(); }
      tag(c, 'chirp, honk, bleat', 110, 84);
    } else if (id === 'grizzly') {
      c.fillStyle = HILL; c.fillRect(18, 250, 184, 52);
      bear(c, 'brown', 96, 262, 1.1);
      /* pale tips on the fur of the back, the grizzled look */
      nib(c, '#d8b888', 1.5); for (i = 0; i < 9; i++) { x = 66 + i * 8; sline(c, x, 222 - Math.sin(i) * 3, x + 3, 218 - Math.sin(i) * 3); }
      tag(c, 'one species', 110, 84);
    } else if (id === 'hump') {
      c.fillStyle = '#8a6a4a'; c.fillRect(18, 252, 184, 50);
      bear(c, 'brown', 96, 262, 1.1);
      nib(c, GOLD, 3); c.beginPath(); c.ellipse(111, 218, 22, 15, 0, Math.PI, TAU); c.stroke();
      c.fillStyle = '#6a4a2a'; for (i = 0; i < 4; i++) circ(c, 150 + i * 9, 270 + (i % 2) * 6, 4);
      tag(c, 'muscle for digging', 110, 84);
    } else if (id === 'den') {
      /* a hillside in winter, with a mother and cub asleep in the den */
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(18, 150); c.quadraticCurveTo(110, 110, 202, 160); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = '#4a3a2a'; ell(c, 110, 230, 64, 42);
      c.fillStyle = FUR.brown; ell(c, 104, 238, 40, 22); circ(c, 140, 232, 13); circ(c, 136, 220, 5);
      c.fillStyle = '#c89a6a'; ell(c, 150, 236, 6, 4);
      nib(c, '#2a1a0e', 1.6); sline(c, 141, 228, 147, 228);
      c.fillStyle = '#a87a4a'; ell(c, 84, 244, 10, 7); circ(c, 74, 240, 5);
      c.fillStyle = '#aac8e0'; for (i = 0; i < 12; i++) circ(c, 26 + hash(i) * 170, 70 + hash(i + 5) * 60, 2.4);
      tag(c, 'about 171 days', 110, 286);
    } else if (id === 'mark') {
      c.fillStyle = LEAF; c.fillRect(18, 262, 184, 40);
      bearFront(c, 'sun', 110, 286, 1.6);
      tag(c, 'a golden crescent', 110, 84);
    } else if (id === 'tongue') {
      /* the bear's face, its long tongue out over a ruler */
      c.fillStyle = FUR.sun; circ(c, 70, 160, 50); circ(c, 34, 116, 14); circ(c, 106, 116, 14);
      c.fillStyle = '#c8a070'; ell(c, 86, 182, 26, 20);
      c.fillStyle = '#111111'; ell(c, 98, 172, 7, 5); circ(c, 54, 150, 4); circ(c, 86, 148, 4);
      c.fillStyle = '#e07a8a'; c.beginPath(); c.moveTo(88, 196); c.quadraticCurveTo(140, 202, 176, 196); c.quadraticCurveTo(186, 202, 176, 210); c.quadraticCurveTo(136, 214, 86, 206); c.closePath(); c.fill();
      c.fillStyle = '#f4d878'; c.fillRect(40, 236, 150, 22);
      nib(c, '#5a4a2a', 1.5); for (i = 0; i <= 15; i++) sline(c, 44 + i * 9.5, 236, 44 + i * 9.5, i % 5 ? 244 : 250);
      tag(c, 'about 30 cm', 110, 282);
    } else if (id === 'trees') {
      c.fillStyle = '#4a8a3a'; c.fillRect(18, 262, 184, 40);
      tree(c, 60, 262, 150); tree(c, 172, 262, 120);
      c.fillStyle = '#ffd890'; circ(c, 186, 78, 14);
      /* the bear holding on to the trunk, climbing */
      c.fillStyle = FUR.sun; ell(c, 60, 196, 18, 26); circ(c, 60, 164, 14); circ(c, 50, 152, 5); circ(c, 70, 152, 5);
      c.fillStyle = '#c8a070'; ell(c, 60, 170, 7, 5);
      c.fillStyle = FUR.sun; ell(c, 44, 184, 7, 5); ell(c, 76, 184, 7, 5); ell(c, 46, 218, 7, 5); ell(c, 74, 218, 7, 5);
      c.fillStyle = GOLD; c.beginPath(); c.ellipse(60, 186, 8, 4, 0, 0, Math.PI); c.fill();
      tag(c, 'warm all year', 120, 286);
    }
    c.restore();
  }
  function hash(i) { var h = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return h - Math.floor(h); }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#241e18';
  var IX = { polar: 238, panda: 284, brown: 330, sun: 376 }, IY = 86;
  var WX = { polar: 222, panda: 310, brown: 222, sun: 310 }, WY = { polar: 140, panda: 140, brown: 206, sun: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
    var f = lit ? t : 0, i;
    if (k === 'polar') {
      c.fillStyle = SEA; c.fillRect(x, y + 44, WW, WH - 44);
      c.fillStyle = ICE; c.fillRect(x + 6, y + 44, 60, 6);
      bear(c, 'polar', x + 34, y + 46, 0.42);
      if (lit) { c.fillStyle = '#ffffff'; for (i = 0; i < 8; i++) circ(c, x + (hash(i) * WW + f * 6) % WW, y + (hash(i + 3) * WH + f * 14) % 44, 1.6); }
    } else if (k === 'panda') {
      c.fillStyle = HILL; c.fillRect(x, y + 48, WW, WH - 48);
      bamboo(c, x + 10, y + 50, 46); bamboo(c, x + 74, y + 50, 40);
      c.save(); c.translate(x + 42, y + 50); c.rotate(lit ? Math.sin(f * 2) * 0.12 : 0); bear(c, 'panda', 0, 0, 0.4); c.restore();
    } else if (k === 'brown') {
      c.fillStyle = HILL; c.beginPath(); c.moveTo(x, y + 44); c.quadraticCurveTo(x + 42, y + 30, x + WW, y + 42); c.lineTo(x + WW, y + WH); c.lineTo(x, y + WH); c.closePath(); c.fill();
      var bx = x + (lit ? ((f * 9) % (WW + 50)) - 25 : 40);
      bear(c, 'brown', bx, y + 54, 0.4, lit ? f * 6 : 0);
    } else {
      c.fillStyle = '#4a8a3a'; c.fillRect(x, y + 52, WW, WH - 52);
      c.fillStyle = '#6a4a2a'; c.fillRect(x + 36, y + 4, 8, 50);
      c.fillStyle = LEAF; circ(c, x + 40, y + 6, 16); circ(c, x + 20, y + 14, 12); circ(c, x + 62, y + 14, 12);
      var cy = y + 36 - (lit ? (Math.sin(f * 1.2) * 0.5 + 0.5) * 16 : 0);
      c.fillStyle = FUR.sun; ell(c, x + 40, cy, 7, 10); circ(c, x + 40, cy - 11, 6);
      c.fillStyle = GOLD; c.beginPath(); c.ellipse(x + 40, cy - 4, 4, 2, 0, 0, Math.PI); c.fill();
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-bears', BG, 0.6, function (e2) {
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
    c.fillStyle = '#f6f0ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { polar: 'white fur, black skin', panda: 'black patches', brown: 'big and shaggy', sun: 'a gold chest mark' };

  /* the key at the side: a little face of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'polar' ? SKY : k === 'sun' ? '#cfe6c0' : k === 'panda' ? '#d8ecc8' : '#e8d8b8'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    var f = FUR[k], ear = k === 'panda' ? '#1e1e1e' : f;
    c.fillStyle = ear; circ(c, x - 8, y - 7, 4.5); circ(c, x + 8, y - 7, 4.5);
    c.fillStyle = f; circ(c, x, y + 2, 10);
    if (k === 'polar') { nib(c, EDGE.polar, 1); c.beginPath(); c.arc(x, y + 2, 10, 0, TAU); c.stroke(); }
    c.fillStyle = k === 'sun' ? '#c8a070' : k === 'brown' ? '#b0804e' : f; ell(c, x, y + 6, 5, 3.5);
    if (k === 'panda') { c.fillStyle = '#1e1e1e'; ell(c, x - 4, y, 2.6, 3.4); ell(c, x + 4, y, 2.6, 3.4); }
    c.fillStyle = k === 'panda' ? '#ffffff' : '#111111'; circ(c, x - 4, y - 0.5, 1.2); circ(c, x + 4, y - 0.5, 1.2);
    c.fillStyle = '#111111'; circ(c, x, y + 5, 1.6);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which bear?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Bears = GG.dr.kit('bears', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'bears', pre: 'bz', per: PER_DAY, order: order, qs: QS, facts: GG.BEARS_FACTS, next: 'nextCard',
    intro: 'Here are four kinds of bear, from the frozen Arctic to warm rainforests. Each one lives in its own kind of place.',
    q: 'Which bear is the card about?',
    run: 'Off to see it\u2026', more: 'And a question about bears:',
    at: 'the bears board'
  });
  GG.tableBase(SET, { label: ['BEARS', 'bears board'], prompt: ['Tap to look at four kinds of bear', 'Tap to look at today\u2019s bears cards'], spot: [255, 1180, 300, 14, true, 2], key: 'bears', pre: 'bz', hint: 'Near here there is a bears board. Is each card about a polar bear, a giant panda, a brown bear or a sun bear?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a bear's face on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#d8ecc8'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#1e1e1e'; circ(c, -9, -40, 4); circ(c, 9, -40, 4);
      c.fillStyle = '#fafafa'; circ(c, 0, -31, 10);
      c.fillStyle = '#1e1e1e'; ell(c, -4, -33, 2.6, 3.4); ell(c, 4, -33, 2.6, 3.4); circ(c, 0, -27, 1.6);
    }], draw: ['bz-stage', GG.dr.scene(SET, 'screen-bears', BG, '#f6f0ea', '#faf6f2', '#f6f0ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
