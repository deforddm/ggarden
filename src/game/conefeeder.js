/* Guin's Garden - v1.45: Pine cone feeders.

   In winter (December to February, as for the snow) pine cones lie under
   some of the pines in the woods. She can carry three. By the big tree next
   to her house the main button says MAKE: she makes a pine cone bird feeder
   the way the Natural History Museum shows it (soft lard and birdseed pushed
   in between the scales, set hard, hung on a string) and hangs it on the
   tree. Up to three hang there. Chickadees and nuthatches come to eat, and a
   junco picks up the seeds they drop underneath. The birds eat a feeder in
   about a day and a half; then she takes it down and the cone goes back in
   her pocket to clean and fill again.

   Sources:
   - Natural History Museum, "How to make fat balls for birds": "lard (or
     suet, if you prefer)", birdseed, pine cones, twine; "Bring the lard up
     to room temperature"; "tie a long piece of twine around the bottom of
     each one"; "Gradually mix the lard with the birdseed until it all
     sticks together"; "Push the fat ball mix between the pine cone scales";
     "Refrigerate your fat balls until the lard has set"; "Hang the fat
     balls in a quiet and sheltered area"; keep feeders away from where cats
     may lurk but "within a short distance of trees or bushes"; "clean the
     pine cone in boiling water before reusing it"; small birds "can lose a
     substantial amount of bodyweight overnight"; fat left after cooking
     meat "tends to smear" and on feathers "wrecks their waterproofing and
     insulating qualities".
   - RSPB Cymru, "Put on a festive feast for garden birds this Christmas but
     avoid killer turkey fat": cooked turkey fat "remains soft even when
     cooled" and "could easily smear onto birds' feathers and ruin their
     water-proofing and insulating qualities"; it is "an ideal breeding
     ground for salmonella and other food poisoning bacteria"; "High levels
     of salt are toxic to garden birds".
   - Cornell Lab of Ornithology, "Winter Bird Feeding": "You can attract
     insect-eating birds such as chickadees, woodpeckers, and nuthatches to
     your yard by offering peanut butter or suet (beef fat)"; "Birds in cold
     climates especially appreciate these high-energy foods"; "Suet can
     quickly become rancid in warm weather".
   - Project FeederWatch, "Suet cage": feeders reached from underneath
     "allow woodpeckers, nuthatches, and chickadees to feed by clinging
     upside down".

   Saved: Save.data.cones = { have, made, feeders: [{ slot, at }], day,
   picked: [pine numbers], seen: { id: 1 }, paidDay, paid, hinted }. */
