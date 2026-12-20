/* Guin's Garden - v1.54: winter nests.

   In winter, with the leaves down, the nests that were hidden all summer
   are easy to see. Eight of them are out on the island, each in the right
   kind of place: a robin's in a garden tree, a mourning dove's in the
   orchard, a magpie's in an oak, a Bullock's oriole's hanging from a willow
   by the water, a red-tailed hawk's at the top of a pine, a fox squirrel's
   drey high in a forest tree, a bald-faced hornet's paper nest in a bush,
   and a barn swallow's mud cup under the roof of the chicken coop. She
   stands under one and LOOKS UP. Her clues are where it is, its shape,
   what it is made of (through binoculars) and how big it is. Then she
   works out who built it. Look, never touch: nothing is taken.

   Every clue and fact here was checked (December 2026):
   - Cornell Lab, All About Birds life histories: American robin, mourning
     dove, black-billed magpie, Bullock's oriole, red-tailed hawk, barn
     swallow (nest placement, materials, size, who builds, how long)
   - Audubon magazine, "How Orioles Build Those Incredible Hanging Nests"
     (weaving with the beak like knitting; 85 percent still in place after
     a year in one study)
   - Audubon magazine, "How to Tell if That Nest Belongs to a Squirrel or a
     Bird" (a drey is mostly leaves, about a foot or two across, in a
     sturdy fork 20 to 40 feet up; red-tailed hawks up to 120 feet; nests
     easy to spot once the leaves drop)
   - Indiana DNR, fox squirrel (twigs cut with the leaves on, woven into a
     warm, waterproof shelter, lined with moss or grass); University of
     Minnesota Landscape Arboretum (the way in is usually at the bottom,
     facing the trunk); Oklahoma State Extension (up to nine shelters a
     year; dens preferred over leaf nests)
   - Penn State Extension, baldfaced hornet (grey paper from chewed wood,
     shaped like a football, up to 24 by 18 inches, in bushes at least 3
     feet up, in trees, under eaves); Iowa State Extension (not true
     hornets but yellowjackets; only new queens live through the winter;
     each nest is built new every year)
   - U.S. Fish and Wildlife Service, "Bird nests": it is illegal to
     collect or keep migratory bird nests without a permit
   - Missouri Department of Conservation: leafless trees and bushes show
     the nests they hid; most nests are never used again
   Sizes are the sources' inches in centimetres, rounded.

   Where each nest is, is worked out again at every start from the trees
   already on the island: nothing about a spot is saved. What she has
   worked out lives in Save.data.nests, which an older save does not have:
     { seen: { id: n }, hinted } */
