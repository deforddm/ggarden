/* Guin's Garden - v1.64: the gall detective.

   From October to March, a clump of old goldenrod stalks stands in the
   meadow not far from the cottage, with round brown galls on them. Each gall
   was the home of a goldenrod gall fly larva, and each one has a story.
   Every real day there are five galls to look at. For each one she looks at
   the outside first and works out what happened: is it still sealed, or did
   a woodpecker chisel in, or a chickadee tear its way in? Then she cuts it
   open to see: the fly larva waiting for spring, an empty room, or a
   surprise - a tiny wasp or beetle larva that ate the fly larva.

   Every line was checked (December 2026):
   - University of Wisconsin-Madison Extension, Wisconsin Horticulture,
     "Goldenrod gall fly, Eurosta solidaginis": "In the spring female flies
     deposit eggs singly in rapidly growing goldenrod stems"; the larva's
     saliva "contains a chemical which is thought to mimic plant hormones",
     so the plant grows a gall "about 3 weeks after the eggs are laid"; the
     gall "grows to nearly the size of a golf ball"; "In the fall the gall
     turns brown and hard"; the larva overwinters inside, and cold makes it
     turn glycogen into "glycerol and sorbitol, which serves as antifreeze"
     so "ice crystals do not form"; "In the fall ... the mature larva chews
     a tunnel to the gall's surface, leaving just a thin layer"; outside it
     "looks like a pinhead-sized dark spot near the middle of the gall";
     adults "have no mouthparts" so "cannot chew their way out" but "inflate
     a balloon-like structure between the eyes to push open the thin
     covering"; adults emerge "in mid-spring", live "approximately 10 to 14
     days", and "their only activity is to mate and lay eggs"; "downy
     woodpeckers and black-capped chickadees" break into galls to eat the
     larva; chalcid wasps (Eurytoma gigantea and E. obtusiventris) lay eggs
     into the gall and their larvae "feed on the fly larvae"; "the following
     spring the tiny black adult wasp emerges instead of the fly"; "The tiny
     beetles Mordellistena spp. also feed as larvae on the gall fly larvae";
     "The galls don't seem to have a debilitating effect on goldenrod
     plants, which still bloom despite the gall"
   - Northern Woodlands, The Outside Story, "Goldenrod galls": "You can tell
     the crisp chiseled hole in the gall left by a woodpecker from the
     untidy mess left by a chickadee"; "birds more often attack larger
     galls"; the parasitic wasps "tend to favor smaller galls"; galls are
     "winter foodstuff for hungry birds"
   - The fly's range takes in Washington (the western subspecies runs from
     Washington to Minnesota), so it belongs in Guin's part of the world.

   Saved as Save.data.galls, which an older save does not have yet:
     { k, n, fates: { fly, woodpecker, chickadee, wasp, beetle }, hinted } */
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2;
  var REACH = 54, HINT = 380, FIRST_PAY = 2, PAY = 1, COUNT = 5;
  var CW = 600, CH = 380;
  var UNDER = { flower: 1, grassTuft: 1, clover: 1 }, LOWOK = { flower: 1, grassTuft: 1, clover: 1, pickFlower: 1, pebbles: 1 };

  var GUESS = {
    sealed: { name: 'Still sealed', tip: 'no hole at all' },
    woodpecker: { name: 'A woodpecker', tip: 'a neat, chiselled hole' },
    chickadee: { name: 'A chickadee', tip: 'a messy, torn hole' }
  };
  var G_ORDER = ['sealed', 'woodpecker', 'chickadee'];
  function outside(fate) { return fate === 'woodpecker' || fate === 'chickadee' ? fate : 'sealed'; }
  var SAY_OUT = {
    sealed: 'It is still sealed: nothing has broken in from outside.',
    woodpecker: 'That crisp, chiselled hole was made by a woodpecker.',
    chickadee: 'That untidy, torn mess was made by a chickadee.'
  };
  var SAY_IN = {
    fly: 'Inside, in its little round room, is the fly larva, plump and cream-coloured, waiting for spring. It has already chewed a tunnel almost to the outside: that is the tiny dark spot. In spring the fly will push its way out.',
    woodpecker: 'The room in the middle is empty. A woodpecker chiselled straight in and ate the larva. Birds more often pick the big galls.',
    chickadee: 'Empty! A chickadee tore its way in and ate the larva. Birds more often pick the big galls.',
    wasp: 'Surprise: no fly larva! A tiny wasp laid its egg in this gall, and the wasp larva ate the fly larva. In spring a tiny black wasp will come out instead of a fly. The wasps more often pick small galls.',
    beetle: 'Surprise: a tiny beetle larva lives in here, and the fly larva is gone. The beetle larva fed on it.'
  };
  var FATE_NAME = { fly: 'fly larvae waiting for spring', woodpecker: 'eaten by woodpeckers', chickadee: 'eaten by chickadees', wasp: 'taken over by wasps', beetle: 'taken over by beetles' };

  GG.GALL_FACTS = [
    'In spring, the goldenrod gall fly lays an egg in a growing goldenrod stem. The larva feeds inside, and something in its spit is thought to make the plant grow a round lump, a gall, around it.',
    'A gall can grow nearly as big as a golf ball. In autumn it turns brown and hard, and the larva spends the winter inside.',
    'As the weather gets cold, the larva makes its own antifreeze, so ice crystals do not form inside its body.',
    'The grown-up fly has no mouthparts, so it cannot chew its way out. In autumn the larva chews a tunnel almost to the outside, and in spring the fly pushes through the thin layer that is left by blowing up a little balloon on its head.',
    'The grown-up flies live only about 10 to 14 days, just long enough to mate and lay their eggs on young goldenrod.',
    'Downy woodpeckers and black-capped chickadees break into galls in winter to eat the larvae. A woodpecker leaves a crisp, chiselled hole, and a chickadee leaves an untidy mess.',
    'Tiny wasps lay their eggs in galls too, and their larvae eat the fly larva. Birds more often pick the big galls, and the wasps more often pick small ones.',
    'The galls do not seem to harm the goldenrod much: it still flowers.'
  ];
  GG.GALL_LOOK = 'Look for galls on old goldenrod stalks in a field in winter. They are winter food for woodpeckers and chickadees, so leave most of them for the birds, and only cut one open with a grown-up.';

  function today() { return GG.Sun && GG.Sun.dayKey ? GG.Sun.dayKey() : new Date().toDateString(); }
  function keyNum(k) {
    var h = 0;
    for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) | 0;
    return h;
  }

  var GA = GG.Galls = {
    v: null, open_: false, force: null, _hintT: 0, _entry: { y: 0, galls: true }, _bound: false, _spot: undefined, _spotProps: null,

    /* October to March: the galls are brown and the larvae are inside */
    season: function () {
      if (this.force != null) return this.force;
      var m = new Date().getMonth();
      return m >= 9 || m <= 2;
    },
    data: function () {
      var d = GG.Save.data;
      if (!d.galls || typeof d.galls !== 'object') d.galls = {};
      var s = d.galls;
      if (!(s.n >= 0)) s.n = 0;
      if (!s.fates || typeof s.fates !== 'object') s.fates = {};
      return s;
    },
    peek: function () { var s = GG.Save.data.galls; return s && typeof s === 'object' ? s : null; },
    doneToday: function () { var D = this.peek(); return !!(D && D.k === today()); },

    /* ---------- where it is ---------- */
    /* a bit of open meadow near the cottage, clear of the other things to
       do; worked out again only if the world's props change */
    spot: function () {
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props) return null;
      if (this._spotProps === W.props && this._spot !== undefined) return this._spot;
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i, others = [];
      var add = function (o, r) { if (o) others.push([o.x, o.y, r]); };
      add(GG.SnowDepth && GG.SnowDepth.where ? GG.SnowDepth.where() : null, 320);
      add(GG.Shadow && GG.Shadow.where ? GG.Shadow.where() : null, 320);
      add(GG.SeedTower && GG.SeedTower.where ? GG.SeedTower.where() : null, 320);
      add(GG.WinterPlans && GG.WinterPlans.where ? GG.WinterPlans.where() : null, 320);
      add(GG.TrailCam && GG.TrailCam.where ? GG.TrailCam.where() : null, 320);
      add(GG.Clouds && GG.Clouds.spot ? GG.Clouds.spot() : null, 360);
      var holes = GG.UnderSnow && GG.UnderSnow.holes ? GG.UnderSnow.holes() : [];
      for (i = 0; i < holes.length; i++) add(holes[i], 220);
      var BS = 80, bins = GG.houseBins(W), NF = GG.houseSolid(W), SPOTS = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1 };
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 360, 1100), found = null, RB = GG.ringBioKnown(W), bk;
      for (var k = span[0]; k < span[1] && !found; k++) {
        var x = H.x + cand[k][1], y = H.y + cand[k][2];
        if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) continue;
        if (RB && (bk = RB[k]) !== undefined && bk !== 'meadow') continue;
        /* every test is made, and a spot fits only if it passes them all;
           the cheapest go first */
        if (NF.inside(x - 40, x + 40, y - 24, y + 20)) continue;
        var bad = false;
        for (i = 0; i < others.length && !bad; i++) {
          var ox = others[i][0] - x, oy = others[i][1] - y;
          if (ox * ox + oy * oy < others[i][2] * others[i][2]) bad = true;
        }
        for (i = 0; i < S.length && !bad; i++) {
          var sl = S[i];
          if (x > sl.cx - sl.mw / 2 - 70 && x < sl.cx + sl.mw / 2 + 70 && y > sl.by - sl.mh - 120 && y < sl.by + 70) bad = true;
        }
        if (bad) continue;
        if (GG.ringBiome(W, k) !== 'meadow') continue;
        var gx0 = Math.floor((x - 140) / BS), gx1 = Math.floor((x + 140) / BS), gy0 = Math.floor((y - 140) / BS), gy1 = Math.floor((y + 140) / BS);
        for (var gx = gx0; gx <= gx1 && !bad; gx++) {
          for (var gy = gy0; gy <= gy1 && !bad; gy++) {
            var near = bins.get((gx + 512) * 4096 + (gy + 512));
            if (!near) continue;
            for (i = 0; i < near.length; i++) {
              var q = near[i];
              if (SPOTS[q.type] && (q.x - x) * (q.x - x) + (q.y - y) * (q.y - y) < 140 * 140) { bad = true; break; }
              /* on the clump's own patch, only grass and flowers */
              if (q.x > x - 40 && q.x < x + 40 && q.y > y - 24 && q.y < y + 20) { if (!UNDER[q.type]) { bad = true; break; } continue; }
              /* and nothing tall just in front of it, to hide it, nor just
                 behind, where the stalks would stand across it */
              if (!LOWOK[q.type] && q.x > x - 60 && q.x < x + 60 && q.y > y - 90 && q.y < y + 100) { bad = true; break; }
            }
          }
        }
        if (bad) continue;
        if (W.isWater(x, y) || W.isWater(x, y + 30) || W.blocked(x, y, 20) || W.blocked(x, y + 30, 12)) continue;
        found = { x: x, y: y };
      }
      this._spotProps = W.props;
      this._spot = found || { x: H.x + 520, y: H.y + 480 };
      this._fallback = !found;
      return this._spot;
    },
    near: function (P) {
      if (!this.season()) return null;
      var s = this.spot();
      if (!s) return null;
      var dx = P.x - s.x, dy = (P.y - (s.y + 14)) * 1.2;
      return dx * dx + dy * dy < REACH * REACH ? s : null;
    },
    at: function (x, y) {
      if (!this.season()) return null;
      var s = this.spot();
      return s && x > s.x - 34 && x < s.x + 34 && y > s.y - 64 && y < s.y + 8 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 28 }; },
    labelOf: function () { return ['LOOK', 'galls']; },
    promptOf: function () { return 'Tap to look closely at the galls on the goldenrod stalks'; },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World || !this.season()) return;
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
      GG.UI.toast('Some old goldenrod stalks in the meadow have round brown lumps on them. They are galls, and each one has a story. Go and be a gall detective!', 6000);
    },

    /* ---------- in the world ---------- */
    collect: function (list, cam) {
      if (!this.season()) return;
      var s = this.spot();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 60 || s.x > cam.x + vw + 60 || s.y < cam.y - 10 || s.y > cam.y + vh + 80) return;
      this._entry.y = s.y;
      list.push(this._entry);
    },
    /* a clump of dry goldenrod stalks with round galls on them */
    drawEntry: function (c, d, cam) {
      var s = this.spot();
      if (!s) return;
      var x = Math.round(s.x - cam.x), y = Math.round(s.y - cam.y), i, S = STALKS;
      c.fillStyle = 'rgba(40,40,20,0.16)';
      c.beginPath(); c.ellipse(x + 2, y + 2, 22, 5, 0, 0, TAU); c.fill();
      c.lineCap = 'round';
      for (i = 0; i < S.length; i++) {
        var st = S[i], tx = x + st[0] + st[2], ty = y - st[1];
        c.strokeStyle = st[4] ? '#a88a5c' : '#8f744b'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(x + st[0], y); c.quadraticCurveTo(x + st[0] + st[2] * 0.3, y - st[1] * 0.5, tx, ty); c.stroke();
        /* a dry, arching seed head */
        c.strokeStyle = '#c9b48a'; c.lineWidth = 1.4;
        c.beginPath(); c.moveTo(tx, ty); c.quadraticCurveTo(tx + st[3] * 6, ty - 6, tx + st[3] * 11, ty - 1); c.stroke();
        c.fillStyle = 'rgba(232,222,196,0.85)';
        c.beginPath(); c.arc(tx + st[3] * 11, ty - 1, 1.8, 0, TAU); c.arc(tx + st[3] * 7, ty - 4.5, 1.6, 0, TAU); c.fill();
        /* a withered leaf */
        c.strokeStyle = '#7d6a48'; c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(x + st[0] + st[2] * 0.15, y - st[1] * 0.3); c.lineTo(x + st[0] + st[2] * 0.15 - st[3] * 7, y - st[1] * 0.3 + 4); c.stroke();
        if (st[5]) {
          /* the gall, part way up the stem */
          var gx = x + st[0] + st[2] * 0.38, gy = y - st[1] * 0.55;
          c.fillStyle = '#8a6a44';
          c.beginPath(); c.arc(gx, gy, st[5], 0, TAU); c.fill();
          c.fillStyle = 'rgba(255,240,210,0.35)';
          c.beginPath(); c.arc(gx - st[5] * 0.3, gy - st[5] * 0.35, st[5] * 0.45, 0, TAU); c.fill();
        }
      }
      if (!this.doneToday()) {
        var g = 0.5 + 0.5 * Math.sin((GG.Time && GG.Time.minutes || 0) * 0.9 + x * 0.01);
        c.fillStyle = 'rgba(255,250,220,' + (0.35 + g * 0.5).toFixed(2) + ')';
        var sx = x + 14, sy = y - 58;
        c.beginPath(); c.moveTo(sx, sy - 5); c.lineTo(sx + 1.3, sy - 1.3); c.lineTo(sx + 5, sy); c.lineTo(sx + 1.3, sy + 1.3);
        c.lineTo(sx, sy + 5); c.lineTo(sx - 1.3, sy + 1.3); c.lineTo(sx - 5, sy); c.lineTo(sx - 1.3, sy - 1.3); c.closePath(); c.fill();
      }
    },

    /* ---------- today's galls ---------- */
    make: function (k) {
      var h = GG.hash2, s1 = keyNum(String(k)) & 0xffff, s2 = Math.floor(h(s1, 9, 8801) * 65536), L = [], i;
      for (i = 0; i < COUNT; i++) {
        var r = h(s2, i, 8802), fate = r < 0.45 ? 'fly' : r < 0.65 ? 'woodpecker' : r < 0.77 ? 'chickadee' : r < 0.9 ? 'wasp' : 'beetle';
        /* birds more often pick big galls, the wasps small ones */
        var size = fate === 'woodpecker' || fate === 'chickadee' ? 0.86 + h(s2, i, 8803) * 0.14
          : fate === 'wasp' ? 0.62 + h(s2, i, 8803) * 0.12 : 0.7 + h(s2, i, 8803) * 0.2;
        L.push({ fate: fate, size: size, seed: h(s2, i, 8804), tilt: (h(s2, i, 8805) - 0.5) * 0.3, red: h(s2, i, 8806) });
      }
      /* always at least one still sealed with its fly at home */
      if (!L.some(function (g) { return g.fate === 'fly'; })) { L[Math.floor(h(s2, 1, 8807) * COUNT) % COUNT].fate = 'fly'; }
      return { list: L };
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      var k = today(), P = this.make(k);
      this.v = { k: k, P: P, stage: 'guess', cur: 0, tries: 0, cut: 0, right: 0, seen: [] };
      this.open_ = true;
      this.fit();
      this.say('Five old goldenrod stalks, each with a round gall. Every gall was the home of a tiny fly larva. Look at gall 1 from the outside: what do you think happened to it?');
      this.render();
      GG.UI.open('screen-gall');
      var body = document.querySelector('#screen-gall .body');
      if (body) body.scrollTop = 0;
    },
    close: function () { this.open_ = false; this.v = null; },
    say: function (s) { var e = GG.$('gl-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('gl-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), hh = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
      this._dpr = dpr;
    },
    guess: function (g) {
      var v = this.v;
      if (!v || v.stage !== 'guess' || !GUESS[g]) return;
      var G0 = v.P.list[v.cur], truth = outside(G0.fate), right = g === truth;
      if (!right && v.tries < 1) {
        v.tries++;
        if (GG.Sfx.nope) GG.Sfx.nope(); else if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. Look again at gall ' + (v.cur + 1) + ': is there a hole at all? If there is, is it neat and crisp, or a torn, untidy mess?');
        this.render();
        return;
      }
      if (right && v.tries === 0) v.right++;
      v.tries = 0;
      v.stage = 'cut';
      if (GG.Sfx.click) GG.Sfx.click();
      this.say((right ? 'Yes! ' : '') + SAY_OUT[truth] + ' Now cut it open to see inside.');
      this.render();
    },
    cutOpen: function () {
      var v = this.v;
      if (!v || v.stage !== 'cut') return;
      var G0 = v.P.list[v.cur];
      v.stage = 'open';
      v.cut = 0;
      v.seen[v.cur] = G0.fate;
      if (GG.Sfx.place) GG.Sfx.place(); else if (GG.Sfx.click) GG.Sfx.click();
      this.say(SAY_IN[G0.fate]);
      this.render();
      this.animate();
    },
    animate: function () {
      var self = this;
      if (this._raf || typeof requestAnimationFrame !== 'function') { if (this.v) this.v.cut = 1; this.draw(); return; }
      var t0 = 0;
      var step = function (now) {
        self._raf = 0;
        var v = self.v;
        if (!v || !self.open_) return;
        if (!t0) t0 = now;
        v.cut = Math.min(1, (now - t0) / 450);
        self.draw();
        if (v.cut < 1) self._raf = requestAnimationFrame(step);
      };
      this._raf = requestAnimationFrame(step);
    },
    next: function () {
      var v = this.v;
      if (!v || v.stage !== 'open') return;
      v.cur++;
      if (v.cur < v.P.list.length) {
        v.stage = 'guess';
        this.say('Gall ' + (v.cur + 1) + ': still sealed, a woodpecker, or a chickadee?');
        this.render();
        return;
      }
      this.finish();
    },
    finish: function () {
      var v = this.v, D = this.data(), pay = 0;
      v.stage = 'done';
      if (D.k !== v.k) {
        pay = D.n > 0 ? PAY : FIRST_PAY;
        D.k = v.k; D.n++;
        v.P.list.forEach(function (g) { D.fates[g.fate] = (D.fates[g.fate] || 0) + 1; });
        GG.Save.data.sparkles += pay;
        if (GG.Sfx.coin) GG.Sfx.coin();
      }
      GG.Save.save();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      var c = this.counts(v.P.list), parts = [];
      ['fly', 'woodpecker', 'chickadee', 'wasp', 'beetle'].forEach(function (f) { if (c[f]) parts.push(c[f] + ' ' + (c[f] === 1 ? FATE_NAME[f].replace('larvae', 'larva') : FATE_NAME[f])); });
      this.say('Case closed! Today\u2019s five galls: ' + parts.join(', ') + '. Come back tomorrow for five more.' + (pay ? ' \u2726 +' + pay : ''));
      this.render();
    },
    counts: function (list) {
      var c = { fly: 0, woodpecker: 0, chickadee: 0, wasp: 0, beetle: 0 };
      list.forEach(function (g) { c[g.fate]++; });
      return c;
    },

    /* ---------- the page ---------- */
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var $ = GG.$, self = this, D = this.peek() || this.data();
      var prog = $('gl-prog');
      if (prog) prog.textContent = v.stage === 'done' ? 'All 5 galls solved' : 'Gall ' + Math.min(v.cur + 1, COUNT) + ' of ' + COUNT;
      var acts = $('gl-acts');
      if (acts) {
        acts.classList.toggle('hidden', v.stage !== 'guess' && v.stage !== 'cut');
        if (!acts.children.length) G_ORDER.forEach(function (g) {
          var b = GG.el('button', 'btn');
          b.setAttribute('data-g', g);
          b.appendChild(GG.el('b', '', GUESS[g].name));
          b.appendChild(GG.el('small', '', GUESS[g].tip));
          b.addEventListener('click', function () { self.guess(g); });
          acts.appendChild(b);
        });
        var truth = v.cur < COUNT ? outside(v.P.list[v.cur].fate) : '';
        Array.prototype.forEach.call(acts.children, function (b) {
          b.disabled = v.stage !== 'guess';
          b.classList.toggle('right', v.stage === 'cut' && b.getAttribute('data-g') === truth);
        });
      }
      var cut = $('gl-cut');
      if (cut) cut.classList.toggle('hidden', v.stage !== 'cut');
      var nx = $('gl-next');
      if (nx) {
        nx.classList.toggle('hidden', v.stage !== 'open');
        nx.textContent = v.cur + 1 < COUNT ? 'Next gall' : 'Finish';
      }
      var note = $('gl-note');
      if (note) {
        var F = D.fates || {};
        note.textContent = D.n ? 'Days as a gall detective: ' + D.n + '. Galls solved: ' + (F.fly || 0) + ' with the fly at home, ' + ((F.woodpecker || 0) + (F.chickadee || 0)) + ' eaten by birds, ' + ((F.wasp || 0) + (F.beetle || 0)) + ' taken over by wasps or beetles.' : '';
      }
      var lk = $('gl-look');
      if (lk && !lk.textContent) lk.textContent = GG.GALL_LOOK;
      var fl = $('gl-facts');
      if (fl && !fl.children.length) GG.GALL_FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
      this.draw();
    },

    /* ---------- drawing a gall, made big ---------- */
    gall: function (c, g, cx, cy, R, opened) {
      var rnd = GG.mulberry32(Math.floor(g.seed * 99991) + 11), i;
      var fate = g.fate, hole = fate === 'woodpecker' || fate === 'chickadee';
      /* the stem through it */
      c.strokeStyle = '#9a7c50'; c.lineWidth = R * 0.16; c.lineCap = 'round';
      c.beginPath(); c.moveTo(cx - R * 0.08, CH + 10); c.lineTo(cx + R * 0.06, -10); c.stroke();
      c.strokeStyle = 'rgba(70,52,30,0.35)'; c.lineWidth = R * 0.04;
      c.beginPath(); c.moveTo(cx - R * 0.04, CH + 10); c.lineTo(cx + R * 0.1, -10); c.stroke();
      /* withered leaves above and below */
      c.strokeStyle = '#7d6a48'; c.lineWidth = 3;
      c.beginPath();
      c.moveTo(cx + R * 0.03, cy - R * 1.25); c.quadraticCurveTo(cx + R * 0.5, cy - R * 1.5, cx + R * 0.75, cy - R * 1.25);
      c.moveTo(cx - R * 0.05, cy + R * 1.3); c.quadraticCurveTo(cx - R * 0.5, cy + R * 1.45, cx - R * 0.8, cy + R * 1.65);
      c.stroke();
      c.save();
      c.translate(cx, cy); c.rotate(g.tilt);
      var sx = 1, sy = 1.08;
      if (!opened) {
        /* the corky, mottled ball */
        var gr = c.createRadialGradient(-R * 0.35, -R * 0.4, R * 0.1, 0, 0, R * 1.05);
        gr.addColorStop(0, '#b89466'); gr.addColorStop(0.6, '#8c6a42'); gr.addColorStop(1, '#5e4428');
        c.fillStyle = gr;
        c.beginPath(); c.ellipse(0, 0, R * sx, R * sy, 0, 0, TAU); c.fill();
        c.fillStyle = 'rgba(' + (120 + Math.round(g.red * 40)) + ',60,50,0.18)';
        for (i = 0; i < 9; i++) { c.beginPath(); c.ellipse((rnd() - 0.5) * R * 1.3, (rnd() - 0.5) * R * 1.4, R * (0.15 + rnd() * 0.2), R * (0.1 + rnd() * 0.15), rnd() * 3, 0, TAU); c.fill(); }
        c.strokeStyle = 'rgba(60,40,22,0.35)'; c.lineWidth = 1.5;
        c.beginPath();
        for (i = 0; i < 14; i++) {
          var a = rnd() * TAU, rr = R * (0.3 + rnd() * 0.6);
          c.moveTo(Math.cos(a) * rr, Math.sin(a) * rr * sy); c.lineTo(Math.cos(a) * rr + (rnd() - 0.5) * 10, Math.sin(a) * rr * sy + (rnd() - 0.5) * 10);
        }
        c.stroke();
        c.strokeStyle = 'rgba(50,34,18,0.55)'; c.lineWidth = 2.2;
        c.beginPath(); c.ellipse(0, 0, R * sx, R * sy, 0, 0, TAU); c.stroke();
        if (fate === 'woodpecker') {
          /* a crisp, chiselled hole, wider at the mouth */
          var hx = R * 0.18, hy = -R * 0.05;
          c.fillStyle = '#c9a77a';
          c.beginPath(); c.ellipse(hx, hy, R * 0.34, R * 0.3, 0.2, 0, TAU); c.fill();
          c.fillStyle = '#3a2716';
          c.beginPath(); c.ellipse(hx + 2, hy + 1, R * 0.2, R * 0.17, 0.2, 0, TAU); c.fill();
          c.strokeStyle = 'rgba(40,26,14,0.7)'; c.lineWidth = 2;
          c.beginPath(); c.ellipse(hx, hy, R * 0.34, R * 0.3, 0.2, 0, TAU); c.stroke();
        } else if (fate === 'chickadee') {
          /* an untidy, torn mess with shreds sticking out */
          var tx = -R * 0.05, ty = R * 0.1, n = 14;
          c.fillStyle = '#d7bf95';
          c.beginPath();
          for (i = 0; i < n; i++) { var ta = i / n * TAU, tr = R * (0.36 + rnd() * 0.22); var px = tx + Math.cos(ta) * tr, py = ty + Math.sin(ta) * tr * 0.85; if (i) c.lineTo(px, py); else c.moveTo(px, py); }
          c.closePath(); c.fill();
          c.fillStyle = '#3a2716';
          c.beginPath();
          for (i = 0; i < n; i++) { var ta2 = i / n * TAU, tr2 = R * (0.18 + rnd() * 0.12); var px2 = tx + Math.cos(ta2) * tr2, py2 = ty + Math.sin(ta2) * tr2 * 0.85; if (i) c.lineTo(px2, py2); else c.moveTo(px2, py2); }
          c.closePath(); c.fill();
          c.strokeStyle = '#e4d1aa'; c.lineWidth = 2.4;
          c.beginPath();
          for (i = 0; i < 9; i++) { var fa = rnd() * TAU, fr = R * 0.45; c.moveTo(tx + Math.cos(fa) * fr * 0.8, ty + Math.sin(fa) * fr * 0.7); c.lineTo(tx + Math.cos(fa) * fr * 1.35, ty + Math.sin(fa) * fr * 1.15 + (rnd() - 0.5) * 8); }
          c.stroke();
        } else if (fate === 'fly') {
          /* the end of the fly larva's exit tunnel: a pinhead-sized dark spot */
          c.fillStyle = '#2e1f12';
          c.beginPath(); c.arc(R * 0.08, R * 0.02, Math.max(2.5, R * 0.035), 0, TAU); c.fill();
        }
      } else {
        /* cut in half: the pale, pithy inside, and the little room in the middle */
        var gi = c.createRadialGradient(0, 0, R * 0.2, 0, 0, R);
        gi.addColorStop(0, '#f3e6c8'); gi.addColorStop(0.8, '#e2cfa4'); gi.addColorStop(1, '#b8945f');
        c.fillStyle = gi;
        c.beginPath(); c.ellipse(0, 0, R * sx, R * sy, 0, 0, TAU); c.fill();
        c.save();
        c.beginPath(); c.ellipse(0, 0, R * sx * 0.96, R * sy * 0.96, 0, 0, TAU); c.clip();
        c.fillStyle = 'rgba(160,130,90,0.25)';
        for (i = 0; i < 40; i++) { c.beginPath(); c.arc((rnd() - 0.5) * R * 1.5, (rnd() - 0.5) * R * 1.6, 1.5 + rnd() * 2, 0, TAU); c.fill(); }
        var ch = R * 0.32;
        if (hole) {
          /* the way the bird came in, and an empty room */
          c.fillStyle = '#4a321c';
          var hx2 = fate === 'woodpecker' ? R * 0.18 : -R * 0.05;
          c.beginPath(); c.moveTo(-ch * 0.5, -ch * 0.2); c.lineTo(hx2 + R * 0.9, -R * 0.25); c.lineTo(hx2 + R * 0.9, R * 0.25); c.lineTo(-ch * 0.5, ch * 0.3); c.closePath(); c.fill();
          c.beginPath(); c.ellipse(0, 0, ch, ch * 0.85, 0, 0, TAU); c.fill();
          c.fillStyle = 'rgba(255,240,210,0.25)';
          c.beginPath(); c.ellipse(-ch * 0.3, -ch * 0.3, ch * 0.35, ch * 0.2, 0, 0, TAU); c.fill();
        } else {
          c.fillStyle = '#7b5a36';
          c.beginPath(); c.ellipse(0, 0, ch, ch * 0.85, 0, 0, TAU); c.fill();
          if (fate === 'fly') {
            /* the tunnel it chewed, almost to the outside */
            c.strokeStyle = '#7b5a36'; c.lineWidth = R * 0.09;
            c.beginPath(); c.moveTo(ch * 0.6, 0); c.lineTo(R * 0.88, R * 0.02); c.stroke();
          }
          this.larva(c, fate, ch);
        }
        c.restore();
        /* the hard, corky rind */
        c.strokeStyle = '#6b4c2c'; c.lineWidth = R * 0.07;
        c.beginPath(); c.ellipse(0, 0, R * sx * 0.97, R * sy * 0.97, 0, 0, TAU); c.stroke();
      }
      c.restore();
    },
    larva: function (c, fate, ch) {
      var i;
      if (fate === 'fly') {
        /* plump, round and cream-coloured, in segments */
        c.fillStyle = '#fbf3dc';
        c.beginPath(); c.ellipse(0, 0, ch * 0.78, ch * 0.62, 0.15, 0, TAU); c.fill();
        c.strokeStyle = 'rgba(170,150,110,0.6)'; c.lineWidth = 1.4;
        c.beginPath();
        for (i = -2; i <= 2; i++) { c.moveTo(i * ch * 0.22, -ch * 0.52 + Math.abs(i) * ch * 0.08); c.quadraticCurveTo(i * ch * 0.26, 0, i * ch * 0.22, ch * 0.52 - Math.abs(i) * ch * 0.08); }
        c.stroke();
        c.fillStyle = 'rgba(255,255,255,0.7)';
        c.beginPath(); c.ellipse(-ch * 0.25, -ch * 0.25, ch * 0.22, ch * 0.12, 0.2, 0, TAU); c.fill();
      } else if (fate === 'wasp') {
        /* a smaller grub, curled */
        c.fillStyle = '#f2e6b8';
        c.beginPath(); c.ellipse(-ch * 0.1, ch * 0.05, ch * 0.45, ch * 0.32, -0.4, 0, TAU); c.fill();
        c.strokeStyle = 'rgba(170,150,100,0.6)'; c.lineWidth = 1.2;
        c.beginPath(); c.ellipse(-ch * 0.1, ch * 0.05, ch * 0.45, ch * 0.32, -0.4, 0, TAU); c.stroke();
        c.fillStyle = 'rgba(140,110,60,0.55)';
        c.beginPath(); c.arc(-ch * 0.48, ch * 0.24, ch * 0.07, 0, TAU); c.fill();
      } else {
        /* a slim, curved beetle larva */
        c.strokeStyle = '#f0e2bc'; c.lineWidth = ch * 0.26; c.lineCap = 'round';
        c.beginPath(); c.arc(0, ch * 0.05, ch * 0.5, Math.PI * 0.85, Math.PI * 2.1); c.stroke();
        c.strokeStyle = 'rgba(160,135,90,0.55)'; c.lineWidth = 1;
        c.beginPath();
        for (i = 0; i < 6; i++) { var a = Math.PI * (0.95 + i * 0.2); c.moveTo(Math.cos(a) * ch * 0.38, ch * 0.05 + Math.sin(a) * ch * 0.38); c.lineTo(Math.cos(a) * ch * 0.62, ch * 0.05 + Math.sin(a) * ch * 0.62); }
        c.stroke();
        c.fillStyle = '#b48a4a';
        c.beginPath(); c.arc(Math.cos(Math.PI * 0.85) * ch * 0.5, ch * 0.05 + Math.sin(Math.PI * 0.85) * ch * 0.5, ch * 0.12, 0, TAU); c.fill();
      }
    },
    draw: function () {
      var v = this.v, cv = GG.$('gl-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* a pale winter meadow behind */
      var bg = c.createLinearGradient(0, 0, 0, CH);
      bg.addColorStop(0, '#dde6ea'); bg.addColorStop(1, '#c9c3a8');
      c.fillStyle = bg; c.fillRect(0, 0, CW, CH);
      c.strokeStyle = 'rgba(150,130,90,0.35)'; c.lineWidth = 2; c.lineCap = 'round';
      c.beginPath();
      for (i = 0; i < 26; i++) { var bx = 12 + i * 23, bh = 60 + (i * 37 % 50); c.moveTo(bx, CH); c.lineTo(bx + 6, CH - bh); }
      c.stroke();
      var cur = Math.min(v.cur, COUNT - 1), G0 = v.P.list[cur];
      var showOpen = v.stage === 'open' || v.stage === 'done';
      var R = 64 + G0.size * 46;
      if (showOpen && v.cut < 1) {
        /* the two halves coming apart */
        var k = v.cut;
        c.save(); c.globalAlpha = 1 - k; this.gall(c, G0, 300, 205, R, false); c.restore();
        c.save(); c.globalAlpha = k; this.gall(c, G0, 300, 205, R, true); c.restore();
      } else this.gall(c, G0, 300, 205, R, showOpen);
      /* the five galls along the top: done ones show what was found */
      c.font = '900 12px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < COUNT; i++) {
        var gx = 44 + i * 46, gy = 30, on = i === cur && v.stage !== 'done';
        c.fillStyle = on ? '#f2b72e' : 'rgba(255,255,255,0.75)';
        c.beginPath(); c.arc(gx, gy, 17, 0, TAU); c.fill();
        c.fillStyle = '#8c6a42';
        c.beginPath(); c.arc(gx, gy, 11, 0, TAU); c.fill();
        var f = v.seen[i];
        c.fillStyle = '#fff';
        if (f && f !== 'fly') c.font = '900 10px system-ui, sans-serif';
        c.fillText(f ? { fly: '\u2713', woodpecker: 'Wp', chickadee: 'Ch', wasp: 'Wa', beetle: 'Be' }[f] : String(i + 1), gx, gy + 0.5);
        c.font = '900 12px system-ui, sans-serif';
      }
      c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      c.fillStyle = 'rgba(60,50,30,0.6)'; c.font = '800 12px system-ui, sans-serif'; c.textAlign = 'right';
      c.fillText('made big', CW - 14, 22);
      c.textAlign = 'left';
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, $ = GG.$;
      if ($('gl-cut')) $('gl-cut').addEventListener('click', function () { self.cutOpen(); });
      if ($('gl-next')) $('gl-next').addEventListener('click', function () { self.next(); });
      document.querySelectorAll('[data-close="screen-gall"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    },
    init: function () { this.bind(); }
  };

  /* the clump's stalks: x offset, height, lean, which way the head arches,
     paler or darker, and the size of a gall on it (0 for none) */
  var STALKS = [[-16, 50, -6, -1, 0, 0], [-9, 62, -3, -1, 1, 5], [-2, 56, 1, 1, 0, 4.5], [4, 66, 4, 1, 1, 0], [10, 52, 7, 1, 0, 5.5], [15, 44, 9, 1, 1, 0], [-12, 40, -9, -1, 1, 4]];
})(window.GG = window.GG || {});
