/* Guin's Garden - v1.167: Which organ?

   A little table with a model of a person on it. Each day three cards come
   up, one at a time, out of twelve: three each about the heart, the
   lungs, the brain and the skin. She says which organ each card is about.
   Then the model shows it working: the heart beats and sends blood out,
   the lungs fill and empty, messages run from the brain down the spinal
   cord, and the skin sweats and keeps germs out.

   Every fact was checked (December 2026), in Nemours KidsHealth's pages
   for kids:
   - "Your Heart & Circulatory System": with each heartbeat the heart sends
     blood throughout the body, carrying oxygen to every cell; it is a
     pump, usually beating about 60 to 100 times a minute; when you
     exercise it pumps faster so your muscles get more oxygen; it has four
     chambers, two on the top and two on the bottom; the lub and the dub of
     a heartbeat are the sounds of its valves closing.
   - "Your Lungs & Respiratory System": when we breathe, the respiratory
     system takes in oxygen and sends out carbon dioxide; we take thousands
     of breaths a day; the diaphragm is a muscle between the chest and the
     abdomen that moves air in and out; the trachea (windpipe) divides into
     two tubes called bronchi; at the end of each bronchiole are tiny air
     sacs called alveoli.
   - "Your Brain & Nervous System": your brain is the boss of your body and
     runs the whole show; the skull protects the brain; the spinal cord and
     the nerves relay messages back and forth between the brain and the
     body; the cerebellum is responsible for balance, movement and
     coordination; the brain stem controls automatic things like breathing
     and heart rate.
   - "Your Skin": skin, our largest organ, has many jobs; it forms a
     barrier that stops harmful substances and germs getting into the
     body; it helps control body temperature by sweating when we are hot
     and by helping keep heat in when we are cold; it has three layers; the
     cells in the epidermis, the top layer, are completely replaced about
     every 28 days.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.organs = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'heart', 'lungs',
   'brain' or 'skin'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the globe */
  var WAIT = 2865;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var BX = 210;   // the middle of the model

  var KINDS = [
    { id: 'heart', name: 'Heart', secret: 'Pumps the blood round' },
    { id: 'lungs', name: 'Lungs', secret: 'Breathe air in and out' },
    { id: 'brain', name: 'Brain', secret: 'The boss of the body' },
    { id: 'skin', name: 'Skin', secret: 'Covers and protects' }
  ];
  var CARDS = [
    { id: 'pump', k: 'heart', name: 'A pump for blood', ask: 'With each beat, it sends blood round the body, carrying oxygen to every cell.',
      says: 'Heart! With each heartbeat, the heart sends blood round your body, carrying oxygen to every cell.' },
    { id: 'rooms', k: 'heart', name: 'Four chambers', ask: 'It has four chambers inside: two at the top and two at the bottom.',
      says: 'Heart! The heart has four chambers, two at the top and two at the bottom.' },
    { id: 'lubdub', k: 'heart', name: 'Lub-dub', ask: 'Valves inside it snap shut and make a sound: lub, then dub.',
      says: 'Heart! The lub and the dub of a heartbeat are the sounds of its valves closing.' },
    { id: 'oxygen', k: 'lungs', name: 'Oxygen in', ask: 'They take in oxygen from the air you breathe, and send out carbon dioxide.',
      says: 'Lungs! When you breathe, your lungs and airways take in oxygen and send out carbon dioxide.' },
    { id: 'sacs', k: 'lungs', name: 'Tiny air sacs', ask: 'Inside are tiny air sacs called alveoli, at the ends of little tubes called bronchioles.',
      says: 'Lungs! At the end of each bronchiole, a little tube in the lungs, are tiny air sacs called alveoli.' },
    { id: 'diaphragm', k: 'lungs', name: 'The diaphragm', ask: 'A muscle called the diaphragm, just below them, moves air in and out.',
      says: 'Lungs! The diaphragm is a muscle between the chest and the abdomen that moves air in and out of the lungs.' },
    { id: 'boss', k: 'brain', name: 'The boss', ask: 'It is the boss of your body, and runs the whole show.',
      says: 'Brain! Your brain is the boss of your body. The skull protects it.' },
    { id: 'balance', k: 'brain', name: 'Keeping your balance', ask: 'One part of it, the cerebellum, looks after balance and movement.',
      says: 'Brain! The cerebellum is the part of the brain in charge of balance, movement and coordination.' },
    { id: 'nerves', k: 'brain', name: 'Messages on nerves', ask: 'Messages travel to and from it along the spinal cord and the nerves.',
      says: 'Brain! The spinal cord and the nerves carry messages back and forth between the brain and the body.' },
    { id: 'largest', k: 'skin', name: 'The largest organ', ask: 'It is the largest organ of your body.',
      says: 'Skin! Skin is our largest organ, and it has many jobs.' },
    { id: 'sweat', k: 'skin', name: 'Sweating', ask: 'It helps control your body\u2019s temperature by sweating when you are hot.',
      says: 'Skin! Skin helps control body temperature by sweating when we are hot, and by helping keep heat in when we are cold.' },
    { id: 'germs', k: 'skin', name: 'Keeping germs out', ask: 'It is a barrier that stops germs getting into your body.',
      says: 'Skin! Skin forms a barrier that stops germs and harmful things getting into the body.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'beats', q: 'About how many times a minute does a heart usually beat?',
      opts: ['60 to 100 times', '2 or 3 times', 'A million times'], right: 0,
      why: 'A heart usually beats about 60 to 100 times a minute.' },
    { id: 'gas', q: 'What do your lungs take in from the air?',
      opts: ['Oxygen', 'Iron filings', 'Glitter'], right: 0,
      why: 'When you breathe, your lungs take in oxygen and send out carbon dioxide.' },
    { id: 'skull', q: 'What protects the brain?',
      opts: ['The skull', 'The ribs', 'The kneecaps'], right: 0,
      why: 'The skull protects the brain.' },
    { id: 'cere', q: 'Which part of the brain looks after balance?',
      opts: ['The cerebellum', 'The skull', 'The windpipe'], right: 0,
      why: 'The cerebellum is in charge of balance, movement and coordination.' },
    { id: 'layers', q: 'How many layers does skin have?',
      opts: ['Three', 'One', 'Twenty'], right: 0,
      why: 'Skin has three layers. The top one is called the epidermis.' },
    { id: 'renew', q: 'About how often are all the cells in the top layer of skin replaced?',
      opts: ['About every 28 days', 'Once a year', 'Never'], right: 0,
      why: 'The cells in the epidermis are completely replaced about every 28 days.' },
    { id: 'run', q: 'What does your heart do when you exercise?',
      opts: ['Pumps faster', 'Stops for a rest', 'Pumps slower'], right: 0,
      why: 'When you exercise, the heart pumps faster so your muscles get more oxygen.' },
    { id: 'pipe', q: 'What is another name for the trachea?',
      opts: ['The windpipe', 'The heart', 'The brain stem'], right: 0,
      why: 'The trachea is the windpipe. Lower down, it splits into two tubes called bronchi.' }
  ];

  GG.ORGAN_FACTS = [
    'The heart is a pump. With each heartbeat it sends blood round the body, carrying oxygen to every cell.',
    'A heart usually beats about 60 to 100 times a minute, and faster when you exercise, so your muscles get more oxygen.',
    'The heart has four chambers. The lub and the dub of a heartbeat are the sounds of its valves closing.',
    'When we breathe, the lungs and airways take in oxygen and send out carbon dioxide. We take thousands of breaths a day.',
    'The windpipe, or trachea, splits into two tubes called bronchi. At the end of each little bronchiole are tiny air sacs called alveoli.',
    'Your brain is the boss of your body, and the skull protects it. The spinal cord and the nerves carry messages to and from it.',
    'The cerebellum looks after balance, movement and coordination. The brain stem controls things like breathing and heart rate.',
    'Skin is our largest organ. It keeps germs out, and helps control body temperature by sweating when we are hot.',
    'Skin has three layers. The cells in the top layer, the epidermis, are completely replaced about every 28 days.'
  ];

  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fill(); }
  function oval(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function kindOf(id) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i]; return KINDS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('organs-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  var label = GG.dr.cardLabel;
  /* the outline of the model: head, neck, body, arms and legs */
  function body(c, fill) {
    c.fillStyle = fill;
    circ(c, BX, 92, 36);
    rect(c, fill, BX - 11, 120, 22, 18);
    c.beginPath(); c.moveTo(BX - 52, 140); c.quadraticCurveTo(BX, 128, BX + 52, 140); c.lineTo(BX + 44, 262); c.quadraticCurveTo(BX, 272, BX - 44, 262); c.closePath(); c.fill();
    c.lineCap = 'round'; nib(c, fill, 22);
    c.beginPath(); c.moveTo(BX - 50, 150); c.quadraticCurveTo(BX - 80, 200, BX - 84, 250); c.stroke();
    c.beginPath(); c.moveTo(BX + 50, 150); c.quadraticCurveTo(BX + 80, 200, BX + 84, 250); c.stroke();
    nib(c, fill, 26);
    sline(c, BX - 22, 262, BX - 26, 340); sline(c, BX + 22, 262, BX + 26, 340);
    c.lineCap = 'butt';
  }
  function heartShape(c, x, y, s) {
    c.beginPath(); c.moveTo(x, y + 10 * s);
    c.bezierCurveTo(x - 18 * s, y - 2 * s, x - 12 * s, y - 16 * s, x, y - 8 * s);
    c.bezierCurveTo(x + 12 * s, y - 16 * s, x + 18 * s, y - 2 * s, x, y + 10 * s);
    c.fill();
  }
  /* the organs in place; k is the one at work (or none), e how far in, t the time */
  function organs(c, C, e, t) {
    var k = C ? C.k : '', i;
    /* lungs, either side, filling as she breathes */
    var br = k === 'lungs' ? Math.sin(t * 3) * 0.08 * e : 0;
    c.fillStyle = k === 'lungs' ? '#f08a9a' : '#e8b0b8';
    oval(c, BX - 22, 190, 18 * (1 + br), 36 * (1 + br), 0.12); oval(c, BX + 24, 192, 16 * (1 + br), 34 * (1 + br), -0.12);
    nib(c, k === 'lungs' ? '#c05a6a' : '#c8909a', 4); c.lineCap = 'round';
    sline(c, BX, 128, BX, 162); sline(c, BX, 162, BX - 16, 176); sline(c, BX, 162, BX + 16, 176);
    c.lineCap = 'butt';
    /* the heart, a little to her left (the right as we look) */
    var beat = k === 'heart' ? 1 + 0.14 * e * Math.max(0, Math.sin(t * 7.5)) : 1;
    c.fillStyle = k === 'heart' ? '#e02a3a' : '#c86a72';
    heartShape(c, BX + 8, 206, 1.05 * beat);
    /* the brain, in the head */
    c.fillStyle = k === 'brain' ? '#f4a0c0' : '#e8c0cc';
    oval(c, BX, 82, 26, 19);
    nib(c, k === 'brain' ? '#c06080' : '#c8a0aa', 1.5);
    for (i = 0; i < 4; i++) { c.beginPath(); c.arc(BX - 14 + i * 9, 80 + (i % 2) * 4, 5, Math.PI * 0.1, Math.PI * 0.9); c.stroke(); }
    /* the spinal cord, faintly */
    nib(c, k === 'brain' ? 'rgba(200,90,130,0.9)' : 'rgba(200,150,170,0.5)', 2.5); sline(c, BX, 104, BX, 258);
  }
  /* what each organ does, once she has answered */
  function work(c, C, e, t) {
    var i, u, k = C.k;
    if (k === 'heart') {
      /* blood out to the arms and legs */
      var W = [[BX + 84, 250], [BX - 84, 250], [BX + 26, 340], [BX - 26, 340], [BX, 70]];
      for (i = 0; i < W.length; i++) for (var j = 0; j < 3; j++) {
        u = (t * 0.6 + j / 3) % 1;
        c.fillStyle = 'rgba(220,30,50,' + (0.9 * e).toFixed(3) + ')';
        circ(c, BX + 8 + (W[i][0] - BX - 8) * u, 206 + (W[i][1] - 206) * u, 3.2);
      }
      if (C.id === 'lubdub' && e > 0) {
        var ph = (t * 7.5 / TAU) % 1;
        c.fillStyle = 'rgba(160,20,40,' + e.toFixed(3) + ')'; cfont(c, '800 18px Nunito, sans-serif');
        if (ph < 0.25) c.fillText('lub', BX + 66, 196); else if (ph > 0.3 && ph < 0.5) c.fillText('dub', BX + 70, 222);
      }
      if (C.id === 'rooms' && e > 0) {
        nib(c, 'rgba(255,255,255,' + (0.9 * e).toFixed(3) + ')', 1.6);
        sline(c, BX + 8, 196, BX + 8, 216); sline(c, BX - 6, 204, BX + 22, 204);
      }
    } else if (k === 'lungs') {
      /* air in down the windpipe, and out again */
      var inb = Math.sin(t * 3) > 0;
      for (i = 0; i < 4; i++) {
        u = (t * 0.8 + i / 4) % 1;
        c.fillStyle = (inb ? 'rgba(60,140,230,' : 'rgba(120,120,130,') + (0.9 * e).toFixed(3) + ')';
        var y = inb ? 40 + u * 120 : 160 - u * 120;
        circ(c, BX + Math.sin(u * 9 + i) * 3, y, 3.4);
      }
      c.fillStyle = 'rgba(40,40,60,' + e.toFixed(3) + ')'; cfont(c, '800 15px Nunito, sans-serif');
      c.fillText(inb ? 'oxygen in' : 'carbon dioxide out', BX - 118, 70);
      if (C.id === 'diaphragm') {
        var dy = Math.sin(t * 3) * 8 * e;
        nib(c, 'rgba(170,60,80,' + e.toFixed(3) + ')', 5); c.beginPath(); c.moveTo(BX - 44, 238); c.quadraticCurveTo(BX, 214 + dy, BX + 44, 238); c.stroke();
      }
      if (C.id === 'sacs' && e > 0) {
        /* a closer look at the tiny air sacs */
        c.globalAlpha = e;
        c.fillStyle = 'rgba(255,255,255,0.9)'; circ(c, BX - 110, 190, 34);
        nib(c, '#9a9aa2', 1.5); sline(c, BX - 78, 196, BX - 34, 196);
        c.fillStyle = '#f08a9a'; for (i = 0; i < 7; i++) circ(c, BX - 110 + Math.cos(i * 0.9) * (i ? 16 : 0), 190 + Math.sin(i * 0.9) * (i ? 16 : 0), 8);
        c.globalAlpha = 1;
      }
    } else if (k === 'brain') {
      /* messages down the spinal cord and out along the nerves */
      var N = [[BX + 84, 250], [BX - 84, 250], [BX + 26, 340], [BX - 26, 340]];
      for (i = 0; i < N.length; i++) {
        u = (t * 0.7 + i * 0.25) % 1;
        var px, py;
        if (u < 0.5) { px = BX; py = 104 + u * 2 * 100; } else { var v = (u - 0.5) * 2; px = BX + (N[i][0] - BX) * v; py = 204 + (N[i][1] - 204) * v; }
        c.fillStyle = 'rgba(255,220,60,' + e.toFixed(3) + ')'; circ(c, px, py, 4.5);
        nib(c, 'rgba(240,180,40,' + (0.5 * e).toFixed(3) + ')', 1.5); sline(c, BX, 204, N[i][0], N[i][1]);
      }
      if (C.id === 'balance' && e > 0) { c.fillStyle = 'rgba(255,200,60,' + (0.8 * e).toFixed(3) + ')'; oval(c, BX + 12, 98, 10, 6); }
      if (C.id === 'boss' && e > 0) {
        c.fillStyle = 'rgba(255,215,60,' + e.toFixed(3) + ')';
        for (i = 0; i < 5; i++) { var a = -Math.PI / 2 + (i - 2) * 0.42; pen(c, BX + Math.cos(a) * 30, 74 + Math.sin(a) * 30); c.lineTo(BX + Math.cos(a - 0.12) * 44, 74 + Math.sin(a - 0.12) * 44); c.lineTo(BX + Math.cos(a + 0.12) * 44, 74 + Math.sin(a + 0.12) * 44); shut(c); }
      }
    } else {
      /* the skin: its outline glows */
      c.save(); c.globalAlpha = 0.55 * e;
      c.lineJoin = 'round'; nib(c, '#ffd070', 6);
      c.beginPath(); c.arc(BX, 92, 39, 0, TAU); c.stroke();
      c.beginPath(); c.moveTo(BX - 55, 140); c.quadraticCurveTo(BX, 126, BX + 55, 140); c.lineTo(BX + 47, 264); c.quadraticCurveTo(BX, 275, BX - 47, 264); c.closePath(); c.stroke();
      c.restore();
      if (C.id === 'sweat' || C.id === 'largest') {
        c.fillStyle = 'rgba(80,170,240,' + e.toFixed(3) + ')';
        for (i = 0; i < 4; i++) { u = (t * 0.5 + i / 4) % 1; var sx = BX - 26 + i * 17, sy = 70 + u * 30; pen(c, sx, sy - 6); c.quadraticCurveTo(sx + 4, sy, sx, sy + 3); c.quadraticCurveTo(sx - 4, sy, sx, sy - 6); c.fill(); }
      }
      if (C.id === 'germs' || C.id === 'largest') {
        for (i = 0; i < 5; i++) {
          var gx = BX + 100 - Math.abs(Math.sin(t * 2 + i)) * 40, gy = 150 + i * 26;
          c.fillStyle = 'rgba(110,180,70,' + e.toFixed(3) + ')'; circ(c, gx, gy, 7);
          nib(c, 'rgba(70,130,40,' + e.toFixed(3) + ')', 1.5);
          for (var s = 0; s < 6; s++) sline(c, gx + Math.cos(s) * 7, gy + Math.sin(s) * 7, gx + Math.cos(s) * 10, gy + Math.sin(s) * 10);
        }
      }
    }
  }

  /* draws a card's scene; t is the time into the run */
  function scene(c, C, t, play) {
    var g = c.createLinearGradient(0, 0, 0, CH);
    g.addColorStop(0, '#e8f4f0'); g.addColorStop(1, '#c8e4dc');
    c.fillStyle = g; c.fillRect(0, 0, CW, CH);
    c.fillStyle = 'rgba(80,140,120,0.18)'; oval(c, BX, 352, 90, 10);
    var e = play ? clamp((t - 0.3) / 0.6, 0, 1) : 0;
    body(c, '#f4d2b4');
    organs(c, play ? C : null, e, t);
    if (play) work(c, C, e, t);
  }

  /* the key at the side: the four organs, the one it is lit up */
  function icon(c, id, x, y) {
    if (id === 'heart') { c.fillStyle = '#e02a3a'; heartShape(c, x, y, 0.55); }
    else if (id === 'lungs') { c.fillStyle = '#f08a9a'; oval(c, x - 5, y + 1, 4.5, 9, 0.12); oval(c, x + 5, y + 1, 4.5, 9, -0.12); }
    else if (id === 'brain') { c.fillStyle = '#f4a0c0'; oval(c, x, y, 10, 7.5); }
    else { c.fillStyle = '#f4d2b4'; circ(c, x, y - 5, 4.5); rect(c, '#f4d2b4', x - 5, y, 10, 10); }
  }
  function effect(c, C, f) {
    var k = ease(f / 0.4), e = ease((f - 0.3) / 0.5);
    if (k <= 0) return;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 420, 82, 170, 252);
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('Which organ?', 505, 102, 160);
    for (var i = 0; i < KINDS.length; i++) {
      var id = KINDS[i].id, y = 134 + i * 40, on = id === C.k;
      if (on) rect(c, 'rgba(240,176,48,' + (0.35 + 0.3 * e) + ')', 428, y - 16, 154, 32);
      rect(c, '#f4ece0', 434, y - 13, 26, 26); icon(c, id, 447, y);
      c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 15px Nunito, sans-serif'); c.textAlign = 'left'; c.fillText(KINDS[i].name, 466, y, 112); c.textAlign = 'center';
    }
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 505, 306, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var OG = GG.Organs = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, organs: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 94, -1180, 300, 5, true, 2); },
    labelOf: function () { return ['BODY', 'body model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find the organs' : 'Tap to look at today\u2019s organs';
    },

    /* ---------- in the world ---------- */
    /* a little table with a model of a person on a stand. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        GG.dr.stand(c);
        rect(c, '#6a4a2a', -7, -15, 14, 2.5);
        c.fillStyle = '#f4d2b4'; circ(c, 0, -34, 4.5);
        pen(c, -5.5, -29); c.lineTo(5.5, -29); c.lineTo(4.5, -21); c.lineTo(-4.5, -21); shut(c);
        rect(c, '#f4d2b4', -3.8, -21, 2.6, 6); rect(c, '#f4d2b4', 1.2, -21, 2.6, 6);
        c.fillStyle = '#f08a9a'; oval(c, -2, -26, 1.6, 2.6); oval(c, 2, -26, 1.6, 2.6);
        c.fillStyle = '#e02a3a'; circ(c, 1, -24.5, 1.3);
        c.fillStyle = '#f4a0c0'; oval(c, 0, -35, 3, 2);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('og-stage');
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
      else { c.fillStyle = '#f0b030'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 505, 180); }
      c.restore();
      if (t >= RUN) GG.dr.resultBar(c, G[C.id] === C.k, kindOf(C.k).name);
      label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      GG.dr.topCards(c, order(), C, G, v, 'k', 12, 152);
    }
  };
  GG.pickTable(OG, {
    key: 'organs', pre: 'og', per: PER_DAY, order: order, qs: QS, facts: GG.ORGAN_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Organs are parts of the body that each do a job. Here are four: the heart, the lungs, the brain and the skin. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which organ is it?';
    },
    run: 'Watch it work\u2026', more: 'And a question about the body:',
    rest: 'Those were today\u2019s three organs. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three organs for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the body model: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(OG, { key: 'organs', pre: 'og', hint: 'Near here there is a little model of a person on a table. Which organ is each card about?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
