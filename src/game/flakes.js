/* Guin's Garden - v1.36: the snowflake lens.

   While it snows (GG.Time.snow) the round blue button by the NET button
   becomes LENS. She holds out her dark mitten, a snowflake lands on it,
   and she looks at it through her hand lens: a real kind of snow crystal
   (src/data/snowflakes.js), drawn in code (src/render/flakeart.js), with
   true words about it.

   Which kinds fall depends on the cloud the snow came from, picked when
   each snowfall starts: about 5 F makes big stars, just below freezing
   makes plates, a little colder makes needles and columns, and a cloud of
   changing temperatures makes capped columns. The card says which cloud
   it was, so she can work out the pattern herself.

   Save.data.flakes = { seen: { id: n }, n: total } - made the first time
   she catches one, so an older save does not have it yet. */
(function (GG) {
  'use strict';
  var $ = GG.$ || function (id) { return document.getElementById(id); };
  var NEW_PAY = 20, COOL = 1.2;

  var Fl = GG.Flakes = {
    cloud: null,
    cool: 0,
    cur: null,          // { id, seed, isNew }
    _was: false,

    data: function () {
      var d = GG.Save.data;
      if (!d.flakes || typeof d.flakes !== 'object') d.flakes = {};
      var D = d.flakes;
      if (!D.seen || typeof D.seen !== 'object') D.seen = {};
      if (!(D.n >= 0)) D.n = 0;
      return D;
    },
    peek: function () { var D = GG.Save.data.flakes; return D && D.seen ? D : null; },
    has: function (id) { var D = this.peek(); return !!(D && D.seen[id] > 0); },
    foundCount: function () { var self = this; return GG.FLAKES.filter(function (f) { return self.has(f.id); }).length; },

    /* a new cloud for every snowfall */
    pickCloud: function () {
      var r = Math.random(), O = GG.FLAKE_CLOUD_ODDS, k;
      for (k in O) { r -= O[k]; if (r <= 0) return k; }
      return 'cold';
    },
    update: function (dt) {
      var s = !!GG.Time.snow;
      if (s && !this._was) this.cloud = this.pickCloud();
      this._was = s;
      if (this.cool > 0) this.cool -= dt;
    },
    ready: function () { return !!GG.Time.snow; },
    labelOf: function () { return this.cool > 0 ? ['LENS', '\u2026'] : ['LENS', 'snowflake']; },

    pick: function () {
      var C = GG.FLAKE_CLOUDS[this.cloud || (this.cloud = this.pickCloud())], W = C.w, tot = 0, k;
      for (k in W) tot += W[k];
      var r = Math.random() * tot;
      for (k in W) { r -= W[k]; if (r <= 0) return k; }
      return 'hex_plate';
    },

    catchOne: function () {
      if (!this.ready() || this.cool > 0) return;
      GG.Input.clearTarget();
      this.cool = COOL;
      var id = this.pick(), D = this.data(), isNew = !(D.seen[id] > 0);
      D.seen[id] = (D.seen[id] | 0) + 1;
      D.n++;
      var pay = isNew ? NEW_PAY : 0;
      if (pay) GG.Save.data.sparkles += pay;
      GG.Save.save();
      if (GG.Sfx) { if (isNew && GG.Sfx.catchNew) GG.Sfx.catchNew(); else if (GG.Sfx.click) GG.Sfx.click(); }
      this.cur = { id: id, seed: Math.random(), isNew: isNew, pay: pay };
      this.show(id);
      GG.UI.open('screen-flake');
    },

    /* ---------- the card ---------- */
    show: function (id, fromList) {
      var F = GG.FLAKE_BY_ID[id];
      if (!F) return;
      var cur = this.cur || { id: id, seed: 0.37 };
      if (fromList) cur = { id: id, seed: 0.37, isNew: false, pay: 0, look: true };
      var cv = $('fl-stage'), c = cv.getContext('2d'), W = cv.width, H = cv.height;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, H);
      var lr = H * 0.44;
      GG.FlakeArt.mitten(c, W, H, W / 2, H / 2, lr);
      c.save(); c.beginPath(); c.arc(W / 2, H / 2, lr, 0, Math.PI * 2); c.clip();
      GG.FlakeArt.draw(c, id, W / 2, H / 2, lr * 0.8, cur.seed);
      c.restore();
      var kick = $('fl-kick');
      kick.textContent = cur.look ? 'From your collection' : (cur.isNew ? 'New snowflake! \u2726 ' + cur.pay : 'On your mitten');
      kick.classList.toggle('new', !!cur.isNew);
      $('fl-name').textContent = F.name;
      $('fl-look').textContent = F.look;
      var ul = $('fl-facts');
      ul.textContent = '';
      [F.grows, F.fact, F.size ? 'Size: ' + F.size + '.' : null].forEach(function (s) {
        if (!s) return;
        var li = document.createElement('li'); li.textContent = s; ul.appendChild(li);
      });
      var cl = $('fl-cloud');
      var C = !cur.look && this.cloud ? GG.FLAKE_CLOUDS[this.cloud] : null;
      cl.textContent = C ? 'Today\u2019s snow: ' + C.say : '';
      cl.style.display = C ? '' : 'none';
      var again = $('fl-again');
      if (again) again.style.display = this.ready() ? '' : 'none';
      this.list();
    },
    list: function () {
      var box = $('fl-kinds'), self = this;
      if (!box) return;
      box.textContent = '';
      GG.FLAKES.forEach(function (F) {
        var b = document.createElement('button');
        b.className = 'fl-k' + (self.has(F.id) ? ' got' : '');
        var cv = document.createElement('canvas');
        cv.width = cv.height = 112;
        GG.FlakeArt.icon(cv, F.id, self.has(F.id), 0.37);
        b.appendChild(cv);
        var n = document.createElement('span');
        n.textContent = self.has(F.id) ? F.name : '???';
        b.appendChild(n);
        if (self.has(F.id)) b.addEventListener('click', function () { GG.Sfx.click(); self.show(F.id, true); var s = $('fl-card'); if (s && s.scrollIntoView) s.scrollIntoView({ block: 'nearest' }); });
        else b.disabled = true;
        box.appendChild(b);
      });
      $('fl-count').textContent = 'You have found ' + this.foundCount() + ' of the ' + GG.FLAKES.length + ' kinds of snow crystal. Catch them while it snows, and look at the shapes: different clouds make different kinds.';
    },

    init: function () {
      var self = this, ul = $('fl-tips');
      if (ul) GG.FLAKE_TIPS.forEach(function (s) { var li = document.createElement('li'); li.textContent = s; ul.appendChild(li); });
      var again = $('fl-again');
      if (again) again.addEventListener('click', function () {
        if (!self.ready()) return;
        self.cool = 0;
        self.catchOne();
      });
    }
  };
})(window.GG = window.GG || {});
