/* Guin's Garden - v1.383: Balance, swim, signal or grip?

   An animal tails board, four things animals do with their tails: on the
   left of the card, a picture about one of them: balance (a red kangaroo
   leans on its tail like a fifth leg when it walks slowly; a snow leopard's
   long, thick tail helps it balance on rocks; a woodpecker leans back on
   its stiff tail feathers like the third leg of a tripod), swim (a dolphin
   moves its tail, its flukes, up and down; a tadpole sways its tail left
   and right; a beaver's flat tail steers like a rudder), signal (a
   white-tailed deer raises its white tail like a flag; ring-tailed lemurs
   hold their stripy tails up to keep the group together; a cat's tail held
   up comes before a friendly hello) or grip (a seahorse holds on to
   seagrass or coral; a harvest mouse holds on to grass stems; most
   chameleons wrap their tails round branches); on the right, four little
   windows, where the card's one lights up in gold and comes to life. Each
   day three cards come up, one at a time, out of twelve, and she says
   which it is. The animal boards have beaks, feet, headgear and animals'
   colours, but none on tails.
   Checked (December 2026):
   - UNSW Sydney, Kangaroos use tail as fifth leg (2014): when a kangaroo
     walks, it uses its tail just like a leg; the tails of red kangaroos
     provide as much propulsive force as their front and hind legs combined.
   - WWF, Where do snow leopards live and nine other facts: very long, thick
     tails, used for balancing on rocks and wrapped round their bodies for
     protection from the cold.
   - Cornell Lab of Ornithology, All About Birds, tree-trunk climbing birds:
     woodpeckers lean back, using their tail like a third leg of a tripod;
     their central tail feathers are very stiff and rigid, a sturdy base.
   - National Marine Life Center, How do whales and dolphins swim?: forward
     motion comes from the tail, or flukes, moving up and down; fish move
     their bodies sideways.
   - University of St Andrews, From tadpole to frog: signals tell the muscles
     in the trunk and tail to sway left and right, so it swims; in the last
     stage the tail shrinks until it almost disappears.
   - Smithsonian's National Zoo, 9 facts about the beaver (2026): flat and
     wide; while swimming, a rudder for steering; slapped on the water, a
     sharp warning signal to nearby beavers; on land, a counterweight that
     helps beavers stay upright while dragging branches.
   - US National Park Service, white-tailed deer: they raise their white tail
     in a flag-like motion; the tail is a visual signal to other deer.
   - Duke Lemur Center, ring-tailed lemur: stripy tails, kept raised in the
     air like flags to keep group members together.
   - Popular Science, on Sarah Brown's study of cats: tail up, held upright
     with the tip pointed forward, came before friendly meetings.
   - Birch Aquarium at Scripps, seahorses: a fish; they use their
     prehensile tail to grasp and anchor themselves to seagrass and corals,
     and glide slowly with their small dorsal fin.
   - The Wildlife Trusts, harvest mouse: tiny, with a grasping tail that it
     uses to hold on to grass stems; a round nest of tightly woven grass
     high in tall grasses.
   - San Diego Zoo, chameleons: most have a prehensile tail that can wrap
     around tree branches while climbing.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.animaltails = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(46,74,58,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9345;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'bal', name: 'Balance', short: 'Balance', secret: 'A steadying prop' },
    { id: 'swm', name: 'Swim', short: 'Swim', secret: 'Push through water' },
    { id: 'sig', name: 'Signal', short: 'Signal', secret: 'Show other animals' },
    { id: 'grp', name: 'Grip', short: 'Grip', secret: 'Hold on tight' }
  ];
  var CARDS = [
    { id: 'fifthleg', k: 'bal', name: 'A fifth leg', ask: 'When a red kangaroo walks slowly, it leans on its strong tail and uses it just like a leg.',
      says: 'Balance! Its tail pushes as hard as its front and back legs together.' },
    { id: 'rocks', k: 'bal', name: 'Steady on the rocks', ask: 'A snow leopard\u2019s very long, thick tail helps it keep steady up on the rocks.',
      says: 'Balance! It also wraps its tail round its body to keep out the cold.' },
    { id: 'tripod', k: 'bal', name: 'Like a tripod', ask: 'A woodpecker leans back against a tree trunk on its stiff tail feathers, like the third leg of a tripod.',
      says: 'Balance! Its middle tail feathers are very stiff, a sturdy base to lean on.' },
    { id: 'flukes', k: 'swm', name: 'Up and down', ask: 'A dolphin moves its tail, called its flukes, up and down in the water to go forward.',
      says: 'Swim! Fish swing their bodies from side to side instead.' },
    { id: 'tadpole', k: 'swm', name: 'A pond wriggler', ask: 'A tadpole sways its tail left and right to get through the pond.',
      says: 'Swim! As it grows into a frog, its tail shrinks until it almost disappears.' },
    { id: 'rudder', k: 'swm', name: 'A steering tail', ask: 'A beaver\u2019s wide, flat tail helps it steer through the water, like a boat\u2019s rudder.',
      says: 'Swim! On land the same tail helps a beaver stay upright as it drags branches.' },
    { id: 'flag', k: 'sig', name: 'A white flag', ask: 'A white-tailed deer flicks up its white tail like a flag, for the other deer to see.',
      says: 'Signal! Deer use their tails to tell each other things.' },
    { id: 'stripes', k: 'sig', name: 'Stripy flags', ask: 'Ring-tailed lemurs hold their stripy tails up in the air like flags, to keep their group together.',
      says: 'Signal! The lemurs walk along with their tails held high.' },
    { id: 'tailup', k: 'sig', name: 'Tail up, hello', ask: 'A cat walks up to a friend with its tail held straight up and the tip pointing forward.',
      says: 'Signal! A tail held up like this comes before a friendly hello.' },
    { id: 'seagrass', k: 'grp', name: 'Anchored in seagrass', ask: 'A seahorse curls its tail round seagrass or coral to keep itself in one place.',
      says: 'Grip! A seahorse is a fish, and it swims slowly with a small fin on its back.' },
    { id: 'climber', k: 'grp', name: 'A tiny climber', ask: 'A tiny harvest mouse climbs tall grasses, holding on to the stems with its tail.',
      says: 'Grip! It weaves a round nest of grass high up among the stems.' },
    { id: 'branch', k: 'grp', name: 'Round a branch', ask: 'Most chameleons can wrap their tails round branches as they climb.',
      says: 'Grip! A tail that can hold on like this is called prehensile.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'kangq', q: 'How does a red kangaroo use its tail when it walks slowly?',
      opts: ['Like a fifth leg', 'As a fan', 'As a pillow'], right: 0,
      why: 'When it walks slowly, a red kangaroo leans on its tail and uses it just like a leg.' },
    { id: 'dolphq', q: 'Which way does a dolphin move its tail to swim?',
      opts: ['Up and down', 'Side to side', 'Round in circles'], right: 0,
      why: 'Dolphins and whales move their flukes up and down; fish move their bodies from side to side.' },
    { id: 'woodq', q: 'What does a woodpecker lean on when it clings to a tree trunk?',
      opts: ['Its stiff tail feathers', 'Its beak', 'Its wings'], right: 0,
      why: 'It leans back on its stiff tail feathers, like the third leg of a tripod.' },
    { id: 'catq', q: 'What does a cat\u2019s tail held straight up usually come before?',
      opts: ['A friendly hello', 'A game of hide and seek', 'A big jump'], right: 0,
      why: 'Cats walking up with their tails held high are usually about to be friendly.' },
    { id: 'seaq', q: 'What does a seahorse hold on to with its tail?',
      opts: ['Seagrass or coral', 'Other fish', 'The sand'], right: 0,
      why: 'A seahorse curls its tail round seagrass or coral to keep itself in one place.' },
    { id: 'lemurq', q: 'Why do ring-tailed lemurs hold their tails up?',
      opts: ['To keep the group together', 'To catch the wind', 'To dry them'], right: 0,
      why: 'They hold their stripy tails up like flags, to keep the group together.' },
    { id: 'tadq', q: 'What happens to a tadpole\u2019s tail as it grows into a frog?',
      opts: ['It shrinks away', 'It grows longer and longer', 'It turns into a back leg'], right: 0,
      why: 'As a tadpole becomes a frog, its tail shrinks until it almost disappears.' },
    { id: 'snowq', q: 'What does a snow leopard do with its long tail to keep warm?',
      opts: ['Wraps it round its body', 'Dips it in snow', 'Waves it about in the cold wind'], right: 0,
      why: 'A snow leopard wraps its long, thick tail round its body to keep out the cold.' }
  ];
  GG.ANIMALTAILS_FACTS = [
    'When a red kangaroo walks slowly, its tail works like a fifth leg.',
    'A red kangaroo\u2019s tail pushes as hard as its front and back legs together.',
    'Snow leopards have very long, thick tails, which they use for balancing on rocks.',
    'A snow leopard wraps its tail round its body to keep out the cold.',
    'A woodpecker leans back on its tail like the third leg of a tripod as it clings to a tree.',
    'A woodpecker\u2019s middle tail feathers are very stiff, a sturdy base to lean on.',
    'Dolphins and whales swim by moving their tails, called flukes, up and down.',
    'Fish swim by moving their bodies from side to side.',
    'A tadpole sways its tail left and right to swim. As it becomes a frog, its tail shrinks until it almost disappears.',
    'A beaver\u2019s flat, wide tail is a rudder when it swims, and a slap of it on the water sends a sharp signal to other beavers.',
    'On land, a beaver\u2019s tail helps it stay upright while it drags branches.',
    'White-tailed deer raise their white tails like flags, a signal to other deer.',
    'Ring-tailed lemurs hold their stripy tails up like flags to keep the group together.',
    'A cat that walks up with its tail held straight up is usually about to be friendly.',
    'Seahorses, harvest mice and most chameleons have prehensile tails: tails that can grip.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e4a3a';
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
  function eye(c, x, y, r) { c.fillStyle = '#1a1a1a'; circ(c, x, y, r || 2); c.fillStyle = '#ffffff'; circ(c, x - (r || 2) * 0.35, y - (r || 2) * 0.35, (r || 2) * 0.35); }
  /* a thick curved tail, from (x0,y0) through (cx,cy) to (x1,y1), w wide at the root and thinner at the tip */
  function tail(c, x0, y0, cx, cy, x1, y1, w, col) {
    nib(c, col, w); c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1); c.stroke();
    nib(c, col, w * 0.55); c.beginPath(); c.moveTo((x0 + cx) / 2, (y0 + cy) / 2); c.quadraticCurveTo(cx, cy, x1, y1); c.stroke();
  }
  /* a kangaroo from the side, facing right, leaning forward on its front paws and its tail; feet at y */
  function kangaroo(c, x, y, s) {
    var B = '#b8784a', D = '#8a5632';
    tail(c, x - 10 * s, y - 16 * s, x - 34 * s, y - 8 * s, x - 48 * s, y, 9 * s, D);
    c.fillStyle = B; ell(c, x, y - 22 * s, 22 * s, 15 * s, -0.25);
    c.fillStyle = D; ell(c, x - 6 * s, y - 8 * s, 14 * s, 8 * s, 0.2); poly(c, [x - 12 * s, y - 2 * s, x + 14 * s, y - 2 * s, x + 14 * s, y + 1 * s, x - 14 * s, y + 1 * s], D);
    nib(c, B, 4 * s); sline(c, x + 16 * s, y - 24 * s, x + 20 * s, y - 2 * s);
    c.fillStyle = B; ell(c, x + 24 * s, y - 38 * s, 9 * s, 6 * s, 0.3); ell(c, x + 18 * s, y - 48 * s, 3 * s, 7 * s, -0.3);
    eye(c, x + 25 * s, y - 40 * s, 1.6 * s);
  }
  /* a snow leopard on a rock, facing right; its long, thick tail curling behind */
  function snowLeopard(c, x, y, s) {
    var F = '#e6e2da', S = '#5a5a60';
    tail(c, x - 20 * s, y - 14 * s, x - 56 * s, y - 20 * s, x - 44 * s, y - 46 * s, 10 * s, F);
    c.fillStyle = F; ell(c, x, y - 14 * s, 26 * s, 11 * s);
    nib(c, F, 6 * s); sline(c, x - 16 * s, y - 8 * s, x - 18 * s, y + 4 * s); sline(c, x + 16 * s, y - 8 * s, x + 18 * s, y + 4 * s);
    c.fillStyle = F; ell(c, x + 28 * s, y - 22 * s, 10 * s, 8 * s);
    c.fillStyle = S; var P = [[-12, -16], [0, -18], [12, -14], [-6, -10], [8, -9], [-44, -26], [-46, -38], [-34, -18]];
    for (var i = 0; i < P.length; i++) { circ(c, x + P[i][0] * s, y + P[i][1] * s, 2.2 * s); }
    eye(c, x + 32 * s, y - 24 * s, 1.6 * s);
    c.fillStyle = F; poly(c, [x + 22 * s, y - 28 * s, x + 25 * s, y - 34 * s, x + 28 * s, y - 28 * s], F);
  }
  /* a woodpecker clinging to a trunk on the left of it, facing up and left, leaning on its stiff tail */
  function woodpecker(c, x, y, s) {
    /* its stiff tail feathers, slanting back to press on the trunk */
    poly(c, [x + 3 * s, y + 10 * s, x - 5 * s, y + 34 * s, x - 11 * s, y + 31 * s, x - 2 * s, y + 8 * s], '#2a2a2e');
    c.fillStyle = '#2a2a2e'; ell(c, x + 6 * s, y, 8 * s, 16 * s, -0.15);
    c.fillStyle = '#f4f0e6'; ell(c, x + 9 * s, y + 2 * s, 4 * s, 10 * s, -0.15);
    c.fillStyle = '#2a2a2e'; circ(c, x + 4 * s, y - 18 * s, 7 * s);
    c.fillStyle = '#d84a3a'; ell(c, x + 4 * s, y - 24 * s, 5 * s, 3 * s);
    c.fillStyle = '#f4f0e6'; ell(c, x + 7 * s, y - 17 * s, 3 * s, 2.2 * s);
    poly(c, [x - 2 * s, y - 19 * s, x - 12 * s, y - 17 * s, x - 2 * s, y - 15 * s], '#6a6a6a');
    eye(c, x + 2 * s, y - 20 * s, 1.3 * s);
    nib(c, '#6a6a6a', 1.6 * s); sline(c, x - 1 * s, y + 8 * s, x - 5 * s, y + 10 * s); sline(c, x, y + 12 * s, x - 5 * s, y + 15 * s);
  }
  /* a dolphin facing right, its flukes tilted by a (radians) */
  function dolphin(c, x, y, s, a) {
    var G = '#7a8aa0', L = '#c8d0dc';
    c.save(); c.translate(x - 30 * s, y); c.rotate(a || 0);
    poly(c, [0, 0, -10 * s, -8 * s, -6 * s, 0, -10 * s, 8 * s], G);
    c.restore();
    c.fillStyle = G; c.beginPath(); c.moveTo(x - 30 * s, y); c.quadraticCurveTo(x - 6 * s, y - 16 * s, x + 18 * s, y - 8 * s); c.quadraticCurveTo(x + 26 * s, y - 7 * s, x + 26 * s, y - 2 * s); c.lineTo(x + 36 * s, y - 0.5 * s); c.lineTo(x + 36 * s, y + 1.5 * s); c.quadraticCurveTo(x + 10 * s, y + 9 * s, x - 30 * s, y); c.fill();
    nib(c, '#4a5a70', 0.8 * s); sline(c, x + 27 * s, y + 1 * s, x + 35 * s, y + 0.6 * s);
    c.fillStyle = L; c.beginPath(); c.moveTo(x - 14 * s, y + 3 * s); c.quadraticCurveTo(x + 8 * s, y + 8 * s, x + 28 * s, y + 1 * s); c.quadraticCurveTo(x + 8 * s, y + 2 * s, x - 14 * s, y + 3 * s); c.fill();
    poly(c, [x - 4 * s, y - 10 * s, x + 2 * s, y - 20 * s, x + 6 * s, y - 9 * s], G);
    eye(c, x + 19 * s, y - 4 * s, 1.4 * s);
  }
  /* a tadpole facing right, its tail swaying by p (-1 to 1) */
  function tadpole(c, x, y, s, p) {
    nib(c, '#3a3a2a', 4 * s); c.beginPath(); c.moveTo(x - 6 * s, y);
    for (var i = 1; i <= 10; i++) c.lineTo(x - 6 * s - i * 3 * s, y + Math.sin(i * 0.6 + (p || 0) * 2) * i * 0.7 * s);
    c.stroke();
    c.fillStyle = '#3a3a2a'; ell(c, x, y, 9 * s, 7 * s);
    eye(c, x + 5 * s, y - 2 * s, 1.4 * s);
  }
  /* a beaver swimming to the right, its flat tail out behind */
  function beaver(c, x, y, s) {
    c.fillStyle = '#3a3028'; ell(c, x - 30 * s, y + 1 * s, 13 * s, 4 * s);
    nib(c, '#5a4a3a', 0.8 * s); for (var i = -2; i <= 2; i++) sline(c, x - 30 * s + i * 4 * s, y - 2 * s, x - 30 * s + i * 4 * s, y + 4 * s);
    c.fillStyle = '#7a5434'; ell(c, x, y - 2 * s, 20 * s, 8 * s); ell(c, x + 20 * s, y - 6 * s, 8 * s, 6 * s);
    c.fillStyle = '#5a3a24'; circ(c, x + 16 * s, y - 12 * s, 2 * s);
    eye(c, x + 22 * s, y - 8 * s, 1.3 * s);
  }
  /* a deer from the side, facing left, its short white tail flicked up */
  function deer(c, x, y, s) {
    var B = '#b07a48';
    poly(c, [x + 22 * s, y - 34 * s, x + 30 * s, y - 50 * s, x + 26 * s, y - 32 * s], '#ffffff');
    c.fillStyle = B; ell(c, x, y - 30 * s, 24 * s, 10 * s);
    nib(c, B, 4 * s); for (var i = 0; i < 4; i++) sline(c, x + (-16 + i * 10) * s, y - 24 * s, x + (-17 + i * 10) * s, y);
    nib(c, B, 6 * s); sline(c, x - 18 * s, y - 34 * s, x - 26 * s, y - 50 * s);
    c.fillStyle = B; ell(c, x - 30 * s, y - 54 * s, 8 * s, 5 * s, -0.3); ell(c, x - 24 * s, y - 62 * s, 2.5 * s, 5 * s, 0.4);
    eye(c, x - 30 * s, y - 56 * s, 1.4 * s);
  }
  /* a ring-tailed lemur walking to the right, its stripy tail held up in an S */
  function lemur(c, x, y, s) {
    var G = '#9a9a9e', i;
    for (i = 0; i < 12; i++) {
      var u = i / 11, tx = x - 20 * s - Math.sin(u * 3) * 10 * s, ty = y - 18 * s - u * 60 * s;
      c.fillStyle = i % 2 ? '#2a2a2a' : '#f4f4f0'; circ(c, tx, ty, 4.6 * s);
    }
    c.fillStyle = G; ell(c, x, y - 18 * s, 20 * s, 9 * s);
    nib(c, G, 4 * s); sline(c, x - 12 * s, y - 12 * s, x - 14 * s, y); sline(c, x + 12 * s, y - 12 * s, x + 14 * s, y);
    c.fillStyle = '#f4f4f0'; ell(c, x + 22 * s, y - 24 * s, 9 * s, 7 * s);
    c.fillStyle = '#2a2a2a'; ell(c, x + 30 * s, y - 22 * s, 3 * s, 2.5 * s); circ(c, x + 24 * s, y - 26 * s, 3 * s);
    c.fillStyle = '#f0a020'; circ(c, x + 24 * s, y - 26 * s, 1.6 * s);
  }
  /* a cat walking to the right, its tail straight up with the tip curled forward */
  function cat(c, x, y, s, col) {
    var C = col || '#e0a050';
    nib(c, C, 5 * s); c.beginPath(); c.moveTo(x - 16 * s, y - 16 * s); c.lineTo(x - 18 * s, y - 52 * s); c.quadraticCurveTo(x - 17 * s, y - 60 * s, x - 10 * s, y - 58 * s); c.stroke();
    c.fillStyle = C; ell(c, x, y - 16 * s, 18 * s, 8 * s);
    nib(c, C, 4.5 * s); sline(c, x - 10 * s, y - 12 * s, x - 11 * s, y); sline(c, x + 10 * s, y - 12 * s, x + 12 * s, y);
    c.fillStyle = C; circ(c, x + 20 * s, y - 24 * s, 8 * s);
    poly(c, [x + 14 * s, y - 28 * s, x + 15 * s, y - 37 * s, x + 20 * s, y - 31 * s], C); poly(c, [x + 21 * s, y - 31 * s, x + 26 * s, y - 37 * s, x + 27 * s, y - 28 * s], C);
    eye(c, x + 23 * s, y - 25 * s, 1.4 * s);
  }
  /* a seahorse, its tail curled round a blade of seagrass at gx */
  function seahorse(c, x, y, s, gx) {
    var Y = '#f0b040';
    nib(c, Y, 5 * s); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 2 * s, y + 20 * s, gx + 4 * s, y + 26 * s); c.stroke();
    nib(c, Y, 3 * s); c.beginPath(); c.arc(gx, y + 28 * s, 4 * s, -0.3, Math.PI * 1.7); c.stroke();
    c.fillStyle = Y; ell(c, x, y - 8 * s, 8 * s, 14 * s, 0.15);
    circ(c, x + 1 * s, y - 26 * s, 6 * s);
    poly(c, [x + 5 * s, y - 28 * s, x + 16 * s, y - 27 * s, x + 16 * s, y - 23 * s, x + 5 * s, y - 23 * s], Y);
    c.fillStyle = '#e09030'; ell(c, x - 8 * s, y - 8 * s, 3 * s, 6 * s, 0.2);
    eye(c, x + 2 * s, y - 27 * s, 1.4 * s);
  }
  function seagrass(c, x, y0, y1, sway) {
    nib(c, '#4a9a4a', 4); c.beginPath(); c.moveTo(x, y1); c.quadraticCurveTo(x + (sway || 0), (y0 + y1) / 2, x + (sway || 0) * 1.6, y0); c.stroke();
  }
  /* a harvest mouse on a grass stem at x, its tail wrapped round the stem below it */
  function mouse(c, x, y, s) {
    var M = '#d8904a';
    nib(c, M, 1.6 * s); c.beginPath(); c.moveTo(x - 4 * s, y + 6 * s); c.quadraticCurveTo(x - 10 * s, y + 18 * s, x, y + 22 * s); c.stroke();
    nib(c, M, 1.6 * s); c.beginPath(); c.ellipse(x, y + 26 * s, 4 * s, 2 * s, 0, Math.PI, TAU * 0.99); c.stroke();
    c.fillStyle = M; ell(c, x, y, 9 * s, 7 * s, -0.5);
    c.fillStyle = '#f4efe6'; ell(c, x + 3 * s, y + 2 * s, 4 * s, 4 * s, -0.5);
    c.fillStyle = M; circ(c, x + 6 * s, y - 8 * s, 5 * s); circ(c, x + 3 * s, y - 13 * s, 2.6 * s);
    eye(c, x + 8 * s, y - 9 * s, 1.1 * s);
  }
  /* a chameleon on a branch, facing right, its tail curled round the branch */
  function chameleon(c, x, y, s) {
    var G = '#5ab04a';
    nib(c, G, 4 * s); c.beginPath(); c.moveTo(x - 16 * s, y - 6 * s); c.quadraticCurveTo(x - 30 * s, y - 2 * s, x - 30 * s, y + 6 * s); c.stroke();
    nib(c, G, 3 * s); c.beginPath(); c.arc(x - 26 * s, y + 6 * s, 4 * s, Math.PI, Math.PI * 2.6); c.stroke();
    c.fillStyle = G; ell(c, x, y - 10 * s, 18 * s, 9 * s);
    poly(c, [x + 14 * s, y - 16 * s, x + 30 * s, y - 10 * s, x + 16 * s, y - 2 * s], G);
    poly(c, [x + 12 * s, y - 16 * s, x + 18 * s, y - 24 * s, x + 22 * s, y - 14 * s], '#4a9a3a');
    nib(c, '#3a8a2a', 3 * s); sline(c, x - 8 * s, y - 4 * s, x - 10 * s, y); sline(c, x + 8 * s, y - 4 * s, x + 10 * s, y);
    c.fillStyle = '#e8e070'; circ(c, x + 20 * s, y - 12 * s, 3 * s); eye(c, x + 21 * s, y - 12 * s, 1.4 * s);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#e4f2fa');
    if (id === 'fifthleg') {
      backdrop(c, 18, 54, 184, 160, '#f0d0a0', '#f8e8c8');
      c.fillStyle = '#d8a060'; c.fillRect(18, 214, 184, 88);
      kangaroo(c, 124, 222, 2.0);
      tag(c, 'a fifth leg', 110, 282);
    } else if (id === 'rocks') {
      backdrop(c, 18, 54, 184, 248, '#9ab8d8', '#dce8f4');
      poly(c, [18, 302, 18, 210, 70, 176, 130, 190, 202, 160, 202, 302], '#8a8a90');
      poly(c, [60, 302, 90, 214, 150, 206, 190, 230, 202, 302], '#6a6a72');
      snowLeopard(c, 126, 208, 1.6);
      tag(c, 'steady on the rocks', 110, 282);
    } else if (id === 'tripod') {
      backdrop(c, 18, 54, 184, 248, '#b8dcb0', '#e4f2e0');
      c.fillStyle = '#8a6040'; c.fillRect(56, 54, 52, 248);
      nib(c, '#6a4830', 2); for (i = 0; i < 6; i++) sline(c, 66 + (i % 3) * 14, 80 + i * 32, 70 + (i % 3) * 14, 100 + i * 32);
      woodpecker(c, 124, 150, 2.2);
      tag(c, 'like a tripod', 110, 282);
    } else if (id === 'flukes') {
      backdrop(c, 18, 54, 184, 248, '#4a8ac8', '#1e4a7a');
      dolphin(c, 120, 160, 2.0, -0.35);
      nib(c, '#ffffff', 3); sline(c, 50, 116, 50, 140); poly(c, [44, 120, 56, 120, 50, 110], '#ffffff'); sline(c, 50, 176, 50, 200); poly(c, [44, 196, 56, 196, 50, 206], '#ffffff');
      tag(c, 'up and down', 110, 282);
    } else if (id === 'tadpole') {
      backdrop(c, 18, 54, 184, 248, '#7ab890', '#3a7a5a');
      for (i = 0; i < 5; i++) { nib(c, '#5a9a4a', 4); sline(c, 30 + i * 40, 302, 34 + i * 40, 230 - (i % 2) * 30); }
      tadpole(c, 140, 140, 2.4, 0.3); tadpole(c, 80, 200, 1.6, -0.6);
      tag(c, 'a pond wriggler', 110, 282);
    } else if (id === 'rudder') {
      backdrop(c, 18, 54, 184, 100, '#a8d4f0', '#e4f2fa');
      c.fillStyle = '#4a8ab8'; c.fillRect(18, 154, 184, 148);
      nib(c, 'rgba(255,255,255,0.7)', 2); sline(c, 170, 170, 200, 186); sline(c, 170, 176, 200, 210);
      beaver(c, 120, 178, 2.2);
      tag(c, 'a steering tail', 110, 282);
    } else if (id === 'flag') {
      backdrop(c, 18, 54, 184, 180, '#a8d4f0', '#e4f2fa');
      c.fillStyle = '#7ab060'; c.fillRect(18, 234, 184, 68);
      deer(c, 116, 240, 2.0);
      tag(c, 'a white flag', 110, 282);
    } else if (id === 'stripes') {
      backdrop(c, 18, 54, 184, 190, '#a8d4f0', '#e4f2fa');
      c.fillStyle = '#c8a870'; c.fillRect(18, 244, 184, 58);
      lemur(c, 84, 250, 1.3); lemur(c, 150, 246, 1.3);
      tag(c, 'stripy flags', 110, 282);
    } else if (id === 'tailup') {
      backdrop(c, 18, 54, 184, 190, '#f4e8d8', '#f8f0e4');
      c.fillStyle = '#c8a07a'; c.fillRect(18, 244, 184, 58);
      cat(c, 90, 248, 1.6);
      c.save(); c.translate(360, 0); c.scale(-1, 1); cat(c, 180, 248, 1.3, '#8a8a90'); c.restore();
      tag(c, 'tail up, hello', 110, 282);
    } else if (id === 'seagrass') {
      backdrop(c, 18, 54, 184, 248, '#4a9ac8', '#1e5a7a');
      c.fillStyle = '#e8d8a0'; c.fillRect(18, 262, 184, 40);
      for (i = 0; i < 6; i++) seagrass(c, 30 + i * 32, 110 + (i % 3) * 20, 266, (i % 2 ? 6 : -6));
      seahorse(c, 108, 170, 2.2, 126);
      tag(c, 'anchored in seagrass', 110, 282);
    } else if (id === 'climber') {
      backdrop(c, 18, 54, 184, 248, '#cfe8f4', '#f0f6e8');
      nib(c, '#a8a040', 4); for (i = 0; i < 6; i++) sline(c, 34 + i * 30, 302, 40 + i * 30, 80 + (i % 2) * 30);
      c.fillStyle = '#b8a860'; circ(c, 60, 112, 22); nib(c, '#8a7a3a', 1.4); for (i = 0; i < 6; i++) { c.beginPath(); c.arc(60, 112, 6 + i * 3, 0.2 * i, 0.2 * i + 4); c.stroke(); }
      mouse(c, 130, 150, 2.2);
      nib(c, '#a8a040', 4); sline(c, 130, 302, 131, 110);
      tag(c, 'a tiny climber', 110, 282);
    } else if (id === 'branch') {
      backdrop(c, 18, 54, 184, 248, '#b8dcb0', '#e4f2e0');
      nib(c, '#7a5638', 9); sline(c, 18, 196, 202, 184);
      c.fillStyle = '#5a9a4a'; ell(c, 40, 170, 14, 7, -0.4); ell(c, 180, 168, 14, 7, 0.4);
      chameleon(c, 120, 186, 2.0);
      tag(c, 'round a branch', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2e4a3a';
  var IX = { bal: 238, sig: 330, swm: 284, grp: 376 }, IY = 86;
  var WX = { bal: 222, swm: 310, sig: 222, grp: 310 }, WY = { bal: 140, swm: 140, sig: 206, grp: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far the woodpecker has hopped up the trunk, 0 to 1, in three hops */
  function hop(t) { var b = beat(t) * 3, k = Math.floor(b), u = ease(clamp((b - k) / 0.4, 0, 1)); return Math.min(1, (k + u) / 3); }
  /* the dolphin's flukes, swinging up and down, -1 to 1 */
  function kick(t) { return Math.sin(beat(t) * TAU * 3); }
  /* how high the cat's tail has risen, 0 (down) to 1 (straight up) */
  function raise(t) { return ease(clamp(beat(t) / 0.5, 0, 1)); }
  /* how the seagrass sways, -1 to 1, the seahorse holding on */
  function sway(t) { return Math.sin(beat(t) * TAU); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    if (k === 'bal') {
      backdrop(c, x, y, WW, WH, '#b8dcb0', '#e4f2e0');
      c.fillStyle = '#8a6040'; c.fillRect(x + 20, y, 22, WH);
      woodpecker(c, x + 46, y + 44 - (lit ? hop(t) : 0.3) * 26, 0.8);
    } else if (k === 'swm') {
      backdrop(c, x, y, WW, WH, '#4a8ac8', '#1e4a7a');
      var kk = lit ? kick(t) : 0;
      dolphin(c, x + 44, y + 32 + kk * 3, 0.9, kk * 0.5);
    } else if (k === 'sig') {
      backdrop(c, x, y, WW, WH, '#f4e8d8', '#f8f0e4');
      c.fillStyle = '#c8a07a'; c.fillRect(x, y + 52, WW, 10);
      var r = lit ? raise(t) : 0.2, C = '#e0a050', cx = x + 40, cy = y + 54;
      nib(c, C, 3); c.beginPath(); c.moveTo(cx - 8, cy - 8);
      var tx = cx - 8 - Math.cos(r * 1.5) * 18, ty = cy - 8 - Math.sin(r * 1.5) * 22;
      c.quadraticCurveTo(cx - 14, cy - 8 - r * 14, tx, ty); c.lineTo(tx + 4 * r, ty - 2); c.stroke();
      c.fillStyle = C; ell(c, cx, cy - 8, 10, 4.5);
      nib(c, C, 2.6); sline(c, cx - 5, cy - 6, cx - 6, cy); sline(c, cx + 6, cy - 6, cx + 7, cy);
      c.fillStyle = C; circ(c, cx + 11, cy - 13, 4.6); poly(c, [cx + 8, cy - 15, cx + 8.5, cy - 20, cx + 11, cy - 16.5], C); poly(c, [cx + 12, cy - 16.5, cx + 14.5, cy - 20, cx + 15, cy - 15], C);
      eye(c, cx + 13, cy - 14, 0.9);
    } else {
      backdrop(c, x, y, WW, WH, '#4a9ac8', '#1e5a7a');
      var sw = lit ? sway(t) : 0, gx = x + 50 + sw * 4;
      seagrass(c, x + 50, y + 4, y + 62, sw * 4);
      seagrass(c, x + 20, y + 14, y + 62, -sw * 3); seagrass(c, x + 74, y + 18, y + 62, sw * 3);
      seahorse(c, gx - 10, y + 32, 0.75, gx);
    }
    c.restore();
  }
  var SAY = { bal: 'a bird on a trunk', swm: 'a dolphin swimming', sig: 'a cat saying hello', grp: 'a seahorse holding on' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-animaltails', BG, 0.6, function (e2) {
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
    if (k === 'bal') { c.fillStyle = '#e4f2e0'; c.fillRect(x - 15, y - 15, 30, 30); c.fillStyle = '#8a6040'; c.fillRect(x - 15, y - 15, 10, 30); woodpecker(c, x - 1, y + 2, 0.5); }
    else if (k === 'swm') { c.fillStyle = '#4a8ac8'; c.fillRect(x - 15, y - 15, 30, 30); dolphin(c, x + 2, y + 2, 0.4, -0.3); }
    else if (k === 'sig') { c.fillStyle = '#f4e8d8'; c.fillRect(x - 15, y - 15, 30, 30); cat(c, x + 1, y + 13, 0.45); }
    else { c.fillStyle = '#4a9ac8'; c.fillRect(x - 15, y - 15, 30, 30); seagrass(c, x + 5, y - 15, y + 15, 0); seahorse(c, x - 2, y, 0.45, x + 5); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('What does it do?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.AnimalTails = GG.dr.kit('animaltails', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.hop = hop; SET.kick = kick; SET.raise = raise; SET.sway = sway;
  GG.pickTable(SET, {
    key: 'animaltails', pre: 'um', per: PER_DAY, order: order, qs: QS, facts: GG.ANIMALTAILS_FACTS, next: 'nextCard',
    intro: 'Here are four things animals do with their tails: balance, swim, send a signal and grip.',
    q: 'What does the tail do?',
    run: 'Off to find out\u2026', more: 'And a question about animal tails:',
    at: 'the animal tails board'
  });
  GG.tableBase(SET, { label: ['ANIMAL TAILS', 'animal tails board'], prompt: ['Tap to look at what animals do with their tails', 'Tap to look at today\u2019s animal tails cards'], spot: [310, -1180, 300, 14, true, 2], key: 'animaltails', pre: 'um', hint: 'Near here there is an animal tails board. Is each card about a tail for balance, for swimming, for a signal or for grip?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold curly tail on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2e4a3a'; c.fillRect(-18, -50, 36, 34);
      c.strokeStyle = '#ffd84a'; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-12, -22); c.quadraticCurveTo(-4, -22, 0, -32); c.arc(5, -32, 5, Math.PI, Math.PI * 2.6); c.stroke();
    }], draw: ['um-stage', GG.dr.scene(SET, 'screen-animaltails', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
