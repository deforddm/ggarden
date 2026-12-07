/* Guin's Garden - v1.33: rock hounding.

   Every day a few interesting rocks lie about the rocky places of the
   island, each one twinkling where it waits. She picks one up, tries the
   tools in her kit on it (a hand lens, a lamp, a scratch test, a streak
   tile, a magnet, a drop of vinegar and a bowl of water), works out what it
   is, draws it in her Rock Book, and puts it back where she found it.

   Every test result and fact here was checked:
   - geology.com (basalt, obsidian, pumice, igneous rocks, magnetite,
     hematite, muscovite, agate, the streak test, the Mohs scale, fool's gold)
   - University of Minnesota "Common Minerals" (quartz, calcite, gypsum,
     pyrite), University of Waterloo Earth Sciences Museum (calcite,
     limestone and marble), Amethyst Galleries (obsidian)
   - USGS (the Big Obsidian Flow at Newberry; Mount Mazama and Crater Lake),
     National Park Service (columnar jointing; gypsum at White Sands),
     PBS NOVA (Ice Age flood erratics carried in icebergs)
   - Washington State Legislature (the state gem) and Washington State
     Parks (Ginkgo Petrified Forest); Oregon Encyclopedia (the state rock);
     Rock & Gem magazine and Wikipedia (thundereggs, jasper, basalt's
     minerals, obsidian); Live Science (quartz watches); Travel Oregon
     (agate hunting).
   Hardness numbers for everyday things vary a little from guide to guide,
   so the kit's numbers are given as "about".

   look:  what the hand lens shows.
   light: [does light come through, what she sees]
   scratch: [nail, copper, steel] scratches it? and what she sees
   streak: [colour of the streak or null, what she sees]
   magnet, vinegar, water: [yes/no, what she sees]  (water: yes = floats)
   tell:  what gives it away, shown when she picks the wrong rock.
   alike: the rocks most easily mixed up with it, for the choices. */
