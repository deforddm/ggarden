/* Guin's Garden - v1.184: Which phase of the Moon?

   A little board on a stand: dark blue, with a thin crescent, a half and a
   full Moon in a row. Each day three cards come up, one at a time, out of
   twelve: up with the Sun but not seen, a night with no Moon, a thin
   curve, a curve after sunset, a curve before sunrise, half a face lit,
   rising at midday, rising at midnight, nearly round, up before sunset,
   opposite the Sun, and up all night. She says whether it is a new moon,
   a crescent, a quarter, a gibbous or a full moon. Then a picture from
   above shows where the Moon is on its way round Earth, with its sunny
   half facing the Sun.
   Every fact was checked (December 2026), in NASA Science's "Moon Phases"
   and NASA Space Place's "What are the Moon's phases?": the Moon is always
   half lit by the Sun, and how much of that lit half we can see changes as
   the Moon travels round Earth; the Moon's shape does not change, our view
   of it does; there are eight phases: new, waxing crescent, first quarter,
   waxing gibbous, full, waning gibbous, third quarter and waning crescent;
   waxing means getting bigger and waning means getting smaller; it takes
   about 29.5 days from one new moon to the next (and about 27.3 days for
   the Moon to go round Earth); at new moon the lit side faces the Sun and
   the night side faces Earth, and the new moon rises and sets with the Sun
   but is not visible in the daytime sky; a waxing crescent rises in the
   morning after the Sun is up and sets at night after the Sun is down; a
   first quarter moon is a quarter of the way through its monthly journey,
   and we see half of its lit side; it rises around midday and sets around
   the middle of the night; a waxing gibbous moon rises in the afternoon,
   before sunset, and sets in the early hours, before sunrise; the gibbous
   phases are between a half moon and a full moon; a full moon is opposite
   the Sun as seen from Earth, and rises around sunset and sets around
   sunrise; a last quarter moon, also called a third quarter moon, rises
   around the middle of the night and sets around midday; a waning crescent
   rises in the very early morning, before sunrise, and sets in the
   afternoon, before sunset; in the Northern Hemisphere a waxing crescent is
   a thin crescent of light on the right and a waning crescent is on the
   left. The pictures here are drawn as seen from the Northern Hemisphere.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.moonphases = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'new', 'crescent',
   'quarter', 'gibbous' or 'full'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3375;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var SUN = '#ffd54a', SUNEDGE = '#f0a020', MOON = '#e8e6da', DARK = '#3a3e58', NIGHT = '#141a34', DAY = '#9fd0f0';
  var KINDS = [
    { id: 'new', name: 'New moon', short: 'New', secret: 'No lit part shows' },
    { id: 'crescent', name: 'Crescent', short: 'Crescent', secret: 'A thin curve of light' },
    { id: 'quarter', name: 'Quarter', short: 'Quarter', secret: 'Half its face is lit' },
    { id: 'gibbous', name: 'Gibbous', short: 'Gibbous', secret: 'More than half is lit' },
    { id: 'full', name: 'Full moon', short: 'Full', secret: 'All its face is lit' }
  ];
  /* how much of the face we see is lit (k, 0 to 1), which side is lit
     (s: 1 the right, -1 the left, as seen from the Northern Hemisphere),
     how far round Earth the Moon has gone since new moon (a, in turns)
     and the name of that exact phase */
  var LOOK = {
    hidden: { k: 0, s: 1, a: 0, nm: 'new moon' },
    cycle: { k: 0, s: 1, a: 0, nm: 'new moon' },
    sliver: { k: 0.14, s: 1, a: 0.12, nm: 'waxing crescent' },
    evening: { k: 0.2, s: 1, a: 0.15, nm: 'waxing crescent' },
    dawn: { k: 0.16, s: -1, a: 0.87, nm: 'waning crescent' },
    half: { k: 0.5, s: 1, a: 0.25, nm: 'first quarter' },
    midday: { k: 0.5, s: 1, a: 0.25, nm: 'first quarter' },
    midnight: { k: 0.5, s: -1, a: 0.75, nm: 'third quarter' },
    most: { k: 0.8, s: 1, a: 0.36, nm: 'waxing gibbous' },
    afternoon: { k: 0.78, s: 1, a: 0.36, nm: 'waxing gibbous' },
    opposite: { k: 1, s: 1, a: 0.5, nm: 'full moon' },
    allnight: { k: 1, s: 1, a: 0.5, nm: 'full moon' }
  };
  var CARDS = [
    { id: 'hidden', k: 'new', name: 'Up with the Sun', ask: 'It rises and sets with the Sun, but you cannot see it in the daytime sky.',
      says: 'New moon! It is in the sky with the Sun, but its dark night side faces Earth, so we cannot see it.' },
    { id: 'cycle', k: 'new', name: 'Start of the month', ask: 'From one of these to the next one like it takes about 29.5 days.',
      says: 'New moon! It takes about 29.5 days to go from one new moon to the next.' },
    { id: 'sliver', k: 'crescent', name: 'A thin curve', ask: 'Only a thin curve of the Moon is lit.',
      says: 'Crescent! Only a tiny part of the Moon\u2019s lit half faces Earth, so we see a thin curve of light.' },
    { id: 'evening', k: 'crescent', name: 'Setting after sunset', ask: 'A little curve of Moon rises in the morning after the Sun is up and sets at night after the Sun goes down. It grows a little each day.',
      says: 'Crescent! A waxing crescent rises after the Sun and sets after it, growing a little every day.' },
    { id: 'dawn', k: 'crescent', name: 'Up before sunrise', ask: 'A thin curve of Moon rises in the very early morning, before sunrise, and sets in the afternoon.',
      says: 'Crescent! A waning crescent rises before the Sun. It gets a little thinner each day until the next new moon.' },
    { id: 'half', k: 'quarter', name: 'Half a face lit', ask: 'Exactly half of the side we see is lit, like half a circle.',
      says: 'Quarter! We see half of the Moon\u2019s lit half, which is why it is called a quarter.' },
    { id: 'midday', k: 'quarter', name: 'Rising at midday', ask: 'It rises around midday, is high in the sky in the evening, and sets around the middle of the night.',
      says: 'Quarter! A first quarter moon rises around midday. It is a quarter of the way through its monthly journey.' },
    { id: 'midnight', k: 'quarter', name: 'Rising at midnight', ask: 'It rises around the middle of the night and sets around midday.',
      says: 'Quarter! A last quarter moon, also called a third quarter moon, rises around the middle of the night.' },
    { id: 'most', k: 'gibbous', name: 'Nearly round', ask: 'More than half of it is lit, but not quite all of it.',
      says: 'Gibbous! A gibbous moon is between a half moon and a full moon.' },
    { id: 'afternoon', k: 'gibbous', name: 'Up before sunset', ask: 'Most of its face is lit. It rises in the afternoon, before sunset, and sets in the early hours, before sunrise.',
      says: 'Gibbous! A waxing gibbous moon rises in the afternoon, and looks brighter in the sky each night.' },
    { id: 'opposite', k: 'full', name: 'Opposite the Sun', ask: 'The Moon is on the far side of Earth from the Sun, so we see all of its lit side.',
      says: 'Full moon! It is opposite the Sun, as seen from Earth, so its whole day side faces us.' },
    { id: 'allnight', k: 'full', name: 'Up all night', ask: 'It rises around sunset and sets around sunrise.',
      says: 'Full moon! A full moon rises around sunset and sets around sunrise.' }
  ];
  var RUN = 3.4, HOLD = 2.4;
  var QS = [
    { id: 'cycle', q: 'How long is it from one new moon to the next?',
      opts: ['About 29.5 days', 'About two weeks', 'About a year'], right: 0,
      why: 'It takes about 29.5 days to go from one new moon to the next.' },
    { id: 'half', q: 'How much of the Moon does the Sun light up?',
      opts: ['Always half of it', 'Only the part we see', 'None of it at night'], right: 0,
      why: 'The Moon is always half lit by the Sun. Its phases are how much of that lit half we can see.' },
    { id: 'wax', q: 'What does waxing mean?',
      opts: ['Getting bigger', 'Getting smaller', 'Staying the same'], right: 0,
      why: 'Waxing means getting bigger. A waxing moon shows a little more each night.' },
    { id: 'wane', q: 'What does waning mean?',
      opts: ['Getting bigger', 'Getting smaller', 'Going out for good'], right: 1,
      why: 'Waning means getting smaller. A waning moon shows a little less each night.' },
    { id: 'rise', q: 'When does a full moon rise?',
      opts: ['Around sunset', 'Around midday', 'Around sunrise'], right: 0,
      why: 'A full moon rises around sunset and sets around sunrise.' },
    { id: 'why', q: 'Why does the Moon seem to change shape?',
      opts: ['Our view of its lit half changes', 'Its shape really changes', 'Earth\u2019s shadow covers part of it'], right: 0,
      why: 'The Moon\u2019s shape does not change. As it travels round Earth, we see more or less of its sunny half.' },
    { id: 'where', q: 'Where is the Moon at new moon?',
      opts: ['In the sky with the Sun', 'Opposite the Sun', 'Behind the stars'], right: 0,
      why: 'At new moon the Moon is in the sky with the Sun, with its night side facing Earth.' },
    { id: 'name', q: 'Why is a half moon called a quarter?',
      opts: ['It is a quarter of the way round', 'It lasts a quarter of a day', 'It is a quarter of the size'], right: 0,
      why: 'A first quarter moon is a quarter of the way through its monthly journey round Earth.' }
  ];
  GG.MOONPHASE_FACTS = [
    'The Moon is always half lit by the Sun. Its phases are how much of that lit half we can see from Earth.',
    'The Moon\u2019s shape does not change during the month. Our view of it changes as it travels round Earth.',
    'It takes about 29.5 days to go from one new moon to the next.',
    'The eight phases are new, waxing crescent, first quarter, waxing gibbous, full, waning gibbous, third quarter and waning crescent.',
    'Waxing means getting bigger, and waning means getting smaller.',
    'At new moon the lit side of the Moon faces the Sun and its night side faces Earth, so we cannot see it.',
    'A full moon is opposite the Sun, as seen from Earth. It rises around sunset and sets around sunrise.',
    'At first quarter the Moon is a quarter of the way through its monthly journey, and we see half of its lit side.',
    'In the Northern Hemisphere, a waxing crescent is a thin curve of light on the right, and a waning crescent is on the left.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('moonphases', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  function label(c, s, x, y, col, mw) {
    cfont(c, '800 16px Nunito, sans-serif');
    nib(c, 'rgba(0,0,0,0.45)', 4); c.strokeText(s, x, y, mw || 220);
    c.fillStyle = col || '#ffffff'; c.fillText(s, x, y, mw || 220);
  }
  function stars(c, a) {
    c.fillStyle = 'rgba(255,255,240,' + (0.8 * a).toFixed(3) + ')';
    for (var i = 0; i < 26; i++) circ(c, 16 + (i * 89) % 388, 46 + (i * 53) % 220, 1 + (i % 3) * 0.6);
  }
  function sun(c, x, y, r) {
    c.fillStyle = 'rgba(255,220,120,0.35)'; circ(c, x, y, r * 1.5);
    c.fillStyle = SUN; circ(c, x, y, r);
    nib(c, SUNEDGE, 2); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
  }
  /* the Moon as we see it: k of its face lit, on the right (s 1) or the
     left (s -1). The dark part is drawn faintly (dk: how dark it shows) */
  function phase(c, x, y, r, k, s, dk) {
    c.fillStyle = 'rgba(58,62,88,' + (dk === undefined ? 1 : dk) + ')'; circ(c, x, y, r);
    if (k <= 0) return;
    c.fillStyle = MOON;
    if (k >= 1) circ(c, x, y, r);
    else {
      /* the sunny edge, then back along the line between day and night:
         it bulges towards the sunny side for a crescent and away for a
         gibbous moon */
      c.beginPath(); c.arc(x, y, r, -Math.PI / 2, Math.PI / 2, s < 0);
      c.ellipse(x, y, Math.max(0.01, r * Math.abs(1 - 2 * k)), r, 0, Math.PI / 2, -Math.PI / 2, (k < 0.5) === (s > 0));
      c.closePath(); c.fill();
    }
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    c.fillStyle = 'rgba(0,0,0,0.08)';
    circ(c, x - r * 0.3, y - r * 0.2, r * 0.2); circ(c, x + r * 0.25, y + r * 0.3, r * 0.15); circ(c, x + r * 0.35, y - r * 0.35, r * 0.1);
    c.restore();
  }
  function land(c, col) {
    c.fillStyle = col; c.beginPath(); c.moveTo(10, 300); c.quadraticCurveTo(110, 278, 210, 296); c.quadraticCurveTo(310, 314, 410, 290); c.lineTo(410, 336); c.lineTo(10, 336); c.closePath(); c.fill();
  }
  function sky(c, top, bottom) {
    var g = c.createLinearGradient(0, 40, 0, 336); g.addColorStop(0, top); g.addColorStop(1, bottom);
    c.fillStyle = g; c.fillRect(10, 40, 400, 296);
  }
  /* the Sun's glow just below the hills */
  function glow(c, x, y) {
    var g = c.createRadialGradient(x, y, 4, x, y, 110);
    g.addColorStop(0, 'rgba(255,200,110,0.85)'); g.addColorStop(1, 'rgba(255,200,110,0)');
    c.fillStyle = g; c.fillRect(x - 110, y - 110, 220, 220);
  }
  /* a small clock face, for the cards about when it rises */
  function clock(c, x, y, h) {
    c.fillStyle = 'rgba(255,255,255,0.92)'; circ(c, x, y, 20);
    nib(c, '#5a5a62', 2); c.beginPath(); c.arc(x, y, 20, 0, TAU); c.stroke();
    var a = (h % 12) / 12 * TAU - Math.PI / 2;
    nib(c, '#2a2a2a', 3); sline(c, x, y, x + Math.cos(a) * 11, y + Math.sin(a) * 11);
    nib(c, '#2a2a2a', 2); sline(c, x, y, x, y - 15);
  }

  /* the sky as it looks for each card */
  function skyScene(c, C) {
    var L = LOOK[C.id];
    switch (C.id) {
      case 'hidden':
        sky(c, '#7ab8e8', DAY); sun(c, 120, 110, 30); land(c, '#5aa84a'); break;
      case 'cycle':
        sky(c, NIGHT, '#1e2648'); stars(c, 1); land(c, '#1e3a24'); break;
      case 'sliver':
      case 'half':
      case 'most':
      case 'opposite':
        sky(c, NIGHT, '#1e2648'); stars(c, 1); land(c, '#1e3a24');
        c.fillStyle = 'rgba(255,255,230,0.12)'; if (L.k > 0.4) circ(c, 210, 150, 70);
        phase(c, 210, 150, 52, L.k, L.s); break;
      case 'evening':
        sky(c, '#2a3060', '#e89a5a'); stars(c, 0.5); glow(c, 330, 300); land(c, '#2a3a24');
        phase(c, 290, 210, 26, L.k, L.s); label(c, 'west', 330, 322); break;
      case 'dawn':
        sky(c, '#1e2648', '#d88a6a'); stars(c, 0.6); glow(c, 90, 300); land(c, '#2a3a24');
        phase(c, 130, 200, 26, L.k, L.s); label(c, 'east', 90, 322); break;
      case 'midday':
        sky(c, '#7ab8e8', DAY); sun(c, 330, 90, 26); land(c, '#5aa84a');
        phase(c, 110, 200, 28, L.k, L.s, 0.08); clock(c, 370, 280, 12); break;
      case 'midnight':
        sky(c, NIGHT, '#1e2648'); stars(c, 1); land(c, '#1e3a24');
        phase(c, 90, 250, 28, L.k, L.s); clock(c, 370, 280, 12); break;
      case 'afternoon':
        sky(c, '#86b8e0', '#f0c890'); sun(c, 350, 230, 24); land(c, '#5aa84a');
        phase(c, 90, 190, 28, L.k, L.s, 0.08); break;
      case 'allnight':
        sky(c, '#2a3060', '#e8a070'); stars(c, 0.4);
        glow(c, 350, 300); sun(c, 350, 300, 22);
        land(c, '#2a3a24'); phase(c, 80, 270, 26, 1, 1); break;
    }
  }
  /* from far above: the Sun's light from the left, Earth in the middle and
     the Moon on its way round, sunny half towards the Sun */
  function above(c, C, t) {
    var L = LOOK[C.id], u = ease(clamp(t / 2.2, 0, 1));
    rect(c, '#0e1228', 10, 40, 400, 296); stars(c, 0.5);
    var g = c.createLinearGradient(10, 0, 90, 0); g.addColorStop(0, 'rgba(255,214,90,0.85)'); g.addColorStop(1, 'rgba(255,214,90,0)');
    c.fillStyle = g; c.fillRect(10, 40, 80, 296);
    label(c, 'sunlight', 56, 330, '#ffe9a0', 90);
    nib(c, 'rgba(255,226,140,0.5)', 2);
    for (var i = 0; i < 4; i++) { var ry = 90 + i * 66; sline(c, 30, ry, 70, ry); sline(c, 70, ry, 62, ry - 5); sline(c, 70, ry, 62, ry + 5); }
    var ex = 230, ey = 180, R = 96;
    nib(c, 'rgba(200,210,255,0.35)', 2); c.setLineDash([5, 7]); c.beginPath(); c.arc(ex, ey, R, 0, TAU); c.stroke(); c.setLineDash([]);
    /* Earth, its sunny half towards the Sun */
    c.fillStyle = '#3a7ac8'; circ(c, ex, ey, 20);
    c.fillStyle = '#5aa84a'; oval(c, ex - 6, ey - 4, 7, 5); oval(c, ex + 6, ey + 6, 6, 4);
    c.save(); c.beginPath(); c.arc(ex, ey, 20, 0, TAU); c.clip(); rect(c, 'rgba(10,14,40,0.6)', ex, ey - 20, 20, 40); c.restore();
    /* the Moon: round from new moon (on the Sun's side) the way it goes */
    var turn = L.a - 0.1 * (1 - u), ang = Math.PI - turn * TAU;
    var mx = ex + Math.cos(ang) * R, my = ey + Math.sin(ang) * R;
    c.fillStyle = 'rgb(58,62,88)'; circ(c, mx, my, 13);
    c.save(); c.beginPath(); c.arc(mx, my, 13, 0, TAU); c.clip(); rect(c, MOON, mx - 14, my - 14, 14, 28); c.restore();
    /* which way it goes round: up on the right, where no card's Moon stands */
    var a0 = -0.12 * Math.PI, a1 = -0.36 * Math.PI, AR = R + 15;
    nib(c, 'rgba(200,210,255,0.7)', 3); c.beginPath(); c.arc(ex, ey, AR, a0, a1, true); c.stroke();
    var ax = ex + Math.cos(a1) * AR, ay = ey + Math.sin(a1) * AR, dx = Math.sin(a1), dy = -Math.cos(a1);
    c.fillStyle = 'rgba(200,210,255,0.7)'; poly(c, [ax + dx * 9, ay + dy * 9, ax - dx * 2 + dy * 6, ay - dy * 2 - dx * 6, ax - dx * 2 - dy * 6, ay - dy * 2 + dx * 6]);
    /* and how it looks from Earth */
    rect(c, 'rgba(255,255,255,0.1)', 334, 250, 70, 80);
    phase(c, 369, 280, 22, L.k, L.s, 0.5);
    cfont(c, '800 15px Nunito, sans-serif'); c.fillStyle = '#dfe4ff'; c.fillText('we see', 369, 318, 66);
    c.globalAlpha *= clamp((t - 1.2) / 0.6, 0, 1);
    label(c, L.nm, 230, 312);
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#1e2240'; c.fillRect(0, 0, CW, CH);
    rect(c, '#b8bcd0', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineCap = 'round'; c.lineJoin = 'round';
    skyScene(c, C);
    var e = play ? clamp((t - 0.3) / 0.6, 0, 1) : 0;
    if (e > 0) { c.save(); c.globalAlpha = e; above(c, C, t - 0.3); c.restore(); }
    c.restore();
  }

  /* the key at the side: the five shapes, the right one lit up */
  var KEYK = { 'new': 0, crescent: 0.18, quarter: 0.5, gibbous: 0.8, full: 1 };
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which phase?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 132 + i * 40, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 18, 156, 36);
      phase(c, 453, y, 12, KEYK[K.id], 1);
      nib(c, '#8a8a9a', 1.2); c.beginPath(); c.arc(453, y, 12, 0, TAU); c.stroke();
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.fillText(K.short, 528, y + 1, 110);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var MP = GG.MoonPhases = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, moonphases: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 111, 1180, 300, 5, true, 2); },
    labelOf: function () { return ['PHASES', 'moon phase board']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out which phase of the Moon' : 'Tap to look at today\u2019s moon phase cards';
    },

    /* ---------- in the world ---------- */
    /* a little dark blue board on a stand with a crescent, a half and a
       full Moon in a row. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#6a4a2a'; c.fillRect(-2, -18, 4, 6);
        c.fillStyle = '#26305a'; c.fillRect(-20, -40, 40, 23);
        c.fillStyle = '#8a6440'; c.fillRect(-20, -41, 40, 2); c.fillRect(-20, -18, 40, 2);
        phase(c, -12, -29, 5, 0.25, 1);
        phase(c, 0, -29, 5, 0.5, 1);
        phase(c, 12, -29, 5, 1, 1);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('mp-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      GG.dr.cardLabel(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(MP, {
    key: 'moonphases', pre: 'mp', per: PER_DAY, order: order, qs: QS, facts: GG.MOONPHASE_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'The Sun always lights half of the Moon. As the Moon goes round Earth, we see more or less of that sunny half. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which phase of the Moon is it?';
    },
    run: 'Watch from far above\u2026', more: 'And a question about the Moon\u2019s phases:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the moon phase board: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(MP, { key: 'moonphases', pre: 'mp', hint: 'Near here there is a little board with pictures of the Moon\u2019s shapes. Which phase of the Moon is each card about?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
