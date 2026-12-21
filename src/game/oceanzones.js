/* Guin's Garden - v1.164: Down through the ocean

   A little table with a tall model of the ocean on it, from the bright
   water at the top to the black deep. Each day three cards come up, one at
   a time, out of twelve clues: the top 200 metres, very faint sunlight,
   light that comes only from animals, a name that means no bottom. She says
   which zone it is: the sunlight zone, the twilight zone, the midnight
   zone or the abyss. Then a little yellow submersible dives down to that
   zone, turning its lights on as the water gets darker, and the zone
   lights up.

   Every fact was checked (December 2026), from NOAA's JetStream, "Layers
   of the Ocean":
   - the epipelagic or sunlight zone, from the surface to 200 metres (660
     feet); most of the visible light is there; the wind keeps it mixed;
     sea surface temperatures as high as 36 degrees C in the Persian Gulf;
   - the mesopelagic or twilight zone, from 200 to 1,000 metres (3,300
     feet); sunlight this deep is very faint; temperature changes are the
     greatest in this zone (the thermocline); bioluminescence begins to
     appear on organisms here; fishes' eyes are larger and generally
     directed upward;
   - the bathypelagic or midnight zone, from 1,000 to 4,000 metres (13,100
     feet); the only light is the bioluminescence of the animals
     themselves; the temperature never strays far from 4 degrees C; at
     4,000 metres the pressure is over 5,850 pounds per square inch; sperm
     whales can dive down to this level;
   - the abyssopelagic zone, the abyss, from 4,000 to 6,000 metres (19,700
     feet); pitch-black and near freezing; the name comes from Greek and
     means no bottom; three-quarters of the deep-ocean floor lies in it;
   - the hadalpelagic zone, the trenches, from 6,000 metres to the very
     bottom, 10,994 metres in the Mariana Trench.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.oceanzones = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> 'sun', 'twi',
   'mid' or 'abyss'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the bridge model */
  var WAIT = 2775;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  /* the model: the water's surface, each zone's top, and the sea floor (not to scale) */
  var SURF = 52, ZTOP = { sun: 52, twi: 128, mid: 204, abyss: 290 }, FLOOR = 372, X0 = 70, X1 = 400;

  var KINDS = [
    { id: 'sun', name: 'Sunlight zone', secret: 'Most of the light', col: '#5ab4e6' },
    { id: 'twi', name: 'Twilight zone', secret: 'Very faint light', col: '#2a6aa8' },
    { id: 'mid', name: 'Midnight zone', secret: 'Only glowing animals', col: '#14305a' },
    { id: 'abyss', name: 'The abyss', secret: 'Pitch-black and cold', col: '#080e22' }
  ];
  var CARDS = [
    { id: 'top', k: 'sun', name: 'The top 200 metres', ask: 'The top layer of the ocean, from the surface down to 200 metres.',
      says: 'Sunlight zone! It reaches from the surface of the ocean down to 200 metres.' },
    { id: 'light', k: 'sun', name: 'Most of the light', ask: 'The layer that holds most of the ocean\u2019s light.',
      says: 'Sunlight zone! Most of the light in the ocean is in this top layer.' },
    { id: 'wind', k: 'sun', name: 'Stirred by the wind', ask: 'The layer the wind keeps stirred and mixed.',
      says: 'Sunlight zone! The wind keeps this top layer of the ocean mixed.' },
    { id: 'twi1000', k: 'twi', name: '200 to 1,000 metres', ask: 'The layer from 200 metres down to 1,000 metres deep.',
      says: 'Twilight zone! It reaches from 200 metres down to 1,000 metres.' },
    { id: 'faint', k: 'twi', name: 'Very faint sunlight', ask: 'Sunlight still reaches this layer, but it is very faint.',
      says: 'Twilight zone! Sunlight this deep is very faint.' },
    { id: 'glow', k: 'twi', name: 'Glowing begins', ask: 'The layer where living things first start to glow, and fish have big eyes that look upward.',
      says: 'Twilight zone! This is where bioluminescence, living things making their own light, begins to appear.' },
    { id: 'mid4000', k: 'mid', name: 'Down to 4,000 metres', ask: 'The layer from 1,000 metres down to 4,000 metres deep.',
      says: 'Midnight zone! It reaches from 1,000 metres down to 4,000 metres.' },
    { id: 'only', k: 'mid', name: 'Light from animals', ask: 'No sunlight at all: the only light comes from the animals themselves.',
      says: 'Midnight zone! The only light here is the glow of the animals themselves.' },
    { id: 'whale', k: 'mid', name: 'A sperm whale dives', ask: 'Cold water, always close to 4\u00b0C, where sperm whales can dive down from the surface.',
      says: 'Midnight zone! It stays close to 4\u00b0C, and sperm whales can dive down this deep.' },
    { id: 'ab6000', k: 'abyss', name: 'Down to 6,000 metres', ask: 'The layer from 4,000 metres down to 6,000 metres deep.',
      says: 'The abyss! It reaches from 4,000 metres down to 6,000 metres.' },
    { id: 'nobottom', k: 'abyss', name: 'Means no bottom', ask: 'A layer whose name comes from the Greek for no bottom.',
      says: 'The abyss! Its name comes from Greek, and means no bottom.' },
    { id: 'floor', k: 'abyss', name: 'The deep-sea floor', ask: 'Three-quarters of the deep-ocean floor lies in this pitch-black, near-freezing layer.',
      says: 'The abyss! Three-quarters of the deep-ocean floor lies in it, in the dark, near freezing.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'most', q: 'Which zone of the ocean has the most light?',
      opts: ['The sunlight zone', 'The midnight zone', 'The abyss'], right: 0,
      why: 'Most of the ocean\u2019s light is in the sunlight zone, the top 200 metres.' },
    { id: 'deep', q: 'How deep does the sunlight zone reach?',
      opts: ['200 metres', '10 metres', '4,000 metres'], right: 0,
      why: 'The sunlight zone reaches from the surface down to 200 metres.' },
    { id: 'bio', q: 'What is bioluminescence?',
      opts: ['Living things making their own light', 'Sunlight shining through water', 'The sound whales make'], right: 0,
      why: 'Bioluminescence is light made by living things. It begins to appear in the twilight zone.' },
    { id: 'midlight', q: 'Where does the light in the midnight zone come from?',
      opts: ['Animals that glow', 'The Sun', 'The Moon'], right: 0,
      why: 'No sunlight reaches the midnight zone. The only light is the glow of the animals themselves.' },
    { id: 'name', q: 'What does the word abyss mean?',
      opts: ['No bottom, in Greek', 'Very cold, in Latin', 'Deep blue, in French'], right: 0,
      why: 'Abyss comes from Greek and means no bottom.' },
    { id: 'cold', q: 'About how cold is the water in the midnight zone?',
      opts: ['Close to 4\u00b0C', 'Close to 30\u00b0C', 'Boiling hot'], right: 0,
      why: 'The midnight zone never strays far from 4\u00b0C.' },
    { id: 'trench', q: 'Where is the deepest point in the ocean?',
      opts: ['The Mariana Trench', 'The middle of the Atlantic', 'The North Sea'], right: 0,
      why: 'The deepest point is in the Mariana Trench, 10,994 metres down.' },
    { id: 'whale', q: 'Which animal can dive down into the midnight zone?',
      opts: ['A sperm whale', 'A garden snail', 'A robin'], right: 0,
      why: 'Sperm whales can dive down to the midnight zone, 1,000 metres down or more.' }
  ];

  GG.OCEANZONES_FACTS = [
    'The sunlight zone reaches from the surface of the ocean down to 200 metres (660 feet). Most of the ocean\u2019s light is there, and the wind keeps it mixed.',
    'The twilight zone reaches from 200 to 1,000 metres down. Sunlight there is very faint.',
    'In the twilight zone, living things begin to make their own light. This is called bioluminescence.',
    'Fish in the twilight zone have large eyes that mostly look upward.',
    'The midnight zone reaches from 1,000 to 4,000 metres down. The only light there comes from the animals themselves, and the water stays close to 4\u00b0C.',
    'At 4,000 metres down, the water presses with over 5,850 pounds on every square inch.',
    'Sperm whales can dive down into the midnight zone.',
    'The abyss reaches from 4,000 to 6,000 metres down. Its name comes from Greek and means no bottom, and three-quarters of the deep-ocean floor lies in it.',
    'Below the abyss are the trenches. The deepest point, in the Mariana Trench, is 10,994 metres down.'
  ];

  function poly(c, P) { pen(c, P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); shut(c); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fill(); }
  function hz(a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function kindOf(id) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i]; return KINDS[0]; }
  function zoneBottom(id) { return id === 'sun' ? ZTOP.twi : id === 'twi' ? ZTOP.mid : id === 'mid' ? ZTOP.abyss : FLOOR; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('oceanzones-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  function label(c, text, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = c.measureText(text).width + 16;
    rect(c, 'rgba(255,255,255,0.94)', x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }
  /* the sky, the four zones (the one lit up brightened), the floor with its trench, and the depths at the side */
  function water(c, on, e, t) {
    var g = c.createLinearGradient(0, 0, 0, SURF);
    g.addColorStop(0, '#9ad4f4'); g.addColorStop(1, '#d8f0fa');
    c.fillStyle = g; c.fillRect(0, 0, CW, SURF);
    for (var i = 0; i < KINDS.length; i++) {
      var K = KINDS[i], y0 = ZTOP[K.id], y1 = zoneBottom(K.id);
      rect(c, K.col, 0, y0, CW, y1 - y0);
      if (K.id === on && e > 0) { rect(c, 'rgba(255,244,200,' + (0.14 * e).toFixed(3) + ')', X0, y0, X1 - X0, y1 - y0); nib(c, 'rgba(255,214,90,' + e.toFixed(3) + ')', 3); c.strokeRect(X0 + 1.5, y0 + 1.5, X1 - X0 - 3, y1 - y0 - 3); }
    }
    /* sunbeams fading as they go down */
    var sg = c.createLinearGradient(0, SURF, 0, ZTOP.mid);
    sg.addColorStop(0, 'rgba(255,255,220,0.32)'); sg.addColorStop(1, 'rgba(255,255,220,0)');
    c.fillStyle = sg;
    for (i = 0; i < 4; i++) { var bx = 120 + i * 80 + Math.sin(t * 0.6 + i) * 6; poly(c, [bx - 10, SURF, bx + 10, SURF, bx + 40, ZTOP.mid, bx + 4, ZTOP.mid]); }
    /* waves */
    nib(c, 'rgba(255,255,255,0.8)', 2); c.beginPath(); c.moveTo(0, SURF);
    for (var x = 0; x <= CW; x += 10) c.lineTo(x, SURF + Math.sin(x * 0.05 + t * 2) * 2);
    c.stroke();
    /* glowing dots from the twilight zone down */
    for (i = 0; i < 26; i++) {
      var gy = ZTOP.twi + 10 + hz(i, 2) * (FLOOR - ZTOP.twi - 20), gx = 20 + hz(i, 1) * 560, tw = 0.5 + 0.5 * Math.sin(t * 2 + i * 1.7);
      var deep = (gy - ZTOP.twi) / (FLOOR - ZTOP.twi);
      c.fillStyle = 'rgba(140,255,220,' + ((0.25 + 0.5 * deep) * tw).toFixed(3) + ')'; circ(c, gx, gy, 1.6 + hz(i, 3) * 1.4);
    }
    /* the sea floor, with a trench going down past the bottom */
    c.fillStyle = '#3a3428'; poly(c, [0, FLOOR, 250, FLOOR, 270, CH, 300, CH, 320, FLOOR, CW, FLOOR, CW, CH, 0, CH]);
    c.fillStyle = '#04060e'; poly(c, [250, FLOOR, 320, FLOOR, 300, CH, 270, CH]);
    /* the depths down the side */
    cfont(c, '800 15px Nunito, sans-serif'); c.textAlign = 'left';
    var D = [['0 m', SURF], ['200 m', ZTOP.twi], ['1,000 m', ZTOP.mid], ['4,000 m', ZTOP.abyss], ['6,000 m', FLOOR]];
    for (i = 0; i < D.length; i++) {
      rect(c, 'rgba(255,255,255,0.85)', 0, D[i][1] - 10, 64, 20);
      c.fillStyle = '#1a2a3a'; c.fillText(D[i][0], 4, D[i][1], 58);
    }
    c.textAlign = 'center';
  }
  /* the little yellow submersible, its lights on once the water is dark */
  function sub(c, x, y, lights, t) {
    if (lights > 0) {
      var g = c.createRadialGradient(x + 22, y + 4, 2, x + 22, y + 4, 60);
      g.addColorStop(0, 'rgba(255,250,200,' + (0.7 * lights).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,250,200,0)');
      c.fillStyle = g; poly(c, [x + 18, y, x + 90, y - 26, x + 90, y + 36, x + 18, y + 8]);
    }
    c.fillStyle = '#f0c030'; c.beginPath(); c.ellipse(x, y + 4, 22, 13, 0, 0, TAU); c.fill();
    rect(c, '#e0a820', x - 8, y - 14, 14, 7);
    c.fillStyle = '#bfe4f4'; circ(c, x + 9, y + 2, 6); nib(c, '#a07810', 2); c.beginPath(); c.arc(x + 9, y + 2, 6, 0, TAU); c.stroke();
    rect(c, '#a07810', x - 28, y, 6, 8);
    nib(c, '#a07810', 2); var a = t * 12; sline(c, x - 30, y + 4 + Math.sin(a) * 5, x - 30, y + 4 - Math.sin(a) * 5);
    c.fillStyle = lights > 0 ? '#fffad0' : '#c8c0a0'; circ(c, x + 20, y + 4, 2.4);
  }
  function whale(c, x, y) {
    c.fillStyle = 'rgba(128,140,158,0.95)';
    c.beginPath(); c.moveTo(x - 46, y); c.quadraticCurveTo(x - 40, y - 16, x + 10, y - 14); c.quadraticCurveTo(x + 36, y - 12, x + 38, y + 4);
    c.quadraticCurveTo(x + 30, y + 14, x - 10, y + 10); c.quadraticCurveTo(x - 36, y + 8, x - 46, y); c.fill();
    poly(c, [x - 44, y, x - 62, y - 12, x - 56, y + 2, x - 62, y + 14]);
    c.fillStyle = '#e8eef2'; circ(c, x + 24, y - 4, 1.8);
  }

  /* draws a card's scene; u goes 0 to 1 over the run, then holds */
  function scene(c, C, t, u, play) {
    var k = play ? ease(u) : 0, e = play ? clamp((t - 2.2) / 0.6, 0, 1) : 0;
    water(c, C.k, e, t);
    if (!play) return;
    /* the submersible dives from the surface to the middle of the zone */
    var yT = (ZTOP[C.k] + zoneBottom(C.k)) / 2, y = SURF - 4 + (yT - SURF + 4) * k, x = 150 + 60 * Math.sin(k * 2.4);
    var dark = clamp((y - ZTOP.twi + 30) / 80, 0, 1);
    if (C.id === 'whale') whale(c, 300 - 80 * (1 - k), SURF + 20 + (yT + 30 - SURF - 20) * k);
    sub(c, x, y, dark, t);
  }

  /* the key at the side: the four zones, the one it is lit up */
  function effect(c, C, f, t) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 420, 82, 170, 252);
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which zone?', 505, 102, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var id = KINDS[i].id, y = 134 + i * 40, on = id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 428, y - 16, 154, 32);
      rect(c, KINDS[i].col, 434, y - 13, 26, 26);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.textAlign = 'left'; c.fillText(KINDS[i].name, 466, y, 112); c.textAlign = 'center';
    }
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 505, 306, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var OZ = GG.OceanZones = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, oceanzones: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 91, 1180, -300, 5, true, 2); },
    labelOf: function () { return ['OCEAN', 'ocean zones model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to sort the ocean zones' : 'Tap to look at today\u2019s ocean zones';
    },

    /* ---------- in the world ---------- */
    /* a little table with a tall glass tank, blue at the top and nearly black at the bottom. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        GG.dr.stand(c);
        rect(c, '#5ab4e6', -9, -36, 18, 6);
        rect(c, '#2a6aa8', -9, -30, 18, 6);
        rect(c, '#14305a', -9, -24, 18, 5);
        rect(c, '#080e22', -9, -19, 18, 5);
        nib(c, 'rgba(255,255,255,0.8)', 0.8); c.strokeRect(-9, -36, 18, 22);
        c.fillStyle = '#f0c030'; c.beginPath(); c.ellipse(-2, -27, 2.6, 1.6, 0, 0, TAU); c.fill();
        c.fillStyle = '#8cffdc'; circ(c, 4, -22, 0.6); circ(c, -5, -17, 0.6);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('oz-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var C = v.run || (v.stage === 'guess' ? this.nextCard() : null), t = -1;
      if (!C && v.last) C = cardOf(v.last);
      if (!C) C = order()[0];
      if (v.stage === 'run' && v.run) {
        t = GG.dr.run(this, v, now, RUN, HOLD);
        if (t === null) return;
      } else if (v.last === C.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), play = t >= 0;
      c.save();
      scene(c, C, play ? t : 0, play ? clamp(t / 2, 0, 1) : 0, play);
      if (play) effect(c, C, f, t);
      else { c.fillStyle = '#e09a10'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 240, 96); }
      c.restore();
      if (t >= RUN) {
        var ok = G[C.id] === C.k;
        rect(c, 'rgba(255,255,255,0.94)', 380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; cfont(c, '800 17px Nunito, sans-serif');
        c.fillText(kindOf(C.k).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      if (play && f > 0.3) label(c, C.name, 240, CH - 18);
      /* the three cards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      cfont(c, '800 16px Nunito, sans-serif');
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === C ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.k; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(OZ, {
    key: 'oceanzones', pre: 'oz', per: PER_DAY, order: order, qs: QS, facts: GG.OCEANZONES_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'The ocean has layers called zones: the sunlight zone, the twilight zone, the midnight zone and the abyss. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which zone is it?';
    },
    run: 'Watch the submersible dive\u2026', more: 'And a question about the ocean:',
    rest: 'Those were today\u2019s three ocean cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three ocean cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the ocean model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(OZ, { key: 'oceanzones', pre: 'oz', hint: 'Near here there is a tall model of the ocean, from the bright top to the dark deep. Which zone is which?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
