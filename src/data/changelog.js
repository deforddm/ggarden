/* What changed, in words Guin can read.

   When the game starts and the saved version is older than this one, the
   "What's new" card appears with everything she has missed since. Add a new
   entry at the TOP whenever you ship, and bump GG.VERSION to match.

   v1.127.1: for the versions before 1.100, only the version and its title
   are kept here, so the What's new card can still list them; what each one
   said is in HISTORY.md, beside the README, and no longer in the game.
   v1.150.1: the same for the versions before 1.130.
   v1.153.1: and for the versions before 1.140.
   v1.155.1: and for the versions before 1.150. */
(function (GG) {
  'use strict';

  GG.VERSION = '1.173.0';

  GG.CHANGELOG = [
    {
      v: '1.173.0', title: 'Which kind of storm?',
      lines: [
        'A new table in the garden: a little toy storm cloud with a yellow lightning bolt, and a snowflake beside it.',
        'Each day three cards come up, like a rumble of thunder, a narrow spinning column of air, a calm eye in a giant storm or snow blown off the ground. Say whether it is a thunderstorm, a tornado, a hurricane or a blizzard, then watch the picture come alive.'
      ]
    },
    {
      v: '1.172.1', title: 'A clearer map, part two',
      lines: [
        'With a hundred things to do, the map had a hundred teal dots on it, and they hid the names of the places. Now things to do close together share one dot, with a number on it to say how many are waiting there. Tap it and you go to the nearest one.'
      ]
    },
    {
      v: '1.172.0', title: 'How does heat travel?',
      lines: [
        'A new table in the garden: a little pot with a spoon in it, and a little red lamp.',
        'Each day three cards come up, like a spoon in a pot on the stove, a rising bubble of warm air, a breeze, a campfire or sunshine. Say whether the heat travels by conduction, convection or radiation, then watch the picture come alive.'
      ]
    },
    {
      v: '1.171.1', title: 'Less drawn off the edges, part two',
      lines: [
        'Grass, flowers, reeds and other little plants just past the edge of the screen still had the canvas set up for them every frame, even though nothing of them was drawn. Now they are skipped before that, so a phone does about half as much of that work each frame. The garden looks exactly the same.'
      ]
    },
    {
      v: '1.171.0', title: 'Which ocean?',
      lines: [
        'A new table in the garden: a little map of the world, the seas painted blue.',
        'Each day three cards come up, like the biggest ocean, the one named after Atlas, the warmest, the one all round Antarctica or the smallest. Say whether it is the Pacific, Atlantic, Indian, Southern or Arctic Ocean, then watch that ocean light up on the map.'
      ]
    },
    {
      v: '1.170.1', title: 'A smaller game, part eighteen',
      lines: [
        'Eighty-six of the tables each had their own copy of a few little helpers: finding a card by its name, drawing a dot or a shape, telling whether it is night, and dimming the card after dark. Now they all share one copy, so the game is a little smaller to download. Every table and every card looks exactly as it did, by day and by night.'
      ]
    },
    {
      v: '1.170.0', title: 'Up through the sky',
      lines: [
        'A new table in the garden: a tall glass tower, banded blue from pale at the bottom to nearly black at the top, the layers of the air.',
        'Each day three cards come up, like rain clouds, the ozone layer, a shooting star, the Space Station or an aurora. Say which layer each is in, from the troposphere up to the exosphere, then watch the picture come alive and the tower light up that layer.'
      ]
    },
    {
      v: '1.169.1', title: 'Less drawn off the edges',
      lines: [
        'Bits of trees, bamboo, crops and other plants that sit just past the edge of the screen were still being drawn every frame, where nobody could see them. Now they are left out, so a phone draws about 100 fewer pictures each frame. The garden looks exactly the same.'
      ]
    },
    {
      v: '1.169.0', title: 'Which kind of energy?',
      lines: [
        'A new table in the garden: a little bulb, a spring and a drum.',
        'Each day three cards come up, like sunshine, the wind, a drum, lightning or a battery. Say whether each is light, heat, motion, sound, electrical or chemical energy, then watch the picture come alive.'
      ]
    },
    {
      v: '1.168.1', title: 'A smaller game, part seventeen',
      lines: [
        'Eighty-three of the tables each had their own copy of how to start painting their little picture in the garden, and eighty-one had their own copy of how to start drawing their card. Now they share one copy of each, so the game is a little smaller to download. Every table and every card looks exactly as it did.'
      ]
    },
    {
      v: '1.168.0', title: 'Where is Earth\u2019s water?',
      lines: [
        'A new table in the garden: a little model of a mountain with its glacier, a lake and a river, the ground cut open, and the sea.',
        'Each day three clues come up, like salt water, frozen fresh water, tiny spaces between rocks or Lake Baikal. Say whether that water is in the oceans, in ice and glaciers, under the ground, or in lakes and rivers, then watch that part of the model come alive.'
      ]
    },
    {
      v: '1.167.1', title: 'Less to do each frame, part three',
      lines: [
        'Many times a second, the game used to ask all ninety-five things to do whether she was standing close enough to one to show its button. Now it only asks the ones that are near her, using the same list of where they all stand as in the last update. The buttons come up exactly as before.'
      ]
    },
    {
      v: '1.167.0', title: 'Which organ?',
      lines: [
        'A new table in the garden: a little model of a person.',
        'Each day three cards come up about the heart, the lungs, the brain or the skin, like four chambers, tiny air sacs, keeping your balance or sweating. Say which organ each one is about, then watch the model show it at work: the heart beating, the lungs breathing, messages running from the brain, or the skin keeping germs out.'
      ]
    },
    {
      v: '1.166.1', title: 'Less to do each frame, part two',
      lines: [
        'With ninety-four things to do around the garden, the game used to ask every one of them, many times a second, whether it was on the screen. Now it remembers where they all are and only asks the ones near the screen, which is a few times less work. Everything looks and works just as it did.'
      ]
    },
    {
      v: '1.166.0', title: 'Which continent?',
      lines: [
        'A new table in the garden: a little globe on a stand.',
        'Each day three famous places come up, like Mount Everest, the Sahara, the Great Lakes, the Andes, the Alps, the Great Barrier Reef or Antarctica\u2019s thick ice. Say which of the seven continents each one is on, then watch a pin drop onto a map of the world and the continent light up.'
      ]
    },
    {
      v: '1.165.1', title: 'A smaller game, part sixteen',
      lines: [
        'Many of the older tables each had their own copy of the same four little bits: the glint that twinkles over a table while something is waiting there, fitting the card\u2019s picture to the screen, picking the day\u2019s question, and working out which card the picture shows. Now they share one copy of each, so the game is a little smaller to download. Every card and every table looks exactly as it did.'
      ]
    },
    {
      v: '1.165.0', title: 'Which orchestra family?',
      lines: [
        'A new table in the garden: a music stand with a little drum.',
        'Each day three instruments come up: the violin, the cello, the flute, the bassoon, the trumpet, the tuba, the timpani, the cymbals and more. Say whether each is in the strings, the woodwind, the brass or the percussion, then watch it being played and see the sound spread out.'
      ]
    },
    {
      v: '1.164.1', title: 'A smaller game, part fifteen',
      lines: [
        'Thirty-two of the newer tables each had their own copy of the same three bits of drawing: the name of each card in a white box, the right answer at the top once a card has run, and the row of today\u2019s three cards with their ticks and crosses. Now they share one copy of each, so the game is a little smaller to download. Every card looks exactly as it did.'
      ]
    },
    {
      v: '1.164.0', title: 'Down through the ocean',
      lines: [
        'A new table in the garden: a tall model of the ocean, from the bright water at the top to the black deep.',
        'Each day three clue cards come up, like the top 200 metres, very faint sunlight, or light that comes only from animals. Say whether it is the sunlight zone, the twilight zone, the midnight zone or the abyss, then watch a little yellow submersible dive down to it.'
      ]
    },
    {
      v: '1.163.1', title: 'No bumps after a quick start',
      lines: [
        'If you go into the garden the moment the game opens, the tables near the house are still worked out first, one each moment. But since version 1.160.1 the soak test and the tables after it then started looking for their places before the far spots were ready, and the first few made the garden stop for a moment. Now they wait for the far spots, just as they do on the title, so there are no bumps. Every table stands just where it did, ready about a quarter of a second later.'
      ]
    },
    {
      v: '1.163.0', title: 'Which kind of bridge?',
      lines: [
        'A new table in the garden: a model of a river, ready for a bridge.',
        'Each day three cards come up: Tarr Steps, the Sydney Harbour Bridge, the Pont du Gard, the Golden Gate Bridge, the Millau Viaduct and more. Say whether each is a beam, an arch, a suspension or a cable-stayed bridge, then watch it being built from both banks, see something cross it, and see where its weight goes.'
      ]
    },
    {
      v: '1.162.1', title: 'Less to do each frame',
      lines: [
        'Many times a second the garden checks which tables are ready, so each one knows if it must look again for its place. That check used to write out the whole list again every time, though it almost never changes. Now it only writes out the part after a change, so the check takes about a third of the time it did. Every table stands just where it did.'
      ]
    },
    {
      v: '1.162.0', title: 'Star, planet or moon?',
      lines: [
        'A new table in the garden: a chart of things in space.',
        'Each day three cards come up: the Sun, Sirius, Jupiter, Mars, Pluto, Ceres, the Moon, Titan and more. Say whether each is a star, a planet, a dwarf planet or a moon, then watch it glow, or go round the Sun, or go round its planet.'
      ]
    },
    {
      v: '1.161.1', title: 'A smaller game, part fourteen',
      lines: [
        'Eighteen of the older tables each had their own copy of the same three jobs: working out what to keep clear of, checking for water nearby, and giving their first hint. Now they share one copy of each, so the game is a little smaller to download. Every table stands just where it did, and says just what it did.'
      ]
    },
    {
      v: '1.161.0', title: 'Inside the Earth',
      lines: [
        'A new table in the garden: a model of the Earth, with a slice cut out to show the layers inside.',
        'Each day three clue cards come up, like the thinnest layer or the one that makes a compass work. Say whether it is the crust, the mantle, the outer core or the inner core, then watch a drill go down to that layer.'
      ]
    },
    {
      v: '1.160.1', title: 'Ready sooner, part five',
      lines: [
        'If you press Play straight away, the tables near the house are ready about a second and a half sooner, and every table in the garden is ready a little sooner too. Every table stands just where it did.'
      ]
    },
    {
      v: '1.160.0', title: 'Renewable or not?',
      lines: [
        'A new table in the garden: an energy sources table.',
        'Each day three cards come up: solar panels, a wind turbine, a dam, hot springs, a log pile, coal, an oil pump, a gas pipeline, a nuclear power station and a petrol pump. Say whether each is renewable or non-renewable, then watch a gauge show how much is left.'
      ]
    },
    {
      v: '1.159.1', title: 'Ready sooner, part four',
      lines: [
        'If you press Play straight away, the tables in the garden now all find their places sooner. The game looks at the kind of ground at each spot first, and most spots far from the house are on ground no table stands on, so it rules those out quickly and moves on. Every table stands just where it did.'
      ]
    },
    {
      v: '1.159.0', title: 'Which change of state?',
      lines: [
        'A new table in the garden: a chart of solids, liquids and gases.',
        'Each day three cards come up: a candle, a snowman in the sun, a pond freezing over, wet washing on a line, a steamy mirror, and more. Say whether it is melting, freezing, evaporating or condensing, then watch the change happen and its arrow light up on the chart.'
      ]
    },
    {
      v: '1.158.1', title: 'A smoother title, part seven',
      lines: [
        'While you look at the title, the game works out where every table in the garden stands. It checks each spot for trees and bushes in front, and it used to ask about every plant nearby. Now it only asks about the ones close enough in front to matter: about a tenth as many questions, and every table stands just where it did.'
      ]
    },
    {
      v: '1.158.0', title: 'Day, night or dusk?',
      lines: [
        'A new table in the garden: a day and night board.',
        'Each day three animal cards come up: a little brown bat, a raccoon, a mule deer, a honey bee, a hummingbird, and more. Say whether it is busiest in the day, at night, or at dawn and dusk, then watch the sky turn to that time.'
      ]
    },
    {
      v: '1.157.1', title: 'Smaller and smoother',
      lines: [
        'The copy of the game that comes as one single file is smaller again, so there is room for more new things to do. The pictures pick a pen colour, draw a straight line and centre their words thousands of times, and those steps are now written once and shared. Every picture looks exactly the same as before.',
        'The six newest tables, out on the mountains, the tundra and the badlands, used to each make the title stop for a moment while they worked out where to stand. Now the title works that out ahead, a little at a time, and they stand just where they did.'
      ]
    },
    {
      v: '1.157.0', title: 'Which simple machine?',
      lines: [
        'A new table in the garden: a shelf of tiny simple machines.',
        'Each day three cards come up: a seesaw, a flagpole, an axe splitting a log, a wheelchair ramp, a light bulb, a crane, and more. Say whether it is a lever, a wheel and axle, a pulley, an inclined plane, a wedge or a screw, then watch that machine light up on the shelf.'
      ]
    },
    {
      v: '1.156.1', title: 'A smaller game, part thirteen',
      lines: [
        'The copy of the game that comes as one single file is smaller again, by about 80 KB, so there is lots of room for more new things to do.',
        'The pictures start a shape, close a shape and fill a box thousands of times. Each of those little steps is now written once and shared. Every picture looks exactly the same as before.'
      ]
    },
    {
      v: '1.156.0', title: 'A river\u2019s journey',
      lines: [
        'A new table in the garden: a long river model, from a hill at one end to the sea at the other.',
        'Each day three cards come up: water bubbling out of a hillside, a little stream joining a big river, water crashing over hard rock, a river looping across flat fields, a delta at the edge of the sea, and more. Say whether it is the source, a tributary, a waterfall, a meander or the mouth, then watch that part light up on the model.',
        'The little hint words under the plant group, volcano and senses cards are a bit bigger, so they are easier to read.'
      ]
    },
    {
      v: '1.155.1', title: 'A smaller game, part twelve',
      lines: [
        'The copy of the game that comes as one single file is smaller again, so there is room for more new things to do.',
        'Lots of the things to do drew the same little wooden table, and worked out the same timings, each in their own way. Now they share one. The game itself is exactly the same.'
      ]
    },
    {
      v: '1.155.0', title: 'Which sense?',
      lines: [
        'A new table in the garden: the senses table, with four cards standing on it, an eye, an ear, a nose and a hand.',
        'Each day three animals come up, each doing something clever: a bat finding its way in the dark, a bee following patterns we cannot see, a snake flicking its tongue, a spider waiting in its web, a star-nosed mole patting its way along, and more. Say whether it is using sight, hearing, smell or touch, then watch that card light up.'
      ]
    },
    {
      v: '1.154.1', title: 'Lighter plant and volcano cards',
      lines: [
        'The plant sorting table and the volcano model are lighter work for your tablet now. The parts of a picture that never move, like a wall of moss cushions, are painted once instead of over and over, and the many little dots and lines are drawn together. They look just the same.'
      ]
    },
    {
      v: '1.154.0', title: 'Inside a volcano',
      lines: [
        'A new table in the garden: a model volcano, cut in half so you can see inside it.',
        'Each day three cards come up: melted rock deep underground, a red-hot river down the mountain, lava like coils of rope, a crack puffing out gas, a great bowl at the top, a tall grey cloud, and more. Say whether it is magma, lava, the vent, the crater or the ash cloud, then watch that part light up on the model.',
        'The big idea: melted rock is called magma while it is underground, and lava once it is out on the surface.'
      ]
    },
    {
      v: '1.153.1', title: 'A smaller game, part eleven',
      lines: [
        'The copy of the game that comes as one single file is a little smaller again, so there is room for more new things to do.',
        'Most of the things to do each had their own copy of the same few drawing tools. Now they all share one. The game itself is exactly the same.'
      ]
    },
    {
      v: '1.153.0', title: 'Which plant group?',
      lines: [
        'A new table in the garden: the plant sorting table, with four little trays for flowering plants, conifers, ferns and mosses.',
        'Each day three cards come up, each with a plant or a part of one to look at: a sunflower, an oak tree in spring, grass, a pine, a larch, a spruce, bracken, brown dots under a frond, curled-up new fronds, moss cushions, tiny capsules on stalks, or moss after rain. Say which group it is in, then watch for its secret: seeds in a flower, a cone opening, a fern\u2019s spores, or a moss capsule opening.',
        'Some are tricky: an oak tree and grass both have flowers, though they are easy to miss, and a larch is a conifer that drops its needles in autumn.'
      ]
    },
    {
      v: '1.152.1', title: 'Go from the short list too',
      lines: [
        'After a long time away, the What\u2019s new card shows the three newest things in full and lists the rest underneath. Now every new thing to do in that list has its own green Go button too, so you can walk straight to any of them.'
      ]
    },
    {
      v: '1.152.0', title: 'Which instrument?',
      lines: [
        'A new table in the garden: the weather station, with a white box on legs, a rain gauge and a tall mast with spinning cups and a wind vane.',
        'Each day three cards come up. Some show an instrument up close, and some ask what you would use to find something out: how warm the air is, how much rain fell in the night, whether there is wind enough for a kite, or which way the wind is coming from. Pick the thermometer, the rain gauge, the anemometer or the wind vane, then watch it measure.'
      ]
    },
    {
      v: '1.151.1', title: 'Go there from What\u2019s new',
      lines: [
        'When the garden has grown and the card says what is new, each new thing to do on it now has a Go there button. Tap it and you walk all the way there, round the water and the trees, just like Go on the list of things to do.',
        'If its place is still being worked out in your first few seconds back in the garden, you set off as soon as it is ready. Move or tap anywhere to stop.'
      ]
    },
    {
      v: '1.151.0', title: 'What wore it away?',
      lines: [
        'A new table in the garden: the postcard rack. Each day three postcards come out, each of a wild place with one part circled: a deep canyon, rounded river pebbles, the dry coulees of Washington\u2019s scablands, a sea cave, a sea arch, a sea stack, sand dunes, a dune with one steep side, a desert rock cut with grooves, a U-shaped valley, a rock covered in scratches or a rock split by frost.',
        'Say what shaped it: running water, waves, wind or ice. Then watch it at work.'
      ]
    },
    {
      v: '1.150.1', title: 'A smaller game, part ten',
      lines: [
        'The copy of the game that comes as one single file is smaller again, so there is room for more new tables.',
        'The settings for how each table\u2019s card looks were written out again for every one of the seventy-eight tables. Now the ones that are the same everywhere are written once, and the spare spaces and notes are left out. The words of What\u2019s new for the versions before 1.130 have moved to the history page too. Everything looks and plays exactly the same.'
      ]
    },
    {
      v: '1.150.0', title: 'How does it help?',
      lines: [
        'A new table in the garden: the animal album. Each day three pages are turned, each with an animal and one of its features circled: a musk ox\u2019s woolly coat, a polar bear\u2019s small ears, a moose\u2019s hollow hairs, a fennec fox\u2019s huge ears, an elephant\u2019s flapping ears, a desert animal out at night, a snowshoe hare, an arctic fox, a stick insect, a caribou\u2019s wide hooves, a walrus or a gecko\u2019s toes.',
        'Say how the feature helps: keeping warm, keeping cool, hiding or getting about. Then watch it work.',
        'Sparkles for each day\u2019s three, more when all three are right, and a question a day about adaptations. The facts go in the notebook.'
      ]
    },
    {
      v: '1.149.1', title: 'Ready sooner, part three',
      lines: []
    },
    {
      v: '1.149.0', title: 'Muscles and joints',
      lines: []
    },
    {
      v: '1.148.1', title: 'Bigger words, part seven',
      lines: []
    },
    {
      v: '1.148.0', title: 'Which season is it?',
      lines: []
    },
    {
      v: '1.147.1', title: 'Bigger words, part six',
      lines: []
    },
    {
      v: '1.147.0', title: 'Plug, batteries or neither?',
      lines: []
    },
    {
      v: '1.146.1', title: 'A smoother title, part six',
      lines: []
    },
    {
      v: '1.146.0', title: 'A day, a month or a year?',
      lines: []
    },
    {
      v: '1.145.1', title: 'A tidier map, part two',
      lines: []
    },
    {
      v: '1.145.0', title: 'Squash, bend, twist or stretch?',
      lines: []
    },
    {
      v: '1.144.1', title: 'Bigger words, part five',
      lines: []
    },
    {
      v: '1.144.0', title: 'Up the stem',
      lines: []
    },
    {
      v: '1.143.1', title: 'Ready sooner, part two',
      lines: []
    },
    {
      v: '1.143.0', title: 'Which force is it?',
      lines: []
    },
    {
      v: '1.142.1', title: 'A smoother first minute',
      lines: []
    },
    {
      v: '1.142.0', title: 'Shines or reflects?',
      lines: []
    },
    {
      v: '1.141.1', title: 'Facts that stay true',
      lines: []
    },
    {
      v: '1.141.0', title: 'The blood\u2019s round trip',
      lines: []
    },
    {
      v: '1.140.1', title: 'A smoother title, part five',
      lines: []
    },
    {
      v: '1.140.0', title: 'Three kinds of rock',
      lines: []
    },
    {
      v: '1.139.1', title: 'Ready sooner',
      lines: []
    },
    {
      v: '1.139.0', title: 'New plants from old',
      lines: []
    },
    {
      v: '1.138.1', title: 'Grey squirrels and square metres',
      lines: []
    },
    {
      v: '1.138.0', title: 'Passed on or picked up?',
      lines: []
    },
    {
      v: '1.137.1', title: 'Teal dots on top',
      lines: []
    },
    {
      v: '1.137.0', title: 'Push or pull?',
      lines: []
    },
    {
      v: '1.136.1', title: 'A quicker start',
      lines: []
    },
    {
      v: '1.136.0', title: 'The seed tray',
      lines: []
    },
    {
      v: '1.135.1', title: 'Snowmen out of the way',
      lines: []
    },
    {
      v: '1.135.0', title: 'The life cycle wheel',
      lines: []
    },
    {
      v: '1.134.1', title: 'A clearer map',
      lines: []
    },
    {
      v: '1.134.0', title: 'The heart rate watch',
      lines: []
    },
    {
      v: '1.133.1', title: 'Fairer questions',
      lines: []
    },
    {
      v: '1.133.0', title: 'Brighter or dimmer?',
      lines: []
    },
    {
      v: '1.132.1', title: 'Finding places faster',
      lines: []
    },
    {
      v: '1.132.0', title: 'The right material',
      lines: []
    },
    {
      v: '1.131.1', title: 'Ready when you are',
      lines: []
    },
    {
      v: '1.131.0', title: 'Day and night',
      lines: []
    },
    {
      v: '1.130.1', title: 'Finding the way, part three',
      lines: []
    },
    {
      v: '1.130.0', title: 'Helping or harming?',
      lines: []
    },
    {
      v: '1.129.1', title: 'A smaller game, part nine',
      lines: []
    },
    {
      v: '1.129.0', title: 'Reading the scales',
      lines: []
    },
    {
      v: '1.128.1', title: 'Finding the way, part two',
      lines: []
    },
    {
      v: '1.128.0', title: 'Alive, dead or never alive?',
      lines: []
    },
    {
      v: '1.127.1', title: 'A smaller game, part eight',
      lines: []
    },
    {
      v: '1.127.0', title: 'Where does it live?',
      lines: []
    },
    {
      v: '1.126.1', title: 'Go there from the map',
      lines: []
    },
    {
      v: '1.126.0', title: 'What do plants need?',
      lines: []
    },
    {
      v: '1.125.1', title: 'A shorter list of things to do',
      lines: []
    },
    {
      v: '1.125.0', title: 'Fossils',
      lines: []
    },
    {
      v: '1.124.2', title: 'Tables come first',
      lines: []
    },
    {
      v: '1.124.1', title: 'Finding the way',
      lines: []
    },
    {
      v: '1.124.0', title: 'Go there',
      lines: []
    },
    {
      v: '1.123.1', title: 'Where to find things',
      lines: []
    },
    {
      v: '1.123.0', title: 'Skeletons',
      lines: []
    },
    {
      v: '1.122.1', title: 'Bigger words, part four',
      lines: []
    },
    {
      v: '1.122.0', title: 'The water cycle',
      lines: []
    },
    {
      v: '1.121.1', title: 'A smaller game, part seven',
      lines: []
    },
    {
      v: '1.121.0', title: 'Separating mixtures',
      lines: []
    },
    {
      v: '1.120.1', title: 'A smaller game, part six',
      lines: []
    },
    {
      v: '1.120.0', title: 'Louder or quieter?',
      lines: []
    },
    {
      v: '1.119.1', title: 'A smaller game, part five',
      lines: []
    },
    {
      v: '1.119.0', title: 'Circuit symbols',
      lines: []
    },
    {
      v: '1.118.1', title: 'Less memory, part five',
      lines: []
    },
    {
      v: '1.118.0', title: 'The washing line',
      lines: []
    },
    {
      v: '1.117.1', title: 'Bigger words, part three',
      lines: []
    },
    {
      v: '1.117.0', title: 'The shadow puppet',
      lines: []
    },
    {
      v: '1.116.1', title: 'Bigger words on the older tables',
      lines: []
    },
    {
      v: '1.116.0', title: 'The planet line-up',
      lines: []
    },
    {
      v: '1.115.1', title: 'Bigger words on the newest tables',
      lines: []
    },
    {
      v: '1.115.0', title: 'Which animal group?',
      lines: []
    },
    {
      v: '1.114.1', title: 'A smaller game, part four',
      lines: []
    },
    {
      v: '1.114.0', title: 'Can it change back?',
      lines: []
    },
    {
      v: '1.113.1', title: 'A quiz with more variety',
      lines: []
    },
    {
      v: '1.113.0', title: 'The pulley lift',
      lines: []
    },
    {
      v: '1.112.1', title: 'A tidier science notebook',
      lines: []
    },
    {
      v: '1.112.0', title: 'The gear train',
      lines: []
    },
    {
      v: '1.111.1', title: 'Tries remembered',
      lines: []
    },
    {
      v: '1.111.0', title: 'The lever lift',
      lines: []
    },
    {
      v: '1.110.1', title: 'A smoother title, part four',
      lines: []
    },
    {
      v: '1.110.0', title: 'The circuit detective',
      lines: []
    },
    {
      v: '1.109.1', title: 'A smaller game, part three',
      lines: []
    },
    {
      v: '1.109.0', title: 'Solid, liquid or gas?',
      lines: []
    },
    {
      v: '1.108.1', title: 'Groups when you catch',
      lines: []
    },
    {
      v: '1.108.0', title: 'The shape race',
      lines: []
    },
    {
      v: '1.107.1', title: 'A quicker Bug Book',
      lines: []
    },
    {
      v: '1.107.0', title: 'Groups in the Bug Book',
      lines: []
    },
    {
      v: '1.106.1', title: 'Fewer sums each moment',
      lines: []
    },
    {
      v: '1.106.0', title: 'The minibeast key',
      lines: []
    },
    {
      v: '1.105.1', title: 'A lighter one-file copy',
      lines: []
    },
    {
      v: '1.105.0', title: 'Parts of a plant',
      lines: []
    },
    {
      v: '1.104.1', title: 'A smaller game, part two',
      lines: []
    },
    {
      v: '1.104.0', title: 'The mirror puzzle',
      lines: []
    },
    {
      v: '1.103.2', title: 'Clearer spots far from the house',
      lines: []
    },
    {
      v: '1.103.1', title: 'A smaller game',
      lines: []
    },
    {
      v: '1.103.0', title: 'The torch test',
      lines: []
    },
    {
      v: '1.102.1', title: 'Room for more',
      lines: []
    },
    {
      v: '1.102.0', title: 'The soak test',
      lines: []
    },
    {
      v: '1.101.1', title: 'A smoother title, part three',
      lines: []
    },
    {
      v: '1.101.0', title: 'The magnet test',
      lines: []
    },
    {
      v: '1.100.1', title: 'Updates on the title',
      lines: []
    },
    {
      v: '1.100.0', title: 'Will it dissolve?',
      lines: []
    },
    {
      v: '1.99.1', title: 'New things first',
      lines: []
    },
    {
      v: '1.99.0', title: 'The bulb tester',
      lines: []
    },
    {
      v: '1.98.1', title: 'Less memory, part four',
      lines: []
    },
    {
      v: '1.98.0', title: 'The ramp race',
      lines: []
    },
    {
      v: '1.97.2', title: 'Updates wait their turn',
      lines: []
    },
    {
      v: '1.97.1', title: 'Notebook news',
      lines: []
    },
    {
      v: '1.97.0', title: 'The quiz of the day',
      lines: []
    },
    {
      v: '1.96.1', title: 'Little helps',
      lines: []
    },
    {
      v: '1.96.0', title: 'The colour detective',
      lines: []
    },
    {
      v: '1.95.1', title: 'Smaller updates, part two',
      lines: []
    },
    {
      v: '1.95.0', title: 'My science notebook',
      lines: []
    },
    {
      v: '1.94.1', title: 'Kinder to fast screens, part two',
      lines: []
    },
    {
      v: '1.94.0', title: 'The pepper dish',
      lines: []
    },
    {
      v: '1.93.1', title: 'Kinder to fast screens',
      lines: []
    },
    {
      v: '1.93.0', title: 'The sink or float tub',
      lines: []
    },
    {
      v: '1.92.1', title: 'Smaller updates',
      lines: []
    },
    {
      v: '1.92.0', title: 'The cup telephone',
      lines: []
    },
    {
      v: '1.91.1', title: 'Less memory, part three',
      lines: []
    },
    {
      v: '1.91.0', title: 'Badges for things to do',
      lines: []
    },
    {
      v: '1.90.1', title: 'The map opens straight away',
      lines: []
    },
    {
      v: '1.90.0', title: 'Things to do on the map',
      lines: []
    },
    {
      v: '1.89.1', title: 'All sound off means off',
      lines: []
    },
    {
      v: '1.89.0', title: 'The helicopter drop',
      lines: []
    },
    {
      v: '1.88.1', title: 'Cards rest when nothing moves, part two',
      lines: []
    },
    {
      v: '1.88.0', title: 'The pendulum race',
      lines: []
    },
    {
      v: '1.87.2', title: 'Fairer questions',
      lines: []
    },
    {
      v: '1.87.1', title: 'Cards rest when nothing moves',
      lines: []
    },
    {
      v: '1.87.0', title: 'The static balloon',
      lines: []
    },
    {
      v: '1.86.1', title: 'Less memory for the shop and the character maker',
      lines: []
    },
    {
      v: '1.86.0', title: 'Things to do today',
      lines: []
    },
    {
      v: '1.85.1', title: 'Less memory for pictures, part two',
      lines: []
    },
    {
      v: '1.85.0', title: 'The density tower',
      lines: []
    },
    {
      v: '1.84.1', title: 'Less memory for pictures',
      lines: []
    },
    {
      v: '1.84.0', title: 'The cabbage colour test',
      lines: []
    },
    {
      v: '1.83.1', title: 'Pictures ready before you play',
      lines: []
    },
    {
      v: '1.83.0', title: 'The blubber glove',
      lines: []
    },
    {
      v: '1.82.1', title: 'A lighter first moment in the garden',
      lines: []
    },
    {
      v: '1.82.0', title: 'The ice melt race',
      lines: []
    },
    {
      v: '1.81.1', title: 'Smoother nests on the title',
      lines: []
    },
    {
      v: '1.81.0', title: 'The soil jar',
      lines: []
    },
    {
      v: '1.80.1', title: 'A smoother title in winter',
      lines: []
    },
    {
      v: '1.80.0', title: 'Spore prints',
      lines: []
    },
    {
      v: '1.79.1', title: 'Settled in before you start',
      lines: []
    },
    {
      v: '1.79.0', title: 'The pill bug choice box',
      lines: []
    },
    {
      v: '1.78.1', title: 'The title shows sooner',
      lines: []
    },
    {
      v: '1.78.0', title: 'The bottle band',
      lines: []
    },
    {
      v: '1.77.1', title: 'Smaller steps for new ground',
      lines: []
    },
    {
      v: '1.77.0', title: 'The leaf compass',
      lines: []
    },
    {
      v: '1.76.1', title: 'Quicker plant pictures',
      lines: []
    },
    {
      v: '1.76.0', title: 'The rainbow maker',
      lines: []
    },
    {
      v: '1.75.1', title: 'Smoother first seconds',
      lines: []
    },
    {
      v: '1.75.0', title: 'The cone in a bottle',
      lines: []
    },
    {
      v: '1.74.1', title: 'The ground is ready in time',
      lines: []
    },
    {
      v: '1.74.0', title: 'The bean jar',
      lines: []
    },
    {
      v: '1.73.1', title: 'Fewer stutters by the water',
      lines: []
    },
    {
      v: '1.73.0', title: 'The water bear hunt',
      lines: []
    },
    {
      v: '1.72.1', title: 'Less checking near the house',
      lines: []
    },
    {
      v: '1.72.0', title: 'The wind watch',
      lines: []
    },
    {
      v: '1.71.1', title: 'A smoother step into the garden',
      lines: []
    },
    {
      v: '1.71.0', title: 'The sock walk',
      lines: []
    },
    {
      v: '1.70.1', title: 'The garden loads a little faster',
      lines: []
    },
    {
      v: '1.70.0', title: 'Bark rubbings',
      lines: []
    },
    {
      v: '1.69.1', title: 'A quicker start in winter',
      lines: []
    },
    {
      v: '1.69.0', title: 'The beak buffet',
      lines: []
    },
    {
      v: '1.68.1', title: 'Quicker into the garden',
      lines: []
    },
    {
      v: '1.68.0', title: 'The compost heap',
      lines: []
    },
    {
      v: '1.67.1', title: 'Smoother first seconds',
      lines: []
    },
    {
      v: '1.67.0', title: 'The squirrel\u2019s stash',
      lines: []
    },
    {
      v: '1.66.2', title: 'Peeking under the ice again',
      lines: []
    },
    {
      v: '1.66.1', title: 'A tidier What\u2019s new card',
      lines: []
    },
    {
      v: '1.66.0', title: 'Ice suncatchers',
      lines: []
    },
    {
      v: '1.65.1', title: 'A quicker first moment',
      lines: []
    },
    {
      v: '1.65.0', title: 'The feather finder',
      lines: []
    },
    {
      v: '1.64.1', title: 'Quicker first steps',
      lines: []
    },
    {
      v: '1.64.0', title: 'The gall detective',
      lines: []
    },
    {
      v: '1.63.1', title: 'A lighter sky',
      lines: []
    },
    {
      v: '1.63.0', title: 'Cloud spotting',
      lines: []
    },
    {
      v: '1.62.1', title: 'Quicker loading',
      lines: []
    },
    {
      v: '1.62.0', title: 'Pine, spruce or fir?',
      lines: []
    },
    {
      v: '1.61.1', title: 'Smoother first moments',
      lines: []
    },
    {
      v: '1.61.0', title: 'The lichen stone',
      lines: []
    },
    {
      v: '1.60.1', title: 'Hints wait their turn',
      lines: []
    },
    {
      v: '1.60.0', title: 'Owl pellets',
      lines: []
    },
    {
      v: '1.59.1', title: 'Quicker nests',
      lines: []
    },
    {
      v: '1.59.0', title: 'The trail camera',
      lines: []
    },
    {
      v: '1.58.1', title: 'Quicker start',
      lines: []
    },
    {
      v: '1.58.0', title: 'Winter plans',
      lines: []
    },
    {
      v: '1.57.1', title: 'Quicker ground',
      lines: []
    },
    {
      v: '1.57.0', title: 'Tree rings',
      lines: []
    },
    {
      v: '1.56.1', title: 'Smoother water',
      lines: []
    },
    {
      v: '1.56.0', title: 'The seed tower',
      lines: []
    },
    {
      v: '1.55.1', title: 'Water ready sooner',
      lines: []
    },
    {
      v: '1.55.0', title: 'The Moon diary',
      lines: []
    },
    {
      v: '1.54.1', title: 'Quicker set-up',
      lines: []
    },
    {
      v: '1.54.0', title: 'Winter nests',
      lines: []
    },
    {
      v: '1.53.1', title: 'Quicker water',
      lines: []
    },
    {
      v: '1.53.0', title: 'The shadow stick',
      lines: []
    },
    {
      v: '1.52.1', title: 'Quicker hiding places',
      lines: []
    },
    {
      v: '1.52.0', title: 'Winter twigs',
      lines: []
    },
    {
      v: '1.51.1', title: 'Quicker look-ups',
      lines: []
    },
    {
      v: '1.51.0', title: 'The winter moth',
      lines: []
    },
    {
      v: '1.50.1', title: 'A lighter world build',
      lines: []
    },
    {
      v: '1.50.0', title: 'Life under the snow',
      lines: []
    },
    {
      v: '1.49.1', title: 'A quicker start',
      lines: []
    },
    {
      v: '1.49.0', title: 'Measuring the snow',
      lines: []
    },
    {
      v: '1.48.1', title: 'Fewer drawing steps',
      lines: []
    },
    {
      v: '1.48.0', title: 'Water for winter birds',
      lines: []
    },
    {
      v: '1.47.1', title: 'Quicker on the way back',
      lines: []
    },
    {
      v: '1.47.0', title: 'Sledging',
      lines: []
    },
    {
      v: '1.46.1', title: 'A quicker house and bee hotel',
      lines: []
    },
    {
      v: '1.46.0', title: 'Owl prowl',
      lines: []
    },
    {
      v: '1.45.1', title: 'Less painting every moment',
      lines: []
    },
    {
      v: '1.45.0', title: 'Pine cone feeders',
      lines: []
    },
    {
      v: '1.44.1', title: 'Fewer stutters on long walks',
      lines: []
    },
    {
      v: '1.44.0', title: 'The Christmas Bird Count',
      lines: []
    },
    {
      v: '1.43.1', title: 'Less tidying up',
      lines: []
    },
    {
      v: '1.43.0', title: 'Snowy branches',
      lines: []
    },
    {
      v: '1.42.1', title: 'Lighter grass and flowers',
      lines: []
    },
    {
      v: '1.42.0', title: 'Under the ice',
      lines: []
    },
    {
      v: '1.41.1', title: 'Smoother plants and stones',
      lines: []
    },
    {
      v: '1.41.0', title: 'Feeder Watch',
      lines: []
    },
    {
      v: '1.40.0', title: 'The shortest day',
      lines: []
    },
    {
      v: '1.39.0', title: 'Who is out in winter',
      lines: []
    },
    {
      v: '1.38.0', title: 'Snow angels',
      lines: []
    },
    {
      v: '1.37.0', title: 'Tracks in the snow',
      lines: []
    },
    {
      v: '1.36.1', title: 'Smoother by the water',
      lines: []
    },
    {
      v: '1.36.0', title: 'The snowflake lens',
      lines: []
    },
    {
      v: '1.35.1', title: 'Smooth snow',
      lines: []
    },
    {
      v: '1.35.0', title: 'Snow days',
      lines: []
    },
    {
      v: '1.34.2', title: 'Twinkles on the map',
      lines: []
    },
    {
      v: '1.34.1', title: 'Clear sound',
      lines: []
    },
    {
      v: '1.34.0', title: 'Leaf detective',
      lines: []
    },
    {
      v: '1.33.3', title: 'A little tidy-up',
      lines: []
    },
    {
      v: '1.33.2', title: 'The whole garden, every time',
      lines: []
    },
    {
      v: '1.33.1', title: 'Clear pictures',
      lines: []
    },
    {
      v: '1.33.0', title: 'Rock hounding',
      lines: []
    },
    {
      v: '1.32.1', title: 'A quicker start',
      lines: []
    },
    {
      v: '1.32.0', title: 'Animal tracks',
      lines: []
    },
    {
      v: '1.31.0', title: 'The Pond Book',
      lines: []
    },
    {
      v: '1.30.0', title: 'Pond dipping',
      lines: []
    },
    {
      v: '1.29.0', title: 'The bee hotel',
      lines: []
    },
    {
      v: '1.28.0', title: 'From egg to butterfly',
      lines: []
    },
    {
      v: '1.27.1', title: 'Smoother in Dog\u2019s Paradise and the woods',
      lines: []
    },
    {
      v: '1.27.0', title: 'Under logs and stones',
      lines: []
    },
    {
      v: '1.26.0', title: 'The moth sheet',
      lines: []
    },
    {
      v: '1.25.4', title: 'Smoother by the water and on the oak savanna',
      lines: []
    },
    {
      v: '1.25.3', title: 'Smoother in the taiga and the dog park',
      lines: []
    },
    {
      v: '1.25.2', title: 'Smoother in the woods and the scablands',
      lines: []
    },
    {
      v: '1.25.1', title: 'Smoother in the grass',
      lines: []
    },
    {
      v: '1.25.0', title: 'Garden beds of her own',
      lines: []
    },
    {
      v: '1.24.5', title: 'Smoother everywhere',
      lines: []
    },
    {
      v: '1.24.4', title: 'More eye colours',
      lines: []
    },
    {
      v: '1.24.3', title: 'A smoother grove and marsh',
      lines: []
    },
    {
      v: '1.24.2', title: 'Tidier buttons',
      lines: []
    },
    {
      v: '1.24.1', title: 'No more clicks',
      lines: []
    },
    {
      v: '1.24.0', title: 'Better buttons and livelier fish',
      lines: []
    },
    {
      v: '1.23.0', title: 'A polish, top to toe',
      lines: []
    },
    {
      v: '1.22.0', title: 'Favours and ranks',
      lines: []
    },
    {
      v: '1.21.0', title: 'The night sky',
      lines: []
    },
    {
      v: '1.20.1', title: 'Round letters everywhere',
      lines: []
    },
    {
      v: '1.20.0', title: 'Brighter, bouncier, and all about you',
      lines: []
    },
    {
      v: '1.19.0', title: 'A tidier, smoother garden',
      lines: []
    },
    {
      v: '1.18.0', title: 'Dog\u2019s Paradise, and a garden full of things to pick',
      lines: []
    },
    {
      v: '1.17.0', title: 'Walk anywhere, or just tap where you want to go',
      lines: []
    },
    {
      v: '1.16.0', title: 'A cottage your size, hats that fit, and a calmer horse',
      lines: []
    },
    {
      v: '1.15.1', title: 'A new sign on the bookshelf',
      lines: []
    },
    {
      v: '1.15.0', title: 'The Critter Compendium, fishing in the marsh, and Cookie',
      lines: []
    },
    {
      v: '1.14.0', title: 'Thirty-one new friends, seven new places, and a horse to ride',
      lines: []
    },
    {
      v: '1.13.0', title: 'Six new places, berries, and friends that hunt',
      lines: []
    },
    {
      v: '1.12.1', title: 'One you look at and leave alone',
      lines: []
    },
    {
      v: '1.12.0', title: 'Fruit to pick, a footbridge, and twenty new bugs',
      lines: []
    },
    {
      v: '1.11.1', title: 'Your friend really comes with you',
      lines: []
    },
    {
      v: '1.11.0', title: 'Everything Guin asked for',
      lines: []
    },
    {
      v: '1.10.1', title: 'Getting rid of a tank',
      lines: []
    },
    {
      v: '1.10.0', title: 'Garden Friends',
      lines: []
    },
    {
      v: '1.9.2', title: 'Quieter water',
      lines: []
    },
    {
      v: '1.9.1', title: 'Rock-pool creatures need water',
      lines: []
    },
    {
      v: '1.9.0', title: 'Music, settings and a friend pass',
      lines: []
    },
    {
      v: '1.8.0', title: 'Rivers, the beach and rock pools',
      lines: []
    },
    {
      v: '1.7.0', title: 'Lots more bugs',
      lines: []
    }
  ];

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
