/* What changed, in words Guin can read.

   When the game starts and the saved version is older than this one, the
   "What's new" card appears with everything she has missed since. Add a new
   entry at the TOP whenever you ship, and bump GG.VERSION to match.

   v1.127.1: for the versions before 1.100, only the version and its title
   are kept here, so the What's new card can still list them; what each one
   said is in HISTORY.md, beside the README, and no longer in the game. */
(function (GG) {
  'use strict';

  GG.VERSION = '1.150.0';

  GG.CHANGELOG = [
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
      lines: [
        'If you go into the garden straight from the title, the game still works out where the farthest things to do stand, one at a time. It used to wait three frames between each, even after it had nothing else to get ready.',
        'Now, once the rest is ready, it works out the next one on every frame that has time to spare, so all of them are ready about a third sooner.',
        'Also, the season window and the moving model, far out in the snowy pine woods, could not see the plants just past where the game looked, so one stood right in front of a moss mound. Now they look that far too and stand in the clear, and the moving model on its table is bigger and easier to make out.'
      ]
    },
    {
      v: '1.149.0', title: 'Muscles and joints',
      lines: [
        'A new table in the garden: the moving model, made of bones and muscles. Each day three puzzles come up. Some show a joint, the elbow, the knee, the shoulder, the hip, where the head turns, or the bones of the skull, and you say whether it is a hinge, a ball and socket, a pivot or a fixed joint. Others show the model arm bending or straightening, and you say which muscle pulls: the biceps or the triceps.',
        'Then the model moves. Hinges swing one way, balls and sockets go round in a circle, and the muscle that pulls goes red and fat while the other one relaxes.',
        'Sparkles for each day\u2019s three, more when all three are right, and a question a day about muscles and joints. The facts go in the notebook.'
      ]
    },
    {
      v: '1.148.1', title: 'Bigger words, part seven',
      lines: [
        'Twenty of the older things to do still had quite small words in their pictures, like the answers along the top, the names in the minibeast key, the planets\u2019 places, the pulley\u2019s pull and the labels under the jars. On a phone they were hard to read.',
        'They are all bigger now, and the few that would not fit had their boxes made wider or their ticks moved over, so nothing is squashed or covered.'
      ]
    },
    {
      v: '1.148.0', title: 'Which season is it?',
      lines: [
        'A new table in the garden: the season window, a round window beside a wheel of the four seasons. Each day three signs show in the window, one at a time: frogspawn, blossom, a queen bumblebee waking up, bright flowers, the longest day, the hottest days, leaves turning, ripe conkers, swallows leaving, a bare tree, frost and ice, or the shortest day.',
        'Say which season each belongs to, then watch the pointer turn to it while petals, sunshine, falling leaves or snowflakes drift across the window.',
        'Sparkles for each day\u2019s three, more when all three are right, and a question a day about the seasons. The facts go in the notebook.'
      ]
    },
    {
      v: '1.147.1', title: 'Bigger words, part six',
      lines: [
        'Some of the oldest things to do still had very small words in their pictures: how much of the bark is rubbed and the names in the bark book, the tools and the bird at the beak dishes, too green and too brown at the compost bin, the days on the sock in the window, the names under the microscope, the weather cone and the numbers on the bean\u2019s ruler.',
        'They are all bigger now. The names under the microscope also sit on top of the tiny animals and stay inside the round lens, and the sock\u2019s days stay clear of the edge.'
      ]
    },
    {
      v: '1.147.0', title: 'Plug, batteries or neither?',
      lines: [
        'A new table in the garden: the gadget shelf. Each day three things stand on it, one at a time: a kettle, a washing machine, a hair dryer, an iron, a torch, a TV remote, a remote-control car, a digital watch, a candle, a bicycle, a reflective jacket or a kite.',
        'Say where each gets its electricity: from the mains, with a plug, from batteries, or not at all. Then watch a cable reach a socket, batteries slide in, or a sign say it needs none.',
        'Sparkles for each day\u2019s three, more when all three are right, and a question a day about electricity and staying safe with it. The facts go in the notebook.'
      ]
    },
    {
      v: '1.146.1', title: 'A smoother title, part six',
      lines: [
        'On the title, the game gets the far parts of the garden ready a few hundred spots at a time, so the things to do out there find their places quickly. Many of those spots are past the edge of the world, and each of them took up part of a moment\u2019s share, though it is ruled out at once.',
        'Now they do not count, so getting ready takes about a third fewer moments, and every thing to do is worked out sooner, each in exactly the same place.'
      ]
    },
    {
      v: '1.146.0', title: 'A day, a month or a year?',
      lines: [
        'A new table in the garden: the sky clock, a little dark board with the Sun, the Earth and the Moon. Each day three happenings show, one at a time: the Earth spinning once, sunrise to sunrise, night to night, the Moon going round the Earth, full Moon to full Moon, new Moon to new Moon, the Earth going round the Sun, the seasons, or the shortest day to the next.',
        'Say whether each takes about a day, a month or a year, then watch it go round, with a dial counting the hours or the days.',
        'Sparkles for each day\u2019s three, more when all three are right, and a question a day about the Earth, the Sun and the Moon. The facts go in the notebook.'
      ]
    },
    {
      v: '1.145.1', title: 'A tidier map, part two',
      lines: [
        'With so many things to do in the garden, some of the teal dots on the map sat on top of each other, so one could hide another and be hard to tap.',
        'Now dots that would overlap are each moved a tiny bit apart, never more than a dot\u2019s width from where they belong, so you can see every one and tap it to walk there.'
      ]
    },
    {
      v: '1.145.0', title: 'Squash, bend, twist or stretch?',
      lines: [
        'A new table in the garden: the shape tray, with a sponge, play dough, pipe cleaners, a plastic ruler, a wet sock, paper strips, a hair tie, a rubber glove and a pebble.',
        'Each day there are three puzzles. Some ask how a thing is changing shape: squashing, bending, twisting or stretching. Others ask what happens when you let go: does it go back, stay in its new shape, or not change at all? Then watch it happen.',
        'Sparkles for each day\u2019s three, more when all three are right, and a question a day about changing shape. The facts go in the notebook.'
      ]
    },
    {
      v: '1.144.1', title: 'Bigger words, part five',
      lines: [
        'A few words in the pictures were still small on a phone: the labels on the heart chart, the Sun, the torch and your eye at the light box, the labels at the force finder, the mark on the flower vase and the numbers on the soil jar\u2019s ruler.',
        'They are all bigger now. And at the soil jar, the bucket names go on two lines, so the stream bank is no longer cut off at the edge. Nothing else has changed.'
      ]
    },
    {
      v: '1.144.0', title: 'Up the stem',
      lines: [
        'A new table in the garden: the flower vase, with glasses of coloured water and white carnations. Each day three set-ups show, one at a time: a carnation in blue, red or green water, one in plain water, one with its stem split between blue and yellow, one with no water at all, a glass with its water level marked, and a close look after just two hours.',
        'Say what you think will happen, then watch the coloured water climb the stem and the petals take the colour.',
        'Sparkles for each day\u2019s three, more when all three are right, and a question a day about how plants take up water. The facts go in the notebook.'
      ]
    },
    {
      v: '1.143.1', title: 'Ready sooner, part two',
      lines: [
        'On the title, the game works out where each thing to do in the garden stands, one at a time, so they are ready when she goes in. Lately it first got the far edges of the garden ready, which took a few seconds, and only then started on the things to do.',
        'Now it works out the thirty-one older things to do first, because they never look that far out. So if she goes into the garden after only a moment or two, those are there straight away, instead of none. Every one stands in exactly the same place.'
      ]
    },
    {
      v: '1.143.0', title: 'Which force is it?',
      lines: [
        'A new table in the garden: the force finder, a little board with a picture on it. Each day three pictures show, one at a time: a falling apple, a thrown ball, rain, a parachute, a bike ride, two pieces of paper, a swimmer, a sailing boat, running in a pool, bike brakes, rubbing hands or an icy path.',
        'Say which force is at work: gravity, friction, air resistance or water resistance. Then watch the picture move, with the force drawn as a yellow arrow and the way things move as a dashed one.',
        'Sparkles for each day\u2019s three, more when all three are right, and a question a day about forces. The facts go in the notebook.'
      ]
    },
    {
      v: '1.142.1', title: 'A smoother first minute',
      lines: [
        'When she goes into the garden straight from the title, the game works out where the rest of the things to do stand, one every few moments. The tables further out each had thousands of spots to look at in one go, and the garden could stutter.',
        'Now, in the moments between, those spots are looked at a few hundred at a time beforehand, just as on the title. Every table is ready just as soon, in exactly the same place.'
      ]
    },
    {
      v: '1.142.0', title: 'Shines or reflects?',
      lines: [
        'A new table in the garden: the light box, a dark box with a window in the front. Each day three things show in it, one at a time: the Sun, lightning, a torch, a lamp, a candle, a campfire, a television, the Moon, a mirror, kitchen foil, a silver coin, a high-vis vest or a bike reflector.',
        'Say whether each one makes its own light, or only reflects it. Then follow the light: out in straight lines in every direction, or from a light to the thing and bounced off into your eye.',
        'Sparkles for each day\u2019s three, more when all three are right, and a question a day about light. The facts go in the notebook.'
      ]
    },
    {
      v: '1.141.1', title: 'Facts that stay true',
      lines: [
        'A careful read of every fact in the game for words that could go out of date, like \u201chas been doing it since\u201d or \u201cso far\u201d, found four, now put so they stay true: the burrowing owl\u2019s burrows, the Japanese beetle near Pasco, the tench in Lake Washington, and the dog\u2019s play pant.',
        'A new check reads every sentence in the game for words like these, so more do not creep in.'
      ]
    },
    {
      v: '1.141.0', title: 'The blood\u2019s round trip',
      lines: [
        'A new table in the garden: the heart chart, a big picture of her heart, lungs and blood vessels. Each day there are three puzzles about a drop of blood on its trip round the body.',
        'Say where the drop goes next, to the lungs, back to the heart or out to the body, or which blood vessel carries it: an artery, a vein or a capillary. Then watch it go, picking up oxygen in the lungs and passing it on in a muscle.',
        'Sparkles for each day\u2019s three, more when all three are right, and a question a day about the heart and blood. The facts go in the notebook.'
      ]
    },
    {
      v: '1.140.1', title: 'A smoother title, part five',
      lines: [
        'While the title shows, the game works out where every thing to do will stand in the garden. The tables furthest out, on the hills and in the snowy pine woods, each had thousands of spots to look at, all in one moment, and the title could stutter.',
        'Now those spots are looked at a few hundred at a time, beforehand, so every moment of the title is short. Each table still stands exactly where it did.'
      ]
    },
    {
      v: '1.140.0', title: 'Three kinds of rock',
      lines: [
        'A new table in the garden: the rock shelf. Each day three rocks come down from it, one at a time: granite, basalt, obsidian, pumice, sandstone, limestone, chalk, marble, slate or gneiss.',
        'Look at each rock and say what kind it is: igneous, sedimentary or metamorphic. Then watch how it was made, from lava or magma cooling, from layers pressed together, or from an older rock changed by heat and pressure.',
        'Sparkles for each day\u2019s three, more when all three are right, and a question a day about rocks. The facts go in the notebook.'
      ]
    },
    {
      v: '1.139.1', title: 'Ready sooner',
      lines: [
        'Going straight into the garden from the title, without waiting there, the things to do still had to come ready one at a time, each on its own turn. With so many now, the last of them took more than half a minute to show on the map and the list.',
        'Now, if she goes in early, the game works out where the rest stand while she plays, a little on each quiet moment. All of them are ready within about five seconds, each in exactly the same place as before.'
      ]
    },
    {
      v: '1.139.0', title: 'New plants from old',
      lines: [
        'A new table in the garden: the growing box, a long box of soil with a glass side so you can see under the ground. Each day three new plants come up: a sunflower, a broad bean, a strawberry, a spider plant, a daffodil, garlic or a potato.',
        'Say how each new plant started: from a seed, a runner, a bulb or a tuber. Then watch it grow, above the ground and below it.',
        'Sparkles for each day\u2019s three, more when all three are right, and a question a day about new plants. The facts go in the notebook.'
      ]
    },
    {
      v: '1.138.1', title: 'Grey squirrels and square metres',
      lines: [
        'A careful read of every sentence in the game for American spellings found five, now spelt the British way: grey squirrels (twice), a square metre at the pond, and towards (twice).',
        'A new check reads every sentence in the game for spellings like these, so more do not creep in.'
      ]
    },
    {
      v: '1.138.0', title: 'Passed on or picked up?',
      lines: [
        'A new table in the garden: the family photos. Each photo shows a girl and someone in her family who are alike in one way: the same brown eyes, curly hair, freckles or red hair, or the same short haircut, yellow jumper, accent or skill with tools.',
        'Say whether it was inherited, passed on from parent to child, or is environmental, learned or picked up during a lifetime. Then the photos show which.',
        'Sparkles for each day\u2019s three, more when all three are right, and a question a day about inheritance. The facts go in the notebook.'
      ]
    },
    {
      v: '1.137.1', title: 'Teal dots on top',
      lines: [
        'Since 1.134.1 the names on the map were drawn last, over everything else. Where a name still touched a teal dot, in the busiest corners of the garden, the name covered part of the dot, and a thing still to do today could be hard to see.',
        'Now the names are drawn first again, under the dots, the twinkles and the house. They still move aside from the dots where they can, so only a few names in busy corners touch one.'
      ]
    },
    {
      v: '1.137.0', title: 'Push or pull?',
      lines: [
        'A new table in the garden: the force cards. Each day three cards come up, one at a time: a doorbell, a kick, a sledge on a rope, a zip, a catch, a magnet and a paperclip, a falling apple, or magnets that push each other away.',
        'Say what kind of force each one is: a push or a pull, and whether the things are touching or not. Then watch the card play it, with an arrow showing which way the force goes.',
        'Sparkles for each day\u2019s three, more when all three are right, and a question a day about forces. The facts go in the notebook.'
      ]
    },
    {
      v: '1.136.1', title: 'A quicker start',
      lines: [
        'Before you press Play, the game works out where every table in the garden stands. Part of that is making long lists of spots round the house, nearest first, and the biggest list held the title still for a moment.',
        'The biggest of those lists are now made about five times faster, with exactly the same spots in exactly the same order, so every table stands just where it did.'
      ]
    },
    {
      v: '1.136.0', title: 'The seed tray',
      lines: [
        'A new table in the garden: a tray of seeds. Each day three seeds come up, one at a time: a dandelion, a sycamore, a coconut, a burdock burr, cleavers, geum, Himalayan balsam or a squirting cucumber.',
        'Say how each one travels away from its parent plant: on the wind, on water, on an animal, or by its pod bursting open. Then watch it go, blown away, floating off, caught on a passing dog or flying out of its pod.',
        'Sparkles for each day\u2019s three, more when all three are right, and a question a day about seeds. The facts go in the notebook.'
      ]
    },
    {
      v: '1.135.1', title: 'Snowmen out of the way',
      lines: [
        'When the snow is deep, a few of the snowdrifts for building snowmen lie right beside a table of things to do, such as the blubber glove and the heart rate watch. A snowman built there stood in front of the table and hid it.',
        'Now you cannot start a snowman on a drift that close to a table. There are still more than a hundred drifts all over the garden for snowmen.'
      ]
    },
    {
      v: '1.135.0', title: 'The life cycle wheel',
      lines: [
        'There is a new table in the Spruce Taiga: a life cycle wheel, a round board that shows how an animal changes as it grows, with arrows going round from the youngest stage to the adult.',
        'Every day three animals come up, each from a different group: a frog, a ladybird, a robin or a rabbit. One stage is missing. Pick the right one, from a tadpole, a pupa, a fledgling, a baby and more, and watch the wheel turn.',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about life cycles, worth a sparkle too.'
      ]
    },
    {
      v: '1.134.1', title: 'A clearer map',
      lines: [
        'With more than sixty things to do, the teal dots on the map had started to sit on top of the names of the places, so Orchard, Cherry, Bird Town, Bamboo and others were hard to read.',
        'Now each name moves a little out of the way of the dots where there is room, and the names are drawn on top, so every one can be read. A name stays in the same place all day.'
      ]
    },
    {
      v: '1.134.0', title: 'The heart rate watch',
      lines: [
        'In the Spruce Taiga there is a new table with a model heart and a smartwatch that measures heart rate: how many times a heart beats each minute.',
        'Every day there are three readings to work out: someone wore the watch while resting, walking and doing something fast, such as reading a book, walking to school or playing football. Pick the heart rate the watch showed, then watch the heart beat at that speed.',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about hearts, worth a sparkle too.'
      ]
    },
    {
      v: '1.133.1', title: 'Fairer questions',
      lines: [
        'In the questions after each table, the right answer was very often the longest one: in 200 of the 340 questions, when you would expect about a third. A clever guesser could pick the longest answer and be right most of the time without knowing.',
        'Now 76 of the wrong answers are longer, so in 124 of the 340 the right answer is the longest, close to what chance would give. Every question, right answer and explanation is just as it was.'
      ]
    },
    {
      v: '1.133.0', title: 'Brighter or dimmer?',
      lines: [
        'Far to the north-east of your house, in the Spruce Taiga, near the spinning globe, there is a bulb board: cells, bulbs and wires on a table, with a light sensor beside them.',
        'Every day there are three changes to try: another cell, one cell fewer, a second bulb, one bulb fewer, the bulb moved, a higher or a lower voltage, or a bigger cell. Before each one, say whether the bulb will be brighter, dimmer or just the same, then watch the change being made and the light sensor showing before and after.',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about circuits, worth a sparkle too.'
      ]
    },
    {
      v: '1.132.1', title: 'Finding places faster',
      lines: [
        'Before each table of things to do appears, the game works out where it stands, keeping clear of all the tables before it. With sixty tables, each one was looking again through thousands of spots that the tables before it had already found were taken.',
        'Now each table starts where the one before it stopped, so the newest find their places in a few thousandths of a second instead of up to a fortieth of a second, and the title spends a little over half as long working out places. Every table stands exactly where it did.',
        'Each table also keeps a number that says which of the tables before it are ready, so it knows when to look again. With more than fifty tables that number got too big to be kept exactly, so a change to one of the first tables could have been missed by the newest. It is now kept a different way that stays exact however many tables there are.'
      ]
    },
    {
      v: '1.132.0', title: 'The right material',
      lines: [
        'Far to the north-west of your house, in the Spruce Taiga, near the living things table, there is a workbench with a box of materials.',
        'Every day there are three jobs: a window, a warm hat, oven gloves, the inside of an electric wire, the case of a plug, a cool box, a chair or a dress. Pick the most suitable material for each, and watch it being made from what you chose, even if it is a glass dress!',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about materials, worth a sparkle too.'
      ]
    },
    {
      v: '1.131.1', title: 'Ready when you are',
      lines: [
        'When you went into the garden, the things to do appeared one after another over the first half a minute, so the newest tables were missing from the map and the list of things to do for a while.',
        'The game already works out where each one stands while the title is showing. Now everything it has worked out is there the moment you go in, in exactly the same places. If you tap Play very quickly, the rest still appear one by one, as before.'
      ]
    },
    {
      v: '1.131.0', title: 'Day and night',
      lines: [
        'Far to the north-east of your house, in the Spruce Taiga, past the nature noticeboard, there is a table with a lamp for the Sun and a globe for the Earth, seen from above the North Pole.',
        'Every day a little flag is stuck in the globe in three places, one after another. Is it night, morning, midday or evening where the flag is? Then the globe spins once right round, as the Earth does every 24 hours, and a little window shows the sky from the flag.',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about day and night, worth a sparkle too.'
      ]
    },
    {
      v: '1.130.1', title: 'Finding the way, part three',
      lines: [
        'When you tap Go, the game works out a way round everything in the garden. For the longest walks that could take long enough to notice.',
        'Now it checks the long straight bits faster, and it remembers which ground is open, so the next Go is quicker still, until something new is put out in the garden. The way it finds is just the same, and it is about four times quicker.'
      ]
    },
    {
      v: '1.130.0', title: 'Helping or harming?',
      lines: [
        'Far to the north-east of your house, in the Spruce Taiga, just past the measuring table, there is a noticeboard with two trays under it: helps nature and harms nature.',
        'Every day three cards come up, one at a time: things people do, like planting trees, putting up a bat box, digging a pond or picking up rubbish, and things like cutting down a forest, smoke from a car or a chimney, or a bag used once and thrown away. Which tray does each one go in?',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about looking after nature, worth a sparkle too.'
      ]
    },
    {
      v: '1.129.1', title: 'A smaller game, part nine',
      lines: [
        'The copy of the game that comes as one single file was getting close to the size it is meant to stay under.',
        'It already left out the notes in the code. Now it leaves out the spaces inside each line too, wherever the computer does not need them, so it is about half a megabyte smaller. The game itself is exactly the same.'
      ]
    },
    {
      v: '1.129.0', title: 'Reading the scales',
      lines: [
        'Far to the north-east of your house, up in the Spruce Taiga, there is a measuring table with a ruler, a thermometer and a force meter on it.',
        'Every day there are three things to read, one on each: something lying along the ruler (sometimes not starting at 0, sometimes so small it is measured in millimetres), a thermometer somewhere in the garden, and a force meter with something hanging from it.',
        'Work out what each small mark is worth, pick the reading, and then the marks are counted out in steps so you can see how it works.',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about measuring, worth a sparkle too.'
      ]
    },
    {
      v: '1.128.1', title: 'Finding the way, part two',
      lines: [
        'From far up in the north, the Go button could lead you to a gap by the stream that was too narrow to squeeze through, and you would stop there.',
        'Now, when it works out the way, it checks the ground between each step as well as the steps themselves, so it goes round gaps like that. It was tried from the house, the tundra, the desert and the beach to every one of the things to do.'
      ]
    },
    {
      v: '1.128.0', title: 'Alive, dead or never alive?',
      lines: [
        'Far to the north-west of your house, at the edge of the Spruce Taiga, there is a table with a tray and three sorting boxes: alive, dead and never alive.',
        'Every day three things come up on the tray, one for each box: a rabbit, a dandelion, an earthworm or some cress; fallen leaves, old bones or a fallen log; a teddy, a bicycle, an escalator or a wind-up toy ladybird. Say which box each one goes in, and watch it slide across. Careful: some things move but have never been alive, and some living things hardly seem to move at all.',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about living things, worth a sparkle too.'
      ]
    },
    {
      v: '1.127.1', title: 'A smaller game, part eight',
      lines: [
        'The game had grown past the size it is meant to stay under, mostly because it carried every word of What\u2019s new since the very first version, more than a hundred and eighty of them.',
        'Now the card keeps every version\u2019s name, but the words for the versions before 1.100 have moved out of the game into a history page beside it. The game is about a hundred kilobytes smaller, so it loads and updates a little quicker. Nothing else has changed.'
      ]
    },
    {
      v: '1.127.0', title: 'Where does it live?',
      lines: [
        'Far to the north of your house, in the Spruce Taiga, a little way west of the plant test, there is a table with a picture board of habitats.',
        'Every day three animals come up. For most of them, a camel, a polar bear, a clownfish, a squirrel, an iguana or a crab, say which habitat it lives in, and the board fills in round it. For one of them, a hedgehog, a turtle, a stick insect or a bee, say how it keeps itself safe.',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about habitats, worth a sparkle too.'
      ]
    },
    {
      v: '1.126.1', title: 'Go there from the map',
      lines: [
        'On the map in the Garden Menu, the teal dots show the things to do that are waiting for you. Now you can tap a teal dot, and you walk there by yourself, just like the Go button in the list of Things to do today.',
        'The Go buttons only work out in the garden. If you tap one inside your house or the lava tube, it tells you to go outside first, instead of saying you are off and then staying put.'
      ]
    },
    {
      v: '1.126.0', title: 'What do plants need?',
      lines: [
        'Far to the north of your house, in the Spruce Taiga, beside the skeleton table, there is a table with little pots of plants and a calendar.',
        'Every day three plant tests come up. A plant is kept without light, or without water, or without warmth, or with everything it needs: a bean plant shut in a box, a plant nobody waters, the lawn in winter, a cactus left dry. Say how it will look when the time is up, then watch the days go by on the calendar.',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about plants, worth a sparkle too.'
      ]
    },
    {
      v: '1.125.1', title: 'A shorter list of things to do',
      lines: [
        'There are more than fifty things to do in the garden now, so the list of Things to do today in the Garden Menu had become very long to scroll through.',
        'Now it shows the ten nearest first, with the ones still waiting for you at the top, as before. To see the rest, tap Show all at the bottom, and tap it again to go back to the nearest ten.'
      ]
    },
    {
      v: '1.125.0', title: 'Fossils',
      lines: [
        'Far to the north of your house, in the Spruce Taiga, just past the skeleton table, there is a table with a big slab of stone and a soft brush.',
        'Every day three fossils come up in the stone: an ammonite, a trilobite, a shark tooth, a fern, a sea lily, a dinosaur footprint, an insect in amber, and more. For most of them, say which living thing today it is related to, and the brush sweeps the dust away to show you. For the others, say whether it is part of the living thing\u2019s body or a sign it left behind, like a footprint.',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about fossils, worth a sparkle too.'
      ]
    },
    {
      v: '1.124.2', title: 'Tables come first',
      lines: [
        'When the snow is deep, there are snowdrifts all over the garden for building snowmen, and some lie right beside a table of things to do. Standing at the blubber glove, the sink or float tub or the changes table, the button said ROLL instead of the table\u2019s own, so the table could not be opened. On some winter days the same happened at the water bear hunt by the frozen pond, where the button said PEEK.',
        'Now, when you stand at a table, its own button always comes first. To roll a snowman from a drift by a table, tap the drift itself, and you can peek under the ice from anywhere else along the edge of the pond.'
      ]
    },
    {
      v: '1.124.1', title: 'Finding the way',
      lines: [
        'The Go button got stuck on the way to the water bear hunt, the rainbow maker, the soil jar and the blubber glove, south of your house, because the river is in the way and it kept trying to walk straight across.',
        'Now it works out the whole way before you set off, so it goes round and crosses higher up, where the river is still a little stream you can wade through. It gets to every one of the things to do now.'
      ]
    },
    {
      v: '1.124.0', title: 'Go there',
      lines: [
        'Some of the things to do are a long walk away, and it is easy to get lost on the way.',
        'Now each one in the list of Things to do today in the Garden Menu has a Go button. Tap it and you walk there by yourself, round the trees and ponds, and stop right in front of it.',
        'To stop on the way, move the stick, press a key or tap anywhere, and you are in charge again.'
      ]
    },
    {
      v: '1.123.1', title: 'Where to find things',
      lines: [
        'Some of the things to do are a long walk from your house now, like the skeleton table up in the Spruce Taiga.',
        'So the list of Things to do today in the Garden Menu now says which place each one is in, as well as which way it is: \u201cNorth of you, a long walk, in the Spruce Taiga.\u201d The ones close by just say which way.'
      ]
    },
    {
      v: '1.123.0', title: 'Skeletons',
      lines: [
        'Far to the north of your house, in the Spruce Taiga, there is a table with a glowing light box, like the ones doctors use to look at X-rays.',
        'Every day there are three puzzles. In some, a part of the body lights up, the brain, the heart, the lungs or the spinal cord, and you say which bones protect it. In others an animal comes up, a snake, a robin, a beetle, an ant, an earthworm or a jellyfish, and you say whether it has a skeleton inside, a hard outside, or no bones at all. Then the X-ray shows you.',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about skeletons, worth a sparkle too.'
      ]
    },
    {
      v: '1.122.1', title: 'Bigger words, part four',
      lines: [
        'The words under the pictures, what each table says to you, its question for the day and its list of facts, were quite small on a phone.',
        'They are all a little bigger now, at every table and in the other cards like the animal tracks, rock hounding and the leaf detective, so they are easier to read. Nothing else has changed.'
      ]
    },
    {
      v: '1.122.0', title: 'The water cycle',
      lines: [
        'Far to the south-west of your house, just past the planet line-up, in the meadow south of the Cattail Marsh, there is a table with a little model of a mountain, a river running down to the sea, a path with a puddle, and the sun.',
        'Every day three moments in the water\u2019s journey come up: the sun warming the sea, a puddle drying on a cool day, a cloud forming, a cloud growing over the sea, rain on the hills or snow on the mountain. Say whether it is evaporation, condensation or precipitation, then watch it happen.',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about the water cycle, worth a sparkle too.'
      ]
    },
    {
      v: '1.121.1', title: 'A smaller game, part seven',
      lines: [
        'Four more tables, the pulley lift, the gear train, the change-back table and the pepper dish, each carried its own copy of the same lines for keeping score, saving and showing the buttons.',
        'Now they share the one copy too, so the game is about 17 kilobytes smaller. They say and save exactly what they did before.'
      ]
    },
    {
      v: '1.121.0', title: 'Separating mixtures',
      lines: [
        'Far to the east of your house, just past the washing line, in the meadow by Shell Beach, there is a table with a sieve, a funnel lined with filter paper, a dish by a sunny window and a magnet.',
        'Every day three mixtures come out, one at a time: soil with stones, pebbles in water, sand in water, muddy water, salt water, sugar water, iron filings in sand, or paper clips in rice. Say the best way to take each one apart, then watch it separate.',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about mixtures, worth a sparkle too.'
      ]
    },
    {
      v: '1.120.1', title: 'A smaller game, part six',
      lines: [
        'Nine of the older tables, the ramp race, the magnet, the torch in the tent, the soaking test, the dissolving test, the bulb test, the colour detective, the floating tub and the cup telephone, each still carried its own copy of the same lines for keeping score, saving and showing the buttons.',
        'Now they share the one copy the newest tables use, so the game is about 40 kilobytes smaller. They say and save exactly what they did before.'
      ]
    },
    {
      v: '1.120.0', title: 'Louder or quieter?',
      lines: [
        'Far to the south-west of your house, just past the circuit symbols, in the meadow south of the Cattail Marsh, there is a drum on a stand, a drumstick, and a sound meter on a tripod a few steps away. Its bar rises and falls with how loud each beat is when it reaches the meter.',
        'Every day there are three things to try: carrying the meter further away or bringing it nearer, hitting the drum harder or tapping it gently, putting a cardboard box over it, or swapping the stick for a red one. Say whether the drum will sound louder, quieter or just the same at the meter, then watch the rings of sound and the bar.',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about sound, worth a sparkle too.'
      ]
    },
    {
      v: '1.119.1', title: 'A smaller game, part five',
      lines: [
        'Five of the newest tables, the animal groups, the planet line-up, the shadow puppet, the washing line and the circuit symbols, each carried its own copy of the same lines for keeping score, saving and showing the buttons.',
        'Now they share one copy, so the game is a little smaller, and new tables like them are quicker to make. They say and save exactly what they did before.'
      ]
    },
    {
      v: '1.119.0', title: 'Circuit symbols',
      lines: [
        'Far to the south-west of your house, just past the planet line-up, in the meadow south of the Cattail Marsh, there is a table with a sheet of squared paper and a tray of circuit parts.',
        'Every day four circuit symbols are drawn on the paper, one at a time, the way scientists draw them. Say which part each one stands for: a cell, a battery, a bulb, a buzzer, a motor, or a switch that is open or closed. Then the real part appears in the tray.',
        'Each day\u2019s four are worth a sparkle, getting all four right is worth one more, and afterwards there is a question about circuits, worth a sparkle too.'
      ]
    },
    {
      v: '1.118.1', title: 'Less memory, part five',
      lines: [
        'Each of the forty-seven tables of things to do has a little picture in the garden. Once you had walked past them all, the game was holding nearly five megabytes of those pictures, even for tables far away.',
        'Now a table\u2019s picture is let go once it has been off the screen for a while, and painted again, just the same, when you come back. Phones with less memory should find the garden a little lighter.'
      ]
    },
    {
      v: '1.118.0', title: 'The washing line',
      lines: [
        'Far to the east of your house, just past the pulley lift, in the meadow by Shell Beach, there is a washing line with two wet cloths pegged on it.',
        'Every day there are three drying races. The cloths hang in two different ways: in the sunshine or in the shade, in the breeze or behind a fence, spread out flat or bunched up, or just the same. Say which will dry first, then watch the water evaporate.',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about drying, worth a sparkle too.'
      ]
    },
    {
      v: '1.117.1', title: 'Bigger words, part three',
      lines: [
        'A few more labels on the tables were still very small on a phone: the parts of the plant and the jobs at the plant parts game, the names in the density tower, the switch and battery at the circuit detective, the close-up at the solid, liquid or gas table, the buckets at the soil jar, the notes on the bottle band, the colour scale at the cabbage test, the mirrors\u2019 letters and the minibeasts along the bottom of the minibeast key.',
        'They are all a little bigger now, so they are easier to read. Nothing else has changed.'
      ]
    },
    {
      v: '1.117.0', title: 'The shadow puppet',
      lines: [
        'Far to the east of your house, in the woods just past the gear train, there is a table with a torch at one end, a white screen at the other, and a hare cut out of card on a stick in between. The torch shines on the hare, and its shadow falls on the screen.',
        'Every day there are three things to try: sliding the hare nearer the torch or further away, moving the torch, turning the hare round, or swapping it for one cut from tracing paper. Say whether the shadow will get bigger, smaller or stay the same size, then watch it change.',
        'Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about shadows, worth a sparkle too.'
      ]
    },
    {
      v: '1.116.1', title: 'Bigger words on the older tables',
      lines: [
        'On a phone, the pictures at the tables are shrunk to fit the screen, and on eighteen of the older tables the names along the top, which show what you have tried today, came out very small.',
        'Those names are bigger now, and so is the line that says what happened at eight of the tables, like the bulb tester and the ramp race. Nothing else has changed.'
      ]
    },
    {
      v: '1.116.0', title: 'The planet line-up',
      lines: [
        'Far to the south-west of your house, just west of the change-back table, in the meadow south of the Cattail Marsh, there is a table with a model of the solar system: the Sun at one end and a place for each of the eight planets in a row. The Earth is already in its place, 3rd from the Sun.',
        'Every day four of the other planets come up, one at a time. Say which place each one takes, counting out from the Sun, and watch it glide into its real place. A strip along the bottom shows the distances drawn to scale: the four rocky planets are squashed up close to the Sun, and the giants are a very long way out.',
        'Each day\u2019s four are worth a sparkle, getting all four right is worth one more, and afterwards there is a question about the planets, worth a sparkle too.'
      ]
    },
    {
      v: '1.115.1', title: 'Bigger words on the newest tables',
      lines: [
        'On a phone, the pictures on the newest tables are shrunk to fit the screen, and some of their words came out very small: the animal groups chart, the labels at the change-back table, the readings at the pulley lift and the teeth under the gears.',
        'Those words are bigger now, and a few are shorter, so they are easier to read without holding the screen close. Nothing else has changed.'
      ]
    },
    {
      v: '1.115.0', title: 'Which animal group?',
      lines: [
        'Far to the south-west of your house, just past the change-back table, in the meadow south of the Cattail Marsh, there is a table with a chart of the five groups of animals with a backbone: fish, amphibians, reptiles, birds and mammals, and what to look for in each.',
        'Every day four animals from the garden and the island come up, each from a different group. Look closely, read the chart and say which group each one belongs to. Watch out for the tricky ones: a bat can fly, an otter can swim, and an axolotl has gills!',
        'Each day\u2019s four are worth a sparkle, getting all four right is worth one more, and afterwards there is a question about animal groups, worth a sparkle too.'
      ]
    },
    {
      v: '1.114.1', title: 'A smaller game, part four',
      lines: [
        'Every moment in the garden, the game checked each of the forty-three things to do near your house in turn, to see whether you were standing by it, and each check was written out again in full: more than forty thousand letters of the same few lines.',
        'Now one short loop does all of it, in the same order as before, so the game is smaller and quicker to load. Everything works just as it did.'
      ]
    },
    {
      v: '1.114.0', title: 'Can it change back?',
      lines: [
        'Far to the south-west of your house, past the shape race, in the meadow just south of the Cattail Marsh, there is a table of things that change: an ice cube that melts, salt that dissolves, sand stirred into water, a pan of water turning into steam, a strip of paper that burns, a nail that goes rusty, and vinegar that fizzes on bicarbonate of soda.',
        'Every day there are four changes to look at. Say whether each one can change back, then watch: some can be undone, by freezing, evaporating, sieving or condensing, and some make a new material that cannot be turned back.',
        'Each day\u2019s four are worth a sparkle, getting all four right is worth one more, and afterwards there is a question about changes, worth a sparkle too.'
      ]
    },
    {
      v: '1.113.1', title: 'A quiz with more variety',
      lines: [
        'The quiz of the day used to pick its three questions at random, so sometimes two of them came from the same table, like two questions about magnets.',
        'Now the three always come from three different things to do near your house, and from three different topics of your science notebook when you have answered questions in that many. And when a new page goes into your notebook, the note says which topic it is under.'
      ]
    },
    {
      v: '1.113.0', title: 'The pulley lift',
      lines: [
        'Far to the east of your house, just past the circuit detective, at the edge of the meadow by Shell Beach, there is a tall wooden frame with a beam across the top, a crate of flowerpots underneath it, and a rope with a force meter on the end.',
        'Every day there are three pulley puzzles, with one, two or four pulleys. Which way do you pull the rope to lift the crate? How hard do you have to pull? How much rope do you pull to lift the crate one metre? Say what you think, then pull the rope and watch the crate go up, the force meter, and a coloured tag coming over the wheel for every metre of rope you pull.',
        'Each day\u2019s three puzzles are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about pulleys, worth a sparkle too.'
      ]
    },
    {
      v: '1.112.1', title: 'A tidier science notebook',
      lines: [
        'Your science notebook has grown to more than forty pages, which made one very long list to scroll through.',
        'Now its pages are sorted into topics: plants and fungi, animals, materials, weather and ice, forces and magnets, light and sound, and electricity. Each topic says how many of its pages you have, so you can see which kinds of things you have not tried yet.'
      ]
    },
    {
      v: '1.112.0', title: 'The gear train',
      lines: [
        'Far to the east of your house, past the lever lift, in the meadow at the edge of the woods by the Cherry Grove, there is a board of gears: wheels with teeth that slot together, each turning on its own axle, with a handle on the first one.',
        'Every day there are three gear puzzles. Turn the handle clockwise: which way will the last gear turn? Or turn the big gear once: how many times will the little one go round? Say what you think, then turn the handle and watch the red dots, with each gear\u2019s turns counted underneath.',
        'Each day\u2019s three puzzles are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about gears, worth a sparkle too.'
      ]
    },
    {
      v: '1.111.1', title: 'Tries remembered',
      lines: [
        'If you closed the minibeast key, plant parts, the circuit detective or the lever lift part way through a puzzle, it used to forget the tries you had already made, so the next go started from nothing.',
        'Now each one remembers them until the end of the day: the wrong answers you have given, the fixes you have tried, and on the lever lift your pushes, how high the load went and where you left the pivot.'
      ]
    },
    {
      v: '1.111.0', title: 'The lever lift',
      lines: [
        'Far to the east of your house, in the meadow at the edge of the Cherry Grove, between the solid, liquid or gas table and the circuit detective, there is a long plank on a wooden pivot, with something heavy sitting on one end.',
        'You always push down on the other end just as hard, but you can slide the pivot along under the plank. Too far from the load and your push is not enough. Nearer the load it lifts, but not so high. Every day there are three loads, like a big pumpkin, a sack of compost or a log: find where the pivot lifts each one as high as it can go.',
        'Each day\u2019s three loads are worth a sparkle, finding every one in two pushes or fewer is worth one more, and afterwards there is a question about levers, worth a sparkle too.'
      ]
    },
    {
      v: '1.110.1', title: 'A smoother title, part four',
      lines: [
        'While the title screen shows, the game quietly works out where each science table in the garden will stand. A few of them, like the soak test, plant parts and the circuit detective, had a great many places to look at, and each made the title stutter for a moment.',
        'Now that looking is shared out over many little moments, and the long lists of places far from your house are made much faster, so the title runs more smoothly. Every table stands exactly where it did.'
      ]
    },
    {
      v: '1.110.0', title: 'The circuit detective',
      lines: [
        'Far to the east of your house, just past the minibeast key, in the meadow between the Cherry Grove and Shell Beach, there is a table with some electrical circuits that do not work: each has a battery, wires with crocodile clips, a switch, and a bulb or a buzzer.',
        'Every day there are three broken circuits, and each has one thing wrong with it. Is a wire not joined on? Are both wires on the same end of the battery? Is the switch open, or the buzzer the wrong way round? Look closely, then choose the fix. If you are right, the bulb lights up or the buzzer buzzes!',
        'Each day\u2019s three circuits are worth a sparkle, finding all three at the first try is worth one more, and afterwards there is a question about circuits, worth a sparkle too. The table had to go a little further out than the others, because the garden near your house is getting full of things to do.'
      ]
    },
    {
      v: '1.109.1', title: 'A smaller game, part three',
      lines: [
        'Most of the science tables in the garden each kept their own copy of the very same few pieces of the game: checking your answer to the day\u2019s question, the buttons that close their cards, knowing when you tap on them, and drawing the table with its glowing star.',
        'Now they all share one copy of each, so the game is a little smaller. Everything looks and works just as it did before.'
      ]
    },
    {
      v: '1.109.0', title: 'Solid, liquid or gas?',
      lines: [
        'Far to the east of your house, just past the minibeast key, in the meadow at the edge of the Cherry Grove, there is a table with a closed glass box and some everyday things to test, like a pebble, an ice cube, a sponge, sand, honey, milk and the air in a balloon.',
        'Every day there are three of them. Put each one into the glass box and watch what it does. Does it keep its own shape? Does it flow and settle flat across the bottom of the box? Or does it spread out to fill the whole box, right up to the lid? Then say whether it is a solid, a liquid or a gas.',
        'Watch out for the tricky ones: sand and sugar can be poured, but look closely! Each day\u2019s three are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about solids, liquids and gases, worth a sparkle too.'
      ]
    },
    {
      v: '1.108.1', title: 'Groups when you catch',
      lines: [
        'When you catch a minibeast you have never caught before, its card now says which group it is in, like an insect, an arachnid or a mollusc, as well as giving it a new page in your Bug Book.',
        'And in the Bug Book, a group button turns gold, with a star, once you have found every minibeast in that group.'
      ]
    },
    {
      v: '1.108.0', title: 'The shape race',
      lines: [
        'Far to the south-west of your house, in the meadow just south of the Cattail Marsh, there is a table with two tall jars of water and some lumps of orange modelling clay, each the same amount of clay but a different shape: a ball, a pointed torpedo, a flat pancake and a pancake folded in half.',
        'Every day there are three races. Two shapes are dropped into the jars at the same moment. Before each race, say which will reach the bottom first, or whether they will get there together. Then let go and see.',
        'It is all about water resistance, and why a streamlined shape slips through the water. Each day\u2019s three races are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about water resistance, worth a sparkle too.'
      ]
    },
    {
      v: '1.107.1', title: 'A quicker Bug Book',
      lines: [
        'The Bug Book has 190 little pictures, and it used to draw every one of them as soon as it opened, even the ones far down the page. Now it draws the ones you can see, and the others just before you scroll to them.',
        'So the Bug Book opens faster, and so do the Fish, Friends and Garden Books, and a tap on a group button is quicker too. The pictures look just the same.'
      ]
    },
    {
      v: '1.107.0', title: 'Groups in the Bug Book',
      lines: [
        'The Bug Book now sorts every minibeast into its group, the same groups as the minibeast key: insects, arachnids, crustaceans, centipedes and millipedes, molluscs and annelid worms, and a few other animals that are in none of these.',
        'At the top of the Bug Book there is a button for each group, with how many of it you have found. Tap one to see just that group, or All to see them all again. And each minibeast\u2019s page says which group it is in.',
        'There are some surprises: a horseshoe crab is not a crustacean, a pear slug is a baby insect, and springtails have six legs but are not insects at all.'
      ]
    },
    {
      v: '1.106.1', title: 'Fewer sums each moment',
      lines: [
        'There are now so many things to do around the garden that every moment each one was doing the same little sum, again and again, to check its place. Now the sum is done once each moment and shared.',
        'That takes about a third off the work the things to do need while you walk around, which helps a little on slower phones. Nothing moves, and your save is just the same.'
      ]
    },
    {
      v: '1.106.0', title: 'The minibeast key',
      lines: [
        'Far to the east of your house, past the ramp race, in the meadow at the edge of the Cherry Grove, there is a table with a magnifying glass and a minibeast key: a list of questions that sorts minibeasts into their groups by what you can see.',
        'Every day there are three mystery minibeasts, each from a different group. Look at each one under the glass and answer the key\u2019s questions: does it have legs? How many? Can you see a shell? The key ends at its group: an insect, an arachnid, a crustacean, a centipede or a millipede, a mollusc or an annelid worm.',
        'Each day\u2019s three minibeasts are worth a sparkle, keying out all three with no wrong answer is worth one more, and afterwards there is a question about minibeasts, worth a sparkle too.'
      ]
    },
    {
      v: '1.105.1', title: 'A lighter one-file copy',
      lines: [
        'The copy of the game that comes all in one file, the one in Claude, is now more than a fifth smaller, so it has less to load before it starts.',
        'It leaves out the notes written in the game\u2019s code for whoever works on it next, and the spaces at the start of its lines. The game itself is exactly the same, and so is your save.'
      ]
    },
    {
      v: '1.105.0', title: 'Parts of a plant',
      lines: [
        'In the meadow far to the west of your house, near the foot of the mountains, there is a table with a big picture of a flowering plant: the whole plant, roots and all, and a close-up of its flower, cut in half.',
        'Every day there are three jobs to find, like taking in water, making food or catching pollen. Tap the part of the plant that does each one. If you tap the wrong part, it tells you which part that is and what it does, so you can try again.',
        'Each day\u2019s three jobs are worth a sparkle, finding all three with the first tap is worth one more, and afterwards there is a question about plants, worth a sparkle too.'
      ]
    },
    {
      v: '1.104.1', title: 'A smaller game, part two',
      lines: [
        'Sixteen of the things to do near your house each had their own copy of the same few parts: where you stand to use them, the hint when you first come near, and getting their pictures going and stopping. Now they share one copy, so the game is about 40 KB smaller again.',
        'Each of them works just as before.'
      ]
    },
    {
      v: '1.104.0', title: 'The mirror puzzle',
      lines: [
        'In the meadow far to the north of your house, between the bulb tester and the torch test, there is a table with a board on it: a torch, a gold star card, some cardboard boxes in the way, and little mirrors on stands.',
        'Every day there are three puzzles: an easy one with one mirror, a harder one with two and the hardest with three. Tap a mirror to turn it, and bounce the torch\u2019s light on to the star.',
        'It is all about how light travels in straight lines and bounces off mirrors at the same angle as it hits them. Each day\u2019s three puzzles are worth a sparkle, doing all three with the fewest turns of the mirrors is worth one more, and afterwards there is a question about light, worth a sparkle too.'
      ]
    },
    {
      v: '1.103.2', title: 'Clearer spots far from the house',
      lines: [
        'When a thing to do looks for a place to stand, it checks the plants and other things round about, so that nothing grows right up against it. Far from your house, past a certain distance, some of that checking was being skipped.',
        'Now the soak test, the torch test and every new thing to do check the ground properly all round, however far out they are.'
      ]
    },
    {
      v: '1.103.1', title: 'A smaller game',
      lines: [
        'Fifteen of the things to do near your house each carried their own copy of the same long set of steps for finding where to stand. Now they all share one, so the game is about 80 KB smaller to download.',
        'Every one of them stands exactly where it did before.'
      ]
    },
    {
      v: '1.103.0', title: 'The torch test',
      lines: [
        'In the meadow far to the north-west of your house, between the helicopter drop and the bulb tester, there is a little dark tent with a torch, a holder and a white screen inside.',
        'Every day there are three sheets to test, out of eight, like glass, tissue paper, cardboard or kitchen foil. Before each one, say how much of the torch\u2019s light will get through: all of it, clearly; some, but blurry; or none at all. Then switch the torch on and see.',
        'It is all about transparent, translucent and opaque materials. Each day\u2019s three tries are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about light, worth a sparkle too.'
      ]
    },
    {
      v: '1.102.1', title: 'Room for more',
      lines: [
        'Behind the scenes, the garden keeps better track of where each thing to do near your house stands. The old way of counting could get muddled once there were more than sixteen of them.',
        'Nothing moves: every thing to do is just where it was, and there is room now for many more of them.'
      ]
    },
    {
      v: '1.102.0', title: 'The soak test',
      lines: [
        'In the forest far to the north of your house, just past the colour detective, there is a little table with a dropper of blue water and a saucer.',
        'Every day there are three things to test, out of eight, like kitchen roll, a sponge, a piece of plastic bag or kitchen foil. Before each one, say whether it will soak the water up or leave the drops sitting on top, then watch three drops fall on it.',
        'It is all about absorbent materials, and why some soak water up and some do not. Each day\u2019s three tries are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about soaking up, worth a sparkle too.'
      ]
    },
    {
      v: '1.101.1', title: 'A smoother title, part three',
      lines: [
        'While the title is showing, the game works out where each thing to do near your house stands, one in each moment. The first of the ones out past the usual ring also made the shared list of places out there, which made its moment the slowest of the title.',
        'Now that list is made in a moment of its own, just before. Everything stands exactly where it did.'
      ]
    },
    {
      v: '1.101.0', title: 'The magnet test',
      lines: [
        'In the orchard far to the east of your house, between the ramp race and the dissolving glass, there is a bar magnet hanging on a string over a tray.',
        'Every day there are three things to test, out of eight, like an iron nail, a drinks can, a silver ring or a steel food tin. Before each one, say whether the magnet will pick it up or not, then watch the magnet come down over it.',
        'It is all about magnetic and non-magnetic materials. Not every metal is magnetic! Each day\u2019s three tries are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about magnets, worth a sparkle too.'
      ]
    },
    {
      v: '1.100.1', title: 'Updates on the title',
      lines: [
        'If a new version of the game arrives while the title is still showing, it now goes in straight away, and the game starts again on it in a moment. Nothing is lost, because you have not started playing yet.',
        'Once you are playing, a new version still waits for you to tap Update, so the game never starts again in the middle of what you are doing.'
      ]
    },
    {
      v: '1.100.0', title: 'Will it dissolve?',
      lines: [
        'In the woods east of your house, past the sock walk, there is a little table with a tall glass of warm water, a spoon and six jars: sugar, salt, instant coffee, sand, flour and pepper.',
        'Every day there are three to try. Before each one, say whether it will dissolve or not, then watch a spoonful go into a fresh glass of warm water and get stirred round.',
        'It is all about dissolving, and which things are soluble and which are insoluble. Each day\u2019s three tries are worth a sparkle, getting all three right is worth one more, and afterwards there is a question about dissolving, worth a sparkle too.'
      ]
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
