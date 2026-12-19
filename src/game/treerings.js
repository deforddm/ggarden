/* Guin's Garden - v1.57: counting tree rings.

   Out in the woods are old tree stumps. Stand beside one and COUNT the
   rings: the card shows the top of the stump, and below it a strip from the
   middle (the pith) out to the bark, made big, like the thin core that
   tree-ring scientists take with a borer. She taps each dark line on the
   strip to number it, and when she says she has them all, the count is the
   tree's age in years. Then she finds a hard year: one of the very thin
   rings, when the tree hardly grew. Every stump has its own rings, worked
   out from where it stands, so each one is a new puzzle.

   What is true here, and where it was checked (December 2026):
   - NOAA Ocean Service, "Discover Your World: Tree Detective": "Each ring
     corresponds to one year of growth"; "Most trees only grow during part of
     the year"; "earlywood" appears light, with thin-walled cells, and
     "latewood" dark, with thick-walled cells; "If the rings are wide, then
     conditions were probably favorable for tree growth. Narrow rings ... may
     indicate drought, disease, or other conditions not favorable to
     growth"; counting rings "isn't that simple": there "may be "extra" rings
     in some parts of the tree, or missing rings in other parts", so
     dendrochronologists use "crossdating", matching ring patterns from
     several trees to find the exact year of each ring
   - US National Park Service, Great Basin National Park, "The Prometheus
     Story": Prometheus "contained 4,862 growth rings"; in 2012 "another
     bristlecone in the same area, proved to be 5,065 years old"

   Saved as Save.data.rings, which an older save does not have yet:
     { done: { 'x,y': n }, count, oldest, payKey, paid, hinted } */
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2;
  var REACH = 30, HINT = 300, GSZ = 200;   // GSZ: the world's collision squares (world.js GS)
  var FIRST_PAY = 2, PAY = 1, DAY_MAX = 3;
  /* the card: the stump's top at (DX, DY), radius DR; the strip below */
  var CW = 600, CH = 430, DX = 300, DY = 150, DR = 128;
  var SX0 = 34, SX1 = 552, SY = 322, SH = 64, BARK = 22;
  var EARLY = ['#ecca94', '#e6c38b', '#efd09c'], LATE = '#a8713e', BARK_C = '#5a3a20';

  GG.RING_FACTS = [
    'Each ring on a stump is one year of growing. Most trees only grow during part of the year.',
    'Each ring has a light part and a dark part. The light earlywood is made of cells with thin walls, and the dark latewood of cells with thick walls.',
    'Wide rings mean the tree probably had a good year for growing. A narrow ring can mean a drought, a disease or another hard year.',
    'Counting rings is not quite as simple as it sounds: one part of a tree can have an extra ring, or be missing one. So tree-ring scientists, called dendrochronologists, match up the ring patterns of many trees to find the exact year of each ring.',
    'A Great Basin bristlecone pine called Prometheus had 4,862 growth rings. In 2012, another bristlecone in the same area was found to be 5,065 years old!'
  ];

  function ord(n) {
    var s = ['th', 'st', 'nd', 'rd'], v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }
  function andList(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
  function keyOf(p) { return Math.round(p.x) + ',' + Math.round(p.y); }

  var TR = GG.Rings = {
    list: [], _props: null, v: null, open_: false, _hintT: 0, tapped: null, _bound: false,

    data: function () {
      var d = GG.Save.data;
      if (!d.rings || typeof d.rings !== 'object') d.rings = {};
      var s = d.rings;
      if (!s.done || typeof s.done !== 'object') s.done = {};
      if (!(s.count >= 0)) s.count = 0;
      if (!(s.oldest >= 0)) s.oldest = 0;
      return s;
    },
    peek: function () { var s = GG.Save.data.rings; return s && typeof s === 'object' ? s : null; },

    /* ---------- the stumps ---------- */
    ensure: function () {
      var W = GG.World;
      if (!W || !W.props || this._props === W.props) return;
      this._props = W.props;
      var out = this.list = [];
      for (var i = 0; i < W.props.length; i++) if (W.props[i].type === 'stump') out.push(W.props[i]);
    },
    /* the rings of one stump, the same every time: how many, how wide, and
       which were hard years */
    pattern: function (p) {
      var x = Math.round(p.x), y = Math.round(p.y), h = GG.hash2;
      var n = 9 + Math.floor(h(x, y, 7131) * 8);   // 9 to 16 rings
      var w = [], i;
      for (i = 0; i < n; i++) w.push((i < 3 ? 1.25 : 0.85) + h(x + i * 7, y - i * 3, 7132) * 0.5);
      var hard = [], tries = 0, want = n >= 13 ? 3 : 2;
      while (hard.length < want && tries < 40) {
        var k = 2 + Math.floor(h(x + tries * 13, y + tries * 5, 7133) * (n - 3));
        tries++;
        if (k < 1 || k > n - 2 || hard.indexOf(k) >= 0 || hard.indexOf(k - 1) >= 0 || hard.indexOf(k + 1) >= 0) continue;
        hard.push(k);
      }
      hard.sort(function (a, b) { return a - b; });
      hard.forEach(function (k) { w[k] = 0.42; });
      var tot = 0, f = [];
      for (i = 0; i < n; i++) { tot += w[i]; f.push(tot); }
      for (i = 0; i < n; i++) f[i] /= tot;
      /* the pith a little off the middle, and the stump not quite round */
      var a = h(x, y, 7134) * TAU, off = 0.05 + h(x, y, 7135) * 0.07, ph = h(x, y, 7136) * TAU, ph2 = h(x, y, 7137) * TAU;
      return { key: x + ',' + y, n: n, w: w, f: f, hard: hard, ox: Math.cos(a) * off, oy: Math.sin(a) * off, ph: ph, ph2: ph2 };
    },
    centre: function (p) { return { x: p.x, y: p.y - p.r * 0.5 }; },
    near: function (P) {
      this.ensure();
      var best = null, bd = 1e9;
      for (var i = 0; i < this.list.length; i++) {
        var p = this.list[i], dx = P.x - p.x;
        if (dx > 80 || dx < -80) continue;
        var c = this.centre(p), dy = (P.y - c.y) * 1.25;
        if (dy > 80 || dy < -80) continue;
        var d = Math.sqrt(dx * dx + dy * dy) - p.r * 0.8;
        if (d < REACH && d < bd) { bd = d; best = p; }
      }
      return best;
    },
    at: function (x, y) {
      this.ensure();
      for (var i = 0; i < this.list.length; i++) {
        var p = this.list[i], dx = (x - p.x) / (p.r * 0.8 + 4), dy = (y - (p.y - p.r * 0.55)) / (p.r * 0.6 + 6);
        if (dx * dx + dy * dy < 1) return p;
      }
      return null;
    },
    /* where to stand: beside it, the side she is on first */
    front: function (p, P) {
      var W = GG.World, side = p.r * 0.8 + 16;
      var tries = (P && P.x < p.x) ? [[-side, 4], [side, 4]] : [[side, 4], [-side, 4]];
      tries.push([0, p.r * 0.5 + 14]);
      for (var i = 0; i < tries.length; i++) {
        var x = p.x + tries[i][0], y = p.y + tries[i][1];
        if (!W.blocked(x, y, 8) && !W.isWater(x, y)) return { x: x, y: y };
      }
      return { x: p.x + side, y: p.y + 4 };
    },
    labelOf: function () { return ['COUNT', 'the rings']; },
    promptOf: function (p) {
      var D = this.peek();
      return D && D.done[keyOf(p)] ? 'Tap to look at this stump\u2019s rings again' : 'Tap to count the rings on this old tree stump';
    },
    act: function (p) {
      GG.Input.clearTarget();
      this.tapped = null;
      this.open(p);
    },
    update: function (dt) {
      if (!GG.World) return;
      var D = this.peek();
      if (D && (D.hinted || D.count > 0)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var P = GG.Player;
      if (!P || (GG.Time.isDark && GG.Time.isDark())) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      /* only the stumps in the collision squares round her */
      var W = GG.World, gx = Math.floor(P.x / GSZ), gy = Math.floor(P.y / GSZ), found = false;
      for (var a = -2; a <= 2 && !found; a++) {
        for (var b = -2; b <= 2 && !found; b++) {
          var L = W.solidCell ? W.solidCell(gx + a, gy + b) : null;
          if (!L) continue;
          for (var i = 0; i < L.length; i++) {
            if (L[i].type === 'stump' && Math.hypot(L[i].x - P.x, L[i].y - P.y) < HINT) { found = true; break; }
          }
        }
      }
      if (!found) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Old tree stumps have rings, and every ring is one year. Stand by a stump and count its rings to find out how old the tree was!', 6500);
    },

    /* ---------- the card ---------- */
    open: function (p) {
      this.bind();
      var R = this.pattern(p), D = this.data(), done = D.done[R.key] > 0;
      this.v = { p: p, R: R, stage: done ? 'done' : 'count', marks: {}, tries: 0, htries: 0, hardPick: -1 };
      if (done) for (var i = 0; i < R.n; i++) this.v.marks[i] = 1;
      this.open_ = true;
      this.fit();
      this.say(done ? 'You counted this stump\u2019s rings before. Here they are.' :
        'Below the stump is a strip from the middle out to the bark, made big. Tap each dark line on the strip to count the rings, starting from the middle.');
      this.render();
      GG.UI.open('screen-rings');
      var body = document.querySelector('#screen-rings .body');
      if (body) body.scrollTop = 0;
    },
    close: function () { this.open_ = false; this.v = null; },
    say: function (s) { var e = GG.$('tr-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('tr-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), h = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      this._dpr = dpr;
    },
    /* the strip: where ring k's dark line ends, and which ring a point is in */
    lineX: function (R, k) { return SX0 + R.f[k] * (SX1 - SX0); },
    ringAt: function (R, x) {
      if (x < SX0 || x > SX1 + 2) return -1;
      for (var k = 0; k < R.n; k++) if (x <= this.lineX(R, k) + 1) return k;
      return R.n - 1;
    },
    /* the dark line nearest to x */
    lineNear: function (R, x) {
      var best = -1, bd = 1e9;
      for (var k = 0; k < R.n; k++) {
        var d = Math.abs(this.lineX(R, k) - x);
        if (d < bd) { bd = d; best = k; }
      }
      return bd < 30 ? best : -1;
    },
    count: function () { var n = 0, m = this.v.marks; for (var k in m) if (m[k]) n++; return n; },
    tap: function (x, y) {
      var v = this.v;
      if (!v) return;
      if (y < SY - 34 || y > SY + SH + 20) return;
      if (v.stage === 'count') {
        var k = this.lineNear(v.R, x);
        if (k < 0) return;
        GG.Sfx.click();
        if (v.marks[k]) delete v.marks[k]; else v.marks[k] = 1;
        this.render();
      } else if (v.stage === 'hard') {
        var r = this.ringAt(v.R, x);
        if (r < 0) return;
        this.pickHard(r);
      }
    },
    check: function () {
      var v = this.v;
      if (!v || v.stage !== 'count') return;
      GG.Sfx.click();
      var n = this.count(), R = v.R;
      if (n === R.n) {
        v.stage = 'hard';
        this.say('Yes! ' + R.n + ' rings, so the tree grew for about ' + R.n + ' years. Wide rings were good years for growing. Now find a hard year: tap a very thin ring.');
        this.render();
        return;
      }
      v.tries++;
      if (v.tries < 3) {
        this.say('You have numbered ' + n + (n === 1 ? ' line' : ' lines') + '. Look again: ' + (n < R.n ? 'some dark lines have no number yet. The thin rings are easy to miss.' : 'every dark line needs just one number.'));
        return;
      }
      for (var k = 0; k < R.n; k++) v.marks[k] = 1;
      v.stage = 'hard';
      this.say('Here they all are: ' + R.n + ' rings, so the tree grew for about ' + R.n + ' years. Now find a hard year: tap a very thin ring.');
      this.render();
    },
    pickHard: function (r) {
      var v = this.v, R = v.R;
      GG.Sfx.click();
      if (R.hard.indexOf(r) >= 0) { v.hardPick = r; this.finish(true); return; }
      v.htries++;
      if (v.htries < 2) { this.say('The ' + ord(r + 1) + ' ring is quite wide, so that was a good year for growing. Look for a ring that is extra thin.'); return; }
      v.hardPick = R.hard[0];
      this.finish(false);
    },
    finish: function (right) {
      var v = this.v, R = v.R, D = this.data(), pay = 0, first = !(D.count > 0);
      v.stage = 'done';
      if (!D.done[R.key]) {
        D.done[R.key] = R.n;
        D.count++;
        var today = GG.Sun && GG.Sun.dayKey ? GG.Sun.dayKey() : new Date().toDateString();
        if (D.payKey !== today) { D.payKey = today; D.paid = 0; }
        /* up to DAY_MAX stumps a real day earn sparkles, the first ever two */
        if ((D.paid || 0) < DAY_MAX) { pay = first ? FIRST_PAY : PAY; D.paid = (D.paid || 0) + 1; }
      }
      if (R.n > D.oldest) D.oldest = R.n;
      if (pay) { GG.Save.data.sparkles += pay; if (GG.Sfx.coin) GG.Sfx.coin(); }
      GG.Save.save();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      var yr = ord(v.hardPick + 1);
      this.say((right ? 'Yes! In its ' + yr + ' year the tree hardly grew.' : 'The ' + yr + ' ring is one of the very thin ones: that year the tree hardly grew.') +
        ' It may have been a drought, or another hard year.' + (pay ? ' \u2726 +' + pay : ''));
      this.render();
    },

    /* ---------- the page ---------- */
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var R = v.R, D = this.peek() || this.data();
      var cb = GG.$('tr-countbar');
      if (cb) cb.classList.toggle('hidden', v.stage !== 'count');
      var cn = GG.$('tr-count');
      if (cn) cn.textContent = 'Counted: ' + this.count();
      var sum = GG.$('tr-sum');
      if (sum) {
        sum.classList.toggle('hidden', v.stage !== 'done');
        if (v.stage === 'done') {
          var hy = R.hard.map(function (k) { return ord(k + 1); });
          sum.innerHTML = '';
          sum.appendChild(GG.el('div', 'tr-big', 'This stump has ' + R.n + ' rings, so the tree was about ' + R.n + ' years old when it stopped growing.'));
          sum.appendChild(GG.el('div', '', 'Its ' + andList(hy) + ' years were hard ones, with very thin rings.'));
        }
      }
      var nb = GG.$('tr-note');
      if (nb) nb.textContent = D.count ? 'Stumps counted: ' + D.count + '. The oldest tree so far was about ' + D.oldest + ' years old.' : '';
      var fl = GG.$('tr-facts');
      if (fl && !fl.children.length) GG.RING_FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
      this.draw();
    },

    /* ---------- drawing ---------- */
    shape: function (R, a) { return 1 + 0.035 * Math.sin(3 * a + R.ph) + 0.022 * Math.sin(5 * a + R.ph2); },
    /* one closed outline at fraction f of the way out (its own centre
       slides from the pith out to the middle of the stump) */
    ringPath: function (c, R, f, scale) {
      var cx = DX + R.ox * DR * (1 - f), cy = DY + R.oy * DR * (1 - f);
      c.beginPath();
      for (var i = 0; i <= 72; i++) {
        var a = i / 72 * TAU, r = f * DR * scale * this.shape(R, a);
        if (i === 0) c.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        else c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      }
      c.closePath();
    },
    draw: function () {
      var v = this.v, cv = GG.$('tr-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), R = v.R, dpr = this._dpr || 1, k;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* the forest floor */
      c.fillStyle = '#6f9a4a'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(40,70,20,0.25)';
      for (k = 0; k < 40; k++) {
        var lx = (k * 137) % CW, ly = (k * 89) % 270;
        c.beginPath(); c.ellipse(lx, ly, 10, 4, k, 0, TAU); c.fill();
      }
      /* the stump's top: bark, then each ring from the outside in */
      this.ringPath(c, R, 1.1, 1);
      c.fillStyle = BARK_C; c.fill();
      for (k = R.n - 1; k >= 0; k--) {
        var f0 = k ? R.f[k - 1] : 0, f1 = R.f[k], lw = Math.min((f1 - f0) * 0.32, 0.03);
        this.ringPath(c, R, f1, 1);
        c.fillStyle = v.stage === 'hard' || v.stage === 'done' ? (R.hard.indexOf(k) >= 0 && v.stage === 'done' ? '#7a4a24' : LATE) : LATE;
        c.fill();
        this.ringPath(c, R, f1 - lw, 1);
        c.fillStyle = EARLY[k % 3]; c.fill();
      }
      c.fillStyle = '#7a4a24';
      c.beginPath(); c.arc(DX + R.ox * DR, DY + R.oy * DR, 3.5, 0, TAU); c.fill();
      /* two cracks from the middle, as old stumps have */
      c.strokeStyle = 'rgba(70,40,20,0.55)'; c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(DX + R.ox * DR, DY + R.oy * DR); c.lineTo(DX + Math.cos(R.ph + 2) * DR * 0.55, DY + Math.sin(R.ph + 2) * DR * 0.55);
      c.moveTo(DX + R.ox * DR, DY + R.oy * DR); c.lineTo(DX + Math.cos(R.ph + 4.2) * DR * 0.4, DY + Math.sin(R.ph + 4.2) * DR * 0.4);
      c.stroke();
      /* where the strip comes from: the middle out to the bark, to the right */
      var px = DX + R.ox * DR, py = DY + R.oy * DR, ex = DX + DR * 1.1 * this.shape(R, 0) + 2;
      c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 2; c.setLineDash([5, 4]);
      c.strokeRect(px - 2, py - 7, ex - px + 4, 14);
      c.setLineDash([]);
      /* a pointer down to the strip */
      c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(ex, py + 8); c.quadraticCurveTo(ex + 20, (py + SY) / 2, SX1 + BARK / 2, SY - 26); c.stroke();
      /* the strip, made big */
      c.fillStyle = 'rgba(0,0,0,0.2)'; c.fillRect(SX0 - 6, SY - 4, SX1 - SX0 + BARK + 12, SH + 8);
      for (k = 0; k < R.n; k++) {
        var x0 = k ? this.lineX(R, k - 1) : SX0, x1 = this.lineX(R, k), lwp = Math.max(3, Math.min((x1 - x0) * 0.3, 10));
        c.fillStyle = EARLY[k % 3]; c.fillRect(x0, SY, x1 - x0, SH);
        c.fillStyle = LATE; c.fillRect(x1 - lwp, SY, lwp, SH);
        if (v.stage === 'done' && R.hard.indexOf(k) >= 0) {
          c.strokeStyle = '#d23a32'; c.lineWidth = 2; c.strokeRect(x0 + 1, SY + 1, x1 - x0 - 2, SH - 2);
        }
      }
      c.fillStyle = BARK_C; c.fillRect(SX1, SY - 3, BARK, SH + 6);
      c.fillStyle = '#7a4a24'; c.fillRect(SX0 - 2, SY, 3, SH);
      c.font = '800 12px system-ui, sans-serif'; c.textBaseline = 'alphabetic';
      c.fillStyle = 'rgba(255,255,255,0.92)'; c.textAlign = 'left'; c.fillText('middle', SX0 - 4, SY + SH + 18);
      c.textAlign = 'right'; c.fillText('bark', SX1 + BARK, SY + SH + 18);
      /* her numbers on the dark lines, counting from the middle */
      var num = 0;
      c.textAlign = 'center';
      for (k = 0; k < R.n; k++) {
        if (!v.marks[k]) continue;
        num++;
        var mx = this.lineX(R, k) - 2, my = SY - 14 - (num % 2) * 12;
        c.strokeStyle = '#fff'; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(mx, my + 7); c.lineTo(mx, SY); c.stroke();
        c.fillStyle = '#2e6bd1'; c.beginPath(); c.arc(mx, my, 8.5, 0, TAU); c.fill();
        c.fillStyle = '#fff'; c.font = '900 10px system-ui, sans-serif'; c.fillText(String(num), mx, my + 3.5);
      }
      if (v.hardPick >= 0 && v.stage === 'done') {
        var hx = (this.lineX(R, v.hardPick) + (v.hardPick ? this.lineX(R, v.hardPick - 1) : SX0)) / 2;
        c.fillStyle = '#d23a32'; c.font = '900 13px system-ui, sans-serif';
        c.fillText('hard year', Math.max(SX0 + 30, Math.min(SX1 - 20, hx)), SY + SH + 18);
      }
      c.textAlign = 'left';
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, $ = GG.$;
      if ($('tr-done')) $('tr-done').addEventListener('click', function () { self.check(); });
      if ($('tr-clear')) $('tr-clear').addEventListener('click', function () {
        if (!self.v || self.v.stage !== 'count') return;
        GG.Sfx.click(); self.v.marks = {}; self.render();
      });
      var cv = $('tr-stage');
      if (cv) cv.addEventListener('pointerdown', function (e) {
        var r = cv.getBoundingClientRect();
        if (!r.width) return;
        self.tap((e.clientX - r.left) * CW / r.width, (e.clientY - r.top) * CH / r.height);
      });
      document.querySelectorAll('[data-close="screen-rings"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
