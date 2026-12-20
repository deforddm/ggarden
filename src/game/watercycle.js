/* Guin's Garden - v1.122: The water cycle

   A table with a little model of the land and the sea: a mountain with a
   river running down to the sea, a path with a puddle, the sun, and the sky
   above. Each day three moments in the water's journey come up, one at a
   time: the sun warming the sea, a puddle drying on a cool day, a cloud
   forming above the hills, the clouds over the sea growing, rain falling on
   the hills, or snow falling on the mountain. For each she says what is
   happening, evaporation, condensation or precipitation, then watches it.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Evaporation and condensation in the
     water cycle": "I can identify the part played by evaporation and
     condensation in the water cycle"; water stays on Earth and moves through
     the water cycle; it evaporates from seas, rivers and other land
     surfaces; in the cycle it can be a liquid, a gas (water vapour) or a
     solid (ice); water vapour rises, cools and condenses into clouds;
     precipitation returns water to the surface to continue the cycle.
     Keywords: evaporation, "the change of state from a liquid to a gas";
     water vapour, water in the gas state; the water cycle, the journey water
     takes from the sea or land to the atmosphere and back; condensation,
     "the change of state from a gas to a liquid"; precipitation, water in
     liquid or solid form that falls from the atmosphere to the Earth's
     surface. Misconceptions: that the water cycle only happens in hot or
     sunny weather, that evaporated water disappears, and that
     precipitation only means rain. Exit quiz: rain, snow and sleet are
     precipitation, and glaciers and icebergs are not; water can be found in
     all three states in the water cycle.
   - NOAA SciJinks, "Types of Clouds" (as in clouds.js): clouds are water
     droplets or ice crystals floating in the sky.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of seven questions answered (one a day, after the three).
   Saved: Save.data.watercycle = { days, right (days with all three right),
   best, day, got (that day's answers: moment id -> 'evaporation',
   'condensation' or 'precipitation'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the separating table */
  var WAIT = 1545;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  /* where the land meets the sea, and the sea's surface */
  var SHORE = 390, SEA = 296;

  var NAMES = [
    { id: 'evaporation', name: 'Evaporation' },
    { id: 'condensation', name: 'Condensation' },
    { id: 'precipitation', name: 'Precipitation' }
  ];
  /* each moment: where it happens (x, y, r: the ring round it before) and
     what is happening */
  var MOMENTS = [
    { id: 'sea', name: 'Sea in the sun', ans: 'evaporation', x: 490, y: 280, r: 70,
      ask: 'The sun warms the sea, and some of the water rises up into the air, where you cannot see it.',
      says: 'Evaporation! The water changes from a liquid to a gas, water vapour, and rises into the air. It has not gone: it is still there, as a gas.' },
    { id: 'puddle', name: 'A drying puddle', ans: 'evaporation', x: 300, y: 336, r: 50,
      ask: 'It is a cool, cloudy day, and the puddle on the path is slowly getting smaller.',
      says: 'Evaporation! Water evaporates from puddles, rivers and the land as well as the sea, and not only on hot, sunny days.' },
    { id: 'cloud', name: 'A cloud forming', ans: 'condensation', x: 180, y: 104, r: 64,
      ask: 'High above the mountain, water vapour has risen and cooled, and a cloud is starting to form.',
      says: 'Condensation! As water vapour rises and cools, it changes from a gas back to a liquid. A cloud is made of tiny drops of water, or tiny crystals of ice.' },
    { id: 'seacloud', name: 'A growing cloud', ans: 'condensation', x: 450, y: 120, r: 64,
      ask: 'Over the sea, more water vapour cools as it rises, and the cloud grows bigger.',
      says: 'Condensation! The water vapour cools and changes into tiny drops of water, so the cloud grows.' },
    { id: 'rain', name: 'Rain on the hills', ans: 'precipitation', x: 250, y: 220, r: 66,
      ask: 'Drops of water fall from the cloud onto the hills.',
      says: 'Precipitation! Water falling from the clouds to the ground is called precipitation. Rain is one kind, and it runs into rivers and back to the sea.' },
    { id: 'snow', name: 'Mountain snow', ans: 'precipitation', x: 120, y: 160, r: 64,
      ask: 'It is very cold up on the mountain, and white flakes fall from the cloud.',
      says: 'Precipitation! Snow and sleet are precipitation too: water falling from the clouds as a solid, ice. Precipitation is not only rain.' }
  ];
  /* the answer shows for this long, then the picture holds */
  var RUN = 3.0, HOLD = 2.4;

  var QS = [
    { id: 'evap', q: 'What is evaporation?',
      opts: ['A liquid changing to a gas', 'A gas changing to a liquid', 'A liquid changing to a solid'], right: 0,
      why: 'Evaporation is the change of state from a liquid to a gas, like water to water vapour.' },
    { id: 'cond', q: 'What is condensation?',
      opts: ['A gas changing to a liquid', 'A liquid changing to a gas', 'A solid changing to a liquid'], right: 0,
      why: 'Condensation is the change of state from a gas to a liquid, like water vapour to drops of water.' },
    { id: 'vapour', q: 'What is water vapour?',
      opts: ['Water as a gas', 'Water as ice', 'Very salty water'], right: 0,
      why: 'Water vapour is water in the gas state. You cannot see it.' },
    { id: 'which', q: 'Which of these is precipitation?',
      opts: ['Snow falling', 'An iceberg', 'A lake'], right: 0,
      why: 'Precipitation is water falling from the clouds to the ground: rain, snow and sleet. Icebergs and lakes are not.' },
    { id: 'from', q: 'Where does water evaporate from?',
      opts: ['Seas, rivers and the land', 'Only the sea', 'Only on hot days'], right: 0,
      why: 'Water evaporates from seas, rivers and other land surfaces.' },
    { id: 'clouds', q: 'What happens to water vapour as it rises and cools?',
      opts: ['It condenses into clouds', 'It disappears for ever', 'It turns into the sun'], right: 0,
      why: 'Water vapour rises, cools and condenses into clouds.' },
    { id: 'states', q: 'In the water cycle, can water be a solid, a liquid and a gas?',
      opts: ['Yes, all three', 'Only a liquid', 'Only a liquid and a gas'], right: 0,
      why: 'In the water cycle, water can be a solid (ice and snow), a liquid (rain and seas) or a gas (water vapour).' }
  ];

  GG.WATER_FACTS = [
    'The water cycle is the journey water takes from the sea or the land up into the sky, and back again. The water stays on Earth and goes round and round.',
    'Evaporation is the change of state from a liquid to a gas. Water evaporates from seas, rivers and the land, and becomes water vapour.',
    'Water vapour is water as a gas. You cannot see it, but it has not disappeared.',
    'Condensation is the change of state from a gas to a liquid. As water vapour rises and cools, it condenses into clouds.',
    'A cloud is made of tiny drops of water, or tiny crystals of ice, floating in the sky.',
    'Precipitation is water falling from the clouds to the ground: rain, snow and sleet.',
    'In the water cycle, water can be a solid, a liquid or a gas.',
    'The water cycle does not only happen on hot, sunny days.'
  ];

  function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function rnd(i) { var s = Math.sin(i * 12.9898 + 7.3) * 43758.5453; return s - Math.floor(s); }
  function momentOf(id) { for (var i = 0; i < MOMENTS.length; i++) if (MOMENTS[i].id === id) return MOMENTS[i]; return null; }
  function nameOf(id) { for (var i = 0; i < NAMES.length; i++) if (NAMES[i].id === id) return NAMES[i].name; return ''; }
  /* today's three, in the day's own order, one of each */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('watercycle-order', MOMENTS.length) : MOMENTS.map(function (x, i) { return i; }), out = [], skip = [];
    for (var i = 0; i < o.length && out.length < PER_DAY; i++) {
      var M = MOMENTS[o[i]];
      if (out.some(function (U) { return U.ans === M.ans; })) { skip.push(M); continue; }
      out.push(M);
    }
    for (var j = 0; out.length < PER_DAY && j < skip.length; j++) out.push(skip[j]);
    return out;
  }
  function cloud(c, x, y, s, a) {
    if (s <= 0.02) return;
    c.fillStyle = 'rgba(250,252,255,' + a + ')';
    ell(c, x - 34 * s, y + 6 * s, 30 * s, 20 * s); ell(c, x, y - 6 * s, 36 * s, 28 * s); ell(c, x + 36 * s, y + 6 * s, 28 * s, 19 * s);
    ell(c, x, y + 12 * s, 58 * s, 14 * s);
  }
  function label(c, s, x, y) {
    c.fillStyle = '#3a4a3a'; c.font = '700 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(s, x, y, 160);
  }

  /* the model: sky, sun, mountain, hills, river, path and puddle, and sea; k: how far the moment M has gone (0 to 1) */
  function drawScene(c, M, k, now, night) {
    var i, g = c.createLinearGradient(0, 0, 0, SEA);
    g.addColorStop(0, night ? '#4a5a8a' : '#a8d4f0'); g.addColorStop(1, night ? '#7a8aaa' : '#e4f2fa');
    c.fillStyle = g; c.fillRect(0, 0, CW, CH);
    /* the sun */
    if (!night) {
      c.fillStyle = '#f6d24a'; ell(c, 548, 90, 26, 26);
      c.strokeStyle = 'rgba(230,190,60,0.8)'; c.lineWidth = 3;
      for (i = 0; i < 8; i++) { var a = i * TAU / 8; c.beginPath(); c.moveTo(548 + Math.cos(a) * 32, 90 + Math.sin(a) * 32); c.lineTo(548 + Math.cos(a) * 42, 90 + Math.sin(a) * 42); c.stroke(); }
    }
    /* the sea */
    c.fillStyle = '#4a8ac8'; c.fillRect(SHORE - 20, SEA, CW - SHORE + 20, CH - SEA);
    c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 2;
    for (i = 0; i < 6; i++) { var wx = SHORE + 10 + i * 36, wy = SEA + 14 + (i % 2) * 18; c.beginPath(); c.arc(wx, wy, 8, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
    /* the land */
    c.fillStyle = '#8ab860';
    c.beginPath(); c.moveTo(0, 250); c.quadraticCurveTo(220, 230, 300, 280); c.quadraticCurveTo(360, 292, SHORE + 10, SEA); c.lineTo(SHORE - 10, CH); c.lineTo(0, CH); c.closePath(); c.fill();
    /* the mountain, its snowy top bigger once the snow has fallen */
    c.fillStyle = '#8a8070';
    c.beginPath(); c.moveTo(20, 270); c.lineTo(120, 150); c.lineTo(160, 190); c.lineTo(190, 170); c.lineTo(280, 268); c.closePath(); c.fill();
    var cap = M.id === 'snow' ? 0.5 + 0.5 * k : 0.5;
    c.fillStyle = '#ffffff';
    c.beginPath(); c.moveTo(120, 150); c.lineTo(120 - 40 * cap, 150 + 48 * cap); c.lineTo(120 - 14 * cap, 150 + 40 * cap); c.lineTo(120, 150 + 50 * cap); c.lineTo(120 + 16 * cap, 150 + 38 * cap); c.lineTo(120 + 30 * cap, 150 + 36 * cap); c.closePath(); c.fill();
    /* the river from the mountain to the sea */
    c.strokeStyle = '#5a9ad8'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(150, 262); c.bezierCurveTo(200, 300, 150, 340, 240, 360); c.bezierCurveTo(300, 372, 330, 330, SHORE, 330); c.stroke();
    /* the path and its puddle */
    c.fillStyle = '#c8b090'; c.beginPath(); c.moveTo(250, CH); c.lineTo(270, 310); c.lineTo(330, 310); c.lineTo(350, CH); c.closePath(); c.fill();
    var pk = M.id === 'puddle' ? 1 - 0.75 * k : 1;
    c.fillStyle = 'rgba(90,140,200,0.85)'; ell(c, 300, 340, 30 * pk, 9 * pk);
    label(c, 'sea', 540, 372); label(c, 'river', 196, 380); label(c, 'puddle', 300, 366);
  }

  /* what the moment does: f from 0 to 1 */
  function drawMoment(c, M, f, now) {
    var i;
    /* clouds that are always there, bigger or smaller for some moments */
    var mc = M.id === 'cloud' ? ease(f) : 1, sc = M.id === 'seacloud' ? 0.65 + 0.45 * ease(f) : 0.65;
    cloud(c, 180, 104, 0.9 * mc, 0.95);
    cloud(c, 450, 120, sc, 0.95);
    if (M.ans === 'evaporation') {
      /* water vapour rising, fading as it goes, from the sea or the puddle */
      var x0 = M.id === 'sea' ? 440 : 300, wsp = M.id === 'sea' ? 120 : 40, y0 = M.id === 'sea' ? SEA - 4 : 330, n = M.id === 'sea' ? 6 : 3;
      c.lineWidth = 3; c.lineCap = 'round';
      for (i = 0; i < n; i++) {
        var p = ((now / 1500) + i / n) % 1, x = x0 - wsp / 2 + (i + 0.5) * wsp / n, y = y0 - p * 130;
        c.strokeStyle = 'rgba(120,150,200,' + (0.8 * (1 - p)).toFixed(3) + ')';
        c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 8, y - 12, x - 8, y - 24, x, y - 36); c.stroke();
      }
      label(c, 'water vapour', x0 + (M.id === 'sea' ? 0 : 70), y0 - 150);
    } else if (M.ans === 'condensation') {
      /* specks of vapour drawn in to the cloud */
      var cx = M.id === 'cloud' ? 180 : 450, cy = M.id === 'cloud' ? 104 : 120;
      for (i = 0; i < 18; i++) {
        var q = ((now / 1800) + rnd(i)) % 1, a = rnd(i + 20) * TAU, d = 110 * (1 - q);
        c.fillStyle = 'rgba(255,255,255,' + (0.9 * q).toFixed(3) + ')';
        ell(c, cx + Math.cos(a) * d, cy + 40 + Math.abs(Math.sin(a)) * d * 0.6, 2.4, 2.4);
      }
      label(c, 'cloud', M.id === 'cloud' ? cx + 104 : cx - 112, cy + 4);
    } else {
      /* rain or snow from the mountain's cloud */
      var snow = M.id === 'snow', fx = snow ? 120 : 250, top = snow ? 118 : 124, bot = snow ? 170 : 262;
      if (!snow) cloud(c, 250, 112, 0.8, 1);
      c.strokeStyle = 'rgba(70,110,190,0.85)'; c.lineWidth = 2;
      for (i = 0; i < 22; i++) {
        var r = ((now / (snow ? 2200 : 700)) + rnd(i + 3)) % 1, rx = fx - 60 + rnd(i + 9) * 120 + (snow ? Math.sin(now / 400 + i) * 4 : 0), ry = top + r * (bot - top);
        if (snow) { c.fillStyle = '#ffffff'; ell(c, rx, ry, 3, 3); }
        else { c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 2, ry + 10); c.stroke(); }
      }
      label(c, snow ? 'snow' : 'rain', fx + 84, (top + bot) / 2);
    }
  }

  /* ------------------------------------------------------------------ */
  var WC = GG.WaterCycle = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, watercycle: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    MOMENTS: MOMENTS, NAMES: NAMES, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 50, -300, -1180, 3, true, 2); },
    labelOf: function () { return ['CYCLE', 'water cycle']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the water cycle' : 'Tap to look at today\u2019s water cycle';
    },

    /* ---------- in the world ---------- */
    /* a table with a little model of a mountain, a cloud and the sea, painted once */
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
        c.fillStyle = '#4a8ac8'; c.fillRect(4, -18, 17, 4);
        c.fillStyle = '#8ab860'; c.fillRect(-21, -17, 26, 3);
        c.fillStyle = '#8a8070'; c.beginPath(); c.moveTo(-20, -17); c.lineTo(-11, -30); c.lineTo(-2, -17); c.closePath(); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-11, -30); c.lineTo(-14, -26); c.lineTo(-8, -26); c.closePath(); c.fill();
        cloud(c, 9, -31, 0.12, 1);
        c.fillStyle = '#5a9ad8'; for (var i = 0; i < 3; i++) c.fillRect(4 + i * 3, -27 + i, 0.8, 2.4);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('wc-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* which moment is on show: the one running, else the next, else the last one done */
      var M = v.run || (v.stage === 'guess' ? this.nextMoment() : null), t = -1;
      if (!M && v.last) M = momentOf(v.last);
      if (!M) M = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === M.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN;
      drawScene(c, M, ease(f), now, night);
      if (t < 0) {
        /* before: the clouds as they are, and a ring round where to look */
        cloud(c, 180, 104, M.id === 'cloud' ? 0.2 : 0.9, 0.95);
        cloud(c, 450, 120, 0.65, 0.95);
        c.strokeStyle = 'rgba(240,150,30,0.9)'; c.lineWidth = 3;
        if (c.setLineDash) c.setLineDash([8, 6]);
        c.beginPath(); c.arc(M.x, M.y, M.r, 0, TAU); c.stroke();
        if (c.setLineDash) c.setLineDash([]);
      } else drawMoment(c, M, f, now);
      if (t >= 0 && f >= 1) {
        var said = this.got()[M.id], ok = said === M.ans;
        c.fillStyle = 'rgba(255,255,255,0.85)'; c.fillRect(170, 40, 260, 30);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(nameOf(M.ans) + (ok ? '  \u2713' : '  \u2717'), 300, 56, 240);
      }
      /* the three moments along the top, with a tick or a cross once done */
      var G = this.got(), O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 104 + i * 196, done = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === M ? 'rgba(240,176,48,0.75)' : 'rgba(255,255,255,0.85)';
        c.fillRect(tx - 92, 6, 184, 24);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, done ? tx - 10 : tx, 18, done ? 160 : 174);
        if (done) { var ok2 = G[o2.id] === o2.ans; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', tx + 78, 18); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.25)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(WC, {
    key: 'watercycle', pre: 'wc', per: PER_DAY, order: order, qs: QS, facts: GG.WATER_FACTS, next: 'nextMoment',
    right: function (M) { return M.ans; },
    choices: function () { return NAMES.map(function (n) { return { id: n.id, label: n.name }; }); },
    ask: function (n, M) {
      return (n === 1 ? 'Water goes round and round, from the sea and the land up into the sky, and back down again. ' : '') +
        'Moment ' + n + ' of 3: ' + M.ask + ' What is happening to the water?';
    },
    run: 'Watch the water\u2026', more: 'And a question about the water cycle:',
    rest: 'Those were today\u2019s three moments. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three moments for today. You named ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the water cycle: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(WC, { key: 'watercycle', pre: 'wc', hint: 'Near here there is a little model of a mountain, a river and the sea. Where does the water go?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
