/* Guin's Garden - v1.393: Periscope, kaleidoscope, pinhole or binoculars?

   A looking tools board, four things people look through that use light in
   their own ways: on the left of the card, a picture of something about
   one of them: a periscope (two mirrors, one at each end of a tube, both
   tilted at 45 degrees, let you see over a wall; a submarine just under the
   surface uses one to look around above the water; in 1854 one was made
   for ships, an upright tube with a small mirror at each end), a
   kaleidoscope (its name comes from Greek words for beautiful, form and to
   look; loose bits of coloured glass tumble about as its end turns, while
   its mirrors repeat them into a symmetrical pattern; David Brewster, a
   Scottish inventor, patented it in 1817, and about 200,000 were sold in
   London and Paris in just three months), a pinhole camera (a light-proof
   box with a tiny hole in one side and no lens; the picture on the back of
   the box is upside down; the smaller the hole, the sharper the picture,
   but the dimmer too, so a photograph with one takes a long time) or
   binoculars (a pair of telescopes side by side, one for each eye, giving a
   picture with depth; in a pair marked 8x42, things look eight times
   bigger and the big lenses are 42 millimetres across; a birdwatcher's
   most basic tool, and many people who look at the stars use them too); on
   the right, four little windows, where the card's one lights up in gold
   and comes to life. Each day three cards come up, one at a time, out of
   twelve, and she says which it is. The light boards have lenses,
   mirrors, prisms, telescopes and lighthouses, but none on these four.
   Checked (December 2026):
   - Wikipedia, Periscope: a device for observation over, around or through
     an obstacle; in its simplest form an outer case with mirrors at each
     end, set parallel to each other at a 45 degree angle; periscopes let a
     submarine at a shallow depth search visually; the first naval
     periscope (1854) was a vertical tube with two small mirrors fixed at
     each end at 45 degrees; the collapsible periscope is usually credited
     to Simon Lake in 1902.
   - Wikipedia, Kaleidoscope: an optical instrument with two or more
     mirrors tilted to each other; loose, coloured pieces of glass in a
     rotating end cell appear as a symmetrical pattern because of repeated
     reflection; from the Greek kalos (beautiful), eidos (form) and skopeo
     (to look, to examine); the name is credited to the Scottish inventor
     David Brewster, in his patent of 10 July 1817; three mirrors at 60
     degrees make an endless pattern of equilateral triangles; Brewster
     thought 18, 20 or 22 1/2 degrees most pleasing; an estimated two
     hundred thousand were sold in London and Paris in just three months.
   - Wikipedia, Pinhole camera: a lensless camera, effectively a
     light-proof box with a small hole in one side; light from a scene
     passes through the hole and projects an inverted image on the opposite
     side; up to a point, the smaller the hole, the sharper the image, but
     the dimmer; it needs a lengthy exposure; early descriptions are in the
     Chinese Mozi writings (around 500 BC); Ibn al-Haytham (965 to 1039)
     described the effect.
   - Wikipedia, Binoculars: a pair of identical telescopes mounted side by
     side; unlike a single telescope they give a three-dimensional image;
     prisms show the image the right way up, and Porro prisms also fold the
     light path so the binoculars can be shorter; Porro prism binoculars
     are named after Ignazio Porro, who patented his image erecting system
     in 1854; magnification and objective diameter (in millimetres) are
     their two numbers; a birdwatcher's most basic tool, widely used by
     amateur astronomers; small 3x10 opera glasses are used in theatres.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.lookingtools = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(46,56,72,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9645;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ps', name: 'Periscope', short: 'Periscope', secret: 'Two mirrors in a tube' },
    { id: 'kl', name: 'Kaleidoscope', short: 'Kaleidoscope', secret: 'Mirrors and glass bits' },
    { id: 'ph', name: 'Pinhole camera', short: 'Pinhole', secret: 'A box with a tiny hole' },
    { id: 'bn', name: 'Binoculars', short: 'Binoculars', secret: 'Two telescopes' }
  ];
  var CARDS = [
    { id: 'overwall', k: 'ps', name: 'Over the wall', ask: 'Two mirrors, one at each end of a tube, both tilted at 45 degrees, let you see over a wall.',
      says: 'Periscope! The top mirror sends the light down the tube to the bottom mirror, and into your eye.' },
    { id: 'undersea', k: 'ps', name: 'Just under the sea', ask: 'A submarine just under the surface can use one to look around above the water.',
      says: 'Periscope! Only its top pokes up above the waves.' },
    { id: 'forships', k: 'ps', name: 'Made for ships', ask: 'In 1854 one was made for ships: an upright tube with a small mirror fixed at each end.',
      says: 'Periscope! It was the first one made for ships.' },
    { id: 'beautiful', k: 'kl', name: 'Beautiful forms', ask: 'Its name comes from Greek words meaning beautiful, form and to look.',
      says: 'Kaleidoscope! Its name means looking at beautiful forms.' },
    { id: 'glassbits', k: 'kl', name: 'Tumbling colours', ask: 'Turn its end and loose bits of coloured glass tumble about, while mirrors repeat them into a pattern.',
      says: 'Kaleidoscope! The repeated reflections make the pattern symmetrical.' },
    { id: 'craze', k: 'kl', name: 'A craze in 1817', ask: 'The Scottish inventor David Brewster patented it in 1817, and about 200,000 were sold in London and Paris in just three months.',
      says: 'Kaleidoscope! Brewster gave it its name too.' },
    { id: 'nolens', k: 'ph', name: 'No lens at all', ask: 'It is a light-proof box with a tiny hole in one side, and no lens at all.',
      says: 'Pinhole camera! Light comes in through the hole and makes a picture on the far side.' },
    { id: 'flipped', k: 'ph', name: 'Upside down', ask: 'The picture it makes on the back of its box is upside down.',
      says: 'Pinhole camera! Light from the top of a scene goes through the hole and lands at the bottom.' },
    { id: 'sharper', k: 'ph', name: 'Small and sharp', ask: 'The smaller its hole, the sharper the picture it makes, but the dimmer the picture is too.',
      says: 'Pinhole camera! That is why a photograph with one takes a long time.' },
    { id: 'eacheye', k: 'bn', name: 'One for each eye', ask: 'It is a pair of telescopes side by side, one for each eye.',
      says: 'Binoculars! Looking with both eyes gives a picture with depth.' },
    { id: 'marked', k: 'bn', name: 'Marked 8\u00d742', ask: 'On a pair marked 8\u00d742, things look eight times bigger, and the big lenses at the front are 42 millimetres across.',
      says: 'Binoculars! The bigger the front lenses, the more light they gather.' },
    { id: 'birdwatch', k: 'bn', name: 'Birdwatching', ask: 'It is a birdwatcher\u2019s most basic tool, and many people who look at the stars use one too.',
      says: 'Binoculars! Small ones called opera glasses are used in theatres.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'angleq', q: 'In a simple periscope, how far is each of the two mirrors tilted?',
      opts: ['45 degrees', '90 degrees', '10 degrees'], right: 0,
      why: 'The two mirrors are parallel, each tilted at 45 degrees.' },
    { id: 'subq', q: 'Which kind of boat uses a periscope to look above the water?',
      opts: ['A submarine', 'A sailing ship', 'A rowing boat'], right: 0,
      why: 'A submarine just under the surface uses a periscope to look around above the water.' },
    { id: 'brewq', q: 'Who gave the kaleidoscope its name and patented it in 1817?',
      opts: ['David Brewster', 'Isaac Newton', 'Galileo Galilei'], right: 0,
      why: 'The Scottish inventor David Brewster named it in his patent of 1817.' },
    { id: 'flipq', q: 'What is strange about the picture inside a pinhole camera?',
      opts: ['It is upside down', 'It is in colour', 'It is too bright'], right: 0,
      why: 'Light from a scene comes through the hole and makes an upside-down picture on the far side.' },
    { id: 'mozq', q: 'About how long ago were pinhole pictures first written about, in China?',
      opts: ['About 2,500 years ago', 'About 250 years ago', 'About 25 years ago'], right: 0,
      why: 'They are described in the Chinese Mozi writings, from around 500 BC.' },
    { id: 'depthq', q: 'Why do binoculars show things with depth?',
      opts: ['Each eye gets its own picture', 'They are very long', 'They use coloured glass'], right: 0,
      why: 'Each eye looks through its own telescope, and the two pictures together give an impression of depth.' },
    { id: 'prismq', q: 'What do the prisms inside many binoculars do?',
      opts: ['Turn the picture the right way up', 'Add colour', 'Make a sound'], right: 0,
      why: 'Prisms turn the picture the right way up, and some fold the light\u2019s path so the binoculars can be shorter.' },
    { id: 'shipq', q: 'In which year was the first periscope for ships made?',
      opts: ['1854', '1954', '1654'], right: 0,
      why: 'The first periscope for ships, made in 1854, was an upright tube with a small mirror at each end.' }
  ];
  GG.LOOKINGTOOLS_FACTS = [
    'In its simplest form, a periscope is a case with a mirror at each end, the two parallel and tilted at 45 degrees.',
    'The periscope that folds down is usually said to have been made first by Simon Lake, in 1902.',
    'A kaleidoscope has two or more mirrors tilted towards each other. Three mirrors at 60 degrees make a pattern of triangles that goes on and on.',
    'David Brewster thought mirrors set at 18, 20 or 22\u00bd degrees made the most pleasing kaleidoscopes.',
    'About 200,000 kaleidoscopes were sold in London and Paris in just three months.',
    'A pinhole camera has no lens. It is a light-proof box with a tiny hole in one side.',
    'Pinhole pictures were described in the Chinese Mozi writings, around 500 BC.',
    'Ibn al-Haytham, who lived from 965 to 1039, wrote about how pinhole pictures are made.',
    'Binoculars are a pair of matching telescopes side by side, one for each eye.',
    'Porro prism binoculars are named after Ignazio Porro, who in 1854 patented his way of turning the picture the right way up.',
    'Small opera glasses, used in theatres, make things look about three times bigger.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3848', STEEL = '#5a6a80', STEELD = '#3a4658', MIRROR = '#cfe6f6', BRICK = '#b8705a', BRICKD = '#8a4e3e';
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
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w || 3); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), s = (w || 3) * 3.4; poly(c, [x1, y1, x1 - Math.cos(a - 0.5) * s, y1 - Math.sin(a - 0.5) * s, x1 - Math.cos(a + 0.5) * s, y1 - Math.sin(a + 0.5) * s], col);
  }
  /* a brick wall from x0 to x1, top at y, down to y1 */
  function wall(c, x0, x1, y, y1) {
    rect(c, BRICK, x0, y, x1 - x0, y1 - y);
    nib(c, BRICKD, 1.2);
    for (var r = 0, yy = y; yy < y1; yy += 12, r++) { sline(c, x0, yy, x1, yy); for (var xx = x0 + (r % 2 ? 10 : 0); xx < x1; xx += 20) sline(c, xx, yy, xx, Math.min(y1, yy + 12)); }
  }
  /* a periscope: an upright tube from y0 (top) to y1 (bottom) at x, its top window facing right and its bottom window facing left; s is its width */
  function periscope(c, x, y0, y1, s, cut) {
    var h = s / 2;
    c.fillStyle = STEEL; c.fillRect(x - h, y0, s, y1 - y0);
    c.fillStyle = STEEL; c.fillRect(x - h, y0, s * 1.6, s); c.fillRect(x - h * 2.2, y1 - s, s * 1.6, s);
    c.fillStyle = '#1a2230'; c.fillRect(x + s * 1.05 - 3, y0 + 3, 4, s - 6); c.fillRect(x - h * 2.2 - 1, y1 - s + 3, 4, s - 6);
    if (cut) {
      c.fillStyle = '#e8eef4'; c.fillRect(x - h + 3, y0 + 3, s * 1.6 - 6, y1 - y0 - 6);
      c.fillStyle = '#e8eef4'; c.fillRect(x - h * 2.2 + 3, y1 - s + 3, s * 1.6 - 6, s - 6);
      nib(c, MIRROR, 5); sline(c, x - h + 4, y0 + 4, x + h - 2, y0 + s - 2); sline(c, x - h + 2, y1 - s + 2, x + h - 4, y1 - 4);
      nib(c, '#7a8aa0', 1.4); sline(c, x - h + 4, y0 + 4, x + h - 2, y0 + s - 2); sline(c, x - h + 2, y1 - s + 2, x + h - 4, y1 - 4);
    }
  }
  /* an eye seen from the side, looking right */
  function eye(c, x, y, s) {
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x, y - s * 0.75, x + s, y); c.quadraticCurveTo(x, y + s * 0.75, x - s, y); c.fill();
    nib(c, '#3a3440', 1.6); c.beginPath(); c.moveTo(x - s, y); c.quadraticCurveTo(x, y - s * 0.75, x + s, y); c.quadraticCurveTo(x, y + s * 0.75, x - s, y); c.stroke();
    c.fillStyle = '#4a7ab8'; circ(c, x + s * 0.25, y, s * 0.36); c.fillStyle = '#1a1a24'; circ(c, x + s * 0.3, y, s * 0.17);
  }
  /* a little butterfly */
  function butterfly(c, x, y, s, col) {
    c.fillStyle = col || '#f4a040'; ell(c, x - s * 0.45, y - s * 0.2, s * 0.45, s * 0.35, -0.4); ell(c, x + s * 0.45, y - s * 0.2, s * 0.45, s * 0.35, 0.4);
    ell(c, x - s * 0.3, y + s * 0.3, s * 0.3, s * 0.25, 0.4); ell(c, x + s * 0.3, y + s * 0.3, s * 0.3, s * 0.25, -0.4);
    c.fillStyle = '#3a3440'; ell(c, x, y, s * 0.08, s * 0.45);
  }
  /* a kaleidoscope pattern: n-fold mirrored wedges of coloured bits, radius r, turned by a */
  function pattern(c, x, y, r, a, seed, fold) {
    var n = fold || 6, s = seed || 3, rnd = function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
    var bits = [], cols = ['#e86a9a', '#f4c24a', '#5aa0e0', '#7ac46a', '#b07ae0', '#f48a4a'];
    for (var i = 0; i < 7; i++) bits.push([0.25 + rnd() * 0.7, rnd() * (Math.PI / n), 0.1 + rnd() * 0.14, cols[Math.floor(rnd() * cols.length)]]);
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    c.fillStyle = '#1a2030'; c.fillRect(x - r, y - r, 2 * r, 2 * r);
    for (var k = 0; k < n; k++) for (var m = 0; m < 2; m++) {
      bits.forEach(function (b) {
        var ang = (m ? -b[1] : b[1]) + k * TAU / n + (a || 0), d = b[0] * r;
        c.fillStyle = b[3]; c.beginPath();
        for (var p = 0; p < 6; p++) { var q = p * TAU / 6 + ang; c.lineTo(x + Math.cos(ang) * d + Math.cos(q) * b[2] * r, y + Math.sin(ang) * d + Math.sin(q) * b[2] * r); }
        c.fill();
      });
    }
    c.restore();
  }
  /* a kaleidoscope tube, lying along angle a, length L, with a coloured end */
  function kaleido(c, x, y, L, w, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = '#c86a9a'; c.fillRect(-L / 2, -w / 2, L, w);
    c.fillStyle = '#e88aba'; c.fillRect(-L / 2, -w / 2, L, w * 0.25);
    nib(c, '#f4c24a', 3); for (var i = 1; i < 5; i++) sline(c, -L / 2 + i * L / 5, -w / 2, -L / 2 + i * L / 5 + 6, w / 2);
    c.fillStyle = '#8ad0e8'; c.fillRect(L / 2 - 4, -w / 2 - 3, 10, w + 6);
    c.fillStyle = '#3a3440'; c.fillRect(-L / 2 - 6, -w * 0.3, 6, w * 0.6);
    c.restore();
  }
  /* a pinhole camera box, seen cut open from the side: hole on the right at y, screen on the left */
  function pinbox(c, x0, y0, w, h, holeR) {
    c.fillStyle = '#3a3026'; c.fillRect(x0, y0, w, h);
    c.fillStyle = '#5a4a3a'; c.fillRect(x0 + 4, y0 + 4, w - 8, h - 8);
    c.fillStyle = '#f2ead8'; c.fillRect(x0 + 4, y0 + 4, 6, h - 8);
    c.fillStyle = '#ffe9a8'; c.fillRect(x0 + w - 4, y0 + h / 2 - (holeR || 2), 4, (holeR || 2) * 2);
  }
  /* a little tree, upright (flip -1 draws it upside down), trunk base at x,y, height s */
  function tree(c, x, y, s, flip) {
    var f = flip || 1;
    c.fillStyle = '#7a5a3a'; c.fillRect(x - s * 0.06, f > 0 ? y - s * 0.4 : y, s * 0.12, s * 0.4);
    c.fillStyle = '#5aa04a'; circ(c, x, y - f * s * 0.62, s * 0.3); circ(c, x - s * 0.18, y - f * s * 0.48, s * 0.2); circ(c, x + s * 0.18, y - f * s * 0.5, s * 0.2);
  }
  /* binoculars seen from the front-ish, two barrels and a hinge, s across */
  function binoculars(c, x, y, s) {
    [-1, 1].forEach(function (side) {
      var bx = x + side * s * 0.26;
      c.fillStyle = '#2e3440'; GG.roundRect(c, bx - s * 0.2, y - s * 0.32, s * 0.4, s * 0.72, s * 0.08); c.fill();
      c.fillStyle = '#4a5260'; GG.roundRect(c, bx - s * 0.16, y - s * 0.42, s * 0.32, s * 0.16, s * 0.05); c.fill();
      c.fillStyle = '#1a2030'; circ(c, bx, y + s * 0.3, s * 0.17);
      c.fillStyle = '#5a90c8'; circ(c, bx, y + s * 0.3, s * 0.13);
      c.fillStyle = 'rgba(255,255,255,0.7)'; circ(c, bx - s * 0.04, y + s * 0.26, s * 0.035);
    });
    c.fillStyle = '#6a7280'; c.fillRect(x - s * 0.08, y - s * 0.22, s * 0.16, s * 0.2);
    c.fillStyle = '#8a929e'; circ(c, x, y - s * 0.3, s * 0.06);
  }
  /* a small bird sitting on a branch */
  function bird(c, x, y, s, col) {
    c.fillStyle = col || '#d86a4a'; ell(c, x, y, s * 0.5, s * 0.36);
    c.fillStyle = col || '#d86a4a'; circ(c, x + s * 0.38, y - s * 0.28, s * 0.24);
    c.fillStyle = '#8a5a3a'; ell(c, x - s * 0.1, y - s * 0.02, s * 0.3, s * 0.18, -0.2);
    poly(c, [x - s * 0.45, y - s * 0.05, x - s * 0.9, y - s * 0.25, x - s * 0.8, y + s * 0.1], '#8a5a3a');
    poly(c, [x + s * 0.6, y - s * 0.3, x + s * 0.78, y - s * 0.24, x + s * 0.6, y - s * 0.2], '#f2c24a');
    c.fillStyle = '#1a1a24'; circ(c, x + s * 0.44, y - s * 0.32, s * 0.05);
  }
  /* a yellow submarine just under the water, its periscope up */
  function submarine(c, x, y, s) {
    c.fillStyle = '#f2c24a'; ell(c, x, y, s * 0.5, s * 0.17);
    c.fillStyle = '#e0a83a'; c.fillRect(x - s * 0.1, y - s * 0.3, s * 0.22, s * 0.16);
    c.fillStyle = '#5a90c8'; [-0.3, -0.12, 0.06, 0.24].forEach(function (u) { circ(c, x + s * u, y, s * 0.04); });
    poly(c, [x - s * 0.5, y, x - s * 0.62, y - s * 0.12, x - s * 0.62, y + s * 0.12], '#e0a83a');
    nib(c, STEELD, s * 0.035); sline(c, x, y - s * 0.3, x, y - s * 0.62); sline(c, x, y - s * 0.62, x + s * 0.08, y - s * 0.62);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'overwall') {
      backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#e4f0f4');
      c.fillStyle = '#8ab86a'; c.fillRect(18, 250, 184, 52);
      wall(c, 104, 202, 150, 252);
      periscope(c, 76, 96, 230, 22, true);
      butterfly(c, 170, 108, 18);
      nib(c, GOLD, 2.4); c.setLineDash([5, 4]); sline(c, 158, 108, 76, 108); sline(c, 76, 108, 76, 218); sline(c, 76, 218, 44, 218); c.setLineDash([]);
      eye(c, 34, 218, 11);
      tag(c, 'over the wall', 110, 282);
    } else if (id === 'undersea') {
      backdrop(c, 18, 54, 184, 248, '#bfe4f8', '#e8f4f8');
      backdrop(c, 18, 132, 184, 170, '#4a90c8', '#2a5a8a');
      nib(c, 'rgba(255,255,255,0.6)', 2); for (i = 0; i < 6; i++) { c.beginPath(); c.arc(30 + i * 34, 134, 9, Math.PI, TAU); c.stroke(); }
      submarine(c, 110, 210, 150);
      tag(c, 'just under the sea', 110, 282);
    } else if (id === 'forships') {
      backdrop(c, 18, 54, 184, 248, '#c8e4f4', '#eef4f6');
      backdrop(c, 18, 222, 184, 80, '#5a9ad0', '#3a70a8');
      c.fillStyle = '#8a5a3a'; poly(c, [30, 222, 190, 222, 176, 252, 44, 252], '#8a5a3a');
      c.fillStyle = '#f4ecd8'; c.fillRect(50, 206, 60, 16);
      periscope(c, 140, 92, 222, 18, true);
      c.fillStyle = '#ffffff'; c.fillRect(30, 76, 64, 34); words(c, '1854', 62, 94, 18, INK);
      tag(c, 'made for ships', 110, 282);
    } else if (id === 'beautiful') {
      backdrop(c, 18, 54, 184, 248, '#2e3848', '#1e2634');
      pattern(c, 110, 160, 84, 0.2, 7, 6);
      nib(c, '#c86a9a', 8); c.beginPath(); c.arc(110, 160, 86, 0, TAU); c.stroke();
      tag(c, 'beautiful forms', 110, 282);
    } else if (id === 'glassbits') {
      backdrop(c, 18, 54, 184, 248, '#f2ecf4', '#e0d4e4');
      kaleido(c, 92, 120, 120, 36, -0.35);
      var cols = ['#e86a9a', '#f4c24a', '#5aa0e0', '#7ac46a', '#b07ae0'];
      for (i = 0; i < 9; i++) { c.fillStyle = cols[i % 5]; c.save(); c.translate(70 + (i * 37) % 110, 196 + (i * 23) % 50); c.rotate(i); c.fillRect(-7, -5, 14, 10); c.restore(); }
      arrow(c, 176, 92, 184, 128, '#3a3440', 3);
      tag(c, 'tumbling colours', 110, 282);
    } else if (id === 'craze') {
      backdrop(c, 18, 54, 184, 248, '#f4ecdc', '#e4d6bc');
      c.fillStyle = '#8a5a3a'; c.fillRect(18, 214, 184, 12);
      for (i = 0; i < 6; i++) kaleido(c, 44 + i * 26, 172, 70, 16, -Math.PI / 2);
      c.fillStyle = '#ffffff'; c.fillRect(54, 74, 112, 40); words(c, '1817', 110, 94, 20, INK);
      tag(c, 'a craze in 1817', 110, 282);
    } else if (id === 'nolens') {
      backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#e4f0f4');
      c.fillStyle = '#8ab86a'; c.fillRect(18, 240, 184, 62);
      c.fillStyle = '#5a4a3a'; c.fillRect(40, 120, 124, 104);
      c.fillStyle = '#7a6450'; poly(c, [40, 120, 70, 98, 194, 98, 164, 120], '#7a6450');
      c.fillStyle = '#3a3026'; poly(c, [164, 120, 194, 98, 194, 202, 164, 224], '#3a3026');
      c.fillStyle = '#ffe9a8'; circ(c, 179, 160, 3);
      nib(c, GOLD, 2.4); c.setLineDash([5, 4]); sline(c, 202, 146, 182, 158); sline(c, 202, 176, 182, 162); c.setLineDash([]);
      tag(c, 'no lens at all', 110, 282);
    } else if (id === 'flipped') {
      backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#e4f0f4');
      tree(c, 176, 214, 80, 1);
      pinbox(c, 30, 110, 104, 120, 2.5);
      tree(c, 104, 139, 57, -1);
      nib(c, GOLD, 2); c.setLineDash([4, 4]); sline(c, 176, 140, 134, 170); sline(c, 134, 170, 104, 191); sline(c, 176, 214, 134, 170); sline(c, 134, 170, 104, 139); c.setLineDash([]);
      tag(c, 'upside down', 110, 282);
    } else if (id === 'sharper') {
      backdrop(c, 18, 54, 184, 248, '#e8eef4', '#d4dce8');
      c.fillStyle = '#1e2430'; c.fillRect(30, 80, 160, 70); c.fillRect(30, 170, 160, 70);
      c.globalAlpha = 0.55; tree(c, 60, 136, 46, 1); c.globalAlpha = 1;
      c.globalAlpha = 0.9; c.fillStyle = 'rgba(255,240,190,0.95)'; c.fillRect(34, 174, 152, 62); c.globalAlpha = 1;
      c.fillStyle = 'rgba(90,160,74,0.45)'; circ(c, 60, 196, 22); circ(c, 48, 204, 16); circ(c, 72, 204, 16);
      c.fillStyle = '#ffffff'; circ(c, 160, 115, 3); circ(c, 160, 205, 11);
      tag(c, 'small and sharp', 110, 282);
    } else if (id === 'eacheye') {
      backdrop(c, 18, 54, 184, 248, '#f4ecdc', '#e8dcc4');
      binoculars(c, 110, 160, 120);
      [79, 141].forEach(function (ex) { c.fillStyle = '#ffffff'; ell(c, ex, 76, 14, 8); nib(c, '#3a3440', 1.6); c.beginPath(); c.ellipse(ex, 76, 14, 8, 0, 0, TAU); c.stroke(); c.fillStyle = '#4a7ab8'; circ(c, ex, 76, 5.5); c.fillStyle = '#1a1a24'; circ(c, ex, 76, 2.6); });
      tag(c, 'one for each eye', 110, 282);
    } else if (id === 'marked') {
      backdrop(c, 18, 54, 184, 248, '#e8eef4', '#d0dae6');
      binoculars(c, 110, 150, 140);
      c.fillStyle = '#ffffff'; c.fillRect(66, 70, 88, 30); words(c, '8\u00d742', 110, 86, 20, INK);
      tag(c, 'marked 8\u00d742', 110, 282);
    } else if (id === 'birdwatch') {
      backdrop(c, 18, 54, 184, 248, '#2e3848', '#1e2634');
      c.save(); c.beginPath(); c.arc(80, 160, 58, 0, TAU); c.arc(140, 160, 58, 0, TAU); c.clip();
      backdrop(c, 18, 96, 184, 130, '#b8e0f4', '#e4f2e0');
      nib(c, '#7a5a3a', 7); sline(c, 30, 196, 190, 170);
      bird(c, 112, 166, 50, '#d86a4a');
      c.restore();
      tag(c, 'birdwatching', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2e3848';
  var IX = { ps: 238, kl: 284, ph: 330, bn: 376 }, IY = 86;
  var WX = { ps: 222, kl: 310, ph: 222, bn: 310 }, WY = { ps: 140, kl: 140, ph: 206, bn: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far it has come along, 0 to 1, over most of each go */
  function grown(t) { return ease(clamp(beat(t) / 0.8, 0, 1)); }
  /* the periscope's light: where along its path, from the butterfly to the eye, 0 to 1 */
  function along(t) { return clamp(beat(t) / 0.8, 0, 1); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var mx = x + WW / 2, my = y + WH / 2, g = lit ? grown(t) : 1;
    if (k === 'ps') {
      backdrop(c, x, y, WW, WH, '#a8d4f0', '#e4f0f4');
      wall(c, x + 44, x + WW, y + 26, y + WH);
      periscope(c, x + 24, y + 8, y + 56, 10, true);
      butterfly(c, x + 70, y + 13, 8);
      var p = lit ? along(t) : 1, pts = [[x + 64, y + 13], [x + 24, y + 13], [x + 24, y + 51], [x + 8, y + 51]], L = [40, 38, 16], tot = 94, d = p * tot, px = pts[0][0], py = pts[0][1];
      nib(c, GOLD, 1.6); c.beginPath(); c.moveTo(px, py);
      for (var s = 0; s < 3; s++) { var seg = Math.min(d, L[s]); if (seg <= 0) break; var fx = pts[s][0] + (pts[s + 1][0] - pts[s][0]) * seg / L[s], fy = pts[s][1] + (pts[s + 1][1] - pts[s][1]) * seg / L[s]; c.lineTo(fx, fy); px = fx; py = fy; d -= L[s]; }
      c.stroke(); c.fillStyle = GOLD; circ(c, px, py, 2.4);
    } else if (k === 'kl') {
      backdrop(c, x, y, WW, WH, '#2e3848', '#1e2634');
      pattern(c, mx, my, 27, lit ? beat(t) * TAU / 6 : 0, 7, 6);
    } else if (k === 'ph') {
      backdrop(c, x, y, WW, WH, '#a8d4f0', '#e4f0f4');
      tree(c, x + 74, y + 52, 30, 1);
      pinbox(c, x + 6, y + 14, 46, 40, 1.5);
      c.globalAlpha = lit ? g : 1; tree(c, x + 30, y + 21, 24, -1); c.globalAlpha = 1;
    } else {
      backdrop(c, x, y, WW, WH, '#1e2634', '#1e2634');
      c.save(); c.beginPath(); c.arc(mx - 13, my, 22, 0, TAU); c.arc(mx + 13, my, 22, 0, TAU); c.clip();
      backdrop(c, x, y, WW, WH, '#b8e0f4', '#e4f2e0');
      var z = lit ? 10 + 14 * g : 24;
      nib(c, '#7a5a3a', z * 0.12); sline(c, x, my + z * 0.5, x + WW, my + z * 0.3);
      bird(c, mx, my + z * 0.1, z, '#d86a4a');
      c.restore();
    }
    c.restore();
  }
  var SAY = { ps: 'light over a wall', kl: 'a pattern turning', ph: 'upside down inside', bn: 'a bird brought closer' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-lookingtools', BG, 0.6, function (e2) {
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

  /* the key at the side: a little drawing of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.fillStyle = '#4a5a70'; c.fillRect(x - 15, y - 15, 30, 30);
    if (k === 'ps') { c.fillStyle = '#e8eef4'; c.fillRect(x - 4, y - 11, 7, 22); c.fillRect(x - 4, y - 11, 12, 7); c.fillRect(x - 9, y + 4, 12, 7); c.fillStyle = '#1a2230'; c.fillRect(x + 6, y - 10, 2, 5); c.fillRect(x - 9, y + 5, 2, 5); }
    else if (k === 'kl') pattern(c, x, y, 12, 0, 7, 6);
    else if (k === 'ph') { pinbox(c, x - 11, y - 8, 22, 16, 1.2); tree(c, x - 6, y - 4, 9, -1); }
    else binoculars(c, x, y, 22);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.LookingTools = GG.dr.kit('lookingtools', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.grown = grown; SET.along = along;
  GG.pickTable(SET, {
    key: 'lookingtools', pre: 'ux', per: PER_DAY, order: order, qs: QS, facts: GG.LOOKINGTOOLS_FACTS, next: 'nextCard',
    intro: 'People have made many things to look through. A periscope and a kaleidoscope use mirrors, a pinhole camera uses only a tiny hole, and binoculars use lenses and prisms.',
    q: 'Which one is it?',
    run: 'Off to find out\u2026', more: 'And a question about looking:',
    at: 'the looking tools board'
  });
  GG.tableBase(SET, { label: ['LOOK', 'looking tools board'], prompt: ['Tap to look at the looking tools', 'Tap to look at today\u2019s looking cards'], spot: [320, -1180, -300, 14, true, 2], key: 'lookingtools', pre: 'ux', hint: 'Near here there is a looking tools board. Is each card about a periscope, a kaleidoscope, a pinhole camera or binoculars?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a pair of binoculars. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2e3848'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#4a5a70'; c.fillRect(-15, -47, 30, 28);
      binoculars(c, 0, -34, 20);
    }], draw: ['ux-stage', GG.dr.scene(SET, 'screen-lookingtools', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
