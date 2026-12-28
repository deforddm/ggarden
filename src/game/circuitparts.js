/* Guin's Garden - v1.371: Resistor, capacitor, diode or transistor?

   A circuit parts board: on the left of the card, a picture about one of
   four little parts found inside electronics: a resistor (it holds back
   the current, its coloured stripes a code for how much, measured in
   ohms, often wired with an LED), a capacitor (two plates close together
   but kept apart, storing energy and letting it out in a quick burst, as
   in a camera's flash; an early one was the Leyden jar), a diode (current
   goes through it one way only; its name from the Greek for two and
   path; an LED is one) or a transistor (a switch with no moving parts;
   the first working one made at Bell Labs in 1947; billions on a chip);
   on the right, four little windows, where the card's one lights up in
   gold and comes to life. Each day three cards come up, one at a time,
   out of twelve, and she says which it is. The electricity boards have
   circuit symbols, the units and the pioneers, but none on these parts.
   Checked (December 2026):
   - SparkFun, "Beginner Parts Kit Identification Guide": a resistor is
     added to limit the current; capacitors store energy; diodes make sure
     current only flows in one direction, a line marking the cathode; LEDs
     have an anode and a cathode; transistors can be thought of as
     electronic switches, with three terminals, a collector, an emitter
     and a base.
   - Wikipedia, "Resistor": it reduces current flow; resistance is
     measured in ohms; three to six coloured stripes show its value; LEDs
     need their current limited, so a resistor is often added in series.
   - Wikipedia, "Capacitor": two conductors close together, kept apart by
     an insulator; it stores energy in the electric field between its
     plates and can release it in a very short time compared with a
     battery, as in a camera's flash; the Leyden jar was made at the
     University of Leiden in 1746.
   - Wikipedia, "Diode": it conducts current mainly in one direction; its
     ends are the anode and the cathode, the cathode marked with a band;
     a light-emitting diode gives out light; the name joins the Greek for
     two and path.
   - Wikipedia, "Transistor": it can amplify or switch signals; the first
     working one was made in 1947 at Bell Labs by John Bardeen, Walter
     Brattain and William Shockley, who shared the 1956 Nobel Prize in
     Physics; a chip of 2023 may hold as many as 92 billion.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.circuitparts = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,54,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8985;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'res', name: 'Resistor', short: 'Resistor', secret: 'Holds back current' },
    { id: 'cap', name: 'Capacitor', short: 'Capacitor', secret: 'Stores a charge' },
    { id: 'dio', name: 'Diode', short: 'Diode', secret: 'One way only' },
    { id: 'tra', name: 'Transistor', short: 'Transistor', secret: 'A tiny switch' }
  ];
  var CARDS = [
    { id: 'bands', k: 'res', name: 'Coloured stripes', ask: 'The coloured stripes painted round it are a code that tells you how strongly it holds back the current.',
      says: 'Resistor! Each colour in the code stands for a number.' },
    { id: 'withled', k: 'res', name: 'Next to an LED', ask: 'It is often wired in a row with an LED, to keep the current through the LED small.',
      says: 'Resistor! An LED needs its current kept small.' },
    { id: 'ohms', k: 'res', name: 'Measured in ohms', ask: 'How strongly it holds back the current is measured in ohms.',
      says: 'Resistor! Its main job is to make less current flow.' },
    { id: 'plates', k: 'cap', name: 'Two plates', ask: 'Inside it, two metal plates sit very close together, kept apart by a layer that does not let electricity through.',
      says: 'Capacitor! It stores energy between its plates.' },
    { id: 'flash', k: 'cap', name: 'A camera\u2019s flash', ask: 'A camera\u2019s flash uses one to store up energy and then let it all out in a quick burst.',
      says: 'Capacitor! It can let its energy out much faster than a battery can.' },
    { id: 'leyden', k: 'cap', name: 'A glass jar', ask: 'An early kind, made in the 1740s, was a glass jar called a Leyden jar.',
      says: 'Capacitor! It was made at the University of Leiden, in the Netherlands.' },
    { id: 'oneway', k: 'dio', name: 'A one-way street', ask: 'It lets electric current flow through it in one direction, but not back the other way.',
      says: 'Diode! It works like a one-way door for current.' },
    { id: 'twopaths', k: 'dio', name: 'Greek for two paths', ask: 'Its name comes from the Greek words for two and path, and its two ends are called the anode and the cathode.',
      says: 'Diode! A band painted round it marks the cathode.' },
    { id: 'lightup', k: 'dio', name: 'Light-emitting', ask: 'An LED is one kind of this part, one that gives out light.',
      says: 'Diode! LED stands for light-emitting diode.' },
    { id: 'switch', k: 'tra', name: 'No moving parts', ask: 'It can work as a switch that turns current on and off, with no moving parts at all.',
      says: 'Transistor! It can also make a small signal bigger.' },
    { id: 'bell', k: 'tra', name: 'Bell Labs, 1947', ask: 'The first one that worked was made at Bell Labs in 1947, and its three makers later shared a Nobel Prize.',
      says: 'Transistor! John Bardeen, Walter Brattain and William Shockley won the prize in 1956.' },
    { id: 'billions', k: 'tra', name: 'Billions on a chip', ask: 'A single computer chip can hold billions of them.',
      says: 'Transistor! Each has three connections: the base, the collector and the emitter.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'ohm', q: 'What is the holding back of a resistor measured in?',
      opts: ['Ohms', 'Grams', 'Metres'], right: 0,
      why: 'It is measured in ohms.' },
    { id: 'way', q: 'Which way can current flow through a diode?',
      opts: ['Only one way', 'Both ways', 'Round in circles'], right: 0,
      why: 'Current can flow through a diode only one way.' },
    { id: 'led', q: 'What does the D in LED stand for?',
      opts: ['Diode', 'Daylight', 'Dimmer'], right: 0,
      why: 'LED stands for light-emitting diode.' },
    { id: 'year', q: 'When was the first working transistor made?',
      opts: ['1947', '1847', '1997'], right: 0,
      why: 'It was made at Bell Labs in 1947.' },
    { id: 'camera', q: 'Which part of a camera often uses a capacitor?',
      opts: ['The flash', 'The strap', 'The lens cap'], right: 0,
      why: 'The flash uses a capacitor to let out a quick burst of energy.' },
    { id: 'jar', q: 'What was the Leyden jar, made in the 1740s?',
      opts: ['An early capacitor', 'An early battery', 'An early bulb'], right: 0,
      why: 'The Leyden jar was an early capacitor, made at the University of Leiden.' },
    { id: 'stripes', q: 'What do the coloured stripes on a resistor tell you?',
      opts: ['How strongly it holds back current', 'Who made it', 'How old it is'], right: 0,
      why: 'The stripes are a code for how strongly it holds back the current.' },
    { id: 'chip', q: 'How many transistors can a big computer chip hold?',
      opts: ['Billions', 'About a hundred', 'Exactly twelve'], right: 0,
      why: 'A big computer chip can hold billions of them.' }
  ];
  GG.CIRCUITPARTS_FACTS = [
    'A resistor holds back the flow of electric current, and how strongly it does is measured in ohms.',
    'The coloured stripes on a resistor are a code that tells you how strongly it holds back the current.',
    'An LED is often wired in a row with a resistor, to keep the current through it small.',
    'A capacitor has two metal plates very close together, kept apart by a layer that does not let electricity through.',
    'A capacitor stores energy between its plates, and it can let it out much faster than a battery can, as in a camera\u2019s flash.',
    'One of the first capacitors was the Leyden jar, a glass jar made at the University of Leiden, in the Netherlands, in 1746.',
    'A diode lets current flow through it one way, but not back the other way.',
    'A diode\u2019s two ends are called the anode and the cathode, and a band painted round it marks the cathode.',
    'LED stands for light-emitting diode: a diode that gives out light.',
    'A transistor can work as a switch, turning current on and off with no moving parts, or make a small signal bigger.',
    'The first working transistor was made at Bell Labs in 1947. John Bardeen, Walter Brattain and William Shockley shared the 1956 Nobel Prize in Physics for their work on it.',
    'A big computer chip can hold tens of billions of transistors.',
    'A transistor has three connections, called the base, the collector and the emitter.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#1e3628';
  var WIRE = '#6a6a72', BODY = '#e8d0a0', BLACK = '#26262c', SILVER = '#c8ccd4', GLOW = '#ff5a4a', LIT = '#ffe680';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function word(c, txt, x, y, col, size) {
    c.font = '800 ' + (size || 16) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function rr(c, x, y, w, h, r) { GG.roundRect(c, x, y, w, h, r); c.fill(); }
  /* a resistor lying along a wire: its body centred at x,y, w long */
  function resistor(c, x, y, w, h) {
    c.fillStyle = BODY; rr(c, x - w / 2, y - h / 2, w, h, h / 2);
    var B = ['#7a4a20', BLACK, '#d83a2a', '#d8a020'];
    for (var i = 0; i < 4; i++) { c.fillStyle = B[i]; c.fillRect(x - w * 0.3 + i * w * 0.15 + (i === 3 ? w * 0.12 : 0), y - h / 2, w * 0.07, h); }
  }
  /* an LED: a coloured dome on two legs, the left one longer, glowing */
  function led(c, x, y, s, glow) {
    if (glow > 0) { c.fillStyle = 'rgba(255,120,100,' + (0.35 * glow) + ')'; circ(c, x, y, 16 * s); }
    nib(c, SILVER, 1.6 * s); sline(c, x - 3 * s, y + 6 * s, x - 3 * s, y + 22 * s); sline(c, x + 3 * s, y + 6 * s, x + 3 * s, y + 18 * s);
    c.fillStyle = glow > 0 ? GLOW : '#c84a40';
    c.beginPath(); c.moveTo(x - 7 * s, y + 7 * s); c.lineTo(x - 7 * s, y - 3 * s); c.arc(x, y - 3 * s, 7 * s, Math.PI, 0); c.lineTo(x + 7 * s, y + 7 * s); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)'; ell(c, x - 3 * s, y - 4 * s, 1.8 * s, 3 * s);
  }
  /* the diode's symbol: a triangle pointing the way current may go, and a bar */
  function diodeSym(c, x, y, s, col) {
    c.fillStyle = col; c.beginPath(); c.moveTo(x - 7 * s, y - 7 * s); c.lineTo(x + 6 * s, y); c.lineTo(x - 7 * s, y + 7 * s); c.closePath(); c.fill();
    nib(c, col, 2.4 * s); sline(c, x + 7 * s, y - 7 * s, x + 7 * s, y + 7 * s);
  }
  /* a little transistor: a black half-round body on three legs */
  function transistor(c, x, y, s) {
    nib(c, SILVER, 1.6 * s); for (var i = -1; i <= 1; i++) sline(c, x + i * 5 * s, y + 6 * s, x + i * 5 * s, y + 20 * s);
    c.fillStyle = BLACK; c.beginPath(); c.moveTo(x - 9 * s, y + 7 * s); c.lineTo(x - 9 * s, y - 4 * s); c.arc(x, y - 4 * s, 9 * s, Math.PI, 0); c.lineTo(x + 9 * s, y + 7 * s); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(x - 7 * s, y - 2 * s, 14 * s, 2 * s);
  }
  function bulb(c, x, y, r, on) {
    if (on > 0) { c.fillStyle = 'rgba(255,230,120,' + (0.5 * on) + ')'; circ(c, x, y, r * 2); }
    c.fillStyle = on > 0 ? LIT : '#e8e4d8'; circ(c, x, y, r);
    rect(c, '#9a9aa2', x - r * 0.5, y + r * 0.8, r, r * 0.6);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, '#eef2ea', '#dce6dc');
    if (id === 'bands') {
      nib(c, SILVER, 4); sline(c, 24, 170, 196, 170);
      resistor(c, 110, 170, 100, 36);
      tag(c, 'coloured stripes', 110, 282);
    } else if (id === 'withled') {
      nib(c, WIRE, 4); sline(c, 24, 200, 196, 200);
      resistor(c, 72, 200, 60, 22);
      c.fillStyle = 'rgba(255,120,100,0.25)'; circ(c, 152, 150, 34);
      led(c, 152, 160, 2, 1);
      nib(c, SILVER, 3.2); sline(c, 158, 194, 158, 200);
      tag(c, 'next to an LED', 110, 282);
    } else if (id === 'ohms') {
      word(c, 'ohms', 110, 120, '#2a6a3a', 34);
      nib(c, SILVER, 3); sline(c, 40, 210, 180, 210);
      resistor(c, 110, 210, 70, 24);
      tag(c, 'a measure', 110, 282);
    } else if (id === 'plates') {
      nib(c, WIRE, 4); sline(c, 24, 170, 92, 170); sline(c, 128, 170, 196, 170);
      rect(c, '#8a8e98', 88, 100, 10, 140); rect(c, '#8a8e98', 122, 100, 10, 140);
      c.fillStyle = 'rgba(120,180,230,0.35)'; c.fillRect(98, 100, 24, 140);
      word(c, '+', 70, 120, '#c83a2a', 26); word(c, '\u2212', 150, 120, '#2a5ac8', 26);
      tag(c, 'close, but apart', 110, 282);
    } else if (id === 'flash') {
      /* a camera, its flash going off */
      c.fillStyle = '#3a3a42'; rr(c, 40, 150, 140, 90, 10);
      c.fillStyle = '#2a2a30'; rr(c, 60, 136, 40, 20, 4);
      c.fillStyle = '#5a5a66'; circ(c, 110, 196, 30); c.fillStyle = '#1a1a24'; circ(c, 110, 196, 20); c.fillStyle = 'rgba(255,255,255,0.3)'; circ(c, 102, 188, 6);
      c.fillStyle = '#f6f0d8'; c.fillRect(140, 158, 30, 16);
      nib(c, '#f0c020', 4); for (i = 0; i < 7; i++) { var a = -Math.PI * 0.95 + i * Math.PI * 0.15; sline(c, 155 + Math.cos(a) * 20, 160 + Math.sin(a) * 20, 155 + Math.cos(a) * 44, 160 + Math.sin(a) * 44); }
      tag(c, 'a quick burst', 110, 282);
    } else if (id === 'leyden') {
      /* a glass jar lined with metal foil, a rod and a ball on top */
      c.fillStyle = 'rgba(160,200,220,0.5)'; rr(c, 62, 130, 96, 130, 12);
      c.fillStyle = '#b8bcc4'; rr(c, 66, 186, 88, 70, 8);
      c.fillStyle = '#8a5f36'; c.fillRect(58, 122, 104, 12);
      nib(c, '#a8acb4', 4); sline(c, 110, 122, 110, 84);
      c.fillStyle = '#c8ccd4'; circ(c, 110, 80, 10);
      nib(c, '#a8acb4', 2); sline(c, 110, 134, 110, 200);
      tag(c, 'from the 1740s', 110, 282);
    } else if (id === 'oneway') {
      /* a one-way sign over a wire with the diode's symbol */
      c.fillStyle = '#2a5ac8'; rr(c, 44, 84, 132, 50, 6);
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(60, 102); c.lineTo(136, 102); c.lineTo(136, 92); c.lineTo(160, 109); c.lineTo(136, 126); c.lineTo(136, 116); c.lineTo(60, 116); c.closePath(); c.fill();
      nib(c, WIRE, 4); sline(c, 24, 200, 196, 200);
      c.fillStyle = '#eef2ea'; c.fillRect(92, 180, 36, 40);
      diodeSym(c, 110, 200, 2.2, BLACK);
      tag(c, 'a door for current', 110, 282);
    } else if (id === 'twopaths') {
      /* a diode with its band, and its two ends named */
      nib(c, SILVER, 4); sline(c, 24, 160, 196, 160);
      c.fillStyle = BLACK; rr(c, 70, 144, 80, 32, 8);
      c.fillStyle = SILVER; c.fillRect(132, 144, 10, 32);
      word(c, 'anode', 54, 206, INK, 17); word(c, 'cathode', 166, 206, INK, 17);
      tag(c, 'two ends', 110, 282);
    } else if (id === 'lightup') {
      c.fillStyle = 'rgba(255,120,100,0.18)'; circ(c, 110, 150, 70);
      led(c, 110, 160, 4, 1);
      tag(c, 'it gives out light', 110, 282);
    } else if (id === 'switch') {
      nib(c, WIRE, 4); sline(c, 70, 220, 170, 220); sline(c, 170, 220, 170, 150);
      transistor(c, 70, 180, 2.4);
      bulb(c, 170, 130, 20, 1);
      tag(c, 'no moving parts', 110, 282);
    } else if (id === 'bell') {
      word(c, '1947', 110, 110, '#2a6a3a', 40);
      transistor(c, 110, 190, 2.4);
      tag(c, 'a Nobel Prize', 110, 282);
    } else if (id === 'billions') {
      /* a chip, and a closer look at the tiny parts packed on it */
      c.fillStyle = BLACK; c.fillRect(34, 150, 64, 64);
      nib(c, SILVER, 3); for (i = 0; i < 5; i++) { sline(c, 40 + i * 13, 150, 40 + i * 13, 140); sline(c, 40 + i * 13, 214, 40 + i * 13, 224); }
      c.fillStyle = '#3a3a44'; c.fillRect(54, 170, 24, 24);
      nib(c, '#6a6a72', 2); sline(c, 78, 182, 120, 150);
      c.fillStyle = '#2e5a3e'; circ(c, 150, 130, 44);
      c.fillStyle = '#9ad0a8'; for (var gy = -3; gy <= 3; gy++) for (var gx = -3; gx <= 3; gx++) if (gx * gx + gy * gy <= 10) c.fillRect(146 + gx * 10, 126 + gy * 10, 7, 7);
      nib(c, '#8a8e98', 4); c.beginPath(); c.arc(150, 130, 44, 0, TAU); c.stroke();
      tag(c, 'billions of them', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1e3628';
  var IX = { res: 238, cap: 284, dio: 330, tra: 376 }, IY = 86;
  var WX = { res: 222, cap: 310, dio: 222, tra: 310 }, WY = { res: 140, cap: 140, dio: 206, tra: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function phase(t) { return (((t % 3) + 3) % 3) / 3; }
  /* the capacitor: how full it is (0 to 1) as it charges for most of the
     go, then empties all at once into a flash */
  function charge(t) { var p = phase(t); return p < 0.8 ? p / 0.8 : 0; }
  /* the transistor: on for the first half of each go, off for the second */
  function switchedOn(t) { return phase(t) < 0.5; }
  function dot(c, x, y) { c.fillStyle = GOLD; circ(c, x, y, 2.2); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    backdrop(c, x, y, WW, WH, '#eef2ea', '#dce6dc');
    var p = lit ? phase(t) : 0, i, f;
    if (k === 'res') {
      /* a little current goes slowly along through the resistor to an LED */
      nib(c, WIRE, 2.4); sline(c, x, y + 31, x + 62, y + 31);
      for (i = 0; i < 6; i++) { f = ((p + i / 6) % 1) * 60; dot(c, x + 2 + f, y + 31); }
      resistor(c, x + 28, y + 31, 26, 10);
      led(c, x + 70, y + 26, 0.9, lit ? 0.5 : 0.3);
    } else if (k === 'cap') {
      /* charge piles up on its plates, then all goes at once in a flash */
      var q = lit ? charge(t) : 0.5, n = Math.round(q * 5);
      nib(c, WIRE, 2.4); sline(c, x + 4, y + 31, x + 32, y + 31); sline(c, x + 44, y + 31, x + 60, y + 31);
      rect(c, '#8a8e98', x + 30, y + 12, 4, 38); rect(c, '#8a8e98', x + 42, y + 12, 4, 38);
      for (i = 0; i < n; i++) { word(c, '+', x + 24, y + 16 + i * 7.5, '#c83a2a', 15); word(c, '\u2212', x + 52, y + 16 + i * 7.5, '#2a5ac8', 15); }
      var fl = lit && phase(t) >= 0.8 ? 1 - (phase(t) - 0.8) / 0.2 : 0;
      bulb(c, x + 70, y + 26, 7, fl);
    } else if (k === 'dio') {
      /* on the top wire current goes through; on the bottom it comes the
         other way and is stopped */
      nib(c, WIRE, 2.4); sline(c, x, y + 18, x + WW, y + 18); sline(c, x, y + 46, x + WW, y + 46);
      for (i = 0; i < 4; i++) { f = ((p + i / 4) % 1) * WW; dot(c, x + f, y + 18); }
      for (i = 0; i < 3; i++) { f = Math.min(((p + i / 3) % 1) * 1.6, 1); dot(c, x + WW - f * (WW - 52) - i * 0, y + 46); }
      c.fillStyle = '#eef2ea'; c.fillRect(x + 34, y + 9, 16, 18); c.fillRect(x + 34, y + 37, 16, 18);
      diodeSym(c, x + 42, y + 18, 0.9, BLACK); diodeSym(c, x + 42, y + 46, 0.9, BLACK);
    } else {
      /* the transistor switches a lamp on and off */
      var on = lit ? switchedOn(t) : false;
      nib(c, on ? GOLD : WIRE, 2.4); sline(c, x + 12, y + 30, x + 22, y + 30);
      nib(c, WIRE, 2.4); sline(c, x + 34, y + 50, x + 70, y + 50); sline(c, x + 70, y + 50, x + 70, y + 34);
      transistor(c, x + 30, y + 30, 1);
      if (on) for (i = 0; i < 3; i++) { f = ((p * 2 + i / 3) % 1); dot(c, x + 34 + f * 36, y + 50); }
      bulb(c, x + 70, y + 24, 8, on ? 1 : 0);
    }
    c.restore();
  }
  var SAY = { res: 'a little current', cap: 'store, then flash', dio: 'through, but not back', tra: 'switching on and off' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-circuitparts', BG, 0.6, function (e2) {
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

  /* the key at the side: each one's circuit symbol */
  function sign(c, k, x, y) {
    c.fillStyle = '#f0f4ee'; circ(c, x, y, 15);
    c.lineCap = 'round';
    nib(c, INK, 2);
    if (k === 'res') {
      sline(c, x - 12, y, x - 7, y); sline(c, x + 7, y, x + 12, y);
      c.strokeRect(x - 7, y - 4, 14, 8);
    } else if (k === 'cap') {
      sline(c, x - 12, y, x - 3, y); sline(c, x + 3, y, x + 12, y);
      nib(c, INK, 2.6); sline(c, x - 3, y - 8, x - 3, y + 8); sline(c, x + 3, y - 8, x + 3, y + 8);
    } else if (k === 'dio') {
      sline(c, x - 12, y, x - 6, y); sline(c, x + 6, y, x + 12, y);
      diodeSym(c, x, y, 0.85, INK);
    } else {
      c.beginPath(); c.arc(x, y, 9, 0, TAU); c.stroke();
      sline(c, x - 12, y, x - 3, y); sline(c, x - 3, y - 6, x - 3, y + 6);
      sline(c, x - 3, y - 2, x + 5, y - 8); sline(c, x - 3, y + 2, x + 5, y + 8);
    }
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which part is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.CircuitParts = GG.dr.kit('circuitparts', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.phase = phase; SET.charge = charge; SET.switchedOn = switchedOn;
  GG.pickTable(SET, {
    key: 'circuitparts', pre: 'qt', per: PER_DAY, order: order, qs: QS, facts: GG.CIRCUITPARTS_FACTS, next: 'nextCard',
    intro: 'Here are four little parts found inside electronics.',
    q: 'Which part is it?',
    run: 'Off to find out\u2026', more: 'And a question about the circuit parts:',
    at: 'the circuit parts board'
  });
  GG.tableBase(SET, { label: ['CIRCUIT PARTS', 'circuit parts board'], prompt: ['Tap to look at four little parts of electronics', 'Tap to look at today\u2019s circuit parts cards'], spot: [298, -1180, 300, 14, true, 2], key: 'circuitparts', pre: 'qt', hint: 'Near here there is a circuit parts board. Is each card about a resistor, a capacitor, a diode or a transistor?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold resistor on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1e3628'; c.fillRect(-18, -50, 36, 34);
      c.strokeStyle = '#ffd84a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-14, -33); c.lineTo(14, -33); c.stroke();
      c.fillStyle = '#ffd84a'; c.fillRect(-8, -38, 16, 10);
      c.fillStyle = '#1e3628'; c.fillRect(-4, -38, 2, 10); c.fillRect(1, -38, 2, 10);
    }], draw: ['qt-stage', GG.dr.scene(SET, 'screen-circuitparts', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
