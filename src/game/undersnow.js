/* Guin's Garden - v1.50: Life under the snow.

   When the snow lies deep (six inches or more, by the snow station's own
   reckoning), little holes show in the snow in the open ground round the
   house. They are the doors and air shafts of the tunnels where mice,
   voles and shrews spend the winter, down in the gap between the snow and
   the frozen ground. Standing by a hole, the big button says PEEK. A card
   shows a cut-away of the snow: she finds six things down there, each with
   something true about it.

   Sources:
   - Michigan State University Extension, "The Subnivean Zone, life under
     the snow" Parts 1 and 2 (Julie Crick, 3 Feb 2014): the word "comes from
     the Latin words for under ("sub") and snow ("nives")"; it "usually forms
     under deep, layered snow"; "vegetation, leaf debris or trunks and
     branches physically hold the snow up"; "the snow is warmed by the
     ground, and sublimates into water vapor"; "relatively stable
     temperatures around 32 degrees"; "The most common are small mammals
     including mice and voles", "eating plants, seeds, bark from bushes and
     shrubs"; they "cache, or store up small amounts of food, to ensure a
     steady supply"; "The entrance holes double as ventilation shafts",
     letting out carbon dioxide; "Fox, coyote, wolves and owls have a keen
     sense of hearing", and jump "head long into the snow".
   - Northern Woodlands, The Outside Story, "The Subnivean Zone: Shelter in
     the Snow" (Barbara Mackay, 29 Dec 2014): "It takes only six inches of
     snow for mice, voles, and shrews to have a sturdy roof over their
     heads"; the zone "remains within a degree or two of 32°F"; "Mice,
     voles, and shrews retreat here for protection from cold temperatures,
     bitter winds, and hungry predators"; "long tunnel systems complete with
     air shafts to the surface"; "Owls can hear mice and voles running around
     underground from thirty yards away".
   - Illinois Department of Natural Resources, "Subnivean Zone": "This
     insulated space between the bottom of the snow layer and the top of the
     frozen ground"; "a stable temperature right around 32°F"; rodents
     "build tunnels in the subnivean to move around to places where they
     have cached food and their home"; "When the snow is gone, you can see
     the trails they created".

   Sparkles: 4 the first time she finds all six, then 1 on each new game day.
   Saved: Save.data.undersnow = { peeks, done, paidDay, hinted }. */
