/* Guin's Garden - v1.55: the Moon diary.

   In the night sky (sky.js), a Moon diary button opens a page with the real
   Moon for tonight's real date, worked out the same way the sky works it
   out (the Astronomical Almanac's short series). She picks which of the
   eight phases it is. Each real day goes in her diary, so she can watch it
   wax and wane, and the page says when the next full Moon and new Moon
   are.

   What is true here, and where it was checked (December 2026):
   - NASA Space Place, "What are the Moon's phases?": the Moon does not
     make its own light; the Sun always lights one half of it; about 29.5
     days from one new Moon to the next; the eight phases; waxing means
     getting bigger and waning getting smaller
   - NASA Science, "Moon Phases": "Moonlight" is reflected sunlight; the
     cycle repeats every 29.5 days
   - NASA Science, "Top Moon Questions": everyone sees the same phase;
     seen from the Northern Hemisphere the waning crescent is on the left
     (and so a waxing Moon is lit on the right); the same side always faces
     us; there is no permanent dark side
   - Full Moon 24 December 2026 and new Moon 9 December 2026 (moongiant,
     Star Walk, in UTC): this sum puts them on the evenings of 23 and 8
     December, Pacific time
   The phase is taken at 9 pm Pacific time on the day.

   Saved as Save.data.moon, which an older save does not have yet:
     { days, log: [{ k, e, n }], lastKey, paidKey } */
