/* Guin's Garden - v1.69: The beak buffet.

   Near the house a little picnic table is laid with six dishes of bird
   food, and a jar of kitchen tools: tweezers, a nutcracker, a straw, a sieve
   and long tongs. At each dish she tries the tools one at a time and the
   card counts what each one manages to get, a fair test. When she has found
   the tool that works, she picks the bird whose beak works the same way.
   The last dish is a closed pine cone, which none of the tools can open,
   and the bird it belongs to is the Red Crossbill.

   The tools and how much each one gets are a game, not a fact: real birds
   were never tested with tweezers. Every fact about a real bird comes from
   these pages (checked December 2026):
   - Cornell Lab of Ornithology, All About Birds:
     Evening Grosbeak: "With their enormous bills, Evening Grosbeaks can
     crush seeds that are too large for Common Redpolls and Pine Siskins to
     open"; "They eat sunflower seeds"; "in summer Evening Grosbeaks eat
     insects such as spruce budworm, a serious forest pest".
     Brown Creeper (Food): "spends most of its time spiraling up tree trunks
     in search of insects"; they "glean, probe, and peck at the trunk with
     their long, downcurved bills"; it "rarely climbs downward" and flies to
     the base of another tree; they "patrol large, live trees with deeply
     furrowed bark, which harbors the highest densities of insects"; they
     also eat "spiders, spider eggs, and pseudoscorpions".
     Great Blue Heron (Food): they "grab smaller prey in their strong
     mandibles or use their dagger-like bills to impale larger fish, often
     shaking them to break or relax the sharp spines before gulping them
     down"; it "wades slowly or stands stock still, peering into the water
     for prey"; it "can strike like lightning to grab a fish".
     Red Crossbill: "A crossbill's odd bill shape helps it get into tightly
     closed cones"; it "places the tips of its slightly open bill under a
     cone scale and bites down. The crossed tips of the bill push the scale
     up, exposing the seed inside"; (Food) "they first grasp the cone with
     one foot"; "They use the tongue and bill together to remove the seed";
     look for them "in coniferous forests".
     American Goldfinch (Food): "Goldfinches eat seeds almost exclusively."
   - Ducks Unlimited, "The Scoop on Duck Bills": shovelers' "extra-wide,
     flattened bill with well-developed lamellae helps them skim
     crustaceans and other invertebrates from the water's surface";
     "Shovelers have about 220 lamellae on their lower mandible and 180
     lamellae on their upper mandible"; lamellae are "small, comb-like
     structures along the inside of the bill" that "act like sieves", so
     "nonfood items such as mud and water can be expelled while seeds,
     bugs, or other food items are retained".
   - Rico-Guevara, A. & Rubega, M. A. (2011), "The hummingbird tongue is a
     fluid trap, not a capillary tube", PNAS 108, 9356-9360: "the distal
     portion of a hummingbird tongue is bifurcated"; "the tongue tips have
     membranous edges that are fringed with lamellae"; "As the tongue is
     withdrawn from the fluid, the lamellae roll inward, trapping the
     nectar". University of Washington News (5 December 2024), "How
     hummingbirds drink": a cycle "many hummingbird species can do 10-15
     times a second".
   - American Bird Conservancy, "Nutcrackers, Chisels - and Air
     Conditioners?! The Diverse World of Bird Beaks": "Bird beaks are made
     mostly of bone"; the outside is "a thin, shiny sheath of keratin, the
     same protein that makes up your hair and fingernails"; "The keratin
     layer does grow slowly, very much like your fingernails, but is worn
     down through use"; "Hummingbirds' long, delicate beaks allow them to
     reach deep into flowers"; hawks "use their sharp, hooked beaks to tear
     into the flesh of their prey"; "Woodpeckers' chisel-like beaks".
   - Washington State Legislature, "State Symbols: Bird": the willow
     goldfinch; "In 1951, children voted for the goldfinch and the
     Legislature made it unanimous."

   Sparkles: 1 the first time each bird is matched, 2 for the first whole
   buffet, then 1 for a whole buffet once a game day.
   Saved: Save.data.beaks = { got: { bird: 1 }, rounds, day, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* worked out after the compost heap (105 garden frames), so the two
     never land on the same frame */
  var WAIT = 135;
  var REACH = 50, HINT = 380, CW = 600, CH = 340, ANIM = 1.3;
  var PAY_BIRD = 1, PAY_ALL = 2, PAY_DAY = 1;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1, mushroom: 1 };
  var DISH = { x: 150, y: 206 };          // the middle of the food on the card
  var PANEL = { x: 318, y: 46, w: 268, h: 282 };

  var TOOLS = [
    { id: 'tweez', name: 'Tweezers' },
    { id: 'nut', name: 'Nutcracker' },
    { id: 'straw', name: 'Straw' },
    { id: 'sieve', name: 'Sieve' },
    { id: 'tongs', name: 'Long tongs' }
  ];
  var TOOL_BY = {};
  TOOLS.forEach(function (t) { TOOL_BY[t.id] = t; });

  /* each dish: what is on it, and what each tool manages (a game, not a fact) */
  var FOODS = {
    seeds: {
      name: 'Sunflower seeds', long: 'sunflower seeds, still in their hard shells', unit: ['seed opened', 'seeds opened'],
      bird: 'grosbeak', best: 'nut', hit: { x: 150, y: 196 },
      tries: {
        tweez: [0, 'The tweezers can pick up a seed, but they cannot crack its hard shell.'],
        nut: [6, 'Crack! The nutcracker splits open shell after shell.'],
        straw: [0, 'The seeds are far too big to go up a straw.'],
        sieve: [0, 'The sieve scoops up seeds, shells and all, but it cannot open them.'],
        tongs: [0, 'The long tongs pick up a seed, but they are not strong enough to crack it.']
      }
    },
    nectar: {
      name: 'Nectar', long: 'sweet nectar, deep inside a long flower', unit: ['sip', 'sips'],
      bird: 'hummer', best: 'straw', hit: { x: 150, y: 150 },
      tries: {
        tweez: [0, 'Nectar is runny. The tweezers cannot hold any of it.'],
        nut: [0, 'The nutcracker will not even fit into the flower.'],
        straw: [9, 'Slurp! The thin straw reaches right down into the flower.'],
        sieve: [0, 'The nectar runs straight through the holes in the sieve.'],
        tongs: [0, 'The tongs are too fat to fit into the flower, and they cannot hold anything runny.']
      }
    },
    pond: {
      name: 'Pond water', long: 'tiny water creatures and seeds, floating on the water', unit: ['mouthful', 'mouthfuls'],
      bird: 'shoveler', best: 'sieve', hit: { x: 150, y: 214 },
      tries: {
        tweez: [1, 'The tweezers catch one tiny creature, very slowly.'],
        nut: [0, 'The nutcracker just splashes about.'],
        straw: [2, 'The straw sucks up some water with a few bits in it.'],
        sieve: [14, 'Swoosh! The water runs out through the holes, and all the little bits stay behind.'],
        tongs: [0, 'Everything slips out between the tongs.']
      }
    },
    bark: {
      name: 'Bark bugs', long: 'little insects hiding in the cracks of the bark', unit: ['insect', 'insects'],
      bird: 'creeper', best: 'tweez', hit: { x: 150, y: 200 },
      tries: {
        tweez: [5, 'The fine tips of the tweezers reach right into the cracks.'],
        nut: [0, 'The nutcracker is far too fat to get into the cracks.'],
        straw: [0, 'The straw just sucks at the bark. Nothing comes up.'],
        sieve: [0, 'There is nothing here for a sieve to scoop.'],
        tongs: [1, 'The tongs are too thick for the cracks, but they catch one insect on the outside.']
      }
    },
    fish: {
      name: 'A fish', long: 'a fish, swimming in deep water', unit: ['fish', 'fish'],
      bird: 'heron', best: 'tongs', hit: { x: 150, y: 226 },
      tries: {
        tweez: [0, 'The fish is far too big and slippery for the tweezers.'],
        nut: [0, 'The nutcracker is too short to reach down into the water.'],
        straw: [0, 'The straw just blows bubbles.'],
        sieve: [0, 'The fish darts away from the little sieve.'],
        tongs: [1, 'Snap! The long tongs reach down and grab the fish.']
      }
    },
    cone: {
      name: 'A pine cone', long: 'seeds tucked away between the scales of a tightly closed cone', unit: ['seed', 'seeds'],
      bird: 'crossbill', best: null, hit: { x: 150, y: 200 },
      tries: {
        tweez: [1, 'After lots of wiggling, the tweezers pull out just one seed.'],
        nut: [0, 'Crunch! The nutcracker squashes the cone, and the seeds with it.'],
        straw: [0, 'The seeds are shut away inside. The straw cannot get to them.'],
        sieve: [0, 'There is nothing here for a sieve to scoop.'],
        tongs: [0, 'The tongs are too thick to get between the scales.']
      }
    }
  };
  var FIRST = ['seeds', 'nectar', 'pond', 'bark', 'fish'];   // in a new order each day; the cone always last

  var BIRDS = {
    grosbeak: {
      name: 'Evening Grosbeak', like: 'a nutcracker', beak: 'a huge, thick beak, strong enough to crack hard seeds',
      facts: [
        'An Evening Grosbeak\u2019s enormous beak can crush seeds that are too big for smaller finches, such as redpolls and pine siskins, to open.',
        'Evening Grosbeaks eat sunflower seeds. In summer they eat insects too, such as spruce budworm caterpillars, which harm forests.'
      ]
    },
    hummer: {
      name: 'Hummingbird', like: 'a straw', beak: 'a long, thin beak that reaches deep into flowers',
      facts: [
        'A hummingbird\u2019s long, thin beak reaches deep into flowers to drink the sweet nectar inside.',
        'Its tongue is even cleverer than a straw. The tip splits in two, and each side has a fringe that rolls up and traps the nectar as the tongue comes back in. Many hummingbirds do this 10 to 15 times every second!'
      ]
    },
    shoveler: {
      name: 'Northern Shoveler', like: 'a sieve', beak: 'a very wide, flat beak that works like a sieve',
      facts: [
        'A shoveler is a duck with an extra-wide, flat beak. It skims tiny water creatures off the top of the water.',
        'Inside its beak are rows of fine comb-like edges called lamellae: about 220 on the bottom half and 180 on the top. Water and mud squeeze out between them, and the food stays in.'
      ]
    },
    creeper: {
      name: 'Brown Creeper', like: 'tweezers', beak: 'a thin, curved beak that pokes into cracks',
      facts: [
        'A Brown Creeper spirals up tree trunks, poking its thin, curved beak into the cracks in the bark for insects and spiders.',
        'It hardly ever climbs down. Near the top of a tree it flies to the bottom of another one and starts again. It likes big trees with deep cracks in their bark, where the most insects hide.'
      ]
    },
    heron: {
      name: 'Great Blue Heron', like: 'long tongs', beak: 'a long, sharp beak, like a dagger',
      facts: [
        'A Great Blue Heron stands perfectly still in the water, watching. Then it strikes like lightning.',
        'It grabs small fish in its strong beak and stabs bigger ones with its dagger of a beak, then shakes them to break the sharp spines before gulping them down.'
      ]
    },
    crossbill: {
      name: 'Red Crossbill', like: 'nothing in the jar', beak: 'a beak whose tips cross over',
      facts: [
        'The tips of a crossbill\u2019s beak cross over. It holds the cone with one foot, pushes the tips of its beak under a scale and bites down, and the crossed tips push the scale up.',
        'Then its tongue and beak work together to take out the seed hidden underneath. Crossbills live in forests of cone-bearing trees, such as pines, spruces and firs.'
      ]
    }
  };
  var BIRD_IDS = ['grosbeak', 'hummer', 'shoveler', 'creeper', 'heron', 'crossbill'];

  GG.BEAK_FACTS = [
    'A bird\u2019s beak is made mostly of bone, covered with a thin, shiny layer of keratin: the same stuff as your hair and fingernails. The keratin grows slowly, like your fingernails, and wears down as the bird uses it.',
    'Every shape of beak suits a kind of food. Woodpeckers have beaks like chisels, and hawks have sharp, hooked beaks for tearing meat.',
    'Trying every tool on the same food, and counting what each one gets, is a fair test: only one thing changes each time, so you can tell which tool really works best.',
    'Washington\u2019s state bird is the willow goldfinch, also called the American goldfinch. Goldfinches eat almost nothing but seeds. In 1951 school children voted for it, and the state\u2019s lawmakers all agreed.'
  ];
  GG.BEAK_TOOLS = TOOLS;
  GG.BEAK_FOODS = FOODS;
  GG.BEAK_BIRDS = BIRDS;

  function hz(i, j, s) { return GG.hash2(i, j, s); }
  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function shuffle(a, seed, salt) {
    for (var q = a.length - 1; q > 0; q--) { var z = Math.floor(hz(q, salt, seed) * (q + 1)), t = a[q]; a[q] = a[z]; a[z] = t; }
    return a;
  }
  function plural(n, u) { return n + ' ' + (n === 1 ? u[0] : u[1]); }

  /* ------------------------------------------------------------------
     the pictures
     ------------------------------------------------------------------ */
  /* a tool, upright, its working end at the bottom (about 0, 22) */
  function drawTool(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (id === 'tweez') {
      c.strokeStyle = '#8c949a'; c.lineWidth = 3.2;
      c.beginPath(); c.moveTo(-1.5, -24); c.quadraticCurveTo(-6, -2, -1.4, 22); c.stroke();
      c.beginPath(); c.moveTo(1.5, -24); c.quadraticCurveTo(6, -2, 1.4, 22); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(-2.6, -18); c.quadraticCurveTo(-6, -2, -2.4, 14); c.stroke();
      c.fillStyle = '#6e767c'; c.fillRect(-3, -27, 6, 5);
    } else if (id === 'nut') {
      c.strokeStyle = '#a8adb2'; c.lineWidth = 4.4;
      c.beginPath(); c.moveTo(-3, 18); c.lineTo(-9, -24); c.stroke();
      c.beginPath(); c.moveTo(3, 18); c.lineTo(9, -24); c.stroke();
      c.fillStyle = '#7a8086'; ell(c, 0, 19, 5, 4);
      c.strokeStyle = '#5a6066'; c.lineWidth = 1;
      for (var r = 0; r < 4; r++) { c.beginPath(); c.moveTo(-6 - r * 0.9, -6 - r * 4); c.lineTo(-10 - r * 0.9, -6 - r * 4); c.stroke(); c.beginPath(); c.moveTo(6 + r * 0.9, -6 - r * 4); c.lineTo(10 + r * 0.9, -6 - r * 4); c.stroke(); }
      c.fillStyle = '#5a6066'; ell(c, -3.2, 13, 2, 3); ell(c, 3.2, 13, 2, 3);
    } else if (id === 'straw') {
      c.save(); c.rotate(-0.08);
      c.fillStyle = '#ffffff'; c.fillRect(-3, -26, 6, 48);
      c.fillStyle = '#e0484e';
      for (var s = 0; s < 6; s++) { c.save(); c.beginPath(); c.rect(-3, -26, 6, 48); c.clip(); c.beginPath(); c.moveTo(-3, -26 + s * 9); c.lineTo(3, -30 + s * 9); c.lineTo(3, -26 + s * 9); c.lineTo(-3, -22 + s * 9); c.closePath(); c.fill(); c.restore(); }
      c.strokeStyle = 'rgba(0,0,0,0.15)'; c.lineWidth = 0.8; c.strokeRect(-3, -26, 6, 48);
      c.restore();
    } else if (id === 'sieve') {
      c.strokeStyle = '#8a6440'; c.lineWidth = 3.6;
      c.beginPath(); c.moveTo(0, -27); c.lineTo(0, 4); c.stroke();
      c.fillStyle = '#c8ccd0'; ell(c, 0, 14, 13, 9);
      c.strokeStyle = '#8c949a'; c.lineWidth = 1.6;
      c.beginPath(); c.ellipse(0, 14, 13, 9, 0, 0, TAU); c.stroke();
      c.lineWidth = 0.6; c.strokeStyle = 'rgba(90,96,102,0.7)';
      for (var m = -10; m <= 10; m += 3.4) { c.beginPath(); c.moveTo(m, 14 - Math.sqrt(Math.max(0, 1 - m * m / 169)) * 9); c.lineTo(m, 14 + Math.sqrt(Math.max(0, 1 - m * m / 169)) * 9); c.stroke(); }
      for (var n = -6; n <= 6; n += 3.4) { var hw = Math.sqrt(Math.max(0, 1 - n * n / 81)) * 13; c.beginPath(); c.moveTo(-hw, 14 + n); c.lineTo(hw, 14 + n); c.stroke(); }
    } else if (id === 'tongs') {
      c.strokeStyle = '#b07a48'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(-2, -26); c.lineTo(-6, 20); c.stroke();
      c.beginPath(); c.moveTo(2, -26); c.lineTo(6, 20); c.stroke();
      c.fillStyle = '#8a5a30'; c.fillRect(-4, -30, 8, 6);
      c.strokeStyle = '#7a4a24'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(-6, 20); c.lineTo(-3, 24); c.stroke();
      c.beginPath(); c.moveTo(6, 20); c.lineTo(3, 24); c.stroke();
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }

  function seed(c, x, y, a, s) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s);
    c.fillStyle = '#3a3430'; c.beginPath(); c.moveTo(0, -7); c.quadraticCurveTo(5, -2, 3, 6); c.quadraticCurveTo(0, 8, -3, 6); c.quadraticCurveTo(-5, -2, 0, -7); c.fill();
    c.strokeStyle = '#e8e2d6'; c.lineWidth = 0.9;
    c.beginPath(); c.moveTo(-1.6, -3); c.lineTo(-1.8, 5); c.stroke();
    c.beginPath(); c.moveTo(1.6, -3); c.lineTo(1.8, 5); c.stroke();
    c.restore();
  }
  function bug(c, x, y, a) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(1.7, 1.7);
    c.strokeStyle = '#f0e0c0'; c.lineWidth = 0.7;
    for (var l = -1; l <= 1; l++) { c.beginPath(); c.moveTo(-3, l * 1.6); c.lineTo(3, l * 1.6 + l * 1.4); c.stroke(); c.beginPath(); c.moveTo(3, l * 1.6); c.lineTo(-3, l * 1.6 + l * 1.4); c.stroke(); }
    c.fillStyle = '#d8783a'; ell(c, 0, 0, 2.2, 3.4);
    c.fillStyle = 'rgba(255,240,200,0.6)'; ell(c, -0.7, -0.8, 0.7, 1.4);
    c.fillStyle = '#2a2018'; ell(c, 0, -3.4, 1.5, 1.3);
    c.restore();
  }

  /* the food on the card, big; got = how much has been taken so far, as a
     share of the dish (0 to 1) */
  function drawFood(c, id, t, got) {
    var x = DISH.x, y = DISH.y, i;
    c.fillStyle = 'rgba(60,40,20,0.16)'; ell(c, x + 4, y + 78, 110, 16);
    if (id === 'seeds') {
      c.fillStyle = '#d8d2c6'; ell(c, x, y + 34, 104, 34);
      c.fillStyle = '#efeae0'; ell(c, x, y + 26, 100, 30);
      c.fillStyle = '#c8c0b2'; ell(c, x, y + 24, 86, 22);
      var nS = Math.round(26 * (1 - got * 0.6));
      for (i = 0; i < nS; i++) seed(c, x - 70 + hz(i, 1, 41) * 140, y + 8 + hz(i, 2, 41) * 28, hz(i, 3, 41) * TAU, 1.5);
      if (got > 0) for (i = 0; i < 6; i++) {
        c.fillStyle = '#d8c89a'; ell(c, x - 50 + i * 20, y + 52, 4, 2.4, hz(i, 5, 41));
      }
    } else if (id === 'nectar') {
      /* a long red trumpet of a flower, cut away to show the nectar at the bottom */
      c.strokeStyle = '#4a8a3a'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y + 80); c.quadraticCurveTo(x - 10, y + 40, x - 4, y + 6); c.stroke(); c.lineCap = 'butt';
      c.fillStyle = '#5a9a44'; ell(c, x - 22, y + 46, 16, 6, -0.5); ell(c, x + 14, y + 58, 16, 6, 0.4);
      c.fillStyle = '#d83a48';
      c.beginPath(); c.moveTo(x - 14, y - 78); c.lineTo(x + 14, y - 78); c.lineTo(x + 7, y + 8); c.lineTo(x - 7, y + 8); c.closePath(); c.fill();
      c.fillStyle = '#e8606a';
      c.beginPath(); c.moveTo(x - 30, y - 92); c.quadraticCurveTo(x - 20, y - 74, x - 14, y - 78); c.lineTo(x + 14, y - 78); c.quadraticCurveTo(x + 20, y - 74, x + 30, y - 92); c.quadraticCurveTo(x, y - 84, x - 30, y - 92); c.fill();
      c.fillStyle = 'rgba(255,240,220,0.9)'; c.fillRect(x - 4, y - 76, 8, 80);
      var lvl = 1 - got;
      c.fillStyle = '#f6c04a'; c.fillRect(x - 4, y + 4 - 40 * lvl, 8, 40 * lvl);
      c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(x - 3, y + 4 - 40 * lvl, 2, 40 * lvl);
      c.fillStyle = '#7a3a10'; for (i = 0; i < 4; i++) ell(c, x - 6 + i * 4, y - 96 - (i % 2) * 4, 1.4, 3);
    } else if (id === 'pond') {
      c.fillStyle = '#b8a888'; ell(c, x, y + 40, 112, 36);
      c.fillStyle = '#6aa8c8'; ell(c, x, y + 32, 104, 30);
      c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, x - 30, y + 22, 40, 8);
      var nP = Math.round(40 * (1 - got * 0.8));
      for (i = 0; i < nP; i++) {
        var px = x - 80 + hz(i, 7, 43) * 160, py = y + 14 + hz(i, 8, 43) * 34;
        if (((px - x) * (px - x)) / (96 * 96) + ((py - y - 32) * (py - y - 32)) / (26 * 26) > 1) continue;
        if (i % 3 === 0) { c.fillStyle = '#4a8a3a'; ell(c, px, py, 3.4, 2.2, hz(i, 9, 43)); }
        else if (i % 3 === 1) { c.fillStyle = '#c89a5a'; ell(c, px, py, 1.6, 1.2); }
        else { c.fillStyle = '#e8d8b0'; ell(c, px + Math.sin(t * 3 + i) * 2, py, 1.4, 1.4); }
      }
    } else if (id === 'bark') {
      c.fillStyle = '#6e5038'; c.fillRect(x - 96, y - 60, 192, 136);
      c.fillStyle = '#80604a';
      for (i = 0; i < 6; i++) c.fillRect(x - 92 + i * 32, y - 60, 22, 136);
      c.strokeStyle = '#3a2a1c'; c.lineWidth = 4;
      for (i = 0; i < 6; i++) {
        var cx2 = x - 74 + i * 32;
        c.beginPath(); c.moveTo(cx2, y - 60);
        for (var k = 1; k <= 8; k++) c.lineTo(cx2 + (hz(i, k, 45) - 0.5) * 8, y - 60 + k * 17);
        c.stroke();
      }
      var nB = Math.round(9 * (1 - got * 0.9));
      for (i = 0; i < nB; i++) bug(c, x - 74 + (i % 6) * 32 + (hz(i, 4, 45) - 0.5) * 3, y - 40 + hz(i, 5, 45) * 100, Math.PI / 2 + (hz(i, 6, 45) - 0.5) * 0.4);
    } else if (id === 'fish') {
      /* a tall glass tank of deep water */
      c.fillStyle = 'rgba(120,170,200,0.35)'; c.fillRect(x - 70, y - 70, 140, 150);
      c.fillStyle = '#4a88a8'; c.fillRect(x - 70, y - 40, 140, 120);
      c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(x - 62, y - 36, 10, 110);
      c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 2; c.strokeRect(x - 70, y - 70, 140, 150);
      if (got < 1) {
        var fx = x + Math.sin(t * 1.6) * 34, fy = y + 30 + Math.sin(t * 2.3) * 8, dir = Math.cos(t * 1.6) >= 0 ? 1 : -1;
        c.save(); c.translate(fx, fy); c.scale(dir, 1);
        c.fillStyle = '#c8a050'; ell(c, 0, 0, 20, 8);
        c.beginPath(); c.moveTo(-16, 0); c.lineTo(-28, -8); c.lineTo(-28, 8); c.closePath(); c.fill();
        c.fillStyle = '#e8d098'; ell(c, 2, 3, 14, 3.4);
        c.fillStyle = '#1a1a1a'; ell(c, 12, -2, 1.6, 1.6);
        c.restore();
      }
      c.fillStyle = '#4a7a3a'; for (i = 0; i < 3; i++) ell(c, x - 40 + i * 40, y + 74, 8, 18 + i * 4);
    } else if (id === 'cone') {
      c.fillStyle = '#e8e2d4'; ell(c, x, y + 56, 96, 22);
      c.save(); c.translate(x, y); c.rotate(-0.2);
      c.fillStyle = '#5a3a1e'; ell(c, 0, 0, 34, 60);
      for (var row = 0; row < 9; row++) for (var col = -2; col <= 2; col++) {
        var sx = col * 13 + (row % 2) * 6.5, sy = -50 + row * 12;
        if (sx * sx / (32 * 32) + sy * sy / (58 * 58) > 0.9) continue;
        c.fillStyle = row % 2 ? '#8a5a2e' : '#7a4e28'; ell(c, sx, sy, 8, 6);
        c.fillStyle = 'rgba(255,220,170,0.25)'; ell(c, sx - 1, sy - 2, 4, 2);
      }
      c.restore();
    }
  }

  /* a bird's head, in profile facing right, about 64 px across at s = 1 */
  function drawHead(c, id, s) {
    c.save(); c.scale(s, s);
    if (id === 'grosbeak') {
      c.fillStyle = '#e8c030'; ell(c, -6, 20, 26, 20);
      c.fillStyle = '#6a5a2a'; ell(c, -4, -2, 20, 19);
      c.fillStyle = '#2e2618'; ell(c, -10, -13, 13, 7, -0.15);
      c.fillStyle = '#f6d838'; c.beginPath(); c.moveTo(-16, -14); c.quadraticCurveTo(0, -22, 14, -12); c.quadraticCurveTo(0, -16, -14, -9); c.closePath(); c.fill();
      c.fillStyle = '#e0e4b0'; c.beginPath(); c.moveTo(12, -12); c.quadraticCurveTo(36, -2, 36, 2); c.quadraticCurveTo(30, 12, 12, 10); c.quadraticCurveTo(8, 0, 12, -12); c.fill();
      c.strokeStyle = 'rgba(90,90,40,0.6)'; c.lineWidth = 1; c.beginPath(); c.moveTo(14, 1); c.lineTo(34, 2); c.stroke();
      c.fillStyle = '#1a1a1a'; ell(c, 4, -5, 2.8, 2.8);
    } else if (id === 'hummer') {
      c.fillStyle = '#4a9a5a'; ell(c, -10, 20, 18, 16);
      c.fillStyle = '#3a8a4a'; ell(c, -6, 0, 15, 14);
      c.fillStyle = '#d83a6a'; c.beginPath(); c.moveTo(-2, 6); c.quadraticCurveTo(8, 6, 6, 16); c.quadraticCurveTo(-6, 22, -12, 14); c.closePath(); c.fill();
      c.fillStyle = '#1a1a1a'; c.beginPath(); c.moveTo(7, -2); c.lineTo(44, 1); c.lineTo(7, 3); c.closePath(); c.fill();
      c.fillStyle = '#ffffff'; ell(c, 0, -3, 3.4, 3.4);
      c.fillStyle = '#1a1a1a'; ell(c, 0.4, -3, 2.4, 2.4);
    } else if (id === 'shoveler') {
      c.fillStyle = '#f4f2ec'; ell(c, -12, 24, 22, 16);
      c.fillStyle = '#1e6a44'; ell(c, -8, 0, 18, 17);
      c.fillStyle = 'rgba(120,200,160,0.35)'; ell(c, -12, -6, 8, 5);
      c.fillStyle = '#2a2a2a'; c.beginPath(); c.moveTo(6, -4); c.quadraticCurveTo(24, -4, 38, -9); c.quadraticCurveTo(48, -4, 44, 6); c.quadraticCurveTo(28, 8, 6, 6); c.closePath(); c.fill();
      c.fillStyle = '#f0c830'; ell(c, -2, -4, 3.2, 3.2);
      c.fillStyle = '#1a1a1a'; ell(c, -1.6, -4, 1.4, 1.4);
    } else if (id === 'creeper') {
      c.fillStyle = '#f2ece0'; ell(c, -6, 20, 16, 14);
      c.fillStyle = '#8a6a48'; ell(c, -6, 0, 17, 16);
      c.fillStyle = '#5a4430'; for (var i = 0; i < 7; i++) ell(c, -16 + (i % 4) * 7, -10 + Math.floor(i / 4) * 7, 2, 1.2, 0.4);
      c.fillStyle = '#f2ece0'; c.beginPath(); c.moveTo(-14, -5); c.quadraticCurveTo(0, -9, 10, -4); c.quadraticCurveTo(0, -5, -12, -2); c.closePath(); c.fill();
      c.fillStyle = '#f2ece0'; ell(c, 2, 8, 8, 6);
      c.strokeStyle = '#3a2e22'; c.lineWidth = 2.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(9, -1); c.quadraticCurveTo(22, -2, 28, 8); c.stroke(); c.lineCap = 'butt';
      c.fillStyle = '#1a1a1a'; ell(c, 3, -1, 2.2, 2.2);
    } else if (id === 'heron') {
      c.fillStyle = '#8aa0b4'; c.beginPath(); c.moveTo(-18, 40); c.quadraticCurveTo(-24, 14, -8, 4); c.lineTo(2, 10); c.quadraticCurveTo(-10, 22, -4, 40); c.closePath(); c.fill();
      c.fillStyle = '#9ab0c2'; ell(c, -4, -2, 13, 11);
      c.fillStyle = '#ffffff'; ell(c, -1, 0, 9, 7);
      c.fillStyle = '#2a2a2e'; c.beginPath(); c.moveTo(-14, -8); c.quadraticCurveTo(-2, -14, 8, -7); c.quadraticCurveTo(-2, -9, -12, -4); c.closePath(); c.fill();
      c.strokeStyle = '#2a2a2e'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-12, -7); c.quadraticCurveTo(-26, -8, -34, -2); c.stroke();
      c.fillStyle = '#e8b030'; c.beginPath(); c.moveTo(6, -5); c.lineTo(48, 0); c.lineTo(6, 3); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(120,80,20,0.6)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(8, -0.6); c.lineTo(46, 0); c.stroke();
      c.fillStyle = '#f0d040'; ell(c, 3, -3, 2.4, 2.4);
      c.fillStyle = '#1a1a1a'; ell(c, 3.4, -3, 1.2, 1.2);
    } else if (id === 'crossbill') {
      c.fillStyle = '#b84a3a'; ell(c, -8, 20, 22, 17);
      c.fillStyle = '#c85a44'; ell(c, -4, -2, 18, 17);
      c.fillStyle = '#5a3a30'; ell(c, -18, 18, 10, 8, 0.4);
      /* the crossed tips: the top half hooks down, the bottom half hooks up */
      c.fillStyle = '#4a4440';
      c.beginPath(); c.moveTo(10, -8); c.quadraticCurveTo(24, -8, 26, 6); c.quadraticCurveTo(20, -1, 10, 0); c.closePath(); c.fill();
      c.fillStyle = '#6a625c';
      c.beginPath(); c.moveTo(10, 1); c.quadraticCurveTo(22, 4, 24, -6); c.quadraticCurveTo(24, 6, 10, 8); c.closePath(); c.fill();
      c.fillStyle = '#1a1a1a'; ell(c, 4, -6, 2.6, 2.6);
    }
    c.restore();
  }
  GG.drawBeakHead = drawHead;
  GG.drawBeakTool = drawTool;

  /* ------------------------------------------------------------------ */
  var BK = GG.Beaks = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, beaks: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _run: null,
    data: function () {
      var d = GG.Save.data;
      if (!d.beaks || typeof d.beaks !== 'object') d.beaks = {};
      var s = d.beaks;
      if (!s.got || typeof s.got !== 'object') s.got = {};
      if (!(s.rounds >= 0)) s.rounds = 0;
      return s;
    },
    peek: function () { var s = GG.Save.data.beaks; return s && typeof s === 'object' ? s : null; },
    /* today's buffet: the dishes in order, and the three birds offered at each */
    runFor: function (dd) {
      var sd = (dd | 0) * 7 + 3, order = shuffle(FIRST.slice(), sd, 11).concat(['cone']), choices = {};
      order.forEach(function (f, i) {
        var right = FOODS[f].bird, others = shuffle(BIRD_IDS.filter(function (b) { return b !== right; }), sd + i, 12).slice(0, 2);
        choices[f] = shuffle([right].concat(others), sd + i, 13);
      });
      return { day: dd, order: order, choices: choices, i: 0, done: false };
    },
    run: function () {
      var R = this._run;
      if (!R || R.day !== day()) R = this._run = this.runFor(day());
      return R;
    },

    /* ---------- where it is ---------- */
    /* an open patch of garden or meadow near the house, clear of the other
       things to do. Worked out only once she has been in the garden a
       moment, and again only if the props change */
    /* v1.72.1: ready to have a spot (see GG.stationStamp) */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props || this._ticks < WAIT) return null;
      var stamp = GG.stationStamp(3);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotStamp === stamp) return this._spot;
      var ice = GG.IceArt && GG.IceArt.spot ? GG.IceArt.spot() : null, st = GG.Stash && GG.Stash.spot ? GG.Stash.spot() : null;
      var cp = GG.Compost && GG.Compost.spot ? GG.Compost.spot() : null;
      var at = function (o) { return o ? Math.round(o.x) + ',' + Math.round(o.y) : ''; };
      var key = at(ice) + '|' + at(st) + '|' + at(cp);
      if (this._spotProps === W.props && this._spot !== undefined && this._spotKey === key) { this._spotStamp = GG.stationStamp(3); return this._spot; }
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i, others = [];
      var add = function (o, r) { if (o) others.push([o.x, o.y, r]); };
      add(GG.SnowDepth && GG.SnowDepth.where ? GG.SnowDepth.where() : null, 320);
      add(GG.Shadow && GG.Shadow.where ? GG.Shadow.where() : null, 320);
      add(GG.SeedTower && GG.SeedTower.where ? GG.SeedTower.where() : null, 320);
      add(GG.WinterPlans && GG.WinterPlans.where ? GG.WinterPlans.where() : null, 320);
      add(GG.TrailCam && GG.TrailCam.where ? GG.TrailCam.where() : null, 320);
      add(GG.Clouds && GG.Clouds.spot ? GG.Clouds.spot() : null, 360);
      add(GG.Galls && GG.Galls.spot ? GG.Galls.spot() : null, 320);
      add(GG.Lichens && GG.Lichens.spot ? GG.Lichens.spot() : null, 260);
      add(GG.Pellets && GG.Pellets.spot ? GG.Pellets.spot() : null, 260);
      add(ice, 320);
      add(st, 320);
      add(cp, 320);
      if (W.BIRDTOWN) add({ x: W.BIRDTOWN.cx, y: W.BIRDTOWN.cy }, 480);
      add(W.DOOR, 300);
      var holes = GG.UnderSnow && GG.UnderSnow.holes ? GG.UnderSnow.holes() : [];
      for (i = 0; i < holes.length; i++) add(holes[i], 220);
      var BS = 80, bins = GG.houseBins(W), NF = GG.houseSolid(W), SPOTS = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1, bed: 1, noticeboard: 1, sign: 1, nestBox: 1, feederPole: 1, birdBath: 1 };
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 360, 1100), found = null, under = null, RB = GG.ringBioKnown(W), bk;
      for (var k = span[0]; k < span[1] && !found; k++) {
        var x = H.x + cand[k][1], y = H.y + cand[k][2];
        if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) continue;
        if (RB && (bk = RB[k]) !== undefined && bk !== 'garden' && bk !== 'meadow' && bk !== 'orchard') continue;
        if (NF.inside(x - 40, x + 40, y - 20, y + 14)) continue;
        var bad = false;
        for (i = 0; i < others.length && !bad; i++) {
          var ox = others[i][0] - x, oy = others[i][1] - y;
          if (ox * ox + oy * oy < others[i][2] * others[i][2]) bad = true;
        }
        for (i = 0; i < S.length && !bad; i++) {
          var sl = S[i];
          if (x > sl.cx - sl.mw / 2 - 80 && x < sl.cx + sl.mw / 2 + 80 && y > sl.by - sl.mh - 130 && y < sl.by + 80) bad = true;
        }
        if (bad) continue;
        var bm = GG.ringBiome(W, k);
        if (bm !== 'garden' && bm !== 'meadow' && bm !== 'orchard') continue;
        var un = [];
        var gx0 = Math.floor((x - 140) / BS), gx1 = Math.floor((x + 140) / BS), gy0 = Math.floor((y - 140) / BS), gy1 = Math.floor((y + 140) / BS);
        for (var gx = gx0; gx <= gx1 && !bad; gx++) {
          for (var gy = gy0; gy <= gy1 && !bad; gy++) {
            var near = bins.get((gx + 512) * 4096 + (gy + 512));
            if (!near) continue;
            for (i = 0; i < near.length; i++) {
              var q = near[i];
              if (SPOTS[q.type] && (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y) < 140 * 140) { bad = true; break; }
              /* under the table, only grass and flowers, which are left out of the drawing */
              if (q.x > x - 40 && q.x < x + 40 && q.y > y - 20 && q.y < y + 14) { if (!UNDER[q.type]) { bad = true; break; } un.push(q); continue; }
              /* nothing tall in front to hide it */
              if (!LOWOK[q.type] && q.x > x - 54 && q.x < x + 54 && q.y > y - 80 && q.y < y + 90) { bad = true; break; }
            }
          }
        }
        if (bad) continue;
        if (W.isWater(x, y) || W.isWater(x, y + 30) || W.blocked(x, y, 22) || W.blocked(x, y + 30, 12)) continue;
        var E = W.pond, wet = false;
        if (E) { var ex = (x - E.cx) / (E.rx + 160), ey = (y + 30 - E.cy) / (E.ry + 160); if (ex * ex + ey * ey < 1) continue; }
        for (i = 0; i < 12 && !wet; i++) { var a2 = i * TAU / 12; if (W.isWater(x + Math.cos(a2) * 110, y + 30 + Math.sin(a2) * 80)) wet = true; }
        if (wet) continue;
        found = { x: x, y: y }; under = un;
      }
      this._spotProps = W.props; this._spotKey = key;
      this._spot = found || { x: H.x + 520, y: H.y + 480 };
      GG.spotRuns++; this._spotStamp = GG.stationStamp(3);
      this._fallback = !found;
      this._under = under && under.length ? new Set(under) : null;
      return this._spot;
    },
    near: function (P) {
      var s = this.spot();
      if (!s) return null;
      var dx = P.x - s.x, dy = (P.y - (s.y + 14)) * 1.2;
      return dx * dx + dy * dy < REACH * REACH ? s : null;
    },
    at: function (x, y) {
      var s = this.spot();
      return s && x > s.x - 42 && x < s.x + 42 && y > s.y - 46 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['BEAKS', 'buffet']; },
    promptOf: function () {
      var R = this._run;
      return R && R.day === day() && R.fin ? 'Tap to try the beak buffet again' : 'Tap to try the tools at the beak buffet';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.rounds > 0 || (D.got && Object.keys(D.got).length))) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Someone has laid a picnic table with bird food and a jar of kitchen tools. Which tool works like which bird\u2019s beak? Go and find out!', 6000);
    },

    /* ---------- in the world ---------- */
    collect: function (list, cam) {
      var s = this.spot();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 60 || s.x > cam.x + vw + 60 || s.y < cam.y - 10 || s.y > cam.y + vh + 70) return;
      this._entry.y = s.y;
      var U = this._under;
      if (U && U.size) {
        var j = 0;
        for (var i = 0; i < list.length; i++) { var e = list[i]; if (!(e.p && U.has(e.p))) list[j++] = e; }
        list.length = j;
      }
      list.push(this._entry);
    },
    /* the table, its cloth, three dishes and the jar of tools, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 40, OY = 50;
      cv.width = 84 * S; cv.height = 62 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 4, 36, 7);
        /* the legs */
        c.fillStyle = '#7a5434'; c.fillRect(-28, -14, 4, 18); c.fillRect(24, -14, 4, 18);
        c.fillStyle = '#6a4628'; c.fillRect(-20, -14, 3, 15); c.fillRect(17, -14, 3, 15);
        /* the top, with a checked cloth hanging over the front */
        c.fillStyle = '#9a6e44'; c.fillRect(-33, -22, 66, 6);
        c.fillStyle = '#f6f0e4'; c.fillRect(-31, -24, 62, 12);
        c.fillStyle = 'rgba(214,72,72,0.55)';
        for (var i = 0; i < 8; i++) for (var j = 0; j < 3; j++) if ((i + j) % 2 === 0) c.fillRect(-31 + i * 7.75, -24 + j * 4, 7.75, 4);
        /* three dishes */
        c.fillStyle = '#ffffff'; ell(c, -20, -25, 7, 2.6); ell(c, -4, -25, 7, 2.6);
        c.fillStyle = '#3a3430'; ell(c, -21, -26, 1.4, 0.9); ell(c, -18, -25.4, 1.4, 0.9); ell(c, -22, -24.6, 1.2, 0.8);
        c.fillStyle = '#6aa8c8'; ell(c, -4, -25.6, 5, 1.6);
        c.fillStyle = '#7a4e28'; ell(c, 10, -27, 3.4, 5.4);
        c.fillStyle = '#9a6a3c'; ell(c, 9, -28.5, 1.6, 1); ell(c, 11, -26, 1.6, 1);
        /* the jar of tools */
        c.fillStyle = 'rgba(200,225,235,0.8)'; c.fillRect(19, -34, 10, 11);
        c.strokeStyle = '#8c949a'; c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(21, -30); c.lineTo(18, -44); c.stroke();
        c.strokeStyle = '#b07a48'; c.beginPath(); c.moveTo(24, -30); c.lineTo(25, -46); c.stroke();
        c.strokeStyle = '#e0484e'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(27, -30); c.lineTo(31, -42); c.stroke();
        c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(20, -33, 2, 9);
        /* a little sign */
        c.fillStyle = '#8a5a30'; c.fillRect(-38, -20, 2, 22);
        c.fillStyle = '#f2e6c8'; c.fillRect(-44, -30, 14, 10);
        c.fillStyle = '#e8a030'; c.beginPath(); c.moveTo(-41, -25); c.lineTo(-33, -27); c.lineTo(-33, -23); c.closePath(); c.fill();
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 40, y - 50, 84, 62);
      /* a twinkle until today's buffet is done */
      var R = this._run;
      if (!(R && R.day === day() && R.fin)) {
        var t = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(t * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x + 30, sy = y - 44;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      this.data();
      var R = this.run();
      if (R.done) { R.i = 0; R.done = false; R.again = true; }
      this.v = { stage: 'try', tried: {}, anim: null, wrong: {}, t0: Date.now() };
      this.open_ = true;
      this.fit();
      this.say(this.intro());
      this.render();
      GG.UI.open('screen-beaks');
      var body = document.querySelector('#screen-beaks .body');
      if (body) body.scrollTop = 0;
    },
    close: function () {
      this.open_ = false; this.v = null;
      if (this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; }
    },
    say: function (s) { var e = GG.$('bk-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('bk-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), hh = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
      this._dpr = dpr;
    },
    food: function () { var R = this.run(); return R.order[Math.min(R.i, R.order.length - 1)]; },
    intro: function () {
      var R = this.run(), f = FOODS[this.food()];
      var lead = R.i === 0 ? 'Six dishes of bird food, and a jar of tools. Real birds have no tools, only their beaks! ' : '';
      return lead + 'Dish ' + (R.i + 1) + ' of 6: ' + f.long + '. Try the tools one at a time. Which one gets the most?';
    },
    /* the best count so far, and whether she has found the tool that works */
    solved: function () {
      var v = this.v, f = FOODS[this.food()];
      if (!v) return false;
      if (f.best) return v.tried[f.best] != null;
      return Object.keys(v.tried).length >= 3;
    },
    /* try a tool on the dish: the card shows it working, then counts */
    tryTool: function (id) {
      var v = this.v;
      if (!v || v.anim || (v.stage !== 'try' && v.stage !== 'birds') || !TOOL_BY[id]) return;
      v.anim = { tool: id, t0: Date.now() };
      if (GG.Sfx.click) GG.Sfx.click();
      this.say('Trying the ' + TOOL_BY[id].name.toLowerCase() + '\u2026');
      this.render();
      this.animate();
    },
    /* the end of a try */
    finish: function () {
      var v = this.v;
      if (!v || !v.anim) return;
      var id = v.anim.tool, fid = this.food(), f = FOODS[fid], r = f.tries[id];
      v.anim = null;
      v.tried[id] = r[0];
      var line = r[1] + ' ' + TOOL_BY[id].name + ': ' + plural(r[0], f.unit) + '.';
      if (this.solved()) {
        v.stage = 'birds';
        if (f.best) line += ' The ' + TOOL_BY[f.best].name.toLowerCase() + ' works best! Whose beak works like ' + BIRDS[f.bird].like + '?';
        else line += ' None of the tools works well. Whose beak could get the seeds out of a closed cone?';
      } else line += ' Try another tool.';
      this.say(line);
      this.render();
    },
    tick: function () {
      var v = this.v;
      if (!this.open_ || !v || !v.anim) return false;
      if ((Date.now() - v.anim.t0) / 1000 >= ANIM) { this.finish(); return false; }
      this.draw();
      return true;
    },
    animate: function () {
      var self = this;
      if (this._raf || typeof requestAnimationFrame !== 'function') return;
      var step = function () {
        self._raf = 0;
        var pn = GG.$('screen-beaks');
        if (pn && pn.classList.contains('hidden')) { self.close(); return; }
        if (self.tick()) self._raf = requestAnimationFrame(step);
      };
      this._raf = requestAnimationFrame(step);
    },
    /* pick a bird for this dish */
    pickBird: function (b) {
      var v = this.v, fid = this.food(), f = FOODS[fid], D = this.data(), R = this.run();
      if (!v || v.stage !== 'birds' || !BIRDS[b]) return;
      if (b !== f.bird) {
        v.wrong[b] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not that one: ' + (/^[AEIOU]/.test(BIRDS[b].name) ? 'an ' : 'a ') + BIRDS[b].name + ' has ' + BIRDS[b].beak + '. Look again at what worked on this dish.');
        this.render();
        return;
      }
      var msg = 'Yes! ' + BIRDS[b].facts.join(' ');
      if (!D.got[b]) {
        D.got[b] = 1;
        GG.Save.data.sparkles += PAY_BIRD;
        if (GG.UI.refreshHud) GG.UI.refreshHud();
        if (GG.Sfx.coin) GG.Sfx.coin();
        msg += ' A new bird! \u2726 +' + PAY_BIRD;
      } else if (GG.Sfx.click) GG.Sfx.click();
      v.stage = 'fact'; v.bird = b;
      if (R.i >= R.order.length - 1) msg += this.allDone();
      GG.Save.save();
      this.say(msg);
      this.render();
    },
    /* the last dish: the whole buffet is done */
    allDone: function () {
      var D = this.data(), R = this.run(), pay = 0, out = ' That is all six birds fed!';
      R.done = true; R.fin = true;
      if (!D.rounds) pay = PAY_ALL;
      else if (D.day !== day()) pay = PAY_DAY;
      D.rounds++;
      if (pay) {
        D.day = day();
        GG.Save.data.sparkles += pay;
        if (GG.UI.refreshHud) GG.UI.refreshHud();
        if (GG.Sfx.coin) GG.Sfx.coin();
        out += (D.rounds === 1 ? ' Your first whole buffet! ' : ' ') + '\u2726 +' + pay;
      }
      return out;
    },
    next: function () {
      var v = this.v, R = this.run();
      if (!v || v.stage !== 'fact') return;
      if (R.done) { this.close(); GG.UI.close('screen-beaks'); return; }
      R.i++;
      this.v = { stage: 'try', tried: {}, anim: null, wrong: {}, t0: Date.now() };
      this.say(this.intro());
      this.render();
    },
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var $ = GG.$, self = this, fid = this.food(), f = FOODS[fid], R = this.run();
      var tools = $('bk-tools');
      if (tools) {
        while (tools.firstChild) tools.removeChild(tools.firstChild);
        TOOLS.forEach(function (t) {
          var b = GG.el('button', 'btn' + (v.tried[t.id] != null ? ' tried' : ''));
          b.appendChild(self.mini(function (c) { c.rotate(0.5); drawTool(c, t.id); }, 0.62));
          b.appendChild(GG.el('b', '', t.name));
          if (v.anim || v.stage === 'fact') b.disabled = true;
          b.addEventListener('click', function () { self.tryTool(t.id); });
          tools.appendChild(b);
        });
      }
      var th = $('bk-toolhead');
      if (th) th.textContent = v.stage === 'fact' ? 'The tools' : 'Try a tool';
      var birds = $('bk-birds');
      if (birds) {
        while (birds.firstChild) birds.removeChild(birds.firstChild);
        birds.classList.toggle('hidden', v.stage !== 'birds');
        if (v.stage === 'birds') R.choices[fid].forEach(function (b) {
          var e = GG.el('button', 'btn' + (v.wrong[b] ? ' wrong' : ''));
          e.appendChild(self.mini(function (c) { c.translate(-8, -2); drawHead(c, b, 0.72); }, 1));
          e.appendChild(GG.el('b', '', BIRDS[b].name));
          if (v.wrong[b]) e.disabled = true;
          e.addEventListener('click', function () { self.pickBird(b); });
          birds.appendChild(e);
        });
      }
      var acts = $('bk-acts');
      if (acts) {
        while (acts.firstChild) acts.removeChild(acts.firstChild);
        if (v.stage === 'fact') {
          var nb = GG.el('button', 'btn primary', R.done ? 'Back to the garden' : 'Next dish');
          nb.addEventListener('click', function () { self.next(); });
          acts.appendChild(nb);
        }
      }
      var D = this.data(), n = Object.keys(D.got).length;
      var note = $('bk-note');
      if (note) note.textContent = 'Birds matched: ' + n + ' of 6' + (D.rounds ? ' \u00b7 whole buffets: ' + D.rounds : '') + '. The dishes come in a new order every day.';
      var fl = $('bk-facts');
      if (fl && !fl.children.length) GG.BEAK_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
      this.draw();
    },
    mini: function (fn, S) {
      var cv = document.createElement('canvas'), dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(44 * dpr); cv.height = Math.round(44 * dpr);
      cv.style.width = '44px'; cv.style.height = '44px';
      var c = cv.getContext('2d');
      if (c) { c.setTransform(S * dpr, 0, 0, S * dpr, 22 * dpr, 22 * dpr); fn(c); }
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('bk-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var R = this.run(), fid = this.food(), f = FOODS[fid], t = (Date.now() - v.t0) / 1000;
      /* the checked cloth */
      c.fillStyle = '#f8f2e6'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(214,72,72,0.13)';
      for (var gx = 0; gx < CW; gx += 30) for (var gy = 0; gy < CH; gy += 30) if (((gx + gy) / 30) % 2 === 0) c.fillRect(gx, gy, 30, 30);
      /* which dish */
      c.fillStyle = '#4a4a44'; c.font = 'bold 16px Nunito, sans-serif'; c.textAlign = 'left';
      c.fillText('Dish ' + (R.i + 1) + ' of 6: ' + f.name, 16, 28);
      for (i = 0; i < 6; i++) {
        var dx = CW - 120 + i * 18;
        c.fillStyle = i < R.i || (i === R.i && v.stage === 'fact') ? '#5aa84a' : i === R.i ? '#f0c040' : 'rgba(0,0,0,0.15)';
        c.beginPath(); c.arc(dx, 22, 6, 0, TAU); c.fill();
      }
      /* how much the best try so far took from the dish */
      var most = 0, top = 0;
      for (var k in v.tried) most = Math.max(most, v.tried[k]);
      for (var k2 in f.tries) top = Math.max(top, f.tries[k2][0]);
      var got = v.stage === 'fact' ? 1 : top ? Math.min(1, most / top) * 0.7 : 0;
      if (fid === 'fish') got = v.tried.tongs ? 1 : 0;
      drawFood(c, fid, t, got);
      /* the right-hand side: the results, or the bird */
      c.fillStyle = 'rgba(255,255,255,0.88)';
      c.beginPath();
      if (c.roundRect) c.roundRect(PANEL.x, PANEL.y, PANEL.w, PANEL.h, 14); else c.rect(PANEL.x, PANEL.y, PANEL.w, PANEL.h);
      c.fill();
      if (v.stage === 'fact' && v.bird) {
        c.save(); c.translate(PANEL.x + PANEL.w / 2 - 20, PANEL.y + 120); drawHead(c, v.bird, 2.3); c.restore();
        c.fillStyle = '#4a4a44'; c.textAlign = 'center'; c.font = 'bold 18px Nunito, sans-serif';
        c.fillText(BIRDS[v.bird].name, PANEL.x + PANEL.w / 2, PANEL.y + PANEL.h - 44);
        c.font = '13px Nunito, sans-serif'; c.fillStyle = '#5a5a52';
        c.fillText(fid === 'cone' ? 'Better than any tool in the jar!' : 'A beak that works like ' + BIRDS[v.bird].like, PANEL.x + PANEL.w / 2, PANEL.y + PANEL.h - 22);
      } else {
        c.fillStyle = '#4a4a44'; c.textAlign = 'left'; c.font = 'bold 14px Nunito, sans-serif';
        c.fillText('What each tool got', PANEL.x + 14, PANEL.y + 24);
        for (i = 0; i < TOOLS.length; i++) {
          var T = TOOLS[i], ry = PANEL.y + 48 + i * 46, n = v.tried[T.id];
          c.save(); c.translate(PANEL.x + 24, ry + 14); c.rotate(0.5); c.scale(0.55, 0.55);
          c.globalAlpha = n == null ? 0.4 : 1; drawTool(c, T.id); c.restore();
          c.fillStyle = n == null ? '#9a9a90' : '#4a4a44'; c.font = 'bold 13px Nunito, sans-serif';
          c.fillText(T.name, PANEL.x + 46, ry + 8);
          c.fillStyle = 'rgba(0,0,0,0.08)'; c.fillRect(PANEL.x + 46, ry + 15, 150, 12);
          if (n != null) {
            c.fillStyle = f.best === T.id ? '#5aa84a' : '#e0a040';
            c.fillRect(PANEL.x + 46, ry + 15, top ? Math.max(3, 150 * n / top) : 3, 12);
          }
          c.fillStyle = '#4a4a44'; c.font = 'bold 14px Nunito, sans-serif'; c.textAlign = 'right';
          c.fillText(n == null ? '?' : String(n), PANEL.x + PANEL.w - 14, ry + 26);
          c.textAlign = 'left';
        }
      }
      /* a tool at work */
      var A = v.anim;
      if (A) {
        var p = Math.min(1, (Date.now() - A.t0) / 1000 / ANIM), H = f.hit, res = f.tries[A.tool][0];
        var from = { x: PANEL.x - 30, y: 70 }, tx, ty, wig = 0;
        if (p < 0.35) { var e = p / 0.35; tx = from.x + (H.x - from.x) * e; ty = from.y + (H.y - 30 - from.y) * e; }
        else if (p < 0.7) { tx = H.x; ty = H.y - 30; wig = Math.sin((p - 0.35) * 40) * 6; }
        else { var e2 = (p - 0.7) / 0.3; tx = H.x + (from.x - H.x) * e2; ty = H.y - 30 + (from.y - H.y + 30) * e2; }
        c.save(); c.translate(tx + wig, ty + Math.abs(wig) * 0.5); c.scale(1.8, 1.8); drawTool(c, A.tool); c.restore();
        /* what it gets, flying up */
        if (res > 0 && p >= 0.45) {
          var q2 = Math.min(1, (p - 0.45) / 0.5);
          for (i = 0; i < Math.min(res, 8); i++) {
            var ix = H.x + (i - 3.5) * 8, iy = H.y - 10 - q2 * (40 + i * 6);
            c.fillStyle = 'rgba(255,240,170,' + (1 - q2 * 0.6).toFixed(2) + ')';
            c.beginPath(); c.arc(ix, iy, 3.2, 0, TAU); c.fill();
          }
        }
      }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-beaks"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
