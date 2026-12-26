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

  GG.VERSION = '1.262.0';

  GG.CHANGELOG = [
    {
      v: '1.262.0', title: 'Bark, sapwood or heartwood?',
      lines: [
        'A new trunk board stands in the meadow, south-east of the house, not far away. A tree trunk grows in layers: the bark on the outside, the sapwood that carries water up to the leaves, and the strong, dead heartwood in the middle.',
        'Each day it has three cards out of twelve, like the layer that turns to cork, the tree’s pipeline for water, or the wood that is in many ways as strong as steel. Say whether each is about the bark, the sapwood or the heartwood.',
        'Then watch: the bark round a slice of trunk glows gold, the sapwood glows gold while drops of water rise beside it, or the heartwood glows gold, ring by ring. There is a question about tree trunks each day too.'
      ]
    },
    {
      v: '1.261.1', title: 'Room for more tables',
      lines: [
        'The garden was filling up with tables: after six more, there would have been no place left for a new one, as the world ends not far west of the furthest tables.',
        'Now a new table may stand a little closer still to the tables already there, so the next ones will find places much nearer the house again, and there is room for about 33 more. Every table already in the garden stays just where it is.',
        'The What’s new card keeps only the names of versions 1.259.0 and 1.259.1.'
      ]
    },
    {
      v: '1.261.0', title: 'Seconds, minutes or hours?',
      lines: [
        'A new clock board stands in the snowy pine woods, north-east of the house. Each card shows something that takes a certain time, with a stopwatch showing the number but not what it counts. Sixty seconds make a minute, and sixty minutes make an hour.',
        'Each day it has three cards out of twelve, like light from the Moon, which takes about 1.3 to reach the Earth, sunlight, which takes 43 to reach Jupiter, and the Earth, which spins once in 23.9. Say whether the number counts seconds, minutes or hours.',
        'Then watch: a gold second hand races round the clock, a gold minute hand sweeps round it, or a gold hour hand turns slowly while a gold hourglass runs. There is a question about how long things take each day too.'
      ]
    },
    {
      v: '1.260.1', title: 'Facts that stay true, part three',
      lines: [
        'Four more older facts gave a number that changes, or a record that keeps being broken, and now say what stays true.',
        'The pumpkin card no longer names the heaviest pumpkin ever: the record was broken twice in October 2026. The western pond turtle card says when there were fewer than two hundred left, the moose card gives the year of its count, and the panda card the year of its count of wild pandas.',
        'The What’s new card keeps only the names of versions 1.258.0 and 1.258.1.'
      ]
    },
    {
      v: '1.260.0', title: 'Equator, tropic or polar circle?',
      lines: [
        'A new globe board stands in the desert, north-west of the house. Three kinds of line go round the Earth: the Equator, the middle line at 0 degrees; the two tropics, as far north and south as the Sun is ever right overhead; and the two polar circles, inside which the Sun can stay up all day, or down all day.',
        'Each day it has three cards out of twelve, like the quickest sunsets on Earth, the Sun right overhead at the June solstice, and a line that moves about 15 metres further north every year. Say which line each one is about.',
        'Then watch: a gold Equator runs right round the turning globe, a gold sunbeam lands right overhead on one tropic and then the other, or a little gold Sun circles above the polar circle without setting. There is a question about the lines round the Earth each day too.'
      ]
    }
  ].concat([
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
