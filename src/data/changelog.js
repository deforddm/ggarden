/* What changed, in words Guin can read.

   When the game starts and the saved version is older than this one, the
   "What's new" card appears with everything she has missed since. Add a new
   entry at the TOP whenever you ship, and bump GG.VERSION to match.

   v1.127.1: for the versions before 1.100, only the version and its title
   are kept here, so the What's new card can still list them; what each one
   said is in HISTORY.md, beside the README, and no longer in the game.
   v1.150.1: the same for the versions before 1.130.
   v1.153.1: and for the versions before 1.140.
   v1.155.1: and for the versions before 1.150.
   v1.173.1: and for the versions before 1.160.
   v1.176.1: and for the versions before 1.170.
   v1.189.1: and for the versions before 1.180.
   v1.192.1: and for the versions before 1.190, and those are written
   short, as their version, a space and their title.
   v1.201.1: and for the versions before 1.195.
   v1.205.1: and for the versions before 1.200.
   v1.208.1: and for the versions before 1.205.
   v1.211.1: and for the versions before 1.210.
   v1.213.1: and for the versions before 1.213.
   v1.215.1: and for the versions before 1.215.
   v1.217.1: and for the versions before 1.217.
   v1.224.1: and for the versions before 1.221 (1.217 and 1.218 were cut
   short in v1.222.1).
   v1.225.1: and for the versions before 1.223.
   v1.227.1: and for the versions before 1.225.
   v1.229.1: and for the versions before 1.227. */
