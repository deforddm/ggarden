/* Guin's Garden - v1.27: look under logs and stones.

   A fallen log in the woods, a flat stone by the creek or on the hill: lift
   it gently and look underneath. It is dark and damp under there, so that is
   where pill bugs, centipedes, earthworms and the rest spend the day. Who you
   find depends on where you are, the way it really does: stoneflies by the
   water, scorpions and Jerusalem crickets under stones on the dry hills.

   Then the most important part: roll it back the way it was, so their home
   stays dark and damp. Each log or stone can be looked under once a day, so
   the creatures have time to settle again.

   Nothing about a log or a stone is saved. What she has found is:
     save.under = { found: { bugId: {day} }, turned: n, back: n }  (made the
   first time she lifts one). */
(function (GG) {
  'use strict';
  /* v1.156.1: drawing helpers shared from util.js (GG.dr) */
  var pen = GG.dr.pen;

  var TAU = Math.PI * 2;

  /* Who lives under what, and one true thing about why they are there. */
  var LINES = {
    pillbug: 'Pill bugs breathe with gills, so they must stay damp. Under a log is just right.',
    millipede: 'Millipedes eat rotting leaves and wood, so a log is their home and their dinner. Most of their body parts have two pairs of legs.',
    centipede: 'Centipedes hunt at night and hide in the dark all day. Each part of a centipede has one pair of legs, and the front pair are fangs.',
    earthworm: 'Earthworms breathe through their skin, which only works while it is wet. The soil under a log stays cool and moist.',
    earwig: 'Earwigs love tight, damp places. A mother earwig guards her eggs and licks them clean until they hatch.',
    harvestman: 'Harvestmen are not spiders. Their body is all one round piece, and they have no silk and no venom.',
    termite: 'Termites eat wood. Tiny living things inside their stomachs break the wood down for them, which turns the log back into soil.',
    ant: 'Carpenter ants do not eat wood. They chew tunnels in soft old wood to make a nest for their eggs.',
    snail: 'Snails rest in the shade by day so they do not dry out, and come out to eat when it is damp or dark.',
    ground_beetle: 'Ground beetles hunt slugs and caterpillars at night and hide by day. Gardeners are glad to have them.',
    leopard_slug: 'Leopard slugs hide by day and come out on damp nights to eat mushrooms and rotting plants.',
    woodlouse_spider: 'This spider has big fangs for one special meal: pill bugs. That is why it lives right where they do. Look, but do not touch.',
    stonefly: 'Stoneflies grow up under stones in fast, clean streams. Finding them means the water is clean.',
    garden_springtail: 'Springtails jump with a little spring folded under their body. Thousands can live in one patch of soil.',
    jerusalem_cricket: 'Jerusalem crickets dig in loose soil and hide under stones by day. They are not true crickets, and they cannot fly.',
    northern_scorpion: 'Scorpions hide under stones by day. Under a special purple light, a scorpion glows blue-green! Look with your eyes, never your hands.',
    pinacate_beetle: 'When something bothers it, this beetle does a headstand and makes a bad smell. That is why it is called a stink beetle.',
    wolf_spider: 'Wolf spiders do not spin webs. They hunt on the ground, and a mother carries her babies on her back.'
  };
  var IDS = Object.keys(LINES);

  /* where she is decides who is underneath */
  var PLACES = {
    log: ['pillbug', 'millipede', 'centipede', 'earthworm', 'earwig', 'harvestman', 'termite', 'ant', 'snail',
      'ground_beetle', 'leopard_slug', 'woodlouse_spider'],
    riverbank: ['pillbug', 'earthworm', 'centipede', 'harvestman', 'ground_beetle', 'stonefly', 'earwig', 'garden_springtail'],
    hill: ['jerusalem_cricket', 'northern_scorpion', 'pinacate_beetle', 'wolf_spider', 'centipede'],
    desert: ['jerusalem_cricket', 'northern_scorpion', 'pinacate_beetle', 'wolf_spider']
  };

  /* the long-bodied ones look enormous at full size beside a stone */
  var LONG = { centipede: 1, millipede: 1, earthworm: 1, worm: 1 };

  var ROLL_TIME = 0.55;     // seconds to lift it or put it back
  var REACH = 28;           // how close she must stand to its edge

  function ease(k) { return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; }
  function art(name) { return /^[aeiou]/i.test(name) ? 'an ' + name : 'a ' + name; }
  function listOf(names) {
    if (names.length < 2) return names.join('');
    return names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
  }

  var U = GG.Under = {
    LINES: LINES,
    PLACES: PLACES,
    list: [],           // every log and stone that can be lifted
    cur: null,          // the one lifted now: { p, k, to, t, shown, far }
    tapped: null,       // she tapped this one, so it wins over NET there
    hinted: false,
    queue: [],          // things to tell her, one after another: [text, ms, keep]
    showing: null,
    qWait: 0,

    /* ---------- the saved part ---------- */
    data: function () {
      var d = GG.Save.data;
      if (!d.under || typeof d.under !== 'object') d.under = { found: {}, turned: 0, back: 0 };
      if (!d.under.found || typeof d.under.found !== 'object') d.under.found = {};
      if (!(d.under.turned >= 0)) d.under.turned = 0;
      if (!(d.under.back >= 0)) d.under.back = 0;
      return d.under;
    },
    peek: function () {
      var d = GG.Save.data.under;
      return d && typeof d === 'object' && d.found && typeof d.found === 'object' ? d : { found: {}, turned: 0, back: 0 };
    },
    foundCount: function () {
      var f = this.peek().found, n = 0;
      for (var i = 0; i < IDS.length; i++) if (f[IDS[i]]) n++;
      return n;
    },

    /* ---------- which ones can be lifted ---------- */
    build: function () {
      var W = GG.World, out = [];
      this.list = out; this.cur = null; this.tapped = null;
      if (!W || !W.props) return;
      for (var i = 0; i < W.props.length; i++) {
        var p = W.props[i], place = null;
        if (p.type === 'log') place = 'log';
        else if ((p.type === 'rock' || p.type === 'basalt') && p.r <= 24) {
          var bm = W.biomeAt(p.x, p.y);
          if (bm === 'riverbank' || bm === 'hill') place = bm;
          else if (bm === 'desert' && p.type === 'basalt') place = 'desert';
          if (place && (W.isWater(p.x, p.y + 2) || W.isWater(p.x - p.r, p.y) || W.isWater(p.x + p.r, p.y))) place = null;
        }
        if (!place) continue;
        p._place = place;
        p._kind = place === 'log' ? 'log' : 'stone';
        out.push(p);
      }
    },
    /* the middle of the patch of ground it hides */
    spot: function (p) { return { x: p.x, y: p.y - p.r * (p._kind === 'log' ? 0.22 : 0.28) }; },
    edge: function (p) { return p._kind === 'log' ? p.r * 1.02 : p.r * 0.92; },
    looked: function (p) { return p._day === GG.Time.day; },

    /* the world can be made again (a new game), so check it is still ours */
    ensure: function () {
      var W = GG.World;
      if (W && W.props && this._props !== W.props) { this._props = W.props; this.build(); }
    },
    near: function (P) {
      this.ensure();
      var best = null, bd = 1e9;
      for (var i = 0; i < this.list.length; i++) {
        var p = this.list[i];
        var dx = P.x - p.x;
        if (dx > 90 || dx < -90) continue;
        var s = this.spot(p), dy = (P.y - s.y) * 1.25;
        if (dy > 90 || dy < -90) continue;
        var d = Math.sqrt(dx * dx + dy * dy) - this.edge(p);
        if (d > REACH) continue;
        if (this.looked(p) && !(this.cur && this.cur.p === p && this.cur.to === 1) && p !== this.tapped) continue;
        if (d < bd) { bd = d; best = p; }
      }
      return best;
    },
    at: function (x, y) {
      this.ensure();
      for (var i = 0; i < this.list.length; i++) {
        var p = this.list[i], s = this.spot(p), e = this.edge(p);
        var dx = (x - s.x) / (e + 4), dy = (y - s.y) / (p.r * 0.75 + 6);
        if (dx * dx + dy * dy < 1) return p;
      }
      return null;
    },
    /* where to stand to look: to one side, so she does not hide the patch
       with herself; the side she is already on comes first */
    front: function (p, P) {
      var W = GG.World, s = this.spot(p), e = this.edge(p), side = e + 18;
      var lr = (P && P.x > s.x) ? [[side, 6], [-side, 6]] : [[-side, 6], [side, 6]];
      var tries = lr.concat([[0, p.r * 0.45 + 16], [0, -p.r - 14]]);
      for (var i = 0; i < tries.length; i++) {
        var x = s.x + tries[i][0], y = s.y + tries[i][1];
        if (!W.blocked(x, y, 8) && !W.isWater(x, y)) return { x: x, y: y };
      }
      return { x: s.x, y: s.y + p.r * 0.45 + 16 };
    },

    /* ---------- the button and the prompt ---------- */
    labelOf: function (p) {
      if (this.cur && this.cur.p === p && this.cur.to === 1) return ['BACK', p._kind === 'log' ? 'roll it back' : 'put it back'];
      return ['LOOK', p._kind === 'log' ? 'under the log' : 'under the stone'];
    },
    promptOf: function (p) {
      if (this.cur && this.cur.p === p && this.cur.to === 1)
        return p._kind === 'log' ? 'Tap to roll the log back gently' : 'Tap to put the stone back gently';
      if (this.looked(p)) return 'You looked under this one today. Let them settle';
      return p._kind === 'log' ? 'Tap to look under the log' : 'Tap to look under the stone';
    },
    act: function (p) {
      GG.Input.clearTarget();
      this.tapped = null;
      var c = this.cur;
      if (c && c.p === p && c.to === 1) { this.putBack(true); return; }
      if (this.looked(p)) {
        GG.Sfx.click();
        this.say('You already looked under this one today. Let them settle, and try another ' + (p._kind === 'log' ? 'log.' : 'stone.'), 3400, true);
        return;
      }
      if (c) this.putBack(false, true);
      this.lift(p);
      /* standing right in front of it, she would cover the patch: step aside */
      var P = GG.Player, sp = this.spot(p), e = this.edge(p);
      if (P && Math.abs(P.x - sp.x) < e + 12 && P.y > sp.y - 12 && P.y < sp.y + 64) {
        var f = this.front(p, P);
        if (Math.abs(f.x - sp.x) > e) GG.Input.walkTo(f.x, f.y);
      }
      if (this.cur) this.cur.face = true;
    },

    /* ---------- lifting it and putting it back ---------- */
    lift: function (p) {
      var D = this.data();
      D.turned++;
      p._day = GG.Time.day;
      this.cur = { p: p, k: 0, to: 1, t: 0, shown: false, far: false, vis: [], first: D.turned === 1 };
      /* only the new finds are kept; a hint or a reminder is stale now */
      this.queue = this.queue.filter(function (q) { return q[2]; });
      GG.Sfx.place();
      GG.Save.save();
    },
    putBack: function (byHer, quick) {
      var c = this.cur;
      if (!c || c.to === 0) return;
      c.to = 0;
      if (quick) c.k = 0;
      GG.Sfx.place();
      if (byHer) {
        var D = this.data();
        D.back++;
        if (D.back === 1) this.say('Thank you! You put it back the way it was, so it stays dark and damp under there.', 4200);
        GG.Save.save();
        if (GG.Favours) GG.Favours.note('putback');   // v1.31
      }
    },

    /* the creatures she finds when it comes up */
    reveal: function (c) {
      var p = c.p, C = GG.Critters, D = this.data(), i;
      var pool = [], ids = PLACES[p._place] || [];
      for (i = 0; i < ids.length; i++) {
        var d = GG.BUG_BY_ID[ids[i]];
        if (d) pool.push({ b: d, w: 1 / Math.pow(d.rarity, 1.5) });
      }
      var n = Math.random() < 0.1 ? 0 : (Math.random() < 0.35 ? 1 : (Math.random() < 0.65 ? 2 : 3));
      var picks = [];
      while (picks.length < n && pool.length) {
        var fresh = pool.filter(function (q) { return !D.found[q.b.id]; });
        var def = C.pickWeighted(fresh.length && Math.random() < 0.6 ? fresh : pool);
        if (!def) break;
        picks.push(def);
        pool = pool.filter(function (q) { return q.b !== def; });
      }
      var s = this.spot(p), e = this.edge(p), names = [], fresh2 = [];
      /* v1.33.2: on a small stone the patch was smaller than a centipede, so
         two finds piled on top of each other and on top of her (Guin: "a
         little buggy"). Now the patch is big enough for who is on it, they
         sit side by side along it, and the long ones are drawn a little
         smaller. */
      var rx = Math.max(e * 0.72, 12 + picks.length * 10), ry = Math.max(p.r * 0.24, 8);
      /* the patch reaches out on the far side of the stone from her, not under her feet */
      var P = GG.Player, hx = s.x;
      if (P && rx > e * 0.72) hx = s.x + (P.x > s.x ? -1 : 1) * (rx - e * 0.72);
      s = { x: hx, y: s.y };
      for (i = 0; i < picks.length; i++) {
        var slot = picks.length < 2 ? 0 : (i / (picks.length - 1)) * 2 - 1;
        var x = s.x + slot * rx * 0.7, y = s.y + GG.rand(-0.3, 0.3) * ry;
        C.add(picks[i], x, y);
        var v = C.list[C.list.length - 1];
        v.z = 0; v.baseZ = 0;
        v.ss = LONG[picks[i].art && picks[i].art.shape] ? 0.72 : 0.95;
        v.underHome = { x: s.x, y: s.y, rx: rx, ry: ry };
        v.underHold = GG.rand(10, 15);
        c.vis.push(v);
        names.push(art(picks[i].name));
        if (!D.found[picks[i].id]) { D.found[picks[i].id] = { day: GG.Time.day }; fresh2.push(picks[i]); }
      }
      var what = p._kind === 'log' ? 'Under the log' : 'Under the stone';
      var msg = !names.length
        ? what + ', nobody is home this time. Just damp soil, roots and white threads of fungus, which help old wood turn back into soil.'
        : what + ': ' + listOf(names) + '!';
      /* the first time, the one rule that matters most */
      if (c.first) msg += ' When you are done, put it back the way it was, so their home stays dark and damp.';
      this.say(msg, c.first ? 6200 : (names.length ? 3200 : 5200), true);
      for (i = 0; i < fresh2.length; i++) {
        this.say('New! ' + fresh2[i].name + '. ' + LINES[fresh2[i].id] + ' (' + this.foundCount() + ' of ' + IDS.length +
          ' found under logs and stones)', 7000, false, true);
      }
      if (fresh2.length) GG.Sfx.unlocked();
      GG.Save.save();
    },

    /* tell her things one at a time, so nothing is lost */
    say: function (msg, ms, now, keep) {
      /* an answer to what she just did shows straight away; the rest waits
         its turn. A new find cut short comes round again after it. */
      if (now) {
        if (this.showing && this.showing[2] && this.qWait > 0.6) this.queue.unshift(this.showing);
        this.showing = null;
        GG.UI.toast(msg, ms); this.qWait = ms / 1000 + 0.2;
        return;
      }
      this.queue.push([msg, ms, !!keep]);
    },

    update: function (dt, P) {
      this.ensure();
      if (this.qWait > 0) this.qWait -= dt;
      if (this.qWait <= 0 && this.queue.length && !GG.UI.anyOpen()) {
        var q = this.queue.shift();
        this.showing = q;
        GG.UI.toast(q[0], q[1]);
        this.qWait = q[1] / 1000 + 0.2;
      }
      if (this.tapped && !GG.Input.moveTarget && this.near(P) !== this.tapped) this.tapped = null;
      /* the first time she is beside one, tell her what she can do */
      if (!this.hinted && !this.cur && !(this.peek().turned > 0)) {
        var h = this.near(P);
        if (h && !GG.UI.anyOpen()) {
          this.hinted = true;
          this.say((h._kind === 'log' ? 'Fallen logs' : 'Flat stones') +
            ' are homes for small creatures. Tap one to lift it and look underneath!', 4400);
        }
      }
      var c = this.cur;
      if (!c) return;
      var step = dt / ROLL_TIME;
      if (c.to === 1) {
        c.k = Math.min(1, c.k + step);
        if (c.k >= 1 && !c.shown) { c.shown = true; this.reveal(c); }
        var s = this.spot(c.p), far = GG.dist(P.x, P.y, s.x, s.y);
        /* once she is there, she turns to look at it */
        if (c.face && !GG.Input.moveTarget) {
          c.face = false;
          if (far > 4 && far < 120) {
            var a = Math.atan2(s.y - P.y, s.x - P.x);
            P.angle = a;
            P.dir = (a > -Math.PI / 4 && a <= Math.PI / 4) ? 'right' : (a > Math.PI / 4 && a <= 3 * Math.PI / 4) ? 'down' :
              (a > -3 * Math.PI / 4 && a <= -Math.PI / 4) ? 'up' : 'left';
          }
        }
        if (far > 190 && !c.far) {
          c.far = true;
          this.say('Remember to put the ' + (c.p._kind === 'log' ? 'log' : 'stone') +
            ' back, so the creatures under it do not dry out.', 4200, true);
        }
        if (far > 460) this.putBack(false);
      } else {
        c.k = Math.max(0, c.k - step);
        /* whoever is still on the patch goes back under as it comes down */
        if (c.k < 0.6) this.tuck(c);
        if (c.k <= 0) { this.tuck(c); this.cur = null; }
      }
      this.watch(c, dt);
    },
    /* the ones she found stay on their patch a little while, then wander off */
    watch: function (c, dt) {
      var C = GG.Critters;
      for (var i = c.vis.length - 1; i >= 0; i--) {
        var v = c.vis[i];
        if (C.list.indexOf(v) < 0) { c.vis.splice(i, 1); continue; }
        if (!v.underHome) { c.vis.splice(i, 1); continue; }
        v.underHold -= dt;
        if (v.underHold <= 0) { v.underHome = null; c.vis.splice(i, 1); }
      }
    },
    tuck: function (c) {
      var C = GG.Critters;
      for (var i = c.vis.length - 1; i >= 0; i--) {
        var v = c.vis[i], j = C.list.indexOf(v);
        if (j >= 0 && v.underHome) C.list.splice(j, 1);
      }
      c.vis.length = 0;
    },

    /* keep one she found on its patch: it ambles about, slowly */
    pull: function (b, dt) {
      var h = b.underHome;
      b.z = 0; b.alert = 0; b.flee = 0;
      var dx = (b.x - h.x) / h.rx, dy = (b.y - h.y) / h.ry;
      /* an amble, not a dash (v1.33.2: the centipede used to race about) */
      var sp = Math.min((b.def.speed || 14) * 0.35, 16);
      if (dx * dx + dy * dy > 1) {
        var a = Math.atan2(h.y - b.y, h.x - b.x);
        b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp;
      } else {
        b.vx *= 0.5; b.vy *= 0.5;
      }
      /* and no climbing over each other: two that get close step apart */
      var c = this.cur;
      if (c && c.vis) {
        for (var i = 0; i < c.vis.length; i++) {
          var o = c.vis[i];
          if (o === b || !o.underHome) continue;
          var ox = b.x - o.x, oy = b.y - o.y, d = Math.sqrt(ox * ox + oy * oy);
          if (d < 18) {
            if (d < 0.01) { ox = 1; oy = 0; d = 1; }
            /* step apart at once, and keep walking apart a moment */
            var push = (18 - d) * 0.5;
            b.x += ox / d * push; b.y += oy / d * push * 0.5;
            b.vx += ox / d * sp * 1.2; b.vy += oy / d * sp * 0.6;
          }
        }
      }
      /* and they keep a step away from her boots */
      var Pl = GG.Player;
      if (Pl) {
        var px = b.x - Pl.x, py = b.y - Pl.y, pd = Math.sqrt(px * px + py * py);
        if (pd < 26 && pd > 0.01) { b.vx += px / pd * sp * 1.5; b.vy += py / pd * sp * 1.5; }
      }
      if (b.ss == null) b.ss = LONG[b.def.art && b.def.art.shape] ? 0.72 : 0.95;
    },

    /* ---------- drawing ---------- */
    lift_: function (p) { return p._kind === 'log' ? p.r * 0.8 : p.r * 0.85; },
    drawPatch: function (c, x, y, p, k) {
      var s = p.r * (p._kind === 'log' ? 0.22 : 0.28);
      var cx = x, cy = y - s, rx = this.edge(p) * 0.95, ry = p.r * 0.3;
      var seed = p.seed || 0.5;
      c.save();
      c.globalAlpha = Math.min(1, k * 1.6);
      c.fillStyle = '#5b4631';
      c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, TAU); c.fill();
      c.fillStyle = '#3f2f21';
      c.beginPath(); c.ellipse(cx, cy + ry * 0.1, rx * 0.84, ry * 0.72, 0, 0, TAU); c.fill();
      /* pale threads of fungus, and roots */
      c.strokeStyle = 'rgba(240,233,214,0.55)'; c.lineWidth = 0.8;
      c.beginPath();
      for (var i = 0; i < 4; i++) {
        var a = seed * 9 + i * 1.7, sx = cx + Math.cos(a) * rx * 0.5, sy = cy + Math.sin(a) * ry * 0.45;
        c.moveTo(sx, sy);
        c.quadraticCurveTo(sx + rx * 0.2, sy - ry * 0.3, sx + rx * 0.32 * (i % 2 ? -1 : 1), sy + ry * 0.12);
      }
      c.stroke();
      c.strokeStyle = 'rgba(150,112,72,0.8)'; c.lineWidth = 1.2;
      pen(c, cx - rx * 0.7, cy - ry * 0.2); c.quadraticCurveTo(cx - rx * 0.3, cy + ry * 0.3, cx + rx * 0.1, cy + ry * 0.05);
      c.stroke();
      /* a few little pebbles */
      c.fillStyle = '#8a7a66';
      for (var j = 0; j < 3; j++) {
        var b = seed * 13 + j * 2.3;
        c.beginPath(); c.ellipse(cx + Math.cos(b) * rx * 0.6, cy + Math.sin(b) * ry * 0.5, 1.6, 1.1, 0, 0, TAU); c.fill();
      }
      c.restore();
    },
    wrap: function (type) {
      var orig = GG.Props && GG.Props[type];
      if (!orig || orig._under) return;
      var self = this;
      var w = function (c, x, y, r, t, seed, col, p) {
        var u = p && self.cur && self.cur.p === p ? self.cur : null;
        if (!u || u.k <= 0) return orig.apply(this, arguments);
        var k = ease(u.k);
        self.drawPatch(c, x, y, p, k);
        return orig.call(this, c, x, y - self.lift_(p) * k, r, t, seed, col, p);
      };
      w._under = true;
      GG.Props[type] = w;
    },

    init: function () {
      this.wrap('log'); this.wrap('rock'); this.wrap('basalt');
      this.ensure();
    }
  };
})(window.GG = window.GG || {});
