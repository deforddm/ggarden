/* Guin's Garden - v1.427: Bit, byte, kilobyte or megabyte?

   A bits and bytes board: four units for how much information a computer
   keeps. Each day three cards come up, each about one of them, and she
   says which unit it is about. On the board on the right, the card's unit
   comes to life: a lamp goes off and on, eight little lights fill a row
   and make a letter, a thousand little squares fill up, and a floppy
   disk fills, as it is saved.

   Sources (Wikipedia):
   - Bit: a logical state with one of two possible values, most commonly
     1 and 0 (also true or false, yes or no, on or off); its symbol is bit,
     or a small b; Claude Shannon first used the word in his 1948 paper,
     and John Tukey had written a Bell Labs memo on 9 January 1947 using
     it; perhaps the earliest binary storage device was the punched card,
     invented by Basile Bouchon and Jean-Baptiste Falcon (1732); text was
     sent as bits in Morse code (1844); a bit can be kept by anything with
     two states: two positions of an electrical switch, two voltage or
     current levels, two levels of light, two directions of magnetisation.
     (The number bases board already says that bit is short for binary
     digit, so that is left out here.)
   - Basile Bouchon: a textile worker in Lyon who, in 1725, worked out how
     to control a loom with a roll of paper with holes in it.
   - Byte: commonly eight bits; historically the number of bits used to
     encode one character of text, and a basic Latin letter is one byte;
     sizes from 1 to 48 bits have been used; 8-bit bytes hold exactly 256
     different values, 0 to 255; its symbol is a capital B; an octet is
     exactly eight bits; the word was coined by Werner Buchholz in June
     1956, early in the design of the IBM Stretch computer.
   - Werner Buchholz: born on 24 October 1922 in Detmold, Germany.
   - Kilobyte: 1,000 bytes, symbol kB; in some uses, such as a computer's
     memory, often 1,024 bytes; in December 1998 the IEC made the binary
     prefixes, so the kibibyte, KiB, is 1,024 bytes.
   - Megabyte: one million bytes, MB; a megabyte is roughly about 6
     seconds of uncompressed CD sound, or about 1 minute of 128 kbit/s MP3
     music; the plain text of Great Expectations is 0.994 MB; the human
     genome's DNA is about 800 MB; the 3.5-inch floppy disk was sold as
     1.44 MB; 1,048,576 bytes is the mebibyte, MiB.
   - Orders of magnitude (data): a single-layer, single-sided DVD holds
     4.7 gigabytes.

   Other files: index.html (#screen-dataunits), css/style.css (#xd-stage),
   src/data/changelog.js and the notebook's topic list (Numbers and
   data). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(28,52,64,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10665;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'bit', name: 'Bit', short: 'Bit', secret: 'The smallest piece' },
    { id: 'byt', name: 'Byte', short: 'Byte', secret: 'Eight bits' },
    { id: 'kil', name: 'Kilobyte', short: 'Kilobyte', secret: 'A thousand bytes' },
    { id: 'meg', name: 'Megabyte', short: 'Megabyte', secret: 'A million bytes' }
  ];
  var CARDS = [
    { id: 'twoways', k: 'bit', name: 'Only two ways', ask: 'It can only ever be one of two things: 0 or 1, yes or no, on or off.',
      says: 'Bit! It is the smallest piece of information a computer keeps.' },
    { id: 'memo1947', k: 'bit', name: 'A note in 1947', ask: 'John Tukey wrote this word in a note on 9 January 1947, and Claude Shannon used it in a famous paper in 1948.',
      says: 'Bit! Its symbol is bit, or a small b.' },
    { id: 'holecard', k: 'bit', name: 'A hole or no hole', ask: 'Perhaps the first way of keeping these was the punched card of 1732, where each spot had a hole or no hole.',
      says: 'Bit! A hole or no hole is just like a 1 or a 0.' },
    { id: 'eightrow', k: 'byt', name: 'Eight in a row', ask: 'Today it is almost always made of eight bits, one after another.',
      says: 'Byte! Its symbol is a capital B.' },
    { id: 'to255', k: 'byt', name: '0 to 255', ask: 'Its eight bits can be set in 256 different ways, so it can hold any whole number from 0 to 255.',
      says: 'Byte! Eight bits can be set in 256 different ways.' },
    { id: 'oneletter', k: 'byt', name: 'One letter of text', ask: 'At first it was the number of bits used for one letter of text, and a plain letter, like A, still takes just one.',
      says: 'Byte! Werner Buchholz named it in June 1956.' },
    { id: 'kilomeans', k: 'kil', name: 'Kilo means 1,000', ask: 'It is 1,000 bytes, because kilo means a thousand, just as it does in kilogram and kilometre.',
      says: 'Kilobyte! Its symbol is kB, with a small k.' },
    { id: 'or1024', k: 'kil', name: 'Or is it 1,024?', ask: 'When people talk about a computer\u2019s memory, this word often means 1,024 bytes, not 1,000.',
      says: 'Kilobyte! 1,024 is ten 2s multiplied together.' },
    { id: 'kibi', k: 'kil', name: 'The kibibyte', ask: 'In December 1998, the kibibyte was made to mean exactly 1,024 bytes, to clear up a mix-up over this word.',
      says: 'Kilobyte! The kibibyte\u2019s symbol is KiB.' },
    { id: 'minmusic', k: 'meg', name: 'A minute of music', ask: 'Music squeezed into a small file takes about this much room for each minute it plays.',
      says: 'Megabyte! It is about a minute of music.' },
    { id: 'longbook', k: 'meg', name: 'All of a long book', ask: 'All the words of a long book, like Great Expectations by Charles Dickens, take up about this much.',
      says: 'Megabyte! Great Expectations comes to 0.99 of one.' },
    { id: 'floppy', k: 'meg', name: 'A floppy disk', ask: 'A little square floppy disk, 3.5 inches across, was sold as holding 1.44 of these.',
      says: 'Megabyte! It is one million bytes.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'symbolq', q: 'What is the symbol for the byte?',
      opts: ['A capital B', 'A small b', 'A capital Y'], right: 0,
      why: 'The byte\u2019s symbol is a capital B. A small b can stand for the bit.' },
    { id: 'stretchq', q: 'Werner Buchholz named the byte in 1956, while helping to design a computer with what name?',
      opts: ['Stretch', 'Spinner', 'Wobble'], right: 0,
      why: 'He was helping to design a computer called Stretch.' },
    { id: 'bornq', q: 'In which country was Werner Buchholz, who named the byte, born?',
      opts: ['Germany', 'Brazil', 'Japan'], right: 0,
      why: 'He was born in Detmold, in Germany, on 24 October 1922.' },
    { id: 'morseq', q: 'As long ago as 1844, text was sent as bits in a code of dots and dashes. Which code?',
      opts: ['Morse code', 'Area code', 'Dress code'], right: 0,
      why: 'Text was sent as bits in Morse code, from 1844.' },
    { id: 'cdq', q: 'About how many seconds of sound from a music CD fit in one megabyte, as it is on the disc?',
      opts: ['About 6', 'About 600', 'About 6,000'], right: 0,
      why: 'A megabyte holds about six seconds of CD sound.' },
    { id: 'dvdq', q: 'About how many bytes does a single-layer DVD hold?',
      opts: ['4.7 billion', '4.7 thousand', '4.7'], right: 0,
      why: 'A single-layer DVD holds about 4.7 gigabytes, which is 4.7 billion bytes.' },
    { id: 'twostateq', q: 'Which of these could keep a bit, by being one of two ways?',
      opts: ['A switch, on or off', 'A cloud', 'A rainbow'], right: 0,
      why: 'Anything that can be one of two ways can keep a bit, like a switch that is on or off.' },
    { id: 'bitsq', q: 'How many bits are there in 1,000 bytes?',
      opts: ['8,000', '1,000', '100'], right: 0,
      why: 'Each byte has eight bits, so 1,000 bytes have 8,000 bits.' }
  ];
  GG.DATAUNITS_FACTS = [
    'A bit is the smallest piece of information a computer keeps. It can be one of two values, most often written 1 and 0.',
    'A bit can be kept by anything that can be two ways, like a switch that is on or off, or a light that is bright or dim.',
    'John Tukey wrote the word bit in a note on 9 January 1947, and Claude Shannon first used it in a famous paper in 1948.',
    'Text was sent as bits as long ago as 1844, in Morse code.',
    'In 1725, Basile Bouchon worked out how to run a weaving loom with a roll of paper with holes in it.',
    'Werner Buchholz named the byte in June 1956, while helping to design a computer called Stretch.',
    'Werner Buchholz was born on 24 October 1922, in Detmold, in Germany.',
    'Bytes have not always been eight bits: bytes from 1 bit to 48 bits long have been used.',
    'A group of exactly eight bits is also called an octet.',
    'The kibibyte, KiB, and the mebibyte, MiB, were named in 1998, for 1,024 bytes and 1,048,576 bytes.',
    'One megabyte holds about six seconds of sound from a music CD, as it is on the disc.',
    'The DNA in a human being holds about 800 megabytes of information.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var PAPER = '#f6f0dc', PAPERD = '#e2d6b4', ON = '#ffd84a', ONL = '#fff2a8', OFF = '#7a8a96', OFFD = '#36444e',
    DESK = '#c89a6a', WALL0 = '#e8f0f4', WALL1 = '#cfdde6', DISK = '#3a6ab8', DISKD = '#2a4a8a', METAL = '#c8ced6', BOOK = '#b8483a', BOOKD = '#8a3028', LEAF = '#f4efe2';
  /* the letter A, in eight bits */
  var LETTER_A = [0, 1, 0, 0, 0, 0, 0, 1];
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
  function wall(c, x, y, w, h) { backdrop(c, x, y, w, h, WALL0, WALL1); }
  /* a light bulb hanging from its cord, its glass at (x, y), s big, lit if on */
  function bulb(c, x, y, s, on) {
    if (on) { var g = c.createRadialGradient(x, y, 2 * s, x, y, 26 * s); g.addColorStop(0, 'rgba(255,236,140,0.75)'); g.addColorStop(1, 'rgba(255,236,140,0)'); c.fillStyle = g; circ(c, x, y, 26 * s); }
    c.fillStyle = on ? ONL : '#dfe4e8'; circ(c, x, y, 9 * s);
    c.fillStyle = on ? ON : '#c4ccd2'; ell(c, x, y + 2 * s, 6 * s, 5 * s);
    c.fillStyle = '#9aa2aa'; c.fillRect(x - 4 * s, y - 15 * s, 8 * s, 7 * s);
    nib(c, '#7a828a', 0.8 * s); sline(c, x - 4 * s, y - 13 * s, x + 4 * s, y - 13 * s); sline(c, x - 4 * s, y - 11 * s, x + 4 * s, y - 11 * s);
  }
  /* a light switch on the wall, its middle at (x, y), s big, up if on */
  function switchAt(c, x, y, s, on) {
    c.fillStyle = '#f8f8f4'; GG.roundRect(c, x - 9 * s, y - 13 * s, 18 * s, 26 * s, 3 * s); c.fill();
    nib(c, 'rgba(0,0,0,0.15)', 1); GG.roundRect(c, x - 9 * s, y - 13 * s, 18 * s, 26 * s, 3 * s); c.stroke();
    c.fillStyle = '#dcdcd4'; c.fillRect(x - 4 * s, y - 8 * s, 8 * s, 16 * s);
    c.fillStyle = '#ffffff'; c.fillRect(x - 4 * s, on ? y - 8 * s : y, 8 * s, 8 * s);
  }
  /* a row of n little lights, each w wide, from (x, y); bits says which are on; only the first m of them are shown lit, if m is given */
  function lights(c, x, y, w, bits, m) {
    for (var i = 0; i < bits.length; i++) {
      var lit = bits[i] && (m == null || i < m), shown = m == null || i < m;
      c.fillStyle = OFFD; c.fillRect(x + i * w, y, w - 1.5, w - 1.5);
      c.fillStyle = lit ? ON : (shown ? OFF : '#2a3640'); c.fillRect(x + i * w + 1, y + 1, w - 3.5, w - 3.5);
      if (lit) { c.fillStyle = ONL; c.fillRect(x + i * w + 2, y + 2, (w - 3.5) * 0.4, (w - 3.5) * 0.4); }
    }
  }
  /* a grid of cols by rows little squares, each z wide, from (x, y), the first n of them filled with col */
  function grid(c, x, y, cols, rows, z, n, col, off) {
    for (var r = 0; r < rows; r++) for (var i = 0; i < cols; i++) {
      var k = r * cols + i;
      c.fillStyle = k < n ? col : (off || 'rgba(255,255,255,0.18)'); c.fillRect(x + i * z, y + r * z, z - 0.6, z - 0.6);
    }
  }
  /* a floppy disk, its top left at (x, y), w wide, its label filled f of the way */
  function floppy(c, x, y, w, f) {
    var s = w / 60;
    c.fillStyle = DISK; poly(c, [[x, y], [x + w - 5 * s, y], [x + w, y + 5 * s], [x + w, y + w], [x, y + w]]); c.fill();
    /* the metal shutter at the top, with its slot */
    c.fillStyle = METAL; c.fillRect(x + 14 * s, y, 30 * s, 20 * s);
    c.fillStyle = DISKD; c.fillRect(x + 32 * s, y + 3 * s, 7 * s, 14 * s);
    /* the label at the bottom, and how full it is */
    c.fillStyle = '#ffffff'; c.fillRect(x + 8 * s, y + 28 * s, 44 * s, 30 * s);
    c.fillStyle = '#d8e2ec'; c.fillRect(x + 12 * s, y + 46 * s, 36 * s, 7 * s);
    c.fillStyle = '#3aa85a'; c.fillRect(x + 12 * s, y + 46 * s, 36 * s * clamp(f, 0, 1), 7 * s);
    nib(c, '#b8c4d0', 1 * s); sline(c, x + 12 * s, y + 34 * s, x + 48 * s, y + 34 * s); sline(c, x + 12 * s, y + 40 * s, x + 40 * s, y + 40 * s);
    c.fillStyle = DISKD; c.fillRect(x + 2 * s, y + w - 6 * s, 4 * s, 4 * s);
  }
  /* an old punched card, its top left at (x, y), w by h; holes says which spots, row by row, are punched */
  function punchCard(c, x, y, w, h, cols, rows, holes) {
    c.fillStyle = PAPER; poly(c, [[x + 10, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y + 10]]); c.fill();
    nib(c, PAPERD, 1.4); poly(c, [[x + 10, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y + 10]]); c.stroke();
    var dx = (w - 20) / cols, dy = (h - 20) / rows;
    for (var r = 0; r < rows; r++) for (var i = 0; i < cols; i++) {
      var hx = x + 10 + i * dx + dx * 0.2, hy = y + 10 + r * dy + dy * 0.2;
      if (holes[r * cols + i]) { c.fillStyle = '#3a3440'; c.fillRect(hx, hy, dx * 0.6, dy * 0.6); }
      else { nib(c, 'rgba(140,120,80,0.35)', 1); c.strokeRect(hx, hy, dx * 0.6, dy * 0.6); }
    }
  }
  /* a music note, its head at (x, y), s big */
  function note(c, x, y, s, col) {
    c.fillStyle = col; ell(c, x, y, 5 * s, 3.6 * s, -0.4);
    nib(c, col, 1.6 * s); sline(c, x + 4.4 * s, y - 1 * s, x + 4.4 * s, y - 18 * s);
    c.beginPath(); c.moveTo(x + 4.4 * s, y - 18 * s); c.quadraticCurveTo(x + 11 * s, y - 13 * s, x + 9 * s, y - 7 * s); c.stroke();
  }
  /* a thick closed book standing up, its bottom left at (x, y), w wide, h tall */
  function bookAt(c, x, y, w, h, col, colD) {
    c.fillStyle = LEAF; c.fillRect(x + 4, y - h + 4, w, h - 4);
    nib(c, 'rgba(150,130,100,0.5)', 0.8); for (var i = 1; i < 8; i++) sline(c, x + w + 2 - i * 0.2, y - h + 6, x + w + 2 - i * 0.2, y - 2);
    c.fillStyle = col; c.fillRect(x, y - h, w, h);
    c.fillStyle = colD; c.fillRect(x, y - h, w * 0.14, h);
    c.fillStyle = GOLD; c.fillRect(x + w * 0.3, y - h * 0.78, w * 0.56, 3); c.fillRect(x + w * 0.3, y - h * 0.7, w * 0.4, 3);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  var PANEL0 = '#2a3e4c', PANEL1 = '#1e2e3a';
  function fmt(n) { var s = String(Math.max(0, Math.round(+n || 0))); return s.replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'twoways') {
      wall(c, 18, 54, 184, 248);
      nib(c, '#7a828a', 1.4); sline(c, 64, 54, 64, 96); sline(c, 156, 54, 156, 96);
      bulb(c, 64, 112, 1.6, false); bulb(c, 156, 112, 1.6, true);
      switchAt(c, 64, 196, 1.2, false); switchAt(c, 156, 196, 1.2, true);
      box(c, '0', 64, 244, 40); box(c, '1', 156, 244, 40);
      tag(c, 'only two ways', 110, 282);
    } else if (id === 'memo1947') {
      wall(c, 18, 54, 184, 248); c.fillStyle = DESK; c.fillRect(18, 236, 184, 66);
      c.save(); c.translate(106, 160); c.rotate(-0.06);
      c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(-58, -86, 120, 170);
      c.fillStyle = '#ffffff'; c.fillRect(-62, -90, 120, 170);
      nib(c, '#c8d4e0', 1.4); for (i = 0; i < 9; i++) sline(c, -50, -50 + i * 14, i % 3 === 2 ? 10 : 44, -50 + i * 14);
      c.fillStyle = '#ffffff'; c.fillRect(-40, -16, 76, 34);
      words(c, 'bit', -2, 0, 34, '#2a4a9a');
      c.restore();
      box(c, '1947', 150, 82, 70);
      tag(c, 'a note in 1947', 110, 282);
    } else if (id === 'holecard') {
      backdrop(c, 18, 54, 184, 248, '#e6eef2', '#c8d6de');
      var H = [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1, 0];
      punchCard(c, 26, 92, 168, 116, 8, 6, H);
      box(c, '1732', 110, 238, 70);
      tag(c, 'a hole or no hole', 110, 282);
    } else if (id === 'eightrow') {
      backdrop(c, 18, 54, 184, 248, PANEL0, PANEL1);
      lights(c, 30, 136, 20, [1, 0, 1, 1, 0, 0, 1, 0]);
      nib(c, GOLD, 2.4); c.beginPath(); c.moveTo(32, 166); c.lineTo(32, 174); c.lineTo(188, 174); c.lineTo(188, 166); c.moveTo(110, 174); c.lineTo(110, 182); c.stroke();
      words(c, '8 bits', 110, 204, 22, GOLD);
      tag(c, 'eight in a row', 110, 282);
    } else if (id === 'to255') {
      backdrop(c, 18, 54, 184, 248, PANEL0, PANEL1);
      lights(c, 30, 84, 20, [0, 0, 0, 0, 0, 0, 0, 0]);
      words(c, '0', 110, 128, 26, '#f6f4ea');
      lights(c, 30, 168, 20, [1, 1, 1, 1, 1, 1, 1, 1]);
      words(c, '255', 110, 214, 30, GOLD);
      tag(c, '0 to 255', 110, 282);
    } else if (id === 'oneletter') {
      backdrop(c, 18, 54, 184, 248, PANEL0, PANEL1);
      lights(c, 30, 88, 20, LETTER_A);
      c.fillStyle = '#ffffff'; GG.roundRect(c, 72, 140, 76, 92, 8); c.fill();
      words(c, 'A', 110, 188, 64, '#2a4a9a');
      tag(c, 'one letter of text', 110, 282);
    } else if (id === 'kilomeans') {
      backdrop(c, 18, 54, 184, 248, PANEL0, PANEL1);
      grid(c, 30, 84, 40, 25, 4, 1000, '#5ac8c8');
      box(c, '1,000', 110, 222, 84);
      tag(c, 'kilo means 1,000', 110, 282);
    } else if (id === 'or1024') {
      backdrop(c, 18, 54, 184, 248, PANEL0, PANEL1);
      grid(c, 40, 66, 32, 32, 4.4, 1024, '#8ab8f0');
      box(c, '1,024', 110, 238, 84);
      tag(c, 'or is it 1,024?', 110, 282);
    } else if (id === 'kibi') {
      wall(c, 18, 54, 184, 248);
      box(c, '1998', 110, 84, 70);
      c.fillStyle = '#5ac8c8'; GG.roundRect(c, 30, 116, 74, 110, 8); c.fill();
      c.fillStyle = '#8ab8f0'; GG.roundRect(c, 116, 116, 74, 110, 8); c.fill();
      words(c, 'kB', 67, 150, 28, INK); words(c, 'KiB', 153, 150, 28, INK);
      c.fillStyle = '#ffffff'; c.fillRect(36, 184, 62, 28); c.fillRect(122, 184, 62, 28);
      words(c, '1,000', 67, 198, 18, INK); words(c, '1,024', 153, 198, 18, INK);
      tag(c, 'the kibibyte', 110, 282);
    } else if (id === 'minmusic') {
      backdrop(c, 18, 54, 184, 248, '#f4e6f0', '#e0cce4');
      note(c, 56, 150, 1.6, '#8a4ab8'); note(c, 104, 120, 1.9, '#3a6ab8'); note(c, 150, 162, 1.5, '#d84a7a'); note(c, 84, 206, 1.2, '#3aa85a'); note(c, 160, 96, 1.1, '#f08a2e');
      box(c, '1 minute', 110, 240, 100);
      tag(c, 'a minute of music', 110, 282);
    } else if (id === 'longbook') {
      wall(c, 18, 54, 184, 248); c.fillStyle = DESK; c.fillRect(18, 250, 184, 52);
      bookAt(c, 56, 252, 100, 136, BOOK, BOOKD);
      box(c, 'about 1 MB', 110, 90, 120);
      tag(c, 'all of a long book', 110, 282);
    } else if (id === 'floppy') {
      wall(c, 18, 54, 184, 248);
      c.fillStyle = 'rgba(0,0,0,0.14)'; c.fillRect(56, 86, 120, 120);
      floppy(c, 50, 80, 120, 0.7);
      box(c, '1.44', 110, 238, 70);
      tag(c, 'a floppy disk', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1c3440';
  var IX = { bit: 238, byt: 284, kil: 330, meg: 376 }, IY = 86;
  var WX = { bit: 222, byt: 310, kil: 222, meg: 310 }, WY = { bit: 140, byt: 140, kil: 206, meg: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* whether the bit's lamp is on: off for the first half, then on */
  function flicking(f) { return (+f || 0) >= 0.5 ? 1 : 0; }
  /* how many of the byte's eight lights have been set */
  function filling(f) { return Math.max(0, Math.min(8, Math.floor(clamp(((+f || 0) - 0.04) / 0.7, 0, 1) * 8 + 0.0001))); }
  /* how many of the kilobyte's thousand squares are filled */
  function counting(f) { return Math.round(ease(clamp(((+f || 0) - 0.04) / 0.76, 0, 1)) * 1000); }
  /* how much of the megabyte the floppy disk has saved, from 0 to 1 */
  function saving(f) { return clamp(((+f || 0) - 0.04) / 0.76, 0, 1); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 1, u;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'bit') {
      u = flicking(f);
      backdrop(c, x, y, WW, WH, u ? '#4a5a6a' : '#26323e', u ? '#3a4856' : '#1e2832');
      nib(c, '#7a828a', 1); sline(c, x + 36, y, x + 36, y + 12);
      bulb(c, x + 36, y + 26, 1.05, !!u);
      switchAt(c, x + 66, y + 30, 0.7, !!u);
      words(c, u ? '1' : '0', x + 66, y + 52, 16, GOLD);
    } else if (k === 'byt') {
      u = filling(f);
      backdrop(c, x, y, WW, WH, PANEL0, PANEL1);
      lights(c, x + 6, y + 12, 9, LETTER_A, u);
      if (u >= 8) words(c, 'A', x + 42, y + 42, 24, '#f6f4ea');
    } else if (k === 'kil') {
      u = counting(f);
      backdrop(c, x, y, WW, WH, PANEL0, PANEL1);
      grid(c, x + 10, y + 3, 40, 25, 1.6, u, '#5ac8c8');
      words(c, fmt(u), x + 42, y + 53, 15, '#f6f4ea');
    } else {
      u = saving(f);
      backdrop(c, x, y, WW, WH, WALL0, WALL1);
      floppy(c, x + 22, y + 3, 40, u);
      words(c, fmt(u * 1000000), x + 42, y + 53, 15, INK);
    }
    c.restore();
  }
  var SAY = { bit: 'off, then on', byt: 'eight in a row', kil: 'a thousand of them', meg: 'a million of them' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-dataunits', BG, 0.6, function (e2) {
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
    if (k === 'bit') { backdrop(c, x - 15, y - 15, 30, 30, '#4a5a6a', '#3a4856'); bulb(c, x, y + 3, 0.8, true); }
    else if (k === 'byt') { backdrop(c, x - 15, y - 15, 30, 30, PANEL0, PANEL1); lights(c, x - 12, y - 7, 6, LETTER_A.slice(0, 4)); lights(c, x - 12, y + 1, 6, LETTER_A.slice(4)); }
    else if (k === 'kil') { backdrop(c, x - 15, y - 15, 30, 30, PANEL0, PANEL1); grid(c, x - 12, y - 12, 8, 8, 3, 64, '#5ac8c8'); }
    else { backdrop(c, x - 15, y - 15, 30, 30, WALL0, WALL1); floppy(c, x - 11, y - 11, 22, 1); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which unit is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.DataUnits = GG.dr.kit('dataunits', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.flicking = flicking; SET.filling = filling; SET.counting = counting; SET.saving = saving;
  GG.pickTable(SET, {
    key: 'dataunits', pre: 'xd', per: PER_DAY, order: order, qs: QS, facts: GG.DATAUNITS_FACTS, next: 'nextCard',
    intro: 'The bit, the byte, the kilobyte and the megabyte are four units for how much information a computer keeps.',
    q: 'Which unit is it?',
    run: 'Off to find out\u2026', more: 'And a question about bits and bytes:',
    at: 'the bits and bytes board'
  });
  GG.tableBase(SET, { label: ['BITS AND BYTES', 'bits and bytes board'], prompt: ['Tap to look at the bits and bytes', 'Tap to look at today\u2019s bits and bytes cards'], spot: [354, -300, -1180, 14, true, 2], key: 'dataunits', pre: 'xd', hint: 'Near here there is a bits and bytes board. Is each card about a bit, a byte, a kilobyte or a megabyte?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a row of eight little lights on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      lights(c, -15, -38, 3.75, LETTER_A);
    }], draw: ['xd-stage', GG.dr.scene(SET, 'screen-dataunits', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
