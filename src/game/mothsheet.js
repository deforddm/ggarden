/* Guin's Garden - v1.26: the moth sheet.

   A white sheet hung between two poles on the grass by the creek, with a
   lantern beside it. After dark she switches the lantern on, and the night
   insects that really do come to lights fly in and land on the sheet, where
   she can see them close up (and catch them, if she likes). This is how
   people who study moths really find them: a bright light and a white sheet.

   Nobody has to wait all night. At first light the lantern goes out by
   itself, the way moth-watchers switch off before morning, so the moths can
   fly off and hide before the birds wake up.

   What she has seen lives in Save.data.mothSheet, which an older save does
   not have yet: it is made the first time it is needed, so nothing she has is
   touched. */
(function (GG) {
  'use strict';
  var $ = GG.$;
  var TAU = Math.PI * 2;

  /* Who comes to the sheet, and the true thing she learns the first time
     each one lands. Every one of them really does turn up at a lit sheet at
     night - even the spider, which comes for the others. */
  var VISITORS = [
    ['rosy_maple', 'Like most moths, it hides all day and flies at night. On the white sheet you can see how fuzzy it is, like a tiny pink and yellow toy.'],
    ['luna_moth', 'A grown-up luna moth has no mouth at all. It lives for about a week, and spends every night of it looking for a mate.'],
    ['io_moth', 'When something bothers it, an io moth flicks its front wings open. The two big spots on its back wings look like eyes staring back.'],
    ['hawk_moth', 'Hawk moths are some of the fastest fliers of all the insects. They sip nectar while they hover, like a hummingbird.'],
    ['tiger_moth', 'Some tiger moths can hear a bat coming. They answer with clicks that tell the bat they taste nasty, and a few can even jam its sonar.'],
    ['leafroller', 'A small brown moth with a clever caterpillar: it rolls a leaf around itself with silk and lives inside, safe from birds.'],
    ['winter_moth', 'A moth in the middle of winter! Only the boys can fly. The girls have just little stubs for wings, so they walk up tree trunks instead.'],
    ['caddisfly', 'Caddisflies come up from the creek. Their young live under the water in little tubes they build out of sand grains and bits of stick.'],
    ['crane_fly', 'Crane flies look like giant mosquitoes, but they cannot bite. Most grown-up crane flies hardly eat at all.'],
    ['lacewing', 'Green lacewings can hear a bat squeak through their wings. When one comes close, they fold up and drop out of the air.'],
    ['mayfly', 'A grown-up mayfly cannot eat. Most only live a day or two, just long enough to dance over the water, mate and lay their eggs.'],
    ['stonefly', 'Stoneflies only grow up in clean, cold water, so one on your sheet is a good sign that the creek is healthy.'],
    ['dobsonfly', 'A boy dobsonfly has huge curved jaws, but they are for wrestling other boys and are too long to pinch hard. The girl’s short jaws pinch harder!'],
    ['tenlined_beetle', 'Pick one up and a ten-lined June beetle squeaks by rubbing its tummy on its wing cases. The boys smell for girls with their big fan-shaped feelers.'],
    ['stag_beetle', 'A boy stag beetle uses his big jaws like antlers, to push other boys off a branch. They fly on warm evenings, and lights pull them in.'],
    ['rhino_beetle', 'Rhinoceros beetles are some of the strongest animals for their size. Their young grow for a year or more as fat grubs in rotting wood.'],
    ['click_beetle', 'Put a click beetle on its back and it bends, then snaps with a loud click and flips into the air to land the right way up.'],
    ['katydid', 'Katydids sing at night by rubbing their wings together, and they listen with ears on their front legs!'],
    ['antlion', 'This lacy flier is a grown-up antlion. When it was young it dug a little pit in the sand and waited at the bottom for ants to slip in.'],
    ['cross_orbweaver', 'This one is not here for the light. Spiders know a lamp brings bugs, so they spin their webs right beside one.']
  ];

  /* Where the visitors settle on the cloth: across from the middle, and how
     high up. Each one sits 15 in front of the sheet's foot (clear of the
     poles and the sheet itself, for walking), so 15 is added to the height. */
  var FRONT = 15;
  var SPOTS = [[-17, 42], [17, 42], [-18, 22], [18, 21], [0, 32], [0, 12]];
  var LIT = { alpha: 1 }, GLIDE = { alpha: 1 };   // reused every frame
  var MAX_ON = 4;           // at most this many on the sheet at once
  var HALF = 34;            // half the width, poles and all

  function bugDef(id) { return GG.BUG_BY_ID ? GG.BUG_BY_ID[id] : null; }
  function lineOf(id) {
    for (var i = 0; i < VISITORS.length; i++) if (VISITORS[i][0] === id) return VISITORS[i][1];
    return '';
  }
  function ell(c, x, y, rx, ry, rot) {
    c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, TAU); c.fill();
  }
  function walker(def) {
    var b = def.behavior;
    return !(b === 'flutter' || b === 'hover' || b === 'dart' || b === 'drift' || b === 'glow');
  }

  var MS = GG.MothSheet = {
    VISITORS: VISITORS,
    SPOTS: SPOTS,
    on: false,          // is the lantern lit? (not saved: it goes out by morning)
    vis: [],            // the creatures on (or flying to) the sheet now
    cool: 4,            // seconds until the next one may come
    tapped: false,      // she tapped the sheet, so it wins over NET there
    open_: false,       // the card is showing
    hinted: false,      // told her about it once this evening
    toldOut: false,
    specks: null,       // the little moths circling the lantern

    /* ---------- the saved part ---------- */
    data: function () {
      var d = GG.Save.data;
      if (!d.mothSheet || typeof d.mothSheet !== 'object') d.mothSheet = { seen: {}, lit: 0 };
      if (!d.mothSheet.seen || typeof d.mothSheet.seen !== 'object') d.mothSheet.seen = {};
      if (!(d.mothSheet.lit >= 0)) d.mothSheet.lit = 0;
      return d.mothSheet;
    },
    /* read it without making it, for the checks made every frame */
    peek: function () {
      var d = GG.Save.data.mothSheet;
      return d && typeof d === 'object' && d.seen && typeof d.seen === 'object' ? d : { seen: {}, lit: 0 };
    },
    prop: function () { return GG.World && GG.World.mothSheet; },
    dark: function () { var ph = GG.Time.phase(); return ph === 'evening' || ph === 'night'; },
    seenCount: function () {
      var s = this.peek().seen, n = 0;
      for (var i = 0; i < VISITORS.length; i++) if (s[VISITORS[i][0]]) n++;
      return n;
    },

    /* ---------- where it is ---------- */
    near: function (P) {
      var S = this.prop();
      if (!S) return null;
      var dx = Math.abs(P.x - S.x), dy = P.y - S.y;
      return (dx < HALF + 6 && dy > 8 && dy < 54) ? S : null;
    },
    at: function (x, y) {
      var S = this.prop();
      if (!S) return null;
      return (Math.abs(x - S.x) < HALF + 4 && y > S.y - 62 && y < S.y + 12) ? S : null;
    },
    front: function () { var S = this.prop(); return { x: S.x, y: S.y + 30 }; },

    /* ---------- the button and the prompt ---------- */
    labelOf: function () {
      if (this.on) return ['LOOK', 'moth sheet'];
      if (this.dark()) return ['LIGHT', 'lantern'];
      return ['LOOK', 'moth sheet'];
    },
    promptOf: function () {
      if (this.on) return 'Tap to look at your moth sheet';
      if (this.dark()) return 'Tap to switch the lantern on';
      return 'A sheet for moths. Come back after dark';
    },
    act: function () {
      GG.Input.clearTarget();
      this.tapped = false;
      if (!this.on && this.dark()) { this.light(); return; }
      GG.Sfx.click();
      this.open();
    },

    /* ---------- the lantern ---------- */
    light: function () {
      if (this.on || !this.dark()) return false;
      var D = this.data();
      this.on = true;
      this.cool = GG.rand(3, 5);
      this.toldOut = false;
      GG.Sfx.click();
      GG.UI.toast(D.lit === 0
        ? 'You switch the lantern on. Night insects will come to the white sheet. Keep still and watch!'
        : 'You switch the lantern on. Now keep still and watch the sheet.', 3600);
      D.lit++;
      GG.Save.save();
      if (this.open_) this.render();
      return true;
    },
    off: function (why) {
      if (!this.on) return;
      this.on = false;
      for (var i = 0; i < this.vis.length; i++) this.leave(this.vis[i], true);
      this.vis.length = 0;
      if (why === 'morning') {
        var P = GG.Player, S = this.prop();
        if (S && GG.dist(P.x, P.y, S.x, S.y) < 600 && !this.toldOut) {
          this.toldOut = true;
          GG.UI.toast('Morning! You switch the lantern off, so the moths can fly away and hide before the birds wake up.', 4200);
        }
      } else if (why === 'her') {
        GG.UI.toast('You switch the lantern off. The visitors drift away into the dark.', 2800);
      }
      if (this.open_) this.render();
    },

    /* ---------- every frame, out in the world ---------- */
    update: function (dt, P) {
      var S = this.prop();
      if (!S) return;
      var dark = this.dark();
      if (this.on && !dark) this.off('morning');
      if (!dark) this.hinted = false;
      /* the first dark evening she comes by, tell her what it is for */
      if (dark && !this.on && !this.hinted && !(this.peek().lit > 0) &&
          GG.dist(P.x, P.y, S.x, S.y) < 320 && !GG.UI.anyOpen()) {
        this.hinted = true;
        GG.UI.toast('It is getting dark! The white sheet by the creek is for moths. Switch its lantern on and see who comes.', 4600);
      }
      if (this.tapped && !GG.Input.moveTarget && !this.near(P)) this.tapped = false;
      this.visitors(dt, P, S);
    },

    /* ---------- the creatures that come to the light ---------- */
    visitors: function (dt, P, S) {
      if (!this.on && !this.vis.length) return;
      var C = GG.Critters, D = this.data(), i;
      for (i = this.vis.length - 1; i >= 0; i--) {
        var v = this.vis[i];
        if (C.list.indexOf(v) < 0 || !v.sheetHome || v.sheetLeave) { this.vis.splice(i, 1); this.cool = Math.max(this.cool, GG.rand(3, 6)); continue; }
        if (!v.settled) continue;
        /* the first time each kind lands, she is told about it */
        if (!D.seen[v.def.id] && GG.dist(P.x, P.y, S.x, S.y) < 340 && !GG.UI.anyOpen()) {
          D.seen[v.def.id] = { day: GG.Time.day };
          GG.Save.save();
          GG.Sfx.unlocked();
          GG.UI.toast('A ' + v.def.name + ' landed on your sheet! ' + lineOf(v.def.id), 7000);
          if (this.open_) this.render();
        }
        /* after a while on the sheet it flies off again, and makes room */
        v.sheetStay -= dt;
        if (v.sheetStay <= 0) { this.leave(v, false); this.vis.splice(i, 1); this.cool = Math.max(this.cool, GG.rand(2, 5)); }
      }
      if (!this.on) return;
      if (this.cool > 0) { this.cool -= dt; return; }
      if (this.vis.length >= MAX_ON) return;
      if (GG.dist(P.x, P.y, S.x, S.y) > 560) return;
      var phase = GG.Time.phase(), rain = GG.Time.rain, here = {};
      for (i = 0; i < this.vis.length; i++) here[this.vis[i].def.id] = 1;
      var cands = [];
      for (i = 0; i < VISITORS.length; i++) {
        var d = bugDef(VISITORS[i][0]);
        if (!d || here[d.id]) continue;
        if (d.months && !GG.Critters.inSeason(d)) continue;   // v1.51
        if (d.times.indexOf('any') < 0 && d.times.indexOf(phase) < 0) continue;
        if ((rain || GG.Time.snow) && (d.behavior === 'flutter' || d.behavior === 'hover')) continue;
        cands.push({ b: d, w: 1 / Math.pow(d.rarity, 1.6) });
      }
      if (!cands.length) { this.cool = 6; return; }
      var fresh = cands.filter(function (q) { return !D.seen[q.b.id]; });
      var def = GG.Critters.pickWeighted(fresh.length && Math.random() < 0.7 ? fresh : cands);
      if (def && this.spawn(def, S)) this.cool = GG.rand(5, 10);
      else this.cool = 3;
    },
    freeSpot: function (def) {
      var used = {}, i;
      for (i = 0; i < this.vis.length; i++) used[this.vis[i].sheetSpot] = 1;
      var free = [];
      for (i = 0; i < SPOTS.length; i++) if (!used[i]) free.push(i);
      if (!free.length) return -1;
      /* walkers climb up from the bottom, so they take the lower spots */
      if (walker(def)) {
        var low = free.filter(function (k) { return SPOTS[k][1] < 30; });
        if (low.length) free = low;
      }
      /* v1.26: the one furthest from the others, so big moths do not pile up */
      var best = -1, pick = [];
      for (i = 0; i < free.length; i++) {
        var f = SPOTS[free[i]], d = 99;
        for (var j = 0; j < this.vis.length; j++) {
          var u = SPOTS[this.vis[j].sheetSpot];
          if (u) d = Math.min(d, Math.sqrt((f[0] - u[0]) * (f[0] - u[0]) + (f[1] - u[1]) * (f[1] - u[1])));
        }
        if (d > best + 4) { best = d; pick = [free[i]]; }
        else if (d > best - 4) pick.push(free[i]);
      }
      return pick[Math.floor(Math.random() * pick.length)];
    },
    spawn: function (def, S) {
      var C = GG.Critters, W = GG.World;
      var k = this.freeSpot(def);
      if (k < 0) return false;
      var home = { x: S.x + SPOTS[k][0], y: S.y + FRONT, z: SPOTS[k][1] + FRONT, a: -Math.PI / 2 + GG.rand(-0.35, 0.35) };
      var walk = walker(def), x = home.x, y = home.y, ok = false;
      for (var n = 0; n < 12 && !ok; n++) {
        /* a walker comes from in front, so it never has to get round the sheet */
        var a = walk ? GG.rand(0.18, 0.82) * Math.PI : Math.random() * TAU, dd = walk ? GG.rand(70, 120) : GG.rand(220, 300);
        x = home.x + Math.cos(a) * dd; y = home.y + Math.sin(a) * dd * 0.8;
        ok = !W.isWater(x, y) && x > 60 && y > 70 && x < W.W - 60 && y < W.H - 60 &&
          (!walk || !W.blocked(x, y, 6));
      }
      if (!ok) return false;
      C.add(def, x, y);
      var v = C.list[C.list.length - 1];
      v.sheetHome = home;
      v.sheetSpot = k;
      v.sheetStay = GG.rand(25, 50);
      v.settled = false;
      this.vis.push(v);
      return true;
    },
    /* it lets go of the sheet: it drifts back down to its usual height and
       goes about its night */
    leave: function (v, scared) {
      if (!v || !v.sheetHome) return;
      v.sheetLeave = true;
      v.settled = false;
      v.angle = -Math.PI / 2 + GG.rand(-1.4, 1.4) + (Math.random() < 0.5 ? 0 : Math.PI);
      if (scared) v.flee = GG.rand(0.8, 1.4);
    },

    /* ---------- drawing ---------- */
    /* where the lantern hangs, from the sheet's foot */
    LANTERN: [-40, -38],

    /* the cloth, hung from the cord, its foot spread on the grass */
    cloth: function (c, x, y, t, fill, edge) {
      var sw = Math.sin(t * 0.9) * 1.1, top = y - 55, bot = y - 5;
      c.fillStyle = fill;
      c.beginPath();
      c.moveTo(x - 29, top);
      c.quadraticCurveTo(x, top + 2.2, x + 29, top);
      c.lineTo(x + 29 + sw * 0.6, bot);
      c.quadraticCurveTo(x + sw, bot + 1.6, x - 29 + sw * 0.6, bot);
      c.closePath(); c.fill();
      /* the bottom of the sheet lies out flat on the grass */
      c.beginPath();
      c.moveTo(x - 29 + sw * 0.6, bot);
      c.lineTo(x + 29 + sw * 0.6, bot);
      c.lineTo(x + 33, y + 7);
      c.lineTo(x - 33, y + 7);
      c.closePath(); c.fill();
      if (edge) {
        c.strokeStyle = edge; c.lineWidth = 0.7;
        c.beginPath(); c.moveTo(x - 29 + sw * 0.6, bot); c.lineTo(x + 29 + sw * 0.6, bot); c.stroke();
      }
    },

    drawProp: function (c, x, y, r, t, lit) {
      var L = this.LANTERN;
      /* shadow */
      c.fillStyle = 'rgba(30,50,20,0.2)';
      ell(c, x + 1, y + 4, 38, 7);
      /* the poles */
      c.fillStyle = '#7a5530';
      c.fillRect(x - 33.5, y - 60, 3, 61);
      c.fillRect(x + 30.5, y - 60, 3, 61);
      c.fillStyle = '#9a7040';
      c.fillRect(x - 33.5, y - 60, 1.2, 61);
      c.fillRect(x + 30.5, y - 60, 1.2, 61);
      c.fillStyle = '#5e3f22';
      ell(c, x - 32, y - 60.5, 2, 1.2); ell(c, x + 32, y - 60.5, 2, 1.2);
      /* the cord */
      c.strokeStyle = '#d8c9a6'; c.lineWidth = 0.8;
      c.beginPath(); c.moveTo(x - 32, y - 56); c.quadraticCurveTo(x, y - 53, x + 32, y - 56); c.stroke();
      /* the sheet, white, with a few soft folds */
      this.cloth(c, x, y, t, lit ? '#fffdf2' : '#f1eee4', 'rgba(150,140,120,0.35)');
      c.strokeStyle = 'rgba(150,140,120,0.22)'; c.lineWidth = 1;
      for (var k = -2; k <= 2; k++) {
        if (k === 0) continue;
        var fx = x + k * 10.5;
        c.beginPath(); c.moveTo(fx, y - 53); c.quadraticCurveTo(fx + 1.2, y - 30, fx + Math.sin(t * 0.9) * 0.6, y - 6); c.stroke();
      }
      /* pegs on the cord */
      c.fillStyle = '#c9a26a';
      for (k = -1; k <= 1; k++) c.fillRect(x + k * 20 - 0.8, y - 57, 1.6, 4);
      /* the hook, and the lantern hanging from it */
      var lx = x + L[0], ly = y + L[1];
      c.strokeStyle = '#3d3a36'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(x - 32, y - 50); c.lineTo(lx - 1, y - 50); c.quadraticCurveTo(lx, y - 50, lx, y - 47); c.stroke();
      c.beginPath(); c.moveTo(lx, y - 47); c.lineTo(lx, ly - 6); c.stroke();
      c.fillStyle = '#3d3a36';
      c.beginPath(); c.moveTo(lx - 3.4, ly - 5); c.lineTo(lx + 3.4, ly - 5); c.lineTo(lx + 2.2, ly - 7.2); c.lineTo(lx - 2.2, ly - 7.2); c.closePath(); c.fill();
      c.fillStyle = lit ? '#fff4c2' : '#8b97a0';
      GG.roundRect(c, lx - 3, ly - 5, 6, 8.5, 1.4); c.fill();
      if (lit) { c.fillStyle = '#ffd25e'; ell(c, lx, ly - 0.6, 1.5, 2.4); }
      else { c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(lx - 2, ly - 4, 1, 6); }
      c.fillStyle = '#3d3a36';
      c.fillRect(lx - 3.6, ly + 3.2, 7.2, 1.6);
      c.fillRect(lx - 0.4, ly - 5, 0.8, 8.5);
    },

    /* After the light of the hour has been laid over the world: the lit
       sheet, whoever is on it, and the glow of the lantern. */
    drawLit: function (c, cam, t, night) {
      var S = this.prop();
      if (!S || !this.on) return;
      var x = S.x - cam.x, y = S.y - cam.y;
      if (x < -160 || x > GG.view.w + 160 || y < -120 || y > GG.view.h + 160) return;
      var k = Math.max(0, Math.min(1, night * 1.25));
      var L = this.LANTERN, lx = x + L[0], ly = y + L[1];
      if (k > 0.02) {
        c.save();
        /* the cloth shines back the lantern's light */
        c.globalAlpha = k * 0.8;
        this.cloth(c, x, y, t, '#fffbe8', null);
        c.restore();
      }
      /* the insects on it are lit up too. One that has settled is drawn
         only here (the critters skip it), so it costs one drawing, not two */
      var A = GG.BugArt;
      for (var i = 0; i < this.vis.length; i++) {
        var v = this.vis[i];
        if (!v.sheetHome || v.sheetLeave || v.sz == null) continue;
        if (v.settled) {
          A.draw(c, v.def, v.x - cam.x, v.y - cam.y - v.z, v.ss || 1.15, v.angle, 0, LIT);
          continue;
        }
        if (k <= 0.02) continue;
        var near = GG.dist(v.x, v.y, v.sheetHome.x, v.sheetHome.y);
        if (near > 30) continue;
        GLIDE.alpha = k * 0.85 * (1 - near / 30);
        A.draw(c, v.def, v.x - cam.x, v.y - cam.y - v.z, v.ss || 1.15, v.angle, v.t, GLIDE);
      }
      if (k <= 0.02) return;
      /* the glow */
      var g = GG.YardArt && GG.YardArt.glowSprite ? GG.YardArt.glowSprite() : null;
      if (g) {
        c.save();
        c.globalCompositeOperation = 'lighter';
        var fl = 0.92 + 0.08 * Math.sin(t * 7.3) * Math.sin(t * 3.1);
        c.globalAlpha = k * 0.32;
        c.drawImage(g, x - 70, y - 70, 140, 110);
        c.globalAlpha = k * 0.75 * fl;
        c.drawImage(g, lx - 34, ly - 34, 68, 68);
        c.globalAlpha = k * 0.9;
        c.drawImage(g, lx - 9, ly - 10, 18, 18);
        /* a few small moths that never land, going round and round the lamp */
        c.fillStyle = 'rgba(255,246,214,1)';
        for (var s = 0; s < 4; s++) {
          var a = t * (2.1 + s * 0.37) + s * 1.7, rr = 7 + s * 3 + Math.sin(t * 1.3 + s) * 2;
          var sx = lx + Math.cos(a) * rr, sy = ly + Math.sin(a) * rr * 0.7 - 2;
          c.globalAlpha = k * (0.45 + 0.3 * Math.sin(t * 5 + s));
          ell(c, sx, sy, 1.3 + Math.abs(Math.sin(t * 22 + s)) * 0.9, 0.8);
        }
        c.restore();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.open_ = true;
      this.render();
      GG.UI.open('screen-sheet');
    },
    close: function () { this.open_ = false; },
    render: function () {
      if (!this.open_ || !$('screen-sheet')) return;
      var self = this, D = this.peek(), dark = this.dark(), onNow = [], i;
      for (i = 0; i < this.vis.length; i++) if (this.vis[i].settled) onNow.push(this.vis[i]);
      /* the picture: the sheet, and whoever is on it right now */
      var cv = $('msh-art');
      if (cv) {
        var c = cv.getContext('2d');
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.clearRect(0, 0, cv.width, cv.height);
        c.fillStyle = this.on ? '#2b3557' : (dark ? '#47517a' : '#eaf6dc');
        c.fillRect(0, 0, cv.width, cv.height);
        c.setTransform(2.4, 0, 0, 2.4, 0, 0);
        var bx = 56, by = 74;
        this.drawProp(c, bx, by, 34, 0, this.on);
        for (i = 0; i < onNow.length; i++) {
          var v = onNow[i], h = v.sheetHome;
          GG.BugArt.draw(c, v.def, bx + (h.x - this.prop().x), by + FRONT - h.z, 0.95, h.a, 0);
        }
        if (this.on && GG.YardArt && GG.YardArt.glowSprite) {
          c.globalCompositeOperation = 'lighter';
          c.globalAlpha = 0.55;
          c.drawImage(GG.YardArt.glowSprite(), bx + this.LANTERN[0] - 22, by + this.LANTERN[1] - 22, 44, 44);
          c.globalAlpha = 1;
          c.globalCompositeOperation = 'source-over';
        }
        c.setTransform(1, 0, 0, 1, 0, 0);
      }
      $('msh-kick').textContent = this.on ? 'The lantern is on' : (dark ? 'Dark enough now' : 'Daytime');
      var names = onNow.map(function (q) { return q.def.name; });
      $('msh-name').textContent = this.on
        ? (names.length ? names.length + ' on the sheet' : 'Nobody yet')
        : 'The Moth Sheet';
      var line;
      if (this.on) line = names.length ? 'On the sheet now: ' + names.join(', ') + '.' : 'Keep still and keep watching. They come in out of the dark one at a time.';
      else if (dark) line = 'It is dark enough now. Switch the lantern on, then wait quietly and watch the sheet.';
      else line = 'Moths are hiding and asleep in the daytime. Come back in the evening and switch the lantern on.';
      $('msh-state').textContent = line;

      var acts = $('msh-acts');
      acts.innerHTML = '';
      function btn(text, cls, fn) {
        var e = GG.el('button', 'btn ' + cls, text);
        e.addEventListener('click', function () { fn(); });
        acts.appendChild(e);
      }
      if (!this.on && dark) btn('Switch the lantern on', 'primary', function () {
        self.light();
        GG.UI.close('screen-sheet'); self.close();
      });
      if (this.on) btn('Switch it off', 'small', function () { GG.Sfx.click(); self.off('her'); });
      acts.style.display = acts.children.length ? '' : 'none';

      /* every night visitor, and the ones she has seen */
      var list = $('msh-visitors'), got = 0;
      list.innerHTML = '';
      VISITORS.forEach(function (q) {
        var bd = bugDef(q[0]);
        if (!bd) return;
        var has = !!D.seen[q[0]];
        if (has) got++;
        var row = GG.el('div', 'favrow bedvis mothvis' + (has ? ' done' : ''));
        var vc = document.createElement('canvas'); vc.width = 128; vc.height = 112;
        var vg = vc.getContext('2d'); vg.scale(2, 2);
        GG.BugArt.draw(vg, bd, 32, 28, 1.5, -Math.PI / 2, 0, has ? null : { silhouette: true });
        row.appendChild(vc);
        var tx = GG.el('div', 'grow');
        tx.appendChild(GG.el('div', 'who', bd.months ? 'winter nights only' : (bd.times.indexOf('evening') >= 0 ? 'evening and night' : 'only at night')));
        tx.appendChild(GG.el('div', 'what', has ? bd.name : '???'));
        tx.appendChild(GG.el('div', 'why', has ? q[1] : 'Light the lantern and watch who lands.'));
        row.appendChild(tx);
        row.appendChild(GG.el('div', 'tick', has ? '✓' : '?'));
        list.appendChild(row);
      });
      $('msh-count').textContent = got + ' of ' + VISITORS.length + ' night visitors seen on your sheet.';
    },

    init: function () {
      var self = this;
      document.querySelectorAll('[data-close="screen-sheet"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    }
  };

  /* ---------- a visitor's pull towards its place on the sheet ---------- */
  MS.pull = function (v, dt) {
    var h = v.sheetHome;
    if (!h) return;
    v.prey = null; v.hunt = 1;
    if (v.sheetLeave) {
      /* back down to its usual height, then it is an ordinary bug again */
      var sz = v.sz == null ? v.z : v.sz;
      v.sz = sz + (v.baseZ - sz) * Math.min(1, dt * 2.2);
      v.z = Math.max(v.z, v.sz);
      v.ss = (v.ss || 1.15) + (1.15 - (v.ss || 1.15)) * Math.min(1, dt * 3);
      if (Math.abs(v.sz - v.baseZ) < 1) {
        v.sheetHome = null; v.sheetLeave = false; v.sz = null; v.ss = null; v.settled = false;
      }
      return;
    }
    if (v.flee > 0 || v.angry > 0) { MS.leave(v, false); return; }
    var dx = h.x - v.x, dy = h.y - v.y, d = Math.sqrt(dx * dx + dy * dy);
    if (v.settled || d < 28) {
      /* glide the last little way in, then hold still on the cloth */
      var k = Math.min(1, dt * 2.6);
      v.x += dx * k; v.y += dy * k;
      var z0 = v.sz == null ? v.z : v.sz;
      v.sz = z0 + (h.z - z0) * k;
      v.z = v.sz;
      v.vx = v.vy = 0;
      v.ss = (v.ss || 1.15) + (0.95 - (v.ss || 1.15)) * k;
      v.angle = GG.angLerp(v.angle, h.a, k);
      v.alert = 0; v.calm = 0;   // dozy on the sheet: they let her come close
      if (!v.settled && Math.abs(dx) < 1.2 && Math.abs(dy) < 1.2 && Math.abs(h.z - v.sz) < 1.2) v.settled = true;
      return;
    }
    v.sz = null;
    /* drawn in to the light: mostly straight at it, with a little wobble */
    var sp = Math.max(v.def.speed, 26) * (d < 70 ? 0.8 : 1.1);
    var ux = dx / d, uy = dy / d, wob = Math.sin(v.t * 3.1) * 0.35;
    var kk = 0.85;
    v.vx = v.vx * (1 - kk) + (ux - uy * wob) * sp * kk;
    v.vy = v.vy * (1 - kk) + (uy + ux * wob) * sp * kk;
    v.angle = Math.atan2(v.vy, v.vx);
  };

  /* ---------- the sheet as a thing standing in the world ---------- */
  if (GG.Props) {
    GG.Props.mothSheet = function (c, x, y, r, t) {
      MS.drawProp(c, x, y, r, t, MS.on);
    };
  }
})(window.GG = window.GG || {});
