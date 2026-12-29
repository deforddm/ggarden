/* Guin's Garden - v1.408: Spinning top, yo-yo, diabolo or gyroscope?

   A spinning things board, four toys and tools that keep going by
   spinning: on the left of the card, a picture of something about one of
   them: the spinning top (a toy with a squat round body that tapers to a
   point, which balances on its tip because of the gyroscopic effect; tops
   are among the oldest known toys, found by archaeologists on every
   inhabited continent, with clay ones about 5,000 years old from
   Mesopotamia; a well-thrown gasing can spin for two hours; small ones are
   set going by twirling their stems with the fingers), the yo-yo (an axle
   joined to two disks, with a string fastened round the axle; documented
   since 440 BC, with old ones of bronze and terracotta; its name probably
   comes from the Ilocano yoyo, from the Philippines; keeping it spinning
   at the end of its string is called sleeping), the diabolo (an axle with
   two cups or discs, spun on a string tied to two hand sticks; experts can
   throw it fifty or sixty feet up and catch it again; some whistle as
   they spin) or the gyroscope (a spinning wheel or disc whose axis is free
   to point any way; Foucault named it in 1852, from the Greek for circle
   and to see, in an experiment to see the Earth's rotation; used in
   smartphones, ships, aircraft, spacecraft and the Hubble Space
   Telescope); on the right, four little windows, where the card's one
   lights up in gold and comes to life: a top spins on its tip, a yo-yo
   runs down its string, sleeps and climbs back, a diabolo is tossed up
   from its string and caught again, and a gyroscope spins on a stand
   while its axis turns slowly round. Each day three cards come up, one at
   a time, out of twelve, and she says which it is. The forces boards have
   friction, springs, levers and pendulums, but none on spinning things.
   Checked (December 2026):
   - Wikipedia, Spinning top: a toy with a squat round body that tapers to
     a point at the bottom; it balances on its tip because of the
     gyroscopic effect; tops are the oldest known toys, found by
     archaeologists on every inhabited continent, and clay tops in
     Mesopotamia go back about 5,000 years; small tops with short stems are
     set going by twirling the stem with the fingers, others by pulling a
     string coiled round them; friction slowly takes away their spin, until
     they tip over and roll on their side; a well-thrown gasing can spin
     for two hours; tops from the Murray Islands could spin for almost 30
     minutes.
   - Wikipedia, Yo-yo: an axle connected to two disks, with a string
     fastened round the axle; documented since 440 BC, with surviving
     examples of bronze and terracotta, though most were likely wood; the
     word probably comes from the Ilocano yoyo, from the Philippines; in
     1928 Pedro Flores opened the Yo-yo Manufacturing Company in Santa
     Barbara, California; keeping it spinning at the end of its uncoiled
     string is called sleeping; the string winds up the other way as it
     comes back.
   - Wikipedia, Diabolo: a juggling or circus prop, an axle with two cups
     or discs, spun on a string attached to two hand sticks; it comes from
     the Chinese yo-yo; a fast-spinning one can make a shrill whistle; it
     is tossed in the air and caught, and experts can throw it fifty or
     sixty feet up and catch it again with little effort; its name may come
     from the Greek for throw across.
   - Wikipedia, Gyroscope: a device for measuring or keeping orientation, a
     spinning wheel or disc whose axis is free to take any orientation by
     itself; in 1852 Foucault used one to show the Earth's rotation and
     gave it its name, from the Greek skopeein, to see, and gyros, circle;
     used in inertial navigation, as in the Hubble Space Telescope, in
     ships, aircraft and spacecraft, and, as tiny MEMS gyroscopes, in
     smartphones; Johann Bohnenberger of Germany wrote about one of the
     first in 1817.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.spintoys = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(42,62,58,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 10095;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'top', name: 'Spinning top', short: 'Spinning top', secret: 'Spins on its tip' },
    { id: 'yoy', name: 'Yo-yo', short: 'Yo-yo', secret: 'Climbs its own string' },
    { id: 'dia', name: 'Diabolo', short: 'Diabolo', secret: 'Two cups, one axle' },
    { id: 'gyr', name: 'Gyroscope', short: 'Gyroscope', secret: 'A wheel in rings' }
  ];
  var CARDS = [
    { id: 'oldest', k: 'top', name: 'The oldest toys', ask: 'Archaeologists have found them on every inhabited continent, and they are the oldest known toys.',
      says: 'Spinning top! Clay ones from Mesopotamia are about 5,000 years old.' },
    { id: 'hours2', k: 'top', name: 'Two hours', ask: 'A well-thrown gasing, one kind of it, can keep going for two hours.',
      says: 'Spinning top! Friction slowly slows it, until it tips over.' },
    { id: 'twirl', k: 'top', name: 'Twirled by fingers', ask: 'Small ones with short stems are set going by twirling the stem with your fingers.',
      says: 'Spinning top! Bigger ones are set going by pulling a string.' },
    { id: 'bc440', k: 'yoy', name: 'Since 440 BC', ask: 'It has been played with since at least 440 BC, and old ones made of bronze and fired clay still exist.',
      says: 'Yo-yo! Most old ones were probably made of wood.' },
    { id: 'ilocano', k: 'yoy', name: 'An Ilocano word', ask: 'Its name probably comes from a word in Ilocano, a language of the Philippines.',
      says: 'Yo-yo! In 1928 Pedro Flores started a company making them in California.' },
    { id: 'sleep', k: 'yoy', name: 'Sleeping', ask: 'When it keeps spinning at the very bottom of its string, without climbing back up, it is said to be sleeping.',
      says: 'Yo-yo! A little tug sends it winding back up again.' },
    { id: 'sticks', k: 'dia', name: 'Two hand sticks', ask: 'It is spun on a string tied between two hand sticks.',
      says: 'Diabolo! It is an axle with a cup or disc at each end.' },
    { id: 'thrown', k: 'dia', name: 'Thrown up high', ask: 'Experts can throw it fifty or sixty feet into the air, and catch it again on the string.',
      says: 'Diabolo! Its name may come from Greek words for throw across.' },
    { id: 'whistle', k: 'dia', name: 'A whistle', ask: 'Some kinds make a shrill whistle as they spin very fast.',
      says: 'Diabolo! It grew from a spinning toy from China.' },
    { id: 'n1852', k: 'gyr', name: 'Named in 1852', ask: 'In 1852 Foucault named it, from Greek words for circle and to see, in an experiment to see the Earth turn.',
      says: 'Gyroscope! Its spinning wheel can point any way it likes.' },
    { id: 'phones', k: 'gyr', name: 'In smartphones', ask: 'Tiny ones inside smartphones help them tell which way they are turned.',
      says: 'Gyroscope! It measures which way something faces, and how fast it turns.' },
    { id: 'hubble', k: 'gyr', name: 'On Hubble', ask: 'They help the Hubble Space Telescope keep track of which way it is pointing.',
      says: 'Gyroscope! Ships and aircraft use them to find their way too.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'clayq', q: 'Where have clay spinning tops about 5,000 years old been found?',
      opts: ['Mesopotamia', 'Greenland', 'Under the sea'], right: 0,
      why: 'Archaeologists have found clay spinning tops in Mesopotamia that are about 5,000 years old.' },
    { id: 'gasq', q: 'How long can a well-thrown gasing, a kind of top, keep spinning?',
      opts: ['Two hours', 'Two seconds', 'Two years'], right: 0,
      why: 'A well-thrown gasing can spin for two hours.' },
    { id: 'sleepq', q: 'What is it called when a yo-yo keeps spinning at the bottom of its string?',
      opts: ['Sleeping', 'Daydreaming', 'Skipping'], right: 0,
      why: 'Keeping a yo-yo spinning at the end of its string is called sleeping.' },
    { id: 'ageq', q: 'Since at least when have people played with yo-yos?',
      opts: ['440 BC', 'AD 1990', 'Last year'], right: 0,
      why: 'Yo-yos have been played with since at least 440 BC.' },
    { id: 'diaq', q: 'What is a diabolo spun on?',
      opts: ['A string between two sticks', 'A table', 'A pencil point'], right: 0,
      why: 'A diabolo is spun on a string tied between two hand sticks.' },
    { id: 'throwq', q: 'How high can experts throw a diabolo and still catch it?',
      opts: ['Fifty or sixty feet', 'One inch', 'A mile'], right: 0,
      why: 'Experts can throw a diabolo fifty or sixty feet into the air and catch it again.' },
    { id: 'foucq', q: 'What did Foucault use a gyroscope to show in 1852?',
      opts: ['That the Earth turns', 'That the Moon is round', 'That light is fast'], right: 0,
      why: 'In 1852 Foucault used a gyroscope in an experiment to see the Earth turn.' },
    { id: 'phoneq', q: 'What do tiny gyroscopes in smartphones help them tell?',
      opts: ['Which way they are turned', 'What time it is in Japan', 'How old you are'], right: 0,
      why: 'Tiny gyroscopes in smartphones help them tell which way they are turned.' }
  ];
  GG.SPINTOYS_FACTS = [
    'A spinning top balances on its tip because of the gyroscopic effect.',
    'Some tops are set spinning by pulling hard on a string coiled tightly round them.',
    'Friction slowly takes away a top\u2019s spin, until it tips over and rolls on its side.',
    'Some spinning tops from the Murray Islands in Australia could spin for almost 30 minutes.',
    'A yo-yo is an axle joined to two disks, with a string fastened round the axle.',
    'As a yo-yo climbs back up, its string winds up the other way.',
    'In 1928 Pedro Flores opened the Yo-yo Manufacturing Company in Santa Barbara, California.',
    'A diabolo is an axle with two cups or discs, spun on a string tied to two hand sticks.',
    'A diabolo can be tossed into the air and caught again on its string.',
    'A gyroscope is a spinning wheel whose axis is free to point any way.',
    'Gyroscopes help ships, aircraft and spacecraft find their way.',
    'Johann Bohnenberger of Germany wrote about one of the first gyroscopes in 1817.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var TOPA = '#e05a4a', TOPB = '#f4c040', TOPC = '#4a8ad8', WOOD = '#c89a5a', WOODD = '#9a6a3a', YOA = '#3a9a6a', YOB = '#2a7a50', DIAA = '#4a8ad8', DIAB = '#2a5aa8', STR = '#f4f0e0', STRD = '#8a8070', RING = '#c8ccd4', RINGD = '#8a8e98', DISC = '#d8b048', DISCD = '#a88428', SKIN = '#e0a882';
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
  /* a spinning top standing on its tip at (x,y), s big, its stripes turned by spin (0 to 1), leaning by lean */
  function top(c, x, y, s, spin, lean, cols) {
    cols = cols || [TOPA, TOPB, TOPC];
    c.save(); c.translate(x, y); c.rotate(lean || 0);
    var body = function () { c.beginPath(); c.moveTo(0, 0); c.lineTo(-20 * s, -18 * s); c.quadraticCurveTo(-21 * s, -30 * s, 0, -31 * s); c.quadraticCurveTo(21 * s, -30 * s, 20 * s, -18 * s); c.closePath(); };
    c.save(); body(); c.clip();
    c.fillStyle = cols[0]; c.fillRect(-22 * s, -32 * s, 44 * s, 33 * s);
    var ph = ((spin || 0) % 1 + 1) % 1;
    for (var i = -3; i <= 3; i++) {
      var u = (i + ph) / 3.2, xx = Math.sin(u * Math.PI / 2) * 21 * s, w = Math.max(0.8, Math.cos(u * Math.PI / 2) * 5.5 * s);
      if (Math.abs(u) > 1) continue;
      c.fillStyle = cols[(i + 30) % 2 ? 1 : 2]; c.fillRect(xx - w / 2, -32 * s, w, 33 * s);
    }
    c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, -8 * s, -24 * s, 5 * s, 3 * s, -0.4);
    c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(-22 * s, -18 * s, 44 * s, 18 * s);
    c.restore();
    c.fillStyle = WOODD; c.fillRect(-2 * s, -38 * s, 4 * s, 8 * s); c.fillStyle = WOOD; c.fillRect(-2 * s, -38 * s, 2 * s, 8 * s);
    c.fillStyle = '#5a5a62'; circ(c, 0, -0.5 * s, 1.2 * s);
    c.restore();
  }
  /* a yo-yo seen face on, its middle at (x,y), r round; its spokes turned by spin */
  function yoyo(c, x, y, r, spin, cols) {
    cols = cols || [YOA, YOB];
    c.fillStyle = cols[1]; circ(c, x, y, r);
    c.fillStyle = cols[0]; circ(c, x - r * 0.06, y - r * 0.06, r * 0.9);
    c.fillStyle = 'rgba(255,255,255,0.85)'; circ(c, x, y, r * 0.34);
    nib(c, cols[1], Math.max(1, r * 0.1));
    var a0 = (spin || 0) * TAU;
    for (var i = 0; i < 3; i++) { var a = a0 + i * TAU / 3; sline(c, x + Math.cos(a) * r * 0.36, y + Math.sin(a) * r * 0.36, x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82); }
    c.fillStyle = cols[1]; circ(c, x, y, r * 0.12);
    c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, x - r * 0.4, y - r * 0.45, r * 0.25, r * 0.13, -0.6);
  }
  /* a diabolo lying across, its middle at (x,y), s big: two cups joined at their tips; its bands turned by spin */
  function diabolo(c, x, y, s, spin) {
    [-1, 1].forEach(function (d) {
      c.fillStyle = DIAB; poly(c, [[x + d * 2 * s, y - 2.5 * s], [x + d * 16 * s, y - 13 * s], [x + d * 16 * s, y + 13 * s], [x + d * 2 * s, y + 2.5 * s]]); c.fill();
      c.fillStyle = DIAA; poly(c, [[x + d * 2 * s, y - 2.5 * s], [x + d * 16 * s, y - 13 * s], [x + d * 16 * s, y + 4 * s], [x + d * 2 * s, y + 0.5 * s]]); c.fill();
      c.fillStyle = '#e8eef8'; ell(c, x + d * 16 * s, y, 3.4 * s, 13 * s);
      c.fillStyle = '#1e3a70'; ell(c, x + d * 16.4 * s, y, 2.4 * s, 11 * s);
      c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.moveTo(x + d * 4 * s, y - 2.2 * s); c.lineTo(x + d * 15 * s, y - 11 * s); c.lineTo(x + d * 15 * s, y - 8 * s); c.lineTo(x + d * 4 * s, y - 0.8 * s); c.fill();
      var ph = ((spin || 0) % 1 + 1) % 1;
      c.fillStyle = 'rgba(255,255,255,0.7)';
      for (var k = 0; k < 2; k++) { var v = ((ph + k / 2) % 1) * 2 - 1, yy = y + v * 10 * s, xx = x + d * (4 + 11 * Math.abs(v)) * s; if (Math.abs(v) < 0.95) ell(c, x + d * 12 * s, y + v * 8 * s, 1.2 * s, 1.8 * s); }
    });
    c.fillStyle = '#5a5a62'; ell(c, x, y, 2.4 * s, 2.6 * s);
  }
  /* two hand sticks, their tips at (x0,y0) and (x1,y1), with the string between them dipping down to (mx,my) */
  function sticks(c, x0, y0, x1, y1, mx, my, L) {
    nib(c, STR, 1.4); c.beginPath(); c.moveTo(x0, y0); c.lineTo(mx, my); c.lineTo(x1, y1); c.stroke();
    nib(c, '#7a4a2a', 4); sline(c, x0, y0, x0 - L * 0.5, y0 + L * 0.86); sline(c, x1, y1, x1 + L * 0.5, y1 + L * 0.86);
    nib(c, '#c8784a', 2); sline(c, x0, y0, x0 - L * 0.5, y0 + L * 0.86); sline(c, x1, y1, x1 + L * 0.5, y1 + L * 0.86);
  }
  /* a gyroscope standing on a little stand at (x,y): its ring r round; its axle turned round to angle pa, its wheel spun by spin */
  function gyro(c, x, y, r, pa, spin) {
    var cx = x, cy = y - r - 6, ca = Math.cos(pa || 0), tilt = 0.5;
    /* the stand */
    nib(c, '#6a6e78', 2.4); sline(c, x, y, x, cy + r * 0.2); c.fillStyle = '#6a6e78'; ell(c, x, y + 1, r * 0.6, r * 0.16);
    /* the outer ring, seen from the side as the axle turns round */
    nib(c, RINGD, Math.max(1.4, r * 0.1)); c.beginPath(); c.ellipse(cx, cy, Math.max(1, r * Math.abs(ca)), r, 0, 0, TAU); c.stroke();
    /* the wheel inside, its face seen more or less as it turns */
    var sa = Math.sin(pa || 0);
    c.fillStyle = DISCD; ell(c, cx, cy, Math.max(1.2, r * 0.82 * Math.abs(sa)), r * 0.82);
    c.fillStyle = DISC; ell(c, cx - r * 0.06 * sa, cy, Math.max(1, r * 0.72 * Math.abs(sa)), r * 0.72);
    nib(c, 'rgba(120,90,20,0.8)', 1); var a0 = (spin || 0) * TAU; for (var i = 0; i < 4; i++) { var a = a0 + i * Math.PI / 2; sline(c, cx, cy, cx + Math.cos(a) * r * 0.7 * Math.abs(sa), cy + Math.sin(a) * r * 0.7); }
    /* the axle, through the middle */
    nib(c, '#4a4a52', Math.max(1.2, r * 0.08)); sline(c, cx - ca * r * 1.15, cy, cx + ca * r * 1.15, cy);
    nib(c, RING, Math.max(1, r * 0.06)); c.beginPath(); c.ellipse(cx, cy, Math.max(1, r * Math.abs(ca)), r, 0, Math.PI * 1.1, Math.PI * 1.5); c.stroke();
  }
  function grain(c, y, col) { c.fillStyle = col; c.fillRect(18, y, 184, 302 - y); c.fillStyle = 'rgba(0,0,0,0.06)'; for (var i = 0; i < 6; i++) c.fillRect(18, y + 6 + i * 9, 184, 1.5); }
  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'oldest') {
      backdrop(c, 18, 54, 184, 248, '#f0e0c0', '#e0c89a');
      /* layers of ground, and an old clay top in them */
      c.fillStyle = '#b88a5a'; c.fillRect(18, 150, 184, 152); c.fillStyle = '#9a6e44'; c.fillRect(18, 200, 184, 102); c.fillStyle = '#7a5434'; c.fillRect(18, 250, 184, 52);
      top(c, 112, 240, 1.6, 0.2, 0.3, ['#b8643a', '#d08a58', '#a85430']);
      box(c, '5,000 years', 110, 96, 124);
      tag(c, 'the oldest toys', 110, 282);
    } else if (id === 'hours2') {
      backdrop(c, 18, 54, 184, 248, '#d8e8f4', '#c0d4e8');
      grain(c, 236, '#c8a070');
      /* a clock, and a top spinning in front of it */
      c.fillStyle = '#ffffff'; circ(c, 150, 112, 34); nib(c, '#5a6a7a', 3); c.beginPath(); c.arc(150, 112, 34, 0, TAU); c.stroke();
      nib(c, '#5a6a7a', 2); for (var h = 0; h < 12; h++) { var a = h * TAU / 12; sline(c, 150 + Math.cos(a) * 28, 112 + Math.sin(a) * 28, 150 + Math.cos(a) * 31, 112 + Math.sin(a) * 31); }
      nib(c, INK, 3); sline(c, 150, 112, 150 + Math.cos(-Math.PI / 2 + TAU * 2 / 12) * 18, 112 + Math.sin(-Math.PI / 2 + TAU * 2 / 12) * 18); sline(c, 150, 112, 150, 86);
      top(c, 80, 238, 1.8, 0.3, 0);
      nib(c, 'rgba(60,80,110,0.5)', 2); c.beginPath(); c.ellipse(80, 196, 44, 10, 0, 0.2, Math.PI - 0.2); c.stroke();
      box(c, '2 hours', 72, 92, 86);
      tag(c, 'two hours', 110, 282);
    } else if (id === 'twirl') {
      backdrop(c, 18, 54, 184, 248, '#e8dcf0', '#d4c4e4');
      grain(c, 240, '#c8a070');
      top(c, 110, 238, 2.6, 0.15, 0);
      /* finger and thumb on the stem, and the way they twirl it */
      c.fillStyle = SKIN; ell(c, 80, 140, 28, 10, 0.12); ell(c, 140, 140, 28, 10, -0.12);
      c.fillStyle = '#f4d4c0'; ell(c, 100, 141, 6, 5, 0.12); ell(c, 120, 141, 6, 5, -0.12);
      nib(c, '#7a4ac0', 3); c.beginPath(); c.ellipse(110, 150, 38, 9, 0, 0.3, Math.PI - 0.3); c.stroke();
      c.fillStyle = '#7a4ac0'; poly(c, [[76, 150], [84, 158], [86, 148]]); c.fill();
      tag(c, 'twirled by fingers', 110, 282);
    } else if (id === 'bc440') {
      backdrop(c, 18, 54, 184, 248, '#f0e4cc', '#e0d0b0');
      yoyo(c, 110, 176, 58, 0.05, ['#c8743a', '#9a5428']);
      /* a pattern painted round its face */
      nib(c, '#2e2418', 3); for (var k = 0; k < 16; k++) { var b = k * TAU / 16, r0 = 44; sline(c, 110 + Math.cos(b) * r0, 176 + Math.sin(b) * r0, 110 + Math.cos(b + 0.2) * r0, 176 + Math.sin(b + 0.2) * r0); }
      box(c, '440 BC', 110, 86, 90);
      tag(c, 'since 440 BC', 110, 282);
    } else if (id === 'ilocano') {
      backdrop(c, 18, 54, 184, 248, '#7ac0e8', '#4a98d0');
      /* many green islands in a blue sea */
      c.fillStyle = '#5aa04a';
      [[70, 210, 22, 30, 0.3], [104, 250, 14, 10, -0.4], [128, 230, 9, 14, 0.2], [150, 264, 24, 16, -0.3], [92, 280, 8, 6, 0], [168, 226, 6, 10, 0.5], [60, 262, 7, 5, 0.2]].forEach(function (I) { ell(c, I[0], I[1], I[2], I[3], I[4]); });
      nib(c, STR, 1.6); sline(c, 150, 54, 150, 126);
      yoyo(c, 150, 140, 18, 0.3);
      tag(c, 'an Ilocano word', 110, 282);
    } else if (id === 'sleep') {
      backdrop(c, 18, 54, 184, 248, '#2a3458', '#4a4a7a');
      nib(c, STR, 1.8); sline(c, 100, 54, 100, 210);
      yoyo(c, 100, 226, 26, 0.12);
      nib(c, 'rgba(255,255,255,0.6)', 2); c.beginPath(); c.arc(100, 226, 34, -0.6, 0.6); c.stroke(); c.beginPath(); c.arc(100, 226, 34, Math.PI - 0.6, Math.PI + 0.6); c.stroke();
      words(c, 'z', 146, 178, 22, '#f4e8b0'); words(c, 'z', 162, 156, 26, '#f4e8b0'); words(c, 'z', 180, 130, 30, '#f4e8b0');
      tag(c, 'sleeping', 110, 282);
    } else if (id === 'sticks') {
      backdrop(c, 18, 54, 184, 248, '#f4e0e8', '#e4c8d8');
      sticks(c, 48, 120, 172, 120, 110, 186, 110);
      diabolo(c, 110, 176, 2.6, 0.2);
      tag(c, 'two hand sticks', 110, 282);
    } else if (id === 'thrown') {
      backdrop(c, 18, 54, 184, 248, '#8ac8f0', '#d0e8f8');
      c.fillStyle = '#ffffff'; ell(c, 60, 96, 22, 8); ell(c, 76, 90, 14, 8);
      nib(c, 'rgba(60,80,120,0.5)', 2); c.setLineDash([5, 6]); c.beginPath(); c.moveTo(110, 238); c.quadraticCurveTo(120, 40, 148, 104); c.stroke(); c.setLineDash([]);
      diabolo(c, 148, 104, 1.4, 0.4);
      sticks(c, 56, 238, 164, 238, 110, 262, 80);
      tag(c, 'thrown up high', 110, 282);
    } else if (id === 'whistle') {
      backdrop(c, 18, 54, 184, 248, '#e8e4f8', '#d0c8ec');
      sticks(c, 40, 130, 180, 130, 110, 196, 110);
      diabolo(c, 110, 186, 2.4, 0.6);
      nib(c, '#7a4ac0', 2.4); for (var w = 0; w < 3; w++) { c.beginPath(); c.arc(110, 186, 56 + w * 12, -2.1, -1.0); c.stroke(); }
      tag(c, 'a whistle', 110, 282);
    } else if (id === 'n1852') {
      backdrop(c, 18, 54, 184, 248, '#1e2848', '#3a4a7a');
      c.fillStyle = '#ffffff'; for (var st = 0; st < 14; st++) circ(c, 26 + (st * 41) % 170, 62 + (st * 29) % 90, 1.2);
      /* the Earth, turning, and a gyroscope beside it */
      c.fillStyle = '#3a7ac8'; circ(c, 70, 190, 40); c.fillStyle = '#5aa04a'; ell(c, 58, 176, 14, 18, 0.4); ell(c, 88, 206, 12, 10, -0.3);
      nib(c, '#f4e8b0', 2.4); c.beginPath(); c.ellipse(70, 190, 52, 12, -0.2, 0.3, Math.PI - 0.3); c.stroke();
      gyro(c, 158, 250, 28, 0.9, 0.1);
      box(c, '1852', 110, 92, 70);
      tag(c, 'named in 1852', 110, 282);
    } else if (id === 'phones') {
      backdrop(c, 18, 54, 184, 248, '#d8f0e8', '#b8e0d0');
      c.save(); c.translate(110, 172); c.rotate(-0.35);
      c.fillStyle = '#2e3440'; GG.roundRect(c, -38, -72, 76, 144, 12); c.fill();
      c.fillStyle = '#a8d8f0'; c.fillRect(-32, -60, 64, 120);
      gyro(c, 0, 30, 20, 0.8, 0.2);
      c.restore();
      nib(c, '#2a8a6a', 3); c.beginPath(); c.arc(110, 172, 92, -2.6, -1.9); c.stroke(); c.fillStyle = '#2a8a6a'; poly(c, [[80, 84], [90, 92], [76, 96]]); c.fill();
      tag(c, 'in smartphones', 110, 282);
    } else if (id === 'hubble') {
      backdrop(c, 18, 54, 184, 248, '#0e1430', '#1e2a50');
      c.fillStyle = '#ffffff'; for (var s2 = 0; s2 < 22; s2++) circ(c, 24 + (s2 * 37) % 176, 60 + (s2 * 53) % 200, s2 % 4 ? 1 : 1.8);
      /* the telescope: a long silver tube with its two solar panels */
      c.save(); c.translate(112, 168); c.rotate(-0.3);
      c.fillStyle = '#4a5aa0'; c.fillRect(-26, -62, 16, 50); c.fillRect(-26, 12, 16, 50);
      nib(c, '#8a9ad0', 1); for (var p = 0; p < 6; p++) { sline(c, -26, -58 + p * 8, -10, -58 + p * 8); sline(c, -26, 16 + p * 8, -10, 16 + p * 8); }
      c.fillStyle = '#c8ccd4'; c.fillRect(-60, -16, 110, 32); c.fillStyle = '#e8ecf0'; c.fillRect(-60, -16, 110, 10);
      c.fillStyle = '#2e3440'; ell(c, 52, 0, 5, 16);
      c.restore();
      gyro(c, 168, 262, 14, 0.8, 0.3);
      tag(c, 'on Hubble', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#2a3e3a';
  var IX = { top: 238, yoy: 284, dia: 330, gyr: 376 }, IY = 86;
  var WX = { top: 222, yoy: 310, dia: 222, gyr: 310 }, WY = { top: 140, yoy: 140, dia: 206, gyr: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far down its string the yo-yo is (0 at the top to 1 at the bottom), f of the way through its go: down, sleeping, back up */
  function yoDrop(f) { f = clamp(+f || 0, 0, 1); return f < 0.3 ? ease(f / 0.3) : f < 0.65 ? 1 : 1 - ease((f - 0.65) / 0.35); }
  /* how high the diabolo is above its string, f of the way through its go */
  function diaUp(f) { f = clamp(+f || 0, 0, 1); if (f < 0.25 || f > 0.85) return 0; var g = (f - 0.25) / 0.6; return 4 * g * (1 - g); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    var f = lit ? beat(t) : 0, tt = lit ? (+t || 0) : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'top') {
      /* a top spins on its tip, wobbling a little near the end */
      backdrop(c, x, y, WW, WH, '#d8e8f4', '#c0d4e8');
      c.fillStyle = '#c8a070'; c.fillRect(x, y + 52, WW, 10);
      var lean = lit && f > 0.7 ? Math.sin(tt * 9) * 0.12 * (f - 0.7) / 0.3 : 0;
      top(c, x + 42, y + 52, 1.05, tt * 3, lean);
    } else if (k === 'yoy') {
      /* a yo-yo runs down its string, sleeps at the bottom and climbs back */
      backdrop(c, x, y, WW, WH, '#e8f4e0', '#cce4c0');
      var dy = yoDrop(f), yy = y + 12 + dy * 36;
      nib(c, STRD, 1.2); sline(c, x + 42, y, x + 42, yy);
      yoyo(c, x + 42, yy, 9, tt * 2);
      if (lit && f > 0.3 && f < 0.65) { nib(c, 'rgba(40,100,60,0.5)', 1.2); c.beginPath(); c.arc(x + 42, yy, 13, -0.6, 0.6); c.stroke(); c.beginPath(); c.arc(x + 42, yy, 13, Math.PI - 0.6, Math.PI + 0.6); c.stroke(); }
    } else if (k === 'dia') {
      /* a diabolo is tossed up from its string and caught again */
      backdrop(c, x, y, WW, WH, '#f4e0e8', '#e4c8d8');
      var up = diaUp(f), dyy = y + 48 - up * 38;
      sticks(c, x + 10, y + 42, x + 74, y + 42, x + 42, up > 0.05 ? y + 44 : y + 52, 24);
      diabolo(c, x + 42, dyy, 0.7, tt * 3);
    } else {
      /* a gyroscope spins on its stand while its axle turns slowly round */
      backdrop(c, x, y, WW, WH, '#1e2848', '#3a4a7a');
      gyro(c, x + 42, y + 58, 17, 0.6 + f * TAU, tt * 4);
    }
    c.restore();
  }
  var SAY = { top: 'spinning upright', yoy: 'climbing back up', dia: 'tossed and caught', gyr: 'turning slowly round' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-spintoys', BG, 0.6, function (e2) {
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
    c.fillStyle = k === 'top' ? '#d8e8f4' : k === 'yoy' ? '#e8f4e0' : k === 'dia' ? '#f4e0e8' : '#3a4a7a'; c.fillRect(x - 15, y - 15, 30, 30);
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (k === 'top') top(c, x, y + 12, 0.62, 0.2, 0);
    else if (k === 'yoy') { nib(c, STRD, 1.2); sline(c, x, y - 15, x, y); yoyo(c, x, y + 3, 9, 0.1); }
    else if (k === 'dia') diabolo(c, x, y, 0.7, 0.2);
    else gyro(c, x, y + 14, 10, 0.8, 0.1);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.SpinToys = GG.dr.kit('spintoys', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.yoDrop = yoDrop; SET.diaUp = diaUp;
  GG.pickTable(SET, {
    key: 'spintoys', pre: 'vr', per: PER_DAY, order: order, qs: QS, facts: GG.SPINTOYS_FACTS, next: 'nextCard',
    intro: 'The spinning top, the yo-yo, the diabolo and the gyroscope all keep going by spinning.',
    q: 'Which spinning thing is it?',
    run: 'Off to find out\u2026', more: 'And a question about spinning things:',
    at: 'the spinning things board'
  });
  GG.tableBase(SET, { label: ['SPINNING THINGS', 'spinning things board'], prompt: ['Tap to look at spinning things', 'Tap to look at today\u2019s spinning cards'], spot: [335, 300, -1180, 14, true, 2], key: 'spintoys', pre: 'vr', hint: 'Near here there is a spinning things board. Is each card about a spinning top, a yo-yo, a diabolo or a gyroscope?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a spinning top on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#d8e8f4'; c.fillRect(-15, -47, 30, 28);
      c.lineCap = 'round'; c.lineJoin = 'round';
      top(c, 0, -21, 0.62, 0.2, 0);
    }], draw: ['vr-stage', GG.dr.scene(SET, 'screen-spintoys', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
