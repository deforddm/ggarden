/* Guin's Garden - v1.171: Which ocean?

   A little table with a map of the world on it, the seas painted blue. Each
   day three cards come up, one at a time, out of twelve: the biggest ocean,
   room for every continent, the oldest basin, the ocean between four
   continents, the one named after Atlas, the warmest ocean, the Java
   Trench, the ocean all round Antarctica, the newest name, the strongest
   current, the smallest ocean, and ice all year. She says which of the five
   oceans each one is: the Pacific, Atlantic, Indian, Southern or Arctic.
   Then that ocean lights up on the map.
   Every fact was checked (December 2026). In NOAA's National Ocean
   Service: there is only one global ocean, covering 71 percent of the
   Earth, divided into named regions; historically four named oceans, the
   Atlantic, Pacific, Indian and Arctic, and most countries, the United
   States among them, now recognise the Southern as the fifth; the Southern
   is the newest named ocean, from the coast of Antarctica to 60 degrees
   south; the Pacific is the largest and deepest ocean basin, all the
   world's continents could fit into it, and it is the oldest of the
   existing basins; the Atlantic is the second largest, then the Indian,
   the Southern and the Arctic; the Atlantic covers about 20 percent of the
   Earth's surface, lies between North and South America on the west and
   Europe and Africa on the east, and takes its name from the Greek god
   Atlas; the longest mountain range on Earth is the mid-ocean ridge, about
   90 percent of it under the ocean. In NOAA Ocean Exploration: the Arctic
   is the world's smallest ocean basin and one of the least explored; its
   deepest parts, the Canada Basin, are isolated and unexplored because of
   year-round ice cover. In National Geographic Education: the Southern
   Ocean surrounds Antarctica; the Antarctic Circumpolar Current, the most
   powerful surface ocean current in the world, rotates around Antarctica;
   the Indian Ocean is the warmest ocean basin on Earth, and its deepest
   point is the Java Trench, also called the Sunda Trench.
   The map is the globe table's own (continents.js), not to scale at the
   top and bottom; the five oceans are drawn as rough regions under the
   land.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.oceans = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'pacific', 'atlantic',
   'indian', 'southern' or 'arctic'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0;
  var TAU = Math.PI * 2;
  var WAIT = 2985;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'pacific', name: 'Pacific', secret: 'The biggest ocean', col: '#3ac0e0' },
    { id: 'atlantic', name: 'Atlantic', secret: 'The second biggest', col: '#5ad0a0' },
    { id: 'indian', name: 'Indian', secret: 'The warmest ocean', col: '#f0b040' },
    { id: 'southern', name: 'Southern', secret: 'All round Antarctica', col: '#b0a0f0' },
    { id: 'arctic', name: 'Arctic', secret: 'The smallest ocean', col: '#e8f4ff' }
  ];
  var CARDS = [
    { id: 'biggest', k: 'pacific', name: 'The biggest of all', at: [-150, 12], ask: 'The largest and deepest ocean in the world.',
      says: 'Pacific! The Pacific is the largest and deepest of the world\u2019s oceans.' },
    { id: 'fitall', k: 'pacific', name: 'Room for continents', at: [172, 12], ask: 'An ocean so big that all of the world\u2019s continents could fit inside it.',
      says: 'Pacific! All of the world\u2019s continents could fit into the Pacific.' },
    { id: 'oldest', k: 'pacific', name: 'The oldest ocean', at: [-135, -22], ask: 'The oldest of all the ocean basins there are today.',
      says: 'Pacific! The Pacific is the oldest of the ocean basins there are today.' },
    { id: 'between', k: 'atlantic', name: 'Between continents', at: [-40, 30], ask: 'The ocean between North and South America on one side and Europe and Africa on the other.',
      says: 'Atlantic! The Atlantic lies between North and South America on the west and Europe and Africa on the east.' },
    { id: 'atlas', k: 'atlantic', name: 'Named after Atlas', at: [-28, -2], ask: 'An ocean named after Atlas, a god in the old Greek stories.',
      says: 'Atlantic! The Atlantic Ocean takes its name from the Greek god Atlas.' },
    { id: 'warmest', k: 'indian', name: 'The warmest ocean', at: [76, -12], ask: 'The warmest ocean on Earth.',
      says: 'Indian! The Indian Ocean is the warmest ocean on Earth.' },
    { id: 'java', k: 'indian', name: 'The Java Trench', at: [108, -13], ask: 'The ocean whose deepest point is the Java Trench.',
      says: 'Indian! The deepest point in the Indian Ocean is the Java Trench, also called the Sunda Trench.' },
    { id: 'ring', k: 'southern', name: 'All round Antarctica', at: [0, -64], ask: 'The ocean that goes all the way round Antarctica.',
      says: 'Southern! The Southern Ocean surrounds Antarctica.' },
    { id: 'newest', k: 'southern', name: 'The newest name', at: [-110, -66], ask: 'The newest named ocean, which most countries now count as the fifth.',
      says: 'Southern! The Southern Ocean is the newest named ocean. Most countries, including the United States, now count it as the fifth ocean.' },
    { id: 'current', k: 'southern', name: 'A mighty current', at: [70, -63], ask: 'The ocean where the most powerful surface current in the world flows round a whole continent.',
      says: 'Southern! The Antarctic Circumpolar Current, the most powerful surface current in the world, flows all the way round Antarctica.' },
    { id: 'smallest', k: 'arctic', name: 'The smallest of all', at: [42, 71], ask: 'The smallest ocean in the world.',
      says: 'Arctic! The Arctic is the world\u2019s smallest ocean.' },
    { id: 'ice', k: 'arctic', name: 'Ice all year', at: [165, 72], ask: 'An ocean whose deepest parts are under ice all year round, so they are hardly explored.',
      says: 'Arctic! The deepest parts of the Arctic Ocean are covered by ice all year, so they are hardly explored at all.' }
  ];
  var RUN = 3.2, HOLD = 2.4;
  var QS = [
    { id: 'big', q: 'Which is the largest and deepest ocean?',
      opts: ['The Pacific', 'The Arctic', 'The Indian Ocean'], right: 0,
      why: 'The Pacific is the largest and deepest of the world\u2019s oceans.' },
    { id: 'small', q: 'Which is the smallest ocean?',
      opts: ['The Arctic', 'The Pacific', 'The Atlantic'], right: 0,
      why: 'The Arctic is the world\u2019s smallest ocean.' },
    { id: 'how', q: 'How many named oceans do most countries count today?',
      opts: ['Five', 'Two', 'Twelve'], right: 0,
      why: 'There used to be four named oceans. Most countries now count the Southern Ocean as the fifth.' },
    { id: 'cover', q: 'About how much of the Earth does the ocean cover?',
      opts: ['About 71 percent', 'About 10 percent', 'About 99 percent'], right: 0,
      why: 'The ocean covers 71 percent of the Earth.' },
    { id: 'warm', q: 'Which is the warmest ocean?',
      opts: ['The Indian Ocean', 'The Arctic Ocean', 'The Southern Ocean'], right: 0,
      why: 'The Indian Ocean is the warmest ocean on Earth.' },
    { id: 'ring', q: 'Which ocean goes all the way round Antarctica?',
      opts: ['The Southern Ocean', 'The Atlantic', 'The Arctic'], right: 0,
      why: 'The Southern Ocean surrounds Antarctica.' },
    { id: 'ridge', q: 'What is the longest mountain range on Earth?',
      opts: ['The mid-ocean ridge', 'The Alps', 'The Rocky Mountains'], right: 0,
      why: 'The longest mountain range on Earth is the mid-ocean ridge, and about 90 percent of it is under the ocean.' },
    { id: 'atlas', q: 'The Atlantic Ocean is named after...',
      opts: ['Atlas, a Greek god', 'a famous ship', 'a kind of fish'], right: 0,
      why: 'The Atlantic Ocean takes its name from the Greek god Atlas.' }
  ];
  GG.OCEAN_FACTS = [
    'There is really only one global ocean, and it covers 71 percent of the Earth. People divide it into named oceans.',
    'There used to be four named oceans: the Atlantic, Pacific, Indian and Arctic. Most countries, including the United States, now count the Southern Ocean as the fifth.',
    'From biggest to smallest, the oceans are the Pacific, the Atlantic, the Indian, the Southern and the Arctic.',
    'The Pacific is the largest and deepest ocean. All of the world\u2019s continents could fit into it.',
    'The Atlantic covers about 20 percent of the Earth\u2019s surface. It lies between the Americas on one side and Europe and Africa on the other, and is named after Atlas, a Greek god.',
    'The Indian Ocean is the warmest ocean on Earth. Its deepest point is the Java Trench.',
    'The Southern Ocean surrounds Antarctica. The most powerful surface current in the world, the Antarctic Circumpolar Current, flows round it.',
    'The Arctic is the smallest ocean, and one of the least explored. Its deepest parts are covered by ice all year.',
    'The longest mountain range on Earth is the mid-ocean ridge, and about 90 percent of it is under the ocean.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('oceans', CARDS, PER_DAY, 'k'); }

  /* ---------- the map: the globe table's own, oceans as rough regions under the land ---------- */
  var MX0 = 14, MY0 = 64, SX = 1.08, SY = 1.5, LON0 = -170, LAT0 = 82, MW = 390, MH = 243;
  function mx(lon) { return MX0 + (lon - LON0) * SX; }
  function my(lat) { return MY0 + (LAT0 - lat) * SY; }
  function shape(c, P) {
    c.beginPath(); c.moveTo(mx(P[0]), my(P[1]));
    for (var i = 2; i < P.length; i += 2) c.lineTo(mx(P[i]), my(P[i + 1]));
    c.closePath(); c.fill();
  }
  var SEA = {
    pacific: [
      [100, 66, 192, 66, 192, -60, 147, -60, 147, -40, 142, -11, 130, -10, 118, -9, 105, -6, 100, 2],
      [-171, 66, -130, 66, -110, 40, -100, 20, -84, 14, -78, 8, -66, -20, -70, -45, -67, -56, -67, -60, -171, -60]
    ],
    atlantic: [[-100, 66, 30, 66, 36, 36, 25, 30, 20, -35, 20, -60, -67, -60, -67, -56, -65, -40, -60, -10, -78, 8, -84, 14, -100, 30]],
    indian: [[36, 30, 60, 30, 100, 22, 100, 2, 105, -6, 118, -9, 130, -10, 142, -11, 147, -40, 147, -60, 20, -60, 20, -35, 43, 12]],
    southern: [[-171, -60, 192, -60, 192, -82, -171, -82]],
    arctic: [[-171, 84, 192, 84, 192, 66, -171, 66]]
  };
  function land(c) {
    var CT = GG.Continents, L = CT && CT.LAND, k, i;
    if (!L) return;
    c.fillStyle = '#7aae6a';
    for (k in L) for (i = 0; i < L[k].length; i++) shape(c, L[k][i]);
    if (CT.WATER) { c.fillStyle = '#4a90c8'; for (i = 0; i < CT.WATER.length; i++) shape(c, CT.WATER[i]); }
  }
  function pin(c, x, y, d) {
    if (d <= 0) return;
    c.fillStyle = 'rgba(0,0,0,0.25)'; oval(c, x, y, 4 * d, 1.6 * d);
    var py = y - 4 * d;
    nib(c, '#5a5a5a', 1.6); sline(c, x, py, x, py - 14);
    c.fillStyle = '#e83a3a'; circ(c, x, py - 16, 5.5);
    c.fillStyle = 'rgba(255,255,255,0.7)'; circ(c, x - 1.6, py - 17.6, 1.6);
  }
  /* what each card adds to the map once it is answered */
  function mark(c, C, e, t) {
    var x = mx(C.at[0]), y = my(C.at[1]), i, u;
    if (e <= 0) return;
    switch (C.id) {
      case 'between':
        nib(c, 'rgba(255,255,255,' + (0.85 * e).toFixed(3) + ')', 2.5); c.setLineDash([6, 5]); c.lineDashOffset = -t * 20;
        sline(c, mx(-74), my(40), mx(-9), my(40)); sline(c, mx(-38), my(-6), mx(9), my(4));
        c.setLineDash([]); c.lineDashOffset = 0;
        break;
      case 'warmest':
        for (i = 0; i < 3; i++) {
          nib(c, 'rgba(255,150,60,' + (0.7 * e * (1 - ((t * 0.8 + i / 3) % 1))).toFixed(3) + ')', 2);
          c.beginPath(); c.arc(x, y, 6 + ((t * 0.8 + i / 3) % 1) * 30, 0, TAU); c.stroke();
        }
        c.fillStyle = 'rgba(255,214,80,' + e.toFixed(3) + ')'; circ(c, x, y - 2, 7);
        break;
      case 'java':
        nib(c, 'rgba(20,30,80,' + (0.8 * e).toFixed(3) + ')', 4);
        c.beginPath(); c.moveTo(mx(95), my(-4)); c.lineTo(mx(104), my(-10)); c.lineTo(mx(114), my(-11.5)); c.lineTo(mx(122), my(-11)); c.stroke();
        break;
      case 'ring':
      case 'current':
        c.fillStyle = 'rgba(255,255,255,' + (0.85 * e).toFixed(3) + ')';
        for (i = 0; i < 24; i++) { u = ((i / 24 + t * 0.06) % 1); circ(c, MX0 + u * MW, my(-62 + Math.sin(u * TAU * 3) * 1.5), 2.2); }
        break;
      case 'ice':
      case 'smallest':
        c.fillStyle = 'rgba(255,255,255,' + (0.75 * e).toFixed(3) + ')';
        for (i = 0; i < 9; i++) oval(c, mx(-160 + i * 42 + Math.sin(i) * 8), my(78 + Math.cos(i * 1.7) * 2), 14, 3.5);
        break;
      default:
        for (i = 0; i < 3; i++) {
          u = (t * 0.6 + i / 3) % 1;
          nib(c, 'rgba(255,255,255,' + (0.8 * e * (1 - u)).toFixed(3) + ')', 2);
          c.beginPath(); c.ellipse(x, y, 6 + u * 34, 3 + u * 17, 0, 0, TAU); c.stroke();
        }
    }
  }

  /* draws a card's scene; t is the time into the run */
  /* v1.193.1: the sea behind and the grid and land in front never change,
     so each is painted once for each screen sharpness and copied each
     frame, with only the lit ocean drawn between them */
  function paintBack(c) {
    var g = c.createLinearGradient(0, 0, 0, CH);
    g.addColorStop(0, '#1e4a6a'); g.addColorStop(1, '#123248');
    c.fillStyle = g; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8a070', MX0 - 8, MY0 - 8, MW + 16, MH + 16);
    rect(c, '#4a90c8', MX0, MY0, MW, MH);
  }
  function paintFront(c) {
    c.save();
    c.beginPath(); c.rect(MX0, MY0, MW, MH); c.clip();
    nib(c, 'rgba(255,255,255,0.12)', 1);
    for (var lo = -150; lo <= 180; lo += 30) sline(c, mx(lo), MY0, mx(lo), MY0 + MH);
    for (var la = -60; la <= 60; la += 30) sline(c, MX0, my(la), MX0 + MW, my(la));
    land(c);
    c.restore();
  }
  var LAYER = {};
  function layer(name, paint) {
    var d = FV._dpr || 1, key = name + d;
    if (LAYER[key]) return LAYER[key];
    var cv = document.createElement('canvas');
    cv.width = Math.round(CW * d); cv.height = Math.round(CH * d);
    var x = cv.getContext('2d'); x.scale(d, d); paint(x);
    /* the land comes from the globe table; keep it only once it is there */
    if (name === 'back' || (GG.Continents && GG.Continents.LAND)) LAYER[key] = cv;
    return cv;
  }
  function scene(c, C, t, play) {
    c.drawImage(layer('back', paintBack), 0, 0, CW, CH);
    c.save();
    c.beginPath(); c.rect(MX0, MY0, MW, MH); c.clip();
    var lit = play ? ease(clamp((t - 0.8) / 0.8, 0, 1)) : 0;
    if (lit > 0) {
      var K = kindOf(C.k), A = SEA[C.k], pulse = 0.55 + 0.15 * Math.sin(t * 4);
      c.globalAlpha = lit * pulse; c.fillStyle = K.col;
      for (var i = 0; i < A.length; i++) shape(c, A[i]);
      c.globalAlpha = 1;
    }
    c.drawImage(layer('front', paintFront), 0, 0, CW, CH);
    if (play) mark(c, C, clamp((t - 0.6) / 1.2, 0, 1), t);
    c.restore();
    if (play) pin(c, mx(C.at[0]), my(C.at[1]), clamp(t / 0.6, 0, 1));
  }

  /* the key at the side: the five oceans, the one it is lit up */
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 420, 84, 170, 272);
    c.fillStyle = '#2a3a48'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which ocean?', 505, 102, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 134 + i * 38, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 426, y - 15, 158, 30);
      c.fillStyle = K.col; circ(c, 442, y, 8); nib(c, 'rgba(40,60,80,0.5)', 1); c.beginPath(); c.arc(442, y, 8, 0, TAU); c.stroke();
      c.fillStyle = on ? '#3a2a10' : '#5a6470'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.textAlign = 'left'; c.fillText(K.name, 458, y, 122); c.textAlign = 'center';
    }
    c.fillStyle = '#2a3a48'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 505, 342, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var FV = GG.Oceans = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, oceans: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY, SEA: SEA,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 98, -1180, -300, 5, true, 2); },
    labelOf: function () { return ['WAVES', 'ocean map']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find the five oceans' : 'Tap to look at today\u2019s ocean cards';
    },

    /* ---------- in the world ---------- */
    /* a little table with a map of the world propped up on it. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        rect(c, '#c8a070', -15, -36, 30, 21); rect(c, '#4a90c8', -13, -34, 26, 17);
        c.fillStyle = '#7aae6a'; oval(c, -7, -28, 4, 3); oval(c, -5, -21, 2, 3); oval(c, 2, -28, 3, 2.5); oval(c, 3, -22, 2.4, 3); oval(c, 9, -21, 2.4, 1.6);
        c.fillStyle = '#e8f4ff'; c.fillRect(-13, -34, 26, 1.6); c.fillRect(-13, -18.6, 26, 1.6);
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('fv-stage');
      var c = GG.dr.ctx(this, v, cv), now = Date.now();
      if (!c) return;
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0c040'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 505, 200); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      GG.dr.cardLabel(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(FV, {
    key: 'oceans', pre: 'fv', per: PER_DAY, order: order, qs: QS, facts: GG.OCEAN_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'The world\u2019s ocean is divided into five named oceans: the Pacific, Atlantic, Indian, Southern and Arctic. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which ocean is it?';
    },
    run: 'Across the world\u2026', more: 'And a question about the oceans:',
    note: function (D, qn) { return 'Days at the ocean map: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(FV, { key: 'oceans', pre: 'fv', hint: 'Near here there is a little table with a map of the world. Which ocean is each card about?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
