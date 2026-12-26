/* Guin's Garden - v1.240: Orbiter, lander or rover?

   A space mission board: on the left of the card, a picture of a real
   spacecraft at work, like Galileo at Jupiter, the Viking landers on Mars,
   Surveyor on the Moon or Curiosity on Mars; on the right, a dark board
   with three little signs along the top. Each day three cards come up, one
   at a time, out of twelve, and she says whether the spacecraft was an
   orbiter, a lander or a rover. Then a little gold spacecraft shows how it
   worked: round and round a planet, down onto the ground to stay put, or
   down and then driving off across it, leaving tracks.
   Every fact was checked (December 2026):
   - NASA Science, Basics of Space Flight, Chapter 9 (Spacecraft
     Classification): a spacecraft that will enter orbit about a planet
     must carry a substantial propulsive capability to slow down at the
     right moment; lander spacecraft are designed to reach the surface of a
     planet and survive long enough to send data back to Earth; rover craft
     need to be semi-autonomous: they are steerable from Earth, but the
     delay of radio communications means they must make some decisions
     themselves; Galileo entered orbit about Jupiter in 1995 and studied the
     Jovian system; Cassini, the Saturn Orbiter, carried the Huygens probe to
     Saturn's moon Titan; Magellan, the Venus Orbiter; Messenger, the Mercury
     Orbiter; Mars Pathfinder landed on Mars on July 4, 1997; the Viking
     landers at Mars; the Soviet Venera landers survived the harsh
     conditions on Venus (Venera 13, a Venus lander); the Surveyor series of
     landers at Earth's Moon; Sojourner, a small solar-powered rover on
     Mars; two Mars Exploration Rovers, Spirit and Opportunity, landed in
     2004 and far exceeded their 90-Martian-day prime mission; Curiosity, a
     fully-capable geology laboratory, touched down in 2012.
   - Mercury is the planet closest to the Sun, and Venus the hottest planet
     (as on the planet line-up).
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.spacecraft = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(16,20,36,0.8)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline, poly = GG.dr.poly;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 5055;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'orbiter', name: 'Orbiter', short: 'Orbiter', secret: 'Keeps going round' },
    { id: 'lander', name: 'Lander', short: 'Lander', secret: 'Lands and stays put' },
    { id: 'rover', name: 'Rover', short: 'Rover', secret: 'Drives about' }
  ];
  /* body: the planet or moon in its picture */
  var CARDS = [
    { id: 'galileo', k: 'orbiter', body: 'jupiter', name: 'Galileo', ask: 'Galileo: in 1995 it went into orbit round Jupiter, to study Jupiter and its moons.',
      says: 'Orbiter! Galileo went round and round Jupiter, studying the planet and its moons.' },
    { id: 'cassini', k: 'orbiter', body: 'saturn', name: 'Cassini', ask: 'Cassini: it circled Saturn, and carried a probe called Huygens to Saturn\u2019s moon Titan.',
      says: 'Orbiter! Cassini was the Saturn Orbiter. It also carried the Huygens probe to the moon Titan.' },
    { id: 'magellan', k: 'orbiter', body: 'venus', name: 'Magellan', ask: 'Magellan: it went round and round Venus, high above its thick clouds.',
      says: 'Orbiter! Magellan was the Venus Orbiter, circling the planet from above.' },
    { id: 'messenger', k: 'orbiter', body: 'mercury', name: 'Messenger', ask: 'Messenger: it circled Mercury, the planet closest to the Sun.',
      says: 'Orbiter! Messenger was the Mercury Orbiter. To stay in orbit it had to slow down at just the right moment.' },
    { id: 'pathfinder', k: 'lander', body: 'mars', name: 'Mars Pathfinder', ask: 'Mars Pathfinder: it came down on Mars on 4 July 1997 and stayed where it landed.',
      says: 'Lander! Mars Pathfinder landed on Mars on 4 July 1997.' },
    { id: 'viking', k: 'lander', body: 'mars', name: 'Viking', ask: 'The Viking craft: they reached the ground on Mars and sent back what they found, without moving.',
      says: 'Lander! The Viking landers reached the surface of Mars and sent their findings back to Earth.' },
    { id: 'venera', k: 'lander', body: 'venus', name: 'Venera 13', ask: 'Venera 13: it came down onto the very hot surface of Venus and kept working there.',
      says: 'Lander! The Venera landers survived the harsh conditions on the surface of Venus.' },
    { id: 'surveyor', k: 'lander', body: 'moon', name: 'Surveyor', ask: 'Surveyor: a set of craft that came down on our Moon and stayed where they touched down.',
      says: 'Lander! The Surveyor landers came down on Earth\u2019s Moon.' },
    { id: 'sojourner', k: 'rover', body: 'mars', name: 'Sojourner', ask: 'Sojourner: a small, solar-powered machine on wheels that moved about on Mars.',
      says: 'Rover! Sojourner was a small solar-powered rover on Mars.' },
    { id: 'spirit', k: 'rover', body: 'mars', name: 'Spirit', ask: 'Spirit: one of two explorers that landed on Mars in 2004 and drove across its ground.',
      says: 'Rover! Spirit was one of the two Mars Exploration Rovers that landed in 2004.' },
    { id: 'opportunity', k: 'rover', body: 'mars', name: 'Opportunity', ask: 'Opportunity: it landed on Mars in 2004 and kept driving far longer than its 90 day plan.',
      says: 'Rover! Opportunity lasted far longer than the 90 Martian days it was planned for.' },
    { id: 'curiosity', k: 'rover', body: 'mars', name: 'Curiosity', ask: 'Curiosity: a whole geology laboratory on six wheels, which touched down on Mars in 2012.',
      says: 'Rover! Curiosity, a geology laboratory on six wheels, touched down on Mars in 2012 to drive across it.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'orbit', q: 'What does an orbiter do when it reaches a planet?',
      opts: ['Goes round and round it', 'Lands on it', 'Flies straight past'], right: 0,
      why: 'An orbiter goes into orbit round the planet, slowing down at just the right moment to do it.' },
    { id: 'lander', q: 'What is a lander built to do?',
      opts: ['Reach the surface and send news home', 'Keep circling the planet from high above', 'Drive across the ground'], right: 0,
      why: 'A lander is built to reach the surface of a planet and keep working long enough to send its findings back to Earth.' },
    { id: 'rover', q: 'How is a rover different from a lander?',
      opts: ['It can move about on the surface', 'It never leaves Earth', 'It only flies past'], right: 0,
      why: 'A rover can drive about on the surface. A lander stays where it comes down.' },
    { id: 'semi', q: 'Why must a rover make some choices by itself?',
      opts: ['Radio messages take time to reach it', 'It has no radio', 'It is too small to steer'], right: 0,
      why: 'A rover is steered from Earth, but radio messages take time to arrive, so it must make some choices by itself.' },
    { id: 'year', q: 'In which year did Mars Pathfinder land on Mars?',
      opts: ['1997', '2004', '2012'], right: 0,
      why: 'Mars Pathfinder landed on Mars on 4 July 1997.' },
    { id: 'two', q: 'How many Mars Exploration Rovers landed in 2004?',
      opts: ['Two', 'One', 'Five'], right: 0,
      why: 'Two Mars Exploration Rovers, Spirit and Opportunity, landed in 2004.' },
    { id: 'titan', q: 'Which moon did Cassini carry a probe to?',
      opts: ['Titan', 'Our Moon', 'Phobos'], right: 0,
      why: 'Cassini carried the Huygens probe to Saturn\u2019s moon Titan.' },
    { id: 'jupiter', q: 'Which planet did Galileo go into orbit round in 1995?',
      opts: ['Jupiter', 'Mercury', 'Mars'], right: 0,
      why: 'Galileo went into orbit round Jupiter in 1995 and studied Jupiter and its moons.' }
  ];
  GG.CRAFT_FACTS = [
    'An orbiter goes into orbit round a planet. To do that, it must slow down at just the right moment as it arrives.',
    'A lander is built to reach the surface of a planet and keep working long enough to send its findings back to Earth.',
    'A rover can move about on the surface. It is steered from Earth, but radio messages take time to arrive, so it must make some choices by itself.',
    'Galileo went into orbit round Jupiter in 1995 and studied Jupiter and its moons.',
    'Cassini went to Saturn and carried a probe called Huygens to Saturn\u2019s moon Titan.',
    'Mars Pathfinder landed on Mars on 4 July 1997.',
    'The Venera landers survived the harsh conditions on the surface of Venus.',
    'The Surveyor landers came down on Earth\u2019s Moon.',
    'Two Mars Exploration Rovers, Spirit and Opportunity, landed in 2004 and lasted far longer than the 90 Martian days they were planned for.',
    'Curiosity, a whole geology laboratory on wheels, touched down on Mars in 2012.'
  ];

  /* ---------- the pictures on the left, painted once ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  var BODY = { jupiter: ['#d8b088', '#b07a50'], saturn: ['#e8d090', '#c8a860'], venus: ['#e8c878', '#c89a50'], mercury: ['#a8a4a0', '#7a7672'], mars: ['#c8643a', '#9a4426'], moon: ['#b8b8bc', '#8a8a90'] };
  function stars(c, n, seed) {
    c.fillStyle = 'rgba(255,255,255,0.8)';
    for (var i = 0; i < n; i++) { var a = Math.sin(seed + i * 12.9898) * 43758.5453, b = Math.sin(seed + i * 78.233) * 12345.678; c.fillRect(22 + (a - Math.floor(a)) * 176, 58 + (b - Math.floor(b)) * 240, 1.6, 1.6); }
  }
  function sat(c, x, y, s, a) {
    /* a little spacecraft: a box, two solar panels and a dish */
    c.save(); c.translate(x, y); c.rotate(a || 0); c.scale(s, s);
    rect(c, '#5a7ab8', -26, -5, 18, 10); rect(c, '#5a7ab8', 8, -5, 18, 10);
    nib(c, '#3a4a78', 1); c.strokeRect(-26, -5, 18, 10); c.strokeRect(8, -5, 18, 10);
    rect(c, GOLD, -8, -8, 16, 16);
    c.fillStyle = '#e8eaf0'; ell(c, 0, -12, 9, 4);
    c.restore();
  }
  function ground(c, body, y) {
    var B = BODY[body];
    c.fillStyle = B[0]; c.beginPath(); c.moveTo(18, y); c.quadraticCurveTo(110, y - 14, 202, y + 4); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
    c.fillStyle = B[1]; ell(c, 60, y + 40, 16, 6); ell(c, 150, y + 62, 12, 5); ell(c, 120, y + 26, 8, 3);
  }
  function lander(c, x, y, s, kind) {
    c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round';
    nib(c, '#c8ccd4', 3); sline(c, -10, 0, -22, 18); sline(c, 10, 0, 22, 18); sline(c, 0, 2, 0, 18);
    c.fillStyle = '#c8ccd4'; ell(c, -23, 19, 6, 2); ell(c, 23, 19, 6, 2);
    if (kind === 'petals') { c.fillStyle = '#5a7ab8'; poly(c, [-12, 4, -34, 16, -16, 16]); poly(c, [12, 4, 34, 16, 16, 16]); }
    if (kind === 'ball') { c.fillStyle = '#d8dce4'; circ(c, 0, -6, 13); nib(c, '#8a8e98', 2); c.beginPath(); c.ellipse(0, -2, 22, 5, 0, 0, TAU); c.stroke(); }
    else { rect(c, GOLD, -12, -10, 24, 12); c.fillStyle = '#e8eaf0'; ell(c, 6, -16, 8, 3); nib(c, '#e8eaf0', 2); sline(c, -6, -10, -6, -22); }
    c.restore();
  }
  function rover(c, x, y, s, big) {
    c.save(); c.translate(x, y); c.scale(s, s);
    rect(c, '#5a7ab8', -24, -20, 48, 6);
    rect(c, big ? '#e8eaf0' : GOLD, -18, -14, 36, 10);
    nib(c, '#c8ccd4', 2.5); sline(c, -20, -4, -20, 4); sline(c, 0, -4, 0, 4); sline(c, 20, -4, 20, 4);
    if (big) { nib(c, '#e8eaf0', 3); sline(c, 12, -14, 12, -34); rect(c, '#e8eaf0', 6, -40, 14, 7); }
    c.fillStyle = '#3a3a42'; circ(c, -20, 6, 5); circ(c, 0, 6, 5); circ(c, 20, 6, 5);
    c.restore();
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    var C = byId[id], i;
    rect(c, '#0c1024', 18, 54, 184, 248); stars(c, 40, id.length * 7.1);
    if (C.k === 'orbiter') {
      var B = BODY[C.body], cx = 110, cy = 200, r = C.body === 'jupiter' ? 62 : (C.body === 'saturn' ? 46 : 52);
      c.fillStyle = B[0]; circ(c, cx, cy, r);
      if (C.body === 'jupiter') { c.save(); c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.clip(); for (i = 0; i < 6; i++) rect(c, i % 2 ? B[1] : '#e8c8a0', cx - r, cy - r + 14 + i * 18, r * 2, 8); c.fillStyle = '#c0583a'; ell(c, cx + 18, cy + 16, 12, 7); c.restore(); }
      if (C.body === 'saturn') { nib(c, '#d8c088', 6); c.beginPath(); c.ellipse(cx, cy, r * 1.7, r * 0.42, -0.25, 0, TAU); c.stroke(); }
      if (C.body === 'venus') { c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, cx - 10, cy - 14, 34, 10); ell(c, cx + 12, cy + 18, 30, 8); }
      if (C.body === 'mercury') { c.fillStyle = B[1]; circ(c, cx - 18, cy - 10, 8); circ(c, cx + 16, cy + 14, 10); circ(c, cx + 8, cy - 24, 5); c.fillStyle = 'rgba(255,220,120,0.35)'; circ(c, 30, 70, 30); }
      nib(c, 'rgba(255,216,74,0.6)', 1.5); c.setLineDash([4, 5]); c.beginPath(); c.ellipse(cx, cy, r + 30, (r + 30) * 0.42, -0.25, 0, TAU); c.stroke(); c.setLineDash([]);
      sat(c, cx + (r + 30) * Math.cos(-2.2), cy + (r + 30) * 0.42 * Math.sin(-2.2) - 6, 0.9, -0.25);
    } else {
      var sky = C.body === 'mars' ? '#d8a07a' : (C.body === 'venus' ? '#d8a050' : '#0c1024');
      if (C.body !== 'moon') rect(c, sky, 18, 54, 184, 248);
      if (C.body === 'moon') { c.fillStyle = '#4a8ad0'; circ(c, 160, 90, 14); c.fillStyle = '#ffffff'; ell(c, 156, 86, 6, 3); }
      ground(c, C.body, 238);
      if (C.k === 'lander') lander(c, 110, 226, 1.6, C.id === 'pathfinder' ? 'petals' : (C.id === 'venera' ? 'ball' : 'box'));
      else {
        nib(c, 'rgba(90,40,20,0.45)', 3); for (i = 0; i < 8; i++) { sline(c, 24 + i * 10, 262, 30 + i * 10, 262); sline(c, 24 + i * 10, 272, 30 + i * 10, 272); }
        rover(c, 128, 254, C.id === 'sojourner' ? 1.1 : (C.id === 'curiosity' ? 1.9 : 1.5), C.id !== 'sojourner');
      }
    }
  }

  /* ---------- the board on the right ---------- */
  var MX = 308, BG = '#141a2c';
  var IX = { orbiter: 252, lander: 308, rover: 364 }, IY = 86;
  function sign(c, k, x, y, col) {
    col = col || '#d8dee8';
    if (k === 'orbiter') { c.fillStyle = col; circ(c, x, y, 5); nib(c, col, 2); c.beginPath(); c.ellipse(x, y, 15, 7, -0.3, 0, TAU); c.stroke(); c.fillStyle = col; circ(c, x + 12, y - 6, 3); }
    else if (k === 'lander') { nib(c, col, 2); sline(c, x - 4, y + 2, x - 10, y + 10); sline(c, x + 4, y + 2, x + 10, y + 10); c.fillStyle = col; c.fillRect(x - 7, y - 6, 14, 8); sline(c, x - 14, y + 11, x + 14, y + 11); }
    else { c.fillStyle = col; c.fillRect(x - 12, y - 6, 24, 7); circ(c, x - 8, y + 5, 3.5); circ(c, x, y + 5, 3.5); circ(c, x + 8, y + 5, 3.5); nib(c, col, 2); sline(c, x + 8, y - 6, x + 8, y - 13); }
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SC, 'screen-spacecraft', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.fillStyle = 'rgba(255,255,255,0.7)'; for (var i = 0; i < 24; i++) { var a = Math.sin(i * 12.9898) * 43758.5453, b = Math.sin(i * 78.233) * 12345.678; e2.fillRect(222 + (a - Math.floor(a)) * 172, 132 + (b - Math.floor(b)) * 130, 1.4, 1.4); }
    });
    if (e <= 0) return;
    var k = C.k, B = BODY[C.body], g = ease(clamp((e - 0.1) / 0.7, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 21, 0, TAU); c.stroke();
    c.globalAlpha = clamp(e * 2.5, 0, 1);
    if (k === 'orbiter') {
      /* round and round the planet */
      var planet = function () { c.fillStyle = B[0]; circ(c, MX, 200, 26); if (C.body === 'saturn') { nib(c, '#d8c088', 3); c.beginPath(); c.ellipse(MX, 200, 44, 10, -0.25, 0, TAU); c.stroke(); } };
      planet();
      nib(c, 'rgba(255,216,74,0.5)', 1.5); c.setLineDash([4, 5]); c.beginPath(); c.ellipse(MX, 200, 70, 30, 0, 0, TAU); c.stroke(); c.setLineDash([]);
      /* the spacecraft passes behind the planet on the far side of its
         orbit, so the planet (with Saturn's rings, v1.241.1) is drawn again
         over it */
      var a = -Math.PI / 2 + g * TAU * 1.25, sx = MX + Math.cos(a) * 70, sy = 200 + Math.sin(a) * 30;
      sat(c, sx, sy, 0.5, 0); if (Math.sin(a) < 0) planet();
    } else {
      c.fillStyle = B[0]; c.fillRect(222, 250, 172, 16); c.fillStyle = B[1]; c.fillRect(222, 250, 172, 3);
      if (k === 'lander') {
        var y = 150 + 92 * clamp(g * 1.2, 0, 1);
        lander(c, MX, y, 0.9, 'box');
        if (g > 0.83) { c.fillStyle = 'rgba(255,255,255,' + (0.5 * (1 - (g - 0.83) / 0.17)) + ')'; ell(c, MX - 20, 264, 10, 3); ell(c, MX + 20, 264, 10, 3); }
      } else {
        var lg = clamp(g * 2, 0, 1), dr = clamp(g * 2 - 1, 0, 1), rx = 250 + 110 * dr, ry = 150 + 92 * lg;
        if (dr > 0) { nib(c, 'rgba(60,30,20,0.6)', 2); for (var x = 250; x < rx - 12; x += 8) { sline(c, x, 252, x + 5, 252); } }
        rover(c, rx, dr > 0 ? 246 : ry, 0.8, false);
      }
    }
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = GOLD;
    c.fillText(SAY[k], MX, 282);
    c.fillStyle = '#d4dae4'; c.fillText(kindOf(k).name.toLowerCase(), MX, 122);
    c.globalAlpha = 1;
  }
  var SAY = { orbiter: 'goes round and round', lander: 'comes down, stays put', rover: 'drives about' };

  /* the key at the side: the three signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which kind of craft', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var byId = {}; CARDS.forEach(function (C) { byId[C.id] = C; });
  var SC = GG.Spacecraft = GG.dr.kit('spacecraft', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SC.order, cardOf = SC.cardOf, kindOf = SC.kindOf;
  GG.pickTable(SC, {
    key: 'spacecraft', pre: 'ov', per: PER_DAY, order: order, qs: QS, facts: GG.CRAFT_FACTS, next: 'nextCard',
    intro: 'Spacecraft explore in different ways. An orbiter goes round and round a planet, a lander comes down onto the surface and stays there, and a rover drives about on the surface.',
    q: 'Was the spacecraft an orbiter, a lander or a rover?',
    run: 'Watch how it worked\u2026', more: 'And a question about spacecraft:',
    at: 'the space mission board'
  });
  GG.tableBase(SC, { label: ['SPACECRAFT', 'space mission board'], prompt: ['Tap to find out how spacecraft explore', 'Tap to look at today\u2019s spacecraft cards'], spot: [167, 300, -1180, 8, true, 2], key: 'spacecraft', pre: 'ov', hint: 'Near here there is a space mission board. Was each spacecraft an orbiter, a lander or a rover?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a dark board with a planet and a gold spacecraft going round it, on a
       stand. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#c8643a'; c.beginPath(); c.arc(-2, -30, 7, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(255,216,74,0.8)'; c.lineWidth = 1; c.beginPath(); c.ellipse(-2, -30, 13, 5, 0, 0, TAU); c.stroke();
      c.fillStyle = GOLD; c.fillRect(9, -36, 5, 4);
    }], draw: ['ov-stage', GG.dr.scene(SC, 'screen-spacecraft', BG, '#e2e6ea', '#f2f4f6', '#e2e6ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
