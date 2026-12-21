/* Guin's Garden - v1.169: Which kind of energy?

   A little table with a light bulb, a spring and a small drum on it. Each
   day three cards come up, one at a time, out of twelve: sunshine, radio
   waves, heat deep in the Earth, jiggling particles, the wind, a bike
   speeding downhill, a vibrating string, a drum, lightning, electrons in a
   wire, a battery, and coal and gas. She says which kind of energy each
   one is: light, heat, motion, sound, electrical or chemical. Then the
   picture comes alive.

   Every fact was checked (December 2026), in the U.S. Energy Information
   Administration's Energy Kids, "Forms of energy": energy is either
   potential (stored, and energy of position) or kinetic (the motion of
   waves, electrons, atoms, molecules, substances and objects); radiant
   energy is electromagnetic energy that travels in waves, and includes
   visible light, x-rays, gamma rays and radio waves; sunshine is radiant
   energy, which provides the fuel and warmth that make life on Earth
   possible; thermal energy, or heat, comes from the movement of atoms and
   molecules in a substance, and heat increases when they move faster;
   geothermal energy is the thermal energy in the earth; motion energy is
   energy stored in the movement of objects, and wind is an example; sound
   is the movement of energy through substances in waves, produced when a
   force makes an object or substance vibrate; electrical energy is
   delivered by tiny charged particles called electrons, typically moving
   through a wire, and lightning is an example; chemical energy is energy
   stored in the bonds of atoms and molecules, and batteries, biomass,
   petroleum, natural gas and coal are examples; burning wood turns
   chemical energy into thermal energy; stretched rubber bands and
   compressed springs store mechanical energy; a person riding a bicycle
   down a steep hill turns gravitational energy into motion energy. And
   (as in loudness.js and orchestra.js) Oak National Academy: sounds are
   made when an object vibrates; San Francisco Symphony: percussion
   instruments make sounds when they are hit.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.energy = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'light', 'heat', 'motion',
   'sound', 'elec' or 'chem'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the water model */
  var WAIT = 2925;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var KINDS = [
    { id: 'light', name: 'Light', secret: 'Travels in waves', col: '#f0c030' },
    { id: 'heat', name: 'Heat', secret: 'Particles moving', col: '#e8603a' },
    { id: 'motion', name: 'Motion', secret: 'Things moving', col: '#4aa0d8' },
    { id: 'sound', name: 'Sound', secret: 'Made by vibrating', col: '#9a6ad0' },
    { id: 'elec', name: 'Electrical', secret: 'Electrons on the move', col: '#e0b020' },
    { id: 'chem', name: 'Chemical', secret: 'Stored in molecules', col: '#5aa85a' }
  ];
  var CARDS = [
    { id: 'sun', k: 'light', name: 'Sunshine', ask: 'Sunshine, travelling to Earth in waves.',
      says: 'Light! Sunshine is radiant energy. It travels in waves, and gives the fuel and warmth for life on Earth.' },
    { id: 'radio', k: 'light', name: 'Radio waves', ask: 'Radio waves and x-rays, which travel in waves just like the light we see.',
      says: 'Light! Radio waves, x-rays and the light we see are all radiant energy, travelling in waves.' },
    { id: 'geo', k: 'heat', name: 'Deep in the Earth', ask: 'The heat deep inside the Earth, called geothermal energy.',
      says: 'Heat! Geothermal energy is the thermal energy, or heat, in the Earth.' },
    { id: 'jiggle', k: 'heat', name: 'Faster particles', ask: 'The atoms and molecules in something moving faster and faster.',
      says: 'Heat! Thermal energy comes from atoms and molecules moving. When they move faster, there is more heat.' },
    { id: 'wind', k: 'motion', name: 'The wind', ask: 'Air rushing along, bending the grass as it goes.',
      says: 'Motion! Motion energy is the energy of moving things. The wind is an example.' },
    { id: 'hill', k: 'motion', name: 'Down a steep hill', ask: 'A bike speeding faster and faster down a steep hill.',
      says: 'Motion! Riding a bike down a steep hill turns gravitational energy into motion energy.' },
    { id: 'string', k: 'sound', name: 'A twanging string', ask: 'A string shaking back and forth after it has been plucked.',
      says: 'Sound! Sound is made when a force makes something vibrate, and it travels through things in waves.' },
    { id: 'drum', k: 'sound', name: 'A drum', ask: 'A drum being hit, its skin shaking back and forth.',
      says: 'Sound! Hitting the drum makes its skin vibrate, and that makes the sound.' },
    { id: 'bolt', k: 'elec', name: 'Lightning', ask: 'A giant flash in a storm.',
      says: 'Electrical! Lightning is an example of electrical energy.' },
    { id: 'wire', k: 'elec', name: 'Along a wire', ask: 'Tiny charged particles called electrons, moving along a wire.',
      says: 'Electrical! Electrical energy is carried by tiny particles called electrons, usually moving through a wire.' },
    { id: 'battery', k: 'chem', name: 'A battery', ask: 'Energy stored inside a battery, ready to be used.',
      says: 'Chemical! A battery stores chemical energy, in the bonds of its atoms and molecules.' },
    { id: 'coal', k: 'chem', name: 'Coal and gas', ask: 'Energy stored in coal, petroleum and natural gas.',
      says: 'Chemical! Coal, petroleum and natural gas store chemical energy. Burning them turns it into heat.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'waves', q: 'Which of these travels in waves, like light?',
      opts: ['Radio waves', 'A lump of coal', 'A rubber band'], right: 0,
      why: 'Radio waves are radiant energy, like light, and travel in waves.' },
    { id: 'battery', q: 'What kind of energy does a battery store?',
      opts: ['Chemical energy', 'Sound energy', 'Gravitational energy'], right: 0,
      why: 'A battery stores chemical energy, in the bonds of atoms and molecules.' },
    { id: 'wind', q: 'Wind is an example of which kind of energy?',
      opts: ['Motion energy', 'Chemical energy', 'Nuclear energy'], right: 0,
      why: 'Motion energy is the energy of moving things, and wind is an example.' },
    { id: 'vib', q: 'Sound is made when a force makes something...',
      opts: ['vibrate', 'freeze', 'shine'], right: 0,
      why: 'Sound is made when a force makes an object vibrate.' },
    { id: 'geo', q: 'What is geothermal energy?',
      opts: ['The heat inside the Earth', 'Light from the Moon', 'Energy in wind'], right: 0,
      why: 'Geothermal energy is the thermal energy, or heat, in the Earth.' },
    { id: 'bolt', q: 'Lightning is an example of which kind of energy?',
      opts: ['Electrical energy', 'Gravitational energy', 'Stored chemical energy'], right: 0,
      why: 'Lightning is an example of electrical energy.' },
    { id: 'spring', q: 'A stretched rubber band stores which kind of energy?',
      opts: ['Mechanical energy', 'Radiant energy', 'Electrical energy'], right: 0,
      why: 'Stretched rubber bands and squashed springs store mechanical energy.' },
    { id: 'hill', q: 'Riding a bike down a steep hill turns gravitational energy into...',
      opts: ['motion energy', 'chemical energy', 'radio waves'], right: 0,
      why: 'Going down a steep hill turns gravitational energy into motion energy.' }
  ];

  GG.ENERGY_FACTS = [
    'Energy comes in many forms. Some is stored, like chemical energy, and some is energy on the move, like light, heat, motion and sound.',
    'Radiant energy travels in waves. Visible light, x-rays, gamma rays and radio waves are all radiant energy.',
    'Sunshine is radiant energy. It gives the fuel and warmth for life on Earth.',
    'Thermal energy, or heat, comes from atoms and molecules moving. Geothermal energy is the heat in the Earth.',
    'Motion energy is the energy of moving things. The wind is an example.',
    'Sound is made when a force makes something vibrate, and it travels through things in waves.',
    'Electrical energy is carried by tiny charged particles called electrons, usually moving through a wire. Lightning is electrical energy too.',
    'Chemical energy is stored in the bonds of atoms and molecules. Batteries, coal, petroleum and natural gas all hold chemical energy.',
    'Energy changes form. Riding down a steep hill turns gravitational energy into motion energy, and burning wood turns chemical energy into heat.'
  ];

  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fill(); }
  function oval(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function poly(c, P) { pen(c, P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); shut(c); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function kindOf(id) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i]; return KINDS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('energy-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  var label = GG.dr.cardLabel;
  function arcs(c, x, y, a, t, e, col) {
    for (var i = 0; i < 3; i++) {
      var r = 14 + ((t * 60 + i * 30) % 90), al = e * (1 - r / 110);
      if (al <= 0) continue;
      nib(c, col + al.toFixed(3) + ')', 3); c.beginPath(); c.arc(x, y, r, a - 0.6, a + 0.6); c.stroke();
    }
  }
  /* each card's picture; t is the time (0 before it runs), e how far in */
  function picture(c, C, t, e) {
    var i, u, x, y;
    c.lineCap = 'round'; c.lineJoin = 'round';
    switch (C.id) {
      case 'sun':
        rect(c, '#bfe4f8', 10, 40, 400, 230); rect(c, '#7ab85a', 10, 270, 400, 66);
        c.fillStyle = '#f8d040'; circ(c, 90, 100, 34);
        nib(c, '#f8d040', 3);
        for (i = 0; i < 10; i++) { var a = i / 10 * TAU + t * 0.4; sline(c, 90 + Math.cos(a) * 42, 100 + Math.sin(a) * 42, 90 + Math.cos(a) * 54, 100 + Math.sin(a) * 54); }
        for (i = 0; i < 3; i++) {
          nib(c, 'rgba(240,180,30,' + (0.3 + 0.6 * e).toFixed(3) + ')', 2.5); c.beginPath();
          for (u = 0; u <= 1.001; u += 0.05) { x = 120 + u * 200; y = 120 + i * 30 + u * 120 + Math.sin(u * 18 - t * 8) * 5; if (u === 0) c.moveTo(x, y); else c.lineTo(x, y); }
          c.stroke();
        }
        c.fillStyle = '#4a9a3a'; for (i = 0; i < 4; i++) { x = 300 + i * 22; poly(c, [x - 6, 272, x, 250 - i * 4, x + 6, 272]); }
        break;
      case 'radio':
        rect(c, '#d8ecf8', 10, 40, 400, 230); rect(c, '#8ab86a', 10, 270, 400, 66);
        nib(c, '#8a8a92', 4); sline(c, 80, 270, 100, 110); sline(c, 120, 270, 100, 110); sline(c, 86, 220, 114, 220); sline(c, 92, 170, 108, 170);
        c.fillStyle = '#e04040'; circ(c, 100, 106, 6);
        arcs(c, 100, 106, 0, t, 0.4 + 0.6 * e, 'rgba(240,160,30,');
        rect(c, '#6a4a3a', 290, 238, 70, 40); c.fillStyle = '#2a2a2a'; circ(c, 312, 258, 12); rect(c, '#e8d8b0', 332, 248, 20, 8);
        nib(c, '#5a5a5a', 2); sline(c, 350, 238, 372, 206);
        break;
      case 'geo':
        rect(c, '#bfe4f8', 10, 40, 400, 90); rect(c, '#7ab85a', 10, 130, 400, 12);
        rect(c, '#8a6a46', 10, 142, 400, 70); rect(c, '#7a5a40', 10, 212, 400, 60);
        var hot = 0.4 + 0.6 * e;
        c.fillStyle = 'rgba(230,' + Math.round(110 - 40 * hot) + ',40,1)'; rect(c, c.fillStyle, 10, 272, 400, 64);
        c.fillStyle = 'rgba(255,200,80,' + (0.5 * hot).toFixed(3) + ')'; for (i = 0; i < 8; i++) oval(c, 30 + i * 52, 300 + (i % 2) * 14, 18, 7);
        nib(c, 'rgba(255,140,60,' + (0.3 + 0.6 * e).toFixed(3) + ')', 2.5);
        for (i = 0; i < 4; i++) { x = 80 + i * 90; c.beginPath(); for (u = 0; u <= 1.001; u += 0.1) { y = 270 - u * 120; var wx = x + Math.sin(u * 10 + t * 4 + i) * 6; if (u === 0) c.moveTo(wx, y); else c.lineTo(wx, y); } c.stroke(); }
        c.fillStyle = 'rgba(255,255,255,' + (0.4 + 0.4 * e).toFixed(3) + ')'; for (i = 0; i < 4; i++) { u = (t * 0.4 + i / 4) % 1; circ(c, 200 + Math.sin(u * 6 + i) * 8, 126 - u * 70, 6 + u * 8); }
        c.fillStyle = '#7ac0e0'; oval(c, 200, 134, 28, 5);
        break;
      case 'jiggle':
        rect(c, '#f4ece0', 10, 40, 400, 296);
        nib(c, '#6a6a72', 4); c.strokeRect(80, 80, 260, 220);
        var sp = 1 + 5 * e;
        for (i = 0; i < 22; i++) {
          var px = 100 + (i * 47) % 220, py = 100 + (i * 31) % 180;
          x = px + Math.sin(t * sp * 3 + i * 1.7) * (4 + 10 * e); y = py + Math.cos(t * sp * 2.6 + i * 2.3) * (4 + 10 * e);
          c.fillStyle = e > 0 ? 'rgb(' + Math.round(90 + 150 * e) + ',' + Math.round(130 - 60 * e) + ',' + Math.round(200 - 150 * e) + ')' : '#5a82c8';
          circ(c, x, y, 8);
        }
        break;
      case 'wind':
        rect(c, '#cfe8f8', 10, 40, 400, 230); rect(c, '#8ac06a', 10, 270, 400, 66);
        var bend = 0.2 + 0.8 * e;
        nib(c, '#4a9a3a', 3);
        for (i = 0; i < 16; i++) { x = 24 + i * 24; c.beginPath(); c.moveTo(x, 300); c.quadraticCurveTo(x + 4 * bend, 285, x + 14 * bend + Math.sin(t * 6 + i) * 2 * bend, 270 + 4 * bend); c.stroke(); }
        nib(c, 'rgba(255,255,255,' + (0.4 + 0.5 * e).toFixed(3) + ')', 3);
        for (i = 0; i < 4; i++) { x = 30 + ((t * 120 + i * 100) % 420) - 40; y = 110 + i * 34; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 40, y - 12, x + 80, y); c.stroke(); }
        nib(c, '#7a7a82', 4); sline(c, 330, 270, 330, 170);
        c.save(); c.translate(330, 166); c.rotate(t * 4 * e);
        c.fillStyle = '#e85a4a'; for (i = 0; i < 4; i++) { c.rotate(TAU / 4); poly(c, [0, 0, 34, -6, 34, 6]); }
        c.restore();
        break;
      case 'hill':
        rect(c, '#cfe8f8', 10, 40, 400, 296);
        c.fillStyle = '#7ab85a'; poly(c, [10, 110, 410, 300, 410, 336, 10, 336]);
        u = ease(clamp(t / 2.8, 0, 1)) * 0.85;
        x = 40 + u * 330; y = 110 + (x - 10) * 190 / 400 - 22;
        c.save(); c.translate(x, y); c.rotate(Math.atan2(190, 400));
        nib(c, '#2a2a2a', 3); c.beginPath(); c.arc(-16, 8, 11, 0, TAU); c.stroke(); c.beginPath(); c.arc(16, 8, 11, 0, TAU); c.stroke();
        nib(c, '#d83a3a', 3); sline(c, -16, 8, 0, -6); sline(c, 0, -6, 16, 8); sline(c, 0, -6, -4, -14); sline(c, 0, -6, 12, -10);
        c.restore();
        if (e > 0) { nib(c, 'rgba(80,140,220,' + (0.7 * e).toFixed(3) + ')', 2); for (i = 0; i < 3; i++) sline(c, x - 40 - i * 10, y - 8 + i * 8 - 20, x - 70 - i * 10, y - 22 + i * 8 - 20); }
        break;
      case 'string':
        rect(c, '#f4ece0', 10, 40, 400, 296);
        rect(c, '#8a5a30', 60, 180, 300, 36);
        var amp = e > 0 ? 9 * e * Math.max(0.2, 1 - t / 4) : 0;
        nib(c, '#c8c8d0', 2.5); c.beginPath(); c.moveTo(70, 190); c.quadraticCurveTo(210, 190 + Math.sin(t * 50) * amp, 350, 190); c.stroke();
        if (e > 0) arcs(c, 210, 160, -Math.PI / 2, t, e, 'rgba(150,100,210,');
        break;
      case 'drum':
        rect(c, '#f4ece0', 10, 40, 400, 296);
        rect(c, '#d84a4a', 130, 220, 160, 70); rect(c, '#f0e8d0', 126, 214, 168, 8); rect(c, '#f0e8d0', 126, 286, 168, 8);
        var hit = e > 0 ? Math.max(0, Math.sin(t * 7)) : 0.4;
        c.fillStyle = '#ece4d4'; oval(c, 210, 218, 84, 16 - 4 * hit * e);
        nib(c, '#c89a5a', 6); sline(c, 210, 212 - hit * 50, 300, 150 - hit * 50);
        if (e > 0) arcs(c, 210, 200, -Math.PI / 2, t, e, 'rgba(150,100,210,');
        break;
      case 'bolt':
        rect(c, '#3a4258', 10, 40, 400, 296);
        c.fillStyle = '#6a7088'; oval(c, 160, 90, 90, 36); oval(c, 250, 80, 90, 40); oval(c, 320, 100, 60, 30);
        var fl = e > 0 && (Math.sin(t * 9) > 0.3) ? 1 : 0.25;
        c.fillStyle = 'rgba(255,240,120,' + fl + ')'; poly(c, [230, 110, 200, 200, 226, 200, 196, 300, 270, 180, 240, 180, 262, 110]);
        if (fl === 1) { c.fillStyle = 'rgba(255,255,220,0.15)'; c.fillRect(10, 40, 400, 296); }
        break;
      case 'wire':
        rect(c, '#f4ece0', 10, 40, 400, 296);
        nib(c, '#b06a30', 5); c.strokeRect(80, 110, 260, 160);
        c.fillStyle = e > 0 ? 'rgba(255,230,90,' + (0.4 + 0.6 * e).toFixed(3) + ')' : '#e8e8e0'; circ(c, 210, 110, 22);
        nib(c, '#8a8a92', 2); c.beginPath(); c.arc(210, 110, 22, 0, TAU); c.stroke();
        if (e > 0) {
          c.fillStyle = '#3a6ad8';
          for (i = 0; i < 12; i++) {
            u = (t * 0.25 + i / 12) % 1; var per = 2 * (260 + 160), d = u * per;
            if (d < 260) { x = 80 + d; y = 270; } else if (d < 420) { x = 340; y = 270 - (d - 260); } else if (d < 680) { x = 340 - (d - 420); y = 110; } else { x = 80; y = 110 + (d - 680); }
            circ(c, x, y, 4.5);
          }
        }
        break;
      case 'battery':
        rect(c, '#f4ece0', 10, 40, 400, 296);
        rect(c, '#2a2a30', 120, 150, 200, 80); rect(c, '#e0b020', 120, 150, 70, 80); rect(c, '#9a9aa2', 320, 172, 14, 36);
        c.fillStyle = '#ffffff'; cfont(c, '800 28px Nunito, sans-serif'); c.fillText('+', 300, 192); c.fillText('\u2212', 145, 192);
        if (e > 0) { c.fillStyle = 'rgba(90,200,90,' + (0.8 * e).toFixed(3) + ')'; for (i = 0; i < 8; i++) { var gl = 0.5 + 0.5 * Math.sin(t * 5 + i * 1.3); circ(c, 140 + (i * 23) % 160, 165 + (i * 17) % 50, 3 + 3 * gl); } }
        break;
      default:
        rect(c, '#f4ece0', 10, 40, 400, 296);
        c.fillStyle = '#2a2a2e'; for (i = 0; i < 7; i++) oval(c, 90 + (i % 4) * 34 + (i > 3 ? 16 : 0), 260 - (i > 3 ? 24 : 0), 20, 14, i * 0.5);
        rect(c, '#7a7a82', 270, 270, 60, 16);
        var fh = e > 0 ? 1 + 0.15 * Math.sin(t * 12) : 0.7;
        c.fillStyle = 'rgba(80,140,255,0.85)'; pen(c, 285, 270); c.quadraticCurveTo(278, 240 - 30 * fh, 300, 220 - 30 * fh); c.quadraticCurveTo(322, 240 - 30 * fh, 315, 270); shut(c);
        c.fillStyle = 'rgba(200,230,255,0.9)'; pen(c, 292, 270); c.quadraticCurveTo(290, 254, 300, 244 - 10 * fh); c.quadraticCurveTo(310, 254, 308, 270); shut(c);
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#4a3a5a'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8a070', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    picture(c, C, play ? t : 0, play ? clamp((t - 0.3) / 0.6, 0, 1) : 0);
    c.restore();
  }

  /* the key at the side: the six kinds, the one it is lit up */
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which energy?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 132 + i * 34, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 15, 156, 30);
      c.fillStyle = K.col; circ(c, 446, y, 8);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.textAlign = 'left'; c.fillText(K.name, 462, y, 120); c.textAlign = 'center';
    }
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var EN = GG.Energy = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, energy: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 96, -300, -1180, 5, true, 2); },
    labelOf: function () { return ['SPARK', 'energy forms table']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to sort the kinds of energy' : 'Tap to look at today\u2019s energy cards';
    },

    /* ---------- in the world ---------- */
    /* a little table with a bulb, a spring and a small drum. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 40, 44, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#f8e070'; circ(c, -10, -24, 5); rect(c, '#8a8a92', -12.5, -19.5, 5, 4);
        nib(c, '#9a9aa2', 1.2); c.beginPath(); for (var i = 0; i <= 12; i++) { var y = -15 - i * 0.9; if (i) c.lineTo(i % 2 ? 1.5 : -1.5, y); else c.moveTo(0, y); } c.stroke();
        rect(c, '#d84a4a', 6, -20, 9, 5); c.fillStyle = '#ece4d4'; oval(c, 10.5, -20, 4.5, 1.4);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('en-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(EN, {
    key: 'energy', pre: 'en', per: PER_DAY, order: order, qs: QS, facts: GG.ENERGY_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Energy comes in many kinds. Here are six: light, heat, motion, sound, electrical and chemical. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which kind of energy is it?';
    },
    run: 'Watch the energy\u2026', more: 'And a question about energy:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the energy table: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(EN, { key: 'energy', pre: 'en', hint: 'Near here there is a little table with a bulb, a spring and a drum. Which kind of energy is on each card?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
