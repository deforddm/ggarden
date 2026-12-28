/* Guin's Garden - v1.330: Franklin, Volta, Faraday or Edison?

   An electricity pioneers board: on the left of the card, a picture about
   one of four people who found out about electricity or put it to work,
   like a key on a kite string in a storm, a pile of metal discs, a wire
   going round a magnet or a light bulb that glowed for thirteen hours; on
   the right, four windows, one for each, where the card's one lights up in
   gold (the kite bobs in the storm, sparks run round the pile's wire, the
   wire turns round the magnet, the bulb glows). Each day three cards come
   up, one at a time, out of twelve, and she says whose card it is. The
   garden has boards for circuits, the units of electricity, machines and
   sending messages; this one is about four of the people behind them.
   Every fact was checked (December 2026):
   - The Franklin Institute, "Benjamin Franklin and the Kite Experiment":
     "a June afternoon in 1752" in Philadelphia, his son William helping; a
     metal key tied to the hemp string, and a spark from it to his knuckle;
     the kite was not struck by lightning but picked up the storm's
     electrical charge; it showed "the Sameness of the Electric Matter with
     that of Lightning"; he went on to perfect his lightning rod; the
     Royal Society's Copley Medal in 1753.
   - National MagLab, "Alessandro Volta" and "Voltaic Pile - 1800": born on
     18 February 1745 in Como; the pile, announced in 1800, the first
     battery and "the first device to provide a steady supply of
     electricity", of discs of zinc and copper; "the term volt was
     officially adopted in his honor" in 1881.
   - Linda Hall Library, "Scientist of the Day: Alessandro Volta": the
     discs "separated by moist paper".
   - The Royal Institution, "Alessandro Volta's voltaic pile": "presented
     to Michael Faraday by Volta in 1814", in Milan.
   - The Royal Institution, "About Faraday": born in 1791 in London, his
     father a blacksmith; a bookbinder's apprentice at 14, reading the
     science books he bound; in 1821 the discovery that led to the
     electric motor; he started the Christmas Lectures and gave 19 series,
     the most famous on the chemical history of a candle.
   - MacTutor (University of St Andrews), "Michael Faraday": his paper of
     October 1821 "records the first conversion of electrical into
     mechanical energy"; in 1831 he showed "that a magnet could induce an
     electrical current in a wire", and made the first dynamo.
   - US National Park Service, Thomas Edison National Historical Park,
     "Timeline of Edison and His Inventions": in December 1877 he wrapped
     tin foil round a cylinder, recited "Mary Had a Little Lamb", and the
     phonograph played it back; in 1879 he and his team made a bulb that
     "lasts for more than thirteen hours"; Menlo Park, New Jersey; on 4
     September 1882, at Pearl Street in New York City, "the first
     commercial electric power station for incandescent lighting in the
     United States".
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.elecpioneers = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,30,44,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7755;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'franklin', name: 'Franklin', short: 'Franklin', secret: 'Lightning is electric' },
    { id: 'volta', name: 'Volta', short: 'Volta', secret: 'The first battery' },
    { id: 'faraday', name: 'Faraday', short: 'Faraday', secret: 'Motors and magnets' },
    { id: 'edison', name: 'Edison', short: 'Edison', secret: 'Bulbs and power' }
  ];
  var CARDS = [
    { id: 'key', k: 'franklin', name: 'A key on a string', ask: 'On a June afternoon in 1752 he flew a kite in a storm, with a metal key tied to its string.',
      says: 'Franklin! His son William helped him.' },
    { id: 'notstruck', k: 'franklin', name: 'Not struck at all', ask: 'Lightning never struck his kite: it picked up electric charge from the stormy air, and a spark jumped from the key.',
      says: 'Franklin! He felt the spark on his knuckle.' },
    { id: 'rod', k: 'franklin', name: 'The lightning rod', ask: 'He showed that lightning is electricity, and went on to perfect a metal rod that keeps buildings safe from it.',
      says: 'Franklin! In 1753 the Royal Society gave him its Copley Medal.' },
    { id: 'pile', k: 'volta', name: 'A pile of discs', ask: 'In 1800 he stacked discs of zinc and copper with damp paper between them, and made the first battery.',
      says: 'Volta! It was called the voltaic pile.' },
    { id: 'volt', k: 'volta', name: 'The volt, 1881', ask: 'In 1881 a unit of electricity was named after him, and you can read it on every battery.',
      says: 'Volta! The volt is named after him.' },
    { id: 'gift', k: 'volta', name: 'A gift in Milan', ask: 'In Milan in 1814 he gave one of his batteries to a young visitor from the Royal Institution in London.',
      says: 'Volta! The young visitor was Michael Faraday.' },
    { id: 'smith', k: 'faraday', name: 'A blacksmith\u2019s son', ask: 'The son of a blacksmith, he learned to bind books at 14, and read the science books he was binding.',
      says: 'Faraday! He went on to work at the Royal Institution in London.' },
    { id: 'motion', k: 'faraday', name: 'Into movement, 1821', ask: 'In 1821 he made electricity turn into movement for the first time, the start of the electric motor.',
      says: 'Faraday! In 1831 he made electricity from a magnet too.' },
    { id: 'lectures', k: 'faraday', name: 'Christmas Lectures', ask: 'He started lectures for young people every Christmas, and gave 19 series of them himself.',
      says: 'Faraday! His most famous was about the chemistry of a candle.' },
    { id: 'foil', k: 'edison', name: 'A song on tin foil', ask: 'In 1877 he wrapped tin foil round a cylinder, recited a nursery rhyme, and heard it played back.',
      says: 'Edison! He had made the phonograph.' },
    { id: 'bulb', k: 'edison', name: 'Thirteen hours', ask: 'In 1879 he and his team made a light bulb that glowed for more than thirteen hours.',
      says: 'Edison! His laboratory was at Menlo Park, New Jersey.' },
    { id: 'pearl', k: 'edison', name: 'Pearl Street, 1882', ask: 'On 4 September 1882 he opened the first power station in the United States selling electricity for electric lights.',
      says: 'Edison! It was at Pearl Street in New York City.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'year', q: 'In what year did Franklin fly his kite in a storm?',
      opts: ['1752', '1952', '52'], right: 0,
      why: 'Franklin flew his kite on a June afternoon in 1752.' },
    { id: 'key', q: 'What did Franklin tie to his kite string?',
      opts: ['A metal key', 'A bell', 'A lantern'], right: 0,
      why: 'He tied a metal key to the string, and felt a spark jump from it.' },
    { id: 'discs', q: 'What were the discs in Volta\u2019s first battery made of?',
      opts: ['Zinc and copper', 'Ice and snow', 'Glass and wooden beads'], right: 0,
      why: 'Volta stacked discs of zinc and copper, with damp paper between them.' },
    { id: 'unit', q: 'Which unit of electricity is named after Volta?',
      opts: ['The volt', 'The watt', 'The amp'], right: 0,
      why: 'The volt was named after Alessandro Volta in 1881.' },
    { id: 'job', q: 'What did Faraday learn to do as a boy?',
      opts: ['Bind books', 'Build ships', 'Make hats'], right: 0,
      why: 'Faraday was a bookbinder\u2019s apprentice, and read the science books he bound.' },
    { id: 'talks', q: 'Which talks did Faraday start for young people?',
      opts: ['The Christmas Lectures', 'The Easter Games', 'The Midsummer Flower Show'], right: 0,
      why: 'Faraday started the Christmas Lectures at the Royal Institution.' },
    { id: 'bulb', q: 'What did the light bulb Edison\u2019s team made in 1879 do?',
      opts: ['Glowed for over 13 hours', 'Played music', 'Floated in the air'], right: 0,
      why: 'It glowed for more than thirteen hours.' },
    { id: 'foil', q: 'What did Edison record on tin foil in 1877?',
      opts: ['A nursery rhyme', 'A thunderstorm', 'A dog barking'], right: 0,
      why: 'He recited Mary Had a Little Lamb, and the phonograph played it back.' }
  ];
  GG.ELECPIONEERS_FACTS = [
    'On a June afternoon in 1752 in Philadelphia, Benjamin Franklin flew a kite in a storm, with a metal key tied to its string. His son William helped him.',
    'Franklin\u2019s kite was not struck by lightning: it picked up electric charge from the stormy air, and he felt a spark jump from the key to his knuckle.',
    'Franklin\u2019s experiment showed that lightning is electricity. He went on to perfect the lightning rod, and in 1753 the Royal Society gave him its Copley Medal.',
    'In 1800 Alessandro Volta made the first battery, the voltaic pile: a stack of zinc and copper discs with damp paper between them, which gave a steady supply of electricity.',
    'Volta was born in Como, Italy, in 1745. The volt, a unit of electricity, was named in his honour in 1881.',
    'In Milan in 1814 Volta gave one of his batteries to Michael Faraday, and the Royal Institution in London has it today.',
    'Michael Faraday was born in London in 1791, the son of a blacksmith. At 14 he became a bookbinder\u2019s apprentice, and read the science books he bound.',
    'In 1821 Faraday turned electricity into movement for the first time, the discovery that led to the electric motor.',
    'In 1831 Faraday showed that a magnet can make an electric current flow in a wire, and made the first dynamo.',
    'Faraday started the Royal Institution\u2019s Christmas Lectures for young people and gave 19 series of them. The most famous was about the chemical history of a candle.',
    'In 1877 Thomas Edison wrapped tin foil round a cylinder, recited Mary Had a Little Lamb, and heard his phonograph play it back.',
    'In 1879 Edison and his team at Menlo Park, New Jersey, made a light bulb that glowed for more than thirteen hours.',
    'On 4 September 1882 Edison opened the first power station in the United States selling electricity for electric lights, at Pearl Street in New York City.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', STORM = '#5a6478', CLOUD = '#3a4254', SKY = '#bfe0f4', ZINC = '#a8b0b8', COPPER = '#c87a4a', PAPER = '#f0e8d0', WOOD = '#8a5a34', GLASS = 'rgba(220,236,250,0.9)';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = '#22222e'; c.fillText(txt, x, y);
  }
  function kite(c, x, y, s) {
    c.fillStyle = '#e8d0a0'; poly(c, [x, y - 22 * s, x + 16 * s, y, x, y + 26 * s, x - 16 * s, y]);
    nib(c, '#8a6a3a', 1.6 * s); sline(c, x, y - 22 * s, x, y + 26 * s); sline(c, x - 16 * s, y, x + 16 * s, y);
    nib(c, '#3a3a3a', 1.6 * s); sline(c, x, y - 22 * s, x, y - 32 * s);
  }
  function key(c, x, y, s) {
    nib(c, '#d8b040', 3 * s); c.beginPath(); c.arc(x, y - 6 * s, 5 * s, 0, TAU); c.stroke();
    sline(c, x, y - 1 * s, x, y + 12 * s); sline(c, x, y + 8 * s, x + 4 * s, y + 8 * s); sline(c, x, y + 12 * s, x + 4 * s, y + 12 * s);
  }
  function cloud(c, x, y, s, col) { c.fillStyle = col || CLOUD; circ(c, x, y, 20 * s); circ(c, x + 22 * s, y + 4 * s, 16 * s); circ(c, x - 22 * s, y + 4 * s, 16 * s); ell(c, x, y + 10 * s, 40 * s, 10 * s); }
  function bolt(c, x, y, s) { c.fillStyle = GOLD; poly(c, [x, y, x + 10 * s, y, x + 4 * s, y + 14 * s, x + 12 * s, y + 14 * s, x - 4 * s, y + 36 * s, x + 2 * s, y + 20 * s, x - 6 * s, y + 20 * s]); }
  /* the pile: discs of zinc and copper with damp paper between them */
  function pile(c, x, y, s, n) {
    for (var i = 0; i < n; i++) {
      var yy = y - i * 9 * s;
      c.fillStyle = i % 3 === 0 ? ZINC : i % 3 === 1 ? COPPER : PAPER; ell(c, x, yy, 18 * s, 4 * s); c.fillRect(x - 18 * s, yy - 4 * s, 36 * s, 4 * s); ell(c, x, yy - 4 * s, 18 * s, 4 * s);
    }
    c.fillStyle = WOOD; c.fillRect(x - 24 * s, y + 2 * s, 48 * s, 6 * s);
  }
  function bulb(c, x, y, s, glow) {
    if (glow) { c.fillStyle = 'rgba(255,224,96,' + (0.35 * glow).toFixed(2) + ')'; circ(c, x, y, 30 * s); }
    c.fillStyle = glow ? '#fff2b0' : GLASS; circ(c, x, y, 16 * s);
    c.fillStyle = '#9a9a9a'; c.fillRect(x - 8 * s, y + 12 * s, 16 * s, 10 * s);
    nib(c, '#6a6a6a', 1.2 * s); for (var i = 0; i < 3; i++) sline(c, x - 8 * s, y + 15 * s + i * 3 * s, x + 8 * s, y + 15 * s + i * 3 * s);
    nib(c, glow ? '#e08a20' : '#6a5a4a', 1.6 * s); c.beginPath(); c.moveTo(x - 4 * s, y + 12 * s); c.lineTo(x - 4 * s, y); c.quadraticCurveTo(x, y - 8 * s, x + 4 * s, y); c.lineTo(x + 4 * s, y + 12 * s); c.stroke();
  }
  /* a wire turning round a magnet standing in a dish, as in 1821 */
  function rotor(c, x, y, s, a) {
    c.fillStyle = '#c8d8e8'; ell(c, x, y, 26 * s, 8 * s);
    c.fillStyle = '#c83a2a'; c.fillRect(x - 4 * s, y - 34 * s, 8 * s, 18 * s); c.fillStyle = '#3a5ac8'; c.fillRect(x - 4 * s, y - 16 * s, 8 * s, 16 * s);
    var ex = x + Math.cos(a) * 18 * s, ey = y + Math.sin(a) * 5 * s;
    nib(c, COPPER, 2.4 * s); sline(c, x, y - 50 * s, ex, ey);
    nib(c, '#6a6a6a', 2 * s); sline(c, x - 30 * s, y - 50 * s, x + 4 * s, y - 50 * s);
  }
  function horn(c, x, y, s) {
    c.fillStyle = WOOD; c.fillRect(x - 40 * s, y, 80 * s, 10 * s);
    c.fillStyle = '#c8c8c8'; c.fillRect(x - 26 * s, y - 18 * s, 40 * s, 16 * s);
    nib(c, '#8a8a8a', 1); for (var i = 0; i < 6; i++) sline(c, x - 24 * s + i * 7 * s, y - 18 * s, x - 24 * s + i * 7 * s, y - 2 * s);
    nib(c, '#3a3a3a', 2.4 * s); sline(c, x - 32 * s, y - 10 * s, x + 22 * s, y - 10 * s);
    /* the crank at one end, and the mouthpiece over the cylinder */
    nib(c, '#3a3a3a', 2.4 * s); sline(c, x - 32 * s, y - 10 * s, x - 36 * s, y - 24 * s); sline(c, x - 36 * s, y - 24 * s, x - 44 * s, y - 24 * s);
    c.fillStyle = '#6a6a6a'; c.fillRect(x - 2 * s, y - 30 * s, 4 * s, 12 * s);
    c.fillStyle = '#d8b040'; poly(c, [x - 3 * s, y - 30 * s, x + 3 * s, y - 30 * s, x + 12 * s, y - 44 * s, x - 12 * s, y - 44 * s]);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { key: STORM, notstruck: STORM, rod: STORM, pile: '#e8e0d0', volt: '#e8e0d0', gift: '#e8e0d0', smith: '#e4d8c4', motion: '#dfe6ee', lectures: '#2a3a2a', foil: '#e8e0d0', bulb: '#22243a', pearl: '#22243a' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'key') {
      cloud(c, 70, 110, 1); cloud(c, 170, 124, 0.8);
      kite(c, 128, 160, 1.4);
      nib(c, '#e8e8e8', 1.4); c.beginPath(); c.moveTo(128, 196); c.quadraticCurveTo(110, 236, 70, 290); c.stroke();
      key(c, 98, 246, 1.4);
      tag(c, 'June 1752', 110, 286);
    } else if (id === 'notstruck') {
      cloud(c, 110, 100, 1.2);
      kite(c, 150, 170, 1.1);
      nib(c, '#e8e8e8', 1.4); sline(c, 150, 198, 80, 262);
      key(c, 96, 240, 1.2);
      c.fillStyle = '#e8c8a0'; ell(c, 70, 262, 12, 8);
      nib(c, GOLD, 2.4); sline(c, 86, 252, 78, 258); sline(c, 88, 256, 80, 262); c.fillStyle = GOLD; circ(c, 84, 255, 3);
      tag(c, 'a spark', 140, 286);
    } else if (id === 'rod') {
      cloud(c, 100, 92, 1.1);
      bolt(c, 120, 110, 1.6);
      c.fillStyle = '#c8a878'; c.fillRect(60, 210, 110, 92); c.fillStyle = '#8a3a2a'; poly(c, [50, 212, 115, 170, 180, 212]);
      nib(c, '#d8d8d8', 3); sline(c, 115, 170, 115, 150); sline(c, 168, 210, 176, 210); sline(c, 176, 210, 176, 302);
      c.fillStyle = '#ffe890'; c.fillRect(80, 232, 22, 22); c.fillRect(128, 232, 22, 22);
      tag(c, 'on the roof', 110, 286);
    } else if (id === 'pile') {
      pile(c, 110, 250, 1.6, 12);
      nib(c, '#3a3a3a', 2); c.beginPath(); c.moveTo(82, 74 + 70); c.quadraticCurveTo(40, 120, 52, 240); c.stroke();
      tag(c, 'zinc and copper', 110, 84);
    } else if (id === 'volt') {
      /* a battery with its volts on it */
      c.fillStyle = '#2a2a2a'; c.beginPath(); GG.roundRect(c, 62, 110, 96, 160, 12); c.fill();
      c.fillStyle = '#c8a040'; c.fillRect(62, 110, 96, 50);
      c.fillStyle = '#8a8a8a'; c.fillRect(96, 98, 28, 12);
      c.font = '900 34px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff'; c.fillText('1.5 V', 110, 214);
      tag(c, 'V for volt', 110, 286);
    } else if (id === 'gift') {
      c.fillStyle = '#c84a4a'; c.fillRect(56, 196, 108, 80); c.fillStyle = GOLD; c.fillRect(104, 196, 12, 80); c.fillRect(56, 230, 108, 12);
      pile(c, 110, 186, 1, 10);
      tag(c, 'Milan, 1814', 110, 84);
    } else if (id === 'smith') {
      /* an anvil and hammer, and an open book */
      c.fillStyle = '#4a4a52'; poly(c, [40, 150, 120, 150, 120, 166, 96, 172, 100, 196, 60, 196, 66, 172, 40, 162]);
      c.fillStyle = '#6a4a2a'; c.fillRect(130, 128, 8, 46); c.fillStyle = '#5a5a62'; c.fillRect(120, 118, 28, 14);
      c.fillStyle = '#ffffff'; poly(c, [52, 226, 110, 236, 110, 280, 52, 270]); poly(c, [110, 236, 168, 226, 168, 270, 110, 280]);
      nib(c, '#b0a080', 1.5); for (i = 0; i < 3; i++) { sline(c, 60, 240 + i * 9, 102, 247 + i * 9); sline(c, 118, 247 + i * 9, 160, 240 + i * 9); }
      tag(c, 'then he bound books', 110, 84);
    } else if (id === 'motion') {
      rotor(c, 110, 250, 2, 0.8);
      nib(c, GOLD, 3); c.beginPath(); c.ellipse(110, 250, 46, 14, 0, 0.2, Math.PI * 1.6); c.stroke();
      c.fillStyle = GOLD; poly(c, [70, 236, 80, 246, 66, 248]);
      tag(c, 'round and round', 110, 84);
    } else if (id === 'lectures') {
      /* a lit candle on a table, and holly */
      c.fillStyle = '#6a4a2a'; c.fillRect(30, 250, 160, 52);
      c.fillStyle = '#f4f0e0'; c.fillRect(100, 170, 20, 80);
      c.fillStyle = 'rgba(255,220,120,0.35)'; circ(c, 110, 158, 26);
      c.fillStyle = GOLD; ell(c, 110, 158, 6, 12); c.fillStyle = '#ffffff'; ell(c, 110, 162, 2.4, 5);
      c.fillStyle = '#2a7a3a'; ell(c, 52, 244, 14, 6); ell(c, 70, 246, 14, 6); c.fillStyle = '#d83a3a'; circ(c, 60, 242, 4); circ(c, 66, 246, 4);
      tag(c, '19 series', 110, 84);
    } else if (id === 'foil') {
      horn(c, 100, 230, 1.6);
      tag(c, 'tin foil, 1877', 110, 84);
    } else if (id === 'bulb') {
      bulb(c, 110, 170, 2.6, 1);
      tag(c, 'over 13 hours', 110, 286);
    } else if (id === 'pearl') {
      /* a street of houses, their windows lit, and the power station */
      c.fillStyle = '#4a4a5a'; c.fillRect(30, 160, 70, 120); c.fillRect(120, 180, 60, 100);
      c.fillStyle = '#6a3a2a'; c.fillRect(138, 120, 14, 60);
      c.fillStyle = '#ffe890'; for (i = 0; i < 6; i++) c.fillRect(40 + (i % 2) * 30, 174 + Math.floor(i / 2) * 32, 18, 18);
      c.fillStyle = '#ffe890'; c.fillRect(130, 200, 14, 14); c.fillRect(156, 200, 14, 14);
      nib(c, '#8a8a8a', 2); sline(c, 100, 200, 120, 200);
      tag(c, 'New York, 1882', 110, 84);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1e1e2c';
  var IX = { franklin: 238, volta: 284, faraday: 330, edison: 376 }, IY = 86;
  var WX = { franklin: 222, volta: 310, faraday: 222, edison: 310 }, WY = { franklin: 140, volta: 140, faraday: 206, edison: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? t : 0, i;
    if (k === 'franklin') {
      c.fillStyle = STORM; c.fillRect(x, y, WW, WH);
      cloud(c, x + 24, y + 10, 0.5); cloud(c, x + 64, y + 8, 0.45);
      kite(c, x + 50 + Math.sin(f * 2) * 4, y + 30 + Math.cos(f * 1.6) * 3, 0.6);
      nib(c, '#e8e8e8', 1); sline(c, x + 50 + Math.sin(f * 2) * 4, y + 45, x + 18, y + WH);
      if (lit && (f * 3) % 2 < 0.4) bolt(c, x + 70, y + 14, 0.7);
    } else if (k === 'volta') {
      c.fillStyle = '#e8e0d0'; c.fillRect(x, y, WW, WH);
      pile(c, x + 30, y + 52, 0.7, 8);
      nib(c, '#3a3a3a', 1.6); c.beginPath(); c.moveTo(x + 30, y + 12); c.lineTo(x + 66, y + 12); c.lineTo(x + 66, y + 56); c.lineTo(x + 50, y + 56); c.stroke();
      if (lit) { c.fillStyle = GOLD; var p = (f * 0.8) % 1; for (i = 0; i < 3; i++) { var q = (p + i / 3) % 1, L = q * 90, px, py; if (L < 36) { px = x + 30 + L; py = y + 12; } else if (L < 80) { px = x + 66; py = y + 12 + L - 36; } else { px = x + 66 - (L - 80); py = y + 56; } circ(c, px, py, 2.4); } }
    } else if (k === 'faraday') {
      c.fillStyle = '#dfe6ee'; c.fillRect(x, y, WW, WH);
      rotor(c, x + WW / 2, y + 52, 0.8, lit ? f * 3 : 0.8);
    } else {
      c.fillStyle = '#22243a'; c.fillRect(x, y, WW, WH);
      bulb(c, x + WW / 2, y + 26, 1, lit ? 0.6 + 0.4 * Math.sin(f * 3) : 0);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-elecpioneers', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef0f6'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { franklin: 'a kite in a storm', volta: 'a pile of metal discs', faraday: 'a wire round a magnet', edison: 'a glowing bulb' };

  /* the key at the side: a little sign of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'franklin' ? STORM : k === 'edison' ? '#22243a' : '#e8e0d0'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'franklin') kite(c, x, y + 1, 0.45);
    else if (k === 'volta') pile(c, x, y + 8, 0.5, 6);
    else if (k === 'faraday') rotor(c, x, y + 10, 0.45, 0.8);
    else bulb(c, x, y - 2, 0.55, 0.7);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Whose is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.ElecPioneers = GG.dr.kit('elecpioneers', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'elecpioneers', pre: 'wz', per: PER_DAY, order: order, qs: QS, facts: GG.ELECPIONEERS_FACTS, next: 'nextCard',
    intro: 'Here are four people who found out about electricity, or put it to work, between 1752 and 1882.',
    q: 'Whose card is it?',
    run: 'Off to find out\u2026', more: 'And a question about electricity pioneers:',
    at: 'the electricity pioneers board'
  });
  GG.tableBase(SET, { label: ['PIONEERS', 'electricity pioneers board'], prompt: ['Tap to meet four electricity pioneers', 'Tap to look at today\u2019s pioneers cards'], spot: [257, 300, -1180, 14, true, 2], key: 'elecpioneers', pre: 'wz', hint: 'Near here there is an electricity pioneers board. Is each card about Franklin, Volta, Faraday or Edison?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a light bulb on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#22243a'; c.fillRect(-18, -46, 36, 30);
      bulb(c, 0, -34, 0.5, 0.8);
    }], draw: ['wz-stage', GG.dr.scene(SET, 'screen-elecpioneers', BG, '#eef0f6', '#f6f8fc', '#eef0f6', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
