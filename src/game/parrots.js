/* Guin's Garden - v1.436: Macaw, cockatoo, kea or budgerigar?

   A board of four kinds of parrot: the macaw, the cockatoo, the kea and
   the budgerigar. Each day three cards come up, each about one of them,
   and she says which parrot it is about. On the board on the right, the
   card's parrot does something in its little window: the macaw flies in
   with its long tail streaming, the cockatoo raises its crest and bobs to
   a beat, the kea lifts a wing to show the orange beneath, or the
   budgerigar hops along its perch to ring a little bell.

   Sources (Wikipedia, Macaw, Cockatoo, Kea and Budgerigar):
   - macaws: large New World parrots, long-tailed and often colourful,
     native to Central and South America and Mexico; 19 species; the
     largest are the hyacinth, Buffon's (great green) and green-winged
     macaws, and the smallest, the red-shouldered macaw, is no larger than
     some parakeets; proportionately larger beaks, long tails and bare,
     light-coloured facial patches; a macaw's facial feather pattern is as
     unique as a fingerprint;
   - cockatoos: parrots of the family Cacatuidae, found naturally only in
     Australia, Indonesia, the Philippines and some Pacific regions; a
     movable headcrest, present in all cockatoos, raised when the bird
     lands from flying or when it is aroused; mainly white, grey or black;
     larger than other parrots on average, the cockatiel being the
     smallest; larger cockatoos can live 30 to 70 years, cockatiels about
     20; loud, social, in colourful and noisy flocks; research in 2008
     with an Eleonora cockatoo named Snowball found him synchronising his
     movements to the beat, and many cockatoos dance to music; palm
     cockatoos communicate over large distances by drumming on a branch
     with a stick;
   - kea: endemic to the forested and alpine regions of the South Island
     of New Zealand; one of the few parrots to regularly spend time above
     the tree line; mostly olive-green, with brilliant orange under its
     wings; 46 to 50 cm long; can solve logical puzzles, such as pushing
     and pulling things in a certain order, and has been filmed preparing
     and using tools; called the clown of the mountains; a group is a
     circus; voted New Zealand Bird of the Year in 2017; the youngest
     section of Scouts New Zealand is named after it;
   - budgerigar: wild throughout the drier parts of Australia; green and
     yellow with black, scalloped markings on the nape, back and wings;
     the cere is blue in mature males and brownish in females; wild ones
     average 18 cm long; bred in many other colours in captivity; perhaps
     the most popular pet bird in the world; Puck holds the record for the
     largest vocabulary of any bird, 1,728 words; males easily learn from
     a few dozen to a hundred words; tame budgerigars play with toys.
   (The bird feet board has the parrot's toes, and the garden's own
   budgie, cockatiel, macaw and grey parrot have facts of their own, so
   this board keeps to other things.)

   Other files: index.html (#screen-parrots), css/style.css (#xq-stage),
   src/data/changelog.js and the notebook's topic list (Kinds of animal,
   with the duck family). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(36,90,58,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10935;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#bfe2f6', SKY1 = '#e8f4fa', LEAF = '#4a9a4a', LEAFD = '#2e7a3a', BARK = '#7a5434', BARKD = '#5a3c22',
    SNOW = '#f6f8fc', ROCK = '#8a8e96', ROCKD = '#6a6e76', BRASS = '#d8b050', BRASSD = '#a8823a';
  /* each parrot's colours, for the garden's own parrot drawing (GG.AnimalArt) */
  var ART = {
    mac: { shape: 'parrot', body: '#e0392f', wing: '#f0b02a', face: '#f6f0e4', beak: '#efe8d8', accent: '#2f6bc0', cheek: '#f6f0e4', longtail: true, wingTip: '#2f6bc0' },
    hya: { shape: 'parrot', body: '#3a4ab8', wing: '#4a5ac8', face: '#f2d04a', beak: '#30303a', accent: '#2a3aa0', cheek: '#f2d04a', longtail: true },
    grn: { shape: 'parrot', body: '#5ab04a', wing: '#4aa0c8', face: '#f6f0e4', beak: '#30303a', accent: '#d84a3a', cheek: '#f6f0e4', longtail: true, wingTip: '#2f6bc0' },
    gwm: { shape: 'parrot', body: '#c8302a', wing: '#3aa05a', face: '#f6f0e4', beak: '#efe8d8', accent: '#2f6bc0', cheek: '#f6f0e4', longtail: true, wingTip: '#2f6bc0' },
    rsm: { shape: 'parrot', body: '#4aa04a', wing: '#3a8a3a', face: '#f6f0e4', beak: '#30303a', accent: '#3a8a3a', cheek: '#f6f0e4', longtail: true, wingTip: '#2f5ab0' },
    cok: { shape: 'parrot', body: '#f8f8f4', wing: '#ececE6', face: '#f8f8f4', beak: '#3e3e46', accent: '#e4e4dc', cheek: '#f8f8f4' },
    palm: { shape: 'parrot', body: '#3a3a42', wing: '#46464e', face: '#d8403a', beak: '#26262c', accent: '#30303a', cheek: '#d8403a' },
    kea: { shape: 'parrot', body: '#6e7e3e', wing: '#7e8e48', face: '#6e7e3e', beak: '#5e5e62', accent: '#56662e', cheek: '#6e7e3e', wingTip: '#e8742a' },
    bud: { shape: 'parrot', body: '#8fd44a', wing: '#c8e88a', face: '#f2f4d8', beak: '#c8b070', accent: '#3f6b28', cheek: '#5fa8d8', bars: true },
    budb: { shape: 'parrot', body: '#5ab0e8', wing: '#c8e4f4', face: '#f4f6fa', beak: '#c8b070', accent: '#2a4a78', cheek: '#2a5aa8', bars: true },
    budw: { shape: 'parrot', body: '#f2f2ee', wing: '#e8e8f0', face: '#f6f6f2', beak: '#c8b070', accent: '#9a9aa8', cheek: '#8a9ad8', bars: true },
    budy: { shape: 'parrot', body: '#f2d84a', wing: '#f8ec9a', face: '#fafae0', beak: '#c8b070', accent: '#b89a2a', cheek: '#c8c8f0', bars: true }
  };
  var CREST = '#f6d23a';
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
  /* a parrot standing with its feet at (x, y), s its size, facing right
     unless left; it is the garden's own parrot drawing, in this parrot's
     colours */
  function parrot(c, k, x, y, s, left) {
    if (GG.AnimalArt) GG.AnimalArt.draw(c, { id: 'board_' + k, art: ART[k], size: 1 }, x, y, s, !!left, 0.3, 0, null);
  }
  /* where a point of the parrot drawing lands, from its own units (u, v) */
  function at(x, y, s, left, u, v) { return [x + (left ? -u : u) * s, y - 14 * s + v * s]; }
  /* a cockatoo's yellow crest, on a parrot at (x, y); up from 0 (lying
     back along its head) to 1 (raised high) */
  function crest(c, x, y, s, left, up) {
    var h = at(x, y, s, left, 7.6, -13), d = left ? -1 : 1;
    nib(c, CREST, Math.max(1, 1.9 * s)); c.lineCap = 'round';
    for (var i = 0; i < 5; i++) {
      var a0 = Math.PI * (1.05 - i * 0.04), a1 = Math.PI * (0.62 - i * 0.07), a = a0 + (a1 - a0) * up, L = (6 + i * 1.4 + up * 3) * s;
      var ex = h[0] + Math.cos(a) * L * d, ey = h[1] - Math.sin(a) * L;
      c.beginPath(); c.moveTo(h[0], h[1]); c.quadraticCurveTo(h[0] + Math.cos(a + 0.3) * L * 0.5 * d, h[1] - Math.sin(a + 0.3) * L * 0.5, ex, ey); c.stroke();
    }
  }
  /* a wing raised from the parrot's shoulder, lift from 0 (lying back,
     nearly folded) to 1 (raised high), showing its underside; top is the
     colour along its front edge */
  function wing(c, x, y, s, left, lift, top, under) {
    var sh = at(x, y, s, left, -1, -5);
    c.save(); c.translate(sh[0], sh[1]); c.scale(left ? -s : s, s); c.rotate(-(1 - clamp(lift, 0, 1)) * 1.3);
    c.fillStyle = under;
    c.beginPath(); c.moveTo(3, 1); c.lineTo(2, -8); c.quadraticCurveTo(-1, -15, -9, -21); c.lineTo(-13, -17); c.lineTo(-14, -10); c.lineTo(-10, -3); c.lineTo(-4, 3); c.closePath(); c.fill();
    c.strokeStyle = top; c.lineWidth = 2.6; c.lineCap = 'round';
    c.beginPath(); c.moveTo(3, 1); c.lineTo(2, -8); c.quadraticCurveTo(-1, -15, -9, -21); c.stroke();
    c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 0.8;
    [[-11, -17], [-12, -11], [-9, -4]].forEach(function (q) { c.beginPath(); c.moveTo(-1, -3); c.lineTo(q[0], q[1]); c.stroke(); });
    c.restore();
  }
  /* a branch from (x0, y0) to (x1, y1), with a few leaves */
  function branch(c, x0, y0, x1, y1, w, leaves) {
    nib(c, BARK, w); sline(c, x0, y0, x1, y1);
    nib(c, BARKD, Math.max(1, w * 0.25)); sline(c, x0, y0 + w * 0.3, x1, y1 + w * 0.3);
    if (!leaves) return;
    c.fillStyle = LEAF;
    for (var i = 0; i < leaves; i++) { var u = (i + 0.5) / leaves, lx = x0 + (x1 - x0) * u, ly = y0 + (y1 - y0) * u; ell(c, lx, ly - w * 0.9, w * 0.9, w * 0.45, i % 2 ? 0.5 : -0.5); }
  }
  /* snowy mountains along the bottom, from x to x + w, peaks h tall */
  function peaks(c, x, y, w, h) {
    var n = 3, pw = w / n;
    for (var i = 0; i < n + 1; i++) {
      var px = x + i * pw - pw * 0.2, ph = h * (i % 2 ? 0.8 : 1);
      c.fillStyle = ROCKD; c.beginPath(); c.moveTo(px - pw * 0.7, y); c.lineTo(px, y - ph); c.lineTo(px + pw * 0.7, y); c.closePath(); c.fill();
      c.fillStyle = SNOW; c.beginPath(); c.moveTo(px - pw * 0.22, y - ph * 0.68); c.lineTo(px, y - ph); c.lineTo(px + pw * 0.22, y - ph * 0.68); c.lineTo(px + pw * 0.08, y - ph * 0.72); c.lineTo(px - pw * 0.06, y - ph * 0.66); c.closePath(); c.fill();
    }
  }
  /* a little brass bell hanging from (x, y), swung by angle a */
  function bell(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    nib(c, '#8a8a92', Math.max(0.8, 1.2 * s)); sline(c, 0, 0, 0, 6 * s);
    c.fillStyle = BRASS; c.beginPath(); c.moveTo(-5 * s, 15 * s); c.quadraticCurveTo(-5 * s, 6 * s, 0, 6 * s); c.quadraticCurveTo(5 * s, 6 * s, 5 * s, 15 * s); c.closePath(); c.fill();
    c.fillStyle = BRASSD; c.fillRect(-5.5 * s, 14 * s, 11 * s, 2 * s); circ(c, 0, 17 * s, 1.6 * s);
    c.restore();
  }
  /* a little music note, drawn, its head at (x, y) */
  function note(c, x, y, s, col) {
    c.fillStyle = col; ell(c, x, y, 3 * s, 2.2 * s, -0.4);
    nib(c, col, Math.max(1, 1.2 * s)); sline(c, x + 2.6 * s, y - 0.6 * s, x + 2.6 * s, y - 11 * s); sline(c, x + 2.6 * s, y - 11 * s, x + 6 * s, y - 8 * s);
  }
  var KINDS = [
    { id: 'mac', name: 'Macaw', short: 'Macaw', secret: 'A very long tail' },
    { id: 'cok', name: 'Cockatoo', short: 'Cockatoo', secret: 'A crest that rises' },
    { id: 'kea', name: 'Kea', short: 'Kea', secret: 'Orange underwings' },
    { id: 'bud', name: 'Budgerigar', short: 'Budgerigar', secret: 'Small, with wavy lines' }
  ];
  var CARDS = [
    { id: 'facepattern', k: 'mac', name: 'A face all its own', ask: 'The pattern of little feathers on its bare, pale face is as unique as a fingerprint.',
      says: 'Macaw! No two have quite the same face.' },
    { id: 'ninetkinds', k: 'mac', name: 'Nineteen kinds', ask: 'There are 19 kinds of it, and the biggest are the hyacinth, the great green and the green-winged.',
      says: 'Macaw! The smallest is the red-shouldered macaw.' },
    { id: 'beaktail', k: 'mac', name: 'Big beak, long tail', ask: 'A big, colourful parrot from Central and South America and Mexico, with a big beak and a long tail.',
      says: 'Macaw! Its face has a bare, pale patch.' },
    { id: 'crestup', k: 'cok', name: 'Up goes the crest', ask: 'It raises the crest of feathers on its head when it lands, or when it is excited.',
      says: 'Cockatoo! Every kind of cockatoo has a crest.' },
    { id: 'snowball', k: 'cok', name: 'Snowball dances', ask: 'In 2008, scientists found that one of these birds, named Snowball, could move in time to the beat of music.',
      says: 'Cockatoo! Many of them dance to music.' },
    { id: 'drummer', k: 'cok', name: 'A drumming bird', ask: 'One kind, the palm one, drums on a branch with a stick to call to others far away.',
      says: 'Cockatoo! Cockatoos live in loud, busy flocks.' },
    { id: 'mtnclown', k: 'kea', name: 'Mountain clown', ask: 'It is called the clown of the mountains, and a group of them is called a circus.',
      says: 'Kea! It lives in the mountains of New Zealand\u2019s South Island.' },
    { id: 'puzzler', k: 'kea', name: 'A puzzle solver', ask: 'It can solve puzzles, such as pushing and pulling things in the right order, and it can use tools.',
      says: 'Kea! It is clever and very curious.' },
    { id: 'birdyear', k: 'kea', name: 'Bird of the Year', ask: 'New Zealand voted it Bird of the Year in 2017, and its youngest Scouts are named after it.',
      says: 'Kea! It often spends time up above the tree line.' },
    { id: 'bluecere', k: 'bud', name: 'A blue cere', ask: 'The patch above its beak is usually blue on the males and brown on the females.',
      says: 'Budgerigar! That patch is called the cere.' },
    { id: 'recordtalk', k: 'bud', name: 'A record talker', ask: 'One of them, named Puck, holds the record for knowing the most words of any bird: 1,728.',
      says: 'Budgerigar! Males often learn dozens of words.' },
    { id: 'greenyellow', k: 'bud', name: 'Green and yellow', ask: 'Wild ones are green and yellow, with black wavy markings, but pet ones come in many colours.',
      says: 'Budgerigar! Wild ones live in the drier parts of Australia.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'kindsq', q: 'How many kinds of macaw are there?',
      opts: ['19', '5', '40'], right: 0,
      why: 'There are 19 kinds of macaw.' },
    { id: 'crestq', q: 'What does a cockatoo raise when it lands, or when it is excited?',
      opts: ['Its crest', 'Its tail', 'One foot'], right: 0,
      why: 'It raises the crest of feathers on its head.' },
    { id: 'whereq', q: 'Where do kea live?',
      opts: ['New Zealand', 'The Himalayas', 'Peru'], right: 0,
      why: 'Kea live on the South Island of New Zealand.' },
    { id: 'groupq', q: 'What is a group of kea called?',
      opts: ['A circus', 'A choir', 'A parliament'], right: 0,
      why: 'A group of kea is called a circus.' },
    { id: 'puckq', q: 'How many words did Puck the budgerigar know?',
      opts: ['1,728', 'About 50', '10,000'], right: 0,
      why: 'Puck knew 1,728 words, the most of any bird.' },
    { id: 'wildq', q: 'What colours are wild budgerigars?',
      opts: ['Green and yellow', 'Blue and white', 'Purple and orange'], right: 0,
      why: 'Wild budgerigars are green and yellow, with black wavy markings.' },
    { id: 'snowq', q: 'In which year did scientists find that Snowball the cockatoo could dance to a beat?',
      opts: ['2008', '1908', '1958'], right: 0,
      why: 'It was in 2008.' },
    { id: 'faceq', q: 'The pattern of feathers on a macaw\u2019s face is as unique as what?',
      opts: ['A fingerprint', 'A snowflake', 'A rainbow'], right: 0,
      why: 'A macaw\u2019s face pattern is as unique as a fingerprint.' }
  ];
  GG.PARROTS_FACTS = [
    'There are 19 kinds of macaw, and the biggest are the hyacinth, the great green and the green-winged macaws.',
    'Macaws live in Central and South America, and in Mexico.',
    'A macaw has a big beak, a long tail and a bare, pale patch on its face.',
    'Every kind of cockatoo has a crest of feathers that it can raise and lower.',
    'Cockatoos live in Australia, Indonesia, the Philippines and some places in the Pacific.',
    'The cockatiel is the smallest kind of cockatoo.',
    'Big cockatoos can live for 30 to 70 years, and cockatiels for about 20.',
    'Kea live in the forests and mountains of the South Island of New Zealand.',
    'A kea is mostly olive green, with bright orange under its wings.',
    'A kea is a large parrot, 46 to 50 cm long.',
    'Wild budgerigars are about 18 cm long, and live in the drier parts of Australia.',
    'Budgerigars may be the most popular pet birds in the world.'
  ];
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, p;
    if (id === 'facepattern') {
      backdrop(c, 18, 54, 184, 248, '#a8dcb8', '#e2f4e6');
      parrot(c, 'mac', 40, 300, 5.6, false);
      /* rows of tiny feathers across its pale face patch */
      p = at(40, 300, 5.6, false, 10.4, -9.4);
      nib(c, '#7a2a24', 1.6);
      for (i = 0; i < 3; i++) for (var j = 0; j < 4; j++) { var fx = p[0] - 9 + j * 5 + (i % 2) * 2.5, fy = p[1] + 1 + i * 4.5; sline(c, fx, fy, fx + 2.6, fy + 0.6); }
      tag(c, 'a face all its own', 110, 282);
    } else if (id === 'ninetkinds') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      branch(c, 18, 196, 202, 190, 7, 4);
      parrot(c, 'hya', 50, 190, 2.1, false);
      parrot(c, 'grn', 104, 190, 1.9, false);
      parrot(c, 'gwm', 154, 189, 2.0, false);
      branch(c, 60, 252, 180, 250, 5, 0);
      parrot(c, 'rsm', 120, 248, 1.1, false);
      box(c, '19', 168, 84, 44);
      tag(c, 'nineteen kinds', 110, 282);
    } else if (id === 'beaktail') {
      backdrop(c, 18, 54, 184, 248, '#a8dcb8', '#e2f4e6');
      branch(c, 18, 212, 202, 202, 9, 5);
      parrot(c, 'mac', 104, 206, 3.6, false);
      tag(c, 'big beak, long tail', 110, 282);
    } else if (id === 'crestup') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      branch(c, 18, 224, 202, 214, 8, 4);
      parrot(c, 'cok', 100, 219, 3.4, false);
      crest(c, 100, 219, 3.4, false, 1);
      tag(c, 'up goes the crest', 110, 282);
    } else if (id === 'snowball') {
      backdrop(c, 18, 54, 184, 248, '#e8d8f4', '#f6eefa');
      branch(c, 40, 226, 180, 226, 7, 0);
      c.save(); c.translate(102, 222); c.rotate(-0.12); parrot(c, 'cok', 0, 0, 3.1, false); crest(c, 0, 0, 3.1, false, 0.85); c.restore();
      note(c, 40, 130, 2, '#8a5ac8'); note(c, 168, 112, 2.2, '#c85a9a'); note(c, 160, 176, 1.8, '#5a8ac8');
      box(c, '2008', 56, 84, 64);
      tag(c, 'Snowball dances', 110, 282);
    } else if (id === 'drummer') {
      backdrop(c, 18, 54, 184, 248, '#a8dcb8', '#e2f4e6');
      branch(c, 18, 212, 202, 204, 10, 3);
      parrot(c, 'palm', 84, 206, 3.2, false);
      p = at(84, 206, 3.2, false, 10, 6);
      nib(c, '#b8905a', 4); sline(c, p[0] - 4, p[1] - 22, p[0] + 26, p[1] + 2);
      nib(c, 'rgba(90,60,40,0.6)', 2.4);
      for (i = 0; i < 3; i++) { c.beginPath(); c.arc(p[0] + 30, p[1] + 2, 10 + i * 9, -0.9, 0.3); c.stroke(); }
      tag(c, 'a drumming bird', 110, 282);
    } else if (id === 'mtnclown') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ee', '#e8f2fa');
      peaks(c, 18, 236, 184, 120);
      c.fillStyle = ROCK; ell(c, 110, 250, 90, 22);
      c.fillStyle = SNOW; ell(c, 110, 236, 70, 8);
      parrot(c, 'kea', 64, 240, 2.1, false);
      parrot(c, 'kea', 150, 238, 2.1, true);
      c.save(); c.translate(110, 150); c.rotate(-0.5); parrot(c, 'kea', 0, 0, 1.9, false); wing(c, 0, 0, 1.9, false, 1, '#6e7e3e', '#e8742a'); c.restore();
      tag(c, 'mountain clown', 110, 282);
    } else if (id === 'puzzler') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ee', '#e8f2fa');
      c.fillStyle = ROCK; c.fillRect(18, 236, 184, 66);
      /* a wooden puzzle box with a peg to pull and a button to push */
      c.fillStyle = '#c89a5a'; c.fillRect(110, 168, 76, 68);
      c.fillStyle = '#a87a3a'; c.fillRect(110, 168, 76, 6);
      c.fillStyle = '#8a5a2a'; c.fillRect(118, 186, 20, 8); c.fillStyle = '#e8c070'; c.fillRect(100, 186, 22, 8);
      c.fillStyle = '#d8403a'; circ(c, 162, 210, 8);
      parrot(c, 'kea', 62, 236, 3.2, false);
      tag(c, 'a puzzle solver', 110, 282);
    } else if (id === 'birdyear') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ee', '#e8f2fa');
      peaks(c, 18, 240, 184, 90);
      c.fillStyle = ROCK; ell(c, 100, 256, 70, 18);
      parrot(c, 'kea', 92, 244, 3.4, false);
      /* a rosette */
      c.fillStyle = '#3a6ac8'; c.beginPath(); c.moveTo(152, 150); c.lineTo(146, 182); c.lineTo(154, 176); c.lineTo(160, 184); c.closePath(); c.fill();
      c.fillStyle = '#3a6ac8'; c.beginPath(); c.moveTo(160, 150); c.lineTo(172, 182); c.lineTo(164, 177); c.lineTo(158, 184); c.closePath(); c.fill();
      c.fillStyle = GOLD; for (i = 0; i < 10; i++) { var a = i * TAU / 10; circ(c, 156 + Math.cos(a) * 12, 140 + Math.sin(a) * 12, 6); }
      c.fillStyle = '#f8e88a'; circ(c, 156, 140, 10);
      box(c, '2017', 60, 84, 64);
      tag(c, 'Bird of the Year', 110, 282);
    } else if (id === 'bluecere') {
      backdrop(c, 18, 54, 184, 248, '#f4ecd8', '#faf6ea');
      parrot(c, 'bud', 34, 290, 5.0, false);
      p = at(34, 290, 5.0, false, 13.4, -12.6);
      c.fillStyle = '#3a7ad8'; ell(c, p[0], p[1], 5.5, 4, 0.3);
      nib(c, GOLD, 3); c.beginPath(); c.arc(p[0], p[1], 14, 0, TAU); c.stroke();
      tag(c, 'a blue cere', 110, 282);
    } else if (id === 'recordtalk') {
      backdrop(c, 18, 54, 184, 248, '#f4ecd8', '#faf6ea');
      nib(c, '#a8823a', 4); sline(c, 30, 236, 150, 236);
      parrot(c, 'bud', 76, 232, 3.6, false);
      /* a speech bubble */
      c.fillStyle = '#ffffff'; GG.roundRect(c, 112, 70, 82, 46, 14); c.fill();
      c.beginPath(); c.moveTo(126, 112); c.lineTo(118, 132); c.lineTo(140, 114); c.closePath(); c.fill();
      words(c, '1,728', 153, 93, 20, INK);
      tag(c, 'a record talker', 110, 282);
    } else if (id === 'greenyellow') {
      backdrop(c, 18, 54, 184, 248, '#f2e2b8', '#faf2dc');
      branch(c, 18, 150, 202, 146, 7, 3);
      parrot(c, 'bud', 104, 148, 3.0, false);
      nib(c, '#a8823a', 4); sline(c, 30, 238, 190, 238);
      parrot(c, 'budb', 56, 234, 1.8, false); parrot(c, 'budw', 108, 234, 1.8, false); parrot(c, 'budy', 160, 234, 1.8, true);
      tag(c, 'green and yellow', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#245a3a';
  var IX = { mac: 238, cok: 284, kea: 330, bud: 376 }, IY = 86;
  var WX = { mac: 222, cok: 310, kea: 222, bud: 310 }, WY = { mac: 140, cok: 140, kea: 206, bud: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* the macaw flying in to land: [how far across, from 0 off the left to 1
     on its branch; how high its wings are, 0 to 1] */
  function flying(f) {
    var u = clamp((+f || 0) / 0.6, 0, 1);
    return [ease(u), u < 1 ? 0.5 + 0.5 * Math.sin((+f || 0) * 40) : 0];
  }
  /* how high the cockatoo's crest is, 0 to 1, and how far it bobs to the beat */
  function cresting(f) {
    var u = +f || 0, up = u < 0.15 ? 0 : u < 0.3 ? ease((u - 0.15) / 0.15) : u < 0.85 ? 1 : 1 - ease((u - 0.85) / 0.15);
    var bob = u > 0.32 && u < 0.84 ? Math.abs(Math.sin((u - 0.32) * Math.PI * 8)) : 0;
    return [up, bob];
  }
  /* the kea: [how far it has hopped up onto the rock, 0 to 1; how high its
     wing is lifted, 0 to 1] */
  function hopping(f) {
    var u = +f || 0;
    return [ease(clamp(u / 0.3, 0, 1)), u < 0.4 ? 0 : u < 0.55 ? ease((u - 0.4) / 0.15) : u < 0.85 ? 1 : 1 - ease((u - 0.85) / 0.15)];
  }
  /* the budgerigar: [how far along its perch, 0 to 1; how far the bell has
     swung, in radians] */
  function ringing(f) {
    var u = +f || 0, x = ease(clamp(u / 0.45, 0, 1)), sw = 0;
    if (u > 0.5) sw = 0.6 * Math.sin((u - 0.5) * 30) * Math.max(0, 1 - (u - 0.5) / 0.5);
    return [x, sw];
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, q;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'mac') {
      backdrop(c, x, y, WW, WH, '#a8dcb8', '#e2f4e6');
      branch(c, x + 30, y + 40, x + 84, y + 38, 3, 2);
      q = lit ? flying(f) : [1, 0];
      var mx = x - 20 + q[0] * 76, my = y + 39 - (1 - q[0]) * 14;
      parrot(c, 'mac', mx, my, 1.05, false);
      if (q[0] < 1) wing(c, mx, my, 1.05, false, q[1], '#2f6bc0', '#e04030');
    } else if (k === 'cok') {
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      branch(c, x, y + 48, x + 84, y + 46, 3, 3);
      q = lit ? cresting(f) : [0, 0];
      var by = y + 47 - q[1] * 2;
      parrot(c, 'cok', x + 38, by, 1.15, false);
      crest(c, x + 38, by, 1.15, false, q[0]);
    } else if (k === 'kea') {
      backdrop(c, x, y, WW, WH, '#a8d0ee', '#e8f2fa');
      peaks(c, x, y + 44, WW, 30);
      c.fillStyle = ROCK; ell(c, x + 50, y + 56, 30, 10);
      c.fillStyle = SNOW; ell(c, x + 50, y + 49, 22, 3);
      q = lit ? hopping(f) : [1, 0];
      var kx = x + 14 + q[0] * 32, ky = y + 60 - q[0] * 11 - Math.sin(q[0] * Math.PI) * 8;
      parrot(c, 'kea', kx, ky, 1.1, false);
      if (q[1] > 0) wing(c, kx, ky, 1.1, false, q[1], '#6e7e3e', '#e8742a');
    } else {
      backdrop(c, x, y, WW, WH, '#f4ecd8', '#faf6ea');
      nib(c, '#a8823a', 2.6); sline(c, x + 6, y + 48, x + 78, y + 48);
      nib(c, '#8a8a92', 1); sline(c, x + 70, y + 6, x + 70, y + 20);
      q = lit ? ringing(f) : [0, 0];
      bell(c, x + 70, y + 20, 0.9, q[1]);
      parrot(c, 'bud', x + 16 + q[0] * 36, y + 47, 1.0, false);
    }
    c.restore();
  }
  var SAY = { mac: 'flies in, tail streaming', cok: 'crest up, then dance', kea: 'a wing up: orange!', bud: 'hop, hop, ring!' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-parrots', BG, 0.6, function (e2) {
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
    backdrop(c, x - 15, y - 15, 30, 30, k === 'kea' ? '#a8d0ee' : k === 'bud' ? '#f4ecd8' : SKY0, k === 'kea' ? '#e8f2fa' : k === 'bud' ? '#faf6ea' : SKY1);
    if (k === 'cok') { parrot(c, 'cok', x - 3, y + 20, 0.95, false); crest(c, x - 3, y + 20, 0.95, false, 1); }
    else parrot(c, k, x - 3, y + 18, k === 'bud' ? 1.0 : 0.95, false);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which parrot is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Parrots = GG.dr.kit('parrots', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.flying = flying; SET.cresting = cresting; SET.hopping = hopping; SET.ringing = ringing;
  GG.pickTable(SET, {
    key: 'parrots', pre: 'xq', per: PER_DAY, order: order, qs: QS, facts: GG.PARROTS_FACTS, next: 'nextCard',
    intro: 'The macaw, the cockatoo, the kea and the budgerigar are four kinds of parrot.',
    q: 'Which parrot is it?',
    run: 'Off to find out\u2026', more: 'And a question about parrots:',
    at: 'the parrots board'
  });
  GG.tableBase(SET, { label: ['PARROTS', 'parrots board'], prompt: ['Tap to look at the parrots', 'Tap to look at today\u2019s parrots cards'], spot: [363, 1180, 300, 14, true, 2], key: 'parrots', pre: 'xq', hint: 'Near here there is a parrots board. Is each card about the macaw, the cockatoo, the kea or the budgerigar?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a macaw on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      backdrop(c, -15, -47, 30, 28, '#a8dcb8', '#e2f4e6');
      c.lineCap = 'round'; c.lineJoin = 'round';
      parrot(c, 'mac', -3, -22, 0.75, false);
    }], draw: ['xq-stage', GG.dr.scene(SET, 'screen-parrots', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
