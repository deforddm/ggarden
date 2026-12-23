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

  GG.VERSION = '1.236.0';

  GG.CHANGELOG = [
    {
      v: '1.236.0', title: 'Certain, possible or impossible?',
      lines: [
        'A new chances board stands east of the house. Probability is how likely something is to happen, from 0 to 1. Something impossible is 0, something certain is 1, and anything that might happen is in between.',
        'Each day three of twelve cards come up, from rolling a dice and tossing a coin to picking a marble from a bag or a heart from a pack of cards. Say whether each is certain, possible or impossible, and watch a gold marker slide to its place on the line.'
      ]
    },
    {
      v: '1.235.1', title: 'A smoother title, part two',
      lines: [
        'While the title shows, the game works out far spots for the tables a few milliseconds at a time, and looks at the clock now and then to know when to stop. Out in the widest rings it used to look only after every 32 spots, and a run of slow ones could carry a moment on to about 7 milliseconds.',
        'Now it looks after every 8 spots everywhere, so each moment stops close to its time, and every answer, and every table’s place, is just as before. And the What’s new card now keeps only the names of versions 1.233.0 and 1.233.1.'
      ]
    },
    {
      v: '1.235.0', title: 'Bar chart, line graph or pie chart?',
      lines: [
        'A new charts board stands east of the house. A chart shows numbers as a picture. A bar chart compares groups, a line graph shows a change over time, and a pie chart shows the parts of a whole.',
        'Each day three of twelve cards come up, from four friends\u2019 heights and a bookcase to a warm day, a growing sunflower, a whole day and a bag of marbles. Say which chart suits each, and watch the board draw it.'
      ]
    },
    {
      v: '1.234.1', title: 'A smoother title',
      lines: [
        'While the title shows, the game works out ahead where the far tables can stand, a few milliseconds at a time. The slowest of those moments were the ones that lay out each wide ring of spots round the house, up to 11 milliseconds, long enough for the picture to skip.',
        'Now the widest rings are laid out in about half the time, with every spot in the very same order, so every table stands exactly where it did. And the What\u2019s new card now keeps only the names of versions 1.232.0 and 1.232.1.'
      ]
    },
    {
      v: '1.234.0', title: 'Perimeter, area or volume?',
      lines: [
        'A new measuring jobs board stands east of the house. Different jobs need different measures. The perimeter is the distance all the way round, the area is the surface something covers, and the volume is the space inside it.',
        'Each day three of twelve jobs come up, from a garden fence and a picture frame to a new carpet, a lawn, a sandpit and a removal van. Say what each job needs, and watch the board trace round a rectangle, cover it in squares or fill a box with cubes.'
      ]
    }
  ].concat([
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
