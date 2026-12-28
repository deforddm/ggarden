/* Guin's Garden - v1.366: Mistral, sirocco, harmattan or monsoon?

   A named winds board: on the left of the card, a picture about one of
   four winds famous enough to have names of their own: the mistral, cold
   and dry from the north (rushing down a valley in southern France to the
   sea, the trees of Provence leaning, a name meaning masterly), the
   sirocco, hot from the Sahara to southern Europe (red sand in its rain,
   damp after crossing the sea, its many names), the harmattan, dry over
   West Africa (its dust far out over the Atlantic, the dry season, a haze
   like fog) or the monsoon, which turns with the seasons (a name meaning
   season, arriving in India, land warming first); on the right, four
   little windows, where the card's one lights up in gold and comes to
   life. Each day three cards come up, one at a time, out of twelve, and
   she says which it is. The weather boards have breezes and the winds
   that blow round the whole Earth, but none on the famous local winds.
   Checked (December 2026):
   - Infoplaza, "Local weather phenomena: the Mistral": a north to
     north-westerly wind, generally cold and dry, from the Rhone valley to
     the Mediterranean, felt most in the Gulf of Lion and Provence;
     episodes often last for days; fairly sunny and dry weather; trees
     there face southward, and church bell towers have open frameworks;
     the name comes from the Latin magistralis, masterly.
   - SKYbrary, "Sirocco": hot, dry desert air from northern Africa, drawn
     from the Sahara and flowing north into the southern Mediterranean;
     hot and dry after a short sea crossing, humid after a longer one; fine
     dust; called the marin in France, the scirocco in Sicily and southern
     Italy, and the jugo in Croatia. Wikipedia, "Sirocco": in southern
     Italy, rain mixed with red sand; it lasts from half a day to several
     days.
   - SKYbrary, "Harmattan": a cool, dry wind from the north-east or east in
     the western Sahara, strongest from late November to mid-March, in the
     dry season, reaching the West African countries on the Gulf of
     Guinea; it carries fine dust hundreds of miles out over the Atlantic;
     the dust can hide the Sun for several days, like heavy fog; nights and
     mornings about 9 C and afternoons about 30 C.
   - Met Office, "What are monsoons?" (2025): a seasonal shift in the
     winds, which reverse direction and make wet and dry seasons; from the
     Arabic mausim, season; the south-west monsoon begins in south-western
     India in late May or early June and reaches the far north by
     mid-July; land heats up faster than the sea, so warm air rises over
     the land and draws in moist air from the ocean; monsoons also in
     northern Australia, parts of Africa and the Americas.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.namedwinds = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,44,58,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8835;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'mis', name: 'Mistral', short: 'Mistral', secret: 'Cold, from the north' },
    { id: 'sir', name: 'Sirocco', short: 'Sirocco', secret: 'Hot, north to Europe' },
    { id: 'har', name: 'Harmattan', short: 'Harmattan', secret: 'Dry, over West Africa' },
    { id: 'mon', name: 'Monsoon', short: 'Monsoon', secret: 'Wet and dry seasons' }
  ];
  var CARDS = [
    { id: 'valley', k: 'mis', name: 'A French valley', ask: 'A cold, dry wind that rushes down a river valley in southern France to the Mediterranean Sea.',
      says: 'Mistral! It often brings sunny weather, and it can blow for days.' },
    { id: 'lean', k: 'mis', name: 'Leaning trees', ask: 'In Provence, many trees lean towards the south because of this wind, and some church bell towers are open frames.',
      says: 'Mistral! It blows from the north or north-west.' },
    { id: 'masterly', k: 'mis', name: 'A masterly name', ask: 'Its name comes from a Latin word meaning masterly.',
      says: 'Mistral! Its gusts can be very strong.' },
    { id: 'redrain', k: 'sir', name: 'Sand in the rain', ask: 'In southern Italy, the rain it brings sometimes comes mixed with red sand.',
      says: 'Sirocco! The sand comes all the way from the Sahara.' },
    { id: 'crossing', k: 'sir', name: 'Across the sea', ask: 'It starts hot and dry over North Africa, then picks up water crossing the Mediterranean, so it can arrive humid.',
      says: 'Sirocco! It can blow for half a day or for several days.' },
    { id: 'names', k: 'sir', name: 'Many names', ask: 'It has many names: in Croatia it is the jugo, and in France it is the marin.',
      says: 'Sirocco! In Sicily it is the scirocco.' },
    { id: 'outtosea', k: 'har', name: 'Dust out to sea', ask: 'It carries fine dust from the Sahara hundreds of miles out over the Atlantic Ocean.',
      says: 'Harmattan! It blows from the north-east, across West Africa.' },
    { id: 'dryseason', k: 'har', name: 'The dry season', ask: 'It blows over West Africa from late November to mid-March, in the dry season.',
      says: 'Harmattan! The air can get very dry, with no rain at all.' },
    { id: 'haze', k: 'har', name: 'A haze like fog', ask: 'Its dust can make a haze like thick fog that hides the Sun for days.',
      says: 'Harmattan! Mornings can be cool, about 9 \u00b0C, and afternoons hot, about 30 \u00b0C.' },
    { id: 'word', k: 'mon', name: 'Arabic for season', ask: 'Its name comes from the Arabic word mausim, which means season.',
      says: 'Monsoon! The winds change direction with the seasons.' },
    { id: 'india', k: 'mon', name: 'Arriving in India', ask: 'In India it arrives in the south-west in late May or early June, and reaches the far north by mid-July.',
      says: 'Monsoon! It brings India its wet season.' },
    { id: 'warms', k: 'mon', name: 'Land warms first', ask: 'It happens because land warms up faster than the sea, so warm air rises over the land and pulls in damp air from the ocean.',
      says: 'Monsoon! There are monsoons in northern Australia, Africa and the Americas too.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'from', q: 'From which direction does the mistral blow?',
      opts: ['From the north', 'From the south', 'From the east'], right: 0,
      why: 'The mistral blows from the north or north-west, cold and dry.' },
    { id: 'latin', q: 'What does the name mistral come from?',
      opts: ['A Latin word for masterly', 'The name of a famous ship', 'A kind of bird'], right: 0,
      why: 'Mistral comes from a Latin word meaning masterly.' },
    { id: 'redsand', q: 'What can the sirocco\u2019s rain bring to southern Italy?',
      opts: ['Red sand', 'Hailstones', 'Glitter'], right: 0,
      why: 'The sirocco can bring rain mixed with red sand from the Sahara.' },
    { id: 'damp', q: 'Why can the sirocco be humid when it reaches Europe?',
      opts: ['It picks up water crossing the sea', 'It passes over snow', 'It blows over forests'], right: 0,
      why: 'It starts dry over North Africa and picks up water crossing the Mediterranean.' },
    { id: 'when', q: 'When does the harmattan blow?',
      opts: ['Late November to mid-March', 'From July to the end of October', 'Only on Sundays'], right: 0,
      why: 'The harmattan blows from late November to mid-March, in West Africa\u2019s dry season.' },
    { id: 'looks', q: 'What can the harmattan\u2019s dust look like?',
      opts: ['A haze like thick fog', 'Bright green snowflakes in the air', 'A rainbow'], right: 0,
      why: 'Its dust can make a haze like thick fog that hides the Sun for days.' },
    { id: 'mausim', q: 'What does the word monsoon come from?',
      opts: ['An Arabic word for season', 'A Latin word meaning heavy rainfall', 'A Greek word for cloud'], right: 0,
      why: 'Monsoon comes from the Arabic word mausim, meaning season.' },
    { id: 'begins', q: 'When does the monsoon usually begin in south-western India?',
      opts: ['Late May or early June', 'At the very end of December', 'In January'], right: 0,
      why: 'It usually begins in late May or early June, and reaches the far north by mid-July.' }
  ];
  GG.NAMEDWINDS_FACTS = [
    'The mistral is a cold, dry wind from the north that rushes down a river valley in southern France to the Mediterranean Sea.',
    'The mistral often brings sunny weather, and it can blow for days on end.',
    'In Provence, many trees lean towards the south because of the mistral, and some church bell towers are open frames.',
    'The name mistral comes from a Latin word meaning masterly.',
    'The sirocco starts as hot, dry air over the Sahara and blows north across the Mediterranean.',
    'Crossing the sea, the sirocco picks up water, so it can reach southern Europe humid, sometimes with red sand in its rain.',
    'The sirocco has many names: the jugo in Croatia, the marin in France and the scirocco in Sicily.',
    'The harmattan is a dry wind from the Sahara that blows over West Africa from late November to mid-March.',
    'The harmattan carries fine dust hundreds of miles out over the Atlantic Ocean, and its haze can hide the Sun for days.',
    'When the harmattan blows, mornings can be about 9 \u00b0C and afternoons about 30 \u00b0C.',
    'A monsoon is a change in the wind\u2019s direction with the seasons, which brings a wet season and a dry season.',
    'The word monsoon comes from the Arabic word mausim, meaning season.',
    'In India, the monsoon usually arrives in the south-west in late May or early June and reaches the far north by mid-July.',
    'Monsoons happen because land warms up faster than the sea. There are monsoons in northern Australia, parts of Africa and the Americas too.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1e2c3a';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function word(c, txt, x, y, col) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || '#5a4206'; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  /* a streak of wind: a wavy line with a curl at its end, from x0,y0 the
     way dx,dy points */
  function gust(c, x0, y0, dx, dy, col, lw) {
    nib(c, col || 'rgba(255,255,255,0.85)', lw || 2.4); c.beginPath();
    var n = 12, L = Math.sqrt(dx * dx + dy * dy) || 1, px = -dy / L, py = dx / L;
    for (var i = 0; i <= n; i++) { var f = i / n, wv = Math.sin(f * Math.PI * 2) * 3; c.lineTo(x0 + dx * f + px * wv, y0 + dy * f + py * wv); }
    c.stroke();
    c.beginPath(); c.arc(x0 + dx + px * 4, y0 + dy + py * 4, 4, 0, Math.PI * 1.5); c.stroke();
  }
  function arrow(c, x0, y0, x1, y1, col, lw) {
    nib(c, col, lw || 3); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), h = 8;
    c.fillStyle = col; c.beginPath(); c.moveTo(x1 + Math.cos(a) * 4, y1 + Math.sin(a) * 4); c.lineTo(x1 - Math.cos(a - 0.5) * h, y1 - Math.sin(a - 0.5) * h); c.lineTo(x1 - Math.cos(a + 0.5) * h, y1 - Math.sin(a + 0.5) * h); c.closePath(); c.fill();
  }
  function tree(c, x, y, s, lean) {
    c.save(); c.translate(x, y); c.transform(1, 0, lean || 0, 1, 0, 0);
    nib(c, '#6a4a2a', 3 * s); sline(c, 0, 0, 0, -22 * s);
    c.fillStyle = '#3a7a4a'; ell(c, 0, -30 * s, 6 * s, 14 * s);
    c.restore();
  }
  function cloud(c, x, y, s, col) { c.fillStyle = col || 'rgba(255,255,255,0.92)'; ell(c, x, y, 18 * s, 7 * s); ell(c, x - 10 * s, y + 2 * s, 10 * s, 6 * s); ell(c, x + 11 * s, y + 2 * s, 11 * s, 6 * s); ell(c, x + 2 * s, y - 5 * s, 10 * s, 7 * s); }
  function rain(c, x0, y0, w, h, n, col, t) {
    nib(c, col, 1.6);
    for (var i = 0; i < n; i++) { var rx = x0 + rnd(i, 1) * w, ry = y0 + ((rnd(i, 2) * h + (t || 0) * 60) % h); sline(c, rx, ry, rx - 2, ry + 6); }
  }
  function dust(c, x0, y0, w, h, n, col, t, vx, vy) {
    c.fillStyle = col;
    for (var i = 0; i < n; i++) { var px = x0 + ((rnd(i, 3) * w + (t || 0) * (vx || 0)) % w + w) % w, py = y0 + ((rnd(i, 4) * h + (t || 0) * (vy || 0)) % h + h) % h; circ(c, px, py, 1.3); }
  }
  /* a steady scatter for rain and dust: the same every frame, with no lines in it */
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
  function sun(c, x, y, r, col) { c.fillStyle = col || '#ffe07a'; circ(c, x, y, r); }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'valley') {
      backdrop(c, 18, 54, 184, 248, '#7ab8e8', '#d8ecf4');
      c.fillStyle = '#8aa86a'; c.beginPath(); c.moveTo(18, 302); c.lineTo(18, 130); c.lineTo(100, 250); c.lineTo(18, 302); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(202, 302); c.lineTo(202, 120); c.lineTo(122, 250); c.lineTo(202, 302); c.closePath(); c.fill();
      c.fillStyle = '#6a8a5a'; c.beginPath(); c.moveTo(18, 302); c.lineTo(100, 250); c.lineTo(122, 250); c.lineTo(202, 302); c.closePath(); c.fill();
      c.fillStyle = '#4a8ac8'; c.beginPath(); c.moveTo(104, 250); c.lineTo(118, 250); c.lineTo(150, 302); c.lineTo(72, 302); c.closePath(); c.fill();
      for (i = 0; i < 4; i++) gust(c, 70 + i * 12, 96 + i * 30, 34, 26);
      tag(c, 'down to the sea', 110, 80);
    } else if (id === 'lean') {
      backdrop(c, 18, 54, 184, 248, '#7ab8e8', '#e8f2f4');
      rect(c, '#c8b87a', 18, 252, 184, 50);
      for (i = 0; i < 4; i++) tree(c, 34 + i * 26, 256, 1.4, 0.45);
      /* a bell tower with an open iron frame on top */
      rect(c, '#d8c8a8', 146, 140, 32, 116);
      nib(c, '#3a3a40', 2); c.beginPath(); c.moveTo(146, 140); c.quadraticCurveTo(162, 100, 178, 140); c.moveTo(162, 104); c.lineTo(162, 140); c.moveTo(150, 128); c.lineTo(174, 128); c.stroke();
      c.fillStyle = '#c8a040'; ell(c, 162, 132, 5, 6);
      for (i = 0; i < 3; i++) gust(c, 30, 100 + i * 34, 90, 10);
      tag(c, 'trees that lean', 110, 282);
    } else if (id === 'masterly') {
      backdrop(c, 18, 54, 184, 248, '#e8dcc4', '#d4c4a0');
      c.fillStyle = '#f4ead0'; rr(c, 34, 116, 152, 92, 6);
      c.fillStyle = '#d8c48e'; ell(c, 34, 162, 9, 46); ell(c, 186, 162, 9, 46);
      word(c, 'magistralis', 110, 150); word(c, 'masterly', 110, 180, '#8a5a20');
      tag(c, 'from Latin', 110, 282);
    } else if (id === 'redrain') {
      backdrop(c, 18, 54, 184, 248, '#c8a888', '#e8d4c0');
      cloud(c, 80, 100, 2, '#b89a8a'); cloud(c, 150, 92, 1.6, '#c0a494');
      rain(c, 30, 120, 170, 110, 40, '#b86a4a', 0);
      /* roofs of a little town */
      for (i = 0; i < 5; i++) { var hx = 24 + i * 36; rect(c, '#f0e4cc', hx, 240, 30, 62); c.fillStyle = '#c8603a'; c.beginPath(); c.moveTo(hx - 3, 242); c.lineTo(hx + 15, 226); c.lineTo(hx + 33, 242); c.closePath(); c.fill(); }
      tag(c, 'red sand in the rain', 110, 282);
    } else if (id === 'crossing') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e4f0f4');
      rect(c, '#e8c47a', 18, 240, 184, 62);
      rect(c, '#4a8ac8', 18, 140, 184, 100);
      rect(c, '#8ab86a', 18, 54, 184, 60);
      for (i = 0; i < 3; i++) gust(c, 50 + i * 50, 262, 0, -150, 'rgba(255,255,255,0.9)');
      c.fillStyle = 'rgba(180,220,255,0.9)'; for (i = 0; i < 9; i++) circ(c, 46 + (i % 3) * 50 + (i * 7) % 12, 214 - Math.floor(i / 3) * 26, 3);
      tag(c, 'over the sea', 110, 282);
    } else if (id === 'names') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e4f0f4');
      rect(c, '#4a8ac8', 18, 230, 184, 72);
      c.fillStyle = '#ffffff'; rr(c, 30, 110, 76, 40, 10); rr(c, 116, 160, 76, 40, 10);
      c.beginPath(); c.moveTo(56, 148); c.lineTo(50, 166); c.lineTo(70, 148); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(150, 198); c.lineTo(146, 216); c.lineTo(166, 198); c.closePath(); c.fill();
      word(c, 'jugo', 68, 130); word(c, 'marin', 154, 180);
      gust(c, 40, 250, 120, -6);
      tag(c, 'many names', 110, 80);
    } else if (id === 'outtosea') {
      backdrop(c, 18, 54, 184, 248, '#a8c8e0', '#e4ecf0');
      rect(c, '#4a8ac8', 18, 54, 184, 248);
      c.fillStyle = '#d8b878'; c.beginPath(); c.moveTo(202, 54); c.lineTo(202, 302); c.lineTo(160, 302); c.quadraticCurveTo(150, 240, 170, 200); c.quadraticCurveTo(140, 150, 150, 110); c.lineTo(130, 54); c.closePath(); c.fill();
      c.fillStyle = 'rgba(200,160,110,0.55)'; ell(c, 100, 150, 70, 30, -0.2); ell(c, 70, 170, 50, 20, -0.3);
      dust(c, 30, 120, 150, 70, 30, 'rgba(160,120,70,0.7)', 0);
      tag(c, 'dust out to sea', 110, 282);
    } else if (id === 'dryseason') {
      backdrop(c, 18, 54, 184, 248, '#d8c8a8', '#ece0c8');
      sun(c, 150, 100, 18, '#f0d888');
      rect(c, '#c8a878', 18, 230, 184, 72);
      nib(c, '#9a7a4a', 1.6); c.beginPath(); for (i = 0; i < 6; i++) { c.moveTo(30 + i * 30, 240); c.lineTo(40 + i * 30, 262); c.lineTo(34 + i * 30, 290); } c.stroke();
      c.fillStyle = '#6a5a3a'; c.fillRect(56, 186, 5, 46); c.fillStyle = '#8a9a5a'; ell(c, 58, 182, 22, 10);
      tag(c, 'November to March', 110, 282);
    } else if (id === 'haze') {
      backdrop(c, 18, 54, 184, 248, '#d8c0a0', '#e8d8c0');
      sun(c, 110, 120, 20, 'rgba(255,240,210,0.7)');
      rect(c, '#b8a080', 18, 240, 184, 62);
      for (i = 0; i < 5; i++) { c.fillStyle = 'rgba(110,90,60,' + (0.25 + i * 0.06) + ')'; c.fillRect(28 + i * 36, 200 - (i % 2) * 10, 6, 44); ell(c, 31 + i * 36, 196 - (i % 2) * 10, 16, 10); }
      c.fillStyle = 'rgba(216,192,160,0.45)'; c.fillRect(18, 54, 184, 248);
      tag(c, 'a thick haze', 110, 282);
    } else if (id === 'word') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e4f0f4');
      /* a year split into its wet and its dry seasons */
      c.fillStyle = '#7aa8d8'; c.beginPath(); c.moveTo(110, 168); c.arc(110, 168, 64, -Math.PI / 2, Math.PI / 2); c.closePath(); c.fill();
      c.fillStyle = '#e8c87a'; c.beginPath(); c.moveTo(110, 168); c.arc(110, 168, 64, Math.PI / 2, Math.PI * 1.5); c.closePath(); c.fill();
      cloud(c, 138, 150, 0.9); rain(c, 124, 162, 34, 24, 8, '#3a6aa8', 0);
      sun(c, 82, 160, 14, '#ffd84a');
      word(c, 'mausim', 110, 260);
      tag(c, 'a word for season', 110, 80);
    } else if (id === 'india') {
      backdrop(c, 18, 54, 184, 248, '#6a7a8a', '#a8b8c0');
      cloud(c, 70, 104, 2.2, '#5a6a7a'); cloud(c, 160, 96, 1.8, '#6a7a8a');
      rain(c, 24, 124, 176, 120, 50, 'rgba(220,235,255,0.8)', 0);
      rect(c, '#6aa85a', 18, 244, 184, 58);
      for (i = 0; i < 9; i++) { c.fillStyle = '#4a8a4a'; ell(c, 26 + i * 22, 250, 8, 5); }
      tag(c, 'late May or June', 110, 282);
    } else if (id === 'warms') {
      backdrop(c, 18, 54, 184, 248, '#a8d0ec', '#e4f0f4');
      sun(c, 42, 80, 14);
      rect(c, '#c8a868', 18, 220, 92, 82); rect(c, '#4a8ac8', 110, 226, 92, 76);
      arrow(c, 64, 214, 64, 130, '#e8784a', 4);
      arrow(c, 190, 190, 120, 190, '#3a6aa8', 4);
      word(c, 'warm', 64, 112, '#a84a2a'); word(c, 'cool', 160, 172, '#2a4a7a');
      tag(c, 'land warms first', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1e2c3a';
  var IX = { mis: 238, sir: 284, har: 330, mon: 376 }, IY = 86;
  var WX = { mis: 222, sir: 310, har: 222, mon: 310 }, WY = { mis: 140, sir: 140, har: 206, mon: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? t : 0, i;
    if (k === 'mis') {
      /* the cold wind bends the trees and streams past */
      backdrop(c, x, y, WW, WH, '#7ab8e8', '#e8f2f4');
      rect(c, '#c8b87a', x, y + 50, WW, 12);
      var bend = lit ? 0.25 + 0.2 * Math.sin(tt * 3) : 0.35;
      for (i = 0; i < 3; i++) tree(c, x + 18 + i * 24, y + 52, 0.8, bend);
      for (i = 0; i < 2; i++) { var gx = x + ((tt * 40 + i * 50) % (WW + 40)) - 30; gust(c, gx, y + 12 + i * 16, 26, 4); }
    } else if (k === 'sir') {
      /* warm dust drifts north over the sea */
      backdrop(c, x, y, WW, WH, '#c8a888', '#e8d4c0');
      rect(c, '#4a8ac8', x, y + 20, WW, 30);
      rect(c, '#e8c47a', x, y + 50, WW, 12);
      dust(c, x, y, WW, WH - 6, 22, 'rgba(160,100,60,0.85)', tt, 3, -16);
    } else if (k === 'har') {
      /* a dusty haze comes and goes over the Sun */
      backdrop(c, x, y, WW, WH, '#d8c0a0', '#e8d8c0');
      sun(c, x + 42, y + 24, 10, 'rgba(255,240,210,0.9)');
      rect(c, '#b8a080', x, y + 48, WW, 14);
      var hz = lit ? 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(tt * 1.2)) : 0.5;
      c.fillStyle = 'rgba(200,170,130,' + hz.toFixed(3) + ')'; c.fillRect(x, y, WW, WH);
      dust(c, x, y, WW, WH, 18, 'rgba(140,110,70,0.7)', tt, -14, 2);
    } else {
      /* the wind turns round: towards the land with rain for half the
         time, then back out to sea */
      var wet = lit ? (tt % 8) < 4 : true;
      backdrop(c, x, y, WW, WH, wet ? '#7a8a9a' : '#a8d0ec', wet ? '#b8c4cc' : '#e4f0f4');
      rect(c, '#6aa85a', x, y + 46, 40, 16); rect(c, '#4a8ac8', x + 40, y + 46, WW - 40, 16);
      if (wet) { cloud(c, x + 24, y + 16, 0.8, '#6a7a8a'); rain(c, x + 8, y + 22, 34, 22, 8, 'rgba(230,240,255,0.9)', tt); }
      else sun(c, x + 22, y + 16, 8);
      var off = lit ? (tt * 18) % 30 : 10;
      if (wet) arrow(c, x + 78 - off, y + 40, x + 54 - off, y + 40, '#ffffff', 2.4);
      else arrow(c, x + 30 + off, y + 40, x + 54 + off, y + 40, '#ffffff', 2.4);
    }
    c.restore();
  }
  var SAY = { mis: 'cold and dry', sir: 'hot and dusty', har: 'a dusty haze', mon: 'a seasonal wind' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-namedwinds', BG, 0.6, function (e2) {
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
    c.fillStyle = INK; nib(c, INK, 2.6); c.lineCap = 'round';
    if (k === 'mis') { sline(c, x - 8, y - 9, x - 8, y + 6); sline(c, x, y - 9, x, y + 6); sline(c, x + 8, y - 9, x + 8, y + 6); c.beginPath(); c.moveTo(x - 11, y + 4); c.lineTo(x - 8, y + 9); c.lineTo(x - 5, y + 4); c.moveTo(x - 3, y + 4); c.lineTo(x, y + 9); c.lineTo(x + 3, y + 4); c.moveTo(x + 5, y + 4); c.lineTo(x + 8, y + 9); c.lineTo(x + 11, y + 4); c.stroke(); }
    else if (k === 'sir') { circ(c, x, y, 6); for (var i = 0; i < 8; i++) { var a = i * TAU / 8; sline(c, x + Math.cos(a) * 8, y + Math.sin(a) * 8, x + Math.cos(a) * 11, y + Math.sin(a) * 11); } }
    else if (k === 'har') { for (var j = 0; j < 9; j++) circ(c, x - 8 + (j % 3) * 8, y - 8 + Math.floor(j / 3) * 8, 2); }
    else { c.beginPath(); c.arc(x, y, 9, -2.6, 1.2); c.stroke(); c.beginPath(); c.moveTo(x + 7, y + 10); c.lineTo(x + 3, y + 4); c.lineTo(x + 10, y + 3); c.closePath(); c.fill(); }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which wind is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.NamedWinds = GG.dr.kit('namedwinds', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'namedwinds', pre: 'qo', per: PER_DAY, order: order, qs: QS, facts: GG.NAMEDWINDS_FACTS, next: 'nextCard',
    intro: 'Here are four winds famous enough to have names of their own.',
    q: 'Which wind is it?',
    run: 'Off to find out\u2026', more: 'And a question about the named winds:',
    at: 'the named winds board'
  });
  GG.tableBase(SET, { label: ['NAMED WINDS', 'named winds board'], prompt: ['Tap to look at four winds with names of their own', 'Tap to look at today\u2019s named winds cards'], spot: [293, 300, -1180, 14, true, 2], key: 'namedwinds', pre: 'qo', hint: 'Near here there is a named winds board. Is each card about the mistral, the sirocco, the harmattan or the monsoon?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gust of wind on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1e2c3a'; c.fillRect(-18, -50, 36, 34);
      c.strokeStyle = '#ffd84a'; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-13, -40); c.lineTo(6, -40); c.arc(6, -44, 4, Math.PI / 2, -Math.PI, true); c.stroke();
      c.beginPath(); c.moveTo(-13, -31); c.lineTo(10, -31); c.stroke();
      c.beginPath(); c.moveTo(-13, -22); c.lineTo(2, -22); c.arc(2, -26, 4, Math.PI / 2, -Math.PI, true); c.stroke();
    }], draw: ['qo-stage', GG.dr.scene(SET, 'screen-namedwinds', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
