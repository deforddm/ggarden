/* Guin's Garden - v1.194: Physical, chemical or biological weathering?

   A weathering rock on a stand: a grey boulder with a crack in it, a
   patch of moss and a rusty stain. Each day three cards come up, one at a
   time, out of twelve: frost in a crack, salt crystals, Half Dome, hot
   days and cold nights, limestone caves, rocks that rust, a giant stone
   statue, worn carved letters, tree roots, mosses, a mole's tunnels and
   prairie dog burrows. She says whether it is physical, chemical or
   biological weathering. Then the picture shows it happening: the rock
   cracking apart, changing colour or wearing away, or living things
   pushing into it.
   Every fact was checked (December 2026):
   - National Geographic Education, "Weathering": mechanical weathering,
     also called physical weathering, makes rocks crumble; as water freezes
     in a crack it expands and the ice works as a wedge (frost wedging);
     growing salt crystals put pressure on rock and slowly break it apart;
     whole outer layers of rock can flake off in sheets (exfoliation), and
     Half Dome in Yosemite National Park was made this way; changes in
     temperature make rock expand with heat and contract with cold.
     Chemical weathering changes what rock is made of; carbon dioxide and
     water make carbonic acid, which seeping through limestone can hollow
     out vast networks of caves; some rocks rust, in a process called
     oxidation; acid rain quickly weathers limestone, marble and other
     stone, has turned the nose of the Leshan Giant Buddha in China black
     and made some of its hair crumble, and can make the words on old
     carved stones impossible to read. In biological weathering living or
     once-living things help: growing roots widen cracks until the rock
     breaks into pieces, mosses enlarge tiny cracks as they grow, and
     animals that tunnel underground, such as moles and prairie dogs, break
     apart rock and soil.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.weathering = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3675;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'physical', name: 'Physical weathering', short: 'Physical', secret: 'Rock breaks apart' },
    { id: 'chemical', name: 'Chemical weathering', short: 'Chemical', secret: 'Rock is changed' },
    { id: 'biological', name: 'Biological weathering', short: 'Biological', secret: 'Living things' }
  ];
  var CARDS = [
    { id: 'frost', k: 'physical', name: 'Ice in a crack', look: 'frost', ask: 'Water seeps into a crack, freezes and expands, pushing the crack wider like a wedge.',
      says: 'Physical weathering! Ice working like a wedge is called frost wedging.' },
    { id: 'salt', k: 'physical', name: 'Salt crystals', look: 'salt', ask: 'Salt crystals grow inside the cracks of a rock and slowly push it apart.',
      says: 'Physical weathering! Growing salt crystals press on the rock and slowly break it apart.' },
    { id: 'dome', k: 'physical', name: 'Half Dome', look: 'dome', ask: 'Whole outer layers of a huge rock dome in Yosemite flaking off in sheets.',
      says: 'Physical weathering! Half Dome was shaped by exfoliation: outer layers of rock flaking off in sheets.' },
    { id: 'heat', k: 'physical', name: 'Hot day, cold night', look: 'heat', ask: 'Rock that swells a little in the heat of the day and shrinks in the cold of the night, over and over.',
      says: 'Physical weathering! Heat makes rock expand and cold makes it contract, and that helps break it up.' },
    { id: 'cave', k: 'chemical', name: 'Limestone caves', look: 'cave', ask: 'Water with carbon dioxide in it seeps through limestone underground and hollows out caves.',
      says: 'Chemical weathering! The water makes an acid that changes the limestone and carves out caves.' },
    { id: 'rust', k: 'chemical', name: 'Rocks that rust', look: 'rust', ask: 'Some rocks rust, just like an old tool left out in the rain.',
      says: 'Chemical weathering! Rusting, called oxidation, changes what the rock is made of.' },
    { id: 'statue', k: 'chemical', name: 'A giant statue', look: 'statue', ask: 'A giant stone statue in China whose nose has turned black and whose hair is crumbling in acid rain.',
      says: 'Chemical weathering! Acid rain changes stone. It has blackened the Leshan Giant Buddha\u2019s nose.' },
    { id: 'letters', k: 'chemical', name: 'Worn letters', look: 'letters', ask: 'Old carved stones whose words acid rain has worn away until nobody can read them.',
      says: 'Chemical weathering! Acid rain quickly weathers limestone, marble and other stone.' },
    { id: 'roots', k: 'biological', name: 'Tree roots', look: 'roots', ask: 'A tree growing on a rock, its roots pushing into the cracks as they grow.',
      says: 'Biological weathering! Growing roots widen the cracks until the rock breaks into pieces.' },
    { id: 'moss', k: 'biological', name: 'Mosses', look: 'moss', ask: 'Tiny plants growing in the smallest cracks of a rock, making them bigger.',
      says: 'Biological weathering! Even mosses enlarge tiny cracks in rock as they grow.' },
    { id: 'mole', k: 'biological', name: 'A mole\u2019s tunnels', look: 'mole', ask: 'An animal digging tunnels underground, breaking up the soil and rock as it goes.',
      says: 'Biological weathering! Moles tunnelling underground help break apart rock and soil.' },
    { id: 'prairie', k: 'biological', name: 'Prairie dog burrows', look: 'prairie', ask: 'Small grassland animals digging their burrows under the ground.',
      says: 'Biological weathering! Prairie dogs digging their burrows help break apart rock and soil.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'physical', q: 'What does physical weathering do to rock?',
      opts: ['Breaks it into pieces', 'Changes what it is made of', 'Paints it red'], right: 0,
      why: 'Physical weathering makes rock crumble and break apart.' },
    { id: 'chemical', q: 'What does chemical weathering change?',
      opts: ['What the rock is made of', 'Only its size', 'Nothing at all'], right: 0,
      why: 'Chemical weathering changes what rock is made of, as when it rusts or acid rain wears it away.' },
    { id: 'ice', q: 'How does ice break rock?',
      opts: ['Water freezes and expands in cracks', 'Ice is very heavy', 'Ice melts the rock'], right: 0,
      why: 'Water in a crack expands as it freezes, and the ice works like a wedge.' },
    { id: 'acid', q: 'Which stones does acid rain weather quickly?',
      opts: ['Limestone and marble', 'Only the hardest diamonds', 'None at all'], right: 0,
      why: 'Acid rain quickly weathers limestone, marble and other kinds of stone.' },
    { id: 'dome', q: 'How did Half Dome in Yosemite get its shape?',
      opts: ['Layers flaked off in sheets', 'A river carved it', 'It was built by people'], right: 0,
      why: 'Half Dome was made by exfoliation: whole outer layers of rock flaking off in sheets.' },
    { id: 'roots', q: 'How do tree roots weather rock?',
      opts: ['They widen cracks as they grow', 'They melt it', 'They paint it'], right: 0,
      why: 'As roots grow they widen the cracks, until the rock breaks into pieces.' },
    { id: 'dig', q: 'Which animals help break apart rock and soil by tunnelling?',
      opts: ['Moles', 'Eagles soaring high', 'Goldfish in a bowl'], right: 0,
      why: 'Animals that tunnel underground, like moles and prairie dogs, help break apart rock and soil.' },
    { id: 'cave', q: 'What can water with carbon dioxide in it hollow out of limestone?',
      opts: ['Caves', 'Volcanoes', 'Rainbows'], right: 0,
      why: 'Seeping through limestone, it can open up huge cracks and hollow out networks of caves.' }
  ];
  GG.WEATHERING_FACTS = [
    'Weathering breaks down rock. Physical weathering, also called mechanical weathering, makes rock crumble and break apart.',
    'When water freezes in a crack it expands, and the ice works like a wedge. This is called frost wedging.',
    'Salt crystals growing in the cracks of a rock push on it and slowly break it apart.',
    'Half Dome in Yosemite National Park was shaped by exfoliation: whole outer layers of rock flaking off in sheets.',
    'Chemical weathering changes what rock is made of. Water with carbon dioxide in it can hollow out huge networks of caves in limestone.',
    'Some rocks rust. Rusting is a kind of chemical weathering called oxidation.',
    'Acid rain quickly weathers limestone, marble and other stone. It has turned the nose of the Leshan Giant Buddha in China black.',
    'Living things weather rock too. Tree roots, and even mosses, widen cracks as they grow.',
    'Animals that tunnel underground, like moles and prairie dogs, help break apart rock and soil.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('weathering', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336, GY = 268;
  function rng(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function sky(c, a, b) {
    var g = c.createLinearGradient(0, TOP, 0, GY);
    g.addColorStop(0, a || '#8ec8ee'); g.addColorStop(1, b || '#e0f0fa');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
  }
  function ground(c, col) { rect(c, col || '#7aa856', L, GY, R - L, BOT - GY); }
  /* a boulder split by a crack at x = cx; the right half moves by gap */
  var ROCK = [[110, 268], [96, 220], [118, 168], [168, 132], [230, 126], [282, 150], [312, 200], [304, 268]];
  function boulder(c, col, gap, cx) {
    cx = cx || 210;
    var left = [], right = [];
    for (var i = 0; i < ROCK.length; i++) (ROCK[i][0] <= cx ? left : right).push(ROCK[i]);
    var CR = [[cx + 6, 128], [cx - 4, 170], [cx + 8, 210], [cx - 2, 268]];
    c.fillStyle = col || '#9a9a96';
    c.beginPath(); c.moveTo(left[0][0], left[0][1]);
    for (i = 1; i < left.length; i++) c.lineTo(left[i][0], left[i][1]);
    for (i = 0; i < CR.length; i++) c.lineTo(CR[i][0], CR[i][1]);
    c.closePath(); c.fill();
    c.save(); c.translate(gap || 0, 0);
    c.beginPath(); c.moveTo(CR[CR.length - 1][0], CR[CR.length - 1][1]);
    for (i = CR.length - 2; i >= 0; i--) c.lineTo(CR[i][0], CR[i][1]);
    for (i = 0; i < right.length; i++) c.lineTo(right[i][0], right[i][1]);
    c.closePath(); c.fill();
    c.restore();
    nib(c, 'rgba(40,40,40,0.75)', 2.5); c.lineJoin = 'round';
    c.beginPath(); c.moveTo(CR[0][0], CR[0][1]); for (i = 1; i < CR.length; i++) c.lineTo(CR[i][0], CR[i][1]); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.18)'; ell(c, 160, 160, 30, 12, -0.4);
    return CR;
  }
  function label(c, s, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = Math.min(c.measureText(s).width, 300) + 18;
    c.fillStyle = 'rgba(30,26,20,0.72)';
    c.beginPath(); c.roundRect ? c.roundRect(x - w / 2, y - 12, w, 24, 12) : c.rect(x - w / 2, y - 12, w, 24); c.fill();
    c.fillStyle = '#ffffff'; c.fillText(s, x, y + 1, 300);
  }
  function chips(c, e, R0, x, y) {
    c.fillStyle = '#8a8a86';
    for (var i = 0; i < 6; i++) { var f = clamp(e * 1.4 - i * 0.08, 0, 1); if (f > 0) poly(c, [x + i * 9 - 20, y + f * 40, x + i * 9 - 14, y + f * 40 - 5, x + i * 9 - 9, y + f * 40 + 2]); }
  }
  var SAYS = { physical: 'the rock breaks apart', chemical: 'the rock itself is changed', biological: 'living things break it up' };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#3a3a34'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8c4b8', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var look = C.look, e = play ? ease(clamp((t - 0.3) / 1.6, 0, 1)) : 0, R0 = rng(13), i, CR;
    switch (look) {
      case 'frost':
        sky(c, '#b8cce0', '#eef4fa'); ground(c, '#eef4fa');
        CR = boulder(c, null, 10 * e);
        c.fillStyle = 'rgba(200,235,255,0.95)'; poly(c, [CR[0][0] - 2, CR[0][1] + 6, CR[0][0] + 8 + 10 * e, CR[0][1] + 6, CR[1][0] + 6 + 10 * e, CR[1][1] + 14, CR[1][0] - 2, CR[1][1] + 14]);
        c.fillStyle = '#ffffff'; for (i = 0; i < 18; i++) circ(c, L + R0() * 400, TOP + ((R0() * 200) + t * 20) % 220, 2);
        chips(c, e, R0, 230, 230);
        break;
      case 'salt':
        sky(c); rect(c, '#3a86b8', L, 220, R - L, 60); ground(c, '#e6d6a8');
        CR = boulder(c, '#a8a49a', 8 * e);
        c.fillStyle = '#ffffff';
        for (i = 0; i < 9; i++) { var sx = CR[1][0] + (R0() - 0.5) * 8, sy = CR[1][1] + i * 10 - 30, ss = 2 + 4 * e * R0(); c.fillRect(sx - ss / 2, sy - ss / 2, ss, ss); }
        chips(c, e, R0, 236, 236);
        break;
      case 'dome':
        sky(c); ground(c, '#5a8a46');
        c.fillStyle = '#b8b4aa'; c.beginPath(); c.moveTo(60, GY); c.lineTo(80, 130); c.quadraticCurveTo(160, 64, 260, 92); c.lineTo(262, GY); c.closePath(); c.fill();
        /* the sheets peeling off the rounded side */
        for (i = 0; i < 3; i++) {
          var off = i * 10 + (i === 0 ? 18 * e : 0);
          nib(c, 'rgba(90,86,80,' + (i === 0 ? 0.9 : 0.5) + ')', i === 0 ? 5 : 2.5);
          c.beginPath(); c.moveTo(88 - off * 0.3, 128 + i * 16 + off * 0.6); c.quadraticCurveTo(160, 76 + i * 16 + off * 0.4, 236, 102 + i * 16 + off * 0.3); c.stroke();
        }
        c.fillStyle = '#4a7a3a'; for (i = 0; i < 9; i++) poly(c, [280 + i * 14, GY, 287 + i * 14, GY - 30 - (i % 3) * 8, 294 + i * 14, GY]);
        break;
      case 'heat':
        /* day and night, side by side */
        rect(c, '#8ec8ee', L, TOP, 200, GY - TOP); rect(c, '#1a2448', 210, TOP, 200, GY - TOP);
        c.fillStyle = '#f8c838'; circ(c, 60, 80, 22); c.fillStyle = '#f2f0dc'; circ(c, 370, 76, 16); c.fillStyle = '#1a2448'; circ(c, 376, 72, 14);
        ground(c, '#b8a878');
        var sw = play ? 1 + 0.04 * Math.sin(t * 6) : 1;
        c.save(); c.translate(210, GY); c.scale(sw, sw); c.translate(-210, -GY); CR = boulder(c, '#b0a898', 6 * e); c.restore();
        c.fillStyle = '#ffffff'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('night', 330, 110, 100);
        c.fillStyle = '#2a2a2a'; c.fillText('day', 90, 120, 100);
        break;
      case 'cave':
        /* under the ground: layers of limestone, a cave opening up */
        rect(c, '#7aa856', L, TOP, R - L, 40);
        for (i = 0; i < 6; i++) rect(c, i % 2 ? '#d8ceb4' : '#cbc0a2', L, 80 + i * 44, R - L, 44);
        nib(c, 'rgba(60,110,190,0.8)', 2); for (i = 0; i < 8; i++) { var dx = 60 + i * 42, dy = 84 + ((i * 23 + t * 40) % 100); sline(c, dx, dy, dx, dy + 8); }
        c.fillStyle = '#3a3226'; ell(c, 210, 236, 40 + 110 * e, 18 + 44 * e);
        c.fillStyle = '#d8ceb4'; for (i = 0; i < 4; i++) poly(c, [150 + i * 40, 236 - 18 - 40 * e, 158 + i * 40, 236 - 18 - 40 * e, 154 + i * 40, 236 - 18 - 40 * e + 22 * e]);
        break;
      case 'rust':
        sky(c); ground(c);
        CR = boulder(c, '#9a9a96');
        c.fillStyle = 'rgba(186,92,40,' + (0.8 * e) + ')';
        for (i = 0; i < 9; i++) ell(c, 130 + R0() * 160, 150 + R0() * 100, 14 + 20 * R0() * e, 8 + 12 * R0() * e);
        break;
      case 'statue':
        sky(c, '#a8b4c0', '#dce4ec'); ground(c, '#6a8a56');
        /* a big stone head carved into a cliff */
        rect(c, '#a89a84', 90, 70, 240, GY - 70);
        c.fillStyle = '#b8aa92'; ell(c, 210, 150, 66, 76);
        c.fillStyle = '#8a7c66'; for (i = 0; i < 12; i++) circ(c, 156 + (i % 6) * 22, 86 + Math.floor(i / 6) * 16, 9);
        nib(c, '#6a5c48', 3); sline(c, 184, 140, 200, 140); sline(c, 220, 140, 236, 140); sline(c, 192, 192, 228, 192);
        c.fillStyle = e > 0 ? 'rgb(' + Math.round(150 - 120 * e) + ',' + Math.round(136 - 110 * e) + ',' + Math.round(110 - 90 * e) + ')' : '#968870'; poly(c, [210, 146, 200, 176, 220, 176]);
        c.fillStyle = '#8a7c66'; for (i = 0; i < 5; i++) { var fy = 100 + e * (40 + i * 30); if (e > 0) circ(c, 150 + i * 30, fy, 3.5); }
        nib(c, 'rgba(60,110,190,0.6)', 2); for (i = 0; i < 14; i++) { var rx = L + R0() * 400, ry = TOP + ((R0() * 200) + t * 150) % 220; sline(c, rx, ry, rx - 2, ry + 9); }
        break;
      case 'letters':
        sky(c, '#a8b4c0', '#dce4ec'); ground(c, '#6a8a56');
        c.fillStyle = '#c4c0b6'; c.beginPath(); c.moveTo(130, GY); c.lineTo(130, 120); c.quadraticCurveTo(210, 70, 290, 120); c.lineTo(290, GY); c.closePath(); c.fill();
        c.fillStyle = 'rgba(70,66,60,' + (0.9 - 0.75 * e) + ')'; cfont(c, '800 22px Nunito, sans-serif');
        c.fillText('IN THE', 210, 150, 140); c.fillText('GARDEN', 210, 180, 140); c.fillText('1890', 210, 210, 140);
        nib(c, 'rgba(60,110,190,0.6)', 2); for (i = 0; i < 14; i++) { var lx = L + R0() * 400, ly = TOP + ((R0() * 200) + t * 150) % 220; sline(c, lx, ly, lx - 2, ly + 9); }
        break;
      case 'roots':
        sky(c); ground(c);
        CR = boulder(c, null, 12 * e);
        nib(c, '#6a4a2e', 12); c.lineCap = 'round'; sline(c, 214, 130, 214, 70);
        c.fillStyle = '#4e8a3a'; ell(c, 214, 62, 46, 26); ell(c, 190, 74, 26, 16); ell(c, 240, 74, 26, 16);
        nib(c, '#7a5a3a', 5); c.beginPath(); c.moveTo(214, 130);
        for (i = 1; i < CR.length; i++) { if (i / (CR.length - 1) > 0.3 + 0.7 * e) break; c.lineTo(CR[i][0] + 6 * e, CR[i][1]); }
        c.stroke();
        break;
      case 'moss':
        sky(c); ground(c, '#6a9a4a');
        CR = boulder(c, '#a2a29a');
        c.fillStyle = '#5aa03a';
        for (i = 0; i < 26; i++) { var f2 = i / 26, mx = CR[0][0] + (CR[3][0] - CR[0][0]) * f2 + (R0() - 0.5) * 10, my = CR[0][1] + (CR[3][1] - CR[0][1]) * f2; if (play && f2 < e) circ(c, mx, my, 3 + 3 * R0()); }
        for (i = 0; i < 10; i++) { c.fillStyle = '#4e8a3a'; circ(c, 140 + R0() * 120, 160 + R0() * 80, play ? 2 + 4 * e * R0() : 1.5); }
        nib(c, 'rgba(40,40,40,' + (0.4 + 0.4 * e) + ')', 1.5 + 2 * e); sline(c, 150, 200, 180, 230); sline(c, 250, 180, 270, 214);
        break;
      case 'mole': case 'prairie':
        sky(c); rect(c, look === 'mole' ? '#7aa856' : '#b8b068', L, 150, R - L, 16);
        rect(c, '#8a6a44', L, 166, R - L, BOT - 166);
        c.fillStyle = '#6a6a66'; for (i = 0; i < 12; i++) ell(c, L + R0() * 400, 220 + R0() * 110, 8 + R0() * 10, 5 + R0() * 6);
        if (look === 'prairie') {
          c.fillStyle = '#9a7a50'; for (i = 0; i < 3; i++) ell(c, 80 + i * 130, 150, 26, 10);
          c.fillStyle = '#c8a06a'; ell(c, 210, 136, 9, 14); circ(c, 210, 120, 7);
        } else { c.fillStyle = '#7a5a3a'; for (i = 0; i < 4; i++) ell(c, 70 + i * 90, 150, 20, 9); }
        /* the tunnels being dug */
        nib(c, '#4a3420', 16); c.lineCap = 'round'; c.beginPath();
        var pts = look === 'mole' ? [[40, 220], [120, 236], [200, 214], [280, 244], [380, 226]] : [[80, 156], [90, 230], [210, 250], [340, 236], [340, 156]];
        c.moveTo(pts[0][0], pts[0][1]);
        var upto = (pts.length - 1) * e;
        for (i = 1; i < pts.length; i++) { if (i - 1 > upto) break; var ff = Math.min(1, upto - (i - 1)); c.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * ff, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * ff); }
        if (play) c.stroke();
        if (play && look === 'mole') { var mi = Math.min(pts.length - 1, Math.floor(upto)), mf = Math.min(1, upto - mi), nx = mi < pts.length - 1 ? pts[mi][0] + (pts[mi + 1][0] - pts[mi][0]) * mf : pts[mi][0], ny = mi < pts.length - 1 ? pts[mi][1] + (pts[mi + 1][1] - pts[mi][1]) * mf : pts[mi][1]; c.fillStyle = '#3a3a40'; ell(c, nx, ny, 14, 9); c.fillStyle = '#e8a0a0'; circ(c, nx + 13, ny, 3); }
        break;
    }
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, SAYS[C.k], 210, 316);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side */
  function icon(c, id, x, y) {
    c.save();
    if (id === 'physical') { c.fillStyle = '#9a9a96'; poly(c, [x - 15, y + 10, x - 12, y - 6, x - 2, y - 12, x - 4, y + 10]); poly(c, [x + 2, y + 10, x + 3, y - 12, x + 12, y - 8, x + 15, y + 10]); }
    else if (id === 'chemical') { c.fillStyle = '#9a9a96'; ell(c, x, y + 2, 15, 11); c.fillStyle = '#ba5c28'; ell(c, x - 4, y + 2, 7, 5); c.fillStyle = '#4a78c8'; poly(c, [x + 8, y - 14, x + 4, y - 6, x + 12, y - 6]); }
    else { c.fillStyle = '#9a9a96'; ell(c, x, y + 4, 15, 9); nib(c, '#7a5a3a', 2); sline(c, x, y - 6, x - 2, y + 8); c.fillStyle = '#4e8a3a'; ell(c, x, y - 10, 9, 5); }
    c.restore();
  }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which kind?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 150 + i * 62, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 432, y - 24, 152, 48);
      icon(c, K.id, 456, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.short, 530, y, 100);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var WG = GG.Weathering = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, weathering: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 121, 1180, -300, 5, true, 2); },
    labelOf: function () { return ['CRUMBLE', 'weathering rock']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out how each rock is being worn down' : 'Tap to look at today\u2019s weathering cards';
    },

    /* ---------- in the world ---------- */
    /* a grey boulder with a dark crack, a green patch of moss and a rusty
       stain, on a stand. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#9a9a96'; poly(c, [-15, -14, -16, -26, -8, -36, 6, -37, 15, -28, 14, -14]);
        GG.dr.nib(c, '#3a3a3a', 1.4); c.beginPath(); c.moveTo(1, -37); c.lineTo(-2, -29); c.lineTo(2, -22); c.lineTo(-1, -14); c.stroke();
        c.fillStyle = '#5aa03a'; c.beginPath(); c.ellipse(-9, -20, 4, 2.6, 0, 0, TAU); c.fill(); c.beginPath(); c.ellipse(-5, -17, 3, 2, 0, 0, TAU); c.fill();
        c.fillStyle = '#ba5c28'; c.beginPath(); c.ellipse(8, -27, 4, 3, 0.3, 0, TAU); c.fill();
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('wg-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      GG.dr.cardLabel(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(WG, {
    key: 'weathering', pre: 'wg', per: PER_DAY, order: order, qs: QS, facts: GG.WEATHERING_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'Weathering wears rock down in three ways: physical weathering breaks it apart, chemical weathering changes what it is made of, and in biological weathering living things do the work. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it physical, chemical or biological weathering?';
    },
    run: 'Watch the rock\u2026', more: 'And a question about weathering:',
    note: function (D, qn) { return 'Days at the weathering rock: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(WG, { key: 'weathering', pre: 'wg', hint: 'Near here there is a weathering rock. Is each card physical, chemical or biological weathering?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
