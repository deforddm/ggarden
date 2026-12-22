/* Guin's Garden - v1.187: Spring tide or neap tide?

   A little tide post on a stand: a striped measuring pole in a dish of
   blue water, with a pale Moon on a wire above it. Each day three cards
   come up, one at a time, out of twelve: new moon, full moon, all in a
   line, the highest highs, extra rock pools, an eclipse day, first
   quarter, third quarter, at a right angle, the smallest difference,
   pulling against each other, and a week after full moon. She says
   whether it brings a spring tide or a neap tide. Then the water on the
   shore rises and falls, far for a spring tide and only a little for a
   neap tide, and a picture from above shows where the Sun and the Moon
   are pulling.
   Every fact was checked (December 2026), in NOAA's "Tides" (Ocean and
   coasts education resources) and NOAA NESDIS's "What Causes Tides?":
   tides are set in motion by the gravitational pull of the Moon and the
   Sun on Earth's ocean, the Moon having the largest influence; the ocean
   bulges out on the side nearest the Moon and the side farthest from it,
   and these bulges are high tides; as Earth rotates, a place passes
   through both bulges each day, so most coastlines have two high tides
   and two low tides most days; one cycle of tides takes 24 hours and 50
   minutes; when the Sun, the Moon and Earth line up, at new or full moon,
   their pulls reinforce each other and make spring tides, with the
   largest tidal range, about every two weeks; when the Moon is at a right
   angle to the Sun, at half moons, they act against each other and make
   neap tides, the smallest difference between high and low water, twice
   a month; during low tide on rocky shores, crevices between rocks fill
   with seawater as tidepools, and low tide is the perfect time to explore
   them.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.tides = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'spring' or 'neap'),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, oval = GG.dr.ell0, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3465;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var SEA = '#3a8ac8', MOON = '#e8e6da', SUN = '#ffd54a';
  var KINDS = [
    { id: 'spring', name: 'Spring tide', short: 'Spring', secret: 'Pulls add together' },
    { id: 'neap', name: 'Neap tide', short: 'Neap', secret: 'Pulls work against' }
  ];
  /* what the sky shows on each card: the Moon's lit part (k, s) or none */
  var CARDS = [
    { id: 'newmoon', k: 'spring', name: 'At new moon', sky: 'new', ask: 'It is new moon, and the Moon is in the sky with the Sun.',
      says: 'Spring tide! At new moon the Sun, the Moon and Earth line up, and their pulls add together.' },
    { id: 'fullmoon', k: 'spring', name: 'At full moon', sky: 'full', ask: 'It is full moon, and the Moon is opposite the Sun.',
      says: 'Spring tide! At full moon the Sun, Earth and the Moon line up too, so the tides are extra big.' },
    { id: 'line', k: 'spring', name: 'All in a line', sky: 'line', ask: 'The Sun, the Moon and Earth are all in one straight line.',
      says: 'Spring tide! When they line up, the pulls of the Sun and the Moon reinforce each other.' },
    { id: 'biggest', k: 'spring', name: 'The highest highs', sky: 'shore', ask: 'The high tides are extra high and the low tides are extra low.',
      says: 'Spring tide! Spring tides have the biggest difference between high and low water.' },
    { id: 'pools', k: 'spring', name: 'Extra rock pools', sky: 'pools', ask: 'The sea goes out farther than usual, and more rock pools are left behind.',
      says: 'Spring tide! Spring tides have the lowest low tides, and low tide is the time to explore rock pools.' },
    { id: 'eclipse', k: 'spring', name: 'An eclipse day', sky: 'eclipse', ask: 'The Moon passes in front of the Sun in a solar eclipse.',
      says: 'Spring tide! A solar eclipse happens at new moon, when the Sun, the Moon and Earth are in a line.' },
    { id: 'firstq', k: 'neap', name: 'First quarter', sky: 'first', ask: 'It is first quarter, and half of the Moon\u2019s face is lit.',
      says: 'Neap tide! At a half moon the Moon is at a right angle to the Sun, and their pulls work against each other.' },
    { id: 'lastq', k: 'neap', name: 'Third quarter', sky: 'third', ask: 'It is third quarter, a half moon rising around midnight.',
      says: 'Neap tide! At third quarter, too, the Moon and the Sun pull at a right angle.' },
    { id: 'right', k: 'neap', name: 'At a right angle', sky: 'angle', ask: 'Seen from Earth, the Moon and the Sun are at a right angle.',
      says: 'Neap tide! When the Moon is at a right angle to the Sun, the tides are at their smallest.' },
    { id: 'smallest', k: 'neap', name: 'Smallest difference', sky: 'shore', ask: 'High tide is not very high, and low tide is not very low.',
      says: 'Neap tide! Neap tides have the smallest difference between high and low water.' },
    { id: 'against', k: 'neap', name: 'Pulling against', sky: 'angle', ask: 'The pulls of the Sun and the Moon work against each other.',
      says: 'Neap tide! When the Sun\u2019s and the Moon\u2019s tides act against each other, the tides are unusually small.' },
    { id: 'week', k: 'neap', name: 'A week after full', sky: 'third', ask: 'It is about a week after full moon.',
      says: 'Neap tide! About a week after full moon comes third quarter, a half moon, and a neap tide.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'pull', q: 'What pulls on the ocean to make tides?',
      opts: ['The Moon and the Sun', 'The wind and the rain', 'The fish'], right: 0,
      why: 'Tides are set in motion by the pull of the Moon and the Sun on Earth\u2019s ocean.' },
    { id: 'most', q: 'Which has the biggest pull on the tides?',
      opts: ['The Moon', 'The Sun', 'The stars'], right: 0,
      why: 'The Moon has the biggest pull on the tides. The Sun\u2019s pull is weaker, but it still counts.' },
    { id: 'two', q: 'On most coasts, how many high tides are there in a day?',
      opts: ['Two', 'One', 'Ten'], right: 0,
      why: 'Most coasts have two high tides and two low tides each day.' },
    { id: 'cycle', q: 'How long does one whole cycle of tides take?',
      opts: ['24 hours and 50 minutes', 'Exactly 12 hours', 'One week'], right: 0,
      why: 'One cycle of tides takes 24 hours and 50 minutes.' },
    { id: 'bulge', q: 'Why are there two high tides a day?',
      opts: ['The ocean bulges on two sides of Earth', 'The Moon goes round Earth twice every day', 'The wind changes'], right: 0,
      why: 'The ocean bulges out on the side nearest the Moon and the side farthest away, and Earth turns through both.' },
    { id: 'often', q: 'How often do spring tides come?',
      opts: ['About every two weeks', 'Only in the spring', 'Once a year, in the summer'], right: 0,
      why: 'There is a new moon or a full moon about every two weeks, so that is how often spring tides come.' },
    { id: 'pools', q: 'When is the best time to explore rock pools?',
      opts: ['At low tide', 'At high tide', 'In a storm'], right: 0,
      why: 'Low tide is the time to explore rock pools, the pockets of seawater left between the rocks.' },
    { id: 'phase', q: 'Which phase of the Moon brings neap tides?',
      opts: ['A half moon', 'A full moon', 'A new moon'], right: 0,
      why: 'At a half moon the Moon is at a right angle to the Sun, and the tides are small.' }
  ];
  GG.TIDE_FACTS = [
    'Tides are set in motion by the pull of the Moon and the Sun on Earth\u2019s ocean. The Moon has the biggest pull.',
    'The ocean bulges out on the side of Earth nearest the Moon and on the side farthest away. These bulges are high tides.',
    'As Earth turns, most coasts pass through both bulges each day, so they have two high tides and two low tides.',
    'One whole cycle of tides takes 24 hours and 50 minutes.',
    'When the Sun, the Moon and Earth line up, at new moon and full moon, their pulls add together and make spring tides.',
    'Spring tides have the highest high tides and the lowest low tides. They come about every two weeks.',
    'When the Moon is at a right angle to the Sun, at a half moon, their pulls work against each other and make neap tides.',
    'Neap tides have the smallest difference between high and low water. They come twice a month too.',
    'Low tide is the best time to explore rock pools, the pockets of seawater left between the rocks.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('tides', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  function label(c, s, x, y, col, mw) {
    cfont(c, '800 16px Nunito, sans-serif');
    nib(c, 'rgba(0,0,0,0.45)', 4); c.strokeText(s, x, y, mw || 220);
    c.fillStyle = col || '#ffffff'; c.fillText(s, x, y, mw || 220);
  }
  function sun(c, x, y, r) {
    c.fillStyle = 'rgba(255,220,120,0.35)'; circ(c, x, y, r * 1.5);
    c.fillStyle = SUN; circ(c, x, y, r);
  }
  /* the Moon as seen from the Northern Hemisphere: k of its face lit, on
     the right (s 1) or the left (s -1) */
  function phase(c, x, y, r, k, s) {
    c.fillStyle = '#3a3e58'; circ(c, x, y, r);
    if (k <= 0) return;
    c.fillStyle = MOON;
    if (k >= 1) { circ(c, x, y, r); return; }
    c.beginPath(); c.arc(x, y, r, -Math.PI / 2, Math.PI / 2, s < 0);
    c.ellipse(x, y, Math.max(0.01, r * Math.abs(1 - 2 * k)), r, 0, Math.PI / 2, -Math.PI / 2, (k < 0.5) === (s > 0));
    c.closePath(); c.fill();
  }
  /* the shore, side on: sand and rocks sloping down to the right, a
     measuring post, and the sea at level h (0 the lowest, 1 the highest) */
  var LOW = 312, HIGH = 214;
  function shore(c, h, pools) {
    var sy = LOW - (LOW - HIGH) * h;
    c.fillStyle = '#d8c08a'; poly(c, [10, 210, 120, 222, 260, 262, 410, 318, 410, 336, 10, 336]);
    c.fillStyle = '#7a7a80';
    oval(c, 70, 220, 26, 12); oval(c, 180, 246, 30, 13); oval(c, 300, 286, 28, 12);
    if (pools) { c.fillStyle = 'rgba(90,170,220,0.85)'; oval(c, 140, 236, 18, 5); oval(c, 236, 262, 20, 5); oval(c, 350, 302, 16, 4); }
    /* the post: stripes every so often */
    rect(c, '#f2eee4', 330, 170, 12, 160);
    for (var i = 0; i < 8; i++) rect(c, '#c84a3a', 330, 178 + i * 20, 12, 8);
    /* the sea, coming in from the right */
    var g = c.createLinearGradient(0, sy, 0, 336); g.addColorStop(0, 'rgba(70,150,215,0.9)'); g.addColorStop(1, 'rgba(30,90,160,0.95)');
    c.fillStyle = g;
    c.beginPath(); c.moveTo(410, sy);
    for (var x = 410; x >= 10; x -= 20) c.lineTo(x, sy + 2 * Math.sin(x * 0.08));
    c.lineTo(10, 336); c.lineTo(410, 336); c.closePath(); c.fill();
    nib(c, 'rgba(255,255,255,0.8)', 2); sline(c, 10, sy, 410, sy);
  }
  /* the sky, for each card's clue */
  function skyScene(c, C) {
    var night = C.sky === 'full' || C.sky === 'third';
    var g = c.createLinearGradient(0, 40, 0, 230);
    g.addColorStop(0, night ? '#141a34' : '#8ccaf0'); g.addColorStop(1, night ? '#2c3460' : '#cfe8f6');
    c.fillStyle = g; c.fillRect(10, 40, 400, 200);
    if (night) { c.fillStyle = 'rgba(255,255,240,0.8)'; for (var i = 0; i < 20; i++) circ(c, 16 + (i * 89) % 388, 46 + (i * 53) % 140, 1 + (i % 3) * 0.6); }
    switch (C.sky) {
      case 'new': sun(c, 120, 100, 26); c.fillStyle = 'rgba(58,62,88,0.12)'; circ(c, 200, 110, 20); break;
      case 'full': phase(c, 200, 110, 30, 1, 1); break;
      case 'first': sun(c, 340, 80, 22); phase(c, 120, 120, 26, 0.5, 1); break;
      case 'third': phase(c, 100, 150, 26, 0.5, -1); break;
      case 'eclipse': c.fillStyle = 'rgba(240,240,255,0.5)'; circ(c, 200, 110, 46); sun(c, 200, 110, 30); c.fillStyle = '#1a1a22'; circ(c, 206, 106, 29); break;
      case 'line': case 'angle': sun(c, 60, 100, 24); break;
    }
  }
  /* from far above: Sun on the left, Earth, its water stretched towards
     where the pulls go, and the Moon */
  function above(c, C, a) {
    var ex = 230, ey = 132, spring = C.k === 'spring';
    c.save(); c.globalAlpha *= a;
    rect(c, 'rgba(14,18,40,0.92)', 110, 50, 250, 150);
    sun(c, 132, ey, 18);
    nib(c, 'rgba(255,226,140,0.6)', 2); sline(c, 156, ey, 190, ey);
    /* the bulge of water: long and along the line for a spring tide; for a
       neap tide it leans towards the Moon, but the Sun pulls across it, so
       it is smaller */
    c.fillStyle = 'rgba(80,160,230,0.6)';
    if (spring) oval(c, ex, ey, 42, 24); else oval(c, ex, ey, 26, 32);
    c.fillStyle = '#3a7ac8'; circ(c, ex, ey, 20); c.fillStyle = '#5aa84a'; oval(c, ex - 5, ey - 4, 7, 5); oval(c, ex + 6, ey + 6, 6, 4);
    var far = C.sky === 'full' || C.sky === 'pools' || C.sky === 'shore', up = C.sky === 'third';
    var mx = spring ? (far ? ex + 64 : ex - 56) : ex, my = spring ? ey : (up ? ey - 54 : ey + 54);
    c.fillStyle = MOON; circ(c, mx, my, 9);
    cfont(c, '800 15px Nunito, sans-serif'); c.fillStyle = '#dfe4ff';
    c.fillText(spring ? 'all in a line' : 'at a right angle', 304, 186, 108);
    c.restore();
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    c.fillStyle = '#1e3448'; c.fillRect(0, 0, CW, CH);
    rect(c, '#b0c4d4', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineCap = 'round'; c.lineJoin = 'round';
    skyScene(c, C);
    var spring = C.k === 'spring', amp = spring ? 0.5 : 0.17;
    /* the water goes up and down: high, low and back, far or a little */
    var h = 0.5;
    if (play) h = 0.5 + amp * Math.cos(clamp(t / 3, 0, 1) * TAU * 1.5);
    else if (C.sky === 'shore') h = C.k === 'spring' ? 0.98 : 0.66;
    else if (C.sky === 'pools') h = 0.02;
    shore(c, h, C.sky === 'pools' || (play && h < 0.2));
    if (play) {
      var e = clamp((t - 0.4) / 0.6, 0, 1);
      above(c, C, e);
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, spring ? 'a big rise and fall' : 'only a small rise and fall', 170, 322, '#ffffff', 300);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side */
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which tide?', 508, 104, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y = 160 + i * 90, on = K.id === C.k, x0 = 446;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 430, y - 40, 156, 80);
      /* a little post with the range marked */
      rect(c, '#f2eee4', x0 - 4, y - 30, 8, 60);
      rect(c, SEA, x0 - 10, y - (i ? 10 : 26), 20, i ? 20 : 52);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.name, 524, y - 10, 120);
      cfont(c, '700 15px Nunito, sans-serif'); c.fillText(i ? 'smallest range' : 'biggest range', 524, y + 12, 120);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var TG = GG.Tides = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, tides: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 114, -300, -1180, 5, true, 2); },
    labelOf: function () { return ['TIDES', 'tide post']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out which tide each card brings' : 'Tap to look at today\u2019s tide cards';
    },

    /* ---------- in the world ---------- */
    /* a little dish of blue water on a stand with a striped post in it,
       and a pale Moon on a wire above. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#3a8ac8'; c.fillRect(-16, -20, 32, 6);
        c.fillStyle = '#f2eee4'; c.fillRect(-2, -40, 4, 26);
        c.fillStyle = '#c84a3a'; c.fillRect(-2, -36, 4, 3); c.fillRect(-2, -29, 4, 3); c.fillRect(-2, -22, 4, 3);
        GG.dr.nib(c, '#5a5a62', 1); GG.dr.sline(c, 10, -20, 10, -38);
        c.fillStyle = '#e8e6da'; c.beginPath(); c.arc(10, -41, 5, 0, TAU); c.fill();
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('tg-stage');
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
  GG.pickTable(TG, {
    key: 'tides', pre: 'tg', per: PER_DAY, order: order, qs: QS, facts: GG.TIDE_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'The Moon and the Sun pull on the ocean. When their pulls add together the tides are big: a spring tide. When they work against each other the tides are small: a neap tide. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which tide does it bring?';
    },
    run: 'Watch the water\u2026', more: 'And a question about tides:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the tide post: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(TG, { key: 'tides', pre: 'tg', hint: 'Near here there is a little tide post in a dish of water. Does each card bring a spring tide or a neap tide?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
