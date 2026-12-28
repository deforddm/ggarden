/* Guin's Garden - v1.375: Prairie, steppe, pampas or savanna?

   A board of four great grasslands of the world: on the left of the card,
   a picture about one of them: a prairie (the tall grasses of North
   America, taller than a grown-up, with most of each plant under the
   ground in its roots; its name is French, from the Latin for a meadow),
   a steppe (the short-grass plains that stretch about 8,000 km from
   Hungary to north-east China; its name is Russian), the pampas (the
   flat plains of Argentina, Uruguay and southern Brazil, east of the
   Andes; the name is from Quechua, for a flat, endless plain, and pampas
   grass is named after them) or a savanna (a warm grassland with single
   trees dotted across it, covering almost half of Africa; its name came
   through Spanish from the Taino people of the Caribbean); on the right,
   four little windows, where the card's one lights up in gold and comes
   to life. Each day three cards come up, one at a time, out of twelve,
   and she says which it is. The landscape boards have a biome diorama
   with a grassland, deserts and mountains, but none on the grasslands'
   own names.
   Checked (December 2026):
   - University of California Museum of Paleontology, "The grassland
     biome": savanna is grassland with scattered individual trees, always
     in warm or hot climates, with a rainy and a dry season; savannas of
     one sort or another cover almost half the surface of Africa;
     giraffes and zebras live on some; prairies are grasslands with tall
     grasses and steppes grasslands with short grasses; temperate
     grasslands (the veldts of South Africa, the puszta of Hungary, the
     pampas of Argentina and Uruguay) have hot summers and cold winters,
     and deep, dark, fertile soil.
   - US National Park Service, "Flint Hills Tallgrasses": many tallgrasses
     reach 6 to 8 feet or more, fullest in late summer and autumn, with
     over 75% of the plant underground.
   - Merriam-Webster: prairie, French, from Latin pratum, meadow; steppe,
     from Russian, first known use 1671; pampa, a grass-covered plain of
     temperate South America east of the Andes, American Spanish from
     Quechua; the Pampas extend across east-central Argentina from the
     Atlantic Ocean, often taken to include Uruguay and the southern tip
     of Brazil; savanna, Spanish zavana, from Taino zabana.
   - Dictionary.com, pampas: from Quechua, "flat, unbounded plain".
   - Wikipedia, Eurasian Steppe: it stretches some 8,000 km from
     Manchuria to Hungary.
   - Cambridge University Botanic Garden, Cortaderia selloana: it grows on
     the plains, or pampas, of temperate South America, hence the name
     pampas grass; its feathery plumes reach 3 m.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.grasslands = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(44,52,24,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9105;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'pra', name: 'Prairie', short: 'Prairie', secret: 'In North America' },
    { id: 'ste', name: 'Steppe', short: 'Steppe', secret: 'Europe and Asia' },
    { id: 'pam', name: 'Pampas', short: 'Pampas', secret: 'In South America' },
    { id: 'sav', name: 'Savanna', short: 'Savanna', secret: 'Warm, with trees' }
  ];
  var CARDS = [
    { id: 'tall', k: 'pra', name: 'Taller than you', ask: 'Grasses here in North America can grow 2 metres tall or more, taller than a grown-up.',
      says: 'Prairie! Its grasses are tallest in late summer and autumn.' },
    { id: 'roots', k: 'pra', name: 'Mostly underground', ask: 'In the tall grass of Kansas, more than three quarters of each plant is under the ground, in its roots.',
      says: 'Prairie! Its soil is deep, dark and rich.' },
    { id: 'meadow', k: 'pra', name: 'A meadow word', ask: 'This grassland\u2019s name is a French word, which comes from the Latin word for a meadow.',
      says: 'Prairie! The Latin word is pratum.' },
    { id: 'short', k: 'ste', name: 'Short grass', ask: 'Grasslands like this one are known for their short grasses, where others have tall ones.',
      says: 'Steppe! A prairie\u2019s grasses are tall, and a steppe\u2019s are short.' },
    { id: 'russian', k: 'ste', name: 'A Russian word', ask: 'This grassland\u2019s name comes from a Russian word.',
      says: 'Steppe! English has used the word since the 1600s.' },
    { id: 'hungary', k: 'ste', name: 'Hungary to China', ask: 'It stretches about 8,000 kilometres, from Hungary in Europe all the way to north-east China.',
      says: 'Steppe! It runs across two continents.' },
    { id: 'plain', k: 'pam', name: 'A word for plain', ask: 'Its name comes from Quechua, a language of the Andes, where the word means a flat plain that seems to go on for ever.',
      says: 'Pampas! The Spanish word pampa came from Quechua.' },
    { id: 'atlantic', k: 'pam', name: 'From the Atlantic', ask: 'These plains stretch across Argentina from the Atlantic Ocean, and on into Uruguay and the tip of southern Brazil.',
      says: 'Pampas! They lie east of the Andes.' },
    { id: 'plumes', k: 'pam', name: 'Feathery plumes', ask: 'A tall grass with feathery plumes, up to 3 metres high, takes its name from these plains.',
      says: 'Pampas! It is called pampas grass.' },
    { id: 'dotted', k: 'sav', name: 'Trees dotted about', ask: 'Single trees stand here and there across this grassland, never close enough to make a wood.',
      says: 'Savanna! It is always in a warm or hot place.' },
    { id: 'africa', k: 'sav', name: 'Half of Africa', ask: 'Grasslands of this kind, of one sort or another, cover almost half of Africa.',
      says: 'Savanna! Giraffes and zebras live on some of them.' },
    { id: 'taino', k: 'sav', name: 'A Caribbean word', ask: 'This grassland\u2019s name came to English through Spanish, from a word of the Taino people of the Caribbean.',
      says: 'Savanna! It has a rainy season and a dry season.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'where', q: 'Where are the prairies?',
      opts: ['North America', 'Antarctica', 'Under the sea'], right: 0,
      why: 'The prairies are the grasslands of North America.' },
    { id: 'shortq', q: 'Which grassland has short grasses?',
      opts: ['The steppe', 'The prairie', 'A forest'], right: 0,
      why: 'Steppes have short grasses, and prairies have tall ones.' },
    { id: 'most', q: 'Where is most of a tall prairie grass?',
      opts: ['Under the ground', 'In the sky', 'In a pond'], right: 0,
      why: 'More than three quarters of it is under the ground, in its roots.' },
    { id: 'lang', q: 'Which language gave us the word steppe?',
      opts: ['Russian', 'Japanese', 'Welsh'], right: 0,
      why: 'The word steppe comes from Russian.' },
    { id: 'country', q: 'In which country are most of the pampas?',
      opts: ['Argentina', 'Norway', 'Egypt'], right: 0,
      why: 'The pampas stretch across Argentina, and into Uruguay and Brazil.' },
    { id: 'treesq', q: 'What does a savanna have dotted across it?',
      opts: ['Trees', 'Igloos', 'Volcanoes'], right: 0,
      why: 'Single trees stand dotted across the grass.' },
    { id: 'half', q: 'About how much of Africa do savannas cover?',
      opts: ['Almost half', 'None of it', 'All of it'], right: 0,
      why: 'Savannas of one sort or another cover almost half of Africa.' },
    { id: 'plumeq', q: 'What is pampas grass known for?',
      opts: ['Feathery plumes', 'Blue flowers', 'Prickly spines'], right: 0,
      why: 'Pampas grass has feathery plumes up to 3 metres tall.' }
  ];
  GG.GRASSLANDS_FACTS = [
    'Prairies are grasslands with tall grasses, and steppes are grasslands with short grasses.',
    'On the tallgrass prairie, many grasses grow 2 metres tall or more, and they are tallest in late summer and autumn.',
    'More than three quarters of a tall prairie grass plant is under the ground, in its roots.',
    'The soil of grasslands like the prairie, the steppe and the pampas is deep, dark and rich for plants.',
    'Grasslands like the prairie, the steppe and the pampas have hot summers and cold winters.',
    'The word prairie is French, and comes from the Latin word for a meadow.',
    'The word steppe comes from Russian, and English has used it since the 1600s.',
    'The great steppe of Europe and Asia stretches about 8,000 kilometres, from Hungary to north-east China.',
    'The pampas are wide, flat plains east of the Andes, across Argentina and into Uruguay and southern Brazil.',
    'The word pampa comes from Quechua, a language of the Andes, and means a flat plain that seems to go on for ever.',
    'Pampas grass, with feathery plumes up to 3 metres tall, is named after the pampas.',
    'A savanna is a grassland with single trees dotted across it, always in a warm or hot place.',
    'Savannas of one sort or another cover almost half of Africa, and they have a rainy season and a dry season.',
    'The word savanna came to English through Spanish, from the Taino people of the Caribbean.',
    'Other grasslands have names of their own too, like the veld of South Africa and the puszta of Hungary.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2c3418';
  var SKY0 = '#cfe6f6', SKY1 = '#eef6fb', HOT0 = '#f6d8a0', HOT1 = '#fbeccc';
  var GRASS = '#5a9a3a', GRASS_D = '#3a7a2a', DRY = '#c8b060', DRY_D = '#a08a3a', SOIL = '#4a3424', SKIN = '#c89060';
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
  /* one blade of grass from (x, y), h tall, its tip leaning by lean */
  function blade(c, x, y, h, lean, col, w) {
    nib(c, col, w || 2); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + lean * 0.2, y - h * 0.6, x + lean, y - h); c.stroke();
  }
  /* a row of grass blades between x0 and x1 standing on y, about h tall,
     swaying by sw */
  function field(c, x0, x1, y, h, gap, col, sw, w) {
    for (var x = x0, i = 0; x <= x1; x += gap, i++) {
      var hh = h * (0.75 + 0.25 * ((i * 37) % 10) / 10), ln = (i % 3 - 1) * h * 0.08 + (sw || 0) * (0.7 + 0.3 * (i % 2));
      blade(c, x, y, hh, ln, i % 2 ? col : GRASS_D, w);
    }
  }
  /* a little person, about s * 60 tall, standing on y */
  function person(c, x, y, s) {
    c.fillStyle = '#4a7ad8'; rr(c, x - 9 * s, y - 40 * s, 18 * s, 26 * s, 6 * s);
    c.fillStyle = '#3a3a5a'; c.fillRect(x - 8 * s, y - 16 * s, 6 * s, 16 * s); c.fillRect(x + 2 * s, y - 16 * s, 6 * s, 16 * s);
    c.fillStyle = SKIN; circ(c, x, y - 50 * s, 10 * s);
    c.fillStyle = '#3a2a22'; c.beginPath(); c.arc(x, y - 52 * s, 10.4 * s, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill();
  }
  /* a round felt tent, as herders use on the steppe */
  function ger(c, x, y, s) {
    c.fillStyle = '#f4f0e4'; c.fillRect(x - 20 * s, y - 16 * s, 40 * s, 16 * s);
    c.beginPath(); c.moveTo(x - 22 * s, y - 16 * s); c.quadraticCurveTo(x, y - 34 * s, x + 22 * s, y - 16 * s); c.closePath(); c.fill();
    nib(c, '#c84a3a', 2 * s); sline(c, x - 20 * s, y - 9 * s, x + 20 * s, y - 9 * s);
    c.fillStyle = '#c84a3a'; c.fillRect(x - 5 * s, y - 12 * s, 10 * s, 12 * s);
  }
  /* a pampas grass clump with feathery plumes, swaying by sw */
  function pampasGrass(c, x, y, s, sw) {
    var i;
    for (i = -3; i <= 3; i++) blade(c, x + i * 3 * s, y, (36 + (i * i) % 5 * 3) * s, i * 7 * s, GRASS_D, 2.2 * s);
    for (i = -2; i <= 2; i++) {
      var tx = x + i * 9 * s + (sw || 0), ty = y - (70 - Math.abs(i) * 8) * s;
      nib(c, '#b8a878', 1.6 * s); sline(c, x + i * 3 * s, y - 20 * s, tx, ty + 10 * s);
      c.fillStyle = '#f6eedc'; ell(c, tx, ty, 6 * s, 15 * s, i * 0.18 + (sw || 0) * 0.02);
      c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, tx - 1.5 * s, ty - 3 * s, 2.4 * s, 9 * s, i * 0.18);
    }
  }
  /* a flat-topped tree, as on a savanna */
  function flatTree(c, x, y, s) {
    nib(c, '#6a4a2a', 5 * s); c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 30 * s); c.lineTo(x - 12 * s, y - 44 * s); c.moveTo(x, y - 30 * s); c.lineTo(x + 14 * s, y - 46 * s); c.stroke();
    c.fillStyle = '#4a7a2a'; ell(c, x, y - 50 * s, 34 * s, 9 * s);
    c.fillStyle = '#5a8a34'; ell(c, x - 4 * s, y - 53 * s, 26 * s, 6 * s);
  }
  /* a giraffe, facing right, its feet on y; step swings its legs */
  function giraffe(c, x, y, s, step) {
    var sw = Math.sin(step || 0) * 4 * s;
    nib(c, '#d8a050', 4 * s);
    sline(c, x - 10 * s, y - 26 * s, x - 10 * s + sw, y); sline(c, x - 4 * s, y - 26 * s, x - 4 * s - sw, y);
    sline(c, x + 10 * s, y - 26 * s, x + 10 * s - sw, y); sline(c, x + 16 * s, y - 26 * s, x + 16 * s + sw, y);
    c.fillStyle = '#e8b060'; ell(c, x + 3 * s, y - 30 * s, 18 * s, 9 * s);
    c.beginPath(); c.moveTo(x + 12 * s, y - 34 * s); c.lineTo(x + 24 * s, y - 64 * s); c.lineTo(x + 30 * s, y - 62 * s); c.lineTo(x + 20 * s, y - 28 * s); c.closePath(); c.fill();
    ell(c, x + 30 * s, y - 66 * s, 7 * s, 4 * s, 0.3);
    c.fillStyle = '#a8702a'; ell(c, x - 4 * s, y - 31 * s, 4 * s, 3 * s); ell(c, x + 7 * s, y - 28 * s, 4 * s, 3 * s); ell(c, x + 12 * s, y - 34 * s, 3 * s, 2.4 * s); ell(c, x + 20 * s, y - 48 * s, 2.4 * s, 2 * s);
    nib(c, '#8a5a20', 1.6 * s); sline(c, x + 27 * s, y - 70 * s, x + 26 * s, y - 75 * s); sline(c, x + 31 * s, y - 70 * s, x + 31 * s, y - 75 * s);
    c.fillStyle = INK; circ(c, x + 32 * s, y - 67 * s, 1.2 * s);
  }
  function mountains(c, x0, x1, y, h, col) {
    c.fillStyle = col; c.beginPath(); c.moveTo(x0, y);
    for (var x = x0, i = 0; x <= x1; x += 22, i++) c.lineTo(x + 11, y - h * (0.6 + 0.4 * ((i * 7) % 3) / 2));
    c.lineTo(x1 + 11, y); c.closePath(); c.fill();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'tall') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = '#8ac060'; c.fillRect(18, 250, 184, 54);
      person(c, 110, 262, 1.3);
      field(c, 22, 200, 268, 150, 7, GRASS, 0, 2.4);
      tag(c, 'taller than you', 110, 282);
    } else if (id === 'roots') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = SOIL; c.fillRect(18, 128, 184, 176);
      c.fillStyle = '#5a4030'; for (i = 0; i < 14; i++) ell(c, 30 + (i * 53) % 170, 150 + (i * 37) % 110, 5, 3);
      field(c, 30, 190, 130, 60, 10, GRASS, 0, 2.4);
      nib(c, '#e8d8b0', 1.6);
      for (i = 0; i < 9; i++) { var rx = 34 + i * 19; c.beginPath(); c.moveTo(rx, 130); c.quadraticCurveTo(rx + (i % 2 ? 8 : -8), 190, rx + (i % 3 - 1) * 6, 262 - (i % 3) * 10); c.stroke(); sline(c, rx + 2, 170, rx + 12, 186); sline(c, rx - 1, 206, rx - 10, 222); }
      tag(c, 'mostly underground', 110, 282);
    } else if (id === 'meadow') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = '#8ac060'; c.fillRect(18, 200, 184, 104);
      field(c, 22, 200, 236, 40, 8, GRASS, 0, 2);
      var fl = ['#f8d040', '#ffffff', '#e86a8a'];
      for (i = 0; i < 12; i++) { c.fillStyle = fl[i % 3]; circ(c, 28 + (i * 61) % 170, 214 + (i * 23) % 40, 4); }
      /* a little card with the Latin word on it */
      c.fillStyle = '#ffffff'; rr(c, 50, 82, 120, 74, 8);
      word(c, 'pratum', 110, 106, INK, 20); word(c, 'a meadow', 110, 134, '#5a6a3a', 15);
      tag(c, 'a meadow word', 110, 282);
    } else if (id === 'short') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = '#ffffff'; ell(c, 64, 96, 26, 9); ell(c, 156, 120, 22, 8);
      c.fillStyle = '#a8c070'; c.fillRect(18, 214, 184, 90);
      ger(c, 136, 220, 1.3);
      field(c, 22, 200, 252, 16, 6, '#7a9a3a', 0, 1.8);
      tag(c, 'short grass', 110, 282);
    } else if (id === 'russian') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = '#a8c070'; c.fillRect(18, 230, 184, 74);
      field(c, 22, 200, 262, 14, 6, '#7a9a3a', 0, 1.8);
      /* a nesting doll, a well-known toy from Russia */
      c.fillStyle = '#d83a3a'; ell(c, 110, 190, 40, 48); circ(c, 110, 122, 30);
      c.fillStyle = '#f4d8b8'; circ(c, 110, 124, 19);
      c.fillStyle = INK; circ(c, 103, 122, 2.4); circ(c, 117, 122, 2.4);
      c.fillStyle = '#e8506a'; circ(c, 100, 131, 3); circ(c, 120, 131, 3);
      c.fillStyle = '#ffffff'; ell(c, 110, 196, 24, 28);
      c.fillStyle = '#f8c040'; circ(c, 110, 190, 9); c.fillStyle = '#e86a3a'; circ(c, 110, 190, 4);
      tag(c, 'a Russian word', 110, 282);
    } else if (id === 'hungary') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = '#a8c070'; c.fillRect(18, 150, 184, 154);
      field(c, 22, 200, 196, 14, 6, '#7a9a3a', 0, 1.8);
      /* a long road across the grass, a flag at each end */
      nib(c, '#ffffff', 3); c.setLineDash([8, 7]); sline(c, 40, 170, 180, 170); c.setLineDash([]);
      nib(c, '#6a4a2a', 2.4); sline(c, 34, 176, 34, 136); sline(c, 186, 176, 186, 136);
      c.fillStyle = '#d83a3a'; c.fillRect(35, 136, 18, 12); c.fillStyle = '#e8b040'; c.fillRect(187, 136, 18, 12);
      c.fillStyle = '#ffffff'; rr(c, 60, 82, 100, 34, 10); word(c, '8,000 km', 110, 99, INK, 20);
      field(c, 22, 200, 252, 16, 6, '#7a9a3a', 0, 1.8);
      tag(c, 'Hungary to China', 110, 282);
    } else if (id === 'plain') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      mountains(c, 18, 202, 160, 34, '#9aa8c0');
      c.fillStyle = '#b8c878'; c.fillRect(18, 160, 184, 144);
      nib(c, 'rgba(120,140,70,0.5)', 1.4); for (i = 0; i < 6; i++) sline(c, 18, 172 + i * i * 4, 202, 172 + i * i * 4);
      field(c, 22, 200, 262, 18, 7, '#8aa040', 0, 1.8);
      tag(c, 'a word for plain', 110, 282);
    } else if (id === 'atlantic') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      mountains(c, 18, 90, 150, 40, '#9aa8c0');
      c.fillStyle = '#b8c878'; c.fillRect(18, 150, 130, 154);
      c.fillStyle = '#4a8ac8'; c.beginPath(); c.moveTo(148, 150); c.quadraticCurveTo(136, 220, 156, 304); c.lineTo(202, 304); c.lineTo(202, 150); c.closePath(); c.fill();
      nib(c, '#ffffff', 2); for (i = 0; i < 4; i++) { c.beginPath(); c.arc(176, 176 + i * 30, 7, Math.PI, 0); c.stroke(); }
      field(c, 22, 132, 262, 18, 7, '#8aa040', 0, 1.8);
      tag(c, 'from the Atlantic', 110, 282);
    } else if (id === 'plumes') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = '#b8c878'; c.fillRect(18, 236, 184, 68);
      pampasGrass(c, 110, 250, 2.2, 0);
      tag(c, 'feathery plumes', 110, 282);
    } else if (id === 'dotted') {
      backdrop(c, 18, 54, 184, 248, HOT0, HOT1);
      c.fillStyle = '#ffe890'; circ(c, 170, 86, 16);
      c.fillStyle = '#d8c070'; c.fillRect(18, 180, 184, 124);
      flatTree(c, 56, 200, 0.9); flatTree(c, 150, 214, 1.1); flatTree(c, 104, 186, 0.6);
      field(c, 22, 200, 262, 20, 7, DRY_D, 0, 1.8);
      tag(c, 'trees dotted about', 110, 282);
    } else if (id === 'africa') {
      backdrop(c, 18, 54, 184, 248, HOT0, HOT1);
      c.fillStyle = '#d8c070'; c.fillRect(18, 206, 184, 98);
      flatTree(c, 150, 230, 1.2);
      giraffe(c, 60, 250, 1.6, 0.6);
      /* a zebra beside it, facing right */
      nib(c, '#f8f8f4', 4); sline(c, 124, 240, 124, 266); sline(c, 132, 240, 132, 266); sline(c, 150, 240, 150, 266); sline(c, 158, 240, 158, 266);
      c.fillStyle = '#f8f8f4'; ell(c, 141, 236, 24, 12);
      c.beginPath(); c.moveTo(154, 232); c.lineTo(166, 210); c.lineTo(174, 214); c.lineTo(164, 238); c.closePath(); c.fill();
      ell(c, 175, 214, 8, 5, 0.5);
      c.fillStyle = '#2a2a2a'; ell(c, 180, 218, 3, 2.4, 0.5);
      nib(c, '#2a2a2a', 2.2);
      for (i = 0; i < 6; i++) { var zx = 124 + i * 7; c.beginPath(); c.moveTo(zx, 226 + (i === 0 || i === 5 ? 3 : 0)); c.quadraticCurveTo(zx + 3, 236, zx, 246 - (i === 0 || i === 5 ? 3 : 0)); c.stroke(); }
      sline(c, 158, 228, 166, 226); sline(c, 161, 222, 169, 220); sline(c, 164, 216, 171, 214);
      for (i = 0; i < 4; i++) sline(c, [124, 132, 150, 158][i] - 2, 254, [124, 132, 150, 158][i] + 2, 254);
      nib(c, '#2a2a2a', 3); c.beginPath(); c.moveTo(156, 226); c.lineTo(167, 207); c.stroke();
      c.fillStyle = INK; circ(c, 175, 211, 1.4);
      tag(c, 'half of Africa', 110, 282);
    } else if (id === 'taino') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      c.fillStyle = '#4a9ad8'; c.fillRect(18, 190, 184, 114);
      c.fillStyle = '#f0d898'; ell(c, 110, 214, 70, 20);
      /* a palm tree on the little island */
      nib(c, '#8a6a3a', 6); c.beginPath(); c.moveTo(104, 212); c.quadraticCurveTo(110, 170, 124, 142); c.stroke();
      c.fillStyle = '#3a8a3a'; for (i = 0; i < 5; i++) ell(c, 124 + Math.cos(i * 1.25) * 20, 142 + Math.sin(i * 1.25) * 8 - 4, 22, 6, i * 1.25);
      c.fillStyle = '#ffffff'; rr(c, 34, 74, 92, 40, 12); word(c, 'zabana', 80, 94, INK, 20);
      nib(c, '#ffffff', 2); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(60 + i * 50, 256, 7, Math.PI, 0); c.stroke(); }
      tag(c, 'a Caribbean word', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2c3418';
  var IX = { pra: 238, ste: 284, pam: 330, sav: 376 }, IY = 86;
  var WX = { pra: 222, ste: 310, pam: 222, sav: 310 }, WY = { pra: 140, ste: 140, pam: 206, sav: 206 }, WW = 84, WH = 62;
  /* the wind in the grass: how far a blade's tip leans, gently to and fro */
  function sway(t) { return Math.sin((+t || 0) * TAU / 2.4) * 4; }
  /* the clouds over the steppe drift slowly across, over and over */
  function drift(t) { return ((((+t || 0) * 8) % 120) + 120) % 120; }
  /* the giraffe strolls across the savanna, once every 8 seconds */
  function stroll(t) { return ((((+t || 0) / 8) % 1) + 1) % 1; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var sw = lit ? sway(t) : 0;
    if (k === 'pra') {
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      person(c, x + 42, y + 62, 0.62);
      field(c, x + 2, x + WW, y + 64, 48, 5, GRASS, sw, 1.8);
    } else if (k === 'ste') {
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      var dx = lit ? drift(t) : 30;
      c.fillStyle = '#ffffff'; ell(c, x - 18 + dx, y + 14, 12, 4); ell(c, x + 40 + dx * 0.6 - 30, y + 24, 9, 3);
      c.fillStyle = '#a8c070'; c.fillRect(x, y + 40, WW, 22);
      ger(c, x + 58, y + 46, 0.5);
      field(c, x + 2, x + WW, y + 62, 8, 4, '#7a9a3a', sw * 0.4, 1.4);
    } else if (k === 'pam') {
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      mountains(c, x - 10, x + WW, y + 36, 12, '#9aa8c0');
      c.fillStyle = '#b8c878'; c.fillRect(x, y + 36, WW, 26);
      pampasGrass(c, x + 28, y + 62, 0.62, sw * 0.8);
      pampasGrass(c, x + 62, y + 62, 0.5, sw * 0.6);
    } else {
      backdrop(c, x, y, WW, WH, HOT0, HOT1);
      c.fillStyle = '#d8c070'; c.fillRect(x, y + 40, WW, 22);
      flatTree(c, x + 22, y + 50, 0.5); flatTree(c, x + 66, y + 46, 0.36);
      var p = lit ? stroll(t) : 0.5;
      giraffe(c, x - 20 + p * (WW + 30), y + 60, 0.52, lit ? t * 6 : 0);
    }
    c.restore();
  }
  var SAY = { pra: 'grass taller than you', ste: 'short grass, wide sky', pam: 'plumes in the breeze', sav: 'trees here and there' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-grasslands', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef6e4'; circ(c, x, y, 15);
    c.lineCap = 'round';
    if (k === 'pra') { for (var i = -2; i <= 2; i++) blade(c, x + i * 4, y + 10, 20, i * 1.5, GRASS_D, 2); }
    else if (k === 'ste') { nib(c, '#7a9a3a', 2); sline(c, x - 11, y + 4, x + 11, y + 4); for (var j = -2; j <= 2; j++) blade(c, x + j * 5, y + 4, 6, 1, '#7a9a3a', 1.8); }
    else if (k === 'pam') { nib(c, '#8a7a4a', 1.6); sline(c, x, y + 11, x + 1, y - 2); c.fillStyle = '#d8ccaa'; ell(c, x + 1, y - 5, 4, 8); }
    else { nib(c, '#6a4a2a', 2.4); sline(c, x, y + 10, x, y - 2); c.fillStyle = '#4a7a2a'; ell(c, x, y - 4, 11, 4); }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which grassland is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Grasslands = GG.dr.kit('grasslands', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.sway = sway; SET.drift = drift; SET.stroll = stroll;
  GG.pickTable(SET, {
    key: 'grasslands', pre: 'ud', per: PER_DAY, order: order, qs: QS, facts: GG.GRASSLANDS_FACTS, next: 'nextCard',
    intro: 'Here are four great grasslands of the world.',
    q: 'Which is it?',
    run: 'Off to find out\u2026', more: 'And a question about the world\u2019s grasslands:',
    at: 'the prairie or steppe board'
  });
  GG.tableBase(SET, { label: ['PRAIRIE OR STEPPE', 'prairie or steppe board'], prompt: ['Tap to look at four grasslands of the world', 'Tap to look at today\u2019s prairie or steppe cards'], spot: [302, -1180, -300, 14, true, 2], key: 'grasslands', pre: 'ud', hint: 'Near here there is a prairie or steppe board. Is each card about a prairie, a steppe, the pampas or a savanna?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with gold blades of grass on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2c3418'; c.fillRect(-18, -50, 36, 34);
      c.strokeStyle = '#ffd84a'; c.lineWidth = 2.4; c.lineCap = 'round';
      for (var i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 5, -20); c.quadraticCurveTo(i * 5 + i, -32, i * 7, -44 + Math.abs(i) * 3); c.stroke(); }
    }], draw: ['ud-stage', GG.dr.scene(SET, 'screen-grasslands', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
