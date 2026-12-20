/* Guin's Garden - v1.113: The pulley lift.

   A tall wooden frame with a beam across the top, a crate of flowerpots on
   the ground under it, and a rope with a force meter on its end. Each day
   there are three puzzles, out of six, with one, two or four pulleys:
   which way she pulls the rope to lift the crate, how hard she has to pull,
   or how much rope she has to pull to lift the crate one metre. She says
   first, then pulls the rope and watches: the crate goes up a metre beside
   a metre stick, the force meter shows the pull, and coloured tags on the
   rope count the metres of rope she has pulled.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "How pulleys can help us": "A
     pulley is a simple machine used in everyday life for lifting things";
     it usually has a grooved wheel that a string or rope runs through; the
     load is the object being lifted, and the effort is the force applied
     to move it; some pulleys make lifting easier by changing the direction
     of the force, and some by reducing the effort needed; a common
     misconception is that all pulleys have the wheel attached to a
     ceiling; quiz: a lift (elevator) and a garage door often use pulleys.
   - Oak National Academy, KS2 science, "Pushes and pulls": "Forces can be
     measured using a force meter, also known as a newton meter"; it works
     by stretching a spring; "Forces are measured in newtons (N), named
     after Sir Isaac Newton."
   - Explain that Stuff, "Pulleys" (Chris Woodford): "With one wheel, a
     pulley simply reverses the direction of the force you apply" and does
     not alter the force in any other way; with the rope looped round two
     wheels you need about half the pull, but "you now have to pull the end
     of the rope twice as far to lift the weight the same distance"; four
     wheels give a mechanical advantage of four; "The more wheels you have,
     and the more times you loop the rope around them, the more you can
     lift"; one block is fixed at the top and the other moves up with the
     load (a block and tackle); "You pull with less force, but you have to
     pull further", so no energy is saved, and friction means you have to
     use a little bit more.

   Sparkles: 1 for each day's three puzzles, 1 more when all three answers
   were right, and 1 for each of seven questions answered (one a day, after
   the puzzles). Saved: Save.data.pulley = { days, right (days with all
   three right), best, day, got (that day's answers), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the gear train */
  var WAIT = 1275;
  var CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_RIGHT = 1;
  /* the crate's pull, lifted straight up by hand, in newtons */
  var LOAD = 40;

  /* the answers she can give */
  var SAYS = { down: 'Down', up: 'Up', same: 'Just as hard', half: 'Half as hard', quarter: 'A quarter as hard',
    one: '1 metre', two: '2 metres', four: '4 metres' };
  /* the puzzles: how many pulleys, what she is asked, the choices and the right one */
  var PUZZLES = [
    { id: 'dir', name: 'One pulley: which way?', wheels: 1, ask: 'dir', opts: ['down', 'up'], right: 'down',
      q: 'One pulley hangs from the beam, with the rope over its wheel. Which way do you pull the rope to lift the crate?',
      says: 'Down! With one wheel, a pulley turns your pull round the other way: you pull down, and the crate goes up.' },
    { id: 'one', name: 'One pulley: how hard?', wheels: 1, ask: 'force', opts: ['same', 'half', 'quarter'], right: 'same',
      q: 'Lifting the crate straight up by hand takes a pull of 40 newtons. With one pulley on the beam, how hard do you pull?',
      says: 'Just as hard: 40 newtons. One pulley changes which way you pull, but it does not change how hard.' },
    { id: 'two', name: 'Two pulleys: how hard?', wheels: 2, ask: 'force', opts: ['same', 'half', 'quarter'], right: 'half',
      q: 'Now there are two pulleys: one on the beam, and one that hangs on the rope and goes up with the crate. Lifting the crate by hand takes 40 newtons. How hard do you pull?',
      says: 'Half as hard: about 20 newtons. With the rope looped round two wheels, you need only about half the pull.' },
    { id: 'tworope', name: 'Two pulleys: how far?', wheels: 2, ask: 'rope', opts: ['one', 'two', 'four'], right: 'two',
      q: 'With two pulleys, one on the beam and one going up with the crate, how much rope do you pull to lift the crate one metre?',
      says: 'Two metres! You pull with less force, but you have to pull the rope twice as far.' },
    { id: 'four', name: 'Four pulleys: how hard?', wheels: 4, ask: 'force', opts: ['same', 'half', 'quarter'], right: 'quarter',
      q: 'Now there are four pulleys: two on the beam, and two going up with the crate. Lifting the crate by hand takes 40 newtons. How hard do you pull?',
      says: 'A quarter as hard: about 10 newtons. The more wheels the rope loops round, the more you can lift.' },
    { id: 'fourrope', name: 'Four pulleys: how far?', wheels: 4, ask: 'rope', opts: ['one', 'two', 'four'], right: 'four',
      q: 'With four pulleys, two on the beam and two going up with the crate, how much rope do you pull to lift the crate one metre?',
      says: 'Four metres. A quarter of the pull, but four times as much rope: you pull with less force, but you have to pull further.' }
  ];
  /* the rope is pulled in this long, then the picture holds */
  var PULL = 3.0, HOLD = 2.0;

  var QS = [
    { id: 'what', q: 'What is a pulley?',
      opts: ['A simple machine for lifting things', 'A kind of lever for cracking nuts', 'A wheel that makes electricity'], right: 0,
      why: 'A pulley is a simple machine that is useful for lifting things. It usually has a wheel with a groove that a rope or string runs through.' },
    { id: 'load', q: 'When you lift something with a pulley, what is the thing you lift called?',
      opts: ['The load', 'The effort', 'The axle'], right: 0,
      why: 'The load is the thing being lifted. The effort is the force you use to lift it.' },
    { id: 'effort', q: 'What is the effort, when you use a pulley?',
      opts: ['The force you use to pull the rope', 'The thing you lift', 'The wheel at the top'], right: 0,
      why: 'The effort is the force you apply to move the load.' },
    { id: 'one', q: 'How does one pulley on a beam help you lift something?',
      opts: ['It lets you pull down to lift it up', 'It makes the load lighter', 'It makes you pull twice as hard'], right: 0,
      why: 'With one wheel, a pulley turns your pull round the other way. You pull down, which is easier, but you still pull just as hard.' },
    { id: 'more', q: 'Pulleys that need less pull make you do what?',
      opts: ['Pull more rope', 'Pull less rope', 'Pull the rope upwards'], right: 0,
      why: 'You pull with less force, but you have to pull further. With two wheels you pull the rope twice as far.' },
    { id: 'where', q: 'Which of these often uses pulleys?',
      opts: ['A lift in a tall building', 'A bicycle bell', 'A pair of scissors'], right: 0,
      why: 'Lifts (elevators) and garage doors often use pulleys. Pulleys are not always hung from a ceiling, either.' },
    { id: 'newton', q: 'What are forces measured in?',
      opts: ['Newtons', 'Metres', 'Kilograms'], right: 0,
      why: 'Forces are measured in newtons, named after Sir Isaac Newton, with a force meter, which is also called a newton meter.' }
  ];

  GG.PULLEY_FACTS = [
    'A pulley is a simple machine that is useful for lifting things. It usually has a wheel with a groove that a rope or string runs through.',
    'The load is the thing being lifted. The effort is the force you use to lift it.',
    'With one wheel, a pulley turns your pull round the other way: you pull down to lift the load up. It does not change how hard you pull.',
    'Loop the rope round two wheels, one fixed at the top and one that moves up with the load, and you need only about half the pull. But you have to pull the rope twice as far.',
    'The more wheels you have, and the more times the rope loops round them, the more you can lift. Four wheels need only about a quarter of the pull.',
    'You pull with less force, but you have to pull further, so pulleys do not save you any work. Friction in the wheels means you even use a little bit more.',
    'Forces are measured in newtons, named after Sir Isaac Newton. A force meter, or newton meter, measures them with a spring that stretches.',
    'Pulleys are not always hung from a ceiling. Lifts in tall buildings and garage doors often use them.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function puzOf(id) { for (var i = 0; i < PUZZLES.length; i++) if (PUZZLES[i].id === id) return PUZZLES[i]; return null; }
  /* today's three: in the day's own order, never all three asking the same thing */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('pulley-order', PUZZLES.length) : [0, 1, 2, 3, 4, 5], out = [];
    for (var i = 0; i < o.length && out.length < 3; i++) {
      var P = PUZZLES[o[i]];
      if (out.length === 2 && out[0].ask === out[1].ask && P.ask === out[0].ask) continue;
      out.push(P);
    }
    return out;
  }
  /* the answer each puzzle shows once the rope is pulled: the pull is the
     load shared between the strands of rope holding it up, and the rope
     pulled is the lift times the number of strands */
  function answerOf(P) {
    if (P.ask === 'dir') return 'down';
    var n = P.wheels;
    if (P.ask === 'force') return n === 1 ? 'same' : n === 2 ? 'half' : n === 4 ? 'quarter' : '';
    return n === 1 ? 'one' : n === 2 ? 'two' : n === 4 ? 'four' : '';
  }
  function pullOf(P) { return LOAD / P.wheels; }

  /* where things are on the card: the beam, the strands of rope, the
     wheels (the last is on the beam, so the free end comes off it going
     down), and how far a metre is */
  var BEAMY = 64, GROUND = 346, M = 38, CRATEH = 58, CRATEW = 92;
  function layout(P) {
    /* one wheel is drawn bigger, so the rope she pulls hangs clear of the crate */
    var n = P.wheels, GAP = n === 1 ? 72 : 40, X0 = 228 - (n * GAP) / 2, xs = [], wh = [], i;
    for (i = 0; i <= n; i++) xs.push(X0 + i * GAP);
    for (i = 0; i < n; i++) wh.push({ x: (xs[i] + xs[i + 1]) / 2, top: (n - 1 - i) % 2 === 0 });
    var bot = wh.filter(function (w) { return !w.top; }), cx = bot.length ? bot.reduce(function (a, w) { return a + w.x; }, 0) / bot.length : xs[0];
    return { n: n, xs: xs, wh: wh, cx: cx, anchor: !wh[0].top, free: xs[n], r: GAP / 2 };
  }
  /* how far she has pulled t seconds after she starts, from 0 to 1 (the crate's whole metre) */
  function liftAt(t) { return ease(t / PULL); }

  /* ------------------------------------------------------------------ */
  var PU = GG.Pulley = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, pulley: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    PUZZLES: PUZZLES, SAYS: SAYS, QS: QS, PULL: PULL, HOLD: HOLD, LOAD: LOAD,
    order: order, answerOf: answerOf, pullOf: pullOf, layout: layout, liftAt: liftAt,
    data: function () {
      var d = GG.Save.data;
      if (!d.pulley || typeof d.pulley !== 'object') d.pulley = {};
      var s = d.pulley;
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
    spot: function () { return GG.tableSpot(this, 41, -300, 1180, 3, true, 2); },
    labelOf: function () { return ['PULL', 'pulley lift']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the pulley lift' : 'Tap to look at today\u2019s pulley lift';
    },

    /* ---------- in the world ---------- */
    /* a wooden frame with a pulley on its beam, a rope and a crate under it, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 58;
      cv.width = 52 * S; cv.height = 62 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        /* the two posts and the beam */
        c.fillStyle = '#8a6440'; c.fillRect(-20, -52, 3.5, 55); c.fillRect(16.5, -52, 3.5, 55);
        c.fillStyle = '#a87c50'; c.fillRect(-23, -55, 46, 5);
        /* the pulley under the beam, the rope and the crate */
        c.fillStyle = '#6a6e74'; c.fillRect(-0.8, -50, 1.6, 4);
        c.fillStyle = '#9aa0a8'; ell(c, 0, -43, 4.2, 4.2);
        c.fillStyle = '#5a5e62'; ell(c, 0, -43, 1.3, 1.3);
        c.strokeStyle = '#c8a46a'; c.lineWidth = 1.1;
        c.beginPath(); c.moveTo(-4.2, -43); c.lineTo(-4.2, -18); c.moveTo(4.2, -43); c.lineTo(4.2, -6); c.stroke();
        c.fillStyle = '#d04a2a'; c.fillRect(3, -8, 2.6, 4);
        c.fillStyle = '#b8864e'; c.fillRect(-13, -18, 18, 16);
        c.fillStyle = '#9a6c3a'; c.fillRect(-13, -12, 18, 1.4); c.fillRect(-13, -7, 18, 1.4);
        c.fillStyle = '#c8643a'; c.fillRect(-11, -22, 5, 4); c.fillRect(-4, -22, 5, 4);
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
      GG.UI.open('screen-pulley');
      var body = document.querySelector('#screen-pulley .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    /* nothing on the card is moving: the rope is not being pulled */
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
      v.said = (v.said ? v.said + ' ' : '') + 'That is all three pulley puzzles. You said ' + n + ' of 3 right. \u2726 +' + pay + '.';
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
      var ask = P ? (n === 1 ? ' A pulley is a wheel with a rope running over it. Say what will happen, then pull the rope and watch the crate, the force meter and the coloured tags on the rope, one for each metre you pull.' : '') +
        ' Puzzle ' + n + ' of 3: ' + P.q : '';
      if (v.stage === 'run') this.say('You pull the rope\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about pulleys:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about pulleys:' : 'Those were today\u2019s pulley puzzles. Come back tomorrow for three more.');
      this.renderButtons();
      var note = GG.$('pu-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of pulley puzzles: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('pu-facts');
      if (fl && !fl.children.length) GG.PULLEY_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('pu-guess'), pick = GG.$('pu-pick'), acts = GG.$('pu-acts');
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
        if (Q) GG.answerOrder('pulley-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-pulley'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('pu-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the sky, the hedge and the grass the frame stands on */
      c.fillStyle = '#dcecf4'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#8fbf6a'; c.fillRect(0, 250, CW, 90);
      c.fillStyle = '#6fa64e'; c.fillRect(0, GROUND, CW, CH - GROUND);
      c.fillStyle = '#5e9442'; c.fillRect(0, GROUND, CW, 3);
      /* which puzzle is on show: the one being pulled, else the next, else the last one done */
      var P = v.run || (v.stage === 'guess' ? this.nextPuzzle() : null), t = -1;
      if (!P && v.last) P = puzOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, PULL);
        if (el >= PULL) this.tell();
        if (el >= PULL + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = PULL;
      var f = t < 0 ? 0 : liftAt(t), L = layout(P), n = L.n, rise = f * M, pulled = f * M * n;
      /* the frame: two posts and a beam */
      c.fillStyle = '#8a6440'; c.fillRect(70, BEAMY - 6, 14, GROUND - BEAMY + 6); c.fillRect(374, BEAMY - 6, 14, GROUND - BEAMY + 6);
      c.fillStyle = '#a87c50'; c.fillRect(56, BEAMY - 22, 346, 18);
      c.fillStyle = '#946a42'; c.fillRect(56, BEAMY - 8, 346, 4);
      /* the crate and the block that goes up with it */
      var cTop = GROUND - CRATEH - rise, bY = cTop - (n === 1 ? 34 : 42);
      var crx = L.cx - CRATEW / 2;
      c.fillStyle = '#b8864e'; c.fillRect(crx, cTop, CRATEW, CRATEH);
      c.fillStyle = '#9a6c3a'; c.fillRect(crx, cTop + 18, CRATEW, 4); c.fillRect(crx, cTop + 38, CRATEW, 4);
      c.strokeStyle = '#7a5430'; c.lineWidth = 2; c.strokeRect(crx, cTop, CRATEW, CRATEH);
      /* flowerpots in the crate */
      for (i = 0; i < 4; i++) { c.fillStyle = '#c8643a'; var px = crx + 8 + i * 24; c.beginPath(); c.moveTo(px, cTop - 14); c.lineTo(px + 18, cTop - 14); c.lineTo(px + 15, cTop); c.lineTo(px + 3, cTop); c.closePath(); c.fill(); c.fillStyle = '#a84e2a'; c.fillRect(px - 1, cTop - 16, 20, 3); }
      /* ropes from the crate's corners up to its hook */
      c.strokeStyle = '#8a6a40'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(crx + 6, cTop - 2); c.lineTo(L.cx, bY + (n === 1 ? 8 : 24)); c.lineTo(crx + CRATEW - 6, cTop - 2); c.stroke();
      /* the wheels: on the beam, and in the block that goes up with the crate */
      var topY = BEAMY + 8 + L.r;
      if (n > 1) {
        var bots = L.wh.filter(function (w) { return !w.top; });
        var bx0 = bots[0].x - L.r - 6, bx1 = bots[bots.length - 1].x + L.r + 6;
        c.fillStyle = '#7a7e84'; GG.roundRect(c, bx0, bY - 8, bx1 - bx0, 18, 6); c.fill();
        c.fillStyle = '#5a5e62'; c.fillRect(L.cx - 2, bY + 8, 4, 18);
      }
      for (i = 0; i < L.wh.length; i++) {
        var w = L.wh[i], wy = w.top ? topY : bY;
        if (w.top) { c.fillStyle = '#5a5e62'; c.fillRect(w.x - 2, BEAMY - 4, 4, topY - BEAMY + 4); }
        wheel(c, w.x, wy, L.r + 2, w.top ? 0 : 1, (w.top ? 1 : -1) * pulled / L.r);
      }
      /* the rope: up and down between the wheels, over each wheel on the beam
         and under each one that goes up with the crate, then down to her hand */
      var fx = L.free, handY0 = topY + 30, handY = handY0 + pulled;
      c.strokeStyle = '#c8a46a'; c.lineWidth = 3; c.lineCap = 'round';
      for (i = 0; i < n; i++) { c.beginPath(); c.moveTo(L.xs[i], i === 0 && L.anchor ? BEAMY - 4 : topY); c.lineTo(L.xs[i], n === 1 ? bY + 8 : bY); c.stroke(); }
      for (i = 0; i < L.wh.length; i++) {
        var w2 = L.wh[i];
        c.beginPath();
        if (w2.top) c.arc(w2.x, topY, L.r, Math.PI, TAU); else c.arc(w2.x, bY, L.r, 0, Math.PI);
        c.stroke();
      }
      c.beginPath(); c.moveTo(fx, topY); c.lineTo(fx, handY); c.stroke();
      /* a coloured tag on the rope every metre: one more comes over the wheel for each metre she pulls */
      var TAGS = ['#d04a2a', '#e8a030', '#4a90c8', '#8a5ac0'];
      for (i = 1; i <= 4; i++) {
        var ty = topY + pulled - (i - 1) * M;
        if (ty < topY + 4) continue;
        c.fillStyle = TAGS[i - 1]; c.fillRect(fx - 7, ty - 3, 14, 6);
      }
      /* the force meter on the end of the rope, and her hand on its ring */
      meter(c, fx, handY, t < 0 ? -1 : pullOf(P) * (f > 0.02 ? 1 : 0));
      /* the metre stick beside the crate, and how far it has gone */
      var sx = crx - 30;
      c.fillStyle = '#f0d890'; c.fillRect(sx, GROUND - CRATEH - M - 4, 14, M + 4);
      c.fillStyle = '#7a6030'; for (i = 0; i <= 10; i++) c.fillRect(sx, GROUND - CRATEH - i * M / 10, i % 5 ? 5 : 9, 1.5);
      c.fillStyle = 'rgba(208,74,42,0.9)'; c.fillRect(sx - 4, cTop - 1, 22, 3);
      c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillStyle = '#3e4a2a'; c.font = '800 16px Nunito, sans-serif';
      c.fillText('1 m', sx - 4, GROUND - CRATEH - M);
      /* what the force meter and the rope say */
      var RD = [['Pull', t < 0 ? '?' : (f > 0.02 ? (n === 1 ? '' : 'about ') + pullOf(P) + ' newtons' : '0')], ['Crate lifted', fmtM(rise / M)], ['Rope pulled', fmtM(pulled / M)]];
      c.textAlign = 'left';
      for (i = 0; i < RD.length; i++) {
        c.fillStyle = '#5a6a5a'; c.font = '800 16px Nunito, sans-serif'; c.fillText(RD[i][0], 408, 92 + i * 56);
        c.fillStyle = '#2e3e2a'; c.font = '800 21px Nunito, sans-serif'; c.fillText(RD[i][1], 408, 115 + i * 56, 186);
      }
      /* arrows: which way the rope goes and which way the crate goes */
      if (t >= 0 && P.ask === 'dir') { arrow(c, fx + 26, handY - 30, 0, 1, '#d04a2a'); arrow(c, L.cx + 30, cTop - 40, 0, -1, '#4a90c8'); }
      /* the three puzzles along the top, with a tick or a cross once done */
      var G = this.got(), O = order(), running = v.stage === 'run';
      c.font = '800 14px Nunito, sans-serif'; c.textAlign = 'center';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 104 + i * 196, done = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.45)' : 'rgba(255,255,255,0.8)';
        c.fillRect(tx - 92, 6, 184, 22);
        c.fillStyle = '#4a3a28'; c.fillText(o2.name, done ? tx - 8 : tx, 17, done ? 160 : 178);
        if (done) { var ok = G[o2.id] === o2.right; c.fillStyle = ok ? '#4a9a3a' : '#b0583a'; c.fillText(ok ? '\u2713' : '\u2717', tx + 78, 17); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    init: function () { this.bind(); }
  };
  GG.tableBase(PU, { key: 'pulley', pre: 'pu', hint: 'Near here there is a tall frame with a pulley and a crate. How hard will you have to pull?', wait: WAIT, qs: QS, cw: CW, ch: CH });

  /* metres, to the nearest tenth */
  function fmtM(x) { var r = Math.round(x * 10) / 10; return (r % 1 ? r.toFixed(1) : String(r)) + ' m'; }
  /* a pulley wheel with its groove and spokes, turned to angle a */
  function wheel(c, x, y, r, low, a) {
    c.fillStyle = low ? '#8a9098' : '#9aa0a8'; ell(c, x, y, r, r);
    c.strokeStyle = '#5a5e62'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r - 3, 0, TAU); c.stroke();
    c.lineWidth = 1.5;
    for (var i = 0; i < 3; i++) { var b = a + i * TAU / 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(b) * (r - 4), y + Math.sin(b) * (r - 4)); c.stroke(); }
    c.fillStyle = '#4a4e52'; ell(c, x, y, 3, 3);
  }
  /* the force meter: a tube with a scale to 40 newtons and a pointer, its ring held in her hand */
  function meter(c, x, y, N) {
    var top = y, h = 50, w = 16;
    c.fillStyle = '#e8eef2'; c.fillRect(x - w / 2, top, w, h);
    c.strokeStyle = '#6a7680'; c.lineWidth = 1.5; c.strokeRect(x - w / 2, top, w, h);
    c.fillStyle = '#4a5660';
    for (var i = 0; i <= 4; i++) c.fillRect(x - w / 2, top + 5 + i * 10, i % 2 ? 4 : 7, 1.2);
    if (N >= 0) { c.fillStyle = '#d04a2a'; c.fillRect(x - w / 2 + 1, top + 5 + (N / LOAD) * 40 - 1.5, w - 2, 3); }
    /* the ring and the hand holding it */
    c.strokeStyle = '#6a7680'; c.lineWidth = 2.5; c.beginPath(); c.arc(x, top + h + 8, 7, 0, TAU); c.stroke();
    c.fillStyle = '#f2c8a0'; ell(c, x, top + h + 16, 11, 8);
    c.fillStyle = '#e0b088'; c.fillRect(x - 10, top + h + 18, 20, 3);
  }
  function arrow(c, x, y, dx, dy, col) {
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - dx * 18, y - dy * 18); c.lineTo(x + dx * 12, y + dy * 12); c.stroke();
    c.beginPath(); c.moveTo(x + dx * 22 , y + dy * 22); c.lineTo(x + dy * 8 + dx * 10, y + dx * 8 + dy * 10); c.lineTo(x - dy * 8 + dx * 10, y - dx * 8 + dy * 10); c.closePath(); c.fill();
  }
  void PU;
})(window.GG = window.GG || {});
