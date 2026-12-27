/* Guin's Garden - v1.316: Electric eel, shark, platypus or bumblebee?

   An electric senses board: on the left of the card, a picture about one
   of four animals that make or feel electricity, like a shock of 860
   volts, a bill striped with 40,000 sensors or hairs that bend in the
   electric field round a flower; on the right, four windows, one for
   each, where the card's animal lights up in gold with its electric
   field. Each day three cards come up, one at a time, out of twelve, and
   she says which animal the card is about: an electric eel, a shark, a
   platypus or a bumblebee. The fish board has one card about a shark
   feeling electricity, but no table is about the animals that do.
   Every fact was checked (December 2026):
   - Smithsonian Magazine, "Smithsonian researchers triple number of
     electric eel species, including one with record-setting shock
     ability" (2019): three species now, not one; Electrophorus voltai
     gives 860 volts, the strongest known bioelectric generator, more
     than 200 volts above the record before; electric eels are
     eel-shaped knifefish, not true eels, and live in fresh water in
     South America; about eight feet long; they come up to breathe air
     about every ten minutes; three electric organs make up 80 percent
     of the body.
   - National Institutes of Health news release, on a shark's electrical
     sixth sense: the ampullae of Lorenzini; electricity
     enters through pores around the mouth and on the snout and travels
     through gel-filled canals to clusters of electroreceptor cells;
     they detect very small changes in the electric fields around the
     animal; studied in sharks and their cousins the skates.
   - American Museum of Natural History, on the platypus's electric sixth
     sense: about 40,000 electroreceptor skin cells in
     stripes on the top and underside of its bill; it closes its eyes,
     nose and ears when it dives; it moves its head from side to side;
     echidnas have electroreception too, with far fewer receptors.
   - University of Bristol, news (2013): bees pick up a positive charge
     as they fly; plants are usually charged negatively and give off
     weak electric fields; bumblebees can find and tell apart the
     electric signals of flowers; when a bee lands, the flower's
     potential changes and stays so for several minutes; bees learnt the
     difference between two colours faster with electric signals too.
     (2016) "Dancing hairs alert bees to floral electric fields": the
     bee's hairs move in a flower's electric field, and only the hairs
     alerted its nervous system.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.elecsense = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(14,22,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7335;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'eel', name: 'Electric eel', short: 'Eel', secret: 'Makes its own shocks' },
    { id: 'shark', name: 'Shark', short: 'Shark', secret: 'Pores on its snout' },
    { id: 'platypus', name: 'Platypus', short: 'Platypus', secret: 'Sensors in its bill' },
    { id: 'bee', name: 'Bumblebee', short: 'Bumblebee', secret: 'Feels flowers\u2019 fields' }
  ];
  var CARDS = [
    { id: 'volts', k: 'eel', name: '860 volts', ask: 'One kind can give a shock of 860 volts, the strongest known from any animal.',
      says: 'Electric eel! One kind of electric eel can give a shock of 860 volts.' },
    { id: 'knife', k: 'eel', name: 'A knifefish really', ask: 'Despite its name, it is really a kind of knifefish, living in fresh water in South America.',
      says: 'Electric eel! Electric eels are really knifefish.' },
    { id: 'organs', k: 'eel', name: 'Four fifths electric', ask: 'Three organs that make electricity fill 80 percent of its long body.',
      says: 'Electric eel! Its electric organs fill 80 percent of its body.' },
    { id: 'canals', k: 'shark', name: 'Jelly in canals', ask: 'Tiny openings around its mouth lead to canals full of jelly that sense electricity.',
      says: 'Shark! Jelly-filled canals in a shark\u2019s snout sense electricity.' },
    { id: 'faint', k: 'shark', name: 'The faintest fields', ask: 'It can feel very small changes in the electric fields in the water around it.',
      says: 'Shark! A shark can feel very small changes in electric fields.' },
    { id: 'skates', k: 'shark', name: 'Like the skates', ask: 'Its flat cousins, the skates, have the very same electric sense in their snouts.',
      says: 'Shark! Sharks and skates share the same electric sense.' },
    { id: 'stripes', k: 'platypus', name: '40,000 in stripes', ask: 'About 40,000 electric sensors lie in stripes on the top and underside of its bill.',
      says: 'Platypus! A platypus has about 40,000 electric sensors in its bill.' },
    { id: 'shut', k: 'platypus', name: 'Eyes shut underwater', ask: 'When it dives, it shuts its eyes, nose and ears, and feels its way by electricity.',
      says: 'Platypus! A diving platypus shuts its eyes, nose and ears.' },
    { id: 'side', k: 'platypus', name: 'Side to side', ask: 'This furry swimmer from Australia swings its head from side to side as it feels for electric fields.',
      says: 'Platypus! A platypus swings its bill from side to side.' },
    { id: 'hairs', k: 'bee', name: 'Hairs that bend', ask: 'Its fuzzy hairs bend in the electric field around a flower, and that tells its nerves.',
      says: 'Bumblebee! A bumblebee\u2019s hairs bend in a flower\u2019s electric field.' },
    { id: 'charge', k: 'bee', name: 'Charged by flying', ask: 'It picks up a positive charge as it flies, while flowers are usually charged negatively.',
      says: 'Bumblebee! Bumblebees pick up a positive charge as they fly.' },
    { id: 'visited', k: 'bee', name: 'Changed for minutes', ask: 'When it lands on a flower, the flower\u2019s electric field changes, and stays changed for several minutes.',
      says: 'Bumblebee! A flower\u2019s field changes for minutes after a bumblebee lands.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'volts', q: 'How strong a shock can the strongest kind of electric eel give?',
      opts: ['860 volts', '9 volts', '1 volt'], right: 0,
      why: 'One kind of electric eel can give a shock of 860 volts, the strongest known from any animal.' },
    { id: 'knife', q: 'What kind of fish is an electric eel really?',
      opts: ['A knifefish', 'A true eel', 'A kind of catfish'], right: 0,
      why: 'Electric eels are eel-shaped knifefish, not true eels.' },
    { id: 'air', q: 'How often must an electric eel come up to breathe air?',
      opts: ['About every ten minutes', 'Only once every single week', 'Never'], right: 0,
      why: 'An electric eel comes up to breathe air about every ten minutes.' },
    { id: 'pores', q: 'Where are the openings a shark senses electricity with?',
      opts: ['Around its mouth and snout', 'On its tail', 'Under its fins'], right: 0,
      why: 'Tiny pores around a shark\u2019s mouth and on its snout lead to jelly-filled canals that sense electricity.' },
    { id: 'bill', q: 'Where are a platypus\u2019s electric sensors?',
      opts: ['In its bill', 'In its tail', 'In its feet'], right: 0,
      why: 'About 40,000 electric sensors lie in stripes on a platypus\u2019s bill.' },
    { id: 'shut', q: 'What does a platypus shut when it dives?',
      opts: ['Its eyes, nose and ears', 'Only its mouth', 'Nothing at all'], right: 0,
      why: 'A diving platypus shuts its eyes, nose and ears, and feels its way by electricity.' },
    { id: 'charge', q: 'What charge does a bumblebee pick up as it flies?',
      opts: ['Positive', 'Negative', 'None'], right: 0,
      why: 'Bees pick up a positive charge as they fly, and plants are usually charged negatively.' },
    { id: 'learn', q: 'What helped bumblebees learn the difference between two colours faster?',
      opts: ['Electric signals', 'The smell of rain', 'Bright moonlight'], right: 0,
      why: 'Bumblebees learnt the difference between two colours faster when the flowers gave electric signals too.' }
  ];
  GG.ELECSENSE_FACTS = [
    'There are three kinds of electric eel. One of them gives a shock of 860 volts, the strongest known from any animal.',
    'Electric eels are not true eels: they are eel-shaped knifefish from the fresh water of South America, about eight feet long.',
    'Three organs that make electricity fill 80 percent of an electric eel\u2019s body, and it comes up to breathe air about every ten minutes.',
    'Sharks feel electricity through tiny pores around the mouth and on the snout, which lead to jelly-filled canals called the ampullae of Lorenzini.',
    'A shark can feel very small changes in the electric fields around it, and its cousins the skates have the same sense.',
    'A platypus has about 40,000 electric sensors in stripes on its bill. Echidnas have them too, but far fewer.',
    'When a platypus dives, it shuts its eyes, nose and ears, and swings its head from side to side, feeling for electric fields.',
    'Bees pick up a positive charge as they fly, and plants are usually charged negatively, giving off weak electric fields.',
    'A bumblebee\u2019s fuzzy hairs bend in a flower\u2019s electric field, and that is how the bee feels it.',
    'When a bee lands on a flower, the flower\u2019s electric field changes for several minutes. Bumblebees learnt colours faster when flowers gave electric signals too.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SPARK = '#fff07a';
  var RIVER = '#1e4a5a', SEA = '#1e5a8a', SKY = '#9ad4f4', SAND = '#e8cf98';
  var EEL = '#5a5a3a', SHARK = '#7a8a9a', PLAT = '#8a5a34', BEE = '#f0c030';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function hash(i, k) { var h = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return h - Math.floor(h); }
  /* an electric eel, from x (head) to x + L, waving a little */
  function eel(c, x, y, L, w, col, ph) {
    var n = 24, i, t, px, py, top = [], bot = [], p = ph || 0;
    for (i = 0; i <= n; i++) {
      t = i / n; px = x + t * L; py = y + Math.sin(t * 7 + p) * L * 0.035 * t;
      var r = w * (t < 0.12 ? 0.6 + t * 3.3 : 1 - (t - 0.12) * 0.95);
      top.push(px, py - r); bot.unshift(px, py + r);
    }
    c.fillStyle = col; poly(c, top.concat(bot));
    /* the long fin underneath, a knifefish's */
    c.fillStyle = 'rgba(240,160,80,0.7)';
    c.beginPath(); c.moveTo(x + L * 0.2, y + w * 0.9);
    for (i = 5; i <= n; i++) { t = i / n; c.lineTo(x + t * L, y + Math.sin(t * 7 + p) * L * 0.035 * t + w * (1 - (t - 0.12) * 0.95) + 3); }
    c.lineTo(x + L, y); c.closePath(); c.fill();
    c.fillStyle = '#1a1a1a'; circ(c, x + w * 0.7, y - w * 0.2, Math.max(1, w * 0.18));
  }
  /* a zigzag spark from (x0, y0) to (x1, y1) */
  function zap(c, x0, y0, x1, y1, n, wd, col, seed) {
    nib(c, col || SPARK, wd || 2); c.beginPath(); c.moveTo(x0, y0);
    for (var i = 1; i < n; i++) { var t = i / n, o = (i % 2 ? 1 : -1) * (4 + hash(i, seed || 1) * 4); c.lineTo(x0 + (x1 - x0) * t - (y1 - y0) * o / 60, y0 + (y1 - y0) * t + (x1 - x0) * o / 60); }
    c.lineTo(x1, y1); c.stroke();
  }
  /* a shark from the side, facing left */
  function shark(c, x, y, s, col) {
    c.fillStyle = col || SHARK;
    c.beginPath(); c.moveTo(x - 40 * s, y); c.quadraticCurveTo(x - 30 * s, y - 12 * s, x, y - 11 * s); c.quadraticCurveTo(x + 26 * s, y - 9 * s, x + 40 * s, y - 2 * s);
    c.lineTo(x + 54 * s, y - 14 * s); c.lineTo(x + 50 * s, y + 1 * s); c.lineTo(x + 56 * s, y + 12 * s); c.lineTo(x + 40 * s, y + 3 * s);
    c.quadraticCurveTo(x + 10 * s, y + 12 * s, x - 22 * s, y + 8 * s); c.quadraticCurveTo(x - 36 * s, y + 6 * s, x - 40 * s, y); c.fill();
    poly(c, [x - 4 * s, y - 10 * s, x + 6 * s, y - 26 * s, x + 12 * s, y - 9 * s]);
    poly(c, [x - 10 * s, y + 7 * s, x - 2 * s, y + 18 * s, x + 4 * s, y + 8 * s]);
    c.fillStyle = '#e8eef4'; c.beginPath(); c.moveTo(x - 38 * s, y + 2 * s); c.quadraticCurveTo(x - 10 * s, y + 10 * s, x + 30 * s, y + 4 * s); c.quadraticCurveTo(x - 6 * s, y + 6 * s, x - 38 * s, y + 2 * s); c.fill();
    c.fillStyle = '#1a1a1a'; circ(c, x - 28 * s, y - 4 * s, Math.max(1, 1.6 * s));
    nib(c, 'rgba(0,0,0,0.3)', Math.max(0.8, s)); for (var i = 0; i < 3; i++) sline(c, x - 18 * s + i * 3 * s, y - 3 * s, x - 19 * s + i * 3 * s, y + 4 * s);
  }
  /* the pores on a shark's snout, as dots */
  function pores(c, x, y, s, col) { c.fillStyle = col || '#1a2a3a'; for (var i = 0; i < 12; i++) circ(c, x - 38 * s + (i % 4) * 4 * s + hash(i, 3) * 2 * s, y - 6 * s + Math.floor(i / 4) * 3.5 * s, Math.max(0.6, 0.9 * s)); }
  /* a platypus from the side, facing left, eyes shut or open */
  function platypus(c, x, y, s, shut, ang) {
    c.save(); c.translate(x, y); c.rotate(ang || 0);
    c.fillStyle = PLAT; ell(c, 0, 0, 26 * s, 11 * s);
    c.fillStyle = '#6a4024'; poly(c, [22 * s, -6 * s, 44 * s, -8 * s, 46 * s, 4 * s, 22 * s, 6 * s]);
    c.fillStyle = '#3a3a3a'; ell(c, -32 * s, 0, 12 * s, 5.5 * s);
    c.fillStyle = PLAT; ell(c, -22 * s, -1 * s, 9 * s, 8 * s);
    c.fillStyle = '#5a3a20'; ell(c, -12 * s, 10 * s, 6 * s, 3 * s); ell(c, 12 * s, 10 * s, 6 * s, 3 * s);
    if (shut) { nib(c, '#1a1a1a', Math.max(0.8, 1.2 * s)); c.beginPath(); c.arc(-22 * s, -4 * s, 2.4 * s, 0.2, Math.PI - 0.2); c.stroke(); }
    else { c.fillStyle = '#1a1a1a'; circ(c, -22 * s, -4 * s, 1.6 * s); }
    c.restore();
  }
  /* a bumblebee, from above-ish */
  function bee(c, x, y, s) {
    c.fillStyle = 'rgba(230,240,255,0.75)'; ell(c, x - 4 * s, y - 9 * s, 7 * s, 4.5 * s); ell(c, x + 5 * s, y - 9 * s, 7 * s, 4.5 * s);
    c.fillStyle = BEE; ell(c, x, y, 12 * s, 8 * s);
    c.fillStyle = '#2a2018'; c.fillRect(x - 6 * s, y - 7.5 * s, 3.5 * s, 15 * s); c.fillRect(x + 1.5 * s, y - 7.5 * s, 3.5 * s, 15 * s);
    c.fillStyle = '#2a2018'; circ(c, x - 12 * s, y, 5 * s);
    c.fillStyle = '#ffffff'; ell(c, x + 10 * s, y, 2.5 * s, 4 * s);
    nib(c, '#2a2018', Math.max(0.8, s)); sline(c, x - 15 * s, y - 3 * s, x - 19 * s, y - 8 * s); sline(c, x - 14 * s, y - 4 * s, x - 16 * s, y - 10 * s);
  }
  /* a flower on a stem */
  function flower(c, x, y, s, col) {
    nib(c, '#3a8a3a', 3 * s); sline(c, x, y, x, y + 60 * s);
    c.fillStyle = col || '#c860d0'; for (var k = 0; k < 6; k++) { var a = k * TAU / 6; ell(c, x + Math.cos(a) * 9 * s, y + Math.sin(a) * 9 * s, 7 * s, 7 * s); }
    c.fillStyle = '#ffd84a'; circ(c, x, y, 6 * s);
  }
  /* dashed arcs of an electric field round a point */
  function field(c, x, y, r0, n, col, wd) {
    nib(c, col || 'rgba(255,240,120,0.75)', wd || 1.5);
    if (c.setLineDash) c.setLineDash([4, 4]);
    for (var i = 0; i < n; i++) { c.beginPath(); c.arc(x, y, r0 + i * 9, 0, TAU); c.stroke(); }
    if (c.setLineDash) c.setLineDash([]);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { volts: RIVER, knife: RIVER, organs: RIVER, canals: SEA, faint: SEA, skates: SEA, stripes: '#4a7a8a', shut: '#2a6a7a', side: '#2a6a7a', hairs: SKY, charge: SKY, visited: SKY };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (id === 'volts') {
      /* an eel in a dark river, giving a huge spark */
      c.fillStyle = '#2a3a2a'; c.fillRect(18, 272, 184, 30);
      eel(c, 30, 210, 160, 10, EEL, 0);
      for (i = 0; i < 6; i++) zap(c, 60 + i * 22, 196, 50 + i * 26, 120 - (i % 2) * 20, 6, 2.5, SPARK, i + 1);
      c.fillStyle = SPARK; c.fillText('860 volts', 110, 88);
    } else if (id === 'knife') {
      /* the fish, and a knife above it with the same long shape */
      c.fillStyle = '#c8ccd4'; poly(c, [40, 120, 150, 112, 176, 120, 150, 128]);
      c.fillStyle = '#6a4a2a'; c.fillRect(150, 114, 40, 12);
      eel(c, 34, 210, 160, 11, EEL, 0.6);
      c.fillStyle = '#3a6a3a'; for (i = 0; i < 6; i++) poly(c, [24 + i * 32, 302, 32 + i * 32, 262 - (i % 2) * 14, 40 + i * 32, 302]);
    } else if (id === 'organs') {
      /* the eel, with the part that makes electricity glowing: four fifths of it */
      eel(c, 26, 180, 170, 14, EEL, 0);
      c.save(); c.beginPath(); c.rect(26 + 170 * 0.2, 150, 170 * 0.8, 60); c.clip();
      c.globalAlpha = 0.55; eel(c, 26, 180, 170, 14, SPARK, 0); c.globalAlpha = 1; c.restore();
      nib(c, GOLD, 3); sline(c, 26 + 34, 232, 196, 232); sline(c, 60, 226, 60, 238); sline(c, 196, 226, 196, 238);
      c.fillStyle = GOLD; c.fillText('80%', 128, 252);
    } else if (id === 'canals') {
      /* close up of a shark's head, its snout dotted with openings; one is drawn
         cut open, a canal of jelly leading in to a sensing cell (gold) */
      shark(c, 178, 186, 3.4, SHARK);
      c.fillStyle = '#1a2a3a'; for (i = 0; i < 26; i++) circ(c, 46 + hash(i, 5) * 70, 160 + hash(i, 6) * 36, 2.2);
      c.fillStyle = '#d8f0c8'; c.beginPath(); c.moveTo(62, 176); c.quadraticCurveTo(84, 192, 120, 190); c.lineTo(120, 198); c.quadraticCurveTo(80, 200, 58, 180); c.closePath(); c.fill();
      c.fillStyle = '#1a2a3a'; circ(c, 60, 178, 3.4);
      c.fillStyle = GOLD; circ(c, 122, 194, 6);
    } else if (id === 'faint') {
      /* a shark gliding over the sand, feeling faint rings rising from something hidden in it */
      c.fillStyle = SAND; c.fillRect(18, 262, 184, 40);
      field(c, 130, 278, 10, 4, 'rgba(255,240,120,0.8)', 1.5);
      c.fillStyle = SAND; c.fillRect(18, 280, 184, 22);
      shark(c, 92, 170, 1.4, SHARK);
    } else if (id === 'skates') {
      /* a shark above and a skate below, both with dotted snouts */
      shark(c, 112, 116, 1.25, SHARK); pores(c, 112, 116, 1.25);
      c.fillStyle = '#9a8060'; c.beginPath(); c.moveTo(110, 196); c.lineTo(178, 236); c.lineTo(110, 266); c.lineTo(42, 236); c.closePath(); c.fill();
      nib(c, '#9a8060', 3); sline(c, 110, 262, 110, 300);
      c.fillStyle = '#1a2a3a'; for (i = 0; i < 9; i++) circ(c, 100 + (i % 3) * 8 + hash(i, 8) * 2, 204 + Math.floor(i / 3) * 6, 1.6);
      c.fillStyle = '#1a1a1a'; circ(c, 100, 228, 2); circ(c, 120, 228, 2);
    } else if (id === 'stripes') {
      /* close up of the bill, striped with sensors */
      c.fillStyle = PLAT; ell(c, 178, 178, 60, 54);
      c.fillStyle = '#3a3a3a'; ell(c, 90, 180, 82, 34);
      c.fillStyle = '#5a5a5a'; for (var r = 0; r < 5; r++) for (i = 0; i < 16; i++) circ(c, 30 + i * 9 + (r % 2) * 4, 160 + r * 10, 1.6);
      c.fillStyle = '#1a1a1a'; circ(c, 168, 160, 4);
    } else if (id === 'shut') {
      /* a platypus diving, its eyes shut, bubbles rising */
      c.fillStyle = '#5a7a5a'; c.fillRect(18, 274, 184, 28);
      platypus(c, 116, 180, 2, true, 0.18);
      c.fillStyle = 'rgba(255,255,255,0.6)'; for (i = 0; i < 6; i++) circ(c, 150 + hash(i, 9) * 30, 70 + i * 14, 2 + hash(i, 10) * 2);
    } else if (id === 'side') {
      /* a platypus head swinging, with arrows to either side */
      c.fillStyle = '#5a7a5a'; c.fillRect(18, 274, 184, 28);
      c.globalAlpha = 0.35; platypus(c, 116, 170, 1.7, true, -0.35); platypus(c, 116, 170, 1.7, true, 0.35); c.globalAlpha = 1;
      platypus(c, 116, 170, 1.7, true, 0);
      nib(c, GOLD, 3); c.beginPath(); c.arc(116, 170, 74, Math.PI * 0.82, Math.PI * 1.18); c.stroke();
      c.fillStyle = GOLD; poly(c, [44, 132, 40, 146, 52, 142]); poly(c, [44, 208, 40, 194, 52, 198]);
    } else if (id === 'hairs') {
      /* close up: a bumblebee's fuzzy body, its hairs bending towards a flower's field */
      flower(c, 156, 214, 1.6, '#c860d0');
      field(c, 156, 214, 22, 3, 'rgba(255,230,90,0.9)', 1.5);
      c.fillStyle = BEE; ell(c, 46, 110, 72, 46);
      c.fillStyle = '#2a2018'; c.save(); c.beginPath(); c.ellipse(46, 110, 72, 46, 0, 0, TAU); c.clip(); c.fillRect(0, 64, 30, 100); c.fillRect(52, 64, 26, 100); c.restore();
      c.fillStyle = 'rgba(230,240,255,0.7)'; ell(c, 60, 62, 34, 16);
      nib(c, '#8a6010', 2);
      for (i = 0; i < 18; i++) { var a = 0.15 + i * 0.085, bx = 46 + Math.cos(a) * 72, by = 110 + Math.sin(a) * 46; c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo(bx + 6, by + 4, bx + 12, by + 12); c.stroke(); }
    } else if (id === 'charge') {
      /* a bee flying, covered in plus signs, and a flower with minus signs */
      flower(c, 150, 210, 1.5, '#ff8aa8');
      bee(c, 76, 110, 2);
      c.font = '800 18px Nunito, sans-serif';
      c.fillStyle = '#c8382a'; c.fillText('+', 46, 80); c.fillText('+', 110, 78); c.fillText('+', 40, 140); c.fillText('+', 112, 142);
      c.fillStyle = '#2a4ac8'; c.fillText('\u2212', 120, 196); c.fillText('\u2212', 180, 196); c.fillText('\u2212', 120, 230); c.fillText('\u2212', 180, 230);
    } else if (id === 'visited') {
      /* a flower with its field changed, a bee flying off, and a clock */
      flower(c, 110, 190, 1.6, '#6a8af0');
      field(c, 110, 190, 24, 3, 'rgba(255,140,60,0.9)', 2);
      bee(c, 168, 96, 1.4);
      nib(c, 'rgba(60,60,60,0.5)', 1.5); if (c.setLineDash) c.setLineDash([3, 4]); c.beginPath(); c.moveTo(118, 168); c.quadraticCurveTo(140, 120, 156, 104); c.stroke(); if (c.setLineDash) c.setLineDash([]);
      c.fillStyle = '#ffffff'; circ(c, 46, 84, 20); nib(c, '#3a3a3a', 2); c.beginPath(); c.arc(46, 84, 20, 0, TAU); c.stroke();
      sline(c, 46, 84, 46, 70); sline(c, 46, 84, 56, 88);
      c.fillStyle = 'rgba(255,140,60,0.35)'; c.beginPath(); c.moveTo(46, 84); c.arc(46, 84, 18, -Math.PI / 2, -Math.PI / 2 + 1.2); c.closePath(); c.fill();
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows ---------- */
  var BG = '#0e1a2a';
  var IX = { eel: 238, shark: 284, platypus: 330, bee: 376 }, IY = 86;
  var WX = { eel: 222, shark: 310, platypus: 222, bee: 310 }, WY = { eel: 140, shark: 140, platypus: 206, bee: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t) {
    var f = t == null ? 0 : t, on = t != null;
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    if (k === 'eel') {
      c.fillStyle = RIVER; c.fillRect(x, y, WW, WH);
      eel(c, x + 8, y + 36, 68, 5, EEL, f * 3);
      if (on && Math.floor(f * 6) % 2 === 0) { zap(c, x + 20, y + 30, x + 14, y + 6, 4, 1.8, SPARK, 2); zap(c, x + 44, y + 30, x + 50, y + 6, 4, 1.8, SPARK, 3); zap(c, x + 62, y + 32, x + 72, y + 10, 4, 1.8, SPARK, 4); }
    } else if (k === 'shark') {
      c.fillStyle = SEA; c.fillRect(x, y, WW, WH);
      if (on) field(c, x + 14, y + 30, 6 + (f * 10) % 9, 3, 'rgba(255,240,120,0.6)', 1.2);
      shark(c, x + 44, y + 32, 0.62, SHARK); pores(c, x + 44, y + 32, 0.62);
    } else if (k === 'platypus') {
      c.fillStyle = '#2a6a7a'; c.fillRect(x, y, WW, WH);
      c.fillStyle = '#5a7a5a'; c.fillRect(x, y + WH - 8, WW, 8);
      platypus(c, x + 44, y + 30, 0.8, true, on ? Math.sin(f * 3) * 0.3 : 0);
    } else {
      c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
      flower(c, x + 56, y + 36, 0.7, '#c860d0');
      if (on) field(c, x + 56, y + 36, 10 + (f * 8) % 9, 2, 'rgba(255,200,60,0.85)', 1.2);
      bee(c, x + 24, y + 22 + (on ? Math.sin(f * 4) * 3 : 0), 0.8);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-elecsense', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 0.6;
      KINDS.forEach(function (K) { windowArt(e2, K.id, WX[K.id], WY[K.id], null); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    windowArt(c, k, WX[k], WY[k], t);
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef2fa'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { eel: 'makes its own shocks', shark: 'pores on its snout', platypus: 'sensors in its bill', bee: 'feels flowers\u2019 fields' };

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'bee' ? SKY : k === 'eel' ? RIVER : SEA; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'eel') { eel(c, x - 13, y + 2, 26, 2.6, '#8a8a5a', 0); zap(c, x - 2, y - 2, x + 2, y - 12, 3, 1.5, SPARK, 5); }
    else if (k === 'shark') shark(c, x + 2, y + 2, 0.3, '#a8b8c8');
    else if (k === 'platypus') platypus(c, x + 2, y + 2, 0.42, false, 0);
    else bee(c, x + 1, y + 1, 0.8);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.ElecSense = GG.dr.kit('elecsense', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'elecsense', pre: 'ez', per: PER_DAY, order: order, qs: QS, facts: GG.ELECSENSE_FACTS, next: 'nextCard',
    intro: 'Some animals make electricity, and some can feel it: an electric eel gives shocks, and sharks, the platypus and bumblebees feel faint electric fields around them.',
    q: 'Which animal is the card about?',
    run: 'Watch for sparks\u2026', more: 'And a question about electric senses:',
    at: 'the electric senses board'
  });
  GG.tableBase(SET, { label: ['ELECTRIC SENSES', 'electric senses board'], prompt: ['Tap to look at animals and electricity', 'Tap to look at today\u2019s electric senses cards'], spot: [243, 1180, 300, 13, true, 2], key: 'elecsense', pre: 'ez', hint: 'Near here there is an electric senses board. Is each card about an electric eel, a shark, a platypus or a bumblebee?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a spark. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = RIVER; c.fillRect(-18, -46, 36, 30);
      eel(c, -15, -28, 30, 3, '#8a8a5a', 0);
      zap(c, -4, -32, -2, -44, 3, 1.5, SPARK, 6);
    }], draw: ['ez-stage', GG.dr.scene(SET, 'screen-elecsense', BG, '#eef2fa', '#f6f8fc', '#eef2fa', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
