/* Guin's Garden - v1.120: Louder or quieter?

   A little table with a drum on a stand, a drumstick, and a sound meter on
   a tripod a few steps away, with a bar that rises and falls with the
   volume of each beat. Each day three things are tried, one at a time: the
   meter is carried further away or brought nearer, the drum is hit harder
   or tapped gently, a cardboard box is put over it, or the drumstick is
   swapped for one painted another colour. Before each one she says whether
   the drum will sound louder, quieter or just the same at the meter, then
   watches the rings of sound and the meter's bar.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Louder and quieter sounds":
     "Sounds are made when an object vibrates"; "Large vibrations create
     loud sounds and small vibrations create quiet sounds"; "Volume
     describes how loud or quiet a sound is"; "The volume of a sound can be
     changed"; banging hard on a drum is a loud sound; "Sound travels in
     waves, like ripples in water, in all directions"; you cannot hear
     sounds "In outer space"; sound must travel through a medium to be
     heard.
   - Oak, "Distance from sounds: do and review": "An object that vibrates to
     make a sound is called a sound source"; "The volume of a sound depends
     on the distance from the sound source"; "The greater the distance from
     the sound source, the quieter the sound"; the volume of sounds is
     measured in decibels, with a sound sensor or sound meter; a cardboard
     box makes good sound insulation; a misconception is "that the volume of
     sounds are the same no matter how far away from them you are".

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of seven questions answered (one a day, after the three).
   Saved: Save.data.loudness = { days, right (days with all three right),
   best, day, got (that day's answers: try id -> 'louder', 'quieter' or
   'same'), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the circuit symbols */
  var WAIT = 1485;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  /* the drum, the floor, and how long one beat takes */
  var DX = 110, DY = 232, FLOOR = 330, BEAT = 0.9;

  var GUESSES = [
    { id: 'louder', name: 'Louder' },
    { id: 'quieter', name: 'Quieter' },
    { id: 'same', name: 'Just the same' }
  ];
  /* each try: where the meter stands (m), how hard the drum is hit (h), a
     box over the drum, and the stick's colour, before (0) and after (1) */
  var TRIES = [
    { id: 'away', name: 'Meter further', m0: 260, m1: 500, h0: 1, h1: 1, ans: 'quieter',
      ask: 'The sound meter is going to be carried further away from the drum. The drum is hit just as hard.',
      says: 'Quieter! The greater the distance from the sound source, the quieter the sound.' },
    { id: 'nearer', name: 'Meter nearer', m0: 500, m1: 250, h0: 1, h1: 1, ans: 'louder',
      ask: 'The sound meter is going to be brought nearer to the drum. The drum is hit just as hard.',
      says: 'Louder! Nearer the sound source, the sound is louder.' },
    { id: 'hard', name: 'Hit harder', m0: 380, m1: 380, h0: 0.6, h1: 1.2, ans: 'louder',
      ask: 'The meter stays where it is, and the drum is going to be hit harder.',
      says: 'Louder! Hitting the drum harder makes bigger vibrations, and large vibrations make loud sounds.' },
    { id: 'gentle', name: 'Tapped gently', m0: 380, m1: 380, h0: 1.2, h1: 0.5, ans: 'quieter',
      ask: 'The meter stays where it is, and the drum is going to be tapped gently.',
      says: 'Quieter! A gentle tap makes small vibrations, and small vibrations make quiet sounds.' },
    { id: 'box', name: 'Box over it', m0: 380, m1: 380, h0: 1, h1: 1, box: true, ans: 'quieter',
      ask: 'The meter stays where it is, and a cardboard box is going to be put over the drum. It is hit just as hard.',
      says: 'Quieter! A cardboard box makes good sound insulation: it muffles the sound of the drum inside it.' },
    { id: 'colour', name: 'A red stick', m0: 380, m1: 380, h0: 1, h1: 1, red: true, ans: 'same',
      ask: 'The meter stays where it is, and the drumstick is going to be swapped for one painted red. The drum is hit just as hard.',
      says: 'Just the same! The colour of the stick does not change the vibrations or the distance, so the sound is just as loud.' }
  ];
  /* the answer shows for this long, then the picture holds */
  var RUN = 2.6, HOLD = 2.4;

  var QS = [
    { id: 'source', q: 'What is an object that vibrates to make a sound called?',
      opts: ['A sound source', 'A sound meter', 'An echo'], right: 0,
      why: 'An object that vibrates to make a sound is called a sound source, like the drum.' },
    { id: 'volume', q: 'What does the volume of a sound mean?',
      opts: ['How loud or quiet it is', 'How high or low it is', 'How fast it travels'], right: 0,
      why: 'The volume of a sound is how loud or quiet it is.' },
    { id: 'big', q: 'What do large vibrations make?',
      opts: ['Loud sounds', 'Quiet sounds', 'No sound at all'], right: 0,
      why: 'Large vibrations make loud sounds, and small vibrations make quiet sounds.' },
    { id: 'far', q: 'What happens to a sound as you walk away from it?',
      opts: ['It gets quieter', 'It gets louder', 'It stays just as loud'], right: 0,
      why: 'The greater the distance from the sound source, the quieter the sound.' },
    { id: 'unit', q: 'What are the units for measuring the volume of sounds?',
      opts: ['Decibels', 'Metres', 'Newtons'], right: 0,
      why: 'The volume of sounds is measured in decibels, with a sound meter.' },
    { id: 'space', q: 'Where can you not hear sounds?',
      opts: ['In outer space', 'Under water', 'Through a wall'], right: 0,
      why: 'Sound has to travel through something, like air, water or a solid. Sounds cannot be heard in outer space.' },
    { id: 'insulate', q: 'Which of these makes good sound insulation?',
      opts: ['A cardboard box', 'An open window', 'A metal drum'], right: 0,
      why: 'A cardboard box makes good sound insulation: put over something noisy, it muffles the sound.' }
  ];

  GG.LOUD_FACTS = [
    'Sounds are made when an object vibrates. An object that vibrates to make a sound is called a sound source.',
    'The volume of a sound is how loud or quiet it is.',
    'Large vibrations make loud sounds, and small vibrations make quiet sounds: hit a drum harder and it sounds louder.',
    'The greater the distance from the sound source, the quieter the sound.',
    'Sound travels in waves, like ripples in water, in all directions.',
    'The volume of sounds is measured in decibels, with a sound meter.',
    'A cardboard box makes good sound insulation: it muffles a sound inside it.',
    'Sound has to travel through something, like air, water or a solid. Sounds cannot be heard in outer space.'
  ];

  function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function tryOf(id) { for (var i = 0; i < TRIES.length; i++) if (TRIES[i].id === id) return TRIES[i]; return null; }
  /* today's three, in the day's own order, never all three with the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('loudness-order', TRIES.length) : TRIES.map(function (x, i) { return i; }), out = [], skip = [];
    for (var i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = TRIES[o[i]];
      if (out.length === 2 && out[0].ans === out[1].ans && T.ans === out[0].ans) { skip.push(T); continue; }
      out.push(T);
    }
    for (var j = 0; out.length < PER_DAY && j < skip.length; j++) out.push(skip[j]);
    return out;
  }
  /* how loud it is at the meter, 0 to 1: bigger hits louder, further quieter, the box muffles it */
  function level(h, m, box) { return clamp(h * 170 / (m - DX) * (box ? 0.45 : 1), 0, 1); }
  /* where things stand f of the way through a try */
  function pose(T, f) {
    var e = ease(f);
    return { m: T.m0 + (T.m1 - T.m0) * e, h: T.h0 + (T.h1 - T.h0) * e, box: T.box ? e : 0, red: T.red ? e : 0 };
  }
  function levelOf(P) { return level(P.h, P.m, P.box > 0.5); }

  /* ------------------------------------------------------------------ */
  var LD = GG.Loudness = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, loudness: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    TRIES: TRIES, GUESSES: GUESSES, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, level: level, pose: pose,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 48, 300, -1180, 3, true, 2); },
    labelOf: function () { return ['LISTEN', 'sound meter']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the sound meter' : 'Tap to look at today\u2019s sound meter';
    },

    /* ---------- in the world ---------- */
    /* a table with a drum and a little meter on a tripod, painted once */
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
        c.fillStyle = '#c0392b'; c.fillRect(-18, -26, 16, 12);
        c.fillStyle = '#f4ead8'; ell(c, -10, -26, 8, 2.6);
        c.fillStyle = '#e8c070'; c.fillRect(-11, -27, 1, 1); c.fillRect(-18, -19, 16, 1.2);
        c.strokeStyle = '#6a5030'; c.lineWidth = 0.9; c.beginPath(); c.moveTo(-4, -34); c.lineTo(-9, -28); c.stroke();
        c.strokeStyle = '#555'; c.lineWidth = 0.7; c.beginPath(); c.moveTo(12, -14); c.lineTo(14, -26); c.moveTo(16, -14); c.lineTo(14, -26); c.stroke();
        c.fillStyle = '#3a4a5a'; c.fillRect(10, -36, 8, 11);
        c.fillStyle = '#7ad07a'; c.fillRect(12, -31, 4, 4);
        c.strokeStyle = 'rgba(80,80,120,0.45)'; c.lineWidth = 0.6;
        for (var r = 4; r <= 10; r += 3) { c.beginPath(); c.arc(-10, -28, r, -1.2, -0.2); c.stroke(); }
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('ld-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      c.fillStyle = '#eef0e4'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#c8b090'; c.fillRect(0, FLOOR, CW, CH - FLOOR);
      /* which try is on show: the one running, else the next, else the last one done */
      var T = v.run || (v.stage === 'guess' ? this.nextTry() : null), t = -1;
      if (!T && v.last) T = tryOf(v.last);
      if (!T) T = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === T.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, P = pose(T, f), L = levelOf(P), L0 = levelOf(pose(T, 0));
      /* the beat: the stick comes down once every BEAT seconds */
      var ph = ((now / 1000) % BEAT) / BEAT, hit = ph < 0.12;
      /* rings of sound spreading from the drum, bigger and stronger for harder hits */
      for (i = 0; i < 3; i++) {
        var rp = (ph + i / 3) % 1, rr = 30 + rp * 520, ra = (1 - rp) * 0.55 * clamp(P.h, 0, 1.3) * (P.box > 0.5 ? 0.4 : 1);
        c.strokeStyle = 'rgba(70,110,200,' + ra.toFixed(3) + ')'; c.lineWidth = 2 + 3 * P.h;
        c.beginPath(); c.arc(DX, DY - 30, rr, -1.1, 1.1); c.stroke();
      }
      /* the drum on its stand */
      c.fillStyle = '#6a5040'; c.fillRect(DX - 4, DY + 30, 8, FLOOR - DY - 30); c.fillRect(DX - 30, FLOOR - 6, 60, 6);
      c.fillStyle = '#c0392b'; c.fillRect(DX - 46, DY - 30, 92, 60);
      c.fillStyle = '#e8c070'; c.fillRect(DX - 46, DY - 30, 92, 6); c.fillRect(DX - 46, DY + 24, 92, 6);
      c.strokeStyle = '#e8c070'; c.lineWidth = 2;
      for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(DX - 40 + i * 26, DY - 24); c.lineTo(DX - 27 + i * 26, DY + 24); c.stroke(); }
      c.fillStyle = '#f4ead8'; ell(c, DX, DY - 30, 46, 10 - (hit ? 3 * P.h : 0));
      /* the stick, red once swapped */
      var sa = hit ? 0.15 : -0.5 - 0.35 * P.h;
      c.save(); c.translate(DX + 70, DY - 80); c.rotate(sa);
      c.strokeStyle = P.red > 0.5 ? '#c0392b' : '#b08a5a'; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 0); c.lineTo(-58, 46); c.stroke();
      c.fillStyle = P.red > 0.5 ? '#8a1a1a' : '#8a6440'; ell(c, -60, 48, 7, 7);
      c.restore();
      /* the cardboard box, coming down over the drum */
      if (P.box > 0) {
        var by = DY - 50 - (1 - P.box) * 170;
        c.fillStyle = '#c89a5a'; c.fillRect(DX - 56, by, 112, FLOOR - 6 - by > 0 ? Math.min(140, FLOOR - 6 - by) : 0);
        c.strokeStyle = '#8a6430'; c.lineWidth = 2; c.strokeRect(DX - 56, by, 112, Math.min(140, FLOOR - 6 - by));
        c.beginPath(); c.moveTo(DX - 56, by + 20); c.lineTo(DX + 56, by + 20); c.stroke();
      }
      /* the sound meter on its tripod, with its bar */
      var mx = Math.round(P.m);
      c.strokeStyle = '#555'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(mx - 22, FLOOR); c.lineTo(mx, DY - 10); c.lineTo(mx + 22, FLOOR); c.moveTo(mx, FLOOR); c.lineTo(mx, DY - 10); c.stroke();
      c.fillStyle = '#3a4a5a'; GG.roundRect(c, mx - 30, DY - 130, 60, 120, 8); c.fill();
      c.fillStyle = '#1a2430'; c.fillRect(mx - 18, DY - 118, 36, 96);
      var bh = 92 * L * (hit ? 1 : 0.85), bh0 = 92 * L0;
      c.fillStyle = L > 0.66 ? '#e05a3a' : L > 0.33 ? '#e0b03a' : '#6ac06a'; c.fillRect(mx - 15, DY - 24 - bh, 30, bh);
      if (t >= 0) { c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2; c.setLineDash ? c.setLineDash([4, 3]) : 0; c.beginPath(); c.moveTo(mx - 18, DY - 24 - bh0); c.lineTo(mx + 18, DY - 24 - bh0); c.stroke(); if (c.setLineDash) c.setLineDash([]); }
      c.fillStyle = '#e8eef4'; c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('meter', mx, FLOOR + 22);
      c.fillText('drum', DX, FLOOR + 22);
      /* how far apart they are */
      c.strokeStyle = 'rgba(90,70,50,0.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(DX + 50, FLOOR + 44); c.lineTo(mx - 30, FLOOR + 44); c.stroke();
      c.fillStyle = 'rgba(90,70,50,0.8)'; c.font = '700 15px Nunito, sans-serif'; c.fillText('distance', (DX + 50 + mx - 30) / 2, FLOOR + 58);
      if (t >= 0 && f >= 1) {
        var said = this.got()[T.id], ok = said === T.ans, word = T.ans === 'louder' ? 'It sounded louder' : T.ans === 'quieter' ? 'It sounded quieter' : 'It sounded just the same';
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 18px Nunito, sans-serif';
        c.fillText(word + (ok ? '  \u2713' : '  \u2717'), 300, 54, 400);
        c.fillStyle = '#5a5240'; c.font = '700 15px Nunito, sans-serif'; c.fillText('The dashed line shows the level before.', 300, 76, 400);
      }
      /* the three tries along the top, with a tick or a cross once done */
      var G = this.got(), O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 104 + i * 196, done = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === T ? 'rgba(240,176,48,0.55)' : 'rgba(255,255,255,0.85)';
        c.fillRect(tx - 92, 6, 184, 24);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, done ? tx - 10 : tx, 18, done ? 160 : 174);
        if (done) { var ok2 = G[o2.id] === o2.ans; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', tx + 78, 18); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    }
  };
  GG.pickTable(LD, {
    key: 'loudness', pre: 'ld', per: PER_DAY, order: order, qs: QS, facts: GG.LOUD_FACTS, next: 'nextTry',
    right: function (T) { return T.ans; },
    choices: function () { return GUESSES.map(function (g) { return { id: g.id, label: g.name }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'The drum is hit again and again, and the sound meter shows how loud it is where the meter stands. ' : '') +
        'Try ' + n + ' of 3: ' + T.ask + ' Will it sound louder, quieter, or just the same at the meter?';
    },
    run: 'Listen, and watch the meter\u2026', more: 'And a question about sound:',
    rest: 'Those were today\u2019s three tries. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the sound meter: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(LD, { key: 'loudness', pre: 'ld', hint: 'Near here there is a drum and a sound meter. Will the drum sound louder or quieter?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
