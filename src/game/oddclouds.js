/* Guin's Garden - v1.440: Lenticular, cap cloud, hole punch or asperitas?

   A board of four unusual clouds: lenticular clouds, cap clouds, hole
   punch clouds and asperitas. Each day three cards come up, each about
   one of them, and she says which it is about. On the board on the right,
   the card's one forms in its little window: air flows over a hill and a
   smooth lens of cloud forms above it and stays put, a cap forms on top
   of a growing cloud, a plane crosses a thin sheet of cloud and a hole
   opens behind it, or the underside of a cloud rolls like a rough sea.

   Sources (Wikipedia, Lenticular cloud, Pileus (meteorology), Fallstreak
   hole and Asperitas (cloud)):
   - lenticular clouds: stationary clouds; lenticularis means lentil-shaped;
     often like a lens or saucer, and mistaken for UFOs; moist air flowing
     over mountains makes standing waves on the far side, and cloud forms
     where a wave's crest cools; glider pilots seek them out, to climb in
     the rising air;
   - cap clouds (pileus, also scarf cloud): a small, flat cloud above a
     cumulus or cumulonimbus; pileus is Latin for cap; strong updraughts
     push moist air above up until it cools and condenses; it lasts only
     a few minutes before the cloud below rises into it; bright iridescent
     colours, from sunlight diffracted by small drops;
   - hole punch clouds (fallstreak holes): a large gap, usually round or
     oval, in cirrocumulus or altocumulus cloud; supercooled water in the
     cloud suddenly freezes or evaporates; aircraft can set it off, leaving
     ice crystals behind; brush-like streaks of ice crystals hang below;
     mistaken for UFOs too;
   - asperitas: as if looking at a rough sea surface from below; the name
     means roughness; proposed in 2009 by Gavin Pretor-Pinney of the Cloud
     Appreciation Society, and added to the International Cloud Atlas in
     March 2017, the first since 1951.
   (The cloud book has the ten basic kinds and the sky layers board has
   noctilucent clouds; no board has these four, so this board keeps to
   them.)

   Other files: index.html (#screen-oddclouds), css/style.css (#xu-stage),
   src/data/changelog.js and the notebook's topic list (Weather and ice,
   with ice shapes). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(46,74,110,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11055;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'len', name: 'Lenticular', short: 'Lenticular', secret: 'Shaped like a lens' },
    { id: 'cap', name: 'Cap cloud', short: 'Cap cloud', secret: 'A cap on a cloud' },
    { id: 'hol', name: 'Hole punch cloud', short: 'Hole punch', secret: 'A hole in a cloud' },
    { id: 'asp', name: 'Asperitas', short: 'Asperitas', secret: 'Like a rough sea' }
  ];
  var CARDS = [
    { id: 'lentil', k: 'len', name: 'Lentil-shaped', ask: 'Its name comes from the Latin for lentil-shaped, and it often looks like a lens or a saucer.',
      says: 'Lenticular! People have taken them for flying saucers.' },
    { id: 'overmount', k: 'len', name: 'Over the mountains', ask: 'Moist air flowing over mountains makes waves in the air, and it forms where a wave rises and cools.',
      says: 'Lenticular! It forms on the far side of the mountain.' },
    { id: 'stayput', k: 'len', name: 'Staying put', ask: 'Even though the wind is blowing, this kind of cloud stays in one place.',
      says: 'Lenticular! Glider pilots look for them, to climb in the rising air.' },
    { id: 'latincap', k: 'cap', name: 'Latin for cap', ask: 'It is also called a pileus, the Latin for cap, and it sits on top of a growing cloud.',
      says: 'Cap cloud! It is also called a scarf cloud.' },
    { id: 'fewmins', k: 'cap', name: 'Just a few minutes', ask: 'It usually lasts only a few minutes, before the cloud below grows up into it.',
      says: 'Cap cloud! The growing cloud rises right through it.' },
    { id: 'shimmer', k: 'cap', name: 'Shimmering colours', ask: 'Sometimes it shines with bright rainbow colours, as sunlight is spread out by tiny drops.',
      says: 'Cap cloud! The colours are brightest when the drops are small.' },
    { id: 'biground', k: 'hol', name: 'Big and round', ask: 'A big gap, usually round or oval, opens up in a thin layer of cloud.',
      says: 'Hole punch cloud! It is also called a fallstreak hole.' },
    { id: 'supercool', k: 'hol', name: 'Colder than freezing', ask: 'Its drops of water are colder than freezing but still liquid, until they suddenly freeze or vanish.',
      says: 'Hole punch cloud! Wispy streaks of ice hang below it.' },
    { id: 'afterplane', k: 'hol', name: 'After a plane', ask: 'A plane flying through a thin cloud can start one, leaving ice crystals behind it.',
      says: 'Hole punch cloud! People have taken them for flying saucers too.' },
    { id: 'roughsea', k: 'asp', name: 'A rough sea above', ask: 'From below, it looks like the surface of a rough sea, seen from underneath.',
      says: 'Asperitas! Its name means roughness.' },
    { id: 'new2017', k: 'asp', name: 'New in 2017', ask: 'In 2017 it was added to the International Cloud Atlas, the first new one since 1951.',
      says: 'Asperitas! It was the first new cloud formation in 66 years.' },
    { id: 'put2009', k: 'asp', name: 'Put forward in 2009', ask: 'It was first put forward as a kind of cloud in 2009, by Gavin Pretor-Pinney of the Cloud Appreciation Society.',
      says: 'Asperitas! It took eight years to reach the cloud atlas.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'lentilq', q: 'What does lenticular mean?',
      opts: ['Lentil-shaped', 'Round as a ball', 'Long and thin'], right: 0,
      why: 'Lenticular comes from the Latin for lentil-shaped.' },
    { id: 'whereq', q: 'Where do lenticular clouds often form?',
      opts: ['Over mountains', 'Over deserts', 'Inside caves'], right: 0,
      why: 'They form where moist air flows over mountains.' },
    { id: 'pileusq', q: 'What does pileus, another name for a cap cloud, mean in Latin?',
      opts: ['Cap', 'Rain', 'Sun'], right: 0,
      why: 'Pileus is the Latin for cap.' },
    { id: 'lastq', q: 'How long does a cap cloud usually last?',
      opts: ['A few minutes', 'A few weeks', 'A whole year'], right: 0,
      why: 'It usually lasts only a few minutes, before the cloud below rises into it.' },
    { id: 'planeq', q: 'What can start a hole punch cloud?',
      opts: ['A plane', 'A kite', 'A bird'], right: 0,
      why: 'A plane flying through a thin cloud can start one.' },
    { id: 'belowq', q: 'What hangs below a hole punch cloud?',
      opts: ['Streaks of ice', 'Raindrops', 'Snowballs'], right: 0,
      why: 'Wispy streaks of ice crystals hang below it.' },
    { id: 'yearq', q: 'In which year was asperitas added to the International Cloud Atlas?',
      opts: ['2017', '1951', '1880'], right: 0,
      why: 'It was added in 2017, the first new one since 1951.' },
    { id: 'lookq', q: 'From below, what does asperitas look like?',
      opts: ['A rough sea', 'A spider web', 'A flat sheet'], right: 0,
      why: 'It looks like the surface of a rough sea, seen from underneath.' }
  ];
  GG.ODDCLOUDS_FACTS = [
    'Lenticular clouds, cap clouds, hole punch clouds and asperitas are four unusual kinds of cloud.',
    'Lenticular means lentil-shaped, and lenticular clouds often look like a lens or a saucer.',
    'Lenticular clouds form where moist air flows over mountains and makes waves in the air.',
    'Lenticular clouds stay in one place, and glider pilots look for them to climb in the rising air.',
    'A cap cloud, or pileus, is a small, flat cloud that sits on top of a growing cloud.',
    'Pileus is the Latin for cap, and a cap cloud usually lasts only a few minutes.',
    'Cap clouds can shine with bright rainbow colours, as sunlight is spread out by tiny drops.',
    'A hole punch cloud, or fallstreak hole, is a big round or oval gap in a thin layer of cloud.',
    'It forms when drops of water colder than freezing suddenly freeze or vanish, and a passing plane can start it.',
    'Wispy streaks of ice crystals often hang below a hole punch cloud.',
    'Asperitas looks like the surface of a rough sea seen from below, and its name means roughness.',
    'Asperitas was first put forward in 2009 and added to the International Cloud Atlas in 2017.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#6aaee8', SKY1 = '#bfe0f6', CL = '#ffffff', CLS = '#dfe6ee', CLD = '#b8c4d2', CLG = '#8c98aa',
    HILL = '#7a8aa0', HILLD = '#5e6c82', SNOWC = '#f2f6fa', WIND = 'rgba(255,255,255,0.75)', PLANE = '#56667e';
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
  function arrow(c, x0, y0, x1, y1, col) {
    nib(c, col || GOLD, 3.4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col || GOLD; c.beginPath(); c.moveTo(x1 + Math.cos(a) * 8, y1 + Math.sin(a) * 8); c.lineTo(x1 + Math.cos(a + 2.4) * 10, y1 + Math.sin(a + 2.4) * 10); c.lineTo(x1 + Math.cos(a - 2.4) * 10, y1 + Math.sin(a - 2.4) * 10); c.closePath(); c.fill();
  }
  /* a smooth lens of cloud with its middle at (cx, cy), w long and h
     thick, in layers stacked one on another like plates */
  function lensPath(c, cx, cy, w, h) {
    c.beginPath(); c.moveTo(cx - w / 2, cy);
    c.bezierCurveTo(cx - w * 0.3, cy - h * 0.66, cx + w * 0.3, cy - h * 0.66, cx + w / 2, cy);
    c.bezierCurveTo(cx + w * 0.3, cy + h * 0.5, cx - w * 0.3, cy + h * 0.5, cx - w / 2, cy);
    c.closePath();
  }
  function lens(c, cx, cy, w, h, layers, a) {
    var n = layers || 1;
    c.save(); c.globalAlpha *= clamp(a === undefined ? 1 : a, 0, 1);
    for (var i = n - 1; i >= 0; i--) {
      var ww = w * (1 - i * 0.16), yy = cy - i * h * 0.55;
      c.fillStyle = CLD; lensPath(c, cx, yy + h * 0.1, ww, h); c.fill();
      c.fillStyle = CL; lensPath(c, cx, yy, ww, h * 0.9); c.fill();
      c.fillStyle = CLS; c.beginPath(); c.ellipse(cx, yy + h * 0.16, ww * 0.42, h * 0.12, 0, 0, Math.PI); c.fill();
    }
    c.restore();
  }
  function mountain(c, x0, x1, yb, px, h) {
    c.fillStyle = HILLD; c.beginPath(); c.moveTo(x0, yb); c.quadraticCurveTo(px - (px - x0) * 0.35, yb - h * 0.9, px, yb - h); c.quadraticCurveTo(px + (x1 - px) * 0.35, yb - h * 0.9, x1, yb); c.closePath(); c.fill();
    c.fillStyle = HILL; c.beginPath(); c.moveTo(x0, yb); c.quadraticCurveTo(px - (px - x0) * 0.35, yb - h * 0.9, px, yb - h); c.lineTo(px + 6, yb); c.closePath(); c.fill();
    c.fillStyle = SNOWC; c.beginPath(); c.moveTo(px - h * 0.22, yb - h * 0.8); c.quadraticCurveTo(px - 2, yb - h * 1.01, px, yb - h); c.quadraticCurveTo(px + 2, yb - h * 1.01, px + h * 0.22, yb - h * 0.8); c.quadraticCurveTo(px, yb - h * 0.86, px - h * 0.22, yb - h * 0.8); c.fill();
  }
  /* air flowing over a mountain, as a wavy line from x0 to x1 at y, rising
     over the peak at px and making waves on the far side */
  function windLine(c, x0, x1, y, px, amp, dash, ph) {
    c.save(); nib(c, WIND, 1.6); if (dash) { c.setLineDash(dash); c.lineDashOffset = -(ph || 0); }
    c.beginPath();
    for (var x = x0; x <= x1 + 0.5; x += 3) {
      var d = x - px, yy = y - amp * Math.exp(-d * d / (amp * amp * 9)) - (d > 0 ? amp * 0.45 * Math.sin(d / (amp * 2.4)) * Math.exp(-d / (amp * 14)) : 0);
      if (x === x0) c.moveTo(x, yy); else c.lineTo(x, yy);
    }
    c.stroke(); c.restore();
  }
  /* a heaped cumulus cloud, flat along its base at yb, w wide and h tall */
  function cumulus(c, cx, yb, w, h) {
    if (h < 1) return;
    var P = [[-0.36, 0.3, 0.25], [0.34, 0.27, 0.26], [-0.14, 0.58, 0.29], [0.16, 0.56, 0.28], [0, 0.8, 0.24]];
    c.save(); c.beginPath(); c.rect(cx - w, yb - h * 1.6, w * 2, h * 1.6); c.clip();
    /* the shaded puffs, then the sunlit ones a little up and to the left */
    P.forEach(function (p) { c.fillStyle = CLD; ell(c, cx + p[0] * w, yb - p[1] * h, p[2] * w, p[2] * w * 0.9); });
    P.forEach(function (p) { c.fillStyle = CL; ell(c, cx + p[0] * w - p[2] * w * 0.12, yb - p[1] * h - p[2] * w * 0.14, p[2] * w * 0.86, p[2] * w * 0.78); });
    c.restore();
    /* its flat, darker underside */
    c.fillStyle = CLS; c.beginPath(); c.ellipse(cx, yb - 2, w * 0.5, Math.max(2, h * 0.05), 0, 0, Math.PI * 2); c.fill();
  }
  /* a thin cap of cloud over (cx, cy), w long, with soft rainbow colours
     at its edges when iris is set */
  function capCloud(c, cx, cy, w, h, a, iris) {
    if (a <= 0) return;
    c.save(); c.globalAlpha *= clamp(a, 0, 1);
    if (iris) {
      ['rgba(255,170,210,0.75)', 'rgba(170,240,200,0.75)', 'rgba(170,200,255,0.75)'].forEach(function (col, i) { c.fillStyle = col; lensPath(c, cx, cy - h * 0.1 * (i - 1), w * (1.12 - i * 0.05), h * (1.5 - i * 0.18)); c.fill(); });
    }
    c.fillStyle = CL; lensPath(c, cx, cy, w, h); c.fill();
    c.fillStyle = CLS; c.beginPath(); c.ellipse(cx, cy + h * 0.14, w * 0.4, h * 0.12, 0, 0, Math.PI); c.fill();
    c.restore();
  }
  /* a thin dappled layer of cloud from (x, y), w by h, seen from below,
     with an oval hole at (hx, hy) of half-sizes hr by hr * 0.42 */
  function sheet(c, x, y, w, h, hx, hy, hr, streak) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    /* the thin layer itself, then little ripples of cloud on it */
    c.fillStyle = 'rgba(244,248,252,0.72)'; c.fillRect(x, y, w, h);
    for (var i = 0; i < 150; i++) {
      var px = x + jit(i * 3.3) * w, py = y + jit(i * 7.1) * h, r = 6 + jit(i * 1.7) * 7;
      c.fillStyle = 'rgba(255,255,255,0.9)'; ell(c, px, py, r, r * 0.55);
      c.fillStyle = 'rgba(206,218,232,0.85)'; ell(c, px + 1, py + r * 0.3, r * 0.75, r * 0.22);
    }
    if (hr > 0) {
      /* the hole: clear sky inside a wobbly oval, with a softer rim */
      var hole = function (k) {
        c.beginPath();
        for (var n = 0; n <= 40; n++) {
          var a = n / 40 * Math.PI * 2, rr = hr * k * (1 + 0.07 * Math.sin(3 * a + 1) + 0.05 * Math.sin(5 * a + 2) + 0.03 * Math.sin(8 * a));
          if (!n) c.moveTo(hx + Math.cos(a) * rr, hy + Math.sin(a) * rr * 0.45); else c.lineTo(hx + Math.cos(a) * rr, hy + Math.sin(a) * rr * 0.45);
        }
        c.closePath();
      };
      c.fillStyle = 'rgba(106,174,232,0.5)'; hole(1.1); c.fill();
      c.fillStyle = SKY0; hole(1); c.fill();
      if (streak > 0) {
        /* a faint haze of falling ice low in the hole */
        c.globalAlpha *= clamp(streak, 0, 1) * 0.5;
        c.fillStyle = 'rgba(255,255,255,0.6)';
        ell(c, hx + hr * 0.12, hy + hr * 0.2, hr * 0.42, hr * 0.08, 0.08);
        ell(c, hx - hr * 0.18, hy + hr * 0.14, hr * 0.3, hr * 0.06, -0.06);
      }
    }
    c.restore();
  }
  /* the underside of a cloud, like a rough sea seen from below: from (x, y),
     w wide, its lower edge waving round depth y + h; ph moves the waves */
  function roughBase(c, x, y, w, h, ph) {
    var edge = function (xx) { return y + h + Math.sin(xx / 14 + ph) * h * 0.06 + Math.sin(xx / 6 - ph * 1.6) * h * 0.02 + Math.sin(xx / 31 + ph * 0.5) * h * 0.04; };
    c.fillStyle = CLG; c.beginPath(); c.moveTo(x, y);
    for (var xx = x; xx <= x + w + 0.5; xx += 2) c.lineTo(xx, edge(xx));
    c.lineTo(x + w, y); c.closePath(); c.fill();
    /* lighter rolls along the waves, and darker hollows between them */
    for (var r = 0; r < 4; r++) {
      var yy = y + h * (0.25 + r * 0.2), col = r % 2 ? 'rgba(120,132,152,0.8)' : 'rgba(176,188,206,0.8)';
      nib(c, col, h * 0.07); c.beginPath();
      for (xx = x; xx <= x + w + 0.5; xx += 2) { var py = yy + Math.sin(xx / (13 + r * 3) + ph * (1 + r * 0.3) + r) * h * 0.06; if (xx === x) c.moveTo(xx, py); else c.lineTo(xx, py); }
      c.stroke();
    }
  }
  /* a little plane seen from the side, flying right, its nose at (x, y) */
  function plane(c, x, y, s) {
    c.fillStyle = PLANE;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - s * 0.2, y - s * 0.12, x - s * 1.6, y - s * 0.08); c.lineTo(x - s * 1.6, y + s * 0.08); c.quadraticCurveTo(x - s * 0.2, y + s * 0.12, x, y); c.fill();
    c.beginPath(); c.moveTo(x - s * 0.7, y); c.lineTo(x - s * 1.0, y + s * 0.55); c.lineTo(x - s * 1.15, y + s * 0.55); c.lineTo(x - s * 1.0, y); c.fill();
    c.beginPath(); c.moveTo(x - s * 1.4, y - s * 0.05); c.lineTo(x - s * 1.6, y - s * 0.45); c.lineTo(x - s * 1.68, y - s * 0.45); c.lineTo(x - s * 1.6, y); c.fill();
  }
  function crystal(c, x, y, r) {
    nib(c, '#ffffff', 1.6);
    for (var i = 0; i < 3; i++) { var a = i * Math.PI / 3; sline(c, x - Math.cos(a) * r, y - Math.sin(a) * r, x + Math.cos(a) * r, y + Math.sin(a) * r); }
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function sky(c) { backdrop(c, 18, 54, 184, 248, SKY0, SKY1); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'lentil') {
      sky(c);
      lens(c, 110, 150, 150, 34, 3);
      mountain(c, 18, 202, 302, 120, 70);
      tag(c, 'lentil-shaped', 110, 282);
    } else if (id === 'overmount') {
      sky(c);
      for (i = 0; i < 4; i++) windLine(c, 18, 202, 186 + i * 16, 70, 18 + i * 2);
      lens(c, 136, 116, 96, 22, 2);
      mountain(c, 18, 150, 302, 70, 96);
      arrow(c, 26, 92, 74, 92, '#ffffff');
      tag(c, 'over the mountains', 110, 282);
    } else if (id === 'stayput') {
      sky(c);
      lens(c, 110, 140, 132, 30, 2);
      nib(c, WIND, 2);
      for (i = 0; i < 5; i++) { var wy = 96 + i * 24; c.setLineDash([12, 8]); sline(c, 24 + (i % 2) * 10, wy, 196, wy); }
      c.setLineDash([]);
      mountain(c, 18, 202, 302, 90, 56);
      tag(c, 'staying put', 110, 282);
    } else if (id === 'latincap') {
      sky(c);
      cumulus(c, 110, 262, 150, 130);
      capCloud(c, 110, 116, 110, 20, 1, false);
      tag(c, 'Latin for cap', 110, 282);
    } else if (id === 'fewmins') {
      sky(c);
      cumulus(c, 110, 262, 150, 168);
      capCloud(c, 110, 112, 116, 18, 0.55, false);
      arrow(c, 176, 220, 176, 150);
      tag(c, 'just a few minutes', 110, 282);
    } else if (id === 'shimmer') {
      backdrop(c, 18, 54, 184, 248, '#5a9ede', '#a8d0f0');
      c.fillStyle = 'rgba(255,240,180,0.9)'; circ(c, 178, 82, 15);
      cumulus(c, 110, 268, 150, 120);
      capCloud(c, 110, 130, 130, 22, 1, true);
      tag(c, 'shimmering colours', 110, 282);
    } else if (id === 'biground') {
      sky(c);
      sheet(c, 18, 54, 184, 248, 110, 160, 62, 1);
      tag(c, 'big and round', 110, 282);
    } else if (id === 'supercool') {
      backdrop(c, 18, 54, 184, 248, '#c8d6e4', '#e8eef4');
      c.fillStyle = 'rgba(96,150,214,0.8)';
      for (i = 0; i < 26; i++) circ(c, 30 + jit(i * 3) * 160, 70 + jit(i * 5) * 110, 3);
      for (i = 0; i < 7; i++) crystal(c, 40 + jit(i * 9) * 140, 110 + jit(i * 4) * 60, 7);
      for (i = 0; i < 7; i++) { var sx = 40 + i * 24, gs = c.createLinearGradient(0, 186, 0, 256); gs.addColorStop(0, 'rgba(255,255,255,0.75)'); gs.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gs; c.beginPath(); c.moveTo(sx - 4, 186); c.lineTo(sx + 4, 186); c.lineTo(sx + 14, 256); c.lineTo(sx + 4, 256); c.closePath(); c.fill(); }
      tag(c, 'colder than freezing', 110, 282);
    } else if (id === 'afterplane') {
      sky(c);
      sheet(c, 18, 54, 184, 248, 92, 170, 54, 0.6);
      nib(c, 'rgba(255,255,255,0.6)', 3); sline(c, 18, 170, 150, 170);
      plane(c, 176, 170, 16);
      tag(c, 'after a plane', 110, 282);
    } else if (id === 'roughsea') {
      backdrop(c, 18, 54, 184, 248, '#9ab0c8', '#d4dfea');
      roughBase(c, 18, 54, 184, 150, 0.6);
      c.fillStyle = '#7a9a6a'; c.fillRect(18, 262, 184, 40);
      tag(c, 'a rough sea above', 110, 282);
    } else if (id === 'new2017') {
      backdrop(c, 18, 54, 184, 248, '#9ab0c8', '#d4dfea');
      roughBase(c, 18, 54, 184, 120, 2.2);
      box(c, '2017', 110, 222, 80);
      tag(c, 'new in 2017', 110, 282);
    } else if (id === 'put2009') {
      backdrop(c, 18, 54, 184, 248, '#9ab0c8', '#d4dfea');
      roughBase(c, 18, 54, 184, 110, 4.1);
      box(c, '2009', 110, 222, 80);
      tag(c, 'put forward in 2009', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2e4a6e';
  var IX = { len: 238, cap: 284, hol: 330, asp: 376 }, IY = 86;
  var WX = { len: 222, cap: 310, hol: 222, asp: 310 }, WY = { len: 140, cap: 140, hol: 206, asp: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* air flowing over a hill and a lens of cloud forming above it: [how
     much of the cloud has formed, 0 to 1; how far the air has moved on] */
  function lensing(f) { var u = +f || 0; return [ease(clamp((u - 0.1) / 0.5, 0, 1)), u]; }
  /* a cloud growing, a cap forming on top, and the cloud rising into it:
     [how tall the cloud has grown, 0 to 1; how much cap there is, 0 to 1] */
  function capping(f) { var u = +f || 0; return [ease(clamp(u / 0.85, 0, 1)), clamp((u - 0.2) / 0.2, 0, 1) * (1 - clamp((u - 0.7) / 0.2, 0, 1))]; }
  /* a plane crossing a thin cloud and a hole opening behind it: [where the
     plane is, 0 to 1 across; how big the hole has grown, 0 to 1] */
  function punching(f) { var u = +f || 0; return [clamp(u / 0.5, 0, 1), ease(clamp((u - 0.25) / 0.6, 0, 1))]; }
  /* the rough underside of a cloud rolling: how far round its waves are,
     0 to a whole turn */
  function rolling(f) { return clamp(+f || 0, 0, 1) * TAU; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, q, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'len') {
      q = lit ? lensing(f) : [1, 0];
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      for (i = 0; i < 3; i++) windLine(c, x, x + WW, y + 40 + i * 7, x + 28, 8, [6, 5], q[1] * 44);
      lens(c, x + 54, y + 18, 40, 10, 2, q[0]);
      mountain(c, x - 4, x + 62, y + WH, x + 28, 26);
    } else if (k === 'cap') {
      q = lit ? capping(f) : [0.55, 1];
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      cumulus(c, x + 42, y + WH, 56, 14 + 38 * q[0]);
      capCloud(c, x + 42, y + 14, 44, 7, q[1], false);
    } else if (k === 'hol') {
      q = lit ? punching(f) : [1, 1];
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      sheet(c, x, y, WW, WH, x + 40, y + 30, 26 * q[1], q[1]);
      if (lit && q[0] < 1) { nib(c, 'rgba(255,255,255,0.5)', 1.6); sline(c, x, y + 30, x + q[0] * (WW + 20) - 6, y + 30); plane(c, x + q[0] * (WW + 20), y + 30, 7); }
    } else {
      q = lit ? rolling(f) : 0.6;
      backdrop(c, x, y, WW, WH, '#9ab0c8', '#d4dfea');
      roughBase(c, x, y, WW, 40, q);
    }
    c.restore();
  }
  var SAY = { len: 'it stays in one place', cap: 'a cap on top!', hol: 'a hole opens up', asp: 'a rough sea up high' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-oddclouds', BG, 0.6, function (e2) {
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
    backdrop(c, x - 15, y - 15, 30, 30, SKY0, SKY1);
    if (k === 'len') lens(c, x, y, 26, 7, 2);
    else if (k === 'cap') { cumulus(c, x, y + 15, 24, 20); capCloud(c, x, y - 8, 20, 4, 1, false); }
    else if (k === 'hol') sheet(c, x - 15, y - 15, 30, 30, x, y, 9, 0.8);
    else roughBase(c, x - 15, y - 15, 30, 18, 0.6);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which cloud is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.OddClouds = GG.dr.kit('oddclouds', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.lensing = lensing; SET.capping = capping; SET.punching = punching; SET.rolling = rolling;
  GG.pickTable(SET, {
    key: 'oddclouds', pre: 'xu', per: PER_DAY, order: order, qs: QS, facts: GG.ODDCLOUDS_FACTS, next: 'nextCard',
    intro: 'Lenticular clouds, cap clouds, hole punch clouds and asperitas are four unusual kinds of cloud.',
    q: 'Which cloud is it?',
    run: 'Off to find out\u2026', more: 'And a question about unusual clouds:',
    at: 'the unusual clouds board'
  });
  GG.tableBase(SET, { label: ['UNUSUAL CLOUDS', 'unusual clouds board'], prompt: ['Tap to look at the unusual clouds', 'Tap to look at today\u2019s unusual clouds cards'], spot: [367, 1180, -300, 14, true, 2], key: 'oddclouds', pre: 'xu', hint: 'Near here there is an unusual clouds board. Is each card about a lenticular cloud, a cap cloud, a hole punch cloud or asperitas?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a lens of cloud on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.lineCap = 'round'; c.lineJoin = 'round';
      c.fillStyle = SKY0; c.fillRect(-15, -47, 30, 28);
      lens(c, 0, -34, 24, 7, 2);
    }], draw: ['xu-stage', GG.dr.scene(SET, 'screen-oddclouds', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
