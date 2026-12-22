/* Guin's Garden - v1.216: Through a solid, a liquid or a gas?

   Three sound lanes on a stand: a row of packed particles (a solid), a
   row of close, jumbled ones (a liquid) and a row of spread-out ones (a
   gas). Each day three cards come up, one at a time, out of twelve: a
   string telephone, an ear pressed to a table, an ear against a wall and
   a spoon hung on string; a whale's song in the sea, a dolphin's clicks,
   two stones tapped underwater in a pool and the busy sounds of a coral
   reef; a friend calling across the playground, a bird singing, thunder
   and a church bell. She says what the sound travels through to reach
   the ear. Then that lane lights up and a pulse runs along its particles.
   Every fact was checked (December 2026):
   - Oak National Academy, KS2 "Vibrations and solid materials": sound
     travels from an object through a medium to our ears; vibrations need
     a medium to travel, a solid, a liquid or a gas; sound cannot be heard
     in outer space, as there is no air, so no medium; sounds can be heard
     underwater; vibrations travel through taut string and cups, and a
     string telephone needs its string taut so the vibrations pass
     easily; through a solid, sounds are louder and clearer.
   - Oak National Academy, KS3 "Speed of sound": sound is about 340 m/s
     in air, faster in liquids and faster still in solids (1500 m/s in
     water); high and low pitched sounds travel at the same speed.
   - Smithsonian National Air and Space Museum, "How does sound travel in
     space?": sound does not travel in space; it needs molecules to travel
     through, and space is a vacuum.
   - NOAA Ocean Service, "How far does sound travel in the ocean?": sound
     moves much faster in water (1500 m/s) than in air (340 m/s); a whale
     makes sound waves that move like ripples in the water; hydrophones can
     pick up whale songs from many kilometres away.
   - Woods Hole Oceanographic Institution, "How do marine animals hear?":
     sound travels faster and much more efficiently in water than in air;
     baleen whales' low songs travel long distances; toothed whales and
     dolphins make high clicks whose echoes tell them what is near; a
     healthy reef is full of the grunting and chirping of fish, which
     coral larvae can detect.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.soundmedia = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(24,40,58,0.76)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 4335;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'solid', name: 'Solid', short: 'Solid', secret: 'Like wood or string', col: '#c0803a' },
    { id: 'liquid', name: 'Liquid', short: 'Liquid', secret: 'Like water', col: '#3a8ad8' },
    { id: 'gas', name: 'Gas', short: 'Gas', secret: 'Like the air', col: '#8a9ab0' }
  ];
  var CARDS = [
    { id: 'string', k: 'solid', name: 'A string telephone', ask: 'Two cups joined by a tight string, with a friend talking into the far cup.',
      says: 'Solid! The vibrations travel along the tight string to your cup.' },
    { id: 'table', k: 'solid', name: 'Ear to a table', ask: 'Your ear pressed flat on a table while a friend taps the far end.',
      says: 'Solid! Through a solid like the table, the taps sound louder and clearer.' },
    { id: 'wall', k: 'solid', name: 'Ear to a wall', ask: 'Your ear against a wall while someone knocks on it a little way along.',
      says: 'Solid! The knocks travel through the wall itself, straight to your ear.' },
    { id: 'spoon', k: 'solid', name: 'A spoon on a string', ask: 'A metal spoon hanging on a string, with the string\u2019s ends held to your ears, and the spoon knocking a chair.',
      says: 'Solid! The spoon\u2019s ringing travels up the string to your ears.' },
    { id: 'whale', k: 'liquid', name: 'A whale\u2019s song', ask: 'A whale singing deep in the sea, heard by an underwater microphone far away.',
      says: 'Liquid! Whale songs travel through the sea water for many kilometres.' },
    { id: 'dolphin', k: 'liquid', name: 'Dolphin clicks', ask: 'A dolphin\u2019s high clicks, bouncing back off a rock under the water.',
      says: 'Liquid! Dolphins listen for the echoes of their clicks coming back through the water.' },
    { id: 'pool', k: 'liquid', name: 'Stones in a pool', ask: 'Two stones tapped together under the water, heard by a swimmer with their head under too.',
      says: 'Liquid! You can hear sounds underwater, and they travel faster there than in air.' },
    { id: 'reef', k: 'liquid', name: 'A busy coral reef', ask: 'The grunts and chirps of fish on a coral reef, under the sea.',
      says: 'Liquid! Even young corals can hear the sounds of a busy reef.' },
    { id: 'friend', k: 'gas', name: 'A friend calling', ask: 'A friend calling your name from across the playground.',
      says: 'Gas! Their voice travels to you through the air.' },
    { id: 'bird', k: 'gas', name: 'A singing bird', ask: 'A bird singing at the top of a tree.',
      says: 'Gas! The song travels through the air, about 340 metres every second.' },
    { id: 'thunder', k: 'gas', name: 'Thunder', ask: 'Thunder rumbling across the sky in a storm.',
      says: 'Gas! Thunder rolls through the air to reach you.' },
    { id: 'bell', k: 'gas', name: 'A ringing bell', ask: 'A big bell ringing in a tower on the other side of town.',
      says: 'Gas! The bell\u2019s ringing travels all that way through the air.' }
  ];
  var RUN = 3.4, HOLD = 2.4;
  var QS = [
    { id: 'medium', q: 'What does sound need to travel through?',
      opts: ['A medium, like air or water', 'Nothing at all', 'Only light'], right: 0,
      why: 'Sound needs a medium to travel through: a solid, a liquid or a gas.' },
    { id: 'space', q: 'Why can no one hear sounds out in space?',
      opts: ['There is no air to carry them', 'Space is too cold', 'Sound is too slow'], right: 0,
      why: 'Space is a vacuum, with no particles to carry the vibrations.' },
    { id: 'air', q: 'About how fast does sound travel through air?',
      opts: ['340 metres a second', '3 metres a second', '3,000,000 metres a second'], right: 0,
      why: 'Sound travels about 340 metres every second through air.' },
    { id: 'water', q: 'Does sound travel faster in water or in air?',
      opts: ['In water', 'In air', 'Just the same in both'], right: 0,
      why: 'In water sound travels about 1,500 metres a second, much faster than in air.' },
    { id: 'fastest', q: 'Through which does sound travel fastest?',
      opts: ['Solids', 'Liquids', 'Gases'], right: 0,
      why: 'Sound is faster in liquids than in gases, and faster still in solids.' },
    { id: 'taut', q: 'Why must a string telephone\u2019s string be pulled tight?',
      opts: ['So the vibrations pass along it', 'So it looks neat', 'So it does not tangle'], right: 0,
      why: 'A tight string lets the vibrations pass along it easily.' },
    { id: 'clicks', q: 'How do dolphins find things with sound?',
      opts: ['Clicks that echo back', 'By humming loudly', 'They cannot use sound'], right: 0,
      why: 'Dolphins make high clicks and listen for the echoes that bounce back off things.' },
    { id: 'pitch', q: 'Do high sounds travel faster than low sounds?',
      opts: ['No, the same speed', 'Yes, much faster', 'Only in water'], right: 0,
      why: 'High and low sounds travel at the same speed.' }
  ];
  GG.SOUND_MEDIUM_FACTS = [
    'Sound is made by vibrations, and it needs a medium to travel through: a solid, a liquid or a gas.',
    'There is no sound in space. Space is a vacuum, with no particles to carry the vibrations.',
    'Sound travels about 340 metres every second through air.',
    'Sound travels faster through liquids, about 1,500 metres a second in water, and faster still through solids.',
    'Sounds travelling through a solid come through louder and clearer.',
    'A string telephone works only when its string is pulled tight, so the vibrations can pass along it.',
    'Whale songs travel through the sea, and underwater microphones can pick them up many kilometres away.',
    'Dolphins and toothed whales make high clicks, and the echoes that come back tell them what is around them.',
    'High sounds and low sounds travel at the same speed.',
    'A healthy coral reef is full of the grunts and chirps of fish, and young corals can hear them.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('soundmedia', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var PX0 = 22, PX1 = 182, PY0 = 56, PY1 = 300, PMX = 102;
  var LX0 = 222, LX1 = 396, LY = [118, 192, 266], LH = 54;
  /* the particles in each lane, the same every frame: [x, y] */
  var DOTS = (function () {
    var s = 5, D = [[], [], []], i, j;
    function r() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
    for (j = 0; j < 3; j++) for (i = 0; i < 10; i++) D[0].push([LX0 + 10 + i * 17.5, LY[0] - 17 + j * 17]);
    for (j = 0; j < 3; j++) for (i = 0; i < 9; i++) D[1].push([LX0 + 12 + i * 19 + (r() - 0.5) * 8, LY[1] - 16 + j * 16 + (r() - 0.5) * 8]);
    for (i = 0; i < 8; i++) D[2].push([LX0 + 14 + i * 21 + (r() - 0.5) * 6, LY[2] + (i % 2 ? 11 : -11) + (r() - 0.5) * 8]);
    return D;
  })();
  /* a sound pulse: arcs spreading out from x, y; f runs 0 to 1 */
  function arcs(c, x, y, a, n, f, col) {
    nib(c, col, 3); c.lineCap = 'round';
    for (var i = 0; i < n; i++) {
      var g = (f + i / n) % 1;
      c.globalAlpha = 1 - g; c.beginPath(); c.arc(x, y, 8 + g * 34, a - 0.6, a + 0.6); c.stroke();
    }
    c.globalAlpha = 1;
  }
  function ear(c, x, y, s) {
    c.fillStyle = '#e8c8a8'; ell(c, x, y, 12 * s, 17 * s);
    nib(c, '#b8907a', 3 * s); c.beginPath(); c.arc(x + 2 * s, y - 2 * s, 6 * s, Math.PI * 0.6, Math.PI * 1.9); c.stroke();
  }
  function water(c, top) {
    var g = c.createLinearGradient(0, top, 0, PY1);
    g.addColorStop(0, '#5aa8e0'); g.addColorStop(1, '#1a4a88');
    c.fillStyle = g; c.fillRect(PX0, top, PX1 - PX0, PY1 - top);
  }
  var SKY = '#cfe6f6', AIR = 'rgba(60,70,90,0.7)', SEA = 'rgba(255,255,255,0.8)';
  var PICS = {
    string: function (c, f) {
      rect(c, '#efe8dc', PX0, PY0, PX1 - PX0, PY1 - PY0);
      c.fillStyle = '#e85a5a'; poly(c, [PX0 + 14, 160, PX0 + 40, 166, PX0 + 40, 190, PX0 + 14, 196]);
      c.fillStyle = '#3a8ad8'; poly(c, [PX1 - 14, 160, PX1 - 40, 166, PX1 - 40, 190, PX1 - 14, 196]);
      nib(c, '#6a5a4a', 2); sline(c, PX0 + 40, 178, PX1 - 40, 178);
      c.fillStyle = '#c0803a'; for (var i = 0; i < 3; i++) circ(c, PX1 - 50 - ((f + i / 3) % 1) * 80, 178, 3);
    },
    table: function (c, f) {
      rect(c, '#efe8dc', PX0, PY0, PX1 - PX0, PY1 - PY0);
      rect(c, '#a8784a', PX0, 190, PX1 - PX0, 14); rect(c, '#8a5e38', PX0 + 14, 204, 10, 96); rect(c, '#8a5e38', PX1 - 24, 204, 10, 96);
      ear(c, PX0 + 30, 174, 1);
      c.fillStyle = '#e8c8a8'; GG.roundRect(c, PX1 - 40, 150 + Math.abs(Math.sin(f * TAU)) * 22, 16, 26, 6); c.fill();
      arcs(c, PX1 - 32, 190, Math.PI, 2, f, '#c0803a');
    },
    wall: function (c, f) {
      rect(c, '#efe8dc', PX0, PY0, PX1 - PX0, PY1 - PY0);
      for (var j = 0; j < 12; j++) for (var i = 0; i < 4; i++) {
        rect(c, j % 2 ? '#c87a5a' : '#c0704e', PX0 + 40 + i * 24 + (j % 2 ? 12 : 0) - 12, PY0 + j * 20, 22, 18);
      }
      ear(c, PX0 + 22, 170, 1);
      c.fillStyle = '#e8c8a8'; circ(c, PMX + 16, 120 + Math.abs(Math.sin(f * TAU)) * 6, 9);
      arcs(c, PMX + 6, 130, Math.PI * 0.75, 2, f, '#3a3040');
    },
    spoon: function (c, f) {
      rect(c, '#efe8dc', PX0, PY0, PX1 - PX0, PY1 - PY0);
      ear(c, PX0 + 26, 90, 0.9); ear(c, PX1 - 26, 90, 0.9);
      nib(c, '#6a5a4a', 2); sline(c, PX0 + 34, 96, PMX, 190); sline(c, PX1 - 34, 96, PMX, 190);
      var a = Math.sin(f * TAU) * 0.2;
      c.save(); c.translate(PMX, 190); c.rotate(a);
      rect(c, '#b8bcc4', -3, 0, 6, 50); c.fillStyle = '#b8bcc4'; ell(c, 0, 62, 10, 15);
      c.restore();
      rect(c, '#8a5e38', PMX + 18, 230, 10, 70);
      arcs(c, PMX + 12, 252, -0.4, 2, f, '#c0803a');
    },
    whale: function (c, f) {
      water(c, PY0);
      c.fillStyle = '#3a4a68'; ell(c, PMX - 10, 200, 52, 20); poly(c, [PMX + 38, 200, PMX + 66, 182, PMX + 62, 200, PMX + 66, 218]);
      c.fillStyle = '#d8dce8'; ell(c, PMX - 18, 210, 34, 8);
      arcs(c, PMX - 60, 196, Math.PI, 3, f, SEA);
    },
    dolphin: function (c, f) {
      water(c, PY0);
      c.fillStyle = '#6a8ab8'; ell(c, PMX - 30, 160, 34, 12); ell(c, PMX + 6, 163, 9, 4); poly(c, [PMX - 66, 160, PMX - 84, 150, PMX - 80, 160, PMX - 84, 170]);
      c.beginPath(); c.moveTo(PMX - 40, 150); c.quadraticCurveTo(PMX - 34, 134, PMX - 22, 136); c.quadraticCurveTo(PMX - 28, 142, PMX - 24, 150); c.fill();
      c.fillStyle = '#d8e4f0'; ell(c, PMX - 26, 166, 24, 5); c.fillStyle = '#1a2a3a'; circ(c, PMX - 6, 157, 2);
      c.fillStyle = '#5a5a60'; poly(c, [PX1 - 30, PY1, PX1 - 40, 210, PX1 - 14, 190, PX1, 220, PX1, PY1]);
      arcs(c, PMX + 14, 162, 0.3, 3, f, SEA);
    },
    pool: function (c, f) {
      water(c, 100);
      nib(c, 'rgba(255,255,255,0.4)', 1.5);
      for (var i = PX0 + 20; i < PX1; i += 20) sline(c, i, 100, i, PY1);
      c.fillStyle = '#e8c8a8'; circ(c, PX0 + 40, 170, 14);
      c.fillStyle = '#7a7a80'; ell(c, PX1 - 50, 220, 12, 9); ell(c, PX1 - 26, 214 + Math.abs(Math.sin(f * TAU)) * 6, 12, 9);
      arcs(c, PX1 - 40, 216, Math.PI, 2, f, SEA);
    },
    reef: function (c, f) {
      water(c, PY0);
      var C = ['#e87a8a', '#f0b040', '#b07ad8'];
      for (var i = 0; i < 3; i++) { c.fillStyle = C[i]; poly(c, [PX0 + 14 + i * 52, PY1, PX0 + 24 + i * 52, 240, PX0 + 34 + i * 52, 262, PX0 + 42 + i * 52, 230, PX0 + 54 + i * 52, PY1]); }
      c.fillStyle = '#f0d040'; ell(c, PMX - 20, 170, 14, 8); ell(c, PMX + 30, 140, 12, 7);
      arcs(c, PMX - 6, 170, 0, 2, f, SEA);
    },
    friend: function (c, f) {
      rect(c, SKY, PX0, PY0, PX1 - PX0, PY1 - PY0); rect(c, '#b8b0a0', PX0, 250, PX1 - PX0, PY1 - 250);
      c.fillStyle = '#e8c8a8'; circ(c, PX0 + 40, 160, 14);
      nib(c, '#d84a6a', 9); c.lineCap = 'round'; sline(c, PX0 + 40, 178, PX0 + 40, 220);
      nib(c, '#3a3a50', 6); sline(c, PX0 + 40, 220, PX0 + 32, 250); sline(c, PX0 + 40, 220, PX0 + 48, 250);
      arcs(c, PX0 + 54, 160, 0, 3, f, AIR);
    },
    bird: function (c, f) {
      rect(c, SKY, PX0, PY0, PX1 - PX0, PY1 - PY0);
      nib(c, '#6a4a2a', 6); sline(c, PX0 + 10, 160, PMX + 10, 150);
      c.fillStyle = '#c84a3a'; ell(c, PMX - 20, 136, 14, 11); c.fillStyle = '#6a5040'; circ(c, PMX - 8, 128, 7);
      c.fillStyle = '#f0b040'; poly(c, [PMX - 2, 127, PMX + 8, 129, PMX - 2, 131]);
      arcs(c, PMX + 8, 129, 0, 3, f, AIR);
    },
    thunder: function (c, f) {
      rect(c, '#5a6a80', PX0, PY0, PX1 - PX0, PY1 - PY0);
      c.fillStyle = '#3a4458'; circ(c, PMX - 30, 110, 26); circ(c, PMX + 4, 100, 32); circ(c, PMX + 38, 112, 24);
      c.fillStyle = '#f8e070'; poly(c, [PMX, 130, PMX - 16, 190, PMX - 2, 190, PMX - 12, 240, PMX + 18, 170, PMX + 4, 170, PMX + 14, 130]);
      arcs(c, PMX, 200, Math.PI / 2, 3, f, 'rgba(255,255,255,0.7)');
    },
    bell: function (c, f) {
      rect(c, SKY, PX0, PY0, PX1 - PX0, PY1 - PY0);
      rect(c, '#b8a890', PMX - 34, 110, 68, PY1 - 110); poly(c, [PMX - 42, 112, PMX, 70, PMX + 42, 112]);
      var a = Math.sin(f * TAU) * 0.25;
      c.save(); c.translate(PMX, 128); c.rotate(a);
      c.fillStyle = '#d8a83a'; poly(c, [-10, 0, 10, 0, 18, 34, -18, 34]); c.fillStyle = '#8a6a2a'; circ(c, 0, 38, 4);
      c.restore();
      arcs(c, PMX + 40, 150, 0, 3, f, AIR);
    }
  };

  /* the three lanes; the right one lights and its particles pass on a pulse */
  function lanes(c, C, e, t) {
    for (var k = 0; k < 3; k++) {
      var K = KINDS[k], on = K.id === C.k && e > 0, y = LY[k];
      rect(c, on ? 'rgba(255,244,214,' + (0.5 + 0.5 * e) + ')' : 'rgba(255,255,255,0.55)', LX0, y - LH / 2, LX1 - LX0, LH);
      nib(c, on ? '#c89a30' : '#b8c0cc', on ? 3 : 1.5); c.strokeRect(LX0, y - LH / 2, LX1 - LX0, LH);
      icon(c, K.id, LX0 - 22, y);
      var px = LX0 + ((t * 0.7) % 1.2) * (LX1 - LX0);
      for (var i = 0; i < DOTS[k].length; i++) {
        var d = DOTS[k][i], dx = on ? Math.max(0, 1 - Math.abs(d[0] - px) / 26) * 6 : 0;
        c.fillStyle = on ? K.col : '#9aa4b4'; circ(c, d[0] + dx, d[1], k === 0 ? 6 : 6.5);
      }
    }
  }

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#18283a', '#d4dce6', true);
    var e = play ? ease(clamp((t - 0.4) / 1.1, 0, 1)) : 0;
    GG.dr.backdrop(c, '#eef2f6', '#dfe6ee');
    rect(c, '#f8f8fa', PX0, PY0, PX1 - PX0, PY1 - PY0);
    c.save(); c.beginPath(); c.rect(PX0, PY0, PX1 - PX0, PY1 - PY0); c.clip();
    PICS[C.id](c, ((play ? t : 0.3) * 0.8) % 1);
    c.restore();
    nib(c, '#9aa0b0', 2); c.strokeRect(PX0, PY0, PX1 - PX0, PY1 - PY0);
    lanes(c, C, e, t);
    if (play) GG.dr.lateLabel(c, label, t, 'through a ' + kindOf(C.k).name.toLowerCase(), 300, 318);
    c.restore();
  }

  /* the key at the side, and the start of each lane: a few particles */
  function icon(c, id, x, y) {
    c.save();
    rect(c, '#f4f6fa', x - 16, y - 16, 32, 32);
    var K = kindOf(id), i;
    c.fillStyle = K.col;
    if (id === 'solid') for (i = 0; i < 9; i++) circ(c, x - 9 + (i % 3) * 9, y - 9 + Math.floor(i / 3) * 9, 4);
    else if (id === 'liquid') [[-8, -6], [1, -8], [9, -3], [-6, 3], [3, 2], [-9, 10], [0, 11], [9, 8]].forEach(function (p) { circ(c, x + p[0], y + p[1], 4); });
    else [[-9, -8], [7, -6], [-2, 3], [9, 9], [-8, 10]].forEach(function (p) { circ(c, x + p[0], y + p[1], 4); });
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'Through what?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 428, 160, 452, 528, 110); });
  }

  /* ------------------------------------------------------------------ */
  var SM = GG.SoundMedia = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- in the world ---------- */
    /* three little lanes of dots on a stand. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#f4f6fa'; c.fillRect(-16, -44, 32, 30);
        var C = ['#c0803a', '#3a8ad8', '#8a9ab0'];
        for (var j = 0; j < 3; j++) { c.fillStyle = C[j]; for (var i = 0; i < 6 - j * 2; i++) { c.beginPath(); c.arc(-12 + i * (5 + j * 3), -38 + j * 9, 2, 0, Math.PI * 2); c.fill(); } }
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'md-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(SM, {
    key: 'soundmedia', pre: 'md', per: PER_DAY, order: order, qs: QS, facts: GG.SOUND_MEDIUM_FACTS, next: 'nextCard',
    intro: 'Sound travels as vibrations, passed along from particle to particle. To reach your ear it needs something to travel through: a solid, a liquid or a gas.',
    q: 'What does the sound travel through to reach the ear?',
    run: 'Watch the sound lanes\u2026', more: 'And a question about sound:',
    at: 'the sound lanes'
  });
  GG.tableBase(SM, { label: ['SOUND', 'sound lanes'], prompt: ['Tap to find out what sound travels through', 'Tap to look at today\u2019s sound cards'], spot: [143, 300, -1180, 5, true, 2], key: 'soundmedia', pre: 'md', hint: 'Near here there are three sound lanes. Does each sound travel through a solid, a liquid or a gas?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
