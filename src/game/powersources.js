/* Guin's Garden - v1.353: Hydro, wind, solar or geothermal?

   A power board: on the left of the card, a picture about one of four
   ways power stations make electricity without burning anything: from
   moving water (hydropower), from moving air (wind power), from sunlight
   (solar power) or from the Earth's own heat (geothermal); on the right,
   four little windows, where the card's one lights up in gold and comes
   to life. Each day three cards come up, one at a time, out of twelve,
   and she says which it is. The electricity boards have the machines that
   make it (a motor, a generator, a solar cell), where power goes (the
   grid) and whether a source is renewable, but not how each of these four
   kinds of power station works. Checked (December 2026), all from the US
   Energy Information Administration's Energy Kids pages:
   - Hydropower: water flows through a pipe called a penstock and turns a
     turbine's blades, which spin a generator; the greater the flow and
     the higher the head (the drop), the more electricity; pumped storage
     pumps water up to a higher reservoir when power is cheap and lets it
     run back through the turbines when demand is high; thousands of years
     ago people used paddle wheels on rivers to grind grain.
   - Wind: blades catch the wind and the air gives them lift, as on a
     plane's wing, turning a shaft and a generator; blade length matters
     most; the largest are as tall as 20-storey buildings, with blades over
     100 feet (30 m) long; people sailed the Nile by wind as early as
     5000 BC (about 7,000 years ago).
   - Solar: a photovoltaic cell turns sunlight straight into electricity,
     with no moving parts: photons knock electrons loose in a
     semiconductor; one cell makes only 1 or 2 watts; the first practical
     one was made in 1954, and they powered satellites from the late
     1950s; solar power towers use mirrors (heliostats) to focus sunlight
     on a receiver up to 1,500 times, heating a fluid to make steam.
   - Geothermal: heat from inside the Earth; plants need water or steam
     at 300 to 700 F (about 150 to 370 C) from wells up to about 2 miles
     (3 km) deep, which spins a turbine; most big resources lie near the
     edges of tectonic plates, where most volcanoes are, and one of the
     most active areas is the Ring of Fire round the Pacific; the first
     geothermal power plant was built in Italy in 1904, using natural
     steam.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.powersources = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,32,42,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 8445;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'hyd', name: 'Hydropower', short: 'Hydropower', secret: 'Moving water' },
    { id: 'win', name: 'Wind power', short: 'Wind power', secret: 'Moving air' },
    { id: 'sol', name: 'Solar power', short: 'Solar power', secret: 'Light from the Sun' },
    { id: 'geo', name: 'Geothermal', short: 'Geothermal', secret: 'Heat from the Earth' }
  ];
  var CARDS = [
    { id: 'penstock', k: 'hyd', name: 'Down the penstock', ask: 'Water flows down a big pipe called a penstock and turns the blades of a turbine.',
      says: 'Hydropower! The turbine spins a generator, and that makes the electricity.' },
    { id: 'head', k: 'hyd', name: 'Further to fall', ask: 'The more water there is, and the further it drops, the more electricity it makes.',
      says: 'Hydropower! The drop the water falls is called the head.' },
    { id: 'pumped', k: 'hyd', name: 'Pumped back up', ask: 'Some pump water up to a high lake when power is cheap, and let it run back down when lots is needed.',
      says: 'Hydropower! This kind is called pumped storage.' },
    { id: 'lift', k: 'win', name: 'Like a wing', ask: 'Its blades are shaped so the moving air gives them lift, just as it does a plane\u2019s wing.',
      says: 'Wind power! The blades turn a shaft, and the shaft spins a generator.' },
    { id: 'tall', k: 'win', name: 'Twenty storeys', ask: 'The biggest ones are as tall as 20-storey buildings, with blades more than 30 metres long.',
      says: 'Wind power! The longer the blades, the more electricity it can make.' },
    { id: 'nile', k: 'win', name: 'Sailing the Nile', ask: 'As long as 7,000 years ago, people used it to sail their boats along the Nile.',
      says: 'Wind power! Much later, windmills ground grain and pumped water too.' },
    { id: 'photon', k: 'sol', name: 'Knocked loose', ask: 'Tiny bits of light called photons knock electrons loose inside a special material, and that makes electricity.',
      says: 'Solar power! It happens in a photovoltaic cell, which has no moving parts.' },
    { id: 'mirrors', k: 'sol', name: 'A tower of mirrors', ask: 'Mirrors aim light at the top of a tower, up to 1,500 times stronger, and the heat makes steam.',
      says: 'Solar power! The steam turns a turbine, just as in other power stations.' },
    { id: 'space', k: 'sol', name: 'Up in space', ask: 'The first practical cell of this kind was made in 1954, and they were powering satellites by the late 1950s.',
      says: 'Solar power! One cell makes only 1 or 2 watts, so many are joined into panels.' },
    { id: 'deep', k: 'geo', name: 'Deep wells', ask: 'Wells up to about 3 kilometres deep bring up steam or very hot water to spin a turbine.',
      says: 'Geothermal! The water or steam is between about 150 and 370 \u00b0C.' },
    { id: 'ring', k: 'geo', name: 'Ring of Fire', ask: 'Some of the best places for it are round the edge of the Pacific Ocean, in the Ring of Fire.',
      says: 'Geothermal! Most of it is found near the edges of the Earth\u2019s plates, where most volcanoes are.' },
    { id: 'italy', k: 'geo', name: 'Since 1904', ask: 'The first power plant of this kind was built in Italy in 1904, using natural steam from the ground.',
      says: 'Geothermal! The heat comes from deep inside the Earth.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'penstock', q: 'What is the big pipe called that brings water down to a hydropower turbine?',
      opts: ['A penstock', 'A drainpipe', 'A hosepipe'], right: 0,
      why: 'It is called a penstock.' },
    { id: 'head', q: 'What helps a hydropower plant make more electricity?',
      opts: ['More water falling further', 'Colder water', 'Bluer water'], right: 0,
      why: 'The more water there is, and the further it falls, the more electricity it makes.' },
    { id: 'blades', q: 'What matters most for how much electricity a wind turbine makes?',
      opts: ['How long its blades are', 'Its colour', 'Its name'], right: 0,
      why: 'Blade length matters most: the longer the blades, the more electricity.' },
    { id: 'nile', q: 'Where were people sailing with the wind 7,000 years ago?',
      opts: ['On the Nile', 'On the Thames', 'On the Amazon'], right: 0,
      why: 'People sailed along the Nile by wind as long as 7,000 years ago.' },
    { id: 'photon', q: 'What are the tiny bits of light called that make electricity in a solar cell?',
      opts: ['Photons', 'Raindrops', 'Snowflakes'], right: 0,
      why: 'They are photons, and they knock electrons loose.' },
    { id: 'satellite', q: 'What were solar cells powering by the late 1950s?',
      opts: ['Satellites', 'Submarines', 'Steam trains'], right: 0,
      why: 'Solar cells were powering satellites by the late 1950s.' },
    { id: 'ring', q: 'What is the area round the Pacific Ocean, with lots of geothermal heat, called?',
      opts: ['The Ring of Fire', 'The Snow Line', 'The Equator'], right: 0,
      why: 'It is called the Ring of Fire.' },
    { id: 'italy', q: 'Where was the first geothermal power plant built, in 1904?',
      opts: ['Italy', 'Iceland', 'Japan'], right: 0,
      why: 'It was built in Italy, and it used natural steam from the ground.' }
  ];
  GG.POWERSOURCES_FACTS = [
    'Hydropower makes electricity from moving water. Water flows down a pipe called a penstock and turns a turbine, which spins a generator.',
    'The more water there is, and the further it falls, the more electricity a hydropower plant can make.',
    'Pumped storage plants pump water up to a high lake when power is cheap, then let it run back down when lots of electricity is needed.',
    'Wind turbine blades are shaped to get lift from the moving air, like a plane\u2019s wing. The longer the blades, the more electricity a turbine can make.',
    'The biggest wind turbines are as tall as 20-storey buildings, with blades more than 30 metres long.',
    'People used the wind to sail along the Nile as long as 7,000 years ago.',
    'Solar cells turn sunlight straight into electricity, with no moving parts. The first practical one was made in 1954.',
    'Some solar power plants use mirrors to aim sunlight at a tower, up to 1,500 times stronger, and the heat makes steam to turn a turbine.',
    'Geothermal power plants use steam or hot water from wells up to about 3 kilometres deep.',
    'The first geothermal power plant was built in Italy in 1904. Most geothermal heat is found near the edges of the Earth\u2019s plates, where most volcanoes are.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#14202a';
  var WATER = '#3a88c8', HILL = '#6aa85a', ROCK = '#8a7a6a', SKY0 = '#bfe4f8', SKY1 = '#e8f6ff';
  function rnd(i, k) { var v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }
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
  function poly(c, P, col) { c.fillStyle = col; c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w || 4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0), h = (w || 4) * 2.6;
    poly(c, [x1 + Math.cos(a) * h * 0.6, y1 + Math.sin(a) * h * 0.6, x1 + Math.cos(a + 2.4) * h, y1 + Math.sin(a + 2.4) * h, x1 + Math.cos(a - 2.4) * h, y1 + Math.sin(a - 2.4) * h], col);
  }
  function sun(c, x, y, r, t) {
    nib(c, '#ffc83a', 3);
    for (var i = 0; i < 10; i++) { var a = i / 10 * TAU + (t || 0) * 0.3; sline(c, x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3, x + Math.cos(a) * r * 1.7, y + Math.sin(a) * r * 1.7); }
    c.fillStyle = '#ffd84a'; circ(c, x, y, r);
  }
  /* a wind turbine: x, y the foot of its tower, h its height, a the blades' turn */
  function turbine(c, x, y, h, a) {
    nib(c, '#e8ecf0', Math.max(2, h * 0.05)); sline(c, x, y, x, y - h);
    nib(c, '#c8ccd4', Math.max(1, h * 0.02)); sline(c, x + h * 0.02, y, x + h * 0.02, y - h);
    c.fillStyle = '#f4f6f8';
    for (var i = 0; i < 3; i++) {
      var b = a + i * TAU / 3, L = h * 0.55, w = h * 0.06;
      c.beginPath(); c.moveTo(x, y - h);
      c.lineTo(x + Math.cos(b - 0.08) * w, y - h + Math.sin(b - 0.08) * w);
      c.lineTo(x + Math.cos(b) * L, y - h + Math.sin(b) * L);
      c.lineTo(x + Math.cos(b + 0.25) * w * 1.4, y - h + Math.sin(b + 0.25) * w * 1.4); c.closePath(); c.fill();
    }
    c.fillStyle = '#9aa0aa'; circ(c, x, y - h, Math.max(1.5, h * 0.035));
  }
  /* a solar panel, tilted: x, y its middle, w its width */
  function panel(c, x, y, w, glint) {
    var h = w * 0.55;
    poly(c, [x - w / 2, y + h / 2, x - w / 2 + w * 0.15, y - h / 2, x + w / 2 + w * 0.15, y - h / 2, x + w / 2, y + h / 2], '#1e3a6a');
    nib(c, '#8ab0e0', 1);
    for (var i = 1; i < 4; i++) { var f = i / 4; sline(c, x - w / 2 + w * f, y + h / 2, x - w / 2 + w * f + w * 0.15, y - h / 2); }
    sline(c, x - w / 2 + w * 0.075, y, x + w / 2 + w * 0.075, y);
    if (glint) { c.fillStyle = 'rgba(255,255,255,' + glint + ')'; circ(c, x + w * 0.1, y - h * 0.2, w * 0.08); }
    nib(c, '#5a5a62', 2); sline(c, x, y + h / 2, x, y + h / 2 + w * 0.25);
  }
  /* a turbine wheel inside a power house, a the turn */
  function wheel(c, x, y, r, a, col) {
    nib(c, col || '#5a6470', Math.max(1.5, r * 0.18));
    for (var i = 0; i < 6; i++) { var b = a + i * TAU / 6; sline(c, x, y, x + Math.cos(b) * r, y + Math.sin(b) * r); }
    c.fillStyle = '#c8ccd4'; circ(c, x, y, r * 0.3);
  }
  /* a geothermal well's head: a pipe from the ground with a valve on top */
  function wellhead(c, x, y, s) {
    rect(c, '#7a7e88', x - 4 * s, y - 24 * s, 8 * s, 24 * s);
    rect(c, '#5a5e66', x - 8 * s, y - 28 * s, 16 * s, 6 * s);
    rect(c, '#c84a3a', x - 3 * s, y - 33 * s, 6 * s, 5 * s);
  }
  function steam(c, x, y, n, t, s) {
    for (var i = 0; i < n; i++) {
      var p = ((t || 0) * 0.5 + i / n) % 1;
      c.fillStyle = 'rgba(255,255,255,' + (0.85 - p * 0.7) + ')';
      circ(c, x + Math.sin(p * 6 + i) * 4 * s, y - p * 40 * s, (5 + p * 8) * s);
    }
  }

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var i;
    if (id === 'penstock') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      poly(c, [18, 120, 90, 96, 120, 150, 202, 230, 202, 302, 18, 302], HILL);
      c.fillStyle = WATER; c.beginPath(); c.ellipse(52, 118, 34, 10, 0, 0, TAU); c.fill();
      nib(c, '#5a5a62', 10); sline(c, 70, 124, 150, 226);
      nib(c, '#7a7a84', 4); sline(c, 68, 120, 148, 222);
      rect(c, '#d8d0c0', 140, 214, 50, 40); poly(c, [136, 214, 165, 198, 194, 214], '#a84a3a');
      wheel(c, 165, 236, 12, 0.4);
      arrow(c, 96, 150, 128, 192, '#ffffff', 3);
      tag(c, 'down the pipe', 110, 282);
    } else if (id === 'head') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      poly(c, [18, 96, 50, 88, 76, 92, 80, 300, 18, 300], ROCK); poly(c, [120, 198, 150, 190, 172, 194, 176, 300, 120, 300], ROCK);
      nib(c, '#6a5a4a', 2); for (i = 0; i < 5; i++) sline(c, 22, 130 + i * 34, 74, 126 + i * 34); sline(c, 124, 230, 172, 226); sline(c, 124, 262, 172, 258);
      rect(c, WATER, 30, 86, 48, 7); rect(c, WATER, 130, 188, 46, 7);
      rect(c, WATER, 76, 92, 12, 200); rect(c, WATER, 172, 194, 12, 100);
      nib(c, 'rgba(255,255,255,0.7)', 2); for (i = 0; i < 6; i++) { sline(c, 80, 100 + i * 32, 80, 116 + i * 32); if (i < 3) sline(c, 178, 200 + i * 30, 178, 214 + i * 30); }
      c.fillStyle = WATER; rect(c, WATER, 18, 288, 184, 14);
      txt(c, 'more!', 82, 76, '#1e4a7a', 18);
      tag(c, 'further to fall', 110, 250);
    } else if (id === 'pumped') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      poly(c, [18, 130, 80, 110, 202, 250, 202, 302, 18, 302], HILL);
      c.fillStyle = WATER; c.beginPath(); c.ellipse(52, 126, 32, 9, 0, 0, TAU); c.fill();
      c.fillStyle = WATER; c.beginPath(); c.ellipse(168, 262, 32, 9, 0, 0, TAU); c.fill();
      arrow(c, 150, 236, 80, 140, '#ffd84a', 4);
      arrow(c, 70, 160, 140, 252, '#ffffff', 4);
      tag(c, 'up, then back down', 110, 86);
    } else if (id === 'lift') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      /* a blade cut across, shaped like a wing, with the air flowing past */
      c.fillStyle = '#f4f6f8'; c.beginPath(); c.moveTo(40, 170); c.bezierCurveTo(70, 132, 150, 136, 184, 168); c.bezierCurveTo(150, 176, 80, 180, 40, 170); c.fill();
      nib(c, '#9aa0aa', 2); c.stroke();
      nib(c, 'rgba(30,74,122,0.7)', 2);
      for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(24, 120 + i * 12); c.bezierCurveTo(80, 104 + i * 12, 150, 110 + i * 12, 200, 136 + i * 10); c.stroke(); }
      for (i = 0; i < 2; i++) { c.beginPath(); c.moveTo(24, 196 + i * 14); c.bezierCurveTo(80, 196 + i * 14, 150, 190 + i * 14, 200, 186 + i * 14); c.stroke(); }
      arrow(c, 112, 140, 112, 96, '#2a8a3a', 4);
      txt(c, 'lift', 136, 100, '#2a8a3a', 18);
      tag(c, 'shaped like a wing', 110, 270);
    } else if (id === 'tall') {
      backdrop(c, 18, 54, 184, 248, SKY0, SKY1);
      rect(c, HILL, 18, 290, 184, 12);
      turbine(c, 80, 290, 170, -0.6);
      rect(c, '#c8b8a0', 140, 120, 44, 170);
      for (i = 0; i < 10; i++) for (var j = 0; j < 2; j++) rect(c, '#7aa0c8', 146 + j * 20, 126 + i * 16, 12, 9);
      tag(c, '20 storeys tall', 110, 80);
    } else if (id === 'nile') {
      backdrop(c, 18, 54, 184, 248, '#f8e4b0', '#f4d898');
      poly(c, [18, 200, 202, 190, 202, 302, 18, 302], '#e0c078');
      c.fillStyle = WATER; c.fillRect(18, 214, 184, 40);
      /* a little boat with a square sail, the wind behind it */
      poly(c, [64, 220, 156, 220, 146, 234, 74, 234], '#8a5a30');
      nib(c, '#6a4424', 3); sline(c, 110, 220, 110, 130);
      c.fillStyle = '#f4ecd8'; c.beginPath(); c.moveTo(84, 140); c.quadraticCurveTo(116, 160, 84, 206); c.lineTo(136, 206); c.quadraticCurveTo(168, 170, 136, 140); c.closePath(); c.fill();
      nib(c, 'rgba(120,90,40,0.6)', 2); for (i = 0; i < 3; i++) sline(c, 26, 150 + i * 18, 60, 150 + i * 18);
      tag(c, '7,000 years ago', 110, 282);
    } else if (id === 'photon') {
      backdrop(c, 18, 54, 184, 248, '#203048', '#304868');
      rect(c, '#1e3a6a', 40, 190, 140, 70); nib(c, '#8ab0e0', 1.5); for (i = 1; i < 4; i++) sline(c, 40 + i * 35, 190, 40 + i * 35, 260);
      sun(c, 40, 82, 12, 0);
      for (i = 0; i < 4; i++) arrow(c, 56 + i * 10, 100 + i * 4, 72 + i * 30, 182, '#ffd84a', 2.5);
      c.fillStyle = '#8af0ff'; for (i = 0; i < 4; i++) { var ex = 84 + i * 30, ey = 170 - (i % 2) * 12; circ(c, ex, ey, 4); nib(c, 'rgba(138,240,255,0.7)', 1.5); sline(c, ex + 5, ey - 3, ex + 12, ey - 9); }
      tag(c, 'knocked loose', 110, 282);
    } else if (id === 'mirrors') {
      backdrop(c, 18, 54, 184, 248, SKY0, '#f4e4c0');
      rect(c, '#e0c890', 18, 250, 184, 52);
      rect(c, '#9aa0aa', 104, 120, 12, 132); c.fillStyle = '#ffe680'; circ(c, 110, 116, 9);
      for (i = 0; i < 6; i++) { var mx = 30 + i * 30 + (i > 2 ? 12 : 0), my = 262 + (i % 2) * 14; rect(c, '#a8c8e8', mx - 8, my - 3, 16, 5); nib(c, 'rgba(255,230,120,0.8)', 1.5); sline(c, mx, my - 3, 110, 120); }
      sun(c, 170, 82, 12, 0);
      tag(c, 'up to 1,500 times', 110, 160);
    } else if (id === 'space') {
      backdrop(c, 18, 54, 184, 248, '#0e1428', '#1e2448');
      c.fillStyle = 'rgba(255,255,255,0.8)'; for (i = 0; i < 30; i++) circ(c, 22 + rnd(i, 1) * 176, 60 + rnd(i, 2) * 230, 0.8 + rnd(i, 3));
      c.fillStyle = '#4a7ac8'; c.beginPath(); c.arc(60, 330, 110, Math.PI * 1.2, Math.PI * 1.9); c.fill();
      rect(c, '#c8ccd4', 100, 136, 22, 22);
      rect(c, '#1e3a6a', 50, 140, 44, 14); rect(c, '#1e3a6a', 128, 140, 44, 14);
      nib(c, '#8ab0e0', 1); for (i = 1; i < 4; i++) { sline(c, 50 + i * 11, 140, 50 + i * 11, 154); sline(c, 128 + i * 11, 140, 128 + i * 11, 154); }
      nib(c, '#c8ccd4', 2); sline(c, 111, 136, 111, 124); c.fillStyle = '#c8ccd4'; circ(c, 111, 122, 3);
      tag(c, 'late 1950s', 110, 270);
    } else if (id === 'deep') {
      backdrop(c, 18, 54, 184, 100, SKY0, SKY1);
      var gg = c.createLinearGradient(0, 150, 0, 302); gg.addColorStop(0, '#8a6a4a'); gg.addColorStop(1, '#c8401a');
      c.fillStyle = gg; c.fillRect(18, 150, 184, 152);
      rect(c, HILL, 18, 146, 184, 8);
      rect(c, '#d8d0c0', 70, 112, 46, 36);
      nib(c, '#5a5a62', 5); sline(c, 140, 150, 140, 290);
      wellhead(c, 140, 150, 1); steam(c, 140, 118, 4, 0.3, 0.9);
      tag(c, 'about 3 km down', 110, 230);
    } else if (id === 'ring') {
      backdrop(c, 18, 54, 184, 248, '#5aa8d8', '#3a88c8');
      c.fillStyle = '#8ac86a';
      c.beginPath(); c.ellipse(36, 120, 22, 52, 0.2, 0, TAU); c.fill();
      c.beginPath(); c.ellipse(186, 110, 22, 50, -0.2, 0, TAU); c.fill();
      c.beginPath(); c.ellipse(170, 230, 16, 26, 0.3, 0, TAU); c.fill();
      c.beginPath(); c.ellipse(40, 230, 14, 44, -0.1, 0, TAU); c.fill();
      c.fillStyle = '#e84a2a'; for (i = 0; i < 22; i++) { var a = i / 22 * TAU; circ(c, 110 + Math.cos(a) * 66, 170 + Math.sin(a) * 92, 3.6); }
      tag(c, 'round the Pacific', 110, 170);
    } else if (id === 'italy') {
      backdrop(c, 18, 54, 184, 248, '#e8dcc8', '#c8b898');
      rect(c, '#b8987a', 18, 250, 184, 52);
      rect(c, '#d8c0a0', 50, 170, 90, 80); poly(c, [44, 170, 95, 140, 146, 170], '#a84a3a');
      wellhead(c, 162, 250, 1);
      for (i = 0; i < 3; i++) rect(c, '#5a4a3a', 62 + i * 26, 196, 14, 22);
      steam(c, 162, 218, 5, 0.6, 1);
      txt(c, '1904', 95, 112, '#5a3a24', 20);
      tag(c, 'steam from the ground', 110, 278);
    }
    c.restore();
  }
  function txt(c, s, x, y, col, size) {
    c.font = '800 ' + (size || 15) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col; c.fillText(s, x, y);
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#14202a';
  var IX = { hyd: 238, win: 284, sol: 330, geo: 376 }, IY = 86;
  var WX = { hyd: 222, win: 310, sol: 222, geo: 310 }, WY = { hyd: 140, win: 140, sol: 206, geo: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var tt = lit ? t : 0;
    if (k === 'hyd') {
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      rect(c, WATER, x, y + 14, 34, 48); rect(c, '#b8b0a0', x + 30, y + 10, 12, 52);
      rect(c, '#d8d0c0', x + 48, y + 34, 30, 28);
      wheel(c, x + 63, y + 48, 9, tt * 4);
      if (lit) { nib(c, 'rgba(255,255,255,0.8)', 2); var p = (t * 1.5) % 1; sline(c, x + 36, y + 40, x + 36 + p * 12, y + 44); }
    } else if (k === 'win') {
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      rect(c, HILL, x, y + 54, WW, 8);
      turbine(c, x + 30, y + 58, 38, -0.5 + tt * 2.2);
      turbine(c, x + 64, y + 58, 28, 0.6 + tt * 2.6);
    } else if (k === 'sol') {
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      sun(c, x + 68, y + 14, 7, tt);
      panel(c, x + 30, y + 40, 40, lit ? 0.4 + 0.4 * Math.sin(t * 3) : 0);
    } else {
      backdrop(c, x, y, WW, WH, SKY0, SKY1);
      var g = c.createLinearGradient(0, y + 40, 0, y + WH); g.addColorStop(0, '#8a6a4a'); g.addColorStop(1, '#c8401a');
      c.fillStyle = g; c.fillRect(x, y + 40, WW, 22);
      rect(c, '#d8d0c0', x + 14, y + 22, 30, 18); wellhead(c, x + 60, y + 40, 0.45);
      steam(c, x + 60, y + 24, 3, tt, 0.4);
    }
    c.restore();
  }
  var SAY = { hyd: 'falling water turns it', win: 'the wind turns it', sol: 'sunlight makes it', geo: 'heat from deep down' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-powersources', BG, 0.6, function (e2) {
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

  /* the key at the side: a little sign for each */
  function sign(c, k, x, y) {
    c.fillStyle = SKY1; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'hyd') { c.fillStyle = WATER; c.beginPath(); c.moveTo(x, y - 10); c.quadraticCurveTo(x + 9, y + 2, x, y + 10); c.quadraticCurveTo(x - 9, y + 2, x, y - 10); c.fill(); }
    else if (k === 'win') turbine(c, x, y + 14, 16, -0.5);
    else if (k === 'sol') sun(c, x, y, 5, 0);
    else { c.fillStyle = '#c8401a'; c.fillRect(x - 14, y + 2, 28, 14); steam(c, x, y + 2, 3, 0.2, 0.35); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which power is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.PowerSources = GG.dr.kit('powersources', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'powersources', pre: 'yz', per: PER_DAY, order: order, qs: QS, facts: GG.POWERSOURCES_FACTS, next: 'nextCard',
    intro: 'Here are four ways to make electricity without burning anything.',
    q: 'Which power is it?',
    run: 'Off to find out\u2026', more: 'And a question about making electricity:',
    at: 'the power board'
  });
  GG.tableBase(SET, { label: ['POWER', 'power board'], prompt: ['Tap to look at four kinds of power', 'Tap to look at today\u2019s power cards'], spot: [280, -1180, 300, 14, true, 2], key: 'powersources', pre: 'yz', hint: 'Near here there is a power board. Is each card about hydropower, wind power, solar power or geothermal power?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a wind turbine on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = SKY1; c.fillRect(-18, -46, 36, 30);
      turbine(c, -2, -17, 22, -0.5);
    }], draw: ['yz-stage', GG.dr.scene(SET, 'screen-powersources', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