(function (GG) {
  'use strict';

  GG.VERSION = '1.354.0';

  GG.CHANGELOG = [
    {
      v: '1.354.0', title: 'Playa, alluvial fan, inselberg or arroyo?',
      lines: [
        'A new table, the drylands board, stands north-west of the house, out on the tundra.',
        'Each day three cards come up, like rocks that slide across the ground pushed by ice and wind, a fan of sand in a crater on Mars, a rock called an island mountain, or a stream bed that is dry most days. Say whether each is about a playa, an alluvial fan, an inselberg or an arroyo.',
        'Then that one comes to life in one of four windows. And there is a question about desert shapes, each day.'
      ]
    },
    {
      v: '1.353.1', title: 'A wind turbine by the gate',
      lines: [
        'Outside the garden fence, just right of the gate, a little wind turbine turns in the wind, faster as it gusts and faster still in a storm.',
        'Stand by it to find out how it makes electricity.'
      ]
    },
    {
      v: '1.353.0', title: 'Hydro, wind, solar or geothermal?',
      lines: [
        'A new table, the power board, stands north-east of the house, in the taiga.',
        'Each day three cards come up, like water rushing down a big pipe, blades shaped like a plane’s wing, a tower of mirrors, or steam from 3 kilometres underground. Say whether each is about hydropower, wind power, solar power or geothermal power.',
        'Then that one comes to life in one of four windows. And there is a question about making electricity, each day.'
      ]
    },
    {
      v: '1.352.1', title: 'A meteorite slice for your home',
      lines: [
        'In Decorate my home, under Things, there is a polished slice of a stony-iron meteorite, with olive-green crystals set in shiny metal.',
        'Every few seconds a glint of light crosses it, and the green crystals shine.'
      ]
    },
    {
      v: '1.352.0', title: 'Chondrite, achondrite, iron or stony-iron?',
      lines: [
        'A new table, the meteorites board, stands north-east of the house, out on the tundra.',
        'Each day three cards come up, like tiny round grains found in no rock made on Earth, a stone from Mars, a criss-cross pattern in metal, or green crystals set in silver. Say whether each is about a chondrite, an achondrite, an iron meteorite or a stony-iron.',
        'Then that one comes to life in one of four windows. And there is a question about meteorites, each day.'
      ]
    }
  ].concat([
    '1.351.1 Cat ears to wear',
    '1.351.0 Lion, tiger, cheetah or clouded leopard?',
    '1.350.1 A reed raft on the pond',
    '1.350.0 Baikal, Superior, Titicaca or Victoria?',
    '1.349.1 A counting frame for your home',
    '1.349.0 Abacus, Napier’s rods, slide rule or calculator?',
    '1.348.1 A sundial by the gate',
    '1.348.0 Metre, kilogram, second or candela?',
    '1.347.1 A model lighthouse for your home',
    '1.347.0 Lens, flash pattern, daymark or fog signal?',
    '1.346.1 The breeze on the beach',
    '1.346.0 Sea, land, valley or mountain breeze?',
    '1.345.1 Sweet dreams',
    '1.345.0 Stage 1, stage 2, deep sleep or REM?',
    '1.344.1 How to play: sleep and storms',
    '1.344.0 Lift, weight, thrust or drag?',
    '1.343.1 Lightning at your window',
    '1.343.0 King, gentoo, chinstrap or macaroni?',
    '1.342.1 The weather at your window',
    '1.342.0 Drumlin, esker, kettle or erratic?',
    '1.341.1 Thunder and lightning',
    '1.341.0 Ground strike, sprite, blue jet or elf?',
    '1.340.1 A tall ship at sea',
    '1.340.0 Challenger, Trieste, Alvin or Argo?',
    '1.339.1 A sand timer for your home',
    '1.339.0 Black, green, pink or white sand?',
    '1.338.1 A smaller copy in Claude',
    '1.338.0 Triangular, cube, Fibonacci or doubling?',
    '1.337.1 A seal at sea',
    '1.337.0 True seal, sea lion, fur seal or walrus?',
    '1.336.1 A good night’s sleep and a clearer map',
    '1.336.0 Pituitary, thyroid, adrenal or pineal?',
    '1.335.1 Your walks, counted in paces',
    '1.335.0 Cubit, hand, foot or pace?',
    '1.334.1 A weather house for your home',
    '1.334.0 Hottest, coldest, wettest or windiest?',
    '1.333.1 A lava lamp for your home',
    '1.333.0 Caldera, lava tube, volcanic neck or columns?',
    '1.332.1 A ship in a bottle',
    '1.332.0 Sargasso, Mediterranean, Red or Black Sea?',
    '1.331.1 Your globe turns',
    '1.331.0 Wegener, Anning, Hutton or Lehmann?',
    '1.330.1 New things show in your shop',
    '1.330.0 Franklin, Volta, Faraday or Edison?',
    '1.329.1 Your days, written the old ways',
    '1.329.0 Egyptian, Babylonian, Maya or Hindu-Arabic?',
    '1.328.1 A snow globe for your home',
    '1.328.0 Polar bear, panda, brown bear or sun bear?',
    '1.327.1 Postcards for your wall',
    '1.327.0 Grand Canyon, Uluru, Ha Long Bay or Mount Fuji?',
    '1.326.1 A telegraph key for your home',
    '1.326.0 Telegraph, telephone, radio or television?',
    '1.325.1 Quicker looks for the newest tables',
    '1.325.0 Fog, dew, frost or rime?',
    '1.324.1 Room for more tables',
    '1.324.0 Angel, Victoria, Iguazu or Niagara Falls?',
    '1.323.1 Take a picture',
    '1.323.0 Normal, reverse or strike-slip fault?',
    '1.322.1 A model solar system for your home',
    '1.322.0 Pluto, Ceres, Eris or Haumea?',
    '1.321.1 Your garden in numbers',
    '1.321.0 Thousand, million, billion or trillion?',
    '1.320.1 A grey whale out at sea',
    '1.320.0 Arctic tern, monarch, grey whale or caribou?',
    '1.319.1 A clock for your home',
    '1.319.0 Sundial, water clock, hourglass or pendulum?',
    '1.318.1 Fireflies for less motion',
    '1.318.0 Beaver, weaver, caddisfly or termite?',
    '1.317.1 Fireflies all together',
    '1.317.0 Firefly, plankton, mushroom or jellyfish?',
    '1.316.1 How to play, with your room',
    '1.316.0 Electric eel, shark, platypus or bumblebee?',
    '1.315.1 Seven new things for your home',
    '1.315.0 Crab, lobster, krill or barnacle?',
    '1.314.1 Your quiz days',
    '1.314.0 Arch, hoodoo, natural bridge or slot canyon?',
    '1.313.1 How to play, with Quiz me',
    '1.313.0 Kelp, seagrass, mangrove or coral reef?',
    '1.312.1 Quiz me on my favourites',
    '1.312.0 Sea ice, iceberg or ice shelf?',
    '1.311.1 Quiz me on a topic',
    '1.311.0 Diamond, ruby, sapphire or emerald?',
    '1.310.1 Quiz me',
    '1.310.0 Blue whale, humpback, orca or beluga?',
    '1.309.1 Only my favourites',
    '1.309.0 Filament, fluorescent, neon or LED?',
    '1.308.1 Open this page',
    '1.308.0 Nile, Amazon, Yangtze or Mississippi?',
    '1.307.1 Another fact',
    '1.307.0 Beach, spit, barrier island or tombolo?',
    '1.306.1 How to play, with favourites',
    '1.306.0 Permian, Triassic, Jurassic or Cretaceous?',
    '1.305.1 Your favourites, marked',
    '1.305.0 Motor, generator, electromagnet or solar cell?',
    '1.304.1 When you last kept a copy',
    '1.304.0 Ostrich, emu, penguin or kiwi?',
    '1.303.1 Keep a copy of your garden',
    '1.303.0 Sinkhole, cave, spring or limestone pavement?',
    '1.302.1 A favourite star on every card',
    '1.302.0 Ape, monkey, lemur or tarsier?',
    '1.301.1 Every page in a topic, told',
    '1.301.0 Add, subtract, multiply or divide?',
    '1.300.1 Favourites on the map',
    '1.300.0 Lustre, streak, cleavage or hardness?',
    '1.299.1 Walk me home',
    '1.299.0 Splash, high, middle or low zone?',
    '1.298.1 Your favourite tables',
    '1.298.0 Volts, amps, watts or ohms?',
    '1.297.1 Quicker trips to far tables',
    '1.297.0 Quadrant I, II, III or IV?',
    '1.296.1 Every page in a topic',
    '1.296.0 Sea star, urchin, sea cucumber or brittle star?',
    '1.295.1 Three more, just for fun',
    '1.295.0 Power station, pylons, substation or poles?',
    '1.294.1 A smaller one-file copy',
    '1.294.0 Reflex, baby reflex or on purpose?',
    '1.293.1 Pick a topic',
    '1.293.0 Spider, scorpion, harvestman or mite?',
    '1.292.1 Surprise me',
    '1.292.0 Convex lens, concave lens or flat glass?',
    '1.291.1 Labels that fit',
    '1.291.0 Blade, vein, stalk or stoma?',
    '1.290.1 Next thing to do on every card',
    '1.290.0 Cap, gills, stem or mycelium?',
    '1.289.1 Next thing to do',
    '1.289.0 Even, multiple of 3, both or neither?',
    '1.288.1 New tables nearer the house',
    '1.288.0 mm, cm, m or km?',
    '1.287.1 The nearest one still to find',
    '1.287.0 No parallel sides, one pair or two?',
    '1.286.1 Esc and Tab on a computer',
    '1.286.0 10%, 25%, 50% or 75%?',
    '1.285.1 Find a page in your notebook',
    '1.285.0 Beetle, butterfly, fly or bee?',
    '1.284.1 Still to find',
    '1.284.0 Rainbow, halo, sun dog or sun pillar?',
    '1.283.1 Go there from your notebook',
    '1.283.0 Alkali metal, halogen or noble gas?',
    '1.282.1 New tables nearer the house',
    '1.282.0 Cube, prism, pyramid or cylinder?',
    '1.281.1 A tidier notebook, part seven',
    '1.281.0 Crest, trough, wavelength or amplitude?',
    '1.280.1 Quicker moon and machine cards',
    '1.280.0 Mixing light or mixing paint?',
    '1.279.1 A tidier notebook, part six',
    '1.279.0 Balanced or unbalanced?',
    '1.278.1 Every card its own name',
    '1.278.0 Celsius, Fahrenheit or Kelvin?',
    '1.277.1 Card names that make you think',
    '1.277.0 Chlorophyll, carotenoid or anthocyanin?',
    '1.276.1 A tidier notebook, part five',
    '1.276.0 Rock, water, air or life?',
    '1.275.1 Little slips put right',
    '1.275.0 Supernova, neutron star or black hole?',
    '1.274.1 Explanations that read well',
    '1.274.0 Add, take away or one letter?',
    '1.273.1 The garden’s own mesa',
    '1.273.0 Key, scale or compass rose?',
    '1.272.1 Two figures in a map dot',
    '1.272.0 Plateau, mesa or butte?',
    '1.271.1 Words that stand out, part two',
    '1.271.0 Cirque, horn or arête?',
    '1.270.1 Words that fit, part four',
    '1.270.0 Hot spring, geyser or mudpot?',
    '1.269.1 Room near the house',
    '1.269.0 Shelf, slope or abyssal plain?',
    '1.268.1 Marbles you can see',
    '1.268.0 Mercury, Venus or Mars?',
    '1.267.1 Sharing helpers',
    '1.267.0 Crescent, linear or star dune?',
    '1.266.1 Facts that agree',
    '1.266.0 Stalactite, stalagmite or column?',
    '1.265.1 Answers left for you to find',
    '1.265.0 Petal, stamen or pistil?',
    '1.264.1 Facts that stay true, part four',
    '1.264.0 Jupiter, Saturn or Uranus?',
    '1.263.1 Fairer questions',
    '1.263.0 Plankton, nekton or benthos?',
    '1.262.1 A look round by night',
    '1.262.0 Bark, sapwood or heartwood?',
    '1.261.1 Room for more tables',
    '1.261.0 Seconds, minutes or hours?',
    '1.260.1 Facts that stay true, part three',
    '1.260.0 Equator, tropic or polar circle?',
    '1.259.1 Facts that stay true, part two',
    '1.259.0 Nucleus, coma or tail?',
    '1.258.1 Words that stand out',
    '1.258.0 Lake, bay or strait?',
    '1.257.1 Quicker card names',
    '1.257.0 Proton, neutron or electron?',
    '1.256.1 Quicker plant, rock, sock and bottle band tables',
    '1.256.0 Rocky planet, gas giant or ice giant?',
    '1.255.1 Quicker squirrel, beak and bottle games',
    '1.255.0 Face, edge or vertex?',
    '1.254.1 Quicker star colour cards',
    '1.254.0 Metal, non-metal or metalloid?',
    '1.253.1 Quicker leaves and prairie grass',
    '1.253.0 Turtle, squamate or crocodilian?',
    '1.252.1 Quicker keys for older tables',
    '1.252.0 Frog, salamander or caecilian?',
    '1.251.1 Quicker keys, ponds and quakes',
    '1.251.0 Jawless, cartilaginous or bony fish?',
    '1.250.1 Room nearer the house',
    '1.250.0 Island, peninsula or isthmus?',
    '1.249.1 Quicker atoms, coral and calendars',
    '1.249.0 Nebula, red giant or white dwarf?',
    '1.248.1 Quicker snow, moss and grass',
    '1.248.0 Radius, diameter or circumference?',
    '1.247.1 Card names that fit',
    '1.247.0 Gastropod, bivalve or cephalopod?',
    '1.246.1 Key clues that fit',
    '1.246.0 Bacteria, virus or fungus?',
    '1.245.1 Smoother soil and bracken',
    '1.245.0 Tenths, hundredths or thousandths?',
    '1.244.1 Key headings that fit',
    '1.244.0 Infrared, visible light or ultraviolet?',
    '1.243.1 Words that fit the picture',
    '1.243.0 Mean, median or mode?',
    '1.242.1 Every look a quick one',
    '1.242.0 Refracting, reflecting or radio telescope?',
    '1.241.1 Quicker looks near the house',
    '1.241.0 Add, take away or double?',
    '1.240.1 Quicker looks for far tables',
    '1.240.0 Orbiter, lander or rover?',
    '1.239.1 Bigger single blocks',
    '1.239.0 Hundreds, tens or ones?',
    '1.238.1 Smoother mountains and galaxies',
    '1.238.0 Positive, negative or zero?',
    '1.237.1 A smoother mountain model',
    '1.237.0 Prime, square or neither?',
    '1.236.1 Room for more tables',
    '1.236.0 Certain, possible or impossible?',
    '1.235.1 A smoother title, part two',
    '1.235.0 Bar chart, line graph or pie chart?',
    '1.234.1 A smoother title',
    '1.234.0 Perimeter, area or volume?',
    '1.233.1 A smaller game, part forty-six',
    '1.233.0 Pentagon, hexagon or octagon?',
    '1.232.1 A smaller game, part forty-five',
    '1.232.0 Slide, turn or flip?',
    '1.231.1 A smoother start',
    '1.231.0 Length, mass or volume?',
    '1.230.1 A smaller game, part forty-four',
    '1.230.0 Half, third or quarter?',
    '1.229.1 A tidier notebook, part four',
    '1.229.0 Parallel, perpendicular or slanting?',
    '1.228.1 Smoother picture cards',
    '1.228.0 Sphere, cylinder or cone?',
    '1.227.1 A smaller game, part forty-three',
    '1.227.0 Acute, right or obtuse?',
    '1.226.1 Bigger words, part ten',
    '1.226.0 Monotreme, marsupial or placental?',
    '1.225.1 A smaller game, part forty-two',
    '1.225.0 Perching, swimming or walking feet?',
    '1.224.1 A smaller game, part forty-one',
    '1.224.0 Bilateral, radial or asymmetrical?',
    '1.223.1 Bigger words, part nine',
    '1.223.0 Equilateral, isosceles or scalene?',
    '1.222.1 A smaller game, part forty',
    '1.222.0 Light, gravity or touch?',
    '1.221.1 Clear ground at the edge of the world',
    '1.221.0 Flat, concave or convex mirror?',
    '1.220.1 Bigger words, part eight',
    '1.220.0 Arch, loop or whorl?',
    '1.219.1 More places for new tables',
    '1.219.0 Shield, composite or cinder cone?',
    '1.218.1 A smaller game, part thirty-nine',
    '1.218.0 Outer, middle or inner ear?',
    '1.217.1 A smaller game, part thirty-eight',
    '1.217.0 Cornea, iris, lens or retina?',
    '1.216.1 A smaller game, part thirty-seven',
    '1.216.0 Through a solid, a liquid or a gas?',
    '1.215.1 A smaller game, part thirty-six',
    '1.215.0 Long, short, flat or irregular?',
    '1.214.1 A smaller game, part thirty-five',
    '1.214.0 Kinetic, gravitational or elastic?',
    '1.213.1 A smaller game, part thirty-four',
    '1.213.0 Element, compound or mixture?',
    '1.212.1 Hints only for new things',
    '1.212.0 Plant cell, animal cell or both?',
    '1.211.1 A smaller game, part thirty-three',
    '1.211.0 Annual, biennial or perennial?',
    '1.210.1 No question asked twice',
    '1.210.0 Reflect, refract or absorb?',
    '1.209.1 Every word checked',
    '1.209.0 Epidermis, dermis or fat layer?',
    '1.208.1 How to say mare',
    '1.208.0 Crater, mare or highland?',
    '1.207.1 A smaller game, part thirty-two',
    '1.207.0 Simple, compound or needles?',
    '1.206.1 Words that fit, part three',
    '1.206.0 Red cell, white cell or platelet?',
    '1.205.1 A smaller game, part thirty-one',
    '1.205.0 Series or parallel circuit?',
    '1.204.1 Smoother animal colours cards',
    '1.204.0 Camouflage, warning colours or mimicry?',
    '1.203.1 Less memory, part six',
    '1.203.0 Core, photosphere or corona?',
    '1.202.1 A tidier notebook, part three',
    '1.202.0 Cerebrum, cerebellum or brain stem?',
    '1.201.1 A smaller game, part thirty',
    '1.201.0 First, second or third class lever?',
    '1.200.1 A smaller game, part twenty-nine',
    '1.200.0 Head, thorax or abdomen?'
  ].map(function (s) { var i = s.indexOf(' '); return { v: s.slice(0, i), title: s.slice(i + 1), lines: [] }; }));

  /* Everything newer than `since`, newest first. */
  GG.changesSince = function (since) {
    if (!since) return [];
    var out = [];
    for (var i = 0; i < GG.CHANGELOG.length; i++) {
      if (GG.cmpVersion(GG.CHANGELOG[i].v, since) > 0) out.push(GG.CHANGELOG[i]);
    }
    return out;
  };

  GG.cmpVersion = function (a, b) {
    var pa = String(a).split('.'), pb = String(b).split('.');
    for (var i = 0; i < 3; i++) {
      var x = parseInt(pa[i] || '0', 10), y = parseInt(pb[i] || '0', 10);
      if (x !== y) return x < y ? -1 : 1;
    }
    return 0;
  };
})(window.GG = window.GG || {});