(function (GG) {
  'use strict';
  var DEEP = 0.5;              // GG.Snow.level: six inches at the snow station (0.5 x 12)
  var REACH = 44, HINT = 520, HOLES = 4;
  var FIRST_PAY = 4, PAY = 1;
  var CW = 600, CH = 440;
  var SNOW_TOP = 74, GAP_TOP = 330, GROUND = 398, SHAFT_W = 18;
  var FLORA = { flower: 1, grassTuft: 1, clover: 1 };
  var ITEMS = [
    { id: 'vole', name: 'a vole', say: 'A vole! Voles stay busy down here all winter, eating plants, seeds and bark from bushes.' },
    { id: 'mouse', name: 'a mouse', say: 'A mouse! Mice make tunnels under the snow to get to their nests and to the food they have stored.' },
    { id: 'shrew', name: 'a shrew', say: 'A shrew, with its long, pointed nose. Shrews shelter under the snow too, out of the cold, the wind and the way of hungry animals.' },
    { id: 'nest', name: 'a grass nest', say: 'A nest of grass. Under the snow it stays close to freezing, about 32\u00b0F (0\u00b0C), however cold it gets up above.' },
    { id: 'store', name: 'a store of seeds', say: 'A store of seeds. Mice and voles keep little stores of food, so they always have something to eat.' },
    { id: 'shaft', name: 'the air shaft', say: 'The hole you looked down! Holes like this are the doors to the tunnels, and they let stale air, full of carbon dioxide, out.' }
  ];
  var FACTS = [
    'The space between the snow and the frozen ground is called the subnivean zone, from the Latin for \u201cunder\u201d (sub) and \u201csnow\u201d (nives).',
    'It forms under deep snow, where grass, leaves and twigs hold the snow up, and where the ground\u2019s warmth turns the bottom of the snow into water vapour.',
    'Down there it stays within a degree or two of 32\u00b0F (0\u00b0C), however cold and windy it is above.',
    'Only about six inches (15 cm) of snow makes a sturdy roof for mice, voles and shrews.',
    'Mice and voles dig long tunnels under the snow, with air shafts up to the top, to get to their nests and their stores of food.',
    'Owls can hear mice and voles running about under the snow from 30 yards (about 27 metres) away. Foxes and coyotes listen too, then jump head first into the snow.',
    'When the snow melts in spring, you can see the trails the little animals made all winter.'
  ];
  function hash(a, b) { return GG.hash2(a | 0, b | 0, 7713); }

  var US = GG.UnderSnow = {
    _holes: null, _hintT: 0, v: null, _bound: false,
    data: function () {
      var d = GG.Save.data;
      if (!d.undersnow || typeof d.undersnow !== 'object') d.undersnow = {};
      var u = d.undersnow;
      if (!(u.peeks >= 0)) u.peeks = 0;
      if (!(u.done >= 0)) u.done = 0;
      return u;
    },
    season: function () { return !!(GG.Snow && GG.Snow.season()); },
    deep: function () { return this.season() && GG.Snow.level >= DEEP; },

    /* A few spots in the open ground round the house where the snow lies
       first, well apart: the same every visit. */
    holes: function () {
      if (this._holes) return this._holes;
      var W = GG.World, H = W && W.HOUSE, Sn = GG.Snow;
      if (!W || !H || !W.props || !Sn || !Sn.fieldAt) return [];
      var S = (GG.Yard && GG.Yard.SLOTS) || [], st = GG.SnowDepth && GG.SnowDepth.where ? GG.SnowDepth.where() : null;
      /* the things she cannot stand among: v1.58.1's shared buckets of the
         props round the house (util.js), keeping only the solid things
         within 1000 px, as before */
      var B = GG.houseBins(W), i, q, BS = 80;
      var cand = [];
      for (var dx = -900; dx <= 900; dx += 30) {
        for (var dy = -900; dy <= 900; dy += 30) {
          var d = Math.hypot(dx, dy);
          if (d < 260 || d > 900) continue;
          var x = H.x + dx, y = H.y + dy;
          if (Math.abs(dx) < 280 && dy > -280 && dy < 100) continue;   // the cottage and its beds
          if (st && Math.hypot(x - st.x, y - st.y) < 160) continue;   // not by the snow station
          var slot = false;
          for (i = 0; i < S.length; i++) {
            var s = S[i];
            if (x > s.cx - s.mw / 2 - 30 && x < s.cx + s.mw / 2 + 30 && y > s.by - s.mh - 30 && y < s.by + 30) { slot = true; break; }
          }
          if (slot) continue;
          var b = W.biomeAt(x, y);
          if (b !== 'garden' && b !== 'meadow') continue;
          if (Sn.fieldAt(x, y) > 0.36 || W.isWater(x, y) || W.blocked(x, y, 24)) continue;
          var crowd = false;
          var bx0 = Math.floor((x - 34) / BS), bx1 = Math.floor((x + 34) / BS), by0 = Math.floor((y - 34) / BS), by1 = Math.floor((y + 34) / BS);
          for (var gx = bx0; gx <= bx1 && !crowd; gx++) {
            for (var gy = by0; gy <= by1 && !crowd; gy++) {
              var LL = B.get((gx + 512) * 4096 + (gy + 512));
              if (!LL) continue;
              for (i = 0; i < LL.length; i++) {
                q = LL[i];
                if (FLORA[q.type] || Math.abs(q.x - H.x) > 1000 || Math.abs(q.y - H.y) > 1000) continue;
                if (Math.hypot(q.x - x, q.y - y) < 34) { crowd = true; break; }
              }
            }
          }
          if (!crowd) cand.push({ x: x, y: y, d: d });
        }
      }
      cand.sort(function (a, b) { return a.d - b.d || a.x - b.x || a.y - b.y; });
      var out = [];
      for (i = 0; i < cand.length && out.length < HOLES; i++) {
        var c = cand[i], ok = true;
        for (var j = 0; j < out.length; j++) if (Math.hypot(out[j].x - c.x, out[j].y - c.y) < 220) { ok = false; break; }
        if (ok) out.push({ x: c.x, y: c.y, i: out.length });
      }
      this._holes = out;
      return out;
    },
    /* a hole shows where the snow is deep enough right there */
    shows: function (h) { return this.deep() && GG.Snow.coverAt(h.x, h.y) >= 0.45; },
    near: function (P) {
      if (!this.deep()) return null;
      var L = this.holes(), best = null, bd = REACH * REACH;
      for (var i = 0; i < L.length; i++) {
        var h = L[i], dx = P.x - h.x, dy = (P.y - h.y) * 1.2, d = dx * dx + dy * dy;
        if (d < bd && this.shows(h)) { bd = d; best = h; }
      }
      return best;
    },
    at: function (x, y) {
      if (!this.deep()) return null;
      var L = this.holes();
      for (var i = 0; i < L.length; i++) if (Math.abs(x - L[i].x) < 16 && Math.abs(y - L[i].y) < 12 && this.shows(L[i])) return L[i];
      return null;
    },
    labelOf: function () { return ['PEEK', 'under the snow']; },
    promptOf: function () { return 'Tap to peek down the hole, under the snow'; },
    act: function (h) {
      GG.Input.clearTarget();
      if (!h) return;
      this.open(h);
    },
    update: function (dt) {
      if (!this.deep() || !GG.World) return;
      var D = this.data();
      if (D.hinted || D.peeks > 0) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var P = GG.Player, L = this.holes(), close = false;
      for (var i = 0; i < L.length; i++) if (this.shows(L[i]) && Math.hypot(P.x - L[i].x, P.y - L[i].y) < HINT) { close = true; break; }
      if (!close || GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      D.hinted = true;
      GG.Save.save();
      GG.UI.toast('Look for little holes in the deep snow! They lead down to tunnels where tiny animals spend the winter. Stand by one and peek under the snow.', 6500);
    },

    /* ---- in the world: drawn on the snow, under everything that stands ---- */
    drawGround: function (c, cam, vw, vh, t) {
      if (!this.deep()) return;
      var L = this.holes();
      for (var i = 0; i < L.length; i++) {
        var h = L[i];
        var x = h.x - cam.x, y = h.y - cam.y;
        if (x < -30 || x > vw + 30 || y < -30 || y > vh + 30 || !this.shows(h)) continue;
        /* a trail of tiny tracks leading to it */
        c.fillStyle = 'rgba(120,140,170,0.45)';
        c.beginPath();
        for (var s = 1; s <= 5; s++) {
          var a = (h.i * 1.7) + s * 0.25, r = 7 + s * 5;
          var px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * 0.6;
          c.moveTo(px + 1.1, py - 1); c.arc(px, py - 1, 1.1, 0, Math.PI * 2);
          c.moveTo(px + 2.9, py + 1); c.arc(px + 1.8, py + 1, 1.1, 0, Math.PI * 2);
        }
        c.fill();
        /* the hole, with a lip of snow round it */
        c.fillStyle = '#ffffff';
        c.beginPath(); c.ellipse(x, y + 0.5, 7, 4.6, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = 'rgba(58,76,108,0.82)';
        c.beginPath(); c.ellipse(x, y, 4.6, 2.9, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = 'rgba(30,40,62,0.9)';
        c.beginPath(); c.ellipse(x + 0.6, y + 0.5, 2.8, 1.7, 0, 0, Math.PI * 2); c.fill();
        /* a small twinkle, so she can spot it */
        var tw = 0.5 + 0.5 * Math.sin((t || 0) * 2.6 + h.i * 2);
        c.fillStyle = 'rgba(255,255,255,' + (0.45 + 0.45 * tw).toFixed(2) + ')';
        var sx = x + 9, sy = y - 8, rr = 2 + tw * 2;
        c.beginPath();
        c.moveTo(sx, sy - rr * 1.8); c.lineTo(sx + rr * 0.35, sy - rr * 0.35); c.lineTo(sx + rr * 1.8, sy); c.lineTo(sx + rr * 0.35, sy + rr * 0.35);
        c.lineTo(sx, sy + rr * 1.8); c.lineTo(sx - rr * 0.35, sy + rr * 0.35); c.lineTo(sx - rr * 1.8, sy); c.lineTo(sx - rr * 0.35, sy - rr * 0.35);
        c.closePath(); c.fill();
      }
    },

    /* ---- the card ---- */
    open: function (h) {
      var D = this.data(), day = GG.Time.day;
      this.bind();
      this.fit();
      var ul = GG.$('un-facts');
      if (ul && !ul.children.length) FACTS.forEach(function (f) { var li = document.createElement('li'); li.textContent = f; ul.appendChild(li); });
      D.peeks++;
      GG.Save.save();
      /* where each thing is today, down this hole */
      var seed = day * 7 + h.i * 31, slots = [92, 178, 264, 382, 468, 548], order = [];
      for (var i = 0; i < slots.length; i++) order.push(i);
      for (i = order.length - 1; i > 0; i--) { var j = Math.floor(hash(seed, i) * (i + 1)); var tmp = order[i]; order[i] = order[j]; order[j] = tmp; }
      var shaftX = 320 + Math.round((hash(seed, 9) - 0.5) * 30);
      var pos = {};
      for (i = 0; i < 5; i++) {
        var sx = slots[order[i]];
        pos[ITEMS[i].id] = { x: sx + Math.round((hash(seed, 20 + i) - 0.5) * 24), y: GAP_TOP + 36 + Math.round((hash(seed, 30 + i) - 0.5) * 10), flip: hash(seed, 40 + i) < 0.5 };
      }
      pos.shaft = { x: shaftX, y: 200, flip: false };
      this.v = { h: h, day: day, seed: seed, shaftX: shaftX, pos: pos, found: {}, n: 0, done: false };
      this.say('You knelt by the hole and looked down the air shaft. Can you find six things in the world under the snow? Tap them.');
      this.count();
      this.render();
      GG.UI.open('screen-undersnow');
    },
    say: function (s) { var e = GG.$('un-say'); if (e) e.textContent = s; },
    count: function () {
      var e = GG.$('un-count'), v = this.v;
      if (e && v) e.textContent = v.n + ' of ' + ITEMS.length + ' found';
    },
    tap: function (x, y) {
      var v = this.v;
      if (!v) return;
      var best = null, bd = 1e9;
      for (var i = 0; i < ITEMS.length; i++) {
        var it = ITEMS[i], p = v.pos[it.id];
        var dx = x - p.x, dy = y - p.y, d;
        if (it.id === 'shaft') d = Math.abs(dx) < SHAFT_W + 10 && y > SNOW_TOP - 10 && y < GAP_TOP ? 0 : 1e9;
        else d = (dx * dx + dy * dy < 34 * 34) ? dx * dx + dy * dy : 1e9;
        if (d < bd) { bd = d; best = it; }
      }
      if (!best) { if (!v.done) this.say('Nothing there. Look along the tunnels at the bottom of the snow, and down the air shaft.'); return; }
      if (v.found[best.id]) { this.say(best.say); return; }
      v.found[best.id] = true;
      v.n++;
      if (GG.Sfx.ding) GG.Sfx.ding(0.55 + v.n * 0.05);
      this.count();
      if (v.n >= ITEMS.length) this.finish(best);
      else this.say(best.say);
      this.render();
    },
    finish: function (last) {
      var v = this.v, D = this.data(), today = GG.Time.day, first = !(D.done > 0);
      v.done = true;
      D.done++;
      var pay = 0;
      if (first) pay = FIRST_PAY;
      else if (D.paidDay !== today) pay = PAY;
      D.paidDay = today;
      if (pay) GG.Save.data.sparkles += pay;
      GG.Save.save();
      if (pay && GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      this.say(last.say + ' That is all six! Only about six inches of snow makes a sturdy roof for them.' + (pay ? ' \u2726 +' + pay : ''));
    },

    /* ---- drawing the cut-away ---- */
    fit: function () {
      var cv = GG.$('un-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), h = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    },
    render: function () {
      var cv = GG.$('un-stage'), v = this.v;
      if (!cv || !cv.getContext || !v) return;
      var g = cv.getContext('2d');
      g.setTransform(cv.width / CW, 0, 0, cv.height / CH, 0, 0);
      var i, x, y;
      /* the sky and the top of the snow */
      var sky = g.createLinearGradient(0, 0, 0, SNOW_TOP);
      sky.addColorStop(0, '#c6dcef'); sky.addColorStop(1, '#e8f1f9');
      g.fillStyle = sky; g.fillRect(0, 0, CW, SNOW_TOP);
      /* the snow, in its layers, one for each snowfall */
      g.fillStyle = '#fbfdff'; g.fillRect(0, SNOW_TOP, CW, GAP_TOP - SNOW_TOP);
      g.strokeStyle = 'rgba(160,185,215,0.35)'; g.lineWidth = 2;
      for (i = 1; i <= 4; i++) {
        y = SNOW_TOP + (GAP_TOP - SNOW_TOP) * i / 5;
        g.beginPath();
        for (x = 0; x <= CW; x += 20) { var yy = y + Math.sin(x / 70 + i * 1.3) * 4; if (x) g.lineTo(x, yy); else g.moveTo(x, yy); }
        g.stroke();
      }
      g.fillStyle = 'rgba(190,210,235,0.9)';
      for (i = 0; i < 26; i++) { g.beginPath(); g.arc((i * 97 + v.seed * 3) % CW, SNOW_TOP + 16 + (i * 61) % (GAP_TOP - SNOW_TOP - 40), 1.8, 0, Math.PI * 2); g.fill(); }
      /* the gap at the bottom: blue shade, the grass that holds the snow up */
      var gap = g.createLinearGradient(0, GAP_TOP - 20, 0, GROUND);
      gap.addColorStop(0, 'rgba(200,215,235,1)'); gap.addColorStop(0.3, '#9fb3cc'); gap.addColorStop(1, '#7f93ad');
      g.fillStyle = gap;
      g.beginPath();
      g.moveTo(0, GROUND);
      for (x = 0; x <= CW; x += 12) g.lineTo(x, GAP_TOP + 8 + Math.sin(x / 33 + 1) * 5 + Math.sin(x / 11) * 2);
      g.lineTo(CW, GROUND); g.closePath(); g.fill();
      g.strokeStyle = '#8aa06a'; g.lineWidth = 2; g.lineCap = 'round';
      g.beginPath();
      for (x = 14; x < CW; x += 23) {
        var hgt = 26 + ((x * 13) % 17);
        g.moveTo(x, GROUND); g.quadraticCurveTo(x + 6, GROUND - hgt * 0.6, x + ((x % 3) - 1) * 5, GROUND - hgt);
      }
      g.stroke();
      /* the tunnels, along the bottom of the snow */
      g.strokeStyle = 'rgba(98,118,148,0.55)'; g.lineWidth = 22;
      g.beginPath();
      g.moveTo(40, GAP_TOP + 18);
      g.bezierCurveTo(160, GAP_TOP - 6, 240, GAP_TOP + 30, v.shaftX, GAP_TOP + 6);
      g.bezierCurveTo(400, GAP_TOP - 14, 480, GAP_TOP + 26, 570, GAP_TOP + 10);
      g.stroke();
      /* the frozen ground, with a stone or two */
      g.fillStyle = '#6d5440'; g.fillRect(0, GROUND, CW, CH - GROUND);
      g.fillStyle = '#5b4535';
      for (i = 0; i < 9; i++) { g.beginPath(); g.ellipse((i * 71 + 30) % CW, GROUND + 14 + (i % 3) * 8, 9, 5, 0, 0, Math.PI * 2); g.fill(); }
      g.fillStyle = 'rgba(255,255,255,0.18)'; g.fillRect(0, GROUND, CW, 3);
      /* the air shaft she looked down */
      var sx = v.shaftX;
      g.fillStyle = 'rgba(98,118,148,0.5)';
      g.beginPath(); g.moveTo(sx - SHAFT_W / 2, SNOW_TOP); g.lineTo(sx + SHAFT_W / 2, SNOW_TOP);
      g.quadraticCurveTo(sx + SHAFT_W / 2 + 6, (SNOW_TOP + GAP_TOP) / 2, sx + SHAFT_W / 2, GAP_TOP + 4);
      g.lineTo(sx - SHAFT_W / 2, GAP_TOP + 4); g.quadraticCurveTo(sx - SHAFT_W / 2 - 6, (SNOW_TOP + GAP_TOP) / 2, sx - SHAFT_W / 2, SNOW_TOP);
      g.closePath(); g.fill();
      g.fillStyle = '#3a4c6c';
      g.beginPath(); g.ellipse(sx, SNOW_TOP + 1, SHAFT_W / 2 + 2, 5, 0, 0, Math.PI * 2); g.fill();
      /* two thermometers: up in the air, and down under the snow */
      this.thermo(g, 30, 10, 54, 0.12, 'much colder', false);
      this.thermo(g, 30, GAP_TOP - 40, 54, 0.62, 'about 32\u00b0F', true);
      /* the things to find */
      var P = v.pos;
      this.nest(g, P.nest.x, P.nest.y + 6);
      this.store(g, P.store.x, P.store.y + 10);
      this.vole(g, P.vole.x, P.vole.y + 8, P.vole.flip);
      this.mouse(g, P.mouse.x, P.mouse.y + 8, P.mouse.flip);
      this.shrew(g, P.shrew.x, P.shrew.y + 10, P.shrew.flip);
      /* found ones get a ring and their name */
      g.font = '800 15px Fredoka, Nunito, sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      for (i = 0; i < ITEMS.length; i++) {
        var it = ITEMS[i];
        if (!v.found[it.id]) continue;
        var p = P[it.id], ly = it.id === 'shaft' ? 150 : p.y - 34;
        g.strokeStyle = 'rgba(255,200,40,0.95)'; g.lineWidth = 3;
        g.beginPath();
        if (it.id === 'shaft') g.ellipse(p.x, (SNOW_TOP + GAP_TOP) / 2, SHAFT_W + 6, (GAP_TOP - SNOW_TOP) / 2 + 4, 0, 0, Math.PI * 2);
        else g.arc(p.x, p.y + 8, 30, 0, Math.PI * 2);
        g.stroke();
        var label = it.name.replace(/^a /, '').replace(/^the /, '');
        var w = g.measureText(label).width + 16;
        g.fillStyle = 'rgba(255,255,255,0.92)';
        GG.roundRect(g, p.x - w / 2 + (it.id === 'shaft' ? 52 : 0), ly - 11, w, 22, 10); g.fill();
        g.fillStyle = '#3a4a6b';
        g.fillText(label, p.x + (it.id === 'shaft' ? 52 : 0), ly + 1);
      }
      g.textAlign = 'left';
    },
    thermo: function (g, x, y, h, k, label, under) {
      g.fillStyle = 'rgba(255,255,255,0.9)';
      GG.roundRect(g, x - 9, y, 18, h, 9); g.fill();
      g.strokeStyle = '#8a9bb5'; g.lineWidth = 1.5; g.stroke();
      g.fillStyle = '#e8483f';
      g.fillRect(x - 3, y + h - 8 - (h - 16) * k, 6, (h - 16) * k + 4);
      g.beginPath(); g.arc(x, y + h - 6, 7, 0, Math.PI * 2); g.fill();
      g.font = '800 14px Nunito, sans-serif';
      g.fillStyle = under ? '#2f4566' : '#3a4a6b';
      g.textAlign = 'left'; g.textBaseline = 'middle';
      g.fillStyle = 'rgba(255,255,255,0.85)';
      var w = g.measureText(label).width + 12;
      GG.roundRect(g, x + 14, y + h / 2 - 11, w, 22, 9); g.fill();
      g.fillStyle = '#3a4a6b';
      g.fillText(label, x + 20, y + h / 2);
    },
    vole: function (g, x, y, flip) {
      g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
      g.fillStyle = '#6e5a48';
      g.beginPath(); g.ellipse(0, 0, 19, 11, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(14, -2, 9, 8, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#6e5a48'; g.lineWidth = 2.5; g.lineCap = 'round';
      g.beginPath(); g.moveTo(-18, 2); g.lineTo(-26, 5); g.stroke();
      g.fillStyle = '#8a7360';
      g.beginPath(); g.ellipse(-2, 3, 12, 5, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#5a4838';
      g.beginPath(); g.arc(12, -9, 3.2, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#1d1712';
      g.beginPath(); g.arc(18, -3, 1.8, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(23, 0, 1.4, 0, Math.PI * 2); g.fill();
      g.restore();
    },
    mouse: function (g, x, y, flip) {
      g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
      g.strokeStyle = '#a07d5e'; g.lineWidth = 1.8; g.lineCap = 'round';
      g.beginPath(); g.moveTo(-14, 3); g.quadraticCurveTo(-30, 10, -38, 0); g.stroke();
      g.fillStyle = '#a5815f';
      g.beginPath(); g.ellipse(0, 0, 15, 9, -0.05, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.ellipse(13, -3, 8, 6.5, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f2e6d6';
      g.beginPath(); g.ellipse(1, 5, 11, 4, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#c99a80';
      g.beginPath(); g.ellipse(9, -11, 5, 5.5, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#1d1712';
      g.beginPath(); g.arc(16, -5, 2.3, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#d8a0a0';
      g.beginPath(); g.arc(21, -2, 1.5, 0, Math.PI * 2); g.fill();
      g.restore();
    },
    shrew: function (g, x, y, flip) {
      g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
      g.strokeStyle = '#4a4a50'; g.lineWidth = 2; g.lineCap = 'round';
      g.beginPath(); g.moveTo(-12, 2); g.lineTo(-24, 3); g.stroke();
      g.fillStyle = '#4f4f57';
      g.beginPath(); g.ellipse(0, 0, 13, 7.5, 0, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(8, -6); g.quadraticCurveTo(22, -3, 25, 1); g.quadraticCurveTo(20, 5, 8, 5); g.closePath(); g.fill();
      g.fillStyle = '#d29a9a';
      g.beginPath(); g.arc(25, 1, 1.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#16161a';
      g.beginPath(); g.arc(12, -2.5, 1.2, 0, Math.PI * 2); g.fill();
      g.restore();
    },
    nest: function (g, x, y) {
      g.fillStyle = '#b79a5c';
      g.beginPath(); g.ellipse(x, y, 24, 17, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#8d7340'; g.lineWidth = 1.6; g.lineCap = 'round';
      g.beginPath();
      for (var i = 0; i < 9; i++) {
        var a = i * 0.7;
        g.moveTo(x + Math.cos(a) * 20, y + Math.sin(a) * 13);
        g.quadraticCurveTo(x + Math.cos(a + 0.8) * 6, y + Math.sin(a + 0.8) * 4, x + Math.cos(a + 2) * 19, y + Math.sin(a + 2) * 12);
      }
      g.stroke();
      g.fillStyle = '#5c4a2a';
      g.beginPath(); g.ellipse(x + 8, y + 2, 6, 5, 0, 0, Math.PI * 2); g.fill();
    },
    store: function (g, x, y) {
      g.fillStyle = '#7d6247';
      g.beginPath(); g.ellipse(x, y + 4, 22, 8, 0, 0, Math.PI * 2); g.fill();
      for (var i = 0; i < 16; i++) {
        var a = i * 2.4, r = 3 + (i % 5) * 3;
        g.fillStyle = i % 3 ? '#d9b46c' : '#a8824a';
        g.beginPath(); g.ellipse(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.45, 3.2, 2, a, 0, Math.PI * 2); g.fill();
      }
    },

    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, cv = GG.$('un-stage');
      if (!cv) return;
      cv.addEventListener('pointerdown', function (e) {
        var r = cv.getBoundingClientRect();
        if (!r.width) return;
        self.tap((e.clientX - r.left) / r.width * CW, (e.clientY - r.top) / r.height * CH);
        e.preventDefault();
      });
    },
    init: function () { /* bound the first time the card opens */ }
  };
})(window.GG = window.GG || {});
