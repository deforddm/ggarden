/* Guin's Garden - v1.135: The life cycle wheel.

   A round board on a stand, like a clock face, showing an animal's life
   cycle: each stage in a circle, with arrows going round from the youngest
   to the adult (and back to the start, as the adults have young of their
   own). One stage is a question mark. Each day three animals come up, one
   at a time, each from a different group: a frog (an amphibian), a ladybird
   (an insect), a robin (a bird) or a rabbit (a mammal). She picks the
   missing stage, and then the wheel turns from the first stage to the last.

   Every fact was checked (December 2026):
   - Oak National Academy, KS1 science, "Animal life cycles": all animals
     grow and change from birth to being an adult; the journey of an animal
     from beginning until it is fully grown is called its life cycle; its
     quiz orders eggs, tadpole, froglet, frog, and counts a tadpole, a
     kitten and a hatchling as offspring.
   - Oak, KS2 science, "Amphibian life cycles": amphibians hatch from
     jelly-like eggs called spawn, then live under water before moving
     onto land; most amphibians go through big changes, metamorphosis; an
     amphibian is an animal with moist skin that lays eggs and can live on
     land and in water; they can reproduce once they are adults.
   - Oak, KS2, "Insect life cycles": the life cycle of an insect is
     commonly egg, larva (young stage), pupa (inactive) and adult; inside a
     pupa an insect changes from one form to another, a complete
     metamorphosis; the insect inside a pupa is not dead (a common
     misconception); a ladybird is an insect; insects do not drink milk
     from their mother.
   - Oak, KS2, "Bird life cycles": birds hatch from eggs; the stages are
     egg, hatchling, fledgling and adult; a hatchling is a very young bird
     that cannot yet leave the nest; a fledgling is a young bird developing
     feathers for flight and getting ready to leave the nest; the bird
     inside the egg is alive and needs time to fully form.
   - Oak, KS2, "Mammal life cycles": mammals are born alive from their
     mother; the stages of a mammal's life cycle are baby, young and adult;
     an egg is not part of the mammal life cycle; humans are mammals.
   - Oak, KS2, "Comparing the life cycles of amphibians and insects": the
     pupa stage is in an insect's life cycle but not an amphibian's;
     metamorphosis is a change in one animal, which stays the same animal.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.lifewheel = { days, right (days with all three right),
   best, day, got (that day's answers: puzzle id -> the stage she chose),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the heart rate watch */
  var WAIT = 1905;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var ANIMALS = {
    frog: { name: 'Frog', group: 'an amphibian', stages: ['eggs', 'tadpole', 'froglet', 'frog'] },
    ladybird: { name: 'Ladybird', group: 'an insect', stages: ['egg', 'larva', 'pupa', 'adult ladybird'] },
    robin: { name: 'Robin', group: 'a bird', stages: ['egg', 'hatchling', 'fledgling', 'adult robin'] },
    rabbit: { name: 'Rabbit', group: 'a mammal', stages: ['baby', 'young', 'adult rabbit'] }
  };
  /* each puzzle: an animal, the stage that is hidden, and the three to
     choose from (the first is right) */
  var WHEELS = [
    { id: 'tadpole', a: 'frog', gap: 1, opts: ['tadpole', 'caterpillar', 'hatchling'],
      says: 'A tadpole! Frogs hatch from eggs in the water as tadpoles, which then grow legs and become froglets.' },
    { id: 'froglet', a: 'frog', gap: 2, opts: ['froglet', 'pupa', 'fledgling'],
      says: 'A froglet! The tadpole grows legs and becomes a froglet before it is a frog. This big change is called metamorphosis.' },
    { id: 'larva', a: 'ladybird', gap: 1, opts: ['larva', 'tadpole', 'baby'],
      says: 'A larva! Like many insects, a ladybird goes egg, larva, pupa, adult.' },
    { id: 'pupa', a: 'ladybird', gap: 2, opts: ['pupa', 'froglet', 'fledgling'],
      says: 'A pupa! It looks still, but it is alive: inside, the larva is changing into an adult ladybird.' },
    { id: 'hatchling', a: 'robin', gap: 1, opts: ['hatchling', 'larva', 'tadpole'],
      says: 'A hatchling! A very young bird just out of its egg, which cannot leave the nest yet.' },
    { id: 'fledgling', a: 'robin', gap: 2, opts: ['fledgling', 'froglet', 'pupa'],
      says: 'A fledgling! A young bird growing its feathers for flight and getting ready to leave the nest.' },
    { id: 'baby', a: 'rabbit', gap: 0, opts: ['baby', 'egg', 'larva'],
      says: 'A baby! Mammals are born alive from their mother, so there is no egg in a rabbit\u2019s life cycle.' },
    { id: 'young', a: 'rabbit', gap: 1, opts: ['young', 'pupa', 'hatchling'],
      says: 'Young! A mammal\u2019s life cycle has three stages: baby, young and adult.' }
  ];
  /* the wheel turns for this long, then it holds */
  var RUN = 3.0, HOLD = 2.4;

  var QS = [
    { id: 'what', q: 'What is a life cycle?',
      opts: ['The way a living thing changes as it grows', 'What happens to an animal after it dies', 'The way an animal finds its food'], right: 0,
      why: 'A life cycle is the way a living thing changes as it ages, from the start until it is fully grown.' },
    { id: 'meta', q: 'What is metamorphosis?',
      opts: ['A big change from one form to another', 'An animal growing a little taller each day', 'An animal moving to a new home'], right: 0,
      why: 'Metamorphosis is a major change from one form to another, like a tadpole becoming a frog.' },
    { id: 'insect', q: 'Which stages are in a ladybird\u2019s life cycle?',
      opts: ['Egg, larva, pupa, adult', 'Baby, young, adult', 'Spawn, tadpole, froglet, adult'], right: 0,
      why: 'Like many insects, a ladybird goes through egg, larva, pupa and adult.' },
    { id: 'pupadead', q: 'Is the insect inside a pupa alive?',
      opts: ['Yes, it is changing into an adult', 'No, a pupa is just an empty case', 'No, it has stopped growing for good'], right: 0,
      why: 'The pupa looks still, but the insect inside is alive, changing from one form to another.' },
    { id: 'spawn', q: 'What are a frog\u2019s jelly-like eggs called?',
      opts: ['Spawn', 'Pupae', 'Shells'], right: 0,
      why: 'Amphibians lay jelly-like eggs called spawn.' },
    { id: 'noegg', q: 'Which of these is not part of a mammal\u2019s life cycle?',
      opts: ['An egg', 'A baby', 'An adult'], right: 0,
      why: 'Mammals are born alive from their mother, so an egg is not part of their life cycle.' },
    { id: 'adult', q: 'At which stage can an animal have young of its own?',
      opts: ['Adult', 'Larva', 'Hatchling'], right: 0,
      why: 'Animals can reproduce, and have young of their own, once they are adults.' },
    { id: 'humans', q: 'Are humans mammals?',
      opts: ['Yes, humans are mammals', 'No, humans are not animals', 'Only when they are babies'], right: 0,
      why: 'Humans are animals, and they are mammals: born alive, with hair, and warm-blooded.' }
  ];

  GG.LIFEWHEEL_FACTS = [
    'A life cycle is the way a living thing changes as it grows, from the start until it is an adult.',
    'A frog starts as an egg in jelly-like spawn, then is a tadpole, then a froglet, then a frog.',
    'Many insects, like ladybirds, go egg, larva, pupa, adult. Inside the pupa the insect is alive and changing.',
    'A big change from one form to another, like a tadpole to a frog, is called metamorphosis.',
    'A bird goes egg, hatchling, fledgling, adult. A fledgling is getting ready to leave the nest.',
    'Mammals, like rabbits and humans, are born alive from their mother: baby, young, adult.',
    'Animals can have young of their own once they are adults, so the life cycle goes round again.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function wheelOf(id) { for (var i = 0; i < WHEELS.length; i++) if (WHEELS[i].id === id) return WHEELS[i]; return null; }
  /* today's three: three different animals */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('lifewheel-order', WHEELS.length) : WHEELS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var P = WHEELS[o[i]];
      if (!out.some(function (U) { return U.a === P.a; })) out.push(P);
    }
    return out;
  }
  function label(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function choicesOf(P) {
    var k = GG.answerOrder ? GG.answerOrder('lifewheel-opt-' + P.id, P.opts.length) : [0, 1, 2];
    return k.map(function (i) { return { id: P.opts[i], label: label(P.opts[i]) }; });
  }

  /* ---------- the pictures of each stage, about 70 px across ---------- */
  function leaf(c) {
    c.fillStyle = '#6ab04a'; c.beginPath(); c.moveTo(-30, 14); c.quadraticCurveTo(-6, -30, 30, -14); c.quadraticCurveTo(6, 30, -30, 14); c.fill();
    c.strokeStyle = '#4a8a34'; c.lineWidth = 2; c.beginPath(); c.moveTo(-28, 13); c.lineTo(28, -13); c.stroke();
  }
  function frog(c, s, tail, legs) {
    c.save(); c.scale(s, s);
    c.fillStyle = '#5aa03c';
    if (tail) { c.beginPath(); c.moveTo(-14, 4); c.quadraticCurveTo(-34, 0, -40, 10); c.quadraticCurveTo(-30, 10, -14, 12); c.fill(); }
    ell(c, 0, 6, 20, 14);
    ell(c, 10, -6, 12, 10);
    if (legs) { c.fillStyle = '#4a8a30'; ell(c, -10, 18, 12, 5, 0.3); ell(c, 12, 18, 10, 4, -0.2); }
    c.fillStyle = '#ffffff'; ell(c, 8, -14, 5, 5); ell(c, 18, -12, 5, 5);
    c.fillStyle = '#1a1a1a'; ell(c, 9, -14, 2.4, 2.4); ell(c, 19, -12, 2.4, 2.4);
    c.restore();
  }
  function bird(c, s, kind) {
    c.save(); c.scale(s, s);
    if (kind === 'hatch') {
      c.fillStyle = '#a07040'; ell(c, 0, 16, 30, 10);
      c.fillStyle = '#f2b8a8'; ell(c, 0, 2, 14, 13);
      c.fillStyle = '#f0c020'; c.beginPath(); c.moveTo(4, -10); c.lineTo(18, -6); c.lineTo(4, -2); c.fill();
      c.fillStyle = '#1a1a1a'; ell(c, -2, -6, 2, 2);
    } else {
      c.fillStyle = kind === 'young' ? '#9a8064' : '#8a6a4a'; ell(c, -2, 4, 22, 16);
      c.fillStyle = kind === 'young' ? '#b8a080' : '#e0703a'; ell(c, 8, 4, 12, 11);
      c.fillStyle = kind === 'young' ? '#9a8064' : '#8a6a4a'; ell(c, 12, -10, 11, 10);
      if (kind !== 'young') { c.fillStyle = '#e0703a'; ell(c, 15, -6, 7, 6); }
      c.fillStyle = '#3a3a2a'; c.beginPath(); c.moveTo(21, -12); c.lineTo(30, -10); c.lineTo(21, -8); c.fill();
      c.fillStyle = '#1a1a1a'; ell(c, 15, -13, 2, 2);
      c.fillStyle = '#6a5038'; c.beginPath(); c.moveTo(-20, 0); c.lineTo(-36, -4); c.lineTo(-30, 8); c.fill();
      c.strokeStyle = '#6a5038'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 18); c.lineTo(-2, 28); c.moveTo(6, 18); c.lineTo(6, 28); c.stroke();
      if (kind === 'young') { c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 1.5; for (var f = -2; f <= 2; f++) { c.beginPath(); c.moveTo(-6 + f * 5, -4); c.lineTo(-4 + f * 5, 2); c.stroke(); } }
    }
    c.restore();
  }
  function rabbit(c, s, eyesShut) {
    c.save(); c.scale(s, s);
    c.fillStyle = '#b89a80'; ell(c, -4, 8, 22, 15); ell(c, 14, -4, 12, 11);
    ell(c, 10, -20, 4, 13, -0.2); ell(c, 18, -20, 4, 13, 0.2);
    c.fillStyle = '#f0d8d0'; ell(c, 10, -20, 1.8, 9, -0.2); ell(c, 18, -20, 1.8, 9, 0.2);
    c.fillStyle = '#f8f0e8'; ell(c, -24, 6, 6, 6);
    if (eyesShut) { c.strokeStyle = '#2a2a2a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(16, -6); c.lineTo(21, -5); c.stroke(); }
    else { c.fillStyle = '#1a1a1a'; ell(c, 18, -6, 2.2, 2.2); }
    c.fillStyle = '#d08a8a'; ell(c, 25, -2, 1.8, 1.5);
    c.restore();
  }
  function ladybird(c, s) {
    c.save(); c.scale(s, s);
    c.fillStyle = '#1a1a1a'; ell(c, 16, 0, 8, 8);
    c.fillStyle = '#d8281e'; ell(c, -2, 0, 18, 15);
    c.strokeStyle = '#1a1a1a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-2, -15); c.lineTo(-2, 15); c.stroke();
    c.fillStyle = '#1a1a1a'; ell(c, -8, -6, 3.2, 3.2); ell(c, 4, -6, 3.2, 3.2); ell(c, -10, 6, 3.2, 3.2); ell(c, 6, 6, 3.2, 3.2);
    c.strokeStyle = '#1a1a1a'; c.lineWidth = 1.5;
    for (var k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(-2 + k * 8, 14); c.lineTo(-4 + k * 10, 20); c.stroke(); }
    c.restore();
  }
  /* stage n of animal a, at its circle's centre */
  function drawStage(c, a, n) {
    var st = ANIMALS[a].stages[n];
    if (a === 'frog') {
      if (n === 0) {
        c.fillStyle = 'rgba(210,230,240,0.95)';
        for (var e = 0; e < 9; e++) { var ex = -18 + (e % 3) * 16 + (e > 2 && e < 6 ? 6 : 0), ey = -14 + Math.floor(e / 3) * 14; ell(c, ex, ey, 8, 8); }
        c.fillStyle = '#1a1a1a';
        for (e = 0; e < 9; e++) { var fx = -18 + (e % 3) * 16 + (e > 2 && e < 6 ? 6 : 0), fy = -14 + Math.floor(e / 3) * 14; ell(c, fx, fy, 3, 3); }
      } else if (n === 1) {
        c.fillStyle = '#2a2a24'; ell(c, 6, 0, 13, 10);
        c.beginPath(); c.moveTo(-6, -2); c.quadraticCurveTo(-24, -10, -32, 2); c.quadraticCurveTo(-22, 4, -6, 4); c.fill();
        c.fillStyle = '#ffffff'; ell(c, 12, -3, 2.4, 2.4);
      } else frog(c, n === 2 ? 0.75 : 1, n === 2, n === 3);
    } else if (a === 'ladybird') {
      if (n === 0) { leaf(c); c.fillStyle = '#f4d040'; for (var g = 0; g < 5; g++) ell(c, -10 + g * 5, -2 + (g % 2) * 3, 2.6, 4.2); }
      else if (n === 1) {
        c.fillStyle = '#2a2a34'; for (var sgm = 0; sgm < 6; sgm++) ell(c, -20 + sgm * 8, 0, 6, 6 - Math.abs(sgm - 2) * 0.6);
        c.fillStyle = '#e88a2a'; ell(c, -4, -3, 2.4, 2.4); ell(c, 4, -3, 2.4, 2.4);
        c.strokeStyle = '#2a2a34'; c.lineWidth = 1.5; for (var lg = 0; lg < 3; lg++) { c.beginPath(); c.moveTo(14 - lg * 6, 5); c.lineTo(12 - lg * 6, 11); c.stroke(); }
      } else if (n === 2) { leaf(c); c.fillStyle = '#e08a2a'; ell(c, 2, -6, 12, 9); c.fillStyle = '#2a2a2a'; ell(c, -2, -8, 2.2, 2.2); ell(c, 6, -4, 2.2, 2.2); }
      else ladybird(c, 1);
    } else if (a === 'robin') {
      if (n === 0) { c.fillStyle = '#a07040'; ell(c, 0, 12, 30, 12); c.fillStyle = '#c8e4f0'; ell(c, -8, 2, 9, 11); ell(c, 8, 4, 9, 11); c.fillStyle = 'rgba(160,110,60,0.6)'; ell(c, -10, 0, 1.6, 1.6); ell(c, 6, 6, 1.6, 1.6); }
      else bird(c, n === 1 ? 1 : n === 2 ? 0.85 : 1, n === 1 ? 'hatch' : n === 2 ? 'young' : 'adult');
    } else if (a === 'rabbit') rabbit(c, n === 0 ? 0.55 : n === 1 ? 0.8 : 1.05, n === 0);
    return st;
  }

  /* ------------------------------------------------------------------ */
  var LW = GG.LifeWheel = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, lifewheel: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    WHEELS: WHEELS, ANIMALS: ANIMALS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, choicesOf: choicesOf,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 62, -1180, -300, 4, true, 2); },
    labelOf: function () { return ['CYCLE', 'life cycle wheel']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the life cycle wheel' : 'Tap to look at today\u2019s life cycle wheel';
    },

    /* ---------- in the world ---------- */
    /* a round board on a stand, with coloured circles round it, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 46;
      cv.width = 52 * S; cv.height = 50 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 18, 4);
        c.fillStyle = '#8a6440'; c.fillRect(-2, -18, 4, 20); c.fillRect(-12, 0, 24, 3);
        c.fillStyle = '#f4ead8'; ell(c, 0, -28, 15, 15);
        c.strokeStyle = '#a07a50'; c.lineWidth = 2; c.beginPath(); c.arc(0, -28, 15, 0, TAU); c.stroke();
        var cols = ['#5aa03c', '#d8281e', '#e0703a', '#b89a80'];
        for (var i = 0; i < 4; i++) { var a = -Math.PI / 2 + i * TAU / 4; c.fillStyle = cols[i]; ell(c, Math.cos(a) * 9, -28 + Math.sin(a) * 9, 3.6, 3.6); }
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('lw-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var P = v.run || (v.stage === 'guess' ? this.nextWheel() : null), t = -1;
      if (!P && v.last) P = wheelOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = RUN;
      var A = ANIMALS[P.a], n = A.stages.length, cx = 300, cy = 200, R = n === 3 ? 104 : 112, G = this.got();
      c.fillStyle = '#e8f0e0'; c.fillRect(0, 0, CW, CH);
      /* the board */
      c.fillStyle = '#f8f2e4'; ell(c, cx, cy, 176, 170);
      c.strokeStyle = '#c8a878'; c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, 176, 0, TAU); c.stroke();
      c.fillStyle = '#3a3a28'; c.font = '800 20px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(A.name, cx, cy - 8, 120);
      c.font = '700 15px Nunito, sans-serif'; c.fillStyle = '#6a6450'; c.fillText(A.group, cx, cy + 14, 120);
      /* the arrows round the wheel, lit up one after another as it turns */
      var lit = t < 0 ? -1 : ease(t / (RUN * 0.85)) * n;
      for (i = 0; i < n; i++) {
        var a0 = -Math.PI / 2 + i * TAU / n + 0.42, a1 = -Math.PI / 2 + (i + 1) * TAU / n - 0.42, on = lit > i + 0.5;
        c.strokeStyle = on ? '#e0a020' : '#c8bca0'; c.lineWidth = on ? 6 : 4;
        c.beginPath(); c.arc(cx, cy, R, a0, a1); c.stroke();
        var hx = cx + Math.cos(a1) * R, hy = cy + Math.sin(a1) * R, ta = a1 + Math.PI / 2;
        c.fillStyle = on ? '#e0a020' : '#c8bca0';
        c.beginPath(); c.moveTo(hx + Math.cos(ta) * 10, hy + Math.sin(ta) * 10); c.lineTo(hx + Math.cos(ta + 2.5) * 9, hy + Math.sin(ta + 2.5) * 9); c.lineTo(hx + Math.cos(ta - 2.5) * 9, hy + Math.sin(ta - 2.5) * 9); c.fill();
      }
      /* each stage in its circle; the missing one is a question mark until it is answered */
      for (i = 0; i < n; i++) {
        var a = -Math.PI / 2 + i * TAU / n, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R, gap = i === P.gap, shown = !gap || t >= RUN * 0.15;
        var glow = lit > i - 0.5 && lit < i + 0.5 ? 1 : 0;
        c.fillStyle = gap && !shown ? '#fff4c8' : '#ffffff'; ell(c, x, y, 46, 46);
        c.strokeStyle = glow ? '#e0a020' : gap ? '#e0b040' : '#b8a888'; c.lineWidth = glow ? 5 : 3; c.beginPath(); c.arc(x, y, 46, 0, TAU); c.stroke();
        c.save(); c.translate(x, y - 6);
        if (shown) { c.beginPath(); c.arc(0, 6, 44, 0, TAU); c.clip(); drawStage(c, P.a, i); }
        else { c.fillStyle = '#c89020'; c.font = '800 40px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 0, 6); }
        c.restore();
        c.fillStyle = '#3a3a28'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(shown ? label(A.stages[i]) : '?', x, y + 58, 120);
      }
      if (t >= RUN) {
        var ok = G[P.id] === P.opts[0];
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(420, 340, 170, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 19px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(label(P.opts[0]) + (ok ? '  \u2713' : '  \u2717'), 505, 357, 160);
      }
      /* the three animals down the left, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], oy = 30 + i * 34, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(8, oy - 13, 104, 26);
        c.fillStyle = '#3a3a28'; c.fillText(ANIMALS[o2.a].name, dn ? 50 : 60, oy, 84);
        if (dn) { var ok2 = G[o2.id] === o2.opts[0]; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', 98, oy); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.15)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(LW, {
    key: 'lifewheel', pre: 'lw', per: PER_DAY, order: order, qs: QS, facts: GG.LIFEWHEEL_FACTS, next: 'nextWheel',
    right: function (P) { return P.opts[0]; },
    choices: function (P) { return choicesOf(P); },
    ask: function (n, P) {
      var A = ANIMALS[P.a];
      return (n === 1 ? 'A life cycle is how an animal changes as it grows, round and round from young to adult. ' : '') +
        'Wheel ' + n + ' of 3: the ' + A.name.toLowerCase() + ', ' + A.group + '. Which stage is missing?';
    },
    run: 'Turning the wheel\u2026', more: 'And a question about life cycles:',
    rest: 'Those were today\u2019s three wheels. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three wheels for today. You chose ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the life cycle wheel: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(LW, { key: 'lifewheel', pre: 'lw', hint: 'Near here there is a life cycle wheel. Which stage of an animal\u2019s life is missing?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
