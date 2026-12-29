/* Guin's Garden - v1.386: Light, temperature, motion or sound sensor?

   A sensors board, four kinds of sensor that let machines notice the
   world: on the left of the card, a picture of something a sensor does:
   light (street lamps that switch on at dusk, a phone screen that dims in
   the dark, a night lamp that glows when the room goes dark), temperature
   (heating that switches on when a room is chilly, a strip of two metals
   that bends as it warms, and the thermostat's own name), motion (shop
   doors that slide open as you walk up, a path lamp that switches on as
   someone passes, a phone whose picture turns when it is turned) or sound
   (a lamp that switches on at a clap, a baby monitor's lights, a smart
   speaker waiting for its wake word); on the right, four little windows,
   where the card's one lights up in gold and comes to life. Each day three
   cards come up, one at a time, out of twelve, and she says which it is.
   The electricity boards have circuits, lamps, appliances and machines,
   but none on sensors.
   Checked (December 2026):
   - Wikipedia, Sensor: a device that detects events or changes in its
     environment and sends the information to other electronics.
   - Wikipedia, Photoresistor: its resistance decreases as the light on it
     increases; also called a light-dependent resistor or LDR; placed in
     streetlights to control when the light is on; found in night lights.
   - Wikipedia, iPhone hardware: an ambient light sensor adjusts the
     display brightness, which saves battery power; a 3-axis accelerometer
     senses the orientation of the phone and changes the screen to match.
   - Wikipedia, Thermostat: a device that senses the temperature of a
     system and keeps it near a setpoint; from the Greek thermos, hot, and
     statos, standing; mechanical ones often use bimetallic strips.
   - Wikipedia, Bimetallic strip: two strips of different metals that
     expand at different rates as they are heated, so the strip bends; it
     can open or close electrical contacts in a thermostat; John Harrison
     made it for his third marine chronometer, H3, of 1759.
   - Wikipedia, Passive infrared sensor: measures the infrared light
     radiating from objects in its view; all objects above absolute zero
     give off heat as radiation; when a person passes, the temperature it
     sees rises from room to body temperature; used in automatic lighting
     and motion detectors; passive because it sends no energy out.
   - Wikipedia, Automatic door: a person can be detected by microwave
     pulses, infrared sensors or pressure-sensing pads; in 1954 Dee Horton
     and Lew Hewitt invented the first sliding automatic door.
   - Wikipedia, The Clapper: a sound-activated electrical switch, sold
     since 1984, which other noises like dogs barking can set off.
   - Wikipedia, Baby monitor: a radio system to listen from afar to the
     sounds a baby makes; some show a set of lights for the noise level;
     the first was the Zenith Radio Nurse, in 1937.
   - Wikipedia, Smart speaker: its microphone is always listening for a
     wake word followed by a command; it uses several microphones to pick
     up a voice from across the room.
   - NASA Science, Sounds of Mars: Perseverance carries two microphones and
     recorded the sounds of Mars for the very first time, like the wind
     and the whir of the Ingenuity helicopter; sound travels at about 240
     metres a second on Mars, against about 340 on Earth.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.sensors = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(44,52,70,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9435;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'lgt', name: 'Light sensor', short: 'Light', secret: 'Notices light or dark' },
    { id: 'tmp', name: 'Temperature sensor', short: 'Temperature', secret: 'Notices warm or cool' },
    { id: 'mot', name: 'Motion sensor', short: 'Motion', secret: 'Notices movement' },
    { id: 'snd', name: 'Sound sensor', short: 'Sound', secret: 'Notices noises' }
  ];
  var CARDS = [
    { id: 'streetlamps', k: 'lgt', name: 'Street lamps', ask: 'Street lamps switch themselves on when it gets dark in the evening, and off again when the morning comes.',
      says: 'Light sensor! A light-dependent resistor in the lamp lets more electricity through in daylight, so the lamp can tell day from night.' },
    { id: 'dimscreen', k: 'lgt', name: 'A dimmer screen', ask: 'A phone screen turns itself dimmer when you walk into a dark room, and brighter again outside.',
      says: 'Light sensor! Dimming the screen in the dark saves the phone\u2019s battery power.' },
    { id: 'bedtime', k: 'lgt', name: 'Bedtime glow', ask: 'A little lamp plugged in by the bed glows by itself once the room goes dark at night.',
      says: 'Light sensor! Night lamps like this can use a light-dependent resistor to tell when the room is dark.' },
    { id: 'heating', k: 'tmp', name: 'Heating comes on', ask: 'The heating switches itself on when the room gets chilly, and off again when it is cosy enough.',
      says: 'Temperature sensor! A thermostat senses how warm the room is and keeps it near the setting you choose.' },
    { id: 'bendy', k: 'tmp', name: 'A bending strip', ask: 'A strip made of two different metals curls as it warms up, and opens or closes a switch.',
      says: 'Temperature sensor! The two metals grow by different amounts when warmed, so the strip has to bend.' },
    { id: 'greek', k: 'tmp', name: 'Hot and standing', ask: 'This sensor\u2019s name, thermostat, comes from two Greek words that mean hot and standing.',
      says: 'Temperature sensor! A thermostat keeps a room near the warmth you set, as if it were standing still.' },
    { id: 'doors', k: 'mot', name: 'Doors that open', ask: 'The glass doors of a shop slide open by themselves as you walk up to them.',
      says: 'Motion sensor! It notices someone coming, and a motor slides the doors apart.' },
    { id: 'pathlamp', k: 'mot', name: 'A path lamp', ask: 'A lamp beside a garden path switches on when someone walks past it at night.',
      says: 'Motion sensor! A passive infrared sensor notices the warmth of a body moving across in front of it.' },
    { id: 'sideways', k: 'mot', name: 'Turned sideways', ask: 'Turn a phone on its side, and the picture on its screen turns round to fit.',
      says: 'Motion sensor! A tiny accelerometer inside senses how the phone is turned.' },
    { id: 'clap', k: 'snd', name: 'Clap on, clap off', ask: 'A lamp switches on when you clap your hands, and off again when you clap once more.',
      says: 'Sound sensor! A switch like this, called the Clapper, has been sold since 1984, and a barking dog can set it off too.' },
    { id: 'monitor', k: 'snd', name: 'Baby monitor', ask: 'Little lights on a box in the next room light up when a baby wakes and starts to babble.',
      says: 'Sound sensor! A microphone sits by the baby, and the lights show how loud the baby is.' },
    { id: 'wakeword', k: 'snd', name: 'A wake word', ask: 'A speaker on a shelf waits quietly until it hears its special word, then gets ready for what you say next.',
      says: 'Sound sensor! Its microphones are always listening for that one word, called a wake word.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'passiveq', q: 'Why is a passive infrared sensor called passive?',
      opts: ['It sends nothing out', 'It only works at night', 'It never needs electricity'], right: 0,
      why: 'A passive infrared sensor sends nothing out. It only notices the infrared, the warmth, that comes from things in front of it.' },
    { id: 'thermoq', q: 'What does the Greek word thermos, in thermostat, mean?',
      opts: ['Hot', 'Cold', 'Quick'], right: 0,
      why: 'Thermos means hot, and statos means standing.' },
    { id: 'bimetq', q: 'Why does a strip of two metals bend when it warms up?',
      opts: ['Its two metals grow by different amounts', 'It melts a little', 'It gets lighter'], right: 0,
      why: 'Its two metals grow by different amounts as they warm, so the strip has to curl.' },
    { id: 'doorq', q: 'When did Dee Horton and Lew Hewitt invent the first sliding automatic door?',
      opts: ['1954', '1854', '1994'], right: 0,
      why: 'They invented it in 1954. It opened when someone stepped on a mat.' },
    { id: 'marsq', q: 'How many microphones does the Perseverance rover carry on Mars?',
      opts: ['Two', 'None', 'Twenty'], right: 0,
      why: 'It carries two, and it was the first to record the sounds of Mars.' },
    { id: 'clapq', q: 'What makes a lamp plugged into a Clapper switch on?',
      opts: ['A clap', 'A bright light', 'A warm hand'], right: 0,
      why: 'The Clapper is a switch that listens for a clap, though a barking dog can set it off too.' },
    { id: 'ldrq', q: 'What happens to a light-dependent resistor when light shines on it?',
      opts: ['Its resistance goes down', 'Its resistance goes up', 'It stops working'], right: 0,
      why: 'Its resistance goes down in the light, so more electricity can flow through it.' },
    { id: 'phoneq', q: 'What senses which way round a phone is being held?',
      opts: ['An accelerometer', 'A microphone', 'A light sensor'], right: 0,
      why: 'A tiny accelerometer senses how the phone is turned, and the picture turns to fit.' }
  ];
  GG.SENSORS_FACTS = [
    'A sensor notices a change around it, like light, warmth, movement or sound, and sends the news on to other electronics.',
    'A light-dependent resistor lets more electricity through when light shines on it, because its resistance goes down.',
    'Street lamps can use a light-dependent resistor to tell when it is dark enough to switch on.',
    'A phone\u2019s ambient light sensor dims its screen in the dark, which saves battery power.',
    'A thermostat senses how warm a room is and switches the heating on or off to keep it near the setting.',
    'The word thermostat comes from two Greek words: thermos, hot, and statos, standing.',
    'A bimetallic strip is made of two metals that grow by different amounts when warmed, so it bends as it warms up.',
    'John Harrison made a bimetallic strip for his third sea clock, H3, finished in 1759.',
    'A passive infrared sensor notices the infrared, or warmth, coming from a body moving in front of it.',
    'Everything warmer than absolute zero gives off some heat as infrared light, which our eyes cannot see.',
    'In 1954 Dee Horton and Lew Hewitt invented the first sliding automatic door.',
    'A phone\u2019s accelerometer senses which way round it is held, and the picture on its screen turns to match.',
    'The Clapper, a switch that turns lamps on and off when you clap, has been sold since 1984.',
    'The first baby monitor, the Zenith Radio Nurse, came out in 1937.',
    'A smart speaker uses several microphones to pick out your voice from across the room.',
    'The Perseverance rover carries two microphones, and it was the first to record the sounds of Mars, like the wind and the whir of the Ingenuity helicopter.',
    'Sound travels more slowly on Mars, at about 240 metres a second, than on Earth, at about 340.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2c3446', GLOW = '#ffe27a';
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
  function rr(c, x, y, w, h, r, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); c.fill(); }
  function dot(c, x, y, r, col) { c.fillStyle = col || INK; circ(c, x, y, r || 3); }
  /* a soft round glow, for a lamp that is on */
  function glow(c, x, y, r, a) {
    var g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,226,122,' + (0.75 * (a === undefined ? 1 : a)) + ')'); g.addColorStop(1, 'rgba(255,226,122,0)');
    c.fillStyle = g; circ(c, x, y, r);
  }
  function stars(c, x, y, w, h, n, seed) { for (var i = 0; i < n; i++) dot(c, x + 4 + ((i * 53 + seed) % (w - 8)), y + 4 + ((i * 37 + seed * 3) % (h - 8)), 1.2, '#f6f4ea'); }
  /* a lamp post, its foot at (x, y), h tall, its head lit or not; a little
     sensor bump on top of the head */
  function lampPost(c, x, y, h, on, s) {
    s = s || 1;
    if (on) glow(c, x, y - h + 6 * s, 34 * s, on);
    c.fillStyle = '#3a4250'; c.fillRect(x - 2.5 * s, y - h, 5 * s, h); c.fillRect(x - 8 * s, y - 4 * s, 16 * s, 4 * s);
    poly(c, [x - 10 * s, y - h + 2 * s, x + 10 * s, y - h + 2 * s, x + 6 * s, y - h - 8 * s, x - 6 * s, y - h - 8 * s], '#3a4250');
    c.fillStyle = on ? GLOW : '#9aa2b0'; c.fillRect(x - 8 * s, y - h + 2 * s, 16 * s, 6 * s);
    dot(c, x, y - h - 9 * s, 2.4 * s, '#6a7488');
  }
  /* a person seen from the side, walking right, their feet at (x, y) */
  function walker(c, x, y, s, step, col) {
    s = s || 1; var sw = Math.sin(step || 0) * 5 * s;
    nib(c, '#3a3040', 3.2 * s); c.lineCap = 'round';
    sline(c, x, y - 18 * s, x - sw, y); sline(c, x, y - 18 * s, x + sw, y);
    rr(c, x - 6 * s, y - 36 * s, 12 * s, 20 * s, 5 * s, col || '#4a8ae8');
    nib(c, col || '#4a8ae8', 3 * s); sline(c, x, y - 32 * s, x + sw * 0.8, y - 20 * s);
    dot(c, x, y - 42 * s, 6 * s, '#e8b890');
    c.fillStyle = '#5a3a28'; c.beginPath(); c.arc(x, y - 43 * s, 6.2 * s, Math.PI, TAU); c.fill();
  }
  /* a phone, centred at (x, y), w by h, its screen colour */
  function phone(c, x, y, w, h, scr) {
    rr(c, x - w / 2, y - h / 2, w, h, Math.min(w, h) * 0.14, '#2a2e38');
    rr(c, x - w / 2 + 4, y - h / 2 + 4, w - 8, h - 8, Math.min(w, h) * 0.08, scr);
  }
  /* a little picture of a hill and the sun, inside a box */
  function hillPic(c, x, y, w, h) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.fillStyle = '#a8d8f8'; c.fillRect(x, y, w, h);
    c.fillStyle = '#6ab45a'; c.beginPath(); c.ellipse(x + w * 0.4, y + h, w * 0.7, h * 0.45, 0, 0, TAU); c.fill();
    dot(c, x + w * 0.78, y + h * 0.26, Math.min(w, h) * 0.12, '#ffc830');
    c.restore();
  }
  /* a table lamp, its foot at (x, y) */
  function tableLamp(c, x, y, s, on) {
    if (on) glow(c, x, y - 30 * s, 40 * s, on);
    c.fillStyle = '#8a6a48'; c.fillRect(x - 12 * s, y - 4 * s, 24 * s, 4 * s); c.fillRect(x - 2 * s, y - 22 * s, 4 * s, 18 * s);
    poly(c, [x - 18 * s, y - 22 * s, x + 18 * s, y - 22 * s, x + 11 * s, y - 44 * s, x - 11 * s, y - 44 * s], on ? '#ffe9a0' : '#d8cfc0');
  }
  /* two hands, at (x, y), apart by gap (0 when they meet) */
  function hands(c, x, y, s, gap) {
    for (var i = -1; i <= 1; i += 2) {
      c.save(); c.translate(x + i * (gap + 6 * s), y); c.rotate(-i * 0.22);
      rr(c, -6 * s, -14 * s, 12 * s, 26 * s, 6 * s, '#e8b890');
      rr(c, -6 * s, 8 * s, 12 * s, 16 * s, 3 * s, '#4a8ae8');
      c.restore();
    }
  }
  function arcs(c, x, y, r, n, dir, col) { nib(c, col || '#f6f4ea', 2); for (var i = 0; i < n; i++) { c.beginPath(); c.arc(x, y, r + i * 6, dir - 0.6, dir + 0.6); c.stroke(); } }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    backdrop(c, 18, 54, 184, 248, '#e8eef6', '#f6f8fc');
    if (id === 'streetlamps') {
      backdrop(c, 18, 54, 184, 248, '#1e2a50', '#d88a6a');
      stars(c, 18, 54, 184, 80, 10, 7);
      c.fillStyle = '#2a3040';
      c.fillRect(24, 196, 40, 70); poly(c, [20, 198, 44, 176, 68, 198], '#2a3040');
      c.fillRect(150, 206, 46, 60); poly(c, [146, 208, 173, 188, 200, 208], '#2a3040');
      c.fillStyle = '#ffd86a'; c.fillRect(36, 214, 10, 10); c.fillRect(164, 222, 10, 10);
      c.fillStyle = '#3a4450'; c.fillRect(18, 262, 184, 40);
      lampPost(c, 108, 262, 150, 1, 1.1);
      tag(c, 'street lamps', 110, 282);
    } else if (id === 'dimscreen') {
      backdrop(c, 18, 54, 184, 248, '#141a2a', '#242c40');
      rr(c, 30, 70, 56, 66, 4, '#0c1020'); stars(c, 32, 72, 52, 62, 5, 3);
      dot(c, 72, 88, 7, '#e8e4c8'); dot(c, 76, 85, 6, '#0c1020');
      phone(c, 128, 180, 70, 124, '#3a4a68');
      c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(104, 140, 48, 6); c.fillRect(104, 152, 36, 6); c.fillRect(104, 164, 42, 6);
      nib(c, '#8a9ab8', 2); c.beginPath(); c.arc(128, 214, 9, 0, TAU); c.stroke();
      for (i = 0; i < 8; i++) { var a = i / 8 * TAU; sline(c, 128 + Math.cos(a) * 12, 214 + Math.sin(a) * 12, 128 + Math.cos(a) * 15, 214 + Math.sin(a) * 15); }
      tag(c, 'a dimmer screen', 110, 282);
    } else if (id === 'bedtime') {
      backdrop(c, 18, 54, 184, 248, '#28304a', '#323a56');
      rr(c, 130, 72, 52, 56, 4, '#141a30'); stars(c, 132, 74, 48, 52, 5, 9);
      c.fillStyle = '#3e4664'; c.fillRect(18, 232, 184, 70);
      rr(c, 18, 214, 112, 30, 8, '#e8a0b8'); rr(c, 18, 206, 56, 22, 8, '#f4f0e8');
      rr(c, 140, 180, 30, 40, 4, '#d8d4cc'); dot(c, 150, 196, 2.2, '#8a8680'); dot(c, 160, 196, 2.2, '#8a8680');
      glow(c, 155, 162, 42, 1);
      /* a round night lamp shaped like a moon, glowing */
      dot(c, 155, 162, 15, '#fff2b8');
      dot(c, 161, 157, 12, 'rgba(255,226,140,0.9)');
      c.fillStyle = '#d8d4cc'; c.fillRect(150, 174, 10, 8);
      tag(c, 'bedtime glow', 110, 282);
    } else if (id === 'heating') {
      backdrop(c, 18, 54, 184, 248, '#f4ecdc', '#ece2cc');
      rr(c, 30, 70, 64, 64, 4, '#a8c8e8');
      c.fillStyle = '#ffffff'; for (i = 0; i < 9; i++) circ(c, 36 + (i * 23) % 56, 76 + (i * 17) % 54, 2.2);
      nib(c, '#8a6a48', 4); c.strokeRect(30, 70, 64, 64); sline(c, 62, 70, 62, 134); sline(c, 30, 102, 94, 102);
      rr(c, 34, 196, 132, 64, 6, '#f8f8f6');
      nib(c, '#d8d8d4', 3); for (i = 0; i < 8; i++) sline(c, 46 + i * 15, 202, 46 + i * 15, 254);
      c.fillStyle = '#b8b8b4'; c.fillRect(46, 258, 8, 12); c.fillRect(146, 258, 8, 12);
      dot(c, 150, 104, 26, '#ffffff'); nib(c, '#c8c8c4', 2); c.beginPath(); c.arc(150, 104, 26, 0, TAU); c.stroke();
      nib(c, '#e8803a', 3); c.beginPath(); c.arc(150, 104, 19, 2.4, 4.6); c.stroke();
      nib(c, '#4a8ae8', 3); c.beginPath(); c.arc(150, 104, 19, 4.6, 7.0); c.stroke();
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = INK; c.fillText('20\u00b0', 150, 105);
      tag(c, 'heating comes on', 110, 282);
    } else if (id === 'bendy') {
      c.fillStyle = '#dcecf8'; c.fillRect(18, 54, 92, 248);
      c.fillStyle = '#fbeed0'; c.fillRect(110, 54, 92, 248);
      /* the strip, straight while cool and curled while warm */
      c.fillStyle = '#5a6070'; c.fillRect(36, 120, 10, 120);
      c.fillStyle = '#d08a4a'; c.fillRect(46, 120, 8, 120); c.fillStyle = '#a8b0bc'; c.fillRect(54, 120, 8, 120);
      c.fillStyle = '#5a6070'; c.fillRect(126, 120, 10, 120);
      nib(c, '#d08a4a', 8); c.beginPath(); c.moveTo(140, 240); c.quadraticCurveTo(140, 150, 176, 112); c.stroke();
      nib(c, '#a8b0bc', 8); c.beginPath(); c.moveTo(148, 240); c.quadraticCurveTo(148, 154, 182, 118); c.stroke();
      dot(c, 90, 112, 6, '#e8c040'); dot(c, 184, 104, 6, '#e8c040');
      nib(c, '#8a7a5a', 2); sline(c, 90, 106, 90, 84); sline(c, 184, 98, 184, 84);
      nib(c, INK, 2.4); c.setLineDash([4, 4]); sline(c, 62, 118, 84, 112); c.setLineDash([]);
      tag(c, 'a bending strip', 110, 282);
    } else if (id === 'greek') {
      backdrop(c, 18, 54, 184, 248, '#e4eef8', '#f4f0e4');
      /* a Greek column */
      c.fillStyle = '#efe8d8'; c.fillRect(40, 96, 40, 150); c.fillRect(30, 84, 60, 14); c.fillRect(30, 244, 60, 14);
      nib(c, '#d0c4a8', 2); for (i = 0; i < 4; i++) sline(c, 46 + i * 9, 100, 46 + i * 9, 242);
      c.fillStyle = '#d0c4a8'; ell(c, 34, 92, 7, 6); ell(c, 86, 92, 7, 6);
      /* a thermostat */
      rr(c, 112, 110, 76, 104, 10, '#ffffff'); nib(c, '#c8c8c4', 2); c.strokeRect(112, 110, 76, 104);
      dot(c, 150, 152, 24, '#eef2f6');
      nib(c, '#e8803a', 3); c.beginPath(); c.arc(150, 152, 18, 2.4, 4.6); c.stroke();
      nib(c, '#4a8ae8', 3); c.beginPath(); c.arc(150, 152, 18, 4.6, 7.0); c.stroke();
      nib(c, INK, 3); sline(c, 150, 152, 150 + Math.cos(4.9) * 16, 152 + Math.sin(4.9) * 16); dot(c, 150, 152, 3.4, INK);
      c.fillStyle = '#c8ccd4'; c.fillRect(124, 190, 52, 6);
      tag(c, 'hot and standing', 110, 282);
    } else if (id === 'doors') {
      backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#e4f2fa');
      c.fillStyle = '#e8dcc8'; c.fillRect(18, 96, 184, 170);
      c.fillStyle = '#4a8a6a'; c.fillRect(40, 104, 140, 24);
      c.fillStyle = '#5a6070'; c.fillRect(48, 140, 124, 6); dot(c, 110, 150, 4, '#3a4250');
      c.fillStyle = '#3a4250'; c.fillRect(48, 146, 124, 120);
      c.fillStyle = 'rgba(190,226,246,0.9)'; c.fillRect(50, 148, 34, 118); c.fillRect(136, 148, 34, 118);
      nib(c, '#8a96a8', 2); c.strokeRect(50, 148, 34, 118); c.strokeRect(136, 148, 34, 118);
      c.fillStyle = '#f0e8d8'; c.fillRect(84, 148, 52, 118);
      walker(c, 110, 262, 1.6, 0.9, '#e8803a');
      c.fillStyle = '#9a9a96'; c.fillRect(18, 266, 184, 36);
      tag(c, 'doors that open', 110, 282);
    } else if (id === 'pathlamp') {
      backdrop(c, 18, 54, 184, 248, '#141c34', '#243050');
      stars(c, 18, 54, 184, 100, 10, 4);
      c.fillStyle = '#2a4a38'; c.fillRect(18, 220, 184, 82);
      poly(c, [80, 302, 140, 302, 118, 220, 102, 220], '#8a8270');
      lampPost(c, 160, 252, 110, 1, 0.9);
      c.fillStyle = 'rgba(255,226,122,0.18)'; poly(c, [150, 160, 170, 160, 196, 252, 112, 252], 'rgba(255,226,122,0.16)');
      walker(c, 96, 248, 1.4, 0.7, '#8a5ac8');
      tag(c, 'a path lamp', 110, 282);
    } else if (id === 'sideways') {
      phone(c, 62, 168, 56, 98, '#f6f8fc'); hillPic(c, 40, 140, 44, 56);
      phone(c, 150, 182, 96, 56, '#f6f8fc'); hillPic(c, 108, 160, 84, 40);
      nib(c, INK, 2.6); c.beginPath(); c.arc(106, 122, 30, 3.6, 5.6); c.stroke();
      var ax = 106 + Math.cos(5.6) * 30, ay = 122 + Math.sin(5.6) * 30;
      poly(c, [ax + 6, ay + 4, ax - 6, ay - 2, ax + 2, ay - 8], INK);
      tag(c, 'turned sideways', 110, 282);
    } else if (id === 'clap') {
      backdrop(c, 18, 54, 184, 248, '#3a3450', '#4a4466');
      c.fillStyle = '#6a5040'; c.fillRect(110, 216, 92, 12);
      tableLamp(c, 160, 216, 1.5, 1);
      hands(c, 66, 160, 1.6, 0);
      arcs(c, 66, 144, 30, 3, -Math.PI / 2, '#ffe27a');
      tag(c, 'clap on, clap off', 110, 282);
    } else if (id === 'monitor') {
      backdrop(c, 18, 54, 184, 248, '#f0e4ec', '#f8f0f4');
      c.fillStyle = '#c8a888'; c.fillRect(18, 236, 184, 66);
      nib(c, '#5a5a66', 3); sline(c, 150, 112, 162, 78); dot(c, 162, 76, 4, '#5a5a66');
      rr(c, 56, 110, 110, 126, 18, '#ffffff'); nib(c, '#d8d0d8', 2); c.beginPath(); c.arc(111, 150, 22, 0, TAU); c.stroke();
      for (i = 0; i < 9; i++) dot(c, 101 + (i % 3) * 10, 140 + Math.floor(i / 3) * 10, 2.2, '#b8b0b8');
      var lc = ['#5ac86a', '#5ac86a', '#a8d84a', '#e8c840', '#f0a040'];
      for (i = 0; i < 5; i++) { dot(c, 79 + i * 16, 204, 5.5, i < 3 ? lc[i] : '#e8e0e4'); }
      arcs(c, 40, 150, 10, 3, 0, '#c87aa8');
      tag(c, 'baby monitor', 110, 282);
    } else if (id === 'wakeword') {
      backdrop(c, 18, 54, 184, 248, '#e8f0f4', '#f4f8fa');
      c.fillStyle = '#b8946a'; c.fillRect(18, 232, 184, 12); c.fillStyle = '#9a7a54'; c.fillRect(18, 244, 184, 4);
      rr(c, 112, 150, 64, 82, 14, '#3a3e4a');
      c.fillStyle = '#4a4e5a'; ell(c, 144, 152, 32, 8);
      nib(c, '#4ac8f0', 3.4); c.beginPath(); c.ellipse(144, 152, 28, 6, 0, 0, TAU); c.stroke();
      nib(c, '#565a66', 1.4); for (i = 0; i < 5; i++) sline(c, 124, 176 + i * 9, 164, 176 + i * 9);
      rr(c, 30, 82, 78, 50, 16, '#ffffff'); poly(c, [80, 128, 100, 150, 66, 130], '#ffffff');
      for (i = 0; i < 3; i++) dot(c, 52 + i * 17, 107, 5, '#8a9ab0');
      tag(c, 'a wake word', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2c3446';
  var IX = { lgt: 238, tmp: 284, mot: 330, snd: 376 }, IY = 86;
  var WX = { lgt: 222, tmp: 310, mot: 222, snd: 310 }, WY = { lgt: 140, tmp: 140, mot: 206, snd: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how dark the sky has grown, from 0 (day) to 1 (night): the lamp is on from 0.6 */
  function dusk(t) { return clamp(beat(t) / 0.8, 0, 1); }
  /* how high the thermometer stands, from 0 to 1: the fan runs from 0.5 */
  function warmth(t) { return clamp(beat(t) / 0.7, 0, 1); }
  /* how far the visitor has walked, from 0 (far off) to 1 (at the doors) */
  function walk(t) { return clamp(beat(t) / 0.75, 0, 1); }
  /* how far apart the hands are, from 1 to 0 at the clap, a third of the way through */
  function clap(t) { var b = beat(t); return b < 0.33 ? 1 - b / 0.33 : clamp((b - 0.33) / 0.2, 0, 1); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var cx = x + WW / 2;
    if (k === 'lgt') {
      var dk = lit ? dusk(t) : 0.2;
      backdrop(c, x, y, WW, WH, dk > 0.5 ? '#1e2a50' : '#8ac8f0', dk > 0.5 ? '#3a4a78' : '#d8eef8');
      c.fillStyle = 'rgba(20,28,60,' + (dk * 0.85) + ')'; c.fillRect(x, y, WW, WH);
      if (dk > 0.5) stars(c, x, y, WW, 30, 4, 2);
      c.fillStyle = '#3a4450'; c.fillRect(x, y + 54, WW, 8);
      lampPost(c, cx, y + 56, 40, dk >= 0.6 ? 1 : 0, 0.5);
    } else if (k === 'tmp') {
      var w = lit ? warmth(t) : 0.2, on = w >= 0.5;
      backdrop(c, x, y, WW, WH, '#f4ecdc', '#ece2cc');
      rr(c, x + 10, y + 8, 12, 46, 6, '#ffffff'); dot(c, x + 16, y + 52, 6, '#e8803a');
      c.fillStyle = '#e8803a'; c.fillRect(x + 14, y + 50 - 36 * w, 4, 36 * w + 2);
      nib(c, '#8a8a96', 1.2); sline(c, x + 23, y + 32, x + 27, y + 32);
      var fx = x + 56, fy = y + 30, sp = on ? (beat(t) - 0.5) * 30 : 0.4;
      c.fillStyle = '#5a6070'; c.fillRect(fx - 2, fy, 4, 28); c.fillRect(fx - 10, fy + 26, 20, 4);
      nib(c, '#c8ccd4', 1.4); c.beginPath(); c.arc(fx, fy, 17, 0, TAU); c.stroke();
      for (var b = 0; b < 3; b++) { var a = sp + b * TAU / 3; c.fillStyle = '#7ab0e8'; ell(c, fx + Math.cos(a) * 9, fy + Math.sin(a) * 9, 9, 4, a); }
      dot(c, fx, fy, 3, '#5a6070');
    } else if (k === 'mot') {
      var u = lit ? walk(t) : 0, open = clamp((u - 0.45) / 0.3, 0, 1);
      backdrop(c, x, y, WW, WH, '#e8dcc8', '#e0d4be');
      c.fillStyle = '#3a4250'; c.fillRect(x + 44, y + 8, 36, 50);
      c.fillStyle = '#f0e8d8'; c.fillRect(x + 46, y + 10, 32, 48);
      c.fillStyle = 'rgba(170,212,238,0.95)'; c.fillRect(x + 46 - 14 * open, y + 10, 16, 48); c.fillRect(x + 62 + 14 * open, y + 10, 16, 48);
      dot(c, x + 62, y + 6, 2, '#5a6070');
      c.fillStyle = '#9a9a96'; c.fillRect(x, y + 58, WW, 4);
      walker(c, x + 10 + 34 * u, y + 58, 0.75, u * 18, '#e8803a');
    } else {
      var g = lit ? clap(t) : 1, lamp = lit && beat(t) >= 0.33;
      backdrop(c, x, y, WW, WH, '#3a3450', '#4a4466');
      c.fillStyle = '#6a5040'; c.fillRect(x + 44, y + 50, 40, 6);
      tableLamp(c, x + 62, y + 50, 0.7, lamp ? 1 : 0);
      hands(c, x + 22, y + 30, 0.6, g * 6);
      if (lit && g < 0.4) arcs(c, x + 22, y + 22, 10, 2, -Math.PI / 2, '#ffe27a');
    }
    c.restore();
  }
  var SAY = { lgt: 'a lamp on at dusk', tmp: 'a fan for a warm room', mot: 'doors opening for you', snd: 'a lamp hearing a clap' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-sensors', BG, 0.6, function (e2) {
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
    c.fillStyle = '#eef2f8'; c.fillRect(x - 15, y - 15, 30, 30);
    c.lineCap = 'round';
    if (k === 'lgt') {
      dot(c, x - 3, y, 7, '#ffc830'); nib(c, '#e8a820', 1.8);
      for (var i = 0; i < 6; i++) { var a = 1.6 + i / 5 * 3.0; sline(c, x - 3 + Math.cos(a) * 9, y + Math.sin(a) * 9, x - 3 + Math.cos(a) * 12, y + Math.sin(a) * 12); }
      c.fillStyle = '#2c3446'; c.fillRect(x - 3, y - 15, 18, 30);
      dot(c, x + 5, y, 6, '#e8e4c8'); dot(c, x + 8, y - 2, 5, '#2c3446');
    } else if (k === 'tmp') {
      rr(c, x - 3, y - 11, 6, 18, 3, '#ffffff'); nib(c, '#8a8a96', 1.2); c.strokeRect(x - 3, y - 11, 6, 18);
      dot(c, x, y + 8, 4.5, '#e8803a'); c.fillStyle = '#e8803a'; c.fillRect(x - 1.5, y - 4, 3, 12);
    } else if (k === 'mot') {
      walker(c, x - 1, y + 11, 0.5, 0.9, '#4a8ae8');
      nib(c, '#8a96a8', 1.6); sline(c, x + 6, y - 8, x + 12, y - 8); sline(c, x + 5, y - 3, x + 12, y - 3); sline(c, x + 6, y + 2, x + 12, y + 2);
    } else {
      poly(c, [x - 10, y - 4, x - 5, y - 4, x + 1, y - 9, x + 1, y + 9, x - 5, y + 4, x - 10, y + 4], '#5a6070');
      nib(c, '#5a6070', 1.8); c.beginPath(); c.arc(x + 1, y, 6, -0.8, 0.8); c.stroke(); c.beginPath(); c.arc(x + 1, y, 11, -0.8, 0.8); c.stroke();
    }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which sensor is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.Sensors = GG.dr.kit('sensors', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.dusk = dusk; SET.warmth = warmth; SET.walk = walk; SET.clap = clap;
  GG.pickTable(SET, {
    key: 'sensors', pre: 'uq', per: PER_DAY, order: order, qs: QS, facts: GG.SENSORS_FACTS, next: 'nextCard',
    intro: 'Sensors let machines notice the world around them. Here are four kinds: light, temperature, motion and sound sensors.',
    q: 'Which sensor is it?',
    run: 'Off to find out\u2026', more: 'And a question about sensors:',
    at: 'the sensors board'
  });
  GG.tableBase(SET, { label: ['SENSORS', 'sensors board'], prompt: ['Tap to look at how machines notice things', 'Tap to look at today\u2019s sensors cards'], spot: [313, 1180, -300, 14, true, 2], key: 'sensors', pre: 'uq', hint: 'Near here there is a sensors board. Is each card about a light, temperature, motion or sound sensor?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a gold lamp and the sound it hears. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#2c3446'; c.fillRect(-18, -50, 36, 34);
      c.strokeStyle = '#ffd84a'; c.lineWidth = 2.4; c.lineJoin = 'round'; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-12, -22); c.lineTo(-4, -22); c.moveTo(-8, -22); c.lineTo(-8, -32); c.stroke();
      c.beginPath(); c.moveTo(-14, -32); c.lineTo(-2, -32); c.lineTo(-5, -42); c.lineTo(-11, -42); c.closePath(); c.stroke();
      c.beginPath(); c.arc(4, -34, 5, -0.8, 0.8); c.stroke(); c.beginPath(); c.arc(4, -34, 10, -0.8, 0.8); c.stroke();
    }], draw: ['uq-stage', GG.dr.scene(SET, 'screen-sensors', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