(function (GG) {
  'use strict';
  var MAX_HAVE = 3, SLOTS = 3, LAST = 36 * 60;   // a feeder lasts 36 game hours
  var REACH_PINE = 30, REACH_TREE = 70, PAY = 3, PAY_DAY = 2, PAY_BIRD = 2;
  var HOOKS = [[-0.66, -0.66, 15], [0.62, -0.72, 12], [0.12, -0.5, 18]];   // x, hook y (times r), string length
  var STEPS = [
    { btn: 'Warm the lard', say: 'First let the lard warm up until it is soft enough to mix. You can use suet instead.',
      fact: 'Never use fat left over from cooking meat, like the Christmas turkey. It stays soft, smears on to birds\u2019 feathers and spoils their waterproofing and warmth. It can grow germs too, and it is far too salty for birds.' },
    { btn: 'Mix in the seed', say: 'Mix birdseed into the soft lard, a little at a time, until it all sticks together.',
      fact: 'Birds in cold places really need high-energy food like this. Chickadees, nuthatches and woodpeckers all come for fat.' },
    { btn: 'Fill the cone', say: 'Tie a long string round the bottom of the pine cone. Then push the mix in between its scales.',
      fact: 'Packed into the cone, the fat needs no holder at all: the pine cone is the holder.' },
    { btn: 'Let it set', say: 'Put it in the fridge until the fat has set hard.',
      fact: 'Small birds can lose a lot of their weight in one cold night, so a good breakfast really helps them.' },
    { btn: 'Hang it up', say: 'It is ready! Hang it on the tree by your house.',
      fact: 'Hang a feeder in a quiet, sheltered spot near trees or bushes, so birds can dive for cover, and away from where cats lurk.' }
  ];
  var BIRDS = {
    chickadee: 'A Black-capped Chickadee has found your pine cone feeder! Chickadees love fat in winter: it is just the high-energy food they need on cold days.',
    red_breasted_nuthatch: 'A Red-breasted Nuthatch has found your pine cone feeder! Nuthatches can feed clinging upside down, and so can chickadees.',
    dark_eyed_junco: 'A Dark-eyed Junco is under your feeder, picking up the seeds the other birds drop.'
  };

  function def(id) { return GG.ANIMAL_BY_ID ? GG.ANIMAL_BY_ID[id] : null; }
  function nowMin() { return GG.Time.day * 1440 + GG.Time.minutes; }

  /* the little pictures, painted once */
  var pics = {};
  function pic(kind) {
    if (pics[kind]) return pics[kind];
    var S = 3, cv = document.createElement('canvas');
    cv.width = 14 * S; cv.height = 18 * S;
    var g = cv.getContext('2d');
    g.scale(S, S);
    if (kind === 'ground') {
      /* a cone lying on its side */
      g.translate(7, 10); g.rotate(-1.25);
      coneShape(g, 0, 0, 1, 0);
    } else {
      /* hanging, filled (1), half eaten (0.5) or nearly bare (0.15) */
      coneShape(g, 7, 9, 1, kind);
    }
    pics[kind] = cv;
    return cv;
  }
  /* a pine cone: rows of scales, darker at the edges. fill: how much of the
     fat and seed is left in it */
  function coneShape(g, x, y, s, fill) {
    var rows = 5, i, k;
    for (i = 0; i < rows; i++) {
      var yy = y - 5.5 + i * 2.6, w = 2.2 + Math.sin((i + 0.6) / rows * Math.PI) * 2.6;
      for (k = -1; k <= 1; k++) {
        var xx = x + k * w * 0.62;
        g.fillStyle = k ? '#7a4a24' : '#94602f';
        g.beginPath(); g.ellipse(xx, yy, w * 0.48, 1.7, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = 'rgba(40,20,8,0.45)';
        g.beginPath(); g.ellipse(xx, yy + 0.9, w * 0.4, 0.6, 0, 0, Math.PI * 2); g.fill();
      }
    }
    if (fill) {
      /* white fat between the scales, freckled with seed */
      var n = Math.round(14 * fill);
      for (i = 0; i < n; i++) {
        var a = GG.hash2(i, 3, 771), b = GG.hash2(i, 5, 772);
        var fx = x + (a - 0.5) * 7.4, fy = y - 5 + b * 10.5;
        g.fillStyle = '#f3ecd9';
        g.beginPath(); g.ellipse(fx, fy, 1.5, 1.1, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = GG.hash2(i, 7, 773) < 0.5 ? '#5b4630' : '#c9a25e';
        g.fillRect(fx - 0.5, fy - 0.4, 1, 0.8);
      }
    }
    /* the string */
    g.strokeStyle = '#d8cdb4'; g.lineWidth = 0.6;
    g.beginPath(); g.moveTo(x, y - 6.4); g.lineTo(x, y - 9); g.stroke();
  }

  var CF = GG.ConeFeeder = {
    visits: [],          // birds at the feeders now
    _pos: [],            // where each feeder was drawn this frame (not saved)
    _tree: null, _pines: null, _clock: 6, _hintT: 0,
    data: function () {
      var d = GG.Save.data;
      if (!d.cones || typeof d.cones !== 'object') d.cones = {};
      var c = d.cones;
      if (!(c.have >= 0)) c.have = 0;
      if (!(c.made >= 0)) c.made = 0;
      if (!Array.isArray(c.feeders)) c.feeders = [];
      if (!Array.isArray(c.picked)) c.picked = [];
      if (!c.seen || typeof c.seen !== 'object') c.seen = {};
      if (typeof c.day !== 'number') c.day = -1;
      if (c.day !== GG.Time.day) { c.day = GG.Time.day; c.picked = []; }
      return c;
    },
    season: function () { return !!(GG.Snow && GG.Snow.season()); },
    /* the big tree next to her house */
    tree: function () {
      if (this._tree !== null) return this._tree;
      var W = GG.World, H = W && W.HOUSE, best = null, bd = 1e9;
      (W && W.props || []).forEach(function (p) {
        if (p.type !== 'tree' || !H) return;
        var d = Math.hypot(p.x - H.x, p.y - H.y);
        if (d < bd && d < 420) { bd = d; best = p; }
      });
      return (this._tree = best);
    },
    pines: function () {
      if (!this._pines) this._pines = (GG.World && GG.World.props || []).filter(function (q) { return q.type === 'pine'; });
      return this._pines;
    },
    /* about two pines in five have a cone under them each day */
    hasCone: function (i) {
      var D = this.data();
      return GG.hash2(i, GG.Time.day, 6601) < 0.4 && D.picked.indexOf(i) < 0;
    },
    conePos: function (p, i) {
      var side = GG.hash2(i, 3, 6602) < 0.5 ? -1 : 1;
      return { x: p.x + side * p.r * (0.55 + GG.hash2(i, 4, 6603) * 0.25), y: p.y + 3 + GG.hash2(i, 5, 6604) * 5, flip: side };
    },
    /* what the button can do here: pick up a cone, or make a feeder */
    near: function (P) {
      if (!this.season()) return null;
      var D = this.data();
      var T = this.tree();
      if (T && D.have > 0 && D.feeders.length < SLOTS) {
        var dx = P.x - T.x, dy = P.y - T.y;
        if (dx * dx + dy * dy < REACH_TREE * REACH_TREE) return { make: true, p: T };
      }
      if (D.have >= MAX_HAVE) return null;
      var L = this.pines(), best = null, bd = 1e9;
      for (var i = 0; i < L.length; i++) {
        var p = L[i], ddx = P.x - p.x, ddy = P.y - p.y;
        if (ddx > 90 || ddx < -90 || ddy > 60 || ddy < -60) continue;
        if (!this.hasCone(i)) continue;
        var cp = this.conePos(p, i), d = Math.hypot(P.x - cp.x, P.y - cp.y);
        if (d < REACH_PINE && d < bd) { bd = d; best = { pick: true, p: p, i: i }; }
      }
      return best;
    },
    labelOf: function (a) { return a && a.make ? ['MAKE', 'a bird feeder'] : ['CONE', 'pick it up']; },
    promptOf: function (a) {
      return a && a.make ? 'Tap to make a pine cone bird feeder for this tree'
        : 'Tap to pick up the pine cone under this pine';
    },
    act: function (a) {
      GG.Input.clearTarget();
      if (!a) return;
      if (a.make) { this.open(); return; }
      var D = this.data();
      D.picked.push(a.i);
      D.have = Math.min(MAX_HAVE, D.have + 1);
      GG.Save.save();
      if (GG.Sfx.pick) GG.Sfx.pick(); else GG.Sfx.click();
      GG.UI.toast(D.have === 1 && !D.made
        ? 'A pine cone! Take it to the big tree by your house and you can make a bird feeder out of it.'
        : 'A pine cone! You have ' + D.have + (D.have === MAX_HAVE ? ', as many as you can carry.' : '.'), 3600);
    },

    /* ---- the card ---- */
    step: 0,
    open: function () {
      this.step = 0;
      GG.UI.open('screen-cone');
      this.render();
    },
    next: function () {
      if (this.step < STEPS.length - 1) {
        this.step++;
        GG.Sfx.click();
        this.render();
        return;
      }
      this.hang();
    },
    hang: function () {
      var D = this.data();
      if (D.have <= 0 || D.feeders.length >= SLOTS) { GG.UI.close('screen-cone'); return; }
      var used = {}, slot = 0;
      D.feeders.forEach(function (f) { used[f.slot] = 1; });
      while (used[slot]) slot++;
      D.have--;
      D.made++;
      D.feeders.push({ slot: slot, at: nowMin() });
      var pay = 0;
      if (D.paidDay !== GG.Time.day) { D.paidDay = GG.Time.day; D.paid = 0; }
      if (D.paid < PAY_DAY) { pay = PAY; D.paid++; GG.Save.data.sparkles += pay; }
      GG.Save.save();
      GG.UI.close('screen-cone');
      if (pay && GG.Sfx.coin) GG.Sfx.coin(); else if (GG.Sfx.place) GG.Sfx.place(); else GG.Sfx.click();
      GG.UI.toast('Your pine cone feeder is up! ' + STEPS[4].fact + (pay ? ' \u2726 +' + pay : ''), 5600);
      this._clock = 2;   // the first bird comes soon
    },
    render: function () {
      var st = STEPS[this.step];
      var $ = GG.$;
      $('cf-step').textContent = 'Step ' + (this.step + 1) + ' of ' + STEPS.length;
      $('cf-say').textContent = st.say;
      $('cf-fact').textContent = st.fact;
      $('cf-go').textContent = st.btn;
      this.drawStage($('cf-stage'));
      var D = this.data();
      $('cf-count').textContent = 'Pine cones in your pocket: ' + D.have + '. Feeders on the tree: ' + D.feeders.length + ' of ' + SLOTS + '.';
    },
    drawStage: function (cv) {
      if (!cv || !cv.getContext) return;
      var g = cv.getContext('2d'), W = cv.width, H = cv.height, s = this.step;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, W, H);
      /* the kitchen table */
      var gr = g.createLinearGradient(0, 0, 0, H);
      gr.addColorStop(0, '#fbeedd'); gr.addColorStop(0.62, '#f3dcc0'); gr.addColorStop(0.62, '#c99a6b'); gr.addColorStop(1, '#a87a4f');
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.strokeStyle = 'rgba(90,55,25,0.25)'; g.lineWidth = 2;
      for (var k = 0; k < 4; k++) { g.beginPath(); g.moveTo(0, H * 0.7 + k * 22); g.lineTo(W, H * 0.7 + k * 22); g.stroke(); }
      /* the bowl, with lard in it (soft from step 2, seedy from step 2 on) */
      var bx = 170, by = H * 0.66;
      g.fillStyle = '#e8f0f4';
      g.beginPath(); g.ellipse(bx, by - 18, 92, 24, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#9fc3d6';
      g.beginPath(); g.moveTo(bx - 92, by - 18); g.quadraticCurveTo(bx, by + 70, bx + 92, by - 18); g.closePath(); g.fill();
      g.fillStyle = '#c9dde8';
      g.beginPath(); g.ellipse(bx, by - 18, 80, 18, 0, 0, Math.PI * 2); g.fill();
      /* the picture shows things as they are before this step's job */
      if (s < 3) {
        g.fillStyle = '#f6efe0';
        if (s === 0) { g.fillRect(bx - 34, by - 40, 68, 30); g.fillStyle = 'rgba(0,0,0,0.06)'; g.fillRect(bx - 34, by - 16, 68, 6); }
        else { g.beginPath(); g.ellipse(bx, by - 20, 62, 14, 0, 0, Math.PI * 2); g.fill(); }
        if (s === 2) {
          for (var i = 0; i < 70; i++) {
            var a = GG.hash2(i, 1, 881) * Math.PI * 2, rr = Math.sqrt(GG.hash2(i, 2, 882));
            g.fillStyle = GG.hash2(i, 3, 883) < 0.5 ? '#5b4630' : '#c9a25e';
            g.fillRect(bx + Math.cos(a) * rr * 58 - 2, by - 20 + Math.sin(a) * rr * 12 - 1, 4, 2.6);
          }
        }
      }
      /* the seed jar */
      if (s <= 1) {
        g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(330, by - 92, 70, 84);
        g.fillStyle = '#c9a25e'; g.fillRect(334, by - 60, 62, 50);
        for (var j = 0; j < 40; j++) { g.fillStyle = j % 2 ? '#5b4630' : '#e0c27e'; g.fillRect(336 + GG.hash2(j, 1, 884) * 56, by - 58 + GG.hash2(j, 2, 885) * 46, 4, 2.4); }
        g.fillStyle = '#b5583a'; g.fillRect(328, by - 100, 74, 12);
      }
      /* the pine cone: bare, then on its string, then filled */
      var cx = 470, cyy = H * 0.5;
      if (s >= 2) {
        g.strokeStyle = '#d8cdb4'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(cx, cyy - 64); g.bezierCurveTo(cx + 10, cyy - 110, cx + 60, cyy - 120, cx + 70, cyy - 90); g.stroke();
      }
      g.save();
      g.translate(cx, cyy); g.scale(7.2, 7.2);
      coneShape(g, 0, 0, 1, s >= 3 ? 1 : 0);
      g.restore();
      if (s === 4) {
        /* set hard and ready: a frosty sparkle from the fridge, and a
           chickadee already looking */
        g.fillStyle = '#ffffff';
        [[-56, -40], [50, -24], [-40, 50], [44, 52]].forEach(function (q) {
          g.beginPath(); g.moveTo(cx + q[0], cyy + q[1] - 9); g.lineTo(cx + q[0] + 3, cyy + q[1]); g.lineTo(cx + q[0], cyy + q[1] + 9); g.lineTo(cx + q[0] - 3, cyy + q[1]); g.closePath(); g.fill();
        });
        var A = def('chickadee');
        if (A && GG.AnimalArt) GG.AnimalArt.draw(g, A, 560, H * 0.66, 2.2 / (A.size || 1) * 1.0, true, 0, 0, null);
      }
    },

    /* ---- the world ---- */
    hookOf: function (f) {
      var T = this.tree(), h = HOOKS[f.slot % HOOKS.length];
      return { x: T.x + h[0] * T.r, y: T.y + h[1] * T.r, len: h[2] };
    },
    foodOf: function (f) { return GG.clamp(1 - (nowMin() - f.at) / LAST, 0, 1); },
    update: function (dt) {
      if (!GG.World || !this.tree()) return;
      var D = GG.Save.data.cones;
      if (!D || !D.feeders || !D.feeders.length) { if (this.visits.length) this.visits.length = 0; this.hint(dt); return; }
      D = this.data();
      /* out of season: fat goes off in warm weather, so the feeders come down */
      if (!this.season()) {
        var back = D.feeders.length;
        D.feeders = []; D.have = Math.min(MAX_HAVE, D.have + back);
        this.visits.length = 0;
        GG.Save.save();
        if (!GG.UI.anyOpen()) GG.UI.toast('Winter is over, so you take your pine cone feeders down: fat can quickly go bad in warm weather. The cones are back in your pocket for next winter.', 6000);
        return;
      }
      /* an empty feeder comes down */
      for (var i = D.feeders.length - 1; i >= 0; i--) {
        if (this.foodOf(D.feeders[i]) > 0) continue;
        if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) break;
        D.feeders.splice(i, 1);
        D.have = Math.min(MAX_HAVE, D.have + 1);
        GG.Save.save();
        GG.UI.toast('The birds have eaten every bit of one of your pine cone feeders, so you take it down. A grown-up can clean the cone in boiling water, and then you can fill it again.', 6000);
        break;
      }
      /* birds come in the daytime, while she is close enough to see */
      var Vs = this.visits;
      for (var v = Vs.length - 1; v >= 0; v--) {
        var b = Vs[v];
        b.t += dt;
        if (b.t > b.dur + 0.7) Vs.splice(v, 1);
      }
      var T = this.tree(), P = GG.Player;
      var day = GG.FeederWatch && GG.FeederWatch.daytime ? GG.FeederWatch.daytime() : true;
      if (!day || !D.feeders.length || Math.abs(P.x - T.x) > 700 || Math.abs(P.y - T.y) > 600) return;
      this._clock -= dt;
      if (this._clock > 0) return;
      this._clock = 5 + Math.random() * 9;
      var f = D.feeders[(Math.random() * D.feeders.length) | 0];
      var r = Math.random(), id = r < 0.5 ? 'chickadee' : (r < 0.82 ? 'red_breasted_nuthatch' : 'dark_eyed_junco');
      if (!def(id)) return;
      for (var q = 0; q < Vs.length; q++) if (Vs[q].f === f && id !== 'dark_eyed_junco' && Vs[q].id !== 'dark_eyed_junco') return;   // one at a time on a cone
      var flip = Math.random() < 0.5;
      Vs.push({ id: id, f: f, t: 0, dur: id === 'dark_eyed_junco' ? 6 + Math.random() * 5 : 2.5 + Math.random() * 3.5,
        left: flip, down: id === 'red_breasted_nuthatch' && Math.random() < 0.6, gx: (Math.random() - 0.5) * 30 });
      /* a new kind of visitor */
      if (!D.seen[id] && !GG.UI.anyOpen()) {
        D.seen[id] = 1;
        GG.Save.data.sparkles += PAY_BIRD;
        GG.Save.save();
        if (GG.Sfx.animalCall) GG.Sfx.animalCall('songbird', id); else if (GG.Sfx.coin) GG.Sfx.coin();
        GG.UI.toast(BIRDS[id] + ' \u2726 +' + PAY_BIRD, 5600);
      }
    },
    /* the first time she is by the tree in winter with no cone */
    hint: function () {
      var D = GG.Save.data.cones;
      if (D && D.hinted) return;
      if (!this.season() || GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      var T = this.tree(), P = GG.Player;
      if (!T || Math.abs(P.x - T.x) > 90 || Math.abs(P.y - T.y) > 70) return;
      D = this.data();
      if (D.have > 0 || D.feeders.length) return;
      D.hinted = true;
      GG.Save.save();
      GG.UI.toast('Birds need lots of energy to get through cold winter days. Find pine cones under the pines in the woods, and you can make bird feeders to hang on this tree.', 6000);
    },
    /* cones lying under the pines on screen */
    drawGround: function (c, cam, vw, vh) {
      if (!this.season()) return;
      var L = this.pines(), img = null, D = this.data();
      if (D.have >= MAX_HAVE) return;
      for (var i = 0; i < L.length; i++) {
        var p = L[i];
        if (p.x < cam.x - 60 || p.x > cam.x + vw + 60 || p.y < cam.y - 20 || p.y > cam.y + vh + 40) continue;
        if (!this.hasCone(i)) continue;
        var cp = this.conePos(p, i);
        img = img || pic('ground');
        c.drawImage(img, cp.x - cam.x - 7, cp.y - cam.y - 12, 14, 18);
      }
    },
    /* the feeders and their visitors stand with the tree, a hair in front */
    collect: function (out, cam) {
      var D = GG.Save.data.cones, T = this.tree();
      if (!D || !D.feeders || !D.feeders.length || !T) return;
      if (T.x < cam.x - 200 || T.x > cam.x + GG.view.w + 200 || T.y < cam.y - 100 || T.y > cam.y + GG.view.h + 300) return;
      var e = this._entry || (this._entry = { y: 0, cone: true });
      e.y = T.y + 0.5;
      out.push(e);
    },
    drawEntry: function (c, e, cam, t) {
      var D = GG.Save.data.cones, T = this.tree();
      if (!D || !T) return;
      this._frame = (this._frame || 0) + 1;
      var sway = Math.sin(t * 0.8 + T.seed * 6) * 2.2;
      for (var i = 0; i < D.feeders.length; i++) {
        var f = D.feeders[i], h = this.hookOf(f), food = this.foodOf(f);
        var sw = Math.sin(t * 1.3 + f.slot * 2) * 1.2;
        var hx = h.x + sway - cam.x, hy = h.y - cam.y, cx = hx + sw, cy = hy + h.len;
        c.strokeStyle = 'rgba(232,222,198,0.95)'; c.lineWidth = 0.8;
        c.beginPath(); c.moveTo(hx, hy); c.lineTo(cx, cy - 6); c.stroke();
        var kind = food > 0.66 ? 1 : (food > 0.33 ? 0.5 : 0.15);
        c.drawImage(pic(kind), cx - 7, cy - 3, 14, 18);
        var ps = this._pos[f.slot] || (this._pos[f.slot] = { x: 0, y: 0 });
        ps.x = cx; ps.y = cy; ps.frame = this._frame;
      }
      /* the birds */
      var Vs = this.visits;
      for (var v = 0; v < Vs.length; v++) {
        var b = Vs[v], A = def(b.id), ps = this._pos[b.f.slot];
        if (!A || !ps || ps.frame !== this._frame) continue;
        var k = b.t < 0.6 ? b.t / 0.6 : (b.t > b.dur ? 1 - (b.t - b.dur) / 0.7 : 1);
        k = GG.clamp(k, 0, 1);
        var ox = (b.left ? -1 : 1) * 70 * (1 - k), oy = -60 * (1 - k);
        var gait = k < 1 ? 1 : (b.id === 'dark_eyed_junco' ? 0.6 : 0);
        if (b.id === 'dark_eyed_junco') {
          GG.AnimalArt.draw(c, A, ps.x + b.gx + ox, T.y - cam.y + 10 + oy, 1.15, b.left, t, gait);
        } else if (b.down) {
          /* clinging to the side of the cone head first, as nuthatches can */
          c.save();
          c.translate(ps.x + (b.left ? -5 : 5) + ox, ps.y + 9 + oy);
          c.rotate((b.left ? -1 : 1) * Math.PI * 0.45);
          GG.AnimalArt.draw(c, A, 0, 0, 1.15, b.left, t, gait);
          c.restore();
        } else {
          GG.AnimalArt.draw(c, A, ps.x + (b.left ? 5 : -5) + ox, ps.y + 4 + oy, 1.15, b.left, t, gait);
        }
      }
    },
    init: function () {
      var go = GG.$('cf-go');
      if (go) go.addEventListener('click', function () { CF.next(); });
    }
  };
})(window.GG = window.GG || {});
