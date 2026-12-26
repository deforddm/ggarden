/* Guin's Garden - v1.256: Rocky planet, gas giant or ice giant?

   A planet board: on the left of the card, a picture of a planet or
   something about one, like Venus wrapped in its hot clouds, Saturn and
   its rings or Uranus spinning on its side; on the right, a dark board
   with three little signs along the top. Each day three cards come up,
   one at a time, out of twelve, and she says which kind of planet it is.
   Then a gold spacecraft lands on a gold rocky planet, a gold giant's
   bands of cloud stream round it, or a gold ice giant, cut open, shows its
   small rocky core inside its icy fluid while its rings turn on their
   side.
   Every fact was checked (December 2026):
   - The Planetary Society (What are planets made of?): the planets fall
     into three groups, terrestrial planets (Mercury, Venus, Earth and
     Mars), gas giants (Jupiter and Saturn) and ice giants (Uranus and
     Neptune); the rocky planets are mainly rock with solid surfaces, and
     cores mostly of iron; the gas giants are made mostly of hydrogen and
     helium; the ice giants mostly of substances that form ices, such as
     water, ammonia and methane; methane absorbs red light, giving Uranus
     and Neptune their deep blue.
   - NASA Science, the Inner Solar System: the rocky worlds are Mercury,
     Venus, Earth and Mars; Mercury is the smallest planet and the nearest
     to the Sun; Venus is the hottest, as its thick atmosphere traps heat;
     Earth is the only place known to have living things; Mars is dry,
     rocky and bitterly cold.
   - NASA Science, Jupiter facts: the largest planet, about 11 times as
     wide as Earth; a gas giant made mostly of hydrogen and helium, with no
     true surface; the Great Red Spot is a giant storm bigger than Earth,
     which has lasted for hundreds of years.
   - NASA Science, Saturn facts: a gas giant made mostly of hydrogen and
     helium, with no true surface; not the only planet with rings, but none
     are as spectacular; the rings are billions of chunks of ice and rock.
   - NASA Science, Uranus facts: an ice giant; most of its mass is a hot,
     dense fluid of icy materials (water, methane and ammonia) over a small
     rocky core; it rotates nearly on its side.
   - NASA Science, Neptune facts: an ice giant, made in the same way; the
     eighth and most distant planet, more than 30 times as far from the Sun
     as Earth; winds of more than 2,000 km an hour, the fastest in the
     solar system; the first planet found by mathematical predictions.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.planetkinds = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(16,20,40,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5535;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'rocky', name: 'Rocky planet', short: 'Rocky', secret: 'A solid surface' },
    { id: 'gas', name: 'Gas giant', short: 'Gas giant', secret: 'Hydrogen and helium' },
    { id: 'ice', name: 'Ice giant', short: 'Ice giant', secret: 'Water and methane' }
  ];
  var CARDS = [
    { id: 'home', k: 'rocky', name: 'Our home', ask: 'Earth, the only place known to have living things on it.',
      says: 'Rocky planet! Earth is one of the four rocky planets, and the only place known to have life.' },
    { id: 'hottest', k: 'rocky', name: 'The hottest planet', ask: 'Venus, whose thick air traps the Sun\u2019s heat and makes it the hottest planet of all.',
      says: 'Rocky planet! Venus is the hottest planet, because its thick atmosphere traps heat.' },
    { id: 'smallest', k: 'rocky', name: 'Small and near', ask: 'Mercury, the smallest planet and the nearest one to the Sun.',
      says: 'Rocky planet! Mercury is the smallest planet, and the nearest to the Sun.' },
    { id: 'mars', k: 'rocky', name: 'Dry and cold', ask: 'Mars, a dry and bitterly cold world with solid ground to land on.',
      says: 'Rocky planet! Mars is dry and cold, with a solid surface, like all the rocky planets.' },
    { id: 'biggest', k: 'gas', name: 'The biggest planet', ask: 'Jupiter, the largest planet, about 11 times as wide as Earth.',
      says: 'Gas giant! Jupiter, the largest planet, is made mostly of hydrogen and helium.' },
    { id: 'storm', k: 'gas', name: 'A giant storm', ask: 'A planet with a red storm on it bigger than the whole Earth, which has lasted for hundreds of years.',
      says: 'Gas giant! Jupiter\u2019s Great Red Spot is a storm bigger than Earth.' },
    { id: 'rings', k: 'gas', name: 'The grandest rings', ask: 'Saturn, whose rings of ice and rock are the most spectacular of any planet\u2019s.',
      says: 'Gas giant! Saturn is not the only planet with rings, but none are as spectacular as its.' },
    { id: 'nosurface', k: 'gas', name: 'Nowhere to land', ask: 'A huge planet made mostly of hydrogen and helium, with no true surface for a spacecraft to land on.',
      says: 'Gas giant! Jupiter and Saturn are mostly hydrogen and helium, with no true surface.' },
    { id: 'side', k: 'ice', name: 'Spins on its side', ask: 'Uranus, tipped over so far that it spins on its side.',
      says: 'Ice giant! Uranus is an ice giant, and it spins nearly on its side.' },
    { id: 'winds', k: 'ice', name: 'The fastest winds', ask: 'Neptune, whose winds blow at more than 2,000 km an hour, the fastest of any planet.',
      says: 'Ice giant! Neptune has the fastest winds in the solar system.' },
    { id: 'icy', k: 'ice', name: 'Icy fluid inside', ask: 'A planet made mostly of a hot, thick fluid of water, methane and ammonia, round a small rocky core.',
      says: 'Ice giant! Most of an ice giant is a hot, dense fluid of water, methane and ammonia.' },
    { id: 'farthest', k: 'ice', name: 'The farthest planet', ask: 'Neptune, the eighth planet, more than 30 times as far from the Sun as Earth is.',
      says: 'Ice giant! Neptune is the most distant planet from the Sun.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'groups', q: 'How many of the eight planets are rocky?',
      opts: ['Four', 'Two', 'Six'], right: 0,
      why: 'Mercury, Venus, Earth and Mars are the four rocky planets.' },
    { id: 'gasmade', q: 'What are the gas giants made of, mostly?',
      opts: ['Hydrogen and helium', 'Rock and iron', 'Water and methane'], right: 0,
      why: 'Jupiter and Saturn are made mostly of hydrogen and helium.' },
    { id: 'blue', q: 'Why do Uranus and Neptune look blue?',
      opts: ['Methane in their air', 'They are covered in sea', 'They are very cold'], right: 0,
      why: 'Methane in their atmospheres soaks up red light, so they look blue.' },
    { id: 'hottest', q: 'Which planet is the hottest?',
      opts: ['Venus', 'Mercury', 'Mars'], right: 0,
      why: 'Venus, though Mercury is nearer the Sun, because its thick atmosphere traps heat.' },
    { id: 'largest', q: 'Which is the biggest planet?',
      opts: ['Jupiter', 'Saturn', 'Neptune'], right: 0,
      why: 'Jupiter is about 11 times as wide as Earth.' },
    { id: 'tilt', q: 'Which planet spins on its side?',
      opts: ['Uranus', 'Neptune', 'Earth'], right: 0,
      why: 'Uranus is tipped nearly all the way over.' },
    { id: 'maths', q: 'Which planet was found by maths before anyone saw it?',
      opts: ['Neptune', 'Uranus', 'Mars'], right: 0,
      why: 'Neptune was the first planet found by working it out first.' },
    { id: 'landing', q: 'Why could a spacecraft not land on Saturn?',
      opts: ['It has no true surface', 'It is too far away', 'Its rings are in the way'], right: 0,
      why: 'As a gas giant, Saturn has no true surface to land on.' }
  ];
  GG.PLANET_KIND_FACTS = [
    'The eight planets can be sorted into three kinds: rocky planets, gas giants and ice giants.',
    'The rocky planets are Mercury, Venus, Earth and Mars. They are mainly rock, with solid surfaces and cores mostly of iron.',
    'Jupiter and Saturn are gas giants, made mostly of hydrogen and helium. They have no true surface to land on.',
    'Uranus and Neptune are ice giants. Most of their mass is a hot, dense fluid of water, methane and ammonia, round a small rocky core.',
    'Methane in the air of Uranus and Neptune soaks up red light, which makes them look blue.',
    'Mercury is the smallest planet and the nearest to the Sun, but Venus is the hottest, because its thick atmosphere traps heat.',
    'Jupiter is the largest planet, about 11 times as wide as Earth. Its Great Red Spot is a storm bigger than Earth.',
    'Saturn is not the only planet with rings, but none are as spectacular. They are billions of chunks of ice and rock.',
    'Uranus is tipped so far over that it spins nearly on its side.',
    'Neptune, the farthest planet from the Sun, has the fastest winds in the solar system. It was the first planet found by maths before anyone saw it.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SPACE = '#0e1226', WHITE = '#ffffff';
  function words(c, t, x, y, px, col) { c.font = '800 ' + px + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(t, x, y); }
  function stars(c, n, seed) {
    var s = seed || 1;
    function R() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    c.fillStyle = 'rgba(255,255,255,0.7)';
    for (var i = 0; i < n; i++) c.fillRect(20 + R() * 180, 56 + R() * 244, 1.5, 1.5);
  }
  /* a round planet with a soft shadow on its right */
  function ball(c, x, y, r, col) {
    c.fillStyle = col; circ(c, x, y, r);
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    c.fillStyle = 'rgba(0,0,0,0.28)'; circ(c, x + r * 0.55, y + r * 0.2, r * 0.95);
    c.restore();
  }
  /* bands of cloud across a planet: cols from top to bottom */
  function bands(c, x, y, r, cols) {
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    var h = 2 * r / cols.length;
    for (var i = 0; i < cols.length; i++) { c.fillStyle = cols[i]; c.fillRect(x - r, y - r + i * h, 2 * r, h + 0.5); }
    c.fillStyle = 'rgba(0,0,0,0.25)'; circ(c, x + r * 0.55, y + r * 0.2, r * 0.95);
    c.restore();
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i;
    rect(c, SPACE, 18, 54, 184, 248);
    stars(c, 26, id.length * 7 + id.charCodeAt(0));
    if (id === 'home') {
      ball(c, 110, 160, 66, '#3a7acc');
      c.fillStyle = '#4a9a4a'; poly(c, [70, 130, 100, 112, 118, 132, 104, 160, 80, 156]); poly(c, [120, 170, 150, 160, 158, 190, 132, 206]);
      c.fillStyle = 'rgba(255,255,255,0.75)'; ell(c, 92, 186, 22, 6); ell(c, 140, 128, 18, 5);
      words(c, 'Earth', 110, 270, 18, WHITE);
    } else if (id === 'hottest') {
      ball(c, 110, 160, 66, '#e8c478');
      c.fillStyle = 'rgba(255,240,200,0.55)'; for (i = 0; i < 4; i++) ell(c, 96 + (i % 2) * 22, 124 + i * 22, 38, 7);
      nib(c, '#ff8a4a', 3); for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(70 + i * 40, 250); c.quadraticCurveTo(62 + i * 40, 240, 70 + i * 40, 230); c.quadraticCurveTo(78 + i * 40, 220, 70 + i * 40, 210); c.stroke(); }
      words(c, 'Venus', 110, 278, 18, WHITE);
    } else if (id === 'smallest') {
      c.fillStyle = '#ffd04a'; circ(c, 18, 170, 70);
      c.fillStyle = 'rgba(255,200,60,0.3)'; circ(c, 18, 170, 86);
      ball(c, 150, 170, 22, '#a8a4a0');
      c.fillStyle = 'rgba(0,0,0,0.2)'; circ(c, 144, 164, 4); circ(c, 156, 178, 3);
      words(c, 'Mercury', 150, 214, 17, WHITE); words(c, 'the Sun', 56, 270, 16, WHITE);
    } else if (id === 'mars') {
      ball(c, 110, 150, 62, '#c8643a');
      c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, 104, 92, 18, 5);
      c.fillStyle = 'rgba(90,40,20,0.35)'; ell(c, 90, 150, 16, 8); ell(c, 128, 170, 12, 6);
      words(c, 'Mars', 110, 248, 18, WHITE); words(c, 'dry and cold', 110, 274, 16, WHITE);
    } else if (id === 'biggest') {
      bands(c, 118, 166, 82, ['#e8d4b0', '#c89a6a', '#f0e0c4', '#b8865a', '#e8d4b0', '#c89a6a', '#f0e0c4']);
      ball(c, 40, 278, 8, '#3a7acc');
      words(c, 'Earth', 40, 262, 15, WHITE); words(c, 'Jupiter', 140, 278, 18, WHITE);
    } else if (id === 'storm') {
      bands(c, 110, 166, 96, ['#e8d4b0', '#c89a6a', '#f0e0c4', '#b8865a', '#e8d4b0', '#c89a6a']);
      c.fillStyle = '#c8503a'; ell(c, 100, 190, 34, 18);
      c.fillStyle = '#d8705a'; ell(c, 100, 190, 22, 11);
      ball(c, 100, 120, 12, '#3a7acc');
      words(c, 'Earth', 100, 96, 15, '#2a2a3a'); words(c, 'a storm', 110, 280, 17, WHITE);
    } else if (id === 'rings') {
      c.save(); c.translate(110, 170); c.rotate(-0.25);
      nib(c, '#c8b48a', 9); c.beginPath(); c.ellipse(0, 0, 86, 22, 0, Math.PI, TAU); c.stroke();
      c.restore();
      bands(c, 110, 170, 48, ['#f0dca8', '#d8bc84', '#f0dca8', '#c8a870', '#f0dca8']);
      c.save(); c.translate(110, 170); c.rotate(-0.25);
      nib(c, '#e0cc9a', 9); c.beginPath(); c.ellipse(0, 0, 86, 22, 0, 0, Math.PI); c.stroke();
      nib(c, 'rgba(120,100,70,0.6)', 2); c.beginPath(); c.ellipse(0, 0, 76, 18, 0, 0, Math.PI); c.stroke();
      c.restore();
      words(c, 'Saturn', 110, 270, 18, WHITE);
    } else if (id === 'nosurface') {
      bands(c, 110, 250, 120, ['#e8d4b0', '#c89a6a', '#f0e0c4', '#b8865a']);
      /* a little spacecraft above, with nowhere to put down */
      c.fillStyle = '#d8dce8'; poly(c, [100, 96, 120, 96, 126, 116, 94, 116]); rect(c, '#8a94a8', 84, 102, 10, 6); rect(c, '#8a94a8', 126, 102, 10, 6);
      nib(c, '#d8dce8', 2); sline(c, 98, 116, 92, 126); sline(c, 122, 116, 128, 126);
      words(c, '?', 150, 100, 22, GOLD);
      words(c, 'nowhere to land', 110, 282, 15, '#3a2a1a');
    } else if (id === 'side') {
      ball(c, 110, 166, 52, '#a8dce0');
      nib(c, 'rgba(220,240,245,0.7)', 3); c.beginPath(); c.ellipse(110, 166, 12, 86, 0, 0, TAU); c.stroke();
      nib(c, WHITE, 2.5); c.beginPath(); c.arc(110, 166, 66, -0.9, -0.2); c.stroke();
      c.fillStyle = WHITE; poly(c, [166, 152, 172, 138, 158, 140]);
      words(c, 'Uranus', 110, 276, 18, WHITE);
    } else if (id === 'winds') {
      ball(c, 110, 160, 62, '#3a5ad0');
      nib(c, 'rgba(255,255,255,0.75)', 3); for (i = 0; i < 4; i++) sline(c, 64 + (i % 2) * 14, 126 + i * 20, 120 + (i % 2) * 20, 126 + i * 20);
      nib(c, 'rgba(255,255,255,0.6)', 2); for (i = 0; i < 3; i++) sline(c, 150, 136 + i * 24, 190, 136 + i * 24);
      words(c, 'Neptune', 110, 262, 18, WHITE); words(c, '2,000 km an hour', 110, 286, 15, WHITE);
    } else if (id === 'icy') {
      /* cut open: a thin skin of air, the icy fluid, a small rocky core */
      c.fillStyle = '#6ab8e0'; circ(c, 110, 166, 74);
      c.fillStyle = '#2a7ab8'; circ(c, 110, 166, 64);
      c.fillStyle = '#8a6a4a'; circ(c, 110, 166, 18);
      c.fillStyle = SPACE; poly(c, [110, 166, 110 + 80, 166 - 80, 110 + 80, 166]);
      nib(c, WHITE, 1.5); sline(c, 110, 166, 190, 86); sline(c, 110, 166, 190, 166);
      words(c, 'water, methane', 110, 262, 15, WHITE); words(c, 'and ammonia', 110, 282, 15, WHITE);
    } else {
      c.fillStyle = '#ffd04a'; circ(c, 18, 110, 34);
      nib(c, 'rgba(255,255,255,0.45)', 2); c.setLineDash([4, 7]); sline(c, 52, 116, 162, 196); c.setLineDash([]);
      ball(c, 170, 200, 14, '#3a5ad0');
      words(c, 'Neptune', 150, 234, 17, WHITE); words(c, '30 times as far', 110, 276, 15, WHITE);
    }
  }

  /* ---------- the board on the right ---------- */
  var CX = 308, CY = 200, BG = '#141a30';
  var IX = { rocky: 252, gas: 308, ice: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#d8dce8';
    if (k === 'rocky') { c.fillStyle = col; circ(c, x, y, 10); c.fillStyle = BG; circ(c, x - 3, y - 2, 2.5); circ(c, x + 4, y + 3, 2); return; }
    if (k === 'gas') { c.fillStyle = col; circ(c, x, y, 12); nib(c, BG, 2); sline(c, x - 12, y - 4, x + 12, y - 4); sline(c, x - 12, y + 3, x + 12, y + 3); return; }
    c.fillStyle = col; circ(c, x, y, 9); nib(c, col, 2); c.beginPath(); c.ellipse(x, y, 4, 16, 0, 0, TAU); c.stroke();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, PK, 'screen-planetkinds', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.1) / 0.4, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i, u;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = g;
    if (k === 'rocky') {
      /* a gold spacecraft comes down and lands on solid ground */
      var py = CY + 16;
      c.fillStyle = 'rgba(255,216,74,0.35)'; circ(c, CX, py, 46);
      nib(c, GOLD, 3); c.beginPath(); c.arc(CX, py, 46, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,216,74,0.55)'; circ(c, CX - 16, py + 8, 7); circ(c, CX + 18, py + 18, 5); circ(c, CX + 8, py - 18, 4);
      u = ease(clamp((t - 0.3) / 1.6, 0, 1));
      var ly = CY - 74 + u * 34;
      c.fillStyle = GOLD; poly(c, [CX - 9, ly - 12, CX + 9, ly - 12, CX + 12, ly, CX - 12, ly]);
      nib(c, GOLD, 2.5); sline(c, CX - 9, ly, CX - 14, ly + 10); sline(c, CX + 9, ly, CX + 14, ly + 10);
      if (u < 1) { c.fillStyle = 'rgba(255,160,60,0.8)'; poly(c, [CX - 5, ly + 2, CX + 5, ly + 2, CX, ly + 12 + 4 * Math.sin(t * 20)]); }
    } else if (k === 'gas') {
      /* a gold giant, its bands of cloud streaming round it */
      var gy = CY;
      c.save(); c.beginPath(); c.arc(CX, gy, 58, 0, TAU); c.clip();
      c.fillStyle = 'rgba(255,216,74,0.25)'; c.fillRect(CX - 58, gy - 58, 116, 116);
      for (i = 0; i < 6; i++) {
        var by = gy - 60 + i * 20, sh = ((t * (i % 2 ? 30 : -22)) % 40 + 40) % 40;
        c.fillStyle = i % 2 ? 'rgba(255,216,74,0.55)' : 'rgba(255,230,150,0.35)';
        for (var x = CX - 100 + sh; x < CX + 64; x += 40) c.fillRect(x, by + 4, 30, 12);
      }
      c.restore();
      nib(c, GOLD, 3); c.beginPath(); c.arc(CX, gy, 58, 0, TAU); c.stroke();
    } else {
      /* a gold ice giant cut open, its rings turning on their side */
      var ry = CY;
      c.fillStyle = 'rgba(255,216,74,0.25)'; circ(c, CX, ry, 50);
      c.fillStyle = 'rgba(255,216,74,0.45)'; circ(c, CX, ry, 42);
      c.fillStyle = GOLD; circ(c, CX, ry, 13 + 2 * Math.sin(t * 3));
      var w = 12 + 9 * Math.sin(t * 1.5);
      nib(c, GOLD, 2.5); c.beginPath(); c.ellipse(CX, ry, Math.abs(w), 62, 0, 0, TAU); c.stroke();
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], CX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), CX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { rocky: 'a solid surface', gas: 'hydrogen and helium', ice: 'water and methane' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which kind', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var PK = GG.PlanetKinds = GG.dr.kit('planetkinds', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = PK.order, cardOf = PK.cardOf, kindOf = PK.kindOf;
  GG.pickTable(PK, {
    key: 'planetkinds', pre: 'pk', per: PER_DAY, order: order, qs: QS, facts: GG.PLANET_KIND_FACTS, next: 'nextCard',
    intro: 'The eight planets are three kinds. Rocky planets have solid surfaces, gas giants are made mostly of hydrogen and helium, and ice giants mostly of water, methane and ammonia.',
    q: 'Is it a rocky planet, a gas giant or an ice giant?',
    run: 'Watch the planet\u2026', more: 'And a question about the planets:',
    at: 'the planet board'
  });
  GG.tableBase(PK, { label: ['GIANTS', 'planet board'], prompt: ['Tap to find out about rocky planets and giants', 'Tap to look at today\u2019s planet cards'], spot: [183, 1180, 300, 9, true, 2], key: 'planetkinds', pre: 'pk', hint: 'Near here there is a planet board. Is each one a rocky planet, a gas giant or an ice giant?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little gold ringed planet on a dark board, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = GOLD; c.beginPath(); c.arc(0, -31, 7, 0, Math.PI * 2); c.fill();
      c.strokeStyle = GOLD; c.lineWidth = 2; c.beginPath(); c.ellipse(0, -31, 13, 4, -0.3, 0, Math.PI * 2); c.stroke();
    }], draw: ['pk-stage', GG.dr.scene(PK, 'screen-planetkinds', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
