/* Guin's Garden - v1.396: Horse, donkey, zebra or mule?

   A horse family board, four animals of the horse family: on the left of
   the card, a picture of something about one of them: a horse (it moves in
   four natural ways, walk, trot, canter and gallop; its hooves are made of
   the same stuff as fingernails, and keep growing; its eyes are among the
   largest of any land mammal), a donkey (its bray can last about 20
   seconds and be heard more than 3 kilometres away; most have stripes on
   the back and shoulders that make a cross; it was first tamed in Africa
   some 5,000 to 7,000 years ago), a zebra (under its stripes its skin is
   black; its foal is born brown and white; one kind barks a-ha, a-ha) or a
   mule (its father is a donkey and its mother a horse, so it has 63
   chromosomes, 32 from its mother and 31 from its father; the other way
   round, the foal is a hinny; it is patient, hardy and sure-footed, and
   carries packs); on the right, four little windows, where the card's one
   lights up in gold and comes to life: a horse gallops, a donkey brays, a
   zebra runs with its foal, a mule carries a pack. Each day three cards
   come up, one at a time, out of twelve, and she says which it is. The
   animal boards have mammal babies, the camel family and the big cats,
   but none on the horse family, whose four are cousins of one another.
   Checked (December 2026):
   - Wikipedia, Horse: horses are measured in hands at the withers; a foal
     can stand and run shortly after birth; all horses move naturally with
     four basic gaits, the walk, the trot, the canter and the gallop, which
     averages 40 to 48 km/h; horses can sleep standing up or lying down,
     thanks to the stay apparatus in their legs; the equine eye is one of
     the largest of any land mammal, and with their eyes on the sides of
     their heads horses can see more than 350 degrees round them; hooves
     are made of the same material as human fingernails and grow all the
     time, hence the saying no foot, no horse; horses talk to one another
     with nickers and whinnies, grooming and body language.
   - Wikipedia, Donkey: domesticated in Africa some 5,000 to 7,000 years
     ago, from the African wild ass; its call is the bray, often written
     hee-haw, which can last about twenty seconds and be heard more than
     three kilometres away; its large ears pick up faint, distant sounds
     and may help to keep it cool; well suited to dry desert land; many
     are a greyish-brown colour called dun; most have stripes on the back
     and shoulders that form a cross; a male is a jack, a female a jenny
     and a young one a foal; it carries loads, pulls carts and gives
     rides; almost 54 million in the world in 2024.
   - Wikipedia, Zebra: three living species, in eastern and southern
     Africa; stripe patterns are unique to each individual; the skin under
     the coat is black; foals are born brown and white, the brown darkening
     with age; a newborn learns its mother's striping pattern, smell and
     voice; a foal can run within an hour of birth; zebras have long,
     upright manes; the plains zebra's barking call sounds like a-ha, a-ha,
     a-ha; zebras have never been completely domesticated, though some have
     been trained at times.
   - Wikipedia, Mule: the offspring of a male donkey (a jack) and a female
     horse (a mare); the offspring of a male horse and a female donkey is a
     hinny, and mules are easier to get and more common; a mule has 63
     chromosomes, 32 from the horse and 31 from the donkey; more patient
     and hardier than horses, and sure-footed like donkeys; used as pack
     animals and for ploughing; it comes in many sizes, from miniature
     mules to big draught mules; its coat can be any colour a horse's or a
     donkey's can be.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.horsefamily = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(74,60,44,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9735;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ho', name: 'Horse', short: 'Horse', secret: 'Whinnies and gallops' },
    { id: 'dk', name: 'Donkey', short: 'Donkey', secret: 'Brays: hee-haw' },
    { id: 'zb', name: 'Zebra', short: 'Zebra', secret: 'Striped all over' },
    { id: 'mu', name: 'Mule', short: 'Mule', secret: 'Its father is a donkey' }
  ];
  var CARDS = [
    { id: 'gaits', k: 'ho', name: 'Four gaits', ask: 'It moves in four natural ways: the walk, the trot, the canter and the gallop.',
      says: 'Horse! Its gallop is fastest, about 40 to 48 kilometres an hour.' },
    { id: 'hooves', k: 'ho', name: 'Hooves like nails', ask: 'Its hooves are made of the same stuff as your fingernails, and they keep growing.',
      says: 'Horse! An old saying goes: no foot, no horse.' },
    { id: 'bigeyes', k: 'ho', name: 'Very big eyes', ask: 'Its eyes are among the biggest of any animal that lives on land.',
      says: 'Horse! With its eyes on the sides of its head, it sees more than 350 degrees round itself.' },
    { id: 'twentysec', k: 'dk', name: 'Twenty seconds', ask: 'Its loud call can last about 20 seconds and be heard more than 3 kilometres away.',
      says: 'Donkey! Its call is a bray, often written hee-haw.' },
    { id: 'crossback', k: 'dk', name: 'A cross on its back', ask: 'Most have dark stripes along the back and across the shoulders, making a cross.',
      says: 'Donkey! Many are a greyish-brown colour called dun.' },
    { id: 'tamedafrica', k: 'dk', name: 'Tamed in Africa', ask: 'People first tamed it in Africa, some 5,000 to 7,000 years ago.',
      says: 'Donkey! It comes from a wild animal called the African wild ass.' },
    { id: 'blackskin', k: 'zb', name: 'Black underneath', ask: 'Under its coat of stripes, its skin is black.',
      says: 'Zebra! Each one\u2019s stripes are different from every other one\u2019s.' },
    { id: 'brownfoal', k: 'zb', name: 'Brown at first', ask: 'Its foal is born brown and white, and the brown grows darker as the foal grows up.',
      says: 'Zebra! A foal can run within an hour of being born.' },
    { id: 'aha', k: 'zb', name: 'A barking call', ask: 'One kind calls out with a bark that sounds like a-ha, a-ha, a-ha.',
      says: 'Zebra! That is the plains zebra\u2019s call.' },
    { id: 'sixtythree', k: 'mu', name: 'Sixty-three', ask: 'Its cells have 63 chromosomes: 32 from its mother and 31 from its father.',
      says: 'Mule! Its mother is a horse and its father is a donkey.' },
    { id: 'swapped', k: 'mu', name: 'Parents swapped', ask: 'If its two parents were the other way round, the foal would be called a hinny.',
      says: 'Mule! Mules are much more common than hinnies.' },
    { id: 'patient', k: 'mu', name: 'Patient and hardy', ask: 'It is patient, hardy and sure-footed, and is often used to carry packs.',
      says: 'Mule! It gets its sure feet from its father, a donkey.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'gallopq', q: 'Which is the fastest way a horse can move?',
      opts: ['The gallop', 'The trot', 'The walk'], right: 0,
      why: 'The gallop is a horse\u2019s fastest gait, about 40 to 48 kilometres an hour.' },
    { id: 'hoofq', q: 'A horse\u2019s hooves are made of the same stuff as what?',
      opts: ['Your fingernails', 'A glass bottle', 'The rubber in a ball'], right: 0,
      why: 'A horse\u2019s hooves are made of keratin, the same stuff as your fingernails.' },
    { id: 'brayq', q: 'What is a donkey\u2019s loud call called?',
      opts: ['A bray', 'A whinny', 'A squeak'], right: 0,
      why: 'A donkey\u2019s call is a bray, often written hee-haw.' },
    { id: 'africaq', q: 'Where were donkeys first tamed, some 5,000 to 7,000 years ago?',
      opts: ['In Africa', 'In Australia', 'In South America'], right: 0,
      why: 'Donkeys were first tamed in Africa, from the African wild ass.' },
    { id: 'foalq', q: 'How does a zebra foal learn to know its mother?',
      opts: ['From her stripes, smell and voice', 'From the colour of her eyes', 'From the shape of her hooves'], right: 0,
      why: 'A zebra foal learns its mother\u2019s stripes, her smell and her voice.' },
    { id: 'skinq', q: 'What colour is a zebra\u2019s skin, under its stripes?',
      opts: ['Black', 'Pink', 'Green'], right: 0,
      why: 'Under its coat of stripes, a zebra\u2019s skin is black.' },
    { id: 'fatherq', q: 'A mule\u2019s mother is a horse. What is its father?',
      opts: ['A donkey', 'A reindeer', 'A zebra'], right: 0,
      why: 'A mule\u2019s father is a donkey and its mother is a horse.' },
    { id: 'hinnyq', q: 'What is the foal of a horse father and a donkey mother called?',
      opts: ['A hinny', 'A mule', 'A filly'], right: 0,
      why: 'With a horse father and a donkey mother, the foal is a hinny. The other way round, it is a mule.' }
  ];
  GG.HORSEFAMILY_FACTS = [
    'A horse\u2019s eyes are on the sides of its head, so it can see more than 350 degrees round itself.',
    'A horse can sleep standing up, as its legs can lock so that it dozes without falling over.',
    'Horses talk to one another with nickers and whinnies, by grooming each other and by how they hold their bodies.',
    'A horse foal can stand and run soon after it is born.',
    'A male donkey is called a jack, a female a jenny, and a young one a foal.',
    'A donkey\u2019s big ears catch faint sounds from far away, and may help to keep it cool.',
    'Donkeys are well suited to dry desert land.',
    'There were almost 54 million donkeys in the world in 2024.',
    'There are three kinds of zebra living today, all wild in eastern and southern Africa.',
    'Zebras have never been fully tamed, though people have trained some at times.',
    'Mules come in many sizes, from tiny miniature mules to big, strong draught mules.',
    'A mule\u2019s coat can be any colour that a horse\u2019s or a donkey\u2019s can be.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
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
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.001, rx), Math.max(0.001, ry), a || 0, 0, TAU); c.fill(); }
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }

  /* the four, and a zebra foal: their colours */
  var LOOK = {
    ho: { coat: '#9a5a2e', far: '#7a4422', mane: '#3e2414', muzzle: '#8a4e28', ear: 0.075, mane0: 'long', tail: 'long' },
    dk: { coat: '#968a7a', far: '#7a6e60', mane: '#4a4038', muzzle: '#eee8dc', ear: 0.17, mane0: 'short', tail: 'tuft', cross: true },
    zb: { coat: '#fbfaf6', far: '#e4e2dc', mane: '#1e1e22', muzzle: '#2a2a2e', ear: 0.1, mane0: 'stripy', tail: 'tuft', stripes: '#1e1e22' },
    mu: { coat: '#6a4a34', far: '#553a28', mane: '#2e2018', muzzle: '#c4ae94', ear: 0.15, mane0: 'short', tail: 'long' },
    fz: { coat: '#fbf4ea', far: '#e8ddcc', mane: '#7a5236', muzzle: '#6a4a34', ear: 0.11, mane0: 'stripy', tail: 'tuft', stripes: '#8a5e3c', foal: true }
  };
  /* one leg, hip or shoulder at (x,y), swung by a, its knee bent by b; long L; w wide */
  function leg(c, x, y, a, b, L, w, col, st, hoof) {
    var kx = x + Math.sin(a) * L * 0.5, ky = y + Math.cos(a) * L * 0.5;
    var fx = kx + Math.sin(a - b) * L * 0.5, fy = ky + Math.cos(a - b) * L * 0.5;
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(kx, ky); c.lineTo(fx, fy); c.stroke();
    if (st) { c.save(); c.setLineDash([w * 0.55, w * 0.55]); c.lineCap = 'butt'; c.strokeStyle = st; c.beginPath(); c.moveTo(x, y + w); c.lineTo(kx, ky); c.lineTo(fx, fy); c.stroke(); c.restore(); }
    c.fillStyle = hoof; c.beginPath(); c.ellipse(fx + w * 0.1, fy, w * 0.62, w * 0.42, 0, 0, TAU); c.fill();
  }
  /* an animal of the horse family, side on, facing right, its feet on y; s is how big it is.
     o: ph (0 to 1, round its stride; null stands still), amp (how far its legs swing), lift (0 to 1, head up to call),
     mouth (0 to 1, open), pack (true to carry one), swish (its tail) */
  function equid(c, k, x, y, s, o) {
    o = o || {};
    var L = LOOK[k], ph = o.ph, amp = o.amp == null ? 0.5 : o.amp, lift = o.lift || 0, foal = !!L.foal;
    var legL = foal ? 0.6 : 0.5, bob = ph == null ? 0 : Math.abs(Math.sin(ph * TAU)) * 0.02;
    c.save(); c.translate(x, y); c.scale(s, s); c.translate(0, -bob);
    var top = -legL - 0.02;
    function swing(off) { return ph == null ? 0 : amp * Math.sin((ph + off) * TAU); }
    function bend(off) { return ph == null ? 0 : Math.max(0, Math.sin((ph + off) * TAU + 1.2)) * 0.9; }
    var lw = foal ? 0.055 : 0.07, hoof = '#2a221c';
    /* far legs first */
    leg(c, -0.2, top, swing(0.5), bend(0.5), legL, lw, L.far, L.stripes, hoof);
    leg(c, 0.22, top, swing(0.0), -bend(0.0) * 0.6, legL, lw, L.far, L.stripes, hoof);
    /* the tail */
    var sw = o.swish || 0;
    c.lineCap = 'round';
    if (L.tail === 'long') {
      c.strokeStyle = L.mane; c.lineWidth = 0.06;
      c.beginPath(); c.moveTo(-0.33, top - 0.1); c.quadraticCurveTo(-0.46 - sw * 0.04, top + 0.02, -0.42 - sw * 0.08, top + 0.3); c.stroke();
      c.lineWidth = 0.035; c.beginPath(); c.moveTo(-0.34, top - 0.08); c.quadraticCurveTo(-0.5 - sw * 0.04, top + 0.06, -0.47 - sw * 0.08, top + 0.33); c.stroke();
    } else {
      c.strokeStyle = L.coat === '#fbfaf6' || foal ? L.far : L.coat; c.lineWidth = 0.025;
      c.beginPath(); c.moveTo(-0.33, top - 0.1); c.quadraticCurveTo(-0.42 - sw * 0.04, top, -0.4 - sw * 0.08, top + 0.18); c.stroke();
      c.fillStyle = L.mane; ell(c, -0.4 - sw * 0.08, top + 0.22, 0.03, 0.065, -0.2 - sw * 0.3);
    }
    /* the body */
    function bodyPath() { c.beginPath(); c.ellipse(0, top - 0.06, 0.36, foal ? 0.13 : 0.155, 0, 0, TAU); }
    c.fillStyle = L.coat; bodyPath(); c.fill();
    if (L.stripes) {
      c.save(); bodyPath(); c.clip(); c.strokeStyle = L.stripes; c.lineWidth = 0.04;
      for (var i = 0; i < 9; i++) { var sx = -0.34 + i * 0.085; c.beginPath(); c.moveTo(sx - 0.03, top - 0.24); c.quadraticCurveTo(sx + 0.02, top - 0.06, sx - 0.01, top + 0.06); c.stroke(); }
      c.restore();
    }
    if (k === 'dk') { c.save(); bodyPath(); c.clip(); c.fillStyle = L.muzzle; ell(c, 0.02, top + 0.07, 0.3, 0.06); c.restore(); }
    /* near legs */
    leg(c, -0.26, top, swing(0.0), bend(0.0), legL, lw, L.coat, L.stripes, hoof);
    leg(c, 0.16, top, swing(0.5), -bend(0.5) * 0.6, legL, lw, L.coat, L.stripes, hoof);
    /* the pack */
    if (o.pack) {
      c.fillStyle = '#c89a5a'; c.fillRect(-0.16, top - 0.26, 0.3, 0.14); c.fillStyle = '#a87a3a'; c.fillRect(-0.16, top - 0.26, 0.3, 0.03);
      c.fillStyle = '#8aa0c8'; c.fillRect(-0.12, top - 0.14, 0.22, 0.14);
      c.strokeStyle = '#6a4a2a'; c.lineWidth = 0.018; c.beginPath(); c.moveTo(-0.02, top - 0.26); c.lineTo(-0.02, top + 0.08); c.stroke();
    }
    /* neck and head, which lift to call */
    c.save(); c.translate(0.24, top - 0.12); c.rotate(-lift * 0.55); c.translate(-0.24, -(top - 0.12));
    var nk = [0.14, top - 0.16, 0.36, top - 0.02, 0.5, top - 0.36, 0.4, top - 0.42];
    function neckPath() { c.beginPath(); c.moveTo(nk[0], nk[1]); c.lineTo(nk[2], nk[3]); c.lineTo(nk[4], nk[5]); c.lineTo(nk[6], nk[7]); c.closePath(); }
    function headPath() { c.beginPath(); c.ellipse(0.53, top - 0.33, 0.16, 0.07, 0.85, 0, TAU); }
    /* the mane, behind the neck */
    if (L.mane0 === 'long') {
      c.fillStyle = L.mane; c.beginPath(); c.moveTo(0.4, top - 0.44); c.quadraticCurveTo(0.24, top - 0.34, 0.1, top - 0.14); c.lineTo(0.16, top - 0.12); c.quadraticCurveTo(0.3, top - 0.28, 0.46, top - 0.4); c.closePath(); c.fill();
    }
    c.fillStyle = L.coat; neckPath(); c.fill(); headPath(); c.fill();
    if (L.stripes) {
      c.save(); neckPath(); c.clip(); c.strokeStyle = L.stripes; c.lineWidth = 0.035;
      for (var j = 0; j < 6; j++) { var t2 = j / 5; c.beginPath(); c.moveTo(0.14 + t2 * 0.28, top - 0.18 - t2 * 0.26); c.lineTo(0.36 + t2 * 0.14, top - 0.02 - t2 * 0.32); c.stroke(); }
      c.restore();
      c.save(); headPath(); c.clip(); c.strokeStyle = L.stripes; c.lineWidth = 0.022;
      for (var h = 0; h < 4; h++) { c.beginPath(); c.moveTo(0.42 + h * 0.05, top - 0.46 + h * 0.06); c.lineTo(0.56 + h * 0.05, top - 0.42 + h * 0.06); c.stroke(); }
      c.restore();
    }
    /* the muzzle, the mouth, the eye and the ears */
    c.fillStyle = L.muzzle; ell(c, 0.62, top - 0.23, 0.065, 0.05, 0.85);
    if (o.mouth) { c.fillStyle = '#3a2020'; ell(c, 0.65, top - 0.2, 0.04 * o.mouth, 0.018 + 0.02 * o.mouth, 0.85); }
    c.fillStyle = '#1a1410'; ell(c, 0.5, top - 0.37, 0.022, 0.026);
    c.fillStyle = '#ffffff'; ell(c, 0.505, top - 0.375, 0.007, 0.007);
    var ea = L.ear;
    poly(c, [0.4, top - 0.42, 0.44, top - 0.43, 0.41 - ea * 0.25, top - 0.43 - ea], L.far);
    poly(c, [0.43, top - 0.43, 0.47, top - 0.42, 0.45 - ea * 0.15, top - 0.43 - ea], L.coat);
    if (k === 'dk' || k === 'mu') { c.fillStyle = L.mane; ell(c, 0.45 - ea * 0.15, top - 0.43 - ea + 0.012, 0.01, 0.018); }
    /* a short mane, standing up */
    if (L.mane0 !== 'long') {
      c.strokeStyle = L.mane; c.lineWidth = L.mane0 === 'stripy' ? 0.05 : 0.035; c.lineCap = 'butt';
      c.beginPath(); c.moveTo(0.41, top - 0.45); c.lineTo(0.16, top - 0.19); c.stroke();
      if (L.mane0 === 'stripy') { c.save(); c.setLineDash([0.02, 0.02]); c.strokeStyle = L.coat; c.lineWidth = 0.05; c.beginPath(); c.moveTo(0.405, top - 0.455); c.lineTo(0.155, top - 0.195); c.stroke(); c.restore(); }
    } else {
      c.fillStyle = L.mane; poly(c, [0.4, top - 0.44, 0.46, top - 0.42, 0.5, top - 0.38, 0.44, top - 0.4], L.mane);
    }
    c.restore();
    /* the donkey's cross: a dark stripe along its back and one across its shoulders */
    if (L.cross) {
      c.strokeStyle = '#4e4438'; c.lineWidth = 0.028; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-0.3, top - 0.17); c.quadraticCurveTo(0, top - 0.23, 0.2, top - 0.19); c.stroke();
      c.beginPath(); c.moveTo(0.17, top - 0.2); c.quadraticCurveTo(0.2, top - 0.08, 0.18, top + 0.02); c.stroke();
    }
    c.restore();
  }
  function field(c, x, y, w, h, gy) { backdrop(c, x, y, w, h, '#bfe0f4', '#eef4ec'); c.fillStyle = '#8ab86a'; c.fillRect(x, gy, w, y + h - gy); }
  function dry(c, x, y, w, h, gy) { backdrop(c, x, y, w, h, '#f6e0b0', '#f8ecd0'); c.fillStyle = '#d4b47a'; c.fillRect(x, gy, w, y + h - gy); }

  /* ---------- the pictures on the left, painted once ---------- */
  function sound(c, x, y, n, col) { nib(c, col || '#ffffff', 3); for (var i = 0; i < n; i++) { c.beginPath(); c.arc(x, y, 12 + i * 10, -0.7, 0.7); c.stroke(); } }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'gaits') {
      field(c, 18, 54, 184, 248, 236);
      equid(c, 'ho', 100, 246, 130, { ph: 0.3, amp: 0.6 });
      words(c, 'walk  trot', 110, 80, 16, INK); words(c, 'canter  gallop', 110, 102, 16, INK);
      tag(c, 'four ways to move', 110, 282);
    } else if (id === 'hooves') {
      field(c, 18, 54, 184, 248, 236);
      equid(c, 'ho', 74, 240, 110, {});
      c.fillStyle = '#ffffff'; circ(c, 160, 110, 34);
      c.fillStyle = '#3a2e24'; ell(c, 160, 116, 20, 16); c.fillStyle = '#5a4a3a'; ell(c, 160, 112, 16, 11);
      c.fillStyle = '#9a5a2e'; c.fillRect(146, 80, 28, 28);
      nib(c, '#ffffff', 2); sline(c, 140, 136, 96, 226);
      tag(c, 'hooves like nails', 110, 282);
    } else if (id === 'bigeyes') {
      field(c, 18, 54, 184, 248, 260);
      equid(c, 'ho', -4, 376, 268, {});
      tag(c, 'very big eyes', 110, 282);
    } else if (id === 'twentysec') {
      dry(c, 18, 54, 184, 248, 236);
      equid(c, 'dk', 84, 244, 120, { lift: 1, mouth: 1 });
      sound(c, 164, 124, 3, '#7a6a5a');
      box(c, '20 seconds', 110, 76, 116);
      tag(c, 'heard 3 km away', 110, 282);
    } else if (id === 'crossback') {
      dry(c, 18, 54, 184, 248, 236);
      equid(c, 'dk', 104, 246, 150, {});
      tag(c, 'a cross on its back', 110, 282);
    } else if (id === 'tamedafrica') {
      dry(c, 18, 54, 184, 248, 236);
      c.fillStyle = '#ffd86a'; circ(c, 170, 86, 16);
      equid(c, 'dk', 96, 246, 120, { pack: true });
      box(c, '5,000 years', 78, 86, 110);
      tag(c, 'tamed in Africa', 110, 282);
    } else if (id === 'blackskin') {
      field(c, 18, 54, 184, 248, 236);
      equid(c, 'zb', 94, 246, 140, {});
      c.fillStyle = '#ffffff'; circ(c, 158, 96, 28); c.fillStyle = '#1e1e22'; circ(c, 158, 96, 23);
      nib(c, '#f4f2ee', 1.4); for (var h = 0; h < 9; h++) sline(c, 140 + h * 4, 76 + (h % 3) * 2, 143 + h * 4, 88 + (h % 3) * 2);
      nib(c, '#ffffff', 2); sline(c, 140, 118, 104, 168);
      tag(c, 'black underneath', 110, 282);
    } else if (id === 'brownfoal') {
      field(c, 18, 54, 184, 248, 236);
      equid(c, 'zb', 76, 236, 120, {});
      equid(c, 'fz', 150, 252, 70, {});
      tag(c, 'brown at first', 110, 282);
    } else if (id === 'aha') {
      field(c, 18, 54, 184, 248, 236);
      equid(c, 'zb', 82, 246, 124, { lift: 0.8, mouth: 0.8 });
      c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(150, 90, 44, 22, 0, 0, TAU); c.fill(); poly(c, [140, 108, 152, 108, 136, 124], '#ffffff');
      words(c, 'a-ha, a-ha', 150, 90, 16, INK);
      tag(c, 'a barking call', 110, 282);
    } else if (id === 'sixtythree') {
      field(c, 18, 54, 184, 248, 236);
      equid(c, 'mu', 96, 246, 130, {});
      box(c, '63', 160, 84, 56);
      tag(c, 'sixty-three', 110, 282);
    } else if (id === 'swapped') {
      field(c, 18, 54, 184, 248, 236);
      equid(c, 'mu', 104, 246, 128, {});
      c.fillStyle = '#ffffff'; c.fillRect(40, 70, 140, 46);
      nib(c, '#4a6aa8', 3); c.beginPath(); c.moveTo(66, 84); c.lineTo(154, 84); c.stroke(); poly(c, [154, 78, 164, 84, 154, 90], '#4a6aa8');
      nib(c, '#c84a6a', 3); c.beginPath(); c.moveTo(154, 102); c.lineTo(66, 102); c.stroke(); poly(c, [66, 96, 56, 102, 66, 108], '#c84a6a');
      tag(c, 'parents swapped', 110, 282);
    } else if (id === 'patient') {
      backdrop(c, 18, 54, 184, 248, '#c8e0f4', '#eef2f4');
      poly(c, [18, 150, 80, 76, 150, 160, 202, 110, 202, 302, 18, 302], '#a8a8b8');
      poly(c, [60, 100, 80, 76, 100, 100], '#ffffff');
      c.fillStyle = '#b89a72'; c.beginPath(); c.moveTo(18, 262); c.lineTo(202, 222); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.save(); c.translate(104, 246); c.rotate(-0.21); equid(c, 'mu', 0, 0, 120, { pack: true, ph: 0.15, amp: 0.25 }); c.restore();
      tag(c, 'patient and hardy', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#4a3c2c';
  var IX = { ho: 238, dk: 284, zb: 330, mu: 376 }, IY = 86;
  var WX = { ho: 222, dk: 310, zb: 222, mu: 310 }, WY = { ho: 140, dk: 140, zb: 206, mu: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far along it is: 0, up to 1, held, then back to 0 */
  function swell(t) { var s = beat(t); return s < 0.3 ? ease(s / 0.3) : s < 0.7 ? 1 : ease(clamp((1 - s) / 0.3, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var mx = x + WW / 2, b = lit ? beat(t) : 0;
    if (k === 'dk' || k === 'mu') dry(c, x, y, WW, WH, y + 50); else field(c, x, y, WW, WH, y + 50);
    if (k === 'ho') {
      /* galloping: its legs go round four times, the grass marks rush past */
      nib(c, '#6a9a4a', 2); for (var i = 0; i < 4; i++) { var gx = x + ((i * 24 - b * 96) % 96 + 96) % 96; sline(c, gx, y + 56, gx + 8, y + 56); }
      equid(c, 'ho', mx - 6, y + 54, 50, lit ? { ph: (b * 4) % 1, amp: 0.65 } : {});
    } else if (k === 'dk') {
      var p = lit ? swell(t) : 0;
      equid(c, 'dk', mx - 8, y + 54, 48, { lift: p, mouth: p > 0.5 ? (Math.sin(b * TAU * 6) * 0.5 + 0.5) : 0 });
      if (p > 0.5) { c.save(); c.globalAlpha *= (p - 0.5) * 2; sound(c, mx + 22, y + 22, 2, '#7a6a5a'); c.restore(); }
    } else if (k === 'zb') {
      /* a zebra and its foal run side by side, the grass rushing past */
      nib(c, '#6a9a4a', 2); for (var j = 0; j < 4; j++) { var hx = x + ((j * 24 - b * 72) % 96 + 96) % 96; sline(c, hx, y + 57, hx + 8, y + 57); }
      equid(c, 'zb', mx - 2, y + 53, 44, lit ? { ph: (b * 3) % 1, amp: 0.6 } : {});
      equid(c, 'fz', mx - 24, y + 57, 26, lit ? { ph: (b * 4 + 0.3) % 1, amp: 0.6 } : {});
    } else {
      /* it walks across, and fades in and out at the ends */
      var ux = lit ? x + 18 + b * 42 : mx - 4;
      c.save(); if (lit) c.globalAlpha *= clamp(Math.min(b / 0.12, (1 - b) / 0.12), 0, 1);
      equid(c, 'mu', ux, y + 54, 46, lit ? { pack: true, ph: (b * 3) % 1, amp: 0.3 } : { pack: true });
      c.restore();
    }
    c.restore();
  }
  var SAY = { ho: 'galloping along', dk: 'braying: hee-haw', zb: 'running with its foal', mu: 'carrying a pack' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-horsefamily', BG, 0.6, function (e2) {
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

  /* the key at the side: a little drawing of each, its head */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.fillStyle = k === 'dk' || k === 'mu' ? '#f6e0b0' : '#dcecd4'; c.fillRect(x - 15, y - 15, 30, 30);
    equid(c, k, x - 23, y + 41, 46, {});
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which animal is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.HorseFamily = GG.dr.kit('horsefamily', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.swell = swell;
  GG.pickTable(SET, {
    key: 'horsefamily', pre: 'va', per: PER_DAY, order: order, qs: QS, facts: GG.HORSEFAMILY_FACTS, next: 'nextCard',
    intro: 'Horses, donkeys, zebras and mules all belong to the horse family. A mule has a donkey for a father and a horse for a mother.',
    q: 'Which animal is it?',
    run: 'Off to find out\u2026', more: 'And a question about the horse family:',
    at: 'the horse family board'
  });
  GG.tableBase(SET, { label: ['HORSES', 'horse family board'], prompt: ['Tap to look at the horse family', 'Tap to look at today\u2019s horse family cards'], spot: [323, 300, -1180, 14, true, 2], key: 'horsefamily', pre: 'va', hint: 'Near here there is a horse family board. Is each card about a horse, a donkey, a zebra or a mule?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a zebra's head. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#4a3c2c'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#dcecd4'; c.fillRect(-15, -47, 30, 28);
      c.save(); c.beginPath(); c.rect(-15, -47, 30, 28); c.clip(); equid(c, 'zb', -20, 4, 40, {}); c.restore();
    }], draw: ['va-stage', GG.dr.scene(SET, 'screen-horsefamily', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
