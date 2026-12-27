/* Guin's Garden - v1.305: Motor, generator, electromagnet or solar cell?

   An electric machine board: on the left of the card, a picture of one of
   four machines that change energy from one kind to another, like an
   electric car's wheels turning, wind turbines on a hill, a crane lifting
   scrap iron or panels on a roof; on the right, a dark board with the
   four in little windows: a fan on a battery, a wind turbine and a bulb,
   a coil on an iron rod with paper clips, and a solar panel under the Sun.
   Each day three cards come up, one at a time, out of twelve, and she
   says which machine the card is about: a motor, a generator, an
   electromagnet or a solar cell. Then that window lights up in gold, and
   the machine works: the fan spins, the turbine turns and the bulb glows,
   the clips jump to the rod, or the Sun's light reaches the panel and the
   bulb glows. The circuit symbols board has a motor's symbol, but no table
   is about what these machines do.
   Every fact was checked (December 2026):
   - U.S. Energy Information Administration, "Electricity explained: how
     electricity is generated": most electricity generation is from
     generators based on Michael Faraday's discovery in 1831 that moving a
     magnet inside a coil of wire makes an electric current flow through
     the wire; an electric generator converts a form of energy into
     electricity; in a turbine generator a moving fluid (water, steam,
     combustion gases or air) pushes blades, which spin the rotor shaft of
     a generator; wind turbines use the wind to move the blades;
     hydroelectric turbines use moving water; solar photovoltaic cells
     convert sunlight directly into electricity.
   - EIA, "Magnets and electricity": generators convert kinetic energy
     (the energy of motion) into electrical energy.
   - EIA, "Solar explained: photovoltaics and electricity": a PV cell,
     commonly called a solar cell, is a nonmechanical device that converts
     sunlight directly into electricity; one cell makes only enough for
     small uses, such as calculators or wristwatches; cells are connected
     in weather-tight panels, and panels in groups to form an array; from
     the late 1950s PV cells were used to power U.S. space satellites.
   - National MagLab, "Electromagnets" (lesson plan): an electromagnet is a
     temporary magnet whose field is created by electric current; the
     field disappears when the current is turned off; wire wrapped round an
     iron rod and joined to a battery makes a weak electromagnet; coiling
     the wire concentrates the field in the centre of the coil;
     electromagnets are essential to motors, generators, speakers,
     computers and MRI machines, and are known for picking up heavy
     magnetic objects like scrap iron.
   - U.S. Department of Energy, Alternative Fuels Data Center, "How do
     all-electric cars work?": the traction battery pack powers the
     electric motor, which drives the wheels; some vehicles use motor
     generators that do both jobs.
   - TeachEngineering (University of Colorado Boulder), "Exploring electric
     motors": a dc motor changes electrical energy into mechanical energy
     through rotational motion; fixed magnets make the field the coil of
     thin copper wire turns in.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.elecmachines = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,24,34,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7005;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'motor', name: 'Motor', short: 'Motor', secret: 'Electricity to motion' },
    { id: 'gen', name: 'Generator', short: 'Generator', secret: 'Motion to electricity' },
    { id: 'emag', name: 'Electromagnet', short: 'Electromagnet', secret: 'A magnet you switch' },
    { id: 'solar', name: 'Solar cell', short: 'Solar cell', secret: 'Light to electricity' }
  ];
  var CARDS = [
    { id: 'wheels', k: 'motor', name: 'Turning the wheels', ask: 'In an all-electric car, it takes power from the big battery and drives the wheels.',
      says: 'Motor! An electric car\u2019s motor uses power from its battery to drive the wheels.' },
    { id: 'toy', k: 'motor', name: 'Spun by batteries', ask: 'Joined to batteries, it spins round, changing electrical energy into movement.',
      says: 'Motor! A motor changes electrical energy into movement, spinning round and round.' },
    { id: 'coil', k: 'motor', name: 'Coil and magnets', ask: 'Inside it, a coil of thin copper wire turns round between fixed magnets.',
      says: 'Motor! In a simple motor, a coil of copper wire turns between fixed magnets.' },
    { id: 'faraday', k: 'gen', name: 'Faraday in 1831', ask: 'In 1831 Michael Faraday found that moving a magnet inside a coil of wire makes a current flow.',
      says: 'Generator! Most of the world\u2019s generators are based on Faraday\u2019s discovery in 1831.' },
    { id: 'wind', k: 'gen', name: 'Blades in the wind', ask: 'The wind pushes the blades round, and the spinning shaft makes electricity.',
      says: 'Generator! A wind turbine\u2019s blades spin a generator.' },
    { id: 'dam', k: 'gen', name: 'Turbines in a dam', ask: 'Rushing water spins turbine blades at a dam, and their shaft turns it to make electricity.',
      says: 'Generator! Hydroelectric turbines use moving water to spin a generator.' },
    { id: 'scrap', k: 'emag', name: 'Lifting scrap iron', ask: 'Hanging from a crane, it picks up heavy scrap iron, and lets go when the current stops.',
      says: 'Electromagnet! Electromagnets pick up heavy scrap iron, and let go when the current is turned off.' },
    { id: 'off', k: 'emag', name: 'Only while it flows', ask: 'It is a magnet only while a current flows; turn the current off and the magnetism goes.',
      says: 'Electromagnet! Its magnetic field disappears when the current is turned off.' },
    { id: 'nail', k: 'emag', name: 'Wire round a rod', ask: 'A wire wrapped round an iron rod and joined to a battery makes one.',
      says: 'Electromagnet! A current-carrying wire coiled round an iron rod makes an electromagnet.' },
    { id: 'calc', k: 'solar', name: 'A calculator\u2019s strip', ask: 'A small dark strip on a calculator powers it from light, with no moving parts.',
      says: 'Solar cell! One solar cell makes only enough electricity for small things, like a calculator.' },
    { id: 'space', k: 'solar', name: 'Satellites in space', ask: 'Since the late 1950s, these have powered satellites, high above the Earth.',
      says: 'Solar cell! Since the late 1950s, solar cells have powered space satellites.' },
    { id: 'roof', k: 'solar', name: 'Panels on a roof', ask: 'Many of them, joined in weather-tight panels on a roof, turn sunlight into electricity.',
      says: 'Solar cell! Solar cells are joined in weather-tight panels, and panels in groups called arrays.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'who', q: 'Who found, in 1831, that a moving magnet makes a current flow in a coil of wire?',
      opts: ['Michael Faraday', 'Isaac Newton', 'Marie Curie'], right: 0,
      why: 'Michael Faraday found it in 1831, and most generators today are based on his discovery.' },
    { id: 'motor', q: 'What does an electric motor change electrical energy into?',
      opts: ['Movement', 'Moonlight', 'Rain'], right: 0,
      why: 'A motor changes electrical energy into movement, turning round and round.' },
    { id: 'off', q: 'What happens to an electromagnet when its current is turned off?',
      opts: ['It stops being a magnet', 'It gets stronger', 'It starts to glow'], right: 0,
      why: 'An electromagnet is a temporary magnet: its magnetic field disappears when the current is turned off.' },
    { id: 'need', q: 'What does a solar cell need, to make electricity?',
      opts: ['Light', 'Wind', 'Water'], right: 0,
      why: 'A solar cell changes sunlight directly into electricity, with no moving parts.' },
    { id: 'wind', q: 'What spins the generator in a wind turbine?',
      opts: ['The blades, pushed by the wind', 'A big battery', 'Sunlight'], right: 0,
      why: 'The wind pushes the blades round, and they spin the generator.' },
    { id: 'made', q: 'What makes an electromagnet\u2019s magnetism?',
      opts: ['An electric current', 'Ice', 'Sound'], right: 0,
      why: 'An electromagnet is a temporary magnet, and its magnetic field is made by an electric current.' },
    { id: 'array', q: 'What is a group of solar panels joined together called?',
      opts: ['An array', 'A battery', 'A turbine'], right: 0,
      why: 'Solar panels can be connected in groups to form an array.' },
    { id: 'dam', q: 'Which of these has a generator?',
      opts: ['A dam', 'A calculator strip', 'A fridge magnet'], right: 0,
      why: 'At a hydroelectric dam, moving water spins turbine blades that turn a generator.' }
  ];
  GG.ELECMACHINE_FACTS = [
    'A motor changes electrical energy into movement, and a generator changes movement into electrical energy.',
    'In 1831 Michael Faraday found that moving a magnet inside a coil of wire makes an electric current flow through the wire. Most generators today are based on his discovery.',
    'In a turbine generator, moving water, steam or air pushes blades round, and they spin the generator. Wind turbines and hydroelectric dams both work this way.',
    'An electric car\u2019s motor takes power from its battery and drives the wheels. Some cars have motor generators that can do both jobs.',
    'An electromagnet is a temporary magnet, made by an electric current. Its magnetic field disappears when the current is turned off.',
    'Coiling a wire that carries a current gathers its magnetic field in the middle of the coil. Wrapped round an iron rod, it makes an electromagnet.',
    'Electromagnets are used in motors, generators, speakers, computers and MRI machines, and to pick up heavy scrap iron.',
    'A solar cell changes sunlight directly into electricity, with no moving parts. One cell makes only enough for small things like calculators and wristwatches.',
    'Solar cells are joined in weather-tight panels, and panels in groups called arrays. Since the late 1950s, solar cells have powered space satellites.'
  ];

  /* ---------- small drawings ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', COPPER = '#d0803a';
  function fan(c, x, y, r, a, col) {
    c.fillStyle = col;
    for (var i = 0; i < 3; i++) { c.save(); c.translate(x, y); c.rotate(a + i * TAU / 3); ell(c, r * 0.55, 0, r * 0.5, r * 0.2); c.restore(); }
    c.fillStyle = '#404850'; circ(c, x, y, r * 0.18);
  }
  function battery(c, x, y, w, h) {
    rect(c, '#2a2e36', x, y, w, h); rect(c, '#d8a020', x, y, w * 0.4, h);
    rect(c, '#a0a4ac', x + w, y + h * 0.3, w * 0.08, h * 0.4);
  }
  function turbine(c, x, y, h, a, col) {
    nib(c, col || '#e8ecf0', Math.max(1.5, h * 0.06)); sline(c, x, y, x, y - h);
    c.fillStyle = col || '#e8ecf0';
    for (var i = 0; i < 3; i++) { c.save(); c.translate(x, y - h); c.rotate(a + i * TAU / 3); ell(c, 0, -h * 0.28, h * 0.05, h * 0.28); c.restore(); }
    circ(c, x, y - h, h * 0.06);
  }
  function bulb(c, x, y, r, on) {
    if (on) { c.fillStyle = 'rgba(255,230,120,0.35)'; circ(c, x, y, r * 2); }
    c.fillStyle = on ? '#fff0a0' : '#c8ccd0'; circ(c, x, y, r);
    rect(c, '#808890', x - r * 0.45, y + r * 0.8, r * 0.9, r * 0.7);
  }
  function rod(c, x, y, len, w) {
    rect(c, '#8a9098', x, y - w / 2, len, w);
    nib(c, COPPER, Math.max(1.4, w * 0.3));
    for (var i = 0; i < 7; i++) { var px = x + len * 0.15 + i * len * 0.1; sline(c, px, y - w * 0.9, px + len * 0.05, y + w * 0.9); }
  }
  function clip(c, x, y, s, col) {
    nib(c, col || '#c0c8d0', Math.max(1, 1.4 * s));
    c.beginPath(); c.moveTo(x, y + 5 * s); c.lineTo(x, y - 4 * s); c.arc(x + 2 * s, y - 4 * s, 2 * s, Math.PI, 0); c.lineTo(x + 4 * s, y + 3 * s); c.stroke();
  }
  function panel(c, x, y, w, h, col) {
    rect(c, '#c0c8d0', x - 1.5, y - 1.5, w + 3, h + 3);
    rect(c, col || '#20407a', x, y, w, h);
    nib(c, 'rgba(160,190,240,0.55)', 1);
    for (var i = 1; i < 4; i++) sline(c, x + w * i / 4, y, x + w * i / 4, y + h);
    for (i = 1; i < 3; i++) sline(c, x, y + h * i / 3, x + w, y + h * i / 3);
  }
  function sun(c, x, y, r, col) {
    c.fillStyle = col || '#ffd040'; circ(c, x, y, r);
    nib(c, col || '#ffd040', Math.max(1.4, r * 0.18));
    for (var i = 0; i < 8; i++) { var a = i * TAU / 8; sline(c, x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3, x + Math.cos(a) * r * 1.7, y + Math.sin(a) * r * 1.7); }
  }
  function coilLoops(c, x, y, w, h, n) {
    nib(c, COPPER, 3);
    for (var i = 0; i < n; i++) { var px = x + i * w / n; c.beginPath(); c.ellipse(px + w / (2 * n), y, w / (2 * n), h / 2, 0, 0, TAU); c.stroke(); }
  }
  var LOOK = {
    wheels: '#c8dcec', toy: '#e8e0d0', coil: '#dcd8e8', faraday: '#e8e4d8', wind: '#a8d0ec', dam: '#b8d8b0',
    scrap: '#d8dce4', off: '#e4e0d8', nail: '#e8e4dc', calc: '#f0e8c8', space: '#10142a', roof: '#a8d4f0'
  };

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'wheels') {
      /* an electric car, its battery under the floor and the motor at the wheel */
      c.fillStyle = '#707880'; c.fillRect(18, 250, 184, 52);
      nib(c, '#f4f4f0', 3); for (i = 0; i < 4; i++) sline(c, 24 + i * 50, 276, 50 + i * 50, 276);
      c.fillStyle = '#3a7ac0'; c.beginPath(); c.moveTo(30, 230); c.lineTo(36, 190); c.lineTo(70, 160); c.lineTo(140, 158); c.lineTo(176, 190); c.lineTo(194, 196); c.lineTo(194, 230); c.closePath(); c.fill();
      c.fillStyle = '#c8e4f8'; c.beginPath(); c.moveTo(48, 190); c.lineTo(74, 168); c.lineTo(104, 168); c.lineTo(104, 190); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(112, 168); c.lineTo(138, 168); c.lineTo(164, 190); c.lineTo(112, 190); c.closePath(); c.fill();
      rect(c, '#40c070', 60, 218, 90, 12);
      c.fillStyle = '#202428'; circ(c, 62, 236, 18); circ(c, 162, 236, 18);
      c.fillStyle = '#a0a8b0'; circ(c, 62, 236, 8); circ(c, 162, 236, 8);
      rect(c, '#d0803a', 146, 210, 22, 14);
      nib(c, 'rgba(40,40,40,0.5)', 2); c.beginPath(); c.arc(162, 236, 24, -0.4, 0.9); c.stroke();
    } else if (id === 'toy') {
      /* a battery joined to a little motor, its propeller spinning */
      battery(c, 40, 220, 60, 26);
      nib(c, '#c83a2a', 3); c.beginPath(); c.moveTo(105, 233); c.quadraticCurveTo(126, 236, 122, 200); c.stroke();
      nib(c, '#202428', 3); c.beginPath(); c.moveTo(40, 233); c.quadraticCurveTo(30, 180, 120, 186); c.stroke();
      rect(c, '#a0a8b0', 104, 160, 36, 40); rect(c, '#808890', 140, 174, 8, 12);
      fan(c, 152, 180, 34, 0.4, '#e05a3a');
      nib(c, 'rgba(60,60,60,0.45)', 2); c.beginPath(); c.arc(152, 180, 44, -1.2, 0.2); c.stroke(); c.beginPath(); c.arc(152, 180, 44, 1.9, 3.3); c.stroke();
    } else if (id === 'coil') {
      /* a coil of copper wire turning between a red and a blue magnet */
      rect(c, '#d84a3a', 24, 120, 44, 110); rect(c, '#3a6ac8', 152, 120, 44, 110);
      c.font = '800 22px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff';
      c.fillText('N', 46, 175); c.fillText('S', 174, 175);
      nib(c, COPPER, 5); c.strokeRect(84, 140, 52, 70); nib(c, '#e8a060', 2); c.strokeRect(88, 144, 44, 62);
      nib(c, '#606870', 4); sline(c, 110, 210, 110, 250);
      nib(c, 'rgba(40,40,40,0.55)', 3); c.beginPath(); c.arc(110, 175, 52, -2.6, -0.6); c.stroke();
      c.fillStyle = 'rgba(40,40,40,0.55)'; c.beginPath(); c.moveTo(152, 145); c.lineTo(146, 130); c.lineTo(160, 132); c.fill();
    } else if (id === 'faraday') {
      /* a bar magnet pushed into a coil of wire, and a meter's needle swinging */
      coilLoops(c, 100, 150, 70, 60, 7);
      rect(c, '#d84a3a', 30, 140, 40, 20); rect(c, '#3a6ac8', 70, 140, 40, 20);
      nib(c, 'rgba(40,40,40,0.5)', 3); sline(c, 36, 120, 86, 120); c.fillStyle = 'rgba(40,40,40,0.5)'; c.beginPath(); c.moveTo(92, 120); c.lineTo(82, 114); c.lineTo(82, 126); c.fill();
      nib(c, '#202428', 2); c.beginPath(); c.moveTo(104, 180); c.quadraticCurveTo(100, 250, 80, 250); c.stroke(); c.beginPath(); c.moveTo(166, 180); c.quadraticCurveTo(170, 250, 150, 250); c.stroke();
      c.fillStyle = '#f8f4e8'; c.beginPath(); c.arc(115, 262, 34, Math.PI, 0); c.closePath(); c.fill();
      nib(c, '#404850', 2); c.beginPath(); c.arc(115, 262, 34, Math.PI, 0); c.closePath(); c.stroke();
      nib(c, '#c83a2a', 3); sline(c, 115, 262, 136, 238);
    } else if (id === 'wind') {
      /* wind turbines on a green hill */
      c.fillStyle = '#6aa850'; c.beginPath(); c.moveTo(18, 302); c.lineTo(18, 250); c.quadraticCurveTo(110, 210, 202, 246); c.lineTo(202, 302); c.fill();
      turbine(c, 70, 240, 130, 0.3); turbine(c, 156, 236, 100, 1.2);
      nib(c, 'rgba(255,255,255,0.85)', 3); for (i = 0; i < 4; i++) sline(c, 22, 80 + i * 26, 56, 80 + i * 26);
    } else if (id === 'dam') {
      /* water rushing down through a dam to a turbine */
      c.fillStyle = '#4a88c8'; c.fillRect(18, 110, 60, 192);
      c.fillStyle = '#b0b0a8'; c.beginPath(); c.moveTo(78, 90); c.lineTo(110, 90); c.lineTo(150, 302); c.lineTo(78, 302); c.closePath(); c.fill();
      nib(c, '#3a6aa0', 12); c.beginPath(); c.moveTo(70, 200); c.quadraticCurveTo(110, 220, 132, 262); c.stroke();
      c.fillStyle = '#5a96d0'; c.fillRect(150, 268, 52, 34);
      fan(c, 136, 266, 20, 0.6, '#e8e8e0');
      rect(c, '#707880', 152, 216, 36, 30); nib(c, '#404850', 4); sline(c, 136, 266, 160, 246);
    } else if (id === 'scrap') {
      /* a crane's round electromagnet lifting scrap iron */
      nib(c, '#e0a020', 8); sline(c, 20, 80, 150, 70);
      nib(c, '#303438', 2); sline(c, 120, 72, 120, 132);
      c.fillStyle = '#505860'; ell(c, 120, 142, 34, 12); c.fillRect(86, 132, 68, 10);
      /* bent, rusty pieces of iron, held to the magnet's face */
      var junk = function (x0, y0, s0, col) {
        c.fillStyle = col; c.beginPath(); c.moveTo(x0 - 14 * s0, y0 - 4 * s0); c.lineTo(x0 + 6 * s0, y0 - 7 * s0); c.lineTo(x0 + 16 * s0, y0 + 2 * s0);
        c.lineTo(x0 + 4 * s0, y0 + 8 * s0); c.lineTo(x0 - 10 * s0, y0 + 6 * s0); c.closePath(); c.fill();
        nib(c, 'rgba(0,0,0,0.3)', 1.5); sline(c, x0 - 8 * s0, y0, x0 + 8 * s0, y0 - 2 * s0);
      };
      junk(100, 160, 1.2, '#8a6450'); junk(130, 162, 1.1, '#6a7078'); junk(116, 174, 0.9, '#7a5a48'); junk(146, 156, 0.7, '#5a6068');
      nib(c, '#6a7078', 4); sline(c, 88, 168, 106, 186);
      c.fillStyle = '#5a4a40'; c.fillRect(18, 270, 184, 32);
      junk(40, 264, 1.1, '#8a6450'); junk(72, 268, 0.9, '#6a7078'); junk(160, 264, 1.2, '#7a5a48'); junk(186, 270, 0.9, '#5a6068');
    } else if (id === 'off') {
      /* the switch is open, so the clips fall away */
      rod(c, 60, 120, 100, 18);
      battery(c, 50, 210, 54, 24);
      nib(c, '#202428', 3); c.beginPath(); c.moveTo(70, 120); c.lineTo(30, 120); c.lineTo(30, 222); c.lineTo(50, 222); c.stroke();
      c.beginPath(); c.moveTo(108, 222); c.lineTo(130, 222); c.stroke(); c.beginPath(); c.moveTo(130, 222); c.lineTo(156, 206); c.stroke(); c.beginPath(); c.moveTo(160, 222); c.lineTo(190, 222); c.lineTo(190, 120); c.lineTo(160, 120); c.stroke();
      c.fillStyle = '#202428'; circ(c, 130, 222, 4); circ(c, 160, 222, 4);
      for (i = 0; i < 5; i++) { clip(c, 96 + i * 14, 160 + (i % 2) * 30 + i * 8, 2); }
      nib(c, 'rgba(40,40,40,0.4)', 2); for (i = 0; i < 3; i++) sline(c, 100 + i * 24, 146, 100 + i * 24, 158);
    } else if (id === 'nail') {
      /* wire coiled round an iron rod, joined to a battery, holding clips */
      rod(c, 50, 130, 120, 20);
      battery(c, 70, 230, 60, 26);
      nib(c, '#c83a2a', 3); c.beginPath(); c.moveTo(68, 120); c.quadraticCurveTo(30, 160, 70, 243); c.stroke();
      c.beginPath(); c.moveTo(150, 140); c.quadraticCurveTo(180, 200, 136, 243); c.stroke();
      for (i = 0; i < 4; i++) clip(c, 172 + (i % 2) * 8, 150 + i * 14, 2);
    } else if (id === 'calc') {
      /* a calculator with a solar strip, in a sunbeam */
      sun(c, 172, 82, 14);
      c.fillStyle = 'rgba(255,220,100,0.25)'; c.beginPath(); c.moveTo(160, 90); c.lineTo(60, 150); c.lineTo(110, 170); c.closePath(); c.fill();
      rect(c, '#505860', 50, 120, 110, 170);
      rect(c, '#2a2a3a', 64, 132, 82, 16);
      nib(c, 'rgba(120,120,170,0.6)', 1); for (i = 1; i < 4; i++) sline(c, 64 + i * 20.5, 132, 64 + i * 20.5, 148);
      rect(c, '#c8d8b0', 64, 156, 82, 26);
      for (i = 0; i < 12; i++) rect(c, '#e8e8e0', 64 + (i % 4) * 21, 192 + Math.floor(i / 4) * 30, 16, 22);
    } else if (id === 'space') {
      /* a satellite with solar wings, above the curve of the Earth */
      c.fillStyle = 'rgba(255,255,240,0.85)'; for (i = 0; i < 24; i++) circ(c, 22 + (i * 71) % 178, 60 + (i * 37) % 170, i % 3 ? 1.1 : 1.7);
      c.fillStyle = '#3a7ac8'; c.beginPath(); c.arc(110, 470, 220, 0, TAU); c.fill();
      c.fillStyle = '#5aa050'; ell(c, 70, 272, 30, 12);
      panel(c, 30, 130, 56, 30); panel(c, 134, 130, 56, 30);
      nib(c, '#c0c8d0', 3); sline(c, 86, 145, 134, 145);
      rect(c, '#d8b040', 96, 128, 28, 34);
    } else if (id === 'roof') {
      /* solar panels on a house roof in the sunshine */
      sun(c, 50, 86, 16);
      c.fillStyle = '#e8dcc8'; c.fillRect(40, 196, 140, 106);
      c.fillStyle = '#a04a3a'; c.beginPath(); c.moveTo(26, 200); c.lineTo(110, 126); c.lineTo(194, 200); c.closePath(); c.fill();
      c.save(); c.translate(110, 126); c.rotate(0.72); panel(c, 10, 6, 34, 20); panel(c, 50, 6, 34, 20); c.restore();
      rect(c, '#6a4a3a', 96, 250, 26, 52); rect(c, '#a8d4f0', 54, 214, 28, 24); rect(c, '#a8d4f0', 138, 214, 28, 24);
      c.fillStyle = '#6aa850'; c.fillRect(18, 296, 184, 6);
    }
    c.restore();
  }

  /* ---------- the board on the right: four little windows ---------- */
  var BG = '#141822';
  var IX = { motor: 238, gen: 284, emag: 330, solar: 376 }, IY = 86;
  var WIN = { motor: [220, 138], gen: [310, 138], emag: [220, 206], solar: [310, 206] }, WW = 86, WH = 64;
  /* each window's machine; on: working, a: its turn */
  function machine(c, k, x, y, on, a, t) {
    if (k === 'motor') {
      battery(c, x + 6, y + 40, 30, 14);
      nib(c, on ? GOLD : '#606870', 2); sline(c, x + 38, y + 47, x + 48, y + 47); sline(c, x + 48, y + 47, x + 52, y + 36);
      rect(c, '#808890', x + 46, y + 22, 16, 16);
      fan(c, x + 66, y + 30, 16, on ? t * 9 : 0.3, on ? GOLD : '#9098a0');
    } else if (k === 'gen') {
      turbine(c, x + 24, y + 60, 40, on ? t * 3 : 0.3, on ? GOLD : '#b0b8c0');
      nib(c, on ? GOLD : '#606870', 2); sline(c, x + 28, y + 56, x + 60, y + 56); sline(c, x + 60, y + 56, x + 64, y + 44);
      bulb(c, x + 66, y + 30, 9, on && Math.sin(t * 6) > -0.6);
    } else if (k === 'emag') {
      rod(c, x + 14, y + 22, 50, 12);
      battery(c, x + 22, y + 44, 30, 14);
      nib(c, on ? GOLD : '#606870', 2); sline(c, x + 16, y + 22, x + 10, y + 51); sline(c, x + 10, y + 51, x + 22, y + 51); sline(c, x + 62, y + 22, x + 66, y + 51); sline(c, x + 66, y + 51, x + 56, y + 51);
      var up = on ? clamp(a * 2, 0, 1) : 0;
      for (var i = 0; i < 3; i++) clip(c, x + 70 + i * 4, y + 56 - up * (26 - i * 4), 1.2, on ? GOLD : '#a0a8b0');
    } else {
      sun(c, x + 14, y + 14, 7, on ? GOLD : '#a09050');
      if (on) { nib(c, 'rgba(255,216,74,0.7)', 2); for (var j = 0; j < 3; j++) { var p = (t * 1.5 + j / 3) % 1; sline(c, x + 20 + p * 20, y + 20 + p * 14, x + 24 + p * 20, y + 23 + p * 14); } }
      c.save(); c.translate(x + 44, y + 38); c.rotate(0.35); panel(c, -14, -9, 28, 18, on ? '#2a5aa8' : '#20304a'); c.restore();
      nib(c, on ? GOLD : '#606870', 2); sline(c, x + 52, y + 48, x + 66, y + 48); sline(c, x + 66, y + 48, x + 70, y + 40);
      bulb(c, x + 72, y + 30, 8, on);
    }
  }
  function sign(c, k, x, y, gold) {
    c.fillStyle = '#0a0c12'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'motor') fan(c, x, y, 13, 0.4, gold ? GOLD : '#e05a3a');
    else if (k === 'gen') turbine(c, x, y + 14, 24, 0.3, gold ? GOLD : '#e8ecf0');
    else if (k === 'emag') { rod(c, x - 11, y - 2, 22, 7); clip(c, x + 6, y + 8, 1.2, gold ? GOLD : '#c0c8d0'); }
    else { c.save(); c.translate(x, y); c.rotate(0.3); panel(c, -10, -7, 20, 14, gold ? '#b08a20' : '#2a5aa8'); c.restore(); }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-elecmachines', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      KINDS.forEach(function (K) {
        var W = WIN[K.id];
        rect(e2, '#1e2430', W[0], W[1], WW, WH);
        machine(e2, K.id, W[0], W[1], false, 0, 0);
        e2.fillStyle = 'rgba(20,24,34,0.45)'; e2.fillRect(W[0], W[1], WW, WH);
      });
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1), W = WIN[k];
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    /* the card's window, bright, and its machine working */
    rect(c, '#283244', W[0], W[1], WW, WH);
    machine(c, k, W[0], W[1], true, e, t);
    nib(c, GOLD, 3); c.strokeRect(W[0] + 1.5, W[1] + 1.5, WW - 3, WH - 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef2f8'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { motor: 'power into motion', gen: 'motion into power', emag: 'a switch-on magnet', solar: 'light into power' };

  /* the key at the side: the four machines */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.ElecMachines = GG.dr.kit('elecmachines', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'elecmachines', pre: 'qm', per: PER_DAY, order: order, qs: QS, facts: GG.ELECMACHINE_FACTS, next: 'nextCard',
    intro: 'Some machines change energy from one kind to another. A motor turns electricity into movement, a generator turns movement into electricity, an electromagnet is a magnet made by electricity, and a solar cell turns light into electricity.',
    q: 'Which machine is the card about?',
    run: 'Watch the board\u2026', more: 'And a question about electric machines:',
    at: 'the electric machine board'
  });
  GG.tableBase(SET, { label: ['ELECTRIC MACHINES', 'electric machine board'], prompt: ['Tap to see what four machines do', 'Tap to look at today\u2019s electric machine cards'], spot: [232, -1180, 300, 13, true, 2], key: 'elecmachines', pre: 'qm', hint: 'Near here there is an electric machine board. Is each card about a motor, a generator, an electromagnet or a solar cell?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a fan and a solar panel on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#141822'; c.fillRect(-18, -46, 36, 30);
      fan(c, -7, -32, 8, 0.4, '#e05a3a');
      c.save(); c.translate(8, -28); c.rotate(0.3); panel(c, -6, -5, 12, 10); c.restore();
    }], draw: ['qm-stage', GG.dr.scene(SET, 'screen-elecmachines', BG, '#eef2f8', '#f4f6fa', '#eef2f8', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
