/* Guin's Garden - v1.61: the lichen stone.

   Up on the tundra, north of the house, the big boulder nearest to home
   (one of the erratics the ice left behind, already speckled with map
   lichen) has a hand lens lying at its foot. Each real day the lens shows a
   new patch of six lichens on the stone and the ground at its foot, and she
   sorts each one by its shape: crusty, leafy or shrubby. Then she finds out
   what the lichens say about the air: lots of leafy and shrubby ones mean
   the air is very clean.

   Every line was checked (December 2026):
   - National Park Service lesson plan, "Lichens": crustose "Crust-like;
     growing tight against the substrate", "like paint that is closely
     attached to the surface everywhere"; foliose "Leaf-like; with flat
     sheets of tissue not tightly bound", "like a leaf that is only attached
     at one point"; fruticose "shrubby; free-standing branching tubes", "look
     like a bush or a beard"; "lots of leafy and shrubby lichens in an area
     mean that the air is very clean"; crusty lichens can survive in poor air,
     but no leafy and shrubby lichens does not by itself mean bad air;
     lichens "provide forage, shelter, and building materials for elk, deer,
     birds, and insects", and some insects look like lichens to hide
   - Air Pollution Information System (UK), "Air pollution impact on
     lichens": "The most sensitive lichens are shrubby and leafy while the
     most tolerant lichens are crustose lichens"
   - USDA Forest Service, "Lichens": lichens are "composite life-forms";
     "The majority of the lichen thallus (body) consists of a fungus", with
     "either a green algae or blue green bacterium"; lichens on trees "absorb
     the bulk of their nutrients from the air" and "have no roots"
   - NIEHS Kids' Pages: a lichen is "a partnership between a fungus and one
     or more algae or cyanobacteria"; "sensitive to pollution"
   - National Park Service, Rocky Mountain, "Lichens": "some species only
     adding a few millimeters of growth in a single year", "large individual
     lichens can be hundreds or even thousands of years old"; "producing an
     acid that breaks down rocks and helps form soil"; "the algae provide the
     food"
   - Utah State University Herbarium, "Lichens": reindeer herders "harvest
     lichens as winter food for their reindeer"

   Saved as Save.data.lichens, which an older save does not have yet:
     { n, k, forms: { crusty, leafy, shrubby }, clean, hinted } */
