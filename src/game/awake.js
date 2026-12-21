/* Guin's Garden - v1.158: Day, night or dusk?

   A little table with a day-and-night board on it. Each day three cards
   come up, one at a time, out of ten: each shows an animal, a bat, a
   raccoon, a mule deer, a honey bee, a hummingbird. She says when it is
   busiest: in the day, at night, or at dawn and dusk. Then the sky behind
   it turns to that time, and the day-and-night dial at the side lights up.

   Every fact was checked (December 2026):
   - National Park Service, Arches National Park, "Animals": most desert
     animals are nocturnal, most active at night; mostly nocturnal animals
     include skunks, foxes, bobcats, bats and owls; animals most active at
     dawn and dusk are called crepuscular, and include mule deer, coyotes,
     porcupines and desert cottontails; a few are active during the day,
     diurnal, like rock squirrels, chipmunks, lizards, snakes, hawks and
     eagles; snakes and lizards are active during the day in late spring
     and early autumn and become crepuscular in the heat of summer; many
     animals change their active times with the season.
   - National Wildlife Federation, "Raccoon": they are nocturnal; nimble,
     almost hand-like paws.
   - National Park Service, Jewel Cave, "Mule Deer": named for their huge
     ears like a mule's; most active at dawn and dusk.
   - National Park Service, Devils Tower, "Rabbits": mountain (Nuttall's)
     cottontails are most active during the dawn and dusk hours.
   - National Park Service, Shenandoah, "Black Bear": bears are most
     active at dawn and dusk, but are also seen during daylight hours.
   - North Carolina Wildlife Resources Commission, "Fox Squirrel":
     diurnal, and active for 8 to 14 hours; nests in big old trees.
   - Clemson University Home and Garden Information Center, "Luna Moth":
     like most moths, luna moths are mostly active at night, though they
     are sometimes seen in the day.
   - University of California, Riverside (republished from USA Today),
     "Bee home before dark": honey bees and bumble bees only fly during
     the day, and use the sun's light (polarised light) to guide them.
   - Butterfly Conservation, FAQ: butterflies fly almost entirely during
     the day, whereas many moths are nocturnal; butterflies usually have
     club-ended antennae. Florida Museum of Natural History, butterfly
     questions and answers: at night butterflies usually shelter under
     leaves or in crevices.
   - Cornell Lab of Ornithology, Bird Academy, "How high-energy
     hummingbirds survive": most hummingbirds go into torpor at night, an
     energy saving state far deeper than sleep, letting the outside air
     set their body temperature.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.awake = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'day', 'night' or
   'twilight'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont;
  var ell = GG.dr.ell0, clamp = GG.dr.clamp, ease = GG.dr.ease;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the simple machines */
  var WAIT = 2595;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var TIMES = [
    { id: 'day', name: 'In the day', secret: 'Diurnal: busy by day' },
    { id: 'night', name: 'At night', secret: 'Nocturnal: busy at night' },
    { id: 'twilight', name: 'At dawn and dusk', secret: 'Crepuscular: dawn and dusk' }
  ];
  var CARDS = [
    { id: 'bat', w: 'night', name: 'The little brown bat', ask: 'A little brown bat, with its leathery wings spread wide.',
      says: 'At night! Bats are nocturnal: they are busiest at night.' },
    { id: 'raccoon', w: 'night', name: 'The raccoon', ask: 'A raccoon, with a stripy tail and nimble, almost hand-like paws.',
      says: 'At night! Raccoons are nocturnal.' },
    { id: 'luna', w: 'night', name: 'The luna moth', ask: 'A pale green luna moth, with long tails on its back wings.',
      says: 'At night! Like most moths, luna moths are busy at night, though they are sometimes seen in the day.' },
    { id: 'deer', w: 'twilight', name: 'The mule deer', ask: 'A mule deer, named for its huge ears, like a mule\u2019s.',
      says: 'At dawn and dusk! Mule deer are most active at dawn and dusk. Animals like that are called crepuscular.' },
    { id: 'rabbit', w: 'twilight', name: 'The cottontail', ask: 'A mountain cottontail rabbit, with its fluffy white tail.',
      says: 'At dawn and dusk! Mountain cottontails are most active in the hours of dawn and dusk.' },
    { id: 'bear', w: 'twilight', name: 'The black bear', ask: 'A black bear wandering slowly through the woods.',
      says: 'At dawn and dusk! Black bears are most active at dawn and dusk, though people see them in the day too.' },
    { id: 'squirrel', w: 'day', name: 'The fox squirrel', ask: 'A fox squirrel at the foot of a big old tree, where it has its nest.',
      says: 'In the day! Fox squirrels are diurnal: they are busy for 8 to 14 hours of the day.' },
    { id: 'bee', w: 'day', name: 'The honey bee', ask: 'A honey bee buzzing from flower to flower.',
      says: 'In the day! Honey bees only fly in the daytime. They use light from the sun to find their way.' },
    { id: 'humming', w: 'day', name: 'The hummingbird', ask: 'A tiny hummingbird, hovering beside a flower on a blur of wings.',
      says: 'In the day! Hummingbirds are busy by day. At night most go into torpor, which is even deeper than sleep.' },
    { id: 'butterfly', w: 'day', name: 'The butterfly', ask: 'A small blue butterfly, its feelers ending in little clubs.',
      says: 'In the day! Butterflies fly almost only in the daytime. At night they shelter under leaves or in cracks.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'nocturnal', q: 'What does nocturnal mean?',
      opts: ['Busy at night', 'Busy in the day', 'Asleep all winter'], right: 0,
      why: 'A nocturnal animal is busiest at night, like a bat or an owl.' },
    { id: 'diurnal', q: 'What does diurnal mean?',
      opts: ['Busy in the day', 'Busy at night', 'Living in water'], right: 0,
      why: 'A diurnal animal is busiest during the day, like a squirrel or a hawk.' },
    { id: 'crepuscular', q: 'What do we call an animal that is busiest at dawn and dusk?',
      opts: ['Crepuscular', 'Nocturnal', 'Diurnal'], right: 0,
      why: 'Crepuscular animals are busiest at dawn and dusk, like mule deer and cottontail rabbits.' },
    { id: 'bees', q: 'Why do honey bees only fly in the daytime?',
      opts: ['They use light from the sun to find their way', 'They are much too heavy to fly in the dark', 'Their wings fall off after dark'], right: 0,
      why: 'Honey bees and bumble bees use light from the sun to guide them, so they only fly in the day.' },
    { id: 'torpor', q: 'What do most hummingbirds do at night?',
      opts: ['Go into torpor, deeper than sleep', 'Fly about all night long', 'Sing loudly until morning'], right: 0,
      why: 'At night most hummingbirds go into torpor, an energy-saving state far deeper than sleep, and their bodies cool down.' },
    { id: 'moth', q: 'Something with wings is fluttering round a lamp at night. Is it more likely to be a butterfly or a moth?',
      opts: ['A moth', 'A butterfly', 'They are just as likely'], right: 0,
      why: 'Butterflies fly almost only in the day, while many moths are nocturnal.' },
    { id: 'season', q: 'Can an animal change the time of day it is busy, as the seasons change?',
      opts: ['Yes, some do', 'No, never', 'Only fish can'], right: 0,
      why: 'Yes. Snakes and lizards are out in the day in spring and autumn, but switch to dawn and dusk in the heat of summer.' },
    { id: 'shelter', q: 'Where do butterflies usually go at night?',
      opts: ['They shelter under leaves or in cracks', 'They fly up to the Moon', 'They swim in ponds'], right: 0,
      why: 'At night, or in bad weather, butterflies usually shelter under leaves or in cracks.' }
  ];

  GG.AWAKE_FACTS = [
    'Animals that are busiest at night are nocturnal. Those busiest in the day are diurnal, and those busiest at dawn and dusk are crepuscular.',
    'Bats, owls and foxes are mostly nocturnal, and so are raccoons.',
    'Mule deer, coyotes and cottontail rabbits are most active at dawn and dusk.',
    'Black bears are most active at dawn and dusk, but people see them in the day too.',
    'Squirrels, chipmunks, hawks and eagles are diurnal. A fox squirrel can be busy for 8 to 14 hours of the day.',
    'Honey bees and bumble bees only fly in the day. They use light from the sun to find their way.',
    'Butterflies fly almost only in the day, and shelter under leaves or in cracks at night. Many moths, like the luna moth, are nocturnal.',
    'Hummingbirds are busy in the day. At night most go into torpor, a state even deeper than sleep, and their bodies cool down.',
    'Some animals change with the seasons: snakes and lizards are out in the day in spring and autumn, but at dawn and dusk in the heat of summer.'
  ];

  function poly(c, P) { pen(c, P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); shut(c); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fill(); }
  function hz(a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function timeOf(id) { for (var i = 0; i < TIMES.length; i++) if (TIMES[i].id === id) return TIMES[i]; return TIMES[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('awake-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.w === T.w; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  function grad(c, top, bot) { var g = c.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, top); g.addColorStop(1, bot); return g; }
  /* the sky for a time of day: a is how far it has turned (0 is the plain, unknown sky) */
  function sky(c, w, a, t) {
    rect(c, grad(c, '#c8c4d4', '#e4e0ea'), 0, 0, CW, CH);
    if (a <= 0) return;
    c.save(); c.globalAlpha = a;
    if (w === 'day') {
      rect(c, grad(c, '#6ab4ec', '#cde8f8'), 0, 0, CW, CH);
      c.fillStyle = 'rgba(255,236,140,0.45)'; circ(c, 120, 70, 46);
      c.fillStyle = '#ffe46a'; circ(c, 120, 70, 30);
    } else if (w === 'night') {
      rect(c, grad(c, '#141a3a', '#2c3a6a'), 0, 0, CW, CH);
      c.fillStyle = '#fff';
      for (var i = 0; i < 40; i++) { var tw = 0.5 + 0.5 * Math.sin(t * 3 + i); c.globalAlpha = a * (0.4 + 0.6 * tw); circ(c, hz(i, 1) * CW, hz(i, 2) * 230, 1 + hz(i, 3) * 1.4); }
      c.globalAlpha = a;
      c.fillStyle = '#f4f0d0'; circ(c, 110, 70, 26); c.fillStyle = '#1c2448'; circ(c, 122, 62, 22);
    } else {
      rect(c, grad(c, '#4a4a8a', '#f4a868'), 0, 0, CW, CH);
      c.fillStyle = 'rgba(255,200,120,0.6)'; circ(c, 110, 262, 46);
      c.fillStyle = '#ffb060'; circ(c, 110, 262, 28);
    }
    c.restore();
  }
  /* the ground, darker at night */
  function ground(c, w, a, y) {
    rect(c, '#8acb5a', 0, y, CW, CH - y);
    var dk = w === 'night' ? 0.55 : w === 'twilight' ? 0.25 : 0;
    if (dk > 0 && a > 0) rect(c, 'rgba(10,16,40,' + (dk * a) + ')', 0, y, CW, CH - y);
  }
  function shade(c, w, a) {
    var dk = w === 'night' ? 0.45 : w === 'twilight' ? 0.18 : 0;
    if (dk > 0 && a > 0) rect(c, 'rgba(10,16,40,' + (dk * a) + ')', 0, 0, CW, CH);
  }
  function label(c, text, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = c.measureText(text).width + 16;
    rect(c, 'rgba(255,255,255,0.94)', x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }
  function animal(c, id, x, y, px, faceLeft, t) {
    var def = (GG.ANIMAL_BY_ID || {})[id];
    if (def && GG.AnimalArt) GG.AnimalArt.draw(c, def, x, y, GG.animalFit ? GG.animalFit(def, px) : 2, !!faceLeft, t);
  }
  function bug(c, id, x, y, s, ang, t) {
    var def = (GG.BUG_BY_ID || {})[id];
    if (def && GG.BugArt) GG.BugArt.draw(c, def, x, y, s, ang, t);
  }
  function flower(c, x, y, col, s) {
    c.strokeStyle = '#4a8a3a'; c.lineWidth = 3 * s; pen(c, x, y); c.lineTo(x, y + 70 * s); c.stroke();
    c.fillStyle = col; for (var i = 0; i < 5; i++) { var a = i * TAU / 5; ell(c, x + Math.cos(a) * 11 * s, y + Math.sin(a) * 11 * s, 9 * s, 6 * s, a); }
    c.fillStyle = '#f0c040'; circ(c, x, y, 6 * s);
  }
  function tree(c, x, y) {
    rect(c, '#7a5430', x - 22, y - 200, 44, 200);
    c.fillStyle = '#5a9a3a'; circ(c, x, y - 230, 80); circ(c, x - 60, y - 200, 50); circ(c, x + 60, y - 200, 50);
  }

  /* draws a card's scene; a is how far the sky has turned to the answer */
  function scene(c, C, a, t) {
    var w = C.w;
    sky(c, w, a, t);
    if (C.id === 'bat') {
      ground(c, w, a, 330); tree(c, 360, 330);
      animal(c, 'little_brown_bat', 200, 200 + Math.sin(t * 3) * 10, 190, false, t);
    } else if (C.id === 'raccoon') {
      ground(c, w, a, 300); tree(c, 380, 300);
      animal(c, 'raccoon', 200, 300, 220, false, t * 0.6);
    } else if (C.id === 'luna') {
      ground(c, w, a, 330);
      c.fillStyle = '#4a7a3a'; ell(c, 220, 250, 120, 40, -0.2);
      bug(c, 'luna_moth', 210, 190, 6, -0.2, t);
    } else if (C.id === 'deer') {
      ground(c, w, a, 300);
      c.fillStyle = '#6a9a4a'; ell(c, 80, 300, 90, 40); ell(c, 360, 300, 80, 34);
      animal(c, 'mule_deer', 210, 310, 250, false, t * 0.5);
    } else if (C.id === 'rabbit') {
      ground(c, w, a, 290);
      c.fillStyle = '#6a9a4a'; ell(c, 340, 290, 90, 46);
      animal(c, 'nuttalls_cottontail', 200, 300, 170, false, t * 0.5);
    } else if (C.id === 'bear') {
      ground(c, w, a, 300); tree(c, 70, 300); tree(c, 380, 300);
      animal(c, 'black_bear', 220, 312, 260, false, t * 0.4);
    } else if (C.id === 'squirrel') {
      ground(c, w, a, 320); tree(c, 300, 320);
      c.fillStyle = '#8a6a3a'; ell(c, 330, 150, 26, 18);
      animal(c, 'fox_squirrel', 170, 320, 150, false, t * 0.6);
    } else if (C.id === 'bee') {
      ground(c, w, a, 330);
      flower(c, 120, 230, '#e080b0', 1.4); flower(c, 300, 250, '#a080e0', 1.2);
      var bx = 200 + Math.sin(t * 1.4) * 80, by = 180 + Math.sin(t * 2.6) * 20;
      bug(c, 'honeybee', bx, by, 7, 0.1 * Math.sin(t * 6), t);
    } else if (C.id === 'humming') {
      ground(c, w, a, 330);
      flower(c, 290, 200, '#e04a4a', 1.6);
      animal(c, 'rufous_hummingbird', 190, 210 + Math.sin(t * 2) * 6, 170, false, t);
    } else if (C.id === 'butterfly') {
      ground(c, w, a, 330);
      flower(c, 180, 230, '#f0c040', 1.5); flower(c, 320, 260, '#e080b0', 1.2);
      bug(c, 'blue_butterfly', 200, 200 + Math.sin(t * 2) * 8, 5, -0.1, t);
    }
    shade(c, w, a * 0.6);
  }

  /* the day-and-night dial at the side: the day at the top, the night below, dawn and dusk at the sides */
  var DX = 505, DY = 196, DR = 64;
  function dial(c, w, e, t) {
    var tw = 0.35;   // half the angle of each dawn and dusk wedge
    var seg = function (a0, a1) { pen(c, DX, DY); c.arc(DX, DY, DR, a0, a1); shut(c); };
    c.fillStyle = '#7ac0f0'; seg(Math.PI + tw, TAU - tw);
    c.fillStyle = '#1c2448'; seg(tw, Math.PI - tw);
    c.fillStyle = '#f4a060'; seg(-tw, tw); seg(Math.PI - tw, Math.PI + tw);
    c.fillStyle = '#ffe46a'; circ(c, DX, DY - 38, 11);
    c.fillStyle = '#f4f0d0'; circ(c, DX, DY + 38, 10); c.fillStyle = '#1c2448'; circ(c, DX + 5, DY + 34, 8);
    c.fillStyle = '#ffb060'; circ(c, DX - DR + 14, DY, 7); circ(c, DX + DR - 14, DY, 7);
    c.strokeStyle = '#3a3a48'; c.lineWidth = 2; c.beginPath(); c.arc(DX, DY, DR, 0, TAU); c.stroke();
    if (e > 0) {
      c.save(); c.globalAlpha = e * (0.6 + 0.4 * Math.sin(t * 4));
      c.strokeStyle = '#f0a020'; c.lineWidth = 6; c.lineCap = 'round';
      var arcs = w === 'day' ? [[Math.PI + tw, TAU - tw]] : w === 'night' ? [[tw, Math.PI - tw]] : [[-tw, tw], [Math.PI - tw, Math.PI + tw]];
      for (var i = 0; i < arcs.length; i++) { c.beginPath(); c.arc(DX, DY, DR + 6, arcs[i][0], arcs[i][1]); c.stroke(); }
      c.lineCap = 'butt'; c.restore();
    }
  }
  function effect(c, C, f, t) {
    var k = ease(f / 0.4), e = ease((f - 0.2) / 0.6);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 420, 82, 170, 252);
    dial(c, C.w, e, t);
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(timeOf(C.w).secret, 505, 300, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var AW = GG.Awake = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, awake: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, TIMES: TIMES, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 85, 1180, -300, 5, true, 2); },
    labelOf: function () { return ['AWAKE', 'day and night board']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the day and night board' : 'Tap to look at today\u2019s day and night board';
    },

    /* ---------- in the world ---------- */
    /* a little table with a round board on it, half day and half night. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        GG.dr.stand(c);
        rect(c, '#8a6440', -1, -18, 2, 5);
        c.fillStyle = '#7ac0f0'; c.beginPath(); c.arc(0, -24, 9, Math.PI, TAU); c.fill();
        c.fillStyle = '#1c2448'; c.beginPath(); c.arc(0, -24, 9, 0, Math.PI); c.fill();
        c.fillStyle = '#ffe46a'; circ(c, 0, -29, 2.2);
        c.fillStyle = '#f4f0d0'; circ(c, 0, -19.5, 2);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('aw-stage');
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
      var f = t < 0 ? 0 : t / RUN, G = this.got(), tt = now / 1000, play = t >= 0;
      c.save();
      scene(c, C, play ? ease(clamp((f - 0.1) / 0.6, 0, 1)) : 0, play ? t : tt);
      if (play) effect(c, C, f, t);
      else { c.fillStyle = '#e09a10'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 546, 96); }
      c.restore();
      if (t >= RUN) {
        var ok = G[C.id] === C.w;
        rect(c, 'rgba(255,255,255,0.94)', 380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; cfont(c, '800 17px Nunito, sans-serif');
        c.fillText(timeOf(C.w).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      if (play && f > 0.3) label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      cfont(c, '800 16px Nunito, sans-serif');
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === C ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.w; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(AW, {
    key: 'awake', pre: 'aw', per: PER_DAY, order: order, qs: QS, facts: GG.AWAKE_FACTS, next: 'nextCard',
    right: function (T) { return T.w; },
    choices: function () { return TIMES.map(function (A) { return { id: A.id, label: A.name }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Some animals are busiest in the day, some at night, and some at dawn and dusk, when the light is low. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' When is it busiest?';
    },
    run: 'Watch the sky\u2026', more: 'And a question about day and night animals:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the day and night board: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(AW, { key: 'awake', pre: 'aw', hint: 'Near here there is a day and night board. When is each animal busiest?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
