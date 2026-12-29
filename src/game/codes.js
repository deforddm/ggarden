/* Guin's Garden - v1.388: Barcode, QR code, braille or semaphore?

   A codes board, four ways of turning words and numbers into patterns
   that can be read: on the left of the card, a picture of something one
   of them does: barcode (its idea came to Norman Woodland at the beach,
   drawing dots and dashes like Morse code in the sand; a shop's barcode
   carries 12 digits, printed underneath too; its last digit is a check
   digit), QR code (invented in Japan in 1994 to keep track of car parts;
   three big squares in its corners help a reader find it; QR is short
   for quick response), braille (up to six raised dots in a cell, in two
   columns of three; Louis Braille made it in 1824, aged 15; the fastest
   readers read with both hands) or flag semaphore (a flag in each hand,
   each arm pointing one of eight ways; red and yellow flags at sea, white
   and blue on land; it let ships send messages to each other and to the
   shore); on the right, four little windows, where the card's one lights
   up in gold and comes to life. Each day three cards come up, one at a
   time, out of twelve, and she says which it is. The number boards have
   fractions, charts, chances and number bases, but none on codes.
   Checked (December 2026):
   - Wikipedia, Barcode: a barcode shows data in a visual, machine-readable
     form; the first ones varied the width and spacing of parallel lines;
     later two-dimensional kinds, like QR codes, use squares and dots;
     barcode readers, or cameras with software, read them.
   - Wikipedia, Norman Joseph Woodland: at the beach he drew dots and
     dashes in the sand, like the shapes of Morse code; he and Bernard
     Silver applied for a patent on 20 October 1949, granted on 7 October
     1952; he developed the format that became the Universal Product Code.
   - Wikipedia, International Article Number: EAN-13 extends the earlier
     12-digit Universal Product Code (UPC-A); its check digit is there to
     verify that a barcode was scanned correctly; the number is usually
     printed in plain text below the bars.
   - Wikipedia, QR code: short for quick-response code; invented in 1994
     by Masahiro Hara of Denso Wave for labelling car parts; three finder
     patterns, squares within squares, at three corners; even at the
     lowest level of error correction, 7 per cent of the data can be put
     back; the largest is 177 by 177 squares and holds up to 7,089 digits.
   - Wikipedia, Braille: a writing system read by touch, used by people
     who are blind or cannot see well; a full cell has six raised dots in
     two columns of three, making 64 combinations, counting the cell with
     no dots, a space; Louis Braille made it in 1824, at 15; the fastest
     readers read with both hands; written with a slate and stylus or on a
     Perkins Brailler.
   - Wikipedia, Flag semaphore: messages over a distance by hand-held
     flags; one in each hand, each arm pointing in one of eight
     directions; red and yellow flags at sea, white and blue on land; it
     began in 1866 as a hand-held form of the optical telegraph; it let
     ships signal to each other and to the shore; Scouts still learn it.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.codes = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(40,56,70,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9495;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'bar', name: 'Barcode', short: 'Barcode', secret: 'Lines, thick and thin' },
    { id: 'qr', name: 'QR code', short: 'QR code', secret: 'Squares in a grid' },
    { id: 'brl', name: 'Braille', short: 'Braille', secret: 'Raised dots to touch' },
    { id: 'sem', name: 'Semaphore', short: 'Semaphore', secret: 'Flags held out' }
  ];
  var CARDS = [
    { id: 'sand', k: 'bar', name: 'Drawn in the sand', ask: 'Its inventor had the idea at the beach, while drawing dots and dashes like Morse code in the sand.',
      says: 'Barcode! Norman Woodland and Bernard Silver asked for a patent for it in 1949.' },
    { id: 'twelve', k: 'bar', name: 'Twelve digits', ask: 'The kind first used in shops carries 12 digits, and they are usually printed in plain numbers underneath too.',
      says: 'Barcode! That kind is called a Universal Product Code.' },
    { id: 'checking', k: 'bar', name: 'A checking digit', ask: 'Its last digit is a check digit. It is there to show whether the rest was read correctly.',
      says: 'Barcode! If the check digit does not fit the others, the reader knows something went wrong.' },
    { id: 'carparts', k: 'qr', name: 'Car parts', ask: 'It was invented in Japan in 1994, to keep track of car parts.',
      says: 'QR code! Masahiro Hara invented it at a company called Denso Wave.' },
    { id: 'corners', k: 'qr', name: 'Three corner squares', ask: 'Three big squares, each made of squares inside squares, sit in three of its corners, so a reader can find it.',
      says: 'QR code! Those three squares are called finder patterns.' },
    { id: 'quick', k: 'qr', name: 'Quick response', ask: 'Its name is short for quick response, and a phone camera can read it in a moment.',
      says: 'QR code! The squares can hold words, numbers or a web address.' },
    { id: 'sixdots', k: 'brl', name: 'Six dots', ask: 'Each letter fits in a cell of up to six raised dots, in two columns of three.',
      says: 'Braille! Those six dots can make 64 patterns, counting the cell with no dots, which is a space.' },
    { id: 'fifteen', k: 'brl', name: 'Fifteen years old', ask: 'Its inventor made it in France in 1824, when he was 15 years old.',
      says: 'Braille! It is named after Louis Braille, who made it.' },
    { id: 'twohands', k: 'brl', name: 'Two hands reading', ask: 'People who are blind read it by touch, and the fastest readers use both hands.',
      says: 'Braille! It is a writing system that is read with the fingers.' },
    { id: 'eachhand', k: 'sem', name: 'One in each hand', ask: 'The signaller holds a flag in each hand and points each arm in one of eight directions.',
      says: 'Semaphore! Each pair of arm positions stands for a letter.' },
    { id: 'seaflags', k: 'sem', name: 'Colours at sea', ask: 'At sea its flags are red and yellow, and on land they are white and blue.',
      says: 'Semaphore! Different colours are used at sea and on land.' },
    { id: 'shipship', k: 'sem', name: 'Ship to ship', ask: 'It gave sailors an easy way to send messages from one ship to another, or to the shore.',
      says: 'Semaphore! Scouts still learn it today.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'sandq', q: 'What did Norman Woodland draw in the sand that gave him the idea for the barcode?',
      opts: ['Dots and dashes', 'Squares', 'Circles'], right: 0,
      why: 'He drew dots and dashes in the sand, like the shapes of Morse code.' },
    { id: 'checkq', q: 'What is the last digit of a shop barcode for?',
      opts: ['Checking it was read right', 'The price', 'The year'], right: 0,
      why: 'It is a check digit, which shows whether the barcode was read correctly.' },
    { id: 'qrq', q: 'What does QR stand for?',
      opts: ['Quick response', 'Quiet reader', 'Quarter row'], right: 0,
      why: 'QR is short for quick response.' },
    { id: 'partsq', q: 'What was the QR code first made to keep track of?',
      opts: ['Car parts', 'Library books', 'Train tickets'], right: 0,
      why: 'It was invented in Japan in 1994 to keep track of car parts.' },
    { id: 'cellq', q: 'How many raised dots can a braille cell have?',
      opts: ['Six', 'Four', 'Nine'], right: 0,
      why: 'A full braille cell has six dots, in two columns of three.' },
    { id: 'ageq', q: 'How old was Louis Braille when he made his code?',
      opts: ['15', '25', '40'], right: 0,
      why: 'He made it in 1824, when he was 15 years old.' },
    { id: 'armsq', q: 'In flag semaphore, how many directions can each arm point in?',
      opts: ['Eight', 'Two', 'Twenty'], right: 0,
      why: 'Each arm points in one of eight directions.' },
    { id: 'seaq', q: 'What colours are semaphore flags at sea?',
      opts: ['Red and yellow', 'Black and white', 'Green and purple'], right: 0,
      why: 'At sea the flags are red and yellow, and on land they are white and blue.' }
  ];
  GG.CODES_FACTS = [
    'A barcode shows numbers or words as a pattern that a machine can read.',
    'The first barcodes used straight lines of different widths, with different gaps between them.',
    'Norman Woodland had the idea for the barcode at the beach, drawing dots and dashes like Morse code in the sand. He and Bernard Silver asked for a patent in 1949, and got it in 1952.',
    'The Universal Product Code, the barcode first used in shops, has 12 digits. They are usually printed in plain numbers under the lines too.',
    'The last digit of a shop barcode is a check digit. It shows whether the barcode was read correctly.',
    'QR code is short for quick-response code. Masahiro Hara invented it in Japan in 1994, at a company called Denso Wave, to keep track of car parts.',
    'A QR code has three finder patterns, squares inside squares, in three of its corners, which help a reader find it.',
    'A QR code carries spare information, so it can often still be read when a little of it is smudged or torn.',
    'The biggest kind of QR code is 177 squares across and 177 down, and it can hold up to 7,089 digits.',
    'Braille is a writing system read by touch, used by people who are blind or cannot see well.',
    'A braille cell has up to six raised dots, in two columns of three. They can make 64 patterns, counting the cell with no dots, which is a space.',
    'Louis Braille made the braille code in France in 1824, when he was 15 years old.',
    'Braille can be written with a slate and a stylus, or on a braille typewriter.',
    'Flag semaphore sends messages over a distance with a flag held in each hand. Each arm points in one of eight directions.',
    'Semaphore flags are red and yellow at sea, and white and blue on land.',
    'Flag semaphore began in 1866, as a hand-held way of sending the signals of the older optical telegraphs.',
    'Flag semaphore let ships send messages to each other and to the shore, and Scouts still learn it today.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#283846', BLACK = '#1e2228';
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
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  /* a made-up but steady pattern of 0s and 1s, the same each time */
  function bits(n, seed) { var a = [], s = seed || 7; for (var i = 0; i < n; i++) { s = (s * 1103515245 + 12345) % 2147483648; a.push((s >> 16) & 1); } return a; }
  /* the widths of a barcode's lines and gaps, 1 to 3 units each */
  var BARS = (function () { var a = [], s = 11; for (var i = 0; i < 30; i++) { s = (s * 69069 + 1) % 4294967296; a.push(1 + (s >>> 24) % 3); } return a; })();
  /* a barcode on a white label, w wide, with its lines h tall, and the
     digits under it if given; shown says how much of it to draw, 0 to 1 */
  function barcode(c, x, y, w, h, digits, shown) {
    var sh = shown === undefined ? 1 : shown, tot = 0, i;
    for (i = 0; i < BARS.length; i++) tot += BARS[i];
    var u = (w - 12) / tot, bx = x + 6;
    c.fillStyle = '#ffffff'; rr(c, x, y, w, h + (digits ? 26 : 10), 4);
    c.fillStyle = BLACK;
    for (i = 0; i < BARS.length; i++) { var bw = BARS[i] * u; if (i % 2 === 0) c.fillRect(bx, y + 5, bw, h); bx += bw; }
    if (digits) {
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      var n = digits.length, step = (w - 16) / n;
      for (i = 0; i < n; i++) { if ((i + 0.5) / n > sh) break; c.fillStyle = BLACK; c.fillText(digits[i], x + 8 + step * (i + 0.5), y + h + 15); }
    }
    return { x: x + 8 + (w - 16) / (digits ? digits.length : 1) * ((digits ? digits.length : 1) - 0.5), y: y + h + 15 };
  }
  /* a QR code, size across, made of n by n little squares, with its three
     finder squares; lit says which corners glow gold, 0 to 3 */
  function qrcode(c, x, y, size, n, lit) {
    var m = size / n, B = bits(n * n, 5), i, j;
    c.fillStyle = '#ffffff'; c.fillRect(x - m, y - m, size + 2 * m, size + 2 * m);
    c.fillStyle = BLACK;
    for (j = 0; j < n; j++) for (i = 0; i < n; i++) {
      var inF = (i < 8 && j < 8) || (i >= n - 8 && j < 8) || (i < 8 && j >= n - 8);
      if (!inF && B[j * n + i]) c.fillRect(x + i * m, y + j * m, m + 0.3, m + 0.3);
    }
    var F = [[0, 0], [n - 7, 0], [0, n - 7]];
    for (var k = 0; k < 3; k++) {
      var fx = x + F[k][0] * m, fy = y + F[k][1] * m, glow = lit > k;
      c.fillStyle = glow ? '#c89a10' : BLACK; c.fillRect(fx, fy, 7 * m, 7 * m);
      c.fillStyle = '#ffffff'; c.fillRect(fx + m, fy + m, 5 * m, 5 * m);
      c.fillStyle = glow ? '#c89a10' : BLACK; c.fillRect(fx + 2 * m, fy + 2 * m, 3 * m, 3 * m);
      if (glow) { nib(c, GOLD, 3); c.strokeRect(fx - 2, fy - 2, 7 * m + 4, 7 * m + 4); }
    }
  }
  /* one braille cell at (x, y), its top-left dot there; on lists which of
     the six are raised (dots 1 to 3 down the left, 4 to 6 down the right) */
  function cell(c, x, y, g, r, on, paper, lit) {
    for (var d = 0; d < 6; d++) {
      var cx = x + (d < 3 ? 0 : g), cy = y + (d % 3) * g;
      if (on[d]) {
        c.fillStyle = lit ? '#d8a020' : '#a89870'; circ(c, cx + r * 0.3, cy + r * 0.35, r);
        c.fillStyle = lit ? '#ffe27a' : paper; circ(c, cx, cy, r);
        c.fillStyle = 'rgba(255,255,255,0.8)'; circ(c, cx - r * 0.35, cy - r * 0.35, r * 0.35);
      }
    }
  }
  /* letters as braille dots: a, b, c, d, e, f, g, h, i, j */
  var LET = [[1, 0, 0, 0, 0, 0], [1, 1, 0, 0, 0, 0], [1, 0, 0, 1, 0, 0], [1, 0, 0, 1, 1, 0], [1, 0, 0, 0, 1, 0], [1, 1, 0, 1, 0, 0], [1, 1, 0, 1, 1, 0], [1, 1, 0, 0, 1, 0], [0, 1, 0, 1, 0, 0], [0, 1, 0, 1, 1, 0]];
  /* a page with rows of braille */
  function page(c, x, y, w, h, rows) {
    c.fillStyle = '#f8f2e2'; rr(c, x, y, w, h, 4);
    var g = 6, r = 2.2, cw = 20;
    for (var j = 0; j < rows; j++) for (var i = 0; i * cw + 16 < w; i++) {
      if ((i * 3 + j * 5) % 7 === 3) continue;
      cell(c, x + 8 + i * cw, y + 12 + j * 26, g, r, LET[(i * 7 + j * 3) % 10], '#f8f2e2', false);
    }
  }
  /* a flag on a stick, held at (x, y) and pointing at angle a; sea is red
     and yellow, land white and blue */
  function flag(c, x, y, a, len, sea) {
    var ex = x + Math.cos(a) * len, ey = y + Math.sin(a) * len;
    nib(c, '#6a4a2e', 2.6); sline(c, x, y, ex, ey);
    c.save(); c.translate(ex, ey); c.rotate(a);
    var fw = len * 0.62;
    if (sea) {
      poly(c, [0, 0, -fw, 0, -fw, fw * (a > -Math.PI / 2 && a < Math.PI / 2 ? 1 : -1) * 0.9], '#f2c230');
      c.fillStyle = '#e04a3a'; c.beginPath(); var sg = (a > -Math.PI / 2 && a < Math.PI / 2 ? 1 : -1) * 0.9;
      c.moveTo(0, 0); c.lineTo(0, fw * sg); c.lineTo(-fw, fw * sg); c.closePath(); c.fill();
    } else {
      var sg2 = (a > -Math.PI / 2 && a < Math.PI / 2 ? 1 : -1);
      c.fillStyle = '#ffffff'; c.fillRect(-fw, sg2 > 0 ? 0 : -fw * 0.9, fw, fw * 0.9);
      c.fillStyle = '#3a6ac8'; c.fillRect(-fw * 0.72, sg2 > 0 ? fw * 0.22 : -fw * 0.68, fw * 0.44, fw * 0.44);
      nib(c, '#9aa4b4', 1); c.strokeRect(-fw, sg2 > 0 ? 0 : -fw * 0.9, fw, fw * 0.9);
    }
    c.restore();
  }
  /* a signaller, standing at (x, y) (the feet), s tall, holding a flag in
     each hand, the arms at angles aL and aR (0 points right, PI/2 down) */
  function signaller(c, x, y, s, aL, aR, sea) {
    var sh = y - s * 0.72, hd = y - s * 0.88, arm = s * 0.36;
    nib(c, '#3a4a6a', s * 0.07); sline(c, x - s * 0.06, y, x - s * 0.04, y - s * 0.4); sline(c, x + s * 0.06, y, x + s * 0.04, y - s * 0.4);
    c.fillStyle = '#4a7ac0'; rr(c, x - s * 0.1, sh - s * 0.02, s * 0.2, s * 0.36, s * 0.05);
    var lx = x - s * 0.09 + Math.cos(aL) * arm, ly = sh + Math.sin(aL) * arm, rx = x + s * 0.09 + Math.cos(aR) * arm, ry = sh + Math.sin(aR) * arm;
    nib(c, '#4a7ac0', s * 0.06); sline(c, x - s * 0.09, sh, lx, ly); sline(c, x + s * 0.09, sh, rx, ry);
    c.fillStyle = '#f2c8a8'; circ(c, lx, ly, s * 0.035); circ(c, rx, ry, s * 0.035);
    flag(c, lx, ly, aL, s * 0.34, sea); flag(c, rx, ry, aR, s * 0.34, sea);
    c.fillStyle = '#f2c8a8'; circ(c, x, hd, s * 0.08);
    c.fillStyle = '#6a4a32'; c.beginPath(); c.arc(x, hd - s * 0.01, s * 0.082, Math.PI, TAU); c.fill();
  }
  /* a little sailing ship on the water, its middle at (x, y) */
  function ship(c, x, y, s) {
    poly(c, [x - 30 * s, y - 6 * s, x + 30 * s, y - 6 * s, x + 22 * s, y + 6 * s, x - 22 * s, y + 6 * s], '#8a5f36');
    nib(c, '#5a3e24', 2 * s); sline(c, x, y - 6 * s, x, y - 44 * s);
    poly(c, [x + 2 * s, y - 42 * s, x + 2 * s, y - 12 * s, x + 24 * s, y - 12 * s], '#f8f4ea');
  }

  var DIG = '036000291452';
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, j;
    if (id === 'sand') {
      backdrop(c, 18, 54, 184, 60, '#8ac8e8', '#bfe2f2');
      c.fillStyle = '#f4f8fa'; for (i = 0; i < 6; i++) ell(c, 30 + i * 32, 114, 20, 4);
      backdrop(c, 18, 114, 184, 188, '#f2dca0', '#e8cc88');
      /* dots and dashes drawn with a finger, and below them the same marks pulled down into lines */
      c.fillStyle = '#c8a460';
      var M = [1, 3, 1, 1, 3, 3, 1, 3];
      var px = 34;
      for (i = 0; i < M.length; i++) { rr(c, px, 140, M[i] === 1 ? 7 : 22, 7, 3.5); px += (M[i] === 1 ? 7 : 22) + 6; }
      px = 34;
      for (i = 0; i < M.length; i++) { rr(c, px, 168, M[i] === 1 ? 7 : 22, 92, 3); px += (M[i] === 1 ? 7 : 22) + 6; }
      /* a pointing finger, drawing */
      c.fillStyle = '#f2c8a8'; rr(c, 178, 196, 12, 40, 6); rr(c, 170, 222, 28, 30, 9);
      tag(c, 'drawn in the sand', 110, 282);
    } else if (id === 'twelve') {
      backdrop(c, 18, 54, 184, 248, '#e8eef4', '#f6f8fa');
      barcode(c, 30, 104, 160, 100, DIG, 1);
      tag(c, 'twelve digits', 110, 282);
    } else if (id === 'checking') {
      backdrop(c, 18, 54, 184, 248, '#e8eef4', '#f6f8fa');
      var end = barcode(c, 30, 96, 160, 100, DIG, 1);
      nib(c, GOLD, 3); c.beginPath(); c.arc(end.x, end.y, 10, 0, TAU); c.stroke();
      nib(c, '#3a9a4a', 6); c.beginPath(); c.moveTo(88, 246); c.lineTo(104, 260); c.lineTo(134, 226); c.stroke();
      tag(c, 'a checking digit', 110, 282);
    } else if (id === 'carparts') {
      backdrop(c, 18, 54, 184, 248, '#e4e8ee', '#f2f4f6');
      /* a cardboard box of parts with a label on it, and a gear and a wheel beside it */
      c.fillStyle = '#c89a60'; c.fillRect(30, 130, 110, 120);
      c.fillStyle = '#b4864c'; c.fillRect(30, 130, 110, 16);
      qrcode(c, 60, 166, 54, 21, 0);
      c.fillStyle = '#8a94a4'; circ(c, 168, 120, 22);
      for (i = 0; i < 10; i++) { c.save(); c.translate(168, 120); c.rotate(i * TAU / 10); c.fillRect(-4, -28, 8, 9); c.restore(); }
      c.fillStyle = '#e4e8ee'; circ(c, 168, 120, 8);
      c.fillStyle = '#2e3238'; circ(c, 170, 220, 26); c.fillStyle = '#aab2be'; circ(c, 170, 220, 12); c.fillStyle = '#2e3238'; circ(c, 170, 220, 4);
      tag(c, 'car parts', 110, 282);
    } else if (id === 'corners') {
      backdrop(c, 18, 54, 184, 248, '#e8eef4', '#f6f8fa');
      qrcode(c, 42, 82, 136, 25, 3);
      tag(c, 'three corner squares', 110, 282);
    } else if (id === 'quick') {
      backdrop(c, 18, 54, 184, 248, '#e8eef4', '#f6f8fa');
      qrcode(c, 40, 160, 70, 21, 0);
      /* a phone held up, its screen showing the code it sees */
      c.fillStyle = '#2e3440'; rr(c, 118, 70, 74, 150, 12);
      c.fillStyle = '#dfeaf4'; rr(c, 124, 84, 62, 120, 4);
      qrcode(c, 133, 114, 44, 21, 3);
      nib(c, 'rgba(74,138,232,0.6)', 2); c.setLineDash([5, 5]);
      sline(c, 124, 120, 110, 168); sline(c, 124, 190, 110, 222);
      c.setLineDash([]);
      tag(c, 'quick response', 110, 282);
    } else if (id === 'sixdots') {
      backdrop(c, 18, 54, 184, 248, '#f2ead6', '#f8f2e2');
      /* one big cell: the six places, three of them raised */
      for (j = 0; j < 3; j++) for (i = 0; i < 2; i++) { nib(c, '#c8bc9c', 2); c.beginPath(); c.arc(84 + i * 52, 100 + j * 52, 17, 0, TAU); c.stroke(); }
      cell(c, 84, 100, 52, 17, [1, 0, 1, 1, 1, 0], '#f8f2e2', false);
      tag(c, 'six dots', 110, 282);
    } else if (id === 'fifteen') {
      backdrop(c, 18, 54, 184, 248, '#e8e0cc', '#f2ead8');
      page(c, 30, 122, 160, 138, 5);
      words(c, '1824', 110, 92, 34, '#5a4a32');
      tag(c, 'fifteen years old', 110, 282);
    } else if (id === 'twohands') {
      backdrop(c, 18, 54, 184, 248, '#e8e0cc', '#f2ead8');
      page(c, 24, 70, 172, 196, 7);
      /* two hands, their fingertips on the dots */
      for (j = 0; j < 2; j++) {
        var hx = 62 + j * 82;
        c.fillStyle = '#f2c8a8'; rr(c, hx - 24, 200, 48, 56, 16);
        for (i = 0; i < 4; i++) rr(c, hx - 22 + i * 12, 166 + (i === 0 || i === 3 ? 10 : 0), 10, 44, 5);
        c.fillStyle = 'rgba(200,140,110,0.4)'; for (i = 0; i < 4; i++) ell(c, hx - 17 + i * 12, 172 + (i === 0 || i === 3 ? 10 : 0), 3.5, 2.5);
      }
      tag(c, 'two hands reading', 110, 282);
    } else if (id === 'eachhand') {
      backdrop(c, 18, 54, 184, 248, '#cfe6f4', '#eef6fa');
      c.fillStyle = '#9ad08a'; c.fillRect(18, 250, 184, 52);
      signaller(c, 110, 256, 124, -Math.PI * 0.7, -Math.PI * 0.3, false);
      tag(c, 'one in each hand', 110, 282);
    } else if (id === 'seaflags') {
      backdrop(c, 18, 54, 184, 248, '#cfe6f4', '#eef6fa');
      c.fillStyle = '#2f74ad'; c.fillRect(18, 220, 92, 82); c.fillStyle = '#9ad08a'; c.fillRect(110, 220, 92, 82);
      nib(c, '#6a4a2e', 4); sline(c, 46, 232, 46, 96); sline(c, 138, 232, 138, 96);
      c.save(); c.translate(46, 96);
      poly(c, [0, 0, 60, 0, 0, 56], '#e04a3a'); poly(c, [60, 0, 60, 56, 0, 56], '#f2c230');
      c.restore();
      c.save(); c.translate(138, 96);
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, 58, 54); c.fillStyle = '#3a6ac8'; c.fillRect(16, 14, 26, 26);
      nib(c, '#9aa4b4', 1.4); c.strokeRect(0, 0, 58, 54);
      c.restore();
      words(c, 'sea', 64, 248, 18, '#ffffff'); words(c, 'land', 156, 248, 18, '#283846');
      tag(c, 'colours at sea', 110, 282);
    } else if (id === 'shipship') {
      backdrop(c, 18, 54, 184, 248, '#cfe6f4', '#eef6fa');
      c.fillStyle = '#5aa0d0'; c.fillRect(18, 200, 184, 102);
      nib(c, 'rgba(255,255,255,0.6)', 2); for (i = 0; i < 5; i++) { c.beginPath(); c.arc(30 + i * 40, 236, 10, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
      ship(c, 60, 200, 1.1); ship(c, 170, 196, 0.7);
      signaller(c, 52, 194, 74, -Math.PI * 0.5, -Math.PI * 0.25, true);
      tag(c, 'ship to ship', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#283846';
  var IX = { bar: 238, qr: 284, brl: 330, sem: 376 }, IY = 86;
  var WX = { bar: 222, qr: 310, brl: 222, sem: 310 }, WY = { bar: 140, qr: 140, brl: 206, sem: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far the reading light has swept across the barcode, 0 to 1 */
  function sweep(t) { return ease(clamp(beat(t) / 0.8, 0, 1)); }
  /* how many of the QR code's three finder squares have been found, and whether it has been read */
  function corners(t) { var b = beat(t); return { found: b < 0.2 ? 0 : b < 0.4 ? 1 : b < 0.6 ? 2 : 3, read: b >= 0.75 }; }
  /* where the reading fingertip is along the row of braille, 0 to 1 */
  function fingerAt(t) { return clamp(beat(t) / 0.9, 0, 1); }
  /* the angles of the signaller's two arms: each pair held, then moving to the next */
  var POS = [[3, 5], [4, 0], [2, 6], [5, 1], [3, 7], [1, 4]];
  function dirA(k) { return [Math.PI / 2, Math.PI * 0.75, Math.PI, -Math.PI * 0.75, -Math.PI / 2, -Math.PI * 0.25, 0, Math.PI * 0.25][k]; }
  function arms(t) {
    var tt = (((+t || 0) % 6) + 6) % 6, i = Math.floor(tt), f = ease(clamp((tt - i - 0.7) / 0.3, 0, 1)), A = POS[i], B = POS[(i + 1) % POS.length];
    var mix = function (a, b) { var d = b - a; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; return a + d * f; };
    return [mix(dirA(A[0]), dirA(B[0])), mix(dirA(A[1]), dirA(B[1]))];
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    backdrop(c, x, y, WW, WH, '#eef2f6', '#f8fafc');
    if (k === 'bar') {
      var sw = lit ? sweep(t) : 1;
      c.save(); c.translate(x + 7, y + 5); c.scale(0.44, 0.44); barcode(c, 0, 0, 160, 76, DIG, sw); c.restore();
      if (lit && sw < 1) { c.fillStyle = 'rgba(74,138,232,0.35)'; c.fillRect(x + 7 + sw * 70 - 4, y + 2, 8, WH - 4); }
    } else if (k === 'qr') {
      var C = lit ? corners(t) : { found: 0, read: false };
      qrcode(c, x + 22, y + 11, 40, 21, C.found);
      if (C.read) { nib(c, '#3a9a4a', 4); c.beginPath(); c.moveTo(x + 58, y + 46); c.lineTo(x + 64, y + 52); c.lineTo(x + 78, y + 36); c.stroke(); }
    } else if (k === 'brl') {
      var fx = lit ? fingerAt(t) : -1;
      c.fillStyle = '#f8f2e2'; c.fillRect(x + 4, y + 16, WW - 8, 34);
      for (var i = 0; i < 4; i++) { var cx = x + 12 + i * 18, under = lit && fx * 72 + 6 > i * 18 && fx * 72 + 6 < i * 18 + 16; cell(c, cx, y + 24, 6, 2.2, LET[[7, 4, 11 % 10, 0][i]], '#f8f2e2', under); }
      if (lit) { var px = x + 8 + fx * 72; c.fillStyle = '#f2c8a8'; rr(c, px - 6, y - 4, 12, 32, 6); c.fillStyle = 'rgba(200,140,110,0.4)'; ell(c, px, y + 22, 3.5, 2.5); }
    } else {
      var a = lit ? arms(t) : [dirA(3), dirA(5)];
      c.fillStyle = '#9ad08a'; c.fillRect(x, y + WH - 8, WW, 8);
      signaller(c, x + WW / 2, y + WH - 3, 40, a[0], a[1], false);
    }
    c.restore();
  }
  var SAY = { bar: 'a barcode being read', qr: 'a QR code being read', brl: 'a finger reading braille', sem: 'flags held out to signal' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-codes', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef2f8'; c.fillRect(x - 15, y - 15, 30, 30);
    if (k === 'bar') {
      c.fillStyle = BLACK; var bx = x - 10, W2 = [2, 1, 3, 1, 1, 2, 2, 1, 3];
      for (var i = 0; i < W2.length; i++) { if (i % 2 === 0) c.fillRect(bx, y - 8, W2[i] * 1.3, 16); bx += W2[i] * 1.3 + 0.8; }
    } else if (k === 'qr') {
      qrcode(c, x - 10, y - 10, 20, 21, 0);
    } else if (k === 'brl') {
      cell(c, x - 4, y - 7, 8, 2.6, [1, 1, 0, 0, 1, 1], '#eef2f8', false);
    } else {
      nib(c, '#6a4a2e', 1.6); sline(c, x - 9, y + 9, x - 2, y - 6);
      poly(c, [x - 2, y - 6, x + 9, y - 6, x - 2, y + 4], '#e04a3a'); poly(c, [x + 9, y - 6, x + 9, y + 4, x - 2, y + 4], '#f2c230');
    }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which code is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Codes = GG.dr.kit('codes', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.sweep = sweep; SET.corners = corners; SET.fingerAt = fingerAt; SET.arms = arms;
  GG.pickTable(SET, {
    key: 'codes', pre: 'us', per: PER_DAY, order: order, qs: QS, facts: GG.CODES_FACTS, next: 'nextCard',
    intro: 'Codes turn words and numbers into patterns that can be read. Here are four: barcodes, QR codes, braille and flag semaphore.',
    q: 'Which code is it?',
    run: 'Off to find out\u2026', more: 'And a question about codes:',
    at: 'the codes board'
  });
  GG.tableBase(SET, { label: ['CODES', 'codes board'], prompt: ['Tap to look at the codes', 'Tap to look at today\u2019s codes cards'], spot: [315, 1180, 300, 14, true, 2], key: 'codes', pre: 'us', hint: 'Near here there is a codes board. Is each card about a barcode, a QR code, braille or semaphore?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a barcode on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#283846'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#ffffff'; c.fillRect(-13, -45, 26, 22);
      c.fillStyle = '#1e2228'; var bx = -11, W3 = [2, 1, 3, 1, 1, 2, 2, 1, 3, 1, 2];
      for (var i = 0; i < W3.length; i++) { if (i % 2 === 0) c.fillRect(bx, -43, W3[i], 18); bx += W3[i] + 0.6; }
    }], draw: ['us-stage', GG.dr.scene(SET, 'screen-codes', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
