/* Guin's Garden - v1.112: The gear train.

   A board on a table with gears on it, each on its own axle, their teeth
   slotted together in a row, and a handle on the first one. Each day there
   are three puzzles, out of seven: which way the last gear in the row will
   turn when she turns the handle clockwise, or how many times a gear will
   go round when she turns the first one once. She says first, then turns
   the handle and watches, with a red dot on each gear and its turns
   counted underneath.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "How gears can help us": "Gears are
     simple mechanisms or machines which are useful for turning things";
     "Gears are wheels with teeth that slot together and turn on an axle";
     "Gears can change the direction of a force" (the second turns the
     opposite way); "Gears of different sizes working together can be used
     to change the size of a force and reduce the effort required"; "A
     smaller gear will turn rapidly with less force, whereas a larger gear
     will turn more slowly with a greater force"; "A cog is a toothed
     wheel, often used in gear systems"; "An axle is a rod that goes
     through the centre of the wheel to help it move and stay in place";
     a common misconception is "Gears only exist in bicycles and cars";
     quiz: the parts on the edge of a cog are its teeth.
   - Explain that Stuff, "Gears" (Chris Woodford): "When two gears mesh
     together, the second one always turns in the opposite direction"; a
     40-tooth wheel turning once makes a 20-tooth wheel turn twice, and a
     10-tooth wheel turns four times as fast as a 40-tooth one; "If a gear
     gives you more force, it must give you less speed at the same time."

   Sparkles: 1 for each day's three puzzles, 1 more when all three answers
   were right, and 1 for each of seven questions answered (one a day, after
   the puzzles). Saved: Save.data.gears = { days, right (days with all
   three right), best, day, got (that day's answers), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the lever lift */
  var WAIT = 1245;
  var CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_RIGHT = 1;

  /* the answers she can give */
  var SAYS = { cw: 'Clockwise', acw: 'Anticlockwise', half: 'Half a turn', one: 'One turn', two: 'Two turns', four: 'Four turns' };
  /* the puzzles: the teeth on each gear in the row (the first has the handle), what she is asked, the choices and the right one */
  var PUZZLES = [
    { id: 'two', name: 'Two gears', teeth: [20, 20], ask: 'dir', opts: ['cw', 'acw'], right: 'acw',
      q: 'You turn the handle clockwise. Which way does the other gear turn?',
      says: 'Anticlockwise! When two gears mesh, the second one always turns the opposite way to the first.' },
    { id: 'three', name: 'Three in a row', teeth: [20, 10, 20], ask: 'dir', opts: ['cw', 'acw'], right: 'cw',
      q: 'You turn the handle clockwise. Which way does the last gear turn?',
      says: 'Clockwise, the same way as the first! Each gear turns the opposite way to the one before it, so the middle one goes anticlockwise, and the last one clockwise again.' },
    { id: 'four', name: 'Four in a row', teeth: [10, 20, 10, 20], ask: 'dir', opts: ['cw', 'acw'], right: 'acw',
      q: 'You turn the handle clockwise. Which way does the last gear turn?',
      says: 'Anticlockwise. Each gear turns the opposite way to the one before it: clockwise, anticlockwise, clockwise, anticlockwise.' },
    { id: 'big2', name: 'Big turns small', teeth: [40, 20], ask: 'turns', opts: ['half', 'one', 'two'], right: 'two',
      q: 'The big gear has 40 teeth and the small one has 20. Turn the big gear once. How many times does the small gear go round?',
      says: 'Twice! As the big gear turns once, all 40 of its teeth push past, and that is two whole turns of the small gear\u2019s 20 teeth. The smaller gear turns faster, but with less force.' },
    { id: 'big4', name: 'Big turns little', teeth: [40, 10], ask: 'turns', opts: ['one', 'two', 'four'], right: 'four',
      q: 'The big gear has 40 teeth and the little one has 10. Turn the big gear once. How many times does the little gear go round?',
      says: 'Four times! 40 teeth push past, and the little gear has only 10, so it goes round four times: fast, but with less force.' },
    { id: 'small', name: 'Small turns big', teeth: [20, 40], ask: 'turns', opts: ['half', 'one', 'two'], right: 'half',
      q: 'The small gear has 20 teeth and the big one has 40. Turn the small gear once. How far does the big gear go round?',
      says: 'Half a turn. 20 teeth push past, but the big gear needs 40 to go all the way round. The larger gear turns more slowly, but with a greater force.' },
    { id: 'same', name: 'The same size', teeth: [30, 30], ask: 'turns', opts: ['half', 'one', 'two'], right: 'one',
      q: 'Both gears have 30 teeth. Turn the first one once. How many times does the second go round?',
      says: 'Once, because they have the same number of teeth. It goes round as fast as the first one, but the opposite way.' }
  ];
  /* the handle goes round once in this long, then the picture holds */
  var TURN = 3.0, HOLD = 2.0;

  var QS = [
    { id: 'what', q: 'Gears are useful for what?',
      opts: ['Turning things', 'Lifting things up a rope', 'Keeping things cold'], right: 0,
      why: 'Gears are simple machines that are useful for turning things.' },
    { id: 'axle', q: 'What is the rod through the middle of a gear, that holds it in place?',
      opts: ['An axle', 'A pivot', 'A tooth'], right: 0,
      why: 'An axle is a rod through the centre of a wheel that helps it turn and keeps it in place.' },
    { id: 'teeth', q: 'What are the parts that stick out round the edge of a cog?',
      opts: ['Teeth', 'Wheels', 'Ridges'], right: 0,
      why: 'A cog is a wheel with teeth round its edge. The teeth of gears slot together, so one gear turns the next.' },
    { id: 'dir', q: 'Two gears mesh. Which way does the second one turn?',
      opts: ['The opposite way to the first', 'The same way as the first', 'It depends how you turn it'], right: 0,
      why: 'When two gears mesh together, the second one always turns the opposite way to the first.' },
    { id: 'size', q: 'A small gear turns a larger gear. How does the larger gear turn?',
      opts: ['More slowly, with a greater force', 'Faster, with less force', 'Just the same'], right: 0,
      why: 'A smaller gear turns quickly with less force, and a larger gear turns more slowly with a greater force.' },
    { id: 'trade', q: 'If a gear gives you more force, what does it give you less of?',
      opts: ['Speed', 'Teeth', 'Nothing at all'], right: 0,
      why: 'If a gear gives you more force, it must give you less speed at the same time. And if it gives you more speed, it gives you less force.' },
    { id: 'where', q: 'Where can you find gears?',
      opts: ['In lots of machines, not only bikes and cars', 'Only in bicycles', 'Only in cars'], right: 0,
      why: 'It is a mistake to think gears are only in bicycles and cars. Lots of machines use gears to turn things.' }
  ];

  GG.GEAR_FACTS = [
    'Gears are simple machines that are useful for turning things. They are wheels with teeth that slot together, each turning on an axle.',
    'A cog is a wheel with teeth round its edge. An axle is a rod through the centre of a wheel that helps it turn and keeps it in place.',
    'When two gears mesh together, the second one always turns the opposite way to the first. So gears can change the direction of a force.',
    'Gears of different sizes can change the size of a force. A smaller gear turns quickly with less force, and a larger gear turns more slowly with a greater force.',
    'Count the teeth: a gear with 40 teeth turning once makes a gear with 20 teeth go round twice, and a gear with 10 teeth go round four times.',
    'If a gear gives you more force, it must give you less speed at the same time. If it gives you more speed, it gives you less force.',
    'Gears are not only in bicycles and cars: lots of machines use them to turn things.'
  ];

  var COLS = ['#e8a030', '#4a90c8', '#6aa84f', '#c0504d'];
  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function puzOf(id) { for (var i = 0; i < PUZZLES.length; i++) if (PUZZLES[i].id === id) return PUZZLES[i]; return null; }
  /* today's three: in the day's own order, never all three about the same thing */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('gears-order', PUZZLES.length) : [0, 1, 2, 3, 4, 5, 6], out = [];
    for (var i = 0; i < o.length && out.length < 3; i++) {
      var P = PUZZLES[o[i]];
      if (out.length === 2 && out[0].ask === out[1].ask && P.ask === out[0].ask) continue;
      out.push(P);
    }
    return out;
  }
  /* the answer each puzzle shows when the handle has gone round once */
  function answerOf(P) {
    var n = P.teeth, last = n.length - 1;
    if (P.ask === 'dir') return last % 2 ? 'acw' : 'cw';
    var r = n[0] / n[1];
    return r === 0.5 ? 'half' : r === 1 ? 'one' : r === 2 ? 'two' : r === 4 ? 'four' : '';
  }

  /* where each gear's axle is on the card, and how big it is: the row is
     centred, each touching the next (a gear's size goes with its teeth) */
  var GYC = 180;
  function radius(n) { return n * 2.5; }
  function layout(P) {
    var R = P.teeth.map(radius), w = 0, i, x, out = [];
    for (i = 0; i < R.length; i++) w += R[i] * 2;
    x = CW / 2 - w / 2;
    for (i = 0; i < R.length; i++) { x += R[i]; out.push({ x: x, y: GYC, r: R[i], n: P.teeth[i] }); x += R[i]; }
    return out;
  }
  /* each gear's angle when the first has turned a (clockwise is a growing
     angle): each next one turns the other way, by the ratio of the teeth,
     set so its teeth sit in the gaps of the one before */
  function angles(P, a) {
    var n = P.teeth, A = [a];
    for (var i = 1; i < n.length; i++) A.push(Math.PI + Math.PI / n[i] - (n[i - 1] / n[i]) * A[i - 1]);
    return A;
  }
  /* how far the first gear has turned t seconds after she starts turning the handle */
  function turnAt(t) { return TAU * ease(t / TURN); }

  /* ------------------------------------------------------------------ */
  var GR = GG.Gears = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, gears: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    PUZZLES: PUZZLES, SAYS: SAYS, QS: QS, TURN: TURN, HOLD: HOLD,
    order: order, answerOf: answerOf, angles: angles, layout: layout, turnAt: turnAt,
    data: function () {
      var d = GG.Save.data;
      if (!d.gears || typeof d.gears !== 'object') d.gears = {};
      var s = d.gears;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextPuzzle: function () { var G = this.got(), O = order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
    score: function (G) { var n = 0, O = order(); for (var i = 0; i < O.length; i++) if (G[O[i].id] === O[i].right) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 40, 300, 1180, 3, true, 2); },
    labelOf: function () { return ['TURN', 'gear train']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the gear train' : 'Tap to look at today\u2019s gear train';
    },

    /* ---------- in the world ---------- */
    /* a table with a board standing up on it and three gears, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 50;
      cv.width = 52 * S; cv.height = 54 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = '#e8dcc0'; c.fillRect(-18, -40, 36, 26);
        c.strokeStyle = '#a88a5a'; c.lineWidth = 0.8; c.strokeRect(-18, -40, 36, 26);
        var G3 = [[-9, -27, 6, 10, COLS[0]], [2, -27, 5, 8, COLS[1]], [11.5, -27, 4.5, 8, COLS[2]]];
        G3.forEach(function (g) { gearShape(c, g[0], g[1], g[2], 1.4, g[3], 0, g[4]); });
      }
      this._spr = cv;
      return cv;
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      this.open_ = true;
      this.fit();
      this.v = { stage: this.doneToday() ? 'done' : 'guess', run: null, runT0: 0, last: null, said: null, asked: null, wrong: {} };
      this.render();
      GG.UI.open('screen-gears');
      var body = document.querySelector('#screen-gears .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    /* nothing on the card is moving: the handle is not being turned */
    still: function () { return this.v.stage !== 'run'; },

    /* ---------- what she does ---------- */
    guess: function (k) {
      var v = this.v, P = this.nextPuzzle();
      if (!v || v.stage !== 'guess' || !P || P.opts.indexOf(k) < 0 || !this.canStart()) return;
      var D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[P.id] = k;
      GG.Save.save();
      v.stage = 'run'; v.run = P; v.runT0 = Date.now(); v.last = P.id; v.told = false;
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    tell: function () {
      var v = this.v, P = v && v.run;
      if (!v || !P || v.told) return;
      v.told = true;
      var said = this.got()[P.id];
      v.said = (said === P.right ? 'Just as you said! ' : 'Not quite. ') + P.says;
      this.say(v.said);
    },
    finished: function () {
      var v = this.v, P = v && v.run;
      if (!v || v.stage !== 'run' || !P) return;
      this.tell();
      v.run = null;
      if (!this.nextPuzzle()) this.finish();
      else v.stage = 'guess';
      this.render(true);
    },
    finish: function () {
      var v = this.v, D = this.data(), G = this.got();
      if (this.doneToday()) return;
      var n = this.score(G), all = n === 3, pay = PAY_DAY + (all ? PAY_RIGHT : 0);
      D.days++; D.day = day();
      if (all) D.right++;
      if (n > D.best) D.best = n;
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done';
      v.said = (v.said ? v.said + ' ' : '') + 'That is all three gear puzzles. You said ' + n + ' of 3 right. \u2726 +' + pay + '.';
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
      var P = this.nextPuzzle(), G0 = this.got(), n = P ? order().filter(function (U) { return U.id in G0; }).length + 1 : 0;
      var ask = P ? (n === 1 ? ' The gears\u2019 teeth slot together, so turning the handle on the first gear turns them all. Say what will happen, then turn the handle and watch the red dots go round.' : '') +
        ' Puzzle ' + n + ' of 3: ' + P.q : '';
      if (v.stage === 'run') this.say('Round goes the handle\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about gears:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about gears:' : 'Those were today\u2019s gear puzzles. Come back tomorrow for three more.');
      this.renderButtons();
      var note = GG.$('gr-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of gear puzzles: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('gr-facts');
      if (fl && !fl.children.length) GG.GEAR_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('gr-guess'), pick = GG.$('gr-pick'), acts = GG.$('gr-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var P = v.stage === 'guess' && this.nextPuzzle();
        gs.classList.toggle('hidden', !P);
        if (P) P.opts.forEach(function (k) { add(gs, SAYS[k], P.opts.length === 2 ? 'half' : '', function () { self.guess(k); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('gears-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-gears'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('gr-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the wall, the table and the board the gears are fixed to */
      c.fillStyle = '#eceaf4'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(110,100,150,0.10)'; for (i = 0; i < CW; i += 24) c.fillRect(i, 0, 1, CH);
      c.fillStyle = '#c49a68'; c.fillRect(0, 336, CW, CH - 336);
      c.fillStyle = '#a87c50'; c.fillRect(0, 336, CW, 4);
      c.fillStyle = '#efe3c6'; GG.roundRect(c, 40, 40, 520, 296, 14); c.fill();
      c.strokeStyle = '#b8996a'; c.lineWidth = 3; GG.roundRect(c, 40, 40, 520, 296, 14); c.stroke();
      /* which puzzle is on show: the one turning, else the next, else the last one done */
      var P = v.run || (v.stage === 'guess' ? this.nextPuzzle() : null), t = -1;
      if (!P && v.last) P = puzOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, TURN);
        if (el >= TURN) this.tell();
        if (el >= TURN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = TURN;
      var turned = t < 0 ? 0 : turnAt(t), Ls = layout(P), A0 = angles(P, 0), A = angles(P, turned);
      /* each gear, its axle, its red dot and, once it moves, which way it goes and how far */
      for (i = 0; i < Ls.length; i++) {
        var g = Ls[i];
        gearShape(c, g.x, g.y, g.r, 6, g.n, A[i], COLS[i % COLS.length]);
        /* (the first gear's handle shows how far it has turned) */
        if (i) { c.fillStyle = '#c0392b'; ell(c, g.x + Math.cos(A[i]) * g.r * 0.62, g.y + Math.sin(A[i]) * g.r * 0.62, Math.max(4, g.r * 0.12), Math.max(4, g.r * 0.12)); }
        c.fillStyle = '#5a5e62'; ell(c, g.x, g.y, Math.max(4, g.r * 0.14), Math.max(4, g.r * 0.14));
        c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#4a3a28';
        c.font = '800 13px Nunito, sans-serif'; c.fillText(g.n + ' teeth', g.x, 304);
        if (t > 0) {
          var turns = Math.abs(A[i] - A0[i]) / TAU, cw = A[i] > A0[i];
          c.font = '800 14px Nunito, sans-serif'; c.fillStyle = '#3e5a2a';
          c.fillText(fmtTurns(turns), g.x, 323);
          arrowRound(c, g.x, g.y, g.r + 14, cw, COLS[i % COLS.length]);
        }
      }
      /* the handle on the first gear */
      var h = Ls[0], ha = A[0];
      c.strokeStyle = '#6a5a44'; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(h.x, h.y); c.lineTo(h.x + Math.cos(ha) * h.r * 0.8, h.y + Math.sin(ha) * h.r * 0.8); c.stroke();
      c.fillStyle = '#d04a2a'; ell(c, h.x + Math.cos(ha) * h.r * 0.8, h.y + Math.sin(ha) * h.r * 0.8, 8, 8);
      /* the three puzzles along the top, with a tick or a cross once done */
      var G = this.got(), O = order(), running = v.stage === 'run';
      c.font = '800 13px Nunito, sans-serif';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 104 + i * 196, done = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.35)' : 'rgba(255,255,255,0.75)';
        c.fillRect(tx - 92, 6, 184, 22);
        c.fillStyle = '#4a3a28'; c.fillText(o2.name, done ? tx - 10 : tx, 17);
        if (done) { var ok = G[o2.id] === o2.right; c.fillStyle = ok ? '#4a9a3a' : '#b0583a'; c.fillText(ok ? '\u2713' : '\u2717', tx + 78, 17); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    init: function () { this.bind(); }
  };
  GG.tableBase(GR, { key: 'gears', pre: 'gr', hint: 'Near here there is a board of gears with a handle. Which way will they turn?', wait: WAIT, qs: QS, cw: CW, ch: CH });

  /* how far a gear has gone round, in words: whole turns and quarters */
  function fmtTurns(x) {
    var q = Math.round(x * 4), w = Math.floor(q / 4), f = q % 4, s = (w ? String(w) : '') + ['', '\u00bc', '\u00bd', '\u00be'][f];
    if (!s) s = '0';
    return s + (q > 0 && q <= 4 ? ' turn' : ' turns');
  }
  /* a gear: n teeth round a wheel of radius r (to the middle of its teeth), turned to angle a */
  function gearShape(c, x, y, r, h, n, a, col) {
    var p = TAU / n, i;
    c.beginPath();
    for (i = 0; i < n; i++) {
      var b = a + i * p;
      var pts = [[b - p * 0.5, r - h], [b - p * 0.22, r + h], [b + p * 0.22, r + h], [b + p * 0.5, r - h]];
      for (var k = 0; k < 4; k++) { var px = x + Math.cos(pts[k][0]) * pts[k][1], py = y + Math.sin(pts[k][0]) * pts[k][1]; if (i === 0 && k === 0) c.moveTo(px, py); else c.lineTo(px, py); }
    }
    c.closePath();
    c.fillStyle = col; c.fill();
    c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = Math.max(0.6, h * 0.25); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.18)'; ell(c, x, y, r * 0.66, r * 0.66);
  }
  /* a curved arrow round a gear, showing which way it went */
  function arrowRound(c, x, y, R, cw, col) {
    var a0 = -Math.PI * 0.85, a1 = -Math.PI * 0.15;
    c.strokeStyle = col; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.arc(x, y, R, a0, a1); c.stroke();
    var e = cw ? a1 : a0, dir = cw ? 1 : -1, ex = x + Math.cos(e) * R, ey = y + Math.sin(e) * R;
    var tx = -Math.sin(e) * dir, ty = Math.cos(e) * dir;
    c.fillStyle = col; c.beginPath();
    c.moveTo(ex + tx * 10, ey + ty * 10);
    c.lineTo(ex - tx * 2 + Math.cos(e) * 7, ey - ty * 2 + Math.sin(e) * 7);
    c.lineTo(ex - tx * 2 - Math.cos(e) * 7, ey - ty * 2 - Math.sin(e) * 7);
    c.closePath(); c.fill();
  }
  void GR;
})(window.GG = window.GG || {});
