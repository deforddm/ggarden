/* Guin's Garden - v1.48: Water for winter birds.

   When it is cold enough for the snow to lie, the bird bath in Bird Town
   freezes over every night. Standing by it, the big button says REFILL:
   she lifts out the ice, pours in fresh water and puts in some dark stones
   and a stick, so the birds have somewhere to stand and drink without
   climbing in. Then, while she is nearby, the birds come down to drink -
   juncos, chickadees, nuthatches and goldfinches in their plain winter
   brown. The first morning a card tells her why it helps.

   Sources:
   - The Nature Conservancy, Cool Green Science, "Should You Provide Water
     for Birds in Winter?" (Lauren D. Pharr, 31 Jan 2022, updated 19 Nov
     2025): "If water is frozen, it will cost birds a lot of body heat to
     melt"; "Birds can also get water from dripping icicles"; when birds
     find unfrozen water they "will gather in large groups and drink";
     "bathing for birds in the winter can be dangerous"; "When birds bathe
     in a heated birdbath on a frigid day, their feathers may get iced up";
     being able to let birds "safely drink, and not bathe, is key"; the
     National Wildlife Federation suggests "some dark stones (this helps to
     absorb heat) at the bottom and some sticks on top to encourage
     perching"; "avoid adding things like glycerin, which acts as
     antifreeze, to the water".
   - National Wildlife Federation blog, "Don't Forget Water for Birds in
     Winter" (Laura Tangley, 3 Dec 2014, updated 31 Jan 2019): "it costs
     birds precious calories and body heat to melt frozen water"; "Place
     baths in a sunny area to make them more visible to birds and to help
     keep the water liquid"; "replace frozen baths with fresh ones each
     morning"; "Glycerin solutions also may mat birds feathers, decreasing
     insulation at a time when the animals need it most"; "Even during
     winter, birdbaths (as well as feeders) should be cleaned regularly".
   - Cornell Lab of Ornithology, All About Birds, "Attract Birds With
     Birdbaths": "The water should be no deeper than 1 inch (2.5 cm) at the
     edges", "sloping to a maximum of 2 inches (5 cm) deep in the middle";
     "keeping a birdbath ice-free in winter is not critical", birds "can
     usually get what they need from snow or dripping icicles"; "Never add
     antifreeze to a birdbath - it is poisonous to all animals, including
     birds"; "change the water every day or two".
   - The game's own American goldfinch fact: in winter the bright yellow
     male "turns plain streaky brown with blackish wings", so the goldfinch
     at the bath is drawn in its winter colours.

   v1.405.1: after the ice shapes board, on about one frozen morning in
   four an ice spike stands up out of the ice, like an icicle upside down,
   and the first time she comes close to one a card tells her how it grew
   (Wikipedia, Ice spike: spikes tend to form in containers such as bird
   baths; the surface freezes over except for a small hole, the freezing
   water below pushes the rest up through it, its edge freezes while its
   middle stays liquid, and layer on layer a tube of ice grows upwards;
   they have been reported as a rare natural phenomenon for decades).
   Sparkles: 4 the first morning, 1 each new morning after, 1 for each
   kind of bird she first sees drinking there, and 1 for her first ice
   spike.
   Saved: Save.data.bath = { mornings, filled: { key: day }, seen: { id },
   paidDay, hinted, spikeSeen (the day she first saw an ice spike) } (a new
   save has none until the first refill). */
