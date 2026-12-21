/* Guin's Garden - v1.131: Day and night

   A table with a lamp for the Sun and a globe, seen from above the North
   Pole, with a little flag stuck in it. Each day the flag is in three
   places, one after another, and she says what time of day it is there:
   night, morning, midday or evening. Then the globe spins once right round,
   as the Earth does every 24 hours, and a little window shows the sky from
   the flag: the Sun low in the east, high up, low in the west, or stars.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Why we have day and night": the
     axis is an imaginary straight line through the centre of the Earth
     from the North Pole to the South Pole; day and night are due to the
     Earth rotating on its axis; it is daytime when your part of the Earth
     faces the Sun and night time when it faces away; the Earth takes 24
     hours to rotate on its axis; a torch can be the Sun in a model;
     misconception: that night comes when the Earth faces the Moon or the
     Sun goes behind clouds.
   - Oak, "Why the Sun appears to move across the sky": it is dangerous to
     look directly at the Sun (solar viewing glasses, not sunglasses); the
     Sun looks as if it moves across the sky, but the Sun does not move
     round the Earth, it is the Earth that rotates on its axis; morning or
     evening, the Sun is low in the sky; at midday it is above us; at
     night the Sun cannot be seen; the Sun looks as if it disappears as
     our part of the Earth spins away from it.
   - Oak, KS2 geography, "Day and night": the Sun appears to rise in the
     east and set in the west; seen from above the North Pole, the Earth
     rotates anticlockwise; one full rotation every 24 hours.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.daynight = { days, right (days with all three right),
   best, day, got (that day's answers: puzzle id -> 'night', 'morning',
   'midday' or 'evening'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the nature noticeboard */
  var WAIT = 1785;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var TIMES = [
    { id: 'night', name: 'Night' },
    { id: 'morning', name: 'Morning' },
    { id: 'midday', name: 'Midday' },
    { id: 'evening', name: 'Evening' }
  ];
  /* where the flag is: its angle round the globe, anticlockwise from the side
     facing away from the Sun (the Sun is on the left, at 180) */
  var SAYS = {
    night: 'It is night there. The flag is on the side of the Earth facing away from the Sun, so the Sun cannot be seen.',
    morning: 'It is morning there. Seen from above the North Pole the Earth spins anticlockwise, so the flag is turning into the sunlight, and the Sun is rising, low in the east.',
    midday: 'It is midday there. The flag is facing the Sun, and the Sun is high in the sky.',
    evening: 'It is evening there. The flag is turning away from the Sun, so the Sun is low in the west, setting.'
  };
  var FLAGS = [
    { id: 'n0', at: 0, ans: 'night', col: '#e04848', name: 'The red flag' },
    { id: 'n1', at: 30, ans: 'night', col: '#f0d020', name: 'The yellow flag' },
    { id: 'n2', at: 330, ans: 'night', col: '#3a9ad8', name: 'The blue flag' },
    { id: 'm0', at: 90, ans: 'morning', col: '#f08a20', name: 'The orange flag' },
    { id: 'm1', at: 105, ans: 'morning', col: '#9a5ad8', name: 'The purple flag' },
    { id: 'd0', at: 180, ans: 'midday', col: '#4ab04a', name: 'The green flag' },
    { id: 'd1', at: 165, ans: 'midday', col: '#f080b0', name: 'The pink flag' },
    { id: 'd2', at: 195, ans: 'midday', col: '#ffffff', name: 'The white flag' },
    { id: 'e0', at: 270, ans: 'evening', col: '#b0b8c0', name: 'The grey flag' },
    { id: 'e1', at: 255, ans: 'evening', col: '#a0704a', name: 'The brown flag' }
  ];
  /* the globe turns once right round, then the sky at the flag holds */
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'cause', q: 'What makes day and night?',
      opts: ['The Earth spinning on its axis', 'The Sun going round the Earth', 'The Moon covering the Sun'], right: 0,
      why: 'Day and night happen because the Earth spins, or rotates, on its axis.' },
    { id: 'hours', q: 'How long does the Earth take to spin round once?',
      opts: ['24 hours', '12 hours', '365 days'], right: 0,
      why: 'The Earth takes 24 hours to rotate once on its axis.' },
    { id: 'east', q: 'Where does the Sun rise?',
      opts: ['In the east', 'In the west', 'In the north'], right: 0,
      why: 'The Sun rises in the east and sets in the west.' },
    { id: 'moves', q: 'Why does the Sun seem to move across the sky?',
      opts: ['Because the Earth is turning', 'Because the Sun goes round the Earth', 'Because the wind blows it'], right: 0,
      why: 'The Sun does not really go round the Earth. It looks as if it moves because the Earth is turning.' },
    { id: 'axis', q: 'What is the Earth\u2019s axis?',
      opts: ['An imaginary line from pole to pole', 'A real pole you can see', 'The edge of the Earth'], right: 0,
      why: 'The axis is an imaginary straight line through the middle of the Earth, from the North Pole to the South Pole.' },
    { id: 'look', q: 'Is it safe to look straight at the Sun?',
      opts: ['No, never: it is dangerous', 'Yes, with sunglasses on', 'Yes, at midday'], right: 0,
      why: 'No. It is dangerous to look straight at the Sun, even with sunglasses.' },
    { id: 'spin', q: 'Seen from above the North Pole, which way does the Earth spin?',
      opts: ['Anticlockwise', 'Clockwise', 'It does not spin'], right: 0,
      why: 'Seen from above the North Pole, the Earth spins anticlockwise.' },
    { id: 'dark', q: 'Why is it dark at night?',
      opts: ['Our side of the Earth faces away from the Sun', 'The Sun goes behind the clouds', 'The Moon gets in the way'], right: 0,
      why: 'At night our part of the Earth is facing away from the Sun.' }
  ];

  GG.DAYNIGHT_FACTS = [
    'Day and night happen because the Earth spins, or rotates, on its axis.',
    'The axis is an imaginary straight line through the middle of the Earth, from the North Pole to the South Pole.',
    'It is daytime on the side of the Earth facing the Sun, and night on the side facing away from it.',
    'The Earth takes 24 hours to turn round once.',
    'Seen from above the North Pole, the Earth spins anticlockwise. The Sun rises in the east and sets in the west.',
    'The Sun does not really move across the sky: it only looks that way because the Earth is turning.',
    'Never look straight at the Sun. It is dangerous, even with sunglasses on.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function flagOf(id) { for (var i = 0; i < FLAGS.length; i++) if (FLAGS[i].id === id) return FLAGS[i]; return null; }
  function timeOf(id) { for (var i = 0; i < TIMES.length; i++) if (TIMES[i].id === id) return TIMES[i]; return TIMES[0]; }
  /* today's three, in the day's own order: three different times of day */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('daynight-order', FLAGS.length) : FLAGS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var P = FLAGS[o[i]];
      if (!out.some(function (U) { return U.ans === P.ans; })) out.push(P);
    }
    return out;
  }

  var GX = 290, GY = 214, GR = 128;
  /* the globe from above the North Pole, turned by spin (radians), with the
     flag at its angle; the Sun is on the left, so the left half is lit */
  function drawGlobe(c, P, spin) {
    var i, a = P.at * Math.PI / 180 + spin;
    /* the sea and the land, turning */
    c.save(); c.beginPath(); c.arc(GX, GY, GR, 0, TAU); c.clip();
    c.fillStyle = '#3a86c8'; c.fillRect(GX - GR, GY - GR, GR * 2, GR * 2);
    c.fillStyle = '#5aa64a';
    var LAND = [[40, 0.55, 26, 16], [110, 0.7, 30, 14], [160, 0.42, 20, 22], [215, 0.75, 26, 12], [250, 0.5, 18, 14], [300, 0.68, 28, 18], [340, 0.4, 16, 12]];
    for (i = 0; i < LAND.length; i++) {
      var L = LAND[i], la = L[0] * Math.PI / 180 + spin;
      ell(c, GX + Math.cos(la) * GR * L[1], GY - Math.sin(la) * GR * L[1], L[2], L[3], -la);
    }
    c.fillStyle = '#f4f8fc'; ell(c, GX, GY, 34, 34);
    /* the night half, away from the Sun */
    c.fillStyle = 'rgba(10,16,50,0.62)'; c.fillRect(GX, GY - GR, GR, GR * 2);
    c.restore();
    c.strokeStyle = '#1e4a7a'; c.lineWidth = 3; c.beginPath(); c.arc(GX, GY, GR, 0, TAU); c.stroke();
    c.fillStyle = '#2a2a2a'; ell(c, GX, GY, 4, 4);
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = 'rgba(255,255,255,0.9)'; c.fillRect(GX - 42, GY + 8, 84, 20);
    c.fillStyle = '#2a3a5a'; c.fillText('North Pole', GX, GY + 18);
    /* which way it spins: anticlockwise */
    var A0 = 208 * Math.PI / 180, A1 = 242 * Math.PI / 180, AR = GR + 16;
    c.strokeStyle = '#ffffff'; c.lineWidth = 4;
    c.beginPath(); c.arc(GX, GY, AR, -A0, -A1, true); c.stroke();
    var hx = GX + Math.cos(A1) * AR, hy = GY - Math.sin(A1) * AR, dx = -Math.sin(A1), dy = -Math.cos(A1);
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(hx + dx * 10, hy + dy * 10); c.lineTo(hx - dx * 6 - dy * 9, hy - dy * 6 + dx * 9); c.lineTo(hx - dx * 6 + dy * 9, hy - dy * 6 - dx * 9); c.fill();
    /* the flag, stuck in the edge, pointing out */
    var fx = GX + Math.cos(a) * GR, fy = GY - Math.sin(a) * GR, ox = Math.cos(a), oy = -Math.sin(a);
    c.strokeStyle = '#3a2a1a'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(fx - ox * 6, fy - oy * 6); c.lineTo(fx + ox * 38, fy + oy * 38); c.stroke();
    c.fillStyle = P.col; c.strokeStyle = 'rgba(0,0,0,0.5)'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(fx + ox * 38, fy + oy * 38); c.lineTo(fx + ox * 24 - oy * 22, fy + oy * 24 + ox * 22); c.lineTo(fx + ox * 12, fy + oy * 12); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#f0e0c0'; ell(c, fx + ox * 38, fy + oy * 38, 3.5, 3.5);
  }
  /* the lamp for the Sun, on the left, with its light */
  function drawSun(c) {
    var i;
    c.fillStyle = 'rgba(255,230,120,0.22)';
    c.beginPath(); c.moveTo(70, 160); c.lineTo(GX, GY - GR - 6); c.lineTo(GX, GY + GR + 6); c.lineTo(70, 268); c.fill();
    c.strokeStyle = '#f0b020'; c.lineWidth = 3;
    for (i = 0; i < 12; i++) { var a = i / 12 * TAU; c.beginPath(); c.moveTo(56 + Math.cos(a) * 36, GY + Math.sin(a) * 36); c.lineTo(56 + Math.cos(a) * 48, GY + Math.sin(a) * 48); c.stroke(); }
    c.fillStyle = '#ffd040'; ell(c, 56, GY, 30, 30);
    c.fillStyle = '#ffe890'; ell(c, 50, GY - 6, 14, 14);
    c.fillStyle = '#f8e8b8'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('Sun', 56, GY + 64);
  }
  /* the sky from the flag: east on the left, west on the right */
  function drawSky(c, ans, x, y, w, h, k) {
    c.save(); c.globalAlpha = k;
    c.fillStyle = 'rgba(0,0,0,0.15)'; c.fillRect(x + 4, y + 4, w, h + 26);
    c.fillStyle = '#fffaf0'; c.fillRect(x - 4, y - 4, w + 8, h + 34);
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    var sky = { night: '#1a2048', morning: '#f8c890', midday: '#8ccdf0', evening: '#f0a070' }[ans];
    c.fillStyle = sky; c.fillRect(x, y, w, h);
    if (ans === 'night') { c.fillStyle = '#ffffff'; for (var i = 0; i < 14; i++) ell(c, x + 8 + (i * 37) % (w - 16), y + 8 + (i * 23) % (h - 40), 1.6, 1.6); }
    else {
      var sx = ans === 'morning' ? x + 22 : ans === 'evening' ? x + w - 22 : x + w / 2, sy = ans === 'midday' ? y + 26 : y + h - 34;
      c.fillStyle = '#ffd040'; ell(c, sx, sy, 13, 13);
    }
    c.fillStyle = ans === 'night' ? '#1e3a20' : '#5aa64a'; c.fillRect(x, y + h - 22, w, 22);
    c.restore();
    c.fillStyle = '#3a3a28'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('east', x + 20, y + h + 14); c.fillText('west', x + w - 20, y + h + 14);
    c.fillStyle = '#f8e8b8'; c.font = '800 15px Nunito, sans-serif'; c.fillText('The sky there', x + w / 2, y - 18);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var DN = GG.DayNight = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, daynight: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    FLAGS: FLAGS, TIMES: TIMES, SAYS: SAYS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 58, -1180, 300, 4, true, 2); },
    labelOf: function () { return ['SPIN', 'spinning globe']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the spinning globe' : 'Tap to look at today\u2019s spinning globe';
    },

    /* ---------- in the world ---------- */
    /* a table with a lamp and a little globe on it, painted once */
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
        /* the lamp */
        c.fillStyle = '#6a6a6a'; c.fillRect(-16, -26, 2, 12); c.fillRect(-19, -15, 8, 2);
        c.fillStyle = '#ffd040'; ell(c, -15, -28, 5, 4);
        /* the globe on its stand */
        c.fillStyle = '#8a6440'; c.fillRect(7, -18, 6, 4);
        c.fillStyle = '#3a86c8'; ell(c, 10, -27, 9, 9);
        c.fillStyle = '#5aa64a'; ell(c, 7, -30, 4, 3); ell(c, 13, -23, 3, 2.5);
        c.fillStyle = 'rgba(10,16,50,0.4)'; c.beginPath(); c.arc(10, -27, 9, -Math.PI / 2, Math.PI / 2); c.fill();
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('dn-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      var P = v.run || (v.stage === 'guess' ? this.nextFlag() : null), t = -1;
      if (!P && v.last) P = flagOf(v.last);
      if (!P) P = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === P.id) t = RUN;
      var spin = t < 0 ? 0 : ease(t / (RUN * 0.7)) * TAU;
      /* a dark room, so the lamp's light shows */
      c.fillStyle = '#2a2a3e'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#3a3048'; c.fillRect(0, 330, CW, 70);
      drawSun(c);
      drawGlobe(c, P, spin);
      var G = this.got();
      if (t >= RUN * 0.75) {
        var k = clamp((t - RUN * 0.75) / (RUN * 0.2), 0, 1);
        drawSky(c, P.ans, 462, 70, 124, 150, k);
        if (t >= RUN) {
          var ok = G[P.id] === P.ans;
          c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(434, 286, 160, 32);
          c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
          c.fillText(timeOf(P.ans).name + (ok ? '  \u2713' : '  \u2717'), 514, 302, 150);
        }
      }
      /* the three flags along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === P ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.ans; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.15)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(DN, {
    key: 'daynight', pre: 'dn', per: PER_DAY, order: order, qs: QS, facts: GG.DAYNIGHT_FACTS, next: 'nextFlag',
    right: function (P) { return P.ans; },
    choices: function () { return TIMES.map(function (T) { return { id: T.id, label: T.name, cls: 'half' }; }); },
    ask: function (n, P) {
      return (n === 1 ? 'The lamp is the Sun, and the globe is the Earth, seen from above the North Pole. The arrow shows which way it spins. ' : '') +
        'Flag ' + n + ' of 3: ' + P.ask;
    },
    run: 'The globe spins once right round, as the Earth does every 24 hours\u2026',
    more: 'And a question about day and night:',
    rest: 'Those were today\u2019s three flags. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three flags for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the spinning globe: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  /* each flag's words are the ones for its time of day */
  FLAGS.forEach(function (P) { P.says = SAYS[P.ans]; P.ask = P.name.charAt(0) + P.name.slice(1).toLowerCase() + ' is stuck in the globe. Is it night, morning, midday or evening there?'; });
  GG.tableBase(DN, { key: 'daynight', pre: 'dn', hint: 'Near here there is a table with a lamp for the Sun and a spinning globe. Is it day or night at the flag?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
