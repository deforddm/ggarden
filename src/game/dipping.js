/* Guin's Garden - v1.30: pond dipping.

   A little wooden platform runs out over the shallows of the Lily Pond
   (built in world.js). Out on it she sweeps a net slowly through the water
   in a figure of eight, tips it into a white tray half full of pond water,
   and looks at who came up: water fleas, bloodworms, snails, nymphs,
   caddis larvae in their little houses, a tadpole, now and then a water
   tiger. She taps one to look closer, and when she is done she pours them
   all gently back into the same pond, the way the wildlife trusts teach
   it.

   Everything she has found lives in Save.data.dip, which an older save
   does not have yet: it is made the first time it is needed, so nothing
   she has is touched. */
(function (GG) {
  'use strict';
  var $ = GG.$;
  var TAU = Math.PI * 2;
  var TW = 600, TH = 380;                              // the tray canvas
  var TRAY = { x: 36, y: 30, w: 528, h: 318 };          // the white tray in it
  var IN = { x0: TRAY.x + 30, y0: TRAY.y + 30, x1: TRAY.x + TRAY.w - 30, y1: TRAY.y + TRAY.h - 30 };
  var BASE = 2.6;            // how big a size-1 animal is drawn in the tray
  var MAXN = 8;              // the most animals in the tray at once
  var DIP_T = 2.4, TIP_T = 1.15, POUR_T = 1.3;

  function kind(id) { return GG.DIP_KINDS ? GG.DIP_KINDS[id] : null; }
  function bugDef(id) { return GG.BUG_BY_ID ? GG.BUG_BY_ID[id] : null; }
  function bugOf(id) { var K = kind(id); return K && K.bug ? bugDef(K.bug) : null; }
  function ok(id) { var K = kind(id); return !!K && (K.bug ? !!bugDef(K.bug) : !!(GG.PondArt && GG.PondArt.has(id))); }
  function nameOf(id) { var K = kind(id), b = bugOf(id); return b ? b.name : (K ? K.name : id); }
  function factsOf(id) { var K = kind(id), b = bugOf(id); return (b ? b.facts : K && K.facts) || []; }
  function measureOf(id) { var K = kind(id), b = bugOf(id); return (b ? b.measure : K && K.measure) || ''; }
  function sizeOf(id) { var K = kind(id), b = bugOf(id); return (b ? b.size : K && K.size) || 1; }
  function nipOf(id) { var K = kind(id), b = bugOf(id); return (K && K.nip) || (b && b.danger) || ''; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function randInt(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function ell(c, x, y, rx, ry, rot) {
    c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, TAU); c.fill();
  }
  function ease(p) { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); }
  function order() { return (GG.DIP_ORDER || []).filter(ok); }
  function weighted(list) {
    var tot = 0, i;
    for (i = 0; i < list.length; i++) tot += kind(list[i]).w;
    var r = Math.random() * tot;
    for (i = 0; i < list.length; i++) { r -= kind(list[i]).w; if (r <= 0) return list[i]; }
    return list[list.length - 1];
  }

  var Dip = GG.Dip = {
    tapped: false,       // she tapped the platform, so DIP wins over NET there
    open_: false,
    hinted: false,
    st: 'empty',         // empty, dip, tip, tray or pour
    tm: 0,               // seconds into this state
    t: 0,                // seconds since the card opened, for the wiggling
    ani: [],             // the animals in the tray
    weed: [],            // bits of weed and duckweed that came up too
    rings: [],           // little ripples on the water in the tray
    fresh: {},           // kinds found for the very first time in this sweep
    sel: null,           // { k, a } the one she is looking at closely
    said: '',            // a word under the tray
    _raf: 0, _last: 0,

    /* ---------- the saved part ---------- */
    data: function () {
      var d = GG.Save.data;
      if (!d.dip || typeof d.dip !== 'object') d.dip = {};
      var D = d.dip;
      if (!D.seen || typeof D.seen !== 'object') D.seen = {};
      if (!D.fi || typeof D.fi !== 'object') D.fi = {};
      if (!(D.dips >= 0)) D.dips = 0;
      if (!(D.hint >= 0)) D.hint = 0;
      return D;
    },
    /* read it without making it, for the checks made every frame */
    peek: function () {
      var D = GG.Save.data.dip;
      return D && typeof D === 'object' && D.seen ? D : null;
    },
    seenCount: function () {
      var D = this.peek(), n = 0;
      if (!D) return 0;
      order().forEach(function (k) { if (D.seen[k] > 0) n++; });
      return n;
    },

    /* ---------- v1.31: for the Pond Book ---------- */
    kinds: function () { return order(); },
    has: function (k) { var D = this.peek(); return !!(D && D.seen[k] > 0); },
    times: function (k) { var D = this.peek(); return (D && D.seen[k]) || 0; },
    dips: function () { var D = this.peek(); return (D && D.dips) || 0; },
    info: function (k) {
      var K = kind(k) || {};
      return { id: k, name: nameOf(k), measure: measureOf(k), look: K.look || '', facts: factsOf(k).slice(),
        warn: nipOf(k), clean: K.clean ? (GG.DIP_CLEAN || '') : '', manners: K.manners || '', rare: K.w <= 3 };
    },
    /* one of them, heading up the page, sized so the longest fits in d */
    drawFit: function (c, k, x, y, d, t, grey) {
      var b = bugOf(k), big = d / 26, o = { seed: 0.5, swim: k === 'tadpole' || k === 'damselfly_nymph' };
      if (b) GG.BugArt.draw(c, b, x, y, big / (b.size || 1), -Math.PI / 2, t, grey ? { silhouette: true } : null);
      else if (GG.PondArt) GG.PondArt.draw(c, k, x, y, big, -Math.PI / 2, t, o);
    },

    /* ---------- where it is ---------- */
    deck: function () { return GG.World && GG.World.dipDeck; },
    near: function (P) {
      var S = this.deck();
      if (!S) return null;
      return (GG.World.onDeck(P.x, P.y, 2) && P.x < S.xe - 4) ? S : null;
    },
    at: function (x, y) {
      var S = this.deck();
      if (!S) return null;
      return GG.World.onDeck(x, y, 4) ? S : null;
    },
    /* where she stands to dip: near the far end, looking out over the water */
    front: function () { var S = this.deck(); return { x: S.x0 + 16, y: S.cy + 3 }; },

    /* ---------- the button and the prompt ---------- */
    labelOf: function () { return ['DIP', 'pond net']; },
    promptOf: function () {
      var D = this.peek();
      return D && D.dips ? 'Tap to dip your net again' : 'Tap to dip your net and see who lives in the pond';
    },
    act: function () {
      GG.Input.clearTarget();
      this.tapped = false;
      GG.Sfx.click();
      var P = GG.Player;
      if (P) P.angle = Math.PI;   // she turns to face the water
      this.open();
    },

    /* ---------- every frame, out in the world ---------- */
    update: function (dt, P) {
      var S = this.deck();
      if (!S) return;
      if (this.tapped && !GG.Input.moveTarget && !this.near(P)) this.tapped = false;
      /* the first time she comes by, tell her what it is for */
      if (!this.hinted && !GG.UI.anyOpen() && !GG.UI.toastBusy() && GG.dist(P.x, P.y, S.cx, S.cy) < 200) {
        var D = this.peek();
        this.hinted = true;
        if (!(D && D.hint)) {
          this.data().hint = 1;
          GG.Save.save();
          GG.UI.toast('This is the pond-dipping platform! Walk out onto it and dip your net to see the tiny animals that live in the pond.', 5200);
        }
      }
    },

    /* ---------- one sweep of the net ---------- */
    roll: function () {
      var D = this.data(), all = order(), picked = [];
      var unseen = all.filter(function (k) { return !(D.seen[k] > 0); });
      if (unseen.length && Math.random() < 0.6) picked.push(weighted(unseen));
      var nk = randInt(3, 5);
      while (picked.length < nk) {
        var left = all.filter(function (k) { return picked.indexOf(k) < 0; });
        if (!left.length) break;
        picked.push(weighted(left));
      }
      var out = [], total = 0;
      for (var i = 0; i < picked.length; i++) {
        var K = kind(picked[i]);
        var n = randInt(K.n[0], K.n[1]);
        n = Math.max(1, Math.min(n, MAXN - total - (picked.length - i - 1)));
        for (var j = 0; j < n; j++) out.push(picked[i]);
        total += n;
      }
      return out;
    },
    spot: function (taken) {
      var best = null, bd = -1;
      for (var tries = 0; tries < 24; tries++) {
        var x = rand(IN.x0 + 10, IN.x1 - 10), y = rand(IN.y0 + 10, IN.y1 - 10), md = 1e9;
        for (var i = 0; i < taken.length; i++) md = Math.min(md, Math.hypot(taken[i].x - x, taken[i].y - y));
        if (md > 70) return { x: x, y: y };
        if (md > bd) { bd = md; best = { x: x, y: y }; }
      }
      return best;
    },
    make: function (k, at, i) {
      var s = BASE * sizeOf(k) * rand(0.88, 1.08);
      var o = { seed: Math.random() * 10 };
      if (k === 'caddis_larva') o.sand = Math.random() < 0.3;
      if (k === 'tadpole') { o.legs = Math.random() < 0.45; o.big = Math.random() < 0.35; o.swim = true; }
      if (k === 'damselfly_nymph') o.swim = true;
      return {
        k: k, x: at.x, y: at.y, tx: at.x, ty: at.y,
        fx: TW / 2 + rand(-40, 40), fy: -10 - i * 4,
        ang: rand(0, TAU), sp: 0, vx: 0, vy: 0, tm: rand(0.2, 1.5), ph: rand(0, TAU), mode: 'rest',
        s: s, o: o, fall: 0, delay: i * 0.06 + rand(0, 0.08), landed: false, alpha: 1
      };
    },
    start: function () {
      if (this.st !== 'empty') return;
      GG.Sfx.water();
      this.st = 'dip'; this.tm = 0;
      this.sel = null;
      this.said = 'You sweep the net slowly through the water in a figure of eight, and keep it out of the mud.';
      this.rings = [];
      this.render();
    },
    tip: function () {
      var D = this.data(), self = this, ks = this.roll(), taken = [];
      this.ani = [];
      this.fresh = {};
      ks.forEach(function (k, i) {
        var at = self.spot(taken);
        taken.push(at);
        self.ani.push(self.make(k, at, i));
      });
      /* a few bits of weed come up with them */
      this.weed = [];
      var nw = randInt(3, 6);
      for (var w = 0; w < nw; w++) {
        var r = Math.random();
        this.weed.push({ kind: r < 0.45 ? 'duck' : (r < 0.7 ? 'leaf' : 'sprig'), x: rand(IN.x0, IN.x1), y: rand(IN.y0, IN.y1),
          a: rand(0, TAU), s: rand(1.2, 1.8), vx: rand(-2, 2), vy: rand(-2, 2) });
      }
      /* what came up: the first time a kind is found, it is new */
      var kinds = {};
      ks.forEach(function (k) { kinds[k] = 1; });
      Object.keys(kinds).forEach(function (k) {
        if (!(D.seen[k] > 0)) self.fresh[k] = 1;
        D.seen[k] = (D.seen[k] || 0) + 1;
      });
      D.dips++;
      GG.Save.save();
      this.st = 'tip'; this.tm = 0;
      this.said = 'You tip the net out into the tray, and they drop into the water.';
      this.render();
    },
    landed: function () {
      var n = this.ani.length, news = Object.keys(this.fresh);
      this.st = 'tray'; this.tm = 0;
      var clean = this.ani.some(function (a) { return kind(a.k).clean; });
      var s = (n === 1 ? 'One animal' : n + ' animals') + ' in your tray. Tap one to look closer.';
      if (news.length) {
        GG.Sfx.unlocked();
        s = 'New! ' + news.map(nameOf).join(', ') + (news.length === 1 ? ' is' : ' are') + ' in your tray for the first time. Tap one to look closer.';
        /* look at the first new one straight away */
        var first = null;
        for (var i = 0; i < this.ani.length && !first; i++) if (this.fresh[this.ani[i].k]) first = this.ani[i];
        if (first) this.select(first.k, first, true);
      }
      if (clean) s += ' You found a clean-water animal too!';
      this.said = s;
      this.render();
      if (GG.Favours) GG.Favours.note('dip');   // v1.31
    },
    pour: function () {
      if (this.st !== 'tray') return;
      GG.Sfx.water();
      this.st = 'pour'; this.tm = 0;
      this.sel = null;
      this.said = 'You pour them all gently back into the same pond.';
      this.ani.forEach(function (a) { a.px = a.x; a.py = a.y; });
      this.weed.forEach(function (w) { w.px = w.x; w.py = w.y; });
      this.render();
    },
    poured: function () {
      this.ani = []; this.weed = []; this.fresh = {};
      this.st = 'empty'; this.tm = 0;
      this.said = 'All back home in the pond. Dip again whenever you like.';
      this.render();
    },
    /* she left with animals still in the tray: they go back at once */
    release: function () {
      var had = this.ani.length > 0 && this.st !== 'dip';
      this.ani = []; this.weed = []; this.rings = []; this.fresh = {};
      this.st = 'empty'; this.tm = 0; this.sel = null;
      this.said = '';
      return had;
    },

    /* ---------- the animals moving about in the tray ---------- */
    move: function (a, dt) {
      var mv = kind(a.k).move, turn = 0, i;
      a.ph += dt;
      if (mv === 'hop') {
        /* a jerk with its feelers, then it sinks a little and coasts */
        a.tm -= dt;
        if (a.tm <= 0) {
          a.tm = rand(0.35, 0.8);
          var h = rand(0, TAU);
          a.vx = Math.cos(h) * 80; a.vy = Math.sin(h) * 80 - 20;
        }
        var dr = Math.exp(-6 * dt);
        a.vx *= dr; a.vy = a.vy * dr + 14 * dt;
        a.x += a.vx * dt; a.y += a.vy * dt;
        a.ang = -Math.PI / 2 + GG.clamp(a.vx * 0.006, -0.5, 0.5);
        this.walls(a, true);
        return;
      }
      if (mv === 'dart') {
        a.tm -= dt;
        if (a.mode === 'rest') {
          a.sp *= Math.exp(-8 * dt);
          if (a.tm <= 0) { a.mode = 'go'; a.tm = rand(0.18, 0.32); a.ang += rand(-1.6, 1.6); a.sp = rand(110, 150); }
        } else if (a.tm <= 0) { a.mode = 'rest'; a.tm = rand(0.6, 2.2); }
      } else if (mv === 'wriggle') {
        a.sp = 20 + Math.sin(a.ph * 5) * 8;
        turn = Math.sin(a.ph * 1.3 + a.o.seed) * 1.1;
      } else if (mv === 'slide') {
        a.sp = 5; turn = Math.sin(a.ph * 0.3 + a.o.seed) * 0.3;
      } else if (mv === 'wave') {
        a.sp = 30 + Math.sin(a.ph * 0.8) * 10; turn = Math.sin(a.ph * 0.5 + a.o.seed) * 0.7;
      } else if (mv === 'row') {
        /* a stroke of the oars, a glide, another stroke */
        a.tm -= dt;
        if (a.tm <= 0) { a.tm = rand(0.4, 0.55); a.sp = Math.max(a.sp, 70); if (Math.random() < 0.25) a.ang += rand(-1.2, 1.2); }
        a.sp *= Math.exp(-3 * dt);
      } else if (mv === 'crawl') {
        a.tm -= dt;
        if (a.tm <= 0) { a.mode = a.mode === 'rest' ? 'go' : 'rest'; a.tm = a.mode === 'go' ? rand(1.5, 3.5) : rand(0.8, 2.5); }
        a.sp = a.mode === 'go' ? 10 : 0;
        turn = Math.sin(a.ph * 0.6 + a.o.seed) * 0.5;
      } else if (mv === 'glide') {
        a.sp = 11; turn = Math.sin(a.ph * 0.4 + a.o.seed) * 0.45;
      } else if (mv === 'scurry') {
        a.sp = 46; turn = Math.sin(a.ph * 3.1 + a.o.seed) * 3 + Math.sin(a.ph * 7.3) * 1.5;
      } else if (mv === 'loop') {
        /* reach forward, hold on with the front sucker, pull the back up */
        a.sp = 28 * Math.max(0, Math.sin(a.ph * 3.2)); turn = Math.sin(a.ph * 0.35 + a.o.seed) * 0.4;
      } else if (mv === 'stalk') {
        /* very still, now and then a slow creep */
        a.tm -= dt;
        if (a.tm <= 0) { a.mode = a.mode === 'rest' ? 'go' : 'rest'; a.tm = a.mode === 'go' ? rand(0.8, 1.6) : rand(2.5, 5); }
        a.sp = a.mode === 'go' ? 7 : 0;
        if (a.k === 'water_tiger') a.o.strike = Math.sin(a.ph * 0.9 + a.o.seed) > 0.93;
        for (i = 0; i < this.ani.length && a.k === 'water_tiger' && !a.o.strike; i++) {
          var b = this.ani[i];
          if (b !== a && Math.hypot(b.x - a.x, b.y - a.y) < 34) a.o.strike = true;   // something came close
        }
      }
      a.ang += turn * dt;
      a.x += Math.cos(a.ang) * a.sp * dt;
      a.y += Math.sin(a.ang) * a.sp * dt;
      this.walls(a, false);
    },
    /* the sides of the tray turn them back in */
    walls: function (a, bounce) {
      var out = false;
      if (a.x < IN.x0) { a.x = IN.x0; out = true; if (bounce) a.vx = Math.abs(a.vx); }
      if (a.x > IN.x1) { a.x = IN.x1; out = true; if (bounce) a.vx = -Math.abs(a.vx); }
      if (a.y < IN.y0) { a.y = IN.y0; out = true; if (bounce) a.vy = Math.abs(a.vy); }
      if (a.y > IN.y1) { a.y = IN.y1; out = true; if (bounce) a.vy = -Math.abs(a.vy); }
      if (out && !bounce) {
        var cx = (IN.x0 + IN.x1) / 2, cy = (IN.y0 + IN.y1) / 2;
        a.ang = Math.atan2(cy - a.y, cx - a.x) + rand(-0.6, 0.6);
      }
    },
    step: function (dt) {
      this.t += dt;
      this.tm += dt;
      var i, a;
      for (i = this.rings.length - 1; i >= 0; i--) {
        this.rings[i].t += dt;
        if (this.rings[i].t > 1.2) this.rings.splice(i, 1);
      }
      if (this.st === 'dip') {
        /* little ripples behind the net as it sweeps */
        if (Math.floor(this.tm * 6) !== Math.floor((this.tm - dt) * 6)) {
          var n = this.net(this.tm);
          this.rings.push({ x: n.x, y: n.y + 10, t: 0, big: 1 });
        }
        if (this.tm >= DIP_T) this.tip();
        return;
      }
      if (this.st === 'tip') {
        var all = true, plop = false;
        for (i = 0; i < this.ani.length; i++) {
          a = this.ani[i];
          if (a.landed) continue;
          a.fall = Math.max(0, (this.tm - 0.25 - a.delay) / 0.55);
          if (a.fall >= 1) {
            a.fall = 1; a.landed = true; plop = true;
            this.rings.push({ x: a.tx, y: a.ty, t: 0 });
          } else all = false;
          a.x = a.fx + (a.tx - a.fx) * ease(a.fall);
          a.y = a.fy + (a.ty - a.fy) * (a.fall * a.fall);
        }
        if (plop && !this._plopped) { this._plopped = true; GG.Sfx.plop(); }
        if (all && this.tm >= TIP_T) { this._plopped = false; this.landed(); }
        return;
      }
      if (this.st === 'tray') {
        for (i = 0; i < this.ani.length; i++) this.move(this.ani[i], dt);
        for (i = 0; i < this.weed.length; i++) {
          var w = this.weed[i];
          w.x = GG.clamp(w.x + w.vx * dt, IN.x0 - 10, IN.x1 + 10);
          w.y = GG.clamp(w.y + w.vy * dt, IN.y0 - 10, IN.y1 + 10);
          w.a += Math.sin(this.t * 0.3 + i) * 0.05 * dt;
        }
        return;
      }
      if (this.st === 'pour') {
        /* the tray tips up and everything runs out over the top edge */
        var p = ease(this.tm / POUR_T);
        for (i = 0; i < this.ani.length; i++) {
          a = this.ani[i];
          a.x = a.px + (TW / 2 - a.px) * p * 0.5;
          a.y = a.py + (TRAY.y - 30 - a.py) * p;
          a.alpha = 1 - p;
        }
        for (i = 0; i < this.weed.length; i++) {
          var q = this.weed[i];
          q.x = q.px + (TW / 2 - q.px) * p * 0.5;
          q.y = q.py + (TRAY.y - 30 - q.py) * p;
        }
        if (this.tm >= POUR_T) this.poured();
      }
    },

    /* ---------- drawing the tray ---------- */
    /* where the net is, on its figure of eight through the water */
    net: function (tm) {
      var w = TAU / DIP_T, u = tm * w;
      return { x: TW / 2 + Math.sin(u) * 170, y: TH / 2 + 10 + Math.sin(2 * u) * 62, ang: Math.cos(u) * 0.3 };
    },
    drawAnimal: function (c, a, t) {
      var b = bugOf(a.k);
      c.save();
      c.globalAlpha = a.alpha;
      /* its shadow on the bottom of the tray */
      c.fillStyle = 'rgba(40,70,70,0.13)';
      ell(c, a.x + 4, a.y + 6, 9 * a.s, 5 * a.s);
      if (b) GG.BugArt.draw(c, b, a.x, a.y, a.s / (b.size || 1), a.ang, t + a.o.seed, null);   // it puts its own size back in
      else GG.PondArt.draw(c, a.k, a.x, a.y, a.s, a.ang, t + a.o.seed, a.o);
      c.restore();
    },
    drawPond: function (c, t) {
      /* looking down into the pond from the platform, with the net in it */
      var g = c.createLinearGradient(0, 0, 0, TH);
      g.addColorStop(0, '#5f8f7c'); g.addColorStop(1, '#3f6d5d');
      c.fillStyle = g; c.fillRect(0, 0, TW, TH);
      c.fillStyle = 'rgba(255,255,255,0.08)';
      for (var i = 0; i < 6; i++) {
        var y = 40 + i * 62 + Math.sin(t * 0.7 + i) * 6;
        c.beginPath(); c.ellipse(TW / 2 + Math.sin(t * 0.4 + i * 2) * 120, y, 200, 5, 0, 0, TAU); c.fill();
      }
      /* lily pads */
      [[70, 60, 34], [520, 300, 40], [540, 70, 26], [90, 320, 28]].forEach(function (l, k) {
        c.save(); c.translate(l[0], l[1]); c.rotate(k * 1.7 + Math.sin(t * 0.5 + k) * 0.03);
        c.fillStyle = '#4f8f3e';
        c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, l[2], 0.3, TAU - 0.05); c.closePath(); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.12)';
        c.beginPath(); c.arc(-l[2] * 0.2, -l[2] * 0.2, l[2] * 0.5, 0, TAU); c.fill();
        c.restore();
      });
      this.drawRings(c);
      /* the net: its hoop, the mesh, the bag trailing behind, the pole */
      var n = this.net(this.tm);
      c.save();
      c.strokeStyle = '#8a6238'; c.lineWidth = 9; c.lineCap = 'round';
      c.beginPath(); c.moveTo(TW + 20, TH + 20); c.lineTo(n.x + 40, n.y + 24); c.stroke();
      c.translate(n.x, n.y); c.rotate(n.ang);
      c.fillStyle = 'rgba(240,240,225,0.22)';
      ell(c, -8, 6, 52, 34);
      c.fillStyle = 'rgba(30,60,50,0.35)';
      ell(c, 0, 0, 48, 30);
      c.strokeStyle = 'rgba(235,235,220,0.45)'; c.lineWidth = 1;
      for (var m = -40; m <= 40; m += 8) {
        c.beginPath(); c.moveTo(m, -28); c.lineTo(m, 28); c.stroke();
        c.beginPath(); c.moveTo(-46, m * 0.65); c.lineTo(46, m * 0.65); c.stroke();
      }
      c.strokeStyle = '#d0d4d6'; c.lineWidth = 4;
      c.beginPath(); c.ellipse(0, 0, 48, 30, 0, 0, TAU); c.stroke();
      c.restore();
    },
    drawRings: function (c) {
      for (var i = 0; i < this.rings.length; i++) {
        var r = this.rings[i], p = r.t / 1.2;
        c.strokeStyle = 'rgba(255,255,255,' + (0.5 * (1 - p)).toFixed(3) + ')';
        c.lineWidth = 1.5;
        c.beginPath(); c.ellipse(r.x, r.y, (r.big ? 30 : 8) + p * (r.big ? 40 : 26), (r.big ? 12 : 4) + p * (r.big ? 16 : 12), 0, 0, TAU); c.stroke();
      }
    },
    drawTray: function (c, t) {
      /* the boards of the platform under it */
      c.fillStyle = '#9c7647'; c.fillRect(0, 0, TW, TH);
      for (var i = 0; i < 12; i++) {
        c.fillStyle = i % 3 === 0 ? '#a98150' : (i % 3 === 1 ? '#b38b5a' : '#9a7444');
        c.fillRect(i * 50 + 1, 0, 48, TH);
      }
      c.fillStyle = 'rgba(60,40,20,0.25)';
      c.fillRect(0, 0, TW, 6);
      /* the tray, white and shallow, its shadow on the boards */
      c.fillStyle = 'rgba(40,25,10,0.28)';
      GG.roundRect(c, TRAY.x + 6, TRAY.y + 10, TRAY.w, TRAY.h, 26); c.fill();
      c.fillStyle = '#f7f8f6';
      GG.roundRect(c, TRAY.x, TRAY.y, TRAY.w, TRAY.h, 26); c.fill();
      c.fillStyle = '#e6eae7';
      GG.roundRect(c, TRAY.x + 10, TRAY.y + 10, TRAY.w - 20, TRAY.h - 20, 18); c.fill();
      /* half full of pond water, a little green and a little cloudy */
      var tip = this.st === 'pour' ? ease(this.tm / POUR_T) : 0;
      c.save();
      GG.roundRect(c, TRAY.x + 12, TRAY.y + 12, TRAY.w - 24, TRAY.h - 24, 16); c.clip();
      c.fillStyle = 'rgba(176,206,186,' + (0.42 * (1 - tip * 0.8)).toFixed(3) + ')';
      c.fillRect(TRAY.x, TRAY.y + tip * 40, TRAY.w, TRAY.h);
      /* light on the water, slowly moving */
      c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1.3;
      for (var k = 0; k < 5; k++) {
        var yy = TRAY.y + 50 + k * 58;
        c.beginPath();
        for (var x = TRAY.x + 14; x <= TRAY.x + TRAY.w - 14; x += 12) {
          var y = yy + Math.sin(x * 0.03 + t * 1.1 + k) * 4 + Math.sin(x * 0.011 - t * 0.6) * 3;
          if (x === TRAY.x + 14) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
      }
      /* a little silt in the corners */
      c.fillStyle = 'rgba(120,100,60,0.18)';
      ell(c, TRAY.x + 40, TRAY.y + TRAY.h - 34, 40, 12, 0.2);
      ell(c, TRAY.x + TRAY.w - 60, TRAY.y + TRAY.h - 30, 54, 10, -0.1);
      c.restore();

      var i2;
      for (i2 = 0; i2 < this.weed.length; i2++) GG.PondArt.weed(c, this.weed[i2], this.weed[i2].x, this.weed[i2].y, this.weed[i2].s, t);
      this.drawRings(c);
      for (i2 = 0; i2 < this.ani.length; i2++) {
        var a = this.ani[i2];
        if (this.st === 'tip' && a.fall <= 0) continue;
        this.drawAnimal(c, a, t);
      }
      /* the one she is looking at */
      var S = this.sel;
      if (S && S.a && this.st === 'tray') {
        var rr = Math.max(26, 15 * S.a.s);
        c.strokeStyle = 'rgba(255,111,158,0.9)'; c.lineWidth = 3;
        c.setLineDash([8, 6]); c.lineDashOffset = -t * 20;
        c.beginPath(); c.arc(S.a.x, S.a.y, rr, 0, TAU); c.stroke();
        c.setLineDash([]);
      }
      /* the net, held over the tray while it is tipped out */
      if (this.st === 'tip' && this.tm < 0.9) {
        var lift = ease(this.tm / 0.9);
        c.save();
        c.translate(TW / 2, -6 - lift * 40);
        c.scale(1, 0.55 + 0.3 * (1 - lift));
        c.fillStyle = 'rgba(230,232,222,0.75)';
        ell(c, 0, 0, 60, 26);
        c.strokeStyle = '#c4c8ca'; c.lineWidth = 5;
        c.beginPath(); c.ellipse(0, 0, 60, 26, 0, 0, TAU); c.stroke();
        c.restore();
      }
    },
    draw: function () {
      var cv = $('dp-tray');
      if (!cv) return;
      var c = cv.getContext('2d');
      c.setTransform(1, 0, 0, 1, 0, 0);
      if (this.st === 'dip') this.drawPond(c, this.t);
      else this.drawTray(c, this.t);
      this.drawLens();
    },
    /* the close look: the one she picked, big, as if under a hand lens */
    drawLens: function () {
      var cv = $('dp-lens'), S = this.sel;
      if (!cv || !S) return;
      var c = cv.getContext('2d'), W = cv.width, H = cv.height;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, H);
      c.fillStyle = '#e9f2ee';
      c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 6, 0, TAU); c.fill();
      c.strokeStyle = '#c3d3cd'; c.lineWidth = 6;
      c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 6, 0, TAU); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.5)';
      ell(c, W * 0.34, H * 0.28, W * 0.12, H * 0.05, -0.6);
      var o = S.a ? S.a.o : { seed: 1, swim: S.k === 'tadpole' || S.k === 'damselfly_nymph' };
      var big = (W * 0.62) / 26, t = this.t + (o.seed || 0), b = bugOf(S.k);
      c.save();
      c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 9, 0, TAU); c.clip();
      if (b) GG.BugArt.draw(c, b, W / 2, H / 2, big / (b.size || 1), -Math.PI / 2, t, null);
      else GG.PondArt.draw(c, S.k, W / 2, H / 2, big, -Math.PI / 2, t, o);
      c.restore();
    },

    /* ---------- tapping in the tray ---------- */
    tapAt: function (lx, ly) {
      if (this.st !== 'tray') return null;
      var best = null, bd = 1e9;
      for (var i = 0; i < this.ani.length; i++) {
        var a = this.ani[i], d = Math.hypot(a.x - lx, a.y - ly);
        if (d < Math.max(30, 16 * a.s) && d < bd) { bd = d; best = a; }
      }
      if (best) { GG.Sfx.click(); this.select(best.k, best); }
      return best;
    },
    select: function (k, a, quiet) {
      this.sel = { k: k, a: a || null };
      if (!quiet) this.render();
    },
    nextFact: function () {
      if (!this.sel) return;
      var k = this.sel.k, F = factsOf(k), D = this.data();
      if (F.length < 2) return;
      GG.Sfx.click();
      D.fi[k] = ((D.fi[k] || 0) + 1) % F.length;
      GG.Save.save();
      this.render();
    },

    /* ---------- the card ---------- */
    open: function () {
      this.open_ = true;
      this.data();
      if (this.st !== 'empty' && this.st !== 'tray') this.release();
      this.said = '';
      this.render();
      GG.UI.open('screen-dip');
      this.run();
    },
    close: function () {
      if (!this.open_) return;
      this.open_ = false;
      this._raf = 0;
      if (this.release() && GG.UI) {
        GG.UI.toast('You poured them all gently back into the pond before you left.', 3200);
      }
    },
    run: function () {
      var self = this;
      if (this._raf) return;
      this._last = 0;
      function loop(ts) {
        if (!self.open_) { self._raf = 0; return; }
        var el = $('screen-dip');
        if (el && el.classList.contains('hidden')) { self._raf = 0; self.close(); return; }
        var dt = self._last ? Math.min(0.05, Math.max(0, (ts - self._last) / 1000)) : 0;
        self._last = ts;
        self.step(dt);
        self.draw();
        self._raf = requestAnimationFrame(loop);
      }
      this._raf = requestAnimationFrame(loop);
      this.draw();
    },
    render: function () {
      if (!this.open_ || !$('screen-dip')) return;
      var self = this, D = this.peek() || this.data();

      /* under the tray: what is happening, and the button for the next step */
      var cap = this.said;
      if (!cap && this.st === 'empty') {
        cap = D.dips ? 'Your tray is half full of pond water again. Dip the net to see who else lives in the Lily Pond.'
          : 'Your white tray is half full of pond water, ready for visitors. Dip the net, tip it out, and see who you caught.';
      }
      if (!cap && this.st === 'tray') cap = (this.ani.length === 1 ? 'One animal' : this.ani.length + ' animals') + ' in your tray. Tap one to look closer.';
      $('dp-cap').textContent = cap;
      var acts = $('dp-acts');
      acts.innerHTML = '';
      if (this.st === 'empty') {
        var b = GG.el('button', 'btn primary', D.dips ? 'Dip the net again' : 'Dip the net');
        b.addEventListener('click', function () { self.start(); });
        acts.appendChild(b);
      } else if (this.st === 'tray') {
        var g = GG.el('button', 'btn primary', 'Pour them back into the pond');
        g.addEventListener('click', function () { self.pour(); });
        acts.appendChild(g);
      }
      acts.style.display = acts.children.length ? '' : 'none';

      /* the close look */
      var S = this.sel, info = $('dp-info');
      if (!S) info.style.display = 'none';
      else {
        info.style.display = '';
        var k = S.k, K = kind(k), F = factsOf(k), fi = (D.fi[k] || 0) % Math.max(1, F.length);
        $('dp-kick').textContent = this.fresh[k] ? 'New in your tray!' : (S.a ? 'In your tray' : 'Found ' + (D.seen[k] === 1 ? 'once' : D.seen[k] + ' times'));
        $('dp-kick').classList.toggle('new', !!this.fresh[k]);
        $('dp-name').textContent = nameOf(k);
        $('dp-measure').textContent = measureOf(k) ? 'Real size: ' + measureOf(k) : '';
        $('dp-look').textContent = K.look || '';
        $('dp-fact').textContent = F.length ? F[fi] : '';
        var warn = nipOf(k), good = K.clean ? GG.DIP_CLEAN : '', man = K.manners || '';
        $('dp-warn').textContent = warn;
        $('dp-warn').style.display = warn ? '' : 'none';
        $('dp-good').textContent = good || man;
        $('dp-good').style.display = (good || man) ? '' : 'none';
        var nx = $('dp-next');
        nx.style.display = F.length > 1 ? '' : 'none';
        nx.textContent = 'Next fact (' + (fi + 1) + ' of ' + F.length + ') ›';
        this.drawLens();
      }

      /* how to dip, the way the wildlife trusts teach it */
      var rl = $('dp-rules');
      if (!rl.children.length) (GG.DIP_RULES || []).forEach(function (r) { rl.appendChild(GG.el('li', '', r)); });

      /* everyone she has found */
      var kl = $('dp-kinds'), all = order(), seenN = 0;
      kl.innerHTML = '';
      all.forEach(function (id) {
        var has = D.seen[id] > 0, Kd = kind(id), bd = bugOf(id);
        if (has) seenN++;
        var row = GG.el('div', 'favrow dipvis' + (has ? ' done' : '') + (S && S.k === id ? ' on' : ''));
        var vc = document.createElement('canvas'); vc.width = 128; vc.height = 112;
        var vg = vc.getContext('2d'); vg.scale(2, 2);
        /* small ones drawn bigger than life and big ones smaller, so all fit */
        var sz = bd ? (bd.size || 1) : (Kd.size || 1), sc = Math.min(1.9, 1.15 / Math.max(0.4, sz));
        if (bd) GG.BugArt.draw(vg, bd, 32, 28, sc, -Math.PI / 2, 1.2, has ? null : { silhouette: true });
        else {
          GG.PondArt.draw(vg, id, 32, 28, sc * sz, -Math.PI / 2, 1.2, { seed: 0.5 });
          if (!has) {
            /* not found yet: just its shape, in the same grey as the bug book */
            vg.save(); vg.setTransform(1, 0, 0, 1, 0, 0);
            vg.globalCompositeOperation = 'source-in';
            vg.fillStyle = '#c3ccbb'; vg.fillRect(0, 0, vc.width, vc.height);
            vg.restore();
          }
        }
        row.appendChild(vc);
        var tx = GG.el('div', 'grow');
        tx.appendChild(GG.el('div', 'who', has ? (D.seen[id] === 1 ? 'in your tray once' : 'in your tray ' + D.seen[id] + ' times') : 'not found yet'));
        tx.appendChild(GG.el('div', 'what', has ? nameOf(id) : '???'));
        tx.appendChild(GG.el('div', 'why', has ? Kd.look : 'Keep dipping. ' + (Kd.w <= 3 ? 'This one is hard to find.' : 'It lives in this pond too.')));
        row.appendChild(tx);
        row.appendChild(GG.el('div', 'tick', has ? '✓' : '?'));
        if (has) {
          row.addEventListener('click', function () {
            GG.Sfx.click();
            var inTray = null;
            for (var i = 0; i < self.ani.length && !inTray; i++) if (self.ani[i].k === id) inTray = self.ani[i];
            self.select(id, self.st === 'tray' ? inTray : null);
            var box = $('dp-info');
            if (box && box.scrollIntoView) { try { box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* old browsers */ } }
          });
        }
        kl.appendChild(row);
      });
      $('dp-count').textContent = seenN + ' of ' + all.length + ' kinds found' + (D.dips ? ' in ' + D.dips + (D.dips === 1 ? ' dip.' : ' dips.') : '. You have not dipped yet.');
    },

    init: function () {
      var self = this;
      document.querySelectorAll('[data-close="screen-dip"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
      var cv = $('dp-tray'), nx = $('dp-next');
      if (cv) cv.addEventListener('click', function (e) {
        var r = cv.getBoundingClientRect();
        if (!(r.width > 0)) return;
        self.tapAt((e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height);
      });
      if (nx) nx.addEventListener('click', function () { self.nextFact(); });
    }
  };

  /* ---------- the platform standing in the pond ---------- */
  if (GG.Props) {
    /* the deck: drawn with the ground, after the water, so she walks on it */
    GG.Props.dipDeck = function (c, x, y, r, t, seed, label, p) {
      var D = p && p.type === 'dipDeck' ? p : (GG.World && GG.World.dipDeck);
      if (!D) return;
      var X0 = D.x0 - D.x + x, X1 = D.x1 - D.x + x, Y0 = D.y0 - D.y + y, Y1 = D.y1 - D.y + y, XE = D.xe - D.x + x;
      var L = X1 - X0, Hh = Y1 - Y0, i;
      /* its shadow on the water, and the water lapping round the posts */
      c.fillStyle = 'rgba(20,40,60,0.22)';
      c.fillRect(X0 + 3, Y0 + 5, XE - X0, Hh);
      var lap = Math.sin(t * 1.6) * 0.8;
      c.strokeStyle = 'rgba(255,255,255,0.28)'; c.lineWidth = 1;
      c.beginPath(); c.ellipse(X0 + 3, Y1 + 2, 6 + lap, 2.2, 0, 0, TAU); c.stroke();
      c.beginPath(); c.ellipse((X0 + XE) / 2, Y1 + 2, 6 - lap, 2.2, 0, 0, TAU); c.stroke();
      c.beginPath(); c.ellipse(X0 + 3, Y0 + 1, 5 - lap, 1.8, 0, 0, TAU); c.stroke();
      /* the frame under the planks */
      c.fillStyle = '#6b4a2c';
      c.fillRect(X0, Y0 - 1, L, Hh + 2);
      /* the planks, laid across */
      /* v1.36.1: the planks of each colour as one path, one fill */
      var n = Math.max(4, Math.round(L / 7.5)), pw = L / n, PLANK = ['#a07a4c', '#b08a58', '#97713f'];
      for (var shade = 0; shade < 3; shade++) {
        c.fillStyle = PLANK[shade];
        c.beginPath();
        for (i = shade; i < n; i += 3) c.rect(X0 + i * pw + 0.4, Y0 + 1, pw - 1.3, Hh - 2);
        c.fill();
      }
      /* the worn patch at the far end, where everybody kneels to dip */
      c.fillStyle = 'rgba(255,240,210,0.12)';
      c.fillRect(X0 + 4, Y0 + 7, 30, Hh - 14);
      /* the low board along the dipping edge */
      c.fillStyle = '#5c3f26';
      c.fillRect(X0 - 1.5, Y0 - 1, 3.5, Hh + 2);
      /* the rail along the back (north) side, with its posts */
      c.fillStyle = '#5c3f26';
      c.fillRect(X0, Y0 - 3, L - 2, 4);
      c.fillStyle = '#8a6438';
      c.fillRect(X0, Y0 - 10.5, L - 2, 3.2);
      var np = Math.max(3, Math.round(L / 28));
      c.fillStyle = '#6b4a2c';
      c.beginPath();
      for (i = 0; i <= np; i++) c.rect(X0 + i * (L - 4) / np - 1, Y0 - 11.5, 4, 11);
      c.fill();
    };
    /* the rail along the front (south) side: drawn in among her and the
       animals, so it passes in front of her when she stands behind it */
    GG.Props.dipRail = function (c, x, y, r, t, seed, label, p) {
      var D = p && p.deck;
      if (!D) return;
      var X0 = D.x0 - p.x + x, X1 = D.x1 - p.x + x, ry = y - 1;
      var L = X1 - X0;
      c.fillStyle = '#5c3f26';
      c.fillRect(X0, ry - 2, L - 2, 4);
      c.fillStyle = '#8a6438';
      c.fillRect(X0, ry - 8.5, L - 2, 3.2);
      c.fillStyle = 'rgba(255,235,200,0.25)';
      c.fillRect(X0, ry - 8.5, L - 2, 1);
      var np = Math.max(3, Math.round(L / 28));
      c.fillStyle = '#6b4a2c';
      c.beginPath();
      for (var i = 0; i <= np; i++) c.rect(X0 + i * (L - 4) / np - 1, ry - 9.5, 4, 11);
      c.fill();
    };
  }
})(window.GG = window.GG || {});
