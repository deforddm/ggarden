/* Guin's Garden - v1.46: Owl prowl.

   In winter (December to February, as for the snow), at dusk and at night,
   a pair of great horned owls calls from one of the pines at the edge of
   the woods - a different pine each night. She can hear their hoots when
   she is near the woods, louder as she gets closer. By their pine the big
   button says LISTEN: she keeps very still, the female hoots and the male
   answers lower, and there they are on a branch. A card tells her about
   them. Then they stay on their pine for the rest of the night.

   Sources:
   - The Nature Conservancy, Cool Green Science, "The Hooting Season:
     Enjoying Great Horned Owls" (Matthew L. Miller): "Most great horned
     owls mate for life, but in the fall the pair begin a courtship display,
     loudly calling to each other"; "Come January, they'll begin setting in
     the nest - far earlier than most other birds"; "a chorus of hoots
     provides the soundtrack to dawn and dusk"; "the easiest way to spot
     owls is not by looking, but listening. Those haunting hoots carry a
     long way"; "Focus on the edges".
   - Audubon / BirdNote, "Can You Recognize the Call of a Great Horned
     Owl?": "When a pair of Great Horned Owls calls in a duet, the female
     usually hoots first, and the male replies at a lower pitch"; "the
     smaller male has a bigger voice box, or syrinx".
   - Cornell Lab of Ornithology, All About Birds, Great Horned Owl life
     history: active "mostly during the night - especially at dusk and
     before dawn"; they "usually adopt a nest that was built by another
     species" (hawks, crows, ravens, herons, squirrels); "long, earlike
     tufts"; "the most diverse diet of all North American raptors".

   Saved: Save.data.owls = { heard, day, paidDay, hinted }. */
