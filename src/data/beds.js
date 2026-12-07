/* Guin's Garden - v1.25: garden beds of her own.

   Four little raised beds in the cottage's front garden. She plants a seed,
   waters it, and it grows while the soil is wet (rain waters it for her).
   When it flowers, the animals that really come to that flower come to hers:
   monarchs to milkweed, a crab spider to goldenrod, a hawk moth to evening
   primrose at dusk.

   Four new native plants that grow only in her beds, and seeds for a few she
   already knows. Every fact here was checked: the USDA Forest Service and
   Plant Guides, the Xerces Society, the Washington Native Plant Society,
   Burke Herbarium and university extension pages. */
(function (GG) {
  'use strict';

  function FL(o) {
    o.kind = 'flower'; o.on = 'flower';
    o.where = 'beds'; o.bedOnly = true;
    o.skin = o.skin || o.petal; o.skin2 = o.skin2 || o.petal2;
    o.autoDecor = true; o.unlock = 'pk_' + o.id;
    return o;
  }

  var BED_PLANTS = [
    FL({
      id: 'showy_milkweed', name: 'Showy Milkweed', decorName: 'Jar of Milkweed',
      shape: 'milkweed', petal: '#e58fb8', petal2: '#b8507e', centre: '#f6dbe6', stemCol: '#7f9a74', leaf: '#93ab8a',
      measure: 'knee-high to as tall as you, with round flower clusters about as wide as your palm',
      ripens: 'June to August',
      eat: 'never',
      care: 'POISON. Never eat any part of it. The milky sap can hurt your eyes, so wash your hands after you touch it.',
      facts: [
        'Monarch butterflies lay their eggs on milkweed, and their caterpillars eat nothing but milkweed leaves.',
        'The caterpillars keep some of the milkweed poison in their bodies, so birds learn that monarchs taste horrible.',
        'In the fall the seed pods split open, and each seed floats away on a tuft of silky white hairs.',
        'Showy milkweed grows wild in sunny fields and along roadsides in eastern Washington.'
      ]
    }),
    FL({
      id: 'goldenrod', name: 'Goldenrod', decorName: 'Jar of Goldenrod',
      shape: 'goldenrod', petal: '#f4cf2e', petal2: '#d8a514', stemCol: '#5f8a3e',
      measure: 'about waist-high, with arching sprays of tiny yellow flowers',
      ripens: 'August to October',
      eat: 'careful',
      care: 'Not a snack for you. Some grown-ups make tea from the leaves, but leave yours for the bees and butterflies.',
      facts: [
        'Goldenrod gets blamed for hay fever, but its pollen is heavy and sticky and insects carry it. Ragweed, which flowers at the same time, is the real sneezy one.',
        'It blooms late in the year, when most other flowers are finished, so it is a big meal for bees before winter.',
        'Each yellow spray is made of hundreds of tiny flower heads.',
        'The goldenrod crab spider can slowly change colour from white to yellow to match the flower it hunts on.'
      ]
    }),
    FL({
      id: 'evening_primrose', name: 'Pale Evening Primrose', decorName: 'Jar of Evening Primroses',
      shape: 'primrose', petal: '#fbfaf2', petal2: '#f2bccd', centre: '#f4dc6a', stemCol: '#8aa07a', leaf: '#a3b597',
      measure: 'about knee-high, with white flowers about as wide as a golf ball',
      ripens: 'late spring and summer',
      eat: 'careful',
      care: 'Not a snack for you. Smell it in the evening instead, when it is sweetest.',
      facts: [
        'Its white flowers open in the evening and stay open all night.',
        'Each flower lasts only one night. The next day it wilts and turns pink.',
        'Hawk moths hover in front of it at dusk and reach the nectar deep inside with their long tongues.',
        'It grows in dry, sandy places in eastern Washington.'
      ]
    }),
    FL({
      id: 'wild_bergamot', name: 'Wild Bergamot', decorName: 'Jar of Wild Bergamot',
      shape: 'bergamot', petal: '#c69ad8', petal2: '#9568b4', centre: '#7e9a5a', stemCol: '#5f7f4a', leaf: '#6f9257',
      measure: 'about waist-high, with ragged pompom flowers as wide as a golf ball',
      ripens: 'July to September',
      eat: 'careful',
      care: 'Grown-ups make a minty tea from the leaves, but let them pick it. For you: rub a leaf and smell your fingers!',
      facts: [
        'Wild bergamot is in the mint family. Feel its stem: it is square!',
        'Rub a leaf and it smells minty and spicy. People have made tea from it for a very long time.',
        'Its other name is bee balm. Bees, butterflies and hummingbirds all visit its ragged purple pompoms.',
        'It grows wild across most of North America, most of all east of the Rocky Mountains.'
      ]
    })
  ];

  BED_PLANTS.forEach(function (f) {
    if (!GG.FRUIT_BY_ID[f.id]) GG.FRUITS.push(f);
  });
  GG.FRUIT_BY_ID = {};
  GG.FRUITS.forEach(function (f, i) { f.index = i; f.isFruit = true; GG.FRUIT_BY_ID[f.id] = f; });
  GG.FRUITS_WHERE.beds = 'your own garden beds by the cottage';

  /* What she can plant. `grow` is how many game minutes of WET soil it needs
     (a game day is 1440 minutes, twelve real minutes). `starter` seeds are in
     her tin from the start; the others come from picking that plant out in
     the world, the way real gardeners save seeds. `visitors` come when it is
     in flower (or, for a vegetable, when it is ready), each with its own true
     reason for coming. */
  GG.BED_SEEDS = [
    { id: 'showy_milkweed', grow: 1440, starter: true, visitors: [
      ['monarch', 'Monarchs lay their eggs on milkweed. It is the only plant their caterpillars can eat.'],
      ['bumblebee', 'Milkweed flowers clip tiny bags of pollen onto a bee’s legs, and the bee carries them to the next flower.']
    ] },
    { id: 'goldenrod', grow: 1440, starter: true, visitors: [
      ['crab_spider', 'The goldenrod crab spider hides on the yellow flowers and waits for a bee or a fly to land.'],
      ['bumblebee', 'Goldenrod blooms late in the year, just when bumblebees need a big meal before winter.'],
      ['hoverfly', 'Hoverflies look like little bees, but they cannot sting. They love goldenrod.']
    ] },
    { id: 'evening_primrose', grow: 1200, starter: true, night: true, visitors: [
      ['hawk_moth', 'Hawk moths come out at dusk, just when evening primrose opens, and hover to drink its nectar.']
    ] },
    { id: 'wild_bergamot', grow: 1320, starter: true, visitors: [
      ['clearwing', 'The hummingbird clearwing hovers like a tiny hummingbird and sips from the thin tube flowers with its long tongue.'],
      ['bumblebee', 'Bumblebees crawl all over the purple pompoms, drinking from one tiny tube flower after another.']
    ] },
    { id: 'sunflower', size: 0.72, grow: 1680, starter: true, visitors: [
      ['bumblebee', 'A sunflower head is hundreds of tiny flowers, so a bumblebee can feed on one for a long time.'],
      ['honeybee', 'Honeybees fill up on sunflower nectar and pollen and fly it home to their hive.']
    ] },
    { id: 'radish', grow: 600, starter: true, visitors: [] },
    { id: 'nasturtium', grow: 1080, visitors: [
      ['cabbage_white', 'Cabbage white butterflies lay their eggs on nasturtiums, and the caterpillars eat the leaves.'],
      ['aphid', 'Aphids love nasturtiums. Some gardeners grow them on purpose to keep aphids off the vegetables.'],
      ['ladybug', 'Ladybugs come to eat the aphids. One ladybug can eat dozens of aphids in a single day.']
    ] },
    { id: 'lupine', grow: 1440, visitors: [
      ['bumblebee', 'Bumblebees are heavy enough to push open a lupine flower and reach the pollen inside.']
    ] },
    { id: 'carrot', grow: 1200, visitors: [] },
    { id: 'snap_pea', grow: 1080, visitors: [] },
    { id: 'zucchini', grow: 1320, visitors: [
      ['bumblebee', 'Zucchini flowers open for just one morning, so the bees have to visit them before they close.']
    ] }
  ].filter(function (s) { return !!GG.FRUIT_BY_ID[s.id]; });
  GG.BED_SEED_BY_ID = {};
  GG.BED_SEEDS.forEach(function (s) { GG.BED_SEED_BY_ID[s.id] = s; });
})(window.GG = window.GG || {});