(function (GG) {
  'use strict';
  /* v1.156.1: drawing helpers shared from util.js (GG.dr) */
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect;
  var TAU = Math.PI * 2;
  var REACH = 50, HINT = 380, FIRST_PAY = 2, PAY = 1, COUNT = 6;
  var CW = 600, CH = 380, GROUND = 286;
  var FORMS = {
    crusty: { name: 'Crusty', tip: 'flat like paint', say: 'Crusty: it lies flat like paint, stuck down all over, with no edges to lift.' },
    leafy: { name: 'Leafy', tip: 'flat lobes, like leaves', say: 'Leafy: flat, rounded lobes like little leaves, held on in the middle with their edges lifting up.' },
    shrubby: { name: 'Shrubby', tip: 'a tiny bush or beard', say: 'Shrubby: it stands up in little branches, like a tiny bush or a beard.' }
  };
  var ORDER = ['crusty', 'leafy', 'shrubby'];
  var COLS = {
    crusty: ['#cfc843', '#e2913a', '#d9d7c7', '#b9c07a'],
    leafy: ['#a8ba8c', '#c2c65e', '#e39d3e', '#9fb7a6'],
    shrubby: ['#cdd6b8', '#e0e4d0', '#b6c79a']
  };
  /* places on the stone, and on the ground at its foot */
  var STONE = [[110, 112], [250, 92], [398, 118], [522, 150], [168, 214], [326, 206], [470, 238]];
  var SOIL = [[92, 326], [228, 334], [372, 328], [516, 334]];

  GG.LICHEN_FACTS = [
    'A lichen is not one living thing but a partnership: a fungus living together with tiny green algae or blue-green bacteria. Most of its body is the fungus, and the algae make the food.',
    'Lichens have no roots. Lichens on trees take most of what they need straight from the air, so dirty air can harm them.',
    'Crusty lichens lie flat like paint. Leafy lichens are like little leaves held on at one point. Shrubby lichens look like a tiny bush or a beard.',
    'Lots of leafy and shrubby lichens mean the air is very clean. Crusty lichens can live even where the air is not so clean.',
    'Some lichens grow only a few millimetres in a whole year, so a big one can be hundreds of years old.',
    'Lichens on rocks make an acid that slowly breaks the rock down and helps to make soil.',
    'In the far north, people who herd reindeer gather lichens as winter food for them.',
    'Lichens give food, shelter and nest material to deer, elk, birds and insects, and some insects hide by looking just like lichen.'
  ];
  GG.LICHEN_LOOK = 'In real life, look at lichens as closely as you like, with a hand lens if you have one, but leave them where they grow: they take years to grow back.';

  function today() { return GG.Sun && GG.Sun.dayKey ? GG.Sun.dayKey() : new Date().toDateString(); }
  function keyNum(k) {
    var h = 0;
    for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) | 0;
    return h;
  }

  var LI = GG.Lichens = {
    v: null, open_: false, _hintT: 0, _entry: { y: 0, lichens: true }, _bound: false, _spot: undefined, _spotProps: null,

    data: function () {
      var d = GG.Save.data;
      if (!d.lichens || typeof d.lichens !== 'object') d.lichens = {};
      var s = d.lichens;
      if (!(s.n >= 0)) s.n = 0;
      if (!(s.clean >= 0)) s.clean = 0;
      if (!s.forms || typeof s.forms !== 'object') s.forms = {};
      return s;
    },
    peek: function () { var s = GG.Save.data.lichens; return s && typeof s === 'object' ? s : null; },
    doneToday: function () { var D = this.peek(); return !!(D && D.k === today()); },

    /* ---------- where it is ---------- */
    /* the big boulder nearest to the house with room to stand in front of
       it; worked out once, and again only if the world is built anew */
    spot: function () {
      var W = GG.World;
      if (!W || !W.props || !W.HOUSE) return null;
      if (this._spotProps === W.props && this._spot !== undefined) return this._spot;
      var H = W.HOUSE, P = W.props, best = null, bd = Infinity;
      for (var i = 0; i < P.length; i++) {
        var q = P[i];
        if (q.type !== 'erratic') continue;
        var d = (q.x - H.x) * (q.x - H.x) + (q.y - H.y) * (q.y - H.y);
        if (d >= bd) continue;
        if (W.blocked(q.x, q.y + 30, 10) || W.isWater(q.x, q.y + 30)) continue;
        best = q; bd = d;
      }
      this._spotProps = W.props;
      this._spot = best ? { x: best.x, y: best.y, r: best.r } : null;
      return this._spot;
    },
    near: function (P) {
      var s = this.spot();
      if (!s) return null;
      var dx = P.x - s.x, dy = (P.y - (s.y + 22)) * 1.2;
      return dx * dx + dy * dy < REACH * REACH ? s : null;
    },
    at: function (x, y) {
      var s = this.spot();
      return s && x > s.x - s.r - 4 && x < s.x + s.r + 22 && y > s.y - s.r * 1.1 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 30 }; },
    labelOf: function () { return ['LOOK', 'lichens']; },
    promptOf: function () { return 'Tap to look at the lichens on the boulder through the hand lens'; },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      var D = this.peek();
      if (D && (D.hinted || D.n > 0)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.spot(), P = GG.Player;
      if (!s || !P || Math.abs(P.x - s.x) > HINT || Math.abs(P.y - s.y) > HINT || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('That big boulder is covered in lichens, and someone has left a hand lens beside it. Go and have a close look!', 6000);
    },

    /* ---------- in the world ---------- */
    collect: function (list, cam) {
      var s = this.spot();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 60 || s.x > cam.x + vw + 60 || s.y < cam.y - 20 || s.y > cam.y + vh + 40) return;
      this._entry.y = s.y + 3;
      list.push(this._entry);
    },
    /* the hand lens lying at the boulder's foot */
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = s.x - cam.x + s.r * 0.95, y = s.y - cam.y + 2;
      c.fillStyle = 'rgba(30,30,20,0.2)';
      c.beginPath(); c.ellipse(x + 3, y + 2, 11, 3, 0, 0, TAU); c.fill();
      c.strokeStyle = '#7a4f2a'; c.lineWidth = 3; c.lineCap = 'round';
      pen(c, x + 4, y - 1); c.lineTo(x + 13, y + 1); c.stroke();
      c.fillStyle = 'rgba(190,225,240,0.85)';
      c.beginPath(); c.ellipse(x - 3, y - 2, 6, 4, -0.15, 0, TAU); c.fill();
      c.strokeStyle = '#3d3a36'; c.lineWidth = 1.6;
      c.beginPath(); c.ellipse(x - 3, y - 2, 6, 4, -0.15, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.9)';
      c.beginPath(); c.ellipse(x - 5, y - 3.5, 1.8, 1, -0.4, 0, TAU); c.fill();
      if (!this.doneToday()) {
        /* a little glint, so it can be seen from a way off */
        var g = 0.5 + 0.5 * Math.sin((GG.Time && GG.Time.minutes || 0) * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,255,255,' + (0.35 + g * 0.5).toFixed(2) + ')';
        pen(c, x - 3, y - 12); c.lineTo(x - 1.8, y - 8.5); c.lineTo(x - 3, y - 5); c.lineTo(x - 4.2, y - 8.5); shut(c);
      }
    },

    /* ---------- today's patch ---------- */
    make: function (k) {
      var h = GG.hash2, s1 = keyNum(String(k)) & 0xffff, s2 = Math.floor(h(s1, 5, 7701) * 65536), i;
      /* most days the air up here is clean, so there are plenty of leafy
         and shrubby ones; on some days the patch is mostly crusty */
      var clean = h(s2, 1, 7702) < 0.75, forms = [];
      if (clean) {
        var sh = 1 + Math.floor(h(s2, 2, 7703) * 2), lf = Math.max(1, 3 - sh + Math.floor(h(s2, 3, 7704) * 2));
        for (i = 0; i < sh; i++) forms.push('shrubby');
        for (i = 0; i < lf; i++) forms.push('leafy');
      } else {
        var few = Math.floor(h(s2, 4, 7705) * 3);
        for (i = 0; i < few; i++) forms.push(h(s2, 20 + i, 7706) < 0.5 ? 'leafy' : 'shrubby');
      }
      while (forms.length < COUNT) forms.push('crusty');
      /* places: shrubby ones on the ground first, crusty ones on the stone */
      var stone = STONE.map(function (p, j) { return { x: p[0], y: p[1], r: h(s2, j, 7707) }; }).sort(function (a, b) { return a.r - b.r; });
      var soil = SOIL.map(function (p, j) { return { x: p[0], y: p[1], r: h(s2, j, 7708) }; }).sort(function (a, b) { return a.r - b.r; });
      var L = [];
      forms.forEach(function (f, j) {
        var at = null;
        if (f === 'shrubby') at = soil.shift() || stone.shift();
        else if (f === 'crusty') at = stone.shift() || soil.shift();
        else at = (h(s2, j, 7709) < 0.3 ? soil.shift() : null) || stone.shift() || soil.shift();
        var cols = COLS[f];
        L.push({
          form: f, x: at.x + (h(s2, j, 7710) - 0.5) * 26, y: at.y + (h(s2, j, 7711) - 0.5) * 14,
          r: (f === 'shrubby' ? 24 : 30) + h(s2, j, 7712) * 12, col: cols[Math.floor(h(s2, j, 7713) * cols.length) % cols.length],
          seed: h(s2, j, 7714), a: (h(s2, j, 7715) - 0.5) * 1.2
        });
      });
      /* numbered from left to right, the stone first, then the ground */
      L.sort(function (a, b) {
        var ga = a.y > GROUND - 20 ? 1 : 0, gb = b.y > GROUND - 20 ? 1 : 0;
        return ga - gb || a.x - b.x;
      });
      var ls = 0;
      L.forEach(function (l) { if (l.form !== 'crusty') ls++; });
      return { list: L, ls: ls, clean: ls >= 3, specks: s2 };
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      var k = today(), P = this.make(k);
      this.v = { k: k, P: P, stage: 'sort', cur: 0, tries: 0, answers: [], right: 0 };
      this.open_ = true;
      this.fit();
      this.say('Here is the boulder through the hand lens, made big. Lichen 1 is in the yellow ring. What shape is it: crusty, leafy or shrubby?');
      this.render();
      GG.UI.open('screen-lichen');
      var body = document.querySelector('#screen-lichen .body');
      if (body) body.scrollTop = 0;
    },
    close: function () { this.open_ = false; this.v = null; },
    say: function (s) { var e = GG.$('lc-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('lc-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), hh = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
      this._dpr = dpr;
    },
    pick: function (form) {
      var v = this.v;
      if (!v || v.stage !== 'sort' || !FORMS[form]) return;
      var L = v.P.list[v.cur], truth = L.form, right = form === truth;
      if (!right && v.tries < 1) {
        v.tries++;
        if (GG.Sfx.nope) GG.Sfx.nope(); else if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. Look again at lichen ' + (v.cur + 1) + ': is it flat like paint, made of little leaf-like lobes, or standing up like a tiny bush?');
        this.render();
        return;
      }
      if (right && v.tries === 0) v.right++;
      v.tries = 0;
      v.answers[v.cur] = truth;
      v.stage = 'told';
      if (GG.Sfx.click) GG.Sfx.click();
      this.say((right ? 'Yes! ' : 'This one was ') + FORMS[truth].say);
      this.render();
    },
    next: function () {
      var v = this.v;
      if (!v || v.stage !== 'told') return;
      v.cur++;
      if (v.cur < v.P.list.length) { v.stage = 'sort'; this.say('Lichen ' + (v.cur + 1) + ': crusty, leafy or shrubby?'); this.render(); return; }
      this.finish();
    },
    finish: function () {
      var v = this.v, D = this.data(), pay = 0;
      v.stage = 'done';
      if (D.k !== v.k) {
        pay = D.n > 0 ? PAY : FIRST_PAY;
        D.k = v.k; D.n++;
        if (v.P.clean) D.clean++;
        v.P.list.forEach(function (l) { D.forms[l.form] = (D.forms[l.form] || 0) + 1; });
        GG.Save.data.sparkles += pay;
        if (GG.Sfx.coin) GG.Sfx.coin();
      }
      GG.Save.save();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      var c = this.counts(v.P.list);
      var tally = c.crusty + ' crusty, ' + c.leafy + ' leafy and ' + c.shrubby + ' shrubby. ';
      var air = v.P.clean
        ? 'Lots of leafy and shrubby lichens: a sign that the air up here is very clean!'
        : 'Mostly crusty lichens today. Crusty lichens can grow even where the air is not so clean, but not finding many leafy or shrubby ones does not prove on its own that the air is dirty.';
      this.say('All sorted: ' + tally + air + ' Come back tomorrow to look at another patch.' + (pay ? ' \u2726 +' + pay : ''));
      this.render();
    },
    counts: function (list) {
      var c = { crusty: 0, leafy: 0, shrubby: 0 };
      list.forEach(function (l) { c[l.form]++; });
      return c;
    },

    /* ---------- the page ---------- */
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var $ = GG.$, self = this, D = this.peek() || this.data();
      var prog = $('lc-prog');
      if (prog) prog.textContent = v.stage === 'done' ? 'All 6 sorted' : 'Lichen ' + Math.min(v.cur + 1, v.P.list.length) + ' of ' + v.P.list.length;
      var acts = $('lc-acts');
      if (acts) {
        var on = v.stage === 'sort' || v.stage === 'told';
        acts.classList.toggle('hidden', !on);
        if (!acts.children.length) ORDER.forEach(function (f) {
          var b = document.createElement('button');
          b.className = 'btn';
          b.setAttribute('data-f', f);
          var t = document.createElement('b'); t.textContent = FORMS[f].name;
          var s = document.createElement('small'); s.textContent = FORMS[f].tip;
          b.appendChild(t); b.appendChild(s);
          b.addEventListener('click', function () { self.pick(f); });
          acts.appendChild(b);
        });
        if (on) Array.prototype.forEach.call(acts.children, function (b) {
          b.disabled = v.stage !== 'sort';
          b.classList.toggle('right', v.stage === 'told' && b.getAttribute('data-f') === v.P.list[v.cur].form);
        });
      }
      var nx = $('lc-next');
      if (nx) {
        nx.classList.toggle('hidden', v.stage !== 'told');
        nx.textContent = v.cur + 1 < v.P.list.length ? 'Next lichen' : 'Finish';
      }
      var note = $('lc-note');
      if (note) {
        var F = D.forms || {};
        note.textContent = D.n ? 'Patches looked at: ' + D.n + '. Lichens sorted: ' + (F.crusty || 0) + ' crusty, ' + (F.leafy || 0) + ' leafy and ' + (F.shrubby || 0) + ' shrubby.' : '';
      }
      var lk = $('lc-look');
      if (lk && !lk.textContent) lk.textContent = GG.LICHEN_LOOK;
      var fl = $('lc-facts');
      if (fl && !fl.children.length) GG.LICHEN_FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
      this.draw();
    },

    /* ---------- drawing the lichens ---------- */
    lichen: function (c, l) {
      var rnd = GG.mulberry32(Math.floor(l.seed * 99991) + 7), i, n, r = l.r;
      c.save();
      c.translate(l.x, l.y); c.rotate(l.a);
      if (l.form === 'crusty') {
        /* a flat, wavy-edged patch, with little dark fruiting dots */
        n = 14;
        c.fillStyle = l.col;
        c.beginPath();
        for (i = 0; i < n; i++) {
          var a = i / n * TAU, rr = r * (0.72 + rnd() * 0.3);
          var px = Math.cos(a) * rr, py = Math.sin(a) * rr * 0.72;
          if (i) c.lineTo(px, py); else c.moveTo(px, py);
        }
        shut(c);
        c.strokeStyle = 'rgba(30,30,25,0.55)'; c.lineWidth = 1.4; c.stroke();
        c.fillStyle = 'rgba(40,35,30,0.55)';
        for (i = 0; i < 9; i++) {
          c.beginPath(); c.arc((rnd() - 0.5) * r * 1.1, (rnd() - 0.5) * r * 0.75, 1.6 + rnd() * 1.8, 0, TAU); c.fill();
        }
        /* a few cracks, as in a dried-out crust */
        c.strokeStyle = 'rgba(30,30,25,0.35)'; c.lineWidth = 1;
        c.beginPath();
        for (i = 0; i < 4; i++) {
          var x0 = (rnd() - 0.5) * r, y0 = (rnd() - 0.5) * r * 0.6;
          c.moveTo(x0, y0); c.lineTo(x0 + (rnd() - 0.5) * r * 0.5, y0 + (rnd() - 0.5) * r * 0.4);
        }
        c.stroke();
      } else if (l.form === 'leafy') {
        /* rounded lobes growing out from the middle, their edges lifting */
        n = 10;
        for (var pass = 0; pass < 2; pass++) {
          for (i = 0; i < n; i++) {
            var la = i / n * TAU + rnd() * 0.4, lr = r * (0.5 + rnd() * 0.42);
            var cx = Math.cos(la) * lr * 0.68, cy = Math.sin(la) * lr * 0.52;
            if (pass === 0) {
              c.fillStyle = 'rgba(25,25,20,0.32)';
              c.beginPath(); c.ellipse(cx + 2, cy + 3, lr * 0.52, lr * 0.36, la, 0, TAU); c.fill();
            } else {
              c.fillStyle = l.col;
              c.beginPath(); c.ellipse(cx, cy, lr * 0.52, lr * 0.36, la, 0, TAU); c.fill();
              c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 1.6;
              c.beginPath(); c.ellipse(cx, cy, lr * 0.52, lr * 0.36, la, -0.9, 0.9); c.stroke();
              c.strokeStyle = 'rgba(40,45,30,0.35)'; c.lineWidth = 1;
              c.beginPath(); c.ellipse(cx, cy, lr * 0.52, lr * 0.36, la, 0, TAU); c.stroke();
            }
          }
          rnd = GG.mulberry32(Math.floor(l.seed * 99991) + 7);
        }
        c.fillStyle = 'rgba(60,70,40,0.35)';
        c.beginPath(); c.ellipse(0, 0, r * 0.18, r * 0.13, 0, 0, TAU); c.fill();
      } else {
        /* little branches standing up from one foot, forking near the tips */
        c.rotate(-l.a);
        c.fillStyle = 'rgba(25,25,20,0.3)';
        c.beginPath(); c.ellipse(0, 3, r * 0.75, r * 0.2, 0, 0, TAU); c.fill();
        c.lineCap = 'round';
        n = 7;
        for (var pass2 = 0; pass2 < 2; pass2++) {
          c.strokeStyle = pass2 ? l.col : 'rgba(70,80,60,0.55)';
          c.lineWidth = pass2 ? 3.2 : 5;
          c.beginPath();
          for (i = 0; i < n; i++) {
            var ba = -Math.PI / 2 + (i - (n - 1) / 2) * 0.24 + (rnd() - 0.5) * 0.15, bl = r * (0.75 + rnd() * 0.45);
            var bx = Math.cos(ba) * bl * 0.8, by = Math.sin(ba) * bl;
            c.moveTo((i - (n - 1) / 2) * 3, 2);
            c.quadraticCurveTo(bx * 0.4, by * 0.5, bx, by);
            for (var f = -1; f <= 1; f += 2) {
              c.moveTo(bx, by);
              c.lineTo(bx + f * r * 0.16 + Math.cos(ba) * r * 0.1, by - r * 0.2);
            }
          }
          c.stroke();
          rnd = GG.mulberry32(Math.floor(l.seed * 99991) + 7);
        }
      }
      c.restore();
    },
    draw: function () {
      var v = this.v, cv = GG.$('lc-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, P = v.P, i;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* the grey stone, speckled, and the mossy ground at its foot */
      var g = c.createLinearGradient(0, 0, 0, GROUND);
      g.addColorStop(0, '#9c958b'); g.addColorStop(1, '#7d766c');
      rect(c, g, 0, 0, CW, CH);
      var rnd = GG.mulberry32(P.specks + 3);
      for (i = 0; i < 140; i++) {
        c.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.13)' : 'rgba(30,28,25,0.14)';
        c.beginPath(); c.arc(rnd() * CW, rnd() * GROUND, 1 + rnd() * 2.6, 0, TAU); c.fill();
      }
      c.fillStyle = '#5f6b3e';
      pen(c, 0, GROUND + 6);
      for (i = 0; i <= 12; i++) c.lineTo(i * 50, GROUND + (i % 2 ? -4 : 8) + rnd() * 6);
      c.lineTo(CW, CH); c.lineTo(0, CH); shut(c);
      c.strokeStyle = '#7c8a4c'; c.lineWidth = 2; c.lineCap = 'round';
      c.beginPath();
      for (i = 0; i < 46; i++) {
        var gx = rnd() * CW, gy = GROUND + 18 + rnd() * (CH - GROUND - 22);
        c.moveTo(gx, gy); c.lineTo(gx + (rnd() - 0.5) * 6, gy - 6 - rnd() * 8);
      }
      c.stroke();
      for (i = 0; i < P.list.length; i++) this.lichen(c, P.list[i]);
      /* the numbers, and a ring round the one she is on */
      c.font = '900 13px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < P.list.length; i++) {
        var l = P.list[i];
        if ((v.stage === 'sort' || v.stage === 'told') && i === v.cur) {
          c.strokeStyle = '#f2b72e'; c.lineWidth = 4;
          c.beginPath(); c.ellipse(l.x, l.y - (l.form === 'shrubby' ? l.r * 0.45 : 0), l.r + 14, l.r * 0.8 + 12, 0, 0, TAU); c.stroke();
        }
        var nx = l.x - l.r - 6, ny = l.y - l.r * 0.7 - 6;
        if (nx < 14) nx = 14;
        if (ny < 14) ny = 14;
        c.fillStyle = '#2e6bd1'; c.beginPath(); c.arc(nx, ny, 11, 0, TAU); c.fill();
        c.fillStyle = '#fff'; c.fillText(String(i + 1), nx, ny + 0.5);
        var ans = v.answers[i];
        if (ans && (i < v.cur || v.stage === 'told' || v.stage === 'done')) {
          var lab = FORMS[ans].name;
          c.font = '800 12px system-ui, sans-serif';
          var tw = c.measureText(lab).width + 14, ly = Math.min(CH - 14, l.y + l.r * 0.75 + 14);
          c.fillStyle = 'rgba(30,40,60,0.82)'; GG.roundRect(c, l.x - tw / 2, ly - 10, tw, 20, 9); c.fill();
          c.fillStyle = '#fff'; c.fillText(lab, l.x, ly + 0.5);
          c.font = '900 13px system-ui, sans-serif';
        }
      }
      c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      c.fillStyle = 'rgba(255,255,255,0.75)'; c.font = '800 12px system-ui, sans-serif'; c.textAlign = 'right';
      c.fillText('made big', CW - 14, 22);
      c.textAlign = 'left';
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, $ = GG.$;
      if ($('lc-next')) $('lc-next').addEventListener('click', function () { self.next(); });
      document.querySelectorAll('[data-close="screen-lichen"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
