/* Guin's Garden - v1.244: Infrared, visible light or ultraviolet?

   A light wave board: on the left of the card, a picture of something
   made by light, like a TV remote's beam, a rainbow, a red ladybird or a
   bee looking at a flower; on the right, a dark board with three little
   signs along the top and a band of light under them: infrared, just past
   red, the colours we can see, and ultraviolet, just past violet. Each day
   three cards come up, one at a time, out of twelve, and she says whether
   it is infrared, visible light or ultraviolet. Then a gold marker slides
   along the band to that part, and a gold wave runs across the board:
   long, gentle waves for infrared, shorter ones for visible light and
   short, tight ones for ultraviolet.
   Every fact was checked (December 2026):
   - NASA Science, Tour of the Electromagnetic Spectrum, Infrared Waves:
     the human eye cannot see infrared, but we can detect it as heat; a
     remote control uses light waves just beyond the visible spectrum, a
     typical TV remote infrared energy at about 940 nanometres; objects
     such as humans are not as hot and only emit infrared waves, which
     night-vision goggles or infrared cameras let us see; colour-coded
     infrared images of a dog show higher temperatures around its eyes and
     mouth; heat lamps keep small animals and reptiles warm, or keep eggs
     warm so they can hatch.
   - NASA Science, Tour of the Electromagnetic Spectrum, Ultraviolet Waves:
     ultraviolet light has shorter wavelengths than visible light; UV waves
     are invisible to the human eye, but some insects, such as bumblebees,
     can see them; the Sun gives out ultraviolet (UV-A, UV-B and UV-C);
     UV-B rays cause sunburn, and about 95 percent of them are absorbed by
     ozone in Earth's atmosphere; young stars shine most of their light at
     these wavelengths.
   - NASA Science, Tour of the Electromagnetic Spectrum (the booklet), on
     visible light: we can only see a small part of the spectrum; a prism
     separates light into the colours of the rainbow; violet has the
     shortest wavelength, about 380 nanometres, and red the longest, about
     700 nanometres; the colour of an object is the colour of the light it
     reflects, while all other colours are absorbed; natural rainbows come
     from refraction and reflection; violet is scattered more than blue,
     but the sky looks blue because our eyes are more sensitive to blue;
     healthy plants absorb blue and red light to fuel photosynthesis.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.spectrum = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(22,20,36,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5175;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'ir', name: 'Infrared', short: 'Infrared', secret: 'Just past red' },
    { id: 'vis', name: 'Visible light', short: 'Visible light', secret: 'The colours we see' },
    { id: 'uv', name: 'Ultraviolet', short: 'Ultraviolet', secret: 'Just past violet' }
  ];
  var CARDS = [
    { id: 'remote', k: 'ir', name: 'A TV remote', ask: 'The invisible beam from a TV remote control that changes the channel.',
      says: 'Infrared! A TV remote sends out infrared waves about 940 nanometres long, too long for our eyes to see.' },
    { id: 'lamp', k: 'ir', name: 'A heat lamp', ask: 'The warmth from a heat lamp that keeps eggs warm until they hatch.',
      says: 'Infrared! We cannot see infrared, but we can feel it as heat. Heat lamps keep eggs and small animals warm.' },
    { id: 'goggles', k: 'ir', name: 'Night-vision goggles', ask: 'What night-vision goggles pick up from warm animals in the dark.',
      says: 'Infrared! Warm bodies give off infrared, and night-vision goggles let us see it.' },
    { id: 'dog', k: 'ir', name: 'A dog\u2019s warm glow', ask: 'A colour-coded camera picture of a dog, warmest round its eyes and mouth.',
      says: 'Infrared! An infrared camera shows the warmest places, like a dog\u2019s eyes and mouth, in the brightest colours.' },
    { id: 'rainbow', k: 'vis', name: 'A rainbow', ask: 'The bands of colour in a rainbow after a shower.',
      says: 'Visible light! Raindrops bend and reflect sunlight, spreading it out into the colours we can see.' },
    { id: 'sky', k: 'vis', name: 'A blue sky', ask: 'The blue of a clear sky on a sunny day.',
      says: 'Visible light! The air scatters violet and blue light across the sky, and our eyes are more sensitive to blue.' },
    { id: 'ladybird', k: 'vis', name: 'A red ladybird', ask: 'The red of a ladybird\u2019s wing cases in the sunshine.',
      says: 'Visible light! A ladybird looks red because it reflects red light and soaks up the other colours.' },
    { id: 'leaf', k: 'vis', name: 'A green leaf', ask: 'The red and blue light a green leaf takes in for photosynthesis.',
      says: 'Visible light! Healthy leaves take in blue and red light to power photosynthesis.' },
    { id: 'sunburn', k: 'uv', name: 'Sunburn', ask: 'The invisible rays in sunshine that cause sunburn.',
      says: 'Ultraviolet! The Sun gives out ultraviolet, and its UV-B rays are the ones that cause sunburn.' },
    { id: 'bee', k: 'uv', name: 'A bumblebee\u2019s view', ask: 'Patterns on flowers that a bumblebee can see but we cannot.',
      says: 'Ultraviolet! Bumblebees can see ultraviolet light, which is invisible to our eyes.' },
    { id: 'ozone', k: 'uv', name: 'The ozone layer', ask: 'The harmful rays from the Sun that ozone high in the air mostly soaks up.',
      says: 'Ultraviolet! Ozone in the air absorbs about 95 percent of the Sun\u2019s UV-B rays.' },
    { id: 'stars', k: 'uv', name: 'Young stars', ask: 'The light that young stars shine out the most of, though our eyes cannot see it.',
      says: 'Ultraviolet! Young stars shine most of their light in ultraviolet.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'see', q: 'Which kind of light can our eyes see?',
      opts: ['Visible light', 'Infrared', 'Ultraviolet'], right: 0,
      why: 'Our eyes can see only visible light, the colours of the rainbow.' },
    { id: 'heat', q: 'Which kind of light can we feel as heat?',
      opts: ['Infrared', 'Ultraviolet', 'Visible light'], right: 0,
      why: 'We cannot see infrared, but we can feel some of it as heat.' },
    { id: 'bees', q: 'Which of these can see ultraviolet light?',
      opts: ['Bumblebees', 'Only people', 'Nothing at all'], right: 0,
      why: 'Some insects, such as bumblebees, can see ultraviolet light.' },
    { id: 'burn', q: 'Which rays in sunshine cause sunburn?',
      opts: ['Ultraviolet', 'Infrared', 'Visible light'], right: 0,
      why: 'The Sun\u2019s ultraviolet UV-B rays are the ones that cause sunburn.' },
    { id: 'ozone', q: 'About how much of the Sun\u2019s UV-B does ozone soak up?',
      opts: ['About 95 percent', 'About half', 'None of it'], right: 0,
      why: 'Ozone in the air absorbs about 95 percent of the Sun\u2019s UV-B rays.' },
    { id: 'remote', q: 'What kind of light does a TV remote use?',
      opts: ['Infrared', 'Ultraviolet', 'Radio waves'], right: 0,
      why: 'A TV remote sends out infrared waves about 940 nanometres long.' },
    { id: 'short', q: 'Which has the shortest waves?',
      opts: ['Ultraviolet', 'Visible light', 'Infrared'], right: 0,
      why: 'Ultraviolet has shorter waves than visible light, and infrared has longer ones.' },
    { id: 'red', q: 'Why does a ladybird look red?',
      opts: ['It reflects red light', 'It makes red light', 'It is warm'], right: 0,
      why: 'Things look the colour of the light they reflect. They soak up all the other colours.' }
  ];
  GG.SPECTRUM_FACTS = [
    'Our eyes can see only a small part of all the light there is: visible light, the colours of the rainbow.',
    'Violet light has the shortest waves we can see, about 380 nanometres long, and red the longest, about 700.',
    'Infrared is just past red. Our eyes cannot see it, but we can feel some of it as heat.',
    'A TV remote sends out infrared waves about 940 nanometres long.',
    'Warm bodies, like ours, give off infrared. Night-vision goggles and infrared cameras let us see it.',
    'Heat lamps keep small animals warm, and keep eggs warm so they can hatch.',
    'Ultraviolet has shorter waves than visible light. It is invisible to us, but bumblebees can see it.',
    'The Sun\u2019s UV-B rays cause sunburn. Ozone in the air absorbs about 95 percent of them.',
    'Things look the colour of the light they reflect. They soak up all the other colours.',
    'Healthy leaves take in blue and red light to power photosynthesis.',
    'Young stars shine most of their light in ultraviolet.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var BOW = ['#e8423a', '#f08a2a', '#f4d03a', '#5ab84a', '#3a8ae0', '#4a4ac0', '#8a4ad0'];
  function stars(c, n, s, y1) {
    c.fillStyle = 'rgba(255,255,255,0.85)';
    for (var i = 0; i < n; i++) { var a = Math.sin(s + i * 12.9898) * 43758.5453, b = Math.sin(s + i * 78.233) * 12345.678; c.fillRect(22 + (a - Math.floor(a)) * 176, 58 + (b - Math.floor(b)) * (y1 - 58), 1.6, 1.6); }
  }
  function glow(c, x, y, r, col) {
    for (var i = 5; i >= 1; i--) { c.globalAlpha = 0.12; c.fillStyle = col; circ(c, x, y, r * (1 + i * 0.35)); }
    c.globalAlpha = 1; c.fillStyle = col; circ(c, x, y, r);
  }
  function dashed(c, col, x0, y0, x1, y1) { nib(c, col, 2); c.setLineDash([5, 6]); sline(c, x0, y0, x1, y1); c.setLineDash([]); }
  function bee(c, x, y, s) {
    c.fillStyle = 'rgba(255,255,255,0.75)'; ell(c, x - 2 * s, y - 9 * s, 7 * s, 5 * s); ell(c, x + 5 * s, y - 9 * s, 7 * s, 5 * s);
    c.fillStyle = '#f4c030'; ell(c, x, y, 13 * s, 9 * s);
    c.fillStyle = '#2a2418'; rect(c, '#2a2418', x - 5 * s, y - 8 * s, 3.5 * s, 16 * s); rect(c, '#2a2418', x + 2 * s, y - 8 * s, 3.5 * s, 16 * s); circ(c, x - 13 * s, y, 5 * s);
  }
  function petals(c, x, y, r, col) {
    c.fillStyle = col;
    for (var i = 0; i < 8; i++) { var a = i * TAU / 8; c.save(); c.translate(x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6); c.rotate(a); ell(c, 0, 0, r * 0.55, r * 0.26); c.restore(); }
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var i;
    if (id === 'remote') {
      rect(c, '#e8dcc8', 18, 54, 184, 248); rect(c, '#b08a60', 18, 226, 184, 76);
      rect(c, '#8a5a30', 50, 190, 120, 10); rect(c, '#2a2e3a', 104, 176, 12, 14);
      rect(c, '#2a2e3a', 38, 84, 144, 94); rect(c, '#5a9ad8', 44, 90, 132, 82);
      c.fillStyle = '#6ab85a'; c.beginPath(); c.moveTo(44, 150); c.quadraticCurveTo(110, 120, 176, 148); c.lineTo(176, 172); c.lineTo(44, 172); c.fill();
      c.fillStyle = '#ffe070'; circ(c, 146, 112, 10);
      c.globalAlpha = 0.45; dashed(c, '#ffffff', 122, 236, 112, 178); c.globalAlpha = 1;
      c.save(); c.translate(128, 262); c.rotate(-0.35);
      rect(c, '#3a3e48', -13, -30, 26, 60); rect(c, '#4a4e58', -13, -30, 26, 6);
      c.fillStyle = '#e04a3a'; circ(c, 0, -18, 4); c.fillStyle = '#a8acb4';
      for (i = 0; i < 6; i++) circ(c, -5 + (i % 2) * 10, -6 + Math.floor(i / 2) * 9, 2.5);
      c.restore();
    } else if (id === 'lamp') {
      rect(c, '#5a3e2e', 18, 54, 184, 248); rect(c, '#4a3224', 18, 54, 184, 12);
      nib(c, '#2a2a2a', 2); sline(c, 110, 54, 110, 96);
      c.fillStyle = '#8a8e98'; poly(c, [92, 96, 128, 96, 146, 128, 74, 128]);
      glow(c, 110, 130, 12, '#ff6a3a');
      nib(c, 'rgba(255,140,80,0.55)', 2.5);
      for (i = -1; i <= 1; i++) { c.beginPath(); for (var y = 150; y <= 214; y += 2) c.lineTo(110 + i * 30 + Math.sin(y * 0.22) * 4 + i * (y - 150) * 0.2, y); c.stroke(); }
      c.fillStyle = '#d8b050'; ell(c, 110, 262, 86, 30); c.fillStyle = '#c89a40'; ell(c, 110, 268, 70, 20);
      c.fillStyle = '#f4ecd8'; ell(c, 84, 250, 15, 19); ell(c, 136, 250, 15, 19); c.fillStyle = '#ece0c4'; ell(c, 110, 256, 15, 19);
    } else if (id === 'goggles') {
      rect(c, '#08120e', 18, 54, 184, 248); stars(c, 16, 2.3, 110);
      c.fillStyle = '#0e2018';
      for (i = 0; i < 5; i++) poly(c, [18 + i * 44, 280, 40 + i * 44, 120 + (i % 2) * 24, 62 + i * 44, 280]);
      nib(c, '#2a3a30', 8); c.beginPath(); c.arc(78, 186, 54, 0, TAU); c.stroke(); c.beginPath(); c.arc(142, 186, 54, 0, TAU); c.stroke();
      c.save(); c.beginPath(); c.arc(78, 186, 54, 0, TAU); c.arc(142, 186, 54, 0, TAU); c.clip();
      rect(c, '#1e5a2e', 18, 120, 184, 140);
      c.fillStyle = '#2a7a3e'; for (i = 0; i < 4; i++) poly(c, [10 + i * 60, 260, 40 + i * 60, 140, 70 + i * 60, 260]);
      c.fillStyle = '#c8ffc0'; ell(c, 118, 206, 30, 14); circ(c, 148, 192, 11); poly(c, [142, 184, 146, 170, 152, 184]); poly(c, [150, 184, 156, 170, 160, 186]);
      ell(c, 82, 200, 18, 7); rect(c, '#c8ffc0', 98, 214, 5, 18); rect(c, '#c8ffc0', 132, 214, 5, 18);
      c.restore();
    } else if (id === 'dog') {
      rect(c, '#1a1048', 18, 54, 184, 248);
      c.fillStyle = '#4a2a8a'; ell(c, 60, 130, 22, 46); ell(c, 160, 130, 22, 46);
      c.fillStyle = '#7a2a8a'; ell(c, 110, 178, 66, 76);
      c.fillStyle = '#c83a5a'; ell(c, 110, 222, 40, 36);
      c.fillStyle = '#f08a3a'; ell(c, 110, 234, 26, 20);
      c.fillStyle = '#ffd84a'; circ(c, 84, 162, 16); circ(c, 136, 162, 16); ell(c, 110, 252, 18, 9);
      c.fillStyle = '#fff6c8'; circ(c, 84, 162, 7); circ(c, 136, 162, 7); ell(c, 110, 252, 9, 4);
      c.fillStyle = '#e0503a'; ell(c, 110, 210, 12, 8);
      for (i = 0; i < 6; i++) rect(c, ['#1a1048', '#4a2a8a', '#7a2a8a', '#c83a5a', '#f08a3a', '#ffd84a'][i], 188, 270 - i * 30, 10, 30);
    } else if (id === 'rainbow') {
      rect(c, '#8ac8f0', 18, 54, 184, 248);
      c.lineWidth = 7;
      for (i = 0; i < 7; i++) { c.strokeStyle = BOW[i]; c.beginPath(); c.arc(110, 262, 118 - i * 7, Math.PI, 0); c.stroke(); }
      c.fillStyle = '#9aa4b4'; circ(c, 166, 84, 20); circ(c, 186, 90, 18); circ(c, 146, 92, 16); rect(c, '#9aa4b4', 146, 92, 44, 14);
      nib(c, '#5a7ab0', 1.5); for (i = 0; i < 5; i++) sline(c, 150 + i * 9, 112, 146 + i * 9, 126);
      c.fillStyle = '#5aa04a'; c.beginPath(); c.moveTo(18, 250); c.quadraticCurveTo(80, 220, 140, 246); c.quadraticCurveTo(176, 232, 202, 242); c.lineTo(202, 302); c.lineTo(18, 302); c.fill();
    } else if (id === 'sky') {
      for (i = 0; i < 8; i++) rect(c, ['#2a7ae0', '#3484e4', '#3e8ee8', '#4a98ea', '#58a2ee', '#68aef0', '#7ab8f2', '#8cc4f4'][i], 18, 54 + i * 24, 184, 25);
      glow(c, 156, 102, 16, '#fff0a0');
      c.fillStyle = '#6ab84a'; c.beginPath(); c.moveTo(18, 246); c.quadraticCurveTo(110, 224, 202, 244); c.lineTo(202, 302); c.lineTo(18, 302); c.fill();
      for (i = 0; i < 7; i++) { c.fillStyle = ['#ffffff', '#f4d03a', '#e86a9a'][i % 3]; circ(c, 32 + i * 25, 268 + (i % 2) * 14, 4); }
    } else if (id === 'ladybird') {
      rect(c, '#dcecc4', 18, 54, 184, 248);
      c.save(); c.translate(110, 186); c.rotate(-0.5); c.fillStyle = '#4aa040'; ell(c, 0, 0, 104, 56); nib(c, '#3a8030', 3); sline(c, -100, 0, 100, 0); c.restore();
      nib(c, '#1a1a1a', 3); for (i = 0; i < 3; i++) { sline(c, 72, 160 + i * 20, 54, 154 + i * 26); sline(c, 148, 160 + i * 20, 166, 154 + i * 26); }
      c.fillStyle = '#1a1a1a'; circ(c, 110, 128, 22);
      c.fillStyle = '#e0302a'; ell(c, 110, 182, 44, 50);
      nib(c, '#1a1a1a', 3); sline(c, 110, 134, 110, 232);
      c.fillStyle = '#1a1a1a'; [[90, 160], [130, 160], [84, 196], [136, 196], [98, 218], [122, 218]].forEach(function (p) { circ(c, p[0], p[1], 7); });
      c.fillStyle = '#ffffff'; circ(c, 100, 120, 4); circ(c, 120, 120, 4);
    } else if (id === 'leaf') {
      rect(c, '#eef4e0', 18, 54, 184, 248);
      c.save(); c.translate(110, 214); c.rotate(-0.15);
      c.fillStyle = '#4aa040'; c.beginPath(); c.moveTo(-80, 0); c.quadraticCurveTo(0, -70, 80, 0); c.quadraticCurveTo(0, 70, -80, 0); c.fill();
      nib(c, '#3a8030', 2.5); sline(c, -86, 0, 76, 0); for (i = -2; i <= 2; i++) { sline(c, i * 24, 0, i * 24 + 18, -26); sline(c, i * 24, 0, i * 24 + 18, 26); }
      c.restore();
      [['#e0402a', 40, 76, 84, 180], ['#e0402a', 70, 66, 104, 172], ['#3a5ae0', 180, 76, 136, 180], ['#3a5ae0', 150, 66, 118, 172]].forEach(function (A) {
        nib(c, A[0], 4); sline(c, A[1], A[2], A[3], A[4]);
        var a = Math.atan2(A[4] - A[2], A[3] - A[1]); c.fillStyle = A[0];
        poly(c, [A[3], A[4], A[3] - 12 * Math.cos(a - 0.45), A[4] - 12 * Math.sin(a - 0.45), A[3] - 12 * Math.cos(a + 0.45), A[4] - 12 * Math.sin(a + 0.45)]);
      });
    } else if (id === 'sunburn') {
      rect(c, '#8ad0f8', 18, 54, 184, 150); rect(c, '#3a8ad0', 18, 196, 184, 30); rect(c, '#f0d8a0', 18, 226, 184, 76);
      glow(c, 50, 90, 18, '#ffe04a');
      c.globalAlpha = 0.6; for (i = 0; i < 4; i++) dashed(c, '#9a5ae0', 64 + i * 6, 104 + i * 4, 104 + i * 30, 270); c.globalAlpha = 1;
      nib(c, '#6a4a2a', 3); sline(c, 150, 150, 150, 270);
      c.fillStyle = '#e8423a'; c.beginPath(); c.arc(150, 152, 44, Math.PI, 0); c.fill();
      c.fillStyle = '#ffffff'; poly(c, [150, 108, 128, 152, 150, 152]); poly(c, [150, 108, 172, 152, 194, 152]);
      for (i = 0; i < 5; i++) rect(c, i % 2 ? '#ffffff' : '#3a8ad0', 40 + i * 12, 254, 12, 30);
    } else if (id === 'bee') {
      rect(c, '#a8d890', 18, 54, 184, 248);
      nib(c, '#4a8a3a', 5); sline(c, 98, 220, 92, 302);
      petals(c, 96, 200, 74, '#f4d03a');
      c.globalAlpha = 0.55; petals(c, 96, 200, 40, '#7a3ac8'); c.globalAlpha = 1;
      c.fillStyle = '#b8782a'; circ(c, 96, 200, 14);
      bee(c, 156, 104, 1.6);
    } else if (id === 'ozone') {
      rect(c, '#080a1a', 18, 54, 184, 248); stars(c, 30, 4.4, 300);
      glow(c, 40, 80, 14, '#ffe04a');
      c.fillStyle = 'rgba(120,190,255,0.35)'; circ(c, 128, 352, 176);
      c.fillStyle = '#080a1a'; circ(c, 128, 352, 160);
      c.fillStyle = 'rgba(120,190,255,0.35)'; circ(c, 128, 352, 160);
      c.fillStyle = '#2a6ac8'; circ(c, 128, 352, 150);
      c.fillStyle = '#4aa04a'; ell(c, 100, 240, 34, 18); ell(c, 160, 264, 26, 14);
      var H = [[86, 196], [112, 184], [140, 178], [168, 180]];
      H.forEach(function (h) { dashed(c, '#b07af0', 50, 92, h[0], h[1]); c.fillStyle = '#e0c8ff'; circ(c, h[0], h[1], 3); });
    } else {
      rect(c, '#0a0a20', 18, 54, 184, 248);
      c.globalAlpha = 0.25; c.fillStyle = '#c84a8a'; circ(c, 80, 140, 60); circ(c, 140, 220, 70); c.fillStyle = '#4a6ad0'; circ(c, 150, 120, 50); circ(c, 60, 240, 50); c.globalAlpha = 1;
      stars(c, 40, 6.6, 300);
      [[96, 150, 7], [130, 176, 9], [116, 214, 6], [70, 196, 5], [150, 136, 5]].forEach(function (s) {
        glow(c, s[0], s[1], s[2] * 0.6, '#d8e8ff'); nib(c, '#e8f0ff', 1.5); sline(c, s[0] - s[2] * 2.4, s[1], s[0] + s[2] * 2.4, s[1]); sline(c, s[0], s[1] - s[2] * 2.4, s[0], s[1] + s[2] * 2.4);
      });
    }
  }

  /* ---------- the board on the right ---------- */
  var MX = 308, BG = '#1c1a2a';
  var IX = { ir: 252, vis: 308, uv: 364 }, IY = 86;
  var LEN = { ir: 44, vis: 24, uv: 11 };
  /* a wave from x0 to x1 (drawn as far as p, 0 to 1), each wave len long */
  function wave(c, x0, x1, y, len, amp, p) {
    if (p <= 0) return; var xe = x0 + (x1 - x0) * Math.min(1, p); c.beginPath(); c.moveTo(x0, y);
    for (var x = x0; x <= xe; x += 1.5) c.lineTo(x, y - Math.sin((x - x0) / len * TAU) * amp);
    c.stroke();
  }
  function sign(c, k, x, y, col) {
    col = col || '#d8dee8';
    if (k === 'vis') {
      nib(c, col, 2.5); c.beginPath(); c.moveTo(x - 14, y); c.quadraticCurveTo(x, y - 13, x + 14, y); c.quadraticCurveTo(x, y + 13, x - 14, y); c.stroke();
      c.fillStyle = col; circ(c, x, y, 5);
    } else { nib(c, col, 2.5); wave(c, x - 14, x + 14, y, k === 'ir' ? 24 : 7, k === 'ir' ? 5 : 6, 1); }
  }
  function band(c) {
    rect(c, '#3a1418', 224, 150, 56, 26);
    for (var i = 0; i < 7; i++) rect(c, BOW[i], 280 + i * 8, 150, 8, 26);
    rect(c, '#24143a', 336, 150, 56, 26);
    nib(c, '#6a6478', 1.5); c.setLineDash([4, 4]); c.strokeRect(224, 150, 56, 26); c.strokeRect(336, 150, 56, 26); c.setLineDash([]);
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SP, 'screen-spectrum', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      band(e2);
      nib(e2, 'rgba(255,255,255,0.18)', 1.5); e2.setLineDash([3, 5]); sline(e2, 224, 230, 392, 230); e2.setLineDash([]);
    });
    if (e <= 0) return;
    var k = C.k, g = clamp((e - 0.1) / 0.6, 0, 1), d = clamp((e - 0.55) / 0.3, 0, 1), p1 = clamp(g * 1.6, 0, 1), p2 = clamp(g * 1.6 - 0.6, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = clamp(e * 2.5, 0, 1);
    /* the marker slides along the band from the red end to its part */
    var mx = 224 + (IX[k] - 224) * ease(p1);
    c.fillStyle = GOLD; poly(c, [mx, 182, mx - 8, 194, mx + 8, 194]);
    if (p1 >= 1) { nib(c, GOLD, 3); c.strokeRect(IX[k] - 28, 147, 56, 32); }
    /* then its wave runs across the board */
    nib(c, GOLD, 3); wave(c, 224, 392, 230, LEN[k], k === 'uv' ? 12 : 16, p2);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], MX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), MX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { ir: 'longer than red', vis: 'the light we see', uv: 'shorter than violet' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which kind of light', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var SP = GG.Spectrum = GG.dr.kit('spectrum', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SP.order, cardOf = SP.cardOf, kindOf = SP.kindOf;
  GG.pickTable(SP, {
    key: 'spectrum', pre: 'em', per: PER_DAY, order: order, qs: QS, facts: GG.SPECTRUM_FACTS, next: 'nextCard',
    intro: 'Light comes in waves, and our eyes see only some of them: visible light, the colours of the rainbow. Infrared, just past red, has longer waves, and we can feel some of it as heat. Ultraviolet, just past violet, has shorter waves.',
    q: 'Is it infrared, visible light or ultraviolet?',
    run: 'Watch where it sits\u2026', more: 'And a question about light:',
    at: 'the light wave board'
  });
  GG.tableBase(SP, { label: ['LIGHT WAVES', 'light wave board'], prompt: ['Tap to find out about light we cannot see', 'Tap to look at today\u2019s light wave cards'], spot: [171, 1180, 300, 8, true, 2], key: 'spectrum', pre: 'em', hint: 'Near here there is a light wave board. Is each thing infrared, visible light or ultraviolet?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a dark board with a little band of light on it, on a stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#5a1a20'; c.fillRect(-15, -36, 8, 10);
      for (var i = 0; i < 7; i++) { c.fillStyle = BOW[i]; c.fillRect(-7 + i * 2, -36, 2, 10); }
      c.fillStyle = '#3a1a5a'; c.fillRect(7, -36, 8, 10);
      c.strokeStyle = GOLD; c.lineWidth = 1.5; c.beginPath(); for (var x = -14; x <= 14; x += 1) c.lineTo(x, -22 - Math.sin(x * 0.6) * 2); c.stroke();
    }], draw: ['em-stage', GG.dr.scene(SP, 'screen-spectrum', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
