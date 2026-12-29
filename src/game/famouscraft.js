/* Guin's Garden - v1.413: Sputnik 1, Voyager 1, Hubble or the ISS?

   A famous spacecraft board, four spacecraft that made history: on the
   left of the card, a picture of something about one of them: Sputnik 1
   (launched by the Soviet Union on 4 October 1957, the first artificial
   satellite of the Earth; a polished metal ball 58 cm across with four
   radio aerials, whose beep, beep radio fans round the world could hear),
   Voyager 1 (the most distant human-made object from the Earth; on
   14 February 1990 it took the first family portrait of the Solar System,
   with the Earth as a pale blue dot; on 25 August 2012 it crossed the
   heliopause into interstellar space), the Hubble Space Telescope (carried
   up by the Space Shuttle Discovery on 24 April 1990; a main mirror 2.4
   metres across; repaired and upgraded on five Space Shuttle missions) or
   the International Space Station (lived in all the time since 2 November
   2000; round the Earth about 15.5 times a day at 28,200 km/h; run by five
   space agencies); on the right, four little windows, where the card's
   one lights up in gold and comes to life: Sputnik 1 goes round the Earth
   sending out its beeps, Voyager 1 drifts away past Saturn, Hubble turns
   to a galaxy and its picture fills in, and the Space Station laps over
   the Earth as the Sun rises behind it. Each day three cards come up, one
   at a time, out of twelve, and she says which it is. The space boards
   have orbiters, landers and rovers, telescopes and astronomers, but none
   on these spacecraft.
   Checked (December 2026):
   - Wikipedia, Sputnik 1: the first artificial Earth satellite, launched
     into an elliptical low Earth orbit by the Soviet Union on 4 October
     1957; a polished metal sphere 58 cm across with four external radio
     antennas; its signal on 20.005 and 40.002 MHz was easily picked up by
     amateur radio operators, a beep, beep each time it came round; each
     orbit took 96.20 minutes; it sent its signal for three weeks; sputnik
     is Russian for satellite, and can also mean a travelling companion.
   - Wikipedia, Voyager 1: launched by NASA on 5 September 1977; the most
     distant human-made object from Earth; flew past Jupiter, Saturn and
     Saturn's largest moon, Titan; on 14 February 1990 took the first
     family portrait of the Solar System, with the Earth as the Pale Blue
     Dot; crossed the heliopause into interstellar space on 25 August 2012;
     carries the Golden Record, made to show the variety of life and culture
     on Earth; its signals take about 24 hours to reach Earth.
   - Wikipedia, Hubble Space Telescope: launched by the Space Shuttle
     Discovery on 24 April 1990, on STS-31; a 2.4 m mirror; named after the
     astronomer Edwin Hubble; outside the blur of Earth's atmosphere, so its
     pictures are very sharp; five Space Shuttle missions repaired, upgraded
     and replaced its systems; one orbit takes 94 minutes; 13.2 m by 4.2 m.
   - Wikipedia, International Space Station: lived in all the time since
     2 November 2000; goes round the Earth at 28,200 km/h, about every 93
     minutes, 15.5 times a day; run by five space agencies (NASA, Roscosmos,
     ESA, JAXA and CSA); its first part, the Russian Zarya module, went up on
     20 November 1998; the largest spacecraft people have ever built; a yard
     short of the length of an American football field.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.famouscraft = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,36,56,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10245;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'spu', name: 'Sputnik 1', short: 'Sputnik 1', secret: 'From the Soviet Union' },
    { id: 'voy', name: 'Voyager 1', short: 'Voyager 1', secret: 'Far past the planets' },
    { id: 'hub', name: 'Hubble', short: 'Hubble', secret: 'A big space telescope' },
    { id: 'iss', name: 'Space Station', short: 'ISS', secret: 'Built from many parts' }
  ];
  var CARDS = [
    { id: 'firstsat', k: 'spu', name: 'First satellite', ask: 'Launched on 4 October 1957, it was the very first satellite that people sent round the Earth.',
      says: 'Sputnik 1! It was launched by the Soviet Union.' },
    { id: 'beep', k: 'spu', name: 'Beep, beep', ask: 'Radio fans all round the world could hear its beep, beep signal each time it came round.',
      says: 'Sputnik 1! It sent its signal for three weeks.' },
    { id: 'ball', k: 'spu', name: 'A shiny metal ball', ask: 'It was a polished metal ball, 58 cm across, with four long radio aerials.',
      says: 'Sputnik 1! It took about 96 minutes to go once round the Earth.' },
    { id: 'farthest', k: 'voy', name: 'Farthest of all', ask: 'It is the farthest thing from the Earth that people have ever made.',
      says: 'Voyager 1! Its signals take about a day to reach Earth.' },
    { id: 'bluedot', k: 'voy', name: 'A pale blue dot', ask: 'On 14 February 1990 it took the first family portrait of the Solar System, with the Earth as a pale blue dot.',
      says: 'Voyager 1! The pale blue dot is the Earth, seen from very far away.' },
    { id: 'between', k: 'voy', name: 'Between the stars', ask: 'On 25 August 2012 it crossed the heliopause and went out into interstellar space.',
      says: 'Voyager 1! Interstellar means between the stars.' },
    { id: 'launch90', k: 'hub', name: 'Launched in 1990', ask: 'The Space Shuttle Discovery carried it up into orbit on 24 April 1990.',
      says: 'Hubble! STS-31 was the name of that Shuttle mission.' },
    { id: 'mirror', k: 'hub', name: 'A 2.4 m mirror', ask: 'It looks out into space with a main mirror 2.4 metres across.',
      says: 'Hubble! A telescope\u2019s mirror collects the light it looks at.' },
    { id: 'fixed', k: 'hub', name: 'Fixed by astronauts', ask: 'Astronauts flew up to it on five Space Shuttle missions, to repair it and make it better.',
      says: 'Hubble! Above the blur of Earth\u2019s air, its pictures are very sharp.' },
    { id: 'since00', k: 'iss', name: 'Lived in since 2000', ask: 'People have lived on board all the time since 2 November 2000.',
      says: 'Space Station! Its full name is the International Space Station.' },
    { id: 'laps', k: 'iss', name: '15 and a half laps', ask: 'It goes round the Earth about 15 and a half times a day, at 28,200 km/h.',
      says: 'Space Station! That is one lap about every 93 minutes.' },
    { id: 'agencies', k: 'iss', name: 'Five space agencies', ask: 'Five space agencies run it together, from the United States, Russia, Europe, Japan and Canada.',
      says: 'Space Station! ESA is the European Space Agency, and JAXA is Japan\u2019s.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'wordq', q: 'When people talk about space, what does the Russian word sputnik mean?',
      opts: ['Satellite', 'Rocket', 'Moon rock'], right: 0,
      why: 'Sputnik is Russian for satellite. It can also mean a travelling companion.' },
    { id: 'orbitq', q: 'About how long did Sputnik 1 take to go once round the Earth?',
      opts: ['About 96 minutes', 'About nine whole hours', 'About a year'], right: 0,
      why: 'Sputnik 1 took 96.2 minutes to go once round the Earth.' },
    { id: 'pastq', q: 'Which two planets did Voyager 1 fly past?',
      opts: ['Jupiter and Saturn', 'Mercury and Venus', 'Mars and Earth'], right: 0,
      why: 'Voyager 1 flew past Jupiter, Saturn and Saturn\u2019s largest moon, Titan.' },
    { id: 'signalq', q: 'About how long do Voyager 1\u2019s signals take to reach the Earth?',
      opts: ['About a day', 'About a second', 'About a year'], right: 0,
      why: 'Voyager 1 is so far away that its signals take about 24 hours to reach Earth.' },
    { id: 'shuttleq', q: 'Which Space Shuttle carried Hubble up into orbit in 1990?',
      opts: ['Discovery', 'Endeavour', 'Atlantis'], right: 0,
      why: 'The Space Shuttle Discovery launched Hubble on 24 April 1990.' },
    { id: 'namedq', q: 'Who is the Hubble Space Telescope named after?',
      opts: ['The astronomer Edwin Hubble', 'A famous dog', 'A city in Italy'], right: 0,
      why: 'Hubble is named after the astronomer Edwin Hubble.' },
    { id: 'sinceq', q: 'Since when have people lived on the Space Station all the time?',
      opts: ['Since 2 November 2000', 'Since 1957', 'Since last week'], right: 0,
      why: 'People have lived on the International Space Station all the time since 2 November 2000.' },
    { id: 'lapq', q: 'About how many times a day does the Space Station go round the Earth?',
      opts: ['About 15 and a half', 'About once every year', 'About 1,000'], right: 0,
      why: 'The Space Station goes round the Earth about 15 and a half times a day.' }
  ];
  GG.FAMOUSCRAFT_FACTS = [
    'The word sputnik means satellite in Russian, and can also mean a travelling companion.',
    'Sputnik 1 sent its signal on 20.005 and 40.002 megahertz.',
    'Sputnik 1 went round the Earth on a path shaped like a stretched circle, called an ellipse.',
    'NASA launched Voyager 1 on 5 September 1977.',
    'Voyager 1 flew past Jupiter, Saturn and Saturn\u2019s largest moon, Titan.',
    'Voyager 1 carries a golden record, made to show the many kinds of life and culture on Earth.',
    'Hubble was named after the astronomer Edwin Hubble.',
    'The Hubble Space Telescope is 13.2 metres long and 4.2 metres wide.',
    'Hubble goes round the Earth once every 94 minutes.',
    'The first part of the Space Station, the Zarya module, went up on 20 November 1998.',
    'The Space Station is the biggest spacecraft people have ever built.',
    'The Space Station is nearly as long as an American football field.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SPACE0 = '#0e1428', SPACE1 = '#1e2a48', SILVER = '#c8ccd4', SILVERD = '#8a8e98', PANEL = '#2a4a8a', PANELL = '#4a6ab0',
    FOIL = '#d8b04a', WHITE = '#f4f6f8', EARTH = '#3a8ad8', LAND = '#5aa84a';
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
  /* dark space with a scatter of stars, the same every time */
  function space(c, x, y, w, h, n) {
    backdrop(c, x, y, w, h, SPACE0, SPACE1);
    c.fillStyle = 'rgba(255,255,255,0.85)';
    for (var i = 0; i < (n || 30); i++) { var sx = x + ((i * 73.7) % w), sy = y + ((i * 41.3 + i * i * 3.1) % h); c.fillRect(sx, sy, i % 5 ? 1.2 : 2, i % 5 ? 1.2 : 2); }
  }
  /* the edge of the Earth seen from orbit: a great curve of blue with some land and a thin glow of air */
  function limb(c, cx, cy, r) {
    c.fillStyle = 'rgba(120,180,255,0.35)'; circ(c, cx, cy, r + 5);
    c.fillStyle = EARTH; circ(c, cx, cy, r);
    c.save(); c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.clip();
    c.fillStyle = LAND; ell(c, cx - r * 0.3, cy - r * 0.86, r * 0.28, r * 0.12, 0.2); ell(c, cx + r * 0.42, cy - r * 0.8, r * 0.2, r * 0.1, -0.3);
    c.fillStyle = 'rgba(255,255,255,0.7)'; ell(c, cx + r * 0.05, cy - r * 0.93, r * 0.18, r * 0.04);
    c.restore();
  }
  /* Sputnik 1 at (x, y), s big, its aerials trailing to the left: a shiny metal ball with four long thin aerials */
  function sputnik(c, x, y, s) {
    nib(c, SILVERD, 1.4 * s);
    [[-1, -0.35], [-1, -0.12], [-1, 0.12], [-1, 0.35]].forEach(function (A) { sline(c, x - 6 * s, y + A[1] * 10 * s, x - 46 * s, y + A[1] * 34 * s); });
    c.fillStyle = SILVER; circ(c, x, y, 10 * s);
    c.fillStyle = '#ffffff'; ell(c, x - 3.5 * s, y - 3.5 * s, 3.4 * s, 2.4 * s, -0.6);
    nib(c, SILVERD, 1 * s); c.beginPath(); c.ellipse(x, y, 10 * s, 3 * s, 0, 0, Math.PI); c.stroke();
  }
  /* Voyager 1 at (x, y), s big: a big white dish, a box under it and long thin booms */
  function voyager(c, x, y, s) {
    nib(c, SILVERD, 1.2 * s); sline(c, x, y + 6 * s, x - 34 * s, y + 22 * s); sline(c, x, y + 6 * s, x + 30 * s, y + 18 * s); sline(c, x + 2 * s, y + 6 * s, x + 6 * s, y + 34 * s);
    c.fillStyle = FOIL; c.fillRect(x - 6 * s, y + 2 * s, 12 * s, 8 * s);
    c.fillStyle = WHITE; c.beginPath(); c.ellipse(x, y, 16 * s, 6 * s, 0, Math.PI, TAU); c.closePath(); c.fill();
    c.fillStyle = '#d8dce4'; c.beginPath(); c.ellipse(x, y, 16 * s, 2.4 * s, 0, 0, TAU); c.fill();
    nib(c, SILVERD, 1 * s); sline(c, x, y - 1 * s, x, y - 9 * s);
    c.fillStyle = '#d8b04a'; circ(c, x - 5 * s, y + 6 * s, 1.8 * s);
  }
  /* the Hubble Space Telescope at (x, y), s big, pointing up and to the right by a: a long silver tube with an open lid and two solar panels */
  function hubble(c, x, y, s, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = PANEL; c.fillRect(-10 * s, -26 * s, 7 * s, 18 * s); c.fillRect(-10 * s, 8 * s, 7 * s, 18 * s);
    nib(c, PANELL, 0.8 * s); for (var i = 0; i < 4; i++) { sline(c, -10 * s, (-24 + i * 4) * s, -3 * s, (-24 + i * 4) * s); sline(c, -10 * s, (10 + i * 4) * s, -3 * s, (10 + i * 4) * s); }
    nib(c, SILVERD, 1.2 * s); sline(c, -6.5 * s, -8 * s, -6.5 * s, 8 * s);
    c.fillStyle = SILVER; c.fillRect(-20 * s, -7 * s, 40 * s, 14 * s);
    c.fillStyle = '#e8eaee'; c.fillRect(-20 * s, -7 * s, 40 * s, 4 * s);
    c.fillStyle = SILVERD; c.fillRect(-2 * s, -7 * s, 2 * s, 14 * s);
    c.fillStyle = '#2a2a30'; c.fillRect(19 * s, -6 * s, 2 * s, 12 * s);
    c.fillStyle = SILVER; poly(c, [[20 * s, -7 * s], [28 * s, -13 * s], [29 * s, -11 * s], [21 * s, -5 * s]]); c.fill();
    c.restore();
  }
  /* the Space Station at (x, y), s big: a long beam across, rows of big solar panels at each end, and the living modules in the middle */
  function station(c, x, y, s) {
    c.fillStyle = SILVERD; c.fillRect(x - 46 * s, y - 1.5 * s, 92 * s, 3 * s);
    [-40, -28, 28, 40].forEach(function (px) {
      c.fillStyle = FOIL; c.fillRect(x + (px - 4) * s, y - 22 * s, 8 * s, 19 * s); c.fillRect(x + (px - 4) * s, y + 3 * s, 8 * s, 19 * s);
      nib(c, '#b08a2a', 0.8 * s); for (var i = 1; i < 4; i++) { sline(c, x + (px - 4) * s, y + (-22 + i * 4.7) * s, x + (px + 4) * s, y + (-22 + i * 4.7) * s); sline(c, x + (px - 4) * s, y + (3 + i * 4.7) * s, x + (px + 4) * s, y + (3 + i * 4.7) * s); }
    });
    c.fillStyle = WHITE; c.fillRect(x - 12 * s, y - 4 * s, 24 * s, 8 * s); c.fillRect(x - 3 * s, y - 12 * s, 6 * s, 24 * s);
    c.fillStyle = '#d8dce4'; c.fillRect(x - 12 * s, y + 1 * s, 24 * s, 3 * s);
    c.fillStyle = SILVER; c.fillRect(x - 18 * s, y - 2.5 * s, 6 * s, 5 * s); c.fillRect(x + 12 * s, y - 2.5 * s, 6 * s, 5 * s);
  }
  /* a spiral galaxy at (x, y), r big, as much of it shown as k (0 to 1) */
  function galaxy(c, x, y, r, k) {
    k = clamp(k == null ? 1 : k, 0, 1);
    c.save(); c.globalAlpha *= k;
    c.fillStyle = 'rgba(200,180,255,0.35)'; ell(c, x, y, r, r * 0.55, -0.4);
    nib(c, 'rgba(220,210,255,0.9)', Math.max(1, r * 0.12));
    for (var arm = 0; arm < 2; arm++) { c.beginPath(); for (var i = 0; i <= 20; i++) { var a = arm * Math.PI + i * 0.22, rr = r * i / 20; var px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr * 0.55; if (i) c.lineTo(px, py); else c.moveTo(px, py); } c.stroke(); }
    c.fillStyle = '#fff4d8'; ell(c, x, y, r * 0.2, r * 0.14);
    c.restore();
  }
  /* a ringed planet, like Saturn, at (x, y), r big */
  function ringed(c, x, y, r) {
    nib(c, '#d8c898', r * 0.18); c.beginPath(); c.ellipse(x, y, r * 1.8, r * 0.45, -0.25, Math.PI, TAU); c.stroke();
    c.fillStyle = '#e8c878'; circ(c, x, y, r);
    c.fillStyle = 'rgba(160,120,60,0.35)'; c.fillRect(x - r, y - r * 0.15, r * 2, r * 0.2);
    nib(c, '#d8c898', r * 0.18); c.beginPath(); c.ellipse(x, y, r * 1.8, r * 0.45, -0.25, 0, Math.PI); c.stroke();
  }
  /* an astronaut floating, at (x, y), s big: a white suit and a gold visor */
  function astronaut(c, x, y, s) {
    c.fillStyle = WHITE; GG.roundRect(c, x - 7 * s, y - 6 * s, 14 * s, 16 * s, 4 * s); c.fill();
    c.fillStyle = '#d8dce4'; c.fillRect(x - 9 * s, y - 4 * s, 3 * s, 11 * s); c.fillRect(x + 6 * s, y - 6 * s, 3 * s, 10 * s);
    c.fillStyle = WHITE; c.fillRect(x - 6 * s, y + 9 * s, 5 * s, 10 * s); c.fillRect(x + 1 * s, y + 9 * s, 5 * s, 10 * s);
    c.fillStyle = WHITE; circ(c, x, y - 12 * s, 7 * s);
    c.fillStyle = FOIL; ell(c, x + 1.5 * s, y - 12 * s, 4.6 * s, 3.8 * s);
    c.fillStyle = '#c8ccd4'; c.fillRect(x - 5 * s, y - 2 * s, 10 * s, 5 * s);
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function sp(c, n) { space(c, 18, 54, 184, 248, n || 40); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'firstsat') {
      sp(c); limb(c, 110, 480, 230);
      nib(c, 'rgba(255,255,255,0.5)', 1.5); c.setLineDash([5, 6]); c.beginPath(); c.ellipse(110, 480, 270, 300, 0, Math.PI * 1.2, Math.PI * 1.8); c.stroke(); c.setLineDash([]);
      sputnik(c, 140, 188, 1.6);
      box(c, '1957', 70, 96, 70);
      tag(c, 'first satellite', 110, 282);
    } else if (id === 'beep') {
      sp(c); limb(c, 110, 500, 230);
      sputnik(c, 130, 110, 1.2);
      /* its radio pulses going down to a little radio on the ground */
      nib(c, 'rgba(255,216,74,0.9)', 2.5);
      for (var b = 0; b < 4; b++) { c.beginPath(); c.arc(130, 110, 22 + b * 16, Math.PI * 0.35, Math.PI * 0.65); c.stroke(); }
      c.fillStyle = '#8a5a32'; GG.roundRect(c, 70, 228, 52, 32, 5); c.fill();
      c.fillStyle = '#d8c8a0'; circ(c, 86, 244, 9); c.fillStyle = '#f0e8d0'; c.fillRect(100, 236, 16, 8); c.fillStyle = '#4a3020'; circ(c, 108, 252, 3);
      nib(c, '#8a8e98', 2); sline(c, 116, 228, 132, 200);
      box(c, 'beep', 160, 210, 62);
      tag(c, 'beep, beep', 110, 282);
    } else if (id === 'ball') {
      sp(c);
      sputnik(c, 140, 170, 3.2);
      box(c, '58 cm', 70, 90, 76);
      tag(c, 'a shiny metal ball', 110, 282);
    } else if (id === 'farthest') {
      sp(c, 60);
      c.fillStyle = EARTH; circ(c, 40, 250, 7); c.fillStyle = LAND; circ(c, 38, 248, 2.6);
      nib(c, 'rgba(255,255,255,0.55)', 1.6); c.setLineDash([4, 6]); c.beginPath(); c.moveTo(46, 244); c.quadraticCurveTo(110, 220, 160, 100); c.stroke(); c.setLineDash([]);
      voyager(c, 166, 90, 1.1);
      tag(c, 'farthest of all', 110, 282);
    } else if (id === 'bluedot') {
      space(c, 18, 54, 184, 248, 20);
      /* bands of scattered sunlight across the dark, and in one of them a tiny blue dot */
      c.fillStyle = 'rgba(255,200,150,0.16)'; poly(c, [[18, 140], [202, 100], [202, 130], [18, 175]]); c.fill(); poly(c, [[18, 200], [202, 160], [202, 178], [18, 222]]); c.fill();
      c.fillStyle = '#9ac8f0'; circ(c, 120, 158, 2.4);
      nib(c, 'rgba(255,255,255,0.85)', 2); c.beginPath(); c.arc(120, 158, 14, 0, TAU); c.stroke();
      box(c, '1990', 70, 90, 70);
      tag(c, 'a pale blue dot', 110, 282);
    } else if (id === 'between') {
      sp(c, 50);
      /* the Sun far off at the left, the edge of its bubble, and Voyager out beyond it */
      c.fillStyle = 'rgba(255,216,74,0.25)'; circ(c, 30, 200, 30); c.fillStyle = '#ffd84a'; circ(c, 30, 200, 9);
      nib(c, 'rgba(120,200,255,0.6)', 3); c.beginPath(); c.arc(30, 200, 110, -Math.PI * 0.45, Math.PI * 0.42); c.stroke();
      voyager(c, 168, 140, 0.95);
      box(c, '2012', 110, 90, 70);
      tag(c, 'between the stars', 110, 282);
    } else if (id === 'launch90') {
      sp(c); limb(c, 110, 520, 250);
      /* the Space Shuttle with its cargo doors open, its arm lifting Hubble out */
      c.fillStyle = WHITE; poly(c, [[40, 230], [160, 230], [186, 238], [160, 246], [40, 246]]); c.fill();
      c.fillStyle = '#2a2a30'; poly(c, [[160, 238], [186, 238], [160, 246]]); c.fill();
      c.fillStyle = WHITE; poly(c, [[30, 246], [70, 246], [56, 262], [26, 262]]); c.fill(); poly(c, [[34, 230], [46, 210], [52, 210], [52, 230]]); c.fill();
      c.fillStyle = '#d8dce4'; c.fillRect(60, 222, 90, 8);
      nib(c, '#d8dce4', 3); sline(c, 70, 228, 92, 180); sline(c, 92, 180, 116, 168);
      hubble(c, 134, 150, 1.1, -0.5);
      box(c, '1990', 160, 90, 70);
      tag(c, 'launched in 1990', 110, 282);
    } else if (id === 'mirror') {
      /* the great round mirror standing in a big clean workshop, with a person beside it to show how big it is */
      backdrop(c, 18, 54, 184, 248, '#e8eef4', '#c4d0dc');
      c.fillStyle = '#9aa8b8'; c.fillRect(18, 234, 184, 68);
      c.fillStyle = '#6a7888'; c.fillRect(60, 228, 56, 8);
      var g = c.createRadialGradient(80, 160, 10, 88, 172, 60); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#8aa0c0');
      c.fillStyle = g; circ(c, 88, 172, 56);
      c.fillStyle = 'rgba(255,255,255,0.7)'; ell(c, 66, 146, 18, 8, -0.6);
      c.fillStyle = '#b4c0d0'; circ(c, 88, 172, 6);
      nib(c, SILVERD, 5); c.beginPath(); c.arc(88, 172, 56, 0, TAU); c.stroke();
      /* a grown-up beside it, about 1.7 m tall, to show how big 2.4 m is */
      c.fillStyle = '#3a4a6a'; c.fillRect(163, 204, 6, 30); c.fillRect(172, 204, 6, 30); c.fillStyle = '#d84a4a'; GG.roundRect(c, 160, 166, 21, 40, 6); c.fill(); c.fillStyle = '#d8a07a'; circ(c, 170.5, 156, 10); c.fillStyle = '#4a3020'; ell(c, 170.5, 149, 10, 5);
      box(c, '2.4 m', 70, 84, 70);
      tag(c, 'a 2.4 m mirror', 110, 282);
    } else if (id === 'fixed') {
      sp(c); limb(c, 110, 520, 250);
      hubble(c, 100, 150, 2, -0.2);
      astronaut(c, 162, 214, 1.6);
      nib(c, '#ffffff', 1.4); c.beginPath(); c.moveTo(150, 210); c.quadraticCurveTo(128, 196, 116, 172); c.stroke();
      tag(c, 'fixed by astronauts', 110, 282);
    } else if (id === 'since00') {
      sp(c); limb(c, 110, 500, 240);
      station(c, 110, 160, 1.7);
      c.fillStyle = '#ffd84a'; c.fillRect(101, 155, 3, 3); c.fillRect(107, 155, 3, 3); c.fillRect(113, 155, 3, 3);
      box(c, '2000', 110, 86, 70);
      tag(c, 'lived in since 2000', 110, 282);
    } else if (id === 'laps') {
      sp(c, 30);
      c.fillStyle = 'rgba(120,180,255,0.35)'; circ(c, 110, 170, 54); c.fillStyle = EARTH; circ(c, 110, 170, 50);
      c.fillStyle = LAND; ell(c, 96, 156, 18, 12, 0.4); ell(c, 126, 186, 14, 10, -0.3);
      nib(c, 'rgba(255,255,255,0.6)', 2); c.setLineDash([5, 5]); c.beginPath(); c.ellipse(110, 170, 74, 30, -0.3, 0, TAU); c.stroke(); c.setLineDash([]);
      station(c, 172, 160, 0.45);
      box(c, '28,200 km/h', 110, 86, 132);
      tag(c, '15 and a half laps', 110, 282);
    } else if (id === 'agencies') {
      sp(c); limb(c, 110, 520, 250);
      station(c, 110, 140, 1.6);
      /* five badges in a row, one for each space agency */
      ['#3a6ad8', '#d84a4a', '#3a3ab0', '#f0f0f0', '#d82a2a'].forEach(function (col, i) { var bx = 46 + i * 32; c.fillStyle = '#ffffff'; circ(c, bx, 226, 12); c.fillStyle = col; circ(c, bx, 226, 9); });
      tag(c, 'five space agencies', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#1e2438';
  var IX = { spu: 238, voy: 284, hub: 330, iss: 376 }, IY = 86;
  var WX = { spu: 222, voy: 310, hub: 222, iss: 310 }, WY = { spu: 140, voy: 140, hub: 206, iss: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* where Sputnik 1 is on its way round, t seconds in: an angle */
  function orbit(t) { var v = (+t || 0) * 1.6; return isFinite(v) ? v % TAU : 0; }
  /* how far Hubble has turned to its galaxy, and how much of the picture shows, f of the way through */
  function look(f) { f = clamp(+f || 0, 0, 1); return { turn: ease(clamp(f / 0.45, 0, 1)), shown: clamp((f - 0.45) / 0.4, 0, 1) }; }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, tt = lit ? (+t || 0) : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    space(c, x, y, WW, WH, 14);
    if (k === 'spu') {
      var ex = x + 42, ey = y + 34;
      c.fillStyle = EARTH; circ(c, ex, ey, 13); c.fillStyle = LAND; ell(c, ex - 4, ey - 3, 5, 3.5, 0.4);
      var a = lit ? orbit(tt) : 5.5, sx = ex + Math.cos(a) * 32, sy = ey + Math.sin(a) * 18;
      nib(c, 'rgba(255,255,255,0.3)', 1); c.beginPath(); c.ellipse(ex, ey, 32, 18, 0, 0, TAU); c.stroke();
      /* its radio beeps: little arcs going out on the far side from the Earth */
      if (lit) { var out = Math.atan2(sy - ey, sx - ex); for (var r = 0; r < 2; r++) { var p = ((tt * 1.4 + r * 0.5) % 1); c.save(); c.globalAlpha *= 1 - p; nib(c, GOLD, 1.4); c.beginPath(); c.arc(sx, sy, 5 + p * 10, out - 0.5, out + 0.5); c.stroke(); c.restore(); } }
      sputnik(c, sx, sy, 0.32);
    } else if (k === 'voy') {
      var g = lit ? f : 0.3;
      ringed(c, x + 22 - g * 14, y + 40 + g * 4, 9 - g * 4);
      voyager(c, x + 46 + g * 22, y + 30 - g * 12, 0.62 - g * 0.3);
    } else if (k === 'hub') {
      var L = lit ? look(f) : { turn: 0.3, shown: 0 };
      galaxy(c, x + 64, y + 18, 13, lit ? 0.35 + 0.65 * L.shown : 0.35);
      hubble(c, x + 34, y + 38, 0.62, -1.2 + 0.61 * L.turn);
      if (lit && L.shown > 0) { c.save(); c.globalAlpha *= L.shown; nib(c, GOLD, 1.4); c.strokeRect(x + 50, y + 6, 28, 24); c.restore(); }
    } else {
      /* the edge of the Earth, the Sun coming up over it, and the Station going by */
      var gl = lit ? 0.55 + 0.35 * Math.sin(tt * 1.2) : 0.6;
      c.fillStyle = EARTH; ell(c, x + 42, y + 96, 84, 50);
      c.fillStyle = LAND; ell(c, x + 18, y + 54, 14, 4, 0.1);
      nib(c, 'rgba(160,210,255,0.9)', 2); c.beginPath(); c.ellipse(x + 42, y + 96, 84, 50, 0, Math.PI, TAU); c.stroke();
      /* the Sun just coming up over the edge of the Earth */
      c.save(); c.globalAlpha *= gl; c.fillStyle = 'rgba(255,240,200,0.45)'; ell(c, x + 70, y + 49, 16, 5); c.fillStyle = '#fff6d8'; circ(c, x + 70, y + 48, 3.2); c.restore();
      var run = WW + 90 * 0.42, px = lit ? ((tt * 24) % run) - 45 * 0.42 : x + 42 - x;
      station(c, x + px, y + 24, 0.42);
    }
    c.restore();
  }
  var SAY = { spu: 'beep, beep', voy: 'drifting far away', hub: 'a sharp new picture', iss: 'lap after lap' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-famouscraft', BG, 0.6, function (e2) {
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
    space(c, x - 15, y - 15, 30, 30, 6);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'spu') sputnik(c, x + 6, y, 0.55);
    else if (k === 'voy') voyager(c, x, y - 2, 0.55);
    else if (k === 'hub') hubble(c, x, y, 0.42, -0.5);
    else station(c, x, y, 0.3);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which craft is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.FamousCraft = GG.dr.kit('famouscraft', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.orbit = orbit; SET.look = look;
  GG.pickTable(SET, {
    key: 'famouscraft', pre: 'vl', per: PER_DAY, order: order, qs: QS, facts: GG.FAMOUSCRAFT_FACTS, next: 'nextCard',
    intro: 'Sputnik 1, Voyager 1, the Hubble Space Telescope and the International Space Station are four spacecraft that made history.',
    q: 'Which craft is it?',
    run: 'Off to find out\u2026', more: 'And a question about famous spacecraft:',
    at: 'the famous spacecraft board'
  });
  GG.tableBase(SET, { label: ['FAMOUS SPACECRAFT', 'famous spacecraft board'], prompt: ['Tap to look at famous spacecraft', 'Tap to look at today\u2019s mission cards'], spot: [340, -1180, 300, 14, true, 2], key: 'famouscraft', pre: 'vl', hint: 'Near here there is a famous spacecraft board. Is each card about Sputnik 1, Voyager 1, Hubble or the Space Station?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with Sputnik on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      space(c, -15, -47, 30, 28, 8);
      c.lineCap = 'round'; c.lineJoin = 'round';
      sputnik(c, 5, -33, 0.5);
    }], draw: ['vl-stage', GG.dr.scene(SET, 'screen-famouscraft', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
