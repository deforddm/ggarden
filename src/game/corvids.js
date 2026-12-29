/* Guin's Garden - v1.384: Crow, raven, magpie or jay?

   A crow family board, four birds of the crow family: on the left of the
   card, a picture about one of them: crow (a crow can tell one person's
   face from another; its young stay a few years and help their parents
   raise new chicks; in winter crows gather in roosts of up to two
   million), raven (in flight its tail tapers like a diamond and its bill is
   very large; it does rolls and somersaults in the air, and one flew upside
   down for more than 800 metres; young ravens drop sticks and dive to catch
   them in mid-air), magpie (in a mirror it noticed a sticker it could not
   otherwise see, and took it off; it builds a dome of sticks with a door in
   the side; it is black and white with shimmering blue wings and a long,
   glossy green tail) or jay (in autumn it buries thousands of acorns and
   remembers where each one is; it is pinkish-fawn with a bright blue patch
   on each wing; a shy woodland bird, more often heard than seen); on the
   right, four little windows, where the card's one lights up in gold and
   comes to life. Each day three cards come up, one at a time, out of
   twelve, and she says which it is. The animal boards have penguins, owls,
   nests and feathers, but none on the crow family.
   Checked (December 2026):
   - Cornell Lab of Ornithology, All About Birds, American Crow: in most
     populations the young help their parents raise young for a few years;
     families may include up to 15 birds, with young from five different
     years; winter roosts of a few hundred up to two million crows; crows
     sometimes make and use tools; the oldest known wild one was at least
     17 years 5 months old.
   - University of Washington News (2012), crows react to threats in a
     human-like way: crows and humans share the ability to recognise faces.
   - All About Birds, how to tell crows and ravens apart: a crow's tail is
     square or rounded in flight, a raven's tapering or diamond-shaped; a
     raven's bill is very large; a crow gives a harsh caw and a raven a
     deep, throaty croak; ravens glide and soar much more than crows.
   - All About Birds, Common Raven: an acrobatic flier, often doing rolls
     and somersaults; one was seen flying upside down for more than half a
     mile; young birds play games with sticks, dropping them and diving to
     catch them in mid-air; ravens can mimic the calls of other birds; pairs
     stay together all year round.
   - NPR (2008), magpies can recognise their reflection: Helmut Prior put
     coloured stickers on their feathers where they could see them only in
     a mirror, and the birds noticed the stickers and took them off; the
     first such finding in an animal that is not a mammal.
   - All About Birds, Eurasian Magpie: most often a dome of sticks and twigs
     with one or two side entrances, round a cup of mud; black and white,
     with metallic-blue wings and a long, glossy green tail; it often walks
     with its tail up.
   - RSPB, magpie: its long tail fans out when it flies; a fast, repetitive
     chattering call; outside the nesting season, flocks of up to 100 or
     more.
   - RSPB, jay: pinkish-fawn, with a white rump and a bright, blue-striped
     wing panel; a small but colourful member of the crow family, 34 to 35
     cm long; shy woodland birds, more often heard than seen, with a
     screeching call; in autumn they bury acorns, and a single jay can bury
     thousands and remember where each one is; they may fly some distance in
     the open to find oak trees.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.corvids = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(46,46,68,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9375;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'crw', name: 'Crow', short: 'Crow', secret: 'All black, says caw' },
    { id: 'rav', name: 'Raven', short: 'Raven', secret: 'Biggest, deep croak' },
    { id: 'mag', name: 'Magpie', short: 'Magpie', secret: 'Black and white' },
    { id: 'jay', name: 'Jay', short: 'Jay', secret: 'Pinkish, blue patch' }
  ];
  var CARDS = [
    { id: 'faces', k: 'crw', name: 'Knows your face', ask: 'This bird can tell one person\u2019s face from another\u2019s, and remember it.',
      says: 'Crow! Scientists found that crows recognise people\u2019s faces, much as we do.' },
    { id: 'helpers', k: 'crw', name: 'Family helpers', ask: 'Its young often stay at home for a few years and help their parents raise new chicks.',
      says: 'Crow! A crow family can have up to 15 birds, with young from five different years.' },
    { id: 'roost', k: 'crw', name: 'A giant roost', ask: 'In winter these all-black birds gather in roosts of up to two million.',
      says: 'Crow! A winter roost can hold anything from a few hundred to two million crows.' },
    { id: 'diamond', k: 'rav', name: 'Diamond tail', ask: 'In flight its tail tapers to a point, like a diamond, and its bill is very large.',
      says: 'Raven! A crow\u2019s tail looks square or rounded in flight, but a raven\u2019s tapers.' },
    { id: 'upside', k: 'rav', name: 'Flying upside down', ask: 'This big black bird does rolls and somersaults in the air, and one flew upside down for more than 800 metres.',
      says: 'Raven! Ravens are acrobatic fliers, and they glide and soar much more than crows.' },
    { id: 'sticks', k: 'rav', name: 'Stick catching', ask: 'Its young play a game: they drop a stick, then dive to catch it in mid-air.',
      says: 'Raven! Ravens are playful and clever, and they can copy the calls of other birds.' },
    { id: 'mirror', k: 'mag', name: 'Mirror sticker', ask: 'Scientists put a sticker on its feathers where it could only see it in a mirror, and it took the sticker off.',
      says: 'Magpie! In 2008 they became the first animals that are not mammals found to know themselves in a mirror.' },
    { id: 'dome', k: 'mag', name: 'A roof of twigs', ask: 'It builds a dome of sticks over its nest, with a door in the side.',
      says: 'Magpie! Inside the dome is a cup of mud, lined with soft grass and feathers.' },
    { id: 'gloss', k: 'mag', name: 'Glossy green tail', ask: 'This black and white bird has shimmering blue wings and a long, glossy green tail.',
      says: 'Magpie! Its long tail fans out when it flies, and it often walks with its tail up.' },
    { id: 'acorns', k: 'jay', name: 'Thousands buried', ask: 'In autumn it buries thousands of acorns, and remembers where each one is.',
      says: 'Jay! Jays may fly a long way across open ground to find oak trees.' },
    { id: 'panel', k: 'jay', name: 'Blue wing panel', ask: 'This pinkish-fawn bird has a white rump and a bright, blue-striped patch on each wing.',
      says: 'Jay! It is a small but colourful member of the crow family.' },
    { id: 'heard', k: 'jay', name: 'Heard, not seen', ask: 'A shy woodland bird, it is more often heard than seen, with a loud, screeching call.',
      says: 'Jay! Jays rarely go far from cover, so listen for that screech in the woods.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'tailq', q: 'What shape is a raven\u2019s tail in flight?',
      opts: ['Tapering, like a diamond', 'Square', 'Forked, like a swallow\u2019s'], right: 0,
      why: 'A raven\u2019s tail tapers like a diamond; a crow\u2019s looks square or rounded.' },
    { id: 'roostq', q: 'How many crows can gather in one winter roost?',
      opts: ['Up to two million', 'Up to five hundred', 'Up to a thousand'], right: 0,
      why: 'A winter roost can hold anything from a few hundred up to two million crows.' },
    { id: 'mirrorq', q: 'What did magpies do when they saw a sticker on themselves in a mirror?',
      opts: ['Took it off', 'Pecked at the mirror', 'Flew away from it'], right: 0,
      why: 'The magpies noticed the stickers in the mirror and took them off.' },
    { id: 'acornq', q: 'What does a jay bury in autumn?',
      opts: ['Acorns', 'Pebbles', 'Its feathers'], right: 0,
      why: 'A single jay can bury thousands of acorns in autumn and remember where each one is.' },
    { id: 'patchq', q: 'What colour is the patch on a jay\u2019s wing?',
      opts: ['Bright blue', 'Bright yellow', 'Bright orange'], right: 0,
      why: 'A jay is pinkish-fawn, with a bright, blue-striped patch on each wing.' },
    { id: 'helpq', q: 'Who often helps crow parents raise their chicks?',
      opts: ['Their older young', 'Ravens', 'Nobody'], right: 0,
      why: 'Young crows often stay for a few years and help their parents raise new chicks.' },
    { id: 'voiceq', q: 'What sound does a raven make?',
      opts: ['A deep, throaty croak', 'A high whistle', 'A soft coo'], right: 0,
      why: 'A raven gives a deep, throaty croak, and a crow a harsh caw.' },
    { id: 'nestq', q: 'What is a magpie\u2019s nest usually like?',
      opts: ['A dome of sticks', 'A hole in the ground', 'A floating mat of reeds'], right: 0,
      why: 'Most magpie nests are a dome of sticks and twigs, with one or two doors in the side.' }
  ];
  GG.CORVIDS_FACTS = [
    'Crows, ravens, magpies and jays are all members of the crow family.',
    'Crows can recognise people\u2019s faces, much as we do.',
    'Young crows often stay with their parents for a few years and help raise new chicks.',
    'A crow family can have up to 15 birds, with young from five different years.',
    'In winter, crows gather in roosts of anything from a few hundred to two million birds.',
    'A crow\u2019s tail looks square or rounded in flight; a raven\u2019s tapers like a diamond.',
    'Ravens are bigger than crows, with a very large bill.',
    'A crow says caw, and a raven gives a deep, throaty croak.',
    'Ravens do rolls and somersaults in the air, and one was seen flying upside down for more than 800 metres.',
    'Young ravens play with sticks, dropping them and diving to catch them in mid-air.',
    'Ravens can copy the calls of other birds.',
    'In 2008, magpies were found to recognise themselves in a mirror, the first animals that are not mammals known to do so.',
    'A magpie\u2019s nest is often a dome of sticks with one or two doors in the side.',
    'A magpie\u2019s long tail fans out when it flies, and it often walks with its tail held up.',
    'A jay can bury thousands of acorns in autumn and remember where each one is.',
    'A jay is pinkish-fawn, with a white rump and a bright, blue-striped patch on each wing.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e2e44';
  var BLK = '#24242c', BLK2 = '#3a3a48', BILL = '#1a1a20';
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
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  function eye(c, x, y, r, ring) {
    if (ring) { c.fillStyle = ring; circ(c, x, y, (r || 2) * 1.5); }
    c.fillStyle = '#101014'; circ(c, x, y, r || 2); c.fillStyle = '#ffffff'; circ(c, x - (r || 2) * 0.35, y - (r || 2) * 0.35, (r || 2) * 0.35);
  }
  /* the four birds' colours: body, wing, belly, tail, how long the tail is,
     how big the bill is, and how shaggy the throat */
  var LOOK = {
    crw: { body: BLK, wing: BLK2, belly: BLK, tail: BLK, tl: 20, bill: 1, shag: 0 },
    rav: { body: '#1c1c24', wing: '#30303e', belly: '#1c1c24', tail: '#1c1c24', tl: 24, bill: 1.35, shag: 1 },
    mag: { body: '#18181e', wing: '#2a4a8a', belly: '#f6f6f2', tail: '#2a6a4a', tl: 40, bill: 0.9, shag: 0, shoulder: '#f6f6f2' },
    jay: { body: '#d4a088', wing: '#22222a', belly: '#e8c4b0', tail: '#22222a', tl: 20, bill: 0.8, shag: 0, jay: 1 }
  };
  /* a perched bird of kind k, facing right, its feet at (x, y). o: open its
     bill by 0 to 1; up: tilt its tail up by 0 to 1; dip: bend its head down */
  function perched(c, k, x, y, s, o, up, dip) {
    var L = LOOK[k], i;
    c.save(); c.translate(x, y); c.scale(s, s);
    var ta = 0.55 - (up || 0) * 1.1, tl = L.tl;
    /* the tail */
    c.save(); c.translate(-12, -20); c.rotate(Math.PI - ta);
    poly(c, [0, -4, tl, -5.5, tl + 1.5, 0, tl, 5.5, 0, 4], L.tail);
    if (k === 'mag') { nib(c, 'rgba(120,220,170,0.6)', 1.2); sline(c, 4, -1.5, tl - 2, -2); }
    c.restore();
    /* legs */
    nib(c, k === 'jay' ? '#8a6a5a' : BILL, 1.8); sline(c, -2, -13, -3, 0); sline(c, 5, -13, 5, 0);
    sline(c, -6, 0, 0, 0); sline(c, 2, 0, 8, 0);
    /* the body, the belly and the wing */
    c.fillStyle = L.body; ell(c, 0, -23, 16, 11, -0.35);
    if (k === 'mag') { c.fillStyle = L.belly; ell(c, 3, -18, 10, 7, -0.3); }
    if (k === 'jay') { c.fillStyle = L.belly; ell(c, 5, -19, 9, 6.5, -0.3); c.fillStyle = '#ffffff'; ell(c, -12, -20, 4, 3.5, -0.3); }
    c.fillStyle = L.wing; ell(c, -4, -24, 13, 7.5, -0.3);
    if (L.shoulder) { c.fillStyle = L.shoulder; ell(c, -1, -27, 8, 3.2, -0.3); }
    if (k === 'jay') {
      /* the blue-striped patch, with a white bar under it */
      c.fillStyle = '#ffffff'; ell(c, -4, -24.5, 6, 2.4, -0.3);
      for (i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#1a2a6a' : '#4a8ae8'; c.fillRect(1 - i * 2.6, -31 + i * 0.9, 2.4, 4.6); }
    }
    /* the head */
    var hx = 14, hy = -37;
    c.save(); c.translate(hx, hy + 6); c.rotate((dip || 0) * 0.9); c.translate(0, -6);
    c.fillStyle = k === 'jay' ? '#dcb4a2' : L.body; circ(c, 0, 0, 8);
    if (L.shag) { poly(c, [-3, 5, 1, 12, 3, 6, 6, 11, 7, 4], L.body); }
    if (k === 'jay') {
      c.fillStyle = '#f6f2ee'; ell(c, 4, 4.5, 4, 2.6, 0.2);
      nib(c, '#1a1a20', 1.6); sline(c, 3, 2, 8, 5);
      nib(c, '#8a7a72', 0.8); for (i = 0; i < 3; i++) sline(c, -4 + i * 3, -7, -3 + i * 3, -4);
    }
    var bl = 11 * L.bill, bh = 3 * Math.min(1.25, L.bill), op = (o || 0) * 0.45;
    c.save(); c.translate(6, -1); c.rotate(-op); poly(c, [0, -bh, bl, 0.6, 0, 0.6], BILL); c.restore();
    c.save(); c.translate(6, -1); c.rotate(op); poly(c, [0, 0.4, bl * 0.92, 0.6, 0, bh * 0.8], BILL); c.restore();
    eye(c, 3, -2, 1.7, k === 'jay' ? '#f2e8d8' : null);
    c.restore();
    c.restore();
  }
  /* a bird flying to the right seen from below, its wings spread; tail
     'diamond' tapers, anything else is square; roll squashes it from 1 to
     -1 as it turns over */
  function flyer(c, x, y, s, rot, roll, tailShape, col) {
    var C = col || '#1c1c24';
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s * (roll == null ? 1 : roll));
    if (tailShape === 'diamond') poly(c, [-12, -3, -24, -8, -38, 0, -24, 8, -12, 3], C);
    else poly(c, [-12, -3, -30, -7, -32, -3, -32, 3, -30, 7, -12, 3], C);
    var W = [-4, -2, 8, -3, 4, -18, -2, -32, -6, -31, -8, -26, -12, -25, -10, -18];
    poly(c, W, C);
    var W2 = []; for (var i = 0; i < W.length; i += 2) W2.push(W[i], -W[i + 1]);
    poly(c, W2, C);
    c.fillStyle = C; ell(c, 0, 0, 16, 5.5); circ(c, 15, 0, 5.4);
    poly(c, [19, -2.4, 30, 0, 19, 2.4], C);
    c.restore();
  }
  /* a bird flying to the right seen from the side, its back up and one wing
     raised; turned by rot, and drawn belly up when flip is set */
  function sideFlyer(c, x, y, s, rot, flip, col) {
    var C = col || '#1c1c24';
    c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, flip ? -s : s);
    poly(c, [-4, 1, 6, 1, -2, 11, -11, 13], '#30303e');
    poly(c, [-12, -2, -30, -5, -36, 0, -30, 4, -12, 2], C);
    nib(c, '#3a3a48', 1.4); sline(c, -4, 5, -11, 8); sline(c, 0, 5, -7, 9);
    c.fillStyle = C; ell(c, 0, 0, 16, 6.5); circ(c, 15, -2, 5.6);
    poly(c, [19, -4.4, 31, -1.2, 19, 0.8], C);
    poly(c, [-7, -3, 8, -4, 3, -20, -6, -34, -11, -31, -11, -21], C);
    c.fillStyle = '#ffffff'; circ(c, 17, -3.4, 1);
    c.restore();
  }
  /* a small V of a bird far off, for flocks */
  function vbird(c, x, y, s, col) {
    nib(c, col || '#2a2438', 1.8 * s); c.beginPath(); c.moveTo(x - 6 * s, y - 3 * s); c.quadraticCurveTo(x - 2 * s, y - 4 * s, x, y); c.quadraticCurveTo(x + 2 * s, y - 4 * s, x + 6 * s, y - 3 * s); c.stroke();
  }
  function face(c, x, y, r, skin, hair, extra) {
    c.fillStyle = hair; ell(c, x, y - r * 0.25, r * 1.08, r * 1.02);
    c.fillStyle = skin; circ(c, x, y + r * 0.1, r * 0.86);
    eye(c, x - r * 0.32, y, r * 0.11); eye(c, x + r * 0.32, y, r * 0.11);
    nib(c, '#8a4a3a', r * 0.08); c.beginPath(); c.arc(x, y + r * 0.3, r * 0.28, 0.3, Math.PI - 0.3); c.stroke();
    if (extra === 'hat') { poly(c, [x - r * 1.2, y - r * 0.55, x + r * 1.2, y - r * 0.55, x + r * 0.7, y - r * 0.75, x + r * 0.6, y - r * 1.4, x - r * 0.6, y - r * 1.4, x - r * 0.7, y - r * 0.75], '#d8604a'); }
    if (extra === 'glasses') { nib(c, '#2a2a3a', r * 0.09); c.beginPath(); c.arc(x - r * 0.32, y, r * 0.22, 0, TAU); c.stroke(); c.beginPath(); c.arc(x + r * 0.32, y, r * 0.22, 0, TAU); c.stroke(); sline(c, x - r * 0.1, y, x + r * 0.1, y); }
  }
  function branch(c, x0, y0, x1, y1, w) { nib(c, '#6a4a30', w || 8); sline(c, x0, y0, x1, y1); }
  function leaves(c, x, y, r, col) { c.fillStyle = col || '#5a9a4a'; circ(c, x, y, r); circ(c, x + r * 0.8, y + r * 0.2, r * 0.8); circ(c, x - r * 0.8, y + r * 0.3, r * 0.75); }
  function acorn(c, x, y, s) {
    c.fillStyle = '#b8803a'; ell(c, x, y + 1.5 * s, 3.4 * s, 4.2 * s);
    c.fillStyle = '#7a5430'; ell(c, x, y - 1.6 * s, 4 * s, 2.2 * s);
    nib(c, '#5a3a20', 1 * s); sline(c, x, y - 3.4 * s, x + 0.8 * s, y - 5.2 * s);
  }
  function oakLeaf(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0); c.fillStyle = '#6aa04a';
    for (var i = 0; i < 3; i++) { circ(c, -3 * s, -6 * s + i * 5 * s, 3 * s); circ(c, 3 * s, -6 * s + i * 5 * s, 3 * s); }
    ell(c, 0, 0, 3 * s, 10 * s); c.restore();
  }
  function mirrorFrame(c, x, y, w, h) {
    c.fillStyle = '#a8784a'; c.fillRect(x - 5, y - 5, w + 10, h + 10);
    backdrop(c, x, y, w, h, '#dceef6', '#b8d4e4');
    nib(c, 'rgba(255,255,255,0.7)', 3); sline(c, x + w * 0.2, y + 8, x + 8, y + h * 0.3);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#e4f2fa');
    if (id === 'faces') {
      c.fillStyle = '#8ac070'; c.fillRect(18, 250, 184, 52);
      c.fillStyle = '#9a7048'; c.fillRect(66, 186, 16, 116); c.fillRect(62, 182, 24, 6);
      perched(c, 'crw', 70, 182, 1.6, 0, 0, 0);
      nib(c, 'rgba(46,46,68,0.6)', 2); c.setLineDash([4, 5]);
      sline(c, 104, 118, 140, 102); sline(c, 104, 122, 140, 178); c.setLineDash([]);
      face(c, 160, 96, 22, '#f2c8a4', '#7a4a2a', 'hat');
      face(c, 160, 186, 22, '#c8946a', '#2a1e1a', 'glasses');
      tag(c, 'knows your face', 110, 282);
    } else if (id === 'helpers') {
      backdrop(c, 18, 54, 184, 248, '#b8dcf0', '#e8f4ea');
      branch(c, 18, 210, 202, 196, 10); branch(c, 60, 206, 34, 140, 6); branch(c, 150, 199, 186, 130, 6);
      leaves(c, 40, 132, 16, '#6aa85a'); leaves(c, 186, 120, 16, '#6aa85a');
      /* the nest, with two chicks peeping over its rim */
      c.fillStyle = '#5a6a7a'; circ(c, 104, 186, 7); circ(c, 122, 184, 7);
      eye(c, 106, 184, 1.4); eye(c, 124, 182, 1.4);
      c.fillStyle = '#8a6440'; ell(c, 112, 198, 30, 11);
      nib(c, '#6a4a2a', 1.6); for (i = 0; i < 6; i++) sline(c, 86 + i * 10, 192 + (i % 2) * 4, 96 + i * 10, 204 - (i % 2) * 3);
      perched(c, 'crw', 62, 206, 1.0, 0, 0, 0);
      c.save(); c.translate(326, 0); c.scale(-1, 1); perched(c, 'crw', 166, 200, 1.0, 0, 0, 0); c.restore();
      perched(c, 'crw', 116, 186, 1.0, 0, 0, 0.3);
      c.save(); c.translate(150, 96); c.scale(-1, 1); flyer(c, 0, 0, 0.9, 0.15, 0.55, 'square', BLK); c.restore();
      nib(c, '#7a5430', 2.4); sline(c, 120, 104, 136, 98);
      tag(c, 'family helpers', 110, 282);
    } else if (id === 'roost') {
      backdrop(c, 18, 54, 184, 248, '#5a4a7a', '#f0a870');
      c.fillStyle = '#f8d890'; circ(c, 170, 222, 18);
      c.fillStyle = '#2a2438';
      circ(c, 84, 196, 34); circ(c, 120, 186, 38); circ(c, 152, 204, 30); circ(c, 60, 214, 24);
      c.fillRect(104, 210, 12, 92); c.fillRect(18, 262, 184, 40);
      var F = [[40, 80], [62, 96], [88, 74], [110, 98], [134, 78], [160, 96], [182, 70], [50, 124], [76, 140], [100, 120], [128, 134], [154, 122], [178, 140], [36, 156], [196, 110], [140, 60], [70, 64], [120, 156]];
      for (i = 0; i < F.length; i++) vbird(c, F[i][0], F[i][1], 1 + (i % 3) * 0.25, '#2a2438');
      tag(c, 'a giant roost', 110, 282);
    } else if (id === 'diamond') {
      backdrop(c, 18, 54, 184, 248, '#7ab4e0', '#d4eaf6');
      c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, 60, 230, 30, 10); ell(c, 160, 100, 26, 8);
      flyer(c, 122, 162, 2.4, -0.1, 1, 'diamond');
      nib(c, GOLD, 2.4); c.setLineDash([5, 4]); c.beginPath(); c.moveTo(91, 158); c.lineTo(62, 140); c.lineTo(28, 166); c.lineTo(62, 190); c.closePath(); c.stroke(); c.setLineDash([]);
      tag(c, 'diamond tail', 110, 282);
    } else if (id === 'upside') {
      backdrop(c, 18, 54, 184, 248, '#7ab4e0', '#d4eaf6');
      nib(c, 'rgba(255,255,255,0.9)', 2.4); c.setLineDash([5, 5]); c.beginPath(); c.arc(110, 158, 62, 0, TAU); c.stroke(); c.setLineDash([]);
      poly(c, [168, 150, 178, 166, 160, 164], '#ffffff');
      sideFlyer(c, 110, 96, 1.8, 0, true);
      sideFlyer(c, 48, 160, 1.3, -Math.PI / 2, true);
      sideFlyer(c, 112, 220, 1.3, Math.PI, true);
      tag(c, 'flying upside down', 110, 282);
    } else if (id === 'sticks') {
      backdrop(c, 18, 54, 184, 248, '#7ab4e0', '#d4eaf6');
      c.globalAlpha = 0.35; flyer(c, 60, 86, 1.1, 0.2, 1, 'diamond'); c.globalAlpha = 1;
      nib(c, '#8a6440', 4); sline(c, 104, 150, 128, 140);
      nib(c, 'rgba(255,255,255,0.9)', 2); sline(c, 112, 120, 112, 134); sline(c, 122, 116, 122, 130);
      flyer(c, 108, 214, 1.6, -0.75, 1, 'diamond');
      nib(c, 'rgba(255,255,255,0.8)', 2); c.setLineDash([4, 5]); c.beginPath(); c.moveTo(70, 100); c.quadraticCurveTo(40, 190, 88, 236); c.stroke(); c.setLineDash([]);
      tag(c, 'stick catching', 110, 282);
    } else if (id === 'mirror') {
      backdrop(c, 18, 54, 184, 248, '#e8e0d0', '#f4ecdc');
      c.fillStyle = '#c8a87a'; c.fillRect(18, 250, 184, 52);
      mirrorFrame(c, 130, 110, 60, 140);
      c.save(); c.beginPath(); c.rect(130, 110, 60, 140); c.clip();
      c.save(); c.translate(320, 0); c.scale(-1, 1); perched(c, 'mag', 152, 250, 1.3, 0, 0, 0); c.restore();
      c.fillStyle = '#ffd030'; circ(c, 150, 215, 4.5);
      c.restore();
      perched(c, 'mag', 64, 250, 1.3, 0, 0, 0);
      c.fillStyle = '#ffd030'; circ(c, 82, 215, 4.5);
      tag(c, 'mirror sticker', 110, 282);
    } else if (id === 'dome') {
      backdrop(c, 18, 54, 184, 248, '#b8dcf0', '#e8f4ea');
      branch(c, 18, 236, 202, 222, 9); branch(c, 150, 226, 196, 160, 6); leaves(c, 190, 150, 18, '#6aa85a'); leaves(c, 34, 220, 14, '#6aa85a');
      c.fillStyle = '#8a6440'; ell(c, 104, 192, 44, 38);
      nib(c, '#6a4a2a', 2); for (i = 0; i < 14; i++) { var a = i / 14 * TAU; sline(c, 104 + Math.cos(a) * 20, 192 + Math.sin(a) * 18, 104 + Math.cos(a + 0.5) * 46, 192 + Math.sin(a + 0.5) * 40); }
      c.fillStyle = '#2a1e14'; ell(c, 126, 196, 10, 12);
      perched(c, 'mag', 92, 156, 1.1, 0, 0.3, 0);
      tag(c, 'a roof of twigs', 110, 282);
    } else if (id === 'gloss') {
      backdrop(c, 18, 54, 184, 200, '#a8d4f0', '#e4f2fa');
      c.fillStyle = '#7ab060'; c.fillRect(18, 236, 184, 66);
      perched(c, 'mag', 136, 238, 2.0, 0, 1, 0);
      tag(c, 'glossy green tail', 110, 282);
    } else if (id === 'acorns') {
      backdrop(c, 18, 54, 184, 150, '#b8dcf0', '#f0e6c8');
      c.fillStyle = '#8a6440'; c.fillRect(18, 204, 184, 98);
      oakLeaf(c, 40, 196, 1.4, 0.4); oakLeaf(c, 178, 198, 1.4, -0.5);
      c.fillStyle = '#6a4a30'; for (i = 0; i < 3; i++) ell(c, 46 + i * 56, 244, 9, 3);
      acorn(c, 160, 236, 1.6); acorn(c, 34, 236, 1.4);
      perched(c, 'jay', 92, 206, 1.8, 0.4, 0, 1);
      acorn(c, 145, 166, 1.4);
      tag(c, 'thousands buried', 110, 282);
    } else if (id === 'panel') {
      backdrop(c, 18, 54, 184, 248, '#c8e4d0', '#eef6e4');
      branch(c, 18, 222, 202, 210, 9); oakLeaf(c, 40, 206, 1.6, 0.6); oakLeaf(c, 186, 196, 1.6, -0.6);
      perched(c, 'jay', 100, 218, 2.6, 0, 0, 0);
      tag(c, 'blue wing panel', 110, 282);
    } else if (id === 'heard') {
      backdrop(c, 18, 54, 184, 248, '#a8cca0', '#d8ecd0');
      c.fillStyle = '#7a5a3a'; c.fillRect(40, 54, 16, 248); c.fillRect(166, 54, 14, 248);
      branch(c, 56, 190, 150, 176, 6);
      perched(c, 'jay', 100, 184, 1.4, 1, 0, 0);
      leaves(c, 54, 150, 30, '#4a8a3a'); leaves(c, 150, 160, 26, '#5a9a4a'); leaves(c, 110, 90, 32, '#4a8a3a'); leaves(c, 176, 100, 22, '#5a9a4a');
      nib(c, 'rgba(255,255,255,0.95)', 2.4);
      for (i = 0; i < 3; i++) { c.beginPath(); c.arc(134, 156, 10 + i * 9, -0.7, 0.4); c.stroke(); }
      tag(c, 'heard, not seen', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2e2e44';
  var IX = { crw: 238, rav: 284, mag: 330, jay: 376 }, IY = 86;
  var WX = { crw: 222, rav: 310, mag: 222, jay: 310 }, WY = { crw: 140, rav: 140, mag: 206, jay: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how wide the crow's bill is open, 0 to 1: three caws in each go */
  function caw(t) { var b = beat(t) * 3 % 1; return b < 0.35 ? Math.sin(b / 0.35 * Math.PI) : 0; }
  /* how far the raven has rolled over, 0 to 1 (a whole turn) */
  function roll(t) { return ease(clamp((beat(t) - 0.2) / 0.6, 0, 1)); }
  /* the magpie and its sticker: how far its head has bent down (0 to 1), and
     whether the sticker is still on (1) or gone (0) */
  function peel(t) { var b = beat(t); return { dip: b < 0.35 ? 0 : b < 0.5 ? (b - 0.35) / 0.15 : b < 0.7 ? 1 : b < 0.85 ? 1 - (b - 0.7) / 0.15 : 0, on: b < 0.5 ? 1 : 0, fall: clamp((b - 0.5) / 0.3, 0, 1) }; }
  /* the jay and its acorn: how far the acorn has gone into the ground, 0 to 1 */
  function bury(t) { return ease(clamp((beat(t) - 0.25) / 0.45, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    if (k === 'crw') {
      backdrop(c, x, y, WW, WH, '#a8d4f0', '#e4f2fa');
      c.fillStyle = '#9a7048'; c.fillRect(x + 22, y + 46, 10, 16);
      var o = lit ? caw(t) : 0;
      perched(c, 'crw', x + 26, y + 47, 0.75, o, 0, 0);
      if (o > 0.2) { nib(c, INK, 1.6); for (var i = 0; i < 2; i++) { c.beginPath(); c.arc(x + 52, y + 18, 5 + i * 6, -0.8, 0.8); c.stroke(); } }
    } else if (k === 'rav') {
      backdrop(c, x, y, WW, WH, '#7ab4e0', '#d4eaf6');
      var r = lit ? roll(t) : 0, px = x + 10 + (lit ? beat(t) : 0.5) * 64;
      flyer(c, px, y + 30, 0.8, 0, Math.cos(r * TAU), 'diamond');
    } else if (k === 'mag') {
      backdrop(c, x, y, WW, WH, '#e8e0d0', '#f4ecdc');
      mirrorFrame(c, x + 56, y + 6, 24, 56);
      var P = lit ? peel(t) : { dip: 0, on: 1, fall: 0 };
      c.save(); c.beginPath(); c.rect(x + 56, y + 6, 24, 56); c.clip();
      c.save(); c.translate(2 * (x + 66), 0); c.scale(-1, 1); perched(c, 'mag', x + 58, y + 62, 0.62, 0, 0, P.dip); c.restore();
      if (P.on) { c.fillStyle = '#ffd030'; circ(c, x + 65, y + 45, 2.4); }
      c.restore();
      perched(c, 'mag', x + 24, y + 62, 0.62, 0, 0, P.dip);
      if (P.on) { c.fillStyle = '#ffd030'; circ(c, x + 33, y + 45, 2.4); }
      else if (P.fall < 1) { c.fillStyle = '#ffd030'; circ(c, x + 36, y + 46 + P.fall * 14, 2.4); }
    } else {
      backdrop(c, x, y, WW, WH, '#b8dcf0', '#f0e6c8');
      c.fillStyle = '#8a6440'; c.fillRect(x, y + 48, WW, 14);
      var b = lit ? bury(t) : 0;
      perched(c, 'jay', x + 30, y + 49, 0.7, 0, 0, b > 0 ? 0.6 : 0);
      if (b < 1) acorn(c, x + 46, y + 46 + b * 8, 0.8);
      if (b > 0.6) { c.fillStyle = '#6a4a30'; ell(c, x + 46, y + 50, 6 * (b - 0.6) / 0.4 + 0.5, 2); }
    }
    c.restore();
  }
  var SAY = { crw: 'a crow cawing', rav: 'a raven rolling over', mag: 'a magpie at a mirror', jay: 'a jay burying an acorn' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-corvids', BG, 0.6, function (e2) {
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
    c.fillStyle = k === 'rav' ? '#7ab4e0' : '#dceef6'; c.fillRect(x - 15, y - 15, 30, 30);
    if (k === 'rav') flyer(c, x + 3, y, 0.42, -0.2, 1, 'diamond');
    else perched(c, k, x - 4, y + 13, k === 'mag' ? 0.5 : 0.62, 0, k === 'mag' ? 0.3 : 0, 0);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which bird is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Corvids = GG.dr.kit('corvids', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.caw = caw; SET.roll = roll; SET.peel = peel; SET.bury = bury;
  GG.pickTable(SET, {
    key: 'corvids', pre: 'uo', per: PER_DAY, order: order, qs: QS, facts: GG.CORVIDS_FACTS, next: 'nextCard',
    intro: 'Here are four birds of the crow family: the crow, the raven, the magpie and the jay.',
    q: 'Which bird of the crow family is it?',
    run: 'Off to find out\u2026', more: 'And a question about the crow family:',
    at: 'the crow family board'
  });
  GG.tableBase(SET, { label: ['CROW FAMILY', 'crow family board'], prompt: ['Tap to look at the crow family', 'Tap to look at today\u2019s crow family cards'], spot: [311, 300, -1180, 14, true, 2], key: 'corvids', pre: 'uo', hint: 'Near here there is a crow family board. Is each card about a crow, a raven, a magpie or a jay?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold bird on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2e2e44'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#ffd84a'; c.beginPath(); c.ellipse(-1, -31, 9, 5.5, -0.3, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(7, -38, 4.5, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(10, -40); c.lineTo(16, -38); c.lineTo(10, -36); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(-8, -30); c.lineTo(-16, -24); c.lineTo(-14, -21); c.lineTo(-6, -27); c.closePath(); c.fill();
    }], draw: ['uo-stage', GG.dr.scene(SET, 'screen-corvids', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
