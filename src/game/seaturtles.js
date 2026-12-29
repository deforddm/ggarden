/* Guin's Garden - v1.419: Leatherback, green, loggerhead or hawksbill?

   A sea turtles board, four of the seven kinds of sea turtle: on the left
   of the card, a picture of something about one of them: the leatherback
   (seven ridges along its back; one of the deepest-diving animals in the
   sea, down to 1,280 metres; a body up to 18 degrees warmer than the water
   round it, so it swims as far north as Norway), the green sea turtle (a
   name that does not come from its shell, which is olive to black; groups
   of them basking on warm beaches in Hawaii; a shell with five plates down
   the middle and four pairs along the sides), the loggerhead (Adelita, who
   swam about 14,500 km from Mexico across the Pacific, the first animal
   followed across a whole ocean; more than 100 kinds of animals and 37
   kinds of algae that can live on its shell; the biggest hard-shelled
   turtle in the world) or the hawksbill (the first reptile found to glow,
   in 2015; a shell of overlapping plates with a jagged back edge, like a
   saw; resting in caves and ledges in coral reefs); on the right, four
   little windows, where the card's one lights up in gold and comes to
   life: a leatherback dives down into the deep, a green turtle comes up
   out of the sea onto the warm sand, a loggerhead swims across the ocean
   from one coast to the other, and a hawksbill glows on a reef at night.
   Each day three cards come up, one at a time, out of twelve, and she
   says which turtle it is about. The animal boards have reptiles (turtle,
   squamate or crocodilian), but none is about the kinds of sea turtle.
   Checked (December 2026):
   - Wikipedia, Sea turtle: seven kinds, the flatback, green, hawksbill,
     leatherback, loggerhead, Kemp's ridley and olive ridley; they cannot
     pull their heads or flippers into their shells, as many other turtles
     can; fossils go back to the Late Jurassic, 150 million years ago;
     hatchlings find the sea by crawling towards the brightest horizon,
     usually the sea, as moonlight and starlight shine on the water; a
     sleeping sea turtle can stay underwater for 4 to 7 hours; they tend to
     live long lives, greater than 70 years.
   - Wikipedia, Leatherback sea turtle: the largest living turtle, up to
     2.7 metres long; no bony shell, its back covered by leathery skin,
     which gives it its name; seven ridges run along its back; one of the
     deepest-diving marine animals, recorded to 1,280 m, with dives of 3 to
     8 minutes as a rule; its body up to 18 degrees warmer than the water
     round it, from heat its own body makes; found as far north as Alaska
     and Norway; one tracked leatherback swam 20,000 km over 647 days, from
     Indonesia to the US; the largest front flippers for its size of any
     sea turtle; the only living member of its family, Dermochelyidae;
     Mayumba National Park in Gabon has nearly 30,000 nesting each year.
   - Wikipedia, Green sea turtle: its name comes not from its shell, which
     is olive to black, but from a greenish layer under it; adults grow to
     1.5 metres long; a teardrop-shaped shell, with five plates down the
     middle and four pairs on the sides; groups bask on warm beaches, as at
     Poipu Beach, Kauai, in Hawaii; it can rest or sleep underwater for
     several hours; a clutch of 85 to 200 round white eggs; nests warmer
     than 30 degrees make mostly females, and cooler ones males; mature
     turtles often go back to the very beach where they hatched.
   - Wikipedia, Loggerhead sea turtle: named for its large head; its shell
     usually reddish-brown; adults about 90 cm long and 135 kg; the world's
     largest hard-shelled turtle; a female named Adelita swam about 14,500
     km from Mexico across the Pacific, the first animal tracked across an
     entire ocean basin; more than 100 kinds of animals from 13 groups, and
     37 kinds of algae, can live on its shell; about 112 eggs a clutch,
     and another clutch every 12 to 17 days in the nesting season; Florida
     has the most nests, more than 67,000 a year, and Oman the second most.
   - Wikipedia, Hawksbill sea turtle: its long, pointed head ends in a
     beak-like mouth, which gives it its name; thick shell plates that
     overlap, with a jagged back edge like a saw; an amber shell streaked
     with light and dark; adults about 1 m long; lives mostly on warm
     tropical coral reefs, and rests each day in caves and ledges there;
     in the Indian, Pacific and Atlantic Oceans; the first reptile recorded
     to be biofluorescent, described by David Gruber and John Sparks in
     2015; hatchlings have heart-shaped shells about 2.5 cm long; it nests
     on beaches in about 60 countries.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.seaturtles = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,44,58,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10425;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'lea', name: 'Leatherback', short: 'Leatherback', secret: 'No bony shell' },
    { id: 'gre', name: 'Green turtle', short: 'Green', secret: 'A teardrop shell' },
    { id: 'log', name: 'Loggerhead', short: 'Loggerhead', secret: 'A big head' },
    { id: 'haw', name: 'Hawksbill', short: 'Hawksbill', secret: 'A pointed beak' }
  ];
  var CARDS = [
    { id: 'ridges', k: 'lea', name: 'Seven ridges', ask: 'Seven ridges run along its back, from the front to the back.',
      says: 'Leatherback! It is the biggest turtle alive, up to 2.7 metres long.' },
    { id: 'deepdive', k: 'lea', name: 'Down to 1,280 m', ask: 'It is one of the deepest-diving animals in the sea: one went down to 1,280 metres.',
      says: 'Leatherback! Most of its dives last 3 to 8 minutes.' },
    { id: 'warmbody', k: 'lea', name: 'Warm in cold water', ask: 'Its body can be up to 18 \u00b0C warmer than the water around it, so it swims as far north as Norway.',
      says: 'Leatherback! It makes heat in its own body, unlike most reptiles.' },
    { id: 'notshell', k: 'gre', name: 'Not from its shell', ask: 'Its name is a colour, but not the colour of its shell, which is olive to black.',
      says: 'Green turtle! Its name comes from a greenish layer under its shell.' },
    { id: 'basking', k: 'gre', name: 'Basking in Hawaii', ask: 'Groups of them come out of the sea to bask on warm beaches in Hawaii.',
      says: 'Green turtle! It can also rest underwater for hours at a time.' },
    { id: 'plates', k: 'gre', name: 'Four pairs of plates', ask: 'Its shell has five plates down the middle, and four pairs of plates along the sides.',
      says: 'Green turtle! Its shell is shaped like a teardrop.' },
    { id: 'adelita', k: 'log', name: 'Adelita\u2019s swim', ask: 'One named Adelita swam about 14,500 km from Mexico, the first animal followed right across an ocean.',
      says: 'Loggerhead! She swam all the way across the Pacific.' },
    { id: 'hitchhikers', k: 'log', name: 'Shell hitchhikers', ask: 'More than 100 kinds of animals, and 37 kinds of algae, can live on its shell.',
      says: 'Loggerhead! Its shell is usually reddish-brown.' },
    { id: 'hardshell', k: 'log', name: 'Biggest hard shell', ask: 'It is the biggest turtle in the world with a hard shell.',
      says: 'Loggerhead! A grown-up one is about 90 cm long.' },
    { id: 'glowing', k: 'haw', name: 'A reptile that glows', ask: 'In 2015, it was the first reptile found to glow in other colours under some kinds of light.',
      says: 'Hawksbill! David Gruber and John Sparks wrote about it.' },
    { id: 'sawedge', k: 'haw', name: 'A saw-edged shell', ask: 'Its thick shell plates overlap, and the back edge of its shell is jagged, like a saw.',
      says: 'Hawksbill! Its shell is amber, streaked with light and dark.' },
    { id: 'reefcaves', k: 'haw', name: 'Resting in the reef', ask: 'It lives mostly on warm coral reefs, and rests each day in caves and ledges in the reef.',
      says: 'Hawksbill! It lives in the Indian, Pacific and Atlantic Oceans.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'farq', q: 'How far did one leatherback swim, from Indonesia to the US?',
      opts: ['20,000 km', '200 km', '2,000,000 km'], right: 0,
      why: 'One leatherback swam 20,000 km, over 647 days.' },
    { id: 'familyq', q: 'How many other kinds of turtle alive today are in the leatherback\u2019s family?',
      opts: ['None', 'Two', 'Fifty'], right: 0,
      why: 'The leatherback is the only living member of its family.' },
    { id: 'nestq', q: 'Green sea turtle eggs in a nest warmer than 30 \u00b0C hatch into mostly what?',
      opts: ['Girls', 'Boys', 'Twins'], right: 0,
      why: 'Nests warmer than 30 \u00b0C make mostly girls, and cooler nests make boys.' },
    { id: 'clutchq', q: 'How many eggs does a green sea turtle lay in one nest?',
      opts: ['85 to 200', '1 or 2', 'About 5,000'], right: 0,
      why: 'A green sea turtle lays 85 to 200 round white eggs at a time.' },
    { id: 'nameq', q: 'What is the loggerhead named for?',
      opts: ['Its large head', 'Resting on logs', 'Its long tail'], right: 0,
      why: 'The name loggerhead is about its large head.' },
    { id: 'floridaq', q: 'Which US state has the most loggerhead nests, more than 67,000 a year?',
      opts: ['Florida', 'Alaska', 'Colorado'], right: 0,
      why: 'Florida has the most loggerhead nests in the world.' },
    { id: 'beakq', q: 'What gives the hawksbill its name?',
      opts: ['Its beak-like mouth', 'Its wings', 'Its loud call'], right: 0,
      why: 'Its long, pointed head ends in a beak-like mouth, like a hawk\u2019s.' },
    { id: 'babyq', q: 'How long is a hawksbill hatchling\u2019s heart-shaped shell?',
      opts: ['About 2.5 cm', 'About 25 cm', 'About 2.5 m'], right: 0,
      why: 'A hawksbill hatchling\u2019s shell is about 2.5 cm long.' }
  ];
  GG.SEATURTLES_FACTS = [
    'There are seven kinds of sea turtle: the flatback, green, hawksbill, leatherback, loggerhead, Kemp\u2019s ridley and olive ridley.',
    'Sea turtles cannot pull their heads or flippers into their shells, as many other turtles can.',
    'Fossils show that sea turtles were swimming 150 million years ago, in the Late Jurassic.',
    'Sea turtle hatchlings find the sea by crawling towards the brightest horizon, where moonlight and starlight shine on the water.',
    'A sleeping sea turtle can stay underwater for 4 to 7 hours.',
    'Sea turtles tend to live long lives, often more than 70 years.',
    'Of all the sea turtles, the leatherback has the biggest front flippers for its size.',
    'Mayumba National Park, in Gabon, has nearly 30,000 leatherbacks coming to nest each year.',
    'Green sea turtles often go back to the very beach where they hatched, to lay their own eggs.',
    'A loggerhead lays about 112 eggs at a time, and can come back to lay more every 12 to 17 days.',
    'After Florida, the most loggerhead nests are in Oman, about 15,000 a year.',
    'Hawksbills nest on beaches in about 60 countries.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SEA0 = '#3a9ad0', SEA1 = '#1a5a8a', SAND = '#f0dca0', SANDD = '#d8c080', SKY0 = '#8ec8f0', SKY1 = '#d4ecfa',
    CORAL = ['#f08a7a', '#e8b84a', '#c87ad8', '#f0a0b8'];
  /* each turtle's colours: shell, its lines, its skin, and how big its head is */
  var PAL = {
    lea: { shell: '#33404e', line: '#56687a', skin: '#3e4c5a', spot: 'rgba(230,240,246,0.75)', head: 5.4 },
    gre: { shell: '#5e6a3a', line: '#363c22', skin: '#8a9a6a', spot: '', head: 4.6 },
    log: { shell: '#a8542e', line: '#6e3218', skin: '#c89a5a', spot: '', head: 7.2 },
    haw: { shell: '#c8862e', line: '#5a3414', skin: '#d8b070', spot: '', head: 4.8 }
  };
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
  function sea(c, x, y, w, h) { backdrop(c, x, y, w, h, SEA0, SEA1); }
  function sky(c, x, y, w, h) { backdrop(c, x, y, w, h, SKY0, SKY1); }
  /* the outline of a shell seen from above, its middle at (0, 0): a teardrop
     for the leatherback and the green turtle, rounder for the others */
  function shellPath(c, k) {
    c.beginPath();
    if (k === 'lea') { c.moveTo(0, -15); c.bezierCurveTo(13, -14, 12, 8, 0, 21); c.bezierCurveTo(-12, 8, -13, -14, 0, -15); }
    else if (k === 'gre') { c.moveTo(0, -14); c.bezierCurveTo(13, -13, 12, 9, 0, 17); c.bezierCurveTo(-12, 9, -13, -13, 0, -14); }
    else if (k === 'log') { c.moveTo(0, -14); c.bezierCurveTo(15, -14, 13, 10, 0, 15); c.bezierCurveTo(-13, 10, -15, -14, 0, -14); }
    else { c.moveTo(0, -14); c.bezierCurveTo(13, -13, 12, 9, 0, 16); c.bezierCurveTo(-12, 9, -13, -13, 0, -14); }
    c.closePath();
  }
  /* a shell's plates: five down the middle, and pairs along the sides (four
     pairs for the green turtle and the hawksbill, five for the loggerhead) */
  function plates(c, k, P, w) {
    var n = k === 'log' ? 5 : 4, i, y;
    nib(c, P.line, w || 1.1);
    [-1, 1].forEach(function (d) { c.beginPath(); c.moveTo(d * 4, -12); for (var j = 0; j < 5; j++) { c.lineTo(d * 5.2, -9.5 + j * 5); c.lineTo(d * 4, -7 + j * 5); } c.stroke(); });
    for (i = 1; i < 5; i++) { y = -12 + i * 5; sline(c, -4, y, 4, y); }
    for (i = 1; i < n; i++) { y = -11 + i * 24 / n; sline(c, -4.5, y + 1, -13, y - 1); sline(c, 4.5, y + 1, 13, y - 1); }
  }
  /* a sea turtle seen from above, swimming the way it faces, (x, y) at the
     middle of its shell, s big, turned by ang (0 is up the page); k is which
     turtle, flap moves its front flippers (0 to 1), glow makes it glow */
  function turtle(c, x, y, s, ang, k, flap, glow) {
    var P = PAL[k], a = 0.35 + 0.4 * Math.sin((+flap || 0) * TAU), L = k === 'lea' ? 25 : 18, i;
    c.save(); c.translate(x, y); c.rotate(ang || 0); c.scale(s, s);
    c.fillStyle = P.skin;
    [-1, 1].forEach(function (d) {
      c.save(); c.translate(d * 8, -8); c.rotate(d * (0.5 + a)); ell(c, d * L * 0.48, 0, L * 0.5, k === 'lea' ? 4.6 : 3.8); c.restore();
      c.save(); c.translate(d * 6.5, 12); c.rotate(d * -0.5); ell(c, d * 3.6, 2, 4.4, 2.6); c.restore();
    });
    /* the head; the hawksbill's long and pointed, the loggerhead's big */
    if (k === 'haw') { poly(c, [[-4.2, -15], [4.2, -15], [2.2, -24], [0, -27.5], [-2.2, -24]]); c.fill(); ell(c, 0, -18.5, 4.4, 5.6); }
    else ell(c, 0, -15 - P.head * 0.7, P.head * 0.85, P.head);
    c.fillStyle = '#1e2830'; var hy = k === 'haw' ? -20 : -15 - P.head * 0.9, hx = k === 'haw' ? 2.8 : P.head * 0.6;
    circ(c, -hx, hy, 0.9); circ(c, hx, hy, 0.9);
    shellPath(c, k); c.fillStyle = P.shell; c.fill();
    c.save(); shellPath(c, k); c.clip();
    if (k === 'lea') {
      nib(c, P.line, 1.3);
      for (i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 2.2, -14); c.quadraticCurveTo(i * 3.4, 0, i * 0.6, 20); c.stroke(); }
      c.fillStyle = P.spot; [[-6, -8], [5, -4], [-3, 4], [7, 6], [-8, 2], [2, -10], [-1, 12], [4, 13]].forEach(function (o) { circ(c, o[0], o[1], 0.8); });
    } else if (k === 'haw') {
      c.fillStyle = 'rgba(90,50,20,0.55)'; [[-7, -6, 3, 5], [6, -2, 3.4, 4], [-4, 6, 2.6, 4], [5, 9, 3, 3], [0, -9, 2, 3]].forEach(function (o) { ell(c, o[0], o[1], o[2], o[3], 0.4); });
      c.fillStyle = 'rgba(255,220,140,0.5)'; [[-2, -3, 1.5, 4], [8, 4, 1.4, 3], [-9, 3, 1.2, 3]].forEach(function (o) { ell(c, o[0], o[1], o[2], o[3], -0.3); });
      plates(c, k, P, 1);
    } else plates(c, k, P);
    c.restore();
    /* the hawksbill's jagged back edge */
    if (k === 'haw') {
      c.fillStyle = P.shell;
      [0.56, 0.66, 0.76, 0.86, 0.95].forEach(function (u) {
        var v = 1 - u, bx = 3 * v * v * u * 13 + 3 * v * u * u * 12, by = v * v * v * -14 + 3 * v * v * u * -13 + 3 * v * u * u * 9 + u * u * u * 16;
        var tx = 3 * v * v * 13 + 6 * v * u * (12 - 13) - 3 * u * u * 12, ty = 3 * v * v * (-13 + 14) + 6 * v * u * (9 + 13) + 3 * u * u * (16 - 9), tl = Math.sqrt(tx * tx + ty * ty) || 1;
        tx /= tl; ty /= tl;
        [-1, 1].forEach(function (d) { poly(c, [[d * (bx - tx * 1.9), by - ty * 1.9], [d * (bx + ty * 2.8), by - tx * 2.8], [d * (bx + tx * 1.9), by + ty * 1.9]]); c.fill(); });
      });
    }
    if (glow > 0) {
      c.save(); shellPath(c, k); c.clip();
      c.globalAlpha *= clamp(glow, 0, 1);
      c.fillStyle = 'rgba(110,255,130,0.55)'; c.fillRect(-16, -16, 32, 34);
      c.fillStyle = 'rgba(255,90,90,0.55)'; [[0, -9.5], [-8.6, -2], [8.6, 4], [0, 5.5], [-8, 10]].forEach(function (o) { ell(c, o[0], o[1], 2.6, 2.2); });
      c.restore();
      c.save(); c.globalAlpha *= clamp(glow, 0, 1) * 0.5;
      var gl = c.createRadialGradient(0, 0, 8, 0, 0, 24); gl.addColorStop(0, 'rgba(140,255,160,0.5)'); gl.addColorStop(1, 'rgba(140,255,160,0)');
      c.fillStyle = gl; ell(c, 0, 0, 24, 26); c.restore();
    }
    c.restore();
  }
  /* a sea turtle seen from the side, its foot middle at (x, y), s big, facing
     right (dir 1) or left (dir -1) */
  function side(c, x, y, s, dir, k) {
    var P = PAL[k];
    c.save(); c.translate(x, y); c.scale(s * (dir || 1), s);
    c.fillStyle = P.skin;
    ell(c, 8, -2.4, 7, 2.2, 0.35); ell(c, -10, -1.6, 4.4, 1.8, -0.2);
    var hr = P.head * 0.62;
    ell(c, 15 + hr * 0.6, -5.4 - hr * 0.2, hr * 1.25, hr);
    c.fillStyle = '#1e2830'; circ(c, 15 + hr * 1.1, -5.8 - hr * 0.45, 0.8);
    c.fillStyle = P.shell; c.beginPath(); c.moveTo(-15, -2); c.quadraticCurveTo(-12, -14, 1, -14.5); c.quadraticCurveTo(13, -14, 15.5, -3); c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(-15, -3.4, 30.5, 1.8);
    if (k !== 'lea') { nib(c, P.line, 0.9); sline(c, -6, -13.4, -8, -3); sline(c, 0, -14.4, 0, -3); sline(c, 6, -13.6, 8, -3); sline(c, -12, -8.5, 12, -8.5); }
    else { nib(c, P.line, 1); c.beginPath(); c.moveTo(-14, -6); c.quadraticCurveTo(0, -17, 15, -6); c.stroke(); }
    c.restore();
  }
  /* corals on the sea floor, from x0 to x1, standing on y, s big */
  function coral(c, x0, x1, y, s) {
    var n = Math.max(2, Math.round((x1 - x0) / (16 * s))), i;
    for (i = 0; i < n; i++) {
      var cx = x0 + (i + 0.5) * (x1 - x0) / n, col = CORAL[i % CORAL.length], h = (14 + (i * 7) % 11) * s;
      if (i % 2) { c.fillStyle = col; ell(c, cx, y - h * 0.4, 7 * s, h * 0.45); c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, cx - 2 * s, y - h * 0.55, 2.4 * s, h * 0.2); }
      else { nib(c, col, 3 * s); sline(c, cx, y, cx, y - h); sline(c, cx, y - h * 0.5, cx - 5 * s, y - h * 0.85); sline(c, cx, y - h * 0.4, cx + 5 * s, y - h * 0.75); }
    }
  }
  function bubbles(c, x, y, s, n) { nib(c, 'rgba(255,255,255,0.7)', Math.max(0.6, s)); for (var i = 0; i < n; i++) { c.beginPath(); c.arc(x + Math.sin(i * 2.1) * 3 * s, y - i * 7 * s, (1.4 + (i % 3) * 0.6) * s, 0, TAU); c.stroke(); } }
  function palm(c, x, y, s) {
    nib(c, '#8a6a3a', 4 * s); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 6 * s, y - 24 * s, x + 2 * s, y - 46 * s); c.stroke();
    c.fillStyle = '#3a9a4a'; for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + (i - 2) * 0.7; ell(c, x + 2 * s + Math.cos(a) * 12 * s, y - 46 * s + Math.sin(a) * 6 * s + 4 * s, 13 * s, 3 * s, a); }
  }
  function sun(c, x, y, r) { c.fillStyle = '#ffe680'; circ(c, x, y, r); c.fillStyle = 'rgba(255,230,128,0.3)'; circ(c, x, y, r * 1.6); }
  /* where a point on a turtle's shell lands, for a turtle drawn at (x, y),
     s big, turned by ang */
  function onShell(x, y, s, ang, px, py) { var co = Math.cos(ang), si = Math.sin(ang); return [x + (px * co - py * si) * s, y + (px * si + py * co) * s]; }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i, p;
    if (id === 'ridges') {
      sea(c, 18, 54, 184, 248);
      c.fillStyle = 'rgba(255,255,255,0.08)'; for (i = 0; i < 4; i++) poly(c, [[40 + i * 44, 54], [62 + i * 44, 54], [30 + i * 44, 302], [14 + i * 44, 302]]), c.fill();
      turtle(c, 110, 172, 3.4, 0.15, 'lea', 0.25);
      bubbles(c, 152, 100, 1.4, 4);
      tag(c, 'seven ridges', 110, 282);
    } else if (id === 'deepdive') {
      backdrop(c, 18, 54, 184, 248, '#5ab0e0', '#061428');
      c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(18, 54, 184, 5);
      nib(c, 'rgba(255,255,255,0.6)', 2); sline(c, 182, 66, 182, 244); for (i = 0; i <= 6; i++) sline(c, 176, 66 + i * 29.6, 182, 66 + i * 29.6);
      words(c, '0 m', 156, 72, 15, '#0a2238');
      words(c, '1,280 m', 136, 238, 15, '#ffffff');
      bubbles(c, 74, 150, 1.4, 6);
      turtle(c, 74, 196, 2.2, Math.PI + 0.12, 'lea', 0.6);
      tag(c, 'down to 1,280 m', 110, 282);
    } else if (id === 'warmbody') {
      backdrop(c, 18, 54, 184, 248, '#a8d8ec', '#2e6a98');
      /* ice floating on a cold sea */
      c.fillStyle = '#f4fbff'; poly(c, [[18, 70], [50, 62], [76, 72], [70, 84], [18, 86]]); c.fill(); poly(c, [[130, 66], [168, 58], [202, 64], [202, 82], [140, 84]]); c.fill();
      c.fillStyle = 'rgba(200,232,248,0.6)'; poly(c, [[24, 86], [66, 84], [52, 110], [30, 104]]); c.fill(); poly(c, [[146, 84], [196, 82], [184, 112], [156, 106]]); c.fill();
      var g = c.createRadialGradient(108, 164, 6, 108, 164, 74); g.addColorStop(0, 'rgba(255,160,70,0.7)'); g.addColorStop(1, 'rgba(255,160,70,0)');
      c.fillStyle = g; c.fillRect(18, 100, 184, 160);
      turtle(c, 108, 160, 2.4, -0.5, 'lea', 0.2);
      box(c, '18 \u00b0C warmer', 110, 244, 150);
      tag(c, 'warm in cold water', 110, 282);
    } else if (id === 'notshell') {
      sea(c, 18, 54, 184, 248);
      turtle(c, 84, 182, 3.0, 0.1, 'gre', 0.3);
      c.fillStyle = '#5e6a3a'; GG.roundRect(c, 152, 84, 40, 32, 6); c.fill(); words(c, 'olive', 172, 130, 15, '#ffffff');
      c.fillStyle = '#1e2224'; GG.roundRect(c, 152, 150, 40, 32, 6); c.fill(); words(c, 'black', 172, 196, 15, '#ffffff');
      tag(c, 'not from its shell', 110, 282);
    } else if (id === 'basking') {
      sky(c, 18, 54, 184, 100); sun(c, 50, 86, 14);
      c.fillStyle = SEA0; c.fillRect(18, 150, 184, 26);
      nib(c, 'rgba(255,255,255,0.7)', 2); for (i = 0; i < 6; i++) { c.beginPath(); c.arc(30 + i * 32, 166, 8, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
      c.fillStyle = SAND; c.fillRect(18, 174, 184, 128); c.fillStyle = SANDD; c.fillRect(18, 174, 184, 4);
      palm(c, 186, 228, 1.5);
      side(c, 62, 222, 2.0, 1, 'gre'); side(c, 128, 250, 2.3, -1, 'gre'); side(c, 154, 206, 1.6, 1, 'gre');
      box(c, 'Hawaii', 140, 92, 96);
      tag(c, 'basking in Hawaii', 110, 282);
    } else if (id === 'plates') {
      sea(c, 18, 54, 184, 248);
      turtle(c, 110, 166, 4.8, 0, 'gre', 0.35);
      /* the five middle plates in gold, and the four along one side numbered */
      nib(c, GOLD, 2.4); c.strokeRect(110 - 4.4 * 4.8, 166 - 12 * 4.8, 8.8 * 4.8, 25 * 4.8);
      for (i = 0; i < 5; i++) words(c, '' + (i + 1), 110, 166 + (-9.5 + i * 5) * 4.8, 15, '#ffffff');
      for (i = 0; i < 4; i++) words(c, '' + (i + 1), 110 - 7.8 * 4.8, 166 + (-8.2 + i * 6) * 4.8, 15, GOLD);
      tag(c, 'four pairs of plates', 110, 282);
    } else if (id === 'adelita') {
      sea(c, 18, 54, 184, 248);
      /* the coast of Mexico on the right, and her track out across the sea */
      c.fillStyle = '#c8b078'; poly(c, [[202, 70], [172, 84], [178, 120], [164, 150], [170, 190], [156, 230], [202, 250]]); c.fill();
      c.fillStyle = '#8ab85a'; poly(c, [[202, 70], [184, 84], [188, 120], [178, 150], [182, 190], [172, 230], [202, 250]]); c.fill();
      words(c, 'Mexico', 168, 262, 15, '#ffffff');
      nib(c, '#ffffff', 2.4); c.setLineDash([4, 6]); c.beginPath(); c.moveTo(160, 180); c.quadraticCurveTo(116, 120, 84, 146); c.stroke(); c.setLineDash([]);
      turtle(c, 68, 156, 1.5, -1.9, 'log', 0.4);
      box(c, '14,500 km', 100, 90, 120);
      tag(c, 'Adelita\u2019s swim', 110, 282);
    } else if (id === 'hitchhikers') {
      sea(c, 18, 54, 184, 248);
      var TX = 106, TY = 186, TS = 3.6, TA = 0.12;
      turtle(c, TX, TY, TS, TA, 'log', 0.3);
      /* barnacles, tufts of algae and a little crab riding on the shell */
      [[-6, -8], [5, -9], [-8, 3], [7, 2], [-2, 9], [3, -2]].forEach(function (o, j) {
        p = onShell(TX, TY, TS, TA, o[0], o[1]);
        c.fillStyle = '#e8e4d8'; poly(c, [[p[0] - 6, p[1] + 4], [p[0] - 3, p[1] - 5], [p[0] + 3, p[1] - 5], [p[0] + 6, p[1] + 4]]); c.fill();
        c.fillStyle = '#c8c2b0'; c.fillRect(p[0] - 3, p[1] - 5, 6, 3);
      });
      [[1, -12], [-10, -4], [9, 8], [-4, 13]].forEach(function (o) {
        p = onShell(TX, TY, TS, TA, o[0], o[1]); nib(c, '#3a9a4a', 2.2);
        for (var q = -1; q <= 1; q++) { c.beginPath(); c.moveTo(p[0], p[1]); c.quadraticCurveTo(p[0] + q * 6, p[1] - 6, p[0] + q * 4 + 3, p[1] - 12); c.stroke(); }
      });
      p = onShell(TX, TY, TS, TA, 2, 5); c.fillStyle = '#e8604a'; ell(c, p[0], p[1], 6, 4.4); nib(c, '#e8604a', 1.6);
      for (i = -1; i <= 1; i++) { sline(c, p[0] - 5, p[1] + i * 2.4, p[0] - 10, p[1] + i * 3.4 + 1); sline(c, p[0] + 5, p[1] + i * 2.4, p[0] + 10, p[1] + i * 3.4 + 1); }
      box(c, '100+', 170, 76, 60);
      tag(c, 'shell hitchhikers', 110, 282);
    } else if (id === 'hardshell') {
      sky(c, 18, 54, 184, 90);
      c.fillStyle = SEA0; c.fillRect(18, 140, 184, 50);
      nib(c, 'rgba(255,255,255,0.6)', 2); for (i = 0; i < 5; i++) { c.beginPath(); c.arc(36 + i * 38, 176, 9, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
      c.fillStyle = SAND; c.fillRect(18, 190, 184, 112); c.fillStyle = SANDD; c.fillRect(18, 190, 184, 4);
      side(c, 104, 252, 4.0, 1, 'log');
      /* how long its shell is */
      nib(c, '#ffffff', 2.4); sline(c, 44, 172, 166, 172); sline(c, 44, 164, 44, 180); sline(c, 166, 164, 166, 180);
      box(c, 'about 90 cm', 104, 120, 130);
      tag(c, 'biggest hard shell', 110, 282);
    } else if (id === 'glowing') {
      backdrop(c, 18, 54, 184, 248, '#0e2448', '#030a1c');
      c.fillStyle = 'rgba(110,150,255,0.22)'; poly(c, [[18, 54], [70, 54], [190, 250], [80, 290]]); c.fill();
      c.globalAlpha = 0.55; coral(c, 18, 202, 266, 1.6); c.globalAlpha = 1;
      turtle(c, 112, 170, 3.2, -0.35, 'haw', 0.3, 1);
      box(c, '2015', 164, 82, 70);
      tag(c, 'a reptile that glows', 110, 282);
    } else if (id === 'sawedge') {
      sea(c, 18, 54, 184, 248);
      turtle(c, 110, 118, 6.0, 0, 'haw', 0.3);
      tag(c, 'a saw-edged shell', 110, 282);
    } else if (id === 'reefcaves') {
      sea(c, 18, 54, 184, 248);
      /* a rocky ledge with a cave under it, and coral on top */
      c.fillStyle = '#6a6458'; poly(c, [[18, 150], [70, 136], [150, 140], [202, 130], [202, 302], [18, 302]]); c.fill();
      c.fillStyle = '#1e3448'; poly(c, [[44, 270], [40, 200], [70, 176], [150, 178], [176, 204], [178, 270]]); c.fill();
      c.fillStyle = '#c8b890'; c.fillRect(18, 262, 184, 40);
      coral(c, 18, 202, 142, 1.4);
      side(c, 108, 262, 2.6, 1, 'haw');
      [[60, 100, 1], [150, 96, -1], [100, 80, 1]].forEach(function (F, j) {
        c.fillStyle = ['#f0d23a', '#4ac8e8', '#f08a3a'][j]; ell(c, F[0], F[1], 7, 4);
        poly(c, [[F[0] - F[2] * 6, F[1]], [F[0] - F[2] * 12, F[1] - 4], [F[0] - F[2] * 12, F[1] + 4]]); c.fill();
        c.fillStyle = '#1e2830'; circ(c, F[0] + F[2] * 4, F[1] - 1, 0.9);
      });
      tag(c, 'resting in the reef', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1b3a4a';
  var IX = { lea: 238, gre: 284, log: 330, haw: 376 }, IY = 86;
  var WX = { lea: 222, gre: 310, log: 222, haw: 310 }, WY = { lea: 140, gre: 140, log: 206, haw: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* how far down the leatherback has dived, from 0 at the top to 1 deep down */
  function diving(f) { return ease(clamp((+f || 0) / 0.85, 0, 1)); }
  /* how far the green turtle has come up out of the sea onto the sand */
  function basking(f) { return ease(clamp((+f || 0) / 0.55, 0, 1)); }
  /* how far across the ocean the loggerhead has swum */
  function crossing(f) { return clamp((+f || 0) / 0.9, 0, 1); }
  /* how brightly the hawksbill glows: up and down again */
  function glowing(f) { f = clamp(+f || 0, 0, 1); return Math.sin(Math.PI * Math.min(1, f / 0.9)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, i, d;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'lea') {
      backdrop(c, x, y, WW, WH, '#5ab0e0', '#061428');
      nib(c, 'rgba(255,255,255,0.55)', 1); sline(c, x + 76, y + 4, x + 76, y + 58); for (i = 0; i <= 4; i++) sline(c, x + 72, y + 4 + i * 13.5, x + 76, y + 4 + i * 13.5);
      d = lit ? diving(f) : 0;
      if (d > 0.05) bubbles(c, x + 36, y + 8 + d * 36, 0.6, Math.min(4, Math.round(d * 6)));
      turtle(c, x + 36, y + 13 + d * 38, 0.62, Math.PI, 'lea', lit ? t * 0.8 : 0.3);
    } else if (k === 'gre') {
      sky(c, x, y, WW, 30); sun(c, x + 68, y + 12, 5 + (lit ? basking(f) * 2 : 0));
      c.fillStyle = SAND; c.fillRect(x, y + 30, WW, 32);
      c.fillStyle = SEA0; poly(c, [[x, y + 28], [x + 32, y + 28], [x + 22, y + 62], [x, y + 62]]); c.fill();
      nib(c, 'rgba(255,255,255,0.7)', 1); sline(c, x + 30, y + 32, x + 24, y + 56);
      d = lit ? basking(f) : 0;
      side(c, x + 14 + d * 40, y + 50 - d * 4, 0.72, 1, 'gre');
    } else if (k === 'log') {
      sea(c, x, y, WW, WH);
      c.fillStyle = '#8ab85a'; poly(c, [[x, y], [x + 7, y], [x + 10, y + 30], [x + 6, y + 62], [x, y + 62]]); c.fill();
      poly(c, [[x + 84, y], [x + 76, y], [x + 73, y + 28], [x + 78, y + 62], [x + 84, y + 62]]); c.fill();
      d = lit ? crossing(f) : 0;
      var tx = x + 68 - d * 52;
      if (d > 0) { nib(c, 'rgba(255,255,255,0.8)', 1.2); c.setLineDash([2, 3]); sline(c, x + 70, y + 31, tx + 6, y + 31); c.setLineDash([]); }
      turtle(c, tx, y + 31, 0.56, -Math.PI / 2, 'log', lit ? t * 0.8 : 0.3);
    } else {
      backdrop(c, x, y, WW, WH, '#0e2448', '#030a1c');
      c.globalAlpha *= 0.6; coral(c, x, x + WW, y + 62, 0.5); c.globalAlpha /= 0.6;
      turtle(c, x + 42, y + 28, 0.66, -0.3, 'haw', lit ? t * 0.5 : 0.3, lit ? glowing(f) : 0);
    }
    c.restore();
  }
  var SAY = { lea: 'diving down deep', gre: 'basking on the sand', log: 'crossing the ocean', haw: 'glowing on the reef' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-seaturtles', BG, 0.6, function (e2) {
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
    c.lineCap = 'round'; c.lineJoin = 'round';
    sea(c, x - 15, y - 15, 30, 30);
    turtle(c, x, y + 2, 0.56, 0, k, 0.3);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which turtle is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.SeaTurtles = GG.dr.kit('seaturtles', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.diving = diving; SET.basking = basking; SET.crossing = crossing; SET.glowing = glowing;
  /* v1.419.1: its turtle, seen from above, for the leatherback at sea (GG.FX.drawTurtle) */
  SET.turtleArt = turtle;
  GG.pickTable(SET, {
    key: 'seaturtles', pre: 'wi', per: PER_DAY, order: order, qs: QS, facts: GG.SEATURTLES_FACTS, next: 'nextCard',
    intro: 'The leatherback, the green sea turtle, the loggerhead and the hawksbill are four of the seven kinds of sea turtle.',
    q: 'Which turtle is it?',
    run: 'Off to find out\u2026', more: 'And a question about sea turtles:',
    at: 'the sea turtles board'
  });
  GG.tableBase(SET, { label: ['SEA TURTLES', 'sea turtles board'], prompt: ['Tap to look at sea turtles', 'Tap to look at today\u2019s turtle cards'], spot: [346, -1180, 300, 14, true, 2], key: 'seaturtles', pre: 'wi', hint: 'Near here there is a sea turtles board. Is each card about the leatherback, the green turtle, the loggerhead or the hawksbill?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a turtle on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      sea(c, -15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      turtle(c, 0, -32, 0.5, 0.3, 'gre', 0.3);
    }], draw: ['wi-stage', GG.dr.scene(SET, 'screen-seaturtles', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
