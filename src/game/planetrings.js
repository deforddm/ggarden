/* Guin's Garden - v1.453: Rings of Saturn, Jupiter, Uranus or Neptune?

   A board of the rings round the four giant planets: Saturn's, Jupiter's,
   Uranus's and Neptune's. The planets board already says that all four
   giants have rings, not just Saturn; this board tells each one's story.
   Each day three cards come up, each about one of them, and she says
   which it is about. On the board on the right, the card's one comes to
   life in its little window: Saturn's wide icy rings tilt open, dust
   drifts off a little moon of Jupiter and makes a faint ring, a star
   blinks as it passes behind Uranus's thin rings, or the bright arcs in
   Neptune's outer ring light up one by one.

   Sources (Wikipedia, Rings of Saturn, Rings of Jupiter, Rings of Uranus
   and Rings of Neptune):
   - Saturn's: the most extensive and complex ring system of any planet in
     the Solar System; 99.9% pure water ice; the main A, B and C rings are
     generally only about 10 metres thick; the dense main rings reach from
     7,000 km to 80,000 km from Saturn's equator; Galileo, in 1610, could
     not see them well enough to tell what they were and described them as
     Saturn's ears; Christiaan Huygens, in 1655, was the first to describe
     them as a disc round Saturn;
   - Jupiter's: first seen on 4 March 1979 by the Voyager 1 probe, the
     third ring system found in the Solar System, after Saturn's and
     Uranus's; faint, and mainly dust, thrown off the moons Metis and
     Adrastea by high-speed impacts; a thick inner ring, the halo ring,
     and a relatively bright, exceptionally thin main ring;
   - Uranus's: found on 10 March 1977 by James L. Elliot, Edward W. Dunham
     and Jessica Mink, when a star they were watching disappeared briefly
     five times before and after it passed behind the planet; the second
     ring system found; thirteen rings, of an extremely dark material; the
     epsilon ring is the brightest; first pictured by Voyager 2 in 1986;
   - Neptune's: five principal rings, named after astronomers who did
     important work on the planet, Galle, Le Verrier, Lassell, Arago and
     Adams; extremely dark material, like Uranus's rings; the Adams ring
     has five bright arcs, its most visible features; first reliably
     detected in 1968, though unnoticed until Uranus's rings were found in
     1977; definitively discovered by Voyager 2 in 1989.

   Other files: index.html (#screen-planetrings), css/style.css
   (#yi-stage), src/data/changelog.js and the notebook's topic list
   (Space, with the planets' rings). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(40,44,72,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11445;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'sat', name: 'Saturn', short: 'Saturn', secret: 'Mostly ice' },
    { id: 'jup', name: 'Jupiter', short: 'Jupiter', secret: 'Mostly dust' },
    { id: 'ura', name: 'Uranus', short: 'Uranus', secret: 'Found in 1977' },
    { id: 'nep', name: 'Neptune', short: 'Neptune', secret: 'Five main rings' }
  ];
  var CARDS = [
    { id: 'biggestrings', k: 'sat', name: 'Biggest ring system', ask: 'It has the biggest and most complicated rings of any planet.',
      says: 'Saturn! Its main rings reach out to 80,000 kilometres from the planet.' },
    { id: 'allice', k: 'sat', name: 'Almost all ice', ask: 'Its rings are made of 99.9 per cent pure water ice.',
      says: 'Saturn! Its main rings are mostly only about 10 metres thick.' },
    { id: 'likeears', k: 'sat', name: 'Like ears', ask: 'When Galileo first saw its rings in 1610, he could not see them clearly, and called them its ears.',
      says: 'Saturn! In 1655 Christiaan Huygens was the first to describe them as a disc round the planet.' },
    { id: 'found1979', k: 'jup', name: 'Found in 1979', ask: 'Its rings were first seen on 4 March 1979, by the Voyager 1 space probe.',
      says: 'Jupiter! Its rings were the third set to be found in the Solar System.' },
    { id: 'madeofdust', k: 'jup', name: 'Made of dust', ask: 'Its rings are faint, and made mostly of dust knocked off its little moons.',
      says: 'Jupiter! Much of the dust comes from two small moons, Metis and Adrastea.' },
    { id: 'haloring', k: 'jup', name: 'The halo ring', ask: 'Its innermost ring is thick, and is called the halo ring.',
      says: 'Jupiter! Its main ring, just outside the halo, is bright and very thin.' },
    { id: 'blinkingstar', k: 'ura', name: 'A blinking star', ask: 'Its rings were found in 1977, when a star blinked out five times before it passed behind the planet, and five times after.',
      says: 'Uranus! James Elliot, Edward Dunham and Jessica Mink found them.' },
    { id: 'thirteen', k: 'ura', name: 'Thirteen rings', ask: 'It has 13 rings, made of a very dark material.',
      says: 'Uranus! Its brightest ring is called the epsilon ring.' },
    { id: 'secondfound', k: 'ura', name: 'Second to be found', ask: 'Its rings were the second set to be found in the Solar System, after Saturn\u2019s.',
      says: 'Uranus! Voyager 2 took the first pictures of them in 1986.' },
    { id: 'astronames', k: 'nep', name: 'Astronomers\u2019 names', ask: 'Its five main rings are named after astronomers who studied it, such as Galle, Lassell and Adams.',
      says: 'Neptune! Like the rings of Uranus, they are made of very dark material.' },
    { id: 'brightarcs', k: 'nep', name: 'Bright arcs', ask: 'Its outermost main ring, the Adams ring, has five bright arcs in it, brighter than the rest of the ring.',
      says: 'Neptune! The arcs are the easiest part of its rings to see.' },
    { id: 'seen1968', k: 'nep', name: 'First seen in 1968', ask: 'One of its rings was first spotted in 1968, but hardly anyone took notice until 1977.',
      says: 'Neptune! Voyager 2 made sure of its rings when it flew past in 1989.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'iceq', q: 'What are the rings of Saturn made of, almost all of them?',
      opts: ['Water ice', 'Sand', 'Iron'], right: 0,
      why: 'The rings of Saturn are made of 99.9 per cent pure water ice.' },
    { id: 'earsq', q: 'What did Galileo call Saturn\u2019s rings, as he could not see them clearly?',
      opts: ['Its ears', 'Its hats', 'Its wings'], right: 0,
      why: 'Galileo could not see the rings of Saturn clearly in 1610, and called them its ears.' },
    { id: 'voyq', q: 'Which space probe first saw the rings of Jupiter, in 1979?',
      opts: ['Voyager 1', 'Apollo 11', 'Sputnik 1'], right: 0,
      why: 'Voyager 1 first saw the rings of Jupiter, on 4 March 1979.' },
    { id: 'dustq', q: 'What are the rings of Jupiter made of, mostly?',
      opts: ['Dust', 'Gold', 'Water ice'], right: 0,
      why: 'The rings of Jupiter are faint, and made mostly of dust knocked off its little moons.' },
    { id: 'blinkq', q: 'How were the rings of Uranus found, in 1977?',
      opts: ['A star blinked as they passed in front of it', 'A rocket bumped into one', 'Someone saw them without a telescope'], right: 0,
      why: 'In 1977 a star blinked out five times before it passed behind Uranus, and five times after: its rings were in the way.' },
    { id: 'thirteenq', q: 'How many rings does Uranus have?',
      opts: ['13', '2', '100'], right: 0,
      why: 'Uranus has 13 rings, made of a very dark material.' },
    { id: 'namesq', q: 'Who are the main rings of Neptune named after?',
      opts: ['Astronomers', 'Kings and queens', 'Rivers'], right: 0,
      why: 'The five main rings of Neptune are named after astronomers who studied it, such as Galle, Lassell and Adams.' },
    { id: 'arcsq', q: 'What does Neptune\u2019s Adams ring have in it?',
      opts: ['Five bright arcs', 'Ten tall towers', 'A big hole'], right: 0,
      why: 'The Adams ring, the outermost main ring of Neptune, has five bright arcs in it.' }
  ];
  GG.PLANETRINGS_FACTS = [
    'Saturn has the biggest and most complicated rings of any planet. Its main rings reach out to 80,000 kilometres from it.',
    'The rings of Saturn are made of 99.9 per cent pure water ice, and its main rings are mostly only about 10 metres thick.',
    'Galileo could not see the rings of Saturn clearly in 1610, and called them its ears. In 1655 Christiaan Huygens described them as a disc round the planet.',
    'The rings of Jupiter were first seen on 4 March 1979, by the Voyager 1 space probe.',
    'The rings of Jupiter are faint, and made mostly of dust knocked off its little moons.',
    'Jupiter\u2019s innermost ring is thick, and is called the halo ring. Its main ring, just outside it, is bright and very thin.',
    'The rings of Uranus were found in 1977, when a star blinked out five times before it passed behind the planet, and five times after.',
    'Uranus has 13 rings, made of a very dark material. Its brightest is called the epsilon ring.',
    'The rings of Uranus were the second set to be found in the Solar System, after Saturn\u2019s, and Jupiter\u2019s were the third.',
    'The five main rings of Neptune are named after astronomers who studied it, such as Galle, Lassell and Adams.',
    'Neptune\u2019s outermost main ring, the Adams ring, has five bright arcs in it.',
    'A ring of Neptune was first spotted in 1968, but Voyager 2 made sure of its rings when it flew past in 1989.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SPACE0 = '#101428', SPACE1 = '#232a4a', SAT = '#e8d49a', SATD = '#c0a060', JUP = '#e0b48a', JUPD = '#b47a52', URA = '#9ae0e4', URAD = '#6ab8c4',
    NEP = '#4a7ae0', NEPD = '#2e52b0', ICE = '#e8f0f8', DUST = '#c8a888', DARK = '#6a6478';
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
  /* a little steady wobble, the same each time, from a number */
  function jit(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  /* dark space with a few far stars */
  function space(c, x, y, w, h, n) {
    backdrop(c, x, y, w, h, SPACE0, SPACE1);
    c.fillStyle = 'rgba(255,255,255,0.7)';
    for (var i = 0; i < (n || 14); i++) c.fillRect(x + jit(i * 3 + 1) * w, y + jit(i * 7 + 2) * h, 1.4, 1.4);
  }
  /* a planet, a ball r big at (x, y), lit from the upper left, with soft
     bands across it when bands is set */
  function planet(c, x, y, r, col, dk, bands) {
    var g = c.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
    g.addColorStop(0, col); g.addColorStop(1, dk);
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    if (bands) {
      c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
      c.fillStyle = 'rgba(120,80,50,0.22)';
      for (var i = -2; i <= 2; i++) c.fillRect(x - r, y + i * r * 0.32 - r * 0.06, r * 2, r * 0.12);
      c.restore();
    }
  }
  /* one half of a ring round a planet: the far half (back) or the near
     half (front), as an ellipse rx by ry, tilted by a, w thick */
  function ring(c, x, y, rx, ry, w, col, part, a) {
    nib(c, col, w);
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.beginPath();
    if (part === 'back') c.ellipse(0, 0, rx, Math.max(0.1, ry), 0, Math.PI, TAU);
    else c.ellipse(0, 0, rx, Math.max(0.1, ry), 0, 0, Math.PI);
    c.stroke(); c.restore();
  }
  /* a ringed planet: its rings' far halves, the ball, then their near
     halves; rings is a list of [rx, ry, w, colour] */
  function ringed(c, x, y, r, col, dk, bands, rings, a) {
    rings.forEach(function (q) { ring(c, x, y, q[0], q[1], q[2], q[3], 'back', a); });
    planet(c, x, y, r, col, dk, bands);
    rings.forEach(function (q) { ring(c, x, y, q[0], q[1], q[2], q[3], 'front', a); });
  }
  /* a little space probe, with its dish and a long boom, s big */
  function probe(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = '#e8e8ec'; ell(c, 0, 0, 8, 3);
    c.fillStyle = '#b8bcc8'; c.fillRect(-2.5, 2, 5, 5);
    nib(c, '#b8bcc8', 1); sline(c, 2, 4, 16, 10);
    c.restore();
  }
  /* an icy chunk of ring, a rough white lump, r big */
  function chunk(c, x, y, r, n) {
    c.fillStyle = jit(n) > 0.5 ? ICE : '#c8d8e8';
    c.beginPath();
    for (var k = 0; k < 7; k++) { var an = k / 7 * TAU, rr = r * (0.75 + 0.35 * jit(n * 11 + k)); if (k) c.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr * 0.8); else c.moveTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr * 0.8); }
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, x - r * 0.25, y - r * 0.25, r * 0.3, r * 0.18);
  }
  /* a star: a little four-pointed twinkle at (x, y), r big */
  function twinkle(c, x, y, r, col) {
    c.fillStyle = col || '#fff6c8';
    c.beginPath(); c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y); c.quadraticCurveTo(x, y, x, y + r); c.quadraticCurveTo(x, y, x - r, y); c.quadraticCurveTo(x, y, x, y - r); c.fill();
  }
  /* ---------- the pictures on the left, painted once ---------- */
  var SATR = [[70, 16, 9, 'rgba(232,212,160,0.9)'], [86, 20, 6, 'rgba(214,196,150,0.8)']];
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    space(c, 18, 54, 184, 248, 18);
    if (id === 'biggestrings') {
      ringed(c, 110, 178, 38, SAT, SATD, true, SATR, -0.18);
      box(c, '80,000 km', 110, 92, 120);
      tag(c, 'biggest ring system', 110, 282);
    } else if (id === 'allice') {
      /* close up in the rings: lumps of ice of all sizes */
      for (i = 0; i < 16; i++) chunk(c, 30 + jit(i * 5 + 1) * 160, 110 + jit(i * 9 + 3) * 140, 4 + jit(i * 13) * 12, i);
      box(c, 'water ice', 110, 82, 120);
      tag(c, 'almost all ice', 110, 282);
    } else if (id === 'likeears') {
      /* what Galileo saw: a blurry ball with a blob on each side */
      /* what Galileo saw: a blurry Saturn, its ring showing as two loops,
         one on each side, like ears */
      for (i = 0; i < 9; i++) {
        c.globalAlpha = 0.16;
        ringed(c, 110 + (i % 3 - 1) * 2.5, 176 + (Math.floor(i / 3) - 1) * 2.5, 28, SAT, SAT, false, [[64, 22, 13, 'rgba(232,212,154,1)']], 0);
      }
      c.globalAlpha = 1;
      box(c, '1610', 110, 92, 80);
      tag(c, 'like ears', 110, 282);
    } else if (id === 'found1979') {
      ringed(c, 96, 186, 46, JUP, JUPD, true, [[68, 10, 2, 'rgba(200,170,140,0.6)']], 0);
      probe(c, 162, 104, 1.6);
      box(c, '1979', 76, 92, 80);
      tag(c, 'found in 1979', 110, 282);
    } else if (id === 'madeofdust') {
      ringed(c, 110, 190, 40, JUP, JUPD, true, [[76, 14, 6, 'rgba(200,170,140,0.35)']], 0);
      /* a little moon, with dust drifting off it along the ring */
      c.fillStyle = '#a89888'; circ(c, 176, 188, 7);
      c.fillStyle = 'rgba(214,190,160,0.8)';
      for (i = 0; i < 14; i++) { var da = i / 14 * 1.4; c.fillRect(110 + Math.cos(da) * 76 - 2, 190 + Math.sin(da) * 14 - 1, 2, 2); }
      box(c, 'dust', 110, 92, 80);
      tag(c, 'made of dust', 110, 282);
    } else if (id === 'haloring') {
      ringed(c, 110, 180, 40, JUP, JUPD, true, [[54, 12, 12, 'rgba(200,170,140,0.25)'], [70, 14, 2, 'rgba(230,210,180,0.9)']], 0);
      box(c, 'thick, then thin', 110, 92, 150);
      tag(c, 'the halo ring', 110, 282);
    } else if (id === 'blinkingstar') {
      ringed(c, 110, 176, 30, URA, URAD, false, [[44, 9, 1.6, 'rgba(120,120,140,0.9)'], [50, 10, 1.6, 'rgba(120,120,140,0.9)'], [56, 11, 2, 'rgba(150,150,170,0.9)']], 1.4);
      /* the star, seen again and again as it passes behind */
      nib(c, 'rgba(255,246,200,0.35)', 1.2); c.setLineDash([3, 5]); sline(c, 24, 150, 196, 150); c.setLineDash([]);
      twinkle(c, 34, 150, 7); twinkle(c, 186, 150, 7);
      box(c, '1977', 110, 82, 80);
      tag(c, 'a blinking star', 110, 282);
    } else if (id === 'thirteen') {
      var UR = []; for (i = 0; i < 6; i++) UR.push([40 + i * 4, 8 + i * 0.8, 1.2, 'rgba(110,106,124,0.95)']);
      ringed(c, 110, 176, 28, URA, URAD, false, UR, 1.4);
      box(c, '13 rings', 110, 82, 110);
      tag(c, 'thirteen rings', 110, 282);
    } else if (id === 'secondfound') {
      ringed(c, 70, 130, 22, SAT, SATD, true, [[40, 9, 6, 'rgba(232,212,160,0.9)']], -0.18);
      ringed(c, 146, 210, 22, URA, URAD, false, [[34, 7, 1.6, 'rgba(120,120,140,0.9)'], [40, 8, 1.6, 'rgba(120,120,140,0.9)']], 1.4);
      words(c, '1st', 150, 130, 18, '#ffffff'); words(c, '2nd', 74, 214, 18, '#ffffff');
      tag(c, 'second to be found', 110, 282);
    } else if (id === 'astronames') {
      ringed(c, 110, 180, 34, NEP, NEPD, false, [[56, 12, 1.4, 'rgba(110,106,124,0.9)'], [66, 14, 1.4, 'rgba(110,106,124,0.9)']], 0.1);
      c.fillStyle = '#ffffff'; c.fillRect(22, 77, 176, 30); words(c, 'Galle, Lassell, Adams', 110, 92, 15, INK);
      tag(c, 'astronomers\u2019 names', 110, 282);
    } else if (id === 'brightarcs') {
      ringed(c, 110, 180, 34, NEP, NEPD, false, [[66, 14, 1.4, 'rgba(110,106,124,0.9)']], 0.1);
      /* the five bright arcs, along the near side of the ring */
      nib(c, 'rgba(240,240,255,0.95)', 3);
      c.save(); c.translate(110, 180); c.rotate(0.1);
      [0.5, 0.75, 1.0, 1.25, 1.6].forEach(function (a0) { c.beginPath(); c.ellipse(0, 0, 66, 14, 0, a0, a0 + 0.16); c.stroke(); });
      c.restore();
      box(c, '5 arcs', 110, 92, 90);
      tag(c, 'bright arcs', 110, 282);
    } else if (id === 'seen1968') {
      ringed(c, 110, 180, 34, NEP, NEPD, false, [[60, 13, 1.2, 'rgba(110,106,124,0.6)']], 0.1);
      box(c, '1968', 110, 92, 80);
      tag(c, 'first seen in 1968', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#282c48';
  var IX = { sat: 238, jup: 284, ura: 330, nep: 376 }, IY = 86;
  var WX = { sat: 222, jup: 310, ura: 222, nep: 310 }, WY = { sat: 140, jup: 140, ura: 206, nep: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* Saturn's rings tilting open: how far, 0 (edge on) to 1 */
  function tilting(f) { var u = clamp(+f || 0, 0, 1); return ease(clamp((u - 0.1) / 0.6, 0, 1)); }
  /* dust drifting off Jupiter's little moon into its ring: how much, 0 to 1 */
  function dusting(f) { var u = clamp(+f || 0, 0, 1); return clamp((u - 0.05) / 0.75, 0, 1); }
  /* the star passing behind Uranus's rings: how far across, 0 to 1 */
  function passing(f) { var u = clamp(+f || 0, 0, 1); return clamp((u - 0.05) / 0.85, 0, 1); }
  /* the bright arcs in Neptune's Adams ring lighting up: how many, 0 to 5 */
  function arcing(f) { var u = clamp(+f || 0, 0, 1); return Math.min(5, Math.floor(5 * clamp((u - 0.1) / 0.6, 0, 1) + 1e-9)); }
  /* the five thin rings of Uranus found in 1977, the planet on its side,
     and the star's path across them, along the rings' long way; where the
     star is hidden as it passes: behind the planet, or behind a ring */
  var URING = [11, 14.5, 18, 21.5, 25], UTILT = 1.4, UR_R = 7.5;
  function starAt(p) { var s = -29 + 58 * clamp(+p || 0, 0, 1); return [s * Math.cos(UTILT), s * Math.sin(UTILT)]; }
  function starHidden(dx, dy) {
    if (dx * dx + dy * dy < UR_R * UR_R) return true;
    var ca = Math.cos(-UTILT), sa = Math.sin(-UTILT), px = dx * ca - dy * sa, py = dx * sa + dy * ca;
    for (var i = 0; i < URING.length; i++) { var rx = URING[i], ry = rx * 0.2, e = Math.sqrt(px * px / (rx * rx) + py * py / (ry * ry)); if (Math.abs(e - 1) < 0.025) return true; }
    return false;
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0.99, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    space(c, x, y, WW, WH, 8);
    var cx = x + WW / 2, cy = y + WH / 2;
    if (k === 'sat') {
      var tl = lit ? tilting(f) : 1;
      ringed(c, cx, cy, 13, SAT, SATD, true, [[30, 1 + 8 * tl, 5, 'rgba(232,212,160,0.9)']], -0.15);
    } else if (k === 'jup') {
      var d = lit ? dusting(f) : 1;
      ringed(c, cx, cy, 15, JUP, JUPD, true, [[32, 7, 3, 'rgba(214,190,160,' + (0.1 + 0.55 * d).toFixed(3) + ')']], 0);
      var ma = 0.2 + d * 2.6;
      c.fillStyle = '#a89888'; circ(c, cx + Math.cos(ma) * 32, cy + Math.sin(ma) * 7, 2.4);
    } else if (k === 'ura') {
      var p = lit ? passing(f) : 0.04, sp = starAt(p), sx = cx + sp[0], sy = cy + sp[1];
      var UR = URING.map(function (r) { return [r, r * 0.2, 1, 'rgba(150,150,170,0.95)']; });
      ringed(c, cx, cy, UR_R, URA, URAD, false, UR, UTILT);
      if (!starHidden(sx - cx, sy - cy)) twinkle(c, sx, sy, 4.2);
    } else {
      ringed(c, cx, cy, 12, NEP, NEPD, false, [[32, 7, 1, 'rgba(120,116,134,0.9)']], 0.1);
      var n = lit ? arcing(f) : 5;
      nib(c, 'rgba(240,240,255,0.95)', 2.2);
      c.save(); c.translate(cx, cy); c.rotate(0.1);
      [0.5, 0.8, 1.1, 1.4, 1.75].slice(0, n).forEach(function (a0) { c.beginPath(); c.ellipse(0, 0, 32, 7, 0, a0, a0 + 0.18); c.stroke(); });
      c.restore();
    }
    c.restore();
  }
  var SAY = { sat: 'its icy rings tilt', jup: 'dust makes a ring', ura: 'the star blinks', nep: 'its arcs shine' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-planetrings', BG, 0.6, function (e2) {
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

  /* the key at the side: each planet with its rings */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.lineCap = 'round';
    c.fillStyle = SPACE1; c.fillRect(x - 15, y - 15, 30, 30);
    if (k === 'sat') ringed(c, x, y, 6, SAT, SATD, true, [[13, 4, 2.4, 'rgba(232,212,160,0.95)']], -0.2);
    else if (k === 'jup') ringed(c, x, y, 7, JUP, JUPD, true, [[13, 3, 1.2, 'rgba(214,190,160,0.7)']], 0);
    else if (k === 'ura') ringed(c, x, y, 6, URA, URAD, false, [[12, 2.6, 1, 'rgba(150,150,170,0.95)']], 1.4);
    else ringed(c, x, y, 6, NEP, NEPD, false, [[13, 3, 1, 'rgba(150,150,170,0.95)']], 0.1);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which planet\u2019s rings?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.PlanetRings = GG.dr.kit('planetrings', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.tilting = tilting; SET.dusting = dusting; SET.passing = passing; SET.arcing = arcing; SET.starHidden = starHidden; SET.starAt = starAt;
  GG.pickTable(SET, {
    key: 'planetrings', pre: 'yi', per: PER_DAY, order: order, qs: QS, facts: GG.PLANETRINGS_FACTS, next: 'nextCard',
    intro: 'Saturn, Jupiter, Uranus and Neptune, the four giant planets, all have rings round them, and each planet\u2019s rings have their own story.',
    q: 'Whose rings are they?',
    run: 'Off to find out\u2026', more: 'And a question about the planets\u2019 rings:',
    at: 'the rings board'
  });
  GG.tableBase(SET, { label: ['RINGS', 'rings board'], prompt: ['Tap to look at the rings board', 'Tap to look at today\u2019s rings cards'], spot: [380, -1180, -300, 14, true, 2], key: 'planetrings', pre: 'yi', hint: 'Near here there is a rings board. Is each card about the rings of Saturn, Jupiter, Uranus or Neptune?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a ringed planet on dark sky on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = SPACE1; c.fillRect(-14, -47, 28, 28);
      ringed(c, 0, -33, 6, SAT, SATD, false, [[12, 3.4, 2.2, 'rgba(232,212,160,0.95)']], -0.2);
    }], draw: ['yi-stage', GG.dr.scene(SET, 'screen-planetrings', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
