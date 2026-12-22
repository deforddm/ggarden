/* Guin's Garden - v1.25: her own garden beds.

   Four little raised beds in the cottage's front garden, two each side of
   the path. She picks seeds from her seed tin, plants them, waters them, and
   they grow while the soil is wet. Rain waters them for her, and sleeping
   lets them grow overnight. When a plant flowers, the creatures that really
   visit that flower come to hers, and the first time each one comes she is
   told why it came.

   Everything lives in Save.data.beds, which an older save simply does not
   have yet: it is made the first time it is needed, so nothing she has is
   touched. */
(function (GG) {
  'use strict';
  /* v1.156.1: drawing helpers shared from util.js (GG.dr) */
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var $ = GG.$;
  var TAU = Math.PI * 2;

  /* the front edge of each bed. The door's spot (x 4680-4760) stays clear. */
  var SPOTS = [
    { i: 0, x: 4602, y: 2480 },
    { i: 1, x: 4644, y: 2480 },
    { i: 2, x: 4796, y: 2480 },
    { i: 3, x: 4838, y: 2480 }
  ];
  var HALF = 17;          // half the width of a bed
  var WET = 900;          // game minutes a watering lasts (7.5 real minutes)
  var OPEN_PHASES = { evening: 1, night: 1, morning: 1 };

  function seedDef(id) { return GG.BED_SEED_BY_ID && GG.BED_SEED_BY_ID[id]; }
  function plantDef(id) { return id && GG.FRUIT_BY_ID ? GG.FRUIT_BY_ID[id] : null; }
  function isVeg(def) { return !!def && def.kind === 'veg'; }
  function ell(c, x, y, rx, ry, rot) {
    c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, TAU); c.fill();
  }
  function bugDef(id) { return GG.BUG_BY_ID ? GG.BUG_BY_ID[id] : null; }
  /* the little bold picture of a plant, for its seed-packet stake */
  /* v1.45.1: the parts of a bed that never move */
  function paintBack(c, x, y, wet) {
    var top = y - 19, front = y - 6;
    /* shadow */
    c.fillStyle = 'rgba(40,60,20,0.22)';
    ell(c, x + 1, y + 1, HALF + 3, 4);
    /* the far board and the two ends, seen over the soil */
    c.fillStyle = '#8a5a34';
    c.fillRect(x - HALF, top - 2, HALF * 2, 4);
    c.fillStyle = '#b47c4c';
    c.fillRect(x - HALF, top - 3, HALF * 2, 2);
    /* the soil, darker when it is wet */
    c.fillStyle = wet ? '#3d2719' : '#6e4a31';
    c.fillRect(x - HALF + 2, top + 1, HALF * 2 - 4, front - top - 1);
    /* v1.38: the clods as one path (they never touch) */
    c.fillStyle = wet ? '#4b3020' : '#7d5638';
    c.beginPath();
    for (var k = 0; k < 6; k++) {
      var sx = x - HALF + 5 + k * ((HALF * 2 - 10) / 5), sy = top + 4 + (k % 2) * 4;
      c.moveTo(sx + 2.2, sy); c.ellipse(sx, sy, 2.2, 0.9, 0, 0, TAU);
    }
    c.fill();
    if (wet) {
      c.fillStyle = 'rgba(160,200,255,0.18)';
      ell(c, x - 4, top + 6, 7, 1.6);
    }
    /* the ends */
    c.fillStyle = '#9c6a3e';
    c.fillRect(x - HALF - 1, top - 3, 3, front - top + 3);
    c.fillRect(x + HALF - 2, top - 3, 3, front - top + 3);
  }
  function paintFront(c, x, y, def) {
    var front = y - 6;
    /* the front board, in front of the stems */
    c.fillStyle = '#a06d40';
    c.fillRect(x - HALF - 1, front, HALF * 2 + 2, y - front);
    c.fillStyle = '#c48d58';
    c.fillRect(x - HALF - 1, front, HALF * 2 + 2, 1.5);
    nib(c, 'rgba(80,45,20,0.45)', 0.6);
    sline(c, x - HALF + 4, front + 3.5, x + HALF - 6, front + 3.5);
    c.fillStyle = '#6e4626';
    pen(c, x - HALF + 2.2, front + 3); c.ellipse(x - HALF + 1.5, front + 3, 0.7, 0.7, 0, 0, TAU);
    c.moveTo(x + HALF + 0.2, front + 3); c.ellipse(x + HALF - 0.5, front + 3, 0.7, 0.7, 0, 0, TAU); c.fill();
    /* the seed-packet stake, so she can see what she planted before it comes up */
    if (def) {
      var kx = x + HALF - 5, ky = front - 1;
      rect(c, '#d9c29a', kx - 0.6, ky - 9, 1.2, 9);
      rect(c, '#fff8e6', kx - 3.6, ky - 15, 7.2, 7);
      nib(c, 'rgba(120,90,50,0.6)', 0.5); c.strokeRect(kx - 3.6, ky - 15, 7.2, 7);
      tinyIcon(c, def, kx, ky - 11.5, 2.4);
    }
  }
  var bedPics = {};
  if (GG.onFreshPictures) GG.onFreshPictures(function () { bedPics = {}; });
  /* how many screen pixels to a garden unit, in half steps */
  function bedScale() {
    var v = GG.view || {}, s = (v.zoom || 1) * Math.min(window.devicePixelRatio || 1, 2);
    return GG.clamp(Math.ceil(s * 2) / 2, 1, 6);
  }
  function bedPic(key, sc, paint) {
    var k = key + '@' + sc, p = bedPics[k];
    if (p) return p;
    var L = -HALF - 4, T = -27, W = HALF * 2 + 9, H = 34;
    var cv = document.createElement('canvas');
    cv.width = Math.ceil(W * sc); cv.height = Math.ceil(H * sc);
    var g = cv.getContext('2d');
    g.setTransform(sc, 0, 0, sc, -L * sc, -T * sc);
    paint(g);
    return (bedPics[k] = { cv: cv, L: L, T: T, W: cv.width / sc, H: cv.height / sc });
  }
  function tinyIcon(c, def, x, y, s) {
    var B = GG.FruitArt && GG.FruitArt.blobs && GG.FruitArt.blobs[def.shape];
    if (B) { c.save(); c.translate(x, y); B(c, def, s); c.restore(); }
    else if (GG.FruitArt) GG.FruitArt.draw(c, def, x, y, s / 9, 0);
  }

  var Beds = GG.Beds = {
    SPOTS: SPOTS,
    WET: WET,
    tapped: null,     // the bed she tapped on, so it wins over NET there
    fx: [],           // water drops and little sparkles
    vis: [null, null, null, null],     // the creature visiting each bed now
    cool: [6, 12, 18, 24],             // seconds until the next visitor may come
    objs: [{}, {}, {}, {}],            // one drawing object per bed (it keeps its picture)
    openAt: -1,                        // which bed the panel is showing

    /* v1.83.1: the pictures of each bed's boards and its seed-packet stake,
       painted on the title (main.js) rather than on the first frame in the
       garden; drawBed then finds them ready, at the same scale and from the
       same painting, so they look exactly the same */
    warmPics: function () {
      if (GG.noSprites || !GG.view) return;
      /* read the save as drawBed will see it, without tidying it here */
      var D = GG.Save && GG.Save.data && GG.Save.data.beds, L = D && Array.isArray(D.list) ? D.list : [], sc = bedScale();
      for (var i = 0; i < SPOTS.length; i++) {
        var b = L[i], p = b && typeof b === 'object' && b.p && seedDef(b.p) ? b.p : null;
        var def = plantDef(p), wet = p ? b.wet > 0 : false;
        bedPic('b' + (wet ? 1 : 0), sc, function (g) { paintBack(g, 0, 0, wet); });
        bedPic('f' + (def ? def.id : '-'), sc, function (g) { paintFront(g, 0, 0, def); });
      }
    },

    /* ---------- the saved state ---------- */
    data: function () {
      var d = GG.Save.data;
      if (!d.beds || typeof d.beds !== 'object' || !Array.isArray(d.beds.list)) d.beds = { list: [], seen: {} };
      var L = d.beds.list;
      while (L.length < SPOTS.length) L.push({ p: null, g: 0, wet: 0, at: null, pk: -1 });
      for (var i = 0; i < L.length; i++) {
        var b = L[i];
        if (!b || typeof b !== 'object') b = L[i] = { p: null, g: 0, wet: 0, at: null, pk: -1 };
        if (b.p && !seedDef(b.p)) { b.p = null; b.g = 0; }   // a plant this build does not know
        if (!(b.g >= 0)) b.g = 0;
        if (!(b.wet >= 0)) b.wet = 0;
      }
      if (!d.beds.seen || typeof d.beds.seen !== 'object') d.beds.seen = {};
      return d.beds;
    },
    bed: function (i) { return this.data().list[i]; },
    now: function () { return GG.Time.day * 1440 + GG.Time.minutes; },
    isOpen: function () { return !!OPEN_PHASES[GG.Time.phase()]; },

    /* ---------- seeds ---------- */
    hasSeed: function (id) {
      var s = seedDef(id);
      return !!s && (s.starter || GG.Save.hasFruit(id));
    },

    /* ---------- what a bed is doing ---------- */
    state: function (i) {
      var b = this.bed(i);
      if (!b.p) return 'empty';
      var s = seedDef(b.p), def = plantDef(b.p);
      if (b.g < 1) return b.wet > 0 ? 'growing' : 'thirsty';
      if (isVeg(def)) return 'pick';
      if (s && s.night && !this.isOpen()) return 'closed';
      return b.pk === GG.Time.day ? 'picked' : 'pick';
    },
    stageName: function (i) {
      var b = this.bed(i), def = plantDef(b.p);
      if (!b.p) return 'Empty';
      if (b.g < 0.12) return 'Seeds';
      if (b.g < 0.42) return 'Sprouts';
      if (b.g < 0.75) return 'Growing';
      if (b.g < 1) return isVeg(def) ? 'Nearly ready' : 'Buds';
      if (isVeg(def)) return 'Ready to pick';
      return this.state(i) === 'closed' ? 'Shut until evening' : 'In flower';
    },
    /* about how many real minutes of wet soil it still needs */
    minutesLeft: function (i) {
      var b = this.bed(i), s = seedDef(b.p);
      if (!s || b.g >= 1) return 0;
      return Math.max(1, Math.ceil((1 - b.g) * s.grow / GG.Time.RATE / 60));
    },

    /* ---------- where they are ---------- */
    near: function (P) {
      var best = null, bd = 1e9;
      for (var i = 0; i < SPOTS.length; i++) {
        var s = SPOTS[i];
        var dx = Math.abs(P.x - s.x);
        if (dx > HALF + 8) continue;
        var dy = P.y - s.y;
        if (dy < -36 || dy > 16) continue;
        if (dx < bd) { bd = dx; best = s; }
      }
      return best;
    },
    at: function (x, y) {
      for (var i = 0; i < SPOTS.length; i++) {
        var s = SPOTS[i];
        if (Math.abs(x - s.x) < HALF + 3 && y > s.y - 46 && y < s.y + 6) return s;
      }
      return null;
    },

    /* ---------- the button and the prompt ---------- */
    labelOf: function (spot) {
      var i = spot.i, st = this.state(i), def = plantDef(this.bed(i).p);
      if (st === 'empty') return ['PLANT', 'seeds'];
      if (st === 'thirsty') return ['WATER', def ? def.name.toLowerCase() : 'plants'];
      var lw = GG.Life && GG.Life.word(i);   // v1.28: an egg, caterpillar or chrysalis on it
      if (lw) return ['LOOK', lw];
      if (st === 'pick') return ['PICK', def ? def.name.toLowerCase() : 'it'];
      return ['LOOK', def ? def.name.toLowerCase() : 'bed'];
    },
    promptOf: function (spot) {
      var i = spot.i, st = this.state(i), def = plantDef(this.bed(i).p), n = def ? def.name : '';
      if (st === 'empty') return 'An empty garden bed. Tap to plant some seeds';
      if (st === 'thirsty') return 'The soil is dry. Tap to water your ' + n;
      var lp = GG.Life && GG.Life.prompt(i);
      if (lp) return lp;
      if (st === 'growing') return 'Your ' + n + ' is growing. Tap to look';
      if (st === 'closed') return 'Your ' + n + ' opens in the evening. Tap to look';
      if (st === 'pick') return isVeg(def) ? 'Your ' + n + ' is ready. Tap to pick it' : 'Your ' + n + ' is flowering. Tap to pick one';
      return 'You picked one today. Tap to look';
    },
    act: function (spot) {
      var i = spot.i, st = this.state(i);
      GG.Input.clearTarget();
      this.tapped = null;
      if (st === 'thirsty') { this.water(i); return; }
      /* v1.28: with a little life on it, she looks first (picking is on the card) */
      if (st === 'pick' && !(GG.Life && GG.Life.has(i))) { var res = this.pick(i); if (res && this.onPick) this.onPick(res); return; }
      GG.Sfx.click();
      this.open(i);
    },

    /* ---------- doing things ---------- */
    plant: function (i, id) {
      if (!this.hasSeed(id)) return false;
      var b = this.bed(i);
      b.p = id; b.g = 0; b.wet = WET; b.pk = -1; b.at = this.now(); b.news = false;
      this.vis[i] = null; this.cool[i] = 8;
      this.drops(i, 10);
      GG.Sfx.water();
      GG.Save.save();
      return true;
    },
    water: function (i) {
      var b = this.bed(i);
      if (!b.p) return false;
      b.wet = WET;
      this.drops(i, 16);
      GG.Sfx.water();
      GG.Save.save();
      if (b.g < 1) {
        var def = plantDef(b.p);
        GG.UI.toast('Watered! Your ' + (def ? def.name : 'plant') + ' will grow while the soil is wet.', 2600);
      }
      if (this.openAt === i) this.render();
      return true;
    },
    canPick: function (i) { return this.state(i) === 'pick'; },
    pick: function (i) {
      if (!this.canPick(i)) return null;
      var b = this.bed(i), def = plantDef(b.p), S = SPOTS[i];
      if (!def) return null;
      var first = !GG.Save.hasFruit(def.id);
      GG.Save.addFruit(def.id);
      var unlocked = null;
      if (first && def.unlock && GG.Save.data.unlockedDecor.indexOf(def.unlock) < 0) {
        GG.Save.data.unlockedDecor.push(def.unlock);
        unlocked = GG.DECOR_BY_ID[def.unlock] || null;
      }
      if (isVeg(def)) { b.p = null; b.g = 0; b.pk = -1; }   // a vegetable is pulled up
      else b.pk = GG.Time.day;                              // a flower keeps flowering
      GG.Save.save();
      if (this.openAt === i) this.render();
      return { def: def, first: first, unlocked: unlocked, x: S.x, y: S.y - 22, bed: true };
    },
    dig: function (i) {
      var b = this.bed(i);
      if (GG.Life) GG.Life.clear(i);
      b.p = null; b.g = 0; b.pk = -1; b.news = false;
      this.vis[i] = null;
      GG.Save.save();
    },

    drops: function (i, n) {
      var S = SPOTS[i];
      for (var k = 0; k < n; k++) {
        this.fx.push({ k: 'drop', x: S.x + GG.rand(-HALF + 3, HALF - 3), y: S.y - 12 + GG.rand(-3, 3),
          z: GG.rand(16, 34), vz: 0, life: 1.2, i: i });
      }
    },

    /* ---------- every frame, out in the world ---------- */
    update: function (dt, P) {
      var D = this.data(), now = this.now(), rain = GG.Time.rain, i;
      for (i = 0; i < D.list.length && i < SPOTS.length; i++) {
        var b = D.list[i];
        if (b.at == null || b.at > now || now - b.at > 1440 * 60) b.at = now;
        var dm = now - b.at;
        b.at = now;
        if (rain) b.wet = WET;
        if (b.p && b.g < 1 && b.wet > 0) {
          var s = seedDef(b.p);
          if (s) {
            b.g = Math.min(1, b.g + Math.min(dm, b.wet) / s.grow);
            if (b.g >= 1) b.news = true;
          }
        }
        b.wet = Math.max(0, b.wet - dm);
        /* tell her when something has come up, once she is nearby */
        if (b.news && GG.dist(P.x, P.y, SPOTS[i].x, SPOTS[i].y) < 520 && !GG.UI.anyOpen()) {
          b.news = false;
          var def = plantDef(b.p);
          if (def) {
            GG.Sfx.sprout();
            GG.UI.toast(isVeg(def) ? 'Your ' + def.name + ' is ready to pick!'
              : (seedDef(b.p).night ? 'Your ' + def.name + ' has buds! They open in the evening.'
                : 'Your ' + def.name + ' is flowering!'), 3400);
            this.sparkle(i, 10);
          }
        }
      }
      this.visitors(dt, P);
      if (GG.Life) GG.Life.update(dt, P);   // v1.28: eggs, caterpillars and chrysalises
      for (i = this.fx.length - 1; i >= 0; i--) {
        var f = this.fx[i];
        f.life -= dt;
        if (f.k === 'drop') { f.vz += 260 * dt; f.z -= f.vz * dt; if (f.z <= 0) f.life = 0; }
        else { f.y -= 12 * dt; }
        if (f.life <= 0) this.fx.splice(i, 1);
      }
      if (this.tapped && !GG.Input.moveTarget && this.near(P) !== this.tapped) this.tapped = null;
    },
    sparkle: function (i, n) {
      var S = SPOTS[i];
      for (var k = 0; k < n; k++) {
        this.fx.push({ k: 'spark', x: S.x + GG.rand(-HALF, HALF), y: S.y - GG.rand(16, 44), life: GG.rand(0.6, 1.3), i: i });
      }
    },

    /* ---------- the creatures that come to her flowers ---------- */
    visitors: function (dt, P) {
      var C = GG.Critters, D = this.data(), phase = GG.Time.phase(), rain = GG.Time.rain;
      var here = 0, i;
      for (i = 0; i < SPOTS.length; i++) {
        var v = this.vis[i];
        if (v && C.list.indexOf(v) < 0) { this.vis[i] = null; this.cool[i] = GG.rand(18, 40); v = null; }
        if (v) here++;
      }
      for (i = 0; i < SPOTS.length; i++) {
        var S = SPOTS[i], b = D.list[i];
        var vv = this.vis[i];
        if (vv) {
          if (GG.Life) GG.Life.maybeLay(i, vv, dt);   // v1.28: it may lay an egg
          /* the first time each one comes, she is told why */
          var key = b.p + ':' + vv.def.id;
          if (!D.seen[key] && vv.flee <= 0 && GG.dist(vv.x, vv.y, vv.bedHome.x, vv.bedHome.y) < 30 &&
              GG.dist(P.x, P.y, S.x, S.y) < 340 && !GG.UI.anyOpen()) {
            D.seen[key] = { day: GG.Time.day };
            GG.Save.save();
            var pd = plantDef(b.p);
            GG.Sfx.unlocked();
            GG.UI.toast('A ' + vv.def.name + ' came to your ' + (pd ? pd.name : 'flowers') + '! ' + vv.line, 6500);
            if (this.openAt >= 0) this.render();
          }
          /* it stays while the flowers are there to visit */
          var stOk = this.state(i);
          if (!b.p || stOk === 'growing' || stOk === 'thirsty' || stOk === 'closed') {
            vv.bedHome = null;
            this.vis[i] = null;
            this.cool[i] = GG.rand(18, 40);
          }
          continue;
        }
        if (this.cool[i] > 0) { this.cool[i] -= dt; continue; }
        if (here >= 3) continue;
        var st = this.state(i);
        if (st !== 'pick' && st !== 'picked') continue;
        var s = seedDef(b.p);
        if (!s || !s.visitors.length) continue;
        if (GG.dist(P.x, P.y, S.x, S.y) > 520) continue;
        var cands = s.visitors.filter(function (q) {
          var d = bugDef(q[0]);
          if (!d) return false;
          if (d.times.indexOf('any') < 0 && d.times.indexOf(phase) < 0) return false;
          if ((rain || GG.Time.snow) && (d.behavior === 'flutter' || d.behavior === 'hover')) return false;
          return true;
        });
        if (!cands.length) { this.cool[i] = 8; continue; }
        var fresh = cands.filter(function (q) { return !D.seen[b.p + ':' + q[0]]; });
        var pickFrom = (fresh.length && Math.random() < 0.75) ? fresh : cands;
        var q = pickFrom[Math.floor(Math.random() * pickFrom.length)];
        if (this.spawn(i, bugDef(q[0]), q[1])) here++;
        else this.cool[i] = 4;
      }
    },
    spawn: function (i, def, line) {
      var C = GG.Critters, W = GG.World, S = SPOTS[i];
      var home = { x: S.x + GG.rand(-7, 7), y: S.y - 14 };
      var flyer = def.behavior === 'flutter' || def.behavior === 'hover' || def.behavior === 'dart' ||
        def.behavior === 'drift' || def.behavior === 'glow';
      var x = home.x, y = home.y;
      if (flyer) {
        var ok = false;
        for (var k = 0; k < 10 && !ok; k++) {
          var a = Math.random() * TAU, d = GG.rand(220, 300);
          x = home.x + Math.cos(a) * d; y = home.y + Math.sin(a) * d * 0.8;
          ok = !W.isWater(x, y) && x > 60 && y > 70 && x < W.W - 60 && y < W.H - 60;
        }
        if (!ok) return false;
      }
      C.add(def, x, y);
      var v = C.list[C.list.length - 1];
      v.bedHome = home;
      v.line = line;
      this.vis[i] = v;
      return true;
    },

    /* ---------- drawing, in among everything else that stands up ---------- */
    collect: function (out, cam) {
      var vw = GG.view.w, vh = GG.view.h;
      for (var i = 0; i < SPOTS.length; i++) {
        var S = SPOTS[i];
        if (S.x + 40 < cam.x || S.x - 40 > cam.x + vw || S.y + 20 < cam.y || S.y - 80 > cam.y + vh) continue;
        if (!S.entry) S.entry = { y: 0, bed: S };
        S.entry.y = S.y; out.push(S.entry);
      }
    },
    drawEntry: function (c, d, cam, t) {
      var S = d.bed;
      this.drawBed(c, S.i, S.x - cam.x, S.y - cam.y, t, true);
      for (var k = 0; k < this.fx.length; k++) {
        var f = this.fx[k];
        if (f.i !== S.i) continue;
        var fx = f.x - cam.x, fy = f.y - cam.y;
        if (f.k === 'drop') {
          c.fillStyle = 'rgba(120,190,255,0.9)';
          ell(c, fx, fy - f.z, 1.1, 2);
        } else {
          c.save();
          c.globalAlpha = Math.max(0, Math.min(1, f.life * 1.6));
          c.fillStyle = '#fff6b0';
          c.translate(fx, fy); c.rotate(t * 2 + k);
          c.fillRect(-2.2, -0.6, 4.4, 1.2); c.fillRect(-0.6, -2.2, 1.2, 4.4);
          c.restore();
        }
      }
    },

    /* The bed itself: a little box of boards, its soil, a seed-packet stake,
       and whatever is growing in it. (x, y) is the middle of the front edge. */
    drawBed: function (c, i, x, y, t, world) {
      var b = this.bed(i), def = plantDef(b.p);
      var wet = b.p ? b.wet > 0 : false;
      var top = y - 19, front = y - 6;
      /* v1.45.1: in the garden the boards, soil and seed-packet stake are
         two pictures, painted once, with the plant drawn live between them */
      var sc = world && !GG.noSprites && c.getTransform ? bedScale() : 0;
      if (sc) {
        var bk = bedPic('b' + (wet ? 1 : 0), sc, function (g) { paintBack(g, 0, 0, wet); });
        c.drawImage(bk.cv, x + bk.L, y + bk.T, bk.W, bk.H);
      } else paintBack(c, x, y, wet);
      /* what is growing */
      this.drawPlant(c, i, x, front - 5, t, world);
      if (GG.Life) GG.Life.draw(c, i, x, y, t, world);   // v1.28
      if (sc) {
        var fr = bedPic('f' + (def ? def.id : '-'), sc, function (g) { paintFront(g, 0, 0, def); });
        c.drawImage(fr.cv, x + fr.L, y + fr.T, fr.W, fr.H);
      } else paintFront(c, x, y, def);
      if (!world) return;
      var st = b.p ? this.state(i) : 'empty';
      /* a thirsty bed shows a little water drop */
      if (st === 'thirsty') {
        var bob = Math.sin(t * 3 + i) * 1.6;
        c.fillStyle = 'rgba(255,255,255,0.9)';
        ell(c, x, top - 18 + bob, 5.4, 6);
        c.fillStyle = '#4aa8f0';
        pen(c, x, top - 24 + bob);
        c.quadraticCurveTo(x + 4, top - 17 + bob, x, top - 14 + bob);
        c.quadraticCurveTo(x - 4, top - 17 + bob, x, top - 24 + bob);
        shut(c);
      } else if (st === 'pick' && Math.sin(t * 2.2 + i * 1.7) > 0.55) {
        c.save();
        c.globalAlpha = 0.85;
        c.fillStyle = '#fff6b0';
        c.translate(x + Math.sin(t + i) * 8, top - 22);
        c.rotate(t * 1.5);
        c.fillRect(-2.6, -0.7, 5.2, 1.4); c.fillRect(-0.7, -2.6, 1.4, 5.2);
        c.restore();
      }
    },

    drawPlant: function (c, i, x, y, t, world) {
      var b = this.bed(i), def = plantDef(b.p), s = seedDef(b.p);
      if (!def || !s) return;
      var g = b.g, k;
      if (g < 0.12) {
        /* little bumps of soil where the seeds went in */
        c.fillStyle = b.wet > 0 ? '#5a3b27' : '#8a6142';
        for (k = -1; k <= 1; k++) ell(c, x + k * 9, y + 1, 2, 1);
        if (g > 0.06) {
          c.fillStyle = '#8fcf5a';
          for (k = -1; k <= 1; k++) ell(c, x + k * 9, y - 0.5, 0.9, 1.2);
        }
        return;
      }
      if (g < 0.42) {
        /* seedlings: a stem and two round first leaves */
        var f = (g - 0.12) / 0.3, h = 2 + f * 6;
        for (k = -1; k <= 1; k++) {
          var sx = x + k * 9, sway = world ? Math.sin(t * 1.6 + k * 2 + i) * 0.6 : 0;
          nib(c, '#6aa63e', 1);
          sline(c, sx, y + 1, sx + sway, y + 1 - h);
          c.fillStyle = '#8fcf5a';
          ell(c, sx + sway - 1.8 - f, y + 1 - h, 1.8 + f, 1.1 + f * 0.4, -0.4);
          ell(c, sx + sway + 1.8 + f, y + 1 - h, 1.8 + f, 1.1 + f * 0.4, 0.4);
        }
        return;
      }
      /* from here on it is the real plant, getting bigger and then opening */
      var u = (g - 0.42) / 0.58;
      var o = this.objs[i];
      o.fruit = def.id;
      if (isVeg(def)) {
        o.ripe = g >= 1 ? 1 : Math.max(0, (u - 0.35) / 0.65) * 0.95;
        var rv = Math.round(10 + u * 6);
        (GG.Props.vegPatch || GG.PlantLive.vegPatch)(c, x, y + 4, rv, t, 0.37 + i * 0.13, null, o);
      } else {
        var bloom = g >= 1 ? 1 : Math.max(0, (u - 0.45) / 0.55) * 0.95;
        if (g >= 1 && this.state(i) === 'closed') bloom = 0.9;
        o.ripe = bloom;
        var r = Math.round((10 + u * 9) * (s.size || 1));   // a sunflower is drawn smaller, to stay in its bed
        (GG.Props.pickFlower || GG.PlantLive.pickFlower)(c, x, y + 2, r, t, 0.29 + i * 0.17, null, o);
      }
    },

    /* ---------- the panel ---------- */
    open: function (i) {
      this.openAt = i;
      this.render();
      GG.UI.open('screen-bed');
    },
    close: function () { this.openAt = -1; },
    render: function (quiet) {
      var i = this.openAt;
      if (i < 0 || !$('screen-bed')) return;
      var b = this.bed(i), def = plantDef(b.p), st = this.state(i), self = this;
      /* the picture of the bed */
      var cv = $('bed-art');
      if (cv) {
        var c = cv.getContext('2d');
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.clearRect(0, 0, cv.width, cv.height);
        c.setTransform(3, 0, 0, 3, 0, 0);
        this.drawBed(c, i, cv.width / 6, cv.height / 3 - 12, performance.now() / 1000, false);
        c.setTransform(1, 0, 0, 1, 0, 0);
      }
      $('bed-kick').textContent = 'Garden bed ' + (i + 1) + '  ·  ' + this.stageName(i);
      $('bed-name').textContent = def ? def.name : 'Ready for seeds';
      var line;
      if (st === 'empty') line = 'Pick seeds from your tin below. You give them their first drink when you plant them.';
      else if (st === 'thirsty') line = 'The soil has dried out, so it has stopped growing. Give it some water!';
      else if (st === 'growing') {
        var left = this.minutesLeft(i), wetLeft = Math.ceil(b.wet / GG.Time.RATE / 60);
        line = 'Growing while the soil is wet. ' + (left <= wetLeft
          ? 'About ' + left + ' more minute' + (left === 1 ? '' : 's') + '.'
          : 'It will need another drink before it is ready. Rain helps, and so does a nap!');
      } else if (st === 'closed') line = 'Its flowers are shut tight in the daytime. They open in the evening, just as the hawk moths come out.';
      else if (st === 'picked') line = 'You picked one today. It will have more tomorrow.';
      else line = isVeg(def) ? 'Ready! Picking it pulls it up, and the bed is empty again.' : 'In flower! You can pick one a day, and it keeps on flowering.';
      $('bed-state').textContent = line;
      var bar = $('bed-bar'), barBox = $('bed-barbox');
      if (barBox) barBox.style.display = b.p && b.g < 1 ? '' : 'none';
      if (bar) bar.style.width = Math.round((b.g || 0) * 100) + '%';
      if (quiet) return;

      /* the buttons */
      var acts = $('bed-acts');
      acts.innerHTML = '';
      function btn(text, cls, fn) {
        var e = GG.el('button', 'btn ' + cls, text);
        e.addEventListener('click', function () { fn(); });
        acts.appendChild(e);
      }
      if (b.p && b.g < 1) btn('Water it', 'primary', function () { self.water(i); self.render(); });
      if (st === 'pick') btn(isVeg(def) ? 'Pick it' : 'Pick one', 'primary', function () {
        var res = self.pick(i);
        GG.UI.close('screen-bed'); self.close();
        if (res && self.onPick) self.onPick(res);
      });
      if (b.p && b.g >= 1 && st !== 'pick') btn('Water it', '', function () { self.water(i); self.render(); });
      if (b.p) btn('Dig it up', 'small', function () {
        GG.UI.ask({ title: 'Dig it up?', q: 'Dig up the ' + (def ? def.name : 'plant') + '?' + (GG.Life ? GG.Life.digWarn(i) : '') +
          ' You keep its seeds, so you can plant it again.', yes: 'Dig it up', no: 'Keep it' }, function (yes) {
          if (!yes) return;
          self.dig(i);
          self.render();
        });
      });
      acts.style.display = acts.children.length ? '' : 'none';
      if (GG.Life) GG.Life.render(i);   // v1.28: from egg to butterfly

      /* the seed tin */
      var tin = $('bed-seeds'), head = $('bed-seedhead');
      tin.innerHTML = '';
      tin.style.display = head.style.display = st === 'empty' ? '' : 'none';
      if (st === 'empty') {
        GG.BED_SEEDS.forEach(function (s) {
          var d = plantDef(s.id), have = self.hasSeed(s.id);
          var e = GG.el('button', 'seedpk' + (have ? '' : ' locked'));
          var pc = document.createElement('canvas'); pc.width = 96; pc.height = 96;
          var g = pc.getContext('2d'); g.scale(2, 2);
          if (have) {
            if (GG.FruitArt && GG.FruitArt.draw) GG.FruitArt.draw(g, d, 24, 22, 1.25, 0);
          } else {
            g.fillStyle = 'rgba(120,100,80,0.35)';
            ell(g, 24, 24, 13, 13);
            g.fillStyle = '#fff'; g.font = '700 16px Fredoka, Nunito, sans-serif';
            g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', 24, 25);
          }
          e.appendChild(pc);
          e.appendChild(GG.el('span', 'nm', have ? d.name : d.name));
          e.appendChild(GG.el('span', 'sub', have
            ? (s.starter && !GG.Save.hasFruit(s.id) ? 'new seeds' : 'from your garden')
            : 'pick one out in the world first'));
          e.addEventListener('click', function () {
            if (!have) {
              GG.Sfx.click();
              GG.UI.toast('Pick a ' + d.name + ' in ' + GG.fruitWhereName(d) + ' to save its seeds.', 3200);
              return;
            }
            self.plant(i, s.id);
            GG.UI.toast('You planted ' + d.name + ' seeds and gave them a drink.', 2600);
            self.render();
          });
          tin.appendChild(e);
        });
      }

      /* who has come to visit, across all four beds */
      var list = $('bed-visitors'), seen = this.data().seen, total = 0, got = 0;
      list.innerHTML = '';
      GG.BED_SEEDS.forEach(function (s) {
        var d = plantDef(s.id);
        s.visitors.forEach(function (q) {
          var bd = bugDef(q[0]);
          if (!bd) return;
          total++;
          var has = !!seen[s.id + ':' + q[0]];
          if (has) got++;
          var row = GG.el('div', 'favrow bedvis' + (has ? ' done' : ''));
          var vc = document.createElement('canvas'); vc.width = 128; vc.height = 112;
          var vg = vc.getContext('2d'); vg.scale(2, 2);
          GG.BugArt.draw(vg, bd, 32, 28, 1.7, -Math.PI / 2, 1.2, has ? null : { silhouette: true });
          row.appendChild(vc);
          var tx = GG.el('div', 'grow');
          tx.appendChild(GG.el('div', 'who', 'to ' + d.name));
          tx.appendChild(GG.el('div', 'what', has ? bd.name : '???'));
          tx.appendChild(GG.el('div', 'why', has ? q[1] : 'Grow ' + d.name + ' and watch who comes.'));
          row.appendChild(tx);
          row.appendChild(GG.el('div', 'tick', has ? '✓' : '?'));
          list.appendChild(row);
        });
      });
      $('bed-vcount').textContent = got + ' of ' + total + ' garden visitors seen. Each one comes to a flower it really visits.';
    },

    init: function () {
      var self = this;
      document.querySelectorAll('[data-close="screen-bed"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    }
  };

  /* ---------- the creatures' pull towards the flower they came to ---------- */
  Beds.pull = function (v, dt) {
    var h = v.bedHome;
    if (!h || v.flee > 0 || v.angry > 0 || v.prey) return;
    var dx = h.x - v.x, dy = h.y - v.y, d = Math.sqrt(dx * dx + dy * dy);
    if (d < 1) return;
    var k = Math.min(0.9, Math.max(0, (d - 14) / 50));
    var sp = Math.sqrt(v.vx * v.vx + v.vy * v.vy) || v.def.speed * 0.5;
    if (d < 22) sp *= 0.35;   // pottering about on the flowers
    v.vx = v.vx * (1 - k) + dx / d * sp * k;
    v.vy = v.vy * (1 - k) + dy / d * sp * k;
    if (k > 0.2) v.angle = GG.angLerp(v.angle, Math.atan2(v.vy, v.vx), Math.min(1, dt * 3));
  };
})(window.GG = window.GG || {});
