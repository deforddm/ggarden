/* Guin's Garden - v1.58: winter plans.

   Near the house stands a little noticeboard with a roof, painted in three
   colours: a sun and an arrow pointing south, a moon with a z z z, and a
   snowflake. Each real day it holds six animals, two for each plan, and she
   sorts them: does this one fly south for the winter, hibernate, or stay out
   in the cold all winter? Every answer, right or wrong, is followed by the
   true story, and the ones she gets right first time go up on her winter
   board for good. The ones she has not got yet come round again first.

   All thirteen are friends already in the game, so they are drawn with
   GG.AnimalArt, and every line was checked (December 2026):
   - National Park Service, "Hibernate or Migrate" (bats): "Most species that
     roost in trees, such as hoary bats, migrate south for winter when
     insects become scarce"; the little brown bat "may hibernate for more
     than six months"; "A bat's heart rate drops from 200-300 beats per
     minute to 10 beats per minute"; its body temperature "can also drop to
     near freezing"; hibernating bats wake "for a few hours" now and then
   - Bat Conservation International, "Bats in winter": "Each arousal costs
     a bat precious fat reserves"
   - Cornell Lab, All About Birds: the rufous hummingbird's "movement of
     about 3,900 miles (one-way) from Alaska to Mexico is equivalent to
     78,470,000 body lengths", "one of the longest migratory journeys of any
     bird in the world, as measured by body size"; violet-green swallows
     "vanish to Mexico and Central America for the winter"; the black-capped
     chickadee "hides seeds and other food items to eat later", "can
     remember thousands of hiding places", and "Even when temperatures are
     far below zero, chickadees virtually always sleep in their own
     individual cavities"
   - Audubon Guide to North American Birds: the ruby-throated hummingbird
     winters "from Mexico to Costa Rica or Panama" (as in GG.WINTER)
   - Washington Department of Fish and Wildlife: little brown myotis in
     caves, abandoned mines and lava tubes; big brown bat "Hibernation lasts
     from November to April", in buildings too; yellow-bellied marmot
     "hibernate without eating or drinking for seven to eight consecutive
     months"; Townsend's ground squirrel "active for only four to five
     months", up in January or February, under again in May and June; black
     bear handout, "All black bears hibernate in some form" (the heartbeat
     line is the one already in the Friends Book)
   - NPS, "Moose: Did you know": "woody twigs in the winter"; "Moose have
     been tested down to -22°F, but they weren't cold yet!"
   - NPS, "Species Spotlight: Red Fox": red foxes are "more day-active in
     the winter as well, for whom even deep snow is no deterrent"; they hear
     "nibbling rodents", then "take a flying, high-arcing leap, steering
     with their tails on the way down"; "winter coats both darker and
     thicker"
   - NPS Yellowstone, "River Otter": "Active year-round"; on "snow or ice"
     they "move rapidly by alternating hops and slides"; "The waterproof
     pelt of river otters protects them from the cold winters"

   Saved as Save.data.winter, which an older save does not have yet:
     { got: { id: 1 }, k: dayKey, set: [ids], i, res: { id: 0|1 }, all, hinted } */
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2;
  var REACH = 58, HINT = 520, PAY = 1, ALL_PAY = 3, PER = 2;
  var FLORA = { flower: 1, grassTuft: 1, clover: 1 };
  var SPOT = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1 };
  var CW = 600, CH = 300, GROUND = 222;

  var PLANS = GG.WINTER_PLANS = {
    south: { name: 'Flies south', tag: 'Flies south', col: '#f0a03a', dark: '#94520e', soft: '#fff0d8' },
    sleep: { name: 'Hibernates', tag: 'Hibernates', col: '#7484dc', dark: '#36428f', soft: '#e8ebff' },
    stay: { name: 'Stays out all winter', tag: 'Stays out', col: '#36a596', dark: '#1b5f56', soft: '#dff5f1' }
  };
  var ORDER = ['south', 'sleep', 'stay'];

  GG.WINTER_SORT = [
    { id: 'rufous_hummingbird', plan: 'south', say: 'It flies south. Every year it flies about 3,900 miles from Alaska to Mexico, which is more than 78 million times its own length. For its size, that is one of the longest journeys of any bird in the world.' },
    { id: 'violet_green_swallow', plan: 'south', say: 'It flies south. It catches flying insects in mid-air, and for the winter it goes all the way to Mexico and Central America.' },
    { id: 'hoary_bat', plan: 'south', say: 'It flies south. Bats that sleep in trees, like the hoary bat, fly south for the winter when the insects run out. The little brown bat stays and hibernates instead: two bats, two plans!' },
    { id: 'ruby_hummingbird', plan: 'south', say: 'It flies south, to somewhere between Mexico and Costa Rica or Panama, and comes back in spring.' },
    { id: 'little_brown_bat', plan: 'sleep', say: 'It hibernates, in a cave, an old mine or a lava tube, sometimes for more than six months. Its heart slows from 200 to 300 beats a minute down to just 10.' },
    { id: 'big_brown_bat', plan: 'sleep', say: 'It hibernates from November to April, and sometimes it does it inside a building.' },
    { id: 'yellow_bellied_marmot', plan: 'sleep', say: 'It hibernates under the ground for seven or eight months, without eating or drinking at all. That is why it eats and eats all summer.' },
    { id: 'townsends_squirrel', plan: 'sleep', say: 'It hibernates, and it starts early: it goes underground in May or June and does not come up again until January or February. It is awake for only four or five months of the year.' },
    { id: 'black_bear', plan: 'sleep', say: 'It hibernates in a den. Its heart slows from about 45 beats a minute down to 8, and it goes for months without eating or drinking.' },
    { id: 'chickadee', plan: 'stay', say: 'It stays out all winter. It hides seeds and other food to eat later, and it can remember thousands of hiding places. Even on nights far below freezing, it sleeps in a little hole of its own.' },
    { id: 'moose', plan: 'stay', say: 'It stays out all winter, eating woody twigs. Scientists tested moose in cold as bitter as minus 22 degrees Fahrenheit (minus 30 Celsius), and the moose still were not cold!' },
    { id: 'red_fox', plan: 'stay', say: 'It stays out all winter, in a thicker, darker winter coat, and deep snow does not stop it. It hears a mouse under the snow, leaps high in the air and comes down head first, steering with its tail.' },
    { id: 'river_otter', plan: 'stay', say: 'It stays out all winter. Its waterproof fur keeps out the cold, and on snow or ice it races along by hopping and sliding.' }
  ];

  GG.WINTER_PLAN_FACTS = [
    'When winter comes, animals that eat insects have a problem: the insects are gone. Some fly south to warmer places, and some hibernate until spring.',
    'Hibernating is much more than a long sleep. A hibernating little brown bat\u2019s heart slows from 200 to 300 beats a minute down to 10, and its body can cool to near freezing.',
    'A hibernating bat still wakes up for a few hours now and then, and every time it does, it uses up fat it needs to last the winter. That is why people leave sleeping bats in peace.',
    'Animals that stay out all winter have their tricks: a thicker winter coat, food hidden away in autumn, or a snug hole to sleep in.'
  ];

  function byId(id) {
    for (var i = 0; i < GG.WINTER_SORT.length; i++) if (GG.WINTER_SORT[i].id === id) return GG.WINTER_SORT[i];
    return null;
  }
  function defOf(id) { return GG.ANIMAL_BY_ID ? GG.ANIMAL_BY_ID[id] : null; }
  function nameOf(id) { var d = defOf(id); return d ? d.name : id; }
  function keyNum(k) {
    var h = 0;
    for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) | 0;
    return h;
  }
  function today() { return GG.Sun && GG.Sun.dayKey ? GG.Sun.dayKey() : new Date().toDateString(); }

  /* the little pictures for each plan, at (x, y), r across */
  function icon(c, plan, x, y, r) {
    var i;
    c.save();
    if (plan === 'south') {
      c.fillStyle = '#ffd23f';
      c.beginPath(); c.arc(x - r * 0.28, y - r * 0.2, r * 0.36, 0, TAU); c.fill();
      c.strokeStyle = '#ffd23f'; c.lineWidth = Math.max(1, r * 0.1); c.lineCap = 'round';
      c.beginPath();
      for (i = 0; i < 8; i++) {
        var a = i / 8 * TAU;
        c.moveTo(x - r * 0.28 + Math.cos(a) * r * 0.48, y - r * 0.2 + Math.sin(a) * r * 0.48);
        c.lineTo(x - r * 0.28 + Math.cos(a) * r * 0.62, y - r * 0.2 + Math.sin(a) * r * 0.62);
      }
      c.stroke();
      /* an arrow pointing down the map, which is south */
      c.strokeStyle = '#fff'; c.fillStyle = '#fff'; c.lineWidth = Math.max(1.2, r * 0.13);
      c.beginPath(); c.moveTo(x + r * 0.4, y - r * 0.5); c.lineTo(x + r * 0.4, y + r * 0.3); c.stroke();
      c.beginPath(); c.moveTo(x + r * 0.16, y + r * 0.22); c.lineTo(x + r * 0.64, y + r * 0.22); c.lineTo(x + r * 0.4, y + r * 0.58); c.closePath(); c.fill();
      c.lineCap = 'butt';
    } else if (plan === 'sleep') {
      c.fillStyle = '#fff6c8';
      c.beginPath(); c.arc(x - r * 0.2, y, r * 0.46, 0, TAU); c.fill();
      c.fillStyle = PLANS.sleep.col;
      c.beginPath(); c.arc(x - r * 0.02, y - r * 0.12, r * 0.4, 0, TAU); c.fill();
      c.fillStyle = '#fff';
      c.font = '900 ' + Math.max(6, Math.round(r * 0.42)) + 'px system-ui, sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('z', x + r * 0.42, y - r * 0.02);
      c.font = '900 ' + Math.max(5, Math.round(r * 0.3)) + 'px system-ui, sans-serif';
      c.fillText('z', x + r * 0.66, y - r * 0.4);
      c.textBaseline = 'alphabetic';
    } else {
      c.strokeStyle = '#fff'; c.lineWidth = Math.max(1, r * 0.1); c.lineCap = 'round';
      c.beginPath();
      for (i = 0; i < 6; i++) {
        var b = i / 6 * TAU + Math.PI / 2, cx = Math.cos(b), sy = Math.sin(b);
        c.moveTo(x, y); c.lineTo(x + cx * r * 0.6, y + sy * r * 0.6);
        c.moveTo(x + cx * r * 0.34, y + sy * r * 0.34);
        c.lineTo(x + Math.cos(b + 0.6) * r * 0.5, y + Math.sin(b + 0.6) * r * 0.5);
        c.moveTo(x + cx * r * 0.34, y + sy * r * 0.34);
        c.lineTo(x + Math.cos(b - 0.6) * r * 0.5, y + Math.sin(b - 0.6) * r * 0.5);
      }
      c.stroke();
    }
    c.restore();
  }

  var WP = GG.WinterPlans = {
    spot: null, v: null, open_: false, _hintT: 0, _entry: { y: 0, winterBoard: true }, _bound: false,

    data: function () {
      var d = GG.Save.data;
      if (!d.winter || typeof d.winter !== 'object') d.winter = {};
      var s = d.winter;
      if (!s.got || typeof s.got !== 'object') s.got = {};
      if (!s.res || typeof s.res !== 'object') s.res = {};
      if (!Array.isArray(s.set)) s.set = [];
      if (!(s.i >= 0)) s.i = 0;
      return s;
    },
    peek: function () { var s = GG.Save.data.winter; return s && typeof s === 'object' ? s : null; },
    gotCount: function () {
      var D = this.peek(), n = 0;
      if (D && D.got) GG.WINTER_SORT.forEach(function (e) { if (D.got[e.id]) n++; });
      return n;
    },
    /* today's six: two for each plan, the ones not on her board yet first,
       then a mix that changes with the date */
    pick: function (k, got) {
      var seed = keyNum(String(k)), out = [];
      ORDER.forEach(function (pl, pi) {
        var L = [];
        GG.WINTER_SORT.forEach(function (e, i) {
          if (e.plan === pl && defOf(e.id)) L.push({ id: e.id, r: (got[e.id] ? 1 : 0) + GG.hash2(seed & 0xffff, i + pi * 17, 7311) * 0.99 });
        });
        L.sort(function (a, b) { return a.r - b.r; });
        for (var j = 0; j < PER && j < L.length; j++) out.push(L[j].id);
      });
      /* shuffled, so the plans are not in order */
      var keyed = out.map(function (id, i) { return { id: id, r: GG.hash2(seed >>> 16, i, 7312) }; });
      keyed.sort(function (a, b) { return a.r - b.r; });
      return keyed.map(function (o) { return o.id; });
    },
    /* a new day brings a new six */
    day: function () {
      var D = this.data(), k = today();
      if (D.k !== k || !D.set.length) {
        D.k = k; D.set = this.pick(k, D.got); D.i = 0; D.res = {};
      }
      return D;
    },
    doneToday: function () {
      var D = this.peek();
      return !!(D && D.k === today() && D.set && D.set.length && D.i >= D.set.length);
    },

    /* ---------- where it stands ---------- */
    /* An open spot near the house, clear of the cottage, its beds, the
       habitat slots, water, solid things, and the snow board, the shadow
       stick, the seed tower and the holes in the snow. */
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
      var holes = GG.UnderSnow && GG.UnderSnow.holes ? GG.UnderSnow.holes() : [];
      for (i = 0; i < holes.length; i++) add(holes[i], 180);
      /* v1.58.1: the props' squares and the spots are shared with the other
         finders (util.js), and a spot with a solid thing plainly too close
         is turned down first; every test is still made, so the spot is the
         same */
      var BS = 80, bins = GG.houseBins(W), NF = GG.houseSolid(W);
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 340, 800), RB = GG.ringBioKnown(W), bk;
      for (var k = span[0]; k < span[1]; k++) {
        var x = H.x + cand[k][1], y = H.y + cand[k][2];
        if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) continue;   // the cottage and its beds
        if (RB && (bk = RB[k]) !== undefined && bk !== 'garden' && bk !== 'meadow') continue;
        if (NF.inside(x - 80, x + 80, y - 104, y + 54)) continue;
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
        /* the board, and room to stand in front of it */
        if (W.isWater(x, y) || W.isWater(x - 34, y) || W.isWater(x + 34, y) || W.isWater(x, y + 26)) continue;
        if (W.blocked(x, y, 30) || W.blocked(x, y + 26, 14)) continue;
        var crowd = 0;
        var gx0 = Math.floor((x - 160) / BS), gx1 = Math.floor((x + 160) / BS), gy0 = Math.floor((y - 170) / BS), gy1 = Math.floor((y + 130) / BS);
        for (var gx = gx0; gx <= gx1 && !bad; gx++) {
          for (var gy = gy0; gy <= gy1 && !bad; gy++) {
            var near = bins.get((gx + 512) * 4096 + (gy + 512));
            if (!near) continue;
            for (i = 0; i < near.length; i++) {
              var q = near[i];
              if (Math.abs(q.x - H.x) >= 1100 || Math.abs(q.y - H.y) >= 1100) continue;
              /* nothing else she can use close by, so the button is the board's */
              if (SPOT[q.type] && Math.abs(q.x - x) < 160 && q.y > y - 170 && q.y < y + 130) { bad = true; break; }
              if (q.x < x - 80 || q.x > x + 80 || q.y < y - 104 || q.y > y + 54) continue;
              if (!FLORA[q.type]) { bad = true; break; }
              crowd++;
            }
          }
        }
        if (bad || crowd > 30) continue;
        var b = GG.ringBiome(W, k);
        if (b !== 'garden' && b !== 'meadow') continue;
        this.spot = { x: x, y: y };
        return this.spot;
      }
      this.spot = { x: H.x + 460, y: H.y + 300 };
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
      return s && x > s.x - 38 && x < s.x + 38 && y > s.y - 76 && y < s.y + 6 ? s : null;
    },
    front: function () { var s = this.where(); return { x: s.x, y: s.y + 26 }; },
    labelOf: function () { return ['SORT', 'winter plans']; },
    promptOf: function () {
      return this.doneToday() ? 'Tap to look at your winter board' : 'Tap to sort today\u2019s animals by their winter plans';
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
      GG.UI.toast('There is a Winter Plans board near your house. Some animals fly south for the winter, some hibernate, and some stay out in the snow. Go and sort them!', 6500);
    },

    /* ---------- in the world, sorted in with Guin ---------- */
    collect: function (list, cam) {
      var s = this.where();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 60 || s.x > cam.x + vw + 60 || s.y < cam.y - 20 || s.y > cam.y + vh + 100) return;
      this._entry.y = s.y;
      list.push(this._entry);
    },
    drawEntry: function (c, d, cam) {
      var s = this.where();
      if (s) this.drawBoard(c, s.x - cam.x, s.y - cam.y);
    },
    drawBoard: function (c, x, y) {
      /* its shadow and two posts */
      c.fillStyle = 'rgba(40,40,30,0.18)';
      c.beginPath(); c.ellipse(x, y + 1, 34, 6, 0, 0, TAU); c.fill();
      c.fillStyle = '#6e4424';
      c.fillRect(x - 27, y - 44, 5, 45);
      c.fillRect(x + 22, y - 44, 5, 45);
      /* the board */
      c.fillStyle = '#8a5a2e';
      GG.roundRect(c, x - 34, y - 66, 68, 32, 3); c.fill();
      var bw = 20, i;
      for (i = 0; i < 3; i++) {
        var pl = ORDER[i], bx = x - 31 + i * 21;
        c.fillStyle = PLANS[pl].col;
        c.fillRect(bx, y - 63, bw, 26);
        icon(c, pl, bx + bw / 2, y - 50, 14);
      }
      /* the little roof, with snow on it */
      c.fillStyle = '#5a3a1e';
      c.beginPath(); c.moveTo(x - 40, y - 64); c.lineTo(x, y - 78); c.lineTo(x + 40, y - 64); c.closePath(); c.fill();
      var snowy = GG.Snow && GG.Snow.season && GG.Snow.season();
      if (snowy) {
        c.fillStyle = '#f7fbff';
        c.beginPath(); c.moveTo(x - 38, y - 66); c.lineTo(x, y - 79); c.lineTo(x + 38, y - 66); c.lineTo(x + 30, y - 67); c.lineTo(x, y - 76); c.lineTo(x - 30, y - 67); c.closePath(); c.fill();
      }
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      var D = this.day();
      this.v = { stage: D.i >= D.set.length ? 'done' : 'ask', cur: Math.min(D.i, D.set.length - 1), pick: null, right: null };
      this.open_ = true;
      this.fit();
      this.say(this.v.stage === 'done' ? '' : 'Some animals fly south for the winter, some hibernate, and some stay out in the cold all winter. Which plan does this one have?');
      this.render();
      GG.UI.open('screen-winter');
      var body = document.querySelector('#screen-winter .body');
      if (body) body.scrollTop = 0;
    },
    close: function () { this.open_ = false; this.v = null; },
    say: function (s) { var e = GG.$('wp-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('wp-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), h = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      this._dpr = dpr;
    },
    answer: function (plan) {
      var v = this.v;
      if (!v || v.stage !== 'ask' || !PLANS[plan]) return;
      var D = this.data(), id = D.set[D.i], e = byId(id);
      if (!e) return;
      var right = plan === e.plan, pay = 0;
      if (!(id in D.res)) D.res[id] = right ? 1 : 0;
      if (right && !D.got[id]) { D.got[id] = 1; pay += PAY; }
      if (!D.all && this.gotCount() >= GG.WINTER_SORT.length) { D.all = 1; pay += ALL_PAY; }
      v.cur = D.i; v.pick = plan; v.right = right; v.stage = 'told';
      D.i++;
      if (pay) { GG.Save.data.sparkles += pay; if (GG.Sfx.coin) GG.Sfx.coin(); }
      else if (GG.Sfx.click) GG.Sfx.click();
      GG.Save.save();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      this.say((right ? 'Yes! ' : 'Not quite. ') + e.say + (D.all && pay > PAY ? ' That is every animal on your board!' : '') + (pay ? ' \u2726 +' + pay : ''));
      this.render();
    },
    next: function () {
      var v = this.v, D = this.data();
      if (!v || v.stage !== 'told') return;
      GG.Sfx.click();
      if (D.i >= D.set.length) { v.stage = 'done'; this.say(''); }
      else { v.stage = 'ask'; v.cur = D.i; v.pick = null; v.right = null; this.say('Which plan does this one have?'); }
      this.render();
      var body = document.querySelector('#screen-winter .body');
      if (body) body.scrollTop = 0;
    },

    /* ---------- the page ---------- */
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data(), id = D.set[v.cur], $ = GG.$;
      var pr = $('wp-prog');
      if (pr) pr.textContent = v.stage === 'done' ? 'Today\u2019s animals are all sorted!' : 'Animal ' + (v.cur + 1) + ' of ' + D.set.length;
      var q = $('wp-q');
      if (q) {
        q.classList.toggle('hidden', v.stage === 'done');
        q.textContent = v.stage === 'done' ? '' : 'What does the ' + nameOf(id) + ' do in winter?';
      }
      var e = byId(id);
      ORDER.forEach(function (pl) {
        var b = $('wp-b-' + pl);
        if (!b) return;
        b.classList.toggle('hidden', v.stage === 'done');
        b.disabled = v.stage !== 'ask';
        b.classList.toggle('right', v.stage === 'told' && e && e.plan === pl);
        b.classList.toggle('wrong', v.stage === 'told' && v.pick === pl && !v.right);
      });
      var nx = $('wp-next');
      if (nx) {
        nx.classList.toggle('hidden', v.stage !== 'told');
        nx.textContent = D.i >= D.set.length ? 'See how you did' : 'Next animal';
      }
      var sum = $('wp-sum');
      if (sum) {
        sum.classList.toggle('hidden', v.stage !== 'done');
        if (v.stage === 'done') {
          var good = 0;
          D.set.forEach(function (sid) { if (D.res[sid]) good++; });
          sum.innerHTML = '';
          sum.appendChild(GG.el('div', 'wp-big', 'You sorted all ' + D.set.length + ' of today\u2019s animals, and you got ' + good + ' right first time.'));
          D.set.forEach(function (sid) {
            var se = byId(sid);
            if (se) sum.appendChild(GG.el('div', '', nameOf(sid) + ': ' + PLANS[se.plan].name.toLowerCase() + (D.res[sid] ? ' \u2713' : '')));
          });
          sum.appendChild(GG.el('div', 'wp-tomorrow', 'Come back tomorrow for a new mix of animals.'));
        }
      }
      var bd = $('wp-board');
      if (bd) {
        bd.innerHTML = '';
        ORDER.forEach(function (pl) {
          var col = GG.el('div', 'wp-col');
          col.style.background = PLANS[pl].soft;
          var hd = GG.el('div', 'wp-colhead', PLANS[pl].name);
          hd.style.background = PLANS[pl].col;
          col.appendChild(hd);
          var n = 0;
          GG.WINTER_SORT.forEach(function (se) {
            if (se.plan === pl && D.got[se.id]) { col.appendChild(GG.el('div', 'wp-name', nameOf(se.id))); n++; }
          });
          if (!n) col.appendChild(GG.el('div', 'wp-name wp-empty', 'Nobody yet'));
          bd.appendChild(col);
        });
      }
      var cn = $('wp-count');
      if (cn) cn.textContent = 'Animals on your board: ' + this.gotCount() + ' of ' + GG.WINTER_SORT.length + '. An animal goes up on the board when you get it right first time.';
      var fl = $('wp-facts');
      if (fl && !fl.children.length) GG.WINTER_PLAN_FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
      this.draw();
    },

    /* ---------- drawing ---------- */
    scene: function (c) {
      var g = c.createLinearGradient(0, 0, 0, GROUND);
      g.addColorStop(0, '#b9dcf3'); g.addColorStop(1, '#e8f4fb');
      c.fillStyle = g; c.fillRect(0, 0, CW, GROUND);
      /* hills far off, then the snow */
      c.fillStyle = '#d6e6ef';
      c.beginPath(); c.moveTo(0, GROUND - 30);
      for (var x = 0; x <= CW; x += 20) c.lineTo(x, GROUND - 30 - Math.sin(x * 0.012) * 16 - Math.sin(x * 0.031 + 1) * 6);
      c.lineTo(CW, GROUND); c.lineTo(0, GROUND); c.closePath(); c.fill();
      c.fillStyle = '#f7fbff'; c.fillRect(0, GROUND, CW, CH - GROUND);
      c.fillStyle = 'rgba(150,180,210,0.25)';
      for (var k = 0; k < 9; k++) {
        c.beginPath(); c.ellipse((k * 131 + 40) % CW, GROUND + 18 + (k * 53) % 56, 46, 6, 0, 0, TAU); c.fill();
      }
      /* a few flakes in the air */
      c.fillStyle = 'rgba(255,255,255,0.9)';
      for (k = 0; k < 26; k++) {
        c.beginPath(); c.arc((k * 97 + 13) % CW, (k * 61 + 7) % (GROUND - 20), 1.6 + (k % 3) * 0.6, 0, TAU); c.fill();
      }
    },
    draw: function () {
      var v = this.v, cv = GG.$('wp-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, D = this.data();
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.scene(c);
      if (v.stage === 'done') {
        /* today's six, in their three groups */
        for (var i = 0; i < 3; i++) {
          var pl = ORDER[i], cx = 100 + i * 200;
          c.fillStyle = PLANS[pl].col;
          GG.roundRect(c, cx - 88, 12, 176, 34, 10); c.fill();
          icon(c, pl, cx - 64, 29, 22);
          c.fillStyle = '#fff'; c.font = '900 14px system-ui, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
          c.fillText(PLANS[pl].tag, cx - 44, 29);
          c.textBaseline = 'alphabetic';
          var j = 0;
          D.set.forEach(function (sid) {
            var se = byId(sid), def = defOf(sid);
            if (!se || se.plan !== pl || !def) return;
            var ax = cx + (j ? 44 : -44), ay = GROUND + 20 + (j ? 18 : 0);
            GG.AnimalArt.shadow(c, ax, ay, 26, 0.16);
            GG.AnimalArt.draw(c, def, ax, ay, GG.animalFit(def, 74), j === 1, 1.2);
            j++;
          });
        }
        c.textAlign = 'left';
        return;
      }
      var id = D.set[v.cur], def = defOf(id), e = byId(id);
      if (def) {
        GG.AnimalArt.shadow(c, CW / 2, GROUND + 34, 70, 0.16);
        GG.AnimalArt.draw(c, def, CW / 2, GROUND + 34, GG.animalFit(def, 200), false, 1.2);
      }
      c.fillStyle = 'rgba(30,50,70,0.82)';
      c.font = '900 20px system-ui, sans-serif'; c.textAlign = 'left';
      c.fillText(nameOf(id), 16, 32);
      if (v.stage === 'told' && e) {
        var P = PLANS[e.plan];
        c.font = '900 15px system-ui, sans-serif';
        var tw = c.measureText(P.name).width, bx = CW - tw - 80;
        c.fillStyle = P.col;
        GG.roundRect(c, bx, 12, tw + 68, 40, 12); c.fill();
        icon(c, e.plan, bx + 24, 32, 28);
        c.fillStyle = '#fff'; c.textBaseline = 'middle'; c.textAlign = 'left';
        c.fillText(P.name, bx + 54, 33);
        c.textBaseline = 'alphabetic';
      }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, $ = GG.$;
      ORDER.forEach(function (pl) {
        var b = $('wp-b-' + pl);
        if (b) b.addEventListener('click', function () { self.answer(pl); });
      });
      if ($('wp-next')) $('wp-next').addEventListener('click', function () { self.next(); });
      document.querySelectorAll('[data-close="screen-winter"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
