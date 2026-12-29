/* Guin's Garden - v1.435: Which static electricity machine?

   A board of four machines that make static electricity: the Van de
   Graaff generator, the Wimshurst machine, the electrophorus and the
   Kelvin water dropper. Each day three cards come up, each about one of
   them, and she says which machine it is about. On the board on the
   right, the card's machine does its work in a little window: the belt
   carries charge up to the ball, the discs turn, the plate is rubbed,
   touched and lifted, or the drops fall, until a little spark jumps.

   Sources (Wikipedia, Van de Graaff generator, Wimshurst machine,
   Electrophorus and Kelvin water dropper):
   - Van de Graaff generator: an electrostatic generator which uses a
     moving belt to accumulate electric charge on a hollow metal globe on
     the top of an insulated column; invented by the American physicist
     Robert J. Van de Graaff in 1929, first shown in 1931; he conceived it
     as a power source for particle accelerators; the larger the sphere
     and the farther it is from ground, the higher its peak potential; in
     open air they can reach as much as 5 megavolts, and an inexpensive
     tabletop version on the order of 100 kV; science museums use small
     ones to make "lightning" or make people's hair stand up; a giant one
     completed by Van de Graaff in 1933 is displayed permanently at
     Boston's Museum of Science;
   - Wimshurst machine: developed between 1880 and 1883 by the British
     inventor James Wimshurst (1832-1903); two large contra-rotating
     discs mounted in a vertical plane, with metal sectors stuck onto
     them, two crossed bars with metallic brushes, and a spark gap formed
     by two metal spheres; it does not depend on friction; it works
     satisfactorily only in a dry atmosphere; sparks about a third of the
     disc's diameter in length; today used in science museums and
     education;
   - electrophorus: a first version invented in 1762 by the Swedish
     professor Johan Carl Wilcke; Alessandro Volta improved and
     popularised it in 1775, and coined its name from the Greek, meaning
     'electricity bearer'; a dielectric plate (first a cake of resin such
     as pitch or wax) is rubbed with fur or cloth, a metal plate with an
     insulating handle is put on it, its top is touched for a moment with
     a finger, and it is lifted, charged; this can be repeated as often
     as desired without rubbing again;
   - Kelvin water dropper: invented by the Scottish scientist William
     Thomson (Lord Kelvin) in 1867, who called it his water-dropping
     condenser; also called Lord Kelvin's thunderstorm; two streams of
     drops fall, each through a metal ring without touching it, into two
     buckets, the left ring joined to the right bucket and the right ring
     to the left; at last a spark jumps; the voltages can be in the range
     of kilovolts, but the amounts of charge are small; its simple
     construction makes it popular as an experiment for students.
   (The balloon board is on static from rubbing, and the parts of a
   circuit board has the Leyden jar, so this board keeps to the four
   machines.)

   Other files: index.html (#screen-staticmach), css/style.css
   (#xp-stage), src/data/changelog.js and the notebook's topic list
   (Electricity, with the electric music). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(38,54,106,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10905;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var ROOM0 = '#eef0f6', ROOM1 = '#d8dce8', TABLE = '#b88a5a', TABLED = '#8a6238',
    METAL = '#c4ccd6', METALD = '#7c8694', METALL = '#f2f6fa', GLASS = 'rgba(214,232,246,0.55)',
    RESIN = '#5a3420', RESINL = '#7a4a2e', FUR = '#c8a47a', FURD = '#a07a52', SKIN = '#e8b894',
    WATER = '#5aa8e0', WATERL = '#a8d8f6', BRASS = '#d8b050', BRASSD = '#a8823a', DISC = 'rgba(200,226,244,0.7)',
    SPARK = '#ffffff', GLOW = 'rgba(150,200,255,', BELT = '#3a3e4a';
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
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); }
  /* a shiny metal ball, its middle at (x, y), r across; glow from 0 to 1
     shows how much charge it holds */
  function ball(c, x, y, r, glow) {
    if (glow > 0) {
      var h = c.createRadialGradient(x, y, r * 0.8, x, y, r * 1.6);
      h.addColorStop(0, GLOW + (0.5 * glow).toFixed(3) + ')'); h.addColorStop(1, GLOW + '0)');
      c.fillStyle = h; circ(c, x, y, r * 1.6);
    }
    var g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r);
    g.addColorStop(0, METALL); g.addColorStop(0.5, METAL); g.addColorStop(1, METALD);
    c.fillStyle = g; circ(c, x, y, r);
  }
  /* a little spark from (x1, y1) to (x2, y2), white with a pale blue glow;
     seed picks its zigzag, a from 0 to 1 how bright it is */
  function spark(c, x1, y1, x2, y2, seed, a) {
    if (!(a > 0)) return;
    var n = 5, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, px = -dy / L, py = dx / L, pts = [[x1, y1]];
    for (var i = 1; i < n; i++) {
      var w = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453; w = (w - Math.floor(w)) - 0.5;
      pts.push([x1 + dx * i / n + px * w * L * 0.32, y1 + dy * i / n + py * w * L * 0.32]);
    }
    pts.push([x2, y2]);
    c.save(); c.globalAlpha *= a; c.lineJoin = 'miter';
    [[GLOW + '0.45)', Math.max(3, L * 0.09)], [SPARK, Math.max(1.4, L * 0.035)]].forEach(function (q) {
      nib(c, q[0], q[1]); c.beginPath(); pts.forEach(function (p, j) { if (j) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke();
    });
    c.restore();
  }
  /* a Van de Graaff generator standing on (x, y): a base, a see-through
     column with its belt inside, and the hollow metal ball on top; s is
     its size, off how far the belt has moved, glow how charged the ball is */
  function vdg(c, x, y, s, off, glow) {
    var cw = 16 * s, ch = 70 * s, r = 24 * s, top = y - 10 * s - ch;
    c.fillStyle = '#4a5260'; rr(c, x - 26 * s, y - 10 * s, 52 * s, 10 * s, 3 * s); c.fill();
    c.fillStyle = GLASS; c.fillRect(x - cw / 2, top, cw, ch);
    nib(c, 'rgba(120,150,180,0.7)', Math.max(0.8, 1.2 * s)); c.strokeRect(x - cw / 2, top, cw, ch);
    var bx0 = x - cw * 0.22, bx1 = x + cw * 0.22;
    nib(c, BELT, Math.max(1.2, 3 * s)); sline(c, bx0, top + 4 * s, bx0, y - 14 * s); sline(c, bx1, top + 4 * s, bx1, y - 14 * s);
    c.fillStyle = '#e04848';
    var gap = 12 * s, o = ((off || 0) % 1 + 1) % 1;
    for (var yy = y - 14 * s - o * gap; yy > top + 6 * s; yy -= gap) {
      nib(c, '#e04848', Math.max(1, 1.6 * s));
      sline(c, bx0 - 2.6 * s, yy, bx0 + 2.6 * s, yy); sline(c, bx0, yy - 2.6 * s, bx0, yy + 2.6 * s);
    }
    ball(c, x, top - r * 0.55, r, glow);
    return [x, top - r * 0.55, r];
  }
  /* a Wimshurst machine standing on (x, y): two discs side by side, seen a
     little from the front, turning opposite ways by angle a, with the two
     metal balls of its spark gap above; s is its size */
  function wimshurst(c, x, y, s, a, gap) {
    var gp = (gap || 10) * s;
    var R = 30 * s, cy = y - 16 * s - R;
    c.fillStyle = TABLED; rr(c, x - 44 * s, y - 8 * s, 88 * s, 8 * s, 2 * s); c.fill();
    nib(c, '#5a5e6a', Math.max(1.2, 3 * s)); sline(c, x, y - 8 * s, x, cy);
    disc(c, x + 4 * s, cy, R, -a, 0.75);
    disc(c, x - 4 * s, cy, R, a, 1);
    c.fillStyle = BRASSD; c.fillRect(x - 2 * s, cy - 2 * s, 4 * s, 4 * s);
    var top = cy - R - 12 * s;
    nib(c, METALD, Math.max(1, 2.4 * s));
    sline(c, x - 40 * s, y - 8 * s, x - 40 * s, top); sline(c, x + 40 * s, y - 8 * s, x + 40 * s, top);
    sline(c, x - 40 * s, top, x - gp - 2 * s, top); sline(c, x + 40 * s, top, x + gp + 2 * s, top);
    ball(c, x - gp, top, 5 * s, 0); ball(c, x + gp, top, 5 * s, 0);
    return [x - gp + 5 * s, top, x + gp - 5 * s, top];
  }
  /* one disc, its middle at (x, y), R across, turned by a, with its metal
     pieces round the rim; k how bright it is */
  function disc(c, x, y, R, a, k) {
    c.save(); c.globalAlpha *= k;
    c.fillStyle = DISC; circ(c, x, y, R);
    nib(c, 'rgba(110,140,170,0.8)', Math.max(0.8, R * 0.04)); c.beginPath(); c.arc(x, y, R, 0, TAU); c.stroke();
    c.fillStyle = METAL;
    for (var i = 0; i < 12; i++) {
      var t = a + i * TAU / 12, ca = Math.cos(t), sa = Math.sin(t);
      c.save(); c.translate(x + ca * R * 0.72, y + sa * R * 0.72); c.rotate(t);
      c.fillRect(-R * 0.2, -R * 0.06, R * 0.4, R * 0.12); c.restore();
    }
    c.restore();
  }
  /* the electrophorus's bottom plate, a dark round cake of resin in a
     tin, its middle at (x, y), w across */
  function resinPlate(c, x, y, w) {
    c.fillStyle = METALD; ell(c, x, y + w * 0.06, w / 2, w * 0.16);
    c.fillStyle = RESIN; ell(c, x, y, w / 2 * 0.94, w * 0.14);
    c.fillStyle = RESINL; ell(c, x - w * 0.1, y - w * 0.03, w * 0.18, w * 0.04);
  }
  /* its metal plate, with a handle that stands up from its middle, at
     (x, y), w across */
  function metalPlate(c, x, y, w) {
    c.fillStyle = METALD; ell(c, x, y + w * 0.03, w / 2 * 0.86, w * 0.12);
    c.fillStyle = METAL; ell(c, x, y, w / 2 * 0.86, w * 0.11);
    c.fillStyle = METALL; ell(c, x - w * 0.12, y - w * 0.02, w * 0.14, w * 0.03);
    nib(c, '#e8d4a0', Math.max(1.4, w * 0.07)); sline(c, x, y - w * 0.02, x, y - w * 0.42);
    c.fillStyle = '#c8a870'; circ(c, x, y - w * 0.44, w * 0.06);
  }
  /* a patch of fur, its middle at (x, y), w across */
  function fur(c, x, y, w) {
    c.fillStyle = FUR; ell(c, x, y, w / 2, w * 0.2);
    nib(c, FURD, Math.max(0.8, w * 0.03));
    for (var i = 0; i < 7; i++) { var fx = x - w * 0.4 + i * w * 0.13; sline(c, fx, y - w * 0.1, fx + w * 0.04, y + w * 0.12); }
  }
  /* a fingertip, coming down from above to touch (x, y) */
  function fingertip(c, x, y, s) {
    c.fillStyle = SKIN; c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath(); c.moveTo(-6, -6); c.quadraticCurveTo(-6, 1, 0, 1); c.quadraticCurveTo(6, 1, 6, -6); c.lineTo(7, -40); c.lineTo(-7, -40); c.closePath(); c.fill();
    c.fillStyle = '#f6dcc4'; rr(c, -4, -9, 8, 7, 2.5); c.fill();
    c.restore();
  }
  /* the Kelvin water dropper, standing on (x, y): a tank of water on top,
     two streams of drops falling through two rings into two cans, with
     the wires that join each ring to the other side's can; f says how far
     the drops have fallen, from 0 to 1, and s is its size */
  function dropper(c, x, y, s, f) {
    var tw = 64 * s, tank = y - 92 * s, L = x - 18 * s, R = x + 18 * s, ringY = y - 58 * s, canY = y - 24 * s;
    c.fillStyle = GLASS; c.fillRect(x - tw / 2, tank - 14 * s, tw, 14 * s);
    c.fillStyle = WATER; c.fillRect(x - tw / 2 + 2 * s, tank - 10 * s, tw - 4 * s, 9 * s);
    nib(c, 'rgba(110,140,170,0.8)', Math.max(0.8, 1.2 * s)); c.strokeRect(x - tw / 2, tank - 14 * s, tw, 14 * s);
    nib(c, METALD, Math.max(1, 2 * s)); sline(c, L, tank, L, tank + 5 * s); sline(c, R, tank, R, tank + 5 * s);
    /* the crossed wires, behind */
    nib(c, '#c86a3a', Math.max(0.8, 1.4 * s));
    c.beginPath(); c.moveTo(L - 9 * s, ringY); c.lineTo(L - 12 * s, ringY + 10 * s); c.lineTo(R + 12 * s, canY - 2 * s); c.lineTo(R + 8 * s, canY + 2 * s); c.stroke();
    nib(c, '#3a7ac8', Math.max(0.8, 1.4 * s));
    c.beginPath(); c.moveTo(R + 9 * s, ringY); c.lineTo(R + 12 * s, ringY + 10 * s); c.lineTo(L - 12 * s, canY - 2 * s); c.lineTo(L - 8 * s, canY + 2 * s); c.stroke();
    /* the drops */
    c.fillStyle = WATERL;
    var h = canY - 10 * s - (tank + 6 * s), fo = ((f || 0) % 1 + 1) % 1;
    [L, R].forEach(function (dx) {
      for (var i = 0; i < 4; i++) {
        var u = (fo + i / 4) % 1, dy = tank + 6 * s + u * h;
        drop(c, dx, dy, 2.6 * s);
      }
    });
    /* the rings, seen a little from above */
    [L, R].forEach(function (dx) {
      nib(c, BRASSD, Math.max(1, 2.2 * s)); c.beginPath(); c.ellipse(dx, ringY, 9 * s, 3 * s, 0, 0, TAU); c.stroke();
    });
    /* the cans */
    [L, R].forEach(function (dx) {
      c.fillStyle = METALD; c.fillRect(dx - 10 * s, canY - 8 * s, 20 * s, 22 * s);
      c.fillStyle = METAL; c.fillRect(dx - 8 * s, canY - 8 * s, 6 * s, 22 * s);
      c.fillStyle = WATER; ell(c, dx, canY - 8 * s, 10 * s, 2.6 * s);
    });
    c.fillStyle = TABLED; c.fillRect(x - 44 * s, canY + 14 * s, 88 * s, 6 * s);
    return [L + 10 * s, canY + 2 * s, R - 10 * s, canY + 2 * s];
  }
  /* one drop of water, its middle at (x, y), r across */
  function drop(c, x, y, r) {
    c.beginPath(); c.moveTo(x, y - r * 1.8); c.quadraticCurveTo(x + r, y - r * 0.2, x, y + r); c.quadraticCurveTo(x - r, y - r * 0.2, x, y - r * 1.8); c.fill();
  }
  var KINDS = [
    { id: 'vdg', name: 'Van de Graaff', short: 'Van de Graaff', secret: 'A belt and a globe' },
    { id: 'wim', name: 'Wimshurst machine', short: 'Wimshurst', secret: 'Two discs turning' },
    { id: 'eph', name: 'Electrophorus', short: 'Electrophorus', secret: 'Rub, touch, lift' },
    { id: 'kwd', name: 'Kelvin water dropper', short: 'Water dropper', secret: 'Falling drops of water' }
  ];
  var CARDS = [
    { id: 'tinyparts', k: 'vdg', name: 'For tiny particles', ask: 'An American physicist invented it in 1929, to power machines that speed up tiny particles.',
      says: 'Van de Graaff! He first showed it in 1931, and it is named after him.' },
    { id: 'hairend', k: 'vdg', name: 'Hair on end', ask: 'Science museums use small ones to make people\u2019s hair stand up.',
      says: 'Van de Graaff! They can make little sparks, like lightning, too.' },
    { id: 'movingbelt', k: 'vdg', name: 'A moving belt', ask: 'A moving belt carries electric charge up inside it, to a hollow metal ball on top.',
      says: 'Van de Graaff! A bigger ball, higher up, can reach a higher voltage.' },
    { id: 'oppways', k: 'wim', name: 'Opposite ways', ask: 'Its two big round discs, side by side, turn in opposite directions.',
      says: 'Wimshurst machine! Little metal pieces are stuck on the discs.' },
    { id: 'britinventor', k: 'wim', name: 'A British inventor', ask: 'A British inventor worked on it from 1880 to 1883, and it is named after him.',
      says: 'Wimshurst machine! James Wimshurst lived from 1832 to 1903.' },
    { id: 'longsparks', k: 'wim', name: 'Long sparks', ask: 'Its sparks jump between two metal balls, and can be a third as long as its discs are wide.',
      says: 'Wimshurst machine! It works well only when the air is dry.' },
    { id: 'elecbearer', k: 'eph', name: 'Electricity bearer', ask: 'Its name, made from Greek words, means electricity bearer.',
      says: 'Electrophorus! Alessandro Volta made up its name.' },
    { id: 'rubfur', k: 'eph', name: 'Rubbed with fur', ask: 'First rub its flat bottom plate with fur or cloth, then put a metal plate with a handle on top.',
      says: 'Electrophorus! Touch the top with a finger, then lift it.' },
    { id: 'againagain', k: 'eph', name: 'No more rubbing', ask: 'Once its bottom plate is rubbed, the metal plate can be charged again and again, with no more rubbing.',
      says: 'Electrophorus! Volta made it popular in 1775.' },
    { id: 'scotsci', k: 'kwd', name: 'A Scottish scientist', ask: 'A Scottish scientist invented it in 1867, and called it his water-dropping condenser.',
      says: 'Kelvin water dropper! It is also called Lord Kelvin\u2019s thunderstorm.' },
    { id: 'crossover', k: 'kwd', name: 'Crossed over', ask: 'Its left ring is joined to its right can, and its right ring to its left can.',
      says: 'Kelvin water dropper! At last a spark jumps across.' },
    { id: 'simplebuild', k: 'kwd', name: 'Simple to build', ask: 'It is so simple to build that students often make one as an experiment.',
      says: 'Kelvin water dropper! It runs on nothing but falling water.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'voltaq', q: 'Who improved the electrophorus and made it popular in 1775?',
      opts: ['Alessandro Volta', 'Isaac Newton', 'Galileo'], right: 0,
      why: 'Alessandro Volta improved it, made it popular and gave it its name.' },
    { id: 'beltq', q: 'What carries the charge up to the metal ball of a Van de Graaff generator?',
      opts: ['A moving belt', 'A water pipe', 'A rope'], right: 0,
      why: 'A moving belt carries the charge up to the hollow metal ball on top.' },
    { id: 'discsq', q: 'Which way do the two discs of a Wimshurst machine turn?',
      opts: ['Opposite ways', 'The same way', 'They stay still'], right: 0,
      why: 'Its two discs turn in opposite directions.' },
    { id: 'kelvinyearq', q: 'In which year did Lord Kelvin invent his water dropper?',
      opts: ['1867', '1767', '1967'], right: 0,
      why: 'He invented it in 1867.' },
    { id: 'namemeanq', q: 'What does the name electrophorus mean?',
      opts: ['Electricity bearer', 'Lightning catcher', 'Bright spark maker'], right: 0,
      why: 'Its name comes from Greek, and means electricity bearer.' },
    { id: 'dryairq', q: 'What does a Wimshurst machine need around it to work well?',
      opts: ['Dry air', 'Sunshine', 'Cold water'], right: 0,
      why: 'It works well only when the air is dry.' },
    { id: 'bostonq', q: 'In which city is the giant Van de Graaff generator that its maker finished in 1933?',
      opts: ['Boston', 'London', 'Sydney'], right: 0,
      why: 'It is in Boston, at the Museum of Science.' },
    { id: 'jumpsq', q: 'What jumps between the two cans of a Kelvin water dropper, once enough charge has built up?',
      opts: ['A spark', 'A rainbow', 'A bubble'], right: 0,
      why: 'At last a spark jumps across between them.' }
  ];
  GG.STATICMACH_FACTS = [
    'Robert J. Van de Graaff, an American physicist, invented his generator in 1929, and first showed it in 1931.',
    'A Van de Graaff generator uses a moving belt to gather electric charge on a hollow metal ball, on top of a column.',
    'In open air, a big Van de Graaff generator can reach 5 million volts, and a small one on a table about 100,000.',
    'A giant Van de Graaff generator, finished by Van de Graaff himself in 1933, is now at the Museum of Science in Boston.',
    'James Wimshurst, a British inventor, developed his machine between 1880 and 1883.',
    'A Wimshurst machine has two big discs with metal pieces stuck on them, which turn in opposite directions.',
    'A Wimshurst machine\u2019s sparks jump across a gap between two metal balls.',
    'The electrophorus was first made in 1762, by a Swedish professor, Johan Carl Wilcke.',
    'Alessandro Volta improved the electrophorus in 1775, made it popular and gave it its name.',
    'The bottom plate of the first electrophorus was a cake of resin or wax, rubbed with fur or cloth.',
    'Lord Kelvin invented his water dropper in 1867, and called it his water-dropping condenser.',
    'A Kelvin water dropper can reach thousands of volts, but the amount of charge it makes is small.'
  ];
  /* ---------- the pictures on the left, painted once ---------- */
  function room(c) {
    backdrop(c, 18, 54, 184, 248, ROOM0, ROOM1);
    c.fillStyle = TABLE; c.fillRect(18, 232, 184, 70);
    c.fillStyle = TABLED; c.fillRect(18, 232, 184, 4);
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, b;
    if (id === 'tinyparts') {
      room(c);
      b = vdg(c, 72, 240, 1.25, 0.3, 0.6);
      /* a long tube from the ball, with tiny particles speeding along it */
      c.fillStyle = 'rgba(200,214,230,0.9)'; c.fillRect(b[0] + b[2] - 4, b[1] - 6, 140, 12);
      nib(c, 'rgba(110,130,160,0.8)', 1.4); c.strokeRect(b[0] + b[2] - 4, b[1] - 6, 140, 12);
      for (i = 0; i < 5; i++) {
        var px = b[0] + b[2] + 12 + i * 22;
        nib(c, 'rgba(255,200,80,0.55)', 2); sline(c, px - 12, b[1], px - 3, b[1]);
        c.fillStyle = '#ffb030'; circ(c, px, b[1], 2.6);
      }
      box(c, '1929', 154, 186, 64);
      tag(c, 'for tiny particles', 110, 282);
    } else if (id === 'hairend') {
      room(c);
      b = vdg(c, 70, 240, 1.15, 0.5, 0.9);
      /* a child, one hand on the ball, hair standing up */
      var hx = 150, hy = 150;
      c.fillStyle = '#6a8ad8'; rr(c, hx - 20, hy + 26, 40, 60, 12); c.fill();
      nib(c, SKIN, 8); c.beginPath(); c.moveTo(hx - 14, hy + 40); c.quadraticCurveTo(hx - 40, hy + 30, b[0] + b[2] * 0.75, b[1] + b[2] * 0.3); c.stroke();
      nib(c, '#7a4a2a', 2.6);
      for (i = 0; i < 15; i++) { var ha = Math.PI * (1.08 + i * 0.84 / 14); sline(c, hx + Math.cos(ha) * 16, hy + Math.sin(ha) * 16, hx + Math.cos(ha) * 38, hy + Math.sin(ha) * 38); }
      c.fillStyle = SKIN; circ(c, hx, hy, 20);
      c.fillStyle = INK; circ(c, hx - 7, hy - 2, 2.2); circ(c, hx + 7, hy - 2, 2.2);
      nib(c, INK, 2); c.beginPath(); c.arc(hx, hy + 5, 7, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke();
      c.fillStyle = 'rgba(240,140,130,0.45)'; circ(c, hx - 12, hy + 6, 3.5); circ(c, hx + 12, hy + 6, 3.5);
      tag(c, 'hair on end', 110, 282);
    } else if (id === 'movingbelt') {
      room(c);
      vdg(c, 110, 248, 1.85, 0.4, 0.5);
      /* arrows up beside the belt */
      nib(c, '#e04848', 3);
      [62, 158].forEach(function (ax) { sline(c, ax, 210, ax, 140); c.beginPath(); c.moveTo(ax - 7, 150); c.lineTo(ax, 140); c.lineTo(ax + 7, 150); c.stroke(); });
      tag(c, 'a moving belt', 110, 282);
    } else if (id === 'oppways') {
      room(c);
      wimshurst(c, 110, 244, 1.9, 0.3);
      nib(c, '#e07a30', 3.4);
      c.beginPath(); c.arc(98, 166, 72, Math.PI * 0.95, Math.PI * 1.3); c.stroke();
      c.beginPath(); c.moveTo(70, 104); c.lineTo(80, 100); c.lineTo(76, 111); c.stroke();
      nib(c, '#3a8ad0', 3.4);
      c.beginPath(); c.arc(122, 166, 72, Math.PI * 1.7, Math.PI * 2.05); c.stroke();
      c.beginPath(); c.moveTo(150, 104); c.lineTo(140, 100); c.lineTo(144, 111); c.stroke();
      tag(c, 'opposite ways', 110, 282);
    } else if (id === 'britinventor') {
      room(c);
      wimshurst(c, 110, 248, 1.6, 0.7);
      box(c, '1880', 110, 76, 64);
      tag(c, 'a British inventor', 110, 282);
    } else if (id === 'longsparks') {
      backdrop(c, 18, 54, 184, 248, '#2a3050', '#40486a');
      c.fillStyle = '#5a4a3a'; c.fillRect(18, 232, 184, 70);
      /* the balls of the spark gap pulled well apart, with a long spark */
      b = wimshurst(c, 110, 248, 1.9, 1.1, 26);
      spark(c, b[0], b[1], b[2], b[3], 3, 1);
      tag(c, 'long sparks', 110, 282);
    } else if (id === 'elecbearer') {
      room(c);
      resinPlate(c, 110, 244, 130);
      c.save(); var gl = c.createRadialGradient(110, 150, 10, 110, 150, 80); gl.addColorStop(0, GLOW + '0.5)'); gl.addColorStop(1, GLOW + '0)'); c.fillStyle = gl; circ(c, 110, 150, 80); c.restore();
      metalPlate(c, 110, 170, 110);
      /* an arm reaching down from above, its hand round the handle's knob */
      c.fillStyle = '#6a8ad8'; rr(c, 98, 40, 24, 50, 8); c.fill();
      c.fillStyle = SKIN; rr(c, 100, 84, 20, 20, 6); c.fill();
      c.fillStyle = SKIN; rr(c, 96, 102, 28, 24, 9); c.fill();
      nib(c, 'rgba(160,110,80,0.5)', 1.4); sline(c, 103, 112, 103, 124); sline(c, 110, 112, 110, 125); sline(c, 117, 112, 117, 124);
      tag(c, 'electricity bearer', 110, 282);
    } else if (id === 'rubfur') {
      room(c);
      resinPlate(c, 110, 226, 150);
      fur(c, 96, 214, 80);
      nib(c, 'rgba(90,60,40,0.7)', 2.4);
      c.beginPath(); c.moveTo(52, 186); c.lineTo(140, 186); c.stroke();
      c.beginPath(); c.moveTo(60, 180); c.lineTo(50, 186); c.lineTo(60, 192); c.stroke();
      c.beginPath(); c.moveTo(132, 180); c.lineTo(142, 186); c.lineTo(132, 192); c.stroke();
      metalPlate(c, 156, 122, 70);
      tag(c, 'rubbed with fur', 110, 282);
    } else if (id === 'againagain') {
      room(c);
      resinPlate(c, 110, 248, 140);
      [[60, 206, 0.5], [110, 170, 0.75], [160, 132, 1]].forEach(function (q) { c.save(); c.globalAlpha = q[2]; metalPlate(c, q[0], q[1], 64); c.restore(); });
      nib(c, '#e07a30', 3);
      c.beginPath(); c.arc(110, 210, 70, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
      c.beginPath(); c.moveTo(164, 146); c.lineTo(171, 156); c.lineTo(159, 158); c.stroke();
      tag(c, 'no more rubbing', 110, 282);
    } else if (id === 'scotsci') {
      room(c);
      dropper(c, 92, 246, 1.5, 0.2);
      box(c, '1867', 168, 132, 60);
      tag(c, 'a Scottish scientist', 110, 282);
    } else if (id === 'crossover') {
      room(c);
      c.save(); c.globalAlpha = 0.9; dropper(c, 110, 254, 1.9, 0.6); c.restore();
      /* the two crossed wires, drawn again on top, brighter */
      var s = 1.9, L = 110 - 18 * s, R = 110 + 18 * s, ringY = 254 - 58 * s, canY = 254 - 24 * s;
      nib(c, '#e05a2a', 3.4); c.beginPath(); c.moveTo(L - 9 * s, ringY); c.lineTo(L - 12 * s, ringY + 10 * s); c.lineTo(R + 12 * s, canY - 2 * s); c.lineTo(R + 8 * s, canY + 2 * s); c.stroke();
      nib(c, '#2a6ad8', 3.4); c.beginPath(); c.moveTo(R + 9 * s, ringY); c.lineTo(R + 12 * s, ringY + 10 * s); c.lineTo(L - 12 * s, canY - 2 * s); c.lineTo(L - 8 * s, canY + 2 * s); c.stroke();
      tag(c, 'crossed over', 110, 282);
    } else if (id === 'simplebuild') {
      room(c);
      dropper(c, 84, 246, 1.45, 0.4);
      /* a ruler and a pencil beside it, on the bench */
      c.save(); c.translate(168, 240); c.rotate(-0.2);
      c.fillStyle = '#f2d060'; c.fillRect(-22, -5, 44, 10);
      nib(c, '#8a7030', 1); for (i = 0; i < 9; i++) sline(c, -20 + i * 5, -5, -20 + i * 5, i % 2 ? -2 : 0);
      c.restore();
      c.save(); c.translate(166, 256); c.rotate(0.3);
      c.fillStyle = '#e8a040'; c.fillRect(-20, -3, 34, 6); c.fillStyle = '#f2d8b0'; c.beginPath(); c.moveTo(14, -3); c.lineTo(22, 0); c.lineTo(14, 3); c.closePath(); c.fill();
      c.restore();
      tag(c, 'simple to build', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#26366a';
  var IX = { vdg: 238, wim: 284, eph: 330, kwd: 376 }, IY = 86;
  var WX = { vdg: 222, wim: 310, eph: 222, kwd: 310 }, WY = { vdg: 140, wim: 140, eph: 206, kwd: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far the Van de Graaff's belt has moved, in its marks: four in a go */
  function belting(f) { return 4 * clamp(+f || 0, 0, 1); }
  /* how charged the ball is, from 0 to 1: it fills up, then the spark
     empties it */
  function charging(f) { var u = +f || 0; return u < 0.78 ? ease(u / 0.78) : clamp(1 - (u - 0.78) / 0.12, 0, 1); }
  /* how far each Wimshurst disc has turned, in radians: half a turn in a go */
  function spinning(f) { return clamp(+f || 0, 0, 1) * Math.PI; }
  /* the electrophorus: { fur: where the fur is, from -1 to 1, or null when
     it is put away; lift: how high the metal plate is, from 0 sitting on
     the resin to 1 lifted; finger: how far the fingertip has come down to
     touch it, from 0 to 1 } */
  function lifting(f) {
    var u = +f || 0, o = { fur: null, lift: 1, finger: 0 };
    if (u < 0.25) { o.fur = Math.sin(u / 0.25 * TAU * 2); return o; }
    if (u < 0.4) { o.lift = 1 - ease((u - 0.25) / 0.15); return o; }
    if (u < 0.55) { o.lift = 0; o.finger = Math.sin((u - 0.4) / 0.15 * Math.PI); return o; }
    o.lift = ease(clamp((u - 0.55) / 0.2, 0, 1)); return o;
  }
  /* how far the Kelvin water dropper's drops have fallen: two rounds in a go */
  function dripping(f) { return 2 * clamp(+f || 0, 0, 1); }
  /* how bright each machine's spark is, from 0 to 1, part way through its go */
  var SPARKS = { vdg: [[0.78, 0.9]], wim: [[0.5, 0.58], [0.84, 0.92]], eph: [[0.82, 0.92]], kwd: [[0.82, 0.9]] };
  function sparking(k, f) {
    var u = +f || 0, r = 0;
    (SPARKS[k] || []).forEach(function (q) { if (u >= q[0] && u < q[1]) r = 0.7 + 0.3 * Math.abs(Math.sin(u * 90)); });
    return r;
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, sp = lit ? sparking(k, f) : 0, b;
    c.lineCap = 'round'; c.lineJoin = 'round';
    backdrop(c, x, y, WW, WH, sp ? '#4a5478' : ROOM0, sp ? '#5a6488' : ROOM1);
    c.fillStyle = TABLE; c.fillRect(x, y + 56, WW, 6);
    if (k === 'vdg') {
      b = vdg(c, x + 32, y + 57, 0.48, lit ? belting(f) : 0, lit ? charging(f) : 0);
      nib(c, METALD, 1.6); sline(c, x + 70, y + 56, x + 70, y + 30);
      ball(c, x + 70, y + 27, 4, 0);
      spark(c, b[0] + b[2], b[1] + 3, x + 66, y + 27, Math.floor(f * 12), sp);
    } else if (k === 'wim') {
      b = wimshurst(c, x + 42, y + 58, 0.5, lit ? spinning(f) : 0, 18);
      spark(c, b[0], b[1], b[2], b[3], Math.floor(f * 12), sp);
    } else if (k === 'eph') {
      var o = lit ? lifting(f) : { fur: null, lift: 1, finger: 0 };
      resinPlate(c, x + 42, y + 52, 52);
      if (o.fur !== null) fur(c, x + 42 + o.fur * 10, y + 47, 30);
      else metalPlate(c, x + 42, y + 47 - o.lift * 22, 42);
      if (o.finger > 0) fingertip(c, x + 51, y + 40 - (1 - o.finger) * 16, 0.5);
      if (sp) { fingertip(c, x + 72, y + 18, 0.5); spark(c, x + 58, y + 24, x + 70, y + 18, Math.floor(f * 12), sp); }
    } else {
      b = dropper(c, x + 42, y + 61, 0.55, lit ? dripping(f) : 0);
      spark(c, b[0], b[1], b[2], b[3], Math.floor(f * 12), sp);
    }
    c.restore();
  }
  var SAY = { vdg: 'up the belt to the ball', wim: 'discs turn, a spark', eph: 'rub, touch, lift, spark', kwd: 'drip, drip, spark!' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-staticmach', BG, 0.6, function (e2) {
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
    backdrop(c, x - 15, y - 15, 30, 30, ROOM0, ROOM1);
    if (k === 'vdg') vdg(c, x, y + 15, 0.3, 0, 0.3);
    else if (k === 'wim') wimshurst(c, x, y + 18, 0.36, 0.4);
    else if (k === 'eph') { resinPlate(c, x, y + 8, 26); metalPlate(c, x, y + 1, 22); }
    else dropper(c, x, y + 17, 0.33, 0.3);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which machine is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.StaticMach = GG.dr.kit('staticmach', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.belting = belting; SET.charging = charging; SET.spinning = spinning; SET.lifting = lifting; SET.dripping = dripping; SET.sparking = sparking;
  GG.pickTable(SET, {
    key: 'staticmach', pre: 'xp', per: PER_DAY, order: order, qs: QS, facts: GG.STATICMACH_FACTS, next: 'nextCard',
    intro: 'The Van de Graaff generator, the Wimshurst machine, the electrophorus and the Kelvin water dropper are four machines that make static electricity.',
    q: 'Which machine is it?',
    run: 'Off to find out\u2026', more: 'And a question about static electricity machines:',
    at: 'the static machines board'
  });
  GG.tableBase(SET, { label: ['STATIC MACHINES', 'static machines board'], prompt: ['Tap to look at the static machines', 'Tap to look at today\u2019s static machines cards'], spot: [362, -1180, -300, 14, true, 2], key: 'staticmach', pre: 'xp', hint: 'Near here there is a static machines board. Is each card about the Van de Graaff generator, the Wimshurst machine, the electrophorus or the Kelvin water dropper?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a Van de Graaff generator on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      backdrop(c, -15, -47, 30, 28, ROOM0, ROOM1);
      c.lineCap = 'round'; c.lineJoin = 'round';
      vdg(c, 0, -20, 0.28, 0, 0.4);
    }], draw: ['xp-stage', GG.dr.scene(SET, 'screen-staticmach', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
