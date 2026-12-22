/* Guin's Garden - v1.190: Red, yellow or blue star?

   A little star lamp on a stand: a dark globe on a brass pole with three
   tiny stars in it, one red, one yellow and one blue. Each day three cards come up, one at a
   time, out of twelve: Betelgeuse, Proxima Centauri, the coolest stars,
   most stars of all, our Sun, in between, halfway through its life, a
   future red giant, Rigel, the hottest stars, Orion's bright stars, and
   much hotter than the Sun. She says whether it is a red, a yellow or a
   blue star. Then the star glows in its own colour, and the key at the
   side shows that blue stars are the hottest and red stars the coolest.
   Every fact was checked (December 2026):
   - NASA Goddard, Imagine the Universe!, "Ask an Astrophysicist: Stars":
     a star's colour tells us its temperature; the hottest stars are
     blue-white and the coolest are red; the Sun is yellow; a star giving
     off a mix of colours usually appears white or yellow.
   - NASA Science, Astronomy Picture of the Day, 2 December 1996, "Orion's
     Star Colors": what determines a star's colour is its temperature; red
     stars are cool and blue stars hotter; our own yellow Sun; the cool
     red supergiant Betelgeuse stands out from Orion's other, hotter,
     bluish stars; bright Rigel is a blue supergiant.
   - NASA Science, "Stars: Types": the Sun is a 4.6-billion-year-old main
     sequence star, expected to remain one for another 5 billion years
     before becoming a red giant; red dwarfs are the smallest main sequence
     stars and the coolest, and appear more orange than red; some low-mass
     red dwarfs may live up to about 14 trillion years, longer than the
     current age of the universe; red dwarfs make up around 75% of the
     Milky Way's stars; our closest stellar neighbour is the red dwarf
     Proxima Centauri, just over 4 light-years away; a red giant appears
     more orange than red.
   - The game's own night sky (src/data/stars.js) already says Betelgeuse
     is at Orion's shoulder and Rigel at his knee.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.starcolours = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var TAU = Math.PI * 2;
  var WAIT = 3555;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var COL = { red: '255,120,80', yellow: '255,214,90', blue: '140,184,255' };
  var KINDS = [
    { id: 'red', name: 'Red star', short: 'Red', secret: 'The coolest stars' },
    { id: 'yellow', name: 'Yellow star', short: 'Yellow', secret: 'In between' },
    { id: 'blue', name: 'Blue star', short: 'Blue', secret: 'The hottest stars' }
  ];
  /* look: what the picture shows before she answers. orion: one of
     Orion's stars (at: which), one: a single star, many: lots of small
     ones, sun: a big round star close up */
  var CARDS = [
    { id: 'betelgeuse', k: 'red', name: 'Betelgeuse', look: 'orion', at: 0, ask: 'A huge, cool star at the shoulder of Orion, the hunter.',
      says: 'Red star! Betelgeuse is a cool red supergiant, at Orion\u2019s shoulder.' },
    { id: 'proxima', k: 'red', name: 'Proxima Centauri', look: 'one', ask: 'The closest star to the Sun, just over 4 light-years away.',
      says: 'Red star! Proxima Centauri, our closest neighbour among the stars, is a red dwarf.' },
    { id: 'coolest', k: 'red', name: 'The coolest stars', look: 'one', ask: 'Of all the stars, these have the coolest surfaces.',
      says: 'Red star! The coolest stars are red, though many look more orange than red.' },
    { id: 'common', k: 'red', name: 'Most stars of all', look: 'many', ask: 'The smallest, coolest stars, about three out of every four stars in the Milky Way.',
      says: 'Red star! Red dwarfs make up about three quarters of the stars in the Milky Way.' },
    { id: 'sun', k: 'yellow', name: 'Our Sun', look: 'sun', ask: 'The star in the middle of our solar system, the one that lights our days.',
      says: 'Yellow star! Our Sun is a yellow star.' },
    { id: 'between', k: 'yellow', name: 'In between', look: 'one', ask: 'Hotter than a red star, but cooler than a blue one.',
      says: 'Yellow star! Yellow stars like the Sun are hotter than red stars and cooler than blue ones.' },
    { id: 'halfway', k: 'yellow', name: 'Halfway through', look: 'sun', ask: 'A star 4.6 billion years old, about halfway through its life.',
      says: 'Yellow star! That is our Sun, 4.6 billion years old, with about 5 billion years to go as it is now.' },
    { id: 'future', k: 'yellow', name: 'A future red giant', look: 'sun', ask: 'A star that will swell into a red giant in about 5 billion years, but not yet.',
      says: 'Yellow star! That is our Sun. It will become a red giant in about 5 billion years, but for now it is a yellow star.' },
    { id: 'rigel', k: 'blue', name: 'Rigel', look: 'orion', at: 6, ask: 'A bright star at the knee of Orion, the hunter, young and very hot.',
      says: 'Blue star! Rigel is a hot blue supergiant, at Orion\u2019s knee.' },
    { id: 'hottest', k: 'blue', name: 'The hottest stars', look: 'one', ask: 'Of all the stars, these have the hottest surfaces.',
      says: 'Blue star! The hottest stars are blue-white.' },
    { id: 'orion', k: 'blue', name: 'Orion\u2019s other stars', look: 'orion', at: -1, ask: 'Most of the bright stars of Orion, which are much hotter than Betelgeuse.',
      says: 'Blue star! Apart from red Betelgeuse, Orion\u2019s bright stars are hot and bluish.' },
    { id: 'hotter', k: 'blue', name: 'Hotter than the Sun', look: 'one', ask: 'A star many times hotter than our Sun.',
      says: 'Blue star! Blue stars are much hotter than our yellow Sun.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'tells', q: 'What does a star\u2019s colour tell us?',
      opts: ['How hot it is', 'How old the sky is', 'How far it is from the Moon'], right: 0,
      why: 'A star\u2019s colour tells us its temperature: blue stars are the hottest and red stars the coolest.' },
    { id: 'hottest', q: 'Which stars are the hottest?',
      opts: ['Blue stars', 'Red stars', 'Yellow stars'], right: 0,
      why: 'The hottest stars are blue-white.' },
    { id: 'coolest', q: 'Which stars are the coolest?',
      opts: ['Red stars', 'Blue stars', 'White stars'], right: 0,
      why: 'The coolest stars are red, though many look more orange than red.' },
    { id: 'sun', q: 'What colour of star is our Sun?',
      opts: ['Yellow', 'Blue', 'Green'], right: 0,
      why: 'Our Sun is a yellow star, in between the hottest and the coolest.' },
    { id: 'common', q: 'Which stars are the most common in the Milky Way?',
      opts: ['Red dwarfs', 'Blue supergiants', 'Yellow giants'], right: 0,
      why: 'Red dwarfs make up about three quarters of the stars in the Milky Way.' },
    { id: 'closest', q: 'Which is the closest star to the Sun?',
      opts: ['Proxima Centauri', 'Rigel', 'Betelgeuse'], right: 0,
      why: 'Proxima Centauri, a red dwarf just over 4 light-years away, is the closest star to the Sun.' },
    { id: 'betel', q: 'What colour is Betelgeuse, at Orion\u2019s shoulder?',
      opts: ['Red', 'Blue', 'Yellow'], right: 0,
      why: 'Betelgeuse is a cool red supergiant. Most of Orion\u2019s other bright stars are hot and bluish.' },
    { id: 'future', q: 'What will the Sun become in about 5 billion years?',
      opts: ['A red giant', 'A blue star', 'A planet'], right: 0,
      why: 'In about 5 billion years the Sun will swell into a red giant.' }
  ];
  GG.STARCOLOUR_FACTS = [
    'The colour of a star tells us how hot it is. Blue stars are the hottest, red stars are the coolest, and yellow stars like our Sun are in between.',
    'Our Sun is a yellow star, about 4.6 billion years old. It will shine as it does now for about 5 billion more years, then swell into a red giant.',
    'Red dwarfs are the smallest and coolest stars like the Sun. They make up about three out of every four stars in the Milky Way.',
    'Proxima Centauri, the closest star to the Sun, is a red dwarf just over 4 light-years away.',
    'In Orion, Betelgeuse at his shoulder is a cool red supergiant, and Rigel at his knee is a hot blue supergiant.',
    'Some small red dwarfs may shine for up to about 14 trillion years, far longer than the universe has been around so far.',
    'Red dwarfs and red giants often look more orange than red.',
    'A star that gives off a mix of all the colours of light usually looks white or yellow.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('starcolours', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  function rng(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  /* a star: a soft glow and a bright middle, in rgb col (white if none) */
  function star(c, x, y, r, col, a) {
    col = col || '235,240,255';
    var g = c.createRadialGradient(x, y, 0, x, y, r * 3);
    g.addColorStop(0, 'rgba(' + col + ',' + (a == null ? 0.9 : a) + ')'); g.addColorStop(1, 'rgba(' + col + ',0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 3, 0, TAU); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.95)'; circ(c, x, y, r * 0.5);
    c.fillStyle = 'rgba(' + col + ',0.95)'; circ(c, x, y, r * 0.35);
  }
  function night(c) {
    var g = c.createLinearGradient(0, 40, 0, 336);
    g.addColorStop(0, '#05071a'); g.addColorStop(1, '#141a3c');
    c.fillStyle = g; c.fillRect(10, 40, 400, 296);
    var R = rng(17);
    for (var i = 0; i < 80; i++) { c.fillStyle = 'rgba(255,255,255,' + (0.2 + R() * 0.5) + ')'; c.fillRect(12 + R() * 396, 42 + R() * 292, 1.4, 1.4); }
  }
  /* Orion, roughly as he stands in the sky: Betelgeuse at his shoulder
     (top left as we look), Bellatrix, the belt, Saiph and Rigel at his
     knee (bottom right) */
  var ORI = [[150, 100, 'red'], [270, 110, 'blue'], [190, 190, 'blue'], [210, 186, 'blue'], [230, 182, 'blue'], [160, 280, 'blue'], [280, 270, 'blue']];
  var ORL = [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 1]];
  function orion(c, at, coloured) {
    nib(c, 'rgba(160,180,230,0.3)', 1.5);
    for (var i = 0; i < ORL.length; i++) { var a = ORI[ORL[i][0]], b = ORI[ORL[i][1]]; sline(c, a[0], a[1], b[0], b[1]); }
    for (i = 0; i < ORI.length; i++) {
      var S = ORI[i], big = i === 0 || i === 6;
      star(c, S[0], S[1], big ? 7 : 5, coloured ? COL[S[2]] : null, coloured ? 0.9 : 0.75);
    }
    if (at >= 0) { nib(c, 'rgba(255,220,120,0.9)', 2.5); c.beginPath(); c.arc(ORI[at][0], ORI[at][1], 24, 0, TAU); c.stroke(); }
  }
  function label(c, s, x, y, mw) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = Math.min(c.measureText(s).width, mw || 300) + 18;
    c.fillStyle = 'rgba(20,24,50,0.7)';
    c.beginPath(); c.roundRect ? c.roundRect(x - w / 2, y - 12, w, 24, 12) : c.rect(x - w / 2, y - 12, w, 24); c.fill();
    c.fillStyle = '#ffffff'; c.fillText(s, x, y + 1, mw || 300);
  }

  /* draws a card's sky; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#0c1028'; c.fillRect(0, 0, CW, CH);
    rect(c, '#b4bad4', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(10, 40, 400, 296); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    night(c);
    var e = play ? clamp((t - 0.3) / 0.9, 0, 1) : 0, col = COL[C.k], pulse = 1 + 0.08 * Math.sin(t * 5);
    switch (C.look) {
      case 'orion':
        orion(c, C.at, play && e > 0.5);
        break;
      case 'one':
        star(c, 210, 180, 16 * (play ? pulse : 1), e > 0 ? col : null, 0.9);
        if (e > 0 && e < 1) star(c, 210, 180, 16, null, 0.9 * (1 - e));
        break;
      case 'many':
        var R = rng(29);
        for (var i = 0; i < 40; i++) {
          var x = 40 + R() * 340, y = 70 + R() * 230, r = 2.5 + R() * 2.5;
          star(c, x, y, r, i % 4 === 3 ? (play ? (i % 8 === 3 ? COL.yellow : COL.blue) : null) : (e > 0 ? COL.red : null), 0.85);
        }
        break;
      case 'sun':
        /* close up: a big round star, white before she answers */
        var g = c.createRadialGradient(210, 180, 10, 210, 180, 120);
        g.addColorStop(0, e > 0 ? 'rgba(' + col + ',' + (0.35 + 0.4 * e) + ')' : 'rgba(240,240,255,0.5)'); g.addColorStop(1, 'rgba(240,240,255,0)');
        c.fillStyle = g; c.beginPath(); c.arc(210, 180, 120, 0, TAU); c.fill();
        c.fillStyle = e > 0 ? 'rgb(' + col + ')' : '#f4f4fa'; circ(c, 210, 180, 62);
        c.fillStyle = 'rgba(255,255,255,0.35)'; circ(c, 196, 166, 26);
        if (C.id === 'future' && play) {
          /* and, faint, how big it will one day swell */
          nib(c, 'rgba(' + COL.red + ',' + 0.6 * e + ')', 3); c.setLineDash([8, 8]); c.beginPath(); c.arc(210, 180, 130, 0, TAU); c.stroke(); c.setLineDash([]);
        }
        break;
    }
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, C.k === 'red' ? 'a cool star' : C.k === 'yellow' ? 'in between, like our Sun' : 'a very hot star', 210, 318, 300);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: hottest at the top, coolest at the bottom */
  var KEY = ['blue', 'yellow', 'red'];
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 424, 84, 168, 266);
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which colour?', 508, 104, 160);
    /* a bar from hot to cool */
    var g = c.createLinearGradient(0, 130, 0, 290);
    g.addColorStop(0, 'rgb(' + COL.blue + ')'); g.addColorStop(0.5, 'rgb(' + COL.yellow + ')'); g.addColorStop(1, 'rgb(' + COL.red + ')');
    c.fillStyle = g; c.fillRect(438, 128, 10, 164);
    c.fillStyle = '#6a6458'; cfont(c, '700 15px Nunito, sans-serif'); c.fillText('hot', 443, 118, 40); c.fillText('cool', 443, 304, 40);
    for (var i = 0; i < KEY.length; i++) {
      var K = kindOf(KEY[i]), y = 150 + i * 62, on = K.id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 456, y - 24, 130, 48);
      c.fillStyle = 'rgb(' + COL[K.id] + ')'; circ(c, 474, y, 9);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.name, 534, y, 96);
    }
    c.fillStyle = '#2a2a2a'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 508, 336, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var KC = GG.StarColours = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, starcolours: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 117, 1180, 300, 5, true, 2); },
    labelOf: function () { return ['STARS', 'star lamp']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out what colour each star is' : 'Tap to look at today\u2019s star cards';
    },

    /* ---------- in the world ---------- */
    /* a dark round globe on a brass pole, with three tiny stars in it,
       red, yellow and blue. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#b08a3a'; c.fillRect(-1.5, -26, 3, 12);
        c.fillStyle = '#c8a04a'; c.beginPath(); c.ellipse(0, -14, 7, 2.5, 0, 0, TAU); c.fill();
        c.fillStyle = '#141838'; c.beginPath(); c.arc(0, -37, 13, 0, TAU); c.fill();
        GG.dr.nib(c, '#c8a04a', 1.6); c.beginPath(); c.arc(0, -37, 13, 0, TAU); c.stroke();
        c.fillStyle = '#ff7850'; c.beginPath(); c.arc(-5, -33, 2.4, 0, TAU); c.fill();
        c.fillStyle = '#ffd65a'; c.beginPath(); c.arc(2, -43, 2.4, 0, TAU); c.fill();
        c.fillStyle = '#8cb8ff'; c.beginPath(); c.arc(6, -34, 2.4, 0, TAU); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.arc(-5, -43, 3, 0, TAU); c.fill();
      });
    },
    draw: function () {
      var v = this.v, cv = GG.$('kc-stage');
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
  GG.pickTable(KC, {
    key: 'starcolours', pre: 'kc', per: PER_DAY, order: order, qs: QS, facts: GG.STARCOLOUR_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'Stars come in different colours, and the colour tells how hot a star is: blue stars are the hottest, red stars the coolest, and yellow stars like our Sun are in between. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it a red, a yellow or a blue star?';
    },
    run: 'Watch the star\u2026', more: 'And a question about stars:',
    note: function (D, qn) { return 'Days at the star lamp: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(KC, { key: 'starcolours', pre: 'kc', hint: 'Near here there is a little star lamp. Is each card a red, a yellow or a blue star?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
