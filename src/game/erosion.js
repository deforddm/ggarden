/* Guin's Garden - v1.151: What wore it away?

   A postcard rack. Each day three postcards come out, one at a time, out
   of twelve, each showing a wild place with one part circled: a deep
   canyon with a river at the bottom, rounded river pebbles, the dry
   coulees of the Channeled Scablands, a sea cave, a sea arch, a sea
   stack, a field of sand dunes, a dune with one gentle and one steep
   side, a desert rock cut with grooves, a U-shaped valley, a rock covered
   in long straight scratches, and a rock split by frost. She says what
   shaped it: running water, waves, wind or ice. Then the card shows it
   at work.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Weathering and erosion of rocks":
     weathering is a natural process that slowly breaks apart or changes
     rock; erosion is when bits of rock and earth are carried away from
     their original location by natural forces like wind and rain;
     children often mix the two words up.
   - US National Park Service, Grand Canyon, "Geology": beginning just 5
     to 6 million years ago, the Colorado River began to carve its way
     downward (downcutting); tributary streams widened it.
   - Domokos, Jerolmack, Sipos and Torok, "How river rocks round", PLoS
     ONE 9(2), 2014: carried in a stream, pebbles collide and rub against
     one another and the stream bed; rounding results from this abrasion,
     edges rounding first, and pebbles get rounder downstream.
   - US National Park Service, Ice Age Floods National Geologic Trail:
     about 18,000 to 15,000 years ago an ice dam blocked the Clark Fork
     River in northern Idaho; water rose 2,000 feet behind it, making
     Glacial Lake Missoula; over thousands of years the dam repeatedly
     formed and burst, causing dozens of floods that raced westward over
     present-day Montana, Idaho, Washington and Oregon, leaving gigantic
     basalt coulees, dry falls and huge current ripples. The trail's
     glossary: the Channeled Scabland is an eroded network of flood
     channels and coulees; a coulee is a long, dry, steep-walled gorge, an
     abandoned river channel. US Fish and Wildlife Service, "How did the
     Channeled Scablands form?": the floodwaters carved the Grand Coulee.
   - US National Park Service, "Sea/littoral caves": sea caves are formed
     mainly by waves eroding faults and fractures near the water; with
     more erosion a cave opens at both ends into an arch; when the arch's
     roof collapses it leaves a sea stack. Hawai'i Volcanoes, "Sea
     arches": waves sculpt sea caves into the cliff and wear through the
     headland into an arch, which waves later bring down.
   - US National Park Service, "Aeolian landforms": dunes are mounds of
     loose sand created by wind, usually with a gentle windward slope and
     a steep leeward face; ventifacts are rocks abraded, pitted, grooved
     or polished by wind-driven sand, found mostly where few plants grow,
     with grooves parallel to the wind.
   - US National Park Service, "U-shaped valleys, fjords and hanging
     valleys": valley glaciers carve U-shaped valleys, as opposed to the
     V-shaped valleys carved by rivers, often filling a river's old V and
     widening its floor and steepening its walls. "Glacial striations":
     rocks carried in a glacier scratch the bedrock like coarse sandpaper,
     and the scratches show the direction the glacier was flowing.
   - National Snow and Ice Data Center, glossary, "Frost wedging": rock
     split or broken up by the pressure of water freezing in its cracks.
     Earle, Physical Geology (BCcampus open textbook), 5.1: water seeps
     into cracks, expands on freezing and enlarges the cracks, more so
     the more often it freezes and thaws.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.erosion = { days, right (days with all three right),
   best, day, got (that day's answers: postcard id -> 'river', 'waves',
   'wind' or 'ice'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the animal album */
  var WAIT = 2385;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var AGENTS = [
    { id: 'river', name: 'Running water' },
    { id: 'waves', name: 'Waves' },
    { id: 'wind', name: 'Wind' },
    { id: 'ice', name: 'Ice' }
  ];
  var CARDS = [
    { id: 'canyon', by: 'river', name: 'A canyon', ask: 'A deep canyon cut into layers of rock, with a river at the very bottom.',
      says: 'Running water! A river cuts down into the rock a little at a time. The Colorado River began carving the Grand Canyon about 5 to 6 million years ago.' },
    { id: 'pebbles', by: 'river', name: 'River pebbles', ask: 'Smooth, rounded pebbles on a river bed, with no sharp corners left.',
      says: 'Running water! As a river carries pebbles along, they knock and rub against each other and the river bed, and their corners wear away.' },
    { id: 'coulee', by: 'river', name: 'The scablands', ask: 'Deep, dry canyons called coulees in Washington, with giant ripples across their floors.',
      says: 'Running water! An ice dam held back a huge lake. It burst again and again, and dozens of floods raced across Washington and carved the coulees.' },
    { id: 'cave', by: 'waves', name: 'A sea cave', ask: 'A dark cave in the bottom of a cliff, just where the sea meets it.',
      says: 'Waves! Waves pound the cracks and weak spots in a cliff, and wear them into a sea cave.' },
    { id: 'arch', by: 'waves', name: 'A sea arch', ask: 'A rock arch standing in the sea, like a bridge from the cliff.',
      says: 'Waves! When waves wear a sea cave right through, it is open at both ends: a sea arch.' },
    { id: 'stack', by: 'waves', name: 'A sea stack', ask: 'A tall pillar of rock standing on its own in the sea, close to the cliffs.',
      says: 'Waves! When the roof of a sea arch falls in, the pillar left standing on its own is a sea stack.' },
    { id: 'dunes', by: 'wind', name: 'Sand dunes', ask: 'Hills of loose sand, one after another, in a dry valley.',
      says: 'Wind! Dunes are mounds of loose sand piled up by the wind.' },
    { id: 'slope', by: 'wind', name: 'One sand dune', ask: 'A sand dune with a long, gentle slope on one side and a short, steep slope on the other.',
      says: 'Wind! A dune\u2019s gentle slope faces the wind, and its steep slope faces away from it.' },
    { id: 'groove', by: 'wind', name: 'A grooved rock', ask: 'A rock in the desert, polished smooth and cut with grooves, with hardly a plant around it.',
      says: 'Wind! Sand blown by the wind wears rocks smooth and cuts grooves in them, and the grooves point the way the wind blows.' },
    { id: 'valley', by: 'ice', name: 'A U-shaped valley', ask: 'A wide valley shaped like a U, with a flat floor and steep sides.',
      says: 'Ice! A glacier filled an old V-shaped river valley, wore away its floor and sides, and left it shaped like a U.' },
    { id: 'scratch', by: 'ice', name: 'A scratched rock', ask: 'A flat rock covered in long, straight scratches, all pointing the same way.',
      says: 'Ice! Rocks carried in a glacier scrape the rock underneath like sandpaper, and the scratches show which way the ice moved.' },
    { id: 'frost', by: 'ice', name: 'A split rock', ask: 'A rock high on a mountain, split into pieces after many cold nights.',
      says: 'Ice! Water seeps into a crack, freezes and expands, and pushes the crack wider, night after night.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'erosion', q: 'What is erosion?',
      opts: ['Bits of rock and soil being worn away and carried somewhere else', 'Rocks slowly melting in the heat of the Sun until there is nothing left', 'Rocks growing bigger by themselves'], right: 0,
      why: 'Erosion is when bits of rock and earth are carried away from where they were, by natural forces like running water, waves, wind and ice.' },
    { id: 'weather', q: 'What is weathering?',
      opts: ['Rock slowly breaking apart, right where it is', 'A forecast made by looking at rocks', 'Rock turning into rain'], right: 0,
      why: 'Weathering slowly breaks apart or changes rock where it is. Erosion is what carries the bits away. The two words are easy to mix up.' },
    { id: 'vshape', q: 'What shape of valley does a river usually carve?',
      opts: ['A V shape', 'A U shape', 'A perfect circle'], right: 0,
      why: 'Rivers carve V-shaped valleys. Glaciers carve U-shaped ones, often by filling an old river valley and wearing it wider.' },
    { id: 'frost', q: 'How can ice break a rock apart?',
      opts: ['Water in a crack freezes, expands and pushes it wider', 'Cold air shrinks the rock until it snaps clean in half', 'Snow on top squashes it flat'], right: 0,
      why: 'Water seeps into cracks, expands as it freezes and makes the cracks bigger. The more often it freezes and thaws, the more it breaks.' },
    { id: 'stack', q: 'What is left when the roof of a sea arch falls in?',
      opts: ['A sea stack', 'A sand dune', 'A U-shaped valley'], right: 0,
      why: 'Waves wear a cave into an arch, and when the arch\u2019s roof falls in, the pillar left standing is a sea stack.' },
    { id: 'dune', q: 'Which side of a sand dune faces the wind?',
      opts: ['The gentle slope', 'The steep, sharp slope', 'Only the very top'], right: 0,
      why: 'Most dunes have a gentle slope facing the wind and a steep slope facing away from it.' },
    { id: 'scratch', q: 'What do the scratches a glacier leaves on rock tell us?',
      opts: ['Which way the ice was moving', 'How many years the rock has been lying there', 'How deep the snow was'], right: 0,
      why: 'Rocks carried in the ice scratch the rock underneath, and the scratches show which way the glacier was flowing.' },
    { id: 'floods', q: 'What carved the coulees of the Channeled Scablands, in Washington?',
      opts: ['Huge floods from a lake held back by ice', 'One slow, gentle stream', 'The wind, blowing gently for millions of years'], right: 0,
      why: 'About 15,000 to 18,000 years ago an ice dam held back Glacial Lake Missoula. It burst again and again, and dozens of floods carved the scablands.' }
  ];

  GG.EROSION_FACTS = [
    'Weathering slowly breaks rock apart where it is. Erosion carries the bits away, by running water, waves, wind or ice.',
    'Rivers cut down into rock a little at a time. The Colorado River began carving the Grand Canyon about 5 to 6 million years ago.',
    'Pebbles carried by a river knock and rub against each other and the river bed, so their corners wear away and they get rounder further downstream.',
    'Waves wear cracks in a cliff into a sea cave. When a cave is open at both ends it is an arch, and when the arch falls in, the pillar left is a sea stack.',
    'Dunes are mounds of loose sand made by the wind, with a gentle slope facing the wind and a steep one facing away. Grooves cut in desert rocks by blown sand point the way the wind blew.',
    'Glaciers wear V-shaped river valleys into U-shaped ones, and the rocks in the ice scratch the rock underneath. Water freezing in a crack can split a rock apart, too.',
    'About 15,000 to 18,000 years ago, an ice dam in northern Idaho held back Glacial Lake Missoula. It burst again and again, and dozens of floods raced across Washington, carving the Channeled Scablands.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function hz(a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function agentOf(id) { for (var i = 0; i < AGENTS.length; i++) if (AGENTS[i].id === id) return AGENTS[i]; return AGENTS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('erosion-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.by === T.by; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the twelve postcards ---------- */
  function sky(c, top, bot) { var g = c.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, CW, CH); }
  function sea(c, y, t) {
    c.fillStyle = '#3a88b8'; c.fillRect(0, y, CW, CH - y);
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2;
    for (var i = 0; i < 6; i++) { var yy = y + 14 + i * 16, ox = (t * 18 + i * 47) % 80; c.beginPath(); for (var x = -80 + ox; x < CW + 80; x += 80) { c.moveTo(x, yy); c.quadraticCurveTo(x + 20, yy - 5, x + 40, yy); } c.stroke(); }
  }
  function mountains(c, col, y) { c.fillStyle = col; poly(c, [0, y, 80, y - 110, 160, y - 40, 250, y - 150, 340, y - 60, 430, y - 130, 520, y - 50, 600, y - 120, 600, y, 0, y]); }
  /* draws a card; k (0 to 1) is how far the work has gone; returns the
     part to circle: [x, y, r] */
  function scene(c, C, k, t) {
    var i, x;
    if (C.id === 'canyon') {
      sky(c, '#8cc8ec', '#e8f2f4');
      /* flat layers of rock, right down to the bottom of the card */
      var L = ['#e8b478', '#c8643a', '#e09a60', '#d0744a', '#b8543a', '#a8483a'], deep = 30 * k;
      for (i = 0; i < L.length; i++) { c.fillStyle = L[i]; c.fillRect(0, 140 + i * 44, CW, i === L.length - 1 ? CH : 44); }
      /* the canyon, stepped where the hard layers stand out */
      var by = 318 + deep;
      c.fillStyle = '#6a3424';
      c.beginPath(); c.moveTo(130, 140); c.lineTo(170, 184); c.lineTo(196, 184); c.lineTo(226, 240); c.lineTo(244, 240); c.lineTo(276, by); c.lineTo(324, by); c.lineTo(356, 240); c.lineTo(374, 240); c.lineTo(404, 184); c.lineTo(430, 184); c.lineTo(470, 140); c.closePath(); c.fill();
      c.fillStyle = '#8a4a32';
      c.beginPath(); c.moveTo(300, 140); c.lineTo(430, 140); c.lineTo(404, 184); c.lineTo(374, 240); c.lineTo(324, by); c.lineTo(300, by); c.closePath(); c.fill();
      c.fillStyle = '#3a8ac0'; c.fillRect(276, by - 8, 48, 10);
      return [300, by - 30, 56];
    } else if (C.id === 'pebbles') {
      c.fillStyle = '#c8b894'; c.fillRect(0, 0, CW, CH);
      var cols = ['#9a8a7a', '#b8a088', '#8a8a92', '#c8b8a0', '#7a6a5a', '#a89880'];
      for (i = 0; i < 34; i++) { var pr = 16 + hz(i, 3) * 20; c.fillStyle = cols[i % 6]; ell(c, hz(i, 1) * CW, 60 + hz(i, 2) * 330, pr, pr * (0.62 + 0.25 * hz(i, 4)), (hz(i, 5) - 0.5) * 0.8); c.fillStyle = 'rgba(255,255,255,0.18)'; ell(c, hz(i, 1) * CW - pr * 0.3, 60 + hz(i, 2) * 330 - pr * 0.25, pr * 0.35, pr * 0.2); }
      /* one jagged stone at the top, rounding as the river rolls it */
      var sx = 120 + k * 300, r = 30, n = 7, cr = 2 + k * 16;
      c.save(); c.translate(sx, 200 + Math.sin(k * 9) * 6); c.rotate(k * 5);
      c.fillStyle = '#8a7a6a'; c.strokeStyle = '#8a7a6a'; c.lineJoin = 'round'; c.lineWidth = cr;
      c.beginPath(); for (i = 0; i < n; i++) { var a = i / n * TAU, rr = r * (0.75 + 0.35 * hz(i, 9)) - cr / 2; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr * 0.8); } c.closePath(); c.fill(); c.stroke();
      c.restore(); c.lineJoin = 'miter';
      /* the water over it all */
      c.fillStyle = 'rgba(70,150,210,0.28)'; c.fillRect(0, 0, CW, CH);
      c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 2; for (i = 0; i < 7; i++) { var wy = 50 + i * 52, wo = (t * 30 + i * 37) % 120; c.beginPath(); c.moveTo(wo - 120, wy); for (x = wo - 120; x < CW + 120; x += 120) c.quadraticCurveTo(x + 30, wy - 6, x + 60, wy); c.stroke(); }
      return [300, 250, 90];
    } else if (C.id === 'coulee') {
      sky(c, '#a8d0ec', '#f0ead8');
      c.fillStyle = '#c8b888'; c.fillRect(0, 150, CW, 250);
      c.fillStyle = '#4a4448'; poly(c, [0, 150, 180, 150, 210, 210, 200, 330, 0, 330]); poly(c, [600, 150, 410, 150, 380, 210, 392, 330, 600, 330]);
      c.strokeStyle = '#2a2a30'; c.lineWidth = 2; for (i = 0; i < 8; i++) { c.beginPath(); c.moveTo(20 + i * 22, 156); c.lineTo(20 + i * 22, 324); c.stroke(); c.beginPath(); c.moveTo(420 + i * 22, 156); c.lineTo(420 + i * 22, 324); c.stroke(); }
      c.fillStyle = '#b8a878'; for (i = 0; i < 5; i++) ell(c, 300, 240 + i * 30, 90, 7);
      c.fillStyle = '#d8c898'; for (i = 0; i < 5; i++) ell(c, 300, 234 + i * 30, 90, 4);
      return [300, 290, 90];
    } else if (C.id === 'cave' || C.id === 'arch' || C.id === 'stack') {
      sky(c, '#9ad0f0', '#e8f4f8');
      sea(c, 280, t);
      c.fillStyle = '#a88a68';
      if (C.id === 'cave') {
        poly(c, [0, 120, 300, 110, 340, 160, 360, 300, 0, 300]);
        c.fillStyle = '#2a2420'; ell(c, 330, 286, 28 + 8 * k, 36 + 6 * k);
        c.fillStyle = '#c8a878'; c.fillRect(0, 110, 300, 12);
        return [330, 280, 56];
      }
      if (C.id === 'arch') {
        poly(c, [0, 120, 220, 110, 240, 300, 0, 300]);
        c.beginPath(); c.moveTo(220, 110); c.lineTo(470, 120); c.lineTo(480, 300); c.lineTo(430, 300); c.lineTo(430, 250); c.quadraticCurveTo(350, 150, 270, 250); c.lineTo(270, 300); c.lineTo(230, 300); c.closePath(); c.fill();
        c.fillStyle = '#c8a878'; c.fillRect(0, 110, 470, 12);
        return [350, 230, 80];
      }
      poly(c, [0, 120, 230, 110, 260, 300, 0, 300]);
      c.fillStyle = '#c8a878'; c.fillRect(0, 110, 230, 12);
      c.fillStyle = '#a88a68'; poly(c, [400, 150, 450, 140, 462, 300, 390, 300]);
      c.fillStyle = '#c8a878'; c.fillRect(398, 140, 54, 10);
      c.fillStyle = '#8a7058'; ell(c, 330, 300, 30, 8); ell(c, 300, 302, 16, 5);
      return [428, 220, 70];
    } else if (C.id === 'dunes' || C.id === 'slope') {
      sky(c, '#a8d4f0', '#fbe8c0');
      c.fillStyle = '#e8c078'; c.fillRect(0, 300, CW, 100);
      if (C.id === 'dunes') {
        for (i = 0; i < 4; i++) {
          x = 40 + i * 150; var hgt = 70 + hz(i, 7) * 50;
          c.fillStyle = i % 2 ? '#e0b060' : '#ecc47a';
          c.beginPath(); c.moveTo(x - 80, 302); c.quadraticCurveTo(x + 10, 302 - hgt * 0.9, x + 64, 302 - hgt); c.quadraticCurveTo(x + 76, 302 - hgt, x + 100, 302); c.closePath(); c.fill();
          c.fillStyle = 'rgba(160,110,40,0.35)'; c.beginPath(); c.moveTo(x + 64, 302 - hgt); c.quadraticCurveTo(x + 76, 302 - hgt, x + 100, 302); c.lineTo(x + 66, 302); c.closePath(); c.fill();
        }
        return [300, 250, 110];
      }
      c.fillStyle = '#ecc47a'; poly(c, [40, 310, 420, 140, 520, 310]);
      c.fillStyle = 'rgba(160,110,40,0.4)'; poly(c, [420, 140, 520, 310, 440, 310]);
      c.strokeStyle = 'rgba(180,130,60,0.6)'; c.lineWidth = 2; for (i = 0; i < 6; i++) { c.beginPath(); c.moveTo(90 + i * 50, 290 - i * 22); c.quadraticCurveTo(110 + i * 50, 282 - i * 22, 130 + i * 50, 272 - i * 22); c.stroke(); }
      return [340, 220, 110];
    } else if (C.id === 'groove') {
      sky(c, '#b0d8f0', '#f8e0b0');
      c.fillStyle = '#dcae70'; c.fillRect(0, 280, CW, 120);
      for (i = 0; i < 12; i++) { c.fillStyle = '#c89a5a'; ell(c, hz(i, 1) * CW, 300 + hz(i, 2) * 90, 6, 3); }
      c.fillStyle = '#8a6a5a'; poly(c, [200, 300, 220, 220, 300, 180, 400, 200, 430, 300]);
      c.fillStyle = '#a8887a'; poly(c, [220, 220, 300, 180, 400, 200, 330, 214]);
      c.save(); c.beginPath(); c.moveTo(200, 300); c.lineTo(220, 220); c.lineTo(300, 180); c.lineTo(400, 200); c.lineTo(430, 300); c.closePath(); c.clip();
      c.strokeStyle = '#5a4438'; c.lineWidth = 3; for (i = 0; i < 7; i++) { c.beginPath(); c.moveTo(180, 214 + i * 13); c.lineTo(450, 208 + i * 13); c.stroke(); }
      c.restore();
      return [314, 244, 90];
    } else if (C.id === 'valley') {
      sky(c, '#9ccaee', '#eef6fa');
      c.fillStyle = '#7a8a9a';
      c.beginPath(); c.moveTo(0, CH); c.lineTo(0, 100); c.lineTo(60, 70); c.lineTo(160, 110); c.lineTo(178, 220); c.quadraticCurveTo(190, 300, 250, 304); c.lineTo(350, 304); c.quadraticCurveTo(410, 300, 422, 220);
      c.lineTo(440, 110); c.lineTo(510, 80); c.lineTo(600, 100); c.lineTo(600, CH); c.closePath(); c.fill();
      c.fillStyle = '#f8fbff'; poly(c, [0, 100, 60, 70, 160, 110, 120, 120, 70, 92, 0, 120]); poly(c, [440, 110, 510, 80, 600, 100, 600, 116, 520, 98, 480, 120]);
      c.fillStyle = '#6aa04a'; c.beginPath(); c.moveTo(0, 340); c.lineTo(200, 300); c.lineTo(400, 300); c.lineTo(600, 340); c.lineTo(600, 400); c.lineTo(0, 400); c.closePath(); c.fill();
      c.fillStyle = '#5a8a3a'; c.fillRect(250, 300, 100, 6);
      return [300, 230, 110];
    } else if (C.id === 'scratch') {
      sky(c, '#a8d0ee', '#eef4f2');
      c.fillStyle = '#6a9a4a'; c.fillRect(0, 250, CW, 150);
      c.fillStyle = '#9a9aa2'; poly(c, [60, 300, 140, 230, 480, 220, 560, 300, 500, 360, 120, 360]);
      c.strokeStyle = '#6a6a74'; c.lineWidth = 2.5; for (i = 0; i < 9; i++) { var yy = 248 + i * 12; c.beginPath(); c.moveTo(130 + (i % 3) * 14, yy); c.lineTo(470 - (i % 2) * 20, yy - 8); c.stroke(); }
      return [310, 290, 100];
    } else if (C.id === 'frost') {
      sky(c, '#a0c8e8', '#e8f0f8');
      mountains(c, '#8a96a8', 300);
      c.fillStyle = '#7a7a82'; c.fillRect(0, 300, CW, 100);
      var gap = 4 + 18 * k;
      c.fillStyle = '#9a9aa4'; poly(c, [180, 330, 210, 210, 300 - gap / 2, 196, 300 - gap / 2, 340]);
      poly(c, [300 + gap / 2, 196, 380, 200, 420, 330, 300 + gap / 2, 340]);
      c.fillStyle = '#2a2a30'; c.fillRect(300 - gap / 2, 196, gap, 144);
      return [300, 260, 80];
    }
    return [300, 220, 80];
  }
  /* the agent at work, once she has answered */
  function effect(c, C, f, t, P) {
    var k = ease(f / 0.4), i;
    if (C.by === 'river') {
      c.strokeStyle = 'rgba(40,120,200,' + (0.8 * k) + ')'; c.lineWidth = 4; c.lineCap = 'round';
      for (i = 0; i < 6; i++) {
        var yy = C.id === 'canyon' ? P[1] + 26 : C.id === 'coulee' ? 200 + i * 30 : 140 + i * 40, ox = ((t * 90 + i * 60) % 200);
        if (C.id === 'canyon') { if (i > 2) break; c.lineWidth = 2; var cx0 = 278 + (ox * 0.18) % 34; c.beginPath(); c.moveTo(cx0, yy - 2 + i * 2); c.lineTo(cx0 + 10, yy - 2 + i * 2); c.stroke(); continue; }
        var x0 = 40 + ox * 2.6;
        c.beginPath(); c.moveTo(x0, yy); c.lineTo(x0 + 30, yy); c.stroke();
      }
      if (C.id === 'coulee') { c.fillStyle = 'rgba(70,140,200,' + (0.45 * k * (1 - ease((f - 0.6) / 0.4))) + ')'; c.fillRect(0, 140, CW, CH - 140); c.fillStyle = 'rgba(240,248,255,' + (0.9 * k * (1 - ease((f - 0.6) / 0.4))) + ')'; for (i = 0; i < 3; i++) ell(c, (180 + t * 120 + i * 70) % 420 + 90, 210 + i * 40, 16, 9); }
      c.lineCap = 'butt';
    } else if (C.by === 'waves') {
      /* waves roll in to the cliff, and splash */
      var wx = 600 - ((t * 140) % 260), sp = Math.max(0, 1 - Math.abs(wx - (P[0] + 40)) / 60);
      c.strokeStyle = 'rgba(255,255,255,' + (0.9 * k) + ')'; c.lineWidth = 5;
      c.beginPath(); c.moveTo(wx, 300); c.quadraticCurveTo(wx - 20, 270, wx - 40, 290); c.stroke();
      c.fillStyle = 'rgba(255,255,255,' + (0.85 * k * sp) + ')'; for (i = 0; i < 7; i++) ell(c, P[0] - 20 + hz(i, 5) * 70, 280 - hz(i, 6) * 60 * sp, 5, 5);
    } else if (C.by === 'wind') {
      /* sand streams along with the wind, from the left */
      c.fillStyle = 'rgba(190,140,60,' + (0.9 * k) + ')';
      for (i = 0; i < 40; i++) { var sx = (hz(i, 1) * CW + t * (160 + hz(i, 2) * 80)) % CW, sy = 160 + hz(i, 3) * 160; sy -= C.id === 'slope' ? Math.max(0, (sx - 40) * 0.42) * (sx < 420 ? 1 : 0) : 0; ell(c, sx, sy, 2.2, 1.6); }
      c.strokeStyle = 'rgba(90,120,170,' + (0.8 * k) + ')'; c.lineWidth = 4; c.lineCap = 'round';
      for (i = 0; i < 3; i++) { var ay = 70 + i * 36, ax = 60 + ((t * 60 + i * 50) % 120); c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax + 60, ay); c.lineTo(ax + 48, ay - 9); c.moveTo(ax + 60, ay); c.lineTo(ax + 48, ay + 9); c.stroke(); }
      c.lineCap = 'butt';
    } else if (C.by === 'ice') {
      if (C.id === 'frost') {
        /* day and night: the crack fills with ice at night */
        var night = Math.sin(t * 3) > 0;
        if (night) { c.fillStyle = 'rgba(20,30,70,' + (0.35 * k) + ')'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(200,235,255,' + k + ')'; c.fillRect(P[0] - 6, 200, 12, 136); }
        c.fillStyle = 'rgba(255,255,255,' + (0.9 * k) + ')'; for (i = 0; i < 16; i++) ell(c, (hz(i, 3) * CW + t * 10) % CW, (hz(i, 4) * 300 + t * 40) % 300, 2.6, 2.6);
      } else {
        /* a glacier slides through */
        var gx = C.id === 'valley' ? 0 : -160 + ((t * 70) % 760);
        c.save(); c.globalAlpha = 0.75 * k;
        if (C.id === 'valley') { c.restore(); c.save(); c.strokeStyle = 'rgba(60,90,140,' + (0.7 * (1 - ease((f - 0.3) / 0.5))) + ')'; c.lineWidth = 3; c.setLineDash([8, 7]); c.beginPath(); c.moveTo(160, 110); c.lineTo(300, 296); c.lineTo(440, 110); c.stroke(); c.setLineDash([]); c.globalAlpha = 0.75 * k; c.fillStyle = '#e4f2fb'; c.beginPath(); c.moveTo(168, 130); c.lineTo(178, 220); c.quadraticCurveTo(190, 300, 250, 302); c.lineTo(350, 302); c.quadraticCurveTo(410, 300, 422, 220); c.lineTo(432, 130); c.closePath(); c.fill(); c.strokeStyle = '#a8d0ea'; c.lineWidth = 2; for (i = 0; i < 5; i++) { var by = 170 + i * 26 + ((t * 30) % 26); c.beginPath(); c.moveTo(230 + i * 4, by); c.lineTo(370 - i * 4, by); c.stroke(); } }
        else { c.fillStyle = '#e4f2fb'; c.fillRect(gx, 160, 200, 110); c.fillStyle = '#6a6a74'; for (i = 0; i < 4; i++) ell(c, gx + 30 + i * 45, 262, 9, 6); }
        c.restore();
      }
    }
  }
  function label(c, text, x, y) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(text).width + 16;
    c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }
  function ring(c, x, y, r, t) {
    c.strokeStyle = 'rgba(240,160,30,' + (0.6 + 0.3 * Math.sin(t * 5)) + ')'; c.lineWidth = 4;
    c.setLineDash([8, 6]); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.setLineDash([]);
  }

  /* ------------------------------------------------------------------ */
  var ER = GG.Erosion = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, erosion: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, AGENTS: AGENTS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, scene: scene,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 78, -300, -1180, 4, true, 2); },
    labelOf: function () { return ['SHAPED', 'postcard rack']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the postcard rack' : 'Tap to look at today\u2019s postcards';
    },

    /* ---------- in the world ---------- */
    /* a table with a wire rack of three postcards on it. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 50;
      cv.width = 52 * S; cv.height = 54 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.strokeStyle = '#6a6a74'; c.lineWidth = 1; c.beginPath(); c.moveTo(-17, -14); c.lineTo(-15, -36); c.moveTo(17, -14); c.lineTo(15, -36); c.moveTo(-15, -36); c.lineTo(15, -36); c.stroke();
        /* three cards: a sea arch, a canyon, a snowy valley */
        var cards = [[-15, -33, '#9ad0f0', '#3a88b8', '#a88a68'], [-4.5, -31, '#8cc8ec', '#e09a60', '#7a3a2a'], [6, -33, '#9ccaee', '#7a8a9a', '#f8fbff']];
        for (var i = 0; i < 3; i++) {
          var q = cards[i];
          c.fillStyle = '#fbf6e8'; c.fillRect(q[0] - 0.8, q[1] - 0.8, 10.6, 15.6);
          c.fillStyle = q[2]; c.fillRect(q[0], q[1], 9, 14);
          c.fillStyle = q[3]; c.fillRect(q[0], q[1] + 8, 9, 6);
          c.fillStyle = q[4]; poly(c, [q[0] + 2, q[1] + 8, q[0] + 4.5, q[1] + 3, q[0] + 7, q[1] + 8]);
        }
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('er-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var C = v.run || (v.stage === 'guess' ? this.nextCard() : null), t = -1;
      if (!C && v.last) C = cardOf(v.last);
      if (!C) C = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === C.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), tt = now / 1000, play = t >= 0;
      c.save();
      var P = scene(c, C, play ? ease(f) : 0, play ? t : tt);
      if (play) effect(c, C, f, t, P); else ring(c, P[0], P[1], P[2], tt);
      if (!play) { c.fillStyle = '#e09a10'; c.font = '800 48px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 546, 96); }
      c.restore();
      if (t >= RUN) {
        var ok = G[C.id] === C.by;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(agentOf(C.by).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      if (play && f > 0.3) label(c, C.name, 300, CH - 24);
      /* the three postcards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === C ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.by; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(ER, {
    key: 'erosion', pre: 'er', per: PER_DAY, order: order, qs: QS, facts: GG.EROSION_FACTS, next: 'nextCard',
    right: function (T) { return T.by; },
    choices: function () { return AGENTS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Water, waves, wind and ice all wear rock away, very slowly, and each leaves its own shapes behind. ' : '') +
        'Postcard ' + n + ' of 3: ' + T.ask + ' What shaped it?';
    },
    run: 'Watch it at work\u2026', more: 'And a question about rocks wearing away:',
    rest: 'Those were today\u2019s three postcards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three postcards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the postcard rack: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(ER, { key: 'erosion', pre: 'er', hint: 'Near here there is a postcard rack. What shaped each wild place?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