(function (GG) {
  'use strict';

  GG.ROCK_KIT = [
    { id: 'lens', name: 'Hand lens', verb: 'Look closely' },
    { id: 'light', name: 'Lamp', verb: 'Shine light' },
    { id: 'scratch', name: 'Scratch', verb: 'Scratch test' },
    { id: 'streak', name: 'Streak tile', verb: 'Streak test' },
    { id: 'magnet', name: 'Magnet', verb: 'Try a magnet' },
    { id: 'vinegar', name: 'Vinegar', verb: 'One drop' },
    { id: 'water', name: 'Water', verb: 'Into water' }
  ];

  var NOPE = 'Nothing happens. No fizz at all.';
  var SINKS = 'It sinks straight to the bottom.';
  var NOMAG = 'The magnet does not stick.';

  GG.ROCKS = {
    basalt: {
      name: 'Basalt', kind: 'rock',
      look: 'Dark grey to black, and so fine-grained that you cannot see its crystals even with the lens. Some pieces have little round holes where gas bubbles were trapped.',
      light: [false, 'No light comes through.'],
      scratch: [[0, 0, 0], 'Not your fingernail, not the copper, and the steel nail hardly marks it.'],
      streak: [null, 'Hardly any mark. Streak tests work best on single minerals, and basalt is a rock made of many tiny ones.'],
      magnet: [false, NOMAG + ' Basalt does have tiny specks of magnetite in it, but not enough to hold a magnet.'],
      vinegar: [false, NOPE],
      water: [false, SINKS],
      tell: 'Dark, heavy and so fine-grained you cannot see its crystals. It does not stick to a magnet or fizz.',
      facts: [
        'Basalt forms when runny lava cools quickly on the surface, too fast for big crystals to grow.',
        'Most of the ocean floor is made of basalt.',
        'In the Columbia River country of Washington and Oregon, more than 300 basalt lava flows are stacked up, as much as 6,000 feet thick.',
        'When a thick lava flow cools, it shrinks and cracks into tall columns. Most have six sides, but they can have anywhere from three to seven.'
      ],
      alike: ['obsidian', 'magnetite', 'granite']
    },
    obsidian: {
      name: 'Obsidian', kind: 'rock',
      look: 'Shiny black glass, with no grains or crystals at all. Where it has broken, the edge curves like the inside of a seashell.',
      light: [true, 'A little light glows through its thinnest edges.'],
      scratch: [[0, 0, 1], 'Not your fingernail or the copper. The steel nail can just scratch it: they are about equally hard, around 5½.'],
      streak: ['#f4f2ee', 'A white streak.'],
      magnet: [false, NOMAG],
      vinegar: [false, NOPE],
      water: [false, SINKS],
      tell: 'Black glass that breaks with smooth, curved edges, like a shell.',
      warn: 'A broken edge of obsidian is as sharp as broken glass. Hold it by its smooth sides.',
      facts: [
        'Obsidian is volcanic glass. The lava cooled so fast that no crystals had time to form.',
        'Its broken edges can be thinner and sharper than the best surgical steel. People made knives and arrowheads from it, and some surgeons still use obsidian scalpels today.',
        'At Newberry Volcano in Oregon there is a whole field of it, the Big Obsidian Flow, from an eruption about 1,300 years ago. A trail lets you walk across it.'
      ],
      alike: ['basalt', 'pumice', 'magnetite']
    },
    pumice: {
      name: 'Pumice', kind: 'rock',
      look: 'Pale grey and full of tiny holes, like a stone sponge. It feels very light for its size.',
      light: [false, 'No light comes through.'],
      scratch: [[0, 1, 1], 'Your fingernail does nothing. Scrape it with the copper or the nail and the thin glass walls between its holes crumble into grit.'],
      streak: ['#f1efe8', 'Just a little white grit.'],
      magnet: [false, NOMAG],
      vinegar: [false, NOPE],
      water: [true, 'It floats! Its holes are full of trapped gas. Pumice can float for months, even years, before water seeps in and it sinks.'],
      tell: 'Light and pale, full of holes, and it floats on water.',
      facts: [
        'Pumice is made in explosive eruptions, when frothy, gassy lava cools so fast that its bubbles are trapped in glass.',
        'About 7,700 years ago Mount Mazama in Oregon erupted and fell in on itself. The great hole it left holds Crater Lake, and the valleys around it filled with up to 300 feet of pumice and ash.',
        'People rub rough skin off their feet with pumice stones, and some gritty hand soaps have ground pumice in them.'
      ],
      alike: ['obsidian', 'basalt', 'gypsum']
    },
    granite: {
      name: 'Granite', kind: 'rock',
      look: 'Speckled all over with grains big enough to see: glassy grey quartz, pink or white feldspar, and little black flakes of mica.',
      light: [false, 'No light comes through.'],
      scratch: [[0, 0, 0], 'The grey and pink grains are too hard for the steel nail, but the shiny black flakes scratch easily.'],
      streak: [null, 'No single colour. Each kind of grain in it is a different mineral.'],
      magnet: [false, NOMAG],
      vinegar: [false, NOPE],
      water: [false, SINKS],
      tell: 'Speckled with grains big enough to see: grey, pink or white, and black.',
      facts: [
        'Granite forms from magma that cools slowly, deep underground. Cooling slowly gives the crystals time to grow big.',
        'It is made mostly of three minerals: quartz, feldspar and mica.',
        'A big boulder sitting far from any rock like it is called an erratic. In the Ice Age floods, some rode to Washington and Oregon inside icebergs, and were left behind when the ice melted.'
      ],
      alike: ['basalt', 'quartz', 'mica']
    },
    quartz: {
      name: 'Quartz', kind: 'mineral',
      look: 'Glassy, and clear, milky white or smoky grey. Its crystals have six sides and a pointed tip.',
      light: [true, 'Light shines right through clear quartz, and glows inside milky quartz.'],
      scratch: [[0, 0, 0], 'Nothing in your kit scratches it. Quartz is a 7, harder than glass and most metals.'],
      streak: [null, 'No coloured streak. Quartz is harder than the tile.'],
      magnet: [false, NOMAG],
      vinegar: [false, NOPE],
      water: [false, SINKS],
      tell: 'Glassy, six-sided crystals that nothing in your kit can scratch.',
      facts: [
        'Quartz is one of the most common minerals on Earth, because wind, rain and sun hardly change it.',
        'A quartz watch has a tiny quartz tuning fork inside. Electricity makes it wiggle more than 32,000 times a second, and the watch turns the wiggles into seconds.',
        'Up to a quarter of a piece of granite can be quartz.'
      ],
      alike: ['calcite', 'gypsum', 'agate']
    },
    calcite: {
      name: 'Calcite', kind: 'mineral',
      look: 'White to clear, with flat, shiny sides. It breaks into slanted boxes, like a squashed brick.',
      light: [true, 'Light comes through. Look at a line through a clear piece and you see two lines!'],
      scratch: [[0, 1, 1], 'Your fingernail cannot scratch it. The copper just can, and the steel nail scratches it easily. Calcite is a 3.'],
      streak: ['#f6f6f2', 'A white streak.'],
      magnet: [false, NOMAG],
      vinegar: [true, 'It fizzes! Tiny bubbles of carbon dioxide gas rise from it.'],
      water: [false, SINKS],
      tell: 'Soft enough for the nail to scratch, and it fizzes in vinegar.',
      facts: [
        'Limestone and marble are made of calcite.',
        'The stalactites hanging in limestone caves are calcite, left drip by drip by water. The lava tube on Cloudtop Ridge has none, because it is made of lava, not limestone.',
        'Clams, oysters and snails build their shells from the same stuff as calcite: calcium carbonate.'
      ],
      alike: ['quartz', 'gypsum', 'mica']
    },
    mica: {
      name: 'Mica', kind: 'mineral',
      look: 'Shiny flakes stacked like the pages of a book. You can peel off sheets thinner than paper.',
      light: [true, 'A thin sheet is clear enough to see through.'],
      scratch: [[0, 1, 1], 'Your fingernail only just marks it, if at all. The copper and the nail scratch it easily. Mica is about 2½ to 3.'],
      streak: ['#f3f1ea', 'A white streak, with tiny glittery flakes in it.'],
      magnet: [false, NOMAG],
      vinegar: [false, NOPE],
      water: [false, 'A chunk of it sinks.'],
      tell: 'It peels apart into thin, see-through sheets.',
      facts: [
        'Mica can take the heat, so thin sheets of it are used as little windows in wood stoves, ovens and furnaces.',
        'Ground-up mica puts the glitter in some paints, pottery glazes and make-up.',
        'A sheet of mica does not let electricity through, so it is used to keep electricity where it belongs.'
      ],
      alike: ['gypsum', 'pyrite', 'calcite']
    },
    magnetite: {
      name: 'Magnetite', kind: 'mineral',
      look: 'Black and heavy, with a dull metal shine.',
      light: [false, 'No light comes through.'],
      scratch: [[0, 0, 0], 'Not your fingernail and not the copper. The steel nail hardly marks it. Magnetite is about 5 to 6½.'],
      streak: ['#1d1d20', 'A black streak.'],
      magnet: [true, 'It jumps to the magnet! Magnetite is the most strongly magnetic mineral found in nature.'],
      vinegar: [false, NOPE],
      water: [false, SINKS],
      tell: 'Black and heavy, and it jumps to a magnet.',
      facts: [
        'Some beach and river sands are full of grains of magnetite, which makes them black.',
        'Lodestone is magnetite that has become a magnet itself. Hung on a string, it turns to line up with the Earth’s magnetism. In China, lodestones were used as the first compasses more than 2,000 years ago.',
        'Hold a magnet in a little plastic bag over black sand, and the magnetite grains leap up to it.'
      ],
      alike: ['hematite', 'basalt', 'pyrite']
    },
    agate: {
      name: 'Agate', kind: 'mineral',
      look: 'Smooth and waxy, with curving bands of colour, like the rings of a tree.',
      light: [true, 'Hold it up to the light and it glows from inside! Light passes through it.'],
      scratch: [[0, 0, 0], 'Nothing in your kit scratches it. Agate is a 7, as hard as quartz.'],
      streak: [null, 'No coloured streak. Agate is as hard as the tile.'],
      magnet: [false, NOMAG],
      vinegar: [false, NOPE],
      water: [false, SINKS],
      tell: 'Waxy, with curved bands, and light glows through it.',
      facts: [
        'Agate is a kind of quartz, made of crystals far too small to see.',
        'It grows in hollows inside rock. Water carrying silica seeps in and leaves thin layers, one after another. Each band is a record of the water changing.',
        'On the Oregon coast, agate hunters look in wet gravel for the stone that seems to be lit from within.'
      ],
      alike: ['jasper', 'quartz', 'calcite']
    },
    jasper: {
      name: 'Jasper', kind: 'rock',
      look: 'Brick red, yellow or brown, smooth and a little waxy, with blotches and swirls of colour.',
      light: [false, 'No light comes through, not even at a thin edge.'],
      scratch: [[0, 0, 0], 'Nothing in your kit scratches it. Jasper is about 6½ to 7.'],
      streak: [null, 'No coloured streak. Jasper is about as hard as the tile.'],
      magnet: [false, NOMAG],
      vinegar: [false, NOPE],
      water: [false, SINKS],
      tell: 'Hard and smooth like agate, but no light shines through it.',
      facts: [
        'Jasper is made mostly of tiny quartz crystals, just like agate. Light glows through agate, but jasper blocks it.',
        'Its red colour comes from bits of iron in it.',
        'Rockhounds often polish jasper and agate together in a rock tumbler, a little drum that turns rough pebbles shiny.'
      ],
      alike: ['agate', 'hematite', 'petrified']
    },
    petrified: {
      name: 'Petrified Wood', kind: 'fossil',
      look: 'It looks like a piece of a log, with tree rings and bark. But it is cold, heavy stone.',
      light: [false, 'No light comes through this piece.'],
      scratch: [[0, 0, 0], 'Nothing in your kit scratches it. The wood has turned to silica, the stuff quartz is made of.'],
      streak: [null, 'No coloured streak. It is about as hard as the tile.'],
      magnet: [false, NOMAG],
      vinegar: [false, NOPE],
      water: [false, SINKS],
      tell: 'Stone with tree rings and the grain of wood.',
      facts: [
        'Petrified wood is Washington’s state gem, chosen in 1975.',
        'About 15 million years ago, lava buried the logs of a swampy forest near Vantage, Washington. Silica soaked in and slowly took the place of the wood, copying every ring and knot in stone.',
        'Ginkgo trees grew in that old forest, though ginkgoes no longer grow wild in North America.'
      ],
      alike: ['jasper', 'basalt', 'granite']
    },
    thunderegg: {
      name: 'Thunderegg', kind: 'rock',
      look: 'A knobbly brown ball, like a lumpy potato. This one is broken in half, and inside is a star of blue-grey agate!',
      light: [false, 'No light comes through.'],
      scratch: [[0, 0, 0], 'Your fingernail and the copper do nothing. Its skin is tough rock, and the agate inside is as hard as quartz.'],
      streak: [null, 'No colour to go by. Streaks are for single minerals, and a thunderegg is a rock with several inside it.'],
      magnet: [false, NOMAG],
      vinegar: [false, NOPE],
      water: [false, SINKS],
      tell: 'A plain, knobbly ball with an agate star hidden inside.',
      facts: [
        'The thunderegg is Oregon’s state rock, chosen in 1965.',
        'Thundereggs form in rhyolite, a kind of volcanic rock. Water carrying silica seeps in and fills a hollow in the middle with agate, jasper or opal.',
        'The name comes from a Native American story of Thunder Spirits on Mount Hood and Mount Jefferson hurling the stones at each other.'
      ],
      alike: ['agate', 'basalt', 'jasper']
    },
    pyrite: {
      name: 'Pyrite', kind: 'mineral',
      look: 'Shiny and brassy gold, in little cubes with fine lines across their faces.',
      light: [false, 'No light comes through.'],
      scratch: [[0, 0, 0], 'Not even the steel nail. Pyrite is about 6 to 6½. Real gold is so soft a pin dents it.'],
      streak: ['#2c3329', 'A greenish black streak! Real gold leaves a yellow one.'],
      magnet: [false, NOMAG],
      vinegar: [false, NOPE],
      water: [false, SINKS],
      tell: 'Brassy gold cubes that leave a greenish black streak.',
      facts: [
        'People call it fool’s gold. Gold leaves a yellow streak and dents with a pin, but pyrite is hard and leaves a greenish black streak.',
        'Its name comes from the Greek word for fire, because it makes sparks when it is struck against metal.',
        'Striking pyrite was one of the very first ways people started fires.'
      ],
      alike: ['mica', 'magnetite', 'hematite']
    },
    hematite: {
      name: 'Hematite', kind: 'mineral',
      look: 'Silvery grey to black with a metal shine, in round bumps like a bunch of grapes.',
      light: [false, 'No light comes through.'],
      scratch: [[0, 0, 0], 'Not your fingernail and not the copper. The steel nail hardly marks it. Hematite is about 5 to 6½.'],
      streak: ['#8e3a26', 'A red-brown streak, even though the stone is grey!'],
      magnet: [false, NOMAG + ' That is a good way to tell it from magnetite.'],
      vinegar: [false, NOPE],
      water: [false, SINKS],
      tell: 'Grey and shiny, but it always leaves a red-brown streak.',
      facts: [
        'Its name comes from an old Greek word meaning blood red, the colour of its powder.',
        'Hematite is the world’s most important ore of iron.',
        'People painted cave walls with hematite as long as 40,000 years ago, and there is lots of it in the red rocks and soil of Mars.'
      ],
      alike: ['magnetite', 'pyrite', 'jasper']
    },
    gypsum: {
      name: 'Gypsum', kind: 'mineral',
      look: 'Water-clear to white, soft and pearly, in flat blades. Clear crystals like this are called selenite.',
      light: [true, 'Light shines straight through it.'],
      scratch: [[1, 1, 1], 'Your fingernail scratches it! Gypsum is only a 2.'],
      streak: ['#f7f6f1', 'A white streak.'],
      magnet: [false, NOMAG],
      vinegar: [false, 'Nothing happens. No fizz, and that is how to tell it from calcite.'],
      water: [false, 'It sinks. Left in water a long time, gypsum slowly dissolves.'],
      tell: 'So soft your fingernail scratches it, and it does not fizz.',
      facts: [
        'The white dunes of White Sands in New Mexico are made of gypsum sand, the biggest gypsum dunefield in the world.',
        'Drywall, the board many indoor walls are made of, is made from gypsum, and so is plaster of Paris.',
        'In sandy deserts, gypsum crystals can grow around grains of sand into clusters called desert roses.',
        'Selenite comes from the Greek word for the moon, for its soft, pearly shine.'
      ],
      alike: ['calcite', 'quartz', 'mica']
    }
  };

  GG.ROCK_ORDER = ['basalt', 'obsidian', 'pumice', 'granite', 'quartz', 'calcite', 'mica', 'magnetite',
    'agate', 'jasper', 'petrified', 'thunderegg', 'pyrite', 'hematite', 'gypsum'];

  /* which rocks lie about in which places */
  GG.ROCK_PLACES = {
    riverbank: ['basalt', 'quartz', 'agate', 'jasper', 'pumice', 'magnetite'],
    beach: ['agate', 'jasper', 'magnetite', 'quartz', 'pumice'],
    shore: ['basalt', 'magnetite', 'jasper', 'agate'],
    hill: ['quartz', 'calcite', 'pyrite', 'hematite', 'mica', 'granite'],
    mountain: ['granite', 'mica', 'quartz', 'pumice', 'pyrite', 'calcite'],
    tundra: ['granite', 'quartz', 'mica'],
    badlands: ['basalt', 'petrified', 'agate', 'granite'],
    desert: ['obsidian', 'thunderegg', 'gypsum', 'petrified', 'jasper', 'hematite'],
    mesa: ['basalt', 'obsidian', 'thunderegg']
  };

  GG.ROCK_RULES = [
    'Look first, with the hand lens. Can you see grains, crystals, glass, bubbles or bands?',
    'Scratch test: your fingernail is about 2½, the copper about 3, and the steel nail about 5½. Whatever scratches a rock is harder than it is.',
    'Streak test: rub it on the white tile. The colour of the powder can be different from the colour of the rock!',
    'Shine the lamp behind it. Does any light come through?',
    'A drop of vinegar makes calcite fizz. A magnet grabs magnetite. Pumice floats.',
    'Put each rock back where you found it, so the next rockhound can find it too.'
  ];
})(window.GG = window.GG || {});
