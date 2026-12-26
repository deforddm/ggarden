/* Guin's Garden - v1.34: leaf detective.

   Under some of the trees on the island a fallen leaf (or a sprig, or a
   little spray of scales) lies twinkling each day. She picks it up and uses
   her tree kit to work out which tree it came from: a hand lens for the
   edge, counting the lobes or the needles, looking up at the whole tree, a
   crayon rubbing of the bark, and looking down for the seeds, cones and
   fruit underneath. Then it goes in her Tree Book.

   Every clue and fact here was checked (December 2026):
   - Slater Museum, University of Puget Sound (red alder, bigleaf maple,
     western hemlock); National Park Service (bigleaf maple, Douglas-fir)
   - Virginia Tech Dendrology (western redcedar, vine maple, subalpine fir,
     black cottonwood, apple); UW Bothell Wetland (western redcedar, vine
     maple, Pacific willow, black cottonwood)
   - Washington State Capitol (Garry oak; western hemlock, state tree 1947)
   - Oregon Department of Forestry (Sitka spruce); World Resources Institute
     (Sitka spruce guitars); Portland Urban Forestry (Douglas-fir; cherries:
     the red glands on the leaf stalk and the sideways lenticels)
   - UW Tree Tour (Douglas-fir cones); UW Cherry Blossoms (the Quad's 29
     Yoshino cherries); Nature, 14 September 2006 (the black cottonwood
     genome); USDA Plants (Pacific willow, salicin)
   - Nature Conservancy of Canada and USDA FEIS (black spruce); Wikipedia
     (arctic willow; Washington's share of US apples, 60% in 2022)

   Each clue is [short, long]: the short one goes in the little table, the
   long one is what she reads when she tries that part of the kit.
   lens:  the edge and the underside, close up
   count: lobes, or how the needles grow
   up:    the shape of the whole tree
   bark:  the bark rubbing
   down:  what lies under the tree: seeds, cones, fruit
   tell:  what gives it away, shown when she picks the wrong tree
   alike: the trees most easily mixed up with it, for the choices */
