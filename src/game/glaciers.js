/* Guin's Garden - v1.177: Which kind of glacier?

   A little table with a model glacier: a tongue of ice between two snowy
   peaks. Each day three cards come up, one at a time, out of twelve: ice
   covering Antarctica, a dome spreading every way, ice the size of a
   continent, a giant tongue of ice, ice between valley walls, a glacier up
   in the mountains, ice reaching the sea, icebergs breaking off, Chenega
   Glacier, a fan of ice, ice spreading out onto a plain, and Malaspina
   Glacier. She says which kind of glacier it is: an ice sheet, a valley
   glacier, a tidewater glacier or a piedmont glacier. Then the picture
   comes alive.
   Every fact was checked (December 2026), in the National Snow and Ice
   Data Center's "Science of glaciers" and the US Geological Survey's
   "Glacier types" (Open-File Report 2004-1216): a glacier forms when snow
   accumulates over time, turns to ice, and begins to flow outwards and
   downwards under the pressure of its own weight; glaciers move by
   internal deformation of the ice and by sliding over the rocks and
   sediments at the base; the only ice sheets on Earth cover Antarctica and
   Greenland; ice sheets are enormous masses of ice and snow over 50,000
   square kilometres; an ice sheet spreads from its centre, typically in
   all directions; ice caps are miniature ice sheets, under 50,000 square
   kilometres; valley glaciers spill down valleys, looking like giant
   tongues, and flow for all or most of their length within the walls of a
   mountain valley; they are also called alpine or mountain glaciers, and
   alpine glaciers develop in high mountains; tidewater glaciers are valley
   glaciers that flow far enough to reach the sea, and typically calve ice
   to make icebergs; Chenega Glacier, in Alaska, is a tidewater glacier;
   piedmont glaciers are fan- or lobe-shaped glaciers at the front of a
   mountain range, formed when valley glaciers flow out of a valley onto a
   plain and spread out; the 30-mile (about 48 km) wide Malaspina Glacier
   is the largest in Alaska; a hanging glacier starts high on the wall of a
   valley and comes only part of the way down, and its ice and snow reach
   the valley floor by avalanches and icefalls.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.glaciers = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'sheet', 'valley', 'tide'
   or 'pied'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3165;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var ICE = '#eef6fb', ICE2 = '#c4dcec', CRACK = '#8ab4d0', ROCK = '#7a7a84', SEA = '#2f6a9a', SKY = '#cfe6f4';
  var KINDS = [
    { id: 'sheet', name: 'Ice sheet', short: 'Ice sheet', secret: 'Covers a continent', col: '#e8f4fb' },
    { id: 'valley', name: 'Valley glacier', short: 'Valley', secret: 'Fills a mountain valley', col: '#9ab8d0' },
    { id: 'tide', name: 'Tidewater glacier', short: 'Tidewater', secret: 'Reaches the sea', col: '#3a7aaa' },
    { id: 'pied', name: 'Piedmont glacier', short: 'Piedmont', secret: 'Spreads out on a plain', col: '#7aa86a' }
  ];
  var CARDS = [
    { id: 'antarc', k: 'sheet', name: 'Covering Antarctica', ask: 'Ice so huge that it covers the land of Antarctica.',
      says: 'Ice sheet! The only ice sheets on Earth cover Antarctica and Greenland.' },
    { id: 'dome', k: 'sheet', name: 'Spreading every way', ask: 'A giant dome of ice that spreads out from its middle in every direction at once.',
      says: 'Ice sheet! An ice sheet spreads out from its centre, usually in every direction.' },
    { id: 'huge', k: 'sheet', name: 'Continent-sized', ask: 'A mass of ice and snow so big that it covers more than 50,000 square kilometres.',
      says: 'Ice sheet! Ice sheets cover more than 50,000 square kilometres. Smaller ones are called ice caps.' },
    { id: 'tongue', k: 'valley', name: 'A giant tongue', ask: 'A long river of ice spilling down between two mountains, looking like a giant tongue.',
      says: 'Valley glacier! Valley glaciers spill down mountain valleys, looking like giant tongues.' },
    { id: 'walls', k: 'valley', name: 'Between the walls', ask: 'Ice that flows for all or most of its length between the rocky walls of a mountain valley.',
      says: 'Valley glacier! A valley glacier flows for all or most of its length inside a mountain valley.' },
    { id: 'alpine', k: 'valley', name: 'Up in the mountains', ask: 'A glacier high up among the peaks. People also call this kind an alpine glacier or a mountain glacier.',
      says: 'Valley glacier! Valley glaciers are also called alpine or mountain glaciers. They form high in the mountains.' },
    { id: 'sea', k: 'tide', name: 'Reaching the sea', ask: 'A glacier that flows down a valley and keeps going until its end reaches the sea.',
      says: 'Tidewater glacier! Tidewater glaciers are valley glaciers that flow far enough to reach the sea.' },
    { id: 'berg', k: 'tide', name: 'Icebergs break off', ask: 'Big chunks of ice break off the end of the glacier, splash into the sea and float away.',
      says: 'Tidewater glacier! Tidewater glaciers calve: chunks break off their ends and float away as icebergs.' },
    { id: 'chenega', k: 'tide', name: 'Chenega Glacier', ask: 'Chenega Glacier in Alaska comes down from the mountains and ends in the sea.',
      says: 'Tidewater glacier! Chenega Glacier, in Alaska, is a tidewater glacier.' },
    { id: 'fan', k: 'pied', name: 'A fan of ice', ask: 'A wide glacier shaped like a fan or a rounded lobe, lying at the foot of a mountain range.',
      says: 'Piedmont glacier! A piedmont glacier is a fan- or lobe-shaped glacier at the front of a mountain range.' },
    { id: 'plain', k: 'pied', name: 'Out onto a plain', ask: 'Ice pours out of a narrow mountain valley onto a flat plain, and spreads out wide.',
      says: 'Piedmont glacier! Piedmont glaciers form when valley glaciers flow out onto flat plains and spread out.' },
    { id: 'malaspina', k: 'pied', name: 'Malaspina Glacier', ask: 'Malaspina Glacier in Alaska spreads out about 48 kilometres wide at the foot of the mountains.',
      says: 'Piedmont glacier! Malaspina Glacier, about 48 kilometres (30 miles) wide, is the biggest piedmont glacier in Alaska.' }
  ];
  var RUN = 3.2, HOLD = 2.4;
  var QS = [
    { id: 'two', q: 'Which two places are covered by ice sheets?',
      opts: ['Antarctica and Greenland', 'Iceland and Japan', 'Alaska and Peru'], right: 0,
      why: 'The only ice sheets on Earth cover Antarctica and Greenland.' },
    { id: 'tongue', q: 'Valley glaciers spill down mountain valleys, looking like giant...',
      opts: ['tongues', 'staircases', 'snowflakes'], right: 0,
      why: 'Valley glaciers spill down mountain valleys, looking much like giant tongues.' },
    { id: 'berg', q: 'What breaks off the end of a tidewater glacier?',
      opts: ['Icebergs', 'Snowballs', 'Volcanoes'], right: 0,
      why: 'Tidewater glaciers calve: chunks of ice break off their ends and float away as icebergs.' },
    { id: 'fan', q: 'What shape is a piedmont glacier?',
      opts: ['A fan or lobe', 'A tall tower', 'A narrow ribbon'], right: 0,
      why: 'A piedmont glacier is fan- or lobe-shaped, and lies at the front of a mountain range.' },
    { id: 'move', q: 'How does a glacier move?',
      opts: ['Its ice flows and it slides over the rock', 'The wind blows it', 'It floats on a river'], right: 0,
      why: 'Glaciers move as the ice itself bends and flows, and by sliding over the rocks and sediment underneath.' },
    { id: 'form', q: 'How does a glacier start?',
      opts: ['Snow piles up and turns to ice', 'Seawater freezes', 'Hail falls'], right: 0,
      why: 'A glacier forms when snow piles up over time, turns to ice, and starts to flow under its own weight.' },
    { id: 'cap', q: 'A small ice sheet, covering less than 50,000 square kilometres, is called...',
      opts: ['an ice cap', 'an iceberg', 'a snowdrift'], right: 0,
      why: 'Ice caps are like small ice sheets, covering less than 50,000 square kilometres.' },
    { id: 'sea', q: 'A tidewater glacier is a valley glacier that flows far enough to reach the...',
      opts: ['sea', 'Moon', 'desert'], right: 0,
      why: 'Tidewater glaciers are valley glaciers that flow far enough to reach the sea.' }
  ];
  GG.GLACIER_FACTS = [
    'Ice sheets, valley glaciers, tidewater glaciers and piedmont glaciers are four kinds of glacier.',
    'A glacier forms when snow piles up over time, turns to ice, and starts to flow outwards and downwards under its own weight.',
    'Glaciers move in two ways: the ice itself bends and flows, and the glacier slides over the rocks and sediment underneath.',
    'The only ice sheets on Earth cover Antarctica and Greenland. An ice sheet covers more than 50,000 square kilometres.',
    'Ice caps are like small ice sheets, covering less than 50,000 square kilometres.',
    'Valley glaciers, also called alpine or mountain glaciers, spill down mountain valleys like giant tongues.',
    'Tidewater glaciers are valley glaciers that flow far enough to reach the sea. Chunks break off their ends as icebergs.',
    'Piedmont glaciers form when valley glaciers flow out onto flat plains and spread out into fan-shaped lobes. Alaska\u2019s Malaspina Glacier is about 48 kilometres wide.',
    'A hanging glacier starts high on the wall of a valley and comes only part of the way down. Its ice and snow reach the valley floor as avalanches and icefalls.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('glaciers-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  /* a mountain with a snowy top */
  function peak(c, x, base, w, h, col) {
    c.fillStyle = col || ROCK; poly(c, [x - w, base, x, base - h, x + w, base]);
    c.fillStyle = '#ffffff'; poly(c, [x - w * 0.3, base - h * 0.7, x, base - h, x + w * 0.3, base - h * 0.7, x + w * 0.12, base - h * 0.62, x - w * 0.05, base - h * 0.72, x - w * 0.16, base - h * 0.63]);
  }
  function arrow(c, x0, y0, x1, y1, col, w) {
    nib(c, col, w || 4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col; poly(c, [x1 + Math.cos(a) * 8, y1 + Math.sin(a) * 8, x1 + Math.cos(a + 2.4) * 10, y1 + Math.sin(a + 2.4) * 10, x1 + Math.cos(a - 2.4) * 10, y1 + Math.sin(a - 2.4) * 10]);
  }
  function waves(c, x, y, w, h, t, col) {
    rect(c, col || SEA, x, y, w, h);
    nib(c, 'rgba(255,255,255,0.35)', 2);
    for (var i = 0; i < 6; i++) { var xx = x + 14 + ((i * 61 + t * 14) % Math.max(20, w - 30)), yy = y + 10 + (i * 23) % Math.max(10, h - 16); sline(c, xx, yy, xx + 16, yy); }
  }
  function berg(c, x, y, s) {
    c.fillStyle = ICE; poly(c, [x - 14 * s, y, x - 9 * s, y - 10 * s, x - 2 * s, y - 14 * s, x + 6 * s, y - 9 * s, x + 14 * s, y]);
    c.fillStyle = 'rgba(196,220,236,0.8)'; poly(c, [x - 14 * s, y, x + 14 * s, y, x + 9 * s, y + 6 * s, x - 10 * s, y + 6 * s]);
  }
  function flake(c, x, y, r) {
    nib(c, '#ffffff', 1.5); c.beginPath();
    for (var i = 0; i < 3; i++) { var a = i * Math.PI / 3; c.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r); c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    c.stroke();
  }
  /* a glacier seen from above: a ribbon of ice down a path, with flow lines */
  function ribbon(c, pts, w, t, play) {
    var i, n = pts.length / 2;
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    nib(c, ICE2, w + 6); c.beginPath(); c.moveTo(pts[0], pts[1]); for (i = 1; i < n; i++) c.lineTo(pts[i * 2], pts[i * 2 + 1]); c.stroke();
    nib(c, ICE, w); c.stroke();
    c.setLineDash([10, 14]); c.lineDashOffset = play ? -t * 14 : 0;
    nib(c, CRACK, 2); c.stroke();
    c.restore();
  }
  function lobe(c, x, y, rx, ry) {
    c.fillStyle = ICE2; oval(c, x, y, rx + 4, ry + 3);
    c.fillStyle = ICE; oval(c, x, y, rx, ry);
  }
  function range(c, y, n, h) {
    for (var i = 0; i < n; i++) peak(c, 10 + (i + 0.5) * 400 / n, y, 400 / n * 0.7, h * (0.8 + 0.25 * ((i * 7) % 3) / 2), i % 2 ? '#8a8a94' : ROCK);
  }

  /* each card's picture; t is the time (0 before it runs), e how far in */
  function picture(c, C, t, e) {
    var i, u, x, y, a, play = e > 0, tt = play ? t : 0;
    c.lineCap = 'round'; c.lineJoin = 'round';
    switch (C.id) {
      case 'antarc':
        waves(c, 10, 40, 400, 296, tt, '#24557f');
        c.fillStyle = ICE2; c.beginPath();
        for (i = 0; i <= 48; i++) { a = i * TAU / 48; u = 112 + 16 * Math.sin(a * 3 + 0.5) + 9 * Math.cos(a * 5); x = 214 + Math.cos(a) * u; y = 196 + Math.sin(a) * u * 0.82; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
        c.closePath(); c.fill();
        c.fillStyle = ICE; c.beginPath();
        for (i = 0; i <= 48; i++) { a = i * TAU / 48; u = 104 + 16 * Math.sin(a * 3 + 0.5) + 9 * Math.cos(a * 5); x = 214 + Math.cos(a) * u; y = 196 + Math.sin(a) * u * 0.82; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
        c.closePath(); c.fill();
        /* the long arm that reaches up towards South America */
        c.fillStyle = ICE; poly(c, [136, 128, 116, 100, 96, 80, 80, 68, 76, 60, 86, 62, 104, 74, 126, 92, 162, 118]);
        if (play) {
          for (i = 0; i < 6; i++) { u = (t * 0.4 + i / 6) % 1; c.fillStyle = 'rgba(255,255,255,' + (0.9 * Math.sin(u * Math.PI) * e).toFixed(3) + ')'; circ(c, 150 + (i * 47) % 140, 150 + (i * 31) % 100, 3); }
          c.fillStyle = 'rgba(40,70,100,' + e.toFixed(3) + ')'; cfont(c, '800 20px Nunito, sans-serif'); c.fillText('Antarctica', 214, 204);
        }
        break;
      case 'dome':
        rect(c, SKY, 10, 40, 400, 296); rect(c, '#6a5a4a', 10, 300, 400, 36);
        c.fillStyle = ICE2; c.beginPath(); c.ellipse(210, 302, 196, 158, 0, Math.PI, TAU); c.fill();
        c.fillStyle = ICE; c.beginPath(); c.ellipse(210, 302, 188, 150, 0, Math.PI, TAU); c.fill();
        for (i = 0; i < 9; i++) { u = ((tt * 0.25) + i / 9) % 1; flake(c, 160 + (i * 29) % 100, 60 + u * 80, 4); }
        if (play) for (i = 0; i < 2; i++) { u = (t * 0.45 + i * 0.5) % 1; x = 40 + u * 110; arrow(c, 210 - x + 30, 250, 210 - x, 250, 'rgba(58,110,160,' + (0.9 * e).toFixed(3) + ')'); arrow(c, 210 + x - 30, 250, 210 + x, 250, 'rgba(58,110,160,' + (0.9 * e).toFixed(3) + ')'); }
        break;
      case 'huge':
        rect(c, '#8a9a6a', 10, 40, 400, 296);
        nib(c, 'rgba(60,70,40,0.35)', 1);
        for (i = 0; i <= 10; i++) { sline(c, 10 + i * 40, 40, 10 + i * 40, 336); }
        for (i = 0; i <= 8; i++) { sline(c, 10, 40 + i * 37, 410, 40 + i * 37); }
        u = play ? ease(clamp((t - 0.2) / 2.2, 0, 1)) : 0.1;
        c.fillStyle = ICE2; oval(c, 210, 176, 26 + 150 * u, 20 + 104 * u);
        c.fillStyle = ICE; oval(c, 210, 176, 21 + 145 * u, 15 + 99 * u);
        if (play) {
          rect(c, 'rgba(255,255,255,0.9)', 110, 290, 200, 34);
          c.fillStyle = '#2a3a4a'; cfont(c, '800 17px Nunito, sans-serif');
          c.fillText(u >= 0.999 ? 'more than 50,000 km\u00b2' : Math.max(1, Math.round(u * 50)) + ',000 km\u00b2', 210, 312);
        }
        break;
      case 'tongue':
        rect(c, SKY, 10, 40, 400, 296);
        c.fillStyle = '#6a6a74'; poly(c, [10, 336, 10, 70, 90, 50, 196, 336]); poly(c, [410, 336, 410, 60, 330, 46, 224, 336]);
        c.fillStyle = '#ffffff'; poly(c, [10, 90, 90, 50, 120, 110, 60, 120]); poly(c, [410, 80, 330, 46, 300, 104, 360, 112]);
        c.fillStyle = ICE2; c.beginPath(); c.moveTo(178, 70); c.quadraticCurveTo(140, 220, 150, 290); c.quadraticCurveTo(210, 336, 270, 290); c.quadraticCurveTo(280, 220, 242, 70); c.closePath(); c.fill();
        c.fillStyle = ICE; c.beginPath(); c.moveTo(184, 70); c.quadraticCurveTo(150, 220, 158, 286); c.quadraticCurveTo(210, 326, 262, 286); c.quadraticCurveTo(270, 220, 236, 70); c.closePath(); c.fill();
        nib(c, CRACK, 2);
        for (i = 0; i < 7; i++) { y = 80 + ((i * 34 + tt * 10) % 220); x = 210; var hw = 24 + (y - 70) * 0.19; c.beginPath(); c.moveTo(x - hw * 0.7, y); c.quadraticCurveTo(x, y + 10, x + hw * 0.7, y); c.stroke(); }
        break;
      case 'walls':
        rect(c, '#7a6a5a', 10, 40, 400, 296);
        for (i = 0; i < 40; i++) { c.fillStyle = i % 2 ? '#6a5a4a' : '#8a7a6a'; circ(c, 20 + (i * 53) % 380, 50 + (i * 37) % 280, 5 + (i % 3) * 3); }
        var path = [];
        for (i = 0; i <= 10; i++) { path.push(210 + Math.sin(i * 0.7) * 50, 30 + i * 32); }
        c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
        nib(c, '#4a3e34', 128); c.beginPath(); c.moveTo(path[0], path[1]); for (i = 1; i <= 10; i++) c.lineTo(path[i * 2], path[i * 2 + 1]); c.stroke();
        c.restore();
        ribbon(c, path, 110, tt, play);
        if (play) for (i = 0; i < 3; i++) { u = (t * 0.3 + i / 3) % 1; var k = Math.floor(u * 9), f = u * 9 - k; x = path[k * 2] + (path[k * 2 + 2] - path[k * 2]) * f; y = path[k * 2 + 1] + (path[k * 2 + 3] - path[k * 2 + 1]) * f; arrow(c, x, y - 16, x, y + 6, 'rgba(58,110,160,' + (0.9 * e).toFixed(3) + ')'); }
        break;
      case 'alpine':
        rect(c, '#9cc8ec', 10, 40, 400, 296); rect(c, '#7a8a6a', 10, 296, 400, 40);
        peak(c, 90, 300, 110, 220, '#7a7a84'); peak(c, 250, 300, 130, 250, '#6a6a74'); peak(c, 380, 300, 90, 190, '#8a8a94');
        /* a little glacier in a hollow below the top */
        c.fillStyle = ICE2; c.beginPath(); c.moveTo(232, 96); c.quadraticCurveTo(214, 160, 222, 210); c.quadraticCurveTo(240, 226, 256, 206); c.quadraticCurveTo(262, 150, 262, 96); c.fill();
        c.fillStyle = ICE; c.beginPath(); c.moveTo(236, 96); c.quadraticCurveTo(220, 160, 226, 206); c.quadraticCurveTo(240, 220, 252, 204); c.quadraticCurveTo(258, 150, 258, 96); c.fill();
        u = play ? t * 12 : 0;
        for (i = 0; i < 5; i++) { x = 10 + ((i * 97 + u) % 460) - 30; c.fillStyle = 'rgba(255,255,255,0.88)'; oval(c, x, 250 + (i % 2) * 14, 46, 13); oval(c, x + 26, 244 + (i % 2) * 14, 26, 11); }
        if (play) { c.fillStyle = 'rgba(255,255,255,' + e.toFixed(3) + ')'; cfont(c, '800 17px Nunito, sans-serif'); c.fillText('high in the mountains', 210, 318); }
        break;
      case 'sea':
        rect(c, SKY, 10, 40, 400, 296);
        peak(c, 60, 260, 90, 200, '#6a6a74'); peak(c, 150, 260, 70, 150, '#7a7a84');
        waves(c, 10, 250, 400, 86, tt);
        c.fillStyle = ICE2; poly(c, [30, 110, 300, 230, 300, 268, 30, 262]);
        c.fillStyle = ICE; poly(c, [30, 104, 294, 226, 294, 250, 30, 250]);
        rect(c, '#b4d4ea', 294, 226, 8, 30);
        nib(c, CRACK, 2); for (i = 0; i < 7; i++) { x = 60 + i * 34 + ((tt * 8) % 34); y = 118 + (x - 30) * 0.45; sline(c, x, y + 4, x - 8, y + 24); }
        if (play) { c.fillStyle = 'rgba(255,255,255,' + e.toFixed(3) + ')'; cfont(c, '800 18px Nunito, sans-serif'); c.fillText('the sea', 356, 300); }
        break;
      case 'berg':
        rect(c, SKY, 10, 40, 400, 296);
        waves(c, 10, 250, 400, 86, tt);
        c.fillStyle = ICE2; poly(c, [10, 96, 208, 102, 204, 262, 10, 262]);
        c.fillStyle = ICE; poly(c, [10, 100, 200, 106, 198, 250, 10, 250]);
        nib(c, CRACK, 2); for (i = 0; i < 5; i++) sline(c, 36 + i * 34, 110, 30 + i * 34, 240);
        u = play ? clamp((t - 0.5) / 0.8, 0, 1) : 0;
        var drift = play ? clamp((t - 1.3) / 1.8, 0, 1) : 0;
        x = 214 + u * 34 + drift * 110; y = 108 + ease(u) * 130;
        c.save(); c.translate(x, y); c.rotate(u * 0.6 + Math.sin(t * 2) * 0.05 * drift);
        c.fillStyle = ICE; poly(c, [-14, 0, 14, 0, 16, 70, -12, 72]); c.fillStyle = ICE2; poly(c, [6, 0, 14, 0, 16, 70, 8, 72]);
        c.restore();
        if (u > 0.95 && drift < 0.6) { nib(c, 'rgba(255,255,255,' + (0.8 * (1 - drift / 0.6)).toFixed(3) + ')', 3); c.beginPath(); c.ellipse(262, 252, 20 + drift * 60, 5 + drift * 10, 0, 0, TAU); c.stroke(); }
        break;
      case 'chenega':
        rect(c, '#24557f', 10, 40, 400, 296);
        c.fillStyle = '#6a6a5a'; poly(c, [10, 40, 250, 40, 230, 120, 260, 200, 200, 336, 10, 336]);
        for (i = 0; i < 8; i++) peak(c, 30 + (i % 4) * 60, 90 + Math.floor(i / 4) * 130, 26, 40, '#7a7a74');
        ribbon(c, [40, 60, 110, 120, 170, 170, 236, 190], 44, tt, play);
        for (i = 0; i < 5; i++) { u = play ? Math.sin(t * 2 + i) * 2 : 0; berg(c, 280 + (i * 37) % 110, 170 + (i * 29) % 110 + u, 0.6 + (i % 3) * 0.2); }
        if (play) { rect(c, 'rgba(255,255,255,' + (0.9 * e).toFixed(3) + ')', 236, 290, 168, 34); c.fillStyle = 'rgba(30,50,80,' + e.toFixed(3) + ')'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Chenega Glacier, Alaska', 320, 312, 160); }
        break;
      case 'fan':
        rect(c, '#7aa86a', 10, 40, 400, 296);
        range(c, 150, 6, 100);
        ribbon(c, [210, 70, 210, 170], 30, tt, play);
        lobe(c, 210, 236, 170, 82);
        nib(c, CRACK, 2); for (i = 0; i < 4; i++) { c.beginPath(); c.ellipse(210, 172, 40 + i * 36, 16 + i * 16, 0, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); }
        if (play) for (i = 0; i < 5; i++) { a = Math.PI * (0.15 + i * 0.175); u = (t * 0.4 + i / 5) % 1; x = 210 + Math.cos(a) * (40 + u * 100); y = 176 + Math.sin(a) * (20 + u * 48); arrow(c, 210 + Math.cos(a) * (20 + u * 100), 176 + Math.sin(a) * (10 + u * 48), x, y, 'rgba(58,110,160,' + (0.85 * e).toFixed(3) + ')', 3); }
        break;
      case 'plain':
        rect(c, '#8ab86a', 10, 40, 400, 296);
        c.fillStyle = '#5a4e44'; poly(c, [10, 40, 186, 40, 186, 150, 10, 110]); poly(c, [410, 40, 234, 40, 234, 150, 410, 110]);
        for (i = 0; i < 6; i++) { c.fillStyle = '#6a5e54'; circ(c, 40 + i * 26, 60 + (i % 3) * 14, 8); circ(c, 260 + i * 26, 60 + (i % 3) * 14, 8); }
        ribbon(c, [210, 40, 210, 156], 40, tt, play);
        u = play ? ease(clamp((t - 0.2) / 2.4, 0, 1)) : 0.15;
        lobe(c, 210, 156 + 70 * u, 26 + 150 * u, 16 + 66 * u);
        c.fillStyle = 'rgba(40,60,30,0.9)'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('flat plain', 340, 318);
        break;
      default:
        rect(c, '#7aa86a', 10, 40, 400, 296);
        range(c, 130, 7, 90);
        for (i = 0; i < 3; i++) ribbon(c, [110 + i * 100, 70, 130 + i * 80, 140], 22, tt, play);
        lobe(c, 210, 214, 186, 80);
        /* stripes of rock carried in the ice, folded as the ice spreads */
        nib(c, 'rgba(90,80,70,0.6)', 3);
        for (i = 0; i < 3; i++) { c.beginPath(); for (var j = 0; j <= 20; j++) { x = 60 + j * 15; y = 170 + i * 26 + Math.sin(j * 1.1 + i + (play ? t * 0.3 : 0)) * 8 * (1 - Math.abs(j - 10) / 12); if (j) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); }
        u = play ? e : 0;
        nib(c, '#2a3a4a', 3); sline(c, 24, 308, 396, 308); sline(c, 24, 300, 24, 316); sline(c, 396, 300, 396, 316);
        if (play) { rect(c, 'rgba(255,255,255,' + (0.9 * u).toFixed(3) + ')', 110, 284, 200, 30); c.fillStyle = 'rgba(30,50,80,' + u.toFixed(3) + ')'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('about 48 km across', 210, 300); }
    }
    c.lineCap = 'butt'; c.lineJoin = 'miter';
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#34506a'; c.fillRect(0, 0, CW, CH);
    rect(c, '#a8c0d0', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    picture(c, C, play ? t : 0, play ? clamp((t - 0.3) / 0.6, 0, 1) : 0);
    c.restore();
  }

  /* the key at the side: the four kinds, each with its little sign, the one it is lit up */
  function sign(c, id, x, y) {
    if (id === 'sheet') { c.fillStyle = ICE2; c.beginPath(); c.ellipse(x, y + 12, 20, 18, 0, Math.PI, TAU); c.fill(); c.fillStyle = ICE; c.beginPath(); c.ellipse(x, y + 12, 17, 15, 0, Math.PI, TAU); c.fill(); }
    else if (id === 'valley') { c.fillStyle = ROCK; poly(c, [x - 20, y + 14, x - 14, y - 14, x - 3, y + 14]); poly(c, [x + 20, y + 14, x + 14, y - 14, x + 3, y + 14]); c.fillStyle = '#ffffff'; poly(c, [x - 6, y - 12, x + 6, y - 12, x + 5, y + 10, x, y + 14, x - 5, y + 10]); }
    else if (id === 'tide') { c.fillStyle = SEA; c.fillRect(x - 20, y + 2, 40, 12); c.fillStyle = ICE; poly(c, [x - 20, y - 14, x + 4, y - 4, x + 4, y + 6, x - 20, y + 6]); berg(c, x + 13, y + 4, 0.35); }
    else { c.fillStyle = ROCK; poly(c, [x - 12, y - 4, x, y - 18, x + 12, y - 4]); c.fillStyle = ICE; poly(c, [x - 3, y - 8, x + 3, y - 8, x + 3, y]); c.fillStyle = ICE2; c.beginPath(); c.ellipse(x, y, 20, 14, 0, 0, Math.PI); c.fill(); c.fillStyle = ICE; c.beginPath(); c.ellipse(x, y, 17, 11, 0, 0, Math.PI); c.fill(); }
  }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which glacier?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 140 + i * 48, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 22, 156, 44);
      sign(c, K.id, 456, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.fillText(K.short, 528, y + 1, 110);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var GC = GG.Glaciers = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, glaciers: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 104, -1180, -300, 5, true, 2); },
    labelOf: function () { return ['GLACIER', 'glacier model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out which kind of glacier' : 'Tap to look at today\u2019s glacier cards';
    },

    /* ---------- in the world ---------- */
    /* a little table with two snowy peaks and a tongue of ice between them. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#d0dce6'; oval(c, 0, -17, 16, 4.5);
        c.fillStyle = '#7a7a84'; poly(c, [-15, -17, -7, -37, 1, -17]); poly(c, [-1, -17, 8, -34, 16, -17]);
        c.fillStyle = '#ffffff'; poly(c, [-10, -30, -7, -37, -4, -30]); poly(c, [5, -28, 8, -34, 11, -28]);
        c.fillStyle = '#c4dcec'; poly(c, [-3, -31, 3, -31, 5, -16, 0, -13, -5, -16]);
        c.fillStyle = '#eef6fb'; poly(c, [-2, -31, 2, -31, 3.5, -16, 0, -14, -3.5, -16]);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('gc-stage');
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
  GG.pickTable(GC, {
    key: 'glaciers', pre: 'gc', per: PER_DAY, order: order, qs: QS, facts: GG.GLACIER_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Ice sheets, valley glaciers, tidewater glaciers and piedmont glaciers are four kinds of glacier. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which kind of glacier is it?';
    },
    run: 'Watch the glacier\u2026', more: 'And a question about glaciers:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the glacier model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(GC, { key: 'glaciers', pre: 'gc', hint: 'Near here there is a little model of a glacier, with a tongue of ice between two snowy peaks. Which kind of glacier is each card about?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
