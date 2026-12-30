/* Guin's Garden - v1.438: Ripples, mud cracks, cross-bedding or raindrops?

   A board of four shapes that can be left in rock as mud and sand are
   laid down: ripple marks, mud cracks, cross-bedding and raindrop
   prints. Each day three cards come up, each about one of them, and she
   says which it is about. On the board on the right, the card's one forms
   in its little window: water flows over sand and ripples rise, a puddle
   of mud dries out and cracks, sand blows over a dune and slides down its
   steep side in slanting layers, or drops of rain fall on soft mud and
   leave little dents.

   Sources (Wikipedia, Sedimentary structures, Paleoatmosphere and Rain):
   - sedimentary structures: features in sediments and sedimentary rocks
     formed when they were laid down; they help show the original way up
     of the layers;
   - ripple marks: usually form with flowing water; ones made by a two way
     current, such as waves on a beach, have pointed crests and rounded
     troughs and lean neither way; ones made by a one way current, such as
     a river or the wind in a desert, lean one way, and show which way the
     current went;
   - mud cracks: form when mud loses its water, shrinks and cracks; they
     show that the mud was soaked and then open to the air; they curl
     upwards, so they show which way up the layers were;
   - cross-bedding: layers laid down by wind or water at a slant, as much
     as 35 degrees from flat; it forms on the steeper slopes of sand dunes;
     in dunes made by the wind it can be complicated, as the wind changes
     direction;
   - raindrop impressions: form where raindrops hit bare sediment; rain on
     fresh volcanic ash can leave dimples that are fossilised; a 2012 study
     of raindrop prints in volcanic ash 2,700 million years old, in South
     Africa, found that the air then was less than twice as dense as now.
   (No other board has these, so this board keeps to them.)

   Other files: index.html (#screen-sedmarks), css/style.css (#xt-stage),
   src/data/changelog.js and the notebook's topic list (Rocks and the
   Earth, with minerals with surprising powers). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(94,70,48,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10995;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'rip', name: 'Ripple marks', short: 'Ripples', secret: 'Little waves in sand' },
    { id: 'mud', name: 'Mud cracks', short: 'Mud cracks', secret: 'Dried mud, split up' },
    { id: 'crb', name: 'Cross-bedding', short: 'Cross-bedding', secret: 'Layers on a slant' },
    { id: 'rdp', name: 'Raindrop prints', short: 'Raindrops', secret: 'Little round dents' }
  ];
  var CARDS = [
    { id: 'flowwater', k: 'rip', name: 'Flowing water', ask: 'They usually form where water flows over sand, and the wind can make them in a desert too.',
      says: 'Ripple marks! They can be kept in rock for millions of years.' },
    { id: 'beachwaves', k: 'rip', name: 'Waves on a beach', ask: 'On a beach, waves going back and forth make ones with pointed tops and rounded hollows.',
      says: 'Ripple marks! Those ones lean neither way.' },
    { id: 'whichway', k: 'rip', name: 'Which way it flowed', ask: 'Ones made by a river, flowing one way, lean over, so they show which way the water went.',
      says: 'Ripple marks! The wind in a desert makes leaning ones too.' },
    { id: 'driedout', k: 'mud', name: 'Drying out', ask: 'They form when wet mud loses its water, shrinks and splits apart.',
      says: 'Mud cracks! The mud splits into pieces with gaps between.' },
    { id: 'wetdry', k: 'mud', name: 'Wet, then dry', ask: 'Found in rock, they show that the mud was once soaked with water, then left open to the air.',
      says: 'Mud cracks! The mud must have dried out in the open.' },
    { id: 'curlup', k: 'mud', name: 'Curled upwards', ask: 'Their edges curl upwards, so they show which way up the rock first was.',
      says: 'Mud cracks! Geologists use them to tell top from bottom.' },
    { id: 'slant35', k: 'crb', name: 'Up to 35 degrees', ask: 'Its layers were laid down by wind or water at a slant, as steep as 35 degrees from flat.',
      says: 'Cross-bedding! Its layers lie at a slant.' },
    { id: 'duneslope', k: 'crb', name: 'Dune slopes', ask: 'It forms as sand piles up and slides on the steep side of a sand dune.',
      says: 'Cross-bedding! Sand dunes on land make it.' },
    { id: 'shiftwind', k: 'crb', name: 'Shifting winds', ask: 'In old dunes made by the wind it can be very tangled, because the wind kept changing direction.',
      says: 'Cross-bedding! The slanting layers cross each other.' },
    { id: 'hitbyrain', k: 'rdp', name: 'Hit by rain', ask: 'Little dents made where drops of rain hit soft, bare mud or sand.',
      says: 'Raindrop prints! Some were made long, long ago.' },
    { id: 'volcash', k: 'rdp', name: 'In volcanic ash', ask: 'Rain falling on fresh volcanic ash can leave little dimples, which later turn to stone.',
      says: 'Raindrop prints! Soft ash keeps their shape well.' },
    { id: 'oldair', k: 'rdp', name: 'Clues to old air', ask: 'In 2012, scientists used ones about 2,700 million years old to work out how dense the air was then.',
      says: 'Raindrop prints! The air was less than twice as dense as now.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'beachq', q: 'What makes ripple marks with pointed tops on a beach?',
      opts: ['Waves', 'Crabs', 'Moonlight'], right: 0,
      why: 'Waves going back and forth make them.' },
    { id: 'mudq', q: 'Mud cracks form when wet mud does what?',
      opts: ['Dries and shrinks', 'Freezes solid', 'Turns to sand grains'], right: 0,
      why: 'Mud cracks form when wet mud dries out, shrinks and splits apart.' },
    { id: 'upq', q: 'Which way do the edges of mud cracks curl?',
      opts: ['Upwards', 'Downwards', 'Sideways'], right: 0,
      why: 'They curl upwards, so they show which way up a rock first was.' },
    { id: 'angleq', q: 'How steep can the slanting layers of cross-bedding be?',
      opts: ['35 degrees', '90 degrees', '5 degrees'], right: 0,
      why: 'They can be as steep as 35 degrees from flat.' },
    { id: 'duneq', q: 'Cross-bedding forms on the steep side of what?',
      opts: ['A sand dune', 'A volcano', 'An iceberg'], right: 0,
      why: 'It forms on the steep side of a sand dune.' },
    { id: 'airq', q: 'Raindrop prints 2,700 million years old helped scientists learn about what?',
      opts: ['The air', 'The sea', 'The Moon'], right: 0,
      why: 'They helped work out how dense the air was then.' },
    { id: 'whereq', q: 'Where were those raindrop prints, 2,700 million years old, found?',
      opts: ['South Africa', 'Iceland', 'Japan'], right: 0,
      why: 'They were found in South Africa.' },
    { id: 'riverq', q: 'Ripple marks made by a river lean one way. What do they show?',
      opts: ['Which way it flowed', 'How deep it was', 'How cold it was'], right: 0,
      why: 'They show which way the water flowed.' }
  ];
  GG.SEDMARKS_FACTS = [
    'Ripple marks, mud cracks, cross-bedding and raindrop prints are shapes made as mud and sand were laid down, then kept in the rock.',
    'Ripple marks usually form where water flows over sand, and the wind can make them in deserts too.',
    'On beaches, waves going back and forth make ripple marks with pointed tops and rounded hollows.',
    'Ripple marks made by a river lean one way, so they show which way the water flowed long ago.',
    'Mud cracks form when wet mud dries out, shrinks and splits.',
    'Mud cracks in rock show that the mud was once soaked with water, then left open to the air.',
    'The edges of mud cracks curl upwards, so they show geologists which way up a rock first was.',
    'Cross-bedding is layers laid down by wind or water at a slant, up to 35 degrees from flat.',
    'Cross-bedding forms on the steep side of sand dunes.',
    'Raindrop prints are little dents made by raindrops hitting soft, bare mud, sand or ash.',
    'In 2012, scientists used raindrop prints about 2,700 million years old, from South Africa, to work out how dense the air was then.',
    'They found that the air then was less than twice as dense as the air today.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SAND = '#e2c690', SANDD = '#c4a264', SANDL = '#f2deb2', MUD = '#9a7650', MUDL = '#b8946a', MUDD = '#5e442c',
    STONE = '#d0a274', STONED = '#a87c50', STONEL = '#e4bc8e', SKY0 = '#bfe2f6', SKY1 = '#e8f4fa', WATER = 'rgba(96,160,214,0.5)', DROP = '#6aa8e0';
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
  /* ripple marks seen from above, on sand from (x, y), w by h, one crest
     every gap; lean from 0 (even, as waves make) to 1 (leaning, as a river
     makes); a, how strong they are, 0 to 1 */
  function rippleField(c, x, y, w, h, gap, lean, a) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.fillStyle = SAND; c.fillRect(x, y, w, h);
    if (a <= 0) { c.restore(); return; }
    c.globalAlpha *= clamp(a, 0, 1);
    for (var yy = y - gap; yy < y + h + gap; yy += gap) {
      var path = function (dy) { c.beginPath(); for (var xx = x; xx <= x + w + 4; xx += 4) { var py = yy + dy + Math.sin((xx - x) / 23 + yy * 0.05) * gap * 0.18; if (xx === x) c.moveTo(xx, py); else c.lineTo(xx, py); } };
      /* the shaded side, wide on the lee side of a leaning ripple */
      nib(c, SANDD, gap * (0.22 + 0.18 * lean)); path(gap * (0.18 + 0.12 * lean)); c.stroke();
      nib(c, SANDL, gap * (0.18 - 0.08 * lean)); path(-gap * (0.12 - 0.04 * lean)); c.stroke();
      nib(c, '#fff0cc', 1.2); path(0); c.stroke();
    }
    c.restore();
  }
  /* ripples seen from the side, along a line from x0 to x1 at y: h tall,
     one every gap; lean as above. The sand below is filled down to yb */
  function rippleSide(c, x0, x1, y, yb, gap, h, lean, col, dcol) {
    c.fillStyle = col || SAND; c.beginPath(); c.moveTo(x0, yb);
    for (var x = x0; x <= x1 + 0.5; x += 1) {
      var u = (((x - x0) % gap) + gap) % gap / gap, v;
      if (lean > 0.5) v = u < 0.72 ? 0.5 - 0.5 * Math.cos(Math.PI * u / 0.72) : 0.5 + 0.5 * Math.cos(Math.PI * (u - 0.72) / 0.28);   /* a long gentle side and a short steep one: leaning */
      else v = Math.pow(1 - Math.abs(2 * u - 1), 1.6);                                            /* narrow tops, wide rounded hollows */
      c.lineTo(x, y - v * h);
    }
    c.lineTo(x1, yb); c.closePath(); c.fill();
    if (dcol) { c.fillStyle = dcol; c.fillRect(x0, y + 2, x1 - x0, yb - y - 2); }
  }
  /* mud cracks seen from above, on mud from (x, y), w by h: pieces about
     cell across, split apart by up to a gap of split px, their edges curled */
  function crackField(c, x, y, w, h, cell, split, curl) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.fillStyle = MUDD; c.fillRect(x, y, w, h);
    var rows = Math.ceil(h / (cell * 0.86)) + 2, cols = Math.ceil(w / cell) + 2;
    var P = function (i, j) { return [x + (j - 1 + (i % 2) * 0.5) * cell + (jit(i * 31 + j) - 0.5) * cell * 0.45, y + (i - 1) * cell * 0.86 + (jit(i * 17 + j * 7 + 3) - 0.5) * cell * 0.4]; };
    for (var i = 0; i < rows; i++) for (var j = 0; j < cols; j++) {
      /* each piece is a six-sided plate round its middle */
      var m = P(i, j), pts = [];
      for (var k = 0; k < 6; k++) { var a = k * TAU / 6 + Math.PI / 6 + (jit(i * 7 + j * 13 + k) - 0.5) * 0.5, r = cell * (0.5 + jit(i + j * 5 + k * 3) * 0.12) - split * 0.5; pts.push([m[0] + Math.cos(a) * r, m[1] + Math.sin(a) * r * 0.95]); }
      c.fillStyle = MUD; c.beginPath(); pts.forEach(function (p, n) { if (!n) c.moveTo(p[0], p[1]); else c.lineTo(p[0], p[1]); }); c.closePath(); c.fill();
      if (curl > 0) { c.strokeStyle = MUDL; c.lineWidth = Math.max(0.6, curl); c.stroke(); }
    }
    c.restore();
  }
  /* a slab of sandstone from (x, y), w by h, with cross-bedding: bands of
     layers, each band's layers slanting, the way they lean set by turn */
  function crossBeds(c, x, y, w, h, bands, slant) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    var bh = h / bands;
    for (var b = 0; b < bands; b++) {
      var by = y + b * bh, dir = b % 2 ? -1 : 1, sl = slant * (0.8 + 0.4 * jit(b * 9));
      c.fillStyle = b % 2 ? STONE : STONEL; c.fillRect(x, by, w, bh);
      c.save(); c.beginPath(); c.rect(x, by, w, bh); c.clip();
      for (var k = -6; k < w / 9 + 6; k++) {
        var x0 = x + k * 9, dx = bh / Math.tan(sl);
        nib(c, k % 3 ? STONED : '#8a5e38', k % 3 ? 1.2 : 1.8);
        c.beginPath(); c.moveTo(x0, by); c.quadraticCurveTo(x0 + dir * dx * 0.55, by + bh * 0.55, x0 + dir * dx * 1.1, by + bh); c.stroke();
      }
      c.restore();
      nib(c, '#7a5232', 2.2); sline(c, x, by, x + w, by);
    }
    c.restore();
  }
  /* a raindrop print at (x, y), r across, seen from above with the light
     from the top: a dent, shaded on its far side, with a little raised rim */
  function dent(c, x, y, r, col, dcol, lcol) {
    c.fillStyle = lcol || MUDL; ell(c, x, y + r * 0.12, r * 1.18, r * 1.08);
    c.fillStyle = dcol || MUDD; ell(c, x, y, r, r * 0.92);
    c.fillStyle = col || MUD; ell(c, x + r * 0.1, y + r * 0.22, r * 0.84, r * 0.68);
  }
  /* a falling drop of rain, its tip at (x, y), l long */
  function drop(c, x, y, l) { nib(c, DROP, 2); sline(c, x, y - l, x, y); }
  /* ---------- the pictures on the left, painted once ---------- */
  var ASH = '#a8a8ae', ASHD = '#74747c', ASHL = '#c8c8ce';
  var DENTS = [[44, 160, 7], [92, 146, 6], [150, 168, 8], [70, 200, 8], [124, 210, 6], [176, 214, 7], [40, 238, 6], [100, 250, 8], [160, 250, 6], [132, 182, 5], [60, 176, 5], [186, 184, 5]];
  function arrow(c, x0, y0, x1, y1, col) {
    nib(c, col || GOLD, 3.4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col || GOLD; c.beginPath(); c.moveTo(x1 + Math.cos(a) * 8, y1 + Math.sin(a) * 8); c.lineTo(x1 + Math.cos(a + 2.4) * 10, y1 + Math.sin(a + 2.4) * 10); c.lineTo(x1 + Math.cos(a - 2.4) * 10, y1 + Math.sin(a - 2.4) * 10); c.closePath(); c.fill();
  }
  function dune(c, x0, x1, yb, crestX, h) {
    c.fillStyle = SAND; c.beginPath(); c.moveTo(x0, yb); c.quadraticCurveTo(x0 + (crestX - x0) * 0.75, yb - h, crestX, yb - h); c.lineTo(crestX + h / Math.tan(0.6), yb); c.lineTo(x1, yb); c.closePath(); c.fill();
    c.fillStyle = SANDD; c.beginPath(); c.moveTo(crestX, yb - h); c.lineTo(crestX + h / Math.tan(0.6), yb); c.lineTo(crestX + 4, yb); c.closePath(); c.fill();
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'flowwater') {
      backdrop(c, 18, 54, 184, 248, '#7ab4dc', '#4a88bc');
      rippleSide(c, 18, 202, 214, 302, 34, 10, 1, SAND, SANDD);
      nib(c, 'rgba(255,255,255,0.7)', 2.4);
      for (i = 0; i < 4; i++) { var fy = 90 + i * 28; c.beginPath(); c.moveTo(30 + (i % 2) * 20, fy); c.quadraticCurveTo(80, fy - 8, 130 + (i % 2) * 20, fy); c.stroke(); }
      arrow(c, 120, 150, 176, 150, '#ffffff');
      tag(c, 'flowing water', 110, 282);
    } else if (id === 'beachwaves') {
      backdrop(c, 18, 54, 184, 248, '#5aa0d0', '#3a80b8');
      rippleField(c, 18, 132, 184, 170, 18, 0, 1);
      c.fillStyle = 'rgba(255,255,255,0.85)'; c.beginPath(); c.moveTo(18, 132);
      for (i = 0; i <= 184; i += 8) c.lineTo(18 + i, 128 + Math.sin(i / 14) * 5);
      c.lineTo(202, 136); c.lineTo(18, 136); c.closePath(); c.fill();
      c.fillStyle = 'rgba(96,160,214,0.35)'; c.fillRect(18, 136, 184, 16);
      tag(c, 'waves on a beach', 110, 282);
    } else if (id === 'whichway') {
      backdrop(c, 18, 54, 184, 248, '#e8f0f4', '#f6f2e8');
      rippleSide(c, 18, 202, 210, 302, 52, 16, 1, SAND, SANDD);
      nib(c, 'rgba(120,80,40,0.35)', 1.4);
      for (i = 0; i < 4; i++) sline(c, 18, 224 + i * 9, 202, 224 + i * 9);
      arrow(c, 46, 120, 160, 120);
      tag(c, 'which way it flowed', 110, 282);
    } else if (id === 'driedout') {
      crackField(c, 18, 54, 184, 248, 40, 7, 1.6);
      c.fillStyle = 'rgba(255,230,120,0.9)'; circ(c, 176, 80, 16);
      tag(c, 'drying out', 110, 282);
    } else if (id === 'wetdry') {
      crackField(c, 18, 54, 184, 248, 36, 7, 1.6);
      c.fillStyle = MUD; c.fillRect(18, 54, 88, 248);
      c.fillStyle = 'rgba(96,160,214,0.55)'; ell(c, 62, 150, 34, 46);
      c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, 52, 132, 12, 6);
      nib(c, '#ffffff', 3); sline(c, 106, 54, 106, 302);
      tag(c, 'wet, then dry', 110, 282);
    } else if (id === 'curlup') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = MUDD; c.fillRect(18, 196, 184, 106);
      /* two rows of dried mud slabs lying on the ground, seen from the side,
         each a little higher at its edges than in its middle */
      [[200, 0.78, [[10, 52], [58, 104], [110, 156], [162, 208]]], [226, 1, [[16, 74], [80, 140], [146, 204]]]].forEach(function (row) {
        var gy = row[0], k = row[1];
        row[2].forEach(function (q) {
          var a = q[0], b = q[1], m = (a + b) / 2, lift = 9 * k, th = 6 * k;
          c.fillStyle = MUD; c.beginPath(); c.moveTo(a, gy - lift); c.quadraticCurveTo(m, gy + lift * 0.6, b, gy - lift); c.lineTo(b - 2, gy - lift + th); c.quadraticCurveTo(m, gy + lift * 0.6 + th, a + 2, gy - lift + th); c.closePath(); c.fill();
          c.fillStyle = MUDL; c.beginPath(); c.moveTo(a, gy - lift); c.quadraticCurveTo(m, gy + lift * 0.6, b, gy - lift); c.quadraticCurveTo(m, gy + lift * 0.6 - th * 0.8, a, gy - lift); c.closePath(); c.fill();
        });
      });
      arrow(c, 110, 170, 110, 104);
      box(c, 'up', 150, 120, 52);
      tag(c, 'curled upwards', 110, 282);
    } else if (id === 'slant35') {
      crossBeds(c, 18, 54, 184, 248, 4, 0.61);
      nib(c, GOLD, 3); sline(c, 60, 236, 160, 236); sline(c, 60, 236, 60 + 100 * Math.cos(0.61), 236 - 100 * Math.sin(0.61));
      c.beginPath(); c.arc(60, 236, 36, -0.61, 0); c.stroke();
      box(c, '35 degrees', 110, 84, 130);
      tag(c, 'up to 35 degrees', 110, 282);
    } else if (id === 'duneslope') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      dune(c, 18, 202, 268, 136, 84);
      /* layers inside, along its steep side, and sand sliding down it */
      c.save(); c.beginPath(); c.moveTo(18, 268); c.quadraticCurveTo(106.5, 184, 136, 184); c.lineTo(136 + 84 / Math.tan(0.6), 268); c.closePath(); c.clip();
      nib(c, 'rgba(150,110,60,0.55)', 1.6);
      for (i = 1; i < 8; i++) { var lx = 136 - i * 14; sline(c, lx, 184 + i * 8, lx + 84 / Math.tan(0.6), 268 + i * 8); }
      c.restore();
      c.fillStyle = '#a8844a'; for (i = 0; i < 7; i++) { var u = 0.1 + i * 0.12; circ(c, 136 + u * 84 / Math.tan(0.6) + 3, 184 + u * 84 - 3, 2.4); }
      c.fillStyle = SANDD; c.fillRect(18, 268, 184, 34);
      arrow(c, 34, 96, 96, 96, '#5a7aa0');
      tag(c, 'dune slopes', 110, 282);
    } else if (id === 'shiftwind') {
      crossBeds(c, 18, 54, 184, 248, 6, 0.45);
      tag(c, 'shifting winds', 110, 282);
    } else if (id === 'hitbyrain') {
      backdrop(c, 18, 54, 184, 248, '#a8b8c8', '#c8d0d8');
      c.fillStyle = MUD; c.fillRect(18, 132, 184, 170);
      DENTS.forEach(function (q) { dent(c, q[0], q[1], q[2]); });
      for (i = 0; i < 9; i++) drop(c, 30 + i * 20 + (i % 2) * 6, 74 + (i % 3) * 18, 12);
      tag(c, 'hit by rain', 110, 282);
    } else if (id === 'volcash') {
      backdrop(c, 18, 54, 184, 248, '#b8c4d0', '#d8dce0');
      c.fillStyle = '#8a8a92'; c.beginPath(); c.moveTo(110, 130); c.lineTo(150, 74); c.lineTo(166, 74); c.lineTo(202, 120); c.lineTo(202, 132); c.closePath(); c.fill();
      c.fillStyle = 'rgba(150,150,158,0.8)'; circ(c, 160, 62, 12); circ(c, 174, 56, 10); circ(c, 148, 58, 9);
      c.fillStyle = ASH; c.fillRect(18, 132, 184, 170);
      DENTS.forEach(function (q) { dent(c, q[0], q[1], q[2], ASH, ASHD, ASHL); });
      tag(c, 'in volcanic ash', 110, 282);
    } else if (id === 'oldair') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = '#ffffff'; circ(c, 150, 84, 14); circ(c, 166, 80, 12); circ(c, 136, 88, 10); circ(c, 158, 92, 11);
      c.fillStyle = STONED; c.fillRect(18, 128, 184, 174);
      c.fillStyle = STONE; c.fillRect(18, 132, 184, 170);
      DENTS.forEach(function (q) { dent(c, q[0], q[1], q[2], STONE, STONED, STONEL); });
      box(c, '2012', 62, 84, 64);
      tag(c, 'clues to old air', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#5e4630';
  var IX = { rip: 238, mud: 284, crb: 330, rdp: 376 }, IY = 86;
  var WX = { rip: 222, mud: 310, crb: 222, rdp: 310 }, WY = { rip: 140, mud: 140, crb: 206, rdp: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* water flowing over sand: [how high the ripples have grown, 0 to 1;
     how far the water has moved on] */
  function flowing(f) { var u = +f || 0; return [ease(clamp(u / 0.7, 0, 1)), u]; }
  /* a puddle of mud drying: [how much water is left, 1 to 0; how far the
     cracks have opened, 0 to 1] */
  function drying(f) { var u = +f || 0; return [1 - ease(clamp((u - 0.12) / 0.33, 0, 1)), ease(clamp((u - 0.45) / 0.35, 0, 1))]; }
  /* sand over a dune: [where the grains are, 0 to 1 along their way; how
     many of the slanting layers have been laid, 0 to 1] */
  function sliding(f) { var u = +f || 0; return [(u * 2) % 1, clamp(u / 0.85, 0, 1)]; }
  /* rain on soft mud: [how many dents there are so far, 0 to 8; how far
     the next drop has fallen, 0 to 1] */
  function raining(f) { var u = clamp(+f || 0, 0, 0.9999); return [Math.floor(u * 8), (u * 8) % 1]; }
  var WD = [[14, 44, 4], [40, 50, 3.4], [62, 40, 4.2], [28, 30, 3], [72, 54, 3.4], [50, 26, 3.2], [20, 54, 3], [66, 24, 3]];
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, q, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'rip') {
      q = lit ? flowing(f) : [1, 0];
      backdrop(c, x, y, WW, WH, '#7ab4dc', '#4a88bc');
      var sh = (q[1] * 6) % 20;
      rippleSide(c, x - 20 + sh, x + WW + 20, y + 46, y + WH, 20, 1 + 5 * q[0], 1, SAND, SANDD);
      nib(c, 'rgba(255,255,255,0.7)', 1.4);
      for (i = 0; i < 3; i++) { var fx = x + ((q[1] * 90 + i * 34) % 110) - 18, fy = y + 10 + i * 9; sline(c, fx, fy, fx + 16, fy); }
    } else if (k === 'mud') {
      q = lit ? drying(f) : [0, 1];
      crackField(c, x, y, WW, WH, 18, 3.4 * q[1], q[1]);
      if (q[1] < 1) { c.globalAlpha *= 1 - q[1]; c.fillStyle = MUD; c.fillRect(x, y, WW, WH); c.globalAlpha /= Math.max(0.0001, 1 - q[1]); }
      if (q[0] > 0) { c.fillStyle = 'rgba(96,160,214,0.6)'; ell(c, x + 42, y + 31, 34 * q[0] + 0.1, 22 * q[0] + 0.1); }
    } else if (k === 'crb') {
      q = lit ? sliding(f) : [0, 1];
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      var cx = x + 50, yb = y + 56, h = 26, lee = h / Math.tan(0.6);
      dune(c, x - 10, x + WW, yb, cx, h);
      c.save(); c.beginPath(); c.moveTo(x - 10, yb); c.quadraticCurveTo(x - 10 + (cx - x + 10) * 0.75, yb - h, cx, yb - h); c.lineTo(cx + lee, yb); c.closePath(); c.clip();
      nib(c, 'rgba(150,110,60,0.6)', 1);
      var nl = Math.floor(q[1] * 6);
      for (i = 1; i <= nl; i++) { var lx = cx - i * 6; sline(c, lx, yb - h + i * 3.5, lx + lee, yb + i * 3.5); }
      c.restore();
      c.fillStyle = SANDD; c.fillRect(x, yb, WW, WH);
      if (lit) {
        c.fillStyle = '#8a6a3a';
        for (i = 0; i < 3; i++) {
          var g = (q[0] + i / 3) % 1, gx, gy;
          if (g < 0.6) { var v = g / 0.6, x0d = x - 10, cxq = x0d + (cx - x0d) * 0.75; gx = (1 - v) * (1 - v) * x0d + 2 * v * (1 - v) * cxq + v * v * cx; gy = (1 - v) * (1 - v) * yb + (1 - (1 - v) * (1 - v)) * (yb - h) - 2; }
          else { var w2 = (g - 0.6) / 0.4; gx = cx + w2 * lee + 2; gy = yb - h + w2 * h - 2; }
          circ(c, gx, gy, 1.6);
        }
      }
    } else {
      q = lit ? raining(f) : [8, 0];
      c.fillStyle = MUD; c.fillRect(x, y, WW, WH);
      for (i = 0; i < Math.min(8, q[0]); i++) dent(c, x + WD[i][0], y + WD[i][1], WD[i][2]);
      if (lit && q[0] < 8) { var d = WD[q[0]]; if (q[1] < 0.8) drop(c, x + d[0], y + d[1] - 40 * (1 - q[1] / 0.8), 8); else dent(c, x + d[0], y + d[1], d[2] * (q[1] - 0.8) / 0.2); }
    }
    c.restore();
  }
  var SAY = { rip: 'water makes ripples', mud: 'it dries, then cracks', crb: 'sand slides down', rdp: 'plip, plop: little dents' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-sedmarks', BG, 0.6, function (e2) {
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
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'rip') rippleField(c, x - 15, y - 15, 30, 30, 9, 0.5, 1);
    else if (k === 'mud') crackField(c, x - 15, y - 15, 30, 30, 12, 2.4, 0.8);
    else if (k === 'crb') crossBeds(c, x - 15, y - 15, 30, 30, 2, 0.6);
    else { c.fillStyle = MUD; c.fillRect(x - 15, y - 15, 30, 30); dent(c, x - 6, y - 4, 4); dent(c, x + 6, y + 2, 4); dent(c, x - 2, y + 9, 3); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which mark is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.SedMarks = GG.dr.kit('sedmarks', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.flowing = flowing; SET.drying = drying; SET.sliding = sliding; SET.raining = raining;
  GG.pickTable(SET, {
    key: 'sedmarks', pre: 'xt', per: PER_DAY, order: order, qs: QS, facts: GG.SEDMARKS_FACTS, next: 'nextCard',
    intro: 'Ripple marks, mud cracks, cross-bedding and raindrop prints are shapes left in rock as mud and sand were laid down.',
    q: 'Which mark is it?',
    run: 'Off to find out\u2026', more: 'And a question about marks in rock:',
    at: 'the rock marks board'
  });
  GG.tableBase(SET, { label: ['ROCK MARKS', 'rock marks board'], prompt: ['Tap to look at the rock marks', 'Tap to look at today\u2019s rock marks cards'], spot: [365, 300, -1180, 14, true, 2], key: 'sedmarks', pre: 'xt', hint: 'Near here there is a rock marks board. Is each card about ripple marks, mud cracks, cross-bedding or raindrop prints?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with ripple marks on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.lineCap = 'round'; c.lineJoin = 'round';
      rippleField(c, -15, -47, 30, 28, 8, 0.5, 1);
    }], draw: ['xt-stage', GG.dr.scene(SET, 'screen-sedmarks', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
