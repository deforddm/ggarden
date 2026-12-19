/* Guin's Garden - v1.56: the seed tower.

   Not far from the house stands a wooden lookout tower, 10 metres tall,
   with a windsock on top. Up there she drops seeds one at a time and
   watches where each one lands: a fair test, because every seed falls from
   the same height in the same wind, so only the seed changes. She picks the
   wind too: a light, a gentle or a moderate breeze.

   A seed drifting down falls at its own steady speed while the wind pushes
   it along, so it lands height x wind speed / falling speed away (the
   simple sum that seed scientists start from). Slow fallers go far. The
   acorn and the burdock burr have no wing or parachute: they drop almost
   straight down, and an animal carries them off instead.

   What is true here, and where it was checked (December 2026):
   - Physics Today, "Dandelion seeds are optimized for wind-based travel"
     (on Cummins et al., Nature 2018): the seed falls at its terminal
     velocity, "about 39 cm/s"; its parachute (pappus) is about 92% empty
     space; a separated vortex ring forms above it and prolongs the descent
   - David F. Greene, seed dispersal, chapter 17 "Dispersal by wind": the
     basic sum x = uh/f (distance = wind speed x release height / fall rate);
     "paper birch falls at about 0.6 meters per second"; redwood "descends at
     about 1.3 meter per second"; "basswood descends at about 1.7 meters per
     second"
   - Ortega-Jimenez, Kim and Dudley, "Superb autorotator", Journal of the
     Royal Society Interface 2019: freely falling Norway maple seeds
     descend at 1.0 m/s
   - Caltech news, "Maple Seeds and Animals Exploit Same Trick to Fly": the
     seeds spin like little helicopters; the vortex "doubles the lift"
   - UNH Extension, "The Mighty Birch Seed": tiny winged seeds; some are
     "blown onto the snow surface during the winter" and can travel "over
     250 feet from the parent tree" across it
   - US National Park Service, "Coast Redwood": "over 350 feet, making it
     the tallest tree in the world"; "1-inch-long woody female cones"
   - US Forest Service Silvics, white basswood: fruits "in clusters of six
     or seven on bracts" shaped "like long, slender leaves" that "may serve
     as wings"; ripen in September and October, "dispersed in the winter
     and spring"
   - University of Illinois Extension, "Blue jays and pin oaks": jays fly
     off with acorns and bury them; a jay "will not recall every single
     stash"; squirrels "likely do their fair share". Penn State Extension,
     "Go nuts for acorns": "the relatively large size of the oak seed"; a
     blue jay's throat pouch lets it carry "up to five acorns at a time";
     blue jays "disperse acorns a half-mile or more away from the mother
     tree"; animals that "forget" where they buried them "may have
     inadvertently planted an oak tree"
   - National Inventors Hall of Fame, "How Did a Walk in the Woods Lead to
     the Invention of VELCRO Fasteners?": in 1941 "burrs from burdock plants
     clung to his pants and his dog's fur"; "covered in thousands of tiny
     hooks"; patented May 13, 1955. Lemelson-MIT: "nature's way of ensuring
     that the seeds inside the burr would be spread far and wide"
   - Met Office, Beaufort wind force scale: mean speeds light breeze 3 m/s,
     gentle breeze 5 m/s, moderate breeze 7 m/s. National Weather Service
     (Miami), Beaufort scale on land: "Wind felt on face; leaves rustle";
     "Leaves and small twigs in constant motion"; "Raises dust and loose
     paper; small branches are moved"

   Saved as Save.data.seeds, which an older save does not have yet:
     { tried: { id: 1 }, res: { id: { 3: m, 5: m, 7: m } or { by } }, q, hinted } */
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2;
  var REACH = 62, HINT = 520, H = 10, G = 9.8;
  var FLORA = { flower: 1, grassTuft: 1, clover: 1 };
  /* the other places she can stand and use something */
  var SPOT = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1 };
  var PAY = 1, Q_PAY = 2;
  /* the card: the tower's foot at TX, the ground at GY, S0 pixels a metre at most */
  var CW = 600, CH = 340, TX = 58, GY = 286, S0 = 17;

  GG.SEED_FLY = [
    { id: 'dandelion', noun: 'dandelion seed', name: 'Dandelion', vt: 0.39, fall: 'about 39 cm a second', col: '#e8b13a',
      say: 'A dandelion seed hangs under a fluffy parachute that is mostly empty space. A ring of swirling air forms just above the parachute and helps hold it up.' },
    { id: 'birch', noun: 'birch seed', name: 'Birch', vt: 0.6, fall: 'about 60 cm a second', col: '#8a6a3c',
      say: 'Birch seeds are tiny and have wings. Some stay on the tree into winter, then blow onto the snow, and can skid across it for more than 75 metres (250 feet)!' },
    { id: 'maple', noun: 'maple key', name: 'Maple key', vt: 1.0, fall: 'about 1 metre a second', col: '#c8823c',
      say: 'A maple key spins like a little helicopter as it falls. The spinning makes a swirl of air over its wing that doubles the lift, so it comes down slowly.' },
    { id: 'redwood', noun: 'redwood seed', name: 'Redwood', vt: 1.3, fall: 'about 1.3 metres a second', col: '#a2502e',
      say: 'Coast redwoods are the tallest trees in the world, more than 100 metres (350 feet) tall. Their seeds drop out of woody cones only about 2.5 cm (1 inch) long.' },
    { id: 'basswood', noun: 'bunch of basswood seeds', name: 'Basswood', vt: 1.7, fall: 'about 1.7 metres a second', col: '#8fae4e',
      say: 'Basswood seeds hang in a bunch of six or seven under a long, leaf-shaped wing. They ripen in autumn, and the wind takes them in winter and spring.' },
    { id: 'acorn', noun: 'acorn', name: 'Acorn', by: 'jay', col: '#7a5a2a',
      say: 'An acorn is big and has no wing or parachute, so it needs an animal to carry it. Jays and squirrels bury acorns to eat later, and a forgotten one can grow into a new oak. A blue jay can carry up to five acorns at a time, sometimes half a mile (about 800 metres) or more!' },
    { id: 'burdock', noun: 'burdock burr', name: 'Burdock burr', by: 'dog', col: '#6e5a3a',
      say: 'A burdock burr is covered in thousands of tiny hooks that catch on fur and clothes, so passing animals carry the seeds away. In 1941 an inventor called George de Mestral found burdock burrs stuck to his dog. He looked at them under a microscope, and the hooks gave him the idea for the hook-and-loop fastener (Velcro).' }
  ];
  var BY_ID = {};
  GG.SEED_FLY.forEach(function (s) { BY_ID[s.id] = s; });
  var WIND_SEEDS = GG.SEED_FLY.filter(function (s) { return s.vt; });

  GG.SEED_WINDS = [
    { u: 3, name: 'Light breeze', look: 'you can feel it on your face and the leaves rustle' },
    { u: 5, name: 'Gentle breeze', look: 'leaves and small twigs keep moving' },
    { u: 7, name: 'Moderate breeze', look: 'dust and loose paper blow about, and small branches move' }
  ];

  GG.SEED_FACTS = [
    'Plants cannot walk, so their seeds travel instead. Some ride the wind, and some get a ride from animals.',
    'This is a fair test: every seed is dropped from the same 10 metre tower in the same wind, so the only thing that changes is the seed.',
    'In a light breeze you can feel the wind on your face and the leaves rustle (about 3 metres a second). In a gentle breeze leaves and small twigs keep moving (about 5). In a moderate breeze dust and loose paper blow about and small branches move (about 7).',
    'Real wind gusts and swirls, so real seeds land all over the place. The tower shows the simple version, with the wind blowing steadily.'
  ];

  function metres(d) { return Math.round(d) + (Math.round(d) === 1 ? ' metre' : ' metres'); }
  function distOf(s, w) { return H * w.u / s.vt; }

  var ST = GG.SeedTower = {
    spot: null, v: null, open_: false, _hintT: 0, _entry: { y: 0, seedTower: true }, _bound: false, _raf: 0, _last: 0,

    data: function () {
      var d = GG.Save.data;
      if (!d.seeds || typeof d.seeds !== 'object') d.seeds = {};
      var s = d.seeds;
      if (!s.tried || typeof s.tried !== 'object') s.tried = {};
      if (!s.res || typeof s.res !== 'object') s.res = {};
      return s;
    },
    peek: function () { var s = GG.Save.data.seeds; return s && typeof s === 'object' ? s : null; },
    triedCount: function (onlyWind) {
      var D = this.peek(), n = 0;
      if (!D || !D.tried) return 0;
      (onlyWind ? WIND_SEEDS : GG.SEED_FLY).forEach(function (s) { if (D.tried[s.id]) n++; });
      return n;
    },

    /* ---------- where it stands ---------- */
    /* An open spot a little way from the house: clear of the cottage and
       its beds, the habitat slots, water, solid things, the shadow stick,
       the snow board and the holes in the snow, with room round the legs. */
    where: function () {
      if (this.spot) return this.spot;
      var W = GG.World, Hs = W && W.HOUSE;
      if (!W || !Hs || !W.props) return null;
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i;
      var stick = GG.Shadow && GG.Shadow.where ? GG.Shadow.where() : null;
      var board = GG.SnowDepth && GG.SnowDepth.where ? GG.SnowDepth.where() : null;
      var holes = GG.UnderSnow && GG.UnderSnow.holes ? GG.UnderSnow.holes() : [];
      /* the props round the house, sorted into squares */
      var BS = 80, bins = new Map();
      W.props.forEach(function (q) {
        if (Math.abs(q.x - Hs.x) >= 1300 || Math.abs(q.y - Hs.y) >= 1300) return;
        var key = (Math.floor(q.x / BS) + 512) * 4096 + (Math.floor(q.y / BS) + 512), L = bins.get(key);
        if (L) L.push(q); else bins.set(key, [q]);
      });
      var cand = [];
      for (var dx = -1100; dx <= 1100; dx += 20) {
        for (var dy = -1100; dy <= 1100; dy += 20) {
          var d = Math.hypot(dx, dy);
          if (d >= 380 && d <= 1100) cand.push([d, dx, dy]);
        }
      }
      cand.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; });
      for (var k = 0; k < cand.length; k++) {
        var x = Hs.x + cand[k][1], y = Hs.y + cand[k][2];
        if (Math.abs(x - Hs.x) < 300 && y > Hs.y - 300 && y < Hs.y + 140) continue;   // the cottage and its beds
        if (stick && Math.hypot(stick.x - x, stick.y - y) < 360) continue;
        if (board && Math.hypot(board.x - x, board.y - y) < 280) continue;
        var bad = false;
        for (i = 0; i < holes.length && !bad; i++) if (Math.hypot(holes[i].x - x, holes[i].y - y) < 200) bad = true;
        for (i = 0; i < S.length && !bad; i++) {
          var s = S[i];
          if (x > s.cx - s.mw / 2 - 70 && x < s.cx + s.mw / 2 + 70 && y > s.by - s.mh - 170 && y < s.by + 70) bad = true;
        }
        if (bad) continue;
        var b = W.biomeAt(x, y), b2 = W.biomeAt(x, y - 150);
        if ((b !== 'garden' && b !== 'meadow') || (b2 !== 'garden' && b2 !== 'meadow')) continue;
        /* the four legs, and room to stand beside them */
        for (var ty = y - 12; ty <= y + 16 && !bad; ty += 14) {
          for (var tx = x - 28; tx <= x + 44 && !bad; tx += 18) {
            if (W.isWater(tx, ty) || W.blocked(tx, ty, 20)) bad = true;
          }
        }
        if (bad) continue;
        var crowd = 0;
        var gx0 = Math.floor((x - 240) / BS), gx1 = Math.floor((x + 240) / BS), gy0 = Math.floor((y - 200) / BS), gy1 = Math.floor((y + 280) / BS);
        for (var gx = gx0; gx <= gx1 && !bad; gx++) {
          for (var gy = gy0; gy <= gy1 && !bad; gy++) {
            var near = bins.get((gx + 512) * 4096 + (gy + 512));
            if (!near) continue;
            for (i = 0; i < near.length; i++) {
              var q = near[i];
              /* nothing else she can use close by, so the button is the tower's */
              if (SPOT[q.type] && Math.abs(q.x - x) < 200 && q.y > y - 200 && q.y < y + 150) { bad = true; break; }
              /* nothing tall in front to hide it */
              if (q.solid && q.y > y && q.y - q.r * 2.4 < y - 20 && Math.abs(q.x - x) < q.r + 30) { bad = true; break; }
              if (q.x < x - 60 || q.x > x + 70 || q.y < y - 170 || q.y > y + 40) continue;
              if (!FLORA[q.type]) { bad = true; break; }
              crowd++;
            }
          }
        }
        if (bad || crowd > 26) continue;
        this.spot = { x: x, y: y };
        return this.spot;
      }
      this.spot = { x: Hs.x + 520, y: Hs.y + 420 };
      return this.spot;
    },
    near: function (P) {
      var s = this.where();
      if (!s) return null;
      var dx = P.x - (s.x + 10), dy = (P.y - (s.y - 6)) * 1.2;
      return dx * dx + dy * dy < REACH * REACH ? s : null;
    },
    at: function (x, y) {
      var s = this.where();
      return s && x > s.x - 28 && x < s.x + 34 && y > s.y - 190 && y < s.y + 8 ? s : null;
    },
    front: function () { var s = this.where(); return { x: s.x + 36, y: s.y + 14 }; },
    labelOf: function () { return ['DROP', 'seeds']; },
    promptOf: function () { return 'Tap to climb the seed tower and drop seeds in the wind'; },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      var D = this.peek();
      if (D && (D.hinted || this.triedCount())) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.where(), P = GG.Player;
      if (!s || !P || Math.hypot(P.x - s.x, P.y - s.y) > HINT || (GG.Time.isDark && GG.Time.isDark())) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('There is a wooden seed tower near your house. Climb up, drop seeds into the wind and see how far each one goes!', 6500);
    },

    /* ---------- in the world, sorted in with Guin ---------- */
    collect: function (list, cam) {
      var s = this.where();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 80 || s.x > cam.x + vw + 80 || s.y < cam.y - 20 || s.y > cam.y + vh + 220) return;
      this._entry.y = s.y;
      list.push(this._entry);
    },
    drawEntry: function (c, d, cam, t) {
      var s = this.where();
      if (s) this.drawStation(c, s.x - cam.x, s.y - cam.y, t || 0);
    },
    /* the tower as it stands in the garden */
    drawStation: function (c, x, y, t) {
      var h = 140, wb = 40, wt = 28, top = y - h;
      c.fillStyle = 'rgba(40,40,30,0.18)';
      c.beginPath(); c.ellipse(x, y + 2, wb * 0.72, 7, 0, 0, TAU); c.fill();
      /* the back legs, the braces, then the front legs */
      c.lineCap = 'round';
      c.strokeStyle = '#6e4a26'; c.lineWidth = 3.4;
      c.beginPath(); c.moveTo(x - wb / 2 + 5, y - 5); c.lineTo(x - wt / 2 + 4, top + 4); c.moveTo(x + wb / 2 - 5, y - 5); c.lineTo(x + wt / 2 - 4, top + 4); c.stroke();
      c.strokeStyle = '#8a5c30'; c.lineWidth = 2;
      c.beginPath();
      for (var k = 0; k < 4; k++) {
        var y0 = y - 4 - k * (h - 8) / 4, y1 = y0 - (h - 8) / 4;
        var a0 = wb / 2 - (wb - wt) / 2 * ((y - y0) / h), a1 = wb / 2 - (wb - wt) / 2 * ((y - y1) / h);
        c.moveTo(x - a0, y0); c.lineTo(x + a1, y1);
        c.moveTo(x + a0, y0); c.lineTo(x - a1, y1);
      }
      c.stroke();
      c.strokeStyle = '#7c522a'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(x - wb / 2, y); c.lineTo(x - wt / 2, top + 2); c.moveTo(x + wb / 2, y); c.lineTo(x + wt / 2, top + 2); c.stroke();
      /* the ladder up the front */
      c.strokeStyle = '#b0804a'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(x - 5, y); c.lineTo(x - 4, top + 6); c.moveTo(x + 5, y); c.lineTo(x + 4, top + 6);
      for (var r = y - 8; r > top + 8; r -= 9) { c.moveTo(x - 5, r); c.lineTo(x + 5, r); }
      c.stroke();
      /* the platform and its rail */
      c.fillStyle = '#a06c38'; c.fillRect(x - wt / 2 - 6, top - 2, wt + 12, 6);
      c.fillStyle = '#c48a4e'; c.fillRect(x - wt / 2 - 6, top - 2, wt + 12, 2);
      c.strokeStyle = '#7c522a'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(x - wt / 2 - 5, top - 2); c.lineTo(x - wt / 2 - 5, top - 16); c.lineTo(x + wt / 2 + 5, top - 16); c.lineTo(x + wt / 2 + 5, top - 2);
      c.moveTo(x, top - 2); c.lineTo(x, top - 16); c.stroke();
      /* the windsock on its pole, waving */
      var px = x + wt / 2 + 5, py = top - 40, wav = Math.sin(t * 3.1) * 2.5;
      c.strokeStyle = '#5a5a5a'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(px, top - 16); c.lineTo(px, py); c.stroke();
      for (var j = 0; j < 4; j++) {
        c.fillStyle = j % 2 ? '#ffffff' : '#e8483f';
        var sx = px + j * 5, sh = 5.2 - j * 0.8;
        c.beginPath(); c.moveTo(sx, py - sh + wav * j / 4); c.lineTo(sx + 5, py - sh + 0.8 + wav * (j + 1) / 4); c.lineTo(sx + 5, py + sh - 0.8 + wav * (j + 1) / 4); c.lineTo(sx, py + sh + wav * j / 4); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      var D = this.data();
      var first = null;
      for (var i = 0; i < GG.SEED_FLY.length && !first; i++) if (!D.tried[GG.SEED_FLY[i].id]) first = GG.SEED_FLY[i].id;
      this.v = { seed: first || 'dandelion', wind: 0, stage: 'ready', sim: 0, x: 0, y: H, s: S0, k: 1, marks: [[], [], []], anim: null, clock: 0 };
      this.open_ = true;
      this.fit();
      this.say(this.triedCount() ? 'Pick a seed and a wind, then drop it from the top of the tower.' :
        'You are at the top of the seed tower, 10 metres up. Pick a seed and a wind, then drop it and watch where it lands!');
      this.render();
      GG.UI.open('screen-seeds');
      var body = document.querySelector('#screen-seeds .body');
      if (body) body.scrollTop = 0;
      this.startLoop();
    },
    close: function () { this.stopLoop(); this.open_ = false; this.v = null; },
    say: function (s) { var e = GG.$('sdr-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('sdr-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), h = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      this._dpr = dpr;
    },
    pickSeed: function (id) {
      var v = this.v;
      if (!v || !BY_ID[id] || v.stage === 'fly' || v.stage === 'animal') return;
      GG.Sfx.click();
      v.seed = id;
      var S = BY_ID[id];
      v.stage = 'ready'; v.x = 0; v.y = H; v.anim = null;
      this.say(S.vt ? 'A ' + S.noun + ' falls ' + S.fall + ' in still air. Where do you think it will land?' :
        (S.id === 'acorn' ? 'An acorn is big and has no wing or parachute.' : 'A burdock burr has no wing or parachute, just lots of tiny hooks.') + ' Where do you think it will land?');
      this.render();
    },
    pickWind: function (i) {
      var v = this.v;
      if (!v || !GG.SEED_WINDS[i] || v.stage === 'fly' || v.stage === 'animal') return;
      GG.Sfx.click();
      v.wind = i;
      v.stage = 'ready'; v.x = 0; v.y = H; v.anim = null;
      var w = GG.SEED_WINDS[i];
      this.say(w.name + ': ' + w.look + '. That is about ' + w.u + ' metres a second.');
      this.render();
    },
    drop: function () {
      var v = this.v;
      if (!v || v.stage === 'fly' || v.stage === 'animal') return;
      var S = BY_ID[v.seed], w = GG.SEED_WINDS[v.wind];
      if (GG.Sfx.swing) GG.Sfx.swing(); else GG.Sfx.click();
      v.stage = 'fly'; v.sim = 0; v.x = 0; v.y = H; v.anim = null;
      v.k = S.vt ? Math.max(1, (H / S.vt) / 3.4) : 1;
      this.say(S.vt ? 'Off it goes! It falls ' + S.fall + ', and the ' + w.name.toLowerCase() + ' pushes it along at ' + w.u + ' metres a second\u2026' : 'Down it goes\u2026');
      this.render();
    },
    step: function (dt) {
      var v = this.v;
      if (!v) return;
      v.clock += dt;
      var S = BY_ID[v.seed], w = GG.SEED_WINDS[v.wind];
      if (v.stage === 'fly') {
        if (S.vt) {
          v.sim += dt * v.k;
          v.y = H - S.vt * v.sim;
          v.x = w.u * v.sim;
          if (v.y <= 0) { v.y = 0; v.x = distOf(S, w); this.landed(); }
        } else {
          v.sim += dt;
          v.y = Math.max(0, H - 0.5 * G * v.sim * v.sim);
          v.x = (S.id === 'acorn' ? 0.9 : 0.6) * Math.min(1, v.sim / 1.43);
          if (v.y <= 0) { v.stage = 'animal'; v.anim = { t: 0, gone: false }; if (GG.Sfx.thud) GG.Sfx.thud(); }
        }
      } else if (v.stage === 'animal') {
        v.anim.t += dt;
        if (v.anim.t > 4.2) this.landed();
      }
      /* the view eases out to keep the seed and the earlier ones in sight */
      var want = this.wantScale();
      v.s += (want - v.s) * Math.min(1, dt * 2.6);
    },
    wantScale: function () {
      var v = this.v, far = 12;
      v.marks[v.wind].forEach(function (m) { if (m.d + 6 > far) far = m.d + 6; });
      if (v.stage === 'fly' && v.x + 6 > far) far = v.x + 6;
      return Math.min(S0, (CW - TX - 26) / far);
    },
    landed: function () {
      var v = this.v, S = BY_ID[v.seed], w = GG.SEED_WINDS[v.wind], D = this.data(), pay = 0;
      v.stage = 'landed';
      if (!D.tried[S.id]) { D.tried[S.id] = 1; pay = PAY; }
      var r = D.res[S.id];
      if (!r || typeof r !== 'object') r = D.res[S.id] = {};
      var msg;
      if (S.vt) {
        var d = Math.round(distOf(S, w));
        r[w.u] = d;
        var ms = v.marks[v.wind];
        for (var i = ms.length - 1; i >= 0; i--) if (ms[i].id === S.id) ms.splice(i, 1);
        ms.push({ id: S.id, d: distOf(S, w) });
        msg = 'It landed ' + metres(d) + ' from the tower, after ' + Math.round(H / S.vt) + ' seconds in the air. ' + S.say;
      } else {
        r.by = S.by;
        msg = (S.by === 'jay' ? 'Thump! It dropped almost straight down, and then a jay flew off with it. ' :
          'Thump! It dropped almost straight down, and then it hooked onto a passing dog. ') + S.say;
      }
      if (pay) { GG.Save.data.sparkles += pay; if (GG.Sfx.coin) GG.Sfx.coin(); }
      GG.Save.save();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      this.say(msg + (pay ? ' \u2726 +' + pay : ''));
      this.render();
    },
    /* the big question, once every wind seed has been dropped */
    answer: function (k) {
      var D = this.data();
      if (D.q) return;
      GG.Sfx.click();
      var e = GG.$('sdr-qsay');
      if (k === 'slow') {
        D.q = 1;
        GG.Save.data.sparkles += Q_PAY;
        GG.Save.save();
        if (GG.Sfx.coin) GG.Sfx.coin();
        if (GG.UI.refreshHud) GG.UI.refreshHud();
        if (e) e.textContent = 'Yes! The slower a seed falls, the longer the wind has to push it before it lands. Seed scientists start from a simple sum: distance = height \u00d7 wind speed \u00f7 falling speed. \u2726 +' + Q_PAY;
        this.render();
        return;
      }
      if (e) e.textContent = k === 'big' ? 'Not the biggest: the basswood bunch is much bigger than a birch seed, but the birch went further. Look at how fast each one falls.' :
        'They were all dropped from the same 10 metre tower: that is what makes it a fair test. So what is different about the ones that went furthest?';
    },

    /* ---------- the loop ---------- */
    startLoop: function () {
      var self = this;
      this.stopLoop();
      this._last = performance.now();
      var tick = function (now) {
        self._raf = 0;
        if (!self.open_ || !self.v) return;
        var panel = GG.$('screen-seeds');
        if (!panel || panel.classList.contains('hidden')) { self.close(); return; }
        var dt = Math.min(0.05, Math.max(0, (now - self._last) / 1000));
        self._last = now;
        self.step(dt);
        self.drawStage();
        self._raf = requestAnimationFrame(tick);
      };
      this._raf = requestAnimationFrame(tick);
    },
    stopLoop: function () { if (this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; } },

    /* ---------- the page ---------- */
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var busy = v.stage === 'fly' || v.stage === 'animal', D = this.peek() || this.data();
      var sb = GG.$('sdr-seeds');
      if (sb) {
        if (!sb.children.length) {
          var self = this;
          GG.SEED_FLY.forEach(function (s) {
            var b = GG.el('button', 'btn small', s.name);
            b.setAttribute('data-seed', s.id);
            b.addEventListener('click', function () { self.pickSeed(s.id); });
            sb.appendChild(b);
          });
        }
        Array.prototype.forEach.call(sb.children, function (b) {
          var id = b.getAttribute('data-seed');
          b.classList.toggle('on', id === v.seed);
          b.classList.toggle('done', !!D.tried[id]);
          b.disabled = busy;
        });
      }
      var wb = GG.$('sdr-winds');
      if (wb) {
        if (!wb.children.length) {
          var me = this;
          GG.SEED_WINDS.forEach(function (w, i) {
            var b = GG.el('button', 'btn small', w.name);
            b.addEventListener('click', function () { me.pickWind(i); });
            wb.appendChild(b);
          });
        }
        Array.prototype.forEach.call(wb.children, function (b, i) { b.classList.toggle('on', i === v.wind); b.disabled = busy; });
      }
      var go = GG.$('sdr-drop');
      if (go) { go.disabled = busy; go.textContent = busy ? 'Watch it go\u2026' : 'Drop it!'; }
      this.fillTable(D);
      var qb = GG.$('sdr-qbox');
      if (qb) qb.classList.toggle('hidden', this.triedCount(true) < WIND_SEEDS.length);
      var qa = GG.$('sdr-qacts');
      if (qa) qa.classList.toggle('hidden', !!D.q);
      var qs = GG.$('sdr-qsay');
      if (qs && D.q && !qs.textContent) qs.textContent = 'You worked it out: the slower a seed falls, the further the wind carries it.';
      var fl = GG.$('sdr-facts');
      if (fl && !fl.children.length) GG.SEED_FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
      var nl = GG.$('sdr-notes');
      if (nl && nl.getAttribute('data-n') !== String(this.triedCount())) {
        nl.setAttribute('data-n', String(this.triedCount()));
        nl.innerHTML = '';
        GG.SEED_FLY.forEach(function (s) { if (D.tried[s.id]) nl.appendChild(GG.el('li', '', s.name + ': ' + s.say)); });
      }
      var cnt = GG.$('sdr-count');
      if (cnt) cnt.textContent = 'Seeds tried: ' + this.triedCount() + ' of ' + GG.SEED_FLY.length + '.';
      this.drawStage();
    },
    fillTable: function (D) {
      var tb = GG.$('sdr-table');
      if (!tb) return;
      var html = '<tr><th>Seed</th><th>Falls</th>' + GG.SEED_WINDS.map(function (w) { return '<th>' + w.name.replace(' breeze', '') + '</th>'; }).join('') + '</tr>';
      GG.SEED_FLY.forEach(function (s) {
        var r = D.res[s.id] || {};
        html += '<tr><td>' + s.name + '</td>';
        if (s.vt) {
          html += '<td>' + (s.vt < 1 ? Math.round(s.vt * 100) + ' cm/s' : s.vt + ' m/s') + '</td>';
          GG.SEED_WINDS.forEach(function (w) { html += '<td>' + (r[w.u] >= 0 ? r[w.u] + ' m' : '?') + '</td>'; });
        } else {
          html += '<td>fast</td><td colspan="3">' + (r.by ? 'carried off by a ' + r.by : '?') + '</td>';
        }
        html += '</tr>';
      });
      tb.innerHTML = html;
    },

    /* ---------- drawing the stage ---------- */
    drawStage: function () {
      var v = this.v, cv = GG.$('sdr-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, s = v.s, w = GG.SEED_WINDS[v.wind], S = BY_ID[v.seed];
      var tt = v.clock;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* sky */
      var g = c.createLinearGradient(0, 0, 0, GY);
      g.addColorStop(0, '#7fc0ee'); g.addColorStop(1, '#e4f3fc');
      c.fillStyle = g; c.fillRect(0, 0, CW, GY);
      /* clouds drifting with the wind */
      c.fillStyle = 'rgba(255,255,255,0.85)';
      for (var i = 0; i < 4; i++) {
        var cx = ((i * 173 + tt * w.u * 5) % (CW + 160)) - 80, cy = 34 + (i % 2) * 34 + i * 6;
        c.beginPath(); c.ellipse(cx, cy, 34, 11, 0, 0, TAU); c.fill();
        c.beginPath(); c.ellipse(cx + 20, cy - 8, 20, 11, 0, 0, TAU); c.fill();
        c.beginPath(); c.ellipse(cx - 18, cy - 4, 16, 9, 0, 0, TAU); c.fill();
      }
      /* far hills */
      c.fillStyle = '#b9dca0';
      c.beginPath(); c.moveTo(0, GY);
      for (var hx = 0; hx <= CW; hx += 20) c.lineTo(hx, GY - 26 - Math.sin(hx / 70) * 10 - Math.sin(hx / 23) * 3);
      c.lineTo(CW, GY); c.closePath(); c.fill();
      /* wind streaks */
      c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 2; c.lineCap = 'round';
      for (i = 0; i < 3 + v.wind * 2; i++) {
        var sx = ((i * 211 + tt * w.u * 38) % (CW + 120)) - 60, sy = 90 + (i * 47) % 150;
        c.beginPath(); c.moveTo(sx, sy); c.quadraticCurveTo(sx + 16, sy - 4, sx + 30 + w.u * 3, sy); c.stroke();
      }
      /* the ground and the tape along it */
      c.fillStyle = '#9ccf6e'; c.fillRect(0, GY, CW, CH - GY);
      c.fillStyle = '#86bd5a'; c.fillRect(0, GY, CW, 3);
      c.strokeStyle = '#5f9a3c'; c.lineWidth = 1.4;
      var lean = w.u * 0.9;
      for (var gx = 4; gx < CW; gx += 13) {
        var sway = Math.sin(tt * 3 + gx) * 1.2;
        c.beginPath(); c.moveTo(gx, GY + 1); c.lineTo(gx + lean + sway, GY - 6); c.stroke();
      }
      var step = [1, 2, 5, 10, 20, 50, 100].filter(function (n) { return n * s >= 46; })[0] || 100;
      var tY = GY + 12;
      c.fillStyle = '#f4d64a'; c.fillRect(TX, tY, CW - TX, 22);
      c.fillStyle = '#3a2e14'; c.font = '800 12px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      for (var m = 0; TX + m * s <= CW + 1; m += step) {
        var x = TX + m * s;
        c.fillRect(x - 0.6, tY, 1.2, 9);
        if (m > 0) c.fillText(m + ' m', x, tY + 20);
      }
      /* the tower, to scale */
      this.drawTower(c, TX, GY, s, w, tt);
      /* the flags where seeds landed in this wind, nearest first, each
         label on the lowest row where it does not touch the one before */
      var ms = v.marks[v.wind].slice().sort(function (a, b) { return a.d - b.d; }), rows = [];
      c.font = '800 11px system-ui, sans-serif'; c.textAlign = 'center';
      for (i = 0; i < ms.length; i++) {
        var mk = ms[i], mS = BY_ID[mk.id], fx = TX + mk.d * s;
        if (v.stage === 'fly' && mk.id === v.seed) continue;
        var lw = c.measureText(mS.name).width + 8, row = 0;
        while (rows[row] != null && rows[row] > fx - lw / 2 - 2) row++;
        rows[row] = fx + lw / 2;
        var fh = 26 + row * 18;
        c.strokeStyle = '#4a3a20'; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(fx, GY + 2); c.lineTo(fx, GY - fh); c.stroke();
        c.fillStyle = mS.col;
        c.beginPath(); c.moveTo(fx, GY - fh); c.lineTo(fx + 12, GY - fh + 4); c.lineTo(fx, GY - fh + 8); c.closePath(); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.88)';
        c.fillRect(fx - lw / 2, GY - fh - 17, lw, 14);
        c.fillStyle = '#3a2e14'; c.fillText(mS.name, fx, GY - fh - 6);
      }
      /* the seed in the air, and its path */
      var px = TX + v.x * s, py = GY - v.y * s - (v.y > 0 ? 6 : 4);
      if (v.stage === 'fly' && S.vt) {
        c.strokeStyle = 'rgba(80,60,30,0.35)'; c.setLineDash([3, 5]); c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(TX + s * 0.3, GY - H * s - 6); c.lineTo(px, py); c.stroke();
        c.setLineDash([]);
      }
      var showSeed = v.stage === 'fly' || (v.stage === 'landed' && (!S.vt ? false : true)) || v.stage === 'ready';
      if (v.stage === 'ready') { px = TX + s * 0.3; py = GY - H * s - 10; }
      var an = v.anim;
      if (v.stage === 'animal' && an) showSeed = this.drawAnimal(c, S, px, GY, an.t);
      if (showSeed) this.drawSeed(c, S.id, px, py, tt, v.stage === 'fly');
      /* the clock while it falls */
      c.textAlign = 'left'; c.fillStyle = 'rgba(30,40,50,0.8)'; c.font = '900 14px system-ui, sans-serif';
      c.fillText(w.name + ' \u2192', 10, 20);
      if (v.stage === 'fly' && S.vt) {
        c.font = '800 13px system-ui, sans-serif';
        c.fillText('In the air: ' + Math.floor(v.sim) + ' s' + (v.k > 1.4 ? '   (shown ' + Math.round(v.k) + '\u00d7 faster)' : ''), 10, 38);
      }
      c.textAlign = 'left';
    },
    drawTower: function (c, x, gy, s, w, tt) {
      var h = H * s, wb = Math.max(14, 3 * s), wt = Math.max(10, 2 * s), top = gy - h;
      var lw = Math.max(1.4, s * 0.22);
      c.lineCap = 'round';
      c.strokeStyle = '#8a5c30'; c.lineWidth = lw * 0.7;
      c.beginPath();
      var n = 4;
      for (var k = 0; k < n; k++) {
        var y0 = gy - k * h / n, y1 = y0 - h / n;
        var a0 = wb / 2 - (wb - wt) / 2 * (k / n), a1 = wb / 2 - (wb - wt) / 2 * ((k + 1) / n);
        c.moveTo(x - a0, y0); c.lineTo(x + a1, y1);
        c.moveTo(x + a0, y0); c.lineTo(x - a1, y1);
      }
      c.stroke();
      c.strokeStyle = '#6e4424'; c.lineWidth = lw;
      c.beginPath(); c.moveTo(x - wb / 2, gy); c.lineTo(x - wt / 2, top); c.moveTo(x + wb / 2, gy); c.lineTo(x + wt / 2, top); c.stroke();
      c.fillStyle = '#a06c38'; c.fillRect(x - wt / 2 - lw * 2, top - lw, wt + lw * 4, lw * 1.6);
      c.strokeStyle = '#7c522a'; c.lineWidth = lw * 0.7;
      var rh = Math.max(5, s * 1.0);
      c.beginPath(); c.moveTo(x - wt / 2 - lw * 2, top - lw); c.lineTo(x - wt / 2 - lw * 2, top - lw - rh); c.lineTo(x + wt / 2 + lw * 2, top - lw - rh); c.lineTo(x + wt / 2 + lw * 2, top - lw); c.stroke();
      /* the windsock: the stronger the wind, the straighter it flies */
      var pole = Math.max(9, s * 2.2), px = x + wt / 2 + lw * 2, py = top - lw - pole, L = Math.max(8, s * 1.6);
      c.strokeStyle = '#555'; c.lineWidth = Math.max(1, lw * 0.5);
      c.beginPath(); c.moveTo(px, top - lw); c.lineTo(px, py); c.stroke();
      var droop = (7 - w.u) / 7 * 0.9, wav = Math.sin(tt * (2 + w.u)) * 0.08;
      var qx = px, qy = py;
      for (var j = 0; j < 4; j++) {
        var a = droop * (j + 1) / 4 + wav * j;
        var nx = qx + Math.cos(a) * L / 4, ny = qy + Math.sin(a) * L / 4;
        var r0 = L * (0.22 - j * 0.03), r1 = L * (0.19 - j * 0.03), ux = -Math.sin(a), uy = Math.cos(a);
        c.fillStyle = j % 2 ? '#ffffff' : '#e8483f';
        c.beginPath();
        c.moveTo(qx + ux * r0, qy + uy * r0); c.lineTo(nx + ux * r1, ny + uy * r1);
        c.lineTo(nx - ux * r1, ny - uy * r1); c.lineTo(qx - ux * r0, qy - uy * r0);
        c.closePath(); c.fill();
        c.strokeStyle = 'rgba(90,60,50,0.35)'; c.lineWidth = 0.8; c.stroke();
        qx = nx; qy = ny;
      }
      /* the height, beside it */
      if (h > 60) {
        c.font = '800 12px system-ui, sans-serif'; c.textAlign = 'left';
        var lx = x + wb / 2 + 6, ly = gy - h * 0.45;
        c.fillStyle = 'rgba(255,255,255,0.8)'; c.fillRect(lx - 3, ly - 12, 38, 16);
        c.fillStyle = 'rgba(40,30,15,0.85)'; c.fillText('10 m', lx, ly);
      }
    },
    /* the seeds, drawn big enough to see (a real one is far smaller) */
    drawSeed: function (c, id, x, y, tt, flying) {
      c.save();
      c.translate(x, y);
      if (id === 'dandelion') {
        var bob = flying ? Math.sin(tt * 5) * 0.12 : 0;
        c.rotate(bob);
        c.strokeStyle = '#8a6a3c'; c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(0, 8); c.lineTo(0, -4); c.stroke();
        c.fillStyle = '#8a6a3c'; c.beginPath(); c.ellipse(0, 9, 1.6, 3.2, 0, 0, TAU); c.fill();
        c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 1;
        c.beginPath();
        for (var i = 0; i < 13; i++) { var a = -Math.PI + i / 12 * Math.PI; c.moveTo(0, -4); c.lineTo(Math.cos(a) * 10, -4 + Math.sin(a) * 6); }
        c.stroke();
        c.strokeStyle = 'rgba(120,120,120,0.45)'; c.lineWidth = 0.8;
        c.beginPath(); c.ellipse(0, -6, 10, 4, 0, Math.PI, TAU); c.stroke();
      } else if (id === 'birch') {
        c.rotate(flying ? Math.sin(tt * 7) * 0.3 : 0);
        c.fillStyle = 'rgba(220,200,150,0.75)';
        c.beginPath(); c.ellipse(-4.5, 0, 4.5, 3.4, 0, 0, TAU); c.ellipse(4.5, 0, 4.5, 3.4, 0, 0, TAU); c.fill();
        c.fillStyle = '#5a4022'; c.beginPath(); c.ellipse(0, 0, 1.8, 3, 0, 0, TAU); c.fill();
      } else if (id === 'maple') {
        c.rotate(flying ? tt * 16 : -0.6);
        c.fillStyle = '#d9a25a';
        c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(6, -6, 16, -4); c.quadraticCurveTo(10, 3, 0, 3); c.closePath(); c.fill();
        c.strokeStyle = '#a8703a'; c.lineWidth = 0.8;
        c.beginPath(); c.moveTo(1, 1); c.quadraticCurveTo(8, -3, 15, -3.5); c.stroke();
        c.fillStyle = '#8a5a2a'; c.beginPath(); c.arc(0, 1, 3, 0, TAU); c.fill();
      } else if (id === 'redwood') {
        c.rotate(flying ? Math.sin(tt * 6) * 0.4 : 0);
        c.fillStyle = 'rgba(210,160,120,0.7)'; c.beginPath(); c.ellipse(0, 0, 5.5, 3.6, 0, 0, TAU); c.fill();
        c.fillStyle = '#7a3e22'; c.beginPath(); c.ellipse(0, 0, 3, 2, 0, 0, TAU); c.fill();
      } else if (id === 'basswood') {
        c.rotate(flying ? tt * 5 : 0);
        c.fillStyle = '#b8cf7a';
        c.beginPath(); c.ellipse(0, -6, 3.6, 11, 0.25, 0, TAU); c.fill();
        c.strokeStyle = '#7d9a40'; c.lineWidth = 0.8;
        c.beginPath(); c.moveTo(-1.5, -16); c.lineTo(1.5, 4); c.stroke();
        c.strokeStyle = '#6e5a2a'; c.lineWidth = 1;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(3, 8); c.stroke();
        c.fillStyle = '#9a7a40';
        [[1.5, 9], [4.5, 9], [3, 11.5], [0.5, 11.5], [5, 12]].forEach(function (p) { c.beginPath(); c.arc(p[0], p[1], 2, 0, TAU); c.fill(); });
      } else if (id === 'acorn') {
        c.fillStyle = '#b57a3a'; c.beginPath(); c.ellipse(0, 2, 4.6, 6, 0, 0, TAU); c.fill();
        c.fillStyle = '#7a5a2a'; c.beginPath(); c.ellipse(0, -2.5, 5.4, 3, 0, Math.PI, TAU); c.fill();
        c.fillRect(-5.4, -2.6, 10.8, 1.6);
        c.fillStyle = '#5a3e1e'; c.fillRect(-0.6, -7, 1.2, 2.4);
      } else if (id === 'burdock') {
        c.fillStyle = '#8a6e44'; c.beginPath(); c.arc(0, 0, 5, 0, TAU); c.fill();
        c.strokeStyle = '#6e5a3a'; c.lineWidth = 1;
        c.beginPath();
        for (var k = 0; k < 14; k++) {
          var b = k / 14 * TAU, ex = Math.cos(b) * 8, ey = Math.sin(b) * 8;
          c.moveTo(Math.cos(b) * 4, Math.sin(b) * 4); c.lineTo(ex, ey); c.lineTo(ex + Math.cos(b + 1.6) * 2, ey + Math.sin(b + 1.6) * 2);
        }
        c.stroke();
      }
      c.restore();
    },
    /* the jay or the dog that takes it away; says whether the seed is still to be drawn */
    drawAnimal: function (c, S, sx, gy, t) {
      if (S.by === 'jay') {
        /* flies in from the right, lands, then flies off carrying it */
        var x, y, carry = t > 2.2;
        if (t < 1.6) { var f = t / 1.6; x = CW + 30 - (CW + 30 - sx - 10) * f; y = 60 + (gy - 14 - 60) * f * f; }
        else if (t < 2.2) { x = sx + 10; y = gy - 14; }
        else { var e2 = (t - 2.2) / 2; x = sx + 10 + e2 * (CW - sx + 60); y = gy - 14 - e2 * (gy - 50); }
        this.drawJay(c, x, y, t, t > 1.6 && t < 2.2);
        if (carry) { this.drawSeed(c, 'acorn', x - 12, y + 4, t, false); return false; }
        return true;
      }
      /* the dog trots past from the left; the burr hooks onto its coat */
      var dx = -60 + t * 170, hooked = dx > sx - 4;
      this.drawDog(c, dx, gy, t);
      if (hooked) { this.drawSeed(c, 'burdock', dx - 4, gy - 22, t, false); return false; }
      return true;
    },
    drawJay: function (c, x, y, t, sitting) {
      c.save(); c.translate(x, y);
      var flap = sitting ? 0 : Math.sin(t * 18) * 0.8;
      c.fillStyle = '#3a6fc4';
      c.beginPath(); c.ellipse(0, 0, 11, 6.5, -0.15, 0, TAU); c.fill();
      c.beginPath(); c.moveTo(8, -2); c.lineTo(20, -4); c.lineTo(19, 2); c.closePath(); c.fill();   // tail
      c.fillStyle = '#eef3fa'; c.beginPath(); c.ellipse(-3, 3, 6, 3, -0.1, 0, TAU); c.fill();
      c.fillStyle = '#3a6fc4'; c.beginPath(); c.arc(-9, -4, 5, 0, TAU); c.fill();
      c.beginPath(); c.moveTo(-8, -8); c.lineTo(-4, -13); c.lineTo(-5, -6); c.closePath(); c.fill();   // crest
      c.fillStyle = '#222'; c.beginPath(); c.moveTo(-13, -4); c.lineTo(-18, -2.5); c.lineTo(-13, -2); c.closePath(); c.fill();
      c.beginPath(); c.arc(-10, -5, 1.1, 0, TAU); c.fill();
      c.fillStyle = '#2a58a8';
      c.beginPath(); c.moveTo(-2, -2); c.lineTo(6, -2 - 12 * Math.cos(flap)); c.lineTo(9, -1); c.closePath(); c.fill();
      c.restore();
    },
    drawDog: function (c, x, gy, t) {
      c.save(); c.translate(x, gy);
      var trot = Math.sin(t * 12) * 3;
      c.fillStyle = '#b07a44';
      c.beginPath(); c.ellipse(0, -18, 15, 8, 0, 0, TAU); c.fill();
      c.beginPath(); c.ellipse(15, -26, 7, 6, 0, 0, TAU); c.fill();
      c.beginPath(); c.ellipse(21, -24, 4, 3, 0, 0, TAU); c.fill();
      c.fillStyle = '#8a5a2e'; c.beginPath(); c.ellipse(12, -30, 3, 5, -0.4, 0, TAU); c.fill();
      c.fillStyle = '#222'; c.beginPath(); c.arc(24, -25, 1.4, 0, TAU); c.fill(); c.beginPath(); c.arc(17, -28, 1, 0, TAU); c.fill();
      c.strokeStyle = '#b07a44'; c.lineWidth = 3.5; c.lineCap = 'round';
      c.beginPath();
      c.moveTo(-10, -14); c.lineTo(-10 + trot, -1); c.moveTo(-4, -14); c.lineTo(-4 - trot, -1);
      c.moveTo(7, -14); c.lineTo(7 + trot, -1); c.moveTo(11, -14); c.lineTo(11 - trot, -1);
      c.moveTo(-14, -20); c.quadraticCurveTo(-22, -28, -20 + trot * 0.5, -32);
      c.stroke();
      c.restore();
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, $ = GG.$;
      if ($('sdr-drop')) $('sdr-drop').addEventListener('click', function () { self.drop(); });
      ['slow', 'big', 'high'].forEach(function (k) {
        var b = $('sdr-q-' + k);
        if (b) b.addEventListener('click', function () { self.answer(k); });
      });
      document.querySelectorAll('[data-close="screen-seeds"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