(function (GG) {
  'use strict';
  var $ = GG.$;
  var TAU = Math.PI * 2;
  var PAY = 2;   // sparkles, the first time each nest is worked out
  var REACH = 52, HINT = 420, GAP = 520;
  /* the other places she can stand and use something */
  var SPOT = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1 };
  var NEAR = ['Under', 'Tracks', 'Rocks', 'Leaves', 'FeederWatch', 'MothSheet', 'Hotel', 'Dip', 'WinterBath', 'Sledge', 'IcePond'];

  GG.NEST_KIT = [
    { id: 'where', name: 'Where?' },
    { id: 'shape', name: 'Shape' },
    { id: 'made', name: 'Binoculars' },
    { id: 'size', name: 'How big?' }
  ];

  GG.NESTS = {
    robin: {
      name: 'American robin', what: 'a bird',
      where: ['on a branch, low in a tree', 'On a flat branch or in a fork, in the lower half of a tree. Robins also build on gutters, eaves and outdoor lights.'],
      shape: ['a deep, round cup', 'A neat, deep cup, open at the top.'],
      made: ['grass and twigs, with a layer of mud', 'Dead grass and twigs outside, a hard layer of dried mud inside, and fine, soft grass lining the cup.'],
      size: ['15 to 20 cm across', 'About 15 to 20 cm across, and 8 to 15 cm high.'],
      tell: 'A deep cup of grass with a layer of mud inside, low in a tree.',
      facts: [
        'The mother robin chooses the place, often on a branch hidden just under thick leaves.',
        'She builds it from the inside out, pressing grass and twigs into a cup shape with the wrist of one wing.',
        'Then she makes it strong with soft mud from worm casts, and lines it with fine, dry grass.'
      ],
      alike: ['dove', 'swallow', 'magpie'],
      place: { types: { tree: 1 }, biomes: { garden: 1, meadow: 1 } }
    },
    dove: {
      name: 'Mourning dove', what: 'a bird',
      where: ['on a branch, in a fruit tree or an evergreen', 'On a branch among thick leaves, in an evergreen, a fruit tree or a cottonwood. In the West, they often nest on the ground too.'],
      shape: ['a thin, flat platform', 'A flat, flimsy platform, hardly a cup at all.'],
      made: ['twigs, pine needles and grass', 'Pine needles, twigs and grass stems, with no soft lining at all.'],
      size: ['about 20 cm across', 'About 20 cm across.'],
      tell: 'A thin, flat, flimsy platform of twigs and pine needles.',
      facts: [
        'The male brings each twig to the female, and hands it to her while standing on her back! She weaves it into place.',
        'It takes them only 2 to 4 days to build.',
        'Mourning doves sometimes use their own old nest again, or one that another kind of bird left behind.'
      ],
      alike: ['robin', 'hawk', 'swallow'],
      place: { types: { appleTree: 1 } }
    },
    magpie: {
      name: 'Black-billed magpie', what: 'a bird',
      where: ['in a tree or a big bush', 'In a tree or a tall bush. Magpies also build on power poles and in old, empty buildings.'],
      shape: ['a huge ball with a roof', 'A huge, round heap of sticks with a roof of sticks over the top.'],
      made: ['sticks outside, a mud cup inside', 'Sticks on the outside. Hidden inside, under the roof, is a cup of mud lined with grass.'],
      size: ['about 75 cm high', 'Usually about 75 cm high and 50 cm wide, though some are much bigger or smaller.'],
      tell: 'A huge ball of sticks with a roof on top, and a mud cup hidden inside.',
      facts: [
        'The two birds choose the place together. Sometimes they cannot agree, and each starts a nest in a different spot!',
        'The male gathers the sticks for the outside, and the female makes the mud cup inside and lines it with grass.'
      ],
      alike: ['hawk', 'squirrel', 'robin'],
      place: { types: { garryOak: 1, tree: 1 }, biomes: { savanna: 1, meadow: 1 } }
    },
    oriole: {
      name: 'Bullock\u2019s oriole', what: 'a bird',
      where: ['hanging from the tip of a thin branch', 'Hanging from the very end of a thin, bendy branch, often in a cottonwood or a willow near water, about 3 to 8 metres up.'],
      shape: ['a hanging bag', 'A deep bag, shaped like a gourd, hanging down from the branch, with a small way in at the top.'],
      made: ['hair, grass and string, woven tight', 'Hair, grass, string or wool, woven tightly together, and lined with soft feathers.'],
      size: ['often about 10 cm deep', 'Usually a little under 10 cm deep, but some hang nearly 40 cm long.'],
      tell: 'A woven bag hanging from the tip of a bendy branch.',
      facts: [
        'The mother weaves it, mostly on her own, poking each fibre through and pulling it tight with her beak, a bit like knitting. It can take her up to 15 days.',
        'Hanging from the tip of a bendy branch helps keep the eggs out of reach of hungry animals.',
        'Oriole nests are strong. In one study, 85 out of every 100 were still hanging a year later.'
      ],
      alike: ['hornet', 'swallow', 'robin'],
      place: { types: { willow: 1 } }
    },
    hawk: {
      name: 'Red-tailed hawk', what: 'a bird',
      where: ['at the very top of a tall tree', 'High in the top of a tall tree, with a view all round, sometimes as high as 36 metres up. Some build on cliff ledges instead.'],
      shape: ['a tall, wide heap', 'A big, tall pile with a shallow bowl in the middle.'],
      made: ['dry sticks, the bowl lined with bark', 'Dry sticks, with the bowl lined with strips of bark, fresh green leaves and dry plants.'],
      size: ['up to 2 metres high', 'Up to 2 metres high and 90 cm across: taller than most grown-ups!'],
      tell: 'A huge pile of sticks at the very top of a tall tree.',
      facts: [
        'Both parents build it, in 4 to 7 days.',
        'A pair may build a new nest, or fix up one they used in earlier years.',
        'Red-tailed hawks choose high places with a big view over the land around.'
      ],
      alike: ['magpie', 'squirrel', 'dove'],
      place: { types: { pine: 1 } }
    },
    squirrel: {
      name: 'Fox squirrel', what: 'not a bird at all!',
      where: ['in a fork, high in a tree', 'In a strong fork of a tree\u2019s trunk or branches, usually 6 to 12 metres up.'],
      shape: ['a messy, round ball', 'A round, rather messy ball, with the way in at the bottom, facing the trunk.'],
      made: ['mostly dead leaves', 'Mostly dead leaves, still on their twigs, woven together. Inside, it is lined with moss, grass or shredded bark.'],
      size: ['30 to 60 cm across', 'About 30 to 60 cm across.'],
      tell: 'A messy ball of dead leaves in a fork, high in a tree. Leaves mean a squirrel!',
      facts: [
        'It is called a drey. A squirrel cuts twigs with the leaves still on and weaves them into a warm, waterproof home.',
        'The way in is usually at the bottom, facing the trunk, to keep the rain out.',
        'One squirrel may use up to nine different homes in a year. A hole in a tree is its favourite, when it can find one.'
      ],
      alike: ['magpie', 'hawk', 'hornet'],
      place: { types: { tree: 1 }, biomes: { forest: 1 } }
    },
    hornet: {
      name: 'Bald-faced hornet', what: 'not a bird: a wasp!',
      where: ['hanging in a bush or a tree', 'Hanging in a bush, usually at least a metre off the ground, or high in a tree, or under the edge of a roof.'],
      shape: ['a closed, grey oval', 'A closed oval ball, shaped like an American football.'],
      made: ['grey paper', 'Thin grey paper, made from chewed-up wood.'],
      size: ['up to 60 cm high', 'Up to 60 cm high and 45 cm across.'],
      tell: 'A grey paper ball hanging in a bush. Paper means wasps, not birds!',
      facts: [
        'A queen wasp starts it. She chews up old, rotting wood and mixes it with her spit to make the paper.',
        'Bald-faced hornets are not true hornets. They are a kind of yellowjacket.',
        'In winter it is empty. The workers and the old queen die of old age or the cold, and only the new queens live through the winter, hidden away somewhere else.',
        'A hornet nest is never used again. A new one is built from nothing every year.'
      ],
      alike: ['squirrel', 'oriole', 'magpie'],
      place: { types: { bush: 1 }, biomes: { meadow: 1, garden: 1, forest: 1, glade: 1 } }
    },
    swallow: {
      name: 'Barn swallow', what: 'a bird',
      where: ['on a wall, under a roof', 'Stuck to a beam or a wall under the roof of a barn or a shed, or under a bridge.'],
      shape: ['a cup, or half a cup', 'A cup on a beam, or half a cup stuck flat to a wall.'],
      made: ['little balls of mud', 'Little balls of mud mixed with grass, lined with grass and then feathers.'],
      size: ['about 8 cm across', 'About 8 cm across at the top, and 5 cm deep.'],
      tell: 'A small cup of mud balls stuck to a wall, under a roof.',
      facts: [
        'Both parents build it, carrying mud in their beaks and often mixing it with grass stems to make little pellets.',
        'A pair may use an old nest again. They clean out the old feathers and add new mud to the rim.',
        'They will not use an old nest that is full of mites.'
      ],
      alike: ['robin', 'oriole', 'dove'],
      place: { types: { coop: 1 } }
    }
  };
  var ORDER = ['robin', 'dove', 'magpie', 'oriole', 'hawk', 'squirrel', 'hornet', 'swallow'];
  /* the order they are given places: the rarest kind of place first */
  var PLACE_ORDER = ['swallow', 'oriole', 'dove', 'magpie', 'hawk', 'robin', 'squirrel', 'hornet'];

  GG.NEST_RULES = [
    'Winter is the best time to look. Once the leaves have dropped, the nests that were hidden all summer are easy to see.',
    'Look, but never touch or take a nest. In the United States it is against the law to collect or keep the nests of most wild birds, even empty ones, without a special permit.',
    'Most old nests will never be used again.',
    'Your clues are where it is, its shape, what it is made of and how big it is. Lots of leaves means a squirrel, and grey paper means wasps!',
    'Never go near a wasp nest in summer. Tell a grown-up instead.'
  ];

  function N(id) { return GG.NESTS[id]; }
  function winter() { return !!(GG.Snow && GG.Snow.season()); }
  function lc(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  /* "An American robin", "A barn swallow", "Bald-faced hornets" */
  function aName(id) {
    return { robin: 'An American robin', dove: 'A mourning dove', magpie: 'A black-billed magpie', oriole: 'A Bullock\u2019s oriole',
      hawk: 'A red-tailed hawk', squirrel: 'A fox squirrel', hornet: 'Bald-faced hornets', swallow: 'A barn swallow' }[id];
  }

  var Ne = GG.Nests = {
    open_: false, cur: null, view: null, spots: null, _built: null,
    _entries: [],

    /* ---------- the saved part ---------- */
    data: function () {
      var d = GG.Save.data;
      if (!d.nests || typeof d.nests !== 'object') d.nests = {};
      var D = d.nests;
      if (!D.seen || typeof D.seen !== 'object') D.seen = {};
      return D;
    },
    peek: function () {
      var D = GG.Save.data.nests;
      return D && typeof D === 'object' && D.seen ? D : null;
    },
    has: function (id) { var D = this.peek(); return !!(D && D.seen[id] > 0); },
    foundCount: function () { var self = this; return ORDER.filter(function (id) { return self.has(id); }).length; },
    kinds: function () { return ORDER.slice(); },
    info: function (id) { return N(id); },

    /* ---------- where the nests are ---------- */
    /* Once for each build of the island: a tree (or the coop) of the right
       kind for each nest, with room in front to stand and look up, away
       from the other spots she uses and from the other nests. */
    all: function () {
      var W = GG.World;
      if (!W || !W.props) return [];
      if (this.spots && this._built === W.props) return this.spots;
      /* v1.81.1: a job, one kind of nest after another; here done at once
         (going on from the title's job if it was part way through) */
      var J = this._aj;
      if (!J || J.props !== W.props || J.n !== W.props.length) J = this._allJob();
      this._allKinds(J, 1e9);
      return this._allDone(J);
    },
    /* v1.81.1: on the title (main.js WARM_CACHES), the setting up in one
       step and then one kind of nest a frame, so no one frame has them all
       to place. Each kind is placed in the same order, from the same props
       and the same places as before, so every nest is where it would be;
       if the props change part way, it starts again. */
    warmAll: function () {
      var W = GG.World;
      if (!W || !W.props) return false;
      if (this.spots && this._built === W.props) return false;
      var J = this._aj;
      if (!J || J.props !== W.props || J.n !== W.props.length) { this._aj = this._allJob(); return true; }
      if (!this._allKinds(J, 1)) return true;
      this._allDone(J);
      return false;
    },
    _allDone: function (J) {
      var self = this;
      this._aj = null;
      this._built = J.props;
      this.spots = J.out;
      J.out.forEach(function (s) { var p = self.nestAt(s); s.nx = p.x; s.ny = p.y; s.ns = p.s; });
      return J.out;
    },
    _allJob: function () {
      var W = GG.World, H = W.HOUSE;
      var S = (GG.Yard && GG.Yard.SLOTS) || [];
      var leafTree = new Set((W.leafSpots || []).map(function (p) { return p.tx + ',' + p.ty; }));
      var keep = [];
      var sh = GG.Shadow && GG.Shadow.where ? GG.Shadow.where() : null;
      var bd = GG.SnowDepth && GG.SnowDepth.where ? GG.SnowDepth.where() : null;
      if (sh) keep.push([sh.x, sh.y, 220]);
      if (bd) keep.push([bd.x, bd.y, 220]);
      if (H) keep.push([H.x, H.y, 380]);
      (GG.UnderSnow && GG.UnderSnow.holes ? GG.UnderSnow.holes() : []).forEach(function (h) { keep.push([h.x, h.y, 160]); });
      var spotProps = W.props.filter(function (q) { return SPOT[q.type] === 1; });
      /* v1.56.1: each tree's place is worked out once and kept for the
         other nests, not looked up again for every kind of nest */
      var BM = new Array(W.props.length);
      /* v1.59.1: the props that could hold any nest, picked out once (in
         the same order) instead of every kind going through all of them */
      var anyT = {}, TI = [];
      PLACE_ORDER.forEach(function (id) { for (var ty in N(id).place.types) anyT[ty] = 1; });
      for (var n0 = 0; n0 < W.props.length; n0++) if (anyT[W.props[n0].type]) TI.push(n0);
      return { props: W.props, n: W.props.length, out: [], S: S, leafTree: leafTree, keep: keep, spotProps: spotProps, BM: BM, TI: TI, k: 0 };
    },
    /* up to kinds more kinds of nest; true once all are placed */
    _allKinds: function (J, kinds) {
      var W = GG.World, out = J.out, S = J.S, leafTree = J.leafTree, keep = J.keep, spotProps = J.spotProps, BM = J.BM, TI = J.TI;
      function fits(x, y, strict) {
        var i;
        if (x < 140 || y < 140 || x > W.W - 140 || y > W.H - 140) return false;
        for (i = 0; i < keep.length; i++) if (Math.hypot(keep[i][0] - x, keep[i][1] - y) < keep[i][2]) return false;
        for (i = 0; i < out.length; i++) if (Math.hypot(out[i].x - x, out[i].y - y) < GAP) return false;
        if (strict) for (i = 0; i < spotProps.length; i++) {
          var q = spotProps[i];
          if (Math.abs(q.x - x) < 170 && q.y > y - 170 && q.y < y + 140) return false;
        }
        for (i = 0; i < S.length; i++) {
          var s = S[i];
          if (x > s.cx - s.mw / 2 - 50 && x < s.cx + s.mw / 2 + 50 && y > s.by - s.mh - 140 && y < s.by + 50) return false;
        }
        for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) {
          if (W.isWater(x + a * 16, y + b * 10) || W.blocked(x + a * 12, y + b * 8, 6)) return false;
        }
        if (W.onBridge && W.onBridge(x, y, 30)) return false;
        /* and nothing else she can use from there, so the button is the nest's */
        var Pt = { x: x, y: y, dir: 'up', speed: 0 };
        for (i = 0; i < NEAR.length; i++) {
          var M = GG[NEAR[i]];
          try { if (M && M.near && M.near(Pt)) return false; } catch (e) { /* not ready yet */ }
        }
        return true;
      }
      for (; J.k < PLACE_ORDER.length && kinds > 0; J.k++, kinds--) {
        var id = PLACE_ORDER[J.k];
        var R = N(id), PL = R.place, cand = [];
        for (var ti = 0; ti < TI.length; ti++) {
          var n = TI[ti], q = W.props[n];
          if (!PL.types[q.type] || leafTree.has(q.x + ',' + q.y)) continue;
          if (PL.biomes) {
            var bm = BM[n];
            if (bm === undefined) bm = BM[n] = W.biomeAt(q.x, q.y);
            if (!PL.biomes[bm]) continue;
          }
          cand.push([GG.hash2(Math.round(q.x), Math.round(q.y), 5471 + id.length), q]);
        }
        cand.sort(function (a, b) { return a[0] - b[0]; });
        var got = null;
        for (var pass = 0; pass < 2 && !got; pass++) {
          for (var k = 0; k < cand.length && !got; k++) {
            var t = cand[k][1], off = (t.rad || 8) + (t.type === 'appleTree' ? 64 : (t.type === 'coop' ? 26 : 18));
            var side = t.type === 'coop' ? 0 : (GG.hash2(Math.round(t.x), Math.round(t.y), 5481) < 0.5 ? 1 : -1);
            var x = Math.round(t.x + side * off * 0.35), y = Math.round(t.y + off);
            if (fits(x, y, pass === 0)) got = { id: id, x: x, y: y, t: t, side: side || 1 };
          }
        }
        if (got) out.push(got);
      }
      return J.k >= PLACE_ORDER.length;
    },
    /* where the nest itself sits on its tree, in the world */
    nestAt: function (s) {
      var t = s.t, r = t.r, sd = s.side;
      switch (s.id) {
        case 'robin': return { x: t.x + sd * r * 0.34, y: t.y - r * 0.62, s: r * 0.34 };
        case 'squirrel': return { x: t.x - sd * r * 0.22, y: t.y - r * 1.62, s: r * 0.46 };
        case 'dove': return { x: t.x + sd * r * 0.3, y: t.y - r * 0.86, s: r * 0.44 };
        case 'magpie': return { x: t.x + sd * r * 0.2, y: t.y - r * 1.05, s: r * 0.42 };
        case 'oriole': return { x: t.x + sd * r * 0.74, y: t.y - r * 0.62, s: r * 0.26 };
        case 'hawk': return { x: t.x, y: t.y - r * 1.92, s: r * 0.6 };
        case 'hornet': return { x: t.x + sd * r * 0.16, y: t.y - r * 0.72, s: r * 0.5 };
        case 'swallow': return { x: t.x + r * 0.45, y: t.y - r * 0.86, s: r * 0.3 };
      }
      return { x: t.x, y: t.y - r, s: r * 0.3 };
    },
    near: function (P) {
      if (!winter()) return null;
      var L = this.all();
      for (var i = 0; i < L.length; i++) {
        var s = L[i], dx = P.x - s.x, dy = (P.y - s.y) * 1.2;
        if (dx * dx + dy * dy < REACH * REACH) return s;
      }
      return null;
    },
    at: function (x, y) {
      if (!winter()) return null;
      var L = this.all();
      for (var i = 0; i < L.length; i++) {
        var s = L[i];
        if (Math.abs(x - s.nx) < s.ns * 0.8 + 6 && Math.abs(y - s.ny) < s.ns * 0.8 + 6) return s;
      }
      return null;
    },
    front: function (s) { return { x: s.x, y: s.y + 4 }; },
    labelOf: function () { return ['LOOK UP', 'at the nest']; },
    promptOf: function (s) {
      return s && this.has(s.id) ? 'Tap to look at the ' + N(s.id).name.toLowerCase() + '\u2019s nest again' :
        'An old nest, up in the branches! Tap to work out who built it';
    },
    update: function (dt) {
      if (!winter() || !GG.World) return;
      var D = this.peek();
      if (D && D.hinted) return;
      this._hintT = (this._hintT || 0) - dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var P = GG.Player, L = this.all();
      if (!P || GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      for (var i = 0; i < L.length; i++) {
        if (Math.hypot(P.x - L[i].x, P.y - L[i].y) < HINT) {
          this.data().hinted = true;
          GG.Save.save();
          GG.UI.toast('Look up! In winter the leaves are down, so old nests are easy to spot. There is one in a tree near you.', 6000);
          return;
        }
      }
    },

    /* ---------- in the world: on its tree, drawn just after the tree ---------- */
    collect: function (list, cam) {
      if (!winter() || !cam) return;
      var L = this.all(), vw = GG.view.w, vh = GG.view.h, n = 0;
      for (var i = 0; i < L.length; i++) {
        var s = L[i];
        if (s.nx < cam.x - 80 || s.nx > cam.x + vw + 80 || s.ny < cam.y - 80 || s.t.y > cam.y + vh + 140) continue;
        var e = this._entries[n] || (this._entries[n] = { y: 0, nest: null });
        e.y = s.t.y + 0.5; e.nest = s;
        list.push(e);
        n++;
      }
    },
    drawEntry: function (c, d, cam, ghost) {
      var s = d.nest, img = this.sprite(s.id, s.ns);
      if (!img) return;
      if (ghost) { c.save(); c.globalAlpha = 0.6; }
      c.drawImage(img, s.nx - cam.x - img._ox, s.ny - cam.y - img._oy, img._w, img._h);
      if (ghost) c.restore();
    },
    /* each nest drawn once, at twice the size, and kept */
    _spr: {},
    sprite: function (id, sz) {
      var k = id + ':' + Math.round(sz);
      if (this._spr[k]) return this._spr[k];
      if (typeof document === 'undefined') return null;
      var pad = sz * 1.4, w = Math.ceil(sz * 2 + pad * 2), h = Math.ceil(sz * 2.4 + pad * 2);
      var cv = document.createElement('canvas');
      cv.width = w * 2; cv.height = h * 2;
      var g = cv.getContext('2d');
      g.scale(2, 2);
      drawNest(g, id, w / 2, h / 2, sz, 1, true);
      cv._w = w; cv._h = h; cv._ox = w / 2; cv._oy = h / 2;
      this._spr[k] = cv;
      return cv;
    },

    /* ---------- the card ---------- */
    open: function (s) {
      if (!s || !N(s.id)) return;
      var R = N(s.id), alike = (R.alike || []).filter(function (a) { return !!N(a) && a !== s.id; });
      var h = GG.hash2(GG.Time.day, ORDER.indexOf(s.id), 5491);
      var two = alike.length > 2 ? (h < 0.5 ? alike.slice(0, 2) : [alike[0], alike[2]]) : alike.slice(0, 2);
      var opts = two.slice();
      opts.splice(Math.floor(GG.hash2(GG.Time.day, ORDER.indexOf(s.id), 5492) * (opts.length + 1)) % (opts.length + 1), 0, s.id);
      var solved = this.has(s.id);
      this.cur = { s: s, id: s.id, opts: opts, wrong: {}, solved: solved, said: '', fresh: false, used: {}, tool: null };
      this.view = solved ? s.id : null;
      this.open_ = true;
      this.bind();
      this.render();
      GG.UI.open('screen-nests');
      var body = document.querySelector('#screen-nests .body');
      if (body) body.scrollTop = 0;
    },
    act: function (s) {
      GG.Input.clearTarget();
      GG.Sfx.click();
      var P = GG.Player;
      if (P) { P.dir = 'up'; P.angle = -Math.PI / 2; }
      this.open(s);
    },
    close: function () { this.open_ = false; this.cur = null; this.view = null; },
    test: function (tool) {
      var c = this.cur;
      if (!c) return;
      GG.Sfx.click();
      c.tool = c.tool === tool ? null : tool;
      c.used[tool] = true;
      this.render();
    },
    pick: function (id) {
      var c = this.cur;
      if (!c || c.solved || c.wrong[id]) return;
      if (id !== c.id) {
        c.wrong[id] = true;
        GG.Sfx.click();
        c.said = 'Not ' + lc(aName(id)) + '. Theirs is ' + lc(N(id).tell) + ' Try another clue!';
        this.render();
        return;
      }
      var D = this.data();
      c.solved = true;
      var first = !(D.seen[c.id] > 0);
      D.seen[c.id] = (D.seen[c.id] || 0) + 1;
      c.fresh = first;
      if (first) GG.Save.data.sparkles += PAY;
      c.said = 'Yes! ' + (c.id === 'squirrel' ? 'A fox squirrel made it. It is not a bird at all!' :
        (c.id === 'hornet' ? 'Bald-faced hornets made it: wasps, not birds!' : aName(c.id) + ' built it.')) +
        (first ? ' It is in your nest notebook now. \u2726 +' + PAY : ' You know this one.');
      this.view = c.id;
      GG.Save.save();
      if (first && GG.Sfx.coin) GG.Sfx.coin(); else GG.Sfx.click();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      this.render();
    },
    show: function (id) {
      if (!this.has(id)) return;
      GG.Sfx.click();
      this.view = id;
      this.render();
      var box = $('ns-info');
      if (box && box.scrollIntoView) { try { box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* old browsers */ } }
    },
    render: function () {
      var c = this.cur, self = this;
      if (!this.open_ || !c || !$('screen-nests')) return;
      var D = this.peek() || this.data(), R = N(c.id);
      this.drawStage($('ns-stage'), c.id, c.tool);
      $('ns-kick').textContent = c.solved ? (c.fresh ? 'New nest for your notebook!' : 'Nest worked out') : 'An old nest in winter';
      $('ns-kick').classList.toggle('new', !!(c.solved && c.fresh));
      $('ns-q').textContent = c.solved ? R.name + (R.what !== 'a bird' ? ' (' + R.what.replace(/!$/, '') + ')' : '') : 'Who built this nest?';
      $('ns-hint').textContent = c.solved ? R.tell : 'Look as long as you like, but never touch. Try each clue, then pick who built it.';

      var kl = $('ns-kit');
      kl.innerHTML = '';
      GG.NEST_KIT.forEach(function (K) {
        var b = GG.el('button', 'btn lf-tool' + (c.tool === K.id ? ' on' : '') + (c.used[K.id] ? ' used' : ''));
        var ic = document.createElement('canvas'); ic.width = 64; ic.height = 64; ic.className = 'lf-ico';
        self.drawIcon(ic, K.id);
        b.appendChild(ic);
        b.appendChild(GG.el('span', 'lf-tname', K.name));
        b.addEventListener('click', function () { self.test(K.id); });
        kl.appendChild(b);
      });
      var nl = $('ns-notes');
      nl.innerHTML = '';
      GG.NEST_KIT.forEach(function (K) {
        if (!c.used[K.id]) return;
        var li = GG.el('li', c.tool === K.id ? 'on' : '');
        li.appendChild(GG.el('b', null, K.name + ' '));
        li.appendChild(document.createTextNode(R[K.id][1]));
        nl.appendChild(li);
      });
      nl.style.display = nl.children.length ? '' : 'none';

      var acts = $('ns-acts');
      acts.innerHTML = '';
      c.opts.forEach(function (id) {
        var right = c.solved && id === c.id;
        var b = GG.el('button', 'btn lf-pick' + (c.wrong[id] ? ' wrong' : '') + (right ? ' right' : ''));
        if (c.wrong[id] || c.solved) b.disabled = true;
        b.appendChild(GG.el('span', 'lf-who', N(id).name));
        if (c.wrong[id]) b.appendChild(GG.el('span', 'lf-mark', '\u2717'));
        if (right) b.appendChild(GG.el('span', 'lf-mark', '\u2713'));
        b.addEventListener('click', function () { self.pick(id); });
        acts.appendChild(b);
      });
      var say = $('ns-say');
      say.textContent = c.said;
      say.className = c.solved ? 'yes' : (c.said ? 'no' : '');
      say.style.display = c.said ? '' : 'none';
      var back = $('ns-back');
      if (back) back.textContent = c.solved ? 'Leave the nest and go on' : 'Back to the garden';

      var v = this.view, info = $('ns-info');
      if (!v) info.style.display = 'none';
      else {
        var V = N(v), n = D.seen[v] || 0;
        info.style.display = '';
        this.drawPic($('ns-pic'), v, false);
        $('ns-name').textContent = V.name;
        $('ns-kind').textContent = V.what === 'a bird' ? 'Its nest' : 'Its nest: ' + V.what;
        $('ns-tell').textContent = V.tell;
        var tb = $('ns-table');
        tb.innerHTML = '';
        GG.NEST_KIT.forEach(function (K) {
          var row = GG.el('div', 'rk-trow');
          row.appendChild(GG.el('span', 'rk-tk', K.name === 'Binoculars' ? 'Made of' : K.name));
          row.appendChild(GG.el('span', 'rk-tv', V[K.id][0]));
          tb.appendChild(row);
        });
        var fl = $('ns-facts');
        fl.innerHTML = '';
        V.facts.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
        $('ns-book').textContent = 'Worked out ' + (n === 1 ? 'once' : n + ' times') + '.';
      }

      var rl = $('ns-rules');
      if (!rl.children.length) GG.NEST_RULES.forEach(function (r) { rl.appendChild(GG.el('li', '', r)); });

      var ll = $('ns-kinds'), got = 0;
      ll.innerHTML = '';
      ORDER.forEach(function (id) {
        var has = D.seen[id] > 0;
        if (has) got++;
        var row = GG.el('div', 'favrow lfrow nsrow' + (has ? ' done' : '') + (v === id ? ' on' : ''));
        var cv = document.createElement('canvas'); cv.width = 112; cv.height = 112;
        self.drawPic(cv, id, !has);
        row.appendChild(cv);
        var tx = GG.el('div', 'grow');
        tx.appendChild(GG.el('div', 'who', has ? (D.seen[id] === 1 ? 'worked out once' : 'worked out ' + D.seen[id] + ' times') : 'not found yet'));
        tx.appendChild(GG.el('div', 'what', has ? N(id).name : '???'));
        tx.appendChild(GG.el('div', 'why', has ? N(id).tell : 'Somewhere on the island, in winter. Look up!'));
        row.appendChild(tx);
        row.appendChild(GG.el('div', 'tick', has ? '\u2713' : '?'));
        if (has) row.addEventListener('click', function () { self.show(id); });
        ll.appendChild(row);
      });
      $('ns-count').textContent = got + ' of ' + ORDER.length + ' nests worked out.';
    },

    /* ---------- pictures ---------- */
    drawPic: function (cv, id, grey) {
      if (!cv) return;
      var c = cv.getContext('2d'), W = cv.width, H = cv.height;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, H);
      c.fillStyle = grey ? '#ecebe6' : '#e4eef4';
      GG.roundRect(c, 2, 2, W - 4, H - 4, 14); c.fill();
      c.save();
      if (grey) c.filter = 'grayscale(1) opacity(0.35)';
      var sz = id === 'oriole' ? W * 0.17 : (id === 'swallow' ? W * 0.3 : (id === 'hornet' ? W * 0.28 : W * 0.32));
      drawNest(c, id, W / 2, H * (id === 'oriole' ? 0.68 : 0.55), sz, 1, false);
      c.restore();
      if (grey) {
        c.fillStyle = 'rgba(120,110,100,0.85)'; c.font = '900 ' + Math.round(W * 0.36) + 'px system-ui, sans-serif';
        c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('?', W / 2, H / 2 + 2);
      }
    },
    drawIcon: function (cv, tool) {
      var c = cv.getContext('2d'), W = cv.width;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, W);
      c.save();
      c.scale(W / 64, W / 64);
      c.lineCap = 'round'; c.lineJoin = 'round';
      if (tool === 'where') {
        c.strokeStyle = '#6e5038'; c.lineWidth = 4;
        c.beginPath(); c.moveTo(30, 60); c.lineTo(30, 14); c.moveTo(30, 34); c.lineTo(14, 20); c.moveTo(30, 28); c.lineTo(48, 12); c.stroke();
        c.fillStyle = '#8a6a44'; c.beginPath(); c.ellipse(42, 18, 9, 5, 0, 0, Math.PI); c.fill();
        c.strokeStyle = '#d23a32'; c.lineWidth = 3.5;
        c.beginPath(); c.moveTo(56, 44); c.lineTo(46, 26); c.moveTo(46, 26); c.lineTo(45, 35); c.moveTo(46, 26); c.lineTo(54, 30); c.stroke();
      } else if (tool === 'shape') {
        c.setLineDash([5, 4]); c.strokeStyle = '#3f6fb5'; c.lineWidth = 3;
        c.beginPath(); c.ellipse(32, 34, 22, 15, 0, 0, TAU); c.stroke();
        c.setLineDash([]);
        c.fillStyle = '#8a6a44'; c.beginPath(); c.moveTo(16, 30); c.quadraticCurveTo(32, 52, 48, 30); c.closePath(); c.fill();
        c.fillStyle = '#5a4028'; c.beginPath(); c.ellipse(32, 30, 16, 4, 0, 0, TAU); c.fill();
      } else if (tool === 'made') {
        c.fillStyle = '#3a4048';
        c.beginPath(); c.arc(20, 34, 14, 0, TAU); c.arc(44, 34, 14, 0, TAU); c.fill();
        c.fillRect(20, 24, 24, 10);
        c.fillStyle = '#9fc8e6';
        c.beginPath(); c.arc(20, 36, 9, 0, TAU); c.arc(44, 36, 9, 0, TAU); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.7)';
        c.beginPath(); c.arc(17, 33, 3, 0, TAU); c.arc(41, 33, 3, 0, TAU); c.fill();
      } else if (tool === 'size') {
        c.fillStyle = '#f4d64a'; c.fillRect(6, 26, 52, 14);
        c.strokeStyle = '#c9a830'; c.lineWidth = 1.5; c.strokeRect(6, 26, 52, 14);
        c.fillStyle = '#3a2e14';
        for (var i = 0; i <= 10; i++) c.fillRect(8 + i * 4.8, 26, 1.2, i % 5 === 0 ? 9 : 5);
      }
      c.restore();
    },
    /* looking up at the nest: close up, or the whole tree with "Where?" */
    drawStage: function (cv, id, tool) {
      if (!cv) return;
      var c = cv.getContext('2d'), W = cv.width, H = cv.height, R = N(id), rnd = GG.mulberry32(ORDER.indexOf(id) * 977 + 31);
      c.setTransform(1, 0, 0, 1, 0, 0);
      var g = c.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#b9d4e8'); g.addColorStop(1, '#eef4f7');
      c.fillStyle = g; c.fillRect(0, 0, W, H);
      var caption = '';
      if (tool === 'where') {
        drawWhere(c, id, W, H, rnd);
        caption = 'Where? ' + R.where[0];
      } else {
        var at = closeUp(c, id, W, H, rnd);
        if (tool === 'shape') {
          caption = 'Shape: ' + R.shape[0];
          c.save(); c.setLineDash([8, 6]); c.strokeStyle = '#3f6fb5'; c.lineWidth = 3;
          c.beginPath(); c.ellipse(at.x, at.y + at.oy, at.rx + 14, at.ry + 14, 0, 0, TAU); c.stroke();
          c.restore();
        } else if (tool === 'made') {
          caption = 'Made of: ' + R.made[0];
          /* through the binoculars: two round views of the nest, much closer */
          var bx = W - 150, by = 112, br = 62;
          c.save();
          c.beginPath(); c.arc(bx - br * 0.56, by, br, 0, TAU); c.arc(bx + br * 0.56, by, br, 0, TAU); c.clip();
          c.fillStyle = '#e8eef2'; c.fillRect(bx - 140, by - 80, 280, 160);
          drawNest(c, id, bx + (at.x - bx) * 0, by + (id === 'oriole' ? 80 : 30), at.s * 3, 1, false);
          c.restore();
          c.strokeStyle = '#2e343a'; c.lineWidth = 7;
          c.beginPath(); c.arc(bx - br * 0.56, by, br, 0, TAU); c.stroke();
          c.beginPath(); c.arc(bx + br * 0.56, by, br, 0, TAU); c.stroke();
        } else if (tool === 'size') {
          caption = 'How big? ' + R.size[0];
          /* a bar across it, or up its side for one measured high or deep */
          var up = /high|deep/.test(R.size[0]), lx, ly;
          c.strokeStyle = '#a0560e'; c.lineWidth = 3;
          c.beginPath();
          if (up) {
            var xb = at.x + at.rx + 24, ya = at.y + at.oy - at.ry, yb = at.y + at.oy + at.ry;
            c.moveTo(xb - 8, ya); c.lineTo(xb + 8, ya); c.moveTo(xb, ya); c.lineTo(xb, yb); c.moveTo(xb - 8, yb); c.lineTo(xb + 8, yb);
            lx = xb + 14; ly = (ya + yb) / 2;
          } else {
            var x0 = at.x - at.rx, x1 = at.x + at.rx, y0 = Math.min(H - 70, at.y + at.oy + at.ry + 16);
            c.moveTo(x0, y0 - 8); c.lineTo(x0, y0 + 8); c.moveTo(x0, y0); c.lineTo(x1, y0); c.moveTo(x1, y0 - 8); c.lineTo(x1, y0 + 8);
            lx = (x0 + x1) / 2; ly = y0 + 18;
          }
          c.stroke();
          c.font = '900 16px system-ui, sans-serif'; c.textBaseline = 'middle';
          var lw = c.measureText(R.size[0]).width + 16;
          if (!up) lx -= lw / 2;
          if (lx + lw > W - 6) lx = W - 6 - lw;
          c.fillStyle = 'rgba(255,255,255,0.9)'; GG.roundRect(c, lx, ly - 13, lw, 26, 9); c.fill();
          c.fillStyle = '#7a3e08'; c.textAlign = 'left';
          c.fillText(R.size[0], lx + 8, ly + 1);
        }
      }
      if (caption) {
        c.font = '800 17px system-ui, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
        var tw = Math.min(W - 20, c.measureText(caption).width + 24);
        c.fillStyle = 'rgba(255,255,255,0.88)'; GG.roundRect(c, 10, H - 40, tw, 30, 10); c.fill();
        c.fillStyle = '#2a3a2a'; c.fillText(caption, 22, H - 25, W - 44);
      }
      c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      document.querySelectorAll('[data-close="screen-nests"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    },
    init: function () { this.bind(); }
  };

  /* ---------- the nests themselves ---------- */
  function strand(c, x0, y0, x1, y1, bend) {
    c.beginPath(); c.moveTo(x0, y0);
    c.quadraticCurveTo((x0 + x1) / 2 + bend, (y0 + y1) / 2 - Math.abs(bend) * 0.5, x1, y1);
    c.stroke();
  }
  /* (x, y) is the middle of the nest, s about half its width */
  function drawNest(c, id, x, y, s, k, small) {
    var rnd = GG.mulberry32(ORDER.indexOf(id) * 131 + 7), i, a, n;
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (id === 'robin') {
      /* a deep cup: grass outside, the mud layer at the rim, fine grass in it */
      c.fillStyle = '#7d5f3c';
      c.beginPath(); c.moveTo(x - s, y - s * 0.2); c.bezierCurveTo(x - s * 0.95, y + s * 0.75, x + s * 0.95, y + s * 0.75, x + s, y - s * 0.2); c.closePath(); c.fill();
      c.lineWidth = Math.max(1, s * 0.07);
      for (i = 0; i < (small ? 10 : 26); i++) {
        c.strokeStyle = i % 3 ? '#b49a64' : '#8e7244';
        var yy = y - s * 0.12 + rnd() * s * 0.6, w = s * (0.95 - (yy - y) / s * 0.4);
        strand(c, x - w * (0.4 + rnd() * 0.6), yy, x + w * (0.4 + rnd() * 0.6), yy + (rnd() - 0.5) * s * 0.2, (rnd() - 0.5) * s * 0.4);
      }
      c.fillStyle = '#5c4630';
      c.beginPath(); c.ellipse(x, y - s * 0.2, s, s * 0.26, 0, 0, TAU); c.fill();
      c.fillStyle = '#6e5236';
      c.beginPath(); c.ellipse(x, y - s * 0.17, s * 0.82, s * 0.19, 0, 0, TAU); c.fill();
      c.fillStyle = '#c9b582';
      c.beginPath(); c.ellipse(x, y - s * 0.15, s * 0.66, s * 0.13, 0, 0, TAU); c.fill();
      c.strokeStyle = '#a89262'; c.lineWidth = Math.max(0.8, s * 0.04);
      for (i = 0; i < (small ? 4 : 10); i++) { a = rnd() * TAU; strand(c, x + Math.cos(a) * s * 0.5, y - s * 0.15 + Math.sin(a) * s * 0.08, x + Math.cos(a + 1) * s * 0.5, y - s * 0.15 + Math.sin(a + 1) * s * 0.08, s * 0.1); }
    } else if (id === 'dove') {
      /* a thin, flat platform: twigs and needles crossing, sky between them */
      c.lineWidth = Math.max(1, s * 0.07);
      for (i = 0; i < (small ? 12 : 30); i++) {
        c.strokeStyle = i % 4 === 0 ? '#7f8a58' : (i % 2 ? '#8e6e48' : '#a5865c');
        var yy2 = y + (rnd() - 0.5) * s * 0.18, a2 = (rnd() - 0.5) * 0.5, L = s * (0.7 + rnd() * 0.5), cx = x + (rnd() - 0.5) * s * 0.8;
        c.beginPath(); c.moveTo(cx - Math.cos(a2) * L, yy2 - Math.sin(a2) * L); c.lineTo(cx + Math.cos(a2) * L, yy2 + Math.sin(a2) * L); c.stroke();
      }
    } else if (id === 'magpie') {
      /* a big ball of sticks with a roof */
      c.fillStyle = 'rgba(70,52,34,0.55)';
      c.beginPath(); c.ellipse(x, y, s * 0.92, s * 1.12, 0, 0, TAU); c.fill();
      c.lineWidth = Math.max(1, s * 0.06);
      n = small ? 40 : 120;
      for (i = 0; i < n; i++) {
        a = rnd() * TAU; var rr = Math.sqrt(rnd()), px = x + Math.cos(a) * rr * s * 0.85, py = y + Math.sin(a) * rr * s * 1.05;
        var b = rnd() * TAU, l = s * (0.22 + rnd() * 0.3);
        c.strokeStyle = ['#4e3a26', '#6b5134', '#7e6242', '#3e2e1e'][i % 4];
        c.beginPath(); c.moveTo(px - Math.cos(b) * l, py - Math.sin(b) * l); c.lineTo(px + Math.cos(b) * l, py + Math.sin(b) * l); c.stroke();
      }
    } else if (id === 'oriole') {
      /* a woven bag hanging from the branch, the way in near the top */
      var top = y - s * 2.2;
      c.strokeStyle = '#a89470'; c.lineWidth = Math.max(1, s * 0.08);
      c.beginPath(); c.moveTo(x - s * 0.3, top); c.lineTo(x - s * 0.2, top + s * 0.5); c.moveTo(x + s * 0.3, top); c.lineTo(x + s * 0.25, top + s * 0.5); c.stroke();
      c.fillStyle = '#bfa97e';
      c.beginPath();
      c.moveTo(x - s * 0.3, top + s * 0.3);
      c.bezierCurveTo(x - s * 0.5, top + s * 1.2, x - s * 1.05, y + s * 0.6, x, y + s * 0.95);
      c.bezierCurveTo(x + s * 1.05, y + s * 0.6, x + s * 0.5, top + s * 1.2, x + s * 0.3, top + s * 0.3);
      c.closePath(); c.fill();
      c.strokeStyle = '#9a8460'; c.lineWidth = Math.max(0.7, s * 0.05);
      for (i = 0; i < (small ? 6 : 16); i++) {
        var u = rnd();
        strand(c, x - s * (0.3 + u * 0.55), top + s * (0.5 + u * 2.3), x + s * (0.3 + rnd() * 0.5), top + s * (0.5 + rnd() * 2.5), (rnd() - 0.5) * s * 0.6);
      }
      c.fillStyle = '#3e3424';
      c.beginPath(); c.ellipse(x + s * 0.12, top + s * 0.72, s * 0.2, s * 0.13, 0.2, 0, TAU); c.fill();
    } else if (id === 'hawk') {
      /* a wide, tall pile of thick sticks */
      c.fillStyle = 'rgba(64,48,32,0.6)';
      c.beginPath(); c.ellipse(x, y, s, s * 0.55, 0, 0, TAU); c.fill();
      c.lineWidth = Math.max(1.2, s * 0.08);
      n = small ? 34 : 90;
      for (i = 0; i < n; i++) {
        a = rnd() * TAU; var r2 = Math.sqrt(rnd()), qx = x + Math.cos(a) * r2 * s * 0.95, qy = y + Math.sin(a) * r2 * s * 0.5;
        var b2 = (rnd() - 0.5) * 1.2, l2 = s * (0.3 + rnd() * 0.35);
        c.strokeStyle = ['#5a4430', '#7a6046', '#4a3624', '#8a7052'][i % 4];
        c.beginPath(); c.moveTo(qx - Math.cos(b2) * l2, qy - Math.sin(b2) * l2); c.lineTo(qx + Math.cos(b2) * l2, qy + Math.sin(b2) * l2); c.stroke();
      }
      c.fillStyle = '#6e5a3a';
      c.beginPath(); c.ellipse(x, y - s * 0.32, s * 0.5, s * 0.12, 0, 0, TAU); c.fill();
    } else if (id === 'squirrel') {
      /* a messy ball of dead leaves */
      c.fillStyle = '#5e4026';
      c.beginPath(); c.arc(x, y, s * 0.82, 0, TAU); c.fill();
      n = small ? 26 : 70;
      for (i = 0; i < n; i++) {
        a = rnd() * TAU; var r3 = Math.sqrt(rnd()) * s * 0.85;
        c.fillStyle = ['#8a5a2e', '#a0703a', '#6e4a26', '#b5864e', '#7e5432'][i % 5];
        c.save(); c.translate(x + Math.cos(a) * r3, y + Math.sin(a) * r3); c.rotate(rnd() * TAU);
        c.beginPath(); c.ellipse(0, 0, s * 0.26, s * 0.12, 0, 0, TAU); c.fill();
        c.restore();
      }
      c.strokeStyle = '#4a3420'; c.lineWidth = Math.max(1, s * 0.05);
      for (i = 0; i < (small ? 4 : 9); i++) { a = rnd() * TAU; c.beginPath(); c.moveTo(x + Math.cos(a) * s * 0.6, y + Math.sin(a) * s * 0.6); c.lineTo(x + Math.cos(a) * s * 1.1, y + Math.sin(a) * s * 1.1); c.stroke(); }
    } else if (id === 'hornet') {
      /* a closed grey paper oval, in wavy layers */
      c.fillStyle = '#a7a39a';
      c.beginPath(); c.ellipse(x, y, s * 0.7, s, 0, 0, TAU); c.fill();
      c.save();
      c.beginPath(); c.ellipse(x, y, s * 0.7, s, 0, 0, TAU); c.clip();
      c.lineWidth = Math.max(1, s * 0.07);
      for (i = -6; i <= 6; i++) {
        var yy3 = y + i * s * 0.16;
        c.strokeStyle = i % 2 ? '#8c887f' : '#c6c2b8';
        c.beginPath();
        for (var xx = x - s * 0.8; xx <= x + s * 0.8; xx += s * 0.2) c.quadraticCurveTo(xx + s * 0.1, yy3 + (i % 2 ? 1 : -1) * s * 0.07, xx + s * 0.2, yy3);
        c.stroke();
      }
      c.restore();
      c.fillStyle = 'rgba(255,255,255,0.25)';
      c.beginPath(); c.ellipse(x - s * 0.25, y - s * 0.35, s * 0.18, s * 0.35, -0.2, 0, TAU); c.fill();
    } else if (id === 'swallow') {
      /* half a cup of mud balls, stuck to the wall */
      c.fillStyle = '#7a5a3a';
      c.beginPath(); c.moveTo(x - s, y - s * 0.3); c.quadraticCurveTo(x, y + s * 1.3, x + s, y - s * 0.3); c.closePath(); c.fill();
      for (var row = 0; row < 4; row++) {
        var yr = y - s * 0.2 + row * s * 0.28, hw = s * (0.95 - row * 0.2);
        for (var px2 = x - hw; px2 <= x + hw; px2 += s * 0.24) {
          c.fillStyle = ['#8a6a48', '#9a7a56', '#6e5034'][(row + Math.round(px2)) % 3];
          c.beginPath(); c.arc(px2 + (rnd() - 0.5) * s * 0.06, yr, s * 0.14, 0, TAU); c.fill();
        }
      }
      c.strokeStyle = '#d8ccb4'; c.lineWidth = Math.max(0.8, s * 0.05);
      strand(c, x - s * 0.6, y - s * 0.36, x - s * 0.1, y - s * 0.5, s * 0.1);
      strand(c, x + s * 0.2, y - s * 0.42, x + s * 0.7, y - s * 0.34, -s * 0.1);
    }
    c.restore();
  }

  /* bare branches across the sky, and the nest close up among them */
  function bough(c, x0, y0, x1, y1, w, col) {
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x1) / 2 + (y1 - y0) * 0.08, (y0 + y1) / 2 - (x1 - x0) * 0.06, x1, y1); c.stroke();
  }
  function twiggy(c, x, y, len, ang, w, depth, rnd, col) {
    var x1 = x + Math.cos(ang) * len, y1 = y + Math.sin(ang) * len;
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.lineTo(x1, y1); c.stroke();
    if (depth <= 0 || w < 0.8) return;
    twiggy(c, x1, y1, len * (0.62 + rnd() * 0.12), ang - 0.35 - rnd() * 0.3, w * 0.66, depth - 1, rnd, col);
    twiggy(c, x1, y1, len * (0.62 + rnd() * 0.12), ang + 0.35 + rnd() * 0.3, w * 0.66, depth - 1, rnd, col);
  }
  function closeUp(c, id, W, H, rnd) {
    var B = '#5e4a3c', x = W / 2, y = H * 0.5, s = 70, oy = 0;
    if (id === 'swallow') {
      /* a shed wall of boards under the edge of a roof */
      c.fillStyle = '#b6a98c'; c.fillRect(0, 70, W, H - 70);
      c.strokeStyle = 'rgba(112,98,74,0.6)'; c.lineWidth = 2;
      for (var bx = 30; bx < W; bx += 60) { c.beginPath(); c.moveTo(bx, 70); c.lineTo(bx, H); c.stroke(); }
      c.fillStyle = '#8a9490'; c.beginPath(); c.moveTo(0, 30); c.lineTo(W, 58); c.lineTo(W, 84); c.lineTo(0, 56); c.closePath(); c.fill();
      c.fillStyle = '#6a7470'; c.fillRect(0, 70, W, 8);
      s = 56; y = 120;
      drawNest(c, id, x, y, s, 1, false);
      return { x: x, y: y, s: s, rx: s, ry: s * 0.7, oy: s * 0.3 };
    }
    if (id === 'hawk') {
      /* the top of a pine: dark needles round the nest */
      for (var i = 0; i < 9; i++) {
        var ax = rnd() * W, ay = 60 + rnd() * (H - 80);
        c.fillStyle = i % 2 ? '#2b5e40' : '#356e4a';
        c.beginPath(); c.ellipse(ax, ay, 60 + rnd() * 40, 18 + rnd() * 10, (rnd() - 0.5) * 0.4, 0, TAU); c.fill();
      }
      bough(c, 0, H * 0.72, W, H * 0.66, 12, B);
      bough(c, W * 0.3, H, W * 0.48, H * 0.6, 16, B);
      s = 110; y = H * 0.5;
    } else if (id === 'oriole' || id === 'hornet') {
      /* hanging from a twig across the top */
      bough(c, -10, 40, W + 10, 70, 9, B);
      for (var t = 0; t < 7; t++) twiggy(c, 40 + t * 80, 48 + t * 3, 40, 1.2 + rnd() * 0.6, 3, 2, rnd, B);
      if (id === 'oriole') { s = 42; y = 150; } else { s = 74; y = 150; c.strokeStyle = B; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 10, 56); c.lineTo(x, y - s * 0.9); c.stroke(); }
    } else {
      /* a fork of bare branches holding the nest */
      bough(c, x - 40, H + 10, x - 10, y + 20, 22, B);
      bough(c, x - 10, y + 24, -20, 40, 13, B);
      bough(c, x - 10, y + 24, W + 20, 30, 15, B);
      for (var u = 0; u < 8; u++) twiggy(c, rnd() * W, 20 + rnd() * 120, 46, -1.6 + (rnd() - 0.5) * 1.4, 4, 2, rnd, '#6e5a4c');
      if (id === 'robin') { s = 74; y = H * 0.5; }
      else if (id === 'dove') { s = 96; y = H * 0.52; }
      else if (id === 'magpie') { s = 84; y = H * 0.44; }
      else if (id === 'squirrel') { s = 92; y = H * 0.46; }
    }
    drawNest(c, id, x, y, s, 1, false);
    var ry = id === 'magpie' ? s * 1.1 : (id === 'hornet' ? s : (id === 'squirrel' ? s * 0.85 : (id === 'hawk' ? s * 0.55 : (id === 'oriole' ? s * 1.6 : s * 0.45))));
    if (id === 'oriole') oy = -s * 0.55;
    if (id === 'robin') oy = s * 0.15;
    var rx = id === 'hornet' ? s * 0.72 : (id === 'squirrel' ? s * 0.85 : (id === 'oriole' ? s * 0.7 : s));
    return { x: x, y: y, s: s, rx: rx, ry: ry, oy: oy };
  }
  /* "Where?": far off, the whole tree (or shed) and the nest on it */
  function drawWhere(c, id, W, H, rnd) {
    var gy = H - 50, x = W / 2, nx = x, ny = 120, ns = 14;
    c.fillStyle = '#e8eef0'; c.fillRect(0, gy, W, H - gy);
    c.fillStyle = '#d6e2e6'; c.fillRect(0, gy, W, 4);
    var B = '#5a4a3e';
    if (id === 'swallow') {
      c.fillStyle = '#b6a98c'; c.fillRect(x - 120, gy - 130, 240, 130);
      c.fillStyle = '#8a9490'; c.beginPath(); c.moveTo(x - 140, gy - 120); c.lineTo(x + 140, gy - 156); c.lineTo(x + 140, gy - 140); c.lineTo(x - 140, gy - 104); c.closePath(); c.fill();
      c.fillStyle = '#5a4a3a'; c.fillRect(x - 30, gy - 70, 50, 70);
      nx = x + 80; ny = gy - 120; ns = 10;
    } else if (id === 'hawk') {
      c.fillStyle = '#5e4630'; c.fillRect(x - 7, gy - 60, 14, 60);
      for (var k = 0; k < 5; k++) {
        var w = 100 - k * 17, yy = gy - 30 - k * 28;
        c.fillStyle = k % 2 ? '#2f6e48' : '#2a6040';
        c.beginPath(); c.moveTo(x, yy - 46); c.lineTo(x - w, yy); c.lineTo(x + w, yy); c.closePath(); c.fill();
      }
      nx = x; ny = gy - 186; ns = 16;
    } else if (id === 'hornet') {
      for (var q = 0; q < 14; q++) twiggy(c, x + (rnd() - 0.5) * 60, gy, 46 + rnd() * 24, -Math.PI / 2 + (rnd() - 0.5) * 1.6, 4, 3, rnd, B);
      nx = x + 10; ny = gy - 70; ns = 18;
    } else if (id === 'oriole') {
      twiggy(c, x - 40, gy, 110, -Math.PI / 2, 14, 4, rnd, B);
      /* the long, drooping willow twigs */
      c.strokeStyle = '#7a6a4a'; c.lineWidth = 1.5;
      for (var d = 0; d < 26; d++) { var dx = x - 200 + d * 15; c.beginPath(); c.moveTo(dx, 70 + Math.abs(d - 13) * 4); c.quadraticCurveTo(dx + 8, 140, dx + 4, 200 + (d % 4) * 10); c.stroke(); }
      nx = x + 140; ny = 150; ns = 9;
      c.strokeStyle = B; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 60, 100); c.quadraticCurveTo(x + 110, 112, nx, ny - ns * 2.2); c.stroke();
    } else {
      twiggy(c, x, gy, 100, -Math.PI / 2, 16, 5, rnd, B);
      if (id === 'robin') { nx = x + 14; ny = gy - 92; ns = 11; }
      else if (id === 'dove') { nx = x - 30; ny = gy - 140; ns = 12; }
      else if (id === 'magpie') { nx = x + 8; ny = gy - 150; ns = 18; }
      else if (id === 'squirrel') { nx = x - 6; ny = gy - 196; ns = 16; }
    }
    drawNest(c, id, nx, ny, ns, 1, true);
    /* a red ring round it */
    c.strokeStyle = '#d23a32'; c.lineWidth = 3;
    c.beginPath(); c.arc(nx, ny + (id === 'oriole' ? -ns : 0), ns * 1.9 + 8, 0, TAU); c.stroke();
  }
})(window.GG = window.GG || {});
