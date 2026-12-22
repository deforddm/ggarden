/* Guin's Garden - v1.196: Meteoroid, meteor or meteorite?

   A space rock dome on a stand: a dark, pitted rock under a glass dome,
   with a little gold streak painted on its sign. Each day three cards come
   up, one at a time, out of twelve: a rock drifting in space, a speck of
   dust, bits of a comet's trail, a rock speeding towards Earth, a shooting
   star, a fireball, a meteor shower, a Perseid, a rock that landed, a find
   on the ice, a piece of Mars and an iron space rock. She says whether it
   is a meteoroid, a meteor or a meteorite. Then the picture shows where it
   is: out in space, burning in the air, or lying on the ground.
   Every fact was checked (December 2026):
   - NASA Science, "Meteors and Meteorites: Facts": meteoroids are space
     rocks that range in size from dust grains to small asteroids, and the
     word only applies while they are still in space; when meteoroids
     enter Earth's atmosphere at high speed and burn up they are called
     meteors, also known as shooting stars; meteors brighter than Venus
     are called fireballs; a meteoroid that survives its trip through the
     atmosphere and hits the ground is a meteorite, typically between the
     size of a pebble and a fist; space rocks travel at tens of thousands
     of miles per hour, and most smaller than a football field break apart
     in the atmosphere; several meteors an hour can usually be seen on any
     clear night, and when there are lots more it is a meteor shower; some
     showers come as Earth passes through the trail of dusty debris left by
     a comet, and every Perseid meteor is a tiny piece of the comet
     Swift-Tuttle; comet debris is mostly between the size of a grain of
     sand and a pea; most meteorites come from shattered asteroids, but
     some come from Mars or the Moon; dark meteorites are easy to spot in
     sandy deserts and on the frozen plains of Antarctica; the three major
     types are irons, stonys and stony-irons; Meteor Crater in Arizona is
     about 1 kilometre across and was made by a piece of iron-nickel metal
     about 50 metres across; about 44,000 kilograms of meteoritic material
     falls on Earth each day.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.meteors = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3735;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'meteoroid', name: 'Meteoroid', short: 'Meteoroid', secret: 'Still in space' },
    { id: 'meteor', name: 'Meteor', short: 'Meteor', secret: 'Burning in the air' },
    { id: 'meteorite', name: 'Meteorite', short: 'Meteorite', secret: 'On the ground' }
  ];
  var CARDS = [
    { id: 'drift', k: 'meteoroid', name: 'A rock in space', look: 'drift', ask: 'A lump of rock drifting through space, far from any planet.',
      says: 'Meteoroid! Space rocks are called meteoroids while they are still out in space.' },
    { id: 'dust', k: 'meteoroid', name: 'A speck of dust', look: 'dust', ask: 'A space rock no bigger than a grain of dust, still out in space.',
      says: 'Meteoroid! Meteoroids can be as small as a grain of dust or as big as a small asteroid.' },
    { id: 'trail', k: 'meteoroid', name: 'A comet\u2019s trail', look: 'trail', ask: 'Tiny dusty bits left behind along the path of a comet, out in space.',
      says: 'Meteoroid! A comet leaves a trail of dusty bits in space, most of them tiny.' },
    { id: 'coming', k: 'meteoroid', name: 'Heading for Earth', look: 'coming', ask: 'A space rock speeding towards Earth, but still in space, not yet in the air.',
      says: 'Meteoroid! It is still a meteoroid until it rushes into the air and starts to burn.' },
    { id: 'shooting', k: 'meteor', name: 'A shooting star', look: 'shooting', ask: 'A quick streak of light across the night sky, gone in a moment.',
      says: 'Meteor! A meteor is a space rock burning up as it rushes through the air. People call them shooting stars.' },
    { id: 'fireball', k: 'meteor', name: 'A fireball', look: 'fireball', ask: 'A streak across the sky that shines even brighter than the planet Venus.',
      says: 'Meteor! A meteor brighter than Venus is called a fireball.' },
    { id: 'shower', k: 'meteor', name: 'A meteor shower', look: 'shower', ask: 'Lots and lots of streaks of light in one night, as Earth passes through a comet\u2019s dusty trail.',
      says: 'Meteor! When there are lots more meteors than usual, it is a meteor shower.' },
    { id: 'perseid', k: 'meteor', name: 'A Perseid', look: 'perseid', ask: 'A streak of light made by a tiny piece of the comet Swift-Tuttle, burning up in the air.',
      says: 'Meteor! Every Perseid meteor is a tiny piece of the comet Swift-Tuttle.' },
    { id: 'landed', k: 'meteorite', name: 'A rock that landed', look: 'landed', ask: 'A space rock that made it all the way through the air and hit the ground.',
      says: 'Meteorite! A space rock that survives its trip through the air and lands is a meteorite.' },
    { id: 'ice', k: 'meteorite', name: 'A find on the ice', look: 'ice', ask: 'A dark rock lying on the frozen plains of Antarctica, which fell there from space.',
      says: 'Meteorite! Dark meteorites are easy to spot on ice and in sandy deserts.' },
    { id: 'mars', k: 'meteorite', name: 'A piece of Mars', look: 'mars', ask: 'A rock found on Earth that was blasted off Mars long ago.',
      says: 'Meteorite! Most meteorites come from broken asteroids, but a few come from Mars or the Moon.' },
    { id: 'iron', k: 'meteorite', name: 'An iron space rock', look: 'iron', ask: 'A heavy lump of iron metal found lying on the ground, which fell from space.',
      says: 'Meteorite! Some meteorites are mostly iron, some are stony, and some are both.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'meteoroid', q: 'What is a space rock called while it is still in space?',
      opts: ['A meteoroid', 'A meteor', 'A meteorite'], right: 0,
      why: 'Space rocks are meteoroids while they are still in space.' },
    { id: 'meteor', q: 'What is a meteor?',
      opts: ['A space rock burning up in the air', 'A rock on the ground', 'A kind of star'], right: 0,
      why: 'A meteor is a space rock burning up as it rushes through the air. People call them shooting stars.' },
    { id: 'meteorite', q: 'What do we call a space rock that lands on the ground?',
      opts: ['A meteorite', 'A rocket ship', 'A moon'], right: 0,
      why: 'A space rock that survives its trip through the air and lands is a meteorite.' },
    { id: 'fireball', q: 'What is a fireball?',
      opts: ['A very bright meteor', 'A volcano', 'A hot planet'], right: 0,
      why: 'A meteor brighter than the planet Venus is called a fireball.' },
    { id: 'shower', q: 'What makes a meteor shower?',
      opts: ['Earth passing through a comet\u2019s dusty trail', 'Clouds full of rain', 'The Sun setting'], right: 0,
      why: 'Some meteor showers happen as Earth passes through the dusty trail a comet left behind.' },
    { id: 'ice', q: 'Where are dark meteorites easy to spot?',
      opts: ['On ice and sand', 'In deep oceans', 'Inside clouds'], right: 0,
      why: 'Dark meteorites stand out on the ice of Antarctica and in sandy deserts.' },
    { id: 'mars', q: 'Where did a few of the meteorites found on Earth come from?',
      opts: ['Mars or the Moon', 'Inside the Sun', 'Faraway galaxies'], right: 0,
      why: 'Most meteorites come from broken asteroids, but a few come from Mars or the Moon.' },
    { id: 'size', q: 'How big are most meteorites?',
      opts: ['Pebble to fist sized', 'As big as an elephant', 'As big as a mountain'], right: 0,
      why: 'Most meteorites are somewhere between the size of a pebble and a fist.' }
  ];
  GG.SPACE_ROCK_FACTS = [
    'Meteoroids are space rocks, from grains of dust to small asteroids. They are only called meteoroids while they are still in space.',
    'When a meteoroid rushes into Earth\u2019s air and burns up, it is called a meteor. People call meteors shooting stars.',
    'A meteor brighter than the planet Venus is called a fireball.',
    'When a meteoroid survives its trip through the air and hits the ground, it is called a meteorite. Most are between the size of a pebble and a fist.',
    'Space rocks travel at tens of thousands of miles an hour. Most smaller than a football field break apart in the air.',
    'On any clear night you can usually see a few meteors an hour. When there are lots more, it is a meteor shower.',
    'Some meteor showers happen as Earth passes through the dusty trail of a comet. Every Perseid meteor is a tiny piece of the comet Swift-Tuttle.',
    'Most meteorites come from broken-up asteroids, but a few come from Mars or the Moon.',
    'There are three main kinds of meteorite: irons, stony ones and stony-irons.',
    'Dark meteorites are easy to spot on the frozen plains of Antarctica and in sandy deserts.',
    'Meteor Crater in Arizona is about 1 kilometre across. It was made by a lump of iron and nickel about 50 metres wide.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('meteors', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  /* the picture is a slice: space at the top, the air in the middle and
     the ground at the foot. AIR is where the air begins, GY the ground */
  var AIR = 150, GY = 272;
  var STARS = [];
  (function () { var s = 7; for (var i = 0; i < 40; i++) { s = (s * 1664525 + 1013904223) >>> 0; var x = L + (s / 4294967296) * 400; s = (s * 1664525 + 1013904223) >>> 0; STARS.push([x, TOP + (s / 4294967296) * 230, i % 5 ? 1.2 : 2]); } })();
  function slice(c, ground, night) {
    rect(c, '#0e1430', L, TOP, R - L, AIR - TOP);
    var g = c.createLinearGradient(0, AIR, 0, GY);
    g.addColorStop(0, night ? '#1a2450' : '#1e3a78'); g.addColorStop(1, night ? '#2e3c6a' : '#7ab0e0');
    c.fillStyle = g; c.fillRect(L, AIR, R - L, GY - AIR);
    c.fillStyle = '#ffffff';
    for (var i = 0; i < STARS.length; i++) if (STARS[i][1] < (night ? GY : AIR)) circ(c, STARS[i][0], STARS[i][1], STARS[i][2]);
    rect(c, ground || '#6a8a4a', L, GY, R - L, BOT - GY);
    c.fillStyle = 'rgba(255,255,255,0.75)'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText('space', 376, TOP + 52, 70); c.fillText('air', 384, AIR + 16, 60);
    nib(c, 'rgba(255,255,255,0.35)', 1.5); c.setLineDash([6, 6]); sline(c, L, AIR, R, AIR); c.setLineDash([]);
  }
  /* a lumpy dark rock with pits */
  function rock(c, x, y, r, col) {
    c.fillStyle = col || '#4a4038';
    c.beginPath();
    for (var i = 0; i < 9; i++) { var a = i / 9 * TAU, rr = r * (0.82 + 0.18 * Math.sin(i * 2.3)); c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.86); }
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.3)'; circ(c, x - r * 0.3, y - r * 0.1, r * 0.18); circ(c, x + r * 0.25, y + r * 0.2, r * 0.14);
    c.fillStyle = 'rgba(255,255,255,0.18)'; circ(c, x - r * 0.35, y - r * 0.35, r * 0.22);
  }
  /* a rock rushing down through the air, glowing, with its streak */
  function burn(c, x, y, r, len, glow, a) {
    a = a == null ? -0.75 : a;
    var dx = Math.cos(a) * len, dy = Math.sin(a) * len;
    var g = c.createLinearGradient(x, y, x + dx, y + dy);
    g.addColorStop(0, 'rgba(255,240,180,' + glow + ')'); g.addColorStop(1, 'rgba(255,140,40,0)');
    nib(c, g, r * 1.6); c.lineCap = 'round'; sline(c, x, y, x + dx, y + dy);
    c.fillStyle = 'rgba(255,200,90,' + (0.5 * glow) + ')'; circ(c, x, y, r * 1.8);
    c.fillStyle = '#fff6d8'; circ(c, x, y, r * 0.8);
  }
  function label(c, s, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = Math.min(c.measureText(s).width, 300) + 18;
    c.fillStyle = 'rgba(20,20,30,0.72)';
    c.beginPath(); c.roundRect ? c.roundRect(x - w / 2, y - 12, w, 24, 12) : c.rect(x - w / 2, y - 12, w, 24); c.fill();
    c.fillStyle = '#ffffff'; c.fillText(s, x, y + 1, 300);
  }
  var SAYS = { meteoroid: 'a meteoroid is still in space', meteor: 'a meteor burns up in the air', meteorite: 'a meteorite lands on the ground' };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#1e2236'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8ccd8', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var look = C.look, e = play ? ease(clamp((t - 0.3) / 1.6, 0, 1)) : 0, i, x, y;
    switch (look) {
      case 'drift':
        slice(c);
        rock(c, 120 + 120 * e, 92 + 10 * Math.sin(t * 1.5), 18);
        break;
      case 'dust':
        slice(c);
        c.fillStyle = '#d8c8b0'; for (i = 0; i < 14; i++) circ(c, 60 + i * 22 + 30 * e, 70 + (i * 37) % 60, 1.6 + (i % 3) * 0.6);
        if (play) { nib(c, 'rgba(255,255,255,' + (0.8 * e) + ')', 2); c.beginPath(); c.arc(150 + 30 * e, 92, 22, 0, TAU); c.stroke(); }
        break;
      case 'trail':
        slice(c);
        /* a comet, its tail, and the dusty bits it leaves behind */
        c.fillStyle = 'rgba(200,230,255,0.35)'; poly(c, [300, 70, 80, 52, 80, 96]);
        c.fillStyle = '#e8f4ff'; circ(c, 304, 72, 9);
        c.fillStyle = '#d8c8b0'; for (i = 0; i < 18; i++) circ(c, 70 + i * 13, 76 + ((i * 29) % 22) - 11 + 10 * e * Math.sin(i), 1.6);
        break;
      case 'coming':
        slice(c);
        /* the rock far above the air, on its way */
        rock(c, 300 - 90 * e, 60 + 50 * e, 14);
        if (play) { nib(c, 'rgba(255,255,255,0.7)', 2.5); c.setLineDash([7, 6]); sline(c, 300 - 90 * e + 14, 60 + 50 * e - 8, 330, 44); c.setLineDash([]); }
        break;
      case 'shooting':
        slice(c, '#3a4a2e', true);
        if (play) burn(c, 300 - 140 * e, AIR + 60 + 40 * e, 4, 80, 1 - 0.3 * e);
        break;
      case 'fireball':
        slice(c, '#3a4a2e', true);
        c.fillStyle = '#fff8e0'; circ(c, 70, 196, 4); c.fillStyle = '#ffffff'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Venus', 70, 216, 80);
        if (play) burn(c, 320 - 150 * e, AIR + 70 + 36 * e, 9, 90, 1);
        break;
      case 'shower':
        slice(c, '#3a4a2e', true);
        if (play) for (i = 0; i < 9; i++) { var p = ((t * 0.7 + i * 0.37) % 1); burn(c, 380 - (i * 41) % 260 - 120 * p, AIR + 36 + (i * 17) % 40 + 50 * p, 2.5, 50, 1 - p); }
        break;
      case 'perseid':
        slice(c, '#3a4a2e', true);
        c.fillStyle = 'rgba(200,230,255,0.3)'; poly(c, [70, 60, 300, 48, 300, 76]); c.fillStyle = '#e8f4ff'; circ(c, 64, 62, 7);
        if (play) burn(c, 280 - 120 * e, AIR + 60 + 40 * e, 4, 80, 1 - 0.2 * e);
        break;
      case 'landed': case 'ice': case 'mars': case 'iron':
        var gr = look === 'ice' ? '#e8f0f6' : look === 'mars' ? '#7a8a5a' : '#6a8a4a';
        slice(c, gr, false);
        x = 260 - 90 * e; y = AIR - 50 + (GY - AIR + 46) * e;
        if (play && e < 1 && y > AIR + 10) burn(c, x, y, 7, Math.min(70, (y - AIR) * 1.3), 0.9 * (1 - e) * clamp((y - AIR) / 30, 0, 1));
        rock(c, x, y, look === 'iron' ? 16 : 13, look === 'iron' ? '#5a5a62' : look === 'ice' ? '#2a2420' : look === 'mars' ? '#6a4030' : '#4a4038');
        if (look === 'iron' && e >= 1) { c.fillStyle = 'rgba(220,220,235,0.8)'; circ(c, x + 4, y - 3, 3); circ(c, x - 5, y + 4, 2); }
        if (e >= 1) { c.fillStyle = 'rgba(160,140,110,0.6)'; ell(c, x, GY + 2, 24, 5); }
        if (look === 'mars') {
          /* far off in space, the red planet it came from */
          c.fillStyle = '#c8582e'; circ(c, 70, 70, 18); c.fillStyle = 'rgba(255,255,255,0.25)'; circ(c, 64, 64, 6);
          c.fillStyle = '#ffffff'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Mars', 70, 102, 70);
        }
        if (look === 'ice') { c.fillStyle = '#c8dcec'; for (i = 0; i < 5; i++) poly(c, [40 + i * 80, GY, 60 + i * 80, GY - 10, 80 + i * 80, GY]); }
        break;
    }
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, SAYS[C.k], 210, 314);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side */
  function icon(c, id, x, y) {
    c.save();
    if (id === 'meteoroid') { c.fillStyle = '#0e1430'; c.fillRect(x - 16, y - 16, 32, 32); c.fillStyle = '#ffffff'; circ(c, x - 10, y - 10, 1.2); circ(c, x + 11, y + 9, 1.2); rock(c, x, y, 8); }
    else if (id === 'meteor') { c.fillStyle = '#2a3c78'; c.fillRect(x - 16, y - 16, 32, 32); burn(c, x - 4, y + 4, 3, 22, 1, -0.8); }
    else { c.fillStyle = '#7ab0e0'; c.fillRect(x - 16, y - 16, 32, 20); c.fillStyle = '#6a8a4a'; c.fillRect(x - 16, y + 4, 32, 12); rock(c, x, y + 2, 7); }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'Where is it?', kindOf(C.k).secret, function (e) {
      for (var i = 0; i < KINDS.length; i++) {
        var K = KINDS[i], y = 150 + i * 62, on = K.id === C.k;
        if (on) GG.dr.keyLit(c, e, 428, y - 24, 160, 48);
        icon(c, K.id, 452, y);
        c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.short, 528, y, 110);
      }
    });
  }

  /* ------------------------------------------------------------------ */
  var ME = GG.Meteors = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 123, 1180, 300, 5, true, 2); },
    labelOf: function () { return ['METEORS', 'space rock dome']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out where each space rock is' : 'Tap to look at today\u2019s space rock cards';
    },

    /* ---------- in the world ---------- */
    /* a dark, pitted rock on a little cushion under a glass dome, on a
       stand, with a gold streak on its sign. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#8a2e3a'; c.beginPath(); c.ellipse(0, -16, 12, 3.4, 0, 0, TAU); c.fill();
        c.fillStyle = '#3a322c'; c.beginPath(); c.moveTo(-8, -18); c.lineTo(-7, -25); c.lineTo(-1, -29); c.lineTo(6, -27); c.lineTo(9, -21); c.lineTo(6, -17); c.closePath(); c.fill();
        c.fillStyle = 'rgba(0,0,0,0.35)'; c.beginPath(); c.arc(-2, -23, 1.6, 0, TAU); c.fill(); c.beginPath(); c.arc(3, -20, 1.2, 0, TAU); c.fill();
        c.fillStyle = 'rgba(200,230,255,0.22)'; c.beginPath(); c.moveTo(-13, -15); c.lineTo(-13, -32); c.arc(0, -32, 13, Math.PI, 0); c.lineTo(13, -15); c.closePath(); c.fill();
        GG.dr.nib(c, 'rgba(230,245,255,0.85)', 1.4); c.beginPath(); c.moveTo(-13, -15); c.lineTo(-13, -32); c.arc(0, -32, 13, Math.PI, 0); c.lineTo(13, -15); c.stroke();
        GG.dr.nib(c, 'rgba(255,255,255,0.9)', 1.2); c.beginPath(); c.arc(0, -32, 9, Math.PI * 1.1, Math.PI * 1.4); c.stroke();
        c.lineCap = 'round'; GG.dr.nib(c, '#f0b030', 2.2); GG.dr.sline(c, 8, -47, 18, -40); c.fillStyle = '#fff2b0'; c.beginPath(); c.arc(8, -47, 2.2, 0, TAU); c.fill();
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'me-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(ME, {
    key: 'meteors', pre: 'me', per: PER_DAY, order: order, qs: QS, facts: GG.SPACE_ROCK_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'A space rock has a different name in each place: in space it is a meteoroid, burning up in the air it is a meteor, and on the ground it is a meteorite. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it a meteoroid, a meteor or a meteorite?';
    },
    run: 'Watch the space rock\u2026', more: 'And a question about space rocks:',
    at: 'the space rock dome'
  });
  GG.tableBase(ME, { key: 'meteors', pre: 'me', hint: 'Near here there is a space rock dome. Is each card a meteoroid, a meteor or a meteorite?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
