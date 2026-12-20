/* Guin's Garden - v1.105: Parts of a plant.

   A little table with a big picture of a flowering plant on a stand: the
   whole plant on one side, roots and all in a cut-away pot of soil, and a
   close-up of its flower, cut in half, on the other. Each day there are
   three jobs to find. For each one she taps the part of the plant that
   does that job: the roots, the stem, a leaf or the flower, or, in the
   close-up, a petal, an anther, the stigma or the ovary. A wrong tap says
   which part that was and what it does, and she can try again. It is a
   game about the parts of a flowering plant and what each one does.

   Every fact was checked (December 2026):
   - Oak National Academy, KS1 science, "Structure of a flowering plant":
     "The main parts of a flowering plant are roots, stem, leaves and
     flower"; "The part of a plant that anchors it in the soil is called the
     root. Roots take in water for the plant"; "The stem of a plant supports
     the leaves and flowers"; "A leaf is the part of a plant where the plant
     makes its food using the process of photosynthesis"; "A flower is the
     part of a plant that makes it able to reproduce"; a magnifying glass is
     a way to observe plants.
   - Oak National Academy, KS2 science, "The function of flowers": "In
     flowering plants, flowers hold the parts needed to produce new plants";
     "Flowers are often scented and brightly coloured to attract animals,
     such as insects and birds"; "A petal is a part of a flower which is
     often colourful and attracts insects to pollinate the flower"; the
     functions of a stem are to "support the plant" and to "transport water
     and nutrients around the plant"; plants make food for themselves inside
     their leaves; a misconception is that "the purpose of flowers is to make
     the plant look nice or to provide food for bees".
   - Oak National Academy, KS2 science, "Parts of a flowering plant and what
     they do": "An anther is a male part of a flower that produces pollen";
     "The stigma is a sticky part at the top of the female part of a
     flower"; "Seeds are formed inside the ovary of a flower"; "Pollination
     is the transfer of pollen from the anther of one flower to the stigma of
     another flower of the same species"; "Seed formation happens after
     fertilisation"; flowering plants reproduce by making seeds, which grow
     into new plants; petal: "attracting pollinators"; stigma: "catching
     pollen".

   How it is drawn is the game's own: a picture to find the parts on.

   Sparkles: 1 for each day's three jobs, 1 more when all three were found
   with the first tap, and 1 for each of seven questions answered (one a
   day, after the jobs). Saved: Save.data.parts = { days, first (days with
   every part found first time), day, got (that day's jobs: wrong taps
   before the right one), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the mirror puzzle */
  var WAIT = 1065;
  var CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_FIRST = 1, PAY_Q = 1;

  /* the parts, what each one is called and does, and where it is on the
     picture: whole plant on the left, the flower cut in half on the right */
  var PARTS = {
    roots: { name: 'the roots', does: 'They hold the plant in the soil and take in water for it.' },
    stem: { name: 'the stem', does: 'It holds up the leaves and flowers, and carries water and nutrients around the plant.' },
    leaf: { name: 'a leaf', does: 'Leaves are where the plant makes its own food, by a process called photosynthesis.' },
    flower: { name: 'the flower', does: 'Flowers are how the plant makes new plants: they hold the parts it needs to make seeds.' },
    petal: { name: 'a petal', does: 'Petals are often brightly coloured, which attracts insects to pollinate the flower.' },
    anther: { name: 'an anther', does: 'Anthers are male parts of the flower, and they make pollen.' },
    stigma: { name: 'the stigma', does: 'It is the sticky top of the female part of the flower, and it catches pollen.' },
    ovary: { name: 'the ovary', does: 'The seeds form inside it, after pollination and fertilisation.' }
  };
  /* the jobs: each asks for one part (plant: the whole plant, or the close-up) */
  var JOBS = [
    { id: 'roots', part: 'roots', plant: true, ask: 'Tap the part that takes in water from the soil and holds the plant in the ground.' },
    { id: 'stem', part: 'stem', plant: true, ask: 'Tap the part that holds up the leaves and flowers, and carries water up the plant.' },
    { id: 'leaf', part: 'leaf', plant: true, ask: 'Tap the part where the plant makes its own food.' },
    { id: 'flower', part: 'flower', plant: true, ask: 'Tap the part on the whole plant that lets it make new plants.' },
    { id: 'petal', part: 'petal', plant: false, ask: 'In the close-up, tap a part whose bright colour helps insects find the flower.' },
    { id: 'anther', part: 'anther', plant: false, ask: 'In the close-up, tap a part that makes pollen.' },
    { id: 'stigma', part: 'stigma', plant: false, ask: 'In the close-up, tap the sticky part that catches pollen.' },
    { id: 'ovary', part: 'ovary', plant: false, ask: 'In the close-up, tap the part where the seeds form.' }
  ];

  var QS = [
    { id: 'main', q: 'What are the main parts of a flowering plant?',
      opts: ['Roots, stem, leaves and flowers', 'Roots, wings and a shell', 'Just leaves'], right: 0,
      why: 'The main parts of a flowering plant are the roots, the stem, the leaves and the flowers.' },
    { id: 'roots', q: 'What do roots do?',
      opts: ['Hold the plant in the soil and take in water', 'Make the plant\u2019s seeds', 'Attract insects'], right: 0,
      why: 'Roots anchor a plant in the soil, and they take in water for it.' },
    { id: 'food', q: 'Where does a plant make its food?',
      opts: ['In its leaves', 'In its roots', 'In its petals'], right: 0,
      why: 'Leaves are where a plant makes its food, by a process called photosynthesis.' },
    { id: 'pollen', q: 'What is pollination?',
      opts: ['Pollen going from an anther to a stigma', 'Water going up the stem', 'Leaves falling in autumn'], right: 0,
      why: 'Pollination is when pollen from the anther of one flower gets to the stigma of another flower of the same kind.' },
    { id: 'colour', q: 'Why are petals often brightly coloured?',
      opts: ['To attract insects to pollinate the flower', 'To keep the plant warm', 'To soak up the rain'], right: 0,
      why: 'Bright petals, and scent, attract animals such as insects and birds, which pollinate the flower.' },
    { id: 'seeds', q: 'Where do a flower\u2019s seeds form?',
      opts: ['In the ovary', 'In the anther', 'In the roots'], right: 0,
      why: 'Seeds form inside the ovary of a flower, after pollination and fertilisation.' },
    { id: 'job', q: 'What is the main job of a flower?',
      opts: ['To let the plant make new plants', 'Only to look nice', 'To feed the bees'], right: 0,
      why: 'Flowers are how a plant reproduces: they hold the parts it needs to make seeds, which grow into new plants.' }
  ];

  GG.PARTS_FACTS = [
    'The main parts of a flowering plant are the roots, the stem, the leaves and the flowers.',
    'Roots anchor a plant in the soil, and take in water for it.',
    'The stem supports the leaves and flowers, and carries water and nutrients around the plant.',
    'Leaves are where a plant makes its own food, by a process called photosynthesis.',
    'Flowers are how a plant reproduces: they hold the parts it needs to make seeds, which grow into new plants.',
    'Petals are often brightly coloured, and flowers are often scented, to attract animals such as insects and birds to pollinate them.',
    'Pollination is when pollen from the anther of one flower gets to the sticky stigma of another flower of the same kind. After that, seeds can form in the ovary.',
    'Flowers are not there just to look nice or to feed bees: they are how the plant makes new plants.',
    'Try it with a grown-up: look closely at a flower with a magnifying glass. Can you find its petals, and the anthers with their pollen?'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function jobOf(id) { for (var i = 0; i < JOBS.length; i++) if (JOBS[i].id === id) return JOBS[i]; return null; }
  /* today's three, with at least one on the whole plant and one in the close-up */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('parts-order', JOBS.length) : [0, 4, 2, 6, 1, 5, 3, 7];
    var a = o.slice(0, 3).map(function (k) { return JOBS[k]; }), i;
    if (a[0].plant === a[1].plant && a[1].plant === a[2].plant) {
      for (i = 3; i < o.length; i++) if (JOBS[o[i]].plant !== a[0].plant) { a[2] = JOBS[o[i]]; break; }
    }
    return a;
  }
  /* where each part is on the card (for the taps): ellipses [x, y, rx, ry, slant] */
  var AT = {
    anther: [[392, 138, 12, 8, 0], [488, 138, 12, 8, 0]],
    stigma: [[440, 128, 16, 9, 0]],
    ovary: [[440, 252, 28, 24, 0]],
    petal: [[362, 196, 56, 26, -0.55], [518, 196, 56, 26, 0.55], [404, 104, 16, 22, -0.3], [476, 104, 16, 22, 0.3]],
    flower: [[156, 92, 40, 36, 0]],
    leaf: [[108, 226, 42, 15, -0.45], [204, 196, 42, 15, 0.45], [116, 168, 30, 11, -0.5]],
    stem: [[156, 205, 10, 80, 0]],
    roots: [[156, 338, 92, 48, 0]]
  };
  /* the order the taps are tried in: small parts first */
  var TRY = ['anther', 'stigma', 'ovary', 'petal', 'flower', 'leaf', 'stem', 'roots'];
  function inEll(e, x, y) {
    var dx = x - e[0], dy = y - e[1], ca = Math.cos(-e[4]), sa = Math.sin(-e[4]);
    var u = dx * ca - dy * sa, w = dx * sa + dy * ca;
    return (u * u) / (e[2] * e[2]) + (w * w) / (e[3] * e[3]) <= 1;
  }
  /* which part is at (x, y) on the card, if any */
  function partAt(x, y) {
    for (var i = 0; i < TRY.length; i++) { var L = AT[TRY[i]]; for (var j = 0; j < L.length; j++) if (inEll(L[j], x, y)) return TRY[i]; }
    return null;
  }

  /* ------------------------------------------------------------------ */
  var PT = GG.Parts = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, parts: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    PARTS: PARTS, JOBS: JOBS, QS: QS, AT: AT,
    order: order, partAt: partAt, jobOf: jobOf,
    data: function () {
      var d = GG.Save.data;
      if (!d.parts || typeof d.parts !== 'object') d.parts = {};
      var s = d.parts;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.first >= 0)) s.first = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextJob: function () { var G = this.got(), O = order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 34, 300, 1180, 2, true, true); },
    at: function (x, y) {
      var s = this.spot();
      return s && x > s.x - 28 && x < s.x + 28 && y > s.y - 44 && y < s.y + 10 ? s : null;
    },
    labelOf: function () { return ['TRY', 'plant parts']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the plant parts game' : 'Tap to look at today\u2019s plant parts';
    },
    /* a little table with a picture of a flowering plant on a stand, painted once */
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
        /* the picture on its stand: a plant with roots, and a big flower */
        c.fillStyle = '#6e4e30'; c.fillRect(-1, -20, 2, 7);
        c.fillStyle = '#f6f2e4'; c.fillRect(-16, -42, 32, 23);
        c.fillStyle = '#8a6a48'; c.fillRect(-15, -27, 14, 7);
        c.strokeStyle = '#4a7a2a'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(-8, -27); c.lineTo(-8, -37); c.stroke();
        c.strokeStyle = '#e8d8b0'; c.lineWidth = 0.6; c.beginPath(); c.moveTo(-8, -27); c.lineTo(-11, -22); c.moveTo(-8, -27); c.lineTo(-5, -22); c.stroke();
        c.fillStyle = '#5aa04a'; ell(c, -10.5, -31, 2.6, 1, -0.5); ell(c, -5.5, -33, 2.6, 1, 0.5);
        c.fillStyle = '#e8608a'; ell(c, -8, -38, 2.6, 2.4);
        c.fillStyle = '#e8608a'; ell(c, 4, -33, 6, 3, -0.5); ell(c, 12, -33, 6, 3, 0.5);
        c.fillStyle = '#7ab44a'; ell(c, 8, -29, 2.6, 2.2);
        c.fillStyle = '#f0c030'; ell(c, 5, -38, 1.3, 1); ell(c, 11, -38, 1.3, 1);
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
      this.v = { stage: this.doneToday() ? 'done' : 'play', J: null, wrong: 0, miss: null, said: null, asked: null, qwrong: {}, flash: 0 };
      if (this.v.stage === 'play') this.begin();
      this.render();
      GG.UI.open('screen-parts');
      var body = document.querySelector('#screen-parts .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    /* nothing on the card is moving, except for a moment after a part is found */
    still: function () { return !(this.v.flash && Date.now() - this.v.flash < 1200); },

    /* ---------- what she does ---------- */
    begin: function () {
      var v = this.v, J = this.nextJob();
      if (!v || !J) return;
      v.J = J; v.wrong = 0; v.miss = null; v.stage = 'play'; v.flash = 0;
    },
    /* a tap on the picture */
    tapAt: function (x, y) {
      var v = this.v, J = v && v.J;
      if (!v || v.stage !== 'play' || !J || !this.canStart()) return;
      var p = partAt(x, y);
      if (!p) return;
      if (p === J.part) { this.found(); return; }
      v.wrong++; v.miss = p;
      if (GG.Sfx.click) GG.Sfx.click();
      this.say('That is ' + PARTS[p].name + '. ' + PARTS[p].does + ' Try again: ' + J.ask.charAt(0).toLowerCase() + J.ask.slice(1));
      this.draw();
    },
    found: function () {
      var v = this.v, J = v.J, D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[J.id] = v.wrong;
      GG.Save.save();
      v.stage = 'found'; v.flash = Date.now(); v.miss = null;
      if (GG.Sfx.coin) GG.Sfx.coin();
      var P = PARTS[J.part];
      v.said = 'Yes, ' + P.name + '! ' + P.does;
      if (!this.nextJob()) this.finish();
      this.render(true);
      this.draw();
    },
    next: function () {
      var v = this.v;
      if (!v || v.stage !== 'found' || !this.nextJob()) return;
      if (GG.Sfx.click) GG.Sfx.click();
      this.begin(); v.said = null;
      this.render();
      this.draw();
    },
    finish: function () {
      var v = this.v, D = this.data(), G = this.got();
      if (this.doneToday()) return;
      var all = order().every(function (J) { return G[J.id] === 0; }), pay = PAY_DAY + (all ? PAY_FIRST : 0);
      D.days++; D.day = day();
      if (all) D.first++;
      GG.Save.data.sparkles += pay;
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done';
      v.said = (v.said ? v.said + ' ' : '') + 'That is all three jobs' + (all ? ', every one found with the first tap' : '') + '. \u2726 +' + pay + '.';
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
      var G0 = this.got(), n = v.J ? order().filter(function (J) { return J.id in G0; }).length + (v.stage === 'play' ? 1 : 0) : 0;
      if (v.stage === 'play') this.say((n === 1 ? 'Here is a flowering plant, with a close-up of its flower cut in half. ' : '') + 'Job ' + n + ' of 3. ' + v.J.ask);
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'done' && v.asked ? ' And a question about plants:' : ''));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about plants:' : 'Those were today\u2019s jobs. Come back tomorrow for three more.');
      this.renderButtons();
      var note = GG.$('pt-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of jobs: ' + D.days + '. Days with every part found first time: ' + D.first + '. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('pt-facts');
      if (fl && !fl.children.length) GG.PARTS_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('pt-guess'), pick = GG.$('pt-pick'), acts = GG.$('pt-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var nxt = v.stage === 'found' && this.nextJob();
        gs.classList.toggle('hidden', !nxt);
        if (nxt) add(gs, 'Next job', 'primary wide', function () { self.next(); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('parts-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.qwrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.qwrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-parts'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('pt-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* the board the picture is on */
      c.fillStyle = '#f6f0dc'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(160,130,80,0.12)'; for (i = 0; i < CW; i += 24) c.fillRect(i, 0, 1, CH);
      c.strokeStyle = '#c8b48a'; c.lineWidth = 2; c.beginPath(); c.moveTo(300, 24); c.lineTo(300, CH - 24); c.stroke();
      plant(c);
      closeUp(c);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '800 13px Nunito, sans-serif'; c.fillStyle = '#6a5030';
      c.fillText('The whole plant', 156, 20); c.fillText('Its flower, cut in half', 440, 20);
      /* the part just found glows; one tapped wrongly is shown and named */
      var J = v.J, glow = (v.stage === 'found' || v.stage === 'done') && J ? J.part : null;
      if (glow) mark(c, glow, 'rgba(255,200,40,' + (0.55 + 0.35 * Math.max(0, 1 - (now - v.flash) / 1200)).toFixed(2) + ')', PARTS[glow].name);
      if (v.stage === 'play' && v.miss) mark(c, v.miss, 'rgba(200,90,60,0.5)', PARTS[v.miss].name);
      /* once the day's jobs are done, every part has its name on */
      if (v.stage === 'done') TRY.forEach(function (p) { if (p !== glow) mark(c, p, 'rgba(90,140,200,0.35)', PARTS[p].name); });
      /* the three jobs along the bottom, with a tick once found */
      var G2 = this.got(), O2 = order();
      c.font = '800 12px Nunito, sans-serif';
      for (i = 0; i < O2.length; i++) {
        var J2 = O2[i], tx = 160 + i * 140, done = J2.id in G2;
        c.fillStyle = J2 === J && v.stage === 'play' ? 'rgba(240,176,48,0.55)' : 'rgba(255,255,255,0.85)';
        c.fillRect(tx - 64, 376, 128, 20);
        c.fillStyle = '#4a3a28'; c.fillText('Job ' + (i + 1), done ? tx - 8 : tx, 386);
        if (done) { c.fillStyle = '#4a9a3a'; c.fillText('\u2713', tx + 40, 386); }
      }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, cv = GG.$('pt-stage');
      document.querySelectorAll('[data-close="screen-parts"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
      if (cv) cv.addEventListener('click', function (e) {
        var r = cv.getBoundingClientRect();
        if (!r.width || !r.height) return;
        self.tapAt((e.clientX - r.left) * CW / r.width, (e.clientY - r.top) * CH / r.height);
      });
    },
    init: function () { this.bind(); }
  };
  GG.tableBase(PT, { key: 'parts', pre: 'pt', hint: 'Near here there is a big picture of a flowering plant. Can you find the part that does each job?', wait: WAIT, qs: QS, cw: CW, ch: CH });

  /* the whole plant: soil in a cut-away pot, roots, stem, leaves, a flower */
  function plant(c) {
    var i;
    /* the soil, cut away to show the roots */
    c.fillStyle = '#9a7048'; c.fillRect(64, 292, 184, 92);
    c.fillStyle = '#86603c'; for (i = 0; i < 18; i++) ell(c, 72 + (i * 37) % 170, 300 + (i * 23) % 78, 3, 2);
    c.fillStyle = '#6a9a3a'; c.fillRect(60, 286, 192, 8);
    c.strokeStyle = '#efe0bc'; c.lineCap = 'round';
    [[0, 0, -40, 40, -70, 70], [0, 0, 30, 46, 60, 72], [0, 0, -6, 50, -10, 86], [-20, 22, -46, 30, -60, 44], [16, 26, 40, 30, 70, 40], [-6, 44, -22, 60, -30, 78], [6, 40, 20, 60, 26, 80]].forEach(function (r, k) {
      c.lineWidth = k < 3 ? 4 : 2.2;
      c.beginPath(); c.moveTo(156 + r[0], 294 + r[1]); c.quadraticCurveTo(156 + r[2], 294 + r[3], 156 + r[4], 294 + r[5]); c.stroke();
    });
    /* the stem */
    c.strokeStyle = '#4a8a2a'; c.lineWidth = 8; c.beginPath(); c.moveTo(156, 292); c.quadraticCurveTo(150, 200, 156, 120); c.stroke();
    /* the leaves */
    [[108, 226, -0.45, 42, 15], [204, 196, 0.45, 42, 15], [116, 168, -0.5, 30, 11]].forEach(function (L) {
      c.fillStyle = '#5aa04a'; ell(c, L[0], L[1], L[3], L[4], L[2]);
      c.strokeStyle = '#3a7a2a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(L[0] - Math.cos(L[2]) * L[3] * 0.9, L[1] - Math.sin(L[2]) * L[3] * 0.9); c.lineTo(L[0] + Math.cos(L[2]) * L[3] * 0.9, L[1] + Math.sin(L[2]) * L[3] * 0.9); c.stroke();
    });
    /* the flower */
    for (i = 0; i < 6; i++) { var a = i * TAU / 6; c.fillStyle = '#e8608a'; ell(c, 156 + Math.cos(a) * 20, 92 + Math.sin(a) * 18, 16, 10, a); }
    c.fillStyle = '#f0c030'; ell(c, 156, 92, 10, 9);
  }
  /* the flower, cut in half: petals, the anthers on their stalks, and the
     female part in the middle, with the stigma on top and the ovary below */
  function closeUp(c) {
    /* the back petals, then the front ones */
    c.fillStyle = '#d84c78'; ell(c, 398, 132, 22, 48, -0.3); ell(c, 482, 132, 22, 48, 0.3);
    c.fillStyle = '#e8608a'; ell(c, 362, 196, 56, 26, -0.55); ell(c, 518, 196, 56, 26, 0.55);
    c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, 352, 192, 30, 8, -0.55); ell(c, 528, 192, 30, 8, 0.55);
    /* the stalk below and the green cup that holds it all */
    c.fillStyle = '#4a8a2a'; c.fillRect(434, 270, 12, 100);
    c.fillStyle = '#6aaa3a'; ell(c, 440, 272, 40, 14);
    /* the anthers, on their thin stalks */
    c.strokeStyle = '#d8c070'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(428, 262); c.quadraticCurveTo(404, 200, 392, 146); c.moveTo(452, 262); c.quadraticCurveTo(476, 200, 488, 146); c.stroke();
    c.fillStyle = '#e8a020'; ell(c, 392, 138, 12, 8); ell(c, 488, 138, 12, 8);
    c.fillStyle = '#f8d040'; for (var i = 0; i < 6; i++) { ell(c, 386 + (i % 3) * 5, 134 + (i > 2 ? 6 : 0), 1.6, 1.6); ell(c, 482 + (i % 3) * 5, 134 + (i > 2 ? 6 : 0), 1.6, 1.6); }
    /* the female part: the ovary, the thin style and the sticky stigma */
    c.fillStyle = '#9acb5a'; ell(c, 440, 252, 28, 24);
    c.fillStyle = '#f4f0dc'; ell(c, 432, 250, 5, 6); ell(c, 446, 254, 5, 6); ell(c, 440, 242, 4, 5);
    c.fillStyle = '#8abb4a'; c.fillRect(437, 136, 6, 96);
    c.fillStyle = '#c8d850'; ell(c, 440, 128, 16, 9);
    c.fillStyle = 'rgba(255,255,255,0.45)'; ell(c, 436, 125, 6, 2.5);
  }
  /* an outline round a part, and its name beside it */
  function mark(c, p, col, name) {
    var L = AT[p], e = L[0];
    c.strokeStyle = col; c.lineWidth = 4;
    L.forEach(function (q) { c.beginPath(); c.ellipse(q[0], q[1], q[2] + 3, q[3] + 3, q[4], 0, TAU); c.stroke(); });
    var tx = e[0], ty = e[1] - e[3] - 14;
    if (p === 'roots') ty = e[1] + 4;
    else if (p === 'stem') { tx = e[0] + 54; ty = e[1] + 30; }
    else if (p === 'ovary') { tx = e[0] + 66; ty = e[1] + 16; }
    else if (p === 'stigma') ty = e[1] - 24;
    else if (p === 'anther') { tx = e[0] - 62; ty = e[1]; }
    c.font = '800 12px Nunito, sans-serif';
    var w = c.measureText(name).width + 12;
    c.fillStyle = 'rgba(255,255,255,0.9)'; c.fillRect(tx - w / 2, ty - 9, w, 18);
    c.fillStyle = '#4a3a28'; c.fillText(name, tx, ty);
  }
  void PT;
})(window.GG = window.GG || {});
