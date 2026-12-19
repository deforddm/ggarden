/* Guin's Garden - v1.60: owl pellets.

   In winter, by day, under the pine where the great horned owls were
   calling the night before (owlprowl.js), lie a couple of owl pellets.
   Once each real day she can pick one apart on a tray, made big: she taps
   the grey fur away bit by bit until the little bones show, counts the
   skulls to find how many animals the owl ate, and then says whose each
   skull was - a mouse or a vole, a shrew, or a small bird - from its teeth
   and its shape. The card always says how to handle a real one safely.

   What is true here, and where it was checked (December 2026):
   - Audubon, "What Is an Owl Pellet? (It's Not What You Think)": "a mass of
     bone, fur, and feathers that the owl could not digest and instead
     expelled from its mouth"; "They are regurgitated, not defecated";
     "owls simply swallow their prey whole, bones and all"; owls have no
     teeth; "Think of the gizzard as a trash compactor"; "Around 6 to 10
     hours after the owl consumed its prey" it coughs the pellet up through
     its beak; "Owls generally cast one or two pellets per day"; "a skull
     with rows of red-tipped, triangle-shaped teeth belonged to a shrew";
     hawks, herons and even swallows make pellets too
   - Missouri Department of Conservation, "The Polite Term is Pellets":
     great horned owl pellets "are about 2 to 4 inches long and 1 to 2 1/2
     inches in diameter"; they "can be found under owl roosts"
   - International Owl Center, "Owl Pellets": "Counting skulls or, jaw
     bones, or leg bones can tell you how many different animals were in
     the pellet"; gloves recommended; wash hands thoroughly with soap and
     water; "handling all pellets as if they have not been sterilized";
     pellets found outside "should be wrapped in foil and baked in an oven
     to kill bacteria"; "Great Horned Owls and Eastern Screech-Owls eat
     almost anything that moves"
   - Barn Owl Trust, "Pellet Analysis" booklet: small mammals are told
     apart by their teeth and the shape of their skulls; incisor teeth for
     cutting and biting, cheek teeth for grinding; shrews have "Tiny, sharp
     teeth with red tips" and a "Long, narrow skull with pointed tip"
   - Cornell Lab, All About Birds, great horned owl: "They eat mostly
     mammals and birds"

   Saved as Save.data.pellets, which an older save does not have yet:
     { n, k, kinds: { rodent, shrew, bird }, hinted } */
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2;
  var REACH = 46, HINT = 420, FIRST_PAY = 2, PAY = 1;
  var CW = 600, CH = 380, PX = 300, PY = 196, PRX = 250, PRY = 138;
  var BONE = '#f2ebd8', EDGE = '#b5a684';
  var KINDS = {
    rodent: { name: 'Mouse or vole', say: 'Two big front teeth for cutting and biting, and grinding teeth further back: this was a mouse or a vole.' },
    shrew: { name: 'Shrew', say: 'A long, narrow, pointed skull with rows of tiny, sharp, red-tipped teeth: this was a shrew.' },
    bird: { name: 'Small bird', say: 'A skull with a beak: this was a small bird. Great horned owls eat birds as well as mammals.' }
  };
  var ORDER = ['rodent', 'shrew', 'bird'];

  GG.PELLET_FACTS = [
    'An owl pellet is not poo. It is the parts of the owl\u2019s food that it could not digest, like bones, fur and feathers, squeezed into a ball and coughed back up through its beak.',
    'Owls have no teeth, so they swallow their food whole, bones and all.',
    'A part of the owl\u2019s stomach called the gizzard squashes the leftovers into a pellet, like a rubbish compactor. About 6 to 10 hours after eating, the owl coughs it up.',
    'Owls usually cough up one or two pellets a day. A great horned owl\u2019s pellet is about 2 to 4 inches long, and you find them under the trees where owls rest.',
    'Count the skulls, or the jaw bones, to find out how many animals are in a pellet.',
    'Owls are not the only ones: hawks, herons and even swallows cough up pellets too.'
  ];
  GG.PELLET_SAFE = 'In real life, never touch an owl pellet you find outside without a grown-up. Wear gloves, and wash your hands well with soap and water afterwards. A pellet found outside should be wrapped in foil and baked first, to kill the germs.';

  /* low plants that would hide the pellets if they stood just in front */
  var LOW = {};
  ['grassTuft', 'flower', 'bunchgrass', 'cottonGrass', 'swordFern', 'bracken', 'woodSorrel', 'mushroom', 'bush', 'wildBush', 'berryBush',
    'heather', 'labradorTea', 'sagebrush', 'rabbitbrush', 'reed', 'bulrush', 'cattail', 'devilsClub', 'pickFlower', 'pasque', 'dryas',
    'mossCampion', 'arcticWillow', 'wildBerry', 'palmGrass', 'vineMaple'].forEach(function (t) { LOW[t] = 1; });
  function today() { return GG.Sun && GG.Sun.dayKey ? GG.Sun.dayKey() : new Date().toDateString(); }
  function keyNum(k) {
    var h = 0;
    for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) | 0;
    return h;
  }

  var PL = GG.Pellets = {
    v: null, open_: false, _hintT: 0, _entry: { y: 0, pellets: true }, _bound: false, _spotKey: null, _spot: null,

    data: function () {
      var d = GG.Save.data;
      if (!d.pellets || typeof d.pellets !== 'object') d.pellets = {};
      var s = d.pellets;
      if (!(s.n >= 0)) s.n = 0;
      if (!s.kinds || typeof s.kinds !== 'object') s.kinds = {};
      return s;
    },
    peek: function () { var s = GG.Save.data.pellets; return s && typeof s === 'object' ? s : null; },
    doneToday: function () { var D = this.peek(); return !!(D && D.k === today()); },

    /* ---------- where they lie ---------- */
    /* under last night's pine, in winter, by day */
    showing: function () {
      var O = GG.OwlProwl;
      return !!(O && O.season() && !O.dark() && GG.World && GG.World.props);
    },
    spot: function () {
      var O = GG.OwlProwl, W = GG.World;
      if (!O || !W) return null;
      O.tree();
      var C = O._cand;
      if (!C || !C.length) return null;
      var night = GG.Time.day - 1, k = night + ':' + C.length;
      if (this._spotKey === k) return this._spot;
      var T = C[Math.floor(GG.hash2(night, 17, 7301) * C.length) % C.length];
      var tries = [[-T.r * 0.42, 12], [T.r * 0.36, 12], [0, 24], [-T.r * 0.2, 18], [T.r * 0.2, 18], [-T.r * 0.62, 8], [T.r * 0.58, 8], [0, 34], [-T.r * 0.9, 10], [T.r * 0.9, 10]], s = null, first = null;
      /* the low plants that stand near each place, so that grass does not hide them */
      var props = W.props, near = [], i, j;
      for (i = 0; i < props.length; i++) {
        var q = props[i];
        if (q.y > T.y - 10 && q.y < T.y + 70 && q.x > T.x - T.r - 40 && q.x < T.x + T.r + 40) near.push(q);
      }
      for (i = 0; i < tries.length && !s; i++) {
        var x = Math.round(T.x + tries[i][0]), y = Math.round(T.y + tries[i][1]);
        if (W.blocked(x, y, 6) || W.isWater(x, y) || W.blocked(x, y + 22, 8)) continue;
        var c = { x: x, y: y, t: T }, hid = false;
        for (j = 0; j < near.length && !hid; j++) {
          var p = near[j];
          if (LOW[p.type] && Math.abs(p.x - x) < 24 && p.y > y - 2 && p.y < y + 20) hid = true;
        }
        if (!first) first = c;
        if (!hid) s = c;
      }
      if (!s) s = first;
      this._spotKey = k; this._spot = s;
      return s;
    },
    live: function () {
      if (!this.showing() || this.doneToday()) return null;
      return this.spot();
    },
    near: function (P) {
      var s = this.live();
      if (!s) return null;
      var dx = P.x - s.x, dy = (P.y - (s.y + 8)) * 1.2;
      return dx * dx + dy * dy < REACH * REACH ? s : null;
    },
    at: function (x, y) {
      var s = this.live();
      return s && x > s.x - 24 && x < s.x + 24 && y > s.y - 16 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.spot(); return { x: s.x, y: s.y + 22 }; },
    labelOf: function () { return ['LOOK', 'owl pellets']; },
    promptOf: function () { return 'Tap to pick apart an owl pellet and see what the owl ate'; },
    act: function () {
      GG.Input.clearTarget();
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      var D = this.peek();
      if (D && (D.hinted || D.n > 0)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.live(), P = GG.Player;
      if (!s || !P || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('Under the pine where the owls were calling last night there are owl pellets. Go and pick one apart to see what the owl ate!', 6500);
    },

    /* ---------- in the world ---------- */
    collect: function (list, cam) {
      var s = this.live();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 30 || s.x > cam.x + vw + 30 || s.y < cam.y - 20 || s.y > cam.y + vh + 30) return;
      this._entry.y = s.y;
      list.push(this._entry);
    },
    drawEntry: function (c, d, cam) {
      var s = this.live();
      if (!s) return;
      var x = s.x - cam.x, y = s.y - cam.y;
      /* a bed of fallen pine needles under the owls' tree */
      c.fillStyle = 'rgba(122,88,50,0.5)';
      c.beginPath(); c.ellipse(x + 1, y + 2, 20, 6.5, 0, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(150,108,60,0.85)'; c.lineWidth = 0.8;
      c.beginPath();
      for (var i = 0; i < 9; i++) { var nx = x - 16 + i * 4, ny = y + ((i * 5) % 7) - 2; c.moveTo(nx, ny); c.lineTo(nx + 4 - (i % 3) * 3, ny + 2.5); }
      c.stroke();
      this.mini(c, x - 6, y - 1, 0.3);
      this.mini(c, x + 7, y + 2, -0.5);
    },
    /* one small pellet on the ground */
    mini: function (c, x, y, a) {
      c.save(); c.translate(x, y); c.rotate(a);
      c.fillStyle = '#5f584e';
      c.beginPath(); c.ellipse(0, 0, 7.5, 4.4, 0, 0, TAU); c.fill();
      c.fillStyle = '#8f877a';
      c.beginPath(); c.ellipse(-1.6, -1.1, 4.6, 2.1, 0, 0, TAU); c.fill();
      c.fillStyle = BONE;
      c.fillRect(2, -0.8, 4.2, 1.4); c.fillRect(-4.8, 1.3, 2.8, 1.2);
      c.restore();
    },

    /* ---------- today's pellet ---------- */
    make: function (k) {
      var h = GG.hash2, s1 = keyNum(String(k)) & 0xffff, s2 = Math.floor(h(s1, 3, 7601) * 65536), i, j;
      var r0 = h(s2, 1, 7602), n = r0 < 0.25 ? 1 : (r0 < 0.7 ? 2 : 3);
      var animals = [];
      for (i = 0; i < n; i++) {
        var r = h(s2, 10 + i, 7603);
        animals.push(r < 0.68 ? 'rodent' : (r < 0.9 ? 'shrew' : 'bird'));
      }
      /* places on the tray, inside the pellet, shuffled */
      var slots = [];
      for (j = 0; j < 5; j++) for (i = 0; i < 7; i++) {
        var sx = PX + (i - 3) * 62 + (h(s2, i * 7 + j, 7604) - 0.5) * 14, sy = PY + (j - 2) * 48 + (h(s2, i * 5 + j, 7605) - 0.5) * 10;
        var ex = (sx - PX) / 205, ey = (sy - PY) / 108;
        if (ex * ex + ey * ey <= 1) slots.push({ x: sx, y: sy, r: h(s2, i + j * 9, 7606) });
      }
      slots.sort(function (a, b) { return a.r - b.r; });
      var bones = [], si = 0;
      var put = function (kind, who) {
        if (si >= slots.length) return;
        var sl = slots[si++];
        bones.push({ kind: kind, who: who, x: sl.x, y: sl.y, a: (h(s2, si, 7607) - 0.5) * 1.2, f: h(s2, si, 7608) < 0.5, s: 0.9 + h(s2, si, 7609) * 0.25 });
      };
      animals.forEach(function (w, ai) { put('skull', ai); });
      animals.forEach(function (w, ai) { if (w !== 'bird') { put('jaw', ai); put('jaw', ai); } });
      animals.forEach(function (w, ai) { put('long', ai); put('long', ai); put('rib', ai); put('vert', ai); });
      animals.forEach(function (w, ai) { if (w !== 'bird') put('hip', ai); put('long', ai); put('vert', ai); });
      /* the skulls are numbered left to right, top to bottom */
      var skulls = bones.filter(function (b) { return b.kind === 'skull'; });
      skulls.sort(function (a, b) { return (a.y - b.y) > 30 ? 1 : ((b.y - a.y) > 30 ? -1 : a.x - b.x); });
      /* the fur over them */
      var fur = [];
      /* clumps on a jittered grid, so that the whole pellet is covered */
      for (j = 0; j < 7; j++) for (i = 0; i < 11; i++) {
        var fx = PX + (i - 5) * 40 + (j % 2) * 20 + (h(s2, i * 11 + j, 7611) - 0.5) * 12, fy = PY + (j - 3) * 34 + (h(s2, i * 7 + j, 7612) - 0.5) * 10;
        var gx = (fx - PX) / (PRX - 24), gy = (fy - PY) / (PRY - 16);
        if (gx * gx + gy * gy > 1) continue;
        var q = fur.length;
        fur.push({ x: fx, y: fy, r: 28 + h(s2, q, 7613) * 12, t: h(s2, q, 7614), on: true });
      }
      return { animals: animals, bones: bones, skulls: skulls, fur: fur };
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      var k = today(), P = this.make(k);
      this.v = { k: k, P: P, stage: 'tease', cur: 0, tries: 0, ctries: 0, answers: [], first: [] };
      this.open_ = true;
      this.fit();
      this.say('Here is the owl pellet on a tray, made big. Tap the grey fur to pick it away, bit by bit, and find the little bones inside.');
      this.render();
      GG.UI.open('screen-pellet');
      var body = document.querySelector('#screen-pellet .body');
      if (body) body.scrollTop = 0;
    },
    close: function () { this.open_ = false; this.v = null; },
    say: function (s) { var e = GG.$('op-say'); if (e) e.textContent = s; },
    fit: function () {
      var cv = GG.$('op-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), hh = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
      this._dpr = dpr;
    },
    furLeft: function () {
      var F = this.v.P.fur, n = 0;
      for (var i = 0; i < F.length; i++) if (F[i].on) n++;
      return n / F.length;
    },
    tap: function (x, y) {
      var v = this.v;
      if (!v || v.stage !== 'tease') return;
      var F = v.P.fur, got = 0;
      for (var i = 0; i < F.length; i++) {
        var f = F[i];
        if (!f.on) continue;
        var dx = f.x - x, dy = f.y - y;
        if (dx * dx + dy * dy < (f.r + 18) * (f.r + 18)) { f.on = false; got++; }
      }
      if (!got) return;
      if (GG.Sfx.pop) GG.Sfx.pop(); else if (GG.Sfx.click) GG.Sfx.click();
      if (this.furLeft() <= 0.15) {
        F.forEach(function (f) { f.on = false; });
        v.stage = 'count';
        this.say('All the fur is off! Look carefully at the bones. Each animal has one skull, so count the skulls: how many animals did the owl eat?');
      }
      this.render();
    },
    count: function (n) {
      var v = this.v;
      if (!v || v.stage !== 'count') return;
      var right = n === v.P.skulls.length;
      v.ctries++;
      if (!right) {
        if (GG.Sfx.click) GG.Sfx.click();
        if (v.ctries < 2) this.say('Not quite. Look for the skulls: the biggest bones, with teeth or a beak. Count them again.');
        else {
          var n0 = v.P.skulls.length;
          v.stage = 'who'; v.cur = 0;
          this.say('There ' + (n0 === 1 ? 'is 1 skull, so the owl ate 1 animal' : 'are ' + n0 + ' skulls, so the owl ate ' + n0 + ' animals') + '. They have numbers on them now. Whose was skull 1?');
        }
        this.render();
        return;
      }
      if (GG.Sfx.coin) GG.Sfx.coin(); else if (GG.Sfx.click) GG.Sfx.click();
      v.stage = 'who'; v.cur = 0;
      this.say('Yes! ' + v.P.skulls.length + (v.P.skulls.length === 1 ? ' skull, so the owl ate 1 animal. ' : ' skulls, so the owl ate ' + v.P.skulls.length + ' animals. ') + 'Now look at each skull\u2019s teeth and shape: whose was it?');
      this.render();
    },
    who: function (kind) {
      var v = this.v;
      if (!v || v.stage !== 'who') return;
      var sk = v.P.skulls[v.cur], truth = v.P.animals[sk.who], right = kind === truth;
      if (v.first[v.cur] == null) v.first[v.cur] = right ? 1 : 0;
      v.answers[v.cur] = kind;
      if (!right && v.tries < 1) {
        v.tries++;
        if (GG.Sfx.click) GG.Sfx.click();
        this.say('Not quite. Look again at skull ' + (v.cur + 1) + ': does it have big front teeth, tiny red-tipped teeth, or a beak?');
        this.render();
        return;
      }
      v.tries = 0;
      v.answers[v.cur] = truth;
      v.stage = 'told';
      if (GG.Sfx.click) GG.Sfx.click();
      this.say((right ? 'Yes! ' : 'It was this one: ') + KINDS[truth].say);
      this.render();
    },
    next: function () {
      var v = this.v;
      if (!v || v.stage !== 'told') return;
      v.cur++;
      if (v.cur < v.P.skulls.length) { v.stage = 'who'; this.say('Skull ' + (v.cur + 1) + ': whose was it?'); this.render(); return; }
      this.finish();
    },
    finish: function () {
      var v = this.v, D = this.data(), pay = 0;
      v.stage = 'done';
      if (D.k !== v.k) {
        pay = D.n > 0 ? PAY : FIRST_PAY;
        D.k = v.k; D.n++;
        v.P.animals.forEach(function (w) { D.kinds[w] = (D.kinds[w] || 0) + 1; });
        GG.Save.data.sparkles += pay;
        if (GG.Sfx.coin) GG.Sfx.coin();
      }
      GG.Save.save();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      var c = {};
      v.P.animals.forEach(function (w) { c[w] = (c[w] || 0) + 1; });
      var parts = ORDER.filter(function (w) { return c[w]; }).map(function (w) {
        return c[w] + ' ' + (w === 'rodent' ? (c[w] === 1 ? 'mouse or vole' : 'mice or voles') : (w === 'shrew' ? (c[w] === 1 ? 'shrew' : 'shrews') : (c[w] === 1 ? 'small bird' : 'small birds')));
      });
      this.say('This owl ate ' + (parts.length > 1 ? parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1] : parts[0]) + '. Come back tomorrow for another pellet.' + (pay ? ' \u2726 +' + pay : ''));
      this.render();
    },

    /* ---------- the page ---------- */
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var $ = GG.$, self = this, D = this.peek() || this.data();
      var bar = $('op-bar');
      if (bar) {
        bar.classList.toggle('hidden', v.stage !== 'tease');
        bar.textContent = 'Fur picked away: ' + Math.round((1 - this.furLeft()) * 100) + '%';
      }
      var acts = $('op-acts');
      if (acts) {
        var key = v.stage === 'count' ? 'count' : ((v.stage === 'who' || v.stage === 'told') ? 'who' : '');
        acts.classList.toggle('hidden', !key);
        if (acts._key !== key) {
          acts._key = key;
          acts.innerHTML = '';
          if (key === 'count') [1, 2, 3, 4].forEach(function (n) {
            var b = GG.el('button', 'btn', n === 1 ? '1 animal' : n + ' animals');
            b.addEventListener('click', function () { self.count(n); });
            acts.appendChild(b);
          });
          if (key === 'who') ORDER.forEach(function (w) {
            var b = GG.el('button', 'btn', KINDS[w].name);
            b.setAttribute('data-k', w);
            b.addEventListener('click', function () { self.who(w); });
            acts.appendChild(b);
          });
        }
        if (key === 'who') Array.prototype.forEach.call(acts.children, function (b) {
          b.disabled = v.stage !== 'who';
          var truth = v.P.animals[v.P.skulls[v.cur].who];
          b.classList.toggle('right', v.stage === 'told' && b.getAttribute('data-k') === truth);
        });
      }
      var nx = $('op-next');
      if (nx) {
        nx.classList.toggle('hidden', v.stage !== 'told');
        nx.textContent = v.cur + 1 < v.P.skulls.length ? 'Next skull' : 'Finish';
      }
      var note = $('op-note');
      if (note) {
        var K = D.kinds || {};
        note.textContent = D.n ? 'Pellets picked apart: ' + D.n + '. Inside them: ' + (K.rodent || 0) + ' mice and voles, ' + (K.shrew || 0) + ' shrews and ' + (K.bird || 0) + ' small birds.' : '';
      }
      var sf = $('op-safe');
      if (sf && !sf.textContent) sf.textContent = GG.PELLET_SAFE;
      var fl = $('op-facts');
      if (fl && !fl.children.length) GG.PELLET_FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
      this.draw();
    },

    /* ---------- the bones ---------- */
    boneShape: function (c, b, who) {
      c.save();
      var sc = b.s * (b.kind === 'skull' ? 1.4 : 1);
      c.translate(b.x, b.y); c.rotate(b.kind === 'skull' ? b.a * 0.4 : b.a); c.scale(b.f ? -sc : sc, sc);
      c.fillStyle = BONE; c.strokeStyle = EDGE; c.lineWidth = 1.4; c.lineJoin = 'round';
      var k = b.kind, i;
      if (k === 'skull') {
        if (who === 'bird') {
          c.beginPath(); c.ellipse(-6, 0, 17, 15, 0, 0, TAU); c.fill(); c.stroke();
          c.beginPath(); c.moveTo(8, -7); c.lineTo(34, 1); c.lineTo(8, 7); c.closePath(); c.fill(); c.stroke();
          c.fillStyle = '#7a6d55'; c.beginPath(); c.ellipse(-2, -2, 6, 6, 0, 0, TAU); c.fill();
        } else if (who === 'shrew') {
          c.beginPath(); c.moveTo(-26, -6); c.quadraticCurveTo(-24, -14, -8, -12); c.lineTo(24, -4); c.lineTo(30, 0); c.lineTo(24, 3); c.lineTo(-8, 8); c.quadraticCurveTo(-26, 9, -26, -6); c.closePath(); c.fill(); c.stroke();
          for (i = 0; i < 7; i++) {
            var tx = -4 + i * 4.2;
            c.fillStyle = BONE; c.beginPath(); c.moveTo(tx, 5); c.lineTo(tx + 2, 10); c.lineTo(tx + 4, 5); c.closePath(); c.fill();
            c.fillStyle = '#b5452f'; c.beginPath(); c.moveTo(tx + 1, 8); c.lineTo(tx + 2, 10.5); c.lineTo(tx + 3, 8); c.closePath(); c.fill();
          }
          c.fillStyle = '#7a6d55'; c.beginPath(); c.ellipse(-12, -3, 3.5, 2.5, 0, 0, TAU); c.fill();
        } else {
          c.beginPath(); c.moveTo(-24, -2); c.quadraticCurveTo(-22, -15, -2, -14); c.quadraticCurveTo(18, -12, 26, -2); c.lineTo(26, 4); c.quadraticCurveTo(6, 10, -8, 10); c.quadraticCurveTo(-24, 10, -24, -2); c.closePath(); c.fill(); c.stroke();
          /* the two big front teeth, curving down */
          c.fillStyle = '#efe1b8';
          c.beginPath(); c.moveTo(22, 2); c.quadraticCurveTo(30, 6, 24, 15); c.lineTo(20, 14); c.quadraticCurveTo(24, 8, 18, 4); c.closePath(); c.fill(); c.stroke();
          /* the grinding teeth further back */
          c.fillStyle = BONE;
          for (i = 0; i < 3; i++) { c.beginPath(); c.rect(-10 + i * 5.5, 8, 4.5, 4); c.fill(); c.stroke(); }
          c.fillStyle = '#7a6d55'; c.beginPath(); c.ellipse(4, -4, 5, 4, 0, 0, TAU); c.fill();
        }
      } else if (k === 'jaw') {
        c.beginPath(); c.moveTo(-18, -8); c.lineTo(-14, 2); c.quadraticCurveTo(0, 8, 18, 4); c.lineTo(18, -1); c.quadraticCurveTo(0, 2, -10, -2); c.lineTo(-12, -10); c.closePath(); c.fill(); c.stroke();
        if (who === 'shrew') {
          for (i = 0; i < 5; i++) { c.fillStyle = '#b5452f'; c.fillRect(-2 + i * 4, -2.5, 2, 2.4); }
        } else {
          c.fillStyle = '#efe1b8'; c.beginPath(); c.moveTo(16, 0); c.quadraticCurveTo(24, -4, 26, -10); c.lineTo(23, -10); c.quadraticCurveTo(20, -4, 15, -3); c.closePath(); c.fill(); c.stroke();
        }
      } else if (k === 'long') {
        c.beginPath(); c.rect(-17, -2.2, 34, 4.4); c.fill(); c.stroke();
        c.beginPath(); c.arc(-18, -2, 3.6, 0, TAU); c.arc(-18, 2.5, 3.6, 0, TAU); c.fill();
        c.beginPath(); c.arc(18, -2, 3.6, 0, TAU); c.arc(18, 2.5, 3.6, 0, TAU); c.fill();
      } else if (k === 'rib') {
        c.lineWidth = 3.4; c.strokeStyle = BONE; c.lineCap = 'round';
        c.beginPath(); c.arc(0, 14, 18, -2.6, -0.5); c.stroke();
        c.lineWidth = 1; c.strokeStyle = EDGE;
        c.beginPath(); c.arc(0, 14, 19.8, -2.6, -0.5); c.stroke();
      } else if (k === 'vert') {
        /* three little backbones in a row, each with a ring and two side wings */
        for (i = -1; i <= 1; i++) {
          var vx = i * 12;
          c.beginPath(); c.moveTo(vx - 9, -1); c.lineTo(vx - 4, -3); c.lineTo(vx + 4, -3); c.lineTo(vx + 9, -1); c.lineTo(vx + 4, 1.5); c.lineTo(vx - 4, 1.5); c.closePath(); c.fill(); c.stroke();
          c.beginPath(); c.ellipse(vx, 0, 4.2, 4.6, 0, 0, TAU); c.fill(); c.stroke();
          c.fillStyle = '#d9cfb4'; c.beginPath(); c.ellipse(vx, -0.5, 1.6, 1.8, 0, 0, TAU); c.fill(); c.fillStyle = BONE;
        }
      } else if (k === 'hip') {
        c.beginPath(); c.moveTo(-16, -4); c.quadraticCurveTo(-4, -10, 10, -6); c.lineTo(18, 2); c.quadraticCurveTo(6, 6, -4, 3); c.quadraticCurveTo(-12, 6, -18, 2); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#d9cfb4'; c.beginPath(); c.ellipse(4, -1, 3.5, 2.5, 0, 0, TAU); c.fill();
      }
      c.restore();
    },
    draw: function () {
      var v = this.v, cv = GG.$('op-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, P = v.P, i;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      /* the table, and a white tray */
      c.fillStyle = '#b98a55'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(0,0,0,0.08)';
      for (i = 0; i < 9; i++) c.fillRect(0, i * 44 + 10, CW, 2);
      c.fillStyle = 'rgba(0,0,0,0.18)'; GG.roundRect(c, 22, 30, CW - 40, CH - 50, 18); c.fill();
      c.fillStyle = '#f7f7f2'; GG.roundRect(c, 18, 24, CW - 40, CH - 50, 18); c.fill();
      c.strokeStyle = '#ddd9cc'; c.lineWidth = 2; GG.roundRect(c, 30, 36, CW - 64, CH - 74, 12); c.stroke();
      /* the bones, as they lie */
      for (i = 0; i < P.bones.length; i++) this.boneShape(c, P.bones[i], P.animals[P.bones[i].who]);
      /* the fur still on them */
      if (v.stage === 'tease') {
        for (i = 0; i < P.fur.length; i++) {
          var f = P.fur[i];
          if (!f.on) continue;
          c.fillStyle = f.t < 0.5 ? '#6e665b' : '#7c7366';
          c.beginPath(); c.ellipse(f.x, f.y, f.r, f.r * 0.78, f.t * 3, 0, TAU); c.fill();
        }
        c.strokeStyle = 'rgba(160,150,135,0.8)'; c.lineWidth = 1.1;
        c.beginPath();
        for (i = 0; i < P.fur.length; i++) {
          var g = P.fur[i];
          if (!g.on) continue;
          for (var j = 0; j < 5; j++) {
            var a = g.t * 7 + j * 1.3, x0 = g.x + Math.cos(a) * g.r * 0.5, y0 = g.y + Math.sin(a * 1.3) * g.r * 0.4;
            c.moveTo(x0, y0); c.quadraticCurveTo(x0 + 6, y0 - 3, x0 + 11, y0 + 1);
          }
        }
        c.stroke();
      }
      /* the skulls' numbers, once she has counted, and the one she is on */
      if (v.stage !== 'tease' && v.stage !== 'count') {
        c.font = '900 13px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        for (i = 0; i < P.skulls.length; i++) {
          var s = P.skulls[i];
          if ((v.stage === 'who' || v.stage === 'told') && i === v.cur) {
            c.strokeStyle = '#f2b72e'; c.lineWidth = 4;
            c.beginPath(); c.ellipse(s.x, s.y, 54, 40, 0, 0, TAU); c.stroke();
          }
          c.fillStyle = '#2e6bd1'; c.beginPath(); c.arc(s.x - 42, s.y - 30, 11, 0, TAU); c.fill();
          c.fillStyle = '#fff'; c.fillText(String(i + 1), s.x - 42, s.y - 29.5);
          var ans = v.answers[i];
          if (ans && (i < v.cur || v.stage === 'told' || v.stage === 'done')) {
            var lab = KINDS[ans].name;
            c.font = '800 12px system-ui, sans-serif';
            var tw = c.measureText(lab).width + 14;
            c.fillStyle = 'rgba(30,40,60,0.82)'; GG.roundRect(c, s.x - tw / 2, s.y + 30, tw, 20, 9); c.fill();
            c.fillStyle = '#fff'; c.fillText(lab, s.x, s.y + 40.5);
            c.font = '900 13px system-ui, sans-serif';
          }
        }
        c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      }
      c.fillStyle = 'rgba(60,50,30,0.6)'; c.font = '800 12px system-ui, sans-serif'; c.textAlign = 'right';
      c.fillText('made big', CW - 34, CH - 34);
      c.textAlign = 'left';
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, $ = GG.$;
      var cv = $('op-stage');
      if (cv) cv.addEventListener('pointerdown', function (e) {
        var r = cv.getBoundingClientRect();
        if (!r.width) return;
        self.tap((e.clientX - r.left) * CW / r.width, (e.clientY - r.top) * CH / r.height);
      });
      if ($('op-next')) $('op-next').addEventListener('click', function () { self.next(); });
      document.querySelectorAll('[data-close="screen-pellet"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
