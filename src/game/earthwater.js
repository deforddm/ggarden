/* Guin's Garden - v1.168: Where is Earth's water?

   A little table with a model of a slice of the Earth: a snowy mountain
   with its glacier, a lake and a river, the ground cut open to show the
   water in it, and the sea. Each day three cards come up, one at a time,
   out of twelve clues, and she says where on Earth that water is: in the
   oceans, in ice and glaciers, in the ground, or in lakes and rivers.
   Then that part of the model comes alive (waves and rising vapour,
   falling snow, water creeping through the rock and up a well, a river
   running) and lights up.

   Every fact was checked (December 2026), in the USGS Water Science
   School:
   - "Oceans and Seas and the Water Cycle": the oceans hold about 96.5
     percent of all Earth's water; the water in the oceans is saline (salt
     water); the oceans supply about 90 percent of the evaporated water
     that goes into the water cycle.
   - "Where is Earth's Water?": only 2.5 percent of Earth's water is fresh
     water; over 68 percent of the fresh water is locked up in ice and
     glaciers; another 30 percent is in the ground.
   - "Ice, Snow, and Glaciers and the Water Cycle": about 68.7 percent of
     total fresh water is held in ice caps and glaciers; almost 90 percent
     of Earth's ice mass is in Antarctica, and the Greenland ice cap holds
     10 percent; the weight of accumulated snow compresses it into ice;
     water stored in glaciers moves very slowly compared to water in
     rivers.
   - "What is Groundwater?": below the water table, water fills the tiny
     spaces (pores) between rock particles; water in the groundwater
     system moves slowly; in many places wells provide a reliable supply
     of water for homes, irrigation and industries.
   - "Lakes and Reservoirs": most lakes contain fresh water, though some,
     especially those without river outlets, are saline; Lake Baikal is
     the world's oldest, largest and deepest freshwater lake; on the land,
     fresh water is stored in rivers, wetlands, lakes, reservoirs, creeks
     and streams.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.earthwater = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'ocean', 'ice', 'ground'
   or 'lakes'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the body model */
  var WAIT = 2895;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var GY = 220;   // the ground line of the model

  var KINDS = [
    { id: 'ocean', name: 'Oceans', secret: 'Salt water: most of all' },
    { id: 'ice', name: 'Ice and glaciers', secret: 'Most of the fresh water' },
    { id: 'ground', name: 'Groundwater', secret: 'Under our feet' },
    { id: 'lakes', name: 'Lakes and rivers', secret: 'Fresh water on land' }
  ];
  var CARDS = [
    { id: 'most', k: 'ocean', name: 'Nearly all of it', ask: 'This holds about 96.5 percent of all the water on Earth.',
      says: 'Oceans! The oceans hold about 96.5 percent of all Earth\u2019s water.' },
    { id: 'salty', k: 'ocean', name: 'Salt water', ask: 'Its water is saline: salt water, not fresh water.',
      says: 'Oceans! The water in the oceans is saline, or salt water.' },
    { id: 'evap', k: 'ocean', name: 'Up into the sky', ask: 'It gives about 90 percent of the water that evaporates into the water cycle.',
      says: 'Oceans! The oceans supply about 90 percent of the water that evaporates into the water cycle.' },
    { id: 'fresh', k: 'ice', name: 'Frozen fresh water', ask: 'Most of Earth\u2019s fresh water, about 68.7 percent, is held here.',
      says: 'Ice and glaciers! About 68.7 percent of Earth\u2019s fresh water is held in ice caps and glaciers.' },
    { id: 'antarc', k: 'ice', name: 'Mostly in Antarctica', ask: 'Almost 90 percent of all of it on Earth is in Antarctica.',
      says: 'Ice and glaciers! Almost 90 percent of Earth\u2019s ice is in Antarctica, and the Greenland ice cap holds 10 percent.' },
    { id: 'squash', k: 'ice', name: 'Snow pressed down', ask: 'It forms when snow piles up and its own weight presses it hard.',
      says: 'Ice and glaciers! The weight of snow piling up presses it into ice. Water in a glacier moves very slowly.' },
    { id: 'pores', k: 'ground', name: 'In tiny spaces', ask: 'It fills the tiny spaces between bits of rock, down under the ground.',
      says: 'Groundwater! Below the water table, water fills the tiny spaces, or pores, between rock particles.' },
    { id: 'wells', k: 'ground', name: 'Pumped up by wells', ask: 'In many places, wells bring it up for homes and farms.',
      says: 'Groundwater! In many places, wells give a reliable supply of water for homes, farms and factories.' },
    { id: 'thirty', k: 'ground', name: 'Thirty percent', ask: 'About 30 percent of Earth\u2019s fresh water is here, below our feet.',
      says: 'Groundwater! About 30 percent of the fresh water is in the ground. It moves slowly.' },
    { id: 'baikal', k: 'lakes', name: 'Lake Baikal', ask: 'The world\u2019s oldest, largest and deepest freshwater lake is one of these.',
      says: 'Lakes and rivers! Lake Baikal is the world\u2019s oldest, largest and deepest freshwater lake.' },
    { id: 'mostly', k: 'lakes', name: 'Mostly fresh', ask: 'Most of these hold fresh water, though some with no river flowing out are salty.',
      says: 'Lakes and rivers! Most lakes hold fresh water, though some, often those with no river flowing out, are salty.' },
    { id: 'creeks', k: 'lakes', name: 'Creeks and streams', ask: 'Fresh water on the land, along with creeks, streams and wetlands.',
      says: 'Lakes and rivers! On the land, fresh water is stored in rivers, lakes, wetlands, creeks and streams.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'pct', q: 'About how much of Earth\u2019s water is in the oceans?',
      opts: ['About 96.5 percent', 'About half', 'About 10 percent'], right: 0,
      why: 'The oceans hold about 96.5 percent of all Earth\u2019s water.' },
    { id: 'fresh', q: 'How much of Earth\u2019s water is fresh water?',
      opts: ['About 2.5 percent', 'About three quarters of it', 'All of it'], right: 0,
      why: 'Only about 2.5 percent of Earth\u2019s water is fresh water.' },
    { id: 'where', q: 'Where is most of Earth\u2019s fresh water?',
      opts: ['In ice caps and glaciers', 'In rivers', 'In the clouds'], right: 0,
      why: 'About 68.7 percent of Earth\u2019s fresh water is held in ice caps and glaciers.' },
    { id: 'ant', q: 'Where is almost 90 percent of Earth\u2019s ice?',
      opts: ['Antarctica', 'Greenland', 'The Rocky Mountains'], right: 0,
      why: 'Almost 90 percent of Earth\u2019s ice is in Antarctica. Greenland\u2019s ice cap holds about 10 percent.' },
    { id: 'salt', q: 'Is ocean water fresh or salty?',
      opts: ['Salty', 'Fresh', 'Fizzy'], right: 0,
      why: 'The water in the oceans is saline: salt water.' },
    { id: 'baikal', q: 'What is Lake Baikal?',
      opts: ['The deepest freshwater lake', 'A glacier', 'A salty sea'], right: 0,
      why: 'Lake Baikal is the world\u2019s oldest, largest and deepest freshwater lake.' },
    { id: 'under', q: 'Where is groundwater?',
      opts: ['Under the ground', 'High in the clouds', 'Inside glaciers'], right: 0,
      why: 'Groundwater fills the tiny spaces between rock particles under the ground.' },
    { id: 'slow', q: 'How does water in the ground move?',
      opts: ['Slowly', 'Faster than a river', 'It never moves'], right: 0,
      why: 'Water in the ground moves slowly.' }
  ];

  GG.EARTHWATER_FACTS = [
    'About 96.5 percent of all Earth\u2019s water is in the oceans, and it is saline: salt water.',
    'Only about 2.5 percent of Earth\u2019s water is fresh water.',
    'About 68.7 percent of the fresh water is held in ice caps and glaciers, and about 30 percent is in the ground.',
    'Almost 90 percent of Earth\u2019s ice is in Antarctica. The Greenland ice cap holds about 10 percent.',
    'Glacier ice forms when the weight of snow piling up presses it into ice. Water in glaciers moves very slowly compared to water in rivers.',
    'Below the water table, groundwater fills the tiny spaces, or pores, between rock particles. It moves slowly.',
    'In many places, wells give a reliable supply of water for homes, farms and factories.',
    'Most lakes hold fresh water. Lake Baikal is the world\u2019s oldest, largest and deepest freshwater lake.',
    'The oceans supply about 90 percent of the water that evaporates into the water cycle.'
  ];

  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fill(); }
  function oval(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function poly(c, P) { pen(c, P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); shut(c); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function kindOf(id) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i]; return KINDS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('earthwater-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  var label = GG.dr.cardLabel;
  /* where each part of the model is lit from, for the glow round it */
  var GLOW = { ice: [80, 120, 70, 60], lakes: [235, 214, 80, 22], ground: [210, 290, 200, 50], ocean: [355, 230, 60, 60] };
  /* the model: k is the part at work (or none), e how far in, t the time */
  function model(c, k, e, t) {
    var i, u;
    /* the sky */
    var g = c.createLinearGradient(0, 40, 0, GY);
    g.addColorStop(0, '#9fd2f0'); g.addColorStop(1, '#d8eef8');
    c.fillStyle = g; c.fillRect(10, 40, 400, GY - 40);
    /* the ground, cut open: soil, then rock full of little spaces */
    rect(c, '#8a6a46', 10, GY, 300, 26);
    rect(c, '#9a8a78', 10, GY + 26, 300, 110);
    c.fillStyle = '#857565';
    for (i = 0; i < 70; i++) { var rx = 16 + (i * 53) % 290, ry = GY + 32 + (i * 37) % 100; oval(c, rx, ry, 5 + (i % 3), 3.2); }
    /* the water table: below it the spaces are full of water */
    var wet = k === 'ground' ? 0.35 + 0.45 * e : 0.35;
    c.fillStyle = 'rgba(60,130,220,' + wet.toFixed(3) + ')'; c.fillRect(10, GY + 70, 300, 66);
    nib(c, 'rgba(40,100,200,0.8)', 1.5); c.setLineDash([6, 4]); sline(c, 10, GY + 70, 310, GY + 70); c.setLineDash([]);
    /* the sea, to the right, deep under the shore */
    c.fillStyle = '#2a6ab8'; poly(c, [310, GY + 4, 410, GY + 4, 410, GY + 136, 310, GY + 136, 300, GY + 60]);
    c.fillStyle = '#e8d6a0'; poly(c, [290, GY, 314, GY, 300, GY + 60, 280, GY + 26]);
    var wv = k === 'ocean' ? e : 0;
    nib(c, 'rgba(255,255,255,' + (0.5 + 0.4 * wv).toFixed(3) + ')', 2);
    for (i = 0; i < 4; i++) { var wx = 318 + i * 24 + (wv ? (t * 20) % 24 : 0); c.beginPath(); c.arc(wx, GY + 8, 7, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    /* the mountain at the left, its glacier coming down */
    c.fillStyle = '#7a8a9a'; poly(c, [10, GY, 10, 90, 70, 60, 150, GY]);
    c.fillStyle = k === 'ice' ? '#ffffff' : '#eef4f8'; poly(c, [40, 74, 70, 60, 100, 92, 92, 150, 78, 200, 62, 150]);
    nib(c, 'rgba(150,190,220,0.8)', 1.2); sline(c, 70, 92, 72, 190); sline(c, 56, 110, 64, 170); sline(c, 84, 110, 82, 170);
    /* grass along the top, under the lake and the river */
    rect(c, '#6aa84a', 140, GY - 2, 150, 4);
    /* the lake and the river running to the sea */
    c.fillStyle = k === 'lakes' ? '#3a8ae0' : '#5a9ad8'; oval(c, 200, GY - 2, 46, 8);
    nib(c, c.fillStyle, 7); c.lineCap = 'round'; c.beginPath(); c.moveTo(150, GY - 2); c.quadraticCurveTo(170, GY - 8, 190, GY - 4); c.stroke();
    c.beginPath(); c.moveTo(240, GY - 2); c.quadraticCurveTo(270, GY - 8, 300, GY - 1); c.stroke(); c.lineCap = 'butt';
    /* the well, with its little pump */
    rect(c, '#5a5a62', 128, GY - 22, 5, 22); rect(c, '#5a5a62', 122, GY - 26, 16, 5);
    nib(c, '#5a5a62', 2); sline(c, 138, GY - 24, 148, GY - 30);
    rect(c, 'rgba(90,90,98,0.8)', 129, GY, 3, 100);
    if (!k || e <= 0) return;
    /* what that part does */
    if (k === 'ocean') {
      for (i = 0; i < 6; i++) { u = (t * 0.5 + i / 6) % 1; c.fillStyle = 'rgba(255,255,255,' + (e * (1 - u) * 0.9).toFixed(3) + ')'; circ(c, 320 + (i * 17) % 80 + Math.sin(u * 8 + i) * 4, GY - u * 120, 3 + u * 3); }
    } else if (k === 'ice') {
      c.fillStyle = 'rgba(255,255,255,' + e.toFixed(3) + ')';
      for (i = 0; i < 9; i++) { u = (t * 0.25 + i / 9) % 1; circ(c, 20 + (i * 29) % 120, 44 + u * 110, 2.4); }
    } else if (k === 'ground') {
      c.fillStyle = 'rgba(40,110,230,' + e.toFixed(3) + ')';
      for (i = 0; i < 10; i++) { u = (t * 0.12 + i / 10) % 1; circ(c, 20 + u * 280, GY + 80 + (i * 11) % 50, 3); }
      /* up the well */
      for (i = 0; i < 4; i++) { u = (t * 0.6 + i / 4) % 1; circ(c, 130.5, GY + 96 - u * 110, 2.5); }
      if (Math.sin(t * 4) > 0) { c.fillStyle = 'rgba(60,140,240,' + e.toFixed(3) + ')'; circ(c, 148, GY - 26 + ((t * 40) % 20), 2.5); }
    } else {
      nib(c, 'rgba(255,255,255,' + (0.8 * e).toFixed(3) + ')', 1.6);
      for (i = 0; i < 5; i++) { u = (t * 0.35 + i / 5) % 1; var x = 150 + u * 150, y = u < 0.27 ? GY - 4 - Math.sin(u / 0.27 * Math.PI) * 3 : u < 0.6 ? GY - 2 : GY - 3; sline(c, x, y, x + 6, y); }
    }
    var G = GLOW[k];
    c.save(); c.globalAlpha = 0.5 * e; nib(c, '#ffd040', 4); c.setLineDash([8, 6]);
    c.beginPath(); c.ellipse(G[0], G[1], G[2], G[3], 0, 0, TAU); c.stroke(); c.setLineDash([]); c.restore();
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#3a5a6a'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8a070', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    model(c, play ? C.k : '', play ? clamp((t - 0.3) / 0.6, 0, 1) : 0, t);
    c.restore();
  }

  /* the key at the side: the four places, the one it is lit up */
  function icon(c, id, x, y) {
    if (id === 'ocean') { rect(c, '#2a6ab8', x - 11, y - 4, 22, 14); nib(c, '#ffffff', 1.5); c.beginPath(); c.arc(x - 4, y - 3, 4, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); c.beginPath(); c.arc(x + 5, y - 3, 4, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    else if (id === 'ice') { c.fillStyle = '#7a8a9a'; poly(c, [x - 11, y + 10, x, y - 11, x + 11, y + 10]); c.fillStyle = '#ffffff'; poly(c, [x - 5, y - 1, x, y - 11, x + 5, y - 1]); }
    else if (id === 'ground') { rect(c, '#9a8a78', x - 11, y - 10, 22, 20); rect(c, 'rgba(60,130,220,0.7)', x - 11, y, 22, 10); }
    else { c.fillStyle = '#5a9ad8'; oval(c, x, y + 2, 11, 5); rect(c, '#6aa84a', x - 11, y - 5, 22, 3); }
  }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 82, 168, 252);
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Where is it?', 508, 102, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var id = KINDS[i].id, y = 134 + i * 40, on = id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 16, 156, 32);
      rect(c, '#f4ece0', 436, y - 13, 26, 26); icon(c, id, 449, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.textAlign = 'left'; c.fillText(KINDS[i].name, 468, y, 116); c.textAlign = 'center';
    }
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 306, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var EW = GG.EarthWater = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, earthwater: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 95, 300, -1180, 5, true, 2); },
    labelOf: function () { return ['DRIP', 'water model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find where the water is' : 'Tap to look at today\u2019s water clues';
    },

    /* ---------- in the world ---------- */
    /* a little table with a model of a mountain, the ground and the sea. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        GG.dr.stand(c);
        rect(c, '#9a8a78', -14, -21, 28, 7);
        rect(c, 'rgba(60,130,220,0.7)', -14, -17.5, 28, 3.5);
        c.fillStyle = '#7a8a9a'; poly(c, [-14, -21, -9, -32, -3, -21]);
        c.fillStyle = '#ffffff'; poly(c, [-11, -27, -9, -32, -7, -27]);
        rect(c, '#2a6ab8', 6, -23, 8, 9);
        c.fillStyle = '#5a9ad8'; oval(c, 0, -21.5, 3.5, 1);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('ew-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now();
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var t = GG.dr.cardAt(this, v, now, RUN, HOLD, cardOf, order), C = v._C;
      if (t === null) return;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play);
      if (play) effect(c, C, f);
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 508, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(EW, {
    key: 'earthwater', pre: 'ew', per: PER_DAY, order: order, qs: QS, facts: GG.EARTHWATER_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Earth\u2019s water is in the oceans, in ice and glaciers, under the ground, and in lakes and rivers. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Where is this water?';
    },
    run: 'Watch the model\u2026', more: 'And a question about Earth\u2019s water:',
    rest: 'Those were today\u2019s three clues. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three clues for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the water model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(EW, { key: 'earthwater', pre: 'ew', hint: 'Near here there is a little model of a mountain, the ground and the sea. Where is Earth\u2019s water?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
