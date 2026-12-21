/* Guin's Garden - v1.152: Which instrument?

   A little weather station: a white box on legs with slatted sides, a
   rain gauge, and a tall mast with spinning cups and a wind vane. Each
   day three cards come up, one at a time, out of twelve: some ask what
   she would use to find something out (how warm the air is, how much rain
   fell in the night, whether there is wind enough for a kite, which way
   the wind is coming from), and some show one of the instruments up close.
   She picks the thermometer, the rain gauge, the anemometer or the wind
   vane. Then she watches it measure.

   Every fact was checked (December 2026):
   - Met Office (the UK's weather service), "How do we measure the
     weather?" (weather for kids): digital or alcohol thermometers are used
     now, not mercury, because mercury is dangerous; thermometers sit in a
     Stevenson screen, a white box with slats in it so air can flow
     through, giving the best measure of the temperature without getting
     too hot in direct sunlight; rain gauges are buckets with sharp edges
     that capture rain and feed it into a bottle; a weather vane points to
     the direction the wind is coming from; anemometers are placed 10 m
     above the ground; air pressure is measured with a barometer, and when
     it is high we can usually expect clear skies and light winds; count
     the seconds between the lightning and the thunder and divide by 3 for
     roughly how many kilometres away the storm is.
   - Met Office, "How we measure temperature": the thermometer is exposed
     in a Stevenson screen at a height of 1.25 m above the ground, with
     natural ventilation through its side louvres.
   - Met Office, "How we measure rainfall": a circular collector and a
     funnel feed the measuring part; an automatic gauge logs each 0.2 mm
     of rain.
   - Met Office, "What is frost?": an air frost is the air temperature
     being below the freezing point of water, at least a metre above the
     ground (the freezing point is 0 degrees Celsius, as on the ice art
     table).
   - Met Office, "How wind speeds are measured": in a cup anemometer the
     wind blows into the cups and the spindle rotates, and the rotation
     speed tracks the wind speed; wind direction is measured with a wind
     vane and reported as the direction the wind is coming from; both sit
     on an arm at the top of a 10-metre mast, ideally over level ground;
     the standard unit of wind speed is the knot.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.gauges = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'thermo', 'rain',
   'anemo' or 'vane'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the postcard rack */
  var WAIT = 2415;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var TOOLS = [
    { id: 'thermo', name: 'Thermometer' },
    { id: 'rain', name: 'Rain gauge' },
    { id: 'anemo', name: 'Anemometer' },
    { id: 'vane', name: 'Wind vane' }
  ];
  var CARDS = [
    { id: 'warm', tool: 'thermo', name: 'How warm?', ask: 'You want to know how warm the air is this afternoon.',
      says: 'Thermometer! A thermometer measures how warm the air is.' },
    { id: 'screen', tool: 'thermo', name: 'The white box', ask: 'A white box on legs, with slatted sides to let the air flow through, and an instrument kept inside it.',
      says: 'Thermometer! The box is a Stevenson screen. It keeps the thermometer out of the sunshine, 1.25 metres above the ground.' },
    { id: 'freeze', tool: 'thermo', name: 'Freezing?', ask: 'You want to know if the air has dropped below freezing tonight, so the pond might ice over.',
      says: 'Thermometer! A frost comes when the air is colder than the freezing point of water, 0 degrees Celsius, and a thermometer shows it.' },
    { id: 'night', tool: 'rain', name: 'Rain overnight', ask: 'You want to know how much rain fell in the night.',
      says: 'Rain gauge! It catches the rain in a funnel, so in the morning you can measure how much fell.' },
    { id: 'funnel', tool: 'rain', name: 'The funnel', ask: 'A funnel with a sharp rim, on top of a container standing in the grass.',
      says: 'Rain gauge! The funnel catches the rain and leads it into the container, to be measured.' },
    { id: 'wetter', tool: 'rain', name: 'Wetter today?', ask: 'You want to know whether today was wetter than yesterday.',
      says: 'Rain gauge! Measure the rain each day, and you can compare one day with the next.' },
    { id: 'kite', tool: 'anemo', name: 'Kite weather', ask: 'You want to know how strong the wind is, to see if there is enough for a kite.',
      says: 'Anemometer! It measures how fast the wind is blowing.' },
    { id: 'cups', tool: 'anemo', name: 'The spinning cups', ask: 'Three little cups on arms, spinning round on top of a tall pole.',
      says: 'Anemometer! The wind blows into the cups and spins them round: the faster they go, the faster the wind.' },
    { id: 'gale', tool: 'anemo', name: 'A stormy day', ask: 'You want to know how fast the wind is blowing in a storm.',
      says: 'Anemometer! The faster the wind, the faster its cups spin.' },
    { id: 'arrow', tool: 'vane', name: 'The arrow', ask: 'An arrow with a flat tail, on top of a pole, that swings round in the wind.',
      says: 'Wind vane! It turns to point to where the wind is coming from.' },
    { id: 'smoke', tool: 'vane', name: 'Which way?', ask: 'You want to know which way the wind is coming from today.',
      says: 'Wind vane! It points to the direction the wind is coming from.' },
    { id: 'north', tool: 'vane', name: 'North or south?', ask: 'You want to know if today\u2019s wind is a north wind or a south wind.',
      says: 'Wind vane! A north wind comes from the north, and the vane points that way.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'vane', q: 'Which way does a wind vane point?',
      opts: ['To where the wind is coming from', 'To where the wind is going', 'Always to the north, like a compass'], right: 0,
      why: 'A wind vane points to the direction the wind is coming from. Winds are named that way too: a north wind comes from the north.' },
    { id: 'slats', q: 'Why does the white box for thermometers have slatted sides?',
      opts: ['To let the air flow through', 'To keep the rain out completely', 'So you can see the thermometer from far away'], right: 0,
      why: 'The slats let air flow through the Stevenson screen, so the thermometer measures the air, without sitting in the hot sunshine.' },
    { id: 'anemo', q: 'What does an anemometer measure?',
      opts: ['How fast the wind is blowing', 'How much rain has fallen', 'How warm the air is'], right: 0,
      why: 'An anemometer measures wind speed: the faster the wind, the faster its cups spin round.' },
    { id: 'mast', q: 'Where does the Met Office put its anemometers?',
      opts: ['At the top of a 10-metre mast', 'Flat on the ground', 'Indoors, by a window'], right: 0,
      why: 'Anemometers and wind vanes sit on an arm at the top of a 10-metre mast, ideally over flat, open ground.' },
    { id: 'pressure', q: 'What does a barometer measure?',
      opts: ['Air pressure', 'How deep the snow is', 'How long the sun shines for, in a whole day'], right: 0,
      why: 'A barometer measures air pressure. When the pressure is high, we can usually expect clear skies and light winds.' },
    { id: 'mercury', q: 'Why are mercury thermometers not used any more?',
      opts: ['Mercury is dangerous', 'Mercury is too expensive to buy', 'Mercury only works in the summer'], right: 0,
      why: 'Mercury is dangerous, so digital or alcohol thermometers are used instead.' },
    { id: 'gauge', q: 'How does a rain gauge catch the rain?',
      opts: ['With a funnel that leads into a container', 'With a sponge that soaks it up', 'With a net stretched across the top'], right: 0,
      why: 'A rain gauge has a collector and a funnel, which lead the rain into something that measures it.' },
    { id: 'storm', q: 'You count 6 seconds between a flash of lightning and the thunder. Roughly how far away is the storm?',
      opts: ['About 2 kilometres', 'About 6 kilometres', 'About 18 kilometres'], right: 0,
      why: 'Count the seconds between the lightning and the thunder, and divide by 3: 6 seconds is about 2 kilometres.' }
  ];

  GG.GAUGES_FACTS = [
    'A thermometer measures how warm the air is. Weather stations keep it in a Stevenson screen: a white box with slatted sides, so air flows through it, 1.25 metres above the ground.',
    'Mercury thermometers are not used any more, because mercury is dangerous. Digital or alcohol thermometers are used instead.',
    'A rain gauge catches the rain with a collector and a funnel. An automatic one counts the rain 0.2 millimetres at a time.',
    'In a cup anemometer the wind blows into the cups and spins them round: the faster they turn, the faster the wind. Wind speed is measured in knots.',
    'A wind vane points to where the wind is coming from, and winds are named that way: a north wind blows from the north.',
    'The UK\u2019s Met Office puts its anemometers and wind vanes at the top of 10-metre masts, ideally over flat, open ground.',
    'A barometer measures air pressure. When the pressure is high, we can usually expect clear skies and light winds.',
    'To tell how far away a storm is, count the seconds between the lightning and the thunder, and divide by 3: that is roughly how many kilometres away it is.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function hz(a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function toolOf(id) { for (var i = 0; i < TOOLS.length; i++) if (TOOLS[i].id === id) return TOOLS[i]; return TOOLS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('gauges-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.tool === T.tool; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the instruments ---------- */
  function screenBox(c, x, y, s, open) {
    c.fillStyle = '#d8d8d0'; c.fillRect(x - 40 * s, y, 5 * s, 70 * s); c.fillRect(x + 35 * s, y, 5 * s, 70 * s);
    c.fillStyle = '#fafaf6'; c.fillRect(x - 46 * s, y - 70 * s, 92 * s, 72 * s);
    c.fillStyle = '#e8e8e0'; poly(c, [x - 52 * s, y - 70 * s, x, y - 92 * s, x + 52 * s, y - 70 * s]);
    c.strokeStyle = '#c8c8be'; c.lineWidth = 2 * s;
    for (var i = 0; i < 8; i++) { var yy = y - 64 * s + i * 8 * s; c.beginPath(); c.moveTo(x - 42 * s, yy); c.lineTo(x + 42 * s, yy + 4 * s); c.stroke(); }
    if (open) { c.fillStyle = '#3a3a3a'; c.fillRect(x - 36 * s, y - 62 * s, 72 * s, 56 * s); }
  }
  function thermometer(c, x, y, h, lvl) {
    c.fillStyle = '#ffffff'; c.strokeStyle = '#8a8a90'; c.lineWidth = 2;
    c.beginPath(); c.rect(x - 7, y - h, 14, h); c.fill(); c.stroke();
    c.fillStyle = '#ffffff'; ell(c, x, y + 8, 12, 12); c.beginPath(); c.arc(x, y + 8, 12, 0, TAU); c.stroke();
    c.fillStyle = '#d83a30'; ell(c, x, y + 8, 9, 9); c.fillRect(x - 3.5, y - lvl, 7, lvl + 6);
    c.fillStyle = '#5a5a60'; for (var i = 0; i < 9; i++) c.fillRect(x + 7, y - 14 - i * (h - 20) / 8, i % 2 ? 6 : 10, 2);
  }
  function rainGauge(c, x, y, s, fill) {
    c.fillStyle = '#5a7a4a'; ell(c, x, y + 4 * s, 40 * s, 8 * s);
    c.fillStyle = '#e8ecf0'; c.fillRect(x - 26 * s, y - 60 * s, 52 * s, 64 * s);
    c.fillStyle = 'rgba(80,150,220,0.75)'; c.fillRect(x - 22 * s, y - 4 * s - fill * 50 * s, 44 * s, fill * 50 * s);
    c.fillStyle = '#b8c4cc'; poly(c, [x - 34 * s, y - 72 * s, x + 34 * s, y - 72 * s, x + 6 * s, y - 56 * s, x - 6 * s, y - 56 * s]);
    c.fillStyle = '#8a98a2'; c.fillRect(x - 36 * s, y - 75 * s, 72 * s, 4 * s);
    c.strokeStyle = '#9aa4aa'; c.lineWidth = 1.5; for (var i = 0; i < 5; i++) { c.beginPath(); c.moveTo(x + 18 * s, y - 10 * s - i * 10 * s); c.lineTo(x + 26 * s, y - 10 * s - i * 10 * s); c.stroke(); }
  }
  function anemometer(c, x, y, s, ang) {
    c.fillStyle = '#7a7a80'; c.fillRect(x - 3 * s, y, 6 * s, 140 * s);
    c.strokeStyle = '#5a5a60'; c.lineWidth = 3 * s;
    for (var i = 0; i < 3; i++) {
      var a = ang + i * TAU / 3, ex = x + Math.cos(a) * 44 * s, ey = y + Math.sin(a) * 12 * s;
      c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey); c.stroke();
      var face = Math.sin(a);
      c.fillStyle = face > 0 ? '#e85a3a' : '#c8452a'; ell(c, ex, ey, 12 * s * (0.5 + 0.5 * Math.abs(Math.cos(a))) + 4 * s, 10 * s);
    }
    c.fillStyle = '#5a5a60'; ell(c, x, y, 6 * s, 4 * s);
  }
  function vane(c, x, y, s, ang) {
    c.fillStyle = '#7a7a80'; c.fillRect(x - 3 * s, y, 6 * s, 140 * s);
    c.save(); c.translate(x, y); c.scale(1, 0.5); c.rotate(ang);
    c.strokeStyle = '#3a3a40'; c.lineWidth = 4 * s; c.beginPath(); c.moveTo(-60 * s, 0); c.lineTo(60 * s, 0); c.stroke();
    c.fillStyle = '#3a3a40'; poly(c, [60 * s, 0, 40 * s, -14 * s, 40 * s, 14 * s]);
    c.fillStyle = '#4a4a50'; poly(c, [-60 * s, -22 * s, -36 * s, -6 * s, -36 * s, 6 * s, -60 * s, 22 * s]);
    c.restore();
    c.fillStyle = '#5a5a60'; ell(c, x, y, 6 * s, 5 * s);
  }
  function letters(c, x, y, r) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#3a3a28';
    c.fillText('N', x, y - r * 0.5); c.fillText('S', x, y + r * 0.5); c.fillText('E', x + r, y); c.fillText('W', x - r, y);
  }
  function sky(c, top, bot) { var g = c.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, top); g.addColorStop(1, bot); c.fillStyle = g; c.fillRect(0, 0, CW, CH); }
  function grass(c, y, col) { c.fillStyle = col || '#7ab84a'; c.fillRect(0, y, CW, CH - y); }
  function cloud(c, x, y, s, col) { c.fillStyle = col || '#ffffff'; ell(c, x, y, 50 * s, 22 * s); ell(c, x - 34 * s, y + 6 * s, 30 * s, 16 * s); ell(c, x + 36 * s, y + 6 * s, 32 * s, 16 * s); ell(c, x + 6 * s, y - 14 * s, 30 * s, 18 * s); }

  /* draws a card's scene; returns nothing to circle (the scenes ask the question themselves) */
  function scene(c, C, t) {
    var i;
    if (C.id === 'warm') {
      sky(c, '#7ec4f0', '#dff0fa'); grass(c, 300);
      c.fillStyle = '#ffd84a'; ell(c, 480, 90, 40, 40);
      c.strokeStyle = 'rgba(255,200,60,0.8)'; c.lineWidth = 4; for (i = 0; i < 10; i++) { var a = i * TAU / 10 + t * 0.3; c.beginPath(); c.moveTo(480 + Math.cos(a) * 52, 90 + Math.sin(a) * 52); c.lineTo(480 + Math.cos(a) * 70, 90 + Math.sin(a) * 70); c.stroke(); }
      c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 2; for (i = 0; i < 5; i++) { var hx = 80 + i * 70; c.beginPath(); c.moveTo(hx, 290); c.quadraticCurveTo(hx + 8, 276, hx, 262); c.quadraticCurveTo(hx - 8, 248, hx, 234); c.stroke(); }
    } else if (C.id === 'screen') {
      sky(c, '#8ccaf0', '#e4f2fa'); grass(c, 300);
      screenBox(c, 300, 230, 1.7, false);
    } else if (C.id === 'freeze') {
      sky(c, '#1c2a58', '#4a5a8a'); grass(c, 290, '#c8d8e4');
      c.fillStyle = '#f4f0d0'; ell(c, 470, 80, 26, 26); c.fillStyle = '#1c2a58'; ell(c, 482, 72, 22, 22);
      c.fillStyle = '#ffffff'; for (i = 0; i < 24; i++) ell(c, hz(i, 1) * CW, hz(i, 2) * 220, 1.4, 1.4);
      c.fillStyle = '#9ac4e0'; ell(c, 280, 340, 150, 34); c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 2; for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(180 + i * 60, 326); c.lineTo(210 + i * 60, 352); c.stroke(); }
    } else if (C.id === 'night') {
      sky(c, '#26305a', '#4a5478'); grass(c, 300, '#3a6a3a');
      cloud(c, 200, 90, 1.3, '#6a7290'); cloud(c, 420, 70, 1.1, '#5a6280');
      c.strokeStyle = 'rgba(170,200,240,0.7)'; c.lineWidth = 2; for (i = 0; i < 40; i++) { var rx = (hz(i, 3) * CW + t * 30) % CW, ry = (hz(i, 4) * 200 + t * 300) % 200 + 110; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 4, ry + 14); c.stroke(); }
    } else if (C.id === 'funnel') {
      sky(c, '#9cccee', '#e8f2f8'); grass(c, 300);
      rainGauge(c, 300, 310, 2.2, 0.15);
    } else if (C.id === 'wetter') {
      sky(c, '#8a9aaa', '#c8d0d8'); grass(c, 300, '#5a8a3a');
      cloud(c, 300, 80, 1.6, '#9aa2ae');
      c.fillStyle = '#7a9ab4'; ell(c, 220, 340, 80, 16); ell(c, 420, 350, 60, 12);
      c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 2; for (i = 0; i < 4; i++) { var rr = ((t * 30 + i * 12) % 40); c.beginPath(); c.ellipse(200 + i * 30, 340, rr, rr * 0.25, 0, 0, TAU); c.stroke(); }
      c.strokeStyle = 'rgba(200,215,235,0.8)'; for (i = 0; i < 30; i++) { var wx = (hz(i, 3) * CW + t * 20) % CW, wy = (hz(i, 4) * 180 + t * 280) % 180 + 120; c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx - 3, wy + 12); c.stroke(); }
    } else if (C.id === 'kite') {
      sky(c, '#7ec4f0', '#e0f0fa'); c.fillStyle = '#8acb5a'; c.beginPath(); c.moveTo(0, 330); c.quadraticCurveTo(300, 250, 600, 320); c.lineTo(600, 400); c.lineTo(0, 400); c.closePath(); c.fill();
      var kx = 380 + Math.sin(t * 1.5) * 20, ky = 120 + Math.cos(t * 1.2) * 10;
      c.fillStyle = '#e8484a'; poly(c, [kx, ky - 40, kx + 28, ky, kx, ky + 44, kx - 28, ky]);
      c.fillStyle = '#ffd84a'; poly(c, [kx, ky - 40, kx + 28, ky, kx, ky]);
      c.strokeStyle = '#5a5a5a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(kx, ky + 44); c.quadraticCurveTo(kx - 60, ky + 140, 180, 300); c.stroke();
      c.beginPath(); c.moveTo(kx, ky + 44); for (i = 1; i < 6; i++) c.lineTo(kx - 10 + (i % 2) * 20, ky + 44 + i * 14); c.stroke();
    } else if (C.id === 'cups') {
      sky(c, '#8ccaf0', '#e4f2fa'); grass(c, 330);
      anemometer(c, 300, 150, 2, t * 0.8);
    } else if (C.id === 'gale') {
      sky(c, '#4a5868', '#8a96a2'); grass(c, 310, '#4a7a3a');
      cloud(c, 160, 80, 1.4, '#5a6470'); cloud(c, 440, 100, 1.2, '#6a7480');
      for (i = 0; i < 3; i++) {
        var tx = 140 + i * 160, bend = 18 + Math.sin(t * 4 + i) * 6;
        c.fillStyle = '#6a4a2a'; poly(c, [tx - 6, 312, tx + 6, 312, tx + 6 + bend * 0.5, 240, tx - 2 + bend * 0.5, 240]);
        c.fillStyle = '#3a6a2a'; ell(c, tx + bend, 220, 40, 30, 0.3);
      }
      c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 3; for (i = 0; i < 5; i++) { var gx = (t * 200 + i * 130) % 700 - 60, gy = 150 + i * 30; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx + 50, gy); c.stroke(); }
    } else if (C.id === 'arrow') {
      sky(c, '#8ccaf0', '#e4f2fa'); grass(c, 330);
      vane(c, 300, 170, 1.8, Math.sin(t * 0.7) * 0.5);
    } else if (C.id === 'smoke') {
      sky(c, '#9ccef0', '#e8f4fa'); grass(c, 310);
      c.fillStyle = '#e8d8b8'; c.fillRect(180, 210, 200, 100); c.fillStyle = '#b8523a'; poly(c, [160, 214, 280, 140, 400, 214]);
      c.fillStyle = '#8a4a3a'; c.fillRect(330, 140, 22, 50);
      c.fillStyle = 'rgba(200,200,205,0.75)'; for (i = 0; i < 6; i++) { var sx = 341 + i * 30 + Math.sin(t * 2 + i) * 4, sy = 130 - i * 12; ell(c, sx, sy, 12 + i * 4, 9 + i * 3); }
      c.fillStyle = '#6a4a2a'; c.fillRect(203, 260, 30, 50); c.fillStyle = '#a8d0e8'; c.fillRect(280, 240, 40, 30);
    } else if (C.id === 'north') {
      sky(c, '#9ccef0', '#e8f4fa'); grass(c, 290);
      c.fillStyle = '#d8c8a0'; ell(c, 300, 340, 120, 40);
      c.strokeStyle = '#8a7a5a'; c.lineWidth = 3; c.beginPath(); c.moveTo(300, 304); c.lineTo(300, 376); c.moveTo(186, 340); c.lineTo(414, 340); c.stroke();
      c.fillStyle = '#3a3a28'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('N', 300, 296); c.fillText('S', 300, 388); c.fillText('W', 172, 340); c.fillText('E', 428, 340);
      c.fillStyle = '#e8b84a'; for (i = 0; i < 6; i++) { var lx = (hz(i, 6) * CW + t * 40) % CW, ly = 120 + hz(i, 7) * 120; ell(c, lx, ly, 8, 4, t + i); }
    }
  }
  /* the right instrument at work, once she has answered */
  function effect(c, C, f, t) {
    var k = ease(f / 0.4), i;
    c.save(); c.globalAlpha = k;
    c.fillStyle = 'rgba(255,255,255,0.88)'; c.fillRect(420, 64, 170, 270);
    c.restore();
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    if (C.tool === 'thermo') {
      var lvl = C.id === 'freeze' ? 40 + 30 * (1 - ease(f)) : 60 + 120 * ease(f);
      thermometer(c, 505, 300, 210, lvl);
      if (C.id === 'freeze') { c.strokeStyle = '#3a78c8'; c.lineWidth = 2; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(470, 300 - 56); c.lineTo(540, 300 - 56); c.stroke(); c.setLineDash([]); c.fillStyle = '#3a78c8'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('0\u00b0C', 544, 300 - 56); }
    } else if (C.tool === 'rain') {
      rainGauge(c, 505, 318, 1.3, 0.1 + 0.7 * ease(f));
      c.strokeStyle = 'rgba(60,130,210,0.9)'; c.lineWidth = 2; for (i = 0; i < 8; i++) { var dy = (t * 160 + i * 30) % 150 + 90, dx = 485 + (i % 4) * 12; c.beginPath(); c.moveTo(dx, dy); c.lineTo(dx - 2, dy + 10); c.stroke(); }
    } else if (C.tool === 'anemo') {
      anemometer(c, 505, 150, 1.2, t * (C.id === 'gale' ? 9 : C.id === 'kite' ? 5 : 3));
    } else if (C.tool === 'vane') {
      var tgt = -Math.PI / 2, ang = C.id === 'smoke' ? Math.PI : tgt;
      vane(c, 505, 160, 1.1, ang * ease(f / 0.6) + Math.sin(t * 6) * 0.06 * (1 - ease(f)));
      c.strokeStyle = 'rgba(40,110,200,0.85)'; c.lineWidth = 3; c.lineCap = 'round';
      for (i = 0; i < 3; i++) {
        if (C.id === 'smoke') { var wx = 430 + ((t * 60 + i * 40) % 120), wy = 100 + i * 20; c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + 30, wy); c.lineTo(wx + 22, wy - 6); c.moveTo(wx + 30, wy); c.lineTo(wx + 22, wy + 6); c.stroke(); }
        else { var vx = 470 + i * 34, vy = 84 + ((t * 50 + i * 20) % 60); c.beginPath(); c.moveTo(vx, vy); c.lineTo(vx, vy + 26); c.lineTo(vx - 6, vy + 18); c.moveTo(vx, vy + 26); c.lineTo(vx + 6, vy + 18); c.stroke(); }
      }
      c.lineCap = 'butt';
      c.fillStyle = '#3a3a28'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(C.id === 'smoke' ? 'From the west' : 'From the north', 505, 318);
    }
    c.restore();
  }
  function label(c, text, x, y) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(text).width + 16;
    c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }

  /* ------------------------------------------------------------------ */
  var GS = GG.Gauges = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, gauges: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, TOOLS: TOOLS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 79, 1180, -300, 5, true, 2); },
    labelOf: function () { return ['MEASURE', 'weather station']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the weather station' : 'Tap to look at today\u2019s weather station';
    },

    /* ---------- in the world ---------- */
    /* a little white box on legs, a rain gauge and a mast with cups. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 50;
      cv.width = 52 * S; cv.height = 54 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        /* the white box on legs */
        c.fillStyle = '#c8c8c0'; c.fillRect(-19, -10, 2, 12); c.fillRect(-5, -10, 2, 12);
        c.fillStyle = '#fafaf6'; c.fillRect(-21, -24, 20, 15); c.fillStyle = '#e4e4dc'; poly(c, [-23, -24, -11, -29, 1, -24]);
        c.strokeStyle = '#cfcfc6'; c.lineWidth = 0.7; for (var i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-20, -21 + i * 3); c.lineTo(-2, -20 + i * 3); c.stroke(); }
        /* the rain gauge */
        c.fillStyle = '#e8ecf0'; c.fillRect(3, -6, 7, 8); c.fillStyle = '#8a98a2'; c.fillRect(2, -8, 9, 2);
        /* the mast, with cups and a vane */
        c.fillStyle = '#7a7a80'; c.fillRect(16, -46, 2, 48);
        c.strokeStyle = '#5a5a60'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(11, -46); c.lineTo(23, -46); c.stroke();
        c.fillStyle = '#e85a3a'; ell(c, 11, -46, 2, 1.6); ell(c, 23, -46, 2, 1.6); ell(c, 17, -44, 2, 1.6);
        c.fillStyle = '#3a3a40'; c.fillRect(10, -38, 14, 1.2); poly(c, [24, -37.4, 21, -39.5, 21, -35.3]); poly(c, [10, -40, 13, -37.4, 10, -35]);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('wx-stage');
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
      scene(c, C, play ? t : tt);
      if (play) effect(c, C, f, t);
      else { c.fillStyle = '#e09a10'; c.font = '800 48px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 546, 96); }
      c.restore();
      if (t >= RUN) {
        var ok = G[C.id] === C.tool;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(toolOf(C.tool).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      if (play && f > 0.3) label(c, C.name, 220, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === C ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.tool; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(GS, {
    key: 'gauges', pre: 'wx', per: PER_DAY, order: order, qs: QS, facts: GG.GAUGES_FACTS, next: 'nextCard',
    right: function (T) { return T.tool; },
    choices: function () { return TOOLS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'A weather station measures the weather with a different instrument for each thing. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which instrument?';
    },
    run: 'Watch it measure\u2026', more: 'And a question about measuring the weather:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the weather station: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(GS, { key: 'gauges', pre: 'wx', hint: 'Near here there is a weather station. Which instrument measures what?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
