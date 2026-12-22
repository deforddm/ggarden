/* Guin's Garden - v1.210: Reflect, refract or absorb?

   A light bench on a stand: a little torch shining at a mirror, a glass
   block and a black block. Each day three cards come up, one at a time,
   out of twelve things light meets: a still lake, a sheet of paper, sea ice
   and a white shirt; a straw in water, a magnifying glass, eyeglasses and
   your own eye; a dark shirt, something black, dark ocean water and dark
   rocks. She says what the light mostly does: bounce off (reflect), bend
   as it goes through (refract) or soak in (absorb). Then, on the bench
   beside the picture, that row lights up and a spot of light runs along
   its path: off the mirror, through the glass block, or into the black
   block, which warms up.
   Every fact was checked (December 2026):
   - Science Learning Hub (New Zealand), "Reflection of light": reflection
     is when light bounces off an object; for a smooth surface, reflected
     rays travel in the same direction; for a rough surface they scatter in
     all directions, which is diffuse reflection; most things we see are
     because light from a source has reflected off them; when the water in
     a lake or sea is very still, the reflection of the landscape is
     perfect.
   - Science Learning Hub, "Refraction of light": light changes direction
     as it passes from one transparent substance into another, caused by a
     change in speed; when light travels from air into water it slows down;
     a lens is simply a curved block of glass or plastic, the kind used for
     a magnifying glass; even our eyes depend on this bending of light, and
     without refraction we could not focus light onto the retina.
   - American Museum of Natural History, OLogy, "Refraction": refraction is
     the reason a straw in water looks bent or broken; the curve of
     eyeglasses directs light rays into the eyes more effectively;
     magnifying lenses bend the light rays so the image appears larger.
   - Science Learning Hub, "Colours of light": objects look different
     colours because they absorb some colours and reflect or transmit
     others; a red shirt absorbs the other colours and only reflects red;
     white objects reflect all colours; black objects absorb all colours,
     so no light is reflected.
   - UCAR Center for Science Education, "How Sunshine Warms the Earth": a
     dark shirt absorbs more sunshine than a light shirt, and you get
     warmer; the ocean and rocks absorb more sunshine because they are
     darker; sea ice is white, so it reflects sunshine back out to space.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.lightpaths = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,28,48,0.76)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 4155;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'reflect', name: 'Reflect', short: 'Reflect', secret: 'It bounces off' },
    { id: 'refract', name: 'Refract', short: 'Refract', secret: 'It bends' },
    { id: 'absorb', name: 'Absorb', short: 'Absorb', secret: 'It soaks in' }
  ];
  var CARDS = [
    { id: 'lake', k: 'reflect', name: 'A still lake', ask: 'On a very still day, the hills and trees show upside down in the lake.',
      says: 'Reflect! When a lake is very still, the light bouncing off it makes a perfect reflection of the land.' },
    { id: 'paper', k: 'reflect', name: 'A sheet of paper', ask: 'Light hits a rough sheet of white paper and scatters off in every direction, so you can see it from anywhere.',
      says: 'Reflect! A rough surface scatters reflected light in all directions. That is called diffuse reflection.' },
    { id: 'ice', k: 'reflect', name: 'Sea ice', ask: 'Bright white sea ice sends sunshine back up into space.',
      says: 'Reflect! Sea ice is white, so it reflects sunshine back out to space.' },
    { id: 'white', k: 'reflect', name: 'A white shirt', ask: 'A white shirt looks white because every colour of light bounces back off it.',
      says: 'Reflect! White things reflect all colours of light.' },
    { id: 'straw', k: 'refract', name: 'A straw in water', ask: 'A straw standing in a glass of water looks bent or broken where it goes into the water.',
      says: 'Refract! Light changes direction as it passes between water and air, so the straw looks bent.' },
    { id: 'magnify', k: 'refract', name: 'A magnifying glass', ask: 'A curved piece of glass makes a tiny ladybird look big.',
      says: 'Refract! A magnifying glass is a lens. It bends the light so the picture looks bigger.' },
    { id: 'glasses', k: 'refract', name: 'Eyeglasses', ask: 'The curved lenses in glasses help light into the eyes so things look sharp.',
      says: 'Refract! The curve of the lenses in glasses directs light into the eyes better.' },
    { id: 'eye', k: 'refract', name: 'Your own eye', ask: 'Light bends as it goes into your eye, so it comes into focus at the back.',
      says: 'Refract! Your eyes bend light too. Without refraction, light could not be focused at the back of your eye.' },
    { id: 'dark', k: 'absorb', name: 'A dark shirt', ask: 'On a warm, sunny day, a dark shirt soaks up the sunshine and you feel warmer.',
      says: 'Absorb! A dark shirt absorbs more sunshine than a light one, so you get warmer.' },
    { id: 'black', k: 'absorb', name: 'Something black', ask: 'Something black looks black because no light at all comes back off it.',
      says: 'Absorb! Black things absorb all colours of light, so none is reflected.' },
    { id: 'ocean', k: 'absorb', name: 'Dark ocean water', ask: 'The dark blue ocean soaks up sunshine and warms up.',
      says: 'Absorb! Dark ocean water absorbs sunshine.' },
    { id: 'rocks', k: 'absorb', name: 'Dark rocks', ask: 'Dark rocks out in the sun soak up sunshine and get warm.',
      says: 'Absorb! Rocks absorb a lot of sunshine because they are dark.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'mirror', q: 'What happens to light that hits a mirror?',
      opts: ['It bounces off', 'It soaks in', 'It stops dead'], right: 0,
      why: 'Light reflects off a mirror. On a smooth surface the reflected rays all travel in the same direction.' },
    { id: 'straw', q: 'Why does a straw in water look bent?',
      opts: ['Light changes direction', 'The water bends the straw', 'The glass is cracked'], right: 0,
      why: 'Light changes direction as it passes between water and air. That is refraction.' },
    { id: 'white', q: 'Why does a white shirt look white?',
      opts: ['It reflects all colours', 'It absorbs all colours', 'It glows'], right: 0,
      why: 'White things reflect all colours of light. Black things absorb them all.' },
    { id: 'cool', q: 'Which shirt keeps you cooler on a sunny day?',
      opts: ['A light one', 'A dark one', 'They are the same'], right: 0,
      why: 'A dark shirt absorbs more sunshine than a light one, so you get warmer in a dark shirt.' },
    { id: 'lens', q: 'What is a lens?',
      opts: ['A curved piece of glass or plastic', 'A flat mirror', 'A kind of torch'], right: 0,
      why: 'A lens is a curved block of glass or plastic. It bends light.' },
    { id: 'red', q: 'Why does a red shirt look red?',
      opts: ['It reflects red and absorbs the rest', 'It absorbs red', 'It is painted with light'], right: 0,
      why: 'A red shirt absorbs the other colours and only reflects red.' },
    { id: 'ice', q: 'What does white sea ice do with sunshine?',
      opts: ['Reflects it', 'Absorbs all of it', 'Turns it into rain'], right: 0,
      why: 'Sea ice is white, so it reflects sunshine back out to space.' },
    { id: 'slow', q: 'What does light do when it goes from air into water?',
      opts: ['Slows down', 'Speeds up', 'Stops completely'], right: 0,
      why: 'Light slows down when it goes from air into water. The change in speed is what makes it change direction.' }
  ];
  GG.LIGHT_PATH_FACTS = [
    'Reflection is when light bounces off an object. Most things you see, you see because light has reflected off them.',
    'A smooth surface, like a mirror, reflects light rays all in the same direction.',
    'A rough surface scatters reflected light in all directions. This is called diffuse reflection.',
    'When a lake is very still, its reflection of the land around it is perfect.',
    'Refraction is light changing direction as it passes from one see-through material into another, because its speed changes.',
    'When light goes from air into water, it slows down.',
    'A straw in a glass of water looks bent or broken because of refraction.',
    'A lens is a curved block of glass or plastic. Magnifying glasses and eyeglasses bend light with lenses, and your own eyes bend light too.',
    'Things look coloured because they absorb some colours of light and reflect others. A red shirt reflects red and absorbs the rest.',
    'White things reflect all colours. Black things absorb all colours, so no light is reflected.',
    'A dark shirt absorbs more sunshine than a light one, so you get warmer in it.',
    'White sea ice reflects sunshine back out to space, while the dark ocean absorbs it.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('lightpaths', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  var GLOW = '#ffd84a', BEAM = '#ffe060';
  /* the picture on the left, and the bench on the right with a row for each */
  var VX = 24, VY = 54, VW = 164, VH = 266, WX = VX + VW / 2, WY = VY + VH / 2;
  var BX = 300, ROW = { reflect: 116, refract: 200, absorb: 284 };
  function sun(c, x, y, r) {
    c.fillStyle = '#ffd040'; circ(c, x, y, r);
    nib(c, '#ffd040', 2.5); c.lineCap = 'round';
    for (var i = 0; i < 8; i++) { var a = i * TAU / 8; sline(c, x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4), x + Math.cos(a) * (r + 10), y + Math.sin(a) * (r + 10)); }
  }
  function ray(c, x0, y0, x1, y1, col, w) {
    nib(c, col || BEAM, w || 3); c.lineCap = 'round'; sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col || BEAM; poly(c, [x1 + Math.cos(a) * 6, y1 + Math.sin(a) * 6, x1 + Math.cos(a + 2.4) * 8, y1 + Math.sin(a + 2.4) * 8, x1 + Math.cos(a - 2.4) * 8, y1 + Math.sin(a - 2.4) * 8]);
  }
  function waves(c, x, y, t, col) {
    nib(c, col || 'rgba(255,120,60,0.85)', 2.5);
    for (var i = 0; i < 3; i++) { var xx = x - 14 + i * 14; c.beginPath(); for (var k = 0; k <= 8; k++) { var yy = y - k * 3; c[k ? 'lineTo' : 'moveTo'](xx + Math.sin(k * 0.9 + t * 4 + i) * 3, yy); } c.stroke(); }
  }
  function shirt(c, x, y, col) {
    c.fillStyle = col;
    poly(c, [x - 26, y - 40, x - 52, y - 22, x - 40, y - 4, x - 28, y - 12, x - 28, y + 44, x + 28, y + 44, x + 28, y - 12, x + 40, y - 4, x + 52, y - 22, x + 26, y - 40, x + 12, y - 40, x, y - 32, x - 12, y - 40]);
  }

  /* ---------- the twelve pictures on the left, each moving a little with t ---------- */
  var PICS = {
    lake: function (c, t) {
      var hz = 170, i;
      rect(c, '#bfe0f4', VX, VY, VW, hz - VY);
      c.fillStyle = '#6a9a5a'; poly(c, [VX, hz, VX + 40, hz - 60, VX + 90, hz - 20, VX + 130, hz - 70, VX + VW, hz - 30, VX + VW, hz]);
      rect(c, '#7ab0d8', VX, hz, VW, VY + VH - hz);
      c.save(); c.globalAlpha = 0.6;
      c.fillStyle = '#5a8a6a'; poly(c, [VX, hz, VX + 40, hz + 60, VX + 90, hz + 20, VX + 130, hz + 70, VX + VW, hz + 30, VX + VW, hz]);
      c.restore();
      for (i = 0; i < 3; i++) { var x = VX + 30 + i * 50; c.fillStyle = '#3a6a3a'; poly(c, [x, hz - 40, x - 10, hz - 4, x + 10, hz - 4]); c.fillStyle = 'rgba(58,106,58,0.6)'; poly(c, [x, hz + 40, x - 10, hz + 4, x + 10, hz + 4]); }
      nib(c, 'rgba(255,255,255,0.5)', 1.5); for (i = 0; i < 4; i++) sline(c, VX + 20 + i * 36 + Math.sin(t * 1.5 + i) * 4, 250 + i * 14, VX + 44 + i * 36 + Math.sin(t * 1.5 + i) * 4, 250 + i * 14);
    },
    paper: function (c, t) {
      rect(c, '#c8b896', VX, VY, VW, VH);
      c.fillStyle = '#fbfaf4'; poly(c, [VX + 20, 160, VX + 140, 148, VX + 150, 300, VX + 26, 306]);
      var px = WX - 2, py = 226, i;
      ray(c, VX + 14, VY + 14, px - 8, py - 10);
      for (i = 0; i < 6; i++) { var a = -2.9 + i * 0.5 + Math.sin(t * 2) * 0.03; ray(c, px, py, px + Math.cos(a) * 60, py + Math.sin(a) * 60, 'rgba(255,200,60,0.9)', 2.5); }
    },
    ice: function (c, t) {
      rect(c, '#0e1a3a', VX, VY, VW, 90); sun(c, VX + 34, VY + 32, 14);
      rect(c, '#1a4a7a', VX, VY + 90, VW, VH - 90);
      c.fillStyle = '#f4f8fc'; poly(c, [VX + 20, 220, VX + 60, 200, VX + 150, 206, VX + 140, 240, VX + 30, 246]);
      c.fillStyle = '#c8dcec'; poly(c, [VX + 30, 246, VX + 140, 240, VX + 136, 252, VX + 34, 258]);
      ray(c, VX + 44, VY + 48, VX + 80, 206);
      ray(c, VX + 92, 206, VX + 140 + Math.sin(t * 2) * 2, VY + 40);
    },
    white: function (c, t) {
      rect(c, '#b8c8d8', VX, VY, VW, VH);
      shirt(c, WX, 226, '#fbfbf8');
      var cols = ['#e84a4a', '#f0a020', '#4ab04a', '#4a7ae8'], i;
      for (i = 0; i < 4; i++) { var y0 = VY + 30 + i * 22; ray(c, VX + 8, y0, WX - 20, 190 + i * 8, cols[i], 2.5); ray(c, WX + 10, 190 + i * 8, VX + VW - 10 - Math.sin(t * 2) * 2, y0, cols[i], 2.5); }
    },
    straw: function (c, t) {
      rect(c, '#e4ded0', VX, VY, VW, VH);
      var gx0 = WX - 46, gx1 = WX + 46, top = 130, wl = 190, bot = 300;
      rect(c, 'rgba(150,200,240,0.6)', gx0, wl, gx1 - gx0, bot - wl);
      nib(c, '#7a8a9a', 3); sline(c, gx0, top, gx0 + 4, bot); sline(c, gx1, top, gx1 - 4, bot); sline(c, gx0 + 4, bot, gx1 - 4, bot);
      nib(c, 'rgba(255,255,255,0.7)', 2); sline(c, gx0 + 2, wl, gx1 - 2, wl);
      /* the straw: straight above the water, shifted and steeper below */
      var w = Math.sin(t * 1.2) * 1.5;
      nib(c, '#e8504a', 10); c.lineCap = 'butt';
      sline(c, WX - 40 + w, 96, WX - 8 + w, wl);
      sline(c, WX + 6 + w, wl, WX + 24 + w, 290);
    },
    magnify: function (c, t) {
      rect(c, '#dce8d0', VX, VY, VW, VH);
      function lady(x, y, s) { c.fillStyle = '#d8302a'; ell(c, x, y, 9 * s, 7 * s); c.fillStyle = '#1a1a1a'; circ(c, x - 9 * s, y, 3.5 * s); nib(c, '#1a1a1a', 1.2 * s); sline(c, x - 2 * s, y - 7 * s, x - 2 * s, y + 7 * s); c.fillStyle = '#1a1a1a'; circ(c, x + 3 * s, y - 3 * s, 1.6 * s); circ(c, x + 3 * s, y + 3 * s, 1.6 * s); }
      lady(VX + 36, 280, 1);
      var lx = WX + 10, ly = 170 + Math.sin(t * 1.4) * 3;
      nib(c, '#6a4a2a', 9); c.lineCap = 'round'; sline(c, lx + 40, ly + 40, lx + 70, ly + 74);
      c.fillStyle = '#eef6ff'; circ(c, lx, ly, 52);
      lady(lx, ly, 3.4);
      nib(c, '#3a3a40', 5); c.beginPath(); c.arc(lx, ly, 52, 0, TAU); c.stroke();
    },
    glasses: function (c, t) {
      rect(c, '#e8e0f0', VX, VY, VW, VH);
      var y = 150, i;
      nib(c, '#3a2a4a', 4);
      c.beginPath(); c.arc(WX - 34, y, 28, 0, TAU); c.stroke(); c.beginPath(); c.arc(WX + 34, y, 28, 0, TAU); c.stroke();
      sline(c, WX - 6, y - 4, WX + 6, y - 4); sline(c, WX - 62, y - 6, VX + 6, y - 14); sline(c, WX + 62, y - 6, VX + VW - 6, y - 14);
      c.fillStyle = 'rgba(180,220,255,0.35)'; circ(c, WX - 34, y, 26); circ(c, WX + 34, y, 26);
      for (i = -1; i <= 1; i++) { ray(c, WX - 34 + i * 16, 270, WX - 34 + i * 16, y + 22, 'rgba(255,200,60,0.9)', 2.5); }
      var f = 0.5 + 0.5 * Math.sin(t * 1.6);
      nib(c, 'rgba(255,200,60,0.9)', 2.5);
      for (i = -1; i <= 1; i++) sline(c, WX - 34 + i * 16, y - 22, WX - 34 + i * 4, VY + 20 + f * 4);
    },
    eye: function (c, t) {
      rect(c, '#f4ece4', VX, VY, VW, VH);
      var ex = WX + 20, ey = 190, i;
      c.fillStyle = '#fbfbfb'; circ(c, ex, ey, 56);
      nib(c, '#8a7a6a', 3); c.beginPath(); c.arc(ex, ey, 56, 0, TAU); c.stroke();
      c.fillStyle = '#e8a0a0'; c.beginPath(); c.arc(ex, ey, 56, -0.9, 0.9); c.arc(ex, ey, 48, 0.9, -0.9, true); c.fill();
      c.fillStyle = '#6aa0d8'; ell(c, ex - 50, ey, 6, 22);
      c.fillStyle = 'rgba(200,220,240,0.9)'; ell(c, ex - 38, ey, 8, 16);
      var f = Math.sin(t * 2) * 1;
      nib(c, 'rgba(240,170,30,0.95)', 2.5);
      for (i = -1; i <= 1; i += 2) { sline(c, VX + 6, ey + i * 14, ex - 38, ey + i * 12); sline(c, ex - 38, ey + i * 12, ex + 52, ey + f); }
      c.fillStyle = '#f0a020'; circ(c, ex + 52, ey + f, 4);
    },
    dark: function (c, t) {
      rect(c, '#bfe0f4', VX, VY, VW, VH); sun(c, VX + 30, VY + 30, 14);
      shirt(c, WX + 6, 226, '#2a2a4a');
      ray(c, VX + 44, VY + 46, WX - 4, 200);
      waves(c, WX + 6, 176, t);
    },
    black: function (c, t) {
      rect(c, '#e8e4d8', VX, VY, VW, VH);
      rect(c, '#101014', WX - 48, 170, 96, 96);
      var cols = ['#e84a4a', '#f0a020', '#4ab04a', '#4a7ae8'], i;
      for (i = 0; i < 4; i++) ray(c, VX + 8 + i * 10, VY + 20 + i * 24, WX - 34 + i * 18, 176 + Math.sin(t * 2 + i), cols[i], 2.5);
    },
    ocean: function (c, t) {
      rect(c, '#bfe0f4', VX, VY, VW, 90); sun(c, VX + 34, VY + 32, 14);
      var g = c.createLinearGradient(0, VY + 90, 0, VY + VH);
      g.addColorStop(0, '#1a4a8a'); g.addColorStop(1, '#0a1a3a');
      c.fillStyle = g; c.fillRect(VX, VY + 90, VW, VH - 90);
      nib(c, 'rgba(255,255,255,0.4)', 2); for (var i = 0; i < 4; i++) sline(c, VX + 14 + i * 38 + Math.sin(t * 1.4 + i) * 4, VY + 100, VX + 38 + i * 38 + Math.sin(t * 1.4 + i) * 4, VY + 100);
      ray(c, VX + 48, VY + 46, VX + 100, VY + 150);
      ray(c, VX + 70, VY + 40, VX + 130, VY + 170);
    },
    rocks: function (c, t) {
      rect(c, '#f4e0b0', VX, VY, VW, VH); sun(c, VX + VW - 36, VY + 32, 14);
      rect(c, '#d8b878', VX, 250, VW, VY + VH - 250);
      c.fillStyle = '#3a3438'; poly(c, [VX + 14, 260, VX + 30, 206, VX + 70, 190, VX + 96, 220, VX + 100, 262]);
      c.fillStyle = '#4a4248'; poly(c, [VX + 90, 266, VX + 104, 226, VX + 136, 218, VX + 156, 266]);
      ray(c, VX + VW - 48, VY + 46, VX + 70, 196);
      waves(c, VX + 60, 184, t);
    }
  };

  /* the bench on the right: a small torch shining on a mirror, a glass
     block and a black block; the right row lights up and a spot of light
     runs along its path once she answers */
  function bench(c, C, t, play, e) {
    var lit = play ? C.k : null, k;
    for (k in ROW) {
      var y = ROW[k], on = lit === k;
      c.save(); c.globalAlpha = lit && !on ? 1 - 0.55 * e : 1;
      if (on && e > 0) { c.fillStyle = 'rgba(255,216,74,' + (0.3 * e) + ')'; GG.dr.qbox(c, BX - 92, y - 36, 188, 72, 14); c.fill(); }
      /* the torch */
      c.fillStyle = '#4a5a7a'; rect(c, '#4a5a7a', BX - 84, y - 6, 24, 12); c.fillStyle = '#c8d0e0'; poly(c, [BX - 60, y - 9, BX - 52, y - 12, BX - 52, y + 12, BX - 60, y + 9]);
      if (k === 'reflect') {
        nib(c, '#c8ccd8', 5); sline(c, BX + 10, y + 26, BX + 30, y - 26);
        ray(c, BX - 48, y + 14, BX + 16, y + 10, on ? BEAM : 'rgba(255,224,96,0.5)', 2.5); ray(c, BX + 16, y + 10, BX - 30, y - 24, on ? BEAM : 'rgba(255,224,96,0.5)', 2.5);
      } else if (k === 'refract') {
        rect(c, 'rgba(150,200,240,0.7)', BX - 2, y - 26, 44, 52);
        nib(c, '#8ab0d0', 1.5); c.strokeRect(BX - 2, y - 26, 44, 52);
        var col = on ? BEAM : 'rgba(255,224,96,0.5)';
        nib(c, col, 2.5); sline(c, BX - 48, y - 16, BX - 2, y - 6); sline(c, BX - 2, y - 6, BX + 42, y + 2); ray(c, BX + 42, y + 2, BX + 80, y + 10, col, 2.5);
      } else {
        rect(c, '#18181e', BX - 2, y - 24, 44, 48);
        ray(c, BX - 48, y, BX - 6, y, on ? BEAM : 'rgba(255,224,96,0.5)', 2.5);
        if (on && e > 0) { c.fillStyle = 'rgba(255,110,50,' + (0.45 * e * (0.7 + 0.3 * Math.sin(t * 4))) + ')'; c.fillRect(BX - 2, y - 24, 44, 48); waves(c, BX + 20, y - 30, t); }
      }
      c.restore();
    }
    /* the spot of light along the right path */
    if (play && e > 0) {
      var y0 = ROW[C.k], f = (t * 0.6) % 1, x, yy;
      if (C.k === 'reflect') { if (f < 0.5) { x = BX - 48 + 128 * f; yy = y0 + 14 - 8 * f; } else { x = BX + 16 - 92 * (f - 0.5); yy = y0 + 10 - 68 * (f - 0.5); } }
      else if (C.k === 'refract') { if (f < 0.35) { x = BX - 48 + 46 * f / 0.35; yy = y0 - 16 + 10 * f / 0.35; } else if (f < 0.7) { x = BX - 2 + 44 * (f - 0.35) / 0.35; yy = y0 - 6 + 8 * (f - 0.35) / 0.35; } else { x = BX + 42 + 38 * (f - 0.7) / 0.3; yy = y0 + 2 + 8 * (f - 0.7) / 0.3; } }
      else { x = BX - 48 + Math.min(1, f / 0.5) * 46; yy = y0; }
      c.fillStyle = 'rgba(255,250,200,' + e + ')'; circ(c, x, yy, 5);
    }
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#1c2236', '#d0d4e0', true);
    var e = play ? ease(clamp((t - 0.3) / 1.2, 0, 1)) : 0;
    rect(c, '#f2f0ea', L, TOP, R - L, BOT - TOP);
    rect(c, '#3a4258', VX - 6, VY - 6, VW + 12, VH + 12);
    rect(c, '#e2e0da', 204, 70, 192, 252);
    c.save(); c.beginPath(); c.rect(VX, VY, VW, VH); c.clip();
    PICS[C.id](c, play ? t : 0.8);
    c.restore();
    bench(c, C, play ? t : 0.8, play, e);
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, kindOf(C.k).name.toLowerCase(), 300, 318);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: each kind's own little picture */
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#f2f0ea', x - 16, y - 16, 32, 32);
    if (id === 'reflect') { nib(c, '#a8acb8', 3); sline(c, x + 6, y + 12, x + 12, y - 12); ray(c, x - 14, y + 8, x + 6, y + 2, '#e0a010', 2); ray(c, x + 6, y + 2, x - 10, y - 10, '#e0a010', 2); }
    else if (id === 'refract') { rect(c, 'rgba(120,180,230,0.8)', x - 4, y - 12, 14, 24); nib(c, '#e0a010', 2); sline(c, x - 14, y - 8, x - 4, y - 4); sline(c, x - 4, y - 4, x + 10, y + 2); ray(c, x + 10, y + 2, x + 13, y + 4, '#e0a010', 2); }
    else { rect(c, '#18181e', x - 2, y - 12, 16, 24); ray(c, x - 14, y, x - 5, y, '#e0a010', 2); }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'What does the light do?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 428, 160, 452, 528, 110); });
  }

  /* ------------------------------------------------------------------ */
  var LP = GG.LightPaths = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 137, 300, -1180, 5, true, 2); },
    labelOf: function () { return ['LIGHT', 'light bench']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to see what the light does' : 'Tap to look at today\u2019s light cards';
    },

    /* ---------- in the world ---------- */
    /* a light bench on a stand: a little torch shining at a mirror, a
       glass block and a black block. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#e2e0da'; c.fillRect(-16, -38, 32, 26);
        c.fillStyle = '#4a5a7a'; c.fillRect(-14, -28, 7, 5);
        GG.dr.nib(c, '#ffd040', 1.4); c.beginPath(); c.moveTo(-7, -26); c.lineTo(0, -26); c.stroke();
        c.fillStyle = '#c8ccd8'; c.fillRect(1, -36, 2, 9);
        c.fillStyle = 'rgba(150,200,240,0.85)'; c.fillRect(5, -34, 5, 8);
        c.fillStyle = '#18181e'; c.fillRect(5, -22, 6, 7);
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'lp-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(LP, {
    key: 'lightpaths', pre: 'lp', per: PER_DAY, order: order, qs: QS, facts: GG.LIGHT_PATH_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'When light meets something, it can reflect (bounce off), refract (bend as it goes through) or be absorbed (soak in). ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Does the light mostly reflect, refract or get absorbed?';
    },
    run: 'Watch the light\u2026', more: 'And a question about light:',
    at: 'the light bench'
  });
  GG.tableBase(LP, { key: 'lightpaths', pre: 'lp', hint: 'Near here there is a light bench. Does the light reflect, refract or get absorbed?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
