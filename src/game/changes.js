/* Guin's Garden - v1.114: Can it change back?

   A little table with a row of things being changed: an ice cube on a
   saucer, a spoon of salt by a glass of water, a pile of sand by another,
   a pan of water steaming on a camping stove, a strip of paper in a metal
   dish, a steel nail in a damp jar, and a glass of vinegar by a pot of
   bicarbonate of soda. Each day there are four changes, two that can be
   undone and two that cannot, in the day's own order. She sees the change
   (before and after), says whether it can change back, then watches as it
   is changed back (freezing, evaporating, sieving, condensing) or as the
   new material that was made stays just as it is.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Reversible changes of state":
     "Changes of state are reversible changes whereby the material that has
     been changed can return to its original state"; "Melting, freezing,
     evaporation and condensation are examples of reversible changes of
     state"; melting is reversed by freezing and evaporation by
     condensation; a misconception is that ice, water and steam are three
     different substances, when they are all water.
   - Oak, "More reversible changes": "If a change is reversible, it can be
     undone or changed back to its original state"; "A mixture is material
     that contains two or more different substances, which can be
     physically separated"; "When a soluble solid dissolves, it is broken
     down to become so tiny we can no longer see it, but it is still
     there"; "Dissolving is a reversible process. Evaporation can be used to
     recover soluble solids from solutions"; filtering cannot recover a
     dissolved solid; sieving separates an insoluble solid from a liquid.
   - Oak, "Burning: an irreversible change": "For burning to take place
     there has to be fuel, oxygen and a high enough temperature"; "When
     things burn, new materials are usually formed"; "Burning is a change
     that cannot be reversed"; smoke and water vapour are not the same.
   - Oak, "Rusting: an irreversible change": "Rust is a new material that is
     formed when iron or steel is exposed to oxygen in the air and water";
     it is reddish brown and rough; "Rusting is an irreversible change
     whereby the original material cannot easily be recovered"; rusting is
     often very slow, and does not happen only in water.
   - Oak, "More irreversible changes": "When vinegar and bicarbonate of soda
     are mixed, this produces a new material in the form of carbon dioxide
     gas"; it is an irreversible change; a misconception is that the bubbles
     are air; bicarbonate of soda makes bread, batter and cakes rise.
   - Royal Society of Chemistry, "Irreversible changes - That's chemistry!"
     (Jan Rees): some changes form new materials, and this kind of change is
     not usually reversible; removing rust by scraping is not a reversible
     process.

   Sparkles: 1 for each day's four, 1 more when all four answers were
   right, and 1 for each of seven questions answered (one a day, after the
   four). Saved: Save.data.changes = { days, right (days with all four
   right), best, day, got (that day's answers), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the pulley lift */
  var WAIT = 1305;
  var CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_RIGHT = 1, PER_DAY = 4;

  /* the changes: what happens, whether it can be undone, how, and why */
  var CHANGES = [
    { id: 'ice', name: 'Ice cube', rev: true, what: 'An ice cube melts into a puddle of water.', did: 'melts', back: 'Freeze it',
      says: 'Yes! Melting is a change of state, and it can be undone: put the water in the freezer and it freezes back into ice. Ice and water are both water.' },
    { id: 'salt', name: 'Salt', rev: true, what: 'A spoon of salt is stirred into a glass of water, and it dissolves.', did: 'dissolves', back: 'Let the water evaporate',
      says: 'Yes! When salt dissolves it breaks into pieces too tiny to see, but it is still there. Pour the salty water into a dish and leave it somewhere warm: the water evaporates, and the salt is left behind.' },
    { id: 'sand', name: 'Sand', rev: true, what: 'Sand is stirred into a glass of water, making a muddy mixture.', did: 'mixed', back: 'Pour it through a sieve',
      says: 'Yes! Sand and water make a mixture, and a mixture can be separated again. Pour it through a sieve: the sand stays in the sieve, and the water runs through.' },
    { id: 'steam', name: 'Steam', rev: true, what: 'Water in a pan is heated, and it turns into water vapour that rises away.', did: 'evaporates', back: 'Let it touch something cold',
      says: 'Yes! Evaporating is a change of state, and condensing undoes it. Hold a cold lid over the pan: the water vapour touches it and condenses back into drops of water.' },
    { id: 'paper', name: 'Paper', rev: false, what: 'A grown-up lights a strip of paper in a metal dish, and it burns.', did: 'burns',
      says: 'No. Burning makes new materials, like the smoke and the ash, and it cannot be reversed: there is no way to turn them back into paper.' },
    { id: 'nail', name: 'Nail', rev: false, what: 'A shiny steel nail is left in a damp jar for a few weeks, and it goes rusty.', did: 'rusts',
      says: 'No. Rust is a new, reddish brown material, made when steel meets water and oxygen from the air. The steel cannot easily be got back: even scraping the rust off does not turn it back into steel.' },
    { id: 'fizz', name: 'Fizz', rev: false, what: 'Vinegar is poured onto bicarbonate of soda, and it fizzes up.', did: 'fizzes',
      says: 'No. The bubbles are not air: they are a new material, carbon dioxide gas, and the change cannot be undone.' }
  ];
  var SAYS = { yes: 'Yes, it can change back', no: 'No, it cannot' };
  /* the change back is shown in this long, then the picture holds */
  var RUN = 3.0, HOLD = 2.0;

  var QS = [
    { id: 'rev', q: 'What is a reversible change?',
      opts: ['One that can be undone, so the material goes back to how it was', 'One that happens very quickly', 'One that makes a new material'], right: 0,
      why: 'If a change is reversible, it can be undone or changed back. If it is irreversible, it cannot.' },
    { id: 'which', q: 'Which of these changes can be undone?',
      opts: ['Ice melting', 'Paper burning', 'A nail rusting'], right: 0,
      why: 'Melting is a change of state, and freezing undoes it. Burning and rusting make new materials, and cannot be reversed.' },
    { id: 'salt', q: 'Salt has dissolved in a glass of water. How can you get the salt back?',
      opts: ['Let the water evaporate', 'Pour it through a sieve', 'Stir it faster'], right: 0,
      why: 'Dissolved salt is too tiny to catch in a sieve or a filter, but it is still there. When the water evaporates, the salt is left behind.' },
    { id: 'cond', q: 'Which change undoes evaporation?',
      opts: ['Condensation', 'Melting', 'Burning'], right: 0,
      why: 'Evaporation turns liquid water into water vapour, and condensation turns the vapour back into liquid water.' },
    { id: 'fire', q: 'What does burning need?',
      opts: ['Fuel, oxygen and a high enough temperature', 'Water, salt and heat', 'Fuel, water and wind'], right: 0,
      why: 'For burning to take place there has to be fuel, oxygen and a high enough temperature.' },
    { id: 'rust', q: 'What does iron or steel need to go rusty?',
      opts: ['Water and oxygen from the air', 'Only water', 'Only sunshine'], right: 0,
      why: 'Rust forms when iron or steel meets water and oxygen from the air. It is usually a slow change.' },
    { id: 'gas', q: 'Vinegar is mixed with bicarbonate of soda. What are the bubbles?',
      opts: ['Carbon dioxide gas, a new material', 'Air', 'Water vapour'], right: 0,
      why: 'The bubbles are carbon dioxide, a new material that was not there before, so the change cannot be undone.' }
  ];

  GG.CHANGE_FACTS = [
    'If a change is reversible, it can be undone, so the material can go back to how it was. If it is irreversible, it cannot be changed back.',
    'Changes of state are reversible. Freezing undoes melting, and condensing undoes evaporating. Ice, liquid water and water vapour are all water.',
    'Dissolving is reversible. When salt dissolves it breaks into pieces too tiny to see, but it is still there: let the water evaporate, and the salt is left behind. Filtering cannot get it back.',
    'A mixture, like sand stirred into water, can be separated again. A sieve keeps the sand and lets the water through.',
    'Burning is irreversible. It needs fuel, oxygen and a high enough temperature, and it usually makes new materials. Smoke is not the same as water vapour.',
    'Rust is a new, reddish brown, rough material that forms when iron or steel meets oxygen from the air and water. It is usually slow, and scraping rust off does not turn it back into steel.',
    'When vinegar meets bicarbonate of soda, the bubbles are a new material, carbon dioxide gas, not air. The carbon dioxide from bicarbonate of soda is what helps bread and cakes rise.',
    'Only try burning or heating things with a grown-up.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function chOf(id) { for (var i = 0; i < CHANGES.length; i++) if (CHANGES[i].id === id) return CHANGES[i]; return null; }
  /* today's four: in the day's own order, two that can change back and two that cannot */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('changes-order', CHANGES.length) : CHANGES.map(function (x, i) { return i; }), out = [], r = 0, n = 0;
    for (var i = 0; i < o.length && out.length < PER_DAY; i++) {
      var C = CHANGES[o[i]];
      if (C.rev && r < 2) { out.push(C); r++; } else if (!C.rev && n < 2) { out.push(C); n++; }
    }
    return out;
  }

  /* ------------------------------------------------------------------ */
  var CN = GG.Changes = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, changes: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CHANGES: CHANGES, SAYS: SAYS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    data: function () {
      var d = GG.Save.data;
      if (!d.changes || typeof d.changes !== 'object') d.changes = {};
      var s = d.changes;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextChange: function () { var G = this.got(), O = order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
    score: function (G) { var n = 0, O = order(); for (var i = 0; i < O.length; i++) if (G[O[i].id] === (O[i].rev ? 'yes' : 'no')) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 42, 300, -1180, 3, true, 2); },
    labelOf: function () { return ['TRY', 'change-back table']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the change-back table' : 'Tap to look at today\u2019s change-back table';
    },

    /* ---------- in the world ---------- */
    /* a table with an ice cube on a saucer, a glass of water and a rusty nail, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        /* a saucer with an ice cube, a glass of water, a jar with a nail */
        c.fillStyle = '#e8eef4'; ell(c, -13, -15, 7, 2);
        c.fillStyle = '#bfe4f4'; c.fillRect(-16, -21, 6, 6);
        c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(-15, -20, 2, 2);
        c.fillStyle = 'rgba(200,230,250,0.75)'; c.fillRect(-3, -26, 7, 12);
        c.fillStyle = 'rgba(90,150,210,0.55)'; c.fillRect(-3, -21, 7, 7);
        c.fillStyle = 'rgba(220,230,220,0.7)'; c.fillRect(9, -24, 8, 10);
        c.fillStyle = '#a0522d'; c.fillRect(12.3, -23, 1.6, 8);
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
      GG.UI.open('screen-changes');
      var body = document.querySelector('#screen-changes .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    /* nothing on the card is moving */
    still: function () { return this.v.stage !== 'run'; },

    /* ---------- what she does ---------- */
    guess: function (k) {
      var v = this.v, C = this.nextChange();
      if (!v || v.stage !== 'guess' || !C || !SAYS[k] || !this.canStart()) return;
      var D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[C.id] = k;
      GG.Save.save();
      v.stage = 'run'; v.run = C; v.runT0 = Date.now(); v.last = C.id; v.told = false;
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    tell: function () {
      var v = this.v, C = v && v.run;
      if (!v || !C || v.told) return;
      v.told = true;
      var said = this.got()[C.id];
      v.said = (said === (C.rev ? 'yes' : 'no') ? 'Right! ' : 'Not quite. ') + C.says;
      this.say(v.said);
    },
    finished: function () {
      var v = this.v, C = v && v.run;
      if (!v || v.stage !== 'run' || !C) return;
      this.tell();
      v.run = null;
      if (!this.nextChange()) this.finish();
      else v.stage = 'guess';
      this.render(true);
    },
    finish: function () {
      var v = this.v, D = this.data(), G = this.got();
      if (this.doneToday()) return;
      var n = this.score(G), all = n === PER_DAY, pay = PAY_DAY + (all ? PAY_RIGHT : 0);
      D.days++; D.day = day();
      if (all) D.right++;
      if (n > D.best) D.best = n;
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done';
      v.said = (v.said ? v.said + ' ' : '') + 'That is all four changes for today. You said ' + n + ' of 4 right. \u2726 +' + pay + '.';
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
      var C = this.nextChange(), G0 = this.got(), n = C ? order().filter(function (U) { return U.id in G0; }).length + 1 : 0;
      var ask = C ? (n === 1 ? ' Some changes can be undone, so the material goes back to how it was. Others make something new, and cannot. Look at each change, and say whether it can change back.' : '') +
        ' Change ' + n + ' of 4: ' + C.what + ' Can it change back?' : '';
      if (v.stage === 'run') this.say(v.run && v.run.rev ? 'Changing it back\u2026' : 'Trying to change it back\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about changes:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about changes:' : 'Those were today\u2019s four changes. Come back tomorrow for four more.');
      this.renderButtons();
      var note = GG.$('cn-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days at the change-back table: ' + D.days + '. Days with all four right: ' + D.right + '. Best: ' + D.best + ' of 4. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('cn-facts');
      if (fl && !fl.children.length) GG.CHANGE_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('cn-guess'), pick = GG.$('cn-pick'), acts = GG.$('cn-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var C = v.stage === 'guess' && this.nextChange();
        gs.classList.toggle('hidden', !C);
        if (C) ['yes', 'no'].forEach(function (k) { add(gs, SAYS[k], 'half', function () { self.guess(k); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('changes-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-changes'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('cn-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the wall and the table top */
      c.fillStyle = '#f0ebe0'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(150,120,80,0.08)'; for (i = 0; i < CW; i += 24) c.fillRect(i, 0, 1, CH);
      c.fillStyle = '#c49a68'; c.fillRect(0, 252, CW, CH - 252);
      c.fillStyle = '#a87c50'; c.fillRect(0, 252, CW, 4);
      /* which change is on show: the one being changed back, else the next, else the last one done */
      var C = v.run || (v.stage === 'guess' ? this.nextChange() : null), t = -1;
      if (!C && v.last) C = chOf(v.last);
      if (!C) C = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === C.id) t = RUN;
      var b = t < 0 ? 0 : ease(t / RUN);
      /* before and after, with the change between them */
      panel(c, 20, 40, 'Before');
      panel(c, 350, 40, t < 0 ? 'After' : (C.rev ? (b < 1 ? 'Changing back' : 'Back again!') : 'After'));
      pic(c, C.id, 135, PY, 0, 0);
      if (t < 0 || !C.rev) pic(c, C.id, 465, PY, 1, t < 0 ? 0 : b);
      else back(c, C.id, 465, PY, b);
      c.fillStyle = '#4a3a28'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 15px Nunito, sans-serif';
      c.fillText(C.did, 300, 116);
      arrowR(c, 268, 138, 332, '#c07a2a');
      /* the change back: how, and whether it worked */
      if (t >= 0) {
        c.font = '800 16px Nunito, sans-serif';
        if (C.rev) {
          c.fillStyle = '#3e6a2a'; c.fillText(C.back + (b >= 1 ? ': it changes back!' : '\u2026'), 300, 290);
          arrowL(c, 332, 168, 268, '#4a9a3a', b);
        } else if (b > 0.3) {
          c.fillStyle = '#b0583a'; c.fillText('It cannot change back: a new material was made.', 300, 290);
          c.strokeStyle = '#c0392b'; c.lineWidth = 6; c.lineCap = 'round';
          var k = Math.min(1, (b - 0.3) / 0.4);
          c.beginPath(); c.moveTo(286, 156); c.lineTo(286 + 28 * k, 156 + 28 * k); c.stroke();
          if (k >= 1) { c.beginPath(); c.moveTo(314, 156); c.lineTo(286, 184); c.stroke(); }
        }
      } else {
        c.font = '800 16px Nunito, sans-serif'; c.fillStyle = '#4a3a28';
        c.fillText('Can it change back?', 300, 290);
      }
      /* the four changes along the top, with a tick or a cross once done */
      var G = this.got(), O = order(), running = v.stage === 'run';
      c.font = '800 13px Nunito, sans-serif';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 78 + i * 148, done = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === C ? 'rgba(240,176,48,0.45)' : 'rgba(255,255,255,0.8)';
        c.fillRect(tx - 70, 6, 140, 22);
        c.fillStyle = '#4a3a28'; c.fillText(o2.name, done ? tx - 8 : tx, 17);
        if (done) { var ok = G[o2.id] === (o2.rev ? 'yes' : 'no'); c.fillStyle = ok ? '#4a9a3a' : '#b0583a'; c.fillText(ok ? '\u2713' : '\u2717', tx + 56, 17); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    init: function () { this.bind(); }
  };
  GG.tableBase(CN, { key: 'changes', pre: 'cn', hint: 'Near here there is a table of things that change. Can they change back?', wait: WAIT, qs: QS, cw: CW, ch: CH });

  /* where the pictures stand in their panels */
  var PY = 206;
  function panel(c, x, y, label) {
    c.fillStyle = 'rgba(255,255,255,0.55)'; GG.roundRect(c, x, y, 230, 204, 14); c.fill();
    c.strokeStyle = 'rgba(160,130,90,0.5)'; c.lineWidth = 2; GG.roundRect(c, x, y, 230, 204, 14); c.stroke();
    c.fillStyle = '#6a5a44'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 14px Nunito, sans-serif';
    c.fillText(label, x + 115, y + 16);
  }
  function arrowR(c, x0, y, x1, col) {
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x0, y); c.lineTo(x1 - 10, y); c.stroke();
    c.beginPath(); c.moveTo(x1, y); c.lineTo(x1 - 12, y - 8); c.lineTo(x1 - 12, y + 8); c.closePath(); c.fill();
  }
  function arrowL(c, x0, y, x1, col, f) {
    var xe = x0 + (x1 - x0) * clamp(f * 1.4, 0, 1);
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x0, y); c.lineTo(xe + 10, y); c.stroke();
    c.beginPath(); c.moveTo(xe, y); c.lineTo(xe + 12, y - 8); c.lineTo(xe + 12, y + 8); c.closePath(); c.fill();
  }
  /* a saucer, a glass, a pan, a dish or a jar, standing at (x, y) */
  function saucer(c, x, y) { c.fillStyle = '#e8eef4'; ell(c, x, y, 58, 12); c.fillStyle = '#d4dce4'; ell(c, x, y - 2, 44, 7); }
  function glass(c, x, y, h, water, tint) {
    c.fillStyle = tint || 'rgba(90,150,210,0.5)'; c.fillRect(x - 30, y - water, 60, water);
    c.strokeStyle = 'rgba(120,150,180,0.9)'; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(x - 32, y - h); c.lineTo(x - 30, y); c.lineTo(x + 30, y); c.lineTo(x + 32, y - h); c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x - 24, y - h + 8, 5, h - 16);
  }
  function grains(c, x, y, w, h, col, seed, n) {
    c.fillStyle = col;
    for (var i = 0; i < n; i++) { var a = GG.hash2 ? GG.hash2(i, seed, 7) : (i * 0.37 % 1), b2 = GG.hash2 ? GG.hash2(seed, i, 11) : (i * 0.61 % 1); c.fillRect(x + (a - 0.5) * w * (1 - b2 * 0.6), y - b2 * h, 2.2, 2.2); }
  }
  /* each change's picture: s 0 before, 1 after; f is how far an irreversible one has been tried */
  function pic(c, id, x, y, s, f) {
    var i;
    if (id === 'ice') {
      saucer(c, x, y);
      if (s > 0) { c.fillStyle = 'rgba(110,170,220,0.55)'; ell(c, x, y - 3, 40 * s, 7 * s); }
      var e = 46 * (1 - s);
      if (e > 2) { c.fillStyle = '#c4e6f6'; c.fillRect(x - e / 2, y - 4 - e, e, e); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(x - e / 2 + 5, y - e, e * 0.2, e * 0.2); c.strokeStyle = '#8ec4e0'; c.lineWidth = 1.5; c.strokeRect(x - e / 2, y - 4 - e, e, e); }
    } else if (id === 'salt' || id === 'sand') {
      var sand = id === 'sand';
      glass(c, x + 30, y, 110, 80, sand && s > 0 ? 'rgba(170,140,90,0.6)' : null);
      if (sand && s > 0) grains(c, x + 30, y - 2, 56, 70, '#b89660', 3, 90);
      if (s === 0) {
        /* a spoonful of salt, or a little pile of sand, beside the glass */
        if (sand) { c.fillStyle = '#d8b878'; c.beginPath(); c.moveTo(x - 80, y); c.quadraticCurveTo(x - 55, y - 44, x - 30, y); c.closePath(); c.fill(); grains(c, x - 55, y - 2, 40, 26, '#b89660', 5, 50); }
        else { c.fillStyle = '#9aa0a8'; c.fillRect(x - 84, y - 30, 40, 5); ell(c, x - 44, y - 28, 18, 9); c.fillStyle = '#ffffff'; ell(c, x - 44, y - 32, 14, 7); grains(c, x - 44, y - 30, 22, 8, '#e4e8ec', 9, 30); }
      } else if (!sand) {
        c.fillStyle = '#4a3a28'; c.font = '800 12px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('salty water', x + 30, y - 120);
      }
    } else if (id === 'steam') {
      /* a little camping stove under a pan */
      c.fillStyle = '#5a5e62'; c.fillRect(x - 40, y - 16, 80, 16);
      c.fillStyle = '#e8743a'; if (s > 0) { ell(c, x - 12, y - 18, 6, 4); ell(c, x + 12, y - 18, 6, 4); }
      c.fillStyle = '#8a9098'; c.fillRect(x - 50, y - 62, 100, 42); c.fillRect(x + 50, y - 58, 34, 6);
      c.fillStyle = 'rgba(90,150,210,0.7)'; c.fillRect(x - 46, y - 56 + 18 * s, 92, 32 - 18 * s);
      if (s > 0) {
        c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 4; c.lineCap = 'round';
        for (i = 0; i < 3; i++) { var sx = x - 26 + i * 26; c.beginPath(); c.moveTo(sx, y - 70); c.bezierCurveTo(sx - 12, y - 90, sx + 12, y - 104, sx, y - 126); c.stroke(); }
      }
    } else if (id === 'paper') {
      c.fillStyle = '#8a9098'; ell(c, x, y - 4, 60, 12); c.fillStyle = '#a8aeb4'; ell(c, x, y - 7, 50, 8);
      if (s === 0) { c.fillStyle = '#fbf6ea'; c.save(); c.translate(x, y - 12); c.rotate(-0.08); c.fillRect(-36, -6, 72, 10); c.restore(); }
      else {
        /* grey and black ash where the paper was, and smoke going up */
        c.fillStyle = '#3a3a3a'; ell(c, x - 8, y - 10, 24, 5); c.fillStyle = '#7a7a7a'; ell(c, x + 14, y - 10, 16, 4);
        c.fillStyle = 'rgba(130,130,130,' + (0.3 - 0.12 * f) + ')';
        for (i = 0; i < 5; i++) ell(c, x - 4 + Math.sin(i * 1.7 + f * 6) * 9, y - 30 - i * 18, 8 + i * 3, 6 + i * 2);
        label(c, 'ash and smoke', x, y + 22);
      }
    } else if (id === 'nail') {
      c.fillStyle = 'rgba(220,232,224,0.55)'; c.fillRect(x - 32, y - 120, 64, 120);
      c.strokeStyle = 'rgba(140,160,150,0.9)'; c.lineWidth = 2.5; c.strokeRect(x - 32, y - 120, 64, 120);
      c.fillStyle = 'rgba(90,150,210,0.25)'; c.fillRect(x - 30, y - 18, 60, 16);
      c.save(); c.translate(x, y - 60); c.rotate(0.25);
      c.fillStyle = s ? '#8a4a24' : '#b8c0c8'; c.fillRect(-3, -44, 6, 82); c.fillRect(-10, -48, 20, 6);
      if (s) { c.fillStyle = '#b0602c'; for (i = 0; i < 9; i++) ell(c, (i % 2 ? 2 : -2), -36 + i * 9, 4, 3); }
      else { c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(-2, -40, 1.5, 70); }
      c.restore();
      if (s) label(c, 'rust', x, y + 22);
    } else if (id === 'fizz') {
      glass(c, x + 30, y, 110, s ? 56 : 40, 'rgba(230,220,180,0.55)');
      if (s) {
        c.fillStyle = 'rgba(255,255,255,0.9)';
        for (i = 0; i < 26; i++) { var a = GG.hash2 ? GG.hash2(i, 3, 5) : 0.5, h = GG.hash2 ? GG.hash2(5, i, 9) : 0.5; ell(c, x + 30 + (a - 0.5) * 54, y - 56 - h * 40 + Math.sin(f * 9 + i) * 3, 4 + h * 3, 4 + h * 3); }
        label(c, 'bubbles of carbon dioxide', x, y + 22);
      } else {
        /* a pot of bicarbonate of soda beside the vinegar */
        c.fillStyle = '#e8e4dc'; c.fillRect(x - 86, y - 40, 44, 40); c.fillStyle = '#4a90c8'; c.fillRect(x - 86, y - 30, 44, 14);
        c.fillStyle = '#ffffff'; c.font = '800 9px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('BICARB', x - 64, y - 23);
        label(c, 'vinegar', x + 30, y + 22);
      }
    }
  }
  /* changing a reversible one back: r goes from 0 (just changed) to 1 (back again) */
  function back(c, id, x, y, r) {
    var i;
    if (id === 'ice') {
      /* frost round it, as in the freezer, and the cube grows back */
      c.fillStyle = 'rgba(200,230,250,' + (0.5 * Math.sin(Math.PI * r)) + ')'; GG.roundRect(c, x - 106, y - 136, 212, 150, 12); c.fill();
      pic(c, 'ice', x, y, 1 - r, 0);
      label(c, 'freezing', x, y + 22);
    } else if (id === 'salt') {
      /* a shallow dish of salty water in the warm: the water goes, white salt is left */
      c.fillStyle = '#e8eef4'; ell(c, x, y - 6, 74, 16);
      c.fillStyle = 'rgba(90,150,210,' + (0.55 * (1 - r)) + ')'; ell(c, x, y - 8, 62 * (1 - r * 0.4), 10 * (1 - r * 0.4));
      c.fillStyle = '#ffffff'; for (i = 0; i < 30 * r; i++) { var a = GG.hash2 ? GG.hash2(i, 2, 3) : 0.5, b2 = GG.hash2 ? GG.hash2(4, i, 6) : 0.5; c.fillRect(x + (a - 0.5) * 100, y - 12 + (b2 - 0.5) * 14, 3, 3); }
      c.fillStyle = 'rgba(255,200,80,0.9)'; ell(c, x + 80, y - 130, 16, 16);
      label(c, r >= 1 ? 'the salt is left' : 'evaporating', x, y + 22);
    } else if (id === 'sand') {
      /* a sieve over a bowl: the sand stays, the water runs through */
      c.fillStyle = '#e8eef4'; ell(c, x, y - 8, 64, 14); c.fillStyle = 'rgba(90,150,210,0.6)'; ell(c, x, y - 10, 50 * r, 8 * r);
      c.strokeStyle = '#7a7e84'; c.lineWidth = 2; c.beginPath(); c.arc(x, y - 92, 52, 0.1, Math.PI - 0.1); c.stroke();
      c.beginPath(); c.moveTo(x + 52, y - 92); c.lineTo(x + 92, y - 100); c.stroke();
      c.strokeStyle = 'rgba(122,126,132,0.5)'; c.lineWidth = 1;
      for (i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(x + i * 11, y - 92); c.lineTo(x + i * 9, y - 46); c.stroke(); }
      c.fillStyle = '#d8b878'; ell(c, x, y - 52 - 6 * r, 30 * (0.4 + 0.6 * r), 8 * (0.4 + 0.6 * r));
      if (r < 1) { c.fillStyle = 'rgba(90,150,210,0.6)'; for (i = 0; i < 4; i++) ell(c, x - 12 + i * 8, y - 38 + ((r * 4 + i * 0.3) % 1) * 24, 2.5, 3.5); }
      label(c, r >= 1 ? 'sand in the sieve, water in the bowl' : 'sieving', x, y + 22);
    } else if (id === 'steam') {
      /* the vapour meets a cold lid and drops of water form on it */
      pic(c, 'steam', x, y, 1, 0);
      c.fillStyle = '#b8c4cc'; c.fillRect(x - 60, y - 120, 120, 10); c.fillRect(x - 8, y - 128, 16, 8);
      c.fillStyle = 'rgba(90,150,210,0.85)';
      for (i = 0; i < Math.round(9 * r); i++) ell(c, x - 48 + i * 12, y - 106 + (i % 2) * 4, 3.5, 4.5);
      label(c, r >= 1 ? 'drops of water again' : 'condensing', x, y + 22);
    }
  }
  function label(c, s, x, y) { c.fillStyle = '#4a3a28'; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); }
  void CN;
})(window.GG = window.GG || {});
