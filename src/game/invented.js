/* Guin's Garden - v1.433: Bubble wrap, Post-it, Bakelite or Silly Putty?

   A board of materials people invented: bubble wrap, the Post-it note,
   Bakelite and Silly Putty. Each day three cards come up, each about one
   of them, and she says which one it is about. On the board on the right,
   the card's invention comes to life: a fingertip pops bubble wrap's
   little air pockets one by one, a yellow note sticks to a page, peels off
   and sticks again, a mould presses out a shiny Bakelite radio case, and a
   ball of Silly Putty bounces, then slowly spreads out flat.

   Sources (Wikipedia):
   - Bubble wrap: invented in 1957 by Alfred Fielding and Marc Chavannes,
     who were trying to make a three-dimensional plastic wallpaper, and
     then saw it could be used as packing material; in 1960 IBM used it to
     ship its new IBM 1401 computers to customers; made of polyethylene, a
     film shaped on one side and stuck to a flat layer to make air
     pockets; often used as a source of amusement; Bubble Wrap
     Appreciation Day, the last Monday of January, began at a radio
     station in Bloomington, Indiana, that was sent microphones wrapped in
     it; a newer kind has joined pockets, so its bubbles cannot be popped.
   - Post-it note: in 1968 Spencer Silver made a low-tack, reusable,
     pressure-sensitive adhesive; in 1974 Art Fry, a colleague at 3M, had
     the idea of using it to anchor his bookmark in his hymn book; test
     marketed as Press 'n Peel in four cities in 1977, launched across the
     United States in 1980; the yellow chosen by chance, from the scrap
     paper in the lab next door; typically 3 inches by 3 inches; in the
     Museum of Modern Art's Architecture and Design collection.
   - Bakelite: developed by Leo Baekeland in Yonkers, New York, in 1907,
     patented on 7 December 1909, and named after himself; the first
     plastic made from synthetic components; a thermosetting resin, with
     high heat resistance, that does not melt; electrically nonconductive,
     so used for insulators and the casings of radios and telephones, and
     also kitchenware, jewellery and children's toys; marketed as the
     material of a thousand uses; used for billiard balls by 1912;
     Baekeland had already sold his Velox photographic paper to Eastman
     Kodak in 1899; a National Historic Chemical Landmark of the American
     Chemical Society.
   - Silly Putty: a toy containing silicone polymers, viscoelastic liquid
     silicones, a kind of non-Newtonian fluid; it bounces when dropped,
     but breaks when struck or stretched sharply, can float, and forms a
     puddle given enough time; with petroleum-based newspaper ink, it
     could lift newspaper pictures onto other surfaces; taken into lunar
     orbit by the Apollo 8 astronauts in 1968, and used by Apollo
     astronauts to keep their tools in place in zero gravity; in the
     National Toy Hall of Fame since 2001.
   (The fibres board has nylon, and three boards name Velcro, so this
   board leaves them out.)

   Other files: index.html (#screen-invented), css/style.css (#xn-stage),
   src/data/changelog.js and the notebook's topic list (Materials, with
   the chemists). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(74,46,90,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10845;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'bub', name: 'Bubble wrap', short: 'Bubble wrap', secret: 'Little air pockets' },
    { id: 'pos', name: 'Post-it note', short: 'Post-it', secret: 'Sticks, peels, sticks' },
    { id: 'bak', name: 'Bakelite', short: 'Bakelite', secret: 'An early plastic' },
    { id: 'sil', name: 'Silly Putty', short: 'Silly Putty', secret: 'Bouncy and stretchy' }
  ];
  var CARDS = [
    { id: 'wallpaper', k: 'bub', name: 'Meant as wallpaper', ask: 'Its two inventors, Alfred Fielding and Marc Chavannes, first meant it to be a three-dimensional plastic wallpaper.',
      says: 'Bubble wrap! Then they saw it would be good for packing things.' },
    { id: 'computers', k: 'bub', name: 'Wrapped computers', ask: 'In 1960 the company IBM used it to keep its new IBM 1401 computers safe on the way to their buyers.',
      says: 'Bubble wrap! It was invented in 1957.' },
    { id: 'popday', k: 'bub', name: 'A day for popping', ask: 'It has its own appreciation day every year, on the last Monday of January.',
      says: 'Bubble wrap! Lots of people love popping it.' },
    { id: 'lightglue', k: 'pos', name: 'A light glue', ask: 'In 1968 Spencer Silver made a glue that sticks only lightly, and can be stuck down again and again.',
      says: 'Post-it note! Its glue holds on, then lets go.' },
    { id: 'hymnbook', k: 'pos', name: 'A hymn book marker', ask: 'Another scientist at the same company, Art Fry, had the idea of using the glue to keep his bookmark in place in his hymn book.',
      says: 'Post-it note! The company was 3M.' },
    { id: 'yellowchance', k: 'pos', name: 'Yellow by chance', ask: 'Its famous yellow was picked by chance: the scrap paper in the lab next door happened to be that colour.',
      says: 'Post-it note! The usual size is 3 inches by 3 inches.' },
    { id: 'namedself', k: 'bak', name: 'Named after himself', ask: 'The chemist Leo Baekeland made it in 1907, and named it after himself.',
      says: 'Bakelite! He made it in Yonkers, New York.' },
    { id: 'firstplastic', k: 'bak', name: 'A first in plastics', ask: 'It was the first plastic made from synthetic materials, ones that people made, rather than ones found in nature.',
      says: 'Bakelite! It is hard, and it can be shaped in a mould.' },
    { id: 'thousanduses', k: 'bak', name: 'A thousand uses', ask: 'It was sold as the material of a thousand uses, and made into radios, telephones, toys and jewellery.',
      says: 'Bakelite! Warm it up, and it does not melt.' },
    { id: 'bouncesnap', k: 'sil', name: 'Bounce, then snap', ask: 'Drop it, and it bounces. Hit it hard or pull it sharply, and it breaks.',
      says: 'Silly Putty! It is made with silicones.' },
    { id: 'slowpuddle', k: 'sil', name: 'Slowly, a puddle', ask: 'Leave it alone for long enough, and it slowly spreads out flat into a puddle.',
      says: 'Silly Putty! It can float, too.' },
    { id: 'roundmoon', k: 'sil', name: 'Round the Moon', ask: 'In 1968 the Apollo 8 astronauts took some with them, all the way round the Moon.',
      says: 'Silly Putty! Astronauts used it to keep their tools in place.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'bubyearq', q: 'In which year was bubble wrap invented?',
      opts: ['1957', '1857', '1757'], right: 0,
      why: 'It was invented in 1957.' },
    { id: 'bubmadeq', q: 'What is bubble wrap made of?',
      opts: ['Plastic', 'Glass', 'Paper'], right: 0,
      why: 'It is made of a plastic called polyethylene.' },
    { id: 'posfryq', q: 'What did Art Fry first use the light glue for?',
      opts: ['A bookmark', 'A paper hat', 'A model ship'], right: 0,
      why: 'He used it to keep his bookmark in place in his hymn book.' },
    { id: 'possizeq', q: 'What size is a usual Post-it note?',
      opts: ['3 inches by 3 inches', '3 metres by 3 metres', '3 miles by 3 miles'], right: 0,
      why: 'The usual Post-it note is 3 inches by 3 inches.' },
    { id: 'bakheatq', q: 'What happens to Bakelite when it is warmed up?',
      opts: ['It does not melt', 'It melts at once', 'It turns to water'], right: 0,
      why: 'Bakelite stands up well to heat, and does not melt.' },
    { id: 'bakmadeq', q: 'Which of these was often made of Bakelite?',
      opts: ['Radio cases', 'Glass windows', 'Wool jumpers'], right: 0,
      why: 'Radios and telephones were often made of it.' },
    { id: 'silspaceq', q: 'What did the Apollo astronauts use Silly Putty for?',
      opts: ['To keep their tools in place', 'To paint the Moon', 'To mend their boots'], right: 0,
      why: 'It kept their tools in place, as things float about in space.' },
    { id: 'silwhatq', q: 'What is Silly Putty made with?',
      opts: ['Silicones', 'Sheep\u2019s wool', 'Cotton threads'], right: 0,
      why: 'It is made with silicones.' }
  ];
  GG.INVENTED_FACTS = [
    'Bubble wrap is a plastic film with bumps shaped on one side, stuck to a flat layer to make little pockets of air.',
    'Bubble Wrap Appreciation Day began at a radio station in Bloomington, Indiana, which was sent microphones wrapped in bubble wrap.',
    'A newer kind of bubble wrap has its air pockets joined to each other, so they cannot be popped.',
    'Post-it notes were first tried out in shops in four cities in 1977, under the name Press \u2019n Peel.',
    'Post-it notes went on sale all over the United States in 1980.',
    'A Post-it note is in the design collection of the Museum of Modern Art.',
    'Before Bakelite, Leo Baekeland had sold a photographic paper he made, called Velox, to the Eastman Kodak company, in 1899.',
    'By 1912 Bakelite was being used to make billiard balls.',
    'Bakelite is a National Historic Chemical Landmark, named by the American Chemical Society.',
    'When newspaper ink was made from oil, Silly Putty could pick up a newspaper picture and copy it onto something else.',
    'Silly Putty joined the National Toy Hall of Fame in 2001.',
    'The silicones in Silly Putty make it a non-Newtonian fluid, whose runniness changes with how hard and how fast it is pushed.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var WALL = '#f4ecdc', WALLD = '#e4d8c0', FLOOR = '#c8a47a', PAPER = '#fbf8ee', LINE = '#c8d4e4',
    WRAP = 'rgba(214,236,250,0.62)', WRAPE = 'rgba(130,170,205,0.85)', SHEET = 'rgba(214,236,250,0.32)',
    YEL = '#ffe066', YELD = '#e8c440', YELL = '#fff2a8',
    BAK = '#7a3e1a', BAKL = '#a85a2a', BAKD = '#4e2410', BAKR = '#9a2e22',
    PUT = '#f2a0a8', PUTL = '#f8c4c8', PUTD = '#d87a86',
    METAL = '#a4aeb8', METALD = '#6e7884', METALL = '#c8d0d8', SKIN = '#e8b894',
    SPACE0 = '#0e1430', SPACE1 = '#24305a', MOON = '#c8c8cc', MOOND = '#a4a4aa';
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
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); }
  /* one of bubble wrap's air pockets, its middle at (x, y), r across; a
     popped one lies flat and creased */
  function bubble(c, x, y, r, popped) {
    if (popped) {
      c.fillStyle = 'rgba(188,214,236,0.55)'; c.beginPath();
      for (var j = 0; j < 10; j++) { var aj = j * TAU / 10, rj = r * (j % 2 ? 0.86 : 1.02); if (j) c.lineTo(x + Math.cos(aj) * rj, y + Math.sin(aj) * rj * 0.9); else c.moveTo(x + rj, y); }
      c.closePath(); c.fill(); nib(c, 'rgba(130,170,205,0.55)', Math.max(0.6, r * 0.1)); c.stroke();
      nib(c, WRAPE, Math.max(0.6, r * 0.12)); sline(c, x - r * 0.5, y - r * 0.2, x + r * 0.1, y + r * 0.25); sline(c, x + r * 0.1, y + r * 0.25, x + r * 0.5, y - r * 0.15);
      return;
    }
    c.fillStyle = WRAP; circ(c, x, y, r);
    nib(c, WRAPE, Math.max(0.6, r * 0.12)); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    nib(c, 'rgba(255,255,255,0.9)', Math.max(0.7, r * 0.2)); c.beginPath(); c.arc(x, y, r * 0.62, Math.PI * 1.05, Math.PI * 1.45); c.stroke();
  }
  /* a sheet of bubble wrap from (x, y), w by h, its air pockets r across;
     isPopped(col, row) says which have been popped */
  function wrapSheet(c, x, y, w, h, r, isPopped) {
    c.fillStyle = SHEET; c.fillRect(x, y, w, h);
    var gap = r * 2.5, row = 0;
    for (var yy = y + r * 1.3; yy < y + h - r * 0.6; yy += gap * 0.87, row++) {
      var col = 0;
      for (var xx = x + r * 1.3 + (row % 2) * gap / 2; xx < x + w - r * 0.6; xx += gap, col++) bubble(c, xx, yy, r, isPopped ? isPopped(col, row) : false);
    }
  }
  /* a fingertip pointing left, its tip at (x, y) */
  function fingertip(c, x, y, s) {
    c.fillStyle = SKIN; c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath(); c.moveTo(6, -6); c.quadraticCurveTo(-1, -6, -1, 0); c.quadraticCurveTo(-1, 6, 6, 6); c.lineTo(40, 7); c.lineTo(40, -7); c.closePath(); c.fill();
    c.fillStyle = '#f6dcc4'; GG.roundRect(c, 1, -5, 8, 6, 2.5); c.fill();
    c.fillStyle = 'rgba(160,110,80,0.35)'; c.fillRect(18, -5, 1, 10);
    c.restore();
  }
  /* a yellow sticky note, its middle at (x, y), s across, turned by a; lift,
     from 0 to 1, curls its bottom corner up off the page */
  function note(c, x, y, s, a, lift) {
    var l = clamp(lift || 0, 0, 1), h = s / 2, k = s * 0.42 * l;
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(-h + 2, -h + 3, s, s);
    c.fillStyle = YEL; poly(c, [[-h, -h], [h, -h], [h, h - k], [h - k, h], [-h, h]]); c.fill();
    c.fillStyle = YELD; c.fillRect(-h, -h, s, s * 0.16);
    if (k > 0.5) { c.fillStyle = YELL; poly(c, [[h, h - k], [h - k, h], [h - k * 1.1, h - k * 1.1]]); c.fill(); }
    c.restore();
  }
  /* a page of lined paper from (x, y), w by h */
  function page(c, x, y, w, h) {
    c.fillStyle = PAPER; c.fillRect(x, y, w, h);
    nib(c, LINE, 1.2); for (var yy = y + 14; yy < y + h - 4; yy += 12) sline(c, x + 6, yy, x + w - 6, yy);
  }
  /* an open book, its spine at (x, y) going down h, each page w wide; with
     music staves on its pages */
  function hymnBook(c, x, y, w, h) {
    c.fillStyle = '#6a3a5a'; rr(c, x - w - 5, y - 4, w * 2 + 10, h + 9, 4); c.fill();
    c.fillStyle = PAPER; c.fillRect(x - w, y, w - 1, h); c.fillRect(x + 1, y, w - 1, h);
    nib(c, 'rgba(60,60,80,0.55)', 0.9);
    for (var st = 0; st < 2; st++) for (var side = -1; side <= 1; side += 2) {
      var sy = y + 18 + st * h * 0.45;
      for (var i = 0; i < 5; i++) sline(c, x + side * 6, sy + i * 4, x + side * (w - 6), sy + i * 4);
      c.fillStyle = 'rgba(40,40,60,0.8)';
      for (var n = 0; n < 4; n++) { var nx = x + side * (14 + n * (w - 24) / 4), ny = sy + 4 + ((n * 7) % 3) * 4; ell(c, nx, ny, 2.6, 2, -0.4); sline(c, nx + 2.3, ny, nx + 2.3, ny - 11); }
    }
    c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x - 1, y, 2, h);
  }
  /* a Bakelite radio, its bottom middle at (x, y), s big; shine, from 0 to
     1, slides a gleam across it */
  function radio(c, x, y, s, shine) {
    var w = 60 * s, h = 40 * s, l = x - w / 2, t = y - h;
    c.fillStyle = BAKD; rr(c, l, t + 2 * s, w, h, 8 * s); c.fill();
    c.fillStyle = BAK; rr(c, l, t, w, h - 2 * s, 8 * s); c.fill();
    c.fillStyle = BAKL; rr(c, l + 3 * s, t + 3 * s, w - 6 * s, 5 * s, 3 * s); c.fill();
    nib(c, BAKD, 2.2 * s); for (var i = 0; i < 5; i++) sline(c, l + 7 * s, t + 13 * s + i * 4.6 * s, l + 31 * s, t + 13 * s + i * 4.6 * s);
    c.fillStyle = '#f2e2b8'; rr(c, l + 37 * s, t + 11 * s, 17 * s, 9 * s, 2 * s); c.fill();
    nib(c, BAKR, 1.2 * s); sline(c, l + 44 * s, t + 12.5 * s, l + 46 * s, t + 18.5 * s);
    nib(c, 'rgba(90,60,30,0.6)', 0.8 * s); for (i = 0; i < 4; i++) sline(c, l + (39 + i * 4) * s, t + 18.5 * s, l + (39 + i * 4) * s, t + 16.5 * s);
    c.fillStyle = BAKD; circ(c, l + 49 * s, t + 29 * s, 4.4 * s);
    c.fillStyle = BAKL; circ(c, l + 49 * s, t + 28.4 * s, 3 * s);
    if (shine != null && shine > 0 && shine < 1) {
      c.save(); rr(c, l, t, w, h - 2 * s, 8 * s); c.clip();
      var sx = l - 10 * s + shine * (w + 20 * s);
      c.fillStyle = 'rgba(255,240,220,0.4)'; poly(c, [[sx, t], [sx + 8 * s, t], [sx - 6 * s, t + h], [sx - 14 * s, t + h]]); c.fill();
      c.restore();
    }
  }
  /* an old telephone, its bottom middle at (x, y), s big */
  function telephone(c, x, y, s) {
    c.fillStyle = BAKD; poly(c, [[x - 20 * s, y], [x + 20 * s, y], [x + 13 * s, y - 16 * s], [x - 13 * s, y - 16 * s]]); c.fill();
    c.fillStyle = BAK; poly(c, [[x - 18 * s, y - 2 * s], [x + 18 * s, y - 2 * s], [x + 12 * s, y - 15 * s], [x - 12 * s, y - 15 * s]]); c.fill();
    c.fillStyle = BAKD; c.fillRect(x - 12 * s, y - 20 * s, 3 * s, 5 * s); c.fillRect(x + 9 * s, y - 20 * s, 3 * s, 5 * s);
    nib(c, BAK, 5 * s); sline(c, x - 15 * s, y - 22 * s, x + 15 * s, y - 22 * s);
    c.fillStyle = BAK; rr(c, x - 22 * s, y - 27 * s, 10 * s, 9 * s, 3 * s); c.fill(); rr(c, x + 12 * s, y - 27 * s, 10 * s, 9 * s, 3 * s); c.fill();
    nib(c, 'rgba(255,230,200,0.3)', 1.4 * s); sline(c, x - 12 * s, y - 23.5 * s, x + 10 * s, y - 23.5 * s);
  }
  /* a Bakelite bangle, its middle at (x, y), r across */
  function bangle(c, x, y, r, col) {
    nib(c, col || BAKR, r * 0.42); c.beginPath(); c.ellipse(x, y, r, r * 0.55, 0, 0, TAU); c.stroke();
    nib(c, 'rgba(255,230,210,0.45)', r * 0.1); c.beginPath(); c.ellipse(x, y - r * 0.06, r * 0.92, r * 0.48, 0, Math.PI * 1.1, Math.PI * 1.6); c.stroke();
  }
  /* a chemist's glass flask, its bottom middle at (x, y), s big, with an
     amber liquid in it */
  function flask(c, x, y, s) {
    c.fillStyle = 'rgba(230,240,250,0.7)'; poly(c, [[x - 6 * s, y - 40 * s], [x + 6 * s, y - 40 * s], [x + 6 * s, y - 24 * s], [x + 22 * s, y], [x - 22 * s, y], [x - 6 * s, y - 24 * s]]); c.fill();
    c.fillStyle = '#d8902e'; poly(c, [[x - 13 * s, y - 14 * s], [x + 13 * s, y - 14 * s], [x + 21 * s, y - 1 * s], [x - 21 * s, y - 1 * s]]); c.fill();
    nib(c, 'rgba(120,140,160,0.9)', 1.6 * s); c.beginPath(); c.moveTo(x - 6 * s, y - 40 * s); c.lineTo(x - 6 * s, y - 24 * s); c.lineTo(x - 22 * s, y); c.lineTo(x + 22 * s, y); c.lineTo(x + 6 * s, y - 24 * s); c.lineTo(x + 6 * s, y - 40 * s); c.stroke();
    sline(c, x - 8 * s, y - 40 * s, x + 8 * s, y - 40 * s);
  }
  /* an early computer's cabinet from (x, y), w by h, with rows of little
     square lights and switches */
  function computer(c, x, y, w, h) {
    c.fillStyle = '#8a96a4'; c.fillRect(x, y, w, h);
    c.fillStyle = '#a8b4c0'; c.fillRect(x + 4, y + 4, w - 8, h * 0.4);
    var cols = ['#f2d24a', '#6ac06a', '#e8eef4'];
    for (var r = 0; r < 3; r++) for (var i = 0; i < 6; i++) { c.fillStyle = cols[(r * 2 + i) % 3]; c.fillRect(x + 10 + i * (w - 20) / 6, y + 10 + r * 12, 6, 6); }
    nib(c, '#5a6470', 2); for (i = 0; i < 7; i++) sline(c, x + 10 + i * (w - 20) / 6, y + h * 0.62, x + 10 + i * (w - 20) / 6, y + h * 0.62 + 8);
    c.fillStyle = '#6e7a88'; c.fillRect(x + 6, y + h * 0.8, w - 12, 4);
  }
  /* a lump of Silly Putty resting on the ground at (x, y), r across,
     stretched sx wide and squashed sy tall */
  function putty(c, x, y, r, sx, sy) {
    var rx = r * (sx || 1), ry = r * (sy || 1);
    c.fillStyle = PUTD; ell(c, x, y - ry + 1, rx, ry);
    c.fillStyle = PUT; ell(c, x, y - ry, rx * 0.98, ry * 0.96);
    c.fillStyle = PUTL; ell(c, x - rx * 0.32, y - ry * 1.42, rx * 0.34, ry * 0.2, -0.3);
  }
  /* the bottom half of a mould for pressing Bakelite, its top left at
     (x, y), w wide */
  function mould(c, x, y, w) {
    var h = w * 0.24;
    c.fillStyle = METALD; c.fillRect(x, y, w, h);
    c.fillStyle = METAL; c.fillRect(x, y, w, h * 0.3);
    c.fillStyle = '#5a626c'; rr(c, x + w * 0.2, y + 1, w * 0.6, h * 0.5, 3); c.fill();
  }
  /* the mould's top half, its bottom gap above the bottom half at y */
  function mouldTop(c, x, y, w, gap) {
    var h = w * 0.24, ty = y - h - gap;
    c.fillStyle = METALD; c.fillRect(x, ty, w, h);
    c.fillStyle = METALL; c.fillRect(x, ty, w, h * 0.3);
    c.fillStyle = METALD; c.fillRect(x + w * 0.44, ty - 14, w * 0.12, 14);
  }
  /* the Moon, its middle at (x, y), r across, its craters to one side */
  function moon(c, x, y, r) {
    c.fillStyle = MOON; circ(c, x, y, r);
    c.fillStyle = MOOND; circ(c, x + r * 0.42, y + r * 0.38, r * 0.16); circ(c, x + r * 0.62, y - r * 0.05, r * 0.1); circ(c, x + r * 0.2, y + r * 0.66, r * 0.09);
    c.fillStyle = 'rgba(255,255,255,0.25)'; circ(c, x - r * 0.3, y - r * 0.3, r * 0.5);
  }
  /* the Apollo command module, a little cone, its middle at (x, y), s big,
     turned by a */
  function capsule(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = '#e8ecf0'; poly(c, [[-9 * s, 6 * s], [9 * s, 6 * s], [2 * s, -8 * s], [-2 * s, -8 * s]]); c.fill();
    c.fillStyle = '#9aa4ae'; c.fillRect(-9 * s, 4.5 * s, 18 * s, 3 * s);
    c.fillStyle = '#c8ced4'; poly(c, [[-9 * s, 6 * s], [-2 * s, -8 * s], [0, -8 * s], [-5 * s, 6 * s]]); c.fill();
    c.restore();
  }
  function stars(c, x, y, w, h, n) {
    c.fillStyle = 'rgba(255,255,255,0.8)';
    for (var i = 0; i < n; i++) circ(c, x + (i * 47) % w, y + (i * 29 + (i % 3) * 11) % h, 0.8 + (i % 3) * 0.4);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'wallpaper') {
      backdrop(c, 18, 54, 184, 248, WALL, WALLD);
      c.fillStyle = FLOOR; c.fillRect(18, 250, 184, 52);
      wrapSheet(c, 96, 54, 106, 196, 8, null);
      nib(c, 'rgba(130,170,205,0.6)', 1.4); sline(c, 96, 54, 96, 250);
      c.fillStyle = '#d4e8f6'; c.fillRect(36, 150, 30, 100);
      c.fillStyle = '#bcd8ee'; ell(c, 51, 150, 15, 5); c.fillStyle = '#a8c8e2'; ell(c, 51, 150, 6, 2);
      for (i = 0; i < 5; i++) bubble(c, 42 + (i % 2) * 18, 166 + i * 17, 5, false);
      tag(c, 'meant as wallpaper', 110, 282);
    } else if (id === 'computers') {
      backdrop(c, 18, 54, 184, 248, '#eef0f4', '#dfe3ea');
      c.fillStyle = '#b8bec8'; c.fillRect(18, 244, 184, 58);
      computer(c, 54, 116, 112, 128);
      wrapSheet(c, 46, 108, 128, 140, 9, null);
      box(c, '1960', 110, 84, 80);
      tag(c, 'wrapped computers', 110, 282);
    } else if (id === 'popday') {
      backdrop(c, 18, 54, 184, 248, '#dfeefa', '#c8e0f2');
      wrapSheet(c, 18, 112, 184, 160, 10, function (col, row) { return (col * 3 + row * 5) % 4 === 0 || (row === 2 && col < 4); });
      fingertip(c, 128, 196, 1.2);
      box(c, 'January', 110, 84, 110);
      tag(c, 'a day for popping', 110, 282);
    } else if (id === 'lightglue') {
      backdrop(c, 18, 54, 184, 248, '#d8dce8', '#c8ccd8');
      page(c, 34, 66, 152, 196);
      note(c, 78, 118, 56, -0.06, 0);
      note(c, 142, 206, 56, 0.08, 1);
      fingertip(c, 166, 226, 0.9);
      tag(c, 'a light glue', 110, 282);
    } else if (id === 'hymnbook') {
      backdrop(c, 18, 54, 184, 248, '#e8dcc8', '#d4c4aa');
      note(c, 132, 112, 34, 0.04, 0);
      hymnBook(c, 110, 124, 78, 120);
      tag(c, 'a hymn book marker', 110, 282);
    } else if (id === 'yellowchance') {
      backdrop(c, 18, 54, 184, 248, '#e4e8ee', '#d0d6de');
      c.fillStyle = '#c8b48a'; c.fillRect(18, 220, 184, 82);
      [[60, 150, -0.3], [76, 176, 0.25], [48, 196, 0.1], [88, 132, 0.5]].forEach(function (q) { c.save(); c.translate(q[0], q[1]); c.rotate(q[2]); c.fillStyle = 'rgba(0,0,0,0.1)'; c.fillRect(-29, -19, 60, 40); c.fillStyle = '#f8e070'; c.fillRect(-30, -20, 60, 40); c.restore(); });
      for (i = 0; i < 8; i++) { c.fillStyle = i % 2 ? YELD : YEL; c.fillRect(124, 226 - i * 4, 60, 4); }
      note(c, 154, 168, 60, 0, 0);
      tag(c, 'yellow by chance', 110, 282);
    } else if (id === 'namedself') {
      backdrop(c, 18, 54, 184, 248, '#efe4d2', '#dccaae');
      c.fillStyle = '#a87a4e'; c.fillRect(18, 232, 184, 70);
      radio(c, 110, 232, 2.2, 0.35);
      box(c, '1907', 110, 84, 80);
      tag(c, 'named after himself', 110, 282);
    } else if (id === 'firstplastic') {
      backdrop(c, 18, 54, 184, 248, '#e8eef2', '#d4dee6');
      c.fillStyle = '#b8c4ce'; c.fillRect(18, 226, 184, 76);
      flask(c, 64, 226, 1.4);
      nib(c, BAKD, 3); sline(c, 98, 180, 122, 180); sline(c, 122, 180, 114, 172); sline(c, 122, 180, 114, 188);
      c.fillStyle = BAKD; rr(c, 130, 190, 56, 36, 6); c.fill(); c.fillStyle = BAK; rr(c, 130, 186, 56, 36, 6); c.fill();
      c.fillStyle = 'rgba(255,230,210,0.35)'; c.fillRect(136, 190, 44, 4);
      tag(c, 'a first in plastics', 110, 282);
    } else if (id === 'thousanduses') {
      backdrop(c, 18, 54, 184, 248, '#efe4d2', '#dccaae');
      c.fillStyle = '#a87a4e'; c.fillRect(18, 166, 184, 8); c.fillRect(18, 252, 184, 50);
      radio(c, 64, 166, 1.2, 0.3);
      telephone(c, 150, 166, 1.6);
      bangle(c, 62, 238, 20, BAKR);
      c.fillStyle = '#2e6a4a'; rr(c, 130, 216, 26, 26, 3); c.fill(); c.fillStyle = '#c8902e'; rr(c, 158, 222, 20, 20, 3); c.fill(); c.fillStyle = '#4a5a9a'; rr(c, 142, 196, 22, 22, 3); c.fill();
      tag(c, 'a thousand uses', 110, 282);
    } else if (id === 'bouncesnap') {
      backdrop(c, 18, 54, 184, 248, '#eaf2e4', '#d6e4cc');
      c.fillStyle = '#b8a07a'; c.fillRect(18, 232, 184, 70);
      c.fillStyle = 'rgba(216,122,134,0.55)';
      for (i = 0; i <= 12; i++) { var u = i / 12; circ(c, 30 + u * 70, 232 - 120 * 4 * u * (1 - u) * 0.6 - (1 - u) * 20, 1.8); }
      for (i = 0; i <= 8; i++) { u = i / 8; circ(c, 100 + u * 40, 232 - 50 * 4 * u * (1 - u), 1.6); }
      putty(c, 100, 232, 13, 1.2, 0.8);
      c.fillStyle = PUT; poly(c, [[150, 214], [166, 210], [170, 216], [166, 222], [171, 228], [150, 230]]); c.fill();
      poly(c, [[176, 212], [192, 214], [192, 230], [178, 228], [174, 222], [178, 216]]); c.fill();
      tag(c, 'bounce, then snap', 110, 282);
    } else if (id === 'slowpuddle') {
      backdrop(c, 18, 54, 184, 248, '#eaf2e4', '#d6e4cc');
      c.fillStyle = '#b8a07a'; c.fillRect(18, 214, 184, 88);
      putty(c, 46, 214, 16, 1, 1);
      putty(c, 102, 214, 16, 1.5, 0.6);
      putty(c, 166, 214, 16, 2.1, 0.28);
      nib(c, 'rgba(120,100,80,0.6)', 2);
      for (i = 0; i < 2; i++) { var ax = 66 + i * 58; sline(c, ax, 160, ax + 14, 160); sline(c, ax + 14, 160, ax + 9, 155); sline(c, ax + 14, 160, ax + 9, 165); }
      tag(c, 'slowly, a puddle', 110, 282);
    } else if (id === 'roundmoon') {
      backdrop(c, 18, 54, 184, 248, SPACE0, SPACE1);
      stars(c, 18, 54, 184, 248, 26);
      moon(c, 104, 176, 46);
      nib(c, 'rgba(255,255,255,0.55)', 1.6);
      for (i = 0; i < 40; i++) { var a = i * TAU / 40; if (i % 2) continue; var x0 = 104 + Math.cos(a) * 76, y0 = 176 + Math.sin(a) * 30; sline(c, x0, y0, 104 + Math.cos(a + 0.1) * 76, 176 + Math.sin(a + 0.1) * 30); }
      capsule(c, 104 + Math.cos(-0.6) * 76, 176 + Math.sin(-0.6) * 30, 1.6, 1.0);
      tag(c, 'round the Moon', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#4a2e5a';
  var IX = { bub: 238, pos: 284, bak: 330, sil: 376 }, IY = 86;
  var WX = { bub: 222, pos: 310, bak: 222, sil: 310 }, WY = { bub: 140, pos: 140, bak: 206, sil: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far the fingertip has moved along the bubble wrap, popping as it
     goes, from 0 to 1 */
  function popping(f) { return clamp(((+f || 0) - 0.08) / 0.8, 0, 1); }
  /* where the sticky note is, [x, y] in the window, and how far it is
     peeled up, from 0 to 1: it comes down and sticks, peels off, and
     sticks again lower down */
  function sticking(f) {
    var u = +f || 0, A = [30, 20], B = [52, 40];
    if (u < 0.2) { var d = ease(u / 0.2); return [A[0], -16 + (A[1] + 16) * d, 0]; }
    if (u < 0.45) return [A[0], A[1], 0];
    if (u < 0.6) return [A[0], A[1] - 3 * ease((u - 0.45) / 0.15), ease((u - 0.45) / 0.15)];
    if (u < 0.8) { var m = ease((u - 0.6) / 0.2); return [A[0] + (B[0] - A[0]) * m, A[1] - 3 + (B[1] - A[1] + 3) * m, 1 - m]; }
    return [B[0], B[1], 0];
  }
  /* the mould: [gap between its halves, from 0 shut to 1 open; how far the
     new radio case has risen out, from 0 to 1; whether it is made yet] */
  function moulding(f) {
    var u = +f || 0;
    var gap = u < 0.3 ? 1 - ease(u / 0.3) : u < 0.5 ? 0 : u < 0.7 ? ease((u - 0.5) / 0.2) : 1;
    return [gap, u < 0.7 ? 0 : ease((u - 0.7) / 0.3), u >= 0.5 ? 1 : 0];
  }
  /* the Silly Putty: [how high it is off the ground, in px; how wide and
     how tall it is, as stretches]: it bounces, then slowly spreads out */
  function bouncing(f) {
    var u = +f || 0, t, h = 0, sx = 1, sy = 1;
    if (u < 0.45) {
      t = u / 0.45;
      if (t < 0.3) h = 30 * (1 - (t / 0.3) * (t / 0.3));
      else if (t < 0.6) { var p = (t - 0.3) / 0.3; h = 14 * 4 * p * (1 - p); }
      else if (t < 0.8) { var q = (t - 0.6) / 0.2; h = 5 * 4 * q * (1 - q); }
      if (Math.abs(t - 0.3) < 0.03 || Math.abs(t - 0.6) < 0.03) { sx = 1.18; sy = 0.8; }
    } else { var s = ease(clamp((u - 0.45) / 0.5, 0, 1)); sx = 1 + 1.6 * s; sy = 1 - 0.72 * s; }
    return [h, sx, sy];
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, u, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'bub') {
      backdrop(c, x, y, WW, WH, '#dfeefa', '#c8e0f2');
      u = lit ? popping(f) : 0;
      var fx = x + 6 + u * 78;
      c.fillStyle = SHEET; c.fillRect(x, y + 6, WW, 50);
      for (var row = 0; row < 3; row++) for (i = 0; i < 6; i++) {
        var bx = x + 9 + i * 13.4 + (row % 2) * 6.7, by = y + 15 + row * 15;
        var gone = lit && row === 1 && bx < fx - 3;
        bubble(c, bx, by, 5.4, gone);
        if (gone && bx > fx - 16) { var g = (fx - 3 - bx) / 13; nib(c, 'rgba(255,255,255,' + (0.9 * (1 - g)).toFixed(3) + ')', 1.2); c.beginPath(); c.arc(bx, by, 5 + g * 7, 0, TAU); c.stroke(); }
      }
      if (lit && u > 0 && u < 1) fingertip(c, fx, y + 30, 0.55);
    } else if (k === 'pos') {
      backdrop(c, x, y, WW, WH, '#d8dce8', '#c8ccd8');
      page(c, x + 6, y + 4, WW - 12, WH - 8);
      var p = lit ? sticking(f) : [30, 20, 0];
      note(c, x + p[0], y + p[1], 24, -0.04 + p[2] * 0.12, p[2]);
    } else if (k === 'bak') {
      backdrop(c, x, y, WW, WH, '#e4e8ee', '#ccd2da');
      var m = lit ? moulding(f) : [1, 0, 0];
      c.fillStyle = '#8a929c'; c.fillRect(x, y + 52, WW, 10);
      var gap = 2 + m[0] * 38;
      mould(c, x + 12, y + 42, 60);
      if (m[2]) { c.save(); c.beginPath(); c.rect(x, y + 42 - gap, WW, WH); c.clip(); radio(c, x + 42, y + 44 - m[1] * 6, 0.62, m[1] > 0 ? m[1] : null); c.restore(); }
      mouldTop(c, x + 12, y + 42, 60, gap);
    } else {
      backdrop(c, x, y, WW, WH, '#eaf2e4', '#d6e4cc');
      c.fillStyle = '#b8a07a'; c.fillRect(x, y + 50, WW, 12);
      var b = lit ? bouncing(f) : [0, 1, 1];
      c.fillStyle = 'rgba(0,0,0,0.14)'; ell(c, x + 42, y + 51, 9 * b[1] * (1 - b[0] / 60), 2);
      putty(c, x + 42, y + 50 - b[0], 9, b[1], b[2]);
    }
    c.restore();
  }
  var SAY = { bub: 'pop, pop, pop', pos: 'stuck, then peeled', bak: 'pressed in a mould', sil: 'bounce, then spread' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-invented', BG, 0.6, function (e2) {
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
    if (k === 'bub') { backdrop(c, x - 15, y - 15, 30, 30, '#dfeefa', '#c8e0f2'); bubble(c, x - 6, y - 5, 5, false); bubble(c, x + 6, y - 5, 5, false); bubble(c, x, y + 6, 5, false); }
    else if (k === 'pos') { backdrop(c, x - 15, y - 15, 30, 30, '#d8dce8', '#c8ccd8'); note(c, x, y, 18, -0.08, 0.6); }
    else if (k === 'bak') { backdrop(c, x - 15, y - 15, 30, 30, '#efe4d2', '#dccaae'); radio(c, x, y + 8, 0.4, null); }
    else { backdrop(c, x - 15, y - 15, 30, 30, '#eaf2e4', '#d6e4cc'); putty(c, x, y + 9, 9, 1.1, 0.95); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which invention is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Invented = GG.dr.kit('invented', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.popping = popping; SET.sticking = sticking; SET.moulding = moulding; SET.bouncing = bouncing;
  GG.pickTable(SET, {
    key: 'invented', pre: 'xn', per: PER_DAY, order: order, qs: QS, facts: GG.INVENTED_FACTS, next: 'nextCard',
    intro: 'Bubble wrap, the Post-it note, Bakelite and Silly Putty are four materials that people invented.',
    q: 'Which invention is it?',
    run: 'Off to find out\u2026', more: 'And a question about invented materials:',
    at: 'the invented materials board'
  });
  GG.tableBase(SET, { label: ['INVENTED MATERIALS', 'invented materials board'], prompt: ['Tap to look at the invented materials', 'Tap to look at today\u2019s invented materials cards'], spot: [360, -300, -1180, 14, true, 2], key: 'invented', pre: 'xn', hint: 'Near here there is an invented materials board. Is each card about bubble wrap, the Post-it note, Bakelite or Silly Putty?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a yellow note on bubble wrap. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      backdrop(c, -15, -47, 30, 28, '#dfeefa', '#c8e0f2');
      c.lineCap = 'round'; c.lineJoin = 'round';
      for (var i = 0; i < 3; i++) bubble(c, -10 + i * 10, -40, 4, false);
      note(c, 2, -28, 14, -0.1, 0.5);
    }], draw: ['xn-stage', GG.dr.scene(SET, 'screen-invented', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
