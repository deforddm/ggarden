/* Guin's Garden - v1.146: A day, a month or a year?

   A table with a sky clock: a little dark board with the Sun, the Earth
   and the Moon on it. Each day three happenings show, one at a time, out
   of nine: the Earth spinning once, sunrise to sunrise, night to night,
   the Moon going once round the Earth, full Moon to full Moon, new Moon to
   new Moon, the Earth going once round the Sun, the seasons coming round,
   and the shortest day to the shortest day. She says how long each takes,
   about a day, a month or a year, then watches it happen.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "The movement of the Moon": the
     Moon moves around the Earth, taking approximately 28 days to complete
     its orbit (not exactly: it takes 27.3 days); as the Moon orbits the
     Earth, the same side always faces us; the Moon is a satellite because
     it moves around the Earth; we see it because it reflects the Sun's
     light; the Sun does not orbit the Earth; scientists observe the Moon
     every night for a month.
   - Oak, "The movement of the planets around the Sun": the Sun is the
     centre of the solar system; the planets orbit it in an anticlockwise
     direction; it takes 365 1/4 days, or one year, for Earth to complete
     one orbit; one Earth day is 24 hours; a leap year (every four years)
     adds an extra day to make up for the missing quarter days.
   - NASA Space Place, "What are the Moon's phases?": about 29.5 days from
     one new Moon to the next (as in the Moon diary, moondiary.js).
   - NASA Space Place, "What causes the seasons?": Earth's tilted axis
     causes the seasons, not its distance from the Sun; as Earth orbits the
     Sun, different parts get the most direct light through the year.
   - NASA, "December Solstice Brings Winter, Summer Seasons": the December
     solstice brings the shortest day and longest night of the year for
     places in the Northern Hemisphere (as in sun.js).

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.cycles = { days, right (days with all three right),
   best, day, got (that day's answers: happening id -> 'day', 'month' or
   'year'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the shape tray */
  var WAIT = 2235;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var LONG = [
    { id: 'day', name: 'About a day' },
    { id: 'month', name: 'About a month' },
    { id: 'year', name: 'About a year' }
  ];
  var EVENTS = [
    { id: 'spin', name: 'The Earth spins', right: 'day',
      ask: 'The Earth spins round once on its axis.',
      says: 'About a day! The Earth spins round once every 24 hours, which gives us one day and one night.' },
    { id: 'sunrise', name: 'Sunrise to sunrise', right: 'day',
      ask: 'From one sunrise to the next sunrise.',
      says: 'About a day! As the Earth spins, your home turns back round to face the Sun about every 24 hours.' },
    { id: 'night', name: 'Night to night', right: 'day',
      ask: 'From the middle of one night to the middle of the next night.',
      says: 'About a day! Your side of the Earth turns away from the Sun once every 24 hours.' },
    { id: 'moon', name: 'The Moon goes round', right: 'month',
      ask: 'The Moon travels once round the Earth.',
      says: 'About a month! It takes about 28 days. To be exact, 27.3 days.' },
    { id: 'full', name: 'Full Moon to full', right: 'month',
      ask: 'From one full Moon to the next full Moon.',
      says: 'About a month! The Moon goes round the Earth, and it is about 29 and a half days before it looks full again.' },
    { id: 'new', name: 'New Moon to new', right: 'month',
      ask: 'From one new Moon to the next new Moon.',
      says: 'About a month! It is about 29 and a half days from one new Moon to the next.' },
    { id: 'orbit', name: 'The Earth goes round', right: 'year',
      ask: 'The Earth travels once round the Sun.',
      says: 'About a year! It takes 365 and a quarter days. Every four years, a leap year adds an extra day to make up for the quarters.' },
    { id: 'seasons', name: 'The seasons', right: 'year',
      ask: 'Spring, summer, autumn and winter all come round once.',
      says: 'About a year! The Earth\u2019s tilted axis gives us the seasons, one after another, as the Earth goes once round the Sun.' },
    { id: 'solstice', name: 'The shortest day', right: 'year',
      ask: 'From one shortest day of the year to the next.',
      says: 'About a year! North of the equator, the December solstice brings the shortest day and the longest night, once each time the Earth goes round the Sun.' }
  ];
  var RUN = 3.6, HOLD = 2.4;

  var QS = [
    { id: 'leap', q: 'What is a leap year?',
      opts: ['A year with one extra day added', 'A year when the Earth goes round the Sun twice', 'A year with one day fewer than usual'], right: 0,
      why: 'The Earth takes 365 and a quarter days to go round the Sun, so every four years we add an extra day to make up for the quarters.' },
    { id: 'approx', q: 'Why do scientists say the Moon takes \u201cabout\u201d 28 days to go round the Earth?',
      opts: ['It really takes 27.3 days', 'Nobody has measured it yet', 'It changes a lot from month to month'], right: 0,
      why: 'It is not exactly 28 days. It takes 27.3 days.' },
    { id: 'side', q: 'As the Moon goes round the Earth, which side of it do we see?',
      opts: ['Always the same side', 'Each side of it in turn', 'Only the side facing away'], right: 0,
      why: 'As the Moon orbits the Earth, the same side of it always faces us.' },
    { id: 'satellite', q: 'Why is the Moon called a satellite?',
      opts: ['It moves around the Earth', 'It makes its own light', 'It is made of rock and dust'], right: 0,
      why: 'The Moon is a satellite because it moves around the Earth.' },
    { id: 'nottrue', q: 'Which of these is not true?',
      opts: ['The Sun goes round the Earth', 'The Earth goes round the Sun', 'The Moon goes round the Earth'], right: 0,
      why: 'The Sun does not go round the Earth. The Earth goes round the Sun, and the Moon goes round the Earth.' },
    { id: 'way', q: 'Which way do the planets travel round the Sun?',
      opts: ['Anticlockwise', 'Clockwise', 'Some one way, some the other'], right: 0,
      why: 'The planets all orbit the Sun in an anticlockwise direction.' },
    { id: 'tilt', q: 'What causes the seasons?',
      opts: ['The Earth\u2019s tilted axis', 'The Earth getting nearer the Sun', 'The Moon\u2019s light'], right: 0,
      why: 'The Earth\u2019s tilted axis causes the seasons. It is not how near the Earth is to the Sun: north of the equator, winter comes when the Earth is nearest.' },
    { id: 'watch', q: 'How could you find out how the Moon changes over a month?',
      opts: ['Look each clear night and draw it', 'Look once, at the full Moon', 'Look at the Sun instead'], right: 0,
      why: 'Scientists make observations: looking at the Moon every night for a month shows how it changes.' }
  ];

  GG.CYCLES_FACTS = [
    'The Earth spins round once on its axis every 24 hours. That gives us one day and one night.',
    'The Moon goes round the Earth in about 28 days (27.3 days, to be exact). The same side of the Moon always faces us.',
    'From one new Moon to the next is about 29 and a half days.',
    'The Earth goes round the Sun once every 365 and a quarter days: one year. A leap year every four years adds an extra day to make up for the quarters.',
    'The Earth\u2019s tilted axis causes the seasons, not how near the Earth is to the Sun.',
    'North of the equator, the December solstice brings the shortest day and the longest night of the year.',
    'The Sun is at the centre of the solar system, and the planets all travel round it anticlockwise.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function eventOf(id) { for (var i = 0; i < EVENTS.length; i++) if (EVENTS[i].id === id) return EVENTS[i]; return null; }
  function longOf(id) { for (var i = 0; i < LONG.length; i++) if (LONG[i].id === id) return LONG[i]; return LONG[0]; }
  /* today's three: never all the same length */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('cycles-order', EVENTS.length) : EVENTS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = EVENTS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.right === T.right; })) continue;
      out.push(T);
    }
    return out;
  }

  function stars(c) {
    c.fillStyle = '#141c3a'; c.fillRect(0, 0, CW, CH);
    c.fillStyle = 'rgba(255,255,255,0.55)';
    for (var i = 0; i < 46; i++) ell(c, (i * 131) % 600, 40 + (i * 71) % 350, i % 5 ? 1 : 1.6, i % 5 ? 1 : 1.6);
  }
  function sun(c, x, y, r) {
    var g = c.createRadialGradient(x, y, r * 0.4, x, y, r * 2.2); g.addColorStop(0, 'rgba(255,220,110,0.6)'); g.addColorStop(1, 'rgba(255,220,110,0)');
    c.fillStyle = g; ell(c, x, y, r * 2.2, r * 2.2);
    c.fillStyle = '#ffd23a'; ell(c, x, y, r, r);
  }
  /* the Earth at (x, y), lit from the direction of light (an angle), turned by rot */
  function earth(c, x, y, r, light, rot, pin) {
    c.fillStyle = '#3a7ad8'; ell(c, x, y, r, r);
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    c.fillStyle = '#4fa04a';
    for (var i = 0; i < 4; i++) { var a = rot + i * 1.7; ell(c, x + Math.cos(a) * r * 0.5, y + Math.sin(a * 1.3) * r * 0.45, r * 0.32, r * 0.22, a); }
    /* the night half, away from the light */
    c.fillStyle = 'rgba(10,16,40,0.62)';
    c.beginPath(); c.arc(x, y, r + 1, light + Math.PI / 2, light + Math.PI * 1.5); c.closePath(); c.fill();
    c.restore();
    if (pin) {
      /* her home: a pink dot on the edge, going round as the Earth spins */
      var px = x + Math.cos(rot) * r * 0.86, py = y + Math.sin(rot) * r * 0.86;
      c.fillStyle = '#ff4f8a'; ell(c, px, py, r * 0.12, r * 0.12); c.strokeStyle = '#ffffff'; c.lineWidth = 2; c.beginPath(); c.arc(px, py, r * 0.12, 0, TAU); c.stroke();
    }
  }
  /* the Moon at (x, y), lit from the direction of light */
  function moon(c, x, y, r, light) {
    c.fillStyle = '#d8d8d0'; ell(c, x, y, r, r);
    c.fillStyle = 'rgba(10,16,40,0.7)';
    c.beginPath(); c.arc(x, y, r + 0.5, light + Math.PI / 2, light + Math.PI * 1.5); c.closePath(); c.fill();
  }
  function label(c, text, x, y, col) {
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(text).width + 16;
    x = clamp(x, w / 2 + 4, CW - w / 2 - 4);
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 13, w, 26);
    c.fillStyle = col || '#2a2a50'; c.fillText(text, x, y);
  }
  /* how far round, shown as a ring of 24 hours, 28 days or 12 months */
  function dial(c, f, n, text) {
    var x = 520, y = 330, r = 40, i;
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 8; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
    c.strokeStyle = '#ffd860'; c.beginPath(); c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * f); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 1.5;
    for (i = 0; i < n; i++) { var a = -Math.PI / 2 + i * TAU / n; c.beginPath(); c.moveTo(x + Math.cos(a) * (r - 6), y + Math.sin(a) * (r - 6)); c.lineTo(x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6)); c.stroke(); }
    c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff';
    c.fillText(text, x, y + r + 20);
  }

  /* the Moon's and the Earth's trips are drawn as if from far above */
  function seen(c) {
    c.font = '700 15px Nunito, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(255,255,255,0.75)';
    c.fillText('seen from far above', 12, 382);
  }
  /* each happening at time f (0 to 1); show: it plays */
  function scene(c, T, f, show) {
    var g = show ? ease(f / 0.85) : 0.12, i;
    stars(c);
    if (T.right === 'day') {
      /* the Sun off to the left, the Earth big, spinning once with her home on it */
      sun(c, -20, 210, 70);
      /* her home starts at noon (facing the Sun), at sunrise (the bottom
         edge of the lit half, turning into the light) or in the middle of the night */
      var rot = (T.id === 'sunrise' ? Math.PI / 2 : T.id === 'night' ? 0 : -Math.PI) + g * TAU;
      earth(c, 330, 210, 110, Math.PI, rot, true);
      if (show) dial(c, g, 24, Math.round(g * 24) + ' hours');
      if (T.id === 'sunrise' && show && (g < 0.08 || g > 0.92)) label(c, 'sunrise', 300, 346);
      if (T.id === 'night' && show && (g < 0.08 || g > 0.92)) label(c, 'middle of the night', 470, 150);
    } else if (T.right === 'month') {
      sun(c, -30, 210, 60);
      earth(c, 300, 210, 34, Math.PI, 0.6, false);
      c.strokeStyle = 'rgba(255,255,255,0.3)'; c.lineWidth = 1.5; c.setLineDash([4, 6]); c.beginPath(); c.arc(300, 210, 140, 0, TAU); c.stroke(); c.setLineDash([]);
      /* full Moon on the far side from the Sun, new Moon between */
      var start = T.id === 'new' ? Math.PI : 0, a = start - g * TAU;
      moon(c, 300 + Math.cos(a) * 140, 210 + Math.sin(a) * 140, 18, Math.PI);
      if (T.id === 'full') { c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.fillText('full Moon', 440, 250); }
      if (T.id === 'new') { c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.fillStyle = '#ffffff'; c.fillText('new Moon', 160, 250); }
      /* (the Moon's own trip round is 27.3 days; from one full or new Moon to the next, about 29 and a half) */
      var ND = T.id === 'moon' ? 27.3 : 29.5;
      if (show) dial(c, g, 28, g >= 0.999 ? (T.id === 'moon' ? '27.3 days' : 'about 29\u00bd days') : Math.round(g * ND) + ' days');
      seen(c);
    } else {
      sun(c, 300, 200, 34);
      c.strokeStyle = 'rgba(255,255,255,0.3)'; c.lineWidth = 1.5; c.setLineDash([4, 6]); c.beginPath(); c.ellipse(300, 200, 220, 130, 0, 0, TAU); c.stroke(); c.setLineDash([]);
      /* anticlockwise as drawn here, from the bottom */
      var b = Math.PI / 2 - g * TAU, ex = 300 + Math.cos(b) * 220, ey = 200 + Math.sin(b) * 130;
      earth(c, ex, ey, 20, Math.atan2(200 - ey, 300 - ex), g * 30, false);
      if (T.id === 'seasons') {
        /* each season by its own part of the trip round, just inside it */
        c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff';
        var S = ['winter', 'spring', 'summer', 'autumn'];
        for (i = 0; i < 4; i++) { var sa = Math.PI / 2 - i * Math.PI / 2; c.fillText(S[i], 300 + Math.cos(sa) * 150, 200 + Math.sin(sa) * 84); }
      }
      if (T.id === 'solstice') label(c, 'shortest day', 300, 370);
      if (show) dial(c, g, 12, g >= 0.999 ? '365\u00bc days' : Math.round(g * 365) + ' days');
      seen(c);
    }
    if (!show) { c.fillStyle = '#ffd860'; c.font = '800 54px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', 548, 120); }
  }

  /* ------------------------------------------------------------------ */
  var CY = GG.Cycles = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, cycles: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    EVENTS: EVENTS, LONG: LONG, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 73, 1180, -300, 4, true, 2); },
    labelOf: function () { return ['TIME', 'sky clock']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the sky clock' : 'Tap to look at today\u2019s sky clock';
    },

    /* ---------- in the world ---------- */
    /* a table with a little dark board on it: the Sun, the Earth and the Moon. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 46;
      cv.width = 52 * S; cv.height = 50 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = '#8a6440'; c.fillRect(-15, -38, 30, 24);
        c.fillStyle = '#141c3a'; c.fillRect(-13, -36, 26, 20);
        c.fillStyle = '#ffd23a'; ell(c, -6, -26, 3.5, 3.5);
        c.fillStyle = '#3a7ad8'; ell(c, 5, -26, 2.5, 2.5);
        c.fillStyle = '#d8d8d0'; ell(c, 9, -31, 1.2, 1.2);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('cy-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var T = v.run || (v.stage === 'guess' ? this.nextEvent() : null), t = -1;
      if (!T && v.last) T = eventOf(v.last);
      if (!T) T = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === T.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got();
      c.save(); scene(c, T, f, t >= 0); c.restore();
      if (t >= RUN) {
        var ok = G[T.id] === T.right;
        c.fillStyle = 'rgba(255,255,255,0.94)'; c.fillRect(380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 17px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(longOf(T.right).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      /* the three happenings along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === T ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 10 : ox, 19, dn ? 160 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.right; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(CY, {
    key: 'cycles', pre: 'cy', per: PER_DAY, order: order, qs: QS, facts: GG.CYCLES_FACTS, next: 'nextEvent',
    right: function (T) { return T.right; },
    choices: function () { return LONG.map(function (A) { return { id: A.id, label: A.name }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'The Earth spins, the Moon goes round the Earth, and the Earth goes round the Sun. Each takes its own time. ' : '') +
        'Happening ' + n + ' of 3: ' + T.ask + ' How long does it take?';
    },
    run: 'Watch it go round\u2026', more: 'And a question about the Earth, the Sun and the Moon:',
    rest: 'Those were today\u2019s three happenings. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three happenings for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the sky clock: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(CY, { key: 'cycles', pre: 'cy', hint: 'Near here there is a sky clock. Does each thing take about a day, a month or a year?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
