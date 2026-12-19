/* Guin's Garden - v1.47: Sledging.

   When the snow lies deep in winter, a red sledge waits at the top of the
   slope in the Pebble Hills, by the Hills sign. By it the big button says
   SLEDGE, and a card opens with the hill: she sits on the sledge facing
   forward with her feet downhill and her helmet on, and whooshes down a
   clear run, steering through pairs of little flags and catching
   snowflakes on the way, then glides to a stop on the long flat bit at the
   bottom. After each run she walks back up at the side of the hill.

   The run itself is the safe kind of hill the advice describes: not too
   steep, nothing in the path, a long flat run-out at the bottom, and no
   road, pond, fence or trees where it ends.

   Sources:
   - Nemours KidsHealth, "Sledding" (for teens, and "Safety Tips: Sledding"
     for parents): "Everyone should sit face-forward on their sleds with
     their feet downhill"; "Never go down the hill face-first because this
     can lead to a serious head injury"; "Never stand on a sled"; "A winter
     sports helmet is best, but a bike helmet is better than no helmet";
     "Find a hill that is not too steep and has a long flat area at the
     bottom so there is a place to glide to a stop"; "Avoid hills that end
     near ponds, trees, fences, or other hazards"; "Avoid hills that end
     near a street or a parking lot"; "Anyone who is on a sled that won't
     stop should roll off it"; "Walk up the side of the hill and leave the
     middle open for other sledders"; "Pick a sled that has brakes and can
     be steered".
   - Children's Minnesota, "Safety tips: Sledding" (the same advice, and):
     "Don't wear a scarf, though, as it can get caught in a sled"; "Keep
     arms and legs within the sled at all times"; "Have a responsible adult
     there in case of someone gets hurt".
   - Government of Canada, Language Portal, "toboggan": Indigenous groups
     made these sleds to carry supplies in Canadian winters; the word most
     likely comes from "the Maliseet word 'tapakon or the Mi'kmaq word
     topagan"; French Canadians borrowed it as "tabaganne" in the early
     19th century, and it came into English around 1820.
   - USPTO, "The sled that steers: Samuel Leeds Allen's Flexible Flyer":
     before it, "the only way to steer a sled had been with a heel jammed
     into the snow"; the Flexible Flyer was "a sled on red steel runners
     that riders could steer with their hands or feet"; "On May 1, 1889,
     the Patent Office sent notice" (U.S. Patent No. 408,681).

   Sparkles: 5 for her first run ever, and 2 for the first run each day
   that goes through every pair of flags.

   Saved: Save.data.sledge = { runs, clean, best, bestG, bestF, paidDay,
   hinted } (a new save has none until the first run). */
