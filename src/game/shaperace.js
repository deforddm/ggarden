/* Guin's Garden - v1.108: The shape race.

   A little table with two tall jars of water side by side, and lumps of
   modelling clay. Each lump is the same amount of clay, so they all weigh
   the same, but each is a different shape: a round ball, a pointed
   torpedo, a flat pancake, or a pancake folded in half. Each day there are
   three races, one pair of shapes in each, dropped into the two jars at
   the same moment. Before each race she says which will reach the bottom
   first, or whether they will get there together, then lets go and sees.
   It is all about water resistance.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Water resistance: do and review":
     "Water resistance is a type of friction force which acts between water
     and the surface of an object"; water resistance acts on "the surface";
     "Greater surface area on a moving object can increase water
     resistance"; a common misconception is that "All objects experience the
     same amount of water resistance, regardless of their size or shape";
     a submarine moving through the sea is an example of water resistance.
   - Oak National Academy, KS3 science, "Streamlining": "When an object
     moves through a liquid or a gas (a fluid), a drag force acts on it as it
     pushes particles out of its way"; "The drag force on an object moving
     through water is called water resistance"; "The drag force on an object
     moving through air is called air resistance"; "A streamlined object is
     shaped to reduce the drag forces acting on it"; "Streamlining reduces
     drag"; "The drag force on an object moving through a fluid (liquid or
     gas) increases with speed".

   How the lumps fall is a model of what those lessons describe, the
   game's own: the same weight each, and the more water a shape has to
   push out of its way, the slower it falls (the torpedo fastest, then the
   ball, then the folded pancake, and the flat pancake, wobbling, slowest).
   Its times are not measured ones.

   Sparkles: 1 for each day's three races, 1 more when all three guesses
   were right, and 1 for each of seven questions answered (one a day, after
   the races). Saved: Save.data.shaperace = { days, right (days with all
   three right), best, day, got (that day's guesses), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the minibeast key */
  var WAIT = 1125;
  var CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_GUESS = 1, PAY_Q = 1;

  /* the shapes: what each is called, and how long it takes to fall to the bottom (seconds) */
  var SHAPES = {
    torpedo: { name: 'the torpedo', fall: 1.7 },
    ball: { name: 'the ball', fall: 2.2 },
    folded: { name: 'the folded pancake', fall: 2.9 },
    pancake: { name: 'the flat pancake', fall: 3.8 }
  };
  /* the races: the shape in the left jar and the right jar, and what it shows */
  var RACES = [
    { id: 'ball_torpedo', name: 'Ball and torpedo', L: 'ball', R: 'torpedo',
      says: 'The torpedo gets there first. Its pointed, streamlined shape pushes less water out of its way, so there is less water resistance on it.' },
    { id: 'torpedo_pancake', name: 'Torpedo and pancake', L: 'torpedo', R: 'pancake',
      says: 'The torpedo gets there first, and the pancake wobbles down slowly. The flat pancake has a big surface pushing on the water, so there is much more water resistance on it.' },
    { id: 'pancake_ball', name: 'Pancake and ball', L: 'pancake', R: 'ball',
      says: 'The ball gets there first. The same clay squashed flat has a much bigger surface to push against the water, and a greater surface area means more water resistance.' },
    { id: 'folded_pancake', name: 'Folded and flat', L: 'folded', R: 'pancake',
      says: 'The folded pancake gets there first. Folded in half, it has a smaller surface pushing on the water than when it is flat, so there is less water resistance on it.' }
  ];

  var QS = [
    { id: 'what', q: 'What is water resistance?',
      opts: ['A force that slows things moving through water', 'A kind of magnet under the water', 'How heavy the water is'], right: 0,
      why: 'Water resistance is a kind of friction between the water and the surface of something moving through it, and it slows it down.' },
    { id: 'where', q: 'Which part of a moving thing does water resistance act on?',
      opts: ['Its surface', 'Only the middle of it', 'Its colour'], right: 0,
      why: 'Water resistance acts on the surface of the thing that is moving through the water.' },
    { id: 'area', q: 'Which has more water resistance on it?',
      opts: ['A big flat surface moving through the water', 'A small surface moving through the water', 'They always have the same'], right: 0,
      why: 'A greater surface area on a moving thing can increase water resistance.' },
    { id: 'stream', q: 'What does streamlined mean?',
      opts: ['Shaped to move through water or air more easily', 'Painted with long stripes', 'Very heavy'], right: 0,
      why: 'A streamlined thing is shaped to reduce the drag on it, so it moves through water or air more easily.' },
    { id: 'air', q: 'What is the drag on something moving through air called?',
      opts: ['Air resistance', 'Water resistance', 'Gravity'], right: 0,
      why: 'The drag on something moving through air is called air resistance, and through water it is called water resistance.' },
    { id: 'speed', q: 'What happens to the drag on something as it moves faster?',
      opts: ['It gets bigger', 'It gets smaller', 'It stays just the same'], right: 0,
      why: 'The drag on something moving through a liquid or a gas gets bigger as it moves faster.' },
    { id: 'same', q: 'Does everything moving through water have the same water resistance on it?',
      opts: ['No, its size and shape make a difference', 'Yes, always the same', 'Only things that float have any'], right: 0,
      why: 'It is a mistake to think everything has the same water resistance: the size and shape of a thing make a difference.' }
  ];

  GG.SHAPE_FACTS = [
    'Water resistance is a force that slows things down as they move through water. It acts between the water and the surface of the moving thing.',
    'Drag is the force on something moving through a liquid or a gas, as it pushes them out of its way. In water it is called water resistance, and in air, air resistance.',
    'A greater surface area on a moving thing can increase water resistance, so a flat shape falls through water more slowly than a ball of the same clay.',
    'A streamlined shape is one made to reduce the drag on it, so it moves through water or air more easily.',
    'The faster something moves through water or air, the bigger the drag on it.',
    'Not everything has the same water resistance on it: its size and shape make a difference. A submarine moving through the sea has water resistance on it too.',
    'Try it with a grown-up: make two lumps of modelling clay the same size, roll one into a ball and squash the other flat, and drop them together into two tall jars of water. Which reaches the bottom first?'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function raceOf(id) { for (var i = 0; i < RACES.length; i++) if (RACES[i].id === id) return RACES[i]; return null; }
  /* today's three, out of the four */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('shaperace-order', RACES.length) : [0, 1, 2, 3];
    return o.slice(0, 3).map(function (k) { return RACES[k]; });
  }
  /* which wins: 'L', 'R' (never both together: the shapes always differ) */
  function winner(R) { return SHAPES[R.L].fall < SHAPES[R.R].fall ? 'L' : 'R'; }
  /* what she can say about a race */
  function guesses(R) {
    return [['L', cap(SHAPES[R.L].name) + ' first'], ['R', cap(SHAPES[R.R].name) + ' first'], ['same', 'Both at the same time']];
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* the jars on the card: their middles, the water's top and the bottom */
  var JL = 190, JR = 410, TOP = 78, BOT = 322, JW = 46;
  /* the race lasts as long as the slower one takes, and a little more; then it holds */
  var HOLD = 2.4;
  function runTime(R) { return Math.max(SHAPES[R.L].fall, SHAPES[R.R].fall) + 0.5; }
  /* where a lump is t seconds after she lets go: [y, sway, tilt] (y of its middle) */
  function lumpAt(shape, t) {
    var S = SHAPES[shape], f = Math.max(0, Math.min(1, t / S.fall));
    /* it speeds up for the first moment, then falls at a steady speed */
    var k = f < 0.12 ? (f * f) / 0.24 : 0.06 + (f - 0.12) * (0.94 / 0.88);
    var y = TOP - 26 + (BOT - 14 - (TOP - 26)) * Math.min(1, k);
    var wob = shape === 'pancake' && f > 0.1 && f < 1 ? Math.sin(t * 5.2) : 0;
    return [y, wob * 7, wob * 0.35];
  }

  /* ------------------------------------------------------------------ */
  var SR = GG.ShapeRace = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, shaperace: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    SHAPES: SHAPES, RACES: RACES, QS: QS, HOLD: HOLD,
    order: order, winner: winner, guesses: guesses, lumpAt: lumpAt, runTime: runTime,
    data: function () {
      var d = GG.Save.data;
      if (!d.shaperace || typeof d.shaperace !== 'object') d.shaperace = {};
      var s = d.shaperace;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextRace: function () { var G = this.got(), O = order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
    score: function (G) { var n = 0, O = order(); for (var i = 0; i < O.length; i++) if (G[O[i].id] === winner(O[i])) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 36, 300, -1180, 2, true, true); },
    at: function (x, y) {
      var s = this.spot();
      return s && x > s.x - 28 && x < s.x + 28 && y > s.y - 44 && y < s.y + 10 ? s : null;
    },
    labelOf: function () { return ['RACE', 'shape race']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the shape race' : 'Tap to look at today\u2019s shape races';
    },

    /* ---------- in the world ---------- */
    /* a little table with two tall jars of water and a lump of clay, painted once */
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
        /* two tall jars of water */
        [-9, 5].forEach(function (x) {
          c.fillStyle = 'rgba(200,230,245,0.55)'; c.fillRect(x - 4, -40, 8, 26);
          c.fillStyle = 'rgba(120,180,220,0.55)'; c.fillRect(x - 4, -34, 8, 20);
          c.strokeStyle = 'rgba(110,140,160,0.9)'; c.lineWidth = 0.7; c.strokeRect(x - 4, -40, 8, 26);
        });
        /* a lump on its way down in each, and a ball of clay on the table */
        c.fillStyle = '#e06a4a'; ell(c, -9, -24, 2, 2);
        c.fillStyle = '#e06a4a'; ell(c, 5, -30, 3, 1);
        c.fillStyle = '#4a9ad0'; ell(c, 15, -16, 2.4, 2);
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
      this.v = { stage: this.doneToday() ? 'done' : 'guess', run: null, runT0: 0, last: null, said: null, asked: null, wrong: {} };
      this.render();
      GG.UI.open('screen-shaperace');
      var body = document.querySelector('#screen-shaperace .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    /* nothing on the card is moving: no race on (when one ends, the picture holds how it ended) */
    still: function () { return this.v.stage !== 'run'; },

    /* ---------- what she does ---------- */
    guess: function (id) {
      var v = this.v, R = this.nextRace();
      if (!v || v.stage !== 'guess' || !R || ['L', 'R', 'same'].indexOf(id) < 0 || !this.canStart()) return;
      var D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[R.id] = id;
      GG.Save.save();
      v.stage = 'run'; v.run = R; v.runT0 = Date.now(); v.last = R.id; v.told = false;
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    /* the race has just ended: say how it went, while the picture holds the end */
    tell: function () {
      var v = this.v, R = v && v.run;
      if (!v || !R || v.told) return;
      v.told = true;
      var said = this.got()[R.id], right = said === winner(R);
      v.said = (right ? 'Just as you said! ' : (said === 'same' ? 'Not together: one is faster. ' : 'Not what you said. ')) + R.says;
      this.say(v.said);
    },
    /* a moment later: on to the next race, or the end */
    finished: function () {
      var v = this.v, R = v && v.run;
      if (!v || v.stage !== 'run' || !R) return;
      this.tell();
      v.run = null;
      if (!this.nextRace()) this.finish();
      else v.stage = 'guess';
      this.render(true);
    },
    finish: function () {
      var v = this.v, D = this.data(), G = this.got();
      if (this.doneToday()) return;
      var n = this.score(G), all = n === 3, pay = PAY_DAY + (all ? PAY_GUESS : 0);
      D.days++; D.day = day();
      if (all) D.right++;
      if (n > D.best) D.best = n;
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done';
      v.said = (v.said ? v.said + ' ' : '') + 'That is all three races. You said ' + n + ' of 3 right. \u2726 +' + pay + '.';
    },
    answer: function (k) {
      var v = this.v, Q = v && v.asked;
      if (!v || !Q) return;
      var D = this.data();
      if (k !== Q.right) {
        v.wrong[k] = 1;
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
      v.asked = null; v.wrong = {};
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
      var R = this.nextRace(), G0 = this.got(), n = R ? order().filter(function (T) { return T.id in G0; }).length + 1 : 0;
      var ask = R ? (n === 1 ? ' Every lump is the same amount of modelling clay, so they all weigh the same: only their shapes are different.' : '') +
        ' Race ' + n + ' of 3: ' + SHAPES[R.L].name + ' in the left jar, and ' + SHAPES[R.R].name + ' in the right. Which will reach the bottom first?' : '';
      if (v.stage === 'run') this.say('Let go! Down they go\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about water resistance:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about water resistance:' : 'Those were today\u2019s races. Come back tomorrow to race again.');
      this.renderButtons();
      var note = GG.$('sr-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of races: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('sr-facts');
      if (fl && !fl.children.length) GG.SHAPE_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('sr-guess'), pick = GG.$('sr-pick'), acts = GG.$('sr-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var R = v.stage === 'guess' && this.nextRace();
        gs.classList.toggle('hidden', !R);
        if (R) guesses(R).forEach(function (G) { add(gs, G[1], '', function () { self.guess(G[0]); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('shaperace-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-shaperace'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('sr-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the wall behind and the table top */
      c.fillStyle = '#f1ead8'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(160,130,80,0.10)'; for (i = 0; i < CW; i += 24) c.fillRect(i, 0, 1, CH);
      c.fillStyle = '#c49a68'; c.fillRect(0, BOT + 14, CW, CH - BOT - 14);
      c.fillStyle = '#a87c50'; c.fillRect(0, BOT + 14, CW, 4);
      /* which race is on show: the one running, else the next, else the last one done */
      var R = v.run || (v.stage === 'guess' ? this.nextRace() : null), running = v.stage === 'run' && v.run, t = -1;
      if (!R && v.last) R = raceOf(v.last);
      if (!R) R = order()[0];
      var RT = runTime(R);
      if (running) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RT);
        if (el >= RT) this.tell();
        if (el >= RT + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === R.id && v.runT0) t = RT;
      var fresh = t < 0, ended = !fresh && t >= RT;
      /* the two jars, with a ruler between them */
      [[JL, R.L], [JR, R.R]].forEach(function (J) {
        var x = J[0];
        c.fillStyle = 'rgba(225,240,248,0.9)'; c.fillRect(x - JW, TOP - 34, JW * 2, BOT - TOP + 48);
        c.fillStyle = 'rgba(120,180,225,0.55)'; c.fillRect(x - JW, TOP, JW * 2, BOT - TOP + 14);
        c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x - JW + 6, TOP - 30, 7, BOT - TOP + 40);
        c.strokeStyle = 'rgba(90,120,140,0.9)'; c.lineWidth = 3; c.strokeRect(x - JW, TOP - 34, JW * 2, BOT - TOP + 48);
        c.fillStyle = 'rgba(90,150,200,0.7)'; c.fillRect(x - JW, TOP - 1, JW * 2, 3);
        /* the lump, held over the water until she lets go */
        var P = lumpAt(J[1], fresh ? 0 : t);
        drawLump(c, J[1], x + P[1], fresh ? TOP - 26 : P[0], P[2]);
        /* a little flag on the one that got there first, once the race is over */
        if (ended && winner(R) === (x === JL ? 'L' : 'R')) {
          c.strokeStyle = '#6a5a44'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + JW + 10, BOT + 12); c.lineTo(x + JW + 10, BOT - 24); c.stroke();
          c.fillStyle = '#f2c230'; c.beginPath(); c.moveTo(x + JW + 10, BOT - 24); c.lineTo(x + JW + 28, BOT - 18); c.lineTo(x + JW + 10, BOT - 12); c.closePath(); c.fill();
        }
      });
      c.fillStyle = '#f4e8b0'; c.fillRect(290, TOP, 20, BOT - TOP + 14);
      c.strokeStyle = 'rgba(110,90,50,0.8)'; c.lineWidth = 1; c.beginPath();
      for (i = 0; TOP + i <= BOT + 14; i += 12) { var hi = i % 60 === 0 ? 10 : 5; c.moveTo(290, TOP + i + 0.5); c.lineTo(290 + hi, TOP + i + 0.5); }
      c.stroke();
      /* what is in each jar, under it */
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '800 14px Nunito, sans-serif'; c.fillStyle = '#4a3a28';
      c.fillText(cap(SHAPES[R.L].name), JL, BOT + 36); c.fillText(cap(SHAPES[R.R].name), JR, BOT + 36);
      if (ended) { c.fillStyle = '#3e5a2a'; c.fillText(cap(SHAPES[winner(R) === 'L' ? R.L : R.R].name) + ' got there first', CW / 2, BOT + 60); }
      /* the three races along the top, with a tick or a cross once done */
      var G = this.got(), O = order();
      c.font = '800 12px Nunito, sans-serif';
      for (i = 0; i < O.length; i++) {
        var r2 = O[i], tx = 104 + i * 196, has = r2.id in G, done = has && !(running && r2 === v.run);
        c.fillStyle = r2 === R ? 'rgba(240,176,48,0.35)' : 'rgba(255,255,255,0.75)';
        c.fillRect(tx - 92, 6, 184, 22);
        c.fillStyle = '#4a3a28'; c.fillText(r2.name, done ? tx - 10 : tx, 17);
        if (done) { var ok = G[r2.id] === winner(r2); c.fillStyle = ok ? '#4a9a3a' : '#b0583a'; c.fillText(ok ? '\u2713' : '\u2717', tx + 78, 17); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-shaperace"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  GG.tableBase(SR, { key: 'shaperace', pre: 'sr', hint: 'Near here there are two tall jars of water and some lumps of modelling clay. Which shape will sink fastest?', wait: WAIT, qs: QS, cw: CW, ch: CH });

  /* a lump of orange modelling clay, its middle at (x, y), tipped by a */
  function drawLump(c, shape, x, y, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    c.fillStyle = '#e06a4a';
    if (shape === 'ball') { ell(c, 0, 0, 13, 13); }
    else if (shape === 'torpedo') {
      c.beginPath(); c.moveTo(0, 22); c.quadraticCurveTo(10, 4, 8, -10); c.quadraticCurveTo(6, -18, 0, -19); c.quadraticCurveTo(-6, -18, -8, -10); c.quadraticCurveTo(-10, 4, 0, 22); c.closePath(); c.fill();
    }
    else if (shape === 'pancake') { ell(c, 0, 0, 30, 5); }
    else { c.beginPath(); c.moveTo(-16, -4); c.quadraticCurveTo(0, -12, 16, -4); c.lineTo(16, 3); c.quadraticCurveTo(0, -4, -16, 3); c.closePath(); c.fill(); ell(c, 0, 2, 16, 5); }
    c.fillStyle = 'rgba(255,255,255,0.3)';
    if (shape === 'ball') ell(c, -4, -5, 4, 3); else if (shape === 'torpedo') ell(c, -3, -8, 2, 5); else ell(c, -8, -2, 8, 1.5);
    c.restore();
  }
  void SR;
})(window.GG = window.GG || {});
