/* Guin's Garden - v1.407: Sitar, didgeridoo, bagpipes or steelpan?

   A world instruments board, four instruments from around the world: on
   the left of the card, a picture of something about one of them: the
   sitar (a plucked stringed instrument from the Indian subcontinent, with
   18 to 21 strings, of which only 6 or 7 are played, the rest ringing in
   sympathy; its hollow body is a calabash gourd; Ravi Shankar made it
   known round the world, and George Harrison played it on Beatles songs),
   the didgeridoo (a wind instrument like a straight wooden trumpet, 1 to
   3 m long, made by Aboriginal peoples of northern Australia at least
   1,000 years ago; its players buzz their lips to make a drone, and good
   players use circular breathing, breathing in through the nose while
   pushing out air stored in the cheeks; one of its own names is yidaki),
   bagpipes (a woodwind instrument whose reeds are fed from a bag of air,
   with a chanter that plays the tune and drones that each sound one
   steady note; the Great Highland bagpipe of Scotland is well known, but
   they have been played for centuries across Europe, North Africa and
   West Asia) or the steelpan (a percussion instrument from Trinidad and
   Tobago, made from steel oil drums since about 1947, named the country's
   national instrument in 1992; the bigger a note's patch, the lower its
   note, and it is played with rubber-tipped sticks); on the right, four
   little windows, where the card's one lights up in gold and comes to
   life: a pick plucks a sitar's string and the strings under it ring
   along, sound rolls steadily out of a didgeridoo, a bagpipe's bag fills
   with air and its drones sound, and sticks strike a steelpan's notes in
   turn. Each day three cards come up, one at a time, out of twelve, and
   she says which it is. The sound boards have the orchestra, notes,
   loudness and electric instruments, but none on these four.
   Checked (December 2026):
   - Wikipedia, Sitar: a plucked stringed instrument from the Indian
     subcontinent, used in Hindustani classical music; it can have 18, 19,
     20 or 21 strings, 6 or 7 of them played over curved, raised, movable
     frets, the rest sympathetic strings resonating in sympathy; calabash
     gourds for its resonating chambers; plucked with a metal pick called a
     mizraab; known round the world through Ravi Shankar; George Harrison
     played it on Beatles songs; the earliest mention of it is from 1739.
   - Wikipedia, Didgeridoo: a wind instrument similar in form to a straight
     trumpet but made of wood, 1 to 3 m long; developed by Aboriginal
     peoples of northern Australia at least 1,000 years ago; played by
     vibrating the lips to make a drone, and with circular breathing for
     more advanced playing; the name is not from an Aboriginal language
     and is thought to copy its sound; yidaki is one of its own names.
   - Wikipedia, Circular breathing: breathing in through the nose while
     pushing air out through the mouth using air stored in the cheeks.
   - Wikipedia, Bagpipes: a woodwind instrument using enclosed reeds fed
     from a constant reservoir of air in a bag, so the sound stays even;
     the chanter is the melody pipe, and each drone gives a constant note;
     air is mostly blown in through a blowpipe, and bellows came in the
     16th or 17th century; the Scottish Great Highland bagpipe is well
     known, but people have played bagpipes for centuries across Europe,
     North Africa and West Asia; the Irish have the uilleann pipes.
   - Wikipedia, Steelpan: a pitched percussion instrument from Trinidad and
     Tobago, which developed there in the 1930s and 1940s, made from 55
     gallon oil drums from around 1947; declared the national instrument in
     1992; a note's size matches its pitch, larger for lower notes; tuned
     with hammers; played with a pair of sticks tipped with rubber; the
     first all-steel band, Alexander's Ragtime Band, in 1939; a player is a
     pannist.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.worldinstruments = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(62,42,58,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10065;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'sit', name: 'Sitar', short: 'Sitar', secret: 'Plucked, with a gourd' },
    { id: 'did', name: 'Didgeridoo', short: 'Didgeridoo', secret: 'Lips buzz in a tube' },
    { id: 'bag', name: 'Bagpipes', short: 'Bagpipes', secret: 'Pipes fed by a bag' },
    { id: 'stp', name: 'Steelpan', short: 'Steelpan', secret: 'Tuned steel notes' }
  ];
  var CARDS = [
    { id: 'strings21', k: 'sit', name: 'Up to 21 strings', ask: 'It can have 18, 19, 20 or 21 strings, but only 6 or 7 of them are plucked.',
      says: 'Sitar! The other strings ring along by themselves.' },
    { id: 'gourd', k: 'sit', name: 'A gourd body', ask: 'Its round, hollow body is made from a dried calabash gourd.',
      says: 'Sitar! The hollow gourd helps its sound ring out.' },
    { id: 'beatles', k: 'sit', name: 'On Beatles songs', ask: 'George Harrison played it on some of the Beatles\u2019 songs.',
      says: 'Sitar! Ravi Shankar made it known around the world.' },
    { id: 'thousand', k: 'did', name: 'At least 1,000 years', ask: 'Aboriginal peoples of northern Australia made it at least 1,000 years ago.',
      says: 'Didgeridoo! One of its own names is yidaki.' },
    { id: 'trumpet', k: 'did', name: 'A wooden trumpet', ask: 'It is a long wooden tube, 1 to 3 metres long, a bit like a straight trumpet.',
      says: 'Didgeridoo! Its sound is a deep, steady drone.' },
    { id: 'circle', k: 'did', name: 'Circular breathing', ask: 'Good players breathe in through the nose while still blowing out, so its sound never stops.',
      says: 'Didgeridoo! Air kept in the cheeks keeps the sound going.' },
    { id: 'bagair', k: 'bag', name: 'A bag of air', ask: 'Air is blown into a bag, which keeps a steady flow going to its pipes.',
      says: 'Bagpipes! The bag keeps the sound smooth and even.' },
    { id: 'drones', k: 'bag', name: 'Steady drones', ask: 'Besides the pipe that plays the tune, it has pipes called drones that each sound one steady note.',
      says: 'Bagpipes! The pipe that plays the tune is called the chanter.' },
    { id: 'highland', k: 'bag', name: 'Highland pipes', ask: 'The Great Highland kind from Scotland is well known, but people have played them across Europe, North Africa and West Asia.',
      says: 'Bagpipes! Ireland has its own kind, the uilleann pipes.' },
    { id: 'drums', k: 'stp', name: 'From oil drums', ask: 'Since about 1947 it has been made from big steel oil drums.',
      says: 'Steelpan! Its tuners shape its notes with hammers.' },
    { id: 'n1992', k: 'stp', name: 'Named in 1992', ask: 'In 1992 it was named the national instrument of Trinidad and Tobago.',
      says: 'Steelpan! It grew up there in the 1930s and 1940s.' },
    { id: 'bigger', k: 'stp', name: 'Bigger is lower', ask: 'Each of its notes is a patch of shaped metal, and the bigger the patch, the lower the note.',
      says: 'Steelpan! It is played with sticks tipped with rubber.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'sitq', q: 'How many strings can a sitar have?',
      opts: ['Up to 21', 'Only 2', 'Exactly 100'], right: 0,
      why: 'A sitar can have 18, 19, 20 or 21 strings, though only 6 or 7 are plucked.' },
    { id: 'gourdq', q: 'What is the round body of a sitar made from?',
      opts: ['A calabash gourd', 'A coconut shell', 'A tin can'], right: 0,
      why: 'Its round, hollow body is made from a dried calabash gourd.' },
    { id: 'didq', q: 'Who first made the didgeridoo?',
      opts: ['Aboriginal peoples of northern Australia', 'Sailors from Spain', 'Monks in Tibet'], right: 0,
      why: 'Aboriginal peoples of northern Australia made the didgeridoo at least 1,000 years ago.' },
    { id: 'breathq', q: 'What do good didgeridoo players do so that the sound never stops?',
      opts: ['Circular breathing', 'Hold their breath for a minute', 'Sing'], right: 0,
      why: 'With circular breathing, they breathe in through the nose while pushing out air kept in their cheeks.' },
    { id: 'droneq', q: 'What are the bagpipe pipes that each sound one steady note called?',
      opts: ['Drones', 'Chanters', 'Bellows'], right: 0,
      why: 'The drones each sound one steady note, while the chanter plays the tune.' },
    { id: 'bagq', q: 'What does the bag of a set of bagpipes hold?',
      opts: ['Air', 'Water', 'Sand'], right: 0,
      why: 'The bag holds air, which keeps a steady flow going to the pipes.' },
    { id: 'trinq', q: 'The steelpan is the national instrument of which country?',
      opts: ['Trinidad and Tobago', 'Iceland', 'Peru'], right: 0,
      why: 'In 1992 the steelpan was named the national instrument of Trinidad and Tobago.' },
    { id: 'noteq', q: 'On a steelpan, which notes do the biggest patches of metal play?',
      opts: ['The lowest notes', 'The highest notes', 'No notes at all'], right: 0,
      why: 'The bigger a note\u2019s patch of metal, the lower its note.' }
  ];
  GG.WORLDINSTRUMENTS_FACTS = [
    'The sitar is a plucked stringed instrument from the Indian subcontinent.',
    'A sitar\u2019s frets are curved, and can be moved to tune it.',
    'A sitar is plucked with a metal pick called a mizraab.',
    'The earliest mention of the sitar is from 1739.',
    'The didgeridoo is a wind instrument, a bit like a straight wooden trumpet.',
    'The name didgeridoo is thought to copy the sound that it makes.',
    'A didgeridoo is played by buzzing the lips, to make a deep, steady drone.',
    'People have played bagpipes for centuries, across Europe, North Africa and West Asia.',
    'The tune on bagpipes is played on a pipe called the chanter, with both hands.',
    'Some bagpipes get their air from bellows, instead of from the player\u2019s breath.',
    'The first band of only steelpans, Alexander\u2019s Ragtime Band, began in 1939.',
    'Someone who plays the steelpan is called a pannist.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var WOOD = '#a8683a', WOODD = '#7a4824', WOODL = '#c88a56', GOURD = '#c88a3e', GOURDD = '#9a6428', STR = 'rgba(240,236,220,0.95)', BRASS = '#d8b048';
  var OCH = '#b8642e', OCHD = '#8a4420', OCHL = '#d89058', TART = '#3a6a4a', TARTR = '#b83a3a', PIPE = '#3a2a24', STEEL = '#c8ccd4', STEELD = '#8a8e98', STEELL = '#eef0f4', RUBTIP = '#4a4a52';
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
  /* a little musical note: a round head and a stem */
  function note(c, x, y, s, col) { c.fillStyle = col || INK; ell(c, x, y, 4 * s, 3 * s, -0.4); c.fillRect(x + 2.6 * s, y - 14 * s, 1.6 * s, 14 * s); c.beginPath(); c.moveTo(x + 4.2 * s, y - 14 * s); c.quadraticCurveTo(x + 10 * s, y - 10 * s, x + 7 * s, y - 5 * s); c.lineTo(x + 4.2 * s, y - 9 * s); c.fill(); }
  /* a sitar: its round gourd at (x,y), r round, its long neck reaching out at angle a, L long; v makes the strings under the frets shimmer */
  function sitar(c, x, y, r, a, L, v) {
    c.save(); c.translate(x, y); c.rotate(a);
    var w = r * 0.42;
    /* the long wooden neck, with pegs along it */
    c.fillStyle = WOODD; c.fillRect(r * 0.5, -w / 2 - 1, L - r * 0.5, w + 2);
    c.fillStyle = WOOD; c.fillRect(r * 0.5, -w / 2, L - r * 0.5, w * 0.6);
    var pw = Math.max(1.4, r * 0.07), pl = Math.max(2.5, r * 0.16); c.fillStyle = WOODL; for (var p = 0; p < 3; p++) { c.fillRect(L - 6 - p * r * 0.5, -w / 2 - pl, pw, pl); c.fillRect(L - 6 - r * 0.25 - p * r * 0.5, w / 2, pw, pl); }
    /* the round gourd, with a pale carved band */
    c.fillStyle = GOURDD; circ(c, 0, 0, r);
    c.fillStyle = GOURD; circ(c, -r * 0.08, -r * 0.08, r * 0.88);
    c.fillStyle = 'rgba(255,240,210,0.55)'; c.beginPath(); c.arc(0, 0, r * 0.7, 0, TAU); c.arc(0, 0, r * 0.58, 0, TAU, true); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, -r * 0.35, -r * 0.4, r * 0.25, r * 0.14, -0.6);
    /* the curved frets */
    nib(c, BRASS, 1.4); for (var f = 0; f < 9; f++) { var fx = r * 1.1 + f * (L - r * 1.5) / 9; c.beginPath(); c.moveTo(fx, -w / 2); c.quadraticCurveTo(fx + 3, 0, fx, w / 2); c.stroke(); }
    /* the played strings over the frets, and the sympathetic strings under them */
    var sh = v || 0;
    nib(c, STR, 0.8); for (var s = 0; s < 3; s++) sline(c, -r * 0.6, -w * 0.3 + s * w * 0.18, L - 4, -w * 0.3 + s * w * 0.18);
    nib(c, 'rgba(220,210,180,0.8)', 0.6); for (var u = 0; u < 4; u++) { var yy = w * 0.1 + u * w * 0.1; c.beginPath(); c.moveTo(-r * 0.5, yy); for (var q = 0; q <= 10; q++) { var qx = -r * 0.5 + q * (L * 0.8 + r * 0.5) / 10; c.lineTo(qx, yy + (q % 2 ? 1 : -1) * sh * (q > 0 && q < 10 ? 1 : 0)); } c.stroke(); }
    c.restore();
  }
  /* a didgeridoo: from its mouthpiece end (x0,y0) to its wider far end (x1,y1), w thick there */
  function didge(c, x0, y0, x1, y1, w) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    c.save(); c.translate(x0, y0); c.rotate(Math.atan2(dy, dx));
    c.fillStyle = OCHD; poly(c, [[0, -w * 0.32], [L, -w / 2], [L, w / 2], [0, w * 0.32]]); c.fill();
    c.fillStyle = OCH; poly(c, [[0, -w * 0.32], [L, -w / 2], [L, w * 0.1], [0, w * 0.06]]); c.fill();
    c.fillStyle = OCHL; for (var b = 1; b < 5; b++) { var bx = L * b / 5, bw = w * (0.32 + 0.18 * b / 5); c.fillRect(bx - 2, -bw, 4, bw * 2); }
    c.fillStyle = 'rgba(255,240,210,0.8)'; for (var d = 0; d < 9; d++) circ(c, L * (0.08 + d * 0.1), (d % 2 ? -1 : 1) * w * 0.12, 1.2);
    c.fillStyle = '#3a2418'; ell(c, L, 0, w * 0.16, w / 2);
    c.fillStyle = '#2a2a2a'; ell(c, 0, 0, w * 0.1, w * 0.34);
    c.restore();
  }
  /* waves of sound rolling out from (x,y) towards angle a, ph through their roll */
  function rings(c, x, y, a, n, sp, ph, col) {
    nib(c, col || 'rgba(255,255,255,0.8)', 1.6);
    for (var i = 0; i < n; i++) { var r = ((i + (ph || 0)) % n) * sp + 4; c.globalAlpha *= 1; c.beginPath(); c.arc(x, y, r, a - 0.6, a + 0.6); c.stroke(); }
  }
  /* bagpipes: the bag's middle at (x,y), s big, infl how full (0 to 1); three drones close together over its shoulder, tied with a tasselled cord, the chanter down from its front and the blowpipe up to the left */
  var DRONES = [[2, -15, -1.22, 66], [9, -13, -1.08, 54], [16, -10, -0.94, 44]];
  function bagpipes(c, x, y, s, infl) {
    var k = 0.85 + 0.15 * (infl == null ? 1 : infl), ends = [];
    DRONES.forEach(function (D) {
      var x0 = x + D[0] * s, y0 = y + D[1] * s, cs = Math.cos(D[2]), sn = Math.sin(D[2]), L = D[3] * s;
      ends.push([x0 + cs * L * 0.62, y0 + sn * L * 0.62]);
      nib(c, PIPE, 4.4 * s); sline(c, x0, y0, x0 + cs * L, y0 + sn * L);
      c.fillStyle = '#e8e0d0'; [0.35, 0.7].forEach(function (f) { ell(c, x0 + cs * L * f, y0 + sn * L * f, 3.2 * s, 1.6 * s, D[2] + Math.PI / 2); });
      ell(c, x0 + cs * L, y0 + sn * L, 3.6 * s, 2.4 * s, D[2] + Math.PI / 2);
    });
    /* the cord that ties the drones together, with a tassel hanging from it */
    nib(c, '#d8a830', 1.6 * s); c.beginPath(); c.moveTo(ends[0][0], ends[0][1]); c.quadraticCurveTo((ends[0][0] + ends[1][0]) / 2, ends[1][1] + 10 * s, ends[1][0], ends[1][1]); c.quadraticCurveTo((ends[1][0] + ends[2][0]) / 2, ends[2][1] + 10 * s, ends[2][0], ends[2][1]); c.stroke();
    c.fillStyle = '#d8a830'; poly(c, [[ends[2][0], ends[2][1]], [ends[2][0] - 2.4 * s, ends[2][1] + 10 * s], [ends[2][0] + 2.4 * s, ends[2][1] + 10 * s]]); c.fill();
    nib(c, PIPE, 3 * s); sline(c, x - 16 * s, y - 10 * s, x - 34 * s, y - 34 * s);
    c.fillStyle = '#e8e0d0'; ell(c, x - 34 * s, y - 35 * s, 2.4 * s, 1.6 * s, 0.7);
    nib(c, PIPE, 5 * s); sline(c, x - 4 * s, y + 18 * s * k, x - 8 * s, y + 54 * s);
    c.fillStyle = '#e8e0d0'; ell(c, x - 8 * s, y + 55 * s, 4.2 * s, 2.4 * s);
    c.fillStyle = PIPE; for (var h = 0; h < 3; h++) circ(c, x - 5.5 * s - h * 0.6 * s, y + 30 * s + h * 7 * s, 1 * s);
    /* the bag, in tartan */
    var rx = 28 * s * k, ry = 20 * s * k;
    c.save(); c.beginPath(); c.ellipse(x, y, rx, ry, -0.3, 0, TAU); c.clip();
    c.fillStyle = TART; c.fillRect(x - 34 * s, y - 28 * s, 68 * s, 56 * s);
    c.fillStyle = 'rgba(20,40,80,0.45)'; for (var i = -3; i <= 3; i++) { c.fillRect(x + i * 10 * s - 2 * s, y - 28 * s, 4 * s, 56 * s); c.fillRect(x - 34 * s, y + i * 10 * s - 2 * s, 68 * s, 4 * s); }
    c.fillStyle = TARTR; for (var j = -3; j <= 3; j++) { c.fillRect(x + j * 10 * s + 3 * s, y - 28 * s, 1.2 * s, 56 * s); c.fillRect(x - 34 * s, y + j * 10 * s + 3 * s, 68 * s, 1.2 * s); }
    c.fillStyle = 'rgba(255,255,255,0.18)'; ell(c, x - 9 * s, y - 9 * s, 11 * s, 5 * s, -0.3);
    c.restore();
  }
  /* a steelpan seen from above and a little in front: its bowl at (x,y), r round; lit is the note that is ringing (or -1) */
  var PAN_NOTES = [[0, 0.02, 0.36], [-0.5, -0.18, 0.24], [0.5, -0.18, 0.24], [-0.56, 0.34, 0.2], [0.56, 0.34, 0.2], [0, -0.58, 0.18], [0, 0.66, 0.16]];
  function steelpan(c, x, y, r, lit) {
    c.fillStyle = STEELD; c.fillRect(x - r, y, r * 2, r * 0.32); ell(c, x, y + r * 0.32, r, r * 0.34);
    c.fillStyle = STEEL; c.fillRect(x - r, y, r * 2, r * 0.22);
    c.fillStyle = STEELD; ell(c, x, y, r, r * 0.62);
    c.fillStyle = STEELL; ell(c, x, y, r * 0.94, r * 0.57);
    PAN_NOTES.forEach(function (n, i) {
      var nx = x + n[0] * r, ny = y + n[1] * r * 0.6, nr = n[2] * r;
      c.fillStyle = i === lit ? GOLD : '#dfe2e8'; ell(c, nx, ny, nr, nr * 0.6);
      c.fillStyle = 'rgba(120,124,134,0.5)'; c.beginPath(); c.ellipse(nx, ny, nr, nr * 0.6, 0, 0, TAU); c.ellipse(nx, ny, nr * 0.82, nr * 0.48, 0, 0, TAU, true); c.fill();
    });
  }
  /* a pan stick, its rubber tip at (x,y), held at angle a */
  function stick(c, x, y, a, L) {
    nib(c, '#e8d8b0', 2.4); sline(c, x, y, x + Math.cos(a) * L, y + Math.sin(a) * L);
    c.fillStyle = RUBTIP; circ(c, x, y, 3.2);
  }
  /* an oil drum standing on (x,y), w across and h tall */
  function drum(c, x, y, w, h, col) {
    c.fillStyle = col || '#3a6a9a'; c.fillRect(x - w / 2, y - h, w, h); ell(c, x, y, w / 2, w * 0.14);
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(x - w / 2 + 4, y - h, w * 0.16, h);
    c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(x - w / 2, y - h * 0.66, w, 3); c.fillRect(x - w / 2, y - h * 0.33, w, 3);
    c.fillStyle = '#8a9aaa'; ell(c, x, y - h, w / 2, w * 0.14);
  }
  function hills(c, y, col) { c.fillStyle = col; c.beginPath(); c.moveTo(18, 302); c.lineTo(18, y + 10); c.quadraticCurveTo(70, y - 30, 120, y + 6); c.quadraticCurveTo(160, y - 18, 202, y); c.lineTo(202, 302); c.closePath(); c.fill(); }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'strings21') {
      backdrop(c, 18, 54, 184, 248, '#f0dcc0', '#e0c49c');
      sitar(c, 60, 236, 34, -1.05, 200, 0);
      box(c, '21', 160, 98, 50);
      tag(c, 'up to 21 strings', 110, 282);
    } else if (id === 'gourd') {
      backdrop(c, 18, 54, 184, 248, '#e8d4b4', '#d4b48a');
      c.fillStyle = '#b89a6a'; c.fillRect(18, 246, 184, 56);
      sitar(c, 70, 196, 46, -0.62, 190, 0);
      /* a whole dried calabash gourd beside it */
      c.fillStyle = GOURDD; ell(c, 160, 234, 26, 22); ell(c, 160, 204, 12, 14);
      c.fillStyle = GOURD; ell(c, 156, 232, 22, 18); ell(c, 158, 202, 9, 11);
      nib(c, '#6a4a20', 3); sline(c, 160, 190, 164, 180);
      tag(c, 'a gourd body', 110, 282);
    } else if (id === 'beatles') {
      backdrop(c, 18, 54, 184, 248, '#3a3450', '#5a4a6a');
      /* a record, and a sitar in front of it */
      c.fillStyle = '#1a1a22'; circ(c, 126, 140, 62); nib(c, 'rgba(255,255,255,0.12)', 1); for (var g = 18; g < 60; g += 6) { c.beginPath(); c.arc(126, 140, g, 0, TAU); c.stroke(); }
      c.fillStyle = '#e8b040'; circ(c, 126, 140, 16); c.fillStyle = '#1a1a22'; circ(c, 126, 140, 2.4);
      sitar(c, 60, 246, 30, -0.85, 170, 0);
      note(c, 168, 220, 1.4, '#f6e8b0'); note(c, 186, 196, 1.1, '#f6e8b0');
      tag(c, 'on Beatles songs', 110, 282);
    } else if (id === 'thousand') {
      backdrop(c, 18, 54, 184, 248, '#f0b070', '#e8905a');
      c.fillStyle = '#c86a3a'; c.fillRect(18, 228, 184, 74);
      c.fillStyle = 'rgba(255,230,190,0.35)'; for (var p = 0; p < 30; p++) circ(c, 26 + (p * 37) % 170, 238 + (p * 23) % 56, 1.6);
      didge(c, 34, 214, 196, 170, 22);
      box(c, '1,000 years', 110, 96, 126);
      tag(c, 'at least 1,000 years', 110, 282);
    } else if (id === 'trumpet') {
      backdrop(c, 18, 54, 184, 248, '#e8dcc8', '#d8c8ac');
      didge(c, 30, 130, 196, 130, 24);
      /* a trumpet below it, for its shape */
      nib(c, BRASS, 5); sline(c, 46, 206, 150, 206); c.fillStyle = BRASS; poly(c, [[150, 196], [178, 184], [178, 228], [150, 216]]); c.fill();
      c.fillStyle = '#b8902a'; ell(c, 178, 206, 4, 22); c.fillRect(80, 196, 4, 10); c.fillRect(92, 196, 4, 10); c.fillRect(104, 196, 4, 10);
      nib(c, '#6a5a40', 2); sline(c, 30, 166, 196, 166); sline(c, 30, 160, 30, 172); sline(c, 196, 160, 196, 172);
      box(c, '3 m', 113, 166, 54);
      tag(c, 'a wooden trumpet', 110, 282);
    } else if (id === 'circle') {
      backdrop(c, 18, 54, 184, 248, '#d8e4f0', '#c0d0e4');
      /* a head from the side, cheeks puffed out, breathing in through the nose and blowing out into the tube */
      c.fillStyle = '#c89068'; circ(c, 72, 152, 40); ell(c, 104, 166, 16, 14);
      c.fillStyle = '#5a3a26'; c.beginPath(); c.arc(68, 140, 42, Math.PI * 0.95, Math.PI * 1.85); c.lineTo(70, 132); c.fill();
      c.fillStyle = '#b87a52'; ell(c, 108, 144, 6, 8);
      c.fillStyle = '#2e3440'; circ(c, 92, 132, 3);
      didge(c, 118, 170, 196, 196, 18);
      nib(c, '#4a7ac8', 3); sline(c, 168, 120, 122, 142); c.fillStyle = '#4a7ac8'; poly(c, [[118, 144], [130, 134], [132, 146]]); c.fill();
      nib(c, '#e0703a', 3); c.beginPath(); c.arc(104, 166, 30, 0.3, 1.9); c.stroke();
      nib(c, '#e0703a', 3); sline(c, 150, 214, 186, 228); c.fillStyle = '#e0703a'; poly(c, [[192, 230], [180, 222], [182, 234]]); c.fill();
      tag(c, 'circular breathing', 110, 282);
    } else if (id === 'bagair') {
      backdrop(c, 18, 54, 184, 248, '#c8dcec', '#e4eef4');
      bagpipes(c, 110, 180, 1.4, 1);
      nib(c, 'rgba(90,140,200,0.8)', 2.4); for (var a = 0; a < 3; a++) { c.beginPath(); c.moveTo(30, 120 + a * 8); c.quadraticCurveTo(40, 112 + a * 8, 52, 126 + a * 4); c.stroke(); }
      tag(c, 'a bag of air', 110, 282);
    } else if (id === 'drones') {
      backdrop(c, 18, 54, 184, 248, '#e8e0f0', '#d4c8e4');
      bagpipes(c, 96, 210, 1.3, 1);
      /* each drone's one steady note: long, flat lines */
      nib(c, 'rgba(90,70,140,0.75)', 2); [[136, 120], [156, 136], [170, 158]].forEach(function (d) { for (var i = 0; i < 3; i++) sline(c, d[0] + 6 + i * 3, d[1] - 8 - i * 8, d[0] + 30 + i * 3, d[1] - 8 - i * 8); });
      tag(c, 'steady drones', 110, 282);
    } else if (id === 'highland') {
      backdrop(c, 18, 54, 184, 248, '#a8c8e4', '#d8e8f0');
      hills(c, 190, '#7a9a5a'); c.fillStyle = '#6a8a4a'; c.beginPath(); c.moveTo(18, 240); c.quadraticCurveTo(110, 200, 202, 236); c.lineTo(202, 302); c.lineTo(18, 302); c.fill();
      /* a thistle on the hill */
      nib(c, '#4a6a3a', 2); sline(c, 46, 250, 46, 222); c.fillStyle = '#8a5aa8'; ell(c, 46, 214, 6, 7); c.fillStyle = '#5a7a3a'; ell(c, 46, 224, 6, 4);
      bagpipes(c, 120, 196, 1.15, 1);
      tag(c, 'Highland pipes', 110, 282);
    } else if (id === 'drums') {
      backdrop(c, 18, 54, 184, 248, '#f4e0a8', '#ecc878');
      c.fillStyle = '#d8b068'; c.fillRect(18, 250, 184, 52);
      drum(c, 62, 254, 56, 96, '#3a6a9a');
      steelpan(c, 148, 196, 40, -1);
      box(c, '1947', 110, 88, 70);
      tag(c, 'from oil drums', 110, 282);
    } else if (id === 'n1992') {
      backdrop(c, 18, 54, 184, 248, '#7ac8e8', '#a8dcf0');
      c.fillStyle = '#3a8ac0'; c.fillRect(18, 150, 184, 152);
      /* two islands, one big and one small */
      c.fillStyle = '#5aa04a'; c.beginPath(); c.ellipse(78, 166, 44, 12, -0.1, 0, TAU); c.fill(); c.beginPath(); c.ellipse(160, 160, 18, 6, 0.3, 0, TAU); c.fill();
      steelpan(c, 110, 222, 46, -1);
      box(c, '1992', 110, 90, 70);
      tag(c, 'named in 1992', 110, 282);
    } else if (id === 'bigger') {
      backdrop(c, 18, 54, 184, 248, '#e8d8f0', '#d0c0e0');
      steelpan(c, 110, 160, 82, -1);
      /* one big patch and one small one, picked out */
      nib(c, '#7a4ac0', 3); c.beginPath(); c.ellipse(110, 161, 0.36 * 82 + 4, 0.36 * 82 * 0.6 + 3, 0, 0, TAU); c.stroke();
      c.beginPath(); c.ellipse(110, 160 + 0.66 * 82 * 0.6, 0.16 * 82 + 3, 0.16 * 82 * 0.6 + 3, 0, 0, TAU); c.stroke();
      note(c, 64, 116, 1.6, '#4a2a7a'); note(c, 168, 226, 0.9, '#4a2a7a');
      tag(c, 'bigger is lower', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#3e2a3a';
  var IX = { sit: 238, did: 284, bag: 330, stp: 376 }, IY = 86;
  var WX = { sit: 222, did: 310, bag: 222, stp: 310 }, WY = { sit: 140, did: 140, bag: 206, stp: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  function swell(t) { var s = beat(t); return s < 0.85 ? s / 0.85 : 1; }
  /* which of the steelpan's notes rings, f of the way through its go: four in turn, or none */
  function panNote(f) { f = clamp(+f || 0, 0, 1); var i = Math.floor(f * 5); return i < 4 ? [0, 1, 2, 5][i] : -1; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? swell(t) : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'sit') {
      /* a pick plucks a string, and the strings under it ring along */
      backdrop(c, x, y, WW, WH, '#f0dcc0', '#e0c49c');
      var pl = lit ? clamp(f / 0.2, 0, 1) : 0, ring = lit && f > 0.2 ? (1 - (f - 0.2) / 0.8) : 0;
      sitar(c, x + 16, y + 44, 13, -0.28, 74, ring * 1.6 * Math.sin(f * 90));
      c.fillStyle = '#b8b8c0'; ell(c, x + 46 - pl * 4, y + 29 - pl * 6, 2.6, 1.8, -0.5);
      if (ring > 0) { nib(c, 'rgba(120,60,20,' + (0.6 * ring).toFixed(2) + ')', 1.2); for (var i = 0; i < 3; i++) { c.beginPath(); c.arc(x + 46, y + 26, 6 + i * 5 + (1 - ring) * 6, -2.2, -0.9); c.stroke(); } }
    } else if (k === 'did') {
      /* sound rolls steadily out of the didgeridoo */
      backdrop(c, x, y, WW, WH, '#f0b070', '#e8905a');
      didge(c, x + 4, y + 30, x + 58, y + 38, 11);
      if (lit) { c.save(); c.globalAlpha *= clamp(f * 4, 0, 1); rings(c, x + 58, y + 38, 0.15, 4, 6, f * 6, 'rgba(255,250,235,0.9)'); c.restore(); }
    } else if (k === 'bag') {
      /* the bag fills with air, and its drones sound */
      backdrop(c, x, y, WW, WH, '#c8dcec', '#e4eef4');
      var full = lit ? ease(clamp(f / 0.5, 0, 1)) : 0;
      bagpipes(c, x + 34, y + 38, 0.46, full);
      if (lit && f > 0.45) { nib(c, 'rgba(90,70,140,' + clamp((f - 0.45) * 4, 0, 0.8).toFixed(2) + ')', 1.4); [[48, 4], [56, 10], [62, 18]].forEach(function (d) { sline(c, x + d[0] + 4, y + d[1], x + d[0] + 16, y + d[1]); }); }
      if (lit && f < 0.5) { nib(c, 'rgba(90,140,200,0.8)', 1.4); var ax = x + 6 + f * 12; sline(c, ax, y + 22, ax + 6, y + 26); }
    } else {
      /* sticks strike the steelpan's notes in turn */
      backdrop(c, x, y, WW, WH, '#e8d8f0', '#d0c0e0');
      var n = lit ? panNote(f) : -1;
      steelpan(c, x + 42, y + 32, 30, n);
      if (n >= 0) { var P = PAN_NOTES[n], sx = x + 42 + P[0] * 30, sy = y + 32 + P[1] * 30 * 0.6; stick(c, sx, sy - 2, -1.2, 20); nib(c, 'rgba(255,216,74,0.8)', 1.2); c.beginPath(); c.arc(sx, sy, 9 + (f * 5 % 1) * 6, 0, TAU); c.stroke(); }
      else stick(c, x + 70, y + 12, -1.0, 16);
    }
    c.restore();
  }
  var SAY = { sit: 'strings ringing along', did: 'a deep, steady drone', bag: 'a bag filling with air', stp: 'notes ringing out' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-worldinstruments', BG, 0.6, function (e2) {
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
    c.fillStyle = k === 'sit' ? '#f0dcc0' : k === 'did' ? '#f0b070' : k === 'bag' ? '#c8dcec' : '#e8d8f0'; c.fillRect(x - 15, y - 15, 30, 30);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'sit') sitar(c, x - 6, y + 7, 7, -0.9, 30, 0);
    else if (k === 'did') didge(c, x - 14, y + 8, x + 14, y - 6, 7);
    else if (k === 'bag') bagpipes(c, x - 2, y + 4, 0.3, 1);
    else steelpan(c, x, y - 1, 12, -1);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which instrument?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.WorldInstruments = GG.dr.kit('worldinstruments', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.swell = swell; SET.panNote = panNote;
  GG.pickTable(SET, {
    key: 'worldinstruments', pre: 'vp', per: PER_DAY, order: order, qs: QS, facts: GG.WORLDINSTRUMENTS_FACTS, next: 'nextCard',
    intro: 'The sitar, the didgeridoo, bagpipes and the steelpan are four instruments from around the world.',
    q: 'Which instrument is it?',
    run: 'Off to find out\u2026', more: 'And a question about instruments from around the world:',
    at: 'the world instruments board'
  });
  GG.tableBase(SET, { label: ['WORLD INSTRUMENTS', 'world instruments board'], prompt: ['Tap to look at world instruments', 'Tap to look at today\u2019s instrument cards'], spot: [334, -1180, 300, 14, true, 2], key: 'worldinstruments', pre: 'vp', hint: 'Near here there is a world instruments board. Is each card about the sitar, the didgeridoo, bagpipes or the steelpan?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a steelpan on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#e8d8f0'; c.fillRect(-15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      steelpan(c, 0, -36, 11, -1);
    }], draw: ['vp-stage', GG.dr.scene(SET, 'screen-worldinstruments', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
