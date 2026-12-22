/* What changed, in words Guin can read.

   When the game starts and the saved version is older than this one, the
   "What's new" card appears with everything she has missed since. Add a new
   entry at the TOP whenever you ship, and bump GG.VERSION to match.

   v1.127.1: for the versions before 1.100, only the version and its title
   are kept here, so the What's new card can still list them; what each one
   said is in HISTORY.md, beside the README, and no longer in the game.
   v1.150.1: the same for the versions before 1.130.
   v1.153.1: and for the versions before 1.140.
   v1.155.1: and for the versions before 1.150.
   v1.173.1: and for the versions before 1.160.
   v1.176.1: and for the versions before 1.170.
   v1.189.1: and for the versions before 1.180.
   v1.192.1: and for the versions before 1.190, and those are written
   short, as their version, a space and their title.
   v1.201.1: and for the versions before 1.195. */
(function (GG) {
  'use strict';

  GG.VERSION = '1.205.0';

  GG.CHANGELOG = [
    {
      v: '1.205.0', title: 'Series or parallel circuit?',
      lines: [
        'A new table in the garden: a wiring board, all about the two ways to join things up in a circuit.',
        'Each day three cards come up, like a train on a single loop of track, a string of party lights, the lights in a home or a switch for each lamp. Say whether it is a series circuit, one single loop, or a parallel circuit, which splits into branches. Then the board draws that circuit, with the current flowing round as little dots.',
        'There is a question a day after the cards, and eleven facts in the notebook under Electricity, from Oak National Academy, UK Power Networks and Ausgrid.'
      ]
    },
    {
      v: '1.204.1', title: 'Smoother animal colours cards',
      lines: [
        'The new animal colours cards drew every grain of sand and every leaf behind the animal again on each frame, which made them the slowest cards in the garden.',
        'Now each card paints its background once and copies it, so it draws about four times quicker and looks just the same. The background is let go when the card closes.'
      ]
    },
    {
      v: '1.204.0', title: 'Camouflage, warning colours or mimicry?',
      lines: [
        'A new table in the garden: an animal colours board, all about what animals do with their colours.',
        'Each day three animals come up, like a flounder on the sea floor, a poison dart frog, a skunk or a hoverfly dressed as a hornet. Say whether its colours hide it, warn others to keep away, or copy a dangerous animal. A hidden animal gets a ring round it, a warning one flashes, and a copycat\u2019s dangerous twin appears beside it.',
        'There is a question a day after the cards, and thirteen facts in the notebook under Animals, from National Geographic, the American Museum of Natural History, the Smithsonian\u2019s National Zoo, the US National Park Service, the University of Colorado, the Wildlife Trusts and the Woodland Trust.'
      ]
    },
    {
      v: '1.203.1', title: 'Less memory, part six',
      lines: [
        'Five cards paint their still parts once and copy them while they play: the globe, the oceans, the galaxies, the mountains and the new Sun model. Those pictures stayed in memory after the card was closed, about 16 MB between them on a phone.',
        'Now each card lets go of them when it closes and paints them again, just the same, the next time it opens.'
      ]
    },
    {
      v: '1.203.0', title: 'Core, photosphere or corona?',
      lines: [
        'A new table in the garden: a model of the Sun on a stand, with a quarter cut away to show the layers inside, from the core in the middle out to the glowing corona.',
        'Each day three cards come up, like hydrogen turning into helium, dark sunspots, a total eclipse or the solar wind. Say which layer of the Sun it is, the core, the photosphere or the corona, and that layer glows.',
        'There is a question a day after the cards, and thirteen facts about the Sun in the notebook under Space. The facts come from NASA. And remember: never look straight at the Sun without protecting your eyes.'
      ]
    },
    {
      v: '1.202.1', title: 'A tidier notebook, part three',
      lines: [
        'The Animals part of your science notebook had grown to 24 pages, far more than any other part.',
        'Now the pages about your own body have a part of their own, Your body: bones, muscles and joints, the heart and blood, the organs, the brain, and what is passed on in families. Every page is still there, and Animals keeps the other 16.'
      ]
    },
    {
      v: '1.202.0', title: 'Cerebrum, cerebellum or brain stem?',
      lines: [
        'A new table in the garden: a brain model, a pink brain on a stand with its big cerebrum, its little cerebellum and its brain stem.',
        'Each day three cards come up, like reading a book, hearing a song, balancing on a beam, playing the piano, breathing in your sleep or blinking. Say which part of the brain does it, and that part lights up.',
        'There is a question a day after the cards, and twelve facts about the brain in the notebook under Animals. The facts come from the US National Institutes of Health and KidsHealth.'
      ]
    },
    {
      v: '1.201.1', title: 'A smaller game, part thirty',
      lines: [
        'Six more tables now share the way their key panels are drawn, and three of the older places share how they show up in the garden.',
        'And just as for the older versions, the What\u2019s new card now keeps only the names of versions 1.190 to 1.194. Together that makes the one-file copy of the game about 5 KB smaller, with every table drawn just as before.'
      ]
    },
    {
      v: '1.201.0', title: 'First, second or third class lever?',
      lines: [
        'A new table in the garden: lever models, with a toy wheelbarrow on a stand.',
        'Each day three cards come up, like a seesaw, scissors, a claw hammer pulling a nail, a wheelbarrow, standing on tiptoe, tweezers, a fishing rod or bending your arm. Say whether it is a first, second or third class lever, and the lever moves with its fulcrum, load and effort marked.',
        'There is a question a day after the cards, and eleven facts about levers in the notebook under Forces and magnets. The facts come from LEGO Education, Alloprof, the Science Learning Hub, Oak National Academy, Science North and Energy Education.'
      ]
    },
    {
      v: '1.200.1', title: 'A smaller game, part twenty-nine',
      lines: [
        'Forty-eight of the garden’s tables each carried their own copy of the same few pieces, like the name tag over a card’s picture, the arrows, the rows of a key panel and how a table shows up in the garden. Now each piece is written once and every table shares it, drawn exactly as before.',
        'That makes the one-file copy of the game about 22 KB smaller, room for another table or two.'
      ]
    },
    {
      v: '1.200.0', title: 'Head, thorax or abdomen?',
      lines: [
        'A new table in the garden: an insect model, a big wooden insect on a stand with its three parts painted in three colours.',
        'Each day three cards come up, like big compound eyes, the antennae, all six legs, the wings, a bee’s sting, an earwig’s pincers or a caterpillar’s stubby prolegs. Say whether it is on the head, the thorax or the abdomen, and that part of the insect lights up.',
        'There is a question a day after the cards, and eleven facts about insect bodies in the notebook under Animals. The facts come from NC State University’s insect science pages.'
      ]
    },
    {
      v: '1.199.1', title: 'Quicker to start',
      lines: [
        'As the game started, about a hundred and fifty tables and places each searched the whole game, every button and panel in it, for their own close buttons. Now each looks only inside its own page, where they always are.',
        'In the test browser the game gets ready in about half the time it took. Every table still opens and closes just as before.'
      ]
    },
    {
      v: '1.199.0', title: 'Wave, tide or current?',
      lines: [
        'A new table in the garden: a wave tank, a little glass box of sea with a wave curling along the top and a toy duck bobbing on it.',
        'Each day three cards come up, like ripples made by the wind, a bobbing toy duck, a tsunami, the pull of the Moon, the tidal range, the Gulf Stream or a rip current. Say whether it is a wave, a tide or a current, and the picture shows the water moving.',
        'There is a question a day after the cards, and twelve facts about moving water in the notebook under Rivers and oceans. The facts come from NOAA, the US ocean and weather agency.'
      ]
    },
    {
      v: '1.198.1', title: 'A smaller game, part twenty-eight',
      lines: [
        'The game’s two kinds of lettering came with over two hundred letters and signs each, like letters with accents from many languages, and the game only ever writes about a hundred and twenty of them. Now they carry just those, every one drawn exactly as before.',
        'That makes the one-file copy of the game about 30 KB smaller, and the game loads a little less when it starts.'
      ]
    },
    {
      v: '1.198.0', title: 'P wave, S wave or surface wave?',
      lines: [
        'A new table in the garden: a seismograph, a little drum of paper turning under a pen that draws the shaking of the ground.',
        'Each day three cards come up, like the first wave to arrive, rock squeezed and stretched, a shaken rope, a shadow on the far side of the Earth or the biggest shaking. Say whether it is a P wave, an S wave or a surface wave, and the picture shows the wave on its way.',
        'There is a question a day after the cards, and twelve facts about earthquake waves in the notebook under Rocks and the land. The facts come from the US Geological Survey and the British Geological Survey.'
      ]
    },
    {
      v: '1.197.1', title: 'A smaller game, part twenty-seven',
      lines: [
        'The part of the game that says how its buttons, cards and panels look named every table again and again in long lists: once for its buttons, again for its words, again for its picture. Each list is now written once as a short code, and the game writes it out in full as it starts, before anything is shown.',
        'That makes the one-file copy of the game about 25 KB smaller. Every table looks just as before.'
      ]
    },
    {
      v: '1.197.0', title: 'Tundra, taiga or grassland?',
      lines: [
        'A new table in the garden: a biome diorama, a little wooden box with snowy tundra, a pointy evergreen and tall grass inside.',
        'Each day three cards come up, like frozen ground, the Sun at midnight, snow sliding off the trees, a white ermine, the prairie or grass growing back after a fire. Say whether it is the tundra, the taiga or a grassland, then watch the biome come to life. There are questions to answer and facts for the notebook too.'
      ]
    },
    {
      v: '1.196.1', title: 'Questions in the game\u2019s own cards',
      lines: [
        'Renaming a tank, digging up a plant and finishing a friend\u2019s visit asked their question in the browser\u2019s own plain pop-up box, which looks nothing like the game. Inside the copy of the game in Claude that box may not be allowed to open at all, so those buttons did nothing there.',
        'Now each one asks in a card of the game\u2019s own, with clear buttons like Dig it up and Keep it, and a box to type the tank\u2019s new name in.'
      ]
    },
    {
      v: '1.196.0', title: 'Meteoroid, meteor or meteorite?',
      lines: [
        'A new table in the garden: a space rock dome, a dark, pitted rock under a glass dome, with a gold shooting star on it.',
        'Each day three cards come up, like a speck of dust in space, a shooting star, a fireball, a meteor shower, a find on the ice of Antarctica or a piece of Mars. Say whether it is a meteoroid, a meteor or a meteorite, then watch where the space rock goes: out in space, burning up in the air or down on the ground. There are questions to answer and facts for the notebook too.'
      ]
    },
    {
      v: '1.195.1', title: 'A smaller game, part twenty-six',
      lines: [
        'Thirty-five tables each drew the frame of the key beside their cards the same way, and seventy-seven wrote the same note under their cards with only the place\u2019s name changed. Each is now written once and shared.',
        'That makes the one-file copy of the game about 20 KB smaller. Every table works, reads and looks just as before.'
      ]
    },
    {
      v: '1.195.0', title: 'Hinge, ball-and-socket or pivot joint?',
      lines: [
        'A new table in the garden: a posing figure, a little wooden figure with round joints, one arm up in the air.',
        'Each day three cards come up, like bending a knee, arm circles, leg circles, shaking your head or turning your palm up and down. Say whether a hinge, ball-and-socket or pivot joint does the moving, then watch the wooden figure make the move. There are questions to answer and facts for the notebook too.'
      ]
    }
  ].concat([
    '1.194.1 A smaller game, part twenty-five',
    '1.194.0 Physical, chemical or biological weathering?',
    '1.193.1 Smoother map cards',
    '1.193.0 Weather or climate?',
    '1.192.1 A smaller game, part twenty-four',
    '1.192.0 Taproot, fibrous or aerial roots?',
    '1.191.1 Smoother galaxy cards',
    '1.191.0 Fold, block or volcanic mountain?',
    '1.190.1 How to play, up to date',
    '1.190.0 Red, yellow or blue star?',
    '1.189.1 A smaller game, part twenty-three',
    '1.189.0 Rain, snow, freezing rain or hail?',
    '1.188.1 A tidier notebook, part two',
    '1.188.0 Spiral, elliptical or irregular?',
    '1.187.1 The notebook opens sooner',
    '1.187.0 Spring tide or neap tide?',
    '1.186.1 The bee hotel rests in winter',
    '1.186.0 Who carries the pollen?',
    '1.185.1 The Decoration Box opens sooner',
    '1.185.0 Soft, medium or hard?',
    '1.184.1 Words that fit, part two',
    '1.184.0 Which phase of the Moon?',
    '1.183.1 Signs you can read',
    '1.183.0 Solar or lunar eclipse?',
    '1.182.1 Words that fit',
    '1.182.0 Which kind of metamorphosis?',
    '1.181.1 Quicker to check where the tables stand',
    '1.181.0 Which kind of plate boundary?',
    '1.180.1 A smaller game, part twenty-two',
    '1.180.0 Which layer of soil?',
    '1.179.1 The map opens sooner',
    '1.179.0 Which kind of weather front?',
    '1.178.1 Names that never sit on each other',
    '1.178.0 Which kind of desert?',
    '1.177.1 A smaller game, part twenty-one',
    '1.177.0 Which kind of glacier?',
    '1.176.1 Less work in dry places',
    '1.176.0 Which kind of coral reef?',
    '1.175.1 Easier to tell apart',
    '1.175.0 Which kind of wetland?',
    '1.174.1 A smaller game, part twenty',
    '1.174.0 Which layer of the rainforest?',
    '1.173.1 A smaller game, part nineteen',
    '1.173.0 Which kind of storm?',
    '1.172.1 A clearer map, part two',
    '1.172.0 How does heat travel?',
    '1.171.1 Less drawn off the edges, part two',
    '1.171.0 Which ocean?',
    '1.170.1 A smaller game, part eighteen',
    '1.170.0 Up through the sky',
    '1.169.1 Less drawn off the edges',
    '1.169.0 Which kind of energy?',
    '1.168.1 A smaller game, part seventeen',
    '1.168.0 Where is Earth\u2019s water?',
    '1.167.1 Less to do each frame, part three',
    '1.167.0 Which organ?',
    '1.166.1 Less to do each frame, part two',
    '1.166.0 Which continent?',
    '1.165.1 A smaller game, part sixteen',
    '1.165.0 Which orchestra family?',
    '1.164.1 A smaller game, part fifteen',
    '1.164.0 Down through the ocean',
    '1.163.1 No bumps after a quick start',
    '1.163.0 Which kind of bridge?',
    '1.162.1 Less to do each frame',
    '1.162.0 Star, planet or moon?',
    '1.161.1 A smaller game, part fourteen',
    '1.161.0 Inside the Earth',
    '1.160.1 Ready sooner, part five',
    '1.160.0 Renewable or not?',
    '1.159.1 Ready sooner, part four',
    '1.159.0 Which change of state?',
    '1.158.1 A smoother title, part seven',
    '1.158.0 Day, night or dusk?',
    '1.157.1 Smaller and smoother',
    '1.157.0 Which simple machine?',
    '1.156.1 A smaller game, part thirteen',
    '1.156.0 A river\u2019s journey',
    '1.155.1 A smaller game, part twelve',
    '1.155.0 Which sense?',
    '1.154.1 Lighter plant and volcano cards',
    '1.154.0 Inside a volcano',
    '1.153.1 A smaller game, part eleven',
    '1.153.0 Which plant group?',
    '1.152.1 Go from the short list too',
    '1.152.0 Which instrument?',
    '1.151.1 Go there from What\u2019s new',
    '1.151.0 What wore it away?',
    '1.150.1 A smaller game, part ten',
    '1.150.0 How does it help?',
    '1.149.1 Ready sooner, part three',
    '1.149.0 Muscles and joints',
    '1.148.1 Bigger words, part seven',
    '1.148.0 Which season is it?',
    '1.147.1 Bigger words, part six',
    '1.147.0 Plug, batteries or neither?',
    '1.146.1 A smoother title, part six',
    '1.146.0 A day, a month or a year?',
    '1.145.1 A tidier map, part two',
    '1.145.0 Squash, bend, twist or stretch?',
    '1.144.1 Bigger words, part five',
    '1.144.0 Up the stem',
    '1.143.1 Ready sooner, part two',
    '1.143.0 Which force is it?',
    '1.142.1 A smoother first minute',
    '1.142.0 Shines or reflects?',
    '1.141.1 Facts that stay true',
    '1.141.0 The blood\u2019s round trip',
    '1.140.1 A smoother title, part five',
    '1.140.0 Three kinds of rock',
    '1.139.1 Ready sooner',
    '1.139.0 New plants from old',
    '1.138.1 Grey squirrels and square metres',
    '1.138.0 Passed on or picked up?',
    '1.137.1 Teal dots on top',
    '1.137.0 Push or pull?',
    '1.136.1 A quicker start',
    '1.136.0 The seed tray',
    '1.135.1 Snowmen out of the way',
    '1.135.0 The life cycle wheel',
    '1.134.1 A clearer map',
    '1.134.0 The heart rate watch',
    '1.133.1 Fairer questions',
    '1.133.0 Brighter or dimmer?',
    '1.132.1 Finding places faster',
    '1.132.0 The right material',
    '1.131.1 Ready when you are',
    '1.131.0 Day and night',
    '1.130.1 Finding the way, part three',
    '1.130.0 Helping or harming?',
    '1.129.1 A smaller game, part nine',
    '1.129.0 Reading the scales',
    '1.128.1 Finding the way, part two',
    '1.128.0 Alive, dead or never alive?',
    '1.127.1 A smaller game, part eight',
    '1.127.0 Where does it live?',
    '1.126.1 Go there from the map',
    '1.126.0 What do plants need?',
    '1.125.1 A shorter list of things to do',
    '1.125.0 Fossils',
    '1.124.2 Tables come first',
    '1.124.1 Finding the way',
    '1.124.0 Go there',
    '1.123.1 Where to find things',
    '1.123.0 Skeletons',
    '1.122.1 Bigger words, part four',
    '1.122.0 The water cycle',
    '1.121.1 A smaller game, part seven',
    '1.121.0 Separating mixtures',
    '1.120.1 A smaller game, part six',
    '1.120.0 Louder or quieter?',
    '1.119.1 A smaller game, part five',
    '1.119.0 Circuit symbols',
    '1.118.1 Less memory, part five',
    '1.118.0 The washing line',
    '1.117.1 Bigger words, part three',
    '1.117.0 The shadow puppet',
    '1.116.1 Bigger words on the older tables',
    '1.116.0 The planet line-up',
    '1.115.1 Bigger words on the newest tables',
    '1.115.0 Which animal group?',
    '1.114.1 A smaller game, part four',
    '1.114.0 Can it change back?',
    '1.113.1 A quiz with more variety',
    '1.113.0 The pulley lift',
    '1.112.1 A tidier science notebook',
    '1.112.0 The gear train',
    '1.111.1 Tries remembered',
    '1.111.0 The lever lift',
    '1.110.1 A smoother title, part four',
    '1.110.0 The circuit detective',
    '1.109.1 A smaller game, part three',
    '1.109.0 Solid, liquid or gas?',
    '1.108.1 Groups when you catch',
    '1.108.0 The shape race',
    '1.107.1 A quicker Bug Book',
    '1.107.0 Groups in the Bug Book',
    '1.106.1 Fewer sums each moment',
    '1.106.0 The minibeast key',
    '1.105.1 A lighter one-file copy',
    '1.105.0 Parts of a plant',
    '1.104.1 A smaller game, part two',
    '1.104.0 The mirror puzzle',
    '1.103.2 Clearer spots far from the house',
    '1.103.1 A smaller game',
    '1.103.0 The torch test',
    '1.102.1 Room for more',
    '1.102.0 The soak test',
    '1.101.1 A smoother title, part three',
    '1.101.0 The magnet test',
    '1.100.1 Updates on the title',
    '1.100.0 Will it dissolve?',
    '1.99.1 New things first',
    '1.99.0 The bulb tester',
    '1.98.1 Less memory, part four',
    '1.98.0 The ramp race',
    '1.97.2 Updates wait their turn',
    '1.97.1 Notebook news',
    '1.97.0 The quiz of the day',
    '1.96.1 Little helps',
    '1.96.0 The colour detective',
    '1.95.1 Smaller updates, part two',
    '1.95.0 My science notebook',
    '1.94.1 Kinder to fast screens, part two',
    '1.94.0 The pepper dish',
    '1.93.1 Kinder to fast screens',
    '1.93.0 The sink or float tub',
    '1.92.1 Smaller updates',
    '1.92.0 The cup telephone',
    '1.91.1 Less memory, part three',
    '1.91.0 Badges for things to do',
    '1.90.1 The map opens straight away',
    '1.90.0 Things to do on the map',
    '1.89.1 All sound off means off',
    '1.89.0 The helicopter drop',
    '1.88.1 Cards rest when nothing moves, part two',
    '1.88.0 The pendulum race',
    '1.87.2 Fairer questions',
    '1.87.1 Cards rest when nothing moves',
    '1.87.0 The static balloon',
    '1.86.1 Less memory for the shop and the character maker',
    '1.86.0 Things to do today',
    '1.85.1 Less memory for pictures, part two',
    '1.85.0 The density tower',
    '1.84.1 Less memory for pictures',
    '1.84.0 The cabbage colour test',
    '1.83.1 Pictures ready before you play',
    '1.83.0 The blubber glove',
    '1.82.1 A lighter first moment in the garden',
    '1.82.0 The ice melt race',
    '1.81.1 Smoother nests on the title',
    '1.81.0 The soil jar',
    '1.80.1 A smoother title in winter',
    '1.80.0 Spore prints',
    '1.79.1 Settled in before you start',
    '1.79.0 The pill bug choice box',
    '1.78.1 The title shows sooner',
    '1.78.0 The bottle band',
    '1.77.1 Smaller steps for new ground',
    '1.77.0 The leaf compass',
    '1.76.1 Quicker plant pictures',
    '1.76.0 The rainbow maker',
    '1.75.1 Smoother first seconds',
    '1.75.0 The cone in a bottle',
    '1.74.1 The ground is ready in time',
    '1.74.0 The bean jar',
    '1.73.1 Fewer stutters by the water',
    '1.73.0 The water bear hunt',
    '1.72.1 Less checking near the house',
    '1.72.0 The wind watch',
    '1.71.1 A smoother step into the garden',
    '1.71.0 The sock walk',
    '1.70.1 The garden loads a little faster',
    '1.70.0 Bark rubbings',
    '1.69.1 A quicker start in winter',
    '1.69.0 The beak buffet',
    '1.68.1 Quicker into the garden',
    '1.68.0 The compost heap',
    '1.67.1 Smoother first seconds',
    '1.67.0 The squirrel\u2019s stash',
    '1.66.2 Peeking under the ice again',
    '1.66.1 A tidier What\u2019s new card',
    '1.66.0 Ice suncatchers',
    '1.65.1 A quicker first moment',
    '1.65.0 The feather finder',
    '1.64.1 Quicker first steps',
    '1.64.0 The gall detective',
    '1.63.1 A lighter sky',
    '1.63.0 Cloud spotting',
    '1.62.1 Quicker loading',
    '1.62.0 Pine, spruce or fir?',
    '1.61.1 Smoother first moments',
    '1.61.0 The lichen stone',
    '1.60.1 Hints wait their turn',
    '1.60.0 Owl pellets',
    '1.59.1 Quicker nests',
    '1.59.0 The trail camera',
    '1.58.1 Quicker start',
    '1.58.0 Winter plans',
    '1.57.1 Quicker ground',
    '1.57.0 Tree rings',
    '1.56.1 Smoother water',
    '1.56.0 The seed tower',
    '1.55.1 Water ready sooner',
    '1.55.0 The Moon diary',
    '1.54.1 Quicker set-up',
    '1.54.0 Winter nests',
    '1.53.1 Quicker water',
    '1.53.0 The shadow stick',
    '1.52.1 Quicker hiding places',
    '1.52.0 Winter twigs',
    '1.51.1 Quicker look-ups',
    '1.51.0 The winter moth',
    '1.50.1 A lighter world build',
    '1.50.0 Life under the snow',
    '1.49.1 A quicker start',
    '1.49.0 Measuring the snow',
    '1.48.1 Fewer drawing steps',
    '1.48.0 Water for winter birds',
    '1.47.1 Quicker on the way back',
    '1.47.0 Sledging',
    '1.46.1 A quicker house and bee hotel',
    '1.46.0 Owl prowl',
    '1.45.1 Less painting every moment',
    '1.45.0 Pine cone feeders',
    '1.44.1 Fewer stutters on long walks',
    '1.44.0 The Christmas Bird Count',
    '1.43.1 Less tidying up',
    '1.43.0 Snowy branches',
    '1.42.1 Lighter grass and flowers',
    '1.42.0 Under the ice',
    '1.41.1 Smoother plants and stones',
    '1.41.0 Feeder Watch',
    '1.40.0 The shortest day',
    '1.39.0 Who is out in winter',
    '1.38.0 Snow angels',
    '1.37.0 Tracks in the snow',
    '1.36.1 Smoother by the water',
    '1.36.0 The snowflake lens',
    '1.35.1 Smooth snow',
    '1.35.0 Snow days',
    '1.34.2 Twinkles on the map',
    '1.34.1 Clear sound',
    '1.34.0 Leaf detective',
    '1.33.3 A little tidy-up',
    '1.33.2 The whole garden, every time',
    '1.33.1 Clear pictures',
    '1.33.0 Rock hounding',
    '1.32.1 A quicker start',
    '1.32.0 Animal tracks',
    '1.31.0 The Pond Book',
    '1.30.0 Pond dipping',
    '1.29.0 The bee hotel',
    '1.28.0 From egg to butterfly',
    '1.27.1 Smoother in Dog\u2019s Paradise and the woods',
    '1.27.0 Under logs and stones',
    '1.26.0 The moth sheet',
    '1.25.4 Smoother by the water and on the oak savanna',
    '1.25.3 Smoother in the taiga and the dog park',
    '1.25.2 Smoother in the woods and the scablands',
    '1.25.1 Smoother in the grass',
    '1.25.0 Garden beds of her own',
    '1.24.5 Smoother everywhere',
    '1.24.4 More eye colours',
    '1.24.3 A smoother grove and marsh',
    '1.24.2 Tidier buttons',
    '1.24.1 No more clicks',
    '1.24.0 Better buttons and livelier fish',
    '1.23.0 A polish, top to toe',
    '1.22.0 Favours and ranks',
    '1.21.0 The night sky',
    '1.20.1 Round letters everywhere',
    '1.20.0 Brighter, bouncier, and all about you',
    '1.19.0 A tidier, smoother garden',
    '1.18.0 Dog\u2019s Paradise, and a garden full of things to pick',
    '1.17.0 Walk anywhere, or just tap where you want to go',
    '1.16.0 A cottage your size, hats that fit, and a calmer horse',
    '1.15.1 A new sign on the bookshelf',
    '1.15.0 The Critter Compendium, fishing in the marsh, and Cookie',
    '1.14.0 Thirty-one new friends, seven new places, and a horse to ride',
    '1.13.0 Six new places, berries, and friends that hunt',
    '1.12.1 One you look at and leave alone',
    '1.12.0 Fruit to pick, a footbridge, and twenty new bugs',
    '1.11.1 Your friend really comes with you',
    '1.11.0 Everything Guin asked for',
    '1.10.1 Getting rid of a tank',
    '1.10.0 Garden Friends',
    '1.9.2 Quieter water',
    '1.9.1 Rock-pool creatures need water',
    '1.9.0 Music, settings and a friend pass',
    '1.8.0 Rivers, the beach and rock pools',
    '1.7.0 Lots more bugs'
  ].map(function (s) { var i = s.indexOf(' '); return { v: s.slice(0, i), title: s.slice(i + 1), lines: [] }; }));

  /* Everything newer than `since`, newest first. */
  GG.changesSince = function (since) {
    if (!since) return [];
    var out = [];
    for (var i = 0; i < GG.CHANGELOG.length; i++) {
      if (GG.cmpVersion(GG.CHANGELOG[i].v, since) > 0) out.push(GG.CHANGELOG[i]);
    }
    return out;
  };

  GG.cmpVersion = function (a, b) {
    var pa = String(a).split('.'), pb = String(b).split('.');
    for (var i = 0; i < 3; i++) {
      var x = parseInt(pa[i] || '0', 10), y = parseInt(pb[i] || '0', 10);
      if (x !== y) return x < y ? -1 : 1;
    }
    return 0;
  };
})(window.GG = window.GG || {});