(function (GG) {
  'use strict';
  /* v1.156.1: drawing helpers shared from util.js (GG.dr) */
  var pen = GG.dr.pen, rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var COLD = 0.3;              // snow this deep, and the water freezes overnight
  var REACH = 62, HINT = 360, WATCH = 430, SPIKE_SEE = 150;
  var FIRST_PAY = 4, PAY = 1, BIRD_PAY = 1;
  var CW = 600, CH = 300;
  var KINDS = [
    { id: 'dark_eyed_junco', w: 0.36 },
    { id: 'chickadee', w: 0.3 },
    { id: 'american_goldfinch', w: 0.2, winter: true },
    { id: 'red_breasted_nuthatch', w: 0.14 }
  ];
  var FACTS = [
    'When the water freezes, a bird has to melt snow or ice to get a drink, and that costs it body heat. Fresh water saves it that warmth.',
    'Birds can manage without a bird bath, by eating snow or catching drips from icicles. Fresh water is a help to them, not a must.',
    'On a very cold day, bathing is dangerous for birds, because their wet feathers can ice up. Stones and a stick in the bath let them stand and drink without climbing in.',
    'Never put antifreeze in a bird bath. It is poisonous to all animals, birds too. Glycerin is no good either: it can mat their feathers, so they keep less warm.',
    'Dark stones in a bird bath soak up the sun\u2019s warmth, and a bath in a sunny spot stays unfrozen for longer.',
    'A good bird bath is shallow: no deeper than 2.5 cm at the edges and 5 cm in the middle. Give it fresh water every day or two, and keep it clean, even in winter.',
    'When birds find open water in winter, they may gather in big groups to drink.'
  ];
  var WINTER_GOLDFINCH = null;
  function def(id) {
    var A = GG.ANIMAL_BY_ID ? GG.ANIMAL_BY_ID[id] : null;
    if (!A) return null;
    if (id !== 'american_goldfinch') return A;
    /* in winter the goldfinch is plain brown, with blackish wings */
    if (!WINTER_GOLDFINCH) {
      var art = {}, k;
      for (k in A.art) art[k] = A.art[k];
      art.body = '#a79a6a'; art.body2 = '#978a5c'; art.head = '#a79a6a'; art.face = '#b3a675';
      art.bib = '#b3a675'; art.cap = '#9a8d5f'; art.belly = '#d9d1aa'; art.nose = '#c9a46a';
      art.wing = '#24211c'; art.tail = '#24211c';
      WINTER_GOLDFINCH = {};
      for (k in A) WINTER_GOLDFINCH[k] = A[k];
      WINTER_GOLDFINCH.art = art;
    }
    return WINTER_GOLDFINCH;
  }
  function keyOf(p) { return Math.round(p.x) + ',' + Math.round(p.y); }

  var WB = GG.WinterBath = {
    visits: [], _spawn: 2, _hintT: 0, _baths: null, _card: false,
    data: function () {
      var d = GG.Save.data;
      if (!d.bath || typeof d.bath !== 'object') d.bath = {};
      var b = d.bath;
      if (!(b.mornings >= 0)) b.mornings = 0;
      if (!b.filled || typeof b.filled !== 'object') b.filled = {};
      if (!b.seen || typeof b.seen !== 'object') b.seen = {};
      return b;
    },
    cold: function () { return !!(GG.Snow && GG.Snow.season() && GG.Snow.level >= COLD); },
    baths: function () {
      if (!this._baths) this._baths = (GG.World && GG.World.props || []).filter(function (q) { return q.type === 'birdBath'; });
      return this._baths;
    },
    filledToday: function (p) {
      var b = GG.Save.data.bath;
      return !!(b && b.filled && b.filled[keyOf(p)] === GG.Time.day);
    },
    frozen: function (p) { return this.cold() && !this.filledToday(p); },
    /* v1.405.1: on about one frozen morning in four, an ice spike stands up
       out of the ice: where it stands (u, across the ice from -1 to 1), how
       tall it is (as a share of the bath's size) and how far it leans. The
       same all day, and different from day to day */
    spikeOf: function (p) {
      if (!p || !this.frozen(p)) return null;
      var s = GG.Time.day + ':' + keyOf(p), h = 2166136261, i;
      for (i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0;
      h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; h = (h ^ (h >>> 13)) >>> 0;
      if (h % 4) return null;
      return { u: ((h >>> 4) % 101) / 100 * 0.7 - 0.35, tall: 0.55 + ((h >>> 11) % 101) / 100 * 0.3, lean: ((h >>> 18) % 101) / 100 * 0.16 - 0.08 };
    },
    near: function (P) {
      if (!this.cold()) return null;
      var L = this.baths(), best = null, bd = REACH * REACH;
      for (var i = 0; i < L.length; i++) {
        var p = L[i], dx = P.x - p.x, dy = (P.y - p.y) * 1.2;
        var d = dx * dx + dy * dy;
        if (d < bd && this.frozen(p)) { bd = d; best = p; }
      }
      return best;
    },
    labelOf: function () { return ['REFILL', 'fresh water']; },
    promptOf: function () { return 'Tap to give the birds fresh water'; },
    act: function (p) {
      GG.Input.clearTarget();
      if (!p || !this.frozen(p)) return;
      var D = this.data(), today = GG.Time.day, first = D.mornings === 0;
      /* tidy the old days away: only today's refills matter */
      for (var k in D.filled) if (D.filled[k] !== today) delete D.filled[k];
      D.filled[keyOf(p)] = today;
      D.mornings++;
      var pay = 0;
      if (first) pay = FIRST_PAY;
      else if (D.paidDay !== today) pay = PAY;
      D.paidDay = today;
      if (pay) GG.Save.data.sparkles += pay;
      GG.Save.save();
      if (GG.Sfx.plop) GG.Sfx.plop();
      if (GG.Sfx.water) GG.Sfx.water();
      if (pay && GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      this._spawn = 2.5;
      if (first) this.open(pay);
      else GG.UI.toast('You lift out the ice, pour in fresh water, and put back the dark stones and the stick. Now the birds can drink.' + (pay ? ' \u2726 +' + pay : ''), 4200);
    },
    update: function (dt) {
      if (!GG.World) return;
      var P = GG.Player, i;
      /* the birds at the bath */
      for (i = this.visits.length - 1; i >= 0; i--) {
        var v = this.visits[i];
        v.t += dt;
        if (!v.told && v.t > 0.6) { v.told = true; this.arrived(v); }
        if (v.t > v.dur + 0.7) this.visits.splice(i, 1);
      }
      if (!this.cold()) { this.visits.length = 0; return; }
      var L = this.baths(), open = null, frozenNear = null;
      for (i = 0; i < L.length; i++) {
        var p = L[i], d = Math.hypot(P.x - p.x, P.y - p.y);
        if (this.filledToday(p)) { if (d < WATCH) open = p; }
        else if (d < HINT) frozenNear = p;
      }
      if (frozenNear) this.hint();
      /* v1.405.1: the first time she comes close to an ice spike */
      for (i = 0; i < L.length; i++) if (this.spikeOf(L[i]) && Math.hypot(P.x - L[i].x, P.y - L[i].y) < SPIKE_SEE) { this.spikeHint(); break; }
      if (!open) return;
      var ph = GG.Time.phase ? GG.Time.phase() : 'day';
      if (ph === 'night') return;   // birds drink by day
      this._spawn -= dt;
      if (this._spawn > 0 || this.visits.length >= 2) return;
      this._spawn = 5 + Math.random() * 5;
      var used = {};
      this.visits.forEach(function (q) { used[q.spot] = 1; });
      var spot = -1;
      for (var s = 0; s < 4; s++) { var c = (Math.floor(Math.random() * 4) + s) % 4; if (!used[c]) { spot = c; break; } }
      if (spot < 0) return;
      var r = Math.random(), id = KINDS[0].id;
      for (var k = 0, acc = 0; k < KINDS.length; k++) { acc += KINDS[k].w; if (r < acc) { id = KINDS[k].id; break; } }
      this.visits.push({ id: id, bath: open, spot: spot, t: 0, dur: 4 + Math.random() * 3, left: spot === 1 ? true : (spot === 0 ? false : Math.random() < 0.5), told: false, sip: Math.random() * 2 });
    },
    arrived: function (v) {
      var D = this.data();
      if (D.seen[v.id]) return;
      D.seen[v.id] = 1;
      GG.Save.data.sparkles += BIRD_PAY;
      GG.Save.save();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      var A = def(v.id), name = (A ? A.name : 'bird').toLowerCase().replace(/^american/, 'American');
      var winter = v.id === 'american_goldfinch' ? ' In winter it is plain brown, not bright yellow.' : '';
      if (!GG.UI.anyOpen()) GG.UI.toast((/^[aeiou]/i.test(name) ? 'An ' : 'A ') + name + ' came to drink!' + winter + ' \u2726 +' + BIRD_PAY, 3800);
      if (GG.Sfx.ding) GG.Sfx.ding(0.6);
    },
    spikeHint: function () {
      var D = this.data();
      if (D.spikeSeen || GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      D.spikeSeen = GG.Time.day;
      GG.Save.data.sparkles += 1;
      GG.Save.save();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.UI.toast('An ice spike! As the water in the bird bath froze, it pushed water up through a little hole in the ice. The water froze round the hole\u2019s edge, and layer by layer a tube of ice grew upwards. Ice spikes are rare. \u2726 +1', 8000);
      if (GG.Sfx.ding) GG.Sfx.ding(0.7);
    },
    hint: function () {
      var D = this.data();
      if (D.hinted || D.mornings > 0 || GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      D.hinted = true;
      GG.Save.save();
      GG.UI.toast('The bird bath has frozen solid in the night. Birds have to melt snow or ice to drink, and that costs them body heat. Stand by the bath and give them fresh water!', 7000);
    },

    /* ---- drawn with the bath itself, so it sits in the right place ---- */
    decorate: function (c, x, y, r, t, p) {
      if (!p || !this.cold()) return;
      if (this.frozen(p)) {
        this.drawIce(c, x, y - r * 0.895, r * 0.72, r * 0.225);
        var S = this.spikeOf(p);   // v1.405.1
        if (S) this.drawSpike(c, x + S.u * r * 0.72, y - r * 0.9, r, S);
        return;
      }
      this.drawStones(c, x, y, r);
      /* the ice she lifted out, lying in the snow beside the bath */
      c.fillStyle = 'rgba(214,234,246,0.92)';
      c.beginPath(); c.ellipse(x + r * 1.15, y + r * 0.12, r * 0.46, r * 0.15, -0.12, 0, Math.PI * 2); c.fill();
      nib(c, 'rgba(150,182,206,0.9)', 0.8);
      pen(c, x + r * 0.86, y + r * 0.1); c.lineTo(x + r * 1.1, y + r * 0.16); c.lineTo(x + r * 1.3, y + r * 0.06); c.stroke();
      /* and the birds */
      for (var i = 0; i < this.visits.length; i++) {
        var v = this.visits[i];
        if (v.bath === p) this.drawBird(c, v, x, y, r, t);
      }
    },
    drawIce: function (c, cx, cy, rx, ry) {
      c.fillStyle = '#dcebf5';
      c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.7)';
      c.beginPath(); c.ellipse(cx - rx * 0.3, cy - ry * 0.3, rx * 0.45, ry * 0.38, -0.1, 0, Math.PI * 2); c.fill();
      nib(c, 'rgba(140,175,200,0.85)', 0.7);
      pen(c, cx - rx * 0.7, cy + ry * 0.2); c.lineTo(cx - rx * 0.2, cy - ry * 0.05); c.lineTo(cx + rx * 0.25, cy + ry * 0.35);
      c.moveTo(cx - rx * 0.2, cy - ry * 0.05); c.lineTo(cx + rx * 0.1, cy - ry * 0.6);
      c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.95)';
      c.beginPath(); c.ellipse(cx + rx * 0.45, cy - ry * 0.15, rx * 0.2, ry * 0.3, 0, 0, Math.PI * 2); c.fill();
    },
    /* v1.405.1: an ice spike standing up out of the ice, at (x,y), like an
       icicle upside down: a little rim of ice round the hole it grew from,
       then a tube of ice narrowing to its tip */
    drawSpike: function (c, x, y, r, S) {
      var h = r * S.tall, w = Math.max(2, r * 0.13), tx = x + S.lean * h;
      c.fillStyle = 'rgba(160,196,220,0.9)';
      c.beginPath(); c.ellipse(x, y + 0.5, w * 0.85, w * 0.32, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#c4e0f2';
      c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(tx - w * 0.1, y - h); c.lineTo(tx + w * 0.1, y - h); c.lineTo(x + w / 2, y); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.95)';
      c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(tx - w * 0.1, y - h); c.lineTo(tx, y - h); c.lineTo(x - w * 0.08, y); c.closePath(); c.fill();
      c.fillStyle = '#9cc6e2';
      c.beginPath(); c.ellipse(tx, y - h, w * 0.12, w * 0.06, 0, 0, Math.PI * 2); c.fill();
    },
    drawStones: function (c, x, y, r) {
      c.fillStyle = '#4b4641';
      var S = [[-0.38, -0.86, 0.14], [0.05, -0.95, 0.11], [0.4, -0.88, 0.13]];
      for (var i = 0; i < S.length; i++) { c.beginPath(); c.ellipse(x + S[i][0] * r, y + S[i][1] * r, S[i][2] * r, S[i][2] * r * 0.55, 0, 0, Math.PI * 2); c.fill(); }
      c.fillStyle = 'rgba(255,255,255,0.22)';
      for (i = 0; i < S.length; i++) { c.beginPath(); c.ellipse(x + (S[i][0] - 0.04) * r, y + (S[i][1] - 0.03) * r, S[i][2] * r * 0.45, S[i][2] * r * 0.22, 0, 0, Math.PI * 2); c.fill(); }
      /* the stick, across the water */
      nib(c, '#6b4a2c', Math.max(1.4, r * 0.07)); c.lineCap = 'round';
      sline(c, x - r * 0.62, y - r * 0.99, x + r * 0.58, y - r * 0.8);
    },
    /* the four places a bird stands: the left and right of the rim, the
       back of the rim, and the stick */
    spotOf: function (i, x, y, r) {
      if (i === 0) return [x - r * 0.84, y - r * 0.9];
      if (i === 1) return [x + r * 0.84, y - r * 0.9];
      if (i === 2) return [x + r * 0.22, y - r * 1.15];
      return [x - r * 0.12, y - r * 0.9];
    },
    drawBird: function (c, v, x, y, r, t) {
      var A = def(v.id);
      if (!A || !GG.AnimalArt) return;
      var s = this.spotOf(v.spot, x, y, r);
      var k = v.t < 0.6 ? v.t / 0.6 : (v.t > v.dur ? 1 - (v.t - v.dur) / 0.7 : 1);
      k = GG.clamp(k, 0, 1);
      var ox = (v.left ? 1 : -1) * 60 * (1 - k), oy = -55 * (1 - k);
      var flying = k < 1;
      /* a sip now and then: the bird tips forward to the water */
      var sip = !flying && ((v.t + v.sip) % 1.6) < 0.45;
      if (sip) {
        c.save();
        c.translate(s[0] + ox, s[1] + oy);
        c.rotate((v.left ? -1 : 1) * 0.42);
        GG.AnimalArt.draw(c, A, 0, 0, 1.8, v.left, t, 0);
        c.restore();
      } else {
        GG.AnimalArt.draw(c, A, s[0] + ox, s[1] + oy, 1.8, v.left, t, flying ? 1 : 0);
      }
    },

    /* ---- the card ---- */
    open: function (pay) {
      var $ = GG.$, D = this.data();
      $('wb-say').textContent = 'You lifted out the ice, poured in fresh water, and put in some dark stones and a stick for the birds to stand on. Now they can drink without climbing in.' + (pay ? ' \u2726 +' + pay : '');
      var ul = $('wb-facts');
      if (ul && !ul.children.length) FACTS.forEach(function (f) { var li = document.createElement('li'); li.textContent = f; ul.appendChild(li); });
      $('wb-count').textContent = 'Mornings you have given the birds fresh water: ' + D.mornings + '.';
      this.drawCard($('wb-stage'));
      GG.UI.open('screen-bath');
    },
    drawCard: function (cv) {
      if (!cv || !cv.getContext) return;
      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      g.setTransform(W / CW, 0, 0, H / CH, 0, 0);
      var gr = g.createLinearGradient(0, 0, 0, CH);
      gr.addColorStop(0, '#cfe3f3'); gr.addColorStop(0.62, '#eef5fb'); gr.addColorStop(1, '#ffffff');
      rect(g, gr, 0, 0, CW, CH);
      /* snowy shrubs at the back */
      g.fillStyle = '#7d9a7a';
      [[70, 150, 46], [150, 140, 38], [470, 146, 44], [545, 152, 40]].forEach(function (b) { g.beginPath(); g.arc(b[0], b[1], b[2], Math.PI, 0); g.fill(); });
      g.fillStyle = '#ffffff';
      [[70, 118, 34], [150, 112, 28], [470, 116, 32], [545, 124, 28]].forEach(function (b) { g.beginPath(); g.ellipse(b[0], b[1], b[2], b[2] * 0.42, 0, 0, Math.PI * 2); g.fill(); });
      rect(g, '#ffffff', 0, 150, CW, CH - 150);
      /* the bath, big, with its stones, the old ice and two birds */
      var x = CW / 2, y = 268, r = 120, P = GG.Props;
      var paint = P && P.birdBath && (P.birdBath._plain || P.birdBath);
      if (paint) paint(g, x, y, r, 0, 0.3);
      this.drawStones(g, x, y, r);
      g.fillStyle = 'rgba(214,234,246,0.95)';
      g.beginPath(); g.ellipse(x + r * 1.45, y + 6, r * 0.42, r * 0.13, -0.12, 0, Math.PI * 2); g.fill();
      if (GG.AnimalArt) {
        var J = def('dark_eyed_junco'), C = def('chickadee');
        if (J) GG.AnimalArt.draw(g, J, x - r * 0.8, y - r * 0.9, 2.2 / (J.size || 1) * 0.95, false, 0, 0, null);
        if (C) {
          g.save(); g.translate(x + r * 0.8, y - r * 0.9); g.rotate(-0.42);
          GG.AnimalArt.draw(g, C, 0, 0, 2.2 / (C.size || 1) * 0.95, true, 0, 0, null);
          g.restore();
        }
      }
    },
    init: function () {
      /* the bath draws its winter look right after itself */
      var P = GG.Props;
      if (P && P.birdBath && !P.birdBath._plain) {
        var plain = P.birdBath;
        P.birdBath = function (c, x, y, r, t, seed, col, p) {
          plain(c, x, y, r, t, seed, col, p);
          WB.decorate(c, x, y, r, t, p);
        };
        P.birdBath._plain = plain;
      }
    }
  };
})(window.GG = window.GG || {});