(function (GG) {
  'use strict';
  /* v1.156.1: drawing helpers shared from util.js (GG.dr) */
  var rect = GG.dr.rect;
  var $ = GG.$;
  var TAU = Math.PI * 2;
  var FIRST_PAY = 3, PAY = 1;
  var PHASES = ['New Moon', 'Waxing crescent Moon', 'First quarter Moon', 'Waxing gibbous Moon',
    'Full Moon', 'Waning gibbous Moon', 'Last quarter Moon', 'Waning crescent Moon'];
  var SHORT = ['New', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full', 'Waning gibbous', 'Last quarter', 'Waning crescent'];
  /* how each phase is drawn on its button: the middle of its range */
  var PIC = [0, 45, 90, 135, 180, 225, 270, 315];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  GG.MOON_FACTS = [
    'The Moon makes no light of its own. Moonlight is really sunlight, bouncing off the Moon.',
    'The Sun always lights up half of the Moon. As the Moon goes round the Earth, we see more or less of that lit half, so its shape seems to change.',
    'From one new Moon to the next takes about 29.5 days.',
    'Waxing means getting bigger, and waning means getting smaller. Here, in the northern half of the world, a waxing Moon is lit on its right side and a waning Moon on its left.',
    'The same side of the Moon always faces us. There is no dark side, though: the far side gets just as much sunlight as the side we see.',
    'Everyone on Earth sees the same phase of the Moon on the same night.'
  ];

  function A() { return GG.Sky && GG.Sky._astro; }
  function ymd(dt) { return { y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate() }; }
  function addDays(D, n) { var t = new Date(Date.UTC(D.y, D.m - 1, D.d + n)); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; }
  function key(D) { return D.y + '-' + D.m + '-' + D.d; }
  function dayName(k) { var p = String(k).split('-'); return p.length === 3 ? (+p[2]) + ' ' + MONTHS[(+p[1]) - 1] : k; }
  /* the Moon's angle from the Sun at 9 pm Pacific on day D: 0 new, 180 full */
  function elongOn(D) {
    var a = A();
    if (!a) return null;
    var ms = Date.UTC(D.y, D.m - 1, D.d, a.pacificOffset(D.y, D.m, D.d)) + 21 * 3600000;
    return a.moonPos(a.julian(ms)).elong;
  }
  function phaseOf(e) {
    var n = A().phaseName(e);
    return PHASES.indexOf(n);
  }
  function lc(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  /* The Moon at elongation e, as seen from the northern half of the world:
     a waxing Moon lit on the right, a waning one on the left. */
  function drawMoon(c, x, y, r, e, plain) {
    var k = Math.cos(e * Math.PI / 180), side = e <= 180 ? 1 : -1;
    c.save();
    c.translate(x, y);
    /* the dark part, just seen */
    c.fillStyle = '#2c3352';
    c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill();
    c.strokeStyle = 'rgba(190,206,255,0.35)'; c.lineWidth = Math.max(1, r * 0.03);
    c.stroke();
    if (k < 0.999) {
      c.save();
      c.scale(side, 1);
      c.beginPath();
      c.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false);
      if (k >= 0) c.ellipse(0, 0, Math.max(0.01, r * k), r, 0, Math.PI / 2, -Math.PI / 2, true);
      else c.ellipse(0, 0, Math.max(0.01, -r * k), r, 0, Math.PI / 2, Math.PI * 1.5, false);
      c.closePath();
      c.fillStyle = '#f4f1e2';
      c.fill();
      if (!plain) {
        c.clip();
        /* a few of the dark "seas", in the same places each time */
        c.scale(side, 1);
        c.fillStyle = 'rgba(150,150,140,0.24)';
        [[-0.25, -0.3, 0.22], [0.18, -0.12, 0.18], [0.05, 0.3, 0.2], [-0.38, 0.15, 0.12], [0.4, 0.25, 0.1]].forEach(function (m) {
          c.beginPath(); c.arc(m[0] * r, m[1] * r, m[2] * r, 0, TAU); c.fill();
        });
      }
      c.restore();
    }
    c.restore();
  }

  var M = GG.MoonDiary = {
    open_: false, v: null, _bound: false,
    drawMoon: drawMoon,
    elongOn: elongOn,

    data: function () {
      var d = GG.Save.data;
      if (!d.moon || typeof d.moon !== 'object') d.moon = {};
      var s = d.moon;
      if (!(s.days >= 0)) s.days = 0;
      if (!Array.isArray(s.log)) s.log = [];
      return s;
    },
    peek: function () { var s = GG.Save.data.moon; return s && typeof s === 'object' ? s : null; },
    /* tonight: { key, D, e, n (0..7), illum } */
    tonight: function (now) {
      if (!A()) return null;
      var D = ymd(now || this._now || new Date()), e = elongOn(D);
      return { key: key(D), D: D, e: e, n: phaseOf(e), illum: (1 - Math.cos(e * Math.PI / 180)) / 2 };
    },
    /* how many days to the next day whose evening phase is n */
    daysTo: function (D, n) {
      for (var i = 1; i <= 32; i++) if (phaseOf(elongOn(addDays(D, i))) === n) return i;
      return null;
    },

    open: function () {
      this.bind();
      var T = this.tonight(), D = this.data();
      if (!T) return;
      var done = D.lastKey === T.key;
      this.v = { T: T, stage: done ? 'done' : 'pick', tries: 0, wrong: {} };
      this.open_ = true;
      var w = $('moon-wrap');
      if (w) w.classList.remove('hidden');
      this.render();
      this.say(done ? 'You have already put tonight\u2019s Moon in your diary. Here it is.' :
        'This is the real Moon for tonight. Which phase is it? Look at how much of it is lit, and which side.');
    },
    close: function () {
      this.open_ = false; this.v = null;
      var w = $('moon-wrap');
      if (w) w.classList.add('hidden');
    },
    isOpen: function () { return !!this.open_; },
    say: function (s) { var e = $('moon-say'); if (e) e.textContent = s; },
    pick: function (n) {
      var v = this.v;
      if (!v || v.stage !== 'pick' || v.wrong[n]) return;
      GG.Sfx.click();
      if (n !== v.T.n) {
        v.tries++;
        v.wrong[n] = true;
        var waxR = v.T.n >= 1 && v.T.n <= 3, waxP = n >= 1 && n <= 3, wanR = v.T.n >= 5, wanP = n >= 5;
        if (v.tries >= 3) { this.finish(false); return; }
        if ((waxR && wanP) || (wanR && waxP)) this.say('Not ' + lc(PHASES[n]) + '. Look at which side is lit. Here, a waxing Moon is lit on the right, and a waning Moon on the left.');
        else this.say('Not ' + lc(PHASES[n]) + '. Look at how much is lit: a thin sliver is a crescent, exactly half is a quarter, and more than half is gibbous.');
        this.render();
        return;
      }
      this.finish(true);
    },
    finish: function (right) {
      var v = this.v, T = v.T, D = this.data(), first = !(D.days > 0), pay = 0;
      v.stage = 'done';
      var row = { k: T.key, e: Math.round(T.e), n: T.n };
      var at = -1;
      for (var i = 0; i < D.log.length; i++) if (D.log[i].k === T.key) at = i;
      if (at >= 0) D.log[at] = row; else D.log.push(row);
      if (D.log.length > 40) D.log.splice(0, D.log.length - 40);
      if (D.lastKey !== T.key) D.days++;
      D.lastKey = T.key;
      if (first) pay = FIRST_PAY;
      else if (D.paidKey !== T.key) pay = PAY;
      D.paidKey = T.key;
      if (pay) GG.Save.data.sparkles += pay;
      GG.Save.save();
      if (pay && GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      this.say((right ? 'Yes! It is a ' + lc(PHASES[T.n]) + '. ' : 'It is a ' + lc(PHASES[T.n]) + '. ') +
        'It is in your Moon diary.' + (pay ? ' \u2726 +' + pay : ''));
      this.render();
    },

    /* ---------- drawing the page ---------- */
    render: function () {
      var v = this.v, self = this;
      if (!this.open_ || !v) return;
      var cv = $('moon-art');
      if (cv) {
        var c = cv.getContext('2d'), W = cv.width, H = cv.height;
        c.setTransform(1, 0, 0, 1, 0, 0);
        var g = c.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W * 0.7);
        g.addColorStop(0, '#1d2a66'); g.addColorStop(1, '#070b24');
        rect(c, g, 0, 0, W, H);
        c.fillStyle = 'rgba(255,255,255,0.7)';
        for (var s = 0; s < 26; s++) { var sx = GG.hash2(s, 1, 6101) * W, sy = GG.hash2(s, 2, 6101) * H; c.fillRect(sx, sy, 1.6, 1.6); }
        drawMoon(c, W / 2, H / 2, W * 0.34, v.T.e, false);
        if (v.stage === 'done') {
          c.fillStyle = '#fff6cf'; c.font = '800 15px system-ui, sans-serif'; c.textAlign = 'center';
          c.fillText(Math.round(v.T.illum * 100) + '% lit', W / 2, H - 12);
          c.textAlign = 'left';
        }
      }
      var picks = $('moon-picks');
      if (picks) {
        picks.innerHTML = '';
        picks.classList.toggle('hidden', v.stage !== 'pick');
        PHASES.forEach(function (name, n) {
          var b = GG.el('button', 'moon-pick' + (v.wrong[n] ? ' wrong' : ''));
          if (v.wrong[n]) b.disabled = true;
          var ic = document.createElement('canvas'); ic.width = 72; ic.height = 72;
          var ctx = ic.getContext('2d');
          drawMoon(ctx, 36, 36, 28, PIC[n], true);
          b.appendChild(ic);
          b.appendChild(GG.el('span', 'moon-pname', SHORT[n]));
          b.addEventListener('click', function () { self.pick(n); });
          picks.appendChild(b);
        });
      }
      var sum = $('moon-sum');
      if (sum) {
        sum.classList.toggle('hidden', v.stage !== 'done');
        if (v.stage === 'done') this.fillSum(sum, v.T);
      }
      var lg = $('moon-log');
      if (lg) {
        lg.classList.toggle('hidden', v.stage !== 'done');
        if (v.stage === 'done') this.drawLog(lg.getContext('2d'), lg.width, lg.height);
      }
      var fl = $('moon-facts');
      if (fl && !fl.children.length) GG.MOON_FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
    },
    fillSum: function (box, T) {
      box.innerHTML = '';
      box.appendChild(GG.el('div', 'moon-big', 'Tonight, ' + dayName(T.key) + ': a ' + lc(PHASES[T.n]) + ', ' + Math.round(T.illum * 100) + '% lit.'));
      var full = T.n === 4 ? 0 : this.daysTo(T.D, 4), nw = T.n === 0 ? 0 : this.daysTo(T.D, 0);
      if (T.n === 4) box.appendChild(GG.el('div', '', 'It is full tonight! The whole of the side facing us is lit up by the Sun.'));
      else if (T.n === 0) box.appendChild(GG.el('div', '', 'A new Moon is too close to the Sun in the sky to see. Its lit side is facing away from us.'));
      if (full) box.appendChild(GG.el('div', '', 'The next full Moon is in about ' + full + (full === 1 ? ' day.' : ' days.')));
      if (nw) box.appendChild(GG.el('div', '', 'The next new Moon is in about ' + nw + (nw === 1 ? ' day.' : ' days.')));
      var D = this.peek() || this.data();
      box.appendChild(GG.el('div', '', 'Moons in your diary: ' + D.days + '.'));
    },
    /* the diary: one little Moon for each day, the newest on the right */
    drawLog: function (c, W, H) {
      var D = this.peek() || this.data(), L = D.log.slice(-10);
      c.setTransform(1, 0, 0, 1, 0, 0);
      rect(c, '#0d1440', 0, 0, W, H);
      c.fillStyle = '#fff6cf'; c.font = '800 14px system-ui, sans-serif'; c.textAlign = 'left';
      c.fillText('My Moon diary', 12, 20);
      var step = (W - 20) / 10;
      L.forEach(function (r, i) {
        var x = 10 + step * (i + 0.5), y = H / 2 + 6;
        drawMoon(c, x, y, Math.min(22, step * 0.38), r.e, true);
        var p = String(r.k).split('-');
        c.fillStyle = '#b9c8f5'; c.font = '700 11px system-ui, sans-serif'; c.textAlign = 'center';
        c.fillText((+p[2]) + '/' + (+p[1]), x, H - 8);
      });
      c.textAlign = 'left';
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      var btn = $('sky-moon');
      if (btn) btn.addEventListener('click', function () { GG.Sfx.click(); self.open(); });
      var x = $('moon-close'), ok = $('moon-ok'), w = $('moon-wrap'), sc = $('sky-close');
      if (x) x.addEventListener('click', function () { GG.Sfx.click(); self.close(); });
      if (ok) ok.addEventListener('click', function () { GG.Sfx.click(); self.close(); });
      if (w) w.addEventListener('click', function (e) { if (e.target === w) self.close(); });
      if (sc) sc.addEventListener('click', function () { self.close(); });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
