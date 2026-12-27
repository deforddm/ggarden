/* Guin's Garden - v1.284: Rainbow, halo, sun dog or sun pillar?

   A rainbow and halo board: on the left of the card, a picture of a light
   in the sky, like a coloured arch in the rain, a pale ring round the
   Moon, two bright spots beside a low Sun, or beams of light standing
   over the street lamps on a freezing night; on the right, a dark board
   with a little window of sky. Each day three cards come up, one at a
   time, out of twelve, and she says which it is: a rainbow (made by
   raindrops, with the Sun behind you), a halo (a ring right round the Sun
   or the Moon), a sun dog (a bright spot on one side of the Sun or both)
   or a sun pillar (a straight shaft of light up from a low Sun). Then the
   card's sky comes up in the window and that light grows in it: the
   rainbow's bands sweep across from the left, the halo's ring and the sun
   dogs fade in with a gold line to show they are 22 degrees out, and the
   pillar rises.
   It goes with the rainbow maker (v1.76), which splits sunlight with a
   prism, and the cloud board (v1.63), which names the thin veil of cloud
   that makes a halo; neither shows sun dogs or pillars, or sorts these
   lights by what makes them.
   Every fact was checked (December 2026):
   - Met Office, "Rainbows": sunlight passing through a raindrop "slows
     down and bends (refracts), splitting into its component colours"; "For
     a rainbow to appear, the Sun must be behind you and water droplets in
     front"; "The secondary, fainter rainbow appears outside the primary
     one, with its colours reversed".
   - NOAA SciJinks, "What Causes a Rainbow?": violet bends the most and red
     the least, so violet is on the bottom and red on the top.
   - Met Office, "Optical effects": haloes appear when sunlight or
     moonlight interacts with tiny ice crystals in high cirrus clouds; the
     most common is the 22 degree halo, made by hexagonal crystals; sun
     dogs (parhelia) come from sunlight passing through hexagonal ice
     crystals in cirrus cloud, and usually appear as bright spots on either
     side of the Sun, sometimes with hints of red and blue. "Haloes and
     coronas": haloes need ice crystals, from high cirrus cloud or free
     falling crystals; before meteorology they were used as a way to
     forecast the weather, as the cirrus that holds them often comes before
     a frontal system, but often the front weakens, changes course or brings
     no rain. "Parhelion": an unusually bright Moon can, very rarely, make
     the same effect.
   - Georgia State University, HyperPhysics, "The 22 degree halo": refraction
     in tiny hexagonal ice crystals; "The inner edge of the halo is sharp
     and appears reddened", the outer edge bluer and less saturated.
   - National Weather Service, La Crosse, "Why halos, sundogs and pillars":
     a halo is a ring of light round the Sun or Moon, as the light refracts
     off ice crystals in thin cirrus cloud; sundogs, also called mock suns
     or parhelia, sit about 22 degrees to the left, the right or both sides
     of the Sun, their colours going from red closest to the Sun out to
     blue; sun pillars are a shaft of light reaching up above the Sun, most
     often at sunrise or sunset, from ice crystals slowly falling and
     reflecting the sunlight; look for them when the Sun is low and cirrus
     cloud is about.
   - University of Alaska Fairbanks, Geophysical Institute, Alaska Science
     Forum, "Sun pillars": plate crystals flutter down like leaves, their
     flat sides rocking about the horizontal; pillars are light reflected
     off them, not passing through them as in halos and sun dogs; the Moon,
     headlights and street lamps make them too. "Sun dogs and light shafts":
     sun dogs and halos are 22 degrees from the Sun; reflection alone does
     not change the colour of light, so pillars are the colour of their
     light; pillars over street lights can easily be mistaken for the
     aurora.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.skyoptics = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,28,48,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  /* a filled shape from a list of [x, y] corners */
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6375;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'rainbow', name: 'Rainbow', short: 'Rainbow', secret: 'Made by raindrops' },
    { id: 'halo', name: 'Halo', short: 'Halo', secret: 'A ring right round it' },
    { id: 'dog', name: 'Sun dog', short: 'Sun dog', secret: 'Spots on either side' },
    { id: 'pillar', name: 'Sun pillar', short: 'Sun pillar', secret: 'A straight shaft up' }
  ];
  var CARDS = [
    { id: 'back', k: 'rainbow', name: 'Sun at your back', ask: 'The Sun is low behind you, and a coloured arch stands in the rain ahead.',
      says: 'Rainbow! Raindrops bend sunlight and split it into colours, with the Sun behind you and the rain in front.' },
    { id: 'redtop', k: 'rainbow', name: 'Red on top', ask: 'An arch of colours in falling rain, red along its top edge and violet along the bottom.',
      says: 'Rainbow! Violet bends the most in a raindrop and red the least, so red is along the top.' },
    { id: 'second', k: 'rainbow', name: 'A fainter second bow', ask: 'Outside a bright coloured arch there is a fainter one, with its colours the other way round.',
      says: 'Rainbow! A second, fainter rainbow can appear outside the first, with its colours reversed.' },
    { id: 'moon', k: 'halo', name: 'Ring round the Moon', ask: 'On a night with thin, high cloud, a pale ring of light goes all the way round the Moon.',
      says: 'Halo! Moonlight passing through tiny ice crystals in high cloud makes a ring, just as sunlight does.' },
    { id: 'veil', k: 'halo', name: 'Under a thin veil', ask: 'A thin, milky veil of high cloud covers the sky, and a circle of light goes all round the Sun.',
      says: 'Halo! Thin, high cirrostratus cloud is made of ice crystals, which bend the light into a ring.' },
    { id: 'edge', k: 'halo', name: 'Reddish inside edge', ask: 'A whole circle of light round the Sun, with a sharp, reddish inside edge and a paler outside.',
      says: 'Halo! The inside edge of a halo is sharp and a little red, and its outside edge is paler.' },
    { id: 'two', k: 'dog', name: 'Two bright spots', ask: 'Two bright patches of light glow low in the sky, one on each side of the Sun.',
      says: 'Sun dog! Sun dogs are bright spots on either side of the Sun, made by six-sided ice crystals.' },
    { id: 'red', k: 'dog', name: 'Red nearest the Sun', ask: 'A small patch of colour beside the Sun, red on the side nearest the Sun and blue further out.',
      says: 'Sun dog! A sun dog\u2019s colours go from red closest to the Sun out to blue on its far side.' },
    { id: 'false', k: 'dog', name: 'A false sun', ask: 'People call it a mock sun: a second bright glow, about 22 degrees to one side of the real Sun.',
      says: 'Sun dog! Sun dogs are also called mock suns, or parhelia, and they sit about 22 degrees from the Sun.' },
    { id: 'sunset', k: 'pillar', name: 'A shaft at sunset', ask: 'As the Sun goes down behind thin cloud, a straight shaft of light stretches up from it.',
      says: 'Sun pillar! Flat ice crystals reflect the low Sun into a tall shaft of light, most often at sunrise or sunset.' },
    { id: 'lamps', k: 'pillar', name: 'Above street lamps', ask: 'On a freezing night, a straight beam of light rises up above every street lamp.',
      says: 'Sun pillar! Street lamps, headlights and the Moon can make pillars too, off the same flat ice crystals.' },
    { id: 'mirror', k: 'pillar', name: 'Tiny falling mirrors', ask: 'Flat, six-sided ice crystals flutter down like leaves, and their faces send the light back like mirrors.',
      says: 'Sun pillar! A pillar is reflected light, not bent light, so it keeps the colour of the Sun or lamp.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'drops', q: 'Which of these is made by raindrops, not by ice crystals?',
      opts: ['A rainbow', 'A halo', 'A sun pillar'], right: 0,
      why: 'A rainbow is made by raindrops. Halos, sun dogs and sun pillars are all made by ice crystals.' },
    { id: 'deg', q: 'About how far from the Sun is the most common halo?',
      opts: ['About 22 degrees', 'About 2 degrees', 'About 90 degrees'], right: 0,
      why: 'The most common halo is about 22 degrees from the Sun, and sun dogs sit about as far away.' },
    { id: 'cloud', q: 'Which cloud often has a halo in it?',
      opts: ['Thin, high cirrostratus', 'Low, grey stratus', 'A tall thundercloud'], right: 0,
      why: 'Thin, high cirrostratus cloud is made of ice crystals, and it nearly always makes a halo.' },
    { id: 'edge', q: 'Which edge of a halo looks a little red?',
      opts: ['The inside edge', 'The outside edge', 'Neither edge'], right: 0,
      why: 'The inside edge of a halo is sharp and a little red, and the outside edge is paler and bluer.' },
    { id: 'when', q: 'When are sun pillars seen most often?',
      opts: ['When the Sun is low', 'At midday in summer', 'Only in heavy rain'], right: 0,
      why: 'Sun pillars are seen most often at sunrise or sunset, when the Sun is low and cirrus cloud is about.' },
    { id: 'colour', q: 'Why does a sun pillar keep the colour of the Sun?',
      opts: ['Reflection does not split light', 'Its ice crystals are coloured', 'It is too thin to show colours'], right: 0,
      why: 'A pillar is light reflected off flat ice crystals, and reflection alone does not change the colour of light.' },
    { id: 'aurora', q: 'At night, pillars of light above street lamps can be mistaken for what?',
      opts: ['The aurora', 'Shooting stars', 'Lightning'], right: 0,
      why: 'Glowing pillars over street lights can easily be mistaken for the rays of the aurora.' },
    { id: 'sign', q: 'Before weather forecasts, people watched halos as a sign of what?',
      opts: ['A change in the weather', 'Good luck for a whole year', 'A coming earthquake'], right: 0,
      why: 'The high cloud that makes a halo often comes before a weather front, though the front may fizzle out and bring no rain.' }
  ];
  GG.SKY_OPTICS_FACTS = [
    'A rainbow is made by raindrops, which bend sunlight and split it into its colours. Halos, sun dogs and sun pillars are made by ice crystals.',
    'To see a rainbow, the Sun must be behind you and the rain in front of you. Red is along the top of the bow and violet along the bottom.',
    'A second, fainter rainbow sometimes appears outside the first, with its colours the other way round.',
    'A halo is a ring of light round the Sun or the Moon, made when the light passes through tiny six-sided ice crystals in high, thin cloud.',
    'The most common halo is about 22 degrees from the Sun. Its inside edge is sharp and a little red, and its outside edge is paler.',
    'Sun dogs are bright spots on one or both sides of the Sun, about 22 degrees away. They are also called mock suns, or parhelia.',
    'A sun dog\u2019s colours go from red nearest the Sun out to blue on its far side.',
    'Very rarely, an unusually bright Moon can make spots like sun dogs too.',
    'A sun pillar is a shaft of light straight up from the Sun, seen most often at sunrise or sunset when cirrus cloud is about.',
    'Sun pillars come from flat ice crystals that flutter down like leaves. Their faces reflect the light, so a pillar keeps the colour of the Sun.',
    'On freezing nights, street lamps and headlights can make light pillars too. They are easily mistaken for the aurora.',
    'Before weather forecasts, people watched halos as a sign of changing weather. The high cloud often comes before a weather front, but the front may fizzle out and bring no rain.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, INK = '#2a3040';
  var BOW = ['#e8302a', '#f08a24', '#f6d42a', '#4ab84a', '#3a7ae0', '#4a4ab0', '#8a4ac8'];
  /* a rainbow's seven bands, red outside (violet outside when rev), round
     (cx, cy) from the angle a0 to a1 */
  function bands(c, cx, cy, r, w, rev, a, a0, a1) {
    c.globalAlpha = a;
    for (var i = 0; i < 7; i++) {
      nib(c, BOW[rev ? 6 - i : i], w + 0.8);
      c.beginPath(); c.arc(cx, cy, r - i * w - w / 2, a0, a1); c.stroke();
    }
    c.globalAlpha = 1;
  }
  /* a halo's ring: sharp and reddish inside, white, then pale blue out */
  function ring(c, x, y, R, a, w) {
    w = w || 1;
    nib(c, 'rgba(160,190,255,' + (0.35 * a) + ')', 5 * w); c.beginPath(); c.arc(x, y, R + 5 * w, 0, TAU); c.stroke();
    nib(c, 'rgba(255,255,250,' + (0.8 * a) + ')', 6 * w); c.beginPath(); c.arc(x, y, R + 1 * w, 0, TAU); c.stroke();
    nib(c, 'rgba(226,120,90,' + (0.6 * a) + ')', 2 * w); c.beginPath(); c.arc(x, y, R - 2.5 * w, 0, TAU); c.stroke();
  }
  /* the Sun (or the Moon), with a soft glow */
  function sun(c, x, y, r, col, glow) {
    var g = c.createRadialGradient(x, y, r * 0.6, x, y, r * 3);
    g.addColorStop(0, glow); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; circ(c, x, y, r * 3);
    c.fillStyle = col; circ(c, x, y, r);
  }
  /* a sun dog: an upright bright patch, red on the side towards the Sun
     (side is +1 when it is to the right of the Sun), then yellow and
     white, fading to pale blue further out */
  function dog(c, x, y, side, a, s) {
    s = s || 1;
    var w = 8 * s, h = 14 * s, gl = c.createRadialGradient(x, y, 0, x, y, h * 1.3);
    gl.addColorStop(0, 'rgba(255,250,235,' + (0.4 * a) + ')'); gl.addColorStop(1, 'rgba(255,250,235,0)');
    c.fillStyle = gl; circ(c, x, y, h * 1.3);
    var g = c.createLinearGradient(x - side * w, 0, x + side * w, 0);
    g.addColorStop(0, 'rgba(232,80,50,' + a + ')'); g.addColorStop(0.3, 'rgba(250,196,90,' + a + ')');
    g.addColorStop(0.55, 'rgba(255,255,240,' + a + ')'); g.addColorStop(1, 'rgba(150,180,255,0)');
    c.fillStyle = g; ell(c, x, y, w, h);
  }
  /* a pillar: a shaft from (x, y0) up to y1, fading as it goes up */
  function pillar(c, x, y0, y1, w, rgb, a) {
    var g = c.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
    c.fillStyle = g; poly(c, [[x - w / 2, y0], [x + w / 2, y0], [x + w * 0.35, y1], [x - w * 0.35, y1]]);
  }
  function sky(c, x, y, w, h, top, bot) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, top); g.addColorStop(1, bot);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  /* rain falling as thin slanting lines */
  function rain(c, x0, y0, x1, y1, n, col) {
    nib(c, col, 1.5);
    for (var i = 0; i < n; i++) {
      var x = x0 + ((i * 37) % (x1 - x0)), y = y0 + ((i * 53) % (y1 - y0 - 16));
      sline(c, x, y, x - 4, y + 14);
    }
  }
  /* long thin wisps of high cloud */
  function wisps(c, x, y, n, col) {
    c.fillStyle = col;
    for (var i = 0; i < n; i++) ell(c, x + (i * 61) % 150, y + (i * 29) % 70, 34 + (i * 13) % 24, 3);
  }
  function stars(c, x0, y0, w, h, n) {
    c.fillStyle = 'rgba(255,255,255,0.8)';
    for (var i = 0; i < n; i++) circ(c, x0 + (i * 47) % w, y0 + (i * 31) % h, 1 + (i % 3) * 0.4);
  }
  function lamp(c, x, yb, yt) {
    rect(c, '#2a2e38', x - 2, yt, 4, yb - yt);
    rect(c, '#2a2e38', x - 7, yt - 4, 14, 5);
    c.fillStyle = '#ffe9a0'; circ(c, x, yt + 4, 4);
  }
  /* a flat six-sided crystal seen tipped up, at (x, y), r across, leaning a */
  function plate(c, x, y, r, a) {
    c.save(); c.translate(x, y); c.rotate(a); c.scale(1, 0.34);
    c.beginPath();
    for (var i = 0; i < 6; i++) { var t = i / 6 * TAU; if (i) c.lineTo(Math.cos(t) * r, Math.sin(t) * r); else c.moveTo(r, 0); }
    c.closePath();
    c.fillStyle = 'rgba(240,248,255,0.85)'; c.fill();
    c.restore();
    c.save(); c.translate(x, y); c.rotate(a); c.scale(1, 0.34);
    c.strokeStyle = '#5a7aa8'; c.lineWidth = 2 / 0.6;
    c.beginPath();
    for (var j = 0; j < 6; j++) { var u = j / 6 * TAU; if (j) c.lineTo(Math.cos(u) * r, Math.sin(u) * r); else c.moveTo(r, 0); }
    c.closePath(); c.stroke();
    c.restore();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'back') {
      sky(c, 18, 54, 184, 190, '#6a7888', '#b4cfe2');
      c.fillStyle = '#5a6674'; ell(c, 70, 64, 80, 26); ell(c, 160, 70, 70, 24);
      rain(c, 24, 80, 200, 230, 26, 'rgba(230,236,244,0.55)');
      bands(c, 110, 300, 132, 3.2, false, 0.9, Math.PI, TAU);
      rect(c, '#5a9a48', 18, 240, 184, 62);
      c.fillStyle = 'rgba(20,40,10,0.3)'; poly(c, [[100, 288], [120, 288], [126, 246], [104, 246]]);
      /* a child seen from behind, looking at the rainbow */
      rect(c, '#3a4a6a', 102, 268, 7, 22); rect(c, '#3a4a6a', 112, 268, 7, 22);
      c.fillStyle = '#d85a3a'; poly(c, [[98, 270], [122, 270], [119, 240], [101, 240]]);
      c.fillStyle = '#6a3a1e'; circ(c, 110, 232, 10);
    } else if (id === 'redtop') {
      sky(c, 18, 54, 184, 248, '#8090a2', '#c4d8e8');
      rain(c, 24, 60, 200, 300, 30, 'rgba(240,244,250,0.5)');
      bands(c, 110, 380, 250, 7, false, 0.95, Math.PI, TAU);
    } else if (id === 'second') {
      sky(c, 18, 54, 184, 200, '#5e6e80', '#9cb4c8');
      rain(c, 24, 70, 200, 250, 22, 'rgba(230,236,244,0.45)');
      bands(c, 110, 290, 112, 3, false, 0.95, Math.PI, TAU);
      bands(c, 110, 290, 150, 3, true, 0.5, Math.PI, TAU);
      rect(c, '#4e8a40', 18, 250, 184, 52);
    } else if (id === 'moon') {
      sky(c, 18, 54, 184, 248, '#0a1228', '#1c2a4c');
      stars(c, 24, 60, 176, 200, 22);
      wisps(c, 26, 96, 6, 'rgba(220,230,255,0.12)');
      sun(c, 110, 160, 13, '#f2eed8', 'rgba(240,236,210,0.5)');
      ring(c, 110, 160, 56, 0.75);
      c.fillStyle = '#121a26'; poly(c, [[18, 302], [18, 262], [70, 246], [120, 266], [170, 244], [202, 256], [202, 302]]);
    } else if (id === 'veil') {
      sky(c, 18, 54, 184, 248, '#cfdcea', '#eef3f6');
      wisps(c, 24, 70, 8, 'rgba(255,255,255,0.55)');
      sun(c, 110, 158, 12, '#fffbe6', 'rgba(255,250,220,0.85)');
      ring(c, 110, 158, 54, 0.9);
      c.fillStyle = '#5a8a4a'; for (i = 0; i < 4; i++) circ(c, 34 + i * 48, 286, 26);
      rect(c, '#4a7a3c', 18, 290, 184, 12);
    } else if (id === 'edge') {
      sky(c, 18, 54, 184, 248, '#9ab8d4', '#cfe0ee');
      wisps(c, 24, 80, 7, 'rgba(255,255,255,0.4)');
      sun(c, 110, 178, 13, '#fffbe6', 'rgba(255,250,220,0.9)');
      ring(c, 110, 178, 74, 1, 2);
    } else if (id === 'two') {
      sky(c, 18, 54, 184, 190, '#56669a', '#f4c088');
      wisps(c, 24, 150, 6, 'rgba(255,240,220,0.35)');
      c.globalAlpha = 0.35; ring(c, 110, 224, 52, 0.8); c.globalAlpha = 1;
      sun(c, 110, 224, 11, '#fff6d8', 'rgba(255,236,190,0.9)');
      dog(c, 58, 224, -1, 1, 1.2); dog(c, 162, 224, 1, 1, 1.2);
      rect(c, '#e6ecf4', 18, 244, 184, 58);
      c.fillStyle = 'rgba(150,170,200,0.4)'; ell(c, 110, 252, 80, 4);
    } else if (id === 'red') {
      sky(c, 18, 54, 184, 248, '#8aa0c4', '#f0c89a');
      sun(c, 30, 200, 14, '#fff6d8', 'rgba(255,236,190,0.9)');
      dog(c, 132, 200, 1, 0.95, 2.6);
      wisps(c, 40, 120, 5, 'rgba(255,240,220,0.3)');
    } else if (id === 'false') {
      sky(c, 18, 54, 184, 248, '#5a6a9c', '#f2bc84');
      wisps(c, 24, 150, 6, 'rgba(255,240,220,0.35)');
      sun(c, 64, 208, 13, '#fff6d8', 'rgba(255,236,190,0.95)');
      dog(c, 158, 208, 1, 1, 1.5);
      rect(c, '#3a3040', 18, 270, 184, 32);
    } else if (id === 'sunset') {
      sky(c, 18, 54, 184, 200, '#2a3a68', '#f08a48');
      wisps(c, 24, 100, 7, 'rgba(255,200,150,0.3)');
      pillar(c, 110, 252, 70, 16, '255,196,120', 0.85);
      sun(c, 110, 256, 13, '#ffd27a', 'rgba(255,190,110,0.9)');
      rect(c, '#2a2430', 18, 254, 184, 48);
    } else if (id === 'lamps') {
      sky(c, 18, 54, 184, 200, '#0a1024', '#22324e');
      for (i = 0; i < 3; i++) pillar(c, 50 + i * 60, 196, 70, 9, '255,232,170', 0.75);
      rect(c, '#d4dde8', 18, 250, 184, 52);
      for (i = 0; i < 3; i++) lamp(c, 50 + i * 60, 252, 196);
      c.fillStyle = 'rgba(255,255,255,0.8)'; for (i = 0; i < 14; i++) circ(c, 24 + (i * 41) % 176, 70 + (i * 37) % 170, 1.4);
    } else if (id === 'mirror') {
      sky(c, 18, 54, 184, 248, '#b8d0ea', '#e4eef8');
      sun(c, 196, 296, 16, '#ffe08a', 'rgba(255,220,140,0.9)');
      var P = [[60, 100, 0.15], [140, 120, -0.2], [90, 170, 0.25], [160, 200, -0.1], [56, 236, -0.18]];
      for (i = 0; i < P.length; i++) {
        nib(c, 'rgba(240,170,40,0.7)', 2.5); sline(c, 190, 290, P[i][0], P[i][1] + 3);
        sline(c, P[i][0], P[i][1] + 3, P[i][0] - 30, P[i][1] + 50);
      }
      for (i = 0; i < P.length; i++) plate(c, P[i][0], P[i][1], 20, P[i][2]);
    }
    c.restore();
  }

  /* ---------- the board on the right: a window of sky ---------- */
  var BG = '#141c30', GOLD = '#ffd84a';
  var IX = { rainbow: 238, halo: 284, dog: 330, pillar: 376 }, IY = 86;
  var SX = 218, SY = 136, SW = 180, SH = 136, HZ = 254, MX = 308, R = 56;
  var SCENE = { back: 'rain', redtop: 'rain', second: 'rain', moon: 'moon', veil: 'veil', edge: 'veil', two: 'dusk', red: 'dusk', 'false': 'dusk', sunset: 'set', mirror: 'set', lamps: 'street' };
  /* the sky in the window, painted once for each card */
  function window1(id) {
    return function (c) {
      var S = SCENE[id];
      c.save(); c.beginPath(); c.rect(SX, SY, SW, SH); c.clip();
      if (S === 'rain') {
        sky(c, SX, SY, SW, HZ - SY, '#6a7888', '#b4cfe2');
        c.fillStyle = '#5a6674'; ell(c, 260, 140, 60, 16); ell(c, 350, 142, 60, 16);
        rain(c, SX + 4, 150, SX + SW, HZ, 22, 'rgba(230,236,244,0.5)');
        rect(c, '#5a9a48', SX, HZ, SW, SY + SH - HZ);
      } else if (S === 'moon') {
        sky(c, SX, SY, SW, SH, '#0a1228', '#1c2a4c');
        stars(c, SX + 4, SY + 4, SW - 8, 100, 16);
        wisps(c, SX + 6, 170, 5, 'rgba(220,230,255,0.12)');
        sun(c, MX, 204, 10, '#f2eed8', 'rgba(240,236,210,0.5)');
        c.fillStyle = '#121a26'; poly(c, [[SX, SY + SH], [SX, 262], [270, 254], [320, 264], [360, 252], [SX + SW, 260], [SX + SW, SY + SH]]);
      } else if (S === 'veil') {
        sky(c, SX, SY, SW, SH, '#cfdcea', '#eef3f6');
        wisps(c, SX + 4, 150, 7, 'rgba(255,255,255,0.55)');
        sun(c, MX, 204, 10, '#fffbe6', 'rgba(255,250,220,0.85)');
        rect(c, '#5a8a4a', SX, 264, SW, 8);
      } else if (S === 'dusk') {
        sky(c, SX, SY, SW, HZ - SY, '#56669a', '#f4c088');
        wisps(c, SX + 4, 190, 5, 'rgba(255,240,220,0.35)');
        sun(c, MX, 236, 9, '#fff6d8', 'rgba(255,236,190,0.9)');
        rect(c, '#e6ecf4', SX, HZ, SW, SY + SH - HZ);
      } else if (S === 'set') {
        sky(c, SX, SY, SW, HZ - SY, '#2a3a68', '#f08a48');
        wisps(c, SX + 4, 160, 6, 'rgba(255,200,150,0.3)');
        sun(c, MX, HZ + 2, 11, '#ffd27a', 'rgba(255,190,110,0.9)');
        rect(c, '#2a2430', SX, HZ, SW, SY + SH - HZ);
      } else {
        sky(c, SX, SY, SW, HZ - SY, '#0a1024', '#22324e');
        rect(c, '#d4dde8', SX, HZ, SW, SY + SH - HZ);
        for (var i = 0; i < 3; i++) lamp(c, 248 + i * 60, HZ + 2, 218);
      }
      c.restore();
    };
  }
  /* each kind's sign */
  function sign(c, k, x, y) {
    c.fillStyle = '#0c1422'; circ(c, x, y, 15);
    if (k === 'rainbow') {
      var C3 = ['#e8302a', '#f6d42a', '#3a7ae0'];
      for (var i = 0; i < 3; i++) { nib(c, C3[i], 2.4); c.beginPath(); c.arc(x, y + 6, 10 - i * 2.6, Math.PI, TAU); c.stroke(); }
      return;
    }
    if (k === 'pillar') { c.fillStyle = 'rgba(255,196,120,0.9)'; poly(c, [[x - 2.5, y + 7], [x + 2.5, y + 7], [x + 1.5, y - 12], [x - 1.5, y - 12]]); }
    c.fillStyle = '#ffe08a'; circ(c, x, k === 'pillar' ? y + 8 : y, 3.5);
    if (k === 'halo') { nib(c, '#f4f6ff', 2); c.beginPath(); c.arc(x, y, 9, 0, TAU); c.stroke(); }
    else if (k === 'dog') { c.fillStyle = '#f4f6ff'; ell(c, x - 9, y, 2.4, 4.5); ell(c, x + 9, y, 2.4, 4.5); c.fillStyle = '#e8603a'; ell(c, x - 7.6, y, 1, 3.6); ell(c, x + 7.6, y, 1, 3.6); }
  }
  /* a gold line out from the Sun to the light, marked 22 degrees */
  function degLine(c, x0, y0, x1, y1, tx, ty, a) {
    c.globalAlpha = a; nib(c, 'rgba(20,28,48,0.6)', 5); c.setLineDash([4, 4]); sline(c, x0, y0, x1, y1);
    nib(c, GOLD, 2.5); sline(c, x0, y0, x1, y1); c.setLineDash([]);
    c.fillStyle = 'rgba(20,28,48,0.8)'; GG.roundRect(c, tx - 20, ty - 11, 40, 22, 8); c.fill();
    GG.dr.words(c, '22\u00b0', tx, ty, 15, GOLD);
    c.globalAlpha = 1;
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-skyoptics', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#0c1422'; e2.fillRect(SX, SY, SW, SH);
    });
    if (e <= 0) return;
    var k = C.k, id = C.id, w = ease(clamp(e / 0.12, 0, 1)), g = ease(clamp((e - 0.08) / 0.45, 0, 1)), m = ease(clamp((e - 0.5) / 0.25, 0, 1)), d = clamp((e - 0.6) / 0.25, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = w;
    GG.dr.still(c, 'screen-skyoptics', 'sky', id, SET._dpr || 1, SX, SY, SW, SH, window1(id));
    c.globalAlpha = 1;
    c.save(); c.beginPath(); c.rect(SX, SY, SW, SH); c.clip();
    if (k === 'rainbow') {
      c.save(); c.beginPath(); c.rect(SX, SY, SW, HZ - SY); c.clip();
      bands(c, MX, 300, 112, 2.6, false, 0.9, Math.PI, Math.PI * (1 + g));
      if (id === 'second') bands(c, MX, 300, 142, 2.6, true, 0.45, Math.PI, Math.PI * (1 + g));
      c.restore();
    } else if (k === 'halo') {
      ring(c, MX, 204, R, g);
      if (m > 0) degLine(c, MX, 204, MX + R * 0.8, 204 - R * 0.6, MX + 18, 172, m);
    } else if (k === 'dog') {
      c.globalAlpha = 0.3 * g; ring(c, MX, 236, R, 0.8); c.globalAlpha = 1;
      dog(c, MX - R, 236, -1, g); dog(c, MX + R, 236, 1, g);
      if (m > 0) degLine(c, MX + 12, 236, MX + R - 10, 236, MX + 28, 218, m);
    } else {
      var top = HZ - (HZ - 150) * g;
      if (id === 'lamps') for (i = 0; i < 3; i++) pillar(c, 248 + i * 60, 216, 216 - (216 - 150) * g, 6, '255,232,170', 0.75);
      else pillar(c, MX, HZ, top, 12, '255,196,120', 0.85);
    }
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { rainbow: 'raindrops split the light', halo: 'a ring right round', dog: 'spots beside the Sun', pillar: 'light off flat crystals' };

  /* the key at the side: the four signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which light?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.SkyOptics = GG.dr.kit('skyoptics', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'skyoptics', pre: 'ha', per: PER_DAY, order: order, qs: QS, facts: GG.SKY_OPTICS_FACTS, next: 'nextCard',
    intro: 'Raindrops make a rainbow when the Sun is behind you. Tiny ice crystals in high cloud make a halo right round the Sun, bright sun dogs on either side of it, and tall sun pillars when the Sun is low.',
    q: 'Which light in the sky is it?',
    run: 'Watch the sky\u2026', more: 'And a question about lights in the sky:',
    at: 'the rainbow and halo board'
  });
  GG.tableBase(SET, { label: ['SKY', 'rainbow and halo board'], prompt: ['Tap to find out about lights in the sky', 'Tap to look at today\u2019s sky cards'], spot: [211, 1180, -300, 12, true, 2], key: 'skyoptics', pre: 'ha', hint: 'Near here there is a rainbow and halo board. Is each card about a rainbow, a halo, a sun dog or a sun pillar?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a rainbow on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#141c30'; c.fillRect(-18, -46, 36, 30);
      var C3 = ['#e8302a', '#f6d42a', '#4ab84a', '#3a7ae0'];
      for (var i = 0; i < 4; i++) { c.strokeStyle = C3[i]; c.lineWidth = 2; c.beginPath(); c.arc(0, -20, 14 - i * 2.2, Math.PI, Math.PI * 2); c.stroke(); }
    }], draw: ['ha-stage', GG.dr.scene(SET, 'screen-skyoptics', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
