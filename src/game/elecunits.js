/* Guin's Garden - v1.298: Volts, amps, watts or ohms?

   An electric units board: on the left of the card, a picture of
   something measured in one of the four units of electricity, like an AA
   battery, a plug fuse, an old light bulb's box or a long, thin wire; on
   the right, a dark board with a little circuit on it: a battery, a wire,
   a bulb and a resistor. Each day three cards come up, one at a time, out
   of twelve, and she says which unit it is measured in: volts (how hard
   the electricity is pushed), amps (how much flows), watts (how fast
   energy is used, the power) or ohms (how much something holds the flow
   back). Then that part of the circuit lights up in gold: the battery's
   push, the flow round the wire, the bulb's glow or the resistor.
   It goes with the circuit, bulb, wiring and power grid boards
   (Electricity, the smallest topic in the notebook); none of them says
   what electricity is measured in.
   Every fact was checked (December 2026):
   - National MagLab, "Alessandro Volta": Volta built the first battery;
     in 1800 he announced a device that could make a steady current; the
     pile was discs of zinc and copper with pieces of cloth or cardboard
     soaked in an acid or salt solution between them; the volt was named
     in his honour, the unit of electric potential.
   - Duracell MN1500 (AA, alkaline-manganese dioxide) data sheet: nominal
     voltage 1.5 V.
   - U.S. Energy Information Administration, "Batteries, circuits, and
     transformers": a transformer adjusts the voltage (electrical
     pressure); higher voltage is more efficient and less expensive for
     long distances; lower voltage is safer in homes and businesses.
   - NIST, "SI Units - Ampere": an ampere is the measure of the flow of
     electrons past a point; its symbol is A; named after Andre Marie
     Ampere.
   - OpenStax, College Physics for AP Courses, 21.4 "DC Voltmeters and
     Ammeters": voltmeters measure voltage and are connected in parallel;
     ammeters measure current and are connected in series, so the same
     current passes through them.
   - Electrical Safety First, "Plugs and fuses": a UK plug is usually
     fitted with a 3 A or 13 A fuse; it blows if an appliance draws too
     much current, cutting off the electricity and stopping the cable and
     appliance from overheating.
   - U.S. Energy Information Administration, "Measuring electricity":
     electricity is measured in watts (power), named after James Watt; one
     kilowatt is 1,000 watts; a 40-watt bulb used for five hours uses
     200 Wh (0.2 kWh).
   - National MagLab, "James Watt": a separate condenser greatly improved
     the steam engine; the watt was named after him.
   - ENERGY STAR, "Learn about brightness": brightness is measured in
     lumens, not watts; to save energy, find the bulbs with the lumens you
     need and choose the one with the lowest wattage.
   - OpenStax, College Physics 2e, 20.3 "Resistance and Resistivity":
     resistance is measured in ohms; it is proportional to a wire's length
     and inversely proportional to its cross-sectional area (longer, more;
     thicker, less); a resistor is represented by R.
   - National MagLab, "Georg Ohm", and EIA Energy Kids, "Georg Ohm": Ohm's
     law, I = V/R: the current is proportional to the voltage and
     inversely proportional to the resistance; one ohm is present when one
     volt makes one ampere of current; the ohm is named after him.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.elecunits = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,22,30,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6795;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'volt', name: 'Volts', short: 'Volts', secret: 'How hard it pushes' },
    { id: 'amp', name: 'Amps', short: 'Amps', secret: 'How much flows' },
    { id: 'watt', name: 'Watts', short: 'Watts', secret: 'Energy each second' },
    { id: 'ohm', name: 'Ohms', short: 'Ohms', secret: 'How much it resists' }
  ];
  var CARDS = [
    { id: 'aa', k: 'volt', name: '1.5 on the side', ask: 'The side of an AA battery says it pushes with 1.5 of these.',
      says: 'Volts! An AA battery pushes electricity round a circuit with 1.5 volts.' },
    { id: 'pile', k: 'volt', name: 'The first battery', ask: 'Named after the scientist who built the first battery, in 1800, from discs of zinc and copper.',
      says: 'Volts! The volt is named after Alessandro Volta, whose pile of zinc and copper discs was the first battery.' },
    { id: 'push', k: 'volt', name: 'Electrical pressure', ask: 'This measures electrical pressure: the push that sends electricity along a wire.',
      says: 'Volts! Power lines carry electricity at a very high voltage, and it is lowered before it reaches homes, where lower voltage is safer.' },
    { id: 'fuse', k: 'amp', name: 'A plug fuse', ask: 'A plug in Britain holds a fuse rated 3 or 13 of these.',
      says: 'Amps! If too many amps flow, the fuse blows and cuts off the electricity, so the cable does not overheat.' },
    { id: 'meter', k: 'amp', name: 'A meter in line', ask: 'Measured by a meter joined in series, in line with the bulb, so the current flows through it.',
      says: 'Amps! An ammeter measures the current in amps. It is joined in series, so the same current flows through it as through the bulb.' },
    { id: 'past', k: 'amp', name: 'Flow past a point', ask: 'This measures how much electricity flows past one point in a wire.',
      says: 'Amps! The ampere, or amp for short, measures the flow of electrons past a point.' },
    { id: 'box', k: 'watt', name: 'An old bulb\u2019s box', ask: 'The box of an old-style light bulb says 40 of these.',
      says: 'Watts! A 40-watt bulb left on for five hours uses 200 watt-hours of energy.' },
    { id: 'steam', k: 'watt', name: 'Steam engine name', ask: 'Named after the engineer whose separate condenser made steam engines far better.',
      says: 'Watts! The watt is named after James Watt, who made the steam engine far better.' },
    { id: 'fewest', k: 'watt', name: 'Fewest for the light', ask: 'To save energy, pick the bulb that gives the light you need with the fewest of these.',
      says: 'Watts! Brightness is measured in lumens, but watts say how much power a bulb uses. Fewer for the same light saves energy.' },
    { id: 'thin', k: 'ohm', name: 'A long, thin wire', ask: 'A long, thin wire has more of these than a short, thick one.',
      says: 'Ohms! Ohms measure resistance. The longer and thinner a wire, the more it resists the flow.' },
    { id: 'georg', k: 'ohm', name: 'Named after Georg', ask: 'Named after Georg, the German scientist whose law links the push, the flow and the resistance.',
      says: 'Ohms! The ohm is named after Georg Ohm. Ohm\u2019s law links volts, amps and ohms.' },
    { id: 'resistor', k: 'ohm', name: 'A resistor', ask: 'A resistor is made to hold back the current, and the amount it holds back is given in these.',
      says: 'Ohms! A resistor\u2019s resistance is measured in ohms.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'volta', q: 'What did Alessandro Volta build in 1800?',
      opts: ['The first battery', 'The first bulb', 'The first plug'], right: 0,
      why: 'Volta built the first battery, a pile of zinc and copper discs, and the volt is named after him.' },
    { id: 'blow', q: 'What does a plug\u2019s fuse do if too much current flows?',
      opts: ['It blows', 'It glows', 'It grows'], right: 0,
      why: 'The fuse blows and cuts off the electricity, so the cable and the appliance do not overheat.' },
    { id: 'kilo', q: 'How many watts make one kilowatt?',
      opts: ['1,000', '100', '10'], right: 0,
      why: 'One kilowatt is 1,000 watts.' },
    { id: 'series', q: 'How is an ammeter joined into a circuit?',
      opts: ['In series', 'In parallel', 'It is not'], right: 0,
      why: 'An ammeter is joined in series, so the same current flows through it as through the rest.' },
    { id: 'wire', q: 'Which wire has more resistance?',
      opts: ['A long, thin one', 'A short, thick one', 'They are the same'], right: 0,
      why: 'The longer and thinner a wire is, the more ohms of resistance it has.' },
    { id: 'lines', q: 'Why do power lines carry electricity at a very high voltage?',
      opts: ['It travels far better', 'It looks brighter', 'It is quieter'], right: 0,
      why: 'High voltage is more efficient and costs less over long distances. It is lowered before it reaches homes, where lower voltage is safer.' },
    { id: 'jw', q: 'Who is the watt named after?',
      opts: ['James Watt', 'Georg Ohm', 'Alessandro Volta'], right: 0,
      why: 'The watt is named after James Watt, who made the steam engine far better.' },
    { id: 'hours', q: 'A 40-watt bulb is left on for five hours. How much energy does it use?',
      opts: ['200 watt-hours', '40 watt-hours', '5 watt-hours'], right: 0,
      why: '40 watts for five hours is 200 watt-hours, or 0.2 kilowatt-hours.' }
  ];
  GG.UNIT_FACTS = [
    'Volts measure voltage: the push, or electrical pressure, that sends electricity round a circuit. An AA battery pushes with 1.5 volts.',
    'The volt is named after Alessandro Volta, who built the first battery in 1800, from discs of zinc and copper with cloth soaked in a salty or acid liquid between them.',
    'Amps measure current: how much electricity flows past a point. An ammeter measures it, joined in series so the current flows through it.',
    'A plug in Britain usually has a 3-amp or 13-amp fuse. If too much current flows, the fuse blows and cuts off the electricity.',
    'Watts measure power: how fast energy is used. The watt is named after James Watt, who made the steam engine far better.',
    'One kilowatt is 1,000 watts. A 40-watt bulb left on for five hours uses 200 watt-hours of energy.',
    'Brightness is measured in lumens, not watts. Of two bulbs that give the same light, the one with fewer watts saves energy.',
    'Ohms measure resistance. A longer wire has more resistance, and a thicker one less.',
    'The ohm is named after Georg Ohm. Ohm\u2019s law says the current is the voltage divided by the resistance.'
  ];

  /* ---------- small drawings, the pictures' and the board's ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  /* a cell standing up, its button at the top */
  function cell(c, x, y, w, h) {
    var g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    g.addColorStop(0, '#2a2a2a'); g.addColorStop(0.45, '#5a5a5a'); g.addColorStop(1, '#1e1e1e');
    c.fillStyle = g; c.fillRect(x - w / 2, y - h / 2, w, h);
    c.fillStyle = '#d88a2a'; c.fillRect(x - w / 2, y - h / 2, w, h * 0.32);
    c.fillStyle = '#c8c8c8'; c.fillRect(x - w * 0.18, y - h / 2 - h * 0.06, w * 0.36, h * 0.06);
    c.fillStyle = '#b8b8b8'; c.fillRect(x - w / 2, y + h / 2 - 2, w, 3);
  }
  function zig(c, x0, y, x1, n, a) {
    var s = (x1 - x0) / (n * 2);
    c.beginPath(); c.moveTo(x0, y);
    for (var i = 0; i < n * 2; i++) c.lineTo(x0 + s * (i + 0.5), y + (i % 2 ? a : -a));
    c.lineTo(x1, y); c.stroke();
  }
  function bulbShape(c, x, y, r, glow, base) {
    if (glow) {
      var g = c.createRadialGradient(x, y, 2, x, y, r * 2.2);
      g.addColorStop(0, 'rgba(255,236,150,0.85)'); g.addColorStop(1, 'rgba(255,236,150,0)');
      c.fillStyle = g; circ(c, x, y, r * 2.2);
    }
    c.fillStyle = glow ? '#fff6c8' : 'rgba(230,240,250,0.85)'; circ(c, x, y, r);
    c.fillStyle = glow ? '#fff6c8' : 'rgba(230,240,250,0.85)'; c.fillRect(x - r * 0.45, y + r * 0.6, r * 0.9, r * 0.6);
    c.fillStyle = base || '#a8a8a8'; c.fillRect(x - r * 0.5, y + r * 1.15, r, r * 0.7);
    nib(c, 'rgba(90,90,90,0.6)', 1); for (var i = 0; i < 3; i++) sline(c, x - r * 0.5, y + r * 1.3 + i * r * 0.18, x + r * 0.5, y + r * 1.36 + i * r * 0.18);
    nib(c, glow ? '#e88a1a' : '#8a7a5a', 1.6);
    c.beginPath(); c.moveTo(x - r * 0.3, y + r * 0.7); c.lineTo(x - r * 0.3, y); c.arc(x, y, r * 0.3, Math.PI, 0); c.lineTo(x + r * 0.3, y + r * 0.7); c.stroke();
  }
  function text(c, s, x, y, col, size, w) {
    c.font = (w || 800) + ' ' + (size || 16) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col; c.fillText(s, x, y);
  }
  var LOOK = {
    aa: ['#d8e4ee', '#eef4f8'], pile: ['#e8dcc4', '#f4ecd8'], push: ['#7aa8d8', '#b8d4ee'],
    fuse: ['#e4e4e8', '#f4f4f6'], meter: ['#f0ead8', '#faf6ea'], past: ['#2a2e3a', '#3a4050'],
    box: ['#f4e2c0', '#faf0dc'], steam: ['#c8d4dc', '#e8eef2'], fewest: ['#2a2a3a', '#3a3a4e'],
    thin: ['#e8e4dc', '#f6f2ea'], georg: ['#d8c8a8', '#ece0c8'], resistor: ['#3a7a4a', '#4a8a5a']
  };

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var L = LOOK[id], i, x, y;
    var g = c.createLinearGradient(0, 54, 0, 302); g.addColorStop(0, L[0]); g.addColorStop(1, L[1]);
    c.fillStyle = g; c.fillRect(18, 54, 184, 248);
    if (id === 'aa') {
      c.save(); c.translate(110, 178); c.rotate(-0.35); cell(c, 0, 0, 52, 170); c.restore();
      c.save(); c.translate(110, 178); c.rotate(-0.35);
      text(c, 'AA', 0, -40, '#2a1a0a', 18); text(c, '1.5', 0, 20, '#f4f4f4', 26, 900); c.restore();
    } else if (id === 'pile') {
      /* the pile: copper, cloth and zinc, over and over, with a wire from each end */
      var top = 80, h = 9;
      for (i = 0; i < 18; i++) {
        var col = ['#c8743a', '#8a7a62', '#a8acb0'][i % 3];
        c.fillStyle = col; ell(c, 110, top + 16 + i * (h + 1), 44, 7);
        c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(66, top + 16 + i * (h + 1), 88, 3);
      }
      nib(c, '#5a4a3a', 3); sline(c, 66, 92, 52, 72); sline(c, 52, 72, 36, 72); sline(c, 66, 268, 50, 286); sline(c, 50, 286, 36, 286);
      nib(c, '#7a5a3a', 4); sline(c, 56, 70, 56, 290); sline(c, 164, 70, 164, 290);
    } else if (id === 'push') {
      /* a pressure gauge on a thick cable */
      nib(c, '#2a2a2a', 16); sline(c, 18, 230, 202, 230);
      nib(c, '#4a4a4a', 3); sline(c, 110, 222, 110, 196);
      c.fillStyle = '#f4f4f0'; circ(c, 110, 150, 52); nib(c, '#3a3a3a', 5); c.beginPath(); c.arc(110, 150, 52, 0, TAU); c.stroke();
      nib(c, '#3a3a3a', 2); for (i = 0; i <= 8; i++) { var a = Math.PI * (0.8 + i * 0.175); sline(c, 110 + Math.cos(a) * 40, 150 + Math.sin(a) * 40, 110 + Math.cos(a) * 47, 150 + Math.sin(a) * 47); }
      c.fillStyle = '#e8402a'; c.beginPath(); c.arc(110, 150, 46, Math.PI * 2.0, Math.PI * 2.2); c.arc(110, 150, 38, Math.PI * 2.2, Math.PI * 2.0, true); c.closePath(); c.fill();
      nib(c, '#c8281a', 3.5); sline(c, 110, 150, 110 + Math.cos(-0.35) * 40, 150 + Math.sin(-0.35) * 40); c.fillStyle = '#3a3a3a'; circ(c, 110, 150, 5);
      c.fillStyle = '#ffd84a'; for (i = 0; i < 3; i++) { x = 40 + i * 58; c.beginPath(); c.moveTo(x + 16, 230); c.lineTo(x, 222); c.lineTo(x, 238); c.closePath(); c.fill(); }
    } else if (id === 'fuse') {
      /* a plug with its cover off, and its fuse held up beside it */
      rect(c, '#2a2a2a', 34, 110, 100, 120); rect(c, '#3a3a3a', 40, 116, 88, 108);
      c.fillStyle = '#c8a24a'; c.fillRect(54, 128, 8, 30); c.fillRect(106, 128, 8, 30); c.fillRect(80, 186, 8, 30);
      nib(c, '#2a6ad8', 4); sline(c, 58, 160, 84, 236); nib(c, '#8a5a2a', 4); sline(c, 110, 160, 92, 236); nib(c, '#3a9a3a', 4); sline(c, 84, 186, 86, 236);
      c.save(); c.translate(150, 200); c.rotate(-0.5);
      c.fillStyle = '#c8c8c8'; c.fillRect(-14, -36, 28, 10); c.fillRect(-14, 26, 28, 10);
      c.fillStyle = '#f4ecd8'; c.fillRect(-12, -26, 24, 52); nib(c, 'rgba(0,0,0,0.25)', 1); c.strokeRect(-12, -26, 24, 52);
      text(c, '13', 0, 0, '#c8281a', 17); c.restore();
    } else if (id === 'meter') {
      /* a battery, a bulb and a round meter, all in one loop */
      nib(c, '#3a3a3a', 3.5); c.strokeRect(44, 104, 132, 150);
      c.fillStyle = LOOK.meter[1]; c.fillRect(30, 150, 28, 60);
      cell(c, 44, 180, 22, 54);
      c.fillStyle = LOOK.meter[0]; c.fillRect(150, 90, 40, 28); bulbShape(c, 152, 94, 13, true);
      c.fillStyle = '#f8f8f4'; circ(c, 110, 254, 24); nib(c, '#3a3a3a', 3); c.beginPath(); c.arc(110, 254, 24, 0, TAU); c.stroke();
      nib(c, '#c8281a', 2.5); sline(c, 110, 260, 122, 242); c.fillStyle = '#3a3a3a'; circ(c, 110, 260, 3);
      nib(c, '#e8402a', 2.5); for (i = 0; i < 3; i++) { x = 64 + i * 22; c.beginPath(); c.moveTo(x, 98); c.lineTo(x + 8, 104); c.lineTo(x, 110); c.stroke(); }
    } else if (id === 'past') {
      /* the inside of a wire, with electrons streaming past a dashed line */
      c.fillStyle = '#c8743a'; c.fillRect(18, 140, 184, 76); c.fillStyle = '#e8945a'; c.fillRect(18, 146, 184, 14);
      c.fillStyle = '#8acaff'; for (i = 0; i < 16; i++) circ(c, 26 + (i * 41) % 176, 154 + (i * 23) % 54, 5);
      nib(c, '#ffffff', 3); c.setLineDash([7, 5]); sline(c, 110, 120, 110, 236); c.setLineDash([]);
      c.fillStyle = '#ffd84a'; for (i = 0; i < 2; i++) { y = 104 + i * 148; c.beginPath(); c.moveTo(150, y); c.lineTo(128, y - 10); c.lineTo(128, y + 10); c.closePath(); c.fill(); nib(c, '#ffd84a', 5); sline(c, 70, y, 132, y); }
    } else if (id === 'box') {
      /* an old bulb's box, with the bulb in front */
      c.fillStyle = '#e8402a'; c.beginPath(); c.moveTo(50, 90); c.lineTo(160, 90); c.lineTo(176, 78); c.lineTo(66, 78); c.closePath(); c.fill();
      c.fillStyle = '#f4c838'; c.fillRect(50, 90, 110, 170); c.fillStyle = '#d8a828'; c.beginPath(); c.moveTo(160, 90); c.lineTo(176, 78); c.lineTo(176, 248); c.lineTo(160, 260); c.closePath(); c.fill();
      c.fillStyle = '#e8402a'; c.fillRect(50, 106, 110, 44); text(c, '40', 105, 128, '#ffffff', 30, 900);
      bulbShape(c, 105, 200, 22, false, '#c8a24a');
    } else if (id === 'steam') {
      /* a beam engine: its cylinder, its great beam and its wheel */
      c.fillStyle = '#8a8a8a'; c.fillRect(18, 262, 184, 40);
      c.fillStyle = '#6a5a4a'; c.fillRect(40, 170, 34, 92); c.fillStyle = '#7a6a5a'; c.fillRect(102, 120, 12, 142);
      nib(c, '#3a3a3a', 8); sline(c, 52, 112, 170, 128); c.fillStyle = '#3a3a3a'; circ(c, 108, 120, 7);
      nib(c, '#3a3a3a', 4); sline(c, 56, 114, 56, 170); sline(c, 164, 128, 150, 200);
      nib(c, '#2a2a2a', 6); c.beginPath(); c.arc(150, 218, 40, 0, TAU); c.stroke();
      nib(c, '#2a2a2a', 3); for (i = 0; i < 6; i++) { var b = i * Math.PI / 3; sline(c, 150, 218, 150 + Math.cos(b) * 38, 218 + Math.sin(b) * 38); }
      c.fillStyle = 'rgba(255,255,255,0.85)'; circ(c, 40, 150, 14); circ(c, 30, 128, 18); circ(c, 44, 100, 22); circ(c, 62, 76, 16);
    } else if (id === 'fewest') {
      /* two bulbs giving the same light */
      bulbShape(c, 66, 160, 26, true, '#b8b8b8');
      var x2 = 154;
      var g2 = c.createRadialGradient(x2, 160, 2, x2, 160, 57); g2.addColorStop(0, 'rgba(255,236,150,0.85)'); g2.addColorStop(1, 'rgba(255,236,150,0)');
      c.fillStyle = g2; circ(c, x2, 160, 57);
      c.fillStyle = '#fff8e0'; c.beginPath(); c.arc(x2, 160, 26, Math.PI * 0.95, Math.PI * 2.05); c.lineTo(x2 + 14, 186); c.lineTo(x2 - 14, 186); c.closePath(); c.fill();
      c.fillStyle = '#e8e8e8'; c.fillRect(x2 - 15, 186, 30, 14); c.fillStyle = '#b8b8b8'; c.fillRect(x2 - 13, 200, 26, 18);
      text(c, 'same light', 110, 262, '#fff4c8', 17);
    } else if (id === 'thin') {
      /* a long, thin coil of wire, and a short, thick piece */
      nib(c, '#b8642a', 2); c.beginPath(); c.moveTo(30, 110);
      for (i = 0; i <= 120; i++) { x = 30 + i * 1.33; c.lineTo(x, 110 + Math.sin(i * 0.55) * 18); }
      c.stroke();
      nib(c, '#b8642a', 18); sline(c, 70, 230, 150, 230);
      nib(c, '#e8945a', 5); sline(c, 72, 225, 148, 225);
      c.fillStyle = '#8a8a8a'; c.fillRect(22, 104, 8, 12); c.fillRect(190, 104, 8, 12); c.fillRect(60, 222, 10, 16); c.fillRect(150, 222, 10, 16);
    } else if (id === 'georg') {
      /* an old book lying open, with a circuit drawn on its page */
      c.fillStyle = '#6a3a1a'; c.fillRect(28, 96, 164, 172);
      c.fillStyle = '#fbf4e0'; c.fillRect(36, 102, 72, 160); c.fillRect(112, 102, 72, 160);
      nib(c, '#3a2a1a', 1.6); c.strokeRect(128, 140, 40, 56); c.fillStyle = '#fbf4e0'; c.fillRect(124, 160, 8, 16);
      nib(c, '#3a2a1a', 1.6); sline(c, 122, 162, 134, 162); sline(c, 125, 174, 131, 174); zig(c, 138, 140, 158, 3, 5);
      nib(c, 'rgba(60,40,20,0.45)', 1.5); for (i = 0; i < 9; i++) sline(c, 44, 116 + i * 15, 100, 116 + i * 15);
      for (i = 0; i < 3; i++) sline(c, 120, 214 + i * 15, 176, 214 + i * 15);
      nib(c, '#e8e0c8', 3); sline(c, 168, 80, 140, 128); c.fillStyle = '#e8e0c8'; c.beginPath(); c.moveTo(168, 80); c.quadraticCurveTo(190, 70, 196, 58); c.quadraticCurveTo(178, 86, 160, 92); c.closePath(); c.fill();
    } else if (id === 'resistor') {
      /* a resistor with its coloured bands, its legs pushed into a board */
      c.fillStyle = 'rgba(0,0,0,0.18)'; for (i = 0; i < 6; i++) for (var j = 0; j < 8; j++) circ(c, 34 + i * 30, 70 + j * 30, 3);
      nib(c, '#c8c8c8', 4); sline(c, 30, 178, 66, 178); sline(c, 154, 178, 190, 178);
      c.fillStyle = '#d8b888'; c.beginPath(); c.moveTo(66, 160); c.quadraticCurveTo(60, 178, 66, 196); c.lineTo(154, 196); c.quadraticCurveTo(160, 178, 154, 160); c.closePath(); c.fill();
      var bands = ['#7a4a2a', '#1a1a1a', '#d8281a', '#d8a828'], bx = [80, 98, 116, 140];
      for (i = 0; i < 4; i++) { c.fillStyle = bands[i]; c.fillRect(bx[i], 160, 8, 36); }
    }
    c.restore();
  }

  /* ---------- the board on the right: a little circuit ---------- */
  var BG = '#18161e';
  var IX = { volt: 238, amp: 284, watt: 330, ohm: 376 }, IY = 86;
  /* the loop: left, right, top and bottom of the wire */
  var LX = 244, RX = 372, TY = 170, BY = 256, MY = (TY + BY) / 2;
  function sign(c, k, x, y) {
    c.fillStyle = '#0a0a10'; circ(c, x, y, 15);
    if (k === 'volt') cell(c, x, y + 1, 9, 20);
    else if (k === 'amp') { nib(c, '#c8743a', 2.5); sline(c, x - 11, y, x + 11, y); c.fillStyle = '#8acaff'; circ(c, x - 5, y, 2.6); circ(c, x + 4, y, 2.6); }
    else if (k === 'watt') bulbShape(c, x, y - 3, 6, true);
    else { nib(c, '#d8b888', 2.2); zig(c, x - 11, y, x + 11, 3, 5); }
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-elecunits', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.lineCap = 'round'; e2.lineJoin = 'round';
      nib(e2, '#8a6a4a', 3); e2.strokeRect(LX, TY, RX - LX, BY - TY);
      e2.fillStyle = BG; e2.fillRect(LX - 14, MY - 22, 28, 44); e2.fillRect(286, TY - 14, 44, 28); e2.fillRect(RX - 10, MY - 22, 20, 44);
      cell(e2, LX, MY, 18, 40);
      bulbShape(e2, 308, TY - 4, 11, false);
      nib(e2, '#d8b888', 2.6); e2.save(); e2.translate(RX, MY); e2.rotate(Math.PI / 2); zig(e2, -22, 0, 22, 4, 6); e2.restore();
      nib(e2, '#8a6a4a', 3); sline(e2, LX, MY - 22, LX, MY - 20); sline(e2, LX, MY + 20, LX, MY + 22); sline(e2, 288, TY, 296, TY); sline(e2, 320, TY, 328, TY);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g; c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'volt') {
      /* the battery glows, and a big arrow pushes up out of it */
      nib(c, GOLD, 3); c.strokeRect(LX - 13, MY - 24, 26, 48);
      c.fillStyle = GOLD; c.beginPath(); c.moveTo(LX + 26, MY - 32); c.lineTo(LX + 16, MY - 14); c.lineTo(LX + 36, MY - 14); c.closePath(); c.fill();
      nib(c, GOLD, 5); sline(c, LX + 26, MY - 16, LX + 26, MY + 18);
    } else if (k === 'amp') {
      /* dots stream round the wire */
      c.fillStyle = GOLD;
      var per = 2 * (RX - LX) + 2 * (BY - TY), sh = (t * 40) % 24;
      for (var s = sh; s < per; s += 24) {
        var px, py, q = s;
        if (q < RX - LX) { px = LX + q; py = TY; } else if ((q -= RX - LX) < BY - TY) { px = RX; py = TY + q; }
        else if ((q -= BY - TY) < RX - LX) { px = RX - q; py = BY; } else { q -= RX - LX; px = LX; py = BY - q; }
        circ(c, px, py, 3.2);
      }
    } else if (k === 'watt') {
      /* the bulb lights up, its rays reaching out */
      bulbShape(c, 308, TY - 4, 11, true);
      nib(c, GOLD, 2.5); for (i = 0; i < 7; i++) { var a = Math.PI * (1.05 + i * 0.15); sline(c, 308 + Math.cos(a) * 18, TY - 4 + Math.sin(a) * 18, 308 + Math.cos(a) * 26, TY - 4 + Math.sin(a) * 26); }
    } else {
      /* the resistor in gold */
      nib(c, GOLD, 3.4); c.save(); c.translate(RX, MY); c.rotate(Math.PI / 2); zig(c, -22, 0, 22, 4, 6); c.restore();
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f2eef8'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { volt: 'the push', amp: 'the flow', watt: 'the power', ohm: 'holding it back' };

  /* the key at the side: the four signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.ElecUnits = GG.dr.kit('elecunits', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'elecunits', pre: 'eu', per: PER_DAY, order: order, qs: QS, facts: GG.UNIT_FACTS, next: 'nextCard',
    intro: 'Electricity is measured in four main units. Volts measure how hard it is pushed, amps how much of it flows, watts how fast its energy is used (the power), and ohms how much something holds the flow back.',
    q: 'Which unit is it measured in?',
    run: 'Watch the circuit\u2026', more: 'And a question about measuring electricity:',
    at: 'the electric units board'
  });
  GG.tableBase(SET, { label: ['ELECTRIC UNITS', 'units board'], prompt: ['Tap to sort the units of electricity', 'Tap to look at today\u2019s electric units cards'], spot: [225, 1180, 300, 13, true, 2], key: 'elecunits', pre: 'eu', hint: 'Near here there is an electric units board. Is each card measured in volts, amps, watts or ohms?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a battery and a bulb on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#18161e'; c.fillRect(-18, -46, 36, 30);
      cell(c, -8, -31, 7, 16);
      c.fillStyle = '#fff6c8'; circ(c, 6, -35, 5); c.fillStyle = '#a8a8a8'; c.fillRect(3, -31, 6, 4);
      nib(c, '#8a6a4a', 1.2); sline(c, -8, -40, 6, -40); sline(c, -8, -22, 6, -22); sline(c, 6, -27, 6, -22);
    }], draw: ['eu-stage', GG.dr.scene(SET, 'screen-elecunits', BG, '#f2eef8', '#f8f6fc', '#f2eef8', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
