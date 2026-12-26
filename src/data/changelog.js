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

  GG.VERSION = '1.266.0';

  GG.CHANGELOG = [
    {
      v: '1.266.0', title: 'Stalactite, stalagmite or column?',
      lines: [
        'A new cave board stands in the snowy pine woods, north of the house, not far away. In a limestone cave, dripping water leaves stone behind, drop by drop. Some shapes hang from the ceiling, some build up from the floor, and some join the two together.',
        'Each day it has three cards out of twelve, like a hollow soda straw, a mound where the drops land, or a stone post from floor to ceiling. Say which shape each one is.',
        'Then watch: the one that hangs from the ceiling glows gold while drops fall from its tip, the one on the floor glows gold while drops land on it, or the column glows gold from top to bottom. There is a question about caves each day too.'
      ]
    },
    {
      v: '1.265.1', title: 'Answers left for you to find',
      lines: [
        'A few cards said their own answer in their words, like a violin ‘played by drawing a bow across its strings’ at the orchestra board, or a card called ‘A meteor shower’ at the meteor board.',
        'Now 21 of those cards leave the answer for you to work out. Five stay as they were, because the name is what the card teaches, like half past on the fractions clock.',
        'The What’s new card keeps only the names of versions 1.263.0 and 1.263.1.'
      ]
    },
    {
      v: '1.265.0', title: 'Petal, stamen or pistil?',
      lines: [
        'A new flower board stands in the meadow, north of the house, not far away. A flower has parts with different jobs: the petals draw in pollinators, the stamens make the pollen, and the pistil in the middle is where the seeds develop.',
        'Each day it has three cards out of twelve, like a landing pad for a bee, the anther that makes the pollen, or the sticky stigma that catches it. Say which part of the flower each card is about.',
        'Then watch: that part of the cut-open flower glows gold, while specks of pollen float off the stamens, or a seed swells in the ovary. There is a question about flowers each day too.'
      ]
    },
    {
      v: '1.264.1', title: 'Facts that stay true, part four',
      lines: [
        'The Curiosity card on the spacecraft board said that Curiosity drives across Mars, which will stop being true one day. Now it says that Curiosity touched down on Mars in 2012 to drive across it.',
        'Every card was checked to make sure the answer it gives is its own kind, and every daily question to make sure its answer matches what it explains, and all were right.',
        'The What’s new card keeps only the names of versions 1.262.0 and 1.262.1.'
      ]
    },
    {
      v: '1.264.0', title: 'Jupiter, Saturn or Uranus?',
      lines: [
        'A new moon board stands in the meadow, north of the house, not far away. The giant planets have many moons, and each moon is a world of its own.',
        'Each day it has three cards out of twelve, like Io, the most volcanic world in the solar system, Titan, with its lakes of liquid methane, or Umbriel, the darkest of Uranus’s big moons. Say whose moon each one is.',
        'Then watch: a gold planet comes out in the middle of the board, banded Jupiter, ringed Saturn or Uranus on its side, with the little moon going round it. There is a question about moons each day too.'
      ]
    }
  ].concat([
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
