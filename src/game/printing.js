/* Guin's Garden - v1.454: Woodblock, clay type, press or lithography?

   A board of four ways of printing, and the stories behind them: printing
   from carved woodblocks, from little tiles of clay type, with a printing
   press and from a flat stone, by lithography. Each day three cards come
   up, each about one of them, and she says which it is about. On the
   board on the right, the card's one comes to life in its little window:
   a roller inks a carved block and a sheet lifts off with the print on
   it, little clay tiles are set one by one into an iron frame, a press
   comes down and prints a page at a time, or a roller of ink runs over a
   flat stone and the ink sticks only to the greasy drawing.

   Sources (Wikipedia, Woodblock printing, Bi Sheng, Printing press and
   Lithography):
   - Woodblock printing: each page or image is made by carving a wooden
     block to leave only some areas and lines at the original level;
     it began in China in antiquity as a way of printing on textiles and
     later on paper, the earliest surviving examples from before 220 AD;
     the Diamond Sutra, dated 11 May 868, is the world's oldest securely
     dated woodblock scroll;
   - Bi Sheng: invented movable type between 1039 and 1048 (Shen Kuo
     dates it to 1041 to 1048), of fired clay tiles, one for each Chinese
     character; he took sticky clay and cut in its characters as thin as
     the edge of a coin, and baked them hard; he set the type in an iron
     frame on an iron plate; he also made wooden type, given up because of
     the wood grain; his invention is recorded only in the Dream Pool
     Essays by Shen Kuo (1031 to 1095);
   - Printing press: invented by the German goldsmith Johannes Gutenberg
     around 1440; his print shop in Mainz was at first the only one in
     Europe; based on the screw press; he was the first to make type from
     an alloy of lead, tin and antimony, and made an oil-based ink suited
     to metal type; his type case is thought to have held 290 separate
     letter boxes; presses of about 1600 could make between 1,500 and
     3,600 impressions a workday;
   - Lithography: invented in 1796 by the German author and actor Alois
     Senefelder, in Bavaria; at first used mostly for musical scores and
     maps; it works because oil and water repel each other; from Ancient
     Greek words for stone and to write; at first a smooth piece of
     limestone was used, drawn on with a fat or oil-based medium such as a
     wax crayon; most books are now printed by offset lithography.

   Other files: index.html (#screen-printing), css/style.css (#yj-stage),
   src/data/changelog.js and the notebook's topic list (Materials, with
   the four ways of printing). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(70,52,36,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11475;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'wood', name: 'Woodblock', short: 'Woodblock', secret: 'Carved wood' },
    { id: 'clay', name: 'Clay type', short: 'Clay type', secret: 'Little tiles' },
    { id: 'press', name: 'Printing press', short: 'Press', secret: 'From 1440' },
    { id: 'litho', name: 'Lithography', short: 'Lithography', secret: 'Flat stone' }
  ];
  var CARDS = [
    { id: 'clothfirst', k: 'wood', name: 'Cloth came first', ask: 'It began in China, long ago, as a way to print patterns on cloth, and only later on paper.',
      says: 'Woodblock! The oldest pieces of cloth printed this way are from before 220 AD.' },
    { id: 'scroll868', k: 'wood', name: 'A scroll from 868', ask: 'The oldest printed scroll with a sure date, the Diamond Sutra of 11 May 868, was printed this way.',
      says: 'Woodblock! It was printed in China, from carved blocks of wood.' },
    { id: 'raisedlines', k: 'wood', name: 'Raised lines', ask: 'Everything but the picture is cut away, so only its lines stand up to take the ink.',
      says: 'Woodblock! Each page or picture is carved into its own block of wood.' },
    { id: 'bisheng', k: 'clay', name: 'Bi Sheng', ask: 'Bi Sheng made it in China in the 1040s, with a little tile for each character.',
      says: 'Clay type! He set the tiles out in an iron frame on an iron plate to print a page.' },
    { id: 'stickyclay', k: 'clay', name: 'Sticky clay', ask: 'Each character was cut into sticky clay, as thin as the edge of a coin, and then heated until it was hard.',
      says: 'Clay type! Bi Sheng tried wood too, but the grain of the wood made it uneven.' },
    { id: 'dreampool', k: 'clay', name: 'Dream Pool Essays', ask: 'We know about it only because Shen Kuo wrote about it in his book, the Dream Pool Essays.',
      says: 'Clay type! Shen Kuo lived in China from 1031 to 1095.' },
    { id: 'goldsmith', k: 'press', name: 'A goldsmith', ask: 'Johannes Gutenberg, a goldsmith in Germany, made it around 1440.',
      says: 'Printing press! At first his print shop, in the city of Mainz, was the only one in Europe.' },
    { id: 'metalletters', k: 'press', name: 'Metal letters', ask: 'Its letters were cast in metal, from a mix of lead, tin and antimony.',
      says: 'Printing press! Gutenberg was the first to make letters from that mix.' },
    { id: 'letterboxes', k: 'press', name: '290 boxes', ask: 'Its case of letters is thought to have had 290 little boxes, for letters, signs and marks.',
      says: 'Printing press! Gutenberg also made an ink with oil in it, to stick to the metal letters.' },
    { id: 'actor1796', k: 'litho', name: 'An actor in 1796', ask: 'Alois Senefelder, a German author and actor, invented it in 1796.',
      says: 'Lithography! At first the picture was drawn on a smooth piece of limestone.' },
    { id: 'oilwater', k: 'litho', name: 'Oil and water', ask: 'It works because oil and water push each other away.',
      says: 'Lithography! The picture is drawn with something greasy, such as a wax crayon.' },
    { id: 'musicmaps', k: 'litho', name: 'Music and maps', ask: 'At first it was used mostly to print music and maps.',
      says: 'Lithography! Today most books are printed with a kind of it called offset.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'clothq', q: 'What was woodblock printing first used to print on, in China long ago?',
      opts: ['Cloth', 'Glass', 'Stone'], right: 0,
      why: 'Woodblock printing began in China as a way to print on cloth, and later on paper.' },
    { id: 'scrollq', q: 'The oldest printed scroll with a sure date was printed in 868. What is it called?',
      opts: ['The Diamond Sutra', 'The Rosetta Stone', 'The Magna Carta'], right: 0,
      why: 'The Diamond Sutra, printed from woodblocks on 11 May 868, is the oldest printed scroll with a sure date.' },
    { id: 'bishengq', q: 'Who made type out of little tiles of clay, in China in the 1040s?',
      opts: ['Bi Sheng', 'Isaac Newton', 'Marco Polo'], right: 0,
      why: 'Bi Sheng made type out of clay in the 1040s, with a little tile for each character.' },
    { id: 'dreamq', q: 'Which book tells us about Bi Sheng\u2019s clay type?',
      opts: ['The Dream Pool Essays', 'The Book of Kells', 'The Jungle Book'], right: 0,
      why: 'Shen Kuo wrote about Bi Sheng\u2019s clay type in his book, the Dream Pool Essays.' },
    { id: 'goldq', q: 'What was Johannes Gutenberg, who made a printing press around 1440?',
      opts: ['A goldsmith', 'A sailor', 'A gardener'], right: 0,
      why: 'Johannes Gutenberg was a goldsmith in Germany. He made his printing press around 1440.' },
    { id: 'metalq', q: 'What were the letters of Gutenberg\u2019s printing press made of?',
      opts: ['Metal', 'Paper', 'Glass'], right: 0,
      why: 'Gutenberg cast his letters in metal, from a mix of lead, tin and antimony.' },
    { id: 'oilq', q: 'Lithography works because two things push each other away. Which two?',
      opts: ['Oil and water', 'Salt and sand', 'Ice and snow'], right: 0,
      why: 'Lithography works because oil and water push each other away, so the ink sticks only to the greasy drawing.' },
    { id: 'greekq', q: 'The name lithography comes from two Ancient Greek words. What do they mean?',
      opts: ['Stone and to write', 'Cloud and to fly', 'Sun and to shine'], right: 0,
      why: 'Lithography gets its name from Ancient Greek words for stone and to write.' }
  ];
  GG.PRINTING_FACTS = [
    'Woodblock printing began in China, long ago, as a way to print on cloth, and later on paper. The oldest pieces of cloth printed this way are from before 220 AD.',
    'The Diamond Sutra, printed from woodblocks on 11 May 868, is the oldest printed scroll with a sure date.',
    'For woodblock printing, the block is carved away so that only the picture\u2019s lines stand up to take the ink.',
    'Bi Sheng made movable type in China in the 1040s, with a little clay tile for each character.',
    'Bi Sheng cut each character into sticky clay and heated it until it was hard. He tried wood too, but its grain made the type uneven.',
    'We know about Bi Sheng\u2019s clay type because Shen Kuo wrote about it in his book, the Dream Pool Essays.',
    'Johannes Gutenberg, a goldsmith in Germany, made his printing press around 1440, in the city of Mainz.',
    'Gutenberg was the first to cast letters from a mix of lead, tin and antimony, and he made an ink with oil in it for metal letters.',
    'By about 1600, a printing press in Europe could make between 1,500 and 3,600 prints in a working day.',
    'Alois Senefelder, a German author and actor, invented lithography in 1796.',
    'Lithography works because oil and water push each other away. Its name comes from Ancient Greek words for stone and to write.',
    'At first lithography was used mostly for music and maps. Today most books are printed with offset lithography.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var WOOD = '#c89a62', WOODD = '#9a6e3e', WOODL = '#e0b884', PAPER = '#f8f2e0', PAPERD = '#e6dcc0', PINK = '#1e2230',
    CLAY = '#d8a878', CLAYD = '#b07e52', IRON = '#6e7480', IRONL = '#9aa0aa', METAL = '#a8aeb8', METALD = '#7a808c',
    STONE = '#d4d0c4', STONED = '#aaa69a', WATER = 'rgba(120,180,230,0.35)', WALL = '#efe4cc', WALLD = '#d8c8a6';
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
  /* a warm room: a pale wall and a wooden table top */
  function room(c, x, y, w, h, top) {
    backdrop(c, x, y, w, h, WALL, WALLD);
    c.fillStyle = '#b8895a'; c.fillRect(x, y + top, w, h - top);
    c.fillStyle = '#a67a4c'; c.fillRect(x, y + top, w, 3);
  }
  /* a leaf: the little picture that every print here shows, at (x, y), s
     big, pointing up */
  function leaf(c, x, y, s, col, stroke) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath(); c.moveTo(0, -10); c.quadraticCurveTo(8, -4, 0, 10); c.quadraticCurveTo(-8, -4, 0, -10);
    if (stroke) { nib(c, col, stroke / s); c.stroke(); } else { c.fillStyle = col; c.fill(); }
    nib(c, stroke ? col : 'rgba(255,255,255,0.55)', (stroke || 1.2) / s); sline(c, 0, -7, 0, 12);
    c.restore();
  }
  /* lines of writing on a page: short dark dashes of uneven lengths, never
     long even stripes */
  function writing(c, x, y, w, rows, gap, col, seed) {
    c.fillStyle = col || PINK;
    for (var r = 0; r < rows; r++) {
      var xx = x, end = x + w * (r === rows - 1 ? 0.55 : 1);
      for (var k = 0; xx < end - 3; k++) { var dw = 3 + jit(seed + r * 13 + k * 7) * 7; if (xx + dw > end) dw = end - xx; c.fillRect(xx, y + r * gap, dw, 1.6); xx += dw + 2.2; }
    }
  }
  /* a clay type tile seen from above, s big, with a few strokes on it for
     its character (made up, not real writing) */
  function tile(c, x, y, s, n) {
    c.fillStyle = CLAYD; c.fillRect(x - s / 2 + 1, y - s / 2 + 1, s, s);
    c.fillStyle = CLAY; c.fillRect(x - s / 2, y - s / 2, s, s);
    nib(c, '#6a4a30', Math.max(1, s * 0.09)); c.lineCap = 'round';
    /* three or four strokes, picked from a few kinds by the tile's number,
       so that no two tiles near each other look the same */
    var q = s * 0.3, a = jit(n * 3 + 1), b = jit(n * 5 + 2), m = Math.floor(jit(n * 7 + 3) * 4);
    sline(c, x - q, y - q * (0.2 + a), x + q, y - q * (0.2 + a));
    if (m === 0 || m === 2) sline(c, x - q * (b - 0.4), y - q, x - q * (b - 0.4), y + q);
    else sline(c, x - q, y + q * (0.5 - b * 0.4), x + q * 0.7, y + q * (0.5 - b * 0.4));
    if (m === 1 || m === 2) sline(c, x + q * 0.1, y + q * 0.1, x + q * (0.6 + a * 0.3), y + q);
    else sline(c, x - q * 0.8, y + q, x - q * (0.1 + a * 0.3), y + q * 0.2);
    if (m === 3) sline(c, x + q * 0.5, y - q, x + q * 0.5, y + q * 0.3);
  }
  /* a printing press, made of wood, with solid sides, a big screw down its
     middle and a bar to turn it; d is how far its plate is down (0 to 1) */
  function press(c, x, y, s, d) {
    c.save(); c.translate(x, y); c.scale(s, s);
    /* a long, low table along the bottom, and two thick solid sides
       joined by a deep head at the top */
    c.fillStyle = WOODD; c.fillRect(-34, -14, 68, 14);
    c.fillStyle = WOOD; c.fillRect(-34, -16, 68, 5);
    c.fillStyle = WOOD; c.fillRect(-30, -50, 16, 36); c.fillRect(14, -50, 16, 36); c.fillRect(-32, -58, 64, 14);
    c.fillStyle = WOODL; c.fillRect(-28, -48, 4, 32); c.fillRect(16, -48, 4, 32); c.fillRect(-30, -57, 60, 3);
    c.fillStyle = WOODD; c.fillRect(-30, -46, 16, 2); c.fillRect(14, -46, 16, 2);
    /* a sheet of paper on the table */
    c.fillStyle = PAPER; c.fillRect(-12, -19, 24, 3);
    /* the screw and the plate it pushes down */
    var py = -38 + 16 * d;
    c.fillStyle = METALD; c.fillRect(-2.5, -44, 5, py + 44);
    nib(c, METAL, 1); for (var k = -42; k < py - 2; k += 4) sline(c, -2.5, k, 2.5, k + 2);
    c.fillStyle = WOODD; c.fillRect(-13, py, 26, 6); c.fillStyle = WOODL; c.fillRect(-13, py, 26, 1.5);
    /* the handle that turns the screw */
    nib(c, WOODD, 3); c.lineCap = 'round'; sline(c, 0, -41 + 8 * d * 0, 18 - 30 * d, -41);
    c.fillStyle = WOODD; circ(c, 18 - 30 * d, -41, 2.6);
    c.restore();
  }
  /* a flat stone for lithography, lying down, seen at a slant: wider than
     it is tall */
  function stone(c, x, y, w, h) {
    c.fillStyle = STONED; c.beginPath(); c.moveTo(x - w / 2 + 10, y - h / 2); c.lineTo(x + w / 2, y - h / 2); c.lineTo(x + w / 2 - 10, y + h / 2); c.lineTo(x - w / 2, y + h / 2); c.closePath(); c.fill();
    c.fillStyle = STONE; c.beginPath(); c.moveTo(x - w / 2 + 10, y - h / 2); c.lineTo(x + w / 2, y - h / 2); c.lineTo(x + w / 2 - 10, y + h / 2 - 4); c.lineTo(x - w / 2, y + h / 2 - 4); c.closePath(); c.fill();
  }
  /* a little house and a tree, drawn on the stone in grease, or inked */
  function drawing(c, x, y, s, col, lw) {
    c.save(); c.translate(x, y); c.scale(s, s);
    nib(c, col, lw / s); c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-14, 6); c.lineTo(-14, -4); c.lineTo(-7, -11); c.lineTo(0, -4); c.lineTo(0, 6); c.closePath(); c.stroke();
    c.beginPath(); c.moveTo(10, 6); c.lineTo(10, 1); c.stroke();
    c.beginPath(); c.moveTo(4, 1); c.lineTo(16, 1); c.lineTo(10, -11); c.closePath(); c.stroke();
    c.restore();
  }
  /* an ink roller, with its handle out to one side, rolling at (x, y) */
  function roller(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    nib(c, WOODD, 2.4); c.lineCap = 'round'; sline(c, 0, 0, 10, -10); 
    c.fillStyle = '#3a3e4a'; c.fillRect(-3, -9, 6, 18);
    c.fillStyle = '#5a5e6a'; c.fillRect(-2, -9, 1.5, 18);
    c.restore();
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, j;
    room(c, 18, 54, 184, 248, 150);
    if (id === 'clothfirst') {
      /* a length of cloth with leaves printed on it in rows, and the little
         block that printed them */
      c.fillStyle = '#f0e6d0'; c.beginPath(); c.moveTo(30, 120); c.quadraticCurveTo(110, 110, 190, 122); c.lineTo(186, 238); c.quadraticCurveTo(110, 228, 34, 240); c.closePath(); c.fill();
      for (j = 0; j < 3; j++) for (i = 0; i < 4; i++) leaf(c, 52 + i * 38, 144 + j * 34, 1.1, '#3a6a9a');
      c.fillStyle = WOODD; c.fillRect(140, 244, 40, 14); c.fillStyle = WOOD; c.fillRect(140, 238, 40, 8);
      c.fillStyle = WOODD; c.fillRect(155, 228, 10, 10);
      box(c, 'before 220 AD', 110, 92, 150);
      tag(c, 'cloth came first', 110, 282);
    } else if (id === 'scroll868') {
      /* a long scroll, unrolled on the table, with a picture at its start
         and rows of writing */
      c.fillStyle = PAPERD; c.fillRect(26, 158, 168, 72);
      c.fillStyle = PAPER; c.fillRect(26, 156, 168, 70);
      c.fillStyle = WOODD; c.fillRect(22, 150, 8, 82); c.fillRect(190, 150, 8, 82);
      c.fillStyle = '#e8dcbc'; c.fillRect(36, 164, 50, 54);
      nib(c, '#6a4a30', 1.6); sline(c, 61, 210, 61, 186);
      c.fillStyle = '#6a8a4a'; ell(c, 61, 182, 14, 11); ell(c, 52, 190, 8, 6); ell(c, 70, 190, 8, 6);
      writing(c, 94, 170, 90, 6, 8, PINK, 3);
      box(c, '868', 110, 104, 80);
      tag(c, 'a scroll from 868', 110, 282);
    } else if (id === 'raisedlines') {
      /* a carved block, seen at a slant: the leaf stands up from the wood
         around it */
      c.fillStyle = WOODD; c.beginPath(); c.moveTo(40, 150); c.lineTo(170, 150); c.lineTo(190, 236); c.lineTo(30, 236); c.closePath(); c.fill();
      c.fillStyle = WOOD; c.beginPath(); c.moveTo(40, 150); c.lineTo(170, 150); c.lineTo(186, 224); c.lineTo(34, 224); c.closePath(); c.fill();
      c.fillStyle = '#b08450'; for (i = 0; i < 9; i++) c.fillRect(50 + jit(i) * 120, 160 + jit(i + 9) * 56, 6, 1.2);
      c.save(); c.translate(110, 188); c.scale(1, 0.62);
      leaf(c, 0, 4, 3.2, WOODD); leaf(c, 0, 0, 3.2, WOODL);
      c.restore();
      box(c, 'raised', 110, 104, 100);
      tag(c, 'raised lines', 110, 282);
    } else if (id === 'bisheng') {
      /* tiles of clay type set out in an iron frame on an iron plate */
      c.fillStyle = IRON; c.fillRect(34, 140, 152, 104);
      c.fillStyle = IRONL; c.fillRect(40, 146, 140, 92);
      for (j = 0; j < 4; j++) for (i = 0; i < 6; i++) tile(c, 54 + i * 22.4, 160 + j * 22, 19, i + j * 6);
      box(c, '1040s', 110, 104, 90);
      tag(c, 'Bi Sheng', 110, 282);
    } else if (id === 'stickyclay') {
      /* a lump of sticky clay, and tiles made from it */
      c.fillStyle = CLAYD; ell(c, 70, 206, 40, 22); c.fillStyle = CLAY; ell(c, 70, 200, 38, 20);
      c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, 58, 192, 14, 6);
      tile(c, 140, 176, 34, 1); tile(c, 128, 222, 24, 2); tile(c, 166, 222, 24, 3);
      box(c, 'thin as a coin', 110, 104, 150);
      tag(c, 'sticky clay', 110, 282);
    } else if (id === 'dreampool') {
      /* an open book: a little pool on one page, writing on the other */
      c.fillStyle = '#8a5a3a'; c.fillRect(28, 150, 164, 94);
      c.fillStyle = PAPER; c.fillRect(32, 146, 76, 92); c.fillRect(112, 146, 76, 92);
      c.fillStyle = PAPERD; c.fillRect(106, 146, 8, 92);
      c.fillStyle = '#7ab0d8'; ell(c, 70, 200, 26, 12);
      c.fillStyle = '#6a9a5a'; ell(c, 50, 186, 8, 5); ell(c, 92, 190, 7, 4);
      writing(c, 120, 158, 60, 8, 9, PINK, 11);
      box(c, 'Shen Kuo', 110, 104, 110);
      tag(c, 'Dream Pool Essays', 110, 282);
    } else if (id === 'goldsmith') {
      press(c, 110, 250, 2.2, 0.2);
      box(c, '1440', 64, 92, 80);
      tag(c, 'a goldsmith', 110, 282);
    } else if (id === 'metalletters') {
      /* three pieces of metal type, standing up, each with its letter
         raised on its top, back to front */
      ['G', 'R', 'A'].forEach(function (L, n) {
        var x = 60 + n * 50;
        c.fillStyle = METALD; c.fillRect(x - 16, 176, 32, 66);
        c.fillStyle = METAL; c.fillRect(x - 16, 176, 26, 66);
        c.fillStyle = '#c8ced8'; c.beginPath(); c.moveTo(x - 16, 176); c.lineTo(x + 10, 176); c.lineTo(x + 16, 166); c.lineTo(x - 10, 166); c.closePath(); c.fill();
        c.save(); c.translate(x, 171); c.scale(-1, 0.55); words(c, L, 0, 0, 26, '#4a505c'); c.restore();
      });
      c.fillStyle = '#ffffff'; c.fillRect(22, 89, 176, 30); words(c, 'lead, tin and antimony', 110, 104, 15, INK);
      tag(c, 'metal letters', 110, 282);
    } else if (id === 'letterboxes') {
      /* a wooden case of little boxes of all sizes, a few letters in them */
      c.fillStyle = WOODD; c.fillRect(28, 142, 164, 100);
      c.fillStyle = '#d8b07a'; c.fillRect(32, 146, 156, 92);
      /* its boxes, each a dark little hollow with a light wooden rim, in
         rows of different sizes, all lined up */
      var cols = [[34, 56, 78, 100, 122, 144, 166], [34, 66, 98, 130, 162], [34, 56, 78, 100, 122, 144, 166], [34, 66, 98, 130, 162]], wd = [20, 30, 20, 30];
      for (j = 0; j < 4; j++) for (i = 0; i < cols[j].length; i++) {
        var bx = cols[j][i], by = 149 + j * 22, bw = j % 2 ? 30 : 20;
        if (bx + bw > 188) continue;
        c.fillStyle = '#6a4a2e'; c.fillRect(bx, by, bw, 19);
        c.fillStyle = '#8a6440'; c.fillRect(bx, by + 12, bw, 7);
      }
      c.fillStyle = METAL; [[40, 162], [116, 184], [74, 206], [156, 162], [104, 228], [170, 228]].forEach(function (p) { c.fillRect(p[0] - 3, p[1] - 3, 5, 6); c.fillRect(p[0] + 3, p[1] - 2, 4, 5); });
      box(c, '290', 110, 104, 80);
      tag(c, '290 boxes', 110, 282);
    } else if (id === 'actor1796') {
      stone(c, 110, 196, 160, 76);
      drawing(c, 104, 192, 2.4, '#8a8478', 3);
      c.fillStyle = '#4a4050'; c.save(); c.translate(168, 166); c.rotate(0.7); c.fillRect(-4, -18, 8, 30); c.fillStyle = '#2a2430'; c.fillRect(-4, 10, 8, 5); c.restore();
      box(c, '1796', 110, 104, 80);
      tag(c, 'an actor in 1796', 110, 282);
    } else if (id === 'oilwater') {
      /* the stone, wet all over but for the greasy drawing, which stays dry */
      stone(c, 110, 196, 160, 76);
      c.fillStyle = WATER; c.beginPath(); c.moveTo(40, 162); c.lineTo(190, 162); c.lineTo(180, 226); c.lineTo(30, 226); c.closePath(); c.fill();
      drawing(c, 104, 192, 2.4, STONE, 7);
      drawing(c, 104, 192, 2.4, '#8a8478', 3);
      c.fillStyle = 'rgba(255,255,255,0.6)'; for (i = 0; i < 7; i++) ell(c, 50 + jit(i + 3) * 120, 170 + jit(i + 21) * 46, 3, 1.4);
      box(c, 'keep apart', 110, 104, 120);
      tag(c, 'oil and water', 110, 282);
    } else if (id === 'musicmaps') {
      /* a printed map of an island, and a page of music beside it */
      c.fillStyle = PAPER; c.fillRect(28, 128, 100, 112);
      c.fillStyle = '#cfe4f0'; c.fillRect(34, 134, 88, 100);
      c.fillStyle = '#b8d898'; c.beginPath(); c.moveTo(52, 160); c.quadraticCurveTo(80, 140, 104, 162); c.quadraticCurveTo(116, 196, 90, 214); c.quadraticCurveTo(60, 222, 50, 196); c.quadraticCurveTo(40, 178, 52, 160); c.fill();
      nib(c, '#6a8a5a', 1.4); c.beginPath(); c.moveTo(52, 160); c.quadraticCurveTo(80, 140, 104, 162); c.quadraticCurveTo(116, 196, 90, 214); c.quadraticCurveTo(60, 222, 50, 196); c.quadraticCurveTo(40, 178, 52, 160); c.stroke();
      c.fillStyle = PAPER; c.fillRect(136, 140, 58, 92);
      nib(c, '#8a8a9a', 0.9); for (i = 0; i < 5; i++) sline(c, 142, 160 + i * 4, 188, 160 + i * 4);
      c.fillStyle = PINK; [[148, 172], [158, 168], [168, 166], [178, 170]].forEach(function (p) { ell(c, p[0], p[1], 2.6, 2, -0.4); c.fillRect(p[0] + 1.8, p[1] - 12, 1.2, 12); });
      writing(c, 142, 196, 44, 3, 8, PINK, 5);
      box(c, 'maps', 110, 96, 80);
      tag(c, 'music and maps', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#5a4632';
  var IX = { wood: 238, clay: 284, press: 330, litho: 376 }, IY = 86;
  var WX = { wood: 222, clay: 310, press: 222, litho: 310 }, WY = { wood: 140, clay: 140, press: 206, litho: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* the woodblock: how far the roller has inked the block (0 to 1), then
     how far the sheet has come down onto it and lifted off again */
  function inking(f) { var u = clamp(+f || 0, 0, 1); return clamp((u - 0.05) / 0.35, 0, 1); }
  function lifting(f) { var u = clamp(+f || 0, 0, 1); return u < 0.45 ? 0 : u < 0.6 ? (u - 0.45) / 0.15 : u < 0.7 ? 1 : Math.max(0, 1 - (u - 0.7) / 0.2); }
  /* the clay type: how many tiles are set in the frame, 0 to 6 */
  function setting(f) { var u = clamp(+f || 0, 0, 1); return Math.min(6, Math.floor(6 * clamp((u - 0.05) / 0.75, 0, 1) + 1e-9)); }
  /* the press: how many pages it has printed, 0 to 3, and how far down its
     plate is now (0 to 1) */
  function pressed(f) { var u = clamp(+f || 0, 0, 1); return Math.min(3, Math.floor(3 * clamp((u - 0.05) / 0.81, 0, 1) + 1e-9)); }
  function plate(f) { var u = clamp(+f || 0, 0, 1), v = (u - 0.05) / 0.27; if (v < 0 || v >= 3) return 0; var p = v - Math.floor(v); return p < 0.5 ? ease(p * 2) : ease(2 - p * 2); }
  /* the stone: how far the roller of ink has gone across it (0 to 1) */
  function rolling(f) { var u = clamp(+f || 0, 0, 1); return clamp((u - 0.1) / 0.6, 0, 1); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0.99, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    room(c, x, y, WW, WH, 24);
    var cx = x + WW / 2, cy = y + WH / 2;
    if (k === 'wood') {
      var ik = lit ? inking(f) : 1, lf = lit ? lifting(f) : 0, done = lit && f >= 0.6;
      /* the block, on the left, and the sheet that has been printed, on
         the right */
      c.fillStyle = WOODD; c.fillRect(x + 8, y + 26, 34, 28); c.fillStyle = WOOD; c.fillRect(x + 8, y + 24, 34, 26);
      leaf(c, x + 25, y + 37, 0.9, WOODL);
      if (ik > 0) { c.save(); c.beginPath(); c.rect(x + 8, y + 22, 34 * ik, 30); c.clip(); leaf(c, x + 25, y + 37, 0.9, PINK); c.restore(); }
      if (ik > 0 && ik < 1) roller(c, x + 8 + 34 * ik, y + 37, 0.9);
      c.fillStyle = PAPERD; c.fillRect(x + 50, y + 25, 28, 28); c.fillStyle = PAPER; c.fillRect(x + 50, y + 24, 28, 28);
      if (!lit || done) leaf(c, x + 64, y + 38, 0.9, PINK);
      /* the sheet coming down onto the block and lifting off */
      if (lf > 0) { c.fillStyle = PAPER; c.fillRect(x + 7, y + 24 - 30 * (1 - lf), 36, 28); c.fillStyle = PAPERD; c.fillRect(x + 7, y + 50 - 30 * (1 - lf), 36, 2); }
    } else if (k === 'clay') {
      var n = lit ? setting(f) : 6;
      c.fillStyle = IRON; c.fillRect(x + 14, y + 22, 56, 36); c.fillStyle = IRONL; c.fillRect(x + 17, y + 25, 50, 30);
      for (i = 0; i < n; i++) tile(c, x + 25 + (i % 3) * 17, y + 32 + Math.floor(i / 3) * 16, 14, i + 2);
      if (lit && n < 6) { var dropK = clamp(((f - 0.05) / 0.75 * 6) - n, 0, 1); tile(c, x + 25 + (n % 3) * 17, y + 32 + Math.floor(n / 3) * 16 - 20 * (1 - dropK), 14, n + 2); }
    } else if (k === 'press') {
      var pg = lit ? pressed(f) : 3, d = lit ? plate(f) : 0;
      press(c, x + 30, y + 58, 0.92, d);
      for (i = 0; i < pg; i++) { c.fillStyle = PAPERD; c.fillRect(x + 59, y + 50 - i * 3, 20, 3); c.fillStyle = PAPER; c.fillRect(x + 59, y + 49 - i * 3, 20, 2.4); }
      if (pg > 0) writing(c, x + 61, y + 49 - (pg - 1) * 3 - 8, 16, 2, 3, PINK, pg);
    } else {
      var r = lit ? rolling(f) : 1;
      stone(c, cx, cy + 10, 70, 34);
      c.fillStyle = WATER; c.beginPath(); c.moveTo(x + 14, cy - 5); c.lineTo(x + 76, cy - 5); c.lineTo(x + 70, cy + 23); c.lineTo(x + 8, cy + 23); c.closePath(); c.fill();
      drawing(c, cx, cy + 9, 1, '#a8a294', 2.2);
      if (r > 0) { c.save(); c.beginPath(); c.rect(x, y, 6 + 72 * r, WH); c.clip(); drawing(c, cx, cy + 9, 1, PINK, 2.2); c.restore(); }
      if (r > 0 && r < 1) roller(c, x + 6 + 72 * r, cy + 9, 0.9);
    }
    c.restore();
  }
  var SAY = { wood: 'a print lifts off', clay: 'tiles are set', press: 'a page is printed', litho: 'ink finds the drawing' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-printing', BG, 0.6, function (e2) {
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

  /* the key at the side: a little woodblock, a clay tile, a press and a
     flat stone */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.lineCap = 'round';
    c.fillStyle = WALL; c.fillRect(x - 15, y - 15, 30, 30);
    if (k === 'wood') { c.fillStyle = WOOD; c.fillRect(x - 9, y - 8, 18, 16); leaf(c, x, y, 0.55, PINK); }
    else if (k === 'clay') tile(c, x, y, 16, 4);
    else if (k === 'press') press(c, x, y + 12, 0.4, 0.3);
    else { stone(c, x, y + 2, 26, 14); drawing(c, x, y + 2, 0.5, PINK, 1.3); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which way to print?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Printing = GG.dr.kit('printing', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.inking = inking; SET.lifting = lifting; SET.setting = setting; SET.pressed = pressed; SET.plate = plate; SET.rolling = rolling;
  GG.pickTable(SET, {
    key: 'printing', pre: 'yj', per: PER_DAY, order: order, qs: QS, facts: GG.PRINTING_FACTS, next: 'nextCard',
    intro: 'Printing makes many copies of a page. People have printed from carved wood, from little tiles of clay, with a press of metal letters and from a flat stone.',
    q: 'Which way of printing is it?',
    run: 'Off to find out\u2026', more: 'And a question about printing:',
    at: 'the printing board'
  });
  GG.tableBase(SET, { label: ['PRINTING', 'printing board'], prompt: ['Tap to look at the printing board', 'Tap to look at today\u2019s printing cards'], spot: [381, 1180, 300, 14, true, 2], key: 'printing', pre: 'yj', hint: 'Near here there is a printing board. Is each card about printing from a woodblock, with clay type, with a printing press or by lithography?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a carved block and its print on it.
       Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = WALL; c.fillRect(-14, -47, 28, 28);
      c.fillStyle = WOOD; c.fillRect(-12, -40, 11, 14); leaf(c, -6.5, -33, 0.45, PINK);
      c.fillStyle = PAPER; c.fillRect(1, -40, 11, 14); leaf(c, 6.5, -33, 0.45, PINK);
    }], draw: ['yj-stage', GG.dr.scene(SET, 'screen-printing', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
