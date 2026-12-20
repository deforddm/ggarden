/* Guin's Garden - v1.118: The washing line

   A washing line between two posts, with two wet cloths pegged on it, one
   on the left and one on the right. Each day three races: the two cloths
   are hung in two different ways, one thing changed between them (in the
   sunshine or in the shade, in the breeze or sheltered behind a fence,
   spread out flat or bunched up), or with nothing changed at all. She
   says which will dry first, the left, the right, or both together, and
   then watches them dry: the dark wet patch fading, drips falling, and wisps
   rising as the water evaporates.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Temperature and evaporation: do
     and review": "Evaporation is the change in state from a liquid to a
     gas"; "Although water can evaporate at low temperatures, the speed of
     evaporation increases as the temperature increases"; children may think
     "that evaporation only occurs at high temperatures" and "that water
     cannot exist in a gas state because they cannot see it"; in a fair test
     you keep "all but 1" of the variables the same; "Evaporation gets
     quicker as temperature increases."
   - NSTA, Science and Children (February 2020), "What's the difference
     between evaporation and boiling?": "Clothes drying on a clothesline
     will dry faster on a summer day than in winter"; "The wind causes that
     moisture to evaporate faster"; "Water evaporates faster when the air is
     dry"; "Increasing surface area will provide more surface from which
     water can evaporate", so a damp towel dries faster spread out than
     bunched up.
   - New Zealand Council for Educational Research, Assessment Resource
     Banks, "Evaporating water": "Heat, air movement and surface area all
     affect the speed of evaporation"; surface area is "the area of water
     exposed to the air"; the spread-out towel dries most quickly.

   Sparkles: 1 for each day's three, 1 more when all three guesses were
   right, and 1 for each of seven questions answered (one a day, after the
   three). Saved: Save.data.washing = { days, right (days with all three
   right), best, day, got (that day's guesses: race id -> 'left', 'right'
   or 'same'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the shadow puppet */
  var WAIT = 1425;
  var CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_RIGHT = 1, PER_DAY = 3;
  /* the line, the two cloths' middles, and the ground */
  var LINE = 92, LX = 186, RX = 414, GROUND = 330;
  /* seconds for a cloth that dries at speed 1 */
  var DRY = 2.2;

  var GUESS = [
    { id: 'left', name: 'The left one' },
    { id: 'right', name: 'The right one' },
    { id: 'same', name: 'Both together' }
  ];
  /* the races: a and b are the two ways of hanging a cloth (speed: how fast
     it dries); which side a goes on is shuffled from day to day; win says
     which dries first */
  var RACES = [
    { id: 'sun', name: 'Sun or shade', a: { look: 'sun', speed: 1 }, b: { look: 'shade', speed: 0.55 }, win: 'a',
      set: 'One cloth hangs in the sunshine. The other hangs in the shade of the shed.',
      says: 'The one in the sunshine dried first. The warmer it is, the faster water evaporates.' },
    { id: 'wind', name: 'Breeze or fence', a: { look: 'breeze', speed: 1 }, b: { look: 'fence', speed: 0.6 }, win: 'a',
      set: 'One cloth hangs where the breeze blows. The other hangs behind a fence, out of the wind.',
      says: 'The one in the breeze dried first. Wind makes water evaporate faster.' },
    { id: 'spread', name: 'Flat or bunched', a: { look: 'flat', speed: 1 }, b: { look: 'bunched', speed: 0.5 }, win: 'a',
      set: 'One cloth is pegged out flat. The other is bunched up in a ball on the line.',
      says: 'The flat one dried first. Spread out, more of the wet cloth is open to the air, so more water can evaporate from it at once.' },
    { id: 'same', name: 'Just the same', a: { look: 'flat', speed: 1 }, b: { look: 'flat', speed: 1 }, win: 'same',
      set: 'Two cloths, just the same and just as wet, hang side by side.',
      says: 'They dried together! Nothing was different between them, so neither could dry first. In a fair test you change just one thing, and that is the thing that makes the difference.' }
  ];

  var QS = [
    { id: 'evap', q: 'What is it called when liquid water changes into a gas?',
      opts: ['Evaporation', 'Condensation', 'Melting'], right: 0,
      why: 'Evaporation is the change from a liquid to a gas. When washing dries, the water in it evaporates.' },
    { id: 'warm', q: 'How does warmth change how fast water evaporates?',
      opts: ['The warmer it is, the faster', 'The warmer it is, the slower', 'It makes no difference'], right: 0,
      why: 'Water evaporates faster as the temperature goes up, so washing dries faster on a summer day than in winter.' },
    { id: 'cold', q: 'Can water evaporate on a cold day?',
      opts: ['Yes, just more slowly', 'No, only when it is hot', 'Only when it boils'], right: 0,
      why: 'Water evaporates even when it is cold, only more slowly. That is why washing still dries in winter, given time.' },
    { id: 'wind', q: 'Why does washing dry faster on a windy day?',
      opts: ['Wind makes water evaporate faster', 'Wind turns the water into ice', 'Wind makes the cloth heavier'], right: 0,
      why: 'Moving air makes water evaporate faster, so washing dries quicker in a breeze.' },
    { id: 'spread', q: 'Why does a towel dry faster spread out than bunched up?',
      opts: ['More of it is open to the air', 'It is warmer bunched up', 'Bunched up, it holds less water'], right: 0,
      why: 'Spread out, more of the wet towel is open to the air, and water evaporates from the part that touches the air.' },
    { id: 'where', q: 'Where does the water go when washing dries?',
      opts: ['Into the air, as a gas you cannot see', 'Down into the ground', 'Nowhere: it just disappears'], right: 0,
      why: 'It evaporates into the air as a gas. You cannot see it, but it is still there.' },
    { id: 'fair', q: 'In a fair test, how many things do you change?',
      opts: ['Just one', 'Two', 'All of them'], right: 0,
      why: 'In a fair test you change just one thing and keep everything else the same, so you know what made the difference.' }
  ];

  GG.WASHING_FACTS = [
    'Evaporation is when a liquid changes into a gas. When washing dries, the water in it evaporates into the air.',
    'Once water has evaporated, it is a gas in the air. You cannot see it, but it is still there.',
    'Water evaporates even on a cold day, but the warmer it is, the faster it evaporates. Washing dries faster on a summer day than in winter.',
    'Wind makes water evaporate faster, so washing dries quicker on a breezy day.',
    'Water evaporates faster when the air is dry.',
    'The more of a wet thing is open to the air, the faster it dries: a towel spread out dries quicker than one bunched up.',
    'In a fair test, you change just one thing and keep everything else the same.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function raceOf(id) { for (var i = 0; i < RACES.length; i++) if (RACES[i].id === id) return RACES[i]; return null; }
  /* which side today's a goes on: the same all day, shuffled from day to day */
  function aLeft(R) { return GG.answerOrder ? GG.answerOrder('washing-side-' + R.id, 2)[0] === 0 : true; }
  function rightGuess(R) { return R.win === 'same' ? 'same' : ((R.win === 'a') === aLeft(R) ? 'left' : 'right'); }
  function sides(R) { return aLeft(R) ? [R.a, R.b] : [R.b, R.a]; }
  /* how long the whole race lasts: until the slower cloth is dry */
  function runTime(R) { return DRY / Math.min(R.a.speed, R.b.speed); }
  /* how wet a cloth still is, t seconds in: 1 soaking, 0 dry */
  function wet(C, t) { var w = 1 - t * C.speed / DRY; return w < 1e-6 ? 0 : clamp(w, 0, 1); }
  /* today's three, in the day's own order */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('washing-order', RACES.length) : RACES.map(function (x, i) { return i; }), out = [];
    for (var i = 0; i < o.length && out.length < PER_DAY; i++) out.push(RACES[o[i]]);
    return out;
  }

  /* one cloth on the line, darker while wet, with drips and wisps */
  function drawCloth(c, C, x, t, now) {
    var w = wet(C, t), dry = [236, 222, 196], soak = [150, 120, 96];
    var col = 'rgb(' + dry.map(function (d, i) { return Math.round(d + (soak[i] - d) * w); }).join(',') + ')';
    var sway = C.look === 'breeze' ? Math.sin(now / 260) * 6 : 0;
    c.fillStyle = col; c.strokeStyle = 'rgba(90,70,50,0.6)'; c.lineWidth = 1.5;
    if (C.look === 'bunched') {
      ell(c, x, LINE + 34, 30, 28); c.beginPath(); c.ellipse(x, LINE + 34, 30, 28, 0, 0, TAU); c.stroke();
      c.strokeStyle = 'rgba(90,70,50,0.35)'; c.beginPath(); c.moveTo(x - 18, LINE + 26); c.quadraticCurveTo(x, LINE + 40, x + 16, LINE + 22); c.moveTo(x - 12, LINE + 46); c.quadraticCurveTo(x + 4, LINE + 36, x + 20, LINE + 48); c.stroke();
    } else {
      c.beginPath(); c.moveTo(x - 52, LINE); c.lineTo(x + 52, LINE); c.lineTo(x + 52 + sway, LINE + 118); c.lineTo(x - 52 + sway, LINE + 118); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(160,120,80,0.35)'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(x - 52 + sway * 0.9, LINE + 104); c.lineTo(x + 52 + sway * 0.9, LINE + 104); c.stroke();
    }
    /* pegs */
    c.fillStyle = '#c8945a'; c.fillRect(x - 40, LINE - 7, 5, 14); c.fillRect(x + 35, LINE - 7, 5, 14);
    var bottom = C.look === 'bunched' ? LINE + 62 : LINE + 118;
    /* drips while still soaking */
    if (w > 0.45) {
      c.fillStyle = 'rgba(90,150,220,0.8)';
      for (var k = 0; k < 3; k++) { var dy = ((now / 7 + k * 90) % 160), dx = x + (k - 1) * 26 + sway; if (bottom + dy < GROUND) ell(c, dx, bottom + dy, 2.2, 3); }
    }
    /* wisps of water vapour rising while it dries (only drawn to show it: the gas itself cannot be seen) */
    if (t > 0 && w > 0) {
      c.strokeStyle = 'rgba(255,255,255,' + (0.5 * Math.min(1, w * 2)).toFixed(2) + ')'; c.lineWidth = 2;
      for (var j = 0; j < 3; j++) {
        var ph = ((now / 900) + j / 3) % 1, wx = x + (j - 1) * 28, wy = LINE - 8 - ph * 50;
        c.beginPath(); c.moveTo(wx, wy + 14); c.quadraticCurveTo(wx + 8, wy + 7, wx, wy); c.quadraticCurveTo(wx - 8, wy - 7, wx, wy - 14); c.stroke();
      }
    }
    if (w <= 0 && t > 0) {
      c.fillStyle = 'rgba(255,255,255,0.9)'; GG.roundRect(c, x - 30, LINE - 46, 60, 24, 8); c.fill();
      c.fillStyle = '#3e7a2a'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Dry!', x, LINE - 34);
    }
  }
  /* what is around a cloth: the sun, the shed's shade, the breeze, the fence */
  function drawPlace(c, C, x, now) {
    if (C.look === 'sun') {
      c.fillStyle = 'rgba(255,214,80,0.25)'; ell(c, x, 210, 110, 150);
      c.fillStyle = '#ffd24a'; ell(c, x + 78, 58, 18, 18);
    } else if (C.look === 'shade') {
      c.fillStyle = 'rgba(40,50,70,0.28)'; c.fillRect(x - 110, 40, 220, GROUND - 40);
      c.fillStyle = '#8a6a4a'; c.fillRect(x + 62, 120, 52, GROUND - 120);
      c.fillStyle = '#6a4a30'; c.beginPath(); c.moveTo(x + 54, 124); c.lineTo(x + 88, 96); c.lineTo(x + 122, 124); c.closePath(); c.fill();
      c.fillStyle = '#f4ead8'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('shed', x + 88, 150);
    } else if (C.look === 'breeze') {
      c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2.5;
      for (var k = 0; k < 4; k++) {
        var ph = ((now / 1400) + k / 4) % 1, bx = x - 120 + ph * 90, by = 130 + k * 34;
        c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo(bx + 20, by - 8, bx + 40, by); c.stroke();
      }
    } else if (C.look === 'fence') {
      c.fillStyle = '#a07a50';
      for (var f = 0; f < 5; f++) { c.fillRect(x - 106 + f * 13, 140, 11, GROUND - 140); c.beginPath(); c.moveTo(x - 106 + f * 13, 140); c.lineTo(x - 100.5 + f * 13, 132); c.lineTo(x - 95 + f * 13, 140); c.fill(); }
      c.fillStyle = '#8a6440'; c.fillRect(x - 108, 170, 68, 6); c.fillRect(x - 108, 260, 68, 6);
      c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2.5;
      for (var k2 = 0; k2 < 3; k2++) { var ph2 = ((now / 1400) + k2 / 3) % 1, bx2 = x - 190 + ph2 * 60, by2 = 160 + k2 * 40; c.beginPath(); c.moveTo(bx2, by2); c.quadraticCurveTo(bx2 + 15, by2 - 6, bx2 + 30, by2); c.stroke(); }
    }
  }

  /* ------------------------------------------------------------------ */
  var WL = GG.Washing = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, washing: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    RACES: RACES, GUESS: GUESS, QS: QS, PER_DAY: PER_DAY, DRY: DRY,
    order: order, rightGuess: rightGuess, aLeft: aLeft, runTime: runTime, wet: wet, sides: sides,
    data: function () {
      var d = GG.Save.data;
      if (!d.washing || typeof d.washing !== 'object') d.washing = {};
      var s = d.washing;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextRace: function () { var G = this.got(), O = order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
    score: function (G) { var n = 0, O = order(); for (var i = 0; i < O.length; i++) if (G[O[i].id] === rightGuess(O[i])) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 46, 1180, 300, 3, true, 2); },
    labelOf: function () { return ['DRY', 'washing line']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the washing line' : 'Tap to look at today\u2019s washing line';
    },

    /* ---------- in the world ---------- */
    /* two posts, a line and two cloths, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 28, OY = 44;
      cv.width = 56 * S; cv.height = 48 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 2, 26, 4);
        c.fillStyle = '#8a6440'; c.fillRect(-24, -40, 3, 42); c.fillRect(21, -40, 3, 42);
        c.strokeStyle = '#e8e4da'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(-22, -37); c.quadraticCurveTo(0, -33, 22, -37); c.stroke();
        c.fillStyle = '#9a7a5e'; c.fillRect(-17, -35, 14, 16);
        c.fillStyle = '#e8dcc0'; c.fillRect(3, -35, 14, 16);
        c.fillStyle = '#c8945a'; c.fillRect(-15, -37, 1.5, 4); c.fillRect(-6, -37, 1.5, 4); c.fillRect(5, -37, 1.5, 4); c.fillRect(14, -37, 1.5, 4);
        c.fillStyle = 'rgba(90,150,220,0.8)'; ell(c, -10, -15, 0.9, 1.3); ell(c, -13, -11, 0.9, 1.3);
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
      GG.UI.open('screen-washing');
      var body = document.querySelector('#screen-washing .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    /* nothing on the card is moving */
    still: function () { return this.v.stage !== 'run'; },

    /* ---------- what she does ---------- */
    guess: function (g) {
      var v = this.v, R = this.nextRace();
      if (!v || v.stage !== 'guess' || !R || !(g === 'left' || g === 'right' || g === 'same') || !this.canStart()) return;
      var D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[R.id] = g;
      GG.Save.save();
      v.stage = 'run'; v.run = R; v.runT0 = Date.now(); v.last = R.id; v.told = false;
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    tell: function () {
      var v = this.v, R = v && v.run;
      if (!v || !R || v.told) return;
      v.told = true;
      var said = this.got()[R.id];
      v.said = (said === rightGuess(R) ? 'Right! ' : 'Not quite. ') + R.says;
      this.say(v.said);
    },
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
      var n = this.score(G), all = n === PER_DAY, pay = PAY_DAY + (all ? PAY_RIGHT : 0);
      D.days++; D.day = day();
      if (all) D.right++;
      if (n > D.best) D.best = n;
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done';
      v.said = (v.said ? v.said + ' ' : '') + 'That is all three races for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.';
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
      var R = this.nextRace(), G0 = this.got(), n = R ? order().filter(function (U) { return U.id in G0; }).length + 1 : 0;
      var setLine = R ? (function () { var S = sides(R), lw = { sun: 'in the sunshine', shade: 'in the shade', breeze: 'in the breeze', fence: 'behind the fence', flat: 'pegged out flat', bunched: 'bunched up' }; return R.win === 'same' ? R.set : 'The left cloth is ' + lw[S[0].look] + ', and the right one is ' + lw[S[1].look] + '.'; })() : '';
      var ask = R ? (n === 1 ? ' Two cloths have just come out of the wash, both just as wet.' : '') +
        ' Race ' + n + ' of 3: ' + setLine + ' Which will dry first?' : '';
      if (v.stage === 'run') this.say('Watch them dry\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about drying:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about drying:' : 'Those were today\u2019s three races. Come back tomorrow for three more.');
      this.renderButtons();
      var note = GG.$('wl-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days at the washing line: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('wl-facts');
      if (fl && !fl.children.length) GG.WASHING_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('wl-guess'), pick = GG.$('wl-pick'), acts = GG.$('wl-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var R = v.stage === 'guess' && this.nextRace();
        gs.classList.toggle('hidden', !R);
        if (R) GUESS.forEach(function (g) { add(gs, g.name, '', function () { self.guess(g.id); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('washing-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-washing'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('wl-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* a garden: sky, grass */
      c.fillStyle = '#cfe8f6'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#9ccc78'; c.fillRect(0, GROUND, CW, CH - GROUND);
      /* which race is on show: the one running, else the next, else the last one done */
      var R = v.run || (v.stage === 'guess' ? this.nextRace() : null), t = -1, T = 0;
      if (!R && v.last) R = raceOf(v.last);
      if (!R) R = order()[0];
      T = runTime(R);
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, T);
        if (el >= T) this.tell();
        if (el >= T + 2.4) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === R.id) t = T;
      var S = sides(R);
      drawPlace(c, S[0], LX, now); drawPlace(c, S[1], RX, now);
      /* the posts and the line */
      c.fillStyle = '#8a6440'; c.fillRect(54, LINE - 16, 10, GROUND - LINE + 16); c.fillRect(CW - 64, LINE - 16, 10, GROUND - LINE + 16);
      c.strokeStyle = '#f4f0e6'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(59, LINE - 10); c.quadraticCurveTo(CW / 2, LINE + 8, CW - 59, LINE - 10); c.stroke();
      drawCloth(c, S[0], LX, Math.max(0, t), now); drawCloth(c, S[1], RX, Math.max(0, t), now);
      /* how wet each still is, under it */
      c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < 2; i++) {
        var w = wet(S[i], Math.max(0, t)), x = i ? RX : LX;
        c.fillStyle = 'rgba(255,255,255,0.85)'; GG.roundRect(c, x - 60, GROUND + 14, 120, 16, 8); c.fill();
        c.fillStyle = '#5a8ad0'; GG.roundRect(c, x - 60, GROUND + 14, 120 * w, 16, 8); c.fill();
        c.fillStyle = '#3a4a2a'; c.font = '800 15px Nunito, sans-serif';
        c.fillText(w <= 0 ? 'dry' : w >= 1 ? 'soaking wet' : 'drying', x, GROUND + 44);
      }
      /* the three races along the top, with a tick or a cross once done */
      var G = this.got(), O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 104 + i * 196, done = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === R ? 'rgba(240,176,48,0.55)' : 'rgba(255,255,255,0.85)';
        c.fillRect(tx - 92, 6, 184, 22);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, done ? tx - 10 : tx, 17, done ? 160 : 174);
        if (done) { var ok = G[o2.id] === rightGuess(o2); c.fillStyle = ok ? '#3a8a2a' : '#b0482a'; c.fillText(ok ? '\u2713' : '\u2717', tx + 78, 17); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); }
    },
    init: function () { this.bind(); }
  };
  GG.tableBase(WL, { key: 'washing', pre: 'wl', hint: 'Near here there is a washing line with two wet cloths on it. Which will dry first?', wait: WAIT, qs: QS, cw: CW, ch: CH });
  void WL;
})(window.GG = window.GG || {});
