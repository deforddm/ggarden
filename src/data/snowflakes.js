/* Guin's Garden - v1.36: the snowflake lens - the words.

   While it snows she can catch a flake on her dark mitten and look at it
   through her hand lens. Every kind here is a real kind of snow crystal.
   Sources, read December 2026:
   - Kenneth Libbrecht (Caltech), "A Guide to Snowflakes"
     (its.caltech.edu/~atomic/snowcrystals/class/class-old.htm): the kinds,
     what each looks like, sizes, which are common or rare, and the
     temperatures it gives (stellar plates near -2 C or -15 C, needles
     around -5 C, triangular crystals near -2 C)
   - Kenneth Libbrecht, "Snow crystal science" (snowcrystals.com): the
     biggest stars only near -15 C; needles and columns around -6 C;
     capped columns when the temperature changes as they grow; more
     branches when the air is damp, simple prisms when it is dry; snow
     crystals are not frozen raindrops (that is sleet); a snow crystal is
     a single crystal of ice made straight from water vapour
   - Science News Explores, "Explainer: The making of a snowflake": six
     sides because of how water molecules fit together; a speck of dust or
     pollen to start on; Wilson Bentley's first photograph, 1885
   Temperatures are only given where a source gives them. */
(function (GG) {
  'use strict';

  /* the kinds, in the order they sit in her collection */
  GG.FLAKES = [
    { id: 'stellar_dendrite', name: 'Stellar Dendrite', shape: 'dendrite',
      look: 'Six arms, and every arm has little side branches, like a tiny tree.',
      grows: 'The biggest, best stars only grow when the cloud is about 5 \u00b0F (\u221215 \u00b0C), and they grow more branches when the air is damp.',
      fact: 'This is the snowflake most people picture. Some snowfalls are almost nothing else.',
      size: 'usually 2 to 4 millimetres across' },
    { id: 'fernlike', name: 'Fernlike Stellar Dendrite', shape: 'fern',
      look: 'So many side branches that each arm looks like a little fern.',
      grows: 'Like the stellar dendrite, it grows big only when the cloud is about 5 \u00b0F (\u221215 \u00b0C) and the air is damp.',
      fact: 'These are the largest snow crystals of all, and each one is still one single crystal of ice.',
      size: 'often 5 millimetres across or more' },
    { id: 'stellar_plate', name: 'Stellar Plate', shape: 'starplate',
      look: 'A thin, flat star with six broad arms, often with neat patterns drawn on them.',
      grows: 'It grows when the cloud is near 28 \u00b0F (\u22122 \u00b0C), or near 5 \u00b0F (\u221215 \u00b0C).',
      fact: 'A common kind. Its markings are symmetrical: look closely and each arm matches the others.' },
    { id: 'sectored_plate', name: 'Sectored Plate', shape: 'sectored',
      look: 'A flat star with raised ridges running out to its corners. The simplest ones are hexagons cut into six equal slices.',
      grows: 'It is a kind of stellar plate, the flat crystals that grow near 28 \u00b0F (\u22122 \u00b0C) or 5 \u00b0F (\u221215 \u00b0C).',
      fact: 'The ridges are why it is called sectored: they cut it into sectors, like the slices of a pie.' },
    { id: 'hex_plate', name: 'Hexagonal Plate', shape: 'hexplate',
      look: 'A plain, flat hexagon: six straight sides and nothing else.',
      grows: 'Simple shapes like this grow when the air is dry, or when the crystal is still tiny.',
      fact: 'It is the simplest shape a snow crystal can be: a six-sided prism, cut thin.',
      size: 'so small you can hardly see it without a lens' },
    { id: 'needle', name: 'Needle', shape: 'needle',
      look: 'Long, thin crystals, like little bits of white hair on your sleeve.',
      grows: 'Needles grow when the cloud is about 23 \u00b0F (\u22125 \u00b0C), only a little below freezing.',
      fact: 'So a snowfall from a warmer cloud can be made of needles, while one from a colder cloud is made of stars.' },
    { id: 'hollow_column', name: 'Hollow Column', shape: 'column',
      look: 'A six-sided column, like a tiny pencil, with a hollow shaped like a cone in each end.',
      grows: 'Columns, like needles, are best found when the cloud is about 21 \u00b0F (\u22126 \u00b0C).',
      fact: 'They are so small that you need a good lens to see the hollows at all.' },
    { id: 'capped_column', name: 'Capped Column', shape: 'capped',
      look: 'A short column with a flat plate on each end, like a cotton reel.',
      grows: 'It forms when the temperature changes while it grows: first a column, then plates on the ends.',
      fact: 'They are not in every snowfall, but you can find them if you look for them.' },
    { id: 'triangular', name: 'Triangular Crystal', shape: 'triangle',
      look: 'A flat plate that grew as a triangle with its corners cut off. Sometimes little arms sprout from the corners.',
      grows: 'They form near 28 \u00b0F (\u22122 \u00b0C).',
      fact: 'They are fairly rare, so a triangle on your mitten is a lucky find.' },
    { id: 'twelve', name: 'Twelve-Branched Snowflake', shape: 'twelve',
      look: 'Two six-armed stars stuck to the ends of one tiny column, one turned a little, so it looks as if it has twelve arms.',
      grows: 'It starts as a capped column whose two plates both grow into stars.',
      fact: 'Quite rare, but now and then one snowfall brings lots of them.' },
    { id: 'graupel', name: 'Graupel', shape: 'graupel',
      look: 'A soft white pellet, like a tiny snowball.',
      grows: 'Tiny cloud droplets freeze onto a snow crystal as it falls, until the crystal is buried. That frozen coat is called rime.',
      fact: 'Any kind of snow crystal can get rimed. Graupel is one that got so much rime you cannot see the crystal any more.' }
  ];
  GG.FLAKE_BY_ID = {};
  GG.FLAKES.forEach(function (f, i) { f.i = i; GG.FLAKE_BY_ID[f.id] = f; });

  /* The cloud a snowfall came from, and how likely each kind is from it.
     The weights are the game's; which kinds belong to which cloud follows
     the sources above. */
  GG.FLAKE_CLOUDS = {
    cold: { say: 'These crystals grew in a cloud at about 5 \u00b0F (\u221215 \u00b0C), the temperature for big stars.',
      w: { stellar_dendrite: 30, fernlike: 10, stellar_plate: 14, sectored_plate: 12, hex_plate: 5, graupel: 5, twelve: 1.5 } },
    warm: { say: 'These crystals grew in a cloud only just below freezing, near 28 \u00b0F (\u22122 \u00b0C), where flat plates grow.',
      w: { stellar_plate: 24, sectored_plate: 14, hex_plate: 16, triangular: 4, graupel: 8 } },
    mid: { say: 'These crystals grew in a cloud at about 23 \u00b0F (\u22125 \u00b0C), where needles and columns grow.',
      w: { needle: 30, hollow_column: 24, hex_plate: 8, graupel: 6, capped_column: 4 } },
    change: { say: 'These crystals fell through cloud of different temperatures, so they changed shape as they grew.',
      w: { capped_column: 26, twelve: 6, hollow_column: 10, stellar_plate: 10, stellar_dendrite: 10, graupel: 6 } }
  };
  GG.FLAKE_CLOUD_ODDS = { cold: 0.4, warm: 0.25, mid: 0.2, change: 0.15 };

  GG.FLAKE_TIPS = [
    'Snow crystals are not frozen raindrops. Frozen rain is called sleet. A snow crystal grows when the water vapour in a cloud turns straight into ice.',
    'Every snow crystal has six sides or six arms, because of the way water molecules fit together when they freeze.',
    'It starts on a speck of dust or pollen high in the cloud.',
    'Catch them on something dark, and look quickly, before they melt.',
    'In 1885 Wilson Bentley fixed a microscope to his camera and became the first person to photograph a snowflake.'
  ];
})(window.GG = window.GG || {});
