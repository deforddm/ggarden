/* Guin's Garden - v1.355: Rubbing, syrinx, vocal sac or drumming?

   An animal calls board: on the left of the card, a picture about one of
   four ways animals make the sounds they call with: rubbing (a cricket's
   chirp, one wing rubbed over the other), a syrinx (a bird's song, made
   deep in its chest), a vocal sac (a frog's call, puffed from a stretchy
   pouch) or drumming (a woodpecker tapping a beat); on the right, four
   little windows, where the card's one lights up in gold and comes to
   life. Each day three cards come up, one at a time, out of twelve, and
   she says which it is. The sound boards have loudness, what sound moves
   through and the orchestra, and the owls board has an owl's voice box,
   but none sorts how animals make their calls. Checked (December 2026):
   - Smithsonian (Torch, "Why don't female crickets chirp?"): crickets rub
     one wing quickly over the surface of the other wing, which is called
     stridulation; males are the only ones that make noise, because females
     have no sound-producing structures on their wings; the female hears
     very well and comes to a male signalling from some distance away.
   - Cornell Lab of Ornithology, Bird Academy, "How and Why Birds Sing": the
     syrinx is an organ where the trachea splits into two bronchial tubes;
     each side is controlled on its own, so birds can make two unrelated
     pitches at once, and switch sides mid-note; songbirds begin learning
     their songs while still in the nest, then practise after fledging
     until they match their tutor's; early practice songs are messy.
   - US Fish and Wildlife Service, "What's all the croaking about?": male
     frogs and toads call by breathing in and bouncing the air between
     their single or paired vocal sacs and their lungs, which makes their
     vocal cords vibrate; calling attracts mates in the breeding season,
     and females move toward the calls; most calling is in the evening,
     some by day or after rain; the American toad puffs out its vocal sac
     for a long trill; the green frog's call is a deep boink and the spring
     peeper's a high peep.
   - Cornell Lab of Ornithology, All About Birds, "How to recognize
     woodpeckers by their drumming": drumming does the same job as song
     does for songbirds, advertising a territory and helping attract mates;
     in most kinds both males and females drum; they pick metal to make the
     loudest possible sound; a hairy woodpecker drums about 26 beats a
     second and a downy about 17.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.animalsounds = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,34,28,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8505;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'rub', name: 'Rubbing', short: 'Rubbing', secret: 'Rubs its wings' },
    { id: 'syr', name: 'Syrinx', short: 'Syrinx', secret: 'Inside a bird\u2019s chest' },
    { id: 'sac', name: 'Vocal sac', short: 'Vocal sac', secret: 'A pouch puffs out' },
    { id: 'drm', name: 'Drumming', short: 'Drumming', secret: 'Taps out a beat' }
  ];
  var CARDS = [
    { id: 'wings', k: 'rub', name: 'Wing over wing', ask: 'A cricket makes its chirp by running one wing quickly over the other.',
      says: 'Rubbing! Making a sound this way is called stridulation.' },
    { id: 'males', k: 'rub', name: 'Only the males', ask: 'Only male crickets chirp, because the females have no sound-making parts on their wings.',
      says: 'Rubbing! The males rub their wings to make the sound.' },
    { id: 'hear', k: 'rub', name: 'She hears him', ask: 'A female cricket hears very well, and comes to a chirping male from quite far away.',
      says: 'Rubbing! The call she follows comes from his rubbing wings.' },
    { id: 'split', k: 'syr', name: 'Where it splits', ask: 'A bird sings with a part deep in its chest, just where its windpipe splits in two.',
      says: 'Syrinx! The two tubes go on to the bird\u2019s two lungs.' },
    { id: 'two', k: 'syr', name: 'Two notes at once', ask: 'Each side works on its own, so a songbird can sing two different notes at the same time.',
      says: 'Syrinx! A bird can even swap sides in the middle of a note.' },
    { id: 'learn', k: 'syr', name: 'Learnt in the nest', ask: 'Young songbirds start learning their songs in the nest, then practise until they sound like the grown-ups.',
      says: 'Syrinx! Their first practice songs are messy, but they get better.' },
    { id: 'bounce', k: 'sac', name: 'Back and forth', ask: 'A frog bounces air between its lungs and a stretchy pouch, and that makes its call.',
      says: 'Vocal sac! Some frogs have one pouch, and some have two.' },
    { id: 'evening', k: 'sac', name: 'An evening song', ask: 'Male frogs and toads call most in the evening, and the females come to the calls.',
      says: 'Vocal sac! Some call by day, or after rain.' },
    { id: 'boink', k: 'sac', name: 'A deep boink', ask: 'A green frog calls with a deep boink, and a spring peeper with a high peep.',
      says: 'Vocal sac! The pouch puffs out each time the frog calls.' },
    { id: 'song', k: 'drm', name: 'Instead of a song', ask: 'A woodpecker taps a fast beat on a tree, to say this is its patch and to find a mate.',
      says: 'Drumming! It does the same job for woodpeckers as song does for songbirds.' },
    { id: 'metal', k: 'drm', name: 'Loudest of all', ask: 'Some woodpeckers tap on a metal pipe or sign, because it makes the loudest sound.',
      says: 'Drumming! In most kinds, both males and females do it.' },
    { id: 'speed', k: 'drm', name: 'Twenty-six a second', ask: 'A hairy woodpecker can tap about 26 times a second, faster than a downy woodpecker\u2019s 17.',
      says: 'Drumming! You can tell some kinds apart by how fast they go.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'crickets', q: 'How does a cricket make its chirp?',
      opts: ['By rubbing its wings together', 'By clapping its legs', 'By blowing through its nose'], right: 0,
      why: 'It runs one wing quickly over the other.' },
    { id: 'males', q: 'Which crickets chirp?',
      opts: ['Only the males', 'Only the females', 'Only the babies'], right: 0,
      why: 'Only the males chirp, because the females have no sound-making parts on their wings.' },
    { id: 'syrinx', q: 'Where in a bird is its syrinx?',
      opts: ['Where the windpipe splits in two', 'In its beak', 'In its tail'], right: 0,
      why: 'It is deep in the chest, just where the windpipe splits in two.' },
    { id: 'twonotes', q: 'How many different notes can a songbird sing at once?',
      opts: ['Two', 'One', 'None'], right: 0,
      why: 'Each side of its syrinx works on its own, so it can sing two at once.' },
    { id: 'learn', q: 'When do young songbirds start learning their songs?',
      opts: ['While still in the nest', 'When they first fly south', 'Never'], right: 0,
      why: 'They start learning while still in the nest, then practise.' },
    { id: 'pouch', q: 'What puffs out when a frog calls?',
      opts: ['Its vocal sac', 'Its tail', 'Its ears'], right: 0,
      why: 'Its stretchy vocal sac puffs out as the air bounces back and forth.' },
    { id: 'drum', q: 'Why does a woodpecker drum on a tree?',
      opts: ['To claim its patch and find a mate', 'To sharpen its beak', 'To keep warm'], right: 0,
      why: 'Drumming says this is its patch and helps it find a mate, as song does for songbirds.' },
    { id: 'metal', q: 'Why do some woodpeckers drum on metal?',
      opts: ['It is louder', 'It is softer', 'It is warmer'], right: 0,
      why: 'They pick metal because it makes the loudest sound.' }
  ];
  GG.ANIMALSOUNDS_FACTS = [
    'Crickets chirp by running one wing quickly over the other. Making a sound by rubbing like this is called stridulation.',
    'Only male crickets chirp, because females have no sound-making parts on their wings. A female hears very well, and comes to a chirping male from quite far away.',
    'Birds sing with a syrinx, deep in the chest, where the windpipe splits into two tubes.',
    'Each side of a songbird\u2019s syrinx works on its own, so it can sing two different notes at the same time.',
    'Young songbirds begin learning their songs in the nest, then practise until they match the grown-up they learnt from.',
    'Frogs and toads call by bouncing air between their lungs and a stretchy vocal sac. Some have one sac, and some have two.',
    'Male frogs and toads call in the breeding season, mostly in the evening, and the females follow the calls.',
    'Woodpeckers drum to say this is their patch and to find a mate, just as songbirds sing. In most kinds, both males and females drum.',
    'Some woodpeckers drum on metal, because it makes the loudest sound. A hairy woodpecker drums about 26 times a second.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#18221c';
  var SKY0 = '#bfe4f8', SKY1 = '#eaf8e8', GRASS = '#6aa85a', GRASS2 = '#4e8a44', BARK = '#8a6040', BARK2 = '#6a4628';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function txt(c, s, x, y, col, size) {
    c.font = '800 ' + (size || 15) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col; c.fillText(s, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function poly(c, P, col) { c.fillStyle = col; c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w || 4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), h = (w || 4) * 2.6;
    poly(c, [x1 + Math.cos(a) * h * 0.6, y1 + Math.sin(a) * h * 0.6, x1 + Math.cos(a + 2.4) * h, y1 + Math.sin(a + 2.4) * h, x1 + Math.cos(a - 2.4) * h, y1 + Math.sin(a - 2.4) * h], col);
  }
  /* sound: arcs spreading from x, y towards angle a */
  function arcs(c, x, y, r, n, a, col, w, spread) {
    nib(c, col || 'rgba(255,255,255,0.9)', w || 2.5);
    for (var i = 0; i < n; i++) { c.beginPath(); c.arc(x, y, r * (i + 1), a - (spread || 0.6), a + (spread || 0.6)); c.stroke(); }
  }
  /* a music note: its head at x, y */
  function note(c, x, y, s, col) {
    c.fillStyle = col; ell(c, x, y, 5 * s, 3.8 * s, -0.4);
    nib(c, col, 1.8 * s); sline(c, x + 4.4 * s, y - 1, x + 4.4 * s, y - 18 * s);
    c.beginPath(); c.moveTo(x + 4.4 * s, y - 18 * s); c.quadraticCurveTo(x + 11 * s, y - 13 * s, x + 9 * s, y - 7 * s); c.stroke();
  }
  /* a cricket, side on, facing right: x, y the middle of its body; lift raises its top wing */
  function cricket(c, x, y, s, lift, col) {
    var body = col || '#4a3420';
    nib(c, body, 1.6 * s);
    sline(c, x + 12 * s, y - 4 * s, x + 34 * s, y - 22 * s); sline(c, x + 12 * s, y - 3 * s, x + 36 * s, y - 12 * s);
    sline(c, x - 2 * s, y + 4 * s, x - 6 * s, y + 12 * s); sline(c, x + 6 * s, y + 4 * s, x + 8 * s, y + 12 * s);
    nib(c, body, 3 * s); sline(c, x - 8 * s, y, x - 20 * s, y - 12 * s); nib(c, body, 2 * s); sline(c, x - 20 * s, y - 12 * s, x - 26 * s, y + 12 * s);
    c.fillStyle = body; ell(c, x, y, 15 * s, 6.5 * s); ell(c, x + 13 * s, y - 2 * s, 5.5 * s, 5 * s);
    c.fillStyle = '#f4f0e0'; circ(c, x + 15 * s, y - 3.5 * s, 1.3 * s);
    c.fillStyle = '#7a5a34'; ell(c, x - 3 * s, y - 4 * s - (lift || 0) * 3 * s, 12 * s, 3.6 * s, -(lift || 0) * 0.12);
    c.fillStyle = '#8a6a40'; ell(c, x - 3 * s, y - 2.5 * s, 11 * s, 3 * s);
  }
  /* a small songbird on a perch, facing right: x, y its feet; open opens its beak */
  function bird(c, x, y, s, open, col) {
    var b = col || '#c8743a';
    nib(c, '#5a4a3a', 1.4 * s); sline(c, x - 2 * s, y, x - 2 * s, y - 6 * s); sline(c, x + 3 * s, y, x + 3 * s, y - 6 * s);
    poly(c, [x - 12 * s, y - 14 * s, x - 26 * s, y - 6 * s, x - 22 * s, y - 2 * s], '#7a5a3a');
    c.fillStyle = b; ell(c, x, y - 13 * s, 13 * s, 9 * s, -0.2);
    c.fillStyle = '#f4d8a8'; ell(c, x + 3 * s, y - 10 * s, 8 * s, 5.5 * s, -0.2);
    c.fillStyle = b; circ(c, x + 10 * s, y - 24 * s, 7 * s);
    c.fillStyle = '#7a5a3a'; ell(c, x - 3 * s, y - 15 * s, 8 * s, 4.5 * s, -0.3);
    var o = (open || 0) * 2.6 * s;
    poly(c, [x + 16 * s, y - 26 * s, x + 24 * s, y - 25 * s - o, x + 16 * s, y - 23 * s], '#e8b040');
    poly(c, [x + 16 * s, y - 23 * s, x + 23 * s, y - 22 * s + o, x + 16 * s, y - 21.5 * s], '#d89a30');
    c.fillStyle = '#1e1a16'; circ(c, x + 12 * s, y - 25.5 * s, 1.5 * s);
  }
  /* a frog sitting, facing right: x, y its feet; sac 0-1 how far its throat pouch is puffed */
  function frog(c, x, y, s, sac, col) {
    var g = col || '#5aa040', d = '#3e7a2c';
    c.fillStyle = d; ell(c, x - 12 * s, y - 4 * s, 12 * s, 5 * s);
    c.fillStyle = g; ell(c, x, y - 12 * s, 17 * s, 11 * s, -0.15);
    ell(c, x + 12 * s, y - 18 * s, 9 * s, 7 * s);
    if (sac > 0) { c.fillStyle = '#f0f0c0'; ell(c, x + 15 * s, y - 9 * s, (4 + 8 * sac) * s, (3 + 7 * sac) * s); c.fillStyle = 'rgba(255,255,255,0.5)'; ell(c, x + 13 * s, y - 12 * s, (1.5 + 3 * sac) * s, (1 + 2 * sac) * s); }
    c.fillStyle = g; circ(c, x + 8 * s, y - 25 * s, 4.5 * s); circ(c, x + 16 * s, y - 24 * s, 4 * s);
    c.fillStyle = '#1e1a16'; circ(c, x + 8.6 * s, y - 25.5 * s, 2 * s); circ(c, x + 16.5 * s, y - 24.5 * s, 1.8 * s);
    c.fillStyle = d; ell(c, x + 10 * s, y - 2 * s, 6 * s, 3 * s);
    nib(c, d, 1.2 * s); c.beginPath(); c.arc(x + 18 * s, y - 18 * s, 4 * s, 0.4, 1.6); c.stroke();
  }
  /* a woodpecker clinging to the left side of a trunk, facing it: x is the
     trunk's left edge, y where its feet grip; tap brings its beak to the bark */
  function woodpecker(c, x, y, s, tap) {
    var dx = (tap || 0) * 2.5 * s;
    poly(c, [x - 9 * s, y + 2 * s, x - 2 * s, y + 22 * s, x - 3 * s, y + 4 * s], '#2a2a2e');
    c.fillStyle = '#2a2a2e'; ell(c, x - 9 * s, y - 8 * s, 7.5 * s, 15 * s, 0.12);
    c.fillStyle = '#f4f4f0'; ell(c, x - 5 * s, y - 9 * s, 3.5 * s, 11 * s, 0.12);
    nib(c, '#f4f4f0', 1.4 * s); for (var i = 0; i < 3; i++) sline(c, x - 15 * s, y - 14 * s + i * 6 * s, x - 11 * s, y - 12 * s + i * 6 * s);
    nib(c, '#4a4a50', 1.5 * s); sline(c, x - 5 * s, y + 1 * s, x, y + 3 * s); sline(c, x - 5 * s, y - 4 * s, x, y - 2 * s);
    var hx = x - 9 * s + dx, hy = y - 24 * s;
    c.fillStyle = '#f4f4f0'; circ(c, hx, hy, 6.5 * s);
    c.fillStyle = '#2a2a2e'; ell(c, hx - 1 * s, hy - 2 * s, 6 * s, 3 * s);
    c.fillStyle = '#d83a2a'; ell(c, hx - 4 * s, hy - 4.5 * s, 3.6 * s, 2.6 * s);
    poly(c, [hx + 5 * s, hy - 1.5 * s, x - 1 * s + dx * 0.4, hy + 0.5 * s, hx + 5 * s, hy + 2 * s], '#4a4a50');
    c.fillStyle = '#1e1a16'; circ(c, hx + 2 * s, hy - 1 * s, 1.3 * s);
  }
  function trunk(c, x, y0, y1, w) {
    rect(c, BARK, x, y0, w, y1 - y0);
    nib(c, BARK2, 2); for (var i = 0; i < 6; i++) { var yy = y0 + (y1 - y0) * (i + 0.5) / 6; sline(c, x + 4 + (i % 2) * 6, yy, x + 4 + (i % 2) * 6, yy + 18); }
  }
  function grass(c, x, y, w, h) {
    rect(c, GRASS, x, y, w, h);
    nib(c, GRASS2, 2); for (var i = 0; i < w / 8; i++) { var gx = x + i * 8 + rnd(i, 3) * 6; sline(c, gx, y + 4, gx + 3, y - 6 - rnd(i, 4) * 6); }
  }
  function moon(c, x, y, r) { c.fillStyle = '#fff4c8'; circ(c, x, y, r); c.fillStyle = 'rgba(30,40,80,0.9)'; circ(c, x + r * 0.45, y - r * 0.2, r * 0.85); }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'wings') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      grass(c, 18, 230, 184, 72);
      cricket(c, 104, 200, 2.4, 1);
      arcs(c, 100, 184, 14, 3, -1.6, 'rgba(255,255,255,0.95)', 3, 0.7);
      tag(c, 'wing over wing', 110, 278);
    } else if (id === 'males') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      grass(c, 18, 220, 184, 82);
      cricket(c, 66, 196, 1.5, 1); arcs(c, 64, 186, 10, 3, -1.6, 'rgba(255,255,255,0.95)', 2.5, 0.7);
      cricket(c, 150, 196, 1.5, 0, '#5a4028');
      txt(c, 'chirp!', 66, 128, '#2a4a1e', 18); txt(c, 'quiet', 150, 160, '#5a6a50', 15);
      tag(c, 'only the males', 110, 278);
    } else if (id === 'hear') {
      backdrop(c, 18, 54, 184, 248, '#3a4a78', '#6a7aa8');
      c.fillStyle = 'rgba(255,255,255,0.8)'; for (i = 0; i < 14; i++) circ(c, 24 + rnd(i, 1) * 170, 60 + rnd(i, 2) * 80, 1 + rnd(i, 3));
      grass(c, 18, 220, 184, 82);
      cricket(c, 160, 204, 1.2, 1); arcs(c, 150, 194, 16, 4, Math.PI + 0.3, 'rgba(255,255,255,0.9)', 2.5, 0.5);
      cricket(c, 50, 210, 1.2, 0, '#5a4028');
      tag(c, 'she hears him', 110, 280);
    } else if (id === 'split') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      bird(c, 96, 286, 5, 0); c.fillStyle = 'rgba(234,248,232,0.55)'; c.fillRect(18, 54, 184, 248);
      nib(c, '#e86a8a', 7); sline(c, 160, 186, 132, 216);
      nib(c, '#e86a8a', 5); sline(c, 132, 216, 104, 230); sline(c, 132, 216, 128, 244);
      c.fillStyle = '#f4a8b8'; ell(c, 94, 236, 14, 10); ell(c, 124, 250, 12, 9);
      c.fillStyle = GOLD; circ(c, 132, 216, 8);
      tag(c, 'where it splits', 110, 282);
    } else if (id === 'two') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      nib(c, BARK, 6); sline(c, 18, 246, 202, 232);
      bird(c, 80, 242, 2.6, 1);
      note(c, 150, 120, 1.6, '#2a6ac8'); note(c, 170, 160, 1.6, '#c83a6a');
      tag(c, 'two notes at once', 110, 282);
    } else if (id === 'learn') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      nib(c, BARK, 7); sline(c, 18, 236, 202, 226);
      c.fillStyle = '#9a7040'; ell(c, 64, 228, 36, 14); c.fillStyle = '#7a5428'; ell(c, 64, 222, 30, 8);
      c.fillStyle = '#c8a068'; circ(c, 52, 214, 9); circ(c, 74, 212, 9);
      poly(c, [57, 212, 64, 210, 58, 216], '#e8b040'); poly(c, [79, 210, 86, 208, 80, 214], '#e8b040');
      c.fillStyle = '#1e1a16'; circ(c, 54, 211, 1.5); circ(c, 76, 209, 1.5);
      bird(c, 150, 228, 1.8, 1);
      note(c, 176, 150, 1.2, '#2a6ac8'); note(c, 188, 120, 1.0, '#2a6ac8');
      tag(c, 'learning in the nest', 110, 280);
    } else if (id === 'bounce') {
      backdrop(c, 18, 54, 184, 248, '#a8d8c8', '#d8f0e0');
      c.fillStyle = '#4a8ab8'; c.fillRect(18, 250, 184, 52);
      c.fillStyle = '#5a9a4a'; ell(c, 110, 254, 80, 12);
      frog(c, 92, 250, 3.2, 1);
      arrow(c, 120, 216, 150, 224, '#ffffff', 3); arrow(c, 150, 238, 120, 232, '#ffd84a', 3);
      tag(c, 'back and forth', 110, 86);
    } else if (id === 'evening') {
      backdrop(c, 18, 54, 184, 248, '#2a3a6a', '#d88a6a');
      moon(c, 160, 90, 14);
      c.fillStyle = '#3a6a8a'; c.fillRect(18, 236, 184, 66);
      c.fillStyle = '#4a8a3a'; ell(c, 90, 238, 50, 10);
      frog(c, 78, 236, 2.2, 0.9);
      arcs(c, 120, 212, 14, 3, -0.3, 'rgba(255,255,255,0.9)', 2.5, 0.6);
      tag(c, 'in the evening', 110, 282);
    } else if (id === 'boink') {
      backdrop(c, 18, 54, 184, 248, '#a8d8c8', '#d8f0e0');
      c.fillStyle = '#4a8ab8'; c.fillRect(18, 240, 184, 62);
      frog(c, 54, 252, 1.9, 0.8, '#4a9038'); frog(c, 150, 230, 1.1, 0.7, '#b8945a');
      txt(c, 'boink', 66, 150, '#1e3a6a', 22); txt(c, 'peep', 160, 150, '#6a1e4a', 15);
      tag(c, 'deep and high', 110, 284);
    } else if (id === 'song') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      trunk(c, 130, 54, 302, 48);
      woodpecker(c, 130, 200, 2.4, 1);
      nib(c, '#ffffff', 3); for (i = 0; i < 3; i++) sline(c, 126, 126 + i * 10, 116 - i * 4, 118 + i * 10);
      txt(c, 'tap tap tap', 70, 110, '#2a3a1e', 16);
      tag(c, 'this is my patch', 92, 282);
    } else if (id === 'metal') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      var gm = c.createLinearGradient(136, 0, 176, 0); gm.addColorStop(0, '#9aa0aa'); gm.addColorStop(0.4, '#e8ecf0'); gm.addColorStop(1, '#7a808a');
      c.fillStyle = gm; c.fillRect(136, 54, 40, 248);
      rect(c, '#6a707a', 132, 120, 48, 6); rect(c, '#6a707a', 132, 236, 48, 6);
      woodpecker(c, 136, 196, 2.4, 1);
      arcs(c, 130, 140, 18, 4, Math.PI + 0.4, 'rgba(255,255,255,0.95)', 3, 0.6);
      tag(c, 'the loudest sound', 96, 282);
    } else if (id === 'speed') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      trunk(c, 136, 54, 302, 44);
      woodpecker(c, 136, 220, 2, 1);
      txt(c, '26', 70, 110, '#1e3a6a', 40); txt(c, 'a second', 70, 142, '#1e3a6a', 16);
      nib(c, 'rgba(255,255,255,0.9)', 2.5); for (i = 0; i < 4; i++) sline(c, 132, 160 + i * 8, 120 - i * 3, 154 + i * 8);
      tag(c, 'tap after tap', 96, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#18221c';
  var IX = { rub: 238, syr: 284, sac: 330, drm: 376 }, IY = 86;
  var WX = { rub: 222, syr: 310, sac: 222, drm: 310 }, WY = { rub: 140, syr: 140, sac: 206, drm: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? t : 0, b = lit ? (Math.sin(tt * 14) > 0 ? 1 : 0) : 0;
    if (k === 'rub') {
      backdrop(c, x, y, WW, WH, SKY0, SKY1); grass(c, x, y + 46, WW, 16);
      cricket(c, x + 38, y + 40, 0.95, b);
      if (lit && b) arcs(c, x + 36, y + 34, 6, 3, -1.6, 'rgba(255,255,255,0.95)', 1.6, 0.7);
    } else if (k === 'syr') {
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      nib(c, BARK, 3); sline(c, x, y + 52, x + WW, y + 48);
      bird(c, x + 30, y + 51, 1, lit ? 0.5 + 0.5 * Math.sin(tt * 6) : 0);
      if (lit) { var p = (tt * 0.6) % 1; note(c, x + 52 + p * 18, y + 30 - p * 20, 0.7, 'rgba(42,106,200,' + (1 - p) + ')'); note(c, x + 58 + ((p + 0.5) % 1) * 16, y + 34 - ((p + 0.5) % 1) * 18, 0.7, 'rgba(200,58,106,' + (1 - (p + 0.5) % 1) + ')'); }
    } else if (k === 'sac') {
      backdrop(c, x, y, WW, WH, '#a8d8c8', '#d8f0e0'); c.fillStyle = '#4a8ab8'; c.fillRect(x, y + 50, WW, 12);
      frog(c, x + 34, y + 52, 1.1, lit ? 0.5 + 0.5 * Math.sin(tt * 4) : 0.2);
    } else {
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      trunk(c, x + 52, y, y + WH, 22);
      woodpecker(c, x + 52, y + 40, 0.9, b);
      if (lit && b) { nib(c, '#ffffff', 1.6); sline(c, x + 50, y + 12, x + 44, y + 8); sline(c, x + 50, y + 18, x + 43, y + 18); }
    }
    c.restore();
  }
  var SAY = { rub: 'rubbed wing on wing', syr: 'sung from the chest', sac: 'puffed from a pouch', drm: 'tapped out on a tree' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-animalsounds', BG, 0.6, function (e2) {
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
    c.fillStyle = SKY1; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'rub') cricket(c, x - 2, y + 3, 0.55, 1);
    else if (k === 'syr') bird(c, x - 3, y + 11, 0.62, 1);
    else if (k === 'sac') frog(c, x - 4, y + 10, 0.62, 1);
    else { rect(c, BARK, x + 6, y - 14, 10, 28); woodpecker(c, x + 6, y + 6, 0.55, 1); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('How is it made?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.AnimalSounds = GG.dr.kit('animalsounds', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'animalsounds', pre: 'lh', per: PER_DAY, order: order, qs: QS, facts: GG.ANIMALSOUNDS_FACTS, next: 'nextCard',
    intro: 'Here are four ways animals make the sounds they call with.',
    q: 'How is it made?',
    run: 'Off to find out\u2026', more: 'And a question about animal calls:',
    at: 'the animal calls board'
  });
  GG.tableBase(SET, { label: ['CALLS', 'animal calls board'], prompt: ['Tap to look at four ways animals call', 'Tap to look at today\u2019s animal calls cards'], spot: [282, -300, -1180, 14, true, 2], key: 'animalsounds', pre: 'lh', hint: 'Near here there is an animal calls board. Is each card about rubbing, a syrinx, a vocal sac or drumming?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a songbird on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SKY1; c.fillRect(-18, -46, 36, 30);
      bird(c, -4, -18, 0.7, 1);
    }], draw: ['lh-stage', GG.dr.scene(SET, 'screen-animalsounds', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
