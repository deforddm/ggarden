/* Guin's Garden - v1.363: Kilimanjaro, Aconcagua, Elbrus or Kosciuszko?

   A high peaks board: on the left of the card, a picture about one of four
   of the highest mountains of the continents: Kilimanjaro, the top of
   Africa (its three volcanic peaks, standing alone above the plains, its
   snow and its ring of forest), Aconcagua, the top of the Americas (the
   highest outside Asia, the highest in the Southern and Western
   Hemispheres, first climbed in 1897), Elbrus, usually counted as the top
   of Europe (its two summits, a car driven to the top, its old name), or
   Kosciuszko, the top of mainland Australia (named in 1840, an easy climb,
   the lowest of the four); on the right, four little windows, where the
   card's one lights up in gold and comes to life. Each day three cards
   come up, one at a time, out of twelve, and she says which it is. The
   landscape boards have kinds of mountain and landmarks, but none on the
   highest mountains of the continents.
   Checked (December 2026):
   - UNESCO World Heritage Centre, "Kilimanjaro National Park": at
     5,895 m, the highest point in Africa; the largest free-standing
     volcanic mass in the world, standing in isolation above the
     surrounding plains, rising 4,877 m above them; three main volcanic
     peaks, Kibo, Mawenzi and Shira; a snow-capped peak and glaciers; it is
     encircled by mountain forest, with five vegetation zones.
   - Wikipedia, "Aconcagua": about 6,960 m, in the Andes in Mendoza
     Province, Argentina, about 15 km from the border with Chile; the
     highest peak outside Asia, and the highest in both the Western and the
     Southern Hemispheres; once a volcano, long ago; first recorded ascent
     on 14 January 1897, by the Swiss guide Matthias Zurbriggen.
   - Live Science, "Mount Elbrus": an inactive volcano in the western
     Caucasus Mountains of Russia; its west summit is 5,642 m and its east
     summit 5,621 m; the tallest mountain in Europe, though which continent
     it is in is debated; 22 glaciers, and snow all year round; the Balkars
     called it Mingi-Tau, meaning like a thousand mountains; in 1997 a
     Land Rover was driven to the summit, the highest mountain reached by a
     vehicle.
   - National Geographic Education, "Mount Kosciuszko": the tallest peak in
     mainland Australia at 2,228 m, in New South Wales, in Kosciuszko
     National Park, among the Australian Alps; the Polish explorer Paul
     Strzelecki named it in 1840 after Tadeusz Kosciuszko, a Polish hero;
     climbing it is relatively easy, a chair lift taking walkers most of the
     way and a 6-kilometre walk to the top.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.continentpeaks = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(36,48,58,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8745;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'kil', name: 'Kilimanjaro', short: 'Kilimanjaro', secret: 'Top of Africa' },
    { id: 'aco', name: 'Aconcagua', short: 'Aconcagua', secret: 'Top of the Americas' },
    { id: 'elb', name: 'Elbrus', short: 'Elbrus', secret: 'Top of Europe' },
    { id: 'kos', name: 'Kosciuszko', short: 'Kosciuszko', secret: 'Mainland Australia' }
  ];
  var CARDS = [
    { id: 'three', k: 'kil', name: 'Three peaks', ask: 'This mountain in Tanzania has three main volcanic peaks, called Kibo, Mawenzi and Shira.',
      says: 'Kilimanjaro! It is 5,895 metres high, the highest point in Africa.' },
    { id: 'alone', k: 'kil', name: 'Standing alone', ask: 'It is the largest free-standing volcanic mountain in the world, rising on its own above the plains.',
      says: 'Kilimanjaro! It rises 4,877 metres above the plains around it.' },
    { id: 'forest', k: 'kil', name: 'Snow and forest', ask: 'Its peak is capped with snow, and a ring of mountain forest grows round its lower slopes.',
      says: 'Kilimanjaro! Its plants change in five zones from the bottom to the top.' },
    { id: 'outside', k: 'aco', name: 'Outside Asia', ask: 'It is the highest mountain anywhere outside Asia, nearly 7,000 metres high.',
      says: 'Aconcagua! It is in the Andes, in Argentina.' },
    { id: 'halves', k: 'aco', name: 'South and west', ask: 'No mountain in the Southern Hemisphere or in the Western Hemisphere is higher than this one.',
      says: 'Aconcagua! It stands close to the border between Argentina and Chile.' },
    { id: 'climbed', k: 'aco', name: 'First climbed 1897', ask: 'The first recorded climb to its top was made in 1897, by a Swiss guide.',
      says: 'Aconcagua! The guide was called Matthias Zurbriggen.' },
    { id: 'twotops', k: 'elb', name: 'Two tops', ask: 'This old volcano in the Caucasus Mountains has two summits, 5,642 and 5,621 metres high.',
      says: 'Elbrus! It is usually counted as the highest mountain in Europe.' },
    { id: 'car', k: 'elb', name: 'A car at the top', ask: 'In 1997, a Land Rover was driven all the way up to its top.',
      says: 'Elbrus! No vehicle had ever reached the top of a higher mountain.' },
    { id: 'thousand', k: 'elb', name: 'Like a thousand', ask: 'The Balkar people called it Mingi-Tau, which means like a thousand mountains.',
      says: 'Elbrus! It has 22 glaciers and is snowy all year round.' },
    { id: 'named', k: 'kos', name: 'Named in 1840', ask: 'An explorer from Poland named it in 1840, after a Polish hero.',
      says: 'Kosciuszko! The explorer was Paul Strzelecki.' },
    { id: 'easy', k: 'kos', name: 'An easy climb', ask: 'A chair lift takes walkers most of the way up, and then it is a 6-kilometre walk to the top.',
      says: 'Kosciuszko! It is one of the easiest of the continents\u2019 highest mountains to climb.' },
    { id: 'lowest', k: 'kos', name: 'New South Wales', ask: 'At 2,228 metres, it is the lowest of these four mountains, in New South Wales.',
      says: 'Kosciuszko! It is in the Australian Alps, in Kosciuszko National Park.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'kilheight', q: 'How high is Kilimanjaro?',
      opts: ['5,895 metres', '895 metres', '2,228 metres'], right: 0,
      why: 'Kilimanjaro is 5,895 metres high, the highest point in Africa.' },
    { id: 'cones', q: 'How many main volcanic peaks does Kilimanjaro have?',
      opts: ['Three', 'One', 'Ten'], right: 0,
      why: 'It has three: Kibo, Mawenzi and Shira.' },
    { id: 'outasia', q: 'Where is the highest mountain outside Asia?',
      opts: ['In the Andes, in Argentina', 'In the Alps, in France', 'In Antarctica'], right: 0,
      why: 'Aconcagua, in the Andes in Argentina, is the highest mountain outside Asia.' },
    { id: 'first', q: 'Who made the first recorded climb of Aconcagua, in 1897?',
      opts: ['A Swiss guide', 'A team of horses', 'Nobody has yet'], right: 0,
      why: 'A Swiss guide, Matthias Zurbriggen, made the first recorded climb.' },
    { id: 'summits', q: 'How many summits does Mount Elbrus have?',
      opts: ['Two', 'One', 'Five'], right: 0,
      why: 'Elbrus has two summits, 5,642 and 5,621 metres high.' },
    { id: 'drove', q: 'What was driven to the top of Mount Elbrus in 1997?',
      opts: ['A Land Rover', 'A bus', 'A tractor'], right: 0,
      why: 'In 1997, a Land Rover was driven all the way to the top.' },
    { id: 'hero', q: 'Who was Mount Kosciuszko named after, in 1840?',
      opts: ['A Polish hero', 'A kangaroo', 'A ship'], right: 0,
      why: 'Paul Strzelecki named it after Tadeusz Kosciuszko, a Polish hero.' },
    { id: 'lift', q: 'How do most walkers get most of the way up Mount Kosciuszko?',
      opts: ['By chair lift', 'By boat', 'By climbing ropes'], right: 0,
      why: 'A chair lift takes them most of the way, then it is a 6-kilometre walk.' }
  ];
  GG.CONTINENTPEAKS_FACTS = [
    'Kilimanjaro, in Tanzania, is the highest point in Africa, at 5,895 metres.',
    'Kilimanjaro has three main volcanic peaks: Kibo, Mawenzi and Shira.',
    'Kilimanjaro is the largest free-standing volcanic mountain in the world, rising on its own above the plains around it.',
    'Aconcagua, in the Andes in Argentina, is the highest mountain outside Asia, nearly 7,000 metres high.',
    'Aconcagua is the highest mountain in both the Southern and the Western Hemisphere.',
    'The first recorded climb of Aconcagua was in 1897, by a Swiss guide called Matthias Zurbriggen.',
    'Mount Elbrus, in the Caucasus Mountains, is usually counted as the highest mountain in Europe. It is an old volcano with two summits.',
    'Mount Elbrus has 22 glaciers and is covered in snow all year round.',
    'In 1997, a Land Rover was driven all the way to the top of Mount Elbrus.',
    'Mount Kosciuszko, at 2,228 metres, is the highest mountain on mainland Australia.',
    'Mount Kosciuszko was named in 1840 by the explorer Paul Strzelecki, after the Polish hero Tadeusz Kosciuszko.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#24303a';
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
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  /* a mountain from a list of points along its top, from the left foot to
     the right foot, with snow down to the line sy */
  function mountain(c, pts, base, col, snow, sy) {
    c.fillStyle = col; c.beginPath(); c.moveTo(pts[0][0], base);
    pts.forEach(function (p) { c.lineTo(p[0], p[1]); }); c.lineTo(pts[pts.length - 1][0], base); c.closePath(); c.fill();
    if (snow) {
      c.save(); c.beginPath(); c.moveTo(pts[0][0], base); pts.forEach(function (p) { c.lineTo(p[0], p[1]); }); c.lineTo(pts[pts.length - 1][0], base); c.closePath(); c.clip();
      c.fillStyle = snow; c.beginPath(); c.moveTo(0, 0); c.lineTo(400, 0);
      for (var x = 400; x >= 0; x -= 10) c.lineTo(x, sy + Math.sin(x * 0.3) * 4);
      c.closePath(); c.fill(); c.restore();
    }
  }
  function cloud(c, x, y, s) { c.fillStyle = 'rgba(255,255,255,0.9)'; ell(c, x, y, 18 * s, 7 * s); ell(c, x - 10 * s, y + 2 * s, 10 * s, 6 * s); ell(c, x + 11 * s, y + 2 * s, 11 * s, 6 * s); }
  function tree(c, x, y, s, col) { c.fillStyle = '#6a4a2a'; c.fillRect(x - 1 * s, y - 6 * s, 2 * s, 6 * s); c.fillStyle = col || '#3a8a4a'; ell(c, x, y - 9 * s, 6 * s, 5 * s); }
  function acacia(c, x, y, s) { nib(c, '#6a4a2a', 2 * s); sline(c, x, y, x, y - 14 * s); sline(c, x, y - 10 * s, x - 6 * s, y - 16 * s); c.fillStyle = '#5a8a3a'; ell(c, x - 2 * s, y - 18 * s, 14 * s, 4 * s); }
  function bird(c, x, y, s, col) { nib(c, col || '#2a2a30', 2.2 * s); c.beginPath(); c.moveTo(x - 10 * s, y - 2 * s); c.quadraticCurveTo(x - 4 * s, y - 6 * s, x, y); c.quadraticCurveTo(x + 4 * s, y - 6 * s, x + 10 * s, y - 2 * s); c.stroke(); }
  function chairs(c, x0, y0, x1, y1, n, off) {
    nib(c, '#3a3e46', 1.6); sline(c, x0, y0, x1, y1);
    for (var i = 0; i < n; i++) { var f = ((i + off) % n) / n, x = x0 + (x1 - x0) * f, y = y0 + (y1 - y0) * f;
      nib(c, '#3a3e46', 1.2); sline(c, x, y, x, y + 7); c.fillStyle = '#d83a4a'; c.fillRect(x - 4, y + 7, 8, 3); }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'three') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e8f2f4');
      mountain(c, [[18, 230], [46, 170], [70, 176], [110, 120], [140, 124], [170, 160], [202, 210]], 302, '#8a7a6a', '#f8fafc', 140);
      mountain(c, [[18, 262], [44, 196], [60, 202], [76, 262]], 302, '#7a6a5a');
      mountain(c, [[150, 262], [172, 186], [186, 200], [202, 262]], 302, '#7a6a5a');
      rect(c, '#c8b878', 18, 262, 184, 40);
      tag(c, 'three peaks', 110, 282);
    } else if (id === 'alone') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e8e4d0');
      mountain(c, [[18, 250], [80, 140], [140, 136], [202, 250]], 302, '#8a7a6a', '#f8fafc', 154);
      rect(c, '#d8c080', 18, 250, 184, 52);
      acacia(c, 40, 268, 1.2); acacia(c, 160, 274, 1); acacia(c, 110, 290, 0.8);
      tag(c, 'on its own', 110, 82);
    } else if (id === 'forest') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e8f2f4');
      mountain(c, [[18, 272], [84, 120], [136, 116], [202, 272]], 302, '#8a7a6a', '#f8fafc', 150);
      for (i = 0; i < 12; i++) tree(c, 26 + i * 15, 262 - Math.abs(i - 5.5) * 3 + (i % 2) * 4, 1.3, i % 2 ? '#2a7a3a' : '#3a8a4a');
      rect(c, '#c8b878', 18, 268, 184, 34);
      tag(c, 'snow and forest', 110, 290);
    } else if (id === 'outside') {
      backdrop(c, 18, 54, 184, 248, '#8ab8e0', '#dceaf4');
      mountain(c, [[18, 240], [50, 200], [72, 210], [110, 100], [124, 120], [150, 150], [180, 190], [202, 220]], 302, '#6a6058', '#f8fafc', 160);
      mountain(c, [[18, 302], [40, 230], [70, 260], [100, 220], [140, 270], [170, 232], [202, 262]], 302, '#5a5048');
      tag(c, 'outside Asia', 110, 282);
    } else if (id === 'halves') {
      backdrop(c, 18, 54, 184, 248, '#1a2a4a', '#2a3a5a');
      c.fillStyle = '#3a7ad8'; circ(c, 110, 168, 70);
      c.save(); c.beginPath(); c.arc(110, 168, 70, 0, TAU); c.clip(); c.fillStyle = 'rgba(255,216,74,0.45)'; c.fillRect(40, 168, 70, 70); c.restore();
      nib(c, '#f4f2ec', 2); sline(c, 40, 168, 180, 168); sline(c, 110, 98, 110, 238);
      c.fillStyle = '#e8584a'; circ(c, 88, 194, 5); c.fillStyle = '#ffffff'; circ(c, 88, 194, 2);
      tag(c, 'both halves', 110, 282);
    } else if (id === 'climbed') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#dceaf4');
      mountain(c, [[18, 302], [110, 96], [202, 302]], 302, '#6a6058', '#f8fafc', 170);
      c.fillStyle = '#d83a4a'; c.beginPath(); c.moveTo(110, 96); c.lineTo(110, 70); c.lineTo(128, 77); c.lineTo(110, 84); c.closePath(); c.fill();
      nib(c, '#3a3e46', 2); sline(c, 110, 96, 110, 70);
      c.fillStyle = '#3a3e46'; circ(c, 90, 128, 4); nib(c, '#3a3e46', 3); sline(c, 90, 132, 86, 146); sline(c, 86, 146, 80, 156); sline(c, 86, 146, 92, 156); sline(c, 88, 136, 98, 130);
      tag(c, '1897', 110, 282);
    } else if (id === 'twotops') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e8f2f4');
      mountain(c, [[18, 302], [70, 120], [104, 160], [146, 126], [202, 302]], 302, '#8a8a92', '#f8fafc', 200);
      tag(c, 'two summits', 110, 282);
    } else if (id === 'car') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e8f2f4');
      mountain(c, [[18, 302], [110, 150], [202, 302]], 302, '#8a8a92', '#f8fafc', 300);
      /* a little car on the top */
      c.fillStyle = '#3a8a4a'; rr(c, 92, 128, 36, 16, 3); c.fillStyle = '#cfe4f4'; rr(c, 98, 131, 10, 6, 1); rr(c, 112, 131, 10, 6, 1);
      c.fillStyle = '#2a2a30'; circ(c, 100, 146, 5); circ(c, 120, 146, 5);
      nib(c, '#4a4a4a', 1.4); c.beginPath(); for (i = 0; i < 6; i++) { c.moveTo(40 + i * 10, 290 - i * 22); c.lineTo(46 + i * 10, 286 - i * 22); } c.stroke();
      tag(c, 'all the way up', 110, 282);
    } else if (id === 'thousand') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e8f2f4');
      for (i = 0; i < 9; i++) { var px = 10 + i * 26, ph = 150 + ((i * 37) % 50); mountain(c, [[px - 24, 262], [px, ph], [px + 24, 262]], 262, i % 2 ? '#8a8a92' : '#9a9aa2', '#f8fafc', ph + 18); }
      for (i = 0; i < 10; i++) { var qx = 22 + i * 20, qh = 206 + ((i * 53) % 30); mountain(c, [[qx - 18, 302], [qx, qh], [qx + 18, 302]], 302, '#7a7a82'); }
      tag(c, 'a thousand mountains', 110, 82);
    } else if (id === 'named') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e4eef0');
      mountain(c, [[18, 230], [90, 150], [140, 156], [202, 222]], 302, '#7a9a6a');
      rect(c, '#8ab86a', 18, 230, 184, 72);
      rect(c, '#8a5a30', 106, 196, 6, 70); c.fillStyle = '#f4ead0'; rr(c, 70, 172, 78, 34, 4);
      c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText('1840', 109, 189);
      tag(c, 'named by an explorer', 110, 282);
    } else if (id === 'easy') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e4eef0');
      mountain(c, [[18, 240], [70, 160], [120, 120], [170, 150], [202, 190]], 302, '#7a9a6a');
      rect(c, '#8ab86a', 18, 240, 184, 62);
      chairs(c, 30, 236, 100, 136, 5, 0.3);
      nib(c, '#d8c8a0', 3); c.setLineDash([5, 4]); c.beginPath(); c.moveTo(100, 136); c.quadraticCurveTo(110, 126, 120, 120); c.stroke(); c.setLineDash([]);
      tag(c, 'chair lift', 110, 282);
    } else if (id === 'lowest') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e4eef0');
      mountain(c, [[18, 250], [80, 196], [130, 186], [202, 240]], 302, '#7a9a6a');
      rect(c, '#8ab86a', 18, 250, 184, 52);
      c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, 96, 194, 14, 4); ell(c, 140, 196, 10, 3);
      tag(c, '2,228 metres', 110, 120);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#24303a';
  var IX = { kil: 238, aco: 284, elb: 330, kos: 376 }, IY = 86;
  var WX = { kil: 222, aco: 310, elb: 222, kos: 310 }, WY = { kil: 140, aco: 140, elb: 206, kos: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? t : 0;
    backdrop(c, x, y, WW, WH, '#a8d0ec', '#e8f2f4');
    if (k === 'kil') {
      mountain(c, [[x, y + 54], [x + 30, y + 16], [x + 54, y + 15], [x + WW, y + 54]], y + WH, '#8a7a6a', '#f8fafc', y + 26);
      rect(c, '#d8c080', x, y + 52, WW, 10);
      cloud(c, x + ((tt * 14) % (WW + 50)) - 20, y + 34, 0.7);
    } else if (k === 'aco') {
      mountain(c, [[x, y + 54], [x + 20, y + 40], [x + 42, y + 10], [x + 60, y + 30], [x + WW, y + 46]], y + WH, '#6a6058', '#f8fafc', y + 26);
      var bx = x + 42 + Math.cos(tt * 1.2) * 24, by = y + 22 + Math.sin(tt * 1.2) * 6;
      bird(c, bx, by, 0.7);
    } else if (k === 'elb') {
      mountain(c, [[x, y + WH], [x + 26, y + 14], [x + 42, y + 26], [x + 58, y + 16], [x + WW, y + WH]], y + WH, '#8a8a92', '#f8fafc', y + 36);
      var f = lit ? (tt * 0.2) % 1 : 0.4, cx = x + 8 + f * 30, cy = y + 56 - f * 30;
      nib(c, '#3a3e46', 1); sline(c, x + 8, y + 56, x + 38, y + 26);
      c.fillStyle = '#d83a4a'; c.fillRect(cx - 4, cy + 2, 8, 5);
    } else {
      mountain(c, [[x, y + 50], [x + 30, y + 30], [x + 52, y + 24], [x + WW, y + 40]], y + WH, '#7a9a6a');
      rect(c, '#8ab86a', x, y + 50, WW, 12);
      chairs(c, x + 6, y + 50, x + 50, y + 24, 4, lit ? tt * 0.5 : 0.5);
    }
    c.restore();
  }
  var SAY = { kil: 'Africa\u2019s highest', aco: 'top of the Americas', elb: 'Europe\u2019s highest', kos: 'Australia\u2019s highest' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-continentpeaks', BG, 0.6, function (e2) {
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

  /* the key at the side: a little sign for each */
  function sign(c, k, x, y) {
    c.fillStyle = '#f6f0e0'; circ(c, x, y, 15);
    c.fillStyle = INK; c.beginPath();
    if (k === 'kil') { c.moveTo(x - 11, y + 8); c.lineTo(x - 4, y - 5); c.lineTo(x + 4, y - 5); c.lineTo(x + 11, y + 8); }
    else if (k === 'aco') { c.moveTo(x - 11, y + 8); c.lineTo(x + 1, y - 10); c.lineTo(x + 11, y + 8); }
    else if (k === 'elb') { c.moveTo(x - 11, y + 8); c.lineTo(x - 5, y - 7); c.lineTo(x, y - 1); c.lineTo(x + 5, y - 7); c.lineTo(x + 11, y + 8); }
    else { c.moveTo(x - 12, y + 8); c.quadraticCurveTo(x, y - 10, x + 12, y + 8); }
    c.closePath(); c.fill();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which mountain is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.ContinentPeaks = GG.dr.kit('continentpeaks', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'continentpeaks', pre: 'qi', per: PER_DAY, order: order, qs: QS, facts: GG.CONTINENTPEAKS_FACTS, next: 'nextCard',
    intro: 'Here are four of the highest mountains of the continents.',
    q: 'Which mountain is it?',
    run: 'Off to find out\u2026', more: 'And a question about the highest mountains:',
    at: 'the high peaks board'
  });
  GG.tableBase(SET, { label: ['HIGH PEAKS', 'high peaks board'], prompt: ['Tap to look at four of the highest mountains', 'Tap to look at today\u2019s high peaks cards'], spot: [290, -1180, -300, 14, true, 2], key: 'continentpeaks', pre: 'qi', hint: 'Near here there is a high peaks board. Is each card about Kilimanjaro, Aconcagua, Elbrus or Kosciuszko?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a snowy peak on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#24303a'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#ffd84a'; c.beginPath(); c.moveTo(-14, -20); c.lineTo(0, -44); c.lineTo(14, -20); c.closePath(); c.fill();
      c.fillStyle = '#f8fafc'; c.beginPath(); c.moveTo(-5, -36); c.lineTo(0, -44); c.lineTo(5, -36); c.closePath(); c.fill();
    }], draw: ['qi-stage', GG.dr.scene(SET, 'screen-continentpeaks', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
