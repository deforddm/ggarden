/* Guin's Garden - v1.106: The minibeast key.

   A little table with a key on a stand: a magnifying glass over a big
   drawing of one minibeast, and beside it a classification key, a list of
   questions that sorts minibeasts into their groups by what you can see.
   Each day there are three mystery minibeasts, each from a different group.
   For each one she answers the key's questions about the drawing (does it
   have legs? how many? can you see a shell?) until the key says which group
   it belongs to: an insect, an arachnid, a crustacean, a centipede or a
   millipede (both myriapods), a mollusc or an annelid worm. A wrong answer
   says what to look at again, and she can try once more.

   Every fact was checked (December 2026):
   - ZSL Whipsnade Zoo, KS2 worksheet "Classification of Invertebrates":
     insects "6 legs, antennae, 3 body parts, some have wings"; arachnids
     "8 leg, no antennae", "2 body parts no wings"; myriapods "Lots of legs,
     lots of body parts"; crustaceans "14 legs, body in segments"; molluscs
     "No legs, soft bod, some have shells"; annelids "No legs, soft &
     segmented bodies".
   - Natural History Museum, KS2 "Classification exploration": slugs and
     snails (gastropods) have no legs and eyes on tentacles; annelids
     (earthworms and leeches) have no legs and segmented bodies, the name
     from "anellus, meaning 'little rings'"; insects (ants and beetles) six
     legs; arachnids (spiders and mites) eight legs; crustaceans (woodlice)
     10 to 14 legs; myriapods (millipedes and centipedes) 20 or more legs;
     snails and earthworms both lack legs but belong to different groups,
     shown by the snail's hard shell and the worm's segmented body; an
     identification key uses the features you have seen to find out what
     an animal is.
   - Australian Museum, "Centipedes and millipedes": "Centipedes have only
     one pair of legs per body segment compared to millipedes with two pairs
     of legs per body segment"; centipedes always have an odd number of
     pairs of legs.
   - Missouri Department of Conservation, "Pillbugs and Sowbugs (Land
     Isopods)": crustaceans, with "7 pairs of walking legs"; their closest
     relatives include crayfish, crabs, lobsters, prawns and shrimp.

   How the minibeasts are drawn is the game's own, each with the right
   number of legs (the centipede 15 pairs, one on each part; the millipede
   twelve parts with two pairs on each), and the names are the ones in the Bug Book.

   Sparkles: 1 for each day's three minibeasts, 1 more when all three were
   keyed out with no wrong answer, and 1 for each of seven questions
   answered (one a day, after the minibeasts). Saved: Save.data.bugkey =
   { days, neat (days with no wrong answer), day, got (that day's
   minibeasts: wrong answers), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the plant parts game */
  var WAIT = 1095;
  var CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_NEAT = 1, PAY_Q = 1;

  /* where the key ends: the groups (a centipede and a millipede are both myriapods) */
  var GROUPS = {
    insect: { name: 'an insect', title: 'Insect', about: 'Insects have six legs and three body parts, and some have wings.' },
    arachnid: { name: 'an arachnid', title: 'Arachnid', about: 'Arachnids, like spiders, have eight legs and two body parts, and no antennae or wings.' },
    crustacean: { name: 'a crustacean', title: 'Crustacean', about: 'Pill bugs and other woodlice are crustaceans, cousins of crabs and shrimp, with fourteen legs: seven pairs.' },
    centipede: { name: 'a centipede', title: 'Centipede', about: 'Centipedes and millipedes are myriapods, with lots of legs and lots of body parts. A centipede has one pair of legs on each part.' },
    millipede: { name: 'a millipede', title: 'Millipede', about: 'Centipedes and millipedes are myriapods, with lots of legs and lots of body parts. A millipede has two pairs of legs on each part.' },
    mollusc: { name: 'a mollusc', title: 'Mollusc', about: 'Molluscs, like snails and slugs, have soft bodies and no legs, and some have shells. Snails and slugs have eyes on their tentacles.' },
    annelid: { name: 'an annelid', title: 'Annelid', about: 'Annelids, like the earthworm, have soft bodies with no legs, made of segments. Annelid means little rings.' }
  };

  /* the big groups, for the label under the glass once a minibeast is keyed out */
  var FAMS = { insect: 'Insect', arachnid: 'Arachnid', crustacean: 'Crustacean', myriapod: 'Myriapod', mollusc: 'Mollusc', annelid: 'Annelid' };

  /* the key: each step's question, its answers, and where each answer goes
     (another step, or '=' and a group) */
  var STEPS = {
    legs: { n: 1, q: 'Does it have legs?', opts: [['yes', 'Yes, it has legs'], ['no', 'No legs']], next: { yes: 'count', no: 'shell' } },
    count: { n: 2, q: 'How many legs does it have?', opts: [['6', '6 legs'], ['8', '8 legs'], ['14', '14 legs'], ['lots', 'Lots more than 14']],
      next: { 6: '=insect', 8: '=arachnid', 14: '=crustacean', lots: 'pairs' } },
    pairs: { n: 3, q: 'Look at one part of its long body. How many pairs of legs does that part have?', opts: [['one', 'One pair'], ['two', 'Two pairs']],
      next: { one: '=centipede', two: '=millipede' } },
    shell: { n: 4, q: 'Can you see a shell on its back?', opts: [['yes', 'Yes, a shell'], ['no', 'No shell']], next: { yes: '=mollusc', no: 'rings' } },
    rings: { n: 5, q: 'Is its long body made of lots of rings, like little bands?', opts: [['yes', 'Yes, lots of rings'], ['no', 'No rings']],
      next: { yes: '=annelid', no: '=mollusc' } }
  };
  /* how the key reads, couplet by couplet, for the list on the card */
  var LINES = [
    ['legs', 'yes', 'Legs', '\u2192 2'], ['legs', 'no', 'No legs', '\u2192 4'],
    ['count', '6', '6 legs', 'Insect'], ['count', '8', '8 legs', 'Arachnid'], ['count', '14', '14 legs', 'Crustacean'], ['count', 'lots', 'More than 14', '\u2192 3'],
    ['pairs', 'one', 'One pair on each part', 'Centipede'], ['pairs', 'two', 'Two pairs on each part', 'Millipede'],
    ['shell', 'yes', 'A shell', 'Mollusc'], ['shell', 'no', 'No shell', '\u2192 5'],
    ['rings', 'yes', 'A body of rings', 'Annelid'], ['rings', 'no', 'No rings', 'Mollusc']
  ];

  /* the minibeasts: what the key's answers are for each, and what to look at again */
  var BEASTS = [
    { id: 'ladybug', name: 'a ladybug', fam: 'insect', a: { legs: 'yes', count: '6' }, count: 'three legs on each side, so six legs' },
    { id: 'ant', name: 'a carpenter ant', fam: 'insect', a: { legs: 'yes', count: '6' }, count: 'three legs on each side, so six legs' },
    { id: 'grasshopper', name: 'a grasshopper', fam: 'insect', a: { legs: 'yes', count: '6' }, count: 'three legs on each side, the back ones big for jumping, so six legs' },
    { id: 'spider', name: 'a garden spider', fam: 'arachnid', a: { legs: 'yes', count: '8' }, count: 'four legs on each side, so eight legs' },
    { id: 'pillbug', name: 'a pill bug', fam: 'crustacean', a: { legs: 'yes', count: '14' }, count: 'seven legs on each side, so fourteen legs' },
    { id: 'centipede', name: 'a centipede', fam: 'myriapod', a: { legs: 'yes', count: 'lots', pairs: 'one' }, count: 'fifteen on each side, which is lots more than fourteen' },
    { id: 'millipede', name: 'a millipede', fam: 'myriapod', a: { legs: 'yes', count: 'lots', pairs: 'two' }, count: 'two on each side of every part, which is lots more than fourteen' },
    { id: 'snail', name: 'a garden snail', fam: 'mollusc', a: { legs: 'no', shell: 'yes' } },
    { id: 'slug', name: 'a leopard slug', fam: 'mollusc', a: { legs: 'no', shell: 'no', rings: 'no' } },
    { id: 'worm', name: 'an earthworm', fam: 'annelid', a: { legs: 'no', shell: 'no', rings: 'yes' } }
  ];

  var QS = [
    { id: 'insect', q: 'How many legs does an insect have?',
      opts: ['Six', 'Eight', 'Fourteen'], right: 0,
      why: 'Insects have six legs and three body parts, and some have wings.' },
    { id: 'spider', q: 'Is a spider an insect?',
      opts: ['No, it is an arachnid', 'Yes, it is an insect', 'No, it is a mollusc'], right: 0,
      why: 'A spider has eight legs and two body parts, so it is an arachnid, not an insect.' },
    { id: 'woodlouse', q: 'Which animals are pill bugs most closely related to?',
      opts: ['Crabs and shrimp', 'Beetles and ants', 'Snails and slugs'], right: 0,
      why: 'Pill bugs are crustaceans, so their closest relatives include crabs, crayfish, lobsters, prawns and shrimp.' },
    { id: 'centi', q: 'How can you tell a centipede from a millipede?',
      opts: ['By the pairs of legs on each part of its body', 'By counting its eyes', 'A centipede is always longer'], right: 0,
      why: 'A centipede has one pair of legs on each part of its body, and a millipede has two pairs.' },
    { id: 'hundred', q: 'Can a centipede have exactly a hundred legs?',
      opts: ['No', 'Yes'], right: 0,
      why: 'A centipede always has an odd number of pairs of legs, so it can never have exactly fifty pairs, which would be a hundred legs.' },
    { id: 'apart', q: 'A snail and an earthworm both have no legs. How can you tell they are in different groups?',
      opts: ['The snail has a shell, and the worm\u2019s body is made of rings', 'The snail has eight legs', 'You cannot tell them apart'], right: 0,
      why: 'A snail is a mollusc with a hard shell, and an earthworm is an annelid with a body made of segments, like rings.' },
    { id: 'rings', q: 'What does the word annelid mean?',
      opts: ['Little rings', 'Lots of legs', 'Soft body'], right: 0,
      why: 'Annelid comes from anellus, which means little rings, because an earthworm\u2019s body is made of segments like rings.' }
  ];

  GG.BUGKEY_FACTS = [
    'A key helps you find out what something is by using the features you can see, one question at a time.',
    'Insects have six legs and three body parts, and antennae. Some have wings.',
    'Arachnids, like spiders, have eight legs and two body parts, and no antennae or wings.',
    'Pill bugs and other woodlice are crustaceans, like crabs and shrimp. They have fourteen legs: seven pairs.',
    'Centipedes and millipedes are myriapods, with lots of legs and lots of body parts. A centipede has one pair of legs on each part, and a millipede has two.',
    'Molluscs, like snails and slugs, have soft bodies and no legs, and some have shells. Snails and slugs have eyes on their tentacles.',
    'Annelids, like earthworms, have soft bodies with no legs, made of segments. The name comes from anellus, which means little rings.',
    'Try it with a grown-up: look closely at minibeasts in the garden with a magnifying glass and count their legs. Look, then leave them where they live.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function line(c, x1, y1, x2, y2) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
  function bent(c, x1, y1, x2, y2, x3, y3) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.stroke(); }
  function beastOf(id) { for (var i = 0; i < BEASTS.length; i++) if (BEASTS[i].id === id) return BEASTS[i]; return null; }
  /* the path through the key for a minibeast: [[step, answer], ...] and where it ends */
  function path(B) {
    var out = [], s = 'legs', k = 0;
    while (s && s.charAt(0) !== '=' && k++ < 8) { var a = B.a[s]; out.push([s, a]); s = STEPS[s].next[a]; }
    return { steps: out, group: s ? s.slice(1) : null };
  }
  /* today's three, each from a different family */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('bugkey-order', BEASTS.length) : [0, 7, 3, 9, 5, 4, 1, 8, 6, 2];
    var out = [], fams = {};
    for (var i = 0; i < o.length && out.length < 3; i++) { var B = BEASTS[o[i]]; if (!fams[B.fam]) { fams[B.fam] = 1; out.push(B); } }
    return out;
  }
  /* what to look at again after a wrong answer */
  function lookAgain(B, s) {
    if (s === 'legs') return B.a.legs === 'yes' ? 'Look again along its sides: it has legs.' : 'Look again: it has no legs at all. It moves on its soft body.';
    if (s === 'count') return 'Count again, one side at a time: ' + B.count + '.';
    if (s === 'pairs') return B.a.pairs === 'one' ? 'Look at one part of its body: one leg goes out on each side, so that is one pair.' : 'Look at one part of its body: two legs go out on each side, so that is two pairs.';
    if (s === 'shell') return B.a.shell === 'yes' ? 'Look again: it carries a coiled shell on its back.' : 'Look again: there is no shell on its back.';
    if (s === 'rings') return B.a.rings === 'yes' ? 'Look again: its body is made of rings, from one end to the other.' : 'Look again: its body is smooth, with no rings.';
    return '';
  }

  /* ------------------------------------------------------------------ */
  var MK = GG.BugKey = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, bugkey: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    GROUPS: GROUPS, STEPS: STEPS, BEASTS: BEASTS, QS: QS, LINES: LINES,
    order: order, path: path, beastOf: beastOf, lookAgain: lookAgain,
    data: function () {
      var d = GG.Save.data;
      if (!d.bugkey || typeof d.bugkey !== 'object') d.bugkey = {};
      var s = d.bugkey;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.neat >= 0)) s.neat = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextBeast: function () { var G = this.got(), O = order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 35, -300, 1180, 2, true, true); },
    at: function (x, y) {
      var s = this.spot();
      return s && x > s.x - 28 && x < s.x + 28 && y > s.y - 44 && y < s.y + 10 ? s : null;
    },
    labelOf: function () { return ['TRY', 'minibeast key']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the minibeast key' : 'Tap to look at today\u2019s minibeasts';
    },
    /* a little table with a key on a stand and a magnifying glass, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 50;
      cv.width = 52 * S; cv.height = 54 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        /* the table */
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        /* the key on its stand: a ladybug in a ring on one side, lines of the key on the other */
        c.fillStyle = '#6e4e30'; c.fillRect(-1, -20, 2, 7);
        c.fillStyle = '#f6f2e4'; c.fillRect(-16, -42, 32, 23);
        c.strokeStyle = '#7a6a50'; c.lineWidth = 1.2; c.beginPath(); c.arc(-8, -31, 6, 0, TAU); c.stroke();
        c.strokeStyle = '#2a2420'; c.lineWidth = 0.5;
        for (var i = 0; i < 3; i++) { line(c, -11, -33 + i * 2, -12.8, -34 + i * 2.6); line(c, -5, -33 + i * 2, -3.2, -34 + i * 2.6); }
        c.fillStyle = '#d8402a'; ell(c, -8, -31, 2.8, 3.2);
        c.fillStyle = '#2a2420'; ell(c, -8, -34.2, 1.6, 1); ell(c, -9.2, -31, 0.6, 0.6); ell(c, -6.8, -30, 0.6, 0.6);
        c.fillStyle = '#9a8a70'; for (i = 0; i < 5; i++) c.fillRect(1, -38 + i * 3.6, 8 + (i % 2) * 4, 1.2);
        /* the magnifying glass lying on the table */
        c.strokeStyle = '#7a5a3a'; c.lineWidth = 1.6; line(c, 10, -15.5, 17, -14.5);
        c.fillStyle = 'rgba(200,230,250,0.8)'; ell(c, 7, -16, 4, 2);
        c.strokeStyle = '#5a5a60'; c.lineWidth = 0.8; c.beginPath(); c.ellipse(7, -16, 4, 2, 0, 0, TAU); c.stroke();
      }
      this._spr = cv;
      return cv;
    },
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y);
      c.drawImage(this.sprite(), x - 26, y - 50, 52, 54);
      if (this.busy()) {
        var tt = (GG.Time && GG.Time.minutes) || 0, g2 = 0.5 + 0.5 * Math.sin(tt * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g2 * 0.5).toFixed(2) + ')';
        var sx = x, sy = y - 54;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      this.open_ = true;
      this.fit();
      this.v = { stage: this.doneToday() ? 'done' : 'play', B: null, step: 'legs', trail: [], wrong: 0, miss: {}, said: null, asked: null, qwrong: {}, flash: 0 };
      if (this.v.stage === 'play') this.begin();
      this.render();
      GG.UI.open('screen-bugkey');
      var body = document.querySelector('#screen-bugkey .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    /* nothing on the card is moving, except for a moment after a minibeast is keyed out */
    still: function () { return !(this.v.flash && Date.now() - this.v.flash < 1200); },

    /* ---------- what she does ---------- */
    begin: function () {
      var v = this.v, B = this.nextBeast();
      if (!v || !B) return;
      v.B = B; v.step = 'legs'; v.trail = []; v.wrong = 0; v.miss = {}; v.stage = 'play'; v.flash = 0;
    },
    /* an answer to the key's question on the drawing */
    pick: function (k) {
      var v = this.v, B = v && v.B;
      if (!v || v.stage !== 'play' || !B || !this.canStart() || !STEPS[v.step]) return;
      var s = v.step, St = STEPS[s];
      if (!(k in St.next)) return;
      if (k !== B.a[s]) {
        v.wrong++; v.miss[k] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. ' + lookAgain(B, s) + ' ' + St.q);
        this.renderButtons();
        this.draw();
        return;
      }
      v.trail.push([s, k]); v.miss = {};
      var to = St.next[k];
      if (to.charAt(0) === '=') { this.keyed(to.slice(1)); return; }
      if (GG.Sfx.click) GG.Sfx.click();
      v.step = to;
      this.render();
      this.draw();
    },
    keyed: function (g) {
      var v = this.v, B = v.B, D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[B.id] = v.wrong;
      GG.Save.save();
      v.stage = 'found'; v.step = null; v.flash = Date.now(); v.group = g;
      if (GG.Sfx.coin) GG.Sfx.coin();
      v.said = 'The key says ' + GROUPS[g].name + (GROUPS[g].name === B.name ? '' : ', and this one is ' + B.name) + '! ' + GROUPS[g].about;
      if (!this.nextBeast()) this.finish();
      this.render(true);
      this.draw();
    },
    next: function () {
      var v = this.v;
      if (!v || v.stage !== 'found' || !this.nextBeast()) return;
      if (GG.Sfx.click) GG.Sfx.click();
      this.begin(); v.said = null;
      this.render();
      this.draw();
    },
    finish: function () {
      var v = this.v, D = this.data(), G = this.got();
      if (this.doneToday()) return;
      var all = order().every(function (B) { return G[B.id] === 0; }), pay = PAY_DAY + (all ? PAY_NEAT : 0);
      D.days++; D.day = day();
      if (all) D.neat++;
      GG.Save.data.sparkles += pay;
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done';
      v.said = (v.said ? v.said + ' ' : '') + 'That is all three minibeasts' + (all ? ', every one with no wrong answer' : '') + '. \u2726 +' + pay + '.';
    },
    answer: function (k) {
      var v = this.v, Q = v && v.asked;
      if (!v || !Q) return;
      var D = this.data();
      if (k !== Q.right) {
        v.qwrong[k] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. ' + Q.why);
        this.renderButtons();
        return;
      }
      D.q[Q.id] = 1;
      GG.Save.data.sparkles += PAY_Q;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.said = 'Yes! ' + Q.why + ' \u2726 +' + PAY_Q + '.';
      v.asked = null; v.qwrong = {};
      this.render(true);
    },
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data();
      if (v.stage === 'done' && D.day === day() && !v.asked) {
        var Q = null, j;
        if (D.qDay === day()) { for (j = 0; j < QS.length; j++) if (QS[j].id === D.qId && !D.q[D.qId]) Q = QS[j]; }
        else { Q = this.question(); if (Q) { D.qDay = day(); D.qId = Q.id; GG.Save.save(); } }
        v.asked = Q;
      }
      var G0 = this.got(), n = v.B ? order().filter(function (B) { return B.id in G0; }).length + (v.stage === 'play' ? 1 : 0) : 0;
      if (v.stage === 'play') {
        var first = n === 1 && v.step === 'legs';
        this.say((first ? 'Here is a mystery minibeast under the magnifying glass. Answer the key\u2019s questions to find its group. ' : '') +
          'Minibeast ' + n + ' of 3. ' + STEPS[v.step].q);
      }
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'done' && v.asked ? ' And a question about minibeasts:' : ''));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about minibeasts:' : 'Those were today\u2019s minibeasts. Come back tomorrow for three more.');
      this.renderButtons();
      var note = GG.$('mk-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of keying out: ' + D.days + '. Days with no wrong answer: ' + D.neat + '. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('mk-facts');
      if (fl && !fl.children.length) GG.BUGKEY_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('mk-guess'), pick = GG.$('mk-pick'), acts = GG.$('mk-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var St = v.stage === 'play' && STEPS[v.step], nxt = v.stage === 'found' && this.nextBeast();
        gs.classList.toggle('hidden', !St && !nxt);
        if (St) St.opts.forEach(function (o) {
          var b = add(gs, o[1], v.miss[o[0]] ? 'wrong' : '', function () { self.pick(o[0]); });
          b.disabled = !!v.miss[o[0]];
        });
        else if (nxt) add(gs, 'Next minibeast', 'primary wide', function () { self.next(); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('bugkey-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.qwrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.qwrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-bugkey'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('mk-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* the board */
      c.fillStyle = '#f6f0dc'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(160,130,80,0.12)'; for (i = 0; i < CW; i += 24) c.fillRect(i, 0, 1, CH);
      c.strokeStyle = '#c8b48a'; c.lineWidth = 2; line(c, 318, 24, 318, CH - 24);
      /* the minibeast under the magnifying glass */
      var B = v.B, shown = B || (v.stage === 'done' ? order()[2] : null);
      c.fillStyle = '#fbf8ec'; ell(c, 160, 178, 140, 140);
      if (shown) {
        c.save(); c.beginPath(); c.arc(160, 178, 138, 0, TAU); c.clip();
        DRAW[shown.id](c, 160, 178);
        c.restore();
      }
      c.strokeStyle = '#8a6a48'; c.lineWidth = 10; c.beginPath(); c.arc(160, 178, 142, 0, TAU); c.stroke();
      c.strokeStyle = '#b89a70'; c.lineWidth = 3; c.beginPath(); c.arc(160, 178, 137, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.18)'; ell(c, 104, 104, 40, 16, -0.7);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      if (shown && v.stage !== 'play') {
        var lab = FAMS[shown.fam] + ': ' + shown.name.replace(/^an? /, '');
        c.font = '800 14px Nunito, sans-serif';
        var w = c.measureText(lab).width + 18, gl = 0.55 + 0.35 * Math.max(0, 1 - (now - v.flash) / 1200);
        c.fillStyle = 'rgba(255,200,40,' + gl.toFixed(2) + ')'; c.fillRect(160 - w / 2, 334, w, 24);
        c.fillStyle = '#4a3a28'; c.fillText(lab.charAt(0).toUpperCase() + lab.slice(1), 160, 346);
      }
      /* the key, couplet by couplet: the question she is on, and the answers she gave
         (big enough to read when the card is narrow on a phone) */
      c.font = '800 15px Nunito, sans-serif'; c.fillStyle = '#6a5030';
      c.fillText('The key', 458, 18);
      var trail = {}; (v.trail || []).forEach(function (t) { trail[t[0] + ':' + t[1]] = 1; });
      if (v.stage !== 'play' && shown) path(shown).steps.forEach(function (t) { trail[t[0] + ':' + t[1]] = 1; });
      var y = 44, lastStep = null;
      c.textBaseline = 'middle';
      LINES.forEach(function (L) {
        var St = STEPS[L[0]], on = v.stage === 'play' && v.step === L[0], took = trail[L[0] + ':' + L[1]], miss = on && v.miss[L[1]];
        if (L[0] !== lastStep && lastStep) y += 4;
        if (on) { c.fillStyle = 'rgba(240,176,48,0.32)'; c.fillRect(324, y - 12, 272, 24); }
        if (took) { c.fillStyle = 'rgba(110,190,90,0.38)'; c.fillRect(324, y - 12, 272, 24); }
        c.textAlign = 'left'; c.font = '800 14px Nunito, sans-serif';
        c.fillStyle = '#8a7050'; if (L[0] !== lastStep) c.fillText(St.n + '.', 328, y);
        c.fillStyle = miss ? '#b0503a' : '#4a3a28'; c.font = '800 14px Nunito, sans-serif';
        c.fillText(L[2], 346, y);
        c.textAlign = 'right'; c.fillStyle = L[3].charAt(0) === '\u2192' ? '#8a7050' : '#2a5a8a';
        c.fillText(L[3], 592, y);
        if (miss) { c.strokeStyle = '#b0503a'; c.lineWidth = 2; line(c, 346, y, 346 + c.measureText(L[2]).width, y); }
        lastStep = L[0]; y += 26;
      });
      /* the three minibeasts along the bottom, with a tick once keyed out */
      var G2 = this.got(), O2 = order();
      c.textAlign = 'center'; c.font = '800 12px Nunito, sans-serif';
      for (i = 0; i < O2.length; i++) {
        var B2 = O2[i], tx = 52 + i * 108, done = B2.id in G2;
        c.fillStyle = B2 === B && v.stage === 'play' ? 'rgba(240,176,48,0.55)' : 'rgba(255,255,255,0.85)';
        c.fillRect(tx - 48, 376, 96, 20);
        c.fillStyle = '#4a3a28'; c.fillText('Minibeast ' + (i + 1), done ? tx - 7 : tx, 386);
        if (done) { c.fillStyle = '#4a9a3a'; c.fillText('\u2713', tx + 38, 386); }
      }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-bugkey"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  GG.tableBase(MK, { key: 'bugkey', pre: 'mk', hint: 'Near here there is a minibeast key on a table. Can you work out which group each minibeast belongs to?', wait: WAIT, qs: QS, cw: CW, ch: CH });

  /* ---------- the drawings: seen from above, except the snail, slug and worm ---------- */
  /* a pair of jointed legs, one each side of a body at (x, y): out by dx, then bent */
  function legPair(c, x, y, half, dx, dy, bx, by) {
    bent(c, x - half, y, x - half - dx, y + dy, x - half - dx - bx, y + dy + by);
    bent(c, x + half, y, x + half + dx, y + dy, x + half + dx + bx, y + dy + by);
  }
  var DRAW = {
    ladybug: function (c, x, y) {
      c.strokeStyle = '#2a2420'; c.lineWidth = 4; c.lineCap = 'round'; c.lineJoin = 'round';
      legPair(c, x, y - 22, 40, 22, -14, 14, -18);
      legPair(c, x, y + 4, 46, 26, 0, 18, 6);
      legPair(c, x, y + 30, 40, 22, 14, 12, 20);
      c.lineWidth = 2.5; bent(c, x - 10, y - 72, x - 22, y - 92, x - 26, y - 104); bent(c, x + 10, y - 72, x + 22, y - 92, x + 26, y - 104);
      c.fillStyle = '#2a2420'; ell(c, x, y - 62, 24, 16);
      c.fillStyle = '#f4f0e0'; ell(c, x - 12, y - 64, 5, 4); ell(c, x + 12, y - 64, 5, 4);
      c.fillStyle = '#d8402a'; ell(c, x, y + 6, 56, 64);
      c.strokeStyle = '#2a2420'; c.lineWidth = 3; line(c, x, y - 56, x, y + 70);
      c.fillStyle = '#2a2420'; [[-26, -24, 9], [26, -24, 9], [-32, 16, 10], [32, 16, 10], [-18, 46, 8], [18, 46, 8], [0, -50, 7]].forEach(function (s) { ell(c, x + s[0], y + s[1], s[2], s[2]); });
      c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, x - 24, y - 28, 12, 6, -0.6);
    },
    ant: function (c, x, y) {
      c.strokeStyle = '#3a2418'; c.lineWidth = 3.5; c.lineCap = 'round'; c.lineJoin = 'round';
      /* all six legs come from the middle part, the thorax */
      legPair(c, x, y - 20, 10, 30, -22, 18, -26);
      legPair(c, x, y - 8, 12, 40, 4, 24, 10);
      legPair(c, x, y + 4, 10, 32, 28, 16, 40);
      c.lineWidth = 2.5; bent(c, x - 8, y - 66, x - 30, y - 94, x - 52, y - 98); bent(c, x + 8, y - 66, x + 30, y - 94, x + 52, y - 98);
      c.fillStyle = '#4a2c1c'; ell(c, x, y - 58, 22, 20);
      c.fillStyle = '#5a3624'; ell(c, x, y - 10, 14, 26);
      c.fillStyle = '#4a2c1c'; ell(c, x, y + 20, 6, 6); ell(c, x, y + 66, 30, 40);
      c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, x - 10, y + 52, 10, 16, 0.3); ell(c, x - 6, y - 62, 7, 5);
      c.fillStyle = '#1a1210'; ell(c, x - 15, y - 60, 4, 5); ell(c, x + 15, y - 60, 4, 5);
    },
    grasshopper: function (c, x, y) {
      c.strokeStyle = '#4a7a2a'; c.lineWidth = 3.5; c.lineCap = 'round'; c.lineJoin = 'round';
      legPair(c, x, y - 34, 14, 24, -10, 10, -18);
      legPair(c, x, y - 14, 14, 26, 4, 12, 14);
      /* the big back legs, for jumping */
      c.lineWidth = 7; bent(c, x - 14, y + 4, x - 36, y + 50, x - 30, y + 104); bent(c, x + 14, y + 4, x + 36, y + 50, x + 30, y + 104);
      c.lineWidth = 2; bent(c, x - 8, y - 78, x - 20, y - 104, x - 30, y - 118); bent(c, x + 8, y - 78, x + 20, y - 104, x + 30, y - 118);
      c.fillStyle = '#6aa83a'; ell(c, x, y - 64, 18, 22);
      c.fillStyle = '#5a9a2e'; ell(c, x, y - 26, 20, 24);
      c.fillStyle = '#7ab84a'; ell(c, x, y + 40, 16, 70);
      c.fillStyle = 'rgba(150,170,80,0.85)'; ell(c, x - 8, y + 30, 10, 66, 0.06); ell(c, x + 8, y + 30, 10, 66, -0.06);
      c.fillStyle = '#2a3a1a'; ell(c, x - 13, y - 68, 5, 7); ell(c, x + 13, y - 68, 5, 7);
    },
    spider: function (c, x, y) {
      c.strokeStyle = '#2a2420'; c.lineWidth = 3.5; c.lineCap = 'round'; c.lineJoin = 'round';
      /* four legs on each side, all from the front part; no antennae */
      [[-32, -40, -28, -70, -36], [-14, -56, -2, -84, 12], [8, -56, 14, -86, 40], [26, -44, 34, -66, 62]].forEach(function (L, k) {
        var yy = y - 40 + k * 9;
        bent(c, x - 12, yy, x - 12 + L[1], yy + L[0], x - 12 + L[3], yy + L[2] + (k > 1 ? 30 : 0));
        bent(c, x + 12, yy, x + 12 - L[1], yy + L[0], x + 12 - L[3], yy + L[2] + (k > 1 ? 30 : 0));
      });
      c.fillStyle = '#8a6a3a'; ell(c, x, y - 28, 22, 26);
      c.fillStyle = '#e8c850'; ell(c, x, y + 38, 38, 46);
      c.fillStyle = '#2a2420'; [[-14, 18], [14, 18], [-20, 40], [20, 40], [-12, 62], [12, 62], [0, 30]].forEach(function (s) { ell(c, x + s[0], y + s[1], 5, 5); });
      c.fillStyle = '#1a1410'; ell(c, x - 6, y - 46, 3, 3); ell(c, x + 6, y - 46, 3, 3); ell(c, x - 12, y - 42, 2.4, 2.4); ell(c, x + 12, y - 42, 2.4, 2.4);
    },
    pillbug: function (c, x, y) {
      c.strokeStyle = '#4a4a54'; c.lineWidth = 3; c.lineCap = 'round'; c.lineJoin = 'round';
      /* seven legs on each side */
      for (var i = 0; i < 7; i++) { var yy = y - 46 + i * 16; bent(c, x - 40, yy, x - 60, yy + 2, x - 68, yy + 10); bent(c, x + 40, yy, x + 60, yy + 2, x + 68, yy + 10); }
      c.lineWidth = 2.5; bent(c, x - 10, y - 74, x - 26, y - 96, x - 40, y - 102); bent(c, x + 10, y - 74, x + 26, y - 96, x + 40, y - 102);
      c.fillStyle = '#6b6b78'; ell(c, x, y - 4, 50, 76);
      c.strokeStyle = '#4e4e5a'; c.lineWidth = 2.5;
      for (i = 0; i < 9; i++) { var by = y - 64 + i * 14, hw = 50 * Math.sqrt(Math.max(0, 1 - Math.pow((by - y + 4) / 76, 2))); line(c, x - hw + 2, by, x + hw - 2, by); }
      c.fillStyle = 'rgba(255,255,255,0.2)'; ell(c, x - 18, y - 30, 12, 30, 0.1);
      c.fillStyle = '#2a2a32'; ell(c, x - 16, y - 66, 3.5, 3.5); ell(c, x + 16, y - 66, 3.5, 3.5);
    },
    centipede: function (c, x, y) {
      /* fifteen body parts, one pair of legs on each, and long antennae */
      var n = 15, top = y - 112, step = 13, i;
      c.strokeStyle = '#a0522a'; c.lineWidth = 2.8; c.lineCap = 'round'; c.lineJoin = 'round';
      for (i = 0; i < n; i++) {
        var yy = top + 22 + i * step;
        if (i === n - 1) { bent(c, x - 8, yy, x - 16, yy + 18, x - 20, yy + 34); bent(c, x + 8, yy, x + 16, yy + 18, x + 20, yy + 34); }
        else { bent(c, x - 10, yy, x - 32, yy + 2, x - 42, yy + 12); bent(c, x + 10, yy, x + 32, yy + 2, x + 42, yy + 12); }
      }
      c.lineWidth = 2; bent(c, x - 6, top + 4, x - 30, top - 10, x - 50, top - 4); bent(c, x + 6, top + 4, x + 30, top - 10, x + 50, top - 4);
      c.fillStyle = '#b85e2c'; ell(c, x, top + 10, 14, 11);
      for (i = 0; i < n; i++) { c.fillStyle = i % 2 ? '#c4682f' : '#b45a28'; c.fillRect(x - 12, top + 16 + i * step, 24, step - 1.5); }
      c.fillStyle = '#7a3d18'; ell(c, x - 6, top + 6, 2.2, 2.2); ell(c, x + 6, top + 6, 2.2, 2.2);
    },
    millipede: function (c, x, y) {
      /* twelve body parts, two pairs of legs on each */
      var n = 12, top = y - 110, step = 17, i;
      c.strokeStyle = '#5a4a3a'; c.lineWidth = 2.6; c.lineCap = 'round'; c.lineJoin = 'round';
      for (i = 0; i < n; i++) {
        var yy = top + 22 + i * step;
        [4, 12].forEach(function (o) {
          bent(c, x - 16, yy + o, x - 28, yy + o + 1, x - 33, yy + o + 6);
          bent(c, x + 16, yy + o, x + 28, yy + o + 1, x + 33, yy + o + 6);
        });
      }
      c.lineWidth = 2.4; bent(c, x - 6, top + 8, x - 16, top - 6, x - 22, top - 12); bent(c, x + 6, top + 8, x + 16, top - 6, x + 22, top - 12);
      c.fillStyle = '#3a2c24'; ell(c, x, top + 14, 15, 11);
      for (i = 0; i < n; i++) {
        c.fillStyle = i % 2 ? '#4a3a30' : '#3f2f28'; c.fillRect(x - 16, top + 22 + i * step, 32, step - 1.5);
        c.fillStyle = '#e8c82c'; ell(c, x - 12, top + 30 + i * step, 2.4, 2.4); ell(c, x + 12, top + 30 + i * step, 2.4, 2.4);
      }
      c.fillStyle = '#3f2f28'; ell(c, x, top + 22 + n * step, 13, 7);
      c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(x - 6, top + 22, 4, n * step);
    },
    snail: function (c, x, y) {
      /* from the side: a soft foot, tentacles with eyes, a coiled shell */
      c.fillStyle = 'rgba(200,210,220,0.5)'; ell(c, x + 4, y + 60, 104, 8);
      c.fillStyle = '#c9b48e';
      c.beginPath(); c.moveTo(x - 100, y + 58); c.quadraticCurveTo(x - 96, y + 26, x - 70, y + 20); c.lineTo(x + 60, y + 30);
      c.quadraticCurveTo(x + 104, y + 40, x + 110, y + 58); c.closePath(); c.fill();
      c.strokeStyle = '#b09a74'; c.lineWidth = 4; c.lineCap = 'round';
      line(c, x - 82, y + 24, x - 96, y - 20); line(c, x - 70, y + 22, x - 74, y - 26);
      c.fillStyle = '#5a4a3a'; ell(c, x - 96, y - 22, 5, 5); ell(c, x - 74, y - 28, 5, 5);
      c.fillStyle = '#b4864a'; ell(c, x + 16, y - 10, 62, 56);
      c.strokeStyle = '#7a5730'; c.lineWidth = 5;
      c.beginPath(); for (var a = 0; a < 3.4 * TAU; a += 0.1) { var r = 56 - a * 2.5; c.lineTo(x + 16 + Math.cos(a) * r, y - 10 + Math.sin(a) * r * 0.92); } c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.22)'; ell(c, x - 8, y - 40, 16, 8, -0.5);
    },
    slug: function (c, x, y) {
      /* from the side: a long soft body, a saddle over its back, tentacles, no shell to see */
      c.fillStyle = 'rgba(200,210,220,0.5)'; ell(c, x, y + 46, 118, 8);
      c.fillStyle = '#bfb4a5';
      c.beginPath(); c.moveTo(x - 110, y + 44); c.quadraticCurveTo(x - 108, y + 2, x - 74, y - 6);
      c.quadraticCurveTo(x + 40, y - 30, x + 120, y + 40); c.lineTo(x + 124, y + 46); c.closePath(); c.fill();
      c.fillStyle = '#a89c8a'; ell(c, x - 34, y - 4, 46, 20, -0.06);
      c.strokeStyle = '#a89c8a'; c.lineWidth = 4; c.lineCap = 'round';
      line(c, x - 96, y - 2, x - 112, y - 44); line(c, x - 82, y - 6, x - 88, y - 50);
      c.fillStyle = '#4a4238'; ell(c, x - 112, y - 46, 4.5, 4.5); ell(c, x - 88, y - 52, 4.5, 4.5);
      c.fillStyle = '#2a2a2a'; [[-50, -6, 5], [-26, -12, 6], [-10, 2, 4.5], [-54, 8, 4], [20, 0, 6], [44, 10, 5], [70, 22, 5], [36, 26, 4], [88, 34, 3.5]].forEach(function (s) { ell(c, x + s[0], y + s[1], s[2] * 1.3, s[2]); });
      c.fillStyle = '#6a5e50'; ell(c, x - 16, y + 6, 4, 3.2);
      c.fillStyle = 'rgba(255,255,255,0.2)'; ell(c, x - 40, y - 14, 20, 5, -0.1);
    },
    worm: function (c, x, y) {
      /* a long soft body made of rings, with a smooth band partway along */
      var pts = [], i, N = 60;
      for (i = 0; i <= N; i++) { var t = i / N; pts.push([x - 110 + t * 220, y + Math.sin(t * TAU * 1.2) * 34 - 10]); }
      c.lineCap = 'round'; c.strokeStyle = '#c98a8a'; c.lineWidth = 22;
      c.beginPath(); pts.forEach(function (p, k) { if (k) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke();
      c.strokeStyle = '#d8a0a0'; c.lineWidth = 8;
      c.beginPath(); pts.forEach(function (p, k) { if (k) c.lineTo(p[0], p[1] - 4); else c.moveTo(p[0], p[1] - 4); }); c.stroke();
      c.strokeStyle = '#d49090'; c.lineWidth = 24; c.lineCap = 'butt';
      c.beginPath(); for (i = 14; i <= 19; i++) { if (i === 14) c.moveTo(pts[i][0], pts[i][1]); else c.lineTo(pts[i][0], pts[i][1]); } c.stroke();
      c.strokeStyle = '#a86a6a'; c.lineWidth = 1.6;
      for (i = 1; i < N; i++) {
        if (i >= 14 && i <= 19) continue;
        var p = pts[i], q = pts[i + 1], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * 10, ny = dx / L * 10;
        line(c, p[0] + nx, p[1] + ny, p[0] - nx, p[1] - ny);
      }
    }
  };
  MK.DRAW = DRAW;
})(window.GG = window.GG || {});
