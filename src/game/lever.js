/* Guin's Garden - v1.111: The lever lift.

   A long plank on a wooden pivot block, on a low table. On the left end of
   the plank sits something heavy to lift: a watering can full of water, a
   big pumpkin, a sack of compost, a big stone or a log. She pushes down on
   the right end, always with the same push, and can slide the pivot along
   under the plank, nearer the load or further from it. Too far from the
   load and her push is not enough; nearer the load it lifts, but not so
   high. Each day there are three loads, and for each she looks for the
   place where her push lifts it as high as it can go.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "How levers can help us": "A lever
     is a simple mechanism or machine which is useful for lifting things";
     "A lever allows a smaller force to have a greater effect"; "The object
     you are lifting is called the load"; "The force you apply to the load
     to make an object move is called the effort"; "A lever requires
     different amounts of force depending on where the pivot is
     positioned"; "The pivot is the fixed point where a lever turns" (also
     called the fulcrum); a common misconception is "All levers work in the
     same way" (the positions of the pivot, effort and load can vary); a
     seesaw is a lever; forces are measured in newtons.
   - Science Buddies, "Lifting with a Lever" (Ben Finio): "A lever consists
     of a beam attached to a pivot (called the fulcrum)"; "Moving the
     pencil closer to the box of crayons, and pressing down farther away
     from the pencil, should both make it easier to lift the box"; "what
     you gain in force, you lose in distance"; "A seesaw at the playground
     is a simple example of a lever"; cutting card is easier with the part
     of the blade closer to the handle; it is "much harder to open (or
     close) the door by pushing close to the hinges".

   How heavy each load is, and how hard she pushes, are the game's own
   numbers, not measured ones: the load lifts when her push times its
   distance from the pivot is at least the load's weight times its
   distance from the pivot.

   Sparkles: 1 for each day's three loads, 1 more when she found the best
   place for every one in two pushes or fewer, and 1 for each of seven
   questions answered (one a day, after the loads). Saved:
   Save.data.lever = { days, right (days with every load found in two
   pushes or fewer), seen (each load ever lifted as high as it goes), day,
   got (that day's: how many pushes each took), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the circuit detective */
  var WAIT = 1215;
  var CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_RIGHT = 1;

  /* her push, always the same, and the plank: 10 steps long, the load at
     step 0, her push at step 10, the pivot at one of steps 2 to 6 */
  var PUSH = 10, LEN = 10, PMIN = 2, PMAX = 6, PSTART = 4;
  /* the loads: how heavy each is, in the game's own units */
  var LOADS = [
    { id: 'can', name: 'the watering can', w: 6 },
    { id: 'pumpkin', name: 'the big pumpkin', w: 9 },
    { id: 'sack', name: 'the sack of compost', w: 14 },
    { id: 'stone', name: 'the big stone', w: 20 },
    { id: 'log', name: 'the log', w: 35 }
  ];
  /* does her push lift it, with the pivot at step p? */
  function lifts(L, p) { return PUSH * (LEN - p) >= L.w * p; }
  /* the furthest step from the load at which it still lifts: the highest it goes */
  function best(L) { for (var p = PMAX; p >= PMIN; p--) if (lifts(L, p)) return p; return PMIN; }

  var QS = [
    { id: 'what', q: 'What is a lever?',
      opts: ['A simple machine that is useful for lifting things', 'A kind of rope', 'A very heavy weight'], right: 0,
      why: 'A lever is a simple machine that is useful for lifting things. A seesaw is a lever.' },
    { id: 'effect', q: 'A lever lets a smaller force have a\u2026',
      opts: ['Greater effect', 'Smaller effect', 'No effect at all'], right: 0,
      why: 'A lever allows a smaller force to have a greater effect, so you can lift something heavier than you could on your own.' },
    { id: 'load', q: 'When you use a lever, what is the load?',
      opts: ['The thing you are lifting', 'The push you give it', 'The point it turns on'], right: 0,
      why: 'The thing you are lifting is called the load. The force you put in is the effort.' },
    { id: 'pivot', q: 'What is the pivot of a lever?',
      opts: ['The fixed point it turns on', 'The heavy end', 'The person pushing'], right: 0,
      why: 'The pivot is the fixed point where a lever turns. It is also called the fulcrum.' },
    { id: 'near', q: 'Where should the pivot go to lift a heavy load with less effort?',
      opts: ['Nearer the load', 'Nearer the end you push', 'It makes no difference'], right: 0,
      why: 'A lever needs a different amount of force depending on where the pivot is. With the pivot nearer the load, lifting is easier.' },
    { id: 'trade', q: 'With the pivot right by the load, it is easy to lift. What do you lose?',
      opts: ['The load does not go up as far', 'The load gets heavier', 'Nothing at all'], right: 0,
      why: 'What you gain in force, you lose in distance: the load is easier to lift, but it does not go up as far.' },
    { id: 'door', q: 'Where is it hardest to push a door open?',
      opts: ['Close to its hinges', 'Near its handle', 'It is the same everywhere'], right: 0,
      why: 'A door is much harder to open by pushing close to its hinges. Pushing further from the hinges makes it easier, just like pushing further from a lever\u2019s pivot.' }
  ];

  GG.LEVER_FACTS = [
    'A lever is a simple machine that is useful for lifting things. It lets a smaller force have a greater effect.',
    'The thing you lift is the load, the force you put in is the effort, and the fixed point the lever turns on is the pivot, also called the fulcrum.',
    'A lever needs a different amount of effort depending on where its pivot is. Moving the pivot nearer the load, or pushing further from the pivot, makes lifting easier.',
    'What you gain in force, you lose in distance: with the pivot right by the load, it is easy to lift, but it does not go up very far.',
    'Not all levers work the same way: the pivot, the effort and the load can be in different places along them.',
    'A seesaw is a lever. So are scissors: card is easier to cut with the part of the blades nearest the handle. And a door is much harder to push open close to its hinges.',
    'Try it with a grown-up: lay a ruler across a pencil and put a small box on one end. Press down on the other end, then move the pencil nearer the box and press again. Which is easier?'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function loadOf(id) { for (var i = 0; i < LOADS.length; i++) if (LOADS[i].id === id) return LOADS[i]; return null; }
  /* today's three, out of the five */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('lever-order', LOADS.length) : [0, 1, 2, 3, 4];
    return o.slice(0, 3).map(function (k) { return LOADS[k]; });
  }

  /* the card: the ground (top of the low table), the pivot's top, a step of the plank in px, and the plank's left end */
  var GY = 318, PVY = 262, U = 38, PX0 = 118, DROP = GY - 4 - PVY;
  function pivX(p) { return PX0 + p * U; }
  /* the plank's tilt (positive: the load end down) at rest, and pushed right down */
  function restTilt(p) { return Math.asin(DROP / (p * U)); }
  function downTilt(p) { return -Math.asin(DROP / ((LEN - p) * U)); }
  /* how high the load end rises when pushed right down, in px */
  function rise(p) { return p * U * (Math.sin(restTilt(p)) - Math.sin(downTilt(p))); }
  /* a push: the plank's tilt t seconds in. It goes down, holds, and comes
     back up; if her push is not enough, it only strains */
  var PUSHT = 0.8, UPT = 1.6, RUNT = 2.2;
  function tiltAt(L, p, t) {
    var a = restTilt(p);
    if (!lifts(L, p)) return a - 0.02 * Math.sin(clamp(t / 0.9, 0, 1) * Math.PI * 3) * (t < 0.9 ? 1 : 0);
    var b = downTilt(p), f = t < PUSHT ? ease(t / PUSHT) : t < UPT ? 1 : 1 - ease((t - UPT) / (RUNT - UPT));
    return a + (b - a) * f;
  }

  /* ------------------------------------------------------------------ */
  var LV = GG.Lever = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, lever: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    LOADS: LOADS, QS: QS, PMIN: PMIN, PMAX: PMAX, PSTART: PSTART, RUNT: RUNT,
    order: order, lifts: lifts, best: best, rise: rise, tiltAt: tiltAt, restTilt: restTilt, downTilt: downTilt,
    data: function () {
      var d = GG.Save.data;
      if (!d.lever || typeof d.lever !== 'object') d.lever = {};
      var s = d.lever;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!s.seen || typeof s.seen !== 'object' || Array.isArray(s.seen)) s.seen = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextLoad: function () { var G = this.got(), O = order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
    score: function (G) { var n = 0, O = order(); for (var i = 0; i < O.length; i++) if (G[O[i].id] <= 2) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 39, -1180, 300, 3, true, 2); },
    labelOf: function () { return ['LIFT', 'lever lift']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the lever lift' : 'Tap to look at today\u2019s lever lift';
    },

    /* ---------- in the world ---------- */
    /* a low table with a plank on a pivot block and a pumpkin on one end, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 50;
      cv.width = 52 * S; cv.height = 54 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        /* a low table */
        c.fillStyle = '#8a6440'; c.fillRect(-19, -6, 3, 8); c.fillRect(16, -6, 3, 8);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -10, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -6, 44, 1.5);
        /* the pivot block and the tipped plank */
        c.fillStyle = '#8a5a30'; c.beginPath(); c.moveTo(-6, -10); c.lineTo(-2, -19); c.lineTo(2, -10); c.closePath(); c.fill();
        c.save(); c.translate(-2, -20); c.rotate(0.28);
        c.fillStyle = '#d8b27a'; c.fillRect(-20, -1.5, 40, 3);
        c.restore();
        /* a pumpkin on the low end */
        c.fillStyle = '#e8862a'; ell(c, -18, -15, 4.2, 3.4);
        c.fillStyle = '#4a7a2a'; c.fillRect(-18.5, -19.5, 1.2, 2);
      }
      this._spr = cv;
      return cv;
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      this.open_ = true;
      this.fit();
      this.v = { stage: this.doneToday() ? 'done' : 'try', p: PSTART, pushes: 0, high: 0, run: null, runT0: 0, runP: PSTART, last: null, said: null, asked: null, wrong: {} };
      /* part way through a load today: its pushes so far, how high it went and where the pivot was */
      var L0 = this.v.stage === 'try' && this.nextLoad(), P = L0 && this.pendGet(L0.id);
      if (P) {
        this.v.pushes = P.n;
        if (P.k && P.k.high > 0) this.v.high = +P.k.high;
        if (P.k && P.k.p >= PMIN && P.k.p <= PMAX) this.v.p = P.k.p | 0;
      }
      this.render();
      GG.UI.open('screen-lever');
      var body = document.querySelector('#screen-lever .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    /* nothing on the card is moving: no push happening */
    still: function () { return this.v.stage !== 'run'; },

    /* ---------- what she does ---------- */
    move: function (dir) {
      var v = this.v;
      if (!v || v.stage !== 'try' || !this.nextLoad()) return;
      var p = clamp(v.p + dir, PMIN, PMAX);
      if (p === v.p) return;
      v.p = p; v.said = null;
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    push: function () {
      var v = this.v, L = this.nextLoad();
      if (!v || v.stage !== 'try' || !L || !this.canStart()) return;
      v.pushes++;
      this.pendSet(L.id, v.pushes, { high: lifts(L, v.p) ? Math.max(v.high, rise(v.p)) : v.high, p: v.p });
      v.stage = 'run'; v.run = L; v.runT0 = Date.now(); v.runP = v.p; v.last = L.id; v.told = false;
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    /* the push has gone down as far as it will: say what happened */
    tell: function () {
      var v = this.v, L = v && v.run;
      if (!v || !L || v.told) return;
      v.told = true;
      var p = v.runP, b = best(L);
      if (!lifts(L, p)) v.said = 'Too heavy! With the pivot there, your push is not enough to lift ' + L.name + '. Move the pivot nearer the load, and the same push will lift more.';
      else {
        if (rise(p) > v.high) v.high = rise(p);
        if (p === b) v.said = 'Up it goes, as high as your push can lift it! ' + (p === PMAX ? 'That is as far from the load as the pivot will go.' : 'Any further from the load and your push would not be enough.');
        else v.said = 'It lifted! But with the pivot so close to the load, it only went up a little: what you gain in force, you lose in distance. Can you find where it lifts higher?';
      }
      this.say(v.said);
    },
    /* the plank is back down: on to the next load if that was the best place */
    finished: function () {
      var v = this.v, L = v && v.run;
      if (!v || v.stage !== 'run' || !L) return;
      this.tell();
      var p = v.runP;
      v.run = null;
      if (lifts(L, p) && p === best(L)) {
        var D = this.data();
        if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
        D.got[L.id] = v.pushes;
        D.seen[L.id] = 1;
        this.pendClear();
        GG.Save.save();
        v.pushes = 0; v.p = PSTART; v.high = 0;
        if (!this.nextLoad()) { this.finish(); this.render(true); return; }
        v.said += ' You found it in ' + D.got[L.id] + (D.got[L.id] === 1 ? ' push.' : ' pushes.');
      }
      v.stage = 'try';
      this.render(true);
    },
    finish: function () {
      var v = this.v, D = this.data(), G = this.got();
      if (this.doneToday()) return;
      var n = this.score(G), all = n === 3, pay = PAY_DAY + (all ? PAY_RIGHT : 0);
      D.days++; D.day = day();
      if (all) D.right++;
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done';
      v.said = (v.said ? v.said + ' ' : '') + 'That is all three lifted as high as they go. You found ' + n + ' of 3 in two pushes or fewer. \u2726 +' + pay + '.';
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
      var L = this.nextLoad(), G0 = this.got(), n = L ? order().filter(function (U2) { return U2.id in G0; }).length + 1 : 0;
      var ask = L ? (n === 1 && !v.pushes ? ' You always push down on the right end of the plank just as hard, but you can slide the pivot along under it.' : '') +
        (v.pushes ? '' : ' Load ' + n + ' of 3: ' + L.name + '. Where should the pivot go to lift it as high as you can?') : '';
      if (v.stage === 'run') this.say('Push\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'try' ? ask : (v.asked ? ' And a question about levers:' : '')));
      else if (v.stage === 'try') this.say(ask.slice(1) || 'Move the pivot, then push.');
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about levers:' : 'Those were today\u2019s loads. Come back tomorrow for three more.');
      this.renderButtons();
      var note = GG.$('lv-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length, sn = LOADS.filter(function (U2) { return D.seen[U2.id]; }).length;
        note.textContent = 'Days of lifting: ' + D.days + '. Days with every load found in two pushes or fewer: ' + D.right + '. Loads lifted: ' + sn + ' of ' + LOADS.length + '. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('lv-facts');
      if (fl && !fl.children.length) GG.LEVER_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('lv-guess'), pick = GG.$('lv-pick'), acts = GG.$('lv-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var L = v.stage === 'try' && this.nextLoad();
        gs.classList.toggle('hidden', !L);
        if (L) {
          var a = add(gs, '\u25c0 Pivot nearer the load', 'half', function () { self.move(-1); });
          a.disabled = v.p <= PMIN;
          var b = add(gs, 'Pivot further away \u25b6', 'half', function () { self.move(1); });
          b.disabled = v.p >= PMAX;
          add(gs, 'Push down!', 'primary wide', function () { self.push(); });
        }
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('lever-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var bb = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          bb.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-lever'); self.close(); });
      function add(el, label, cls, fn) { var bt = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); bt.addEventListener('click', fn); el.appendChild(bt); return bt; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('lv-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the sky behind, the grass and the low table */
      c.fillStyle = '#dff0f8'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#a8d48a'; c.fillRect(0, GY + 34, CW, CH - GY - 34);
      c.fillStyle = '#c49a68'; c.fillRect(60, GY, 480, 14);
      c.fillStyle = '#a87c50'; c.fillRect(60, GY + 12, 480, 3);
      c.fillStyle = '#8a6440'; c.fillRect(76, GY + 14, 10, 22); c.fillRect(514, GY + 14, 10, 22);
      /* which load is on show: the one being pushed, else the next, else the last one done */
      var L = v.run || (v.stage === 'try' ? this.nextLoad() : null), t = -1, p = v.p;
      if (!L && v.last) L = loadOf(v.last);
      if (!L) L = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        p = v.runP; t = Math.min(el, RUNT);
        if (el >= PUSHT) this.tell();
        if (el >= RUNT + 0.3) { this.finished(); this.draw(); return; }
      } else if (v.stage === 'done') p = best(L);
      var tilt = t < 0 ? (v.stage === 'done' ? downTilt(p) : restTilt(p)) : tiltAt(L, p, t);
      /* the places the pivot can go, marked on the table */
      c.fillStyle = 'rgba(90,60,30,0.5)';
      for (i = PMIN; i <= PMAX; i++) c.fillRect(pivX(i) - 1, GY + 2, 2, 8);
      /* a measuring stick on the left, with a flag at the highest she has lifted this load */
      var sx = 70, ly0 = GY - 4;
      c.fillStyle = '#f4e8b0'; c.fillRect(sx - 8, ly0 - 160, 14, 160);
      c.strokeStyle = 'rgba(110,90,50,0.8)'; c.lineWidth = 1; c.beginPath();
      for (i = 0; i <= 160; i += 10) { c.moveTo(sx - 8, ly0 - i + 0.5); c.lineTo(sx - 8 + (i % 50 === 0 ? 10 : 5), ly0 - i + 0.5); }
      c.stroke();
      if (v.high > 0 && v.stage !== 'done') {
        var fy = ly0 - v.high;
        c.strokeStyle = '#6a5a44'; c.lineWidth = 2; c.beginPath(); c.moveTo(sx + 6, fy); c.lineTo(sx + 22, fy); c.stroke();
        c.fillStyle = '#f2c230'; c.beginPath(); c.moveTo(sx + 22, fy); c.lineTo(sx + 36, fy - 6); c.lineTo(sx + 22, fy - 12); c.closePath(); c.fill();
      }
      /* the pivot block */
      var px = pivX(p);
      c.fillStyle = '#8a5a30'; c.beginPath(); c.moveTo(px - 22, GY); c.lineTo(px, PVY + 3); c.lineTo(px + 22, GY); c.closePath(); c.fill();
      c.fillStyle = '#a8703e'; c.beginPath(); c.moveTo(px - 10, GY); c.lineTo(px, PVY + 10); c.lineTo(px + 2, GY); c.closePath(); c.fill();
      /* the plank, turning on the pivot, with the load on its left end */
      var a = p * U, b = (LEN - p) * U;
      c.save(); c.translate(px, PVY); c.rotate(-tilt);
      c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(-a, 2, a + b, 6);
      c.fillStyle = '#d8b27a'; c.fillRect(-a, -6, a + b, 10);
      c.fillStyle = '#b8925a'; c.fillRect(-a, 2, a + b, 2);
      drawLoad(c, L.id, -a + 30, -6);
      /* her push on the right end: a hand pressing down, and an arrow */
      var pressing = t >= 0 && t < UPT;
      c.fillStyle = '#f2c8a0'; ell(c, b - 16, -16, 14, 10);
      c.fillStyle = '#e0b088'; c.fillRect(b - 26, -26, 6, 10); c.fillRect(b - 18, -28, 6, 10); c.fillRect(b - 10, -26, 6, 10);
      c.fillStyle = pressing ? '#c0392b' : 'rgba(192,57,43,0.55)';
      c.beginPath(); c.moveTo(b - 22, -62); c.lineTo(b - 10, -62); c.lineTo(b - 10, -44); c.lineTo(b - 2, -44); c.lineTo(b - 16, -30); c.lineTo(b - 30, -44); c.lineTo(b - 22, -44); c.closePath(); c.fill();
      c.restore();
      /* the words under the table */
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '800 14px Nunito, sans-serif'; c.fillStyle = '#3e5a2a';
      c.fillText('Load: ' + L.name.replace(/^the /, ''), 170, GY + 58);
      c.fillText('Pivot', px, GY + 26);
      c.fillText('Your push', 470, GY + 58);
      /* the three loads along the top, with a tick or a ring once lifted as high as it goes */
      var G = this.got(), O = order();
      c.font = '800 16px Nunito, sans-serif';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 104 + i * 196, done = o2.id in G;
        c.fillStyle = o2 === L ? 'rgba(240,176,48,0.35)' : 'rgba(255,255,255,0.75)';
        c.fillRect(tx - 92, 6, 184, 22);
        c.fillStyle = '#4a3a28'; c.fillText(cap(o2.name.replace(/^the /, '')), done ? tx - 10 : tx, 17, done ? 160 : 174);
        if (done) { var ok = G[o2.id] <= 2; c.fillStyle = ok ? '#4a9a3a' : '#c08a2a'; c.fillText(ok ? '\u2713' : '\u25cb', tx + 78, 17); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    init: function () { this.bind(); }
  };
  GG.tableBase(LV, { key: 'lever', pre: 'lv', hint: 'Near here there is a long plank on a pivot, with something heavy on one end. Can you lift it?', wait: WAIT, qs: QS, cw: CW, ch: CH });

  /* a load sitting on the plank, the middle of its bottom at (x, y) */
  function drawLoad(c, id, x, y) {
    c.save(); c.translate(x, y);
    if (id === 'can') {
      c.fillStyle = '#4a8ac0'; GG.roundRect(c, -16, -30, 32, 30, 5); c.fill();
      c.strokeStyle = '#4a8ac0'; c.lineWidth = 4; c.beginPath(); c.moveTo(-6, -30); c.quadraticCurveTo(0, -46, 8, -30); c.stroke();
      c.beginPath(); c.moveTo(14, -12); c.lineTo(32, -30); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(-12, -26, 5, 20);
    } else if (id === 'pumpkin') {
      c.fillStyle = '#e8862a'; ell(c, 0, -20, 26, 20);
      c.fillStyle = '#d0701a'; ell(c, -10, -20, 8, 19); ell(c, 10, -20, 8, 19);
      c.fillStyle = '#e8862a'; ell(c, 0, -20, 7, 19);
      c.fillStyle = '#4a7a2a'; c.fillRect(-2, -46, 5, 9);
    } else if (id === 'sack') {
      c.fillStyle = '#7a5a3a'; c.beginPath(); c.moveTo(-24, 0); c.quadraticCurveTo(-30, -26, -16, -46); c.lineTo(16, -46); c.quadraticCurveTo(30, -26, 24, 0); c.closePath(); c.fill();
      c.fillStyle = '#5a3e26'; c.fillRect(-16, -50, 32, 6);
      c.fillStyle = 'rgba(255,240,200,0.85)'; c.font = '800 10px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('COMPOST', 0, -20);
    } else if (id === 'stone') {
      c.fillStyle = '#8a8a86'; c.beginPath(); c.moveTo(-30, 0); c.quadraticCurveTo(-34, -30, -10, -40); c.quadraticCurveTo(18, -46, 30, -22); c.quadraticCurveTo(36, -4, 30, 0); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, -10, -30, 10, 5, -0.3);
      c.fillStyle = '#6e6e6a'; c.fillRect(6, -18, 3, 3); c.fillRect(-14, -10, 3, 3);
    } else {
      c.fillStyle = '#8a5a30'; GG.roundRect(c, -40, -30, 80, 30, 14); c.fill();
      c.fillStyle = '#c89a62'; ell(c, 34, -15, 8, 14);
      c.strokeStyle = '#8a5a30'; c.lineWidth = 1.5; c.beginPath(); c.ellipse(34, -15, 4, 8, 0, 0, TAU); c.stroke();
      c.strokeStyle = 'rgba(60,36,16,0.5)'; c.beginPath(); c.moveTo(-30, -22); c.lineTo(20, -22); c.moveTo(-34, -10); c.lineTo(16, -10); c.stroke();
    }
    c.restore();
  }
  void LV;
})(window.GG = window.GG || {});
