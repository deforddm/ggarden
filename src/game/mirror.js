/* Guin's Garden - v1.104: The mirror puzzle.

   A little table with a board on it, laid out in squares: a torch at one
   side, a gold star card to light up, a few cardboard boxes in the way, and
   small mirrors on stands that she turns by tapping them. Each day there
   are three puzzles, one easy (one mirror), one harder (two) and one
   hardest (three). She turns the mirrors until the torch's beam bounces
   off them and lands on the star. It is a game about how light travels and
   how it is reflected.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Changing the direction of light":
     "When light is reflected off the surface of an object, it changes
     direction"; "Mirrors are sometimes used to deliberately change the
     direction of a beam of light"; "A periscope has angled mirrors to
     enable you to see over walls or around corners"; "If light is
     reflected, it is bounced off a surface"; "Light travels in straight
     lines"; the best surface for deliberately changing the direction of a
     beam of light is "a mirror"; a good model of how light is reflected is
     "rolling a ball towards a wall at an angle"; a common misconception is
     that "Light can only reflect off shiny surface"; describe the journey
     of light from a light source, via objects to a mirror, and then to our
     eyes.
   - Oak National Academy, KS2 science, "Measuring reflected light: do and
     review": "Reflected light bounces off the surface at the same angle as
     it hits it"; "If you change the angle that light hits a surface, the
     angle of reflection will also change"; "Mirrors are highly reflective";
     mirrors, metal spoons and kitchen foil are made from highly reflective
     materials.

   How it is drawn is the game's own: a picture of what happens. The
   mirrors stand at a slant, so each one turns the beam a quarter turn; the
   beam leaves a mirror at the same angle as it arrives.

   Sparkles: 1 for each day's three puzzles, 1 more when all three were
   done with the fewest turns of the mirrors, and 1 for each of seven
   questions answered (one a day, after the puzzles). Saved:
   Save.data.mirror = { days, neat (days with the fewest turns), day, got
   (that day's puzzles: turns used), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the torch test */
  var WAIT = 1035;
  var REACH = 50, HINT = 380, CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_NEAT = 1, PAY_Q = 1;

  /* the board: COLS x ROWS squares of SQ px, its top left at (BX, BY) */
  var COLS = 7, ROWS = 4, SQ = 66, BX = 76, BY = 70;
  /* the puzzles, three of each kind (tier 0 easy, 1 harder, 2 hardest).
     row: the torch's row (it shines to the right, from the left edge);
     star: the star card's square; boxes: squares that block the light;
     m: the mirrors, [col, row, slant at the start], where 1 is / and -1 is \ */
  var LEVELS = [
    { id: 'e1', tier: 0, row: 1, star: [4, 3], boxes: [], m: [[4, 1, 1]] },
    { id: 'e2', tier: 0, row: 2, star: [2, 0], boxes: [[5, 2]], m: [[2, 2, -1]] },
    { id: 'e3', tier: 0, row: 0, star: [5, 3], boxes: [[3, 2], [6, 0]], m: [[5, 0, 1]] },
    { id: 'm1', tier: 1, row: 3, star: [6, 0], boxes: [[4, 3], [4, 2]], m: [[2, 3, -1], [2, 0, -1]] },
    { id: 'm2', tier: 1, row: 0, star: [0, 3], boxes: [[5, 0], [1, 1]], m: [[3, 0, 1], [3, 3, -1]] },
    { id: 'm3', tier: 1, row: 1, star: [6, 3], boxes: [[4, 1], [4, 2]], m: [[1, 1, 1], [1, 3, 1]] },
    { id: 'h1', tier: 2, row: 3, star: [5, 3], boxes: [[3, 1], [3, 2], [3, 3]], m: [[1, 3, -1], [1, 0, -1], [5, 0, 1]], scope: true },
    { id: 'h2', tier: 2, row: 0, star: [6, 0], boxes: [[4, 0], [4, 1]], m: [[2, 0, 1], [2, 2, 1], [6, 2, -1]] },
    { id: 'h3', tier: 2, row: 2, star: [1, 3], boxes: [[3, 3], [6, 1]], m: [[5, 2, -1], [5, 0, 1], [1, 0, -1]] }
  ];
  var NAMES = ['A', 'B', 'C'];

  var QS = [
    { id: 'lines', q: 'How does light travel?',
      opts: ['In straight lines', 'In wiggly lines', 'Round in circles'], right: 0,
      why: 'Light travels in straight lines, until something like a mirror changes its direction.' },
    { id: 'reflect', q: 'What happens to light when it is reflected?',
      opts: ['It bounces off and changes direction', 'It stops still', 'It goes straight through'], right: 0,
      why: 'If light is reflected, it is bounced off a surface, and it changes direction.' },
    { id: 'angle', q: 'Light hits a mirror at a slant. How does it bounce off?',
      opts: ['At the same angle as it hit it', 'Always straight back the way it came', 'Always straight up'], right: 0,
      why: 'Reflected light bounces off a surface at the same angle as it hits it. Change the angle it hits, and the angle it bounces off changes too.' },
    { id: 'best', q: 'Which is best for changing the direction of a beam of light?',
      opts: ['A mirror', 'A piece of cardboard', 'A wooden block'], right: 0,
      why: 'Mirrors are highly reflective, so they are the best for changing the direction of a beam of light.' },
    { id: 'scope', q: 'What does a periscope use to let you see over a wall?',
      opts: ['Angled mirrors', 'A magnet', 'A very bright torch'], right: 0,
      why: 'A periscope has angled mirrors, which let you see over walls or around corners.' },
    { id: 'shiny', q: 'Do only shiny things reflect light?',
      opts: ['No, that is a common mistake', 'Yes, only shiny things do', 'Only mirrors reflect light'], right: 0,
      why: 'Thinking that light only reflects off shiny surfaces is a common mistake. Shiny things like mirrors are just very good at it.' },
    { id: 'model', q: 'Which of these is a good way to picture light being reflected?',
      opts: ['Rolling a ball at a wall at an angle', 'Dropping a stone in a pond', 'Blowing up a balloon'], right: 0,
      why: 'A ball rolled at a wall at an angle bounces off at the same angle, just as light does from a mirror.' }
  ];

  GG.MIRROR_FACTS = [
    'Light travels in straight lines.',
    'If light is reflected, it is bounced off a surface, and it changes direction.',
    'Reflected light bounces off a surface at the same angle as it hits it. Change the angle it hits a mirror, and the angle it bounces off changes too.',
    'Mirrors are highly reflective, so they are used to change the direction of a beam of light. Metal spoons and kitchen foil are highly reflective too.',
    'A periscope has angled mirrors, so you can see over walls or around corners.',
    'A common mistake is to think that light only reflects off shiny surfaces. Shiny things like mirrors are just very good at it.',
    'When you see something in a mirror, light has travelled from the thing to the mirror, and then bounced off it into your eyes.',
    'Try it with a grown-up: in a dim room, shine a torch at a mirror and tilt the mirror a little. Where does the spot of light go?'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function levelOf(id) { for (var i = 0; i < LEVELS.length; i++) if (LEVELS[i].id === id) return LEVELS[i]; return null; }
  /* today's three: one of each kind, easiest first */
  function order() {
    var out = [];
    for (var t = 0; t < 3; t++) {
      var of = LEVELS.filter(function (L) { return L.tier === t; });
      var k = GG.answerOrder ? GG.answerOrder('mirror-' + t, of.length)[0] : day() % of.length;
      out.push(of[k]);
    }
    return out;
  }
  function startOf(L) { return L.m.map(function (m) { return m[2]; }); }
  /* the beam's path, with the mirrors' slants st: the points where it
     turns (square centres, in squares), whether it reaches the star, and
     where it stops (an edge, a box or the star) */
  function trace(L, st) {
    var x = -1, y = L.row, dx = 1, dy = 0, pts = [[-0.5, L.row]], hit = false, end = 'edge', i, n;
    for (n = 0; n < 64; n++) {
      x += dx; y += dy;
      if (x < 0 || y < 0 || x >= COLS || y >= ROWS) { pts.push([x - dx * 0.5, y - dy * 0.5]); break; }
      if (x === L.star[0] && y === L.star[1]) { pts.push([x, y]); hit = true; end = 'star'; break; }
      var box = false;
      for (i = 0; i < L.boxes.length; i++) if (L.boxes[i][0] === x && L.boxes[i][1] === y) box = true;
      if (box) { pts.push([x - dx * 0.5, y - dy * 0.5]); end = 'box'; break; }
      for (i = 0; i < L.m.length; i++) if (L.m[i][0] === x && L.m[i][1] === y) {
        /* the same angle out as in: a quarter turn, one way or the other */
        var s = st[i], ndx = s > 0 ? -dy : dy, ndy = s > 0 ? -dx : dx;
        dx = ndx; dy = ndy; pts.push([x, y]); break;
      }
    }
    return { pts: pts, hit: hit, end: end };
  }
  /* the fewest turns of the mirrors that light the star, from slants st */
  function fewest(L, st) {
    var m = L.m.length, best = -1;
    for (var mask = 0; mask < (1 << m); mask++) {
      var s2 = st.slice(), n = 0;
      for (var i = 0; i < m; i++) if (mask & (1 << i)) { s2[i] = -s2[i]; n++; }
      if (trace(L, s2).hit && (best < 0 || n < best)) best = n;
    }
    return best;
  }
  function saysOf(L) {
    if (L.scope) return 'That is just how a periscope works: angled mirrors take the light up, over the wall and down again.';
    if (L.tier === 0) return 'Light travels in a straight line until the mirror bounces it off in a new direction.';
    if (L.tier === 1) return 'Each mirror changes the direction of the light, and between them it still goes in straight lines.';
    return 'Three bounces! Each time, the light leaves the mirror at the same angle as it arrives.';
  }

  /* ------------------------------------------------------------------ */
  var RF = GG.Mirror = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, mirror: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    LEVELS: LEVELS, QS: QS, COLS: COLS, ROWS: ROWS, SQ: SQ, BX: BX, BY: BY,
    order: order, trace: trace, fewest: fewest, startOf: startOf, levelOf: levelOf,
    data: function () {
      var d = GG.Save.data;
      if (!d.mirror || typeof d.mirror !== 'object') d.mirror = {};
      var s = d.mirror;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.neat >= 0)) s.neat = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.mirror; return s && typeof s === 'object' ? s : null; },
    doneToday: function () { var D = this.peek(); return !!(D && D.day === day()); },
    canStart: function () { return !this.doneToday(); },
    busy: function () { return this.canStart(); },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextLevel: function () { var G = this.got(), O = order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 33, -300, -1180, true, true, true); },
    near: function (P) {
      var s = this.spot();
      if (!s) return null;
      var dx = P.x - s.x, dy = (P.y - (s.y + 14)) * 1.2;
      return dx * dx + dy * dy < REACH * REACH ? s : null;
    },
    at: function (x, y) {
      var s = this.spot();
      return s && x > s.x - 28 && x < s.x + 28 && y > s.y - 44 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['TRY', 'mirror puzzle']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the mirror puzzle' : 'Tap to look at today\u2019s mirror puzzles';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      if (this._ticks < WAIT) { this._ticks++; return; }
      var D = this.peek();
      if (D && (D.hinted || D.days)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Near here there is a board with a torch, a gold star and some little mirrors. Can you bounce the light on to the star?', 6000);
    },
    question: function () {
      var D = this.data();
      for (var i = 0; i < QS.length; i++) if (!D.q[QS[i].id]) return QS[i];
      return null;
    },

    /* ---------- in the world ---------- */
    collect: function (list, cam) {
      var s = this.spot();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 60 || s.x > cam.x + vw + 60 || s.y < cam.y - 10 || s.y > cam.y + vh + 80) return;
      this._entry.y = s.y;
      var U = this._under;
      if (U && U.size) {
        var j = 0;
        for (var i = 0; i < list.length; i++) { var e = list[i]; if (!(e.p && U.has(e.p))) list[j++] = e; }
        list.length = j;
      }
      list.push(this._entry);
    },
    /* a little table with a board, a torch, a star card and two mirrors, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 50;
      cv.width = 52 * S; cv.height = 54 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        /* the table, with the board on top */
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = '#34405a'; c.fillRect(-20, -17, 40, 3.5);
        /* the torch at one end, and its beam bouncing off two mirrors */
        c.fillStyle = '#3a6ad0'; c.fillRect(-20, -21, 6, 3.5);
        c.strokeStyle = 'rgba(255,236,150,0.95)'; c.lineWidth = 1; c.beginPath(); c.moveTo(-14, -19.3); c.lineTo(-5, -19.3); c.lineTo(-5, -27); c.lineTo(8, -27); c.stroke();
        c.fillStyle = '#dfe6ee'; c.save(); c.translate(-5, -20); c.rotate(-0.8); c.fillRect(-3.5, -0.8, 7, 1.6); c.restore();
        c.save(); c.translate(-5, -27); c.rotate(-0.8); c.fillRect(-3.5, -0.8, 7, 1.6); c.restore();
        /* the gold star card */
        c.fillStyle = '#f4f0e0'; c.fillRect(8, -31, 9, 9);
        c.fillStyle = '#e8b020'; star(c, 12.5, -26.5, 3.4, 1.5);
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
      this.v = { stage: this.doneToday() ? 'done' : 'play', L: null, st: null, turns: 0, said: null, asked: null, wrong: {}, flash: 0 };
      if (this.v.stage === 'play') this.begin();
      this.render();
      GG.UI.open('screen-mirror');
      var body = document.querySelector('#screen-mirror .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf && window.cancelAnimationFrame) window.cancelAnimationFrame(this._raf); this._raf = 0; },
    say: function (s) { var e = GG.$('rf-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('rf-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), hh = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
      this._dpr = dpr;
    },
    loop: function () {
      var self = this;
      if (!window.requestAnimationFrame || this._raf) return;
      var step = function () {
        self._raf = 0;
        if (!self.open_) return;
        if (!GG.cardRests || !GG.cardRests(self)) self.draw();
        self._raf = window.requestAnimationFrame(step);
      };
      this._raf = window.requestAnimationFrame(step);
    },
    /* nothing on the card is moving, except for a moment after the star lights up */
    still: function () { return !(this.v.flash && Date.now() - this.v.flash < 1600); },

    /* ---------- what she does ---------- */
    /* set up the next puzzle, with the mirrors as they start */
    begin: function () {
      var v = this.v, L = this.nextLevel();
      if (!v || !L) return;
      v.L = L; v.st = startOf(L); v.turns = 0; v.stage = 'play'; v.flash = 0;
    },
    /* turn mirror i the other way */
    turn: function (i) {
      var v = this.v, L = v && v.L;
      if (!v || v.stage !== 'play' || !L || !(i >= 0 && i < L.m.length) || !this.canStart()) return;
      v.st[i] = -v.st[i]; v.turns++;
      if (GG.Sfx.click) GG.Sfx.click();
      if (trace(L, v.st).hit) this.solved();
      else this.render();
      this.draw();
    },
    /* a tap on the board: the mirror in that square, if there is one */
    tapAt: function (x, y) {
      var v = this.v, L = v && v.L;
      if (!v || v.stage !== 'play' || !L) return;
      var cx = Math.floor((x - BX) / SQ), cy = Math.floor((y - BY) / SQ);
      for (var i = 0; i < L.m.length; i++) if (L.m[i][0] === cx && L.m[i][1] === cy) { this.turn(i); return; }
    },
    solved: function () {
      var v = this.v, L = v.L, D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[L.id] = v.turns;
      GG.Save.save();
      var least = fewest(L, startOf(L));
      v.stage = 'solved'; v.flash = Date.now();
      if (GG.Sfx.coin) GG.Sfx.coin();
      v.said = 'The light lands on the star! ' + saysOf(L) + ' You turned the mirrors ' + (v.turns === 1 ? 'once' : v.turns + ' times') +
        (v.turns === least ? ', the fewest you could.' : '; it can be done in ' + (least === 1 ? 'one turn.' : least + ' turns.'));
      if (!this.nextLevel()) this.finish();
      this.render(true);
    },
    next: function () {
      var v = this.v;
      if (!v || v.stage !== 'solved' || !this.nextLevel()) return;
      if (GG.Sfx.click) GG.Sfx.click();
      this.begin(); v.said = null;
      this.render();
      this.draw();
    },
    /* the fewest turns, puzzle by puzzle, in today's three */
    neat: function (G) { var O = order(), n = 0; for (var i = 0; i < O.length; i++) if (G[O[i].id] === fewest(O[i], startOf(O[i]))) n++; return n; },
    finish: function () {
      var v = this.v, D = this.data(), G = this.got();
      if (this.doneToday()) return;
      var all = this.neat(G) === 3, pay = PAY_DAY + (all ? PAY_NEAT : 0);
      D.days++; D.day = day();
      if (all) D.neat++;
      GG.Save.data.sparkles += pay;
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done';
      v.said = (v.said ? v.said + ' ' : '') + 'That is all three puzzles' + (all ? ', every one with the fewest turns' : '') + '. \u2726 +' + pay + '.';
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
    question: function () {
      var D = this.data();
      for (var i = 0; i < QS.length; i++) if (!D.q[QS[i].id]) return QS[i];
      return null;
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
      var G0 = this.got(), n = v.L ? order().filter(function (L) { return L.id in G0; }).length + (v.stage === 'play' ? 1 : 0) : 0;
      var ask = v.L ? (n === 1 && v.stage === 'play' && !v.turns ? 'The torch shines along the board. Tap a mirror to turn it the other way, and bounce the light on to the gold star. ' : '') +
        'Puzzle ' + n + ' of 3' + (v.L.m.length > 1 ? ', with ' + v.L.m.length + ' mirrors' : ', with one mirror') + '. ' + (v.turns ? 'Turns so far: ' + v.turns + '.' : 'Which way should the mirror' + (v.L.m.length > 1 ? 's' : '') + ' face?') : '';
      if (v.stage === 'play') this.say(ask);
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'done' && v.asked ? ' And a question about light:' : ''));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about light:' : 'Those were today\u2019s puzzles. Come back tomorrow for three new ones.');
      this.renderButtons();
      var note = GG.$('rf-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days of puzzles: ' + D.days + '. Days with the fewest turns: ' + D.neat + '. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('rf-facts');
      if (fl && !fl.children.length) GG.MIRROR_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('rf-guess'), pick = GG.$('rf-pick'), acts = GG.$('rf-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var show = v.stage === 'play' && v.L, nxt = v.stage === 'solved' && this.nextLevel();
        gs.classList.toggle('hidden', !show && !nxt);
        if (show) v.L.m.forEach(function (m, i) { add(gs, 'Turn mirror ' + NAMES[i], '', function () { self.turn(i); }); });
        if (nxt) add(gs, 'Next puzzle', 'primary wide', function () { self.next(); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('mirror-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-mirror'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('rf-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* a dim room, so the beam shows, and the table */
      var g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, '#1a1e30'); g.addColorStop(1, '#2a2f48');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      /* the puzzle on show: the one being played, else the last one solved */
      var L = v.L, st = v.st;
      if (!L) { var G = this.got(), O = order(); for (i = O.length - 1; i >= 0 && !L; i--) if (O[i].id in G) L = O[i]; if (!L) L = O[0]; st = null; }
      if (!st) st = v.stage === 'done' || (L.id in this.got()) ? solvedSlants(L) : startOf(L);
      /* the board, in squares */
      c.fillStyle = '#34405a'; c.fillRect(BX - 8, BY - 8, COLS * SQ + 16, ROWS * SQ + 16);
      c.fillStyle = '#3c4a66'; c.fillRect(BX, BY, COLS * SQ, ROWS * SQ);
      c.strokeStyle = 'rgba(255,255,255,0.08)'; c.lineWidth = 1; c.beginPath();
      for (i = 1; i < COLS; i++) { c.moveTo(BX + i * SQ, BY); c.lineTo(BX + i * SQ, BY + ROWS * SQ); }
      for (i = 1; i < ROWS; i++) { c.moveTo(BX, BY + i * SQ); c.lineTo(BX + COLS * SQ, BY + i * SQ); }
      c.stroke();
      var cx = function (col) { return BX + (col + 0.5) * SQ; }, cy = function (row) { return BY + (row + 0.5) * SQ; };
      /* the boxes */
      L.boxes.forEach(function (b) { box(c, cx(b[0]), cy(b[1])); });
      /* the beam: straight lines from the torch, bouncing off each mirror */
      var T = trace(L, st), lit = T.hit;
      c.lineCap = 'round'; c.lineJoin = 'round';
      [[16, 'rgba(255,236,150,0.18)'], [7, 'rgba(255,236,150,0.55)'], [2.5, 'rgba(255,250,220,0.95)']].forEach(function (w) {
        c.strokeStyle = w[1]; c.lineWidth = w[0]; c.beginPath();
        T.pts.forEach(function (p, k) { var x = cx(p[0]), y = cy(p[1]); if (k) c.lineTo(x, y); else c.moveTo(x, y); });
        c.stroke();
      });
      /* the star card, glowing when the light is on it */
      var sx = cx(L.star[0]), sy = cy(L.star[1]);
      if (lit) {
        var pulse = v.flash ? Math.max(0, 1 - (now - v.flash) / 1600) : 0;
        var hg = c.createRadialGradient(sx, sy, 4, sx, sy, 46 + pulse * 20);
        hg.addColorStop(0, 'rgba(255,230,120,0.75)'); hg.addColorStop(1, 'rgba(255,230,120,0)');
        c.fillStyle = hg; ell(c, sx, sy, 46 + pulse * 20, 46 + pulse * 20);
      }
      c.fillStyle = '#f4f0e0'; c.fillRect(sx - 22, sy - 22, 44, 44);
      c.fillStyle = lit ? '#ffc820' : '#c89a20'; star(c, sx, sy, 16, 7);
      /* the mirrors, each with its letter */
      c.textAlign = 'center'; c.textBaseline = 'middle';
      L.m.forEach(function (m, k) { mirror(c, cx(m[0]), cy(m[1]), st[k], NAMES[k], v.stage === 'play'); });
      /* the torch, at the left end of its row */
      var ty = cy(L.row);
      c.fillStyle = '#3a6ad0'; c.fillRect(8, ty - 11, 42, 22);
      c.fillStyle = 'rgba(255,255,255,0.22)'; c.fillRect(10, ty - 9, 38, 5);
      c.fillStyle = '#2a4a98'; c.beginPath(); c.moveTo(50, ty - 11); c.lineTo(BX - 8, ty - 16); c.lineTo(BX - 8, ty + 16); c.lineTo(50, ty + 11); c.closePath(); c.fill();
      c.fillStyle = '#fff8d8'; ell(c, BX - 8, ty, 3, 14);
      /* the three puzzles along the top, with a tick once done */
      var G2 = this.got(), O2 = order();
      c.font = '800 12px Nunito, sans-serif';
      for (i = 0; i < O2.length; i++) {
        var L2 = O2[i], tx = 160 + i * 140, done = L2.id in G2;
        c.fillStyle = L2 === L ? 'rgba(240,176,48,0.55)' : 'rgba(255,255,255,0.8)';
        c.fillRect(tx - 64, 14, 128, 22);
        c.fillStyle = '#4a3a28'; c.fillText(['Easy', 'Harder', 'Hardest'][L2.tier] + ' puzzle', done ? tx - 8 : tx, 25);
        if (done) { c.fillStyle = '#4a9a3a'; c.fillText('\u2713', tx + 52, 25); }
      }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, cv = GG.$('rf-stage');
      document.querySelectorAll('[data-close="screen-mirror"]').forEach(function (e) {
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

  /* a way to set the mirrors that lights the star, with the fewest turns from the start */
  function solvedSlants(L) {
    var st = startOf(L), m = L.m.length, best = null, bn = 99;
    for (var mask = 0; mask < (1 << m); mask++) {
      var s2 = st.slice(), n = 0;
      for (var i = 0; i < m; i++) if (mask & (1 << i)) { s2[i] = -s2[i]; n++; }
      if (trace(L, s2).hit && n < bn) { bn = n; best = s2; }
    }
    return best || st;
  }
  /* a five-pointed star at (x, y) */
  function star(c, x, y, r, r2) {
    c.beginPath();
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r2 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    c.closePath(); c.fill();
  }
  /* a cardboard box, seen from above */
  function box(c, x, y) {
    c.fillStyle = '#9c7444'; c.fillRect(x - 27, y - 27, 54, 54);
    c.fillStyle = '#b88a56'; c.fillRect(x - 24, y - 24, 48, 48);
    c.fillStyle = 'rgba(80,50,20,0.35)'; c.fillRect(x - 24, y - 2, 48, 4);
  }
  /* a mirror on its stand, slanted / (s 1) or \ (s -1), with its letter */
  function mirror(c, x, y, s, name, live) {
    c.fillStyle = 'rgba(0,0,0,0.25)'; ell(c, x + 3, y + 4, 24, 9);
    c.fillStyle = '#6a5038'; ell(c, x, y, 12, 12);
    c.save(); c.translate(x, y); c.rotate(s > 0 ? -Math.PI / 4 : Math.PI / 4);
    c.fillStyle = '#8a96a8'; c.fillRect(-27, -5, 54, 10);
    c.fillStyle = '#e4ecf4'; c.fillRect(-25, -3, 50, 6);
    c.fillStyle = 'rgba(255,255,255,0.85)'; c.fillRect(-20, -2.5, 14, 2);
    c.restore();
    c.font = '900 13px Nunito, sans-serif';
    c.fillStyle = live ? '#ffe9a0' : 'rgba(255,233,160,0.6)'; c.fillText(name, x + 22, y - 22);
  }
  void RF;
})(window.GG = window.GG || {});
