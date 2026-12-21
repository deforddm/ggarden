/* Guin's Garden - v1.134: The heart rate watch.

   A table with a big model heart on it, a smartwatch that measures heart
   rate, and a card that shows what someone was doing while they wore it:
   lying down reading a book, going for a slow walk, sprinting across a
   field, sitting and writing, walking to school or playing football. Each
   day three readings are tried, one at a time: she picks which heart rate
   the watch showed for that activity, then watches the heart beat at that
   rate while the watch counts up to the reading.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Healthy heart rate": your heart
     rate is how many times your heart beats each minute; stethoscopes,
     smartwatches and pulse oximeters can measure heart rate (a thermometer
     cannot); your pulse can be felt at the wrist and other places where an
     artery is close to the skin, such as your wrist or neck; during
     exercise your heart beats faster so that more blood circulates around
     your body delivering oxygen; exercise strengthens your heart and
     improves your circulation; the heart pumps blood, not air. Its quiz
     matches 60 bpm to lying down reading a book, 79 bpm to going for a
     slow walk and 125 bpm to sprinting across the school field.
   - Oak, "Heart recovery time after exercise": each time your heart beats
     it can be felt as a pulse in the arteries; a healthy resting heart
     rate for adults is between 50 and 90 beats per minute; recovery time
     is the amount of time it takes your heart to return to its resting
     rate after being active; regular exercise can improve recovery time
     and overall heart health; exercise is any activity where we use a lot
     of effort to move our bodies, such as dancing or trampolining. Its
     quiz matches 63 bpm to sitting and writing, 100 bpm to walking to
     school and 132 bpm to playing football.
   - Oak, "Function of the heart": the heart is a hollow, muscular organ
     behind the breastbone, slightly to the left; it is about the size of a
     fist, and some say its shape is like an upside-down pear (children
     often think it is shaped like a love heart); it pumps blood to all parts of the body; it beats around 115,000
     times each day.
   - Oak, "Function of blood vessels": arteries carry blood away from the
     heart; veins carry blood back to the heart; blood is always red.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.heartrate = { days, right (days with all three right),
   best, day, got (that day's answers: reading id -> the bpm she chose, as
   a string), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the bulb board */
  var WAIT = 1875;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  /* two children's readings from Oak's lessons: each set has a rest, a walk
     and something fast, and its three heart rates are the choices */
  var READS = [
    { id: 'read', name: 'Reading a book', set: 'a', bpm: 60, icon: 'book',
      ask: 'Someone wore the watch while lying down reading a book. Which heart rate did it show?',
      says: '60 beats a minute! Lying still and reading takes very little effort, so the heart beats slowly.' },
    { id: 'stroll', name: 'A slow walk', set: 'a', bpm: 79, icon: 'shoe',
      ask: 'Someone wore the watch on a slow walk. Which heart rate did it show?',
      says: '79 beats a minute! Walking uses a little more effort than lying down, so the heart beats a little faster.' },
    { id: 'sprint', name: 'Sprinting', set: 'a', bpm: 125, icon: 'flag',
      ask: 'Someone wore the watch while sprinting across the school field. Which heart rate did it show?',
      says: '125 beats a minute! Sprinting takes a lot of effort, so the heart beats fast to send more blood, with its oxygen, to the muscles.' },
    { id: 'write', name: 'Writing', set: 'b', bpm: 63, icon: 'pencil',
      ask: 'Someone wore the watch while sitting and writing. Which heart rate did it show?',
      says: '63 beats a minute! Sitting still and writing takes little effort, so the heart beats slowly.' },
    { id: 'school', name: 'Walking to school', set: 'b', bpm: 100, icon: 'bag',
      ask: 'Someone wore the watch walking to school. Which heart rate did it show?',
      says: '100 beats a minute! Walking to school is exercise, so the heart beats faster than when sitting.' },
    { id: 'football', name: 'Playing football', set: 'b', bpm: 132, icon: 'ball',
      ask: 'Someone wore the watch playing football. Which heart rate did it show?',
      says: '132 beats a minute! Running about in a game of football makes the heart beat fast, so more blood carries oxygen around the body.' }
  ];
  var SETS = { a: [60, 79, 125], b: [63, 100, 132] };
  /* the heart beats for this long while the watch counts, then it holds */
  var RUN = 3.4, HOLD = 2.4;

  var QS = [
    { id: 'rate', q: 'What is your heart rate?',
      opts: ['How many times your heart beats each minute', 'How much blood is pumped round your body', 'How long your blood vessels are all together'], right: 0,
      why: 'Heart rate is the number of times your heart beats each minute.' },
    { id: 'pulse', q: 'Where are the best places to feel your pulse?',
      opts: ['Where an artery is close to the skin, such as your wrist or neck', 'Where the skin is very thin, such as on your lips', 'Where you can see blue veins, such as inside your elbow'], right: 0,
      why: 'You can feel a pulse where an artery is close to the skin, such as your wrist or neck.' },
    { id: 'faster', q: 'Why does your heart beat faster when you exercise?',
      opts: ['To send more blood, with its oxygen, around your body', 'To pump more air around your body and into your muscles', 'Because the heart gets cold'], right: 0,
      why: 'During exercise your heart beats faster, so more blood circulates around your body, delivering oxygen.' },
    { id: 'recover', q: 'What is recovery time?',
      opts: ['How long your heart takes to get back to its resting rate', 'How long it takes to stop breathing heavily after a race', 'How long you sleep at night'], right: 0,
      why: 'Recovery time is how long it takes your heart to return to its resting rate after being active.' },
    { id: 'adult', q: 'Which is a healthy resting heart rate for an adult?',
      opts: ['70 beats a minute', '20 beats a minute', '200 beats a minute'], right: 0,
      why: 'A healthy resting heart rate for an adult is between 50 and 90 beats a minute.' },
    { id: 'tool', q: 'Which of these cannot measure your heart rate?',
      opts: ['A thermometer', 'A stethoscope', 'A smartwatch'], right: 0,
      why: 'A thermometer measures temperature. Stethoscopes, smartwatches and pulse oximeters can measure heart rate.' },
    { id: 'size', q: 'About how big is your heart?',
      opts: ['The size of your fist', 'The size of your head', 'The size of your foot'], right: 0,
      why: 'The heart is about the size of a fist.' },
    { id: 'day', q: 'About how many times does a heart beat in one day?',
      opts: ['115,000', '150', '150,000'], right: 0,
      why: 'A heart beats around 115,000 times each day.' }
  ];

  GG.HEART_FACTS = [
    'Your heart rate is how many times your heart beats each minute, in beats per minute (bpm).',
    'Each heartbeat can be felt as a pulse where an artery is close to the skin, such as your wrist or neck.',
    'Stethoscopes, smartwatches and pulse oximeters can measure heart rate.',
    'When you exercise, your heart beats faster, so more blood carries oxygen around your body.',
    'Recovery time is how long your heart takes to get back to its resting rate after being active.',
    'Regular exercise makes your heart stronger and improves your circulation.',
    'The heart is a muscle about the size of your fist, and it beats around 115,000 times each day.',
    'A real heart is not shaped like a love heart. Some say it looks more like an upside-down pear.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function readOf(id) { for (var i = 0; i < READS.length; i++) if (READS[i].id === id) return READS[i]; return null; }
  /* today's three: one from each pair (rest, walk, fast), from either child */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('heartrate-order', READS.length) : READS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var P = READS[o[i]], lv = SETS[P.set].indexOf(P.bpm);
      if (!out.some(function (U) { return SETS[U.set].indexOf(U.bpm) === lv; })) out.push(P);
    }
    return out;
  }
  /* the three heart rates to choose from, slowest first */
  function choicesOf(P) {
    return SETS[P.set].map(function (b) { return { id: String(b), label: b + ' beats a minute' }; });
  }
  /* how much the heart swells t seconds in, beating bpm times a minute */
  function beat(t, bpm) {
    var ph = (t * bpm / 60) % 1;
    return ph < 0.12 ? Math.sin(ph / 0.12 * Math.PI) : ph < 0.3 ? 0.45 * Math.sin((ph - 0.12) / 0.18 * Math.PI) : 0;
  }

  /* the model heart, swelling by s (0 to 1) */
  function drawHeart(c, x, y, s) {
    var k = 1 + 0.12 * s;
    c.save(); c.translate(x, y); c.scale(k, k);
    c.fillStyle = 'rgba(200,40,60,' + (0.12 + 0.2 * s).toFixed(3) + ')'; ell(c, 0, 6, 92, 84);
    /* a real heart is not shaped like a love heart: more like an
       upside-down pear, its point to the lower right as you look at it
       (the body's left) */
    /* the big blood vessels on top: the darker one brings blood back,
       and the arch, with three smaller ones off it, carries it away */
    c.fillStyle = '#7a3a5a'; c.fillRect(-50, -98, 18, 64);
    c.fillStyle = '#c03244';
    c.fillRect(-2, -94, 7, 22); c.fillRect(11, -98, 7, 24); c.fillRect(24, -94, 7, 22);
    c.strokeStyle = '#c03244'; c.lineWidth = 20; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-10, -40); c.lineTo(-10, -66); c.quadraticCurveTo(-8, -84, 14, -82); c.quadraticCurveTo(40, -80, 42, -56); c.stroke();
    c.lineCap = 'butt';
    c.fillStyle = '#c8384a';
    c.beginPath();
    c.moveTo(20, 78);
    c.bezierCurveTo(54, 50, 76, 10, 64, -26);
    c.bezierCurveTo(56, -52, 26, -58, 6, -50);
    c.bezierCurveTo(-20, -60, -62, -50, -66, -14);
    c.bezierCurveTo(-68, 24, -32, 62, 20, 78);
    c.fill();
    c.fillStyle = 'rgba(255,255,255,0.25)'; ell(c, -36, -22, 14, 22, 0.3);
    /* the groove between its two sides */
    c.strokeStyle = 'rgba(120,20,40,0.45)'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-2, -48); c.bezierCurveTo(10, -6, 4, 34, 18, 72); c.stroke();
    c.restore();
  }
  /* the smartwatch, showing n (or dashes) */
  function drawWatch(c, x, y, n, lit) {
    c.fillStyle = '#5a6470'; c.fillRect(x - 22, y - 92, 44, 184);
    c.fillStyle = '#2a3038'; c.fillRect(x - 46, y - 52, 92, 104);
    c.fillStyle = '#0e1418'; c.fillRect(x - 40, y - 46, 80, 92);
    c.fillStyle = '#e83a4a'; ell(c, x - 22, y - 26, 6 + 2 * lit, 6 + 2 * lit);
    c.fillStyle = '#f4f4f8'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '800 34px Nunito, sans-serif'; c.fillText(n === null ? '--' : String(n), x, y + 6, 76);
    c.font = '800 15px Nunito, sans-serif'; c.fillStyle = '#9ab0c0'; c.fillText('bpm', x + 14, y - 26);
  }
  /* what they were doing, as a picture of the thing */
  function drawIcon(c, kind, x, y) {
    c.save(); c.translate(x, y);
    c.fillStyle = '#fffaf0'; c.fillRect(-58, -58, 116, 116);
    c.strokeStyle = '#c8b898'; c.lineWidth = 3; c.strokeRect(-58, -58, 116, 116);
    if (kind === 'book') {
      c.fillStyle = '#3a6ad0'; c.fillRect(-40, -22, 38, 50); c.fillStyle = '#d04a3a'; c.fillRect(2, -22, 38, 50);
      c.fillStyle = '#fffaf0'; c.fillRect(-36, -18, 32, 42); c.fillRect(6, -18, 32, 42);
      c.fillStyle = '#a0a8b8'; for (var i = 0; i < 5; i++) { c.fillRect(-32, -10 + i * 7, 24, 2); c.fillRect(10, -10 + i * 7, 24, 2); }
    } else if (kind === 'shoe' || kind === 'bag') {
      if (kind === 'bag') {
        c.fillStyle = '#e09030'; c.fillRect(-32, -26, 64, 64); c.fillStyle = '#c07020'; c.fillRect(-32, 6, 64, 8);
        c.strokeStyle = '#a06020'; c.lineWidth = 6; c.beginPath(); c.arc(0, -26, 16, Math.PI, TAU); c.stroke();
      } else {
        c.fillStyle = '#4a8ad0'; c.beginPath(); c.moveTo(-40, 20); c.lineTo(-40, -10); c.lineTo(-10, -12); c.lineTo(10, 6); c.lineTo(40, 10); c.lineTo(42, 22); c.lineTo(-40, 22); c.fill();
        c.fillStyle = '#f4f4f8'; c.fillRect(-42, 20, 86, 8);
        c.strokeStyle = '#f4f4f8'; c.lineWidth = 2; for (var j = 0; j < 3; j++) { c.beginPath(); c.moveTo(-24 + j * 8, -8); c.lineTo(-18 + j * 8, 2); c.stroke(); }
      }
    } else if (kind === 'flag') {
      c.fillStyle = '#6a7a8a'; c.fillRect(-30, -40, 5, 80);
      c.fillStyle = '#2a2a2a'; for (var r = 0; r < 3; r++) for (var q = 0; q < 4; q++) if ((r + q) % 2 === 0) c.fillRect(-25 + q * 13, -40 + r * 12, 13, 12);
      c.strokeStyle = '#2a2a2a'; c.lineWidth = 2; c.strokeRect(-25, -40, 52, 36);
      c.strokeStyle = '#d04a3a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-44, 34); c.lineTo(44, 34); c.stroke();
    } else if (kind === 'pencil') {
      c.save(); c.rotate(-0.6);
      c.fillStyle = '#f0c030'; c.fillRect(-40, -8, 64, 16); c.fillStyle = '#e8b890'; c.beginPath(); c.moveTo(24, -8); c.lineTo(40, 0); c.lineTo(24, 8); c.fill();
      c.fillStyle = '#3a3a3a'; c.beginPath(); c.moveTo(35, -3); c.lineTo(40, 0); c.lineTo(35, 3); c.fill();
      c.fillStyle = '#e88a9a'; c.fillRect(-48, -8, 8, 16);
      c.restore();
    } else if (kind === 'ball') {
      c.fillStyle = '#f8f8f8'; ell(c, 0, 0, 36, 36);
      c.fillStyle = '#2a2a2a';
      c.beginPath(); for (var p = 0; p < 5; p++) { var an = -Math.PI / 2 + p * TAU / 5; c.lineTo(12 * Math.cos(an), 12 * Math.sin(an)); } c.fill();
      for (var e = 0; e < 5; e++) { var a2 = -Math.PI / 2 + e * TAU / 5; ell(c, 30 * Math.cos(a2), 30 * Math.sin(a2), 6, 6); }
      c.strokeStyle = '#2a2a2a'; c.lineWidth = 2; ell(c, 0, 0, 0.1, 0.1); c.beginPath(); c.arc(0, 0, 36, 0, TAU); c.stroke();
    }
    c.restore();
  }
  /* the trace along the bottom: a spike for every beat so far */
  function drawTrace(c, t, bpm) {
    var x0 = 40, x1 = 560, y = 360, w = x1 - x0, span = 4;
    c.fillStyle = 'rgba(14,20,24,0.9)'; c.fillRect(x0 - 10, y - 34, w + 20, 52);
    c.strokeStyle = 'rgba(120,200,140,0.25)'; c.lineWidth = 1;
    for (var g = 0; g <= 8; g++) { c.beginPath(); c.moveTo(x0 + g * w / 8, y - 30); c.lineTo(x0 + g * w / 8, y + 14); c.stroke(); }
    c.strokeStyle = '#6ae08a'; c.lineWidth = 2.5; c.beginPath();
    var shown = Math.max(0, Math.min(t, span));
    for (var x = 0; x <= w; x += 2) {
      var tt = x / w * span;
      if (tt > shown) break;
      var ph = (tt * bpm / 60) % 1, v = ph < 0.04 ? -ph / 0.04 * 26 : ph < 0.08 ? -26 + (ph - 0.04) / 0.04 * 34 : ph < 0.11 ? 8 - (ph - 0.08) / 0.03 * 8 : 0;
      if (x === 0) c.moveTo(x0 + x, y + v); else c.lineTo(x0 + x, y + v);
    }
    c.stroke();
  }

  /* ------------------------------------------------------------------ */
  var HR = GG.HeartRate = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, heartrate: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    READS: READS, SETS: SETS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, choicesOf: choicesOf, beat: beat,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 61, 1180, -300, 4, true, 2); },
    labelOf: function () { return ['BEAT', 'heart rate watch']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the heart rate watch' : 'Tap to look at today\u2019s heart rate watch';
    },

    /* ---------- in the world ---------- */
    /* a table with a red model heart and a watch, painted once */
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
        c.save(); c.translate(-6, -22); c.scale(0.13, 0.13); drawHeart(c, 0, 0, 0); c.restore();
        c.fillStyle = '#2a3038'; c.fillRect(8, -22, 10, 8); c.fillStyle = '#e83a4a'; c.fillRect(10, -20, 3, 3);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('hr-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var P = v.run || (v.stage === 'guess' ? this.nextRead() : null), t = -1;
      if (!P && v.last) P = readOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = RUN;
      c.fillStyle = '#f4ece0'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#e8dcc8'; c.fillRect(0, 300, CW, 100);
      var tb = t < 0 ? 0 : t, going = t > 0 && t < RUN, s = going ? beat(tb, P.bpm) : 0;
      drawHeart(c, 300, 176, s);
      var n = t < 0 ? null : Math.round(P.bpm * ease(t / (RUN * 0.6)));
      drawWatch(c, 100, 176, n, s);
      drawIcon(c, P.icon, 500, 176);
      c.fillStyle = '#3a3a28'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(P.name, 500, 252, 130);
      drawTrace(c, tb, P.bpm);
      var G = this.got();
      if (t >= RUN) {
        var ok = G[P.id] === String(P.bpm);
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(200, 270, 200, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 19px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(P.bpm + ' bpm' + (ok ? '  \u2713' : '  \u2717'), 300, 287, 190);
      }
      /* the three readings along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === String(o2.bpm); c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.15)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(HR, {
    key: 'heartrate', pre: 'hr', per: PER_DAY, order: order, qs: QS, facts: GG.HEART_FACTS, next: 'nextRead',
    right: function (P) { return String(P.bpm); },
    choices: function (P) { return choicesOf(P); },
    ask: function (n, P) {
      return (n === 1 ? 'A smartwatch can measure your heart rate: how many times your heart beats each minute. ' : '') +
        'Reading ' + n + ' of 3: ' + P.ask;
    },
    run: 'Measuring\u2026', more: 'And a question about hearts:',
    rest: 'Those were today\u2019s three readings. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three readings for today. You chose ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the heart rate watch: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(HR, { key: 'heartrate', pre: 'hr', hint: 'Near here there is a model heart and a smartwatch. How fast does a heart beat?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
