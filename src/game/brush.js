/* Guin's Garden - v1.43: Snowy branches.

   When snow lies on the garden it lies on the trees and bushes too: a white
   cap on every crown, a dusting at first and heavy once the snow is deep.
   The pictures of the trees, pines and bushes are painted with it (see
   propart.js); this file says which ones have it.

   Heavy snow can break branches, so by a pine or a bush loaded with it the
   big button says BRUSH: she gently brushes it off, it falls in a puff, and
   she learns something about snow.

   Sources:
   - Chicago Botanic Garden, "Snow removal from shrubs": "heavy snowfalls
     threaten to break branches, especially on evergreens because they
     collect large amounts of snow"; remove it with a hand or a broom and
     "very gently"; "Do not shake branches because they are brittle at this
     time of year and may break easily"; "If ice has accumulated on your
     shrubs, allow it to melt instead of attempting to remove it"; "It is
     not necessary to remove light amounts of snow from trees and shrubs."
   - Illinois Department of Natural Resources, "Subnivean Zone": "Heat
     released from the earth is trapped by the snow, creating a stable
     temperature right around 32F"; "Mice, voles and other rodents build
     tunnels in the subnivean to move around to places where they have
     cached food and their home"; "predators like fox and coyote, can hear
     these animals moving around under the snow."

   Saved: Save.data.brush = { n } (how many she has brushed). Which plants
   are brushed is not saved: the next snowfall covers them again. */
(function (GG) {
  'use strict';
  var CAP = 0.45, HEAVY = 0.65, REACH = 26, PAY_MAX = 6;
  var MEMO = typeof Symbol === 'function' ? Symbol('caps') : '__caps';
  var KINDS = { pine: 1, bush: 1 };
  var FACTS = [
    'Heavy snow can break branches, especially on evergreens, because they hold so much of it. That is why gardeners gently brush it off with a hand or a broom.',
    'Never shake a snowy branch. In the cold, branches are brittle and can snap. And if a plant is covered in ice, leave the ice to melt by itself.',
    'A little snow does a plant no harm at all. It only needs brushing off when it is heavy.',
    'Snow traps the heat coming up from the ground, so underneath it, it stays at about 0\u00b0C (32\u00b0F).',
    'Mice and voles dig tunnels under the snow to reach the food they stored and their homes. Foxes and coyotes can hear them moving about down there.'
  ];

  var SC = GG.SnowCaps = {
    brushed: new Set(),
    paid: 0,             // sparkles paid for brushing this snowfall
    _snowing: false,
    /* how much snow is on this plant: 0 none, 1 a dusting, 2 heavy */
    of: function (p) {
      var S = GG.Snow;
      if (!p || !S || !(S.level >= CAP)) return 0;
      if (this.brushed.size && this.brushed.has(p)) return 0;
      var lv = Math.round(S.level * 20), m = p[MEMO];
      if (!m || m.lv !== lv) {
        if (!m && !Object.isExtensible(p)) return 0;
        m = m || (p[MEMO] = { lv: -1, on: false });
        m.lv = lv; m.on = S.coverAt(p.x, p.y) > 0.5;
      }
      return m.on ? (S.level >= HEAVY ? 2 : 1) : 0;
    },
    update: function () {
      var snowing = !!(GG.Time && GG.Time.snow);
      /* fresh snow falling covers them all again */
      if ((snowing && !this._snowing) || (GG.Snow && GG.Snow.level < CAP)) {
        if (this.brushed.size) this.brushed.clear();
        this.paid = 0;
      }
      this._snowing = snowing;
    }
  };

  var B = GG.Brush = {
    puffs: [],
    _list: null,
    data: function () {
      var d = GG.Save.data;
      if (!d.brush || typeof d.brush !== 'object') d.brush = { n: 0 };
      if (!(d.brush.n >= 0)) d.brush.n = 0;
      return d.brush;
    },
    list: function () {
      if (!this._list) this._list = (GG.World && GG.World.props || []).filter(function (q) { return KINDS[q.type]; });
      return this._list;
    },
    near: function (P) {
      if (!GG.Snow || !(GG.Snow.level >= HEAVY)) return null;
      var L = this.list(), best = null, bd = 1e9;
      for (var i = 0; i < L.length; i++) {
        var p = L[i], dx = P.x - p.x, dy = P.y - p.y;
        if (dx > 90 || dx < -90 || dy > 60 || dy < -60) continue;
        var d = Math.sqrt(dx * dx + dy * dy) - p.r * 0.8;
        if (d > REACH || SC.of(p) !== 2) continue;
        if (d < bd) { bd = d; best = p; }
      }
      return best;
    },
    nameOf: function (p) { return p && p.type === 'pine' ? 'pine' : 'bush'; },
    labelOf: function () { return ['BRUSH', 'off the snow']; },
    promptOf: function (p) { return 'Tap to gently brush the heavy snow off this ' + this.nameOf(p); },
    act: function (p) {
      GG.Input.clearTarget();
      if (!p) return;
      SC.brushed.add(p);
      var D = this.data();
      D.n++;
      /* the snow falls off in a puff */
      var top = p.type === 'pine' ? p.r * 2.3 : p.r * 1.15, wide = p.type === 'pine' ? p.r * 0.7 : p.r * 0.95;
      for (var i = 0; i < 26; i++) {
        this.puffs.push({ x: p.x + (Math.random() - 0.5) * wide * 2, y: p.y - top * (0.25 + Math.random() * 0.7),
          vx: (Math.random() - 0.5) * 30, vy: -10 - Math.random() * 25, g: p.y + 2 + Math.random() * 8,
          r: 1.6 + Math.random() * 2.6, age: 0, life: 0.9 + Math.random() * 0.5 });
      }
      var pay = 0;
      if (SC.paid < PAY_MAX) { pay = 1; SC.paid++; GG.Save.data.sparkles += pay; }
      GG.Save.save();
      if (GG.Sfx.snow) GG.Sfx.snow(); else GG.Sfx.click();
      GG.UI.toast('You gently brush the snow off the ' + this.nameOf(p) + '. ' + FACTS[(D.n - 1) % FACTS.length] + (pay ? ' \u2726 +' + pay : ''), 5200);
    },
    step: function (dt) {
      var Q = this.puffs;
      for (var i = Q.length - 1; i >= 0; i--) {
        var q = Q[i];
        q.age += dt;
        if (q.age >= q.life) { Q.splice(i, 1); continue; }
        q.vy += 260 * dt; q.x += q.vx * dt; q.y += q.vy * dt;
        if (q.y > q.g) { q.y = q.g; q.vy = 0; q.vx *= 0.8; }
      }
    },
    draw: function (c, cam) {
      var Q = this.puffs;
      if (!Q.length) return;
      c.fillStyle = 'rgba(248,251,255,0.95)';
      c.beginPath();
      for (var i = 0; i < Q.length; i++) {
        var q = Q[i], k = 1 - q.age / q.life, r = q.r * (0.5 + k * 0.5), x = q.x - cam.x, y = q.y - cam.y;
        c.moveTo(x + r, y); c.arc(x, y, r, 0, Math.PI * 2);
      }
      c.fill();
    }
  };
})(window.GG = window.GG || {});
