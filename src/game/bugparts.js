/* Guin's Garden - v1.200: Head, thorax or abdomen?

   An insect model on a stand: a big wooden beetle-like insect with its
   three parts painted in three colours. Each day three cards come up, one
   at a time, out of twelve: big compound eyes, little simple eyes, the
   antennae, the brain, all six legs, the wings, three segments, a box of
   muscles, a bee's sting, the egg-laying tube, an earwig's pincers and a
   caterpillar's stubby prolegs. She says whether it is on the head, the
   thorax or the abdomen. Then that part of the insect lights up.
   Every fact was checked (December 2026):
   - NC State University, General Entomology "Bug Bytes": the head (a
     sturdy capsule that houses the brain; a pair of compound eyes,
     sockets for two antennae and one or more ocelli, or simple eyes, on
     its front, top or sides; the major sense organs); the thorax (made of
     three segments, the prothorax, mesothorax and metathorax; it has
     three pairs of walking legs and, in many adult insects, one or two
     pairs of wings; a box that houses the muscles for the legs and
     wings); the abdomen (spiracles on each side of the first eight
     abdominal segments open to the breathing system in many adults; in
     females, parts of the eighth and ninth segments form the egg-laying
     ovipositor; the sting is a changed ovipositor, found only in the
     females of ants, bees and wasps; a pair of feelers, the cerci, which
     in earwigs are hard and forceps-like and used mainly for defence,
     courtship and folding the wings; fleshy prolegs, found only in the
     larvae of some orders, such as caterpillars).
   - The minibeast key's sources (src/game/bugkey.js): insects have six
     legs, antennae and three body parts.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.bugparts = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3855;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'head', name: 'Head', short: 'Head', secret: 'At the front' },
    { id: 'thorax', name: 'Thorax', short: 'Thorax', secret: 'In the middle' },
    { id: 'abdomen', name: 'Abdomen', short: 'Abdomen', secret: 'At the back' }
  ];
  var CARDS = [
    { id: 'eyes', k: 'head', name: 'Big compound eyes', look: 'eyes', ask: 'Where an insect\u2019s pair of big compound eyes are.',
      says: 'Head! The pair of big compound eyes is on the head.' },
    { id: 'ocelli', k: 'head', name: 'Little simple eyes', look: 'ocelli', ask: 'Where its tiny simple eyes, called ocelli, are found.',
      says: 'Head! Many insects have one or more simple eyes, called ocelli, on the head as well as their big eyes.' },
    { id: 'antennae', k: 'head', name: 'The antennae', look: 'antennae', ask: 'Where its two feelers sit in little sockets. They are among its main sense organs.',
      says: 'Head! The two antennae sit in sockets on the head, with the eyes.' },
    { id: 'brain', k: 'head', name: 'The brain', look: 'brain', ask: 'A tough little case that holds the insect\u2019s brain.',
      says: 'Head! The head is a sturdy case that holds the brain.' },
    { id: 'legs', k: 'thorax', name: 'All six legs', look: 'legs', ask: 'The part all six of its walking legs grow from.',
      says: 'Thorax! All six legs, three pairs, grow from the thorax.' },
    { id: 'wings', k: 'thorax', name: 'The wings', look: 'wings', ask: 'The part that one or two pairs of wings grow from, in many grown-up insects.',
      says: 'Thorax! In many grown-up insects, one or two pairs of wings grow from the thorax.' },
    { id: 'segments', k: 'thorax', name: 'Three segments', look: 'segments', ask: 'The middle part, made of exactly three segments joined together.',
      says: 'Thorax! The thorax is made of three segments.' },
    { id: 'muscles', k: 'thorax', name: 'A box of muscles', look: 'muscles', ask: 'A strong box packed with the muscles that move the legs and the wings.',
      says: 'Thorax! The thorax is like a box holding the muscles for the legs and wings.' },
    { id: 'sting', k: 'abdomen', name: 'A bee\u2019s sting', look: 'sting', ask: 'Where a bee, wasp or ant keeps its sting, which only females have.',
      says: 'Abdomen! A sting is a changed egg-laying tube at the end of the abdomen, so only females have one.' },
    { id: 'tube', k: 'abdomen', name: 'The egg-laying tube', look: 'tube', ask: 'Where a female\u2019s long egg-laying tube, called an ovipositor, is.',
      says: 'Abdomen! A female lays her eggs through her ovipositor, at the end of the abdomen.' },
    { id: 'pincers', k: 'abdomen', name: 'An earwig\u2019s pincers', look: 'pincers', ask: 'Where an earwig\u2019s pincers are: a pair of hard feelers it uses to defend itself.',
      says: 'Abdomen! An earwig\u2019s pincers are a pair of feelers called cerci, at the end of its abdomen.' },
    { id: 'prolegs', k: 'abdomen', name: 'Stubby prolegs', look: 'prolegs', ask: 'Where a caterpillar\u2019s stubby, fleshy extra legs grow. Its six true legs are further forward.',
      says: 'Abdomen! A caterpillar\u2019s fleshy prolegs grow on its abdomen. Its six true legs are on the thorax.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'parts', q: 'What are the three main parts of an insect\u2019s body?',
      opts: ['Head, thorax and abdomen', 'Arms, legs and tail', 'Shell, fins and gills'], right: 0,
      why: 'An insect\u2019s body has three main parts: the head, the thorax and the abdomen.' },
    { id: 'legs', q: 'Which part do all six of an insect\u2019s legs grow from?',
      opts: ['The thorax', 'The head', 'The abdomen'], right: 0,
      why: 'All six legs, three pairs, grow from the thorax.' },
    { id: 'wings', q: 'Where do an insect\u2019s wings grow from?',
      opts: ['The thorax', 'The antennae', 'The abdomen'], right: 0,
      why: 'In many grown-up insects, one or two pairs of wings grow from the thorax.' },
    { id: 'sting', q: 'A bee\u2019s sting is a changed what?',
      opts: ['Egg-laying tube', 'Leg', 'Antenna'], right: 0,
      why: 'A sting is a changed egg-laying tube, so only female bees, wasps and ants have one.' },
    { id: 'pincers', q: 'What are an earwig\u2019s pincers?',
      opts: ['A pair of cerci', 'Its back legs, bent round', 'Its jaws'], right: 0,
      why: 'An earwig\u2019s pincers are a pair of hard feelers called cerci, at the end of its abdomen.' },
    { id: 'brain', q: 'Which part holds an insect\u2019s brain?',
      opts: ['The head', 'The thorax', 'The wings'], right: 0,
      why: 'The head is a sturdy case that holds the brain.' },
    { id: 'breathe', q: 'What are the little holes along the sides of an insect\u2019s abdomen for?',
      opts: ['Breathing', 'Hearing', 'Laying eggs'], right: 0,
      why: 'They are spiracles, little holes that open into the tubes an insect breathes with.' },
    { id: 'prolegs', q: 'Where are a caterpillar\u2019s stubby prolegs?',
      opts: ['On its abdomen', 'On its head', 'On the tips of its antennae'], right: 0,
      why: 'A caterpillar\u2019s fleshy prolegs grow on its abdomen. Its six true legs are on the thorax.' }
  ];
  GG.INSECT_PART_FACTS = [
    'An insect\u2019s body has three main parts: the head, the thorax and the abdomen. It has six legs and two antennae.',
    'The head is a sturdy case that holds the brain, with the main sense organs: the eyes and the antennae.',
    'Most insects have a pair of big compound eyes. Many also have one or more little simple eyes, called ocelli.',
    'The thorax is the middle part. It is made of three segments.',
    'All six legs, three pairs, grow from the thorax. So do the wings, one or two pairs, in many grown-up insects.',
    'The thorax is like a box holding the muscles that move the legs and the wings.',
    'The abdomen is the back part. Along its sides, many insects have little holes called spiracles that open into the tubes they breathe with.',
    'Many female insects lay their eggs through a tube at the end of the abdomen called an ovipositor.',
    'The sting of a bee, wasp or ant is a changed ovipositor, so only females can sting.',
    'An earwig\u2019s pincers are a pair of hard feelers called cerci, at the end of its abdomen. It uses them to defend itself and to fold its wings.',
    'A caterpillar\u2019s stubby, fleshy prolegs grow on its abdomen. Its six true legs are on its thorax.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('bugparts', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  var GLOW = '#ffd84a';
  /* where the three parts of the big side-on insect are */
  var HX = 300, HY = 160, TX = 236, TY = 170, AX = 134, AY = 178, TW = 260;
  function back(c) {
    var g = c.createLinearGradient(0, TOP, 0, BOT);
    g.addColorStop(0, '#eef6e4'); g.addColorStop(1, '#d6e8c4');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
    /* the twig it stands on */
    rect(c, '#9a7a52', L, TW, R - L, 12);
  }
  /* the insect side on, facing right. o: colours and extras; lit: which
     part glows (and how much) */
  function insect(c, o, lit, e) {
    var col = o.col || ['#5a4a3a', '#6a5a46', '#7a6650'];
    var i;
    /* wings behind the body, over the abdomen */
    if (o.wings) {
      c.fillStyle = 'rgba(220,235,250,0.75)';
      c.beginPath(); c.ellipse(TX - 70, TY - 40, 86, 22, -0.18, 0, TAU); c.fill();
      nib(c, 'rgba(120,140,170,0.8)', 1.5); c.stroke();
      sline(c, TX - 10, TY - 22, TX - 150, TY - 36);
    }
    /* legs: three on this side, from the thorax down to the twig */
    nib(c, col[1], 5); c.lineCap = 'round'; c.lineJoin = 'round';
    var LX = [TX + 16, TX, TX - 16], FX = [TX + 46, TX + 4, TX - 52];
    for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(LX[i], TY + 14); c.lineTo((LX[i] + FX[i]) / 2 + (i - 1) * 10, TY + 52); c.lineTo(FX[i], TW); c.stroke(); }
    /* the abdomen, with its tip and its rings */
    c.fillStyle = col[2]; ell(c, AX, AY, 70, 30);
    if (o.stripes) { c.fillStyle = '#2a2420'; for (i = 0; i < 3; i++) { c.save(); c.beginPath(); c.ellipse(AX, AY, 70, 30, 0, 0, TAU); c.clip(); c.fillRect(AX - 52 + i * 34, AY - 32, 14, 64); c.restore(); } }
    nib(c, 'rgba(0,0,0,0.18)', 2); for (i = 1; i < 6; i++) { var rx = AX - 60 + i * 20; c.beginPath(); c.arc(rx, AY, 30, -0.9, 0.9); c.stroke(); }
    if (o.sting) { c.fillStyle = '#2a2420'; poly(c, [AX - 66, AY - 5, AX - 98, AY + 4, AX - 66, AY + 9]); }
    if (o.tube) { nib(c, '#5a3a22', 5); sline(c, AX - 62, AY + 6, AX - 128, AY + 40); }
    if (o.pincers) {
      nib(c, '#3a2a1a', 6);
      c.beginPath(); c.moveTo(AX - 64, AY - 6); c.quadraticCurveTo(AX - 112, AY - 22, AX - 116, AY - 2); c.stroke();
      c.beginPath(); c.moveTo(AX - 64, AY + 8); c.quadraticCurveTo(AX - 112, AY + 26, AX - 116, AY + 6); c.stroke();
    }
    if (o.spiracles) { c.fillStyle = '#2a2a2a'; for (i = 0; i < 5; i++) circ(c, AX - 44 + i * 20, AY + 6, 2.6); }
    /* the thorax */
    c.fillStyle = col[1]; ell(c, TX, TY, 38, 26);
    if (o.segments) { nib(c, 'rgba(0,0,0,0.35)', 3); sline(c, TX - 12, TY - 25, TX - 12, TY + 25); sline(c, TX + 13, TY - 25, TX + 13, TY + 25); }
    if (o.muscles) { c.save(); c.beginPath(); c.ellipse(TX, TY, 32, 20, 0, 0, TAU); c.clip(); c.fillStyle = '#c8504a'; for (i = 0; i < 6; i++) c.fillRect(TX - 32 + i * 11, TY - 20, 7, 40); c.restore(); }
    /* the head, its eye and its antennae */
    c.fillStyle = col[0]; circ(c, HX, HY, 26);
    if (o.brain) { c.fillStyle = '#f4ecd8'; circ(c, HX - 2, HY - 2, 16); c.fillStyle = '#e89aa8'; ell(c, HX - 2, HY - 2, 12, 9); nib(c, '#c86a7a', 1.5); for (i = -1; i <= 1; i++) { c.beginPath(); c.arc(HX - 2 + i * 6, HY - 2, 5, 0.4, 2.7); c.stroke(); } }
    else { c.fillStyle = o.eyeCol || '#2a3a2a'; ell(c, HX + 8, HY - 2, 13, 15); c.fillStyle = 'rgba(255,255,255,0.35)'; circ(c, HX + 4, HY - 8, 4); }
    if (o.ocelli) { c.fillStyle = '#f0e090'; circ(c, HX - 6, HY - 22, 3); circ(c, HX + 2, HY - 24, 3); circ(c, HX - 12, HY - 19, 3); }
    nib(c, col[0], 3.5);
    var al = o.longAnt ? 1.3 : 1;
    c.beginPath(); c.moveTo(HX + 14, HY - 20); c.quadraticCurveTo(HX + 40, HY - 70 * al, HX + 90 * al, HY - 80 * al); c.stroke();
    c.beginPath(); c.moveTo(HX + 8, HY - 22); c.quadraticCurveTo(HX + 26, HY - 66 * al, HX + 64 * al, HY - 88 * al); c.stroke();
    /* the part that lights up once she answers */
    if (lit && e > 0) {
      c.save(); c.globalAlpha = 0.55 * e; c.fillStyle = GLOW;
      if (lit === 'head') circ(c, HX, HY, 28);
      else if (lit === 'thorax') ell(c, TX, TY, 40, 28);
      else ell(c, AX, AY, 72, 32);
      c.restore();
      c.save(); c.globalAlpha = e;
      words(c, 'head', HX + 10, TW + 24, lit === 'head'); words(c, 'thorax', TX, TW + 24, lit === 'thorax'); words(c, 'abdomen', AX, TW + 24, lit === 'abdomen');
      c.restore();
    }
  }
  /* a caterpillar side on: six true legs near the front, fleshy prolegs behind */
  function caterpillar(c, lit, e) {
    var i, x, segs = 11, y = 224;
    for (i = 0; i < segs; i++) {
      x = 330 - i * 26;
      c.fillStyle = i === 0 ? '#3a6a2a' : (i % 2 ? '#7aba4a' : '#8ac85a'); circ(c, x, y - 4 * Math.sin(i * 0.6), i === 0 ? 22 : 20);
      if (i >= 1 && i <= 3) { nib(c, '#2a3a1a', 4); sline(c, x, y + 14, x + 4, y + 34); }
      if (i === 6 || i === 7 || i === 8 || i === 9 || i === 10) { c.fillStyle = '#5a8a3a'; ell(c, x, y + 26, 8, 12); }
    }
    c.fillStyle = '#1a2a14'; circ(c, 338, y - 6, 3);
    if (lit && e > 0) {
      c.save(); c.globalAlpha = 0.5 * e; c.fillStyle = GLOW;
      if (lit === 'head') circ(c, 330, y, 24);
      else if (lit === 'thorax') ell(c, 278, y, 42, 24);
      else ell(c, 136, y, 104, 26);
      c.restore();
      c.save(); c.globalAlpha = e;
      words(c, 'head', 330, y - 44, lit === 'head'); words(c, 'thorax', 278, y - 44, lit === 'thorax'); words(c, 'abdomen', 136, y - 44, lit === 'abdomen');
      c.restore();
    }
  }
  function words(c, s, x, y, on) {
    cfont(c, (on ? '900' : '700') + ' 15px Nunito, sans-serif');
    c.fillStyle = on ? '#6a4a00' : 'rgba(60,60,50,0.75)'; c.fillText(s, x, y, 120);
  }
  /* the ring round the thing the card is about */
  function ring(c, x, y, rx, ry, t) {
    nib(c, '#e8502e', 3); c.setLineDash([8, 6]); c.lineDashOffset = -t * 20;
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.stroke(); c.setLineDash([]); c.lineDashOffset = 0;
  }
  var LOOKS = {
    eyes: { o: { eyeCol: '#3a5a8a' }, ring: [HX + 8, HY - 2, 22, 24] },
    ocelli: { o: { ocelli: true }, ring: [HX - 4, HY - 22, 18, 12] },
    antennae: { o: { longAnt: true }, ring: [HX + 50, HY - 70, 54, 40] },
    brain: { o: { brain: true }, ring: [HX - 2, HY - 2, 22, 20] },
    legs: { o: {}, ring: [TX - 2, TY + 54, 66, 40] },
    wings: { o: { wings: true, col: ['#2a4a3a', '#3a5a46', '#4a6a50'] }, ring: [TX - 72, TY - 40, 92, 30] },
    segments: { o: { segments: true, col: ['#6a3a2a', '#8a4a32', '#9a5a3a'] }, ring: [TX, TY, 46, 34] },
    muscles: { o: { muscles: true }, ring: [TX, TY, 46, 34] },
    sting: { o: { sting: true, stripes: true, wings: true, col: ['#2a2420', '#e8b830', '#e8c040'] }, ring: [AX - 84, AY + 2, 22, 18] },
    tube: { o: { tube: true, col: ['#6a5030', '#7a6038', '#8a7044'] }, ring: [AX - 96, AY + 24, 40, 26] },
    pincers: { o: { pincers: true, col: ['#4a2a1a', '#5a3420', '#6a4028'] }, ring: [AX - 92, AY + 2, 32, 32] }
  };
  function label(c, s, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = Math.min(c.measureText(s).width, 300) + 18;
    c.fillStyle = 'rgba(20,20,30,0.72)';
    c.beginPath(); c.roundRect ? c.roundRect(x - w / 2, y - 12, w, 24, 12) : c.rect(x - w / 2, y - 12, w, 24); c.fill();
    c.fillStyle = '#ffffff'; c.fillText(s, x, y + 1, 300);
  }
  var SAYS = { head: 'it is on the head', thorax: 'it is on the thorax', abdomen: 'it is on the abdomen' };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#3a4a30'; c.fillRect(0, 0, CW, CH);
    rect(c, '#c8ccd8', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var e = play ? ease(clamp((t - 0.3) / 1.2, 0, 1)) : 0;
    back(c);
    if (C.look === 'prolegs') {
      caterpillar(c, play ? C.k : null, e);
      ring(c, 136, 250, 104, 22, play ? t : 0);
    } else {
      var LK = LOOKS[C.look];
      insect(c, LK.o, play ? C.k : null, e);
      ring(c, LK.ring[0], LK.ring[1], LK.ring[2], LK.ring[3], play ? t : 0);
    }
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, SAYS[C.k], 210, 314);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: a little insect with that part filled in */
  function icon(c, id, x, y) {
    c.save();
    c.fillStyle = '#eef6e4'; c.fillRect(x - 16, y - 16, 32, 32);
    var on = function (k) { return k === id ? '#e8a020' : '#8a7a66'; };
    c.fillStyle = on('abdomen'); ell(c, x - 7, y + 2, 9, 5.5);
    c.fillStyle = on('thorax'); ell(c, x + 4, y + 1, 5, 4.5);
    c.fillStyle = on('head'); circ(c, x + 12, y - 1, 4);
    nib(c, '#5a4a3a', 1.2); sline(c, x + 2, y + 5, x, y + 11); sline(c, x + 5, y + 5, x + 6, y + 11); sline(c, x + 14, y - 4, x + 16, y - 11);
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'Which part is it on?', kindOf(C.k).secret, function (e) {
      for (var i = 0; i < KINDS.length; i++) {
        var K = KINDS[i], y = 150 + i * 62, on = K.id === C.k;
        if (on) GG.dr.keyLit(c, e, 428, y - 24, 160, 48);
        icon(c, K.id, 452, y);
        c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.short, 528, y, 110);
      }
    });
  }

  /* ------------------------------------------------------------------ */
  var BP = GG.BugParts = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 127, 1180, -300, 5, true, 2); },
    labelOf: function () { return ['BUG BODY', 'insect model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find which part of an insect each card is on' : 'Tap to look at today\u2019s insect part cards';
    },

    /* ---------- in the world ---------- */
    /* a wooden insect on a stand, its head, thorax and abdomen painted in
       three colours. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        GG.dr.nib(c, '#5a4a3a', 1.6); c.lineCap = 'round';
        GG.dr.sline(c, -2, -22, -6, -16); GG.dr.sline(c, 2, -22, 3, -16); GG.dr.sline(c, 5, -22, 9, -16);
        c.fillStyle = '#e8a840'; c.beginPath(); c.ellipse(-8, -26, 9, 6, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#6aa85a'; c.beginPath(); c.ellipse(3, -27, 5, 5, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#5a8ac8'; c.beginPath(); c.arc(11, -29, 4.5, 0, Math.PI * 2); c.fill();
        GG.dr.nib(c, '#5a4a3a', 1.2); c.beginPath(); c.moveTo(13, -33); c.quadraticCurveTo(16, -40, 21, -41); c.stroke();
        c.beginPath(); c.moveTo(11, -33); c.quadraticCurveTo(12, -41, 16, -44); c.stroke();
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'bp-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(BP, {
    key: 'bugparts', pre: 'bp', per: PER_DAY, order: order, qs: QS, facts: GG.INSECT_PART_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'An insect\u2019s body has three main parts: the head at the front, the thorax in the middle and the abdomen at the back. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it on the head, the thorax or the abdomen?';
    },
    run: 'Watch the insect\u2026', more: 'And a question about insects:',
    at: 'the insect model'
  });
  GG.tableBase(BP, { key: 'bugparts', pre: 'bp', hint: 'Near here there is an insect model. Is each card on the head, the thorax or the abdomen?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
