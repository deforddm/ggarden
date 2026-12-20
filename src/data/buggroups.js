/* Guin's Garden - v1.107: groups in the Bug Book.

   Every minibeast in the Bug Book belongs to a group, the same groups the
   minibeast key sorts them into: insects, arachnids, crustaceans, centipedes
   and millipedes, molluscs and annelid worms, and a few other animals that
   are in none of these. Most are insects, so only the others are listed
   here by name; the young insects (caterpillars, nymphs and grubs) are
   marked, because a young insect does not always show the six legs.

   Every fact was checked (December 2026):
   - ZSL Whipsnade Zoo, KS2 worksheet "Classification of Invertebrates":
     insects "6 legs, antennae, 3 body parts, some have wings"; arachnids
     "8 leg, no antennae", "2 body parts no wings"; myriapods "Lots of legs,
     lots of body parts"; crustaceans with "body in segments"; molluscs "No
     legs, soft bod, some have shells"; annelids "No legs, soft & segmented
     bodies".
   - Natural History Museum, KS2 "Classification exploration": slugs and
     snails, annelids (earthworms and leeches), insects (ants and beetles),
     arachnids (spiders and mites), crustaceans (woodlice), myriapods
     (millipedes and centipedes).
   - Missouri Department of Conservation, "Springtails": springtails have
     six legs and were long thought of as insects, but they are not insects;
     they belong in their own class, Collembola.
   Which animal is in which group follows each one's own page in the book
   (for example the horseshoe crab, "a closer cousin to spiders and
   scorpions", the sea star, "an echinoderm", and the pear slug, "a baby
   sawfly - an insect"). */
(function (GG) {
  'use strict';

  GG.BUG_GROUPS = [
    { id: 'insect', name: 'Insects', one: 'Insect', rule: 'Grown-up insects have six legs and three body parts.' },
    { id: 'arachnid', name: 'Arachnids', one: 'Arachnid', rule: 'Arachnids, like spiders, harvestmen, scorpions and mites, have eight legs.' },
    { id: 'crustacean', name: 'Crustaceans', one: 'Crustacean', rule: 'Crustaceans, like woodlice, crabs and shrimps, have bodies made in segments.' },
    { id: 'myriapod', name: 'Centipedes and millipedes', one: 'Myriapod', rule: 'Centipedes and millipedes are myriapods, with lots of legs and lots of body parts.' },
    { id: 'mollusc', name: 'Molluscs', one: 'Mollusc', rule: 'Molluscs, like snails and slugs, have soft bodies and no legs, and some have shells.' },
    { id: 'annelid', name: 'Annelid worms', one: 'Annelid worm', rule: 'Annelid worms have soft bodies made of segments, like rings, and no legs.' },
    { id: 'other', name: 'Other animals', one: 'None of these', rule: 'It is not in any of these groups: see its page to find out what it is.' }
  ];
  var BY = {};
  GG.BUG_GROUPS.forEach(function (g) { BY[g.id] = g; });
  GG.BUG_GROUP_BY_ID = BY;

  /* the ones that are not insects */
  var NOT = {
    arachnid: ['garden_spider', 'harvestman', 'cross_orbweaver', 'northern_scorpion', 'windscorpion', 'black_widow',
      'arctic_wolf_spider', 'wolf_spider', 'folding_door_spider', 'crab_spider', 'jumping_spider', 'cave_harvestman',
      'bamboo_mite', 'woodlouse_spider', 'zebra_jumper'],
    crustacean: ['pillbug', 'ghost_crab', 'sand_hopper', 'hermit_crab', 'shore_crab', 'scud', 'fairy_shrimp'],
    myriapod: ['centipede', 'millipede', 'yellow_millipede', 'cave_millipede'],
    mollusc: ['snail', 'limpet', 'periwinkle', 'sea_slug', 'banana_slug', 'sideband_snail', 'pond_snail', 'leopard_slug'],
    annelid: ['earthworm', 'ice_worm', 'leech'],
    other: ['horseshoe_crab', 'sea_star', 'anemone', 'urchin', 'snow_flea', 'arctic_springtail', 'cave_springtail',
      'garden_springtail', 'water_bear']
  };
  /* young insects: caterpillars, nymphs and grubs */
  var YOUNG = { caterpillar: 1, tent_caterpillar: 1, arctic_woolly_bear: 1, dragonfly_nymph: 1, mosquito_larva: 1, fungus_gnat_larva: 1, pear_slug: 1 };
  var OF = {};
  Object.keys(NOT).forEach(function (g) { NOT[g].forEach(function (id) { OF[id] = g; }); });
  GG.BUG_GROUP_NOT = NOT;
  GG.BUG_YOUNG = YOUNG;

  /* which group a minibeast is in ('insect' unless listed above) */
  GG.bugGroup = function (def) {
    var id = def && (def.id || def);
    return OF[id] || 'insect';
  };
  /* v1.108.1: the words for the catch card: 'an insect', 'a young insect',
     'an arachnid' ... (none for the ones in no group) */
  var A = { insect: 'an insect', arachnid: 'an arachnid', crustacean: 'a crustacean', myriapod: 'a myriapod', mollusc: 'a mollusc', annelid: 'an annelid worm' };
  GG.bugGroupA = function (def) {
    var id = def && (def.id || def), g = GG.bugGroup(id);
    if (!A[g]) return '';
    return YOUNG[id] ? 'a young insect' : A[g];
  };
  /* the words for its page: 'Insect', 'Insect, a young one', 'Arachnid' ... */
  GG.bugGroupName = function (def) {
    var id = def && (def.id || def), g = BY[GG.bugGroup(id)];
    return g.one + (YOUNG[id] ? ', a young one' : '');
  };
})(window.GG = window.GG || {});
