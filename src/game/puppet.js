/* Guin's Garden - v1.117: The shadow puppet

   A little table with a torch at one end, a white screen at the other and
   a hare cut out of card on a stick in between, standing on a rail so it
   can slide. Each day three things are tried, one at a time: the puppet
   slides nearer the torch, or further away; the torch is moved nearer or
   further; the puppet is turned round; or it is swapped for one cut from
   tracing paper. Before each one she says whether the shadow on the screen
   will get bigger, smaller or stay the same size, and then watches the
   shadow change as it happens.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "How shadows form": "A shadow is a
     dark shape formed when light is stopped or blocked by an object";
     "Opaque objects do not allow light to travel through them. Translucent
     objects let some light through"; "A shadow can be different sizes
     depending on the distance of the object from the light source"; light
     travels in straight lines; transparent lets light travel through,
     translucent lets some light travel through; shadows are "dark shapes"
     and "shapes showing no features of the object"; misconceptions include
     that "a shadow shows the features of an object".
   - Oak, "Shadow size: review": "When the object is closer to the light
     source, it blocks more light and this makes the shadow appear bigger";
     "A shadow is a dark shape that is formed when an object blocks a source
     of light"; "Something that is a light source produces its own light";
     what affects the size of a shadow is "The distance between the object
     and the light source"; a misconception is that "The size of a shadow
     does not change".
   - The sizes on the card are worked out with straight lines from the
     torch, through the edge of the puppet, to the screen.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of seven questions answered (one a day, after the three).
   Saved: Save.data.puppet = { days, right (days with all three right),
   best, day, got (that day's answers: try id -> 'bigger', 'smaller' or
   'same'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the planet line-up */
  var WAIT = 1395;
  var CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_RIGHT = 1, PER_DAY = 3;
  /* the screen's surface, the height of the torch's beam and the floor of the table */
  var WX = 530, TY = 186, FLOOR = 336;
  var SX0 = 462, SX1 = 590, SY0 = 36, SY1 = 330;

  var GUESSES = [
    { id: 'bigger', name: 'Bigger' },
    { id: 'smaller', name: 'Smaller' },
    { id: 'same', name: 'The same size' }
  ];
  /* each try: where the torch (t) and the puppet (p) start and end, and the answer */
  var TRIES = [
    { id: 'near', name: 'Puppet nearer', t0: 70, t1: 70, p0: 380, p1: 230, ans: 'bigger',
      ask: 'The puppet is going to slide nearer the torch.',
      says: 'Bigger! Nearer the torch, the puppet blocks more of the light, so its shadow grows.' },
    { id: 'far', name: 'Puppet further', t0: 70, t1: 70, p0: 230, p1: 400, ans: 'smaller',
      ask: 'The puppet is going to slide further from the torch, nearer the screen.',
      says: 'Smaller! Further from the torch, the puppet blocks less of the light, so its shadow shrinks.' },
    { id: 'torchnear', name: 'Torch nearer', t0: 50, t1: 170, p0: 330, p1: 330, ans: 'bigger',
      ask: 'This time the puppet stays still, and the torch is going to move nearer to it.',
      says: 'Bigger! What matters is the distance between the puppet and the light. Bringing the torch nearer works just like moving the puppet nearer.' },
    { id: 'torchfar', name: 'Torch further', t0: 170, t1: 50, p0: 300, p1: 300, ans: 'smaller',
      ask: 'This time the puppet stays still, and the torch is going to move further away from it.',
      says: 'Smaller! The puppet is now further from the light, so it blocks less of it and the shadow shrinks.' },
    { id: 'turn', name: 'Turned round', t0: 70, t1: 70, p0: 300, p1: 300, turn: true, ans: 'same',
      ask: 'The puppet is going to be turned round on its stick, but it stays in the same place.',
      says: 'The same size! It is still the same distance from the torch. The shadow just faces the other way, and it shows only the outline: not the hare\u2019s painted eye.' },
    { id: 'paper', name: 'Tracing paper', t0: 70, t1: 70, p0: 300, p1: 300, paper: true, ans: 'same',
      ask: 'The card hare is going to be swapped for one cut from tracing paper, the same shape, in the same place.',
      says: 'The same size, but paler! Tracing paper is translucent: it lets some light through, so its shadow is fainter. Its size depends on how far it is from the torch, and that has not changed.' }
  ];
  /* the answer shows for this long, then the picture holds */
  var RUN = 2.2, HOLD = 2.4;

  var QS = [
    { id: 'what', q: 'What is a shadow?',
      opts: ['A dark shape where something blocks the light', 'A reflection of the object', 'A copy of the object, with its colours'], right: 0,
      why: 'A shadow is a dark shape that forms when an object blocks the light from a light source.' },
    { id: 'opaque', q: 'Which kind of object makes the darkest shadow?',
      opts: ['An opaque one, which lets no light through', 'A transparent one', 'A translucent one'], right: 0,
      why: 'An opaque object lets no light through, so its shadow is dark. A translucent one lets some light through, so its shadow is paler, and a transparent one lets the light through.' },
    { id: 'straight', q: 'How does light travel?',
      opts: ['In straight lines', 'In curves round things', 'In zigzags'], right: 0,
      why: 'Light travels in straight lines, so the light that the puppet blocks leaves a dark shape behind it.' },
    { id: 'nearer', q: 'When the puppet moves nearer the torch, what happens to its shadow?',
      opts: ['It gets bigger', 'It gets smaller', 'It stays the same size'], right: 0,
      why: 'The nearer an object is to the light source, the bigger its shadow.' },
    { id: 'why', q: 'Why is the shadow bigger when the puppet is nearer the torch?',
      opts: ['It blocks more of the light', 'It blocks less of the light', 'The torch gets brighter'], right: 0,
      why: 'Nearer the torch, the puppet blocks more of the light, so the shadow is bigger.' },
    { id: 'eye', q: 'Can you see the hare\u2019s painted eye in its shadow?',
      opts: ['No, a shadow shows only the outline', 'Yes, as a black dot', 'Yes, in colour'], right: 0,
      why: 'A shadow is just a dark shape. It shows the outline of the object, not its colours or the features painted on it.' },
    { id: 'source', q: 'Which of these is a light source?',
      opts: ['A torch', 'A mirror', 'A sheet of white paper'], right: 0,
      why: 'A light source makes its own light, like a torch. A mirror and white paper do not make light of their own.' }
  ];

  GG.PUPPET_FACTS = [
    'A shadow is a dark shape that forms when an object blocks the light from a light source.',
    'A light source makes its own light, like a torch.',
    'Light travels in straight lines.',
    'Opaque objects let no light through and make dark shadows. Translucent objects let some light through, so their shadows are paler.',
    'A shadow shows only the outline of an object, not its colours or the features painted on it.',
    'The nearer an object is to the light source, the more light it blocks, and the bigger its shadow.',
    'What changes a shadow\u2019s size is the distance between the object and the light source, so moving the light works just like moving the object.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  /* a cut-out turned edge-on still shows a sliver */
  function edge(x) { return x < 0 ? Math.min(x, -0.06) : Math.max(x, 0.06); }
  function tryOf(id) { for (var i = 0; i < TRIES.length; i++) if (TRIES[i].id === id) return TRIES[i]; return null; }
  function nameOf(g) { for (var i = 0; i < GUESSES.length; i++) if (GUESSES[i].id === g) return GUESSES[i].name; return g; }
  /* today's three, in the day's own order (there are only two of each answer, so never all three alike) */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('puppet-order', TRIES.length) : TRIES.map(function (x, i) { return i; }), out = [];
    for (var i = 0; i < o.length && out.length < PER_DAY; i++) out.push(TRIES[o[i]]);
    return out;
  }
  /* how much bigger the shadow is than the puppet: straight lines from the torch */
  function scaleAt(tx, px) { return (WX - tx) / Math.max(20, px - tx); }

  /* the hare, a cut-out: its outline only, centred on its middle, 69 high */
  function harePath(c) {
    c.beginPath();
    c.ellipse(0, 8, 15, 18, 0, 0, TAU);
    c.moveTo(16, -14); c.arc(7, -14, 9, 0, TAU);
    c.moveTo(6, -30); c.ellipse(2, -31, 3.6, 12, -0.15, 0, TAU);
    c.moveTo(13, -29); c.ellipse(9.5, -30, 3.6, 12, 0.2, 0, TAU);
    c.moveTo(-10, 16); c.arc(-14, 16, 4.5, 0, TAU);
    c.moveTo(14, 22); c.ellipse(8, 24, 8, 3.5, 0, 0, TAU);
  }
  /* the puppet itself, card or paper, with its painted eye; sx -1..1 turns it round */
  function drawHare(c, x, y, sx, paper) {
    c.save(); c.translate(x, y); c.scale(sx, 1);
    c.fillStyle = paper ? 'rgba(250,246,230,0.55)' : '#b8874e';
    harePath(c); c.fill();
    c.strokeStyle = paper ? 'rgba(170,160,130,0.8)' : '#7a5530'; c.lineWidth = 1.5; harePath(c); c.stroke();
    if (!paper && sx > 0) { c.fillStyle = '#2a1a10'; ell(c, 11, -16, 1.8, 1.8); c.fillStyle = '#e8a0a0'; ell(c, 16, -12, 1.6, 1.2); }
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var PZ = GG.Puppet = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, puppet: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TRIES: TRIES, GUESSES: GUESSES, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, scaleAt: scaleAt, WX: WX,
    data: function () {
      var d = GG.Save.data;
      if (!d.puppet || typeof d.puppet !== 'object') d.puppet = {};
      var s = d.puppet;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextTry: function () { var G = this.got(), O = order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
    score: function (G) { var n = 0, O = order(); for (var i = 0; i < O.length; i++) if (G[O[i].id] === O[i].ans) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 45, -1180, 300, 3, true, 2); },
    labelOf: function () { return ['TRY', 'shadow puppet']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the shadow puppet' : 'Tap to look at today\u2019s shadow puppet';
    },

    /* ---------- in the world ---------- */
    /* a table with a torch, a little hare on a stick and a white screen, painted once */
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
        c.fillStyle = '#5a6a7a'; c.fillRect(-20, -20, 7, 5); c.fillStyle = '#ffe9a0'; c.fillRect(-13.5, -20, 1.5, 5);
        c.fillStyle = 'rgba(255,240,180,0.35)'; c.beginPath(); c.moveTo(-12, -19); c.lineTo(12, -34); c.lineTo(12, -15); c.closePath(); c.fill();
        c.fillStyle = '#6a5030'; c.fillRect(-1.5, -22, 0.8, 8);
        c.fillStyle = '#b8874e'; ell(c, -1, -25, 3, 3.6); ell(c, -0.4, -30, 0.8, 2.6);
        c.fillStyle = '#f4efe2'; c.fillRect(12, -38, 8, 24);
        c.strokeStyle = '#a88a5a'; c.lineWidth = 0.6; c.strokeRect(12, -38, 8, 24);
        c.fillStyle = 'rgba(40,40,50,0.6)'; ell(c, 16, -27, 2.6, 4.4);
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
      GG.UI.open('screen-puppet');
      var body = document.querySelector('#screen-puppet .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    /* nothing on the card is moving */
    still: function () { return this.v.stage !== 'run'; },

    /* ---------- what she does ---------- */
    guess: function (g) {
      var v = this.v, T = this.nextTry();
      if (!v || v.stage !== 'guess' || !T || !(g === 'bigger' || g === 'smaller' || g === 'same') || !this.canStart()) return;
      var D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[T.id] = g;
      GG.Save.save();
      v.stage = 'run'; v.run = T; v.runT0 = Date.now(); v.last = T.id; v.told = false;
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    tell: function () {
      var v = this.v, T = v && v.run;
      if (!v || !T || v.told) return;
      v.told = true;
      var said = this.got()[T.id];
      v.said = (said === T.ans ? 'Right! ' : 'Not quite. ') + T.says;
      this.say(v.said);
    },
    finished: function () {
      var v = this.v, T = v && v.run;
      if (!v || v.stage !== 'run' || !T) return;
      this.tell();
      v.run = null;
      if (!this.nextTry()) this.finish();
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
      v.said = (v.said ? v.said + ' ' : '') + 'That is all three for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.';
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
      var T = this.nextTry(), G0 = this.got(), n = T ? order().filter(function (U) { return U.id in G0; }).length + 1 : 0;
      var ask = T ? (n === 1 ? ' The torch shines on the cut-out hare, and the hare\u2019s shadow falls on the screen.' : '') +
        ' Try ' + n + ' of 3: ' + T.ask + ' Will its shadow get bigger, smaller, or stay the same size?' : '';
      if (v.stage === 'run') this.say('Watch the shadow on the screen\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about shadows:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about shadows:' : 'Those were today\u2019s three tries. Come back tomorrow for three more.');
      this.renderButtons();
      var note = GG.$('pz-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days at the shadow puppet: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('pz-facts');
      if (fl && !fl.children.length) GG.PUPPET_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('pz-guess'), pick = GG.$('pz-pick'), acts = GG.$('pz-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var T = v.stage === 'guess' && this.nextTry();
        gs.classList.toggle('hidden', !T);
        if (T) GUESSES.forEach(function (g) { add(gs, g.name, '', function () { self.guess(g.id); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('puppet-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-puppet'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    /* where things stand f of the way through a try: torch x, puppet x, turn (1 to -1), paper (0 to 1) */
    pose: function (T, f) {
      var e = ease(f);
      return { tx: T.t0 + (T.t1 - T.t0) * e, px: T.p0 + (T.p1 - T.p0) * e, sx: T.turn ? edge(Math.cos(Math.PI * e)) : 1, paper: T.paper ? e : 0 };
    },
    draw: function () {
      var v = this.v, cv = GG.$('pz-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* a dim room, so the torchlight shows */
      c.fillStyle = '#3a3448'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#4a4058'; c.fillRect(0, FLOOR, CW, CH - FLOOR);
      /* which try is on show: the one running, else the next, else the last one done */
      var T = v.run || (v.stage === 'guess' ? this.nextTry() : null), t = -1;
      if (!T && v.last) T = tryOf(v.last);
      if (!T) T = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === T.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, P = this.pose(T, f), k = scaleAt(P.tx, P.px), k0 = scaleAt(T.t0, T.p0);
      /* the rail on the table */
      c.fillStyle = '#7a6040'; c.fillRect(30, FLOOR - 6, 420, 6);
      /* the screen, lit where the torch beam lands */
      c.fillStyle = '#e8e4da'; c.fillRect(SX0, SY0, SX1 - SX0, SY1 - SY0);
      var beam = clamp((SX0 - P.tx) * 0.36, 104, 150);
      c.save(); c.beginPath(); c.rect(SX0, SY0, SX1 - SX0, SY1 - SY0); c.clip();
      c.fillStyle = 'rgba(255,244,190,0.9)'; ell(c, (SX0 + SX1) / 2, TY, (SX1 - SX0) * 0.62, beam);
      /* a shadow shows only where the light would have fallen */
      c.beginPath(); c.ellipse((SX0 + SX1) / 2, TY, (SX1 - SX0) * 0.62, beam, 0, 0, TAU); c.clip();
      /* the shadow: the hare's outline, made bigger by straight lines from the torch, and its stick */
      var sa = 0.82 - 0.5 * P.paper, cx = (SX0 + SX1) / 2;
      c.save(); c.translate(cx, TY); c.scale(k * P.sx, k);
      c.fillStyle = 'rgba(40,36,50,' + sa + ')'; harePath(c); c.fill();
      c.fillRect(-1.2, 26, 2.4, (FLOOR - TY) );
      c.restore();
      c.restore();
      c.strokeStyle = '#a89a80'; c.lineWidth = 3; c.strokeRect(SX0, SY0, SX1 - SX0, SY1 - SY0);
      c.fillStyle = '#7a6040'; c.fillRect(SX0 + 10, SY1, 6, FLOOR - SY1); c.fillRect(SX1 - 16, SY1, 6, FLOOR - SY1);
      /* the beam, a pale cone from the torch to the screen */
      c.save(); c.beginPath(); c.rect(0, 0, CW, FLOOR - 6); c.clip();
      c.fillStyle = 'rgba(255,244,190,0.13)';
      c.beginPath(); c.moveTo(P.tx + 22, TY - 6); c.lineTo(SX0, TY - beam); c.lineTo(SX0, TY + beam); c.lineTo(P.tx + 22, TY + 6); c.closePath(); c.fill();
      c.restore();
      /* the torch on its stand */
      c.fillStyle = '#5a5a68'; c.fillRect(P.tx - 4, TY + 8, 8, FLOOR - TY - 14);
      c.fillStyle = '#6a7a8a'; GG.roundRect(c, P.tx - 26, TY - 9, 42, 18, 5); c.fill();
      c.fillStyle = '#8a9aaa'; c.fillRect(P.tx + 14, TY - 12, 8, 24);
      c.fillStyle = '#fff2b0'; c.fillRect(P.tx + 21, TY - 10, 3, 20);
      c.fillStyle = '#3a3a48'; c.fillRect(P.tx - 24, FLOOR - 8, 40, 8);
      /* the puppet on its stick */
      c.fillStyle = '#6a5030'; c.fillRect(P.px - 1.5, TY + 26, 3, FLOOR - TY - 32);
      c.fillStyle = '#3a3a48'; c.fillRect(P.px - 14, FLOOR - 8, 28, 8);
      drawHare(c, P.px, TY, P.sx, P.paper > 0.5);
      if (P.paper > 0 && P.paper < 1) { c.globalAlpha = 1 - Math.abs(P.paper - 0.5) * 2; c.fillStyle = 'rgba(255,255,255,0.6)'; ell(c, P.px, TY, 26, 40); c.globalAlpha = 1; }
      /* what is what, on the floor */
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(240,232,216,0.75)'; c.font = '800 15px Nunito, sans-serif';
      c.fillText('torch', clamp(P.tx, 40, 420), FLOOR + 30); c.fillText(P.paper > 0.5 ? 'tracing-paper hare' : 'card hare', clamp(P.px, 80, 400), FLOOR + 30, 150); c.fillText('screen', (SX0 + SX1) / 2, FLOOR + 30);
      /* how big the shadow is now, against how big it was */
      var sh = Math.round(69 * k), sh0 = Math.round(69 * k0);
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = '#f4ead8'; c.font = '800 16px Nunito, sans-serif';
      c.fillText('Shadow ' + Math.round(sh / 69 * 10) / 10 + ' times as tall as the hare', 236, 52, 400);
      if (t >= 0 && f >= 1) {
        var said = this.got()[T.id], ok = said === T.ans, word = T.ans === 'bigger' ? 'It got bigger' : T.ans === 'smaller' ? 'It got smaller' : 'It stayed the same size';
        c.fillStyle = ok ? '#a8e090' : '#f0a080'; c.font = '800 18px Nunito, sans-serif';
        c.fillText(word + (T.paper ? ', but paler' : '') + (ok ? '  \u2713' : '  \u2717'), 236, 80, 400);
      }
      void sh0;
      /* the three tries along the top, with a tick or a cross once done */
      var G = this.got(), O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 80 + i * 150, done = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === T ? 'rgba(240,176,48,0.55)' : 'rgba(255,255,255,0.85)';
        c.fillRect(tx - 72, 6, 144, 24);
        c.fillStyle = '#2a2a3a'; c.fillText(o2.name, done ? tx - 10 : tx, 18, done ? 112 : 136);
        if (done) { var ok2 = G[o2.id] === o2.ans; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', tx + 58, 18); }
      }
    },
    init: function () { this.bind(); }
  };
  GG.tableBase(PZ, { key: 'puppet', pre: 'pz', hint: 'Near here there is a torch, a screen and a cut-out hare. What happens to its shadow?', wait: WAIT, qs: QS, cw: CW, ch: CH });
  void PZ; void nameOf;
})(window.GG = window.GG || {});
