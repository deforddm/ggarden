/* Guin's Garden - v1.62: the evergreen trail.

   Three evergreen trees near the house, one pine, one spruce and one fir
   (the nearest of each with room to stand in front), each wear a little
   white tag with a question mark. At a tagged tree she looks at a twig,
   made big, and works out which tree it is with a two-step key, the way a
   scientist would: are the needles in bundles? If not, does a needle roll
   between her fingers? Each tree she names goes on her trail card for good.

   Every line was checked (December 2026):
   - Ohio State University Extension, "Is it a Pine, Spruce, or Fir?": pine
     needles "arranged in bundles of two, three or five", with a papery
     sheath at the base; "Spruces have needles attached individually to the
     branches via short wooden, peg-like structures"; "Spruce needles easily
     roll between one's fingers and have a distinctive square (four-sided)
     shape"; "Spruce needles tend to be stiff and sharply pointed"; "Fir
     needles are soft, flat (two-sided) and cannot be rolled between one's
     fingers"; the fir needle's base looks like "a suction-cup tipped dart";
     firs "lack pegs and thus the branches are not rough after the needles
     are shed"; "Mature pine and spruce cones are pendulant or hang
     downward", "Fir cones on the other hand remain upright", "Fir cones are
     seldom found intact on the ground"
   - Audubon magazine, "Level Up Your Winter Birding By Knowing Your
     Conifers": spruce needles are stiff and spiky, fir needles flat and
     flexible, a "friendly" handful; Red Crossbill among the birds that use
     pines; Dark-eyed Junco among those that eat spruce seeds; Red-breasted
     Nuthatch and Black-capped Chickadee among those that use firs

   Saved as Save.data.evergreens, which an older save does not have yet:
     { found: { pine, spruce, fir }, all, hinted } */
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2;
  var REACH = 52, HINT = 380, PAY = 3, ALL_PAY = 3;
  var CW = 600, CH = 380;
  var KINDS = ['pine', 'spruce', 'fir'];
  var TYPES = { pine: 'pine', spruce: 'blackSpruce', fir: 'subalpineFir' };
  var INFO = {
    pine: { name: 'Pine', tree: 'a pine', found: 'It\u2019s a pine! Pine needles grow in bundles of two, three or five, held together by a papery sheath at the base. Its cones hang down from the branches.' },
    spruce: { name: 'Spruce', tree: 'a black spruce', found: 'It\u2019s a spruce: a black spruce! Its needles grow one at a time on little woody pegs. They are four-sided, so they roll between your fingers, and they are stiff and sharp. Spruce is spiky! Its cones hang down.' },
    fir: { name: 'Fir', tree: 'a subalpine fir', found: 'It\u2019s a fir: a subalpine fir! Its soft, flat needles grow one at a time from a round base like a tiny suction cup, and they will not roll. Fir is friendly! Its cones stand up on the branches.' }
  };

  GG.EVERGREEN_FACTS = [
    'Pine needles grow in bundles of two, three or five, held together by a papery sheath at the base.',
    'Spruce needles grow one at a time on short woody pegs. They are four-sided, so they roll between your fingers, and they are stiff and sharp.',
    'Fir needles are soft and flat and will not roll. Each one grows from a round base, like a tiny suction cup.',
    'Spruce branches feel rough once their needles have fallen, because the little pegs stay behind. Fir branches feel smooth.',
    'Pine and spruce cones hang down from the branches, but fir cones stand upright, so you will hardly ever find a whole fir cone on the ground.',
    'A way to remember: spruce is spiky, and fir is friendly.',
    'Birds use evergreens in winter too: red crossbills visit pines, dark-eyed juncos eat spruce seeds, and red-breasted nuthatches and black-capped chickadees use firs.'
  ];
  GG.EVERGREEN_KEY = 'A list of either-or questions like this is called a key. Scientists use keys to work out what living things are.';

  var EV = GG.Evergreens = {
    v: null, open_: false, _hintT: 0, _bound: false, _trees: undefined, _treesProps: null, _entries: [],

    data: function () {
      var d = GG.Save.data;
      if (!d.evergreens || typeof d.evergreens !== 'object') d.evergreens = {};
      var s = d.evergreens;
      if (!s.found || typeof s.found !== 'object') s.found = {};
      return s;
    },
    peek: function () { var s = GG.Save.data.evergreens; return s && typeof s === 'object' ? s : null; },
    isFound: function (k) { var D = this.peek(); return !!(D && D.found && D.found[k]); },

    /* ---------- the three trees ---------- */
    /* for each kind, the nearest tree of it to the house with room to stand
       in front; worked out once, and again only if the world is built anew */
    trees: function () {
      var W = GG.World;
      if (!W || !W.props || !W.HOUSE) return [];
      if (this._treesProps === W.props && this._trees) return this._trees;
      var H = W.HOUSE, P = W.props, best = {}, bd = {}, i, k;
      var want = {};
      for (k in TYPES) { want[TYPES[k]] = k; bd[k] = Infinity; }
      for (i = 0; i < P.length; i++) {
        var q = P[i], kind = want[q.type];
        if (!kind) continue;
        var d = (q.x - H.x) * (q.x - H.x) + (q.y - H.y) * (q.y - H.y);
        if (d >= bd[kind]) continue;
        if (W.blocked(q.x, q.y + 40, 10) || W.isWater(q.x, q.y + 40)) continue;
        best[kind] = q; bd[kind] = d;
      }
      var out = [];
      KINDS.forEach(function (kd) {
        var t = best[kd];
        if (t) out.push({ kind: kd, x: t.x, y: t.y, r: t.r, t: t, e: { y: t.y + 1, evergreen: null } });
      });
      out.forEach(function (o) { o.e.evergreen = o; });
      this._treesProps = W.props;
      this._trees = out;
      return out;
    },
    near: function (P) {
      var T = this.trees();
      for (var i = 0; i < T.length; i++) {
        var dx = P.x - T[i].x, dy = (P.y - (T[i].y + 34)) * 1.2;
        if (dx * dx + dy * dy < REACH * REACH) return T[i];
      }
      return null;
    },
    at: function (x, y) {
      var T = this.trees();
      for (var i = 0; i < T.length; i++) {
        var o = T[i];
        if (x > o.x - 16 && x < o.x + 16 && y > o.y - 30 && y < o.y + 6) return o;
      }
      return null;
    },
    front: function (o) { return { x: o.x, y: o.y + 40 }; },
    labelOf: function (o) { return ['LOOK', this.isFound(o.kind) ? o.kind : 'which tree?']; },
    promptOf: function (o) { return this.isFound(o.kind) ? 'Tap to look at the ' + o.kind + '\u2019s twig again' : 'Tap to look at this tree\u2019s needles and find out which evergreen it is'; },
    act: function (o) {
      GG.Input.clearTarget();
      this.open(o);
    },
    update: function (dt) {
      if (!GG.World) return;
      var D = this.peek();
      if (D && D.hinted) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var T = this.trees(), P = GG.Player, o = null;
      if (!P) return;
      for (var i = 0; i < T.length && !o; i++) if (Math.abs(P.x - T[i].x) < HINT && Math.abs(P.y - T[i].y) < HINT && Math.hypot(P.x - T[i].x, P.y - T[i].y) < HINT) o = T[i];
      if (!o) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('That evergreen tree has a little tag on it with a question mark. Is it a pine, a spruce or a fir? Go and look at its needles!', 6500);
    },
    /* where the ones still to find are, from the house */
    where: function (o) {
      var W = GG.World, H = W.HOUSE, dx = o.x - H.x, dy = o.y - H.y;
      var a = Math.atan2(-dy, dx), dirs = ['east', 'north-east', 'north', 'north-west', 'west', 'south-west', 'south', 'south-east'];
      var dir = dirs[((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8];
      return dir + ' of your house, in ' + W.placeName(o.x, o.y);
    },

    /* ---------- in the world: the tags ---------- */
    collect: function (list, cam) {
      var T = this.trees();
      if (!cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      for (var i = 0; i < T.length; i++) {
        var o = T[i];
        if (o.x < cam.x - 30 || o.x > cam.x + vw + 30 || o.y < cam.y - 10 || o.y > cam.y + vh + 60) continue;
        list.push(o.e);
      }
    },
    drawEntry: function (c, d, cam) {
      var o = d.evergreen;
      if (!o) return;
      var x = o.x - cam.x, y = o.y - cam.y - 14, got = this.isFound(o.kind);
      c.strokeStyle = '#6d5a3e'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(x, y - 9); c.lineTo(x, y - 6); c.stroke();
      c.fillStyle = 'rgba(30,30,20,0.25)';
      GG.roundRect(c, x - 6, y - 5, 13, 12, 2.5); c.fill();
      c.fillStyle = '#fbfaf4';
      GG.roundRect(c, x - 7, y - 6, 13, 12, 2.5); c.fill();
      c.strokeStyle = '#b9b29c'; c.lineWidth = 0.8; c.stroke();
      if (got) {
        c.strokeStyle = '#3f9a45'; c.lineWidth = 2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x - 4, y); c.lineTo(x - 1.5, y + 2.6); c.lineTo(x + 3, y - 2.6); c.stroke();
      } else {
        c.fillStyle = '#2e6bd1'; c.font = '900 10px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText('?', x - 0.5, y + 0.5);
        c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      }
    },

    /* ---------- the card ---------- */
    open: function (o) {
      this.bind();
      var again = this.isFound(o.kind);
      this.v = { o: o, kind: o.kind, stage: again ? 'told' : 'q1', tries: 0, rolled: false, roll: 0, again: again, pay: 0 };
      this.open_ = true;
      this.fit();
      this.say(again ? INFO[o.kind].found : 'Here is a twig from this tree, made big. Use the key: look closely at the needles. How do they grow?');
      this.render();
      GG.UI.open('screen-evergreen');
      var body = document.querySelector('#screen-evergreen .body');
      if (body) body.scrollTop = 0;
    },
    close: function () { this.open_ = false; this.v = null; if (this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; } },
    say: function (s) { var e = GG.$('ev-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('ev-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), hh = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
      this._dpr = dpr;
    },
    /* step 1 of the key */
    bundles: function (yes) {
      var v = this.v;
      if (!v || v.stage !== 'q1') return;
      var right = yes === (v.kind === 'pine');
      if (!right && v.tries < 1) {
        v.tries++;
        if (GG.Sfx.nope) GG.Sfx.nope(); else if (GG.Sfx.click) GG.Sfx.click();
        this.say('Look again where the needles join the twig. Do several needles come out together from one papery sheath, or does each needle grow on its own?');
        this.render();
        return;
      }
      v.tries = 0;
      if (GG.Sfx.click) GG.Sfx.click();
      if (v.kind === 'pine') { this.found(right); return; }
      v.stage = 'roll';
      this.say((right ? 'Yes, ' : 'They grow ') + 'one at a time, so it is not a pine. Step 2 of the key: tap a needle to roll it between your fingers. Does it roll?');
      this.render();
    },
    /* rolling a needle */
    tap: function (x, y) {
      var v = this.v;
      if (!v || v.stage !== 'roll') return;
      v.rolled = true;
      v.stage = 'q2';
      v.roll = 0;
      this.say(v.kind === 'spruce'
        ? 'It rolls easily between your fingers! It has four sides, like a tiny square stick, and its tip is sharp. So which tree is it?'
        : 'It will not roll: it just flops over, because it is flat and soft. So which tree is it?');
      this.animate();
      this.render();
    },
    animate: function () {
      var self = this, t0 = performance.now();
      if (this._raf) cancelAnimationFrame(this._raf);
      var step = function (now) {
        var v = self.v;
        if (!v || !self.open_ || v.stage === 'q1') { self._raf = 0; return; }
        v.roll = Math.min(1, (now - t0) / 1400);
        self.draw();
        self._raf = v.roll < 1 ? requestAnimationFrame(step) : 0;
      };
      this._raf = requestAnimationFrame(step);
    },
    /* step 2 of the key */
    pick: function (kind) {
      var v = this.v;
      if (!v || v.stage !== 'q2' || (kind !== 'spruce' && kind !== 'fir')) return;
      var right = kind === v.kind;
      if (!right && v.tries < 1) {
        v.tries++;
        if (GG.Sfx.nope) GG.Sfx.nope(); else if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. Look at the key: a needle that rolls and is sharp means spruce; a flat, soft needle that will not roll means fir.');
        this.render();
        return;
      }
      this.found(right);
    },
    found: function (right) {
      var v = this.v, D = this.data(), pay = 0;
      v.stage = 'told';
      if (!D.found[v.kind]) {
        D.found[v.kind] = 1;
        pay = PAY;
        var n = KINDS.filter(function (k) { return D.found[k]; }).length;
        if (n === KINDS.length && !D.all) { D.all = 1; pay += ALL_PAY; }
        GG.Save.data.sparkles += pay;
        if (GG.Sfx.coin) GG.Sfx.coin();
      }
      v.pay = pay;
      GG.Save.save();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      var more = D.all && pay > PAY ? ' That\u2019s all three evergreens on your trail!' : '';
      this.say((right ? '' : 'Here\u2019s the answer. ') + INFO[v.kind].found + more + (pay ? ' \u2726 +' + pay : ''));
      this.render();
    },

    /* ---------- the page ---------- */
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var $ = GG.$, self = this, D = this.peek() || this.data();
      var acts = $('ev-acts');
      if (acts) {
        var key = v.stage === 'q1' ? 'q1' : (v.stage === 'q2' ? 'q2' : '');
        acts.classList.toggle('hidden', !key);
        if (acts._key !== key) {
          acts._key = key;
          acts.innerHTML = '';
          var add = function (label, sub, fn) {
            var b = document.createElement('button');
            b.className = 'btn';
            var t = document.createElement('b'); t.textContent = label;
            b.appendChild(t);
            if (sub) { var s = document.createElement('small'); s.textContent = sub; b.appendChild(s); }
            b.addEventListener('click', fn);
            acts.appendChild(b);
          };
          if (key === 'q1') {
            add('In bundles', 'of 2, 3 or 5', function () { self.bundles(true); });
            add('One at a time', 'each on its own', function () { self.bundles(false); });
          }
          if (key === 'q2') {
            add('Spruce', 'rolls, sharp', function () { self.pick('spruce'); });
            add('Fir', 'flat, will not roll', function () { self.pick('fir'); });
          }
        }
      }
      var rb = $('ev-roll');
      if (rb) rb.classList.toggle('hidden', v.stage !== 'roll');
      var keyEl = $('ev-key');
      if (keyEl) {
        Array.prototype.forEach.call(keyEl.querySelectorAll('li'), function (li, i) {
          li.classList.toggle('on', (i === 0 && v.stage === 'q1') || (i === 1 && (v.stage === 'roll' || v.stage === 'q2')));
        });
      }
      var kn = $('ev-keynote');
      if (kn && !kn.textContent) kn.textContent = GG.EVERGREEN_KEY;
      var trail = $('ev-trail');
      if (trail) {
        trail.innerHTML = '';
        var T = this.trees();
        T.forEach(function (o) {
          var li = document.createElement('li');
          var got = D.found && D.found[o.kind];
          li.textContent = got ? '\u2714 ' + INFO[o.kind].name + ': ' + INFO[o.kind].tree + ', ' + self.where(o) + '.' : '? A tree still to name, ' + self.where(o) + '.';
          if (got) li.className = 'got';
          trail.appendChild(li);
        });
      }
      var fl = $('ev-facts');
      if (fl && !fl.children.length) GG.EVERGREEN_FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
      this.draw();
    },

    /* ---------- drawing the twig ---------- */
    draw: function () {
      var v = this.v, cv = GG.$('ev-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, k = v.kind, i, j;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var g = c.createLinearGradient(0, 0, 0, CH);
      g.addColorStop(0, '#dcebf3'); g.addColorStop(1, '#eef4e6');
      c.fillStyle = g; c.fillRect(0, 0, CW, CH);
      var rnd = GG.mulberry32(k === 'pine' ? 11 : (k === 'spruce' ? 23 : 37));
      /* the twig, from bottom left to the right */
      var x0 = 40, y0 = 300, x1 = 560, y1 = 170;
      var at = function (u) { return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - Math.sin(u * Math.PI) * 30]; };
      c.strokeStyle = '#7b5a3a'; c.lineWidth = 9; c.lineCap = 'round';
      c.beginPath();
      for (i = 0; i <= 20; i++) { var p = at(i / 20); if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }
      c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.18)'; c.lineWidth = 2;
      c.beginPath();
      for (i = 0; i <= 20; i++) { var p2 = at(i / 20); if (i) c.lineTo(p2[0], p2[1] - 2.5); else c.moveTo(p2[0], p2[1] - 2.5); }
      c.stroke();
      /* the cone first, so needles lie over its stalk */
      this.cone(c, k, at);
      if (k === 'pine') {
        /* bundles of long needles, each with its papery sheath */
        for (i = 0; i < 9; i++) {
          var u = 0.08 + i * 0.105, q = at(u), side = i % 2 ? 1 : -1, n = 2 + (i % 2);
          var base = -Math.PI / 2 * side + 0.5 + (rnd() - 0.5) * 0.3;
          for (j = 0; j < n; j++) {
            var a = base + (j - (n - 1) / 2) * 0.16, L = 95 + rnd() * 25;
            c.strokeStyle = j % 2 ? '#3f7a48' : '#4c8a52'; c.lineWidth = 3; c.lineCap = 'round';
            c.beginPath(); c.moveTo(q[0], q[1]);
            c.quadraticCurveTo(q[0] + Math.cos(a) * L * 0.5, q[1] + Math.sin(a) * L * 0.5 - 6, q[0] + Math.cos(a) * L, q[1] + Math.sin(a) * L);
            c.stroke();
          }
          c.fillStyle = '#c9ab7c';
          c.save(); c.translate(q[0], q[1]); c.rotate(base);
          c.fillRect(0, -3.5, 13, 7);
          c.restore();
        }
      } else {
        /* single needles, all along the twig */
        for (i = 0; i < 44; i++) {
          var u2 = 0.04 + i * 0.021, q2 = at(u2), up = i % 2 ? -1 : 1;
          var a2 = (k === 'fir' ? -Math.PI / 2 * up : -Math.PI / 2 * up + (rnd() - 0.5) * 0.9) + 0.45 + (rnd() - 0.5) * 0.25;
          var L2 = k === 'spruce' ? 24 + rnd() * 6 : 30 + rnd() * 6;
          c.save(); c.translate(q2[0], q2[1]); c.rotate(a2);
          if (k === 'spruce') {
            /* stiff, square and sharp, on a little peg */
            c.fillStyle = '#6b5a3e'; c.fillRect(0, -2, 4, 4);
            c.fillStyle = '#3d6b55';
            c.beginPath(); c.moveTo(3, -2); c.lineTo(L2 - 4, -1.6); c.lineTo(L2 + 2, 0); c.lineTo(L2 - 4, 1.6); c.lineTo(3, 2); c.closePath(); c.fill();
            c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 0.8;
            c.beginPath(); c.moveTo(4, 0); c.lineTo(L2 - 2, 0); c.stroke();
          } else {
            /* soft, flat and blunt, from a round base */
            c.fillStyle = '#3e7a4c';
            c.beginPath(); c.moveTo(4, -2.4); c.lineTo(L2 - 3, -2.4); c.arc(L2 - 3, 0, 2.4, -Math.PI / 2, Math.PI / 2); c.lineTo(4, 2.4); c.closePath(); c.fill();
            c.fillStyle = '#5c9a63';
            c.beginPath(); c.arc(3, 0, 3, 0, TAU); c.fill();
          }
          c.restore();
        }
      }
      /* rolling a needle between finger and thumb */
      if (v.rolled && k !== 'pine') this.rolling(c, k, v.roll);
      c.fillStyle = 'rgba(40,50,40,0.55)'; c.font = '800 12px system-ui, sans-serif'; c.textAlign = 'right';
      c.fillText('made big', CW - 14, CH - 14);
      c.textAlign = 'left';
    },
    cone: function (c, k, at) {
      var i;
      c.save();
      if (k === 'fir') {
        /* standing upright on top of the twig */
        var ft = at ? at(0.64) : [372, 190];
        c.translate(ft[0], ft[1] - 3);
        c.fillStyle = '#5c4a6a';
        c.beginPath(); c.ellipse(0, -36, 15, 38, 0, 0, TAU); c.fill();
        c.strokeStyle = 'rgba(255,255,255,0.2)'; c.lineWidth = 1.2;
        for (i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-12, -62 + i * 10); c.quadraticCurveTo(0, -57 + i * 10, 12, -62 + i * 10); c.stroke(); }
      } else {
        /* hanging down below the twig */
        c.translate(k === 'pine' ? 330 : 360, k === 'pine' ? 228 : 222);
        c.strokeStyle = '#6b4e32'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(0, -8); c.lineTo(0, 4); c.stroke();
        var w = k === 'pine' ? 20 : 12, h = k === 'pine' ? 44 : 52;
        c.fillStyle = k === 'pine' ? '#8a5f37' : '#9a7448';
        c.beginPath(); c.ellipse(0, 4 + h / 2, w, h / 2, 0, 0, TAU); c.fill();
        c.strokeStyle = 'rgba(60,40,20,0.45)'; c.lineWidth = 1.2;
        for (i = 0; i < 6; i++) {
          var yy = 10 + i * (h / 6.5);
          c.beginPath(); c.moveTo(-w * 0.85, yy); c.quadraticCurveTo(0, yy + 6, w * 0.85, yy); c.stroke();
        }
      }
      c.restore();
    },
    rolling: function (c, k, t) {
      /* a round inset: the needle's end, between finger and thumb */
      var cx = 120, cy = 96, R = 62;
      c.save();
      c.fillStyle = 'rgba(255,255,255,0.92)';
      c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill();
      c.strokeStyle = '#b9c2b0'; c.lineWidth = 2; c.stroke();
      c.fillStyle = '#e8b796';
      c.beginPath(); c.ellipse(cx, cy - 34, 44, 15, 0, 0, TAU); c.fill();
      c.beginPath(); c.ellipse(cx, cy + 34, 44, 15, 0, 0, TAU); c.fill();
      c.translate(cx, cy);
      if (k === 'spruce') {
        /* a square end, turning over and over */
        c.rotate(t * Math.PI * 3);
        c.fillStyle = '#3d6b55'; c.fillRect(-12, -12, 24, 24);
        c.strokeStyle = '#294a3a'; c.lineWidth = 2; c.strokeRect(-12, -12, 24, 24);
      } else {
        /* a flat end, that only tips over and lies flat */
        c.rotate(Math.min(1, t * 2) * 0.12);
        c.fillStyle = '#3e7a4c'; c.fillRect(-22, -5, 44, 10);
        c.strokeStyle = '#2b5a37'; c.lineWidth = 2; c.strokeRect(-22, -5, 44, 10);
      }
      c.restore();
      c.fillStyle = '#334'; c.font = '800 12px system-ui, sans-serif'; c.textAlign = 'center';
      c.fillText(k === 'spruce' ? 'It rolls!' : 'It won\u2019t roll', cx, cy + R + 16);
      c.textAlign = 'left';
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, $ = GG.$;
      var cv = $('ev-stage');
      if (cv) cv.addEventListener('pointerdown', function () { self.tap(); });
      if ($('ev-roll')) $('ev-roll').addEventListener('click', function () { self.tap(); });
      document.querySelectorAll('[data-close="screen-evergreen"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
