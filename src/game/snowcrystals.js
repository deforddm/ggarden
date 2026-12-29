/* Guin's Garden - v1.391: Plate, column, capped column or dendrite?

   A snow crystals board, four shapes a single snow crystal can grow into:
   on the left of the card, a picture of something about one of them: a
   plate (a thin, flat, six-sided crystal; grows in air just below
   freezing, down to about minus 3 degrees; at about minus 15 degrees in
   fairly dry air too), a column (shaped like a short six-sided pencil;
   many have a cone-shaped hollow at each end; grows best at about minus 6
   degrees, and looks like little bits of white hair on a sleeve; very
   long, thin ones are called needles), a capped column (a six-sided rod
   with a flat cap on each end, like two wheels on an axle or an empty
   spool; it grows when the temperature changes as it grows, first the rod
   at about minus 6 degrees, then the caps at about minus 15) or a stellar
   dendrite (six arms with side branches; the best grow at about minus 15
   degrees in damp air; big and common, easy to spot on a sleeve, the most
   recognisable snow crystal); on the right, four little windows, where
   the card's one lights up in gold and grows. Each day three cards come
   up, one at a time, out of twelve, and she says which it is. The weather
   boards have clouds, rain and hail, frost and fog, and the snowmen tell
   about snow, but none show the shapes of the crystals themselves.
   Checked (December 2026):
   - Wikipedia, Snowflake: freezing air down to about minus 3 degrees
     makes thin, flat crystals; colder air down to about minus 8 degrees
     makes hollow columns, prisms or needles; air as cold as minus 22
     degrees makes plate-like shapes again, often branched; capped columns
     are columns with plates or dendrites sprouting at their ends; crystals
     grown in damper air are more lacy and ornate, and in drier air more
     solid and compact; the six-fold shape comes from the hexagonal
     crystal structure of ice; snowflakes are never perfectly symmetrical;
     single crystals 18 mm across have been seen; Bentley photographed
     them from 1885; Nakaya related a crystal's shape to the temperature
     and moisture in which it formed.
   - Wikipedia, Ukichiro Nakaya: he made the first artificial snow crystal
     on March 12, 1936.
   - SnowCrystals.com (Kenneth Libbrecht, Caltech), A Guide to Snowflakes
     and Snow Crystal Science: stellar dendrites are the most recognisable
     snow crystals, named for their star shape with branches and side
     branches; the best grow at about minus 15 degrees, and they are large
     and common, easy to spot on a sleeve; columns appear at around minus
     6 degrees, small and easy to miss, looking like bits of white hair on
     a sleeve; long, slender columns are called needles; hollow columns
     have cone-shaped hollows in both ends; a capped column is shaped like
     two wheels on an axle or an empty spool: first a column forms at
     around minus 6, then plates grow on its ends at around minus 15; they
     are not common, but easy to find if you look; hexagonal prisms can be
     long, slender columns or thin, flat plates; at around minus 15 growth
     is pushed to thin, flat plates, and more branched crystals grow when
     the humidity is high, simple prisms when it is low; branches sprout
     from the six corners as a crystal grows larger; the six arms look
     alike because each went through the same changes at the same times.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.snowcrystals = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(42,60,90,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9585;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'pt', name: 'Plate', short: 'Plate', secret: 'A thin, flat hexagon' },
    { id: 'cl', name: 'Column', short: 'Column', secret: 'A six-sided rod' },
    { id: 'cc', name: 'Capped column', short: 'Capped', secret: 'A rod with two caps' },
    { id: 'dn', name: 'Dendrite', short: 'Dendrite', secret: 'Six branching arms' }
  ];
  var CARDS = [
    { id: 'tile', k: 'pt', name: 'A tiny tile', ask: 'It is a thin, flat, six-sided crystal, like a tiny glass tile.',
      says: 'Plate! It is a six-sided prism that grew thin and flat.' },
    { id: 'justbelow', k: 'pt', name: 'Just below freezing', ask: 'Thin, flat crystals like this grow in air just a little below freezing, down to about minus 3 degrees.',
      says: 'Plate! The temperature decides which shape a crystal grows into.' },
    { id: 'dryair', k: 'pt', name: 'Plain and flat', ask: 'At about minus 15 degrees in fairly dry air, crystals grow into plain, flat hexagons like this.',
      says: 'Plate! In damper air at that temperature, branches sprout from its six corners.' },
    { id: 'pencil', k: 'cl', name: 'Like a pencil', ask: 'It is shaped like a short pencil with six flat sides.',
      says: 'Column! It is a six-sided prism that grew long instead of flat.' },
    { id: 'hollowends', k: 'cl', name: 'Hollow at the ends', ask: 'Many of these have a cone-shaped hollow at each end.',
      says: 'Column! Those are called hollow columns.' },
    { id: 'whitehair', k: 'cl', name: 'Bits of white hair', ask: 'They grow best at about minus 6 degrees, and on your sleeve they look like little bits of white hair.',
      says: 'Column! Very long, thin ones are called needles.' },
    { id: 'axle', k: 'cc', name: 'Wheels on an axle', ask: 'A short six-sided rod with a flat disc on each end makes it look like two wheels on an axle, or an empty spool.',
      says: 'Capped column! It is not common, but easy to find if you look.' },
    { id: 'twotemps', k: 'cc', name: 'Two temperatures', ask: 'It grows when the temperature changes: its middle grows first, at about minus 6 degrees, then its ends, at about minus 15.',
      says: 'Capped column! Its rod grew first, then the flat caps.' },
    { id: 'capsends', k: 'cc', name: 'Caps on the ends', ask: 'It started as a six-sided rod, and then flat six-sided pieces grew on both of its ends.',
      says: 'Capped column! The flat pieces are like caps.' },
    { id: 'treelike', k: 'dn', name: 'Branches and twigs', ask: 'Six arms grow out from its corners, and each arm has side branches, like a little tree.',
      says: 'Dendrite! Its name comes from its star shape and its many branches.' },
    { id: 'colddamp', k: 'dn', name: 'Cold and damp', ask: 'The best of these grow at about minus 15 degrees, when the air is damp.',
      says: 'Dendrite! In damp air, branches sprout from the six corners.' },
    { id: 'onsleeve', k: 'dn', name: 'Easy to spot', ask: 'These are big and common, so they are easy to spot on your sleeve, and they are the shape most people draw.',
      says: 'Dendrite! It is the most recognisable snow crystal.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'sixq', q: 'Why does a snow crystal have six sides?',
      opts: ['Because of how water molecules fit together in ice', 'Because clouds are six-sided', 'Because it spins as it falls'], right: 0,
      why: 'Its six-sided shape comes from the way water molecules are arranged in ice.' },
    { id: 'tempq', q: 'What mostly decides whether a snow crystal grows into a plate or a column?',
      opts: ['The temperature', 'The time of day', 'The wind direction'], right: 0,
      why: 'Thin, flat plates grow just below freezing, and columns grow best at about minus 6 degrees.' },
    { id: 'dampq', q: 'What kind of air grows the most branched snow crystals?',
      opts: ['Damp air', 'Dry air', 'Still air'], right: 0,
      why: 'In damp air crystals grow lacy and branched, and in dry air they grow simpler.' },
    { id: 'photoq', q: 'Who first photographed a snowflake, in 1885?',
      opts: ['Wilson Bentley', 'Isaac Newton', 'Galileo Galilei'], right: 0,
      why: 'Wilson Bentley fixed a microscope to his camera and photographed thousands of them.' },
    { id: 'labq', q: 'In 1936, Ukichiro Nakaya was the first person to do what?',
      opts: ['Make a snow crystal in a laboratory', 'Fly through a snow cloud', 'Count the flakes in a snowfall'], right: 0,
      why: 'He made the first snow crystal in a laboratory, and showed how its shape depends on the air it grows in.' },
    { id: 'sizeq', q: 'About how wide can a single snow crystal grow?',
      opts: ['About the size of a small coin', 'As wide as a book', 'As wide as a car'], right: 0,
      why: 'Single crystals 18 millimetres across have been seen, about the size of a small coin.' },
    { id: 'alikeq', q: 'Why do the six arms of a snow crystal look so alike?',
      opts: ['They all grew through the same changes at the same times', 'The wind trims them to match', 'They are made one by one'], right: 0,
      why: 'All six arms went through the same changes of temperature and dampness at the same times.' },
    { id: 'startq', q: 'What does a snowflake start on, high in a cloud?',
      opts: ['A speck of dust or pollen', 'A tiny bubble of warm air', 'A piece of rainbow'], right: 0,
      why: 'It starts when tiny drops of water freeze onto a speck of dust or pollen.' }
  ];
  GG.SNOWCRYSTALS_FACTS = [
    'The six-sided shape of every snow crystal comes from the way water molecules are arranged when they freeze into ice.',
    'Plates and columns are both six-sided prisms: a plate grew thin and flat, and a column grew long and slender.',
    'Thin, flat snow crystals grow in air just below freezing, down to about minus 3 degrees.',
    'Columns and needles grow best at about minus 6 degrees.',
    'The biggest, most branched stellar dendrites grow only in a narrow range of temperatures, around minus 15 degrees.',
    'In damp air, snow crystals grow lacy and branched. In drier air they grow simpler and more compact.',
    'A capped column forms when the temperature changes as it grows: first the column, then flat plates on its ends.',
    'The six arms of a snow crystal look alike because they all grew through the same changes at the same times.',
    'In 1936 Ukichiro Nakaya made the first snow crystal in a laboratory. He showed how a crystal\u2019s shape depends on the temperature and dampness of the air.',
    'Single snow crystals as wide as 18 millimetres have been seen.',
    'No snow crystal is ever perfectly symmetrical.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2a3c5a', ICE = '#f2f8ff', ICED = '#b8d4ee', ICEL = '#ffffff', SKY0 = '#203454', SKY1 = '#3a5a86';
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
  /* a soft winter sky with a few small flakes drifting */
  function winterSky(c, x, y, w, h, seed) {
    backdrop(c, x, y, w, h, SKY0, SKY1);
    var s = seed || 1, rnd = function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
    c.fillStyle = 'rgba(255,255,255,0.35)';
    for (var i = 0; i < 26; i++) circ(c, x + rnd() * w, y + rnd() * h, 0.8 + rnd() * 1.2);
  }
  /* a flat hexagon seen face on, r from the middle to a corner, turned by a */
  function hexagon(c, x, y, r, a, fill, edge) {
    c.beginPath();
    for (var i = 0; i < 6; i++) { var t = (a || 0) + i * TAU / 6; c.lineTo(x + Math.cos(t) * r, y + Math.sin(t) * r); }
    c.closePath(); c.fillStyle = fill || ICE; c.fill();
    if (edge) { nib(c, edge, 1.6); c.stroke(); }
  }
  /* a plate: a hexagon with a fainter inner hexagon, the ridges ice crystals often show */
  function plate(c, x, y, r, a) {
    hexagon(c, x, y, r, a, ICE, ICED);
    nib(c, 'rgba(120,160,210,0.55)', 1.2); c.beginPath();
    for (var i = 0; i < 6; i++) { var t = (a || 0) + i * TAU / 6; c.lineTo(x + Math.cos(t) * r * 0.55, y + Math.sin(t) * r * 0.55); }
    c.closePath(); c.stroke();
  }
  /* a column seen from the side, lying along angle a: length len, width w (across its flat faces) */
  function column(c, x, y, len, w, a, hollow) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    var h = len / 2, e = w * 0.22;
    c.fillStyle = ICE; c.beginPath(); c.moveTo(-h, -w / 2); c.lineTo(h, -w / 2); c.lineTo(h + e, 0); c.lineTo(h, w / 2); c.lineTo(-h, w / 2); c.lineTo(-h - e, 0); c.closePath(); c.fill();
    nib(c, ICED, 1.4); c.stroke();
    nib(c, 'rgba(120,160,210,0.6)', 1.1); sline(c, -h, -w / 6, h, -w / 6); sline(c, -h, w / 6, h, w / 6);
    if (hollow) { c.fillStyle = 'rgba(120,160,210,0.45)'; c.beginPath(); c.moveTo(-h - e * 0.5, -w * 0.3); c.lineTo(-h + w * 0.7, 0); c.lineTo(-h - e * 0.5, w * 0.3); c.closePath(); c.fill(); c.beginPath(); c.moveTo(h + e * 0.5, -w * 0.3); c.lineTo(h - w * 0.7, 0); c.lineTo(h + e * 0.5, w * 0.3); c.closePath(); c.fill(); }
    c.restore();
  }
  /* a capped column: a column with a flat plate, seen edge on, on each end */
  function capped(c, x, y, len, w, cap, a, grow) {
    var g = grow === undefined ? 1 : grow;
    c.save(); c.translate(x, y); c.rotate(a || 0);
    column(c, 0, 0, len, w, 0, false);
    if (g > 0) {
      var ch = cap * g, cw = Math.max(2, w * 0.28);
      [-1, 1].forEach(function (s) {
        var cx = s * (len / 2 + cw / 2 - 1);
        c.fillStyle = ICE; c.beginPath(); c.moveTo(cx - cw / 2, -ch); c.lineTo(cx + cw / 2, -ch); c.lineTo(cx + cw / 2, ch); c.lineTo(cx - cw / 2, ch); c.closePath(); c.fill();
        nib(c, ICED, 1.3); c.stroke();
      });
    }
    c.restore();
  }
  /* a stellar dendrite: six arms of length r with side branches; grow from 0 to 1 */
  function dendrite(c, x, y, r, a, grow, w) {
    var g = grow === undefined ? 1 : grow, lw = w || Math.max(1.4, r * 0.07);
    c.save(); c.translate(x, y); c.lineCap = 'round';
    hexagon(c, 0, 0, r * 0.14, a, ICE, null);
    for (var i = 0; i < 6; i++) {
      var t = (a || 0) + i * TAU / 6, ux = Math.cos(t), uy = Math.sin(t), L = r * g;
      nib(c, ICE, lw); sline(c, 0, 0, ux * L, uy * L);
      /* side branches, longer near the middle, at 60 degrees to the arm */
      for (var k = 1; k <= 3; k++) {
        var d = r * (0.28 + k * 0.17); if (d > L) break;
        var bl = r * (0.34 - k * 0.07) * clamp((L - d) / (r * 0.25), 0, 1);
        [-1, 1].forEach(function (s) { var bt = t + s * Math.PI / 3; nib(c, ICE, lw * 0.75); sline(c, ux * d, uy * d, ux * d + Math.cos(bt) * bl, uy * d + Math.sin(bt) * bl); });
      }
    }
    c.restore();
  }
  /* a dark sleeve with a stitched seam, for crystals that land on it */
  function sleeve(c) {
    c.fillStyle = '#2e3a4e'; c.fillRect(18, 54, 184, 248);
    nib(c, 'rgba(255,255,255,0.12)', 1); for (var i = 0; i < 14; i++) sline(c, 18, 60 + i * 18, 202, 60 + i * 18 + 10);
    nib(c, 'rgba(160,180,210,0.5)', 1.6); c.setLineDash([6, 5]); sline(c, 30, 296, 196, 60); c.setLineDash([]);
  }
  /* a little thermometer with blue liquid down to t degrees, its scale from 0 to minus 20 */
  function thermo(c, x, y, t) {
    c.fillStyle = '#eef4fa'; GG.roundRect(c, x - 9, y - 70, 18, 140, 9); c.fill();
    nib(c, '#9ab0c8', 1.4); GG.roundRect(c, x - 9, y - 70, 18, 140, 9); c.stroke();
    var top = y - 60, bot = y + 52, f = clamp(-t / 20, 0, 1), ly = top + (bot - top) * f;
    c.fillStyle = '#3a7ad8'; c.fillRect(x - 3, ly, 6, bot - ly); circ(c, x, bot + 6, 8);
    nib(c, '#6a809a', 1.2); for (var i = 0; i <= 4; i++) { var yy = top + (bot - top) * i / 4; sline(c, x + 4, yy, x + 9, yy); }
  }
  function arrow(c, x0, y0, x1, y1, col) {
    nib(c, col, 3); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0); poly(c, [x1, y1, x1 - Math.cos(a - 0.5) * 11, y1 - Math.sin(a - 0.5) * 11, x1 - Math.cos(a + 0.5) * 11, y1 - Math.sin(a + 0.5) * 11], col);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'tile') {
      winterSky(c, 18, 54, 184, 248, 3);
      plate(c, 110, 160, 72, 0);
      c.fillStyle = 'rgba(255,255,255,0.9)'; circ(c, 80, 128, 3); circ(c, 140, 186, 2);
      tag(c, 'a tiny tile', 110, 282);
    } else if (id === 'justbelow') {
      winterSky(c, 18, 54, 184, 248, 4);
      thermo(c, 52, 150, -3);
      words(c, '0\u00b0', 84, 90, 18, '#f2f8ff'); words(c, '\u22123\u00b0', 88, 110, 18, '#ffd84a');
      plate(c, 148, 168, 44, 0.3);
      tag(c, 'just below freezing', 110, 282);
    } else if (id === 'dryair') {
      winterSky(c, 18, 54, 184, 248, 5);
      plate(c, 110, 150, 58, 0.1);
      words(c, '\u221215\u00b0', 64, 236, 20, '#ffd84a'); words(c, 'dry air', 152, 236, 18, '#f2f8ff');
      tag(c, 'plain and flat', 110, 282);
    } else if (id === 'pencil') {
      winterSky(c, 18, 54, 184, 248, 6);
      column(c, 110, 160, 150, 46, -0.5, false);
      tag(c, 'like a pencil', 110, 282);
    } else if (id === 'hollowends') {
      winterSky(c, 18, 54, 184, 248, 7);
      column(c, 110, 160, 140, 56, -0.2, true);
      tag(c, 'hollow at the ends', 110, 282);
    } else if (id === 'whitehair') {
      sleeve(c);
      for (i = 0; i < 16; i++) { var hx = 34 + (i * 53) % 150, hy = 70 + (i * 37) % 170, ha = (i * 1.7) % 3.1; column(c, hx, hy, 14, 3.4, ha, false); }
      c.fillStyle = '#1c2636'; circ(c, 140, 196, 42); nib(c, GOLD, 3); c.beginPath(); c.arc(140, 196, 42, 0, TAU); c.stroke();
      column(c, 140, 196, 58, 18, -0.6, false);
      tag(c, 'bits of white hair', 110, 282);
    } else if (id === 'axle') {
      winterSky(c, 18, 54, 184, 248, 8);
      capped(c, 110, 160, 96, 30, 50, 0, 1);
      tag(c, 'wheels on an axle', 110, 282);
    } else if (id === 'twotemps') {
      winterSky(c, 18, 54, 184, 248, 9);
      column(c, 58, 150, 50, 18, -1.2, false);
      words(c, '\u22126\u00b0', 58, 214, 20, '#ffd84a');
      arrow(c, 86, 150, 116, 150, '#f2f8ff');
      capped(c, 156, 150, 50, 18, 30, -1.2, 1);
      words(c, '\u221215\u00b0', 156, 214, 20, '#ffd84a');
      tag(c, 'two temperatures', 110, 282);
    } else if (id === 'capsends') {
      winterSky(c, 18, 54, 184, 248, 10);
      capped(c, 110, 166, 84, 26, 40, -0.35, 1);
      arrow(c, 46, 96, 56, 150, GOLD); arrow(c, 176, 250, 160, 196, GOLD);
      tag(c, 'caps on the ends', 110, 282);
    } else if (id === 'treelike') {
      winterSky(c, 18, 54, 184, 248, 11);
      dendrite(c, 110, 160, 84, 0, 1, 6);
      tag(c, 'branches and twigs', 110, 282);
    } else if (id === 'colddamp') {
      winterSky(c, 18, 54, 184, 248, 12);
      dendrite(c, 110, 146, 64, 0.2, 1, 5);
      words(c, '\u221215\u00b0', 62, 240, 20, '#ffd84a'); words(c, 'damp air', 150, 240, 18, '#f2f8ff');
      tag(c, 'cold and damp', 110, 282);
    } else if (id === 'onsleeve') {
      sleeve(c);
      dendrite(c, 70, 110, 30, 0.3, 1, 2.6); dendrite(c, 150, 150, 36, 0.1, 1, 3); dendrite(c, 80, 210, 26, 0.5, 1, 2.4); dendrite(c, 164, 228, 20, 0.2, 1, 2);
      tag(c, 'easy to spot', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2a3c5a';
  var IX = { pt: 238, cl: 284, cc: 330, dn: 376 }, IY = 86;
  var WX = { pt: 222, cl: 310, cc: 222, dn: 310 }, WY = { pt: 140, cl: 140, cc: 206, dn: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far a crystal has grown, 0 to 1, over most of each go */
  function grown(t) { return ease(clamp(beat(t) / 0.8, 0, 1)); }
  /* for the capped column: how far its rod has grown, then its caps, each 0 to 1 */
  function rod(t) { return clamp(grown(t) / 0.5, 0, 1); }
  function caps(t) { return clamp((grown(t) - 0.5) / 0.5, 0, 1); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    winterSky(c, x, y, WW, WH, 40 + x + y);
    var mx = x + WW / 2, my = y + WH / 2, g = lit ? grown(t) : 1;
    if (k === 'pt') plate(c, mx, my, 6 + 20 * g, 0);
    else if (k === 'cl') column(c, mx, my, 10 + 48 * g, 14, 0, false);
    else if (k === 'cc') { var r = lit ? rod(t) : 1, p = lit ? caps(t) : 1; capped(c, mx, my, 8 + 34 * r, 12, 18, 0, p); }
    else dendrite(c, mx, my, 27, 0, 0.12 + 0.88 * g, 2.2);
    c.restore();
  }
  var SAY = { pt: 'growing thin and flat', cl: 'growing long', cc: 'a rod, then two caps', dn: 'arms branching out' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-snowcrystals', BG, 0.6, function (e2) {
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
    c.fillStyle = '#304a70'; c.fillRect(x - 15, y - 15, 30, 30);
    if (k === 'pt') plate(c, x, y, 11, 0);
    else if (k === 'cl') column(c, x, y, 20, 8, -0.6, false);
    else if (k === 'cc') capped(c, x, y, 14, 6, 9, -0.6, 1);
    else dendrite(c, x, y, 12, 0, 1, 1.4);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which crystal is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.SnowCrystals = GG.dr.kit('snowcrystals', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.grown = grown; SET.rod = rod; SET.caps = caps;
  GG.pickTable(SET, {
    key: 'snowcrystals', pre: 'uv', per: PER_DAY, order: order, qs: QS, facts: GG.SNOWCRYSTALS_FACTS, next: 'nextCard',
    intro: 'A single snow crystal can grow into many shapes, all with six sides. Four of them are plates, columns, capped columns and dendrites.',
    q: 'Which crystal is it?',
    run: 'Off to find out\u2026', more: 'And a question about snow:',
    at: 'the snow crystals board'
  });
  GG.tableBase(SET, { label: ['SNOW', 'snow crystals board'], prompt: ['Tap to look at the snow crystals', 'Tap to look at today\u2019s snow cards'], spot: [318, -300, -1180, 14, true, 2], key: 'snowcrystals', pre: 'uv', hint: 'Near here there is a snow crystals board. Is each card about a plate, a column, a capped column or a dendrite?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a white snow crystal on blue. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2a3c5a'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#3a5a86'; c.fillRect(-15, -47, 30, 28);
      dendrite(c, 0, -33, 11, 0, 1, 1.6);
    }], draw: ['uv-stage', GG.dr.scene(SET, 'screen-snowcrystals', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
