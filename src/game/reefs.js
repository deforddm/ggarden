/* Guin's Garden - v1.176: Which kind of coral reef?

   A little table with a model of a coral reef: a tiny island in a blue
   dish, with a pink ring of coral round it. Each day three cards come up,
   one at a time, out of eleven: a reef growing straight from the shore,
   the most common kind, a reef round a volcanic island, ten thousand years
   of growing, a reef across a lagoon, an island slowly sinking, the reef
   off the Florida Keys, a ring of coral, a volcano sunk under the sea,
   little islands on a ring with gaps, and a round or oval reef. She says
   which kind it is: a fringing reef, a barrier reef or an atoll. Then the
   picture comes alive.
   Every fact was checked (December 2026), in NOAA's National Ocean
   Service: "What are the three main types of coral reefs?": the three
   main types are fringing, barrier and atoll; fringing reefs, the most
   common, grow seaward directly from the shore; barrier reefs also border
   a shoreline, but are separated from it by a lagoon of open, often deep
   water; atolls are usually circular or oval, with an open lagoon in the
   centre. Its Corals tutorial, "Types of reefs": fringing reefs form
   borders along shorelines and around islands; if a fringing reef forms
   round a volcanic island that sinks completely below sea level while the
   coral keeps growing upward, an atoll forms: as the island sinks, the
   fringing reef turns into a barrier reef, and when the island has sunk
   beneath the water it leaves a ring of growing coral with an open lagoon
   in its centre; parts of the reef may rise as islands, and gaps in the
   reef lead into the lagoon; it can take as long as 10,000 years for a
   fringing reef to form, and atoll formation may take as long as 30
   million years. And NOAA's Florida Keys National Marine Sanctuary, "Coral
   Reefs": the three types are fringing reefs, barrier reefs and atolls;
   the sanctuary holds North America's only coral barrier reef; corals are
   animals, related to sea anemones and jellies, and a single coral is made
   up of hundreds to hundreds of thousands of polyps; corals need something
   solid to hold on to, tropical or subtropical warmth and clear water.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.reefs = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'fringing', 'barrier' or
   'atoll'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3135;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'fringing', name: 'Fringing reef', secret: 'Right by the shore', col: '#e8806a' },
    { id: 'barrier', name: 'Barrier reef', secret: 'Across a lagoon', col: '#3a9ad0' },
    { id: 'atoll', name: 'Atoll', secret: 'A ring of coral', col: '#e8b030' }
  ];
  var CARDS = [
    { id: 'shore', k: 'fringing', name: 'Right by the shore', ask: 'A reef growing out to sea straight from the shore.',
      says: 'Fringing reef! Fringing reefs grow out to sea straight from the shore, along coasts and around islands.' },
    { id: 'common', k: 'fringing', name: 'The most common kind', ask: 'The most common kind of coral reef of all.',
      says: 'Fringing reef! Fringing reefs are the most common kind of coral reef.' },
    { id: 'volcano', k: 'fringing', name: 'Round a volcano', ask: 'A reef hugging the shore of a volcanic island, before the island begins to sink.',
      says: 'Fringing reef! A fringing reef can grow round a volcanic island. If the island sinks, the reef can become a barrier reef, then an atoll.' },
    { id: 'years', k: 'fringing', name: '10,000 years', ask: 'A reef along the shore that can take as long as 10,000 years to form.',
      says: 'Fringing reef! It can take as long as 10,000 years for a fringing reef to form.' },
    { id: 'lagoon', k: 'barrier', name: 'Across a lagoon', ask: 'A reef following the shore further out, with a lagoon of open, often deep water between.',
      says: 'Barrier reef! Barrier reefs border the shore further out, across a lagoon of open, often deep water.' },
    { id: 'sinking', k: 'barrier', name: 'A sinking island', ask: 'A reef left further from the land as the island inside it slowly sinks.',
      says: 'Barrier reef! As an island slowly sinks, the fringing reef round it turns into a barrier reef.' },
    { id: 'florida', k: 'barrier', name: 'The Florida Keys', ask: 'North America\u2019s only coral reef of this kind, off the Florida Keys.',
      says: 'Barrier reef! North America\u2019s only coral barrier reef is off the Florida Keys.' },
    { id: 'ring', k: 'atoll', name: 'A ring of coral', ask: 'A ring of coral with an open lagoon in its middle.',
      says: 'Atoll! An atoll is a ring of growing coral with an open lagoon in its centre.' },
    { id: 'sunk', k: 'atoll', name: 'A volcano sunk', ask: 'Coral still growing upward after the volcanic island it grew round has sunk right under the sea.',
      says: 'Atoll! When a volcanic island sinks right under the sea while its coral keeps growing upward, an atoll forms.' },
    { id: 'islets', k: 'atoll', name: 'Islands on a ring', ask: 'Parts of a ring of coral showing above the sea as little islands, with gaps leading into the middle.',
      says: 'Atoll! Parts of an atoll can rise above the sea as islands, and gaps in the reef lead into the lagoon in the middle.' },
    { id: 'shape', k: 'atoll', name: 'Round or oval', ask: 'A reef that is usually round or oval, with no island in its middle.',
      says: 'Atoll! Atolls are usually round or oval, with a lagoon in the middle.' }
  ];
  var RUN = 3.2, HOLD = 2.4;
  var QS = [
    { id: 'common', q: 'Which kind of coral reef is the most common?',
      opts: ['Fringing reefs', 'Atolls', 'Barrier reefs'], right: 0,
      why: 'Fringing reefs are the most common kind of coral reef.' },
    { id: 'animal', q: 'What is a coral?',
      opts: ['An animal', 'A kind of rock', 'A plant'], right: 0,
      why: 'Corals are animals, related to sea anemones and jellies.' },
    { id: 'polyps', q: 'A coral is made of many tiny animals called...',
      opts: ['polyps', 'pebbles', 'petals'], right: 0,
      why: 'A single coral is made of hundreds to hundreds of thousands of tiny animals called polyps.' },
    { id: 'lagoon', q: 'What lies between a barrier reef and the shore?',
      opts: ['A lagoon of open water', 'A desert', 'A mountain'], right: 0,
      why: 'Barrier reefs are separated from the shore by a lagoon of open, often deep water.' },
    { id: 'middle', q: 'What is in the middle of an atoll?',
      opts: ['A lagoon', 'A volcano that is still erupting', 'A forest'], right: 0,
      why: 'An atoll is a ring of coral with an open lagoon in its centre.' },
    { id: 'warm', q: 'Coral reefs grow best in water that is...',
      opts: ['warm and clear', 'cold and muddy', 'icy and dark'], right: 0,
      why: 'Corals grow best in warm, clear water, with something solid to hold on to.' },
    { id: 'florida', q: 'Where is North America\u2019s only coral barrier reef?',
      opts: ['The Florida Keys', 'The coast of Alaska', 'The Great Lakes'], right: 0,
      why: 'North America\u2019s only coral barrier reef is off the Florida Keys.' },
    { id: 'sinks', q: 'An atoll forms when a volcanic island...',
      opts: ['sinks below the sea', 'grows taller', 'turns to sand'], right: 0,
      why: 'When a volcanic island sinks right under the sea while its coral keeps growing upward, an atoll forms.' }
  ];
  GG.REEF_FACTS = [
    'The three main kinds of coral reef are fringing reefs, barrier reefs and atolls.',
    'Corals are animals, related to sea anemones and jellies. A single coral is made of hundreds to hundreds of thousands of tiny animals called polyps.',
    'Corals grow best in warm, clear water, with something solid to hold on to.',
    'Fringing reefs are the most common kind. They grow out to sea straight from the shore, along coasts and around islands.',
    'It can take as long as 10,000 years for a fringing reef to form.',
    'Barrier reefs border the shore further out, across a lagoon of open, often deep water.',
    'North America\u2019s only coral barrier reef is off the Florida Keys.',
    'If a volcanic island with a fringing reef slowly sinks, the reef becomes a barrier reef. When the island sinks right under the sea, a ring of coral is left: an atoll.',
    'Atolls are usually round or oval, with a lagoon in the middle. An atoll can take as long as 30 million years to form.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('reefs-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  var SEA = '#2a7ab8', SHALLOW = '#5ac0d8', CORAL = '#f08a7a', SAND = '#f0dca0', GREEN = '#5aa04a';
  /* an island seen from above: sand, then green */
  function island(c, x, y, rx, ry) {
    c.fillStyle = SAND; oval(c, x, y, rx, ry);
    c.fillStyle = GREEN; oval(c, x, y - ry * 0.08, rx * 0.72, ry * 0.68);
  }
  /* a ring of coral seen from above, rx by ry, made of little blobs */
  function ring(c, x, y, rx, ry, n, t, gaps, sz) {
    for (var i = 0; i < n; i++) {
      var a = i * TAU / n;
      if (gaps && gaps.some(function (g) { return Math.abs(((a - g + Math.PI * 3) % TAU) - Math.PI) < 0.22; })) continue;
      var px = x + Math.cos(a) * rx, py = y + Math.sin(a) * ry, s = (4.5 + ((i * 7) % 3)) * (sz || 1);
      c.fillStyle = i % 3 ? CORAL : '#f0b06a'; circ(c, px, py, s + (t ? Math.sin(t * 3 + i) * 0.6 : 0));
    }
  }
  function sea(c, col) { rect(c, col || SEA, 10, 40, 400, 296); }
  function waves(c, t, a) {
    nib(c, 'rgba(255,255,255,' + a + ')', 2);
    for (var i = 0; i < 8; i++) { var x = 20 + ((i * 97 + t * 30) % 380), y = 60 + (i * 41) % 260; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8, y - 4, x + 16, y); c.stroke(); }
  }
  /* the side view: sky, sea with its surface at y=170 */
  function side(c) { rect(c, '#bfe4f8', 10, 40, 400, 130); rect(c, SEA, 10, 170, 400, 166); nib(c, 'rgba(255,255,255,0.7)', 2); sline(c, 10, 170, 410, 170); }
  /* a volcanic island from the side, its top h above the sea's surface (h may be below it) */
  function cone(c, x, h, w) {
    c.fillStyle = '#8a6a4a'; poly(c, [x - w, 336, x - w * 0.2, 170 - h, x + w * 0.2, 170 - h, x + w, 336]);
    if (h > 6) { c.fillStyle = GREEN; poly(c, [x - w * 0.2 - (h + 10) * w / 400, 170 - h + 12, x - w * 0.2, 170 - h, x + w * 0.2, 170 - h, x + w * 0.2 + (h + 10) * w / 400, 170 - h + 12]); }
  }
  /* a reef from the side: old coral rock, deep, wider at its foot, with
     living coral heads along its top, just under the surface */
  function coralSide(c, x0, x1, top, deep) {
    c.fillStyle = '#c8a888'; poly(c, [x0, top + 6, x1, top + 6, x1 + deep * 0.18, top + 6 + deep, x0 - deep * 0.18, top + 6 + deep]);
    for (var x = x0; x <= x1; x += 8) { c.fillStyle = Math.round(x / 8) % 2 ? CORAL : '#f0b06a'; circ(c, x, top + 7, 5.5); }
  }
  function boat(c, x, y) {
    c.fillStyle = '#ffffff'; poly(c, [x - 12, y, x + 12, y, x + 8, y + 6, x - 8, y + 6]);
    nib(c, '#6a4a2a', 1.5); sline(c, x, y, x, y - 18); c.fillStyle = '#f0e0c0'; poly(c, [x + 1, y - 17, x + 11, y - 3, x + 1, y - 3]);
  }
  function palm(c, x, y) {
    nib(c, '#8a6a3a', 2); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 3, y - 8, x + 1, y - 16); c.stroke();
    nib(c, '#3a8a3a', 2.5); for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + (i - 2) * 0.6; c.beginPath(); c.moveTo(x + 1, y - 16); c.quadraticCurveTo(x + 1 + Math.cos(a) * 6, y - 16 + Math.sin(a) * 6 - 2, x + 1 + Math.cos(a) * 10, y - 16 + Math.sin(a) * 10 + 4); c.stroke(); }
  }
  /* each card's picture; t is the time (0 before it runs), e how far in */
  function picture(c, C, t, e) {
    var i, u, x, y, play = e > 0, tt = play ? t : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    switch (C.id) {
      case 'shore':
        sea(c); waves(c, tt, 0.4);
        c.fillStyle = SHALLOW; oval(c, 200, 190, 118, 84);
        island(c, 200, 190, 96, 66);
        u = play ? e : 0.5;
        ring(c, 200, 190, 96 + 10 * u, 66 + 10 * u, 40, tt);
        break;
      case 'common':
        sea(c); waves(c, tt, 0.4);
        var IS = [[90, 110, 40, 26], [250, 90, 56, 32], [340, 220, 46, 30], [140, 250, 60, 40], [300, 300, 24, 16]];
        for (i = 0; i < IS.length; i++) {
          var I = IS[i]; c.fillStyle = SHALLOW; oval(c, I[0], I[1], I[2] + 14, I[3] + 12);
          island(c, I[0], I[1], I[2], I[3]);
          if (!play || i < Math.ceil(e * IS.length)) ring(c, I[0], I[1], I[2] + 6, I[3] + 6, 22, tt);
        }
        break;
      case 'volcano':
        side(c);
        cone(c, 210, 100, 170);
        coralSide(c, 90, 124, 174, 34); coralSide(c, 296, 330, 174, 34);
        if (play) { c.fillStyle = 'rgba(255,255,255,' + (0.9 * e).toFixed(3) + ')'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('coral right at the shore', 210, 320); }
        break;
      case 'years':
        sea(c); c.fillStyle = SHALLOW; oval(c, 200, 230, 150, 70);
        island(c, 200, 240, 130, 56);
        u = play ? clamp((t - 0.2) / 2.2, 0, 1) : 0;
        ring(c, 200, 240, 130 + 8 * u, 56 + 8 * u, Math.round(10 + 34 * u), tt);
        c.fillStyle = '#ffffff'; cfont(c, '800 34px Nunito, sans-serif');
        var yrs = Math.round(10000 * u / 100) * 100;
        c.fillText((yrs >= 1000 ? Math.floor(yrs / 1000) + ',' + ('00' + (yrs % 1000)).slice(-3) : String(yrs)) + ' years', 210, 100);
        break;
      case 'lagoon':
        sea(c); waves(c, tt, 0.35);
        c.fillStyle = SHALLOW; oval(c, 200, 190, 170, 120);
        island(c, 200, 190, 80, 54);
        ring(c, 200, 190, 170, 120, 54, tt);
        if (play) { u = (t * 0.25) % 1; boat(c, 200 + Math.cos(u * TAU) * 125, 190 + Math.sin(u * TAU) * 88); }
        break;
      case 'sinking':
        side(c);
        u = play ? clamp((t - 0.2) / 2.4, 0, 1) : 0;
        c.fillStyle = 'rgba(90,192,216,0.6)'; rect(c, 'rgba(90,192,216,0.6)', 110, 170, 200, 40 * u);
        cone(c, 210, 100 - 70 * u, 170);
        coralSide(c, 90, 124, 174, 34 + 70 * u); coralSide(c, 296, 330, 174, 34 + 70 * u);
        if (play) { nib(c, 'rgba(255,255,255,' + e.toFixed(3) + ')', 3); sline(c, 210, 80, 210, 120); poly(c, [204, 112, 210, 124, 216, 112]); }
        break;
      case 'florida':
        sea(c, '#3a8ac0');
        c.fillStyle = SAND; poly(c, [10, 40, 150, 40, 140, 90, 110, 130, 60, 150, 10, 150]);
        c.fillStyle = GREEN; poly(c, [10, 40, 130, 40, 120, 80, 90, 115, 40, 130, 10, 130]);
        for (i = 0; i < 9; i++) { x = 120 + i * 30; y = 140 + i * 16 + i * i * 1.2; c.fillStyle = SAND; oval(c, x, y, 12, 5, 0.5); c.fillStyle = GREEN; oval(c, x, y, 7, 3, 0.5); }
        c.fillStyle = 'rgba(90,192,216,0.5)'; for (i = 0; i < 9; i++) oval(c, 140 + i * 30, 170 + i * 16 + i * i * 1.2, 18, 10, 0.5);
        for (i = 0; i < 30; i++) { u = i / 29; c.fillStyle = i % 3 ? CORAL : '#f0b06a'; circ(c, 160 + u * 250, 186 + u * 120 + u * u * 40 + (play ? Math.sin(t * 3 + i) * 0.6 : 0), 5); }
        c.fillStyle = '#ffffff'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('the Florida Keys', 290, 120);
        break;
      case 'ring':
        sea(c); waves(c, tt, 0.4);
        c.fillStyle = SHALLOW; oval(c, 200, 190, 140, 104);
        ring(c, 200, 190, 140, 104, 50, tt);
        if (play) { c.fillStyle = 'rgba(255,255,255,' + (0.9 * e).toFixed(3) + ')'; cfont(c, '800 18px Nunito, sans-serif'); c.fillText('a lagoon', 200, 194); }
        break;
      case 'sunk':
        side(c);
        u = play ? clamp((t - 0.2) / 2.4, 0, 1) : 0;
        cone(c, 210, 30 - 90 * u, 170);
        c.fillStyle = 'rgba(90,192,216,0.6)'; rect(c, 'rgba(90,192,216,0.6)', 70, 170, 280, 30 + 40 * u);
        coralSide(c, 90, 124, 174, 104 + 60 * u); coralSide(c, 296, 330, 174, 104 + 60 * u);
        if (play) { c.fillStyle = 'rgba(255,255,255,' + e.toFixed(3) + ')'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('the coral keeps growing up', 210, 110); }
        break;
      case 'islets':
        sea(c); waves(c, tt, 0.4);
        c.fillStyle = SHALLOW; oval(c, 200, 190, 140, 104);
        var gaps = [0.3, 2.6, 4.4];
        ring(c, 200, 190, 140, 104, 50, tt, gaps);
        var spots = [1.2, 3.5, 5.4];
        for (i = 0; i < spots.length; i++) { x = 200 + Math.cos(spots[i]) * 140; y = 190 + Math.sin(spots[i]) * 104; c.fillStyle = SAND; oval(c, x, y, 18, 9); palm(c, x - 2, y); palm(c, x + 7, y + 2); }
        if (play) { u = clamp((t - 0.2) / 2.2, 0, 1); x = 200 + Math.cos(0.3) * (190 - 120 * u); y = 190 + Math.sin(0.3) * (140 - 90 * u); boat(c, x, y); }
        break;
      default:
        sea(c); waves(c, tt, 0.4);
        c.fillStyle = SHALLOW; oval(c, 110, 190, 76, 76); oval(c, 300, 190, 92, 60);
        ring(c, 110, 190, 76, 76, 34, tt); ring(c, 300, 190, 92, 60, 34, tt);
        if (play) {
          c.save(); c.setLineDash([6, 6]); nib(c, 'rgba(255,255,255,' + e.toFixed(3) + ')', 2);
          c.beginPath(); c.ellipse(110, 190, 90, 90, 0, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(300, 190, 106, 74, 0, 0, TAU); c.stroke(); c.restore();
          c.fillStyle = 'rgba(255,255,255,' + e.toFixed(3) + ')'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('round', 110, 300); c.fillText('oval', 300, 300);
        }
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#1e4a6a'; c.fillRect(0, 0, CW, CH);
    rect(c, '#8ab8c8', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    picture(c, C, play ? t : 0, play ? clamp((t - 0.3) / 0.6, 0, 1) : 0);
    c.restore();
  }

  /* the key at the side: the three kinds from above, the one it is lit up */
  function sign(c, id, x, y) {
    c.fillStyle = SEA; circ(c, x, y, 20);
    if (id === 'fringing') { island(c, x, y, 12, 10); ring(c, x, y, 12.5, 10.5, 16, 0, null, 0.38); }
    else if (id === 'barrier') { c.fillStyle = SHALLOW; circ(c, x, y, 16); island(c, x, y, 8, 7); ring(c, x, y, 16, 16, 20, 0, null, 0.38); }
    else { c.fillStyle = SHALLOW; circ(c, x, y, 16); ring(c, x, y, 16, 16, 20, 0, null, 0.38); }
  }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which reef?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 150 + i * 62, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 28, 156, 56);
      sign(c, K.id, 458, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.fillText(K.name, 530, y + 1, 104);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var RF = GG.Reefs = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, reefs: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 103, 1180, -300, 5, true, 2); },
    labelOf: function () { return ['REEF', 'reef model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out which kind of coral reef' : 'Tap to look at today\u2019s coral reef cards';
    },

    /* ---------- in the world ---------- */
    /* a little table with a blue dish, a tiny island and a pink ring of coral. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#d8e8f0'; oval(c, 0, -17, 17, 5.5);
        c.fillStyle = SEA; oval(c, 0, -18, 15, 4.5);
        c.fillStyle = SHALLOW; oval(c, 0, -18.5, 10, 3.2);
        for (var i = 0; i < 14; i++) { var a = i * TAU / 14; c.fillStyle = i % 2 ? CORAL : '#f0b06a'; circ(c, Math.cos(a) * 10, -18.5 + Math.sin(a) * 3.2, 1.2); }
        c.fillStyle = SAND; oval(c, 0, -19.5, 4, 1.6); c.fillStyle = GREEN; circ(c, 0, -21, 1.8);
        GG.dr.nib(c, '#8a6a3a', 0.8); GG.dr.sline(c, 1, -20, 2, -26); c.fillStyle = '#3a8a3a'; oval(c, 2, -26.5, 3, 1.2, 0.2);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('rz-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      GG.dr.cardLabel(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(RF, {
    key: 'reefs', pre: 'rz', per: PER_DAY, order: order, qs: QS, facts: GG.REEF_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'The three main kinds of coral reef are fringing reefs, barrier reefs and atolls. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which kind of reef is it?';
    },
    run: 'Watch the reef\u2026', more: 'And a question about coral reefs:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the reef model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(RF, { key: 'reefs', pre: 'rz', hint: 'Near here there is a little model of a coral reef, a tiny island in a blue dish. Which kind of reef is each card about?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