(function (GG) {
  'use strict';
  /* v1.156.1: drawing helpers shared from util.js (GG.dr) */
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect;
  var REACH = 110, HEAR = 760, STILL = 2.6, FIRST_PAY = 5, PAY = 2;
  var FACTS = [
    'Great horned owls call to each other most in autumn and winter, when they are courting. Most pairs stay together for life, and by January they are already sitting on their nest, far earlier than most other birds.',
    'When a pair hoots together, the female usually hoots first and the male answers in a lower voice. He is the smaller owl, but he has the bigger voice box.',
    'They do not build nests of their own. They move into one that somebody else built, like a hawk, a crow, a raven, a heron or a squirrel.',
    'Those \u201chorns\u201d are not horns, and they are not ears either. They are just long tufts of feathers.',
    'They eat more different kinds of food than any other bird of prey in North America.',
    'Owls are easiest to find by listening, not looking, because their hoots carry a long way. Try the edges of woods, and always go owling with a grown-up.'
  ];
  var OWL = {
    id: 'great_horned_owl', name: 'Great Horned Owl', family: 'owl', size: 0.62,
    art: { shape: 'owl', tufts: true, perched: true, body: '#76624c', body2: '#574535', belly: '#b9a487',
      head: '#76624c', face: '#c08752', disc: '#c08752', brow: '#efe6d2', leg: '#8c7a62',
      tail: '#574535', accent: '#e9dfc8', eye: '#f2c230', nose: '#3a3028' }
  };

  var OP = GG.OwlProwl = {
    owl: OWL,
    listening: null,     // { t } while she keeps still
    shown: 0,            // how long the owls have been in sight, for their arrival
    _cand: null, _hootT: 4,
    data: function () {
      var d = GG.Save.data;
      if (!d.owls || typeof d.owls !== 'object') d.owls = {};
      var o = d.owls;
      if (!(o.heard >= 0)) o.heard = 0;
      if (typeof o.day !== 'number') o.day = -1;
      return o;
    },
    season: function () { return !!(GG.Snow && GG.Snow.season()); },
    /* dusk and night, as owls are */
    dark: function () { var ph = GG.Time.phase(); return ph === 'evening' || ph === 'night'; },
    /* a game night runs from one evening to the next morning */
    night: function () { return GG.Time.minutes < 12 * 60 ? GG.Time.day - 1 : GG.Time.day; },
    on: function () { return this.season() && this.dark(); },
    heardTonight: function () { return this.data().day === this.night(); },
    /* the pines nearest the house are the edge of the woods; the owls pick
       one of them each night */
    tree: function () {
      if (!this._cand) {
        var W = GG.World, H = W && W.HOUSE;
        if (!H) return null;
        this._cand = (W.props || []).filter(function (p) { return p.type === 'pine'; })
          .sort(function (a, b) { return Math.hypot(a.x - H.x, a.y - H.y) - Math.hypot(b.x - H.x, b.y - H.y); })
          .slice(0, 16);
      }
      if (!this._cand.length) return null;
      return this._cand[Math.floor(GG.hash2(this.night(), 17, 7301) * this._cand.length) % this._cand.length];
    },
    perches: function (T) {
      return [{ x: T.x - T.r * 0.42, y: T.y - T.r * 0.9, left: false }, { x: T.x + T.r * 0.36, y: T.y - T.r * 1.38, left: true }];
    },
    near: function (P) {
      if (!this.on() || this.heardTonight()) return null;
      var T = this.tree();
      if (!T) return null;
      if (this.listening) return T;
      var dx = P.x - T.x, dy = P.y - T.y;
      return dx * dx + dy * dy < REACH * REACH ? T : null;
    },
    labelOf: function () { return this.listening ? ['\u2014', 'keep still'] : ['LISTEN', 'for owls']; },
    promptOf: function () { return this.listening ? 'Keep very still and listen\u2026' : 'Tap, then keep very still and listen'; },
    act: function () {
      GG.Input.clearTarget();
      if (this.listening) return;
      this.listening = { t: 0, played: false };
      GG.UI.toast('You keep very still and listen\u2026', 2600);
    },
    update: function (dt) {
      if (!GG.World) return;
      var P = GG.Player;
      if (this.listening) {
        var L = this.listening;
        L.t += dt;
        if (L.t < STILL && P.speed > 25) {
          this.listening = null;
          GG.UI.toast('The owls have gone quiet. Owls are easier to hear if you keep very still.', 3600);
          return;
        }
        if (L.t >= STILL && !L.played) {
          L.played = true;
          if (GG.Sfx.hoot) { GG.Sfx.hoot(true, 0); GG.Sfx.hoot(false, 2.1); }
          var D = this.data();
          D.day = this.night();
          this.shown = 0;
          GG.Save.save();
        }
        if (L.t >= STILL + 4.2) { this.listening = null; this.found(); }
      }
      if (this.heardTonight() && this.on()) this.shown += dt;
      if (!this.on()) return;
      /* the owls calling in the distance: louder the closer she is */
      var T = this.tree();
      if (!T || this.heardTonight() || this.listening) return;
      var d = Math.hypot(P.x - T.x, P.y - T.y);
      if (d > HEAR) return;
      this.hint();
      this._hootT -= dt;
      if (this._hootT > 0) return;
      this._hootT = 9 + Math.random() * 6;
      if (GG.Sfx.hoot && !GG.UI.anyOpen()) GG.Sfx.hoot(Math.random() < 0.5, 0, GG.clamp(1.15 - d / HEAR, 0.2, 1));
    },
    hint: function () {
      var D = this.data();
      if (D.hinted || GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      D.hinted = true;
      GG.Save.save();
      GG.UI.toast('Listen! It is the hooting season. A pair of great horned owls is calling from a pine at the edge of the woods. Follow the hoots, and when you find their tree, stand still and listen.', 7000);
    },
    found: function () {
      var D = this.data();
      D.heard++;
      var pay = 0;
      if (D.heard === 1) pay = FIRST_PAY;
      else if (D.paidDay !== D.day) pay = PAY;
      if (pay) { D.paidDay = D.day; GG.Save.data.sparkles += pay; }
      GG.Save.save();
      if (pay && GG.Sfx.coin) GG.Sfx.coin();
      this.open(pay);
    },

    /* ---- the card ---- */
    open: function (pay) {
      var $ = GG.$, D = this.data();
      $('ow-say').textContent = 'You found them! A pair of great horned owls, calling to each other from their pine. The female hooted first, and the male answered lower.' + (pay ? ' \u2726 +' + pay : '');
      var ul = $('ow-facts');
      if (ul && !ul.children.length) FACTS.forEach(function (f) { var li = document.createElement('li'); li.textContent = f; ul.appendChild(li); });
      $('ow-count').textContent = 'Nights you have heard the owls: ' + D.heard + '.';
      this.drawStage($('ow-stage'));
      GG.UI.open('screen-owl');
    },
    drawStage: function (cv) {
      if (!cv || !cv.getContext) return;
      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      g.setTransform(1, 0, 0, 1, 0, 0);
      var gr = g.createLinearGradient(0, 0, 0, H);
      gr.addColorStop(0, '#0e1730'); gr.addColorStop(1, '#2a3b5c');
      rect(g, gr, 0, 0, W, H);
      /* stars and a moon */
      g.fillStyle = '#ffffff';
      for (var i = 0; i < 40; i++) { var a = GG.hash2(i, 1, 7311), b = GG.hash2(i, 2, 7312); g.globalAlpha = 0.4 + GG.hash2(i, 3, 7313) * 0.6; g.fillRect(a * W, b * H * 0.7, 2, 2); }
      g.globalAlpha = 1;
      g.fillStyle = '#f4eecf'; g.beginPath(); g.arc(W * 0.82, H * 0.22, 30, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#0e1730'; g.beginPath(); g.arc(W * 0.82 + 12, H * 0.22 - 6, 27, 0, Math.PI * 2); g.fill();
      /* the pine's branch */
      g.fillStyle = '#1d3a2c';
      pen(g, 0, H * 0.66); g.quadraticCurveTo(W * 0.5, H * 0.6, W, H * 0.7); g.lineTo(W, H); g.lineTo(0, H); shut(g);
      g.strokeStyle = '#4a3423'; g.lineWidth = 12; g.lineCap = 'round';
      pen(g, -10, H * 0.72); g.quadraticCurveTo(W * 0.45, H * 0.64, W * 0.9, H * 0.74); g.stroke();
      /* the pair: the bigger female and the smaller male */
      if (GG.AnimalArt) {
        GG.AnimalArt.draw(g, OWL, W * 0.33, H * 0.68, 2.4 / OWL.size * 1.05, false, 0, 0, null);
        GG.AnimalArt.draw(g, OWL, W * 0.6, H * 0.68, 2.4 / OWL.size * 0.9, true, 0, 0, null);
      }
    },

    /* ---- the owls on their pine, for the rest of the night. They are
       drawn after everything else, so a crown in front never hides them. */
    draw: function (c, cam, t) {
      if (!this.on() || !this.heardTonight() || !GG.AnimalArt) return;
      var T = this.tree();
      if (!T || T.x < cam.x - 120 || T.x > cam.x + GG.view.w + 120 || T.y < cam.y - 60 || T.y > cam.y + GG.view.h + 240) return;
      var k = GG.clamp(this.shown / 1.2, 0, 1), ps = this.perches(T);
      for (var i = 0; i < ps.length; i++) {
        var q = ps[i], ox = (q.left ? 1 : -1) * 90 * (1 - k), oy = -70 * (1 - k);
        GG.AnimalArt.draw(c, OWL, q.x - cam.x + ox, q.y - cam.y + oy, i ? 0.92 : 1.05, q.left, t, 0, null);
      }
    },
    init: function () {}
  };
})(window.GG = window.GG || {});
