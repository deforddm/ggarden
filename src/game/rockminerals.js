/* Guin's Garden - v1.376: Quartz, feldspar, mica or calcite?

   A board of four of the commonest minerals that rocks are made of: on the
   left of the card, a picture about one of them: quartz (clear or white,
   its crystals six-sided with pointed ends; most of our glass comes from
   it, and it helps clocks and radios work), feldspar (over half of the
   Earth's crust; its name from the German for field and crystal;
   moonstone is a kind of it), mica (it peels into thin sheets; big clear
   sheets were once windows, called Muscovy glass; its flakes make the
   sparkle in pretend snow) or calcite (it fizzes with acid; corals,
   snails and clams build their shells of it; it makes the decorations in
   caves); on the right, four little windows, where the card's one lights
   up in gold and comes to life. Each day three cards come up, one at a
   time, out of twelve, and she says which it is. The rock boards have
   the kinds of rock, hardness, lustre and streak, gems and meteorites,
   but none on these minerals themselves.
   Checked (December 2026):
   - University of Minnesota, Common Minerals, quartz: one of the most
     common minerals, as it is stable at the Earth's surface; crystals
     most commonly hexagonal prisms with pyramid-like ends; usually clear
     or white; hardness 7; the source of most of our society's glass; its
     piezoelectric crystals led to their use in radio systems and
     timepieces.
   - Common Minerals, potassium feldspar: over half the Earth's crust is
     the feldspars; typically pink, reddish or white; they break down in
     the end to clay minerals; ground up with clay and quartz and fired
     for ceramics and porcelain; glassy crystals with a bluish shimmer are
     moonstones; the name from the German feld, field, and spar, crystal.
   - Common Minerals, muscovite: one perfect cleavage into thin sheets or
     flakes; big thin clear sheets were used for windows in homes and
     churches; the name from the old name for the land near Moscow, where
     the sheets were known as Muscovy glass; its flakes make the sparkle
     in artificial snow for Christmas decorations. Geology.com, muscovite:
     the most common mica; it adds glitter to paints and cosmetics.
   - Common Minerals, calcite: it reacts with dilute acid and effervesces,
     with small bubbles; hardness 3; the main mineral of limestone, marble
     and chalk; it forms cave decorations; corals, snails, clams and
     others use calcite and aragonite for their shells.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.rockminerals = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(48,40,58,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9135;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'qua', name: 'Quartz', short: 'Quartz', secret: 'Clear, six-sided' },
    { id: 'fel', name: 'Feldspar', short: 'Feldspar', secret: 'Half the crust' },
    { id: 'mic', name: 'Mica', short: 'Mica', secret: 'Peels into sheets' },
    { id: 'cal', name: 'Calcite', short: 'Calcite', secret: 'Fizzes in acid' }
  ];
  var CARDS = [
    { id: 'glass', k: 'qua', name: 'Made into glass', ask: 'Most of the glass that people make comes from this mineral.',
      says: 'Quartz! It is one of the commonest minerals of all.' },
    { id: 'timing', k: 'qua', name: 'Keeps time', ask: 'A tiny crystal of it helps watches, clocks and radios to work.',
      says: 'Quartz! It is very hard, 7 on the scale of hardness.' },
    { id: 'points', k: 'qua', name: 'Six-sided points', ask: 'Its crystals are most often six-sided, with pointed ends like a pencil.',
      says: 'Quartz! It is usually clear or white.' },
    { id: 'crust', k: 'fel', name: 'More than half', ask: 'Over half of the Earth\u2019s crust is made of this group of minerals.',
      says: 'Feldspar! It is the commonest mineral group of all.' },
    { id: 'field', k: 'fel', name: 'Field crystal', ask: 'Its name comes from the German words for a field and a crystal.',
      says: 'Feldspar! Feld is German for field.' },
    { id: 'moon', k: 'fel', name: 'Moonstone', ask: 'Moonstone, with its bluish shimmer, is one kind of this mineral.',
      says: 'Feldspar! Feldspars are often pink, reddish or white.' },
    { id: 'muscovy', k: 'mic', name: 'Muscovy glass', ask: 'Big, clear sheets of it were once used as windows, and were called Muscovy glass.',
      says: 'Mica! Muscovy was the old name for the land round Moscow.' },
    { id: 'snow', k: 'mic', name: 'Snowy sparkle', ask: 'Its flakes make the sparkle in pretend snow for decorations.',
      says: 'Mica! It adds glitter to paint and make-up too.' },
    { id: 'book', k: 'mic', name: 'Like a book', ask: 'It peels apart into thin, flat sheets, like the pages of a book.',
      says: 'Mica! It splits along one flat plane, again and again.' },
    { id: 'fizz', k: 'cal', name: 'Fizzy bubbles', ask: 'A drop of weak acid on it makes it fizz with tiny bubbles.',
      says: 'Calcite! The bubbles are a gas called carbon dioxide.' },
    { id: 'shells', k: 'cal', name: 'Shells and coral', ask: 'Corals, snails and clams use this mineral to build their shells.',
      says: 'Calcite! Limestone and marble are made of it too.' },
    { id: 'caves', k: 'cal', name: 'Cave decorations', ask: 'It makes the icicle shapes and other decorations in caves.',
      says: 'Calcite! Chalk is made of it as well.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'glassq', q: 'What is most of our glass made from?',
      opts: ['Quartz', 'Mica', 'Calcite'], right: 0,
      why: 'Most of the glass people make comes from quartz.' },
    { id: 'shape', q: 'What shape are quartz crystals, most often?',
      opts: ['Six-sided', 'Round', 'Star-shaped'], right: 0,
      why: 'Quartz crystals are most often six-sided, with pointed ends.' },
    { id: 'crustq', q: 'How much of the Earth\u2019s crust is made of feldspars?',
      opts: ['Over half', 'None of it', 'All of it'], right: 0,
      why: 'Over half of the Earth\u2019s crust is made of the feldspars.' },
    { id: 'feld', q: 'What does feld mean in German?',
      opts: ['Field', 'Stone', 'River'], right: 0,
      why: 'Feld is German for field, and spar means crystal.' },
    { id: 'name', q: 'Where does the name muscovite come from?',
      opts: ['Muscovy, round Moscow', 'A mouse', 'A muscle'], right: 0,
      why: 'Muscovy was the old name for the land round Moscow.' },
    { id: 'sparkle', q: 'What can flakes of mica make sparkle?',
      opts: ['Pretend snow', 'Rain', 'Wood'], right: 0,
      why: 'Mica flakes make the sparkle in pretend snow.' },
    { id: 'acid', q: 'What does calcite do with a drop of weak acid?',
      opts: ['It fizzes', 'It glows', 'It sings'], right: 0,
      why: 'Calcite fizzes with tiny bubbles.' },
    { id: 'shellq', q: 'Which animals use calcite to build their shells?',
      opts: ['Corals and snails', 'Frogs', 'Owls'], right: 0,
      why: 'Corals, snails and clams build their shells of calcite.' }
  ];
  GG.ROCKMINERALS_FACTS = [
    'Rocks are made of minerals, and quartz, feldspar, mica and calcite are four of the commonest.',
    'Quartz is one of the most common minerals, because it lasts so well at the Earth\u2019s surface.',
    'Quartz crystals are most often six-sided, with pointed ends, and quartz is usually clear or white.',
    'Quartz is very hard, 7 on the scale of hardness.',
    'Most of the glass people make comes from quartz, and quartz crystals help clocks and radios to work.',
    'Over half of the Earth\u2019s crust is made of the feldspars.',
    'The name feldspar comes from the German words for a field and a crystal.',
    'Feldspars are often pink, reddish or white, and moonstone, with its bluish shimmer, is a kind of feldspar.',
    'In time, feldspar breaks down to make clay, and ground feldspar goes into porcelain.',
    'Mica splits into thin sheets or flakes, and muscovite is the commonest kind of mica.',
    'Big, clear sheets of muscovite were once used as windows, and called Muscovy glass, after the land round Moscow.',
    'Mica flakes add sparkle to paint, make-up and the pretend snow of decorations.',
    'Calcite fizzes with tiny bubbles when a drop of weak acid is put on it.',
    'Calcite is the main mineral of limestone, marble and chalk, and it makes the decorations in caves.',
    'Corals, snails and clams use calcite to build their shells.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#30283a';
  var QZ = '#eef4fa', QZ_D = '#b8c8d8', FS = '#e8a090', FS_D = '#c07868', MC = '#d8c8a0', MC_D = '#a8946a', CA = '#f4e0b0', CA_D = '#c8a870';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function word(c, txt, x, y, col, size) {
    c.font = '800 ' + (size || 16) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  /* one six-sided quartz crystal standing up from (x, y), w wide, h tall,
     leaning by a, with its pointed end */
  function crystal(c, x, y, w, h, a, col, dark) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    var t = h - w * 0.9;
    poly(c, [-w / 2, 0, -w / 2, -t, 0, -h, 0, 0], col || QZ);
    poly(c, [0, 0, 0, -h, w / 2, -t, w / 2, 0], dark || QZ_D);
    nib(c, 'rgba(255,255,255,0.8)', Math.max(1, w * 0.06)); sline(c, -w * 0.25, -w * 0.2, -w * 0.25, -t + w * 0.1);
    nib(c, 'rgba(90,110,130,0.5)', Math.max(1, w * 0.04)); c.beginPath(); c.moveTo(-w / 2, -t); c.lineTo(0, -h); c.lineTo(w / 2, -t); c.stroke(); sline(c, 0, 0, 0, -h);
    c.restore();
  }
  /* a stack of mica sheets, n thick, the top one lifted by lift (0 to 1) */
  function micaBook(c, x, y, w, n, lift) {
    for (var i = 0; i < n; i++) { c.fillStyle = i % 2 ? MC : '#e4d6b4'; c.fillRect(x - w / 2, y - i * 3, w, 3); }
    nib(c, MC_D, 1); c.strokeRect(x - w / 2, y - n * 3 + 3, w, n * 3);
    if (lift > 0) {
      c.save(); c.translate(x - w / 2, y - n * 3); c.rotate(-0.9 * lift);
      c.fillStyle = 'rgba(240,232,208,0.95)'; c.fillRect(0, -3, w, 3);
      nib(c, MC_D, 1); c.strokeRect(0, -3, w, 3);
      c.restore();
    }
  }
  function bubble(c, x, y, r) { nib(c, 'rgba(120,150,190,0.85)', 1.4); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.fillStyle = 'rgba(255,255,255,0.7)'; circ(c, x - r * 0.35, y - r * 0.35, r * 0.25); }
  /* a lump of pale calcite, with its slanting faces */
  function calciteLump(c, x, y, s) {
    poly(c, [x - 40 * s, y, x - 26 * s, y - 34 * s, x + 30 * s, y - 38 * s, x + 44 * s, y - 4 * s], CA);
    poly(c, [x - 26 * s, y - 34 * s, x - 10 * s, y - 50 * s, x + 44 * s, y - 52 * s, x + 30 * s, y - 38 * s], '#fbeccc');
    poly(c, [x + 30 * s, y - 38 * s, x + 44 * s, y - 52 * s, x + 56 * s, y - 18 * s, x + 44 * s, y - 4 * s], CA_D);
  }
  /* a slab of rock with pink feldspar blocks in it, and grey quartz and black mica bits */
  function granite(c, x, y, w, h) {
    c.fillStyle = '#d8d4d0'; c.fillRect(x, y, w, h);
    var i;
    for (i = 0; i < 14; i++) { var bx = x + 4 + (i * 37) % (w - 18), by = y + 4 + (i * 23) % (h - 14); c.fillStyle = i % 3 ? FS : '#f0b8a8'; c.fillRect(bx, by, 12 + (i % 3) * 3, 8 + (i % 2) * 3); }
    c.fillStyle = '#9aa2aa'; for (i = 0; i < 12; i++) ell(c, x + 6 + (i * 53) % (w - 10), y + 6 + (i * 31) % (h - 10), 3, 2.4);
    c.fillStyle = '#2a2a2a'; for (i = 0; i < 10; i++) c.fillRect(x + 8 + (i * 41) % (w - 14), y + 5 + (i * 29) % (h - 10), 3, 2);
  }
  function moonstone(c, x, y, r, glow) {
    c.fillStyle = '#e8eef4'; ell(c, x, y, r, r * 0.75);
    var g = c.createRadialGradient(x - r * 0.2 + glow * r * 0.4, y - r * 0.2, 1, x, y, r);
    g.addColorStop(0, 'rgba(140,190,255,0.95)'); g.addColorStop(0.6, 'rgba(170,200,240,0.4)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; ell(c, x, y, r, r * 0.75);
    c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, x - r * 0.35, y - r * 0.3, r * 0.22, r * 0.12, -0.4);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, '#eef0f6', '#e2e4ee');
    if (id === 'glass') {
      /* a glass bottle and a glass beside a little heap of quartz sand */
      c.fillStyle = 'rgba(150,200,230,0.55)'; rr(c, 44, 120, 44, 120, 14); rr(c, 56, 92, 20, 36, 6);
      nib(c, 'rgba(90,140,180,0.8)', 2); c.strokeRect(44, 120, 44, 120);
      c.fillStyle = 'rgba(150,200,230,0.55)'; c.beginPath(); c.moveTo(110, 170); c.lineTo(150, 170); c.lineTo(144, 240); c.lineTo(116, 240); c.closePath(); c.fill();
      c.fillStyle = '#efe4c8'; c.beginPath(); c.moveTo(150, 250); c.quadraticCurveTo(178, 206, 200, 250); c.closePath(); c.fill();
      c.fillStyle = '#ffffff'; for (i = 0; i < 14; i++) circ(c, 160 + (i * 7) % 34, 236 + (i * 5) % 12, 1.4);
      crystal(c, 176, 206, 14, 34, 0.1);
      tag(c, 'made into glass', 110, 282);
    } else if (id === 'timing') {
      /* a watch, with a tiny crystal inside it */
      c.fillStyle = '#8a6a4a'; rr(c, 92, 64, 36, 200, 10);
      c.fillStyle = '#c8ccd4'; circ(c, 110, 164, 54); c.fillStyle = '#ffffff'; circ(c, 110, 164, 46);
      nib(c, INK, 2); for (i = 0; i < 12; i++) { var a = i / 12 * TAU; sline(c, 110 + Math.cos(a) * 38, 164 + Math.sin(a) * 38, 110 + Math.cos(a) * 43, 164 + Math.sin(a) * 43); }
      nib(c, INK, 3.4); sline(c, 110, 164, 110, 134); nib(c, INK, 2.4); sline(c, 110, 164, 132, 176);
      c.fillStyle = 'rgba(255,255,255,0.9)'; rr(c, 150, 92, 46, 48, 10);
      crystal(c, 173, 132, 12, 32, 0);
      tag(c, 'keeps time', 110, 282);
    } else if (id === 'points') {
      c.fillStyle = '#b8b0a8'; ell(c, 110, 242, 80, 22);
      crystal(c, 70, 240, 22, 92, -0.35); crystal(c, 150, 240, 22, 96, 0.35);
      crystal(c, 92, 240, 26, 130, -0.12); crystal(c, 128, 242, 26, 118, 0.14);
      crystal(c, 110, 244, 30, 150, 0);
      tag(c, 'six-sided points', 110, 282);
    } else if (id === 'crust') {
      /* a slice of the Earth, its thin crust half in pink */
      var A0 = -Math.PI * 0.75, A1 = -Math.PI * 0.25;
      c.fillStyle = '#e8b060'; c.beginPath(); c.moveTo(110, 256); c.arc(110, 256, 116, A0, A1); c.closePath(); c.fill();
      c.fillStyle = '#d87a3a'; c.beginPath(); c.moveTo(110, 256); c.arc(110, 256, 74, A0, A1); c.closePath(); c.fill();
      c.fillStyle = '#f0d040'; c.beginPath(); c.moveTo(110, 256); c.arc(110, 256, 34, A0, A1); c.closePath(); c.fill();
      c.lineCap = 'butt';
      nib(c, '#b8a8a0', 12); c.beginPath(); c.arc(110, 256, 121, A0, A1); c.stroke();
      nib(c, FS, 12); c.beginPath(); c.arc(110, 256, 121, A0, (A0 + A1) / 2 + 0.02); c.stroke();
      c.lineCap = 'round';
      tag(c, 'more than half', 110, 282);
    } else if (id === 'field') {
      backdrop(c, 18, 54, 184, 248, '#cfe6f6', '#eef6fb');
      c.fillStyle = '#8ac060'; c.fillRect(18, 190, 184, 114);
      nib(c, '#5a9a3a', 2); for (i = 0; i < 24; i++) sline(c, 24 + i * 8, 262, 26 + i * 8, 248);
      /* a pink feldspar crystal lying in the field */
      poly(c, [80, 236, 92, 206, 140, 206, 150, 236], FS);
      poly(c, [92, 206, 104, 190, 152, 190, 140, 206], '#f4c0b0');
      poly(c, [140, 206, 152, 190, 162, 218, 150, 236], FS_D);
      c.fillStyle = '#ffffff'; rr(c, 44, 82, 132, 40, 10); word(c, 'feld + spar', 110, 102, INK, 18);
      tag(c, 'field crystal', 110, 282);
    } else if (id === 'moon') {
      c.fillStyle = '#3a3450'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#fffbe0'; circ(c, 160, 92, 16); c.fillStyle = '#3a3450'; circ(c, 167, 88, 14);
      moonstone(c, 110, 180, 54, 0.4);
      tag(c, 'moonstone', 110, 282);
    } else if (id === 'muscovy') {
      /* an old window with small panes of mica, and a round-topped tower */
      c.fillStyle = '#c8d8e8'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#e8c040'; ell(c, 166, 112, 18, 22); c.fillRect(150, 112, 32, 70); c.beginPath(); c.moveTo(166, 82); c.lineTo(170, 92); c.lineTo(162, 92); c.closePath(); c.fill();
      c.fillStyle = '#8a5a30'; c.fillRect(36, 92, 104, 160);
      for (var gy = 0; gy < 4; gy++) for (var gx = 0; gx < 3; gx++) { c.fillStyle = (gx + gy) % 2 ? 'rgba(230,214,170,0.92)' : 'rgba(222,204,160,0.92)'; c.fillRect(44 + gx * 32, 100 + gy * 37, 28, 33); }
      c.fillStyle = 'rgba(255,255,255,0.5)'; for (i = 0; i < 6; i++) c.fillRect(48 + (i % 3) * 32, 104 + Math.floor(i / 3) * 74, 10, 3);
      tag(c, 'Muscovy glass', 110, 282);
    } else if (id === 'snow') {
      /* a little tree in pretend snow, all sparkling */
      c.fillStyle = '#2a3a5a'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#f4f6fa'; ell(c, 110, 250, 100, 26);
      c.fillStyle = '#3a8a4a'; c.beginPath(); c.moveTo(110, 90); c.lineTo(160, 230); c.lineTo(60, 230); c.closePath(); c.fill();
      c.fillStyle = '#f4f6fa'; for (i = 0; i < 5; i++) ell(c, 82 + i * 14, 200 - (i % 2) * 40, 12, 4);
      c.fillStyle = '#ffffff'; for (i = 0; i < 26; i++) { var sx = 26 + (i * 47) % 170, sy = 70 + (i * 31) % 190; c.fillRect(sx - 0.8, sy - 3, 1.6, 6); c.fillRect(sx - 3, sy - 0.8, 6, 1.6); }
      tag(c, 'snowy sparkle', 110, 282);
    } else if (id === 'book') {
      micaBook(c, 110, 236, 110, 18, 0);
      for (i = 0; i < 3; i++) { c.save(); c.translate(56, 182 - i * 12); c.rotate(-0.35 - i * 0.28); c.fillStyle = 'rgba(240,232,208,0.95)'; c.fillRect(0, -3, 110, 3); nib(c, MC_D, 1); c.strokeRect(0, -3, 110, 3); c.restore(); }
      tag(c, 'like a book', 110, 282);
    } else if (id === 'fizz') {
      calciteLump(c, 96, 244, 1.3);
      c.fillStyle = 'rgba(150,200,240,0.9)'; ell(c, 110, 86, 7, 10);
      c.fillStyle = 'rgba(150,200,240,0.9)'; ell(c, 110, 182, 18, 5);
      for (i = 0; i < 10; i++) bubble(c, 94 + (i * 13) % 34, 172 - (i * 11) % 60, 3 + (i % 3));
      tag(c, 'fizzy bubbles', 110, 282);
    } else if (id === 'shells') {
      backdrop(c, 18, 54, 184, 248, '#a8d8f0', '#5aa8d8');
      c.fillStyle = '#f0d8a8'; c.fillRect(18, 236, 184, 70);
      /* a branching coral and a spiral snail shell */
      nib(c, '#f08a70', 9); c.beginPath(); c.moveTo(66, 240); c.lineTo(66, 170); c.moveTo(66, 200); c.lineTo(44, 160); c.moveTo(66, 190); c.lineTo(90, 150); c.moveTo(66, 170); c.lineTo(60, 130); c.stroke();
      c.fillStyle = '#f4e0c0'; circ(c, 146, 210, 30);
      nib(c, '#b8865a', 4); c.beginPath(); for (i = 0; i < 60; i++) { var aa = i / 60 * TAU * 2.2, rad = 28 * (1 - i / 66); c.lineTo(146 + Math.cos(aa) * rad, 210 + Math.sin(aa) * rad); } c.stroke();
      tag(c, 'shells and coral', 110, 282);
    } else if (id === 'caves') {
      c.fillStyle = '#4a3a30'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = CA;
      for (i = 0; i < 6; i++) { var cx = 34 + i * 30, L = 40 + (i * 23) % 50; c.beginPath(); c.moveTo(cx - 8, 54); c.lineTo(cx + 8, 54); c.lineTo(cx, 54 + L); c.closePath(); c.fill(); }
      for (i = 0; i < 4; i++) { var mx = 50 + i * 40, H2 = 30 + (i * 19) % 40; c.beginPath(); c.moveTo(mx - 10, 262); c.lineTo(mx + 10, 262); c.lineTo(mx, 262 - H2); c.closePath(); c.fill(); }
      c.fillStyle = '#6a5a4a'; c.fillRect(18, 262, 184, 42);
      tag(c, 'cave decorations', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#30283a';
  var IX = { qua: 238, fel: 284, mic: 330, cal: 376 }, IY = 86;
  var WX = { qua: 222, fel: 310, mic: 222, cal: 310 }, WY = { qua: 140, fel: 140, mic: 206, cal: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* the glint of light going up the quartz crystal, 0 at its foot to 1 at its point */
  function glint(t) { return ease(clamp(beat(t) / 0.7, 0, 1)); }
  /* how far the top mica sheet is lifted, 0 lying flat to 1 */
  function peel(t) { var p = beat(t); return p < 0.15 ? 0 : p < 0.6 ? ease((p - 0.15) / 0.45) : p < 0.85 ? 1 : clamp(1 - (p - 0.85) / 0.15, 0, 1); }
  /* the drop of acid falling onto the calcite (0 to 1), then the bubbles rising (0 to 1) */
  function drip(t) { var p = beat(t); return p < 0.3 ? { fall: p / 0.3, fizz: 0 } : { fall: 1, fizz: (p - 0.3) / 0.7 }; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    backdrop(c, x, y, WW, WH, '#eef0f6', '#e2e4ee');
    var i;
    if (k === 'qua') {
      crystal(c, x + 42, y + 60, 20, 54, 0);
      if (lit) { var gp = glint(t), gy = y + 58 - gp * 50; c.fillStyle = 'rgba(255,255,255,0.95)'; c.beginPath(); c.moveTo(x + 42, gy - 6); c.lineTo(x + 44, gy); c.lineTo(x + 42, gy + 6); c.lineTo(x + 40, gy); c.closePath(); c.fill(); c.fillRect(x + 36, gy - 0.8, 12, 1.6); }
    } else if (k === 'fel') {
      granite(c, x, y + 32, WW, 30);
      moonstone(c, x + 42, y + 18, 15, lit ? Math.sin(t * 2.4) : 0);
    } else if (k === 'mic') {
      micaBook(c, x + 42, y + 56, 56, 6, lit ? peel(t) : 0);
    } else {
      calciteLump(c, x + 30, y + 60, 0.5);
      if (lit) {
        var d = drip(t);
        if (d.fizz === 0) { c.fillStyle = 'rgba(120,180,230,0.95)'; ell(c, x + 42, y + 6 + d.fall * 28, 3, 4); }
        else { c.fillStyle = 'rgba(150,200,240,0.8)'; ell(c, x + 42, y + 36, 9, 2.6); for (i = 0; i < 5; i++) bubble(c, x + 34 + i * 4, y + 34 - ((d.fizz * 30 + i * 7) % 26), 2 + (i % 2)); }
      }
    }
    c.restore();
  }
  var SAY = { qua: 'a crystal catching light', fel: 'a moonstone glowing', mic: 'a sheet peeling off', cal: 'fizzing with bubbles' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-rockminerals', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef0f6'; circ(c, x, y, 15);
    c.lineCap = 'round';
    if (k === 'qua') crystal(c, x, y + 11, 9, 22, 0);
    else if (k === 'fel') { poly(c, [x - 9, y + 7, x - 6, y - 3, x + 8, y - 3, x + 10, y + 7], FS); poly(c, [x - 6, y - 3, x - 2, y - 8, x + 11, y - 8, x + 8, y - 3], '#f4c0b0'); }
    else if (k === 'mic') micaBook(c, x, y + 6, 20, 4, 0.5);
    else { calciteLump(c, x - 2, y + 9, 0.22); bubble(c, x - 3, y - 6, 2); bubble(c, x + 3, y - 9, 1.6); }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which mineral is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.RockMinerals = GG.dr.kit('rockminerals', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.glint = glint; SET.peel = peel; SET.drip = drip;
  GG.pickTable(SET, {
    key: 'rockminerals', pre: 'ue', per: PER_DAY, order: order, qs: QS, facts: GG.ROCKMINERALS_FACTS, next: 'nextCard',
    intro: 'Here are four of the commonest minerals that rocks are made of.',
    q: 'Which is it?',
    run: 'Off to find out\u2026', more: 'And a question about the minerals in rocks:',
    at: 'the quartz or mica board'
  });
  GG.tableBase(SET, { label: ['QUARTZ OR MICA', 'quartz or mica board'], prompt: ['Tap to look at the minerals in rocks', 'Tap to look at today\u2019s quartz or mica cards'], spot: [303, 1180, 300, 14, true, 2], key: 'rockminerals', pre: 'ue', hint: 'Near here there is a quartz or mica board. Is each card about quartz, feldspar, mica or calcite?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold crystal on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#30283a'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#ffd84a'; c.beginPath(); c.moveTo(-6, -20); c.lineTo(-6, -38); c.lineTo(0, -46); c.lineTo(6, -38); c.lineTo(6, -20); c.closePath(); c.fill();
      c.fillStyle = '#e8b820'; c.beginPath(); c.moveTo(0, -20); c.lineTo(0, -46); c.lineTo(6, -38); c.lineTo(6, -20); c.closePath(); c.fill();
    }], draw: ['ue-stage', GG.dr.scene(SET, 'screen-rockminerals', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
