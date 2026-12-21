/* Guin's Garden - v1.132: The right material

   A workbench with a job on it and a box of materials. Each day there are
   three things to make: a window, a warm hat, oven gloves, the inside of an
   electric wire, the case of a plug, a cool box, a chair or a dress. For
   each she picks the most suitable of three materials, and the thing is
   made from it in front of her, right or wrong.

   Every fact was checked (December 2026):
   - Oak National Academy, KS1 science, "Suitable and unsuitable
     materials": the material an object is made from is usually the most
     suitable for its use; the properties of materials make them suitable
     or unsuitable; a window is usually made from glass because glass is
     the most suitable material; wool is suitable for a warm hat; glass is
     not suitable for a dress; metal is suitable for a chair because it is
     strong.
   - Oak, KS2 science, "Uses of everyday materials": physical properties
     are the features that can be observed or measured; scientists and
     engineers choose materials for different uses based on their physical
     properties; light passes through transparent materials most, then
     translucent, and not through opaque ones; metal is an electrical
     conductor; misconception: that all materials of one type have the
     same properties.
   - Oak, KS2 science, "Everyday uses of thermal insulators": a thermal
     insulator does not let heat pass through it easily, a thermal
     conductor does; thick fabric is the most suitable for oven gloves, to
     stop hot trays burning our hands; materials with trapped pockets of
     air make good thermal insulators; a cool box keeps its contents cold;
     misconception: that thermal insulators only keep warm things warm.
   - Oak, KS2 science, "Electrical conductors and insulators": metals are
     the best materials for conducting electricity; plastic, rubber, wood,
     glass and air are electrical insulators.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.materials = { days, right (days with all three right),
   best, day, got (that day's answers: job id -> material id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the spinning globe */
  var WAIT = 1815;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var MATS = {
    glass: 'Glass', wood: 'Wood', metal: 'Metal', wool: 'Wool', paper: 'Paper', fabric: 'Thick fabric',
    plastic: 'Plastic', foam: 'Foam full of air', cotton: 'Cotton', rubber: 'Rubber'
  };
  /* opts[0] is the most suitable; the buttons come in each job's own order */
  var JOBS = [
    { id: 'window', name: 'A window', opts: ['glass', 'wood', 'metal'],
      ask: 'A window, to let the light into a room. Which material is most suitable?',
      says: 'Glass is transparent, so the light comes through it. That is why windows are usually made of glass. Wood and metal are opaque: no light would get in.' },
    { id: 'hat', name: 'A warm hat', opts: ['wool', 'glass', 'paper'],
      ask: 'A hat to keep your head warm on a cold day. Which material is most suitable?',
      says: 'Wool is the most suitable material for a warm hat.' },
    { id: 'gloves', name: 'Oven gloves', opts: ['fabric', 'metal', 'paper'],
      ask: 'Oven gloves, to stop a hot tray burning your hands. Which material is most suitable?',
      says: 'Thick fabric is a thermal insulator: it does not let heat pass through easily. Metal is a thermal conductor, so the heat would go straight through it.' },
    { id: 'wire', name: 'Inside a wire', opts: ['metal', 'wood', 'rubber'],
      ask: 'The inside of an electric wire, where the electricity goes. Which material is most suitable?',
      says: 'Metal is the best material for conducting electricity, so the inside of a wire is metal. Wood and rubber are electrical insulators: they do not let electricity pass through easily.' },
    { id: 'plug', name: 'A plug case', opts: ['plastic', 'metal', 'cotton'],
      ask: 'The case of a plug, the part you hold. Which material is most suitable?',
      says: 'Plastic is an electrical insulator: it does not let electricity pass through it easily, so it keeps the electricity away from your fingers. Metal is a conductor.' },
    { id: 'coolbox', name: 'A cool box', opts: ['foam', 'metal', 'glass'],
      ask: 'A cool box, to keep a drink cold on a hot day. Which material is most suitable?',
      says: 'Foam full of trapped air is a good thermal insulator. Insulators keep cold things cold, not just warm things warm.' },
    { id: 'chair', name: 'A chair', opts: ['metal', 'paper', 'wool'],
      ask: 'A chair, strong enough to sit on. Which material is most suitable?',
      says: 'Metal is suitable for a chair because it is strong.' },
    { id: 'dress', name: 'A dress', opts: ['cotton', 'glass', 'metal'],
      ask: 'A dress to wear to a party. Which material is most suitable?',
      says: 'Cotton is a fabric, which is suitable for clothes. Glass is not suitable for a dress at all.' }
  ];
  /* the thing is made, bottom to top, for this long, then it holds */
  var RUN = 2.6, HOLD = 2.4;

  var QS = [
    { id: 'suit', q: 'What does suitable mean?',
      opts: ['Right for the job', 'Very shiny and new', 'Made of metal'], right: 0,
      why: 'Suitable means a material is right for an object and what it has to do.' },
    { id: 'props', q: 'What are the physical properties of a material?',
      opts: ['Things about it you can observe or measure', 'Its price', 'Where it was made, and the name of who made it'], right: 0,
      why: 'Physical properties are the features of a material that can be observed or measured, like being hard, bendy or transparent.' },
    { id: 'light', q: 'Which lets the most light through?',
      opts: ['Transparent', 'Translucent', 'Opaque'], right: 0,
      why: 'Transparent materials let the most light through, translucent ones some, and opaque ones none.' },
    { id: 'thermal', q: 'What does a thermal insulator do?',
      opts: ['It does not let heat through easily', 'It lets heat through easily', 'It makes heat'], right: 0,
      why: 'A thermal insulator does not let heat pass through it easily. A thermal conductor does.' },
    { id: 'air', q: 'Why are materials with trapped air good thermal insulators?',
      opts: ['Pockets of trapped air keep the heat in or out', 'Air is heavy, so it squashes the heat down flat', 'Air is shiny'], right: 0,
      why: 'Materials that contain trapped pockets of air make good thermal insulators.' },
    { id: 'cold', q: 'Can a thermal insulator keep something cold?',
      opts: ['Yes, like a cool box', 'No, only warm', 'Only if it is wet'], right: 0,
      why: 'Yes. Thermal insulators keep cold things cold, as well as warm things warm.' },
    { id: 'conduct', q: 'Which material is best at conducting electricity?',
      opts: ['Metal', 'Plastic', 'Rubber'], right: 0,
      why: 'Metals are the best materials for conducting electricity.' },
    { id: 'engineer', q: 'How do engineers choose materials?',
      opts: ['By their properties', 'By their colour only', 'By their names'], right: 0,
      why: 'Scientists and engineers choose materials for different uses based on their physical properties.' }
  ];

  GG.MATERIAL_FACTS = [
    'The material an object is made from is usually the most suitable one for what the object has to do.',
    'Physical properties are the features of a material that can be observed or measured.',
    'Transparent materials let the most light through, translucent ones some, and opaque ones none. That is why windows are glass.',
    'A thermal insulator does not let heat through easily; a thermal conductor does. Oven gloves are made of thick fabric.',
    'Materials with trapped pockets of air make good thermal insulators. They keep cold things cold, too.',
    'Metals are the best materials for conducting electricity. Plastic, rubber, wood, glass and air are electrical insulators.',
    'Scientists and engineers choose materials for each job by their physical properties.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function jobOf(id) { for (var i = 0; i < JOBS.length; i++) if (JOBS[i].id === id) return JOBS[i]; return null; }
  /* today's three, in the day's own order */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('materials-order', JOBS.length) : JOBS.map(function (x, i) { return i; });
    return o.slice(0, PER_DAY).map(function (i) { return JOBS[i]; });
  }
  function choicesOf(P) {
    var k = GG.answerOrder ? GG.answerOrder('materials-opt-' + P.id, P.opts.length) : [0, 1, 2];
    return k.map(function (i) { return { id: P.opts[i], label: MATS[P.opts[i]] }; });
  }

  /* fill the path already made on c with how the material looks */
  function paint(c, m, x0, y0, w, h) {
    var i;
    c.save(); c.clip();
    if (m === 'glass') {
      c.fillStyle = 'rgba(190,230,250,0.55)'; c.fillRect(x0, y0, w, h);
      c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 6;
      for (i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x0 + w * (0.15 + i * 0.3), y0 + h); c.lineTo(x0 + w * (0.35 + i * 0.3), y0); c.stroke(); }
    } else if (m === 'wood') {
      c.fillStyle = '#b07a48'; c.fillRect(x0, y0, w, h);
      c.strokeStyle = 'rgba(110,64,30,0.55)'; c.lineWidth = 2;
      for (i = 0; i < h; i += 9) { c.beginPath(); c.moveTo(x0, y0 + i); c.bezierCurveTo(x0 + w * 0.3, y0 + i + 5, x0 + w * 0.6, y0 + i - 5, x0 + w, y0 + i + 2); c.stroke(); }
    } else if (m === 'metal') {
      var g = c.createLinearGradient(x0, y0, x0 + w, y0 + h); g.addColorStop(0, '#d8dde2'); g.addColorStop(0.5, '#8a929a'); g.addColorStop(1, '#c0c6cc');
      c.fillStyle = g; c.fillRect(x0, y0, w, h);
      c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x0, y0 + h * 0.2, w, h * 0.06);
    } else if (m === 'wool') {
      c.fillStyle = '#d84a6a'; c.fillRect(x0, y0, w, h);
      c.strokeStyle = 'rgba(255,220,230,0.6)'; c.lineWidth = 2.5;
      for (var yy = y0 + 6; yy < y0 + h; yy += 10) for (var xx = x0 + 4; xx < x0 + w; xx += 12) { c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 5, yy + 6); c.lineTo(xx + 10, yy); c.stroke(); }
    } else if (m === 'paper') {
      c.fillStyle = '#fbfbf6'; c.fillRect(x0, y0, w, h);
      c.strokeStyle = 'rgba(120,150,200,0.45)'; c.lineWidth = 1.5;
      for (i = 10; i < h; i += 14) { c.beginPath(); c.moveTo(x0, y0 + i); c.lineTo(x0 + w, y0 + i); c.stroke(); }
    } else if (m === 'fabric') {
      c.fillStyle = '#4a7ac8'; c.fillRect(x0, y0, w, h);
      c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 2; c.setLineDash([6, 5]);
      for (i = 12; i < h; i += 22) { c.beginPath(); c.moveTo(x0, y0 + i); c.lineTo(x0 + w, y0 + i); c.stroke(); }
      c.setLineDash([]);
    } else if (m === 'plastic') {
      c.fillStyle = '#f4f4f0'; c.fillRect(x0, y0, w, h);
      c.fillStyle = 'rgba(255,255,255,0.9)'; ell(c, x0 + w * 0.3, y0 + h * 0.25, w * 0.18, h * 0.07, -0.3);
    } else if (m === 'foam') {
      c.fillStyle = '#f4f2ea'; c.fillRect(x0, y0, w, h);
      c.strokeStyle = 'rgba(170,165,150,0.6)'; c.lineWidth = 1.2;
      for (i = 0; i < 90; i++) { c.beginPath(); c.arc(x0 + (i * 53) % w, y0 + (i * 29) % h, 3 + (i % 4), 0, TAU); c.stroke(); }
    } else if (m === 'cotton') {
      c.fillStyle = '#f0a8c8'; c.fillRect(x0, y0, w, h);
      c.fillStyle = 'rgba(255,255,255,0.55)';
      for (i = 0; i < 40; i++) ell(c, x0 + (i * 47) % w, y0 + (i * 31) % h, 4, 4);
    } else if (m === 'rubber') {
      c.fillStyle = '#2e2e30'; c.fillRect(x0, y0, w, h);
      c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(x0, y0 + h * 0.15, w, h * 0.08);
    }
    c.restore();
  }
  /* each job's shape, filled with material m up to fraction f (from the bottom) */
  var BOX = { x: 160, y: 60, w: 280, h: 220 };
  function shape(c, id) {
    var B = BOX, cx = B.x + B.w / 2;
    c.beginPath();
    if (id === 'window') { c.rect(B.x + 40, B.y + 10, B.w - 80, B.h - 20); }
    else if (id === 'hat') {
      c.moveTo(B.x + 30, B.y + 190); c.lineTo(B.x + 30, B.y + 150);
      c.bezierCurveTo(B.x + 30, B.y + 40, B.x + B.w - 30, B.y + 40, B.x + B.w - 30, B.y + 150); c.lineTo(B.x + B.w - 30, B.y + 190); c.closePath();
      c.moveTo(cx + 28, B.y + 44); c.arc(cx, B.y + 44, 28, 0, TAU);
    } else if (id === 'gloves') {
      c.moveTo(B.x + 70, B.y + 210); c.lineTo(B.x + 70, B.y + 70);
      c.bezierCurveTo(B.x + 70, B.y, B.x + 190, B.y, B.x + 190, B.y + 70); c.lineTo(B.x + 190, B.y + 120);
      c.bezierCurveTo(B.x + 230, B.y + 90, B.x + 260, B.y + 110, B.x + 240, B.y + 140); c.lineTo(B.x + 190, B.y + 190); c.lineTo(B.x + 190, B.y + 210); c.closePath();
    } else if (id === 'wire') { c.rect(B.x - 20, B.y + 92, B.w + 40, 36); }
    else if (id === 'plug') { c.moveTo(B.x + 50, B.y + 70); c.lineTo(B.x + B.w - 50, B.y + 70); c.lineTo(B.x + B.w - 70, B.y + 200); c.lineTo(B.x + 70, B.y + 200); c.closePath(); }
    else if (id === 'coolbox') {
      c.rect(B.x + 30, B.y + 70, B.w - 60, 150); c.rect(B.x + 20, B.y + 50, B.w - 40, 24);
    } else if (id === 'chair') {
      /* from the front: two tall back legs, the back rest between them, the seat, and two front legs */
      c.rect(B.x + 64, B.y, 22, 210); c.rect(B.x + B.w - 86, B.y, 22, 210); c.rect(B.x + 86, B.y + 14, B.w - 172, 60);
      c.rect(B.x + 44, B.y + 120, B.w - 88, 26); c.rect(B.x + 48, B.y + 146, 20, 74); c.rect(B.x + B.w - 68, B.y + 146, 20, 74);
    } else if (id === 'dress') {
      c.moveTo(cx - 40, B.y + 10); c.lineTo(cx - 20, B.y + 10); c.quadraticCurveTo(cx, B.y + 26, cx + 20, B.y + 10); c.lineTo(cx + 40, B.y + 10);
      c.lineTo(cx + 34, B.y + 80); c.lineTo(cx + 110, B.y + 215); c.lineTo(cx - 110, B.y + 215); c.lineTo(cx - 34, B.y + 80); c.closePath();
    }
  }
  /* the parts that are not the job's own material, round and over it */
  function extras(c, id, under) {
    var B = BOX, cx = B.x + B.w / 2, i;
    if (id === 'window' && under) { c.fillStyle = '#f8f8f0'; c.fillRect(B.x + 26, B.y - 4, B.w - 52, B.h + 8); c.fillStyle = '#d8d0c0'; c.fillRect(B.x + 40, B.y + 10, B.w - 80, B.h - 20); }
    if (id === 'window' && !under) { c.fillStyle = '#f8f8f0'; c.fillRect(cx - 5, B.y + 10, 10, B.h - 20); c.fillRect(B.x + 40, B.y + B.h / 2 - 5, B.w - 80, 10); }
    if (id === 'wire' && under) {
      c.fillStyle = '#d04a3a'; c.fillRect(B.x - 20, B.y + 76, B.w * 0.55, 68);
      c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(B.x - 20, B.y + 80, B.w * 0.55, 8);
    }
    if (id === 'plug' && !under) {
      c.fillStyle = '#c8a040';
      for (i = 0; i < 3; i++) c.fillRect(B.x + 92 + i * 38, B.y + 20 + (i === 1 ? -14 : 0), 16, 52);
      c.fillStyle = '#3a3a3a'; c.fillRect(cx - 12, B.y + 200, 24, 40);
    }
    if (id === 'coolbox' && !under) {
      c.fillStyle = '#c8d8e8'; c.fillRect(B.x + 60, B.y + 100, 40, 70); c.fillStyle = '#3a8ad8'; c.fillRect(B.x + 60, B.y + 120, 40, 26);
      c.fillStyle = '#4a4a4a'; c.fillRect(cx - 40, B.y + 40, 80, 10);
    }
    if (id === 'chair' && !under) { /* nothing */ }
  }
  function drawJob(c, P, m, f) {
    var B = BOX, top = B.y + B.h + 10 - (B.h + 40) * clamp(f, 0, 1);
    extras(c, P.id, true);
    /* the outline, faint, of what is to be made */
    c.save(); shape(c, P.id); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fill(); c.setLineDash([7, 6]); c.strokeStyle = 'rgba(90,70,40,0.7)'; c.lineWidth = 2.5; c.stroke(); c.restore();
    if (m && f > 0) {
      c.save(); c.beginPath(); c.rect(B.x - 40, top, B.w + 80, B.h + 60); c.clip();
      shape(c, P.id); paint(c, m, B.x - 40, B.y - 30, B.w + 80, B.h + 60);
      shape(c, P.id); c.strokeStyle = 'rgba(40,30,20,0.6)'; c.lineWidth = 2.5; c.stroke();
      c.restore();
    }
    extras(c, P.id, false);
  }

  /* ------------------------------------------------------------------ */
  var MT = GG.Materials = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, materials: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    JOBS: JOBS, MATS: MATS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, choicesOf: choicesOf,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 59, 300, -1180, 4, true, 2); },
    labelOf: function () { return ['MAKE', 'material workbench']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the material workbench' : 'Tap to look at today\u2019s material workbench';
    },

    /* ---------- in the world ---------- */
    /* a workbench with a vice, a plank and a box of materials, painted once */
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
        c.fillStyle = '#8a929a'; c.fillRect(-20, -19, 6, 5);
        c.fillStyle = '#b07a48'; c.fillRect(-12, -17, 14, 3);
        c.fillStyle = '#d0a060'; c.fillRect(5, -22, 15, 8);
        c.fillStyle = '#d84a6a'; c.fillRect(7, -25, 4, 4); c.fillStyle = 'rgba(190,230,250,0.9)'; c.fillRect(12, -25, 4, 4); c.fillStyle = '#4a7ac8'; c.fillRect(16, -24, 3, 3);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('mt-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var P = v.run || (v.stage === 'guess' ? this.nextJob() : null), t = -1;
      if (!P && v.last) P = jobOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = RUN;
      /* the workbench */
      c.fillStyle = '#e8dcc4'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#c49a68'; c.fillRect(0, 318, CW, 82);
      c.fillStyle = '#a87c50'; c.fillRect(0, 318, CW, 6);
      var G = this.got(), m = t >= 0 ? G[P.id] : null;
      drawJob(c, P, m, t < 0 ? 0 : t / (RUN * 0.75));
      if (t >= RUN && m) {
        var ok = m === P.opts[0];
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(170, 334, 260, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 19px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText((MATS[m] || '') + (ok ? '  \u2713' : '  \u2717'), 300, 351, 250);
      }
      /* the three jobs along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.opts[0]; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.2)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(MT, {
    key: 'materials', pre: 'mt', per: PER_DAY, order: order, qs: QS, facts: GG.MATERIAL_FACTS, next: 'nextJob',
    right: function (P) { return P.opts[0]; },
    choices: function (P) { return choicesOf(P); },
    ask: function (n, P) {
      return (n === 1 ? 'Every material has its own properties, which make it suitable for some jobs and not others. ' : '') +
        'Job ' + n + ' of 3: ' + P.ask;
    },
    run: 'Making it\u2026', more: 'And a question about materials:',
    yes: 'Just right! ', no: 'Not that one. ',
    rest: 'Those were today\u2019s three jobs. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three jobs for today. You chose ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the material workbench: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(MT, { key: 'materials', pre: 'mt', hint: 'Near here there is a workbench with a box of materials. Which one is right for each job?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
