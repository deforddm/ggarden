/* Guin's Garden - v1.110: The circuit detective.

   A little table with a circuit board on it: a battery, a bulb in its
   holder or a buzzer, a switch and two wires with crocodile clips. Each
   day there are three circuits that do not work, out of seven, each with
   one thing wrong: a wire not joined on, both wires on the same end of the
   battery, the switch left open, a buzzer the wrong way round, a clip on
   the plastic and not the metal, no battery at all, or a bulb that is
   itself broken. She looks closely, picks the fix from three, and if it is
   right the bulb lights up or the buzzer buzzes.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Troubleshooting problems with
     circuits": "A circuit will not work if it is not part of a complete
     loop with a battery"; "Buzzers only work if they are connected in the
     correct direction"; "To solve problems with circuits, scientists test
     whether they are connected correctly and whether the components work";
     "Electricians check if circuits have been built incorrectly and with
     improper wiring"; "An electrical circuit is a closed loop or path that
     electricity can flow through to make a component work"; "A complete
     electrical circuit is made when all components are connected together
     correctly and there are no breaks in the circuit"; common
     misconceptions: "one wire to battery; connections to the same end of
     the battery", "wires the wrong way round; not connecting clips to
     metal"; teacher tips: "only change one thing at a time", "Use a
     working circuit as a 'test circuit' to check components which may not
     work"; quiz: not all circuits need a cell or battery (another source
     of power will do); "Make sure your hands are dry if handling electrical
     appliances"; "Don't use electrical appliances in bathrooms".
   - Oak National Academy, KS2 science, "Switches": "Switches can break a
     circuit by making a space between components where the electricity
     cannot flow"; "A switch is part of an electrical circuit than can stop
     or allow electricity to flow"; a circuit won't work when "the wires
     are both connected to the same end of the cell"; a buzzer is the wrong
     way when "The negative connector is connected closest to the positive
     end of the cell".
   - UK Power Networks, Power Up, "Conductors and insulators": "Some types
     of rubber, glass and plastic are really good insulators" (as in the
     bulb tester).
   - Science Buddies, "Which Materials Conduct Electricity?": "electricity
     from wall outlets is very dangerous" (as in the bulb tester).

   The circuits are the game's own pictures of the faults those lessons
   name. Sparkles: 1 for each day's three circuits, 1 more when all three
   were fixed at the first try, and 1 for each of seven questions answered
   (one a day, after the circuits). Saved: Save.data.circuits = { days,
   right (days with all three at the first try), best, seen (each fault
   ever fixed), day, got (that day's: true when fixed at the first try,
   false when it took more), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after solid, liquid or gas */
  var WAIT = 1185;
  var CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_RIGHT = 1;

  /* the fixes she can choose from, and why each one is no help when it is not the fault */
  var FIXES = {
    loose: { say: 'Join the loose wire on', not: 'Every wire is already joined on.' },
    sameEnd: { say: 'Move one wire to the other end of the battery', not: 'The wires already go to the two different ends of the battery.' },
    sw: { say: 'Close the switch', not: 'The switch is already closed.' },
    buzzer: { say: 'Turn the buzzer round', not: 'The buzzer is already the right way round, with its + joined to the + end of the battery.' },
    clip: { say: 'Put the clip on the metal part', not: 'Every clip is already on metal.' },
    cell: { say: 'Put a battery in the loop', not: 'There is already a battery in the loop.' },
    bulb: { say: 'Swap in a bulb that works', not: 'The bulb is fine: look, the thin wire inside it is all in one piece.' }
  };
  /* the circuits: which thing is wrong, and whether it has a bulb or a buzzer */
  var FAULTS = [
    { id: 'loose', name: 'The loose wire', comp: 'bulb',
      says: 'One wire was not joined on, so there was a break in the loop. A circuit only works when it is complete: every part joined on, with no breaks.' },
    { id: 'sameEnd', name: 'The same end', comp: 'bulb',
      says: 'Both wires went to the same end of the battery, so the loop did not go through the battery. Each end of the battery needs its own wire.' },
    { id: 'sw', name: 'The open switch', comp: 'buzzer',
      says: 'The switch was open. An open switch makes a space where electricity cannot flow, so the circuit is broken. Closing it makes the loop complete.' },
    { id: 'buzzer', name: 'The silent buzzer', comp: 'buzzer',
      says: 'The buzzer was the wrong way round. A buzzer only works when it is connected the right way, with its + connector joined to the + end of the battery.' },
    { id: 'clip', name: 'The plastic clip', comp: 'bulb',
      says: 'A clip was on the plastic part of the bulb holder, not on the metal. Plastic is an insulator: it does not let electricity through, so clips must go on metal.' },
    { id: 'cell', name: 'No battery', comp: 'buzzer',
      says: 'There was no battery. A circuit will not work unless it is part of a complete loop with a battery, or another source of power.' },
    { id: 'bulb', name: 'The broken bulb', comp: 'bulb',
      says: 'The bulb itself was broken: the thin wire inside it had snapped. Scientists test whether the parts work as well as how they are joined, and a circuit that works is a good way to test a bulb.' }
  ];
  var FIX_ORDER = ['loose', 'sameEnd', 'sw', 'buzzer', 'clip', 'cell', 'bulb'];
  /* the fix takes this long to happen, then the bulb lights or the buzzer buzzes for a moment */
  var FIXT = 1.1, GLOW = 1.4, HOLD = 0.5;

  var QS = [
    { id: 'what', q: 'What is an electrical circuit?',
      opts: ['A closed loop that electricity can flow through', 'Any long piece of wire, even one with nothing on the ends', 'A battery on its own'], right: 0,
      why: 'An electrical circuit is a closed loop or path that electricity can flow through to make something work, like a bulb or a buzzer.' },
    { id: 'complete', q: 'When is a circuit complete?',
      opts: ['When every part is joined on correctly, with no breaks', 'When it has lots of wires and the biggest battery you can find', 'When the battery is new'], right: 0,
      why: 'A complete circuit is made when all its parts are connected together correctly and there are no breaks in it.' },
    { id: 'switch', q: 'What does a switch do when it is off?',
      opts: ['It makes a space where electricity cannot flow', 'It makes the battery stronger so it lasts longer', 'It turns the wires into plastic'], right: 0,
      why: 'A switch can stop or allow electricity to flow. When it is off, it makes a space in the circuit where electricity cannot flow.' },
    { id: 'buzz', q: 'Everything is joined up, but the buzzer is quiet. What could be wrong?',
      opts: ['It is connected the wrong way round', 'It is too loud for people to be able to hear it', 'Buzzers never work in circuits'], right: 0,
      why: 'A buzzer only works when it is connected the right way round.' },
    { id: 'test', q: 'How do scientists solve problems with circuits?',
      opts: ['They test how the parts are connected, and whether each part works', 'They give the circuit a shake', 'They add more and more batteries'], right: 0,
      why: 'Scientists test whether the parts are connected correctly and whether the parts work. A circuit that works is a good way to test a part, like a bulb.' },
    { id: 'one', q: 'When you look for a fault in a circuit, how many things should you change at a time?',
      opts: ['Just one', 'Everything at once', 'None at all'], right: 0,
      why: 'Change only one thing at a time. Then you know which change fixed it.' },
    { id: 'safe', q: 'Which is a safe rule with electricity?',
      opts: ['Make sure your hands are dry before you touch anything electrical', 'Use electrical things in the bath', 'Play with the sockets in the wall'], right: 0,
      why: 'Make sure your hands are dry when you handle anything electrical, and do not use electrical things in the bathroom. The electricity from sockets in the wall is very dangerous.' }
  ];

  GG.CIRCUIT_FACTS = [
    'An electrical circuit is a closed loop or path that electricity can flow through to make something work, like a bulb or a buzzer.',
    'A circuit is complete when all its parts are connected together correctly and there are no breaks. It will not work unless it is part of a complete loop with a battery, or another source of power.',
    'A switch can stop or allow electricity to flow. When it is off, it makes a space where the electricity cannot flow, so the circuit is broken.',
    'A buzzer only works when it is connected the right way round. If its negative connector is joined to the positive end of the battery, it stays quiet.',
    'Things that often go wrong: only one wire to the battery, both wires on the same end of the battery, a buzzer the wrong way round, and clips that are not on metal.',
    'To solve problems with circuits, scientists test whether the parts are connected correctly and whether the parts work. Change only one thing at a time. Electricians are experts who check for circuits built the wrong way.',
    'Batteries are safe to play with, but the electricity from sockets in the wall is very dangerous. Keep your hands dry around anything electrical, and do not use electrical things in the bathroom.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function faultOf(id) { for (var i = 0; i < FAULTS.length; i++) if (FAULTS[i].id === id) return FAULTS[i]; return null; }
  /* today's three, out of the seven */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('circuits-order', FAULTS.length) : [0, 1, 2, 3, 4, 5, 6];
    return o.slice(0, 3).map(function (k) { return FAULTS[k]; });
  }
  /* the three fixes offered for a circuit: the right one and two that do not
     help (a buzzer circuit is never offered a new bulb, nor a bulb circuit
     a turned buzzer), in the day's own order */
  function choices(F) {
    var others = FIX_ORDER.filter(function (k) { return k !== F.id && !(F.comp === 'buzzer' && k === 'bulb') && !(F.comp === 'bulb' && k === 'buzzer'); });
    var o = GG.answerOrder ? GG.answerOrder('circuits-opt-' + F.id, others.length) : others.map(function (x, i) { return i; });
    var three = [F.id, others[o[0]], others[o[1]]];
    var p = GG.answerOrder ? GG.answerOrder('circuits-pos-' + F.id, 3) : [0, 1, 2];
    return p.map(function (k) { return three[k]; });
  }

  /* where things are on the card: the loop of wire, the battery along the
     bottom (+ on the right), the bulb or buzzer at the top, the switch on the left */
  var LX = 116, RX = 484, TY = 112, BY = 300;
  var CX0 = 254, CX1 = 346, CYM = BY;
  var PL = 276, PR = 324, PY = 124;
  var SWX = LX, SWT = 182, SWB = 238;

  /* ------------------------------------------------------------------ */
  var CD = GG.Circuits = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, circuits: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    FAULTS: FAULTS, FIXES: FIXES, QS: QS, FIXT: FIXT, GLOW: GLOW, HOLD: HOLD,
    order: order, choices: choices,
    data: function () {
      var d = GG.Save.data;
      if (!d.circuits || typeof d.circuits !== 'object') d.circuits = {};
      var s = d.circuits;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!s.seen || typeof s.seen !== 'object' || Array.isArray(s.seen)) s.seen = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextFault: function () { var G = this.got(), O = order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
    score: function (G) { var n = 0, O = order(); for (var i = 0; i < O.length; i++) if (G[O[i].id] === true) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 38, 1180, -300, 3, true, 2); },
    labelOf: function () { return ['FIX', 'circuit detective']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to be the circuit detective' : 'Tap to look at today\u2019s circuits';
    },

    /* ---------- in the world ---------- */
    /* a little table with a circuit board on it: a battery, a glowing bulb and two wires, painted once */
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
        /* a board standing up at the back, with a loop of wire */
        c.fillStyle = '#e8dcc0'; c.fillRect(-16, -38, 32, 24);
        c.strokeStyle = '#a88a5a'; c.lineWidth = 0.8; c.strokeRect(-16, -38, 32, 24);
        c.strokeStyle = '#c0392b'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(3, -18); c.lineTo(11, -18); c.lineTo(11, -32); c.lineTo(3, -32); c.stroke();
        c.strokeStyle = '#2c2c2c'; c.beginPath(); c.moveTo(-3, -18); c.lineTo(-11, -18); c.lineTo(-11, -32); c.lineTo(-3, -32); c.stroke();
        /* the battery and a little bulb */
        c.fillStyle = '#3a6ab0'; c.fillRect(-5, -20, 10, 4);
        c.fillStyle = '#d8a030'; c.fillRect(5, -19, 1.5, 2);
        c.fillStyle = 'rgba(255,230,120,0.9)'; ell(c, 0, -33, 3, 3);
        c.fillStyle = '#9a9a9a'; c.fillRect(-3, -31, 6, 2);
      }
      this._spr = cv;
      return cv;
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      this.open_ = true;
      this.fit();
      this.v = { stage: this.doneToday() ? 'done' : 'look', run: null, runT0: 0, last: null, tried: {}, said: null, asked: null, wrong: {} };
      this.restoreTried();
      this.render();
      GG.UI.open('screen-circuits');
      var body = document.querySelector('#screen-circuits .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    /* nothing on the card is moving: no fix happening */
    still: function () { return this.v.stage !== 'run'; },

    /* the fixes already tried on the circuit she is part way through today */
    restoreTried: function () {
      var F = this.v && this.v.stage === 'look' && this.nextFault(), P = F && this.pendGet(F.id), k;
      this.v.tried = {};
      if (P && P.k && typeof P.k === 'object') for (k in P.k) if (FIXES[k] && k !== F.id) this.v.tried[k] = 1;
    },
    /* ---------- what she does ---------- */
    pick: function (fx) {
      var v = this.v, F = this.nextFault();
      if (!v || v.stage !== 'look' || !F || !FIXES[fx] || !this.canStart() || v.tried[fx]) return;
      if (GG.Sfx.click) GG.Sfx.click();
      if (fx !== F.id) {
        /* no help: say why, and she looks again */
        v.tried[fx] = 1;
        this.pendSet(F.id, Object.keys(v.tried).length, v.tried);
        this.say('That is not it here. ' + FIXES[fx].not + ' Look closely again: what is wrong with this circuit?');
        this.renderButtons();
        return;
      }
      var D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[F.id] = !Object.keys(v.tried).length;
      D.seen[F.id] = 1;
      this.pendClear();
      GG.Save.save();
      v.stage = 'run'; v.run = F; v.runT0 = Date.now(); v.last = F.id; v.told = false;
      this.render();
    },
    /* the fix is in and it works: say why */
    tell: function () {
      var v = this.v, F = v && v.run;
      if (!v || !F || v.told) return;
      v.told = true;
      v.said = (this.got()[F.id] ? 'Yes, well spotted! ' : 'That fixed it! ') + (F.comp === 'buzzer' ? 'Bzzz! ' : 'It lights up! ') + F.says;
      this.say(v.said);
    },
    finished: function () {
      var v = this.v, F = v && v.run;
      if (!v || v.stage !== 'run' || !F) return;
      this.tell();
      v.run = null; v.tried = {};
      if (!this.nextFault()) this.finish();
      else { v.stage = 'look'; this.restoreTried(); }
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
      v.said = (v.said ? v.said + ' ' : '') + 'That is all three circuits fixed. You spotted ' + n + ' of 3 at the first try. \u2726 +' + pay + '.';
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
      var F = this.nextFault(), G0 = this.got(), n = F ? order().filter(function (U) { return U.id in G0; }).length + 1 : 0;
      var ask = F ? (n === 1 ? ' Each of today\u2019s circuits has one thing wrong with it, so its ' + (F.comp === 'buzzer' ? 'buzzer stays quiet' : 'bulb stays dark') + '. Look closely at the battery, the wires, the clips, the switch and the ' + F.comp + '.' : '') +
        ' Circuit ' + n + ' of 3: which fix will make it work?' : '';
      if (v.stage === 'run') this.say('Let\u2019s try it\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'look' ? ask : (v.asked ? ' And a question about circuits:' : '')));
      else if (v.stage === 'look') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about circuits:' : 'Those were today\u2019s circuits. Come back tomorrow for three more.');
      this.renderButtons();
      var note = GG.$('cd-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length, sn = FAULTS.filter(function (U) { return D.seen[U.id]; }).length;
        note.textContent = 'Days of circuits: ' + D.days + '. Days with all three at the first try: ' + D.right + '. Faults found: ' + sn + ' of ' + FAULTS.length + '. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('cd-facts');
      if (fl && !fl.children.length) GG.CIRCUIT_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('cd-guess'), pick = GG.$('cd-pick'), acts = GG.$('cd-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var F = v.stage === 'look' && this.nextFault();
        gs.classList.toggle('hidden', !F);
        if (F) choices(F).forEach(function (k) {
          var b = add(gs, FIXES[k].say, 'wide' + (v.tried[k] ? ' wrong' : ''), function () { self.pick(k); });
          b.disabled = !!v.tried[k];
        });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('circuits-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-circuits'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('cd-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the wall behind and the table top, and the board the circuit is on */
      c.fillStyle = '#e6eef2'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(90,120,140,0.10)'; for (i = 0; i < CW; i += 24) c.fillRect(i, 0, 1, CH);
      c.fillStyle = '#c49a68'; c.fillRect(0, 336, CW, CH - 336);
      c.fillStyle = '#a87c50'; c.fillRect(0, 336, CW, 4);
      c.fillStyle = '#efe3c6'; GG.roundRect(c, 70, 40, 460, 296, 14); c.fill();
      c.strokeStyle = '#b8996a'; c.lineWidth = 3; GG.roundRect(c, 70, 40, 460, 296, 14); c.stroke();
      /* which circuit is on show: the one being fixed, else the next, else the last one done */
      var F = v.run || (v.stage === 'look' ? this.nextFault() : null), t = -1;
      if (!F && v.last) F = faultOf(v.last);
      if (!F) F = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, FIXT + GLOW);
        if (el >= FIXT) this.tell();
        if (el >= FIXT + GLOW + HOLD) { this.finished(); if (v.stage === 'look') { this.draw(); return; } }
      } else if (v.last === F.id) t = FIXT + GLOW;
      /* f: how far the fix has got (0 broken, 1 fixed) */
      var f = t < 0 ? 0 : ease(t / FIXT), on = t >= FIXT;
      this.board(c, F, f, on, t < 0 ? 0 : t);
      /* the three circuits along the top, with a tick or a ring once fixed */
      var G = this.got(), O = order();
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '800 16px Nunito, sans-serif';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 104 + i * 196, done = o2.id in G && !(v.stage === 'run' && o2 === v.run && !on);
        c.fillStyle = o2 === F ? 'rgba(240,176,48,0.35)' : 'rgba(255,255,255,0.75)';
        c.fillRect(tx - 92, 6, 184, 22);
        c.fillStyle = '#4a3a28'; c.fillText(o2.name, done ? tx - 10 : tx, 17, done ? 160 : 174);
        if (done) { var ok = G[o2.id] === true; c.fillStyle = ok ? '#4a9a3a' : '#c08a2a'; c.fillText(ok ? '\u2713' : '\u25cb', tx + 78, 17); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
      if (on && F.comp === 'bulb') {
        /* the light shines out over everything, even at night */
        var g = c.createRadialGradient(300, 82, 4, 300, 82, 120);
        g.addColorStop(0, 'rgba(255,240,150,0.55)'); g.addColorStop(1, 'rgba(255,240,150,0)');
        c.fillStyle = g; c.fillRect(180, 0, 240, 210);
      }
    },
    /* the circuit itself, f of the way from broken to fixed; on once it works */
    board: function (c, F, f, on, t) {
      var id = F.id, i;
      function wire(col, pts) {
        c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 9; c.lineJoin = 'round'; c.lineCap = 'round';
        c.beginPath(); c.moveTo(pts[0][0] + 1, pts[0][1] + 2); for (var k = 1; k < pts.length; k++) c.lineTo(pts[k][0] + 1, pts[k][1] + 2); c.stroke();
        c.strokeStyle = col; c.lineWidth = 6;
        c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (k = 1; k < pts.length; k++) c.lineTo(pts[k][0], pts[k][1]); c.stroke();
      }
      function clip(x, y, a, open) {
        c.save(); c.translate(x, y); c.rotate(a || 0);
        c.fillStyle = '#b8bcc0'; c.strokeStyle = '#6e7276'; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(-14, -5); c.lineTo(0, open ? -8 : -3); c.lineTo(0, -1); c.lineTo(-14, -1); c.closePath(); c.fill(); c.stroke();
        c.beginPath(); c.moveTo(-14, 5); c.lineTo(0, open ? 8 : 3); c.lineTo(0, 1); c.lineTo(-14, 1); c.closePath(); c.fill(); c.stroke();
        c.restore();
      }
      var mix = function (a, b) { return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]; };
      /* --- the battery along the bottom (slides in from below when there was none) --- */
      var cellY = id === 'cell' ? BY + (1 - f) * 70 : BY, cellIn = id !== 'cell' || f > 0.02;
      /* the bottom wires to the battery's ends: the red one from +, the black one from - */
      var redStart = [CX1 + 10, BY], blackStart = [CX0 - 6, BY];
      if (id === 'cell') {
        /* no battery: one plain wire runs right along the bottom, until the battery is put in */
        if (f < 0.5) wire('#2c2c2c', [[LX, BY], [RX, BY]]);
      }
      /* the red wire: from the + end of the battery round the right to the right-hand connector */
      var rEnd = id === 'loose' ? mix([392, 178], [PR + 10, PY]) : [PR + 10, PY];
      var redPts = id === 'loose' ? [redStart, [RX, BY], [RX, TY], [420, TY], [404, TY + 6 + (1 - f) * 10], rEnd] : [redStart, [RX, BY], [RX, TY], [PR + 34, TY], rEnd];
      if (id === 'cell' && f < 0.5) redPts[0] = [RX, BY];
      wire('#c0392b', redPts);
      /* the black wire, in two parts with the switch between them: battery's - end round the left to the switch, then on to the left-hand connector */
      /* (on the same end, it starts at the + end and runs under the battery; fixed, it starts at the - end) */
      var bFrom = blackStart;
      if (id === 'sameEnd') {
        var bad = [[CX1 + 10, BY + 6], [CX1 + 10, BY + 26], [LX, BY + 26], [LX, SWB]], good = [blackStart, blackStart, [LX, BY], [LX, SWB]];
        var pts = bad.map(function (p, k) { return [p[0] + (good[k][0] - p[0]) * f, p[1] + (good[k][1] - p[1]) * f]; });
        bFrom = pts[0];
        wire('#2c2c2c', pts);
      } else wire('#2c2c2c', [id === 'cell' && f < 0.5 ? [LX, BY] : blackStart, [LX, BY], [LX, SWB]]);
      /* (the black wire from the switch to the left-hand connector is drawn
         after the bulb or buzzer, so a clip on the holder's plastic shows) */
      var lEnd = id === 'clip' ? mix([300, PY + 10], [PL - 10, PY]) : [PL - 10, PY];
      /* --- the switch on the left: two metal posts and a lever --- */
      c.fillStyle = '#d4c4a0'; c.fillRect(SWX - 20, SWT - 8, 40, SWB - SWT + 16);
      c.fillStyle = '#8a8e92'; ell(c, SWX, SWT, 7, 7); ell(c, SWX, SWB, 7, 7);
      var lev = id === 'sw' ? (1 - f) * 0.7 : 0;
      c.save(); c.translate(SWX, SWB); c.rotate(-lev);
      c.fillStyle = '#9aa0a6'; c.fillRect(-3, -(SWB - SWT) - 4, 6, SWB - SWT + 4);
      c.fillStyle = '#c0392b'; ell(c, 0, -(SWB - SWT) - 6, 6, 6);
      c.restore();
      c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#5a4a30';
      c.fillText(id === 'sw' && f < 1 ? 'Switch: open' : 'Switch: closed', SWX + 26, (SWT + SWB) / 2);
      /* --- the battery --- */
      if (cellIn) {
        c.save(); c.globalAlpha = id === 'cell' ? clamp(f * 2, 0, 1) : 1;
        c.fillStyle = '#3a6ab0'; GG.roundRect(c, CX0, cellY - 16, CX1 - CX0, 32, 6); c.fill();
        c.fillStyle = '#d8a030'; c.fillRect(CX1 - 22, cellY - 16, 22, 32);
        c.fillStyle = '#b0b4b8'; c.fillRect(CX1, cellY - 7, 10, 14);
        c.fillStyle = '#fff'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center';
        c.fillText('+', CX1 - 11, cellY + 1); c.fillText('\u2212', CX0 + 14, cellY + 1);
        c.fillStyle = '#5a4a30'; c.font = '800 15px Nunito, sans-serif'; c.fillText('Battery', (CX0 + CX1) / 2 - 6, cellY - 28);
        c.restore();
      }
      /* the clips on the battery's ends */
      if (!(id === 'cell' && f < 0.5)) {
        clip(redStart[0] + 4, BY, Math.PI, false);
        clip(bFrom[0] - 4, bFrom[1], id === 'sameEnd' ? -Math.PI / 2 * (1 - f) : 0, false);
      }
      /* --- the bulb in its holder, or the buzzer --- */
      if (F.comp === 'bulb') {
        /* the holder: a plastic base with a metal screw at each end */
        c.fillStyle = '#4a7a5a'; GG.roundRect(c, PL - 12, PY - 4, PR - PL + 24, 22, 5); c.fill();
        c.fillStyle = '#c8ccd0'; ell(c, PL, PY + 2, 6, 6); ell(c, PR, PY + 2, 6, 6);
        c.fillStyle = '#7a7e82'; c.fillRect(PL - 4, PY + 1, 8, 2); c.fillRect(PR - 4, PY + 1, 8, 2);
        /* a broken bulb rises out and a new one goes in */
        var by = 0, broken = id === 'bulb' && f < 0.5;
        if (id === 'bulb') by = f < 0.5 ? -f * 2 * 40 : -(1 - f) * 2 * 40;
        c.save(); c.translate(0, by);
        c.fillStyle = '#b0b4b8'; c.fillRect(288, PY - 16, 24, 14);
        c.strokeStyle = '#8a8e92'; c.lineWidth = 1.5; for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(288, PY - 13 + i * 4); c.lineTo(312, PY - 11 + i * 4); c.stroke(); }
        c.fillStyle = on ? 'rgba(255,236,140,0.98)' : 'rgba(235,245,250,0.85)'; ell(c, 300, PY - 42, 22, 26);
        c.strokeStyle = 'rgba(120,140,150,0.9)'; c.lineWidth = 2; c.beginPath(); c.ellipse(300, PY - 42, 22, 26, 0, 0, TAU); c.stroke();
        /* the thin wire inside: whole, or snapped in two */
        c.strokeStyle = on ? '#e07a10' : '#6a5a4a'; c.lineWidth = 1.6; c.beginPath();
        c.moveTo(293, PY - 17); c.lineTo(293, PY - 40);
        if (broken) { c.lineTo(297, PY - 46); c.moveTo(303, PY - 49); c.lineTo(307, PY - 40); }
        else { c.lineTo(296, PY - 48); c.lineTo(300, PY - 42); c.lineTo(304, PY - 48); c.lineTo(307, PY - 40); }
        c.lineTo(307, PY - 17); c.stroke();
        c.restore();
      } else {
        /* the buzzer: a black drum with a red (+) lead and a black (-) lead; turned round, its + is on the wrong side */
        var flip = id === 'buzzer' ? 2 * f - 1 : 1, wx = Math.abs(flip) * 30 + 4;
        c.fillStyle = '#2c2c2c'; ell(c, 300, PY - 26, wx, 24);
        c.fillStyle = '#4a4a4a'; ell(c, 300, PY - 30, Math.max(2, wx - 10), 14);
        c.fillStyle = '#c8ccd0'; ell(c, PL, PY + 2, 6, 6); ell(c, PR, PY + 2, 6, 6);
        if (Math.abs(flip) > 0.3) {
          c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.fillStyle = '#5a4a30';
          c.fillText(flip > 0 ? '\u2212' : '+', PL, PY + 22); c.fillText(flip > 0 ? '+' : '\u2212', PR, PY + 22);
        }
        if (on) {
          var ph = (t * 6) % 1;
          c.strokeStyle = 'rgba(200,90,40,' + (0.9 - ph * 0.6).toFixed(2) + ')'; c.lineWidth = 3;
          for (i = 0; i < 3; i++) { c.beginPath(); c.arc(300, PY - 26, 40 + i * 12 + ph * 10, -0.5, 0.5); c.stroke(); c.beginPath(); c.arc(300, PY - 26, 40 + i * 12 + ph * 10, Math.PI - 0.5, Math.PI + 0.5); c.stroke(); }
          c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.fillStyle = '#b0502a'; c.fillText('Bzzz!', 300, PY - 66);
        }
      }
      wire('#2c2c2c', [[LX, SWT], [LX, TY], [PL - 34, TY], lEnd]);
      /* the clips on the connectors: the black one may be on the plastic, the red one may be loose */
      clip(lEnd[0] + 4, lEnd[1], 0, false);
      clip(rEnd[0] - 4, rEnd[1], Math.PI + (id === 'loose' ? (1 - f) * 0.6 : 0), id === 'loose' && f < 1);
    },
    init: function () { this.bind(); }
  };
  GG.tableBase(CD, { key: 'circuits', pre: 'cd', hint: 'Near here there is a table with some circuits that do not work. Can you find what is wrong with each one?', wait: WAIT, qs: QS, cw: CW, ch: CH });
  void CD;
})(window.GG = window.GG || {});
