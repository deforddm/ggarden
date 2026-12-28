/* Guin's Garden - v1.372: Pythagoras, Euclid, Al-Khwarizmi or Lovelace?

   A maths makers board: on the left of the card, a picture about one of
   four people whose work shaped mathematics: Pythagoras (born on Samos;
   the rule about the squares on a right-angled triangle's sides; strings
   that sound in tune), Euclid (the Elements in thirteen books; a teacher
   in Alexandria; at the centre of maths teaching for about 2,000 years),
   Al-Khwarizmi (the words algebra and algorithm; the numbers we write,
   zero and all, brought to Europe) or Ada Lovelace (her notes of 1843 on
   Charles Babbage's Analytical Engine; a machine that might write music;
   the poet Lord Byron's daughter); on the right, four little windows,
   where the card's one lights up in gold and comes to life. Each day
   three cards come up, one at a time, out of twelve, and she says which
   it is. The number boards have sequences, number bases and the tools
   for sums, but none on the people behind the ideas.
   Checked (December 2026), all from MacTutor, the University of St
   Andrews' history of mathematics:
   - "Pythagoras of Samos": born about 570 BC on Samos; founded a school
     at Croton, now Crotone in southern Italy; the theorem was known to
     the Babylonians about 1,000 years earlier, but he may have been the
     first to prove it; strings sound in tune when the ratios of their
     lengths are whole numbers.
   - "Euclid of Alexandria": taught at Alexandria; the Elements, in 13
     books (1 to 6 on flat shapes, 7 to 9 on numbers, 11 to 13 on solid
     shapes), at the centre of mathematical teaching for 2,000 years, with
     more than 1,000 editions since the first printing in 1482; little is
     known of his life.
   - "Al-Khwarizmi": born about 780; worked at the House of Wisdom in
     Baghdad; his book Hisab al-jabr w'al-muqabala gave us the word
     algebra; the word algorithm comes from his name; his arithmetic
     explained the Hindu place-value numerals, with zero, and helped bring
     them to Europe.
   - "Augusta Ada King, Countess of Lovelace": born 10 December 1815 in
     London, the daughter of the poet Lord Byron; her mother had her study
     mathematics; she met Charles Babbage in 1833; in 1843 she translated
     Menabrea's article on the Analytical Engine and added notes about
     three times as long, which many people say hold the first computer
     program; she suggested the engine might compose music.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.mathpioneers = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(42,36,64,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9015;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'pyt', name: 'Pythagoras', short: 'Pythagoras', secret: 'Right-angled triangles' },
    { id: 'euc', name: 'Euclid', short: 'Euclid', secret: 'Wrote the Elements' },
    { id: 'kha', name: 'Al-Khwarizmi', short: 'Al-Khwarizmi', secret: 'Worked in Baghdad' },
    { id: 'lov', name: 'Lovelace', short: 'Lovelace', secret: 'Wrote for a machine' }
  ];
  var CARDS = [
    { id: 'samos', k: 'pyt', name: 'Born on Samos', ask: 'Born on the Greek island of Samos about 570 BC, he started a school in what is now southern Italy.',
      says: 'Pythagoras! His school was in the town of Croton.' },
    { id: 'squares', k: 'pyt', name: 'The squares rule', ask: 'A rule about right-angled triangles is named after him: the square on the longest side is as big as the other two squares together.',
      says: 'Pythagoras! Sides of 3, 4 and 5 show it: 9 and 16 make 25.' },
    { id: 'strings', k: 'pyt', name: 'Strings in tune', ask: 'He noticed that strings sound in tune together when their lengths make a ratio of whole numbers.',
      says: 'Pythagoras! He found numbers in music too.' },
    { id: 'elements', k: 'euc', name: 'Thirteen books', ask: 'His great work, in thirteen books, is about flat shapes, numbers and solid shapes.',
      says: 'Euclid! It is called the Elements.' },
    { id: 'alexandria', k: 'euc', name: 'A teacher in Egypt', ask: 'He taught mathematics in Alexandria, in Egypt, more than 2,300 years ago, and little else is known of his life.',
      says: 'Euclid! He is best known for his book, the Elements.' },
    { id: 'textbook', k: 'euc', name: 'Two thousand years', ask: 'His book was at the centre of maths teaching for about 2,000 years, and more than 1,000 editions have been printed.',
      says: 'Euclid! It was first printed in 1482.' },
    { id: 'aljabr', k: 'kha', name: 'Al-jabr', ask: 'The word algebra comes from al-jabr, in the title of his book.',
      says: 'Al-Khwarizmi! It is often called the first book on algebra.' },
    { id: 'algorithm', k: 'kha', name: 'A word from his name', ask: 'The word algorithm, a set of steps for working something out, comes from his name.',
      says: 'Al-Khwarizmi! It comes from the Latin title of his book on numbers.' },
    { id: 'numerals', k: 'kha', name: 'Numbers for Europe', ask: 'His book on arithmetic explained the numbers we write today, zero and all, and helped bring them to Europe.',
      says: 'Al-Khwarizmi! He worked at the House of Wisdom in Baghdad.' },
    { id: 'notes', k: 'lov', name: 'Notes on an engine', ask: 'In 1843 she wrote notes on Charles Babbage\u2019s Analytical Engine, three times longer than the article they went with.',
      says: 'Lovelace! Many people say her notes hold the first steps ever written for a computer.' },
    { id: 'music', k: 'lov', name: 'Machine-made music', ask: 'She thought a computing machine might one day write music.',
      says: 'Lovelace! She saw that it could do more than sums.' },
    { id: 'poet', k: 'lov', name: 'A poet\u2019s daughter', ask: 'Born in London in 1815, she was the daughter of the poet Lord Byron, and her mother had her study mathematics.',
      says: 'Lovelace! She met Charles Babbage in 1833.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'tri', q: 'Which triangles does the rule named after Pythagoras work for?',
      opts: ['Right-angled ones', 'Only tiny ones', 'Ones with curved sides'], right: 0,
      why: 'It works for right-angled triangles.' },
    { id: 'books', q: 'How many books are there in Euclid\u2019s Elements?',
      opts: ['Thirteen', 'Three', 'One hundred'], right: 0,
      why: 'The Elements has thirteen books.' },
    { id: 'algebra', q: 'Which word comes from the title of Al-Khwarizmi\u2019s book?',
      opts: ['Algebra', 'Alphabet', 'Album'], right: 0,
      why: 'The word algebra comes from al-jabr, in the title of his book.' },
    { id: 'algo', q: 'Which word comes from Al-Khwarizmi\u2019s name?',
      opts: ['Algorithm', 'Alligator', 'Aluminium'], right: 0,
      why: 'The word algorithm comes from his name.' },
    { id: 'father', q: 'Who was Ada Lovelace\u2019s father?',
      opts: ['The poet Lord Byron', 'Charles Babbage', 'Isaac Newton'], right: 0,
      why: 'Her father was the poet Lord Byron.' },
    { id: 'engine', q: 'Which machine did Ada Lovelace write her famous notes about?',
      opts: ['The Analytical Engine', 'A steam train', 'A telephone'], right: 0,
      why: 'She wrote them about Charles Babbage\u2019s Analytical Engine.' },
    { id: 'island', q: 'On which Greek island was Pythagoras born?',
      opts: ['Samos', 'Crete', 'Rhodes'], right: 0,
      why: 'He was born on Samos.' },
    { id: 'city', q: 'In which city did Euclid teach?',
      opts: ['Alexandria', 'Rome', 'London'], right: 0,
      why: 'Euclid taught in Alexandria, in Egypt.' }
  ];
  GG.MATHPIONEERS_FACTS = [
    'Pythagoras was born on the Greek island of Samos about 570 BC, and started a school at Croton, in what is now southern Italy.',
    'In a right-angled triangle, the square on the longest side is as big as the squares on the other two sides together. The rule is named after Pythagoras.',
    'The Babylonians knew the rule about a thousand years before Pythagoras, but he may have been the first to prove it.',
    'Pythagoras noticed that strings sound in tune together when their lengths make a ratio of whole numbers.',
    'Euclid taught in Alexandria, in Egypt, more than 2,300 years ago.',
    'Euclid\u2019s Elements has thirteen books, about flat shapes, numbers and solid shapes.',
    'The Elements was at the centre of maths teaching for about 2,000 years, and more than 1,000 editions have been printed since 1482.',
    'Al-Khwarizmi worked at the House of Wisdom in Baghdad more than 1,100 years ago.',
    'The word algebra comes from the title of Al-Khwarizmi\u2019s book, and the word algorithm comes from his name.',
    'Al-Khwarizmi\u2019s book on arithmetic explained the numbers we write today, with zero, and helped bring them to Europe.',
    'Ada Lovelace was born in London in 1815. Her father was the poet Lord Byron.',
    'In 1843 Ada Lovelace wrote notes on Charles Babbage\u2019s Analytical Engine, and many people say they hold the first steps ever written for a computer to follow.',
    'Ada Lovelace thought a computing machine might one day write music.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2a2440';
  var PAPER = '#f6f0dc', BRASS = '#c8a040', SEA = '#3a7ab0';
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
  function poly(c, col, pts) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  /* a grid of n by n little squares, its corner at x,y, each u wide, along
     the directions (dx,dy) and (ex,ey) */
  function grid(c, x, y, n, u, dx, dy, ex, ey, fill, line) {
    poly(c, fill, [x, y, x + dx * n * u, y + dy * n * u, x + (dx + ex) * n * u, y + (dy + ey) * n * u, x + ex * n * u, y + ey * n * u]);
    nib(c, line, 1);
    for (var i = 0; i <= n; i++) {
      sline(c, x + dx * i * u, y + dy * i * u, x + dx * i * u + ex * n * u, y + dy * i * u + ey * n * u);
      sline(c, x + ex * i * u, y + ey * i * u, x + ex * i * u + dx * n * u, y + ey * i * u + dy * n * u);
    }
  }
  /* the 3, 4, 5 triangle with its three squares, the right angle at x,y */
  function triangleSquares(c, x, y, u, glow) {
    var g = glow || [0, 0, 0];
    grid(c, x, y, 3, u, 0, -1, -1, 0, g[0] ? '#ffe680' : '#d8c8f0', '#8a7ab0');
    grid(c, x, y, 4, u, 1, 0, 0, 1, g[1] ? '#ffe680' : '#c8e0f0', '#6a8ab0');
    var ax = x, ay = y - 3 * u, bx = x + 4 * u, by = y;
    grid(c, ax, ay, 5, u, 0.8, 0.6, 0.6, -0.8, g[2] ? '#ffe680' : '#d0ecd0', '#6aa07a');
    poly(c, '#f6f0dc', [x, y, ax, ay, bx, by]);
    nib(c, INK, 1.6); c.beginPath(); c.moveTo(x, y); c.lineTo(ax, ay); c.lineTo(bx, by); c.closePath(); c.stroke();
    nib(c, INK, 1); c.strokeRect(x, y - u * 0.7, u * 0.7, u * 0.7);
  }
  function gear(c, x, y, r, a, col) {
    c.fillStyle = col; c.beginPath();
    for (var i = 0; i < 16; i++) { var aa = a + i * TAU / 16, rad = i % 2 ? r : r * 1.25; c.lineTo(x + Math.cos(aa) * rad, y + Math.sin(aa) * rad); }
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.25)'; circ(c, x, y, r * 0.35);
  }
  function book(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x + 1, y + 4, w - 2, 2); c.fillRect(x + 1, y + h - 6, w - 2, 2); }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, '#f2eef8', '#e2dcee');
    if (id === 'samos') {
      backdrop(c, 18, 54, 184, 110, '#cfe6f4', '#e8f2f8');
      c.fillStyle = SEA; c.fillRect(18, 164, 184, 140);
      c.fillStyle = '#c8b078'; ell(c, 110, 188, 72, 26);
      c.fillStyle = '#8ab060'; ell(c, 104, 180, 52, 18);
      c.fillStyle = '#f2ece0'; c.fillRect(124, 150, 34, 4); for (i = 0; i < 4; i++) c.fillRect(126 + i * 9, 154, 4, 18); c.fillRect(122, 172, 38, 4);
      poly(c, '#f2ece0', [120, 150, 141, 138, 162, 150]);
      c.fillStyle = '#ffd84a'; circ(c, 52, 90, 16);
      tag(c, 'a Greek island', 110, 282);
    } else if (id === 'squares') {
      triangleSquares(c, 78, 166, 12);
      word(c, '9', 60, 148, INK, 18); word(c, '16', 102, 190, INK, 18); word(c, '25', 130, 112, INK, 18);
      tag(c, 'squares on its sides', 110, 282);
    } else if (id === 'strings') {
      /* two strings stretched along a wooden board, one half as long as
         the other */
      c.fillStyle = '#d8a868'; rr(c, 28, 108, 164, 110, 8);
      c.fillStyle = '#b8884c'; c.fillRect(28, 206, 164, 12);
      nib(c, '#8a6a30', 3); sline(c, 44, 140, 176, 140); sline(c, 44, 186, 110, 186);
      c.fillStyle = '#5a3a20'; circ(c, 44, 140, 5); circ(c, 176, 140, 5); circ(c, 44, 186, 5); circ(c, 110, 186, 5);
      word(c, '2', 110, 124, INK, 22); word(c, '1', 77, 170, INK, 22);
      tag(c, 'in tune', 110, 282);
    } else if (id === 'elements') {
      var cols = ['#8a3a3a', '#3a5a8a', '#3a7a4a', '#7a5a2a'];
      for (i = 0; i < 13; i++) book(c, 30 + i * 12.4, 140, 11, 90, cols[i % 4]);
      c.fillStyle = '#8a5f36'; c.fillRect(26, 230, 168, 8);
      tag(c, 'thirteen books', 110, 282);
    } else if (id === 'alexandria') {
      /* a board of sand with a circle and a triangle drawn in it */
      c.fillStyle = '#e8d6a8'; rr(c, 34, 100, 152, 130, 8);
      nib(c, '#8a6a3a', 2.4); c.beginPath(); c.arc(84, 165, 32, 0, TAU); c.stroke();
      c.beginPath(); c.moveTo(126, 196); c.lineTo(170, 196); c.lineTo(148, 132); c.closePath(); c.stroke();
      nib(c, '#5a3a20', 3); sline(c, 176, 206, 196, 240);
      tag(c, 'a teacher in Egypt', 110, 282);
    } else if (id === 'textbook') {
      /* an old book open at a page of shapes */
      c.fillStyle = '#7a4a2a'; rr(c, 26, 120, 168, 110, 6);
      c.fillStyle = PAPER; c.fillRect(32, 124, 76, 100); c.fillRect(112, 124, 76, 100);
      nib(c, INK, 1.4); c.beginPath(); c.arc(70, 160, 18, 0, TAU); c.stroke(); sline(c, 52, 160, 88, 160);
      c.beginPath(); c.moveTo(126, 196); c.lineTo(174, 196); c.lineTo(150, 146); c.closePath(); c.stroke();
      nib(c, '#a89a80', 1); for (i = 0; i < 3; i++) { sline(c, 40, 192 + i * 8, 100, 192 + i * 8); sline(c, 120, 204 + i * 6, 180, 204 + i * 6); }
      tag(c, 'over 1,000 editions', 110, 282);
    } else if (id === 'aljabr') {
      word(c, 'al-jabr', 110, 130, '#6a3a8a', 32);
      c.fillStyle = PAPER; rr(c, 60, 170, 100, 70, 4);
      nib(c, '#a89a80', 1.4); for (i = 0; i < 5; i++) sline(c, 70, 184 + i * 11, 150, 184 + i * 11);
      tag(c, 'a book title', 110, 282);
    } else if (id === 'algorithm') {
      /* steps, one after another */
      for (i = 0; i < 3; i++) {
        c.fillStyle = ['#d8c8f0', '#c8e0f0', '#d0ecd0'][i]; rr(c, 60, 86 + i * 62, 100, 40, 6);
        word(c, String(i + 1), 110, 106 + i * 62, INK, 20);
        if (i < 2) { nib(c, INK, 2.4); sline(c, 110, 128 + i * 62, 110, 146 + i * 62); poly(c, INK, [104, 140 + i * 62, 116, 140 + i * 62, 110, 148 + i * 62]); }
      }
      tag(c, 'a set of steps', 110, 282);
    } else if (id === 'numerals') {
      c.fillStyle = PAPER; rr(c, 32, 100, 156, 130, 6);
      for (i = 0; i < 10; i++) word(c, String((i + 1) % 10), 52 + (i % 5) * 29, 140 + Math.floor(i / 5) * 50, INK, 26);
      tag(c, 'zero and all', 110, 282);
    } else if (id === 'notes') {
      /* a page of notes beside the brass wheels of an engine */
      c.fillStyle = PAPER; rr(c, 30, 96, 80, 110, 4);
      nib(c, '#7a6a90', 1.4); for (i = 0; i < 7; i++) sline(c, 38, 110 + i * 12, 100 - (i % 3) * 8, 110 + i * 12);
      gear(c, 146, 130, 22, 0.2, BRASS); gear(c, 152, 182, 16, 0.5, '#b08a30'); gear(c, 122, 210, 12, 0.1, BRASS);
      tag(c, 'notes from 1843', 110, 282);
    } else if (id === 'music') {
      gear(c, 70, 190, 26, 0.3, BRASS); gear(c, 112, 210, 16, 0.6, '#b08a30');
      c.fillStyle = INK;
      for (i = 0; i < 3; i++) { var nx = 120 + i * 24, ny = 140 - i * 22; ell(c, nx, ny, 7, 5, -0.4); c.fillRect(nx + 5, ny - 30, 2.6, 30); }
      tag(c, 'music from a machine', 110, 282);
    } else if (id === 'poet') {
      /* a quill pen on a book of poems, and a sum beside it */
      c.fillStyle = '#5a3a6a'; rr(c, 34, 150, 90, 70, 4); c.fillStyle = '#c8a040'; c.fillRect(44, 160, 70, 3);
      c.fillStyle = '#f4f0e8'; c.beginPath(); c.moveTo(70, 210); c.quadraticCurveTo(110, 110, 150, 84); c.quadraticCurveTo(128, 140, 76, 212); c.closePath(); c.fill();
      nib(c, '#a89a80', 1.2); sline(c, 72, 210, 146, 90);
      c.fillStyle = PAPER; rr(c, 130, 170, 60, 50, 4);
      word(c, '2+3=5', 160, 195, INK, 15);
      tag(c, 'a poet\u2019s daughter', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2a2440';
  var IX = { pyt: 238, euc: 284, kha: 330, lov: 376 }, IY = 86;
  var WX = { pyt: 222, euc: 310, kha: 222, lov: 310 }, WY = { pyt: 140, euc: 140, kha: 206, lov: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function phase(t) { return (((t % 3) + 3) % 3) / 3; }
  /* Euclid's compass: how far round it has drawn its circle, 0 to 1 */
  function drawn(t) { return clamp(phase(t) / 0.8, 0, 1); }
  /* Al-Khwarizmi's numbers: how many of the ten have been written */
  function written(t) { return Math.min(10, Math.floor(phase(t) * 12)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    backdrop(c, x, y, WW, WH, '#f2eef8', '#e2dcee');
    var p = lit ? phase(t) : 0, i;
    if (k === 'pyt') {
      /* the two small squares glow, and then the big one, which is as big
         as both together */
      var gl = lit ? [p < 0.33 ? 1 : 0, p >= 0.33 && p < 0.66 ? 1 : 0, p >= 0.66 ? 1 : 0] : [0, 0, 0];
      triangleSquares(c, x + 30, y + 37, 5.6, gl);
    } else if (k === 'euc') {
      /* a compass draws a circle */
      var f = lit ? drawn(t) : 1, cx = x + 42, cy = y + 34, r = 18, a = -Math.PI / 2 + f * TAU;
      nib(c, '#6a3a8a', 1.8); c.beginPath(); c.arc(cx, cy, r, -Math.PI / 2, a); c.stroke();
      var px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r, hx = (cx + px) / 2, hy = Math.min(cy, py) - 18;
      nib(c, '#5a5a66', 2); sline(c, hx, hy, cx, cy); sline(c, hx, hy, px, py);
      c.fillStyle = '#5a5a66'; circ(c, hx, hy, 2.4);
    } else if (k === 'kha') {
      /* the digits we write today, written one by one */
      var n = lit ? written(t) : 10;
      for (i = 0; i < n; i++) word(c, String((i + 1) % 10), x + 14 + (i % 5) * 14, y + 20 + Math.floor(i / 5) * 24, INK, 15);
    } else {
      /* a card with holes runs through the engine, and its wheels turn */
      var off = lit ? p * 24 : 0;
      c.fillStyle = '#e8d8b0'; c.fillRect(x, y + 40, WW, 14);
      c.fillStyle = INK; for (i = -1; i < 5; i++) { var hx2 = x + 6 + i * 24 - off + 24; circ(c, hx2, y + 44, 1.8); circ(c, hx2 + 10, y + 50, 1.8); }
      gear(c, x + 30, y + 20, 10, p * TAU, BRASS); gear(c, x + 54, y + 22, 7, -p * TAU * 1.4, '#b08a30');
    }
    c.restore();
  }
  var SAY = { pyt: 'squares on the sides', euc: 'drawing a circle', kha: 'the digits we write', lov: 'cards with holes' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-mathpioneers', BG, 0.6, function (e2) {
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

  /* the key at the side: a little picture of each one's work */
  function sign(c, k, x, y) {
    c.fillStyle = '#f2eef8'; circ(c, x, y, 15);
    c.lineCap = 'round';
    nib(c, INK, 2);
    if (k === 'pyt') { c.beginPath(); c.moveTo(x - 8, y + 7); c.lineTo(x - 8, y - 7); c.lineTo(x + 9, y + 7); c.closePath(); c.stroke(); }
    else if (k === 'euc') { sline(c, x, y - 9, x - 7, y + 8); sline(c, x, y - 9, x + 7, y + 8); c.fillStyle = INK; circ(c, x, y - 9, 2); }
    else if (k === 'kha') { sline(c, x - 6, y - 6, x + 6, y + 6); sline(c, x + 6, y - 6, x - 6, y + 6); }
    else gear(c, x, y, 7, 0, INK);
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Whose work is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.MathPioneers = GG.dr.kit('mathpioneers', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.phase = phase; SET.drawn = drawn; SET.written = written;
  GG.pickTable(SET, {
    key: 'mathpioneers', pre: 'ua', per: PER_DAY, order: order, qs: QS, facts: GG.MATHPIONEERS_FACTS, next: 'nextCard',
    intro: 'Here are four people whose ideas shaped mathematics.',
    q: 'Whose work is it?',
    run: 'Off to find out\u2026', more: 'And a question about the maths makers:',
    at: 'the maths makers board'
  });
  GG.tableBase(SET, { label: ['MATHS MAKERS', 'maths makers board'], prompt: ['Tap to meet four people behind mathematics', 'Tap to look at today\u2019s maths makers cards'], spot: [299, 300, -1180, 14, true, 2], key: 'mathpioneers', pre: 'ua', hint: 'Near here there is a maths makers board. Is each card about Pythagoras, Euclid, Al-Khwarizmi or Ada Lovelace?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold triangle on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2a2440'; c.fillRect(-18, -50, 36, 34);
      c.strokeStyle = '#ffd84a'; c.lineWidth = 2.6; c.lineJoin = 'round';
      c.beginPath(); c.moveTo(-10, -22); c.lineTo(-10, -44); c.lineTo(12, -22); c.closePath(); c.stroke();
    }], draw: ['ua-stage', GG.dr.scene(SET, 'screen-mathpioneers', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
