/* Guin's Garden - v1.309: Filament, fluorescent, neon or LED?

   A lamp board: on the left of the card, a picture about one of four
   kinds of electric lamp, like a wire glowing hot in a glass bulb, a
   fluorescent tube bent into a spiral, a crimson glow in a tube or a
   little hut lit by the Sun's power; on the right, a dark shelf with the
   four lamps standing on it, all switched off. Each day three cards come
   up, one at a time, out of twelve, and she says which lamp the card is
   about: a filament bulb, a fluorescent lamp, a neon sign or an LED. Then
   that lamp lights up and glows. The circuit and brightness boards light
   bulbs, but no table tells the kinds of lamp apart.
   Every fact was checked (December 2026):
   - U.S. Department of Energy, "The History of the Light Bulb" (2013):
     Joseph Swan patented his light bulb in England; Edison's team tried
     carbon, then platinum, then carbon again; bamboo filaments gave up to
     1,200 hours; tungsten filament bulbs lasted longer and were brighter
     than carbon ones; phosphors absorb ultraviolet light and turn it into
     white light; fluorescent lamps were shown at the 1939 New York
     World's Fair; in 1976 Edward Hammer at General Electric bent the
     fluorescent tube into a spiral, making the first compact fluorescent
     light (CFL).
   - Smithsonian, "Edison light bulb, 1879": the carbon-filament bulb, shown
     on New Year's Eve 1879 at Edison's lab in Menlo Park, New Jersey; the
     current heats the filament until it glows.
   - ENERGY STAR, "Learn about CFLs": a current is driven through a tube of
     argon and a little mercury vapour, making invisible ultraviolet light
     that makes a fluorescent coating (phosphor) glow; CFLs use about 70%
     less energy than incandescent bulbs.
   - ENERGY STAR, "Learn about LED lighting": LED stands for light emitting
     diode; a current through a microchip lights the tiny LEDs;
     incandescent bulbs release 90% of their energy as heat.
   - Los Alamos National Laboratory, periodic table, "Neon": discovered by
     Ramsay and Travers in 1898; from the Greek neos, new; glows reddish
     orange in a discharge tube; most used in advertising signs.
   - Science History Institute, "A blaze of crimson light: the story of
     neon": Travers's "blaze of crimson light" in 1898; Georges Claude's
     first neon advertising sign, in a Paris barbershop in 1912; the first
     neon signs in the United States, two orange signs in 1923 on a
     Los Angeles showroom, caused traffic jams; sign makers bent glass
     tubes by hand over a burner; gas mixtures and tinted or coated tubes
     gave more than 40 colours.
   - American Physical Society, APS News, "December 1910: Neon lights debut
     at Paris Motor Show": Claude displayed his neon tubes in December
     1910 at the Paris Motor Show.
   - Nobel Prize in Physics 2014, press release: Isamu Akasaki, Hiroshi
     Amano and Shuji Nakamura, for efficient blue LEDs; red and green
     diodes had been around a long time, but without blue light white
     lamps could not be made; LEDs last up to 100,000 hours, against 1,000
     for incandescent bulbs and 10,000 for fluorescent lights; they need so
     little power that cheap local solar power can run them, for people
     with no electricity grid.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.lamps = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,22,30,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7125;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'fil', name: 'Filament bulb', short: 'Filament', secret: 'Glowing hot wire' },
    { id: 'flu', name: 'Fluorescent', short: 'Fluorescent', secret: 'Glowing coating' },
    { id: 'neon', name: 'Neon sign', short: 'Neon', secret: 'Glowing gas' },
    { id: 'led', name: 'LED', short: 'LED', secret: 'Glowing chip' }
  ];
  var CARDS = [
    { id: 'hotwire', k: 'fil', name: 'Heated till it glows', ask: 'An electric current heats a thin wire inside the glass until the wire glows.',
      says: 'Filament bulb! The current heats a thin wire, the filament, until it glows.' },
    { id: 'menlo', k: 'fil', name: 'New Year\u2019s Eve 1879', ask: 'On New Year\u2019s Eve 1879, Thomas Edison showed off this kind of lamp at his lab in Menlo Park, New Jersey.',
      says: 'Filament bulb! Edison showed his carbon-filament bulbs at Menlo Park on New Year\u2019s Eve 1879.' },
    { id: 'heat', k: 'fil', name: 'Nine tenths heat', ask: 'About nine tenths of the energy going into it comes out as heat, not light.',
      says: 'Filament bulb! It gives off about 90% of its energy as heat.' },
    { id: 'uv', k: 'flu', name: 'Invisible to white', ask: 'Electricity makes invisible ultraviolet light inside it, and a coating on the glass turns that into light we can see.',
      says: 'Fluorescent! Ultraviolet light makes the coating inside, called phosphor, glow.' },
    { id: 'spiral', k: 'flu', name: 'Bent into a spiral', ask: 'In 1976, an engineer at General Electric bent its long glass tube into a spiral shape.',
      says: 'Fluorescent! Bent into a spiral, it became the first compact fluorescent lamp.' },
    { id: 'fair', k: 'flu', name: 'At the 1939 fair', ask: 'At the 1939 New York World\u2019s Fair, lighting companies showed off these long, glowing tubes.',
      says: 'Fluorescent! Fluorescent lamps were shown at the 1939 New York World\u2019s Fair.' },
    { id: 'crimson', k: 'neon', name: 'Crimson in a tube', ask: 'In 1898, two chemists saw a blaze of crimson light from a tube of a gas they had just found.',
      says: 'Neon sign! Neon was found in 1898, glowing crimson in a tube.' },
    { id: 'paris', k: 'neon', name: 'Paris, 1910', ask: 'Its glowing glass tubes were first shown to the world at the Paris Motor Show, in December 1910.',
      says: 'Neon sign! Georges Claude showed his neon tubes in Paris in 1910.' },
    { id: 'jams', k: 'neon', name: 'Traffic jams in 1923', ask: 'In 1923, two glowing orange signs on a car showroom in Los Angeles caused traffic jams.',
      says: 'Neon sign! The first neon signs in the USA, in Los Angeles, caused traffic jams.' },
    { id: 'blue', k: 'led', name: 'The blue was missing', ask: 'Red and green ones had been around for years, but a white lamp needed a blue one too.',
      says: 'LED! Blue LEDs, which won the 2014 Nobel Prize in Physics, made white LED lamps possible.' },
    { id: 'long', k: 'led', name: 'Up to 100,000 hours', ask: 'It can last up to 100,000 hours, a hundred times as long as a bulb with a glowing wire.',
      says: 'LED! LEDs can last up to 100,000 hours.' },
    { id: 'nogrid', k: 'led', name: 'No grid needed', ask: 'It needs so little power that cheap solar power can light it, in homes far from any electricity grid.',
      says: 'LED! LED lamps need so little power that cheap solar power can run them.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'glow', q: 'What makes a filament bulb glow?',
      opts: ['A thin wire, heated by the current', 'A glowing gas', 'Sunlight stored in the glass'], right: 0,
      why: 'The current heats the thin wire, the filament, until it glows.' },
    { id: 'coat', q: 'In a fluorescent lamp, what does the coating inside the glass do?',
      opts: ['Turns invisible ultraviolet light into light we can see', 'Keeps the glass from getting dusty', 'Makes a buzzing sound'], right: 0,
      why: 'Electricity makes invisible ultraviolet light in the tube, and the coating, called phosphor, turns it into light we can see.' },
    { id: 'colour', q: 'What colour does neon gas glow in a tube?',
      opts: ['Reddish orange', 'Pale blue like the sky', 'Bright green'], right: 0,
      why: 'In a tube, neon glows reddish orange. Other gases and coloured or coated tubes give other colours.' },
    { id: 'nobel', q: 'Which invention won the 2014 Nobel Prize in Physics?',
      opts: ['Efficient blue LEDs', 'The first ever telephone', 'A candle that never goes out'], right: 0,
      why: 'Isamu Akasaki, Hiroshi Amano and Shuji Nakamura won it for blue LEDs, which made bright white LED lamps possible.' },
    { id: 'heat', q: 'Most of the energy going into a filament bulb comes out as what?',
      opts: ['Heat', 'Sound', 'Magnetism'], right: 0,
      why: 'A filament bulb gives off about 90% of its energy as heat.' },
    { id: 'paris', q: 'Where were neon lights first shown, in 1910?',
      opts: ['At the Paris Motor Show', 'On a ship at sea', 'At the North Pole'], right: 0,
      why: 'Georges Claude showed his neon tubes at the Paris Motor Show in December 1910.' },
    { id: 'long', q: 'About how long can an LED last?',
      opts: ['Up to 100,000 hours', 'Only an hour before it burns out', 'About a day'], right: 0,
      why: 'LEDs can last up to 100,000 hours, against about 1,000 for a filament bulb.' },
    { id: 'edison', q: 'Who showed off his carbon-filament bulbs at Menlo Park on New Year\u2019s Eve 1879?',
      opts: ['Thomas Edison', 'Isaac Newton', 'Charles Darwin'], right: 0,
      why: 'Thomas Edison showed his bulbs at his lab in Menlo Park, New Jersey, on New Year\u2019s Eve 1879.' }
  ];
  GG.LAMP_FACTS = [
    'In a filament bulb, an electric current heats a thin wire, the filament, until it glows. A filament bulb gives off about 90% of its energy as heat.',
    'Thomas Edison showed his carbon-filament bulbs at his lab in Menlo Park, New Jersey, on New Year\u2019s Eve 1879. In England, Joseph Swan patented a light bulb too.',
    'Edison\u2019s bulbs with carbon made from bamboo could last up to 1,200 hours. Later bulbs with a wire of tungsten lasted longer and shone brighter.',
    'In a fluorescent lamp, electricity flows through a gas with a little mercury in it, making invisible ultraviolet light. A coating inside the glass, called phosphor, turns it into light we can see.',
    'In 1976 Edward Hammer, an engineer at General Electric, bent a fluorescent tube into a spiral, making the first compact fluorescent lamp. Compact fluorescent lamps use about 70% less energy than filament bulbs.',
    'Neon was found in 1898 by William Ramsay and Morris Travers. Its name comes from neos, the Greek word for new, and in a tube it glows reddish orange.',
    'Georges Claude showed his neon tubes at the Paris Motor Show in December 1910, and put up the first neon sign, in a Paris barbershop, in 1912. The first neon signs in the USA, in Los Angeles in 1923, caused traffic jams.',
    'Neon sign makers heat glass tubes over a flame and bend them by hand into letters and shapes. Changing the gas and colouring or coating the tubes gives more than 40 colours.',
    'LED stands for light-emitting diode. Red and green LEDs were around for a long time, but a white LED lamp needed a blue one too. Isamu Akasaki, Hiroshi Amano and Shuji Nakamura won the 2014 Nobel Prize in Physics for efficient blue LEDs.',
    'LEDs can last up to 100,000 hours, against about 10,000 for fluorescent lamps and 1,000 for filament bulbs. They need so little power that cheap solar power can run them.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var GLOW = { fil: '255,214,120', flu: '226,240,255', neon: '255,96,56', led: '236,244,255' };
  function halo(c, x, y, r, rgb, a) {
    var g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)');
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  /* a screw cap, its bottom at y */
  function cap(c, x, y, w, h) {
    c.fillStyle = '#9aa0a8'; c.fillRect(x - w / 2, y - h, w, h);
    nib(c, '#6a7078', Math.max(1, h / 8));
    for (var i = 1; i < 4; i++) sline(c, x - w / 2, y - h + i * h / 4, x + w / 2, y - h + i * h / 4 + h / 10);
    c.fillStyle = '#303438'; c.beginPath(); c.moveTo(x - w / 3, y); c.lineTo(x + w / 3, y); c.lineTo(x + w / 6, y + h / 4); c.lineTo(x - w / 6, y + h / 4); c.closePath(); c.fill();
  }
  /* one lamp of kind k, standing with its foot at (x, y), s times its size; on: lit */
  function lamp(c, k, x, y, s, on, t) {
    var i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'fil') {
      var by = y - 50 * s;
      if (on) halo(c, x, by, 46 * s, GLOW.fil, 0.55);
      cap(c, x, y - 4 * s, 16 * s, 14 * s);
      c.fillStyle = on ? 'rgba(255,236,170,0.5)' : 'rgba(210,222,236,0.2)';
      c.beginPath(); c.moveTo(x - 8 * s, y - 18 * s); c.quadraticCurveTo(x - 9 * s, y - 30 * s, x - 17 * s, by + 8 * s);
      c.arc(x, by, 20 * s, Math.PI * 0.78, Math.PI * 2.22); c.quadraticCurveTo(x + 9 * s, y - 30 * s, x + 8 * s, y - 18 * s); c.closePath(); c.fill();
      nib(c, on ? '#fff0c0' : '#a8b4c4', 1.5 * s); c.stroke();
      nib(c, '#8a8a8a', 1 * s); sline(c, x - 3 * s, y - 18 * s, x - 7 * s, by); sline(c, x + 3 * s, y - 18 * s, x + 7 * s, by);
      nib(c, on ? '#fff4b0' : '#6a625a', (on ? 2.2 : 1.6) * s);
      c.beginPath(); c.moveTo(x - 7 * s, by);
      for (i = 1; i <= 8; i++) c.lineTo(x - 7 * s + i * 1.75 * s, by + (i % 2 ? -3 : 3) * s);
      c.stroke();
    } else if (k === 'flu') {
      var top = y - 86 * s, bot = y - 8 * s;
      if (on) { halo(c, x, (top + bot) / 2, 40 * s, GLOW.flu, 0.45); c.fillStyle = 'rgba(' + GLOW.flu + ',0.35)'; c.fillRect(x - 12 * s, top, 24 * s, bot - top); }
      c.fillStyle = on ? '#f6fbff' : '#c8ccd4'; c.fillRect(x - 5 * s, top, 10 * s, bot - top);
      nib(c, on ? '#ffffff' : '#9aa0aa', 1 * s); c.strokeRect(x - 5 * s, top, 10 * s, bot - top);
      c.fillStyle = '#8a9098'; c.fillRect(x - 6 * s, top - 6 * s, 12 * s, 7 * s); c.fillRect(x - 6 * s, bot - 1 * s, 12 * s, 7 * s);
      nib(c, '#6a7078', 1.2 * s); sline(c, x - 2.5 * s, top - 6 * s, x - 2.5 * s, top - 10 * s); sline(c, x + 2.5 * s, top - 6 * s, x + 2.5 * s, top - 10 * s);
      sline(c, x - 2.5 * s, y - 2 * s, x - 2.5 * s, y); sline(c, x + 2.5 * s, y - 2 * s, x + 2.5 * s, y);
    } else if (k === 'neon') {
      /* a tube bent into a heart, in a little frame on two legs */
      var hy = y - 50 * s;
      var P = function () {
        c.beginPath(); c.moveTo(x, hy + 10 * s);
        c.bezierCurveTo(x - 17 * s, hy - 1 * s, x - 11 * s, hy - 17 * s, x, hy - 7 * s);
        c.bezierCurveTo(x + 11 * s, hy - 17 * s, x + 17 * s, hy - 1 * s, x, hy + 10 * s);
      };
      nib(c, '#505864', 2 * s); sline(c, x - 12 * s, hy + 16 * s, x - 14 * s, y); sline(c, x + 12 * s, hy + 16 * s, x + 14 * s, y);
      if (on) halo(c, x, hy, 44 * s, GLOW.neon, 0.4);
      c.fillStyle = on ? 'rgba(40,24,28,0.85)' : '#20242c'; c.fillRect(x - 18 * s, hy - 18 * s, 36 * s, 34 * s);
      nib(c, '#5a6270', 1.5 * s); c.strokeRect(x - 18 * s, hy - 18 * s, 36 * s, 34 * s);
      if (on) {
        P(); nib(c, 'rgba(255,90,50,0.45)', 8 * s); c.stroke();
        P(); nib(c, '#ff7a4a', 3.5 * s); c.stroke();
        P(); nib(c, '#ffd0b0', 1.3 * s); c.stroke();
      } else { P(); nib(c, '#8a7a78', 3.5 * s); c.stroke(); P(); nib(c, '#a89a96', 1.1 * s); c.stroke(); }
    } else {
      /* a little LED: a clear dome on a rim, with two legs */
      var ly = y - 16 * s;
      if (on) halo(c, x, ly - 14 * s, 36 * s, GLOW.led, 0.6);
      nib(c, '#a0a6ae', 1.4 * s); sline(c, x - 3 * s, ly, x - 3 * s, y); sline(c, x + 3 * s, ly, x + 3 * s, y - 3 * s);
      c.fillStyle = on ? 'rgba(246,250,255,0.9)' : 'rgba(200,208,220,0.45)';
      c.fillRect(x - 10 * s, ly - 3 * s, 20 * s, 3 * s);
      c.beginPath(); c.moveTo(x - 8 * s, ly - 3 * s); c.lineTo(x - 8 * s, ly - 18 * s); c.arc(x, ly - 18 * s, 8 * s, Math.PI, 0); c.lineTo(x + 8 * s, ly - 3 * s); c.closePath(); c.fill();
      nib(c, on ? '#ffffff' : '#9aa2ae', 1 * s); c.stroke();
      c.fillStyle = on ? '#ffffff' : '#505660'; c.fillRect(x - 2.5 * s, ly - 13 * s, 5 * s, 4 * s);
      if (on) { c.fillStyle = '#ffffff'; circ(c, x, ly - 11 * s, 3 * s); }
    }
  }
  function stars(c, n, seed, y1) {
    c.fillStyle = '#e8ecf8';
    for (var i = 0; i < n; i++) { var a = (seed * 9301 + i * 49297) % 233280 / 233280, b = (seed * 4096 + i * 2731) % 1000 / 1000; c.fillRect(22 + a * 176, 58 + b * (y1 - 58), 2, 2); }
  }
  /* an old car of a hundred years ago: tall, open, with big spoked wheels */
  function car(c, x, y, s, col) {
    var i, w;
    c.fillStyle = col;
    c.fillRect(x - 14 * s, y - 15 * s, 30 * s, 7 * s);
    c.fillRect(x + 6 * s, y - 20 * s, 10 * s, 6 * s);
    c.fillRect(x - 14 * s, y - 22 * s, 9 * s, 8 * s);
    c.fillStyle = '#2a1a12'; c.fillRect(x - 13 * s, y - 27 * s, 7 * s, 6 * s);
    nib(c, '#202020', 1.2 * s); sline(c, x - 2 * s, y - 15 * s, x + 2 * s, y - 24 * s); sline(c, x, y - 25 * s, x + 4 * s, y - 23 * s);
    c.fillStyle = '#e8d890'; circ(c, x + 17 * s, y - 17 * s, 1.8 * s);
    for (w = -1; w <= 1; w += 2) {
      var wx = x + w * 10 * s + 1 * s, wy = y - 6 * s;
      nib(c, '#141414', 2 * s); c.beginPath(); c.arc(wx, wy, 6 * s, 0, TAU); c.stroke();
      nib(c, '#8a8a8a', 0.7 * s); for (i = 0; i < 6; i++) sline(c, wx, wy, wx + Math.cos(i * TAU / 6) * 5.5 * s, wy + Math.sin(i * TAU / 6) * 5.5 * s);
    }
  }
  function person(c, x, y, s, col) { c.fillStyle = col; circ(c, x, y - 22 * s, 4 * s); c.fillRect(x - 4 * s, y - 18 * s, 8 * s, 18 * s); }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { hotwire: '#1a1a24', menlo: '#101830', heat: '#241612', uv: '#20202c', spiral: '#1c2230', fair: '#121a30',
    crimson: '#16121a', paris: '#1a1418', jams: '#121624', blue: '#101218', long: '#14161e', nogrid: '#0e1428' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, j, x, y;
    if (id === 'hotwire') {
      lamp(c, 'fil', 110, 286, 3.1, true, 0);
    } else if (id === 'menlo') {
      stars(c, 30, 3, 170);
      c.fillStyle = '#e4ecf4'; c.fillRect(18, 248, 184, 54);
      c.fillStyle = '#7a5a3a'; c.fillRect(46, 176, 128, 74);
      c.fillStyle = '#5a3e26'; c.beginPath(); c.moveTo(40, 178); c.lineTo(110, 148); c.lineTo(180, 178); c.closePath(); c.fill();
      for (i = 0; i < 5; i++) for (j = 0; j < 2; j++) { halo(c, 60 + i * 25, 192 + j * 30, 14, GLOW.fil, 0.5); c.fillStyle = '#ffe08a'; c.fillRect(54 + i * 25, 184 + j * 30, 12, 16); }
      c.fillStyle = '#3a2a1a'; c.fillRect(102, 226, 16, 24);
      for (i = 0; i < 2; i++) {
        x = i ? 190 : 28;
        nib(c, '#2a2a2a', 3); sline(c, x, 250, x, 150);
        lamp(c, 'fil', x, 150, 0.55, true, 0);
      }
      for (i = 0; i < 7; i++) person(c, 40 + i * 24, 278, 0.9, '#1a1e2a');
    } else if (id === 'heat') {
      lamp(c, 'fil', 92, 290, 2.3, true, 0);
      nib(c, 'rgba(255,110,50,0.85)', 4);
      for (i = 0; i < 6; i++) {
        var a = -Math.PI * 0.95 + i * Math.PI * 0.38, r0 = 62, r1 = 92;
        x = 92 + Math.cos(a) * r0; y = 175 + Math.sin(a) * r0;
        c.beginPath(); c.moveTo(x, y);
        for (j = 1; j <= 6; j++) { var rr = r0 + (r1 - r0) * j / 6, w = (j % 2 ? 6 : -6); c.lineTo(92 + Math.cos(a) * rr - Math.sin(a) * w, 175 + Math.sin(a) * rr + Math.cos(a) * w); }
        c.stroke();
      }
      /* a thermometer, nearly full */
      rect(c, '#e8e8ee', 176, 96, 14, 150); c.fillStyle = '#e8e8ee'; circ(c, 183, 252, 12);
      c.fillStyle = '#e03a2a'; c.fillRect(180, 112, 6, 140); circ(c, 183, 252, 8);
      nib(c, '#808090', 1.5); for (i = 0; i < 7; i++) sline(c, 176, 110 + i * 20, 182, 110 + i * 20);
    } else if (id === 'uv') {
      /* a slice along a tube: the glass, its white coating glowing, and the gas inside */
      c.fillStyle = 'rgba(255,250,225,0.22)'; c.fillRect(34, 104, 152, 152);
      nib(c, 'rgba(255,250,220,0.85)', 3);
      for (i = 0; i < 6; i++) { x = 44 + i * 26; sline(c, x, 122, x - 4, 100); sline(c, x, 238, x - 4, 260); }
      c.fillStyle = '#d8dce6'; c.fillRect(34, 130, 152, 100);
      c.fillStyle = '#ffffff'; c.fillRect(34, 132, 152, 8); c.fillRect(34, 220, 152, 8);
      c.fillStyle = '#2a2a3a'; c.fillRect(34, 140, 152, 80);
      c.fillStyle = '#9aa0b4'; for (i = 0; i < 12; i++) circ(c, 44 + (i * 37) % 134, 152 + (i * 23) % 58, 3);
      c.setLineDash([5, 5]); nib(c, '#b070ff', 2.5);
      for (i = 0; i < 4; i++) { x = 56 + i * 34; sline(c, x, 182, x - 10, 144); sline(c, x + 8, 182, x + 18, 216); }
      c.setLineDash([]);
      c.fillStyle = '#b070ff'; for (i = 0; i < 4; i++) circ(c, 60 + i * 34, 182, 4);
      /* metal end caps with their pins */
      c.fillStyle = '#8a9098'; c.fillRect(20, 126, 16, 108); c.fillRect(184, 126, 16, 108);
      nib(c, '#6a7078', 3); sline(c, 20, 166, 12, 166); sline(c, 20, 194, 12, 194); sline(c, 200, 166, 208, 166); sline(c, 200, 194, 208, 194);
    } else if (id === 'spiral') {
      halo(c, 110, 140, 90, GLOW.flu, 0.4);
      c.fillStyle = '#eef0f2'; c.fillRect(84, 206, 52, 34);
      nib(c, '#c0c4ca', 1.5); c.strokeRect(84, 206, 52, 34);
      cap(c, 110, 280, 32, 36);
      for (i = 0; i < 5; i++) {
        y = 196 - i * 26;
        nib(c, '#c8d4e4', 13); c.beginPath(); c.ellipse(110, y, 34, 11, 0, Math.PI * 1.02, Math.PI * 1.98); c.stroke();
        nib(c, '#fbfdff', 11); c.beginPath(); c.ellipse(110, y - 4, 34, 11, 0, Math.PI * 0.02, Math.PI * 0.98); c.stroke();
      }
      nib(c, '#fbfdff', 11); c.beginPath(); c.ellipse(110, 70, 22, 8, 0, 0, Math.PI); c.stroke();
    } else if (id === 'fair') {
      stars(c, 18, 7, 130);
      c.fillStyle = '#e8ecf2'; c.beginPath(); c.moveTo(150, 66); c.lineTo(160, 232); c.lineTo(140, 232); c.closePath(); c.fill();
      c.fillStyle = '#f2f4f8'; circ(c, 82, 186, 50);
      c.fillStyle = '#2a3048'; c.fillRect(18, 228, 184, 74);
      for (i = 0; i < 3; i++) { y = 242 + i * 14; c.fillStyle = 'rgba(' + GLOW.flu + ',0.35)'; c.fillRect(28, y - 4, 164, 10); c.fillStyle = '#f6fbff'; c.fillRect(30, y - 1, 74, 4); c.fillRect(116, y - 1, 74, 4); }
      for (i = 0; i < 9; i++) person(c, 26 + i * 21, 304, 0.9, '#0c1020');
    } else if (id === 'crimson') {
      c.fillStyle = '#5a3a24'; c.fillRect(18, 246, 184, 56);
      nib(c, '#7a7a80', 3); sline(c, 52, 246, 52, 170); sline(c, 168, 246, 168, 170);
      halo(c, 110, 166, 96, '255,40,60', 0.55);
      c.fillStyle = 'rgba(255,90,100,0.6)'; c.fillRect(46, 156, 128, 20);
      c.fillStyle = '#ff3a4a'; c.fillRect(56, 162, 108, 8);
      c.fillStyle = '#ffd0d4'; c.fillRect(60, 165, 100, 2);
      nib(c, '#c8ccd4', 2); c.strokeRect(46, 156, 128, 20);
      nib(c, '#c08040', 2); c.beginPath(); c.moveTo(42, 166); c.quadraticCurveTo(26, 210, 74, 232); c.stroke(); c.beginPath(); c.moveTo(178, 166); c.quadraticCurveTo(196, 210, 140, 232); c.stroke();
      rect(c, '#2a2a30', 70, 222, 80, 24); c.fillStyle = '#c08040'; c.fillRect(84, 230, 52, 8);
    } else if (id === 'paris') {
      c.fillStyle = '#2a2026'; c.fillRect(18, 54, 184, 70);
      for (j = 0; j < 2; j++) { y = 82 + j * 28; c.fillStyle = 'rgba(255,90,50,0.35)'; c.fillRect(18, y - 6, 184, 12); c.fillStyle = '#ff7a4a'; c.fillRect(24, y - 2, 78, 4); c.fillRect(118, y - 2, 78, 4); }
      halo(c, 110, 100, 110, GLOW.neon, 0.25);
      c.fillStyle = '#5a4a44'; c.fillRect(18, 262, 184, 40);
      car(c, 110, 262, 2.8, '#2a4a7a');
    } else if (id === 'jams') {
      stars(c, 14, 11, 100);
      c.fillStyle = '#3a3440'; c.fillRect(30, 104, 160, 150);
      c.fillStyle = '#e8d8a0'; c.fillRect(44, 190, 60, 50); c.fillRect(116, 190, 60, 50);
      for (i = 0; i < 2; i++) {
        x = 40 + i * 76; y = 118;
        halo(c, x + 32, y + 26, 54, GLOW.neon, 0.4);
        nib(c, '#4aa8ff', 3); c.beginPath(); c.roundRect ? c.roundRect(x, y, 64, 52, 10) : c.rect(x, y, 64, 52); c.stroke();
        nib(c, '#ff8a3a', 4); c.beginPath(); c.moveTo(x + 10, y + 34); c.bezierCurveTo(x + 18, y + 6, x + 28, y + 46, x + 34, y + 20); c.bezierCurveTo(x + 40, y + 2, x + 50, y + 40, x + 56, y + 18); c.stroke();
      }
      c.fillStyle = '#26262c'; c.fillRect(18, 254, 184, 48);
      var CC = ['#2a2a2a', '#5a2a2a', '#2a3a5a', '#3a4a2a', '#4a3a2a'];
      for (i = 0; i < 5; i++) car(c, 32 + i * 40, 296, 1.1, CC[i]);
      for (i = 0; i < 4; i++) person(c, 40 + i * 44, 262, 0.7, '#0c0e14');
    } else if (id === 'blue') {
      c.globalCompositeOperation = 'lighter';
      c.fillStyle = 'rgba(255,40,40,0.8)'; circ(c, 88, 120, 48);
      c.fillStyle = 'rgba(40,255,60,0.8)'; circ(c, 132, 120, 48);
      c.fillStyle = 'rgba(50,80,255,0.85)'; circ(c, 110, 158, 48);
      c.globalCompositeOperation = 'source-over';
      var LC = ['255,60,60', '60,230,80', '70,110,255'];
      for (i = 0; i < 3; i++) {
        x = 54 + i * 56;
        halo(c, x, 254, 30, LC[i], 0.7);
        lamp(c, 'led', x, 292, 1.8, false, 0);
        c.fillStyle = 'rgb(' + LC[i] + ')'; c.beginPath(); c.arc(x, 292 - 16 * 1.8 - 18 * 1.8, 8 * 1.8, Math.PI, 0); c.lineTo(x + 8 * 1.8, 292 - 19 * 1.8); c.lineTo(x - 8 * 1.8, 292 - 19 * 1.8); c.closePath(); c.fill();
      }
      c.fillStyle = GOLD; c.font = '800 22px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('\u2726', 166, 216);
    } else if (id === 'long') {
      /* one square of glow for a filament bulb, a hundred for an LED */
      lamp(c, 'fil', 44, 132, 0.8, true, 0);
      c.fillStyle = '#ffd878'; c.fillRect(74, 96, 12, 12);
      lamp(c, 'led', 44, 292, 1.5, true, 0);
      for (i = 0; i < 10; i++) for (j = 0; j < 10; j++) { c.fillStyle = '#e8f0ff'; c.fillRect(74 + i * 12.5, 162 + j * 13, 10, 10); }
      nib(c, 'rgba(255,255,255,0.25)', 1); sline(c, 22, 146, 198, 146);
    } else if (id === 'nogrid') {
      stars(c, 26, 5, 180);
      c.fillStyle = '#f4f0d8'; circ(c, 170, 84, 12); c.fillStyle = LOOK.nogrid; circ(c, 176, 80, 11);
      c.fillStyle = '#26402a'; c.beginPath(); c.moveTo(18, 250); c.quadraticCurveTo(110, 220, 202, 246); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = '#8a6a48'; c.fillRect(60, 196, 100, 66);
      c.fillStyle = '#6a4228'; c.beginPath(); c.moveTo(50, 198); c.lineTo(110, 156); c.lineTo(170, 198); c.closePath(); c.fill();
      c.save(); c.translate(132, 176); c.rotate(-0.61);
      c.fillStyle = '#20407a'; c.fillRect(-18, -9, 36, 16); nib(c, '#8aa8d8', 1); for (i = 1; i < 4; i++) sline(c, -18 + i * 9, -9, -18 + i * 9, 7); sline(c, -18, -1, 18, -1);
      c.restore();
      halo(c, 110, 226, 44, GLOW.led, 0.6);
      c.fillStyle = '#f2f6ff'; c.fillRect(92, 212, 36, 28);
      nib(c, '#5a3a22', 3); sline(c, 110, 212, 110, 240); sline(c, 92, 226, 128, 226);
    }
    c.restore();
  }

  /* ---------- the board on the right: four lamps on a shelf ---------- */
  var BG = '#14161e';
  var IX = { fil: 238, flu: 284, neon: 330, led: 376 }, IY = 86;
  var LX = { fil: 242, flu: 285, neon: 330, led: 375 }, LY = 256, LS = { fil: 1.2, flu: 1.2, neon: 1.25, led: 1.9 };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-lamps', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      rect(e2, '#5a4430', 218, LY, 180, 8);
      rect(e2, '#3a2c20', 218, LY + 8, 180, 4);
      KINDS.forEach(function (K) { lamp(e2, K.id, LX[K.id], LY, LS[K.id], false, 0); });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g * (0.9 + 0.1 * Math.sin(t * 6));
    c.save(); c.beginPath(); c.rect(218, 136, 180, 136); c.clip();
    lamp(c, k, LX[k], LY, LS[k], true, t);
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f2f0ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { fil: 'a hot, glowing wire', flu: 'a glowing coating', neon: 'a glowing gas', led: 'a glowing chip' };

  /* the key at the side: a little lamp of each kind */
  function sign(c, k, x, y) {
    c.fillStyle = '#0a0c12'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'fil') lamp(c, 'fil', x, y + 14, 0.42, true, 0);
    else if (k === 'flu') lamp(c, 'flu', x, y + 15, 0.3, true, 0);
    else if (k === 'neon') lamp(c, 'neon', x, y + 22, 0.44, true, 0);
    else lamp(c, 'led', x, y + 13, 0.7, true, 0);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Lamps = GG.dr.kit('lamps', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'lamps', pre: 'qx', per: PER_DAY, order: order, qs: QS, facts: GG.LAMP_FACTS, next: 'nextCard',
    intro: 'Electric lamps make light in different ways: in a filament bulb a wire glows hot, in a fluorescent lamp a coating glows, in a neon sign a gas glows, and in an LED a tiny chip glows.',
    q: 'Which kind of lamp is the card about?',
    run: 'Watch the lamps\u2026', more: 'And a question about lamps:',
    at: 'the lamp board'
  });
  GG.tableBase(SET, { label: ['LAMPS', 'lamp board'], prompt: ['Tap to look at the lamps', 'Tap to look at today\u2019s lamp cards'], spot: [236, -1180, -300, 13, true, 2], key: 'lamps', pre: 'qx', hint: 'Near here there is a lamp board. Is each card about a filament bulb, a fluorescent lamp, a neon sign or an LED?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a glowing bulb. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#14161e'; c.fillRect(-18, -46, 36, 30);
      lamp(c, 'fil', 0, -18, 0.42, true, 0);
    }], draw: ['qx-stage', GG.dr.scene(SET, 'screen-lamps', BG, '#f2f0ea', '#f6f4ee', '#f2f0ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
