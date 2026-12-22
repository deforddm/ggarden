/* Guin's Garden - v1.30: pond dipping at the Lily Pond.

   A little wooden dipping platform on the east bank of the Lily Pond, with
   a white tray and a long-handled net. She sweeps the net through the water,
   tips it into the tray, and looks at who she caught. Then she pours them
   all gently back into the same pond.

   Nineteen kinds of pond animal. Nine of them are already in her bug book
   (their facts come from there); the other ten live only in the tray.
   Every fact here was checked:
   - the Missouri Department of Conservation field guides (damselfly larvae,
     mayfly larvae, midge larvae, flatworms, aquatic sowbugs, predaceous
     diving beetles and water tigers, backswimmers)
   - UW-Milwaukee Field Station (water fleas, water mites)
   - Encyclopaedia Britannica (mayflies; tadpole mouthparts)
   - Virginia DWR (tadpoles), Maine DEP (caddisfly cases),
     University of Florida (midge hemoglobin), practicalbiology.org (the
     water flea's heart)
   - the Izaak Walton League's chart of which water animals need clean water
   - how to dip: the Natural History Museum (London), the Woodland Trust and
     Surrey Wildlife Trust. */
(function (GG) {
  'use strict';

  /* `bug` is the bug-book animal it is, if it is one. `w` is how often it
     turns up in the net. `move` is how it gets about in the tray. `n` is
     how many can come up in one sweep. `nip` means: never pick it up. */
  GG.DIP_KINDS = {
    water_flea: {
      name: 'Water Flea', w: 10, move: 'hop', n: [2, 4], size: 0.42,
      look: 'A jerky little speck, hopping about in the water.',
      measure: 'smaller than a grain of rice',
      facts: [
        'It is not a flea at all. It is a crustacean, a tiny cousin of the crab, and it spends its whole life in the water.',
        'It swims in little jerks by rowing with its two big feelers. That jumpy way of swimming is how it got its name.',
        'Under a microscope you can see into it through its clear shell, and watch its tiny heart beating.',
        'It eats algae and bits too small for you to see. Its legs make a little current that carries the food to its mouth.'
      ]
    },
    bloodworm: {
      name: 'Bloodworm', w: 9, move: 'wriggle', n: [1, 3], size: 0.8,
      look: 'A thin, bright red wriggler.',
      measure: 'about a quarter of an inch, and some grow bigger',
      facts: [
        'It is not really a worm. It is the baby of a midge, a little fly that does not bite people at all.',
        'It is red because it has haemoglobin, the same red stuff that carries oxygen round your own blood.',
        'Its haemoglobin helps it live down in the mud at the bottom, where the water has very little air in it.',
        'It builds itself a little tube out of spit and mud or sand, and lives inside it.'
      ]
    },
    pond_snail: { bug: 'pond_snail', w: 10, move: 'slide', n: [1, 2], look: 'A coiled shell, and a soft body that slides out to graze.' },
    scud: { bug: 'scud', w: 10, move: 'dart', n: [1, 3], look: 'A tiny curled-up shrimp that swims on its side.' },
    mosquito_larva: { bug: 'mosquito_larva', w: 8, move: 'wriggle', n: [1, 3], look: 'It hangs from the top of the water, then wriggles off down to the bottom.' },
    damselfly_nymph: {
      name: 'Damselfly Nymph', w: 7, move: 'wave', n: [1, 2], size: 1.0,
      look: 'Slim, with three leafy gills at its tail, like a little tripod.',
      measure: 'a quarter of an inch to two and a half inches, depending on its age and kind',
      facts: [
        'Those three flat leaves at the end of its tail are its gills. They stand out from its tail like the legs of a tripod.',
        'Mostly it creeps about in the weeds, but it can swim too, by wiggling its whole body from side to side.',
        'It hunts by waiting. When something small comes close, its jaws flash out, grab it, and pull it in.',
        'One day it climbs up a stem out of the water, splits its skin, and comes out as a damselfly with wings.'
      ]
    },
    boatman: { bug: 'boatman', w: 7, move: 'row', n: [1, 2], look: 'It rows the right way up, with back legs shaped like oars.' },
    mayfly_nymph: {
      name: 'Mayfly Nymph', w: 6, move: 'dart', n: [1, 2], size: 0.85, clean: true,
      look: 'Leafy gills along both sides, and three long tails (sometimes two).',
      measure: 'half an inch to an inch, not counting its tails',
      facts: [
        'The little leaves along both its sides are its gills, for breathing under the water.',
        'Most mayfly nymphs need clean water, so people who check ponds and streams are always glad to find them.',
        'It grows wings and flies off, and then does something no other insect does: it sheds its skin one more time, wings and all.',
        'In that first flying stage it is dull, with cloudy wings. After the last change it comes out shiny, with clearer wings.'
      ]
    },
    caddis_larva: {
      name: 'Caddisfly Larva', w: 6, move: 'crawl', n: [1, 2], size: 0.95, clean: true,
      look: 'A little tube of plant bits or sand that walks about.',
      measure: 'about an inch or less, house and all',
      facts: [
        'It builds itself a little house out of bits of plant, sand or tiny stones, all stuck together with silk it makes itself.',
        'It carries its house about with it. Only its head and legs poke out of the front.',
        'In still, weedy water like this pond, caddis often build with bits of plant. In fast streams they use heavy sand and stones instead.',
        'Most caddisflies need clean water, so finding one is good news about the pond.'
      ]
    },
    backswimmer: { bug: 'backswimmer', w: 6, move: 'row', n: [1, 2], look: 'It swims on its back, rowing with two long legs like oars.', nip: 'Look, but do not pick it up. A backswimmer can give a painful bite if it is handled.' },
    water_sowbug: {
      name: 'Water Sowbug', w: 6, move: 'crawl', n: [1, 2], size: 0.75,
      look: 'It looks just like a garden sowbug, crawling about under the water.',
      measure: 'a quarter of an inch to three quarters of an inch',
      facts: [
        'It is a crustacean, not an insect. It is in the same group as the sowbugs and roly-polies under logs on land, and it looks almost exactly like a sowbug.',
        'It eats dead leaves, and the green film that grows on things under the water.',
        'People who check water count the sowbug as a tough animal. It can live in water that is not very clean.'
      ]
    },
    tadpole: {
      name: 'Tadpole', w: 6, move: 'wave', n: [1, 2], size: 1.05,
      look: 'A round body and a wiggly tail. Look for back legs.',
      measure: 'from very small up to several inches long, depending on which frog it is',
      facts: [
        'A tadpole breathes with gills under the water at first. Lungs grow later, and near the end it comes up to the top to breathe air.',
        'Its legs come one pair at a time, usually the back legs first.',
        'Its tail does not fall off. As it turns into a frog, its body takes the tail back in.',
        'Most tadpoles eat algae and bits of plants. They nibble with rows of tiny teeth around the mouth.',
        'Some tadpoles turn into frogs in a few weeks. A bullfrog tadpole can take up to two years.'
      ],
      manners: 'A tadpole always goes back into its own pond, and never into another one.'
    },
    flatworm: {
      name: 'Flatworm', w: 5, move: 'glide', n: [1, 2], size: 0.8,
      look: 'A flat brown ribbon that glides, with two eyespots that make it look cross-eyed.',
      measure: 'a quarter of an inch to an inch',
      facts: [
        'It glides along with no legs at all, on a carpet of tiny beating hairs and a thin layer of slime underneath it.',
        'The two dots on its head are eyespots. They can tell light from dark, and it always heads for the dark.',
        'Its mouth is halfway down its belly. To eat, it pushes out a tube from its mouth and sucks its food up.',
        'Flatworms are famous for this: cut one into pieces and each piece can grow back into a whole new flatworm.'
      ]
    },
    water_mite: {
      name: 'Water Mite', w: 5, move: 'scurry', n: [1, 2], size: 0.4,
      look: 'A round red dot that scurries about on eight legs.',
      measure: 'about the size of a pinhead',
      facts: [
        'It has eight legs, not six, so it is not an insect. It is a tiny cousin of the spiders.',
        'A baby water mite holds on to a water insect, like a dragonfly nymph, and lives on it for a while. Later it swims free and hunts for itself.',
        'In a good weedy pond there can be as many as two thousand of them on one square metre of the bottom. That is a patch about the size of a small table.',
        'Not every water mite is red. The ones that live in streams are mostly dull colours.'
      ]
    },
    dragonfly_nymph: { bug: 'dragonfly_nymph', w: 4, move: 'crawl', n: [1, 1], look: 'Squat and drab, with a wide head and no gills on its tail.' },
    leech: { bug: 'leech', w: 4, move: 'loop', n: [1, 1], look: 'It loops along, with a sucker at each end.' },
    diving_beetle: { bug: 'diving_beetle', w: 3, move: 'row', n: [1, 1], look: 'A shiny oval with a gold edge, rowing both back legs at once.', nip: 'Look, but do not pick it up. A diving beetle can give a painful bite.' },
    water_tiger: {
      name: 'Water Tiger', w: 3, move: 'stalk', n: [1, 1], size: 1.2,
      look: 'Long and pale, with big curved jaws at the front.',
      measure: 'up to about two inches',
      nip: 'Look, but do not pick it up. Those jaws can give a painful nip.',
      facts: [
        'This is the baby of a predaceous diving beetle. It is called a water tiger because it is such a fierce hunter.',
        'It waits very still with its jaws wide open, then strikes.',
        'Its jaws are hollow, like two curved straws. It grabs its dinner and sucks up the juice through them.',
        'It breathes air. It swims up to the top and takes a breath through little holes at its tail end, like a snorkel.'
      ]
    },
    water_bug: { bug: 'water_bug', w: 1, move: 'stalk', n: [1, 1], look: 'Big, flat and brown, with front legs made for grabbing.' }
  };

  /* the order on the card: the easy ones first, the rare ones last */
  GG.DIP_ORDER = ['water_flea', 'bloodworm', 'pond_snail', 'scud', 'mosquito_larva', 'damselfly_nymph',
    'boatman', 'mayfly_nymph', 'caddis_larva', 'backswimmer', 'water_sowbug', 'tadpole', 'flatworm',
    'water_mite', 'dragonfly_nymph', 'leech', 'diving_beetle', 'water_tiger', 'water_bug'];

  /* how to dip, the way the wildlife trusts teach it */
  GG.DIP_RULES = [
    'Only dip where your feet are safe, like a dipping platform, and always with a grown-up.',
    'Half fill a white tray with pond water first, so there is a home ready for them.',
    'Sweep the net slowly through the water in a figure of eight, and keep it out of the mud.',
    'Look with your eyes and a spoon, never your fingers. Some of them can nip.',
    'When you are done, pour them all gently back into the same pond.',
    'Rinse your net and wash your hands afterwards, so you never carry anything to another pond.'
  ];

  /* when a mayfly nymph or a caddis larva is in the tray */
  GG.DIP_CLEAN = 'Good news for your pond! Most mayflies and caddisflies can only live in clean water, so people count them to check how healthy a pond or stream is.';
})(window.GG = window.GG || {});
