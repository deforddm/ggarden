/* Guin's Garden - v1.326: Telegraph, telephone, radio or television?

   A messages board: on the left of the card, a picture about one of four
   ways of sending messages with electricity, like the first message in
   1844, the first words heard on a telephone, three dots across the
   Atlantic or a dummy's head lit by hot lamps; on the right, four windows,
   one for each, where the card's one lights up in gold (pulses run along
   the wire, a voice rings out, waves spread from a mast, a picture
   flickers on a screen). Each day three cards come up, one at a time, out
   of twelve, and she says which the card is about: the telegraph, the
   telephone, the radio or the television. The garden had circuits, bulbs
   and the power grid, but nothing about sending messages with electricity.
   Every fact was checked (December 2026):
   - Library of Congress, "What Hath God Wrought?" (Today in History, May
     24): the first message, "taken from the Bible, Numbers 23:23 and
     recorded on a paper tape", was "suggested to Morse by Annie Ellsworth,
     the young daughter of a friend", and sent over an experimental line
     from Washington to Baltimore; Morse Code is "an alphabet of electronic
     dashes and dots used to transmit telegraph messages"; "Western Union's
     completion of the first transcontinental telegraph line in October 1861
     doomed the Pony Express".
   - Library of Congress, Samuel Morse Papers, "Invention of the
     Telegraph": "What hath God wrought?", 24 May 1844, from Washington to
     Baltimore, a line of about forty miles.
   - Library of Congress, Alexander Graham Bell Family Papers, collection
     highlights: Bell's notebook entry of 10 March 1876 describes his
     successful experiment with the telephone, speaking to Thomas A. Watson
     in the next room: "Mr. Watson -- Come here -- I want to see you"; in
     1877 three lectures in Boston's Music Hall "illustrated by the actual
     transmission of speech and music from cities remote from Boston"; at
     the opening of the transcontinental line in 1915 Bell repeated "Mr.
     Watson, come here, I want you", and Watson replied that it would now
     take him a week to get there.
   - Museum of the History of Science, Oxford, "Atlantic crossing": on 12
     December 1901 Marconi's team "heard the three dots - the letter 'S' in
     Morse", sent from Poldhu in Cornwall to a receiving station at St
     John's in Newfoundland; the aerial wires at Signal Hill were raised by
     large linen kites with bamboo poles (one was blown away); many people
     believed the curve of the Earth made it impossible.
   - US Federal Communications Commission, "Celebrating 100 Years of
     Commercial Radio": KDKA in Pittsburgh "transmitted its first scheduled
     broadcast, airing the continuous live returns of the presidential
     election" between Warren G. Harding and James Cox, on 2 November 1920,
     and is "widely recognized as the first commercial radio station".
   - Science Museum Group, "John Logie Baird's test subject 'Stookie Bill'":
     a ventriloquist's dummy head; "The lights for the experiments were so
     hot Baird couldn't use a human for the tests".
   - Science Museum Group, Baird's experimental television receiver: the
     first demonstration of television, on 26 January 1926 at his rooms at
     22 Frith Street, Soho, to members of the Royal Institution and others;
     "a disc, perforated with 30 holes in a spiral", turning with the disc
     at the sending end, and a neon lamp.
   - US Census Bureau, "Philo Farnsworth and the Invention of Television":
     Farnsworth had the idea "still a teenager attending Rigby High School";
     on 7 September 1927 his image dissector sent "a single straight line
     drawn on a glass slide to a receiver in an adjacent room".
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.signals = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,24,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7635;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'telegraph', name: 'Telegraph', short: 'Telegraph', secret: 'Taps of code' },
    { id: 'telephone', name: 'Telephone', short: 'Telephone', secret: 'A voice on a wire' },
    { id: 'radio', name: 'Radio', short: 'Radio', secret: 'Sound with no wire' },
    { id: 'television', name: 'Television', short: 'Television', secret: 'Moving pictures' }
  ];
  var CARDS = [
    { id: 'annie', k: 'telegraph', name: 'Chosen by Annie', ask: 'In 1844 a young girl, Annie Ellsworth, chose the words of the first message sent along a 40-mile wire.',
      says: 'Telegraph! Samuel Morse sent her words from Washington to Baltimore on 24 May 1844.' },
    { id: 'dots', k: 'telegraph', name: 'Dots and dashes', ask: 'Messages went along it as an alphabet of short and long signals, invented by Samuel Morse.',
      says: 'Telegraph! Morse code is an alphabet of dots and dashes.' },
    { id: 'ponies', k: 'telegraph', name: 'Faster than ponies', ask: 'When its first line across America was finished in October 1861, it spelled the end of the Pony Express.',
      says: 'Telegraph! Messages along the wire beat riders carrying letters on horseback.' },
    { id: 'watson', k: 'telephone', name: 'Come here, Watson', ask: 'On 10 March 1876 an inventor spoke to his helper in the next room: Mr. Watson, come here, I want to see you.',
      says: 'Telephone! Alexander Graham Bell wrote those words in his notebook.' },
    { id: 'music', k: 'telephone', name: 'Music from afar', ask: 'In 1877, at talks in a Boston music hall, speech and music were sent in from other cities far away.',
      says: 'Telephone! Bell showed it off to crowds in Boston in 1877.' },
    { id: 'week', k: 'telephone', name: 'A week to get there', ask: 'In 1915, when a line across America opened, Bell said: Mr. Watson, come here. Watson said it would take a week.',
      says: 'Telephone! By 1915 a call could cross the whole country.' },
    { id: 'letters', k: 'radio', name: 'The letter S, 1901', ask: 'In December 1901 three dots, the letter S, crossed the Atlantic from Cornwall to Newfoundland through the air.',
      says: 'Radio! Guglielmo Marconi heard the three dots on 12 December 1901.' },
    { id: 'kite', k: 'radio', name: 'Held up by a kite', ask: 'To catch the signal from across the ocean, the aerial wire was lifted high into the sky by a big linen kite.',
      says: 'Radio! Marconi\u2019s kites held his aerial over Signal Hill in Newfoundland.' },
    { id: 'vote', k: 'radio', name: 'Election night 1920', ask: 'In Pittsburgh in November 1920, the first scheduled broadcast told listeners who was winning an election.',
      says: 'Radio! KDKA is widely called the first commercial radio station.' },
    { id: 'stookie', k: 'television', name: 'Stookie Bill', ask: 'The lamps were so hot that the inventor tried out his pictures on a ventriloquist\u2019s dummy head instead of a person.',
      says: 'Television! John Logie Baird\u2019s dummy was called Stookie Bill.' },
    { id: 'disc', k: 'television', name: 'A spinning disc', ask: 'In London in January 1926, a spinning disc with 30 holes and a glowing neon lamp made the first faces seen this way.',
      says: 'Television! John Logie Baird showed it on 26 January 1926.' },
    { id: 'line', k: 'television', name: 'A single line', ask: 'An inventor had the idea at school. On 7 September 1927 it sent its first picture, one straight line, to the next room.',
      says: 'Television! Philo Farnsworth\u2019s first picture was a line on glass.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'annie', q: 'Who chose the words of the first message Samuel Morse sent in 1844?',
      opts: ['Annie Ellsworth, a friend\u2019s daughter', 'Queen Victoria', 'Thomas Edison'], right: 0,
      why: 'The words, from the Bible, were chosen by Annie Ellsworth, the young daughter of a friend of Morse.' },
    { id: 'miles', q: 'About how long was the first line, from Washington to Baltimore?',
      opts: ['40 miles', '4 miles', '400 miles'], right: 0,
      why: 'The first line ran about forty miles, from Washington to Baltimore.' },
    { id: 'watson', q: 'What did Bell say to Watson on 10 March 1876?',
      opts: ['Mr. Watson, come here, I want to see you', 'Hello, can you hear me?', 'What hath God wrought?'], right: 0,
      why: 'Bell\u2019s notebook says he called Watson from the next room: come here, I want to see you.' },
    { id: 'three', q: 'What did Marconi hear across the Atlantic in December 1901?',
      opts: ['Three dots, the letter S', 'A song', 'A spoken hello'], right: 0,
      why: 'He heard three dots, the letter S in Morse code, sent from Cornwall to Newfoundland.' },
    { id: 'kite', q: 'What held up Marconi\u2019s aerial wire at Signal Hill?',
      opts: ['A kite', 'A tall church tower', 'The mast of a ship'], right: 0,
      why: 'Large linen kites lifted the aerial wire high into the sky. One blew away.' },
    { id: 'hot', q: 'Why did John Logie Baird try out his pictures on a dummy\u2019s head?',
      opts: ['His lamps were too hot for a person', 'Nobody could sit still', 'It had a funny hat'], right: 0,
      why: 'The lamps for his tests were so hot that he could not use a person, so he used Stookie Bill.' },
    { id: 'line', q: 'What was the first picture Philo Farnsworth sent, in 1927?',
      opts: ['A straight line', 'A smiling face on a card', 'The Moon at night'], right: 0,
      why: 'His first picture was a single straight line, drawn on glass and sent to the next room.' },
    { id: 'vote', q: 'What did KDKA in Pittsburgh broadcast on 2 November 1920?',
      opts: ['Election results', 'A brass band concert', 'A spelling contest'], right: 0,
      why: 'Its first scheduled broadcast gave the results of the election between Warren G. Harding and James Cox.' }
  ];
  GG.SIGNALS_FACTS = [
    'Samuel Morse sent the first message on his telegraph line, What hath God wrought?, about forty miles from Washington to Baltimore on 24 May 1844.',
    'The words of the first telegraph message came from the Bible. They were chosen by Annie Ellsworth, the young daughter of a friend of Samuel Morse.',
    'Morse code is an alphabet of short and long signals, dots and dashes, used to send telegraph messages.',
    'When the first telegraph line across America was finished in October 1861, it spelled the end of the Pony Express, whose riders carried letters on horseback.',
    'On 10 March 1876 Alexander Graham Bell wrote in his notebook that he had spoken by telephone to Thomas Watson in the next room: Mr. Watson, come here, I want to see you.',
    'In 1915, when the telephone line across America opened, Bell said to Watson again: Mr. Watson, come here, I want you. Watson answered that it would now take him a week.',
    'On 12 December 1901 Guglielmo Marconi heard three dots, the letter S in Morse code, sent by radio across the Atlantic from Poldhu in Cornwall to St John\u2019s in Newfoundland.',
    'Many people thought the curve of the Earth would stop a radio signal from crossing the Atlantic. Marconi\u2019s aerial was held up by a kite.',
    'KDKA in Pittsburgh made its first scheduled broadcast on 2 November 1920, the results of the election between Warren G. Harding and James Cox. It is widely recognised as the first commercial radio station.',
    'John Logie Baird first showed television on 26 January 1926, in his rooms in Soho, London. His receiver had a spinning disc with 30 holes in a spiral and a neon lamp.',
    'Baird tried out his pictures on a ventriloquist\u2019s dummy head called Stookie Bill, because his lamps were too hot for a person.',
    'Philo Farnsworth had his idea for television as a teenager at school. On 7 September 1927 his camera sent a straight line drawn on glass to the next room.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SKY = '#cfe4f2', WOOD = '#8a5a34', WOOD2 = '#5a3a22', BRASS = '#c8a24a', WIRE = '#2a2a2a', GRASS = '#7aaa5a', SEA = '#3a7ab0', PAPER = '#f4ecd8';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = '#2a2234'; c.fillText(txt, x, y);
  }
  /* a strip of paper tape with dots and dashes on it */
  function tape(c, x, y, w, marks) {
    c.fillStyle = PAPER; c.fillRect(x, y, w, 16);
    c.fillStyle = '#2a2234'; var px = x + 8;
    for (var i = 0; i < marks.length && px < x + w - 8; i++) {
      if (marks[i] === '.') { circ(c, px + 2, y + 8, 2.6); px += 10; }
      else if (marks[i] === '-') { c.fillRect(px, y + 6, 14, 4); px += 20; }
      else px += 10;
    }
  }
  /* a telegraph pole, its cross-arm at y */
  function pole(c, x, y, h) { c.fillStyle = WOOD2; c.fillRect(x - 3, y, 6, h); c.fillRect(x - 14, y + 4, 28, 4); }
  /* a man, standing or sitting, facing right (d = 1) or left (d = -1) */
  function person(c, x, y, d, col) {
    c.fillStyle = col || '#3a4a6a'; c.fillRect(x - 9, y - 30, 18, 30);
    c.fillStyle = '#f0c8a0'; circ(c, x, y - 40, 9);
    c.fillStyle = '#4a3020'; c.fillRect(x - 9, y - 50, 18, 6);
    c.fillStyle = '#2a2234'; circ(c, x + d * 4, y - 41, 1.5);
  }
  /* a musical note, drawn */
  function note(c, x, y, col) { c.fillStyle = col || '#2a2234'; ell(c, x, y, 5, 4); c.fillRect(x + 3, y - 18, 2, 18); c.fillRect(x + 3, y - 18, 8, 3); }
  /* a candlestick telephone */
  function phone(c, x, y, s) {
    c.fillStyle = '#2a2a2a'; ell(c, x, y, 12 * s, 4 * s); c.fillRect(x - 3 * s, y - 34 * s, 6 * s, 34 * s);
    ell(c, x, y - 36 * s, 8 * s, 6 * s);
    c.fillRect(x + 6 * s, y - 28 * s, 10 * s, 3 * s); c.fillRect(x + 14 * s, y - 32 * s, 4 * s, 12 * s);
  }
  /* an old radio set: a wooden box with a dial and a speaker cloth */
  function radioSet(c, x, y, w, h) {
    c.fillStyle = WOOD; c.fillRect(x, y, w, h);
    c.fillStyle = '#d8c898'; c.fillRect(x + 6, y + 6, w * 0.5, h - 12);
    nib(c, '#a89868', 1.5); for (var i = 1; i < 4; i++) sline(c, x + 8, y + 6 + i * (h - 12) / 4, x + 4 + w * 0.5, y + 6 + i * (h - 12) / 4);
    c.fillStyle = BRASS; circ(c, x + w * 0.78, y + h * 0.4, Math.min(w, h) * 0.14);
    c.fillStyle = '#2a2234'; circ(c, x + w * 0.78, y + h * 0.78, 3);
  }
  /* an old television set: a box with a small round-cornered screen */
  function tvSet(c, x, y, w, h, glow) {
    c.fillStyle = WOOD; c.fillRect(x, y, w, h);
    c.fillStyle = glow || '#3a4a4a'; c.fillRect(x + 8, y + 8, w * 0.66, h - 16);
    c.fillStyle = BRASS; circ(c, x + w * 0.86, y + h * 0.35, 4); circ(c, x + w * 0.86, y + h * 0.65, 4);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { annie: SKY, dots: '#e8dcc8', ponies: '#f2dcb0', watson: '#e4dcc8', music: '#3a2a3a', week: '#d8e8f4', letters: '#a8c8e4', kite: '#bcd8ec', vote: '#e8dcc8', stookie: '#2a2228', disc: '#2a2a34', line: '#2a3034' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'annie') {
      /* a girl with a slip of paper, poles and a wire running off into the distance */
      c.fillStyle = GRASS; c.fillRect(18, 230, 184, 72);
      pole(c, 40, 120, 112); pole(c, 120, 140, 92); pole(c, 180, 156, 76);
      nib(c, WIRE, 1.5); c.beginPath(); c.moveTo(18, 126); c.quadraticCurveTo(29, 132, 40, 126); c.quadraticCurveTo(80, 140, 120, 146); c.quadraticCurveTo(150, 154, 180, 162); c.lineTo(202, 166); c.stroke();
      c.fillStyle = '#c85a7a'; poly(c, [70, 274, 96, 274, 90, 240, 76, 240]);
      c.fillStyle = '#f0c8a0'; circ(c, 83, 230, 9);
      c.fillStyle = '#8a5a2a'; ell(c, 83, 224, 10, 6); c.fillRect(73, 224, 4, 14); c.fillRect(89, 224, 4, 14);
      c.fillStyle = PAPER; c.fillRect(96, 244, 26, 18); nib(c, '#8a8070', 1.2); sline(c, 100, 250, 118, 250); sline(c, 100, 256, 114, 256);
      c.fillStyle = '#f0c8a0'; circ(c, 95, 252, 3);
      tag(c, 'May 1844', 110, 80);
    } else if (id === 'dots') {
      /* a brass sending key on a wooden base, and a tape of dots and dashes */
      c.fillStyle = WOOD; c.fillRect(40, 190, 140, 26);
      c.fillStyle = WOOD2; c.fillRect(40, 214, 140, 6);
      c.fillStyle = BRASS; poly(c, [56, 186, 160, 170, 162, 178, 58, 192]);
      circ(c, 66, 186, 7);
      c.fillStyle = '#2a2234'; ell(c, 160, 168, 11, 6);
      c.fillStyle = '#3a3a3a'; c.fillRect(150, 178, 4, 12);
      tape(c, 18, 96, 184, '.-..-...-.-');
      tag(c, 'short and long', 110, 268);
    } else if (id === 'ponies') {
      /* a rider on a galloping horse, with poles and a wire racing past overhead */
      c.fillStyle = '#d8b878'; c.fillRect(18, 236, 184, 66);
      pole(c, 50, 100, 140); pole(c, 170, 100, 140);
      nib(c, WIRE, 1.5); c.beginPath(); c.moveTo(18, 108); c.quadraticCurveTo(50, 112, 50, 106); c.quadraticCurveTo(110, 122, 170, 106); c.lineTo(202, 108); c.stroke();
      c.fillStyle = GOLD; for (i = 0; i < 3; i++) circ(c, 96 + i * 18, 116 - (i === 1 ? 2 : 0), 3.5);
      c.fillStyle = '#7a4a2a'; ell(c, 110, 214, 34, 14);
      c.fillRect(138, 186, 10, 28); ell(c, 150, 186, 12, 7);
      nib(c, '#7a4a2a', 5); sline(c, 86, 222, 72, 244); sline(c, 96, 224, 100, 246); sline(c, 124, 224, 132, 246); sline(c, 134, 222, 150, 240);
      nib(c, '#3a2a1a', 3); c.beginPath(); c.moveTo(78, 208); c.quadraticCurveTo(64, 204, 60, 214); c.stroke();
      c.fillStyle = '#b85a3a'; c.fillRect(102, 180, 14, 24);
      c.fillStyle = '#f0c8a0'; circ(c, 110, 172, 7);
      c.fillStyle = '#6a4a2a'; c.fillRect(100, 164, 20, 4); c.fillRect(104, 158, 12, 7);
      tag(c, 'October 1861', 110, 278);
    } else if (id === 'watson') {
      /* two rooms side by side: one man speaks into the instrument, a wire runs through the wall to the other, who listens */
      c.fillStyle = '#b8a888'; c.fillRect(106, 54, 8, 248);
      c.fillStyle = '#8a7a5a'; c.fillRect(18, 262, 184, 40);
      person(c, 52, 262, 1, '#3a4a6a');
      c.fillStyle = '#2a2a2a'; poly(c, [64, 212, 64, 232, 80, 225, 80, 219]); c.fillRect(80, 219, 10, 6);
      person(c, 170, 262, -1, '#6a4a3a');
      c.fillStyle = '#2a2a2a'; ell(c, 152, 222, 6, 8);
      nib(c, WIRE, 2); c.beginPath(); c.moveTo(90, 222); c.lineTo(100, 250); c.lineTo(126, 250); c.lineTo(146, 224); c.stroke();
      nib(c, GOLD, 2); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(140, 222, 8 + i * 6, Math.PI * 0.7, Math.PI * 1.3); c.stroke(); }
      tag(c, 'March 1876', 110, 84);
    } else if (id === 'music') {
      /* a stage in a hall, with music and words pouring out of an instrument on a stand */
      c.fillStyle = '#8a3a3a'; c.fillRect(18, 54, 30, 248); c.fillRect(172, 54, 30, 248);
      c.fillStyle = '#8a6a4a'; c.fillRect(18, 236, 184, 66);
      c.fillStyle = '#5a3a2a'; c.fillRect(104, 196, 12, 40);
      c.fillStyle = '#2a2a2a'; poly(c, [94, 196, 126, 196, 120, 170, 100, 170]);
      c.fillStyle = '#1a1a1a'; ell(c, 110, 170, 16, 6);
      note(c, 76, 140, GOLD); note(c, 140, 128, '#ffffff'); note(c, 104, 108, GOLD);
      c.fillStyle = 'rgba(0,0,0,0.5)'; for (i = 0; i < 7; i++) circ(c, 30 + i * 27, 288, 9);
      tag(c, 'Boston, 1877', 110, 76);
    } else if (id === 'week') {
      /* a long line on poles from coast to coast, with a calendar of seven days */
      c.fillStyle = '#9ac07a'; poly(c, [18, 150, 60, 130, 120, 136, 170, 126, 202, 140, 202, 232, 160, 246, 100, 240, 40, 250, 18, 236]);
      c.fillStyle = '#2a2234'; circ(c, 186, 160, 5); circ(c, 32, 198, 5);
      nib(c, WIRE, 2); c.beginPath(); c.moveTo(186, 160); c.quadraticCurveTo(110, 150, 32, 198); c.stroke();
      c.fillStyle = '#ffffff'; c.fillRect(66, 258, 88, 34);
      c.fillStyle = '#c84a3a'; c.fillRect(66, 258, 88, 8);
      c.fillStyle = '#2a2234'; for (i = 0; i < 7; i++) c.fillRect(70 + i * 12, 272, 8, 8);
      tag(c, '1915', 110, 84);
    } else if (id === 'letters') {
      /* the Atlantic between two coasts, three dots crossing it through the air */
      c.fillStyle = SEA; c.fillRect(18, 200, 184, 102);
      c.fillStyle = '#7aa05a'; poly(c, [18, 200, 18, 150, 44, 160, 56, 200]); poly(c, [202, 200, 202, 140, 172, 156, 164, 200]);
      c.fillStyle = '#5a5a5a'; c.fillRect(184, 104, 4, 50); c.fillRect(32, 116, 4, 40);
      nib(c, 'rgba(255,255,255,0.7)', 2); c.beginPath(); c.moveTo(186, 106); c.quadraticCurveTo(110, 40, 34, 118); c.stroke();
      c.fillStyle = GOLD; circ(c, 90, 80, 6); circ(c, 110, 76, 6); circ(c, 130, 80, 6);
      tag(c, '3 dots = S', 110, 250);
    } else if (id === 'kite') {
      /* a big kite high over a hill, its wire running down to a hut */
      c.fillStyle = '#6a9a4a'; poly(c, [18, 302, 18, 250, 80, 214, 150, 232, 202, 260, 202, 302]);
      c.fillStyle = '#c8b898'; c.fillRect(70, 212, 34, 22); c.fillStyle = '#8a4a3a'; poly(c, [66, 212, 108, 212, 87, 198]);
      c.fillStyle = '#f0e8d0'; poly(c, [150, 76, 176, 104, 150, 140, 124, 104]);
      nib(c, '#a08a5a', 2); sline(c, 150, 76, 150, 140); sline(c, 124, 104, 176, 104);
      nib(c, WIRE, 1.5); c.beginPath(); c.moveTo(150, 140); c.quadraticCurveTo(110, 170, 96, 212); c.stroke();
      nib(c, '#c84a3a', 2); c.beginPath(); c.moveTo(150, 140); c.quadraticCurveTo(160, 160, 150, 176); c.stroke();
      tag(c, 'Signal Hill', 70, 84);
    } else if (id === 'vote') {
      /* a family's radio set on a table, with a ballot box beside it */
      c.fillStyle = '#a87a4a'; c.fillRect(18, 226, 184, 76);
      radioSet(c, 36, 160, 92, 66);
      c.fillStyle = '#e8e0d0'; c.fillRect(140, 182, 48, 44);
      c.fillStyle = '#2a2234'; c.fillRect(152, 182, 24, 4);
      c.fillStyle = '#ffffff'; poly(c, [156, 176, 172, 172, 174, 184, 158, 186]);
      nib(c, GOLD, 2); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(82, 150, 10 + i * 8, Math.PI * 1.2, Math.PI * 1.8); c.stroke(); }
      tag(c, 'November 1920', 110, 84);
    } else if (id === 'stookie') {
      /* a dummy's head, lit by two bright, hot lamps */
      c.fillStyle = 'rgba(255,230,140,0.25)'; poly(c, [40, 80, 70, 80, 120, 230, 60, 250]); poly(c, [180, 80, 150, 80, 100, 230, 160, 250]);
      c.fillStyle = '#c8c8c8'; c.fillRect(36, 64, 38, 18); c.fillRect(146, 64, 38, 18);
      c.fillStyle = '#fff4b8'; ell(c, 55, 84, 14, 5); ell(c, 165, 84, 14, 5);
      c.fillStyle = '#e8c8a8'; ell(c, 110, 196, 32, 38);
      c.fillStyle = '#6a4a2a'; ell(c, 110, 164, 30, 12);
      c.fillStyle = '#2a2234'; circ(c, 98, 192, 4); circ(c, 122, 192, 4);
      c.fillStyle = '#c84a5a'; c.fillRect(100, 214, 20, 4);
      nib(c, '#8a6a5a', 2); sline(c, 98, 216, 98, 228); sline(c, 122, 216, 122, 228);
      c.fillStyle = '#5a4a5a'; c.fillRect(90, 232, 40, 30);
      tag(c, 'too hot for people', 110, 282);
    } else if (id === 'disc') {
      /* a big spinning disc with holes in a spiral, a pink-orange glow behind */
      c.fillStyle = 'rgba(255,140,90,0.5)'; circ(c, 150, 120, 24);
      c.fillStyle = '#b8b8c0'; circ(c, 104, 176, 74);
      c.fillStyle = '#7a7a84'; circ(c, 104, 176, 8);
      c.fillStyle = '#2a2a34';
      for (i = 0; i < 30; i++) { var a = i * TAU / 30 - Math.PI / 2, r = 66 - i * 0.9; circ(c, 104 + Math.cos(a) * r, 176 + Math.sin(a) * r, 2.4); }
      nib(c, GOLD, 2.5); c.beginPath(); c.arc(104, 176, 82, -0.4, 0.4); c.stroke();
      tag(c, '30 holes', 110, 282);
    } else if (id === 'line') {
      /* a glass slide with a line on it, and the same line on a little screen in the next room */
      c.fillStyle = '#3a4448'; c.fillRect(106, 54, 8, 248);
      c.fillStyle = 'rgba(200,230,240,0.5)'; c.fillRect(34, 150, 56, 40);
      nib(c, '#ffffff', 3); sline(c, 40, 170, 84, 170);
      tvSet(c, 128, 132, 66, 60, '#1a2a2a');
      nib(c, '#cfe8f0', 3); sline(c, 142, 162, 166, 162);
      tag(c, 'September 1927', 110, 270);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1e1828';
  var IX = { telegraph: 238, telephone: 284, radio: 330, television: 376 }, IY = 86;
  var WX = { telegraph: 222, telephone: 310, radio: 222, television: 310 }, WY = { telegraph: 140, telephone: 140, radio: 206, television: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    c.fillStyle = '#e8e0d0'; c.fillRect(x, y, WW, WH);
    var f = lit ? t : 0, i;
    if (k === 'telegraph') {
      /* a key, a wire to a pole, and pulses running along it */
      c.fillStyle = WOOD; c.fillRect(x + 6, y + 44, 30, 8);
      c.fillStyle = BRASS; c.fillRect(x + 8, y + 38 + (lit ? (Math.sin(f * 9) > 0.3 ? 2 : 0) : 0), 26, 4);
      c.fillStyle = WOOD2; c.fillRect(x + 66, y + 8, 4, WH);
      nib(c, WIRE, 1.5); sline(c, x + 34, y + 44, x + 44, y + 14); sline(c, x + 44, y + 14, x + WW, y + 12);
      if (lit) { c.fillStyle = GOLD; for (i = 0; i < 3; i++) { var p = ((f * 0.8 + i / 3) % 1); circ(c, x + 44 + p * 40, y + 14 - p * 2, i === 1 ? 3 : 2.2); } }
    } else if (k === 'telephone') {
      phone(c, x + 30, y + 54, 1);
      if (lit) { nib(c, GOLD, 2); for (i = 0; i < 3; i++) { var r = 10 + ((f * 18 + i * 8) % 24); c.globalAlpha *= 1; c.beginPath(); c.arc(x + 30, y + 18, r, -0.5, 0.5); c.stroke(); } }
      else { nib(c, '#8a8070', 2); c.beginPath(); c.arc(x + 30, y + 18, 16, -0.5, 0.5); c.stroke(); }
    } else if (k === 'radio') {
      /* a tall mast with waves spreading from its top */
      nib(c, '#5a5a5a', 3); sline(c, x + 20, y + WH, x + 20, y + 10);
      nib(c, '#5a5a5a', 1.5); sline(c, x + 8, y + WH, x + 20, y + 22); sline(c, x + 32, y + WH, x + 20, y + 22);
      c.fillStyle = '#c84a3a'; circ(c, x + 20, y + 10, 3);
      nib(c, lit ? GOLD : '#8a8070', 2);
      for (i = 0; i < 3; i++) { var rr = 10 + ((lit ? f * 20 : 0) + i * 14) % 42; c.beginPath(); c.arc(x + 20, y + 10, rr, -0.6, 0.6); c.stroke(); }
    } else {
      /* a little set whose screen flickers with a face */
      var g = lit ? 0.55 + 0.25 * Math.sin(f * 7) : 0.3;
      tvSet(c, x + 14, y + 8, 56, 46, 'rgba(255,150,100,' + g.toFixed(2) + ')');
      if (lit) { c.fillStyle = 'rgba(60,30,20,0.6)'; ell(c, x + 32, y + 30, 7, 9); }
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-signals', BG, 0.6, function (e2) {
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
    c.fillStyle = '#f2eef6'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { telegraph: 'clicks along a wire', telephone: 'talk along a wire', radio: 'sound through the air', television: 'pictures to watch' };

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.fillStyle = '#e8e0d0'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'telegraph') { c.fillStyle = WOOD; c.fillRect(x - 11, y + 3, 22, 6); c.fillStyle = BRASS; c.fillRect(x - 10, y - 1, 18, 3); c.fillStyle = '#2a2234'; circ(c, x + 8, y - 2, 3); c.fillRect(x - 9, y - 10, 4, 3); c.fillRect(x - 3, y - 10, 8, 3); }
    else if (k === 'telephone') phone(c, x - 2, y + 12, 0.62);
    else if (k === 'radio') { nib(c, '#5a5a5a', 2); sline(c, x - 4, y + 15, x - 4, y - 6); nib(c, '#8a6a3a', 1.6); for (var j = 0; j < 2; j++) { c.beginPath(); c.arc(x - 4, y - 6, 6 + j * 6, -0.7, 0.7); c.stroke(); } }
    else tvSet(c, x - 10, y - 8, 20, 16, 'rgba(255,150,100,0.8)');
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Signals = GG.dr.kit('signals', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'signals', pre: 'zq', per: PER_DAY, order: order, qs: QS, facts: GG.SIGNALS_FACTS, next: 'nextCard',
    intro: 'Electricity can carry messages: as clicks of code, as a voice, as sound through the air or as moving pictures. Here are the four first ways it did.',
    q: 'Which way of sending messages is the card about?',
    run: 'Listen for the signal\u2026', more: 'And a question about sending messages:',
    at: 'the messages board'
  });
  GG.tableBase(SET, { label: ['MESSAGES', 'messages board'], prompt: ['Tap to look at four ways to send messages', 'Tap to look at today\u2019s messages cards'], spot: [253, 1180, -300, 14, true, 2], key: 'signals', pre: 'zq', hint: 'Near here there is a messages board. Is each card about the telegraph, the telephone, the radio or the television?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a telegraph pole and its wire. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#e8e0d0'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = WOOD2; c.fillRect(-2, -44, 4, 28); c.fillRect(-10, -42, 20, 3);
      c.fillStyle = WIRE; c.fillRect(-18, -38, 36, 1.5);
      c.fillStyle = GOLD; circ(c, -10, -37, 2); circ(c, 8, -37, 2);
    }], draw: ['zq-stage', GG.dr.scene(SET, 'screen-signals', BG, '#f2eef6', '#faf6fc', '#f2eef6', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