(function (GG) {
  'use strict';

  GG.LEAF_KIT = [
    { id: 'lens', name: 'Hand lens' },
    { id: 'count', name: 'Count' },
    { id: 'up', name: 'Look up' },
    { id: 'bark', name: 'Bark rubbing' },
    { id: 'down', name: 'Look down' }
  ];

  GG.LEAVES = {
    bigleafMaple: {
      name: 'Bigleaf maple', kind: 'broadleaf tree',
      lens: ['a few big blunt points', 'The edge is smooth between a few big, blunt points, with little extra lobes on the big ones.'],
      count: ['5 big lobes', 'Five big lobes, spread like the fingers of a hand. And it is huge: up to 30 cm across!'],
      up: ['tall and wide, draped in moss', 'A tall, wide tree. In the woods it is the one most likely to be draped in moss, lichens and ferns.'],
      bark: ['long ridges', 'Grey-brown, with long ridges running up and down the trunk.'],
      down: ['helicopter seeds in a V', 'Pairs of winged seeds joined in a V. On a windy day they spin down like little helicopters.'],
      tell: 'Five big lobes, and the biggest leaf of any maple: up to 30 cm across.',
      facts: [
        'Its leaves are the biggest of any maple, up to 30 cm (12 inches) across.',
        'So much moss grows on its branches that the tree grows tiny roots, called canopy roots, into the soil up in the moss!',
        'Some tribes called it the paddle tree, because its wood makes good canoe paddles.',
        'Its sap can be boiled down into maple syrup.'
      ],
      alike: ['vineMaple', 'garryOak', 'blackCottonwood']
    },
    vineMaple: {
      name: 'Vine maple', kind: 'small tree',
      lens: ['toothed, soft hairs below', 'Little teeth all round the edge, and soft hairs underneath.'],
      count: ['7 to 9 short lobes', 'Seven to nine short lobes around a round leaf, like a fan or a little sun.'],
      up: ['many bendy stems in arches', 'Not one trunk but lots of thin stems, bending over in arches and tangles.'],
      bark: ['thin, smooth, green', 'Thin, smooth and greenish, often with moss growing on it.'],
      down: ['helicopter seeds spread flat', 'Pairs of winged seeds with their wings spread out flat, straight across, often bright red.'],
      tell: 'A round leaf with 7 to 9 short lobes, on a bendy tree with many stems.',
      facts: [
        'Its two seed wings spread out in a straight line, like the arms of a scarecrow.',
        'In sunny spots it turns bright red in autumn. In the shade it turns yellow.',
        'Old plants bend over in graceful arches, and branches that reach the ground can grow new roots.'
      ],
      alike: ['bigleafMaple', 'garryOak']
    },
    garryOak: {
      name: 'Garry oak', kind: 'broadleaf tree',
      lens: ['no teeth, round lobes, leathery', 'No teeth and no points: every lobe is round. The leaf is thick and leathery, and shiny on top.'],
      count: ['5 to 7 round lobes', 'Deep, rounded lobes down both sides, usually 5 to 7, like puffy fingers.'],
      up: ['round crown, twisty branches', 'A broad, rounded crown on twisting branches, often standing alone in a grassy field.'],
      bark: ['rough grey ridges', 'Grey, rough and ridged.'],
      down: ['acorns in scaly cups', 'Acorns, each one sitting in a little scaly cup.'],
      tell: 'Rounded lobes with no points at all, and acorns underneath.',
      facts: [
        'It is the only oak tree that grows wild in Washington. It is also called the Oregon white oak.',
        'A Garry oak can live for 500 years.',
        'Acorns were an important food for Native peoples in Washington.'
      ],
      alike: ['bigleafMaple', 'vineMaple', 'redAlder']
    },
    redAlder: {
      name: 'Red alder', kind: 'broadleaf tree',
      lens: ['blunt teeth, edge rolled under', 'Blunt teeth all round, and the very edge is rolled under. Run a finger along it to feel the little curl!'],
      count: ['one oval leaf, no lobes', 'One oval leaf with no lobes, up to 15 cm long.'],
      up: ['tall and straight', 'A tall, straight tree, up to 30 m, often in sunny clearings and by water.'],
      bark: ['smooth grey, pale lichen spots', 'Thin, smooth and grey, often splotched with pale patches of lichen.'],
      down: ['tiny woody "cones"', 'Little woody cone shapes about 2 cm long. Alder has leaves, not needles, but its seeds grow in these tiny cones.'],
      tell: 'An oval, toothed leaf with its edge rolled under, and tiny cones on a tree with leaves.',
      facts: [
        'Scrape its inner bark and it turns rusty red. That is how it got its name!',
        'Bacteria living in little bumps on its roots help it put nitrogen into the soil, which feeds poor ground so other plants can grow.',
        'It is the biggest kind of alder in the world.',
        'Its little cones stay on the tree all winter.'
      ],
      alike: ['blackCottonwood', 'apple', 'cherry']
    },
    blackCottonwood: {
      name: 'Black cottonwood', kind: 'broadleaf tree',
      lens: ['fine wavy teeth, silvery below', 'Fine, wavy teeth along the edge, and the back of the leaf is pale and silvery.'],
      count: ['one triangle leaf, no lobes', 'One leaf shaped like a triangle or a heart, with no lobes.'],
      up: ['very tall, by rivers', 'A very tall tree by rivers: the tallest tree with leaves in the West.'],
      bark: ['deep furrows', 'Old trunks have deep furrows and flat ridges.'],
      down: ['seeds on white fluff', 'In late spring tiny seeds float down on white fluff, like cotton. That is how it got its name!'],
      tell: 'A triangle or heart-shaped leaf, silvery underneath, and seeds on cottony fluff.',
      facts: [
        'Its pointed spring buds are sticky, and smell sweet, like balsam.',
        'In 2006 it became the first tree to have all its genes read by scientists: more than 45,000 of them!',
        'It can grow 50 m tall, the tallest tree with leaves (not needles) in the West.'
      ],
      alike: ['redAlder', 'pacificWillow', 'apple']
    },
    pacificWillow: {
      name: 'Pacific willow', kind: 'broadleaf tree',
      lens: ['tiny teeth, shiny', 'Tiny teeth along the edge. It is shiny dark green on top and paler underneath.'],
      count: ['one long, thin leaf', 'One long, thin leaf, 5 to 10 cm long, with a pointed tip.'],
      up: ['several stems, by water', 'Often several stems together, growing right beside streams and wetlands.'],
      bark: ['scaly plates', 'Grey-brown, furrowed into broad, flat, scaly plates. New twigs are bright yellow.'],
      down: ['catkins and silky seeds', 'Catkins in spring, and tiny seeds that blow away on silky hairs.'],
      tell: 'A long, thin, shiny leaf, on a tree growing beside the water.',
      facts: [
        'Willows make a stuff called salicin, a close cousin of aspirin.',
        'Its seeds blow away on silky hairs, like a cottonwood’s.',
        'Its new twigs are bright yellow.'
      ],
      alike: ['arcticWillow', 'cherry', 'blackCottonwood']
    },
    arcticWillow: {
      name: 'Arctic willow', kind: 'tiny tree',
      lens: ['smooth edge, silky hairs', 'A smooth edge with no teeth, and silky hairs on the young leaves.'],
      count: ['one small oval leaf', 'One small, oval leaf, much smaller than your hand.'],
      up: ['a tree you can step over!', 'It creeps flat along the ground, usually only about 15 cm tall. You could step right over it!'],
      bark: ['thin creeping twigs', 'Thin, knobbly twigs creeping over the ground.'],
      down: ['catkins standing up', 'Fuzzy catkins standing straight up from the twigs.'],
      tell: 'A willow so small it creeps along the ground, out on the tundra.',
      facts: [
        'It is the northernmost woody plant in the world. It grows right up on the north coast of Greenland.',
        'Muskoxen, caribou, Arctic hares and lemmings nibble its bark and twigs.',
        'One arctic willow in Greenland was 236 years old, and still tiny!'
      ],
      alike: ['pacificWillow', 'apple', 'redAlder']
    },
    apple: {
      name: 'Apple tree', kind: 'fruit tree',
      lens: ['fine teeth, fuzzy underneath', 'Fine little teeth on the edge, and soft white fuzz underneath.'],
      count: ['one oval leaf, no lobes', 'One oval leaf with no lobes, about as long as your finger.'],
      up: ['short, round and spreading', 'A short tree with a round, spreading crown that is easy to reach into.'],
      bark: ['thin and scaly', 'Smooth when it is young, then thin and scaly.'],
      down: ['apples!', 'Fallen apples! And in spring, white and pink flowers with 5 petals.'],
      tell: 'An oval, toothed leaf that is fuzzy underneath, and apples on the ground.',
      facts: [
        /* v1.259.1: not "60 out of every 100", which changes every year;
           the USDA's Economic Research Service says about two-thirds */
        'Washington grows more apples than any other state: more than half of all the apples grown in the USA!',
        'Apple flowers have 5 petals, white to pink, in spring.',
        'Apples are in the rose family, and so are cherries.'
      ],
      alike: ['cherry', 'redAlder', 'blackCottonwood']
    },
    cherry: {
      name: 'Flowering cherry', kind: 'broadleaf tree',
      lens: ['tiny teeth, red bumps on the stalk', 'Tiny sharp teeth on the edge. Now look at the stalk: two little red bumps, called glands!'],
      count: ['one oval leaf, long tip', 'One oval leaf with no lobes and a long, pointed tip.'],
      up: ['wide and rounded, pink in spring', 'A wide, rounded tree, covered in pale pink blossom in spring.'],
      bark: ['shiny, with sideways stripes', 'Smooth, grey and shiny, with little stripes running sideways around the trunk.'],
      down: ['pink petals', 'Drifts of pale pink petals in spring.'],
      tell: 'Shiny bark with stripes going sideways, and two tiny red bumps on the leaf stalk.',
      facts: [
        'There are 29 Yoshino cherry trees in the Quad at the University of Washington in Seattle, about 90 years old. Crowds come to see them bloom every spring.',
        'The sideways stripes on its bark are called lenticels. They let air into the trunk.',
        'Cherries, plums and peaches are cousins: each fruit has a hard stone inside.'
      ],
      alike: ['apple', 'redAlder', 'pacificWillow']
    },
    douglasFir: {
      name: 'Douglas-fir', kind: 'conifer',
      lens: ['soft, flat, red-brown buds', 'Flat, soft needles, and pointy red-brown buds on the tips of the twigs.'],
      count: ['needles one by one, all round', 'Single needles, about 2.5 cm long, growing all the way around the twig.'],
      up: ['very tall, branches high up', 'Very tall and dark, with no low branches: the trunk goes up like a telephone pole.'],
      bark: ['very thick, corky, deep', 'Very thick, dark and corky, with deep furrows.'],
      down: ['cones with mouse tails!', 'Hanging cones 7 to 10 cm long, with three-pointed bracts poking out: like the back half of a mouse, two feet and a tail!'],
      tell: 'Cones with little three-pointed "mouse tails" poking out of them.',
      facts: [
        'It is not a true fir! Its scientific name means "false hemlock".',
        'An Indigenous story tells of mice hiding in its cones to escape a forest fire. You can still see their feet and tails.',
        'It is the second tallest kind of tree in the world, after the coast redwood.',
        'Its thick, corky bark protects big trees from fire. It is Oregon’s state tree.'
      ],
      alike: ['westernHemlock', 'sitkaSpruce', 'subalpineFir']
    },
    westernHemlock: {
      name: 'Western hemlock', kind: 'conifer',
      lens: ['blunt, two white stripes below', 'Flat, blunt needles, dark green on top with two white stripes underneath.'],
      count: ['short needles, mixed lengths', 'Short, flat needles from 5 to 20 mm, long and short ones mixed together.'],
      up: ['the top droops over!', 'The tip at the very top of the tree flops over, like a fishing rod with a fish on the line.'],
      bark: ['fine furrows', 'Brown, with fine furrows running up and down.'],
      down: ['tiny cones', 'Tiny cones, only about 2 cm long.'],
      tell: 'A droopy top, and short needles of lots of different lengths.',
      facts: [
        'It is Washington’s state tree, chosen in 1947.',
        'It is the main tree of the old-growth forests of the Pacific Northwest.',
        'It can grow 60 m tall, but its cones are only about 2 cm long.'
      ],
      alike: ['douglasFir', 'westernRedcedar', 'subalpineFir']
    },
    westernRedcedar: {
      name: 'Western redcedar', kind: 'conifer',
      lens: ['white butterflies underneath', 'Turn the spray over: there are little white marks on the back, shaped like butterflies or bow ties.'],
      count: ['scales, not needles!', 'No needles at all: tiny scales pressed flat in pairs, making flat, lacy sprays.'],
      up: ['drooping, frond-like branches', 'Branches that droop down and curl up at the ends, and a trunk that spreads out wide at the bottom.'],
      bark: ['stringy red-brown strips', 'Reddish-brown and stringy. It peels off in long strips.'],
      down: ['tiny cones like rosebuds', 'Tiny cones about 1 cm long, pointing up from the branches like little rosebuds.'],
      tell: 'Flat sprays of scales instead of needles, and stringy red bark.',
      facts: [
        'Native peoples of the Northwest coast often call it the tree of life. It gives wood for canoes and houses, and bark for baskets and clothes.',
        'Its wood hardly rots, and moths stay away from its smell.',
        'It can grow 60 m (200 feet) tall.'
      ],
      alike: ['westernHemlock', 'douglasFir']
    },
    sitkaSpruce: {
      name: 'Sitka spruce', kind: 'conifer',
      lens: ['stiff and very sharp: ouch!', 'Stiff, and so sharp they prickle. Shake hands with a spruce branch and you will know!'],
      count: ['needles one by one, on pegs', 'Single needles, 2.5 to 4 cm long, each on its own tiny woody peg.'],
      up: ['huge, wide at the bottom', 'A huge cone-shaped tree with a straight trunk that flares out wide at the bottom.'],
      bark: ['thin, scaly, purple-brown', 'Thin and scaly, purple-brown on old trees.'],
      down: ['papery cones', 'Cones 3 to 10 cm long, with thin, papery scales.'],
      tell: 'Needles so sharp they prickle, and cones with papery scales.',
      facts: [
        'It is the biggest kind of spruce in the world, and can live for 800 years.',
        'Its wood is light and strong. It is used for the tops of guitars, and for violins and pianos.',
        'Long ago, in the First World War, airplanes were built from its wood.'
      ],
      alike: ['blackSpruce', 'douglasFir', 'westernHemlock']
    },
    subalpineFir: {
      name: 'Subalpine fir', kind: 'conifer',
      lens: ['blunt tips, bluish-white', 'Flat needles with round, blunt tips and a bluish-white coat.'],
      count: ['needles all curve upward', 'Single, flat needles about 2.5 cm long. They all curve up towards the sky, like a brush.'],
      up: ['a very narrow spire', 'Very narrow and pointy, like a church spire, with branches right down to the ground.'],
      bark: ['smooth, with resin blisters', 'Smooth and grey, with little blisters full of sticky resin.'],
      down: ['hardly any cones!', 'Hardly any cones on the ground! Its purple cones stand straight up at the top of the tree and fall apart up there.'],
      tell: 'Purple cones that stand up and fall apart up in the tree, on a very narrow spire.',
      facts: [
        'Fir cones stand up on the branches like candles, and fall apart before they can drop.',
        'Squeeze a resin blister and out comes sticky, clear sap.',
        'It grows high in the mountains, up where the trees stop.'
      ],
      alike: ['douglasFir', 'blackSpruce', 'westernHemlock']
    },
    blackSpruce: {
      name: 'Black spruce', kind: 'conifer',
      lens: ['short, stiff, blue-green', 'Short, stiff, blue-green needles.'],
      count: ['short needles, every way', 'Short single needles pointing in every direction around the twig.'],
      up: ['skinny, with a knob on top', 'A skinny tree with a bushy cluster of branches at the very top.'],
      bark: ['thin and scaly', 'Thin, scaly and dark.'],
      down: ['little egg-shaped cones', 'Small, purple-brown, egg-shaped cones, held tight shut in clusters near the top.'],
      tell: 'A skinny spruce with a knob on top, and little cones that wait for a fire.',
      facts: [
        'Its cones can stay on the tree for up to 30 years. Many only open to drop their seeds after a forest fire.',
        'Its lower branches can grow roots where moss covers them, and turn into new trees.',
        'It is the tree of Newfoundland and Labrador, in Canada.'
      ],
      alike: ['sitkaSpruce', 'subalpineFir', 'douglasFir']
    }
  };

  GG.LEAF_ORDER = ['bigleafMaple', 'vineMaple', 'garryOak', 'redAlder', 'blackCottonwood', 'pacificWillow',
    'arcticWillow', 'apple', 'cherry', 'douglasFir', 'westernHemlock', 'westernRedcedar', 'sitkaSpruce',
    'subalpineFir', 'blackSpruce'];

  /* which trees on the map drop which leaves. A spot under a tree keeps
     the same kind of tree for good; where a kind of tree on the map could
     be more than one real tree, the spots take turns. */
  GG.LEAF_TREES = {
    tree: ['bigleafMaple', 'redAlder', 'blackCottonwood'],
    pine: ['douglasFir', 'westernHemlock'],
    mossyTrunk: ['bigleafMaple', 'westernRedcedar', 'sitkaSpruce'],
    vineMaple: ['vineMaple'],
    garryOak: ['garryOak'], cliffOak: ['garryOak'],
    willow: ['pacificWillow'],
    arcticWillow: ['arcticWillow'],
    appleTree: ['apple'],
    cherryTree: ['cherry'],
    subalpineFir: ['subalpineFir'], krummholz: ['subalpineFir'],
    blackSpruce: ['blackSpruce']
  };
  /* how many spots each kind of tree on the map gets */
  GG.LEAF_CAP = { tree: 3, pine: 2, mossyTrunk: 3, vineMaple: 1, garryOak: 2, cliffOak: 0, willow: 2,
    arcticWillow: 1, appleTree: 1, cherryTree: 1, subalpineFir: 2, krummholz: 0, blackSpruce: 2 };

  GG.LEAF_RULES = [
    'Look at the whole leaf first. Does it have lobes, like fingers? Is it one plain leaf? Or is it needles, or scales?',
    'Use the hand lens on the edge. Is it smooth, or does it have teeth? Is anything hiding underneath?',
    'Look up at the whole tree, and make a bark rubbing: press paper on the trunk and rub with a crayon.',
    'Look down! Seeds, cones and fruit are some of the best clues of all.',
    'Leave the leaves on the tree. A fallen one is the one to keep.'
  ];
})(window.GG = window.GG || {});
