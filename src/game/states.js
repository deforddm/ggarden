/* Guin's Garden - v1.109: Solid, liquid or gas?

   A little table with a closed glass box on it, and some everyday things
   to test: a pebble, an ice cube, a sponge, sand, sugar, water, cooking
   oil, milk, honey, the air in a balloon, and the gas from the bubbles in
   fizzy water. Each day there are three of them. She tips (or lets) each
   one into the box and watches what it does: does it keep its own shape,
   does it flow and settle into the bottom of the box, or does it spread
   out to fill the whole box? Then she says whether it is a solid, a liquid
   or a gas.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Comparing and grouping solids,
     liquids and gases": "A solid has a fixed shape and volume but some
     solids can change shape when a force is applied"; "A liquid can flow,
     has a fixed volume and takes the shape of the bottom its container";
     "A gas can flow, has no fixed volume and takes the shape of the whole
     of its container"; water and oil are liquid at room temperature; gas
     is the state "often invisible to the human eye"; sugar and sand "can
     appear to have properties of both solids and liquids"; a common
     misconception is "Some solids can be poured and take the shape of
     their containers and therefore are liquids"; teacher tip: "Use real
     life examples of solids, like sand and sugar".
   - Oak National Academy, KS2 science, "Properties of solids, liquids and
     gases": gases "are often invisible", "escape from an unsealed
     container and have no fixed shape or volume"; milk and orange juice
     can be poured; snow is frozen water; a common misconception is that a
     material can only be a solid, liquid or gas "rather than existing in
     different forms at different temperatures", and that gases have no
     mass or volume ("gases do have mass and volume").
   - Oak National Academy, KS2 science, "Which substances do not fit into
     one state of matter?": "Sand is like a solid because the grains have a
     fixed shape"; "Sand is like a liquid because it can flow".
   - Curriculum Visions, "What is a solid?": "The substance that is used to
     make most sponges is plastic. This is a solid."; "The holes are filled
     with air."; "you do not squash the solid substance called the
     plastic".
   - Science Learning Hub (New Zealand), "Liquids": "Oil is also a liquid,
     but is usually much thicker than water"; honey is named among
     liquids; juice and milk take the shape of their containers.
   - Oak National Academy, KS3 science, "Gases in the atmosphere": "Earth's
     atmosphere is 78% N2 and 21% O2, with very small amounts of other
     gases".
   - Royal Society of Chemistry, "Liquids, gases and the lava lamp":
     "carbon dioxide gas fizzing through liquids"; "the mass of carbon
     dioxide in fizzy drinks"; "To understand that gases have mass".
   - Wellcome Explorify, "States of matter: tackle the tricky bits":
     "Gases spread out and change their shape and volume to fill the
     container they are in"; evaporation turns water "into a gas (water
     vapour)".

   How each thing moves in the box is the game's own picture of what
   those lessons describe, not a measured one. The gases are coloured so
   she can see them, and the card says so.

   Sparkles: 1 for each day's three things, 1 more when all three were
   sorted right, and 1 for each of seven questions answered (one a day,
   after the sorting). Saved: Save.data.states = { days, right (days with
   all three right), best, seen (each thing ever sorted), day, got (that
   day's answers), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the shape race */
  var WAIT = 1155;
  var CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_RIGHT = 1, PAY_Q = 1;

  /* the things to test. kind: lump (keeps its shape), grains (pours, but
     every grain keeps its shape), liquid, gas. state: what it is. */
  var THINGS = [
    { id: 'pebble', name: 'a pebble', kind: 'lump', state: 'solid',
      saw: 'It kept its own shape and size at the bottom of the box.',
      says: 'A pebble is a solid. It has a fixed shape and a fixed volume: wherever you put it, it stays the same shape and size.' },
    { id: 'ice', name: 'an ice cube', kind: 'lump', state: 'solid',
      saw: 'It kept its own shape at the bottom of the box.',
      says: 'An ice cube is a solid: it is water in its solid state, so it keeps its own shape. When it warms up, it melts into liquid water.' },
    { id: 'sponge', name: 'a sponge', kind: 'lump', state: 'solid',
      saw: 'It kept its own shape at the bottom of the box, even though it is soft.',
      says: 'A sponge is a solid, even though it is soft and squashy. Most sponges are made of plastic, which is a solid, with lots of holes full of air. Squeeze one and you squash the air out of the holes, not the plastic.' },
    { id: 'sand', name: 'some sand', kind: 'grains', state: 'solid', col: '#dcbc7e', dot: '#a8864c', edge: '#7a5a2a',
      saw: 'It poured like a liquid, but it piled up in a heap instead of settling flat. Look closely: every grain kept its own shape.',
      says: 'Sand is a solid, even though you can pour it! Each tiny grain has a fixed shape. A pile of grains can flow a bit like a liquid, but every grain in it is solid.' },
    { id: 'sugar', name: 'some sugar', kind: 'grains', state: 'solid', col: '#f6f2e8', dot: '#b8b0a0', edge: '#6e685c',
      saw: 'It poured, but it piled up in a heap instead of settling flat. Look closely: every grain kept its own shape.',
      says: 'Sugar is a solid. You can pour it, and a pile of it can take the shape of a bowl, but each little grain keeps its own fixed shape.' },
    { id: 'water', name: 'some water', kind: 'liquid', state: 'liquid', col: 'rgba(110,170,230,0.62)', top: 'rgba(170,210,245,0.9)', pour: 1.5,
      saw: 'It flowed, and settled flat across the bottom of the box, taking its shape.',
      says: 'Water is a liquid. It flows and takes the shape of the bottom of the box, but there is just as much of it as before: a liquid has a fixed volume.' },
    { id: 'oil', name: 'some cooking oil', kind: 'liquid', state: 'liquid', col: 'rgba(226,186,52,0.78)', top: 'rgba(250,224,120,0.95)', pour: 2,
      saw: 'It flowed, and settled flat across the bottom of the box, taking its shape.',
      says: 'Cooking oil is a liquid. It flows and settles flat in the bottom of the box. It is thicker than water, so it pours a little more slowly.' },
    { id: 'milk', name: 'some milk', kind: 'liquid', state: 'liquid', col: 'rgba(252,250,244,0.98)', top: 'rgba(196,190,178,0.9)', pour: 1.6,
      saw: 'It flowed, and settled flat across the bottom of the box, taking its shape.',
      says: 'Milk is a liquid. You can pour it, and it takes the shape of the bottom of whatever it is in.' },
    { id: 'honey', name: 'some honey', kind: 'liquid', state: 'liquid', col: 'rgba(206,132,28,0.88)', top: 'rgba(240,180,70,0.95)', pour: 3.4, thick: true,
      saw: 'It flowed very slowly, and piled up for a moment, but it kept flowing and in the end it settled flat across the bottom of the box.',
      says: 'Honey is a liquid. It is very thick, so it flows slowly, but it does flow, and in the end it takes the shape of the bottom of the box.' },
    { id: 'air', name: 'the air in a balloon', kind: 'gas', state: 'gas', col: '230,110,170',
      saw: 'It spread out until it filled the whole box, from the bottom right up to the lid.',
      says: 'The air in a balloon is a gas: air is mostly two gases, nitrogen and oxygen. Let it out and it spreads to fill the whole of the box, even though you cannot see it.' },
    { id: 'fizz', name: 'the gas from fizzy water', kind: 'gas', state: 'gas', col: '90,180,120', low: true,
      saw: 'It sank low at first, then spread out until it filled the whole box, right up to the lid.',
      says: 'The bubbles in fizzy water are a gas called carbon dioxide. Let it out and it spreads out until it fills the whole of the box.' }
  ];
  var STATES = [['solid', 'A solid'], ['liquid', 'A liquid'], ['gas', 'A gas']];
  /* how long each kind of test takes (seconds); then the picture holds a moment */
  var HOLD = 0.6;
  function runTime(T) {
    if (T.kind === 'lump') return 2.0;
    if (T.kind === 'grains') return 3.6;
    if (T.kind === 'liquid') return 1.2 + T.pour + (T.thick ? 1.4 : 0.4);
    return 3.6;
  }

  var QS = [
    { id: 'solid', q: 'Which has a fixed shape and a fixed volume?',
      opts: ['A solid', 'A liquid', 'A gas'], right: 0,
      why: 'A solid has a fixed shape and volume, though some solids can change shape when a force is applied, like a sponge when you squeeze it.' },
    { id: 'liquid', q: 'What does a liquid do when you pour it into a new container?',
      opts: ['It flows and takes the shape of the bottom of the container', 'It keeps its own shape', 'It spreads out to fill the whole container'], right: 0,
      why: 'A liquid can flow, has a fixed volume, and takes the shape of the bottom of its container.' },
    { id: 'gas', q: 'Which takes the shape of the whole of its container, right up to the top?',
      opts: ['A gas', 'A liquid', 'A solid'], right: 0,
      why: 'A gas can flow, has no fixed volume, and takes the shape of the whole of its container.' },
    { id: 'sand', q: 'You can pour sand. So why is sand a solid?',
      opts: ['Each grain has a fixed shape', 'Because it is yellow', 'It is not a solid, it is a liquid'], right: 0,
      why: 'Sand can flow a bit like a liquid, but each tiny grain has a fixed shape, so sand is a solid.' },
    { id: 'see', q: 'Which state of matter is often invisible?',
      opts: ['A gas', 'A liquid', 'A solid'], right: 0,
      why: 'A gas is often invisible, and it escapes from a container that is not sealed.' },
    { id: 'temp', q: 'Can one material be a solid, a liquid and a gas?',
      opts: ['Yes, at different temperatures', 'No, never', 'Only if you paint it'], right: 0,
      why: 'Most materials can be in different states at different temperatures. Water can be solid ice, liquid water, or a gas called water vapour.' },
    { id: 'mass', q: 'Does a gas have mass?',
      opts: ['Yes, even though you often cannot see it', 'No, gases have no mass', 'Only when it is cold'], right: 0,
      why: 'Gases do have mass and volume. It is a mistake to think they have none just because you often cannot see them.' }
  ];

  GG.STATE_FACTS = [
    'A solid has a fixed shape and volume, but some solids can change shape when a force is applied. A sponge is a solid: most sponges are made of plastic, with holes full of air.',
    'A liquid can flow. It has a fixed volume, and it takes the shape of the bottom of its container. Water, milk, cooking oil and honey are all liquids.',
    'A gas can flow too. It has no fixed volume, and it takes the shape of the whole of its container. Gases are often invisible, and they escape from a container that is not sealed.',
    'Sand and sugar can be poured, but they are solids: each tiny grain has a fixed shape. A pile of grains can flow a bit like a liquid.',
    'Most materials can be in different states at different temperatures. Water can be solid ice, liquid water, or a gas called water vapour.',
    'The air around us is mostly two gases, nitrogen and oxygen. The bubbles in fizzy drinks are a gas called carbon dioxide. Gases have mass, even though you often cannot see them.',
    'Try it with a grown-up: pour a little water, then a little sand, onto two plates. Which one spreads out flat, and which one piles up in a heap?'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, rx, ry, a || 0, 0, TAU); c.fill(); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function thingOf(id) { for (var i = 0; i < THINGS.length; i++) if (THINGS[i].id === id) return THINGS[i]; return null; }
  function stateName(s) { for (var i = 0; i < STATES.length; i++) if (STATES[i][0] === s) return 'a ' + s; return ''; }
  /* today's three: in the day's own order, and never all three the same state */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('states-order', THINGS.length) : THINGS.map(function (T, i) { return i; });
    var out = [];
    for (var i = 0; i < o.length && out.length < 3; i++) {
      var T = THINGS[o[i]];
      if (out.length === 2 && out[0].state === out[1].state && T.state === out[0].state) continue;
      out.push(T);
    }
    return out;
  }

  /* the glass box on the card: its inside walls, floor and the underside of its lid */
  var BX0 = 316, BX1 = 532, BY0 = 112, BY1 = 318, BOT = 322;
  var MID = (BX0 + BX1) / 2;
  /* where each thing sits before its test, on the left of the table */
  var HOMEX = 150, HOMEY = 318;
  /* where a solid lump is t seconds in: [x, y (its bottom), tilt]. Lifted
     over the box for 0.8 s, then it drops in and lands with a little hop */
  function lumpAt(t) {
    if (t < 0.8) {
      var f = clamp(t / 0.8, 0, 1);
      return [HOMEX + (MID - HOMEX) * ease(f), HOMEY + (80 - HOMEY) * ease(f) - Math.sin(f * Math.PI) * 40, 0];
    }
    var g = t - 0.8, fall = 0.55;
    if (g < fall) { var k = g / fall; return [MID, 80 + (BY1 - 80) * k * k, 0]; }
    var b = g - fall, hop = b < 0.3 ? Math.sin(b / 0.3 * Math.PI) : 0;
    return [MID, BY1 - hop * 10, hop * 0.08];
  }
  /* the heap of grains: its height t seconds in (its base is wider than it is tall) */
  var HEAP = 46, HEAPW = 1.9;
  function heapAt(t) { return HEAP * Math.sqrt(clamp((t - 1.0) / 1.8, 0, 1)); }
  /* a liquid: how much has poured by t (0 to 1), how deep it lies once
     settled, and the mound a thick one makes before it flattens */
  var DEPTH = 40;
  function poured(T, t) { return T.kind === 'liquid' ? clamp((t - 1.0) / T.pour, 0, 1) : 0; }
  function moundAt(T, t) {
    if (!T.thick) return 0;
    var p = poured(T, t), end = 1.0 + T.pour;
    var sink = t > end ? Math.max(0, 1 - (t - end) / 1.2) : 1;
    return p * 34 * sink * (1 - 0.55 * p);
  }
  /* a gas: how far it has spread out (0 to 1) */
  function spreadAt(t) { return clamp((t - 0.5) / 2.6, 0, 1); }

  /* ------------------------------------------------------------------ */
  var SG = GG.States = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, states: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    THINGS: THINGS, STATES: STATES, QS: QS, HOLD: HOLD, DEPTH: DEPTH, HEAP: HEAP, BOX: [BX0, BY0, BX1, BY1],
    order: order, runTime: runTime, lumpAt: lumpAt, heapAt: heapAt, poured: poured, moundAt: moundAt, spreadAt: spreadAt,
    data: function () {
      var d = GG.Save.data;
      if (!d.states || typeof d.states !== 'object') d.states = {};
      var s = d.states;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!s.seen || typeof s.seen !== 'object' || Array.isArray(s.seen)) s.seen = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextThing: function () { var G = this.got(), O = order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
    score: function (G) { var n = 0, O = order(); for (var i = 0; i < O.length; i++) if (G[O[i].id] === O[i].state) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 37, -1180, -300, 2, true, true); },
    at: function (x, y) {
      var s = this.spot();
      return s && x > s.x - 28 && x < s.x + 28 && y > s.y - 44 && y < s.y + 10 ? s : null;
    },
    labelOf: function () { return ['SORT', 'solid, liquid or gas table']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to sort solids, liquids and gases' : 'Tap to look at today\u2019s solids, liquids and gases';
    },

    /* ---------- in the world ---------- */
    /* a little table with a glass box, a pebble, a jug and a balloon, painted once */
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
        /* the glass box with its lid, a little water in the bottom */
        c.fillStyle = 'rgba(210,235,248,0.6)'; c.fillRect(-2, -32, 20, 18);
        c.fillStyle = 'rgba(110,170,230,0.6)'; c.fillRect(-2, -18, 20, 4);
        c.strokeStyle = 'rgba(110,140,160,0.95)'; c.lineWidth = 0.8; c.strokeRect(-2, -32, 20, 18);
        c.fillStyle = '#7a8a96'; c.fillRect(-3, -34, 22, 2);
        /* a pebble, a little jug and a balloon beside it */
        c.fillStyle = '#9a9890'; ell(c, -16, -15.5, 3.4, 2);
        c.fillStyle = '#e8e4d8'; c.fillRect(-11, -22, 6, 8);
        c.fillStyle = '#e8628e'; ell(c, -8, -30, 2.8, 3.4);
        c.strokeStyle = '#8a7a6a'; c.lineWidth = 0.5; c.beginPath(); c.moveTo(-8, -26.6); c.lineTo(-8, -22); c.stroke();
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
      this.v = { stage: this.doneToday() ? 'done' : 'test', run: null, runT0: 0, last: null, said: null, asked: null, wrong: {} };
      this.render();
      GG.UI.open('screen-states');
      var body = document.querySelector('#screen-states .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    /* nothing on the card is moving: no test on (once one ends, the picture holds how it ended) */
    still: function () { return this.v.stage !== 'run'; },

    /* ---------- what she does ---------- */
    test: function () {
      var v = this.v, T = this.nextThing();
      if (!v || v.stage !== 'test' || !T || !this.canStart()) return;
      v.stage = 'run'; v.run = T; v.runT0 = Date.now(); v.last = T.id; v.said = null;
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    /* the test has ended: the picture holds, and she says what it is */
    tested: function () {
      var v = this.v;
      if (!v || v.stage !== 'run' || !v.run) return;
      v.stage = 'sort';
      this.render();
    },
    sort: function (id) {
      var v = this.v, T = v && v.run;
      if (!v || v.stage !== 'sort' || !T || !stateName(id) || !this.canStart()) return;
      var D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[T.id] = id;
      D.seen[T.id] = 1;
      GG.Save.save();
      var right = id === T.state;
      v.said = (right ? 'Yes, ' + stateName(T.state) + '! ' : 'Not ' + stateName(id) + ': it is ' + stateName(T.state) + '. ') + T.says;
      if (GG.Sfx.click) GG.Sfx.click();
      if (!this.nextThing()) this.finish();
      else v.stage = 'test';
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
      v.said = (v.said ? v.said + ' ' : '') + 'That is all three for today. You sorted ' + n + ' of 3 right. \u2726 +' + pay + '.';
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
      var T = this.nextThing(), G0 = this.got(), n = T ? order().filter(function (U) { return U.id in G0; }).length + 1 : 0;
      var ask = T ? (n === 1 ? ' Put each thing into the glass box and watch what it does. Does it keep its own shape, does it flow and settle into the bottom of the box, or does it spread out to fill the whole box?' : '') +
        ' Thing ' + n + ' of 3: ' + T.name + '.' : '';
      if (v.stage === 'run') this.say(v.run.kind === 'gas' ? 'Letting it into the box\u2026' : 'Into the box it goes\u2026');
      else if (v.stage === 'sort') this.say(v.run.saw + (v.run.kind === 'gas' ? ' (The gas is coloured here so you can see it. Really, you could not see it at all.)' : '') + ' So is ' + v.run.name + ' a solid, a liquid or a gas?');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'test' ? ask : (v.asked ? ' And a question about solids, liquids and gases:' : '')));
      else if (v.stage === 'test') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about solids, liquids and gases:' : 'Those were today\u2019s things. Come back tomorrow for three more.');
      this.renderButtons();
      var note = GG.$('sg-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length, sn = THINGS.filter(function (U) { return D.seen[U.id]; }).length;
        note.textContent = 'Days of sorting: ' + D.days + '. Days with all three right: ' + D.right + '. Things sorted: ' + sn + ' of ' + THINGS.length + '. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('sg-facts');
      if (fl && !fl.children.length) GG.STATE_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('sg-guess'), pick = GG.$('sg-pick'), acts = GG.$('sg-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var T = v.stage === 'test' && this.nextThing();
        gs.classList.toggle('hidden', !T && v.stage !== 'sort');
        if (T) add(gs, T.kind === 'gas' ? 'Let it into the box' : 'Put it in the box', 'primary wide', function () { self.test(); });
        else if (v.stage === 'sort') STATES.forEach(function (S) { add(gs, S[1], '', function () { self.sort(S[0]); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('states-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-states'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('sg-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* the wall behind and the table top */
      c.fillStyle = '#eee8f2'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(130,110,160,0.10)'; for (i = 0; i < CW; i += 24) c.fillRect(i, 0, 1, CH);
      c.fillStyle = '#c49a68'; c.fillRect(0, BOT, CW, CH - BOT);
      c.fillStyle = '#a87c50'; c.fillRect(0, BOT, CW, 4);
      /* which thing is on show: the one being tested, else the next, else the last one done */
      var T = null, t = -1;
      if (v.stage === 'run' || v.stage === 'sort') T = v.run;
      else if (v.stage === 'test') T = this.nextThing();
      if (!T && v.last) T = thingOf(v.last);
      if (!T) T = order()[0];
      var RT = runTime(T);
      if (v.stage === 'run') {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RT);
        if (el >= RT + HOLD) { this.tested(); t = RT; }
      } else if (v.stage === 'sort' || (v.stage === 'done' && v.last === T.id)) t = RT;
      var fresh = t < 0;
      /* the box: its back, what is in it, then the glass, the frame and the lid */
      c.fillStyle = 'rgba(225,240,250,0.7)'; c.fillRect(BX0 - 6, BY0 - 6, BX1 - BX0 + 12, BY1 - BY0 + 10);
      if (!fresh) this.inBox(c, T, t);
      c.fillStyle = 'rgba(255,255,255,0.28)'; c.fillRect(BX0 + 6, BY0 + 4, 9, BY1 - BY0 - 8);
      c.strokeStyle = 'rgba(90,120,140,0.95)'; c.lineWidth = 4; c.strokeRect(BX0 - 6, BY0 - 6, BX1 - BX0 + 12, BY1 - BY0 + 10);
      var lidUp = !fresh && T.kind !== 'gas' && t > 0.4 && t < RT - 0.25 ? Math.min(1, (t - 0.4) / 0.3, (RT - 0.25 - t) / 0.3) : 0;
      /* the lid slides off to the side while something goes in */
      c.save(); c.translate(BX1 + 8 + lidUp * 190, BY0 - 8 - lidUp * 14);
      c.fillStyle = '#7a8a96'; c.fillRect(-(BX1 - BX0 + 18), -8, BX1 - BX0 + 18, 9);
      c.fillStyle = '#5e6c78'; c.fillRect(-(BX1 - BX0) / 2 - 23, -14, 28, 6);
      c.restore();
      /* the thing itself, before and while it goes in */
      this.holder(c, T, fresh ? -1 : t);
      /* under it, what it is; under the box, that a gas is coloured, and once sorted, what it is */
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '800 15px Nunito, sans-serif'; c.fillStyle = '#4a3a28';
      c.fillText(cap(T.name), HOMEX, BOT + 30);
      if (T.kind === 'gas' && !fresh) { c.font = '700 14px Nunito, sans-serif'; c.fillStyle = '#6a4a70'; c.fillText('Coloured so you can see it', MID, BOT + 30); }
      if (v.stage !== 'run' && v.stage !== 'test' && v.stage !== 'sort' && v.last === T.id) {
        var said = this.got()[T.id];
        if (said) { c.font = '800 15px Nunito, sans-serif'; c.fillStyle = said === T.state ? '#3e6a2a' : '#8a4a2a'; c.fillText('It is ' + stateName(T.state), MID, BOT + 54); }
      }
      /* the three things along the top, with a tick or a cross once sorted */
      var G = this.got(), O = order();
      c.font = '800 13px Nunito, sans-serif';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 104 + i * 196, done = o2.id in G;
        c.fillStyle = o2 === T ? 'rgba(240,176,48,0.35)' : 'rgba(255,255,255,0.75)';
        c.fillRect(tx - 92, 6, 184, 22);
        c.fillStyle = '#4a3a28'; c.fillText(cap(o2.name.replace(/^(a|an|some|the) /, '')), done ? tx - 10 : tx, 17);
        if (done) { var ok = G[o2.id] === o2.state; c.fillStyle = ok ? '#4a9a3a' : '#b0583a'; c.fillText(ok ? '\u2713' : '\u2717', tx + 78, 17); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    /* what is inside the box t seconds into its test */
    inBox: function (c, T, t) {
      var i;
      if (T.kind === 'lump') {
        if (t >= 0.8) { var L = lumpAt(t); drawLump(c, T.id, L[0], L[1], L[2]); }
        return;
      }
      if (T.kind === 'grains') {
        var h = heapAt(t), w = h * HEAPW;
        /* the stream from the jar */
        if (t > 1.0 && t < 2.8) {
          var r = GG.mulberry32(Math.floor(t * 20));
          c.fillStyle = T.dot;
          for (i = 0; i < 26; i++) c.fillRect(MID - 3 + r() * 6, 96 + r() * (BY1 - h - 96), 2, 2);
        }
        if (h > 0.5) {
          c.fillStyle = T.col; c.beginPath(); c.moveTo(MID - w, BY1); c.quadraticCurveTo(MID - w * 0.2, BY1 - h * 1.02, MID, BY1 - h); c.quadraticCurveTo(MID + w * 0.2, BY1 - h * 1.02, MID + w, BY1); c.closePath(); c.fill();
          var r2 = GG.mulberry32(7);
          c.fillStyle = T.dot;
          for (i = 0; i < 70; i++) { var gx = r2() * 2 - 1, gy = r2(); c.fillRect(MID + gx * w * 0.92, BY1 - gy * h * (1 - Math.abs(gx)), 1.6, 1.6); }
        }
        /* close up: a magnifying glass on the heap, every grain its own shape */
        if (t > 3.0) {
          var a = clamp((t - 3.0) / 0.4, 0, 1), mx = BX1 - 56, my = BY0 + 64, R = 44;
          c.save(); c.globalAlpha = a;
          c.strokeStyle = '#6a5a44'; c.lineWidth = 7; c.beginPath(); c.moveTo(mx - 30, my + 30); c.lineTo(MID + w * 0.3, BY1 - h * 0.6); c.stroke();
          c.fillStyle = '#dde6ee'; c.beginPath(); c.arc(mx, my, R, 0, TAU); c.fill();
          c.save(); c.beginPath(); c.arc(mx, my, R - 2, 0, TAU); c.clip();
          var r3 = GG.mulberry32(T.id === 'sand' ? 11 : 23);
          for (i = 0; i < 14; i++) {
            var px = mx - R + r3() * R * 2, py = my - R + r3() * R * 2, s = 7 + r3() * 6, rot = r3() * TAU;
            c.save(); c.translate(px, py); c.rotate(rot);
            c.fillStyle = T.col; c.strokeStyle = T.edge; c.lineWidth = 1.5;
            c.beginPath();
            if (T.id === 'sugar') c.rect(-s / 2, -s / 2, s, s);
            else { c.moveTo(-s * 0.6, -s * 0.2); c.lineTo(-s * 0.1, -s * 0.6); c.lineTo(s * 0.55, -s * 0.3); c.lineTo(s * 0.5, s * 0.4); c.lineTo(-s * 0.3, s * 0.55); c.closePath(); }
            c.fill(); c.stroke(); c.restore();
          }
          c.restore();
          c.strokeStyle = '#6a5a44'; c.lineWidth = 4; c.beginPath(); c.arc(mx, my, R, 0, TAU); c.stroke();
          c.font = '800 13px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#4a3a28'; c.fillText('Close up', mx, my - R - 11);
          c.restore();
        }
        return;
      }
      if (T.kind === 'liquid') {
        var p = poured(T, t), m = moundAt(T, t), d = DEPTH * p, end = 1.0 + T.pour;
        if (t > 1.0 && t < end) {
          var sw = T.thick ? 9 : 5;
          c.fillStyle = T.col; c.fillRect(MID - sw / 2, 96, sw, BY1 - d - m - 96 + 2);
        }
        if (d > 0.3 || m > 0.3) {
          c.fillStyle = T.col;
          c.beginPath(); c.moveTo(BX0, BY1); c.lineTo(BX0, BY1 - d);
          if (m > 0.3) { c.lineTo(MID - 70, BY1 - d); c.quadraticCurveTo(MID - 24, BY1 - d - m * 1.1, MID, BY1 - d - m); c.quadraticCurveTo(MID + 24, BY1 - d - m * 1.1, MID + 70, BY1 - d); }
          c.lineTo(BX1, BY1 - d); c.lineTo(BX1, BY1); c.closePath(); c.fill();
          c.fillStyle = T.top; c.fillRect(BX0, BY1 - d - 1, BX1 - BX0, 2);
          /* a ripple or two while it is still settling */
          if (!T.thick && t > 1.0 && t < end + 0.4) {
            c.strokeStyle = T.top; c.lineWidth = 1.5;
            for (i = 1; i <= 2; i++) { var rr = (t * 60 + i * 30) % 90 + 4; c.beginPath(); c.ellipse(MID, BY1 - d, rr, 2.5, 0, 0, TAU); c.stroke(); }
          }
        }
        return;
      }
      /* a gas: in it comes through the lid, and it spreads out until it
         fills the whole box, the same amount growing paler as it spreads */
      var f = spreadAt(t);
      if (f <= 0) return;
      var ix = BX0 + 22, iy = BY0 + 6, sx = ix, sy = T.low ? iy + (BY1 - iy) * Math.min(1, f * 2.2) * 0.85 : iy;
      var maxR = Math.hypot(BX1 - BX0, BY1 - BY0) * 1.05, rad = 18 + maxR * ease(f);
      var fill = Math.min(1, (rad * rad * Math.PI * 0.25) / ((BX1 - BX0) * (BY1 - BY0)));
      var alpha = 0.26 + 0.34 * (1 - fill);
      c.save(); c.beginPath(); c.rect(BX0, BY0, BX1 - BX0, BY1 - BY0); c.clip();
      if (f >= 1) { c.fillStyle = 'rgba(' + T.col + ',0.3)'; c.fillRect(BX0, BY0, BX1 - BX0, BY1 - BY0); }
      else {
        var gr = c.createRadialGradient(sx, sy, 0, sx, sy, rad);
        gr.addColorStop(0, 'rgba(' + T.col + ',' + alpha.toFixed(3) + ')');
        gr.addColorStop(Math.min(0.95, 0.55 + 0.45 * f), 'rgba(' + T.col + ',' + (alpha * 0.9).toFixed(3) + ')');
        gr.addColorStop(1, 'rgba(' + T.col + ',0)');
        c.fillStyle = gr; c.fillRect(BX0, BY0, BX1 - BX0, BY1 - BY0);
      }
      /* little swirls drifting about in it */
      var r4 = GG.mulberry32(5);
      c.strokeStyle = 'rgba(' + T.col + ',0.55)'; c.lineWidth = 2;
      for (i = 0; i < 9; i++) {
        var qx = BX0 + 20 + r4() * (BX1 - BX0 - 40), qy = BY0 + 20 + r4() * (BY1 - BY0 - 40);
        if (f < 1 && Math.hypot(qx - sx, qy - sy) > rad * 0.9) continue;
        var ph = t * 1.4 + i;
        c.beginPath(); c.arc(qx + Math.sin(ph) * 6, qy + Math.cos(ph * 0.8) * 4, 7, ph, ph + 3.4); c.stroke();
      }
      c.restore();
    },
    /* the thing in its holder (a dish, a jar, a jug, a balloon or a bottle)
       at home on the left of the table, or on its way into the box */
    holder: function (c, T, t) {
      var i;
      if (T.kind === 'lump') {
        /* a dish, and the lump on it until it is lifted */
        c.fillStyle = '#e8e2d4'; ell(c, HOMEX, HOMEY + 1, 46, 7);
        c.fillStyle = '#d2cab8'; ell(c, HOMEX, HOMEY + 3, 38, 4);
        if (t < 0.8) { var L = t < 0 ? [HOMEX, HOMEY - 2, 0] : lumpAt(t); drawLump(c, T.id, L[0], L[1], L[2]); }
        return;
      }
      if (T.kind === 'gas') {
        /* a balloon, or a bottle of fizzy water, joined to the box by a tube through its lid */
        var f = spreadAt(t < 0 ? 0 : t), bx = HOMEX, ix = BX0 + 22, iy = BY0 - 12;
        c.strokeStyle = 'rgba(140,150,160,0.95)'; c.lineWidth = 6;
        c.beginPath();
        if (T.id === 'air') { c.moveTo(bx + 30, HOMEY - 92); c.quadraticCurveTo(ix - 40, 40, ix, iy); }
        else { c.moveTo(bx, HOMEY - 122); c.quadraticCurveTo(bx + 20, 46, ix, iy); }
        c.stroke();
        c.fillStyle = '#5e6c78'; c.fillRect(ix - 6, iy - 2, 12, 12);
        if (T.id === 'air') {
          var sz = 1 - 0.78 * ease(f);
          c.strokeStyle = '#8a7a6a'; c.lineWidth = 2; c.beginPath(); c.moveTo(bx, HOMEY - 40); c.lineTo(bx, HOMEY); c.stroke();
          c.fillStyle = '#a89478'; c.fillRect(bx - 18, HOMEY - 4, 36, 6);
          c.fillStyle = '#e8628e'; ell(c, bx, HOMEY - 70 - 30 * sz, 16 + 30 * sz, 20 + 36 * sz);
          c.fillStyle = 'rgba(255,255,255,0.4)'; ell(c, bx - 10 * sz - 4, HOMEY - 82 - 40 * sz, 4 + 6 * sz, 6 + 10 * sz, -0.4);
          c.fillStyle = '#c84a72'; c.fillRect(bx + 14, HOMEY - 96, 18, 8);
        } else {
          c.fillStyle = 'rgba(120,190,140,0.55)'; GG.roundRect(c, bx - 22, HOMEY - 104, 44, 104, 10); c.fill();
          c.fillStyle = 'rgba(190,230,240,0.55)'; c.fillRect(bx - 18, HOMEY - 78, 36, 74);
          c.fillStyle = '#4a7a5a'; c.fillRect(bx - 9, HOMEY - 124, 18, 22);
          var r = GG.mulberry32(3), tt = t < 0 ? 0 : t;
          c.fillStyle = 'rgba(255,255,255,0.85)';
          for (i = 0; i < 16; i++) { var by = HOMEY - 8 - (r() * 70 + tt * (30 + r() * 30)) % 70, bxx = bx - 14 + r() * 28; ell(c, bxx, by, 2.2, 2.2); }
          c.strokeStyle = 'rgba(80,120,100,0.9)'; c.lineWidth = 2; GG.roundRect(c, bx - 22, HOMEY - 104, 44, 104, 10); c.stroke();
        }
        return;
      }
      /* a jar of grains or a jug of liquid: carried over the box, tipped, then brought back */
      var tt2 = t < 0 ? 0 : t, pourEnd = T.kind === 'grains' ? 2.8 : 1.0 + T.pour;
      var k = ease(tt2 / 0.8) * (1 - ease((tt2 - pourEnd - 0.1) / 0.5));
      var x = HOMEX + (MID - 52 - HOMEX) * k, y = HOMEY + (92 - HOMEY) * k - Math.sin(k * Math.PI) * 30;
      var tip = clamp((tt2 - 0.8) / 0.25, 0, 1) * (1 - clamp((tt2 - pourEnd) / 0.2, 0, 1));
      var left = T.kind === 'grains' ? 1 - clamp((tt2 - 1.0) / 1.8, 0, 1) : 1 - poured(T, tt2);
      c.save(); c.translate(x, y); c.rotate(tip * 1.75);
      if (T.kind === 'grains') {
        c.fillStyle = 'rgba(225,240,248,0.85)'; c.fillRect(-18, -50, 36, 50);
        c.fillStyle = T.col; c.fillRect(-18, -40 * left, 36, 40 * left);
        var r5 = GG.mulberry32(9); c.fillStyle = T.dot;
        for (i = 0; i < 22 * left; i++) c.fillRect(-16 + r5() * 32, -38 * left * r5() - 2, 1.6, 1.6);
        c.strokeStyle = 'rgba(90,120,140,0.95)'; c.lineWidth = 2.5; c.strokeRect(-18, -50, 36, 50);
      } else {
        var jug = function () { c.beginPath(); c.moveTo(-20, 0); c.lineTo(-22, -58); c.lineTo(18, -58); c.lineTo(28, -66); c.lineTo(22, -50); c.lineTo(20, 0); c.closePath(); };
        c.fillStyle = 'rgba(235,245,250,0.9)'; jug(); c.fill();
        c.fillStyle = T.col; c.fillRect(-20, -46 * left, 40, 46 * left);
        c.strokeStyle = 'rgba(90,120,140,0.95)'; c.lineWidth = 2.5; jug(); c.stroke();
        c.beginPath(); c.moveTo(-22, -50); c.quadraticCurveTo(-40, -30, -21, -14); c.stroke();
      }
      c.restore();
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-states"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      if (GG.onFreshPictures) GG.onFreshPictures(function () { self._spr = null; });
    },
    init: function () { this.bind(); }
  };
  GG.tableBase(SG, { key: 'states', pre: 'sg', hint: 'Near here there is a table with a glass box and some things to test. Is each one a solid, a liquid or a gas?', wait: WAIT, qs: QS, cw: CW, ch: CH });

  /* a pebble, an ice cube or a sponge, the middle of its bottom at (x, y) */
  function drawLump(c, id, x, y, a) {
    c.save(); c.translate(x, y); c.rotate(a || 0);
    if (id === 'pebble') {
      c.fillStyle = '#9a9890'; ell(c, 0, -15, 30, 15);
      c.fillStyle = '#86847c'; ell(c, 6, -10, 20, 7);
      c.fillStyle = 'rgba(255,255,255,0.3)'; ell(c, -10, -22, 10, 4, -0.2);
      c.fillStyle = '#6e6c66'; c.fillRect(-12, -14, 2, 2); c.fillRect(8, -20, 2, 2); c.fillRect(14, -12, 2, 2);
    } else if (id === 'ice') {
      c.fillStyle = 'rgba(200,232,250,0.85)'; GG.roundRect(c, -22, -42, 44, 42, 7); c.fill();
      c.strokeStyle = 'rgba(120,170,210,0.9)'; c.lineWidth = 2; GG.roundRect(c, -22, -42, 44, 42, 7); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.75)'; c.fillRect(-15, -36, 6, 22); c.fillRect(-15, -36, 18, 5);
    } else {
      c.fillStyle = '#f2d24a'; GG.roundRect(c, -34, -30, 68, 30, 6); c.fill();
      c.fillStyle = '#d8b02e';
      var r = GG.mulberry32(4);
      for (var i = 0; i < 16; i++) ell(c, -28 + r() * 56, -25 + r() * 20, 2 + r() * 2.2, 1.6 + r() * 1.6);
      c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(-30, -27, 60, 3);
    }
    c.restore();
  }
  void SG;
})(window.GG = window.GG || {});
