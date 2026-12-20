/* Guin's Garden - v1.119: Circuit symbols

   A little table with a sheet of squared paper and a tray of circuit
   parts. Each day four circuit symbols come up, one at a time, drawn the
   way scientists draw them: she says which part each one stands for, and
   then the real part appears beside its symbol in the tray. The seven
   symbols are the cell, the battery, the bulb, the buzzer, the motor, and
   the switch both open and closed.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Circuit symbols and diagrams":
     "Circuit symbols are small images that represent different electrical
     components"; "Circuit symbols allow everybody in the world to
     understand how a circuit is made"; "Circuit diagrams show how the
     components in a circuit are connected together"; "A component is a
     device in a circuit that has a specific function"; a misconception is
     that circuit diagrams should be drawn in 3D, like a map, with wobbly
     lines; the quiz shows the closed switch, the open switch and the buzzer
     symbols, and a battery.
   - The Institution of Engineering and Technology, IET Education,
     "Circuits and symbols": "Symbols are easier to understand than
     pictures, take up less space and are quicker to draw"; "Wires in a
     circuit diagram should be drawn as straight lines"; symbols for the
     cell, battery of cells, lamp, motor, switch and buzzer.
   - Rapid Electronics, "Circuit symbols explained: a UK guide" (symbols as
     in BS EN 60617): a lamp is "A circle with a cross"; a cell is "A long
     line (positive) and a short thick line (negative); a battery is several
     cells in series"; a motor is "A circle containing the letter M"; a
     switch is "A break in the line with a hinged lever, drawn open".
   - Doc Brown's science pages, "Drawing circuits and circuit symbols": in a
     cell "the short stubby vertical line is the negative pole" and "the long
     thin vertical line is the positive pole"; more than one cell is "often
     referred to as a 'battery'"; a closed switch "completes a circuit so
     that it is 'on'", and an open switch "breaks a circuit so that it is
     'off'".

   Sparkles: 1 for each day's four, 1 more when all four answers were
   right, and 1 for each of seven questions answered (one a day, after the
   four). Saved: Save.data.symbols = { days, right (days with all four
   right), best, day, got (that day's answers: symbol id -> part said),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the washing line */
  var WAIT = 1455;
  var CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_RIGHT = 1, PER_DAY = 4;

  /* the seven parts, in the buttons' order */
  var PARTS = [
    { id: 'cell', name: 'Cell', says: 'A cell! A long thin line and a short thick line. The long line is the positive end, and the short one the negative end.' },
    { id: 'battery', name: 'Battery', says: 'A battery! Two cells joined together, each a long line and a short line. Two or more cells joined like this make a battery.' },
    { id: 'bulb', name: 'Bulb', says: 'A bulb! A circle with a cross in it.' },
    { id: 'buzzer', name: 'Buzzer', says: 'A buzzer! A half circle, with the wires joined to its flat side.' },
    { id: 'motor', name: 'Motor', says: 'A motor! A circle with the letter M in it.' },
    { id: 'open', name: 'Open switch', says: 'An open switch! There is a gap, and the lever is lifted, so the circuit is broken and it is off.' },
    { id: 'closed', name: 'Closed switch', says: 'A closed switch! The lever lies down across the gap, so the circuit is complete and it is on.' }
  ];
  /* the answer shows for this long, then the picture holds */
  var RUN = 1.4, HOLD = 2.4;

  var QS = [
    { id: 'what', q: 'What are circuit symbols?',
      opts: ['Simple pictures that stand for the parts of a circuit', 'Drawings of where to buy the parts', 'Maps of the wires in a house'], right: 0,
      why: 'Circuit symbols are small, simple pictures that stand for the components, the parts, of a circuit.' },
    { id: 'why', q: 'Why do people use circuit symbols?',
      opts: ['So everyone can understand how a circuit is made', 'To make the bulb brighter', 'To make circuits look pretty'], right: 0,
      why: 'Circuit symbols let everybody in the world understand how a circuit is made. They are also quicker to draw than pictures, and take up less space.' },
    { id: 'diagram', q: 'What shows how the parts of a circuit are joined together?',
      opts: ['A circuit diagram', 'A single circuit symbol', 'A map'], right: 0,
      why: 'A circuit diagram uses the symbols to show how the components in a circuit are joined together.' },
    { id: 'plus', q: 'In the symbol for a cell, which line is the positive end?',
      opts: ['The long thin line', 'The short thick line', 'Neither of them'], right: 0,
      why: 'The long thin line is the positive end, and the short thick line is the negative end.' },
    { id: 'battery', q: 'What is a battery?',
      opts: ['Two or more cells joined together', 'A very big bulb', 'A kind of switch'], right: 0,
      why: 'Two or more cells joined together make a battery.' },
    { id: 'open', q: 'What does an open switch do?',
      opts: ['It breaks the circuit, so it is off', 'It makes the bulb brighter', 'It completes the circuit, so it is on'], right: 0,
      why: 'An open switch leaves a gap, which breaks the circuit, so it is off. A closed switch completes the circuit, so it is on.' },
    { id: 'lines', q: 'How are the wires drawn in a circuit diagram?',
      opts: ['As straight lines', 'As wiggly lines, like real wires', 'In 3D, just as they look'], right: 0,
      why: 'In a circuit diagram the wires are drawn as straight lines. It does not need to look like the real circuit, only to show how the parts are joined.' }
  ];

  GG.SYMBOL_FACTS = [
    'Circuit symbols are small, simple pictures that stand for the parts, or components, of a circuit.',
    'Circuit symbols let everybody in the world understand how a circuit is made.',
    'Symbols are easier to understand than pictures, take up less space and are quicker to draw.',
    'A circuit diagram shows how the components in a circuit are joined together. The wires are drawn as straight lines.',
    'A cell is drawn as a long thin line and a short thick line. The long line is the positive end.',
    'Two or more cells joined together make a battery.',
    'A bulb is drawn as a circle with a cross in it, and a motor as a circle with an M in it.',
    'An open switch breaks the circuit, so it is off. A closed switch completes the circuit, so it is on.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function partOf(id) { for (var i = 0; i < PARTS.length; i++) if (PARTS[i].id === id) return PARTS[i]; return null; }
  /* today's four, in the day's own order */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('symbols-order', PARTS.length) : PARTS.map(function (x, i) { return i; }), out = [];
    for (var i = 0; i < o.length && out.length < PER_DAY; i++) out.push(PARTS[o[i]]);
    return out;
  }

  /* a symbol, drawn on a straight wire from x - w to x + w, at height y */
  function drawSymbol(c, id, x, y, w, col) {
    c.save();
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 4; c.lineCap = 'round';
    function wire(a, b) { c.beginPath(); c.moveTo(a, y); c.lineTo(b, y); c.stroke(); }
    function cell(cx) {
      c.lineWidth = 4; c.beginPath(); c.moveTo(cx - 8, y - 34); c.lineTo(cx - 8, y + 34); c.stroke();
      c.lineWidth = 10; c.beginPath(); c.moveTo(cx + 8, y - 17); c.lineTo(cx + 8, y + 17); c.stroke();
      c.lineWidth = 4;
    }
    if (id === 'cell') { wire(x - w, x - 8); wire(x + 8, x + w); cell(x); }
    else if (id === 'battery') { wire(x - w, x - 40); wire(x - 24, x + 24); wire(x + 40, x + w); cell(x - 32); cell(x + 32); }
    else if (id === 'bulb') {
      wire(x - w, x - 34); wire(x + 34, x + w);
      c.beginPath(); c.arc(x, y, 34, 0, TAU); c.stroke();
      var k = 34 * Math.SQRT1_2;
      c.beginPath(); c.moveTo(x - k, y - k); c.lineTo(x + k, y + k); c.moveTo(x + k, y - k); c.lineTo(x - k, y + k); c.stroke();
    } else if (id === 'buzzer') {
      wire(x - w, x - 18); wire(x + 18, x + w);
      c.beginPath(); c.moveTo(x - 18, y); c.lineTo(x - 18, y - 14); c.moveTo(x + 18, y); c.lineTo(x + 18, y - 14); c.stroke();
      c.beginPath(); c.moveTo(x - 36, y - 14); c.lineTo(x + 36, y - 14); c.arc(x, y - 14, 36, 0, Math.PI, true); c.closePath(); c.stroke();
    } else if (id === 'motor') {
      wire(x - w, x - 34); wire(x + 34, x + w);
      c.beginPath(); c.arc(x, y, 34, 0, TAU); c.stroke();
      c.font = '800 40px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('M', x, y + 2);
    } else if (id === 'open' || id === 'closed') {
      wire(x - w, x - 30); wire(x + 30, x + w);
      ell(c, x - 30, y, 5, 5); ell(c, x + 30, y, 5, 5);
      var a = id === 'open' ? -0.5 : 0;
      c.beginPath(); c.moveTo(x - 30, y); c.lineTo(x - 30 + 62 * Math.cos(a), y + 62 * Math.sin(a)); c.stroke();
    }
    c.restore();
  }
  /* the real part, as it looks in the tray */
  function drawReal(c, id, x, y) {
    c.save();
    c.lineWidth = 2; c.lineCap = 'round';
    function aa(cx, cy) {
      c.fillStyle = '#2a2a2a'; GG.roundRect(c, cx - 36, cy - 12, 66, 24, 5); c.fill();
      c.fillStyle = '#d8a030'; GG.roundRect(c, cx + 8, cy - 12, 22, 24, 5); c.fill(); c.fillRect(cx + 8, cy - 12, 8, 24);
      c.fillStyle = '#b0b0b8'; c.fillRect(cx + 30, cy - 5, 5, 10); c.fillRect(cx - 38, cy - 9, 3, 18);
      c.fillStyle = '#fff'; c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('+', cx + 24, cy);
    }
    if (id === 'cell') aa(x, y);
    else if (id === 'battery') {
      c.fillStyle = '#3a3a44'; GG.roundRect(c, x - 46, y - 32, 92, 64, 6); c.fill();
      aa(x, y - 14); c.save(); c.translate(x, y + 14); c.scale(-1, 1); aa(0, 0); c.restore();
      c.strokeStyle = '#c0392b'; c.beginPath(); c.moveTo(x + 46, y - 14); c.quadraticCurveTo(x + 70, y - 20, x + 80, y - 40); c.stroke();
      c.strokeStyle = '#222'; c.beginPath(); c.moveTo(x + 46, y + 14); c.quadraticCurveTo(x + 70, y + 20, x + 80, y + 40); c.stroke();
    } else if (id === 'bulb') {
      c.fillStyle = '#5a7a4a'; GG.roundRect(c, x - 34, y + 14, 68, 20, 5); c.fill();
      c.fillStyle = '#c8c8c8'; c.fillRect(x - 12, y, 24, 16);
      c.fillStyle = 'rgba(255,248,200,0.9)'; c.strokeStyle = '#a8a890'; c.beginPath(); c.arc(x, y - 16, 22, 0, TAU); c.fill(); c.stroke();
      c.strokeStyle = '#d0802a'; c.beginPath(); c.moveTo(x - 6, y); c.lineTo(x - 6, y - 18); c.lineTo(x, y - 24); c.lineTo(x + 6, y - 18); c.lineTo(x + 6, y); c.stroke();
    } else if (id === 'buzzer') {
      c.fillStyle = '#222'; GG.roundRect(c, x - 26, y - 20, 52, 40, 8); c.fill();
      c.fillStyle = '#444'; ell(c, x, y - 2, 6, 6);
      c.strokeStyle = '#c0392b'; c.beginPath(); c.moveTo(x - 10, y + 20); c.quadraticCurveTo(x - 20, y + 40, x - 44, y + 40); c.stroke();
      c.strokeStyle = '#111'; c.beginPath(); c.moveTo(x + 10, y + 20); c.quadraticCurveTo(x + 20, y + 40, x + 44, y + 40); c.stroke();
    } else if (id === 'motor') {
      c.fillStyle = '#b8b8c0'; GG.roundRect(c, x - 30, y - 22, 52, 44, 10); c.fill();
      c.fillStyle = '#8a8a94'; c.fillRect(x + 20, y - 14, 10, 28);
      c.fillStyle = '#d8d8e0'; c.fillRect(x + 30, y - 3, 22, 6);
      c.fillStyle = '#d07a2a'; c.fillRect(x - 34, y - 12, 6, 6); c.fillRect(x - 34, y + 6, 6, 6);
    } else if (id === 'open' || id === 'closed') {
      c.fillStyle = '#c8a070'; GG.roundRect(c, x - 44, y + 4, 88, 16, 4); c.fill();
      c.fillStyle = '#b0b0b8'; c.fillRect(x - 34, y - 6, 10, 12); c.fillRect(x + 24, y - 6, 10, 12);
      var a = id === 'open' ? -0.7 : 0;
      c.strokeStyle = '#9098a8'; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 29, y - 2); c.lineTo(x - 29 + 62 * Math.cos(a), y - 2 + 62 * Math.sin(a)); c.stroke();
      c.fillStyle = '#222'; ell(c, x - 29 + 66 * Math.cos(a), y - 2 + 66 * Math.sin(a), 5, 5);
    }
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var SY = GG.Symbols = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, symbols: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    PARTS: PARTS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, drawSymbol: drawSymbol, drawReal: drawReal,
    data: function () {
      var d = GG.Save.data;
      if (!d.symbols || typeof d.symbols !== 'object') d.symbols = {};
      var s = d.symbols;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextSymbol: function () { var G = this.got(), O = order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
    score: function (G) { var n = 0, O = order(); for (var i = 0; i < O.length; i++) if (G[O[i].id] === O[i].id) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 47, -300, 1180, 3, true, 2); },
    labelOf: function () { return ['MATCH', 'circuit symbols']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the circuit symbols' : 'Tap to look at today\u2019s circuit symbols';
    },

    /* ---------- in the world ---------- */
    /* a table with a sheet of squared paper and a little tray, painted once */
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
        c.fillStyle = '#f8f6ee'; c.fillRect(-16, -42, 26, 28);
        c.strokeStyle = 'rgba(120,150,200,0.35)'; c.lineWidth = 0.4;
        for (var g = -14; g < 10; g += 4) { c.beginPath(); c.moveTo(g, -42); c.lineTo(g, -14); c.stroke(); }
        for (var h = -40; h < -14; h += 4) { c.beginPath(); c.moveTo(-16, h); c.lineTo(10, h); c.stroke(); }
        c.strokeStyle = '#2a3a5a'; c.lineWidth = 0.9;
        c.beginPath(); c.moveTo(-13, -28); c.lineTo(-6, -28); c.moveTo(0, -28); c.lineTo(7, -28); c.stroke();
        c.beginPath(); c.arc(-3, -28, 3, 0, TAU); c.stroke();
        c.beginPath(); c.moveTo(-5, -30); c.lineTo(-1, -26); c.moveTo(-1, -30); c.lineTo(-5, -26); c.stroke();
        c.fillStyle = '#6a5a40'; c.fillRect(12, -20, 9, 6);
        c.fillStyle = '#2a2a2a'; c.fillRect(13, -22, 6, 2.5); c.fillStyle = '#d8a030'; c.fillRect(17, -22, 2, 2.5);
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
      GG.UI.open('screen-symbols');
      var body = document.querySelector('#screen-symbols .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    /* nothing on the card is moving */
    still: function () { return this.v.stage !== 'run'; },

    /* ---------- what she does ---------- */
    guess: function (k) {
      var v = this.v, S = this.nextSymbol();
      if (!v || v.stage !== 'guess' || !S || !partOf(k) || !this.canStart()) return;
      var D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[S.id] = k;
      GG.Save.save();
      v.stage = 'run'; v.run = S; v.runT0 = Date.now(); v.last = S.id; v.told = false;
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    tell: function () {
      var v = this.v, S = v && v.run;
      if (!v || !S || v.told) return;
      v.told = true;
      var said = this.got()[S.id];
      v.said = (said === S.id ? 'Right! ' : 'Not quite. ') + S.says;
      this.say(v.said);
    },
    finished: function () {
      var v = this.v, S = v && v.run;
      if (!v || v.stage !== 'run' || !S) return;
      this.tell();
      v.run = null;
      if (!this.nextSymbol()) this.finish();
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
      v.said = (v.said ? v.said + ' ' : '') + 'That is all four symbols for today. You said ' + n + ' of 4 right. \u2726 +' + pay + '.';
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
      var S = this.nextSymbol(), G0 = this.got(), n = S ? order().filter(function (U) { return U.id in G0; }).length + 1 : 0;
      var ask = S ? (n === 1 ? ' Scientists draw each part of a circuit as a simple symbol.' : '') +
        ' Symbol ' + n + ' of 4: which part does it stand for?' : '';
      if (v.stage === 'run') this.say('Let\u2019s find it in the tray\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about circuits:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about circuits:' : 'Those were today\u2019s four symbols. Come back tomorrow for four more.');
      this.renderButtons();
      var note = GG.$('sy-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days at the circuit symbols: ' + D.days + '. Days with all four right: ' + D.right + '. Best: ' + D.best + ' of 4. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('sy-facts');
      if (fl && !fl.children.length) GG.SYMBOL_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('sy-guess'), pick = GG.$('sy-pick'), acts = GG.$('sy-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var S = v.stage === 'guess' && this.nextSymbol();
        gs.classList.toggle('hidden', !S);
        if (S) PARTS.forEach(function (p) { add(gs, p.name, '', function () { self.guess(p.id); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('symbols-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-symbols'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('sy-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      c.fillStyle = '#e8e0cc'; c.fillRect(0, 0, CW, CH);
      /* which symbol is on show: the one just answered, else the next, else the last one done */
      var S = v.run || (v.stage === 'guess' ? this.nextSymbol() : null), t = -1;
      if (!S && v.last) S = partOf(v.last);
      if (!S) S = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === S.id) t = RUN;
      var f = t < 0 ? 0 : ease(t / RUN), said = this.got()[S.id], ok = said === S.id;
      /* the squared paper with the symbol on it */
      c.fillStyle = '#fbfaf4'; c.fillRect(20, 40, 330, 250);
      c.strokeStyle = 'rgba(110,150,210,0.25)'; c.lineWidth = 1;
      for (i = 30; i < 350; i += 20) { c.beginPath(); c.moveTo(i, 40); c.lineTo(i, 290); c.stroke(); }
      for (i = 50; i < 290; i += 20) { c.beginPath(); c.moveTo(20, i); c.lineTo(350, i); c.stroke(); }
      c.strokeStyle = '#a89a80'; c.lineWidth = 2; c.strokeRect(20, 40, 330, 250);
      drawSymbol(c, S.id, 185, 160, 130, t >= 0 && f >= 1 ? (ok ? '#2a6a2a' : '#2a3a5a') : '#2a3a5a');
      /* the tray: the real part appears once she has said */
      c.fillStyle = '#b89870'; GG.roundRect(c, 370, 60, 210, 210, 14); c.fill();
      c.fillStyle = '#d8c0a0'; GG.roundRect(c, 380, 70, 190, 190, 10); c.fill();
      if (t >= 0) {
        c.save(); c.globalAlpha = f; drawReal(c, S.id, 475, 160); c.restore();
        c.fillStyle = 'rgba(58,58,40,' + f + ')'; c.font = '800 20px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(S.name, 475, 236, 180);
      } else {
        c.fillStyle = 'rgba(90,70,50,0.55)'; c.font = '800 44px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 475, 160);
      }
      /* what she said, under the paper */
      if (t >= 0 && said) {
        var P2 = partOf(said);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('You said: ' + (P2 ? P2.name : said) + (ok ? '  \u2713' : '  \u2717'), 185, 320, 320);
      }
      /* the four symbols along the top, with a tick or a cross once done */
      var G = this.got(), O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 78 + i * 148, done = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === S ? 'rgba(240,176,48,0.55)' : 'rgba(255,255,255,0.85)';
        c.fillRect(tx - 70, 6, 140, 24);
        c.fillStyle = '#3a3a28'; c.fillText('Symbol ' + (i + 1), done ? tx - 9 : tx, 18, done ? 112 : 130);
        if (done) { var ok2 = G[o2.id] === o2.id; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', tx + 56, 18); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    init: function () { this.bind(); }
  };
  GG.tableBase(SY, { key: 'symbols', pre: 'sy', hint: 'Near here there is a table of circuit symbols. Which part does each one stand for?', wait: WAIT, qs: QS, cw: CW, ch: CH });
  void SY;
})(window.GG = window.GG || {});
