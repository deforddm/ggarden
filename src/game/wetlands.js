/* Guin's Garden - v1.175: Which kind of wetland?

   A little table with a model wetland: a tiny pond with cattails at its
   edge. Each day three cards come up, one at a time, out of twelve:
   cattails and reeds, a marsh that rises and falls with the tides, herons
   and otters, trees standing in water, river floodwater in a forest,
   shrubs by a slow stream, a wetland fed by rain, a carpet of sphagnum
   moss, a pond filling in, a wetland fed by groundwater, one less acidic
   than a bog, and sedges and wildflowers. She says which kind of wetland
   it is: a marsh, a swamp, a bog or a fen. Then the picture comes alive.
   Every fact was checked (December 2026), in the US Environmental
   Protection Agency's "Classification and Types of Wetlands": marshes are
   wetlands frequently or continually covered by water, with soft-stemmed
   plants; non-tidal marshes have lily pads, cattails, reeds and bulrushes,
   home to red-winged blackbirds, great blue herons, otters and muskrats;
   tidal marshes, with smooth cordgrass, are moved by the ocean tides; a
   swamp is any wetland where woody plants grow most, with water-tolerant
   trees such as cypress; forested swamps are often flooded by nearby
   rivers and streams, with wood ducks and river otters; shrub swamps, of
   buttonbush, willow, dogwood and swamp rose, are found along slow streams
   and in floodplains; bogs get all or most of their water from rain and
   snow rather than from runoff, groundwater or streams, and have spongy
   peat, acidic water and a floor covered by a thick carpet of sphagnum
   moss; a bog can form as sphagnum moss grows over a lake or pond and
   slowly fills it; fens are peat-forming wetlands fed by groundwater and by
   drainage from the land upslope; they are less acidic than bogs and have
   more nutrients, and are often covered by grasses, sedges, rushes and
   wildflowers, like the showy lady's slipper.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.wetlands = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'marsh', 'swamp', 'bog'
   or 'fen'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3105;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'marsh', name: 'Marsh', secret: 'Soft-stemmed plants', col: '#6a9a4a' },
    { id: 'swamp', name: 'Swamp', secret: 'Trees and shrubs', col: '#3a6a3a' },
    { id: 'bog', name: 'Bog', secret: 'Fed by rain and snow', col: '#9a5a4a' },
    { id: 'fen', name: 'Fen', secret: 'Fed by groundwater', col: '#3a8a8a' }
  ];
  var CARDS = [
    { id: 'cattail', k: 'marsh', name: 'Cattails and reeds', ask: 'Wet ground, often under water, full of soft-stemmed plants like cattails, reeds, bulrushes and lily pads.',
      says: 'Marsh! Marshes are often covered in water and full of soft-stemmed plants like cattails, reeds and bulrushes.' },
    { id: 'tide', k: 'marsh', name: 'With the tides', ask: 'A grassy wetland by the sea, flooded and drained as the ocean tides come in and go out.',
      says: 'Marsh! Tidal marshes, full of cordgrass, are flooded and drained by the ocean tides.' },
    { id: 'heron', k: 'marsh', name: 'Herons and otters', ask: 'Herons, red-winged blackbirds, otters and muskrats living among the cattails and reeds.',
      says: 'Marsh! Red-winged blackbirds, great blue herons, otters and muskrats live in marshes.' },
    { id: 'trees', k: 'swamp', name: 'Trees in the water', ask: 'A wetland full of woody plants: tall trees like cypress standing in the water.',
      says: 'Swamp! A swamp is any wetland where woody plants, like trees, grow most. Cypress trees grow well in swamps.' },
    { id: 'flood', k: 'swamp', name: 'River floodwater', ask: 'A wet forest often flooded by water from a nearby river, with wood ducks and river otters.',
      says: 'Swamp! Forested swamps are often flooded by nearby rivers. Wood ducks and river otters live in them.' },
    { id: 'shrubs', k: 'swamp', name: 'Shrubs by a stream', ask: 'Willow, dogwood and buttonbush bushes along a slow stream, often standing in water.',
      says: 'Swamp! Shrub swamps, full of bushes like willow, dogwood and buttonbush, are found along slow streams.' },
    { id: 'rain', k: 'bog', name: 'Fed by rain', ask: 'A wetland that gets nearly all its water from rain and snow, not from streams or the ground.',
      says: 'Bog! Bogs get all or most of their water from rain and snow, not from streams or groundwater.' },
    { id: 'moss', k: 'bog', name: 'A carpet of moss', ask: 'Spongy peat under a thick carpet of sphagnum moss, with very acidic water.',
      says: 'Bog! Bogs have spongy peat, acidic water and a thick carpet of sphagnum moss.' },
    { id: 'pond', k: 'bog', name: 'A pond filling in', ask: 'Sphagnum moss slowly growing over a pond until it fills it in.',
      says: 'Bog! A bog can form as sphagnum moss grows over a lake or pond and slowly fills it in.' },
    { id: 'ground', k: 'fen', name: 'Fed by groundwater', ask: 'A peat wetland fed by water seeping up from the ground and draining down from the land around it.',
      says: 'Fen! Fens get their water from groundwater and from the land around them.' },
    { id: 'less', k: 'fen', name: 'Less acidic', ask: 'A peat wetland, less acidic than a bog, with more nutrients in its water.',
      says: 'Fen! Fens are less acidic than bogs and have more nutrients.' },
    { id: 'sedges', k: 'fen', name: 'Sedges and flowers', ask: 'Peat covered in grasses, sedges, rushes and wildflowers, like the showy lady\u2019s slipper orchid.',
      says: 'Fen! Fens are often covered in grasses, sedges, rushes and wildflowers, like the showy lady\u2019s slipper.' }
  ];
  var RUN = 3.2, HOLD = 2.4;
  var QS = [
    { id: 'woody', q: 'A wetland where trees and other woody plants grow most is called a...',
      opts: ['swamp', 'marsh', 'fen'], right: 0,
      why: 'A swamp is any wetland where woody plants, like trees and shrubs, grow most.' },
    { id: 'rain', q: 'Where does a bog get most of its water?',
      opts: ['Rain and snow', 'A river', 'The sea'], right: 0,
      why: 'Bogs get all or most of their water from rain and snow, not from streams or groundwater.' },
    { id: 'moss', q: 'Which plant makes a thick carpet over a bog?',
      opts: ['Sphagnum moss', 'Cattails and reeds', 'Seaweed'], right: 0,
      why: 'A bog has a thick carpet of sphagnum moss over spongy peat.' },
    { id: 'acid', q: 'How is a fen different from a bog?',
      opts: ['It is less acidic', 'It is always frozen', 'It is salty'], right: 0,
      why: 'Fens are less acidic than bogs and have more nutrients.' },
    { id: 'tide', q: 'What floods and drains a tidal marsh?',
      opts: ['The ocean tides', 'Melting glaciers', 'Rain'], right: 0,
      why: 'Tidal marshes are flooded and drained by the ocean tides.' },
    { id: 'soft', q: 'Marshes are full of soft-stemmed plants like...',
      opts: ['cattails and reeds', 'oak trees', 'cactuses'], right: 0,
      why: 'Marshes are full of soft-stemmed plants like cattails, reeds, bulrushes and lily pads.' },
    { id: 'pond', q: 'How can a bog form?',
      opts: ['Moss slowly fills in a pond', 'A river floods a field', 'The sea covers a beach'], right: 0,
      why: 'A bog can form as sphagnum moss grows over a lake or pond and slowly fills it in.' },
    { id: 'fenwater', q: 'Where does a fen get its water?',
      opts: ['Groundwater', 'Only rain and snow', 'The sea'], right: 0,
      why: 'Fens get their water from groundwater and from the land around them, not only from rain.' }
  ];
  GG.WETLAND_FACTS = [
    'Marshes, swamps, bogs and fens are four kinds of wetland.',
    'Marshes are often or always covered in water, and are full of soft-stemmed plants like cattails, reeds, bulrushes and lily pads.',
    'Tidal marshes, with their cordgrass, are flooded and drained by the ocean tides.',
    'A swamp is any wetland where woody plants grow most, like cypress trees, or bushes such as willow and buttonbush.',
    'Forested swamps are often flooded by nearby rivers. Wood ducks and river otters live in them.',
    'Bogs get all or most of their water from rain and snow. They have spongy peat, acidic water and a thick carpet of sphagnum moss.',
    'A bog can form as sphagnum moss slowly grows over a lake or pond and fills it in.',
    'Fens are peat wetlands fed by groundwater and by water draining from the land around them. They are less acidic than bogs, with more nutrients.',
    'Fens are often covered in grasses, sedges, rushes and wildflowers, like the showy lady\u2019s slipper.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('wetlands-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  function cattail(c, x, y, h, t, s) {
    var sw = Math.sin(t * 1.6 + x * 0.05) * 3 * (s || 1);
    nib(c, '#5a8a3a', 2.5); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sw * 0.5, y - h * 0.5, x + sw, y - h); c.stroke();
    c.fillStyle = '#7a4a2a'; oval(c, x + sw, y - h + 14, 4.5, 13);
  }
  function reed(c, x, y, h, t) {
    var sw = Math.sin(t * 1.9 + x * 0.07) * 4;
    nib(c, '#7aa84a', 2); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + sw * 0.4, y - h * 0.6, x + sw, y - h); c.stroke();
  }
  function water(c, x, y, w, h, t, col) {
    rect(c, col || '#4a7a9a', x, y, w, h);
    nib(c, 'rgba(255,255,255,0.35)', 2);
    for (var i = 0; i < 6; i++) { var xx = x + 20 + ((i * 67 + t * 14) % (w - 40)), yy = y + 10 + (i * 23) % Math.max(10, h - 16); sline(c, xx, yy, xx + 18, yy); }
  }
  function lily(c, x, y, r) {
    c.fillStyle = '#4a9a3a'; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, 0.3, TAU - 0.1); c.closePath(); c.fill();
  }
  function tree(c, x, y, h, col) {
    c.fillStyle = '#6a5a3a'; poly(c, [x - 16, y, x + 16, y, x + 5, y - h, x - 5, y - h]);
    c.fillStyle = col || '#4a7a3a'; circ(c, x, y - h - 10, 26); circ(c, x - 18, y - h, 18); circ(c, x + 18, y - h, 18);
  }
  function bush(c, x, y, s, col) {
    c.fillStyle = col || '#4a8a3a'; circ(c, x, y - 14 * s, 18 * s); circ(c, x - 16 * s, y - 6 * s, 13 * s); circ(c, x + 16 * s, y - 6 * s, 13 * s);
  }
  function moss(c, x, y, s, col) {
    nib(c, col, 2.2 * s);
    c.beginPath();
    for (var i = 0; i < 6; i++) { var a = i * TAU / 6; c.moveTo(x, y); c.lineTo(x + Math.cos(a) * 7 * s, y + Math.sin(a) * 4 * s); }
    c.stroke();
    c.fillStyle = col; circ(c, x, y, 2.4 * s);
  }
  function arrow(c, x0, y0, x1, y1, col) {
    nib(c, col, 4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * 8, y1 + Math.sin(a) * 8, x1 + Math.cos(a + 2.4) * 10, y1 + Math.sin(a + 2.4) * 10, x1 + Math.cos(a - 2.4) * 10, y1 + Math.sin(a - 2.4) * 10]);
  }
  function sedge(c, x, y, h) {
    nib(c, '#8aaa5a', 2);
    for (var i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + i * 4, y - h * 0.6, x + i * 9, y - h + Math.abs(i) * 6); c.stroke(); }
  }
  /* each card's picture; t is the time (0 before it runs), e how far in */
  function picture(c, C, t, e) {
    var i, u, x, y, play = e > 0, tt = play ? t : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    switch (C.id) {
      case 'cattail':
        rect(c, '#bfe0f0', 10, 40, 400, 170);
        water(c, 10, 210, 400, 126, tt);
        for (i = 0; i < 4; i++) lily(c, 90 + i * 80, 280 + (i % 2) * 22, 14);
        for (i = 0; i < 10; i++) cattail(c, 30 + i * 40, 226, 90 + (i % 3) * 20, tt, play ? 1 : 0.3);
        for (i = 0; i < 14; i++) reed(c, 20 + i * 29, 222, 70 + (i % 4) * 14, tt);
        break;
      case 'tide':
        rect(c, '#bfe0f0', 10, 40, 400, 296);
        u = play ? 0.5 - 0.5 * Math.cos(t * 1.6) : 0;
        c.fillStyle = '#8a7a5a'; poly(c, [10, 336, 10, 236, 160, 240, 260, 250, 410, 262, 410, 336]);
        rect(c, 'rgba(60,110,150,0.85)', 10, 300 - u * 70, 400, 40 + u * 70);
        for (i = 0; i < 26; i++) { x = 20 + i * 15; reed(c, x, 244 + i * 0.6, 40 + (i % 3) * 10, tt); }
        if (play) { c.fillStyle = '#ffffff'; cfont(c, '800 18px Nunito, sans-serif'); c.fillText(u > 0.5 ? 'the tide comes in' : 'the tide goes out', 210, 80); }
        break;
      case 'heron':
        rect(c, '#bfe0f0', 10, 40, 400, 180);
        water(c, 10, 220, 400, 116, tt);
        for (i = 0; i < 8; i++) cattail(c, 260 + i * 20, 236, 110 + (i % 3) * 14, tt, 0.6);
        /* a great blue heron, standing still in the shallows */
        nib(c, '#5a6a7a', 3); sline(c, 120, 290, 124, 232); sline(c, 136, 290, 132, 232);
        c.fillStyle = '#8a9aaa'; oval(c, 130, 214, 30, 20, -0.25);
        nib(c, '#8a9aaa', 7); c.beginPath(); c.moveTo(146, 204); c.quadraticCurveTo(170, 180, 150, 150); c.stroke();
        c.fillStyle = '#9aaaba'; circ(c, 152, 146, 9); c.fillStyle = '#e8c040'; poly(c, [158, 142, 186, 146, 158, 150]);
        c.fillStyle = '#1a1a1a'; circ(c, 154, 144, 1.6);
        /* a red-winged blackbird on a cattail */
        x = 300; y = 112 - (play ? Math.abs(Math.sin(t * 3)) * 2 : 0);
        c.fillStyle = '#1a1a1a'; oval(c, x, y, 13, 8); circ(c, x + 10, y - 6, 6); poly(c, [x + 15, y - 8, x + 23, y - 6, x + 15, y - 4]);
        c.fillStyle = '#e83a2a'; oval(c, x - 2, y - 3, 6, 3); c.fillStyle = '#f0c030'; oval(c, x - 2, y + 0.5, 6, 1.4);
        if (play) { c.fillStyle = 'rgba(255,255,255,' + e.toFixed(3) + ')'; cfont(c, '800 22px Nunito, sans-serif'); for (i = 0; i < 3; i++) { u = (t * 0.7 + i / 3) % 1; c.fillText('\u266a', x + 24 + u * 16, y - 18 - u * 40); } }
        break;
      case 'trees':
        rect(c, '#a8c8b0', 10, 40, 400, 180);
        water(c, 10, 220, 400, 116, tt, '#3a5a4a');
        for (i = 0; i < 5; i++) { x = 50 + i * 80; tree(c, x, 250 - (i % 2) * 10, 150 + (i % 2) * 20, i % 2 ? '#5a8a4a' : '#4a7a3a'); }
        for (i = 0; i < 8; i++) { c.fillStyle = '#6a5a3a'; poly(c, [30 + i * 50, 262, 38 + i * 50, 262, 34 + i * 50, 248]); }
        if (play) { nib(c, 'rgba(255,255,255,' + (0.4 * e).toFixed(3) + ')', 2); for (i = 0; i < 5; i++) { u = (t * 0.5 + i / 5) % 1; c.beginPath(); c.ellipse(50 + i * 80, 252 - (i % 2) * 10, 20 + u * 26, 4 + u * 4, 0, 0, TAU); c.stroke(); } }
        break;
      case 'flood':
        rect(c, '#b8d4c0', 10, 40, 400, 200); rect(c, '#6a8a4a', 10, 240, 400, 96);
        u = play ? clamp((t - 0.2) / 2.2, 0, 1) : 0;
        c.fillStyle = '#4a7a9a'; poly(c, [330, 336, 360, 240, 410, 240, 410, 336]);
        rect(c, 'rgba(74,122,154,0.85)', 10, 320 - u * 70, 400, 16 + u * 70);
        for (i = 0; i < 4; i++) tree(c, 50 + i * 80, 280, 120 + (i % 2) * 20, '#4a7a3a');
        if (play) arrow(c, 370, 290, 290, 300 - u * 30, 'rgba(255,255,255,0.8)');
        /* a wood duck on the floodwater */
        if (u > 0.3) { x = 150 + Math.sin(t) * 10; y = 318 - u * 70; c.fillStyle = '#8a5a3a'; oval(c, x, y, 13, 6); c.fillStyle = '#2a6a3a'; circ(c, x + 10, y - 7, 6); nib(c, '#ffffff', 2); sline(c, x + 6, y - 4, x + 14, y - 4); c.fillStyle = '#e8503a'; poly(c, [x + 15, y - 8, x + 21, y - 7, x + 15, y - 5]); }
        break;
      case 'shrubs':
        rect(c, '#bfe0f0', 10, 40, 400, 140); rect(c, '#6a8a4a', 10, 180, 400, 156);
        c.fillStyle = '#5a8aa8'; poly(c, [10, 240, 140, 250, 260, 236, 410, 246, 410, 290, 260, 280, 140, 296, 10, 286]);
        nib(c, 'rgba(255,255,255,0.5)', 2);
        for (i = 0; i < 6; i++) { u = ((play ? t * 0.15 : 0) + i / 6) % 1; x = 10 + u * 380; y = 262 + Math.sin(i) * 8; sline(c, x, y, x + 20, y); }
        for (i = 0; i < 6; i++) { bush(c, 30 + i * 72, 246, 1.2, i % 2 ? '#5a9a4a' : '#4a8a3a'); bush(c, 60 + i * 72, 298, 1.1, i % 2 ? '#4a8a3a' : '#5a9a4a'); }
        c.fillStyle = '#f0f0f0'; for (i = 0; i < 6; i++) circ(c, 46 + i * 72, 222, 4);
        break;
      case 'rain':
        rect(c, '#9aa8b8', 10, 40, 400, 200); rect(c, '#6a5a3a', 10, 240, 400, 96);
        c.fillStyle = '#8a7a8a'; oval(c, 120, 80, 70, 24); oval(c, 290, 74, 80, 26);
        c.fillStyle = '#5a6a4a'; oval(c, 210, 260, 170, 30);
        for (i = 0; i < 30; i++) moss(c, 60 + (i * 37) % 300, 252 + (i * 13) % 18, 1, i % 3 ? '#9aba5a' : '#c85a4a');
        nib(c, 'rgba(220,235,255,0.8)', 2);
        for (i = 0; i < 22; i++) { x = 50 + (i * 47) % 320; y = 100 + ((i * 29 + tt * 200) % 140); sline(c, x, y, x - 3, y + 12); }
        if (play) { c.fillStyle = 'rgba(255,255,255,' + e.toFixed(3) + ')'; cfont(c, '800 17px Nunito, sans-serif'); c.fillText('water from rain and snow', 210, 316); }
        break;
      case 'moss':
        rect(c, '#5a4a3a', 10, 40, 400, 296);
        for (i = 0; i < 90; i++) { x = 20 + (i * 53) % 380; y = 50 + (i * 31) % 280; moss(c, x, y, 2, ['#8aba4a', '#a8c85a', '#c8604a', '#7aa83a'][i % 4]); }
        if (play) for (i = 0; i < 8; i++) { u = (t * 0.6 + i / 8) % 1; c.fillStyle = 'rgba(200,230,255,' + (0.8 * (1 - u) * e).toFixed(3) + ')'; circ(c, 40 + i * 48, 300 - u * 40, 4); }
        break;
      case 'pond':
        rect(c, '#6a8a5a', 10, 40, 400, 296);
        u = play ? clamp((t - 0.2) / 2.4, 0, 1) : 0;
        var R = 150 - 120 * u;
        c.fillStyle = '#8aaa5a'; oval(c, 210, 190, 170, 120);
        c.fillStyle = '#3a6a8a'; oval(c, 210, 190, R, R * 0.7);
        for (i = 0; i < 36; i++) { var a = i * TAU / 36, rr = R + 8 + (i % 3) * 6; moss(c, 210 + Math.cos(a) * rr, 190 + Math.sin(a) * rr * 0.7, 1.4, i % 4 ? '#a8c85a' : '#c8604a'); }
        break;
      case 'ground':
        rect(c, '#bfe0f0', 10, 40, 400, 120);
        c.fillStyle = '#8a7a5a'; poly(c, [10, 160, 120, 140, 230, 200, 410, 210, 410, 336, 10, 336]);
        c.fillStyle = '#5a4a32'; poly(c, [200, 206, 410, 212, 410, 250, 220, 246]);
        c.fillStyle = 'rgba(70,130,160,0.8)'; oval(c, 320, 214, 70, 8);
        for (i = 0; i < 6; i++) sedge(c, 230 + i * 30, 210, 30);
        if (play) {
          for (i = 0; i < 3; i++) { u = (t * 0.6 + i / 3) % 1; arrow(c, 250 + i * 50, 320 - u * 50, 250 + i * 50, 300 - u * 50 - 20, 'rgba(90,170,230,' + (0.9 * e).toFixed(3) + ')'); }
          u = (t * 0.5) % 1; arrow(c, 40 + u * 60, 170 + u * 14, 70 + u * 60, 178 + u * 14, 'rgba(90,170,230,' + (0.9 * e).toFixed(3) + ')');
          c.fillStyle = 'rgba(30,60,90,' + e.toFixed(3) + ')'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('groundwater', 120, 300);
        }
        break;
      case 'less':
        rect(c, '#bfe0f0', 10, 40, 400, 140); rect(c, '#6a5a3a', 10, 180, 400, 156);
        c.fillStyle = 'rgba(90,150,170,0.85)'; oval(c, 210, 196, 150, 18);
        for (i = 0; i < 9; i++) sedge(c, 40 + i * 42, 196, 40);
        /* how acidic: a scale, with the marker sliding away from the very acidic end */
        rect(c, '#f4f0e6', 70, 250, 280, 50);
        var g = c.createLinearGradient(80, 0, 340, 0); g.addColorStop(0, '#e8503a'); g.addColorStop(0.5, '#f0c030'); g.addColorStop(1, '#4a9a4a');
        c.fillStyle = g; c.fillRect(80, 262, 260, 14);
        c.fillStyle = '#3a2a1a'; cfont(c, '700 15px Nunito, sans-serif'); c.fillText('very acidic', 120, 290); c.fillText('less acidic', 300, 290);
        u = play ? clamp((t - 0.2) / 1.8, 0, 1) : 0;
        x = 100 + 150 * u; c.fillStyle = '#2a2a2a'; poly(c, [x - 7, 252, x + 7, 252, x, 262]);
        if (play) for (i = 0; i < 8; i++) { c.fillStyle = 'rgba(140,240,120,' + (0.8 * e).toFixed(3) + ')'; circ(c, 90 + i * 34, 196 + Math.sin(t * 3 + i) * 5, 3); }
        break;
      default:
        rect(c, '#bfe0f0', 10, 40, 400, 150); rect(c, '#6a7a4a', 10, 190, 400, 146);
        for (i = 0; i < 12; i++) sedge(c, 25 + i * 33, 250 + (i % 3) * 22, 50 + (i % 2) * 14);
        /* showy lady's slippers: a pink pouch under white petals */
        for (i = 0; i < 3; i++) {
          x = 100 + i * 110; y = 170 + (i % 2) * 20; var bob = play ? Math.sin(t * 2 + i) * 2 : 0;
          nib(c, '#5a8a3a', 3); sline(c, x, y + 80, x, y + 10);
          c.fillStyle = '#ffffff'; oval(c, x - 12, y + bob - 6, 10, 5, -0.4); oval(c, x + 12, y + bob - 6, 10, 5, 0.4); oval(c, x, y + bob - 14, 5, 10);
          c.fillStyle = '#e870a0'; oval(c, x, y + bob + 6, 11, 12);
        }
        for (i = 0; i < 10; i++) { c.fillStyle = ['#f0d040', '#a070e0', '#ffffff'][i % 3]; circ(c, 30 + (i * 41) % 370, 214 + (i * 17) % 60, 4); }
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#2a4a4a'; c.fillRect(0, 0, CW, CH);
    rect(c, '#8ab0a8', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    picture(c, C, play ? t : 0, play ? clamp((t - 0.3) / 0.6, 0, 1) : 0);
    c.restore();
  }

  /* the key at the side: the four kinds, each with its little sign, the one it is lit up */
  function sign(c, id, x, y) {
    if (id === 'marsh') { cattail(c, x - 6, y + 14, 28, 0); cattail(c, x + 6, y + 14, 24, 0); }
    else if (id === 'swamp') { c.save(); c.translate(x, y + 14); c.scale(0.35, 0.35); tree(c, 0, 0, 50); c.restore(); }
    else if (id === 'bog') { moss(c, x - 6, y + 4, 1.3, '#c8604a'); moss(c, x + 7, y + 6, 1.3, '#8aba4a'); nib(c, '#5a8ac8', 2); sline(c, x - 4, y - 14, x - 6, y - 8); sline(c, x + 6, y - 16, x + 4, y - 10); }
    else { sedge(c, x, y + 10, 20); arrow(c, x + 14, y + 14, x + 14, y - 6, '#3a8ac8'); }
  }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which wetland?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 140 + i * 48, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 22, 156, 44);
      sign(c, K.id, 456, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.fillText(K.name, 528, y + 1, 110);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var WT = GG.Wetlands = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, wetlands: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 102, -300, -1180, 5, true, 2); },
    labelOf: function () { return ['WETLAND', 'wetland model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out which kind of wetland' : 'Tap to look at today\u2019s wetland cards';
    },

    /* ---------- in the world ---------- */
    /* a little table with a tiny pond and its cattails. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#4a7a9a'; oval(c, 0, -17, 15, 4);
        c.fillStyle = '#4a9a3a'; circ(c, -4, -17, 2.5); circ(c, 6, -16, 2);
        for (var i = 0; i < 4; i++) {
          var x = 9 + i * 3;
          GG.dr.nib(c, '#5a8a3a', 1.3); GG.dr.sline(c, x, -16, x + (i - 1.5) * 0.6, -30 + (i % 2) * 3);
          c.fillStyle = '#7a4a2a'; oval(c, x + (i - 1.5) * 0.6, -28 + (i % 2) * 3, 1.6, 3.5);
        }
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('wt-stage');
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
  GG.pickTable(WT, {
    key: 'wetlands', pre: 'wt', per: PER_DAY, order: order, qs: QS, facts: GG.WETLAND_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Marshes, swamps, bogs and fens are four kinds of wetland. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which kind of wetland is it?';
    },
    run: 'Watch the wetland\u2026', more: 'And a question about wetlands:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the wetland model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(WT, { key: 'wetlands', pre: 'wt', hint: 'Near here there is a little model of a wetland, with a tiny pond and cattails. Which kind of wetland is each card about?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
