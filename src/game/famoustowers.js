/* Guin's Garden - v1.415: Eiffel, Pisa, CN Tower or Burj Khalifa?

   A famous towers board, four famous towers from round the world: on the
   left of the card, a picture of something about one of them: the Eiffel
   Tower (wrought iron, in Paris; built from 1887 to 1889 as the centrepiece
   of a world's fair; on a hot day its top can move up to 18 cm away from
   the Sun as its metal swells; it was to be taken down in 1909, but was
   kept because it was useful for radio), the Leaning Tower of Pisa (the
   bell tower of Pisa Cathedral, with seven bells; begun in 1173 and built
   in three stages over 199 years; it began to tilt in 1178 because the
   ground under it was too soft; from 1993 to 2001 soil was taken out from
   under its higher side, so it tilts a little less), the CN Tower (in
   Toronto, named after Canadian National, the railway company that built
   it; a glass floor 342 m up since 1994; in 1975 a helicopter called Olga
   lifted its antenna into place in 36 pieces) or the Burj Khalifa (in
   Dubai; it has 163 floors, more than any other building; its shape was
   based on a desert flower, Hymenocallis, and from above it is a Y; water
   from its air conditioning, 68 million litres a year, waters the park
   round it); on the right, four little windows, where the card's one
   lights up in gold and comes to life: radio signals go out from the top
   of the Eiffel Tower, a line dropped from the top of the Leaning Tower
   lands beside its foot, a helicopter lifts a piece to the top of the
   CN Tower, and a lift races up the Burj Khalifa. Each day three cards
   come up, one at a time, out of twelve, and she says which it is. The
   bridges board has the Golden Gate and the Millau Viaduct, but no board
   has these towers.
   Checked (December 2026):
   - Wikipedia, Eiffel Tower: a wrought-iron lattice tower on the Champ de
     Mars in Paris, nicknamed la dame de fer, the Iron Lady; built from 1887
     to 1889 by Gustave Eiffel's company, designed by Maurice Koechlin and
     Emile Nouguier, as the centrepiece of the 1889 Exposition Universelle;
     330 m tall with its antenna; the world's tallest structure made by
     people for 41 years, until the Chrysler Building in New York was
     finished in 1930; repainted every 7 years with about 60 tons of paint;
     its top may move up to 18 cm away from the Sun as it warms, and it
     sways up to 9 cm in the wind; it was to be taken down in 1909 but was
     kept for its use in radio telegraphy, and radio and digital television
     signals are still sent out from it.
   - Wikipedia, Leaning Tower of Pisa: the campanile, the free-standing
     bell tower, of Pisa Cathedral; begun in 1173 and built in three stages
     over 199 years, finished in 1372; it began to lean in 1178, after the
     second floor was built, on soft ground that could not properly carry
     its weight; it leaned 5.5 degrees by 1990, and work from 1993 to 2001,
     which took soil from under the raised end, brought it to 3.97 degrees;
     seven bells; 55.86 m tall on its low side and 56.67 m on its high side;
     eight floors; 296 or 294 steps.
   - Wikipedia, CN Tower: a communications and observation tower in
     Toronto, Canada, 553.3 m tall; named after Canadian National, the
     railway company that built it; the world's tallest free-standing
     structure from 1975 until the Burj Khalifa passed it in 2007; a glass
     floor 342 m up since 1994, its glass 64 mm thick; the helicopter Olga
     flew its antenna up in 36 pieces in 1975, in about three and a half
     weeks; 1,776 steps to the main deck and 2,579 to the top.
   - Wikipedia, Burj Khalifa: a skyscraper in Dubai, United Arab Emirates,
     about 828 m tall, the tallest building in the world; 163 floors, the
     most of any building; opened on 4 January 2010, and called Burj Dubai
     until then; designed by Adrian Smith of Skidmore, Owings and Merrill;
     a Y-shaped plan with a strong central core and three wings, its design
     based on the Hymenocallis desert flower; water from its air
     conditioning, about 68 million litres a year, waters the park round it;
     57 lifts, the fastest going up to 10 m a second; the top is thought to
     be about 6 degrees Celsius cooler than the base.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.famoustowers = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(36,40,64,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10305;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'eif', name: 'Eiffel Tower', short: 'Eiffel', secret: 'Made of wrought iron' },
    { id: 'pis', name: 'Leaning Tower', short: 'Pisa', secret: 'Tilts to one side' },
    { id: 'cnt', name: 'CN Tower', short: 'CN Tower', secret: 'Stands in Toronto' },
    { id: 'bur', name: 'Burj Khalifa', short: 'Burj Khalifa', secret: 'Tallest building' }
  ];
  var CARDS = [
    { id: 'fair', k: 'eif', name: 'Built for a fair', ask: 'It was built from 1887 to 1889, as the centrepiece of a great world\u2019s fair held in Paris.',
      says: 'Eiffel Tower! It stands on the Champ de Mars, in Paris.' },
    { id: 'sun', k: 'eif', name: 'Leans from the Sun', ask: 'On a hot sunny day its metal swells, and its top can move up to 18 cm away from the Sun.',
      says: 'Eiffel Tower! Metal gets a little bigger as it warms up.' },
    { id: 'radio', k: 'eif', name: 'Saved by radio', ask: 'It was meant to be taken down in 1909, but it was kept because it was so useful for radio.',
      says: 'Eiffel Tower! Radio and television signals are still sent out from it.' },
    { id: 'bells', k: 'pis', name: 'Seven bells', ask: 'It is the bell tower of a cathedral, and has seven bells at the top.',
      says: 'Leaning Tower! It stands beside Pisa Cathedral, in Italy.' },
    { id: 'years', k: 'pis', name: 'Built over 199 years', ask: 'It was begun in 1173 and built in three stages over 199 years, and finished in 1372.',
      says: 'Leaning Tower! It began to tilt in 1178, when it was only two floors high.' },
    { id: 'soil', k: 'pis', name: 'Soil taken out', ask: 'From 1993 to 2001, soil was taken out from under its higher side, so that it tilts a little less.',
      says: 'Leaning Tower! It leaned 5.5 degrees by 1990, and now leans 3.97 degrees.' },
    { id: 'railway', k: 'cnt', name: 'Named for a railway', ask: 'It is named after Canadian National, the railway company that built it.',
      says: 'CN Tower! It is 553.3 metres tall, in Canada.' },
    { id: 'glass', k: 'cnt', name: 'A glass floor', ask: 'Since 1994, visitors can stand on its glass floor, 342 metres up, and look straight down.',
      says: 'CN Tower! The glass of its floor is 64 mm thick.' },
    { id: 'olga', k: 'cnt', name: 'Lifted by helicopter', ask: 'In 1975, a big helicopter called Olga lifted its antenna into place, in 36 pieces.',
      says: 'CN Tower! The helicopter did it in about three and a half weeks.' },
    { id: 'floors', k: 'bur', name: 'Most floors of all', ask: 'It has 163 floors, more than any other building in the world.',
      says: 'Burj Khalifa! It stands in Dubai, in the United Arab Emirates.' },
    { id: 'flower', k: 'bur', name: 'Shaped like a flower', ask: 'Its shape was based on a desert flower, Hymenocallis, and from above it looks like a Y.',
      says: 'Burj Khalifa! Its three wings brace a strong middle, called the core.' },
    { id: 'drips', k: 'bur', name: 'Water from the air', ask: 'Water from its air conditioning, about 68 million litres a year, is used to water the park round it.',
      says: 'Burj Khalifa! The water comes out of the damp air as it is cooled.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'ironq', q: 'What is the Eiffel Tower made of?',
      opts: ['Wrought iron', 'Stone and brick', 'Glass and wood'], right: 0,
      why: 'The Eiffel Tower is made of wrought iron, so it is nicknamed the Iron Lady.' },
    { id: 'paintq', q: 'How often is the Eiffel Tower painted again?',
      opts: ['About every 7 years', 'Every month', 'Every 100 years'], right: 0,
      why: 'The Eiffel Tower is painted again every seven years, with about 60 tons of paint.' },
    { id: 'softq', q: 'Why does the Leaning Tower of Pisa lean?',
      opts: ['The ground under it is too soft', 'It was built tilted on purpose', 'A strong wind pushed it'], right: 0,
      why: 'The ground under it was too soft to carry its weight properly, so it began to tilt while it was still being built.' },
    { id: 'floorsq', q: 'How many floors does the Leaning Tower of Pisa have?',
      opts: ['Eight', 'Two', 'Fifty'], right: 0,
      why: 'The Leaning Tower of Pisa has eight floors, with its bells at the top.' },
    { id: 'cnq', q: 'What do the letters CN in CN Tower stand for?',
      opts: ['Canadian National', 'Concrete Needle', 'Cloud Nine'], right: 0,
      why: 'CN stands for Canadian National, the railway company that built the tower.' },
    { id: 'cityq', q: 'In which city is the CN Tower?',
      opts: ['Toronto', 'Vancouver', 'Montreal'], right: 0,
      why: 'The CN Tower stands in Toronto, in Canada.' },
    { id: 'dubaiq', q: 'In which city is the Burj Khalifa?',
      opts: ['Dubai', 'Paris', 'Pisa'], right: 0,
      why: 'The Burj Khalifa stands in Dubai, in the United Arab Emirates.' },
    { id: 'tallq', q: 'Which was the tallest thing ever built by people, for 41 years?',
      opts: ['The Eiffel Tower', 'The Leaning Tower of Pisa', 'The CN Tower'], right: 0,
      why: 'The Eiffel Tower was the tallest structure made by people from 1889 until 1930.' }
  ];
  GG.FAMOUSTOWERS_FACTS = [
    'The Eiffel Tower is nicknamed the Iron Lady, la dame de fer in French.',
    'The Eiffel Tower is 330 metres tall, with the antenna on its top.',
    'The Eiffel Tower was the tallest structure made by people until the Chrysler Building in New York was finished in 1930.',
    'The Eiffel Tower sways up to 9 cm in the wind.',
    'The Leaning Tower of Pisa is 55.86 metres tall on its low side and 56.67 metres tall on its high side.',
    'The Leaning Tower of Pisa has 296 or 294 steps, as one floor has two fewer steps on one of its stairs.',
    'The CN Tower has 1,776 steps up to its main deck, and 2,579 steps to the very top.',
    'The CN Tower was the tallest free-standing structure in the world from 1975 until 2007, when the Burj Khalifa passed it.',
    'The Burj Khalifa is about 828 metres tall, the tallest building in the world.',
    'The Burj Khalifa was called Burj Dubai until it opened, on 4 January 2010.',
    'The Burj Khalifa has 57 lifts, and the fastest go up to 10 metres a second.',
    'The top of the Burj Khalifa is thought to be about 6 degrees Celsius cooler than its base.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKY0 = '#8ec8f0', SKY1 = '#d4ecfa', GRASS = '#7cbf5a', GRASSD = '#5a9a42', IRON = '#8a6448', IROND = '#64462e',
    MARBLE = '#f4efe2', MARBLED = '#d2c8b2', CONC = '#c8c4bc', CONCD = '#9a968e', STEEL = '#bcd0e2', STEELD = '#7a92aa', WHITE = '#f6f6f2';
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
  function sky(c, x, y, w, h) { backdrop(c, x, y, w, h, SKY0, SKY1); }
  function cloud(c, x, y, s) { c.fillStyle = 'rgba(255,255,255,0.9)'; ell(c, x, y, 16 * s, 7 * s); ell(c, x - 9 * s, y + 2 * s, 9 * s, 5 * s); ell(c, x + 10 * s, y + 1 * s, 10 * s, 6 * s); ell(c, x + 2 * s, y - 4 * s, 9 * s, 6 * s); }
  function ground(c, x, y, w, h) { c.fillStyle = GRASS; c.fillRect(x, y, w, h); c.fillStyle = GRASSD; c.fillRect(x, y, w, 3); }
  /* an arrow along a straight line, with a little head */
  function arrow(c, x0, y0, x1, y1, col, wd) {
    nib(c, col, wd || 3); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), L = 7 + (wd || 3);
    c.fillStyle = col; poly(c, [[x1 + Math.cos(a) * 3, y1 + Math.sin(a) * 3], [x1 - Math.cos(a - 0.5) * L, y1 - Math.sin(a - 0.5) * L], [x1 - Math.cos(a + 0.5) * L, y1 - Math.sin(a + 0.5) * L]]); c.fill();
  }
  /* a hot-air balloon with its top at (x, y), s big: a round envelope in stripes, ropes and a wicker basket */
  function heli(c, x, y, s, a, tailHi) {
    a = a || 0;
    c.fillStyle = '#e8b832'; c.fillRect(x - 32 * s, y - 3 * s, 24 * s, 4 * s);
    c.fillStyle = '#e8b832'; poly(c, [[x - 34 * s, y - 2 * s], [x - 30 * s, y - 12 * s], [x - 27 * s, y - 12 * s], [x - 28 * s, y - 1 * s]]); c.fill();
    c.fillStyle = '#e8b832'; ell(c, x, y, 13 * s, 10 * s);
    c.fillStyle = '#bfe0f4'; c.beginPath(); c.ellipse(x + 3 * s, y - 1 * s, 9 * s, 7.5 * s, 0, -Math.PI * 0.5, Math.PI * 0.35); c.lineTo(x + 3 * s, y - 1 * s); c.closePath(); c.fill();
    nib(c, '#4a4e58', 1.4 * s); sline(c, x - 8 * s, y + 13 * s, x + 10 * s, y + 13 * s); sline(c, x - 4 * s, y + 9 * s, x - 5 * s, y + 13 * s); sline(c, x + 5 * s, y + 9 * s, x + 6 * s, y + 13 * s);
    c.fillStyle = '#4a4e58'; c.fillRect(x - 1 * s, y - 14 * s, 2 * s, 5 * s);
    /* the main rotor, seen side on: its two blades shorten and lengthen as it turns */
    var k = Math.cos(a), L = 30 * s;
    nib(c, '#3a3e48', 2 * s); sline(c, x - L * Math.abs(k), y - 14 * s, x + L * Math.abs(k), y - 14 * s);
    nib(c, 'rgba(58,62,72,0.25)', 2 * s); sline(c, x - L, y - 14 * s, x + L, y - 14 * s);
    /* the tail rotor, seen face on: a little turning cross */
    /* the tail rotor, seen face on: a pale disc where it spins, with one blade showing */
    var tx = x - 31 * s, ty = y - 11 * s, tr = 6 * s;
    c.fillStyle = tailHi ? 'rgba(255,216,74,0.55)' : 'rgba(58,62,72,0.18)'; circ(c, tx, ty, tr);
    nib(c, '#3a3e48', 1.4 * s); sline(c, tx - Math.cos(a * 1.7) * tr, ty - Math.sin(a * 1.7) * tr, tx + Math.cos(a * 1.7) * tr, ty + Math.sin(a * 1.7) * tr);
    c.fillStyle = '#3a3e48'; circ(c, tx, ty, 1.2 * s);
  }
  /* a wavy line of warm air going up, from (x, y), h tall, wobbled by t */
  /* the Eiffel Tower, its feet at (x, y), h tall: four iron legs under an
     arch, two platforms, a tapering top and its antenna, criss-crossed with
     a lattice of lighter lines */
  function eiffelPath(c, x, y, h, part) {
    c.beginPath();
    if (part === 0) {
      c.moveTo(x - 0.21 * h, y); c.lineTo(x - 0.135 * h, y - 0.19 * h); c.lineTo(x + 0.135 * h, y - 0.19 * h); c.lineTo(x + 0.21 * h, y);
      c.lineTo(x + 0.11 * h, y); c.quadraticCurveTo(x + 0.1 * h, y - 0.15 * h, x, y - 0.15 * h); c.quadraticCurveTo(x - 0.1 * h, y - 0.15 * h, x - 0.11 * h, y);
    } else if (part === 1) {
      c.moveTo(x - 0.12 * h, y - 0.205 * h); c.lineTo(x - 0.065 * h, y - 0.38 * h); c.lineTo(x + 0.065 * h, y - 0.38 * h); c.lineTo(x + 0.12 * h, y - 0.205 * h);
      c.lineTo(x + 0.06 * h, y - 0.205 * h); c.quadraticCurveTo(x, y - 0.3 * h, x - 0.06 * h, y - 0.205 * h);
    } else {
      c.moveTo(x - 0.055 * h, y - 0.395 * h); c.quadraticCurveTo(x - 0.022 * h, y - 0.62 * h, x - 0.012 * h, y - 0.88 * h);
      c.lineTo(x + 0.012 * h, y - 0.88 * h); c.quadraticCurveTo(x + 0.022 * h, y - 0.62 * h, x + 0.055 * h, y - 0.395 * h);
    }
    c.closePath();
  }
  function eiffel(c, x, y, h, col) {
    col = col || IRON;
    for (var p = 0; p < 3; p++) {
      eiffelPath(c, x, y, h, p); c.fillStyle = col; c.fill();
      if (h > 60) {
        c.save(); eiffelPath(c, x, y, h, p); c.clip();
        nib(c, 'rgba(255,236,200,0.35)', Math.max(0.6, h / 260));
        var step = Math.max(3, h * 0.03);
        for (var d = -h; d < h; d += step) { sline(c, x + d, y, x + d + h, y - h); sline(c, x + d, y, x + d - h, y - h); }
        c.restore();
      }
    }
    /* the platforms and the little top */
    c.fillStyle = IROND;
    c.fillRect(x - 0.16 * h, y - 0.205 * h, 0.32 * h, Math.max(1.2, 0.022 * h));
    c.fillRect(x - 0.08 * h, y - 0.395 * h, 0.16 * h, Math.max(1, 0.018 * h));
    c.fillRect(x - 0.02 * h, y - 0.9 * h, 0.04 * h, Math.max(1, 0.025 * h));
    nib(c, IROND, Math.max(0.8, h * 0.008)); sline(c, x, y - 0.9 * h, x, y - h);
  }
  /* the Leaning Tower of Pisa, its foot at (x, y), h tall, leaning by a
     (radians, to the right): a white marble drum of floors, each with a row
     of little arches, and a narrower bell chamber on top */
  function pisa(c, x, y, h, a, bells) {
    var w = 0.3 * h;
    c.save(); c.translate(x, y); c.rotate(a || 0);
    var g = c.createLinearGradient(-w / 2, 0, w / 2, 0);
    g.addColorStop(0, '#fbf8f0'); g.addColorStop(0.6, MARBLE); g.addColorStop(1, MARBLED);
    c.fillStyle = g; c.fillRect(-w / 2, -0.86 * h, w, 0.86 * h);
    var wb = w * 0.78; c.fillRect(-wb / 2, -h, wb, 0.14 * h);
    /* the floors: a band between each, and a row of arches on each */
    var floors = [0, 0.16, 0.27, 0.38, 0.49, 0.6, 0.71, 0.86];
    for (var i = 0; i < floors.length - 1; i++) {
      var y0 = -floors[i + 1] * h, y1 = -floors[i] * h, fh = y1 - y0;
      c.fillStyle = MARBLED; c.fillRect(-w / 2 - 0.01 * h, y0 - Math.max(0.6, 0.008 * h), w + 0.02 * h, Math.max(1.2, 0.016 * h));
      if (h > 40) {
        var n = i === 0 ? 4 : 6, aw = w / n;
        for (var j = 0; j < n; j++) {
          var ax = -w / 2 + (j + 0.5) * aw, ar = aw * 0.3, top = y0 + fh * 0.28;
          c.fillStyle = 'rgba(150,136,110,0.5)';
          c.beginPath(); c.moveTo(ax - ar, y1 - fh * 0.12); c.lineTo(ax - ar, top + ar); c.arc(ax, top + ar, ar, Math.PI, 0); c.lineTo(ax + ar, y1 - fh * 0.12); c.closePath(); c.fill();
        }
      }
    }
    /* the bell chamber, with its arches */
    c.fillStyle = MARBLED; c.fillRect(-wb / 2 - 0.01 * h, -0.86 * h - Math.max(0.6, 0.008 * h), wb + 0.02 * h, Math.max(1.2, 0.016 * h));
    if (h > 30) {
      for (var k = 0; k < 4; k++) {
        var bx = -wb / 2 + (k + 0.5) * wb / 4, br = wb / 4 * 0.3, bt = -0.97 * h;
        c.fillStyle = 'rgba(110,98,80,0.55)';
        c.beginPath(); c.moveTo(bx - br, -0.875 * h); c.lineTo(bx - br, bt + br); c.arc(bx, bt + br, br, Math.PI, 0); c.lineTo(bx + br, -0.875 * h); c.closePath(); c.fill();
        if (bells) { c.fillStyle = '#c89a3a'; bell(c, bx, bt + br * 1.4, br * 0.8); }
      }
    }
    c.fillStyle = MARBLED; c.fillRect(-wb / 2 - 0.01 * h, -h - Math.max(0.6, 0.006 * h), wb + 0.02 * h, Math.max(1.2, 0.014 * h));
    c.restore();
  }
  /* a bell, its top at (x, y), r wide */
  function bell(c, x, y, r) {
    c.beginPath(); c.moveTo(x - r * 0.5, y); c.quadraticCurveTo(x - r * 0.55, y + r * 0.9, x - r, y + r * 1.3); c.lineTo(x + r, y + r * 1.3);
    c.quadraticCurveTo(x + r * 0.55, y + r * 0.9, x + r * 0.5, y); c.quadraticCurveTo(x, y - r * 0.35, x - r * 0.5, y); c.fill();
  }
  /* the CN Tower, its foot at (x, y), h tall: a tall grey concrete shaft
     with three legs at its foot, its main pod two thirds of the way up, a
     little upper pod and a long antenna */
  function cntower(c, x, y, h, top) {
    var tp = top === undefined ? 1 : top;
    c.fillStyle = CONC;
    poly(c, [[x - 0.035 * h, y], [x - 0.016 * h, y - 0.62 * h], [x + 0.016 * h, y - 0.62 * h], [x + 0.035 * h, y]]); c.fill();
    c.fillStyle = CONCD;
    poly(c, [[x + 0.004 * h, y], [x + 0.004 * h, y - 0.62 * h], [x + 0.016 * h, y - 0.62 * h], [x + 0.035 * h, y]]); c.fill();
    /* the legs at its foot */
    c.fillStyle = CONC;
    poly(c, [[x - 0.075 * h, y], [x - 0.02 * h, y - 0.3 * h], [x - 0.012 * h, y - 0.3 * h], [x - 0.045 * h, y]]); c.fill();
    poly(c, [[x + 0.075 * h, y], [x + 0.02 * h, y - 0.3 * h], [x + 0.012 * h, y - 0.3 * h], [x + 0.045 * h, y]]); c.fill();
    /* the upper shaft, up to the little pod */
    c.fillStyle = CONC; c.fillRect(x - 0.012 * h, y - 0.81 * h, 0.024 * h, 0.2 * h);
    c.fillStyle = CONCD; c.fillRect(x + 0.003 * h, y - 0.81 * h, 0.009 * h, 0.2 * h);
    /* the main pod: a wide ring with its windows */
    c.fillStyle = CONC; GG.roundRect(c, x - 0.06 * h, y - 0.665 * h, 0.12 * h, 0.05 * h, 0.012 * h); c.fill();
    c.fillStyle = '#5a6a7a'; c.fillRect(x - 0.058 * h, y - 0.648 * h, 0.116 * h, Math.max(1, 0.012 * h));
    c.fillStyle = CONCD; c.fillRect(x - 0.05 * h, y - 0.615 * h, 0.1 * h, Math.max(1, 0.008 * h));
    /* the little pod higher up */
    c.fillStyle = CONC; GG.roundRect(c, x - 0.022 * h, y - 0.835 * h, 0.044 * h, 0.03 * h, 0.006 * h); c.fill();
    c.fillStyle = '#5a6a7a'; c.fillRect(x - 0.02 * h, y - 0.826 * h, 0.04 * h, Math.max(0.8, 0.007 * h));
    /* the antenna */
    if (tp > 0) {
      c.fillStyle = '#e8e4dc'; c.fillRect(x - 0.006 * h, y - (0.835 + 0.165 * tp) * h, 0.012 * h, 0.165 * tp * h);
      c.fillStyle = '#d84a4a'; for (var i = 1; i <= 4; i++) if (i / 4 <= tp + 1e-9) c.fillRect(x - 0.006 * h, y - (0.835 + 0.165 * i / 4) * h, 0.012 * h, Math.max(0.8, 0.01 * h));
    }
  }
  /* the Burj Khalifa, its foot at (x, y), h tall: a silver glass tower that
     steps in, tier by tier, up to a long thin spire */
  var TIERS = [[0.1, 0.12], [0.085, 0.22], [0.072, 0.32], [0.06, 0.42], [0.048, 0.52], [0.037, 0.6], [0.027, 0.67], [0.018, 0.73]];
  function burj(c, x, y, h) {
    var prev = 0;
    TIERS.forEach(function (T, i) {
      var hw = T[0] * h, ty = y - T[1] * h, off = (i % 2 ? 1 : -1) * 0.006 * h;
      var g = c.createLinearGradient(x - hw, 0, x + hw, 0);
      g.addColorStop(0, '#e4eef8'); g.addColorStop(0.45, STEEL); g.addColorStop(1, STEELD);
      c.fillStyle = g; c.fillRect(x - hw + off, ty, hw * 2, y - prev * h - ty);
      prev = T[1];
    });
    /* its core runs up the middle, and on up as the spire */
    c.fillStyle = '#dce8f4'; c.fillRect(x - 0.012 * h, y - 0.8 * h, 0.024 * h, 0.08 * h);
    nib(c, STEELD, Math.max(0.8, 0.008 * h)); sline(c, x, y - 0.8 * h, x, y - h);
    c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(x - 0.035 * h, y - 0.6 * h, Math.max(0.8, 0.008 * h), 0.6 * h);
  }
  /* rooftops of a little city along the bottom, from x0 to x1, at y */
  function city(c, x0, x1, y, s, col) {
    c.fillStyle = col || '#9aa8b8';
    for (var bx = x0, i = 0; bx < x1; bx += 14 * s, i++) { var bh = (10 + (i * 7) % 12) * s; c.fillRect(bx, y - bh, 12 * s, bh); }
  }
  /* radio signals: arcs going out to either side of (x, y), r far, faded by a */
  function waves(c, x, y, r, a, col) {
    nib(c, col || 'rgba(255,255,255,0.9)', 2); c.globalAlpha *= clamp(a === undefined ? 1 : a, 0, 1);
    c.beginPath(); c.arc(x, y, r, -0.5, 0.5); c.stroke();
    c.beginPath(); c.arc(x, y, r, Math.PI - 0.5, Math.PI + 0.5); c.stroke();
    c.globalAlpha = 1;
  }
  /* a little red train going right, its back at (x, y), s big */
  function train(c, x, y, s) {
    for (var i = 0; i < 3; i++) {
      c.fillStyle = i === 2 ? '#d84a4a' : '#c03a3a'; GG.roundRect(c, x + i * 26 * s, y - 14 * s, 24 * s, 12 * s, 3 * s); c.fill();
      c.fillStyle = '#f6f4ea'; for (var j = 0; j < 3; j++) c.fillRect(x + i * 26 * s + (4 + j * 6.5) * s, y - 11 * s, 4 * s, 4 * s);
      c.fillStyle = '#3a3e48'; circ(c, x + i * 26 * s + 6 * s, y - 1 * s, 2.4 * s); circ(c, x + i * 26 * s + 18 * s, y - 1 * s, 2.4 * s);
    }
  }
  /* a drop of water at (x, y), r big */
  function drop(c, x, y, r) {
    c.beginPath(); c.moveTo(x, y - r * 1.6); c.quadraticCurveTo(x + r, y - r * 0.2, x + r * 0.8, y + r * 0.3); c.arc(x, y + r * 0.3, r * 0.8, 0, Math.PI); c.quadraticCurveTo(x - r, y - r * 0.2, x, y - r * 1.6); c.fill();
  }
  /* a round tree in the park, at (x, y), s big */
  function tree(c, x, y, s) {
    c.fillStyle = '#7a5a3a'; c.fillRect(x - 2 * s, y - 10 * s, 4 * s, 10 * s);
    c.fillStyle = '#5aa04a'; circ(c, x, y - 15 * s, 9 * s); c.fillStyle = '#6ab85a'; circ(c, x - 3 * s, y - 17 * s, 5 * s);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'fair') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 268, 184, 34);
      /* strings of little flags out from the tower to either side */
      var fl = ['#d84a4a', '#ffd84a', '#3a6ad8', '#5aa04a'];
      [[-1, 34], [1, 186]].forEach(function (S) {
        nib(c, 'rgba(255,255,255,0.9)', 1.2); c.beginPath(); c.moveTo(110 + S[0] * 26, 224); c.quadraticCurveTo(110 + S[0] * 50, 236, S[1], 232); c.stroke();
        for (var f = 0; f < 4; f++) { var u = (f + 0.5) / 4, fx = 110 + S[0] * 26 + (S[1] - 110 - S[0] * 26) * u, fy = 224 + 14 * u * (1 - u) * 2 + 8 * u; c.fillStyle = fl[f]; poly(c, [[fx - 4, fy], [fx + 4, fy], [fx, fy + 9]]); c.fill(); }
      });
      eiffel(c, 110, 268, 196);
      box(c, '1889', 56, 88, 70);
      tag(c, 'built for a fair', 110, 282);
    } else if (id === 'sun') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 268, 184, 34);
      c.fillStyle = '#ffe98a'; circ(c, 44, 84, 18); c.fillStyle = '#ffd84a'; circ(c, 44, 84, 13);
      eiffel(c, 120, 268, 190);
      /* its top moves away from the Sun */
      arrow(c, 132, 96, 172, 96, '#ffffff', 3);
      box(c, '18 cm', 166, 130, 70);
      tag(c, 'leans from the Sun', 110, 282);
    } else if (id === 'radio') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 268, 184, 34);
      eiffel(c, 110, 268, 190);
      for (i = 1; i <= 3; i++) waves(c, 110, 84, 10 + i * 12, 1.1 - i * 0.25);
      box(c, '1909', 56, 200, 70);
      tag(c, 'saved by radio', 110, 282);
    } else if (id === 'bells') {
      sky(c, 18, 54, 184, 248);
      /* the bell chamber up close: a white marble wall with seven arches, a bell hanging in each */
      c.fillStyle = MARBLE; c.fillRect(18, 130, 184, 110);
      c.fillStyle = MARBLED; c.fillRect(18, 126, 184, 8); c.fillRect(18, 236, 184, 8);
      for (i = 0; i < 7; i++) {
        var ax = 18 + (i + 0.5) * 184 / 7, ar = 9.5;
        c.fillStyle = '#bfe2f8'; c.beginPath(); c.moveTo(ax - ar, 212); c.lineTo(ax - ar, 166); c.arc(ax, 166, ar, Math.PI, 0); c.lineTo(ax + ar, 212); c.closePath(); c.fill();
        nib(c, '#6a5a4a', 1.4); sline(c, ax, 158, ax, 172);
        c.fillStyle = '#c89a3a'; bell(c, ax, 172, 8);
        c.fillStyle = '#a07a2a'; circ(c, ax, 185, 1.8);
      }
      box(c, '7', 110, 88, 44);
      tag(c, 'seven bells', 110, 282);
    } else if (id === 'years') {
      sky(c, 18, 54, 184, 248); ground(c, 18, 268, 184, 34);
      pisa(c, 104, 270, 168, 0.07);
      box(c, '1372', 58, 90, 70); box(c, '1173', 170, 240, 64);
      tag(c, 'built over 199 years', 110, 282);
    } else if (id === 'soil') {
      sky(c, 18, 54, 184, 176);
      /* the ground cut open, and soil being taken out from under the high side */
      c.fillStyle = '#a07a4a'; c.fillRect(18, 230, 184, 72); c.fillStyle = GRASS; c.fillRect(18, 226, 184, 6);
      c.fillStyle = '#8a6438'; for (i = 0; i < 18; i++) circ(c, 26 + (i * 37) % 176, 244 + (i * 23) % 26, 2);
      pisa(c, 126, 230, 130, 0.09);
      /* a hollow under the high side, and the soil taken from it piled up to one side */
      c.fillStyle = '#c4a06a'; ell(c, 108, 240, 18, 7);
      arrow(c, 96, 244, 56, 256, '#ffffff', 3);
      c.fillStyle = '#8a6438'; poly(c, [[24, 266], [56, 266], [40, 248]]); c.fill();
      box(c, '1993', 58, 90, 70);
      tag(c, 'soil taken out', 110, 282);
    } else if (id === 'railway') {
      sky(c, 18, 54, 184, 248);
      c.fillStyle = GRASS; c.fillRect(18, 240, 184, 62);
      city(c, 18, 202, 240, 1, '#a8b4c2');
      cntower(c, 140, 240, 182);
      /* a train running past its foot */
      nib(c, '#6a5a4a', 2); sline(c, 18, 258, 202, 258);
      c.fillStyle = '#8a7a6a'; for (i = 0; i < 12; i++) c.fillRect(22 + i * 16, 257, 3, 4);
      train(c, 26, 256, 0.9);
      tag(c, 'named for a railway', 110, 282);
    } else if (id === 'glass') {
      /* looking straight down through glass squares at the city far below */
      c.fillStyle = '#8ab878'; c.fillRect(18, 54, 184, 248);
      /* the city far below: roads, rooftops and trees */
      c.fillStyle = '#d8d4c8'; c.fillRect(46, 54, 9, 248); c.fillRect(18, 176, 184, 9); c.fillRect(148, 54, 8, 248);
      var roofs = [[64, 70], [84, 96], [110, 66], [66, 128], [116, 140], [168, 80], [172, 132], [26, 100], [70, 200], [104, 214], [166, 204], [28, 220], [120, 250], [172, 256]];
      roofs.forEach(function (R2, j) { c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(R2[0] + 2, R2[1] + 2, 14, 11); c.fillStyle = ['#c8b8a8', '#b4bcc8', '#d8c8a0'][j % 3]; c.fillRect(R2[0], R2[1], 14, 11); });
      c.fillStyle = '#5a9a4a'; [[92, 160], [136, 108], [36, 160], [90, 264], [140, 196]].forEach(function (T) { circ(c, T[0], T[1], 5); });
      c.fillStyle = 'rgba(200,228,246,0.3)'; c.fillRect(18, 54, 184, 248);
      /* the glass squares, in light frames */
      nib(c, '#e4e8ec', 3); for (var gx = 18; gx <= 202; gx += 61) sline(c, gx, 54, gx, 302); for (var gy = 54; gy <= 302; gy += 62) sline(c, 18, gy, 202, gy);
      c.fillStyle = 'rgba(255,255,255,0.4)'; poly(c, [[30, 122], [48, 122], [24, 160]]); c.fill(); poly(c, [[154, 186], [170, 186], [148, 222]]); c.fill();
      /* someone standing on it: the soles of two shoes */
      c.fillStyle = '#d84a4a'; c.beginPath(); c.ellipse(98, 214, 7, 15, -0.1, 0, TAU); c.fill(); c.beginPath(); c.ellipse(120, 212, 7, 15, 0.1, 0, TAU); c.fill();
      c.fillStyle = '#b83a3a'; c.fillRect(92, 222, 12, 4); c.fillRect(114, 220, 12, 4);
      box(c, '342 m', 110, 88, 76);
      tag(c, 'a glass floor', 110, 282);
    } else if (id === 'olga') {
      sky(c, 18, 54, 184, 248); cloud(c, 168, 220, 0.9);
      c.fillStyle = GRASS; c.fillRect(18, 290, 184, 12);
      cntower(c, 74, 290, 240, 0.5);
      /* the helicopter, with the next piece of the antenna hanging under it */
      nib(c, '#4a4e58', 1.2); sline(c, 142, 92, 142, 120);
      c.fillStyle = '#e8e4dc'; c.fillRect(139, 120, 6, 26); c.fillStyle = '#d84a4a'; c.fillRect(139, 138, 6, 3);
      heli(c, 142, 78, 1.1, 0.5);
      arrow(c, 126, 132, 86, 112, '#ffffff', 2.5);
      box(c, '1975', 164, 186, 70);
      tag(c, 'lifted by helicopter', 110, 282);
    } else if (id === 'floors') {
      backdrop(c, 18, 54, 184, 248, '#9ad0f0', '#f0e4c8');
      c.fillStyle = '#e8d4a8'; c.fillRect(18, 270, 184, 32);
      city(c, 18, 202, 270, 1, '#c8bca4');
      burj(c, 116, 270, 214);
      box(c, '163', 52, 150, 56);
      tag(c, 'most floors of all', 110, 282);
    } else if (id === 'flower') {
      backdrop(c, 18, 54, 184, 248, '#f4ecd8', '#e4d8bc');
      /* a desert flower with long thin petals, and the tower's floor seen from above, a Y */
      var fx = 66, fy = 160;
      nib(c, '#5a9a42', 3); sline(c, fx, fy + 10, fx, 250);
      c.fillStyle = '#ffffff';
      for (i = 0; i < 6; i++) { var pa = i / 6 * TAU - Math.PI / 2; c.save(); c.translate(fx, fy); c.rotate(pa); c.beginPath(); c.ellipse(0, -24, 3.2, 24, 0, 0, TAU); c.fill(); c.restore(); }
      c.fillStyle = '#f4f0e4'; circ(c, fx, fy, 9); nib(c, '#c8c0a8', 1); c.beginPath(); c.arc(fx, fy, 9, 0, TAU); c.stroke();
      words(c, '+', 110, 160, 30, INK);
      var yx = 156, yy = 160;
      c.fillStyle = STEEL;
      for (i = 0; i < 3; i++) { var ya = i / 3 * TAU - Math.PI / 2; c.save(); c.translate(yx, yy); c.rotate(ya); GG.roundRect(c, -8, -36, 16, 36, 7); c.fill(); c.restore(); }
      c.fillStyle = STEELD; circ(c, yx, yy, 10);
      tag(c, 'shaped like a flower', 110, 282);
    } else if (id === 'drips') {
      backdrop(c, 18, 54, 184, 248, '#9ad0f0', '#f0e4c8');
      c.fillStyle = '#e8d4a8'; c.fillRect(18, 262, 184, 40); c.fillStyle = '#8acb6a'; c.fillRect(104, 258, 98, 14);
      burj(c, 66, 262, 196);
      /* water from its cooling, led out into the park, where it waters the trees */
      nib(c, '#7a92aa', 4); c.beginPath(); c.moveTo(80, 250); c.lineTo(124, 250); c.lineTo(124, 226); c.lineTo(180, 226); c.stroke();
      c.fillStyle = '#4a9ae8'; drop(c, 136, 238, 4); drop(c, 156, 242, 4); drop(c, 176, 236, 4);
      tree(c, 136, 262, 1.1); tree(c, 166, 262, 1.3); tree(c, 190, 262, 1);
      c.fillStyle = '#ffffff'; c.fillRect(110, 72, 88, 56);
      words(c, '68 million', 154, 90, 16, INK); words(c, 'litres', 154, 110, 16, INK);
      tag(c, 'water from the air', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#263046';
  var IX = { eif: 238, pis: 284, cnt: 330, bur: 376 }, IY = 86;
  var WX = { eif: 222, pis: 310, cnt: 222, bur: 310 }, WY = { eif: 140, pis: 140, cnt: 206, bur: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far out the Eiffel Tower's radio signals have gone, f of the way through */
  function signal(f) { f = clamp(+f || 0, 0, 1); return f * 3 % 1; }
  /* how far down the line from the Leaning Tower's top has dropped */
  function plumb(f) { f = clamp(+f || 0, 0, 1); return ease(clamp(f / 0.6, 0, 1)); }
  /* where the helicopter is, carrying its piece up to the CN Tower's top: in, down, and off again */
  function hoist(f) { f = clamp(+f || 0, 0, 1); return { x: f < 0.45 ? 1 - ease(f / 0.45) : f < 0.7 ? 0 : -ease((f - 0.7) / 0.3), placed: f >= 0.45 }; }
  /* how high the Burj Khalifa's lift has climbed */
  function lift(f) { f = clamp(+f || 0, 0, 1); return ease(clamp(f / 0.75, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    sky(c, x, y, WW, WH);
    if (k === 'eif') {
      ground(c, x, y + WH - 5, WW, 5);
      eiffel(c, x + 42, y + WH - 5, 42);
      if (lit) { var r = signal(f); for (var i = 0; i < 2; i++) { var rr = (r + i * 0.5) % 1; waves(c, x + 42, y + 15, 5 + rr * 28, 1 - rr); } }
    } else if (k === 'pis') {
      ground(c, x, y + WH - 6, WW, 6);
      var a = 0.1, h = 46;
      pisa(c, x + 36, y + WH - 6, h, a);
      if (lit) {
        /* a line dropped straight down from the top lands well beside its foot */
        var px = x + 36 + Math.sin(a) * h + 0.15 * h * Math.cos(a), py = y + WH - 6 - Math.cos(a) * h, d = plumb(f);
        nib(c, GOLD, 1.4); c.setLineDash([2, 3]); sline(c, px, py, px, py + (y + WH - 6 - py) * d); c.setLineDash([]);
        c.fillStyle = GOLD; circ(c, px, py + (y + WH - 6 - py) * d, 1.8);
      }
    } else if (k === 'cnt') {
      ground(c, x, y + WH - 4, WW, 4);
      var H = lit ? hoist(f) : { x: 0, placed: true };
      cntower(c, x + 36, y + WH - 4, 46, H.placed ? 1 : 0.75);
      if (lit) {
        var hx = x + 36 + H.x * 50, hy = y + 6;
        if (!H.placed) { nib(c, '#4a4e58', 0.6); sline(c, hx, hy + 2, hx, hy + 8); c.fillStyle = '#e8e4dc'; c.fillRect(hx - 0.7, hy + 8, 1.4, 6); }
        heli(c, hx, hy, 0.22, (+t || 0) * 20);
      }
    } else {
      backdrop(c, x, y, WW, WH, '#9ad0f0', '#f0e4c8');
      c.fillStyle = '#e8d4a8'; c.fillRect(x, y + WH - 4, WW, 4);
      burj(c, x + 42, y + WH - 4, 60);
      var u = lit ? lift(f) : 0;
      c.fillStyle = GOLD; c.fillRect(x + 39.5, y + WH - 9 - u * 38, 5, 4);
    }
    c.restore();
  }
  var SAY = { eif: 'sending out radio', pis: 'leaning to one side', cnt: 'a piece lifted up', bur: 'a lift racing up' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-famoustowers', BG, 0.6, function (e2) {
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
    backdrop(c, x - 15, y - 15, 30, 30, '#5aa4dc', '#9ccdf0');
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'eif') eiffel(c, x, y + 13, 26);
    else if (k === 'pis') pisa(c, x - 2, y + 12, 22, 0.1);
    else if (k === 'cnt') cntower(c, x, y + 14, 28);
    else burj(c, x, y + 14, 28);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which tower is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FamousTowers = GG.dr.kit('famoustowers', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.signal = signal; SET.plumb = plumb; SET.hoist = hoist; SET.lift = lift;
  GG.pickTable(SET, {
    key: 'famoustowers', pre: 'wk', per: PER_DAY, order: order, qs: QS, facts: GG.FAMOUSTOWERS_FACTS, next: 'nextCard',
    intro: 'The Eiffel Tower, the Leaning Tower of Pisa, the CN Tower and the Burj Khalifa are four famous towers, each special in its own way.',
    q: 'Which tower is it?',
    run: 'Off to find out\u2026', more: 'And a question about famous towers:',
    at: 'the famous towers board'
  });
  GG.tableBase(SET, { label: ['FAMOUS TOWERS', 'famous towers board'], prompt: ['Tap to look at famous towers', 'Tap to look at today\u2019s tower cards'], spot: [342, -300, -1180, 14, true, 2], key: 'famoustowers', pre: 'wk', hint: 'Near here there is a famous towers board. Is each card about the Eiffel Tower, the Leaning Tower of Pisa, the CN Tower or the Burj Khalifa?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with the Eiffel Tower on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      sky(c, -15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      eiffel(c, 0, -19, 26);
    }], draw: ['wk-stage', GG.dr.scene(SET, 'screen-famoustowers', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
