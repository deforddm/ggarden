/* Guin's Garden - v1.59: the trail camera.

   Near the house a little camera in a camouflage box sits on a short post,
   looking at a patch of ground. It takes pictures by itself whenever
   something warm moves in front of it, day and night. Each real day she
   can look at its pictures from the day before: three or four of them, in
   order of the time stamped on each, black and white when they were taken
   in the dark. For each one she says who set the camera off - sometimes
   nobody did, and it was just the plants moving in the sun or the wind.
   Then she finds out when that animal is usually out and about, by night,
   at dawn and dusk, or by day. The animals she gets right first time go
   into her camera log for good.

   The times come from the real sunrise and sunset for that day (sun.js),
   so a raccoon is always pictured in the dark and a chickadee in the light.

   What is true here, and where it was checked (December 2026):
   - University of Florida IFAS Extension, "Camera Traps" (UW530): "Modern
     camera traps trigger through a combination of motion and heat
     sensors"; at night they can use an infrared flash, "light outside the
     visible spectrum to capture black and white images"; "it is common for
     plants to trigger the camera trap when the sun or wind hits them just
     right"; the stamp "typically contains the time and date the image was
     taken"; "Running a camera trap for a few weeks can give an idea of
     what species are present in an area and how common they are"
   - Texas Parks and Wildlife, "Eyeshine": light "strikes a special
     membrane behind the retina, and is reflected back through the eye";
     the tapetum "is not present in the human eye"
   - The Nature Conservancy, "Why Do Some Animals' Eyes Glow in the Dark?"
     (2026): the tapetum lucidum is a reflective layer at the back of the
     eye; red eyeshine in rabbits, foxes and most owls, yellow in
     raccoons and great horned owls, white in deer and squirrels
   - Montana Fish, Wildlife and Parks, raccoons: "Raccoons are most active
     at night"
   - Cornell Lab, All About Birds, great horned owl: active "mostly during
     the night - especially at dusk and before dawn" (as in owlprowl.js);
     black-capped chickadee: sleeps "in their own individual cavities"
   - NPS, "Species Spotlight: Red Fox": vertical pupils "typical of
     night-active predators"; "more day-active in the winter"
   - Washington Department of Fish and Wildlife, "Living with wildlife:
     Deer": "Although deer may be active at any time of day, they are most
     active near dawn and dusk"
   - Animal Diversity Web, Nuttall's cottontail: "crepuscular", "active at
     dawn and dusk"
   - NPS Yellowstone, "River Otter": "Mostly crepuscular but have been seen
     at all times of the day"
   - Texas Parks and Wildlife, eastern fox squirrel: "usually active early
     in the morning and late in the afternoon"

   Saved as Save.data.cam, which an older save does not have yet:
     { got: { id: 1 }, k: dayKey, set: [{ id, m }], i, res: { n: 0|1 }, all, hinted } */
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2;
  var REACH = 54, HINT = 520, PAY = 1, ALL_PAY = 3;
  var FLORA = { flower: 1, grassTuft: 1, clover: 1 };
  var SPOT = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1 };
  var CW = 600, CH = 380, BAR = 28;
  var MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  /* when: night, twilight (dawn and dusk), day, fox (night, or day too in
     winter), owl (night, dusk and before dawn), early (squirrels: early
     morning and late afternoon). fit is how wide to draw it in a picture. */
  GG.CAM_VISITORS = [
    { id: 'raccoon', when: 'night', fit: 170, say: 'Raccoons are most active at night: they are nocturnal.' },
    { id: 'great_horned_owl', when: 'owl', fit: 110, perch: true, say: 'Great horned owls hunt mostly at night, especially at dusk and before dawn.' },
    { id: 'red_fox', when: 'fox', fit: 200, say: 'Red foxes have eyes made for the dark, with slit-shaped pupils like a cat\u2019s. In winter they come out in the daytime more, too.' },
    { id: 'mule_deer', when: 'twilight', fit: 270, say: 'Deer can be out at any time, but they are most active near dawn and dusk.' },
    { id: 'nuttalls_cottontail', when: 'twilight', fit: 120, say: 'This rabbit comes out mostly at dawn and dusk: it is crepuscular.' },
    { id: 'river_otter', when: 'twilight', fit: 200, say: 'River otters are out mostly at dawn and dusk, but they have been seen at every time of day.' },
    { id: 'fox_squirrel', when: 'early', fit: 120, say: 'Fox squirrels are out in the daytime, usually early in the morning and late in the afternoon.' },
    { id: 'chickadee', when: 'day', fit: 70, perch: true, say: 'Chickadees are out in the daytime. At night each one sleeps in a little hole of its own.' }
  ];
  var NOBODY = { id: 'nobody', when: 'day', say: 'Nobody was there! When the sun or the wind hits the plants just right, they can set a trail camera off, so trail cameras often take pictures of nothing at all.' };
  var NIGHTERS = ['raccoon', 'great_horned_owl', 'red_fox'];

  GG.CAM_FACTS = [
    'A trail camera takes a picture by itself when something moves in front of it that is warmer or colder than the things round it. It feels the movement and the heat together.',
    'At night it lights things up with infrared light, which people cannot see, so night pictures come out black and white.',
    'Every picture is stamped with the date and the time, so scientists can work out when each animal is out and about.',
    'Scientists leave trail cameras out for weeks to find out which animals live in a place and how common they are.',
    'Animals that come out at night are called nocturnal, ones that come out at dawn and dusk are crepuscular, and ones that come out in the daytime are diurnal.',
    'Many night animals have a mirror at the back of their eyes, called the tapetum lucidum. It sends light back through the eye so they can see in the dark, and it makes their eyes shine when a light catches them. People do not have one.'
  ];

  function vis(id) {
    if (id === 'nobody') return NOBODY;
    for (var i = 0; i < GG.CAM_VISITORS.length; i++) if (GG.CAM_VISITORS[i].id === id) return GG.CAM_VISITORS[i];
    return null;
  }
  function defOf(id) {
    if (id === 'great_horned_owl') return GG.OwlProwl ? GG.OwlProwl.owl : null;
    return GG.ANIMAL_BY_ID ? GG.ANIMAL_BY_ID[id] : null;
  }
  function nameOf(id) { if (id === 'nobody') return 'Nobody'; var d = defOf(id); return d ? d.name : id; }
  function keyNum(k) {
    var h = 0;
    for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) | 0;
    return h;
  }
  function today() { return GG.Sun && GG.Sun.dayKey ? GG.Sun.dayKey() : new Date().toDateString(); }
  function mod(a, n) { return ((a % n) + n) % n; }
  /* the day before, and its sunrise and sunset in minutes after midnight */
  function yesterday() {
    var t = new Date(Date.now() - 86400000), D = { y: t.getFullYear(), m: t.getMonth() + 1, d: t.getDate() };
    var rise = 450, set = 975;
    try {
      var r = GG.Sun && GG.Sun.riseSet ? GG.Sun.riseSet(D) : null;
      if (r && r.rise != null && r.set != null) {
        rise = mod(r.rise / 60000 - r.off * 60, 1440);
        set = mod(r.set / 60000 - r.off * 60, 1440);
      }
    } catch (e) {}
    return { D: D, rise: rise, set: set };
  }
  function clock(m) {
    m = Math.round(m);
    var h = Math.floor(m / 60) % 24, mm = m % 60;
    return (h % 12 || 12) + ':' + (mm < 10 ? '0' : '') + mm + (h < 12 ? ' am' : ' pm');
  }
  function dark(m, Y) { return m < Y.rise || m >= Y.set; }

  var TC = GG.TrailCam = {
    spot: null, v: null, open_: false, _hintT: 0, _entry: { y: 0, trailCam: true }, _bound: false,

    data: function () {
      var d = GG.Save.data;
      if (!d.cam || typeof d.cam !== 'object') d.cam = {};
      var s = d.cam;
      if (!s.got || typeof s.got !== 'object') s.got = {};
      if (!s.res || typeof s.res !== 'object') s.res = {};
      if (!Array.isArray(s.set)) s.set = [];
      if (!(s.i >= 0)) s.i = 0;
      return s;
    },
    peek: function () { var s = GG.Save.data.cam; return s && typeof s === 'object' ? s : null; },
    total: function () { return GG.CAM_VISITORS.length + 1; },
    gotCount: function () {
      var D = this.peek(), n = 0;
      if (D && D.got) {
        GG.CAM_VISITORS.forEach(function (e) { if (D.got[e.id]) n++; });
        if (D.got.nobody) n++;
      }
      return n;
    },
    /* a time for this visitor, in minutes after midnight on the day before */
    timeFor: function (e, Y, r1, r2) {
      var night = function () {
        var a = Y.set + 80, b = Y.rise - 80 + 1440;          // from after dusk to before dawn
        return mod(a + r2 * Math.max(60, b - a), 1440);
      };
      var dayT = function () { return Y.rise + 120 + r2 * Math.max(30, Y.set - Y.rise - 240); };
      var edge = function () { return (r1 < 0.5 ? Y.rise : Y.set) - 40 + r2 * 80; };
      switch (e.when) {
        case 'night': return night();
        case 'owl': return r1 < 0.6 ? night() : edge();
        case 'fox': return (GG.Snow && GG.Snow.season && GG.Snow.season() && r1 < 0.4) ? dayT() : (r1 < 0.8 ? night() : edge());
        case 'twilight': return edge();
        case 'early': return r1 < 0.5 ? Y.rise + 60 + r2 * 120 : Y.set - 180 + r2 * 120;
        default: return dayT();
      }
    },
    /* the day's pictures: one night visitor, then the others, the ones not
       in her log yet first; on about half the days one picture of nobody */
    pick: function (k, got, Y) {
      var seed = keyNum(String(k)), h = GG.hash2, s1 = seed & 0xffff, s2 = Math.floor(h(s1, (seed >>> 16) & 0xffff, 7410) * 65536), self = this;
      var rank = function (L, salt) {
        return L.map(function (e, i) { return { e: e, r: (got[e.id] ? 1 : 0) + h(s1, i + salt, 7411) * 0.99 }; })
          .sort(function (a, b) { return a.r - b.r; }).map(function (o) { return o.e; });
      };
      var all = GG.CAM_VISITORS.filter(function (e) { return defOf(e.id); });
      var nightL = rank(all.filter(function (e) { return NIGHTERS.indexOf(e.id) >= 0; }), 0);
      var out = nightL.length ? [nightL[0]] : [];
      var rest = rank(all.filter(function (e) { return out.indexOf(e) < 0; }), 20);
      var nobody = h(s2, 3, 7412) < 0.5;
      var want = nobody ? 2 : 3;
      for (var j = 0; j < rest.length && want > 0; j++, want--) out.push(rest[j]);
      if (nobody) out.push(NOBODY);
      var set = out.map(function (e, i) {
        var m = self.timeFor(e, Y, h(s1, 40 + i, 7413), h(s2, 50 + i, 7414));
        /* the owl, the fox and the raccoon at night are in the dark */
        if (e.when === 'night' && !dark(m, Y)) m = mod(Y.set + 90, 1440);
        return { id: e.id, m: Math.round(mod(m, 1440)) };
      });
      set.sort(function (a, b) { return a.m - b.m; });
      return set;
    },
    day: function () {
      var D = this.data(), k = today();
      if (D.k !== k || !D.set.length) {
        var Y = yesterday();
        D.k = k; D.set = this.pick(k, D.got, Y); D.i = 0; D.res = {};
        D.y = [Y.D.y, Y.D.m, Y.D.d]; D.rs = [Math.round(Y.rise), Math.round(Y.set)];
      }
      return D;
    },
    doneToday: function () {
      var D = this.peek();
      return !!(D && D.k === today() && D.set && D.set.length && D.i >= D.set.length);
    },

    /* ---------- where it stands ---------- */
    /* An open spot near the house, clear of the cottage, its beds, the
       habitat slots, water, solid things and the other things she uses
       near the house (util.js has the shared lists). */
    where: function () {
      if (this.spot) return this.spot;
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props) return null;
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i;
      var others = [];
      var add = function (o, r) { if (o) others.push([o.x, o.y, r]); };
      add(GG.SnowDepth && GG.SnowDepth.where ? GG.SnowDepth.where() : null, 240);
      add(GG.Shadow && GG.Shadow.where ? GG.Shadow.where() : null, 240);
      add(GG.SeedTower && GG.SeedTower.where ? GG.SeedTower.where() : null, 300);
      add(GG.WinterPlans && GG.WinterPlans.where ? GG.WinterPlans.where() : null, 240);
      var holes = GG.UnderSnow && GG.UnderSnow.holes ? GG.UnderSnow.holes() : [];
      for (i = 0; i < holes.length; i++) add(holes[i], 180);
      var BS = 80, bins = GG.houseBins(W), NF = GG.houseSolid(W);
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 380, 900), RB = GG.ringBioKnown(W), bk;
      for (var k = span[0]; k < span[1]; k++) {
        var x = H.x + cand[k][1], y = H.y + cand[k][2];
        if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) continue;   // the cottage and its beds
        if (RB && (bk = RB[k]) !== undefined && bk !== 'garden' && bk !== 'meadow') continue;
        if (NF.inside(x - 70, x + 70, y - 90, y + 50)) continue;
        var bad = false;
        for (i = 0; i < others.length && !bad; i++) {
          var ox = others[i][0] - x, oy = others[i][1] - y, orr = others[i][2];
          if (ox * ox + oy * oy < orr * orr) bad = true;
        }
        for (i = 0; i < S.length && !bad; i++) {
          var s = S[i];
          if (x > s.cx - s.mw / 2 - 60 && x < s.cx + s.mw / 2 + 60 && y > s.by - s.mh - 120 && y < s.by + 60) bad = true;
        }
        if (bad) continue;
        if (W.isWater(x, y) || W.isWater(x, y + 24) || W.blocked(x, y, 24) || W.blocked(x, y + 24, 14)) continue;
        var crowd = 0;
        var gx0 = Math.floor((x - 160) / BS), gx1 = Math.floor((x + 160) / BS), gy0 = Math.floor((y - 170) / BS), gy1 = Math.floor((y + 130) / BS);
        for (var gx = gx0; gx <= gx1 && !bad; gx++) {
          for (var gy = gy0; gy <= gy1 && !bad; gy++) {
            var near = bins.get((gx + 512) * 4096 + (gy + 512));
            if (!near) continue;
            for (i = 0; i < near.length; i++) {
              var q = near[i];
              if (Math.abs(q.x - H.x) >= 1100 || Math.abs(q.y - H.y) >= 1100) continue;
              /* nothing else she can use close by, so the button is the camera's */
              if (SPOT[q.type] && Math.abs(q.x - x) < 160 && q.y > y - 170 && q.y < y + 130) { bad = true; break; }
              if (q.x < x - 70 || q.x > x + 70 || q.y < y - 90 || q.y > y + 50) continue;
              if (!FLORA[q.type]) { bad = true; break; }
              crowd++;
            }
          }
        }
        if (bad || crowd > 26) continue;
        var b = GG.ringBiome(W, k);
        if (b !== 'garden' && b !== 'meadow') continue;
        this.spot = { x: x, y: y };
        return this.spot;
      }
      this.spot = { x: H.x - 460, y: H.y + 420 };
      return this.spot;
    },
    near: function (P) {
      var s = this.where();
      if (!s) return null;
      var dx = P.x - s.x, dy = (P.y - (s.y + 10)) * 1.2;
      return dx * dx + dy * dy < REACH * REACH ? s : null;
    },
    at: function (x, y) {
      var s = this.where();
      return s && x > s.x - 22 && x < s.x + 22 && y > s.y - 52 && y < s.y + 6 ? s : null;
    },
    front: function () { var s = this.where(); return { x: s.x, y: s.y + 24 }; },
    labelOf: function () { return ['CHECK', 'the camera']; },
    promptOf: function () {
      return this.doneToday() ? 'Tap to look at your camera log' : 'Tap to see who the trail camera caught yesterday';
    },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      var D = this.peek();
      if (D && (D.hinted || D.k)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.where(), P = GG.Player;
      if (!s || !P || Math.hypot(P.x - s.x, P.y - s.y) > HINT || (GG.Time.isDark && GG.Time.isDark())) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('There is a trail camera near your house. It takes pictures by itself when an animal goes past, even in the dark. Go and see who it caught!', 6500);
    },

    /* ---------- in the world, sorted in with Guin ---------- */
    collect: function (list, cam) {
      var s = this.where();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 40 || s.x > cam.x + vw + 40 || s.y < cam.y - 20 || s.y > cam.y + vh + 70) return;
      this._entry.y = s.y;
      list.push(this._entry);
    },
    drawEntry: function (c, d, cam, t) {
      var s = this.where();
      if (s) this.drawPost(c, s.x - cam.x, s.y - cam.y, t || 0);
    },
    drawPost: function (c, x, y, t) {
      c.fillStyle = 'rgba(40,40,30,0.18)';
      c.beginPath(); c.ellipse(x, y + 1, 12, 4, 0, 0, TAU); c.fill();
      /* the post */
      c.fillStyle = '#6e4424';
      c.fillRect(x - 3.5, y - 32, 7, 33);
      c.fillStyle = '#8f5d33';
      c.fillRect(x - 3.5, y - 32, 2.5, 33);
      /* a strap and the camera in its camouflage box, looking out to the left */
      c.fillStyle = '#3c3a2c';
      c.fillRect(x - 5, y - 30, 10, 3);
      c.fillStyle = '#5d6b3a';
      GG.roundRect(c, x - 9, y - 46, 18, 22, 3); c.fill();
      c.fillStyle = '#7d7a4a';
      c.beginPath(); c.ellipse(x - 3, y - 41, 4, 2.5, 0.4, 0, TAU); c.fill();
      c.fillStyle = '#4a4630';
      c.beginPath(); c.ellipse(x + 4, y - 31, 3.5, 2, -0.3, 0, TAU); c.fill();
      c.fillStyle = '#1d1f22';
      c.beginPath(); c.arc(x - 1, y - 37, 3.4, 0, TAU); c.fill();
      c.fillStyle = 'rgba(160,200,255,0.8)';
      c.beginPath(); c.arc(x - 2, y - 38, 1.1, 0, TAU); c.fill();
      /* the little window for its sensor */
      c.fillStyle = '#d9dccf';
      c.fillRect(x - 4, y - 30.5, 6, 3);
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      var D = this.day();
      this.v = { stage: D.i >= D.set.length ? 'done' : 'ask', cur: Math.min(D.i, D.set.length - 1), pick: null, right: null };
      this.open_ = true;
      this.fit();
      this.say(this.v.stage === 'done' ? '' : 'These are the pictures the trail camera took by itself yesterday, in order of time. Who set it off each time?');
      this.render();
      GG.UI.open('screen-cam');
      var body = document.querySelector('#screen-cam .body');
      if (body) body.scrollTop = 0;
    },
    close: function () { this.open_ = false; this.v = null; },
    say: function (s) { var e = GG.$('tc-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('tc-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), h = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      this._dpr = dpr;
    },
    /* the names on the buttons for picture n: the right one and two others,
       in an order that stays the same */
    choices: function (n) {
      var D = this.data(), p = D.set[n], seed = keyNum(String(D.k)) & 0xffff, h = GG.hash2;
      var others = GG.CAM_VISITORS.filter(function (e) { return e.id !== p.id && defOf(e.id); })
        .map(function (e, i) { return { id: e.id, r: h(seed, n * 13 + i, 7421) }; })
        .sort(function (a, b) { return a.r - b.r; }).slice(0, p.id === 'nobody' ? 3 : 2).map(function (o) { return o.id; });
      var L = p.id === 'nobody' ? others : others.concat([p.id]);
      L = L.map(function (id, i) { return { id: id, r: h(seed, n * 17 + i, 7422) }; })
        .sort(function (a, b) { return a.r - b.r; }).map(function (o) { return o.id; });
      L.push('nobody');
      return L;
    },
    answer: function (id) {
      var v = this.v;
      if (!v || v.stage !== 'ask') return;
      var D = this.data(), p = D.set[D.i], e = vis(p.id);
      if (!e) return;
      var right = id === p.id, pay = 0;
      if (!(D.i in D.res)) D.res[D.i] = right ? 1 : 0;
      if (right && !D.got[p.id]) { D.got[p.id] = 1; pay += PAY; }
      if (!D.all && this.gotCount() >= this.total()) { D.all = 1; pay += ALL_PAY; }
      v.cur = D.i; v.pick = id; v.right = right; v.stage = 'told';
      D.i++;
      if (pay) { GG.Save.data.sparkles += pay; if (GG.Sfx.coin) GG.Sfx.coin(); }
      else if (GG.Sfx.click) GG.Sfx.click();
      GG.Save.save();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      var nm = nameOf(p.id), head = p.id === 'nobody' ? '' : 'It was ' + (/^[AEIOU]/.test(nm) ? 'an ' : 'a ') + nm + ', at ' + clock(p.m) + '. ';
      this.say((right ? 'Yes! ' : 'Not quite. ') + head + e.say + (D.all && pay > PAY ? ' Every visitor is in your camera log now!' : '') + (pay ? ' \u2726 +' + pay : ''));
      this.render();
    },
    next: function () {
      var v = this.v, D = this.data();
      if (!v || v.stage !== 'told') return;
      GG.Sfx.click();
      if (D.i >= D.set.length) { v.stage = 'done'; this.say(''); }
      else { v.stage = 'ask'; v.cur = D.i; v.pick = null; v.right = null; this.say('Who set the camera off this time?'); }
      this.render();
      var body = document.querySelector('#screen-cam .body');
      if (body) body.scrollTop = 0;
    },

    /* ---------- the page ---------- */
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data(), p = D.set[v.cur], $ = GG.$, self = this;
      var pr = $('tc-prog');
      if (pr) pr.textContent = v.stage === 'done' ? 'All of yesterday\u2019s pictures are done!' : 'Picture ' + (v.cur + 1) + ' of ' + D.set.length;
      var q = $('tc-q');
      if (q) { q.classList.toggle('hidden', v.stage === 'done'); q.textContent = 'Who set the camera off?'; }
      var acts = $('tc-acts');
      if (acts) {
        acts.classList.toggle('hidden', v.stage === 'done');
        if (v.stage !== 'done') {
          var L = this.choices(v.cur), key = v.cur + ':' + L.join(',');
          if (acts._key !== key) {
            acts._key = key;
            acts.innerHTML = '';
            L.forEach(function (id) {
              var b = GG.el('button', 'btn', id === 'nobody' ? 'Nobody, just the plants' : nameOf(id));
              b.setAttribute('data-id', id);
              b.addEventListener('click', function () { self.answer(id); });
              acts.appendChild(b);
            });
          }
          Array.prototype.forEach.call(acts.children, function (b) {
            var id = b.getAttribute('data-id');
            b.disabled = v.stage !== 'ask';
            b.classList.toggle('right', v.stage === 'told' && id === p.id);
            b.classList.toggle('wrong', v.stage === 'told' && id === v.pick && !v.right);
          });
        }
      }
      var nx = $('tc-next');
      if (nx) {
        nx.classList.toggle('hidden', v.stage !== 'told');
        nx.textContent = D.i >= D.set.length ? 'See all the pictures' : 'Next picture';
      }
      var sum = $('tc-sum');
      if (sum) {
        sum.classList.toggle('hidden', v.stage !== 'done');
        if (v.stage === 'done') {
          var good = 0;
          D.set.forEach(function (sp, n) { if (D.res[n]) good++; });
          sum.innerHTML = '';
          sum.appendChild(GG.el('div', 'tc-big', 'The camera took ' + D.set.length + ' pictures yesterday, and you got ' + good + ' right first time.'));
          var Y = { rise: D.rs ? D.rs[0] : 450, set: D.rs ? D.rs[1] : 975 };
          D.set.forEach(function (sp, n) {
            sum.appendChild(GG.el('div', '', clock(sp.m) + ': ' + (sp.id === 'nobody' ? 'nobody, just the plants' : nameOf(sp.id)) +
              (dark(sp.m, Y) ? ' (in the dark)' : '') + (D.res[n] ? ' \u2713' : '')));
          });
          sum.appendChild(GG.el('div', 'tc-tomorrow', 'Come back tomorrow to see who the camera caught today.'));
        }
      }
      var lg = $('tc-log');
      if (lg) {
        lg.innerHTML = '';
        var rows = GG.CAM_VISITORS.filter(function (e) { return D.got[e.id]; });
        if (!rows.length && !D.got.nobody) lg.appendChild(GG.el('div', 'tc-empty', 'Nobody yet. Animals you get right first time go in here.'));
        rows.forEach(function (e) {
          var r = GG.el('div', 'tc-row');
          r.appendChild(GG.el('b', '', nameOf(e.id)));
          r.appendChild(GG.el('span', '', ' ' + ({ night: 'out at night', owl: 'out at night', fox: 'out at night, and by day in winter', twilight: 'out at dawn and dusk', early: 'out by day', day: 'out by day' })[e.when]));
          lg.appendChild(r);
        });
        if (D.got.nobody) {
          var r2 = GG.el('div', 'tc-row');
          r2.appendChild(GG.el('b', '', 'Nobody'));
          r2.appendChild(GG.el('span', '', ' the plants moving in the sun or the wind'));
          lg.appendChild(r2);
        }
      }
      var cn = $('tc-count');
      if (cn) cn.textContent = 'In your camera log: ' + this.gotCount() + ' of ' + this.total() + '.';
      var fl = $('tc-facts');
      if (fl && !fl.children.length) GG.CAM_FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
      this.draw();
    },

    /* ---------- the picture ---------- */
    scene: function (c, seed, snowy) {
      var h = GG.hash2, k;
      /* the far edge of the clearing: bushes and trunks */
      c.fillStyle = snowy ? '#cfd8de' : '#5d7d44';
      c.fillRect(0, 0, CW, CH);
      c.fillStyle = snowy ? '#8f9a8e' : '#3f5f31';
      for (k = 0; k < 7; k++) {
        c.beginPath(); c.ellipse(k * 100 + h(seed, k, 7431) * 40, 70 + h(seed, k, 7432) * 40, 80, 60, 0, 0, TAU); c.fill();
      }
      c.fillStyle = '#5a4630';
      for (k = 0; k < 3; k++) c.fillRect(60 + k * 210 + h(seed, k, 7433) * 60, 0, 22, 150);
      /* the ground */
      var g = c.createLinearGradient(0, 130, 0, CH);
      g.addColorStop(0, snowy ? '#e4ebef' : '#86a75a');
      g.addColorStop(1, snowy ? '#f4f8fa' : '#9bb86b');
      c.fillStyle = g;
      c.beginPath(); c.moveTo(0, 150);
      for (var x = 0; x <= CW; x += 30) c.lineTo(x, 140 + Math.sin(x * 0.02 + seed) * 8);
      c.lineTo(CW, CH); c.lineTo(0, CH); c.closePath(); c.fill();
      /* a fallen log */
      c.fillStyle = '#6a4b2e';
      GG.roundRect(c, 40, 262, 190, 30, 14); c.fill();
      c.fillStyle = '#c69c68';
      c.beginPath(); c.ellipse(226, 277, 9, 15, 0, 0, TAU); c.fill();
      if (snowy) { c.fillStyle = '#f7fbff'; GG.roundRect(c, 44, 258, 180, 9, 5); c.fill(); }
    },
    tufts: function (c, seed, snowy, wave) {
      var h = GG.hash2;
      c.strokeStyle = snowy ? 'rgba(120,120,90,0.9)' : '#4f7a2e';
      c.lineWidth = 2.2; c.lineCap = 'round';
      for (var k = 0; k < 16; k++) {
        var x = h(seed, k, 7441) * CW, y = CH - BAR - 4 - h(seed, k, 7442) * 30, ln = 22 + h(seed, k, 7443) * 26;
        c.beginPath();
        for (var b = -2; b <= 2; b++) {
          var lean = b * 5 + wave * 10;
          c.moveTo(x + b * 3, y); c.quadraticCurveTo(x + b * 3 + lean * 0.4, y - ln * 0.6, x + b * 3 + lean, y - ln);
        }
        c.stroke();
      }
      c.lineCap = 'butt';
    },
    draw: function () {
      var v = this.v, cv = GG.$('tc-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, D = this.data();
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = v.stage === 'done' ? D.set.length - 1 : v.cur, p = D.set[n];
      if (!p) return;
      var seed = (keyNum(String(D.k)) & 0xfff) + n, h = GG.hash2, e = vis(p.id), def = defOf(p.id);
      var Y = { rise: D.rs ? D.rs[0] : 450, set: D.rs ? D.rs[1] : 975 }, night = dark(p.m, Y);
      var snowy = !!(GG.Snow && GG.Snow.season && GG.Snow.season());
      c.save();
      c.beginPath(); c.rect(0, 0, CW, CH); c.clip();
      this.scene(c, seed, snowy);
      if (def && e) {
        var ax = 170 + h(seed, 1, 7451) * 260, ay = 300 + h(seed, 2, 7452) * 34, left = h(seed, 3, 7453) < 0.5;
        if (e.perch) { ax = 70 + h(seed, 4, 7454) * 130; ay = 264; }
        GG.AnimalArt.shadow(c, ax, ay, e.fit * 0.32, 0.18);
        GG.AnimalArt.draw(c, def, ax, ay, GG.animalFit(def, e.fit), left, 1.2 + n * 0.7, 0, null);
      }
      this.tufts(c, seed, snowy, p.id === 'nobody' ? 1 : 0);
      if (night) {
        /* infrared: no colour, bright in the middle where the light falls,
           dark round the edges, and a little grain */
        c.globalCompositeOperation = 'saturation';
        c.fillStyle = '#808080'; c.fillRect(0, 0, CW, CH);
        c.globalCompositeOperation = 'source-over';
        var gr = c.createRadialGradient(CW / 2, CH * 0.62, 40, CW / 2, CH * 0.62, CW * 0.62);
        gr.addColorStop(0, 'rgba(255,255,255,0.12)');
        gr.addColorStop(0.55, 'rgba(0,0,0,0.25)');
        gr.addColorStop(1, 'rgba(0,0,0,0.8)');
        c.fillStyle = gr; c.fillRect(0, 0, CW, CH);
        c.fillStyle = 'rgba(255,255,255,0.18)';
        for (var k = 0; k < 220; k++) c.fillRect(h(seed, k, 7461) * CW, h(seed, k, 7462) * CH, 1.4, 1.4);
      } else if (Math.abs(p.m - Y.rise) < 50 || Math.abs(p.m - Y.set) < 50) {
        c.fillStyle = 'rgba(60,70,110,0.28)'; c.fillRect(0, 0, CW, CH);   // dim, just after dawn or before dusk
      }
      /* the stamp along the bottom */
      c.fillStyle = 'rgba(0,0,0,0.78)'; c.fillRect(0, CH - BAR, CW, BAR);
      c.fillStyle = '#fff'; c.font = '800 14px ui-monospace, Menlo, Consolas, monospace'; c.textBaseline = 'middle';
      var dt = D.y ? D.y[2] + ' ' + MON[D.y[1] - 1] + ' ' + D.y[0] : '';
      c.textAlign = 'left'; c.fillText('TRAIL CAM 1', 12, CH - BAR / 2);
      c.textAlign = 'center'; c.fillText(dt, CW / 2, CH - BAR / 2);
      c.textAlign = 'right'; c.fillText(clock(p.m).toUpperCase(), CW - 12, CH - BAR / 2);
      c.textBaseline = 'alphabetic'; c.textAlign = 'left';
      c.restore();
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, $ = GG.$;
      if ($('tc-next')) $('tc-next').addEventListener('click', function () { self.next(); });
      document.querySelectorAll('[data-close="screen-cam"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
