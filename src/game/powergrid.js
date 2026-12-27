/* Guin's Garden - v1.295: Power station, pylons, substation or poles?

   A power grid board: on the left of the card, a picture of a part of
   electricity's journey to a home, like the turbines in a power station,
   a row of pylons across the fields, a substation behind its fence or the
   wooden poles along a street; on the right, a dark board with the whole
   journey drawn from left to right: a power station, a pylon, a
   substation, a pole and a house, joined by one line. Each day three
   cards come up, one at a time, out of twelve, and she says which part of
   the journey it is: the power station (where the electricity is made),
   the pylons (high-voltage lines that carry it a long way), the
   substation (where the voltage is lowered) or the poles (the lower-
   voltage lines along the streets, the last part of the way to homes).
   Then the line lights up in gold from the power station to that part of
   the journey, and that part is ringed in gold.
   It goes with the circuit, energy and renewable energy boards, and the
   plug-or-batteries board (v1.147); none of them follows the electricity
   from where it is made to the socket.
   Every fact was checked (December 2026):
   - U.S. Energy Information Administration (EIA), Energy Explained,
     "Delivery to consumers": power plants generate electricity, which
     travels through a complex system often called the grid; high-voltage
     transmission lines, such as those hanging between tall metal towers,
     carry electricity over long distances; higher-voltage electricity
     makes long-distance transmission more efficient and less expensive;
     transformers step voltages up or down for the different stages of the
     journey; distribution lines carry the lower-voltage electricity, which
     is safer to use in homes and businesses; for the grid to stay stable,
     the electricity supplied must match the demand.
   - EIA, Energy Explained, "How electricity is generated": the force of a
     fluid on a turbine's blades spins the rotor shaft of a generator;
     moving a magnet inside a coil of wire makes an electric current flow
     in the wire (Michael Faraday, 1831); hydroelectric turbines use the
     force of moving water, and wind turbines the wind; solar photovoltaic
     cells turn sunlight directly into electricity.
   - Penn State Extension, "From power plant to plug": at the power plant,
     giant transformers step the voltage up, often to hundreds of
     thousands of volts; as the power nears local communities, substations
     use transformers to step it down; medium-voltage distribution lines
     run on wooden utility poles or are buried underground; smaller
     transformers, which look like metal buckets on the poles near homes,
     step it down one last time, typically to 120/240 volts.
   - UK Power Networks, "What is an electrical substation?": a substation
     reduces the voltage so that electricity is easier and safer to
     deliver to homes and businesses; it is usually protected by fences or
     inside a building, with yellow and black danger signs at its
     entrances; nobody should go into a substation for any reason, as they
     could be electrocuted: only trained staff may.
   - National Grid, "Where does electricity come from?": distribution lines
     deliver the electricity to your home, and the utility reads your
     meter to work out how much energy you used.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.powergrid = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(22,26,36,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6705;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'plant', name: 'Power station', short: 'Power station', secret: 'Where it is made' },
    { id: 'pylon', name: 'Pylons', short: 'Pylons', secret: 'High voltage, far' },
    { id: 'sub', name: 'Substation', short: 'Substation', secret: 'Lowers the voltage' },
    { id: 'pole', name: 'Poles', short: 'Poles', secret: 'The last bit home' }
  ];
  var CARDS = [
    { id: 'turbine', k: 'plant', name: 'Spinning turbines', ask: 'Steam, water or wind pushes on the blades of a turbine, and the turbine spins a generator.',
      says: 'Power station! In a power station, turbines spin generators, which make the electricity.' },
    { id: 'magnet', k: 'plant', name: 'A magnet in a coil', ask: 'Inside its generators, magnets turn inside coils of wire, and that makes a current flow.',
      says: 'Power station! A magnet moving inside a coil of wire makes a current flow, as Michael Faraday found in 1831.' },
    { id: 'dam', k: 'plant', name: 'Water through a dam', ask: 'Water rushes down through a great wall across a river, spinning turbines on its way.',
      says: 'Power station! At a hydroelectric dam, moving water spins the turbines that power the generators.' },
    { id: 'towers', k: 'pylon', name: 'Tall metal towers', ask: 'Thick wires hang high above the fields, strung between tall metal towers.',
      says: 'Pylons! High-voltage lines hang between tall metal towers.' },
    { id: 'far', k: 'pylon', name: 'Across the country', ask: 'Its lines carry electricity a very long way, from where it is made to the towns that need it.',
      says: 'Pylons! High-voltage lines carry electricity over long distances.' },
    { id: 'volts', k: 'pylon', name: 'Very high voltage', ask: 'The electricity in its wires is at hundreds of thousands of volts, so it costs less to send it far.',
      says: 'Pylons! A higher voltage makes sending electricity a long way cheaper.' },
    { id: 'down', k: 'sub', name: 'Voltage stepped down', ask: 'Big transformers here lower the voltage near a town, so it is easier and safer to send on to homes.',
      says: 'Substation! A substation lowers the voltage, so electricity is easier and safer to deliver.' },
    { id: 'fence', k: 'sub', name: 'Behind a tall fence', ask: 'Its equipment is kept behind tall fences or inside a building, and only trained workers may go in.',
      says: 'Substation! Never go into a substation. Only trained workers may, and anyone else could be badly hurt.' },
    { id: 'sign', k: 'sub', name: 'A yellow danger sign', ask: 'Yellow and black danger signs hang at its gates, to warn everyone to keep out.',
      says: 'Substation! Substations have yellow and black danger signs at their gates. Keep out!' },
    { id: 'wood', k: 'pole', name: 'Made of wood', ask: 'Lines at a lower voltage run along the street, held up high on tall wooden posts.',
      says: 'Poles! Wooden utility poles hold up the lower-voltage lines along local streets.' },
    { id: 'bucket', k: 'pole', name: 'A metal bucket', ask: 'A grey can, like a metal bucket, hangs high up near a home, and lowers the voltage one last time.',
      says: 'Poles! That grey can is a small transformer, which lowers the voltage for homes.' },
    { id: 'street', k: 'pole', name: 'Along your street', ask: 'This is the very last part of the journey: the lines that bring electricity to your home.',
      says: 'Poles! Lower-voltage lines along the streets bring electricity the last part of the way.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'made', q: 'Where is the electricity for your home made?',
      opts: ['At a power station', 'In a substation', 'At the top of a pylon'], right: 0,
      why: 'Electricity is made at power stations, and then it travels through the grid to homes.' },
    { id: 'turbine', q: 'In most power stations, what spins the generators?',
      opts: ['Turbines', 'Transformers', 'Electricity meters'], right: 0,
      why: 'Steam, water or wind pushes on a turbine\u2019s blades, and the turbine spins a generator.' },
    { id: 'faraday', q: 'What did Michael Faraday find in 1831?',
      opts: ['A moving magnet in a coil makes a current', 'Sunlight is made of colours', 'Wood floats on water'], right: 0,
      why: 'Faraday found that moving a magnet inside a coil of wire makes a current flow, which is how generators work.' },
    { id: 'solar', q: 'Which of these makes electricity with nothing spinning at all?',
      opts: ['Solar cells', 'A wind turbine', 'A hydroelectric dam'], right: 0,
      why: 'Solar cells turn sunlight straight into electricity, with no turbine.' },
    { id: 'high', q: 'Why do pylon lines carry electricity at a very high voltage?',
      opts: ['It is cheaper to send far', 'It makes the lines glow', 'It keeps the wires warm'], right: 0,
      why: 'A higher voltage makes sending electricity a long way more efficient and cheaper.' },
    { id: 'sub', q: 'What does a substation do to the voltage?',
      opts: ['Lowers it', 'Raises it for homes', 'Turns it off at night'], right: 0,
      why: 'A substation\u2019s transformers lower the voltage, so it is easier and safer to send on to homes.' },
    { id: 'keep', q: 'Who may go inside a substation?',
      opts: ['Only trained workers', 'Anyone with a torch', 'Children on a school trip'], right: 0,
      why: 'Only trained workers may go into a substation. Anyone else could be badly hurt.' },
    { id: 'match', q: 'For the grid to stay steady, what must always match the electricity being used?',
      opts: ['The electricity supplied', 'The number of pylons', 'The weather'], right: 0,
      why: 'The electricity supplied must always match the electricity being used, or the grid is not stable.' }
  ];
  GG.GRID_FACTS = [
    'Electricity is made at power stations, and travels to homes through a system of lines called the grid.',
    'In most power stations, steam, water or wind pushes on a turbine\u2019s blades, and the turbine spins a generator.',
    'Michael Faraday found in 1831 that moving a magnet inside a coil of wire makes an electric current flow.',
    'Solar cells are different: they turn sunlight straight into electricity, with nothing spinning.',
    'For the long journey, transformers step the voltage up, often to hundreds of thousands of volts.',
    'High-voltage lines, hung between tall metal towers, carry electricity a long way. A high voltage makes that cheaper.',
    'Near towns, substations use transformers to lower the voltage, so electricity is easier and safer to deliver.',
    'Never go into a substation. Only trained workers may go in, and anyone else could be badly hurt.',
    'Lower-voltage lines run along streets on wooden poles, or under the ground.',
    'In the United States, a small transformer on a pole near a home lowers the voltage to 120 or 240 volts.',
    'For the grid to stay steady, the electricity supplied must always match the electricity being used.'
  ];

  /* ---------- the parts of the journey, for the pictures and the board ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  /* a pylon standing at (x, y), h tall: two legs narrowing to the top,
     criss-crossed, with two cross-arms; gives back where its wires hang */
  function pylon(c, x, y, h, col, lw) {
    var b = h * 0.17, t = h * 0.035, n = 6, i;
    c.lineCap = 'round'; c.lineJoin = 'round';
    nib(c, col, lw);
    sline(c, x - b, y, x - t, y - h); sline(c, x + b, y, x + t, y - h);
    nib(c, col, Math.max(1, lw * 0.6));
    for (i = 0; i < n; i++) {
      var y0 = y - h * 0.82 * i / n, y1 = y - h * 0.82 * (i + 1) / n;
      var w0 = b - (b - t) * (y - y0) / h, w1 = b - (b - t) * (y - y1) / h;
      sline(c, x - w0, y0, x + w1, y1); sline(c, x + w0, y0, x - w1, y1);
      sline(c, x - w1, y1, x + w1, y1);
    }
    var A = [[h * 0.66, h * 0.3], [h * 0.86, h * 0.22]], out = [];
    nib(c, col, lw);
    A.forEach(function (a) {
      var ay = y - a[0], w = b - (b - t) * a[0] / h;
      sline(c, x - a[1], ay, x + a[1], ay);
      nib(c, col, Math.max(1, lw * 0.6));
      sline(c, x - a[1], ay, x - w, ay + h * 0.07); sline(c, x + a[1], ay, x + w, ay + h * 0.07);
      nib(c, col, lw);
      out.push([x - a[1] * 0.92, ay + h * 0.05], [x + a[1] * 0.92, ay + h * 0.05]);
    });
    sline(c, x - t, y - h, x, y - h * 1.05); sline(c, x + t, y - h, x, y - h * 1.05);
    return out;
  }
  /* a wire hanging from (x1, y1) to (x2, y2), sagging in the middle */
  function wire(c, x1, y1, x2, y2, sag) {
    c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2); c.stroke();
  }
  /* a house standing at (x, y), w wide and h tall to its eaves */
  function house(c, x, y, w, h, wall, roof, win) {
    c.fillStyle = wall; c.fillRect(x - w / 2, y - h, w, h);
    c.fillStyle = roof; c.beginPath(); c.moveTo(x - w * 0.6, y - h); c.lineTo(x, y - h - w * 0.45); c.lineTo(x + w * 0.6, y - h); c.closePath(); c.fill();
    if (win) {
      c.fillStyle = win; c.fillRect(x - w * 0.32, y - h * 0.72, w * 0.22, h * 0.24); c.fillRect(x + w * 0.1, y - h * 0.72, w * 0.22, h * 0.24);
      c.fillStyle = roof; c.fillRect(x - w * 0.1, y - h * 0.42, w * 0.2, h * 0.42);
    }
  }
  /* a wooden pole at (x, y), h tall, with a cross-arm; can: the grey
     transformer hung on it; gives back where its wires are held */
  function pole(c, x, y, h, wood, can, s) {
    s = s || 1;
    c.fillStyle = wood; c.fillRect(x - 2.2 * s, y - h, 4.4 * s, h);
    c.fillRect(x - 11 * s, y - h + 5 * s, 22 * s, 2.6 * s);
    c.fillStyle = '#d8d8d0'; [-9, 0, 9].forEach(function (d) { c.fillRect(x + d * s - 1 * s, y - h + 2.2 * s, 2 * s, 3 * s); });
    if (can) {
      c.fillStyle = can; c.fillRect(x + 2.6 * s, y - h + 14 * s, 7 * s, 10 * s);
      ell(c, x + 6.1 * s, y - h + 14 * s, 3.5 * s, 1.4 * s);
      c.fillStyle = 'rgba(0,0,0,0.22)'; c.fillRect(x + 7.4 * s, y - h + 14 * s, 2.2 * s, 10 * s);
    }
    return [[x - 9 * s, y - h + 2.2 * s], [x, y - h + 2.2 * s], [x + 9 * s, y - h + 2.2 * s]];
  }
  /* a power station at (x, y): a hall, a tall chimney and a little steam */
  function station(c, x, y, s, wall, roof, steam) {
    c.fillStyle = wall; c.fillRect(x - 16 * s, y - 16 * s, 24 * s, 16 * s);
    c.fillStyle = roof; c.fillRect(x - 17 * s, y - 18 * s, 26 * s, 2.6 * s);
    c.fillStyle = wall; c.beginPath(); c.moveTo(x + 8 * s, y); c.lineTo(x + 9.5 * s, y - 34 * s); c.lineTo(x + 13 * s, y - 34 * s); c.lineTo(x + 14.5 * s, y); c.closePath(); c.fill();
    c.fillStyle = roof; c.fillRect(x + 9.2 * s, y - 30 * s, 4.1 * s, 2 * s);
    if (steam) { c.fillStyle = steam; circ(c, x + 12 * s, y - 38 * s, 3.2 * s); circ(c, x + 16 * s, y - 42 * s, 4 * s); circ(c, x + 21 * s, y - 45 * s, 3 * s); }
    c.fillStyle = 'rgba(255,230,150,0.75)'; for (var i = 0; i < 3; i++) c.fillRect(x + (-13 + i * 7) * s, y - 11 * s, 4 * s, 4 * s);
  }
  /* a transformer at (x, y): a box with cooling fins and three bushings
     (stacks of discs) on top */
  function transformer(c, x, y, w, h, col) {
    var i, j;
    c.fillStyle = col; c.fillRect(x - w / 2, y - h, w, h);
    c.fillStyle = 'rgba(0,0,0,0.25)'; for (i = 0; i < 5; i++) c.fillRect(x - w / 2 + w * (0.1 + i * 0.18), y - h * 0.88, w * 0.07, h * 0.8);
    c.fillStyle = '#c8b89a';
    for (i = -1; i <= 1; i++) for (j = 0; j < 4; j++) ell(c, x + i * w * 0.3, y - h - (j + 0.6) * h * 0.13, w * 0.08, h * 0.05);
  }
  /* a fenced yard at (x, y), w wide: transformers behind a mesh fence */
  function substation(c, x, y, w, h, col, fence) {
    transformer(c, x - w * 0.22, y - 1, w * 0.36, h * 0.5, col);
    transformer(c, x + w * 0.22, y - 1, w * 0.36, h * 0.5, col);
    nib(c, fence, Math.max(1, w * 0.02));
    var n = 7, i;
    for (i = 0; i <= n; i++) sline(c, x - w / 2 + w * i / n, y, x - w / 2 + w * i / n, y - h * 0.62);
    sline(c, x - w / 2, y - h * 0.62, x + w / 2, y - h * 0.62); sline(c, x - w / 2, y - h * 0.3, x + w / 2, y - h * 0.3);
  }
  function sky(c, top, bot) {
    var g = c.createLinearGradient(0, 54, 0, 302);
    g.addColorStop(0, top); g.addColorStop(1, bot);
    c.fillStyle = g; c.fillRect(18, 54, 184, 248);
  }
  /* the yellow triangle with a black lightning bolt */
  function danger(c, x, y, r) {
    c.fillStyle = '#ffd21e'; c.beginPath(); c.moveTo(x, y - r); c.lineTo(x + r * 0.95, y + r * 0.7); c.lineTo(x - r * 0.95, y + r * 0.7); c.closePath(); c.fill();
    nib(c, '#141414', Math.max(1.5, r * 0.09)); c.stroke();
    c.fillStyle = '#141414'; c.beginPath();
    c.moveTo(x + r * 0.12, y - r * 0.52); c.lineTo(x - r * 0.24, y + r * 0.1); c.lineTo(x - r * 0.02, y + r * 0.1);
    c.lineTo(x - r * 0.16, y + r * 0.56); c.lineTo(x + r * 0.26, y - r * 0.06); c.lineTo(x + r * 0.03, y - r * 0.06); c.closePath(); c.fill();
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, j, a, P;
    if (id === 'turbine') {
      /* inside the turbine hall: steam pushes on the blades of a wheel,
         whose shaft turns a generator */
      rect(c, '#2e3644', 18, 54, 184, 248);
      rect(c, '#3c4454', 18, 250, 184, 52);
      nib(c, 'rgba(255,255,255,0.55)', 3);
      for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(22, 120 + i * 26); c.quadraticCurveTo(40, 110 + i * 26, 52, 128 + i * 26); c.stroke(); }
      c.fillStyle = '#8a96a8'; circ(c, 92, 162, 52);
      c.fillStyle = '#5a6678';
      for (i = 0; i < 12; i++) { a = i / 12 * TAU; c.save(); c.translate(92, 162); c.rotate(a); c.beginPath(); c.moveTo(6, -3); c.quadraticCurveTo(30, -14, 48, -6); c.lineTo(48, 4); c.quadraticCurveTo(28, -2, 6, 5); c.closePath(); c.fill(); c.restore(); }
      c.fillStyle = '#c8ccd4'; circ(c, 92, 162, 10);
      c.fillStyle = '#6a7486'; c.fillRect(100, 156, 46, 12);
      c.fillStyle = '#3a6a9a'; c.fillRect(140, 128, 52, 68);
      c.fillStyle = '#c87a2a'; for (i = 0; i < 5; i++) c.fillRect(146 + i * 9, 132, 5, 60);
      c.fillStyle = '#2a4a6a'; c.fillRect(140, 196, 52, 6);
      nib(c, '#ffd84a', 3); c.beginPath(); c.arc(92, 162, 64, -1.2, -0.3); c.stroke();
      c.fillStyle = '#ffd84a'; c.beginPath(); c.moveTo(146, 118); c.lineTo(137, 104); c.lineTo(132, 120); c.closePath(); c.fill();
    } else if (id === 'magnet') {
      /* a bar magnet sliding into a coil of copper wire, and a bulb lit by
         the current */
      rect(c, '#e8e2d4', 18, 54, 184, 248);
      nib(c, '#a8622a', 5);
      for (i = 0; i < 8; i++) { c.beginPath(); c.ellipse(96 + i * 10, 200, 8, 30, 0, -Math.PI / 2, Math.PI / 2); c.stroke(); }
      c.fillStyle = '#d83a2a'; c.fillRect(30, 188, 38, 24);
      c.fillStyle = '#2a5ad8'; c.fillRect(68, 188, 38, 24);
      nib(c, '#333', 3); c.beginPath(); c.moveTo(40, 234); c.lineTo(84, 234); c.stroke();
      c.fillStyle = '#333'; c.beginPath(); c.moveTo(92, 234); c.lineTo(80, 227); c.lineTo(80, 241); c.closePath(); c.fill();
      nib(c, '#8a4a1a', 3);
      c.beginPath(); c.moveTo(96, 170); c.lineTo(96, 120); c.lineTo(132, 120); c.stroke();
      c.beginPath(); c.moveTo(166, 170); c.lineTo(166, 120); c.lineTo(150, 120); c.stroke();
      c.fillStyle = 'rgba(255,230,120,0.45)'; circ(c, 141, 100, 30);
      c.fillStyle = '#fff2a8'; circ(c, 141, 100, 14);
      c.fillStyle = '#8a8a8a'; c.fillRect(134, 112, 14, 9);
      nib(c, '#e8a020', 2); c.beginPath(); c.moveTo(136, 110); c.lineTo(137, 102); c.arc(141, 100, 4, Math.PI, 0); c.lineTo(146, 110); c.stroke();
    } else if (id === 'dam') {
      /* a dam across a river valley, seen from downstream: the lake behind
         its top, and water rushing out at its foot, past the turbine hall */
      sky(c, '#7ab8e8', '#cfe6f6');
      c.fillStyle = '#2a6aa8'; c.beginPath(); c.moveTo(36, 124); c.lineTo(186, 118); c.lineTo(180, 140); c.lineTo(42, 142); c.closePath(); c.fill();
      c.fillStyle = '#6a8a4a'; c.beginPath(); c.moveTo(18, 92); c.lineTo(50, 118); c.lineTo(88, 240); c.lineTo(18, 302); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(202, 86); c.lineTo(172, 114); c.lineTo(134, 240); c.lineTo(202, 302); c.closePath(); c.fill();
      c.fillStyle = '#c8c4b8'; c.beginPath(); c.moveTo(46, 134); c.quadraticCurveTo(110, 146, 176, 130); c.lineTo(136, 238); c.lineTo(86, 238); c.closePath(); c.fill();
      nib(c, 'rgba(120,116,104,0.45)', 1.5); for (i = 1; i < 5; i++) { var dy = i * 20, sq = 1 - i * 0.18; c.beginPath(); c.moveTo(46 + i * 8, 134 + dy); c.quadraticCurveTo(110, 134 + dy + 12 * sq, 176 - i * 8, 130 + dy); c.stroke(); }
      nib(c, '#e8e4d8', 3); c.beginPath(); c.moveTo(46, 134); c.quadraticCurveTo(110, 146, 176, 130); c.stroke();
      c.fillStyle = '#7a7870'; c.fillRect(80, 226, 62, 20);
      c.fillStyle = 'rgba(255,230,150,0.8)'; for (i = 0; i < 4; i++) c.fillRect(86 + i * 14, 232, 7, 6);
      c.fillStyle = '#4a8ac8'; c.beginPath(); c.moveTo(84, 246); c.lineTo(138, 246); c.lineTo(196, 302); c.lineTo(26, 302); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.9)'; for (i = 0; i < 10; i++) ell(c, 92 + (i * 19) % 40, 252 + (i * 7) % 20, 9 + i % 3 * 2, 4);
    } else if (id === 'towers') {
      sky(c, '#88bce8', '#e2f0fa');
      rect(c, '#7aa84a', 18, 232, 184, 70);
      c.fillStyle = '#6a9a3e'; for (i = 0; i < 5; i++) ell(c, 30 + i * 46, 236, 30, 8);
      var L1 = pylon(c, 62, 268, 150, '#5a6270', 3), L2 = pylon(c, 166, 232, 82, '#6a7280', 2);
      nib(c, '#2a2e36', 1.6);
      for (i = 0; i < 4; i++) { wire(c, L1[i][0], L1[i][1], L2[i][0], L2[i][1], 12); if (i % 2 === 0) wire(c, 18, L1[i][1] + 10, L1[i][0], L1[i][1], 4); else wire(c, L2[i][0], L2[i][1], 202, L2[i][1] + 8, 3); }
    } else if (id === 'far') {
      /* a long line of pylons over the hills, from a power station on the
         left to a town far away */
      sky(c, '#a8cce8', '#eaf2f8');
      c.fillStyle = '#8ab06a'; c.beginPath(); c.moveTo(18, 190); c.quadraticCurveTo(80, 160, 130, 186); c.quadraticCurveTo(170, 200, 202, 176); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = '#6a9a4e'; c.beginPath(); c.moveTo(18, 250); c.quadraticCurveTo(110, 220, 202, 246); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      station(c, 44, 272, 1.1, '#8a8a92', '#5a5a62', 'rgba(255,255,255,0.9)');
      var X = [78, 118, 150, 172, 186], Y = [270, 214, 194, 186, 182], H = [70, 44, 28, 18, 12], prev = null;
      for (i = 0; i < X.length; i++) {
        P = pylon(c, X[i], Y[i], H[i], '#4a525e', Math.max(1, 2.2 - i * 0.4));
        if (prev) { nib(c, '#2a2e36', 1); for (j = 0; j < 2; j++) wire(c, prev[j * 2 + 1][0], prev[j * 2 + 1][1], P[j * 2][0], P[j * 2][1], 6 - i); }
        prev = P;
      }
      for (i = 0; i < 4; i++) house(c, 190 + i * 5, 178, 5, 4, '#d8c8a8', '#a85a3a');
    } else if (id === 'volts') {
      /* the top of a pylon close up: strings of glass discs hold the thick
         wires away from the metal */
      sky(c, '#5a9ad8', '#bcdcf2');
      nib(c, '#5a6270', 7); sline(c, 18, 120, 202, 120); sline(c, 84, 54, 70, 302); sline(c, 136, 54, 150, 302);
      nib(c, '#5a6270', 3); sline(c, 84, 120, 146, 250); sline(c, 136, 120, 74, 250); sline(c, 78, 186, 142, 186);
      for (i = 0; i < 2; i++) {
        var ix = i ? 184 : 36;
        for (j = 0; j < 8; j++) { c.fillStyle = j % 2 ? '#a8d0c8' : '#8ac0b6'; ell(c, ix, 132 + j * 9, 11, 4); }
        nib(c, '#5a6270', 2); sline(c, ix, 122, ix, 132);
        nib(c, '#3a3e46', 6); c.beginPath(); c.moveTo(ix - 30, 214 + i * 12); c.quadraticCurveTo(ix, 196, ix + 30, 214 - i * 12); c.stroke();
      }
    } else if (id === 'down') {
      /* a big transformer on gravel, with its fins and bushings */
      sky(c, '#9ac4e4', '#e4eef6');
      rect(c, '#b4aea2', 18, 250, 184, 52);
      c.fillStyle = '#a49e92'; for (i = 0; i < 40; i++) circ(c, 22 + (i * 37) % 180, 254 + (i * 13) % 46, 2);
      transformer(c, 110, 254, 120, 110, '#7a8a7a');
      nib(c, '#3a3e46', 2.5);
      for (i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(110 + i * 36, 90); c.quadraticCurveTo(110 + i * 50, 60, 110 + i * 80, 56); c.stroke(); }
    } else if (id === 'fence') {
      /* tall mesh fence, with transformers and bushings behind it */
      sky(c, '#a0c4e0', '#e8f0f6');
      rect(c, '#a8a296', 18, 256, 184, 46);
      transformer(c, 70, 256, 70, 66, '#7a8678'); transformer(c, 152, 256, 70, 66, '#7a8678');
      nib(c, '#5a5e66', 2); for (i = 0; i < 5; i++) sline(c, 30 + i * 40, 180 - i * 4, 30 + i * 40, 120);
      nib(c, 'rgba(70,74,82,0.85)', 1.4);
      for (i = -10; i < 20; i++) { sline(c, 18 + i * 12, 302, 18 + i * 12 + 130, 116); sline(c, 18 + i * 12, 116, 18 + i * 12 + 130, 302); }
      nib(c, '#4a4e56', 4); sline(c, 18, 118, 202, 118); for (i = 0; i < 4; i++) sline(c, 40 + i * 56, 118, 40 + i * 56, 302);
    } else if (id === 'sign') {
      /* the gate, with its warning sign */
      rect(c, '#c8d8e4', 18, 54, 184, 248);
      rect(c, '#a8a296', 18, 262, 184, 40);
      nib(c, '#6a6e76', 5); for (i = 0; i < 7; i++) sline(c, 26 + i * 28, 300, 26 + i * 28, 96);
      sline(c, 18, 110, 202, 110); sline(c, 18, 270, 202, 270);
      rect(c, '#f4f2ea', 52, 138, 116, 104);
      nib(c, '#141414', 3); c.strokeRect(52, 138, 116, 104);
      danger(c, 110, 194, 40);
    } else if (id === 'wood') {
      /* a street with a tall wooden pole and its lines */
      sky(c, '#9ac8ec', '#e6f2fa');
      rect(c, '#8aaa5a', 18, 236, 184, 30); rect(c, '#8a8a8a', 18, 266, 184, 36);
      house(c, 150, 236, 56, 40, '#e8d8b8', '#a84a3a', '#5a8ab8');
      house(c, 40, 236, 40, 30, '#d8c8e0', '#6a5a8a', '#5a8ab8');
      P = pole(c, 96, 266, 196, '#7a5432', null, 1.6);
      nib(c, '#2a2a2a', 1.6); for (i = 0; i < 3; i++) { wire(c, 18, P[i][1] + 10, P[i][0], P[i][1], 6); wire(c, P[i][0], P[i][1], 202, P[i][1] + 6, 8); }
      nib(c, 'rgba(60,40,20,0.35)', 1); for (i = 0; i < 8; i++) sline(c, 95, 90 + i * 22, 95, 100 + i * 22);
    } else if (id === 'bucket') {
      /* the top of a pole close up: the grey can, and a wire down to a house */
      sky(c, '#86bde8', '#d8ecf8');
      house(c, 156, 302, 64, 66, '#e8d8b8', '#9a4a3a', '#5a8ab8');
      P = pole(c, 70, 330, 300, '#7a5432', '#8a929a', 4);
      nib(c, '#2a2a2a', 2.5); for (i = 0; i < 3; i++) wire(c, 18, P[i][1] + 6, P[i][0], P[i][1], 4);
      wire(c, 88, 112, 140, 232, 16);
      nib(c, '#2a2a2a', 2); sline(c, 81, 92, 81, 70); sline(c, 81, 70, P[2][0], P[2][1] + 4);
    } else if (id === 'street') {
      /* a row of houses, each with a wire from the line along the street */
      sky(c, '#a6cceb', '#eef6fb');
      rect(c, '#8aaa5a', 18, 226, 184, 30); rect(c, '#8a8a8a', 18, 256, 184, 46);
      var HX = [40, 96, 152, 200], HC = ['#e8d8b8', '#c8dce8', '#e8c8c0', '#d8e8c0'];
      for (i = 0; i < HX.length; i++) house(c, HX[i], 220, 40, 34, HC[i], '#8a4a3a', '#5a8ab8');
      var PX = [24, 124, 224], tops = [];
      for (i = 0; i < PX.length; i++) tops.push(pole(c, PX[i], 262, 150, '#7a5432', i === 1 ? '#8a929a' : null, 1.1));
      nib(c, '#2a2a2a', 1.3);
      for (i = 0; i < 2; i++) for (j = 0; j < 3; j++) wire(c, tops[i][j][0], tops[i][j][1], tops[i + 1][j][0], tops[i + 1][j][1], 8);
      for (i = 0; i < HX.length; i++) wire(c, HX[i] + 16, 121, HX[i] + 8, 188, 5);
    }
    c.restore();
  }

  /* ---------- the board on the right: the whole journey ---------- */
  var BG = '#161a24';
  var IX = { plant: 238, pylon: 284, sub: 330, pole: 376 }, IY = 86;
  var SX = 218, SY = 136, SW = 180, SH = 136, GY = 254;
  /* where each part stands on the board, and the line through them */
  var AT = { plant: [240, GY], pylon: [280, GY], sub: [320, GY], pole: [356, GY] }, HOME = [384, GY];
  var RING = { plant: [242, 228, 22], pylon: [280, 206, 26], sub: [320, 236, 20], pole: [356, 222, 22] };
  var PATH = [[252, 222], [270, 182], [290, 182], [312, 232], [328, 232], [348, 200], [366, 200], [382, 228]];
  var UPTO = { plant: 1, pylon: 3, sub: 5, pole: 7 };
  function stages(c) {
    nib(c, '#3a4252', 2); sline(c, SX + 4, GY + 0.5, SX + SW - 4, GY + 0.5);
    station(c, AT.plant[0], GY, 0.9, '#7a8090', '#4a5060', 'rgba(220,226,236,0.5)');
    pylon(c, AT.pylon[0], GY, 74, '#9aa2b2', 1.6);
    substation(c, AT.sub[0], GY, 30, 40, '#7a887a', '#9aa2b2');
    pole(c, AT.pole[0], GY, 54, '#8a6442', '#9aa2aa', 0.8);
    house(c, HOME[0], GY, 18, 14, '#c8b898', '#8a4a3a', '#ffe08a');
    nib(c, 'rgba(200,206,220,0.55)', 1.2);
    for (var i = 0; i + 1 < PATH.length; i++) wire(c, PATH[i][0], PATH[i][1], PATH[i + 1][0], PATH[i + 1][1], i % 2 ? 0 : 8);
  }
  /* the line in gold, from the power station to how far t (0 to 1) of
     the way along its first n pieces */
  function goldPath(c, n, t) {
    var i, j, lens = [], tot = 0, pts = [];
    for (i = 0; i < n; i++) {
      var a = PATH[i], b = PATH[i + 1], sg = i % 2 ? 0 : 8, cx = (a[0] + b[0]) / 2, cy = Math.max(a[1], b[1]) + sg;
      for (j = 0; j <= 12; j++) { var u = j / 12, v = 1 - u; pts.push([v * v * a[0] + 2 * v * u * cx + u * u * b[0], v * v * a[1] + 2 * v * u * cy + u * u * b[1]]); }
    }
    for (i = 1; i < pts.length; i++) { var d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); lens.push(d); tot += d; }
    var want = tot * t, got = 0;
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
    for (i = 1; i < pts.length; i++) {
      if (got + lens[i - 1] >= want) { var f = (want - got) / (lens[i - 1] || 1); c.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f); break; }
      c.lineTo(pts[i][0], pts[i][1]); got += lens[i - 1];
    }
    c.stroke();
  }
  function sign(c, k, x, y) {
    c.fillStyle = '#0c0e14'; circ(c, x, y, 15);
    if (k === 'plant') station(c, x - 1, y + 9, 0.5, '#9aa0b0', '#6a7080', null);
    else if (k === 'pylon') pylon(c, x, y + 11, 22, '#b8c0d0', 1.3);
    else if (k === 'sub') { transformer(c, x, y + 8, 18, 11, '#8a9a8a'); }
    else pole(c, x - 1, y + 12, 24, '#a87a52', '#aab2ba', 0.55);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-powergrid', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#1e2330'; e2.fillRect(SX, SY, SW, SH);
      stages(e2);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.45, 0, 1)), d = clamp((e - 0.55) / 0.25, 0, 1), R = RING[k];
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.save(); c.beginPath(); c.rect(SX, SY, SW, SH); c.clip();
    c.globalAlpha = 1; nib(c, GOLD, 2.6); c.lineCap = 'round';
    if (k === 'plant') { c.fillStyle = GOLD; circ(c, PATH[0][0], PATH[0][1], 1 + 3 * g); }
    else goldPath(c, UPTO[k] - 1, g);
    c.globalAlpha = d; nib(c, GOLD, 2.5); c.beginPath(); c.arc(R[0], R[1], R[2], 0, TAU); c.stroke();
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { plant: 'where it is made', pylon: 'high voltage, far', sub: 'voltage lowered', pole: 'the last bit home' };

  /* the key at the side: the four signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.PowerGrid = GG.dr.kit('powergrid', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'powergrid', pre: 'pw', per: PER_DAY, order: order, qs: QS, facts: GG.GRID_FACTS, next: 'nextCard',
    intro: 'Electricity is made at a power station. Pylons carry it a long way at a very high voltage, a substation near a town lowers the voltage, and lines on wooden poles along the streets bring it the last part of the way to homes.',
    q: 'Which part of the journey is it?',
    run: 'Follow the electricity\u2026', more: 'And a question about the power grid:',
    at: 'the power grid board'
  });
  GG.tableBase(SET, { label: ['POWER GRID', 'power grid board'], prompt: ['Tap to follow electricity to a home', 'Tap to look at today\u2019s power grid cards'], spot: [222, -300, -1180, 13, true, 2], key: 'powergrid', pre: 'pw', hint: 'Near here there is a power grid board. Is each card about a power station, pylons, a substation or poles?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a pylon on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#161a24'; c.fillRect(-18, -46, 36, 30);
      pylon(c, 0, -18, 26, '#c8d0e0', 1.3);
    }], draw: ['pw-stage', GG.dr.scene(SET, 'screen-powergrid', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
