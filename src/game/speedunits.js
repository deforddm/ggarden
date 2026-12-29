/* Guin's Garden - v1.409: Knot, mph, km/h or Mach?

   A speed units board, four ways of saying how fast something goes: on
   the left of the card, a picture of something about one of them: the
   knot (one nautical mile an hour, exactly 1.852 km an hour; used for
   speed at sea and in the air, and for wind; named after the knots tied
   along the rope of a chip log, which sailors let run out behind the
   ship and counted while a little sand-glass ran), miles per hour (the
   unit on speed limit signs in the United Kingdom and the United States,
   used on the railways of the United States, Canada and Ireland, and for
   how fast a ball is bowled, served or pitched in some countries),
   kilometres per hour (the unit on speed limit signs in most other
   countries; 3.6 of them make one metre per second, the SI unit of speed;
   a European rule of 1975 says speedometers must show km/h, written the
   same way in every language) or the Mach number (how many times faster
   than sound something goes, so it has no units; named in 1929 after the
   Austrian scientist Ernst Mach; sound goes faster in warmer air); on the
   right, four little windows, where the card's one lights up in gold and
   comes to life: knots run out on a rope behind a ship while a little
   sand-glass empties, a car drives past a 30 sign, a speedometer's needle
   climbs, and a plane flies so fast that the rings of its sound fall
   behind it in a cone. Each day three cards come up, one at a time, out
   of twelve, and she says which it is. The measures boards have lengths,
   weights, time and base units, but none on speed.
   Checked (December 2026):
   - Wikipedia, Knot (unit): one nautical mile per hour, exactly 1.852
     km/h (about 1.151 mph); symbol kn, though kt is also common,
     especially in aviation; used in meteorology and in maritime and air
     navigation; until the mid-19th century, a ship's speed at sea was
     measured with a chip log, with knots tied 47 feet 3 inches (14.4 m)
     apart, timed with a 30-second sand-glass (28 seconds is the timing
     accepted now), and the knot count was reported; a vessel going at 1
     knot along a meridian goes about one minute of latitude an hour.
   - Wikipedia, Miles per hour: a British imperial and US customary unit
     of speed, the miles travelled in one hour, written mph, m.p.h., MPH or
     mi/h; speed limits are in it in the United Kingdom and the United
     States, and in the Bahamas, Belize, Grenada and Palau; it is the unit
     on the US, Canadian and Irish rail systems, and on British ones with
     some exceptions; in some countries it gives the speed of a ball in
     cricket, tennis and baseball; 1 mph is 1.609344 km/h.
   - Wikipedia, Kilometres per hour: the kilometres travelled in one hour;
     3.6 km/h is 1 m/s, the SI unit of speed; the 1968 Vienna Convention
     on Road Signs and Signals was drawn up to harmonise road signs across
     the world, and speed limit signs in km/h are shown from Sweden,
     Finland, Norway, Mexico and more; k. p. h. was first written in 1889
     and km/h in 1898; a 1975 EU directive requires the text km/h on
     speedometers in all languages.
   - Wikipedia, Mach number: the ratio of a flow's speed to the local
     speed of sound, so it has no units; named after the Austrian
     physicist and philosopher Ernst Mach, as the aeronautical engineer
     Jakob Ackeret proposed in 1929; supersonic is Mach 1.2 to 5 and
     hypersonic Mach 5 to 10, and subsonic below Mach 0.8; in dry air at
     15 degrees Celsius, sound goes 340.3 metres a second (1,225.1 km/h);
     in a gas it goes faster as the temperature rises.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.speedunits = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(46,42,66,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10125;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'kno', name: 'Knot', short: 'Knot', secret: 'A sea mile an hour' },
    { id: 'mph', name: 'Miles per hour', short: 'mph', secret: 'UK and US road signs' },
    { id: 'kmh', name: 'Kilometres per hour', short: 'km/h', secret: 'Metric road signs' },
    { id: 'mac', name: 'Mach number', short: 'Mach', secret: 'Compared with sound' }
  ];
  var CARDS = [
    { id: 'rope', k: 'kno', name: 'Counted on a rope', ask: 'Sailors once let a rope run out behind their ship, with a tie in it every 14.4 metres, and counted how many ties ran out.',
      says: 'Knot! Each tie was a knot, and the count was the ship\u2019s speed.' },
    { id: 'glass', k: 'kno', name: 'A 30-second glass', ask: 'While the rope ran out, a little sand-glass timed it, for about half a minute.',
      says: 'Knot! Sailors measured speed this way until the middle of the 1800s.' },
    { id: 'seasky', k: 'kno', name: 'Sea, sky and wind', ask: 'The unit for speed when sailing and flying, and for the wind in weather reports.',
      says: 'Knot! One is a nautical mile an hour, exactly 1.852 km an hour.' },
    { id: 'uklimit', k: 'mph', name: 'UK speed limits', ask: 'The unit for speed limits on the roads of the United Kingdom and the United States.',
      says: 'Miles per hour! The Bahamas and Belize use it on their roads too.' },
    { id: 'balls', k: 'mph', name: 'Fast balls', ask: 'In some countries, it tells you how fast a ball was bowled in cricket, served in tennis or pitched in baseball.',
      says: 'Miles per hour! It is how many miles you would go in one hour.' },
    { id: 'irish', k: 'mph', name: 'Irish railways', ask: 'The unit used on the railways of the United States, Canada and Ireland.',
      says: 'Miles per hour! Britain\u2019s railways mostly use it too.' },
    { id: 'sweden', k: 'kmh', name: 'Signs in Sweden', ask: 'The unit for speed limits on the roads of Sweden, Finland, Norway, Mexico and many more countries.',
      says: 'Kilometres per hour! A 1968 agreement helped road signs match across the world.' },
    { id: 'point36', k: 'kmh', name: 'Three point six', ask: '3.6 of these make one metre per second, the speed unit that scientists use.',
      says: 'Kilometres per hour! So 36 of them make 10 metres per second.' },
    { id: 'dial', k: 'kmh', name: 'On every dial', ask: 'A European rule of 1975 says speedometers must show its short name, written the same way in every language.',
      says: 'Kilometres per hour! Its short name, km/h, was first written in 1898.' },
    { id: 'sound', k: 'mac', name: 'Faster than sound', ask: 'At 1 you go exactly as fast as sound, and at 2 you go twice as fast.',
      says: 'Mach number! From Mach 1.2 to Mach 5 is called supersonic.' },
    { id: 'n1929', k: 'mac', name: 'Named in 1929', ask: 'In 1929 an engineer named it after an Austrian scientist.',
      says: 'Mach number! It is named after Ernst Mach.' },
    { id: 'warm', k: 'mac', name: 'Warmer, faster', ask: 'Just how fast 1 of it is changes with the air, because sound goes faster in warmer air.',
      says: 'Mach number! At sea level, sound goes about 1,225 km an hour.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'knotq', q: 'What is one knot, as a speed?',
      opts: ['A nautical mile an hour', 'A metre a second', 'A mile a day'], right: 0,
      why: 'A knot is one nautical mile an hour, exactly 1.852 kilometres an hour.' },
    { id: 'ropeq', q: 'How did sailors long ago measure how fast their ship went?',
      opts: ['By counting the ties on a rope as it ran out', 'By watching the Moon', 'By timing the waves'], right: 0,
      why: 'Sailors let a rope with ties in it run out behind the ship, and counted the ties while a little sand-glass ran.' },
    { id: 'mphq', q: 'In which country are road speed limits given in miles per hour?',
      opts: ['The UK', 'Germany', 'Sweden'], right: 0,
      why: 'Speed limits are given in miles per hour in the United Kingdom and the United States.' },
    { id: 'ballq', q: 'In some countries, which sports give the speed of a ball in miles per hour?',
      opts: ['Cricket, tennis and baseball', 'Swimming and diving', 'Chess'], right: 0,
      why: 'In some countries, miles per hour gives how fast a ball goes in cricket, tennis and baseball.' },
    { id: 'msq', q: 'How many kilometres per hour make one metre per second?',
      opts: ['3.6', '100', '1,000'], right: 0,
      why: '3.6 kilometres per hour make one metre per second.' },
    { id: 'machq', q: 'What does Mach 2 mean?',
      opts: ['Twice as fast as sound', 'Two knots', 'Half as fast as a bicycle'], right: 0,
      why: 'Mach 2 means twice as fast as sound.' },
    { id: 'superq', q: 'What is it called when something goes faster than sound?',
      opts: ['Supersonic', 'Subsonic', 'Supersize'], right: 0,
      why: 'Faster than sound is supersonic; slower is subsonic.' },
    { id: 'warmq', q: 'Does sound go faster in warm air or in cold air?',
      opts: ['Warm air', 'Cold air', 'It is just the same'], right: 0,
      why: 'Sound goes faster in warmer air, so Mach 1 is a little faster on a warm day.' }
  ];
  GG.SPEEDUNITS_FACTS = [
    'A knot is one nautical mile an hour, exactly 1.852 kilometres an hour.',
    'A ship going at 1 knot along a line of longitude goes about one minute of latitude in an hour.',
    'The knot\u2019s symbol is kn, though pilots often write kt.',
    'Until the middle of the 1800s, a ship\u2019s speed at sea was measured with a chip log, on a rope with knots tied in it.',
    'One mile per hour is exactly 1.609344 kilometres per hour.',
    'Miles per hour can be written mph, m.p.h., MPH or mi/h.',
    'Speed limits are in miles per hour in the Bahamas, Belize, Grenada and Palau too.',
    'The short name k. p. h. was first written in 1889, and km/h in 1898.',
    'One knot is a little faster than one mile per hour, and one mile per hour is faster than one kilometre per hour.',
    'A Mach number has no units, because it is one speed divided by another.',
    'In dry air at 15 \u00b0C, sound goes about 340 metres a second, which is about 1,225 kilometres an hour.',
    'Faster than Mach 5 is called hypersonic.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SEA = '#3a8ac8', SEAD = '#2a6aa8', HULL = '#8a5a32', HULLD = '#6a4022', SAIL = '#f8f4e8', ROPE = '#d8c8a0', TIE = '#5a4228',
    SIGNR = '#d83a3a', ROAD = '#6a6e76', CARC = '#3a8ad8', PLANE = '#f4f6fa', WIN = '#4a7ab8', TAILC = '#e05a4a';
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
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  function poly(c, pts) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); }
  /* the sea from y down, with a few wave lines */
  function sea(c, x, y, w, h) {
    c.fillStyle = SEA; c.fillRect(x, y, w, h);
    nib(c, 'rgba(255,255,255,0.45)', 1.5);
    for (var i = 0; i < 6; i++) { var wx = x + ((i * 37) % Math.max(1, w - 16)) + 4, wy = y + 6 + ((i * 23) % Math.max(1, h - 8)); sline(c, wx, wy, wx + 10, wy); }
  }
  /* a little sailing ship sailing left, its waterline at (x, y), s big */
  function ship(c, x, y, s) {
    c.fillStyle = HULLD; poly(c, [[x - 40 * s, y - 10 * s], [x + 36 * s, y - 12 * s], [x + 30 * s, y + 4 * s], [x - 30 * s, y + 4 * s]]); c.fill();
    c.fillStyle = HULL; poly(c, [[x - 40 * s, y - 10 * s], [x + 36 * s, y - 12 * s], [x + 35 * s, y - 6 * s], [x - 37 * s, y - 5 * s]]); c.fill();
    nib(c, HULLD, 2.4 * s); sline(c, x, y - 10 * s, x, y - 64 * s);
    c.fillStyle = SAIL; poly(c, [[x + 2 * s, y - 60 * s], [x + 2 * s, y - 16 * s], [x + 30 * s, y - 18 * s]]); c.fill();
    poly(c, [[x - 2 * s, y - 56 * s], [x - 2 * s, y - 16 * s], [x - 26 * s, y - 18 * s]]); c.fill();
    c.fillStyle = '#4a8ad8'; poly(c, [[x, y - 64 * s], [x + 12 * s, y - 60 * s], [x, y - 56 * s]]); c.fill();
  }
  /* a rope running from (x0, y0) out to (x1, y1), with ties along it every gap, moved along by ph (0 to 1) */
  function rope(c, x0, y0, x1, y1, gap, ph, s) {
    s = s || 1;
    nib(c, ROPE, 2 * s); c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + (x1 - x0) * 0.3, y1, x1, y1); c.stroke();
    var len = Math.hypot(x1 - x0, y1 - y0), n = Math.floor(len / gap) + 1;
    c.fillStyle = TIE;
    for (var i = 0; i < n; i++) {
      var u = (i + (((ph || 0) % 1) + 1) % 1) * gap / len; if (u > 1) continue;
      var bx = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * (x0 + (x1 - x0) * 0.3) + u * u * x1, by = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * y1 + u * u * y1;
      circ(c, bx, by, 2.6 * s);
    }
    /* the little wooden board at its end, floating */
    c.fillStyle = HULL; poly(c, [[x1, y1 - 7 * s], [x1 + 9 * s, y1 + 5 * s], [x1 - 9 * s, y1 + 5 * s]]); c.fill();
  }
  /* a sand-glass standing at (x, y), s big, f of the way through (its sand runs from the top to the bottom) */
  function glass(c, x, y, s, f) {
    f = clamp(+f || 0, 0, 1);
    c.fillStyle = HULL; c.fillRect(x - 14 * s, y - 4 * s, 28 * s, 4 * s); c.fillRect(x - 14 * s, y - 48 * s, 28 * s, 4 * s);
    c.fillStyle = 'rgba(220,240,255,0.55)';
    poly(c, [[x - 11 * s, y - 44 * s], [x + 11 * s, y - 44 * s], [x + 1.5 * s, y - 24 * s], [x + 11 * s, y - 4 * s], [x - 11 * s, y - 4 * s], [x - 1.5 * s, y - 24 * s]]); c.fill();
    c.fillStyle = '#e8c070';
    var top = 1 - f, h1 = 16 * s * top, w1 = 9 * s * top;
    if (top > 0.02) { poly(c, [[x - w1, y - 26 * s - h1], [x + w1, y - 26 * s - h1], [x, y - 25 * s]]); c.fill(); }
    var h2 = 14 * s * f, w2 = 10 * s;
    if (f > 0.02) { poly(c, [[x - w2, y - 4 * s], [x + w2, y - 4 * s], [x, y - 4 * s - h2]]); c.fill(); }
    if (f > 0 && f < 1) { nib(c, '#e8c070', 1 * s); sline(c, x, y - 24 * s, x, y - 4 * s - h2); }
    nib(c, 'rgba(90,110,130,0.7)', 1.4 * s); c.beginPath(); c.moveTo(x - 11 * s, y - 44 * s); c.lineTo(x - 1.5 * s, y - 24 * s); c.lineTo(x - 11 * s, y - 4 * s); c.moveTo(x + 11 * s, y - 44 * s); c.lineTo(x + 1.5 * s, y - 24 * s); c.lineTo(x + 11 * s, y - 4 * s); c.stroke();
  }
  /* a passenger plane flying right, its middle at (x, y), s big */
  function plane(c, x, y, s) {
    c.fillStyle = '#c8ccd4'; poly(c, [[x - 2 * s, y + 2 * s], [x + 10 * s, y + 2 * s], [x - 10 * s, y + 18 * s], [x - 18 * s, y + 18 * s]]); c.fill();
    c.fillStyle = TAILC; poly(c, [[x - 34 * s, y - 2 * s], [x - 26 * s, y - 2 * s], [x - 34 * s, y - 18 * s], [x - 40 * s, y - 18 * s]]); c.fill();
    c.fillStyle = PLANE; ell(c, x, y, 38 * s, 7 * s);
    c.fillStyle = '#c8ccd4'; c.fillRect(x - 30 * s, y + 2 * s, 60 * s, 2 * s);
    c.fillStyle = WIN; for (var i = 0; i < 7; i++) circ(c, x - 18 * s + i * 6 * s, y - 2 * s, 1.4 * s);
    c.fillStyle = '#2e3440'; ell(c, x + 31 * s, y - 2.5 * s, 4 * s, 2 * s, 0.2);
  }
  /* a round speed limit sign at (x, y), radius r, with num on it */
  function limitSign(c, x, y, r, num, post) {
    if (post) { c.fillStyle = '#8a8e98'; c.fillRect(x - r * 0.12, y, r * 0.24, post); }
    c.fillStyle = SIGNR; circ(c, x, y, r); c.fillStyle = '#ffffff'; circ(c, x, y, r * 0.76);
    words(c, num, x, y + r * 0.04, Math.max(15, Math.round(r * 0.95)), INK);
  }
  /* a tall white speed limit sign, as in the United States, with num on it */
  function usSign(c, x, y, w, h, num) {
    c.fillStyle = '#8a8e98'; c.fillRect(x - 2, y + h / 2, 4, 60);
    c.fillStyle = INK; c.fillRect(x - w / 2, y - h / 2, w, h); c.fillStyle = '#ffffff'; c.fillRect(x - w / 2 + 3, y - h / 2 + 3, w - 6, h - 6);
    words(c, 'SPEED', x, y - h * 0.3, 15, INK); words(c, 'LIMIT', x, y - h * 0.08, 15, INK); words(c, num, x, y + h * 0.26, 26, INK);
  }
  /* a speedometer dial at (x, y), radius r, its needle v of the way round (0 to 1) */
  function dial(c, x, y, r, v, nums) {
    c.fillStyle = '#2e3440'; circ(c, x, y, r); c.fillStyle = '#3e4652'; circ(c, x, y, r * 0.9);
    var a0 = Math.PI * 0.75, span = Math.PI * 1.5;
    nib(c, '#f6f4ea', Math.max(1, r * 0.05));
    for (var i = 0; i <= 10; i++) { var a = a0 + span * i / 10, r1 = r * (i % 2 ? 0.74 : 0.66); sline(c, x + Math.cos(a) * r * 0.84, y + Math.sin(a) * r * 0.84, x + Math.cos(a) * r1, y + Math.sin(a) * r1); }
    if (nums) for (var j = 0; j <= 5; j++) { var b = a0 + span * j / 5; words(c, String(j * 40), x + Math.cos(b) * r * 0.44, y + Math.sin(b) * r * 0.44, 15, '#f6f4ea'); }
    var an = a0 + span * clamp(+v || 0, 0, 1);
    nib(c, '#e05a4a', Math.max(1.4, r * 0.07)); sline(c, x, y, x + Math.cos(an) * r * 0.8, y + Math.sin(an) * r * 0.8);
    c.fillStyle = '#c8ccd4'; circ(c, x, y, r * 0.1);
  }
  /* a road from y to y + h, with a dashed line along it */
  function road(c, x, y, w, h, ph) {
    c.fillStyle = ROAD; c.fillRect(x, y, w, h);
    nib(c, '#f6f4ea', Math.max(1.5, h * 0.08)); c.setLineDash([h * 0.5, h * 0.4]); c.lineDashOffset = -(ph || 0); sline(c, x, y + h / 2, x + w, y + h / 2); c.setLineDash([]); c.lineDashOffset = 0;
  }
  /* a little car driving right, its wheels on y, s big */
  function car(c, x, y, s, col) {
    c.fillStyle = col || CARC; GG.roundRect(c, x - 22 * s, y - 14 * s, 44 * s, 10 * s, 3 * s); c.fill();
    GG.roundRect(c, x - 12 * s, y - 22 * s, 22 * s, 10 * s, 3 * s); c.fill();
    c.fillStyle = '#c8e4f4'; c.fillRect(x - 9 * s, y - 20 * s, 7 * s, 7 * s); c.fillRect(x + 0 * s, y - 20 * s, 7 * s, 7 * s);
    c.fillStyle = INK; circ(c, x - 12 * s, y - 4 * s, 4.5 * s); circ(c, x + 12 * s, y - 4 * s, 4.5 * s);
    c.fillStyle = '#c8ccd4'; circ(c, x - 12 * s, y - 4 * s, 1.8 * s); circ(c, x + 12 * s, y - 4 * s, 1.8 * s);
  }
  /* a train going right on its rails at y, s big */
  function train(c, x, y, s) {
    nib(c, '#5a5a62', 2 * s); sline(c, x - 90 * s, y, x + 70 * s, y);
    nib(c, '#8a6a4a', 3 * s); for (var i = -8; i <= 6; i++) sline(c, x + i * 11 * s, y - 1 * s, x + i * 11 * s + 4 * s, y + 3 * s);
    [-56, 0].forEach(function (dx) {
      c.fillStyle = '#2a8a5a'; GG.roundRect(c, x + dx * s - 26 * s, y - 30 * s, 52 * s, 24 * s, 4 * s); c.fill();
      c.fillStyle = '#f4d04a'; c.fillRect(x + dx * s - 26 * s, y - 14 * s, 52 * s, 3 * s);
      c.fillStyle = '#c8e4f4'; for (var w = 0; w < 3; w++) c.fillRect(x + dx * s - 20 * s + w * 15 * s, y - 26 * s, 10 * s, 8 * s);
      c.fillStyle = INK; circ(c, x + dx * s - 16 * s, y - 4 * s, 3.4 * s); circ(c, x + dx * s + 16 * s, y - 4 * s, 3.4 * s);
    });
  }
  /* a cricket ball at (x, y), radius r */
  function ball(c, x, y, r) {
    c.fillStyle = '#c8303a'; circ(c, x, y, r);
    nib(c, '#f6f4ea', Math.max(1, r * 0.12)); c.beginPath(); c.arc(x - r * 1.6, y, r * 1.7, -0.55, 0.55); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, x - r * 0.35, y - r * 0.4, r * 0.35, r * 0.22, -0.5);
  }
  /* a pine tree standing at (x, y), s big */
  function pine(c, x, y, s, col) {
    c.fillStyle = '#6a4a2a'; c.fillRect(x - 2 * s, y - 8 * s, 4 * s, 8 * s);
    c.fillStyle = col || '#2a6a3a'; poly(c, [[x, y - 40 * s], [x + 13 * s, y - 8 * s], [x - 13 * s, y - 8 * s]]); c.fill();
  }
  /* rings of sound, spreading from (x, y) */
  function rings(c, x, y, r0, n, gap, col, a0, a1) {
    nib(c, col, 2.2);
    for (var i = 0; i < n; i++) { c.beginPath(); c.arc(x, y, r0 + i * gap, a0 == null ? 0 : a0, a1 == null ? TAU : a1); c.stroke(); }
  }
  /* a thermometer standing at (x, y), h tall, filled lvl of the way */
  function thermo(c, x, y, h, lvl) {
    c.fillStyle = '#ffffff'; GG.roundRect(c, x - 7, y - h, 14, h, 7); c.fill(); circ(c, x, y - 2, 11);
    c.fillStyle = '#e05a4a'; circ(c, x, y - 2, 8); c.fillRect(x - 3, y - 2 - (h - 14) * lvl, 6, (h - 14) * lvl);
    nib(c, '#9aa0aa', 1.5); for (var i = 1; i < 6; i++) sline(c, x + 4, y - 6 - i * (h - 16) / 6, x + 7, y - 6 - i * (h - 16) / 6);
  }
  function sun(c, x, y, r) {
    c.fillStyle = '#f4c040'; circ(c, x, y, r);
    nib(c, '#f4c040', 3); for (var i = 0; i < 8; i++) { var a = i * TAU / 8; sline(c, x + Math.cos(a) * (r + 5), y + Math.sin(a) * (r + 5), x + Math.cos(a) * (r + 12), y + Math.sin(a) * (r + 12)); }
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'rope') {
      backdrop(c, 18, 54, 184, 248, '#c8e4f4', '#e8f4fc');
      sea(c, 18, 196, 184, 106);
      ship(c, 74, 198, 1.2);
      rope(c, 116, 186, 186, 232, 22, 0.4, 1.2);
      tag(c, 'counted on a rope', 110, 282);
    } else if (id === 'glass') {
      backdrop(c, 18, 54, 184, 248, '#f4ead8', '#e8d8bc');
      c.fillStyle = '#c8a070'; c.fillRect(18, 238, 184, 64);
      glass(c, 60, 240, 2.6, 0.4);
      /* a coil of rope, with its ties */
      nib(c, ROPE, 4); for (var k = 0; k < 4; k++) { c.beginPath(); c.ellipse(152, 226 - k * 9, 32, 10, 0, 0, TAU); c.stroke(); }
      c.fillStyle = TIE; [[124, 222], [178, 210], [140, 197], [168, 236], [126, 204]].forEach(function (p) { circ(c, p[0], p[1], 4); });
      box(c, '30 seconds', 150, 88, 102);
      tag(c, 'a 30-second glass', 110, 282);
    } else if (id === 'seasky') {
      backdrop(c, 18, 54, 184, 248, '#9ad0f4', '#d8eefa');
      sea(c, 18, 234, 184, 68);
      ship(c, 62, 236, 0.7);
      plane(c, 118, 104, 1);
      /* a windsock on its pole, blowing out in the wind */
      c.fillStyle = '#8a8e98'; c.fillRect(168, 150, 4, 86);
      c.save(); c.translate(172, 156); c.rotate(0.08);
      [['#f08a3a', 0], ['#ffffff', 1], ['#f08a3a', 2], ['#ffffff', 3]].forEach(function (S) { var a = S[1] * 9; c.fillStyle = S[0]; poly(c, [[a, -9 + a * 0.12], [a + 9, -9 + (a + 9) * 0.12], [a + 9, 9 - (a + 9) * 0.12], [a, 9 - a * 0.12]]); c.fill(); });
      c.restore();
      tag(c, 'sea, sky and wind', 110, 282);
    } else if (id === 'uklimit') {
      backdrop(c, 18, 54, 184, 248, '#a8d4f0', '#d8ecf8');
      c.fillStyle = '#7ac05a'; c.fillRect(18, 210, 184, 92);
      road(c, 18, 236, 184, 26, 0);
      limitSign(c, 66, 140, 32, '30', 96);
      usSign(c, 154, 140, 62, 80, '55');
      tag(c, 'UK speed limits', 110, 282);
    } else if (id === 'balls') {
      backdrop(c, 18, 54, 184, 248, '#a8d8f0', '#d8eef8');
      c.fillStyle = '#7ac05a'; c.fillRect(18, 200, 184, 102); c.fillStyle = '#d8c890'; c.fillRect(18, 222, 184, 40);
      /* three stumps with their two bails on top */
      c.fillStyle = '#e8d0a0'; [40, 52, 64].forEach(function (sx) { c.fillRect(sx - 3, 160, 6, 84); }); c.fillRect(36, 156, 16, 4); c.fillRect(52, 156, 16, 4);
      nib(c, 'rgba(255,255,255,0.85)', 3); [[100, 170, 160, 162], [104, 184, 170, 180], [100, 198, 156, 198]].forEach(function (L) { sline(c, L[0], L[1], L[2], L[3]); });
      ball(c, 92, 180, 13);
      box(c, '90', 150, 92, 60);
      tag(c, 'fast balls', 110, 282);
    } else if (id === 'irish') {
      backdrop(c, 18, 54, 184, 248, '#b8dcf0', '#e0f0f8');
      c.fillStyle = '#6ab04a'; ell(c, 60, 230, 90, 60); c.fillStyle = '#5aa040'; ell(c, 170, 236, 80, 50);
      c.fillStyle = '#8ac860'; c.fillRect(18, 236, 184, 66);
      train(c, 124, 248, 1.05);
      tag(c, 'Irish railways', 110, 282);
    } else if (id === 'sweden') {
      backdrop(c, 18, 54, 184, 248, '#c8dcec', '#eef4fa');
      c.fillStyle = '#f8fbff'; c.fillRect(18, 210, 184, 92);
      pine(c, 40, 214, 1.4); pine(c, 72, 206, 1.1); pine(c, 176, 216, 1.5); pine(c, 150, 204, 1);
      road(c, 18, 238, 184, 24, 0);
      limitSign(c, 110, 140, 32, '70', 98);
      tag(c, 'signs in Sweden', 110, 282);
    } else if (id === 'point36') {
      backdrop(c, 18, 54, 184, 248, '#eef4e4', '#dce8cc');
      box(c, '3.6', 110, 92, 70);
      /* a metre stick, and a stopwatch at one second */
      c.fillStyle = '#f4d04a'; c.fillRect(30, 150, 160, 20); nib(c, INK, 1.5); for (var m = 0; m <= 10; m++) sline(c, 30 + m * 16, 150, 30 + m * 16, m % 5 ? 158 : 164);
      words(c, '1 m', 110, 186, 18, INK);
      c.fillStyle = '#c8ccd4'; c.fillRect(104, 204, 12, 8); c.fillStyle = '#ffffff'; circ(c, 110, 238, 24); nib(c, INK, 3); c.beginPath(); c.arc(110, 238, 24, 0, TAU); c.stroke();
      nib(c, '#e05a4a', 3); sline(c, 110, 238, 110 + Math.cos(-Math.PI / 2 + TAU / 60) * 18, 238 + Math.sin(-Math.PI / 2 + TAU / 60) * 18);
      words(c, '1 s', 160, 238, 18, INK);
      tag(c, 'three point six', 110, 282);
    } else if (id === 'dial') {
      backdrop(c, 18, 54, 184, 248, '#3a4250', '#2a303a');
      box(c, '1975', 110, 84, 74);
      dial(c, 110, 186, 74, 0.3, true);
      tag(c, 'on every dial', 110, 282);
    } else if (id === 'sound') {
      backdrop(c, 18, 54, 184, 248, '#7ab8ec', '#cfe6f8');
      for (var r = 1; r <= 4; r++) { nib(c, 'rgba(255,255,255,' + (0.95 - r * 0.15).toFixed(2) + ')', 2.4); c.beginPath(); c.arc(150 - r * 30, 160, r * 19, 0, TAU); c.stroke(); }
      plane(c, 150, 160, 1.05);
      tag(c, 'faster than sound', 110, 282);
    } else if (id === 'n1929') {
      backdrop(c, 18, 54, 184, 248, '#f4ead8', '#ead8bc');
      /* Austria's flag, red, white and red, on a pole */
      c.fillStyle = '#8a8e98'; c.fillRect(46, 120, 4, 130);
      c.fillStyle = '#d83a3a'; c.fillRect(50, 122, 62, 14); c.fillRect(50, 150, 62, 14); c.fillStyle = '#ffffff'; c.fillRect(50, 136, 62, 14);
      /* an open notebook */
      c.fillStyle = '#ffffff'; poly(c, [[98, 236], [146, 226], [146, 186], [98, 196]]); c.fill(); poly(c, [[146, 226], [194, 236], [194, 196], [146, 186]]); c.fill();
      nib(c, '#9ab0c8', 1.5); for (var l = 0; l < 4; l++) { sline(c, 104, 204 + l * 8, 140, 196 + l * 8); sline(c, 152, 196 + l * 8, 188, 204 + l * 8); }
      box(c, '1929', 150, 96, 74);
      tag(c, 'named in 1929', 110, 282);
    } else if (id === 'warm') {
      backdrop(c, 18, 54, 184, 248, '#fde8c8', '#f8d0a0');
      sun(c, 160, 96, 20);
      thermo(c, 52, 252, 130, 0.78);
      /* a bell, ringing, its sound spreading */
      c.fillStyle = '#e8b848'; poly(c, [[118, 160], [146, 160], [152, 206], [112, 206]]); c.fill(); ell(c, 132, 160, 14, 10); c.fillStyle = '#c89830'; c.fillRect(108, 204, 48, 6); circ(c, 132, 214, 5);
      rings(c, 132, 186, 34, 3, 14, 'rgba(120,80,40,0.55)', -0.9, 0.9);
      rings(c, 132, 186, 34, 3, 14, 'rgba(120,80,40,0.55)', Math.PI - 0.9, Math.PI + 0.9);
      tag(c, 'warmer, faster', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2e2a42';
  var IX = { kno: 238, mph: 284, kmh: 330, mac: 376 }, IY = 86;
  var WX = { kno: 222, mph: 310, kmh: 222, mac: 310 }, WY = { kno: 140, mph: 140, kmh: 206, mac: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far round the speedometer's needle is, f of the way through its go: it climbs, holds and drops back */
  function needle(f) { f = clamp(+f || 0, 0, 1); return f < 0.55 ? 0.08 + 0.72 * ease(f / 0.55) : f < 0.8 ? 0.8 : 0.8 - 0.72 * ease((f - 0.8) / 0.2); }
  /* where the plane is, across its window (0 to 1), f of the way through its go; it goes faster than its sound */
  function planeAt(f) { return clamp(+f || 0, 0, 1); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'kno') {
      /* knots run out on a rope behind a ship, while a little sand-glass empties */
      backdrop(c, x, y, WW, WH, '#c8e4f4', '#e8f4fc');
      sea(c, x, y + 36, WW, 26);
      ship(c, x + 24, y + 38, 0.42);
      rope(c, x + 38, y + 34, x + 78, y + 50, 9, f * 4, 0.5);
      glass(c, x + 72, y + 26, 0.42, lit ? f : 0.2);
    } else if (k === 'mph') {
      /* a car drives past a 30 sign */
      backdrop(c, x, y, WW, WH, '#a8d4f0', '#d8ecf8');
      c.fillStyle = '#7ac05a'; c.fillRect(x, y + 40, WW, 22);
      road(c, x, y + 46, WW, 12, 0);
      limitSign(c, x + 60, y + 18, 12, '30', 28);
      car(c, lit ? x - 22 + f * 130 : x + 24, y + 56, 0.5, '#e05a4a');
    } else if (k === 'kmh') {
      /* a speedometer's needle climbs, holds and drops back */
      backdrop(c, x, y, WW, WH, '#3a4250', '#2a303a');
      dial(c, x + 42, y + 34, 26, lit ? needle(f) : 0.08, false);
    } else {
      /* a plane flies faster than the rings of its sound can spread, so they fall behind it */
      backdrop(c, x, y, WW, WH, '#7ab8ec', '#cfe6f8');
      var g = lit ? f : 0.75, px = x - 6 + planeAt(g) * 100, py = y + 30;
      for (var e = 0; e < g; e += 0.22) { var rr = (g - e) * 44; if (rr < 1) continue; nib(c, 'rgba(255,255,255,' + (0.9 - (g - e) * 0.6).toFixed(2) + ')', 1.4); c.beginPath(); c.arc(x - 6 + planeAt(e) * 100, py, rr, 0, TAU); c.stroke(); }
      plane(c, px, py, 0.36);
    }
    c.restore();
  }
  var SAY = { kno: 'ties running out', mph: 'driving past at 30', kmh: 'the needle climbing', mac: 'outrunning its sound' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-speedunits', BG, 0.6, function (e2) {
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

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.fillStyle = k === 'kno' ? '#c8e4f4' : k === 'mph' ? '#d8ecf8' : k === 'kmh' ? '#3a4250' : '#9acaf0'; c.fillRect(x - 15, y - 15, 30, 30);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'kno') { sea(c, x - 15, y + 5, 30, 10); ship(c, x - 1, y + 6, 0.3); }
    else if (k === 'mph') limitSign(c, x, y, 14, '30');
    else if (k === 'kmh') dial(c, x, y + 2, 12, 0.6, false);
    else { nib(c, 'rgba(255,255,255,0.9)', 1.2); c.beginPath(); c.arc(x - 4, y, 6, 0, TAU); c.stroke(); c.beginPath(); c.arc(x - 9, y, 10, 0, TAU); c.stroke(); plane(c, x + 4, y, 0.28); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which unit is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.SpeedUnits = GG.dr.kit('speedunits', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.needle = needle; SET.planeAt = planeAt;
  GG.pickTable(SET, {
    key: 'speedunits', pre: 'vs', per: PER_DAY, order: order, qs: QS, facts: GG.SPEEDUNITS_FACTS, next: 'nextCard',
    intro: 'Knots, miles per hour, kilometres per hour and Mach numbers all say how fast something goes.',
    q: 'Which speed unit is it?',
    run: 'Off to find out\u2026', more: 'And a question about speed units:',
    at: 'the speed units board'
  });
  GG.tableBase(SET, { label: ['SPEED UNITS', 'speed units board'], prompt: ['Tap to look at speed units', 'Tap to look at today\u2019s speed cards'], spot: [336, -300, -1180, 14, true, 2], key: 'speedunits', pre: 'vs', hint: 'Near here there is a speed units board. Is each card about knots, miles per hour, kilometres per hour or Mach numbers?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a speedometer on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#3a4250'; c.fillRect(-15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      dial(c, 0, -32, 12, 0.6, false);
    }], draw: ['vs-stage', GG.dr.scene(SET, 'screen-speedunits', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
