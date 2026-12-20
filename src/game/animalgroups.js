/* Guin's Garden - v1.115: Which animal group?

   A little table with a picture stand and a chart of the five groups of
   animals with a backbone: fish, amphibians, reptiles, birds and mammals,
   each with what to look for. Each day four animals from the garden and
   the island come up, one at a time and each from a different group: she
   looks at it, reads the chart and says which group it belongs to. Then
   the right row lights up, with why. Some are tricky on purpose: a bat
   flies but is a mammal, an otter swims but is not a fish, a snake has no
   legs but has a backbone, and an axolotl has gills but is an amphibian.

   Every fact was checked (December 2026):
   - Oak National Academy, KS2 science, "Animal groups": "A mammal is a
     warm-blooded animal that gives birth to live young and has hair or
     fur"; "A fish is a cold-blooded animal that has fins and a tail and
     uses gills to breathe underwater"; fish: most lay eggs, have scales;
     "A bird is a warm-blooded animal that lays hard shelled eggs and has
     feathers", with wings and a beak; "A reptile is a cold-blooded animal
     that lays eggs and has dry, scaly skin"; "An amphibian is a cold-blooded
     animal that has moist skin, lays eggs and can live on land and in
     water"; a misconception is "that all sea-dwelling animals are fish or
     that only birds can fly"; scientists put an animal in the group it has
     the most characteristics in common with; a bat is a mammal, a frog is
     not; not all birds can fly.
   - Oak, "How and why we group animals": "A vertebrate is an animal with an
     internal skeleton, including a spine"; animals are divided into
     vertebrates (with a spine) and invertebrates (without); a misconception
     is that animals with soft, flexible bodies such as snakes or fish are
     invertebrates; warm-blooded animals keep their body temperature steady
     themselves, and cold-blooded ones need heat from their surroundings;
     scientists group animals to make it easier to identify, name and learn
     about them.
   - Oxford University Museum of Natural History, Learning Zone, "How do we
     divide the animal kingdom?": fish, reptiles, birds, amphibians and
     mammals all have internal skeletons and backbones; "all birds have
     feathers and lay eggs"; "all mammals have fur and suckle their young".
   - US National Park Service, "Common garter snake": "Garter snakes give
     birth to live young rather than laying eggs."
   - The axolotl is a salamander, as the game's own animal book already
     says (src/data/animals.js).

   Sparkles: 1 for each day's four, 1 more when all four answers were
   right, and 1 for each of seven questions answered (one a day, after the
   four). Saved: Save.data.animalgroups = { days, right (days with all four
   right), best, day, got (that day's answers), gotDay, q, qDay, qId,
   hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the change-back table */
  var WAIT = 1335;
  var CW = 600, CH = 400;
  var PAY_DAY = 1, PAY_RIGHT = 1, PER_DAY = 4;

  /* the five groups, in the chart's order, with what to look for */
  var GROUPS = [
    { id: 'fish', name: 'Fish', look: 'fins, scales, gills', more: 'Cold-blooded, with fins, a tail and scales. They breathe underwater with gills, and most lay eggs.' },
    { id: 'amph', name: 'Amphibian', look: 'moist skin', more: 'Cold-blooded, with moist skin. They lay eggs, and can live on land and in water.' },
    { id: 'rept', name: 'Reptile', look: 'dry, scaly skin', more: 'Cold-blooded, with dry, scaly skin. Most lay eggs.' },
    { id: 'bird', name: 'Bird', look: 'feathers and a beak', more: 'Warm-blooded, with feathers, wings and a beak. They lay hard-shelled eggs.' },
    { id: 'mamm', name: 'Mammal', look: 'hair or fur', more: 'Warm-blooded, with hair or fur. They give birth to live young and feed them on milk.' }
  ];
  /* the animals: from the garden's own animal and fish books */
  var ANIMALS = [
    { id: 'bluegill', fish: true, g: 'fish', says: 'A fish! It has fins, a tail and scales, and it breathes underwater with gills.' },
    { id: 'rainbow_trout', fish: true, g: 'fish', says: 'A fish! Fins, a tail, scales, and gills to breathe underwater.' },
    { id: 'goldfish', fish: true, g: 'fish', says: 'A fish! Under all that orange it has scales, fins and gills, like every fish.' },
    { id: 'green_frog', g: 'amph', says: 'An amphibian! It has moist skin, and it can live on land and in water.' },
    { id: 'bullfrog', g: 'amph', says: 'An amphibian! A frog has moist skin, and lives on land and in water.' },
    { id: 'axolotl', g: 'amph', says: 'An amphibian! It lives in water and has frilly gills, but it is not a fish: it is a kind of salamander, with moist skin.' },
    { id: 'painted_turtle', g: 'rept', says: 'A reptile! Look at the dry, scaly skin on its head and legs.' },
    { id: 'garter_snake', g: 'rept', says: 'A reptile! It has dry, scaly skin. Most reptiles lay eggs, but garter snakes give birth to live young.' },
    { id: 'gopher_snake', g: 'rept', says: 'A reptile! A snake has no legs and a bendy body, but it has a backbone inside, like every vertebrate, and dry, scaly skin.' },
    { id: 'ruby_hummingbird', g: 'bird', says: 'A bird! It has feathers, wings and a beak.' },
    { id: 'burrowing_owl', g: 'bird', says: 'A bird! Feathers, wings and a beak, like every bird.' },
    { id: 'mallard', g: 'bird', says: 'A bird! A mallard swims, but it has feathers, wings and a beak.' },
    { id: 'chicken', g: 'bird', says: 'A bird! Not every bird is good at flying, but every bird has feathers and lays eggs.' },
    { id: 'little_brown_bat', g: 'mamm', says: 'A mammal! A bat flies, but it has fur, and it feeds its young on milk. Birds are not the only animals that can fly.' },
    { id: 'river_otter', g: 'mamm', says: 'A mammal! An otter swims, but it has fur. Not every animal that lives in water is a fish.' },
    { id: 'red_fox', g: 'mamm', says: 'A mammal! It has fur, and it feeds its young on milk.' },
    { id: 'fox_squirrel', g: 'mamm', says: 'A mammal! A squirrel has fur, like every mammal.' },
    { id: 'moose', g: 'mamm', says: 'A mammal! It has hair, and its young are born alive and fed on milk.' }
  ];
  /* the answer shows for this long, then the picture holds */
  var RUN = 1.6, HOLD = 2.4;

  var QS = [
    { id: 'spine', q: 'What do all vertebrates have?',
      opts: ['A skeleton inside, with a backbone', 'Wings', 'A hard shell'], right: 0,
      why: 'A vertebrate is an animal with a skeleton inside, including a spine, or backbone. Fish, amphibians, reptiles, birds and mammals are all vertebrates.' },
    { id: 'bat', q: 'A bat can fly. Which group is it in?',
      opts: ['Mammals', 'Birds', 'Reptiles'], right: 0,
      why: 'A bat has fur and feeds its young on milk, so it is a mammal. Birds are not the only animals that fly.' },
    { id: 'amph', q: 'Which group has moist skin, lays eggs and can live on land and in water?',
      opts: ['Amphibians', 'Reptiles', 'Fish'], right: 0,
      why: 'Amphibians, like frogs, have moist skin, lay eggs and can live on land and in water. Reptiles have dry, scaly skin.' },
    { id: 'gills', q: 'What do fish use their gills for?',
      opts: ['Breathing underwater', 'Swimming fast', 'Seeing in the dark'], right: 0,
      why: 'A fish uses its gills to breathe underwater.' },
    { id: 'warm', q: 'Which two groups are warm-blooded?',
      opts: ['Birds and mammals', 'Fish and reptiles', 'Amphibians and birds'], right: 0,
      why: 'Birds and mammals are warm-blooded: they keep their bodies at a steady temperature themselves. Fish, amphibians and reptiles are cold-blooded, and need warmth from around them.' },
    { id: 'snake', q: 'Is a snake a vertebrate?',
      opts: ['Yes, it has a backbone inside', 'No, it is too bendy', 'No, it has no legs'], right: 0,
      why: 'A snake is soft and bendy and has no legs, but it has a skeleton inside with a backbone, so it is a vertebrate: a reptile.' },
    { id: 'how', q: 'How do scientists decide which group an animal belongs in?',
      opts: ['They see which group it has most in common with', 'By where it lives', 'By whether it can fly'], right: 0,
      why: 'Scientists look at an animal\u2019s features and put it in the group it has the most in common with, not by where it lives or how it moves.' }
  ];

  GG.GROUP_FACTS = [
    'Scientists sort animals into groups to make it easier to identify them, name them and learn about them.',
    'Animals with a skeleton inside, including a backbone, are vertebrates. Animals without one, like insects, spiders and snails, are invertebrates.',
    'The five groups of vertebrates are fish, amphibians, reptiles, birds and mammals.',
    'Fish are cold-blooded, with fins, a tail and scales, and they breathe underwater with gills. Most lay eggs.',
    'Amphibians, like frogs and salamanders, are cold-blooded, with moist skin. They lay eggs and can live on land and in water.',
    'Reptiles, like turtles and snakes, are cold-blooded, with dry, scaly skin. Most lay eggs, but garter snakes give birth to live young.',
    'Birds are warm-blooded, with feathers, wings and a beak, and they lay hard-shelled eggs. Not all birds can fly.',
    'Mammals are warm-blooded, with hair or fur. They give birth to live young and feed them on milk.',
    'An animal goes in the group it has the most in common with, not by where it lives or how it moves: a bat flies but is a mammal, and not every animal that lives in water is a fish.'
  ];

  function day() { return GG.Time ? GG.Time.day : 0; }
  function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function anOf(id) { for (var i = 0; i < ANIMALS.length; i++) if (ANIMALS[i].id === id) return ANIMALS[i]; return null; }
  function grOf(id) { for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].id === id) return GROUPS[i]; return null; }
  function defOf(A) { return A.fish ? (GG.FISH_BY_ID || {})[A.id] : (GG.ANIMAL_BY_ID || {})[A.id]; }
  function nameOf(A) { var d = defOf(A); return d && d.name ? d.name : A.id; }
  /* today's four: in the day's own order, each from a different group */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('animalgroups-order', ANIMALS.length) : ANIMALS.map(function (x, i) { return i; }), out = [], used = {};
    for (var i = 0; i < o.length && out.length < PER_DAY; i++) {
      var A = ANIMALS[o[i]];
      if (used[A.g] || !defOf(A)) continue;
      used[A.g] = 1; out.push(A);
    }
    return out;
  }

  /* ------------------------------------------------------------------ */
  var AG = GG.AnimalGroups = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, animalGroups: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    GROUPS: GROUPS, ANIMALS: ANIMALS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, defOf: defOf,
    data: function () {
      var d = GG.Save.data;
      if (!d.animalgroups || typeof d.animalgroups !== 'object') d.animalgroups = {};
      var s = d.animalgroups;
      if (!s.q || typeof s.q !== 'object') s.q = {};
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (!(s.best >= 0)) s.best = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      return s;
    },
    got: function () { var D = this.data(); return D.gotDay === day() && D.got ? D.got : {}; },
    nextAnimal: function () { var G = this.got(), O = order(); for (var i = 0; i < O.length; i++) if (!(O[i].id in G)) return O[i]; return null; },
    score: function (G) { var n = 0, O = order(); for (var i = 0; i < O.length; i++) if (G[O[i].id] === O[i].g) n++; return n; },
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 43, -300, -1180, 3, true, 2); },
    labelOf: function () { return ['SORT', 'animal groups']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the animal groups table' : 'Tap to look at today\u2019s animal groups table';
    },

    /* ---------- in the world ---------- */
    /* a table with a chart standing up on it: five coloured rows, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 50;
      cv.width = 52 * S; cv.height = 54 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = '#f4efe2'; c.fillRect(-16, -42, 32, 28);
        c.strokeStyle = '#a88a5a'; c.lineWidth = 0.8; c.strokeRect(-16, -42, 32, 28);
        var RC = ['#4a90c8', '#6aa84f', '#c8a040', '#e07a40', '#a8643a'];
        for (var i = 0; i < 5; i++) { c.fillStyle = RC[i]; c.fillRect(-13, -39 + i * 5, 6, 3); c.fillStyle = '#9a8a70'; c.fillRect(-5, -38.5 + i * 5, 17, 1.6); }
      }
      this._spr = cv;
      return cv;
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      this.open_ = true;
      this.fit();
      this.v = { stage: this.doneToday() ? 'done' : 'guess', run: null, runT0: 0, last: null, said: null, asked: null, wrong: {} };
      this.render();
      GG.UI.open('screen-animalgroups');
      var body = document.querySelector('#screen-animalgroups .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    /* nothing on the card is moving */
    still: function () { return this.v.stage !== 'run'; },

    /* ---------- what she does ---------- */
    guess: function (k) {
      var v = this.v, A = this.nextAnimal();
      if (!v || v.stage !== 'guess' || !A || !grOf(k) || !this.canStart()) return;
      var D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.gotDay = day(); }
      D.got[A.id] = k;
      GG.Save.save();
      v.stage = 'run'; v.run = A; v.runT0 = Date.now(); v.last = A.id; v.told = false;
      if (GG.Sfx.click) GG.Sfx.click();
      this.render();
    },
    tell: function () {
      var v = this.v, A = v && v.run;
      if (!v || !A || v.told) return;
      v.told = true;
      var said = this.got()[A.id];
      v.said = (said === A.g ? 'Right! ' : 'Not quite. ') + A.says;
      this.say(v.said);
    },
    finished: function () {
      var v = this.v, A = v && v.run;
      if (!v || v.stage !== 'run' || !A) return;
      this.tell();
      v.run = null;
      if (!this.nextAnimal()) this.finish();
      else v.stage = 'guess';
      this.render(true);
    },
    finish: function () {
      var v = this.v, D = this.data(), G = this.got();
      if (this.doneToday()) return;
      var n = this.score(G), all = n === PER_DAY, pay = PAY_DAY + (all ? PAY_RIGHT : 0);
      D.days++; D.day = day();
      if (all) D.right++;
      if (n > D.best) D.best = n;
      GG.Save.data.sparkles += pay;
      if (GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      v.stage = 'done';
      v.said = (v.said ? v.said + ' ' : '') + 'That is all four animals for today. You said ' + n + ' of 4 right. \u2726 +' + pay + '.';
    },
    render: function (keepSay) {
      var v = this.v;
      if (!this.open_ || !v) return;
      var D = this.data();
      if (v.stage === 'done' && D.day === day() && !v.asked) {
        var Q = null, j;
        if (D.qDay === day()) { for (j = 0; j < QS.length; j++) if (QS[j].id === D.qId && !D.q[D.qId]) Q = QS[j]; }
        else { Q = this.question(); if (Q) { D.qDay = day(); D.qId = Q.id; GG.Save.save(); } }
        v.asked = Q;
      }
      var A = this.nextAnimal(), G0 = this.got(), n = A ? order().filter(function (U) { return U.id in G0; }).length + 1 : 0;
      var ask = A ? (n === 1 ? ' Animals with a backbone are sorted into five groups. Look closely at each animal, read the chart, and say which group it belongs to.' : '') +
        ' Animal ' + n + ' of 4: the ' + nameOf(A).toLowerCase().replace(/^the /, '') + '. Which group is it in?' : '';
      if (v.stage === 'run') this.say('Let\u2019s look at the chart\u2026');
      else if (keepSay && v.said) this.say(v.said + (v.stage === 'guess' ? ask : (v.asked ? ' And a question about animal groups:' : '')));
      else if (v.stage === 'guess') this.say(ask.slice(1));
      else if (v.stage === 'done') this.say(v.asked ? 'And a question about animal groups:' : 'Those were today\u2019s four animals. Come back tomorrow for four more.');
      this.renderButtons();
      var note = GG.$('ag-note');
      if (note) {
        var qn = QS.filter(function (q) { return D.q[q.id]; }).length;
        note.textContent = 'Days at the animal groups table: ' + D.days + '. Days with all four right: ' + D.right + '. Best: ' + D.best + ' of 4. Questions answered: ' + qn + ' of ' + QS.length + '.';
      }
      var fl = GG.$('ag-facts');
      if (fl && !fl.children.length) GG.GROUP_FACTS.forEach(function (x) { fl.appendChild(GG.el('li', '', x)); });
    },
    renderButtons: function () {
      var self = this, v = this.v;
      var gs = GG.$('ag-guess'), pick = GG.$('ag-pick'), acts = GG.$('ag-acts');
      [gs, pick, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      if (gs) {
        var A = v.stage === 'guess' && this.nextAnimal();
        gs.classList.toggle('hidden', !A);
        if (A) GROUPS.forEach(function (g) { add(gs, g.name, '', function () { self.guess(g.id); }); });
      }
      var Q = v.asked;
      if (pick) {
        pick.classList.toggle('hidden', !Q);
        if (Q) pick.appendChild(GG.el('div', 'q', Q.q));
        if (Q) GG.answerOrder('animalgroups-q-' + Q.id, Q.opts.length).forEach(function (k) {
          var o = Q.opts[k];
          var b = add(pick, o, v.wrong[k] ? 'wrong' : '', function () { self.answer(k); });
          b.disabled = !!v.wrong[k];
        });
      }
      if (acts) add(acts, 'Back to the garden', v.stage === 'done' && !Q ? 'primary' : '', function () { GG.UI.close('screen-animalgroups'); self.close(); });
      function add(el, label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); el.appendChild(b); return b; }
    },
    draw: function () {
      var v = this.v, cv = GG.$('ag-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      c.fillStyle = '#eef0e4'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = 'rgba(120,140,100,0.08)'; for (i = 0; i < CW; i += 24) c.fillRect(i, 0, 1, CH);
      /* which animal is on show: the one just answered, else the next, else the last one done */
      var A = v.run || (v.stage === 'guess' ? this.nextAnimal() : null), t = -1;
      if (!A && v.last) A = anOf(v.last);
      if (!A) A = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === A.id) t = RUN;
      var f = t < 0 ? 0 : ease(t / RUN), said = this.got()[A.id];
      /* the animal on its picture stand */
      c.fillStyle = 'rgba(255,255,255,0.75)'; GG.roundRect(c, 20, 40, 260, 300, 16); c.fill();
      c.strokeStyle = 'rgba(140,150,110,0.5)'; c.lineWidth = 2; GG.roundRect(c, 20, 40, 260, 300, 16); c.stroke();
      c.fillStyle = '#d4e6c0'; c.fillRect(32, 214, 236, 70);
      var def = defOf(A);
      if (def) {
        if (A.fish) { c.fillStyle = 'rgba(110,170,220,0.35)'; c.fillRect(32, 120, 236, 164); if (GG.drawAny) GG.drawAny(c, def, 150, 200, 4.2, 0, 1.1); }
        else if (GG.AnimalArt) GG.AnimalArt.draw(c, def, 150, 250, GG.animalFit ? GG.animalFit(def, 150) : 2, false, 1.2);
      }
      c.fillStyle = '#3a4a2a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 22px Nunito, sans-serif';
      if (c.measureText && c.measureText(nameOf(A)).width > 236) c.font = '800 17px Nunito, sans-serif';
      c.fillText(nameOf(A), 150, 312, 240);
      /* the chart of the five groups: once she has said, the right one lights up */
      var RC = ['#4a90c8', '#6aa84f', '#c8a040', '#e07a40', '#a8643a'];
      c.fillStyle = 'rgba(255,255,255,0.75)'; GG.roundRect(c, 296, 40, 284, 300, 16); c.fill();
      c.strokeStyle = 'rgba(140,150,110,0.5)'; GG.roundRect(c, 296, 40, 284, 300, 16); c.stroke();
      c.fillStyle = '#5a5a44'; c.font = '800 16px Nunito, sans-serif'; c.fillText('Animals with a backbone', 438, 58);
      for (i = 0; i < GROUPS.length; i++) {
        var g = GROUPS[i], y = 72 + i * 53, right = t >= 0 && g.id === A.g, picked = t >= 0 && said === g.id && !right;
        c.fillStyle = right ? 'rgba(106,168,79,' + (0.2 + 0.35 * f) + ')' : picked ? 'rgba(200,90,60,0.25)' : 'rgba(240,236,224,0.9)';
        GG.roundRect(c, 306, y, 264, 47, 10); c.fill();
        c.fillStyle = RC[i]; GG.roundRect(c, 312, y + 8, 10, 31, 4); c.fill();
        c.textAlign = 'left'; c.fillStyle = '#3a3a2a'; c.font = '800 19px Nunito, sans-serif'; c.fillText(g.name, 330, y + 15);
        c.font = '700 16px Nunito, sans-serif'; c.fillStyle = '#5a5240'; c.fillText(g.look, 330, y + 35, 212);
        if (right) { c.fillStyle = '#3e7a2a'; c.font = '800 26px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('\u2713', 552, y + 24); }
        else if (picked) { c.fillStyle = '#b0583a'; c.font = '800 26px Nunito, sans-serif'; c.textAlign = 'center'; c.fillText('\u2717', 552, y + 24); }
      }
      /* the four animals along the top, with a tick or a cross once done */
      var G = this.got(), O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 78 + i * 148, done = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === A ? 'rgba(240,176,48,0.45)' : 'rgba(255,255,255,0.8)';
        c.fillRect(tx - 70, 6, 140, 22);
        c.fillStyle = '#4a3a28'; c.fillText(short(nameOf(o2)), done ? tx - 9 : tx, 17, done ? 112 : 130);
        if (done) { var ok = G[o2.id] === o2.g; c.fillStyle = ok ? '#4a9a3a' : '#b0583a'; c.fillText(ok ? '\u2713' : '\u2717', tx + 56, 17); }
      }
      /* the group's full line under the chart, once she has said */
      if (t >= 0) {
        var G1 = grOf(A.g);
        c.fillStyle = 'rgba(255,255,255,' + (0.85 * f) + ')'; GG.roundRect(c, 20, 346, 560, 48, 10); c.fill();
        c.fillStyle = 'rgba(58,74,42,' + f + ')'; c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center';
        var line = (G1.id === 'fish' ? 'Fish' : G1.name + 's') + ': ' + G1.more.charAt(0).toLowerCase() + G1.more.slice(1), cut = line.indexOf('. ');
        if (cut > 0) { c.fillText(line.slice(0, cut + 1), 300, 360, 548); c.fillText(line.slice(cut + 2), 300, 381, 548); } else c.fillText(line, 300, 371, 548);
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.3)'; c.fillRect(0, 0, CW, CH); c.fillStyle = 'rgba(255,220,140,0.16)'; ell(c, CW / 2, CH / 2, 320, 200); }
    },
    init: function () { this.bind(); }
  };
  GG.tableBase(AG, { key: 'animalgroups', pre: 'ag', hint: 'Near here there is a chart of animal groups. Which group does each animal belong to?', wait: WAIT, qs: QS, cw: CW, ch: CH });

  /* a long name cut to fit its little label */
  function short(s) { return s.length > 13 ? s.split(' ').slice(-1)[0] : s; }
  void AG;
})(window.GG = window.GG || {});
