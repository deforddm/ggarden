/* Guin's Garden - v1.188: Spiral, elliptical or irregular?

   A little star chart on a stand: a dark blue board with a tiny spiral
   of stars on it. Each day three cards come up, one at a time, out of
   twelve: our Milky Way, Andromeda, a giant pinwheel, new stars in the
   arms, Messier 87, a smooth oval, old red stars, stars that go every
   which way, the Magellanic Clouds, a blob, toothpicks and rings, and a
   galaxy pulled out of shape. She says whether it is a spiral, an
   elliptical or an irregular galaxy. Then the galaxy turns, glows or
   twinkles, and the key at the side says what that kind looks like.
   Every fact was checked (December 2026):
   - NASA Science, "Galaxies: Types": the Milky Way is one example of a
     broad class of galaxies defined by spiral arms; they resemble giant
     rotating pinwheels with a pancake-like disk of stars; the youngest
     stars form in gas-rich arms, while older stars are found throughout
     the disk and in the bulge and halo; the Milky Way and the Andromeda
     galaxy both belong to the subtype known as barred spirals, whose
     ribbons of stars, gas and dust cut across their centres; elliptical
     galaxies range from completely round to oval, usually contain little
     gas and dust, and their stars orbit the core in random directions;
     irregular galaxies have unusual shapes, like toothpicks, rings or
     little groupings of stars; their odd shapes are sometimes the result
     of interactions, a galaxy passing another with a stronger pull
     losing some of its material.
   - NASA Science, Universe glossary: a galaxy is a collection of stars,
     gas, dust and dark matter bound together by gravity; galaxies are
     classified by their shape: round or oval ones are elliptical, those
     with a pinwheel structure are spiral, and all others are irregular;
     elliptical galaxies have little gas and dust and older, redder stars
     than spirals; irregular galaxies are usually rich in dust and gas;
     the Large and Small Magellanic Clouds, visible in the Southern
     Hemisphere, are satellite galaxies of the Milky Way, classified as
     dwarf irregular galaxies.
   - NASA Goddard, Imagine the Universe!, "Galaxies": spiral galaxies
     have spiral arms in a flat disk and a central bulge; in barred
     spirals the arms spring out of the ends of the bar; elliptical
     galaxies are round or oval, with stars spread fairly evenly, and no
     flat disk; irregular galaxies have no identifiable shape, without a
     bulge or any trace of spiral arms.
   - NASA Space Place, "What Is a Galaxy?": a galaxy is a huge collection
     of gas, dust and billions of stars, held together by gravity;
     elliptical galaxies are smooth and oval; irregular ones look like
     blobs; the Milky Way will bump into Andromeda in about five billion
     years.
   - NASA Science, Hubble's Messier catalogue, "Messier 87": the
     elliptical galaxy M87 is home to several trillion stars, 54 million
     light-years away in the constellation Virgo, the dominant member of
     the Virgo cluster of galaxies.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.galaxies = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var TAU = Math.PI * 2;
  var WAIT = 3495;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'spiral', name: 'Spiral', short: 'Spiral', secret: 'Arms that curl out' },
    { id: 'elliptical', name: 'Elliptical', short: 'Elliptical', secret: 'A smooth oval glow' },
    { id: 'irregular', name: 'Irregular', short: 'Irregular', secret: 'No clear shape' }
  ];
  /* look: how the card's galaxy is drawn */
  var CARDS = [
    { id: 'milkyway', k: 'spiral', name: 'Our Milky Way', look: 'band', ask: 'The galaxy we live in, with the Sun and every star you can see in the night sky.',
      says: 'Spiral! The Milky Way is a barred spiral: a bar of stars across the middle, with arms curling out from its ends.' },
    { id: 'andromeda', k: 'spiral', name: 'Andromeda', look: 'tilted', ask: 'Our big neighbour galaxy, the one the Milky Way will bump into in about five billion years.',
      says: 'Spiral! Andromeda is a barred spiral too, a giant pinwheel of stars like our own.' },
    { id: 'pinwheel', k: 'spiral', name: 'A giant pinwheel', look: 'spiral', ask: 'A flat disc of stars, like a pancake, with arms curling out from a bright middle.',
      says: 'Spiral! Spiral galaxies look like giant pinwheels, with a flat disc of stars and a bulge in the middle.' },
    { id: 'newstars', k: 'spiral', name: 'Stars being born', look: 'knots', ask: 'Its arms are full of gas and dust, where young stars are being born.',
      says: 'Spiral! The youngest stars form in a spiral galaxy\u2019s arms, where there is lots of gas. Older stars sit in the bulge in the middle.' },
    { id: 'm87', k: 'elliptical', name: 'Messier 87', look: 'jet', ask: 'A huge galaxy 54 million light-years away, home to several trillion stars.',
      says: 'Elliptical! Messier 87 is an enormous elliptical galaxy, in a big group of galaxies called the Virgo cluster.' },
    { id: 'oval', k: 'elliptical', name: 'A smooth oval', look: 'oval', ask: 'A smooth glow, round or oval, with no arms and no flat disc.',
      says: 'Elliptical! Elliptical galaxies go from completely round to oval, with their stars spread fairly evenly.' },
    { id: 'oldstars', k: 'elliptical', name: 'Old, red stars', look: 'red', ask: 'Its stars are mostly old and reddish, and it has very little gas and dust.',
      says: 'Elliptical! Elliptical galaxies have little gas and dust, and their stars are older and redder than a spiral\u2019s.' },
    { id: 'random', k: 'elliptical', name: 'Every which way', look: 'orbits', ask: 'Its stars go round the middle in all different directions, not all the same way.',
      says: 'Elliptical! In an elliptical galaxy the stars go round the middle in random directions.' },
    { id: 'clouds', k: 'irregular', name: 'Magellanic Clouds', look: 'clouds', ask: 'Two small galaxies that go round the Milky Way, seen from the Southern Hemisphere.',
      says: 'Irregular! The Large and Small Magellanic Clouds are small irregular galaxies near our own.' },
    { id: 'blob', k: 'irregular', name: 'Like a blob', look: 'blob', ask: 'No clear shape at all: no arms, no bulge in the middle and no smooth oval.',
      says: 'Irregular! Irregular galaxies have no clear shape. Some look like blobs.' },
    { id: 'odd', k: 'irregular', name: 'Toothpicks and rings', look: 'odd', ask: 'An odd shape, like a long, thin toothpick, a ring or a little bunch of stars.',
      says: 'Irregular! Irregular galaxies come in unusual shapes, like toothpicks, rings or little groups of stars.' },
    { id: 'pulled', k: 'irregular', name: 'Pulled out of shape', look: 'pulled', ask: 'It passed close to a bigger galaxy, whose stronger pull dragged some of its gas and stars away.',
      says: 'Irregular! A galaxy that passes a bigger one can lose some of its gas and stars, and be left an odd shape.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'shape', q: 'How are galaxies sorted into groups?',
      opts: ['By their shape', 'By their colour', 'By how far away they are'], right: 0,
      why: 'Galaxies are sorted by their shape: spiral, elliptical or irregular.' },
    { id: 'milky', q: 'What kind of galaxy is the Milky Way?',
      opts: ['A barred spiral', 'An elliptical', 'An irregular'], right: 0,
      why: 'Our Milky Way is a barred spiral, with a bar of stars across its middle.' },
    { id: 'young', q: 'Where are new stars born in a spiral galaxy?',
      opts: ['In its gas-rich arms', 'Only in the bulge', 'Far outside it'], right: 0,
      why: 'The youngest stars form in the spiral arms, where there is lots of gas.' },
    { id: 'elliptical', q: 'What is an elliptical galaxy like?',
      opts: ['Smooth, round or oval', 'Flat, with curling arms', 'No shape at all'], right: 0,
      why: 'Elliptical galaxies are smooth, and go from completely round to oval.' },
    { id: 'old', q: 'Compared with a spiral, an elliptical galaxy\u2019s stars are\u2026',
      opts: ['Older and redder', 'Younger and bluer', 'Exactly the same'], right: 0,
      why: 'Elliptical galaxies have older, redder stars than spiral galaxies, and little gas and dust.' },
    { id: 'gas', q: 'Which galaxies are usually rich in gas and dust?',
      opts: ['Irregular galaxies', 'Elliptical galaxies', 'No galaxies at all'], right: 0,
      why: 'Irregular galaxies are usually rich in gas and dust. Elliptical galaxies have very little.' },
    { id: 'clouds', q: 'What are the Magellanic Clouds?',
      opts: ['Small irregular galaxies', 'Clouds of water vapour', 'Two of Saturn\u2019s moons'], right: 0,
      why: 'The Large and Small Magellanic Clouds are small irregular galaxies that go round the Milky Way.' },
    { id: 'bump', q: 'What will the Milky Way do in about five billion years?',
      opts: ['Bump into Andromeda', 'Turn into a star', 'Stop turning'], right: 0,
      why: 'The Milky Way will bump into Andromeda, our big neighbour, in about five billion years.' }
  ];
  GG.GALAXY_FACTS = [
    'A galaxy is a huge collection of gas, dust and billions of stars, all held together by gravity.',
    'Galaxies are sorted by their shape. Spiral galaxies look like pinwheels, elliptical galaxies are round or oval, and all the rest are irregular.',
    'A spiral galaxy has a flat disc of stars with arms and a bulge in the middle. The youngest stars form in its arms, where there is lots of gas.',
    'Our Milky Way and our big neighbour, the Andromeda galaxy, are both barred spirals, with a bar of stars across the middle.',
    'Elliptical galaxies have little gas and dust, and their stars are older and redder than the stars in spiral galaxies.',
    'Messier 87 is an enormous elliptical galaxy with several trillion stars, 54 million light-years away.',
    'Irregular galaxies have no clear shape. Some were pulled out of shape by a bigger galaxy passing close by.',
    'The Large and Small Magellanic Clouds are small irregular galaxies that go round the Milky Way. They can be seen from the Southern Hemisphere.',
    'The Milky Way will bump into the Andromeda galaxy in about five billion years.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('galaxies', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  /* the same stars every time: a little generator with its own seed */
  function rng(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  var DOTS = {};
  /* the stars of a spiral, worked out once: two arms (and a bar if b) */
  function spiralDots(b) {
    var key = b ? 'bar' : 'plain';
    if (DOTS[key]) return DOTS[key];
    var R = rng(b ? 91 : 37), out = [], arm, i, s, a, r;
    for (arm = 0; arm < 2; arm++) {
      for (i = 0; i < 140; i++) {
        s = i / 140;
        r = (b ? 0.3 : 0.14) + s * 0.86;
        a = arm * Math.PI + s * 3.6 + (R() - 0.5) * 0.5;
        r += (R() - 0.5) * 0.08;
        out.push(r * Math.cos(a), r * Math.sin(a), R());
      }
    }
    if (b) for (i = 0; i < 90; i++) { s = R() * 2 - 1; out.push(s * 0.42, (R() - 0.5) * 0.1, 0.84 + R() * 0.16); }
    for (i = 0; i < 90; i++) { a = R() * TAU; r = Math.pow(R(), 1.6) * 1.05; out.push(r * Math.cos(a), r * Math.sin(a), R() * 0.5); }
    return (DOTS[key] = out);
  }
  /* a soft round glow */
  function glow(c, x, y, r, inner, outer) {
    var g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, inner); g.addColorStop(1, outer);
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
  }
  /* a spiral galaxy at x, y, size r, turned by rot, tipped so that it is
     tilt as tall as it is wide; knots: pink patches of new stars */
  function spiral(c, x, y, r, rot, tilt, bar, knots, tw) {
    var D = spiralDots(bar), cs = Math.cos(rot), sn = Math.sin(rot);
    c.save(); c.translate(x, y); c.scale(1, tilt);
    glow(c, 0, 0, r * 1.15, 'rgba(120,140,220,0.28)', 'rgba(120,140,220,0)');
    /* v1.191.1: each star's own brightness goes in globalAlpha, so its
       colour is set only when it changes, not built anew for every star */
    var ga = c.globalAlpha, was = -1;
    for (var i = 0; i < D.length; i += 3) {
      var px = (D[i] * cs - D[i + 1] * sn) * r, py = (D[i] * sn + D[i + 1] * cs) * r, b = D[i + 2], big = b > 0.82 ? 1 : 0;
      var tws = 0.7 + 0.3 * Math.sin((tw || 0) * 3 + i);
      if (big !== was) { c.fillStyle = big ? '#bed2ff' : '#ebebff'; was = big; }
      c.globalAlpha = ga * (big ? 0.9 * tws : (0.55 + 0.35 * b) * tws);
      c.fillRect(px - 1, py - 1, big ? 2.6 : 1.8, big ? 2.6 : 1.8);
    }
    c.globalAlpha = ga;
    if (knots) {
      for (var k = 0; k < 8; k++) {
        var s = 0.25 + k * 0.09, a = (k % 2) * Math.PI + s * 3.6 + rot;
        glow(c, Math.cos(a) * s * r, Math.sin(a) * s * r, r * 0.08, 'rgba(255,120,190,' + (0.75 * knots) + ')', 'rgba(255,120,190,0)');
      }
    }
    if (bar) {
      /* the bar: a band of yellowish stars across the middle */
      c.save(); c.rotate(rot); c.scale(1, 0.22);
      glow(c, 0, 0, r * 0.46, 'rgba(255,230,170,0.6)', 'rgba(255,230,170,0)');
      c.restore();
    }
    glow(c, 0, 0, r * (bar ? 0.2 : 0.3), 'rgba(255,240,200,0.95)', 'rgba(255,220,160,0)');
    c.restore();
  }
  /* an elliptical galaxy: a smooth glow, w wide and h tall */
  function elliptical(c, x, y, w, h, red) {
    c.save(); c.translate(x, y); c.scale(1, h / w);
    glow(c, 0, 0, w, red ? 'rgba(255,200,140,0.95)' : 'rgba(255,240,215,0.95)', red ? 'rgba(220,120,80,0)' : 'rgba(230,220,200,0)');
    glow(c, 0, 0, w * 0.4, 'rgba(255,250,235,0.9)', 'rgba(255,245,225,0)');
    c.restore();
  }
  /* an irregular galaxy: patchy clumps around x, y */
  var CLUMP = [[0, 0, 1], [-0.5, -0.25, 0.7], [0.45, 0.2, 0.75], [-0.15, 0.45, 0.55], [0.6, -0.4, 0.45], [-0.7, 0.3, 0.4]];
  function irregular(c, x, y, r, knots, tw) {
    for (var i = 0; i < CLUMP.length; i++) {
      var q = CLUMP[i];
      glow(c, x + q[0] * r, y + q[1] * r, r * 0.55 * q[2], 'rgba(200,215,255,0.55)', 'rgba(200,215,255,0)');
    }
    var R = rng(5), ga = c.globalAlpha;
    c.fillStyle = '#e6ebff';
    for (i = 0; i < 70; i++) {
      var a = R() * TAU, d = Math.pow(R(), 0.7) * r * 0.9, b = R();
      c.globalAlpha = ga * (0.4 + 0.5 * b) * (0.7 + 0.3 * Math.sin((tw || 0) * 4 + i));
      c.fillRect(x + Math.cos(a) * d * 1.2, y + Math.sin(a) * d * 0.8, 1.8, 1.8);
    }
    c.globalAlpha = ga;
    if (knots) for (i = 0; i < 5; i++) glow(c, x + CLUMP[i][0] * r * 0.8, y + CLUMP[i][1] * r * 0.8, r * 0.12, 'rgba(255,130,200,' + 0.7 * knots + ')', 'rgba(255,130,200,0)');
  }
  /* space: a dark sky with faint stars. v1.191.1: painted once (for each
     screen sharpness) and then copied, not drawn star by star each frame */
  var SPACE = {};
  function space(c) {
    var d = GX._dpr || 1, cv = SPACE[d];
    if (!cv) {
      cv = SPACE[d] = document.createElement('canvas');
      cv.width = Math.round(400 * d); cv.height = Math.round(296 * d);
      var x = cv.getContext('2d'); x.scale(d, d); x.translate(-10, -40); paintSpace(x);
    }
    c.drawImage(cv, 10, 40, 400, 296);
  }
  function paintSpace(c) {
    var g = c.createLinearGradient(0, 40, 0, 336);
    g.addColorStop(0, '#060818'); g.addColorStop(1, '#10143a');
    c.fillStyle = g; c.fillRect(10, 40, 400, 296);
    var R = rng(11);
    for (var i = 0; i < 70; i++) {
      c.fillStyle = 'rgba(255,255,255,' + (0.25 + R() * 0.55) + ')';
      c.fillRect(12 + R() * 396, 42 + R() * 292, 1.4, 1.4);
    }
  }
  /* the night sky from the ground: a dark hill along the bottom */
  function ground(c) {
    c.fillStyle = '#0a0c14';
    c.beginPath(); c.moveTo(10, 336); c.lineTo(10, 300);
    c.quadraticCurveTo(120, 272, 220, 296); c.quadraticCurveTo(330, 318, 410, 290);
    c.lineTo(410, 336); c.closePath(); c.fill();
  }
  function label(c, s, x, y, mw) {
    cfont(c, '800 16px Nunito, sans-serif');
    nib(c, 'rgba(0,0,0,0.6)', 4); c.strokeText(s, x, y, mw || 300);
    c.fillStyle = '#ffffff'; c.fillText(s, x, y, mw || 300);
  }

  /* draws a card's galaxy; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#0e1028'; c.fillRect(0, 0, CW, CH);
    rect(c, '#b0b8d4', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineCap = 'round';
    space(c);
    var rot = play ? t * 0.35 : 0, e = play ? clamp((t - 0.3) / 0.8, 0, 1) : 0, cx = 210, cy = 180;
    switch (C.look) {
      case 'band':
        /* from the ground: the Milky Way as a band of light; then, from
           far outside, what it really is: a barred spiral */
        c.save(); c.globalAlpha = 1 - e;
        c.translate(210, 180); c.rotate(-0.45);
        var bg = c.createLinearGradient(0, -46, 0, 46);
        bg.addColorStop(0, 'rgba(200,210,255,0)'); bg.addColorStop(0.5, 'rgba(210,215,250,0.42)'); bg.addColorStop(1, 'rgba(200,210,255,0)');
        c.fillStyle = bg; c.fillRect(-300, -46, 600, 92);
        var R = rng(3);
        for (var i = 0; i < 160; i++) { c.fillStyle = 'rgba(255,255,255,' + (0.3 + R() * 0.6) + ')'; c.fillRect(R() * 600 - 300, (R() + R() - 1) * 40, 1.5, 1.5); }
        c.restore();
        if (e < 1) { c.save(); c.globalAlpha = 1 - e; ground(c); c.restore(); }
        if (e > 0) { c.save(); c.globalAlpha = e; spiral(c, cx, cy, 120, rot, 0.62, true, 0, t); c.restore(); }
        break;
      case 'tilted': spiral(c, cx, cy, 130, rot * 0.6, 0.38, true, 0, t); break;
      case 'spiral': spiral(c, cx, cy, 120, rot, 0.9, false, 0, t); break;
      case 'knots': spiral(c, cx, cy, 120, rot, 0.85, false, play ? 0.5 + 0.5 * Math.sin(t * 4) : 0.8, t); break;
      case 'jet':
        elliptical(c, cx, cy, 110, 104, false);
        /* the jet from its middle */
        var jg = c.createLinearGradient(cx, cy, cx + 120, cy - 56);
        jg.addColorStop(0, 'rgba(150,200,255,0.9)'); jg.addColorStop(1, 'rgba(150,200,255,0)');
        nib(c, jg, 4); c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + 120, cy - 56); c.stroke();
        break;
      case 'oval': elliptical(c, cx, cy, 130, 78, false); break;
      case 'red': elliptical(c, cx, cy, 116, 96, true); break;
      case 'orbits':
        elliptical(c, cx, cy, 118, 92, false);
        /* stars on tilted paths, each going its own way round */
        for (var o = 0; o < 6; o++) {
          var ang = o * 0.52, rx = 60 + o * 9, ry = 18 + (o % 3) * 10, ph = (play ? t : 0) * (o % 2 ? -1.2 : 1.4) + o;
          c.save(); c.translate(cx, cy); c.rotate(ang);
          nib(c, 'rgba(255,240,210,0.25)', 1); c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, TAU); c.stroke();
          c.fillStyle = '#fff6d8'; circ(c, Math.cos(ph) * rx, Math.sin(ph) * ry, 3);
          c.restore();
        }
        break;
      case 'clouds':
        /* from the ground in the far south: two fuzzy patches in the sky */
        irregular(c, 140, 120, 56, 0, t);
        irregular(c, 300, 176, 34, 0, t);
        ground(c);
        break;
      case 'blob': irregular(c, cx, cy, 96, play ? e : 0, t); break;
      case 'odd':
        /* a long thin streak and a ring of stars */
        c.save(); c.translate(130, 150); c.rotate(-0.5); c.scale(1, 0.12);
        glow(c, 0, 0, 90, 'rgba(220,225,255,0.85)', 'rgba(220,225,255,0)');
        c.restore();
        nib(c, 'rgba(200,215,255,0.55)', 8); c.beginPath(); c.ellipse(290, 220, 62, 40, 0.3, 0, TAU); c.stroke();
        nib(c, 'rgba(255,140,200,0.6)', 3); c.beginPath(); c.ellipse(290, 220, 62, 40, 0.3, 0, TAU); c.stroke();
        glow(c, 290, 220, 14, 'rgba(255,240,210,0.8)', 'rgba(255,240,210,0)');
        break;
      case 'pulled':
        spiral(c, 120, 140, 86, rot * 0.5, 0.8, false, 0, t);
        /* a stream of stars between them, and the little one left lopsided */
        var R2 = rng(21), pull = play ? 0.4 + 0.6 * e : 0.4;
        for (var p = 0; p < 50; p++) {
          var u = R2();
          c.fillStyle = 'rgba(220,225,255,' + (0.35 + 0.5 * R2()) + ')';
          c.fillRect(190 + u * 110 * pull + (R2() - 0.5) * 10, 190 + u * 60 * pull + (R2() - 0.5) * 12, 1.8, 1.8);
        }
        irregular(c, 320, 250, 40, 0, t);
        break;
    }
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, C.k === 'spiral' ? 'arms that curl out from the middle' : C.k === 'elliptical' ? 'smooth, with no arms and no flat disc' : 'no clear shape at all', 210, 318, 380);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side */
  function icon(c, id, x, y) {
    if (id === 'spiral') spiral(c, x, y, 18, 0, 0.9, false, 0, 0);
    else if (id === 'elliptical') elliptical(c, x, y, 18, 12, false);
    else irregular(c, x, y, 14, 0, 0);
  }
  /* v1.191.1: the key's three little galaxies never move, so each is
     painted once and copied: a spiral is about 460 stars */
  var ICON = {};
  function iconImg(id) {
    var d = GX._dpr || 1, k = id + d;
    if (ICON[k]) return ICON[k];
    var cv = document.createElement('canvas');
    cv.width = cv.height = Math.round(44 * d);
    var x = cv.getContext('2d'); x.scale(d, d); icon(x, id, 22, 22);
    return (ICON[k] = cv);
  }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which kind?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var Kd = KINDS[i], y = 150 + i * 62, on = Kd.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 26, 156, 52);
      rect(c, '#141838', 436, y - 21, 42, 42);
      c.drawImage(iconImg(Kd.id), 435, y - 22, 44, 44);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(Kd.name, 532, y, 104);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var GX = GG.Galaxies = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, galaxies: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 115, 1180, -300, 5, true, 2); },
    labelOf: function () { return ['GALAXIES', 'star chart']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out what kind of galaxy each card shows' : 'Tap to look at today\u2019s galaxy cards';
    },

    /* ---------- in the world ---------- */
    /* a dark blue board on a stand with a tiny spiral of stars on it.
       Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#5a4a3a'; c.fillRect(-17, -44, 34, 28);
        c.fillStyle = '#141838'; c.fillRect(-15, -42, 30, 24);
        c.fillStyle = 'rgba(200,210,255,0.35)'; c.beginPath(); c.arc(0, -30, 9, 0, TAU); c.fill();
        c.fillStyle = '#e8ecff';
        for (var i = 0; i < 16; i++) { var s = i / 16, a = (i % 2) * Math.PI + s * 3.4, r = 2 + s * 8; c.fillRect(Math.cos(a) * r - 0.6, -30 + Math.sin(a) * r * 0.8 - 0.6, 1.3, 1.3); }
        c.fillStyle = '#fff2c8'; c.beginPath(); c.arc(0, -30, 2.2, 0, TAU); c.fill();
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('gx-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      GG.dr.cardLabel(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(GX, {
    key: 'galaxies', pre: 'gx', per: PER_DAY, order: order, qs: QS, facts: GG.GALAXY_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'Galaxies are sorted by their shape. A spiral has arms that curl out like a pinwheel, an elliptical is a smooth round or oval glow, and an irregular has no clear shape. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which kind of galaxy is it?';
    },
    run: 'Watch the galaxy\u2026', more: 'And a question about galaxies:',
    note: function (D, qn) { return 'Days at the star chart: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(GX, { key: 'galaxies', pre: 'gx', hint: 'Near here there is a little star chart. Is each galaxy a spiral, an elliptical or an irregular one?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
