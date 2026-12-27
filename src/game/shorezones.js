/* Guin's Garden - v1.299: Splash, high, middle or low zone?

   A rocky shore board: on the left of the card, a picture of something
   found on a rocky shore, or of how the sea reaches one part of it, like
   lichens on a rock, acorn barnacles, aggregating anemones or purple sea
   urchins; on the right, a dark board with a rocky shore drawn from the
   side, the sea rising and falling against it between high tide and low
   tide. Each day three cards come up, one at a time, out of twelve, and
   she says which zone of the shore it belongs to: the splash zone (above
   high tide, wet from spray and waves), the high zone (covered only at
   high tide), the middle zone (covered and uncovered twice a day) or the
   low zone (almost always underwater). Then that band of the shore lights
   up in gold.
   It goes with the tide post (v1.187, spring and neap tides), the wave
   tank (v1.199) and the sea life board (v1.263); none of them says where
   on the shore things live.
   Every fact was checked (December 2026):
   - NOAA National Ocean Service, "What is the intertidal zone?": the
     intertidal zone is where the ocean meets the land between high and
     low tides; the spray zone is dampened by ocean spray and high waves,
     and is underwater only during very high tides or severe storms; the
     high intertidal zone floods during the peaks of daily high tides and
     stays dry for long periods between them, and its life (barnacles,
     marine snails, mussels, limpets, shore crabs, hermit crabs) can
     withstand pounding waves; in the middle intertidal zone the tides ebb
     and flow twice a day, and it has a greater variety of plants and
     animals, including sea stars and anemones; the low intertidal zone is
     almost always submerged, except during the lowest spring tides, and
     life is more abundant there because of the protection of the water.
   - US National Park Service, "Intertidal": the spray zone occasionally
     gets splashed; its plants and animals are adapted to living exposed
     to the air, sun, rain and even frost.
   - US National Park Service, Pacific Coast Science and Learning Center,
     "Intertidal ecosystems": the high intertidal zone is inundated only
     during high tides and has rockweed, acorn barnacles, turban snails and
     lined shore crabs; the middle zone is exposed to the air at least once
     a day and has sea lettuce, aggregating anemones, chitons, gooseneck
     barnacles, mussels and ochre stars; the low zone is exposed only
     during very low tides and has coralline algae, giant green anemones,
     purple sea urchins and bat stars.
   - Stanford University, SeaNet, "Rocky shores": aggregating anemones
     (Anthopleura elegantissima) in the mid intertidal; bat stars and
     purple sea urchins in the low intertidal.
   - Smithsonian Ocean, "Seaside lichens": lichens just above the level of
     high tide are consistently sprayed with water, and are typically
     gray, brown or yellow.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.shorezones = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(16,28,36,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6825;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'splash', name: 'Splash zone', short: 'Splash zone', secret: 'Spray from the waves' },
    { id: 'high', name: 'High zone', short: 'High zone', secret: 'Wet at high tide only' },
    { id: 'mid', name: 'Middle zone', short: 'Middle zone', secret: 'Wet and dry each day' },
    { id: 'low', name: 'Low zone', short: 'Low zone', secret: 'Mostly underwater' }
  ];
  var CARDS = [
    { id: 'lichen', k: 'splash', name: 'Grey, yellow lichens', ask: 'Grey, brown or yellow lichens grow on the rocks just above where the high tide reaches.',
      says: 'Splash zone! Lichens just above high tide are sprayed with sea water again and again.' },
    { id: 'spray', k: 'splash', name: 'Damp with spray', ask: 'The highest part of a rocky shore, kept damp by spray and high waves.',
      says: 'Splash zone! It sits above the high tide line, so the sea reaches it only in very high tides or storms.' },
    { id: 'frost', k: 'splash', name: 'Sun, rain and frost', ask: 'Here plants and animals must cope with the air, the sun, rain and even frost.',
      says: 'Splash zone! Life up here lives out in the air, in sun, rain and even frost.' },
    { id: 'acorn', k: 'high', name: 'Acorn barnacles', ask: 'Acorn barnacles and turban snails cling to the rocks here, high up the shore.',
      says: 'High zone! The high zone is underwater only at high tide. Acorn barnacles and turban snails live there.' },
    { id: 'rockweed', k: 'high', name: 'Rockweed', ask: 'Rockweed, a tough seaweed, grows here with lined shore crabs, near the top of the tide\u2019s reach.',
      says: 'High zone! Rockweed lives in the high zone, along with acorn barnacles and lined shore crabs.' },
    { id: 'dry', k: 'high', name: 'Dry for hours', ask: 'The sea floods it at the peak of each high tide, then leaves it dry for a long time.',
      says: 'High zone! It floods only at the peaks of the high tides, so what lives here must stand long dry spells and pounding waves.' },
    { id: 'goose', k: 'mid', name: 'Gooseneck barnacles', ask: 'Gooseneck barnacles grow on stalks here, beside chitons and sea lettuce.',
      says: 'Middle zone! Gooseneck barnacles, chitons, sea lettuce and mussels live in the middle zone.' },
    { id: 'aggr', k: 'mid', name: 'Aggregating anemones', ask: 'Aggregating anemones crowd the rocks in a part of the shore that is out of the water at least once a day.',
      says: 'Middle zone! Aggregating anemones crowd the rocks of the middle zone.' },
    { id: 'twice', k: 'mid', name: 'In and out twice', ask: 'The tide comes in over it and goes out again twice every day.',
      says: 'Middle zone! Here the tides ebb and flow twice a day, and more kinds of plants and animals live than higher up.' },
    { id: 'urchin', k: 'low', name: 'Purple sea urchins', ask: 'Purple sea urchins and coralline algae live on the rocks that are uncovered only at very low tides.',
      says: 'Low zone! Purple sea urchins, bat stars and giant green anemones live in the low zone.' },
    { id: 'bat', k: 'low', name: 'Bat stars', ask: 'Bat stars and giant green anemones live near the bottom of the shore.',
      says: 'Low zone! Bat stars and giant green anemones live in the low zone, out of the water only at very low tides.' },
    { id: 'lowest', k: 'low', name: 'The lowest tides', ask: 'It is almost always underwater, and shows only at the very lowest tides.',
      says: 'Low zone! It is uncovered only at the lowest tides, and life is more plentiful there because the water protects it.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'what', q: 'What is the intertidal zone?',
      opts: ['The shore between high and low tide', 'The deepest part of the sea', 'The middle of a river'], right: 0,
      why: 'The intertidal zone is where the ocean meets the land, between high tide and low tide.' },
    { id: 'most', q: 'Which zone usually has the most life?',
      opts: ['The low zone', 'The splash zone', 'The high zone'], right: 0,
      why: 'Life is most plentiful in the low zone, because the water protects it.' },
    { id: 'lichen', q: 'What grows on the rocks just above high tide?',
      opts: ['Lichens', 'Giant kelp', 'Coral'], right: 0,
      why: 'Grey, brown or yellow lichens grow just above high tide, sprayed again and again by the sea.' },
    { id: 'twice', q: 'How often do the tides cover and uncover the middle zone?',
      opts: ['Twice a day', 'Once a year', 'Never'], right: 0,
      why: 'In the middle zone the tides ebb and flow twice a day.' },
    { id: 'hardy', q: 'What must life in the high zone be able to stand?',
      opts: ['Long dry spells and pounding waves', 'Total darkness', 'Ice all year'], right: 0,
      why: 'The high zone is dry for long spells between high tides, and the waves pound it.' },
    { id: 'bat', q: 'Which of these lives in the low zone?',
      opts: ['Bat stars', 'Rockweed', 'Acorn barnacles'], right: 0,
      why: 'Bat stars live in the low zone. Rockweed and acorn barnacles live high up the shore.' },
    { id: 'goose', q: 'Which barnacles grow on stalks in the middle zone?',
      opts: ['Gooseneck barnacles', 'Acorn barnacles', 'No barnacles'], right: 0,
      why: 'Gooseneck barnacles grow on stalks in the middle zone. Acorn barnacles live in the high zone.' },
    { id: 'spray', q: 'How does the splash zone usually get wet?',
      opts: ['From spray and waves', 'From the high tide', 'From a river'], right: 0,
      why: 'The splash zone is above the high tide line, so it is kept damp by spray and high waves.' }
  ];
  GG.SHORE_FACTS = [
    'The intertidal zone is where the ocean meets the land, between high tide and low tide.',
    'From the top down, a rocky shore has a splash zone, then a high, a middle and a low zone.',
    'The splash zone is kept damp by spray and high waves. Grey, brown or yellow lichens grow on its rocks.',
    'Life in the splash zone has to cope with the air, the sun, rain and even frost.',
    'The high zone floods only at the peaks of the high tides. Acorn barnacles, rockweed and turban snails live there.',
    'In the middle zone the tides ebb and flow twice a day, and more kinds of plants and animals live there.',
    'Gooseneck barnacles, chitons, mussels and aggregating anemones live in the middle zone.',
    'The low zone is almost always underwater, showing only at the lowest tides. Purple sea urchins and bat stars live there.',
    'Life is most plentiful in the low zone, because the water protects it.'
  ];

  /* ---------- small drawings ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function rockBg(c, top, col) {
    c.fillStyle = col || '#6a6258'; c.fillRect(18, top, 184, 302 - top);
    c.fillStyle = 'rgba(0,0,0,0.12)'; for (var i = 0; i < 10; i++) ell(c, 30 + (i * 47) % 170, top + 14 + (i * 31) % (288 - top), 16, 6);
  }
  function sea(c, y, col) {
    c.fillStyle = col || '#3a7ab0'; c.fillRect(18, y, 184, 302 - y);
    nib(c, 'rgba(255,255,255,0.45)', 2); for (var i = 0; i < 6; i++) { c.beginPath(); c.arc(30 + i * 32, y + 2, 10, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); }
  }
  function barnacle(c, x, y, r) {
    c.fillStyle = '#e8e2d2'; c.beginPath(); c.moveTo(x - r, y + r * 0.5); c.lineTo(x - r * 0.45, y - r * 0.7); c.lineTo(x + r * 0.45, y - r * 0.7); c.lineTo(x + r, y + r * 0.5); c.closePath(); c.fill();
    c.fillStyle = '#8a8274'; ell(c, x, y - r * 0.62, r * 0.38, r * 0.16);
    nib(c, 'rgba(90,80,60,0.5)', 1); sline(c, x - r * 0.25, y - r * 0.6, x - r * 0.55, y + r * 0.45); sline(c, x + r * 0.25, y - r * 0.6, x + r * 0.55, y + r * 0.45);
  }
  function urchin(c, x, y, r) {
    nib(c, '#6a2a8a', 2);
    for (var i = 0; i < 22; i++) { var a = i * TAU / 22; sline(c, x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, x + Math.cos(a) * r * 1.35, y + Math.sin(a) * r * 1.35); }
    c.fillStyle = '#7a3a9a'; circ(c, x, y, r * 0.75);
    c.fillStyle = 'rgba(255,255,255,0.18)'; circ(c, x - r * 0.25, y - r * 0.25, r * 0.25);
  }
  function anemone(c, x, y, r, body, tip) {
    c.fillStyle = body; ell(c, x, y, r, r * 0.45);
    nib(c, tip, 2.2);
    for (var i = 0; i < 14; i++) { var a = Math.PI + i * Math.PI / 13; sline(c, x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.25, x + Math.cos(a) * r * 1.05, y + Math.sin(a) * r * 0.75 - r * 0.25); }
    c.fillStyle = 'rgba(40,30,30,0.35)'; ell(c, x, y - r * 0.05, r * 0.25, r * 0.1);
  }
  function batstar(c, x, y, r, col) {
    c.fillStyle = col; c.beginPath();
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.62 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.18)'; circ(c, x, y, r * 0.22);
  }
  var LOOK = {
    lichen: '#9aa8b4', spray: '#8ab8d8', frost: '#b8c8d8', acorn: '#a8c4d8', rockweed: '#9ac0d0', dry: '#a8d0e8',
    goose: '#88b0c8', aggr: '#7aa8c0', twice: '#9ac0d8', urchin: '#2a6a8a', bat: '#2a5a7a', lowest: '#a8c8e0'
  };

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'lichen') {
      rockBg(c, 54, '#5a5650');
      var cols = ['#c8c8b8', '#d8c040', '#9a8a6a', '#e0d060', '#b8b8a8'];
      for (i = 0; i < 16; i++) { c.fillStyle = cols[i % 5]; ell(c, 34 + (i * 53) % 156, 80 + (i * 37) % 150, 10 + i % 4 * 3, 7 + i % 3 * 2); }
      sea(c, 262);
      c.fillStyle = 'rgba(255,255,255,0.8)'; for (i = 0; i < 9; i++) circ(c, 30 + i * 20, 250 - (i % 3) * 6, 2.5);
    } else if (id === 'spray') {
      c.fillStyle = '#5a5650'; c.beginPath(); c.moveTo(18, 120); c.lineTo(120, 110); c.lineTo(150, 170); c.lineTo(202, 230); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      sea(c, 240, '#2a6aa0');
      c.fillStyle = 'rgba(255,255,255,0.9)'; circ(c, 176, 214, 16); circ(c, 160, 196, 12); circ(c, 150, 172, 9); circ(c, 136, 150, 7);
      for (i = 0; i < 14; i++) circ(c, 70 + (i * 29) % 110, 120 + (i * 17) % 60, 2.5);
    } else if (id === 'frost') {
      rockBg(c, 180, '#5a5650');
      c.fillStyle = '#ffd84a'; circ(c, 62, 92, 20); nib(c, '#ffd84a', 3); for (i = 0; i < 8; i++) { var a = i * TAU / 8; sline(c, 62 + Math.cos(a) * 26, 92 + Math.sin(a) * 26, 62 + Math.cos(a) * 34, 92 + Math.sin(a) * 34); }
      c.fillStyle = '#f0f4f8'; circ(c, 140, 88, 16); circ(c, 158, 82, 20); circ(c, 176, 92, 14); c.fillRect(128, 92, 58, 12);
      nib(c, '#3a7ab0', 2.5); for (i = 0; i < 5; i++) sline(c, 134 + i * 11, 112, 130 + i * 11, 128);
      nib(c, '#ffffff', 2); for (i = 0; i < 3; i++) { x = 50 + i * 55; y = 230 + (i % 2) * 20; for (var j = 0; j < 3; j++) { var b = j * Math.PI / 3; sline(c, x - Math.cos(b) * 9, y - Math.sin(b) * 9, x + Math.cos(b) * 9, y + Math.sin(b) * 9); } }
    } else if (id === 'acorn') {
      rockBg(c, 54, '#5e5a52');
      for (i = 0; i < 22; i++) barnacle(c, 34 + (i * 43) % 156, 80 + Math.floor(i / 4) * 38 + (i % 2) * 10, 11 + i % 3 * 2);
    } else if (id === 'rockweed') {
      rockBg(c, 200, '#5e5a52');
      for (i = 0; i < 5; i++) {
        x = 44 + i * 34; nib(c, '#7a6a2a', 6); c.beginPath(); c.moveTo(x, 210);
        c.quadraticCurveTo(x - 16 + i * 4, 160, x + 6, 100 + (i % 2) * 20); c.stroke();
        c.fillStyle = '#9a8a3a'; for (var k = 0; k < 4; k++) ell(c, x + (k % 2 ? 7 : -7) - 2, 190 - k * 24, 7, 5);
      }
    } else if (id === 'dry') {
      c.fillStyle = '#6a6258'; c.beginPath(); c.moveTo(18, 90); c.lineTo(202, 210); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      sea(c, 262, '#3a7ab0');
      for (i = 0; i < 6; i++) barnacle(c, 40 + i * 22, 118 + i * 14, 8);
      nib(c, '#ffffff', 2.5); c.setLineDash([6, 5]); sline(c, 18, 150, 202, 150); c.setLineDash([]);
      c.fillStyle = '#ffd84a'; circ(c, 170, 86, 18);
    } else if (id === 'goose') {
      rockBg(c, 54, '#4e4a44');
      for (i = 0; i < 9; i++) {
        x = 40 + (i % 5) * 34 + (i > 4 ? 17 : 0); y = 150 + (i > 4 ? 60 : 0);
        nib(c, '#5a3a2a', 9); sline(c, x, y + 40, x + (i % 2 ? 4 : -4), y);
        c.fillStyle = '#f0ece0'; c.beginPath(); c.moveTo(x - 10, y + 2); c.lineTo(x, y - 26); c.lineTo(x + 10, y + 2); c.closePath(); c.fill();
        nib(c, '#9a9488', 1.2); sline(c, x, y - 24, x, y + 1);
      }
    } else if (id === 'aggr') {
      rockBg(c, 54, '#4e5048');
      for (i = 0; i < 15; i++) anemone(c, 34 + (i * 41) % 156, 92 + Math.floor(i / 3) * 44 + (i % 2) * 8, 15, '#6a9a5a', '#e890b0');
    } else if (id === 'twice') {
      c.fillStyle = '#6a6258'; c.beginPath(); c.moveTo(18, 100); c.lineTo(202, 230); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      c.fillStyle = 'rgba(58,122,176,0.55)'; c.fillRect(18, 170, 184, 132);
      nib(c, '#ffffff', 3); c.setLineDash([7, 5]); sline(c, 18, 150, 202, 150); sline(c, 18, 230, 202, 230); c.setLineDash([]);
      c.fillStyle = '#ffd84a';
      c.beginPath(); c.moveTo(176, 158); c.lineTo(168, 172); c.lineTo(184, 172); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(176, 222); c.lineTo(168, 208); c.lineTo(184, 208); c.closePath(); c.fill();
      nib(c, '#ffd84a', 4); sline(c, 176, 170, 176, 210);
    } else if (id === 'urchin') {
      c.fillStyle = '#4a7a6a'; c.fillRect(18, 220, 184, 82);
      c.fillStyle = '#d88aa0'; for (i = 0; i < 8; i++) ell(c, 30 + i * 24, 232 + (i % 2) * 12, 10, 6);
      for (i = 0; i < 6; i++) urchin(c, 40 + (i % 3) * 64 + (i > 2 ? 30 : 0), 130 + (i > 2 ? 60 : 0), 16);
    } else if (id === 'bat') {
      c.fillStyle = '#3a5a4a'; c.fillRect(18, 230, 184, 72);
      batstar(c, 70, 140, 34, '#e86a2a'); batstar(c, 150, 200, 28, '#c84a8a'); batstar(c, 160, 100, 22, '#d8a028');
      anemone(c, 60, 240, 26, '#3a9a6a', '#7ad8a0');
    } else if (id === 'lowest') {
      c.fillStyle = '#6a6258'; c.beginPath(); c.moveTo(18, 80); c.lineTo(202, 250); c.lineTo(202, 302); c.lineTo(18, 302); c.closePath(); c.fill();
      sea(c, 276, '#2a6aa0');
      nib(c, '#ffffff', 2.5); c.setLineDash([6, 5]); sline(c, 18, 120, 202, 120); c.setLineDash([]);
      c.fillStyle = '#c84a8a'; batstar(c, 160, 252, 10, '#c84a8a'); urchin(c, 130, 240, 7);
      anemone(c, 96, 226, 9, '#3a9a6a', '#7ad8a0');
    }
    c.restore();
  }

  /* ---------- the board on the right: a rocky shore from the side ---------- */
  var BG = '#101c24';
  var IX = { splash: 238, high: 284, mid: 330, low: 376 }, IY = 86;
  var SX = 218, SY = 136, SW = 180, SH = 136;
  /* each zone's band, from the top: its top and bottom */
  var BAND = { splash: [142, 174], high: [174, 204], mid: [204, 234], low: [234, 262] }, HT = 174, LT = 234;
  /* the shore's edge: where the rock meets the air or the sea at height y */
  function edge(y) { return 262 + (y - 136) * 0.6; }
  function shore(c) {
    c.beginPath(); c.moveTo(SX, SY); c.lineTo(edge(SY), SY);
    for (var y = SY; y <= SY + SH; y += 8) c.lineTo(edge(y) + Math.sin(y * 0.4) * 3, y);
    c.lineTo(SX, SY + SH); c.closePath();
  }
  function sign(c, k, x, y) {
    c.fillStyle = '#060c10'; circ(c, x, y, 15);
    var order = ['splash', 'high', 'mid', 'low'], i = order.indexOf(k);
    for (var j = 0; j < 4; j++) { c.fillStyle = j === i ? '#f4fbff' : 'rgba(120,150,170,0.45)'; c.fillRect(x - 10 + j * 2, y - 11 + j * 6, 20 - j * 2, j === i ? 5 : 3); }
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-shorezones', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#1a3040'; e2.fillRect(SX, SY, SW, SH);
      nib(e2, 'rgba(220,235,245,0.55)', 1.5); e2.setLineDash([5, 4]); sline(e2, SX, HT, SX + SW, HT); sline(e2, SX, LT, SX + SW, LT); e2.setLineDash([]);
    });
    /* the sea, rising and falling between low tide and high tide */
    var lvl = LT - (LT - HT) * (0.5 + 0.5 * Math.sin(t * 0.9));
    c.save(); c.beginPath(); c.rect(SX, SY, SW, SH); c.clip();
    c.fillStyle = 'rgba(42,110,160,0.85)'; c.fillRect(SX, lvl, SW, SY + SH - lvl);
    nib(c, 'rgba(255,255,255,0.6)', 1.6); sline(c, SX, lvl, SX + SW, lvl);
    c.fillStyle = '#5a5450'; shore(c); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.75)'; for (var i = 0; i < 5; i++) circ(c, edge(150) + 6 + (i * 7) % 18, 146 + (i * 11) % 22 + Math.sin(t * 3 + i) * 2, 1.8);
    c.restore();
    var tide = function () {
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(236,244,250,0.9)';
      c.fillText('high tide', SX + SW - 4, HT - 9); c.fillText('low tide', SX + SW - 4, LT + 10);
    };
    if (e <= 0) { tide(); return; }
    var k = C.k, B = BAND[k], g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.save(); shore(c); c.clip();
    c.globalAlpha = 0.45 * g; c.fillStyle = GOLD; c.fillRect(SX, B[0], SW, B[1] - B[0]);
    c.globalAlpha = g; nib(c, GOLD, 3); sline(c, SX, B[0], SX + SW, B[0]); sline(c, SX, B[1], SX + SW, B[1]);
    c.restore();
    c.globalAlpha = 1; tide();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#eef6fa'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { splash: 'above high tide', high: 'covered at high tide', mid: 'in and out each day', low: 'mostly underwater' };

  /* the key at the side: the four bands */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.ShoreZones = GG.dr.kit('shorezones', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'shorezones', pre: 'tz', per: PER_DAY, order: order, qs: QS, facts: GG.SHORE_FACTS, next: 'nextCard',
    intro: 'A rocky shore has zones, from the top down. The splash zone is wet from spray and waves. The high zone is covered only at high tide, the middle zone is covered and uncovered twice a day, and the low zone is almost always underwater.',
    q: 'Which zone of the shore is it?',
    run: 'Watch the tide\u2026', more: 'And a question about the rocky shore:',
    at: 'the rocky shore board'
  });
  GG.tableBase(SET, { label: ['ROCKY SHORE', 'rocky shore board'], prompt: ['Tap to sort the zones of a rocky shore', 'Tap to look at today\u2019s rocky shore cards'], spot: [226, -1180, 300, 13, true, 2], key: 'shorezones', pre: 'tz', hint: 'Near here there is a rocky shore board. Does each card belong in the splash, high, middle or low zone?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a rock and the sea on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1a3040'; c.fillRect(-18, -46, 36, 30);
      c.fillStyle = '#2a6ea0'; c.fillRect(-18, -30, 36, 14);
      c.fillStyle = '#5a5450'; c.beginPath(); c.moveTo(-18, -46); c.lineTo(-4, -46); c.lineTo(8, -16); c.lineTo(-18, -16); c.closePath(); c.fill();
    }], draw: ['tz-stage', GG.dr.scene(SET, 'screen-shorezones', BG, '#eef6fa', '#f6fafc', '#eef6fa', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
