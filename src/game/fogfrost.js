/* Guin's Garden - v1.325: Fog, dew, frost or rime?

   A fog and frost board: on the left of the card, a picture about water
   that comes out of the air without falling as rain or snow, like a cloud
   down on the ground, drops on leaves and car roofs, ice patterns that
   branch like tiny trees or rough white ice that builds up on the windy
   side of things; on the right, four windows, one for each, where the
   card's one lights up in gold. Each day three cards come up, one at a
   time, out of twelve, and she says which the card is about: fog, dew,
   frost or rime. The rain, snow, freezing rain or hail board is about
   what falls from clouds; this one is about what forms where you are.
   Every fact was checked (December 2026):
   - Met Office, "What is fog?": "Fog is essentially a cloud at ground
     level that causes a reduction in visibility to less than 1000 metres";
     with visibility over 1,000 metres it is mist; radiation fog usually
     occurs in winter, aided by clear skies and calm conditions; advection
     fog occurs when moist, warm air passes over a colder surface and is
     cooled, common at sea; coastal fog is known locally as haar; freezing
     fog forms at sub-zero temperatures, its droplets staying liquid until
     they settle on objects, leaving a feathery ice deposit called rime.
   - Met Office, "Dew": the small droplets of water that appear on objects
     such as leaves or grass in the morning or evening; dew forms when the
     temperature of a surface cools down, and at the dew point water vapour
     condenses; it usually forms in the calm weather of high pressure; up
     to 0.5 mm can form at night in some climates; it forms most easily on
     surfaces that do not conduct heat from the ground, like grass and car
     roofs.
   - Met Office, "What is frost?": frost occurs when the temperature of the
     air in contact with the ground is below the freezing point of water;
     hoar frost is composed of tiny ice crystals; an air frost is when the
     air temperature falls to or below freezing, usually measured at least
     one metre above the ground, and a ground frost can happen without
     one; rime is "a rough white ice deposit that forms on vertical
     surfaces exposed to the wind", when supercooled fog droplets freeze.
   - US National Weather Service, training page "Dew, frost": in hoar
     frost "the water vapor goes directly to the solid state", covering
     vegetation and cars with ice crystal patterns in a treelike branching
     pattern.
   - World Meteorological Organization, International Cloud Atlas, "Hard
     rime": formed by the rapid freezing of supercooled water droplets, so
     that they freeze more or less one by one, leaving air gaps; deposited
     mainly on objects exposed to at least moderate wind, thick on the
     windward side; it also forms on the parts of aircraft exposed to the
     wind; it "mainly forms at temperatures between -2 C and -10 C".
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.fogfrost = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(26,34,48,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7605;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'fog', name: 'Fog', short: 'Fog', secret: 'A cloud on the ground' },
    { id: 'dew', name: 'Dew', short: 'Dew', secret: 'Wet droplets' },
    { id: 'frost', name: 'Frost', short: 'Frost', secret: 'Branching crystals' },
    { id: 'rime', name: 'Rime', short: 'Rime', secret: 'Rough white ice' }
  ];
  var CARDS = [
    { id: 'onekm', k: 'fog', name: 'Less than 1 km', ask: 'It makes it hard to see: less than 1,000 metres ahead of you.',
      says: 'Fog! In fog you can see less than 1,000 metres.' },
    { id: 'mist', k: 'fog', name: 'Thicker than mist', ask: 'When you can see more than 1,000 metres through it, it is called mist instead.',
      says: 'Fog! Thinner fog, where you can see more than 1,000 metres, is called mist.' },
    { id: 'haar', k: 'fog', name: 'Called haar', ask: 'Along some coasts, the kind that rolls in from the sea is called haar.',
      says: 'Fog! Fog that rolls in from the sea is called haar along some coasts.' },
    { id: 'leaves', k: 'dew', name: 'Drops on leaves', ask: 'Small drops of water that appear on leaves and grass in the morning or the evening.',
      says: 'Dew! Its drops form when water vapour in the air turns to water on a cool surface.' },
    { id: 'roofs', k: 'dew', name: 'On car roofs', ask: 'It forms most easily on things that are not warmed by the ground, like grass and the roofs of cars.',
      says: 'Dew! It forms most easily on grass and car roofs.' },
    { id: 'half', k: 'dew', name: 'Half a millimetre', ask: 'In some places, up to half a millimetre of it can form in one night.',
      says: 'Dew! Up to half a millimetre of dew can form in a night.' },
    { id: 'freezing', k: 'frost', name: 'Below freezing', ask: 'It forms when the ground, and the things on it, are colder than the freezing point of water.',
      says: 'Frost! It forms when the ground is colder than freezing.' },
    { id: 'branch', k: 'frost', name: 'Like tiny trees', ask: 'Water vapour turns straight into ice, in patterns that branch like tiny trees on plants and cars.',
      says: 'Frost! Its ice crystals branch like tiny trees.' },
    { id: 'metre', k: 'frost', name: 'Measured at 1 metre', ask: 'Forecasters tell a ground kind of it from an air kind, measured at least one metre above the ground.',
      says: 'Frost! An air frost is measured at least one metre above the ground.' },
    { id: 'windy', k: 'rime', name: 'The windy side', ask: 'It builds up on things in at least a moderate wind, thickest on the side the wind blows against.',
      says: 'Rime! It grows thickest on the side the wind blows against.' },
    { id: 'drops', k: 'rime', name: 'Supercooled drops', ask: 'It forms when tiny drops of water, still liquid though colder than freezing, touch something and freeze at once.',
      says: 'Rime! Supercooled drops freeze the moment they touch something.' },
    { id: 'plane', k: 'rime', name: 'On aircraft too', ask: 'High in the sky, it can build up on the parts of an aeroplane that face the wind as it flies.',
      says: 'Rime! It can build up on aeroplanes too.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'fog', q: 'What is fog?',
      opts: ['A cloud at ground level', 'Smoke from a fire', 'Steam from the sea'], right: 0,
      why: 'Fog is a cloud down at ground level.' },
    { id: 'see', q: 'How far can you see in fog?',
      opts: ['Less than 1,000 metres', 'More than 10,000 metres', 'Not even 1 cm'], right: 0,
      why: 'In fog you can see less than 1,000 metres.' },
    { id: 'mist', q: 'What is it called when you can see more than 1,000 metres through it?',
      opts: ['Mist', 'Smog', 'Snow'], right: 0,
      why: 'Where you can see more than 1,000 metres, it is called mist.' },
    { id: 'haar', q: 'What is fog from the sea called along some coasts?',
      opts: ['Haar', 'Hail', 'Hoar'], right: 0,
      why: 'Fog that rolls in from the sea is called haar along some coasts.' },
    { id: 'dew', q: 'When does dew form?',
      opts: ['When a surface cools down', 'When the Sun is at its hottest', 'When snow melts'], right: 0,
      why: 'Dew forms when a surface cools down to the dew point, and water vapour in the air turns to water on it.' },
    { id: 'where', q: 'Where does dew form most easily?',
      opts: ['On grass and car roofs', 'On hot radiators', 'Deep under the ground'], right: 0,
      why: 'Dew forms most easily on things not warmed by the ground, like grass and car roofs.' },
    { id: 'air', q: 'Where is an air frost measured?',
      opts: ['One metre up', 'On top of a hill', 'Under the soil'], right: 0,
      why: 'An air frost is measured at least one metre above the ground.' },
    { id: 'temp', q: 'At what temperatures does hard rime mostly form?',
      opts: ['\u22122 \u00b0C to \u221210 \u00b0C', '20 \u00b0C to 30 \u00b0C', '100 \u00b0C'], right: 0,
      why: 'Hard rime mostly forms between \u22122 \u00b0C and \u221210 \u00b0C.' }
  ];
  GG.FOGFROST_FACTS = [
    'Fog is a cloud at ground level. In fog you can see less than 1,000 metres; where you can see further, it is called mist.',
    'One kind of fog forms on clear, calm winter nights, as the ground and the air above it cool down.',
    'Another kind of fog forms when warm, damp air moves over a colder surface, often at sea. Along some coasts it is called haar.',
    'Dew is the small drops of water on leaves and grass in the morning or evening. It forms when a surface cools down to the dew point and water vapour in the air turns to water on it.',
    'Dew forms most easily on things not warmed by the ground, like grass and the roofs of cars. In some places up to half a millimetre forms in a night.',
    'Frost is tiny ice crystals. It forms when the ground, and the things on it, are colder than the freezing point of water.',
    'In frost, water vapour turns straight into ice, in patterns that branch like tiny trees on plants and cars.',
    'An air frost is when the air, measured at least one metre above the ground, falls to freezing. A ground frost can happen without one.',
    'Freezing fog is fog colder than freezing. Its drops stay liquid until they touch something, then freeze into rime.',
    'Rime is rough white ice that builds up on things in the wind, thickest on the side the wind blows against. Hard rime forms mostly between \u22122 \u00b0C and \u221210 \u00b0C.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', SKY = '#bcd4e4', GRASS = '#5a9a4a', ICE = '#f4fbff', NIGHT = '#2a3a5a';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function hash(i, k) { var h = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return h - Math.floor(h); }
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = '#1e2a3a'; c.fillText(txt, x, y);
  }
  function tree(c, x, y, s) { c.fillStyle = '#6a4a32'; c.fillRect(x - 3 * s, y - 20 * s, 6 * s, 20 * s); c.fillStyle = '#3a7a3a'; circ(c, x, y - 30 * s, 16 * s); }
  function fogBand(c, x0, x1, y, h, a) {
    c.fillStyle = 'rgba(236,240,244,' + a + ')'; c.fillRect(x0, y, x1 - x0, h);
    for (var i = 0; i < 6; i++) { c.fillStyle = 'rgba(244,246,248,' + (a * 0.8) + ')'; ell(c, x0 + (x1 - x0) * (i + 0.5) / 6, y + (i % 2) * 4, (x1 - x0) / 9, h * 0.35); }
  }
  function drop(c, x, y, r) {
    c.fillStyle = 'rgba(200,230,250,0.9)'; circ(c, x, y, r);
    c.fillStyle = '#ffffff'; circ(c, x - r * 0.35, y - r * 0.35, r * 0.3);
  }
  function leaf(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = '#4a9a3a'; ell(c, 0, 0, 40 * s, 16 * s);
    nib(c, '#2e6a2a', 2 * s); sline(c, -38 * s, 0, 38 * s, 0);
    c.restore();
  }
  /* frost: little branching crystals */
  function crystal(c, x, y, r, a) {
    nib(c, ICE, 1.6);
    for (var k = 0; k < 6; k++) {
      var b = a + k * Math.PI / 3, ex = x + Math.cos(b) * r, ey = y + Math.sin(b) * r;
      sline(c, x, y, ex, ey);
      var mx = x + Math.cos(b) * r * 0.55, my = y + Math.sin(b) * r * 0.55;
      sline(c, mx, my, mx + Math.cos(b + 0.6) * r * 0.35, my + Math.sin(b + 0.6) * r * 0.35);
      sline(c, mx, my, mx + Math.cos(b - 0.6) * r * 0.35, my + Math.sin(b - 0.6) * r * 0.35);
    }
  }
  /* rime: rough white feathers growing out from the left side of a post, into the wind */
  function rimePost(c, x, y0, y1, len) {
    c.fillStyle = '#6a4a32'; c.fillRect(x, y0, 10, y1 - y0);
    c.fillStyle = ICE;
    for (var yy = y0 + 4; yy < y1 - 4; yy += 9) poly(c, [x, yy - 4, x - len * (0.7 + 0.3 * hash(yy, 2)), yy, x, yy + 4]);
  }
  function wind(c, x, y) {
    nib(c, '#3a5a7a', 2.5);
    for (var i = 0; i < 3; i++) { sline(c, x, y + i * 16, x + 34, y + i * 16); sline(c, x + 34, y + i * 16, x + 28, y + i * 16 - 5); sline(c, x + 34, y + i * 16, x + 28, y + i * 16 + 5); }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { onekm: SKY, mist: SKY, haar: SKY, leaves: '#cfe6c0', roofs: '#c8d8e8', half: '#cfe6c0', freezing: '#9ab0c8', branch: '#8aa4c0', metre: '#9ab0c8', windy: '#b0c0d0', drops: '#b0c0d0', plane: '#a8c4e0' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'onekm' || id === 'mist') {
      /* a road into the distance, the far trees fading into the grey */
      c.fillStyle = GRASS; c.fillRect(18, 180, 184, 122);
      c.fillStyle = '#7a7a7a'; poly(c, [96, 180, 124, 180, 170, 302, 50, 302]);
      for (i = 0; i < 4; i++) { var s = 0.5 + i * 0.25; tree(c, 40 + i * 4, 186 + i * 30, s); tree(c, 176 - i * 4, 186 + i * 30, s); }
      fogBand(c, 18, 202, 120, id === 'onekm' ? 100 : 70, id === 'onekm' ? 0.85 : 0.5);
      tag(c, id === 'onekm' ? 'under 1,000 m' : 'over 1,000 m', 110, 280);
    } else if (id === 'haar') {
      /* grey fog rolling in from the sea over a cliff top */
      c.fillStyle = '#3a7ab0'; c.fillRect(18, 200, 184, 102);
      c.fillStyle = GRASS; poly(c, [120, 302, 120, 170, 202, 160, 202, 302]);
      c.fillStyle = '#8a7a6a'; poly(c, [120, 170, 132, 302, 120, 302]);
      fogBand(c, 18, 160, 150, 70, 0.85);
      nib(c, '#ffffff', 3); sline(c, 40, 260, 90, 260); sline(c, 90, 260, 82, 254); sline(c, 90, 260, 82, 266);
      tag(c, 'haar', 70, 110);
    } else if (id === 'leaves') {
      leaf(c, 100, 150, 1.6, -0.3); leaf(c, 120, 240, 1.4, 0.2);
      for (i = 0; i < 9; i++) drop(c, 50 + hash(i, 1) * 110, 128 + hash(i, 2) * 40 + (i > 4 ? 90 : 0), 4 + hash(i, 3) * 4);
      tag(c, 'in the morning', 110, 80);
    } else if (id === 'roofs') {
      /* a car roof covered in tiny drops, with grass beside it */
      c.fillStyle = GRASS; c.fillRect(18, 250, 184, 52);
      c.fillStyle = '#c84a3a'; poly(c, [30, 250, 50, 190, 160, 190, 190, 250]);
      c.fillStyle = '#9ac0d8'; poly(c, [60, 198, 150, 198, 168, 236, 46, 236]);
      for (i = 0; i < 26; i++) drop(c, 54 + hash(i, 4) * 110, 192 + hash(i, 5) * 8, 2.2);
      for (i = 0; i < 10; i++) drop(c, 26 + i * 18, 254 + (i % 2) * 6, 2.4);
      c.fillStyle = '#2a2a2a'; circ(c, 60, 252, 12); circ(c, 160, 252, 12);
    } else if (id === 'half') {
      /* a small ruler beside a thin layer of drops */
      c.fillStyle = '#e8e0c8'; c.fillRect(40, 110, 30, 150);
      nib(c, '#3a3020', 1.5); for (i = 0; i <= 15; i++) sline(c, 40, 110 + i * 10, i % 5 ? 50 : 56, 110 + i * 10);
      c.fillStyle = GRASS; c.fillRect(80, 250, 122, 52);
      for (i = 0; i < 14; i++) drop(c, 86 + i * 8, 246, 3);
      tag(c, '0.5 mm in a night', 130, 90);
    } else if (id === 'freezing') {
      /* a thermometer below zero over white, frosty grass */
      c.fillStyle = '#e8f0f6'; c.fillRect(18, 240, 184, 62);
      nib(c, ICE, 2); for (i = 0; i < 22; i++) { x = 22 + i * 8.5; sline(c, x, 244, x + 3, 228 - (i % 3) * 4); }
      c.fillStyle = '#ffffff'; c.fillRect(92, 80, 36, 140); c.fillStyle = '#c83a2a'; circ(c, 110, 210, 13); c.fillRect(106, 170, 8, 40);
      nib(c, '#3a3a3a', 1.5); for (i = 0; i < 6; i++) sline(c, 120, 96 + i * 18, 128, 96 + i * 18);
      c.fillStyle = '#1e2a3a'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('0 \u00b0C', 134, 150); c.textAlign = 'center';
      nib(c, '#1e2a3a', 2); sline(c, 120, 150, 130, 150);
    } else if (id === 'branch') {
      /* crystals of frost branching across a dark window */
      c.fillStyle = '#4a6a8a'; c.fillRect(30, 70, 160, 220);
      for (i = 0; i < 9; i++) crystal(c, 50 + hash(i, 6) * 120, 90 + hash(i, 7) * 180, 14 + hash(i, 8) * 12, hash(i, 9));
      c.fillStyle = '#e8e0d0'; c.fillRect(106, 70, 8, 220); c.fillRect(30, 176, 160, 8);
    } else if (id === 'metre') {
      /* a little weather screen on legs, one metre up, over frosty grass */
      c.fillStyle = '#e8f0f6'; c.fillRect(18, 250, 184, 52);
      c.fillStyle = '#f8f8f4'; c.fillRect(90, 120, 60, 44);
      nib(c, '#a8a8a0', 1.5); for (i = 0; i < 4; i++) sline(c, 94, 128 + i * 10, 146, 128 + i * 10);
      c.fillStyle = '#d8d8d0'; c.fillRect(96, 164, 5, 86); c.fillRect(139, 164, 5, 86);
      nib(c, '#c83a2a', 2.5); sline(c, 60, 142, 60, 250); sline(c, 54, 142, 66, 142); sline(c, 54, 250, 66, 250);
      tag(c, '1 metre', 60, 196);
    } else if (id === 'windy') {
      rimePost(c, 120, 90, 290, 40);
      wind(c, 30, 120);
      tag(c, 'wind', 54, 226);
    } else if (id === 'drops') {
      /* tiny drops drifting onto a twig and freezing white */
      nib(c, '#6a4a32', 6); sline(c, 30, 220, 190, 180);
      c.fillStyle = ICE; for (i = 0; i < 14; i++) { x = 40 + i * 11; y = 217 - i * 2.5; poly(c, [x, y - 3, x - 14, y - 8 - (i % 3) * 3, x, y + 3]); }
      for (i = 0; i < 14; i++) drop(c, 30 + hash(i, 11) * 150, 80 + hash(i, 12) * 90, 2.5);
      tag(c, 'below 0 \u00b0C', 110, 270);
    } else if (id === 'plane') {
      /* a little aeroplane in a grey cloud, rime on the front of its wing */
      fogBand(c, 18, 202, 80, 200, 0.55);
      c.fillStyle = '#e8e8ec'; ell(c, 110, 180, 70, 12);
      c.fillStyle = '#d0d0d8'; poly(c, [100, 182, 60, 230, 84, 230, 130, 182]);
      c.fillStyle = '#5a7aa0'; for (i = 0; i < 4; i++) circ(c, 130 - i * 14, 176, 3);
      c.fillStyle = '#d0d0d8'; poly(c, [44, 180, 34, 150, 50, 150, 64, 178]);
      c.fillStyle = ICE; for (i = 0; i < 8; i++) poly(c, [60 + i * 5, 230 - i * 6, 52 + i * 5, 226 - i * 6, 62 + i * 5, 222 - i * 6]);
      c.fillStyle = ICE; for (i = 0; i < 5; i++) { poly(c, [178 + 2, 174 + i * 3, 188, 176 + i * 3, 178 + 2, 178 + i * 3]); }
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1a2230';
  var IX = { fog: 238, dew: 284, frost: 330, rime: 376 }, IY = 86;
  var WX = { fog: 222, dew: 310, frost: 222, rime: 310 }, WY = { fog: 140, dew: 140, frost: 206, rime: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? t : 0, i;
    if (k === 'fog') {
      c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
      c.fillStyle = GRASS; c.fillRect(x, y + 44, WW, WH - 44);
      tree(c, x + 20, y + 46, 0.6); tree(c, x + 62, y + 46, 0.6);
      fogBand(c, x - 10 + Math.sin(f) * 6, x + WW + 10, y + 18, 30, 0.8);
    } else if (k === 'dew') {
      c.fillStyle = '#cfe6c0'; c.fillRect(x, y, WW, WH);
      leaf(c, x + WW / 2, y + WH / 2, 0.9, -0.2);
      for (i = 0; i < 5; i++) drop(c, x + 22 + i * 10, y + 28 + (i % 2) * 6 - i * 1.5, 2.6 + (lit ? 0.6 * Math.sin(f * 3 + i) : 0));
    } else if (k === 'frost') {
      c.fillStyle = '#4a6a8a'; c.fillRect(x, y, WW, WH);
      var g = lit ? Math.min(1, 0.4 + (f % 4) / 3) : 1;
      crystal(c, x + 22, y + 22, 12 * g, 0.2); crystal(c, x + 58, y + 38, 14 * g, 0.7); crystal(c, x + 34, y + 48, 8 * g, 1.1);
    } else {
      c.fillStyle = '#b0c0d0'; c.fillRect(x, y, WW, WH);
      rimePost(c, x + 52, y + 4, y + WH, lit ? 10 + 12 * Math.min(1, (f % 4) / 3) : 18);
      wind(c, x + 6, y + 14);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-fogfrost', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef2f8'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { fog: 'hard to see through', dew: 'water on cool things', frost: 'ice from the air', rime: 'ice grown by the wind' };

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'fog' ? SKY : k === 'dew' ? '#cfe6c0' : k === 'frost' ? '#4a6a8a' : '#b0c0d0'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'fog') { c.fillStyle = GRASS; c.fillRect(x - 15, y + 6, 30, 10); fogBand(c, x - 15, x + 15, y - 6, 12, 0.9); }
    else if (k === 'dew') { leaf(c, x, y, 0.38, -0.3); drop(c, x - 4, y - 3, 3.4); drop(c, x + 6, y - 1, 2.4); }
    else if (k === 'frost') crystal(c, x, y, 10, 0.3);
    else { rimePost(c, x + 2, y - 14, y + 14, 12); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FogFrost = GG.dr.kit('fogfrost', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'fogfrost', pre: 'dx', per: PER_DAY, order: order, qs: QS, facts: GG.FOGFROST_FACTS, next: 'nextCard',
    intro: 'Water can come out of the air without falling as rain or snow. Fog hangs in the air, dew is drops on cool things, frost is ice crystals, and rime is rough ice built up by the wind.',
    q: 'Which is the card about?',
    run: 'Look closely\u2026', more: 'And a question about fog and frost:',
    at: 'the fog and frost board'
  });
  GG.tableBase(SET, { label: ['FOG AND FROST', 'fog and frost board'], prompt: ['Tap to look at water from the air', 'Tap to look at today\u2019s fog and frost cards'], spot: [252, -300, -1180, 14, true, 2], key: 'fogfrost', pre: 'dx', hint: 'Near here there is a fog and frost board. Is each card about fog, dew, frost or rime?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a frosty crystal on a dark pane. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#4a6a8a'; c.fillRect(-18, -46, 36, 30);
      crystal(c, -6, -32, 8, 0.2); crystal(c, 9, -26, 5, 0.8);
    }], draw: ['dx-stage', GG.dr.scene(SET, 'screen-fogfrost', BG, '#eef2f8', '#f6f8fc', '#eef2f8', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
