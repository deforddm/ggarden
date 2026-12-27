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

  GG.VERSION = '1.281.0';

  GG.CHANGELOG = [
    {
      v: '1.281.0', title: 'Crest, trough, wavelength or amplitude?',
      lines: [
        'A new wave board stands near the house. Every wave has the same parts: the crest is its top and the trough its bottom, the wavelength is from one crest to the next, and the amplitude is how high it rises from its middle line.',
        'Each day it has three cards out of twelve, like a wave’s lowest point, a toy spring shaken up and down, waves in a storm or a louder sound. Say which part of a wave each is about.',
        'Then watch the board draw its wave and show that part in gold. There is a question about waves each day too, and its facts go in your notebook under Light and sound.'
      ]
    },
    {
      v: '1.280.1', title: 'Quicker moon and machine cards',
      lines: [
        'The moon phase card drew its whole night sky again every moment, even under the view from far above. Now its sky and that view are painted once and copied, so it does about a quarter of the work.',
        'The simple machines card’s skies and shelf are painted once too, and only the machine that moves is drawn each moment.',
        'Five clues in the keys were squeezed to fit, like ‘Earth’s shadow on the Moon’ at the eclipse board. They are shorter now, like ‘In Earth’s shadow’, so their letters are not squashed.',
        'The What’s new card keeps only the names of versions 1.278.0 and 1.278.1.'
      ]
    },
    {
      v: '1.280.0', title: 'Mixing light or mixing paint?',
      lines: [
        'A new colour mixing board stands near the house. Light and paint mix in opposite ways. The primary colours of light are red, green and blue, and together they make white. For paint and ink they are cyan, magenta and yellow, and together they make nearly black.',
        'Each day it has three cards out of twelve, like red and green making yellow, cyan and yellow making green, a TV screen or a colour printer. Say whether each is about mixing light or mixing paint.',
        'Then watch them mix: spotlights grow brighter where they overlap on black, and blobs of paint grow darker on white paper. There is a question about colours each day too, and its facts go in your notebook under Light and sound.'
      ]
    },
    {
      v: '1.279.1', title: 'A tidier notebook, part six',
      lines: [
        'Shapes and numbers had 22 pages in your science notebook, as many as any topic. Now it is two.',
        'Shapes and measures has the 12 pages about shapes, angles, measuring, time and maps. Numbers and data, just after it, has the 10 about numbers, fractions, charts, chances and averages.',
        'The What’s new card keeps only the names of versions 1.277.0 and 1.277.1.'
      ]
    },
    {
      v: '1.279.0', title: 'Balanced or unbalanced?',
      lines: [
        'A new force arrow board stands near the house. When two forces are the same size but push opposite ways, they are balanced: they cancel out, and speed stays the same. When one is bigger, they are unbalanced, and something speeds up, slows down or changes the way it is going.',
        'Each day it has three cards out of twelve, like a boat floating on a lake, a skydiver falling at one speed, a plane racing for take-off or a parachute opening. Say whether the forces on each are balanced or unbalanced.',
        'Then watch a little cart: two equal arrows and it rolls on steadily, or one bigger arrow and it speeds up. There is a question about forces each day too, and its facts go in your notebook under Forces and magnets.'
      ]
    }
  ].concat([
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
