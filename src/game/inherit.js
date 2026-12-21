/* Guin's Garden - v1.138: Passed on or picked up?

   A table with a little stand of family photos. Each photo shows a girl
   and one of her family, the two of them alike in one way: the same eye
   colour, curly hair, freckles or red hair, or the same short haircut,
   the same yellow jumper, the same way of speaking or the same skill with
   tools. Each day three photos come up, one at a time, at least one of
   each kind. She says whether the thing they share was inherited, passed
   on from parent to offspring, or is environmental, learned or picked up
   during a lifetime. Then the photo shows it: a dotted line from parent to
   child for an inherited one, or where it came from for the others.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Inherited characteristics": when
     living things reproduce they pass on characteristics to their
     offspring, which is known as inheritance; inherited characteristics
     are passed from one generation to another, and include eye colour,
     height, skin colour, hair colour, curly hair, pale skin and freckles;
     environmental characteristics are ones which are not passed down from
     parent to child, learned or acquired during a lifetime, such as a nose
     piercing, the colour of clothing, skill with tools, an accent, a short
     haircut and scars; a common misconception is that environmental
     characteristics can be passed on to offspring; a generation is all of
     the people born and living around the same time; older generations
     pass on characteristics to younger ones; offspring are the children
     or young of an organism.
   - Oak, KS2 science, "Offspring: similar but not identical": living
     things produce offspring of the same kind; offspring share some
     characteristics of their parents, and normally vary and are not
     identical to them; the difference between parents and offspring is
     known as variation; offspring share a combination of the
     characteristics of both of their parents, whatever their sex (a common
     misconception is that males get theirs from their father and females
     from their mother); rabbits with the same parents, born at the same
     time, look different because each shares a different combination of
     characteristics with its parents (not because of their diet, or
     because they chose their fur colour).

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.inherit = { days, right (days with all three right),
   best, day, got (that day's answers: photo id -> 'inh' or 'env'), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the force cards */
  var WAIT = 1995;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var WAYS = [
    { id: 'inh', name: 'Inherited: passed on' },
    { id: 'env', name: 'Environmental: picked up' }
  ];
  /* each photo: the girl and one of her family, and what the two share */
  var SKINS = ['#f4cfae', '#d9a47a', '#8d5a3b', '#e8b890'];
  var PHOTOS = [
    { id: 'eyes', name: 'Brown eyes', way: 'inh', who: 'dad', skin: 1,
      a: { hair: '#2a1a10', eyes: '#6a3a1a' }, b: { hair: '#2a1a10', eyes: '#6a3a1a', long: true },
      ask: 'The girl has brown eyes, just like her dad. Is that inherited or environmental?',
      says: 'Inherited! Eye colour is passed on from parents to their offspring.' },
    { id: 'curly', name: 'Curly hair', way: 'inh', who: 'mum', skin: 2,
      a: { hair: '#1a1210', curl: true, long: true, eyes: '#3a2010' }, b: { hair: '#1a1210', curl: true, eyes: '#3a2010' },
      ask: 'The girl has curly hair, like her mum. Is that inherited or environmental?',
      says: 'Inherited! Curly hair is a characteristic passed on from parents to offspring.' },
    { id: 'freckles', name: 'Freckles', way: 'inh', who: 'mum', skin: 0,
      a: { hair: '#c8642a', long: true, eyes: '#3a7a5a', freck: true }, b: { hair: '#c8642a', eyes: '#3a7a5a', freck: true },
      ask: 'The girl has freckles, and so does her mum. Inherited or environmental?',
      says: 'Inherited! Freckles are passed on from parents to their offspring.' },
    { id: 'red', name: 'Red hair', way: 'inh', who: 'dad', skin: 0,
      a: { hair: '#b8502a', eyes: '#4a6a9a' }, b: { hair: '#b8502a', eyes: '#4a6a9a', long: true },
      ask: 'The girl has red hair, like her dad. Inherited or environmental?',
      says: 'Inherited! Hair colour is passed on from one generation to the next.' },
    { id: 'haircut', name: 'Short haircut', way: 'env', who: 'mum', skin: 3,
      a: { hair: '#4a2a18', short: true, eyes: '#5a3a1a' }, b: { hair: '#4a2a18', short: true, eyes: '#5a3a1a' },
      ask: 'The girl has a short haircut, just like her mum. Inherited or environmental?',
      says: 'Environmental! A haircut is not passed on from parents. It is picked up during a lifetime, at the hairdresser.' },
    { id: 'jumper', name: 'Yellow jumper', way: 'env', who: 'dad', skin: 1,
      a: { hair: '#2a1a10', eyes: '#3a2010', jumper: '#f0c020' }, b: { hair: '#2a1a10', eyes: '#3a2010', long: true, jumper: '#f0c020' },
      ask: 'The girl is wearing a yellow jumper, and so is her dad. Inherited or environmental?',
      says: 'Environmental! The colour of your clothes is not passed on from your parents. They chose their jumpers.' },
    { id: 'accent', name: 'Accent', way: 'env', who: 'dad', skin: 2,
      a: { hair: '#1a1210', eyes: '#3a2010' }, b: { hair: '#1a1210', eyes: '#3a2010', curl: true },
      ask: 'The girl speaks with the same accent as her dad. Inherited or environmental?',
      says: 'Environmental! An accent is not passed on from parents. It is learned during a lifetime.' },
    { id: 'tools', name: 'Good with tools', way: 'env', who: 'mum', skin: 0,
      a: { hair: '#d8b048', long: true, eyes: '#4a6a9a' }, b: { hair: '#d8b048', eyes: '#4a6a9a' },
      ask: 'The girl is good with tools, like her mum. Inherited or environmental?',
      says: 'Environmental! Skill with tools is not passed on from parents. It is learned during a lifetime.' }
  ];
  /* the photo shows it for this long, then it holds */
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'what', q: 'What is inheritance?',
      opts: ['Passing on characteristics from parents to offspring', 'Learning new skills from your friends at school', 'Growing a little taller every year'], right: 0,
      why: 'Inheritance is when living things pass on characteristics to their offspring.' },
    { id: 'offspring', q: 'What are offspring?',
      opts: ['The young of a living thing', 'The parents of a living thing', 'All the people who lived long ago'], right: 0,
      why: 'Offspring are the children or young of a living thing.' },
    { id: 'gen', q: 'What is a generation?',
      opts: ['All the people born and living around the same time', 'Only the oldest people in a family', 'One person and all of their pets'], right: 0,
      why: 'A generation is all of the people born and living around the same time.' },
    { id: 'vary', q: 'Are offspring usually identical to their parents?',
      opts: ['No, they usually vary', 'Yes, they are exactly the same', 'Only the girls are exactly the same'], right: 0,
      why: 'Offspring share some of their parents\u2019 characteristics, but they usually vary and are not identical.' },
    { id: 'env', q: 'What is an environmental characteristic?',
      opts: ['One learned or picked up in a lifetime', 'One passed on from your parents', 'One that every living thing has'], right: 0,
      why: 'An environmental characteristic is learned or picked up during a lifetime, like an accent.' },
    { id: 'notinh', q: 'Which of these is not an inherited characteristic?',
      opts: ['A short haircut', 'Curly hair', 'The colour of your eyes'], right: 0,
      why: 'A haircut is environmental. Curly hair and eye colour are inherited.' },
    { id: 'rabbits', q: 'Why do rabbits with the same parents look different from each other?',
      opts: ['Each has a different mix of its parents\u2019 characteristics', 'Each one chose the colour of its own fur', 'They each live in a different hutch'], right: 0,
      why: 'Each young rabbit shares a different combination of characteristics with its parents.' },
    { id: 'both', q: 'Where do offspring get their characteristics from?',
      opts: ['From both of their parents', 'Only from the parent who is the same sex', 'Only from their grandparents, long ago'], right: 0,
      why: 'Offspring share a combination of characteristics from both of their parents, whether they are boys or girls.' }
  ];

  GG.INHERIT_FACTS = [
    'When living things reproduce, they pass on characteristics to their offspring. This is called inheritance.',
    'Inherited characteristics are passed on from one generation to the next. Eye colour, hair colour, curly hair and freckles are some of them.',
    'Environmental characteristics are not passed down from parent to child. They are learned or picked up during a lifetime, like an accent, a haircut or skill with tools.',
    'Offspring share some of their parents\u2019 characteristics, but they usually vary and are not identical to them. The difference is called variation.',
    'Offspring get a combination of characteristics from both of their parents.',
    'Brothers and sisters can look different because each has a different combination of their parents\u2019 characteristics.',
    'A generation is all of the people born and living around the same time.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r); c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h); c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r); c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y); c.closePath(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function photoOf(id) { for (var i = 0; i < PHOTOS.length; i++) if (PHOTOS[i].id === id) return PHOTOS[i]; return null; }
  function wayOf(id) { for (var i = 0; i < WAYS.length; i++) if (WAYS[i].id === id) return WAYS[i]; return WAYS[0]; }
  /* today's three: at least one of each kind */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('inherit-order', PHOTOS.length) : PHOTOS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) out.push(PHOTOS[o[i]]);
    var kinds = {}; out.forEach(function (P) { kinds[P.way] = 1; });
    if (!kinds.inh || !kinds.env) {
      var miss = kinds.inh ? 'env' : 'inh';
      for (i = PER_DAY; i < o.length; i++) if (PHOTOS[o[i]].way === miss) { out[PER_DAY - 1] = PHOTOS[o[i]]; break; }
    }
    return out;
  }

  /* a head and shoulders, centred at x (the face at y), s the size */
  function person(c, x, y, s, skin, o) {
    var hair = o.hair || '#3a2a1a', i;
    c.save(); c.translate(x, y); c.scale(s, s);
    /* shoulders and jumper */
    c.fillStyle = o.jumper || (o.old ? '#6a7a9a' : '#5a8ac8');
    c.beginPath(); c.moveTo(-46, 96); c.quadraticCurveTo(-44, 52, 0, 48); c.quadraticCurveTo(44, 52, 46, 96); c.closePath(); c.fill();
    c.fillStyle = skin; c.fillRect(-9, 30, 18, 22);
    /* long hair falls behind the head */
    c.fillStyle = hair;
    if (o.long && !o.short) { rr(c, -32, -18, 64, 74, 22); c.fill(); }
    if (o.curl) { for (i = 0; i < 12; i++) { var a = Math.PI + i * Math.PI / 11; ell(c, Math.cos(a) * 32, -6 + Math.sin(a) * 34, 11, 11); } if (o.long) for (i = 0; i < 5; i++) { ell(c, -32, 6 + i * 11, 9, 9); ell(c, 32, 6 + i * 11, 9, 9); } }
    /* the face */
    c.fillStyle = skin; ell(c, 0, 0, 28, 33);
    ell(c, -28, 2, 5, 8); ell(c, 28, 2, 5, 8);
    /* hair on top */
    c.fillStyle = hair;
    if (o.old) { c.fillStyle = '#d8d8d0'; ell(c, 0, -26, 24, 9); ell(c, -24, -8, 7, 14); ell(c, 24, -8, 7, 14); }
    else if (o.short) { c.beginPath(); c.ellipse(0, -14, 30, 24, 0, Math.PI, 0); c.fill(); }
    else if (!o.curl) { c.beginPath(); c.ellipse(0, -12, 31, 26, 0, Math.PI, 0); c.fill(); c.beginPath(); c.moveTo(-30, -12); c.quadraticCurveTo(-8, -6, 4, -30); c.lineTo(-30, -20); c.fill(); }
    /* eyes, nose and smile */
    c.fillStyle = '#ffffff'; ell(c, -11, 2, 7, 6); ell(c, 11, 2, 7, 6);
    c.fillStyle = o.eyes || '#3a2a1a'; ell(c, -11, 3, 4.2, 4.2); ell(c, 11, 3, 4.2, 4.2);
    c.fillStyle = '#111111'; ell(c, -11, 3, 1.8, 1.8); ell(c, 11, 3, 1.8, 1.8);
    c.strokeStyle = 'rgba(80,40,30,0.55)'; c.lineWidth = 2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 6); c.lineTo(-2, 14); c.stroke();
    c.beginPath(); c.arc(0, 15, 9, 0.35, Math.PI - 0.35); c.stroke(); c.lineCap = 'butt';
    if (o.freck) { c.fillStyle = 'rgba(150,80,40,0.7)'; for (i = 0; i < 6; i++) { ell(c, -15 + (i % 3) * 4, 12 + Math.floor(i / 3) * 4, 1.4, 1.4); ell(c, 7 + (i % 3) * 4, 12 + Math.floor(i / 3) * 4, 1.4, 1.4); } }
    if (o.old) { c.strokeStyle = 'rgba(80,40,30,0.35)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-18, -14); c.lineTo(-6, -14); c.moveTo(6, -14); c.lineTo(18, -14); c.stroke(); }
    c.restore();
  }
  function tag(c, x, y, s, col) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = Math.min(260, c.measureText(s).width + 16);
    c.fillStyle = 'rgba(255,255,255,0.94)'; rr(c, x - w / 2, y - 13, w, 26, 8); c.fill();
    c.fillStyle = col || '#3a3a28'; c.fillText(s, x, y, w - 8);
  }
  /* where an environmental one came from, drawn over the girl's frame */
  function cause(c, id, x, y, k, now) {
    var i;
    c.save(); c.globalAlpha = clamp(k * 2, 0, 1);
    if (id === 'haircut') {
      /* scissors, snipping */
      var o2 = 0.25 + 0.2 * Math.sin(now / 90);
      c.translate(x, y); c.strokeStyle = '#8a8a9a'; c.lineWidth = 5; c.lineCap = 'round';
      c.save(); c.rotate(-o2); c.beginPath(); c.moveTo(0, 0); c.lineTo(46, 0); c.stroke(); c.restore();
      c.save(); c.rotate(o2); c.beginPath(); c.moveTo(0, 0); c.lineTo(46, 0); c.stroke(); c.restore();
      c.strokeStyle = '#d8463a'; c.lineWidth = 4;
      c.beginPath(); c.arc(-12, -8, 8, 0, TAU); c.stroke(); c.beginPath(); c.arc(-12, 8, 8, 0, TAU); c.stroke();
      c.lineCap = 'butt';
    } else if (id === 'jumper') {
      /* a shop bag */
      c.translate(x, y); c.fillStyle = '#e07aa0'; rr(c, -26, -20, 52, 50, 6); c.fill();
      c.strokeStyle = '#a04a70'; c.lineWidth = 4; c.beginPath(); c.arc(0, -20, 14, Math.PI, 0); c.stroke();
      c.fillStyle = '#f0c020'; rr(c, -16, -10, 32, 20, 5); c.fill();
    } else if (id === 'accent') {
      /* speech bubbles from the people round her */
      for (i = 0; i < 3; i++) {
        var bx = x - 60 + i * 60, by = y - 10 - (i % 2) * 22;
        c.fillStyle = '#ffffff'; rr(c, bx - 26, by - 16, 52, 30, 12); c.fill();
        c.beginPath(); c.moveTo(bx - 6, by + 12); c.lineTo(bx + 2, by + 24); c.lineTo(bx + 8, by + 12); c.fill();
        c.fillStyle = '#7a7a8a'; for (var d = 0; d < 3; d++) ell(c, bx - 12 + d * 12, by - 1, 3.2, 3.2);
      }
    } else if (id === 'tools') {
      /* a hammer and a bird box she made */
      c.translate(x, y);
      c.fillStyle = '#b07a4a'; c.beginPath(); c.moveTo(-40, -6); c.lineTo(-20, -26); c.lineTo(0, -6); c.closePath(); c.fill(); c.fillRect(-36, -6, 32, 34);
      c.fillStyle = '#3a2a1a'; ell(c, -20, 8, 6, 6);
      c.save(); c.translate(28, 4); c.rotate(-0.5 + 0.3 * Math.sin(now / 120));
      c.fillStyle = '#8a5a2a'; c.fillRect(-3, -4, 6, 40); c.fillStyle = '#7a7a8a'; c.fillRect(-14, -12, 28, 12); c.restore();
    }
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var IH = GG.Inherit = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, inherit: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    PHOTOS: PHOTOS, WAYS: WAYS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 65, 300, -1180, 4, true, 2); },
    labelOf: function () { return ['PHOTO', 'family photos']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the family photos' : 'Tap to look at today\u2019s family photos';
    },

    /* ---------- in the world ---------- */
    /* a table with two little framed photos on it, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 46;
      cv.width = 52 * S; cv.height = 50 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        [[-14, 14, '#d8b048'], [6, 11, '#3a2a1a']].forEach(function (f) {
          c.fillStyle = '#7a4a2a'; c.fillRect(f[0] - 1, -14 - f[1] - 1, 12, f[1] + 2);
          c.fillStyle = '#d8eef8'; c.fillRect(f[0], -14 - f[1], 10, f[1]);
          c.fillStyle = '#f0c8a0'; ell(c, f[0] + 5, -14 - f[1] * 0.55, 2.6, 3);
          c.fillStyle = f[2]; ell(c, f[0] + 5, -14 - f[1] * 0.55 - 2.4, 2.8, 1.6);
        });
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('ih-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var P = v.run || (v.stage === 'guess' ? this.nextPhoto() : null), t = -1;
      if (!P && v.last) P = photoOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), skin = SKINS[P.skin];
      /* a wall with two framed photos: her family on the left, the girl on the right */
      c.fillStyle = '#efe4d0'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#e4d6bc'; for (i = 0; i < 12; i++) c.fillRect(i * 50, 40, 2, 360);
      [[40, 'her ' + P.who], [330, 'the girl']].forEach(function (fr) {
        c.fillStyle = '#7a4a2a'; rr(c, fr[0], 54, 230, 260, 10); c.fill();
        c.fillStyle = '#cfe6f2'; c.fillRect(fr[0] + 14, 68, 202, 232);
        c.fillStyle = '#3a3a28'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(fr[1], fr[0] + 115, 334, 220);
      });
      c.save(); c.beginPath(); c.rect(54, 68, 202, 232); c.clip(); person(c, 155, 170, 1.45, skin, P.a); c.restore();
      c.save(); c.beginPath(); c.rect(344, 68, 202, 232); c.clip(); person(c, 445, 180, 1.3, skin, P.b); c.restore();
      if (t >= 0) {
        if (P.way === 'inh') {
          /* a dotted line from parent to child, drawn across */
          var k = ease(f / 0.6);
          c.strokeStyle = '#3e7a2a'; c.lineWidth = 5; c.setLineDash([10, 9]);
          c.beginPath(); c.moveTo(230, 160); c.quadraticCurveTo(300, 110 - 20 * k, 230 + 150 * k, 160); c.stroke(); c.setLineDash([]);
          if (k > 0.95) { c.fillStyle = '#3e7a2a'; c.beginPath(); c.moveTo(384, 160); c.lineTo(366, 146); c.lineTo(364, 168); c.closePath(); c.fill(); }
          if (f > 0.4) tag(c, 300, 92, 'passed on from parent to child', '#3e7a2a');
        } else {
          cause(c, P.id, 445, P.id === 'accent' ? 276 : 250, f, now);
          if (f > 0.4) tag(c, 445, 92, 'picked up in her lifetime', '#7a3a8a');
        }
      }
      if (t >= RUN) {
        var ok = G[P.id] === P.way;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(150, 358, 300, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 19px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(wayOf(P.way).name + (ok ? '  \u2713' : '  \u2717'), 300, 375, 290);
      }
      /* the three photos along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.way; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.15)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(IH, {
    key: 'inherit', pre: 'ih', per: PER_DAY, order: order, qs: QS, facts: GG.INHERIT_FACTS, next: 'nextPhoto',
    right: function (P) { return P.way; },
    choices: function () { return WAYS.map(function (A) { return { id: A.id, label: A.name }; }); },
    ask: function (n, P) {
      return (n === 1 ? 'Some characteristics are passed on from parents to their children. Others are learned or picked up during a lifetime. ' : '') +
        'Photo ' + n + ' of 3: ' + P.ask;
    },
    run: 'Look at the photos\u2026', more: 'And a question about inheritance:',
    rest: 'Those were today\u2019s three photos. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three photos for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the family photos: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(IH, { key: 'inherit', pre: 'ih', hint: 'Near here there are some family photos. Was each thing passed on from a parent, or picked up in life?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
