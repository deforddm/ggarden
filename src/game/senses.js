/* Guin's Garden - v1.155: Which sense?

   A little table with a picture stand and four cards on it: an eye, an
   ear, a nose and a hand. Each day three animals come up, one at a time,
   out of twelve, each doing something clever: a bat finding its way in
   the dark, a bee reading patterns on a flower, a snake flicking its
   tongue, a spider waiting in its web. She says which sense it is using:
   sight, hearing, smell or touch. Then the right card lights up, with how
   it works.

   Every fact was checked (December 2026):
   - US National Park Service, "Echolocation": bats make sound waves at
     frequencies above human hearing, called ultrasound; the sound waves
     bounce off objects around them and return to their ears.
   - USDA Forest Service, Celebrating Wildflowers, "Visual cues": bees can
     detect ultraviolet light, which our vision does not; nectar guides
     are patterns that guide pollinators to the nectar and pollen, and the
     contrasting ultraviolet pattern helps the bee find the middle of the
     flower.
   - Wildfowl and Wetlands Trust, "Dragonfly - 30,000 lenses": dragonflies
     can see forwards, alongside, above and behind all at the same time.
   - Smithsonian's National Zoo, "Meller's chameleon": chameleons can move
     each eye independently.
   - Barn Owl Trust, "Barn owl hearing" (owl facts for kids): one ear is
     higher than the other; the facial disc of feathers traps and focuses
     sound, rather like our outer ears; the two ears help it pinpoint a
     sound even in the dark or under long grass.
   - Smithsonian's National Zoo, "Fennec fox": the largest ears for its
     body size of any member of the dog family, used to give off heat and
     to listen for animals under the sand.
   - Smithsonian's National Zoo, "Do snakes have ears?": snakes use their
     tongue to collect chemical information, then touch it to the
     Jacobson's organ in their mouth; they have no outer ear but have the
     inner ear, and a bone connected to the jaw lets them sense vibrations.
   - Butterfly Conservation, "Amazing moths": male moths pick up a
     female's scent on the air with their antennae, which are feathered in
     many males to make them more sensitive; they have been known to find
     females up to five miles away; many night-flying moths have ear-like
     organs that pick up the squeaks of bats.
   - PBS NOVA, "Dogs' dazzling sense of smell": dogs have up to 300 million
     scent (olfactory) receptors in their noses, compared with about six
     million in ours.
   - Cats Protection, "Why do cats have whiskers?": whiskers detect objects
     they touch and vibrations in the air, help a cat judge whether a gap is
     big enough to fit through, and help it find its way at night.
   - Smithsonian Magazine, "Spiders get information from the vibrations of
     their webs": spiders sense web vibrations through their eight legs,
     telling a struggling insect from damage that needs repairing.
   - National Wildlife Federation, "Star of the swamp": the star-nosed
     mole's star has 22 fleshy rays covered with Eimer's organs, which make
     it very sensitive to touch; it can touch ten objects in a second.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.senses = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'sight', 'hearing',
   'smell' or 'touch'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var ell = GG.dr.ell0, clamp = GG.dr.clamp, ease = GG.dr.ease, dot = GG.dr.dot;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the volcano model */
  var WAIT = 2505;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var SENSES = [
    { id: 'sight', name: 'Sight', secret: 'Seeing, with eyes' },
    { id: 'hearing', name: 'Hearing', secret: 'Hearing, with ears' },
    { id: 'smell', name: 'Smell', secret: 'Smelling scents' },
    { id: 'touch', name: 'Touch', secret: 'Feeling what it touches' }
  ];
  var CARDS = [
    { id: 'bee', s: 'sight', name: 'The bee', ask: 'A bee flying to a flower, following patterns on its petals that people cannot see at all.',
      says: 'Sight! Bees can see ultraviolet light, which our eyes cannot. Many flowers have ultraviolet patterns that guide bees to the middle.' },
    { id: 'dragonfly', s: 'sight', name: 'The dragonfly', ask: 'A dragonfly with huge round eyes that look forwards, sideways, up and behind, all at the same time.',
      says: 'Sight! A dragonfly\u2019s great big eyes let it see in almost every direction at once.' },
    { id: 'chameleon', s: 'sight', name: 'The chameleon', ask: 'A lizard on a branch whose eyes swivel separately, one looking one way while the other looks another.',
      says: 'Sight! A chameleon can move each of its eyes on its own.' },
    { id: 'bat', s: 'hearing', name: 'The bat', ask: 'A bat flying in the dark, sending out squeaks too high for us to hear and listening for them to bounce back.',
      says: 'Hearing! It is called echolocation: a bat listens for the echoes of its own calls bouncing back off things around it.' },
    { id: 'owl', s: 'hearing', name: 'The barn owl', ask: 'A barn owl in the dark, with a round dish of feathers on its face and one ear higher on its head than the other.',
      says: 'Hearing! The dish of feathers catches sound, and the uneven ears help it tell exactly where a sound came from, even in the dark.' },
    { id: 'fennec', s: 'hearing', name: 'The fennec fox', ask: 'A small desert fox with enormous ears, standing very still over the sand.',
      says: 'Hearing! Fennec foxes have the biggest ears for their size in the whole dog family. They listen for animals moving under the sand, and their ears help them keep cool too.' },
    { id: 'snake', s: 'smell', name: 'The snake', ask: 'A snake flicking its forked tongue in and out, again and again.',
      says: 'Smell! Its tongue gathers scents from the air and carries them to a special part inside its mouth, called the Jacobson\u2019s organ.' },
    { id: 'moth', s: 'smell', name: 'The moth', ask: 'A moth with big, feathery antennae, finding its way at night to another moth a long way off.',
      says: 'Smell! Many male moths catch a female\u2019s scent on the air with their feathery antennae. They have been known to find one five miles away.' },
    { id: 'dog', s: 'smell', name: 'The dog', ask: 'A dog with its nose down near the grass, following a trail across the park that we cannot see.',
      says: 'Smell! A dog\u2019s nose has up to 300 million scent receptors. Ours have about six million.' },
    { id: 'whiskers', s: 'touch', name: 'The cat', ask: 'A cat creeping through the dark, checking whether a gap is wide enough without bumping into anything.',
      says: 'Touch! A cat\u2019s whiskers feel what they brush against, and even feel the air moving.' },
    { id: 'web', s: 'touch', name: 'The spider', ask: 'A spider waiting in the middle of its web, with its legs resting on the strands, as one strand starts to shake.',
      says: 'Touch! Spiders feel the shaking of their web through their legs. It tells them when something has landed in it, or when it needs mending.' },
    { id: 'mole', s: 'touch', name: 'The star-nosed mole', ask: 'A small animal digging in the dark, with a pink star of 22 little fleshy rays on the end of its nose, patting everything it passes.',
      says: 'Touch! The star-nosed mole\u2019s star is covered in tiny bumps that are very sensitive to touch. It can touch ten things in a second.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'echo', q: 'What is echolocation?',
      opts: ['Finding the way by listening for echoes', 'Seeing in the dark with extra-large eyes', 'Following a scent trail along the ground'], right: 0,
      why: 'Bats call out and listen for the echoes coming back off things, so they can find their way in the dark.' },
    { id: 'uv', q: 'What can bees see that our eyes cannot?',
      opts: ['Ultraviolet patterns on flowers', 'Colours deep under the ground, through soil', 'The wind blowing past'], right: 0,
      why: 'Bees can see ultraviolet light. Many flowers have ultraviolet patterns that guide bees to the middle.' },
    { id: 'tongue', q: 'Why does a snake keep flicking its tongue?',
      opts: ['To gather scents from the air', 'To cool itself down', 'To scare other animals away'], right: 0,
      why: 'Its tongue collects scents and carries them to the Jacobson\u2019s organ in its mouth.' },
    { id: 'gap', q: 'What can a cat\u2019s whiskers help it tell?',
      opts: ['Whether a gap is wide enough', 'Which way is north, like a compass', 'What time it is'], right: 0,
      why: 'Whiskers feel what they touch, and help a cat judge whether a gap is big enough for it to fit through.' },
    { id: 'dog', q: 'About how many scent receptors does a dog\u2019s nose have?',
      opts: ['Up to 300 million', 'About six million', 'About three hundred'], right: 0,
      why: 'A dog\u2019s nose has up to 300 million scent receptors. About six million is how many ours have.' },
    { id: 'owl', q: 'Why is one of a barn owl\u2019s ears higher than the other?',
      opts: ['So it can tell where a sound comes from', 'So it can hear in two places at once', 'To keep its feathers tidy'], right: 0,
      why: 'Ears at two heights help a barn owl pinpoint exactly where a sound is coming from, even in the dark.' },
    { id: 'ears', q: 'Do snakes have ears that you can see?',
      opts: ['No, but they feel vibrations through their jaw', 'Yes, two little round ones on the sides of the head', 'No, and they cannot sense sound at all'], right: 0,
      why: 'Snakes have no outer ears, but they have the inner parts, and a bone joined to the jaw lets them feel vibrations.' },
    { id: 'mothear', q: 'What can many night-flying moths hear?',
      opts: ['The squeaks of bats', 'Flowers opening their petals in the morning', 'Nothing at all'], right: 0,
      why: 'Many night-flying moths have ear-like parts that pick up the squeaks of bats.' }
  ];

  GG.SENSES_FACTS = [
    'Bats find their way by echolocation: they call out, too high for us to hear, and listen for the echoes bouncing back.',
    'Bees can see ultraviolet light, which our eyes cannot. Many flowers have ultraviolet patterns that guide bees to the nectar and pollen.',
    'A dragonfly can see forwards, sideways, up and behind, all at the same time, and a chameleon can move each eye on its own.',
    'A snake flicks its tongue to gather scents and carries them to the Jacobson\u2019s organ in its mouth. Snakes have no outer ears, but feel vibrations through a bone joined to the jaw.',
    'A dog\u2019s nose has up to 300 million scent receptors, compared with about six million in ours.',
    'A barn owl\u2019s face is a dish of feathers that catches sound, and one ear is higher than the other, so it can tell where a sound comes from, even in the dark.',
    'Cats\u2019 whiskers feel what they touch and even the air moving, which helps them judge gaps and find their way at night.',
    'The star of a star-nosed mole has 22 fleshy rays, covered in tiny bumps that are very sensitive to touch. It can touch ten things in a second.',
    'Many male moths have feathery antennae that catch a female\u2019s scent on the air. They have been known to find one five miles (about 8 kilometres) away.'
  ];

  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function line(c, x0, y0, x1, y1) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); }
  function hz(a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function senseOf(id) { for (var i = 0; i < SENSES.length; i++) if (SENSES[i].id === id) return SENSES[i]; return SENSES[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('senses-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.s === T.s; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  function sky(c, top, bot) { var g = c.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, CW, CH); }
  function ground(c, y, col) { c.fillStyle = col || '#7ab84a'; c.fillRect(0, y, CW, CH - y); }
  function stars(c, n) { c.fillStyle = 'rgba(255,255,230,0.8)'; c.beginPath(); for (var i = 0; i < n; i++) dot(c, hz(i, 1) * CW, hz(i, 2) * 220, 1.2, 1.2); c.fill(); }
  /* arcs spreading out from a point, as sound; dir is the way they travel */
  function waves(c, x, y, dir, t, col, n, spread) {
    c.strokeStyle = col; c.lineWidth = 3; c.lineCap = 'round';
    for (var i = 0; i < (n || 3); i++) {
      var r = (((t * 60 + i * 34) % 100) + 100) % 100 + 14;
      c.globalAlpha = Math.max(0, 1 - r / 115);
      c.beginPath(); c.arc(x, y, r, dir - (spread || 0.6), dir + (spread || 0.6)); c.stroke();
    }
    c.globalAlpha = 1; c.lineCap = 'butt';
  }
  /* wavy lines drifting along, as a scent */
  function scent(c, x0, y0, x1, y1, t, col) {
    c.strokeStyle = col || 'rgba(200,120,200,0.7)'; c.lineWidth = 2.5;
    for (var k = 0; k < 3; k++) {
      c.beginPath();
      for (var i = 0; i <= 20; i++) {
        var f = i / 20, x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f + Math.sin(f * 12 - t * 3 + k * 2) * 7 + (k - 1) * 10;
        if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
    }
  }
  function animal(c, id, x, y, px, faceLeft, t) {
    var def = (GG.ANIMAL_BY_ID || {})[id];
    if (def && GG.AnimalArt) GG.AnimalArt.draw(c, def, x, y, GG.animalFit ? GG.animalFit(def, px) : 2, !!faceLeft, t);
  }
  function bug(c, id, x, y, s, ang, t) {
    var def = (GG.BUG_BY_ID || {})[id];
    if (def && GG.BugArt) GG.BugArt.draw(c, def, x, y, s, ang, t);
  }
  function label(c, text, x, y) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(text).width + 16;
    c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }
  /* the four sense cards */
  function eye(c, x, y, s, look) {
    c.fillStyle = '#ffffff'; c.strokeStyle = '#4a4a5a'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x - 40 * s, y); c.quadraticCurveTo(x, y - 30 * s, x + 40 * s, y); c.quadraticCurveTo(x, y + 30 * s, x - 40 * s, y); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#4a8ac8'; ell(c, x + (look || 0) * 6 * s, y, 13 * s, 13 * s);
    c.fillStyle = '#1a1a2a'; ell(c, x + (look || 0) * 6 * s, y, 6 * s, 6 * s);
    c.fillStyle = '#ffffff'; ell(c, x + (look || 0) * 6 * s - 4 * s, y - 4 * s, 2.5 * s, 2.5 * s);
  }
  function ear(c, x, y, s) {
    c.fillStyle = '#f0c8a8'; c.strokeStyle = '#a87858'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x - 6 * s, y + 34 * s); c.bezierCurveTo(x - 30 * s, y + 20 * s, x - 34 * s, y - 40 * s, x, y - 40 * s);
    c.bezierCurveTo(x + 30 * s, y - 40 * s, x + 26 * s, y - 6 * s, x + 10 * s, y + 8 * s); c.bezierCurveTo(x + 2 * s, y + 18 * s, x + 6 * s, y + 34 * s, x - 6 * s, y + 34 * s); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x - 4 * s, y + 10 * s); c.bezierCurveTo(x - 16 * s, y - 6 * s, x - 10 * s, y - 26 * s, x + 4 * s, y - 24 * s); c.bezierCurveTo(x + 14 * s, y - 22 * s, x + 12 * s, y - 8 * s, x + 4 * s, y - 4 * s); c.stroke();
  }
  function nose(c, x, y, s) {
    c.fillStyle = '#f0c8a8'; c.strokeStyle = '#a87858'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x, y - 40 * s); c.quadraticCurveTo(x + 6 * s, y, x + 22 * s, y + 18 * s); c.quadraticCurveTo(x + 14 * s, y + 28 * s, x - 4 * s, y + 24 * s); c.lineTo(x - 10 * s, y + 24 * s); c.lineTo(x - 10 * s, y - 40 * s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#a87858'; ell(c, x + 6 * s, y + 20 * s, 5 * s, 3 * s);
  }
  function hand(c, x, y, s) {
    c.fillStyle = '#f0c8a8'; c.strokeStyle = '#a87858'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(x - 22 * s, y + 40 * s); c.lineTo(x - 24 * s, y); c.lineTo(x + 22 * s, y); c.lineTo(x + 20 * s, y + 40 * s); c.closePath(); c.fill(); c.stroke();
    var F = [[-18, -30, 7], [-6, -40, 7], [6, -40, 7], [18, -32, 7]];
    for (var i = 0; i < F.length; i++) { c.beginPath(); c.rect(x + (F[i][0] - F[i][2] / 2) * s, y + F[i][1] * s, F[i][2] * s, -F[i][1] * s + 4 * s); c.fill(); c.stroke(); }
    c.beginPath(); c.moveTo(x + 22 * s, y + 16 * s); c.lineTo(x + 38 * s, y - 2 * s); c.lineTo(x + 32 * s, y - 8 * s); c.lineTo(x + 20 * s, y + 4 * s); c.fill(); c.stroke();
  }

  /* draws a card's scene */
  function scene(c, C, t) {
    var i, a, s2;
    if (C.id === 'bee') {
      sky(c, '#9ad0f2', '#e8f4fa'); ground(c, 330);
      var fx = 200, fy = 200;
      c.fillStyle = '#f4d43a'; for (i = 0; i < 8; i++) { a = i * TAU / 8; ell(c, fx + Math.cos(a) * 62, fy + Math.sin(a) * 62, 54, 26, a); }
      /* the ultraviolet guide: shown as a purple-ish shadow, the way a bee would see it */
      c.fillStyle = 'rgba(120,60,170,' + (0.25 + 0.15 * Math.sin(t * 2)) + ')'; for (i = 0; i < 8; i++) { a = i * TAU / 8; ell(c, fx + Math.cos(a) * 34, fy + Math.sin(a) * 34, 24, 13, a); }
      c.fillStyle = '#c88a2a'; ell(c, fx, fy, 22, 22);
      c.strokeStyle = '#4a8a2a'; c.lineWidth = 8; line(c, fx, fy + 24, fx + 10, 400);
      bug(c, 'honeybee', 330 + Math.sin(t * 1.5) * 16, 110 + Math.cos(t * 1.2) * 10, 7, Math.PI * 0.85, t);
    } else if (C.id === 'dragonfly') {
      sky(c, '#8ecae8', '#dcefe6'); c.fillStyle = '#6aa0b8'; c.fillRect(0, 300, CW, 100);
      c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 2; for (i = 0; i < 4; i++) line(c, 40 + i * 110, 330 + i * 12, 100 + i * 110, 330 + i * 12);
      c.strokeStyle = 'rgba(250,220,80,0.7)'; c.lineWidth = 3; c.setLineDash([8, 8]);
      for (i = 0; i < 8; i++) { a = i * TAU / 8 + t * 0.3; line(c, 210 + Math.cos(a) * 60, 180 + Math.sin(a) * 60, 210 + Math.cos(a) * 150, 180 + Math.sin(a) * 120); }
      c.setLineDash([]);
      bug(c, 'emperor_dragonfly', 210, 180, 5, -Math.PI / 2, t);
    } else if (C.id === 'chameleon') {
      sky(c, '#a8d8a8', '#e2f2dc');
      c.strokeStyle = '#7a5a3a'; c.lineWidth = 14; c.lineCap = 'round'; line(c, 20, 300, 420, 270); c.lineCap = 'butt';
      /* the chameleon: a curled tail, a body and a crested head */
      c.fillStyle = '#5aa84a';
      ell(c, 210, 236, 82, 40, -0.05);
      c.strokeStyle = '#5aa84a'; c.lineWidth = 16; c.beginPath(); c.arc(110, 260, 26, -0.4, Math.PI * 1.4); c.stroke();
      poly(c, [280, 200, 340, 226, 330, 250, 276, 262]);
      c.fillStyle = '#4a9840'; for (i = 0; i < 6; i++) ell(c, 160 + i * 22, 218, 8, 5);
      c.strokeStyle = '#5aa84a'; c.lineWidth = 10; line(c, 170, 266, 160, 290); line(c, 250, 266, 262, 284);
      /* two turret eyes, looking different ways */
      var e1 = Math.sin(t * 0.9) * 0.9 - 0.6, e2 = Math.cos(t * 0.7) * 0.9 + 1.6;
      c.fillStyle = '#6ab85a'; ell(c, 312, 218, 13, 13); ell(c, 296, 232, 11, 11);
      c.fillStyle = '#1a2a1a'; ell(c, 312 + Math.cos(e1) * 6, 218 + Math.sin(e1) * 6, 4, 4); ell(c, 296 + Math.cos(e2) * 5, 232 + Math.sin(e2) * 5, 3.5, 3.5);
      c.strokeStyle = 'rgba(250,220,80,0.7)'; c.lineWidth = 3; c.setLineDash([8, 8]);
      line(c, 312, 218, 312 + Math.cos(e1) * 120, 218 + Math.sin(e1) * 120); line(c, 296, 232, 296 + Math.cos(e2) * 120, 232 + Math.sin(e2) * 120);
      c.setLineDash([]);
    } else if (C.id === 'bat') {
      sky(c, '#141c3a', '#2a3460'); stars(c, 30);
      c.fillStyle = '#1a2a1a'; poly(c, [340, 400, 380, 120, 420, 400]); ell(c, 380, 150, 60, 90);
      var bx = 150 + Math.sin(t * 1.3) * 20, by = 170 + Math.cos(t * 1.7) * 14;
      waves(c, bx + 20, by, 0, t, 'rgba(160,220,255,0.9)', 3, 0.5);
      waves(c, 330, by, Math.PI, t + 0.8, 'rgba(255,220,140,0.8)', 2, 0.4);
      animal(c, 'little_brown_bat', bx, by + 30, 200, false, t);
    } else if (C.id === 'owl') {
      sky(c, '#1a2040', '#3a4060'); stars(c, 24); ground(c, 330, '#2a3a2a');
      c.fillStyle = '#4a3a2a'; c.fillRect(60, 250, 260, 14);
      /* a barn owl: buff back, white heart-shaped face */
      var ox = 190, oy = 180;
      c.fillStyle = '#d8b07a'; ell(c, ox, oy + 30, 46, 62);
      c.fillStyle = '#f4ece0'; ell(c, ox, oy + 44, 32, 44);
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(ox, oy - 8); c.bezierCurveTo(ox - 52, oy - 52, ox - 58, oy + 26, ox, oy + 34); c.bezierCurveTo(ox + 58, oy + 26, ox + 52, oy - 52, ox, oy - 8); c.fill();
      c.strokeStyle = '#c89a5a'; c.lineWidth = 3; c.stroke();
      c.fillStyle = '#2a1a10'; ell(c, ox - 16, oy + 4, 7, 8); ell(c, ox + 16, oy + 4, 7, 8);
      c.fillStyle = '#e8c8a0'; poly(c, [ox - 4, oy + 12, ox + 4, oy + 12, ox, oy + 24]);
      waves(c, ox - 46, oy - 6, Math.PI, -t, 'rgba(255,230,150,0.9)', 3, 0.5);
      waves(c, ox + 46, oy + 10, 0, -t, 'rgba(255,230,150,0.9)', 3, 0.5);
    } else if (C.id === 'fennec') {
      sky(c, '#f4c890', '#fbe8cc'); c.fillStyle = '#e8c88a'; c.beginPath(); c.moveTo(0, 300); c.quadraticCurveTo(200, 250, 420, 300); c.lineTo(600, 290); c.lineTo(600, 400); c.lineTo(0, 400); c.closePath(); c.fill();
      var fxx = 200, fyy = 220;
      c.fillStyle = '#e8c08a'; ell(c, fxx + 30, fyy + 50, 60, 30); ell(c, fxx + 90, fyy + 44, 36, 12, -0.3);
      c.fillStyle = '#f2d4a4'; ell(c, fxx - 20, fyy + 10, 34, 28);
      c.fillStyle = '#e8c08a'; poly(c, [fxx - 40, fyy - 4, fxx - 76, fyy - 110, fxx - 18, fyy - 14]); poly(c, [fxx - 4, fyy - 8, fxx + 18, fyy - 116, fxx + 22, fyy - 4]);
      c.fillStyle = '#f4b8a0'; poly(c, [fxx - 36, fyy - 12, fxx - 64, fyy - 92, fxx - 24, fyy - 20]); poly(c, [fxx + 2, fyy - 14, fxx + 16, fyy - 98, fxx + 16, fyy - 12]);
      c.fillStyle = '#1a1a1a'; ell(c, fxx - 30, fyy + 6, 4, 5); ell(c, fxx - 8, fyy + 6, 4, 5); ell(c, fxx - 22, fyy + 24, 5, 4);
      c.strokeStyle = '#e8c08a'; c.lineWidth = 8; line(c, fxx + 10, fyy + 70, fxx + 8, fyy + 92); line(c, fxx + 56, fyy + 70, fxx + 60, fyy + 92);
      /* a faint rustle under the sand */
      c.strokeStyle = 'rgba(150,110,60,0.6)'; c.lineWidth = 2;
      for (i = 0; i < 3; i++) { var rr = ((t * 30 + i * 20) % 60) + 6; c.globalAlpha = 1 - rr / 66; c.beginPath(); c.ellipse(120, 352, rr, rr * 0.3, 0, 0, TAU); c.stroke(); }
      c.globalAlpha = 1;
    } else if (C.id === 'snake') {
      sky(c, '#c8e0a8', '#eef4dc'); ground(c, 260, '#a8b878');
      animal(c, 'garter_snake', 200, 300, 300, false, t);
      scent(c, 560, 220, 380, 262, t, 'rgba(190,110,190,0.6)');
    } else if (C.id === 'moth') {
      sky(c, '#1a1a3a', '#3a3460'); stars(c, 30);
      c.fillStyle = '#f4f0d0'; ell(c, 520, 70, 22, 22);
      scent(c, 560, 300, 260, 200, t, 'rgba(230,180,240,0.55)');
      bug(c, 'luna_moth', 190, 200, 4.4, 0.15 + Math.sin(t * 2) * 0.1, t);
    } else if (C.id === 'dog') {
      sky(c, '#9ad0f2', '#e6f2fa'); ground(c, 270, '#7ab84a');
      c.fillStyle = 'rgba(190,110,190,0.45)'; c.beginPath(); for (i = 0; i < 16; i++) dot(c, 560 - i * 22 + Math.sin(i * 0.9) * 6, 340 - i * 3 + Math.sin(i) * 10, 7, 4); c.fill();
      /* the dog, nose down */
      var dx = 200, dy = 290;
      c.fillStyle = '#a8703a'; ell(c, dx + 40, dy - 30, 70, 32);
      c.strokeStyle = '#a8703a'; c.lineWidth = 12; line(c, dx + 0, dy - 10, dx - 4, dy + 26); line(c, dx + 24, dy - 6, dx + 26, dy + 26); line(c, dx + 70, dy - 8, dx + 72, dy + 26); line(c, dx + 94, dy - 12, dx + 98, dy + 26);
      line(c, dx + 104, dy - 40, dx + 130, dy - 66 + Math.sin(t * 8) * 6);
      c.fillStyle = '#a8703a'; poly(c, [dx - 20, dy - 52, dx - 62, dy + 4, dx - 40, dy + 14, dx, dy - 24]);
      c.fillStyle = '#7a4a2a'; ell(c, dx - 20, dy - 34, 14, 26, 0.5);
      c.fillStyle = '#2a1a1a'; ell(c, dx - 56, dy + 8, 7, 5); ell(c, dx - 32, dy - 20, 3.5, 3.5);
      c.fillStyle = 'rgba(190,110,190,0.8)'; for (i = 0; i < 4; i++) { var sf = (t * 0.6 + i / 4) % 1; ell(c, dx - 60 - (1 - sf) * 40, dy + 10 + Math.sin(sf * 6 + i) * 4, 2.5, 2.5); }
    } else if (C.id === 'whiskers') {
      sky(c, '#1c2038', '#2c3050');
      c.fillStyle = '#4a4458'; c.fillRect(250, 120, 120, 280); c.fillRect(0, 140, 170, 260);
      c.fillStyle = '#3a3448'; c.fillRect(170, 330, 80, 70);
      /* a cat's head peeping into the gap, whiskers out */
      var cx = 150 + Math.sin(t * 0.8) * 8, cy = 250;
      c.fillStyle = '#7a7a86'; ell(c, cx, cy, 44, 38); poly(c, [cx - 40, cy - 16, cx - 34, cy - 60, cx - 10, cy - 34]); poly(c, [cx + 40, cy - 16, cx + 34, cy - 60, cx + 10, cy - 34]);
      c.fillStyle = '#c8e85a'; ell(c, cx - 15, cy - 6, 8, 9); ell(c, cx + 15, cy - 6, 8, 9);
      c.fillStyle = '#1a1a1a'; ell(c, cx - 15, cy - 6, 2.5, 7); ell(c, cx + 15, cy - 6, 2.5, 7);
      c.fillStyle = '#e8a0a8'; poly(c, [cx - 5, cy + 8, cx + 5, cy + 8, cx, cy + 14]);
      c.strokeStyle = '#f4f4f4'; c.lineWidth = 2;
      for (i = -1; i <= 1; i++) { line(c, cx + 8, cy + 12 + i * 6, cx + 100, cy + 4 + i * 16); line(c, cx - 8, cy + 12 + i * 6, cx - 100, cy + 4 + i * 16); }
      c.fillStyle = 'rgba(255,240,150,0.9)'; ell(c, cx + 100, cy - 12, 4, 4); ell(c, cx + 100, cy + 20, 4, 4);
    } else if (C.id === 'web') {
      sky(c, '#c8dcea', '#eef2f4');
      var wx = 220, wy = 190, shake = Math.sin(t * 20) * 3 * (0.5 + 0.5 * Math.sin(t * 1.5));
      c.strokeStyle = 'rgba(120,120,130,0.7)'; c.lineWidth = 1.5; c.beginPath();
      for (i = 0; i < 12; i++) { a = i * TAU / 12; c.moveTo(wx, wy); c.lineTo(wx + Math.cos(a) * 170, wy + Math.sin(a) * 150 + (i === 2 ? shake : 0)); }
      for (var r = 20; r < 160; r += 16) { for (i = 0; i <= 12; i++) { a = i * TAU / 12; var px2 = wx + Math.cos(a) * r, py2 = wy + Math.sin(a) * r * 0.88; if (i === 0) c.moveTo(px2, py2); else c.lineTo(px2, py2); } }
      c.stroke();
      c.strokeStyle = 'rgba(250,200,60,0.9)'; c.lineWidth = 3; line(c, wx, wy, wx + Math.cos(TAU / 6) * 170, wy + Math.sin(TAU / 6) * 150 + shake);
      c.fillStyle = 'rgba(250,200,60,0.9)'; ell(c, wx + Math.cos(TAU / 6) * 150, wy + Math.sin(TAU / 6) * 132 + shake, 6, 6);
      bug(c, 'garden_spider', wx, wy, 4, -Math.PI / 2, t);
    } else if (C.id === 'mole') {
      c.fillStyle = '#6a4a30'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#4a3220'; ell(c, 220, 220, 230, 70);
      c.fillStyle = '#8a6a48'; for (i = 0; i < 20; i++) ell(c, hz(i, 1) * 600, hz(i, 2) * 400, 6, 4, hz(i, 3));
      /* the mole: dark velvet body, broad digging paws, and the pink star */
      var mx = 220, my = 230;
      c.fillStyle = '#2a2224'; ell(c, mx, my, 70, 34);
      c.fillStyle = '#e0a0a0'; ell(c, mx - 40, my + 26, 16, 8, 0.4); ell(c, mx + 20, my + 28, 16, 8, -0.2);
      c.strokeStyle = '#2a2224'; c.lineWidth = 6; line(c, mx - 70, my + 6, mx - 110, my + 24);
      var sx = mx + 82, sy = my - 6;
      c.fillStyle = '#2a2224'; ell(c, mx + 66, my - 4, 24, 20);
      c.fillStyle = '#f2a0b0';
      for (i = 0; i < 22; i++) { a = i * TAU / 22; s2 = 14 + 4 * Math.sin(t * 10 + i); ell(c, sx + Math.cos(a) * s2, sy + Math.sin(a) * s2, 6, 2.2, a); }
      c.fillStyle = '#f8c0c8'; ell(c, sx, sy, 8, 8);
    }
  }
  /* the right sense card, lit up, once she has answered */
  function effect(c, C, f, t) {
    var k = ease(f / 0.4), e = ease((f - 0.2) / 0.6), cx = 505, p = C.s;
    c.save(); c.globalAlpha = k;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(420, 82, 170, 252);
    c.restore();
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    if (p === 'sight') { eye(c, cx, 200, 1.4, Math.sin(t * 2)); c.strokeStyle = 'rgba(250,200,60,' + e + ')'; c.lineWidth = 3; for (var i = 0; i < 5; i++) line(c, cx - 40 + i * 20, 130, cx - 20 + i * 10, 160); }
    else if (p === 'hearing') { ear(c, cx + 10, 200, 1.4); waves(c, cx - 30, 190, Math.PI, -t, 'rgba(80,140,220,' + (0.4 + 0.6 * e) + ')', 3, 0.6); }
    else if (p === 'smell') { nose(c, cx + 10, 200, 1.4); scent(c, cx - 70, 250, cx + 10, 232, t, 'rgba(190,110,190,' + (0.3 + 0.5 * e) + ')'); }
    else { hand(c, cx, 220, 1.4); c.strokeStyle = 'rgba(250,180,60,' + e + ')'; c.lineWidth = 3; for (var j = 0; j < 3; j++) { var r = 8 + j * 9 + Math.sin(t * 8) * 2; c.beginPath(); c.arc(cx - 6, 148, r, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } }
    c.fillStyle = '#3a3a28'; c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(senseOf(p).secret, cx, 318, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var SN = GG.Senses = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, senses: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, SENSES: SENSES, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 82, -1180, 300, 5, true, 2); },
    labelOf: function () { return ['SENSE', 'senses table']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the senses table' : 'Tap to look at today\u2019s senses table';
    },

    /* ---------- in the world ---------- */
    /* a little table with four cards standing on it: an eye, an ear, a nose and a hand. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6a44'; c.fillRect(-20, -10, 2.5, 12); c.fillRect(17.5, -10, 2.5, 12);
        c.fillStyle = '#b08a5a'; c.fillRect(-23, -13, 46, 4); c.fillStyle = '#9a7648'; c.fillRect(-23, -9.5, 46, 1.2);
        var cols = ['#d8e8f8', '#f8e0d0', '#f0dcf0', '#f8f0c8'];
        for (var i = 0; i < 4; i++) { c.fillStyle = cols[i]; c.fillRect(-21 + i * 10.6, -24, 9, 11); c.strokeStyle = '#8a7a6a'; c.lineWidth = 0.5; c.strokeRect(-21 + i * 10.6, -24, 9, 11); }
        c.save(); c.translate(-16.5, -18.5); eye(c, 0, 0, 0.09, 0); c.restore();
        c.save(); c.translate(-5.4, -18.5); ear(c, 0, 0, 0.11); c.restore();
        c.save(); c.translate(5, -18.5); nose(c, 0, 0, 0.11); c.restore();
        c.save(); c.translate(16.2, -17.5); hand(c, 0, 0, 0.1); c.restore();
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('sn-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var C = v.run || (v.stage === 'guess' ? this.nextCard() : null), t = -1;
      if (!C && v.last) C = cardOf(v.last);
      if (!C) C = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === C.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), tt = now / 1000, play = t >= 0;
      c.save();
      scene(c, C, play ? t : tt);
      if (play) effect(c, C, f, t);
      else { c.fillStyle = '#e09a10'; c.font = '800 48px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 546, 96); }
      c.restore();
      if (t >= RUN) {
        var ok = G[C.id] === C.s;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(senseOf(C.s).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      if (play && f > 0.3) label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === C ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.s; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(SN, {
    key: 'senses', pre: 'sn', per: PER_DAY, order: order, qs: QS, facts: GG.SENSES_FACTS, next: 'nextCard',
    right: function (T) { return T.s; },
    choices: function () { return SENSES.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Animals find out about the world with their senses, and some of their senses are far sharper than ours. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which sense is it using?';
    },
    run: 'Watch it work\u2026', more: 'And a question about senses:',
    rest: 'Those were today\u2019s three animals. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three animals for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the senses table: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(SN, { key: 'senses', pre: 'sn', hint: 'Near here there is a senses table. Which sense is each animal using?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
