/* Guin's Garden - v1.319: Sundial, water clock, hourglass or pendulum?

   An old clocks board: on the left of the card, a picture about one of
   four ways of telling the time from before watches, like an obelisk's
   shadow, a water clock found in a pharaoh's tomb or a sandglass that
   hung from a ship's beam; on the right, four windows, one for each
   clock at work, where the card's one lights up in gold. Each day three
   cards come up, one at a time, out of twelve, and she says which the
   card is about: a sundial, a water clock, an hourglass or a pendulum
   clock. The time board has an hourglass and the pendulum table a swing,
   but no table tells the old clocks apart.
   Every fact was checked (December 2026):
   - NIST, "A walk through time: early clocks": obelisks were built as
     early as 3500 BCE, and their shadows split the day into morning and
     afternoon; a shadow clock you could carry came into use around 1500
     BCE, splitting a sunny day into 10 parts plus two twilight hours; by
     30 BCE Vitruvius could describe 13 sundial styles in use in Greece,
     Asia Minor and Italy; one of the oldest water clocks was found in the
     tomb of the pharaoh Amenhotep I, buried around 1500 BCE; in some,
     water dripped from a small hole near the bottom and marks inside
     showed the hours as the level reached them; the Greeks began using
     them about 325 BCE and called them clepsydras, water thieves; some
     made between 100 BCE and 500 CE rang bells and gongs, or opened
     little doors and windows to show figures.
   - NIST, "A walk through time: the mechanical clock" (as early as 1582
     Galileo studied the pendulum; Christiaan Huygens, a Dutch scientist,
     made the first pendulum clock, out by less than 1 minute a day, and
     later by less than 10 seconds a day). NIST gives 1656 for it and
     another source 1657, so the cards say the 1650s, as the pendulum
     table does.
   - Royal Museums Greenwich, collections: a sandglass of about 1700 that
     ran for four hours, the length of an ordinary naval watch; a
     60-minute ship's glass of about 1630, made to hang from a beam where
     the ship's motion would upset it less; an 18th-century glass whose
     centre joint is bound with twine and sealed with wax.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.oldclocks = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(20,24,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7425;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'sundial', name: 'Sundial', short: 'Sundial', secret: 'Uses a shadow' },
    { id: 'water', name: 'Water clock', short: 'Water clock', secret: 'Drips from a hole' },
    { id: 'sand', name: 'Hourglass', short: 'Hourglass', secret: 'Sand runs through' },
    { id: 'pendulum', name: 'Pendulum clock', short: 'Pendulum', secret: 'A swinging weight' }
  ];
  var CARDS = [
    { id: 'obelisk', k: 'sundial', name: 'Tall stone towers', ask: 'Egyptian obelisks, built as early as 3500 BCE, cast shadows that split the day into morning and afternoon.',
      says: 'Sundial! An obelisk\u2019s shadow worked like a sundial.' },
    { id: 'ten', k: 'sundial', name: '10 parts of daylight', ask: 'Around 1500 BCE, a small one you could carry split a sunny day into 10 parts, plus two twilight hours.',
      says: 'Sundial! A shadow clock of 1500 BCE split the day into 10 parts.' },
    { id: 'styles', k: 'sundial', name: '13 different styles', ask: 'By 30 BCE, the writer Vitruvius could describe 13 different styles of it in Greece, Asia Minor and Italy.',
      says: 'Sundial! Vitruvius described 13 styles of sundial.' },
    { id: 'tomb', k: 'water', name: 'In a pharaoh\u2019s tomb', ask: 'One of the oldest was found in the tomb of the pharaoh Amenhotep I, buried around 1500 BCE.',
      says: 'Water clock! One of the oldest water clocks was found in a pharaoh\u2019s tomb.' },
    { id: 'thief', k: 'water', name: 'The Greek name', ask: 'The Greeks, who began using them about 325 BCE, called them clepsydras, which means water thieves.',
      says: 'Water clock! The Greeks called water clocks clepsydras, water thieves.' },
    { id: 'bells', k: 'water', name: 'Bells and gongs', ask: 'Between 100 BCE and 500 CE, some fancy ones rang bells and gongs, or opened little doors to show figures.',
      says: 'Water clock! Some water clocks rang bells and gongs.' },
    { id: 'watch', k: 'sand', name: 'Four hours at sea', ask: 'On a ship around 1700, a big one ran for four hours, as long as a sailor\u2019s watch on duty.',
      says: 'Hourglass! A four-hour glass timed a watch at sea.' },
    { id: 'beam', k: 'sand', name: 'Hung from a beam', ask: 'A ship\u2019s one from about 1630 was made to hang from a beam, so the rolling ship would upset it less.',
      says: 'Hourglass! A ship\u2019s hourglass could hang from a beam.' },
    { id: 'wax', k: 'sand', name: 'Twine and wax', ask: 'Its two glass bulbs are joined in the middle, bound round with twine and sealed with wax.',
      says: 'Hourglass! An old hourglass was bound with twine and sealed with wax.' },
    { id: 'first', k: 'pendulum', name: 'Made in the 1650s', ask: 'Christiaan Huygens, a Dutch scientist, made the very first one in the 1650s.',
      says: 'Pendulum clock! Huygens made the first pendulum clock.' },
    { id: 'minute', k: 'pendulum', name: 'Under a minute a day', ask: 'His first one was out by less than 1 minute a day, and his later ones by less than 10 seconds.',
      says: 'Pendulum clock! Huygens\u2019s clocks were out by less than a minute a day.' },
    { id: 'galileo', k: 'pendulum', name: 'Studied in 1582', ask: 'Galileo was studying the idea behind it as early as 1582, long before the first one was made.',
      says: 'Pendulum clock! Galileo studied pendulums as early as 1582.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'obelisk', q: 'What did an Egyptian obelisk\u2019s shadow split the day into?',
      opts: ['Morning and afternoon', 'Seven parts', 'Hours and minutes'], right: 0,
      why: 'An obelisk\u2019s shadow split the day into morning and afternoon.' },
    { id: 'thief', q: 'What does clepsydra, the Greek name for a water clock, mean?',
      opts: ['Water thief', 'River dragon', 'Sun keeper'], right: 0,
      why: 'Clepsydra means water thief.' },
    { id: 'tomb', q: 'Where was one of the oldest water clocks found?',
      opts: ['In a pharaoh\u2019s tomb', 'At the bottom of a lake', 'On a mountain top'], right: 0,
      why: 'It was found in the tomb of the pharaoh Amenhotep I, buried around 1500 BCE.' },
    { id: 'watch', q: 'How long did a big ship\u2019s hourglass of about 1700 run for?',
      opts: ['Four hours', 'One minute', 'A whole week'], right: 0,
      why: 'It ran for four hours, the length of an ordinary watch at sea.' },
    { id: 'beam', q: 'Why was a ship\u2019s hourglass hung from a beam?',
      opts: ['So the rolling upset it less', 'To keep it dry', 'So the sand ran faster'], right: 0,
      why: 'Hung from a beam, it was upset less by the ship\u2019s rolling.' },
    { id: 'century', q: 'When was the first pendulum clock made?',
      opts: ['The 1600s', 'The 1200s', 'The 1900s'], right: 0,
      why: 'Christiaan Huygens made the first pendulum clock in the 1650s.' },
    { id: 'minute', q: 'How far out was Huygens\u2019s first pendulum clock each day?',
      opts: ['Less than 1 minute', 'About an hour', 'Half a day'], right: 0,
      why: 'It was out by less than 1 minute a day, and his later ones by less than 10 seconds.' },
    { id: 'styles', q: 'How many styles of sundial could Vitruvius describe by 30 BCE?',
      opts: ['13', '2', '500'], right: 0,
      why: 'By 30 BCE, Vitruvius could describe 13 different sundial styles.' }
  ];
  GG.OLDCLOCKS_FACTS = [
    'As early as 3500 BCE, Egyptians built obelisks, whose shadows split the day into morning and afternoon.',
    'Around 1500 BCE, a shadow clock you could carry split a sunny day into 10 parts, plus two twilight hours.',
    'By 30 BCE, the writer Vitruvius could describe 13 different styles of sundial in use in Greece, Asia Minor and Italy.',
    'One of the oldest water clocks was found in the tomb of the Egyptian pharaoh Amenhotep I, buried around 1500 BCE.',
    'In some water clocks, water dripped from a small hole near the bottom, and marks inside showed the hours as the water level reached them.',
    'The Greeks began using water clocks about 325 BCE and called them clepsydras, which means water thieves.',
    'Some water clocks made between 100 BCE and 500 CE rang bells and gongs, or opened little doors to show figures.',
    'On ships around 1700, a four-hour sandglass timed a sailor\u2019s watch, which was four hours long.',
    'A ship\u2019s sandglass from about 1630 was made to hang from a beam, where the ship\u2019s rolling upset it less.',
    'Christiaan Huygens, a Dutch scientist, made the first pendulum clock in the 1650s. It was out by less than 1 minute a day, and his later clocks by less than 10 seconds.',
    'Galileo was studying pendulums as early as 1582.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var SKY = '#9ad4f4', SANDY = '#e8d098', STONE = '#c8b898', DARK = '#1c2234', WOOD = '#8a5a30', GLASS = 'rgba(220,240,255,0.55)', GRAIN = '#e0b860';
  function poly(c, P) { c.beginPath(); c.moveTo(P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); c.closePath(); c.fill(); }
  function hash(i, k) { var h = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return h - Math.floor(h); }
  /* a flat sundial seen from the front and a little above: a round dial, a pointer and its shadow at angle a */
  function dial(c, x, y, r, a) {
    c.fillStyle = '#8a8070'; ell(c, x, y + 4, r, r * 0.42);
    c.fillStyle = STONE; ell(c, x, y, r, r * 0.42);
    nib(c, '#7a6a50', 1.5); for (var i = 0; i < 9; i++) { var b = Math.PI + i * Math.PI / 8; sline(c, x + Math.cos(b) * r * 0.55, y + Math.sin(b) * r * 0.23, x + Math.cos(b) * r * 0.9, y + Math.sin(b) * r * 0.38); }
    c.fillStyle = 'rgba(40,30,20,0.55)'; poly(c, [x, y, x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.36, x + Math.cos(a + 0.12) * r * 0.85, y + Math.sin(a + 0.12) * r * 0.36]);
    c.fillStyle = '#6a5a40'; poly(c, [x - 2, y, x + 2, y, x + 1, y - r * 0.5]);
  }
  /* a water clock: a stone pot with sloping sides, water inside down to level f (0 full, 1 empty), drips from a hole near the bottom */
  function waterPot(c, x, y, w, h, f, drip) {
    var top = y - h, lvl = top + 6 + f * (h - 14);
    c.fillStyle = '#a89070'; poly(c, [x - w / 2, top, x + w / 2, top, x + w * 0.32, y, x - w * 0.32, y]);
    c.save(); c.beginPath(); c.moveTo(x - w / 2 + 4, top + 2); c.lineTo(x + w / 2 - 4, top + 2); c.lineTo(x + w * 0.32 - 3, y - 3); c.lineTo(x - w * 0.32 + 3, y - 3); c.closePath(); c.clip();
    c.fillStyle = '#6a5a48'; c.fillRect(x - w, top, w * 2, h);
    c.fillStyle = '#4a9ad8'; c.fillRect(x - w, lvl, w * 2, h);
    c.restore();
    nib(c, '#e8dcc0', 1.2); for (var i = 1; i < 6; i++) { var yy = top + 6 + i * (h - 14) / 6, half = w / 2 - (yy - top) / h * w * 0.18; sline(c, x - half + 6, yy, x - half + 12, yy); }
    c.fillStyle = '#2a2018'; circ(c, x + w * 0.3, y - 6, 2);
    if (drip != null) { c.fillStyle = '#6ab8f0'; for (var d = 0; d < 3; d++) { var t = (drip + d / 3) % 1; ell(c, x + w * 0.33 + 3, y - 4 + t * 26, 2, 3); } }
  }
  /* an hourglass with sand: f is how much has run through (0 to 1) */
  function hourglass(c, x, y, h, f, frame) {
    var w = h * 0.55, mid = y - h / 2;
    if (frame !== false) { c.fillStyle = WOOD; c.fillRect(x - w / 2 - 6, y - 4, w + 12, 6); c.fillRect(x - w / 2 - 6, y - h - 2, w + 12, 6); c.fillRect(x - w / 2 - 6, y - h, 4, h); c.fillRect(x + w / 2 + 2, y - h, 4, h); }
    c.fillStyle = GLASS; poly(c, [x - w / 2, y - h + 4, x + w / 2, y - h + 4, x + 3, mid, x - 3, mid]); poly(c, [x - 3, mid, x + 3, mid, x + w / 2, y - 4, x - w / 2, y - 4]);
    var tTop = mid - (h / 2 - 8) * (1 - f), wt = (mid - tTop) / (h / 2 - 4) * w / 2;
    c.fillStyle = GRAIN; poly(c, [x - wt, tTop, x + wt, tTop, x + 2, mid - 1, x - 2, mid - 1]);
    var bh = (h / 2 - 8) * f; c.beginPath(); c.moveTo(x - w / 2 + 4, y - 5); c.lineTo(x + w / 2 - 4, y - 5); c.lineTo(x, y - 5 - bh * 1.4); c.closePath(); c.fill();
    if (f < 1) { nib(c, GRAIN, 1.5); sline(c, x, mid, x, y - 5 - bh * 1.2); }
    nib(c, 'rgba(255,255,255,0.7)', 1.2); sline(c, x - w / 2 + 4, y - h + 8, x - 6, mid - 6);
  }
  /* a tall pendulum clock: a wooden case, a round face with hands, and a pendulum swung by angle a */
  function pendulumClock(c, x, y, h, a) {
    var w = h * 0.34;
    c.fillStyle = '#6a3e1e'; c.fillRect(x - w / 2, y - h, w, h);
    c.fillStyle = '#4a2a14'; c.fillRect(x - w / 2 + 4, y - h * 0.62, w - 8, h * 0.56);
    c.fillStyle = '#f4ecd8'; circ(c, x, y - h * 0.8, w * 0.36);
    nib(c, '#3a2a1a', 1.6); sline(c, x, y - h * 0.8, x, y - h * 0.8 - w * 0.26); sline(c, x, y - h * 0.8, x + w * 0.2, y - h * 0.8 + w * 0.06);
    var px = x, py = y - h * 0.6, L = h * 0.42;
    nib(c, '#c8a040', 2); sline(c, px, py, px + Math.sin(a) * L, py + Math.cos(a) * L);
    c.fillStyle = GOLD; circ(c, px + Math.sin(a) * L, py + Math.cos(a) * L, w * 0.14);
  }
  /* an obelisk */
  function obelisk(c, x, y, h) {
    c.fillStyle = '#c8a878'; poly(c, [x - h * 0.07, y, x + h * 0.07, y, x + h * 0.045, y - h * 0.9, x - h * 0.045, y - h * 0.9]);
    c.fillStyle = '#e0c080'; poly(c, [x - h * 0.045, y - h * 0.9, x + h * 0.045, y - h * 0.9, x, y - h]);
    c.fillStyle = '#b09060'; poly(c, [x, y, x + h * 0.07, y, x + h * 0.045, y - h * 0.9, x, y - h * 0.9]);
  }
  /* a little ship, seen from the side */
  function ship(c, x, y, s) {
    c.fillStyle = '#6a3e1e'; poly(c, [x - 30 * s, y, x + 30 * s, y, x + 22 * s, y + 12 * s, x - 22 * s, y + 12 * s]);
    nib(c, '#5a3a1a', 2 * s); sline(c, x, y, x, y - 40 * s);
    c.fillStyle = '#f4ecd8'; poly(c, [x + 2 * s, y - 38 * s, x + 24 * s, y - 8 * s, x + 2 * s, y - 8 * s]); poly(c, [x - 2 * s, y - 34 * s, x - 20 * s, y - 8 * s, x - 2 * s, y - 8 * s]);
  }

  /* ---------- the pictures on the left, painted once ---------- */
  var LOOK = { obelisk: SKY, ten: SKY, styles: '#f0e4c8', tomb: '#3a2a1a', thief: '#e8dcc0', bells: '#2a2440', watch: '#2a3a5a', beam: '#5a3a24', wax: '#3a3048', first: '#e8dcc0', minute: '#2a3048', galileo: '#3a2a1a' };
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    if (id === 'obelisk') {
      /* an obelisk in the desert, its long shadow across the sand, the sun low on one side */
      c.fillStyle = SANDY; c.fillRect(18, 230, 184, 72);
      c.fillStyle = '#ffd84a'; circ(c, 40, 86, 16);
      c.fillStyle = 'rgba(80,60,30,0.45)'; poly(c, [104, 252, 120, 252, 200, 276, 200, 284]);
      obelisk(c, 112, 254, 180);
    } else if (id === 'ten') {
      /* a little L-shaped shadow clock on the ground, with ten marks along it and the shadow on the fourth */
      c.fillStyle = SANDY; c.fillRect(18, 210, 184, 92);
      c.fillStyle = '#ffd84a'; circ(c, 178, 84, 14);
      c.fillStyle = '#d8b878'; c.fillRect(30, 232, 160, 16);
      c.fillStyle = '#a88850'; c.fillRect(30, 248, 160, 5);
      c.fillStyle = '#6a4a28'; c.fillRect(176, 190, 14, 58);
      c.fillStyle = 'rgba(30,20,10,0.6)'; poly(c, [176, 232, 92, 232, 92, 248, 176, 248]);
      nib(c, 'rgba(255,216,74,0.6)', 2); if (c.setLineDash) c.setLineDash([4, 5]); sline(c, 166, 92, 92, 236); if (c.setLineDash) c.setLineDash([]);
      c.fillStyle = '#3a2a1a'; for (i = 0; i < 10; i++) c.fillRect(36 + i * 14, 234, 2, 12);
      c.fillStyle = '#3a2a1a'; c.fillText('10 parts', 100, 272);
    } else if (id === 'styles') {
      /* a row of sundials of different shapes: flat, upright on a wall, a stone bowl, a half bowl */
      dial(c, 62, 120, 34, 0.5);
      c.fillStyle = '#d8c8a8'; c.fillRect(124, 76, 60, 64);
      nib(c, '#7a6a50', 1.5); for (i = 0; i < 7; i++) { var a2 = Math.PI * (0.15 + i * 0.117); sline(c, 154, 84, 154 + Math.cos(a2) * 28, 84 + Math.sin(a2) * 46); }
      c.fillStyle = '#6a5a40'; poly(c, [152, 84, 156, 84, 154, 110]);
      c.fillStyle = '#b8a888'; c.fillRect(30, 200, 64, 46); c.fillStyle = '#8a7a5a'; ell(c, 62, 206, 26, 12);
      c.fillStyle = '#b8a888'; c.fillRect(126, 200, 64, 46); c.fillStyle = '#8a7a5a'; c.beginPath(); c.ellipse(158, 206, 26, 22, 0, 0, Math.PI); c.fill();
      c.fillStyle = '#3a2a1a'; c.fillText('13 styles', 110, 278);
    } else if (id === 'tomb') {
      /* inside a tomb, lit by a lamp: painted walls, and the stone water pot on a shelf */
      c.fillStyle = '#5a4430'; c.fillRect(18, 250, 184, 52);
      c.fillStyle = '#c8a060'; for (i = 0; i < 5; i++) { c.fillRect(26 + i * 36, 70, 22, 4); c.fillRect(30 + i * 36, 80, 14, 30); circ(c, 37 + i * 36, 64, 6); }
      c.fillStyle = '#7a6040'; c.fillRect(40, 226, 140, 10);
      waterPot(c, 110, 226, 90, 96, 0.35, null);
      c.globalAlpha = 0.25; c.fillStyle = '#ffd890'; circ(c, 180, 140, 40); c.globalAlpha = 1;
      c.fillStyle = '#ffd890'; ell(c, 180, 140, 5, 9);
    } else if (id === 'thief') {
      /* the pot dripping slowly, the level falling past the marks, with a little bag-carrying drop stealing away */
      waterPot(c, 96, 250, 110, 150, 0.45, 0.35);
      c.fillStyle = '#a89070'; c.fillRect(120, 268, 50, 10);
      c.fillStyle = '#4a9ad8'; ell(c, 158, 222, 10, 13);
      c.fillStyle = '#111'; c.fillRect(150, 214, 16, 4);
      c.fillStyle = '#ffffff'; circ(c, 154, 216, 1.6); circ(c, 162, 216, 1.6);
      nib(c, '#4a9ad8', 2); sline(c, 152, 234, 146, 244); sline(c, 164, 234, 170, 244);
    } else if (id === 'bells') {
      /* a grand water clock in a tower: water falling, a bell ringing and a little figure at an open door */
      c.fillStyle = '#c8b898'; c.fillRect(48, 70, 124, 230);
      c.fillStyle = '#a89878'; poly(c, [40, 70, 180, 70, 110, 54]);
      c.fillStyle = '#2a2440'; c.fillRect(92, 92, 36, 44);
      c.fillStyle = '#e8a060'; circ(c, 110, 106, 6); c.fillRect(104, 112, 12, 18);
      c.fillStyle = '#d8b040'; c.beginPath(); c.moveTo(70, 160); c.quadraticCurveTo(70, 146, 80, 146); c.quadraticCurveTo(90, 146, 90, 160); c.closePath(); c.fill();
      nib(c, '#ffd84a', 2); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(80, 154, 14 + i * 7, -0.9, -0.2); c.stroke(); }
      waterPot(c, 136, 240, 46, 60, 0.4, 0.6);
    } else if (id === 'watch') {
      /* a ship at night, and a big four-hour glass on its deck */
      c.fillStyle = '#ffffff'; for (i = 0; i < 14; i++) circ(c, 24 + hash(i, 50) * 172, 60 + hash(i, 51) * 60, 1);
      c.fillStyle = '#1a2a48'; c.fillRect(18, 250, 184, 52);
      ship(c, 62, 238, 1);
      hourglass(c, 150, 280, 110, 0.4, true);
      c.fillStyle = '#f4ecd8'; c.fillText('4 hours', 150, 156);
    } else if (id === 'beam') {
      /* below deck: a wooden beam, and the glass hanging from it by a rope, tilting a little as the ship rolls */
      c.fillStyle = '#7a4a24'; c.fillRect(18, 70, 184, 22);
      nib(c, '#5a3418', 1.5); sline(c, 18, 81, 202, 81);
      nib(c, '#d8c8a0', 2.5); sline(c, 100, 92, 104, 142); sline(c, 120, 92, 116, 142);
      c.save(); c.translate(110, 150); c.rotate(0.06); hourglass(c, 0, 120, 120, 0.55, true); c.restore();
      nib(c, 'rgba(255,255,255,0.35)', 2); for (i = 0; i < 3; i++) { c.beginPath(); c.arc(110, 210, 70 + i * 10, 0.2, 0.6); c.stroke(); c.beginPath(); c.arc(110, 210, 70 + i * 10, Math.PI - 0.6, Math.PI - 0.2); c.stroke(); }
    } else if (id === 'wax') {
      /* a close-up of the glass's middle: two bulbs joined, wrapped in twine, a red blob of wax over it */
      c.fillStyle = GLASS; poly(c, [40, 60, 180, 60, 120, 176, 100, 176]); poly(c, [100, 184, 120, 184, 180, 300, 40, 300]);
      c.fillStyle = GRAIN; poly(c, [70, 120, 150, 120, 114, 176, 106, 176]); poly(c, [70, 300, 150, 300, 110, 236]);
      nib(c, GRAIN, 2); sline(c, 110, 176, 110, 240);
      nib(c, '#c8a868', 3); for (i = 0; i < 6; i++) sline(c, 88, 168 + i * 4, 132, 170 + i * 4);
      c.fillStyle = '#b83a2a'; ell(c, 110, 180, 30, 10);
      c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, 100, 177, 10, 3);
    } else if (id === 'first') {
      /* the first pendulum clock: a box clock on a wall, its pendulum hanging below, and a scientist's wig and quill beside it */
      c.fillStyle = '#c8b898'; c.fillRect(18, 54, 184, 248);
      pendulumClock(c, 92, 286, 220, 0.12);
      c.fillStyle = '#f4ecd8'; c.fillRect(146, 210, 46, 60);
      nib(c, '#3a2a1a', 1); for (i = 0; i < 5; i++) sline(c, 152, 222 + i * 9, 186, 222 + i * 9);
      nib(c, '#f8f8f0', 3); sline(c, 168, 200, 186, 168);
      c.fillStyle = '#3a2a1a'; c.fillText('1650s', 168, 286);
    } else if (id === 'minute') {
      /* two clock faces, one only a hair behind the other after a whole day */
      c.fillStyle = '#f4ecd8'; circ(c, 64, 150, 38); circ(c, 156, 150, 38);
      nib(c, '#3a2a1a', 3); sline(c, 64, 150, 64, 120); sline(c, 64, 150, 84, 159);
      sline(c, 156, 150, 154, 120); sline(c, 156, 150, 176, 159);
      c.fillStyle = '#3a2a1a'; for (i = 0; i < 12; i++) { var b = i * TAU / 12; circ(c, 64 + Math.cos(b) * 32, 150 + Math.sin(b) * 32, 1.6); circ(c, 156 + Math.cos(b) * 32, 150 + Math.sin(b) * 32, 1.6); }
      c.fillStyle = '#eef2fa'; c.fillText('after a whole day,', 110, 224);
      c.fillText('under 1 minute out', 110, 248);
    } else if (id === 'galileo') {
      /* a lamp swinging on a long chain in a big dark hall, its path drawn as a dotted arc */
      nib(c, '#8a7a5a', 2); sline(c, 110, 54, 70, 210);
      c.fillStyle = '#c8a040'; ell(c, 70, 218, 14, 10);
      c.fillStyle = '#ffd890'; circ(c, 70, 226, 5);
      nib(c, 'rgba(255,216,74,0.7)', 2); if (c.setLineDash) c.setLineDash([3, 6]);
      c.beginPath(); c.arc(110, 54, 170, Math.PI / 2 - 0.45, Math.PI / 2 + 0.45); c.stroke(); if (c.setLineDash) c.setLineDash([]);
      c.fillStyle = '#f4ecd8'; c.fillText('1582', 150, 276);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, each clock at work ---------- */
  var BG = '#1c2234';
  var IX = { sundial: 238, water: 284, sand: 330, pendulum: 376 }, IY = 86;
  var WX = { sundial: 222, water: 310, sand: 222, pendulum: 310 }, WY = { sundial: 140, water: 140, sand: 206, pendulum: 206 }, WW = 84, WH = 62;
  function windowArt(c, k, x, y, t) {
    var f = t == null ? 0 : t, on = t != null;
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    if (k === 'sundial') {
      c.fillStyle = SKY; c.fillRect(x, y, WW, WH);
      c.fillStyle = '#8ac060'; c.fillRect(x, y + 34, WW, 28);
      dial(c, x + 42, y + 42, 30, on ? 0.2 + (f * 0.35) % 2.7 : 0.6);
    } else if (k === 'water') {
      c.fillStyle = '#e8dcc0'; c.fillRect(x, y, WW, WH);
      waterPot(c, x + 38, y + 52, 44, 44, on ? (f * 0.12) % 1 : 0.3, on ? (f * 1.5) % 1 : null);
    } else if (k === 'sand') {
      c.fillStyle = '#3a3048'; c.fillRect(x, y, WW, WH);
      hourglass(c, x + 42, y + 58, 52, on ? (f * 0.15) % 1 : 0.4, true);
    } else {
      c.fillStyle = '#c8b898'; c.fillRect(x, y, WW, WH);
      pendulumClock(c, x + 42, y + 64, 66, on ? Math.sin(f * 4) * 0.35 : 0);
    }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-oldclocks', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 0.6;
      KINDS.forEach(function (K) { windowArt(e2, K.id, WX[K.id], WY[K.id], null); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    windowArt(c, k, WX[k], WY[k], t);
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef2fa'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { sundial: 'uses a shadow', water: 'drips from a hole', sand: 'sand runs through', pendulum: 'a swinging weight' };

  /* the key at the side: a little picture of each */
  function sign(c, k, x, y) {
    c.fillStyle = k === 'sundial' ? SKY : k === 'water' ? '#e8dcc0' : k === 'sand' ? '#3a3048' : '#c8b898'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    if (k === 'sundial') dial(c, x, y + 4, 13, 0.6);
    else if (k === 'water') waterPot(c, x - 1, y + 12, 22, 22, 0.3, null);
    else if (k === 'sand') hourglass(c, x, y + 12, 24, 0.4, false);
    else pendulumClock(c, x, y + 16, 32, 0.25);
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.OldClocks = GG.dr.kit('oldclocks', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'oldclocks', pre: 'ok', per: PER_DAY, order: order, qs: QS, facts: GG.OLDCLOCKS_FACTS, next: 'nextCard',
    intro: 'Long before watches, people told the time with a shadow, with dripping water, with running sand and with a swinging weight.',
    q: 'Which clock is the card about?',
    run: 'Watch the time go by\u2026', more: 'And a question about old clocks:',
    at: 'the old clocks board'
  });
  GG.tableBase(SET, { label: ['OLD CLOCKS', 'old clocks board'], prompt: ['Tap to look at old clocks', 'Tap to look at today\u2019s old clocks cards'], spot: [246, -300, -1180, 13, true, 2], key: 'oldclocks', pre: 'ok', hint: 'Near here there is an old clocks board. Is each card about a sundial, a water clock, an hourglass or a pendulum clock?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with an hourglass. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#3a3048'; c.fillRect(-18, -46, 36, 30);
      hourglass(c, 0, -18, 26, 0.4, true);
    }], draw: ['ok-stage', GG.dr.scene(SET, 'screen-oldclocks', BG, '#eef2fa', '#f6f8fc', '#eef2fa', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