(function (GG) {
  'use strict';
  var MIN = 0.45;             // snow this deep and the slope is good for sledging
  var REACH = 72, HINT = 560;
  var FIRST_PAY = 5, PAY = 2;
  var CW = 600, CH = 760;     // the card's picture, in its own pixels
  var LANE = 250;             // half the width of the run, between the snowbanks
  var GATES = 10, GAP = 130, GATE0 = 700, GATE_STEP = 430;
  var FLAKES = 16;
  var SLOPE_END = GATE0 + (GATES - 1) * GATE_STEP + 520;   // where the hill flattens out
  var RUNOUT = 900;           // the long flat bit at the bottom
  var SLED_Y = 0.3;           // where she sits on the picture, from the top

  var FACTS = [
    'Always sit on a sledge facing forward, with your feet downhill. Never go down head-first: that is how heads get hurt.',
    'Wear a helmet for sledging. A winter sports helmet is best, but a bike helmet is better than none.',
    'The best sledging hill is not too steep and has a long flat bit at the bottom, so you can glide to a stop. It should not end near a road, a pond, trees or a fence.',
    'When you get to the bottom, walk back up at the side of the hill, so the middle stays clear for everyone else coming down.',
    'If your sledge will not stop, roll off it. And keep your arms and legs inside the sledge all the way down.',
    'Leave your scarf at home when you go sledging. It can get caught in the sledge.',
    'The word \u201ctoboggan\u201d most likely comes from the Mi\u2019kmaq word topagan or the Maliseet word \u2019tapakon. Indigenous peoples made these sledges to carry things through Canadian winters, and the word came into English around 1820.',
    'For a long time, the only way to steer a sledge was to dig your heel into the snow. Then in 1889 Samuel Leeds Allen got a patent for the Flexible Flyer, a sledge on red steel runners you could steer with your hands or your feet.'
  ];

  function rnd(a, b, s) { return GG.hash2(a, b, s); }

  var SL = GG.Sledge = {
    spot: null,
    run: null,          // the run on the card: null before the first press
    _raf: 0, _last: 0, _keys: { l: false, r: false }, _ptr: null, _hintT: 0,
    data: function () {
      var d = GG.Save.data;
      if (!d.sledge || typeof d.sledge !== 'object') d.sledge = {};
      var s = d.sledge;
      if (!(s.runs >= 0)) s.runs = 0;
      if (!(s.clean >= 0)) s.clean = 0;
      if (!(s.best >= 0)) s.best = 0;
      return s;
    },
    on: function () { return !!(GG.Snow && GG.Snow.season() && GG.Snow.level >= MIN); },
    /* the top of the slope: the clear spot in the Pebble Hills nearest the
       house, close by the Hills sign */
    where: function () {
      if (this.spot) return this.spot;
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props) return null;
      var sign = null, i;
      for (i = 0; i < W.props.length; i++) if (W.props[i].type === 'sign' && W.props[i].label === 'Hills') { sign = W.props[i]; break; }
      var cx = sign ? sign.x : 3620, cy = sign ? sign.y : 1520;
      var near = W.props.filter(function (q) { return Math.abs(q.x - cx) < 600 && Math.abs(q.y - cy) < 600 && (q.solid || q.type === 'sign' || q.pick); });
      var best = null, bd = 1e9;
      for (var dx = -480; dx <= 480; dx += 20) {
        for (var dy = -480; dy <= 480; dy += 20) {
          var x = cx + dx, y = cy + dy;
          if (W.biomeAt(x, y) !== 'hill' || W.isWater(x, y) || W.blocked(x, y, 30)) continue;
          var crowd = false;
          for (i = 0; i < near.length; i++) if (Math.abs(near[i].x - x) < 60 && Math.abs(near[i].y - y) < 60 && Math.hypot(near[i].x - x, near[i].y - y) < 60) { crowd = true; break; }
          if (crowd) continue;
          var d = Math.hypot(x - H.x, y - H.y);
          if (d < bd) { bd = d; best = { x: x, y: y }; }
        }
      }
      this.spot = best || { x: cx + 40, y: cy + 80 };
      return this.spot;
    },
    near: function (P) {
      if (!this.on()) return null;
      var s = this.where();
      if (!s) return null;
      var dx = P.x - s.x, dy = P.y - s.y;
      return dx * dx + dy * dy < REACH * REACH ? s : null;
    },
    /* a tap on it, in the world */
    at: function (x, y) {
      if (!this.on()) return null;
      var s = this.where();
      return s && Math.abs(x - s.x) < 34 && Math.abs(y - s.y) < 26 ? s : null;
    },
    labelOf: function () { return ['SLEDGE', 'whoosh!']; },
    promptOf: function () { return 'Tap to go sledging down the hill'; },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!this.on() || !GG.World) return;
      var D = this.data();
      if (D.hinted) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.where(), P = GG.Player;
      if (!s || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      D.hinted = true;
      GG.Save.save();
      GG.UI.toast('The snow is deep on the Pebble Hills, and there is a red sledge waiting at the top of the slope by the Hills sign. Go sledging!', 6500);
    },

    /* ---- the sledge waiting in the snow ---- */
    drawGround: function (c, cam, vw, vh, t) {
      if (!this.on()) return;
      var s = this.where();
      if (!s) return;
      var x = s.x - cam.x, y = s.y - cam.y;
      if (x < -80 || x > vw + 80 || y < -80 || y > vh + 80) return;
      c.save();
      c.translate(x, y);
      c.rotate(-0.32);
      c.scale(1.35, 1.35);
      /* its shadow on the snow */
      c.fillStyle = 'rgba(90,110,150,0.22)';
      GG.roundRect(c, -19, -6, 42, 18, 7); c.fill();
      /* the runners */
      c.strokeStyle = '#7c2c22'; c.lineWidth = 2.2; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-17, -6); c.lineTo(15, -6); c.quadraticCurveTo(22, -6, 21, -12);
      c.moveTo(-17, 8); c.lineTo(15, 8); c.quadraticCurveTo(22, 8, 21, 2);
      c.stroke();
      /* the seat */
      c.fillStyle = '#d83a2e';
      GG.roundRect(c, -16, -8, 32, 18, 5); c.fill();
      c.fillStyle = '#f0614f';
      GG.roundRect(c, -14, -7, 28, 5, 3); c.fill();
      c.strokeStyle = 'rgba(120,30,20,0.45)'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(-6, -8); c.lineTo(-6, 10); c.moveTo(4, -8); c.lineTo(4, 10); c.stroke();
      /* its rope, lying in the snow */
      c.strokeStyle = '#e9d6a8'; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(16, -4); c.quadraticCurveTo(30, 0, 24, 10); c.quadraticCurveTo(18, 18, 30, 20); c.stroke();
      c.restore();
      /* a twinkle, so she notices it */
      var tw = 0.5 + 0.5 * Math.sin((t || 0) * 3.1);
      c.fillStyle = 'rgba(255,255,255,' + (0.55 + 0.4 * tw).toFixed(2) + ')';
      var sx = x + 14, sy = y - 26, r = 3 + tw * 2.5;
      c.beginPath();
      c.moveTo(sx, sy - r * 1.8); c.lineTo(sx + r * 0.4, sy - r * 0.4); c.lineTo(sx + r * 1.8, sy); c.lineTo(sx + r * 0.4, sy + r * 0.4);
      c.lineTo(sx, sy + r * 1.8); c.lineTo(sx - r * 0.4, sy + r * 0.4); c.lineTo(sx - r * 1.8, sy); c.lineTo(sx - r * 0.4, sy - r * 0.4);
      c.closePath(); c.fill();
    },

    /* ---- the card ---- */
    open: function () {
      var D = this.data();
      /* her own coat colour, from the character she made */
      this._coat = null; this._skin = null;
      try {
        var L = GG.LOOKS, lk = L.sanitize(L.copy(GG.Save.data.player || L.DEFAULT));
        this._coat = L.OUTFIT_BY_ID[lk.outfit].colors[lk.outfitCol].a;
        this._skin = L.SKIN_BY_ID[lk.skin].base;
      } catch (e) { /* the plain colours will do */ }
      this.run = this.makeRun(D.runs);
      this.run.state = 'ready';
      this.say('Sit on the sledge facing forward, with your feet downhill, and put your helmet on. Steer through the pairs of flags and catch the snowflakes on the way down!');
      this.fact(D.runs);
      this.button('Whoosh!');
      this.bindInput();
      this.fit();
      this.render();
      GG.UI.open('screen-sledge');
    },
    close: function () {
      this.stopLoop();
      if (this.run && this.run.state === 'go') this.run.state = 'ready';
    },
    say: function (s) { var e = GG.$('sl-say'); if (e) e.textContent = s; },
    fact: function (i) { var e = GG.$('sl-fact'); if (e) e.textContent = FACTS[((i % FACTS.length) + FACTS.length) % FACTS.length]; },
    button: function (label) {
      var b = GG.$('sl-go');
      if (!b) return;
      if (label) { b.textContent = label; b.disabled = false; b.classList.remove('hidden'); }
      else { b.disabled = true; b.textContent = 'Steer: slide left and right'; }
    },
    /* the canvas drawn at the screen's own sharpness */
    fit: function () {
      var cv = GG.$('sl-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), h = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      this._dpr = dpr;
    },
    /* one run's gates and snowflakes: a new course each run */
    makeRun: function (n) {
      var R = { d: 0, x: 0, vx: 0, v: 0, aim: 0, gates: [], flakes: [], got: 0, passed: 0, missed: 0, t: 0, puffs: [], bump: 0, n: n };
      var gx = 0;
      for (var i = 0; i < GATES; i++) {
        var want = (rnd(n, i, 8101) - 0.5) * 2 * (LANE - GAP / 2 - 40);
        gx = gx + GG.clamp(want - gx, -170, 170);   // never too far from the last one to reach
        R.gates.push({ d: GATE0 + i * GATE_STEP, x: gx, st: 0, k: 0 });
      }
      for (i = 0; i < FLAKES; i++) {
        /* between the gates, on a line she could take */
        var gi = Math.min(GATES - 1, Math.floor(i * GATES / FLAKES)), g0 = R.gates[gi], g1 = R.gates[Math.min(GATES - 1, gi + 1)];
        var f = (i * GATES / FLAKES) - gi + 0.25 + rnd(n, i, 8102) * 0.4;
        var fx = g0.x + (g1.x - g0.x) * f + (rnd(n, i, 8103) - 0.5) * 120;
        R.flakes.push({ d: g0.d + GATE_STEP * f, x: GG.clamp(fx, -LANE + 30, LANE - 30), got: false, k: 0 });
      }
      return R;
    },
    go: function () {
      var R = this.run;
      if (!R) return;
      if (R.state === 'done' || R.state === 'go') { this.run = R = this.makeRun(this.data().runs); }
      R.state = 'go';
      this.button(null);
      this.say('Whoosh! Slide your finger left and right to steer.');
      if (GG.Sfx.swing) GG.Sfx.swing();
      this.startLoop();
    },
    startLoop: function () {
      var self = this;
      this.stopLoop();
      this._last = performance.now();
      var tick = function (now) {
        self._raf = 0;
        if (!self.run || self.run.state !== 'go') return;
        var panel = GG.$('screen-sledge');
        if (!panel || panel.classList.contains('hidden')) { self.close(); return; }
        var dt = Math.min(0.05, Math.max(0, (now - self._last) / 1000));
        self._last = now;
        self.step(dt);
        self.render();
        if (self.run.state === 'go') self._raf = requestAnimationFrame(tick);
      };
      this._raf = requestAnimationFrame(tick);
    },
    stopLoop: function () { if (this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; } },
    /* where she is steering to: her finger, or the arrow keys */
    steerTo: function (R) {
      if (this._ptr != null) return this._ptr;
      var k = this._keys;
      if (k.l && !k.r) return R.x - 200;
      if (k.r && !k.l) return R.x + 200;
      return R.aim;
    },
    step: function (dt) {
      var R = this.run;
      if (!R || R.state !== 'go') return;
      R.t += dt;
      var flat = R.d > SLOPE_END;
      /* down the hill she speeds up; the soft snow holds her back a little,
         more so the faster she goes; on the flat bit she slows to a stop */
      if (!flat) R.v += (230 - R.v * 0.5) * dt;
      else R.v = Math.max(0, R.v - (160 + R.v * 0.35) * dt);
      /* steering: she leans towards where she wants to go */
      R.aim = GG.clamp(this.steerTo(R), -LANE, LANE);
      var want = GG.clamp((R.aim - R.x) * 3.2, -300, 300) * Math.min(1, R.v / 120 + 0.25);
      R.vx += (want - R.vx) * Math.min(1, dt * 6);
      R.x += R.vx * dt;
      R.v -= Math.abs(R.vx) * 0.06 * dt;
      /* the soft snowbanks at the sides */
      var edge = LANE - 22;
      if (R.x > edge || R.x < -edge) {
        R.x = GG.clamp(R.x, -edge, edge);
        R.vx *= -0.3;
        R.v *= 0.97;
        if (R.bump <= 0 && GG.Sfx.plop) GG.Sfx.plop();
        R.bump = 0.4;
        this.puff(R, 6);
      }
      R.bump -= dt;
      var d0 = R.d;
      R.d += R.v * dt;
      /* the flags */
      for (var i = 0; i < R.gates.length; i++) {
        var g = R.gates[i];
        if (g.st === 0 && d0 < g.d && R.d >= g.d) {
          if (Math.abs(R.x - g.x) < GAP / 2) { g.st = 1; R.passed++; if (GG.Sfx.ding) GG.Sfx.ding(R.passed / GATES); }
          else { g.st = -1; R.missed++; }
        }
        if (g.st) g.k = Math.min(1, g.k + dt * 3);
      }
      /* the snowflakes */
      for (i = 0; i < R.flakes.length; i++) {
        var f = R.flakes[i];
        if (!f.got && Math.abs(f.d - (R.d + 12)) < 26 && Math.abs(f.x - R.x) < 30) {
          f.got = true; R.got++;
          if (GG.Sfx.starNote) GG.Sfx.starNote(R.got - 1);
        }
        if (f.got) f.k = Math.min(1, f.k + dt * 4);
      }
      /* snow kicked up when she turns */
      if (Math.abs(R.vx) > 90 && R.v > 60 && Math.random() < dt * 30) this.puff(R, 1);
      for (i = R.puffs.length - 1; i >= 0; i--) {
        var p = R.puffs[i];
        p.a += dt; p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.a > 0.6) R.puffs.splice(i, 1);
      }
      if (flat && R.v <= 2) { R.v = 0; this.finish(); }
      if (R.t > 90) this.finish();   // never stuck on the hill
    },
    puff: function (R, n) {
      for (var i = 0; i < n; i++) {
        R.puffs.push({ x: R.x + (Math.random() - 0.5) * 26, y: R.d - 8, vx: -R.vx * 0.3 + (Math.random() - 0.5) * 60, vy: -40 - Math.random() * 50, a: 0 });
      }
    },
    finish: function () {
      var R = this.run, D = this.data();
      if (!R || R.state === 'done') return;
      R.state = 'done';
      this.stopLoop();
      D.runs++;
      var clean = R.passed === GATES;
      if (clean) D.clean++;
      var score = R.passed * 100 + R.got;
      var bestNow = score > D.best;
      if (bestNow) { D.best = score; D.bestG = R.passed; D.bestF = R.got; }
      /* the first run ever pays, and so does the first run each day
         through every flag */
      var today = GG.Time.day, pay = D.runs === 1 ? FIRST_PAY : 0;
      if (clean && D.paidDay !== today) { pay += PAY; D.paidDay = today; }
      if (pay) { GG.Save.data.sparkles += pay; if (GG.Sfx.coin) GG.Sfx.coin(); }
      GG.Save.save();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      var s = 'You glided to a stop on the long flat bit at the bottom! Flags: ' + R.passed + ' of ' + GATES + '. Snowflakes: ' + R.got + ' of ' + FLAKES + '.';
      if (pay) s += ' \u2726 +' + pay;
      if (clean) s += ' Every flag!';
      if (bestNow && D.runs > 1) s += ' Your best run yet!';
      s += ' Then you walk back up at the side of the hill, leaving the middle clear.';
      this.say(s);
      this.fact(D.runs);
      this.button('Go again');
      this.render();
    },

    /* ---- steering: a finger on the picture, or the arrow keys ---- */
    bindInput: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, cv = GG.$('sl-stage');
      var toX = function (e) {
        var r = cv.getBoundingClientRect();
        if (!r.width) return null;
        return ((e.clientX - r.left) / r.width - 0.5) * CW;
      };
      if (cv) {
        cv.addEventListener('pointerdown', function (e) {
          if (!self.run) return;
          if (self.run.state !== 'go') return;
          self._ptr = toX(e);
          if (cv.setPointerCapture && e.pointerId != null) { try { cv.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } }
          e.preventDefault();
        });
        cv.addEventListener('pointermove', function (e) { if (self._ptr != null) self._ptr = toX(e); });
        var up = function () { if (self.run) self.run.aim = self.run.x; self._ptr = null; };
        cv.addEventListener('pointerup', up);
        cv.addEventListener('pointercancel', up);
      }
      var key = function (on) {
        return function (e) {
          if (!self.run || self.run.state !== 'go') return;
          var k = e.key;
          if (k === 'ArrowLeft' || k === 'a' || k === 'A') { self._keys.l = on; e.preventDefault(); }
          if (k === 'ArrowRight' || k === 'd' || k === 'D') { self._keys.r = on; e.preventDefault(); }
          if (!on && self.run) self.run.aim = self.run.x;
        };
      };
      window.addEventListener('keydown', key(true));
      window.addEventListener('keyup', key(false));
    },

    /* ---- the hill, seen from above ---- */
    render: function () {
      var cv = GG.$('sl-stage');
      if (!cv || !cv.getContext || !this.run) return;
      var g = cv.getContext('2d'), R = this.run, dpr = this._dpr || 1;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      var top = R.d - CH * SLED_Y;   // the slope's distance at the top of the picture
      var mid = CW / 2;
      /* the snow: bluer on the slope, warmer on the flat bit */
      g.fillStyle = '#eef4fb';
      g.fillRect(0, 0, CW, CH);
      var flatY = SLOPE_END - top;
      if (flatY < CH) {
        var gr = g.createLinearGradient(0, Math.max(0, flatY - 60), 0, Math.max(1, flatY + 60));
        gr.addColorStop(0, 'rgba(255,250,240,0)'); gr.addColorStop(1, 'rgba(255,250,240,1)');
        g.fillStyle = gr; g.fillRect(0, Math.max(0, flatY - 60), CW, CH);
      }
      /* streaks in the snow that rush past */
      g.strokeStyle = 'rgba(150,175,215,0.35)'; g.lineWidth = 2; g.lineCap = 'round';
      g.beginPath();
      var row0 = Math.floor(top / 60) - 1;
      for (var row = row0; row < row0 + CH / 60 + 3; row++) {
        for (var j = 0; j < 2; j++) {
          var sx = mid + (rnd(row, j, 8111) - 0.5) * 2 * LANE, sy = row * 60 + rnd(row, j, 8112) * 60 - top;
          var len = 10 + rnd(row, j, 8113) * 22;
          g.moveTo(sx, sy); g.lineTo(sx, sy + len);
        }
      }
      g.stroke();
      /* the snowbanks along each side */
      this.banks(g, top);
      /* her own track in the snow behind her */
      g.strokeStyle = 'rgba(140,165,205,0.45)'; g.lineWidth = 3;
      if (R.trail && R.trail.length > 1) {
        g.beginPath();
        for (var k = 0; k < R.trail.length; k++) {
          var tp = R.trail[k];
          g.moveTo(mid + tp[0] - 9, tp[1] - top); g.lineTo(mid + tp[2] - 9, tp[3] - top);
          g.moveTo(mid + tp[0] + 9, tp[1] - top); g.lineTo(mid + tp[2] + 9, tp[3] - top);
        }
        g.stroke();
      }
      if (!R.trail) R.trail = [];
      var lastT = R.trail[R.trail.length - 1];
      if (!lastT || R.d - lastT[3] > 6) R.trail.push([lastT ? lastT[2] : R.x, lastT ? lastT[3] : R.d, R.x, R.d]);
      while (R.trail.length && R.trail[0][3] < top - 20) R.trail.shift();
      /* the snowflakes to catch */
      var i, now = R.t;
      for (i = 0; i < R.flakes.length; i++) {
        var f = R.flakes[i], fy = f.d - top;
        if (fy < -30 || fy > CH + 30 || f.k >= 1) continue;
        this.flake(g, mid + f.x, fy - f.k * 30, 11 * (1 + f.k * 0.6), now * 1.4 + i, 1 - f.k);
      }
      /* the flags */
      for (i = 0; i < R.gates.length; i++) {
        var G = R.gates[i], gy = G.d - top;
        if (gy < -60 || gy > CH + 40) continue;
        this.flag(g, mid + G.x - GAP / 2, gy, i % 2 ? '#3f7fe0' : '#e2483d', G, now, false);
        this.flag(g, mid + G.x + GAP / 2, gy, i % 2 ? '#3f7fe0' : '#e2483d', G, now, true);
      }
      /* snow thrown up */
      for (i = 0; i < R.puffs.length; i++) {
        var p = R.puffs[i];
        g.fillStyle = 'rgba(255,255,255,' + (0.9 * (1 - p.a / 0.6)).toFixed(2) + ')';
        g.beginPath(); g.arc(mid + p.x, p.y - top + 30, 3 + p.a * 6, 0, Math.PI * 2); g.fill();
      }
      /* Guin on her sledge */
      this.rider(g, mid + R.x, R.d - top, GG.clamp(R.vx / 400, -0.35, 0.35));
      /* how she is doing, and how far down the hill */
      this.hud(g, R);
    },
    banks: function (g, top) {
      var mid = CW / 2;
      for (var side = -1; side <= 1; side += 2) {
        var x0 = mid + side * (LANE + 6);
        g.fillStyle = '#ffffff';
        g.beginPath();
        var outer = side < 0 ? 0 : CW;
        g.moveTo(outer, -10);
        var y;
        for (y = -10; y <= CH + 20; y += 20) {
          var dd = Math.floor((top + y) / 20);
          g.lineTo(x0 + side * (6 + rnd(dd, side, 8121) * 14), y);
        }
        g.lineTo(outer, CH + 20); g.closePath(); g.fill();
        /* its blue shadow on the run side */
        g.strokeStyle = 'rgba(160,185,225,0.6)'; g.lineWidth = 4;
        g.beginPath();
        for (y = -10; y <= CH + 20; y += 20) {
          var d2 = Math.floor((top + y) / 20), bx = x0 + side * (6 + rnd(d2, side, 8121) * 14);
          if (y === -10) g.moveTo(bx, y); else g.lineTo(bx, y);
        }
        g.stroke();
        /* little snowy shrubs well back from the run */
        for (var r = Math.floor(top / 140) - 1; r < Math.floor(top / 140) + CH / 140 + 2; r++) {
          if (rnd(r, side, 8122) < 0.45) continue;
          var bx2 = mid + side * (LANE + 30 + rnd(r, side, 8123) * 6), by = r * 140 + rnd(r, side, 8124) * 100 - top;
          g.fillStyle = 'rgba(140,160,200,0.35)';
          g.beginPath(); g.ellipse(bx2 + 3, by + 9, 14, 5, 0, 0, Math.PI * 2); g.fill();
          g.fillStyle = '#5f8460';
          g.beginPath(); g.arc(bx2 - 6, by + 2, 8, 0, Math.PI * 2); g.arc(bx2 + 6, by + 2, 8, 0, Math.PI * 2); g.arc(bx2, by - 4, 9, 0, Math.PI * 2); g.fill();
          g.fillStyle = '#ffffff';
          g.beginPath(); g.ellipse(bx2, by - 8, 9, 5, 0, 0, Math.PI * 2); g.ellipse(bx2 - 7, by - 2, 5, 3.4, 0, 0, Math.PI * 2); g.ellipse(bx2 + 7, by - 2, 5, 3.4, 0, 0, Math.PI * 2); g.fill();
        }
      }
    },
    flag: function (g, x, y, col, G, t, right) {
      var faded = G.st === -1, ok = G.st === 1;
      g.strokeStyle = '#5b4632'; g.lineWidth = 3; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x, y + 4); g.lineTo(x, y - 34); g.stroke();
      var flap = Math.sin(t * 7 + x * 0.05) * 3;
      g.fillStyle = faded ? '#b9c2cf' : col;
      g.beginPath();
      var dir = right ? -1 : 1;
      g.moveTo(x, y - 34); g.lineTo(x + dir * (22 + flap), y - 28); g.lineTo(x, y - 20); g.closePath(); g.fill();
      g.fillStyle = 'rgba(120,140,170,0.25)';
      g.beginPath(); g.ellipse(x, y + 5, 6, 2.5, 0, 0, Math.PI * 2); g.fill();
      if (ok && G.k < 1) {
        g.fillStyle = 'rgba(255,214,90,' + (1 - G.k).toFixed(2) + ')';
        g.beginPath(); g.arc(x, y - 30, 6 + G.k * 14, 0, Math.PI * 2); g.fill();
      }
    },
    flake: function (g, x, y, r, a, alpha) {
      g.save();
      g.translate(x, y); g.rotate(a * 0.4);
      g.globalAlpha = alpha;
      g.strokeStyle = '#6fa3e0'; g.lineWidth = 2.4; g.lineCap = 'round';
      g.beginPath();
      for (var i = 0; i < 6; i++) {
        var c = Math.cos(i * Math.PI / 3), s = Math.sin(i * Math.PI / 3);
        g.moveTo(0, 0); g.lineTo(c * r, s * r);
        var bx = c * r * 0.6, by = s * r * 0.6, c2 = Math.cos(i * Math.PI / 3 + 0.7), s2 = Math.sin(i * Math.PI / 3 + 0.7), c3 = Math.cos(i * Math.PI / 3 - 0.7), s3 = Math.sin(i * Math.PI / 3 - 0.7);
        g.moveTo(bx, by); g.lineTo(bx + c2 * r * 0.32, by + s2 * r * 0.32);
        g.moveTo(bx, by); g.lineTo(bx + c3 * r * 0.32, by + s3 * r * 0.32);
      }
      g.stroke();
      g.fillStyle = '#ffffff';
      g.beginPath(); g.arc(0, 0, 2.6, 0, Math.PI * 2); g.fill();
      g.restore();
    },
    /* from above: the red sledge pointing downhill, and Guin sitting on it
       facing forward, feet first, with her helmet on */
    rider: function (g, x, y, lean) {
      var coat = this._coat || '#7b5cd6', skin = this._skin || '#f2d2b8';
      g.save();
      g.translate(x, y); g.rotate(-lean);
      /* shadow */
      g.fillStyle = 'rgba(110,130,170,0.25)';
      GG.roundRect(g, -20, -28, 44, 70, 12); g.fill();
      /* runners */
      g.strokeStyle = '#8a3026'; g.lineWidth = 3; g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-15, -30); g.lineTo(-15, 30); g.quadraticCurveTo(-15, 40, -8, 41);
      g.moveTo(15, -30); g.lineTo(15, 30); g.quadraticCurveTo(15, 40, 8, 41);
      g.stroke();
      /* the seat */
      g.fillStyle = '#d83a2e';
      GG.roundRect(g, -17, -32, 34, 66, 8); g.fill();
      g.fillStyle = '#f0614f';
      GG.roundRect(g, -15, -30, 8, 62, 4); g.fill();
      /* her legs, out in front (downhill) */
      g.fillStyle = '#3e4d7a';
      GG.roundRect(g, -10, 2, 8, 26, 4); g.fill();
      GG.roundRect(g, 2, 2, 8, 26, 4); g.fill();
      g.fillStyle = '#5a3a28';
      GG.roundRect(g, -11, 25, 10, 8, 3); g.fill();
      GG.roundRect(g, 1, 25, 10, 8, 3); g.fill();
      /* her coat, and her arms holding the rope */
      g.fillStyle = coat;
      g.beginPath(); g.ellipse(0, -8, 15, 13, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = coat; g.lineWidth = 6;
      g.beginPath(); g.moveTo(-12, -6); g.lineTo(-9, 10); g.moveTo(12, -6); g.lineTo(9, 10); g.stroke();
      g.fillStyle = skin;
      g.beginPath(); g.arc(-9, 11, 3.2, 0, Math.PI * 2); g.arc(9, 11, 3.2, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#e9d6a8'; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(-9, 12); g.quadraticCurveTo(0, 36, 9, 12); g.stroke();
      /* her helmet, from above */
      g.fillStyle = '#ff6f91';
      g.beginPath(); g.arc(0, -16, 10.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,255,255,0.45)';
      g.beginPath(); g.ellipse(-3, -20, 4, 3, -0.4, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(160,40,80,0.55)'; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(0, -26.5); g.lineTo(0, -6); g.stroke();
      g.restore();
    },
    hud: function (g, R) {
      var x = 14, y = 14;
      g.font = '700 22px Fredoka, Nunito, sans-serif';
      g.textBaseline = 'top';
      g.fillStyle = 'rgba(255,255,255,0.85)';
      GG.roundRect(g, x - 6, y - 4, 150, 34, 12); g.fill();
      GG.roundRect(g, CW - 136, y - 4, 128, 34, 12); g.fill();
      g.fillStyle = '#3a4a6b';
      g.textAlign = 'left';
      g.fillText('Flags ' + R.passed + '/' + GATES, x + 4, y + 2);
      g.textAlign = 'right';
      g.fillText('\u2744 ' + R.got + '/' + FLAKES, CW - 18, y + 2);
      g.textAlign = 'left';
      /* how far down the hill */
      var k = GG.clamp(R.d / (SLOPE_END + RUNOUT * 0.5), 0, 1);
      g.fillStyle = 'rgba(110,140,190,0.35)';
      GG.roundRect(g, CW - 16, 70, 8, CH - 140, 4); g.fill();
      g.fillStyle = '#ff6f91';
      g.beginPath(); g.arc(CW - 12, 74 + (CH - 148) * k, 7, 0, Math.PI * 2); g.fill();
    },
    init: function () {
      var self = this, b = GG.$('sl-go');
      if (b) b.addEventListener('click', function () { if (!b.disabled) { if (GG.Sfx.click) GG.Sfx.click(); self.go(); } });
    }
  };
})(window.GG = window.GG || {});
