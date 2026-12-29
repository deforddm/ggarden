/* Guin's Garden - v1.411: Rocket, Flying Scotsman, Mallard or Shinkansen?

   A famous trains board, four trains that made railway history: on the
   left of the card, a picture of something about one of them: Rocket
   (the only engine to finish the Rainhill trials of October 1829, held by
   the Liverpool and Manchester Railway to find out whether engines could
   pull its trains, reaching 30 miles per hour while pulling 13 tons),
   Flying Scotsman (the first steam engine to reach an officially measured
   100 miles per hour, on 30 November 1934; on its tour of Australia it set
   a world record for the longest non-stop run by a steam engine, 422
   miles; often called the most famous steam engine in the world), Mallard
   (126 miles per hour on 3 July 1938, the world speed record for steam
   engines, which still stands; a wooden model a twelfth of its size had
   smoke tests in a wind tunnel; one of six new engines each named after a
   bird) or the Shinkansen (Japan's bullet trains: the first line, from
   Tokyo to Osaka, opened on 1 October 1964, just before the Tokyo
   Olympics; the 500 Series has a front shaped like a kingfisher's beak;
   in 2016 the average delay of a train on JR Central's line was 24
   seconds); on the right, four little windows, where the card's one
   lights up in gold and comes to life: Rocket puffs along the line,
   Flying Scotsman steams by with its tender, Mallard races past in its
   streamlined coat, and a Shinkansen glides by with a mountain behind it.
   Each day three cards come up, one at a time, out of twelve, and she
   says which it is. The transport boards have electric trains and the
   cottage a toy train set, but none on these trains.
   Checked (December 2026):
   - Wikipedia, Rainhill trials: a competition run from 6 to 14 October
     1829 by the Liverpool and Manchester Railway, whose directors held it
     to decide whether locomotives could be used to pull the trains; a
     prize of 500 pounds; ten locomotives were entered, of which five were
     able to compete (Cycloped, Novelty, Perseverance, Rocket and Sans
     Pareil); each had to pull three times its own weight, ten trips,
     equal to 35 miles, at an average of at least ten miles per hour;
     Rocket, designed by George and Robert Stephenson and built by Robert
     Stephenson and Company, was the only one to complete the trials and
     was declared the winner, with a top speed of 30 miles per hour
     hauling 13 tons.
   - Wikipedia, LNER Class A3 4472 Flying Scotsman: built in 1923 at
     Doncaster Works to a design by Sir Nigel Gresley; in 1928 the LNER
     made The Flying Scotsman a non-stop service for the first time, and
     its corridor tender let a new driver and fireman take over while the
     train was moving; on 30 November 1934 the first steam locomotive to
     reach an officially authenticated 100 mph; toured North America from
     1969 to 1972 and Australia in 1988 and 1989, where it set a world
     record for the longest non-stop run by a steam locomotive, 422 miles;
     repainted in LNER apple green; bought by the National Railway Museum
     in 2004; widely called the world's most famous steam locomotive.
   - Wikipedia, LNER Class A4 4468 Mallard: built in 1938 at Doncaster
     Works to a design of Nigel Gresley; on 3 July 1938 it broke the world
     speed record for steam locomotives at 126 mph (203 km/h), down Stoke
     Bank, south of Grantham, and the record still stands; streamlined, its
     shape tested in a wind tunnel, where a wooden one-twelfth scale model
     had smoke tests; painted LNER garter blue with red wheels; the six new
     A4s were each named after a bird, as Gresley liked breeding wild
     birds; kept at the National Railway Museum in York.
   - Wikipedia, Shinkansen: began service on 1 October 1964, between Tokyo
     and Osaka, shortly before the Tokyo Olympics; the name means new main
     line or new trunk line; in English often called the bullet train;
     since 2014 up to 320 km/h on the Tohoku Shinkansen; JR Central
     reported an average delay of 24 seconds a train (2016); the L0 Series
     maglev reached 603 km/h on a test line in 2015; 385.9 million journeys
     in 2024.
   - Wikipedia, 500 Series Shinkansen: its front was shaped like a
     kingfisher's beak, which lowered its energy use and noise; it began
     carrying passengers in March 1997.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.famoustrains = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(46,58,48,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10185;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'roc', name: 'Rocket', short: 'Rocket', secret: 'The oldest of the four' },
    { id: 'fly', name: 'Flying Scotsman', short: 'Scotsman', secret: 'Painted apple green' },
    { id: 'mal', name: 'Mallard', short: 'Mallard', secret: 'Blue, with red wheels' },
    { id: 'shi', name: 'Shinkansen', short: 'Shinkansen', secret: 'Called a bullet train' }
  ];
  var CARDS = [
    { id: 'rainhill', k: 'roc', name: 'Won at Rainhill', ask: 'In October 1829 it was the only engine to finish the Rainhill trials, so it was declared the winner.',
      says: 'Rocket! It was designed by George and Robert Stephenson.' },
    { id: 'contest', k: 'roc', name: 'A railway contest', ask: 'It was built for a contest held by the Liverpool and Manchester Railway, to find out whether engines could pull the railway\u2019s trains.',
      says: 'Rocket! The prize for the winner was 500 pounds.' },
    { id: 'tons13', k: 'roc', name: 'Pulling 13 tons', ask: 'At the trials it reached 30 miles per hour while pulling 13 tons.',
      says: 'Rocket! The trials ran from 6 to 14 October 1829.' },
    { id: 'mph100', k: 'fly', name: 'First to 100 mph', ask: 'On 30 November 1934 it became the first steam engine to reach an officially measured 100 miles per hour.',
      says: 'Flying Scotsman! It was built in 1923, at Doncaster.' },
    { id: 'aussie', k: 'fly', name: '422 miles in one go', ask: 'On a tour of Australia, it set a world record for the longest non-stop run by a steam engine: 422 miles.',
      says: 'Flying Scotsman! It toured Australia in 1988 and 1989.' },
    { id: 'famous', k: 'fly', name: 'Most famous engine', ask: 'Historians and the media often call it the most famous steam engine in the world.',
      says: 'Flying Scotsman! The National Railway Museum bought it in 2004.' },
    { id: 'mph126', k: 'mal', name: '126 mph in 1938', ask: 'On 3 July 1938 it reached 126 miles per hour, a world speed record for steam engines that still stands.',
      says: 'Mallard! It did it going down Stoke Bank, south of Grantham.' },
    { id: 'tunnel', k: 'mal', name: 'A wind tunnel model', ask: 'A wooden model of it, a twelfth of its real size, had smoke blown over it in a wind tunnel, to test its streamlined shape.',
      says: 'Mallard! Its streamlined shape let it pull express trains at high speeds.' },
    { id: 'bird', k: 'mal', name: 'Named after a bird', ask: 'It was one of six new engines each named after a bird, because their designer, Nigel Gresley, liked breeding wild birds.',
      says: 'Mallard! It is kept at the National Railway Museum in York.' },
    { id: 'opened', k: 'shi', name: 'Opened in 1964', ask: 'Its first line, from Tokyo to Osaka, opened on 1 October 1964, just before the Tokyo Olympics.',
      says: 'Shinkansen! Its name means new trunk line in Japanese.' },
    { id: 'kingfish', k: 'shi', name: 'A kingfisher nose', ask: 'One kind has a front shaped like a kingfisher\u2019s beak, which helps it use less energy and make less noise.',
      says: 'Shinkansen! That kind, the 500 Series, began carrying people in 1997.' },
    { id: 'late24', k: 'shi', name: 'Late by 24 seconds', ask: 'In 2016, its trains on one busy line were, on average, only 24 seconds late.',
      says: 'Shinkansen! Since 2014 some of them have run at up to 320 km/h.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'fiveq', q: 'How many engines were able to compete at the Rainhill trials?',
      opts: ['Five', 'Fifty', 'Five hundred'], right: 0,
      why: 'Ten engines were entered, and five were able to compete. Rocket was the only one to finish.' },
    { id: 'prizeq', q: 'What prize was offered to the winner of the Rainhill trials?',
      opts: ['500 pounds', 'A golden crown', 'A free ride for life'], right: 0,
      why: 'A prize of 500 pounds was offered to the winner of the Rainhill trials.' },
    { id: 'hundredq', q: 'On 30 November 1934, what speed did Flying Scotsman become the first steam engine to reach?',
      opts: ['100 miles per hour', '10 miles per hour', '1,000 miles per hour'], right: 0,
      why: 'Flying Scotsman was the first steam engine to reach an officially measured 100 miles per hour.' },
    { id: 'tourq', q: 'Flying Scotsman toured North America from 1969 to 1972. Which country did it tour in 1988 and 1989?',
      opts: ['Australia', 'Antarctica', 'Iceland'], right: 0,
      why: 'Flying Scotsman toured Australia in 1988 and 1989, and set a record there for the longest non-stop run by a steam engine.' },
    { id: 'recordq', q: 'Mallard\u2019s 1938 speed record still stands for which kind of engine?',
      opts: ['Steam engines', 'Space rockets', 'Clockwork toys'], right: 0,
      why: 'At 126 miles per hour, Mallard holds the world speed record for steam engines.' },
    { id: 'wheelq', q: 'Mallard is painted garter blue. What colour are its wheels?',
      opts: ['Red', 'Purple', 'Striped'], right: 0,
      why: 'Mallard is painted garter blue, with red wheels.' },
    { id: 'nameq', q: 'What does the word Shinkansen mean in Japanese?',
      opts: ['New trunk line', 'Fast fish', 'Sleepy train'], right: 0,
      why: 'Shinkansen means new main line or new trunk line in Japanese.' },
    { id: 'beakq', q: 'The front of the 500 Series Shinkansen is shaped like which bird\u2019s beak?',
      opts: ['A kingfisher\u2019s', 'A toucan\u2019s', 'A parrot\u2019s'], right: 0,
      why: 'The 500 Series has a front shaped like a kingfisher\u2019s beak, which helps it use less energy and make less noise.' }
  ];
  GG.FAMOUSTRAINS_FACTS = [
    'Rocket was built by Robert Stephenson and Company.',
    'The other engines that competed at Rainhill were Cycloped, Novelty, Perseverance and Sans Pareil.',
    'At the Rainhill trials, each engine had to pull a load three times its own weight.',
    'Each engine at Rainhill had to make ten trips, as far as a journey of 35 miles, at an average of at least ten miles per hour.',
    'Flying Scotsman was designed by Sir Nigel Gresley and built at Doncaster Works.',
    'In 1928 the Flying Scotsman train began running non-stop between London and Edinburgh for the first time.',
    'Flying Scotsman has a corridor tender, so a new driver and fireman could take over while the train was moving.',
    'Flying Scotsman toured North America from 1969 to 1972.',
    'Mallard was built in 1938 at Doncaster Works, to a design by Nigel Gresley.',
    'Mallard\u2019s record speed of 126 miles per hour is about 203 km/h.',
    'In 2015 a Japanese maglev train, the L0 Series, reached 603 km/h on a test line.',
    'In 2024, people made 385.9 million journeys on the Shinkansen.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var STEEL = '#8a8e98', SLEEP = '#7a5a3a', ROCKY = '#f0c43a', ROCKD = '#c89a1a', SMOKE = '#f4f4ee',
    COPPER = '#c8783a', BLACK = '#2a2a30', GREEN = '#5aa83a', GREEND = '#3a7a2a', BLUE = '#2a5ab0', BLUED = '#1a3a80',
    RED = '#c83a32', WHITE = '#f6f8fa', STRIPE = '#2a5ac8', GLASS = '#2a4a6a';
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
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  function poly(c, pts) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); }
  /* a stretch of line from x to x + w with its rail top at y: sleepers
     under one rail, which slide by ph as the train goes */
  function rails(c, x, y, w, s, ph) {
    var gap = 12 * s, o = ((-(ph || 0) % gap) + gap) % gap;
    c.fillStyle = SLEEP; for (var sx = x - gap + o; sx < x + w; sx += gap) c.fillRect(sx, y + 1 * s, 6 * s, 3 * s);
    c.fillStyle = STEEL; c.fillRect(x, y - 0.5 * s, w, 2 * s);
  }
  /* a spoked wheel, its centre at (x, y), r big, turned to a */
  function wheel(c, x, y, r, a, rim, hub) {
    c.fillStyle = rim; circ(c, x, y, r);
    c.fillStyle = hub; circ(c, x, y, r * 0.78);
    nib(c, rim, Math.max(1, r * 0.16));
    for (var i = 0; i < 4; i++) { var b = a + i * Math.PI / 4; sline(c, x - Math.cos(b) * r * 0.75, y - Math.sin(b) * r * 0.75, x + Math.cos(b) * r * 0.75, y + Math.sin(b) * r * 0.75); }
    c.fillStyle = rim; circ(c, x, y, r * 0.22);
  }
  /* a puff of steam, n round blobs, rising and fading as k goes 0 to 1 */
  function puff(c, x, y, r, k) {
    k = clamp(k, 0, 1); c.globalAlpha *= 1 - k * 0.85; c.fillStyle = SMOKE;
    circ(c, x, y - k * r * 2, r * (0.7 + k)); circ(c, x - r * 0.8, y - k * r * 2 + r * 0.3, r * (0.5 + k * 0.8)); circ(c, x + r * 0.7, y - k * r * 2 + r * 0.2, r * (0.5 + k * 0.8));
    c.globalAlpha /= 1 - k * 0.85;
  }
  /* Rocket, facing right, its wheels on a rail at (x, y), s big, its wheels
     turned to a: a yellow barrel of a boiler, a tall white chimney at the
     front, a copper firebox at the back, sloping cylinders, one big
     driving wheel and one small one, and a barrel on a little wagon behind */
  function rocket(c, x, y, s, a) {
    a = a || 0;
    /* the wagon with its water barrel */
    c.fillStyle = BLACK; c.fillRect(x - 60 * s, y - 13 * s, 30 * s, 4 * s);
    c.fillStyle = '#a8703f'; GG.roundRect(c, x - 58 * s, y - 30 * s, 26 * s, 17 * s, 5 * s); c.fill();
    nib(c, BLACK, 1.4 * s); sline(c, x - 51 * s, y - 30 * s, x - 51 * s, y - 13 * s); sline(c, x - 39 * s, y - 30 * s, x - 39 * s, y - 13 * s);
    wheel(c, x - 52 * s, y - 6 * s, 6 * s, a * 2, BLACK, ROCKY); wheel(c, x - 38 * s, y - 6 * s, 6 * s, a * 2, BLACK, ROCKY);
    nib(c, BLACK, 1.6 * s); sline(c, x - 30 * s, y - 11 * s, x - 26 * s, y - 11 * s);
    /* the engine, with its driver standing at the back */
    c.fillStyle = '#3a5a9a'; GG.roundRect(c, x - 36 * s, y - 40 * s, 10 * s, 26 * s, 3 * s); c.fill();
    c.fillStyle = '#d8a07a'; circ(c, x - 31 * s, y - 45 * s, 4.5 * s); c.fillStyle = '#2a2a30'; c.fillRect(x - 36 * s, y - 52 * s, 10 * s, 4 * s); c.fillRect(x - 34 * s, y - 56 * s, 6 * s, 4 * s);
    c.fillStyle = BLACK; c.fillRect(x - 36 * s, y - 16 * s, 56 * s, 4 * s);
    c.fillStyle = COPPER; GG.roundRect(c, x - 28 * s, y - 40 * s, 12 * s, 26 * s, 3 * s); c.fill();
    c.fillStyle = ROCKY; GG.roundRect(c, x - 18 * s, y - 38 * s, 40 * s, 17 * s, 8 * s); c.fill();
    nib(c, ROCKD, 1.4 * s); [ -8, 4, 14].forEach(function (bx) { sline(c, x + bx * s, y - 37 * s, x + bx * s, y - 22 * s); });
    c.fillStyle = SMOKE; c.fillRect(x + 12 * s, y - 76 * s, 6 * s, 40 * s);
    c.fillStyle = BLACK; c.fillRect(x + 10 * s, y - 79 * s, 10 * s, 4 * s);
    wheel(c, x - 14 * s, y - 7 * s, 7 * s, a * 1.9, BLACK, ROCKY);
    wheel(c, x + 10 * s, y - 13 * s, 13 * s, a, BLACK, ROCKY);
    /* a sloping cylinder at the back, and its rod to the big wheel's crank */
    var cx = x + 10 * s + Math.cos(a) * 6 * s, cy = y - 13 * s + Math.sin(a) * 6 * s;
    nib(c, '#9a9ea8', 4 * s); sline(c, x - 18 * s, y - 32 * s, x - 10 * s, y - 24 * s);
    nib(c, '#6a6e78', 2 * s); sline(c, x - 10 * s, y - 24 * s, cx, cy);
    c.fillStyle = '#6a6e78'; circ(c, cx, cy, 1.8 * s);
  }
  /* Flying Scotsman, facing right, on a rail at (x, y), s big: an apple
     green engine with a black smokebox and chimney at the front, a dome,
     a cab at the back, three big driving wheels joined by a rod, two small
     wheels in front and one behind, and its green tender */
  function scotsman(c, x, y, s, a) {
    a = a || 0;
    /* the tender */
    c.fillStyle = BLACK; c.fillRect(x - 72 * s, y - 13 * s, 42 * s, 4 * s);
    c.fillStyle = GREEN; c.fillRect(x - 72 * s, y - 34 * s, 42 * s, 21 * s);
    c.fillStyle = BLACK; c.fillRect(x - 72 * s, y - 37 * s, 42 * s, 3 * s);
    nib(c, GREEND, 1.2 * s); c.strokeRect(x - 69 * s, y - 31 * s, 36 * s, 14 * s);
    [-64, -51, -38].forEach(function (wx) { wheel(c, x + wx * s, y - 5 * s, 5 * s, a * 1.8, BLACK, '#4a4a50'); });
    /* the engine */
    c.fillStyle = BLACK; c.fillRect(x - 28 * s, y - 14 * s, 86 * s, 4 * s);
    c.fillStyle = RED; c.fillRect(x + 55 * s, y - 19 * s, 4 * s, 9 * s);
    c.fillStyle = GREEN; c.fillRect(x - 28 * s, y - 42 * s, 18 * s, 28 * s);
    c.fillStyle = BLACK; c.fillRect(x - 30 * s, y - 45 * s, 22 * s, 3 * s);
    c.fillStyle = '#cfe4f0'; c.fillRect(x - 25 * s, y - 38 * s, 8 * s, 8 * s);
    c.fillStyle = GREEN; GG.roundRect(c, x - 10 * s, y - 38 * s, 54 * s, 20 * s, 4 * s); c.fill();
    nib(c, BLACK, 1.2 * s); [0, 16, 32].forEach(function (bx) { sline(c, x + bx * s, y - 38 * s, x + bx * s, y - 18 * s); });
    c.fillStyle = BLACK; GG.roundRect(c, x + 42 * s, y - 39 * s, 13 * s, 22 * s, 4 * s); c.fill();
    c.fillRect(x + 46 * s, y - 47 * s, 6 * s, 9 * s);
    c.fillStyle = GREEN; GG.roundRect(c, x + 14 * s, y - 44 * s, 9 * s, 7 * s, 3 * s); c.fill();
    c.fillStyle = BLACK; c.fillRect(x - 10 * s, y - 19 * s, 68 * s, 2 * s);
    wheel(c, x - 21 * s, y - 5 * s, 5 * s, a * 1.8, BLACK, '#4a4a50');
    var dw = [-4, 13, 30];
    dw.forEach(function (wx) { wheel(c, x + wx * s, y - 8.5 * s, 8.5 * s, a, BLACK, GREEN); });
    wheel(c, x + 43 * s, y - 4.5 * s, 4.5 * s, a * 1.9, BLACK, '#4a4a50'); wheel(c, x + 53 * s, y - 4.5 * s, 4.5 * s, a * 1.9, BLACK, '#4a4a50');
    /* the rod that joins the driving wheels goes round with them */
    var ox = Math.cos(a) * 4 * s, oy = Math.sin(a) * 4 * s;
    nib(c, '#b8bcc4', 2 * s); sline(c, x - 4 * s + ox, y - 8.5 * s + oy, x + 30 * s + ox, y - 8.5 * s + oy);
  }
  /* Mallard, facing right, on a rail at (x, y), s big: garter blue and
     streamlined, its front sloping down to a rounded nose, skirts over the
     tops of its red wheels, and its blue tender */
  function mallard(c, x, y, s, a) {
    a = a || 0;
    c.fillStyle = BLACK; c.fillRect(x - 72 * s, y - 13 * s, 42 * s, 4 * s);
    [-64, -51, -38].forEach(function (wx) { wheel(c, x + wx * s, y - 5 * s, 5 * s, a * 1.8, RED, '#8a2a24'); });
    c.fillStyle = BLUE; GG.roundRect(c, x - 72 * s, y - 36 * s, 42 * s, 24 * s, 4 * s); c.fill();
    c.fillStyle = BLACK; c.fillRect(x - 28 * s, y - 14 * s, 82 * s, 4 * s);
    [-4, 13, 30].forEach(function (wx) { wheel(c, x + wx * s, y - 8.5 * s, 8.5 * s, a, RED, '#8a2a24'); });
    wheel(c, x - 21 * s, y - 5 * s, 5 * s, a * 1.8, RED, '#8a2a24');
    wheel(c, x + 45 * s, y - 4.5 * s, 4.5 * s, a * 1.9, RED, '#8a2a24');
    /* the streamlined body, its skirt stopping above the wheels */
    c.fillStyle = BLUE;
    c.beginPath(); c.moveTo(x - 28 * s, y - 13 * s); c.lineTo(x - 28 * s, y - 44 * s); c.lineTo(x + 18 * s, y - 42 * s);
    c.quadraticCurveTo(x + 44 * s, y - 40 * s, x + 58 * s, y - 20 * s); c.quadraticCurveTo(x + 62 * s, y - 13 * s, x + 54 * s, y - 13 * s);
    c.lineTo(x + 40 * s, y - 13 * s); c.lineTo(x + 40 * s, y - 16 * s); c.lineTo(x - 14 * s, y - 16 * s); c.lineTo(x - 14 * s, y - 13 * s); c.closePath(); c.fill();
    c.fillStyle = BLUED; c.fillRect(x - 14 * s, y - 19 * s, 54 * s, 3 * s);
    c.fillStyle = '#cfe4f0'; c.fillRect(x - 24 * s, y - 38 * s, 8 * s, 8 * s);
    nib(c, '#e8e8e8', 1.4 * s); sline(c, x - 10 * s, y - 26 * s, x + 48 * s, y - 24 * s);
    var ox = Math.cos(a) * 4 * s, oy = Math.sin(a) * 4 * s;
    nib(c, '#b8bcc4', 2 * s); sline(c, x - 4 * s + ox, y - 8.5 * s + oy, x + 30 * s + ox, y - 8.5 * s + oy);
  }
  /* a Shinkansen, facing right, its rail at (x, y), s big, len long behind
     its cab: white, with a long pointed nose, a blue stripe and a row of
     windows */
  function bullet(c, x, y, s, len) {
    len = len || 90;
    c.fillStyle = '#4a4e58'; for (var b = x - len * s + 10 * s; b < x + 30 * s; b += 34 * s) { circ(c, b, y - 4 * s, 3.6 * s); circ(c, b + 9 * s, y - 4 * s, 3.6 * s); }
    c.fillStyle = WHITE;
    c.beginPath(); c.moveTo(x - len * s, y - 8 * s); c.lineTo(x - len * s, y - 32 * s); c.lineTo(x + 6 * s, y - 32 * s);
    c.quadraticCurveTo(x + 34 * s, y - 30 * s, x + 62 * s, y - 12 * s); c.quadraticCurveTo(x + 66 * s, y - 8 * s, x + 58 * s, y - 8 * s); c.closePath(); c.fill();
    c.fillStyle = STRIPE; poly(c, [[x - len * s, y - 16 * s], [x + 40 * s, y - 16 * s], [x + 56 * s, y - 11 * s], [x + 50 * s, y - 11 * s], [x - len * s, y - 12 * s]]); c.fill();
    c.fillStyle = GLASS; poly(c, [[x + 8 * s, y - 29 * s], [x + 22 * s, y - 27 * s], [x + 30 * s, y - 22 * s], [x + 10 * s, y - 22 * s]]); c.fill();
    for (var w = x - len * s + 6 * s; w < x - 6 * s; w += 10 * s) c.fillRect(w, y - 27 * s, 6 * s, 5 * s);
    c.fillStyle = '#c8ccd4'; c.fillRect(x - len * s, y - 9 * s, len * s + 54 * s, 1.5 * s);
  }
  /* a kingfisher perched, facing right, at (x, y), s big: blue back, orange front, a long dark beak */
  function kingfisher(c, x, y, s) {
    c.fillStyle = '#e87a2a'; ell(c, x, y, 9 * s, 11 * s);
    c.fillStyle = '#1a8ac8'; ell(c, x - 3 * s, y - 2 * s, 7 * s, 11 * s, 0.3);
    c.fillStyle = '#1a8ac8'; circ(c, x + 3 * s, y - 13 * s, 7 * s);
    c.fillStyle = '#ffffff'; circ(c, x + 6 * s, y - 9 * s, 2.4 * s);
    c.fillStyle = BLACK; poly(c, [[x + 8 * s, y - 15 * s], [x + 26 * s, y - 12 * s], [x + 8 * s, y - 11 * s]]); c.fill();
    c.fillStyle = '#1a6aa8'; poly(c, [[x - 8 * s, y + 6 * s], [x - 16 * s, y + 18 * s], [x - 6 * s, y + 14 * s]]); c.fill();
    c.fillStyle = '#e87a2a'; c.fillRect(x - 2 * s, y + 10 * s, 2 * s, 5 * s); c.fillRect(x + 3 * s, y + 10 * s, 2 * s, 5 * s);
  }
  /* a mallard duck swimming, facing left, at (x, y), s big: green head, white collar, brown front, grey back */
  function duck(c, x, y, s) {
    c.fillStyle = '#b8b8b0'; ell(c, x + 6 * s, y, 18 * s, 9 * s);
    c.fillStyle = '#7a4a2a'; ell(c, x - 8 * s, y - 1 * s, 9 * s, 8 * s);
    c.fillStyle = '#2a2a30'; poly(c, [[x + 20 * s, y - 4 * s], [x + 30 * s, y - 9 * s], [x + 22 * s, y + 2 * s]]); c.fill();
    c.fillStyle = '#ffffff'; c.fillRect(x - 13 * s, y - 10 * s, 8 * s, 2.4 * s);
    c.fillStyle = '#2a8a4a'; ell(c, x - 10 * s, y - 15 * s, 7 * s, 6 * s);
    c.fillStyle = '#f0c43a'; poly(c, [[x - 16 * s, y - 16 * s], [x - 25 * s, y - 13 * s], [x - 16 * s, y - 12 * s]]); c.fill();
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function sky(c) { backdrop(c, 18, 54, 184, 248, '#9ad0f4', '#e0f2fa'); }
  function ground(c, y, col) { c.fillStyle = col || '#7ac05a'; c.fillRect(18, y, 184, 302 - y); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'rainhill') {
      sky(c); ground(c, 236);
      rails(c, 18, 236, 184, 1.2, 0);
      /* the finishing post, with its flag, and Rocket coming up to it */
      c.fillStyle = STEEL; c.fillRect(182, 150, 4, 86); c.fillStyle = '#ffffff'; c.fillRect(162, 150, 20, 14); c.fillStyle = INK; c.fillRect(162, 150, 10, 7); c.fillRect(172, 157, 10, 7);
      rocket(c, 108, 236, 1.2, 0.6);
      puff(c, 124, 140, 10, 0.3);
      box(c, '1829', 64, 92, 70);
      tag(c, 'won at Rainhill', 110, 282);
    } else if (id === 'contest') {
      backdrop(c, 18, 54, 184, 248, '#cfe8b8', '#b8dca0');
      /* a map: two towns, joined by a line, with the trains' contest halfway */
      nib(c, '#5a4a3a', 4); c.beginPath(); c.moveTo(46, 120); c.quadraticCurveTo(110, 150, 170, 196); c.stroke();
      nib(c, '#f4f0e8', 2); c.setLineDash([6, 6]); c.beginPath(); c.moveTo(46, 120); c.quadraticCurveTo(110, 150, 170, 196); c.stroke(); c.setLineDash([]);
      c.fillStyle = RED; circ(c, 46, 120, 8); circ(c, 170, 196, 8);
      words(c, 'Liverpool', 76, 92, 17, INK); words(c, 'Manchester', 140, 226, 17, INK);
      rocket(c, 112, 150, 0.5, 0);
      tag(c, 'a railway contest', 110, 282);
    } else if (id === 'tons13') {
      sky(c); ground(c, 236);
      rails(c, 18, 236, 184, 1, 0);
      /* Rocket pulling a wagon of stone blocks */
      c.fillStyle = BLACK; c.fillRect(22, 222, 40, 4);
      c.fillStyle = '#9a9aa0'; c.fillRect(24, 200, 16, 22); c.fillRect(42, 204, 18, 18); c.fillRect(30, 186, 20, 16);
      wheel(c, 30, 230, 5, 0, BLACK, '#6a6e78'); wheel(c, 54, 230, 5, 0, BLACK, '#6a6e78');
      nib(c, BLACK, 2); sline(c, 62, 224, 66, 224);
      rocket(c, 132, 236, 1, 0.3);
      box(c, '13 tons', 62, 150, 80); box(c, '30 mph', 150, 92, 76);
      tag(c, 'pulling 13 tons', 110, 282);
    } else if (id === 'mph100') {
      sky(c); ground(c, 232);
      rails(c, 18, 232, 184, 0.9, 0);
      nib(c, 'rgba(255,255,255,0.9)', 3); [[22, 190, 26], [26, 206, 20], [20, 174, 18]].forEach(function (L) { sline(c, L[0], L[1], L[0] + L[2], L[1]); });
      scotsman(c, 118, 232, 0.9, 0.4);
      puff(c, 160, 176, 8, 0.2); puff(c, 140, 168, 7, 0.6);
      box(c, '100 mph', 110, 96, 90);
      tag(c, 'first to 100 mph', 110, 282);
    } else if (id === 'aussie') {
      backdrop(c, 18, 54, 184, 248, '#8ac8f0', '#d8eef8');
      ground(c, 200, '#d8884a');
      /* a long straight line to the far horizon, red earth, and the engine coming */
      c.fillStyle = '#c8783a'; poly(c, [[106, 200], [114, 200], [170, 302], [50, 302]]); c.fill();
      nib(c, STEEL, 2); sline(c, 108, 200, 76, 302); sline(c, 112, 200, 144, 302);
      c.fillStyle = '#6a9a4a'; ell(c, 40, 196, 14, 8); ell(c, 180, 194, 12, 7);
      scotsman(c, 120, 262, 0.75, 0.2);
      box(c, '422 miles', 110, 100, 100);
      tag(c, '422 miles in one go', 110, 282);
    } else if (id === 'famous') {
      backdrop(c, 18, 54, 184, 248, '#e8e0d0', '#d8ccb8');
      /* the engine on show, with people looking and stars round it */
      c.fillStyle = '#b8a890'; c.fillRect(18, 214, 184, 88);
      rails(c, 18, 214, 184, 0.85, 0);
      scotsman(c, 118, 214, 0.85, 0);
      c.fillStyle = GOLD; [[40, 90, 8], [176, 100, 7], [110, 76, 9]].forEach(function (S) { var x = S[0], y = S[1], r = S[2]; poly(c, [[x, y - r], [x + r * 0.3, y - r * 0.3], [x + r, y], [x + r * 0.3, y + r * 0.3], [x, y + r], [x - r * 0.3, y + r * 0.3], [x - r, y], [x - r * 0.3, y - r * 0.3]]); c.fill(); });
      [[40, '#d84a4a'], [70, '#4a8ad8'], [150, '#8a5ad8'], [182, '#4aa86a']].forEach(function (P) { c.fillStyle = P[1]; GG.roundRect(c, P[0] - 8, 244, 16, 30, 5); c.fill(); c.fillStyle = '#d8a07a'; circ(c, P[0], 238, 7); c.fillStyle = '#4a3020'; ell(c, P[0], 233, 7, 3.6); });
      tag(c, 'most famous engine', 110, 282);
    } else if (id === 'mph126') {
      sky(c);
      /* down a long slope */
      c.fillStyle = '#7ac05a'; poly(c, [[18, 170], [202, 246], [202, 302], [18, 302]]); c.fill();
      c.save(); c.translate(110, 208); c.rotate(Math.atan2(76, 184));
      rails(c, -110, 0, 220, 0.85, 0);
      mallard(c, 10, 0, 0.85, 0.5);
      nib(c, 'rgba(255,255,255,0.9)', 3); [[-108, -22, 30], [-104, -34, 22], [-110, -10, 18]].forEach(function (L) { sline(c, L[0], L[1], L[0] + L[2], L[1]); });
      c.restore();
      box(c, '126 mph', 110, 92, 90);
      tag(c, '126 mph in 1938', 110, 282);
    } else if (id === 'tunnel') {
      backdrop(c, 18, 54, 184, 248, '#e4ecf0', '#d4dee4');
      /* the tunnel's walls above and below, the wooden model, and smoke streaming smoothly over it */
      c.fillStyle = '#8a8e98'; c.fillRect(18, 80, 184, 14); c.fillRect(18, 236, 184, 14);
      c.save(); c.translate(80, 190); c.scale(1.2, 1.2);
      c.fillStyle = '#b8864a';
      c.beginPath(); c.moveTo(-40, 0); c.lineTo(-40, -36); c.lineTo(10, -34); c.quadraticCurveTo(36, -32, 50, -12); c.quadraticCurveTo(54, -4, 46, 0); c.closePath(); c.fill();
      nib(c, '#8a5a2a', 1.2); sline(c, -36, -12, 44, -10); sline(c, -36, -24, 30, -24);
      c.fillStyle = '#6a6e78'; c.fillRect(-34, 0, 4, 10); c.fillRect(36, 0, 4, 10); c.fillRect(-44, 10, 92, 4);
      c.restore();
      nib(c, 'rgba(255,255,255,0.95)', 3);
      [[110, 0], [126, 14], [146, 30], [164, 42]].forEach(function (L) { var y0 = L[0]; c.beginPath(); c.moveTo(202, y0); c.quadraticCurveTo(150, y0 - 2, 128, y0 + 8 + L[1] * 0.4); c.quadraticCurveTo(80, y0 + 18 + L[1] * 0.6, 18, y0 + 8 + L[1] * 0.4); c.stroke(); });
      c.fillStyle = '#5a6a7a'; c.fillRect(186, 98, 10, 134); nib(c, '#e4ecf0', 2); for (var f = 0; f < 6; f++) sline(c, 186, 106 + f * 22, 196, 112 + f * 22);
      tag(c, 'a wind tunnel model', 110, 282);
    } else if (id === 'bird') {
      sky(c); ground(c, 214);
      c.fillStyle = '#5aa8e0'; ell(c, 70, 158, 54, 20);
      duck(c, 70, 158, 1.4);
      rails(c, 18, 250, 184, 0.8, 0);
      mallard(c, 140, 250, 0.8, 0);
      tag(c, 'named after a bird', 110, 282);
    } else if (id === 'opened') {
      sky(c); ground(c, 236);
      /* a snowy mountain far off, and the train gliding by */
      c.fillStyle = '#8aa0c0'; poly(c, [[60, 236], [124, 118], [190, 236]]); c.fill();
      c.fillStyle = '#ffffff'; poly(c, [[106, 150], [124, 118], [142, 150], [133, 145], [124, 152], [114, 145]]); c.fill();
      rails(c, 18, 248, 184, 0.9, 0);
      c.fillStyle = '#9a9aa0'; c.fillRect(18, 248, 184, 8);
      bullet(c, 120, 248, 0.9, 120);
      box(c, '1964', 60, 92, 70);
      tag(c, 'opened in 1964', 110, 282);
    } else if (id === 'kingfish') {
      sky(c); ground(c, 248);
      /* a kingfisher on a branch, and the long nose of the train below it */
      nib(c, '#7a5a3a', 5); sline(c, 18, 130, 100, 122);
      kingfisher(c, 60, 108, 1.5);
      rails(c, 18, 248, 184, 1, 0);
      bullet(c, 120, 248, 1.1, 110);
      tag(c, 'a kingfisher nose', 110, 282);
    } else if (id === 'late24') {
      backdrop(c, 18, 54, 184, 248, '#e8e4dc', '#d4ccc0');
      /* a station clock over the platform, and a train coming in */
      c.fillStyle = '#9a9aa0'; c.fillRect(18, 240, 184, 62);
      nib(c, BLACK, 3); sline(c, 110, 54, 110, 78);
      c.fillStyle = '#ffffff'; circ(c, 110, 116, 38); nib(c, BLACK, 4); c.beginPath(); c.arc(110, 116, 38, 0, TAU); c.stroke();
      nib(c, BLACK, 2); for (var h = 0; h < 12; h++) { var ha = h * TAU / 12; sline(c, 110 + Math.sin(ha) * 30, 116 - Math.cos(ha) * 30, 110 + Math.sin(ha) * 35, 116 - Math.cos(ha) * 35); }
      nib(c, BLACK, 4); sline(c, 110, 116, 110 + Math.sin(0.5) * 18, 116 - Math.cos(0.5) * 18); sline(c, 110, 116, 110 + Math.sin(TAU * 0.98) * 26, 116 - Math.cos(TAU * 0.98) * 26);
      nib(c, RED, 2); sline(c, 110, 116, 110 + Math.sin(TAU * 24 / 60) * 32, 116 - Math.cos(TAU * 24 / 60) * 32);
      rails(c, 18, 236, 184, 0.9, 0);
      bullet(c, 128, 236, 0.9, 120);
      tag(c, 'late by 24 seconds', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2e3a30';
  var IX = { roc: 238, fly: 284, mal: 330, shi: 376 }, IY = 86;
  var WX = { roc: 222, fly: 310, mal: 222, shi: 310 }, WY = { roc: 140, fly: 140, mal: 206, shi: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how fast each one crosses its window, in px a second: the oldest slowest, the bullet train fastest;
     and how far its front and back are from where it is drawn from, at the windows' size */
  var PACE = { roc: 22, fly: 34, mal: 46, shi: 70 }, FRONT = { roc: 24, fly: 59, mal: 60, shi: 64 }, BACK = { roc: 60, fly: 72, mal: 72, shi: 170 }, WS = 0.42;
  /* where the front of the train is, t seconds in, from its window's left edge: it comes in at the left,
     crosses, and only once it has gone right out at the right does the next one come in */
  function along(k, t) { var run = WW + (FRONT[k] + BACK[k]) * WS, v = (+t || 0) * (PACE[k] || 22); if (!isFinite(v)) v = 0; return ((v % run) + run) % run; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? (+t || 0) : 0, s = WS, ry = y + 52;
    c.lineCap = 'round'; c.lineJoin = 'round';
    backdrop(c, x, y, WW, WH, '#9ad0f4', '#e0f2fa');
    if (k === 'shi') { c.fillStyle = '#8aa0c0'; poly(c, [[x + 30, ry - 2], [x + 56, y + 14], [x + 84, ry - 2]]); c.fill(); c.fillStyle = '#ffffff'; poly(c, [[x + 50, y + 22], [x + 56, y + 14], [x + 62, y + 22]]); c.fill(); }
    c.fillStyle = '#7ac05a'; c.fillRect(x, ry, WW, WH - (ry - y));
    rails(c, x, ry, WW, 0.6, 0);
    /* where it is drawn from: its front at along(), or, still, standing in the middle */
    var ox = lit ? x + along(k, tt) - FRONT[k] * s : x + WW / 2 + (BACK[k] - FRONT[k]) * s / 2, a = tt * (k === 'roc' ? 6 : 9);
    if (k === 'shi' && !lit) ox = x + WW - 4 - FRONT[k] * s;
    if (k === 'roc') {
      rocket(c, ox, ry, s, a);
      if (lit) for (var i = 0; i < 3; i++) { var pk = ((tt * 1.4 + i / 3) % 1); puff(c, ox + 15 * s - pk * 14, ry - 80 * s - pk * 4, 3, pk); }
    } else if (k === 'fly') {
      scotsman(c, ox, ry, s, a);
      if (lit) for (var j = 0; j < 3; j++) { var pj = ((tt * 1.6 + j / 3) % 1); puff(c, ox + 49 * s - pj * 18, ry - 48 * s - pj * 3, 2.6, pj); }
    } else if (k === 'mal') {
      mallard(c, ox, ry, s, a);
      if (lit) { nib(c, 'rgba(255,255,255,0.85)', 1.4); for (var m = 0; m < 3; m++) { var lx = ox - BACK.mal * s - 4 - m * 5; sline(c, lx - 10, ry - 8 - m * 6, lx, ry - 8 - m * 6); } }
    } else {
      bullet(c, ox, ry, s, BACK.shi);
    }
    c.restore();
  }
  var SAY = { roc: 'chugging to the finish', fly: 'green and gleaming', mal: 'breaking the record', shi: 'right on time' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-famoustrains', BG, 0.6, function (e2) {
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

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.fillStyle = '#b8dcf4'; c.fillRect(x - 15, y - 15, 30, 30);
    c.fillStyle = '#7ac05a'; c.fillRect(x - 15, y + 9, 30, 8);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'roc') rocket(c, x + 6, y + 10, 0.3, 0);
    else if (k === 'fly') scotsman(c, x - 2, y + 10, 0.27, 0);
    else if (k === 'mal') mallard(c, x - 4, y + 10, 0.27, 0);
    else bullet(c, x - 8, y + 10, 0.32, 60);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which train is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FamousTrains = GG.dr.kit('famoustrains', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.along = along;
  GG.pickTable(SET, {
    key: 'famoustrains', pre: 'vw', per: PER_DAY, order: order, qs: QS, facts: GG.FAMOUSTRAINS_FACTS, next: 'nextCard',
    intro: 'Rocket, Flying Scotsman, Mallard and the Shinkansen are four trains that made railway history.',
    q: 'Which train is it?',
    run: 'Off to find out\u2026', more: 'And a question about famous trains:',
    at: 'the famous trains board'
  });
  GG.tableBase(SET, { label: ['FAMOUS TRAINS', 'famous trains board'], prompt: ['Tap to look at famous trains', 'Tap to look at today\u2019s train cards'], spot: [338, -1180, -300, 14, true, 2], key: 'famoustrains', pre: 'vw', hint: 'Near here there is a famous trains board. Is each card about Rocket, Flying Scotsman, Mallard or the Shinkansen?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with Rocket on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#b8dcf4'; c.fillRect(-15, -47, 30, 28);
      c.fillStyle = '#7ac05a'; c.fillRect(-15, -23, 30, 4);
      c.lineCap = 'round'; c.lineJoin = 'round';
      rocket(c, 6, -22, 0.28, 0);
    }], draw: ['vw-stage', GG.dr.scene(SET, 'screen-famoustrains', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
