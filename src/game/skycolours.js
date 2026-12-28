/* Guin's Garden - v1.381: Blue sky, sunset, white cloud or grey cloud?

   A board of four colours the sky shows, and why: on the left of the card,
   a picture about one of them: a blue sky (sunlight is made of all the
   colours; blue travels as shorter, smaller waves and the air scatters it
   most; that scattered blue comes from every direction), a sunset (the low
   Sun's light passes through much more air, so the blue is scattered away
   and the reds and yellows come through; dust can make the western sky glow
   red; on Mars the dusty sky is orange by day and blue-grey round the
   setting Sun), a white cloud (its drops and ice crystals scatter every
   colour strongly; no colour wins, so they mix to white; red light makes
   it look red, as with white paper) or a grey cloud (a thicker cloud
   reflects more sunlight and lets less through; less light reaches its
   underside; bigger drops near its base soak up more light); on the right,
   four little windows, where the card's one lights up in gold and comes to
   life. Each day three cards come up, one at a time, out of twelve, and
   she says which it is. The light boards have rainbows and haloes, light
   we cannot see and mixing colours, but none on why the sky and the clouds
   are the colours they are.
   Checked (December 2026):
   - NASA Space Place, Why is the sky blue?: sunlight looks white but is
     made of all the colours of the rainbow; blue light is scattered more
     than the other colours because it travels as shorter, smaller waves;
     with the Sun low, even more of the blue is scattered, letting the reds
     and yellows pass straight through; Mars has a very thin atmosphere,
     mostly carbon dioxide and full of fine dust, its daytime sky orange or
     reddish, and as the Sun sets the sky round it turns blue-grey.
   - NOAA SciJinks, Why is the sky blue?: your eyes see the scattered blue
     from every direction; dust and tiny bits in the air can also make the
     western sky glow red.
   - Hong Kong Observatory, Colours of clouds: a water droplet or ice crystal
     in a cloud is large enough to strongly scatter light of all colours,
     so no colour is favoured and the light looks white; at sunset clouds
     reflect the unscattered red and orange rays, like a red light on white
     paper; as a cloud grows thicker, more sunlight is reflected from it and
     less gets through, so its base looks grey; larger drops near the base
     absorb more light and darken it further.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.skycolours = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(40,58,96,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9285;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'sky', name: 'Blue sky', short: 'Blue sky', secret: 'Blue scattered most' },
    { id: 'sun', name: 'Sunset', short: 'Sunset', secret: 'Low Sun, more air' },
    { id: 'wht', name: 'White cloud', short: 'White cloud', secret: 'All colours scattered' },
    { id: 'gry', name: 'Grey cloud', short: 'Grey cloud', secret: 'Too thick for light' }
  ];
  var CARDS = [
    { id: 'colours', k: 'sky', name: 'All the colours', ask: 'Sunlight looks white but is made of all the colours of the rainbow, and the air bounces one of them about more than the rest.',
      says: 'Blue sky! The air bounces blue light about the most.' },
    { id: 'waves', k: 'sky', name: 'Short waves', ask: 'Its colour of light travels as shorter, smaller waves, so the gases in the air scatter it more than reds and yellows.',
      says: 'Blue sky! Red light travels as longer waves.' },
    { id: 'everywhere', k: 'sky', name: 'Everywhere you look', ask: 'The scattered light reaches your eyes from every direction, so on a clear day it fills everything above you.',
      says: 'Blue sky! The scattered blue comes at you from all round.' },
    { id: 'moreair', k: 'sun', name: 'Through more air', ask: 'When the Sun is low, its light passes through much more air, and even more of the blue is scattered away.',
      says: 'Sunset! The reds and yellows pass straight through to your eyes.' },
    { id: 'dusty', k: 'sun', name: 'A dusty glow', ask: 'Dust and other tiny bits in the air can make the western sky glow red at the end of the day.',
      says: 'Sunset! The Sun goes down in the west.' },
    { id: 'mars', k: 'sun', name: 'Blue on Mars', ask: 'On dusty Mars it is the other way round: the sky is orange by day and turns blue-grey round the Sun as it goes down.',
      says: 'Sunset! Mars has very thin air, full of fine dust.' },
    { id: 'droplets', k: 'wht', name: 'Big droplets', ask: 'Its water droplets and ice crystals are big enough to scatter light of every colour strongly.',
      says: 'White cloud! So it shines white in the sunshine.' },
    { id: 'nowinner', k: 'wht', name: 'No colour wins', ask: 'No colour is scattered more than any other, so all the colours mix together, just as they do in sunlight.',
      says: 'White cloud! All the colours mixed look white.' },
    { id: 'paper', k: 'wht', name: 'Like white paper', ask: 'At sunset it glows red and orange, just as white paper looks red under a red light.',
      says: 'White cloud! It is lit by the reds and oranges that come through.' },
    { id: 'thick', k: 'gry', name: 'Thick and tall', ask: 'As it grows thicker, it reflects more sunlight from its top and lets less light through.',
      says: 'Grey cloud! More of the sunlight bounces back up off its top.' },
    { id: 'underneath', k: 'gry', name: 'Dim underneath', ask: 'So little light reaches its underside that from below it looks dull and dark.',
      says: 'Grey cloud! Its top can be bright while its bottom is dull.' },
    { id: 'bigdrops', k: 'gry', name: 'Bigger drops', ask: 'Bigger drops near its base soak up more of the light, making it darker still before the rain.',
      says: 'Grey cloud! Thick clouds like it often bring rain.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'madeq', q: 'What is sunlight really made of?',
      opts: ['All the colours of the rainbow', 'Only yellow', 'Only white'], right: 0,
      why: 'Sunlight looks white, but it is made of all the colours of the rainbow.' },
    { id: 'mostq', q: 'Which colour of sunlight does the air scatter about the most?',
      opts: ['Blue', 'Red', 'Green'], right: 0,
      why: 'Blue light travels as shorter waves, so the air scatters it the most.' },
    { id: 'sunsetq', q: 'Why is the sky red and yellow at sunset?',
      opts: ['The low Sun shines through more air', 'The Sun cools down', 'The sea is red'], right: 0,
      why: 'The low Sun\u2019s light passes through more air, so the blue is scattered away and the reds and yellows come through.' },
    { id: 'marsq', q: 'What colour does the sky go round the setting Sun on Mars?',
      opts: ['Blue-grey', 'Pink and green', 'Black'], right: 0,
      why: 'On Mars the sky round the setting Sun turns blue-grey.' },
    { id: 'whiteq', q: 'Why do clouds look white?',
      opts: ['Their drops scatter every colour', 'They are made of snow', 'They are cold'], right: 0,
      why: 'Cloud drops and ice crystals scatter every colour strongly, so the colours mix to white.' },
    { id: 'greyq', q: 'Why does a thick cloud look grey underneath?',
      opts: ['Less light gets through', 'It is dusty', 'It is wet'], right: 0,
      why: 'A thick cloud reflects more sunlight from its top and lets less through to its underside.' },
    { id: 'westq', q: 'What can make the western sky glow red at sunset?',
      opts: ['Dust in the air', 'Fireflies flashing', 'Rainbows'], right: 0,
      why: 'Dust and other tiny bits in the air can make the western sky glow red.' },
    { id: 'shortq', q: 'Light of which colour travels as shorter, smaller waves than red?',
      opts: ['Blue', 'Orange', 'Yellow'], right: 0,
      why: 'Blue light travels as shorter, smaller waves than red light.' }
  ];
  GG.SKYCOLOURS_FACTS = [
    'Sunlight looks white, but it is made of all the colours of the rainbow.',
    'Blue light travels as shorter, smaller waves, so the gases in the air scatter it more than the other colours.',
    'Red and yellow light travel as longer waves, so the air scatters them less.',
    'Scattered blue light reaches your eyes from every direction, so the whole sky looks blue.',
    'When the Sun is low, its light passes through much more air, and even more of the blue is scattered away.',
    'At sunset the reds and yellows pass straight through to your eyes.',
    'Dust and other tiny bits in the air can make the western sky glow red.',
    'Mars has a very thin atmosphere, mostly carbon dioxide, full of fine dust.',
    'On Mars the sky is orange or reddish by day, and turns blue-grey round the setting Sun.',
    'Water droplets and ice crystals in clouds are big enough to scatter every colour of light strongly.',
    'Because no colour is scattered more than another, the colours mix and clouds look white.',
    'At sunset clouds glow red and orange, as white paper does under a red light.',
    'As a cloud grows thicker, it reflects more sunlight from its top and lets less light through.',
    'Less light reaches the underside of a thick cloud, so from below it looks grey.',
    'Bigger drops near the bottom of a rain cloud soak up more light and make it darker still.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#283a60';
  var RAINBOW = ['#e84a4a', '#f09a3a', '#f0d040', '#5ac05a', '#4a8ae0', '#7a5ad8'];
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function poly(c, pts, col) { c.fillStyle = col; c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fill(); }
  function cloud(c, x, y, s, top, base) {
    var g = c.createLinearGradient(0, y - 14 * s, 0, y + 8 * s);
    g.addColorStop(0, top); g.addColorStop(1, base || top);
    c.fillStyle = g;
    circ(c, x, y, 9 * s); circ(c, x + 11 * s, y - 6 * s, 11 * s); circ(c, x + 24 * s, y - 2 * s, 10 * s); circ(c, x + 34 * s, y + 2 * s, 7 * s);
    c.fillRect(x - 3 * s, y, 40 * s, 8 * s);
  }
  function wave(c, x0, y, x1, len, amp, col, lw) {
    nib(c, col, lw || 3); c.beginPath(); c.moveTo(x0, y);
    for (var x = x0; x <= x1; x += 1) c.lineTo(x, y + Math.sin((x - x0) / len * TAU) * amp);
    c.stroke();
  }
  function person(c, x, y, s) {
    c.fillStyle = '#3a4a6a'; c.fillRect(x - 3 * s, y - 14 * s, 6 * s, 14 * s);
    c.fillStyle = '#e8b890'; circ(c, x, y - 18 * s, 4 * s);
  }
  function sunDisc(c, x, y, r, col) { c.fillStyle = col || '#fff4b0'; circ(c, x, y, r); }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, '#4a8ad8', '#bcdcf6');
    if (id === 'colours') {
      c.fillStyle = '#1e2a48'; c.fillRect(18, 54, 184, 248);
      sunDisc(c, 52, 110, 22, '#fff8d0');
      for (i = 0; i < 6; i++) { nib(c, RAINBOW[i], 5); sline(c, 70, 124 + i * 3, 196, 160 + i * 18); }
      tag(c, 'all the colours', 110, 282);
    } else if (id === 'waves') {
      c.fillStyle = '#f4f0e6'; c.fillRect(18, 54, 184, 248);
      wave(c, 30, 120, 190, 22, 12, '#4a8ae0', 4);
      wave(c, 30, 210, 190, 70, 18, '#e84a4a', 4);
      tag(c, 'short waves', 110, 282);
    } else if (id === 'everywhere') {
      c.fillStyle = '#7ab060'; c.fillRect(18, 248, 184, 54);
      person(c, 110, 248, 2.2);
      nib(c, 'rgba(255,255,255,0.85)', 3);
      var D = [[40, 80], [80, 70], [140, 70], [180, 84], [30, 150], [190, 150], [60, 200], [166, 200]];
      for (i = 0; i < D.length; i++) {
        var hx = 110, hy = 206, dx = hx - D[i][0], dy = hy - D[i][1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, ex = D[i][0] + ux * (L - 22), ey = D[i][1] + uy * (L - 22);
        /* a little bit of blue light high up, and its path down to her eyes, with a point at the end */
        c.fillStyle = '#2a5ad0'; circ(c, D[i][0], D[i][1], 3.4);
        sline(c, D[i][0] + ux * 6, D[i][1] + uy * 6, ex, ey);
        poly(c, [ex + ux * 6, ey + uy * 6, ex - uy * 4, ey + ux * 4, ex + uy * 4, ey - ux * 4], 'rgba(255,255,255,0.9)');
      }
      tag(c, 'everywhere you look', 110, 282);
    } else if (id === 'moreair') {
      backdrop(c, 18, 54, 184, 248, '#1e2a48', '#3a4a78');
      /* the curve of the Earth and its band of air; a short path from the Sun high up, a long one from the Sun low down */
      c.fillStyle = 'rgba(120,180,240,0.45)'; circ(c, 110, 420, 200);
      c.fillStyle = '#4a8a5a'; circ(c, 110, 420, 160);
      sunDisc(c, 110, 84, 12); sunDisc(c, 28, 198, 12, '#ffb070');
      nib(c, '#fff4b0', 3); sline(c, 110, 96, 110, 258);
      nib(c, '#ffb070', 3); sline(c, 38, 200, 110, 258);
      c.fillStyle = '#ffffff'; circ(c, 110, 260, 4);
      tag(c, 'through more air', 110, 282);
    } else if (id === 'dusty') {
      backdrop(c, 18, 54, 184, 248, '#6a5aa0', '#f0a050');
      sunDisc(c, 110, 232, 22, '#ffd070');
      c.fillStyle = '#5a3a4a'; poly(c, [18, 240, 60, 226, 100, 236, 150, 222, 202, 236, 202, 302, 18, 302], '#5a3a4a');
      c.fillStyle = 'rgba(255,220,180,0.6)'; for (i = 0; i < 26; i++) circ(c, 26 + (i * 61) % 170, 90 + (i * 37) % 140, 1.4);
      tag(c, 'a dusty glow', 110, 282);
    } else if (id === 'mars') {
      backdrop(c, 18, 54, 184, 248, '#c89a6a', '#e8c090');
      c.fillStyle = 'rgba(140,180,220,0.55)'; circ(c, 110, 200, 46);
      c.fillStyle = 'rgba(170,200,230,0.7)'; circ(c, 110, 200, 26);
      sunDisc(c, 110, 200, 8, '#f8f8f0');
      poly(c, [18, 218, 70, 206, 120, 214, 170, 200, 202, 210, 202, 302, 18, 302], '#a8603a');
      c.fillStyle = '#8a4a2a'; ell(c, 60, 246, 14, 5); ell(c, 150, 256, 10, 4);
      tag(c, 'blue on Mars', 110, 282);
    } else if (id === 'droplets') {
      c.fillStyle = '#9ac4ec'; c.fillRect(18, 54, 184, 248);
      c.fillStyle = 'rgba(255,255,255,0.9)'; circ(c, 110, 160, 30);
      for (i = 0; i < 12; i++) { var a = i / 12 * TAU; nib(c, RAINBOW[i % 6], 4); sline(c, 110 + Math.cos(a) * 36, 160 + Math.sin(a) * 36, 110 + Math.cos(a) * 80, 160 + Math.sin(a) * 80); }
      tag(c, 'big droplets', 110, 282);
    } else if (id === 'nowinner') {
      c.fillStyle = '#7aaee0'; c.fillRect(18, 54, 184, 248);
      for (i = 0; i < 6; i++) { var b = i / 6 * TAU - Math.PI / 2; c.fillStyle = RAINBOW[i]; circ(c, 110 + Math.cos(b) * 62, 166 + Math.sin(b) * 62, 14); nib(c, RAINBOW[i], 3); sline(c, 110 + Math.cos(b) * 46, 166 + Math.sin(b) * 46, 110 + Math.cos(b) * 30, 166 + Math.sin(b) * 30); }
      cloud(c, 88, 172, 1.1, '#ffffff', '#f0f4f8');
      tag(c, 'no colour wins', 110, 282);
    } else if (id === 'paper') {
      c.fillStyle = '#2a2a3a'; c.fillRect(18, 54, 184, 248);
      /* a lamp with a red bulb hanging over a table; the sheet of white paper under it looks red, and one outside its light stays white */
      nib(c, '#8a8a96', 2); sline(c, 80, 54, 80, 92);
      c.fillStyle = '#5a5a68'; c.beginPath(); c.moveTo(64, 104); c.lineTo(96, 104); c.lineTo(88, 90); c.lineTo(72, 90); c.closePath(); c.fill();
      c.fillStyle = '#f07060'; circ(c, 80, 108, 7);
      poly(c, [66, 108, 94, 108, 140, 236, 20, 236], 'rgba(240,112,96,0.25)');
      c.fillStyle = '#6a4a3a'; c.fillRect(18, 236, 184, 10);
      poly(c, [50, 226, 110, 226, 118, 236, 42, 236], '#f0a090');
      poly(c, [144, 226, 190, 226, 196, 236, 138, 236], '#f8f8f4');
      tag(c, 'like white paper', 110, 282);
    } else if (id === 'thick') {
      backdrop(c, 18, 54, 184, 248, '#3a7ad0', '#a8ccec');
      sunDisc(c, 170, 76, 14);
      var g = c.createLinearGradient(0, 96, 0, 250); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#5a6472');
      c.fillStyle = g; circ(c, 80, 140, 34); circ(c, 120, 124, 40); circ(c, 150, 160, 30); circ(c, 70, 190, 34); circ(c, 140, 200, 38); c.fillRect(44, 160, 136, 80);
      nib(c, 'rgba(255,248,200,0.9)', 3); sline(c, 162, 88, 134, 110); sline(c, 134, 110, 112, 76);
      tag(c, 'thick and tall', 110, 282);
    } else if (id === 'underneath') {
      backdrop(c, 18, 54, 184, 248, '#4a5260', '#8a929e');
      c.fillStyle = '#3a4250'; c.fillRect(18, 54, 184, 90);
      for (i = 0; i < 7; i++) { c.fillStyle = i % 2 ? '#454d5c' : '#3a4250'; circ(c, 18 + i * 32, 144, 22); }
      c.fillStyle = '#5a7a4a'; c.fillRect(18, 252, 184, 50);
      person(c, 110, 252, 2);
      tag(c, 'dim underneath', 110, 282);
    } else if (id === 'bigdrops') {
      backdrop(c, 18, 54, 184, 248, '#5a6270', '#a0a8b4');
      cloud(c, 40, 110, 3.2, '#8a929e', '#3a4250');
      c.fillStyle = '#7aa8d8';
      var P = [[50, 170, 6], [90, 160, 8], [130, 176, 7], [170, 164, 6], [70, 214, 7], [116, 220, 9], [156, 226, 6]];
      for (i = 0; i < P.length; i++) { var px = P[i][0], py = P[i][1], r = P[i][2]; c.beginPath(); c.moveTo(px, py - r * 1.6); c.quadraticCurveTo(px + r, py, px, py + r); c.quadraticCurveTo(px - r, py, px, py - r * 1.6); c.fill(); }
      tag(c, 'bigger drops', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#283a60';
  var IX = { sky: 238, sun: 284, wht: 330, gry: 376 }, IY = 86;
  var WX = { sky: 222, sun: 310, wht: 222, gry: 310 }, WY = { sky: 140, sun: 140, wht: 206, gry: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far blue light has scattered out from the bits of air it met, 0 to 1 */
  function scatter(t) { return beat(t); }
  /* how far the Sun has gone down, 0 (high) to 1 (at the hills), and how orange the sky has turned */
  function setting(t) { var p = ease(clamp(beat(t) / 0.85, 0, 1)); return { down: p, glow: p }; }
  /* how far the white cloud has drifted across, 0 to 1 */
  function drift(t) { return beat(t); }
  /* how thick and dark the grey cloud has grown, 0 to 1, and whether the rain has begun */
  function darken(t) { var p = clamp(beat(t) / 0.7, 0, 1); return { dark: ease(p), rain: beat(t) > 0.7 }; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var i;
    if (k === 'sky') {
      backdrop(c, x, y, WW, WH, '#4a8ad8', '#bcdcf6');
      var sc = lit ? scatter(t) : 0;
      nib(c, '#fff4b0', 2); sline(c, x, y + 30, x + 42, y + 30);
      c.fillStyle = '#ffffff'; circ(c, x + 42, y + 30, 2.4);
      if (lit) { c.fillStyle = '#2a6ad8'; for (i = 0; i < 8; i++) { var a = i / 8 * TAU; circ(c, x + 42 + Math.cos(a) * sc * 30, y + 30 + Math.sin(a) * sc * 24, 2.2); } }
    } else if (k === 'sun') {
      var st = lit ? setting(t) : { down: 0.3, glow: 0.3 };
      backdrop(c, x, y, WW, WH, '#4a8ad8', '#bcdcf6');
      c.globalAlpha = c.globalAlpha * st.glow; backdrop(c, x, y, WW, WH, '#7a5aa0', '#f09a40'); c.globalAlpha = lit ? 1 : 0.6;
      sunDisc(c, x + 42, y + 10 + st.down * 38, 7, st.down > 0.5 ? '#ffc060' : '#fff4b0');
      poly(c, [x, y + 52, x + 30, y + 46, x + 56, y + 50, x + 84, y + 44, x + 84, y + 62, x, y + 62], '#4a3a4a');
    } else if (k === 'wht') {
      backdrop(c, x, y, WW, WH, '#4a8ad8', '#bcdcf6');
      cloud(c, x - 30 + (lit ? drift(t) : 0.5) * 80, y + 34, 0.8, '#ffffff', '#eef2f6');
    } else {
      var dk = lit ? darken(t) : { dark: 0.3, rain: false };
      backdrop(c, x, y, WW, WH, '#6a8ab0', '#a0b4c8');
      var top = Math.round(240 - dk.dark * 130), bot = Math.round(200 - dk.dark * 140);
      cloud(c, x + 10, y + 28, 0.85 + dk.dark * 0.15, 'rgb(' + top + ',' + top + ',' + (top + 8) + ')', 'rgb(' + bot + ',' + bot + ',' + (bot + 10) + ')');
      if (dk.rain) { nib(c, '#6a9ad8', 1.6); for (i = 0; i < 7; i++) { var rx = x + 14 + i * 9, ry = y + 44 + ((beat(t) * 60 + i * 7) % 14); sline(c, rx, ry, rx - 2, ry + 5); } }
    }
    c.restore();
  }
  var SAY = { sky: 'blue light scattering', sun: 'the Sun going down', wht: 'a cloud drifting by', gry: 'a cloud growing dark' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-skycolours', BG, 0.6, function (e2) {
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
    c.fillStyle = '#f6f4ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }

  /* the key at the side: a little drawing of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    if (k === 'sky') { c.fillStyle = '#4a8ad8'; c.fillRect(x - 15, y - 15, 30, 30); }
    else if (k === 'sun') { backdrop(c, x - 15, y - 15, 30, 30, '#7a5aa0', '#f09a40'); sunDisc(c, x, y + 6, 6, '#ffc060'); c.fillStyle = '#4a3a4a'; c.fillRect(x - 15, y + 8, 30, 8); }
    else if (k === 'wht') { c.fillStyle = '#4a8ad8'; c.fillRect(x - 15, y - 15, 30, 30); cloud(c, x - 11, y + 2, 0.45, '#ffffff'); }
    else { c.fillStyle = '#8a9ab0'; c.fillRect(x - 15, y - 15, 30, 30); cloud(c, x - 11, y, 0.45, '#9aa2ae', '#4a5260'); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Why that colour?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.SkyColours = GG.dr.kit('skycolours', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.scatter = scatter; SET.setting = setting; SET.drift = drift; SET.darken = darken;
  GG.pickTable(SET, {
    key: 'skycolours', pre: 'uk', per: PER_DAY, order: order, qs: QS, facts: GG.SKYCOLOURS_FACTS, next: 'nextCard',
    intro: 'Here are four colours the sky shows, and why: a blue sky, a sunset, a white cloud and a grey one.',
    q: 'Which is it?',
    run: 'Off to find out\u2026', more: 'And a question about the colours of the sky:',
    at: 'the sky or sunset board'
  });
  GG.tableBase(SET, { label: ['SKY OR SUNSET', 'sky or sunset board'], prompt: ['Tap to look at why the sky has its colours', 'Tap to look at today\u2019s sky or sunset cards'], spot: [308, -1180, -300, 14, true, 2], key: 'skycolours', pre: 'uk', hint: 'Near here there is a sky or sunset board. Is each card about a blue sky, a sunset, a white cloud or a grey cloud?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold setting sun on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#283a60'; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#ffd84a'; c.beginPath(); c.arc(0, -26, 9, Math.PI, 0); c.closePath(); c.fill();
      c.fillRect(-14, -25, 28, 2.4);
    }], draw: ['uk-stage', GG.dr.scene(SET, 'screen-skycolours', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
