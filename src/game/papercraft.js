/* Guin's Garden - v1.455: Origami, kirigami, quilling or marbling?

   A board of four paper crafts, and the stories behind them: origami,
   where paper is only folded; kirigami, where it is folded and cut;
   quilling, where strips of it are rolled into coils; and marbling,
   where colours floating on water are taken up by a sheet of paper.
   Each day three cards come up, each about one of them, and she says
   which it is about. On the board on the right, the card's one comes to
   life in its little window: a square of paper is folded into a crane, a
   card opens and a little paper house pops up from it, strips of paper
   roll into coils that make a flower, or drops of colour float on water,
   are swirled about, and a sheet of paper takes them up.

   Sources (Wikipedia, Origami, Kirigami, Quilling and Paper marbling):
   - Origami: from ori, to fold, and kami, paper; the goal is to turn a
     flat square sheet of paper into a finished sculpture through folding
     and sculpting; modern folders generally discourage cuts, glue or
     markings on the paper; the best-known model is the Japanese paper
     crane; Akira Yoshizawa was responsible for innovations such as
     wet-folding and the Yoshizawa-Randlett diagramming system; the Miura
     map fold has been used to deploy large solar panel arrays for space
     satellites, and a number of technological advances have come from
     insights obtained through paper folding;
   - Kirigami: a variation of origami in which the paper is cut as well
     as being folded; from kiri, cut, and kami, paper; Florence Temko
     used the word in the title of her 1962 book, Kirigami, the Creative
     Art of Paper cutting; it can make a three-dimensional design that
     stands away from the page; Nahoko Kojima pioneered sculptural,
     three-dimensional kirigami;
   - Quilling: strips of paper are rolled, shaped and glued together to
     make decorative designs; the slotted tool is the most important
     quilling tool; bird feather quills can be used as slotted tools,
     which is where the name comes from; in England it was a proper hobby
     for young ladies, and The New Lady's Magazine wrote of it in 1786;
     it is used to decorate wedding invitations and greeting cards, and
     can be found in art galleries in Europe and the United States;
   - Paper marbling: patterns that can look like smooth marble, from
     colour floated on plain water or on a thick size, then carefully
     taken up by paper or cloth; suminagashi, floating ink, appears to be
     its earliest form, in the 12th century; in Turkey the art is known
     as ebru; marbled paper became a popular covering for book covers and
     end-papers.

   Other files: index.html (#screen-papercraft), css/style.css (#yk-stage),
   src/data/changelog.js and the notebook's topic list (Materials, with
   the four paper crafts). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(44,70,80,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11505;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ori', name: 'Origami', short: 'Origami', secret: 'Just folding' },
    { id: 'kiri', name: 'Kirigami', short: 'Kirigami', secret: 'Fold and cut' },
    { id: 'quill', name: 'Quilling', short: 'Quilling', secret: 'Paper coils' },
    { id: 'marb', name: 'Marbling', short: 'Marbling', secret: 'Colour on water' }
  ];
  var CARDS = [
    { id: 'orifold', k: 'ori', name: 'Ori means fold', ask: 'Its name joins two Japanese words: ori, which means to fold, and kami, which means paper.',
      says: 'Origami! It turns a flat square of paper into a finished shape, just by folding.' },
    { id: 'papercrane', k: 'ori', name: 'The paper crane', ask: 'The best-known model made this way is the Japanese paper crane.',
      says: 'Origami! Folders today mostly try not to cut, glue or mark the paper.' },
    { id: 'spacepanels', k: 'ori', name: 'Panels in space', ask: 'One of its folds, the Miura fold, has been used to open out big solar panels on satellites.',
      says: 'Origami! A number of new inventions have come from ideas found by folding paper.' },
    { id: 'kiricut', k: 'kiri', name: 'Kiri means cut', ask: 'Its name comes from the Japanese kiri, cut, and kami, paper.',
      says: 'Kirigami! It is like origami, but the paper is cut as well as folded.' },
    { id: 'offpage', k: 'kiri', name: 'Off the page', ask: 'It can make a design that stands up away from the page, in three dimensions.',
      says: 'Kirigami! Nahoko Kojima led the way in making paper sculptures this way.' },
    { id: 'temko1962', k: 'kiri', name: 'A book in 1962', ask: 'Florence Temko put its name in the title of her book of 1962.',
      says: 'Kirigami! Her book was about the art of cutting paper.' },
    { id: 'rolledstrips', k: 'quill', name: 'Rolled strips', ask: 'Strips of paper are rolled up, shaped and glued together to make pretty designs.',
      says: 'Quilling! It is sometimes used to decorate greeting cards and wedding invitations.' },
    { id: 'featherquill', k: 'quill', name: 'A feather quill', ask: 'Its name comes from the feather quills of birds, which can be used to roll the paper.',
      says: 'Quilling! A little slotted tool makes rolling the coils much quicker.' },
    { id: 'magazine1786', k: 'quill', name: 'A magazine in 1786', ask: 'In England it was a hobby for young ladies, and a magazine wrote about it in 1786.',
      says: 'Quilling! Today it can be found in art galleries in Europe and the United States.' },
    { id: 'smoothmarble', k: 'marb', name: 'Smooth as marble', ask: 'Its swirly patterns can look like smooth marble stone.',
      says: 'Marbling! The colours float on water, and then paper or cloth takes them up.' },
    { id: 'floatingink', k: 'marb', name: 'Floating ink', ask: 'Suminagashi, Japanese for floating ink, seems to be its oldest kind, from the 12th century.',
      says: 'Marbling! The ink floats on water until a sheet of paper takes it up.' },
    { id: 'bookcovers', k: 'marb', name: 'Book covers', ask: 'In Europe its papers became popular for covering books, and for the pages just inside their covers.',
      says: 'Marbling! In Turkey this art is known as ebru.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'origamiq', q: 'The word origami joins two Japanese words. What do they mean?',
      opts: ['To fold, and paper', 'To cut, and stone', 'To roll, and water'], right: 0,
      why: 'Origami joins two Japanese words: ori, which means to fold, and kami, which means paper.' },
    { id: 'craneq', q: 'What is the best-known origami model?',
      opts: ['The paper crane', 'The paper boat', 'The paper hat'], right: 0,
      why: 'The best-known origami model is the Japanese paper crane.' },
    { id: 'miuraq', q: 'The Miura fold has been used to open out big solar panels. Where?',
      opts: ['On satellites', 'On ships', 'On trains'], right: 0,
      why: 'The Miura fold, a way of folding from origami, has been used to open out big solar panels on satellites in space.' },
    { id: 'yoshizawaq', q: 'Akira Yoshizawa came up with a new way of folding paper. What is it called?',
      opts: ['Wet-folding', 'Hot-folding', 'Sand-folding'], right: 0,
      why: 'Akira Yoshizawa came up with wet-folding, and a system of diagrams that show how to fold a model.' },
    { id: 'temkoq', q: 'Who put the word kirigami in the title of her book of 1962?',
      opts: ['Florence Temko', 'Marie Curie', 'Beatrix Potter'], right: 0,
      why: 'Florence Temko put the word kirigami in the title of her book of 1962, about the art of cutting paper.' },
    { id: 'quillq', q: 'Where does the name quilling come from?',
      opts: ['Feather quills', 'Patchwork quilts', 'Little quails'], right: 0,
      why: 'Quilling gets its name from the feather quills of birds, which can be used to roll the paper.' },
    { id: 'sumiq', q: 'What does suminagashi, an old kind of marbling, mean in Japanese?',
      opts: ['Floating ink', 'Folded paper', 'Rolled strips'], right: 0,
      why: 'Suminagashi means floating ink. It seems to be the oldest kind of marbling, from the 12th century.' },
    { id: 'ebruq', q: 'What is the art of marbling known as in Turkey?',
      opts: ['Ebru', 'Origami', 'Quilling'], right: 0,
      why: 'In Turkey the art of marbling is known as ebru.' }
  ];
  GG.PAPERCRAFT_FACTS = [
    'Origami joins two Japanese words: ori, which means to fold, and kami, which means paper.',
    'In origami, a flat square of paper is folded into a finished shape. Folders today mostly try not to cut, glue or mark the paper.',
    'The best-known origami model is the Japanese paper crane.',
    'Akira Yoshizawa came up with wet-folding, and a system of diagrams that show how to fold a model.',
    'The Miura fold, from origami, has been used to open out big solar panels on satellites in space.',
    'Kirigami is like origami, but the paper is cut as well as folded. Its name comes from the Japanese kiri, cut, and kami, paper.',
    'Florence Temko put the word kirigami in the title of her book of 1962, about the art of cutting paper.',
    'Kirigami can make designs that stand up away from the page, in three dimensions.',
    'In quilling, strips of paper are rolled up, shaped and glued together. Its name comes from feather quills, which can be used to roll the paper.',
    'In England, quilling was a hobby for young ladies, and The New Lady\u2019s Magazine wrote about it in 1786.',
    'In paper marbling, colours float on water, and then paper or cloth takes them up, in patterns that can look like smooth marble.',
    'Suminagashi, Japanese for floating ink, seems to be the oldest kind of marbling, from the 12th century. In Turkey marbling is known as ebru.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var PAPER = '#f8f2e0', PAPERD = '#e6dcc0', WALL = '#eae6dc', WALLD = '#d2ccbc',
    BLUE = '#4a86c8', BLUED = '#33669e', BLUEL = '#86b4e4', CARD = '#fbf7ee', CARDD = '#e4dccb',
    WATER = '#cfe4ee', WATERD = '#a8c8d8', WOOD = '#b8895a', WOODD = '#94683e',
    COILS = ['#e47aa8', '#f0c040', '#5aa65a', '#8a6ac0', '#4a96d0'],
    MARB = ['#3a6ab0', '#e0a830', '#4a9a5a', '#8a5ab8'];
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
  /* a filled shape from a flat list of points */
  function poly(c, pts, col) {
    c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]);
    for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.closePath(); c.fill();
  }
  /* a calm room: a pale wall and a wooden table top */
  function room(c, x, y, w, h, top) {
    backdrop(c, x, y, w, h, WALL, WALLD);
    c.fillStyle = WOOD; c.fillRect(x, y + top, w, h - top);
    c.fillStyle = WOODD; c.fillRect(x, y + top, w, 3);
  }
  /* a folded paper crane, seen from the side, facing left, standing at
     (x, y), s big: its two wings up, its neck and tail up at each end */
  function crane(c, x, y, s, col, dark, light) {
    c.save(); c.translate(x, y); c.scale(s, s);
    poly(c, [-6, -1, -12, -22, 6, -3], dark);
    poly(c, [5, 1, 25, -17, 20, -18, 9, -3], col);
    poly(c, [-4, 1, -20, -18, -16, -19, -9, -3], col);
    poly(c, [-20, -18, -26, -12, -16, -19], dark);
    poly(c, [-12, 0, 0, -5, 14, 0, 0, 8], col);
    poly(c, [0, 8, 14, 0, -12, 0], dark);
    poly(c, [-7, -2, 4, -26, 12, -2], light);
    c.restore();
  }
  /* the folding of a square of paper into a crane, step st (0 to 3), at
     (x, y), s big: a flat square, folded in half into a triangle, folded
     again into a narrow diamond, then the crane */
  function folding(c, x, y, s, st) {
    c.save(); c.translate(x, y); c.scale(s, s);
    if (st === 0) {
      poly(c, [0, -14, 18, 4, 0, 22, -18, 4], BLUE);
      nib(c, BLUEL, 0.8); sline(c, 0, -14, 0, 22); sline(c, -18, 4, 18, 4);
    } else if (st === 1) {
      poly(c, [-18, 4, 18, 4, 0, 22], BLUE);
      poly(c, [-18, 4, 18, 4, 0, 10], BLUEL);
    } else if (st === 2) {
      poly(c, [0, -10, 10, 8, 0, 22, -10, 8], BLUE);
      poly(c, [0, -10, 10, 8, 0, 22], BLUED);
      nib(c, BLUEL, 0.8); sline(c, -10, 8, 10, 8);
    } else crane(c, 0, 16, 0.95, BLUE, BLUED, BLUEL);
    c.restore();
  }
  /* a pop-up card, open by p (0 shut, 1 standing up), its fold at y:
     the floor of the card, the back of it standing up, and a little paper
     house and tree that stand up with it. w is the card's width */
  function popup(c, x, y, w, p) {
    var a = clamp(p, 0, 1) * Math.PI / 2, H = w * 0.55, D = w * 0.34, hw = w / 2;
    poly(c, [x - hw, y, x + hw, y, x + hw + D * 0.35, y + D, x - hw - D * 0.35, y + D], CARDD);
    poly(c, [x - hw, y, x + hw, y, x + hw + D * 0.3, y + D - 2, x - hw - D * 0.3, y + D - 2], CARD);
    var top = y + D * Math.cos(a) - H * Math.sin(a);
    if (top > y) {
      /* the outside of the card, still lying over the floor */
      var sp = (top - y) / D * 0.35 * D;
      poly(c, [x - hw, y, x + hw, y, x + hw + sp, top, x - hw - sp, top], BLUE);
    } else {
      c.fillStyle = CARDD; c.fillRect(x - hw, top, w, y - top);
      c.fillStyle = CARD; c.fillRect(x - hw + 1.5, top + 1.5, w - 3, y - top - 1.5);
    }
    /* they stand up only once the card is open past its fold */
    var up = clamp((Math.sin(a) - 0.45) / 0.55, 0, 1);
    if (top <= y && up > 0.05) {
      /* the house: walls, a roof and a door, and a tree beside it */
      var bw = w * 0.36, bh = w * 0.24 * up, rh = w * 0.18 * up, hx = x - w * 0.08;
      c.fillStyle = '#f0c878'; c.fillRect(hx - bw / 2, y - bh, bw, bh);
      poly(c, [hx - bw / 2 - w * 0.04, y - bh, hx + bw / 2 + w * 0.04, y - bh, hx, y - bh - rh], '#c8584a');
      c.fillStyle = '#8a5a3a'; c.fillRect(hx - bw * 0.12, y - bh * 0.6, bw * 0.24, bh * 0.6);
      var tx = x + w * 0.3, th = w * 0.4 * up;
      c.fillStyle = '#8a5a3a'; c.fillRect(tx - w * 0.02, y - th * 0.3, w * 0.04, th * 0.3);
      poly(c, [tx - w * 0.1, y - th * 0.28, tx + w * 0.1, y - th * 0.28, tx, y - th], '#5aa65a');
    }
  }
  /* a coil of rolled paper strip at (x, y), r big, part rolled (0 to 1):
     a pale round with its spiral drawn in, and, while it is still
     being rolled, the rest of the strip hanging down from it */
  function coil(c, x, y, r, col, part, lw) {
    var rr = r * Math.max(0.2, clamp(part, 0, 1)), turns = 3, end = turns * TAU + Math.PI / 2;
    c.save(); c.globalAlpha *= 0.35; c.fillStyle = col; circ(c, x, y, rr); c.restore();
    nib(c, col, lw || 1.3); c.beginPath(); c.moveTo(x, y);
    for (var a = 0.2; a <= end + 0.01; a += 0.2) { var q = rr * a / end; c.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); }
    c.stroke();
    /* the strip still to roll lies flat along the table, off to the left */
    if (part < 1) { nib(c, col, (lw || 1.3) * 1.6); sline(c, x, y + rr, x - r * 3 * (1 - part), y + rr); }
  }
  /* a quilled flower: a coil in the middle and five round it, with n of
     the six rolled, and the next one part rolled */
  function flower(c, x, y, r, n, part, lw) {
    var spots = [[0, 0, 1]];
    for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * TAU / 5; spots.push([Math.cos(a) * r * 2.08, Math.sin(a) * r * 2.08, 0]); }
    for (i = 0; i < Math.min(6, n + 1); i++) {
      var S = spots[i], col = S[2] ? COILS[1] : COILS[0];
      if (i < n) coil(c, x + S[0], y + S[1], r, col, 1, lw);
      else if (part > 0) coil(c, x + S[0], y + S[1], r, col, part, lw);
    }
  }
  /* marbled colours in the box (x, y, w, h): wavy bands of four colours,
     swirled by sw (0 to 1); the bands never lie straight */
  function marbled(c, x, y, w, h, sw, seed) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.fillStyle = '#f4efe2'; c.fillRect(x, y, w, h);
    var rows = 6, bh = h / rows;
    for (var b = -1; b <= rows; b++) {
      var y0 = y + bh * (b + 0.5), ph = (seed || 0) + b * 1.3;
      nib(c, MARB[(b + 4) % 4], bh * 0.78); c.lineCap = 'round';
      c.beginPath();
      for (var xx = x - 2; xx <= x + w + 2; xx += 1.5) {
        var u = (xx - x) / w, yy = y0 + bh * 0.9 * (0.35 + 0.65 * sw) * Math.sin(u * TAU * 1.4 + ph) + bh * 0.35 * sw * Math.sin(u * TAU * 4.2 + ph * 2);
        if (xx === x - 2) c.moveTo(xx, yy); else c.lineTo(xx, yy);
      }
      c.stroke();
    }
    c.restore();
  }
  /* drops of colour floating on water in the box, spread by d (0 to 1):
     flat, soft, uneven blots, never round balls */
  function blots(c, x, y, w, h, d, seed) {
    if (d <= 0) return;
    for (var i = 0; i < 7; i++) {
      var bx = x + w * (0.12 + 0.76 * jit(seed + i * 3)), by = y + h * (0.15 + 0.7 * jit(seed + i * 5 + 1)),
        r = (2 + 4.5 * d) * (0.8 + 0.4 * jit(i + 9));
      c.fillStyle = MARB[i % 4]; c.globalAlpha *= 0.75;
      ell(c, bx, by, r * 1.3, r * 0.75, jit(i + 2) * 3); ell(c, bx + r * 0.5, by + r * 0.2, r * 0.8, r * 0.5, 0.5);
      c.globalAlpha /= 0.75;
    }
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    room(c, 18, 54, 184, 248, 150);
    if (id === 'orifold') {
      /* a square of paper lying flat on the table, blue on top and white
         underneath, one corner folded over so that its white side shows */
      poly(c, [52, 214, 142, 214, 172, 262, 34, 262], BLUED);
      poly(c, [52, 212, 142, 212, 170, 258, 36, 258], BLUE);
      poly(c, [105, 211, 144, 210, 158, 237], WOOD);
      poly(c, [106, 212, 156, 235, 120, 246], '#ffffff');
      nib(c, BLUEL, 1.2); sline(c, 106, 212, 156, 235);
      poly(c, [120, 246, 156, 235, 152, 240, 124, 249], 'rgba(60,40,20,0.18)');
      box(c, 'to fold, paper', 110, 100, 150);
      tag(c, 'ori means fold', 110, 282);
    } else if (id === 'papercrane') {
      c.fillStyle = 'rgba(60,40,20,0.22)'; ell(c, 112, 236, 70, 8);
      crane(c, 110, 232, 3, BLUE, BLUED, BLUEL);
      box(c, 'Japan', 110, 100, 90);
      tag(c, 'the paper crane', 110, 282);
    } else if (id === 'spacepanels') {
      /* a satellite in space, its two long solar panels opened out, each
         folded in a zigzag */
      c.fillStyle = '#141a36'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#ffffff'; for (i = 0; i < 26; i++) c.fillRect(22 + jit(i) * 176, 60 + jit(i + 40) * 200, 1.6, 1.6);
      nib(c, '#9aa0aa', 2); sline(c, 34, 186, 186, 186);
      [[30, 1], [128, 1]].forEach(function (P) {
        for (var k = 0; k < 4; k++) {
          var x0 = P[0] + k * 15.5, col = k % 2 ? '#5a7ac8' : '#34509a';
          poly(c, [x0, 160 + (k % 2) * 6, x0 + 15.5, 160 + ((k + 1) % 2) * 6, x0 + 15.5, 212 - ((k + 1) % 2) * 6, x0, 212 - (k % 2) * 6], col);
        }
      });
      c.fillStyle = '#d8b040'; c.fillRect(96, 170, 28, 32); c.fillStyle = '#f0d070'; c.fillRect(96, 170, 28, 6);
      box(c, 'Miura fold', 110, 100, 130);
      tag(c, 'panels in space', 110, 282);
    } else if (id === 'kiricut') {
      /* a strip of green paper, folded and cut, opened out into a row of
         four trees joined at their branches */
      /* it lies flat on the table, with a soft shadow under it, and the
         folds still show where the trees join */
      for (i = 0; i < 4; i++) {
        var tx = 47 + i * 42;
        poly(c, [tx - 19, 255, tx + 23, 255, tx + 2, 207], 'rgba(60,40,20,0.22)');
        poly(c, [tx - 21, 252, tx + 21, 252, tx, 204], '#5aa65a');
        c.fillStyle = '#5aa65a'; c.fillRect(tx - 5, 251, 10, 12);
      }
      nib(c, 'rgba(255,255,255,0.7)', 1.2); for (i = 1; i < 4; i++) sline(c, 26 + i * 42, 244, 26 + i * 42, 252);
      box(c, 'kiri, kami', 110, 100, 120);
      tag(c, 'kiri means cut', 110, 282);
    } else if (id === 'offpage') {
      popup(c, 110, 214, 150, 1);
      box(c, 'stands up', 110, 92, 120);
      tag(c, 'off the page', 110, 282);
    } else if (id === 'temko1962') {
      /* a book lying on the table, with a row of cut-paper trees on its
         cover */
      c.fillStyle = '#6a4a8a'; c.fillRect(44, 150, 132, 96);
      c.fillStyle = '#8a6aaa'; c.fillRect(48, 150, 124, 90);
      c.fillStyle = '#f4efe2'; c.fillRect(56, 160, 108, 60);
      for (i = 0; i < 4; i++) { var bx = 70 + i * 27; poly(c, [bx - 13, 206, bx + 13, 206, bx, 170], '#5aa65a'); c.fillStyle = '#4a8e4a'; c.fillRect(bx - 3, 206, 6, 9); }
      box(c, '1962', 110, 100, 90);
      tag(c, 'a book in 1962', 110, 282);
    } else if (id === 'rolledstrips') {
      /* a quilled flower on a card, two loose coils and a flat strip
         beside it */
      c.fillStyle = CARDD; c.fillRect(28, 132, 104, 104); c.fillStyle = CARD; c.fillRect(28, 130, 104, 104);
      flower(c, 80, 182, 12, 6, 1, 2.2);
      nib(c, COILS[2], 5); sline(c, 120, 258, 188, 258);
      coil(c, 154, 222, 11, COILS[3], 1, 2); coil(c, 182, 236, 9, COILS[4], 1, 1.8);
      box(c, 'rolled and glued', 110, 96, 170);
      tag(c, 'rolled strips', 110, 282);
    } else if (id === 'featherquill') {
      /* a long feather lying across the table, a strip of paper rolled
         round its tip */
      c.save(); c.translate(108, 196); c.rotate(-0.5);
      /* a soft, wide feather, rounded at its end */
      c.fillStyle = '#c8dcec'; c.beginPath(); c.moveTo(-56, 0); c.bezierCurveTo(-40, -30, 40, -34, 62, -6); c.bezierCurveTo(66, 6, 40, 26, -56, 0); c.fill();
      c.fillStyle = '#a8c2da'; c.beginPath(); c.moveTo(-56, 0); c.bezierCurveTo(0, 18, 40, 22, 62, -4); c.bezierCurveTo(40, 6, 0, 6, -56, 0); c.fill();
      nib(c, '#7a8a9a', 2.2); sline(c, -74, 2, 58, -5);
      c.restore();
      coil(c, 48, 236, 14, COILS[0], 1, 2.4);
      box(c, 'from a bird', 110, 100, 130);
      tag(c, 'a feather quill', 110, 282);
    } else if (id === 'magazine1786') {
      /* an old magazine, open, with lines of writing and a little quilled
         flower on one page */
      c.fillStyle = '#c8b894'; c.fillRect(28, 150, 164, 94);
      c.fillStyle = PAPER; c.fillRect(32, 146, 76, 92); c.fillRect(112, 146, 76, 92);
      c.fillStyle = PAPERD; c.fillRect(106, 146, 8, 92);
      flower(c, 70, 192, 8, 6, 1, 1.6);
      c.fillStyle = '#5a5060';
      for (i = 0; i < 8; i++) { var xx = 120; while (xx < 180) { var dw = 3 + jit(i * 13 + xx) * 7; c.fillRect(xx, 156 + i * 9, Math.min(dw, 180 - xx), 1.6); xx += dw + 2.2; } }
      box(c, '1786', 110, 100, 90);
      tag(c, 'a magazine in 1786', 110, 282);
    } else if (id === 'smoothmarble') {
      c.fillStyle = PAPERD; c.fillRect(36, 132, 150, 110);
      marbled(c, 34, 128, 150, 110, 1, 2);
      box(c, 'like marble', 110, 96, 130);
      tag(c, 'smooth as marble', 110, 282);
    } else if (id === 'floatingink') {
      /* a wide tray of water, with soft grey and blue ink floating on it
         in loose curving lines */
      c.fillStyle = WOODD; c.fillRect(28, 150, 164, 92); c.fillStyle = WATER; c.fillRect(34, 156, 152, 80);
      [['#5a6070', 0], ['#3a6ab0', 1.7], ['#5a6070', 3.1], ['#3a6ab0', 4.4]].forEach(function (L, n) {
        nib(c, L[0], 2.6); c.beginPath();
        for (var xx = 40; xx <= 180; xx += 2) { var yy = 170 + n * 16 + 6 * Math.sin((xx - 40) / 140 * TAU * 1.3 + L[1]); if (xx === 40) c.moveTo(xx, yy); else c.lineTo(xx, yy); }
        c.stroke();
      });
      box(c, '12th century', 110, 100, 150);
      tag(c, 'floating ink', 110, 282);
    } else if (id === 'bookcovers') {
      /* a book standing up, its cover marbled, with a plain spine */
      c.fillStyle = 'rgba(60,40,20,0.22)'; ell(c, 112, 248, 66, 7);
      marbled(c, 66, 120, 96, 126, 1, 5);
      c.fillStyle = '#7a4a3a'; c.fillRect(52, 118, 16, 130); c.fillRect(66, 118, 98, 4); c.fillRect(66, 244, 98, 4);
      c.fillStyle = '#9a6a52'; c.fillRect(56, 118, 4, 130);
      box(c, 'Europe', 110, 92, 100);
      tag(c, 'book covers', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#3e5a64';
  var IX = { ori: 238, kiri: 284, quill: 330, marb: 376 }, IY = 86;
  var WX = { ori: 222, kiri: 310, quill: 222, marb: 310 }, WY = { ori: 140, kiri: 140, quill: 206, marb: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* origami: which step of the folding it is at, 0 (a flat square) to 3
     (the crane) */
  function folds(f) { var u = clamp(+f || 0, 0, 1); return Math.min(3, Math.floor(4 * clamp((u - 0.05) / 0.7, 0, 1) + 1e-9)); }
  /* kirigami: how far the card has opened (0 shut, 1 standing up) */
  function popping(f) { var u = clamp(+f || 0, 0, 1); return ease(clamp((u - 0.08) / 0.5, 0, 1)); }
  /* quilling: how many of the six coils are rolled, 0 to 6 */
  function coiling(f) { var u = clamp(+f || 0, 0, 1); return Math.min(6, Math.floor(6 * clamp((u - 0.05) / 0.75, 0, 1) + 1e-9)); }
  /* marbling: how far the drops have spread, how far they have been
     swirled, and how far the sheet of paper is down on the water */
  function dropping(f) { var u = clamp(+f || 0, 0, 1); return clamp((u - 0.05) / 0.25, 0, 1); }
  function swirling(f) { var u = clamp(+f || 0, 0, 1); return clamp((u - 0.32) / 0.25, 0, 1); }
  function laying(f) { var u = clamp(+f || 0, 0, 1); return u < 0.6 ? 0 : u < 0.7 ? (u - 0.6) / 0.1 : u < 0.78 ? 1 : Math.max(0, 1 - (u - 0.78) / 0.15); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0.99;
    c.lineCap = 'round'; c.lineJoin = 'round';
    room(c, x, y, WW, WH, 24);
    var cx = x + WW / 2, cy = y + WH / 2;
    if (k === 'ori') {
      folding(c, cx, cy - 2, 1.05, lit ? folds(f) : 3);
    } else if (k === 'kiri') {
      popup(c, cx, y + 40, 50, lit ? popping(f) : 1);
    } else if (k === 'quill') {
      var n = lit ? coiling(f) : 6, part = lit && n < 6 ? clamp(((f - 0.05) / 0.75 * 6) - n, 0, 1) : 1;
      c.fillStyle = CARDD; c.fillRect(cx - 25, y + 8, 50, 50); c.fillStyle = CARD; c.fillRect(cx - 25, y + 7, 50, 50);
      flower(c, cx, y + 32, 6.4, n, part, 1.2);
    } else {
      var d = lit ? dropping(f) : 1, sw = lit ? swirling(f) : 1, ly = lit ? laying(f) : 0, done = !lit || f >= 0.7;
      /* the tray of water on the left, and the marbled sheet on the right */
      c.fillStyle = WOODD; c.fillRect(x + 5, y + 20, 44, 36); c.fillStyle = WATER; c.fillRect(x + 8, y + 23, 38, 30);
      if (sw < 1) { c.save(); c.globalAlpha *= 1 - sw; blots(c, x + 8, y + 23, 38, 30, d, 4); c.restore(); }
      if (sw > 0) { c.save(); c.globalAlpha *= lit && f >= 0.7 ? 0.35 : sw; marbled(c, x + 8, y + 23, 38, 30, sw, 3); c.restore(); }
      if (lit && sw > 0 && sw < 1) { nib(c, WOODD, 2); sline(c, x + 12 + 30 * sw, y + 12, x + 12 + 30 * sw, y + 44); }
      c.fillStyle = PAPERD; c.fillRect(x + 55, y + 25, 24, 28); c.fillStyle = PAPER; c.fillRect(x + 55, y + 24, 24, 28);
      if (done) marbled(c, x + 56, y + 25, 22, 26, 1, 3);
      if (ly > 0) { c.fillStyle = PAPER; c.fillRect(x + 7, y + 22 - 26 * (1 - ly), 40, 32); c.fillStyle = PAPERD; c.fillRect(x + 7, y + 52 - 26 * (1 - ly), 40, 2); }
    }
    c.restore();
  }
  var SAY = { ori: 'a crane is folded', kiri: 'a house pops up', quill: 'coils make a flower', marb: 'colours are taken up' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-papercraft', BG, 0.6, function (e2) {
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

  /* the key at the side: a little crane, a pop-up card, a coil and a
     marbled sheet */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.fillStyle = WALL; c.fillRect(x - 15, y - 15, 30, 30);
    if (k === 'ori') crane(c, x + 1, y + 7, 0.5, BLUE, BLUED, BLUEL);
    else if (k === 'kiri') popup(c, x, y + 4, 22, 1);
    else if (k === 'quill') coil(c, x, y, 9, COILS[0], 1, 1.4);
    else marbled(c, x - 10, y - 9, 20, 18, 1, 3);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which paper craft?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.PaperCraft = GG.dr.kit('papercraft', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.folds = folds; SET.popping = popping; SET.coiling = coiling; SET.dropping = dropping; SET.swirling = swirling; SET.laying = laying;
  GG.pickTable(SET, {
    key: 'papercraft', pre: 'yk', per: PER_DAY, order: order, qs: QS, facts: GG.PAPERCRAFT_FACTS, next: 'nextCard',
    intro: 'Paper can be folded, cut, rolled up or marbled with floating colours. People have made art from it in all these ways.',
    q: 'Which paper craft is it?',
    run: 'Off to find out\u2026', more: 'And a question about paper crafts:',
    at: 'the paper crafts board'
  });
  GG.tableBase(SET, { label: ['PAPER CRAFTS', 'paper crafts board'], prompt: ['Tap to look at the paper crafts board', 'Tap to look at today\u2019s paper crafts cards'], spot: [382, -1180, 300, 14, true, 2], key: 'papercraft', pre: 'yk', hint: 'Near here there is a paper crafts board. Is each card about origami, kirigami, quilling or marbling?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a paper crane on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = WALL; c.fillRect(-14, -47, 28, 28);
      crane(c, 0, -24, 0.7, BLUE, BLUED, BLUEL);
    }], draw: ['yk-stage', GG.dr.scene(SET, 'screen-papercraft', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
