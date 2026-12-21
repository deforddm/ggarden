/* Guin's Garden - v1.147: Plug, batteries or neither?

   A table with a gadget shelf. Each day three things stand on it, one at a
   time, out of twelve: a kettle, a washing machine, a hair dryer, an iron,
   a torch, a TV remote, a remote-control car, a digital watch, a candle, a
   bicycle, a reflective jacket and a kite. She says where each gets its
   electricity: from the mains, with a plug, from batteries, or not at all.
   Then she watches: a cable and plug reach out to a socket, batteries slide
   in, or a sign says it needs none.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Electrical appliances": an
     appliance is a device or piece of equipment designed to perform a
     specific task; an object that is electrical needs electricity to
     function; some electrical appliances use batteries and some are powered
     by mains electricity (with a plug); a misconception is that an
     appliance powered by batteries is not electrical because it is not
     plugged in; the first electrical appliances, such as the iron, kettle
     and light bulb, were invented in the 1800s; electricity heats and
     lights buildings and powers machines; a kettle is an electrical
     appliance, a reflective jacket is not.
   - UK Power Networks, Power Up, under-11s, "Using electricity safely":
     always keep electrical appliances away from water, because water
     conducts electricity; never poke fingers or anything else into
     electric sockets; never plug too many electrical appliances into one
     socket (the wires may overheat and catch fire); never pull a plug out
     by the wire, hold the plug instead; never fly a kite near an overhead
     line (electricity might be carried down the string back to you);
     never climb into substations; check for overhead lines before
     climbing a tree.
   - BC Hydro, "Safety for kids": never use anything with a cord or plug
     around water; never put fingers or other objects in an outlet; never
     pull a plug out by its cord; stay away from substations and power
     lines; never fly kites near power lines or climb trees near them.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.appliances = { days, right (days with all three
   right), best, day, got (that day's answers: thing id -> 'mains',
   'battery' or 'none'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the sky clock */
  var WAIT = 2265;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var WAYS = [
    { id: 'mains', name: 'Mains, with a plug' },
    { id: 'battery', name: 'Batteries' },
    { id: 'none', name: 'No electricity at all' }
  ];
  var THINGS = [
    { id: 'kettle', name: 'A kettle', way: 'mains', ask: 'An electric kettle, for boiling water.',
      says: 'Mains, with a plug! A kettle is an electrical appliance. Its cable and plug bring electricity from the mains.' },
    { id: 'washer', name: 'A washing machine', way: 'mains', ask: 'A washing machine, for washing clothes.',
      says: 'Mains, with a plug! A washing machine is an electrical appliance with a cable and plug for the mains.' },
    { id: 'dryer', name: 'A hair dryer', way: 'mains', ask: 'A hair dryer, blowing warm air.',
      says: 'Mains, with a plug! And because it has a plug, it must never be used near water, like a bath or a sink.' },
    { id: 'iron', name: 'An iron', way: 'mains', ask: 'An iron, for smoothing creased clothes.',
      says: 'Mains, with a plug! The electric iron was one of the very first electrical appliances, invented in the 1800s.' },
    { id: 'torch', name: 'A torch', way: 'battery', ask: 'A torch, to carry around in the dark.',
      says: 'Batteries! A torch is an electrical appliance too, even though it is not plugged in.' },
    { id: 'remote', name: 'A TV remote', way: 'battery', ask: 'A remote control, for changing the channel on a television.',
      says: 'Batteries! The remote has batteries inside, so it can work anywhere in the room.' },
    { id: 'car', name: 'A remote-control car', way: 'battery', ask: 'A toy car you drive with a remote control.',
      says: 'Batteries! Its batteries let it race about with no cable to trip over.' },
    { id: 'watch', name: 'A digital watch', way: 'battery', ask: 'A digital watch, showing the time in numbers.',
      says: 'Batteries! A tiny battery inside keeps it showing the time on your wrist.' },
    { id: 'candle', name: 'A candle', way: 'none', ask: 'A candle, giving light from its flame.',
      says: 'No electricity at all! A candle gives light from its flame. It is not an electrical appliance.' },
    { id: 'bike', name: 'A bicycle', way: 'none', ask: 'An ordinary bicycle, the kind you pedal.',
      says: 'No electricity at all! You make an ordinary bicycle go by pushing on the pedals.' },
    { id: 'vest', name: 'A reflective jacket', way: 'none', ask: 'A reflective jacket, with stripes that reflect light.',
      says: 'No electricity at all! Its stripes only reflect light. It is not an electrical appliance.' },
    { id: 'kite', name: 'A kite', way: 'none', ask: 'A kite, flying on a windy day.',
      says: 'No electricity at all! The wind lifts it. And never fly one near power lines: electricity might come down the string.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'what', q: 'What is an appliance?',
      opts: ['A device made to do a particular job', 'Any object at all, as long as it is made of metal', 'A kind of battery for a torch'], right: 0,
      why: 'An appliance is a device or piece of equipment made to do a particular job.' },
    { id: 'battery', q: 'Is a torch that runs on batteries an electrical appliance?',
      opts: ['Yes, it needs electricity to work', 'No, because it is not plugged into the wall', 'Only when it is switched off'], right: 0,
      why: 'An appliance that runs on batteries needs electricity to work, so it is electrical, even though it is not plugged in.' },
    { id: 'ways', q: 'Which are the two ways an appliance can get its electricity?',
      opts: ['From batteries, or from the mains with a plug', 'From a magnet, or from a mirror', 'From wood, or from water'], right: 0,
      why: 'Some electrical appliances use batteries, and some are powered by mains electricity, with a plug.' },
    { id: 'first', q: 'When were the first electrical appliances, like the iron and the kettle, invented?',
      opts: ['In the 1800s', 'In the 1500s', 'In the 1960s'], right: 0,
      why: 'The first electrical appliances, such as the iron, the kettle and the light bulb, were invented in the 1800s.' },
    { id: 'water', q: 'Why must electrical things be kept away from water?',
      opts: ['Water conducts electricity, so you could get a shock', 'Water makes them work much faster', 'Water switches them off safely'], right: 0,
      why: 'Water conducts electricity, so an electrical thing near water could give you a dangerous shock.' },
    { id: 'socket', q: 'What should go into an electric socket?',
      opts: ['Only a plug', 'A fork, to clean it out', 'Your fingers, if they are dry'], right: 0,
      why: 'Never put fingers or anything else into a socket. Only a plug goes in.' },
    { id: 'kite', q: 'Why should you never fly a kite near power lines?',
      opts: ['Electricity might come down the string to you', 'The kite would get far too hot to hold', 'Power lines pull kites towards them, like magnets do'], right: 0,
      why: 'If a kite touches an overhead line, electricity might be carried down the string to you.' },
    { id: 'plug', q: 'How should you take a plug out of its socket?',
      opts: ['Hold the plug itself, not the cord', 'Pull hard on the cord, as quickly as you can', 'Use wet hands to grip it'], right: 0,
      why: 'Never pull a plug out by its cord.' }
  ];

  GG.APPLIANCES_FACTS = [
    'An appliance is a device made to do a particular job. An electrical appliance needs electricity to work.',
    'Appliances get their electricity from batteries, or from the mains, through a plug.',
    'An appliance that runs on batteries is electrical too, even though it is not plugged in.',
    'The first electrical appliances, such as the iron, the kettle and the light bulb, were invented in the 1800s.',
    'Keep electrical appliances away from water. Water conducts electricity, so you could get a dangerous shock.',
    'Never poke anything into an electric socket, never pull a plug out by its cord, and never plug too many appliances into one socket.',
    'Stay away from power lines and substations, and never fly a kite or climb a tree near power lines.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function thingOf(id) { for (var i = 0; i < THINGS.length; i++) if (THINGS[i].id === id) return THINGS[i]; return null; }
  function wayOf(id) { for (var i = 0; i < WAYS.length; i++) if (WAYS[i].id === id) return WAYS[i]; return WAYS[0]; }
  /* today's three: never all the same way */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('appliances-order', THINGS.length) : THINGS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = THINGS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.way === T.way; })) continue;
      out.push(T);
    }
    return out;
  }

  var SHELF = 316, OX = 240, OY = 230;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); c.fill(); }
  /* each thing, standing on the shelf round (OX, OY); returns where a cable leaves it */
  function thing(c, id, t) {
    var i, x = OX, y = OY;
    if (id === 'kettle') {
      c.fillStyle = '#3a3a3a'; rr(c, x - 60, SHELF - 14, 120, 14, 4);
      c.fillStyle = '#d8dce4'; c.beginPath(); c.moveTo(x - 48, SHELF - 14); c.lineTo(x - 40, y - 60); c.lineTo(x + 40, y - 60); c.lineTo(x + 48, SHELF - 14); c.closePath(); c.fill();
      c.fillStyle = '#b8bcc4'; c.fillRect(x - 40, y - 66, 80, 8); c.fillStyle = '#3a3a3a'; ell(c, x, y - 70, 10, 5);
      c.strokeStyle = '#3a3a3a'; c.lineWidth = 10; c.beginPath(); c.moveTo(x + 40, y - 50); c.quadraticCurveTo(x + 86, y - 40, x + 50, y + 40); c.stroke();
      c.fillStyle = '#d8dce4'; c.beginPath(); c.moveTo(x - 44, y - 40); c.lineTo(x - 78, y - 66); c.lineTo(x - 72, y - 52); c.lineTo(x - 46, y - 20); c.closePath(); c.fill();
      return [x + 60, SHELF - 7];
    } else if (id === 'washer') {
      c.fillStyle = '#f0f2f6'; rr(c, x - 80, y - 90, 160, SHELF - y + 90, 8);
      c.fillStyle = '#d8dce4'; c.fillRect(x - 80, y - 90, 160, 24);
      c.fillStyle = '#3a6ad0'; ell(c, x - 56, y - 78, 6, 6); ell(c, x - 38, y - 78, 6, 6);
      c.fillStyle = '#9aa0a8'; ell(c, x, y + 26, 54, 54); c.fillStyle = '#9cd0f0'; ell(c, x, y + 26, 44, 44);
      c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, x - 16, y + 10, 14, 8, -0.6);
      return [x + 80, SHELF - 20];
    } else if (id === 'dryer') {
      c.fillStyle = '#d84a8a'; rr(c, x - 70, y - 64, 140, 54, 26);
      c.fillStyle = '#b83a72'; c.fillRect(x + 64, y - 58, 22, 42);
      c.fillStyle = '#d84a8a'; c.save(); c.translate(x - 20, y - 20); c.rotate(0.25); rr(c, -16, 0, 34, 100, 10); c.restore();
      c.fillStyle = '#3a3a3a'; ell(c, x - 70, y - 37, 6, 22);
      return [x - 10, y + 80];
    } else if (id === 'iron') {
      /* drawn pointing left, so its cable leaves the heel towards the socket */
      c.save(); c.translate(2 * x, 0); c.scale(-1, 1);
      c.fillStyle = '#c8ccd4'; c.beginPath(); c.moveTo(x - 90, SHELF - 6); c.lineTo(x + 70, SHELF - 6); c.quadraticCurveTo(x + 90, SHELF - 30, x + 60, SHELF - 46); c.lineTo(x - 70, SHELF - 46); c.closePath(); c.fill();
      c.fillStyle = '#3a8ae0'; c.beginPath(); c.moveTo(x - 70, SHELF - 46); c.lineTo(x + 60, SHELF - 46); c.lineTo(x + 30, SHELF - 76); c.lineTo(x - 60, SHELF - 76); c.closePath(); c.fill();
      c.strokeStyle = '#2a5ab0'; c.lineWidth = 12; c.beginPath(); c.moveTo(x - 50, SHELF - 76); c.quadraticCurveTo(x - 10, SHELF - 124, x + 30, SHELF - 76); c.stroke();
      c.restore();
      return [x + 86, SHELF - 30];
    } else if (id === 'torch') {
      c.save(); c.translate(x, y + 30); c.rotate(-0.1);
      c.fillStyle = '#3a6ad0'; rr(c, -90, -20, 130, 40, 8); c.fillStyle = '#2a4a98'; c.fillRect(-60, -20, 8, 40);
      c.fillStyle = '#c8ccd8'; c.beginPath(); c.moveTo(40, -20); c.lineTo(70, -32); c.lineTo(70, 32); c.lineTo(40, 20); c.closePath(); c.fill();
      c.fillStyle = '#fff6c0'; ell(c, 70, 0, 6, 30); c.restore();
      return null;
    } else if (id === 'remote') {
      c.fillStyle = '#2a2a30'; rr(c, x - 34, y - 80, 68, 200, 14);
      c.fillStyle = '#d8463a'; ell(c, x, y - 58, 9, 9);
      c.fillStyle = '#8a8a94'; for (i = 0; i < 9; i++) rr(c, x - 22 + (i % 3) * 16, y - 30 + Math.floor(i / 3) * 22, 12, 12, 3);
      c.fillStyle = '#5a8ad8'; rr(c, x - 22, y + 42, 44, 14, 4);
      return null;
    } else if (id === 'car') {
      c.fillStyle = '#e8584a'; rr(c, x - 80, y + 20, 160, 46, 10); rr(c, x - 44, y - 12, 88, 40, 12);
      c.fillStyle = '#9cd0f0'; rr(c, x - 34, y - 4, 30, 22, 4); rr(c, x + 4, y - 4, 30, 22, 4);
      c.fillStyle = '#2a2a2a'; ell(c, x - 50, y + 66, 18, 18); ell(c, x + 50, y + 66, 18, 18); c.fillStyle = '#9a9a9a'; ell(c, x - 50, y + 66, 7, 7); ell(c, x + 50, y + 66, 7, 7);
      c.strokeStyle = '#3a3a3a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 60, y + 20); c.lineTo(x + 76, y - 40); c.stroke(); c.fillStyle = '#e8584a'; ell(c, x + 76, y - 42, 5, 5);
      return null;
    } else if (id === 'watch') {
      c.fillStyle = '#3a3a48'; rr(c, x - 22, y - 100, 44, 230, 10);
      c.fillStyle = '#5a5a68'; rr(c, x - 52, y - 30, 104, 90, 18);
      c.fillStyle = '#b8d8a8'; rr(c, x - 40, y - 18, 80, 66, 8);
      c.fillStyle = '#1a2a18'; c.font = '800 28px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('12:00', x, y + 15);
      return null;
    } else if (id === 'candle') {
      c.fillStyle = '#c8a070'; ell(c, x, SHELF - 6, 48, 10);
      c.fillStyle = '#f4ecd8'; c.fillRect(x - 22, y - 40, 44, SHELF - y + 34); c.fillStyle = '#e0d4b8'; c.fillRect(x + 12, y - 40, 10, SHELF - y + 34);
      c.fillStyle = '#3a2a1a'; c.fillRect(x - 1.5, y - 52, 3, 12);
      var fl = 1 + 0.08 * Math.sin(t * 12);
      c.fillStyle = '#ffb030'; c.beginPath(); c.moveTo(x, y - 92 * fl); c.quadraticCurveTo(x + 14, y - 62, x, y - 48); c.quadraticCurveTo(x - 14, y - 62, x, y - 92 * fl); c.fill();
      return null;
    } else if (id === 'bike') {
      c.strokeStyle = '#2a2a2a'; c.lineWidth = 6; c.beginPath(); c.arc(x - 80, SHELF - 52, 50, 0, TAU); c.stroke(); c.beginPath(); c.arc(x + 80, SHELF - 52, 50, 0, TAU); c.stroke();
      c.strokeStyle = '#3a8ae0'; c.lineWidth = 7; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - 80, SHELF - 52); c.lineTo(x - 20, SHELF - 120); c.lineTo(x + 60, SHELF - 120); c.lineTo(x + 80, SHELF - 52); c.moveTo(x - 20, SHELF - 120); c.lineTo(x, SHELF - 52); c.lineTo(x - 80, SHELF - 52); c.moveTo(x + 60, SHELF - 120); c.lineTo(x + 52, SHELF - 148); c.stroke();
      c.strokeStyle = '#2a2a2a'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 34, SHELF - 132); c.lineTo(x - 6, SHELF - 132); c.moveTo(x + 40, SHELF - 150); c.lineTo(x + 66, SHELF - 150); c.stroke();
      c.lineCap = 'butt'; c.fillStyle = '#2a2a2a'; ell(c, x, SHELF - 52, 8, 8);
      return null;
    } else if (id === 'vest') {
      c.fillStyle = '#d8e840'; c.beginPath(); c.moveTo(x - 70, y - 80); c.lineTo(x - 30, y - 80); c.lineTo(x, y - 40); c.lineTo(x + 30, y - 80); c.lineTo(x + 70, y - 80); c.lineTo(x + 76, y + 80); c.lineTo(x - 76, y + 80); c.closePath(); c.fill();
      c.fillStyle = '#e8eaee'; c.fillRect(x - 74, y + 10, 148, 14); c.fillRect(x - 74, y + 44, 148, 14);
      return null;
    } else if (id === 'kite') {
      c.fillStyle = '#e8584a'; c.beginPath(); c.moveTo(x, y - 100); c.lineTo(x + 60, y - 20); c.lineTo(x, y + 60); c.lineTo(x - 60, y - 20); c.closePath(); c.fill();
      c.fillStyle = '#f2d24a'; c.beginPath(); c.moveTo(x, y - 100); c.lineTo(x + 60, y - 20); c.lineTo(x, y - 20); c.closePath(); c.fill(); c.beginPath(); c.moveTo(x, y + 60); c.lineTo(x - 60, y - 20); c.lineTo(x, y - 20); c.closePath(); c.fill();
      c.strokeStyle = '#5a3a1a'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y + 60);
      for (i = 0; i < 6; i++) c.quadraticCurveTo(x + (i % 2 ? 20 : -20), y + 70 + i * 10, x + 4, y + 76 + i * 10);
      c.stroke();
      return null;
    }
    return null;
  }
  function socket(c) {
    c.fillStyle = '#f4f4f0'; rr(c, 482, 200, 76, 76, 10);
    c.strokeStyle = '#c8c8c0'; c.lineWidth = 2; c.strokeRect(484, 202, 72, 72);
    c.fillStyle = '#3a3a3a'; c.fillRect(514, 214, 12, 18); c.fillRect(496, 244, 10, 16); c.fillRect(534, 244, 10, 16);
  }
  function battery(c, bx, by, k) {
    c.save(); c.translate(bx, by); c.scale(k, k);
    c.fillStyle = '#2a2a30'; rr(c, 0, 0, 70, 26, 5); c.fillStyle = '#c8a040'; c.fillRect(56, 0, 14, 26); c.fillStyle = '#c8ccd4'; c.fillRect(70, 8, 5, 10);
    c.fillStyle = '#f2d24a'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('+', 63, 13);
    c.restore();
  }
  function word(c, text, x, y) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(text).width + 16;
    c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }

  function scene(c, T, f, play, t) {
    var i;
    c.fillStyle = '#f2ece0'; c.fillRect(0, 0, CW, CH);
    c.fillStyle = '#e6dece'; for (i = 0; i < 6; i++) c.fillRect(0, 40 + i * 52, CW, 2);
    c.fillStyle = '#a87c50'; c.fillRect(0, SHELF, CW, 16); c.fillStyle = '#8a6440'; c.fillRect(0, SHELF + 16, CW, CH - SHELF - 16);
    var out = thing(c, T.id, t), g = play ? ease(f / 0.6) : 0;
    if (!play) { c.fillStyle = '#e09a10'; c.font = '800 54px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 520, 120); return; }
    if (T.way === 'mains') {
      socket(c);
      /* the cable out to the socket, the plug going in, and a glow once it is on */
      var a = out || [OX + 60, SHELF - 10], px = 520, py = 244, ex = a[0] + (px - a[0]) * g, ey = a[1] + (py - a[1]) * g;
      c.strokeStyle = '#2a2a2a'; c.lineWidth = 6; c.beginPath(); c.moveTo(a[0], a[1]);
      c.quadraticCurveTo((a[0] + ex) / 2, Math.max(a[1], ey) + 40 * g, ex, ey); c.stroke();
      c.fillStyle = '#3a3a3a'; rr(c, ex - 18, ey - 20, 36, 40, 6); c.fillStyle = '#5a5a5a'; c.fillRect(ex - 10, ey - 12, 20, 4);
      if (f > 0.65) { c.fillStyle = 'rgba(255,200,60,' + Math.min(1, (f - 0.65) * 4) + ')'; ell(c, 520, 186, 9, 9); word(c, 'plugged in', 520, 300); }
    } else if (T.way === 'battery') {
      /* two batteries sliding into it */
      /* two batteries slide over to it, shrink and go inside; then a little pair stays by the words */
      var fade = f > 0.6 ? Math.max(0, 1 - (f - 0.6) * 5) : 1, k2 = 1 - 0.5 * g;
      if (fade > 0) {
        c.save(); c.globalAlpha = fade;
        for (i = 0; i < 2; i++) battery(c, 430 + (OX - 30 - 430) * g, 110 + i * 34 * k2 + (OY - 120) * g, k2);
        c.restore();
      }
      if (f > 0.65) { battery(c, 435, 170, 1); battery(c, 435, 200, 1); word(c, 'batteries inside', 470, 250); }
    } else {
      /* a sign: no electricity needed */
      if (f > 0.3) {
        var k = ease((f - 0.3) / 0.3);
        c.save(); c.globalAlpha = k;
        c.fillStyle = '#f2d24a'; c.beginPath(); c.moveTo(500, 120); c.lineTo(480, 170); c.lineTo(500, 168); c.lineTo(490, 210); c.lineTo(526, 150); c.lineTo(506, 152); c.lineTo(520, 120); c.closePath(); c.fill();
        c.strokeStyle = '#d8463a'; c.lineWidth = 8; c.beginPath(); c.arc(503, 165, 54, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(465, 127); c.lineTo(541, 203); c.stroke();
        c.restore();
        word(c, 'no electricity', 503, 250);
      }
    }
  }

  /* ------------------------------------------------------------------ */
  var AP = GG.Appliances = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, appliances: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    THINGS: THINGS, WAYS: WAYS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 74, -1180, -300, 4, true, 2); },
    labelOf: function () { return ['PLUG', 'gadget shelf']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the gadget shelf' : 'Tap to look at today\u2019s gadget shelf';
    },

    /* ---------- in the world ---------- */
    /* a table with a little shelf: a kettle, a torch and a candle. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = '#d8dce4'; c.fillRect(-16, -24, 10, 10); c.fillStyle = '#3a3a3a'; c.fillRect(-17, -15, 12, 1.5);
        c.fillStyle = '#3a6ad0'; c.fillRect(-2, -18, 10, 4); c.fillStyle = '#fff6c0'; c.fillRect(8, -18.5, 1.5, 5);
        c.fillStyle = '#f4ecd8'; c.fillRect(12, -24, 4, 10); c.fillStyle = '#ffb030'; ell(c, 14, -26.5, 1.2, 2.2);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('ap-stage');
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
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(350, 42, 240, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(wayOf(T.way).name + (ok ? '  \u2713' : '  \u2717'), 470, 59, 230);
      }
      /* the three things along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === T ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.way; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(AP, {
    key: 'appliances', pre: 'ap', per: PER_DAY, order: order, qs: QS, facts: GG.APPLIANCES_FACTS, next: 'nextThing',
    right: function (T) { return T.way; },
    choices: function () { return WAYS.map(function (A) { return { id: A.id, label: A.name, cls: 'wide' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Electrical appliances get their electricity from the mains, through a plug, or from batteries. Some things need none at all. ' : '') +
        'Thing ' + n + ' of 3: ' + T.ask + ' Where does it get its electricity?';
    },
    run: 'Watch where its electricity comes from\u2026', more: 'And a question about electricity:',
    rest: 'Those were today\u2019s three things. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three things for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the gadget shelf: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(AP, { key: 'appliances', pre: 'ap', hint: 'Near here there is a gadget shelf. Mains, batteries, or no electricity at all?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
