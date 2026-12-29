/* Guin's Garden - v1.403: Mammoth, Son Doong, Lascaux or Eisriesenwelt?

   A famous caves board, four of the most famous caves in the world: on
   the left of the card, a picture of something about one of them:
   Mammoth Cave (in Kentucky, in the United States; more than 686 km of
   its passages have been mapped, the longest known cave system in the
   world; its name comes from how wide and long its passages are, not from
   woolly mammoths; two kinds of eyeless cavefish live in it; a national
   park since 1941), Son Doong (in Vietnam, near the border with Laos; the
   largest known cave passage in the world by volume, more than 5 km long,
   200 m high and 150 m wide; Ho Khanh found its entrance on 10 December
   1990; where holes called dolines open to the sky, sunlight gets in and
   trees grow; cave pearls as big as baseballs lie behind a flowstone wall
   60 m high, the Great Wall of Vietnam), Lascaux (near Montignac, in
   south-west France; more than 600 paintings, 364 of them horses, in red,
   yellow and black made from minerals such as ochre and hematite, about
   17,000 to 22,000 years old; Marcel Ravidat found its entrance on 12
   September 1940, and his dog was called Robot; closed since 1963 to
   protect it, with exact copies to visit) or Eisriesenwelt (in Austria,
   near Werfen; German for World of the Ice Giants; the largest ice cave in
   the world, more than 42 km long, but only its first kilometre is covered
   in ice; cold winter winds blow in and freeze the melted snow that has
   trickled inside); on the right, four little windows, where the card's
   one lights up in gold and comes to life: a lamp goes along a long
   winding passage, mapping it as it goes, a sunbeam falls through a hole
   in a huge cave's roof and trees grow in its light, a horse is painted on
   a cave wall in red, yellow and black, and icicles grow as cold wind
   blows into an ice cave. Each day three cards come up, one at a time, out
   of twelve, and she says which it is. The land boards have cave drips and
   karst, but none on famous caves themselves.
   Checked (December 2026):
   - Wikipedia, Mammoth Cave National Park: in south-central Kentucky;
     more than 426 miles (686 km) of passageways surveyed as of 2025, the
     longest known cave system in the world; the name refers to the large
     width and length of its passages, and has nothing to do with the
     woolly mammoth, none of which has been found in it; the cave formed
     in limestone capped by a layer of sandstone; the Green River runs
     through the park; two species of eyeless cavefish; a national park on
     1 July 1941, a World Heritage Site on 27 October 1981.
   - Wikipedia, Hang Son Doong: the world's largest natural cave, the
     largest known cave passage by volume; more than 5 km long, 200 m high
     and 150 m wide; in Phong Nha-Ke Bang National Park near the
     Laos-Vietnam border; its entrance found on 10 December 1990 by a local
     man, Ho Khanh; surveyed by a British Cave Research Association
     expedition in April 2009; dolines let sunlight in, so trees and other
     plants grow; a fast-flowing river inside; a 60 m high flowstone wall
     named the Great Wall of Vietnam, behind which were cave pearls the size
     of baseballs.
   - Wikipedia, Lascaux: near the village of Montignac in the Dordogne, in
     south-western France; over 600 wall paintings on its walls and
     ceilings; 364 paintings of horses and 90 of stags, with aurochs and
     bison; usually estimated at 17,000 to 22,000 years old; painted in
     red, yellow and black from mineral pigments such as ochre, hematite
     and goethite; its entrance found on 12 September 1940 by Marcel
     Ravidat, who came back with three friends; his dog was called Robot;
     closed to the public since 1963, as its condition was quickly getting
     worse; Lascaux II, a copy, from 1983, and Lascaux IV, a copy of the
     whole cave, from 2016; a World Heritage Site since 1979.
   - Wikipedia, Eisriesenwelt: German for World of the Ice Giants; the
     largest ice cave in the world, inside the Hochkogel mountain in the
     Tennengebirge in the Alps, at Werfen, about 40 km south of Salzburg;
     more than 42 km long, but only its first kilometre, which visitors may
     see, is covered in ice; found officially by Anton Posselt, a natural
     scientist from Salzburg, in 1879; its entrance is open all year, and
     chilly winter winds blow in and freeze the snow melt that has drained
     inside.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.famouscaves = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(58,50,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9945;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'mam', name: 'Mammoth Cave', short: 'Mammoth', secret: 'Longest in the world' },
    { id: 'son', name: 'Son Doong', short: 'Son Doong', secret: 'Biggest passage' },
    { id: 'las', name: 'Lascaux', short: 'Lascaux', secret: 'Old animal paintings' },
    { id: 'eis', name: 'Eisriesenwelt', short: 'Eisriesenwelt', secret: 'Frozen inside' }
  ];
  var CARDS = [
    { id: 'mapped', k: 'mam', name: '686 km mapped', ask: 'More than 686 kilometres of its passages have been mapped, more than in any other cave known.',
      says: 'Mammoth Cave! It is in Kentucky, in the United States.' },
    { id: 'wide', k: 'mam', name: 'Wide and long', ask: 'Its name comes from how very wide and long its passages are.',
      says: 'Mammoth Cave! No woolly mammoth has ever been found in it.' },
    { id: 'eyeless', k: 'mam', name: 'Fish with no eyes', ask: 'Two kinds of cavefish with no eyes live in the dark water of this cave.',
      says: 'Mammoth Cave! It has been a national park since 1941.' },
    { id: 'entrance', k: 'son', name: 'Found in 1990', ask: 'A local man, Ho Khanh, found its entrance in the forest on 10 December 1990.',
      says: 'Son Doong! It is in Vietnam, near the border with Laos.' },
    { id: 'skylight', k: 'son', name: 'Trees inside', ask: 'Where big holes in its roof open to the sky, sunlight gets in and trees grow inside it.',
      says: 'Son Doong! Holes like these are called dolines.' },
    { id: 'pearls', k: 'son', name: 'Huge cave pearls', ask: 'Behind a wall of flowstone 60 metres high, explorers found cave pearls as big as baseballs.',
      says: 'Son Doong! They called the wall the Great Wall of Vietnam.' },
    { id: 'robot', k: 'las', name: 'A dog called Robot', ask: 'Marcel Ravidat found its entrance on 12 September 1940, and his dog was called Robot.',
      says: 'Lascaux! He came back with three friends to explore it.' },
    { id: 'horses', k: 'las', name: '364 horses', ask: 'More than 600 paintings cover its walls and ceilings, and 364 of them are horses.',
      says: 'Lascaux! There are stags, aurochs and bison too.' },
    { id: 'ochre', k: 'las', name: 'Red, yellow, black', ask: 'Its pictures were painted in red, yellow and black, made from minerals such as ochre and hematite.',
      says: 'Lascaux! They are about 17,000 to 22,000 years old.' },
    { id: 'giants', k: 'eis', name: 'World of giants', ask: 'Its German name means World of the Ice Giants.',
      says: 'Eisriesenwelt! It is in Austria, near the town of Werfen.' },
    { id: 'firstkm', k: 'eis', name: 'The first kilometre', ask: 'It is more than 42 kilometres long, but only its first kilometre, where visitors go, is covered in ice.',
      says: 'Eisriesenwelt! It is the biggest ice cave in the world.' },
    { id: 'winds', k: 'eis', name: 'Cold winter winds', ask: 'Cold winter winds blow in through its open entrance and freeze the melted snow that has trickled inside.',
      says: 'Eisriesenwelt! That is how its ice forms.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'mappedq', q: 'About how much of Mammoth Cave has been mapped?',
      opts: ['More than 686 km', 'About 6 km', 'About 60 metres'], right: 0,
      why: 'More than 686 kilometres of Mammoth Cave have been mapped, so it is the longest cave known.' },
    { id: 'nameq', q: 'Why is Mammoth Cave called that?',
      opts: ['Its passages are very wide and long', 'Mammoths lived in it', 'It is shaped like a mammoth'], right: 0,
      why: 'Its name comes from how wide and long its passages are. No woolly mammoth has been found in it.' },
    { id: 'foundq', q: 'Who found the entrance to Son Doong, in 1990?',
      opts: ['Ho Khanh', 'Marcel Ravidat', 'Anton Posselt'], right: 0,
      why: 'Ho Khanh, a local man, found the entrance to Son Doong on 10 December 1990.' },
    { id: 'countryq', q: 'Which country is Son Doong in?',
      opts: ['Vietnam', 'Austria', 'France'], right: 0,
      why: 'Son Doong is in Vietnam, near the border with Laos.' },
    { id: 'paintq', q: 'Which animal do most of the paintings in Lascaux show?',
      opts: ['Horses', 'Whales', 'Birds'], right: 0,
      why: '364 of the more than 600 paintings in Lascaux are horses.' },
    { id: 'yearq', q: 'In which year was the entrance to Lascaux found?',
      opts: ['1940', '1840', '1740'], right: 0,
      why: 'Marcel Ravidat found the entrance to Lascaux on 12 September 1940.' },
    { id: 'meanq', q: 'What does Eisriesenwelt mean in German?',
      opts: ['World of the Ice Giants', 'Cave of the Frozen North Wind', 'Hall of Snow'], right: 0,
      why: 'Eisriesenwelt is German for World of the Ice Giants.' },
    { id: 'iceq', q: 'How much of Eisriesenwelt is covered in ice?',
      opts: ['Its first kilometre', 'All of its 42 kilometres', 'None of it'], right: 0,
      why: 'Only the first kilometre of Eisriesenwelt, where visitors go, is covered in ice.' }
  ];
  GG.FAMOUSCAVES_FACTS = [
    'Mammoth Cave is in south-central Kentucky, in the United States.',
    'Mammoth Cave formed in limestone, under a layer of sandstone.',
    'Mammoth Cave became a national park on 1 July 1941.',
    'Son Doong is more than 5 kilometres long, 200 metres high and 150 metres wide.',
    'A fast-flowing river runs through Son Doong.',
    'In April 2009 a team from the British Cave Research Association explored and mapped Son Doong.',
    'Lascaux is near the village of Montignac, in south-west France.',
    'The paintings in Lascaux are thought to be about 17,000 to 22,000 years old.',
    'Lascaux has been closed since 1963 to protect it, but visitors can see an exact copy of the whole cave, Lascaux IV, which opened in 2016.',
    'Eisriesenwelt is inside the Hochkogel mountain, in the Alps, about 40 kilometres south of Salzburg.',
    'Anton Posselt, a scientist from Salzburg, was the first to tell the world about Eisriesenwelt, in 1879.',
    'Eisriesenwelt is the largest ice cave in the world.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var ROCK = '#5a4a3c', ROCKD = '#3a3028', ROCKL = '#8a7460', CAVE = '#221c18', ICE = '#bfe6f6', ICED = '#7ab8d8', ICEL = '#eaf8ff', LEAF = '#4a9a3a', LEAFD = '#2e6a2a', OCHRE = '#b8502a', YELLOW = '#d8a040', SOOT = '#2a2420';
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
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  /* a closed blobby shape through points, for cave walls and holes */
  function blob(c, pts) {
    c.beginPath(); var n = pts.length;
    for (var i = 0; i < n; i++) { var a = pts[i], b = pts[(i + 1) % n], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; if (!i) c.moveTo(mx, my); else c.quadraticCurveTo(a[0], a[1], mx, my); }
    var a0 = pts[0], b0 = pts[1 % n]; c.quadraticCurveTo(a0[0], a0[1], (a0[0] + b0[0]) / 2, (a0[1] + b0[1]) / 2); c.closePath();
  }
  /* a little tree: trunk and round leafy top, s tall */
  function tree(c, x, y, s) {
    if (s <= 0.5) return;
    c.fillStyle = '#6a4a2a'; c.fillRect(x - s * 0.06, y - s * 0.5, s * 0.12, s * 0.5);
    c.fillStyle = LEAFD; circ(c, x, y - s * 0.66, s * 0.3);
    c.fillStyle = LEAF; circ(c, x - s * 0.16, y - s * 0.6, s * 0.22); circ(c, x + s * 0.15, y - s * 0.62, s * 0.2); circ(c, x, y - s * 0.82, s * 0.2);
  }
  /* a tiny explorer, h tall, with a lamp on the helmet */
  function explorer(c, x, y, h, lamp) {
    var r = h * 0.12;
    nib(c, '#3a4a6a', h * 0.12); sline(c, x, y - h * 0.62, x, y - h * 0.3); sline(c, x, y - h * 0.3, x - h * 0.12, y); sline(c, x, y - h * 0.3, x + h * 0.12, y);
    sline(c, x, y - h * 0.55, x + h * 0.16, y - h * 0.4); sline(c, x, y - h * 0.55, x - h * 0.16, y - h * 0.38);
    c.fillStyle = '#f2c8a0'; circ(c, x, y - h * 0.76, r);
    c.fillStyle = '#e8b020'; c.beginPath(); c.arc(x, y - h * 0.78, r * 1.1, Math.PI, TAU); c.fill();
    if (lamp) { c.fillStyle = '#fff8c0'; circ(c, x + r * 0.9, y - h * 0.82, r * 0.45); }
  }
  /* a horse, as painted on a cave wall: its body's middle at (x,y), s long, filled with col */
  function horse(c, x, y, s, col, dark) {
    var k = s / 100;
    c.save(); c.translate(x, y); c.scale(k, k);
    c.fillStyle = col;
    ell(c, 0, 0, 30, 14);
    c.beginPath(); c.moveTo(18, -8); c.quadraticCurveTo(30, -26, 40, -30); c.lineTo(48, -24); c.quadraticCurveTo(34, -12, 28, 6); c.closePath(); c.fill();
    ell(c, 44, -24, 10, 6, 0.5);
    nib(c, col, 6); sline(c, -18, 8, -22, 30); sline(c, -8, 10, -6, 32); sline(c, 14, 10, 16, 32); sline(c, 22, 8, 28, 30);
    nib(c, col, 4); c.beginPath(); c.moveTo(-28, -4); c.quadraticCurveTo(-40, 4, -38, 22); c.stroke();
    if (dark) { nib(c, dark, 5); c.beginPath(); c.moveTo(20, -12); c.quadraticCurveTo(30, -26, 40, -32); c.stroke(); nib(c, dark, 3); c.beginPath(); c.moveTo(-26, 6); c.quadraticCurveTo(0, 16, 26, 6); c.stroke(); }
    c.restore();
  }
  /* an icicle hanging from (x,y), L long */
  function icicle(c, x, y, L, w) {
    if (L <= 0.3) return;
    w = w || Math.max(2, L * 0.28);
    c.fillStyle = ICE; c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.lineTo(x + 0.4, y + L); c.lineTo(x - 0.4, y + L); c.closePath(); c.fill();
    c.fillStyle = ICEL; c.beginPath(); c.moveTo(x - w / 2 + 0.6, y); c.lineTo(x - w * 0.1, y); c.lineTo(x - 0.2, y + L * 0.85); c.closePath(); c.fill();
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function dark(c) { backdrop(c, 18, 54, 184, 248, '#3a3028', '#1e1814'); }
  function fish(c, x, y, s, dir) {
    c.save(); c.translate(x, y); c.scale(dir || 1, 1);
    c.fillStyle = '#f2e2e6'; ell(c, 0, 0, s, s * 0.32);
    c.beginPath(); c.moveTo(-s * 0.85, 0); c.lineTo(-s * 1.35, -s * 0.36); c.lineTo(-s * 1.3, s * 0.36); c.closePath(); c.fill();
    c.fillStyle = '#e4c8d0'; c.beginPath(); c.moveTo(-s * 0.1, -s * 0.28); c.lineTo(s * 0.2, -s * 0.5); c.lineTo(s * 0.35, -s * 0.25); c.closePath(); c.fill();
    c.restore();
  }
  function dog(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s / 100, s / 100);
    var B = '#a8743e', D = '#7a5028';
    nib(c, B, 9); sline(c, -30, 10, -34, 40); sline(c, -16, 12, -14, 42); sline(c, 18, 12, 18, 42); sline(c, 30, 10, 34, 40);
    c.fillStyle = B; ell(c, 0, 0, 40, 18);
    nib(c, B, 7); c.beginPath(); c.moveTo(-36, -6); c.quadraticCurveTo(-56, -20, -50, -40); c.stroke();
    c.fillStyle = B; circ(c, 42, 4, 16); ell(c, 58, 12, 12, 8, 0.4);
    c.fillStyle = D; ell(c, 36, -10, 6, 14, -0.4); circ(c, 68, 16, 4);
    c.fillStyle = '#ffffff'; circ(c, 48, -1, 4); c.fillStyle = '#2a2018'; circ(c, 49, -1, 2.4);
    c.restore();
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'mapped') {
      dark(c);
      /* a cave map: long winding passages, and more beyond */
      c.fillStyle = '#f2e6c8'; c.fillRect(28, 98, 164, 158);
      var P = [[[36, 240], [60, 222], [70, 196], [98, 190], [110, 168], [96, 146], [116, 120], [146, 116], [170, 132], [184, 112]],
        [[70, 196], [52, 172], [60, 144], [44, 118]], [[110, 168], [140, 176], [160, 200], [150, 230], [180, 244]], [[146, 116], [150, 104]], [[98, 190], [104, 214], [126, 230]]];
      P.forEach(function (L) { nib(c, '#8a6a4a', 9); c.beginPath(); L.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); nib(c, '#e0c89a', 4); c.stroke(); });
      box(c, '686 km', 110, 78, 84);
      tag(c, '686 km mapped', 110, 282);
    } else if (id === 'wide') {
      dark(c);
      /* a huge, wide passage, lit by a lamp, with a tiny explorer in it */
      c.fillStyle = '#6a5848'; blob(c, [[20, 230], [24, 140], [60, 104], [110, 96], [164, 104], [200, 140], [202, 232]]); c.fill();
      var g = c.createRadialGradient(110, 210, 10, 110, 190, 110); g.addColorStop(0, 'rgba(255,230,170,0.55)'); g.addColorStop(1, 'rgba(255,230,170,0)');
      c.fillStyle = g; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#4a3c30'; c.fillRect(18, 236, 184, 66);
      nib(c, 'rgba(255,240,210,0.18)', 3); c.beginPath(); c.arc(110, 236, 80, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
      explorer(c, 110, 238, 28, true);
      tag(c, 'wide and long', 110, 282);
    } else if (id === 'eyeless') {
      dark(c);
      c.fillStyle = '#2a3a48'; c.fillRect(18, 150, 184, 152);
      nib(c, 'rgba(190,220,240,0.35)', 2); for (var w = 0; w < 4; w++) { c.beginPath(); c.moveTo(30 + w * 44, 150); c.quadraticCurveTo(46 + w * 44, 146, 62 + w * 44, 150); c.stroke(); }
      fish(c, 84, 196, 34, 1); fish(c, 146, 238, 26, -1);
      c.fillStyle = 'rgba(255,255,255,0.35)'; circ(c, 128, 180, 2.5); circ(c, 134, 170, 1.8); circ(c, 60, 230, 2);
      tag(c, 'fish with no eyes', 110, 282);
    } else if (id === 'entrance') {
      backdrop(c, 18, 54, 184, 248, '#bfe0c8', '#5a9a5a');
      c.fillStyle = '#4a8a4a'; ell(c, 60, 300, 110, 120); c.fillStyle = '#3a7a3a'; ell(c, 170, 300, 90, 100);
      [[34, 196, 40], [190, 214, 46], [70, 172, 34], [160, 168, 30]].forEach(function (t) { tree(c, t[0], t[1], t[2]); });
      /* a dark cave mouth, with mist drifting out */
      c.fillStyle = '#7a6a58'; blob(c, [[64, 262], [70, 210], [110, 188], [152, 206], [158, 262]]); c.fill();
      c.fillStyle = CAVE; blob(c, [[76, 262], [82, 220], [110, 204], [140, 218], [146, 262]]); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.45)'; ell(c, 104, 206, 26, 8); ell(c, 124, 192, 20, 6); ell(c, 96, 184, 16, 5);
      box(c, '1990', 110, 82, 70);
      tag(c, 'found in 1990', 110, 282);
    } else if (id === 'skylight') {
      dark(c);
      /* a hole in the roof to the sky, a beam of sunlight, and trees growing below */
      c.fillStyle = '#8ad0f0'; blob(c, [[78, 54], [146, 54], [140, 76], [110, 84], [82, 74]]); c.fill();
      c.fillStyle = 'rgba(255,240,170,0.32)'; c.beginPath(); c.moveTo(86, 70); c.lineTo(138, 70); c.lineTo(184, 246); c.lineTo(48, 246); c.closePath(); c.fill();
      c.fillStyle = '#4a3c30'; c.fillRect(18, 244, 184, 58);
      [[80, 248, 56], [118, 248, 70], [154, 248, 50], [100, 248, 40]].forEach(function (t) { tree(c, t[0], t[1], t[2]); });
      explorer(c, 182, 246, 16, true);
      tag(c, 'trees inside', 110, 282);
    } else if (id === 'pearls') {
      dark(c);
      /* a tall wall of flowstone, and a little pool of cave pearls */
      backdrop(c, 18, 54, 184, 170, '#c8a878', '#8a6a48');
      nib(c, 'rgba(255,240,210,0.35)', 6); for (var k = 0; k < 9; k++) { c.beginPath(); c.moveTo(26 + k * 21, 54); c.quadraticCurveTo(34 + k * 21, 140, 24 + k * 21, 224); c.stroke(); }
      c.fillStyle = '#3a4a50'; ell(c, 110, 252, 92, 34);
      [[72, 246, 13], [100, 256, 15], [132, 244, 14], [152, 260, 11], [116, 232, 10], [84, 266, 10]].forEach(function (p) {
        c.fillStyle = '#d8ccb0'; circ(c, p[0], p[1], p[2]); c.fillStyle = '#f4ecd8'; circ(c, p[0] - p[2] * 0.15, p[1] - p[2] * 0.15, p[2] * 0.75); c.fillStyle = '#ffffff'; circ(c, p[0] - p[2] * 0.4, p[1] - p[2] * 0.4, p[2] * 0.22); });
      tag(c, 'huge cave pearls', 110, 282);
    } else if (id === 'robot') {
      backdrop(c, 18, 54, 184, 248, '#cfe6f2', '#e8eccc');
      c.fillStyle = '#6aa84a'; c.fillRect(18, 190, 184, 112);
      tree(c, 48, 196, 110);
      /* a little hole in the ground, and a dog sniffing at it */
      c.fillStyle = '#5a4a3a'; ell(c, 172, 232, 26, 9); c.fillStyle = CAVE; ell(c, 172, 233, 19, 5);
      dog(c, 100, 210, 70);
      box(c, '1940', 110, 82, 70);
      tag(c, 'a dog called Robot', 110, 282);
    } else if (id === 'horses') {
      backdrop(c, 18, 54, 184, 248, '#e2d0b0', '#c8b088');
      c.fillStyle = 'rgba(120,90,60,0.18)'; ell(c, 60, 110, 40, 20, 0.3); ell(c, 160, 220, 50, 24, -0.2); ell(c, 150, 90, 30, 14);
      horse(c, 78, 112, 80, OCHRE, SOOT);
      horse(c, 128, 176, 96, YELLOW, SOOT);
      horse(c, 66, 228, 70, SOOT);
      tag(c, '364 horses', 110, 282);
    } else if (id === 'ochre') {
      backdrop(c, 18, 54, 184, 248, '#e2d0b0', '#c8b088');
      horse(c, 110, 116, 90, 'rgba(184,80,42,0.55)');
      /* three lumps of colour from the ground: red, yellow and black */
      c.fillStyle = '#8a6a48'; c.fillRect(18, 214, 184, 88);
      [[54, OCHRE, '#d87040'], [110, YELLOW, '#f0c060'], [166, SOOT, '#5a504a']].forEach(function (p) {
        c.fillStyle = p[1]; ell(c, p[0], 230, 26, 12); c.fillStyle = p[1]; blob(c, [[p[0] - 16, 228], [p[0] - 12, 206], [p[0] + 4, 200], [p[0] + 16, 214], [p[0] + 14, 228]]); c.fill();
        c.fillStyle = p[2]; ell(c, p[0] - 4, 210, 6, 4); });
      tag(c, 'red, yellow, black', 110, 282);
    } else if (id === 'giants') {
      backdrop(c, 18, 54, 184, 248, '#4a6a8a', '#1e2e44');
      /* huge shapes of ice, like giants, in the dark */
      [[52, 262, 34, 150], [112, 262, 44, 186], [168, 262, 32, 130]].forEach(function (p) {
        c.fillStyle = ICED; blob(c, [[p[0] - p[2], p[1]], [p[0] - p[2] * 0.8, p[1] - p[3] * 0.6], [p[0] - p[2] * 0.3, p[1] - p[3]], [p[0] + p[2] * 0.35, p[1] - p[3] * 0.92], [p[0] + p[2] * 0.85, p[1] - p[3] * 0.5], [p[0] + p[2], p[1]]]); c.fill();
        c.fillStyle = ICE; blob(c, [[p[0] - p[2] * 0.7, p[1]], [p[0] - p[2] * 0.55, p[1] - p[3] * 0.55], [p[0] - p[2] * 0.2, p[1] - p[3] * 0.9], [p[0] + p[2] * 0.1, p[1] - p[3] * 0.6], [p[0] + p[2] * 0.2, p[1]]]); c.fill(); });
      c.fillStyle = ICE; c.fillRect(18, 258, 184, 44);
      for (var q = 0; q < 8; q++) icicle(c, 28 + q * 23, 54, 14 + (q * 7) % 16, 8);
      tag(c, 'world of giants', 110, 282);
    } else if (id === 'firstkm') {
      dark(c);
      /* a long cave, from its door on the left: icy near the door, bare rock beyond */
      c.fillStyle = '#6a5848'; rr(c, 24, 150, 176, 56, 22); c.fill();
      c.fillStyle = ICE; rr(c, 24, 150, 56, 56, 22); c.fill(); c.fillRect(56, 150, 26, 56);
      c.fillStyle = ICEL; c.fillRect(30, 196, 52, 10);
      for (var m = 0; m < 5; m++) icicle(c, 34 + m * 11, 150, 10 + (m % 2) * 6, 5);
      c.fillStyle = '#9ad0f0'; ell(c, 26, 178, 6, 22);
      nib(c, '#ffffff', 2); sline(c, 24, 134, 82, 134); sline(c, 24, 128, 24, 140); sline(c, 82, 128, 82, 140);
      sline(c, 24, 228, 198, 228); sline(c, 24, 222, 24, 234); sline(c, 198, 222, 198, 234);
      words(c, '1 km', 54, 116, 17, '#ffffff'); words(c, '42 km', 140, 248, 17, '#ffffff');
      tag(c, 'the first kilometre', 110, 282);
    } else if (id === 'winds') {
      backdrop(c, 18, 54, 184, 248, '#a8c8e0', '#e8f2f8');
      c.fillStyle = '#8a8a94'; blob(c, [[18, 300], [30, 120], [90, 70], [160, 90], [202, 150], [202, 300]]); c.fill();
      c.fillStyle = '#ffffff'; blob(c, [[50, 110], [90, 72], [140, 82], [120, 104], [84, 100]]); c.fill();
      c.fillStyle = CAVE; blob(c, [[84, 262], [88, 180], [126, 160], [162, 184], [166, 262]]); c.fill();
      for (var n = 0; n < 5; n++) icicle(c, 102 + n * 12, 172 + Math.abs(n - 2) * 3, 12 + (n % 2) * 8, 5);
      c.fillStyle = '#d4e6f2'; c.fillRect(18, 262, 184, 40);
      /* the cold winter wind blowing in */
      nib(c, '#ffffff', 3); [[24, 186], [30, 214], [22, 240]].forEach(function (p) { c.beginPath(); c.moveTo(p[0], p[1]); c.quadraticCurveTo(p[0] + 30, p[1] - 10, p[0] + 66, p[1] + 2); c.stroke(); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(p[0] + 72, p[1] + 3); c.lineTo(p[0] + 61, p[1] - 4); c.lineTo(p[0] + 62, p[1] + 9); c.closePath(); c.fill(); });
      tag(c, 'cold winter winds', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#3a3228';
  var IX = { mam: 238, son: 284, las: 330, eis: 376 }, IY = 86;
  var WX = { mam: 222, son: 310, las: 222, eis: 310 }, WY = { mam: 140, son: 140, las: 206, eis: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  function swell(t) { var s = beat(t); return s < 0.55 ? ease(s / 0.55) : 1; }
  var PATH = [[6, 50], [18, 46], [24, 32], [38, 28], [44, 42], [58, 46], [64, 26], [78, 14]];
  /* how far along the passage the lamp has got, f from 0 to 1, as a point */
  function along(f) {
    var L = [], tot = 0, i;
    for (i = 1; i < PATH.length; i++) { var d = Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1]); L.push(d); tot += d; }
    var want = clamp(f, 0, 1) * tot;
    for (i = 0; i < L.length; i++) { if (want <= L[i] || i === L.length - 1) { var u = L[i] ? Math.min(1, want / L[i]) : 0; return [PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * u, PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * u, i]; } want -= L[i]; }
  }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? swell(t) : 0, tt = lit ? (+t || 0) : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'mam') {
      /* a lamp goes along a long winding passage, mapping it as it goes */
      backdrop(c, x, y, WW, WH, '#3a3028', '#2a221c');
      nib(c, '#5a4a3c', 7); c.beginPath(); PATH.forEach(function (p, i) { if (i) c.lineTo(x + p[0], y + p[1]); else c.moveTo(x + p[0], y + p[1]); }); c.stroke();
      if (f > 0) {
        var A = along(f);
        nib(c, GOLD, 2.4); c.beginPath(); c.moveTo(x + PATH[0][0], y + PATH[0][1]);
        for (var i = 1; i <= A[2]; i++) c.lineTo(x + PATH[i][0], y + PATH[i][1]);
        c.lineTo(x + A[0], y + A[1]); c.stroke();
        var g = c.createRadialGradient(x + A[0], y + A[1], 0, x + A[0], y + A[1], 12); g.addColorStop(0, 'rgba(255,240,180,0.8)'); g.addColorStop(1, 'rgba(255,240,180,0)');
        c.fillStyle = g; circ(c, x + A[0], y + A[1], 12); c.fillStyle = '#fff8d0'; circ(c, x + A[0], y + A[1], 2);
      }
    } else if (k === 'son') {
      /* a sunbeam falls through a hole in the roof, and trees grow in its light */
      backdrop(c, x, y, WW, WH, '#2a221c', '#3a3028');
      c.fillStyle = '#8ad0f0'; ell(c, x + 42, y + 1, 14, 5);
      c.fillStyle = 'rgba(255,240,170,' + (0.12 + 0.25 * (lit ? 1 : 0.4)) + ')'; c.beginPath(); c.moveTo(x + 30, y); c.lineTo(x + 54, y); c.lineTo(x + 70, y + 54); c.lineTo(x + 14, y + 54); c.closePath(); c.fill();
      c.fillStyle = '#4a3c30'; c.fillRect(x, y + 53, WW, 9);
      var gs = lit ? 0.35 + 0.65 * f : 0.6;
      tree(c, x + 30, y + 54, 22 * gs); tree(c, x + 46, y + 54, 28 * gs); tree(c, x + 58, y + 54, 18 * gs);
      explorer(c, x + 76, y + 54, 8, true);
    } else if (k === 'las') {
      /* a horse is painted on the cave wall, by the light of a flickering lamp */
      backdrop(c, x, y, WW, WH, '#e2d0b0', '#c8b088');
      var fl = lit ? 0.18 + 0.06 * Math.sin(tt * 11) + 0.04 * Math.sin(tt * 23) : 0.12;
      var g2 = c.createRadialGradient(x + 10, y + 54, 2, x + 10, y + 54, 60); g2.addColorStop(0, 'rgba(255,200,100,' + (fl + 0.15) + ')'); g2.addColorStop(1, 'rgba(255,200,100,0)');
      c.fillStyle = g2; c.fillRect(x, y, WW, WH);
      var reveal = lit ? f : 1;
      c.save(); c.beginPath(); c.rect(x, y, 14 + 70 * reveal, WH); c.clip();
      horse(c, x + 40, y + 30, 60, OCHRE, SOOT);
      c.restore();
      if (lit && f < 1) { c.fillStyle = YELLOW; circ(c, x + 14 + 70 * f, y + 26 + 6 * Math.sin(tt * 9), 2.6); }
    } else {
      /* cold wind blows into an ice cave, and its icicles grow */
      backdrop(c, x, y, WW, WH, '#2a3a50', '#3a5a78');
      c.fillStyle = '#cfe8f8'; ell(c, x, y + 36, 8, 20);
      c.fillStyle = ICEL; c.fillRect(x, y + 54, WW, 8);
      var len = lit ? 4 + 14 * f : 9;
      for (var j = 0; j < 6; j++) icicle(c, x + 18 + j * 11, y, len * (0.7 + 0.3 * ((j * 7) % 4) / 3), 4);
      if (lit) { nib(c, 'rgba(255,255,255,0.75)', 1.6); for (var q = 0; q < 3; q++) { var wx = x + ((tt * 30 + q * 28) % 84) - 4; c.beginPath(); c.moveTo(wx, y + 26 + q * 9); c.quadraticCurveTo(wx + 6, y + 23 + q * 9, wx + 12, y + 26 + q * 9); c.stroke(); } }
    }
    c.restore();
  }
  var SAY = { mam: 'a passage mapped', son: 'sun on the trees', las: 'a horse painted', eis: 'icicles growing' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-famouscaves', BG, 0.6, function (e2) {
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
    c.fillStyle = k === 'las' ? '#e2d0b0' : k === 'eis' ? '#2a3a50' : '#2a221c'; c.fillRect(x - 15, y - 15, 30, 30);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'mam') { nib(c, GOLD, 2.4); c.beginPath(); c.moveTo(x - 13, y + 8); c.lineTo(x - 6, y + 6); c.lineTo(x - 4, y - 3); c.lineTo(x + 4, y - 4); c.lineTo(x + 6, y + 4); c.lineTo(x + 13, y - 8); c.stroke(); }
    else if (k === 'son') { c.fillStyle = 'rgba(255,240,170,0.4)'; c.beginPath(); c.moveTo(x - 5, y - 15); c.lineTo(x + 5, y - 15); c.lineTo(x + 11, y + 12); c.lineTo(x - 11, y + 12); c.closePath(); c.fill(); tree(c, x, y + 11, 16); }
    else if (k === 'las') horse(c, x + 1, y + 1, 22, OCHRE, SOOT);
    else { for (var i = 0; i < 4; i++) icicle(c, x - 9 + i * 6, y - 15, 10 + (i % 2) * 8, 4); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which cave is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FamousCaves = GG.dr.kit('famouscaves', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.swell = swell; SET.along = along;
  GG.pickTable(SET, {
    key: 'famouscaves', pre: 'vh', per: PER_DAY, order: order, qs: QS, facts: GG.FAMOUSCAVES_FACTS, next: 'nextCard',
    intro: 'Mammoth Cave, Son Doong, Lascaux and Eisriesenwelt are four of the most famous caves in the world.',
    q: 'Which cave is it?',
    run: 'Off to find out\u2026', more: 'And a question about famous caves:',
    at: 'the famous caves board'
  });
  GG.tableBase(SET, { label: ['FAMOUS CAVES', 'famous caves board'], prompt: ['Tap to look at famous caves', 'Tap to look at today\u2019s cave cards'], spot: [330, -300, -1180, 14, true, 2], key: 'famouscaves', pre: 'vh', hint: 'Near here there is a famous caves board. Is each card about Mammoth Cave, Son Doong, Lascaux or Eisriesenwelt?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a cave mouth and an icicle. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#8a7460'; c.fillRect(-15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      c.fillStyle = CAVE; blob(c, [[-10, -19], [-8, -34], [0, -40], [8, -34], [10, -19]]); c.fill();
      icicle(c, -3, -36, 6, 3); icicle(c, 3, -35, 5, 3);
    }], draw: ['vh-stage', GG.dr.scene(SET, 'screen-famouscaves', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
