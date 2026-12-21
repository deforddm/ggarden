/* Guin's Garden - v1.142: Shines or reflects?

   A table with a light box: a dark box with a little window in the front.
   Each day three things show in it, one at a time: some make their own
   light (the Sun, lightning, a torch, a lamp, a candle, a campfire, a
   television) and some only reflect it (the Moon, a mirror, kitchen foil,
   a silver coin, a high-vis vest, a bike reflector). She says which, then
   watches the light: out in straight lines in all directions from a light
   source, or from a light source to the thing and bounced off to her eye.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Light sources and light reflectors":
     light can come from many sources, such as the Sun, stars, torches,
     lamps and candles; some objects appear to shine but they are
     reflecting light from a light source; something that is a light
     source produces its own light; to reflect light is when light hits a
     surface and bounces off in another direction; high-vis clothing is
     designed to reflect light and be easily seen; children often think
     light reflectors are light sources because they shine; we need light
     to see; light travels in straight lines, from a source in all
     directions; a television, a star, a mobile phone, lightning and fire
     are light sources; the Moon appears to shine because it reflects
     light from the Sun; a mirror, kitchen foil, a silver coin, a high-vis
     vest or armband and bike reflectors are reflectors.
   - Oak, KS2 science, "Light sources": a light source produces and gives
     out light; light sources can be natural or made by humans; the Sun is
     our main natural light source; the Moon is not a light source, it does
     not produce its own light; pupils may think that all light sources
     are made by humans, or that the Moon is a light source.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.lightsrc = { days, right (days with all three right),
   best, day, got (that day's answers: thing id -> 'source' or 'reflect'),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the heart chart */
  var WAIT = 2115;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var WAYS = [
    { id: 'source', name: 'It makes its own light' },
    { id: 'reflect', name: 'It reflects light' }
  ];
  /* lit: what lights a reflector (sun or torch) */
  var THINGS = [
    { id: 'sun', name: 'The Sun', way: 'source',
      ask: 'The Sun, shining in the sky.',
      says: 'It makes its own light! The Sun is a light source, and our main natural one.' },
    { id: 'lightning', name: 'Lightning', way: 'source',
      ask: 'A flash of lightning in a storm.',
      says: 'It makes its own light! Lightning is a natural light source.' },
    { id: 'torch', name: 'A torch', way: 'source',
      ask: 'A torch, switched on.',
      says: 'It makes its own light! A torch is a light source made by people.' },
    { id: 'lamp', name: 'A lamp', way: 'source',
      ask: 'A lamp on a table, switched on.',
      says: 'It makes its own light! A lamp is a light source made by people.' },
    { id: 'candle', name: 'A candle', way: 'source',
      ask: 'A candle, lit by a grown-up.',
      says: 'It makes its own light! A candle\u2019s flame is a light source.' },
    { id: 'fire', name: 'A campfire', way: 'source',
      ask: 'A campfire, with a grown-up looking after it.',
      says: 'It makes its own light! Fire is a light source.' },
    { id: 'tv', name: 'A television', way: 'source',
      ask: 'A television, switched on.',
      says: 'It makes its own light! A television screen is a light source.' },
    { id: 'moon', name: 'The Moon', way: 'reflect', lit: 'sun',
      ask: 'The Moon, bright in the night sky.',
      says: 'It reflects light! The Moon is not a light source. It shines because it reflects light from the Sun.' },
    { id: 'mirror', name: 'A mirror', way: 'reflect', lit: 'torch',
      ask: 'A mirror, bright where a torch shines on it.',
      says: 'It reflects light! A mirror makes no light of its own. The light bounces off it.' },
    { id: 'foil', name: 'Kitchen foil', way: 'reflect', lit: 'torch',
      ask: 'A crumpled sheet of kitchen foil, all glinting.',
      says: 'It reflects light! The foil glints because light bounces off it, in all sorts of directions.' },
    { id: 'coin', name: 'A silver coin', way: 'reflect', lit: 'torch',
      ask: 'A shiny silver coin, gleaming.',
      says: 'It reflects light! The coin looks as if it shines, but the light is bouncing off it.' },
    { id: 'hivis', name: 'A high-vis vest', way: 'reflect', lit: 'torch',
      ask: 'A high-vis vest, its stripes bright in the dark.',
      says: 'It reflects light! High-vis clothing is made to reflect light, so the person wearing it is easy to see.' },
    { id: 'bike', name: 'A bike reflector', way: 'reflect', lit: 'torch',
      ask: 'A bike reflector, bright red in the dark.',
      says: 'It reflects light! A bike reflector makes no light. It bounces back the light that shines on it.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'source', q: 'What is a light source?',
      opts: ['Something that makes its own light', 'Something that bounces light back', 'Anything shiny that you can see'], right: 0,
      why: 'A light source produces its own light.' },
    { id: 'moon', q: 'Is the Moon a light source?',
      opts: ['No, it reflects light from the Sun', 'Yes, it makes its own light', 'Only on the night of a full Moon'], right: 0,
      why: 'The Moon is not a light source. It shines because it reflects light from the Sun.' },
    { id: 'main', q: 'What is our main natural light source?',
      opts: ['The Sun', 'The Moon', 'Lightning'], right: 0,
      why: 'The Sun is our main natural light source.' },
    { id: 'natural', q: 'Are all light sources made by people?',
      opts: ['No, some are natural', 'Yes, every one of them', 'Yes, all but the Moon'], right: 0,
      why: 'Some light sources are natural, like the Sun and lightning, and some are made by people, like torches and lamps.' },
    { id: 'reflect', q: 'What happens when light reflects?',
      opts: ['It hits a surface and bounces off', 'It is made inside the thing', 'It goes straight through'], right: 0,
      why: 'To reflect light is when light hits a surface and bounces off in another direction.' },
    { id: 'straight', q: 'How does light travel?',
      opts: ['In straight lines', 'Round corners', 'Only straight down'], right: 0,
      why: 'Light travels in straight lines, out from a light source in all directions.' },
    { id: 'hivis', q: 'Why do people wear high-vis clothing?',
      opts: ['It reflects light, so they are easy to see', 'It makes its own light after dark', 'It keeps them warm on cold nights'], right: 0,
      why: 'High-vis clothing is designed to reflect light, so the person wearing it is easy to see.' },
    { id: 'see', q: 'What do we need to be able to see things?',
      opts: ['Light', 'Sound', 'Air'], right: 0,
      why: 'We need light to see. Where there is no light at all, we cannot see anything.' }
  ];

  GG.LIGHTSRC_FACTS = [
    'A light source produces its own light. The Sun, stars, lightning, fire, candles, torches, lamps and screens are light sources.',
    'The Sun is our main natural light source. Some light sources are natural, and some are made by people.',
    'The Moon is not a light source. It shines because it reflects light from the Sun.',
    'To reflect light is when light hits a surface and bounces off in another direction. Mirrors, kitchen foil and shiny coins reflect light well.',
    'Some things look as if they shine, but they are reflecting light from a light source.',
    'High-vis clothing is designed to reflect light, so the person wearing it is easy to see.',
    'Light travels in straight lines, out from a light source in all directions. We need light to see.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function thingOf(id) { for (var i = 0; i < THINGS.length; i++) if (THINGS[i].id === id) return THINGS[i]; return null; }
  function wayOf(id) { for (var i = 0; i < WAYS.length; i++) if (WAYS[i].id === id) return WAYS[i]; return WAYS[0]; }
  /* today's three: at least one of each */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('lightsrc-order', THINGS.length) : THINGS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = THINGS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.way === T.way; })) continue;
      out.push(T);
    }
    return out;
  }

  var OX = 300, OY = 210;   // where the thing stands
  var EYE = [520, 330];      // her eye, looking in
  /* each thing, drawn at (OX, OY); glow: how much light it gives (0 or 1), lit: how much light falls on it */
  function thing(c, id, t, lit) {
    var i, x = OX, y = OY, k = 0.35 + 0.65 * lit;
    if (id === 'sun') {
      var g = c.createRadialGradient(x, y, 10, x, y, 110); g.addColorStop(0, 'rgba(255,230,120,0.9)'); g.addColorStop(1, 'rgba(255,200,80,0)');
      c.fillStyle = g; ell(c, x, y, 110, 110);
      c.fillStyle = '#ffd23a'; ell(c, x, y, 52, 52);
      c.fillStyle = '#ffe680'; ell(c, x - 12, y - 12, 26, 26);
    } else if (id === 'lightning') {
      c.fillStyle = '#5a6078'; ell(c, x - 40, y - 100, 60, 30); ell(c, x + 30, y - 106, 70, 34); ell(c, x, y - 120, 60, 30);
      c.fillStyle = 'rgba(255,250,200,' + (0.6 + 0.4 * Math.abs(Math.sin(t * 9))) + ')';
      c.beginPath(); c.moveTo(x + 4, y - 86); c.lineTo(x - 26, y - 10); c.lineTo(x - 2, y - 14); c.lineTo(x - 22, y + 70); c.lineTo(x + 30, y - 30); c.lineTo(x + 6, y - 26); c.lineTo(x + 26, y - 86); c.closePath(); c.fill();
    } else if (id === 'torch') {
      c.save(); c.translate(x - 20, y); c.rotate(-0.15);
      c.fillStyle = '#3a6ad0'; c.fillRect(-70, -16, 80, 32); c.fillStyle = '#2a4a98'; c.fillRect(-70, -16, 10, 32);
      c.fillStyle = '#c8ccd8'; c.beginPath(); c.moveTo(10, -16); c.lineTo(34, -26); c.lineTo(34, 26); c.lineTo(10, 16); c.closePath(); c.fill();
      c.fillStyle = '#fff6c0'; ell(c, 34, 0, 6, 25);
      var bg = c.createLinearGradient(34, 0, 220, 0); bg.addColorStop(0, 'rgba(255,246,190,0.7)'); bg.addColorStop(1, 'rgba(255,246,190,0)');
      c.fillStyle = bg; c.beginPath(); c.moveTo(34, -25); c.lineTo(220, -80); c.lineTo(220, 80); c.lineTo(34, 25); c.closePath(); c.fill();
      c.restore();
    } else if (id === 'lamp') {
      c.fillStyle = '#8a6440'; c.fillRect(x - 40, y + 70, 80, 10); c.fillRect(x - 4, y - 10, 8, 80);
      var lg = c.createRadialGradient(x, y - 30, 10, x, y - 30, 120); lg.addColorStop(0, 'rgba(255,236,170,0.8)'); lg.addColorStop(1, 'rgba(255,236,170,0)');
      c.fillStyle = lg; ell(c, x, y - 30, 120, 120);
      c.fillStyle = '#f0d890'; c.beginPath(); c.moveTo(x - 30, y - 70); c.lineTo(x + 30, y - 70); c.lineTo(x + 50, y - 14); c.lineTo(x - 50, y - 14); c.closePath(); c.fill();
      c.fillStyle = '#fff8d0'; ell(c, x, y - 12, 14, 8);
    } else if (id === 'candle') {
      var cg = c.createRadialGradient(x, y - 70, 4, x, y - 70, 90); cg.addColorStop(0, 'rgba(255,220,130,0.8)'); cg.addColorStop(1, 'rgba(255,220,130,0)');
      c.fillStyle = cg; ell(c, x, y - 70, 90, 90);
      c.fillStyle = '#f4ecd8'; c.fillRect(x - 16, y - 50, 32, 120); c.fillStyle = '#e0d4b8'; c.fillRect(x + 8, y - 50, 8, 120);
      c.fillStyle = '#3a2a1a'; c.fillRect(x - 1.5, y - 60, 3, 10);
      var fl = 1 + 0.08 * Math.sin(t * 12);
      c.fillStyle = '#ffb030'; c.beginPath(); c.moveTo(x, y - 96 * fl); c.quadraticCurveTo(x + 14, y - 66, x, y - 56); c.quadraticCurveTo(x - 14, y - 66, x, y - 96 * fl); c.fill();
      c.fillStyle = '#fff0a0'; ell(c, x, y - 66, 4, 8);
    } else if (id === 'fire') {
      var fg = c.createRadialGradient(x, y + 20, 10, x, y + 20, 130); fg.addColorStop(0, 'rgba(255,170,80,0.8)'); fg.addColorStop(1, 'rgba(255,170,80,0)');
      c.fillStyle = fg; ell(c, x, y + 20, 130, 130);
      c.fillStyle = '#6a4428'; c.save(); c.translate(x, y + 70); c.rotate(0.3); c.fillRect(-60, -8, 120, 16); c.rotate(-0.6); c.fillRect(-60, -8, 120, 16); c.restore();
      var cols = ['#e84a20', '#f88a20', '#ffd040'];
      for (i = 0; i < 3; i++) { var h = (90 - i * 24) * (1 + 0.08 * Math.sin(t * 10 + i)), w = 50 - i * 12; c.fillStyle = cols[i]; c.beginPath(); c.moveTo(x - w, y + 64); c.quadraticCurveTo(x - w * 0.8, y + 64 - h * 0.6, x, y + 64 - h); c.quadraticCurveTo(x + w * 0.8, y + 64 - h * 0.6, x + w, y + 64); c.closePath(); c.fill(); }
    } else if (id === 'tv') {
      c.fillStyle = '#2a2a30'; c.fillRect(x - 90, y - 60, 180, 116); c.fillRect(x - 10, y + 56, 20, 16); c.fillRect(x - 40, y + 70, 80, 8);
      var sg = c.createLinearGradient(x - 80, y - 52, x + 80, y + 48); sg.addColorStop(0, '#7ac8f0'); sg.addColorStop(1, '#b8f0a0');
      c.fillStyle = sg; c.fillRect(x - 80, y - 52, 160, 100);
      c.fillStyle = '#ffd23a'; ell(c, x - 40, y - 20, 14, 14); c.fillStyle = '#4a9a3a'; ell(c, x + 10, y + 40, 70, 20);
      c.fillStyle = 'rgba(160,220,255,0.07)'; ell(c, x, y, 130, 100);
    } else if (id === 'moon') {
      c.fillStyle = 'rgb(' + Math.round(110 + 120 * k) + ',' + Math.round(110 + 118 * k) + ',' + Math.round(116 + 100 * k) + ')'; ell(c, x, y, 62, 62);
      c.fillStyle = 'rgba(80,80,90,' + (0.25 + 0.15 * k) + ')'; ell(c, x - 20, y - 14, 14, 12); ell(c, x + 18, y + 16, 18, 14); ell(c, x + 22, y - 26, 8, 7); ell(c, x - 24, y + 26, 9, 8);
    } else if (id === 'mirror') {
      c.fillStyle = '#8a6440'; c.fillRect(x - 6, y + 50, 12, 30); c.fillRect(x - 40, y + 76, 80, 8);
      c.fillStyle = '#c8a060'; ell(c, x, y - 10, 62, 82);
      c.fillStyle = 'rgb(' + Math.round(90 + 140 * k) + ',' + Math.round(100 + 140 * k) + ',' + Math.round(120 + 130 * k) + ')'; ell(c, x, y - 10, 52, 72);
      c.fillStyle = 'rgba(255,255,255,' + 0.5 * k + ')'; c.beginPath(); c.moveTo(x - 30, y - 40); c.lineTo(x - 10, y - 60); c.lineTo(x + 6, y - 60); c.lineTo(x - 30, y - 6); c.closePath(); c.fill();
    } else if (id === 'foil') {
      c.fillStyle = 'rgb(' + Math.round(100 + 120 * k) + ',' + Math.round(104 + 120 * k) + ',' + Math.round(110 + 120 * k) + ')';
      c.beginPath(); c.moveTo(x - 90, y - 40); c.lineTo(x - 30, y - 60); c.lineTo(x + 40, y - 50); c.lineTo(x + 92, y - 20); c.lineTo(x + 80, y + 50); c.lineTo(x + 10, y + 64); c.lineTo(x - 70, y + 44); c.closePath(); c.fill();
      for (i = 0; i < 14; i++) { var fx = x - 70 + (i * 37) % 150, fy = y - 40 + (i * 53) % 96; c.fillStyle = i % 2 ? 'rgba(255,255,255,' + 0.6 * k + ')' : 'rgba(60,64,72,0.3)'; c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx + 16, fy + 6); c.lineTo(fx + 4, fy + 18); c.closePath(); c.fill(); }
    } else if (id === 'coin') {
      c.fillStyle = 'rgb(' + Math.round(90 + 130 * k) + ',' + Math.round(92 + 130 * k) + ',' + Math.round(100 + 128 * k) + ')'; ell(c, x, y, 56, 56);
      c.strokeStyle = 'rgba(80,84,96,0.6)'; c.lineWidth = 4; c.beginPath(); c.arc(x, y, 46, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(80,84,96,0.5)'; ell(c, x, y - 4, 18, 22); c.fillStyle = 'rgba(255,255,255,' + 0.7 * k + ')'; ell(c, x - 22, y - 24, 10, 5, -0.7);
    } else if (id === 'hivis') {
      c.fillStyle = '#d8e840'; c.beginPath(); c.moveTo(x - 70, y - 80); c.lineTo(x - 30, y - 80); c.lineTo(x, y - 40); c.lineTo(x + 30, y - 80); c.lineTo(x + 70, y - 80); c.lineTo(x + 76, y + 80); c.lineTo(x - 76, y + 80); c.closePath(); c.fill();
      c.fillStyle = 'rgb(' + Math.round(120 + 135 * k) + ',' + Math.round(124 + 131 * k) + ',' + Math.round(130 + 125 * k) + ')'; c.fillRect(x - 74, y + 10, 148, 14); c.fillRect(x - 74, y + 44, 148, 14);
    } else if (id === 'bike') {
      c.strokeStyle = '#3a3a3a'; c.lineWidth = 6; c.beginPath(); c.arc(x - 20, y + 20, 80, 0, TAU); c.stroke();
      c.lineWidth = 2; for (i = 0; i < 12; i++) { var a = i * TAU / 12; c.beginPath(); c.moveTo(x - 20, y + 20); c.lineTo(x - 20 + Math.cos(a) * 78, y + 20 + Math.sin(a) * 78); c.stroke(); }
      c.fillStyle = 'rgb(' + Math.round(110 + 145 * k) + ',' + Math.round(20 + 40 * k) + ',' + Math.round(20 + 40 * k) + ')'; ell(c, x + 36, y - 8, 26, 16, 0.6);
      c.strokeStyle = 'rgba(255,200,200,' + 0.6 * k + ')'; c.lineWidth = 1.5; for (i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(x + 22 + i * 8, y - 20); c.lineTo(x + 50 + i * 8, y + 4); c.stroke(); }
    }
  }
  function eye(c) {
    c.fillStyle = '#ffffff'; ell(c, EYE[0], EYE[1], 30, 16);
    c.fillStyle = '#6a4a2a'; ell(c, EYE[0] - 6, EYE[1], 11, 11); c.fillStyle = '#1a1a1a'; ell(c, EYE[0] - 6, EYE[1], 5, 5);
    c.strokeStyle = '#3a2a1a'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(EYE[0], EYE[1], 30, 16, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
    c.fillStyle = '#f0f0e0'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('your eye', EYE[0], EYE[1] + 30);
  }
  /* a ray from a to b, drawn as far as f, with an arrowhead */
  function ray(c, a, b, f, col) {
    if (f <= 0) return;
    var x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(x, y); c.stroke();
    c.fillStyle = col; c.beginPath(); c.moveTo(x + Math.cos(ang) * 8, y + Math.sin(ang) * 8); c.lineTo(x + Math.cos(ang + 2.5) * 8, y + Math.sin(ang + 2.5) * 8); c.lineTo(x + Math.cos(ang - 2.5) * 8, y + Math.sin(ang - 2.5) * 8); c.closePath(); c.fill();
  }
  var LIGHT = { sun: [70, 80], torch: [64, 120] };
  /* where the light falls on each reflector, from its middle */
  var HIT = { moon: [-34, -30], mirror: [-22, -30], foil: [-36, -20], coin: [-26, -22], hivis: [-30, 16], bike: [30, -12] };
  function scene(c, T, f, play, t) {
    var i;
    c.fillStyle = '#1a2240'; c.fillRect(0, 0, CW, CH);
    c.fillStyle = 'rgba(255,255,255,0.5)'; for (i = 0; i < 30; i++) ell(c, (i * 97) % 600, 40 + (i * 61) % 200, 1.2, 1.2);
    eye(c);
    if (T.way === 'source') {
      thing(c, T.id, t, 1);
      if (play) {
        /* out in straight lines, in every direction, and one into her eye */
        var g = ease(f / 0.7);
        if (T.id === 'torch') {
          /* a torch's case stops the light going back: it all goes out of the front, in its beam */
          var hx = OX + 14, hy = OY - 6;
          for (i = 0; i < 5; i++) { var bt = -0.6 + i * 0.22; ray(c, [hx + Math.cos(bt) * 30, hy + Math.sin(bt) * 30], [hx + Math.cos(bt) * 250, hy + Math.sin(bt) * 250], g, 'rgba(255,236,150,0.85)'); }
          ray(c, [hx + 20, hy + 14], [EYE[0] - 32, EYE[1] - 6], ease((f - 0.3) / 0.5), '#fff2a0');
        } else {
          for (i = 0; i < 12; i++) { var a = i * TAU / 12 + 0.13, r0 = 70; ray(c, [OX + Math.cos(a) * r0, OY + Math.sin(a) * r0], [OX + Math.cos(a) * 220, OY + Math.sin(a) * 220], g, 'rgba(255,236,150,0.85)'); }
          ray(c, [OX + 60, OY + 30], [EYE[0] - 32, EYE[1] - 6], ease((f - 0.3) / 0.5), '#fff2a0');
        }
      }
    } else {
      var L = LIGHT[T.lit] || LIGHT.torch, g1 = play ? ease(f / 0.45) : 0, g2 = play ? ease((f - 0.45) / 0.45) : 0;
      /* the light that lights it */
      if (T.lit === 'sun') { c.fillStyle = '#ffd23a'; ell(c, L[0], L[1], 30, 30); c.fillStyle = '#f0f0e0'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('the Sun', L[0], L[1] + 46); }
      else { c.save(); c.translate(L[0], L[1]); c.rotate(0.45); c.fillStyle = '#3a6ad0'; c.fillRect(-40, -10, 46, 20); c.fillStyle = '#fff6c0'; ell(c, 8, 0, 4, 12); c.restore(); c.fillStyle = '#f0f0e0'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('a torch', L[0], L[1] + 36); }
      thing(c, T.id, t, play ? g1 : 0.6);
      if (play) {
        /* to the place on it the light falls on, and from there into her eye */
        var hp = HIT[T.id] || [-30, -20], hit = [OX + hp[0], OY + hp[1]];
        ray(c, [L[0] + 20, L[1] + 10], hit, g1, 'rgba(255,236,150,0.95)');
        ray(c, hit, [EYE[0] - 32, EYE[1] - 6], g2, '#fff2a0');
      }
    }
    if (!play) { c.fillStyle = '#ffd860'; c.font = '800 54px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 520, 180); }
  }

  /* ------------------------------------------------------------------ */
  var LS = GG.LightSource = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, lightsrc: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    THINGS: THINGS, WAYS: WAYS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 69, 1180, 300, 4, true, 2); },
    labelOf: function () { return ['SHINE', 'light box']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the light box' : 'Tap to look at today\u2019s light box';
    },

    /* ---------- in the world ---------- */
    /* a table with a dark box on it, a little window in front, a glow inside: painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 46;
      cv.width = 52 * S; cv.height = 50 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = '#1a2240'; c.fillRect(-16, -32, 32, 18);
        c.fillStyle = '#2a3460'; c.fillRect(-16, -32, 32, 3);
        c.fillStyle = '#ffd860'; ell(c, -4, -23, 3, 3);
        c.fillStyle = 'rgba(255,216,96,0.35)'; ell(c, -4, -23, 7, 6);
        c.fillStyle = '#c8ccd8'; ell(c, 8, -22, 3, 3);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('ls-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var T = v.run || (v.stage === 'guess' ? this.nextThing() : null), t = -1;
      if (!T && v.last) T = thingOf(v.last);
      if (!T) T = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === T.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got();
      c.save(); scene(c, T, f, t >= 0, now / 1000); c.restore();
      if (t >= RUN) {
        var ok = G[T.id] === T.way;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(330, 44, 260, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(wayOf(T.way).name + (ok ? '  \u2713' : '  \u2717'), 460, 61, 250);
      }
      /* the three things along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === T ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.way; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(LS, {
    key: 'lightsrc', pre: 'ls', per: PER_DAY, order: order, qs: QS, facts: GG.LIGHTSRC_FACTS, next: 'nextThing',
    right: function (T) { return T.way; },
    choices: function () { return WAYS.map(function (A) { return { id: A.id, label: A.name }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Some things make their own light: they are light sources. Others only look as if they shine, because light bounces off them. ' : '') +
        'Thing ' + n + ' of 3: ' + T.ask + ' Does it make its own light, or reflect light?';
    },
    run: 'Follow the light\u2026', more: 'And a question about light:',
    rest: 'Those were today\u2019s three things. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three things for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the light box: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(LS, { key: 'lightsrc', pre: 'ls', hint: 'Near here there is a light box. Does each thing make its own light, or reflect it?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
