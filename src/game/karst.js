/* Guin's Garden - v1.303: Sinkhole, cave, spring or limestone pavement?

   A karst model: on the left of the card, a picture of something from
   limestone country, like rain draining into a hollow in a field, a cave
   passage big enough for explorers, water flowing out of a cave mouth, or
   ferns in the cracks of flat grey rock; on the right, a slice through a
   limestone hill. Each day three cards come up, one at a time, out of
   twelve, and she says which part of the karst landscape the card is
   about: a sinkhole, a cave, a spring or a limestone pavement. Then that
   part of the hill lights up in gold.
   It goes with the cave drips table (stalactites and stalagmites), the
   wearing-away and weathering tables and the hot springs table; none of
   them shows how water dissolving rock makes a whole landscape.
   Every fact was checked (December 2026):
   - National Park Service, "Karst landscapes": karst is associated with
     soluble rock types such as limestone, marble and gypsum; a sinkhole is
     a depression or hole formed when the land surface sinks because of
     bedrock dissolution underground; karst has sinkholes, sinking streams,
     caves and springs, many of which are cave entrances; about 20% of the
     United States is underlain by karst, and 40% of groundwater used for
     drinking comes from karst aquifers.
   - National Park Service, "Caves and aquifers": rain picks up carbon
     dioxide, so it is slightly acidic by the time it reaches the bedrock;
     it dissolves the rock along fractures, faults and layers, and over
     thousands of years the gaps widen into solution caves, the most
     common kind of cave; karstic springs provide drinking water to
     millions of people.
   - USGS, "What is a sinkhole?": a depression in the ground with no
     natural external surface drainage, so rain drains underground; soluble
     rocks include salt, gypsum and limestone; once the hollows below are
     big enough, a sudden collapse of the land surface can occur; Florida
     is a leading example, as much of it sits on limestone.
   - USGS Water Science School, "Springs and the water cycle": a spring
     occurs when an aquifer fills to the point where groundwater spills out
     at the surface; the largest springs are formed in limestone and
     dolomite.
   - The Wildlife Trusts, "Limestone pavement": thought to have been formed
     by glaciers scouring horizontally bedded limestone; the deep fissures
     are grykes and the blocks between them clints; ferns flourish in the
     damp grykes.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.karst = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(28,30,34,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6945;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'sink', name: 'Sinkhole', short: 'Sinkhole', secret: 'The ground sinks in' },
    { id: 'cave', name: 'Cave', short: 'Cave', secret: 'Hollowed out below' },
    { id: 'spring', name: 'Spring', short: 'Spring', secret: 'Water flows out' },
    { id: 'pave', name: 'Pavement', short: 'Pavement', secret: 'Flat rock, deep cracks' }
  ];
  var CARDS = [
    { id: 'drain', k: 'sink', name: 'Rain drains down', ask: 'It is a dip in a field with no stream running out of it, so the rain drains away underground.',
      says: 'Sinkhole! A sinkhole has no stream flowing out, so the rain drains away underground.' },
    { id: 'fell', k: 'sink', name: 'Suddenly fell in', ask: 'The rock underneath was slowly dissolved away, until one day the ground above suddenly fell in.',
      says: 'Sinkhole! When the rock below is dissolved away, the land above can suddenly collapse.' },
    { id: 'florida', k: 'sink', name: 'Common in Florida', ask: 'Much of Florida sits on limestone, so these round dips in the ground are common there.',
      says: 'Sinkhole! Sinkholes are common in Florida, where much of the land sits on limestone.' },
    { id: 'cracks', k: 'cave', name: 'Cracks made wider', ask: 'Over thousands of years, rainwater dissolved the rock along its cracks, until they were wide enough to walk along.',
      says: 'Cave! Water dissolves the rock along its cracks, and over thousands of years they widen into caves.' },
    { id: 'acid', k: 'cave', name: 'Slightly acidic rain', ask: 'Rain picks up carbon dioxide as it soaks down, so it is slightly acidic when it reaches the rock and hollows it out.',
      says: 'Cave! Rain that is slightly acidic dissolves the limestone, hollowing out caves.' },
    { id: 'room', k: 'cave', name: 'Room under the hill', ask: 'Water has hollowed a long, wide passage out of the rock under the hill, big enough for explorers.',
      says: 'Cave! Caves hollowed out by water, called solution caves, are the most common kind.' },
    { id: 'spill', k: 'spring', name: 'Spilling out', ask: 'The water stored in the rock underground fills up until it spills out on the hillside.',
      says: 'Spring! A spring is where water stored underground spills out at the surface.' },
    { id: 'drink', k: 'spring', name: 'Drinking water', ask: 'Water flowing out of the limestone here gives drinking water to millions of people.',
      says: 'Spring! Springs in limestone country give drinking water to millions of people.' },
    { id: 'mouth', k: 'spring', name: 'From a cave mouth', ask: 'Water that sank into the rock comes back out here, from the mouth of a cave, as a stream.',
      says: 'Spring! Water comes back out of the rock at springs, and many are at cave entrances.' },
    { id: 'ice', k: 'pave', name: 'Scraped flat by ice', ask: 'Glaciers are thought to have scraped this flat, bare layer of limestone.',
      says: 'Pavement! Limestone pavement is thought to have been scraped flat by glaciers.' },
    { id: 'grykes', k: 'pave', name: 'Clints and grykes', ask: 'Its flat blocks are called clints, and the deep cracks between them grykes.',
      says: 'Pavement! A limestone pavement\u2019s blocks are clints, and the cracks between them are grykes.' },
    { id: 'ferns', k: 'pave', name: 'Ferns in the cracks', ask: 'Ferns grow down in its damp, sheltered cracks, between the flat grey blocks.',
      says: 'Pavement! Ferns grow in the damp cracks of a limestone pavement.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'rock', q: 'Which rock is often hollowed out into caves and sinkholes?',
      opts: ['Limestone', 'Granite', 'Coloured glass'], right: 0,
      why: 'Limestone dissolves in slightly acidic rainwater, so it is hollowed out into caves and sinkholes.' },
    { id: 'acid', q: 'What makes rainwater slightly acidic as it soaks down?',
      opts: ['Carbon dioxide', 'Sand', 'Sunlight'], right: 0,
      why: 'Rain picks up carbon dioxide as it soaks down, which makes it slightly acidic.' },
    { id: 'spring', q: 'What is a spring?',
      opts: ['Water coming out of the ground', 'A kind of rock that is found in caves', 'A deep crack'], right: 0,
      why: 'A spring is where water stored underground spills out at the surface.' },
    { id: 'grykes', q: 'What are the cracks in a limestone pavement called?',
      opts: ['Grykes', 'Clints', 'Stalactites'], right: 0,
      why: 'The cracks are grykes, and the flat blocks between them are clints.' },
    { id: 'ice', q: 'What is thought to have scraped limestone pavements flat?',
      opts: ['Glaciers', 'Volcanoes', 'Earthquakes'], right: 0,
      why: 'Glaciers are thought to have scraped the limestone flat, before rain widened its cracks.' },
    { id: 'fall', q: 'Why can the ground suddenly fall into a sinkhole?',
      opts: ['The rock below was dissolved', 'It was dug out', 'The wind blew it'], right: 0,
      why: 'Water dissolves the rock below, and once the hollow is big enough, the ground above can collapse.' },
    { id: 'florida', q: 'Where are sinkholes common?',
      opts: ['Florida', 'Antarctica', 'The Moon'], right: 0,
      why: 'Much of Florida sits on limestone, so sinkholes are common there.' },
    { id: 'us', q: 'About how much of the United States has karst under it?',
      opts: ['About a fifth', 'About half', 'All of it'], right: 0,
      why: 'About 20% of the United States has karst under it.' }
  ];
  GG.KARST_FACTS = [
    'Karst is land shaped by water dissolving rock such as limestone, marble or gypsum.',
    'Rain picks up carbon dioxide as it soaks down, so it is slightly acidic when it reaches the rock.',
    'Over thousands of years, water dissolves the rock along its cracks, and they widen into caves.',
    'A sinkhole is a hollow with no stream flowing out of it, so the rain drains away underground.',
    'When the rock under a sinkhole is dissolved away, the ground above can suddenly fall in.',
    'A spring is where water stored underground spills out at the surface. In karst, many springs are at cave entrances.',
    'About a fifth of the United States has karst under it, and 40% of the groundwater people there drink comes from it.',
    'Limestone pavement is thought to have been scraped flat by glaciers. Its blocks are clints, and the cracks between them grykes.',
    'Ferns grow in the damp, sheltered cracks of a limestone pavement.'
  ];

  /* ---------- small drawings ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', ROCK = '#b8b4a8', ROCK2 = '#a29e92', SOIL = '#6a8a48';
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  function drop(c, x, y, s, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x, y - 6 * s); c.quadraticCurveTo(x + 4 * s, y, x, y + 3 * s); c.quadraticCurveTo(x - 4 * s, y, x, y - 6 * s); c.fill(); }
  function fern(c, x, y, h, col) {
    nib(c, col, 2); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 4, y - h * 0.6, x + 10, y - h); c.stroke();
    for (var i = 1; i < 6; i++) { var t = i / 6, px = x + 10 * t * t, py = y - h * t; nib(c, col, 1.6); sline(c, px, py, px - 7 + t * 3, py - 2); sline(c, px, py, px + 7 - t * 3, py - 4); }
  }
  function strata(c, x0, y0, x1, y1) {
    c.fillStyle = ROCK; c.fillRect(x0, y0, x1 - x0, y1 - y0);
    nib(c, 'rgba(90,86,78,0.35)', 1.4); for (var y = y0 + 12; y < y1; y += 14) sline(c, x0, y, x1, y);
  }
  function cloud(c, x, y) { c.fillStyle = '#e8ecf0'; circ(c, x, y, 16); circ(c, x + 18, y + 2, 13); circ(c, x - 18, y + 3, 12); }
  function palm(c, x, y) {
    nib(c, '#8a6a3a', 5); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 6, y - 30, x + 2, y - 60); c.stroke();
    c.fillStyle = '#3a8a3a'; for (var i = 0; i < 5; i++) { c.save(); c.translate(x + 2, y - 60); c.rotate(-2.6 + i * 0.6); ell(c, 16, 0, 18, 5); c.restore(); }
  }
  function person(c, x, y) {
    c.fillStyle = '#e8b830'; c.beginPath(); c.arc(x, y - 22, 6, Math.PI, TAU); c.fill();
    c.fillStyle = '#fff8c0'; circ(c, x + 5, y - 22, 2);
    c.fillStyle = '#f0c8a0'; circ(c, x, y - 18, 4.5);
    c.fillStyle = '#d04a3a'; c.fillRect(x - 5, y - 14, 10, 10);
    nib(c, '#3a3040', 3); sline(c, x - 3, y - 4, x - 3, y + 4); sline(c, x + 3, y - 4, x + 3, y + 4);
  }
  var LOOK = {
    drain: '#a8c8e8', fell: '#a8c8e8', florida: '#b8dcf0', cracks: '#3a3836', acid: '#a8c0d8', room: '#2e2c2a',
    spill: '#b8d8ec', drink: '#b0d4e8', mouth: '#a8cce4', ice: '#c8dcec', grykes: '#a8c8a0', ferns: '#a0c098'
  };

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'drain') {
      /* a field with a round hollow, rain falling and draining away into it */
      cloud(c, 80, 86); cloud(c, 150, 100);
      c.fillStyle = SOIL; c.fillRect(18, 170, 184, 132);
      c.fillStyle = '#4a6a34'; ell(c, 110, 196, 54, 16);
      c.fillStyle = '#3a5428'; ell(c, 110, 200, 34, 9);
      for (i = 0; i < 9; i++) drop(c, 40 + i * 18, 118 + (i % 3) * 14, 1, '#4a8ad8');
      nib(c, '#4a8ad8', 3); sline(c, 110, 206, 110, 250); c.fillStyle = '#4a8ad8'; c.beginPath(); c.moveTo(102, 246); c.lineTo(118, 246); c.lineTo(110, 258); c.fill();
    } else if (id === 'fell') {
      /* a slice through the ground: the hollow in the rock, and the field fallen into it */
      strata(c, 18, 150, 202, 302);
      c.fillStyle = SOIL; c.fillRect(18, 132, 184, 22);
      c.fillStyle = LOOK.fell; c.beginPath(); c.moveTo(70, 132); c.lineTo(150, 132); c.lineTo(140, 154); c.lineTo(80, 154); c.closePath(); c.fill();
      c.fillStyle = '#4a4640'; c.beginPath(); c.moveTo(80, 154); c.quadraticCurveTo(60, 230, 110, 250); c.quadraticCurveTo(160, 230, 140, 154); c.closePath(); c.fill();
      c.fillStyle = '#7a6a50'; for (i = 0; i < 7; i++) poly(c, [84 + i * 8, 248 - (i % 2) * 6, 92 + i * 8, 240, 96 + i * 8, 250], '#7a6a50');
      c.fillStyle = SOIL; poly(c, [78, 200, 104, 192, 112, 210, 84, 214], SOIL); poly(c, [118, 206, 138, 196, 142, 214], SOIL);
    } else if (id === 'florida') {
      c.fillStyle = '#e0d8a8'; c.fillRect(18, 180, 184, 122);
      palm(c, 46, 200); palm(c, 176, 196);
      /* a round hole with steep sandy sides, and water far down in it */
      c.fillStyle = '#7a6a44'; ell(c, 112, 228, 56, 24);
      c.fillStyle = '#5a4c30'; ell(c, 112, 234, 48, 18);
      c.fillStyle = '#3a6a98'; ell(c, 112, 244, 34, 9);
      nib(c, '#c8b880', 2); c.beginPath(); c.ellipse(112, 228, 56, 24, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
      c.fillStyle = '#ffd040'; circ(c, 170, 90, 18);
    } else if (id === 'cracks') {
      /* cracks in the rock, widening into a passage */
      c.fillStyle = '#a29e92'; c.fillRect(18, 54, 184, 248);
      nib(c, 'rgba(80,76,70,0.5)', 1.4); for (y = 70; y < 300; y += 16) sline(c, 18, y, 202, y);
      nib(c, '#3a3836', 2); sline(c, 46, 54, 52, 150); sline(c, 150, 54, 160, 140);
      nib(c, '#3a3836', 6); sline(c, 52, 150, 60, 200);
      c.fillStyle = '#3a3836'; c.beginPath(); c.moveTo(20, 220); c.quadraticCurveTo(100, 190, 200, 214); c.lineTo(200, 262); c.quadraticCurveTo(100, 280, 20, 258); c.closePath(); c.fill();
      drop(c, 56, 176, 1, '#6ab0f0'); drop(c, 156, 118, 1, '#6ab0f0');
    } else if (id === 'acid') {
      cloud(c, 90, 80); cloud(c, 150, 92);
      c.fillStyle = '#7a5a3a'; c.fillRect(18, 150, 184, 40);
      strata(c, 18, 190, 202, 302);
      for (i = 0; i < 10; i++) drop(c, 34 + i * 17, 120 + (i % 3) * 10, 1, '#4a8ad8');
      for (i = 0; i < 6; i++) { drop(c, 40 + i * 26, 168 + (i % 2) * 10, 0.9, '#6ab0f0'); c.fillStyle = 'rgba(255,255,255,0.9)'; circ(c, 46 + i * 26, 160 + (i % 2) * 10, 2); }
      c.fillStyle = '#4a4640'; ell(c, 110, 246, 60, 18);
    } else if (id === 'room') {
      /* a long passage inside the hill, and an explorer with a lamp */
      c.fillStyle = '#8a8478'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = '#2e2c2a'; c.beginPath(); c.moveTo(18, 150); c.quadraticCurveTo(110, 110, 202, 140); c.lineTo(202, 262); c.quadraticCurveTo(110, 280, 18, 262); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,248,192,0.18)'; c.beginPath(); c.moveTo(78, 236); c.lineTo(190, 190); c.lineTo(190, 260); c.closePath(); c.fill();
      person(c, 72, 262);
    } else if (id === 'spill') {
      /* a slice through a hill: water filling the rock, spilling out on its side */
      c.fillStyle = SOIL; poly(c, [18, 120, 120, 120, 202, 210, 202, 302, 18, 302], SOIL);
      strata(c, 18, 132, 202, 302);
      c.fillStyle = LOOK.spill; poly(c, [124, 132, 202, 132, 202, 214], LOOK.spill);
      c.fillStyle = 'rgba(74,138,216,0.55)'; c.fillRect(18, 214, 184, 88);
      c.fillStyle = 'rgba(74,138,216,0.55)'; poly(c, [124, 132, 202, 214, 202, 214, 124, 132], 'rgba(74,138,216,0.55)');
      nib(c, '#2a6ad0', 5); c.beginPath(); c.moveTo(182, 196); c.quadraticCurveTo(192, 210, 200, 240); c.stroke();
      c.fillStyle = LOOK.spill; poly(c, [120, 120, 202, 120, 202, 196, 180, 196], LOOK.spill);
      nib(c, '#5a7a3a', 4); sline(c, 120, 120, 182, 196);
    } else if (id === 'drink') {
      /* water flowing out of the rock into a pool, and a tap with a glass */
      c.fillStyle = ROCK2; c.fillRect(18, 54, 184, 120);
      c.fillStyle = '#4a4640'; ell(c, 110, 160, 30, 16);
      c.fillStyle = '#4a8ad8'; c.beginPath(); c.moveTo(96, 166); c.quadraticCurveTo(110, 190, 100, 212); c.lineTo(122, 212); c.quadraticCurveTo(128, 190, 124, 166); c.closePath(); c.fill();
      c.fillStyle = '#5a9ad8'; ell(c, 110, 230, 76, 24);
      c.fillStyle = 'rgba(255,255,255,0.4)'; ell(c, 92, 224, 20, 4);
      c.fillStyle = 'rgba(220,240,255,0.85)'; c.beginPath(); c.moveTo(150, 268); c.lineTo(178, 268); c.lineTo(174, 298); c.lineTo(154, 298); c.closePath(); c.fill();
      c.fillStyle = '#4a8ad8'; c.fillRect(155, 280, 18, 16);
    } else if (id === 'mouth') {
      c.fillStyle = ROCK2; c.fillRect(18, 54, 184, 248);
      nib(c, 'rgba(80,76,70,0.4)', 1.4); for (y = 70; y < 200; y += 16) sline(c, 18, y, 202, y);
      c.fillStyle = '#2e2c2a'; c.beginPath(); c.moveTo(50, 210); c.quadraticCurveTo(110, 110, 170, 210); c.closePath(); c.fill();
      c.fillStyle = '#5a8a40'; c.fillRect(18, 210, 184, 92);
      c.fillStyle = '#4a8ad8'; c.beginPath(); c.moveTo(70, 210); c.lineTo(150, 210); c.quadraticCurveTo(160, 260, 130, 302); c.lineTo(80, 302); c.quadraticCurveTo(70, 250, 70, 210); c.closePath(); c.fill();
      nib(c, 'rgba(255,255,255,0.6)', 2); for (i = 0; i < 4; i++) sline(c, 90 + i * 10, 226 + i * 16, 104 + i * 10, 230 + i * 16);
    } else if (id === 'ice') {
      /* a glacier sliding over flat grey rock, scratching it */
      c.fillStyle = '#9a968a'; c.fillRect(18, 200, 184, 102);
      nib(c, 'rgba(60,56,50,0.5)', 1.6); for (i = 0; i < 6; i++) sline(c, 30 + i * 12, 220 + i * 12, 120 + i * 12, 220 + i * 12);
      c.fillStyle = '#eef6fc'; c.beginPath(); c.moveTo(18, 110); c.quadraticCurveTo(110, 96, 160, 150); c.quadraticCurveTo(176, 180, 150, 200); c.lineTo(18, 200); c.closePath(); c.fill();
      c.fillStyle = '#c8e0f0'; c.beginPath(); c.moveTo(150, 200); c.quadraticCurveTo(176, 180, 160, 150); c.lineTo(166, 170); c.quadraticCurveTo(170, 190, 150, 200); c.fill();
      nib(c, '#b0d0e8', 2); sline(c, 40, 140, 110, 150); sline(c, 30, 170, 120, 176);
      nib(c, '#fff', 3); sline(c, 170, 196, 196, 196); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(196, 190); c.lineTo(202, 196); c.lineTo(196, 202); c.fill();
    } else if (id === 'grykes' || id === 'ferns') {
      /* flat grey blocks seen from above, with deep dark cracks between them */
      c.fillStyle = '#2e2c2a'; c.fillRect(18, 90, 184, 212);
      var B = [[24, 96, 70, 52], [100, 96, 96, 44], [24, 154, 52, 64], [82, 146, 60, 70], [148, 146, 48, 62], [24, 224, 90, 72], [120, 214, 76, 82]];
      B.forEach(function (b) { c.fillStyle = '#c4c0b4'; c.fillRect(b[0], b[1], b[2], b[3]); c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(b[0], b[1], b[2], 4); c.fillStyle = 'rgba(90,86,78,0.25)'; circ(c, b[0] + b[2] * 0.6, b[1] + b[3] * 0.5, 4); });
      if (id === 'ferns') { fern(c, 72, 152, 30, '#3a8a3a'); fern(c, 138, 144, 26, '#4a9a3a'); fern(c, 112, 220, 32, '#3a8a3a'); fern(c, 76, 222, 22, '#4a9a3a'); }
    }
    c.restore();
  }

  /* ---------- the board on the right: a slice through a limestone hill ---------- */
  var BG = '#1a1c20';
  var IX = { sink: 238, cave: 284, spring: 330, pave: 376 }, IY = 86;
  var SURF = [218, 176, 236, 176, 246, 198, 262, 198, 272, 176, 300, 174, 360, 172, 398, 224, 398, 272, 218, 272];
  function sign(c, k, x, y) {
    c.fillStyle = '#0a0b0d'; circ(c, x, y, 15);
    if (k === 'sink') { c.fillStyle = '#6a8a48'; c.fillRect(x - 11, y - 2, 22, 9); c.fillStyle = '#0a0b0d'; ell(c, x, y - 1, 7, 4); nib(c, '#6ab0f0', 2); sline(c, x, y - 9, x, y - 5); }
    else if (k === 'cave') { c.fillStyle = '#b8b4a8'; c.fillRect(x - 11, y - 9, 22, 17); c.fillStyle = '#0a0b0d'; ell(c, x, y + 1, 8, 4); }
    else if (k === 'spring') { c.fillStyle = '#b8b4a8'; poly(c, [x - 11, y - 9, x + 3, y - 9, x + 11, y + 8, x - 11, y + 8], '#b8b4a8'); nib(c, '#6ab0f0', 3); c.beginPath(); c.moveTo(x + 2, y - 2); c.quadraticCurveTo(x + 8, y + 2, x + 10, y + 9); c.stroke(); }
    else { for (var j = 0; j < 3; j++) for (var i = 0; i < 2; i++) { c.fillStyle = '#c4c0b4'; c.fillRect(x - 10 + j * 7.4, y - 8 + i * 8.6, 6, 7); } }
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-karst', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      poly(e2, SURF, ROCK);
      nib(e2, 'rgba(70,66,60,0.4)', 1.2); for (var y = 190; y < 272; y += 12) sline(e2, 218, y, 398, y);
      /* grass on top, but bare rock where the pavement is */
      nib(e2, SOIL, 4); e2.beginPath(); e2.moveTo(218, 176); e2.lineTo(236, 176); e2.lineTo(246, 198); e2.lineTo(262, 198); e2.lineTo(272, 176); e2.lineTo(300, 174); e2.stroke();
      e2.beginPath(); e2.moveTo(360, 172); e2.lineTo(380, 199); e2.stroke();
      nib(e2, '#2a2826', 2); for (var x = 310; x < 356; x += 10) sline(e2, x, 173, x, 182);
      e2.fillStyle = '#2a2826'; ell(e2, 300, 228, 32, 10);
      nib(e2, '#2a2826', 2); sline(e2, 254, 198, 276, 222);
      e2.fillStyle = '#2a2826'; ell(e2, 386, 214, 6, 5);
      nib(e2, 'rgba(106,176,240,0.6)', 3); sline(e2, 388, 216, 396, 230);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    if (k === 'sink') {
      nib(c, GOLD, 4); c.beginPath(); c.moveTo(234, 176); c.lineTo(246, 198); c.lineTo(262, 198); c.lineTo(274, 176); c.stroke();
      for (i = 0; i < 3; i++) { var yy = 150 + ((t * 30 + i * 14) % 44); drop(c, 248 + i * 6, yy, 1, '#6ab0f0'); }
    } else if (k === 'cave') {
      c.fillStyle = 'rgba(255,216,74,0.35)'; ell(c, 300, 228, 38, 15);
      nib(c, GOLD, 3); c.beginPath(); c.ellipse(300, 228, 32, 10, 0, 0, TAU); c.stroke();
    } else if (k === 'spring') {
      nib(c, GOLD, 4); c.beginPath(); c.moveTo(386, 214); c.quadraticCurveTo(392, 220, 397, 236); c.stroke();
      c.fillStyle = GOLD; for (i = 0; i < 3; i++) { var f = (t * 0.8 + i / 3) % 1; circ(c, 386 + f * 11, 214 + f * 22, 2.4); }
      nib(c, GOLD, 2); c.beginPath(); c.arc(386, 214, 9, 0, TAU); c.stroke();
    } else {
      c.fillStyle = GOLD; for (var x = 302; x < 356; x += 10) c.fillRect(x, 168, 8, 5);
      nib(c, GOLD, 2); c.strokeRect(300, 164, 58, 14);
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f2f2ee'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { sink: 'the ground sinks', cave: 'a hollow below', spring: 'water comes out', pave: 'blocks and cracks' };

  /* the key at the side: the four signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Karst = GG.dr.kit('karst', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'karst', pre: 'ks', per: PER_DAY, order: order, qs: QS, facts: GG.KARST_FACTS, next: 'nextCard',
    intro: 'In limestone country, water slowly dissolves the rock. It makes sinkholes where the ground sinks in, caves hollowed out below, springs where the water comes back out, and flat limestone pavements with deep cracks.',
    q: 'Which part of the landscape is it?',
    run: 'Watch the hill\u2026', more: 'And a question about limestone country:',
    at: 'the karst model'
  });
  GG.tableBase(SET, { label: ['KARST', 'karst model'], prompt: ['Tap to look inside a limestone hill', 'Tap to look at today\u2019s karst cards'], spot: [230, -1180, -300, 13, true, 2], key: 'karst', pre: 'ks', hint: 'Near here there is a karst model. Is each card about a sinkhole, a cave, a spring or a limestone pavement?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little slice of grey rock on a stand, with a cave in it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#b8b4a8'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#6a8a48'; c.fillRect(-18, -46, 36, 5);
      c.fillStyle = '#2a2826'; ell(c, -2, -26, 9, 4);
      nib(c, '#6ab0f0', 2); sline(c, 12, -30, 16, -20);
    }], draw: ['ks-stage', GG.dr.scene(SET, 'screen-karst', BG, '#f2f2ee', '#f8f8f4', '#f2f2ee', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
