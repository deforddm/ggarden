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

  GG.VERSION = '1.290.0';

  GG.CHANGELOG = [
    {
      v: '1.290.0', title: 'Cap, gills, stem or mycelium?',
      lines: [
        'A new mushroom board stands near the house. A mushroom has a cap, gills and a stem, and under the ground is the mycelium, a web of fine threads that is the main body of the fungus.',
        'Each day it has three cards out of twelve, like a red cap with white spots, a cup at the bottom of a stem or a fairy ring on a lawn. Say which part each one is about.',
        'Then watch that part light up on the board. There is a question about mushrooms each day too, and its facts go in your notebook under Plants and fungi.'
      ]
    },
    {
      v: '1.289.1', title: 'Next thing to do',
      lines: [
        'When you have finished a table for today, its card has a Next thing to do button beside Back to the garden.',
        'Tap it and you walk straight to the nearest thing to do that is still waiting for you today.',
        'The What’s new card keeps only the names of versions 1.287.0 and 1.287.1.'
      ]
    },
    {
      v: '1.289.0', title: 'Even, multiple of 3, both or neither?',
      lines: [
        'A new Venn diagram board stands near the house. Its two circles overlap: the left one is for even numbers and the right one for multiples of 3.',
        'Each day it has three cards out of twelve, like the wheels on a bicycle, the legs on a beetle or the hours in a day. Count, then say where the number goes: in one circle, where they overlap, or outside both.',
        'Then watch that part of the diagram light up. There is a question about Venn diagrams each day too, and its facts go in your notebook under Numbers and data.'
      ]
    },
    {
      v: '1.288.1', title: 'New tables nearer the house',
      lines: [
        'The newest tables were starting to stand a long way out. There was still room between the older tables round the house, so the newest ones stand there now.',
        'The unit of length board is in the Sunny Meadow, just west of the house, and the next few tables will find room nearby too. Every older table stays just where it was.',
        'The What’s new card keeps only the names of versions 1.286.0 and 1.286.1.'
      ]
    },
    {
      v: '1.288.0', title: 'mm, cm, m or km?',
      lines: [
        'A new unit of length board stands near the house. Millimetres are for very small things, centimetres for small things, metres for big things and kilometres for long distances.',
        'Each day it has three cards out of twelve, like a ladybird, a new pencil, a big swimming pool or the way to the Moon. Say which unit fits best.',
        'Then watch that unit light up on a ladder of units. There is a question about units of length each day too, and its facts go in your notebook under Shapes and measures.'
      ]
    }
  ].concat([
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
